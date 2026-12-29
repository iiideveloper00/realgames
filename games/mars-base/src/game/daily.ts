// 每日火星日的玩法。跑在主存檔的複本上：不管成功失敗，基地原本的樣子都不會變，只會帶回科學點數。
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Matrix, Quaternion } from '@babylonjs/core/Maths/math.vector'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import type { Game, Spot } from './game'
import type { Step } from './story'
import type { Save } from './save'
import { CONDS, Day, Trial, TYPES, WX } from './days'
import { Shower } from './shower'
import { Ghost } from './ghost'
import { DishMini, ValveMini } from './mini'
import { LandMini } from './landing'
import type { Lander } from '../actors/lander'
import { Geo, rngOf } from '../geo'
import { M } from '../mats'
import { mat, MarsMat } from '../world/materials'
import { Devil } from '../world/fx'
import { PAD, PIT } from '../world/route'
import { icon, stars } from '../ui/icons'
import { ic } from '../ui/hud'
import { StarGaze } from './stargaze'
import { cg } from '../world/stars'
import { trip0 } from './save'

const V = (x: number, y: number, z: number) => new Vector3(x, y, z), TAU = Math.PI * 2, A = '阿塔'
export const mmss = (t: number) => `${Math.floor(Math.max(0, t) / 60)}:${Math.floor(Math.max(0, t) % 60).toString().padStart(2, '0')}`
export interface DayRes { stars: number; t: number; par: number; lines: [string, string, boolean][]; score: number }
/** 把主存檔的複本改成今天的樣子 */
export function dress(s: Save, d: Day) {
  const w = WX[d.wx], S = s.sim, up = S.up; s.hour = w.hour; s.storm = w.storm; s.cave.in = false; s.cave.lights = []; s.hero = [-9.5, -6.2, -1.2]; s.rover = { ...s.rover, p: [-15, -3, -1.0], bat: d.cond === 'half' ? 2.4 : 6, ice: 0, free: true }; s.crate = true
  S.suitO2 = d.cond === 'thin' ? .6 : 1 + .5 * (up.tank ?? 0); S.suitPow = 1; S.suitT = 36.6; S.health = 1; S.o2 = Math.max(4, S.o2); S.water = Math.max(20, S.water); S.battery = Math.max(9, S.battery); for (const m of S.mods) { m.ok = true; if (m.kind === 'solar') m.dust = Math.min(m.dust, .1) } for (const k in S.on) (S.on as any)[k] = true
  s.load = d.cond === 'wide' ? 1 : d.cond === 'spring' ? 2 : d.cond === 'turbo' ? 3 : s.load; s.flags = { ...s.flags, power: 1 }; if (d.type === 'star') { s.hour = 21.4; s.storm = Math.min(.12, s.storm); s.hero = [21.5, -40, .5]; s.rover.p = [18, -44, .5]; s.trip = { ...trip0(), in: true, old: s.trip.old > 3 ? 4 : 1 } } else { s.trip = { ...s.trip, in: false, hook: false, old: s.trip.old > 3 ? 4 : 0 }; if (s.trip.old < 4) s.trip.van = null } if (d.type === 'land') delete s.flags.lander; if (d.type === 'land') s.hero = [PAD[0] + 11, PAD[1] + 12, -2.4]
}
const GOAL = 30, FIX: Record<string, string> = { fuse: 'bolt', dish: 'dish', valve: 'valve', dust: 'brush', plug: 'plug' }
export class DailyRun implements Step {
  id = 'daily'; m = 9; gentle = .9; sleep = false; hab = false; i: string; t: string; time = 0; par = 240; got = 0; total = 0; extra = 0; over = false; private ps: Vector3[] = []; private ex: Vector3[] = []; private ms: Mesh[] = []; private mats: MarsMat[] = []; private exM: Mesh | null = null; private bt = 0; private wait = 1; private ship: Lander | null = null; private scores: number[] = []; private devs: { d: Devil; k: number }[] = []; private core = 0; private todo: { id: string; at: () => Vector3; done: () => boolean }[] = []; private r: () => number; private lastS = -1; private night = false; private ang: number[] = []
  private rain: Shower | null = null; private next = 3; private chain = 0; private chainT = 0; private ghost: Ghost | null = null; private calm = false
  constructor(public d: Day, public trial?: Trial) { this.t = trial?.n ?? TYPES[d.type].n; this.i = trial ? 'flag' : TYPES[d.type].i; this.r = rngOf(d.seed) }
  phase(g:Game) {
    const t=this.d.type
    if(t==='meteor')return this.extra && this.got>=this.total?2:g.mode==='drive'||this.toCar(g)?0:1
    if(t==='star')return !this.seen?0:this.ps[this.got] && Vector3.DistanceSquared(this.ps[this.got],g.hero.pos)<40**2?2:1
    if(t==='cave')return this.got>=this.total?2:this.got||g.S.cave.lights.length?1:0
    if(t==='shower')return !this.time?0:this.rain?.nearest(g.hero.pos)?2:1
    if(t==='land')return this.scores.length>=4?2:this.scores.length?1:0
    if(t==='repair')return Math.min(2,Math.floor(this.todo.filter(o=>o.done()).length*3/Math.max(1,this.total)))
    return this.toCar(g)?0:this.got>=this.total-1?2:1
  }
  get frost() { return WX[this.d.wx].frost }
  /** 目標下面那一行：只有圖示和數字 */
  s = (g: Game) => { const T = ic('clock', `${mmss(this.time)}/${mmss(this.par)}`, this.time > this.par ? 'n' : ''), left = Math.max(0, this.par - this.time); switch (this.d.type) {
    case 'rally': return this.trial ? ic('clock', this.time.toFixed(1)) + ic('flag', `${this.got}/${this.total}`) + (g.main!.best[this.trial.id] ? ic('star', g.main!.best[this.trial.id].toFixed(1)) : '') : T + ic('flag', `${this.got}/${this.total}`) + ic('box', `${this.extra}/5`)
    case 'meteor': return T + ic('scan', `${this.got}/${this.total}`, this.got >= this.total ? 'y' : '') + (this.got >= this.total && !this.extra ? ic('star', '?') : '')
    case 'land': return ic('jet', `${Math.min(5, this.scores.length + 1)}/5`) + ic('star', this.scores.reduce((a, b) => a + b, 0))
    case 'cave': return T + ic('scan', `${this.got}/${this.total}`, this.got >= this.total ? 'y' : '')
    case 'shower': return ic('clock', mmss(left)) + ic('meteor', `${this.extra}/${GOAL}`, this.extra >= GOAL ? 'y' : '') + (this.rain?.hits ? ic('warn', this.rain.hits, 'n') : '')
    case 'devil': return T + ic('wind', `${this.got}/${this.total}`)
    case 'star': return T + ic('star', `${this.got}/${this.total}`)
    case 'repair': return ic('wind', left ? mmss(left) : '', left < 40 ? 'n' : '') + this.todo.map(o => ic(FIX[o.id], '', o.done() ? 'y' : '')).join('')
  } }
  /** 目的地標記用的圖示 */
  private taught = false
  private manual = false
  private repairs = new Set<string>()
  recordSkill(k: string) { if (this.d.type === 'repair') this.repairs.add(k) }
  private meteorTarget(g: Game) {
    if (this.got >= this.total) return this.ms[5]?.isEnabled() ? this.ps[5] : null
    const h=g.mode==='drive'?g.rover.root.absolutePosition:g.hero.pos
    let p:Vector3|null=null,best=Infinity
    for(let i=0;i<5;i++)if(this.ms[i]?.isEnabled()){
      const q=this.ps[i],d=(q.x-h.x)**2+(q.z-h.z)**2
      if(d<best){p=q;best=d}
    }
    return p
  }
  private toCar(g: Game) {
    if(this.d.type==='meteor' && g.mode==='walk'){
      const p=this.meteorTarget(g),h=g.hero.pos
      return Math.hypot((p?.x??0)-h.x,(p?.z??-6.7)-h.z)>25
    }
    return g.mode === 'walk' && (this.d.type === 'rally' || this.d.type === 'devil' || this.d.type === 'shower' && !this.time)
  }
  mi = (g: Game) => this.toCar(g) ? 'wheel' : this.d.type === 'repair' ? FIX[this.todo.find(o => !o.done())?.id ?? ''] ?? 'check' : this.d.type === 'cave' ? this.got >= this.total ? 'rope' : 'scan' : this.d.type === 'meteor' ? this.got >= this.total ? this.ms[5]?.isEnabled()?'star':'home' : 'scan' : this.d.type === 'star' ? this.seen ? 'box' : 'star' : this.d.type === 'shower' ? this.rain?.nearest(g.hero.pos) ? 'hand' : 'meteor' : this.i
  at = (g: Game): Vector3 | null => { if (this.toCar(g)) return g.rover.root.absolutePosition; const h = g.hero.pos; switch (this.d.type) {
    case 'rally': return this.ps[this.got] ?? null
    case 'meteor': return this.meteorTarget(g) ?? V(0, 0, -6.7)
    case 'cave': return this.ps[this.got] ?? g.cave.toWorld(0, 7)
    case 'devil': { let o: DailyRun['devs'][0] | undefined, best = Infinity
      for (const v of this.devs) if (v.k < 1) {
        const d = (v.d.x - h.x) ** 2 + (v.d.z - h.z) ** 2
        if (d < best) { o = v; best = d }
      }; return o ? V(o.d.x, g.w.terrain.height(o.d.x, o.d.z), o.d.z) : null }
    case 'repair': return this.todo.find(o => !o.done())?.at() ?? null
    case 'star': { const p = this.ps[this.got]; return !p ? null : !this.seen ? h : g.mode !== 'drive' && Math.hypot(p.x - h.x, p.z - h.z) > 40 ? g.rover.root.absolutePosition : Math.hypot(p.x - h.x, p.z - h.z) < 44 ? p : new Vector3(g.trip.guide!.at.x, g.w.terrain.height(g.trip.guide!.at.x, g.trip.guide!.at.z), g.trip.guide!.at.z) /* 光落下來的地方 */ }
    case 'shower': return this.rain?.nearest(h)?.p ?? V(-18, g.w.terrain.surface(-18, -96), -96)
    case 'land': return V(PAD[0],g.w.terrain.surface(PAD[0],PAD[1]),PAD[1])
    default: return null
  } }
  done = () => false
  /** 星光夜行：這一段的方向看出來了沒、什麼時候看出來的、用哪些星座 */
  private lost = 0; private seen = false; private sky: string[] = []
  /** 還沒用過的星座裡，挑導引星最對得準那個方向的 */
  private pickSky(g: Game, p: Vector3) { const az = Math.atan2(p.x - g.hero.pos.x, p.z - g.hero.pos.z), L = this.sky, i = this.got; let b = i, be = 9; for (let k = i; k < L.length; k++) { const e = g.w.stars.fit(cg(L[k]), az)[1]; if (e < be - .02) { be = e; b = k } } const t = L[i]; L[i] = L[b]; L[b] = t }
  private flat(g: Game, x: number, z: number) { const T = g.w.terrain; let m = 0; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; m = Math.max(m, Math.abs(T.surface(x + Math.cos(a) * 4, z + Math.sin(a) * 4) - T.surface(x, z)) / 4) } return m }
  private bad(x: number, z: number) { return Math.hypot(x, z) > 430 || (Math.abs(z - 25.5) < 11 && Math.abs(x - 6) < 58) || Math.hypot(x - PIT[0], z - PIT[1]) < 26 || Math.hypot(x, z) < 42 }
  enter(g: Game) {
    const d = this.d, T = g.w.terrain, r = this.r, s = g.w.scene, on = (x: number, z: number) => V(x, T.surface(x, z), z); g.hud.banner(icon(WX[d.wx].i, 30) + (this.trial ? '' : icon(CONDS[d.cond].i, 30)), this.t); g.w.atmo.stormTarget = WX[d.wx].storm; this.night = d.wx === 'night'
    if (d.type === 'shower') { g.w.gain = d.wx === 'night' ? 2.1 : 1; this.par = 130; this.total = 0; const a = r() * TAU; this.rain = new Shower(g, a, () => { this.chain = 0 }) }
    if (d.type === 'rally') {
      // 一段一段往外找路：每次試很多個方向，挑坡最緩、不太急轉的
      let p = [-26, -8], dir = r() * TAU, len = 0; const N = this.trial?.gates ?? 18; for (let i = 0; i < N; i++) { let b = 1e9, best = p, bd = dir; for (let k = 0; k < 90; k++) { if (k > 60 && b < 1e8) break; const a = i ? dir + (r() - .5) * (k > 60 ? TAU : 2.6) : r() * TAU, L = 62 + r() * 48, x = p[0] + Math.sin(a) * L, z = p[1] + Math.cos(a) * L; if (this.bad(x, z)) continue; let c = Math.abs(Math.atan2(Math.sin(a - dir), Math.cos(a - dir))) * .06 * (i ? 1 : 0), h0 = T.surface(p[0], p[1]); for (let q = 6; q <= L; q += 6) { const X = p[0] + Math.sin(a) * q, Z = p[1] + Math.cos(a) * q, h = T.surface(X, Z), sl = Math.abs(h - h0) / 6; c += Math.max(0, sl - .16) * 1.6 + Math.max(0, sl - .27) * 14; if ((Math.abs(Z - 25.5) < 8 && Math.abs(X - 6) < 52) || Math.hypot(X - PIT[0], Z - PIT[1]) < 17) c += 9; h0 = h } if (!g.w.rocks.free(x, z, 5)) c += .6; c += Math.max(0, Math.hypot(x, z) - 230) * .012; for (const o of this.ps) if (Math.hypot(o.x - x, o.z - z) < 34) c += 2; if (c < b) { b = c; best = [x, z]; bd = a } } len += Math.hypot(best[0] - p[0], best[1] - p[1]); const mx = (p[0] + best[0]) / 2, mz = (p[1] + best[1]) / 2; if (!this.trial && i % 3 === 1 && this.ex.length < 5) { const o = (r() < .5 ? -1 : 1) * (6 + r() * 6); this.ex.push(on(mx + Math.cos(bd) * o, mz - Math.sin(bd) * o)) } p = best; dir = bd; this.ps.push(on(p[0], p[1])); this.ang.push(bd) }
      this.total = N; this.par = Math.round(len / (d.cond === 'wide' ? 4.5 : d.cond === 'turbo' ? 5.4 : d.cond === 'half' ? 4.6 : 5) * (d.wx === 'frost' || d.wx === 'night' ? 1.12 : 1)); const G = new Geo(); for (const x of [-3.1, 3.1]) { G.col(.72, .72, .70).at(x, 1.1, 0).cyl(.045, 2.2, 10).end(); G.col(.86, .26, .05).at(x, 1.9, 0).box(.05, .55, .5, .01).end(); G.col(.1, .1, .11).at(x, .04, 0).cyl(.3, .08, 14).end() } const m = G.mesh('gate', s, M.white, false); const L = new Geo(); for (const x of [-3.1, 3.1]) L.at(x, 2.28, 0).cyl(.07, .16, 12, .02).end(); const lm = mat(s, 'gateL', { color: [.4, .3, .2], emissive: [5, 2.0, .5], dust: 0 }); this.mats.push(lm); const l = L.mesh('gateL', s, lm, false); this.ms.push(m, l); this.gates(); this.pods(g); if (this.trial) { this.par = Math.round(len / 5); this.ghost = new Ghost(g, this.trial.id) }
    }
    if (d.type === 'meteor') {
      this.total = 5; this.par = 420; for (let i = 0; i < 6; i++) for (let k = 0; k < 400; k++) { const a = r() * TAU, q = i === 5 ? 250 + r() * 110 : 62 + r() * (60 + i * 32), x = Math.cos(a) * q, z = Math.sin(a) * q; if (this.bad(x, z) || this.flat(g, x, z) > .24 || !g.w.rocks.free(x, z, 2) || this.ps.some(o => Math.hypot(o.x - x, o.z - z) < 48)) continue; this.ps.push(on(x, z)); break }
      this.ps.forEach((p, i) => { const m = g.w.rocks.clone(1 + i % 3, 'meteor'), mt = mat(s, 'met' + i, i === 5 ? { color: [.62, .46, .12], rough: .24, metal: .55, dust: .05 } : { color: [.13, .12, .12], rough: .34, metal: .85, dust: .12 }); this.mats.push(mt); m.material = mt; m.scaling.set(.36, .28, .33); m.rotation.set(i, i * 2, .3); m.position.set(p.x, p.y + .12, p.z); m.isPickable = false; this.ms.push(m) })
    }
    if (d.type === 'star') {
      this.total = 3; this.par = 300; const c = ['cyg', 'uma', 'cas', 'tri', 'cep']; for (let i = 4; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [c[i], c[j]] = [c[j], c[i]] } this.sky = c; let p = [18, -44]; const R = T.canyon.route
      for (let i = 0; i < 3; i++) { let b = 1e9, best = [18, 40]; for (let k = 0; k < 160; k++) { const q = R[5 + Math.floor(r() * 9)], x = q[0] + (r() - .5) * 26, z = q[1] + (r() - .5) * 60, L = Math.hypot(x - p[0], z - p[1]), e = Math.abs(L - 130) * .01 + this.flat(g, x, z) * 6 + (g.w.rocks.free(x, z, 3) ? 0 : 2) + (L < 80 ? 4 : 0) + (this.ps.some(o => Math.hypot(o.x - x, o.z - z) < 60) ? 3 : 0); if (e < b) { b = e; best = [x, z] } } this.ps.push(on(best[0], best[1])); p = best }
      this.ex = [this.ps[0]]; this.pods(g); g.trip.warm([this.exM!]); this.ex = []; this.pods(g)   // 先做好、先不露面：找到星星那一刻才不會卡一下
    }
    if (d.type === 'land') { this.par = 0; this.total = 5; g.pad.show(4, true) }
    if (d.type === 'cave') {
      g.dive(g.cave.toWorld(3.4, 2.6), 0); this.par = 440; const U = [[22, 58], [68, 104], [116, 136], [150, 168], [196, 236]]; U.forEach(([a, b], i) => { const u = a + r() * (b - a); this.ps.push(g.cave.spot(u, (r() < .5 ? -1 : 1) * (3.2 + r() * 1.2), 0)); void i }); this.total = 5; const G = new Geo().col(.8, .8, .78); G.at(0, .7, 0).cyl(.02, 1.4, 8).end(); G.col(.9, .3, .05).at(0, 1.35, 0).box(.34, .34, .03, .01).end(); G.col(.95, .95, .93).at(0, 1.35, -.02).box(.17, .17, .02, .005).end(); G.at(0, 1.35, .02).box(.17, .17, .02, .005).end(); const m = G.mesh('target', s, M.white, false); m.thinInstanceSetBuffer('matrix', new Float32Array(this.ps.flatMap((p, i) => [...Matrix.Compose(Vector3.One(), Quaternion.RotationYawPitchRoll(i, 0, 0), p).asArray()])), 16, true); m.alwaysSelectAsActiveMesh = true; this.ms.push(m)
    }
    if (d.type === 'devil') { this.total = 4; this.par = 330; for (let i = 0; i < 4; i++) { const a = r() * TAU + i * 2.1, q = 95 + i * 52, v = 2.2 + r() * 2, b = a + 1.6 + r(); const o = new Devil(Math.cos(a) * q, Math.sin(a) * q, 60 + r() * 60, 3 + r() * 1.8, Math.cos(b) * v, Math.sin(b) * v, 1e9); this.devs.push({ d: o, k: 0 }); g.w.dust.devils.push(o) } }
    if (d.type === 'repair') {
      this.par = d.cond === 'early' ? 200 : 280; const S = g.S.sim, has = (k: string) => S.mods.some(m => m.kind === k); if (d.cond === 'half') S.battery = 3; const F: DailyRun['todo'] = []
      if (has('tower')) { F.push({ id: 'fuse', at: () => g.view('tower')!.world(.6, 0, -.8), done: () => g.mod('tower')!.ok }); F.push({ id: 'dish', at: () => g.view('tower')!.world(.6, 0, -.9), done: () => !!g.S.flags.dayDish }) }
      F.push({ id: 'valve', at: () => g.view('oxy')!.world(-.2, 0, -.7), done: () => g.mod('oxy')!.ok }); if (has('solar')) F.push({ id: 'dust', at: () => { const v = [...g.views.values()].find(v => v.m.kind === 'solar' && v.m.dust > .22); return v ? v.root.position : V(0, 0, 0) }, done: () => g.S.sim.mods.every(m => m.kind !== 'solar' || m.dust <= .22) })
      const b = S.mods.find(m => m.kind === 'battery') ?? S.mods.find(m => m.kind === 'solar'); if (b) F.push({ id: 'plug', at: () => g.cable ? g.hubNear ?? V(0, 0, 0) : g.views.get(b.id)!.port(), done: () => !!g.S.sim.mods.find(m=>m.id===b.id)?.linked })
      for (let i = F.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [F[i], F[j]] = [F[j], F[i]] } this.todo = F.slice(0, 5); this.total = this.todo.length
      for (const o of this.todo) { if (o.id === 'fuse') g.mod('tower')!.ok = false; if (o.id === 'valve') g.mod('oxy')!.ok = false; if (o.id === 'dust') for (const m of S.mods) if (m.kind === 'solar') m.dust = .85; if (o.id === 'plug') g.unplug(b!.id) } if (this.todo.some(o => o.id === 'dish') && this.todo.findIndex(o => o.id === 'dish') < this.todo.findIndex(o => o.id === 'fuse')) this.todo.sort((x, y) => (x.id === 'dish' ? 1 : 0) - (y.id === 'dish' ? 1 : 0)); delete g.S.flags.dayDish
    }
  }
  private gates() { const f = (p: Vector3, i: number) => Matrix.Compose(Vector3.One(), Quaternion.RotationYawPitchRoll(this.ang[i], 0, 0), p).asArray(); const left = this.ps.map((p, i) => i >= this.got ? f(p, i) : null).filter(Boolean) as number[][]; for (const m of this.ms.slice(0, 2)) { m.setEnabled(left.length > 0); if (left.length) { m.thinInstanceSetBuffer('matrix', new Float32Array(left.flat()), 16, false); m.alwaysSelectAsActiveMesh = true } } }
  /** 路旁的樣本筒 */
  private pods(g: Game) { if (!this.exM) { const G = new Geo(); G.col(.82, .82, .80).at(0, .28, 0).cyl(.13, .46, 18, .03).end(); G.col(.08, .52, .60).at(0, .30, 0).cyl(.134, .16, 18).end(); G.col(.1, .1, .11).at(0, .53, 0).cyl(.07, .06, 14).end(); this.exM = G.mesh('pod', g.w.scene, M.white, false); this.ms.push(this.exM) } const b = this.ex.flatMap(p => [...Matrix.Compose(new Vector3(1.7, 1.7, 1.7), Quaternion.RotationYawPitchRoll(p.x, .12, .1), p).asArray()]); this.exM.setEnabled(b.length > 0); if (b.length) { this.exM.thinInstanceSetBuffer('matrix', new Float32Array(b), 16, false); this.exM.alwaysSelectAsActiveMesh = true } }
  tick(g: Game, dt: number) {
    if (this.over) return
    const d = this.d, h = g.hero.pos
    if (!this.trial && !this.taught) {
      const key = 'how_' + d.type
      const manual = d.type === 'land' ? this.manual
        : d.type === 'repair' ? this.todo.some(o => o.done() && this.repairs.has(({ valve: 'valve', plug: 'cable', dish: 'dish', dust: 'hold_brush', fuse: 'hold_bolt' } as Record<string, string>)[o.id]))
        : d.type === 'star' ? false /* 同一輪撿起時才記錄 */
        : d.type === 'shower' ? this.extra : this.got
      if (manual) g.main!.flags[key] = 1
      this.taught = !!g.main!.flags[key]
    }
    if (d.type === 'shower' && !this.time && Math.hypot(h.x, h.z) < 42) return   // 走到會下隕石的地方才開始算時間
    if (g.mode === 'walk' || g.mode === 'drive' || g.mode === 'mini') this.time += dt
    // 第一次先等玩家自己翻正，長時間卡住才幫忙
    if (g.mode === 'drive' && g.rover.flipped>0 && g.takeHelp('right',g.rover.flipped)) { g.rover.right(); g.snd.thud(.6) }
    if (d.type === 'rally') {
      this.ghost?.tick(this.time); const p = this.ps[this.got]; if (g.mode === 'drive' && p && Math.hypot(h.x - p.x, h.z - p.z) < 6.4) { this.got++; g.snd.gate(this.got); if (g.mode === 'drive') g.rover.gain(.12); const df = this.ghost?.split(this.time) ?? null; g.hud.toast(df !== null ? ic('clock', `${df <= 0 ? '−' : '+'}${Math.abs(df).toFixed(1)}`, df <= 0 ? 'y' : 'n') : this.got < this.total ? `${this.got}/${this.total}` : ic('flag', '', 'y')); if (this.trial && this.got >= this.total) { this.over = true; this.gates(); return g.trialDone(this.trial, this.time, () => this.ghost!.save()) } this.gates(); if (this.got >= this.total) return this.finish(g, [['clock', mmss(this.par), this.time <= this.par], ['box', '5/5', this.extra >= 5]]) }
      const i = this.ex.findIndex(q => Math.hypot(h.x - q.x, h.z - q.z) < 2.9); if (i >= 0) { this.ex.splice(i, 1); this.extra++; this.pods(g); g.snd.pick(); g.hud.toast(ic('box', `${this.extra}/5`, 'y')) }
    }
    if (d.type === 'meteor') {
      let b = 1e9; this.ps.forEach((p, i) => { if (this.ms[i].isEnabled() && !(i === 5 && this.got < 2)) b = Math.min(b, Math.hypot(p.x - h.x, p.z - h.z)) }); const sig = Math.exp(-((b / 70) ** 2)) * .72 + Math.exp(-((b / 11) ** 2)) * .28; g.hud.gauge(b < 1e8 && (g.mode === 'walk' || g.mode === 'drive') ? { html: b < 7 ? ic('hand', '', 'y') : ic('scan', '', sig > .5 ? 'y' : ''), v: sig, lo: .72, hi: 1, p: this.got / this.total } : null); this.lost = b < 45 ? this.lost + dt : 0; this.bt -= dt; if (this.bt < 0) { this.bt = 1.7 - 1.5 * sig; if (sig > .02) g.snd.beep() }
      if (this.got >= this.total && Math.hypot(h.x, h.z) < 24) return this.finish(g, [['clock', mmss(this.par), this.time <= this.par], ['star', '6/6', this.extra > 0]])
    }
    if (d.type === 'shower') {
      const w = this.rain!, p = this.time / this.par, drive = g.mode === 'drive', c = drive ? g.rover.root.absolutePosition : h, v = drive ? g.rover.body.getLinearVelocity() : g.hero.vel; w.update(dt); this.next -= dt; this.chainT -= dt
      // 節奏：慢慢變密，中間喘一口氣，最後一波最多
      const rest = p > .46 && p < .55, last = p > .82 && p < .96; if (rest && !this.calm) { this.calm = true } if (last && this.lastS < 0) { this.lastS = 1; g.hud.banner(icon('meteor', 30), '最後一波'); g.snd.alarm(9, true) }
      if (this.next <= 0 && p < .96) {
        this.next = rest ? 4 : last ? .55 : 2.1 - 1.2 * p + Math.random() * .8; const big = Math.random() < (d.cond === 'big' ? .45 : .14), T = last ? 2.1 : 2.6, a = Math.random() * TAU, aim = Math.random() < .22 && w.calm <= 0, q = aim ? Math.random() * 4 : 11 + Math.random() * (last ? 32 : 24), lead = aim ? .9 : .6 + Math.random() * .4, x = c.x + v.x * T * lead + Math.cos(a) * q, z = c.z + v.z * T * lead + Math.sin(a) * q; if (Math.hypot(x, z) > 38 && !(Math.hypot(x - PIT[0], z - PIT[1]) < 18)) w.drop(x, z, big ? 8.5 + Math.random() * 1.5 : 4.6 + Math.random() * 1.6, T); else this.next = .25 }
      if (Math.random() < dt * .8) { const a = Math.random() * TAU, q = 180 + Math.random() * 260; w.drop(c.x + Math.cos(a) * q, c.z + Math.sin(a) * q, 0, 2.4) }
      const k = w.pick(c, drive ? 3.3 : 2.1); if (k.n) { this.extra += k.n; this.chain = this.chainT > 0 ? this.chain + 1 : 1; this.chainT = 4.5; g.snd.chain(Math.min(6, this.chain)); if (drive) g.rover.gain(.08); if (this.chain >= 4 && this.chain % 2 === 0) { this.extra += 2; g.hud.toast(ic('hand', `×${this.chain}`, 'y') + ic('meteor', '+2', 'y')) } else g.hud.toast(ic('meteor', `+${k.n}`, k.hot ? 'h' : '')) }
      if (this.time >= this.par) return this.finish(g, [['meteor', `${GOAL}`, this.extra >= GOAL], ['warn', '≤4', this.extra > 0 && w.hits <= 4]], this.extra)
    }
    if (d.type === 'land' && g.mode === 'walk' && !g.hud.popping) {
      this.wait -= dt; if (this.wait < 0) {
        const i = this.scores.length, r = this.r, a = r() * TAU, q = 26 + i * 12 + r() * 10; if (i >= 5) { const n = this.scores.reduce((x, y) => x + y, 0); return this.finish(g, [['star', '9', n >= 9], ['star', '13', n >= 13]], n) }
        this.away(g); g.startMini(new LandMini({ first: !g.main!.flags.how_land, loose: true, pad: PAD, from: [Math.cos(a) * q, Math.sin(a) * q], h: 135 + i * 12, wind: (.3 + i * .22) * (d.cond === 'gust' ? 2.1 : 1), fuel: d.cond === 'lean' ? .75 : 1, vy: d.cond === 'fast' ? -23 : -15, done: (x, l) => { this.ship = l; this.manual ||= x.manual; this.scores.push(x.stars); g.hud.toast(stars(x.stars)); this.wait = 1.6 } }))
      }
    }
    if (d.type === 'devil') {
      let best: DailyRun['devs'][0] | null = null; for (const o of this.devs) { const q = Math.hypot(o.d.x - h.x, o.d.z - h.z); if (g.mode === 'drive' && o.k < 1 && q < o.d.r * 2.6) best = o; if (Math.hypot(o.d.x, o.d.z) > 300 || this.bad(o.d.x, o.d.z)) { const l = Math.hypot(o.d.x, o.d.z); const s = l > 300 ? -1 : 1, v = Math.hypot(o.d.vx, o.d.vz); o.d.vx = o.d.x / l * v * s; o.d.vz = o.d.z / l * v * s } if (q < o.d.r * .8) { this.core += dt; if (this.core > 1.5 && !this.extra) { this.extra = 1; g.hud.toast(ic('wind', '', 'y') + ic('check', '', 'y')) } } }
      if (best) { best.k = Math.min(1, best.k + dt / 5); g.jolt(.05); g.hud.gauge({ html: ic('wind', `${(12 + Math.random() * 9).toFixed(0)} m/s`), v: .5 + Math.random() * .3, lo: 0, hi: 1, p: best.k }); if (best.k >= 1) { this.got++; g.snd.ok(); g.hud.toast(ic('wind', `${this.got}/${this.total}`, 'y')); best.d.ttl = best.d.life + 9; g.hud.gauge(null); if (this.got >= this.total) return this.finish(g, [['clock', mmss(this.par), this.time <= this.par], ['wind', '風眼', this.extra > 0]]) } } else g.hud.gauge(null)
    }
    if (d.type === 'star' && this.seen && g.trip.guide && !g.trip.guide.on) { const p = this.ps[this.got]; if (p) g.trip.guide.show(this.sky[this.got], p.x, p.z) }
    if (d.type === 'cave') { if (d.cond === 'dark') g.hero.lampOn = false; if (this.got >= this.total) { const q = g.cave.toWorld(0, 7); if (Math.hypot(h.x - q.x, h.z - q.z) < 4.2) return this.finish(g, [['clock', mmss(this.par), this.time <= this.par], ['beacon', '≤3', g.S.cave.lights.length <= 3]]) } }
    if (d.type === 'repair') {
      const k = Math.min(1, this.time / this.par); g.w.atmo.stormRate = .05; g.w.atmo.stormTarget = k < 1 ? WX[d.wx].storm + .22 * k : .85; if (k > .8 && this.lastS < 0) { this.lastS = 1; g.snd.alarm(4, true); g.hud.toast(ic('wind', '', 'n')) }
      if (this.todo.every(o => o.done()) && g.mode === 'walk') return this.finish(g, [['clock', mmss(this.par), this.time <= this.par], ['bat', '≥6', g.S.sim.battery >= 6]])
    }
  }
  spots(g: Game): Spot[] {
    const d = this.d, L: Spot[] = []; if (this.over) return L
    if (d.type === 'meteor') this.ps.forEach((p, i) => { if (this.ms[i].isEnabled()) L.push({ id: 'met' + i, p: () => p, r: 2.8, icon: 'hand', label: '撿起', hold: 1.3, pri: 2, ok: () => true, run: () => { this.ms[i].setEnabled(false); if (i === 5) { this.extra = 1; g.snd.big(); g.hud.say(A, '哇，好漂亮。'); g.hud.toast(stars(1, 1, 40)) } else { this.got++; this.lost = 0; g.snd.ok(); g.hud.toast(ic('scan', `${this.got}/${this.total}`, 'y')) } } }) })
    if (d.type === 'cave') { const p = this.ps[this.got]; if (p) L.push({ id: 'tg' + this.got, p: () => p, r: 2.6, icon: 'scan', label: '掃描', hold: 1.3, pri: 2 /* 在裂縫邊也先掃描，再爬上去 */, ok: () => true, run: () => { this.got++; g.snd.ok(); g.hud.toast(ic('scan', `${this.got}/${this.total}`, 'y')) } }) }
    if (d.type === 'star') {
      const p = this.ps[this.got]; if (!p) return L; if (!this.seen) L.push({ id: 'sky' + this.got, p: () => g.hero.pos, r: 9, icon: 'star', label: '看星星', pri: 1, ok: () => g.hero.grounded, run: () => { this.pickSky(g, p); g.startMini(new StarGaze({ cg: this.sky[this.got], az: Math.atan2(p.x - g.hero.pos.x, p.z - g.hero.pos.z), dim: this.got > 0, cloud: this.d.wx === 'haze' ? .5 : this.got * .18, done: o => { this.seen = true; this.manual = o.manual; this.scores.push(o.stars); g.main!.flags['cg_' + this.sky[this.got]] = 1; this.ex = [p]; this.pods(g); g.trip.guide!.show(this.sky[this.got], p.x, p.z) } })) } })
      else L.push({ id: 'pod' + this.got, p: () => p, r: 3.2, icon: 'hand', label: '撿起', hold: .8, pri: 1, ok: () => true, run: () => { if (this.manual && !this.trial && !g.assistedHold) g.main!.flags.how_star = 1; this.manual = false; this.got++; this.seen = false; this.ex = []; this.pods(g); g.trip.guide!.hide(); g.snd.ok(); g.hud.toast(ic('box', `${this.got}/${this.total}`, 'y')); if (this.got >= this.total) { const n = this.scores.reduce((a, b) => a + b, 0); this.finish(g, [['clock', mmss(this.par), this.time <= this.par], ['star', '7/9', n >= 7]]) } } })
    }
    if (d.type === 'repair') for (const o of this.todo) {
      if (o.id === 'fuse') L.push({ id: 'dfuse', p: o.at, r: 2.6, icon: 'bolt', label: '修理', hold: 2.4, pri: 1, ok: () => !o.done(), run: () => { g.mod('tower')!.ok = true; g.snd.powerUp() }, tick: (_, dt) => { if (Math.random() < dt * 8) g.spark(g.view('tower')!.world(.6, .9, -.4), 2) } })
      if (o.id === 'dish') L.push({ id: 'ddish', p: o.at, r: 3, icon: 'dish', label: '對準', pri: .5, ok: () => !o.done() && g.mod('tower')!.ok, run: () => g.startMini(new DishMini(() => { g.S.flags.dayDish = 1; g.snd.ok() })) })
      if (o.id === 'valve') L.push({ id: 'dvalve', p: o.at, r: 2.5, icon: 'valve', label: '修理', pri: 1, ok: () => !o.done(), run: () => g.startMini(new ValveMini(() => { g.mod('oxy')!.ok = true })) })
    } return L
  }
  /** 卸完貨的補給艇讓出位置 */
  private away(g: Game) { if (this.ship) { g.w.dropCaster(this.ship.meshes); this.ship.dispose(); this.ship = null } }
  private finish(g: Game, b: [string, string, boolean][], score?: number) { this.over = true; g.hud.gauge(null); const lines: [string, string, boolean][] = [['check', '', true], ...b]; g.dayDone({ stars: lines.filter(x => x[2]).length, t: this.time, par: this.par, lines, score: score ?? this.time }) }
  exit(g: Game) { this.away(g); g.trip.guide?.hide(); g.w.gain = 1; this.rain?.dispose(); this.ghost?.dispose(); for (const m of this.ms) m.dispose(); for (const m of this.mats) m.dispose(); this.ms = []; g.w.dust.devils = g.w.dust.devils.filter(d => !this.devs.some(o => o.d === d)); g.hud.gauge(null); g.w.atmo.stormRate = .06 }
}
