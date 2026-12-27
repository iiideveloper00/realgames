// 峽谷裡的安全路線：八公尺一格，避開陡坡和岩壁邊，找出車子開得過去的路。星光導引沿著它往前帶，不會叫人去撞山。
import type { Terrain } from './terrain'
const S = 8, N = 128, at = (i: number) => i * S - 508, cell = (x: number) => Math.max(0, Math.min(N - 1, Math.round((x + 508) / S)))
let cost: Float32Array | null = null
/** 每一格的代價：太陡不能走，靠近岩壁的比較貴。整片地只算一次 */
function map(T: Terrain) {
  if (cost) return cost; const h = new Float32Array(N * N), bad = new Uint8Array(N * N), c = new Float32Array(N * N).fill(1); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) h[j * N + i] = T.surface(at(i), at(j))
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const p = j * N + i, x = Math.max(Math.abs(h[p] - h[j * N + Math.max(0, i - 1)]), Math.abs(h[p] - h[j * N + Math.min(N - 1, i + 1)])), z = Math.max(Math.abs(h[p] - h[Math.max(0, j - 1) * N + i]), Math.abs(h[p] - h[Math.min(N - 1, j + 1) * N + i])); if (Math.hypot(x, z) > S * .3) bad[p] = 1 }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (bad[j * N + i]) for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const x = i + a, z = j + b; if (x < 0 || z < 0 || x >= N || z >= N) continue; const d = Math.max(Math.abs(a), Math.abs(b)), q = z * N + x; c[q] = Math.max(c[q], d === 0 ? 1e6 : d === 1 ? 9 : 3) }
  return cost = c
}
/** 從 a 到 b 的路（每八公尺一點）；找不到就回傳直線 */
export function trail(T: Terrain, ax: number, az: number, bx: number, bz: number): [number, number][] {
  const c = map(T), s = cell(az) * N + cell(ax), t = cell(bz) * N + cell(bx), D = new Float32Array(N * N).fill(1e9), P = new Int32Array(N * N).fill(-1), H: number[] = [], K: number[] = [], ti = t % N, tj = (t / N) | 0
  const push = (k: number, v: number) => { let i = H.length; H.push(v); K.push(k); while (i) { const p = (i - 1) >> 1; if (K[p] <= K[i]) break; [K[p], K[i]] = [K[i], K[p]]; [H[p], H[i]] = [H[i], H[p]]; i = p } }
  const pop = () => { const r = H[0], k = K.pop()!, v = H.pop()!; if (H.length) { H[0] = v; K[0] = k; for (let i = 0; ;) { let m = i; for (const q of [2 * i + 1, 2 * i + 2]) if (q < H.length && K[q] < K[m]) m = q; if (m === i) break; [K[m], K[i]] = [K[i], K[m]]; [H[m], H[i]] = [H[i], H[m]]; i = m } } return r }
  D[s] = 0; push(0, s); const done = new Uint8Array(N * N)
  while (H.length) {
    const u = pop(); if (done[u]) continue; done[u] = 1; if (u === t) break; const i = u % N, j = (u / N) | 0
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const x = i + a, z = j + b; if ((!a && !b) || x < 0 || z < 0 || x >= N || z >= N) continue; const v = z * N + x, e = D[u] + c[v] * Math.hypot(a, b); if (e < D[v]) { D[v] = e; P[v] = u; push(e + Math.hypot(x - ti, z - tj), v) } }
  }
  if (D[t] > 1e5) return [[ax, az], [bx, bz]]; const r: [number, number][] = [[bx, bz]]; for (let u = P[t]; u >= 0 && u !== s; u = P[u]) r.push([at(u % N), at((u / N) | 0)]); r.push([ax, az]); return r.reverse()
}
