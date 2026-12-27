// 回巢流場：搬運隊卡住時照它繞開石頭與沙坑。計算在背景執行緒，這裡只查表；新的還沒好就先用舊的
import { hyp } from '../core/math'
import { gen } from '../gen/gen'
import { C, N, px, ix } from '../gen/field'
import { water } from '../world/sdf'
import { PITS } from '../world/layout'

interface Field { D: Float32Array | null; /** 算好的是第幾版、要過的是第幾版 */ v: number; ask: number }
const cache = new Map<number, Field>(); let ver = 1, age = 1
/** 先請背景算這種體型的路；已經有新的就不重算 */
export function askFlow(R: number) { let f = cache.get(R); if (!f) cache.set(R, (f = { D: null, v: 0, ask: 0 })); if (f.ask !== ver) { const me = f, v = (f.ask = ver), a = age; gen.flow(R, water.bridges.map((b) => ({ ...b })), (D) => { if (a === age && v >= me.v) { me.D = D; me.v = v } }) } return f }
/** 算好了沒：沒好的時候 flow 只會指向巢口的直線 */
export const flowReady = (R: number) => !!askFlow(R).D
/** 站在 (x,z)、半徑 R 的東西該往哪走；回傳離巢的路程（格），找不到是 -1 */
export function flow(x: number, z: number, R: number, out: { x: number; z: number }) {
  const D = askFlow(R).D; if (!D) { const l = hyp(x, z) || 1; out.x = -x / l; out.z = -z / l; return l / C }
  const i = ix(x), j = ix(z); let b = 1e9, bi = i, bj = j
  // 在通路上只看相鄰格；身在障礙邊緣時放寬範圍找出口
  const W = D[j * N + i] < 1e8 ? 1 : 3
  for (let dj = -W; dj <= W; dj++) for (let di = -W; di <= W; di++) { const a = i + di, c = j + dj; if (a < 0 || c < 0 || a >= N || c >= N) continue; if (W > 1 && PITS.some((p) => { const u = x - p.x, v = z - p.z; return hyp(u, v) < p.r + 9 && (px(a) - x) * u + (px(c) - z) * v < 0 })) continue; /* 夾在坑邊時不選坑對面的格子 */ const d = D[c * N + a] + hyp(px(a) - x, px(c) - z) / C; if (d < b) { b = d; bi = a; bj = c } }
  if (b > 1e8) return -1; out.x = px(bi) - x; out.z = px(bj) - z; const l = hyp(out.x, out.z) || 1; out.x /= l; out.z /= l; return b
}
/** 搭橋、收橋之後路變了；換地圖時全部丟掉，first 是新地圖順便算好的那一份 */
export function clearFlow(map = false, first: Float32Array | null = null) { ver++; if (!map) return; age++; cache.clear(); if (first) cache.set(6, { D: first, v: ver, ask: ver }) }
