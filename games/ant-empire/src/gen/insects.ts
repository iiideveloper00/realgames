// 花盆裡的動物：瓢蟲、蚜蟲、婚飛的有翅蟻。只算頂點，放在背景執行緒
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { V, lerp, smooth, hyp } from '../core/math'
import { loft, blob, ball, pipe, hairs, join, mirror, type Col } from '../ants/parts'
import type { Limb } from './models'

const grid = (rows: number, cols: number, at: (u: number, v: number) => [THREE.Vector3, [number, number, number], number], flip = false) => {
  const p: number[] = [], c: number[] = [], gl: number[] = [], idx: number[] = []
  for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const [q, k, g] = at(i / rows, j / cols); p.push(q.x, q.y, q.z); c.push(...k); gl.push(g) }
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const a = i * (cols + 1) + j, b = a + 1, d = a + cols + 1, e = d + 1; if (flip) idx.push(a, d, b, b, d, e); else idx.push(a, b, d, b, e, d) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('aG', new THREE.Float32BufferAttribute(gl, 1)); g.setIndex(idx); g.computeVertexNormals(); return g
}
/** 鞘翅的轉軸（左邊；右邊鏡射） */
export const HINGE = V(0.22, 1.2, 0.72)
/** 七星瓢蟲。零件：身體、左鞘翅、右鞘翅、腿三節各六 */
export function ladyParts(): Limb[] {
  const blk: Col = (_x, y) => { const k = 0.7 + 0.6 * smooth(-0.4, 0.9, y); return [0.022 * k, 0.02 * k, 0.022 * k] }, W = (t: number) => Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.87)), 0.62)
  const spots: [number, number, number][] = [[0.02, 0.13, 0.36], [0.98, 0.36, 0.3], [0.62, 0.6, 0.36], [1.32, 0.72, 0.27]]
  const wing = (m: number) => {
    const face = (t: number, v: number, inn: number): [THREE.Vector3, [number, number, number], number] => {
      const w = W(t), a = v * 1.62, x = 1.86 * Math.sin(a) * w - inn * 0.06, y = 0.18 + 1.62 * Math.cos(a) * w - inn * 0.09 + 0.05 * Math.sin(t * 3), z = 0.86 - 3.35 * t, arc = a * 1.7 * w; let k = 0; for (const [s, q, r] of spots) k = Math.max(k, smooth(r + 0.05, r - 0.05, hyp(arc - s, (t - q) * 3.1))); const seam = smooth(0.05, 0.015, arc) * 0.6, f = 0.86 + 0.2 * Math.sin(t * 9 + v * 4) * 0.4
      return [V(m * Math.max(0.012, x) - m * HINGE.x, y - HINGE.y, z - HINGE.z), inn ? [0.09, 0.03, 0.02] : [lerp(0.66 * f, 0.014, k) * (1 - seam), lerp(0.042 * f, 0.012, k) * (1 - seam), lerp(0.012, 0.012, k)], inn ? 0.5 : 0.11] }
    return join(grid(38, 26, (t, v) => face(t, v, 0), m < 0), grid(12, 8, (t, v) => face(t, v, 1), m > 0))
  }
  const white: [number, number, number] = [0.78, 0.76, 0.66], pro = blob((d) => V(d.x * 1.3 * (1 - 0.12 * d.z), d.y * 0.72 + 0.42 - 0.16 * d.z, d.z * 0.62 + 1.12), 34, 20, (x, y, z) => (Math.abs(x) > 0.72 && z > 0.95 && y > 0.05 ? white : blk(x, y, z, 0)), 0.14)
  const hd = blob((d) => V(d.x * 0.62, d.y * 0.42 + 0.1, d.z * 0.42 + 1.72), 22, 14, (x, y, z) => (Math.abs(Math.abs(x) - 0.33) < 0.13 && y > 0.3 && z > 1.7 ? white : blk(x, y, z, 0)), 0.2), eyes = mirror((m) => ball(m * 0.52, 0.2, 1.84, 0.13, 0.17, 0.16, 12, 8, () => [0.01, 0.01, 0.01], 0.05)), an = mirror((m) => pipe([V(m * 0.3, 0.12, 2.02), V(m * 0.62, 0.2, 2.34), V(m * 0.92, 0.1, 2.44), V(m * 1.08, 0.06, 2.4)], [0.035, 0.035, 0.075, 0.03], 7, () => [0.16, 0.08, 0.03], 0.35)), jaw = mirror((m) => pipe([V(m * 0.24, -0.12, 1.98), V(m * 0.26, -0.24, 2.24), V(m * 0.07, -0.28, 2.38)], [0.09, 0.07, 0.012], 7, () => [0.09, 0.035, 0.02], 0.2))
  const ab = blob((d) => V(d.x * 1.5 * (1 - 0.14 * smooth(0, -1, d.z)), d.y > 0 ? d.y * 1.12 + 0.1 : d.y * 0.42 + 0.1, d.z * 1.62 - 0.72), 30, 18, (x, y, z) => { const k = 0.75 + 0.5 * Math.abs(Math.sin(z * 5.2)); return y > 0.3 ? [0.1 * k, 0.045 * k, 0.02 * k] : blk(x, y, z, 0) }, 0.3)
  const seg = (r: [number, number][], n: number, h = 0) => { const g = loft(r.map(([z, q]) => [z, 0, q, q] as [number, number, number, number]), n, 2, blk, 0.22); return { solid: g, hair: h ? hairs(g, h, 0.13, 0.012, V(0, 0, 0.7), () => [0.2, 0.12, 0.05], 6) : null, n: 6 } }
  return [{ solid: join(ab, pro, hd, ...eyes, ...an, ...jaw), n: 1 }, { solid: wing(1), n: 1 }, { solid: wing(-1), n: 1 }, seg([[0, 0.05], [0.12, 0.13], [0.5, 0.14], [0.92, 0.08], [1, 0.03]], 10), seg([[0, 0.03], [0.1, 0.07], [0.7, 0.075], [0.96, 0.09], [1, 0.02]], 9, 26), seg([[0, 0.03], [0.2, 0.05], [0.34, 0.06], [0.42, 0.03], [0.66, 0.045], [0.98, 0.03], [1, 0.01]], 7, 12)]
}
/** 蚜蟲：梨形的半透明綠身體、腹管、長觸角。原點在腳底，頭朝 +z；嘴針往下插著葉子 */
export function aphidGeo() {
  const c: Col = (x, y, z) => { const k = 0.86 + 0.2 * smooth(0.3, 1.9, y) - 0.1 * Math.abs(Math.sin(z * 4.6)) * smooth(-0.2, -1.6, z), mid = Math.exp(-((x / 0.16) ** 2)) * smooth(0.9, 1.5, y) * 0.22; return [0.42 * k - mid * 0.18, 0.62 * k - mid * 0.12, 0.15 * k] }, leg: Col = (_x, _y, _z, t) => [lerp(0.42, 0.13, t), lerp(0.5, 0.11, t), lerp(0.16, 0.05, t)]
  const bd = blob((d) => { const b = smooth(0.6, -0.7, d.z), w = 0.62 + 0.5 * b; return V(d.x * w, d.y * (0.6 + 0.42 * b) + 1.02 + 0.16 * b, d.z * 1.62 - 0.12) }, 26, 18, c, 0.32), eyes = mirror((m) => ball(m * 0.4, 1.2, 1.2, 0.11, 0.13, 0.11, 8, 6, () => [0.2, 0.012, 0.02], 0.08))
  const corn = mirror((m) => pipe([V(m * 0.52, 1.62, -1.0), V(m * 0.66, 1.98, -1.34), V(m * 0.72, 2.2, -1.62)], [0.12, 0.075, 0.09], 7, leg, 0.35)), tail = pipe([V(0, 1.1, -1.62), V(0, 1.16, -1.95), V(0, 1.24, -2.12)], [0.15, 0.09, 0.02], 7, leg, 0.4), ant = mirror((m) => pipe([V(m * 0.2, 1.24, 1.4), V(m * 0.62, 1.78, 1.7), V(m * 1.1, 1.95, 0.9), V(m * 1.42, 1.8, -0.3), V(m * 1.5, 1.6, -1.2)], [0.055, 0.045, 0.035, 0.026, 0.01], 5, leg, 0.4)), beak = pipe([V(0, 0.76, 1.2), V(0, 0.36, 0.98), V(0, 0.0, 0.86)], [0.07, 0.05, 0.02], 5, leg, 0.4)
  const legs = [[0.7, 0.75, 1.15], [0.1, 1.0, 0.1], [-0.5, 1.15, -1.55]].flatMap(([z, x, zf]) => mirror((m) => pipe([V(m * 0.34, 0.72, z), V(m * (0.6 + x * 0.42), 1.22, lerp(z, zf, 0.5)), V(m * (0.75 + x * 0.72), 0.32, lerp(z, zf, 0.92)), V(m * (0.82 + x * 0.8), 0.0, zf)], [0.07, 0.06, 0.042, 0.025], 5, leg, 0.4)))
  return join(bd, ...eyes, ...corn, tail, ...ant, beak, ...legs)
}
/** 有翅蟻：合成一個低面數模型，翅膀的頂點記著離根部多遠（aF），在顯示晶片上拍動 */
export function alateGeo() {
  const tag = (q: THREE.BufferGeometry, f = 0) => { const c = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'color']) c.setAttribute(k, q.attributes[k].clone()); c.setIndex(q.index); c.setAttribute('aF', new THREE.BufferAttribute(new Float32Array(q.attributes.position.count).fill(f), 1)); return c }
  const dark: Col = (_x, y) => { const k = 0.8 + 0.5 * y; return [0.12 * k, 0.045 * k, 0.02 * k] }, legs = [0.6, 0.05, -0.5].flatMap((z) => mirror((m) => pipe([V(m * 0.36, -0.38, z), V(m * 1.2, -1.3, z - 1.5)], [0.08, 0.03], 3, dark, 0.4)))
  const wing = (m: number, L: number, w: number, z0: number, sweep: number) => { const n = 4, p: number[] = [], nm: number[] = [], c: number[] = [], f: number[] = [], idx: number[] = []; for (let i = 0; i <= n; i++) { const t = i / n, h = w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + t * 0.88)), 0.7); for (const s of [0, 1]) { p.push(m * (0.3 + t * L), 0.5, z0 - t * sweep - s * h); nm.push(0, 1, 0); const k = s ? 0.62 : 0.34; c.push(k, k * 0.86, k * 0.62); f.push(t * L) } } for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(nm, 3)); q.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); q.setAttribute('aF', new THREE.Float32BufferAttribute(f, 1)); q.setIndex(idx); return q }
  return mergeGeometries([tag(ball(0, 0.05, 0, 0.46, 0.46, 1.05, 5, 4, dark)), tag(ball(0, -0.05, -2.35, 0.78, 0.72, 1.25, 6, 5, dark)), tag(ball(0, 0.02, 1.5, 0.52, 0.42, 0.55, 5, 4, dark)), ...legs.map((l) => tag(l)), ...mirror((m) => wing(m, 5.2, 1.5, 0.75, 1.5)), ...mirror((m) => wing(m, 3.4, 1.15, -0.05, 1.3))])!
}
/** 單片薄翅：根部在原點，往 +x 長 1、寬 0.36；aUv 給材質畫翅脈用 */
export function wingGeo() {
  const n = 16, k = 6, p: number[] = [], uv: number[] = [], idx: number[] = []
  for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) { const t = i / n, v = j / k, w = 0.36 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.05 + t * 0.86)), 0.62), z = 0.05 * Math.sin(t * 2.6) - v * w; p.push(t, 0.018 * Math.sin(v * 9 + t * 5) * t, z); uv.push(v, t) }
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j; idx.push(a, a + k + 1, a + 1, a + 1, a + k + 1, a + k + 2) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aUv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g
}
