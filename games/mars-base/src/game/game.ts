// 遊戲主體：操作、鏡頭、互動、建造、拉電纜、時間與生存、存檔、過場。任務內容在 story.ts，小遊戲在 mini.ts。
import { Matrix, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Vector4 } from '@babylonjs/core/Maths/math.vector'
import { Viewport } from '@babylonjs/core/Maths/math.viewport'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { World } from './world'
import { Governor } from './quality'
import { extra, load, Save, store, wipe } from './save'
import { STEPS, Step } from './story'
import type { Mini } from './mini'
import { Astronaut } from '../actors/astronaut'
import { Rover } from '../actors/rover'
import { Batch } from '../base/batch'
import { M } from '../mats'
import { cableMesh, INFO, ModView } from '../base/modules'
import { Crate, Drill, loadStatic, Site, SITES, SiteView } from '../base/props'
import { cap, Env, LOADS, Mod, ModKind, newSim, o2Cap, outTemp, stepSim, stepSuit } from '../base/sim'
import { Sound } from '../audio'
import { Hud, ic } from '../ui/hud'
import * as P from '../ui/panels'
import { power } from '../ui/power'
import { icon } from '../ui/icons'
import { Geo } from '../geo'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Devil } from '../world/fx'
import { G as GL, Lamp, mat, MarsMat } from '../world/materials'
import { Cave, FINDS, Find } from '../world/cave'
import { PAD, PIT } from '../world/route'
import { Guide, P2, route } from '../world/guide'
import { Lander, Pad } from '../actors/lander'
import { Job, Mate } from '../actors/mate'
import { Ata } from '../actors/ata'
import { Extras } from '../base/extras'
import { CROPS } from '../base/modules'
import { DailyRun, DayRes, dress } from './daily'
import { LandMini } from './landing'
import { Trial, TRIALS, UP, Day, dayAt, dayNo, DType, TYPES, WX } from './days'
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
const NAG = new Set(['hab', 'beacon', 'mate', 'shop'])
export const RATE = 1 / 75        // 真實 1 秒 = 幾火星時
export const HOME = { rover: [-13, -3, -1.0] as [number, number, number], hero: [3.2, -11.5, -.25] as [number, number, number], first: [8.5, -17, .165], door: V3(0, 0, -6.7), box: [10.5, -5], box2: [8, 33] }
/** 蓋不下的時候往旁邊、往前面找最近的空地：[轉多少, 再遠幾公尺] */
const SNAP = [0, .4, -.4, .8, -.8, 1.25, -1.25, 1.8, -1.8].flatMap(a => [0, 1.5, 3, 5, 7.5].map(e => [a, e] as const)).sort((p, q) => Math.abs(p[0]) * 3 + p[1] - Math.abs(q[0]) * 3 - q[1])

export class Game {
  hero!: Astronaut; rover!: Rover; hud: Hud; snd = new Sound(); S!: Save; views = new Map<number, ModView>(); cableM: Mesh[] = []; crate!: Crate; crate2!: Crate; drill: Drill | null = null; sites: SiteView[] = []; spots: Spot[] = []
  mode: Mode = 'title'; paused = false; yaw = .1; pitch = .08; dist = 4.4; fp = false; t = 0; rate = RATE; mini: Mini | null = null; camFix: { p: Vector3; l: Vector3; fov?: number; solo?: boolean; k?: number } | null = null; inHab = false; frozen = false; dead = false; speedup = 1
  gov = new Governor(); private camP = new Vector3(); private camL = new Vector3(); private tgt = new Vector3(); private hold = 0; private holdId = ''; private blackout = 0; private idleLook = 9; private shake = 0; private saveT = 0; private devT = 25; private seat!: TransformNode; private cur: Spot | null = null; lowSaid = 0; stepT = 0; radar: P.Radargram; laser!: Mesh; private lmat!: MarsMat; private fovT = .82; simRes = { net: 0 }
  build: { kind: ModKind; view: ModView; ok: string; ring: Mesh; t: number; x: number; z: number; idle: number; sum: number } | null = null; cable: { id: number; mesh: Mesh | null; t: number; seed: number } | null = null
  private batch: Batch; private batchK = ''
  cave!: Cave; pad!: Pad; mate!: Mate; lander: Lander | null = null; extras!: Extras; run: DailyRun | null = null; main: Save | null = null; private rope2!: Mesh; private airT = 0; private fill: Lamp = { pos: new Vector3(), color: new Color3(1, .86, .72), power: .55, range: 9, on: false }; private talk = 0; private dig = 0; ata!: Ata; wonder!: Wonder; gale = new Gale(this)
  private cineQ: { shots: Shot[]; i: number; t: number; cb: () => void } | null = null; okM!: MarsMat; noM!: MarsMat; private busy = 0
  private guide!: Guide
  constructor(public w: World) {
    this.batch = new Batch(w.scene, 'base'); const h = this.hud = new Hud(w.canvas); this.radar = new P.Radargram(document.querySelector('#rad canvas') as HTMLCanvasElement)
    h.onPause = () => this.pause(); h.onMap = () => this.openMap(); h.onLamp = () => { this.hero.lampOn = !this.hero.lampOn; this.rover.lights = this.hero.lampOn }; h.onEye = () => { this.fp = !this.fp; this.tight = this.fp ? -1 : 0 }; h.click = () => { this.snd.start(); this.snd.click() }
    h.input.onKey = k => { if (this.mode === 'title') return; if (k === 'Escape' || k === 'KeyP') this.back(); if (k === 'KeyM') this.openMap(); if (k === 'KeyF') h.onLamp(); if (k === 'KeyV') h.onEye() }
    const b = document.querySelector('#base') as HTMLElement; b.style.pointerEvents = 'auto'; b.style.cursor = 'pointer'; b.onclick = () => this.openPower()
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.snd.pause(true); if (this.mode !== 'title') { this.snapshot(true); if (!this.paused && !this.dead) this.pause() } } else this.snd.pause(false) })
    addEventListener('pagehide', () => { if (this.mode !== 'title') this.snapshot(true) }); addEventListener('pointerdown', () => { this.snd.start(); this.skip() })
  }
  /** 首頁出來之後再慢慢做的東西（遠處的科學點），一次一樣 */
  private later: (() => void | Promise<void>)[] = []; private laterT = 0
  async init(prog: (k: number, t?: string) => Promise<void>) {
    const { w } = this, s = w.scene, T = w.terrain; this.hero = new Astronaut(s, T, w.dust, w.tracks); await prog(.66); await this.hero.load(); await prog(.7); const h = HOME.hero; this.hero.init(V3(h[0], T.height(h[0], h[1]), h[1]), h[2]); w.addCaster(this.hero.meshes)
    this.hud.onSay = (a, b) => { this.snd.voice(a, b); if (a === '阿塔') this.talkT = 1 + b.length * .16 }; this.hero.stepCb = k => this.snd.step(k); this.hero.landCb = v => { this.snd.land(v); this.shake = Math.min(1, v / 5); this.leapt() }; this.guide = new Guide(s); this.hero.chainCb = n => { this.snd.chain(n); if (n > 1) this.hud.toast(ic('jump', `×${n}`, 'y')) }
    await prog(.74); const r = HOME.rover; this.rover = new Rover(s, w.pe, T, w.dust, w.tracks, V3(r[0], T.height(r[0], r[1]) + 1.0, r[1]), r[2]); w.addCaster(this.rover.meshes); this.seat = new TransformNode('seat', s); this.seat.parent = this.rover.root; this.seat.position.copyFrom(this.rover.seat).addInPlaceFromFloats(0, -.36, 0)
    this.crate = new Crate(s, T, HOME.box[0], HOME.box[1], -.75); this.crate2 = new Crate(s, T, HOME.box2[0], HOME.box2[1]); w.addCaster([...this.crate.meshes, ...this.crate2.meshes]); await prog(.82); let probe: Mesh | null = null; const site = (d: Site) => { const v = new SiteView(s, T, d, probe); this.sites.push(v); w.addCaster(v.meshes); this.siteSpot(v) }; for (const d of SITES) this.later.push(d.id === 'probe' ? async () => { probe = await loadStatic(s, 'probe', .25); site(d) } : () => site(d))
    this.okM = mat(s, 'gok', { color: [.5, .45, .35], emissive: [1.5, 1.4, 1.15], dust: 0 }); this.noM = mat(s, 'gno', { color: [.5, .1, .05], emissive: [2.4, .10, .05], dust: 0 }); this.lmat = mat(s, 'laser', { color: [0, 0, 0], emissive: [1.2, 5, 3.2], dust: 0 }); const lg = new Geo(); lg.at(0, 0, .5).cylZ(.006, 1, 6).end(); this.laser = lg.mesh('laser', s, this.lmat, false); this.laser.setEnabled(false); this.laser.alwaysSelectAsActiveMesh = true
    await prog(.86); this.pad = new Pad(s, T, PAD[0], PAD[1]); w.addCaster(this.pad.meshes); this.cave = new Cave(s, T.pitY); await prog(.88); this.mate = new Mate(s, T, w.dust, w.tracks); this.ata = new Ata(s, T); w.addCaster(this.ata.meshes); this.wonder = new Wonder(this); this.extras = new Extras(s, T, this.cave); const rg = new Geo(); rg.tube([[0, -.4, 0], [.05, 4, 0], [0, 9.5, 0]], .018, 6, 2); this.rope2 = rg.mesh('rope2', s, M.orange, false); this.rope2.setEnabled(false)
    GL.lamps.push(this.fill); this.fixedSpots(); await prog(.9); this.S = this.fresh(); this.mode = 'title'   // 還沒開始玩，回標題時不可以存檔
  }
  fresh(): Save { return { ...extra(), v: 2, step: 0, sim: newSim(), hour: 8.6, sol: 1, hero: [...HOME.hero], rover: { p: [...HOME.rover], bat: 4.4, ice: 0, free: false }, cables: [], sci: [], sp: 0, flags: {}, storm: 0, time: 0, crate: false, score: { off: [], min: 99 }, set: { eye: false } } }

  // ── 狀態 ──
  /** 由存檔重建整個世界（讀檔、失敗重來、除錯跳關共用） */
  restore(s: Save) {
    this.S = structuredClone(s); const S = this.S, deep = S.cave.in, { w } = this, T = w.terrain; if (S.sim.mods.find(m => m.kind === 'oxy')?.ok === false) S.sim.on.heat = !!S.flags.power
    this.pend = false; this.wpt = null; this.valet = null; this.wonder?.clear(); this.helpT = this.lead = this.aid = this.still = this.jam = this.skT = this.skN = 0; this.chasing = false; this.footT = 99; this.footN = 0; document.querySelector('#hud')!.classList.remove('mini'); document.querySelector('#base')!.classList.remove('nudge'); document.querySelector('#rad')!.classList.add('hide'); this.endBuild(); this.dropCable(); this.mini?.end?.(); this.mini = null; this.camFix = null; this.cineQ = null; this.frozen = this.inHab = this.dead = false; this.rate = RATE; this.speedup = 1; this.blackout = 0; this.hud.gauge(null); this.hud.cinema(false); this.hud.clearSay(); this.hud.gesture(''); this.hud.warn(0)
    if (this.cave.on) this.surface(); this.unbatch(); for (const v of this.views.values()) { w.dropCaster(v.meshes); v.dispose() } this.views.clear(); for (const c of this.cableM) { w.dropCaster([c]); c.dispose() } this.cableM = []; this.drill?.dispose(); this.drill = null
    w.rocks.restore(); for (const m of S.sim.mods) { this.addView(m); w.rocks.clear(m.x, m.z, INFO[m.kind].r + .6) } for (const c of S.cables) this.addCable(c.a, c.b, c.seed); w.rocks.clear(HOME.box[0], HOME.box[1], 4.5); w.rocks.clear(9.5, -12, 3); w.rocks.clear(HOME.first[0], HOME.first[1], 3); w.rocks.clear(HOME.box2[0], HOME.box2[1], 2.4); w.rocks.clear(0, -8, 5); w.rocks.clear(-13, -3, 3.4); w.rockBody(); this.dressUp()
    this.settle(deep)
  }
  /** 重建之後（或畫面上本來就是同一個存檔時）把人、車、時間放好 */
  private settle(deep = false) {
    const { w, S } = this, T = w.terrain
    w.atmo.hour = S.hour; w.atmo.storm = w.atmo.stormTarget = S.storm; this.crate.openT = this.crate.open = S.crate ? 1 : 0; this.crate2.openT = this.crate2.open = S.flags.box2 ? 1 : 0; this.crate.show(!S.crate || !!S.flags.near); this.crate2.show(true); if (this.mode === 'drive') this.leave(true); this.hero.pose = 'move'; this.hero.teleport(V3(S.hero[0], T.height(S.hero[0], S.hero[1]), S.hero[1]), S.hero[2]); this.yaw = S.hero[2]; this.pitch = .1; this.hero.lampOn = this.dim = false; this.rover.lights = false
    const p = S.rover.p; this.rover.teleport(V3(p[0], T.height(p[0], p[1]) + 1.0, p[1]), p[2]); this.rover.battery = S.rover.bat; this.rover.cargoIce = S.rover.ice; this.rover.iceBox.setEnabled(S.rover.ice > 0); this.rover.tune(S.load, S.sim.up.motor ?? 0); this.fp = false; this.tight = 0; this.mode = 'walk'; this.camP.set(1e6, 0, 0); this.paused = false; if (deep) this.dive(V3(S.hero[0], 0, S.hero[1]), S.hero[2])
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
    if (this.rope2.parent !== c.root) { this.rope2.parent = c.root; this.rope2.position.copyFrom(c.spot(214, 2.4)) } this.rope2.setEnabled(!!this.S.flags.rope2); w.atmo.update(0, p)
  }
  /** 若海從地面放下第二條繩子 */
  ropeDown() { this.S.flags.rope2 = 1; if (this.cave.on) this.rope2.setEnabled(true) }
  /** 收起洞穴，回到地面 */
  surface(p?: Vector3, yaw = 0) { const w = this.w; w.terrain.cave = null; w.terrain.hide(false); w.rocks.hide(false); w.atmo.cave = 0; this.cave.show(false); this.top(true); this.S.cave.in = false; this.batchK = ''; this.hero.lampOn = this.dim; w.dust.clear(); if (p) { p.y = w.terrain.height(p.x, p.z) + .05; this.hero.teleport(p, yaw); this.yaw = yaw; this.camP.set(1e6, 0, 0); this.hero.lampOn = this.dim; w.atmo.update(0, p) } }
  private top(on: boolean) { for (const v of this.views.values()) v.root.setEnabled(on); for (const m of this.cableM) m.setEnabled(on); this.crate.root.setEnabled(on && this.crate.on); this.crate2.root.setEnabled(on); this.rover.root.setEnabled(on); this.pad.root.setEnabled(on); this.lander?.root.setEnabled(on); this.extras.root.setEnabled(on); this.drill?.root.setEnabled(on); this.cave.rope.setEnabled(on && !!this.S.flags.rope); this.cave.shaftWall.setEnabled(true); if (this.mate.here || !on) this.mate.root.setEnabled(on); if (!on) for (const v of this.sites) v.root.setEnabled(false) }
  /** 換場時的黑幕 */
  fade(cb: () => void) { this.frozen = true; this.hud.flash(1, .45); setTimeout(() => { cb(); this.frozen = true; setTimeout(() => { this.frozen = false; this.hud.flash(0, .8) }, 260) }, 480) }
  /** 降落成功的登陸艇留在場上 */
  adopt(l: Lander) { if (this.lander && this.lander !== l) { this.w.dropCaster(this.lander.meshes); this.lander.dispose() } this.lander = l; l.settle(this.w.terrain, PAD[0], PAD[1]); this.batchK = '' }
  jolt(k: number) { this.shake = Math.max(this.shake, k) }
  unplug(id: number) { this.S.cables = this.S.cables.filter(c => c.a !== id && c.b !== id); const m = this.S.sim.mods.find(m => m.id === id); if (m) m.linked = false; this.unbatch(); for (const c of this.cableM) { this.w.dropCaster([c]); c.dispose() } this.cableM = []; for (const c of this.S.cables) this.addCable(c.a, c.b, c.seed) }

  // ── 每日火星日 ──
  can = (t: DType) => { const s = this.main ?? this.S; return t === 'cave' ? s.cave.finds.includes('ice') : t === 'repair' ? !!s.flags.tower : true }
  today(off = 0) { return dayAt(dayNo() + off, this.can) }
  get dayOpen() { return this.S.step >= 6 }
  startDay(d: Day, trial?: Trial) {
    const base = this.run ? this.main! : this.mode === 'title' ? structuredClone(this.S) : structuredClone(this.snapshot(true)); this.run?.exit(this); this.run = null; this.main = base; const s = structuredClone(base); dress(s, d); document.querySelector('#title')?.remove(); const run = this.run = new DailyRun(d, trial); this.restore(s); this.check = structuredClone(s); this.hud.show(true); this.w.atmo.update(0, this.hero.pos); this.w.atmo.flushEnv(); this.snd.start(); this.stepT = 0; run.enter(this)
  }
  /** 收工：把今天的成績記回主存檔 */
  dayDone(r: DayRes) {
    const d = this.run!.d, M = this.main!, old = M.days[d.key] ?? 0, gain = Math.max(0, r.stars - old), b = M.best[d.type], better = b === undefined || (UP.has(d.type) ? r.score > b : r.score < b); M.sp += gain; M.days[d.key] = Math.max(old, r.stars); if (better) M.best[d.type] = Math.round(r.score); if (!old) { if (M.sim.planted) M.sim.grow = Math.min(1, M.sim.grow + .3); if (M.sim.tree !== undefined) M.sim.tree = Math.min(1, M.sim.tree + .1) } store(M); this.halt(true); this.snd.big()
    setTimeout(() => P.dayEnd(this.hud, { d, r, gain, best: M.best[d.type], better: better && b !== undefined, next: this.today(1), count: Object.keys(M.days).length, sp: M.sp, proj: nextProj(M.proj), again: () => this.startDay(d), home: () => this.endDay() }), 900)
  }
  // ── 計時賽 ──
  startTrial(t: Trial) { this.paused = false; this.startDay({ n: 0, key: '', type: 'rally', wx: t.wx, cond: '' as any, seed: t.seed }, t) }
  medal = (t: Trial, s?: number) => !s ? 0 : s <= t.gold ? 3 : s <= t.silver ? 2 : 1
  trialDone(t: Trial, sec: number, keep: () => void) {
    const M = this.main!, b = M.best[t.id] as number | undefined, n = this.medal(t, sec), gain = Math.max(0, n - this.medal(t, b)), better = b === undefined || sec < b; if (better) { M.best[t.id] = Math.round(sec * 100) / 100; keep() } M.sp += gain; store(M); this.halt(true); n === 3 ? this.snd.medal() : this.snd.big()
    setTimeout(() => P.trialEnd(this.hud, { t, sec, stars: n, old: b, better, gain, again: () => this.startTrial(t), home: () => this.endDay() }), 900)
  }
  openTrials() { this.halt(true); const S = this.S; P.pick(this.hud, '', TRIALS.map(t => { const b = S.best[t.id]; return { i: WX[t.wx].i, t: t.n, d: ic('flag', t.gates) + (b ? ic('clock', b.toFixed(1)) : ''), s: this.medal(t, b) } }), i => { this.halt(false); this.startTrial(TRIALS[i]) }, () => this.halt(false)) }
  /** 離開每日任務，回到原本的基地 */
  endDay(begin = true) { const M = this.main!; this.run?.exit(this); this.run = null; this.main = null; this.restore(M); this.w.atmo.stormTarget = M.storm; this.w.atmo.flushEnv(); if (begin) this.begin(true) }
  openDays() { const S = this.main ?? this.S; if (this.mode !== 'title') this.halt(true); const n = S.proj.includes('mast') ? 3 : 1; P.days(this.hud, { list: Array.from({ length: 7 }, (_, i) => this.today(-i)), next: Array.from({ length: n }, (_, i) => this.today(i + 1)), log: S.days, best: S.best, go: d => { this.paused = false; this.startDay(d) }, close: () => { if (this.mode !== 'title') this.halt(false) }, click: this.hud.click }) }

  // ── 基地計畫 ──
  openProj() {
    const S = this.S; this.halt(true); P.projects(this.hud, { sp: S.sp, done: S.proj, close: () => this.halt(false), buy: (p: Proj) => { this.halt(false); S.sp -= p.sp; this.snd.ok(); if (p.kind) { S.flags.wip = PROJ.indexOf(p) + 1; this.startBuild(p.kind); this.snapshot(true) } else this.projDone(p) }, extra: i => { this.halt(false); S.sp -= i ? 3 : 2; this.snd.ok(); S.flags.wipx = i + 1; this.startBuild(i ? 'battery' : 'solar'); this.snapshot(true) } })
  }
  /** 付過點數但還沒放下來的東西，重新讀檔後接著放，不用再付一次 */
  private resumeBuild() { const f = this.S.flags, k = f.wip ? PROJ[f.wip - 1]?.kind : f.wipx ? (f.wipx > 1 ? 'battery' : 'solar') as ModKind : undefined; if (k && !this.run && !this.build && !this.S.sim.mods.some(m => m.kind === k && !m.linked)) this.startBuild(k) }
  projDone(p: Proj) {
    const S = this.S, T = this.w.terrain; delete S.flags.wip; S.proj.push(p.id); if (p.id === 'tree') S.sim.tree = .02; this.extras.show(S.proj); this.w.addCaster(this.extras.meshes); this.snapshot(true); const n = nextProj(S.proj), dm = this.view('dome'), last = [...this.views.values()].pop()!, q = p.kind ? last.root.position : p.id === 'tree' && dm ? dm.root.position : p.id === 'mast' ? V3(-31, T.surface(-31, -33), -33) : V3(-14, T.surface(-14, -14), -14), k = p.id === 'tree' ? .55 : 1
    const say = () => { this.snd.big(); this.hud.award(n ? [[p.icon, icon('check', 24)], [n.icon, String(n.sp)]] : [p.icon, 'star']) }; if (p.id === 'camp') return say(); const f = (x: number, z: number, h: number) => V3(q.x + x * k, Math.max(T.surface(q.x + x * k, q.z + z * k) + .6, q.y + h * k), q.z + z * k); this.play([{ d: 5, p0: f(9, -11, 2.2), p1: f(6.5, -9.5, 3.4), l0: q.add(V3(0, 1.4 * k, 0)), l1: q.add(V3(0, 1.8 * k, 0)), cap: p.t }], say)
  }

  snapshot(save = false) {
    const S = this.S, r = this.rover.root.absolutePosition, f = this.rover.fwd; if (this.mode === 'drive') { const o = this.rover.root.getDirection(Vector3.Right()); S.hero = [r.x - o.x * 2.2, r.z - o.z * 2.2, this.yaw] } else S.hero = [this.hero.pos.x, this.hero.pos.z, this.hero.yaw]
    S.rover = { ...S.rover, p: [r.x, r.z, Math.atan2(f.x, f.z)], bat: this.rover.battery, ice: this.rover.cargoIce }; S.hour = this.w.atmo.hour; S.storm = this.w.atmo.stormTarget; S.time += this.saveT; this.saveT = 0; if (save && !this.run) store(S); return S
  }
  private check: Save | null = null
  get step(): Step { return this.run ?? STEPS[Math.min(this.S.step, STEPS.length - 1)] }
  /** 上一步的收尾動畫或說明卡還沒結束時，先不要開始下一步 */
  private pend = false
  goto(i: number) { this.wpt = null; this.hud.trimSay(); this.step.exit?.(this); if (!this.run && !this.cineQ && !this.hud.popping) { this.hud.toast(ic('check', '', 'y')); this.snd.chain(4) } this.S.step = i; this.stepT = this.hold = 0; if (this.paused || this.cineQ || this.frozen) this.pend = true; else this.begin() }
  /** 進入目前步驟：存檔並呼叫步驟的開場 */
  begin(resume = false) { this.pend = false; this.stepT = 0; this.hold = 0; if (!resume) { this.check = structuredClone(this.snapshot(true)) } else this.check = structuredClone(this.S); this.step.enter?.(this, resume); if (resume) this.resumeBuild() }
  private shown = ''; /** 載入畫面已經收掉 */ booted = false
  /** 存過檔的人，首頁拍的是自己的基地 */
  private late = -1; tview: HomeView | null = null; onTitle: () => void = () => {}
  start(freshStart: boolean) {
    this.snd.start(); const s = freshStart ? null : load(); if (freshStart) wipe(); const away = s?.seen ? (Date.now() - s.seen) / 36e5 : 0; if (s && away > 8) this.grownAway(s, away); const want = s ?? this.fresh(), same = this.shown === JSON.stringify(want) && !want.cave.in; this.shown = ''; if (same) { this.settle(); if (this.late >= 0) { this.w.atmo.hour = this.late; this.w.atmo.update(0, this.hero.pos); this.w.atmo.flushEnv() } } else { this.restore(want); this.w.atmo.flushEnv() } this.hud.show(true); this.begin(!!s)   // 標題畫面就是這個存檔時不用整座基地重蓋一次，按下去才不會卡一下
  }
  /** 離開的時間越久，植物長得越多；不會枯掉，也不會扣任何東西 */
  private grownAway(s: Save, h: number) { const d = Math.min(3, h / 24); if (s.sim.planted) { s.sim.grow = Math.min(1, s.sim.grow + d * .4); s.sim.plantHealth = Math.max(.8, s.sim.plantHealth) } if (s.sim.tree !== undefined) s.sim.tree = Math.min(1, s.sim.tree + d * .08); s.sim.suitO2 = Math.max(.9, s.sim.suitO2); s.sim.water = Math.max(18, s.sim.water); s.sim.battery = Math.max(6, s.sim.battery); if (s.step >= 18) setTimeout(() => this.hud.say(s.flags.mate ? '若海' : '阿塔', s.sim.grow > .95 ? '你回來了！番茄熟了！' : '你回來了！'), 1500) }
  toTitle() {
    if (this.run) this.endDay(false); this.paused = false; if (this.mode !== 'title') this.snapshot(true); this.hud.closeSheet(); this.hud.show(false); const s = load(), now = s ?? this.fresh(); this.restore(now); this.shown = JSON.stringify(now); if (this.cave.on) { this.surface(); this.S.cave.in = true } this.mode = 'title'; { const A = this.w.atmo, own = !!s && s.step >= 3; this.late = own && (A.hour > 17.7 || A.hour < 6.6) ? A.hour : -1; if (this.late >= 0) A.hour = 17.6 }   /* 存檔停在半夜時，首頁改拍太陽快下山的樣子，才看得到自己蓋的東西 */ const np = nextProj(this.S.proj); this.w.atmo.update(0, this.hero.pos); this.w.atmo.flushEnv(); this.snd.play('explore'); this.hud.objective('', '', ''); P.title(this.hud, !!s && (s.step > 0), f => this.start(f), s && s.step >= 6 ? { d: this.today(), stars: s.days[this.today().key], open: () => this.openDays() } : null, () => P.settings(this.hud, { ...this.audio(), q: this.w.qi, quality: i => { this.gov.auto = false; this.w.setQuality(i) } })); const v = this.tview = s && s.step >= 3 && !s.cave.in ? homeView(this) : null, q = v?.hero ?? [3.5, -10.9, 2.45], T = this.w.terrain; this.hero.teleport(V3(q[0], T.height(q[0], q[1]), q[1]), q[2]); if (v && this.S.rover.free) this.rover.teleport(V3(v.rover[0], T.surface(v.rover[0], v.rover[1]) + 1, v.rover[1]), v.rover[2]); this.onTitle()
  }
  die(why: string) {
    if (this.dead) return; this.dead = true; this.snd.powerDown(); this.hud.flash(.88, 1.6); this.hud.gauge(null); if (this.mini) { this.mini.end?.(); this.mini = null }
    setTimeout(() => { this.hud.flash(0, .8); P.fail(this.hud, why === '太冷了' ? 'temp' : 'o2', why, () => this.run ? this.startDay(this.run.d, this.run.trial) : this.retry()) }, 1700)
  }
  retry() { if (this.run) return this.startDay(this.run.d, this.run.trial); const c = this.check; if (!c) return; const s = structuredClone(c); s.sim.suitO2 = Math.max(.75, s.sim.suitO2); s.sim.suitPow = Math.max(.6, s.sim.suitPow); s.sim.health = 1; s.sim.suitT = 36.6; s.sim.battery = Math.max(s.sim.battery, s.flags.power ? 3 : 0); this.restore(s); this.w.atmo.flushEnv(); this.begin(true) }

  // ── 模組與電纜 ──
  mod(k: ModKind) { return this.S.sim.mods.find(m => m.kind === k) }
  view(k: ModKind) { const m = this.mod(k); return m ? this.views.get(m.id) : undefined }
  addView(m: Mod) { const v = new ModView(this.w.scene, this.w.terrain, m); v.deploy = m.built; this.views.set(m.id, v); this.w.addCaster(v.meshes); return v }
  private addCable(a: number, b: number, seed: number) { const A = this.views.get(a), B = this.views.get(b); if (!A || !B) return; const m = cableMesh(this.w.scene, this.w.terrain, A.port(), B.port(), seed); this.cableM.push(m); this.w.addCaster([m]) }
  /** 基地外觀有變動時，重新合併不會動的零件 */
  private rebatch() {
    if (this.cave.on) return; const all = !this.batchK, k = (this.lander?.body ? 'l' : '') + (this.S.flags.posts ?? 0) + this.S.proj.length + [...this.views.values()].map(v => v.m.id + (v.settled ? 's' : '')).join() + this.cableM.length + (this.S.crate && this.crate.open > .995 ? 'c' : '') + (this.crate.on ? '' : 'x') + (this.crate2.open > .995 ? 'd' : '')
    if (k !== this.batchK) { this.batchK = k; this.batch.plan([...this.views.values()].flatMap(v => v.fixed()).concat(this.cableM, this.crate.fixed(this.S.crate && this.crate.open > .995), this.crate2.fixed(this.crate2.open > .995), [...(this.lander?.body ? this.lander.meshes : []), ...this.pad.meshes, ...this.extras.meshes].filter(m => (!m.material || SHARED.has(m.material)) && this.batch.on(m)))) }
    if (this.batch.busy) { const [out, add] = this.batch.step(all ? 1e9 : 1.5); this.w.dropCaster(out); this.w.addCaster(add) }   // 玩到一半才變的，一格換一種材質就好
  }
  private unbatch() { this.w.dropCaster(this.batch.meshes); this.batch.clear(); this.batchK = '' }
  startBuild(kind: ModKind) {
    if (this.cave.on) return; this.endBuild(); const { v, ring } = this.model(kind); v.root.setEnabled(true); ring.setEnabled(true); this.build = { kind, view: v, ok: '', ring, t: 0, x: 1e9, z: 0, idle: 0, sum: 0 }
  }
  endBuild() { const b = this.build; if (!b) return; this.build = null; b.view.root.setEnabled(false); b.ring.setEnabled(false); for (const l of b.view.lamps) l.power = 0 }
  /** 預覽用的模型和光圈；接下來要放的趁過場先做好，拿出來那一刻才不會頓 */
  private spare = new Map<ModKind, { v: ModView; ring: Mesh }>(); private stockT = 0
  private model(kind: ModKind) {
    const o = this.spare.get(kind); if (o) return o
    const v = new ModView(this.w.scene, this.w.terrain, { id: -1, kind, x: 0, z: 0, yaw: 0, linked: false, ok: true, dust: 0, built: 1 }, true), rg = new Geo(); for (const m of v.meshes) m.visibility = .5; v.deploy = 1; rg.torus(INFO[kind].r, .04, 56, 5); const ring = rg.mesh('ring', this.w.scene, this.okM, false); v.root.setEnabled(false); ring.setEnabled(false); const n = { v, ring }; this.spare.set(kind, n); return n
  }
  private stock(dt: number) {
    if (!this.cineQ && !this.paused && this.mode !== 'title') return; this.stockT -= dt; if (this.stockT > 0) return; this.stockT = .5
    for (const [id, kind] of [['solar', 'solar'], ['battery', 'battery'], ['house', 'greenhouse'], ['tower', 'tower'], ['shop', 'shop']] as [string, ModKind][]) { const i = STEPS.findIndex(s => s.id === id); if (i >= this.S.step && STEPS[i].m <= this.step.m + 1 && !this.spare.has(kind) && !this.mod(kind)) { this.model(kind); return } }
  }
  /** 這塊地能不能蓋；空字串代表可以，不行就回傳卡到什麼的圖示 */
  siteCheck(kind: ModKind, x: number, z: number) {
    if (Math.hypot(x, z) > 30) return 'plug'; for (const c of [this.crate, this.crate2]) if (c.on && Math.hypot(c.x - x, c.z - z) < INFO[kind].r + 1.3) return 'box'
    const T = this.w.terrain, r = INFO[kind].r, I = INFO[kind]; let lo = 1e9, hi = -1e9; for (let i = 0; i < 12; i++) for (const q of [.45, 1]) { const a = i / 12 * TAU, y = T.height(x + Math.cos(a) * r * q, z + Math.sin(a) * r * q); lo = Math.min(lo, y); hi = Math.max(hi, y) }
    for (const m of this.S.sim.mods) if (Math.hypot(m.x - x, m.z - z) < INFO[m.kind].r + r + .4) return 'box'; if (Math.hypot(x - HOME.door.x, z - HOME.door.z) < r + 1.4) return 'home'; const p = this.rover.root.absolutePosition; if (Math.hypot(p.x - x, p.z - z) < r + 2.2) return 'wheel'; if ((hi - lo) / (2 * r) > I.slope) return 'slope'; return ''
  }
  place() {
    const b = this.build; if (!b || b.ok) { this.snd.bad(); return } const { x, z, yaw } = b.view.m, S = this.S.sim; const m: Mod = { id: S.nextId++, kind: b.kind, x, z, yaw, linked: false, ok: true, dust: .04, built: 1 }; this.endBuild(); S.mods.push(m); this.w.rocks.clear(x, z, INFO[m.kind].r + .6); this.w.rockBody(); const v = b.view.settle(m); b.ring.dispose(); this.spare.delete(b.kind); v.root.setEnabled(true); this.views.set(m.id, v); this.w.addCaster(v.meshes); v.deploy = 0; this.snd.thud(.9); this.shake = .5
    const n = INFO[m.kind].r; for (let i = 0; i < 46; i++) { const a = i / 46 * TAU, q = 1.2 + Math.random() * 1.8; this.w.dust.puff(x + Math.cos(a) * n * .7, this.w.terrain.height(x, z) + .15, z + Math.sin(a) * n * .7, Math.cos(a) * q, .4 + Math.random() * .6, Math.sin(a) * q, { s: .5, gs: 1.3, a: .22, life: 1.6 + Math.random() }) } return m
  }
  startCable(id: number) { this.dropCable(); this.cable = { id, mesh: null, t: 9, seed: Math.random() * 6 }; this.snd.clunk() }
  private dropCable() { if (this.cable) { this.cable.mesh?.dispose(); this.cable = null } }
  private cableTick(dt: number) {
    const c = this.cable!, v = this.views.get(c.id)!, a = v.port(), hub = [...this.views.values()].filter(o => o.m.id !== c.id && (o.m.kind === 'hab' || o.m.linked)).map(o => ({ o, p: o.port(), d: this.plugDist(o) })).sort((p, q) => p.d - q.d)[0]
    if (hub && hub.d < 2.5) {
      this.dropCable(); const seed = Math.random() * 6; this.S.cables.push({ a: v.m.id, b: hub.o.m.id, seed }); this.addCable(v.m.id, hub.o.m.id, seed); v.m.linked = true; this.snd.clunk(); this.snd.powerUp(); this.spark(hub.p, 10); this.onLink?.(v.m); const f = this.S.flags; if (f.wip && PROJ[f.wip - 1].kind === v.m.kind) this.projDone(PROJ[f.wip - 1]); else if (f.wipx) { delete f.wipx; this.snapshot(true) } return
    }
    c.t += dt; if (c.t < .1) return; c.t = 0; const h = this.hero.n.handR; h.computeWorldMatrix(true); const p = h.absolutePosition.clone(); c.mesh?.dispose(); if (Math.hypot(p.x - a.x, p.z - a.z) > .7) c.mesh = cableMesh(this.w.scene, this.w.terrain, a, p, c.seed, .35); else c.mesh = null
  }
  onLink: ((m: Mod) => void) | null = null
  /** 離插座多遠；居住艙整圈都能接，不用繞到另一邊 */
  private plugDist(o: ModView) { const p = o.port(), h = this.hero.pos, d = Math.hypot(p.x - h.x, p.z - h.z); return o.m.kind === 'hab' ? Math.min(d, Math.max(0, Math.hypot(h.x, h.z) - 3.1)) : d }
  get hubNear() { const c = this.cable; if (!c) return null; const o = [...this.views.values()].filter(o => o.m.id !== c.id && (o.m.kind === 'hab' || o.m.linked)).sort((a, b) => this.plugDist(a) - this.plugDist(b))[0]; return o?.port() ?? null }
  spark(p: Vector3, n: number) { for (let i = 0; i < n; i++) this.w.dust.puff(p.x, p.y, p.z, (Math.random() - .5) * 3, Math.random() * 2.5, (Math.random() - .5) * 3, { s: .035, gs: 0, a: 1, life: .3 + Math.random() * .4, g: 3.7, c: 14, drag: .3 }) }

  // ── 互動點 ──
  private siteSpot: (v: SiteView) => void = () => {}
  private fixedSpots() {
    const T = this.w.terrain, S = () => this.S.sim, near = (p: Vector3) => Vector3.Distance(p, this.hero.pos), L = this.spots, G = (x: number, z: number) => V3(x, T.height(x, z), z)
    L.push({ id: 'climb', p: () => this.hero.pos, r: 9, icon: 'jump', label: '爬上去', hold: .7, pri: 1, ok: () => !this.cave.on && this.hero.grounded && this.pit() !== null, run: () => { const q = this.pit()!; this.hero.teleport(q, this.hero.yaw); this.snd.step(1); this.w.dust.step(q, 1) } })
    L.push({ id: 'hab', p: () => HOME.door.add(V3(0, T.height(0, -6.7), 0)), r: 2.4, icon: 'home', label: '進艙', ok: () => !this.cave.on && !this.run && !!this.S.flags.power && this.step.hab !== false, run: () => this.openHab() })
    L.push({ id: 'rover', p: () => this.rover.root.absolutePosition, r: 3.3, icon: 'wheel', label: '上車', ok: () => !this.cave.on && this.S.rover.free && this.rover.flipped < .5, run: () => this.enter() })
    L.push({ id: 'flip', p: () => this.rover.root.absolutePosition, r: 3.6, icon: 'turn', label: '翻正', hold: 1.4, ok: () => !this.cave.on && this.S.rover.free && this.rover.flipped >= .5, run: () => { this.rover.right(); this.snd.thud(.7) } })
    // 還沒接線的模組
    L.push({ id: 'plug', p: () => this.loose()?.port() ?? V3(1e6, 0, 0), r: 2.7, icon: 'plug', label: '拉線', pri: 2, ok: () => !this.cave.on && !this.cable && !!this.loose(), run: () => { const v = this.loose(); if (v) this.startCable(v.m.id) } })
    L.push({ id: 'dust', p: () => this.dirty()?.root.position ?? V3(1e6, 0, 0), r: 3.4, icon: 'brush', label: '擦乾淨', hold: 2.4, ok: () => !!this.dirty(), run: () => { const v = this.dirty(); if (v) v.m.dust = .02; this.snd.loop('brush', false); this.snd.ok() }, tick: (k, dt) => { const v = this.dirty(); if (!v) return; v.m.dust = Math.max(.02, v.m.dust - dt * .34); this.snd.loop('brush', k > 0); if (Math.random() < dt * 16) { const p = v.root.position; this.w.dust.puff(p.x + (Math.random() - .5) * 4, p.y + 1.1 + Math.random() * .6, p.z - .8 + (Math.random() - .5) * 1.5, (Math.random() - .5) * 1.2, .3, -1 - Math.random(), { s: .22, gs: .7, a: .24, life: 1.4, g: 1.4 }) } } })
    this.siteSpot = v => L.push({ id: 'sci_' + v.d.id, p: () => v.pos, r: v.d.id === 'probe' ? 3.8 : 3.6, icon: 'scan', label: '掃描', hold: 2.6, ok: () => !this.cave.on && !this.run && !this.S.sci.includes(v.d.id), run: () => this.science(v.d), tick: (k, dt) => { const a = this.hero.n.handR; a.computeWorldMatrix(true); const p = a.absolutePosition, q = v.pos.add(V3(Math.sin(this.t * 1.7) * .3, .45, Math.cos(this.t * 1.3) * .25)), d = Vector3.Distance(p, q); if (v.d.id !== 'probe') { this.laser.setEnabled(k > .12); this.laser.position.copyFrom(p); this.laser.lookAt(q); this.laser.scaling.set(1, 1, d); if (Math.random() < dt * 20) this.spark(q, 1) } this.snd.loop('laser', true) } })
    // 熔岩管：放燈、收燈、爬出裂口、上下繩索、四個發現
    const C = this.cave, H = () => this.hero.pos, lamp = () => this.S.cave.lights.findIndex(p => Math.hypot(p[0] - H().x, p[2] - H().z) < 1.7), LIM = () => this.run?.d.cond === 'few' ? 3 : 8
    L.push({ id: 'beacon', p: H, r: 9, icon: 'beacon', pri: -2, label: () => lamp() >= 0 ? '+1' : `×${LIM() - this.S.cave.lights.length}`, ok: () => C.on && this.hero.grounded && (lamp() >= 0 || this.S.cave.lights.length < LIM()), run: () => { const i = lamp(), A = this.S.cave.lights; if (i >= 0) A.splice(i, 1); else { const p = H(); A.push([+p.x.toFixed(2), +p.y.toFixed(2), +p.z.toFixed(2)]) } C.setLights(A); this.snd.clunk() } })
    L.push({ id: 'ledge', p: H, r: 9, icon: 'jump', label: '爬上去', hold: .7, pri: 1, ok: () => C.on && this.hero.grounded && !!C.ledge(H(), this.hero.yaw), run: () => { const q = C.ledge(H(), this.hero.yaw)!; this.hero.teleport(q, this.hero.yaw); this.snd.step(1); this.w.dust.step(q, 1) } })
    for (const f of FINDS) L.push({ id: 'find_' + f.id, p: () => C.spot(f.u, f.v), r: 3.4, icon: 'scan', label: '掃描', hold: 2.4, pri: .5, ok: () => C.on && !this.run && !this.S.cave.finds.includes(f.id), run: () => this.found(f), tick: (k, dt) => { const a = this.hero.n.handR; a.computeWorldMatrix(true); const p = a.absolutePosition, q = C.spot(f.u, f.v, f.h).add(V3(Math.sin(this.t * 1.7) * .3, .1, Math.cos(this.t * 1.3) * .25)); this.laser.setEnabled(k > .12); this.laser.position.copyFrom(p); this.laser.lookAt(q); this.laser.scaling.set(1, 1, Vector3.Distance(p, q)); if (Math.random() < dt * 20) this.spark(q, 1); this.snd.loop('laser', true) } })
    const top = () => { const p = V3(PIT[0] + 19.5, 0, PIT[1] + 4.5); this.fade(() => { this.surface(p, 1.35); if (!this.run) this.snapshot(true) }) }
    L.push({ id: 'down', p: () => V3(PIT[0] + 11.6, T.surface(PIT[0] + 11.6, PIT[1]), PIT[1]), r: 3.2, icon: 'rope', label: '下去', hold: .8, pri: .5, ok: () => !C.on && !this.run && !!this.S.flags.rope, run: () => { this.snd.clunk(); this.fade(() => { this.dive(C.toWorld(3.4, 2.6), 0); if (!this.run) this.snapshot(true) }) } })
    L.push({ id: 'up', p: () => C.toWorld(0, 7), r: 3.4, icon: 'rope', label: '上去', hold: .8, pri: .3, ok: () => C.on && !this.run && this.step.id !== 'deep', run: top })
    L.push({ id: 'up2', p: () => C.spot(214, 2.4), r: 2.8, icon: 'rope', label: '上去', hold: .8, pri: .3, ok: () => C.on && !this.run && !!this.S.flags.rope2, run: top })
    // 收成、工坊、隊友、圓頂
    const gh = () => [...this.views.values()].filter(v => v.m.kind === 'greenhouse' && v.m.linked).sort((a, b) => Vector3.DistanceSquared(a.root.position, H()) - Vector3.DistanceSquared(b.root.position, H()))[0]
    L.push({ id: 'reap', p: () => gh()?.world(0, 0, -.6) ?? V3(1e6, 0, 0), r: 3.2, icon: 'leaf', label: '收成', hold: 1.8, ok: () => !this.run && !C.on && this.S.step >= 18 && S().planted && S().grow >= .98, run: () => this.harvest() })
    const sh = () => this.view('shop'); L.push({ id: 'shop', p: () => sh()?.world(0, 0, -3.4) ?? V3(1e6, 0, 0), r: 4.6, icon: 'wrench', label: '改裝', ok: () => !this.run && !C.on && !!sh()?.m.linked, run: () => this.openShop() })
    L.push({ id: 'mate', p: () => this.mate.pos, r: 2.4, icon: 'talk', label: '聊天', pri: -.5, ok: () => !this.run && !C.on && this.mate.here && !this.mate.follow && (this.S.flags.mate ?? 0) >= 3, run: () => { const q = TALK[this.talk++ % TALK.length]; this.mate.yaw = Math.atan2(H().x - this.mate.pos.x, H().z - this.mate.pos.z); this.hud.trimSay(); this.hud.say('若海', q) } })
    void near; void G
  }
  private found(f: Find) {
    this.laser.setEnabled(false); this.snd.loop('laser', false); this.S.cave.finds.push(f.id); this.S.sp += f.sp; this.snd.ok(); P.find(this.hud, { ...f, seed: f.u, click: () => this.snd.click() })
  }
  /** 收成：換下一種作物，每收一次就多解鎖一種 */
  private harvest() {
    const S = this.S, s = S.sim, c = s.crop ?? [0, 1], first = S.harvest < CROPS.length - 2; S.harvest++; S.sp += 1; s.food += 6 * [...this.views.values()].filter(v => v.m.kind === 'greenhouse').length; this.snd.big(); const n = Math.min(CROPS.length, 2 + S.harvest); this.halt(true)
    P.pick(this.hud, `收成 ${ic('sci', '+1', 'y')}`, CROPS.slice(0, n).map((o, i) => ({ i: 'leaf', t: o.n, d: first && i === n - 1 ? ic('star', '', 'y') : '' })), i => { this.halt(false); s.crop = [c[1], i]; s.grow = .04; s.plantHealth = 1; for (const v of this.views.values()) this.cropView(v); this.snd.ok(); this.snapshot(true) })
  }
  private openShop() { this.halt(true); const S = this.S; P.pick(this.hud, '', ([['標準輪', 'wheel', .6, .6, 0], ['寬胎', 'wheel', .4, 1, 0], ['彈跳懸吊', 'jump', .6, .5, 1], ['強力馬達', 'boost', 1, .35, 0]] as [string, string, number, number, number][]).map(([t, i, v, g, j], k) => ({ i, t, sel: S.load === k, b: [['boost', v], ['slope', g], ['jump', j]] })), i => { this.halt(false); S.load = i; this.rover.tune(i, S.sim.up.motor ?? 0); this.snd.clunk(); this.snd.ok() }, () => this.halt(false), { i: 'flag', t: '計時賽', cb: () => this.openTrials() }) }
  /** 隊友自己找事做：擦板子、看溫室、檢查設備 */
  private job(): Job {
    const V = [...this.views.values()], d = V.find(v => v.m.kind === 'solar' && v.m.dust > .2 && this.w.atmo.storm < .4), g = (x: number, z: number) => V3(x, this.w.terrain.surface(x, z), z); if (d) { const p = d.world(.6, 0, -2.0); return { p: g(p.x, p.z), r: .7, look: d.root.position, act: true, t: 4.5, done: () => { d.m.dust = .02 } } }
    const v = V[Math.floor(Math.random() * V.length)], r = INFO[v.m.kind].r + .9, a = Math.atan2(this.mate.pos.x - v.m.x, this.mate.pos.z - v.m.z) + (Math.random() - .5), p = g(v.m.x + Math.sin(a) * r, v.m.z + Math.cos(a) * r); return { p, r: .8, look: v.root.position, act: Math.random() < .7, t: 3 + Math.random() * 5 }
  }
  /** 掉進裂縫時，找最近的岸邊 */
  private pit(): Vector3 | null { const p = this.hero.pos, T = this.w.terrain; if (Math.abs(p.z - 25.2) > 2.6 || Math.abs(p.x - 6) > 44 || p.y > T.height(p.x, 20) - 1.2) return null; const f = Math.cos(this.hero.yaw) >= 0 ? 29.2 : 21.4; return V3(p.x, T.height(p.x, f), f) }
  private loose() { return [...this.views.values()].find(v => v.m.id !== 1 && !v.m.linked) }
  private dirty() { return [...this.views.values()].filter(v => v.m.kind === 'solar' && (v.m.dust > .22 || (this.holdId === 'dust' && v.m.dust > .05)) && this.w.atmo.storm < .5).sort((a, b) => Vector3.DistanceSquared(a.root.position, this.hero.pos) - Vector3.DistanceSquared(b.root.position, this.hero.pos))[0] }
  private science(d: Site) {
    this.laser.setEnabled(false); this.snd.loop('laser', false); this.S.sci.push(d.id); this.S.sp += d.sp; this.snd.ok(); P.find(this.hud, { ...d, spec: d.id === 'probe' ? [] : d.spec, seed: d.x, click: () => this.snd.click() })
    if (this.S.sci.length === SITES.length) this.hud.award([['scan', '6/6'], 'drop', 'star'])
  }
  private pickSpot() {
    if (this.mode !== 'walk' || this.frozen) return null; let best: Spot | null = null, bd = 1e9; const busy = !!(this.build || this.cable)
    for (const s of busy ? this.spots.filter(s => s.id === 'climb') /* 扛著東西掉進裂縫也爬得出來 */ : [...this.spots, ...(this.step.spots?.(this) ?? [])]) { if (!s.ok()) continue; const p = s.p(), d = Math.hypot(p.x - this.hero.pos.x, p.z - this.hero.pos.z); if (d > s.r) continue; const k = d / s.r - (s.pri ?? 0); if (k < bd) { bd = k; best = s } } return best
  }
  /** 站著不動 3 秒就自己放下；第一塊太陽能板就算一直跑，7 秒也會放。自由建造時位置是玩家自己挑的，不代放 */
  private autoPlace(dt: number) {
    const b = this.build!; if (b.ok || this.step.id === 'free' || this.hud.popping) { b.idle = 0; return 0 } const calm = this.hero.vel.length() < .5 && this.hero.grounded && this.idleLook > .3
    b.idle = calm ? b.idle + dt : 0; b.sum += dt; return Math.max(b.idle / 3, this.S.step < 3 ? b.sum / 7 : 0)
  }
  /** 這個互動點是不是現在該做的事：是的話，動作鈕換到大拇指的位置 */
  private mainAct(s: Spot, g = this.goal()) { return !NAG.has(s.id) && (g ? Math.hypot(s.p().x - g.x, s.p().z - g.z) < 4 || (s.pri ?? 0) > 0 : s.id !== 'rover') }
  private dwell = 0; private dwId = ''
  private interact(dt: number, held: boolean, tap: boolean) {
    const h = this.hud
    if (this.build && !this.pit()) { const k = this.autoPlace(dt); h.action({ icon: 'build', label: '放下' }, k, null, 2); if (tap || k >= 1) this.place(); return }
    if (this.mode === 'drive') { const f = this.rover.flipped > .8, slow = Math.abs(this.rover.speed) < 2.2, rp = this.rover.root.position; this.stuckT = Math.abs(rp.z - 25.5) < 3 && Math.abs(rp.x - 6) < 46 && rp.y < this.w.terrain.height(rp.x, 18) - .6 ? this.stuckT + dt : 0; if (this.stuckT > 1.5) { h.action({ icon: 'turn', label: '拉上來' }); if (tap) { this.stuckT = 0; const z = this.rover.fwd.z > 0 ? 32 : 18, g = Math.atan2(this.rover.fwd.x, this.rover.fwd.z); this.rover.teleport(V3(rp.x, this.w.terrain.height(rp.x, z) + 1.1, z), g); this.snd.thud(.8) } return } h.action(f ? { icon: 'turn', label: '翻正' } : slow ? { icon: 'exit', label: '下車' } : null); if (tap && f) { this.rover.right(); this.snd.thud(.6) } else if (tap && slow) this.leave(); return }
    if (this.mode === 'mini') return   // 小遊戲自己管動作鈕；這裡清掉的話，手指按住會每一格都被放開
    if (this.mode !== 'walk') { h.action(null); return }
    const s = this.pickSpot(); if (s?.id !== this.cur?.id) { if (this.cur?.tick) { this.laser.setEnabled(false); this.snd.loop('laser', false); this.snd.loop('brush', false) } this.hold = 0 } this.cur = s; this.hero.reachT = 0
    if (s && s.id !== this.dwId) { this.dwId = s.id; this.dwell = 0 } if (!s) { this.dwell = Math.max(0, this.dwell - dt * .5); h.action(null); this.holdId = ''; return } const big = this.mainAct(s) ? 1 : 0, lab = typeof s.label === 'function' ? s.label() : s.label
    const car = s.id === 'rover', own = (big || car) && !this.run && !this.paused && this.step.m < 3 && (car ? this.step.m === 2 && this.step.id !== 'drill' && this.waited : !!this.step.spots); this.dwell = own && !(held && s.hold) ? this.dwell + dt : 0; const D = car ? 1.2 : 1.3
    if (this.dwell > D) { this.dwell = this.hold = 0; this.holdId = ''; this.snd.click(); s.run(); return }
    if (!s.hold) { h.action({ icon: s.icon, label: lab }, this.dwell / D, null, big); if (tap) { this.snd.click(); s.run() } return }
    if (tap) { this.holdId = s.id; if (s.hold >= .9 && this.hold < .08) { const z = .40 + Math.random() * .22; this.sweet = [z, z + Math.min(.26, .42 / s.hold)] } } const on = held && this.holdId === s.id
    // 甜蜜點：圓圈跑到亮綠色那段時放手，直接完成；沒抓到也不會怎樣，再按住接著做
    if (this.wasOn && !on && s.hold >= .9 && this.hold >= this.sweet[0] && this.hold <= this.sweet[1]) {
      this.wasOn = false; this.hold = 0; this.holdId = ''; this.hero.reachT = 0; if (s.tick) { this.laser.setEnabled(false); this.snd.loop('laser', false); this.snd.loop('brush', false) } this.neat++; this.snd.chain(Math.min(6, this.neat)); if (this.run) this.run.time = Math.max(0, this.run.time - 2); this.hud.toast(ic('check', this.neat > 1 ? `×${this.neat}` : '', 'y') + (this.run ? ic('clock', '−2', 'y') : '')); s.run(); return
    }
    if (this.wasOn && !on && this.hold > .08) this.neat = 0; this.wasOn = on
    if (on) { this.hold += dt / s.hold; this.hero.reachT = 1; const p = s.p(), dx = p.x - this.hero.pos.x, dz = p.z - this.hero.pos.z; if (Math.hypot(dx, dz) > .3) this.hero.yaw += wrap(Math.atan2(dx, dz) - this.hero.yaw) * Math.min(1, dt * 6); s.tick?.(this.hold, dt) } else { if (this.hold > 0 && s.tick) { this.laser.setEnabled(false); this.snd.loop('laser', false); this.snd.loop('brush', false) } this.hold = Math.max(0, this.hold - dt * .8) }
    h.action({ icon: s.icon, label: lab }, Math.min(1, Math.max(this.hold, this.dwell / D)), s.hold >= .9 && (on || this.hold > .02) ? this.sweet : null, big); if (this.hold >= 1) { this.hold = 0; this.holdId = ''; this.wasOn = false; this.hero.reachT = 0; h.input.actHeld = false; s.run() }
  }

  // ── 車 ──
  enter() { if (this.mode !== 'walk') return; this.footN = this.footT < 25 ? this.footN : 0; this.mode = 'drive'; const a = this.hero; a.pose = 'drive'; a.seatM = this.seat; a.ctl.setPosition(V3(0, -300, 0)); this.rover.driven = true; this.hud.mode(true); this.yaw = Math.atan2(this.rover.fwd.x, this.rover.fwd.z); this.pitch = .16; this.snd.clunk(); this.idleLook = 9 }
  leave(force = false) {
    if (this.mode !== 'drive') return; const p = this.rover.root.absolutePosition, r = this.rover.root.getDirection(Vector3.Right()), T = this.w.terrain, a = this.hero; this.mode = 'walk'; this.footT = 0; this.footN++; a.pose = 'move'; this.rover.driven = false; this.rover.throttle = 0; this.hud.mode(false); this.hud.speed(null); this.hud.gesture(''); if (force) return
    const q = [-2.3, 2.3].map(k => V3(p.x + r.x * k, 0, p.z + r.z * k)).sort((u, v) => Math.abs(T.height(u.x, u.z) - p.y) - Math.abs(T.height(v.x, v.z) - p.y))[0]; q.y = T.height(q.x, q.z); a.teleport(q, this.yaw); this.snd.step(1)
  }

  // ── 面板 ──
  private halt(on: boolean) { this.paused = on; this.snd.loop('drill', false) }
  pause() {
    if (this.paused || this.mode === 'title' || this.dead || this.hud.veil) return; this.halt(true); this.snapshot(true)
    P.pause(this.hud, { ...this.audio(), day: !!this.run, resume: () => this.halt(false), rescue: () => { this.halt(false); this.rescue() }, retry: () => { this.halt(false); this.retry() }, quit: () => { this.halt(false); if (this.run) this.endDay(); else this.toTitle() } })
  }
  private audio(): P.VolO { return { vol: this.snd.vol, mus: this.snd.mus, voc: this.snd.hasVoice ? this.snd.voc : -1, click: this.hud.click, sound: (v, m, c) => { this.snd.volume(v, m, c); localStorage.setItem('mars-base.snd', JSON.stringify([v, m, this.snd.voc])) } } }
  /** Android 返回鍵：有面板先關面板，沒有就暫停；已在標題則離開 */
  back(): boolean { if (this.mode === 'title') { const c = this.hud.veil?.querySelector<HTMLElement>('.cx'); c?.click(); return !!c } const v = this.hud.veil; if (v && this.paused) { const b = [...v.querySelectorAll<HTMLElement>('.go')], r = v.querySelector<HTMLElement>('#pr') ?? v.querySelector<HTMLElement>('.cx') ?? v.querySelector<HTMLElement>('#eh') ?? (b.length === 1 ? b[0] : null); r?.click() } else this.pause(); return true }
  openMap() { if (this.paused || this.mode === 'title' || this.mode === 'cine' || this.dead || this.hud.veil) return; if (this.cave.on) { this.hud.toast(ic('map', '', 'n') + ic('beacon', '', 'y')); return } this.halt(true); const p = this.hero.pos, r = this.rover.root.absolutePosition, g = this.wpt?.p ?? this.step.at?.(this); P.map(this.hud, { me: [p.x, p.z, this.mode === 'drive' ? Math.atan2(this.rover.fwd.x, this.rover.fwd.z) : this.hero.yaw], rover: this.S.rover.free ? [r.x, r.z] : null, goal: g ? [g.x, g.z] : null, goalI: this.markIcon(g), box: this.S.crate && !this.S.flags.box2 ? HOME.box2 : null, wp: !!this.wpt, go: this.run ? null : (x, z, i) => this.setWay(x, z, i), pit: this.S.step >= 29 || this.cave.on, pad: this.S.step >= 25, sci: this.S.sci, sol: this.S.sol, hour: this.w.atmo.hour, close: () => this.halt(false) }) }
  private powerNow() { const r = this.rover, p = r.root.absolutePosition; return { hour: this.w.atmo.hour, storm: this.w.atmo.storm, car: Math.hypot(p.x, p.z) < 26 && r.battery < r.cap - .05 ? LOADS.charge : 0 } }
  openPower(cb?: () => void) { if (!this.S.flags.power || this.paused || this.mode === 'title' || this.mode === 'cine' || this.dead || this.hud.veil) return; this.halt(true); const sn = this.snd
    power(this.hud, this.S.sim, { ...this.powerNow(), click: this.hud.click, sound: k => k === 'dead' ? sn.powerDown() : k === 'ok' ? sn.pick() : (sn.clunk(), k === 'on' && sn.chain(2)), done: () => { this.halt(false); this.S.flags.panel = (this.S.flags.panel ?? 0) + 1; cb?.() } })
  }
  openHab() {
    const S = this.S, night = this.w.atmo.hour > 17.5 || this.w.atmo.hour < 7, calm = this.w.atmo.stormTarget < .3; this.inHab = true; this.halt(true); const out = () => { this.inHab = false; this.halt(false) }, sup = !!S.flags.tower && S.step >= 25, np = nextProj(S.proj), dy = this.dayOpen && S.step !== 8 && S.step !== 9
    P.pick(this.hud, '', [
      { i: night ? 'moon' : 'clock', t: night ? '睡覺' : '休息', off: !calm || this.step.sleep === false }, { i: 'bolt', t: '電力' },
      ...(sup ? [{ i: 'build', t: '建造', d: np ? ic(np.icon) + ic('sci', `${S.sp}/${np.sp}`, S.sp >= np.sp ? 'y' : '') : ic('check', '', 'y') }] : []),
      ...(dy ? [{ i: 'star', t: '今天', d: ic(TYPES[this.today().type].i, TYPES[this.today().type].n) }] : []),
    ], i => { out(); const id = ['sleep', 'power', ...(sup ? ['proj'] : []), ...(dy ? ['day'] : [])][i]; S.sim.suitO2 = Math.max(S.sim.suitO2, Math.min(1 + .5 * (S.sim.up.tank ?? 0), S.sim.suitO2 + S.sim.o2 / .9)); if (id === 'sleep') this.sleep(night ? ((31 - this.w.atmo.hour) % 24) : 3); else if (id === 'power') this.openPower(); else if (id === 'proj') this.openProj(); else this.openDays() }, out)
  }
  /** 縮時：睡覺或等待。鏡頭固定看溫室或基地，時間飛快 */
  sleep(hours: number, cb?: () => void) {
    const gh = this.view('greenhouse'), end = this.w.atmo.hour + hours, T = this.w.terrain; this.frozen = true; this.inHab = true; this.hero.setVisible(false); this.hud.show(false); const sec = clamp(hours * .85, 4, 11), a = gh && this.S.sim.planted ? [gh.world(.1, 1.72, -2.6), gh.world(-.15, 1.5, -1.6), gh.world(-1.1, .8, 1.2), gh.world(-1.3, .8, 1.6)] : [V3(17, T.height(17, -19) + 4, -19), V3(13, T.height(13, -20) + 5, -20), V3(0, 2.4, 0), V3(0, 2.8, 0)]
    this.rate = hours / sec; this.play([{ d: sec, p0: a[0], p1: a[1], l0: a[2], l1: a[3] }], () => { this.rate = RATE; void end; this.frozen = false; this.inHab = false; this.hero.setVisible(true); this.hud.show(true); const T2 = this.w.terrain; this.hero.teleport(V3(.2, T2.height(.2, -8), -8), Math.PI); this.yaw = Math.PI; this.S.sim.suitO2 = Math.max(this.S.sim.suitO2, .95); this.S.sim.suitPow = 1; this.S.flags.slept = (this.S.flags.slept ?? 0) + 1; cb?.() }, false)
  }
  rescue() { if (this.cave.on) { this.hero.teleport(this.cave.toWorld(3.4, 2.6, .05), 0); this.yaw = 0; return } if (this.mode === 'drive') this.leave(true); this.endCam(); const h = HOME.hero, T = this.w.terrain, r = HOME.rover; this.hero.teleport(V3(h[0], T.height(h[0], h[1]), h[1]), h[2]); const near = Math.hypot(this.rover.root.position.x, this.rover.root.position.z) < 25; if (!near && this.S.rover.free) this.rover.teleport(V3(r[0], T.height(r[0], r[1]) + 1, r[1]), r[2]); this.yaw = h[2] }
  endCam() { this.camFix = null }

  // ── 過場 ──
  play(shots: Shot[], cb: () => void, skippable = true) { this.cineQ = { shots, i: 0, t: 0, cb }; this.busy = skippable ? .6 : 1e9; this.skippable = skippable; (this as any)._back = this.mode === 'drive' ? 'drive' : 'walk'; this.mode = 'cine'; this.hud.show(false); this.hud.cinema(true, shots[0].cap ?? '', skippable); this.hud.action(null) }
  private skippable = true
  /** 點一下就整段跳完，直接可以玩 */
  private skip() { const q = this.cineQ; if (q && this.busy <= 0) { q.t = 0; q.i = q.shots.length; this.busy = .4; this.nextShot() } }
  private nextShot() { const q = this.cineQ!; if (q.i < q.shots.length) { this.hud.cinema(true, q.shots[q.i].cap ?? '', this.skippable); return } this.cineQ = null; this.mode = (this as any)._back; this.hud.cinema(false); this.hud.show(true); this.camP.set(1e6, 0, 0); q.cb() }
  startMini(m: Mini) { if (!m.btn) this.hud.action(null); document.querySelector('#hud')!.classList.add('mini'); document.querySelector('#hud')!.classList.toggle('joy', !!m.joy); this.mini = m; this.mode = 'mini'; m.start(this) }
  endMini() { document.querySelector('#hud')!.classList.remove('mini'); this.mini?.end?.(); this.mini = null; this.camFix = null; this.mode = 'walk'; this.hud.gauge(null); this.hud.gesture(''); this.hero.reachT = 0 }

  // ── 每影格 ──
  frame(dt: number) {
    const { w, hud: h, hero: a, rover: r } = this, A = w.atmo; const real = dt; dt = Math.min(.05, dt); h.tick(dt); this.stock(dt)
    if (!this.paused) { const n = this.speedup; for (let i = 0; i < n; i++) this.play1(dt, i === n - 1) } else { h.input.flush() }
    if (this.later.length && this.booted && ++this.laterT % 4 === 0) void this.later.shift()!()
    for (const v of this.sites) { const c = w.cam.position, on = !this.cave.on && Math.hypot(v.pos.x - c.x, v.pos.z - c.z) < 110; if (v.root.isEnabled() !== on) v.root.setEnabled(on) }   // 遠到看不清的科學點先不畫
    this.trail(this.paused ? 0 : dt); this.rebatch(); this.pad.update(this.t, Math.max(A.k[3], A.k[0])); this.extras.update(this.paused ? 0 : dt, Math.max(A.k[3], A.k[0])); this.lander?.update(0, w.cam.position); for (const v of this.views.values()) v.near(Math.hypot(v.m.x - w.cam.position.x, v.m.z - w.cam.position.z))
    this.camera(dt); w.env(this.paused ? 0 : dt, this.mode === 'cine' || this.mode === 'title' ? this.camL : a.pos)
    const dl = this.mode === 'drive' ? this.rover.lampL : a.lamp, L = (this.mode === 'drive' ? this.rover.lights : a.lampOn) ? new Vector4(dl.pos.x, dl.pos.y, dl.pos.z, this.mode === 'drive' ? 24 : 14) : null; w.dust.update(this.paused ? 0 : dt, w.cam.position, A.storm, L, dl.dir); w.tracks.update(w.cam.position); this.ui(dt); w.solidNear(a.pos, r.root.absolutePosition)
    this.gov.tick(real, () => { if (w.qi > 0) { w.qi--; return true } return false }, () => { w.scale = this.gov.scale; w.apply() })
  }
  private play1(dt: number, last: boolean) {
    const { w, hud: h, hero: a, rover: r, S } = this, A = w.atmo, I = h.input; this.t += dt; this.saveT += dt; this.stepT += dt; this.busy -= dt
    const inp = I.read(), live = this.mode !== 'title' && !this.dead
    // 時間與天色
    const dH = dt * this.rate * (this.mode === 'title' ? .12 : 1); A.hour += dH; if (A.hour >= 24) { A.hour -= 24; S.sol++ }
    const base = [...this.views.values()], near = (p: Vector3, d: number) => Math.hypot(p.x - a.pos.x, p.z - a.pos.z) < d, oxy = this.view('oxy'), home = !this.cave.on && (near(HOME.door, 5) || near(V3(0, 0, 0), 5.5))
    const rp = r.root.absolutePosition, rNear = Math.hypot(rp.x, rp.z) < 26, charging = !!S.flags.power && rNear && r.battery < r.cap - .05 && !r.driven && (A.sun.y > .05 || S.sim.battery > cap(S.sim) * .5)
    const e: Env = { sunY: A.sun.y, direct: A.direct, storm: A.storm, outT: this.cave.on ? -58 : outTemp(A.hour, A.storm), charging, inHab: this.inHab, nearO2: !!oxy?.m.ok && !!oxy.m.linked && (home || near(oxy.root.position, 4.2)) || (this.cave.on && near(this.cave.tank, 4.5)), exert: a.exert }
    if (live) {
      let left = dH; const s = S.sim; while (left > 1e-7) { const q = Math.min(.1, left); this.simRes.net = stepSim(s, e, q).net / q; left -= q } this.power = !!S.flags.power && !s.dead.length && !this.blackout
      stepSuit(s, e, dt * (this.step.gentle ?? 1) * (this.frozen || this.mode === 'cine' || this.mode === 'mini' ? .25 : 1)); if (S.step < 6) s.suitO2 = Math.max(.07, s.suitO2)
      if (this.step.m === 2 || this.step.id === 'battery') s.battery = Math.max(s.battery, .3)   // 出遠門、還沒裝電池櫃時不讓基地先停電
      if (this.run && this.run.d.type !== 'repair') s.battery = Math.max(s.battery, 3)   // 出任務時基地由阿塔顧著，不會停電打斷
      if (S.flags.power && s.dead.length && !this.blackout) { this.blackout = 18; this.snd.powerDown(); h.say('阿塔', '停電了！') } if (this.blackout) { this.blackout = Math.max(0, this.blackout - dt); if (!this.blackout) { s.battery = Math.max(s.battery, 1.6); s.on.green = s.on.charge = s.on.oxy = false; this.snd.powerUp() } }
      if (s.health <= 0 && this.mode !== 'cine') this.die(s.suitO2 <= 0 ? '氧氣用完了' : '太冷了'); if (S.flags.power) S.score.min = Math.min(S.score.min, s.battery)
      if (s.suitO2 < .2 && this.t - this.lowSaid > 45 && this.mode !== 'cine') { this.lowSaid = this.t; this.snd.beep(2); h.toast(ic('o2', Math.round(s.suitO2 * 100) + '%', 'n')) }
    }
    // 操作
    const sens = .0042 * (I.touch ? 1.25 : 1); if (this.mode !== 'mini' && live) { if (I.lx || I.ly) this.idleLook = 0; else this.idleLook += dt; this.yaw = wrap(this.yaw + I.lx * sens); this.pitch = clamp(this.pitch + I.ly * sens * .8, -.75, 1.05); this.dist = clamp(this.dist + I.zoom * .5, 2.4, 9) }
    const wish = V3(0, 0, 0); if (this.mode === 'walk' && !this.frozen && live) { const c = Math.cos(this.yaw), s = Math.sin(this.yaw); wish.set(I.mx * c + I.my * s, 0, -I.mx * s + I.my * c); const m = wish.length(); if (m > .01) { wish.scaleInPlace(Math.min(1, m * 1.5) / m); const g = this.step.m === 1 && !this.run ? this.goal() : null; if (g) { const k = S.step < 2 ? .7 : .6; this.assist(wish, g, k + (1 - k) * this.tug, 1.9 + this.tug * 1.3); this.unjam(wish, g, dt) } this.leash(wish, dt); this.gale.walk(wish) } } /* 不用推到底也走得快 */  const jets = S.sim.up.jets ? 1 : 0; if (a.grounded) a.jets = jets * 1.1
    if (this.hold > 0) wish.scaleInPlace(.0); a.lookYaw = this.yaw; a.lookPitch = this.pitch; const jump = this.mode === 'walk' && live && !this.frozen && (I.jump || (jets > 0 && inp.jumpHeld && !a.grounded)); a.move(dt, wish, inp.run, jump, 1)
    if (this.mode === 'drive' && live) { r.driven = true; r.throttle = I.my; r.steer = I.mx; r.brake = inp.brake || (I.my * r.speed < -.8) ? 1 : Math.abs(I.my) < .05 ? .22 : 0; a.steerIn = I.mx; r.jet = inp.jet && r.up.y > .3
      if (r.jet && r.jetK > .5) this.jolt(.05 + .10 * r.jetK); if (r.drift > this.driftT) this.driftT = r.drift; else if (this.driftT > 0 && r.drift <= 0) { if (this.driftT > .9) { this.hud.toast(ic('turn', this.driftT.toFixed(1), 'y')); this.snd.chain(3) } this.driftT = 0 }
      if (!S.flags.jetTip) { if (r.jet) S.flags.jetTip = 1; h.gesture(!r.jet && r.tank > .4 && Math.abs(r.speed) > 5 && this.busy <= 0 ? 'jet' : '') }
    } else if (this.valet) this.park(dt); else if (!live || !this.chase(dt)) { r.driven = false; r.jet = false }
    this.snd.loop('jet2', r.jetK > .06 && this.mode === 'drive', r.jetK * .8, 1)
    r.update(dt, live ? dH : 0, A.sun, A.direct, A.k[3], charging && S.sim.on.charge && this.power ? 1.4 : 0); if (r.impact > .35 && last) { this.snd.thud(Math.min(1, r.impact)); this.shake = Math.max(this.shake, r.impact * .8); r.impact *= .3 }
    if (this.mode === 'drive' && live) { if (I.jump && this.S.load === 2 && r.hop()) { this.snd.chain(2); this.jolt(.2) } if (r.air >= 6) this.airT += dt; else { if (this.airT > .9 && r.up.y > .5) { this.hud.toast(ic('jump', this.airT.toFixed(1), 'y')); r.gain(.10 + .16 * this.airT); this.snd.land(3.2); this.jolt(.7); for (let i = 0; i < 26; i++) { const q = i / 26 * TAU, p = r.root.absolutePosition; w.dust.puff(p.x + Math.cos(q) * 1.2, w.terrain.surface(p.x, p.z) + .1, p.z + Math.sin(q) * 1.6, Math.cos(q) * 3, .6 + Math.random(), Math.sin(q) * 3, { s: .5, gs: 1.6, a: .26, life: 1.6 }) } } this.airT = 0 } }
    this.pitGuard(); const CV = this.cave; CV.update(dt, a.pos, a.grounded, A.k[1] * (1 - A.k[0]), (p, first) => { if (first) { this.snd.crack(.5); w.dust.step(p, .8) } else { this.snd.crack(1); this.jolt(.35); for (let i = 0; i < 14; i++) w.dust.puff(p.x + (Math.random() - .5) * 2.4, p.y, p.z + (Math.random() - .5) * 2.4, (Math.random() - .5) * 1.5, .4 + Math.random(), (Math.random() - .5) * 1.5, { s: .3, gs: .9, a: .26, life: 1.5, g: 1.6 }) } })
    if (this.mate.here && !CV.on) this.mate.think(dt, a.pos, () => (this.S.flags.mate ?? 0) >= 3 ? this.job() : null)
    this.fill.on = CV.on || (this.dim && this.mode !== 'title'); this.fill.power = CV.on ? .55 : 0.25; if (this.fill.on) this.fill.pos.copyFrom(a.pos).addInPlaceFromFloats(-Math.sin(this.yaw) * 1.6, 2.4, -Math.cos(this.yaw) * 1.6); a.lampK = CV.on ? 2.1 : 1   /* 天黑時背後補一點光，人不會只剩黑影 */
    GL.frost = this.run ? this.run.frost : smooth(4, 6.4, A.hour) * (1 - smooth(8, 9.8, A.hour)) * .6 * (1 - A.storm); r.ice = GL.frost > .8 ? .74 : 1
    a.animate(dt); this.crate.update(dt); this.crate2.update(dt); if (live) this.boxes(); if (this.build) this.ghost(dt); if (this.cable) this.cableTick(dt)
    this.interact(dt, inp.actHeld, I.act); this.mini?.update(this, dt, inp.actHeld)
    if (this.cineQ) { const q = this.cineQ; q.t += dt; if (q.t >= q.shots[q.i].d) { q.t = 0; q.i++; this.nextShot() } }
    if (this.pend && !this.cineQ && !this.frozen && live) this.begin(); else if (live && !this.pend && this.mode !== 'cine' && !this.frozen) { this.step.tick?.(this, dt); if (this.step.done(this)) this.goto(S.step + 1) }
    if (live) this.coach(dt); this.friend(dt, live); this.gale.update(dt, live); this.wonder.update(dt, live && (this.mode === 'walk' || this.mode === 'drive') && !this.frozen && !this.build && !h.popping && I.busy)
    // 基地外觀
    const sy = Math.atan2(A.sun.x, A.sun.z), night = Math.max(A.k[3], A.k[0]); for (const v of base) { const k = v.m.kind, sys = k === 'oxy' ? 'oxy' : k === 'greenhouse' ? 'green' : k === 'tower' ? 'tower' : null, lit = this.power && v.m.linked && v.m.ok && (!sys || S.sim.on[sys]) || (k === 'greenhouse' && !v.m.linked); v.update(dt, this.t, S.sim, lit, night, sy, this.mode === 'walk' ? a.pos : null) }
    // 天黑或沙塵很濃時自動開燈，玩家仍可自己關
    if (this.cave.on) r.lights = false; else { const dim = A.sun.y < .17 || A.storm > .55; if (dim !== this.dim) { this.dim = dim; a.lampOn = dim; r.lights = dim } }
    // 晴朗的夜裡偶爾有流星
    if (A.k[3] > .6 && A.storm < .2 && !this.cave.on && !this.run && live) { this.skyT -= dt; this.sky ??= new Shower(this, Math.random() * TAU); if (this.skyT < 0) { this.skyT = 7 + Math.random() * 26; const g = this.yaw + (Math.random() - .5) * 2, d = 240 + Math.random() * 200; this.sky.drop(a.pos.x + Math.sin(g) * d, a.pos.z + Math.cos(g) * d, 0, 2.6) } this.sky.update(dt) } else if (this.sky) { this.sky.dispose(); this.sky = null }
    // 塵捲風
    this.devT -= dt; if (this.devT < 0 && live) { this.devT = 38 + Math.random() * 40; if (A.sun.y > .3 && A.storm < .15 && !this.cave.on) { const g = Math.random() * TAU, d = 90 + Math.random() * 130; this.devil(a.pos.x + Math.cos(g) * d, a.pos.z + Math.sin(g) * d) } } for (let i = w.dust.devils.length - 1; i >= 0; i--) { const d = w.dust.devils[i]; if (d.life > d.ttl) { w.dust.devils.splice(i, 1); continue } for (const v of base) if (v.m.kind === 'solar' && Math.hypot(v.m.x - d.x, v.m.z - d.z) < d.r + 7) v.m.dust = Math.max(.02, v.m.dust - dt * .25) }
    // 聲音
    this.snd.update({ exert: a.exert, o2: S.sim.suitO2, storm: A.storm, speed: this.mode === 'drive' ? r.speed : 0, power: Math.abs(r.throttle), air: r.air, driving: this.mode === 'drive', helmet: this.fp, inside: this.inHab || this.cave.on, quiet: this.mode === 'title' || this.mode === 'cine' }); this.snd.alarm(dt, live && (S.sim.suitO2 < .1 || this.blackout > 0)); this.music()
    I.flush()
  }
  power = false; private dim = false
  /** 掉進天窗坑：有繩索就順勢下去，沒有就拉回坑邊；車子一律用絞盤拉上來 */
  private pitGuard() {
    if (this.cave.on || this.frozen) return; const y = this.w.terrain.pitY, a = this.hero.pos, r = this.rover.root.absolutePosition; if (Math.hypot(r.x - PIT[0], r.z - PIT[1]) < 11 && r.y < y - 3) { const x = PIT[0] + 19, z = PIT[1] - 9; this.rover.teleport(V3(x, this.w.terrain.surface(x, z) + 1.1, z), 2.2); this.snd.thud(1); this.hud.toast(ic('rope') + ic('turn', '', 'y')) }
    if (this.mode === 'walk' && Math.hypot(a.x - PIT[0], a.z - PIT[1]) < 9.6 && a.y < y - 5) { if (this.S.flags.rope && !this.run) this.fade(() => this.dive(this.cave.toWorld(3.4, 2.6), 0)); else { const q = V3(PIT[0] + 14.5, 0, PIT[1] + 2); q.y = this.w.terrain.surface(q.x, q.z); this.hero.teleport(q, 1.57); this.hud.toast(ic('rope', '?', 'n')) } }
  }
  private music() { const A = this.w.atmo, home = Math.hypot(this.hero.pos.x, this.hero.pos.z) < 40; this.snd.play(this.cave.on ? 'cave' : this.mini instanceof LandMini ? 'land' : this.run && !home && this.mode !== 'title' ? 'rally' : A.stormTarget > .3 ? 'storm' : this.mode === 'title' ? 'explore' : home && this.S.flags.power ? (this.S.flags.mate ?? 0) >= 2 && (this.S.flags.mate === 2 || this.S.sol % 3) ? 'home' : 'base' : 'explore') }
  devil(x: number, z: number, vx?: number, vz?: number) { const a = Math.random() * TAU, v = 3 + Math.random() * 3; this.w.dust.devils.push(new Devil(x, z, 55 + Math.random() * 70, 2.6 + Math.random() * 2.4, vx ?? Math.cos(a) * v, vz ?? Math.sin(a) * v, vx === undefined ? 60 : 34)) }
  /** 走到箱子旁邊就自己打開，不用對準也不用按住 */
  private boxes() {
    if (this.mode !== 'walk' || this.cave.on || this.run) return; const S = this.S, h = this.hero.pos, open = (c: Crate) => { c.openT = 1; this.snd.hiss(.6); this.snd.clunk(); this.snd.chain(5); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; this.w.dust.puff(c.x + Math.cos(a) * .9, this.w.terrain.height(c.x, c.z) + .2, c.z + Math.sin(a) * .9, Math.cos(a) * 1.4, .5, Math.sin(a) * 1.4, { s: .3, gs: .9, a: .2, life: 1.2 }) } }, by = (c: Crate) => c.on && Math.hypot(c.x - h.x, c.z - h.z) < 4.4
    if (!S.crate && S.step < 2 && by(this.crate)) { S.crate = true; S.flags.near = 1; open(this.crate); this.hud.award(['box', 'sun']) } else if (S.crate && !S.flags.box2 && by(this.crate2)) { S.flags.box2 = 1; S.sp += 3; open(this.crate2); this.hud.award(['box', ['sci', '+3']]) }
  }
  private ghost(dt: number) {
    const b = this.build!, I = INFO[b.kind], T = this.w.terrain, m = b.view.m, h = this.hero.pos; b.t -= dt
    if (b.t <= 0) { b.t = .1; b.ok = ''; for (const [a, e] of SNAP) { const d = I.r + 2.8 + e, x = h.x + Math.sin(this.yaw + a) * d, z = h.z + Math.cos(this.yaw + a) * d, no = this.siteCheck(b.kind, x, z); if (!no || !(a || e)) { m.x = x; m.z = z } if (!no) { b.ok = ''; break } b.ok ||= no } }
    if (b.x > 1e8) { b.x = m.x; b.z = m.z } const k = Math.min(1, dt * 14); b.x += (m.x - b.x) * k; b.z += (m.z - b.z) * k; m.yaw = b.kind === 'solar' ? 0 : b.kind === 'greenhouse' ? Math.atan2(b.x, b.z) : this.yaw; b.view.place(b.x, b.z, m.yaw); b.view.preview(Math.max(this.w.atmo.k[3], this.w.atmo.k[0], this.dim ? .75 : 0)); b.ring.position.set(b.x, T.height(b.x, b.z) + .16, b.z); b.ring.material = b.ok ? this.noM : this.okM
  }
  private camera(dt: number) {
    const { cam, terrain: T, atmo } = this.w, a = this.hero; this.shake *= Math.exp(-dt * 5); const sx = Math.sin(this.t * 47) * this.shake * .05, sy = Math.sin(this.t * 61) * this.shake * .06, gust = atmo.storm * .012, look = this.camL; let fov = .82; if (this.mode === 'title' || this.cineQ || this.camFix || this.fp) GL.cut[3] = 0
    if (this.mode === 'title' && this.peek) { cam.position.copyFrom(this.peek[0]); look.copyFrom(this.peek[1]); this.aim(look); cam.fov = .8; a.setVisible(true); return }
    if (this.mode === 'title' && this.tview) { const v = this.tview, k = Math.sin(this.t * .16) * .9; cam.position.copyFrom(v.p).addInPlace(v.r.scale(k)); cam.position.y = Math.max(cam.position.y, T.height(cam.position.x, cam.position.z) + 1.2) + Math.sin(this.t * .11) * .12; look.copyFrom(v.l); this.aim(look); cam.fov = .74; a.setVisible(true); return }
    if (this.mode === 'title') { const t = this.t * .035, R = 1; const p = V3(6.9 + Math.sin(t) * R, 0, -14.6 + Math.cos(t * .8) * .8); p.y = T.height(p.x, p.z) + 1.35 + Math.sin(t * .6) * .15; cam.position.copyFrom(p); look.set(-2.5, 2.05, -7.2); this.aim(look); cam.fov = .74; a.setVisible(true); return }
    if (this.cineQ) { const q = this.cineQ, s = q.shots[q.i], u = clamp(q.t / s.d, 0, 1), e = u * u * (3 - 2 * u); Vector3.LerpToRef(s.p0, s.p1, e, cam.position); Vector3.LerpToRef(s.l0, s.l1, e, look); cam.position.y = Math.max(cam.position.y, T.height(cam.position.x, cam.position.z) + .35); this.aim(look); cam.fov = s.fov ?? .72; a.setVisible(!this.inHab); return }
    if (this.camFix) { const c = this.camFix, k = Math.min(1, dt * (c.k ?? 4.5)); if (this.camP.x > 1e5) this.camP.copyFrom(cam.position); Vector3.LerpToRef(cam.position, c.p, k, cam.position); Vector3.LerpToRef(look, c.l, k, look); this.aim(look); cam.fov += ((c.fov ?? .7) - cam.fov) * k; a.setVisible(!c.solo && Vector3.Distance(cam.position, a.pos) > 1.6); return }
    let pt = this.pitch + (this.fp ? 0 : this.lift); const f = V3(Math.sin(this.yaw) * Math.cos(pt), -Math.sin(pt), Math.cos(this.yaw) * Math.cos(pt)), rt = V3(Math.cos(this.yaw), 0, -Math.sin(this.yaw)), drive = this.mode === 'drive'
    if (drive && this.idleLook > 1.1) { const g = Math.atan2(this.rover.fwd.x, this.rover.fwd.z), k = clamp(Math.abs(this.rover.speed) / 4, 0, 1); this.yaw = wrap(this.yaw + wrap(g + (this.rover.speed < -1 ? 0 : 0) - this.yaw) * Math.min(1, dt * 2.6 * k)); this.pitch += (.15 - this.pitch) * dt * k }
    // 鏡頭被岩壁擠到貼著後腦時，自己換成頭盔視角；後面空出來再換回去
    if (this.fp && this.tight >= 0) { this.roomT = this.mode === 'walk' && this.reach(a.pos.add(V3(rt.x * .42, 1.62, rt.z * .42)), this.yaw, this.pitch, 2.8, this.cave.on ? 3 : 8) < 2.4 ? 0 : this.roomT + dt; if (this.roomT > .4) { this.fp = false; this.tight = 0; this.camP.set(1e6, 0, 0); this.zoomD = .9; this.lift = 0; pt = this.pitch } }
    if (this.fp) { const hd = a.n.head; hd.computeWorldMatrix(true); const p = hd.absolutePosition; cam.position.set(p.x + f.x * .06, p.y + .15, p.z + f.z * .06); if (!this.camP || this.camP.x > 1e5) this.camP.copyFrom(cam.position); look.copyFrom(cam.position).addInPlace(f.scale(10)); cam.rotation.set(this.pitch + sy, this.yaw + sx, 0); cam.fov += (.95 - cam.fov) * Math.min(1, dt * 6); a.setVisible(false); return }
    a.setVisible(true); const base = drive ? this.rover.root.absolutePosition.add(V3(0, 1.75, 0)) : a.pos.add(V3(0, 1.62, 0)); if (this.camP.x > 1e5) { this.camP.set(0, 0, 0); this.tgt.copyFrom(base) } const lag = Math.min(1, dt * (drive ? 12 : 14)); this.tgt.x += (base.x - this.tgt.x) * Math.min(1, dt * 22); this.tgt.z += (base.z - this.tgt.z) * Math.min(1, dt * 22); this.tgt.y += (base.y - this.tgt.y) * lag
    const D = drive ? 7.6 + Math.min(2.4, Math.abs(this.rover.speed) * .18) : this.build ? 8.6 : this.dist, o = this.tgt.add(rt.scale(drive ? 0 : .42)), mask = this.cave.on ? 3 : 8, need = drive ? 4.6 : Math.min(D, 2.7)
    // 背後被坡或大石頭擋住時，先把鏡頭抬高，再不行就慢慢轉到旁邊；不會一路貼到後腦
    let d = this.reach(o, this.yaw, pt, D, mask), up = 0; if (this.reach(o, this.yaw, this.pitch, D, mask) < need) { let bd = 0, bs = 0; for (const [s, l] of drive ? CAMS.slice(0, 4) : CAMS) { const r = this.reach(o, this.yaw + s, Math.min(1.15, this.pitch + l), D, mask); if (r > bd + .25) { bd = r; up = l; bs = s } if (r >= need) break } if (bs && d < 2.1 && this.idleLook > .5) this.yaw = wrap(this.yaw + clamp(bs, -1, 1) * dt * 2.2) }
    this.lift += (Math.min(up, 1.15 - this.pitch) - this.lift) * Math.min(1, dt * (up > this.lift ? 7 : 2.5)); if (!drive) d = Math.max(d, .5); this.tight = this.mode === 'walk' && !this.build && d < 1.05 ? this.tight + dt : 0; if (this.tight > .35) { this.fp = true; this.tight = this.roomT = 0 }
    this.zoomD = d < this.zoomD ? d : this.zoomD + (d - this.zoomD) * Math.min(1, dt * 3); cam.position.copyFrom(o).subtractInPlace(f.scale(this.zoomD)); cam.position.y = Math.max(cam.position.y, T.height(cam.position.x, cam.position.z) + .26); if (!drive && this.zoomD < 1.75) a.setVisible(false); fov += drive ? Math.min(.17, Math.abs(this.rover.speed) * .012) + this.rover.jetK * .11 : a.vel.length() > 3 ? .05 : 0; this.fovT += (fov - this.fovT) * Math.min(1, dt * 3); cam.fov = this.fovT
    this.ghostly(dt, o, f, drive ? 1 : 3); look.copyFrom(cam.position).addInPlace(f.scale(10)); cam.rotation.set(pt + sy + Math.sin(this.t * 3.1) * gust, this.yaw + sx + Math.sin(this.t * 2.3) * gust, Math.sin(this.t * 1.7) * gust * .8)
  }
  private lift = 0; private tight = 0; private roomT = 0
  /** 建築或車子擋在鏡頭和人中間時，讓那一棟變半透明，鏡頭不用抬高也不用貼近 */
  private ghostly(dt: number, o: Vector3, f: Vector3, mask: number) {
    const c = GL.cut, L = this.zoomD + 1.2, hit = this.cave.on ? null : this.w.cast(o, V3(o.x - f.x * L, o.y - f.y * L, o.z - f.z * L), mask); let on = false
    if (hit && hit.hitDistance < L) { const p = hit.hitPointWorld, r = this.rover.root.absolutePosition; let x = p.x, z = p.z, q = 1.6, bd = 1.4, land = true; for (const m of this.S.sim.mods) { const R = INFO[m.kind].r + (m.kind === 'hab' ? 1.3 : .3), d = Math.hypot(p.x - m.x, p.z - m.z) - R; if (d < bd) { bd = d; x = m.x; z = m.z; q = R; land = false } } if (this.mode !== 'drive' && Math.hypot(p.x - r.x, p.z - r.z) < 2.4) { x = r.x; z = r.z; q = 2.6; land = false }
      if (!land || p.y - this.w.terrain.height(p.x, p.z) > .35) { on = true; if (Math.hypot(c[0] - x, c[1] - z) > 1) { c[0] = x; c[1] = z; c[3] *= .3 } c[2] = q } }
    c[3] = clamp(c[3] + (on ? 5 : -3) * dt, 0, 1); GL.cutD = Vector3.Distance(this.w.cam.position, this.tgt)
  }
  /** 從肩膀往後能退多遠：碰到牆或地面就停 */
  private reach(o: Vector3, yaw: number, pt: number, D: number, mask: number) {
    const x = Math.sin(yaw) * Math.cos(pt), y = -Math.sin(pt), z = Math.cos(yaw) * Math.cos(pt), T = this.w.terrain, hit = this.w.cast(o, V3(o.x - x * D, o.y - y * D, o.z - z * D), mask); let d = hit ? hit.hitDistance - .25 : D
    for (let i = 1; i <= 8; i++) { const q = d * i / 8; if (o.y - y * q < T.height(o.x - x * q, o.z - z * q) + .28) { d = q * .98; break } } return Math.max(.3, d)
  }
  private sweet = [0, 0]; private wasOn = false; private neat = 0; private sky: Shower | null = null; private skyT = 5; private driftT = 0; private zoomD = 4.4; private stuckT = 0
  private aim(l: Vector3) { const c = this.w.cam, d = l.subtract(c.position); c.rotation.set(-Math.atan2(d.y, Math.hypot(d.x, d.z)), Math.atan2(d.x, d.z), 0) }
  /** 目的地標記畫什麼：要先回車上就畫車輪，不然就是這一步的圖示 */
  private markIcon(g?: Vector3 | null) { return this.wpt && g === this.wpt.p ? this.wpt.i : g && this.mode !== 'drive' && this.step.id !== 'board' && Vector3.DistanceSquared(g, this.rover.root.absolutePosition) < 1 ? 'wheel' : this.step.mi?.(this) ?? this.step.i }
  /** 世界座標 → 螢幕座標；在背後時 z < 0 */
  screen(p: Vector3) { const e = this.w.engine, W = innerWidth, H = innerHeight, c = this.w.cam, v = Vector3.Project(p, Matrix.IdentityReadOnly, c.getTransformationMatrix(), new Viewport(0, 0, W, H)), d = Vector3.Dot(p.subtract(c.position), c.getDirection(Vector3.Forward())); void e; return { x: v.x, y: v.y, z: d } }
  private uiT = 0; private recallN = 0; private mkUp = 0
  private goal() { return this.mode === 'walk' || this.mode === 'drive' ? this.cable ? this.hubNear : this.build ? this.build.ok === 'plug' ? V3(0, this.w.terrain.height(0, -5), -5) : null : this.wpt?.p ?? this.step.at?.(this) ?? null : null }
  /** 在地圖上點的地方：先帶路過去，到了就換回原本的目標 */
  wpt: { p: Vector3; i: string } | null = null
  setWay(x: number, z: number, i: string) { this.wpt = i ? { p: V3(x, this.w.terrain.surface(x, z), z), i } : null; if (i && this.mode === 'walk') { this.yaw = Math.atan2(x - this.hero.pos.x, z - this.hero.pos.z); this.pitch = .08 } this.still = 0; this.snd.pick() }
  /** 繞開建築的路線 */
  private way(g: Vector3): P2[] { const d = this.mode === 'drive', p = d ? this.rover.root.absolutePosition : this.hero.pos; return route([p.x, p.z], [g.x, g.z], this.cave.on ? [] : this.S.sim.mods.map(m => [m.x, m.z, INFO[m.kind].r + (d ? 2 : .5)])) }
  /** 地上的箭頭：剛換目標、第一個任務、或走不到的時候才出現 */
  private trail(dt: number) { const g = this.goal(), on = !!g && !this.cave.on && !this.paused && !this.frozen && (this.S.step < 7 || this.stepT < 12 || this.aid > 0 || this.lead > 0 || !!this.wpt) && this.run?.d.type !== 'rally'; 
    const p = this.mode === 'drive' ? this.rover.root.absolutePosition : this.hero.pos; if (this.wpt && Math.hypot(this.wpt.p.x - p.x, this.wpt.p.z - p.z) < (this.mode === 'drive' ? 9 : 3.6)) { this.wpt = null; this.snd.pick() }
    const o = g && this.S.sim.mods.find(m => Math.hypot(m.x - g.x, m.z - g.z) < 1.2), car = !!g && Vector3.DistanceSquared(g, this.rover.root.absolutePosition) < 1, r = o ? INFO[o.kind].r + .55 : car ? 3.3 : this.mode === 'drive' ? 4.5 : 1.7
    this.guide.update(dt, on, on ? this.way(g!) : null, this.w.terrain, this.mode === 'drive', r * 1.12, this.lead > 0); this.guide.circle(dt, !!g && !this.cave.on && !this.frozen && !(car && this.mode === 'drive') && this.run?.d.type !== 'rally' && Math.hypot(g.x - p.x, g.z - p.z) < 160, g?.x ?? 0, g?.z ?? 0, r, this.w.terrain) }
  /** 往反方向跑了兩秒多：箭頭從腳邊重新畫出來、標記放大，前面幾個任務連鏡頭也慢慢轉回目標 */
  private lead = 0; private away = 0; private lastD = 0; private turnT = 0
  private astray(dt: number, g: Vector3 | null, d: number, p: Vector3, drive: boolean) {
    const v = dt > 0 ? (d - this.lastD) / dt : 0; this.lastD = d; this.lead = Math.max(0, this.lead - dt); this.turnT = Math.max(0, this.turnT - dt)
    this.tug = this.S.step < 7 && g && !drive && !this.run && !this.cave.on && this.idleLook > .8 ? d < 2.6 ? this.tug : clamp(this.tug + (v > -.6 && this.hud.input.busy ? dt * .75 : -dt * .12), 0, 1) : 0
    if (!g || d < (this.S.step < 7 && !drive ? 1.7 : 5) || this.run || this.build || Math.abs(v) > 40) { this.away = 0; if (!g) this.turnT = 0; return }   /* 第一個任務：就在身後幾公尺也要轉過去看 */
    this.away = clamp(this.away + (v > .5 ? dt : v < -.5 ? -dt * 2 : 0), 0, 9); if (this.away > (this.S.step < 7 ? 1.2 : 2.4)) { this.away = 0; this.lead = 6; this.hud.recall(); if (this.S.step < 8 && !drive && this.idleLook > .8) this.turnT = 1.5 }
    if (this.S.step < 7 && !drive && this.idleLook > 1.2 && this.hud.input.busy) this.turnT = Math.max(this.turnT, .1); if (this.idleLook < .3) this.turnT = 0; if (this.turnT > 0) { const w = this.way(g)[1]; this.yaw = wrap(this.yaw + clamp(wrap(Math.atan2(w[0] - p.x, w[1] - p.z) - this.yaw) * 3.4, -2.6, 2.6) * dt) }
  }
  /** 第一個任務：推的方向大致對就幫忙修正，亂推也走得到 */
  private assist(v: Vector3, g: Vector3, k: number, max = 1.9) { const p = this.hero.pos, w = this.way(g)[1], e = wrap(Math.atan2(w[0] - p.x, w[1] - p.z) - Math.atan2(v.x, v.z)); if (Math.abs(e) > max || Math.hypot(g.x - p.x, g.z - p.z) < 1.6) return; const a = e * k, c = Math.cos(a), s = Math.sin(a); v.set(v.x * c + v.z * s, 0, -v.x * s + v.z * c) }
  /** 第一個任務：頂著東西走不動就自己往旁邊繞，一次左一次右、越繞越遠；第二次起順便跳一下 */
  private jam = 0; private skT = 0; private skS = 1; private skN = 0
  private unjam(v: Vector3, g: Vector3, dt: number) {
    const a = this.hero, sp = Math.hypot(a.vel.x, a.vel.z); if (Math.hypot(g.x - a.pos.x, g.z - a.pos.z) < 2.6) { this.jam = this.skT = this.skN = 0; return }
    if (this.skT > 0) { this.skT -= dt; const q = this.skS * 1.45, c = Math.cos(q), s = Math.sin(q); v.set(v.x * c + v.z * s, 0, -v.x * s + v.z * c); return }
    if (sp > 1.6) this.skN = Math.max(0, this.skN - dt * .5); this.jam = sp < .5 && v.length() > .4 ? this.jam + dt : Math.max(0, this.jam - dt * 2)
    if (this.jam > .5) { this.jam = 0; this.skT = .7 + .4 * this.skN; this.skS = -this.skS; if (this.skN >= 1 && a.grounded) this.hud.input.jump = true; this.skN = Math.min(5, this.skN + 1) }
  }
  /** 第一個任務、手上拿著東西、鑽冰的時候不會越跑越遠：太遠就越走越慢、停住，鏡頭跟著轉回來 */
  private leash(v: Vector3, dt: number) {
    if (this.run || this.cave.on) return; const p = this.hero.pos, st = this.step, g = this.goal(), rig = st.id === 'drill' && !!g, busy = !!this.build || !!this.cable, a = busy ? st.id === 'free' ? 25 : st.m === 1 ? 14 : 21 : st.m === 1 ? this.S.step < 2 ? 21 : 14 : rig ? 7 : 0; if (!a) return
    const cx = rig ? g!.x : 0, cz = rig ? g!.z : 0, dx = p.x - cx, dz = p.z - cz, r = Math.hypot(dx, dz), k = smooth(a, a + 8, r); if (!k) return; const x = dx / r, z = dz / r, o = v.x * x + v.z * z; if (o <= 0) return
    v.x -= x * o * k * 1.7; v.z -= z * o * k * 1.7; if (this.idleLook > .8) { const q = g && !busy ? Math.atan2(g.x - p.x, g.z - p.z) : Math.atan2(-x, -z); this.yaw = wrap(this.yaw + clamp(wrap(q - this.yaw) * 2.2, -1.9, 1.9) * dt * k) }
  }
  /** 第一個任務裡一直沒有靠近目標時慢慢變成 1：這時不管往哪推都會走過去；自己轉鏡頭看風景就不拉 */
  private tug = 0
  /** 阿塔帶路：第一個任務整段都在前面飛；之後是五秒沒靠近、或往反方向走才過來 */
  private helpT = 0; private talkT = 0; ataPin: Vector3 | null = null
  private friend(dt: number, live: boolean) {
    const g = this.goal() ?? (this.S.step === 0 && !this.run ? this.crate.root.position : null), p = this.hero.pos, d = g ? Math.hypot(g.x - p.x, g.z - p.z) : 0, walk = this.mode === 'walk' && live && !this.frozen && !this.cave.on, A = this.w.atmo, first = this.S.step < 7 && !this.run && this.stepT > .3
    this.talkT = Math.max(0, this.talkT - dt); if (this.mode !== 'cine') this.ataPin = null; if (this.mode === 'title') { const h = HOME.hero, T = this.w.terrain; this.ataPin = V3(1.55, T.height(1.55, -9.4) + 2.75 + Math.sin(this.t * 1.7) * .08, -9.4); void h }
    this.helpT = !walk || !g ? 0 : this.aid > 0 || this.lead > 0 ? 6 : Math.max(0, this.helpT - dt); const go = walk && !!g && (first || (this.helpT > 0 && d > 2.4 && !this.hud.popping))
    this.ata.pose(this.ataPin); this.ata.update(dt, { hero: p, path: go ? this.way(g!) : null, cam: this.yaw, night: Math.max(A.k[3], A.k[0]), talk: this.talkT > 0, show: live && !this.cave.on && !this.frozen && !this.run && A.storm < .75 && (this.mode === 'walk' || (this.mode === 'drive' && this.ata.flying)) || go, still: this.tug > .3 || this.still > 3 || this.hero.vel.length() < .4 })
    const a = this.ata; this.snd.loop('rotor', a.on && live && this.mode === 'walk' && a.near < 20, .34 * (1 - Math.min(1, a.near / 20)) ** 2)
  }
  /** 出門在外，車子會自己跟過來：任務二離 11 公尺就跟，平常離 30 公尺；卡住就從背後繞過來 */
  /** 自己下車的，先給五秒逛一逛；馬上又下車就等更久 */
  private get waited() { return this.footT > (this.footN ? 5 * 3 ** Math.min(2, this.footN - 1) : 0) }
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
    const ok = this.S.rover.free && !this.run && !this.cave.on && !this.frozen && !this.build && !this.cable && this.hold <= 0 && r.flipped < .5 && (trip || Math.hypot(a.x, a.z) > 45) && Math.hypot(a.x - PIT[0], a.z - PIT[1]) > 45
    this.chasing = ok && (d > (trip ? 8 : 30) || (this.chasing && d > stop)); if (!this.chasing) return false
    if (trip && this.step.id !== 'drill' && d < 5.2 && this.waited && this.hero.grounded) { this.chasing = false; this.enter(); return true }   // 開到旁邊就接你上車
    if (trip && d > 13 && this.step.id !== 'drill') { const q = this.screen(p); if (q.z < 0 || q.x < -40 || q.x > innerWidth + 40) { const x = a.x - Math.sin(this.yaw) * 10.5, z = a.z - Math.cos(this.yaw) * 10.5; if (Math.hypot(x, z) > 11 && this.S.sim.mods.every(m => Math.hypot(m.x - x, m.z - z) > INFO[m.kind].r + 3) && Math.abs(this.w.terrain.surface(x, z) - a.y) < 3) r.teleport(V3(x, this.w.terrain.surface(x, z) + 1.0, z), this.yaw), r.push(5, this.yaw) } }   // 沒看到的時候直接從背後開過來，不用等它掉頭
    const f = r.fwd, e = wrap(Math.atan2(a.x - p.x, a.z - p.z) - Math.atan2(f.x, f.z)), top = Math.abs(e) > .9 ? 3 : clamp(this.hero.vel.length() + (d - stop) * .9, 1.6, 10);   /* 人在跑就要比人快才追得上 */
    r.driven = true; r.jet = false; r.steer = clamp(e * 1.7, -1, 1); r.throttle = r.speed < top ? Math.abs(e) > 1.4 ? .55 : .9 : 0; r.brake = r.speed > top + 1.2 ? .8 : 0
    this.chT = r.speed < .5 ? this.chT + dt : 0; if (this.chT > 3 || d > 80) { this.chT = 0; const x = a.x - Math.sin(this.yaw) * 14, z = a.z - Math.cos(this.yaw) * 14; r.teleport(V3(x, this.w.terrain.surface(x, z) + 1.1, z), this.yaw) } return true
  }
  aid = 0; private still = 0; private near0 = 1e9; private ckey = ''; private idle = 0;
  /** 五秒沒進展就換一種提示：先比手勢，再放大標記、把目標名稱叫回來，最後（只在最前面幾步）遊戲自己走一小段給你看 */
  private coach(dt: number) {
    const I = this.hud.input, h = this.hud, S = this.S, drive = this.mode === 'drive', b = this.build, g = this.goal(), p = drive ? this.rover.root.absolutePosition : this.hero.pos, d = g ? Math.hypot(g.x - p.x, g.z - p.z) : 0, f = S.flags
    this.idle = I.busy ? 0 : this.idle + dt; const s = this.cur, act = !!s && !NAG.has(s.id) && (!g || Math.hypot(s.p().x - g.x, s.p().z - g.z) < 4), k = [this.step.id, this.mode, b?.kind, !!this.cable, f.wp, f.wb, f.posts, act].join()
    const demo = this.still > 15 && this.idle >= 3 && S.step < 8 && !this.run, none = this.frozen || this.mode === 'cine' || this.mode === 'mini' || h.veil || this.step.id === 'free' || (!g && !b && !act && this.step.id !== 'look') || (g && d < 3.2 && !act && !this.cable)
    if (none || k !== this.ckey || this.hold > 0 || (d < this.near0 - .8 && !demo)) { if (k !== this.ckey) this.near0 = 1e9; if (g) this.near0 = Math.min(this.near0, d); this.ckey = k; this.still = 0 }
    this.astray(dt, none && d >= 3.2 && this.step.id !== 'look' ? null : g, d, p, drive); this.still += dt; const was = this.aid; this.aid = this.still > 10 ? 2 : this.still > 5 ? 1 : 0; if (this.aid > 1 && was < 2) h.pulse(); h.hint(this.rim() ? 'jump' : !this.aid ? '' : act || (b && !b.ok) ? 'hold' : 'move')
    // 自己示範：第一個任務和第一次上車前
    let stick: P2 | null = null, press = false
    if (this.still > 15 && S.step < 8 && !this.run) {
      if (this.still > 20) { this.still = 9; this.near0 = d } else if (this.idle < 3) { if (g && this.idleLook > 2.5) this.yaw = wrap(this.yaw + wrap(Math.atan2(g.x - p.x, g.z - p.z) - this.yaw) * Math.min(1, dt * 1.8)) }
      else if (act) press = true; else if (b) { if (b.ok) this.yaw = wrap(this.yaw + dt * .8); else { this.place(); this.still = 0 } }
      else if (g) { const w = this.way(g)[1], a = Math.atan2(w[0] - p.x, w[1] - p.z); if (drive) { const r = wrap(a - Math.atan2(this.rover.fwd.x, this.rover.fwd.z)); stick = [clamp(r * 1.8, -1, 1), Math.abs(r) > 1.4 ? .45 : .8] } else { const r = wrap(a - this.yaw); this.yaw = wrap(this.yaw + r * Math.min(1, dt * 2)); stick = [Math.sin(r), Math.cos(r)]; const q = V3(p.x + Math.sin(a) * 1.7, 0, p.z + Math.cos(a) * 1.7); if (this.hero.grounded && this.w.terrain.height(q.x, q.z) < p.y - 1) I.jump = true } }
      else if (this.step.id === 'look') stick = [0, 1]
    }
    I.show(stick, d > 6); if (press && !I.demoAct) I.act = true; I.demoAct = press
  }
  /** 裂縫邊：對面還有一箱沒拿，就比一下跳的手勢 */
  private rim() { const h = this.hero; return this.mode === 'walk' && !this.cave.on && !this.run && !this.S.flags.box2 && h.grounded && h.pos.z > 13 && h.pos.z < 23.4 && Math.abs(h.pos.x - 6) < 40 && Math.cos(this.yaw) > .6 && this.hud.input.busy }
  /** 跳得比以前遠就報出來；亂按跳也會有收穫 */
  private leapt() {
    const a = this.hero, f = this.S.flags; if (!a.hopped) return; a.hopped = false; if (this.run || this.mode !== 'walk') return; const far = Math.hypot(a.pos.x - a.leap.x, a.pos.z - a.leap.z), up = a.top - a.leap.y
    if (!f.hop1) { f.hop1 = 1; f.leap = Math.max(2, far); this.hud.toast(ic('jump', `${up.toFixed(1)} m`, 'y')); this.snd.chain(3) } else if (far > f.leap + .4) { f.leap = +far.toFixed(2); this.hud.toast(ic('jump') + ic('next', `${far.toFixed(1)} m`, 'y')); this.snd.chain(5) }
  }
  /** 載入畫面還蓋著時，先把開場和走路會看到的角度各畫幾格，著色器和地形先準備好，按下開始才不會卡 */
  private peek: [Vector3, Vector3] | null = null
  warm(i: number) { const T = this.w.terrain, h = HOME.hero, a = (x: number, z: number, y: number) => V3(x, T.height(x, z) + y, z); this.peek = i < 5 ? [a(34, -40, 13), V3(-14, 10, 30)] : i < 9 ? [a(24, -33, 7.5), V3(-2, 3, 2)] : i < 13 ? [a(h[0] + 1.4, h[1] - 4.2, 2), V3(h[0], T.height(h[0], h[1]) + 1.4, h[1])] : null
    this.guide.prime(i >= 5 && i < 13, h[0], h[1] + 2, T); this.wonder.prime(i >= 5 && i < 13, h[0] + 1.4, h[1] + 1)
    // 第一塊太陽能板：不透明、半透明、光圈都先畫過，拿到箱子和放下時就不必當場準備
    if (this.S.step > 2) return; const o = this.model('solar'), near = i >= 5 && i < 13; o.v.root.setEnabled(near); o.ring.setEnabled(near); if (near) { const x = h[0], z = h[1] + 3; o.v.place(x, z, 0); o.ring.position.set(x, T.height(x, z) + .16, z); o.ring.material = i % 2 ? this.okM : this.noM } for (const m of o.v.meshes) m.visibility = i < 9 ? 1 : .5 }
  private ui(dt: number) {
    const { hud: h, S, hero: a } = this, s = S.sim, A = this.w.atmo; if (this.mode === 'title') { h.helmet(false, 0, 0, 0, 0, 0, 0, 0); return }
    this.uiT -= dt; if (this.uiT <= 0) {
      this.uiT = .12; const C = h.root.classList, st1 = this.S.step, lite = !this.run && !this.cave.on; C.toggle('m1', lite && st1 < 7); C.toggle('m0', lite && st1 < 4); C.toggle('gas', lite && this.step.id === 'refill'); C.toggle('nomap', this.mode !== 'drive' && (Math.hypot(a.pos.x, a.pos.z) < 60 || (lite && st1 < 8))); const rc = Math.floor(this.stepT / 40); if (rc !== this.recallN) { this.recallN = rc; if (rc && this.step.id !== 'free' && !this.run) h.pulse() } h.vitals(s.suitO2, 1 + .5 * (s.up.tank ?? 0), s.suitPow, s.suitT, Math.round(s.suitO2 * 100) + '%'); h.base(!!S.flags.power, s.battery, cap(s), this.simRes.net, Math.min(o2Cap, s.o2), s.water, s.habT, S.step >= 0 && (this.step.id === 'decide' || this.step.id === 'ride')); const st = this.step, sub = typeof st.s === 'function' ? st.s(this) : st.s; h.objective(st.i, st.t, this.build ? '' : sub ?? ''); document.querySelector('#ba')!.classList.toggle('no', !!this.build?.ok); h.warn(clamp((.12 - s.suitO2) * 7 + (1 - s.health), 0, 1))
      if (this.mode === 'drive') h.tank(this.rover.tank), h.speed(`<b>${Math.abs(this.rover.speed * 3.6).toFixed(0)}</b><i class="${this.rover.battery < this.rover.cap * .2 ? 'lo' : ''}"><u style="width:${Math.round(this.rover.battery / this.rover.cap * 100)}%"></u></i>`); else h.speed(null)
    }
    const g = this.goal()
    if (g) { const p = this.screen(g.add(V3(0, 1.4, 0))), W = innerWidth, H = innerHeight, d = Math.hypot(g.x - a.pos.x, g.z - a.pos.z); let { x, y } = p; if (p.z < 0) { x = W - x; y = H } const mx = 70, on = x > mx && x < W - mx && y > 70 && y < H - 60 && p.z > 0; x = clamp(p.z < 0 ? (x < W / 2 ? mx : W - mx) : x, mx, W - mx); y = clamp(y, 84, H * (on ? .9 : .55)); if (y > H * .34 && x > W - 240 && d > 6) x = W - 240; if (x < 205 && y > H * .42 && d > 6) y = H * .42; if (x < 246 && y < 250 && this.step.id === 'radar') x = 246;   // 不要壓到右邊的按鈕和左邊的搖桿
      // 很近就只留腳邊的光圈；會疊在人（車）身上時抬到頭頂上方
      const walk = this.mode === 'walk', ring = walk && !this.cave.on && this.run?.d.type !== 'rally', o = walk ? a.pos : this.rover.root.absolutePosition, hd = this.screen(o.add(V3(0, walk ? 1.95 : 2.3, 0))), ft = this.screen(o), hit = !this.fp && hd.z > 0 && Math.abs(x - hd.x) < (ft.y - hd.y) * (walk ? .28 : .7) + 30 && y + 42 > hd.y && y - 30 < ft.y
      this.mkUp += ((hit ? Math.max(84, hd.y - (d > 20 ? 66 : 48)) - y : 0) - this.mkUp) * Math.min(1, this.w.engine.getDeltaTime() * .012); y += this.mkUp
      if (this.ata.leading && this.ata.on) { const q = this.screen(this.ata.pos.add(V3(0, .75, 0))); if (q.z > 0 && Math.abs(q.x - x) < 78 && y + 42 > q.y) y = Math.max(84, q.y - 44) }
      h.marker(x, y, d > (ring ? 5.5 : 3.2), d > 20 ? String(Math.round(d)) : '', this.cable ? 'plug' : this.build ? 'home' : this.markIcon(g), this.aid > 1 || this.lead > 0) } else h.marker(0, 0, false)
    const sun = this.screen(this.w.cam.position.add(A.sun.scale(100))), sk = sun.z > 0 ? A.k[1] * (1 - A.k[0]) * clamp(1.2 - Math.hypot(sun.x / innerWidth - .5, sun.y / innerHeight - .5) * 1.1, 0, 1) : 0, br = this.snd.ctx ? clamp(Math.sin(this.t * (1.4 + a.exert * 1.6)), 0, 1) : 0; h.helmet(this.fp && this.mode !== 'cine' && !this.camFix, br * (.25 + a.exert * .5) + (outTemp(A.hour) < -60 ? .2 : 0), sun.x / innerWidth, sun.y / innerHeight, sk, .10 + A.storm * .8, A.k[3], this.t)
  }
  /** 除錯入口：window.__game */
  debug() { const g = this; return { g, w: this.w, steps: STEPS.map((s, i) => `${i} ${s.id}`), stats: () => g.w.stats(), jump: (i: number | string) => { const n = typeof i === 'number' ? i : STEPS.findIndex(s => s.id === i); const s = scenario(g, n); g.hud.closeSheet(); document.querySelector('#title')?.remove(); g.restore(s); g.hud.show(true); g.w.atmo.flushEnv(); g.begin() }, state: () => ({ step: g.step.id, mode: g.mode, hour: +g.w.atmo.hour.toFixed(2), pos: g.hero.pos.asArray().map(v => +v.toFixed(2)), sim: g.S.sim, storm: +g.w.atmo.storm.toFixed(2), dead: g.dead, rover: { p: g.rover.root.absolutePosition.asArray().map(v => +v.toFixed(1)), bat: +g.rover.battery.toFixed(2), v: +g.rover.speed.toFixed(1), flip: g.rover.flipped } }), hour: (h: number) => { g.w.atmo.hour = h; g.w.atmo.update(0, g.hero.pos); g.w.atmo.flushEnv() } } }
}
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
const TALK = ['日落是藍色的耶。', '番茄紅了要叫我喔。', '那顆亮星，是地球。', '我帶了草莓種子。', '板子我來擦就好。', '這裡哼歌沒人嫌。']
/** 每一段一開始站在哪、看哪裡、車停哪 */
const SPOT: Record<string, number[]> = { solar: [9.2, -9.6, .35], cable1: [9.2, -9.6, .35], board: [-5.5, -9.5, -.85], drive: [-5.5, -9.5, -.85], radar: [64, 380, 1.4, 68, 384, 1.5], drill: [85.5, 374.5, .75, 90, 379, 1.2], sunset: [85.5, 374.5, .75, 90, 379, 1.2], battery: [-3, -13, .7], house: [-1.5, 16.5, -2.2], tower: [-5, -21, -.75], decide: [9.5, -16, -.95], shop: [20.5, -18, -.5] }
/** 給除錯跳關用：依步驟補齊應該已經存在的設施 */
export function scenario(g: Game, n: number): Save {
  const s = g.fresh(), S = s.sim, at = (id: string) => n > STEPS.findIndex(x => x.id === id), add = (kind: ModKind, x: number, z: number, yaw = 0, to = 1) => { const m: Mod = { id: S.nextId++, kind, x, z, yaw, linked: true, ok: true, dust: .05, built: 1 }; S.mods.push(m); s.cables.push({ a: m.id, b: to, seed: x }) }; s.step = n
  if (at('crate')) s.crate = true; if (at('solar')) { add('solar', 9.5, 3.5); if (!at('cable1')) { S.mods[2].linked = false; s.cables = [] } } if (at('cable1')) { s.flags.power = 1; S.battery = 3; S.on.heat = true } if (at('valve')) S.mods[1].ok = true; if (at('refill')) { s.rover.free = true; S.suitO2 = 1; S.o2 = 3; s.hour = 13.4 } if (at('drill')) { s.rover.ice = 1; s.hour = 16.4 } if (at('sunset')) { s.rover.ice = 0; S.water = 46; s.hour = 17.9 } if (at('battery')) { add('battery', 6.5, 5.2); S.battery = 9 } if (at('house')) add('greenhouse', -8.5, 10.5, Math.atan2(-8.5, 10.5)); if (at('plant')) S.planted = true; if (at('sleep')) { S.grow = .62; s.hour = 7.4 } if (at('tower')) { add('tower', -11, -13.5, 2); s.flags.tower = 1 } if (at('upgrade')) S.up.tank = 1; if (at('warn')) { s.hour = 15.9; s.storm = .5 } if (at('decide')) s.storm = 1; if (at('ride')) S.mods.find(m => m.kind === 'tower')!.ok = false; if (at('fuse')) S.mods.find(m => m.kind === 'tower')!.ok = true; if (at('dish')) s.storm = 0; if (at('calm')) { S.battery = 11; s.hour = 9 } if (at('posts')) s.flags.posts = 4; if (at('land')) { s.flags.lander = 1; s.flags.mate = 1 } if (at('meet')) s.flags.mate = 3; if (at('shop')) add('shop', 15.5, -9, -.7); if (at('rope')) s.flags.rope = 1; if (at('deep')) { s.cave.finds = FINDS.map(f => f.id); s.flags.rope2 = 1; s.sp = 20 }
  const A = SPOT[STEPS[n].id]; if (A) { s.hero = [A[0], A[1], A[2]]; if (A.length > 3) s.rover.p = [A[3], A[4], A[5]] } if (at('crate')) s.flags.near = 1
  if (at('house')) S.battery = 10; if (STEPS[n].id === 'calm') for (const m of S.mods) if (m.kind === 'solar') m.dust = .88; return s
}
