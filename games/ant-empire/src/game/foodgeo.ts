// 食物模型：草籽、蜜露、麵包屑、蚱蜢後腿、餅乾角、野莓果肉
import * as THREE from 'three'
import { V, rng, noise2, smooth, lerp } from '../core/math'
import { loft, blob, pipe, hairs, join, chitin, type Col, type Ring } from '../ants/parts'
import { sphere } from '../world/meshes'
import { M, patch } from '../world/materials'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export type FoodKind = 'seed' | 'dew' | 'crumb' | 'leg' | 'cookie' | 'berry' | 'spider' | 'sugar' | 'cheese' | 'nut' | 'cocoon' | 'beetle'
export interface FoodDef { name: string; big: boolean; need: number; slots: number; value: number; r: number; rx: number; rz: number; h: number }
export const FOOD: Record<FoodKind, FoodDef> = {
  seed: { name: '草籽', big: false, need: 1, slots: 0, value: 4, r: 1.4, rx: 0, rz: 0, h: 1 },
  dew: { name: '蜜露', big: false, need: 1, slots: 0, value: 5, r: 1.4, rx: 0, rz: 0, h: 1.2 },
  crumb: { name: '碎屑', big: false, need: 1, slots: 0, value: 2, r: 1.2, rx: 0, rz: 0, h: 1 },
  leg: { name: '蚱蜢腿', big: true, need: 6, slots: 11, value: 20, r: 7, rx: 5.5, rz: 15, h: 3.4 },
  cookie: { name: '餅乾角', big: true, need: 9, slots: 14, value: 30, r: 9.5, rx: 10.5, rz: 9.5, h: 5 },
  berry: { name: '野莓果肉', big: true, need: 9, slots: 14, value: 34, r: 9, rx: 9.5, rz: 9.5, h: 6 },
  spider: { name: '跳蛛', big: true, need: 12, slots: 16, value: 60, r: 11, rx: 13, rz: 16, h: 7 },
  sugar: { name: '方糖', big: true, need: 6, slots: 12, value: 36, r: 8.5, rx: 8, rz: 8, h: 6.4 },
  cheese: { name: '起司', big: true, need: 8, slots: 14, value: 38, r: 9, rx: 10, rz: 9, h: 6 },
  nut: { name: '花生', big: true, need: 7, slots: 12, value: 30, r: 8, rx: 6.5, rz: 13, h: 5.4 },
  cocoon: { name: '蟻繭', big: false, need: 1, slots: 0, value: 6, r: 1.9, rx: 0, rz: 0, h: 1.3 },
  beetle: { name: '步行蟲', big: true, need: 11, slots: 16, value: 60, r: 9, rx: 8, rz: 14, h: 5 },
}
/** 廚房材質要的屬性：頂點色與物體座標 */
const tinted = (g0: THREE.BufferGeometry, f: (x: number, y: number, z: number) => [number, number, number]) => { const g = g0.index ? g0 : g0, p = g.attributes.position, c: number[] = []; for (let i = 0; i < p.count; i++) c.push(...f(p.getX(i), p.getY(i), p.getZ(i))); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('aO', p.clone()); g.computeVertexNormals(); return g }
let mats: { ch: THREE.Material; berry: THREE.Material; silk: THREE.Material }
const cookieGeo = (R: THREE.Vector3, seed: number, d: number) => {
  let g = sphere(d).clone(); const p = g.attributes.position, v = V(), c: number[] = [], uv: number[] = []
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); const k = 1 + 0.26 * noise2(v.x * 1.6 + seed, v.y * 1.6 + v.z * 1.3) + 0.1 * noise2(v.x * 5 + seed, v.z * 5 + v.y * 4) + 0.04 * noise2(v.x * 15, v.z * 15 + v.y * 11)
    v.multiplyScalar(k); const top = smooth(0.42, 0.6, v.y), bot = smooth(-0.42, -0.6, v.y); v.y = Math.max(-0.52, Math.min(0.55, v.y)); v.multiply(R); p.setXYZ(i, v.x, v.y, v.z)
    const crust = Math.max(top, bot); c.push(lerp(1.02, 0.74, crust), lerp(1.04, 0.62, crust), lerp(1.12, 0.5, crust))
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); g = g.toNonIndexed()
  // 貼圖逐面投影：每個三角形依自己的朝向選投影面，側面才不會拉絲
  const q = g.attributes.position, A = V(), B = V(), C = V(), N = V()
  for (let i = 0; i < q.count; i += 3) { A.fromBufferAttribute(q, i); B.fromBufferAttribute(q, i + 1); C.fromBufferAttribute(q, i + 2); N.copy(B).sub(A).cross(v.copy(C).sub(A)); const x = Math.abs(N.x), y = Math.abs(N.y), z = Math.abs(N.z); for (const t of [A, B, C]) if (y >= x && y >= z) uv.push(t.x / 9, t.z / 9); else if (x >= z) uv.push(t.z / 9, t.y / 9); else uv.push(t.x / 9, t.y / 9) }
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return g
}
/** 同一種食物共用一份模型：不必每次重建，也不會越玩越佔記憶體 */
const made = new Map<FoodKind, THREE.Object3D>()
export function foodMesh(kind: FoodKind): THREE.Object3D { let o = made.get(kind); if (!o) made.set(kind, (o = build(kind))); return kind === 'dew' ? build(kind) : o.clone() }
let dewG: THREE.BufferGeometry | null = null
function build(kind: FoodKind): THREE.Object3D {
  mats ??= { ch: chitin(1, 5, 0.05), berry: patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.16 }), { trans: 'gTrans=.85; gTransCol=vec3(1.9,.35,.3);', fRough: 'roughnessFactor=.12+.2*vn(vW*3.);' }), silk: patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), { trans: 'gTrans=.6; gTransCol=vec3(1.3,1.1,.85);' }) }
  const wrap = (g: THREE.BufferGeometry, m: THREE.Material) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o }
  if (kind === 'seed') {
    const col: Col = (x, y, z) => { const s = 0.75 + 0.35 * Math.abs(Math.sin(Math.atan2(y, x) * 6)); return [0.72 * s, 0.52 * s, 0.27 * s * (z > 1.2 ? 0.7 : 1)] }
    const g = loft([[-1.9, 0, 0.05, 0.05], [-1.5, 0, 0.5, 0.42], [-0.4, 0, 0.98, 0.72], [0.7, 0, 0.8, 0.62], [1.6, 0.03, 0.3, 0.26], [2.3, 0.1, 0.05, 0.05]], 36, 7, col, 0.55, (_t, a) => 1 + 0.035 * Math.sin(a * 12)); const awn = pipe([V(0, 0.1, 2.2), V(0.1, 0.5, 4), V(0.5, 1.3, 6.2)], [0.07, 0.045, 0.01], 6, col, 0.6); return wrap(join(g, awn, hairs(g, 160, 0.35, 0.012, V(0, 0, 1), col, 3)), mats.ch)
  }
  if (kind === 'dew') { const o = new THREE.InstancedMesh((dewG ??= new THREE.SphereGeometry(1.45, 32, 24).scale(1, 0.94, 1)), M.dew, 1); o.setMatrixAt(0, new THREE.Matrix4()); o.setColorAt(0, new THREE.Color(1.5, 0.78, 0.16)); o.frustumCulled = false; return o } // 和露珠同一套折射，染成琥珀色
  if (kind === 'crumb') return wrap(cookieGeo(V(1.5, 1.4, 1.3), 4, 9), M.cookie)
  if (kind === 'cookie') return wrap(cookieGeo(V(9.6, 8.8, 8.8), 12, 21), M.cookie)
  if (kind === 'leg') {
    const fem: Col = (x, y, z, t) => { const ch = Math.abs(((z * 0.62 + Math.abs(y) * 1.1) % 1.7) - 0.85) < 0.2 ? 0.55 : 1, k = ch * (0.8 + 0.3 * smooth(-1, 2, x)), d = smooth(0.8, 1, t); return [lerp(0.36, 0.22, d) * k, lerp(0.4, 0.13, d) * k, lerp(0.13, 0.06, d) * k] }
    const R: Ring[] = [[-15, 0, 0.5, 0.7], [-14, 0, 1.4, 2.0], [-10, 0.2, 2.1, 3.5], [-5, 0.2, 1.8, 3.1], [1, 0, 1.15, 1.9], [6, -0.1, 0.8, 1.2], [9, -0.1, 0.95, 1.3], [10.4, -0.1, 0.4, 0.6]]
    const f = loft(R, 30, 9, fem, 0.36), tcol: Col = (_x, _y, _z, t) => [0.5 - t * 0.1, 0.22 - t * 0.06, 0.07]
    const P = [V(0, 0.2, 10), V(3, -0.6, 7), V(7, -1.6, 0), V(9.5, -2.0, -8), V(9.6, -2.2, -11)], t = pipe(P, [0.7, 0.55, 0.5, 0.62, 0.3], 14, tcol, 0.35), sp: THREE.BufferGeometry[] = []
    for (let i = 0; i < 11; i++) { const u = 0.35 + i * 0.055, c = new THREE.CatmullRomCurve3(P), p = c.getPoint(u), d = V(i % 2 ? 1 : 0.7, i % 2 ? 0.35 : 0.9, -0.5).normalize(); sp.push(pipe([p, p.clone().addScaledVector(d, 0.8), p.clone().addScaledVector(d, 1.7)], [0.17, 0.11, 0.01], 6, tcol, 0.3)) }
    const foot = pipe([P[4], V(9.2, -2.6, -13), V(8.6, -2.7, -15.4), V(8.9, -2.3, -16.6)], [0.3, 0.36, 0.28, 0.03], 9, tcol, 0.4)
    return wrap(join(f, t, ...sp, foot, hairs(f, 260, 0.5, 0.018, V(0, 0, 1), tcol, 5)), mats.ch)
  }
  if (kind === 'berry') {
    const r = rng(8), L: THREE.BufferGeometry[] = []
    for (let i = 0; i < 40; i++) {
      const y = 1 - (i / 39) * 1.75, a = i * 2.39996, s = Math.sqrt(Math.max(0.05, 1 - y * y * 0.82)), R = 1.95 + r() * 0.5, o = V(Math.cos(a) * s * 6.6, y * 5.6, Math.sin(a) * s * 6.6), k = 0.75 + r() * 0.5
      const g = blob((d) => V(o.x + d.x * R, o.y + d.y * R, o.z + d.z * R), 14, 10, (x, yy, z) => { const e = 0.6 + 0.4 * smooth(3, 8, Math.hypot(x, yy, z)); return [0.62 * k * e, 0.022 * e, 0.04 * e] }); L.push(g)
      const n = o.clone().normalize(); L.push(pipe([o.clone().addScaledVector(n, R * 0.9), o.clone().addScaledVector(n, R + 0.8).add(V(r() - 0.5, r(), r() - 0.5).multiplyScalar(0.9))], [0.05, 0.015], 4, () => [0.5, 0.3, 0.12]))
    }
    return wrap(mergeGeometries(L)!, mats.berry)
  }
  if (kind === 'cocoon') { const c: Col = (x, y, z) => { const k = 0.86 + 0.14 * Math.sin(z * 22 + Math.sin(Math.atan2(y, x) * 5) * 2); return [1 * k, 0.92 * k, 0.76 * k] }, g = blob((d) => V(d.x * 1.25 * (1 - 0.1 * d.z), d.y * 1.2 * (1 - 0.1 * d.z), d.z * 2.35), 30, 24, c, 0.2); return wrap(join(g, hairs(g, 90, 0.4, 0.012, V(0, 0, 0.4), c, 6), blob((d) => V(d.x * 0.4, d.y * 0.4, d.z * 0.22 - 2.28), 10, 6, () => [0.16, 0.1, 0.06], 0.2)), mats.silk) }
  if (kind === 'sugar') { const g = new RoundedBoxGeometry(15, 13, 15, 9, 1.5), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.022 * noise2(x * 0.9 + y * 0.6, z * 0.9 - y * 0.4) - 0.1 * smooth(14.5, 18, x + y - z * 0.4); p.setXYZ(i, x * k, y * k, z * k) } return wrap(tinted(g, () => [1.0, 0.98, 0.94]), M.sugar) }
  if (kind === 'cheese') {
    const r = rng(77), H = Array.from({ length: 11 }, () => { const y = r() * 1.3 - 0.75, a = r() * 6.283, s = Math.sqrt(Math.max(0, 1 - y * y)); return { d: V(Math.cos(a) * s, y, Math.sin(a) * s), r: 0.16 + r() * 0.2 } }), g = new THREE.SphereGeometry(1, 72, 52), p = g.attributes.position, v = V()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const X = 9.8 - 3.2 * smooth(-1, 1, v.z), k = 1 / Math.pow(Math.abs(v.x / X) ** 9 + Math.abs(v.y / 6.2) ** 9 + Math.abs(v.z / 9) ** 9, 1 / 9); let e = 1 + 0.018 * noise2(v.x * 5, v.z * 5 + v.y * 4); for (const h of H) { const c = Math.acos(Math.min(1, v.dot(h.d))); if (c < h.r) e -= 0.3 * h.r / 0.3 * Math.sqrt(1 - (c / h.r) ** 2) } v.multiplyScalar(k * e); p.setXYZ(i, v.x, v.y, v.z) } return wrap(tinted(g, (x, y, z) => { const q = smooth(6.4, 4.6, Math.hypot(x * 0.6, y, z * 0.6)); return [1.02 - 0.2 * q, 0.66 - 0.22 * q, 0.17 - 0.07 * q] }), M.food)
  }
  if (kind === 'nut') { const g = new THREE.SphereGeometry(1, 60, 60).rotateX(Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i) * 13, a = Math.atan2(y, x), w = (z > 0 ? 5.6 : 6.4) * (1 - 0.24 * Math.exp(-(((z - 1) / 3.4) ** 2))), rib = 1 + 0.045 * Math.cos(a * 11) + 0.035 * Math.cos(z * 1.9 + Math.cos(a * 11) * 1.4), t = Math.sqrt(Math.max(0, 1 - (z / 13) ** 6)); const l = Math.hypot(x, y) || 1; p.setXYZ(i, (x / l) * w * t * rib, (y / l) * w * t * rib * 0.95, z) } return wrap(tinted(g, (x, y, z) => { const k = 0.8 + 0.25 * Math.cos(Math.atan2(y, x) * 11) * 0.5 + 0.12 * Math.cos(z * 1.9); return [0.72 * k, 0.5 * k, 0.29 * k] }), M.food) }
  return new THREE.Group()
}
