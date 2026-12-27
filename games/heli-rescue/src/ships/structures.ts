import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import type { Scene } from '@babylonjs/core/scene'
import { Geo } from '../core/geo'
import { mats } from '../core/mats'
import { clamp, fbm3, rng, V, smooth } from '../core/math'
import type { Waves } from '../sea/waves'
import { decal, house, makeRaft, railStrip, Ship, win } from './ship'
type P3 = [number, number, number]
const STEEL = () => mats.surf('hull', { bump: 0.5 })
/** 固定在海床或岸上的結構：不跟浪動 */
export class Fixed extends Ship {
  constructor(scene: Scene, name: string, L: number) { super(scene, { L, B: 1, D: 0, draft: 0, sheer: 0, bow: 0.3, side: [1, 1, 1], strip: [1, 1, 1], bottom: [1, 1, 1], name }); this.float = false }
  update(dt: number, _w: Waves) { if (dt <= 0) { Quaternion.RotationYawPitchRollToRef(this.heading, 0, 0, this.q); this.snap() } }
  sub() { /* 不動 */ }
}
/** 桁架：四根主柱＋交叉撐桿 */
function lattice(g: Geo, y0: number, y1: number, w0: number, w1: number, n: number, r: number, seg = 5) {
  const at = (k: number): P3[] => { const w = w0 + (w1 - w0) * k, y = y0 + (y1 - y0) * k; return [[-w, y, -w], [w, y, -w], [w, y, w], [-w, y, w]] }
  for (let c = 0; c < 4; c++) g.tube([at(0)[c], at(1)[c]], r, seg + 1)
  for (let i = 0; i < n; i++) { const a = at(i / n), b = at((i + 1) / n); for (let c = 0; c < 4; c++) { const d = (c + 1) % 4; g.tube([a[c], b[d]], r * 0.55, seg - 1); if (i % 2) g.tube([a[d], b[c]], r * 0.55, seg - 1); g.tube([b[c], b[d]], r * 0.55, seg - 1) } }
}
const deckPlate = (g: Geo, x: number, y: number, z: number, w: number, d: number, t = 0.7) => { g.at([x, y - t / 2, z], null, (q) => q.box(w, t, d, 0.06)) }
const ringRail = (r: Geo, x0: number, x1: number, z0: number, z1: number, y: number, h = 1.1) => railStrip(r, [[x0, y, z0], [(x0 + x1) / 2, y, z0], [x1, y, z0], [x1, y, (z0 + z1) / 2], [x1, y, z1], [(x0 + x1) / 2, y, z1], [x0, y, z1], [x0, y, (z0 + z1) / 2], [x0, y, z0]], h)
/** 直升機坪標線（平台、醫院共用） */
export const padMark = (letter: string, ground: string, line = '#e6e2d2') => mats.once('pad' + letter + ground, 512, 512, (c) => { c.fillStyle = ground; c.fillRect(0, 0, 512, 512); c.globalAlpha = 0.16; for (let i = 0; i < 900; i++) { c.fillStyle = i % 2 ? '#000' : '#fff'; c.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 12, 1 + Math.random() * 3) } c.globalAlpha = 1; c.strokeStyle = line; c.lineWidth = 12; c.beginPath(); c.arc(256, 256, 236, 0, 7); c.stroke(); c.strokeStyle = '#d8a51c'; c.lineWidth = 18; c.beginPath(); c.arc(256, 256, 138, 0, 7); c.stroke(); c.fillStyle = line; c.font = '900 170px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(letter, 256, 266) }, (m) => { m.roughness = 0.8; m.zOffset = -1 })
export function padDisc(s: Ship, x: number, y: number, z: number, r: number, m: PBRMaterial, n = 8) { const g = new Geo(), o = g.v(x, y, z, 0, 1, 0, 0.5, 0.5), e: number[] = []; for (let i = 0; i <= n; i++) { const a = (i + 0.5) / n * 6.283185, c = Math.cos(a), q = Math.sin(a), k = n < 12 ? 1.06 : 1; e.push(g.v(x + c * r * k, y, z + q * r * k, 0, 1, 0, 0.5 + c * 0.5, 0.5 + q * 0.5)) } for (let i = 0; i < n; i++) g.tri(o, e[i], e[i + 1]); const b = g.build('padm', s.scene, m, s.root); b.receiveShadows = true; return b }
export interface Seg { a: Vector3; b: Vector3; r: number }

// ---- 離岸風機 ----
export const HUBH = 82, BLADE = 46
/** 整座風場：塔身與機艙一次繪製、葉片一次繪製。葉片會轉，是真的會打到人的障礙 */
export class WindFarm extends Fixed {
  spin: number[] = []; ang: number[] = []; at: Vector3[] = []; yaw = 0; blades!: Mesh; broken = -1; private bm!: Float32Array; private flying: { p: Vector3; v: Vector3; q: Quaternion; w: number } | null = null
  constructor(scene: Scene, spots: Vector3[], yaw: number) {
    super(scene, '風場', 1400); this.yaw = yaw; this.at = spots; this.pos.copyFrom(spots[0]); const g = new Geo(), r = new Geo(), W: P3 = [0.80, 0.81, 0.80]; g.uvs = 0.10
    g.color = [0.80, 0.52, 0.03]; g.at([0, 5, 0], null, (q) => q.cyl(3.3, 3.2, 26, 22, false)); g.at([0, 17.6, 0], null, (q) => q.cyl(5.2, 5.2, 0.35, 22)); for (const a of [0.5, 1.1]) g.tube([[Math.cos(a) * 3.9, -4, Math.sin(a) * 3.9], [Math.cos(a) * 3.9, 17.6, Math.sin(a) * 3.9]], 0.2, 6); g.color = W; g.at([0, 18 + (HUBH - 21) / 2, 0], null, (q) => q.cyl(2.9, 1.75, HUBH - 21, 26, false))
    // 機艙：圓角長箱，尾端是吊掛平台
    g.surf((u, v) => { const a = u * 6.283185, z = -9 + 15.5 * v, k = Math.min(1, v * 9, (1 - v) * 5 + 0.62), p = 0.42, c = Math.cos(a), s = Math.sin(a), x = Math.sign(c) * Math.abs(c) ** p * 2.35 * k, y = Math.sign(s) * Math.abs(s) ** p * 2.3 * k; return [x, HUBH + y, z, c, s, v > 0.93 ? 0.8 : v < 0.05 ? -0.8 : 0, u * 3, v * 3] }, 32, 20); g.at([0, HUBH, -8.9], null, (q) => q.box(4.4, 4.3, 0.3, 0.1))
    g.color = [0.55, 0.06, 0.03]; g.at([0, HUBH + 2.42, -6.6], null, (q) => q.box(5.0, 0.16, 5.2, 0.03)); g.color = [0.78, 0.79, 0.78]; g.at([0, HUBH + 2.52, -6.6], null, (q) => q.box(1.0, 0.03, 5.0, 0.004)); g.at([0, HUBH + 2.52, -6.6], null, (q) => q.box(4.8, 0.03, 1.0, 0.004)); g.color = [0.35, 0.36, 0.36]; for (const k of [-1, 1]) g.at([k * 1.5, HUBH + 3.3, 0.6], null, (q) => q.cyl(0.05, 0.03, 1.9, 6)); g.at([0, HUBH + 2.6, -2.4], null, (q) => q.box(3.6, 0.7, 2.2, 0.1))
    // 輪轂
    g.color = W; g.at([0, HUBH, 7.3], [90, 0, 0], (q) => q.sphere(1.75, 2.3, 1.75, 20)); railStrip(r, [[-2.5, HUBH + 2.5, -4.1], [-2.5, HUBH + 2.5, -9.1], [0, HUBH + 2.5, -9.1], [2.5, HUBH + 2.5, -9.1], [2.5, HUBH + 2.5, -4.1]], 1.1); const ring: P3[] = []; for (let i = 0; i <= 14; i++) ring.push([Math.cos(i / 14 * 6.283) * 5.0, 17.8, Math.sin(i / 14 * 6.283) * 5.0]); railStrip(r, ring, 1.1)
    const b = new Geo(); b.color = [0.80, 0.81, 0.80]; for (let k = 0; k < 3; k++) b.at([0, 0, 0], [0, 0, k * 120], (q) => q.surf((u, v) => { const a = u * 6.283185, y = 1.2 + (BLADE - 1.2) * v, w = v < 0.08 ? 1.0 : 2.05 * (1 - (v - 0.08) / 0.92) ** 0.72 + 0.16, t = v < 0.08 ? 1.0 : 0.36 * (1 - v) + 0.045, tw = (1 - v) * 0.42 + 0.06, c = Math.cos(a), s = Math.sin(a), x = c * w * 0.9 + w * 0.35 * Math.min(1, v * 10), z = s * t; return [x * Math.cos(tw) - z * Math.sin(tw), y, x * Math.sin(tw) + z * Math.cos(tw), c * t, 0, s * w, u, v * 6] }, 12, 14)); b.color = [0.55, 0.06, 0.03]
    const mt = mats.surf('hull', { bump: 0.25, rough: 0.85 }), body = this.add(g, mt, true), rails = this.add(r, this.rail), M: number[] = [], q = Quaternion.RotationYawPitchRoll(yaw, 0, 0); this.blades = this.add(b, mt, true)
    for (const p of spots) { M.push(...Matrix.Compose(Vector3.One(), q, p.subtract(spots[0])).asArray()); this.spin.push(0.55 + (this.spin.length * 7 % 5) * 0.05); this.ang.push(this.ang.length * 1.3) } const F = new Float32Array(M); for (const m of [body, rails]) { m.thinInstanceSetBuffer('matrix', F, 16, true); m.alwaysSelectAsActiveMesh = true } this.bm = new Float32Array(M.length); this.blades.alwaysSelectAsActiveMesh = true; this.turn(0); this.blades.thinInstanceSetBuffer('matrix', this.bm, 16, false)
    const s = Math.sin(yaw), c = Math.cos(yaw); this.collide(spots.flatMap((p) => { const o = p.subtract(spots[0]); return [[o.x, 39, o.z, 4.0, 78, 4.0], [o.x - s * 1.2, HUBH, o.z - c * 1.2, 4.7, 4.9, 15.6, yaw]] }) as any); this.spin0 = [...this.spin]; this.foot = [0, 1, 2].map(() => [0, 0, 0, 0, 3.4, 0.9, 5, 0.8]); spots.forEach((p) => { this.lamps.push({ p: V(p.x - spots[0].x - s * 2, HUBH + 4.4, p.z - spots[0].z - c * 2), c: [1, 0.07, 0.04], i: 2.6, size: 1.4 }) })
  }
  private spin0: number[] = []
  reset() { this.spin = [...this.spin0]; this.broken = -1; this.flying = null }
  /** 整組葉片斷落 */
  snap_(i: number) { this.broken = i; this.flying = { p: this.hubAt(i), v: V(Math.sin(this.yaw) * 3.5, 1.5, Math.cos(this.yaw) * 3.5), q: new Quaternion(), w: 0.6 } }
  get fallen() { return this.flying?.p ?? null }
  /** 機艙頂吊掛平台（世界座標）；i = 第幾座 */
  deck(i: number, x = 0, z = -6.6) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), p = this.at[i]; return V(p.x + x * c + z * s, HUBH + 2.52, p.z - x * s + z * c) }
  private hubAt(i: number) { const p = this.at[i]; return V(p.x + Math.sin(this.yaw) * 7.4, HUBH, p.z + Math.cos(this.yaw) * 7.4) }
  private t0 = new Matrix(); private qa = new Quaternion(); private qb = new Quaternion()
  turn(dt: number) {
    for (let i = 0; i < this.at.length; i++) { this.ang[i] += this.spin[i] * dt; const h = this.hubAt(i).subtractInPlace(this.at[0]); Quaternion.RotationYawPitchRollToRef(this.yaw, 0, 0, this.qa); Quaternion.RotationYawPitchRollToRef(0, 0, this.ang[i], this.qb); this.qa.multiplyToRef(this.qb, this.qa); Matrix.ComposeToRef(Vector3.OneReadOnly as Vector3, this.qa, h, this.t0); if (i === this.broken && this.flying) { const f = this.flying; f.v.y -= 9.81 * dt; f.p.addInPlaceFromFloats(f.v.x * dt, f.v.y * dt, f.v.z * dt); f.w += dt * 0.35; Quaternion.RotationYawPitchRollToRef(this.yaw, Math.min(1.35, (f.w - 0.6) * 1.1), this.ang[i] + f.w, this.qa); Matrix.ComposeToRef(Vector3.OneReadOnly as Vector3, this.qa, f.p.subtract(this.at[0]), this.t0) } this.t0.copyToArray(this.bm, i * 16) }
    if (dt) this.blades.thinInstanceBufferUpdated('matrix')
  }
  /** 離飛機近的葉片（世界座標線段） */
  segs(p: Vector3): Seg[] { const o: Seg[] = [], ux = Math.cos(this.yaw), uz = -Math.sin(this.yaw); for (let i = 0; i < this.at.length; i++) { if (i === this.broken || Math.hypot(this.at[i].x - p.x, this.at[i].z - p.z) > 90) continue; const h = this.hubAt(i); for (let k = 0; k < 3; k++) { const a = this.ang[i] + k * 2.0944, sx = -Math.sin(a) * BLADE, y = Math.cos(a) * BLADE; o.push({ a: h, b: V(h.x + ux * sx, h.y + y, h.z + uz * sx), r: 1.2 }) } } return o }
  /** 塔與機艙：給淨空判定 */
  /** 輕鬆難度的保護：轉動的葉輪前面有一道看不見的牆，衝過去會被擋住並往旁邊滑開。把要加的推力寫進 out */
  fend(p: Vector3, v: Vector3, r: number, push: boolean, out: Vector3) {
    const nx = Math.sin(this.yaw), nz = Math.cos(this.yaw), ux = nz, uz = -nx
    for (let i = 0; i < this.at.length; i++) {
      if (i === this.broken || Math.hypot(this.at[i].x - p.x, this.at[i].z - p.z) > BLADE + 60) continue; const h = this.hubAt(i), dx = p.x - h.x, dz = p.z - h.z, dn = dx * nx + dz * nz, dl = dx * ux + dz * uz; if (Math.hypot(dl, p.y - h.y) > BLADE + r + 3) continue
      const d = Math.abs(dn) - r - 1.5, sg = dn < 0 ? -1 : 1, vi = -(v.x * nx + v.z * nz) * sg; if (d > 55) continue
      const a = Math.max(vi > 0 ? Math.min(8, Math.max(0, (vi - 0.25 * d - Math.sqrt(7 * Math.max(0, d - 5))) * 1.5)) : 0, d < 6 ? Math.min(16, Math.max(0, (vi - 0.25 * Math.max(0, d - 0.6)) * 3) + Math.max(0, 3 - d) * 3) : 0); out.x += nx * sg * a; out.z += nz * sg * a
      if (push && (a > 1.5 || (dn > 0 && d < 16))) { /* 停在葉輪正前方還一直往前推：慢慢滑到旁邊，才繞得到機尾 */ const k = dl < 0 ? -4.5 : 4.5; out.x += ux * k; out.z += uz * k }
    }
  }
  towers(p: Vector3) { return this.at.filter((a) => Math.hypot(a.x - p.x, a.z - p.z) < 60) }
}

// ---- 鑽油平台 ----
export const RIG = { pad: V(31, 43.2, 0), deck: 28, flare: V(-54, 62, 0) }
/** 海上鑽油平台：六腳鋼架、兩層甲板、井架、吊車、燃燒塔、生活區與直升機坪 */
export function makeRig(scene: Scene) {
  const s = new Fixed(scene, '海神平台', 84), g = new Geo(), w = new Geo(), r = new Geo(), rn = rng(77), Y: P3 = [0.72, 0.46, 0.04], G: P3 = [0.42, 0.44, 0.43], WH: P3 = [0.82, 0.82, 0.78], RD: P3 = [0.46, 0.07, 0.03]; g.uvs = 0.16
  // 導管架
  g.color = Y; const leg = (x: number, z: number, y: number): P3 => { const k = 1 + (20 - y) * 0.011; return [x * k, y, z * k] }, LX = [-19, 0, 19], LZ = [-13, 13]; for (const x of LX) for (const z of LZ) g.tube([leg(x, z, -14), leg(x, z, 20)], 1.05, 12); for (const [a, b] of [[-3, 8], [8, 19]]) { for (const z of LZ) for (let i = 0; i < 2; i++) { g.tube([leg(LX[i], z, a), leg(LX[i + 1], z, b)], 0.42, 7); g.tube([leg(LX[i + 1], z, a), leg(LX[i], z, b)], 0.42, 7) } for (const x of LX) { g.tube([leg(x, -13, a), leg(x, 13, b)], 0.42, 7); g.tube([leg(x, 13, a), leg(x, -13, b)], 0.42, 7) } for (const z of LZ) g.tube([leg(-19, z, a), leg(19, z, a)], 0.42, 7); for (const x of LX) g.tube([leg(x, -13, a), leg(x, 13, a)], 0.42, 7) }
  g.color = [0.30, 0.20, 0.13]; for (let i = 0; i < 8; i++) g.tube([[-16 + (i % 4) * 2.4, -14, -3 + (i >> 2) * 5], [-16 + (i % 4) * 2.4, 21, -3 + (i >> 2) * 5]], 0.36, 8)
  // 甲板
  g.color = G; deckPlate(g, 0, 20.8, 0, 46, 34, 1.0); deckPlate(g, 0, RIG.deck, 0, 52, 38, 1.1); for (const x of [-22, -11, 0, 11, 22]) for (const z of [-16, 16]) g.at([x, 24, z], null, (q) => q.box(0.7, 7, 0.7, 0.04)); g.color = Y; for (const z of [-18.95, 18.95]) g.at([0, RIG.deck - 0.55, z], null, (q) => q.box(52, 0.5, 0.12, 0.02))
  // 中層設備
  for (let i = 0; i < 9; i++) { g.color = [G, WH, RD, [0.10, 0.24, 0.30] as P3][i % 4]; const x = -18 + (i % 5) * 9, z = i < 5 ? -9 : 9; if (i % 3 === 0) g.at([x, 23.4, z], [90, 0, 0], (q) => { q.cyl(1.5, 1.5, 7.5, 16); q.at([0, 3.75, 0], null, (e) => e.sphere(1.5, 0.6, 1.5, 14)); q.at([0, -3.75, 0], null, (e) => e.sphere(1.5, 0.6, 1.5, 14)) }); else g.at([x, 22.6, z], null, (q) => q.box(5.4, 3.4, 5.6, 0.1)) }
  // 主甲板：模組、儲槽、管線、貨櫃
  const y = RIG.deck; for (const [x, z, a, b, c, col] of [[-1, -13.5, 9, 4.2, 6, WH], [-22, 13, 5, 3.4, 6, RD], [2.5, 13.5, 8, 3.2, 5, G], [-21.5, -13, 6, 3.0, 7, [0.10, 0.24, 0.30]], [5.5, -1, 3.0, 2.6, 6, [0.42, 0.42, 0.40]]] as [number, number, number, number, number, P3][]) { g.color = col; g.at([x, y + b / 2, z], null, (q) => q.box(a, b, c, 0.08)); g.color = G; for (let i = 0; i < 3; i++) g.at([x - a / 3 + i * a / 3, y + b + 0.35, z], null, (q) => q.cyl(0.35, 0.35, 0.9, 10)) }
  for (let i = 0; i < 4; i++) { g.color = i % 2 ? WH : [0.60, 0.60, 0.56]; g.at([-4.5 + i * 3.2, y + 2.8, 6.8], null, (q) => { q.cyl(1.25, 1.25, 5.2, 16); q.at([0, 2.7, 0], null, (e) => e.sphere(1.25, 0.5, 1.25, 14, 0, Math.PI / 2)) }) } g.color = [0.55, 0.54, 0.50]; for (let i = 0; i < 9; i++) { const z = -9.2 + i * 0.55; g.tube([[-24, y + 0.8, z], [9, y + 0.8, z]], 0.13, 6) } for (let i = 0; i < 5; i++) { const x = -23 + i * 7.2; g.tube([[x, y + 0.8, -9], [x, y + 3.2, -9], [x, y + 3.2, -16]], 0.18, 6) }
  g.color = [0.30, 0.17, 0.09]; for (let i = 0; i < 14; i++) g.at([-14 + (i % 7) * 0.34, y + 0.5 + (i > 6 ? 0.33 : 0), 0], [90, 0, 0], (q) => q.cyl(0.15, 0.15, 11, 7))
  // 井架
  g.color = [0.66, 0.12, 0.05]; g.at([-13, y, 9], null, (q) => { q.color = G; q.at([0, 3, 0], null, (e) => e.box(11, 0.5, 11, 0.05)); for (const a of [-1, 1]) for (const b of [-1, 1]) q.at([a * 4.8, 1.5, b * 4.8], null, (e) => e.box(0.6, 3, 0.6, 0.04)); q.color = [0.70, 0.13, 0.05]; lattice(q, 3.2, 24, 4.6, 2.9, 6, 0.21); q.color = [0.80, 0.80, 0.77]; lattice(q, 24, 41, 2.9, 1.4, 5, 0.18); q.color = Y; q.at([0, 41.5, 0], null, (e) => e.box(3.6, 1, 3.6, 0.1)); q.at([0, 26, 0], null, (e) => e.box(1.3, 2.6, 1.3, 0.2)); q.color = [0.2, 0.2, 0.2]; for (const k of [-0.3, 0.3]) q.tube([[k, 27, 0], [k, 41, 0]], 0.05, 4) }); s.masts.push({ p: V(-13, y + 42, 9), r: 4.4 })
  // 吊車
  g.color = Y; g.at([8, y + 4, -17.5], null, (q) => { q.cyl(1.0, 0.9, 8, 14); q.at([0, 5.2, 0], null, (e) => e.box(3.4, 2.6, 3.0, 0.15)) }); { const a: P3 = [8, y + 9.4, -17.5], b: P3 = [-13, y + 22, -20]; for (const [dy, dz] of [[-0.6, -0.6], [0.6, -0.6], [0, 0.7]]) g.tube([[a[0], a[1] + dy, a[2] + dz], [b[0], b[1] + dy * 0.4, b[2] + dz * 0.4]], 0.13, 5); for (let i = 0; i < 12; i++) { const k = i / 12, k2 = (i + 1) / 12, P = (k: number, dy: number, dz: number): P3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + dy * (1 - 0.6 * k), a[2] + (b[2] - a[2]) * k + dz * (1 - 0.6 * k)]; g.tube([P(k, -0.6, -0.6), P(k2, 0.6, -0.6)], 0.06, 4); g.tube([P(k, 0.6, -0.6), P(k2, 0, 0.7)], 0.06, 4) } g.color = [0.15, 0.15, 0.15]; g.tube([b, [b[0], y + 9, b[2]]], 0.04, 4); s.masts.push({ p: V(-13, y + 22.5, -20), r: 0.6 }, { p: V(-2.5, y + 16, -18.8), r: 1.2 }, { p: V(8, y + 11, -17.5), r: 2 }) }
  // 燃燒塔
  g.color = [0.70, 0.13, 0.05]; { const F = RIG.flare, A: P3[] = [[-26, y, -2], [-26, y, 2], [-26, y + 4, 0]]; for (const a of A) g.tube([a, [F.x, F.y - 2, F.z]], 0.16, 5); for (let i = 0; i < 10; i++) { const k = i / 10, k2 = (i + 1) / 10, P = (a: P3, k: number): P3 => [a[0] + (F.x - a[0]) * k, a[1] + (F.y - 2 - a[1]) * k, a[2] + (F.z - a[2]) * k]; g.tube([P(A[0], k), P(A[1], k2)], 0.08, 4); g.tube([P(A[1], k), P(A[2], k2)], 0.08, 4); g.tube([P(A[2], k), P(A[0], k2)], 0.08, 4) } g.color = [0.2, 0.2, 0.2]; g.at([F.x, F.y - 1.2, F.z], null, (q) => q.cyl(0.35, 0.5, 2.2, 10)); s.masts.push({ p: V(F.x, F.y + 5, F.z), r: 3 }, { p: V(-40, y + 19, 0), r: 2 }) }
  // 生活區
  for (let i = 0; i < 4; i++) house(g, w, 19, y + i * 3.2, 0, 13.6, 3.1, 25 - i * 1.2, WH, 0.8, 0.58, i % 2 ? 5 : 6); g.color = [0.13, 0.28, 0.36]; g.at([19, y + 12.95, 0], null, (q) => q.box(14, 0.3, 22, 0.05)); g.color = [0.80, 0.24, 0.03]; for (const z of [-7, 0, 7]) g.at([26.6, y + 1.7, z], null, (q) => q.sphere(1.35, 1.2, 2.7, 16))
  // 直升機坪
  const P = RIG.pad; g.color = [0.36, 0.38, 0.38]; g.at([P.x, P.y - 0.45, P.z], [0, 22.5, 0], (q) => q.cyl(11.6, 11.8, 0.8, 8)); g.color = G; for (const z of [-7, 7]) { g.tube([[P.x + 6, P.y - 0.8, z], [25.5, y + 5, z]], 0.32, 8); g.tube([[P.x - 2, P.y - 0.8, z], [25.5, y + 9, z]], 0.32, 8) } g.color = [0.75, 0.62, 0.08]; for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * 6.283; g.at([P.x + Math.cos(a) * 11.5, P.y + 0.02, P.z + Math.sin(a) * 11.5], null, (q) => q.cyl(0.16, 0.12, 0.2, 8)) }
  padDisc(s, P.x, P.y + 0.012, P.z, 11.1, padMark('H', '#33484a')); s.masts.push({ p: V(14, P.y + 1, -9), r: 0.5 })
  ringRail(r, -25.8, 25.8, -18.8, 18.8, y); ringRail(r, -22.8, 22.8, -16.8, 16.8, 20.8); for (let i = 0; i < 26; i++) { g.color = [[0.70, 0.16, 0.03], [0.10, 0.25, 0.42], [0.55, 0.55, 0.52]][i % 3] as P3; g.at([-6 + rn() * 14, y + 0.45, -6 + rn() * 9], [0, rn() * 90, 0], (q) => (i % 2 ? q.cyl(0.3, 0.3, 0.88, 12) : q.box(0.9, 0.8, 0.9, 0.04))) }
  s.add(g, STEEL(), true); s.add(w, win(1.1)); s.add(r, s.rail); decal(s, '海 神 一 號', 25.9, y + 11.6, 0, 11, 1, '#14323a'); decal(s, '海 神 一 號', 0, RIG.deck - 1, 0, 0.01, 1, '#14323a')
  s.collide([[0, 10, 0, 40, 20, 28], [0, 20.3, 0, 46, 1, 34], [0, RIG.deck - 0.55, 0, 52, 1.1, 38], [19, y + 6.4, 0, 13.6, 12.8, 24], [P.x, P.y - 0.45, 0, 21, 0.9, 21], [-1, y + 2.1, -13.5, 9, 4.2, 6], [-22, y + 1.7, 13, 5, 3.4, 6], [2.5, y + 1.6, 13.5, 8, 3.2, 5], [-21.5, y + 1.5, -13, 6, 3, 7], [0.3, y + 2.6, 6.8, 12.4, 5.2, 2.6], [5.5, y + 1.3, -1, 3, 2.6, 6]])
  for (const x of [-21.5, 21.5]) for (const z of [-14.7, 14.7]) s.foot.push([x, z, x, z, 1.4, 0.8, 3.5, 0.9]); for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * 6.283; s.lamps.push({ p: V(P.x + Math.cos(a) * 11.5, P.y + 0.25, P.z + Math.sin(a) * 11.5), c: [0.15, 1, 0.35], i: 0.9, size: 0.45 }) } for (const [p, c, i, q] of [[V(-13, y + 42.6, 9), [1, 0.07, 0.04], 3, 1.6], [V(-13, y + 25, 9), [1, 0.92, 0.75], 2, 1.6], [V(9, y + 8, 12), [1, 0.9, 0.7], 2.4, 1.8], [V(-10, y + 8, -12), [1, 0.9, 0.7], 2.4, 1.8], [V(11.5, y + 11, 6), [1, 0.9, 0.7], 2, 1.4]] as [Vector3, P3, number, number][]) s.lamps.push({ p, c, i, size: q }); return s
}

// ---- 港都 ----
export const HOSP = { pad: V(0, 37.4, 0), at: V(230, 0, -1330) }

/** 港灣市區：岸壁、上百棟樓、貨櫃吊車、山影；正中央是屋頂有停機坪的醫院。原點在醫院正下方。 */
export function makeCity(scene: Scene, dark = 0) {
  const s = new Fixed(scene, '港都', 900), g = new Geo(), rn = rng(55), y = 4.2; const mk = (n: string, seed: number, lit: number) => mats.once('fac' + n, 256, 512, (c) => { const q = rng(seed); c.fillStyle = '#8f8d86'; c.fillRect(0, 0, 256, 512); for (let j = 0; j < 16; j++) { c.fillStyle = '#7a7872'; c.fillRect(0, j * 32, 256, 5); for (let i = 0; i < 8; i++) { c.fillStyle = q() < 0.5 ? '#26313a' : '#323d44'; c.fillRect(i * 32 + 5, j * 32 + 9, 22, 18) } } }, (m) => {
    const e = mats.canvas('em' + n, 256, 512, (c) => { const q = rng(seed + 1); c.fillStyle = '#000'; c.fillRect(0, 0, 256, 512); for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) if (q() < lit) { const k = q(); c.fillStyle = k < 0.6 ? `rgb(255,${190 + q() * 40},${110 + q() * 50})` : k < 0.85 ? '#dfe9ff' : '#ffcf8a'; c.globalAlpha = 0.35 + q() * 0.65; c.fillRect(i * 32 + 5, j * 32 + 9, 22, 18); c.globalAlpha = 1 } }); m.emissiveTexture = e; m.emissiveColor = Color3.White(); m.roughness = 0.7; for (const t of [m.albedoTexture as any, e]) { t.wrapU = t.wrapV = 1 } })
  const A = mk('a', 5, 0.34), B = mk('b', 9, 0.22)
  // 地面與岸壁
  const land = new Geo(); land.uvs = 0.08; land.color = [0.55, 0.55, 0.53]; land.at([0, y / 2 - 4, -210], null, (q) => q.box(1500, y + 8, 470, 0.3)); land.color = [0.42, 0.42, 0.41]; for (const [x, z, w, d] of [[-420, 90, 34, 170], [520, 80, 40, 150]]) land.at([x, y / 2 - 4, z], null, (q) => q.box(w, y + 7.4, d, 0.3)); s.add(land, mats.surf('conc', { bump: 0.8 })).receiveShadows = false
  // 樓房：合成兩個網格
  const bl = [new Geo(), new Geo()], put = (k: number, x: number, z: number, w: number, h: number, d: number) => { const q = bl[k], X = w / 2, Z = d / 2, u0 = Math.floor(rn() * 8) / 8, f = (a: P3, b: P3, n: P3, len: number) => { const i = q.v(a[0], y, a[2], n[0], n[1], n[2], u0, 0), j = q.v(b[0], y, b[2], n[0], n[1], n[2], u0 + Math.round(len / 3.6) / 8, 0), e = Math.round(h / 3.5) / 16, l = q.v(b[0], y + h, b[2], n[0], n[1], n[2], u0 + Math.round(len / 3.6) / 8, e), m = q.v(a[0], y + h, a[2], n[0], n[1], n[2], u0, e); q.quad(i, j, l, m) }; const c = 0.55 + rn() * 0.5, t = (rn() - 0.5) * 0.12; q.color = [c + t, c, c - t]; f([x - X, 0, z + Z], [x + X, 0, z + Z], [0, 0, 1], w); f([x + X, 0, z - Z], [x - X, 0, z - Z], [0, 0, -1], w); f([x + X, 0, z + Z], [x + X, 0, z - Z], [1, 0, 0], d); f([x - X, 0, z - Z], [x - X, 0, z + Z], [-1, 0, 0], d); g.color = [c * 0.6, c * 0.6, c * 0.6]; g.at([x, y + h + 0.4, z], null, (e) => e.box(w + 0.3, 0.8, d + 0.3, 0.02)); if (rn() < 0.6) g.at([x + (rn() - 0.5) * w * 0.5, y + h + 2, z + (rn() - 0.5) * d * 0.5], null, (e) => e.box(3 + rn() * 3, 3, 3 + rn() * 3, 0.05)) }
  for (let j = 0; j < 7; j++) for (let i = 0; i < 26; i++) { const x = -640 + i * 50 + (rn() - 0.5) * 12, z = -8 - j * 52 + (rn() - 0.5) * 8; if (Math.hypot(x, z) < 62 || rn() < 0.16) continue; const near = clamp(1 - Math.abs(x - 80) / 620), h = 9 + rn() * 20 + rn() ** 4 * 95 * near * (j > 0 ? 1 : 0.35); put(rn() < 0.6 ? 0 : 1, x, z, 16 + rn() * 18, h, 15 + rn() * 18); if (h > 52) s.masts.push({ p: V(x, y + h + 4, z), r: 14 }) }
  s.add(bl[0], A); s.add(bl[1], B)
  // 醫院
  const w = new Geo(), P = HOSP.pad, H = P.y - y; g.color = [0.84, 0.85, 0.84]; g.at([0, y + 5, 6], null, (q) => q.box(58, 10, 40, 0.15)); g.at([0, y + (H - 1.4) / 2, 0], null, (q) => q.box(34, H - 1.4, 26, 0.12)); for (let f = 0; f < 8; f++) for (const z of [-13.06, 13.06]) { w.at([0, y + 12.4 + f * 2.6 - (f > 6 ? 99 : 0), z], null, (q) => q.box(31, 1.25, 0.05, 0.01)) } for (let f = 0; f < 7; f++) for (const x of [-17.06, 17.06]) w.at([x, y + 12.4 + f * 2.6, 0], null, (q) => q.box(0.05, 1.25, 23, 0.01)); for (let f = 0; f < 2; f++) w.at([0, y + 3 + f * 3.8, 26.06], null, (q) => q.box(54, 1.8, 0.05, 0.01))
  g.color = [0.34, 0.36, 0.37]; g.at([P.x, P.y - 0.5, P.z], null, (q) => q.cyl(12.6, 12.2, 1.0, 40)); g.color = [0.84, 0.85, 0.84]; g.at([-13.5, P.y + 0.6, -10.5], null, (q) => q.box(6, 3.6, 5, 0.1)); padDisc(s, P.x, P.y + 0.012, P.z, 11.8, padMark('H', '#5d2420', '#f2efe6'), 40); s.masts.push({ p: V(-13.5, P.y + 5.6, -10.5), r: 0.5 }); g.tube([[-13.5, P.y + 2, -10.5], [-13.5, P.y + 5.6, -10.5]], 0.07, 6)
  const cr = new Geo(); for (const [z, n] of [[13.2, 1], [-13.2, -1]]) for (const [a, b] of [[7, 2.2], [2.2, 7]]) cr.at([0, P.y - 5.4, z], null, (q) => q.box(a, b, 0.2 * n * n, 0.02)); s.add(cr, mats.glow('hcross', [0.04, 0.95, 0.40], 1.3)); s.add(w, mats.plain('hwin', 0.1, 0.1, { albedoColor: new Color3(0.02, 0.03, 0.035), emissiveColor: new Color3(1, 0.93, 0.80).scale(0.12 + dark * 1.1) } as Partial<PBRMaterial>))
  // 港口吊車
  for (const x of [-430, -405, 505, 535]) { g.color = [0.10, 0.22, 0.40]; const z = x < 0 ? 130 : 110; g.at([x, y, z], null, (q) => { for (const a of [-7, 7]) for (const b of [-8, 8]) q.tube([[a, 0, b], [a * 0.8, 34, b]], 0.7, 6); for (const b of [-8, 8]) { q.tube([[-6, 14, b], [6, 14, b]], 0.5, 5); q.tube([[-5.6, 34, b], [5.6, 34, b]], 0.6, 5) } q.tube([[0, 36, -18], [0, 38, 42]], 0.9, 6); q.tube([[0, 34, 0], [0, 52, 0]], 0.6, 6); q.tube([[0, 52, 0], [0, 38, 38]], 0.2, 5); q.tube([[0, 52, 0], [0, 36, -17]], 0.2, 5) }); s.masts.push({ p: V(x, y + 53, z), r: 4 }, { p: V(x, y + 40, z + 30), r: 4 }) }
  s.add(g, STEEL(), false)
  // 路燈與山影
  const li = new Geo(); for (let i = 0; i < 190; i++) { const a = i < 60; li.at(a ? [-740 + i * 25, y + 7, 21] : [-700 + rn() * 1400, y + 6, -12 - rn() * 330], null, (q) => q.sphere(0.5, 0.5, 0.5, 6)) } s.add(li, mats.glow('street', [1, 0.66, 0.30], 0.5 + dark * 9)); const hl = new Geo(); hl.color = [0.10, 0.14, 0.12]; hl.surf((u, v) => { const x = -1340 + 3240 * u, z = -430 - 700 * v, h = v * 300 * (0.45 + 0.9 * (fbm3((x + 1900) / 3800 * 5, v * 1.6, 2, 5) + 0.5)) * (0.06 + 0.94 * smooth(-1340, -1040, x)); return [x, h - 5, z, 0, 0.7, 0.7, x / 60, v * 12] }, 90, 12); s.add(hl, mats.surf('grass', { bump: 0.6, key: 'far' }))
  s.collide([[0, y / 2 - 4, -210, 1500, y + 8, 470], [0, y + 5, 6, 58, 10, 40], [0, y + (H - 1.4) / 2, 0, 34, H - 1.4, 26], [P.x, P.y - 0.5, P.z, 22, 1, 22]]); s.emit = [A, B]; s.night = (d) => { for (const m of [A, B]) m.emissiveIntensity = 0.12 + d * 1.5; (scene.getMaterialByName('hwin') as PBRMaterial).emissiveColor.copyFromFloats(0.12 + d * 1.1, (0.12 + d * 1.1) * 0.93, (0.12 + d * 1.1) * 0.8) }; s.night(dark); s.foot.push([-740, 25, 740, 25, 1.5, 0.75, 6, 0.7]); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; s.lamps.push({ p: V(P.x + Math.cos(a) * 12, P.y + 0.3, P.z + Math.sin(a) * 12), c: [0.15, 1, 0.35], i: 1, size: 0.5 }) } s.lamps.push({ p: V(-13.5, P.y + 5.8, -10.5), c: [1, 0.07, 0.04], i: 3, size: 1.2 }, { p: V(0, P.y - 5, 14.5), c: [0.2, 1, 0.45], i: 1.4, size: 4 }, { p: V(-430, y + 53, 130), c: [1, 0.07, 0.04], i: 3, size: 2 }, { p: V(505, y + 53, 110), c: [1, 0.07, 0.04], i: 3, size: 2 }); return s
}

// ---- 帆船 ----
/** 12 公尺帆船：桅杆高，只能從船尾接近 */
export function makeYacht(scene: Scene) {
  const s = new Ship(scene, { L: 13, B: 4.1, D: 2.2, draft: 0.9, sheer: 0.5, bow: 0.55, side: [0.86, 0.87, 0.86], strip: [0.05, 0.12, 0.30], bottom: [0.10, 0.14, 0.20], name: '南風號' }), d = s.hull(0.2), g = new Geo(), w = new Geo(), r = new Geo(), y = s.deckY(0); d.c.forEach((_, i) => { if (i % 4 === 0) { d.c[i] = 0.62; d.c[i + 1] = 0.50; d.c[i + 2] = 0.34 } }); s.add(d, mats.surf('deck', { bump: 0.5 }))
  house(g, w, 0, y, 0.9, 2.4, 0.75, 4.4, [0.86, 0.87, 0.85], 0.28, 0.6, 4); g.color = [0.72, 0.73, 0.74]; g.at([0, y + 8.0, 1.4], null, (q) => q.cyl(0.10, 0.06, 15.6, 10)); g.at([0, y + 1.75, -1.4], [90, 0, 0], (q) => q.cyl(0.08, 0.08, 5.4, 8)); g.at([0, y + 9.4, 1.4], [0, 0, 90], (q) => q.cyl(0.04, 0.04, 2.4, 6)); g.color = [0.08, 0.20, 0.42]; g.at([0, y + 2.0, -1.4], [90, 0, 0], (q) => q.cyl(0.24, 0.17, 5.2, 10)); g.color = [0.3, 0.3, 0.3]; for (const k of [-1, 1]) { g.tube([[0, y + 15.6, 1.4], [k * 1.95, y, 1.0]], 0.014, 4) } g.tube([[0, y + 15.6, 1.4], [0, s.deckY(6) + 0.1, 6.3]], 0.014, 4); g.tube([[0, y + 15.6, 1.4], [0, s.deckY(-6.3) + 0.1, -6.3]], 0.014, 4); g.color = [0.85, 0.86, 0.85]; g.tube([[-0.7, y + 0.2, -4.3], [-0.7, y + 1.0, -4.3], [0.7, y + 1.0, -4.3], [0.7, y + 0.2, -4.3]], 0.03, 6); g.at([0, y + 0.85, -4.6], [70, 0, 0], (q) => q.torus(0.42, 0.025, 20, 6))
  s.add(g, STEEL(), true); s.add(w, win(0.4)); s.rails(r, -6, 5, 0.65, 1.1); s.add(r, s.rail); s.masts.push({ p: V(0, y + 15.8, 1.4), r: 1.0 }); decal(s, '南風號', 2.0, 0.75, -2.6, 2.6, 1, '#13264a'); decal(s, '南風號', -2.0, 0.75, -2.6, 2.6, -1, '#13264a'); s.collide([[0, y - 0.9, -1.2, 3.7, 1.8, 10], [0, y + 0.37, 0.9, 2.4, 0.75, 4.4]]); return s
}
/** 翻覆的小艇：船底朝天，人抓著船底 */
export function makeCapsized(scene: Scene) { const s = new Ship(scene, { L: 8, B: 2.8, D: 1.6, draft: 0.5, sheer: 0.3, bow: 0.5, side: [0.80, 0.80, 0.76], strip: [0.60, 0.08, 0.03], bottom: [0.80, 0.80, 0.76], name: '小艇' }), g = new Geo(); g.surf((u, v) => { const z = -4 + 8 * u, w = s.half(z) * 1.02, a = v * Math.PI, c = Math.cos(a), q = Math.sin(a); return [-c * w, -0.35 + q ** 0.8 * 1.05 * (0.55 + 0.45 * Math.min(1, (1 - u) * 4)), z, -c, q + 0.15, u > 0.9 ? 0.7 : 0, u * 3, v * 2] }, 24, 12); for (let i = 0; i < g.c.length; i += 4) { const k = g.p[i / 4 * 3 + 1] < 0.0; g.c[i] = k ? 0.55 : 0.36; g.c[i + 1] = k ? 0.08 : 0.07; g.c[i + 2] = k ? 0.03 : 0.05 } g.color = [0.10, 0.10, 0.10]; g.at([0, 0.35, -4.1], null, (q) => q.box(0.4, 1.1, 0.35, 0.08)); s.add(g, STEEL(), true); s.response = 0.95; return s }
/** 會漂的充氣救生筏（投放用） */
export function makeRaftShip(scene: Scene) { const s = new Ship(scene, { L: 3.4, B: 3.4, D: 1, draft: 0.2, sheer: 0, bow: 0.5, side: [1, 1, 1], strip: [1, 1, 1], bottom: [1, 1, 1], name: '救生筏' }), n = makeRaft(scene); n.parent = s.root; n.scaling.setAll(1.25); return s }
