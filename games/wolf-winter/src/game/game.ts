import { Guide } from './guide'
import { Coach, REEL } from './coach'
import * as THREE from 'three'
import { Stage, TIERS, type Tier } from '../render/stage'
import { U, VIEW } from '../render/shared'
import { denPin, map, mini, prepaint, type Pin } from '../ui/map'
import { prepFur } from '../animal/fur'
import { Print } from '../render/trail'
import { height, riverDist, iceThick, snowMod, regionAt, PLACES, REGIONS, breathe } from '../render/field'
import { loadSpecies } from '../animal/species'
import { Grab } from '../render/grab'
import { Input, type Order } from '../core/input'
import { Sound } from '../core/audio'
import { S, load, save, onStale, onSaveError, stale, reset, type Trait } from '../core/save'
import { Pace } from '../core/pace'
import { HUD, type Hand, type Mate } from '../ui/hud'
import { ICON, type Icon } from '../ui/icons'
import { Creature, clamp, clearPacked, damp, dist, lerp, rand, wrap, type Env, type P2 } from './creature'
import { Wolf, PERSONAS } from './pack'
import type { Deer, Herd } from './herd'
import type { Bear } from './bear'
import { Pup, Rival } from './young'
import { MISSIONS, type Mission } from './missions'
import { Patrol, trip } from './trips'
import { course } from '../render/valley'
import { Crossing } from './crossing'
import { Raven } from './raven'
import { Roundup } from './roundup'
import { Descent } from './descent'
import { Chorus } from './spring'
import { Floes } from './floes'
import { Den, denThaw } from './den'
import { Wild } from './wild'
import { BOOK, adults, brood, gift, member, perk, persona, reach } from './clan'
import { SPRING, THAW, dayKey, isRelay, stat0, type Trip } from './daily'
import type { Persona } from './pack'
import { hyp } from '../core/num'

type CineFn = (t: number, k: number, c: { pos: THREE.Vector3; look: THREE.Vector3; fov: number }) => void
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
export const TRAITS: Record<Trait, { name: string; text: string; icon: string }> = {
  coat: { name: '厚毛', text: '更耐寒', icon: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M8 34c2-14 10-22 18-22s13 6 14 14M10 38l3-8M17 39l2-10M24 39l1-11M31 39l0-11M38 37l-2-9"/></svg>' },
  legs: { name: '長途腿', text: '更能跑', icon: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8c1 9 7 11 6 18l-7 6 5 7h6M27 9c3 8 8 10 7 17l-4 8 4 6h6"/></svg>' },
  nose: { name: '敏鼻', text: '聞得更遠', icon: ICON.scent },
}
const CRACK_LEVELS = [.3, .6, .85]
/** 已贏的出獵（S.run.cp）或待選能力的章節（S.cp） */ const WON = 99, BTNS = /^(howl|pounce|stalk|scent|flank|drive|follow|ambush|look)$/
// 僅載入當場會建立的骨架。冬季自選的岔路還有埋在雪裡的鹿。
function models(t: Trip) {
  const kinds: Record<Trip['type'], string[]> = {
    hare:['hare'], elk:['deer','stag'], patrol:[], musk:['musk'], gorge:[],
    cub:['pup'], floe:['pup','deer','stag'], sow:['pup','bear'], stand:['pup'],
    ski:['pup'], rush:['pup'], herding:['musk'], pass:['musk'], raven:['pup','bear','deer'], ford:['pup'], haven:['pup','bear']
  }
  const result = kinds[t.type]
  if (!t.story && ['hare','patrol','musk','gorge'].includes(t.type)) result.push('deer')
  return result
}
const inWater = (q: Pup) => q.inWater > 0
const present = (m: Wolf) => m.here && !m.gone
/** 遊戲本體：主迴圈、頭狼操控、鏡頭、生存、冰面、存檔；任務腳本在 missions.ts */
export class Game {
  stage!: Stage; hud!: HUD; input!: Input; sound = new Sound(); env!: Env; player!: Creature; mates: Wolf[] = []; pups: Pup[] = []; rivals: Rival[] = []; herd: Herd | null = null; target: Deer | null = null; bear: Bear | null = null; extra: Creature[] = []
  state: 'boot' | 'title' | 'play' | 'pause' | 'fail' | 'choose' | 'end' | 'den' = 'boot'; mission: Mission | null = null; goal: (P2 & { y?: number }) | null = null
  warmth = 1; food = .55; sta = 1; hp = 1; hurtT = 0; stalk = false; huddle = false; crumbs: P2[] = []; scentT = 0; private sniffT = 0; howlCd = 0; moved = 0; looked = 0; howled = 0; pounced = 0; lastOrder: Order | null = null; orders = 0; carrying: Pup | null = null; private safeSpot: P2 = { x: 0, z: 0 }; stress = 0; sunk = 0; ts = 1
  camYaw = 0; camPitch = .11; private camDist = 4.4; private camPos = V(); private camLook = V(); private fov = 52; private lookIdle = 9; shake = 0; private cineFn: CineFn | null = null; private cineT = 0; private cineDur = 0; private cineEnd: (() => void) | null = null; /** 點掉過場後用幾倍速收完（0 是沒點） */ private cineSkip = 0; /** 剛進這一關：開場過場一點就收，馬上能走；玩到一半的過場留久一點，免得亂按時誤跳 */ private lead = false
  wind = V(1.6, 0, .8); private windNow = V(1.6, 0, .8); gust = 0; snowAmt = .3; holes: { x: number; z: number; r: number; t: number }[] = []; private timers: { t: number; f: () => void }[] = []; pace = new Pace(); private tp = V(); private last = 0; hidden = false; private labels = 0; private warned = new Set<string>(); private idleT = 0; noRender = false; onDebug: ((dt: number) => void) | null = null; den!: Den; /** 融冰的河：有浮冰的那幾場才有 */ floes: Floes | null = null; /** 路上的小事 */ wild!: Wild; adrenaline = 0; /** 雪崩吞掉畫面的程度 */ white = 0; private stopT = 0; private punch = 0; private side = 0; private sideT = 0; private mapT = 0; private shutMap: (() => void) | null = null; private snap: { id: string; t: number } | null = null; private tried = new Set<string>(); private seeT = 0; actKind: 'pounce' | 'carry' | 'drop' = 'pounce'; hint = ''

  guide?: Guide
  // 先掛好觸控介面，才接受載入畫面上提早按的「玩」。
  connect(){
    this.hud.root.classList.add('simple')
    for(const el of this.hud.root.querySelectorAll('.b2,.b3,.b4,.b5,.wheel'))el.remove()
    this.input.swapped=!!S.swapped
    this.input.onAny = () => { if (this.hidden || this.switching) return; void this.sound.start(); this.skipScene() }
  }
  async boot(canvas: HTMLCanvasElement, ui: HTMLElement) {
    load(); this.food = S.food; this.hud = new HUD(ui); const L = document.querySelector<HTMLElement>('.boot'), primed = this.hud.prime()   // 載入畫面就是首頁那張極光和播放鈕（index.html）；底下趁載入先把介面畫過一次
    const mobile = matchMedia('(pointer: coarse)').matches
    try { this.safeGraphics = sessionStorage.getItem('wolf-winter.safe') === '1' } catch {}
    const tier: Tier = this.safeGraphics ? 'low' : S.tier !== 'auto' ? S.tier : S.autoTier || (mobile ? 'mid' : 'high'); this.sound.vol = { music: S.music, fx: S.fx, voice: S.voice }; await breathe(0); this.sound.open(); (window as any).__ac = this.sound.ctx
    const progress = (n: number) => L?.style.setProperty('--loaded', n + '%')
    progress(20)
    const fur = prepFur()
    await breathe(0)
    const fallback = () => { try { sessionStorage.setItem('wolf-winter.safe','1') } catch {} }
    canvas.addEventListener('webglcontextlost', fallback)
    try { this.stage = new Stage(canvas, tier) } catch (e) { fallback(); throw e }
    const world = this.stage.load(progress)
    await Promise.all([world, fur, this.modelsReady(['wolf'])])
    progress(65)
    this.pace.eco = S.eco; this.pace.floor = S.tier !== 'auto' || tier === 'low'; this.fit(); this.env = { stage: this.stage, sound: this.sound, dt: 0, t: 0, iceAt: (x, z) => !this.holes.some((h) => hyp(h.x - x, h.z - z) < h.r), ground: height, raft: () => false, after: (t, f) => this.after(t, f) }
    this.input = new Input(ui, canvas); this.connect(); this.input.sens = S.sens
    await breathe(0); this.player = new Creature(this.env, 'wolf', 'alpha', 1.06); this.player.a.hero = true; this.den = new Den(this); this.wild = new Wild(this); this.shots = new Grab(this.stage.r); await breathe(0)
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; this.background(true); setTimeout(() => this.restoreGraphics(), 5000) }); canvas.addEventListener('webglcontextrestored', () => this.restoreGraphics())   // 顯示晶片把畫布收走了：先停下來，還回來（或五秒還沒還）就從檢查點重開
    addEventListener('resize', () => (this.held = 4)); this.tall.addEventListener('change', () => this.seen()); addEventListener('visibilitychange', () => this.seen()); addEventListener('pageshow', () => this.seen()); this.listenPortal(); addEventListener('pagehide', () => this.background(true)); void this.native()
    const bootPause = (window as any).__portalBoot
    if (bootPause) removeEventListener('message', bootPause)
    this.byPortal = !!(window as any).__paused
    onSaveError(() => this.hud.toast('@warn|無法暫存，請檢查剩餘空間'))
    this.seen(); onStale(() => this.newer())
    const early = () => !!(window as any).__go, off = () => { L?.classList.add('out'); setTimeout(() => L?.remove(), 350) }, loop = () => this.stage.r.setAnimationLoop((t) => this.frame(t)); await breathe(0)
    progress(72)
    const fromTitle = !early()
    if (fromTitle) {
      this.title(); await this.ready(); await breathe(0)
      await this.primePlay()
    } else await this.prepareOpening()
    await primed
    progress(85)
    await this.visible()
    if (early()) {
      this.covered = true
      if (!this.hidden) void this.sound.start()
      await this.play()
      if (!fromTitle) {
        if (this.state === 'den') await this.ready()
        await this.primePlay()
      }
      this.covered = false
    } else { this.titlePanel() }
    await this.visible(); progress(100); loop(); off()
    if (this.state !== 'title') this.afterStart()
  }
  private streaming = false
  private afterStart() {
    if (this.streaming || this.noRender) return
    this.streaming = true
    requestAnimationFrame(() => {
      void this.sound.decode()
      if (!this.safeGraphics) void this.stage.upgrade().catch(() => {})
      void prepaint(this.stage.forest).catch(() => {})
      if (!S.m) void loadSpecies('hare').catch(() => {})
    })
  }
  private skipScene() {
    if (this.guide?.opening) this.guide.skipIntro()
    if (!this.cineFn) return
    if (this.lead || this.mission?.step === 'meet') this.cineT = this.cineDur
    else if (this.cineT > .9) this.cineSkip = 6
  }
  private shots!: Grab
  private async prepareOpening() {
    if (S.den || S.m || S.cp || S.done) return
    for (const id of ['frost', 'fir', 'iron']) {
      await this.gap(true)
      this.opening.set(id, new Wolf(this.env, PERSONAS[id]))
    }
  }
  /** 先把所有材質編譯好，避免遊戲中第一次出現動物時卡住 */
  private async primePlay() {
    const { stage: st, player: P } = this
    // 不能只編譯，雪地、極光、腳印與粒子要在鏡頭裡實際畫到。
    const yaw = st.cam.getWorldDirection(this.tp), px = P.pos.x + yaw.x, pz = P.pos.z + yaw.z
    st.trail.stamp(px, pz, 0, .16, Print.Paw, .55, 1, true)
    st.puffs.emit(px, P.pos.y + .7, pz, 0, 0, 0, .05, .18, .22, .7)
    const aurora = U.uAurora.value
    U.uAurora.value = 1
    // 新玩家第一次出門的三隻狼分批建好，先畫實心毛皮、各級網格與影子。
    if (this.state === 'title') await this.prepareOpening()
    for (const w of this.opening.values()) { w.place(px, pz, 0); w.render(.016); w.a.all() }
    const trail = st.scent.add('mate'), { x, z } = P.pos
    // 少於五點會被 ScentFX.flush 丟掉。預熱時要真的畫到絲帶。
    st.scent.lay(trail, [[x, z], [x + 12, z]], 4, 1, 1)
    try { await this.warm([], true, SPRING && S.m >= 6 && !this.hot.has('spring'), true) }
    finally {
      st.scent.remove(trail); U.uAurora.value = aurora
      for (const w of this.opening.values()) { w.a.visible = false; w.render(.016); st.scent.remove(w.trail) }
      st.trail.clearRoute()
    }
    await this.gap(true)
    this.draw(0)
  }
  private async warm(ks: string[], wait = false, bud = false, boot = false) { if (bud) { this.hot.add('spring'); this.stage.spring.prime(true) } const m = this.stage.cam, d = m.getWorldDirection(this.tp), x = m.position.x + d.x * 5, z = m.position.z + d.z * 5, c: Creature[] = []
    for (const [i, k] of ks.entries()) {
      if (wait) await this.gap(true)
      this.hot.add(k); const q = new Creature(this.env, k as any, (k === 'stag' ? 'deer' : k) as any); q.place(x + i * .3, z, 0); q.update(.016); q.render(.016); q.a.all(); c.push(q)
    }
    const s = U.uScent.value, P = this.player; if (boot) { this.wild.prime(); U.uScent.value = 1; P.a.fade = .5; P.render(.016); P.a.soften() } if (wait) await this.cook(); this.stage.render(0, P.pos)
    if (boot) {
      // 沿用縮圖的非同步 GPU fence，等上一張預畫真的完成再撤載入畫面。
      await new Promise<void>(resolve => {
        const limit = setTimeout(resolve, 350)
        const done = () => { clearTimeout(limit); resolve() }
        if (!this.shots.take(336, 192, 1.75, done)) done()
      })
    }
    this.wild.sleep(); if (bud) this.stage.spring.prime(false); U.uScent.value = s; P.a.fade = 1; c.forEach((q) => q.remove()) }
  private opening = new Map<string, Wolf>()
  private hot = new Set<string>(); /** 載入圖還蓋著，不用再演黑幕 */ private covered = false
  /** 首頁的播放鍵：接著上次，或從頭 */
  private play() { const cont = S.m > 0 || S.cp > 0 || S.done || S.den; if(!S.den)return this.begin(S.m,S.cp,!cont)
    if(S.run)return this.den.resume(S.run)
    if(S.m>=3&&S.m<19)return this.den.story()
    return this.enterDen() }
  private async modelsReady(kinds: string[]) {
    for (let i = 0; ; i++) {
      try { await Promise.all(kinds.map(loadSpecies)); return }
      catch {
        if (i < 2) await new Promise(r => setTimeout(r, 500 + i * 900))
        else { await this.again(); i = -1 }
      }
    }
  }
  private async need(kinds = ['pup']) {
    await this.modelsReady(kinds)
    const r = kinds.filter(k => !this.hot.has(k)), bud = SPRING && S.m >= 6 && !this.hot.has('spring')
    if ((r.length || bud) && !this.noRender) await this.warm(r, true, bud)
  }
  /** 模型失敗時先暫停開機逾時計時，等待玩家重試。 */
  private again() { return new Promise<void>((r) => { const L = document.querySelector<HTMLElement>('.boot'); if (L) { clearTimeout((window as any).__watch); L.style.display = 'none'; this.hud.root.classList.add('loading') } const p = this.hud.panel(`<button class="btn main rb xl" aria-label="再試一次">${ICON.retry}</button>`, 'dim'); p.querySelector('button')!.addEventListener('click', () => { this.hud.closePanel(); if (L) { L.style.display = ''; this.hud.root.classList.remove('loading') } r() }) }) }
  /** 讓顯示卡在背後把著色器編完再畫，主執行緒不用停下來等 */
  private async cook() { const st = this.stage; try { const q: Promise<unknown>[] = []; for (const o of [...st.scene.children]) if (!(o as THREE.Light).isLight && (!o.userData.late || this.hot.has('spring'))) { q.push(st.r.compileAsync(o, st.cam, st.scene)); await breathe(6) } if (this.raw || this.mission?.T) q.push(st.shade()); await Promise.race([Promise.all(q), new Promise((r) => setTimeout(r, 2500))]) } catch { /* 編不了就照舊 */ } }
  private dark(sec: number) {
    if (this.covered) return Promise.resolve()
    this.hud.root.classList.add('loading')
    return this.hud.fade(1, Math.min(sec,.2))
  }
  private async light(sec: number) {
    await this.hud.fade(0, this.covered ? 0 : Math.min(sec,.25))
    this.hud.root.classList.remove('loading')
  }
  private async native() { try { const { App } = await import('@capacitor/app'); const { Capacitor } = await import('@capacitor/core'); if (!Capacitor.isNativePlatform()) return; App.addListener('backButton', () => { if (this.switching || this.hidden) return; if (this.shutMap) this.shutMap(); else if (this.state === 'play') this.pause(); else if (this.state === 'pause') this.resume(); else if (this.state === 'fail' || this.state === 'end') { this.hud.closePanel(); this.leave() } else if (this.state === 'den') this.den.back(); else if (this.state === 'title') { if (document.querySelector('#ui .panel.title')) void App.exitApp(); else { this.save(); this.titlePanel() } } }); App.addListener('pause', () => { this.away = true; this.seen() }); App.addListener('resume', () => { this.away = false; this.seen() }) } catch { /* 網頁版 */ } }
  private safeGraphics = false
  /** 畫布被系統收走了 */ private lost = false
  private restoreGraphics() {
    if (document.hidden || !this.lost) return
    if (!this.safeGraphics) return location.reload()
    // 已用低畫質重開過，避免同一台手機反覆重載。
    if (document.querySelector('.newer')) return
    const b = document.createElement('button')
    b.className = 'newer'; b.setAttribute('aria-label','再試一次')
    b.innerHTML = '<i class="btn main rb xl">'+ICON.retry+'</i>'
    b.addEventListener('click', () => location.reload()); document.body.append(b)
  }
  /** 手機把 App 停住了（來電、分割畫面）：畫面可能還看得到，也要停 */ private away = false
  private listenPortal() {
    if (window.top !== window) addEventListener('message', e => {
      if (e.source !== parent || e.origin !== location.origin || e.data?.type !== 'portal-pause') return
      this.byPortal = !!e.data.paused; (window as any).__paused = this.byPortal; this.seen()
    })
  }
  /** 網頁看不到，或 App 被停住，任何一個就先停 */ private seen() { const h = this.away || this.byPortal || document.hidden || this.tall.matches; if (h !== this.hidden) this.background(h, this.byPortal || this.tall.matches) }
  /** 另一個視窗玩得比較新：這一頁停住（再玩也存不進去），按一下接上新的 */
  private newer() { if (this.hidden) return; this.background(true, true); const b = document.createElement('button'); b.className = 'newer'; b.innerHTML = `<i class="btn main rb xl">${ICON.retry}</i><b>別頁有新進度</b>`; b.addEventListener('click', () => location.reload()); document.body.append(b) }
  /** 入口網站的選單蓋上來了：安靜地停住，不跳自己的暫停頁；收起來就接著玩 */ private byPortal = false
  background(h: boolean, quiet = false) { if (!h && stale()) return location.reload(); if (this.lost) { if (!h) this.restoreGraphics(); h = true } this.hidden = h; this.hud.hold(h); this.sound.suspend(h); this.input.reset(); this.input.forget(); if (h) { if (this.mission instanceof Roundup) this.mission.cancel(); this.tripProgress(); save(); if (!quiet && !this.switching && this.state === 'play' && !this.cineFn) this.pause() } this.last = 0 }

  // —— 場次
  clear() {
    this.snap = this.stage.look2 = this.cineEnd = null
    this.shake = this.lull = this.mixIn = 0
    this.stage.understory?.clear()
    for(const e of this.hud.root.querySelectorAll('.otherPrey'))e.remove()
    if(this.guide?.opening)this.guide.skipIntro()
    this.guide=undefined
    this.input.onGrab=this.input.onTarget=this.input.onAction=undefined
    this.player.screenMove=false
    this.hud.root.classList.remove('lost','spark','meeting','finale','crossing')
    this.hud.root.classList.toggle('preview',this.switching && this.hud.root.classList.contains('simple'))
    this.looked = this.howlCd = this.peekT = 0; this.lastOrder = null; this.helped = false; { const c = this.coach; this.coach = new Coach(this); if (this.redo) this.coach.keep(c); this.redo = false } this.mission?.end(); this.mission = null; this.wild?.clear(); this.hud.calm(); for (const c of [...this.mates, ...this.pups, ...this.rivals, ...this.extra]) c.remove(); this.mates = []; this.pups = []; this.rivals = []; this.extra = []; this.herd?.remove(); this.herd = null; this.bear?.remove(); this.bear = null; this.target = null; this.stage.scent.trails = []; this.holes = []; this.syncHoles(); this.carrying = null; this.goal = null; this.timers = []; this.gust = 0; this.crumbs = []; this.cineFn = null; this.hud.cine(false); this.hud.say('', 0); this.hud.lock = null; this.hud.labelsOff(0); this.labels = 0; this.hud.bear(null); this.hud.alert(null); this.hud.hand(''); this.hud.objective(''); this.hint = ''; this.still = false; this.grip = 0; this.warned.clear(); this.stress = 0; this.sunk = 0; this.huddle = this.stalk = false; snowMod.deep = 0; this.adrenaline = this.stopT = this.punch = this.side = 0; this.hud.duel(null); this.hud.upwind(false); this.den.close(); this.player.pose({}); this.player.stun = 0; this.player.howlT = 0; this.ts = 1; this.white = 0; this.stage.terrain.uIce.uCrack.value.set(0, 0, 0, 0); U.uScent.value = this.player.rig.headLow = this.sniffT = this.scentT = this.brittle = 0; this.hud.sniff(false); this.coax = this.stall = this.helpT = this.voleN = this.voleT = 0; this.near = 1e9; this.stallStep = ''; this.stallFeat = -1; this.hud.coax(''); this.float(null); const V = this.stage.spring; V.season(0, 0, 0); V.flow(0) }
  /** 河面上有浮冰：所有動物改踩在冰上 */
  float(F: Floes | null) { this.floes = F; this.env.ground = F ? (x, z) => F.ground(x, z) : height; this.env.raft = F ? (x, z) => !!F.at(x, z) : () => false }
  /** 已經找回來的家人（先後順序）：首頁只站這幾隻，最新的那隻就在主角旁邊看著你 */
  static found() { return S.m > 0 || S.done || S.den ? ['frost', 'fir', 'iron'] : ['frost', 'fir'].slice(0, S.cp) }
  title() { this.clear(); this.state = 'title'; const [x, z] = PLACES.start; const W = denThaw(); this.stage.sky.set(W ? 'eve' : 'dusk'); if (W) { this.stage.spring.season(...W); this.stage.spring.flow(.9) } else { U.uAurora.value = .8; U.uStars.value = .8 } this.wind.set(2.4, 0, 1); this.snowAmt = W ? 0 : .45; const px = x + 2, pz = z - 3; this.player.place(px, pz, -2.3); this.stage.trail.clear(); clearPacked(); const fam = Game.found(); fam.forEach((id, k) => { const w = this.join(id), i = fam.length - k; if (i === 1) { w.place(px + 1.55, pz + 1.25, -2.72); w.rig.want.sit = 1 } else { w.place(px + (i === 2 ? 1.95 : -4.3), pz + (i === 2 ? 5.2 : 5.6), i === 2 ? -2.5 : 2.6); w.rig.want.sit = i === 2 ? 1 : 0 } }); this.hud.show(false); this.sound.mood('calm'); this.sound.loop('wind', .35); this.sound.loop('forest', .3); this.sound.loop('blizzard', 0); this.idleT = 5 }
  private portal(){
    return window.parent && window.parent!==window?'<button class="btn rb" data-k="portal" aria-label="主頁">'+ICON.home+'</button>':''
  }
  private portalHome(){
    this.save()
    if(window.parent!==window)window.parent.postMessage({type:'portal-home'},location.origin)
  }
  titlePanel() {
    const cont = S.m > 0 || S.cp > 0 || S.done || S.den; const pic = cont ? S.last || Object.values(S.book).reverse().find((b) => b.img)?.img : ''; const p = this.hud.panel(`<h1>狼群之冬</h1>${S.rescued ? `<div class="brood" aria-label="新家 ${S.rescued}/5">${ICON.haven}${ICON.head.repeat(S.rescued)}</div>` : ''}<div class="row"><button class="${pic ? 'again' : 'btn main rb xl'}${SPRING && S.m >= 6 && S.m < 19 ? ' bud' : ''}" data-k="go" aria-label="${cont ? '接著玩' : '開始'}" ${pic ? `style="background-image:url(${pic})"` : ''}>${ICON.play}<b class="peakTitle">${this.den.nextName()}</b></button><button class="btn rb" data-k="set" aria-label="設定">${ICON.gear}</button>${this.portal()}</div>`, 'title')
    p.querySelectorAll<HTMLElement>('[data-k]').forEach(b => b.addEventListener('click', () => {
      if (p.classList.contains('starting')) return
      if(b.dataset.k==='portal')return this.portalHome()
      if (b.dataset.k === 'set') { void this.sound.start(); this.settings(() => this.titlePanel(), cont); return }
      p.classList.add('starting')
      // 音訊需使用者手勢，這裡只恢復已開好的 context。先讓瀏覽器畫出按下回饋。
      void this.sound.start()
      requestAnimationFrame(() => this.hud.later(() => {
        if (this.state === 'title' && p.classList.contains('starting')) void this.play()
      }, 0))
    }))
  }
  private confirmNew() { const p = this.hud.panel(`<h2>清空進度？</h2><div class="row"><button class="btn main" data-k="no">不要</button><button class="btn" data-k="yes">清空</button></div>`, 'dim'); p.querySelector('[data-k=no]')!.addEventListener('click', () => this.titlePanel()); p.querySelector('[data-k=yes]')!.addEventListener('click', () => { reset(); void this.begin(0, 0, true) }) }
  toTitle() { this.save(); this.state = 'title'; void this.hud.fade(1, .4).then(() => { this.title(); this.titlePanel(); void this.hud.fade(0, .8) }) }
  /** 離開目前場次：出獵回巢穴，故事回標題 */
  leave() { if (this.mission?.T && S.den) void this.enterDen(); else this.toTitle() }
  async enterDen(sky?: string) { this.save(); this.hud.closePanel(); await this.dark(.4); await this.need(); await this.visible(); this.den.enter(sky); await this.light(.7) }
  /** 正式版量測入口。只有切到實驗存檔後的 __game 會呼叫。 */
  async crossingScene(chapter:18|19, point='start') {
    this.onDebug=null; this.input.fake=false
    S.den=S.done=true; S.m=chapter-1; S.run=null
    await this.trip(this.den.tale(),point==='start'?0:point==='pup'?1:point==='bridge'?2:point==='spring'&&chapter===19?3:4)
    if(point==='final' && this.mission instanceof Crossing)this.guide?.press(false)
    return this.mission?.title
  }
  async ravenScene(point: 'start' | 'bear' | 'food' | 'final') {
    this.onDebug = null; this.input.fake = false
    S.den = S.done = true; S.m = 16; S.run = null
    await this.trip(this.den.tale(), point === 'start' ? 0 : point === 'bear' ? 7 : 16)
    if (point === 'final' && this.mission instanceof Raven) this.mission.finale()
    return this.mission?.title
  }
  async roundupScene(chapter: 15 | 16, point: 'start' | 'gust' | 'final') {
    this.onDebug = null; this.input.fake = false
    S.den = S.done = true; S.m = chapter-1; S.run = null
    await this.trip(this.den.tale(), point === 'gust' ? 4 : 0)
    if (point === 'final' && this.mission instanceof Roundup) { this.guide?.skipIntro();this.mission.finale() }
    return this.mission?.title
  }
  async slopeScene(chapter: 13 | 14, point: 'start' | 'rescue' | 'final' | 'howl') {
    this.onDebug = null; this.input.fake = false
    S.den = S.done = true; S.m = chapter - 1; S.run = null
    const T = this.den.tale(), gates = course(chapter === 14, T.seed)
    const cp = point === 'rescue' ? Math.max(0, gates.findIndex(q => q.kind === 'cub')) : point === 'start' ? 0 : gates.length - 1
    await this.trip(T, cp)
    if (point === 'howl' && this.mission instanceof Descent) this.mission.finale()
    return this.mission?.title
  }
  /** 出獵：每日、自選或故事的一趟 */
  async trip(T: Trip, cp = 0, stat = stat0()) {
    const pending = S.run
    this.hud.closePanel(); await this.dark(.35); await this.need(cp>=WON ? ['pup'] : models(T)); await this.visible()
    if (S.run !== pending || (cp >= WON && pending?.T !== T)) return void this.light(.7)
    if (cp >= WON && isRelay(T) && S.run?.T === T) S.run.party = this.crew().slice(0, 1)
    if (cp >= WON || (T.type === 'floe' && cp >= (T.hard ? 3 : 2))) { this.den.enter(); this.den.results(T, stat); return void this.light(.7) }   // 上次已經做完、結尾沒看完就關掉：直接拿成績，不用再做一次
    this.switching = true; this.input.enabled = false
    this.clear(); this.warmth = this.sta = this.hp = 1; this.food = Math.max(.6, S.food); this.state = 'play'; this.stage.trail.clear(); clearPacked(); snowMod.deep = T.mods.includes('deep') ? .26 : 0; if (S.run?.T !== T) S.run = { T, cp, stat: { ...stat }, prep: S.prep, party: S.party.slice() }
    if (isRelay(T)) {
      const run = S.run, party = this.crew().slice(0, 1)
      // 第七輪存整隊，當時救援名單未排除同伴。第九輪已只存實際出勤者。
      // 有歧義的單人故事檔由巢穴先確認名單。自選是第九輪才新增。
      const legacy = cp > 0 && T.story === 11 && !run.pups && run.party.length > 1
      const slots = legacy ? brood(3).map(m => m.id) : run.pups
      run.party = party
      run.pups = brood(3, party, slots).map(m => m.id)
    }
    const M = (this.mission = trip(this, T)); this.lead = true; M.stat = { ...stat }; M.start(cp); if (!(M instanceof Descent || M instanceof Roundup || M instanceof Raven || M instanceof Crossing) && !cp && !T.story && !THAW[T.type]) M.bury(); this.camYaw = this.player.yaw; this.camPitch = .11; this.camPos.set(0, 0, 0); this.learned(); this.hud.show(true); this.stage.trail.update(this.stage.r, this.player.pos.x, this.player.pos.z, 0); await this.ready(); await this.visible()
    const fade = this.light(.7)
    if (M.step === 'chorus' || M instanceof Descent || M instanceof Roundup || M instanceof Raven || M instanceof Crossing) await fade
    this.startPlaying()
  }
  /** 黑畫面時先把這一場會用到的材質編好、先畫一張，淡入後才不會頓 */
  private async ready() {
    if (this.noRender) return; await breathe(8); await this.cook(); await this.visible(); this.last = 0
    if (this.raw) { this.raw = false; this.camera(1 / 60); this.clearView(1 / 60); this.stage.prep(); for (const c of this.all()) c.render(1 / 60); await breathe(0); this.ui(); await breathe(0); await this.stage.thaw(this.player.pos) }
    await this.visible(); this.draw(1 / 60)
  }
  /** 還沒畫過第一張 */ private raw = true
  /** 組裝場景期間由換場流程獨佔第一幀，禁止輸入和模擬。 */
  private switching = false
  private visible() { if (this.hidden) return new Promise<void>(resolve => this.hud.later(resolve, 0)) }
  /** 分幀後若入口暫停中，等 HUD 恢復才繼續。 */
  private async gap(on: boolean) {
    if (on && !this.noRender) await new Promise<void>(r => { requestAnimationFrame(() => setTimeout(r, 0)); setTimeout(r, 90) })
    await this.visible()
  }
  private startPlaying() {
    this.switching = false; this.input.enabled = true
    if (!this.covered) this.afterStart()
    if(this.hud.root.classList.contains('simple') && this.mission){
      this.guide=new Guide(this)
      if(this.cineFn)this.cineSkip=Math.max(1,this.cineDur/2.8)
      else this.lead=false
    }
    this.input.reset(); this.input.forget(); this.last = 0
    if (this.guide && this.mission?.step === 'move') {
      this.camYaw=this.guide.angle; this.camDist=3.55; this.fov=51
      this.camPos.set(0,0,0)
      this.camera(0)
      this.stage.cam.updateMatrixWorld()
      this.ui()
    }
    this.save()
  }
  /** 這次換場是同一關重來 */ private redo = false
  retry() { this.tripProgress(); const M = this.mission; this.cineEnd = null; this.redo = true; if (M?.T) void this.trip(M.T, S.run?.cp || 0, S.run ? { ...stat0(), ...S.run.stat } : stat0()); else void this.begin(Math.min(S.m,3), S.cp) }
  /** 出獵途中的足跡 */
  track(cp: number) { const M = this.mission; if (M?.T && S.run) { S.run.cp = cp; S.run.stat = { ...M.stat }; this.save() } }
  /** 贏了：從這一刻起，關掉再開也算贏 */ clinch() { if (this.mission?.T) this.track(WON) }
  /** 這一趟帶誰：隊伍裡會走路的，最少 min 隻 */
  crew(min = 1) { const T = this.mission?.T; const ids = (S.run?.party || S.party).filter((i) => (member(i)?.stage || 0) > 0); for (const m of adults()) if (ids.length < min && !ids.includes(m.id)) ids.push(m.id); return ids.slice(0, T?.mods.includes('duo') ? Math.max(1, min) : 3) }
  async finish() { const M = this.mission!; this.state = 'end'; this.hud.show(false); this.input.reset(); this.den.results(M.T!, M.stat) }
  get keen() { return gift('keen', S.run?.party) || S.run?.prep === 'nose' }
  get pals() { return this.mates.filter((m) => m.here && !m.gone) }
  /** 見聞錄：第一次遇到就記下來，附一張當時的小照片 */
  note(id: string) { const o = S.book[id]; if (o) { if (!o.img && !this.snap && !this.tried.has(id) && this.state === 'play' && !this.cineFn) { this.tried.add(id); this.snap = { id, t: .5 } } return }   // 上次沒拍到的，再遇見時補拍
     const b = BOOK.find((q) => q.id === id); if (!b) return; S.book[id] = { d: dayKey() }; this.hud.toast('@book'); if (!this.snap) this.snap = { id, t: .5 } }
  /** 拍一張小照片放進見聞錄。用非同步的縮圖：直接把整張畫面讀回來會卡住一幀（降速 5 倍時 260 ms） */
  private photo(id: string) {
    if (id === '@last') this.lastShot = this.env.t
    const scene = this.mission, book = S.book
    const W = id === '@last' ? 336 : 168; return this.shots.take(W, W * 4 / 7, 1.75, (c) => c.toBlob((b) => { if (!b) return; const f = new FileReader(); f.onload = () => { if (scene !== this.mission || book !== S.book) return; if (id === '@last') { S.last = f.result as string; save() } else if (S.book[id]) { S.book[id].img = f.result as string; save() } }; f.readAsDataURL(b) }, 'image/jpeg', .72))
  }
  /** 每秒看一次：走到哪、看見什麼 */
  private witness() { const P = this.player.pos, st = this.stage.sky, r = regionAt(P.x, P.z); if (r && reach(r)) this.note('r-' + r); if (st.cur.storm > .6) this.note('storm'); if (st.name === 'fog') this.note('fog'); if (this.mission?.T?.mods.includes('moon')) this.note('moon'); if (U.uAurora.value > .5 && st.cur.storm < .2) this.note('aurora'); if (this.rivals.some((q) => !q.gone && dist(q.pos, P) < 40)) this.note('rival'); if (this.bear && !this.bear.away) this.note('bear') }
  /** 撞擊回饋：頓一下、鏡頭一震、雪炸開、手機震一下 */
  impact(p: THREE.Vector3 | P2, k = 1, nice = false) { this.stopT = nice ? .10 : .06; this.shake = Math.max(this.shake, .3 + k * .25); this.kick(nice ? -7 : -4); this.sound.play('thump', Math.min(1, .6 + k * .3), nice ? .92 : 1); const y = 'y' in p ? p.y : height(p.x, p.z); this.stage.puffs.burst(this.tp.set(p.x, y + .4, p.z), Math.round(12 + k * 14), 2.4 + k, .7 + k * .35, .7); this.buzz(nice ? 34 : 18); if (nice) { this.sta = Math.min(1, this.sta + .16); this.hud.cue('pounce', true); this.note('nice') } }
  kick(f: number) { this.punch += f }
  /** 震動；可以給一串：震、停、震…（毫秒） */ buzz(ms: number | number[]) { if (S.buzz && !this.noRender && navigator.userActivation?.hasBeenActive !== false) try { navigator.vibrate?.(ms) } catch { /* 不支援 */ } }
  free(k: string) { this.warned.delete(k) }
  stranger(p: Persona) { const w = new Wolf(this.env, p); w.here = false; w.slot = this.mates.length; this.mates.push(w); return w }
  /** 已過關，還沒選能力。重開也要讓玩家自己選一次。 */
  wonChapter() { this.checkpoint(WON) }
  reward(m: number) {
    this.choose(['狼群重聚', '第一次狩獵', '到家了'][m]+(this.guide?' → '+['落後的那一隻','冰河','白色之夜'][m]:''), () => {
      this.state = 'choose'
      if (m === 2) S.den = true
      this.checkpoint(0, m + 1)
      void this.begin(m + 1, 0)
    })
  }
  /** 從某任務的檢查點開始 */
  async begin(m: number, cp: number, fresh = false) {
    if (cp === WON && m < 3) {
      this.hud.closePanel()
      if (this.raw) { this.title(); await this.ready() }
      await this.visible(); this.reward(m)
      return
    }
    this.hud.closePanel(); if (!fresh) await this.dark(.35); if (m > 0) await this.need(m===1 ? ['deer','stag'] : m===2 ? ['pup'] : ['bear','deer','pup']); await this.gap(fresh)
    this.switching = true; this.input.enabled = false
    this.timed('start-clear', () => this.clear())
    await this.gap(fresh)
    if (!(m === 3 && S.done && S.m === 4)) { S.m = m; S.cp = cp }
    this.warmth = 1; this.sta = 1; this.hp = 1; this.food = Math.max(.5, S.food); this.state = 'play'; if (!fresh) { this.stage.trail.clear(); clearPacked() }
    this.mission = new MISSIONS[Math.min(m, MISSIONS.length - 1)](this)
    this.lead = true
    this.timed('start-scene', () => this.mission!.start(cp))
    this.camYaw = this.player.yaw; this.camPitch = .11; this.camPos.set(0, 0, 0)
    await this.gap(fresh)
    this.timed('start-controls', () => { this.learned(); this.hud.show(true) })
    await this.gap(fresh)
    this.timed('start-trail', () => this.stage.trail.update(this.stage.r, this.player.pos.x, this.player.pos.z, 0))
    if (!fresh || this.raw) await this.ready()
    await this.visible(); void this.light(fresh ? .1 : .7); this.startPlaying()
  }
  /** 正式版時間軸保留每項首次耗時，方便與手機的長工作起點交叉比對。 */
  private measured = new Set<string>()
  timed(name: string, work: () => void) {
    if (this.measured.has(name)) return work()
    this.measured.add(name)
    const start = performance.now()
    work()
    performance.measure?.('wolf:' + name, { start })
  }
  checkpoint(cp: number, m = S.m) { if (S.done && S.m === 4 && m === 4 && cp) return; S.m = m; S.cp = cp; S.food = this.food; this.save() }
  private tripProgress() {
    const m = this.mission
    if (m instanceof Descent || m instanceof Roundup || m instanceof Raven || m instanceof Crossing || m instanceof Patrol) m.progress()
    if (m?.T && S.run?.T === m.T && S.run.cp !== WON) {
      if (m.T.type === 'gorge' && !S.run.cp) S.run.climbing = m.step === 'climb'
      S.run.stat = { ...m.stat }
    }
    if (m instanceof Chorus && m.step === 'chorus' && S.run && S.run.T === m.T) { m.progress(); S.run.stat = { ...m.stat } }
  }
  save() { this.tripProgress(); S.food = this.food; save(); if ((this.state === 'play' || this.state === 'den') && !this.snap && !this.noRender && this.env.t - this.lastShot > 20) this.snap = { id: '@last', t: this.cineFn ? 9 : 2 } }
  /** 標題上「接著玩」的那張小圖：上次在哪裡 */ private lastShot = -99
  join(id: string) {
    let w = this.opening.get(id)
    if (w) { this.opening.delete(id); w.a.visible = true; w.scent('mate') }
    else w = new Wolf(this.env, PERSONAS[id] || persona(member(id)!))
    w.slot = this.mates.length; this.mates.push(w); return w
  }
  /** 帶著已找回的同伴開場：站在兩旁偏前，不擋在鏡頭和主角中間 */
  team(ids: string[], x: number, z: number, yaw: number) { this.player.place(x, z, yaw); ids.forEach((id, i) => { const w = this.join(id), a = yaw + (i % 2 ? 1 : -1) * (1.15 - (i >> 1) * .55), D = 2.5 + i * .5; w.place(x + Math.sin(a) * D, z + Math.cos(a) * D, yaw) }) }
  after(t: number, f: () => void) { this.timers.push({ t, f }) }
  /** 旁白：只留故事裡的幾句 */
  say(t: string, sec = 4.6) { this.hud.say(t, sec); if (this.sound.hasVoice && !this.noRender) void this.sound.speak(t) }
  /** 群令用過幾次：熟了就把輪盤上的字收起來 */
  private use(a: string) { S.used[a] = (S.used[a] || 0) + 1; if (S.hands[a] === 3) this.learned() }
  private learned() { this.hud.known(Object.keys(S.hands).filter((k) => S.hands[k] >= 3)) }
  once(k: string, f: () => void) { if (!this.warned.has(k)) { this.warned.add(k); f() } }
  has(t: Trait) { return S.traits.includes(t) }
  cine(dur: number, fn: CineFn, end?: () => void) { this.cineFn = fn; this.cineT = 0; this.cineDur = dur; this.cineEnd = end || null; this.cineSkip = 0; this.hud.cine(true); this.input.calm(); this.player.wantSpeed = 0; this.stalk = false }
  get inCine() { return !!this.cineFn || this.mission instanceof Crossing && this.mission.cinematic || this.mission instanceof Raven && (this.mission.step === 'sky' || this.mission.step === 'over') }
  /** 開場過場還在演，就先教搖桿：一推就收掉過場、開始走 */ tease() { this.after(.5, () => { if (this.cineFn) this.hud.tease(true) }) }

  // —— 畫面板
  pause() {
    if(this.state!=='play')return
    this.state='pause'
    if(this.mission instanceof Roundup)this.mission.cancel()
    this.input.reset();this.save()
    this.pausePanel()
  }
  private pausePanel(){
    const key=(k:string,label:string,icon:string,on=false)=>`<button class="btn rb ${k==="assist"?"pref":""} ${on?'on':''}" data-k="${k}" aria-label="${label}">${icon}</button>`
    const p=this.hud.panel(`<div class="po">
      ${key('out','回首頁',ICON.back)}${key('re','重來',ICON.retry)}${key('how','操作',ICON.help)}${this.portal()}
      ${S.den?key('den','巢穴',ICON.head):''}${key('map','地圖',ICON.map)}${key('set','設定',ICON.gear)}
      ${key('swap','左右手互換','<span>⇄</span>',!!S.swapped)}${key('assist','幫忙','<span>幫忙</span>',S.assist!==false)}
      </div><button class="pg" data-k="go" aria-label="繼續"><i class="btn main rb xl">${ICON.play}</i></button>`,'dim ps')
    p.querySelectorAll<HTMLElement>('[data-k]').forEach(b=>b.addEventListener('click',()=>{
      if(this.hidden||this.state!=='pause')return
      switch(b.dataset.k){
        case 'go':return this.resume()
        case 'map':this.state='play';return this.openMap()
        case 'how':this.resume();this.hud.rehand();if(this.guide)this.guide.idle=3;return
        case 'set':return this.settings(()=>this.pausePanel())
        case 'swap':S.swapped=!S.swapped;this.guide?.layout();break
        case 'assist':S.assist=S.assist===false;if(this.guide)this.guide.auto=false;break
        default:{
          const k=b.dataset.k
          const confirm=this.hud.panel(`${b.innerHTML}<div class="row">${key('no','否',ICON.close)}${key('yes','是','✓',true)}</div>`,'dim confirm')
          confirm.querySelector('[data-k=no]')!.addEventListener('click',()=>this.pausePanel())
          confirm.querySelector('[data-k=yes]')!.addEventListener('click',()=>{
            if(this.hidden||this.state!=='pause')return
            this.hud.closePanel()
            if(k==='portal')this.portalHome()
            else if(k==='re')this.retry()
            else if(k==='den'){this.save();void this.enterDen()}
            else this.toTitle()
          })
          return
        }
      }
      save();this.pausePanel()
    }))
  }
  private mapPins: Pin[] = []
  private homePin = denPin()
  private putPin(i: number, k: Pin['k'], p: P2, c?: string, yaw?: number) {
    const q = this.mapPins[i] ||= { k, x: 0, z: 0 }
    q.k = k; q.x = p.x; q.z = p.z; q.c = c; q.yaw = yaw
  }
  private pins(): Pin[] {
    let n = 0
    if (S.den) this.putPin(n++, 'den', this.homePin)
    for (const m of this.mates) if (m.here) this.putPin(n++, 'mate', m.pos, m.p.color)
    for (const p of this.pups) if (!p.saved) this.putPin(n++, 'mate', p.pos, '#d9b98a')
    for (const r of this.rivals) if (!r.gone) this.putPin(n++, 'foe', r.pos)
    const goal=this.guide?.goal||this.goal
    if (goal) this.putPin(n++, 'goal', goal)
    this.putPin(n++, 'me', this.player.pos, undefined, this.player.yaw)
    this.mapPins.length = n
    return this.mapPins
  }
  /** 點小地圖：攤開整張地圖並暫停，看完點一下就回去 */
  openMap() {
    if (this.state !== 'play') return; this.state = 'pause'; if (this.mission instanceof Roundup) this.mission.cancel(); const p = this.hud.panel('<div class="atlas"><button class="x" data-k="go" aria-label="回到雪地"></button></div>', 'dim'); const now = regionAt(this.player.pos.x, this.player.pos.z); p.firstElementChild!.prepend(this.mission instanceof Descent || this.mission instanceof Roundup ? this.mission.atlas() : map(this.stage.forest, null, (r) => r === now || reach(r), 2.4, this.pins())); p.querySelector('.x')!.innerHTML = ICON.close
    let armed = false; const down = () => { armed = true }, click = () => { if (armed) shut() }, key = (e: KeyboardEvent) => { if (['m', 'p', 'escape'].includes(e.key.toLowerCase())) shut() }   // 打開地圖的那根手指放開時不算「點一下關掉」
    const shut = () => { ac.abort(); this.shutMap = null; clearInterval(idle); if (this.state === 'pause') this.resume() }; let rest = 0, held = 0; const idle = setInterval(() => { if (held > 0 || this.hidden) rest = 0; else if (++rest > 20) shut() }, 250), ac = new AbortController(), sig = { signal: ac.signal }; p.addEventListener('pointerdown', () => { held++; rest = 0 }, sig); for (const n of ['pointerup', 'pointercancel']) p.addEventListener(n, () => (held = Math.max(0, held - 1)), sig)   // 五秒沒碰就自己回到雪地；切到別的 App 時不算
    p.addEventListener('pointerdown', down, sig); p.addEventListener('click', click, sig); addEventListener('keydown', key, sig); this.shutMap = shut
  }
  resume() { this.hud.closePanel(); this.state = 'play'; this.input.reset(); this.input.back(); this.last = 0; void this.sound.start() }
  private bar(i: Icon, r: string, n: string, v: number, lo = 0, hi = 1, st = .05) { return `<label class="set">${ICON[i]}<input type="range" aria-label="${n}" min="${lo}" max="${hi}" step="${st}" value="${v}" data-r="${r}"></label>` }
  private vols() { return this.bar('music', 'music', '配樂', S.music) + this.bar('sound', 'fx', '音效', S.fx) + (this.sound.hasVoice ? this.bar('talk', 'voice', '語音', S.voice) : '') }
  private volBind(p: HTMLElement) { p.querySelectorAll<HTMLInputElement>('[data-r]').forEach((r) => r.addEventListener('input', () => { (S as any)[r.dataset.r!] = +r.value; this.sound.vol = { music: S.music, fx: S.fx, voice: S.voice }; this.sound.setVol(); this.input.sens = S.sens })); p.querySelectorAll('[data-r]').forEach((r) => r.addEventListener('change', () => save())) }
  /** 全部設定只在首頁和巢穴；玩到一半只調得到音量 */
  settings(back: () => void, fresh = false) {
    const p = this.hud.panel(this.vols() + `<div class="set">${ICON.gem}<div class="seg">${[['auto', '自動'], ['low', '低'], ['mid', '中'], ['high', '高']].map(([k, n]) => `<button data-t="${k}" class="${S.tier === k ? 'on' : ''}">${n}</button>`).join('')}</div></div><div class="set">${ICON.buzz}<div class="seg"><button data-b="1" class="${S.buzz ? 'on' : ''}">開</button><button data-b="" class="${S.buzz ? '' : 'on'}">關</button></div></div><div class="row"><button class="btn rb eco ${S.eco ? 'on' : ''}" data-k="eco" aria-label="省電">${ICON.eco}</button><button class="btn main rb" data-k="ok" aria-label="完成">${ICON.play}</button>${fresh ? '<button class="btn small" data-k="new">從頭開始</button>' : ''}</div>`, 'dim sets')
    this.volBind(p); p.querySelectorAll<HTMLElement>('[data-b]').forEach((b) => b.addEventListener('click', () => { S.buzz = !!b.dataset.b; this.buzz(25); p.querySelectorAll('[data-b]').forEach((q) => q.classList.toggle('on', q === b)) }))
    p.querySelectorAll<HTMLElement>('[data-t]').forEach((b) => b.addEventListener('click', () => { S.tier = b.dataset.t as any; S.autoTier = null; this.pace.reset(); this.setTier(S.tier === 'auto' ? (matchMedia('(pointer: coarse)').matches ? 'mid' : 'high') : S.tier as Tier); p.querySelectorAll('[data-t]').forEach((q) => q.classList.toggle('on', q === b)); save() })); p.querySelector('[data-k=eco]')!.addEventListener('click', (e) => { S.eco = this.pace.eco = !S.eco; this.pace.reset(); this.fit(); (e.currentTarget as HTMLElement).classList.toggle('on', S.eco); save() }); p.querySelector('[data-k=ok]')!.addEventListener('click', () => { save(); back() }); p.querySelector('[data-k=new]')?.addEventListener('click', () => { save(); this.confirmNew() })
  }
  setTier(t: Tier) { this.pace.floor = S.tier !== 'auto' || t === 'low'; this.pace.eco = S.eco; this.stage.prScale = this.pace.scale; this.stage.setTier(t) }
  /** 三選一成長 */
  choose(title: string, next: () => void) { const left = (Object.keys(TRAITS) as Trait[]).filter((t) => !this.has(t)); if (!left.length) return next(); this.state = 'choose'; this.input.reset(); this.hud.objective(''); const p = this.hud.panel(`<div class="cards" aria-label="${title}">${left.map((t) => `<button class="card" data-t="${t}">${TRAITS[t].icon}<b>${TRAITS[t].text}</b></button>`).join('')}</div>`, 'traits'); p.querySelectorAll<HTMLElement>('[data-t]').forEach((b) => b.addEventListener('click', () => { S.traits.push(b.dataset.t as Trait); this.sound.play('chime', .7); this.hud.closePanel(); this.state = 'play'; next(); this.save() })) }
  fail(why: string) {
    if(this.guide?.easy && this.state==='play'){
      this.hp=Math.max(this.hp,.6);this.warmth=Math.max(.55,this.warmth)
      for(const p of this.pups){p.cold=Math.min(.35,p.cold);if(p.inWater>0)p.inWater=Math.max(p.inWater,12)}
      this.hud.rehand();return
    }
    if (this.state !== 'play' || S.run?.cp === WON) return; this.coach.wait(15); this.state = 'fail'; this.sound.play('howl2', .35, .85); this.sound.mood(''); this.player.rig.want.lie = 1; this.input.reset(); this.failed(why) }
  /** 失敗頁：重來，或先看一次剛剛該做的動作 */
  private failed(why: string) { const p = this.hud.panel(`<h2>${why}</h2><div class="row"><button class="btn main rb xl" aria-label="重來">${ICON.retry}</button><button class="btn rb how" aria-label="操作">${ICON.help}</button></div>`, 'dim'); p.querySelector('.main')!.addEventListener('click', () => this.retry()); p.querySelector('.how')!.addEventListener('click', () => this.hud.reel(this.moves(), () => { if (this.state === 'fail') this.failed(why) })) }
  /** 重看示範的順序：剛剛要求的那個先放 */
  private moves() { if (this.mission instanceof Roundup) return ['post'] as Hand[]; if (this.mission instanceof Descent) return this.mission.moves(); if (this.mission instanceof Chorus && this.mission.step === 'chorus') return (this.mission.action === 'pounce' ? ['pounce', 'howl'] : ['howl', 'pounce']) as Hand[]; return [...new Set([this.hud.asks || this.coach.last, ...REEL(this.hud.allowed, !!this.bear || !!this.mission?.shove)])].filter((k) => k ) }

  // —— 主迴圈
  private pool: Creature[] = []
  /** 場上全部的動物。每格都會用到，陣列重複使用：拿了就地走訪，不要留著 */
  all(): Creature[] { return this.gather(this.pool) }
  private gather(o = this.cast) { let n = 0; o[n++] = this.player; const put = this.put; n = put(o, n, this.mates); n = put(o, n, this.pups); n = put(o, n, this.rivals); n = put(o, n, this.extra); if (this.herd) n = put(o, n, this.herd.members); if (this.bear) o[n++] = this.bear; o.length = n; return o }
  private put(o: Creature[], n: number, a: Creature[]) { for (let i = 0; i < a.length; i++) o[n++] = a[i]; return n }
  /** 上一格程式花了幾毫秒 */ private work = 0
  /** 同一份名單重複填，每格不開新陣列 */ private cast: Creature[] = []
  private spareTimers: typeof this.timers = []
  private tickTimers(dt: number) {
    const batch = this.timers
    if (!batch.length) return
    this.timers = this.spareTimers
    for (const job of batch) {
      job.t -= dt
      if (job.t <= 0) job.f()
      else this.timers.push(job)
    }
    batch.length = 0
    this.spareTimers = batch
  }
  private frame(now: number) {
    if (this.hidden || this.switching || this.tall.matches) return; const p = this.pace; if (!this.last) { p.rest(); this.last = 1 } p.calm = this.state === 'pause' || this.state === 'title' || this.state === 'end' || this.state === 'choose'; const raw = p.tick(now); if (raw < 0) return; if (this.state !== 'pause') this.held = 2; else if (this.held-- <= 0) return; const w0 = performance.now(); if (this.state === 'play' || this.state === 'den') { const a = p.watch(raw, this.work); if (a) this.adapt(a === 'down') }
    const t = Math.min(raw, .1); if (t > .05) { this.step(t / 2); this.step(t / 2) } else this.step(t)   // 掉到 20 格以下分兩步走：遊戲快慢不跟著格數變
    if (!this.noRender) this.draw(t)
    /* 過場和模擬用同一個時間，慢手機上才不會一個跑得比另一個快 */ this.work = performance.now() - w0
  }
  /** 暫停後再畫幾格就停手 */ private held = 0; /** 直拿手機：旋轉提示蓋著，時間停住（條件和 .rot 相同） */ private tall = matchMedia('(orientation:portrait) and (max-width:900px)')
  /** 模擬一步（自動測試會直接連續呼叫） */
  step(raw: number) {
    if (this.switching || this.hidden) return
    if(this.state==='play' && this.guide?.freeze(raw))return
    const act = this.state === 'play' || this.state === 'title' || this.state === 'choose' || this.state === 'fail' || this.state === 'end' || this.state === 'den'; if (!act) return
    if (this.stopT > 0) this.stopT -= raw; const dt = raw * (this.guide?.slow ? .48 : 1) * this.ts * (this.stopT > 0 ? .07 : 1); this.env.dt = dt; this.env.t += dt; this.input.poll(); this.onDebug?.(dt)
    if (this.state === 'play') {
      if(this.input.take('pause')) { this.pause();return }
      const preview=this.guide?.opening
      this.guide?.before(raw)
      if(preview && !this.cineFn){this.guide?.update(0);return}
      S.time += dt; this.tickTimers(dt); if (this.input.take('map') && !this.cineFn) { this.openMap(); return } if ((this.seeT -= dt) < 0) { this.seeT = 1; if (!this.cineFn && this.mission && !(this.mission instanceof Descent || this.mission instanceof Roundup) && !(this.mission instanceof Raven || this.mission instanceof Crossing) && this.mission.t > 4) this.witness() } }
    this.weather(dt)
    if (this.mission instanceof Crossing) {
      if(this.state==='play'){
        const m=this.mission
        if(!m.cinematic)this.control(dt)
        m.update(dt); this.coach.tick(dt)
        for(const c of this.gather())if(!c.carried)c.update(dt)
        if(this.carrying)this.hold(this.carrying)
        m.settle(dt)
        this.guide?.update(raw)
      }
      return
    }
    if (this.mission instanceof Raven) {
      if (this.state === 'play') {
        if (this.mission.step === 'followBird') this.control(dt)
        this.mission.update(dt)
        this.coach.tick(dt)
        for (const c of this.gather()) c.update(dt)
        this.mission.snowCover()
        this.guide?.update(raw)
      }
      return
    }
    if ((this.mission instanceof Descent || this.mission instanceof Roundup) && this.state !== 'title') {
      if (this.state === 'play') {
        this.mission.update(dt)
        this.guide?.update(raw)
        if (this.carrying) this.hold(this.carrying)
      }
      return
    }
    if (this.state === 'play') { this.control(dt); this.survive(dt); this.mission?.update(dt); this.wild.update(dt); { const w = this.state === 'play' && !this.inCine ? this.pups.find(inWater) : null; if (!w) this.hud.lock = null; else this.hud.lock ||= ['carry', '']; if (w) { this.goal = w.pos; this.hud.objective(''); this.hud.hand(dist(w.pos, this.player.pos) < 3.6 ? 'pounce' : 'soft') } }
      if(this.guide){
        this.coach.tick(dt)
      }else this.stuck(dt)
    } else { this.player.wantSpeed = 0; if (this.state === 'title') this.idle(dt); else if (this.state === 'den') this.den.tick(dt) }
    this.think(dt)
    for (const c of this.gather()) {
      const landed = c.update(dt)
      if (landed && c === this.player) this.mission?.onLand()
    }
    this.ice(dt); if (this.carrying) this.hold(this.carrying)
    if(this.state==='play')this.guide?.update(raw)
  }
  private idle(dt: number) { const n = this.mates[this.mates.length - 1]; if (n) n.look(this.stage.cam.position); this.idleT -= dt; if (this.idleT < 0) { this.idleT = rand(15, 22); this.player.howl(4.2); this.sound.howl(this.player, .55); const m = this.mates[this.mates.length > 1 ? 0 : 9]; if (m) this.hud.later(() => { if (this.state === 'title') { m.howl(3); this.sound.howl(m, .35) } }, 1700) } }
  /** 灰熊來時風雪歇一歇，看得清楚牠在哪 */ private lull = 0; /** 有東西正在靠近：風雪也先歇一歇 */ still = false
  private mixIn = 0
  private weather(dt: number) {
    const g = this.gust, st = this.stage.sky.cur, w = U.uWind.value; const T = this.env.t; this.windNow.x = damp(this.windNow.x, this.wind.x, .7, dt); this.windNow.z = damp(this.windNow.z, this.wind.z, .7, dt); const k = 1 + Math.sin(T * .37) * .18 + Math.sin(T * .91 + 1) * .12 + g * 4.2; w.set(this.windNow.x * k, 0, this.windNow.z * k)
    this.stage.snow.amount.value = damp(this.stage.snow.amount.value, clamp(this.snowAmt * (1 - this.lull * .45) + g * .7 * (1 - U.uThaw.value.x), 0, 1), .8, dt); U.uShake.value.z = Math.max(0, U.uShake.value.z - dt * .8); const foe = this.still || (this.bear && !this.bear.away) ? 1 : 0; this.lull = damp(this.lull, foe, 1.6, dt); U.uFog.value.x = st.fog * (1 - this.lull * .58) + g * .020 + this.white; U.uFog.value.z = Math.max(st.storm, g * .8)
    if ((this.mixIn -= dt) > 0) return
    this.mixIn = .1
    const s = Math.max(st.storm, g); this.sound.loop('blizzard', s * .75, .8); this.sound.loop('wind', .28 + Math.min(.4, k * .1), 1.5); this.sound.loop('forest', st.storm ? 0 : .35, 2); const rd = riverDist(this.player.pos.x, this.player.pos.z); const warm = U.uThaw.value.x; this.sound.loop('river', clamp(1 - rd / (28 + warm * 22), 0, 1) * (.5 + warm * .5) * (1 - s), 1); this.sound.loop('birds', warm > .3 && !st.moon && s < .2 ? .34 * warm : 0, 2.5)
  }
  /** 頭狼 */
  private control(dt: number) {
    if (this.mission?.step === 'chorus') { this.input.lookX = this.input.lookY = 0; return }
    const I = this.input, P = this.player, r = P.rig; const free = !this.cineFn; this.howlCd -= dt; let mag = free ? I.mag : 0; this.camYaw = wrap(this.camYaw - I.lookX * .0042 * I.sens); this.camPitch = clamp(this.camPitch + I.lookY * .0034 * I.sens, -.18, .95); if (Math.abs(I.lookX) + Math.abs(I.lookY) > .5) { this.lookIdle = 0; if (free && P.stun <= 0 && !P.airborne) this.looked += Math.abs(I.lookX) + Math.abs(I.lookY) } else this.lookIdle += dt; I.lookX = I.lookY = 0
    if (I.take('stalk') && free) { this.coach.tap('stalk'); this.stalk = !this.stalk } if (mag > 1.18 && !this.guide) this.stalk = false
    if (free && I.scent) this.sniffT = 1.7; else this.sniffT = free ? this.sniffT - dt : 0; const sm = this.sniffT > 0; const was = this.scentT;   // 按一下就夠：氣味再留 1.7 秒
    this.hud.sniff(sm && this.scentT < 1.1); this.scentT = sm ? this.scentT + dt : 0; if (sm && !was) { this.sound.play('sniff', .5) } U.uScent.value = damp(U.uScent.value, sm ? 1 : 0, sm ? 5 : 3, dt); this.stage.scent.range = (this.has('nose') ? 140 : 95) + perk('east') * 35 + (this.keen && this.mission?.T ? 25 : 0) + (this.stage.sky.name === 'fog' ? 30 : 0)
    const top = ((this.has('legs') ? 11.9 : 11.1) + perk('gorge') * .6 + this.adrenaline * .7) * (this.food < .08 ? .8 : 1); let sp = mag <= 0 ? 0 : mag < .5 ? .5 + mag * 1.9 : mag <= 1.18 ? lerp(1.45, 6.6, clamp((mag - .5) / .42, 0, 1)) : top; const sprint = mag > 1.18 && this.sta > .03 && !this.tired; if (mag > 1.18 && !sprint) sp = 5.2; if (this.stalk) sp = Math.min(sp, 1.75); if (sm && I.scent) sp = Math.min(sp, 4.4); if (this.carrying) sp = Math.min(sp, 3.4); if (this.mission?.approach) sp = Math.min(sp, 1.45); if (this.huddle && mag > .2) this.stalk = false
    if (P.stun > 0 || this.sunk > 0) sp = 0; if (P.howlT > 0) sp = 0
    const pace = this.mission?.pace ?? 4.6; if (this.helpT > 0 && free && mag < .05 && this.mission?.T && (isRelay(this.mission.T) || this.mission.T.type === 'hare' && this.mission.step === 'chase')) this.stalk = false; if (this.peekT > 0 && free) { this.peekT -= dt; const a = this.toward(); if (a !== null) this.camYaw = wrap(this.camYaw + wrap(a - this.camYaw) * (1 - Math.exp(-dt * 1.8))) } if (this.helpT > 0 && mag < .05 && free && !this.mission?.halt && (!this.stalk || pace < 2) && !sm && P.howlT <= 0 && P.stun <= 0 && this.sunk <= 0) { const a = this.toward(); if (a !== null) { P.wantYaw = a; sp = this.carrying ? Math.min(pace, 3.4) : pace; this.moved += P.speed * dt; this.lookIdle = 9; this.camYaw = wrap(this.camYaw + wrap(a - this.camYaw) * (1 - Math.exp(-dt * 1.2))) } } if (mag > .05) { P.wantYaw = this.camYaw - Math.atan2(I.mx, I.my); this.moved += P.speed * dt } if (free) P.wantSpeed = this.guide?.move(sp) ?? sp
    // 並肩：同伴貼在身邊一起跑，比較不累
    let mate = false
    if (sprint && P.speed > 7) for (const m of this.mates) if (m.here && m.speed > 6 && dist(m.pos, P.pos) < 3.1) { mate = true; break }
    this.side = damp(this.side, mate ? 1 : 0, 3, dt); if (this.side > .8) { this.sideT += dt; if (this.sideT > 1.6) this.note('side') } else this.sideT = 0
    const prep = this.mission?.T ? S.run?.prep : ''; const drain = (this.has('legs') ? .6 : 1) * (1 - perk('tundra') * .2) * (1 - this.side * .35) * (1 - this.adrenaline * .62) * (prep === 'full' ? .8 : 1)
    this.sta = clamp(this.sta + dt * (sprint && P.speed > 6 ? -.078 * drain * (1 + (1 - P.slow) * 1.4) : (P.speed > 4 ? .045 : .13) * (1 + perk('pine') * .35)), 0, .45 + .55 * clamp(this.food * 3, 0, 1)); if (this.sta <= .03) this.tired = true; if (this.sta > .28) this.tired = false; P.sta = this.sta
    if (free) { r.want.crouch = damp(r.want.crouch, this.stalk && !this.huddle ? 1 : 0, 9, dt); r.headLow = damp(r.headLow, sm ? 1 : this.stalk ? .5 : 0, 5, dt); r.want.feed = damp(r.want.feed, sm && P.speed < .6 ? .55 : 0, 5, dt) } this.hud.stalkOn(this.stalk)
    if (I.take('howl') && free) { this.coach.tap('howl'); if (!this.mission?.takeHowl()) this.howl() } const o = I.takeOrder(); if (o && free) { this.coach.tap(o); this.command(o) }; if (I.take('pounce') && free) { const M = this.mission; this.coach.tap('pounce'); if (M?.act()) M.onAct(); else if (M?.canDig()) M.dig(); else this.pounce() }
    const c = this.crumbs[this.crumbs.length - 1]; if (!c || dist(c, P.pos) > .7) { this.crumbs.push({ x: P.pos.x, z: P.pos.z }); if (this.crumbs.length > 60) this.crumbs.shift() }
  }
  tired = false
  howl() { if (this.howlCd > 0 || this.player.howlT > 0 || this.player.airborne) return; this.coach.did('howl'); this.howlCd = 5.5; this.howled++; if (this.mission) this.mission.stat.howl++; this.stalk = false; this.player.howl(3.3); this.sound.howl(this.player, .95)
    const here = this.mates.filter((m) => m.here && dist(m.pos, this.player.pos) < 90); here.forEach((m, i) => this.after(.9 + i * .55 + rand(.3), () => { m.howl(2.4); this.sound.howl(m, .7); if (!this.bear && !this.mission?.prey().length) m.command('follow') })); this.mission?.onHowl(here.filter((m) => dist(m.pos, this.player.pos) < 26).length); if (this.herd && this.herd.state === 'calm' && this.herd.active && dist(this.herd.center, this.player.pos) < 110) { this.herd.alert = Math.min(1, this.herd.alert + .75); this.herd.source = { x: this.player.pos.x, z: this.player.pos.z } } }
  command(o: Order, assisted = false) { if (!this.mates.length) return; if (!assisted && this.mission?.wantsOrder(o)) { this.coach.did(o); this.use(o) } this.lastOrder = o; this.orders++; this.mates.forEach((m) => m.command(o)); this.sound.play('bark', .55, rand(.95, 1.05)); this.player.rig.jaw = .8; this.hud.label(9, VIEW.w / 2, VIEW.h * .74, '@' + o, 'go'); this.after(.9, () => this.hud.label(9, 0, 0, '')); this.mission?.onOrder(o, assisted) }
  /** 面前最近、角度最合的目標 */
  /** 現在撲過去打得中嗎：夠近、面對牠、又不在牠正面 */
  sweet(T: Creature) { const P = this.player.pos; return dist(T.pos, P) < 5.4 && this.facing(T.pos, 1.15) && Math.abs(wrap(Math.atan2(P.x - T.pos.x, P.z - T.pos.z) - T.yaw)) > (T.kind === 'bear' ? 1.15 : .85) }
  /** 大按鈕要不要亮：眼前有撲得到的 */
  private ripe() { const hint = this.mission?.pounceHint(); if (hint != null) return hint; const P = this.player.pos, B = this.bear, T = this.target; return !!this.mission?.prey().some((c) => dist(c.pos, P) < 4.5) || !!(T && T.alive && T.known && this.sweet(T)) || !!(B && !B.away && this.sweet(B)) || this.wild.prey().some((c) => dist(c.pos, P) < 4.5) }
  facing(p: P2, half: number) { const a = Math.atan2(p.x - this.player.pos.x, p.z - this.player.pos.z); return Math.abs(wrap(a - this.player.yaw)) < half }
  private pounce() {
    const P = this.player; if (P.airborne || P.stun > 0 || this.sunk > 0) return; if (this.carrying) return this.drop(); const pup = this.pups.find((q) => q.inWater > 0 && dist(q.pos, P.pos) < 3.6) || (this.actKind === 'carry' ? this.pups.find((q) => !q.carried && !q.saved && dist(q.pos, P.pos) < 1.9) : null); if (pup) return this.grab(pup)
    if (this.sta < .08) return; this.pounced++; this.stalk = false; this.sta = Math.max(0, this.sta - .13); this.sound.play('whoosh', .45, rand(.95, 1.1)); const lead = this.input.mag > .1 || this.stall < 4 ? null : this.toward(); let yaw = this.input.mag > .1 ? P.wantYaw : lead ?? P.yaw, d = clamp(3.0 + P.speed * .24, 3.4, 5.6); const B = this.bear, list: Creature[] = [...(this.herd?.members.filter((q) => q.alive) || []), ...(B && !B.away ? [B] : []), ...this.rivals.filter((q) => !q.leave), ...(this.mission?.prey() || []), ...this.wild.prey()]; let T: Creature | null = null, best = (this.guide?.easy && this.mission?.step==='thief'?6.7:5.4) + P.speed * .22; for (const q of list) { const m = dist(q.pos, P.pos); if (m < best && (this.guide?.easy || this.facing(q.pos, 1.15))) { best = m; T = q } }
    if(this.guide?.easy && this.target?.known && this.target.alive && dist(this.target.pos,P.pos)<5.5)T=this.target
    if (T) { const rl = Math.abs(wrap(Math.atan2(P.pos.x - T.pos.x, P.pos.z - T.pos.z) - T.yaw)), good = T.kind === 'hare' ? !!(T as any).open : P.speed > 5.5 && best > 2.6 && best < 5.2 && rl > 1.7; const tx = T.pos.x + Math.sin(T.yaw) * T.speed * .35, tz = T.pos.z + Math.cos(T.yaw) * T.speed * .35; yaw = Math.atan2(tx - P.pos.x, tz - P.pos.z); d = clamp(hyp(tx - P.pos.x, tz - P.pos.z) - .7, 1.2, 5.4); this.after(.40, () => this.land(T!, good)) } else this.after(.56, () => this.vole()); P.leap(yaw, d)
  }
  private land(T: Creature, good = false) {
    const P = this.player, reach = T.kind === 'bear' || T.kind === 'musk' ? 3 : 2.3, own = !!this.mission?.prey().includes(T); if (!T.alive || (dist(T.pos, P.pos) > reach + (this.guide?.easy?2.7:.6) && T.kind !== 'hare')) return; const rel = Math.max(this.guide?.easy?1.2:0,Math.abs(wrap(Math.atan2(P.pos.x - T.pos.x, P.pos.z - T.pos.z) - T.yaw))); const hit = () => this.coach.did('pounce');   /* 撲中了才算學會；任務自己的獵物由任務判斷中了沒 */ if (own) { this.mission!.struck(T, rel, good); return } if (this.wild.struck(T, good)) return; const ok = T.kind === 'deer' || T.kind === 'stag' ? (T as Deer).weak && rel >= .85 : rel > 1.15; this.impact(T.pos, T.kind === 'bear' ? 1.2 : .8, good && ok); if (good && ok && this.mission) this.mission.stat.nice++
    if (T.kind === 'bear') { const b = T as Bear; if (rel > 1.15) { hit(); b.nip(P, .062); P.shoveX = Math.sin(P.yaw + 2.6) * 5; P.shoveZ = Math.cos(P.yaw + 2.6) * 5; this.mission?.onHit(T, true) } else this.hit(.22, 'round'); return }
    if (T instanceof Rival) { hit(); T.stun = .7; T.shoveX = Math.sin(P.yaw) * 6; T.shoveZ = Math.cos(P.yaw) * 6; this.sound.at('yelp', T.pos, .6); this.mission?.onHit(T, true); return }
    const d = T as Deer; if (rel < .85) { this.onKick(P, d); return } if (!d.weak) { P.stun = .8; P.shoveX = Math.sin(P.yaw + 2.6) * 6; P.shoveZ = Math.cos(P.yaw + 2.6) * 6; this.hud.cue('eye'); this.mission?.onHit(T, false); return }
    hit(); d.hits++; d.sta = Math.max(0, d.sta - .3); this.sound.at('snort', d.pos, .8, .9); this.mission?.onHit(T, true)
  }
  hit(n: number, why: Icon | '' = '') { if (this.hurtT > 5.2 && n < .5) return; if (this.mission) this.mission.stat.hurt++; this.buzz(60); this.stopT = .05; this.hp = Math.max(0, this.hp - n); this.hurtT = 6; this.shake = .7; this.sound.play('yelp', .55, .85); if (why) this.hud.cue(why); if (why === 'dodge') this.coach.wait(12, 'dodge'); if (this.hp <= 0) this.fail('頭狼倒下了') }
  onKick(w: Creature, d: Deer) { const a = Math.atan2(w.pos.x - d.pos.x, w.pos.z - d.pos.z); w.stun = 1.1; w.shoveX = Math.sin(a) * 8; w.shoveZ = Math.cos(a) * 8; this.sound.at('thump', w.pos, .9); if (w === this.player) this.hit(.2, 'round'); else { if (this.mission) this.mission.stat.mate++; this.sound.at('yelp', w.pos, .6); w.sta = Math.max(0, w.sta - .2) } }
  grab(p: Pup) { this.coach.did('carry'); this.carrying = p; p.carried = true; p.inWater = 0; p.rig.sink = 0; this.sound.play('pupcry', .5); this.stage.puffs.burst(p.pos, 8, 1.6, .5, .5); this.mission?.onGrab(p) }
  drop() { const p = this.carrying; if (!p) return; const P = this.player; this.carrying = null; p.carried = false; p.place(P.pos.x + Math.sin(P.yaw) * .9, P.pos.z + Math.cos(P.yaw) * .9, P.yaw); p.stress = 0; p.rig.want.air = 0; p.rig.airY = 0; p.rig.want.shake = 1; this.after(.8, () => (p.rig.want.shake = 0)) }
  private hold(p: Pup) { const m = this.player.rig.mouth, P = this.player.pos, y = this.player.yaw; if (hyp(m.x - P.x, m.z - P.z) > 3) m.set(P.x + Math.sin(y) * .9, P.y + .7, P.z + Math.cos(y) * .9)   // 還沒畫過的那一刻（或快轉測試）嘴的位置是舊的
    p.rig.yaw = y + 1.35; p.pos.x = m.x + Math.sin(y) * .04; p.pos.z = m.z + Math.cos(y) * .04; p.rig.airY = Math.max(.02, m.y - .72 * p.rig.scale + .16 - this.env.ground(p.pos.x, p.pos.z)); p.rig.want.air = .55; p.rig.speed = 0 }
  /** 體溫、飢餓、傷勢 */
  private survive(dt: number) {
    if (S.run?.cp === WON) return
    const st = this.stage.sky.cur, P = this.player, storm = Math.max(st.storm, this.gust * .8), night = st.moon; const sh = clamp(this.stage.forest.shelter(P.pos.x, P.pos.z), 0, 1); this.sheltered = sh; const T = this.mission?.T, cold = T?.mods.includes('cold') ? 1 : 0, prep = T ? S.run?.prep : ''; const fur = (this.has('coat') ? .6 : 1) * (1 - perk('home') * .25) * (prep === 'warm' ? .7 : 1); let close = 0, company = false
    for (const m of this.mates) { if (dist(m.pos, P.pos) < 2.4) close++; if (m.here && !m.gone) company = true }
    this.huddle = this.stalk && P.speed < .3 && storm + night + cold > .3 && company && !!this.mission?.cozy() && !(this.bear && !this.bear.away) && !(this.herd?.active); P.rig.want.lie = damp(P.rig.want.lie, this.huddle || this.mission?.lying ? 1 : 0, 4, dt)
    let r = cold ? -.0040 * fur * (1 - sh * .5) : storm < .2 && !night ? .012 : -.0022 * night * fur; r -= storm * .0135 * (1 - sh * .8) * fur; if (P.speed > 4) r += .0025; if (this.huddle) r += (.03 + close * .022 + sh * .02) * (T && gift('warm', S.run?.party) ? 1.5 : 1); this.warmth = clamp(this.warmth + r * dt, 0, 1); if (P.swim) this.warmth = Math.max(Math.min(this.warmth, .08), this.warmth - dt * .03); this.food = clamp(this.food - dt * (.0008 + (P.speed > 8 ? .0012 : 0) + (this.warmth < .3 ? .0008 : 0)), 0, 1)
    this.hurtT = Math.max(0, this.hurtT - dt); if (this.hurtT <= 0) this.hp = Math.min(1, this.hp + dt * .03); if (this.food <= 0) this.hp = Math.max(.15, this.hp - dt * .04)
    if (this.warmth < .3) this.once('cold', () => { this.hud.cue('shelter'); this.after(25, () => this.warned.delete('cold')) }); if (this.food < .15) this.once('hungry', () => this.hud.cue('meat')); if (this.warmth <= 0) this.fail('頭狼失溫了')
  }
  sheltered = 0
  /** 冰面承重：走得越快、冰越薄，裂得越快 */
  private ice(dt: number) {
    const C = this.stage.terrain.uIce.uCrack.value; if (U.uThaw.value.y > .5) { C.z = this.stress = this.brittle = 0; return } let worst = 0, wx = 0, wz = 0; for (const h of this.holes) h.t += dt
    if (this.state === 'play') for (let i = -1; i < this.pups.length; i++) {
      const c = i < 0 ? this.player : this.pups[i]
      const isP = c === this.player, q = c as Pup; if (!isP && (q.carried || q.inWater > 0)) continue; const th = iceThick(c.pos.x, c.pos.z); let s = isP ? this.stress : q.stress; const load = isP ? (this.carrying ? 1.3 : 1) : .3; s = clamp(s + dt * (th < .8 ? (1 - th) * load * (1 - perk('ford') * .3) * (.07 + Math.pow(c.speed / 5, 1.5) * .5) : -.28), 0, 1.05); const o = isP ? this.stress : q.stress; for (const k of CRACK_LEVELS) if (o < k && s >= k) this.sound.at('icecrack', c.pos, .5 + k * .5, rand(.9, 1.1)); if (isP) this.stress = s; else q.stress = s; if (s > worst) { worst = s; wx = c.pos.x; wz = c.pos.z } if (s < .05 && th > .8 && isP && riverDist(c.pos.x, c.pos.z) > -20) { this.safeSpot.x = c.pos.x; this.safeSpot.z = c.pos.z }
      if (s >= 1 && !this.guide?.easy) { if (isP) this.sink(); else this.pupFall(q) }
      if (isP && s > .45) this.once('thin', () => { this.hud.cue('crack'); this.after(20, () => this.warned.delete('thin')) })
    }
    if (this.state === 'play') { const P = this.player, fast = riverDist(P.pos.x, P.pos.z) < -.5 && !P.airborne && P.speed > 3.2; this.brittle = clamp(this.brittle + dt * (fast ? .9 : -.55), 0, .6); this.snapT -= dt; if (fast && this.brittle > .15 && this.snapT < 0) { this.snapT = rand(.5, .8); this.sound.at('icecrack', P.pos, .45 + this.brittle * .6, rand(.95, 1.2)); this.buzz(12); this.stage.puffs.burst(P.pos, 3, 1.2, .35, .4) } if (this.brittle > worst) { worst = this.brittle; wx = P.pos.x; wz = P.pos.z } }
    if (worst > .08) { if (hyp(C.x - wx, C.y - wz) > 2.2 && worst > .1) { C.x = wx; C.y = wz } C.z = damp(C.z, worst, 6, dt) } else C.z = damp(C.z, 0, .5, dt)
    if (this.sunk > 0) { this.sunk -= dt; const P = this.player; P.rig.sink = .42; P.rig.want.brace = 1; if (Math.random() < dt * 6) this.stage.puffs.burst(P.pos, 2, 1.4, .5, .4); if (this.sunk <= 0) { P.rig.want.brace = 0; P.place(this.safeSpot.x, this.safeSpot.z, P.yaw); P.rig.want.shake = 1; this.after(1, () => (P.rig.want.shake = 0)); this.stress = 0 } }
    for (const p of this.pups) if (p.inWater > 0) { p.inWater -= dt; p.rig.sink = .16 + Math.sin(this.env.t * 5) * .03; p.rig.want.air = .5; if (Math.random() < dt * 1.4) this.sound.at('pupcry', p.pos, .9, rand(.95, 1.15)); if (Math.random() < dt * 4) this.stage.puffs.burst(p.pos, 2, 1.1, .35, .4); if(this.guide?.easy)p.inWater=Math.max(p.inWater,2); if (p.inWater <= 0) this.fail(`沒拉住${p.name}`) }
    for (const p of this.pups) if (p.cold >= 1) this.fail(`${p.name}凍僵了`)
  }
  /** 冰上跑太快：腳下先裂給你看、裂給你聽（還不會掉下去） */ brittle = 0; private snapT = 0
  hole(x: number, z: number, r: number) { this.holes.push({ x, z, r, t: 0 }); if (this.holes.length > 6) this.holes.shift(); this.syncHoles(); this.sound.at('icebreak', { x, z }, 1); this.shake = .5 }
  private syncHoles() { const H = this.stage?.terrain.uIce.uHoles.value; if (H) for (let i = 0; i < 6; i++) { const h = this.holes[i]; H[i].set(h?.x || 0, h?.z || 0, h?.r || 0, 0) } }
  private sink() { const P = this.player; this.hole(P.pos.x, P.pos.z, 1.25); this.sunk = 1.7; this.stress = 0; P.speed && (P.rig.speed = 0); this.warmth = Math.max(.02, this.warmth - (this.has('coat') ? .2 : .32)); this.hit(.12, 'crack'); if (this.carrying) this.drop() }
  pupFall(q: Pup) { q.stress = 0; q.inWater = this.coach.fresh('carry') ? 15 : 9; /* 第一次：多給幾秒看懂要做什麼 */ q.speed && (q.rig.speed = 0); q.play = 0; this.hole(q.pos.x, q.pos.z, .85); q.wantSpeed = 0; this.mission?.onPupFall(q) }

  /** 每格重複使用的名單 */ private near4: Wolf[] = []; private adults: Creature[] = []; private eyes: { w: Creature; stealth: number }[] = []; private mind: Parameters<Wolf['think']>[1] | null = null; private pupMind: Parameters<Pup['think']>[1] | null = null
  private think(dt: number) {
    const bear = this.bear; const act = this.state === 'play' || this.state === 'choose'; if (!act) { for (const m of this.mates) { m.wantSpeed = 0 } return }
    const A = this.near4, W = this.adults; A.length = W.length = 0; W.push(this.player); for (const q of this.mates) { W.push(q); if (q.here) A.push(q) }
    // 驅趕時由方陣任務控制，否則下面的跟隨會覆蓋剛算好的衝刺。
    const rushing = this.mission?.T?.type === 'musk' && this.mission.step === 'ring' && this.lastOrder === 'drive'
    if (this.mates.length) { const c = (this.mind ||= { leader: this.player, mates: A, herd: null, target: null, bear: null, crumbs: [], stalk: false, huddle: false, hold: false }); c.leader = this.player; c.herd = this.herd; c.target = this.target; c.bear = bear; c.crumbs = this.crumbs; c.stalk = this.stalk; c.huddle = this.huddle; for (const m of this.mates) if (m.here && !m.gone) m.think(dt, c, rushing) }
    if (this.pups.length) { const c = this.pupMind ||= { leader: this.player, adults: W, crumbs: [], slot: 0, gust: 0, calm: true }; c.leader = this.player; c.crumbs = this.crumbs; c.gust = this.gust; c.calm = this.stage.sky.cur.storm < .3; for (let i = 0; i < this.pups.length; i++) if (!this.pups[i].saved) { c.slot = i; this.pups[i].think(dt, c) } }
    if (this.herd) { const E = this.eyes
      for (let i = 0; i <= A.length; i++) {
        const w = i ? A[i - 1] : this.player, e = E[i] ||= { w, stealth: 0 }
        e.w = w; e.stealth = i ? A[i - 1].hidden * .95 :  Math.min(1, this.player.rig.want.crouch * .92 + (this.sheltered > .5 ? .1 : 0) + perk('meadow') * .12)
      }
      E.length = A.length + 1; this.herd.update(dt, E) } if (bear) bear.think(dt, W)
  }

  /** 卡住了嗎：五秒沒進展先出手勢，十秒放大標記，十六秒起頭狼自己帶一小段路。有靠近、換步驟、做成一件事都算進展 */
  coax = 0; coach = new Coach(this); /** 正在轉視角 */ get looking() { return this.lookIdle < .3 } private stall = 0; private near = 1e9; private helpT = 0; private stallStep = ''; private stallFeat = -1; /** 系統轉頭看一下目標，還剩幾秒 */ private peekT = 0; /** 剛剛已經幫忙按過，這次換帶路 */ private helped = false; private goalKey = ''; private goalFar = 0; private goalAt = { x: 0, z: 0 }
  get guiding() { return this.guide?.auto || this.helpT > 0 }
  private stuck(dt: number) {
    const M = this.mission, h = this.hud, C = this.coach; if (!M || this.state !== 'play') return; if (M.step === 'chorus') { h.coax(h.asks); return } if (this.duel) { this.helpT = this.stall = 0; h.auto(false); h.coax(C.tick(dt)); return }   /* 對嚎有自己的拍子（beat.ts），這裡不插手 */ const P = this.player, q = M.lead(), feat = M.feat; if (this.cineFn || M.step !== this.stallStep || feat !== this.stallFeat || this.hurtT > 5) { this.stallStep = M.step; this.stallFeat = feat; this.stall = 0; this.near = 1e9 }
    if (q) { const d = dist(q, P.pos); if (d < this.near - 3) { this.near = d; if (this.helpT <= 0) this.stall = Math.max(0, this.stall - 6) } else if (d > this.near + 14) this.near = d } this.stall += dt; const c = this.stall > 16 ? 3 : this.stall > 10 ? 2 : this.stall > 5 ? 1 : 0; this.coax = c
    // 沒有落腳處、正在躲藏時，不能沿用上一格的跳躍或帶路。
    if (M.rest && !h.asks) {
      C.tick(dt, q)
      C.key = C.shown = ''
      this.helpT = 0
      h.auto(false)
      h.coax('')
      return
    }
    const shown = C.tick(dt, q), ask = h.asks || shown, far = q && dist(q, P.pos) > (ask === 'move' || ask === 'soft' || !ask ? 1.25 : 9), key = (C.key = ask === 'move' && M.shieldingPup ? 'shield' : ask === 'scent' && M.T && isRelay(M.T) ? 'trailSniff' : ask === 'pounce' ? M.skill() : ask === 'stalk' && M.step === 'hide' ? 'hide' : /^(left|right)$/.test(ask) ? 'dodge' : ask), green = C.owes('move') || C.owes(key) && !!key; if (ask && !this.cineFn && !M.rest) { C.wait(dt); if (key !== 'move') C.wait(dt, 'move') } h.coax(shown)
    if (this.cineFn || P.stun > 0 || P.airborne) { this.helpT = 0; h.auto(false); return }
    const still = this.input.mag < .1; if (green || !still) this.helpT = 0   // 現在要教的還沒自己做對過：只重播示範，不代做。示範很久還是不會，教練才放行（owes 變 false）
    const given = !!key && C.fresh(key) && !C.owes(key)   // 一直不會、由系統帶過的：早一點動手，不然小狼會先沉下去
    if (green || (c < 3 && this.helpT <= 0 && !given)) this.helpT = 0
    else if (this.helpT > 0 && M.halt) { /* 熊抬頭了：帶路也先停一下，等會兒接著走 */ }
    else if (far && M.escort && still && (this.helpT > 0 || this.helped || !BTNS.test(h.asks))) { this.helpT = this.helpT <= 0 ? 4.5 : this.helpT - dt; if (this.helpT <= .05) { this.helpT = 0; this.stall = 9; this.helped = false } }
    else { this.helpT = 0; if (this.stall > (given ? 6 : 18) && !(ask === 'stalk' && this.stalk) && this.act1(ask)) { this.stall = given ? 3 : 8; this.helped = true } }
    h.auto(this.helpT > 0 && P.wantSpeed > 0)   // 系統在幫忙走的時候，搖桿和手變成藍色
  }
  /** 等很久都沒按：頭狼自己做一次給你看 */
  private act1(k: string) { const I = this.input; if (k === 'howl' || k === 'pounce' || k === 'stalk') I.pressed.add(k); else if (k === 'scent') { if (I.manualScent) return false; I.autoScent = true; this.after(1.5, () => (I.autoScent = false)) } else if (k === 'flank' || k === 'drive' || k === 'follow' || k === 'ambush') { this.hud.press(k); this.command(k, true); return true } else if (k === 'look') this.peekT = 2.4; else return false; this.hud.press(k as Hand); this.coach.lend(k === 'scent' ? 3.4 : 1.2); return true }
  /** 往哪裡走才對 */
  private toward() { const q = this.mission?.lead(); return q ? Math.atan2(q.x - this.player.pos.x, q.z - this.player.pos.z) : null }
  /** 雪底下的田鼠：沒有獵物時亂撲，撲個兩下就會撲到一隻。撲就該有收穫 */
  private voleT = 0; private voleN = 0
  private vole() {
    const P = this.player; if (this.state !== 'play' || this.env.t < this.voleT || U.uThaw.value.x > .1 || riverDist(P.pos.x, P.pos.z) < 3 || this.bear || this.duel || ++this.voleN < 2) return; this.voleN = 0; this.voleT = this.env.t + 18; this.food = Math.min(1, this.food + .04); this.sta = Math.min(1, this.sta + .12); this.stage.puffs.burst(P.rig.mouth, 14, 2, .5, .6); this.sound.play('chime', .4, 1.35); this.buzz(20); P.rig.want.feed = .8; this.after(.55, () => (P.rig.want.feed = 0)); this.hud.cue('meat', true)
  }
  /** 同伴擋在鏡頭和主角中間就整隻退掉，讓開了再出現；不留半透明的網點 */
  private cut = false
  private clearView(dt: number) {
    const c = this.stage.cam.position, P = this.player.pos, on = (this.state === 'play' && !this.cineFn || this.state === 'pause') && !(this.mission instanceof Crossing && this.mission.cinematic), fx = P.x - c.x, fz = P.z - c.z, L = hyp(fx, fz) || 1
    for (let i = this.mates.length + this.pups.length - 1; i >= 0; i--) { const m: Creature = this.mates[i] || this.pups[i - this.mates.length]; let k = 1; const v = m.a.veil; if (on && m !== this.carrying) { const dx = m.pos.x - c.x, dz = m.pos.z - c.z, f = (dx * fx + dz * fz) / L, l = Math.abs(dx * fz - dz * fx) / L, d = hyp(dx, dz); k = clamp((d - 1.9) / 1.1, 0, 1); if (f > -.4 && f < L - .7) k = Math.min(k, clamp((l - .45) / .7, 0, 1)) } if (v ? k > .75 : k < .4) m.a.veil = !v; m.a.fade = this.cut !== on ? (m.a.veil ? 0 : 1) : clamp(m.a.fade + (m.a.veil ? -dt : dt) * 7, 0, 1) } this.cut = on   // 剛切鏡頭的那一格直接到位，不用演淡出
  }

  // —— 鏡頭與介面
  draw(dt: number) {
    if (this.state === 'pause') dt = 0; this.camera(dt); this.clearView(dt); this.stage.prep(); for (const c of this.gather()) c.render(dt); this.ui(); this.stage.render(this.state === 'pause' ? 0 : dt * this.ts * (this.stopT > 0 ? .2 : 1), this.player.pos); if (this.snap && (this.snap.t -= dt) < 0) { if (this.photo(this.snap.id)) this.snap = null; else this.snap.t = .3 }
  }
  /** 這一格要掛在世界裡的記號：同一份名單重複填 */ private tags: { p: P2; y: number; t: string; c: string }[] = []; private tn = 0
  mark(p: P2, y: number, t: string, c: string) { const o = (this.tags[this.tn] ||= { p, y, t, c }); o.p = p; o.y = y; o.t = t; o.c = c; this.tn++ }
  /** 目標旁邊已經有記號了嗎 */ private tagged(g: P2) { for (let i = 0; i < this.tn; i++) { const m = this.tags[i]; if (dist(m.p, g) < 4 && this.proj(m.p.x, height(m.p.x, m.p.z) + m.y, m.p.z, this.screen).on) return true } return false }
  private lift = 0
  /** 有東西衝過來：往牠的反方向閃。腳邊的大箭頭指那一邊，回傳方向給搖桿上的手勢用 */ evade(from: P2) { const s = wrap(Math.atan2(from.x - this.player.pos.x, from.z - this.player.pos.z) - this.camYaw) > 0 ? 'right' as const : 'left' as const; this.hud.cue(s); this.guide?.evade(from,s); if (!this.guide) this.coach.wait(6, 'dodge'); return s }
  /** 對峙時對手站在主角的哪一邊（1 左、-1 右）：離主角至少 0.23 弧度，牠的身體不會被主角擋住 */ private flank = 1; /** 灰熊正要衝過來（0–1）：鏡頭往後拉、轉得快，整隻看得到 */ private grip = 0
  private shotCamera = { pos: this.camPos, look: this.camLook, fov: 52 }
  private camera(dt: number) {
    if (this.state === 'end' && !this.cineFn) return // 保留最後一格構圖
    const P = this.player, r = P.rig, cam = this.stage.cam, C = this.shotCamera; C.fov = 52
    if (this.state === 'title') { const t = this.env.t, a = 3.02 + Math.sin(t * .07) * .10; const D = 2.75 + Math.sin(t * .05) * .15; C.pos.set(P.pos.x + Math.sin(a) * D, 0, P.pos.z + Math.cos(a) * D); C.pos.y = Math.max(height(C.pos.x, C.pos.z) + .3, P.pos.y + .42); const s = a + Math.PI / 2; C.look.set(P.pos.x - Math.sin(s) * .72, P.pos.y + .92, P.pos.z - Math.cos(s) * .72); C.fov = 44 }
    else if (this.state === 'den') this.den.camera(C)
    else if (this.mission instanceof Raven || this.mission instanceof Crossing) this.mission.camera(C,dt)
    else if (this.mission instanceof Descent || this.mission instanceof Roundup) this.mission.camera(C)
    else if (this.cineFn) { this.cineT += dt * (this.cineSkip || 1); const k = clamp(this.cineT / this.cineDur, 0, 1); this.cineFn(this.cineT, k, C); C.pos.y = Math.max(C.pos.y, height(C.pos.x, C.pos.z) + .25); if (k >= 1) { const e = this.cineEnd; this.lead = false; this.cineFn = null; this.cineEnd = null; this.hud.cine(false); this.camYaw = Math.atan2(C.look.x - C.pos.x, C.look.z - C.pos.z); this.camPitch = .11; e?.() } }
    else {
      const run = clamp((P.speed - 4) / 7, 0, 1); const B = this.bear && !this.bear.away ? this.bear : null, rush = !!B && dist(B.pos, P.pos) < 17 && (B.state === 'warn' || (B.charging && Math.abs(wrap(Math.atan2(P.pos.x - B.pos.x, P.pos.z - B.pos.z) - B.yaw)) < 1.5)); this.grip = damp(this.grip, rush ? 1 : 0, rush ? 6 : 1.4, dt); this.hud.duck(rush); const foe = this.bear && !this.bear.away && dist(this.bear.pos, P.pos) < 46 ? this.bear.pos : this.stage.look2; const eye = foe && (this.bear || this.target?.atBay || this.duel) ? wrap(Math.atan2(foe.x - P.pos.x, foe.z - P.pos.z) - this.camYaw) : 0   // 對峙時鏡頭緩緩跟著灰熊／老鹿，手指一滑就讓位
      if(this.guide && this.guide.distance>1){
        const a=wrap(this.guide.angle-this.camYaw)
        this.camYaw=wrap(this.camYaw+clamp(a*(1-Math.exp(-dt*(this.coax?4:2))),-dt*2,dt*2))
      } else if (eye && this.lookIdle > (rush ? .12 : B ? .4 : .9)) { if (eye * this.flank < -.3) this.flank = -this.flank; const lo = .23 + clamp(1.1 - dist(foe!, P.pos) / 10, 0, .8) * .16, v = eye * this.flank, e = (v > lo + .17 ? v - lo - .17 : v < lo ? v - lo : 0) * this.flank; if (e) this.camYaw = wrap(this.camYaw + Math.sign(e) * Math.min(Math.abs(e) * (1 - Math.exp(-dt * (3 + this.grip * 4))), dt * (2.4 + this.grip * 2))); this.camPitch = damp(this.camPitch, .10 + this.grip * .07, .6 + this.grip * 3, dt) } else if (this.lookIdle > 1.1 && P.speed > .7 && this.input.mag > .1) { const d = wrap(P.yaw - this.camYaw), M = this.mission, q = M && (M.guide || this.coax) && M.gaze && !this.stalk ? M.lead() : null, t = q && dist(q, P.pos) > 6 ? wrap(Math.atan2(q.x - P.pos.x, q.z - P.pos.z) - this.camYaw) : 0; const pull = Math.abs(t) > .22   // 走反了：鏡頭慢慢轉回目標，手一直往前推就會走對
        if (Math.abs(d) < 2.6) this.camYaw = wrap(this.camYaw + d * (pull ? .4 : 1) * (1 - Math.exp(-dt * (.55 + run * .9)))); if (pull) this.camYaw = wrap(this.camYaw + Math.sign(t) * Math.min(Math.abs(t) - .22, dt * (this.coax ? 1.25 : .7))); this.camPitch = damp(this.camPitch, .10 + (this.stalk ? .04 : 0), .5, dt) }
      // 大螢幕上灰熊撲近時也留得下頭頂與標記。
      const room = this.guide && B ? clamp((VIEW.h-412)/128,0,1)*clamp((9-dist(B.pos,P.pos))*.25,0,1)*1.45 : 0
      const bay = this.bear && !this.bear.away ? .9 : this.target?.atBay ? .5 : 0; const D = damp(this.camDist, this.guide ? (this.stalk?3:3.55)+room : (this.stalk ? 3.2 : 3.75) + run * .9 + bay + this.grip * 1.5, 3, dt); this.camDist = D; const cp = Math.cos(this.camPitch), sy = Math.sin(this.camYaw), cy = Math.cos(this.camYaw); const tx = P.pos.x - cy * .28, tz = P.pos.z + sy * .28, ty = P.pos.y + (this.huddle ? .55 : this.stalk ? .72 : .92) + P.rig.airY * .5
      const see = (a: number) => this.stage.forest.sight(tx, ty, tz, -Math.sin(a) * cp * D, Math.sin(this.camPitch) * D, -Math.cos(a) * cp * D, .36); let k = see(this.camYaw)
      if (k < .7 && this.lookIdle > .35) for (const w of [.5, 1.1]) { const a = see(this.camYaw + w), b = see(this.camYaw - w); if (Math.max(a, b) < k + .12) continue; this.camYaw = wrap(this.camYaw + (a >= b ? 1 : -1) * dt * 1.7); break }   // 背後是石頭：鏡頭自己繞到旁邊看得到的地方
      for (let i = 0; i < 5 && k > .42; i++) { const q = D * k * cp; if (height(tx - sy * q, tz - cy * q) + .34 <= ty + Math.sin(Math.max(this.camPitch, .42)) * D * k + .22) break; k *= .84 }   // 背後是上坡：拉近，不要抬成俯視
      const want = this.tp.set(tx - sy * cp * D * k, ty + Math.sin(this.camPitch) * D * k + .22, tz - cy * cp * D * k); const g = height(want.x, want.z) + .34; if (want.y < g) want.y = g; const far = this.camPos.distanceToSquared(want) > 400; if (far) this.camPos.copy(want); else { const e = 1 - Math.exp(-dt * 13); this.camPos.x += (want.x - this.camPos.x) * e; this.camPos.z += (want.z - this.camPos.z) * e; this.camPos.y += (want.y - this.camPos.y) * (1 - Math.exp(-dt * 8)) }
      const up = clamp((height(tx + sy * 9, tz + cy * 9) - P.pos.y) / 9, 0, .5) * 2.1; const L = this.tp.set(tx + sy * .9, ty + (this.lift = damp(this.lift, up, 3, dt)), tz + cy * .9);   // 往上坡看時抬頭，坡上的獵物才不會躲在畫面頂端
      if (far) this.camLook.copy(L); else this.camLook.lerp(L, 1 - Math.exp(-dt * 16)); C.fov = this.guide?51:54 + run * 9 - (this.stalk ? 4 : 0) - U.uScent.value * 3
    }
    this.punch = damp(this.punch, 0, 7, dt); this.fov = this.cineFn || this.mission instanceof Descent || this.mission instanceof Roundup || this.mission instanceof Raven || this.mission instanceof Crossing || this.state === 'title' || this.state === 'den' ? C.fov : damp(this.fov, C.fov + this.side * 3 + this.adrenaline * 4, 4, dt); cam.position.copy(this.camPos); const s = (this.shake = Math.max(0, this.shake - dt * 1.7)); if (s > 0) { const q = s * s * .09, t = this.env.t; cam.position.x += Math.sin(t * 61) * q; cam.position.y += Math.sin(t * 53 + 1) * q } if(!this.guide?.camera(dt,cam,this.camLook))cam.lookAt(this.camLook); const asp = VIEW.w / VIEW.h; const fv = this.fov + this.punch; const nextFov = asp < 1.5 ? fv * Math.min(1.35, 1.5 / asp) : fv; if (Math.abs(cam.fov - nextFov) > .0001) { cam.fov = nextFov; cam.updateProjectionMatrix() }
    this.sound.ear.copy(cam.position); this.sound.right.set(1, 0, 0).applyQuaternion(cam.quaternion)
  }
  /** 世界座標 → 螢幕；回傳是否在畫面內 */
  get duel() { return this.mission?.step === 'duel' }
  private screen = { x: 0, y: 0, on: false, behind: false }
  private headScreen = { ...this.screen }
  proj(x: number, y: number, z: number, out = { ...this.screen }) {
    const v = this.tp.set(x, y, z).project(this.stage.cam)
    out.x = (v.x * .5 + .5) * VIEW.w; out.y = (-v.y * .5 + .5) * VIEW.h
    out.behind = v.z > 1; out.on = !out.behind && Math.abs(v.x) < .94 && Math.abs(v.y) < .9
    return out
  }
  /** 誰遇險了：沒人有事（大多數時候）就什麼都不做 */ private trouble = 0
  private alerts: Mate[] = []
  private alertAt(i: number, name: string, color: string, sta: number, hurt: boolean) {
    const q = this.alerts[i] ||= { name, color, sta, here: true, hurt }
    q.name = name; q.color = color; q.sta = sta; q.hurt = hurt
  }
  private sos(h: HUD) { let bad = false; for (const m of this.mates) if (m.here && m.stun > 0) bad = true; for (const p of this.pups) if (!p.saved && (p.inWater > 0 || p.cold > .5)) bad = true; if (bad) this.trouble = 3.2; else if (this.trouble <= 0) return; this.trouble -= this.env.dt
    let i = 0
    for (const m of this.mates) if (m.here) this.alertAt(i++, m.p.name, m.p.color, m.sta, m.stun > 0)
    for (const p of this.pups) if (!p.saved) this.alertAt(i++, p.name, '#a58b6d', 1 - p.cold, p.inWater > 0 || p.cold > .5)
    this.alerts.length = i
    h.pack(this.alerts)
  }
  private ui() {
    const h = this.hud, P = this.player; if (this.state === 'den') this.den.draw(); if (this.state !== 'play') return
    if (this.mission instanceof Raven || this.mission instanceof Crossing) { this.guide?.draw(); return }
    if (this.mission instanceof Descent || this.mission instanceof Roundup) { this.mission.ui(); this.guide?.draw(); return }
    h.vitals(this.warmth, this.food, this.sta, clamp(1 - this.warmth * 2.2, 0, 1) * .9, clamp((1 - this.hp) * 1.1, 0, .95), this.huddle); const w = U.uWind.value, fy = this.camYaw; h.wind(Math.atan2(-w.x * Math.cos(fy) + w.z * Math.sin(fy), w.x * Math.sin(fy) + w.z * Math.cos(fy)))
    this.sos(h); h.foe(!!(this.bear && !this.bear.away) || this.duel || !!this.target?.atBay)
    if(this.guide){
      this.stage.look2=(this.guide.opening || this.mission?.step === 'move' || this.mission?.step === 'come') && this.guide.goal instanceof THREE.Vector3 ? this.guide.goal : this.bear&&!this.bear.away?this.bear.pos:this.target?.pos??null
      h.alert(this.mission?.wary ?? null)
      this.guide.draw()
      return
    }
    if (!h.root.classList.contains('simple') && !this.cineFn && (this.mapT -= 1) < 0) { this.mapT = 5; const r = regionAt(P.pos.x, P.pos.z); mini(h.mini, this.stage.forest, P.pos.x, P.pos.z, this.camYaw, this.pins()); h.place(r ? REGIONS[r].name : '') }
    const B = this.bear, seen = B && !B.away && this.goal && dist(this.goal, B.pos) < 1 && this.proj(B.pos.x, B.pos.y + 1, B.pos.z, this.screen).on; const g = seen ? null : this.goal || (this.coax >= 1 || this.coach.idle > 5 ? this.mission?.lead() : null); this.tn = 0; if (!this.cineFn) { this.mission?.marks(); this.wild.marks() }
    const gd = g ? dist(g, P.pos) : 0
    const q = g && !this.cineFn && (gd > 2.5 || h.lock) && !this.tagged(g)
      ? this.proj(g.x, ((g as { y?: number }).y ?? this.env.ground(g.x, g.z)) + 1.7, g.z, this.screen) : null
    if (g && q && (gd > (this.bear ? 3 : 7) || h.lock || !q.on)) { const mx = 52, mt = 96, mb = 64; let { x, y } = q; if (!q.on) { const cx = VIEW.w / 2, cy = VIEW.h / 2; const a = Math.atan2(g.x - P.pos.x, g.z - P.pos.z), d = wrap(a - this.camYaw); x = cx - Math.sin(d) * (cx - mx); y = clamp(cy - Math.cos(d) * (cy - mt) * .6, mt, VIEW.h - mb) } if (this.goalKey !== this.mission?.step || hyp(g.x - this.goalAt.x, g.z - this.goalAt.z) > 14) { this.goalKey = this.mission?.step || ''; this.goalFar = 0 } this.goalAt.x = g.x; this.goalAt.z = g.z; this.goalFar = Math.max(this.goalFar, gd, 16); const hp = this.proj(P.pos.x, P.pos.y + 1.2, P.pos.z, this.headScreen); if (q.on && Math.abs(x - hp.x) < 78 && y > hp.y - 44) y = hp.y - 44; h.marker(x, y, true, q.on ? null : wrap(this.camYaw - Math.atan2(g.x - P.pos.x, g.z - P.pos.z)), clamp(1 - (gd - 6) / (this.goalFar - 6), 0, 1), this.coax >= 2, q.y) } else h.marker(0, 0, false)
    let n = 0; const T = this.target; const near2 = this.bear && !this.bear.away ? this.bear : this.duel ? this.rivals[0] : T; this.stage.look2 = near2 && (this.cineFn || dist(near2.pos, P.pos) < (this.duel ? 60 : 20)) ? near2.pos : null; if (T && T.alive && T.known && !this.cineFn) { const q = this.proj(T.pos.x, T.pos.y + 1.65, T.pos.z, this.screen); if (q.on) { const near = this.sweet(T); h.label(n++, q.x, q.y, near ? '@pounce' : T.atBay ? '@round' : dist(T.pos, P.pos) > 13 ? '@aim' : '', near ? 'go' : 'weak') } }
    let act: 'pounce' | 'carry' | 'drop' = this.carrying ? 'drop' : 'pounce'; for (const p of this.pups) if (p.inWater > 0) { const q = this.proj(p.pos.x, p.pos.y + .8, p.pos.z, this.screen); if (q.on) h.label(n++, q.x, q.y, `@carry ${Math.ceil(p.inWater)}`, 'hot'); if (dist(p.pos, P.pos) < 3.6) act = 'carry' } else if (!this.carrying && !p.saved && this.gust > .3 && dist(p.pos, P.pos) < 1.8) act = 'carry'
    const ca = this.mission?.cache; if (!this.cineFn) { if (ca && ca.n < 3 && dist(ca.p, P.pos) < 18) this.mark(ca.p, 1.1, '@dig', 'weak'); for (let i = 0; i < this.tn; i++) { const m = this.tags[i], q = this.proj(m.p.x, this.env.ground(m.p.x, m.p.z) + m.y, m.p.z, this.screen); if (q.on) h.label(n++, q.x, q.y, m.t, m.c) } } h.side(this.side > .6)
    this.actKind = act; if (this.cineFn) return; const action = this.mission?.act(), big = action || this.mission?.canDig() || act; h.act(big, big !== 'drop' || !!action || this.mission?.step !== 'return'); if (big !== this.lastBig || h.asks !== this.lastAsk || this.mapT % 3 === 0) { this.lastBig = big; this.lastAsk = h.asks; h.need(this.needs(big)); h.ready(this.mission?.step === 'chorus' ? h.asks === 'pounce' ? 2 : 0 : big !== 'pounce' ? 1 : this.sta < .08 || P.stun > 0 ? 0 : this.ripe() ? 2 : 1); h.voice(this.mission?.step === 'chorus' ? h.asks === 'howl' : this.duel || (this.howlCd <= 0 && P.howlT <= 0)) } for (let i = n; i < this.labels; i++) h.label(i, 0, 0, ''); this.labels = n
    h.alert(this.cineFn ? null : this.mission?.wary ?? (this.herd && this.herd.active && this.herd.state === 'calm' && dist(this.herd.center, P.pos) < 98 ? this.herd.alert : null))
  }
  private lastBig = ''; private lastAsk = ''
  /** 常駐按鍵有用時亮起。 */ private litKeys: string[] = []
  private needs(big: string) {
    const o = this.litKeys; o.length = 0; o.push('pause', 'pounce'); const k = this.hud.asks, M = this.mission!, P = this.player, st = this.stage.sky.cur, H = this.herd?.active ? this.herd : null, B = !!this.bear && !this.bear.away, pals = this.mates.some(present); const run = H?.state === 'flee'
    let prey = 99
    for (const c of M.prey()) prey = Math.min(prey, dist(c.pos, P.pos))
    if (M.lean) { if (k === 'scent' || this.scentT > 0) o.push('scent'); if (k === 'howl') o.push('howl'); return o }
    if (k === 'scent' || this.scentT > 0 || (M.nosy && !B) || this.coax > 1) o.push('scent')
    if (k === 'stalk' || this.stalk || (H && !run && dist(H.center, P.pos) < 74) || prey < 26 || (pals && !B && this.warmth < .75 && st.storm + st.moon > .3 && M.cozy())) o.push('stalk')
    for (const q of M.keys()) o.push(q); if (big !== 'howl' && (k === 'howl' || B || this.duel || this.rivals.some((r) => !r.leave && !r.gone))) o.push('howl')
    if (/^(flank|drive|follow)$/.test(k) || (pals && (B || run || !!this.target?.known || (!!this.lastOrder && this.lastOrder !== 'follow') || prey < 60))) o.push('cmd')
    return o
  }
  /** 照節奏器的意思調：先調 3D 解析度，再降畫質檔 */
  private adapt(down: boolean) { const st = this.stage; if (down) { const t: Tier = st.tier === 'high' ? 'mid' : 'low'; S.autoTier = t; save(); this.setTier(t) } else this.fit() }
  /** 解析度倍率套用到畫布 */ private fit() { const k = this.pace.scale; if (Math.abs(k - this.stage.prScale) > .001) { this.stage.prScale = k; this.stage.resize() } }
  stats() { const i = this.stage.r.info; return { fps: Math.round(this.pace.fps), tier: this.stage.tier, prScale: this.stage.prScale, cap: this.pace.eco || this.pace.lock ? 30 : 60, calls: i.render.calls, tris: i.render.triangles, textures: i.memory.textures, geos: i.memory.geometries, programs: i.programs?.length, texMB: +this.texMB().toFixed(1), animals: this.all().filter((c) => !c.gone).length } }
  private texMB() { let b = 0; const seen = new Set<THREE.Texture>(); const add = (t: any) => { if (!t?.isTexture || seen.has(t)) return; seen.add(t); const im = t.image; if (!im?.width) return; const px = t.type === THREE.FloatType ? (t.format === THREE.RedFormat ? 4 : 16) : t.type === THREE.HalfFloatType ? 8 : 4; b += im.width * im.height * px * (t.generateMipmaps ? 1.33 : 1) }; this.stage.scene.traverse((o: any) => { const m = o.material; for (const q of Array.isArray(m) ? m : m ? [m] : []) { for (const k in q) add(q[k]); for (const k in q.uniforms || {}) add(q.uniforms[k]?.value); for (const k in q.userData?.uniforms || {}) add(q.userData.uniforms[k]?.value) } }); add(this.stage.scene.environment); add(this.stage.trail.rt.texture); const s = this.stage.sky.sun.shadow.mapSize; b += s.x * s.y * 4; return b / 1048576 }
}
void TIERS
