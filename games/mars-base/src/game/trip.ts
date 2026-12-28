// 長途遠征的舞台：另一片地（大峽谷）、拖車隊、老探測器、導引星光、落石。關卡流程在 exped.ts。
import { Geo } from '../geo'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Quaternion } from '@babylonjs/core/Maths/math.vector'
import type { Game } from './game'
import { Caravan } from '../actors/caravan'
import { Relic } from '../actors/relic'
import { SkyBook, StarGuide } from './stargaze'
import { PORT } from '../base/extras'
import { Rocket } from '../actors/rocket'
import { Pad } from '../actors/lander'
import { Mate } from '../actors/mate'
import { mat, MarsMat } from '../world/materials'
import { breathe } from '../pre'

export { PORT }
const V = (x: number, y: number, z: number) => new Vector3(x, y, z), TAU = Math.PI * 2, wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms)), smo = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x) }
export const CAMP: [number, number] = [13.2, -30], OLD: [number, number] = [13.2, 250], GATE: [number, number] = [46.2, 380], ENTRY: [number, number, number] = [-44.8, -444, -.08]
export class Trip {
  on = false; ok = false; van: Caravan | null = null; old: Relic | null = null; guide: StarGuide | null = null; slide: Slide | null = null; busy = false; rocket: Rocket | null = null; pad: Pad | null = null; folk: Mate[] = []; private p: Promise<void> | null = null; /** 居民現在擺在哪（0 發射場、1 基地） */ private lived = 0; private cold: Mesh[] = []; private ct = 0; private box: { b: PhysicsBody; n: TransformNode; on: boolean }[] = []; book: SkyBook; private lift = -1; private from = V(0, 0, 0); private lifted: (() => void) | null = null
  constructor(private g: Game) { this.book = new SkyBook(g) }
  /** 還沒看到就先把著色器準備好（沒有顯示的東西也可以）；貼圖還沒到的，之後每隔幾格再試 */
  warm(L: AbstractMesh[]) { for (const m of L) if (m instanceof Mesh && m.material && !m.isReady(true)) this.cold.push(m) }
  /** 背景抓地形、解壓縮；可以重複叫 */
  load() { return this.p ??= (async () => { const w = this.g.w; await w.load2(true); for (let i = 0; i < 660 && !w.terrain.ready2; i++) await wait(30); if (!w.terrain.ready2) { w.terrain.drop2(); throw Error('峽谷貼圖沒到') } this.ok = true })().catch(e => { this.p = null; throw e }) }
  /** 一定要有那片地才能往下走：抓不到就停在一顆「重試」，不會黑著一直等 */
  async sure(dead = () => false) {
    while (!dead()) {
      try { return await this.load() } catch {
        while (!await this.free(dead,true)) {
          const again = await this.g.hud.retry()
          if (dead()) return
          if (again) break
          // 回首頁也可能存不進去。若取消離開，要重新提供載入按鈕。
          this.g.toTitle()
        }
        if (!dead()) this.g.hud.flash(1,.2)
      }
    }
  }
  /** 等玩家回來：暫停中、切到背景都先停著（sheet：連其他面板也等它關掉）。中途重來或回首頁就回傳 true */
  async free(dead: () => boolean, sheet = false) { while (!dead() && (this.g.paused || this.g.shell || document.hidden || (sheet && this.g.hud.veil))) await wait(80); return dead() }
  /** 人多起來以後，主角的影子改用粗略替身 */
  private slim() { const w = this.g.w, t = this.g.hero.thin(); if (t) { w.dropCaster([t[0]]); w.addCaster([t[1]]) } }
  /** 拖車、老探測器這些模型只做一次；挑黑幕或首頁的時候做 */
  make() {
    this.slim(); if (this.van) return; const w = this.g.w, s = w.scene; const van = this.van = Geo.low(() => new Caravan(s, w.terrain, w.dust)); w.addCaster(van.meshes); const old = this.old = Geo.low(() => new Relic(s, w.terrain)); w.addCaster(old.meshes); this.guide = new StarGuide(this.g); this.slide = new Slide(this.g)
    for (const L of [1.95, 1.9]) { const n = new TransformNode('vanB', s); n.rotationQuaternion = new Quaternion(); n.position.y = -300; const b = new PhysicsBody(n, PhysicsMotionType.ANIMATED, false, s), sh = new PhysicsShapeBox(V(0, 1.45, 0), Quaternion.Identity(), V(2.3, 2.6, L * 2.2), s); sh.filterMembershipMask = 0; b.shape = sh; b.disablePreStep = false; this.box.push({ b, n, on: false }) }
    this.warm([...this.van.meshes, ...this.old.meshes, ...this.slide.ms])
  }
  /** 發射場和火箭：第一次用到才做 */
  port() {
    const g = this.g, w = g.w, T = w.terrain, k = g.S.flags.rk ?? 0; if (!this.pad) { this.pad = Geo.low(() => new Pad(w.scene, T, PORT[0], PORT[1], true)); this.pad.show(4, true); w.addCaster(this.pad.meshes); this.rocket = Geo.low(() => new Rocket(w.scene)); w.addCaster([...this.rocket.meshes, ...this.rocket.upper]); this.warm([...this.pad.root.getChildMeshes(), ...this.rocket.root.getChildMeshes()]) } w.rocks.clear(PORT[0], PORT[1], 13); w.rockBody(); this.pad.root.setEnabled(!this.on); const r = this.rocket!; r.root.setEnabled(k > 0 && !this.on); if (k) { r.stack(k === 1); r.fin = 0; r.settle(T, PORT[0], PORT[1]); r.update(0, w.cam.position) }
  }
  /** 新來的居民：剛下火箭在發射場，之後就住在基地 */
  town() {
    const g = this.g, w = g.w, n = g.S.flags.folk ?? 0; this.port(); this.slim(); while (this.folk.length < n) { const m = new Mate(w.scene, w.terrain, w.dust, w.tracks); m.make(); w.addCaster(m.meshes); this.folk.push(m) }
    this.folk.forEach((m, i) => { if (i >= n) return m.show(false); const tn = g.S.flags.town ? 1 : 0; if (m.here && this.lived === tn) return; const p = tn ? [7 - i * 13, -12 - i * 2] : [PORT[0] + 5 + i * 1.6, PORT[1] + 6.5 - i * 1.4]; m.put(V(p[0], w.terrain.surface(p[0], p[1]), p[1]), .8); m.show(true) }); this.lived = g.S.flags.town ? 1 : 0
  }
  /** 大家站在一起看火箭 */
  gather(at: (r: number, f: number, h: number) => Vector3) { const g = this.g, c = at(0, 0, 0), y = Math.atan2(PORT[0] - c.x, PORT[1] - c.z); [g.mate, ...this.folk].forEach((m, i) => { if (!m.here) return; m.put(at([1.3, -1.4, 2.5][i] ?? 0, [.5, .3, -.3][i] ?? 0, 0), y); m.job = { p: m.pos.clone(), r: 3, look: V(PORT[0], c.y, PORT[1]), act: false, t: 14 } }) }
  /** 若海下車，站在遮陽棚外看天空 */
  crew() { const g = this.g, m = g.mate; m.make(); g.w.addCaster(m.meshes); m.put(this.porch(3.1, 1.2), .3); m.show(true); m.follow = false }
  /** 基地那片地上的東西跟著基地一起收、一起擺 */
  vis(on: boolean) { const k = this.g.S.flags.rk ?? 0, t = this.g.S.trip; this.pad?.root.setEnabled(on && (k > 0 || this.g.step.m === 11)); this.rocket?.root.setEnabled(on && k > 0); for (const m of this.folk) if (m.here) { m.root.setEnabled(on); for (const o of m.meshes) o.setEnabled(on) } if (this.van?.on || !on) { this.van?.a.root.setEnabled(on); this.van?.b.root.setEnabled(on) } if (t.old === 4) this.old?.show(on) }
  /** 依存檔擺好拖車、老探測器、火箭和居民 */
  dress() {
    const f = this.g.S.flags; if (f.rk || this.g.S.step >= 0 && this.g.step.m === 11) this.town(); else { this.pad?.root.setEnabled(false); this.rocket?.root.setEnabled(false); this.rocket?.free(); for (const m of this.folk) m.show(false) }
    const g = this.g, t = g.S.trip; if (!t.van && !t.hook && !t.old && !this.on) { this.van?.show(false); this.old?.show(false); this.guide?.hide(); return } this.make(); const v = this.van!, o = this.old!; this.lift = -1; this.slide!.stop(); this.guide!.hide()
    v.show(!!t.van || t.hook); if (t.hook) v.hook(g.rover); else if (t.van) v.park(...t.van); v.camp = t.camp; o.clean = t.old > 0 ? 1 : 0; o.wake = t.old > 1 ? 1 : 0; o.follow = t.old === 2 || t.old === 4; o.show(t.old === 4 ? !this.on : t.old === 3 || this.on)
    if (this.on) { if (v.on && v.camp) this.crew(); else g.mate.show(false) } else if (t.van) { g.w.rocks.clear(t.van[0], t.van[1], 4); g.w.rocks.clear(t.van[0] - Math.sin(t.van[2]) * 5, t.van[1] - Math.cos(t.van[2]) * 5, 4) }
    if (t.old === 3) o.load(v.bed); else if (t.old === 4) { const T = g.w.terrain; o.put(6.4, -13, -2.4); void T } else if (t.old === 2) o.put(g.S.hero[0] + 3, g.S.hero[1] + 1, 0); else o.put(OLD[0], OLD[1], -2.5)
  }
  /** 把人和車放進大峽谷 */
  enter(h: number[], r: number[]) {
    const g = this.g, w = g.w, T = w.terrain; this.make(); this.on = g.S.trip.in = true; g.showBase(false); w.use(1); g.rover.root.setEnabled(true); g.cave.shaftWall.setEnabled(false); this.put(h, r); this.dress(); void T
  }
  put(h: number[], r: number[]) {
    const g = this.g, T = g.w.terrain, dr = g.mode === 'drive' || (g.mode === 'cine' && (g as any)._back === 'drive'); g.rover.teleport(V(r[0], T.surface(r[0], r[1]) + 1, r[1]), r[2]); if (!dr) g.hero.teleport(V(h[0], T.height(h[0], h[1]), h[1]), h[2]); g.yaw = dr ? r[2] : h[2]; g.snap(); if (g.S.trip.hook) this.van!.hook(g.rover)
  }
  /** 回到基地那片地 */
  leave() { if (!this.on) return; const g = this.g; this.on = g.S.trip.in = false; this.guide!.hide(); this.slide!.stop(); g.w.use(0); g.showBase(true); g.mate.root.setEnabled(g.mate.here) }
  /** 換地方途中重來、回首頁：還沒做完的那一次作廢 */
  abort() { this.turn++; this.busy = false }
  private turn = 0
  /** 換地方：黑幕 → 換地 → 等地面鋪好、著色器好了 → 亮 → 接著做 then。暫停時整段停住 */
  async go(place: () => void, then: () => void) {
    if (this.busy) return; const g = this.g, id = ++this.turn, dead = () => id !== this.turn; this.busy = true; g.frozen = true; g.hud.flash(1, .35)
    try {
      await wait(380); if (!this.ok) await this.sure(dead); if (await this.free(dead) || !this.ok) return; place(); await breathe(); if (dead()) return; g.w.atmo.update(0); g.w.atmo.flushEnv(); const t0 = performance.now(); let n = 0; while (!dead() && performance.now() - t0 < 1500 && n < 6) { await wait(40); n = g.w.terrain.calm ? n + 1 : 0 } if (await this.free(dead)) return
    } finally { if (!dead()) { this.busy = false; g.frozen = false; g.gov.rest(); g.hud.flash(0, .7) } }
    then()
  }
  /** 絞盤把老探測器拉上平台車 */
  haul(cb: () => void) { const o = this.old!; this.lifted = cb; this.lift = 0; this.from.copyFrom(o.pos); o.follow = false; o.held = true; this.van!.work = 7 }
  /** 營帳外、看得到天的位置 */
  porch(r = 3.4, f = .4) { const p = this.van!.porch(r, f); p.y = this.g.w.terrain.height(p.x, p.z); return p }
  // 拖車停妥後只需讓 Havok 接收最後一次碰撞盒更新。
  private boxTime = 0
  get movingBoxes() { return this.boxTime > 0 }
  update(dt: number, live: boolean) {
    this.boxTime -= dt
    this.book.update(!this.on && !this.g.cave.on); if (this.cold.length && ++this.ct % 5 === 0) this.cold = this.cold.filter(m => !m.isDisposed() && !m.isReady(true))
    if (!this.on && !this.g.cave.on) { for (const m of this.folk) if (m.here) m.think(dt, this.g.hero.pos, () => this.g.job(m)); if (this.pad?.root.isEnabled()) this.pad.update(this.g.t, Math.max(this.g.w.atmo.k[3], this.g.w.atmo.k[0])) }
    const v = this.van, o = this.old; if (!v || !o) return; const g = this.g, A = g.w.atmo, night = Math.max(A.k[3], A.k[0] * .7), h = g.hero.pos
    { const q = g.rover.root.absolutePosition; let d = Math.hypot(q.x - h.x, q.z - h.z); if (v.on) d = Math.min(d, Math.hypot(v.a.x - h.x, v.a.z - h.z), Math.hypot(v.b.x - h.x, v.b.z - h.z)); g.hero.dim = this.on && g.mode === 'walk' ? .22 + .78 * smo((d - 2.2) / 5) : 1 }
    if (v.on) {
      if (v.camp && v.hooked && g.mode === 'drive' && Math.abs(g.rover.speed) > 1.5) { v.camp = g.S.trip.camp = 0; if (this.on) g.mate.show(false) } v.update(dt, g.rover, night)
      // 停著的時候拖車才有碰撞；開車時關掉，不會跟自己的車打架
      const solid = !g.rover.driven && Math.abs(g.rover.speed) < .4; for (let i = 0; i < 2; i++) { const t = i ? v.b : v.a, b = this.box[i]; if (solid && (!b.on || !b.n.position.equals(t.root.position) || !b.n.rotationQuaternion!.equals(t.root.rotationQuaternion!))) { this.boxTime = .1; b.n.position.copyFrom(t.root.position); b.n.rotationQuaternion!.copyFrom(t.root.rotationQuaternion!) } if (solid !== b.on) { this.boxTime = .1; b.on = solid; b.b.shape!.filterMembershipMask = solid ? 1 : 0 } }
    } else for (const b of this.box) if (b.on) { b.on = false; b.b.shape!.filterMembershipMask = 0 }
    if (this.lift >= 0) {
      this.lift += dt / 2.6; const k = this.lift, e = v.bed.absolutePosition, bk = v.b, s = Math.sin(bk.yaw), c = Math.cos(bk.yaw), rx = bk.x - s * 3.6, rz = bk.z - c * 3.6, y = g.w.terrain.surface(rx, rz), a = smo(k / .42), b = smo((k - .42) / .58); o.root.parent = null
      o.root.position.set(this.from.x + (rx - this.from.x) * a + (e.x - rx) * b, (g.w.terrain.surface(this.from.x + (rx - this.from.x) * a, this.from.z + (rz - this.from.z) * a)) * (1 - b) + e.y * b + Math.sin(b * Math.PI) * .18, this.from.z + (rz - this.from.z) * a + (e.z - rz) * b); void y; const q = Math.atan2(rx - this.from.x, rz - this.from.z), t = bk.yaw, w = q + Math.atan2(Math.sin(t - q), Math.cos(t - q)) * smo(k / .45); Quaternion.RotationYawPitchRollToRef(w, -.42 * Math.sin(Math.min(1, b * 1.15) * Math.PI), 0, o.root.rotationQuaternion!)
      if (k >= 1) { this.lift = -1; o.load(v.bed); g.S.trip.old = 3; g.snd.clunk(); this.lifted?.(); this.lifted = null }
    }
    if (o.on) o.update(dt, live && (!o.follow || Math.hypot(h.x - o.pos.x, h.z - o.pos.z) < (this.on ? 90 : 16)) ? h : null, night); this.guide!.update(dt); this.slide!.update(dt)
    if (this.on && g.mate.here) g.mate.think(dt, h, () => { const p = this.porch(3 + Math.random() * 1.5, -1 + Math.random() * 2); return { p, r: .7, look: V(p.x, p.y, p.z + 60), act: false, t: 8 + Math.random() * 8 } })
  }
  /** 離營車夠近就能補氧氣 */
  near(p: Vector3) { const v = this.van; return !!v?.on && Math.hypot(p.x - v.a.x, p.z - v.a.z) < 7 }
  tune() { const A = this.g.w.atmo; return A.k[3] > .5 ? 'stars' : 'explore' }
  /** 地圖上要標的地方 */
  pins(): [number, number, string][] { const v = this.van, t = this.g.S.trip, L: [number, number, string][] = []; if (v?.on && !t.hook) L.push([v.a.x, v.a.z, 'home']); if (t.old < 3) L.push([OLD[0], OLD[1], this.g.S.flags.sky ? 'scan' : '']); return L.filter(p => p[2]) }
  /** 卡住了：回到路線上最近的地方 */
  rescue() { const g = this.g, R = g.w.terrain.canyon.route, p = g.hero.pos; let b = 0, bd = 1e9; R.forEach(([x, z], i) => { const d = Math.hypot(x - p.x, z - p.z); if (d < bd) { bd = d; b = i } }); const n = R[Math.min(R.length - 1, b + 1)], o = R[b], y = Math.atan2(n[0] - o[0], n[1] - o[1]); if (g.mode === 'drive') g.leave(true); g.endCam(); const c = Math.cos(y), s = Math.sin(y); this.put([o[0] + c * 3.4, o[1] - s * 3.4, y], [o[0], o[1], y]) }
  /** 存檔前把拖車的位置記下來 */
  save() { const v = this.van, t = this.g.S.trip; if (v?.on && !t.hook) t.van = [v.a.x, v.a.z, v.a.yaw] }
}
/** 落石：從岩壁上滾下來一串大石頭，會沿著坡彈跳，撞到車會把車撞歪 */
export class Slide {
  ms: Mesh[] = []; private m: MarsMat; private r: { p: Vector3; v: Vector3; s: number; w: Vector3; q: Quaternion; w8: number }[] = []; t = -1; hits = 0; private n = V(0, 1, 0)
  constructor(private g: Game) { const s = g.w.scene; this.m = mat(s, 'slide', { color: [.30, .155, .09], rough: .92, dust: .5 }); for (let i = 0; i < 9; i++) { const m = i < 3 ? g.w.rocks.clone(i, 'slide') : this.ms[i % 3].clone('slide'); m.material = this.m; m.isPickable = false; m.rotationQuaternion = new Quaternion(); m.setEnabled(false); this.ms.push(m) } g.w.addCaster(this.ms) }
  /** 從 x、z 附近最陡的高處開始滾，朝著路上那一點 */
  start(x: number, z: number) {
    const T = this.g.w.terrain; let ba = 0, by = -1e9; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, y = T.height(x + Math.sin(a) * 58, z + Math.cos(a) * 58); if (y > by) { by = y; ba = a } }
    this.t = 0; this.hits = 0; this.r = this.ms.map((m, i) => { const a = ba + (Math.random() - .5) * .42, d = 50 + Math.random() * 16, p = V(x + Math.sin(a) * d, 0, z + Math.cos(a) * d), s = i < 2 ? 2.0 + Math.random() * .5 : .5 + Math.random() * .9; p.y = T.surface(p.x, p.z) + s * .5; m.scaling.set(s, s * .86, s * 1.1); m.setEnabled(false); return { p, v: V(-Math.sin(a) * (4 + Math.random() * 3), 1, -Math.cos(a) * (4 + Math.random() * 3)), s, w: V(Math.random() - .5, Math.random() - .5, Math.random() - .5), q: Quaternion.RotationYawPitchRoll(i, i * 2, 0), w8: i * .34 + Math.random() * .3 } })
  }
  stop() { this.t = -1; for (const m of this.ms) m.setEnabled(false) }
  update(dt: number) {
    if (this.t < 0) return; this.t += dt; const g = this.g, T = g.w.terrain, rv = g.rover, c = rv.root.absolutePosition; let alive = false
    this.r.forEach((o, i) => {
      const m = this.ms[i]; if (this.t < o.w8) { alive = true; return } if (!m.isEnabled(false)) { if (this.t > 24) return; m.setEnabled(true); if (i % 3 === 0) g.snd.crack(.9) } alive = true
      const y = T.surface(o.p.x, o.p.z) + o.s * .42; o.v.y -= 3.71 * dt; o.p.x += o.v.x * dt; o.p.y += o.v.y * dt; o.p.z += o.v.z * dt; const sp = Math.hypot(o.v.x, o.v.z)
      if (o.p.y < y) { T.normal(o.p.x, o.p.z, this.n, 1.4); const n = this.n, d = Vector3.Dot(o.v, n), b = d < -1.6 ? 1.42 : 1; o.v.x -= n.x * d * b; o.v.y -= n.y * d * b; o.v.z -= n.z * d * b; o.p.y = y; const f = Math.exp(-dt * (.32 + Math.max(0, n.y - .93) * 9)); o.v.x = o.v.x * f + n.x * 3.4 * dt; o.v.z = o.v.z * f + n.z * 3.4 * dt; if (d < -2.2) { const D = Math.hypot(o.p.x - c.x, o.p.z - c.z); g.snd.thud(Math.min(.9, 14 / (6 + D))); if (D < 40) g.jolt(.5 * (1 - D / 40)); for (let k = 0; k < 5; k++) g.w.dust.puff(o.p.x, y - o.s * .3, o.p.z, (Math.random() - .5) * 3, .8 + Math.random(), (Math.random() - .5) * 3, { s: .5 + o.s * .4, gs: 1.8, a: .28, life: 1.8 }) } else if (sp > 1 && Math.random() < dt * 5) g.w.dust.puff(o.p.x, y - o.s * .3, o.p.z, 0, .5, 0, { s: .5, gs: 1.4, a: .2, life: 1.4 }) }
      const w = sp / Math.max(.4, o.s * .5) * dt; o.q = Quaternion.RotationAxis(V(o.v.z + .01, 0, -o.v.x).normalize(), w).multiply(o.q); m.rotationQuaternion!.copyFrom(o.q); m.position.copyFrom(o.p)
      const dx = c.x - o.p.x, dz = c.z - o.p.z, d = Math.hypot(dx, dz); if (d < 1.5 + o.s * .5 && sp > 2) { this.hits++; rv.push(3.5, Math.atan2(dx, dz)); g.jolt(1); g.snd.thud(1); o.v.x = -o.v.x * .4; o.v.z = -o.v.z * .4 }
    })
    if (!alive || this.t > 40) this.stop()
  }
}
