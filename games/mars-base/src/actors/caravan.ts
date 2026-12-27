// 拖車隊：六輪車後面掛兩節拖車——睡覺的艙車、載東西的平台車。用「被拖著走」的幾何算位置：每一節的輪軸永遠跟著前一節的掛鉤，所以轉彎會自然內切、下坡會自己貼地。
import { group } from '../world/group'
import type { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import '@babylonjs/core/Meshes/instancedMesh'
import { Geo, Kit } from '../geo'
import { M, stick } from '../mats'
import { G, Lamp, mat, MarsMat } from '../world/materials'
import type { Terrain } from '../world/terrain'
import type { Dust } from '../world/fx'
import type { Rover } from './rover'

const WR = .40, V = (x: number, y: number, z: number) => new Vector3(x, y, z)
/** 一節拖車。原點在輪軸正中間的地面上，車頭朝 +z；L＝掛鉤到輪軸，B＝輪軸到後掛鉤 */
class Trailer {
  root: TransformNode; x = 0; z = 0; yaw = 0; private wheels: TransformNode[] = []; private spin = 0; private y = 0; private pitch = 0; private roll = 0; rest: Mesh[] = []
  constructor(s: Scene, name: string, public L: number, public B: number, private T: Terrain, wheel: Mesh[], n: number) {
    this.root = new TransformNode(name, s); this.root.rotationQuaternion = new Quaternion()
    for (const z of [-.62, .62]) for (const x of [-1.12, 1.12]) { const w = new TransformNode(name + 'W', s); w.parent = this.root; w.position.set(x, WR, z); for (const m of wheel) { const o = n + this.wheels.length ? m.createInstance(m.name + n + this.wheels.length) : m; o.parent = w; o.layerMask = m.layerMask; (o as any).castS = (m as any).castS; if ((m as any).castS) this.rest.push(o as Mesh) } this.wheels.push(w) }
  }
  /** 直接擺好 */
  put(x: number, z: number, yaw: number) { this.x = x; this.z = z; this.yaw = yaw; this.y = 1e9; this.pose(1) }
  hookX() { return this.x - Math.sin(this.yaw) * this.B } hookZ() { return this.z - Math.cos(this.yaw) * this.B }
  /** hx、hz＝前車的掛鉤；py＝前車的方向，夾角太大（倒車）就整節往旁邊滑，不會折起來 */
  follow(hx: number, hz: number, py: number, dt: number) {
    const ox = this.x, oz = this.z, a = Math.atan2(hx - ox, hz - oz), d = wrap(a - py), k = Math.max(-1.15, Math.min(1.15, d)); this.yaw = wrap(py + k); this.x = hx - Math.sin(this.yaw) * this.L; this.z = hz - Math.cos(this.yaw) * this.L
    const f = (this.x - ox) * Math.sin(this.yaw) + (this.z - oz) * Math.cos(this.yaw); this.spin += f / WR; for (const w of this.wheels) w.rotation.x = this.spin; this.pose(Math.min(1, dt * 9)); return Math.abs(f)
  }
  private pose(k: number) {
    const T = this.T, s = Math.sin(this.yaw), c = Math.cos(this.yaw), h = (r: number, f: number) => T.surface(this.x + c * r + s * f, this.z - s * r + c * f), a = h(-1.12, .7), b = h(1.12, .7), e = h(-1.12, -.7), g = h(1.12, -.7), y = (a + b + e + g) / 4, p = Math.atan2((e + g - a - b) / 2, 1.4), r = Math.atan2((b + g - a - e) / 2, 2.24)
    if (this.y > 1e8 || k >= 1) { this.y = y; this.pitch = p; this.roll = r } else { this.y += (y - this.y) * Math.min(1, k * 1.6); this.pitch += (p - this.pitch) * k; this.roll += (r - this.roll) * k }
    this.root.position.set(this.x, this.y, this.z); Quaternion.RotationYawPitchRollToRef(this.yaw, this.pitch, this.roll, this.root.rotationQuaternion!)
  }
}
export class Caravan {
  a: Trailer; b: Trailer; meshes: Mesh[] = []; on = false; hooked = false; /** 平台車的工作燈還要亮幾秒 */ work = 0; /** 0 收起、1 紮營：遮陽棚打開、燈亮 */ camp = 0; private k = 0; private awn: TransformNode; private win: MarsMat; lamp: Lamp; private bulb: Lamp; bed: TransformNode
  constructor(private s: Scene, T: Terrain, private dust: Dust) {
    const W = new Kit({ alu: M.alu, dark: M.dark }), w = W.g; w.dark.at(0, 0, 0, 0, 0, Math.PI / 2).lathe([[WR * .72, -.13], [WR * .97, -.14], [WR, -.10], [WR, .10], [WR * .97, .14], [WR * .72, .13]], 28).end(); w.alu.at(0, 0, 0, 0, 0, Math.PI / 2).lathe([[.05, -.12], [WR * .74, -.09], [WR * .74, .09], [.05, .12]], 24).end(); for (let i = 0; i < 16; i++) { const q = i / 16 * 6.2832; w.dark.at(0, Math.cos(q) * WR, Math.sin(q) * WR, q).slab(.25, .03, .035).end() } w.alu.cylX(.09, .30, 14)
    const wheel = W.build('twheel', s, null); this.a = new Trailer(s, 'tHab', 2.75, 2.55, T, wheel, 0); this.b = new Trailer(s, 'tBed', 2.55, 2.2, T, wheel, 4); this.win = mat(s, 'tWin', { color: [.5, .42, .3], rough: .3, dust: 0 })
    // 底盤與拖桿：兩節一樣
    const frame = (K: Kit<any>, len: number) => { const g = K.g as Record<string, Geo>; for (const x of [-.58, .58]) g.alu.at(x, .60, -.1).box(.10, .12, len, .02).end(); for (const z of [-len * .42, -.62, 0, .62, len * .36]) g.alu.at(0, .60, z).box(1.2, .08, .08, .01).end(); for (const z of [-.62, .62]) { g.dark.at(0, WR, z).cylX(.05, 2.0, 12).end(); for (const x of [-.7, .7]) g.dark.tube([[x, WR, z], [x * .86, .60, z]], .035, 7) } }
    const A = new Kit({ hull: M.hull, white: M.white, alu: M.alu, dark: M.dark, foil: M.foil, orange: M.orange, cell: M.cell, win: this.win, lampR: M.lampR, decal: M.decal }, { hull: .5, foil: 1.3 }), g = A.g; frame(A, 4.3)
    g.alu.tube([[-.5, .60, 1.95], [0, .52, 2.62]], .04, 8); g.alu.tube([[.5, .60, 1.95], [0, .52, 2.62]], .04, 8); g.dark.at(0, .50, 2.70).cyl(.09, .10, 16).end(); g.dark.at(0, .55, -2.42).box(.16, .10, .34, .02).end()
    // 艙體：橫躺的壓力艙，兩頭圓弧；前後各一圈鋁框、腰線
    g.hull.at(0, 1.62, -.12, Math.PI / 2).lathe([[0, -2.05], [.45, -2.02], [.80, -1.90], [.98, -1.68], [1.02, -1.45], [1.02, 1.45], [.98, 1.68], [.80, 1.90], [.45, 2.02], [0, 2.05]], 40, Math.PI * 2, .5).end(); for (const z of [-1.5, -.5, .5, 1.3]) g.alu.at(0, 1.62, z - .12, Math.PI / 2).torus(1.03, .022, 44, 6).end(); g.foil.at(0, .78, -.12).box(1.1, .24, 3.2, .05).end()
    // 右側門與踏板；兩側圓窗；車頂太陽能板、氣瓶、行李架
    g.dark.at(1.0, 1.52, -.12).box(.10, 1.30, .84, .08).end(); g.white.at(1.055, 1.52, -.12).box(.06, 1.16, .70, .05).end(); g.orange.at(1.10, 1.45, .14).box(.04, .22, .05, .01).end(); g.win.at(1.09, 1.82, -.12, 0, 0, -Math.PI / 2).cyl(.13, .02, 22).end(); g.alu.at(1.095, 1.82, -.12, 0, 0, Math.PI / 2).torus(.14, .02, 24, 6).end(); g.dark.at(1.28, .62, -.12).box(.34, .04, .66, .01).end(); g.dark.at(1.44, .34, -.12).box(.30, .04, .66, .01).end()
    for (const [x, z] of [[-1, -1.05], [-1, -.12], [-1, .82], [1, .82], [1, -1.05]] as const) { const q = x < 0 ? Math.PI / 2 : -Math.PI / 2; g.win.at(x * .985, 1.86, z, 0, 0, q).lathe([[.17, .02], [.10, .035], [0, .04]], 22).end(); g.alu.at(x * .985, 1.86, z, 0, 0, q).torus(.185, .032, 26, 7).end() }
    g.alu.at(0, 2.68, -.12).box(1.30, .04, 2.5, .01).end(); g.cell.at(0, 2.705, -.12).plane(1.22, 2.42, 0, 0, 1, 1).end(); for (const z of [-1.2, .96]) for (const x of [-.45, .45]) g.alu.tube([[x, 2.5, z], [x, 2.68, z]], .02, 6); for (const x of [-.36, .36]) { g.white.at(x, 1.02, 1.98, Math.PI / 2).cyl(.17, .42, 20, .06).end(); g.dark.at(x, 1.02, 2.2).cylZ(.05, .08, 12).end() }
    for (const x of [-1, 1]) stick(g.decal, 'name', x * 1.035, 1.44, x < 0 ? .35 : -1.02, 0, -x * Math.PI / 2, .82); for (const x of [-.42, .42]) g.lampR.at(x, .72, -2.27).box(.16, .06, .03, .006).end(); g.dark.at(0, 2.35, 1.72).box(.10, .3, .10, .02).end(); g.win.at(0, 2.50, 1.76).sphere(.06, 12).end()
    this.meshes.push(...A.build('tHabM', s, this.a.root))
    // 遮陽棚：平常捲在車頂旁邊，紮營時往外放下
    this.awn = new TransformNode('awn', s); this.awn.parent = this.a.root; this.awn.position.set(1.0, 2.42, -.12); const N = new Kit({ alu: M.alu, orange: M.orange, white: M.white, win: this.win }), n = N.g; n.white.at(1.05, 0, 0).box(2.1, .02, 2.9, .004).end(); for (const z of [-1.2, -.4, .4, 1.2]) n.orange.at(1.05, .012, z).box(2.1, .008, .16, .002).end(); for (const z of [-1.4, 1.4]) { n.alu.tube([[0, 0, z], [2.1, 0, z]], .025, 7); n.alu.tube([[2.08, 0, z], [2.08, -2.30, z]], .022, 7) } n.alu.tube([[2.1, 0, -1.4], [2.1, 0, 1.4]], .025, 7); for (let i = 0; i < 6; i++) n.win.at(2.1, -.09, -1.25 + i * .5).sphere(.045, 10).end(); const am = N.build('awn', s, this.awn); this.meshes.push(...am)
    // 平台車：欄杆、工具箱、電池、捲線器；上面留位子放舊探測器
    const E = new Kit({ white: M.white, alu: M.alu, dark: M.dark, orange: M.orange, foil: M.foil, lampR: M.lampR, lampG: M.lampG, decal: M.decal }, { foil: 1.2 }), e = E.g; frame(E, 3.9); e.alu.tube([[-.5, .60, 1.75], [0, .52, 2.42]], .04, 8); e.alu.tube([[.5, .60, 1.75], [0, .52, 2.42]], .04, 8); e.dark.at(0, .50, 2.50).cyl(.09, .10, 16).end()
    e.dark.at(0, .69, -.12).box(1.86, .05, 3.7, .01).end(); for (let i = 0; i < 9; i++) e.alu.at(0, .722, -1.75 + i * .41).slab(1.78, .012, .05).end(); for (const x of [-.94, .94]) { e.white.at(x, .78, -.12).box(.06, .20, 3.72, .015).end(); stick(e.decal, 'stripe', x + Math.sign(x) * .034, .79, -.12, 0, -Math.sign(x) * Math.PI / 2, 1.1); for (const z of [-1.8, -.6, .6, 1.6]) e.alu.tube([[x, .85, z], [x, 1.22, z]], .02, 6); e.alu.tube([[x, 1.22, -1.8], [x, 1.22, 1.6]], .02, 7) }
    e.white.at(0, 1.02, 1.42).box(1.3, .56, .52, .04).end(); e.orange.at(0, 1.02, 1.42).box(.16, .57, .53, .01).end(); e.foil.at(-.45, 1.38, 1.42).box(.36, .16, .40, .03).end(); e.dark.at(.36, 1.42, 1.42).cylX(.16, .40, 20).end(); for (const x of [.15, .57]) e.alu.at(x, 1.42, 1.42).cylX(.21, .02, 20).end(); for (let i = 0; i < 5; i++) e.orange.at(.26 + i * .05, 1.42, 1.42, 0, 0, Math.PI / 2).torus(.165, .022, 22, 6).end(); for (const x of [-.6, .6]) e.lampR.at(x, .74, -2.0).box(.16, .06, .03, .006).end()
    this.meshes.push(...E.build('tBedM', s, this.b.root)); this.bed = new TransformNode('tCargo', s); this.bed.parent = this.b.root; this.bed.position.set(0, .73, -.62)
    this.meshes.push(...this.a.rest, ...this.b.rest); group(this.a.root, 5); group(this.b.root, 3.6)
    this.parts = [...this.a.root.getChildMeshes(), ...this.b.root.getChildMeshes()]
    this.lamp = { pos: new Vector3(), color: new Color3(1, .74, .46), power: 0, range: 17, on: true }; this.bulb = { pos: new Vector3(), color: new Color3(1, .80, .55), power: 0, range: 9, on: true }; G.lamps.push(this.lamp, this.bulb); this.show(false)
  }
  show(on: boolean) { this.on = on; this.a.root.setEnabled(on); this.b.root.setEnabled(on); if (!on) { this.lamp.power = this.bulb.power = 0 } }
  // 只凍結兩節拖車自己的零件。後來裝上平台的探測器仍能轉頭。
  private fixed = false
  private parts: TransformNode[] = []
  private still = 0
  private lock(on: boolean) {
    this.still = 0
    if (this.fixed === on) return
    this.fixed = on
    for (const m of this.parts) {
      if (on) m.freezeWorldMatrix()
      else m.unfreezeWorldMatrix()
    }
  }
  /** 停在一旁等人來掛 */
  park(x: number, z: number, yaw: number) { this.lock(false); this.hooked = false; this.a.put(x, z, yaw); const s = Math.sin(yaw), c = Math.cos(yaw); this.b.put(x - s * (this.a.B + this.b.L), z - c * (this.a.B + this.b.L), yaw) }
  /** 掛到車尾後面，排成一直線 */
  hook(r: Rover) { this.lock(false); this.hooked = true; const f = r.fwd, p = r.root.absolutePosition, y = Math.atan2(f.x, f.z); const s = Math.sin(y), c = Math.cos(y), d = HK + this.a.L; this.a.put(p.x - s * d, p.z - c * d, y); const e = d + this.a.B + this.b.L; this.b.put(p.x - s * e, p.z - c * e, y) }
  /** 前拖桿的位置：走到這裡掛車 */
  tongue() { return V(this.a.x + Math.sin(this.a.yaw) * this.a.L, 0, this.a.z + Math.cos(this.a.yaw) * this.a.L) }
  /** 艙門外、遮陽棚下 */
  porch(r = 2.1, f = -.12) { const s = Math.sin(this.a.yaw), c = Math.cos(this.a.yaw); return V(this.a.x + c * r + s * f, 0, this.a.z - s * r + c * f) }
  update(dt: number, r: Rover, night: number) {
    if (!this.on) return
    const idle = !this.hooked || r.stationary
    if (this.fixed && (!idle || this.camp !== this.k)) this.lock(false)
    if (this.hooked && !this.fixed) {
      const f = r.fwd, p = r.root.absolutePosition, py = Math.atan2(f.x, f.z), hx = p.x - f.x * HK, hz = p.z - f.z * HK; const m = this.a.follow(hx, hz, py, dt); this.b.follow(this.a.hookX(), this.a.hookZ(), this.a.yaw, dt)
      if (m > .02 && Math.random() < m * 1.6) for (const t of [this.a, this.b]) { const q = Math.random() < .5 ? -1.1 : 1.1, s = Math.sin(t.yaw), c = Math.cos(t.yaw); this.dust.puff(t.x + c * q - s * .8, t.root.position.y + .1, t.z - s * q - c * .8, (Math.random() - .5) * .8, .4 + Math.random() * .7, (Math.random() - .5) * .8, { s: .34, gs: 1.1, a: .15, life: 1.3 + Math.random(), g: 1 }) }
    }
    if (!this.fixed) {
      this.k += (this.camp - this.k) * Math.min(1, dt * 1.8)
      if (Math.abs(this.k - this.camp) < .00001) this.k = this.camp
      this.awn.setEnabled(this.k > .02); this.awn.rotation.z = (1 - this.k) * 1.35; this.awn.scaling.set(.12 + .88 * this.k, 1, 1)
      this.still = idle && this.k === this.camp ? this.still + dt : 0
      if (this.still > 1) this.lock(true)
    }
    const k = this.k
    const g = Math.max(.12, night) * (.35 + .65 * k); this.win.emissiveColor.set(5.2 * g, 3.5 * g, 1.8 * g); const s = Math.sin(this.a.yaw), c = Math.cos(this.a.yaw), y = this.a.root.position.y; this.lamp.pos.set(this.a.x + c * 2.6 - s * .1, y + 2.25, this.a.z - s * 2.6 - c * .1); this.lamp.power = 6 * night * k; this.bulb.pos.set(this.a.x - c * 1.6, y + 1.9, this.a.z + s * 1.6); this.bulb.power = 2.2 * night; if (this.work > 0) { this.work -= dt; const q = Math.sin(this.b.yaw), w = Math.cos(this.b.yaw); this.bulb.pos.set(this.b.x + w * 2.4 - q * 2.2, this.b.root.position.y + 3.2, this.b.z - q * 2.4 - w * 2.2); this.bulb.power = 7 * Math.min(1, this.work) * Math.max(.15, night) }
  }
}
/** 車身中心到車尾掛鉤 */
const HK = 2.0, wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))
