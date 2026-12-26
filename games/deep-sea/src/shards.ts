// 瓷片：同一套裂紋，海裡的碎片和拼圖上的碎片是同一片
import * as THREE from 'three'
import { mulberry } from './rand'
export const DISHES = ['squid', 'whale', 'reef'], N = 6
type P = [number, number]
/** 把單位圓切成 N 片；鄰片共用同一條鋸齒邊 */
export function cut(seed: number): P[][] {
  const r = mulberry(seed * 97 + 13), sd: P[] = [[(r() - .5) * .28, (r() - .5) * .28]]; for (let i = 0; i < N - 1; i++) { const a = (i + r() * .5) / (N - 1) * 6.283, d = .60 + r() * .16; sd.push([Math.cos(a) * d, Math.sin(a) * d]) }
  const f = (x: number, y: number, k: number) => Math.sin(x * 7.3 + k * 1.7 + Math.sin(y * 9.1 + k)) * .5 + Math.sin(y * 13.7 - k * 2.3 + x * 5) * .3 + Math.sin((x + y) * 23 + k) * .2, warp = ([x, y]: P): P => { const l = Math.hypot(x, y), k = Math.min(1, Math.max(0, (.97 - l) / .16)) * .055; return [x + f(x, y, seed + 1) * k, y + f(x, y, seed + 5) * k] }
  return sd.map((s) => {
    let pg: P[] = Array.from({ length: 72 }, (_, i) => [Math.cos(i / 72 * 6.2832), Math.sin(i / 72 * 6.2832)] as P); for (const q of sd) { if (q === s) continue; const mx = (s[0] + q[0]) / 2, my = (s[1] + q[1]) / 2, nx = q[0] - s[0], ny = q[1] - s[1], out: P[] = [], side = (p: P) => (p[0] - mx) * nx + (p[1] - my) * ny; for (let i = 0; i < pg.length; i++) { const a = pg[i], b = pg[(i + 1) % pg.length], da = side(a), db = side(b); if (da <= 0) out.push(a); if (da * db < 0) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) } } pg = out }
    const o: P[] = []; for (let i = 0; i < pg.length; i++) { const a = pg[i], b = pg[(i + 1) % pg.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .05)); for (let k = 0; k < n; k++) { const t = k / n; o.push(warp([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])) } } return o })
}
export const center = (p: P[]): P => { let x = 0, y = 0, a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length], c = p[i][0] * q[1] - q[0] * p[i][1]; a += c; x += (p[i][0] + q[0]) * c; y += (p[i][1] + q[1]) * c } return [x / (3 * a), y / (3 * a)] }
/** 一片（或一整個盤子）的立體；R 是盤子半徑，k 是圖集裡哪一格 */
export function shardGeo(pts: P[], k: number, R: number, mid: P = center(pts)) {
  const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1]))), g = new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelThickness: .012, bevelSize: .010, bevelSegments: 1, curveSegments: 1 }), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, c = new Float32Array(p.count * 3), ox = (k % 2) * .5, oy = k < 2 ? .5 : 0
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), front = n.getZ(i) > .5, side = Math.abs(n.getZ(i)) < .5; if (front) u.setXY(i, ox + .25 + x * .243, oy + .25 + y * .243); else u.setXY(i, .75 + x * .05, .25 + y * .05); c.set(side ? [.80, .74, .66] : [1, 1, 1], i * 3); const b = (x * x + y * y) * .16; p.setXYZ(i, (x - mid[0]) * R, (y - mid[1]) * R, (p.getZ(i) + b) * R) }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.clearGroups(); g.computeVertexNormals(); return g
}
/** 完整的盤子（展廳用） */
export const plateGeo = (k: number, R: number) => { const g = shardGeo(Array.from({ length: 48 }, (_, i) => [Math.cos(i / 48 * 6.2832), Math.sin(i / 48 * 6.2832)] as P), k, R, [0, 0]); return g }
