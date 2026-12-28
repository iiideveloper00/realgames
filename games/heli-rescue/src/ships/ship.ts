import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox, PhysicsShapeContainer } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType, PhysicsPrestepType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import type { Scene } from '@babylonjs/core/scene'
import { Geo } from '../core/geo'
import { mats } from '../core/mats'
import { clamp, damp, lerp, rng, smooth, V } from '../core/math'
import type { Waves } from '../sea/waves'
type P3 = [number, number, number]
export interface HullSpec { L: number; B: number; D: number; draft: number; sheer: number; bow: number; side: P3; strip: P3; bottom: P3; name: string }
/** 船：浪推著它縱搖、橫搖、起伏；list/trim/sink 由任務劇本控制傾斜與下沉。原點在水線中央。 */
export class Ship {
  root: TransformNode; pos = V(); heading = 0; list = 0; trim = 0; sink = 0; meshes: Mesh[] = []; casters: Mesh[] = []; body: PhysicsBody | null = null
  /** 旋翼會打到的高物：頂端（船身座標）與半徑 */
  masts: { p: Vector3; r: number }[] = []
  /** 立在水裡的部分（船身座標）：海面在這裡冒白沫。空的就用船身 */
  foot: [number, number, number, number, number, number, number, number][] = []; lamps: { p: Vector3; c: P3; i: number; size: number }[] = []; slots: number[] = []; foamW = 5; site = 0; bowT = 0; washT = 0; /** 固定設施：整場遊戲都留著 */ keep = false; /** 換天候：0 白天 1 夜裡 */ night: (dark: number) => void = () => {}
  response = 1; vel = V(); rail: PBRMaterial
  float = true; /** 夜裡要變亮的窗 */ emit: PBRMaterial[] = []; protected q = new Quaternion(); private h = 0; private rx = 0; private rz = 0; private last = V(); private p0 = V(); private q0 = new Quaternion(); private pi = V(); private qi = new Quaternion()
  constructor(public scene: Scene, public spec: HullSpec) { this.root = new TransformNode('ship', scene); this.root.rotationQuaternion = new Quaternion(); this.rail = railMat(scene) }
  half(z: number) { const { L, B, bow } = this.spec, t = z / L + 0.5; return B / 2 * Math.pow(clamp(1 - Math.pow(clamp((t - (1 - bow)) / bow), 1.9)), 0.62) * (0.80 + 0.20 * smooth(0, 0.18, t)) }
  deckY(z: number) { const { D, draft, sheer, L } = this.spec, t = z / L + 0.5; return D - draft + sheer * (Math.pow(clamp((t - 0.62) / 0.38), 2) + 0.35 * Math.pow(clamp((0.2 - t) / 0.2), 2)) }
  hull(texScale: number) {
    const { L, draft, side, strip, bottom, bow } = this.spec, g = new Geo(), N = 48, rows = [-draft, -draft * 0.55, -0.12, -0.10, 0.28, 0.30, 1e9]
    const pt = (u: number, r: number): P3 => { const z = -L / 2 + L * u, dk = this.deckY(z), y = r > 1e8 ? dk : r, t = (y + draft) / (dk + draft), w = this.half(z), fl = smooth(1 - bow, 1, u); const nar = lerp(0.55 + 0.45 * Math.pow(t, 0.35), Math.pow(t, 1.1) * 0.95 + 0.05, fl * 0.85) * (u < 0.12 ? lerp(0.6 + 0.4 * t, 1, u / 0.12) : 1), rake = fl * fl * (t - 0.35) * L * 0.055; return [Math.max(w * nar, 0.02), y, z + rake] }
    for (const s of [-1, 1]) for (let j = 0; j < rows.length - 1; j++) {
      if (rows[j + 1] < 1e8 && rows[j + 1] - rows[j] < 0.03) continue; g.color = j < 2 ? bottom : j === 3 ? strip : side; const sub = j === rows.length - 2 ? 5 : 1
      for (let q = 0; q < sub; q++) { const a = (z: number) => { const d = this.deckY(z); const y0 = rows[j], y1 = rows[j + 1] > 1e8 ? d : rows[j + 1]; return [y0 + (y1 - y0) * q / sub, q === sub - 1 ? y1 : y0 + (y1 - y0) * (q + 1) / sub] }; g.loft((u, v) => { const [y0, y1] = a(-L / 2 + L * u), p = pt(u, y0 + (y1 - y0) * v); return [p[0] * s, p[1], p[2]] }, N, 1, (p) => [s, 0.1, p[2] > L * 0.45 ? 0.5 : 0], undefined, 0, (u, v) => { const [y0, y1] = a(-L / 2 + L * u); return [u * L * texScale, (y0 + (y1 - y0) * v) * texScale] }) }
    }
    // 艉板
    g.color = side; const w = pt(0, 1e9), b = pt(0, -draft), y0 = w[1]; const A = g.v(-w[0], y0, -L / 2, 0, 0, -1, 0, 1), B = g.v(w[0], y0, -L / 2, 0, 0, -1, w[0] * 2 * texScale, 1), C = g.v(b[0], -draft, -L / 2, 0, 0, -1, w[0] * texScale, 0), D = g.v(-b[0], -draft, -L / 2, 0, 0, -1, 0, 0); g.quad(A, B, C, D)
    this.add(g, mats.surf('hull', { bump: 0.7 }), true)
    // 甲板
    const d = new Geo().col(0.30, 0.42, 0.36); d.surf((u, v) => { const z = -L / 2 + L * u, p = pt(u, 1e9), x = (v * 2 - 1) * (p[0] - 0.05); return [x, p[1] + 0.01 + 0.012 * this.spec.B * (1 - (v * 2 - 1) ** 2), p[2], 0, 1, 0, x * 0.35, z * 0.35] }, N, 4); return d
  }
  /** 沿舷邊立欄杆（透空貼圖） */
  rails(g: Geo, z0: number, z1: number, h = 1.05, step = 1.6) { const pts: P3[] = []; for (let z = z0; z <= z1 + 1e-3; z += step) { const { L, bow } = this.spec, f = smooth(1 - bow, 1, z / L + 0.5); pts.push([Math.max(0.04, this.half(z) - 0.12), this.deckY(z), z + f * f * L * 0.0358]) } /* 船頭的甲板邊緣會往前傾，欄杆要跟著移 */ for (const s of [-1, 1]) railStrip(g, pts.map(([x, y, z]) => [x * s, y, z] as P3), h) }
  add(g: Geo, m: PBRMaterial, cast = false) { const o = g.build('sp', this.scene, m, this.root); o.receiveShadows = true; this.meshes.push(o); if (cast) this.casters.push(o); return o }
  /** 碰撞箱：[x,y,z, 寬,高,長] */
  private boxes: PhysicsShapeBox[] = []
  collide(boxes: number[][]) {
    const c = new PhysicsShapeContainer(this.scene); for (const b of boxes) { const s = new PhysicsShapeBox(new Vector3(b[0], b[1], b[2]), b[6] ? Quaternion.RotationYawPitchRoll(b[6], 0, 0) : Quaternion.Identity(), new Vector3(b[3], b[4], b[5]), this.scene); s.material = { friction: 0.75, restitution: 0.05 }; c.addChild(s); this.boxes.push(s) }
    this.place(); this.body = new PhysicsBody(this.root, PhysicsMotionType.ANIMATED, false, this.scene); this.body.shape = c; this.body.disablePreStep = true; this.body.disableSync = true // 每格由 place() 套用波浪姿態，無需逐子步讀回再覆蓋
  }
  place() { this.root.position.copyFrom(this.pos); this.root.rotationQuaternion!.copyFrom(this.q); this.root.computeWorldMatrix(true) }
  toWorld(p: Vector3, o = V()) { return Vector3.TransformCoordinatesToRef(p, this.root.getWorldMatrix(), o) }
  update(dt: number, w: Waves) {
    const { L, B } = this.spec, s = Math.sin(this.heading), c = Math.cos(this.heading), l = L * 0.36, b = B * 0.42, { x, z } = this.pos, k = 1.5 * this.response
    const f = w.height(x + l * s, z + l * c), a = w.height(x - l * s, z - l * c), r = w.height(x + b * c, z - b * s), le = w.height(x - b * c, z + b * s), m = w.height(x, z)
    this.p0.copyFrom(this.pos); this.q0.copyFrom(this.q)
    this.h = damp(this.h, (f + a + r + le + m) / 5 * this.response, 2.2, dt); this.rx = damp(this.rx, -Math.atan2(f - a, 2 * l) * this.response, k, dt); this.rz = damp(this.rz, Math.atan2(r - le, 2 * b) * 0.62 * this.response, k, dt)
    this.pos.y = this.h - this.sink; Quaternion.RotationYawPitchRollToRef(this.heading, this.rx - this.trim, this.rz - this.list, this.q)
    if (dt > 0) this.vel.copyFrom(this.pos).subtractInPlace(this.last).scaleInPlace(1 / dt); this.last.copyFrom(this.pos)
    if (dt <= 0) this.snap()
  }
  /** 直接搬到定位（剛出場） */
  snap() { this.place(); if (this.body) { this.body.setPrestepType(PhysicsPrestepType.TELEPORT); (this.scene.getPhysicsEngine() as any).getPhysicsPlugin().setPhysicsBodyTransformation(this.body, this.root); this.body.setPrestepType(PhysicsPrestepType.DISABLED) } this.p0.copyFrom(this.pos); this.q0.copyFrom(this.q) }
  /** 物理子步：把甲板推到這一幀的第 k 段，人站在上面才會跟著動 */
  sub(k: number) { if (!this.body) return; Vector3.LerpToRef(this.p0, this.pos, k, this.pi); Quaternion.SlerpToRef(this.q0, this.q, k, this.qi); this.body.setTargetTransform(this.pi, this.qi) }
  dispose() { const s = this.body?.shape; this.body?.dispose(); s?.dispose(); for (const b of this.boxes) b.dispose(); /* 容器放掉時不會連盒子一起放 */ this.boxes = []; this.root.dispose(false, false) }
}
let rm: PBRMaterial | null = null
export function railMat(scene: Scene) {
  if (rm && rm.getScene() === scene) return rm
  const t = mats.canvas('rail', 256, 128, (x) => { x.clearRect(0, 0, 256, 128); x.strokeStyle = '#d6d8d6'; x.lineWidth = 7; for (const y of [6, 48, 88]) { x.beginPath(); x.moveTo(0, y); x.lineTo(256, y); x.stroke() } x.lineWidth = 9; for (const q of [0, 128, 256]) { x.beginPath(); x.moveTo(q, 0); x.lineTo(q, 128); x.stroke() } }, true)
  t.wrapU = 1 // 畫布貼圖預設不重複，超過 3 公尺會變成實心板
  rm = new PBRMaterial('rail', scene); rm.albedoTexture = t; rm.transparencyMode = PBRMaterial.PBRMATERIAL_ALPHATEST; rm.alphaCutOff = 0.4; rm.metallic = 0; rm.roughness = 0.6; rm.backFaceCulling = false; rm.twoSidedLighting = true; mats.fin(rm); return rm
}
export function railStrip(g: Geo, pts: P3[], h: number) { let u = 0, pa = -1, pb = -1; pts.forEach((p, i) => { if (i) u += Math.hypot(p[0] - pts[i - 1][0], p[2] - pts[i - 1][2]) / 3; const q = pts[Math.min(i + 1, pts.length - 1)], r = pts[Math.max(0, i - 1)], dx = q[0] - r[0], dz = q[2] - r[2], l = Math.hypot(dx, dz) || 1, a = g.v(p[0], p[1], p[2], dz / l, 0, -dx / l, u, 0), b = g.v(p[0], p[1] + h, p[2], dz / l, 0, -dx / l, u, 1); if (i) g.quad(pa, a, b, pb); pa = a; pb = b }) }
/** 船名與窗：獨立小貼片 */
export function decal(ship: Ship, text: string, x: number, y: number, z: number, w: number, side: number, color = '#e8eae8') { const m = mats.once('nm' + text + color, 512, 96, (c) => { c.clearRect(0, 0, 512, 96); c.fillStyle = color; c.font = '800 74px "Microsoft JhengHei",Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 256, 52, 500) }, (q) => { q.useAlphaFromAlbedoTexture = true; q.transparencyMode = PBRMaterial.PBRMATERIAL_ALPHATESTANDBLEND; q.roughness = 0.6; q.zOffset = -2 }); const g = new Geo(), h = w * 0.1875 / 2, s = side, a = g.v(x, y - h, z - s * w / 2, s, 0, 0, 0, 0), b = g.v(x, y - h, z + s * w / 2, s, 0, 0, 1, 0), c = g.v(x, y + h, z + s * w / 2, s, 0, 0, 1, 1), d = g.v(x, y + h, z - s * w / 2, s, 0, 0, 0, 1); g.quad(a, b, c, d); g.build('nm', ship.scene, m, ship.root) }

const STEEL = () => mats.surf('hull', { bump: 0.5 })
export const win = (lit: number) => mats.plain('win' + lit, 0.08, 0.1, { albedoColor: new Color3(0.012, 0.016, 0.018), emissiveColor: new Color3(1, 0.72, 0.38).scale(lit) } as Partial<PBRMaterial>)
/** 船樓：方塊＋一圈窗帶＋露台 */
export function house(g: Geo, wg: Geo, x: number, y: number, z: number, w: number, h: number, d: number, col: P3, winH = 0.55, at = 0.62, n = 0) {
  g.color = col; g.uvs = 0.18; g.at([x, y + h / 2, z], null, (q) => q.box(w, h, d, 0.08)); if (!winH) return; const cy = y + h * at
  const row = (len: number, put: (t: number) => [P3, P3]) => { const c = n || Math.max(1, Math.round(len / 1.5)); for (let i = 0; i < c; i++) { const [p, s] = put((i + 0.5) / c - 0.5); wg.at(p, null, (q) => q.box(s[0], s[1], s[2], 0)) } }
  row(w, (t) => [[x + t * (w - 0.4), cy, z + d / 2], [Math.min(0.95, w / (n || w / 1.5) * 0.72), winH, 0.05]]); row(w, (t) => [[x + t * (w - 0.4), cy, z - d / 2], [0.6, winH, 0.05]]); for (const s of [-1, 1]) row(d, (t) => [[x + s * w / 2, cy, z + t * (d - 0.4)], [0.05, winH, 0.75]])
}
/** 訓練用巡護船（45 公尺，後甲板有吊掛圈） */
export function* cutterS(scene: Scene): Generator<undefined, Ship> {
  const s = new Ship(scene, { L: 46, B: 8.6, D: 5.2, draft: 2.3, sheer: 1.5, bow: 0.42, side: [0.92, 0.93, 0.92], strip: [0.05, 0.09, 0.2], bottom: [0.35, 0.06, 0.04], name: '巡護一號' }), d = s.hull(0.10), g = new Geo(), w = new Geo(), r = new Geo(); s.add(d, mats.surf('deck', { bump: 0.6 }))
  yield; const y = s.deckY(4), W: P3 = [0.90, 0.91, 0.90]; house(g, w, 0, y, 5.5, 6.6, 2.6, 15, W, 0.42, 0.6); house(g, w, 0, y + 2.6, 7.2, 5.8, 2.3, 7.4, W, 0.85, 0.62, 5); g.color = [0.16, 0.20, 0.24]; g.at([0, y + 4.98, 7.2], null, (q) => q.box(6.4, 0.14, 8, 0.03))
  g.color = [0.85, 0.86, 0.85]; g.at([0, y + 7.6, 5.4], null, (q) => q.cyl(0.24, 0.12, 5.2, 12)); g.at([0, y + 8.6, 5.4], null, (q) => q.box(3.0, 0.10, 0.10)); g.at([0, y + 7.0, 6.0], null, (q) => q.box(0.25, 0.22, 2.2)); g.at([0, y + 6.0, 5.4], null, (q) => q.sphere(0.62, 0.7, 0.62, 16)); s.masts.push({ p: V(0, y + 10.2, 5.4), r: 1.6 })
  for (const k of [-1, 1]) { g.color = [0.72, 0.14, 0.03]; g.at([k * 3.5, y + 1.2, -2.6], null, (q) => q.sphere(0.6, 0.45, 1.5, 14)); g.color = [0.85, 0.86, 0.85]; g.at([k * 1.4, y + 3.6, 0.2], null, (q) => q.cyl(0.45, 0.4, 2.2, 16)) }
  g.color = [0.55, 0.56, 0.56]; g.at([0, s.deckY(17) + 0.7, 16.2], null, (q) => { q.cyl(0.5, 0.45, 1.0, 14); q.at([0, 0.7, 0.3], null, (e) => e.box(0.9, 0.6, 1.3)); q.at([0, 0.8, 1.6], [90, 0, 0], (e) => e.cyl(0.05, 0.05, 1.8, 8)) })
  yield; s.add(g, STEEL(), true); s.add(w, win(0)); yield; s.rails(r, -22.4, 19.5); s.add(r, s.rail); yield
  // 後甲板吊掛圈
  const pm = mats.once('hoistpad', 512, 512, (c) => { c.clearRect(0, 0, 512, 512); c.strokeStyle = '#e9e7dc'; c.lineWidth = 22; c.beginPath(); c.arc(256, 256, 236, 0, 7); c.stroke(); c.strokeStyle = '#d9a514'; c.lineWidth = 16; c.beginPath(); c.arc(256, 256, 120, 0, 7); c.stroke(); c.fillStyle = '#e9e7dc'; c.font = '900 150px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('W', 256, 262) }, (q) => { q.useAlphaFromAlbedoTexture = true; q.transparencyMode = 3; q.roughness = 0.7; q.zOffset = -2 }); const pg = new Geo(), py = s.deckY(-13) + 0.13; { const a = pg.v(-3.2, py, -16.2, 0, 1, 0, 0, 0), b = pg.v(3.2, py, -16.2, 0, 1, 0, 1, 0), c = pg.v(3.2, py, -9.8, 0, 1, 0, 1, 1), e = pg.v(-3.2, py, -9.8, 0, 1, 0, 0, 1); pg.quad(a, b, c, e) } s.add(pg, pm)
  yield; decal(s, '巡護一號', 4.28, 1.5, 4, 7, 1, '#12233f'); decal(s, '巡護一號', -4.28, 1.5, 4, 7, -1, '#12233f'); const dy = s.deckY(0)
  s.collide([[0, dy - 1.5, -6, 8.2, 3, 33], [0, dy - 1, 14, 5.5, 3, 12], [0, y + 1.3, 5.5, 6.6, 2.6, 15], [0, y + 3.8, 7.2, 5.8, 2.4, 7.4]]); return s
}
/** 漁船（24 公尺，生鏽、掛網） */
export function makeTrawler(scene: Scene) {
  const s = new Ship(scene, { L: 24, B: 6.6, D: 4.3, draft: 2.1, sheer: 1.5, bow: 0.45, side: [0.08, 0.20, 0.30], strip: [0.8, 0.8, 0.78], bottom: [0.38, 0.09, 0.05], name: '順漁發' }), d = s.hull(0.16), g = new Geo(), w = new Geo(), r = new Geo(); d.c.forEach((_, i) => { if (i % 4 === 0) { d.c[i] = 0.42; d.c[i + 1] = 0.36; d.c[i + 2] = 0.30 } }); s.add(d, mats.surf('deck', { bump: 0.8 }))
  const y = s.deckY(1.5), W: P3 = [0.86, 0.85, 0.80]; house(g, w, 0, y, 2.2, 4.2, 2.35, 5.4, W, 0.45, 0.62, 2); house(g, w, 0, y + 2.35, 3.0, 3.6, 2.0, 3.2, W, 0.70, 0.62, 3); g.color = [0.10, 0.28, 0.36]; g.at([0, y + 4.42, 3.0], null, (q) => q.box(4.1, 0.12, 3.8, 0.03))
  g.color = [0.62, 0.36, 0.10]; g.at([0, y + 6.4, 1.6], null, (q) => q.cyl(0.13, 0.08, 4.0, 10)); s.masts.push({ p: V(0, y + 8.4, 1.6), r: 0.8 }); for (const k of [-1, 1]) { g.at([k * 2.2, s.deckY(-9.5) + 2.2, -9.6], [0, 0, k * 6], (q) => q.cyl(0.14, 0.12, 4.4, 10)); g.tube([[0, y + 8.0, 1.6], [k * 1.9, s.deckY(-9.5) + 4.3, -9.6]], 0.02, 5); g.tube([[0, y + 8.2, 1.6], [k * 1.2, s.deckY(10) + 0.4, 10.5]], 0.015, 5) }
  g.at([0, s.deckY(-9.5) + 4.35, -9.6], [0, 0, 90], (q) => q.cyl(0.13, 0.13, 4.4, 10)); g.at([0.2, y + 5.2, -0.1], [20, 0, 0], (q) => q.cyl(0.035, 0.035, 3.4, 8)); s.masts.push({ p: V(0, s.deckY(-9.5) + 4.5, -9.6), r: 2.2 })
  g.color = [0.30, 0.16, 0.09]; g.at([0, s.deckY(-3) + 0.75, -2.2], [0, 0, 90], (q) => { q.cyl(0.62, 0.62, 2.0, 18); for (const e of [-1.05, 1.05]) q.at([0, e, 0], null, (z) => z.cyl(0.85, 0.85, 0.08, 20)) }); g.color = [0.33, 0.32, 0.30]; g.at([1.2, s.deckY(-5) + 0.35, -5.2], null, (q) => q.box(1.3, 0.6, 1.8)); g.color = [0.06, 0.20, 0.42]; g.at([-1.7, s.deckY(-4) + 0.3, -5.6], null, (q) => { for (let i = 0; i < 4; i++) q.at([i % 2 * 0.75, 0, (i >> 1) * 0.62], [0, i * 5, 0], (z) => z.box(0.7, 0.5, 0.5, 0.03)) })
  s.add(g, STEEL(), true); s.add(w, win(0.5)); const net = new Geo().col(0.06, 0.20, 0.13); const rn = rng(4); for (let i = 0; i < 9; i++) net.at([-0.9 + rn() * 1.9, s.deckY(-7) + 0.12 + rn() * 0.25, -7.9 + rn() * 1.5], [rn() * 40, rn() * 180, rn() * 40], (q) => q.sphere(0.55 + rn() * 0.4, 0.26 + rn() * 0.2, 0.5 + rn() * 0.3, 12)); for (let i = 0; i < 7; i++) { net.color = i % 2 ? [0.7, 0.16, 0.03] : [0.75, 0.62, 0.10]; net.at([-1.4 + rn() * 2.8, s.deckY(-7) + 0.55 + rn() * 0.1, -8.2 + rn() * 1.8], null, (q) => q.sphere(0.15, 0.15, 0.15, 10)) } s.add(net, mats.surf('cloth', { scale: 3, bump: 1.5 }))
  s.rails(r, -11, 10, 0.95, 1.2); s.add(r, s.rail); decal(s, '順漁發 168', 3.24, 1.45, 0.5, 4.4, 1); decal(s, '順漁發 168', -3.24, 1.45, 0.5, 4.4, -1); const dy = s.deckY(-2)
  s.collide([[0, dy - 1.4, -2.5, 6.2, 2.8, 18.5], [0, dy - 0.7, 8, 3.6, 2.8, 5], [0, y + 1.17, 2.2, 4.2, 2.35, 5.4], [0, y + 3.4, 3.0, 3.9, 2.2, 3.6]]); return s
}
/** 貨輪（112 公尺，貨櫃甲板） */
export function makeCargo(scene: Scene) {
  const s = new Ship(scene, { L: 112, B: 18, D: 11.5, draft: 6.2, sheer: 2.6, bow: 0.26, side: [0.055, 0.075, 0.10], strip: [0.78, 0.78, 0.75], bottom: [0.36, 0.055, 0.035], name: '海源輪' }), d = s.hull(0.05), g = new Geo(), w = new Geo(), r = new Geo(); s.add(d, mats.surf('deck', { bump: 0.6 })); s.response = 0.72
  const y = s.deckY(-40), W: P3 = [0.88, 0.88, 0.84]; for (let i = 0; i < 4; i++) house(g, w, 0, y + i * 2.8, -43, 15.5 - i * 0.7, 2.7, 13 - i * 0.9, W, 0.55, 0.6, i ? 0 : 6); const by = y + 11.2; house(g, w, 0, by, -42, 13, 2.8, 8.5, W, 1.05, 0.64, 9); g.color = [0.80, 0.80, 0.77]; g.at([0, by - 0.05, -41.3], null, (q) => q.box(18.6, 0.22, 4.2, 0.05)); g.color = [0.30, 0.33, 0.33]; g.at([0, by + 2.9, -42], null, (q) => q.box(14, 0.2, 9.4, 0.04))
  g.color = [0.80, 0.80, 0.77]; g.at([0, by + 7.3, -43], null, (q) => q.cyl(0.42, 0.2, 8.6, 12)); g.at([0, by + 8.8, -43], null, (q) => q.box(5, 0.16, 0.16)); g.at([0, by + 6.8, -42.2], null, (q) => q.box(0.35, 0.3, 3.4)); s.masts.push({ p: V(0, by + 11.6, -43), r: 2.5 })
  g.color = [0.05, 0.16, 0.30]; g.at([0, y + 9.6, -51.6], [-5, 0, 0], (q) => { q.box(4.2, 7.5, 3.6, 0.5); q.color = [0.85, 0.85, 0.82]; q.at([0, 1.6, 0], null, (e) => e.box(4.3, 1.1, 3.7, 0.4)) }); s.masts.push({ p: V(0, y + 13.6, -51.6), r: 2.5 })
  g.color = [0.78, 0.20, 0.03]; for (const k of [-1, 1]) g.at([k * 8.2, y + 5.4, -45], null, (q) => q.sphere(1.05, 0.95, 3.1, 16)) // 救生艇
  const fy = s.deckY(49); g.color = [0.70, 0.62, 0.30]; g.at([0, fy + 4.2, 47], null, (q) => q.cyl(0.35, 0.22, 8.4, 12)); s.masts.push({ p: V(0, fy + 8.6, 47), r: 0.8 }); g.color = [0.16, 0.19, 0.18]; for (const k of [-1, 1]) g.at([k * 2.1, fy + 0.55, 44], [0, 0, 90], (q) => { q.cyl(0.65, 0.65, 1.1, 18); q.at([0, 0.7, 0], null, (e) => e.cyl(0.9, 0.9, 0.1, 18)) }); g.color = [0.40, 0.10, 0.05]; for (let z = -30; z <= 36; z += 13.2) g.at([0, s.deckY(z) + 0.55, z], null, (q) => q.box(15.4, 1.1, 12.4, 0.08))
  g.color = [0.80, 0.80, 0.77]; for (const k of [-1, 1]) for (let z = -30; z <= 30; z += 13.2) g.at([k * 8.2, s.deckY(z) + 1.6, z + 6.6], null, (q) => q.box(0.3, 3.2, 0.5, 0.05))
  s.add(g, STEEL(), true); s.add(w, win(1.6)); s.rails(r, -55, 42, 1.1, 3); for (const z of [-43.4, -39.2]) railStrip(r, [[-9.3, by + 0.06, z], [9.3, by + 0.06, z]], 1.05); for (const k of [-1, 1]) railStrip(r, [[k * 9.3, by + 0.06, -43.4], [k * 9.3, by + 0.06, -39.2]], 1.05); s.add(r, s.rail)
  decal(s, '海源輪', 9.06, 3.6, 24, 11, 1); decal(s, '海源輪', -9.06, 3.6, 24, 11, -1)
  // 貨櫃：一次繪製的實例
  const cont = new Geo(); cont.uvs = 1; cont.at([0, 0, 0], null, (q) => boxUV(q, 2.44, 2.59, 6.06)); const cm = s.add(cont, mats.surf('cont', { bump: 1.1 }), true), rn = rng(12), M: number[] = [], C: number[] = [], cols: P3[] = [[0.46, 0.07, 0.035], [0.05, 0.14, 0.30], [0.07, 0.24, 0.17], [0.55, 0.24, 0.05], [0.42, 0.42, 0.40], [0.12, 0.13, 0.15], [0.60, 0.50, 0.30]], top: number[][] = []
  for (let b = 0; b < 5; b++) for (let k = 0; k < 2; k++) for (let c = 0; c < 6; c++) { const z = -33.1 + b * 13.2 + k * 6.15, x = (c - 2.5) * 2.52; let n = 1 + Math.floor(rn() * 3); if (b === 2) n = 1; const y0 = s.deckY(z) + 1.12; for (let t = 0; t < n; t++) { const a = cols[Math.floor(rn() * cols.length)]; M.push(...Matrix.Compose(Vector3.One(), Quaternion.RotationYawPitchRoll((rn() - 0.5) * 0.012, 0, 0), new Vector3(x, y0 + 1.3 + t * 2.62, z)).asArray()); C.push(a[0], a[1], a[2], 1) } top.push([x, y0 + n * 1.31, z, 2.44, n * 2.62, 6.06]) }
  cm.thinInstanceSetBuffer('matrix', new Float32Array(M), 16, true); cm.thinInstanceSetBuffer('color', new Float32Array(C), 4, true); cm.alwaysSelectAsActiveMesh = true
  const dy = s.deckY(0); s.collide([[0, dy - 3, -9, 17.6, 6, 92], [0, fy - 2.2, 45, 10, 5, 14], [0, y + 5.6, -43, 15.4, 11.2, 13], [0, by + 1.4, -42, 13, 2.9, 8.5], [0, by - 0.05, -41.3, 18.6, 0.25, 4.2], ...top]); return s
}
export function boxUV(q: Geo, w: number, h: number, d: number) { const X = w / 2, Y = h / 2, Z = d / 2, f = (a: P3, b: P3, c: P3, e: P3, n: P3) => { const i = [[a, 0, 0], [b, 1, 0], [c, 1, 1], [e, 0, 1]].map(([p, u, v]) => q.v((p as P3)[0], (p as P3)[1], (p as P3)[2], n[0], n[1], n[2], u as number, v as number)); q.quad(i[0], i[1], i[2], i[3]) }; for (const s of [-1, 1]) { f([s * X, -Y, -Z], [s * X, -Y, Z], [s * X, Y, Z], [s * X, Y, -Z], [s, 0, 0]); f([-X, -Y, s * Z], [X, -Y, s * Z], [X, Y, s * Z], [-X, Y, s * Z], [0, 0, s]); f([-X, s * Y, -Z], [X, s * Y, -Z], [X, s * Y, Z], [-X, s * Y, Z], [0, s, 0]) } }
/** 橘色充氣救生筏 */
export function makeRaft(scene: Scene) { const n = new TransformNode('raft', scene), g = new Geo(); g.color = [0.70, 0.17, 0.02]; g.at([0, 0.18, 0], null, (q) => q.torus(1.35, 0.24, 28, 12)); g.at([0, 0.55, 0], null, (q) => q.torus(1.33, 0.20, 28, 12)); g.color = [0.06, 0.06, 0.06]; g.at([0, 0.12, 0], null, (q) => q.cyl(1.3, 1.3, 0.08, 24)); g.color = [0.78, 0.30, 0.03]; g.at([0, 0.7, 0], null, (q) => q.surf((u, v) => { const a = u * Math.PI, r = 1.35; const x = Math.cos(a) * r, y = Math.sin(a) * 1.0, z = -1.2 + v * 1.25; return [x, y, z, Math.cos(a), Math.sin(a) * 1.3, 0, u * 3, v * 2] }, 16, 3)); const m = g.build('raft', scene, mats.surf('cloth', { bump: 0.8, rough: 0.8 }), n); (m.material as PBRMaterial).backFaceCulling = false; return n }
