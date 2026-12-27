// 會動的與能搬的東西長什麼樣：蜘蛛、步行蟲、蟻獅、食物。只算頂點，放在背景執行緒
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { V, clamp, lerp, noise2, rng, smooth, hyp } from '../core/math'
import { loft, blob, ball, pipe, hairs, join, mirror, type Col, type Ring } from '../ants/parts'
import { antGeometry, PARTS, COUNT } from '../ants/antgeo'
import { sphere } from './geo'
import { pack, type Geo } from './pack'
import { petalGeo } from '../world/props'
import { ladyParts, aphidGeo, alateGeo, wingGeo } from './insects'

/** solid 會投影；hair 只在主畫面畫（剛毛的影子看不出來，省下一半三角形）；n＝這種零件有幾個 */
export interface Limb { solid: THREE.BufferGeometry; hair?: THREE.BufferGeometry | null; n: number }
/** 一整隻動物併成一個模型，每個頂點記得自己是第幾個零件；solid＝前面多少個索引要投影 */
export interface Body { geo: Geo; solid: number }
function body(defs: Limb[]): Body {
  const S: THREE.BufferGeometry[] = [], H: THREE.BufferGeometry[] = [], tag = (g: THREE.BufferGeometry, k: number) => { const c = g.clone(); c.setAttribute('aPart', new THREE.BufferAttribute(new Float32Array(c.attributes.position.count).fill(k), 1)); return c }; let k = 0, solid = 0
  for (const d of defs) for (let i = 0; i < d.n; i++) { S.push(tag(d.solid, k)); if (d.hair) H.push(tag(d.hair, k)); k++ }
  for (const g of S) solid += g.index!.count; return { geo: pack(mergeGeometries([...S, ...H])!, false), solid }
}

export function spiderParts(): Limb[] {
    const dark: Col = (x, y) => { const k = 0.7 + 0.5 * smooth(-2, 2, y); return [0.075 * k, 0.055 * k, 0.045 * k] }, fur: Col = (_x, _y, _z, t) => (t < 0.3 ? [0.52, 0.43, 0.32] : [0.17, 0.12, 0.085]), pale: Col = () => [0.78, 0.7, 0.58]
    const box = (d: THREE.Vector3) => { const p = 3.2, m = Math.pow(Math.pow(Math.abs(d.x), p) + Math.pow(Math.abs(d.y), p) + Math.pow(Math.abs(d.z), p), -1 / p); const v = d.clone().multiplyScalar(m); return V(v.x * 2.85 * (1 - 0.16 * smooth(0.2, -1, v.z)), v.y * 2.15 - 0.25 * smooth(0.1, -1, v.z), v.z * 3.35) }
    const pb = blob(box, 44, 30, dark, 0.5); const eye: Col = () => [0.006, 0.008, 0.008]
    const eyes = [...mirror((m) => ball(m * 0.98, 0.55, 3.05, 0.94, 0.94, 0.72, 26, 18, eye, 0.03)), ...mirror((m) => ball(m * 2.18, 0.82, 2.72, 0.48, 0.48, 0.42, 16, 12, eye, 0.03)), ...mirror((m) => ball(m * 2.3, 1.72, 0.9, 0.42, 0.4, 0.42, 14, 10, eye, 0.04)), ...mirror((m) => ball(m * 2.3, 1.6, 1.9, 0.16, 0.16, 0.16, 8, 6, eye, 0.04))]
    const chelG = mirror((m) => pipe([V(m * 0.72, -0.8, 2.8), V(m * 0.76, -1.5, 3.2), V(m * 0.7, -2.4, 3.2), V(m * 0.6, -3.05, 2.85)], [0.45, 0.72, 0.66, 0.32], 18, () => [0.03, 0.17, 0.1], 0.13))
    const fangs = mirror((m) => pipe([V(m * 0.72, -2.9, 3.0), V(m * 0.5, -3.5, 3.05), V(m * 0.2, -3.7, 2.7)], [0.2, 0.13, 0.01], 8, () => [0.12, 0.03, 0.015], 0.12))
    const noEye = (p: THREE.Vector3) => !(p.z > 2.3 && p.y > -0.35 && p.y < 1.5)
    const pro = { solid: join(pb, ...eyes, ...chelG, ...fangs), hair: join(hairs(pb, 1700, 0.75, 0.027, V(0, 0.1, -0.7), fur, 11, noEye), hairs(pb, 500, 1.0, 0.026, V(0, -0.4, 0.8), pale, 12, (p) => p.z > 2.4 && p.y < -0.2 && p.y > -1.3)), n: 1 }
    const acol: Col = (x, y, z) => { const c = Math.abs(((-z * 0.5 + Math.abs(x) * 0.42) % 1.7) - 0.85) < 0.26 && y > 0.6 ? 1 : 0; return c ? [0.62, 0.52, 0.38] : [0.13, 0.09, 0.065] }
    const ab = loft([[0.3, 0, 0.3, 0.3], [-0.2, 0.1, 1.4, 1.2], [-1.6, 0.35, 3.1, 2.8], [-3.6, 0.45, 3.65, 3.2], [-5.8, 0.25, 3.0, 2.6], [-7.6, -0.1, 1.4, 1.3], [-8.4, -0.3, 0.35, 0.35], [-8.6, -0.3, 0.02, 0.02]], 34, 6, acol, 0.6), sp = mirror((m) => pipe([V(m * 0.3, -0.5, -8.1), V(m * 0.42, -0.6, -9.2)], [0.26, 0.12], 8, dark, 0.5))
    const abd = { solid: join(ab, ...sp), hair: hairs(ab, 2300, 0.85, 0.029, V(0, 0.1, -1.1), acol, 13), n: 1 }
    const pp = pipe([V(0, 0, 0), V(0, 0.5, 1.2), V(0, 0.1, 2.4), V(0, -1.0, 2.9)], [0.42, 0.45, 0.5, 0.35], 10, dark, 0.5), palp = { solid: pp, hair: hairs(pp, 260, 0.85, 0.026, V(0, 0, 0.6), (_x, _y, _z, t) => (t < 0.6 ? [0.7, 0.62, 0.5] : [0.2, 0.15, 0.1]), 14), n: 2 }
    const seg = (r: [number, number][], ringed: boolean, hn: number, hl: number) => { const col: Col = (_x, _y, z) => { const b = ringed && ((z * 3.1) % 1) < 0.28; return b ? [0.42, 0.34, 0.25] : [0.1, 0.07, 0.055] }; const G = loft(r.map(([z, q]) => [z, 0, q, q] as [number, number, number, number]), 13, 2, col, 0.45); return { solid: G, hair: hairs(G, hn, hl, 0.026, V(0, 0, 0.5), col, 15), n: 8 } }
    return [pro, abd, palp, seg([[0, 0.2], [0.1, 0.62], [0.5, 0.72], [0.9, 0.5], [1, 0.2]], false, 170, 0.6), seg([[0, 0.2], [0.08, 0.5], [0.3, 0.52], [0.36, 0.44], [0.8, 0.42], [0.96, 0.4], [1, 0.2]], true, 190, 0.75), seg([[0, 0.15], [0.05, 0.34], [0.6, 0.27], [0.97, 0.24], [1, 0.1]], true, 170, 0.55)]
}
export function beetleParts(): Limb[] {
    const ely: Col = (x, y, z) => { const k = 0.7 + 0.6 * smooth(-0.3, 0.8, y), i = 0.5 + 0.5 * Math.sin(x * 2.4 + z * 0.7), m = Math.abs(x) < 0.03 ? 0.3 : 1; return y < -0.12 ? [0.09, 0.045, 0.03] : [lerp(0.03, 0.12, i) * k * m, lerp(0.075, 0.035, i) * k * m, lerp(0.09, 0.075, i) * k * m] }, blk: Col = (_x, y) => { const k = 0.8 + 0.4 * smooth(-0.4, 0.5, y); return [0.035 * k, 0.03 * k, 0.035 * k] }, br: Col = () => [0.13, 0.055, 0.03]
    // 鞘翅：縱溝與刻點用半徑起伏做出來，邊緣外翻
    const ab = loft([[-0.35, -0.05, 0.3, 0.25], [-0.5, 0, 0.86, 0.52], [-1.0, 0.06, 1.12, 0.72], [-1.9, 0.08, 1.24, 0.82], [-2.8, 0.03, 1.12, 0.74], [-3.5, -0.08, 0.72, 0.5], [-3.95, -0.2, 0.2, 0.18], [-4.0, -0.2, 0.02, 0.02]], 56, 9, ely, 0.14, (_t, a, z) => { const up = Math.sin(a); return up > -0.1 ? 1 + 0.022 * Math.sin(a * 22) + 0.01 * Math.sin(z * 26 + a * 7) : 0.86 + 0.05 * Math.abs(Math.sin(z * 5.4)) }), rim = mirror((m) => pipe([V(m * 0.7, -0.1, -0.55), V(m * 1.2, -0.1, -1.2), V(m * 1.32, -0.08, -2), V(m * 1.16, -0.1, -2.9), V(m * 0.6, -0.2, -3.65)], [0.05, 0.075, 0.08, 0.07, 0.03], 7, () => [0.1, 0.045, 0.13], 0.12))
    const pro = blob((d) => { const w = 0.92 - 0.2 * smooth(0, -1, d.z); return V(d.x * w * (1 + 0.1 * Math.cos(d.z * 2)), d.y * 0.46 + (d.y > 0 ? -0.05 * Math.exp(-((d.x / 0.08) ** 2)) : 0), d.z * 0.62 + 0.12) }, 34, 22, (x, y) => (Math.abs(x) > 0.75 ? [0.1, 0.035, 0.12] : blk(x, y, 0, 0)), 0.16)
    const hd = blob((d) => V(d.x * (0.5 - 0.1 * smooth(0, 1, d.z)), d.y * 0.32, d.z * 0.55 + 1.12), 26, 18, blk, 0.2), eyes = mirror((m) => ball(m * 0.47, 0.1, 1.06, 0.15, 0.16, 0.17, 14, 10, () => [0.01, 0.01, 0.012], 0.05)), palp = mirror((m) => pipe([V(m * 0.2, -0.22, 1.5), V(m * 0.32, -0.4, 1.8), V(m * 0.26, -0.5, 2.05)], [0.05, 0.04, 0.05], 6, br, 0.3)), ant = mirror((m) => pipe(Array.from({ length: 10 }, (_, i) => { const u = i / 9; return V(m * (0.4 + u * 1.7), 0.12 + Math.sin(u * 3) * 0.5, 1.45 + u * 1.5 - u * u * 0.9) }), Array.from({ length: 10 }, (_, i) => (i % 2 ? 0.04 : 0.058) * (1 - i * 0.05)), 7, br, 0.35))
    const mand = pipe([V(0, 0, 0), V(0.1, 0.01, 0.3), V(0.05, 0.02, 0.62), V(-0.18, 0.03, 0.86)], [0.14, 0.13, 0.09, 0.012], 9, (_x, _y, z) => (z > 0.5 ? [0.03, 0.015, 0.01] : [0.16, 0.06, 0.03]), 0.12)
    const seg = (r: [number, number][], n: number, h = 0) => { const g = loft(r.map(([z, q]) => [z, 0, q, q] as [number, number, number, number]), n, 2, (_x, _y, _z, t) => (t > 0.94 || t < 0.05 ? [0.14, 0.06, 0.03] : [0.045, 0.032, 0.03]), 0.2); return { solid: g, hair: h ? hairs(g, h, 0.16, 0.012, V(0, 0, 0.7), br, 6) : null, n: 6 } }
    return [{ solid: join(ab, ...rim), n: 1 }, { solid: join(pro, hd, ...eyes, ...palp, ...ant), hair: hairs(hd, 60, 0.22, 0.008, V(0, 0, 0.6), br, 3), n: 1 }, { solid: mand, n: 2 }, seg([[0, 0.05], [0.1, 0.14], [0.45, 0.17], [0.92, 0.1], [1, 0.04]], 12), seg([[0, 0.04], [0.08, 0.075], [0.7, 0.085], [0.95, 0.11], [1, 0.03]], 10, 44), seg([[0, 0.03], [0.16, 0.055], [0.2, 0.035], [0.38, 0.055], [0.42, 0.034], [0.6, 0.05], [0.64, 0.03], [0.96, 0.045], [1, 0.01]], 8, 30)]
}
export function antlionParts(): Limb[] {
    const c: Col = (x, y, z) => { const k = 0.8 + 0.3 * Math.sin(z * 5) * Math.sin(x * 7); return [0.4 * k, 0.3 * k, 0.19 * k] }, bd = blob((d) => V(d.x * 2.7 * (1 + 0.05 * Math.sin(d.z * 16)), d.y * 1.9, d.z * 3.6 - 3.4), 26, 24, c, 0.6), hd = blob((d) => V(d.x * 1.35, d.y * 0.8, d.z * 1.25 + 0.7), 22, 14, c, 0.45)
    const body = { solid: join(bd, hd), hair: join(hairs(bd, 320, 0.8, 0.03, V(0, 0.2, -0.4), c, 2), hairs(hd, 90, 0.5, 0.02, V(0, 0, 0.6), c, 3)), n: 1 }
    const j: Col = (_x, _y, _z, t) => [lerp(0.4, 0.07, t), lerp(0.22, 0.03, t), lerp(0.1, 0.015, t)], P = [V(0, 0, 0), V(0.7, 0, 1.5), V(0.75, 0, 3.0), V(0.1, 0, 4.4), V(-0.7, 0, 5.0)], sp = [0.35, 0.55, 0.75].map((u) => { const q = new THREE.CatmullRomCurve3(P).getPoint(u); return pipe([q, q.clone().add(V(-0.75, 0, 0.35))], [0.13, 0.01], 6, j, 0.2) })
    return [body, { solid: join(pipe(new THREE.CatmullRomCurve3(P).getPoints(14), [0.36, 0.36, 0.34, 0.33, 0.31, 0.29, 0.27, 0.25, 0.23, 0.2, 0.18, 0.15, 0.12, 0.08, 0.01], 10, j, 0.2), ...sp), n: 2 }]
}

/** 室內材質要的屬性：頂點色與物體座標 */
const tinted = (g0: THREE.BufferGeometry, f: (x: number, y: number, z: number) => [number, number, number]) => { const g = g0.index ? g0 : g0, p = g.attributes.position, c: number[] = []; for (let i = 0; i < p.count; i++) c.push(...f(p.getX(i), p.getY(i), p.getZ(i))); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('aO', p.clone()); g.computeVertexNormals(); return g }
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
/** 模型與材質名稱 */
export function foodParts(kind: string): { g: THREE.BufferGeometry; m: string } {
  const wrap = (g: THREE.BufferGeometry, m: string) => ({ g, m })
  if (kind === 'seed') {
    const col: Col = (x, y, z) => { const s = 0.75 + 0.35 * Math.abs(Math.sin(Math.atan2(y, x) * 6)); return [0.72 * s, 0.52 * s, 0.27 * s * (z > 1.2 ? 0.7 : 1)] }
    const g = loft([[-1.9, 0, 0.05, 0.05], [-1.5, 0, 0.5, 0.42], [-0.4, 0, 0.98, 0.72], [0.7, 0, 0.8, 0.62], [1.6, 0.03, 0.3, 0.26], [2.3, 0.1, 0.05, 0.05]], 36, 7, col, 0.55, (_t, a) => 1 + 0.035 * Math.sin(a * 12)); const awn = pipe([V(0, 0.1, 2.2), V(0.1, 0.5, 4), V(0.5, 1.3, 6.2)], [0.07, 0.045, 0.01], 6, col, 0.6); return wrap(join(g, awn, hairs(g, 160, 0.35, 0.012, V(0, 0, 1), col, 3)), 'ch')
  }
  if (kind === 'petal') return wrap(petalGeo(), 'petal')
  if (kind === 'aphid') return wrap(aphidGeo(), 'aphid')
  if (kind === 'alate') return wrap(alateGeo(), 'alate')
  if (kind === 'wing') return wrap(wingGeo(), 'wing')
  if (kind === 'crumb') return wrap(cookieGeo(V(1.5, 1.4, 1.3), 4, 9), 'cookie')
  if (kind === 'cookie') return wrap(cookieGeo(V(9.6, 8.8, 8.8), 12, 21), 'cookie')
  if (kind === 'leg') {
    const fem: Col = (x, y, z, t) => { const ch = Math.abs(((z * 0.62 + Math.abs(y) * 1.1) % 1.7) - 0.85) < 0.2 ? 0.55 : 1, k = ch * (0.8 + 0.3 * smooth(-1, 2, x)), d = smooth(0.8, 1, t); return [lerp(0.36, 0.22, d) * k, lerp(0.4, 0.13, d) * k, lerp(0.13, 0.06, d) * k] }
    const R: Ring[] = [[-15, 0, 0.5, 0.7], [-14, 0, 1.4, 2.0], [-10, 0.2, 2.1, 3.5], [-5, 0.2, 1.8, 3.1], [1, 0, 1.15, 1.9], [6, -0.1, 0.8, 1.2], [9, -0.1, 0.95, 1.3], [10.4, -0.1, 0.4, 0.6]]
    const f = loft(R, 30, 9, fem, 0.36), tcol: Col = (_x, _y, _z, t) => [0.5 - t * 0.1, 0.22 - t * 0.06, 0.07]
    const P = [V(0, 0.2, 10), V(3, -0.6, 7), V(7, -1.6, 0), V(9.5, -2.0, -8), V(9.6, -2.2, -11)], t = pipe(P, [0.7, 0.55, 0.5, 0.62, 0.3], 14, tcol, 0.35), sp: THREE.BufferGeometry[] = []
    for (let i = 0; i < 11; i++) { const u = 0.35 + i * 0.055, c = new THREE.CatmullRomCurve3(P), p = c.getPoint(u), d = V(i % 2 ? 1 : 0.7, i % 2 ? 0.35 : 0.9, -0.5).normalize(); sp.push(pipe([p, p.clone().addScaledVector(d, 0.8), p.clone().addScaledVector(d, 1.7)], [0.17, 0.11, 0.01], 6, tcol, 0.3)) }
    const foot = pipe([P[4], V(9.2, -2.6, -13), V(8.6, -2.7, -15.4), V(8.9, -2.3, -16.6)], [0.3, 0.36, 0.28, 0.03], 9, tcol, 0.4)
    return wrap(join(f, t, ...sp, foot, hairs(f, 260, 0.5, 0.018, V(0, 0, 1), tcol, 5)), 'ch')
  }
  if (kind === 'berry') {
    const r = rng(8), L: THREE.BufferGeometry[] = []
    for (let i = 0; i < 40; i++) {
      const y = 1 - (i / 39) * 1.75, a = i * 2.39996, s = Math.sqrt(Math.max(0.05, 1 - y * y * 0.82)), R = 1.95 + r() * 0.5, o = V(Math.cos(a) * s * 6.6, y * 5.6, Math.sin(a) * s * 6.6), k = 0.75 + r() * 0.5
      const g = blob((d) => V(o.x + d.x * R, o.y + d.y * R, o.z + d.z * R), 14, 10, (x, yy, z) => { const e = 0.6 + 0.4 * smooth(3, 8, hyp(x, yy, z)); return [0.62 * k * e, 0.022 * e, 0.04 * e] }); L.push(g)
      const n = o.clone().normalize(); L.push(pipe([o.clone().addScaledVector(n, R * 0.9), o.clone().addScaledVector(n, R + 0.8).add(V(r() - 0.5, r(), r() - 0.5).multiplyScalar(0.9))], [0.05, 0.015], 4, () => [0.5, 0.3, 0.12]))
    }
    return wrap(mergeGeometries(L)!, 'berry')
  }
  if (kind === 'cocoon') { const c: Col = (x, y, z) => { const k = 0.86 + 0.14 * Math.sin(z * 22 + Math.sin(Math.atan2(y, x) * 5) * 2); return [1 * k, 0.92 * k, 0.76 * k] }, g = blob((d) => V(d.x * 1.25 * (1 - 0.1 * d.z), d.y * 1.2 * (1 - 0.1 * d.z), d.z * 2.35), 30, 24, c, 0.2); return wrap(join(g, hairs(g, 90, 0.4, 0.012, V(0, 0, 0.4), c, 6), blob((d) => V(d.x * 0.4, d.y * 0.4, d.z * 0.22 - 2.28), 10, 6, () => [0.16, 0.1, 0.06], 0.2)), 'silk') }
  if (kind === 'sugar') { const g = new RoundedBoxGeometry(15, 13, 15, 9, 1.5), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.022 * noise2(x * 0.9 + y * 0.6, z * 0.9 - y * 0.4) - 0.1 * smooth(14.5, 18, x + y - z * 0.4); p.setXYZ(i, x * k, y * k, z * k) } return wrap(tinted(g, () => [1.0, 0.98, 0.94]), 'sugar') }
  if (kind === 'cheese') {
    const r = rng(77), H = Array.from({ length: 11 }, () => { const y = r() * 1.3 - 0.75, a = r() * 6.283, s = Math.sqrt(Math.max(0, 1 - y * y)); return { d: V(Math.cos(a) * s, y, Math.sin(a) * s), r: 0.16 + r() * 0.2 } }), g = new THREE.SphereGeometry(1, 72, 52), p = g.attributes.position, v = V()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const X = 9.8 - 3.2 * smooth(-1, 1, v.z), k = 1 / Math.pow(Math.abs(v.x / X) ** 9 + Math.abs(v.y / 6.2) ** 9 + Math.abs(v.z / 9) ** 9, 1 / 9); let e = 1 + 0.018 * noise2(v.x * 5, v.z * 5 + v.y * 4); for (const h of H) { const c = Math.acos(Math.min(1, v.dot(h.d))); if (c < h.r) e -= 0.3 * h.r / 0.3 * Math.sqrt(1 - (c / h.r) ** 2) } v.multiplyScalar(k * e); p.setXYZ(i, v.x, v.y, v.z) } return wrap(tinted(g, (x, y, z) => { const q = smooth(6.4, 4.6, hyp(x * 0.6, y, z * 0.6)); return [1.02 - 0.2 * q, 0.66 - 0.22 * q, 0.17 - 0.07 * q] }), 'food')
  }
  if (kind === 'nut') { const g = new THREE.SphereGeometry(1, 60, 60).rotateX(Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i) * 13, a = Math.atan2(y, x), w = (z > 0 ? 5.6 : 6.4) * (1 - 0.24 * Math.exp(-(((z - 1) / 3.4) ** 2))), rib = 1 + 0.045 * Math.cos(a * 11) + 0.035 * Math.cos(z * 1.9 + Math.cos(a * 11) * 1.4), t = Math.sqrt(Math.max(0, 1 - (z / 13) ** 6)); const l = hyp(x, y) || 1; p.setXYZ(i, (x / l) * w * t * rib, (y / l) * w * t * rib * 0.95, z) } return wrap(tinted(g, (x, y, z) => { const k = 0.8 + 0.25 * Math.cos(Math.atan2(y, x) * 11) * 0.5 + 0.12 * Math.cos(z * 1.9); return [0.72 * k, 0.5 * k, 0.29 * k] }), 'food') }
  throw new Error(kind)
}

/** 名字 → 模型：ant0～ant3、spider、beetle、antlion、food:xxx */
export function model(key: string): Body | { geo: Geo; m: string } {
  if (key.startsWith('food:')) { const f = foodParts(key.slice(5)); return { geo: pack(f.g), m: f.m } }
  if (key.startsWith('ant') && key.length === 4) { const g = antGeometry(+key[3] as 0 | 1 | 2 | 3); return body(PARTS.map((p) => ({ ...g[p], n: COUNT[p] }))) }
  return body(key === 'spider' ? spiderParts() : key === 'beetle' ? beetleParts() : key === 'lady' ? ladyParts() : antlionParts())
}
