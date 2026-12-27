// 回巢流場的計算：從巢口往外算的最短路。搬運隊卡住時照它繞開石頭、沙坑與水。
import { hyp } from '../core/math'
import { obst, groundH, water, wet } from '../world/sdf'
import { PITS, PLAY_R } from '../world/layout'

export const C = 5, N = Math.ceil((PLAY_R * 2) / C) + 1
export const px = (i: number) => i * C - PLAY_R, ix = (x: number) => Math.max(0, Math.min(N - 1, Math.round((x + PLAY_R) / C)))
/** 障礙距離只跟地圖有關，算一次給所有體型用 */
let dist: Float32Array | null = null
export function resetField() { dist = null }
function prep() { const D = (dist = new Float32Array(N * N)); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = px(i), z = px(j); D[j * N + i] = hyp(x, z) > PLAY_R ? -99 : obst(x, groundH(x, z) + 3.6, z) } return D }
export function field(R: number) {
  const O = dist ?? prep(), D = new Float32Array(N * N).fill(1e9), cost = new Float32Array(N * N)
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = px(i), z = px(j), r = hyp(x, z); let c = 1; if (r > PLAY_R) c = -1
    else if (r > 24) { const d = O[j * N + i]; c = d < R * 0.75 ? -1 : d < R + 1 ? 9 : d < R + 5 ? 1.6 : 1 }
    if (water.on && c > 0) { const w = wet(x, z); if (w < 2.5) c = -1; else if (w < R + 2) c = Math.max(c, 2.5) }
    for (const p of PITS) { const q = hyp(x - p.x, z - p.z) - p.r; if (q < 2.5) c = -1; else if (c > 0 && q < 16) c = Math.max(c, q < 6.5 ? 30 : 3) } cost[j * N + i] = c
  }
  // 桶式 Dijkstra：距離量化成半格
  const B: number[][] = [], put = (k: number, d: number) => { (B[Math.floor(d * 2)] ??= []).push(k) }; const s = ix(0) * N + ix(0); D[s] = 0; put(s, 0)
  for (let b = 0; b < B.length; b++) { const q = B[b]; if (!q) continue; for (let h = 0; h < q.length; h++) { const k = q[h], d = D[k]; if (Math.floor(d * 2) !== b) continue; const i = k % N, j = (k / N) | 0; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const a = i + di, c = j + dj; if ((!di && !dj) || a < 0 || c < 0 || a >= N || c >= N) continue; const m = c * N + a, w = cost[m]; if (w < 0) continue; const e = d + (di && dj ? 1.414 : 1) * w; if (e < D[m] - 1e-4) { D[m] = e; put(m, e) } } } }
  return D
}
