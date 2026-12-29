// 遊戲主體：操作、鏡頭、互動、建造、拉電纜、時間與生存、存檔、過場。任務內容在 story.ts，小遊戲在 mini.ts。
import { Guidance, PinMotion, targetPin, nextActivity, steer } from './navigation'
import { steps } from '../ui/pilot'
import { pref, setPref } from '../pref'
import { Matrix, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Vector4 } from '@babylonjs/core/Maths/math.vector'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { World } from './world'
import { Pace } from './quality'
import { Trip } from './trip'
import { far } from './exped'
import { cancelRestart, debugGame, extra, keyNow, legacyChanged, load, newer, sandbox, Save, saved, saving, store, trip0, wipe } from './save'
import { MIS, STEPS, Step } from './story'
import type { Mini } from './mini'
import { Astronaut } from '../actors/astronaut'
import { Rover } from '../actors/rover'
import { Batch } from '../base/batch'
import { M } from '../mats'
import { cableMesh, INFO, ModView } from '../base/modules'
import { Crate, Drill, loadStatic, Site, SITES, SiteView } from '../base/props'
import { cap, chargingNow, Env, LOADS, Mod, ModKind, newSim, o2Cap, outTemp, stepSim, stepSuit } from '../base/sim'
import { Sound } from '../audio'
import { StormView } from './stormView'
import { MoonView } from './phobosView'
import { awardMoon, dailyMoon, moonStart, nextMoon, type MoonLeg, type MoonRun } from './phobos'
import { awardStorm, depart, nextStorm, stormRoute, type StormRun } from './storm'
import { RappelView } from './rappelView'
import { dailyCliff, awardRope, pitches, rig, type Descent } from './rappel'
import { FlightView } from './flightView'
import { awardFlight, launch, route, type Flight, type Leg } from './flight'
import { signalPanel } from './signal'
import { SURVEY, setSurvey, clearSurvey, surveySite, nearParking, parkingWait, safeExit, needsRight, recoverParking } from './survey'
import { SimClock } from './simClock'
import { VP, at, cls, sty } from '../ui/view'
import { ICE, ICE_R } from './story'
import { Hud, ic, type Tip } from '../ui/hud'
import * as P from '../ui/panels'
import { power } from '../ui/power'
import { icon } from '../ui/icons'
import { Geo } from '../geo'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Devil } from '../world/fx'
import { G as GL, Lamp, mat, MarsMat, veil } from '../world/materials'
import { Cave, FINDS, Find } from '../world/cave'
import { PAD, PIT } from '../world/route'
import { Guide, P2, detour } from '../world/guide'
import { Lander, Pad } from '../actors/lander'
import { Job, Mate } from '../actors/mate'
import { Ata } from '../actors/ata'
import { Extras } from '../base/extras'
import { CROPS } from '../base/modules'
import { DailyRun, DayRes, dress } from './daily'
import { LandMini } from './landing'
import { samples, Trial, TRIALS, UP, Day, dayAt, doneDay, packDay, dayNo, DType, TYPES, WX, keyOf } from './days'
import { Shower } from './shower'
import { Wonder } from './wonder'
import { Gale } from './gale'
import { homeView, type HomeView } from './home'
import { nextProj, PROJ, Proj } from './growth'

export type Mode = 'title' | 'walk' | 'drive' | 'mini' | 'cine'
export interface Spot { id: string; p: () => Vector3; r: number; icon: string; label: string | (() => string); hold?: number; ok: () => boolean; run: () => void; tick?: (k: number, dt: number) => void; pri?: number }
export interface Shot { d: number; p0: Vector3; p1: Vector3; l0: Vector3; l1: Vector3; cap?: string; fov?: number }
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x)), TAU = Math.PI * 2, wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)), V3 = (x: number, y: number, z: number) => new Vector3(x, y, z)
const SHARED = { has: (m: unknown) => Object.values(M).includes(m as any) && m !== M.glass }
/** 鏡頭被擋住時依序試的位置：[往旁邊轉, 往上抬] */
const CAMS: [number, number][] = [[0, .28], [0, .55], [0, .8], [0, 1.05], [.5, .1], [-.5, .1], [.95, .15], [-.95, .15], [1.4, .2], [-1.4, .2]]
/** 旁邊剛好有這些互動點時，不算目標 */
const DRIVE_CAMS = CAMS.slice(0, 4)
const skill = (s: Spot) => s.id === 'rover' ? 'board' : s.id === 'plug' ? 'cable' : s.id === 'flip' ? 'right' : (s.hold ? 'hold_' : 'tap_') + s.icon
const NAG = new Set(['hab', 'beacon', 'mate', 'shop'])
export const RATE = 1 / 75        // 真實 1 秒 = 幾火星時
export const HOME = { rover: [-13, -3, -1.0] as [number, number, number], hero: [3.2, -11.5, -.25] as [number, number, number], first: [8.5, -17, .165], door: V3(0, 0, -6.7), box: [10.5, -5], box2: [8, 33] }
/** 蓋不下的時候往旁邊、往前面找最近的空地：[轉多少, 再遠幾公尺] */
const SNAP = [0, .4, -.4, .8, -.8, 1.25, -1.25, 1.8, -1.8].flatMap(a => [0, 1.5, 3, 5, 7.5].map(e => [a, e] as const)).sort((p, q) => Math.abs(p[0]) * 3 + p[1] - Math.abs(q[0]) * 3 - q[1])

// 結算卡可能比存檔先出現。只有明確失敗才讓玩家重試。
function scoreSave(g: Game, s: Save) {
  const status: P.ScoreSave = {
    retry() {
      status.ok = undefined
      status.change?.()
      saved(s, ok => {
        status.ok = ok
        if (status.change) g.after(0, status.change, true)
      })
    },
  }
  status.retry()
  return status
}

export class Game {
  hero!: Astronaut; rover!: Rover; hud: Hud; snd = new Sound(); S!: Save; views = new Map<number, ModView>(); cableM: Mesh[] = []; crate!: Crate; crate2!: Crate; drill: Drill | null = null; sites: SiteView[] = []; spots: Spot[] = []
  mode: Mode = 'title'; paused = false; yaw = .1; pitch = .08; dist = 4.4; fp = false; t = 0; rate = RATE; mini: Mini | null = null; camFix: { p: Vector3; l: Vector3; fov?: number; solo?: boolean; k?: number } | null = null; inHab = false; frozen = false; dead = false; speedup = 1
  gov = new Pace(); private camP = new Vector3(); private camL = new Vector3(); private tgt = new Vector3(); private hold = 0; private holdId = ''; private blackout = 0; private idleLook = 9; private shake = 0; private saveT = 0; private devT = 25; private seat!: TransformNode; private cur: Spot | null = null; lowSaid = 0; stepT = 0; radar: P.Radargram; laser!: Mesh; private lmat!: MarsMat; private fovT = .82; simRes = { net: 0 }
  build: { kind: ModKind; view: ModView; ok: string; ring: Mesh; t: number; x: number; z: number; idle: number; sum: number } | null = null; cable: { manual: boolean; id: number; mesh: Mesh | null; t: number; seed: number; at?: Vector3 } | null = null
  private batch: Batch; private batchK = ''
  cave!: Cave; pad!: Pad; mate!: Mate; lander: Lander | null = null; extras!: Extras; run: DailyRun | null = null; main: Save | null = null; private rope2!: Mesh; private airT = 0; private fill: Lamp = { pos: new Vector3(), color: new Color3(1, .86, .72), power: .55, range: 9, on: false }; private talk = 0; private dig = 0; ata!: Ata; wonder!: Wonder; gale = new Gale(this); trip = new Trip(this)
  private cineQ: { shots: Shot[]; i: number; t: number; cb: () => void } | null = null; okM!: MarsMat; noM!: MarsMat; private busy = 0
  private guide!: Guide
  helpOn=pref('assist')!=='0'
  leftHand=pref('left')==='1'
  private nav=new Guidance()
  private automatic=false
  private drivingTo=false
  private burstTime=0
  private hoverTime=0
  private automaticJump=false
  private ping=0
  private focusTime=0
  private hitStop=0
  private pinX=0
  private pinY=0
  private tapGoal(x:number,y:number){
    if(this.paused||this.dead||this.frozen||this.shell||this.mode==='title'||this.mode==='cine'||this.mini?.presenting)return
    const g=this.goal(),I=this.hud.input
    if(!g)return
    const p=this.screen(g,.7)
    if(Math.hypot(x-this.pinX,y-this.pinY)>58 && (p.z<=0||Math.hypot(x-p.x,y-p.y)>66)){
      this.nav.errors++;return
    }
    this.snd.click();navigator.vibrate?.(15)
    if(this.mode==='mini'||this.ready()){ if(!this.holdId){I.act=true;this.automatic=false} return }
    this.nav.update(0,Infinity,0,I.touches,this.helpOn);this.nav.walking=true
    this.focusTime=0
  }
  private ready(){
    if(this.mode==='drive')return !!(this.step===SURVEY&&needsRight(this)) || this.offT || this.rover.flipped>.8 || this.stuckT>1.5
    if(this.build)return !this.build.ok
    if(!this.cur)return false
    if(this.step.id!=='free')return this.mainAct(this.cur)
    const q=this.cur.p(),g=this.goal()
    return !!g&&Math.hypot(q.x-g.x,q.z-g.z)<4
  }
  constructor(public w: World) {
    this.batch = new Batch(w.scene, 'base'); const h = this.hud = new Hud(w.canvas); this.radar = new P.Radargram(document.querySelector('#rad canvas') as HTMLCanvasElement)
    h.input.onTap=(x,y)=>this.tapGoal(x,y)
    h.input.swap(this.leftHand);h.root.classList.toggle('leftHand',this.leftHand)
    h.onPause = () => this.pause(); h.onMap = () => this.openMap(); h.onLamp = () => { this.hero.lampOn = !this.hero.lampOn; this.rover.lights = this.hero.lampOn }; h.onEye = () => { this.fp = !this.fp; this.tight = this.fp ? -1 : 0 }; h.click = () => { this.snd.start(); this.snd.click() }
    h.input.onKey = k => { if (this.mode === 'title') return; if (k === 'Escape' || k === 'KeyP') this.back(); if (k === 'KeyM') this.openMap(); if (k === 'KeyF') h.onLamp(); if (k === 'KeyV') h.onEye() }
    const b = document.querySelector('#base') as HTMLElement; b.style.pointerEvents = 'auto'; b.style.cursor = 'pointer'; b.onclick = () => this.openPower()
    document.addEventListener('visibilitychange', () => this.bg(document.hidden, 'hidden'))
    addEventListener('blur', () => {
      // 入口網站的選單會帶走 iframe 焦點，回復由 portal-pause 負責。
      if (window === parent) this.bg(true, 'focus')
      else Game.cancelInput(this)
    })
    addEventListener('focus', () => this.bg(false, 'focus'))
    h.input.onActCancel = () => { this.wasOn = false; this.holdId = ''; if (this.mini?.btn && !h.input.pdown && !h.input.keyAct) this.mini.cancelPress?.() }
    h.input.onCanvasCancel = () => { if (this.mini?.btn) this.mini.cancelPress?.() }
    addEventListener('storage', e => { if (e.key === keyNow() && this.mode !== 'title' && this.booted && newer()) this.toTitle() /* 另一個分頁正在玩：這邊讓開 */ }); addEventListener('pagehide', () => this.bg(true,'page')); addEventListener('pageshow', () => this.bg(false,'page')); addEventListener('pointerdown', () => { this.autoSheet = null; this.snd.unlock(); this.skip() }, true); addEventListener('message', e => { if (e.origin === location.origin && e.source === parent && parent !== window && e.data?.type === 'portal-pause') this.portal(!!e.data.paused) })
  }
  /** 新基地先讓玩家動起來再分批建立科學點，舊基地得先備好巡測座標。 */
  private later: (() => void | Promise<void>)[] = []; private laterT = 0
  async init(prog: (k: number, t?: string) => Promise<void>) {
    const { w } = this, s = w.scene, T = w.terrain; this.hero = new Astronaut(s, T, w.dust, w.tracks); await prog(.66); await this.hero.load(); await prog(.7); const h = HOME.hero; this.hero.init(V3(h[0], T.height(h[0], h[1]), h[1]), h[2]); w.addCaster(this.hero.meshes)
    this.hud.onSay = (a, b) => { this.snd.voice(a, b); if (a === '阿塔') this.talkT = 1 + b.length * .16 }; this.hero.stepCb = k => this.snd.step(k); this.hero.landCb = v => { this.snd.land(v); this.shake = Math.min(1, v / 5); this.leapt() }; this.guide = new Guide(s); this.hero.chainCb = n => { this.snd.chain(n); if (n > 1) this.hud.toast(ic('jump', `×${n}`, 'y')) }
    await prog(.74); const r = HOME.rover; this.rover = new Rover(s, w.pe, T, w.dust, w.tracks, V3(r[0], T.height(r[0], r[1]) + 1.0, r[1]), r[2]); w.addCaster(this.rover.meshes); this.seat = new TransformNode('seat', s); this.seat.parent = this.rover.root; this.seat.position.copyFrom(this.rover.seat).addInPlaceFromFloats(0, -.36, 0)
    this.crate = new Crate(s, T, HOME.box[0], HOME.box[1], -.75); this.crate2 = new Crate(s, T, HOME.box2[0], HOME.box2[1]); w.addCaster([...this.crate.meshes, ...this.crate2.meshes]); await prog(.82); let probe: Mesh | null = null; const site = (d: Site) => { const v = new SiteView(s, T, d, probe); for (const m of v.meshes) { m.freezeWorldMatrix(); m.doNotSyncBoundingInfo = true } this.sites.push(v); w.addCaster(v.meshes); this.siteSpot(v) }; for (const d of SITES) this.later.push(d.id === 'probe' ? async () => { probe = await loadStatic(s, 'probe', .25); site(d) } : () => site(d))
    this.okM = mat(s, 'gok', { color: [.5, .45, .35], emissive: [1.75, 3.6, 2.9], dust: 0 }); this.noM = mat(s, 'gno', { color: [.5, .1, .05], emissive: [2.4, .10, .05], dust: 0 }); this.lmat = mat(s, 'laser', { color: [0, 0, 0], emissive: [1.2, 5, 3.2], dust: 0 }); const lg = new Geo(); lg.at(0, 0, .5).cylZ(.006, 1, 6).end(); this.laser = lg.mesh('laser', s, this.lmat, false); this.laser.setEnabled(false); this.laser.alwaysSelectAsActiveMesh = true
    await prog(.86); this.pad = new Pad(s, T, PAD[0], PAD[1]); w.addCaster(this.pad.meshes); this.cave = new Cave(s, T.pitY); await prog(.88); this.mate = new Mate(s, T, w.dust, w.tracks); this.ata = new Ata(s, T); w.addCaster(this.ata.meshes); this.wonder = new Wonder(this); this.extras = new Extras(s, T, this.cave); const rg = new Geo(); rg.tube([[0, -.4, 0], [.05, 4, 0], [0, 9.5, 0]], .018, 6, 2); this.rope2 = rg.mesh('rope2', s, M.orange, false); this.rope2.setEnabled(false)
    GL.lamps.push(this.fill); this.sky = new Shower(this, Math.random() * TAU); this.fixedSpots()
    if(pref('v2')||pref('v1'))for(const job of this.later.splice(0)){await prog(.89);await job()}
    await prog(.9); this.S = this.fresh(); this.mode = 'title'   // 還沒開始玩，回標題時不可以存檔
  }
  fresh(): Save { return { ...extra(), v: 2, step: 0, sim: newSim(), hour: 8.6, sol: 1, hero: [...HOME.hero], rover: { p: [...HOME.rover], bat: 4.4, ice: 0, free: false }, cables: [], sci: [], sp: 0, flags: {}, storm: 0, time: 0, crate: false, score: { off: [], min: 99 }, set: { eye: false } } }

  // ── 狀態 ──
  /** 由存檔重建整個世界（讀檔、失敗重來、除錯跳關共用） */
  restore(s: Save) {
    this.opening = undefined
    for (const _ of this.restoreParts(s)) { /* 非首頁重生保持同步 */ }
  }
  private *restoreParts(s: Save) {
    this.hud.input.cancel?.(); this.saveT = 0
    this.hud.root?.classList.remove('preview');this.nav?.reset();this.cur=null;this.automatic=false;this.hud.input.rescued=false;this.focusTime=0;this.burstTime=this.hoverTime=0;this.automaticJump=false
    this.phobos?.dispose(); this.phobos = undefined
    this.storm?.dispose(); this.storm = undefined
    this.rappel?.dispose(); this.rappel = undefined
    this.flight?.dispose(); this.flight = undefined
    this.snd.calm(); this.committing = null; this.due.length = 0; document.querySelector('#over .card')?.remove(); this.needN++; this.trip.abort(); if (this.mode === 'cine') this.mode = (this as any)._back /* 過場演到一半：先回到原本走路或開車的樣子，下面才收得乾淨 */; this.hero.setVisible(true); this.hud.flash(0, .4); this.ckey = ''; this.braking = false; this.context.length = 0; this.near0 = this.stepD = 1e9; this.went = this.fum = this.hold = 0; this.holdId = ''; this.wasOn = this.offT = false
    this.moduleTime = this.dustTime = this.dustDue = 0; this.gov.rest(); this.simClock.reset(); this.tuneT = 0; this.S = structuredClone(s); const S = this.S, deep = S.cave.in, far = S.trip.in, { w } = this, T = w.terrain; if (S.sim.mods.find(m => m.kind === 'oxy')?.ok === false) S.sim.on.heat = !!S.flags.power
    this.pend = false; this.wpt = null; this.valet = null; this.wonder?.clear(); this.helpT = this.lead = this.aid = this.still = this.jam = this.skT = this.skN = 0; this.chasing = false; this.footT = 99; this.footN = 0; document.querySelector('#hud')!.classList.remove('mini'); document.querySelector('#base')!.classList.remove('nudge'); document.querySelector('#rad')!.classList.add('hide'); this.endBuild(); this.dropCable(); this.mini?.end?.(); this.mini = null; this.camFix = null; this.cineQ = null; this.frozen = this.inHab = this.dead = false; this.rate = RATE; this.speedup = 1; this.blackout = 0; this.hud.gauge(null); this.hud.cinema(false); this.hud.clearSay(); this.hud.clearPops() /* 每日任務的三格圖示不要跟到主線來 */; this.hud.gesture(''); this.hud.warn(0)
    if (this.cave.on) this.surface(); this.trip.leave(); S.trip.in = far /* 離開舊的那片地時會被清掉 */; this.unbatch(); for (const v of this.views.values()) { w.dropCaster(v.meshes); v.dispose() } this.views.clear(); for (const c of this.cableM) { w.dropCaster([c]); c.dispose() } this.cableM = []; this.drill?.dispose(); this.drill = null
    yield
    w.rocks.restore(); for (const m of S.sim.mods) { this.addView(m); w.rocks.clear(m.x, m.z, INFO[m.kind].r + .6); yield } for (const c of S.cables) { this.addCable(c.a, c.b, c.seed); yield } w.rocks.clear(HOME.box[0], HOME.box[1], 4.5); w.rocks.clear(9.5, -12, 3); w.rocks.clear(HOME.first[0], HOME.first[1], 3); w.rocks.clear(HOME.box2[0], HOME.box2[1], 2.4); w.rocks.clear(0, -8, 5); w.rocks.clear(-13, -3, 3.4); w.rockBody(); yield
    this.dressUp(); yield
    this.settle(deep)
  }
  /** 重建之後（或畫面上本來就是同一個存檔時）把人、車、時間放好 */
  private settle(deep = false) {
    const { w, S } = this, T = w.terrain
    delete S.flags.settling; w.atmo.hour = S.hour; w.atmo.storm = w.atmo.stormTarget = S.storm; this.crate.openT = this.crate.open = S.crate ? 1 : 0; this.crate2.openT = this.crate2.open = S.flags.box2 ? 1 : 0; this.crate.show(!S.crate || !!S.flags.near); this.crate2.show(true); if (this.mode === 'drive') this.leave(true); this.hero.pose = 'move'; this.hero.teleport(V3(S.hero[0], T.height(S.hero[0], S.hero[1]), S.hero[1]), S.hero[2]); this.yaw = S.hero[2]; this.pitch = .1; this.hero.lampOn = this.dim = false; this.rover.lights = false
    const p = S.rover.p; this.rover.teleport(V3(p[0], T.height(p[0], p[1]) + 1.0, p[1]), p[2]); this.rover.battery = S.rover.bat; this.rover.cargoIce = S.rover.ice; this.rover.iceBox.setEnabled(S.rover.ice > 0); this.rover.tune(S.load, S.sim.up.motor ?? 0); this.fp = false; this.tight = 0; this.mode = 'walk'; this.camP.set(1e6, 0, 0); this.paused = false; if (deep) this.dive(V3(S.hero[0], 0, S.hero[1]), S.hero[2])
    if (S.trip.in) this.trip.enter([...S.hero], [...S.rover.p]); else this.trip.dress()
  }
  /** 依進度擺出降落場、登陸艇、隊友、繩索與基地計畫 */
  dressUp() {
    const S = this.S, f = S.flags, w = this.w, T = w.terrain, on = S.step >= 25 || !!this.run; this.pad.show(f.posts ?? 0, on); if (f.lander && !this.lander) { this.lander = new Lander(w.scene); w.addCaster(this.lander.meshes) } else if (!f.lander && this.lander) { w.dropCaster(this.lander.meshes); this.lander.dispose(); this.lander = null } if (this.lander) this.lander.settle(T, PAD[0], PAD[1])
    const m = this.mate; if (f.mate) { m.make(); w.addCaster(m.meshes); const p = f.mate < 2 ? V3(PAD[0], 0, PAD[1] - 3.4) : V3(4.6, 0, -9.5); p.y = T.surface(p.x, p.z); m.put(p, f.mate < 2 ? Math.PI : -.6); m.show(true); m.follow = f.mate === 2 } else m.show(false)
    this.cave.rope.setEnabled(!!f.rope); this.extras.show(S.proj); this.rope2.setEnabled(false); this.batchK = ''; for (const v of this.views.values()) this.cropView(v)
  }
  private cropView(v: ModView) { if (v.m.kind !== 'greenhouse') return; const c = this.S.sim.crop ?? [0, 1], first = this.view('greenhouse') === v, n = v.crops(first ? c : [c[1], (c[1] + 1) % Math.min(CROPS.length, 2 + this.S.harvest)]); if (n) this.w.addCaster(n) }

  // ── 熔岩管 ──
  /** 下到洞裡：地面上的東西全部收起來，高度改查洞穴的公式 */
  dive(p: Vector3, yaw = 0) {
    const w = this.w, c = this.cave; c.build(w.rocks); c.setLights(this.S.cave.lights); this.extras.show(this.S.proj); this.unbatch(); w.terrain.hide(true); w.terrain.cave = c; w.rocks.hide(true); w.atmo.cave = 1; c.show(true); c.reset(); this.top(false); this.S.cave.in = true; p.y = w.terrain.height(p.x, p.z) + .05; if (this.mode === 'drive') this.leave(true); this.hero.teleport(p, yaw); this.hero.lampOn = true; this.yaw = yaw; this.pitch = .08; this.camP.set(1e6, 0, 0); w.dust.clear()
    if (this.rope2.parent !== c.root) { this.rope2.parent = c.root; this.rope2.position.copyFrom(c.spot(214, 2.4)) } this.rope2.setEnabled(!!this.S.flags.rope2); w.atmo.update(0)
  }
  /** 若海從地面放下第二條繩子 */
  ropeDown() { this.S.flags.rope2 = 1; if (this.cave.on) this.rope2.setEnabled(true) }
  /** 收起洞穴，回到地面 */
  surface(p?: Vector3, yaw = 0) { const w = this.w; w.terrain.cave = null; w.terrain.hide(false); w.rocks.hide(false); w.atmo.cave = 0; this.cave.show(false); this.top(true); this.S.cave.in = false; this.batchK = ''; this.hero.lampOn = this.dim; w.dust.clear(); if (p) { p.y = w.terrain.height(p.x, p.z) + .05; this.hero.teleport(p, yaw); this.yaw = yaw; this.camP.set(1e6, 0, 0); this.hero.lampOn = this.dim; w.atmo.update(0) } }
  /** 整座基地收起來或擺回來 */
  showBase(on: boolean) { if (!on) this.unbatch(); this.top(on); this.batchK = '' }
  /** 鏡頭直接跳到定位，不要從老遠飛過來 */
  snap() { this.camP.set(1e6, 0, 0) }
  private top(on: boolean) { this.trip.vis(on); for (const v of this.views.values()) { v.root.setEnabled(on); if (!on) for (const l of v.lamps) l.power = 0 } for (const m of this.cableM) m.setEnabled(on); this.crate.root.setEnabled(on && this.crate.on); this.crate2.root.setEnabled(on); this.rover.root.setEnabled(on); this.pad.root.setEnabled(on); this.lander?.root.setEnabled(on); this.extras.root.setEnabled(on); this.drill?.root.setEnabled(on); this.cave.rope.setEnabled(on && !!this.S.flags.rope); this.cave.shaftWall.setEnabled(true); if (this.mate.here || !on) this.mate.root.setEnabled(on); if (!on) for (const v of this.sites) v.root.setEnabled(false) }
  /** 換場時的黑幕 */
  /** 沒有在操作的時候：首頁、過場、暫停、黑幕。暖機只在這時候做 */
  get quiet() { return this.mode === 'title' || !!this.cineQ || this.paused || this.frozen }
  fade(cb: () => void) { this.frozen = true; this.hud.flash(1, .45); this.after(480, () => { cb(); this.frozen = true; this.after(260, () => { this.frozen = false; this.hud.flash(0, .8) }) }) }
  /** 等一下再做的事：跟著遊戲的時間走，暫停、切到背景、外層選單蓋著都不算；讀檔、重來、回首頁就作廢。still：結算這種，遊戲停著也要走 */
  after(ms: number, f: () => void, still = false) { this.due.push({ t: ms / 1000, f, still }) }
  private due: { t: number; f: () => void; still: boolean }[] = []
  private clock(dt: number) { if (this.shell || this.hud.background || !this.due.length) return; for (const o of [...this.due]) { if (!this.due.includes(o) || (this.paused && !o.still) || (o.t -= dt) > 0) continue; this.due.splice(this.due.indexOf(o), 1); o.f() } }
  /** 降落成功的登陸艇留在場上 */
  adopt(l: Lander) { if (this.lander && this.lander !== l) { this.w.dropCaster(this.lander.meshes); this.lander.dispose() } this.lander = l; l.settle(this.w.terrain, PAD[0], PAD[1]); this.batchK = '' }
  jolt(k: number) { this.shake = Math.max(this.shake, k) }
  unplug(id: number) { this.S.cables = this.S.cables.filter(c => c.a !== id && c.b !== id); const m = this.S.sim.mods.find(m => m.id === id); if (m) m.linked = false; this.unbatch(); for (const c of this.cableM) { this.w.dropCaster([c]); c.dispose() } this.cableM = []; for (const c of this.S.cables) this.addCable(c.a, c.b, c.seed) }

  // ── 每日火星日 ──
  can = (t: DType) => { const s = this.main ?? this.S; return t === 'cave' ? s.cave.finds.includes('ice') : t === 'repair' ? !!s.flags.tower : t === 'star' ? !!s.flags.sky : true }
  today(off = 0) { const n = dayNo() + off; return doneDay(n, (this.main ?? this.S).done[keyOf(n)]) ?? dayAt(n, this.can) }
  get dayOpen() { return this.S.step >= 6 }
  startDay(d: Day, trial?: Trial) {
    if (d.type === 'star' && !this.trip.ok) return this.need(() => this.startDay(d, trial))
    const base = this.run ? this.main! : this.mode === 'title' ? (load() ?? this.fresh()) /* 首頁上的 S 是拍照用的副本，不能當主線存回去 */ : structuredClone(this.snapshot(true)); if (this.mode === 'title' && !this.run) this.offline(base); this.run?.exit(this); this.run = null; this.main = base; const s = structuredClone(base); dress(s, d); document.querySelector('#title')?.remove(); const run = this.run = new DailyRun(d, trial); this.restore(s); this.check = structuredClone(s); this.hud.show(true); this.w.atmo.update(0); this.w.atmo.flushEnv(); this.snd.start(); this.stepT = 0; this.uiT=0; run.enter(this)
  }
  /** 要去大峽谷，但那片地還沒準備好：先黑幕，好了再繼續 */
  private need(f: () => void) { const id = ++this.needN, dead = () => id !== this.needN; this.paused = false; this.frozen = true; this.hud.flash(1, .2); void this.trip.sure(dead).then(async () => { if (await this.trip.free(dead) || !this.trip.ok) return; this.frozen = false; f(); this.hud.flash(0, .8) }) }
  private needN = 0
  /** 收工：把今天的成績記回主存檔 */
  dayDone(r: DayRes) {
    const d = this.run!.d, M = this.main!, old = M.days[d.key] ?? 0, gain = Math.max(0, r.stars - old), b = M.best[d.type], better = b === undefined || (UP.has(d.type) ? r.score > b : r.score < b); M.sp += gain; M.days[d.key] = Math.max(old, r.stars); if (d.key) M.done[d.key] ??= packDay(d); if (better) M.best[d.type] = Math.round(r.score); if (!old) { if (M.sim.planted) M.sim.grow = Math.min(1, M.sim.grow + .3); if (M.sim.tree !== undefined) M.sim.tree = Math.min(1, M.sim.tree + .1) } const save = scoreSave(this, M); this.halt(true); this.snd.big()
    this.after(900, () => P.dayEnd(this.hud, { save, d, r, gain, best: M.best[d.type], better: better && b !== undefined, next: this.today(1), count: Object.keys(M.days).length, sp: M.sp, proj: nextProj(M.proj), again: () => this.startDay(d), home: () => this.endDay() }), true)
  }
  // ── 計時賽 ──
  startTrial(t: Trial) { this.paused = false; this.startDay({ n: 0, key: '', type: 'rally', wx: t.wx, cond: '' as any, seed: t.seed }, t) }
  medal = (t: Trial, s?: number) => !s ? 0 : s <= t.gold ? 3 : s <= t.silver ? 2 : 1
  trialDone(t: Trial, sec: number, keep: () => void) {
    const M = this.main!, b = M.best[t.id] as number | undefined, n = this.medal(t, sec), gain = Math.max(0, n - this.medal(t, b)), better = b === undefined || sec < b; if (better) { M.best[t.id] = Math.round(sec * 100) / 100; keep() } M.sp += gain; const save = scoreSave(this, M); this.halt(true); n === 3 ? this.snd.medal() : this.snd.big()
    this.after(900, () => P.trialEnd(this.hud, { save, t, sec, stars: n, old: b, better, gain, again: () => this.startTrial(t), home: () => this.endDay() }), true)
  }
  openTrials() { this.halt(true); const S = this.S; P.pick(this.hud, '', TRIALS.map(t => { const b = S.best[t.id]; return { i: WX[t.wx].i, t: t.n, d: ic('flag', t.gates) + (b ? ic('clock', b.toFixed(1)) : ''), s: this.medal(t, b) } }), i => { this.halt(false); this.startTrial(TRIALS[i]) }, () => this.halt(false)) }
  /** 離開每日任務，回到原本的基地 */
  endDay(begin = true) { const M = this.main!; if (M.trip.in && begin && !this.trip.ok) return this.need(() => this.endDay(begin)); this.run?.exit(this); this.run = null; this.main = null; this.restore(M); this.w.atmo.stormTarget = M.storm; this.w.atmo.flushEnv(); if (begin) { this.hud.show(true); this.begin(true) } }
  openDays() { const S = this.main ?? this.S; if (this.mode !== 'title') this.halt(true); const n = S.proj.includes('mast') ? 3 : 1; P.days(this.hud, { list: Array.from({ length: 7 }, (_, i) => this.today(-i)), next: Array.from({ length: n }, (_, i) => this.today(i + 1)), log: S.days, best: S.best, go: d => { this.paused = false; this.startDay(d) }, close: () => { if (this.mode !== 'title') this.halt(false) }, click: this.hud.click }) }

  // ── 基地計畫 ──
  openProj() {
    const S = this.S; this.halt(true); P.projects(this.hud, { sp: S.sp, done: S.proj, close: () => this.halt(false), buy: (p: Proj) => { this.halt(false); S.sp -= p.sp; this.snd.ok(); if (p.kind) { S.flags.wip = PROJ.indexOf(p) + 1; this.startBuild(p.kind); this.checkpoint() } else this.projDone(p) }, extra: i => { this.halt(false); S.sp -= i ? 3 : 2; this.snd.ok(); S.flags.wipx = i + 1; this.startBuild(i ? 'battery' : 'solar'); this.checkpoint() } })
  }
  /** 付過點數但還沒放下來的東西，重新讀檔後接著放，不用再付一次 */
  private resumeBuild() { const f = this.S.flags, k = f.wip ? PROJ[f.wip - 1]?.kind : f.wipx ? (f.wipx > 1 ? 'battery' : 'solar') as ModKind : undefined; if (k && !this.run && !this.build && !this.S.sim.mods.some(m => m.kind === k && !m.linked)) this.startBuild(k) }
  projDone(p: Proj) {
    const S = this.S, T = this.w.terrain; delete S.flags.wip; S.proj.push(p.id); if (p.id === 'tree') S.sim.tree = .02; this.extras.show(S.proj); this.w.addCaster(this.extras.meshes); this.checkpoint(); const n = nextProj(S.proj), dm = this.view('dome'), last = [...this.views.values()].pop()!, q = p.kind ? last.root.position : p.id === 'tree' && dm ? dm.root.position : p.id === 'mast' ? V3(-31, T.surface(-31, -33), -33) : V3(-14, T.surface(-14, -14), -14), k = p.id === 'tree' ? .55 : 1
    const say = () => { this.snd.big(); this.hud.award(n ? [[p.icon, icon('check', 24)], [n.icon, String(n.sp)]] : [p.icon, 'star']) }; if (p.id === 'camp') return say(); const f = (x: number, z: number, h: number) => V3(q.x + x * k, Math.max(T.surface(q.x + x * k, q.z + z * k) + .6, q.y + h * k), q.z + z * k); this.play([{ d: 5, p0: f(9, -11, 2.2), p1: f(6.5, -9.5, 3.4), l0: q.add(V3(0, 1.4 * k, 0)), l1: q.add(V3(0, 1.8 * k, 0)), cap: p.t }], say)
  }

  snapshot(save = false) {
    const S = this.S
    if (!this.storm && !this.phobos) {
      this.trip.save(); const r = this.rover.root.absolutePosition, f = this.rover.fwd; if (this.mode === 'drive') { const o = this.rover.root.getDirection(Vector3.Right()); S.hero = [r.x - o.x * 2.2, r.z - o.z * 2.2, this.yaw] } else S.hero = [this.hero.pos.x, this.hero.pos.z, this.hero.yaw ?? this.yaw ?? 0]
      S.rover = { ...S.rover, p: [r.x, r.z, Math.atan2(f.x, f.z)], bat: this.rover.battery, ice: this.rover.cargoIce }; if (!this.rappel) { S.hour = this.w.atmo.hour; S.storm = this.w.atmo.stormTarget }
    }
    if (this.pend && this.step.id === 'calm') { S.hour = 8.4; S.storm = 0 }
    S.time += this.saveT; this.saveT = 0; if (save && !this.reloadResult && !this.committing && !this.run && !this.dead && S.sim.health > 0) saved(S, ok => {
      if (this.S !== S || newer() || this.nag === !ok) return
      this.nag = !ok
      this.hud?.root?.classList.toggle('unsaved', !ok)
      if (!ok) this.hud?.toast(ic('warn', '進度存不進去'))
    })
    return S
  }
  private check: Save | null = null; private nag = false
  checkpoint() { this.check = structuredClone(this.snapshot(true)) }
  private reloadResult?: Save
  async saveForReload(): Promise<boolean> {
    if (this.reloadResult) return store(this.reloadResult)
    if (this.mode === 'title' || this.dead || this.S.sim.health <= 0) return saving() ?? true
    // 交樣、校準或每日結算期間不要用尚未領獎的主線覆蓋結果。
    if (this.committing || this.main) {
      // 結算回呼在第一次失敗時會解除 committing。保留原本要寫的那份給重試。
      this.reloadResult = structuredClone(this.committing ?? this.main!)
      return saving() ?? store(this.reloadResult)
    }
    return store(this.snapshot())
  }
  private committing: Save | null = null
  private commitResult(result: Save, done: (ok: boolean) => void) {
    const current = this.S
    this.committing = result
    saved(result, ok => {
      const finish = () => {
        if (this.S !== current) return
        this.committing = null
        done(ok)
      }
      if (this.shell || this.hud.background) this.after(0, finish, true)
      else finish()
    })
  }
  deliverSurvey() {
    if (this.dead || this.S.sim.health <= 0 || this.step !== SURVEY || this.S.flags.surveyDone) return
    // 提交同一份結果。空間不足時留在交樣前，背景存檔也不會提前發獎。
    const result = structuredClone(this.snapshot())
    clearSurvey(result.flags)
    result.flags.surveyDone = 1
    result.sp += 5
    const commit = () => {
      if (this.dead || this.S.sim.health <= 0 || this.step !== SURVEY || this.S.flags.surveyDone) return
      if (this.committing) return
      this.halt(true)
      this.commitResult(result, ok => {
        this.halt(false)
        if (!ok) {
          this.halt(true)
          P.pick(this.hud, '沒存到', [{ i: 'turn', t: '再存一次' }, { i: 'home', t: '進艙' }],
            i => { this.halt(false); if (i) this.openHab(); else commit() }, () => this.halt(false), undefined, true)
          return
        }
        this.S.sp = result.sp; this.S.seen = result.seen; this.S.flags.surveyDone = 1
        setSurvey(this, false); this.begin(true)
        this.snd.ok(); this.hud.award(['box', ['sci', '+5']])
      })
    }
    commit()
  }
  get step(): Step {
    if (this.run) return this.run
    const step = STEPS[Math.min(this.S.step, STEPS.length - 1)]
    return step.id === 'free' && this.S.flags.survey ? SURVEY : step
  }
  /** 上一步的收尾動畫或說明卡還沒結束時，先不要開始下一步 */
  private pend = false
  goto(i: number) {
    this.hud.input.cancel?.()
    if(this.nav?.returning)this.hud.input.rescued=true
    this.hitStop=Math.max(this.hitStop||0,.085)
    this.hud.root?.querySelector?.('#stages')?.animate?.([{scale:'1.2',color:'#fff'},{scale:'1'}],400)
    this.wpt = null; this.hud.trimSay(); this.step.exit?.(this); if (!this.run && !this.cineQ && !this.hud.popping) { this.snd.chain(4) } this.S.step = i; this.uiT=0; this.stepT = this.hold = 0; if (this.paused || this.cineQ || this.frozen) { this.pend = true; this.snapshot(true) } else this.begin() }
  /** 進入目前步驟：存檔並呼叫步驟的開場 */
  begin(resume = false) {
    this.nav?.reset();this.cur=null;this.automatic=false;this.doorWait=0
    this.focusTime=this.step.id==='look' ? 0 : resume||STEPS[this.S.step-1]?.m!==this.step.m?3:1
    this.pend = false; this.plugTime = this.stepT = 0; this.hold = 0; if (resume) this.check = structuredClone(this.S)
    this.step.enter?.(this, resume)
    if (resume) this.resumeBuild()
    else this.checkpoint() }
  private shown = false; /** 載入畫面已經收掉 */ booted = false
  /** 存過檔的人，首頁拍的是自己的基地 */
  tview: HomeView | null = null; onTitle: () => void = () => {}
  private opening?: Generator<void>
  private titleSave: Save | null = null
  // 按鍵只排工作。第一格先讓按鈕退場，其後每格只做一段，期間不跑物理。
  start(freshStart: boolean, activity = '') {
    if (!this.opening) { if(!performance.getEntriesByName('mars-play').length)performance.mark('mars-play')
      this.check = null; this.startPeak = 0; this.opening = this.open(freshStart, activity) }
  }
  advanceStart() {
    const job = this.opening
    if(!job&&this.phobos?.building){
      if(!this.shell&&!this.hud.background&&!this.paused)this.phobos.prepare()
      return true
    }
    if (!job) return false
    if (this.shell || this.hud.background || this.paused) return true
    const t = performance.now(), done = job.next().done
    this.startPeak = Math.max(this.startPeak, performance.now() - t)
    if (done && this.opening === job) this.opening = undefined
    return true
  }
  startPeak = 0
  private *open(freshStart: boolean, activity: string) {
    yield
    if (newer()) { this.toTitle(); return }
    if (legacyChanged()) {
      if (freshStart) { this.toTitle(); return }
      this.titleSave = load(); this.shown = false
    }
    this.gov.rest(6); this.snd.start()
    const s = freshStart ? null : this.titleSave
    const storm=activity==='storm'||activity==='stormDay'
    const moon=activity.startsWith('moon')
    if (!storm && !moon && s?.trip.in && !this.trip.ok) return this.need(() => this.start(false, activity))
    if (freshStart) wipe()
    const want = s ?? (freshStart ? this.fresh() : this.S)
    if (freshStart) want.from = 9e15
    const same = !freshStart && this.shown
    // 峽谷存檔在首頁只替換了這三個位置欄位。沿用已預熱的基地和居民。
    if (same && want.trip.in) {
      this.S.hero = [...want.hero]; this.S.rover.p = [...want.rover.p]
      this.S.trip = structuredClone(want.trip)
    }
    this.shown = false
    yield
    const atmo = this.w.atmo, night = atmo.hour !== want.hour && (want.hour > 17.7 || want.hour < 6.6)
    // 此支線借用首頁已載好的地表，保留主線的洞穴、遠征與車輛位置。
    if(storm && s?.rappel?.lamps || moon && s?.stormRun?.best){
      if(!same){
        const base=structuredClone(s)
        base.cave.in=base.trip.in=false
        yield* this.restoreParts(base)
      }
      this.S=structuredClone(s)
      this.offline(this.S)
      this.mode='walk'
      this.again=null
      if(moon){
        const day=activity==='moonDay'?this.today().key:''
        return this.openMoon(day?(s.phobos?.routes?.[day]??dailyMoon(day)):activity==='moon1'?1:activity==='moon2'?2:undefined,day)
      }
      return this.openStorm(activity==='stormDay'?this.today().key:undefined)
    }
    const welcome = s && this.offline(same ? this.S : want) && s.step >= 18
    if (same) this.settle(want.cave.in)
    else yield* this.restoreParts(want)
    atmo.update(0)
    if (night) atmo.flushEnv()
    this.again = null; this.hud.show(true)
    this.begin(!!s)
    if (activity === 'signal' && this.canSignal) return this.openSignal()
    if (activity === 'rope1') return this.openRappel(1)
    if (activity === 'rope') return this.openRappel()
    if (activity === 'ropeDay') { const day=this.today().key; return this.openRappel(this.S.rappel?.routes?.[day]??dailyCliff(day),day) }
    if (activity === 'flight1') return this.openFlight(1)
    if (activity === 'flight') return this.openFlight()
    if (activity === 'daily') return this.openFlight(2,this.today().key)
    if (s && welcome) this.after(1500, () => this.hud.say(s.flags.mate ? '若海' : '阿塔', '你回來了！'))
  }
  /** 離開的時間越久，植物長得越多；不會枯掉，也不會扣任何東西 */
  private offline(s: Save) { const h = s.seen ? (Date.now() - s.seen) / 36e5 : 0; if (h <= 8) return false; const d = Math.min(3, h / 24); if (s.sim.planted) { s.sim.grow = Math.min(1, s.sim.grow + d * .4); s.sim.plantHealth = Math.max(.8, s.sim.plantHealth) } if (s.sim.tree !== undefined) s.sim.tree = Math.min(1, s.sim.tree + d * .08); s.sim.suitO2 = Math.max(.9, s.sim.suitO2); s.sim.water = Math.max(18, s.sim.water); s.sim.battery = Math.max(6, s.sim.battery); s.seen = Date.now(); return true }
  toTitle() {
    this.opening = undefined
    const current = this.S
    if (this.mode === 'title' || this.dead || current.sim.health <= 0 || newer()) return this.showTitle()
    this.halt(true)
    const finish = (ok: boolean) => {
      if (this.S !== current) return
      if (ok || newer()) return this.showTitle()
      P.pick(this.hud, '沒存到', [{ i: 'turn', t: '再存一次' }, { i: 'home', t: '不存回首頁' }],
        i => { if (i) { cancelRestart(); this.showTitle() } else this.toTitle() }, () => this.halt(false), undefined, true)
    }
    saved(this.committing ?? this.main ?? this.snapshot(), ok => {
      if (this.shell || this.hud.background) this.after(0, () => finish(ok), true)
      else finish(ok)
    })
  }
  private showTitle() {
    this.run?.exit(this); this.run = null; this.main = null
    this.paused = false; this.hud.closeSheet(); this.hud.show(false); const s = this.titleSave = load()
    const sand=nextStorm(s),moon=nextMoon(s)
    const signal = s?.flags.surveyDone && !s.flags.signalDone && STEPS[s.step]?.id === 'free' &&
      !s.flags.survey && !s.cave.in && !s.trip.in && !s.flags.wip && !s.flags.wipx &&
      !s.sim.mods.some(m=>m.id!==1 && !m.linked) ? s.flags.signal || 1 : 0
    const now = s ? structuredClone(s) : this.fresh(), far = now.trip.in; if (far) { now.hero = [...HOME.hero]; now.rover.p = [...HOME.rover]; now.trip = { ...trip0(), old: now.trip.old > 3 ? 4 : 0 } } this.restore(now); this.shown = true; if (now.step >= STEPS.findIndex(s => s.id === 'rise') - 1) this.later.push(() => this.trip.make(), () => { this.trip.load().catch(() => { /* 先抓抓看而已，真的要去的時候會再抓 */ }) }); if (this.cave.on) { this.surface(); this.S.cave.in = true } this.mode = 'title'; { const A = this.w.atmo, own = !!s && s.step >= 3; if (own && (A.hour > 17.7 || A.hour < 6.6)) A.hour = 17.6 }   /* 存檔停在半夜時，首頁改拍太陽快下山的樣子，才看得到自己蓋的東西 */ this.w.atmo.update(0); this.w.atmo.flushEnv(); this.snd.play('explore'); this.hud.objective('', '', ''); P.title(this.hud, !!s && (s.step > 0), (f,base) => this.start(f && !!s && s.step !== 0, f||base?'':moon?'moon':sand?'storm':nextActivity(!!s?.rappel?.run,!!s?.flight?.run,!!signal)), s && s.step >= 6 ? { d: this.today(), stars: s.days[this.today().key], samples:samples(s), open: () => this.openDays() } : null, () => this.settings(), s ? STEPS[s.step]?.t : '', signal, s?.flags.signalDone ? {
      moon,phobos:s.phobos,walkMoon:activity=>this.start(false,activity),
      sand, storm:s.stormRun, shelter:daily=>this.start(false,daily?'stormDay':'storm'),
      log: s.flight, rope:s.rappel, descend:(daily,first)=>this.start(false,first?'rope1':daily?'ropeDay':'rope'), today: this.today().key, go: (daily,first) => this.start(false,first?'flight1':daily ? 'daily' : 'flight')
    } : undefined); const v = this.tview = s && s.step >= 3 && !s.cave.in ? homeView(this) : null, q = v?.hero ?? [3.5, -10.9, 2.45], T = this.w.terrain; this.hero.teleport(V3(q[0], T.height(q[0], q[1]), q[1]), q[2]); if (v && this.S.rover.free) this.rover.teleport(V3(v.rover[0], T.surface(v.rover[0], v.rover[1]) + 1, v.rover[1]), v.rover[2]); this.onTitle()
  }
  die(why: string) {
    if (this.dead) return; this.dead = true; this.hold = 0; this.holdId = ''; this.wasOn = false; this.snd.powerDown(); this.hud.flash(.88, 1.6); this.hud.gauge(null); if (this.mini) { this.mini.end?.(); this.mini = null }
    this.after(1700, () => { this.hud.flash(0, .8); P.fail(this.hud, why === '太冷了' ? 'temp' : 'o2', why, () => this.run ? this.startDay(this.run.d, this.run.trial) : this.retry()) }, true)
  }
  retry() { if(this.phobos)return this.openMoon(this.phobos.f.leg,this.phobos.f.day); if(this.storm)return this.openStorm(this.storm.f.day); if (this.rappel) return this.openRappel(this.rappel.f.leg,this.rappel.f.day); if (this.flight) return this.openFlight(this.flight.f.leg,this.flight.f.day); if (this.opening) return; if (this.run) return this.startDay(this.run.d, this.run.trial); const c = this.check; if (!c) return; const s = structuredClone(c); s.sim.suitO2 = Math.max(.75, s.sim.suitO2); s.sim.suitPow = Math.max(.6, s.sim.suitPow); s.sim.health = 1; s.sim.suitT = 36.6; s.sim.battery = Math.max(s.sim.battery, s.flags.power ? 3 : 0); this.restore(s); this.hud.show(true); this.w.atmo.flushEnv(); this.begin(true) }

  // ── 模組與電纜 ──
  mod(k: ModKind) { return this.S.sim.mods.find(m => m.kind === k) }
  view(k: ModKind) { const m = this.mod(k); return m ? this.views.get(m.id) : undefined }
  addView(m: Mod) { const v = new ModView(this.w.scene, this.w.terrain, m); v.deploy = m.built; this.views.set(m.id, v); this.w.addCaster(v.meshes); return v }
  private addCable(a: number, b: number, seed: number) { const A = this.views.get(a), B = this.views.get(b); if (!A || !B) return; const m = cableMesh(this.w.scene, this.w.terrain, A.port(), B.port(), seed); this.cableM.push(m); this.w.addCaster([m]) }
  /** 基地外觀有變動時，重新合併不會動的零件 */
  private batchCheck = 0
  private rebatch() {
    if (this.cave.on || this.trip.on || (this.batchK && !this.batch.busy && ++this.batchCheck % 6)) return; const all = !this.batchK && !this.booted, k = (this.lander?.body ? 'l' : '') + (this.S.flags.posts ?? 0) + this.S.proj.length + [...this.views.values()].map(v => v.m.id + (v.settled ? 's' : '')).join() + this.cableM.length + (this.S.crate && this.crate.open > .995 ? 'c' : '') + (this.crate.on ? '' : 'x') + (this.crate2.open > .995 ? 'd' : '')
    if (k !== this.batchK) { this.batchK = k; this.batch.plan([...this.views.values()].flatMap(v => v.fixed()).concat(this.cableM, this.crate.fixed(this.S.crate && this.crate.open > .995), this.crate2.fixed(this.crate2.open > .995), [...(this.lander?.body ? this.lander.meshes : []), ...this.pad.meshes, ...this.extras.meshes].filter(m => !(m as any).moves && (!m.material || m.material === this.extras.glow || SHARED.has(m.material)) && this.batch.on(m)))) }
    if (this.batch.busy) { const [out, add] = this.batch.step(all ? 1e9 : 1.5); this.w.dropCaster(out); this.w.addCaster(add) }   // 玩到一半才變的，一格換一種材質就好
  }
  private unbatch() { this.w.dropCaster(this.batch.meshes); this.batch.clear(); this.batchK = '' }
  startBuild(kind: ModKind) {
    if (this.cave.on || this.trip.on) return; this.endBuild(); const { v, ring } = this.model(kind); v.root.setEnabled(true); ring.setEnabled(true); this.build = { kind, view: v, ok: '', ring, t: 0, x: 1e9, z: 0, idle: 0, sum: 0 }
    this.ghost(0)
  }
  endBuild() { const b = this.build; if (!b) return; this.build = null; b.view.root.setEnabled(false); b.ring.setEnabled(false); for (const l of b.view.lamps) l.power = 0 }
  /** 預覽用的模型和光圈；接下來要放的趁過場先做好，拿出來那一刻才不會頓 */
  private spare = new Map<ModKind, { v: ModView; ring: Mesh }>(); private stockT = 0
  private model(kind: ModKind) {
    const o = this.spare.get(kind); if (o) return o
    const v = new ModView(this.w.scene, this.w.terrain, { id: -1, kind, x: 0, z: 0, yaw: 0, linked: false, ok: true, dust: 0, built: 1 }, true), rg = new Geo(); for (const m of v.meshes) veil(m, true); v.deploy = 1; rg.torus(INFO[kind].r, .075, 56, 5); const ring = rg.mesh('ring', this.w.scene, this.okM, false); v.root.setEnabled(false); ring.setEnabled(false); const n = { v, ring }; this.spare.set(kind, n); return n
  }
  private stock(dt: number) {
    if (!this.cineQ && !this.paused && this.mode !== 'title') return; this.stockT -= dt; if (this.stockT > 0) return; this.stockT = .5
    for (const [id, kind] of [['solar', 'solar'], ['battery', 'battery'], ['house', 'greenhouse'], ['tower', 'tower'], ['shop', 'shop'], ['homes', 'hab']] as [string, ModKind][]) { const i = STEPS.findIndex(s => s.id === id); if (i >= this.S.step && STEPS[i].m <= this.step.m + 1 && !this.spare.has(kind) && (kind === 'hab' || !this.mod(kind))) { this.trip.warm(this.model(kind).v.meshes); return } }
  }
  /** 這塊地能不能蓋；空字串代表可以，不行就回傳卡到什麼的圖示 */
  siteCheck(kind: ModKind, x: number, z: number) {
    if (Math.hypot(x, z) > 30) return 'plug'; for (const c of [this.crate, this.crate2]) if (c.on && Math.hypot(c.x - x, c.z - z) < INFO[kind].r + 1.3) return 'box'
    const T = this.w.terrain, r = INFO[kind].r, I = INFO[kind]; let lo = 1e9, hi = -1e9; for (let i = 0; i < 12; i++) for (const q of [.45, 1]) { const a = i / 12 * TAU, y = T.height(x + Math.cos(a) * r * q, z + Math.sin(a) * r * q); lo = Math.min(lo, y); hi = Math.max(hi, y) }
    for (const m of this.S.sim.mods) if (Math.hypot(m.x - x, m.z - z) < INFO[m.kind].r + r + .4) return 'box'; if (Math.hypot(x - HOME.door.x, z - HOME.door.z) < r + 1.4) return 'home'; const p = this.rover.root.absolutePosition; if (Math.hypot(p.x - x, p.z - z) < r + 2.2) return 'wheel'; if ((hi - lo) / (2 * r) > I.slope) return 'slope'; return ''
  }
  place() {
    const b = this.build; if (!b || b.ok) { this.snd.bad(); return } const { x, z, yaw } = b.view.m, S = this.S.sim; const m: Mod = { id: S.nextId++, kind: b.kind, x, z, yaw, linked: false, ok: true, dust: .04, built: 1 }; this.plugTime = this.stepT; this.endBuild(); S.mods.push(m); this.w.rocks.clear(x, z, INFO[m.kind].r + .6); this.w.rockBody(); const v = b.view.settle(m); b.ring.dispose(); this.spare.delete(b.kind); v.root.setEnabled(true); this.views.set(m.id, v); this.w.addCaster(v.meshes); v.deploy = 0; this.snd.thud(.9); this.shake = .5
    const n = INFO[m.kind].r; for (let i = 0; i < 46; i++) { const a = i / 46 * TAU, q = 1.2 + Math.random() * 1.8; this.w.dust.puff(x + Math.cos(a) * n * .7, this.w.terrain.height(x, z) + .15, z + Math.sin(a) * n * .7, Math.cos(a) * q, .4 + Math.random() * .6, Math.sin(a) * q, { s: .5, gs: 1.3, a: .22, life: 1.6 + Math.random() }) } return m
  }
  private plugTime = 0
  offerCable(id: number, flag: string) {
    if (this.cable || this.S.flags[flag] || this.stepT < .6) return
    if (!this.takeHelp('cable',this.still)) return
    this.S.flags[flag] = 1
    this.startCable(id)
  }
  startCable(id: number, manual = false) { this.dropCable(); this.cable = { manual, id, mesh: null, t: 9, seed: Math.random() * 6 }; this.snd.clunk() }
  private dropCable() { if (this.cable) { this.cable.mesh?.dispose(); this.cable = null } }
  private cableTick(dt: number) {
    const c = this.cable!, v = this.views.get(c.id)!, a = v.port(); let best: ModView | null = null, bd = 2.5; for (const o of this.views.values()) if (o.m.id !== c.id && (o.m.kind === 'hab' || o.m.linked)) { const d = this.plugDist(o); if (d < bd) { bd = d; best = o } }
    if (best) { const hub = { o: best, p: best.port() }
      this.dropCable(); const seed = Math.random() * 6; this.S.cables.push({ a: v.m.id, b: hub.o.m.id, seed }); this.addCable(v.m.id, hub.o.m.id, seed); v.m.linked = true; if (c.manual&&!this.nav?.returning) this.learn('cable'); this.snd.clunk(); this.snd.powerUp(); this.spark(hub.p, 10); this.onLink?.(v.m); const f = this.S.flags; if (f.wip && PROJ[f.wip - 1].kind === v.m.kind) this.projDone(PROJ[f.wip - 1]); else if (f.wipx) { delete f.wipx; this.checkpoint() } return
    }
    c.t += dt; if (c.t < .1) return; c.t = 0; const h = this.hero.n.handR; h.computeWorldMatrix(true); const p = h.absolutePosition; if (c.at && Vector3.DistanceSquared(c.at, p) < .004) return   // 手沒動就不重做
    c.at = (c.at ?? new Vector3()).copyFrom(p); c.mesh?.dispose(); if (Math.hypot(p.x - a.x, p.z - a.z) > .7) c.mesh = cableMesh(this.w.scene, this.w.terrain, a, p, c.seed, .35); else c.mesh = null
  }
  onLink: ((m: Mod) => void) | null = null
  /** 離插座多遠；居住艙整圈都能接，不用繞到另一邊 */
  private plugDist(o: ModView) { const p = o.port(), h = this.hero.pos, d = Math.hypot(p.x - h.x, p.z - h.z); return o.m.kind === 'hab' ? Math.min(d, Math.max(0, Math.hypot(h.x, h.z) - 3.1)) : d }
  get hubNear() { const c = this.cable; if (!c) return null; let o: ModView | undefined, best = Infinity
    for (const v of this.views.values()) if (v.m.id !== c.id && (v.m.kind === 'hab' || v.m.linked)) {
      const d = this.plugDist(v); if (d < best) { best = d; o = v }
    }
    return o?.port() ?? null }
  spark(p: Vector3, n: number) { for (let i = 0; i < n; i++) this.w.dust.puff(p.x, p.y, p.z, (Math.random() - .5) * 3, Math.random() * 2.5, (Math.random() - .5) * 3, { s: .035, gs: 0, a: 1, life: .3 + Math.random() * .4, g: 3.7, c: 14, drag: .3 }) }

  // ── 互動點 ──
  private siteSpot: (v: SiteView) => void = () => {}
  private fixedSpots() {
    const T = this.w.terrain, S = () => this.S.sim, near = (p: Vector3) => Vector3.Distance(p, this.hero.pos), L = this.spots, G = (x: number, z: number) => V3(x, T.height(x, z), z)
    L.push({id:'crate',p:()=>this.crate.root.position,r:3.9,icon:'box',label:'拿',pri:2,ok:()=>!this.run&&!this.S.crate&&this.S.step<2,run:()=>this.boxes(true)})
    L.push({ id: 'climb', p: () => this.hero.pos, r: 9, icon: 'jump', label: '爬上去', hold: .7, pri: 1, ok: () => !this.cave.on && this.hero.grounded && this.pit() !== null, run: () => { const q = this.pit()!; this.hero.teleport(q, this.hero.yaw); this.snd.step(1); this.w.dust.step(q, 1) } })
    L.push({ id: 'hab', p: () => HOME.door.add(V3(0, T.height(0, -6.7), 0)), r: 2.4, icon: 'home', label: '進艙', ok: () => !this.cave.on && !this.run && !!this.S.flags.power && this.step.hab !== false, run: () => this.openHab() })
    L.push({ id: 'rover', p: () => this.rover.root.absolutePosition, r: 3.3, icon: 'wheel', label: '上車', ok: () => !this.cave.on && this.S.rover.free && this.rover.flipped < .5, run: () => this.enter() })
    L.push({ id: 'flip', p: () => this.rover.root.absolutePosition, r: 3.6, icon: 'turn', label: '翻正', hold: 1.4, ok: () => !this.cave.on && this.S.rover.free && this.rover.flipped >= .5, run: () => { this.rover.right(); this.snd.thud(.7) } })
    // 還沒接線的模組
    L.push({ id: 'plug', p: () => this.loose()?.port() ?? V3(1e6, 0, 0), r: 2.7, icon: 'plug', label: '拉線', pri: 2, ok: () => !this.cave.on && !this.cable && !!this.loose(), run: () => { const v = this.loose(); if (v) this.startCable(v.m.id, !this.automatic) } })
    L.push({ id: 'dust', p: () => this.dirty()?.root.position ?? V3(1e6, 0, 0), r: 3.4, icon: 'brush', label: '擦乾淨', hold: 2.4, ok: () => !!this.dirty(), run: () => { const v = this.dirty(); if (v) v.m.dust = .02; this.snd.loop('brush', false); this.snd.ok() }, tick: (k, dt) => { const v = this.dirty(); if (!v) return; v.m.dust = Math.max(.23, v.m.dust - dt * .34); this.snd.loop('brush', k > 0); if (Math.random() < dt * 16) { const p = v.root.position; this.w.dust.puff(p.x + (Math.random() - .5) * 4, p.y + 1.1 + Math.random() * .6, p.z - .8 + (Math.random() - .5) * 1.5, (Math.random() - .5) * 1.2, .3, -1 - Math.random(), { s: .22, gs: .7, a: .24, life: 1.4, g: 1.4 }) } } })
    this.siteSpot = v => L.push({ id: 'sci_' + v.d.id, p: () => v.pos, r: v.d.id === 'probe' ? 3.8 : 3.6, icon: 'scan', label: '掃描', hold: 2.6, ok: () => !this.cave.on && !this.run && surveySite(this) !== v.d.id && !this.S.sci.includes(v.d.id), run: () => this.science(v.d), tick: (k, dt) => { const a = this.hero.n.handR; a.computeWorldMatrix(true); const p = a.absolutePosition, q = v.pos.add(V3(Math.sin(this.t * 1.7) * .3, .45, Math.cos(this.t * 1.3) * .25)), d = Vector3.Distance(p, q); if (v.d.id !== 'probe') { this.laser.setEnabled(k > .12); this.laser.position.copyFrom(p); this.laser.lookAt(q); this.laser.scaling.set(1, 1, d); if (Math.random() < dt * 20) this.spark(q, 1) } this.snd.loop('laser', true) } })
    // 熔岩管：放燈、收燈、爬出裂口、上下繩索、四個發現
    const C = this.cave, H = () => this.hero.pos, lamp = () => this.S.cave.lights.findIndex(p => Math.hypot(p[0] - H().x, p[2] - H().z) < 1.7), LIM = () => this.run?.d.cond === 'few' ? 3 : 8
    L.push({ id: 'beacon', p: H, r: 9, icon: 'beacon', pri: -2, label: () => lamp() >= 0 ? '+1' : `×${LIM() - this.S.cave.lights.length}`, ok: () => C.on && this.hero.grounded && (lamp() >= 0 || this.S.cave.lights.length < LIM()), run: () => { const i = lamp(), A = this.S.cave.lights; if (i >= 0) A.splice(i, 1); else { const p = H(); A.push([+p.x.toFixed(2), +p.y.toFixed(2), +p.z.toFixed(2)]) } C.setLights(A); this.snd.clunk() } })
    L.push({ id: 'ledge', p: H, r: 9, icon: 'jump', label: '爬上去', hold: .7, pri: 1, ok: () => C.on && this.hero.grounded && !!C.ledge(H(), this.hero.yaw), run: () => { const q = C.ledge(H(), this.hero.yaw)!; this.hero.teleport(q, this.hero.yaw); this.snd.step(1); this.w.dust.step(q, 1) } })
    for (const f of FINDS) L.push({ id: 'find_' + f.id, p: () => C.spot(f.u, f.v), r: 3.4, icon: 'scan', label: '掃描', hold: 2.4, pri: .5, ok: () => C.on && !this.run && !this.S.cave.finds.includes(f.id), run: () => this.found(f), tick: (k, dt) => { const a = this.hero.n.handR; a.computeWorldMatrix(true); const p = a.absolutePosition, q = C.spot(f.u, f.v, f.h).add(V3(Math.sin(this.t * 1.7) * .3, .1, Math.cos(this.t * 1.3) * .25)); this.laser.setEnabled(k > .12); this.laser.position.copyFrom(p); this.laser.lookAt(q); this.laser.scaling.set(1, 1, Vector3.Distance(p, q)); if (Math.random() < dt * 20) this.spark(q, 1); this.snd.loop('laser', true) } })
    const top = () => { const p = V3(PIT[0] + 19.5, 0, PIT[1] + 4.5); this.fade(() => { this.surface(p, 1.35); if (!this.run && this.step.id === 'rise') this.trip.make(); if (!this.run) this.snapshot(true) }) }
    L.push({ id: 'down', p: () => V3(PIT[0] + 11.6, T.surface(PIT[0] + 11.6, PIT[1]), PIT[1]), r: 3.2, icon: 'rope', label: '下去', hold: .8, pri: .5, ok: () => !C.on && !this.run && !!this.S.flags.rope, run: () => { this.snd.clunk(); this.fade(() => { this.dive(C.toWorld(3.4, 2.6), 0); if (!this.run) this.snapshot(true) }) } })
    L.push({ id: 'up', p: () => C.toWorld(0, 7), r: 3.4, icon: 'rope', label: '上去', hold: .8, pri: .3, ok: () => C.on && !this.run && this.step.id !== 'deep', run: top })
    L.push({ id: 'up2', p: () => C.spot(214, 2.4), r: 2.8, icon: 'rope', label: '上去', hold: .8, pri: .3, ok: () => C.on && !this.run && !!this.S.flags.rope2, run: top })
    // 收成、工坊、隊友、圓頂
    const gh = () => [...this.views.values()].filter(v => v.m.kind === 'greenhouse' && v.m.linked).sort((a, b) => Vector3.DistanceSquared(a.root.position, H()) - Vector3.DistanceSquared(b.root.position, H()))[0]
    L.push({ id: 'reap', p: () => gh()?.world(0, 0, -.6) ?? V3(1e6, 0, 0), r: 3.2, icon: 'leaf', label: '收成', hold: 1.8, ok: () => !this.run && !C.on && this.S.step >= 18 && S().planted && S().grow >= .98, run: () => this.harvest() })
    const sh = () => this.view('shop'); L.push({ id: 'shop', p: () => sh()?.world(0, 0, -3.4) ?? V3(1e6, 0, 0), r: 4.6, icon: 'wrench', label: '改裝', ok: () => !this.run && !C.on && !!sh()?.m.linked, run: () => this.openShop() })
    L.push({ id: 'mate', p: () => this.mate.displayed, r: 2.4, icon: 'talk', label: '聊天', pri: -.5, ok: () => !this.run && !C.on && this.mate.here && !this.mate.follow && (this.S.flags.mate ?? 0) >= 3, run: () => { const q = TALK[this.talk++ % TALK.length]; this.mate.yaw = Math.atan2(H().x - this.mate.displayed.x, H().z - this.mate.displayed.z); this.hud.trimSay(); this.hud.say('若海', q) } })
    void near; void G
  }
  private found(f: Find) {
    this.laser.setEnabled(false); this.snd.loop('laser', false); this.S.cave.finds.push(f.id); this.S.sp += f.sp; if (this.step === SURVEY || this.step.id === 'free') this.checkpoint(); else this.snapshot(true); this.snd.ok(); this.after(6500, P.find(this.hud, { ...f, seed: f.u, click: () => this.snd.click() }))
  }
  /** 收成：換下一種作物，每收一次就多解鎖一種 */
  private harvest() {
    const S = this.S, s = S.sim, c = s.crop ?? [0, 1], first = S.harvest < CROPS.length - 2; S.harvest++; S.sp += 1; s.grow = .04; s.plantHealth = 1; s.food += 6 * [...this.views.values()].filter(v => v.m.kind === 'greenhouse').length; this.snd.big(); const n = Math.min(CROPS.length, 2 + S.harvest); this.halt(true)
    P.pick(this.hud, `收成 ${ic('sci', '+1', 'y')}`, CROPS.slice(0, n).map((o, i) => ({ i: 'leaf', t: o.n, d: first && i === n - 1 ? ic('star', '', 'y') : '' })), i => { this.halt(false); s.crop = [c[1], i]; for (const v of this.views.values()) this.cropView(v); this.snd.ok(); if (this.step === SURVEY || this.step.id === 'free') this.checkpoint(); else this.snapshot(true) })
  }
  private openShop() { this.halt(true); const S = this.S; P.pick(this.hud, '', ([['標準輪', 'wheel', .6, .6, 0], ['寬胎', 'wheel', .4, 1, 0], ['彈跳懸吊', 'jump', .6, .5, 1], ['強力馬達', 'boost', 1, .35, 0]] as [string, string, number, number, number][]).map(([t, i, v, g, j], k) => ({ i, t, sel: S.load === k, b: [['boost', v], ['slope', g], ['jump', j]] })), i => { this.halt(false); S.load = i; this.rover.tune(i, S.sim.up.motor ?? 0); this.snd.clunk(); this.snd.ok() }, () => this.halt(false), { i: 'flag', t: '計時賽', cb: () => this.openTrials() }) }
  /** 隊友自己找事做：擦板子、看溫室、檢查設備 */
  job(o: Mate = this.mate): Job {
    const V = [...this.views.values()], d = this.run?.d.type !== 'repair' && this.step.id !== 'calm' && V.find(v => v.m.kind === 'solar' && v.m.dust > .2 && this.w.atmo.storm < .4), g = (x: number, z: number) => V3(x, this.w.terrain.surface(x, z), z); if (d) { const p = d.world(.6, 0, -2.0); return { p: g(p.x, p.z), r: .7, look: d.root.position, act: true, t: 4.5, done: () => { d.m.dust = .02 } } }
    const v = V[Math.floor(Math.random() * V.length)], r = INFO[v.m.kind].r + .9, a = Math.atan2(o.pos.x - v.m.x, o.pos.z - v.m.z) + (Math.random() - .5), p = g(v.m.x + Math.sin(a) * r, v.m.z + Math.cos(a) * r); return { p, r: .8, look: v.root.position, act: Math.random() < .7, t: 3 + Math.random() * 5 }
  }
  /** 掉進裂縫時，找最近的岸邊 */
  private pit(): Vector3 | null { const p = this.hero.pos, T = this.w.terrain; if (Math.abs(p.z - 25.2) > 2.6 || Math.abs(p.x - 6) > 44 || p.y > T.height(p.x, 20) - 1.2) return null; const f = Math.cos(this.hero.yaw) >= 0 ? 29.2 : 21.4; return V3(p.x, T.height(p.x, f), f) }
  loose() { for (const v of this.views.values()) if (v.m.id !== 1 && !v.m.linked) return v }
  private dirty() {
    if (this.w.atmo.storm >= .5 && this.run?.d.type !== 'repair') return
    let best: ModView | undefined, dist = Infinity
    for (const v of this.views.values()) {
      if (v.m.kind !== 'solar' || v.m.dust <= (this.holdId === 'dust' ? .05 : .22)) continue
      const d = Vector3.DistanceSquared(v.root.position, this.hero.pos)
      if (d < dist) { best = v; dist = d }
    }
    return best
  }
  private science(d: Site) {
    this.laser.setEnabled(false); this.snd.loop('laser', false); this.S.sci.push(d.id); this.S.sp += d.sp; if (this.step === SURVEY || this.step.id === 'free') this.checkpoint(); else this.snapshot(true); this.snd.ok(); this.after(6500, P.find(this.hud, { ...d, spec: d.id === 'probe' ? [] : d.spec, seed: d.x, click: () => this.snd.click() }))
    if (this.S.sci.length === SITES.length) this.hud.award([['scan', '6/6'], 'drop', 'star'])
  }
  private road: Spot[] | null = null
  private pickSpot() {
    if (this.dead || this.mode !== 'walk' || this.frozen) return null; let best: Spot | null = null, bd = 1e9; const busy = !!(this.build || this.cable)
    const base = this.trip.on ? (this.road ??= this.spots.filter(s => s.id === 'rover' || s.id === 'flip')) : this.spots
    const extra = busy ? undefined : this.step.spots?.(this), hero = this.hero.pos
    for (let i = 0; i < base.length + (extra?.length ?? 0); i++) {
      const s = i < base.length ? base[i] : extra![i - base.length]
      if ((busy && s.id !== 'climb') || !s.ok()) continue
      const p = s.p(), d = (p.x - hero.x) ** 2 + (p.z - hero.z) ** 2
      if (d > (s.r+(this.helpOn && s.id!=='crate'?.45:0))**2) continue
      if (s.id === 'rover' && this.step === SURVEY && !this.S.flags.parked) return s
      const k = Math.sqrt(d) / s.r - (s.pri ?? 0) - (this.mainAct(s)?4:0)
      if (k < bd) { bd = k; best = s }
    }
    return best
  }
  get assistedHold() { return this.automatic || this.fum > 3 }
  private wrongCar(s: Spot) { return this.step === SURVEY && !this.cave.on && (this.S.flags.parked
    ? !['collect', 'loadSample', 'deliver'].includes(s.id) : s.id !== 'rover' && s.id !== 'flip') }
  /** 這個互動點是不是現在該做的事：是的話，動作鈕換到大拇指的位置 */
  private mainAct(s: Spot, g = this.goal()) {
    if (s.id==='hab' && this.step.id==='free' && g) return Vector3.DistanceSquared(s.p(),g)<16
    if (NAG.has(s.id) || this.wrongCar(s)) return false
    if (!g) return s.id !== 'rover'
    if ((s.pri ?? 0) > 0) return true
    const p = s.p()
    return Math.hypot(p.x - g.x, p.z - g.z) < 4
  }
  private doorWait=0
  private interact(dt: number, held: boolean, tap: boolean) {
    const h = this.hud
    // 從艙門走向收成或剛放好的插座，避免上一個按鈕的第二下又開門。
    if(this.step.id==='free'||this.step===SURVEY){
      if (this.build || h.input.steer || this.nav?.walking || this.nav?.returning) this.doorWait=0
      else this.doorWait+=dt
    }
    if (this.build && !this.pit()) { this.cur = null; h.action(this.build.ok ? null : { icon: 'build', label: '放下' }, 0, null, 2); if (tap) { this.place(); if (!this.build) this.learn('place') } return }
    if (this.mode === 'drive') { const rescue = this.step === SURVEY && needsRight(this), f = rescue || this.rover.flipped > .8, out = (this.seatT += dt) > 1 && (this.step === SURVEY ? safeExit(this) && !parkingWait(this) : this.rover.horizontalSpeed < 2.2) /* 剛坐上去那一下不算，免得連點兩下又下來 */, rp = this.rover.root.position; this.stuckT = !this.trip.on && Math.abs(rp.z - 25.5) < 3 && Math.abs(rp.x - 6) < 46 && rp.y < this.w.terrain.height(rp.x, 18) - .6 ? this.stuckT + dt : 0; if (this.stuckT > 1.5) { h.action({ icon: 'turn', label: '拉上來' }); if (tap) { this.learn('right'); this.stuckT = 0; const z = this.rover.fwd.z > 0 ? 32 : 18, g = this.rover.heading; this.rover.teleport(V3(rp.x, this.w.terrain.height(rp.x, z) + 1.1, z), g); this.snd.thud(.8) } return } const exit=out&&(this.offT||this.step.id==='free'||this.idle>1.2&&!h.input.steer&&!this.nav?.walking)
      const hop=!f&&!exit&&!this.offT && this.S.load===2 && this.rover.canHop && !(this.step===SURVEY && nearParking(this))
      const boost=!f&&!exit&&this.rover.tank>.08&&!this.offT&&this.burstTime<=0
      h.action(f ? { icon: 'turn', label: '翻正' } : exit ? { icon: 'exit', label: '下車' } : hop?{icon:'jump',label:'彈跳'}:boost?{icon:'boost',label:'噴射'}:null)
      cls(at('#ba'), 'calm',false)
      if(tap&&hop){this.spring(true);return}
      if(tap&&boost){this.burstTime=1.1;return}
       if (tap && f) { if (rescue) { this.braking = false; recoverParking(this) } else { this.learn('right'); this.rover.right() } this.snd.thud(.6) } else if (tap && exit) { this.leave(); this.learn('exit') } return }
    if (this.mode === 'mini') return   // 小遊戲自己管動作鈕；這裡清掉的話，手指按住會每一格都被放開
    if (this.mode !== 'walk') { h.action(null); return }
    cls(at('#ba'), 'calm', false)
    // 無互動點時交錯搜尋。觸碰、持續按住、已有目標時逐格判定。
    if (this.booted && !tap && !held && !this.cur && this.phase !== 2) { h.action(null); return }
    let s = this.pickSpot()
    if(s?.id==='hab' && (this.step.id==='free'||this.step===SURVEY) && !this.mainAct(s) && this.doorWait<1.2)s=null
    // 可選互動不覆蓋導航，也不能使自動帶路在艙門或每個可放燈的位置停住。
    const optional=s?.id==='hab' && this.step===SURVEY || s?.id==='beacon' && this.cave.on
    if(s && !optional && this.step.id!=='free' && !this.mainAct(s) && this.goal() && s.id!=='ledge' && s.id!=='climb')s=null
    if (s?.id !== this.cur?.id) { if (this.cur?.tick) { this.laser.setEnabled(false); this.snd.loop('laser', false); this.snd.loop('brush', false) } this.hold = this.fum = 0; this.wasOn = false; this.holdId = '' } this.cur = s; this.hero.reachT = 0
    if (!s) { h.action(null); this.holdId = ''; return } const big = this.mainAct(s) ? 1 : 0, lab = typeof s.label === 'function' ? s.label() : s.label
    if (!s.hold) { h.action({ icon: s.icon, label: lab }, 0, null, big); if (tap) { this.snd.click(); if (s.id !== 'plug') this.learn(skill(s)); s.run() } return }
    if(tap)this.holdId=s.id
    const on=this.wasOn=this.holdId===s.id, weak=this.assistedHold
    if (on) { this.hold += dt / s.hold; this.hero.reachT = 1; const p = s.p(), dx = p.x - this.hero.pos.x, dz = p.z - this.hero.pos.z; if (Math.hypot(dx, dz) > .3) this.hero.yaw += wrap(Math.atan2(dx, dz) - this.hero.yaw) * Math.min(1, dt * 6); s.tick?.(this.hold, dt) } else { if (this.hold > 0 && s.tick) { this.laser.setEnabled(false); this.snd.loop('laser', false); this.snd.loop('brush', false) } this.hold = Math.max(0, this.hold - dt * (weak ? 0 : .8)) }
    h.action({ icon: s.icon, label: lab }, Math.min(1, this.hold), null, big); if (this.hold >= 1) { this.hold = 0; this.holdId = ''; this.wasOn = false; this.hero.reachT = 0; h.input.actHeld = false; if (!weak) this.learn(skill(s)); s.run() }
  }

  // ── 車 ──
  private seatT = 0
  enter() { if (this.mode !== 'walk') return; this.offT=false;this.seatT = 0; this.footN = this.footT < 25 ? this.footN : 0; this.mode = 'drive'; const a = this.hero; a.pose = 'drive'; a.seatM = this.seat; a.ctl.setPosition(V3(0, -300, 0)); this.rover.driven = true; this.hud.mode(true); this.yaw = this.rover.heading; this.pitch = .16; this.snd.clunk(); this.idleLook = 9 }
  leave(force = false) {
    if (this.mode !== 'drive') return; const p = this.rover.root.absolutePosition, r = this.rover.root.getDirection(Vector3.Right()), T = this.w.terrain, a = this.hero; this.mode = 'walk'; this.footT = 0; this.footN++; a.pose = 'move'; this.rover.driven = false; this.rover.throttle = 0; this.hud.mode(false); this.hud.speed(null); this.hud.gesture(''); if (force) return
    const goal = this.step === SURVEY && this.S.flags.parked ? this.goal() : null
    const cost = (u: Vector3) => { const dh = Math.abs(T.height(u.x, u.z) - p.y); return goal && dh < 1.6 ? Math.hypot(u.x - goal.x, u.z - goal.z) - 20 : dh }
    const q = [-2.3, 2.3].map(k => V3(p.x + r.x * k, 0, p.z + r.z * k)).sort((u, v) => cost(u) - cost(v))[0]; q.y = T.height(q.x, q.z); a.teleport(q, this.yaw); this.snd.step(1)
  }

  // ── 面板 ──
  /** 切到背景、來電、離開頁面：停聲音、存檔、暫停；回來只開聲音。別的分頁玩得比較新就回首頁，用新的那份 */
  private interruptions?: Set<string>
  private static cancelInput(g:Game) {
    P.letGo(); g.hud.input?.cancel?.()
    g.flight?.drop(); g.rappel?.drop(); g.storm?.drop(); g.phobos?.drop()
    g.nav?.reset();g.automatic=false
    g.braking = g.wasOn = false; g.holdId = ''; g.hold = 0; g.mini?.cancelPress?.()
  }
  bg(on: boolean, source = 'app') {
    const reasons = this.interruptions ??= new Set<string>()
    if (on) reasons.add(source)
    else reasons.delete(source)
    if (this.hud.background === !!reasons.size) return
    on = !!reasons.size
    this.hud.background = on; this.hud.freezeFeedback(on || this.shell)
    this.snd.pause(on || document.hidden || this.shell); if (!on) { if (this.mode !== 'title' && newer()) this.toTitle(); return }
    if (this.mode === 'title' || this.opening) return Game.cancelInput(this)
    // 飛抵終點或電量耗盡後已停飛，背景會凍結升鏡，不要再蓋上飛行中的救援和重來。
    if (!this.paused && !this.dead && !this.hud.veil && !this.flight?.ending && !this.rappel?.ending && !this.storm?.ending && !this.phobos?.ending) { this.pause(); this.autoSheet = this.hud.veil }
    else { Game.cancelInput(this); if (!saving() || this.saveT > 0) this.snapshot(true) }
  }
  /** 外層網頁蓋上來（選單、直拿手機）：整個停住，但不跳自己的暫停頁；外層收掉就直接接著玩。玩家自己開的暫停和選單不動它 */
  /** 外層現在蓋著：連畫面都不用畫 */ shell = false; /** 是被外層停住的 */ private outer = false; /** 切到背景時自動跳出來、玩家還沒碰過的那張暫停頁，只有這張可以替玩家關掉 */ private autoSheet: HTMLElement | null = null
  private portal(on: boolean) {
    this.shell = this.hud.shell = on; this.hud.freezeFeedback(on || this.hud.background); this.snd.pause(on || document.hidden || this.hud.background); const mine = this.autoSheet; this.autoSheet = null
    if (!on) { if (this.outer) { this.outer = false; this.halt(false) } return }
    if (this.paused || this.dead) {
      Game.cancelInput(this)
      if (!mine || this.hud.veil !== mine) return
      this.hud.closeSheet()
    } else this.halt(true)
    this.outer = true; if (this.mode !== 'title') this.snapshot(true)
  }
  private halt(on: boolean) {
    this.paused = on
    if (this.flight || this.rappel || this.storm || this.phobos) this.hud.input.enabled = false
    if (on) { Game.cancelInput(this); this.snd.calm() }
  }
  pause() {
    if (this.paused || this.mode === 'title' || this.dead || this.hud.veil) return; this.halt(true); this.snapshot(true)
    P.pause(this.hud, { ...this.audio(),
      endSurvey:this.step===SURVEY && !this.committing && !this.flight && !this.rappel && !this.storm && !this.phobos ? ()=>{
        this.halt(false); setSurvey(this,false); this.begin()
      }:undefined,
      settings:()=>this.settings(()=>{this.halt(false);this.pause()}),
      map: this.mode!=='cine'&&!this.flight&&!this.rappel&&!this.storm&&!this.phobos&&!this.mini&&!this.cave.on&&!this.frozen?()=>this.openMap():undefined,
      eye:this.mode==='walk'&&!this.flight&&!this.rappel&&!this.storm&&!this.phobos?this.hud.onEye:undefined,
      helpOn:this.helpOn,left:this.leftHand,toggle:left=>{
        if(left){ this.leftHand=!this.leftHand;this.hud.input.swap(this.leftHand);this.hud.root.classList.toggle('leftHand',this.leftHand);setPref('left',this.leftHand?'1':'0') }
        else {this.helpOn=!this.helpOn;this.nav.reset();setPref('assist',this.helpOn?'1':'0')}
      },day: !!this.run, resume: () => this.halt(false), help: () => { this.halt(false); this.help() }, rescue: () => { this.halt(false); this.rescue() }, retry: () => { this.halt(false); this.retry() }, quit: () => { this.halt(false); if (this.run) this.endDay(); else this.toTitle() } })
  }
  private settings(back?:()=>void) { P.settings(this.hud, { ...this.audio(), q: this.w.qi, quality: i => { this.gov.reset(); this.w.setQuality(i); this.w.fit(this.gov.k) }, eco: this.gov.eco, setEco: v => { this.gov.setEco(v); this.w.fit(this.gov.k) } },back) }
  private audio(): P.VolO { return { vol: this.snd.vol, mus: this.snd.mus, voc: this.snd.hasVoice ? this.snd.voc : -1, click: this.hud.click, sound: (v, m, c) => { this.snd.volume(v, m, this.snd.hasVoice ? c : this.snd.voc /* 滑桿還沒出現就不要動它 */); setPref('snd', JSON.stringify([v, m, this.snd.voc])) } } }
  /** Android 返回鍵：有面板先關面板，沒有就暫停；已在標題則離開 */
  back(): boolean {
    const retryHome=document.querySelector<HTMLElement>('#rh')
    if(retryHome){retryHome.click();return true}
    const close=document.querySelector<HTMLElement>('.confirm .cx')
    if(close){close.click();return true}
    if(this.mode==='title'&&!this.hud.veil&&document.querySelector('#title .options:not([hidden])')){
      document.querySelector<HTMLElement>('#hideMenu')?.click();return true
    }
    if (this.mode === 'title') { const c = this.hud.veil?.querySelector<HTMLElement>('.cx'); c?.click(); return !!c } const v = this.hud.veil; if (v && this.paused) { const b = [...v.querySelectorAll<HTMLElement>('.go')], r = v.querySelector<HTMLElement>('#pr') ?? v.querySelector<HTMLElement>('.cx') ?? v.querySelector<HTMLElement>('#eh') ?? (b.length === 1 ? b[0] : null); r?.click() } else this.pause(); return true }
  openMap() { if (this.phobos || this.storm || this.flight || this.rappel || this.paused || this.frozen || this.mode === 'title' || this.mode === 'cine' || this.dead || this.hud.veil) return; if (this.cave.on) { this.hud.toast(ic('map', '', 'n') + ic('beacon', '', 'y')); return } this.halt(true); const p = this.hero.pos, r = this.rover.root.absolutePosition, g = this.wpt?.p ?? this.step.at?.(this); P.map(this.hud, { signal: this.canSignal ? { stage: this.S.flags.signal, open: () => this.openSignal() } : undefined, me: [p.x, p.z, this.mode === 'drive' ? this.rover.heading : this.hero.yaw], rover: this.S.rover.free ? [r.x, r.z] : null, goal: g ? [g.x, g.z] : null, goalI: this.markIcon(g), box: this.S.crate && !this.S.flags.box2 ? HOME.box2 : null, wp: !!this.wpt, learn: this.knows('map') ? null : () => this.learn('map'), go: this.run ? null : (x, z, i) => this.setWay(x, z, i), pit: this.S.step >= 29 || this.cave.on, pad: this.S.step >= 25, land: this.trip.on ? this.trip.pins() : null, sci: this.S.sci, sol: this.S.sol, hour: this.w.atmo.hour, close: () => this.halt(false) }) }
  private ambient() { const a = this.w.atmo; return this.cave.on ? -58 : outTemp(a.hour, a.storm) }
  private powerNow() { const r = this.rover, p = r.root.absolutePosition; return { temp: this.ambient(), hour: this.w.atmo.hour, storm: this.w.atmo.storm, car: chargingNow(this.S.sim, this.w.atmo.sun.y, Math.hypot(p.x, p.z) < 26, r.driven, r.battery < r.cap - .05) ? LOADS.charge : 0 } }
  openPower(cb?: () => void) { if (!this.S.flags.power || this.trip.on || this.paused || this.frozen || this.mode === 'title' || this.mode === 'cine' || this.dead || this.hud.veil) return; this.halt(true); const sn = this.snd
    power(this.hud, this.S.sim, { ...this.powerNow(), help:this.helpOn, lesson: this.step.id === 'decide' && !this.knows('power'), click: this.hud.click, sound: k => k === 'dead' ? sn.powerDown() : k === 'ok' ? sn.pick() : (sn.clunk(), k === 'on' && sn.chain(2)), done: manual => { this.halt(false); if (manual) this.learn('power'); this.S.flags.panel = (this.S.flags.panel ?? 0) + 1; cb?.() } })
  }
  get canSignal() {
    return !!this.S.flags.surveyDone && this.step.id === 'free' && !this.S.flags.signalDone &&
      !this.build && !this.cable && !this.cave.on && !this.trip.on && this.mode === 'walk' && !this.S.flags.wip && !this.S.flags.wipx && !this.loose()
  }
  openSignal() {
    if (!this.canSignal || this.dead || this.committing || this.frozen || this.hud.veil) return
    const current = this.S
    this.halt(true); this.hud.gesture(''); this.hud.hint(null)
    signalPanel(this, () => this.halt(false), done => {
      if (this.S !== current || this.committing || current.flags.signalDone) return
      const result = structuredClone(this.snapshot())
      result.sp += 3; result.flags.signalDone = 1
      delete result.flags.signal; delete result.flags.dials
      this.commitResult(result, ok => {
        if (ok) {
          current.flags = result.flags; current.sp = result.sp; current.seen = result.seen
          this.check = structuredClone(current)
        }
        done(ok)
      })
    })
  }
  openHab() {
    const S = this.S, night = this.w.atmo.hour > 17.5 || this.w.atmo.hour < 7, calm = this.w.atmo.stormTarget < .3; this.inHab = true; this.halt(true); const out = () => { this.inHab = false; this.halt(false) }, sup = !!S.flags.tower && S.step >= 25 && this.step !== SURVEY, np = nextProj(S.proj), dy = this.dayOpen && S.step !== 8 && S.step !== 9
    const signal = this.canSignal, survey = this.step === SURVEY, offer = survey || (this.step.id === 'free' && !S.flags.surveyDone && !S.flags.wip && !S.flags.wipx && !this.loose())
    P.pick(this.hud, '', [
      ...(signal ? [{ i: 'dish', demo: true, t: '星盤校準', sel: !!S.flags.signal, d: S.flags.signal ? ic('flag', '目前位置 ' + S.flags.signal + '/3') : ic('sci', '+3') }] : []),
      ...(offer ? [{ i: 'scan', demo: !survey, t: survey ? '結束巡測' : SURVEY.t, d: survey ? '' : ic('sci', '+5') }] : []),
      { i: night ? 'moon' : 'clock', t: night ? '睡覺' : '休息', off: !calm || this.step.sleep === false }, { i: 'bolt', t: '電力' },
      ...(sup ? [{ i: 'build', t: '建造', d: np ? ic(np.icon) + ic('sci', `${S.sp}/${np.sp}`, S.sp >= np.sp ? 'y' : '') : ic('check', '', 'y') }] : []),
      ...(dy ? [{ i: 'star', t: '今天', d: ic(TYPES[this.today().type].i, TYPES[this.today().type].n) }] : []),
    ], i => { out(); const id = [...(signal ? ['signal'] : []), ...(offer ? ['survey'] : []), 'sleep', 'power', ...(sup ? ['proj'] : []), ...(dy ? ['day'] : [])][i]; S.sim.suitO2 = Math.max(S.sim.suitO2, Math.min(1 + .5 * (S.sim.up.tank ?? 0), S.sim.suitO2 + S.sim.o2 / .9)); if (id === 'signal') this.openSignal(); else if (id === 'survey') { setSurvey(this, !survey); this.begin() } else if (id === 'sleep') this.sleep(night ? ((31 - this.w.atmo.hour) % 24) : 3); else if (id === 'power') this.openPower(); else if (id === 'proj') this.openProj(); else this.openDays() }, out)
  }
  /** 縮時：睡覺或等待。鏡頭固定看溫室或基地，時間飛快 */
  sleep(hours: number, cb?: () => void) {
    const gh = this.view('greenhouse'), end = this.w.atmo.hour + hours, T = this.w.terrain; this.frozen = true; this.inHab = true; this.hero.setVisible(false); this.hud.show(false); const sec = 1.15, a = gh && this.S.sim.planted ? [gh.world(.1, 1.72, -2.6), gh.world(-.15, 1.5, -1.6), gh.world(-1.1, .8, 1.2), gh.world(-1.3, .8, 1.6)] : [V3(17, T.height(17, -19) + 4, -19), V3(13, T.height(13, -20) + 5, -20), V3(0, 2.4, 0), V3(0, 2.8, 0)]
    this.rate = hours / sec; this.play([{ d: sec, p0: a[0], p1: a[1], l0: a[2], l1: a[3] }], () => { this.rate = RATE; void end; this.frozen = false; this.inHab = false; this.hero.setVisible(true); this.hud.show(true); const T2 = this.w.terrain; this.hero.teleport(V3(.2, T2.height(.2, -8), -8), Math.PI); this.yaw = Math.PI; this.S.sim.suitO2 = Math.max(this.S.sim.suitO2, .95); this.S.sim.suitPow = 1; this.S.flags.slept = (this.S.flags.slept ?? 0) + 1; cb?.() }, false)
  }
  rescue() { if(this.phobos)return this.phobos.rescue(); if(this.storm)return this.storm.rescue(); if (this.rappel) return this.rappel.rescue(); if (this.flight) return this.flight.rescue(); if (this.trip.on) return this.trip.rescue(); if (this.cave.on) { this.hero.teleport(this.cave.toWorld(3.4, 2.6, .05), 0); this.yaw = 0; return } if (this.mode === 'drive') this.leave(true); this.endCam(); const h = HOME.hero, T = this.w.terrain, r = HOME.rover; this.hero.teleport(V3(h[0], T.height(h[0], h[1]), h[1]), h[2]); const near = Math.hypot(this.rover.root.position.x, this.rover.root.position.z) < 25; if (!near && this.S.rover.free) this.rover.teleport(V3(r[0], T.height(r[0], r[1]) + 1, r[1]), r[2]); this.yaw = h[2] }
  endCam() { this.camFix = null }

  // ── 過場 ──
  play(shots: Shot[], cb: () => void, skippable = true) {
    if(skippable)shots=shots.map(s=>({...s,d:Math.min(s.d,1.15/shots.length)}))
    this.cineQ = { shots, i: 0, t: 0, cb }; this.busy = skippable ? .6 : 1e9; this.skippable = skippable; (this as any)._back = this.mode === 'drive' ? 'drive' : 'walk'; this.mode = 'cine'; this.hud.show(true); this.hud.root?.classList.add('preview'); this.hud.cinema(true, shots[0].cap ?? '', skippable, this.newb); this.hud.action(null) }
  /** 第一次看過場：手指點著快轉鈕 */
  private get newb() { return this.skippable && this.S.step === 0 && !this.run && !this.knows('skip') }
  private skippable = true
  /** 點一下就整段跳完，直接可以玩 */
  private skip() { const q = this.cineQ; if (q && this.busy <= 0 && !this.paused && !this.hud.veil) { this.kf.k_skip = 1; this.again?.add('skip'); q.t = 0; q.i = q.shots.length; this.busy = .4; this.nextShot() } }
  private nextShot() { const q = this.cineQ!; if (q.i < q.shots.length) { this.hud.cinema(true, q.shots[q.i].cap ?? '', this.skippable, this.newb); return } this.cineQ = null; this.mode = (this as any)._back; this.hud.cinema(false); this.hud.root?.classList.remove('preview'); this.hud.show(true); this.camP.set(1e6, 0, 0); q.cb() }
  startMini(m: Mini) { if (!m.btn) this.hud.action(null); document.querySelector('#hud')!.classList.add('mini'); document.querySelector('#hud')!.classList.toggle('joy', !!m.joy); this.mini = m; this.mode = 'mini'; m.start(this); this.automatic=false }
  endMini() { document.querySelector('#hud')!.classList.remove('mini'); this.mini?.end?.(); this.mini = null; this.camFix = null; this.mode = 'walk'; this.hud.gauge(null); this.hud.gesture(''); this.hero.reachT = 0 }

  // ── 每影格 ──
  private wish = new Vector3(); private lampParams = new Vector4(); private rayEnd = new Vector3()
  private forward = new Vector3(); private right = new Vector3(); private shoulder = new Vector3(); private origin = new Vector3()
  private frameGoal: Vector3 | null = null
  private soundIn = .04
  private simClock = new SimClock()
  private env: Env = { sunY: 0, direct: 0, storm: 0, outT: 0, charging: false, inHab: false, nearO2: false, exert: 0 }
  private phase = 0
  private moduleTime = 0; private dustTime = 0; private dustDue = 0
  private guideTime = 0; private extrasTime = 0
  phobos?: MoonView
  openMoon(leg?:MoonLeg,day=''){
    if(!this.S.stormRun?.best||this.run||this.committing||this.mode==='title')return
    this.storm?.dispose();this.storm=undefined
    this.phobos?.dispose()
    const log=this.S.phobos??={}
    const f=log.run=!leg&&log.run?log.run:moonStart(leg??(log.probes?2:1),day)
    this.hud.show(false);this.hud.clearSay();this.hud.gesture('')
    this.hud.input.drop();this.hud.input.enabled=false
    this.snd.calm();this.unbatch()
    this.phobos=new MoonView(this,f)
    this.snapshot(true)
  }
  finishMoon(f:MoonRun,done:(ok:boolean,bonus:number)=>void){
    if(this.S.phobos?.run!==f||this.committing||f.mode!=='end')return
    const result=structuredClone(this.snapshot()),bonus=awardMoon(result,f)
    this.halt(true)
    this.commitResult(result,ok=>{
      if(ok){
        this.S.sp=result.sp;this.S.phobos=result.phobos;this.S.seen=result.seen
        this.check=structuredClone(this.S)
      }
      this.halt(false);done(ok,bonus)
    })
  }
  storm?: StormView
  openStorm(day?:string){
    if(!this.S.rappel?.lamps || this.run || this.committing || this.mode==='title')return
    this.rappel?.dispose();this.rappel=undefined
    // 也能從洞裡或遠征存檔重玩繩降，再由結算直接來這裡。
    if(this.cave.on){this.surface();this.S.cave.in=true}
    if(this.trip.on){this.trip.leave();this.S.trip.in=true}
    this.storm?.dispose()
    const log=this.S.stormRun??={}
    const f=log.run=day===undefined&&log.run?log.run:depart(day)
    this.hud.show(false);this.hud.clearSay();this.hud.gesture('')
    this.hud.input.drop();this.hud.input.enabled=false
    this.snd.calm()
    this.unbatch()
    this.storm=new StormView(this,f,this.guide)
    this.snapshot(true)
  }
  finishStorm(f:StormRun,done:(ok:boolean,bonus:number)=>void){
    if(this.S.stormRun?.run!==f||this.committing||f.i!==stormRoute(f.day).length)return
    const result=structuredClone(this.snapshot()),bonus=awardStorm(result,f)
    this.halt(true)
    this.commitResult(result,ok=>{
      if(ok){
        this.S.sp=result.sp;this.S.stormRun=result.stormRun;this.S.seen=result.seen
        this.check=structuredClone(this.S)
      }
      this.halt(false);done(ok,bonus)
    })
  }
  rappel?: RappelView
  openRappel(leg?:Leg,day='') {
    if (!this.S.flight?.lake || this.run || this.committing || this.mode==='title') return
    const log=this.S.rappel??={}
    if(leg===2&&!log.strata || day&&!log.lamps) return
    this.flight?.dispose(); this.flight=undefined
    this.rappel?.dispose()
    const f=log.run=leg?rig(leg,day):log.run??rig(log.strata?2:1)
    this.hud.show(false); this.hud.clearSay(); this.hud.gesture('')
    this.hud.input.drop(); this.hud.input.enabled=false
    this.snd.calm()
    this.rappel=new RappelView(this,f)
    this.snapshot(true)
  }
  finishRappel(f:Descent,done:(ok:boolean,bonus:number)=>void) {
    if(this.S.rappel?.run!==f || this.committing || f.i!==pitches(f).length) return
    const result=structuredClone(this.snapshot()),bonus=awardRope(result,f)
    this.halt(true)
    this.commitResult(result,ok=>{
      if(ok){
        this.S.sp=result.sp; this.S.rappel=result.rappel; this.S.seen=result.seen
        this.check=structuredClone(this.S)
      }
      this.halt(false);done(ok,bonus)
    })
  }
  flight?: FlightView
  openFlight(leg?: Leg, day='') {
    if (!this.S.flags.signalDone || this.run || this.committing || this.mode==='title') return
    const log = this.S.flight ??= {}
    if (leg===2 && !log.pad || day && !log.lake) return
    this.flight?.dispose()
    const f = log.run = leg ? launch(leg,day) : log.run ?? launch(log.pad ? 2 : 1)
    this.hud.show(false); this.hud.clearSay(); this.hud.gesture(''); this.hud.input.drop(); this.hud.input.enabled=false
    this.snd.calm()
    this.flight = new FlightView(this,f)
    this.snapshot(true)
  }
  finishFlight(f: Flight, done: (ok:boolean,bonus:number)=>void) {
    if (this.S.flight?.run!==f || this.committing || f.i!==route(f).length) return
    const result = structuredClone(this.snapshot()), bonus = awardFlight(result,f)
    this.halt(true)
    this.commitResult(result,ok=>{
      if (ok) {
        this.S.sp=result.sp; this.S.flight=result.flight; this.S.seen=result.seen
        this.check=structuredClone(this.S)
      }
      this.halt(false); done(ok,bonus)
    })
  }
  pausedFrame(dt: number) { this.clock(Math.min(.25,dt)); this.hud.input.flush() }
  get resting() {
    return this.mode === 'title' && !this.opening || (this.mode === 'walk' && this.idle > 6 && !this.hud.input.busy &&
      !this.drivingTo && !this.nav.walking && !this.nav.returning && !this.frozen && !this.run && !this.flight && !this.w.stage && this.hero.grounded)
  }
  frame(dt: number) {
    if(this.shell || this.hud.background)return
    if (this.phobos || this.storm || this.rappel || this.flight) {
      this.clock(Math.min(.25,dt))
      if (!this.paused && !this.shell && !this.hud.background) (this.phobos??this.storm??this.rappel??this.flight)?.tick(Math.min(.05,dt))
      return
    }
    if(this.hitStop>0&&!this.paused){this.hitStop-=dt;return}
    const phase = this.phase = (this.phase + 1) & 3
    if (this.w.timing) this.w.beginUpdate()
    const { w, hud: h, hero: a, rover: r } = this, A = w.atmo; this.clock(Math.min(.25, dt)); dt = Math.min(.05, dt); if (!this.paused) h.tick(dt); this.stock(dt)
    if (w.timing) w.count('clockHud')
    if (!this.paused) { const n = this.speedup; for (let i = 0; i < n; i++) this.play1(dt, i === n - 1) } else { h.input.flush() }
    if (this.booted && this.later.length && !this.paused &&
        (this.quiet || this.sites.length<SITES.length) && ++this.laterT % 8 === 0) void this.later.shift()!()
    const outsideBase = this.trip.on || this.cave.on
    if (!outsideBase && (!this.booted || phase === 0)) for (const v of this.sites) { const c = w.cam.position, on = (v.pos.x - c.x) ** 2 + (v.pos.z - c.z) ** 2 < 12100; if (v.root.isEnabled() !== on) v.root.setEnabled(on) }   // 遠到看不清的科學點先不畫
    const target = this.mode==='cine' || this.mode==='title' || this.frozen || this.dead ||
      this.mini?.presenting || this.run?.over || this.committing || h.veil
      ? null : this.paused ? this.goal() : this.frameGoal
    if (!this.paused) { this.guideTime += dt; this.extrasTime += dt }
    const updateGuide = !(phase & 1) || !this.booted || this.paused
    if (updateGuide || (!target && this.hadMarker)) {
      this.trail(this.guideTime, target); this.guideTime = 0
      if (w.timing) w.count('trail')
    }
    if (!updateGuide) {
      if (!outsideBase) this.extras.update(this.extrasTime, Math.max(A.k[3], A.k[0]))
      this.extrasTime = 0
      if (w.timing) w.count('extras')
    }
    if (!outsideBase) {
      this.rebatch(); if (phase === 1 || !this.booted) this.pad.update(this.t, Math.max(A.k[3], A.k[0])); if (this.lander && !this.lander.body) this.lander.update(0, w.cam.position)
      if (phase === 3 || !this.booted) for (const v of this.views.values()) v.near((v.m.x - w.cam.position.x) ** 2 + (v.m.z - w.cam.position.z) ** 2)
    }
    if (w.timing) w.count('base')
    A.nightTrail = this.trip.on && !this.run && !this.mini && !this.cineQ ?
      this.step.id === 'follow' ? 1 : this.step.id === 'brush' ? 2 : 0 : 0
    this.camera(dt)
    if (w.timing) w.count('camera')
    w.env(this.paused ? 0 : dt, this.mode === 'cine' || this.mode === 'title' ? this.camL : a.pos)
    if (w.timing) w.count('lightsTerrainRocks')
    if (!this.paused) { this.dustTime += dt; this.dustDue -= dt }
    if (!this.booted || this.dustDue <= .0001) {
      const dl = this.mode === 'drive' ? this.rover.lampL : a.lamp, L = (this.mode === 'drive' ? this.rover.lights : a.lampOn) ? this.lampParams.set(dl.pos.x, dl.pos.y, dl.pos.z, this.mode === 'drive' ? 24 : 14) : null
      if (A.nightTrail && L && dl.dir && Math.random() < this.dustTime*16) {
        const d=1+Math.random()*8, side=(Math.random()-.5)*d*.31
        w.dust.puff(L.x+dl.dir.x*d+side*dl.dir.z,L.y+dl.dir.y*d+Math.random()*.6,
          L.z+dl.dir.z*d-side*dl.dir.x,.73,.12,.14,
          {s:.65+d*.24,gs:.52,a:.102,life:1.16,g:.06,drag:.38})
      }
      w.dust.update(this.dustTime, w.cam.position, A.storm, L, dl.dir)
      this.dustTime = 0; this.dustDue = this.booted ? Math.max(0, this.dustDue + 1/30) : 0
    }
    const yard = !outsideBase && !this.run && this.mode !== 'title' &&
      (this.step.id === 'fuel' ? 2 : this.step.id === 'free' && this.S.proj.includes('avenue') ? 1 : 0)
    w.tracks.update(w.cam.position, !this.booted, yard || 0)
    if (w.timing) w.count('dustTracks')
    this.ui(dt, target)
    if (w.timing) w.count('hudMarker')
    w.solidNear(a.pos, r.root.absolutePosition)
    if (w.timing) w.count('colliders')
  }
  /** 每次停下來最多代做一次，換目標或開小遊戲不會再取得一次。 */
  takeHelp(_key:string,elapsed:number) {
    const I=this.hud.input
    if(!this.helpOn || I.touching || I.rescued || I.act || elapsed<20)return false
    I.rescued=true
    this.hud.assisting()
    return true
  }
  private navigate(dt:number){
    const I=this.hud.input,n=this.nav,g=this.goal(),drive=this.mode==='drive'
    this.drivingTo=false
    if(!g||this.frozen||this.paused||this.dead||this.mini)return
    const p=drive?this.rover.root.absolutePosition:this.hero.pos
    const dx=g.x-p.x,dz=g.z-p.z,d=Math.hypot(dx,dz)
    const a=Math.atan2(dx,dz)-this.yaw, dot=Math.sin(a)*I.mx+Math.cos(a)*I.my
    const ready=this.ready()
    const key=drive?(this.offT?'exit':'right'):this.build?'place':this.cur?skill(this.cur):'walk'
    const returning=n.returning, rescue=n.update(dt,d,dot,I.touches,this.helpOn&&!I.rescued && this.step.id!=='look',
      I.touching||I.act||I.jump, this.knows(key))
    if(!returning&&n.returning)this.hud.assisting()
    if((I.act||I.touching)&&!this.holdId)this.automatic=false
    if(ready){
      n.walking=false
      if(dot>=-.1||n.returning)I.mx=I.my=0
      if(rescue&&!I.act&&!this.holdId&&this.step.id!=='free'&&(this.knows(key)||I.touches>0)){
        I.rescued=this.automatic=true;I.act=true;n.reset();this.hud.assisting()
      }
      return
    }
    if(this.holdId)return
    const auto=n.walking||n.returning
    const w=this.way(g)[1], yaw=Math.atan2(w[0]-p.x,w[1]-p.z)-this.yaw
    const lost=this.helpOn && dot<-.15 && n.idle>=3 && I.steer && !I.lx && !I.ly
    if(lost || !I.touching && (this.focusTime>0 || n.show || auto || this.idleLook>1 && !I.steer)){
      this.yaw=wrap(this.yaw+clamp(wrap(a)*3,-2.8,2.8)*dt)
      this.pitch+=(.17-this.pitch)*Math.min(1,dt*3)
    }
    if(auto || this.helpOn && dot>.1){
      const u=steer(I.mx,I.my,Math.sin(yaw),Math.cos(yaw),auto||dot>.45,this.helpOn)
      const speed=auto ? (n.returning&&!rescue ? .72 : 1) : dot>.45 ? Math.min(1,Math.hypot(I.mx,I.my)) : 1
      I.mx=u.x*speed;I.my=u.y*speed;this.drivingTo=auto
      I.run=Math.hypot(I.mx,I.my)>.55
      if(auto&&!drive&&this.cave.on && this.hero.grounded){
        const t=this.cave.uOf(p),sign=Math.sign(this.cave.uOf(g)-t)
        if(!I.jump&&this.cave.inGap(t+sign*2.5)){I.jump=true;this.automaticJump=true}
      }
    }
    if(drive && (this.helpOn||auto)){
      const r=this.rover, near=this.step===SURVEY?nearParking(this)&&d<9:this.step.id==='radar'?d<6:
        this.step.id==='sunset'&&(this.S.flags.wb??0)<0?d<10:this.step.id==='hitch'?d<4:['camp','follow'].includes(this.step.id)?d<9:!!this.step.foot&&d<7
      if(near && dot>=-.1){I.mx=I.my=0;r.ease(dt,6)}
      if(r.flipped>1.2&&this.takeHelp('right',r.flipped))r.right()
    }
  }
  private driveInput(inp: { brake: boolean; jet: boolean }, dt=1/60) {
    const r = this.rover, I = this.hud.input
    if(this.burstTime>0&&!I.steer&&!this.offT){I.mx=Math.sin(r.heading-this.yaw);I.my=Math.cos(r.heading-this.yaw)}
    const power=Math.min(1,Math.hypot(I.mx,I.my))
    const angle=wrap(this.yaw+Math.atan2(I.mx,I.my)-(r.heading??this.yaw))
    const stopped=power<.05||inp.brake||this.offT
    r.driven=true
    r.steer=stopped?0:clamp(angle*1.65,-1,1)
    r.throttle=stopped?0:power*clamp(1-Math.abs(angle)*.55,.25,1)
    r.brake=stopped?1:0
    if(stopped)r.ease?.(dt,10)
    this.hero.steerIn=r.steer
    r.jet=!stopped && (inp.jet||this.burstTime>0) && r.up.y>.3
  }
  private spring(jump=this.hud.input.jump) {
    if (jump && this.S.load === 2 && !(this.step === SURVEY && nearParking(this)) && this.rover.hop()) {
      this.learn('spring'); this.snd.chain(2); this.jolt(.2)
    }
  }
  private play1(dt: number, last: boolean) {
    const { w, hud: h, hero: a, rover: r, S } = this, A = w.atmo, I = h.input; this.t += dt; if(this.mode!=='title')this.saveT += dt; this.stepT += dt; this.busy -= dt
    const inp = I.read(); let live = this.mode !== 'title' && !this.dead
    // 時間與天色
    const dH = dt * this.rate * (this.mode === 'title' ? .12 : 1); A.hour += dH; if (A.hour >= 24) { A.hour -= 24; if(this.mode!=='title')S.sol++ }
    const rp = r.root.absolutePosition, rNear = !this.trip.on && rp.x * rp.x + rp.z * rp.z < 676, charging = !!S.flags.power && chargingNow(S.sim, A.sun.y, rNear, r.driven, r.battery < r.cap - .05)
    if (live && !(this.pend && this.step.id === 'calm')) {
      const s = S.sim, e = this.env
      this.simClock.add(dt, dH, dt * (this.step.gentle ?? 1) * (this.frozen || this.mode === 'cine' || this.mode === 'mini' ? .25 : 1))
      if (this.simClock.ready) {
        const near = (p: Vector3, d: number) => (p.x - a.pos.x) ** 2 + (p.z - a.pos.z) ** 2 < d * d
        const oxy = this.view('oxy'), home = !this.cave.on && !this.trip.on && (near(HOME.door, 5) || a.pos.x ** 2 + a.pos.z ** 2 < 30.25)
        e.sunY = A.sun.y; e.direct = A.direct; e.storm = A.storm; e.outT = this.ambient()
        e.charging = charging; e.inHab = this.inHab; e.exert = a.exert
        e.nearO2 = !!oxy?.m.ok && !!oxy.m.linked && (home || near(oxy.root.position, 4.2)) || (this.cave.on && near(this.cave.tank, 4.5)) || (this.trip.on && (this.mode === 'drive' || this.trip.near(a.pos)))
        while (this.simClock.take()) {
          let left = this.simClock.hours
          while (left > 1e-7) { const q = Math.min(.1, left); this.simRes.net = stepSim(s, e, q).net / q; left -= q }
          stepSuit(s, e, this.simClock.suit)
        }
      }
      this.power = !!S.flags.power && !s.dead.length && !this.blackout
      if (S.step < 6) s.suitO2 = Math.max(.07, s.suitO2)
      if (this.step.m === 2 || this.step.id === 'battery') s.battery = Math.max(s.battery, .3)   // 出遠門、還沒裝電池櫃時不讓基地先停電
      if (this.trip.on) { s.battery = Math.max(s.battery, 3); r.battery = Math.max(r.battery, 2.2) }   // 拖車上有自己的電池
      if (this.run && this.run.d.type !== 'repair') s.battery = Math.max(s.battery, 3)   // 出任務時基地由阿塔顧著，不會停電打斷
      if (S.flags.power && s.dead.length && !this.blackout) { this.blackout = 18; this.snd.powerDown(); h.say('阿塔', '停電了！') } if (this.blackout) { this.blackout = Math.max(0, this.blackout - dt); if (!this.blackout) { s.battery = Math.max(s.battery, 1.6); s.on.green = s.on.charge = s.on.oxy = false; this.snd.powerUp() } }
      if(this.helpOn && s.health<.2){s.health=.4;s.suitO2=Math.max(.35,s.suitO2);s.suitPow=Math.max(.4,s.suitPow);s.suitT=36;h.assisting()}
      if (s.health <= 0 && this.mode !== 'cine') { this.die(s.suitO2 <= 0 ? '氧氣用完了' : '太冷了'); live = false } if (S.flags.power) S.score.min = Math.min(S.score.min, s.battery)
      if (s.suitO2 < .2 && this.t - this.lowSaid > 45 && this.mode !== 'cine') { this.lowSaid = this.t; this.snd.beep(2); h.toast(ic('o2', Math.round(s.suitO2 * 100) + '%', 'n')) }
    }
    if (w.timing) w.count('lifeInput')
    // 操作
    const sens = .0042 * (I.touch ? 1.25 : 1); if (this.mode !== 'mini' && live) { if (I.lx || I.ly) this.idleLook = 0; else this.idleLook += dt; this.yaw = wrap(this.yaw + I.lx * sens); this.pitch = clamp(this.pitch + I.ly * sens * .8, -.75, 1.05); this.dist = clamp(this.dist + I.zoom * .5, 2.4, 9) }
    this.burstTime=Math.max(0,this.burstTime-dt)
    if(live&&(this.mode==='walk'||this.mode==='drive')){
      this.navigate(dt)
      if(this.drivingTo)inp.run=true
    }
    const wish = this.wish.setAll(0); if (this.mode === 'walk' && !this.frozen && live) { const c = Math.cos(this.yaw), s = Math.sin(this.yaw); wish.set(I.mx * c + I.my * s, 0, -I.mx * s + I.my * c); const m = wish.length(); if (m > .01) { const g=this.frameGoal
      if(g&&this.helpOn&&!I.touching&&!this.ready())this.unjam(wish,g,dt)
      if(this.helpOn&&!I.touching)this.leash(wish,dt)
      this.gale.walk(wish) } } /* 不用推到底也走得快 */  const jets = S.sim.up.jets ? 1 : 0; if (a.grounded) a.jets = jets * 1.1
    this.hoverTime=Math.max(0,this.hoverTime-dt)
    if(this.mode==='walk'&&jets&&I.jump&&!a.grounded)this.hoverTime=.85
    if (this.hold > 0 && (this.wasOn || this.fum < 4)) wish.scaleInPlace(.0); a.lookYaw = this.yaw; a.lookPitch = this.pitch; const jump = this.mode === 'walk' && live && !this.frozen && (I.jump || (jets > 0 && this.hoverTime>0 && !a.grounded)); a.move(dt, wish, inp.run, jump, 1)
    if (w.timing) w.count('move')
    if (this.mode === 'drive' && live) { this.driveInput(inp,dt)
      if (r.jet && r.jetK > .5) this.jolt(.05 + .10 * r.jetK); if (r.drift > this.driftT) this.driftT = r.drift; else if (this.driftT > 0 && r.drift <= 0) { if (this.driftT > .9) { this.hud.toast(ic('turn', this.driftT.toFixed(1), 'y')); this.snd.chain(3) } this.driftT = 0 }
    } else if (this.valet) this.park(dt); else if (!live || !this.chase(dt)) { r.driven = false; r.jet = false }
    this.snd.loop('jet2', r.jetK > .06 && this.mode === 'drive', r.jetK * .8, 1)
    r.update(dt, live ? dH : 0, A.sun, A.direct, A.k[3], charging && S.sim.on.charge && this.power ? 1.4 : 0); if (r.impact > .35 && last) { this.snd.thud(Math.min(1, r.impact)); this.shake = Math.max(this.shake, r.impact * .8); r.impact *= .3 }
    if (this.mode === 'drive' && live) { this.spring(); if (r.air >= 6) this.airT += dt; else { if (this.airT > .9 && r.up.y > .5) { this.hud.toast(ic('jump', this.airT.toFixed(1), 'y')); r.gain(.10 + .16 * this.airT); this.snd.land(3.2); this.jolt(.7); for (let i = 0; i < 26; i++) { const q = i / 26 * TAU, p = r.root.absolutePosition; w.dust.puff(p.x + Math.cos(q) * 1.2, w.terrain.surface(p.x, p.z) + .1, p.z + Math.sin(q) * 1.6, Math.cos(q) * 3, .6 + Math.random(), Math.sin(q) * 3, { s: .5, gs: 1.6, a: .26, life: 1.6 }) } } this.airT = 0 } }
    if (w.timing) w.count('rover')
    this.pitGuard(); const CV = this.cave; if (CV.on) CV.update(dt, a.pos, a.grounded, A.k[1] * (1 - A.k[0]), (p, first) => { if (first) { this.snd.crack(.5); w.dust.step(p, .8) } else { this.snd.crack(1); this.jolt(.35); for (let i = 0; i < 14; i++) w.dust.puff(p.x + (Math.random() - .5) * 2.4, p.y, p.z + (Math.random() - .5) * 2.4, (Math.random() - .5) * 1.5, .4 + Math.random(), (Math.random() - .5) * 1.5, { s: .3, gs: .9, a: .26, life: 1.5, g: 1.6 }) } })
    this.trip.update(dt, live); if (this.mate.here && !CV.on && !this.trip.on) this.mate.think(dt, a.pos, () => (this.S.flags.mate ?? 0) >= 3 ? this.job() : null)
    if (w.timing) w.count('caveTripCrew')
    this.fill.on = CV.on || (this.dim && this.mode !== 'title'); this.fill.power = CV.on ? .55 : w.land ? .44 : .25; if (this.fill.on) this.fill.pos.copyFrom(a.pos).addInPlaceFromFloats(-Math.sin(this.yaw) * 1.6, 2.4, -Math.cos(this.yaw) * 1.6); a.lampK = CV.on ? 2.1 : 1   /* 天黑時背後補一點光，人不會只剩黑影 */
    GL.frost = this.run ? this.run.frost : smooth(4, 6.4, A.hour) * (1 - smooth(8, 9.8, A.hour)) * .6 * (1 - A.storm); r.ice = GL.frost > .8 ? .74 : 1
    a.animate(dt)
    if (w.timing) w.count('pose')
    if (!this.gone) { this.crate.update(dt); this.crate2.update(dt) } if (live) this.boxes(); if (this.build) this.ghost(dt); if (this.cable) this.cableTick(dt)
    if (live && !this.dead) { const m=this.mini; this.interact(dt, inp.actHeld, I.act); if(m===this.mini)m?.update(this, dt, inp.actHeld) }
    if (this.cineQ) { const q = this.cineQ; q.t += dt; if (q.t >= q.shots[q.i].d) { q.t = 0; q.i++; this.nextShot() } }
    // 定期快照只供下次啟動，死亡仍回原本的安全檢查點。
    if (this.saveT >= 9 && live && !this.run && !this.frozen && !this.pend && !this.committing &&
        (this.mode === 'walk' || this.mode === 'drive') && !saving()) this.snapshot(true)
    if (this.pend && !this.cineQ && !this.frozen && live) this.begin(); else if (live && !this.pend && this.mode !== 'cine' && !this.frozen) { this.step.tick?.(this, dt); if (this.step.done(this)) this.goto(S.step + 1) }
    if (w.timing) w.count('interactStory')
    const goal = this.frameGoal = this.goal(); if (live) this.coach(dt, goal)
    if (w.timing) w.count('coach')
    this.friend(dt, live, goal); this.gale.update(dt, live)
    this.wonder.update(dt, live && !this.trip.on && (this.mode === 'walk' || this.mode === 'drive') && !this.frozen && !this.build && !h.popping && I.busy)
    if (w.timing) w.count('ataWeather')
    // 基地外觀
    if (!this.gone && ((this.moduleTime += dt) >= 1/30 - .0001 || !this.booted)) {
      const sy = Math.atan2(A.sun.x, A.sun.z), night = Math.max(A.k[3], A.k[0])
      for (const v of this.views.values()) { const k = v.m.kind, sys = k === 'oxy' ? 'oxy' : k === 'greenhouse' ? 'green' : k === 'tower' ? 'tower' : null, lit = this.power && v.m.linked && v.m.ok && (!sys || S.sim.on[sys]) || (k === 'greenhouse' && !v.m.linked); v.update(this.moduleTime, this.t, S.sim, lit, night, sy, this.mode === 'walk' ? a.pos : null) }
      this.moduleTime = 0
    }
    // 天黑或沙塵很濃時自動開燈，玩家仍可自己關
    if (this.cave.on) r.lights = false; else { const dim = A.sun.y < .17 || A.storm > .55; if (dim !== this.dim) { this.dim = dim; a.lampOn = dim; r.lights = dim } }
    // 晴朗的夜裡偶爾有流星
    if (A.k[3] > .6 && A.storm < .2 && !this.cave.on && !this.run && live) { this.skyT -= dt; if (this.skyT < 0) { this.skyT = 7 + Math.random() * 26; const g = this.yaw + (Math.random() - .5) * 2, d = 240 + Math.random() * 200; this.sky.drop(a.pos.x + Math.sin(g) * d, a.pos.z + Math.cos(g) * d, 0, 2.6) } if (this.sky.rocks.length) this.sky.update(dt) } else if (this.sky.rocks.length) this.sky.hide()
    // 塵捲風
    this.devT -= dt; if (this.devT < 0 && live) { this.devT = 38 + Math.random() * 40; if (A.sun.y > .3 && A.storm < .15 && !this.cave.on) { const g = Math.random() * TAU, d = 90 + Math.random() * 130; this.devil(a.pos.x + Math.cos(g) * d, a.pos.z + Math.sin(g) * d) } } for (let i = w.dust.devils.length - 1; i >= 0; i--) { const d = w.dust.devils[i]; if (d.life > d.ttl) { w.dust.devils.splice(i, 1); continue } for (const v of this.views.values()) if (this.run?.d.type !== 'repair' && this.step.id !== 'calm' && v.m.kind === 'solar' && Math.hypot(v.m.x - d.x, v.m.z - d.z) < d.r + 7) v.m.dust = Math.max(.02, v.m.dust - dt * .25) }
    if (w.timing) w.count('modulesEvents')
    // 聲音
    if ((this.soundIn -= dt) <= 0) { const elapsed = .04 - this.soundIn; this.soundIn = .04; this.snd.update({ exert: a.exert, o2: S.sim.suitO2, storm: A.storm, speed: this.mode === 'drive' ? r.speed : 0, power: Math.abs(r.throttle), air: r.air, driving: this.mode === 'drive', helmet: this.fp, inside: this.inHab || this.cave.on, quiet: this.mode === 'title' || this.mode === 'cine' }); this.snd.alarm(elapsed, live && (S.sim.suitO2 < .1 || this.blackout > 0)); this.music() }
    I.flush()
    if (w.timing) w.count('soundFlush')
  }
  power = false; private dim = false
  /** 掉進天窗坑：有繩索就順勢下去，沒有就拉回坑邊；車子一律用絞盤拉上來 */
  private pitGuard() {
    if (this.cave.on || this.frozen || this.trip.on) return; const y = this.w.terrain.pitY, a = this.hero.pos, r = this.rover.root.absolutePosition; if (Math.hypot(r.x - PIT[0], r.z - PIT[1]) < 11 && r.y < y - 3) { const x = PIT[0] + 19, z = PIT[1] - 9; this.rover.teleport(V3(x, this.w.terrain.surface(x, z) + 1.1, z), 2.2); this.snd.thud(1); this.hud.toast(ic('rope') + ic('turn', '', 'y')) }
    if (this.mode === 'walk' && Math.hypot(a.x - PIT[0], a.z - PIT[1]) < 9.6 && a.y < y - 5) { if (this.S.flags.rope && !this.run) this.fade(() => this.dive(this.cave.toWorld(3.4, 2.6), 0)); else { const q = V3(PIT[0] + 14.5, 0, PIT[1] + 2); q.y = this.w.terrain.surface(q.x, q.z); this.hero.teleport(q, 1.57); this.hud.toast(ic('rope', '?', 'n')) } }
  }
  /** 特別的段落先放這一首，放到什麼時候 */
  tuneK = ''; tuneT = 0
  private music() { const A = this.w.atmo, home = Math.hypot(this.hero.pos.x, this.hero.pos.z) < 40; this.snd.play(this.t < this.tuneT && this.mode !== 'title' ? this.tuneK : this.cave.on ? 'cave' : this.trip.on ? this.trip.tune() : this.mini instanceof LandMini ? 'land' : this.run && !home && this.mode !== 'title' ? 'rally' : A.stormTarget > .3 ? 'storm' : this.mode === 'title' ? 'explore' : home && this.S.flags.power ? (this.S.flags.mate ?? 0) >= 2 && (this.S.flags.mate === 2 || this.S.sol % 3) ? 'home' : 'base' : 'explore') }
  devil(x: number, z: number, vx?: number, vz?: number) { const a = Math.random() * TAU, v = 3 + Math.random() * 3; this.w.dust.devils.push(new Devil(x, z, 55 + Math.random() * 70, 2.6 + Math.random() * 2.4, vx ?? Math.cos(a) * v, vz ?? Math.sin(a) * v, vx === undefined ? 60 : 34)) }
  /** 第一箱到位再點，之後的獎勵箱靠近就開 */
  private boxes(take=false) {
    if (this.mode !== 'walk' || this.cave.on || this.trip.on || this.run || (this.S.crate && this.S.flags.box2)) return; const S = this.S, h = this.hero.pos, open = (c: Crate) => { c.openT = 1; this.snd.hiss(.6); this.snd.clunk(); this.snd.chain(5); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; this.w.dust.puff(c.x + Math.cos(a) * .9, this.w.terrain.height(c.x, c.z) + .2, c.z + Math.sin(a) * .9, Math.cos(a) * 1.4, .5, Math.sin(a) * 1.4, { s: .3, gs: .9, a: .2, life: 1.2 }) } }, by = (c: Crate) => c.on && Math.hypot(c.x - h.x, c.z - h.z) < 4.4
    if (take && !S.crate && S.step < 2 && by(this.crate)) { S.crate = true; S.flags.near = 1; open(this.crate); this.hud.award(['box', 'sun']) } else if (S.crate && !S.flags.box2 && by(this.crate2)) { S.flags.box2 = 1; S.sp += 3; this.snapshot(true); open(this.crate2); this.hud.award(['box', ['sci', '+3']]) }
  }
  private ghost(dt: number) {
    const b = this.build!, I = INFO[b.kind], T = this.w.terrain, m = b.view.m, h = this.hero.pos; b.t -= dt
    // 第一塊板一旦找到可放的空地就固定，轉鏡頭時光圈、圖釘和落點不再分離。
    const pinned=this.step.id==='solar' && b.x<1e8 && !b.ok && Math.hypot(m.x-h.x,m.z-h.z)<10
    if (b.t <= 0 && !pinned) { b.t = .1; b.ok = ''; for (const [a, e] of SNAP) { const d = I.r + 2.8 + e, x = h.x + Math.sin(this.yaw + a) * d, z = h.z + Math.cos(this.yaw + a) * d, no = this.siteCheck(b.kind, x, z); if (!no || !(a || e)) { m.x = x; m.z = z } if (!no) { b.ok = ''; break } b.ok ||= no } }
    if (b.x > 1e8) { b.x = m.x; b.z = m.z } const k = Math.min(1, dt * 14); b.x += (m.x - b.x) * k; b.z += (m.z - b.z) * k; m.yaw = b.kind === 'solar' ? 0 : b.kind === 'greenhouse' ? Math.atan2(b.x, b.z) : this.yaw; b.view.place(b.x, b.z, m.yaw); b.view.preview(Math.max(this.w.atmo.k[3], this.w.atmo.k[0], this.dim ? .75 : 0)); b.ring.position.set(b.x, T.height(b.x, b.z) + .16, b.z); b.ring.material = b.ok ? this.noM : this.okM
  }
  /** 後面掛著拖車：鏡頭要拉遠抬高，才看得到整個車隊和前面的路 */
  get towing() { return this.S.trip.hook && !!this.trip.van?.on }
  private camera(dt: number) {
    const { cam, terrain: T, atmo } = this.w, a = this.hero; this.shake *= Math.exp(-dt * 5); const sx = Math.sin(this.t * 47) * this.shake * .05, sy = Math.sin(this.t * 61) * this.shake * .06, gust = atmo.storm * .012, look = this.camL; let fov = .82; if (this.mode === 'title' || this.cineQ || this.camFix || this.fp) GL.cut[3] = 0
    if (this.mode === 'title' && this.peek) { cam.position.copyFrom(this.peek[0]); look.copyFrom(this.peek[1]); this.aim(look); cam.fov = .8; a.setVisible(true); return }
    if (this.mode === 'title' && this.tview) { const v = this.tview, k = Math.sin(this.t * .16) * .9; cam.position.copyFrom(v.p).addInPlace(v.r.scale(k)); cam.position.y = Math.max(cam.position.y, T.height(cam.position.x, cam.position.z) + 1.2) + Math.sin(this.t * .11) * .12; look.copyFrom(v.l); this.aim(look); cam.fov = .74; a.setVisible(true); return }
    if (this.mode === 'title') { const t = this.t * .035, R = 1; const p = V3(6.9 + Math.sin(t) * R, 0, -14.6 + Math.cos(t * .8) * .8); p.y = T.height(p.x, p.z) + 1.35 + Math.sin(t * .6) * .15; cam.position.copyFrom(p); look.set(-2.5, 2.05, -7.2); this.aim(look); cam.fov = .74; a.setVisible(true); return }
    if (this.cineQ) { const q = this.cineQ, s = q.shots[q.i], u = clamp(q.t / s.d, 0, 1), e = u * u * (3 - 2 * u); Vector3.LerpToRef(s.p0, s.p1, e, cam.position); Vector3.LerpToRef(s.l0, s.l1, e, look); cam.position.y = Math.max(cam.position.y, T.height(cam.position.x, cam.position.z) + .35); this.aim(look); cam.fov = s.fov ?? .72; a.setVisible(!this.inHab); return }
    if (this.camFix) { const c = this.camFix, k = Math.min(1, dt * (c.k ?? 4.5)); if (this.camP.x > 1e5) this.camP.copyFrom(cam.position); Vector3.LerpToRef(cam.position, c.p, k, cam.position); Vector3.LerpToRef(look, c.l, k, look); this.aim(look); cam.fov += ((c.fov ?? .7) - cam.fov) * k; a.setVisible(!c.solo && Vector3.Distance(cam.position, a.pos) > 1.6); return }
    let pt = this.pitch + (this.fp ? 0 : this.lift); const f = this.forward.set(Math.sin(this.yaw) * Math.cos(pt), -Math.sin(pt), Math.cos(this.yaw) * Math.cos(pt)), rt = this.right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw)), drive = this.mode === 'drive'
    if (drive && !this.hud.input.steer && !this.frameGoal && this.idleLook > 1.1) { const g = this.rover.heading, k = clamp(Math.abs(this.rover.speed) / 4, 0, 1); this.yaw = wrap(this.yaw + wrap(g + (this.rover.speed < -1 ? 0 : 0) - this.yaw) * Math.min(1, dt * 2.6 * k)); this.pitch += ((this.towing ? this.trip.guide?.on ? .24 : .40 : .15) - this.pitch) * dt * k }
    // 玩家在暫停頁選的頭盔視角
    if (this.fp && this.tight >= 0) { this.roomT = this.mode === 'walk' && this.reach(a.pos.add(V3(rt.x * .42, 1.62, rt.z * .42)), this.yaw, this.pitch, 2.8, this.cave.on ? 3 : 8) < 2.4 ? 0 : this.roomT + dt; if (this.roomT > .4) { this.fp = false; this.tight = 0; this.camP.set(1e6, 0, 0); this.zoomD = .9; this.lift = 0; pt = this.pitch } }
    if (this.fp) { const hd = a.n.head; hd.computeWorldMatrix(true); const p = hd.absolutePosition; cam.position.set(p.x + f.x * .06, p.y + .15, p.z + f.z * .06); if (!this.camP || this.camP.x > 1e5) this.camP.copyFrom(cam.position); look.copyFrom(cam.position).addInPlace(f.scaleInPlace(10)); cam.rotation.set(this.pitch + sy, this.yaw + sx, 0); cam.fov += (.95 - cam.fov) * Math.min(1, dt * 6); a.setVisible(false); return }
    a.setVisible(true); const base = this.shoulder.copyFrom(drive ? this.rover.root.absolutePosition : a.pos).addInPlaceFromFloats(0, drive ? 1.75 : 1.62, 0); if (this.camP.x > 1e5) { this.camP.set(0, 0, 0); this.tgt.copyFrom(base) } const lag = Math.min(1, dt * (drive ? 12 : 14)); this.tgt.x += (base.x - this.tgt.x) * Math.min(1, dt * 22); this.tgt.z += (base.z - this.tgt.z) * Math.min(1, dt * 22); this.tgt.y += (base.y - this.tgt.y) * lag
    if (atmo.nightTrail) fov += .105
    const D = drive ? (this.towing ? 10 : 7) + Math.min(2.4, Math.abs(this.rover.speed) * .18) : this.build ? 8.6 : Math.min(this.dist+(atmo.nightTrail?.85:0),7), o = this.origin.copyFrom(this.tgt).addInPlace(rt.scaleInPlace(drive ? 0 : .42)), mask = this.cave.on ? 3 : 8, need = drive ? 4.6 : Math.min(D, 2.7)
    // 背後被坡或大石頭擋住時，先把鏡頭抬高，再不行就慢慢轉到旁邊；不會一路貼到後腦
    let d = this.reach(o, this.yaw, pt, D, mask), up = 0; if ((pt === this.pitch ? d : this.reach(o, this.yaw, this.pitch, D, mask)) < need) { let bd = 0, bs = 0; for (const [s, l] of drive ? DRIVE_CAMS : CAMS) { const r = this.reach(o, this.yaw + s, Math.min(1.15, this.pitch + l), D, mask); if (r > bd + .25) { bd = r; up = l; bs = s } if (r >= need) break } if (bs && d < 2.1 && this.idleLook > .5) this.yaw = wrap(this.yaw + clamp(bs, -1, 1) * dt * 2.2) }
    this.lift += (Math.min(up, 1.15 - this.pitch) - this.lift) * Math.min(1, dt * (up > this.lift ? 7 : 2.5)); if (this.lift < .00001) this.lift = 0; if (!drive) d = Math.max(d, .5); this.tight = this.mode === 'walk' && !this.build && d < 1.05 ? this.tight + dt : 0; if(this.tight>.35 && !this.cave.on)this.lift=Math.min(1.15-this.pitch,this.lift+dt*2)
    this.zoomD = d < this.zoomD ? d : this.zoomD + (d - this.zoomD) * Math.min(1, dt * 3); cam.position.copyFrom(o).subtractInPlace(this.rayEnd.copyFrom(f).scaleInPlace(this.zoomD)); cam.position.y = Math.max(cam.position.y, T.height(cam.position.x, cam.position.z) + .26);  fov += drive ? Math.min(.17, Math.abs(this.rover.speed) * .012) + this.rover.jetK * .11 : a.vel.length() > 3 ? .05 : 0; this.fovT += (fov - this.fovT) * Math.min(1, dt * 3); cam.fov = this.fovT
    this.ghostly(dt, o, f, drive ? 1 : 3); look.copyFrom(cam.position).addInPlace(f.scaleInPlace(10)); cam.rotation.set(pt - (atmo.nightTrail ? .065 : 0) + sy + Math.sin(this.t * 3.1) * gust, this.yaw + sx + Math.sin(this.t * 2.3) * gust, Math.sin(this.t * 1.7) * gust * .8)
    if(!drive&&this.zoomD<1.75){
      cam.position.y+=1.75-this.zoomD
      this.aim(look.copyFrom(a.pos).addInPlaceFromFloats(0,1,0))
    }
    if(this.focusTime>0 && this.frameGoal && !this.paused && !this.build){
      const g=this.frameGoal,k=Math.min(1,this.focusTime/2)**2
      this.focusTime=Math.max(0,this.focusTime-dt)
      if(this.hud.input.touching||this.hud.input.steer||this.nav.walking){this.focusTime=0;return}
      const theta=Math.atan2(g.x-base.x,g.z-base.z)
      const x=g.x-Math.sin(theta)*5,z=g.z-Math.cos(theta)*5
      cam.position.x+=(x-cam.position.x)*k;cam.position.z+=(z-cam.position.z)*k
      cam.position.y+=(Math.max(g.y+2.6,T.height(x,z)+1.5)-cam.position.y)*k
      look.set(g.x,g.y+1,g.z)
      cam.rotation.y+=wrap(theta-cam.rotation.y)*k
      cam.rotation.x+=(.30-cam.rotation.x)*k
    }
  }
  private lift = 0; private tight = 0; private roomT = 0
  /** 建築或車子擋在鏡頭和人中間時，讓那一棟變半透明，鏡頭不用抬高也不用貼近 */
  private ghostly(dt: number, o: Vector3, f: Vector3, mask: number) {
    const c = GL.cut, L = this.zoomD + 1.2, hit = this.cave.on ? null : this.w.cast(o, this.rayEnd.set(o.x - f.x * L, o.y - f.y * L, o.z - f.z * L), mask); let on = false
    if (hit && hit.hitDistance < L) { const p = hit.hitPointWorld, r = this.rover.root.absolutePosition; let x = p.x, z = p.z, q = 1.6, bd = 1.4, land = true; for (const m of this.S.sim.mods) { const R = INFO[m.kind].r + (m.kind === 'hab' ? 1.3 : .3), d = Math.hypot(p.x - m.x, p.z - m.z) - R; if (d < bd) { bd = d; x = m.x; z = m.z; q = R; land = false } } if (this.mode !== 'drive' && Math.hypot(p.x - r.x, p.z - r.z) < 2.4) { x = r.x; z = r.z; q = 2.6; land = false }
      if (!land || p.y - this.w.terrain.height(p.x, p.z) > .35) { on = true; if (Math.hypot(c[0] - x, c[1] - z) > 1) { c[0] = x; c[1] = z; c[3] *= .3 } c[2] = q } }
    c[3] = clamp(c[3] + (on ? 5 : -3) * dt, 0, 1); GL.cutD = Vector3.Distance(this.w.cam.position, this.tgt)
  }
  /** 從肩膀往後能退多遠：碰到牆或地面就停 */
  private reach(o: Vector3, yaw: number, pt: number, D: number, mask: number) {
    const x = Math.sin(yaw) * Math.cos(pt), y = -Math.sin(pt), z = Math.cos(yaw) * Math.cos(pt), T = this.w.terrain, hit = this.w.cast(o, this.rayEnd.set(o.x - x * D, o.y - y * D, o.z - z * D), mask); let d = hit ? hit.hitDistance - .25 : D
    for (let i = 1; i <= 8; i++) { const q = d * i / 8; if (o.y - y * q < T.height(o.x - x * q, o.z - z * q) + .28) { d = q * .98; break } } return Math.max(.3, d)
  }
  private sweet = [0, 0]; private wasOn = false; private neat = 0; private sky!: Shower; private skyT = 5; private driftT = 0; private zoomD = 4.4; private stuckT = 0
  private aim(l: Vector3) { const c = this.w.cam, d = l.subtract(c.position); c.rotation.set(-Math.atan2(d.y, Math.hypot(d.x, d.z)), Math.atan2(d.x, d.z), 0) }
  /** 目的地標記畫什麼：要先回車上就畫車輪，不然就是這一步的圖示 */
  private markIcon(g?: Vector3 | null) { return this.wpt && g === this.wpt.p ? this.wpt.i : g && this.below && !this.build && !this.cable ? 'rope' : this.step === SURVEY ? SURVEY.mi!(this) : g && this.mode !== 'drive' && this.step.id !== 'board' && Vector3.DistanceSquared(g, this.rover.root.absolutePosition) < 1 ? 'wheel' : this.step.mi?.(this) ?? this.step.i }
  /** 世界座標 → 螢幕座標；在背後時 z < 0 */
  private pixels = Array.from({ length: 4 }, () => ({ x: 0, y: 0, z: 0 }))
  private sunPoint = new Vector3()
  screen(p: Vector3, lift = 0, out = { x: 0, y: 0, z: 0 }, m = this.w.cam.getTransformationMatrix().m) { const { x, z } = p, y = p.y + lift, w = x * m[3] + y * m[7] + z * m[11] + m[15], k = Math.abs(w) < 1e-6 ? 1e-6 : w; out.x = ((x * m[0] + y * m[4] + z * m[8] + m[12]) / k * .5 + .5) * VP.w; out.y = (.5 - (x * m[1] + y * m[5] + z * m[9] + m[13]) / k * .5) * VP.h; out.z = w; return out }
  private hadMarker = false; private markerDt = 0
  private uiFlags = -1
  private uiT = 0; private recallN = 0; private motion?: PinMotion
  private goal():Vector3|null {
    if(this.mode==='title')return null
    if(this.cineQ)return this.cineQ.shots[this.cineQ.i].l1
    if(this.mode==='mini')return this.mini?.target?.()??this.camFix?.l??this.hero.pos
    if(this.cable)return this.hubNear
    if(this.build)return this.build.ok?V3(0,this.w.terrain.height(0,-5),-5):this.build.ring.position
    if(this.below)return this.wayUp()
    return this.wpt?.p ?? this.step.at?.(this) ?? (this.cur?.ok()?this.cur.p():HOME.door)
  }
  /** 在地底，但這一步要回地面才能做 */
  private get below() { return this.cave.on && !this.run && !['rope', 'deep', 'rise'].includes(this.step.id) }
  private wayUp() { const a = this.cave.toWorld(0, 7), b = this.cave.spot(214, 2.4), p = this.hero.pos; return this.S.flags.rope2 && Vector3.DistanceSquared(b, p) < Vector3.DistanceSquared(a, p) ? b : a }
  /** 在地圖上點的地方：先帶路過去，到了就換回原本的目標 */
  wpt: { p: Vector3; i: string } | null = null
  setWay(x: number, z: number, i: string) { this.wpt = i ? { p: V3(x, this.w.terrain.surface(x, z), z), i } : null; if (i && this.mode === 'walk') { this.yaw = Math.atan2(x - this.hero.pos.x, z - this.hero.pos.z); this.pitch = .08 } this.still = 0; this.snd.pick() }
  /** 繞開建築的路線 */
  private way(g: Vector3): P2[] {
    const d = this.mode === 'drive', p = d ? this.rover.root.absolutePosition : this.hero.pos, c = this.wayC; if (c.r && c.px === p.x && c.pz === p.z && c.gx === g.x && c.gz === g.z && c.d === d && c.n === this.S.sim.mods.length && c.cave === this.gone) return c.r   // 同一格裡好幾個地方會問，只算一次
    c.px = p.x; c.pz = p.z; c.gx = g.x; c.gz = g.z; c.d = d; c.n = this.S.sim.mods.length; c.cave = this.gone; const B = this.blk, H = this.habs; B.length = H.length = 0; if (!this.gone) for (const m of this.S.sim.mods) { B.push([m.x, m.z, INFO[m.kind].r + (d ? 2 : .5)]); if (m.kind === 'hab') H.push([m.x, m.z, m.yaw]) } if(this.cave.on){
      const u=this.cave.uOf(p),end=this.cave.uOf(g),k=Math.sign(end-u)
      const pts:P2[]=[[p.x,p.z]]
      for(let t=u+6*k;Math.abs(end-u)>8 && k*(end-t)>4;t+=6*k){
        const q=this.cave.spot(t,0);pts.push([q.x,q.z])
      }
      pts.push([g.x,g.z]);return c.r=pts
    }
    const a:P2=[p.x,p.z],b:P2=[g.x,g.z],far=d?1.6:0
    // 裂縫兩側都經過安全的坡口，不能只繞到其中一個角。
    if(!this.gone && (p.z-25.5)*(g.z-25.5)<0){
      const at=(z:number)=>p.x+(g.x-p.x)*clamp((z-p.z)/(g.z-p.z),0,1)
      if(Math.min(at(21),at(30))<56 && Math.max(at(21),at(30))>-44){
        const x=at(25.5)<6?-51:62, sign=Math.sign(g.z-p.z)
        const start:P2=[x,25.5-sign*7], end:P2=[x,25.5+sign*7]
        const passed=Math.abs(p.x-x)<6 && (p.z-start[1])*sign>-6
        return c.r=[...(passed?[a]:detour(a,start,B,H,far)),...detour(end,b,B,H,far)]
      }
    }
    return c.r=detour(a,b,B,H,far)
  }
  private wayC = { px: 0, pz: 0, gx: 0, gz: 0, d: false, n: 0, cave: false, r: null as P2[] | null }; private blk: [number, number, number][] = []; private habs: [number, number, number][] = []
  /** 不在基地那片地上 */
  get gone() { return this.cave.on || this.trip.on }
  /** 地上的箭頭隨玩家位置縮短，停住時加亮 */
  private trail(dt: number, g: Vector3 | null) { const on=!!g&&this.mode!=='mini'
    const p = this.mode === 'drive' ? this.rover.root.absolutePosition : this.hero.pos; if (this.wpt && Math.hypot(this.wpt.p.x - p.x, this.wpt.p.z - p.z) < (this.mode === 'drive' ? 9 : 3.6)) { this.wpt = null; this.snd.pick() }
    const o = g && !this.gone && this.S.sim.mods.find(m => (m.x - g.x) ** 2 + (m.z - g.z) ** 2 < 1.44), car = !!g && Vector3.DistanceSquared(g, this.rover.root.absolutePosition) < 1, r = o ? INFO[o.kind].r + .55 : car ? 3.3 : this.mode === 'drive' ? 4.5 : 1.7
    this.guide.update(dt, on, on ? this.way(g!) : null, this.w.terrain, this.mode === 'drive', r * 1.12, this.lead > 0); this.guide.circle(dt, on && !(car && this.mode === 'drive') && Math.hypot(g.x - p.x, g.z - p.z) < 160, g?.x ?? 0, g?.z ?? 0, r, this.w.terrain) }
  private lead=0
  /** 第一個任務：頂著東西走不動就自己往旁邊繞，一次左一次右、越繞越遠；第二次起順便跳一下 */
  private jam = 0; private skT = 0; private skS = 1; private skN = 0
  private unjam(v: Vector3, g: Vector3, dt: number) {
    const a = this.hero, sp = Math.hypot(a.vel.x, a.vel.z); if (Math.hypot(g.x - a.pos.x, g.z - a.pos.z) < 2.6) { this.jam = this.skT = this.skN = 0; return }
    if (this.skT > 0) { this.skT -= dt; const q = this.skS * 1.45, c = Math.cos(q), s = Math.sin(q); v.set(v.x * c + v.z * s, 0, -v.x * s + v.z * c); return }
    if (sp > 1.6) this.skN = Math.max(0, this.skN - dt * .5); this.jam = sp < .5 && v.length() > .4 ? this.jam + dt : Math.max(0, this.jam - dt * 2)
    if (this.jam > .5) { this.jam = 0; this.skT = .7 + .4 * this.skN; this.skS = -this.skS; if(this.skN>=1&&a.grounded&&!this.hud.input.jump){this.automaticJump=true;this.hud.input.jump=true} this.skN = Math.min(5, this.skN + 1) }
  }
  /** 第一個任務、手上拿著東西、鑽冰的時候不會越跑越遠：太遠就越走越慢、停住，鏡頭跟著轉回來 */
  private leash(v: Vector3, dt: number) {
    if (this.run || this.cave.on) return; const p = this.hero.pos, st = this.step, busy = !!this.build || !!this.cable; if (!busy && st.m !== 1 && st.id !== 'drill') return; const g = this.goal(), rig = st.id === 'drill' && !!g, a = busy ? st.id === 'free' ? 25 : st.m === 1 ? 14 : 21 : st.m === 1 ? this.S.step < 2 ? 21 : 14 : rig ? 7 : 0; if (!a) return
    const cx = rig ? g!.x : 0, cz = rig ? g!.z : 0, dx = p.x - cx, dz = p.z - cz, r = Math.hypot(dx, dz), k = smooth(a, a + 8, r); if (!k) return; const x = dx / r, z = dz / r, o = v.x * x + v.z * z; if (o <= 0) return
    v.x -= x * o * k * 1.7; v.z -= z * o * k * 1.7; if (this.idleLook > .8) { const q = g && !busy ? Math.atan2(g.x - p.x, g.z - p.z) : Math.atan2(-x, -z); this.yaw = wrap(this.yaw + clamp(wrap(q - this.yaw) * 2.2, -1.9, 1.9) * dt * k) }
  }

  /** 阿塔帶路：第一個任務整段都在前面飛；之後是五秒沒靠近、或往反方向走才過來 */
  private helpT = 0; private talkT = 0; ataPin: Vector3 | null = null
  private friend(dt: number, live: boolean, target: Vector3 | null) {
    const g = target ?? (this.S.step === 0 && !this.run ? this.crate.root.position : null), p = this.hero.pos, d = g ? Math.hypot(g.x - p.x, g.z - p.z) : 0, walk = this.mode === 'walk' && live && !this.frozen && !this.cave.on, A = this.w.atmo, first = this.S.step < 7 && !this.run && this.stepT > .3
    this.talkT = Math.max(0, this.talkT - dt); if (this.mode !== 'cine') this.ataPin = null; if (this.mode === 'title') { const h = HOME.hero, T = this.w.terrain; this.ataPin = V3(1.55, T.height(1.55, -9.4) + 2.75 + Math.sin(this.t * 1.7) * .08, -9.4); void h }
    this.helpT = !walk || !g ? 0 : this.aid > 0 || this.lead > 0 ? 6 : Math.max(0, this.helpT - dt); const go = walk && !!g && (first || (this.helpT > 0 && d > 2.4 && !this.hud.popping))
    this.ata.pose(this.ataPin); this.ata.update(dt, { hero: p, path: go ? this.way(g!) : null, cam: this.yaw, night: Math.max(A.k[3], A.k[0]), talk: this.talkT > 0, show: live && !this.cave.on && !this.frozen && !this.run && A.storm < .75 && (this.mode === 'walk' || (this.mode === 'drive' && this.ata.flying)) || go, still: !!this.nav?.returning || this.still > 3 || this.hero.vel.length() < .4 })
    const a = this.ata; this.snd.loop('rotor', a.on && live && this.mode === 'walk' && a.near < 20, .34 * (1 - Math.min(1, a.near / 20)) ** 2)
  }
  /** 出門在外，車子會自己跟過來：任務二離 11 公尺就跟，平常離 30 公尺；卡住就從背後繞過來 */
  /** 車子自己開到指定的位置停好 */
  valet: { x: number; z: number; yaw: number; t: number } | null = null
  private park(dt: number) {
    const v = this.valet!, r = this.rover, p = r.root.absolutePosition, f = r.fwd, fx = Math.sin(v.yaw), fz = Math.cos(v.yaw), dx = v.x - p.x, dz = v.z - p.z, fw = dx * fx + dz * fz; v.t += dt; r.driven = true; r.jet = false; const near = fw < .35 || v.t > 6, e = wrap(Math.atan2(dx + fx * 3, dz + fz * 3) - Math.atan2(f.x, f.z)), top = clamp(Math.sqrt(4.4 * Math.max(0, fw - .3)), .8, 7)
    r.steer = near ? 0 : clamp(e * 1.7, -1, 1); r.throttle = !near && r.speed < top ? .9 : 0; r.brake = near ? 1 : r.speed > top + .5 ? .8 : 0; if (near && (Math.abs(r.speed) < .25 || v.t > 7)) this.valet = null
  }
  /** 任務二開場：車從身後開過來停在面前，鏡頭正對北邊的冰崖。路上有自己蓋的東西擋著就不演，回傳 false */
  arrive(cb: () => void) {
    const yaw = -.35, T = this.w.terrain, H = [-13.5, -11], fx = Math.sin(yaw), fz = Math.cos(yaw), x = H[0] + fx * 5.8 - fz * 2.3, z = H[1] + fz * 5.8 + fx * 2.3, sx = x - fx * 14, sz = z - fz * 14
    for (let i = 0; i <= 8; i++) { const a = sx + (x - sx) * i / 8, b = sz + (z - sz) * i / 8; if (this.S.sim.mods.some(m => Math.hypot(m.x - a, m.z - b) < INFO[m.kind].r + 1.9 || Math.hypot(m.x - H[0], m.z - H[1]) < INFO[m.kind].r + 1)) return false }
    const h = V3(H[0], T.height(H[0], H[1]), H[1]), at = (f: number, r: number, y: number) => V3(h.x + fx * f + fz * r, h.y + y, h.z + fz * f - fx * r); this.hero.teleport(h, yaw); this.yaw = yaw; this.pitch = .1; this.dist = 4.4; this.rover.teleport(V3(sx, T.surface(sx, sz) + 1, sz), yaw); this.rover.push(6, yaw); this.valet = { x, z, yaw, t: 0 }
    this.play([{ d: 3.6, p0: at(-6.4, 2.2, 2.7), p1: at(-4.38, .42, 2.06), l0: at(5, -1, .9), l1: at(5.6, .42, 1.06), fov: .82 }], () => { if (this.valet && Math.hypot(this.rover.root.position.x - x, this.rover.root.position.z - z) > 2.5) { this.valet = null; this.rover.teleport(V3(x, T.surface(x, z) + 1, z), yaw) } cb() }); return true
  }
  chasing = false; private footT = 99; private footN = 0; private chT = 0
  private chase(dt: number) {
    if (this.mode !== 'walk') { this.chasing = false; return false } this.footT += dt; const r = this.rover, a = this.hero.pos, p = r.root.absolutePosition, d = Math.hypot(a.x - p.x, a.z - p.z), trip = this.step.m === 2 && this.step.id !== 'board' && !this.run, stop = trip ? 2.9 : 9
    const ok = this.S.rover.free && !this.run && !this.cave.on && !(this.trip.on && this.S.trip.hook) && !this.frozen && !this.build && !this.cable && this.hold <= 0 && r.flipped < .5 && (trip || Math.hypot(a.x, a.z) > 45) && Math.hypot(a.x - PIT[0], a.z - PIT[1]) > 45
    this.chasing = ok && (d > (trip ? 8 : 30) || (this.chasing && d > stop)); if (!this.chasing) return false
    if (trip && d > 13 && this.step.id !== 'drill') { const q = this.screen(p); if (q.z < 0 || q.x < -40 || q.x > VP.w + 40) { const x = a.x - Math.sin(this.yaw) * 10.5, z = a.z - Math.cos(this.yaw) * 10.5; if (Math.hypot(x, z) > 11 && this.S.sim.mods.every(m => Math.hypot(m.x - x, m.z - z) > INFO[m.kind].r + 3) && Math.abs(this.w.terrain.surface(x, z) - a.y) < 3) r.teleport(V3(x, this.w.terrain.surface(x, z) + 1.0, z), this.yaw), r.push(5, this.yaw) } }   // 沒看到的時候直接從背後開過來，不用等它掉頭
    const f = r.fwd, e = wrap(Math.atan2(a.x - p.x, a.z - p.z) - Math.atan2(f.x, f.z)), top = Math.abs(e) > .9 ? 3 : clamp(this.hero.vel.length() + (d - stop) * .9, 1.6, 10);   /* 人在跑就要比人快才追得上 */
    r.driven = true; r.jet = false; r.steer = clamp(e * 1.7, -1, 1); r.throttle = r.speed < top ? Math.abs(e) > 1.4 ? .55 : .9 : 0; r.brake = r.speed > top + 1.2 ? .8 : 0
    this.chT = r.speed < .5 ? this.chT + dt : 0; if (this.chT > 3 || d > 80) { this.chT = 0; const x = a.x - Math.sin(this.yaw) * 14, z = a.z - Math.cos(this.yaw) * 14; r.teleport(V3(x, this.w.terrain.surface(x, z) + 1.1, z), this.yaw) } return true
  }
  // ── 操作教學 ──
  // 每個操作第一次用到時，手指就在真正的位置上示範，自己做對一次才收掉；遊戲不替玩家做。學會之後，五秒沒進展（停住、推錯方向都算）才再出現
  private get kf() { return (this.main ?? this.S).flags }
  knows(k: string) { return !!this.kf['k_' + k] && !(this.again && !this.again.has(k)) }
  learn(k: string) { if(this.automatic)return; this.run?.recordSkill(k); if (this.knows(k)) return; this.kf['k_' + k] = 1; this.again?.add(k); this.hitStop=.13; this.hud.praise(); this.snd.chain(4) }
  /** 暫停頁的「？」：全部重教一次，現在該做的那個馬上示範。存檔裡學會的紀錄不動，只是這次玩的時候當作還沒學 */
  help() { if(this.phobos)return this.phobos.help(); if(this.storm)return this.storm.help(); if (this.rappel) return this.rappel.help(); if (this.flight) return this.flight.help(); this.again = new Set(); delete this.kf.jetTip; this.still = 6; this.hud.input.looked = 0; this.mini?.replay?.() }
  private again: Set<string> | null = null
  aid = 0; private still = 0; private near0 = 1e9; /** 上次算「有前進」的時候離多遠 */ private stepD = 1e9; /** 同一件事放手太早幾次 */ private fum = 0; private braking = false; private ckey = ''; private context: unknown[] = []; private idle = 0; private went = 0; /** 到了，該下車 */ private offT = false
  /** 步行和開車都按目前鏡頭方向提示 */
  private push(g: Vector3, drive: boolean): Tip {
    const p = drive ? this.rover.root.absolutePosition : this.hero.pos, w = this.way(g)[1], a = Math.atan2(w[0] - p.x, w[1] - p.z), r = wrap(a - this.yaw), q = r, k = Math.round(q / (TAU / 24)) * (TAU / 24); return ['move', 'drag', Math.sin(k) * 50, -Math.cos(k) * 50]
  }
  /** 玩家推的方向對不對（差 60 度以內算對） */
  private aims(g: Vector3, drive: boolean) { const I = this.hud.input, t = this.push(g, drive); return (I.mx * t[2] - I.my * t[3]) / (50 * Math.max(.05, Math.hypot(I.mx, I.my))) > .5 }
  /** 現在該做的那一個操作 */
  private showMove=false
  private lesson(g: Vector3 | null, d: number, act: boolean, stuck = true): { t: Tip; k: string } | null {
    const drive = this.mode === 'drive', s = this.cur, tip = (t: Tip[0], pose: Tip[1], k: string) => ({ t: [t, pose, 0, 0] as Tip, k }), r = this.rover, v = Math.abs(r.speed)
    if (drive) {
      if (r.flipped > .8 || this.stuckT > 1.5 || this.step === SURVEY && needsRight(this)) return tip('hold', 'tap', 'right')
      const foot = this.step === SURVEY ? !!this.S.flags.parked : this.step.id === 'drill' || (!!this.step.foot && !!g && d < 11) || (!!this.step.spots && !!g && d < 11 && this.step.spots(this).some(o => o.ok() && Math.hypot(o.p().x - g.x, o.p().z - g.z) < 6)); this.offT = foot; if (foot) return this.seatT>1&&r.horizontalSpeed<2.2?tip('hold','tap','exit'):null
      return g && (stuck || this.showMove || !this.knows('drive') || this.step.id === 'radar') ? { t: this.push(g, true), k: 'drive' } : null
    }
    if (!act && this.cave.on && g) {
      const c = this.cave, u = c.uOf(this.hero.pos), dir = c.uOf(g) < u ? -1 : 1
      if (u >= 163 && u < 190) return { t: this.push(g, false), k: 'dash' }
      if (this.hero.grounded && !c.ledge(this.hero.pos, this.hero.yaw) && (c.inGap(u + 3.6 * dir) || c.inGap(u + 1.6 * dir))) return tip('jump', 'tap', 'gap')
      if (u > 6 && u < 30 && !this.S.cave.lights.length && s?.id === 'beacon' && this.still < 6) return tip('hold', 'tap', 'tap_beacon')
    }
    if (!act && !this.build && this.rim()) return tip('jump', 'tap', 'jump')
    if(act && s)return this.wasOn?null:tip('hold','tap',skill(s))
    if(this.build&&!this.build.ok)return tip('hold','tap','place')
    return g && d > 1.6 && (stuck || !this.knows('walk') || this.showMove) ? { t: this.push(g, false), k: 'walk' } : null
  }
  private coach(dt: number, g: Vector3 | null) {
    const I = this.hud.input, h = this.hud, S = this.S, drive = this.mode === 'drive', b = this.build, p = drive ? this.rover.root.absolutePosition : this.hero.pos, d = g ? Math.hypot(g.x - p.x, g.z - p.z) : 0, f = S.flags
    this.idle = I.busy ? 0 : this.idle + dt; const s = this.cur, point = s && g && (s.pri ?? 0) <= 0 ? s.p() : null, act = !!s && !this.wrongCar(s) && (!NAG.has(s.id) || (this.step.id === 'free' && (s.id === 'hab' || s.id === 'shop' || s.id === 'mate'))) && (!g || !point || Math.hypot(point.x - g.x, point.z - g.z) < 4)
    const c = this.context, k = this.step.id
    const progress = c[3] !== f.wp || c[4] !== f.wb || c[5] !== f.wg || c[6] !== f.posts || c[8] !== this.run?.got
    const changed = progress || c[0] !== this.mode || c[1] !== b?.kind || c[2] !== !!this.cable || c[7] !== act
    if (changed) {
      c[0] = this.mode; c[1] = b?.kind; c[2] = !!this.cable; c[3] = f.wp; c[4] = f.wb; c[5] = f.wg; c[6] = f.posts; c[7] = act; c[8] = this.run?.got
    }
    const none = this.frozen || this.mode === 'cine' || this.mode === 'mini' || h.veil || (!g && !b && !act && !drive)
    if(this.nav?.returning && (k!==this.ckey || progress))I.rescued=true
    if (changed || k !== this.ckey) { this.showMove=false;this.ckey = k; if(!this.nav?.returning||I.rescued)this.nav?.reset(); this.near0 = this.stepD = 1e9; this.still = 0; this.went = 0 } if (none || (this.hold > 0 && this.wasOn)) this.still = 0
    if (g && d < this.near0) { if (!this.drivingTo && this.near0 < 1e8 && I.steer && !this.knows(drive ? 'drive' : 'walk') && this.aims(g, drive)) this.went += Math.min(1, this.near0 - d); this.near0 = d; if (this.stepD - d > .8) { this.stepD = d; this.still = 0 } }
    if (!this.drivingTo && this.went > (drive ? 12 : 2.6)) { this.went = 0; this.learn(drive ? 'drive' : 'walk') }
    this.lead=this.nav?.show?1:0; this.still += dt; const was = this.aid; this.aid = none ? 0 : this.still > 10 ? 2 : this.still > 5 ? 1 : 0; if (this.aid > 1 && (was < 2 || Math.floor(this.still / 20) > Math.floor((this.still - dt) / 20))) h.pulse()
    const stuck = this.still >= 3 || !!this.nav?.show || this.fum >= 2, L = none ? null : this.lesson(g, d, act, stuck), on = !!L && (!this.knows(L.k) || stuck || this.showMove&&L.t[0]==='move' || (L.k === 'right' || L.k === 'exit' || this.step.id === 'radar' && Math.abs(this.rover.speed) < 1.4) && this.still > 1.5); h.jumpIcon?.(!drive&&!this.hero.grounded&&!!S.sim.up.jets&&this.hero.jets>0,L?.t[0]==='jump'); h.hint(on ? L!.t : null);if(on&&L?.t[0]==='move')this.showMove=true
    if(this.nav&&g&&!none){
      if((this.ping-=dt)<=0&&d<20){this.ping=.35+d*.08;this.snd.beep()}
      if(h.root)cls(h.root,'slow',this.nav.errors>=2)
    }
    const speed = this.step === SURVEY ? this.rover.horizontalSpeed : Math.abs(this.rover.speed)
    if (!drive || !(I.brake || I.keyJump)) this.braking = false
    else if (speed >= 1.4 && L?.k === 'brake') this.braking = true
    else if (speed < 1.4 && this.braking) { this.braking = false; this.learn('brake') }
    if (!drive && this.hoverTime>0 && !this.hero.grounded && this.S.sim.up.jets && this.hero.jets < .6) this.learn('hover')
    // 手已經推著、也真的有靠近：手指讓開，只留搖桿外圈的箭頭
    cls(at('#gest'), 'thin', on && L!.t[0] === 'move' && I.steer && this.still < 2.5)
  }
  /** 裂縫邊：對面還有一箱沒拿，就比一下跳的手勢 */
  private rim() { const h = this.hero; return this.mode === 'walk' && !this.gone && !this.run && !this.S.flags.box2 && h.grounded && h.pos.z > 13 && h.pos.z < 23.4 && Math.abs(h.pos.x - 6) < 40 && Math.cos(this.yaw) > .6 }
  /** 跳得比以前遠就報出來；亂按跳也會有收穫 */
  private leapt() {
    const a = this.hero, f = this.S.flags; if (!a.hopped) return; a.hopped = false; if (this.mode !== 'walk') return; const far = Math.hypot(a.pos.x - a.leap.x, a.pos.z - a.leap.z), up = a.top - a.leap.y; if (far > 1.2&&!this.automaticJump) this.learn('jump');this.automaticJump=false; if (this.run) return
    if (!f.hop1) { f.hop1 = 1; f.leap = Math.max(2, far); this.hud.toast(ic('jump', `${up.toFixed(1)} m`, 'y')); this.snd.chain(3) } else if (far > f.leap + .4) { f.leap = +far.toFixed(2); this.hud.toast(ic('jump') + ic('next', `${far.toFixed(1)} m`, 'y')); this.snd.chain(5) }
  }
  /** 載入畫面還蓋著時，先把開場和走路會看到的角度各畫幾格，著色器和地形先準備好，按下開始才不會卡 */
  private peek: [Vector3, Vector3] | null = null
  warm(i: number) { const T = this.w.terrain, h = HOME.first, a = (x: number, z: number, y: number) => V3(x, T.height(x, z) + y, z); this.peek = i < 5 ? [a(34, -40, 13), V3(-14, 10, 30)] : i < 9 ? [a(24, -33, 7.5), V3(-2, 3, 2)] : i < 13 ? [V3(h[0] + 2.1, T.height(h[0], h[1]) + 1.35, h[1] + 2.5), V3(h[0], T.height(h[0], h[1]) + 1.4, h[1])] : null
    // 開場快轉鈕與第一次推搖桿的手勢，趁載入時先排版。
    if (i === 6) { this.hud.cinema(true, '', true, true); this.hud.gesture('move') }
    if (i === 12) { this.hud.cinema(false); this.hud.gesture('') }
    // 借用尚未登場的隊友實畫居民材質和投影，載入期間不啟動人物控制器。
    if (!this.mate.here && i === 4) {
      this.mate.make(); this.mate.root.position.copyFrom(a(h[0] + 1, h[1], 0))
      this.mate.root.setEnabled(true)
      for (const m of this.mate.meshes) m.setEnabled(true)
      this.w.addCaster(this.mate.meshes)
    }
    if (!this.mate.here && i === 13) { this.w.dropCaster(this.mate.meshes); this.mate.show(false) }
    if (i === 5 || i === 9) this.w.dust.puff(h[0], T.height(h[0], h[1]) + .4, h[1], 0, .2, 0, { life: 1 })
    if (i === 13) this.w.dust.clear()
    this.guide.prime(i >= 5 && i < 13, h[0], h[1] + 2, T); this.wonder.prime(i >= 5 && i < 13, h[0] + 1.4, h[1] + 1)
    // 第一塊太陽能板：不透明、半透明、光圈都先畫過，拿到箱子和放下時就不必當場準備
    if (this.S.step > 2) return; const o = this.model('solar'), near = i >= 5 && i < 13; o.v.root.setEnabled(near); o.ring.setEnabled(near); if (near) { const x = h[0], z = h[1] + 3; o.v.place(x, z, 0); o.ring.position.set(x, T.height(x, z) + .16, z); o.ring.material = i % 2 ? this.okM : this.noM } }
  private stageIcon=''
  private targetIcon(g:Vector3|null) {
    if(g&&this.step.id==='free'&&!this.build&&!this.cable&&!this.wpt&&!this.below){
      if(this.loose())return 'plug'
      if(!this.canSignal && this.S.sim.planted && this.S.sim.grow>=.98)return 'leaf'
      if(Math.hypot(g.x,g.z+6.7)<1)return 'home'
    }
    return this.build?'build':this.cable || this.cur?.id==='plug'?'plug':this.offT&&this.mode==='drive'?'exit':this.markIcon(g)
  }
  private ui(dt: number, g: Vector3 | null) {
    const { hud: h, S, hero: a } = this, s = S.sim, A = this.w.atmo; if (this.mode === 'title') { h.helmet(false, 0, 0, 0, 0, 0, 0); return }
    this.uiT -= dt
    const current=this.targetIcon(g)
    if (this.uiT<=0 || this.stageIcon && current!==this.stageIcon) {
      if(current!==this.stageIcon)this.markerDt=1/30
      this.stageIcon=current
      h.root.classList.toggle('intro',this.focusTime>0)
      const chapter=STEPS.filter(q=>q.m===this.step.m)
      const group=this.step===SURVEY?['wheel','scan','box','home']:this.run?[...TYPES[this.run.d.type].how]:chapter.map(q=>q.i)
      const idx=this.step===SURVEY?Math.max(0,group.indexOf(current)):this.run?this.run.phase(this):Math.max(0,chapter.indexOf(this.step))
      if(this.run){
        // 優先沿用每日的原有三格。上下車等臨時動作只替換當前一格。
        const atIcon=group.indexOf(current)
        if(atIcon<0)group[idx]=current
        steps(at('#stages'),group,atIcon<0?idx:atIcon)
      }else{
        group[idx]=current
        const unique=group.filter((i,j)=>i===current?j===idx:group.indexOf(i)===j)
        for(const i of ['home','sci','flag'])if(unique.length<3&&!unique.includes(i))unique.push(i)
        const atStep=unique.indexOf(current),start=Math.min(unique.length-3,Math.max(0,atStep-1))
        steps(at('#stages'),unique.slice(start,start+3),atStep-start)
      }
      this.uiT = .12; const C = h.root.classList, st1 = this.S.step, lite = !this.run && !this.cave.on; const flags = (lite && st1 < 7 ? 1 : 0) | (lite && st1 < 4 ? 2 : 0) | (lite && this.step.id === 'refill' ? 4 : 0) | (this.cave.on || (lite && st1 < 8 && this.mode !== 'drive') ? 8 : 0)
      if (flags !== this.uiFlags) {
        this.uiFlags = flags
        C.toggle('m1', !!(flags & 1)); C.toggle('m0', !!(flags & 2)); C.toggle('gas', !!(flags & 4)); C.toggle('nomap', !!(flags & 8))
      }
      const rc = Math.floor(this.stepT / 40); if (rc !== this.recallN) { this.recallN = rc; if (rc && this.step.id !== 'free' && !this.run) h.pulse() } h.vitals(s.suitO2, 1 + .5 * (s.up.tank ?? 0), s.suitPow, s.suitT, Math.round(s.suitO2 * 100) + '%'); h.base(!!S.flags.power && !this.trip.on, s.battery, cap(s), this.simRes.net, Math.min(o2Cap, s.o2), s.water, s.habT, S.step >= 0 && (this.step.id === 'decide' || this.step.id === 'ride' || (this.mode === 'mini' && !s.on.tower))); const st = this.step, sub = typeof st.s === 'function' ? st.s(this) : st.s; if (this.canSignal && !this.wpt) h.objective('dish', '星盤校準', (S.flags.signal || 1) + '/3'); else h.objective(st.i, st.t, this.build ? '' : sub ?? ''); cls(at('#ba'), 'no', !!this.build?.ok); h.warn(clamp((.12 - s.suitO2) * 7 + (1 - s.health), 0, 1))
      if (this.mode === 'drive' && st.id !== 'gorge' && st.id !== 'follow') h.speed(this.rover.speed, this.rover.battery / this.rover.cap); else h.speed(null)
    }
    // 只限螢幕圖釘的投影與避讓頻率。鏡頭、按鍵、教學判定仍然逐格處理。
    if (!g) {
      if (this.hadMarker) h.marker(0, 0, false)
      this.hadMarker = false; this.markerDt = 0; this.motion=undefined
    } else if (!this.booted || !this.hadMarker || (this.markerDt += dt) >= 1/30 - .0001) {
      this.markerDt = dt >= .04 ? 0 : Math.min(1/30, Math.max(0, this.markerDt - 1/30)); this.hadMarker = true
      const mat=this.w.cam.getTransformationMatrix().m,drive=this.mode==='drive'
      const pos=drive?this.rover.root.absolutePosition:a.pos, key=current
      // 特寫的鏡頭瞄準手輪中心和鑽架中段，標記得再抬到器材頂端。
      const lift=this.mode==='mini'?(key==='valve'?.18:key==='drill'?1.25:0):
        key==='wheel'?2.25:key==='box'||this.build?1.1:1.65
      const p=this.screen(g,lift,this.pixels[0],mat),hero=this.screen(pos,1,this.pixels[1],mat)
      const head=this.screen(pos,2,this.pixels[2],mat),hh=Math.min(140,Math.max(34,Math.abs(head.y-hero.y)))
      const d=Math.hypot(g.x-pos.x,g.z-pos.z), m=at('#mk'),I=h.input
      const pin=targetPin(VP,p.x,p.y,hero.z>0?hero.x:-500,hero.y,p.z<=0,
        drive?hh*1.8:hh*.6,hh,
        I.touch?I.centerX:-500,I.touch?I.centerY:-500)
      const q=(this.motion??=new PinMotion()).update(pin,key,Math.max(dt,1/30))
      cls(m,'edge',q.edge);sty(m,'--dir',q.angle.toFixed(2)+'rad')
      cls(m,'small',q.small)
      this.pinX=q.x;this.pinY=q.y
      h.marker(q.x,q.y,true,Math.ceil(d)+' m',key,this.lead>0,q.size)
    }
    if (!this.fp || this.mode === 'cine' || this.camFix) { h.helmet(false, 0, 0, 0, 0, 0, 0); return }
    const sun = this.screen(this.sunPoint.copyFrom(A.sun).scaleInPlace(100).addInPlace(this.w.cam.position), 0, this.pixels[0]), sk = sun.z > 0 ? A.k[1] * (1 - A.k[0]) * clamp(1.2 - Math.hypot(sun.x / VP.w - .5, sun.y / VP.h - .5) * 1.1, 0, 1) : 0, br = this.snd.ctx ? clamp(Math.sin(this.t * (1.4 + a.exert * 1.6)), 0, 1) : 0; h.helmet(true, br * (.25 + a.exert * .5) + (outTemp(A.hour) < -60 ? .2 : 0), sun.x / VP.w, sun.y / VP.h, sk, .10 + A.storm * .8, A.k[3])
  }
  /** 除錯入口：window.__game */
  debug() { const g = this, api = debugGame(g); return { g: api, w: api.w, steps: STEPS.map((s, i) => `${i} ${s.id}`), stats: () => ({ ...g.w.stats(), startPeakMs: g.startPeak }), key: keyNow, phobos: (leg:MoonLeg=1,part='start')=>{
    sandbox()
    g.debug().jump('free')
    g.S.flags.signalDone=g.S.flags.surveyDone=1
    g.S.flight={pad:3,lake:3};g.S.rappel={strata:3,lamps:3};g.S.stormRun={best:3}
    const f=moonStart(leg)
    if(part!=='start'){
      const last=leg===1?8:13
      f.i=({high:0,brake:2,probe:2,third:8,catch:6,pair:9,home:last,sky:last+1} as Record<string,number>)[part]??0
      f.mode=part==='sky'?'end':part==='catch'?'catch':part==='probe'||part==='third'?'take':
        part==='brake'||part==='home'?'brake':'coast'
      f.u=f.mode==='coast'?.45:f.mode==='brake'?.73:1
      f.time=f.i*14+10;f.clean=f.i
      if(leg===2&&f.i>=7)f.caught=94
    }
    g.S.phobos={run:f,probes:leg===2?3:0}
    g.openMoon()
  }, storm: (part='start')=>{
    sandbox()
    g.debug().jump('free')
    g.S.flags.signalDone=g.S.flags.surveyDone=1
    g.S.flight={pad:3,lake:3};g.S.rappel={strata:3,lamps:3}
    const f=depart(),path=stormRoute('')
    const i=({fold:0,wall:2,mate:5,trail:7,link:10,gate:13,wipe:14,light:15} as Record<string,number>)[part]
    if(i!==undefined){
      const at=Math.min(i,path.length-1),p=path[at],a=path[at-1]??depart()
      const d=Math.hypot(a.x-p.x,a.z-p.z),ready=!['trail','wall','light'].includes(part)
      const t=(ready||part==='light'?p.radius:Math.min(12,d))/d
      Object.assign(f,{i,ready,time:i*14,x:p.x+(a.x-p.x)*t,z:p.z+(a.z-p.z)*t})
    }
    g.S.stormRun={run:f}
    g.openStorm()
  }, rappel: (leg:Leg,part='start')=>{
    sandbox()
    g.debug().jump('free')
    g.S.flags.signalDone=g.S.flags.surveyDone=1
    g.S.flight={pad:3,lake:3}
    const f=rig(leg),path=pitches(f)
    if(part==='mid'||part==='swing'){
      f.i=leg===1?2:5
      f.time=12*f.i; f.length=path[f.i].length-(part==='swing'?0:4)
      if(part==='swing') Object.assign(f,{brake:true,swung:true,kick:.9,omega:.27*Math.sign(path[f.i].x-path[f.i].ax)})
    }
    if(part==='light') Object.assign(f,{i:path.length,clean:path.length,time:154})
    g.S.rappel={run:f,strata:leg===2?3:0}
    g.openRappel()
  }, ice: (leg: Leg, part='start') => {
    sandbox()
    g.debug().jump('free')
    g.S.flags.signalDone = g.S.flags.surveyDone = 1
    const f = launch(leg), path = route(f)
    if (leg===1 && part==='pad') Object.assign(f,{i:4,z:264,y:3,moved:true,lifted:true,braked:true,time:80})
    if (leg===2 && part==='lake') Object.assign(f,{i:path.length, z:574, y:4, clean:path.length, time:148})
    if (part==='mid') Object.assign(f,{i:2, z:path[2].z-29, y:4, moved:true, lifted:true, braked:true, time:35})
    g.S.flight = {run:f, pad:leg===2?3:0}
    g.openFlight()
  }, jump: (i: number | string) => { sandbox(); const n = typeof i === 'number' ? i : STEPS.findIndex(s => s.id === i); const s = scenario(g, n); if (s.trip.in && !g.trip.ok) return void g.trip.load().then(() => (window as any).__game.jump(i)); g.hud.closeSheet(); document.querySelector('#title')?.remove(); g.restore(s); g.hud.show(true); g.w.atmo.flushEnv(); g.begin() }, state: () => ({ step: g.step.id, mode: g.mode, hour: +g.w.atmo.hour.toFixed(2), pos: g.hero.pos.asArray().map(v => +v.toFixed(2)), sim: structuredClone(g.S.sim), storm: +g.w.atmo.storm.toFixed(2), dead: g.dead, rover: { p: g.rover.root.absolutePosition.asArray().map(v => +v.toFixed(1)), bat: +g.rover.battery.toFixed(2), v: +g.rover.speed.toFixed(1), flip: g.rover.flipped } }), hour: (h: number) => { sandbox(); g.w.atmo.hour = h; g.w.atmo.update(0); g.w.atmo.flushEnv() } } }
}
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
const TALK = ['日落是藍色的耶。', '番茄紅了要叫我喔。', '那顆亮星，是地球。', '我帶了草莓種子。', '板子我來擦就好。', '這裡哼歌沒人嫌。']
/** 每一段一開始站在哪、看哪裡、車停哪 */
const SPOT: Record<string, number[]> = { solar: [9.2, -9.6, .35], cable1: [9.2, -9.6, .35], board: [-5.5, -9.5, -.85], drive: [-5.5, -9.5, -.85], radar: [64, 380, 1.4, 68, 384, 1.5], drill: [85.5, 374.5, .75, 90, 379, 1.2], sunset: [85.5, 374.5, .75, 90, 379, 1.2], battery: [-3, -13, .7], house: [-1.5, 16.5, -2.2], tower: [-5, -21, -.75], decide: [9.5, -16, -.95], shop: [20.5, -18, -.5] }
/** 給除錯跳關用：依步驟補齊應該已經存在的設施 */
export function scenario(g: Game, n: number): Save {
  const s = g.fresh(), S = s.sim, at = (id: string) => n > STEPS.findIndex(x => x.id === id), add = (kind: ModKind, x: number, z: number, yaw = 0, to = 1) => { const m: Mod = { id: S.nextId++, kind, x, z, yaw, linked: true, ok: true, dust: .05, built: 1 }; S.mods.push(m); s.cables.push({ a: m.id, b: to, seed: x }) }; s.step = n
  if (at('crate')) s.crate = true; if (at('solar')) { add('solar', 9.5, 3.5); if (!at('cable1')) { S.mods[2].linked = false; s.cables = [] } } if (at('cable1')) { s.flags.power = 1; S.battery = 3; S.on.heat = true } if (at('valve')) S.mods[1].ok = true; if (at('refill')) { s.rover.free = true; S.suitO2 = 1; S.o2 = 3; s.hour = 13.4 } if (at('drill')) { s.rover.ice = 1; s.hour = 16.4 } if (at('sunset')) { s.rover.ice = 0; S.water = 46; s.hour = 17.9 } if (at('battery')) { add('battery', 6.5, 5.2); S.battery = 9 } if (at('house')) add('greenhouse', -8.5, 10.5, Math.atan2(-8.5, 10.5)); if (at('plant')) S.planted = true; if (at('sleep')) { S.grow = .62; s.hour = 7.4 } if (at('tower')) { add('tower', -11, -13.5, 2); s.flags.tower = 1 } if (at('upgrade')) S.up.tank = 1; if (at('warn')) { s.hour = 15.9; s.storm = .5 } if (at('decide')) s.storm = 1; if (at('ride')) S.mods.find(m => m.kind === 'tower')!.ok = false; if (at('fuse')) S.mods.find(m => m.kind === 'tower')!.ok = true; if (at('dish')) s.storm = 0; if (at('calm')) { S.battery = 11; s.hour = 9 } if (at('posts')) s.flags.posts = 4; if (at('land')) { s.flags.lander = 1; s.flags.mate = 1 } if (at('meet')) s.flags.mate = 3; if (at('shop')) add('shop', 15.5, -9, -.7); if (at('rope')) s.flags.rope = 1; if (at('deep')) { s.cave.finds = FINDS.map(f => f.id); s.flags.rope2 = 1; s.sp = 20 } far(s, STEPS[n].id, at)
  const A = SPOT[STEPS[n].id]; if (A) { s.hero = [A[0], A[1], A[2]]; if (A.length > 3) s.rover.p = [A[3], A[4], A[5]] } if (at('crate')) s.flags.near = 1
  if (at('house')) S.battery = 10; if (STEPS[n].id === 'calm') for (const m of S.mods) if (m.kind === 'solar') m.dust = .88; return s
}
