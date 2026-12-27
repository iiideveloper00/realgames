// 蟻巢剖面的泥牆：巢室與坑道是凹進去的。雜訊只算一次，重挖的時候只剩加減；都在背景執行緒算
import * as THREE from 'three'
import { noise2, smooth, clamp, hyp } from '../core/math'
import { SLOTS } from '../game/growth'
import { pack, type Geo } from './pack'

const W = 104, H = 62, NX = 208, NY = 124, DEEP = 9
let G: THREE.PlaneGeometry | null = null, A: Float32Array, B: Float32Array, Q: Float32Array[]
function start() {
  G = new THREE.PlaneGeometry(W, H, NX, NY); G.deleteAttribute('uv'); const p = G.attributes.position, n = p.count; A = new Float32Array(n); B = new Float32Array(n); Q = SLOTS.map(() => new Float32Array(n)); G.setAttribute('aD', new THREE.BufferAttribute(new Float32Array(n), 1))
  for (let i = 0; i < n; i++) { const x = p.getX(i), y = p.getY(i); A[i] = noise2(x * 0.5, y * 0.5) * 0.35; B[i] = noise2(x * 0.4, y * 0.4) * 0.5 + noise2(x * 1.4, y * 1.4) * 0.18 - smooth(27, 31, y + noise2(x * 0.1, 2) * 2 - Math.exp(-((x / 13) ** 2)) * 3.5) * 24; for (let k = 0; k < SLOTS.length; k++) Q[k][i] = noise2(x * 0.24 + SLOTS[k].x, y * 0.24) * 0.09 }
}
/** open：每個巢位挖開了幾成 */
export function nestWall(open: number[]): Geo {
  if (!G) start(); const g = G!, Z = g.attributes.position.array as Float32Array, D = g.attributes.aD.array as Float32Array, n = D.length; let x = 0, y = 0, n0 = 0, d = 0
  const seg = (ax: number, ay: number, bx: number, by: number, r: number, k: number) => { const vx = bx - ax, vy = by - ay, t = clamp(((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy || 1), 0, 1), q = hyp(x - ax - vx * t, y - ay - vy * t) + n0; d = Math.max(d, k * 0.62 * smooth(r, r * 0.35, q)) }
  for (let i = 0; i < n; i++) {
    x = Z[i * 3]; y = Z[i * 3 + 1]; n0 = A[i]; d = 0; seg(0, 33, 0.6, 22, 2.6, 1); seg(0.6, 22, 0, 13, 2.2, 1)
    for (let m = 0; m < SLOTS.length; m++) { const R = SLOTS[m], k = open[m]; if (k <= 0) continue; const e = hyp((x - R.x) / (R.rx * (0.3 + 0.7 * k)), (y - R.y) / (R.ry * (0.3 + 0.7 * k))) + Q[m][i]; d = Math.max(d, k * smooth(1.04, 0.72, e)); let ax = R.path[0][0], ay = R.path[0][1]; for (let j = 1; j <= R.path.length; j++) { const P = R.path[j], bx = P ? P[0] : R.x, by = P ? P[1] : R.y; seg(ax, ay, bx, by, 2.1, Math.min(1, k * 1.6)); ax = bx; ay = by } }
    Z[i * 3 + 2] = B[i] - d * DEEP; D[i] = d
  }
  g.computeVertexNormals(); const o = pack(g, false); return { a: Object.fromEntries(Object.entries(o.a).map(([k, [v, s]]) => [k, [v.slice(), s]])), i: o.i!.slice() as Uint32Array, s: null }
}
