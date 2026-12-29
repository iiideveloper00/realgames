// 主流程：標題（活的火場當背景）→ 趕赴 → 出勤 → 成果 → 整備。所有選單都疊在 3D 場景上。
import * as THREE from 'three'
import { MISSIONS, type MissionDef } from '../missions.ts'
import { daily } from '../daily.ts'
import { parts, reveal, settle, spare, wake, Warm } from '../render/warm.ts'
import { HudWarm } from './hudwarm.ts'
import { Drive } from './drive.ts'
import { Boom, boomKey } from './boom.ts'
import { Cushion, type CushionStage } from './cushion.ts'
import { Harbor, type HarborStage } from './harbor.ts'
import { Ridge, ridgePreview } from './ridge.ts'
import { Tower } from './tower.ts'
import { Crash } from './crash.ts'
import { view as VIEW } from './screen.ts'
import { shiftDay } from '../daily.ts'
import { atHQ, crew, dayScreen, farOpen, nextOf, pic, thumbOf, squad, settle as pay, success, tm, today } from './hub.ts'
import { HANDLE, Truck, type TruckKind } from '../render/truck.ts'
import { Pipeline } from '../render/pipeline.ts'
import { K } from '../render/fx.ts'
import { W } from '../render/mats.ts'
import { makeEnv } from '../render/env.ts'
import { Builder } from '../render/geo.ts'
import { boards, CAL, MAP, pennant, STATION, SZ, trophies } from '../render/station.ts'
import { GiftView, mug } from '../render/gifts.ts'
import { gifts, rescued } from './gifts.ts'
import { LIVERY, livery } from './meta.ts'
import { ENV, halfTex, initTex, mat, reTex, streamFrame, swapEnv, texFail, texReady } from '../render/mats.ts'
import { loadMesh } from '../render/meshbin.ts'
import { ViewModel } from '../render/viewmodel.ts'
import { Person, type Who } from '../render/people.ts'
import { AutoQuality, Pacer, TIERS } from '../quality.ts'
import { Input } from './input.ts'
import { Sound } from './audio.ts'
import { Guidance } from './guidance.ts'
import { pinOf, press, $, Hud } from './hud.ts'
import { I } from './icons.ts'
import { Coach, FIRST, Hand, IDLE, tap } from './coach.ts'
import { count, bad, KEY, load, resync, store, sync, type Save } from './save.ts'
import { qs } from '../qa.ts'
import { fxOf, World } from './world.ts'
import { readPipes } from './pipes.ts'
import { Run, type Result } from './run.ts'
import type { Boot } from '../boot.ts'
type Mode = 'title' | 'arrive' | 'drive' | 'load' | 'play' | 'result'
const ease = (t: number) => t * t * (3 - 2 * t), lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** 失敗的原因，和下次怎麼做（用畫面上同樣的圖示說） */
const WHY: Record<string, [string, string, string]> = { heat: ['太熱了', '蹲低，開水霧', 'crouch fog'], air: ['沒氣了', '早點出來換瓶', 'air > out'], floor: ['地板塌了', '蹲著慢慢走', 'crouch'], late: ['慢了一步', '跟著聲音找人', 'vol > person'], missing: ['還有1人', '倒數內救人到出口', 'person > clock > out'], evac: ['來不及了', '別回頭，往外衝', 'clock > out'], tower: ['慢了一步', '先澆他們下面的火', 'straight > heat'], ladder: ['太熱了', '開水霧擋熱', 'fog'], crash: ['慢了一步', '先滅火，再破門', 'heat > cutter'], burnt: ['太燙了', '地上的火用泡沫蓋', 'foam > heat'], tank: ['油罐爆了', '派隊友幫油罐降溫', 'squad > truck'] }
/** 車庫裡的三台車 */
export const VEH: TruckKind[] = ['pump', 'ladder', 'rescue']
interface Pal { p: Person; x: number; y: number; z: number; r: number; /** 從車庫走出來：還要等幾秒 */ wait: number; walk: number; /** 揮的小旗子 */ flag: THREE.Mesh | null; /** 抱著牠的人 */ on?: Pal }
/** 載入時要等的東西；抓不到可以再抓 */ interface Part { ready: Promise<unknown>; bad?: boolean; load?: () => void }
export class App {
  save: Save; r: THREE.WebGLRenderer; pl: Pipeline; q: AutoQuality; ui: HTMLElement; input: Input; hud: Hud; /** 教學的手 */ coach: Coach; audio = new Sound(); vm: ViewModel; mode: Mode = 'title'; w!: World; run: Run | null = null; paused = false; t = 0; private hero: Person | null = null; private pals: Pal[] = []; private scr!: HTMLElement; private mt = 0; at = 0; private cur: MissionDef = MISSIONS[0]; stack = ''; d: Drive | null = null; tw: Tower | Crash | Boom | Ridge | Harbor | Cushion | null = null; private grow = 1; /** 車庫鏡頭：0 標題構圖、1 繞著消防車 */ garage = 0; private gk = 0; private dq: Record<string, HTMLElement> = {}; private horned = 0; slow = 1; frames: number[] = []; private last = 0; private fadeT = 0; noRender = false; /** 60 格上限 */ pace = new Pacer(); private cpu = 0; warm!: Warm
  constructor(canvas: HTMLCanvasElement, ui: HTMLElement) {
    this.save = load(); this.ui = ui; const s = this.save; /* 另一個分頁存了檔：合進來，免得拿舊的蓋回去 */ addEventListener('storage', (e) => { if (e.key === KEY) {
      sync(s,e.newValue)
      this.refreshMenu()
    } }); const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false })); /* 顯示卡被系統收走（多半是放在背景太久）：先停住；還來了再補 */ canvas.addEventListener('webglcontextlost', () => { const loss=++this.loss; this.gone = true; this.pause(true); const late = () => { if (!this.gone || loss!==this.loss) return; if (document.hidden) setTimeout(late, 3000); else location.reload() }; setTimeout(late, 8000) }); canvas.addEventListener('webglcontextrestored', () => this.revive()); addEventListener('online', () => this.refetch()); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap
    const coarse = matchMedia('(pointer:coarse)').matches, strong = (navigator.hardwareConcurrency ?? 4) >= 8 && ((navigator as never as { deviceMemory?: number }).deviceMemory ?? 8) >= 6; const qv = qs.get('t'), qt = /^[012]$/.test(qv ?? '') ? qv : null; this.sync = !!qt; const uncap = qs.has('uncap'); this.pace.off = uncap; const start = qt ? +qt : s.set.tier >= 0 ? s.set.tier : coarse ? (strong ? 1 : 0) : 2
    halfTex(start === 0); initTex(r,!atHQ(s)); this.q = new AutoQuality(start, !qt && !uncap, () => this.quality()); this.q.free = s.set.tier < 0; this.q.eco = !!s.set.eco && !uncap; this.pl = new Pipeline(r, TIERS[start]); this.pl.setRes(this.q.res); this.pace.fps = this.q.fps; makeEnv(r); this.vm = new ViewModel(); this.warm = new Warm(this.pl, this.vm.ready.then(() => [this.vm.root], () => [this.vm.root])); const touch = $('<div class="touch"></div>'); ui.append(touch); this.input = new Input(touch); this.input.simple=true; this.input.left=!!s.set.left; this.input.sens = s.set.sens; this.hud = new Hud(ui, this.input, () => this.pause(true)); this.hud.el.classList.add('simple');this.hud.onRadio = () => this.audio.radio(); Object.assign(this.audio.vol, s.set)
    this.scr = $('<div class="screens"></div>'); ui.append(this.scr, $(`<div class="rot"><span class="ic">${I.phone}</span></div>`)); for (const k of ['pointerdown', 'keydown']) addEventListener(k, () => this.audio.unlock(undefined, !this.paused && !this.frozen), { capture: true });
    /* 入口網站的選單開著、手機直拿：它會說停、說好 */ if (this.framed) addEventListener('message', (e) => { const m = e.data as { type?: string; paused?: boolean } | null; if (e.origin !== location.origin || e.source !== parent || m?.type !== 'portal-pause') return; this.portal = !!m.paused; if (this.portal) this.told = true; this.quiet() }); addEventListener('blur',()=>{
      this.run?.cancelGesture()
      if(this.mode==='play' && !this.paused && !this.frozen && (this.tw instanceof Boom||this.tw instanceof Ridge))this.tw.pause()
    }); addEventListener('resize', () => this.resize()); this.coach = new Coach(s.seen, new Hand(ui, coarse)); this.coach.placeDrag = (at, v) => this.hud.placeDrag(at, v); this.input.onButton = (key) => this.pressed(key); this.coach.reveal = (k) => this.hud.reveal(k); this.coach.onLearn = (id) => { if (id === 'go') return /* 與出勤次數一起存 */; store(s); this.audio.tone(990, 0.12, 0.06, 'triangle') }; for (const k of ['pointerdown', 'keydown']) addEventListener(k, () => this.coach.touch(), { capture: true }); document.addEventListener('visibilitychange', () => this.life()); addEventListener('pagehide', () => { this.away = true; this.life() }); addEventListener('pageshow', () => { this.away = false; this.life() })
  }
  private songs = (n: number) => void fetch('./audio.json').then((x) => x.json()).then((j: { music?: string[]; voice?: string[] }) => { for (const k of j.music ?? []) this.audio.tracks.add(k); for (const k of j.voice ?? []) this.audio.voices.add(k); this.audio.refresh() }).catch(() => { if (n) setTimeout(() => this.songs(n - 1), 4000) })
  private soundtrack=false
  /** 外殼（Android）說在不在前景 */ active = true; private away = false; private fg = true
  /** 前景、背景只走這裡：分頁藏起來、來電蓋住、離開頁面，都是停任務、關聲音；回來先看一眼別的分頁有沒有存檔 */
  life() { const on = this.active && !this.away && !document.hidden; if (on === this.fg) return; this.fg = on; if (on) {
      resync(this.save)
      if(bad.save)store(this.save)
      this.refreshMenu()
    } /* 在入口網站裡：一律先凍住。回來的時候，這段期間它有說過「停」就聽它的；沒說過，才是玩家真的切走了，停在自己的暫停頁 */ if (!this.framed) { if (!on) this.pause(true) } else if (!on) this.told = this.portal; else if (!this.told) this.pause(true); this.quiet() }
  /** 嵌在入口網站裡：全螢幕、鎖方向、叫停都歸外面那一頁管 */ private framed = window.parent !== window; private portal = false; private upright = false; /** 不在前景的這段期間，入口網站說過「停」 */ private told = false
  /** 外面叫停、不在前景、手機拿直：原地凍住（過場、換場、計時、氧氣、按到一半的鈕、音樂都停）。入口網站說好了就直接接著玩；玩家自己按的暫停不受影響 */
  get frozen() { return !this.fg || this.upright || (this.framed && this.portal) }
  private stoppedAnimations?: Animation[]
  private quiet() {
    this.input.freeze(this.frozen)
    if (this.frozen && !this.paused && (this.tw instanceof Boom || this.tw instanceof Ridge) && this.mode==='play') this.tw.pause()
    if (this.frozen && !this.paused && this.run?.pipes && this.run.syncPipes()) this.run.savePipes()
    this.run?.pipes?.freeze(this.frozen)
    // 包括結算星星、教學的手、換場黑幕；只恢復本次由遊戲暫停的動畫。
    if(this.frozen){
      for(const a of this.ui?.getAnimations?.({subtree:true})??[])if(a.playState==='running'){
        a.pause();(this.stoppedAnimations??=[]).push(a)
      }
    }else{
      for(const a of this.stoppedAnimations??[])if(a.playState==='paused')a.play()
      this.stoppedAnimations=undefined
      this.last=performance.now()
    }
    if (this.frozen) { this.run?.cancelGesture(); this.coach?.reset(); this.audio.pause(true); for (const b of [...this.scr.querySelectorAll('button'), ...(this.hud?.el.querySelectorAll('button') ?? [])]) b.dispatchEvent(new Event('cancelhold')); return } if (this.paused) this.audio.release(); else this.audio.pause(false) }
  paint() { mat('paintR').color.setHex(LIVERY[livery(this.save)].c) }
  private quality() { const t = TIERS[this.q.tier]; this.pace.fps = this.q.fps; this.pl.setRes(this.q.res); if (this.pl.tier === t) { this.pl.setLite(this.q.lite); return } this.pl.setTier(t); this.pl.setLite(this.q.lite); this.w?.setTier(t); this.tw?.setTier(t); this.d?.setTier(t); halfTex(t===TIERS[0]) }
  resize() { this.hud.invalidate(); this.input.home(); this.pl.resize(); this.w?.resize(); this.d?.resize(); this.tw?.resize() }
  /** 測試工具用：載入一次做完，start() 之後馬上能拿到 run */
  sync = false; private job: { make: (() => Generator<void>) | null; then: () => void; gen: Generator<void> | null; wait: number; min: number; relax?: boolean } | null = null
  /** 遊戲時間過幾秒之後做（停住的時候不算）；換場就取消 */ after(t: number, f: () => void) { this.soon.push({ t, f }) } private soon: { t: number; f: () => void }[] = []
  private meter?:HTMLElement
  private progress(n:number){this.meter?.style.setProperty('--ready',String(n))}
  /** 出勤海報上的進度只在實際工作完成時前進。 */
  private cover(make: (() => Generator<void>) | null, then: () => void, html = `<div class="arr go"><span class="ic">${I.truck}</span></div>`, min = 0) {
    this.roadGuide?.hide(false);(this.tw??this.run)?.h.guide?.hide(false)
    this.job?.gen?.return(undefined)
    this.job=null
    this.input.ring.classList.remove('lr'); this.soon = []; this.coach.scene()
    if (this.sync) { if (make) for (const _ of make()); then(); return } const relax = !this.boot; if (this.boot) { const b = this.boot; this.boot = this.later = null; b.off(true) } this.asking = false; this.mode = 'load'; this.paused = false; this.input.enabled = false; this.input.reset(); this.hud.show(false); this.hud.vics([]); this.meter=this.screen('black',html)??undefined; this.job = { make, then, relax, gen: null, wait: 2, min }; this.veil = html }
  private veil = ''; /** 這一場少不了的模型 */ private need: Part[] = []
  private essential:THREE.Texture[]=[]
  private get lack() { return this.essential.some(t=>texFail.has(t)) || this.need.some((p) => p.bad) }
  /** 沒抓到的再抓一次（按「重試載入」，或網路回來時自己來） */ private refetch() { for (const p of this.need) if (p.bad) p.load!(); for (const f of [...texFail.values()]) f() }
  private asking = false; private *ask(): Generator<void> { let go = false; this.asking = true; this.screen('black', `<div class="row"><button class="cta xl" data-a="rt"><span class="ic">${I.again}</span>重試載入</button><button class="ib" data-a="out" aria-label="回首頁"><span class="ic">${I.home}</span></button></div>`, { rt: () => (go = true), out: () => this.title() }); while (!go && this.lack) { this.hold = true; yield } this.asking = false; if (go) this.refetch(); this.meter=this.screen('black', this.veil)??undefined }
  /** 顯示卡的內容不見了 */ private gone = false; private loss=0
  /** 又還來了：黑幕裡把貼圖、反射、著色器補回去，回到暫停畫面，任務不會丟。不在任務裡就直接重開，進度都存著 */
  private revive() { this.gone = false; const S = this, m = this.mode, x = this.tw ?? this.d ?? this.w; if ((m !== 'play' && m !== 'drive') || !x) { location.reload(); return }
    this.cover(function* () { let ok = false; void reTex().then(() => (ok = true)); for (const t = performance.now(); !ok && performance.now() - t < 15000; ) { S.hold = true; yield } const old = ENV.tex; swapEnv(old, makeEnv(S.r), [x.scene, S.vm.root]); yield; yield* S.prime(x.scene, x.cam, () => { if (x === S.w) { S.w.snap(); S.w.frame(0, S.t, { drops: () => S.run?.draw() }) } else (x as Tower).frame(0, S.t) }) }, () => { S.mode = m; S.paused = true; S.screen('', ''); S.hud.show(false); S.halt() }) }
  /** 介面的暖機：開場海報底下開始，沒做完就先不掀幕 */ private uiw: HudWarm | null = null
  private loading(t0 = performance.now(), elapsed = 0) { if (this.frozen) return; if (this.boot?.go) { this.start(this.nextJob()); return } const j = this.job; if (!j) return; j.min=Math.max(0,j.min-elapsed); if(j.wait-- > 0)return; if (j.relax) { j.relax=false; this.q.relax() } if (j.make) { j.gen = j.make(); j.make = null } const ms = this.boot?4:9; this.hold = false; while (j.gen && !this.hold && performance.now() - t0 < ms) if (j.gen.next().done) j.gen = null; if (!j.gen && !this.hold && performance.now()-t0 < ms && !this.frozen && !j.min && (!this.uiw || !!this.boot)) { this.job = null; this.meter=undefined; j.then() } }
  private *build(m: MissionDef, pre?: number, k = 1): Generator<void> { this.free(); yield; const w = this.staged?.mission===m && pre===undefined && k===1 && this.staged.tier===TIERS[this.q.tier]
      ? this.staged : new World(m, this.pl, TIERS[this.q.tier], pre, k, true)
    if(w===this.staged || pre===undefined)this.staged=null
    yield* w.steps; this.w = w; this.w.thunder = () => { this.audio.burst(90, 0.6, 2.4, 0.9, 'lowpass', 0.5 + Math.random() * 0.9, 40) }; this.w.resize() }
  /** 換上車庫選的車；come＝從後面開進來 */
  swap(come: boolean) { const st = this.w.street!, k = VEH[this.save.veh], old = st.truck; if (old.kind !== k) { st.g.remove(old.g); old.g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose() }); st.truck = new Truck(k); st.g.add(st.truck.g) } this.slide = come ? 1 : 0; this.parkT() }
  private slide = 0; private parkT() { const st = this.w.street!, R = st.road; st.truck.g.position.set(R.park + 1.4 + HANDLE[st.truck.kind].rear - 3.9 - 13 * this.slide ** 2, 0, R.z) }
  /** 兜風：不接任務，選一台開出去 */
  joy() { const r = Math.random; this.start({ ...MISSIONS[0], id: 'joy', joy: VEH[this.save.veh], drive: { seed: (r() * 1e6) | 0, len: 800, rain: r() < 0.25 ? 0.7 : 0, dense: 1 } }) }
  private free() {
    this.input.onSlide=undefined
    this.input.pickPin=undefined
    this.input.guideRoot?.remove?.()
    this.input.guideRoot=undefined
    this.roadGuide=undefined;this.dq={}
    this.need = []
    if (this.hero) {
      // 首頁額外加入的人物與道具各自擁有材質，網格與共用貼圖仍由原本的場景管理。
      this.hero.dispose()
      const release = (o?: THREE.Object3D | null) => ((o as THREE.Mesh)?.material as THREE.Material)?.dispose()
      for (const q of this.pals) { q.p.dispose(); release(q.flag) }
      release(this.w.mug); release(this.w.scene.getObjectByName('glow'))
    }

    const u = this.pl.comp.uniforms; for (const k of ['uMask', 'uBreath', 'uWetV', 'uHeatV', 'uTic', 'uFlash', 'uDark', 'uHaze', 'uFade']) u[k].value = 0; u.uSat.value = 1;  this.gift?.dispose(); this.gift = null; this.tw?.dispose(); this.tw = null; this.d?.dispose(); this.d = null; this.run?.dispose(); this.run = null; this.hero = null; this.pals = []; this.wb = []; this.w?.dispose(); this.w = null as never }
  // ── 畫面切換 ──
  screen(cls: string, html: string, on: Record<string, () => void> = {}) { this.scr.innerHTML = ''; this.main = null; this.coach.none(); if (!cls) return null; const e = $(`<div class="scr show ${cls}">${html}</div>`); for (const [k, f] of Object.entries(on)) e.querySelectorAll<HTMLElement>(`[data-a="${k}"]`).forEach((b) => press(b, () => { this.audio.unlock(); this.audio.ui(); f() }, () => !this.frozen && b.isConnected)); this.scr.append(e); this.main = e.querySelector('[data-a=go],.cta:not([disabled]),.pc.now:not([disabled]),.cont i'); this.coach.idle = 0; return e }
  /** 這一頁最該按的那顆：停住五秒，手就指著它 */ private main: Element | null = null
  /** to＝場景建好之後要直接打開的頁面（例如車庫） */
  title(to?: () => void) { this.garage = 0; this.paint(); this.paused = false; this.stack = ''; this.input.enabled = false; this.input.reset(); this.hud.show(false); this.audio.silence(); this.audio.play('title'); { this.cover(() => this.build(...this.home()), () => { this.titled(); to?.() }) } }
  /** 第一次開：海報還蓋著，標題場景在後面一點一點建；等不及先按「出動」的，直接去現場 */
  first(boot: Boot) {
    this.boot = boot; if (boot.ac) this.audio.unlock(boot.ac); if (this.sync) { this.title(); boot.off(true); this.boot = null; return } const S = this; this.uiw = new HudWarm(this.hud.el); this.hud.warmPins(); this.paint(); this.audio.play('title'); this.mode = 'load'; this.input.enabled = false; if (!boot.go) { this.menu(); boot.ui() }
    // 海報後面先做真的第一關。按得早，build 會接著跑同一個 generator。
    if(!this.hq()){
      for(const name of ['ama','cat','aunt','uncle','teen','medic','ff'])void loadMesh(name).catch(()=>{})
    }
    this.job = { make: function* () {
      if(!S.hq()){
        const w=S.staged=new World(MISSIONS[0],S.pl,TIERS[S.q.tier],undefined,1,true)
        while(!w.prepared && !w.steps.next().done)yield
      }
      yield* S.build(...S.home()); S.stage(); S.mode = 'load'; yield* S.prime(S.w.scene, S.w.cam, () => { S.view(0); S.w.sim.drain(); S.w.snap(); S.w.frame(0, S.t) }) }, then: () => { this.mode = 'title'; boot.off(); this.boot = null; const f = this.later; this.later = null; f?.() }, gen: null, wait: 1, min: 0 } }
  private boot: Boot | null = null; /** 場景還沒好就先按了車庫 */ private later: (() => void) | null = null
  /** 救過人之後：消防隊門口 */ private hq() { return atHQ(this.save) }
  private home(): [MissionDef, number] { return this.hq() ? [{ ...MISSIONS[0], id: 'station', street: 'station', level: STATION }, 0] : [{ ...MISSIONS[0], level: { ...MISSIONS[0].level, growth: 1.7, late: undefined, props: MISSIONS[0].level.props.filter((p) => !p.t.startsWith('boxes')), ignite: [...MISSIONS[0].level.ignite, { x: 6, z: 14.6, r: 0.5, burn: 0.9 }, { x: 8.5, z: 13, r: 0.4, burn: 0.8 }, { x: 3.65, z: 13, r: 0.6, burn: 0.8 }] } }, 85] }
  private titled() { this.stage(); this.menu() }
  private stage() {
    this.mode = 'title'; this.pals = []; this.w.cam.fov = 42; this.w.resize(); this.w.lampOn = false; if (this.w.street!.kind === 'station') { this.muster(); return } this.w.sim.breakWin(1); this.w.sim.drain(); this.w.view.breakWin(1); const h = (this.hero = new Person('ff')), R = this.w.street!.road; h.g.position.set(R.park - 3.1, 0, R.z - 2.35); h.g.rotation.y = 0.15; this.w.scene.add(h.g); this.swap(false) }
  /** 謝禮：救的人愈多，牆上和門口愈熱鬧 */ private gift: GiftView | null = null
  /** 門口集合：坐得下的坐長椅，走得動的從車庫一個一個走出來揮手 */
  private muster() {
    const s = this.save, st = this.w.street!, T = today(), S = this.w.scene; st.on = 0; S.add(boards({ date: T, done: !!s.days[T], stamps:s.stamps?.length, week: Array.from({ length: 7 }, (_, i) => !!s.days[shiftDay(T, i - 6)]), best: MISSIONS.map((m) => !!s.best[m.id]), far: farOpen(s), glow: farOpen(s) && !s.best.park })); { const b = new Builder(); trophies(b, s.best); S.add(b.build()) } { const G = gifts(rescued(s)), nw = G.n > (s.seen.gift ?? 0); this.gift = new GiftView(G, nw); S.add(this.gift.g); if (nw) { s.seen.gift = G.n; store(s) } } const h = (this.hero = new Person('ff')); h.g.position.set(5.95, 0, 21.8); h.g.rotation.y = -0.2; S.add(h.g)
    /* 貓抱在阿嬤胸前、狗坐在阿公腳邊看著他；沒有他們的時候自己坐地上 */ const seat: [number, number][] = [[3.75, 23.2], [4.55, 23.2], [5.2, 23.2]], back: [number, number][] = [[3.1, 21.9], [5.3, 21.7]], floor: [number, number][] = [[5.6, 24], [3.65, 24.5]], L = crew(s), who = (w: Who) => this.pals.find((q) => q.p.who === w); let n = 0
    for (const w of [...L].sort((a, b) => +(a === 'cat' || a === 'dog' || a === 'shiba') - +(b === 'cat' || b === 'dog' || b === 'shiba'))) { const sit = w === 'ama' || w === 'agong' || w === 'kid' || w === 'girl' || w === 'boss' || w === 'hiker' || w === 'driver', pet = w === 'cat' || w === 'dog' || w === 'shiba', own = w === 'cat' ? who('ama') : w === 'dog' ? who('agong') : undefined, p = new Person(w, true), g = p.g; let x = 0, y = 0, z = 0, r = 0
      if (own) { r = own.r; if (w === 'cat') { x = own.x + Math.sin(r) * 0.27; y = own.y + 0.43; z = own.z + Math.cos(r) * 0.27; r += 0.25; g.scale.setScalar(1.2) } else { x = own.x + 0.12; z = own.z + 0.62; r -= 2.5 } } else { const low = sit && !seat.length, at = (sit ? (low ? floor : seat) : pet ? floor : back).shift(); /* 長椅坐滿了就坐地上 */ if (!at) { p.dispose(); continue } x = at[0]; z = at[1]; y = sit && !low ? 0.4 : 0; r = Math.atan2(4 - x, 29.5 - z) }
      g.position.set(x, y, z); g.rotation.y = r; S.add(g); const f = pet || p.arm || own || w === 'agong' || (w === 'ama' && L.includes('cat')) ? null : pennant(); if (f) g.add(f); if (w === 'agong') g.add((this.w!.mug = mug())); const walk = sit || own ? 0 : 1; this.pals.push({ p, flag: f, on: w === 'cat' ? own : undefined, x, y, z, r, wait: 0.7 + n++ * 0.95, walk }); if (walk) g.visible = false } this.swap(false) }
  /** 走出來、揮手；點到誰，誰就再揮一次 */
  private hello(dt: number) {
    this.gift?.update(dt); { const m = this.w?.scene.getObjectByName('glow') as THREE.Mesh | undefined; if (m) (m.material as THREE.MeshBasicMaterial).opacity = 0.16 + 0.16 * Math.sin(this.t * 3.2) }
    for (const q of this.pals) { const g = q.p.g; if (q.wait > 0) { if ((q.wait -= dt) <= 0) { if (q.walk) g.visible = true; else this.greet(q) } } else if (q.walk > 0) { q.walk = Math.max(0, q.walk - dt / 1.5); const u = q.walk; g.position.set(q.x + (3.9 - q.x) * u, Math.abs(Math.sin(u * 15)) * 0.045, q.z + (18.4 - q.z) * u); if (!q.walk) this.greet(q) } if (g.visible) q.p.update(dt); if (q.on) g.position.y = q.y + (q.on.p.body?.position.y ?? 0); const f = q.flag; if (f && (f.visible = q.p.hi > 0)) { const u = q.p.hi / 2.4, k = Math.min(1, (1 - u) * 6, u * 6), h = q.p.u.uH.value; f.position.set(0.2, h * 0.52 + k * 0.12, -0.03); f.scale.setScalar(0.4 + 0.6 * k); f.rotation.z = -0.35 + Math.sin(W.uTime.value * 10) * 0.42 * k } } }
  private greet(q: Pal) { if (!q.on) q.p.hop = 0.8; q.p.hi = 2.4; if (this.mode !== 'title') return; if (q.p.who === 'cat') this.audio.meow(0, 0.6); else if (q.p.who === 'dog' || q.p.who === 'shiba') this.audio.bark(0, 0.6) }
  private v3 = new THREE.Vector3(); private wb: { e: HTMLElement; x: number; y: number; z: number; w: number; h: number; X?: number; Y?: number; W?: number; H?: number }[] = []
  /** 牆上的日曆、地圖和門口的車都按得到：透明按鈕跟著鏡頭貼上去 */
  private pinup(c: THREE.PerspectiveCamera) {
    const W = VIEW.w, H = VIEW.h, right = W - Math.max(VIEW.right, 14), top = Math.max(VIEW.top, 10)
    // 日曆、任務、車庫由左至右排列。下緣留給出動，右上留給設定。
    let edge = VIEW.left + 8
    const scale = H / 2 / Math.tan(c.fov * Math.PI / 360)
    for (let i = 0; i < this.wb.length; i++) {
      const b = this.wb[i], k = scale / this.v3.set(b.x, b.y, b.z).distanceTo(c.position), v = this.v3.project(c)
      const end = right - (this.wb.length - i - 1) * 60
      const w = Math.max(56, Math.min(end - edge, Math.round(b.w * k + 14)))
      const x = Math.round(Math.max(edge, Math.min(end - w, (v.x / 2 + 0.5) * W - w / 2)))
      const lo = top + (x + w > right - 60 ? 60 : 0), hi = H - Math.max(12, VIEW.bottom) - (x < Math.max(42, VIEW.left) + 270 ? 82 : 0)
      const h = Math.max(56, Math.min(hi - lo, Math.round(b.h * k + 14)))
      const y = Math.round(Math.max(lo, Math.min(hi - h, (0.5 - v.y / 2) * H - h / 2)))
      edge = x + w + 4
      if (b.X !== x || b.Y !== y) { b.X = x; b.Y = y; b.e.style.transform = `translate(${x}px,${y}px)` }
      if (b.W !== w) { b.W = w; b.e.style.width = w + 'px' }
      if (b.H !== h) { b.H = h; b.e.style.height = h + 'px' }
    }
  }
  /** 出勤那一句的語音檔名 */
  private vkey() { const m = this.cur; return 'radio_' + (m.tower ? 'tower' : m.crash ? 'crash' : m.id === 'daily' || m.id === 'call' || m.id === 'relay' ? 'n' + m.need : m.id) }
  private refreshMenu(){
    if(this.mode!=='title'||this.boot)return
    if(!this.stack)this.menu()
    else if(this.scr.querySelector('.board.g10'))this.list()
    else if(this.scr.querySelector('.board .pc.now'))dayScreen(this)
  }
  nextJob() { return nextOf(this.save) }
  private portalButton(){return this.framed?'<button class="ib portal" data-a="portal" aria-label="主頁">'+I.home+'</button>':''}
  private portalHome(){if(window.parent!==window)window.parent.postMessage({type:'portal-home'},location.origin)}
  private options(){
    this.stack='menu'
    this.screen('shade2 mid','<div class="row">'+[['back','back','返回'],['list','heat','任務'],['day','clock','每日出勤'],['sq','truck','車庫'],['set','cog','設定']].map(([a,k,n])=>'<button class="ib" data-a="'+a+'" aria-label="'+n+'">'+I[k]+'</button>').join('')+'</div>',{
      back:()=>this.menu(),list:()=>this.list(),day:()=>dayScreen(this),sq:()=>{if(this.boot)this.later=()=>squad(this);else squad(this)},set:()=>this.settings(()=>this.options())
    })
  }
  menu() {
    this.stack='';this.garage=0;this.wb=[];const next=this.nextJob()
    const e=this.screen('title',`${this.portalButton()}<button class="ib gear" data-a="more" aria-label="任務與設定">${I.cog}</button><div class="in"><h1>火線救援</h1><div class="row"><button class="cta xl nx" data-a="go"><span class="ic">${I.play}</span>玩<i ${pic(thumbOf(next))}></i><small>${next.title}</small></button></div></div>${bad.save?'<p class="nosave">存不了進度</p>':''}`,{go:()=>this.start(this.nextJob()),more:()=>this.options(),portal:()=>this.portalHome(),list:()=>this.list()})!
    if(!this.hq())return
    e.addEventListener('pointerdown', (ev) => { if ((ev.target as HTMLElement).closest('button')) return; let b: Pal | null = null, m = 70; for (const q of this.pals) { if (q.wait > 0 && q.walk) continue; const v = this.v3.copy(q.p.g.position); v.y += 0.6; v.project(this.w.cam); const d = Math.hypot((v.x / 2 + 0.5) * VIEW.w - ev.clientX, ((0.5 - v.y / 2) * VIEW.h - ev.clientY) * 0.7); if (d < m) { m = d; b = q } } if (b) { this.audio.unlock(); this.greet(b); if (b.p.who !== 'cat' && b.p.who !== 'dog' && b.p.who !== 'shiba') this.audio.hey(0, b.p.who === 'kid' || b.p.who === 'girl' ? 1.6 : b.p.who === 'ama' || b.p.who === 'aunt' ? 1.25 : 1) } }) }
  starRow(n: number) { return [0, 1, 2].map((i) => `<span class="${i < n ? 'y' : ''}">${I.star}</span>`).join('') }
  /** 任務：一張圖一關，點了就出動 */
  list() { this.stack = 'menu'; let open = true; const c = MISSIONS.map((m, i) => { const b = this.save.best[m.id], ok = open; if (!b) open = false; return `<button class="pc xl ${ok && !b ? 'now' : ''}" data-a="m${i}" aria-label="${m.title}" ${ok ? '' : 'disabled'} ${pic(thumbOf(m))}>${ok && !b ? `<b>${m.title}</b><em>目前位置</em>` : ''}<span class="st">${ok && b && (m.id === 'relay' || m.id === 'pipes' || m.boom || m.ridge || m.harbor || m.cushion) ? m.no : ''}${ok ? this.starRow(b?.stars ?? 0) : `<span class="ic">${I.lock}</span>`}</span></button>` }).join(''); this.screen('shade2', `<div class="row head"><button class="ib" data-a="back" aria-label="返回"><span class="ic">${I.back}</span></button><span class="ic">${I.heat}</span></div><div class="board g10">${c}</div>`, { back: () => this.menu(), ...Object.fromEntries(MISSIONS.map((m, i) => ['m' + i, () => this.start(m)])) }) }
  private sl(k: string, i: string, n: string, v: number, a = 0, b = 1) { return `<label class="sl"><span class="ic">${I[i]}</span><input type="range" aria-label="${n}" data-k="${k}" min="${a}" max="${b}" step="0.05" value="${v}"></label>` }
  private vols() { const s = this.save.set; return this.sl('music', 'music', '音樂', s.music) + this.sl('sfx', 'horn', '音效', s.sfx) + (this.audio.voices.size ? this.sl('voice', 'radio', '語音', s.voice) : '') }
  private slide3(e: HTMLElement) { const s = this.save.set; e.querySelectorAll('input').forEach((x) => x.addEventListener('input', () => { if (this.frozen) { x.value=String(s[x.dataset.k as keyof typeof s]); return } const k = x.dataset.k as 'music' | 'sfx' | 'voice' | 'sens', v = +x.value; s[k] = v; if (k === 'sens') this.input.sens = v; else this.audio.setVol(k, v); store(this.save) })) }
  settings(back: () => void) { this.stack = 'menu'; const s = this.save.set, e = this.screen('shade2 settings', `<div class="row head"><button class="ib" data-a="back" aria-label="返回"><span class="ic">${I.back}</span></button><span class="ic">${I.cog}</span></div><div style="max-width:560px">${this.vols()}${this.sl('sens', 'look', '視角靈敏度', s.sens, 0.4, 2)}<div class="row" style="margin-top:8px">${['自動', ...TIERS.map((t) => t.name)].map((n, i) => `<button class="gb ${s.tier === i - 1 ? 'sel' : ''}" data-a="q${i}">${n}</button>`).join('')}<button class="ib eco ${s.eco ? 'sel' : ''}" data-a="eco" aria-label="省電">${`<span class="ic">${I.eco}</span>`}</button></div></div>`, { back, eco: () => { s.eco = s.eco ? 0 : 1; this.q.eco = !!s.eco; this.quality(); store(this.save); this.settings(back) }, ...Object.fromEntries([0, 1, 2, 3].map((i) => ['q' + i, () => { s.tier = i - 1; this.q.free = i === 0; if (i) { this.q.pick(i - 1); this.quality() } store(this.save); this.settings(back) }])) })!; this.slide3(e) }
  // ── 趕赴 ──
  /** 同一題輸了再來：火每次小一點，最多三次 */ private lost = new Map<string, number>(); private key(m: MissionDef) { return m.id + ((m as { date?: string }).date ?? '') } private get mild() { return 0.85 ** Math.min(3, this.lost.get(this.key(this.cur)) ?? 0) }
  start(m: MissionDef, skip = false, preview?:HarborStage|CushionStage) {
    this.cur=m
    const drive=m.drive && !skip && !m.boom && !m.ridge && !m.harbor && !m.cushion, special=m.cushion || m.harbor || m.ridge || m.tower || m.crash, go=this.input.simple || skip || m.street==='stair', S=this
    this.cover(function* () {
      S.coach.did('go'); S.grow=S.mild; count(S.save,'runs'); store(S.save)
      yield
      S.progress(.16)
      if(S.soundtrack)S.audio.prepare(special ? 'danger' : 'interior')
      if (drive || !go) S.audio.prepare('respond')
      yield
      if (drive) yield* S.driving(m)
      else if (special) yield* S.tower(preview)
      else {
        yield* S.build(m,undefined,S.grow)
        if (go) yield* S.enter()
        else yield* S.approach()
      }
    }, () => {
      if (drive) this.drove()
      else if (special) this.tow()
      else if (go) this.entered()
      else this.respond()
    })
    if (!this.framed) try { /* 先全螢幕，才鎖得住橫向 */ const lock = () => void (screen.orientation as never as { lock?: (o: string) => Promise<void> }).lock?.('landscape').catch(() => {}); if (matchMedia('(pointer:coarse)').matches && document.documentElement.requestFullscreen && !document.fullscreenElement) void document.documentElement.requestFullscreen().then(lock, () => {}); else lock() } catch { /* 桌面瀏覽器不支援 */ }
  }
  /** 車流也要在黑幕裡建好、入鏡實畫，才會上傳每輛車自己的網格與車漆。 */
  private *approach() {
    const w = this.w, st = w.street!, { park, z } = st.road
    w.lampOn = false
    for (let i = 0; i < 3; i++) {
      st.traffic(1)
      const c = st.cars[i]
      if (c) { c.x = park - 44 + i * 13; c.z = z + (i % 2 ? 3.6 : 0.1); c.o.position.set(c.x,0,c.z); c.v = 4 }
      this.hold = true; yield
    }
    w.cam.position.set(park - 58, 3, z); w.cam.lookAt(park, 1, z)
    yield* this.prime(w.scene,w.cam,() => w.frame(0,this.t),st.folk)
  }
  private respond() { this.mode = 'arrive'; this.at = 0; this.horned = 0; this.audio.play('respond')
    this.screen('bars', `<button class="tapall" data-a="skip" aria-label="略過"><span class="ic">${I.next}</span></button><button class="hornb" data-a="horn" aria-label="鳴笛">${I.horn}</button>`, { skip: () => { this.coach.did('skip'); this.play() }, horn: () => { this.coach.did('hn'); this.audio.horn(); this.horned = this.t } }); this.after(0.2, () => { if (this.mode === 'arrive') this.audio.radio() }) }
  private *driving(m: MissionDef): Generator<void> {
    this.free(); yield; this.d = new Drive(this.pl, TIERS[this.q.tier], fxOf(this.pl), m.drive!, m.joy ?? (m.tower ? 'ladder' : m.crash || m.street === 'park' || m.street === 'tunnel' ? 'rescue' : 'pump')); const d = this.d; yield* d.prepareRoad(); yield* this.prime(d.scene, d.cam, () => d.frame(0, this.t), [d.folk]) }
  private drove() { this.mode = 'drive'; this.paused = false; this.audio.play('respond'); this.hud.show(false); this.roadGuide=undefined;this.drvUI(); this.input.reset(); this.input.enabled = true; this.audio.radio(); this.q.auto && ((this.q as never as { grace: number }).grace = 4) }
  private pressed(key: string) { this.coach.pressed(this.mode === 'drive' && key === '.a1' ? '.hornb' : key) }
  private drvUI() { this.input.ring.classList.add('lr'); const e = this.screen('drv', `<div class="pin go main"><b>${I.heat}</b><i style="transform:rotate(3.1416rad)"></i></div><div class="dtop"><div class="dbar"><i></i><b><span class="ic">${I.truck}</span></b></div></div><div class="dn"><b></b></div><button class="pausebtn" data-a="ps" aria-label="暫停">${I.pause}</button><button class="hornb" data-h aria-label="鳴笛">${I.horn}</button>`, { skip: () => this.arrived(null), ps: () => this.pause(true) })!; const g = (s: string) => e.querySelector<HTMLElement>(s)!; this.dk = this.dv = -1; this.warnOn = false; this.pinX = this.pinY = NaN; this.dq = { bar: g('.dbar i'), tr: g('.dbar b'), h: g('[data-h]'), v: g('.dn b'), pin: g('.pin') }; if(this.input.simple){this.roadGuide??=this.host().guide;this.roadGuide!.mount(e);return} g('[data-h]').addEventListener('pointerdown', (ev) => { ev.stopPropagation(); if (this.frozen || this.paused) return; this.audio.unlock(); this.input.fire('act') }) }
  private dk = -1; private dv = -1; private warnOn = false; private pinX = NaN; private pinY = NaN
  private roadGuide?:Guidance
  private drive(dt:number){
    const d=this.d!,q=this.dq,g=this.roadGuide
    if(g){
      if(!this.paused){
        const i=this.input,e=d.lane-d.z
        if(g.freeze>0){g.freeze-=dt;return}
        g.tick(dt,'drive',Math.max(0,d.len-d.x))
        const horn=d.x===0 || !!d.warn && d.t-d.hornT>.75
        const req=g.request(horn,'hn')
        if(req){d.horn(this.audio);g.success('hn',req==='manual')}
        const go=req||d.x>0||g.walking||i.my<-.1||Math.abs(i.mx)>.1
        if(g.auto && !i.touching && !i.mx || g.walking)i.mx=Math.max(-1,Math.min(1,e*.48))
        if(go)d.update(dt,i,this.audio)
        const v=d.spot()
        g.world(d.cam,{id:'drive',x:v.x,y:v.y,z:v.z,icon:horn?'horn':'truck'},horn?'horn':'',['truck','horn','heat'],horn?1:0)
        if(horn)g.show();else this.coach.none()
        if(d.end){this.arrived(d.end);return}
      }
      if(!this.noRender)d.frame(this.paused?0:dt,this.t)
      return
    }
    if (!this.paused) { if (this.input.take('act')) { d.horn(this.audio); this.coach.did('hn') } /* 第一次開車先自己推方向，抵達前要做過鳴笛與煞車。略過不算學會。 */
    const c = this.coach
    while (this.input.take('tap')) {} // 駕駛不使用點地移動
    const ready = c.knows('hn') && c.knows('brake')
    const release = !d.done && c.knows('st') && (!d.x || ready && d.x>=d.len-2) && !d.v && this.input.my>0.45
    const moving = !!d.done || !release && c.knows('st') && (ready || d.x < d.len - 2)
    if (moving) d.update(dt, this.input, this.audio, ready)
    else d.stopForLesson(dt,this.audio)
    const u = Math.min(1, d.x / d.len); const k = Math.round(u * 400); if (k !== this.dk) { this.dk = k; q.bar.style.transform = `scaleX(${k / 400})`; q.tr.style.transform = `translateX(${k / 4}%)` } const v = moving ? Math.round(d.v * 3.6) : 0; if (v !== this.dv) { this.dv = v; q.v.textContent = String(v) }
    const warn = !!d.warn && !d.done
    if (warn !== this.warnOn) { this.warnOn = warn; q.h.classList.toggle('glow', warn) }
    this.steer(dt, d, moving, release); if (d.end) { this.arrived(d.end); return } } if (!this.noRender) d.frame(this.paused ? 0 : dt, this.t) }
  /** 開車的手：先教左右拖方向盤，再教喇叭、煞車；路口紅燈時喇叭優先。標記一直浮在該開的那一道前面 */
  private steer(dt: number, d: Drive, moving: boolean, release: boolean) {
    const c = this.coach, i = this.input, e = d.lane - d.z, P = pinOf(d.cam, d.spot(), 'heat'); const px = Math.round(P.x * 10), py = Math.round(P.y * 10)
    if (px !== this.pinX || py !== this.pinY) { this.pinX = px; this.pinY = py; this.dq.pin.style.transform = `translate(${px / 10}px,${py / 10}px)` }
    c.wait = this.save.drive.runs ? IDLE : FIRST; if (d.done) { c.none(); return } c.watch(dt, i, 'st', false, moving || (c.knows('st') && d.x >= d.len - 2))
    if (release) { const [x,y]=i.homeAt(); c.teach(dt,[{id:'brakeUp',kind:'lift',at:[x,y+35]}],true); return }
    const [x, y] = i.homeAt(), st = Math.abs(e) > 1 ? c.push(Math.sign(e), 0, i, 'st') : { id: 'st', kind: 'sway' as const, at: [x, y] as [number, number], key: 'A  D' }; /* 開熟了，前面又沒擋著：不用一直示範 */ const free = this.save.drive.runs > 1 && Math.abs(e) <= 1; c.teach(dt, [d.warn && tap('hn', '.hornb', 'E'), (!c.knows('st') || !free) && st, !c.knows('hn') && tap('hn', '.hornb', 'E'), c.knows('st') && c.knows('hn') && !c.knows('brake') && (d.tight || d.t > 4 || d.x >= d.len - 2) && { ...c.push(0, 1, i, 'brake'), v: [0, 46] as [number, number] }]) }
  /** 抵達：早到火就小，晚到火就大；略過就照預定時間算 */
  private arrived(e: Drive['end']) { const s = this.save; if (this.cur.joy) { const k = this.cur.joy, b = s.joy[k], t = e ? Math.round(e.time) : 0, best = !!e && (!b || t < b); if (best) { s.joy[k] = t; store(s) } this.audio.silence(); this.audio.play('title'); this.cover(() => this.build(...this.home()), () => { this.titled(); squad(this) }, `<div class="arr go ${best ? '' : 'no'}"><span class="ic">${best ? I.star : I.clock}</span>${t ? tm(t) : ''}</div>`, t ? 1100 : 250); return } let txt = '', ok = true; if (e) { const early = e.par - e.time; this.grow = this.mild * Math.max(0.7, Math.min(1.12, 1 - early * 0.022)); count(s,'drive'); if (!e.hits) count(s,'clean'); if (early > 0) count(s,'early'); store(s); ok = early > -2; txt = early >= 1 ? `快 ${Math.round(early)} 秒` : ok ? '準時' : `慢 ${Math.round(-early)} 秒` } this.audio.silence(); this.audio.brake(); const two = !!(this.cur.tower || this.cur.crash), S = this; this.cover(two ? () => this.tower() : function* () { yield* S.build(S.cur, undefined, S.grow); yield* S.enter() }, () => (two ? this.tow() : this.entered()), `<div class="arr go ${ok ? '' : 'no'}"><span class="ic">${I.truck}</span>${txt}</div>`, txt ? 900 : 250) }
  private arrive(dt: number) { const s = this.w.street!, R = s.road, T = 4.4, u = Math.min(1, (this.at += dt) / T), k = 1 - (1 - u) ** 2.1, x = lerp(R.park - 54, R.park, k), v = (x - s.truck.g.position.x) / Math.max(dt, 0.001); s.truck.g.position.set(x, 0, R.z); s.truck.update(dt, Math.max(0, v)); this.audio.siren(u < 0.93 ? 0.35 + 0.65 * k : 0.15); if (u > 0.72 && !this.fadeT) { this.fadeT = 1; this.audio.brake() }
    for (const c of s.cars) { const gap = c.x - x, near = gap > 0 && gap < 26 && c.z < R.z + 1.5; c.yield01 = Math.min(1, Math.max(0, c.yield01 + dt * (near || this.t - this.horned < 1.6 ? 1.1 : -0.1))); c.x += dt * (4.5 - c.yield01 * 2); c.o.position.set(c.x, 0, c.z + c.yield01 * (c.z < R.z + 1.5 ? 3.3 : 0)); c.o.rotation.y = -Math.sin(c.yield01 * 3.14) * 0.22 }
    const c = this.w.cam, sh = 0.012 * Math.sin(this.t * 31) * (1 - u); if (u < 0.44) { const q = u / 0.44; c.position.set(R.park - 30 + q * 2, 0.75 + sh, R.z - 3.1); c.lookAt(x + 3, 1.5, R.z) ; c.fov = 38 } else { const q = ease((u - 0.44) / 0.56); c.position.set(lerp(R.park - 19, R.park - 9.5, q), lerp(4.8, 2.1, q) + sh, R.z + lerp(8.4, 4.6, q)); c.lookAt(lerp(R.park - 1.5, R.park - 2.4, q), lerp(7.4, 2.9, q), lerp(R.z - 9, R.z - 6, q)); c.fov = lerp(58, 52, q) } c.updateProjectionMatrix(); if (u >= 1) this.play() }
  // ── 雲梯 ──
  private host(){
    const h:import('./run.ts').Host={settle:r=>pay(this,r),hud:this.hud,audio:this.audio,input:this.input,save:this.save,vm:this.vm,end:r=>this.result(r),coach:this.coach}
    if(this.input.simple)h.guide=new Guidance(h)
    return h
  }
  private *tower(preview?:HarborStage|CushionStage): Generator<void> { const m = this.cur; this.free(); yield; this.hud.reset(); const tw = (this.tw = new (m.cushion ? Cushion : m.harbor ? Harbor : m.ridge ? Ridge : m.boom ? Boom : m.crash ? Crash : Tower)(m, this.pl, TIERS[this.q.tier], fxOf(this.pl), this.host(), this.grow)); yield; if(tw instanceof Harbor && preview)tw.preview(preview as HarborStage); if(tw instanceof Cushion && preview)tw.preview(preview as CushionStage); if(tw instanceof Cushion || tw instanceof Boom || tw instanceof Ridge || tw instanceof Harbor)yield* tw.build(); yield* this.prime(tw.scene, tw.cam, () => tw.frame(0, this.t), [...tw.persons.values(), ...tw.npc]) }
  cushion(level:16|17=16,stage:CushionStage='start'){this.start(MISSIONS[level-1],true,stage)}
  harbor(stage:HarborStage='start'){this.start(MISSIONS[14],true,stage)}
  wildfire(level=13, stage:'start'|'line'|'water'|'dawn'='start'){
    const m=MISSIONS[level===14 || stage==='dawn'||stage==='water'?13:12]
    ;(this.save.ridge??={})[m.id]=ridgePreview(m,stage)
    this.start(m,true)
  }
  // 正式量測代理先隔離本頁存檔，再呼叫此入口。可重複跳到最後一趟。
  highrise(level=11, final=false) {
    const m=MISSIONS[level===12 || final?11:10]
    const b=this.save.boom??={}
    if(final)b[boomKey(m)]={n:4,x:-1.7,y:24.6,reach:3.95,aboard:true,t:141,water:124,heat:0,rough:0,assisted:false,collapse:0}
    else delete b[boomKey(m)]
    this.start(m,true)
  }
  private boomUI(g:Boom|Ridge){
    this.input.reset();this.input.enabled=false;this.hud.show(false)
    const e=this.screen(g instanceof Ridge?'ridge':'highrise',g.html(),{ps:()=>this.pause(true),assist:()=>g.assist()})!
    g.mount(e,()=>!this.frozen && !this.paused && e.isConnected && !g.res)
  }
  private tow() { if(this.tw instanceof Boom || this.tw instanceof Ridge){this.paused=false;this.mode='play';this.audio.play('danger');this.boomUI(this.tw);return} const m = this.cur; this.screen('', ''); this.mode = 'play'; this.paused = false; this.hud.show(true); this.input.reset(); this.tw?.h.guide?.mount(this.hud.el)
    if(this.tw instanceof Tower)this.input.onSlide=(x,y,dx,dy)=>{
      const g=this.tw?.h.guide,p=g?.pin
      if(g && p && (g.hit(x+dx,y+dy)||dx*(p.x-x)+dy*(p.y-y)>0))g.walking=true
    }
    this.input.enabled = true; this.audio.play('danger'); if(!m.harbor && !m.cushion){this.hud.radio(m.radio, undefined, true); this.audio.say(this.vkey())}else if(this.tw instanceof Harbor || this.tw instanceof Cushion)this.tw.showControls(); this.q.auto && ((this.q as never as { grace: number }).grace = 4) }
  // ── 出勤 ──
  play() { this.cover(() => this.enter(), () => this.entered(), '') }
  /** 黑幕裡先把畫面會用到的貼圖、著色器、網格送進顯示卡，再偷畫兩格；掀開時第一格就是順的 */
  /** 載入的步驟設成 true：這一格到此為止，真的等到下一格 */ private hold = false
  private *prime(scene: THREE.Scene, cam: THREE.Camera, draw: () => void, who: Iterable<Part> = []): Generator<void> {
    if (this.sync) return; const S = this, r = this.r, wait = function* (p: Promise<unknown>, ms: number) { let ok = false; void p.then(() => (ok = true), () => (ok = true)); const t = performance.now(); while (!ok && performance.now() - t < ms) { S.hold = true; yield } }
    this.progress(.38)
    this.pl.compile(cam)
    // 背景路人不擋出勤。救援對象和水槍等到下載重試完，失敗才顯示重試。
    this.essential=[]
    const W0=[this.vm as Part,...who]
    this.need=W0.filter(p=>p.load)
    do{
      yield* wait(Promise.allSettled(W0.map(p=>p.ready)),this.boot?2500:50000)
      if(this.boot || !this.lack)break
      yield* this.ask()
    }while(true)
    this.progress(.5)
    const ps: THREE.Texture[] = [], seen = new Set<unknown>(); scene.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; for (const q of Array.isArray(m.material) ? m.material : [m.material]) { if (seen.has(q)) continue; seen.add(q); for (const v of Object.values(q)) if ((v as THREE.Texture)?.isTexture && !seen.has(v)) { seen.add(v); ps.push(v as THREE.Texture) } } })
    for (const o of this.pl.fxScene.children) {
      const u=(o as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>).material?.uniforms
      for (const v of Object.values(u??{})) if (v.value?.isTexture) ps.push(v.value)
    }
    for(const t of [W.uChar.value,W.uNoise.value])if(t)ps.push(t)
    const old=r.getRenderTarget()
    let since=performance.now()
    for(const o of parts(scene)){
      r.setRenderTarget(this.pl.rt)
      try{r.compile(o,cam,scene)}catch{ /* 不支援預編譯的裝置由首繪接手 */ }
      r.setRenderTarget(old)
      if(performance.now()-since>4){this.hold=true;yield;since=performance.now()}
    }
    this.progress(.64)
    yield
    /* 一起解碼，解好的先送；每批約 4 毫秒（壓縮貼圖自帶縮圖，顯示卡不用再算），最多等解碼 4 秒，已解好的分批送完 */
    const has = (t: THREE.Texture) => !!(r.properties.get(t) as { __webglTexture?: unknown }).__webglTexture, dec = new Set<THREE.Texture>(), left = new Set(ps.filter((t) => texReady.has(t) && !has(t))); for (const t of left) void texReady.get(t)!.then(() => (t.image ? dec.add(t) : left.delete(t))); const t0 = performance.now(); let f0 = t0
    while (left.size && (dec.size || performance.now() - t0 < 4000)) { let px = 0; for (const t of dec) { if (left.delete(t) && !has(t)) { r.initTexture(t); const m = t.image as { width?: number; height?: number }; px += (m.width ?? 0) * (m.height ?? 0) } dec.delete(t); if (px > 3e6 || performance.now() - f0 > 4) break } this.hold = true; yield; f0 = performance.now() }
    const essential=this.essential=ps.filter(t=>t.name==='flame.webp'||t.name==='noise.png'||t.name.startsWith('p_'))
    if(!this.boot)for(;;){
      yield* wait(Promise.all(essential.map(t=>texReady.get(t))),50000)
      if(!this.lack)break
      yield* this.ask()
    }
    this.progress(.78)
    for (const t1 = performance.now(); settle(r, 4) && performance.now() - t1 < 2500; ) { this.hold = true; yield } if (this.q.auto && this.q.free) {
      for (const _ of spare(this.pl, scene, cam)) { this.hold = true; yield }
      for (const start = performance.now(); settle(r, 4) && performance.now()-start < 1500;) { this.hold = true; yield }
    }
    this.progress(.88)
    /* 先把藏著的也各畫一次（貼圖還沒好的不畫，免得一格上傳一堆），再照平常畫一格。等顯示卡真的做完才掀幕 */ const off = wake(this.pl.fxScene), fit = (m: THREE.Mesh) => (Array.isArray(m.material) ? m.material : [m.material]).every((q) => Object.values(q).every((v) => !(v as THREE.Texture)?.isTexture || !texReady.has(v as THREE.Texture) || has(v as THREE.Texture))); try {
      for (const _ of reveal(scene, draw, fit)) { this.hold = true; yield }
    } finally { off() }
    draw(); this.progress(.97); this.hold = true; yield
    const gl = r.getContext() as WebGL2RenderingContext, s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); try { for (const t2 = performance.now(); s && performance.now() - t2 < 1500; ) { this.hold = true; yield; if (gl.clientWaitSync(s, 0, 0) !== gl.TIMEOUT_EXPIRED) break } } finally { if (s) gl.deleteSync(s) } settle(r, 4); yield }
  private *enter(): Generator<void> { if(this.soundtrack)this.audio.prepare('danger'); this.fadeT = 0; const s = this.w.street; if (s) { s.truck.g.position.set(s.road.park, 0, s.road.z); s.truck.update(0.016, 0); for (const c of s.cars) c.o.visible = false } this.audio.siren(0); this.w.lampOn = true; this.hud.reset(); yield; const R = (this.run = new Run(this.cur, this.w, this.host())); yield
    // 用鏡頭前的非零實例走過水柱、水霧與火焰的實際像素路徑，不消耗玩家的水。
    let sample=true
    yield* this.prime(this.w.scene, this.w.cam, () => { R.p.apply(this.w.cam); this.vm.update(0.4, { pose: 'hose', flow: 0, fog: false, vx: 0, bob: 0, look: [0, 0], size: 1, breath: 0, low: 0 }); this.w.snap()
      const w=this.w, pos=w.cam.localToWorld(new THREE.Vector3(0,-0.15,-2))
      if (sample) w.fl.extra.push({...pos,w:0.5,h:0.7,k:1,seed:0.4})
      w.frame(0,this.t,{drops:()=>{
        R.draw()
        if (!sample) return
        sample=false
        for (const k of [K.streak,K.puff,K.dot]) w.pt.put(k,pos.x,pos.y,pos.z,0.12,0.3,0.1,-0.5,0.86,0.93,1,0.7)
      }}) }, R.vics.map((v) => v.p)) }
  private pipeUI() {
    const r=this.run!, p=r.pipes!
    this.hud.show(false); this.input.enabled=false
    p.el=this.screen('pipeRoom',p.html(tm(r.m.par))+`<button class="pausebtn" data-a="ps" aria-label="暫停">${I.pause}</button>`, {
      ps:()=>this.pause(true),
      ...Object.fromEntries(p.state.left.map((_,i)=>['p'+i,()=>r.turnPipe(i)]))
    })!
    p.idle=5; p.paint(); p.tick(r.t,r.m.par)
    r.h.guide?.mount(p.el,false);p.idle=0
    if(p.next!==undefined)r.pipeSteps(p.next)
  }
  private entered() { this.screen('', ''); this.mode = 'play'; this.paused = false; this.input.reset(); this.audio.play('interior'); if (this.run?.pipes) { this.pipeUI(); return } this.run?.h.guide?.mount(this.hud.el);this.hud.show(true); this.input.enabled = true; this.run!.say(this.cur.radio, true, this.vkey()); this.q.auto && ((this.q as never as { grace: number }).grace = 4) }
  pause(p: boolean) {
    const drv = this.mode === 'drive'; if ((this.mode !== 'play' && !drv) || p === this.paused) return; this.paused = p; if (p) { if(this.tw instanceof Boom || this.tw instanceof Ridge)this.tw.pause(); if (this.run?.pipes && this.run.syncPipes()) this.run.savePipes(); this.run?.cancelGesture(); this.coach.reset(); this.input.enabled = false; this.input.reset(); this.hud.show(false); this.audio.silence(); this.halt(); return }
    if(this.tw instanceof Boom || this.tw instanceof Ridge){this.boomUI(this.tw);this.audio.pause(false);return}
    if (this.run?.pipes) { this.input.reset(); this.pipeUI(); this.audio.pause(false); return }
    if (drv) this.drvUI(); else { this.screen('', ''); this.hud.show(true) } this.audio.pause(false); this.input.left=!!this.save.set.left;this.input.reset(); this.input.enabled = true; if(this.tw instanceof Harbor || this.tw instanceof Cushion)this.tw.showControls() }
  /** 重新出勤和離開分兩次確認。 */
  private halt(vol=false,confirm=''){
    this.stack='pause'
    const drv=this.mode==='drive',s=this.save.set
    const button=(k:string,icon:string,title:string,on=false)=>'<button class="ib '+(on?'sel':'')+'" data-a="'+k+'" aria-label="'+title+'" aria-pressed="'+on+'">'+I[icon]+'</button>'
    const on: Record<string, () => void> = { sk: () => { this.paused = false; this.arrived(null) }, re: () => {
      if(this.tw instanceof Boom || this.tw instanceof Ridge)this.tw.restart()
      if (this.run?.pipes && this.run.syncPipes()) {
        this.save.pipes = readPipes({ round: this.run.pipes.state.round+1, left:[], time:0 })
        store(this.save)
      }
      this.start(this.cur, true)
    },out:()=>this.title()}
    if(confirm){
      this.screen('shade2 mid','<div class="row confirm"><span class="ic">'+I[confirm==='re'?'again':confirm==='sk'?'next':'home']+'</span>'+button('yes','check','是')+'<button class="ib" data-a="no" aria-label="否"><svg viewBox="0 0 24 24"><path d="M5 5L19 19M5 19L19 5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button></div>',{yes:on[confirm],no:()=>this.halt()})
      return
    }
    const k=drv?'sk':'re'
    const e=this.screen('shade2 halt','<button class="cont" data-a="r" aria-label="繼續"><i>'+I.play+'</i></button><div class="row tl">'+button(k,drv?'next':'again',drv?'到現場':'重新出勤')+button('out','home','回遊戲首頁')+button('v','vol','音量',vol)+button('q','ask','再示範')+button('left','hand','左右手互換',!!s.left)+button('help','support','幫忙',!s.precise)+this.portalButton()+'</div>'+(vol?'<div class="vols">'+this.vols()+'</div>':''),{
      r:()=>this.pause(false),v:()=>this.halt(!vol),q:()=>{this.coach.again();this.pause(false)},
      out:()=>this.halt(false,'out'),[k]:()=>this.halt(false,k),portal:()=>this.portalHome(),
      left:()=>{s.left=+!s.left;this.input.left=!!s.left;store(this.save);this.halt()},
      help:()=>{s.precise=+!s.precise;const g=drv?this.roadGuide:(this.tw??this.run)?.h.guide;if(g)g.helping=false;store(this.save);this.halt()}
    })!
    if(vol)this.slide3(e) }
  private shownResult?: Result
  result(r: Result) {
    this.mode = 'result'; this.input.enabled = false; this.input.reset(); this.hud.show(false); this.hud.reset(); this.audio.silence(); this.audio.play('home'); const m = r.m; if (r.ok) this.lost.delete(this.key(m)); else this.lost.set(this.key(m), (this.lost.get(this.key(m)) ?? 0) + 1)
    if (!r.ok) { const [a, b, t] = WHY[m.tower && r.why === 'heat' ? 'ladder' : r.why] ?? ['撤出來了', '', ''], cp = !!this.run?.hasSnap, ic = (k: string) => `<span class="ic">${I[k]}</span>`; this.screen('shade2 mid', `<h2>${a}</h2>${t && `<div class="tip" role="img" aria-label="${b}">${t.split(' ').map((k) => (k === '>' ? `<i>${I.next}</i>` : `<b>${I[k]}</b>`)).join('')}</div>`}<div class="row"><button class="cta xl" data-a="${cp ? 'cp' : 're'}">${ic('again')}再來</button>${cp ? `<button class="ib" data-a="re" aria-label="從頭">${ic('next')}</button>` : ''}<button class="ib" data-a="ups" aria-label="車庫">${ic('badge')}</button><button class="ib" data-a="out" aria-label="回首頁">${ic('home')}</button></div>`, { cp: () => this.again(), re: () => this.start(m, true), ups: () => this.title(() => squad(this)), out: () => this.title() }); return }
    const firstView = this.shownResult !== r; this.shownResult = r; success(this, r); if (firstView) for (let i = 0; i < r.stars; i++) this.after(0.35 + i * 0.33, () => this.audio.star(i)) }
  again() { this.run!.restore(); this.coach.none(); /* 接著玩的第一眼就示範現在該做什麼 */ this.coach.idle = IDLE; this.mode = 'play'; this.screen('', ''); this.run?.h.guide?.mount(this.hud.el);this.hud.show(true); this.input.enabled = true; this.audio.play(this.run!.evac ? 'danger' : 'interior') }
  /** Android 返回鍵 */
  back() { if (this.frozen) return true; if (this.mode === 'load') { if (this.asking) this.title(); return true } if (this.mode === 'play' || this.mode === 'drive') { if (!this.paused) this.pause(true); else if(this.scr.querySelector('.confirm,.vols'))this.halt(); else this.pause(false) } else if (this.mode === 'arrive') this.play(); else if (this.mode === 'result') this.title(); else if (this.stack) this.menu(); else return false; return true }
  /** 選單、過場、黑幕：手指著該按的那顆。任務裡由各關自己教 */
  private guide(dt: number) {
    const c = this.coach; if ((this.mode === 'play' || this.mode === 'drive') && !this.paused) return; c.wait = IDLE
    if (this.mode === 'arrive') { c.idle += dt; c.teach(dt, [tap('skip', '.tapall .ic'), tap('hn', '.hornb', 'E')], true); return }
    c.point(dt,this.main) }
  private stall = 0; private stallK = -1; private rest = 0
  /** 沒進展：六秒後標記與動作鈕跳一跳；都會了、十五秒還卡著、手也沒推搖桿，就自己走過去幫一步；一直推著搖桿亂走的人，只幫忙把方向轉過去 */
  private idle(dt: number) { if(this.input.simple)return; const i = this.input, g = this.tw ?? this.run; if (this.mode !== 'play' || this.paused || !g || g instanceof Boom || g instanceof Ridge || g instanceof Harbor || g instanceof Cushion || this.run?.pipes) { this.stall = this.rest = 0; return } const k = g.prog(); if (k !== this.stallK) { this.stallK = k; this.stall = 0 } else this.stall += dt; this.rest = i.hold || Math.hypot(i.mx, i.my) > 0.15 ? 0 : this.rest + dt; const new1 = !!this.coach.lesson; this.hud.nudge(this.stall > (new1 ? 3 : 6)); /* 還沒學會的動作：手一直示範，標記跳一跳，但不替他做 */ if (new1) { this.stall = Math.min(this.stall, 6.5); return } const T = this.save.best.kitchen || this.tw ? 15 : 7; if (this.stall > T && (this.rest > 3 || this.stall > T + 2)) { this.stall = T - 5; g.help() } }
  /** 空檔預先編譯：上一格已經吃緊就少做一點 */
  // 首頁先做廚房或水線關的模擬、室內幾何與街景，停在接上共用材質之前。早按時接著做。
  private staged:World|null=null
  private pk = 0; private prep(raw: number, dt: number) { if ((this.pk += raw < 0.02 ? 1 : 0.3) < 1) return; this.pk = 0
    if (this.mode==='title' && !this.staged?.prepared && (!this.hq() || (this.save.best.relay && !this.save.best.pipes))) {
      const t=performance.now()
      const w=this.staged ??= new World(this.save.best.relay ? MISSIONS[9] : MISSIONS[0],this.pl,TIERS[this.q.tier],undefined,1,true)
      while (!w.prepared && performance.now()-t<3) if (w.steps.next().done) break
      return
    }
    if(this.soundtrack)this.warm.step(dt, this.w.scene) }
  /** 標題鏡頭：慢慢晃；進車庫時繞著消防車 */
  private view(dt: number) { const w = this.w, R = w.street!.road, a = Math.sin(this.mt * 0.11) * 0.5; this.gk += (this.garage - this.gk) * Math.min(1, dt * 3.2); const g = this.gk < 0.002 ? 0 : this.gk * this.gk * (3 - 2 * this.gk), q = 0.86 + Math.sin(this.mt * 0.16) * 0.5, hd = HANDLE[w.street!.truck.kind], big = hd.rear > 5 ? 11.4 : 8.6, tx = R.park + 1.4 + hd.rear - 3.9 + (hd.front - hd.rear) / 2, L = (u: number, v: number) => u + (v - u) * g; if (this.slide) { const x0 = w.street!.truck.g.position.x; this.slide = Math.max(0, this.slide - dt * 0.75); this.parkT(); w.street!.truck.update(dt, (w.street!.truck.g.position.x - x0) / Math.max(dt, 0.001)) } w.cam.position.set(L(R.park - 5.6 + a, tx + Math.cos(q) * big), L(1.32 + Math.sin(this.mt * 0.17) * 0.05, big > 9 ? 2.3 : 1.75), L(R.z + 4.3, R.z + Math.sin(q) * big)); w.cam.lookAt(L(R.park - 5.1 + a * 0.4, tx), L(1.75, 1.05), L(R.z - 6, R.z)); if (g) w.cam.rotateY(-0.1 * g); if (this.hero) this.hero.g.visible = g < 0.4; if (this.hero?.g.visible) this.hero.update(dt); this.hello(dt); for (const q of this.pals) q.p.g.visible = g < 0.4 && !(q.walk && q.wait > 0); if (this.wb.length && this.wb[0].e.isConnected) { w.cam.updateMatrixWorld(); this.pinup(w.cam) } }
  /** 瀏覽器每次要畫就來問；高刷新率的螢幕多出來的那幾次不畫 */
  private readonly drawRun = { drops: () => this.run?.draw() }
  loop(now: number) {
    this.pace.fps=this.mode==='title'||this.mode==='result'||this.paused?30:this.q.fps
    if (this.gone || !this.pace.tick(now)) return; this.q.hz = this.pace.hz; const t = performance.now(); this.frame(now); this.cpu = performance.now() - t }
  frame(now: number) {
    const raw = Math.max(0, Math.min(0.25, (now - this.last) / 1000 || 0.016)); this.last = now; /* 手機轉直：提示蓋住畫面，任務也停下來。在入口網站裡是它說了算，轉回來直接接著玩 */ const up = VIEW.h >= VIEW.w && this.mode !== 'load' && this.mode !== 'title'; if (up !== this.upright) { this.upright = up; if (up && !this.framed) this.pause(true); this.quiet() } if (this.frozen) return; if(!this.paused && (this.mode==='play'||this.mode==='drive')){
      if(this.soundtrack===false){this.soundtrack=true;this.songs(2)}
      streamFrame()
    }
    const t0=performance.now(); this.audio.warmAudio(); const dt = Math.min(0.05, raw) * this.slow; if (!this.paused && (this.mode==='play'||this.mode==='drive'||this.mode==='arrive')) this.q.frame(raw, this.cpu); if (this.frames.push(raw * 1000) > 600) this.frames.shift(); if (!this.paused) this.t += dt; this.mt += dt; if (this.uiw && (this.mode === 'load' || this.mode === 'title') && this.uiw.step(!this.boot && !!this.job)) this.uiw = null; this.input.poll(dt); if (!this.paused && this.soon.length) { const L = this.soon; this.soon = []; for (const q of L) if ((q.t -= dt) > 0) this.soon.push(q); else q.f() } this.idle(dt); if (this.input.take('pause') && (this.mode === 'play' || this.mode === 'drive')) this.pause(!this.paused); this.guide(dt); if(this.paused)return; const w = this.w, u = this.pl.comp.uniforms; if (this.mode === 'load') { this.loading(t0,raw*1000); return } if (this.mode === 'drive') { u.uExp.value = 1; u.uTic.value = u.uMask.value = u.uFlash.value = u.uDark.value = u.uHaze.value = u.uHeatV.value = u.uWetV.value = u.uFade.value = 0; u.uSat.value = 1; this.drive(dt); return }
    if (this.tw) { if (!this.paused && this.mode === 'play') this.tw.update(dt); if (!this.noRender && this.tw) this.tw.frame(this.paused ? 0 : dt, this.t); return }
    if (this.mode === 'play' || (this.mode === 'result' && this.run)) { if (!this.paused && this.mode === 'play') this.run!.update(dt); else u.uTic.value = 0; if (this.noRender) return; w.frame(this.paused ? 0 : dt, this.t, this.drawRun) }
    else { if (this.mode === 'title') { this.view(dt); if (this.w.sim.t < 260 && w.street?.kind !== 'station') w.sim.advance(dt * 0.35); this.prep(raw, dt) } else if (this.mode === 'arrive') { this.arrive(dt); if (this.mode !== 'arrive') return; this.prep(raw, dt); w.sim.advance(dt * 0.2) } u.uExp.value = 1; w.sim.drain(); if (this.noRender) return; w.frame(dt, this.t) } }
  stats() { return { ...this.pl.stats, mem: { ...this.r.info.memory }, tier: this.q.tier, scale: +this.q.res.toFixed(3), fps: this.q.fps, lite: this.q.lite, mode: this.mode, flames: this.w?.fl.count } }
}
