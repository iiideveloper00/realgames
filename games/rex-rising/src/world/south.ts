import { smooth, clamp, lerp } from '../core/g'
/** 南方（第三章「大遷徙」）：大河橫過谷地，對岸是南原，南緣是一排岩壁。z 156 以北完全不動 */
export const RX = 40, PLAIN = [6, 262] as const, DEN2 = [-66, 262] as const
/** 河道中線 */
export const bigZ = (x: number) => 206 + Math.sin(x * 0.021) * 7 + Math.sin(x * 0.053 + 1) * 2.2
/** 兩道深槽夾一條礫石沙洲：1＝槽底、0＝淺灘 */
const deep = (d: number) => Math.max(1 - smooth(4.5, 11, Math.abs(d + 13.5)), 1 - smooth(5.5, 12, Math.abs(d - 14.5)))
/** 把舊的高度 h 換成南方的高度；n 是呼叫端給的細起伏（−1..1） */
export function southH(x: number, z: number, h: number, n: number) {
  if (z < 156) return h; const d = z - bigZ(x), ax = Math.abs(x), bed = 0.34 + n * 0.22 - deep(d) * 4.3, floor = 2.3 + n * 0.75 + smooth(296, 324, z + n * 5) * 34, k = smooth(158, 180, z) * (1 - smooth(92, 140, ax + n * 9))
  let r = lerp(h, lerp(bed, floor, smooth(25, 39, Math.abs(d) + n * 3)), k); /* 谷地外：上游切過山、下游流進海 */ if (ax > 88) r = lerp(r, Math.min(r, bed), (1 - smooth(21, 40, Math.abs(d) + n * 3)) * smooth(88, 116, ax)); return r
}
/** 1＝在南方的河谷裡（植物、岩石重新安排的範圍） */
export const inSouth = (x: number, z: number) => z > 162 && Math.abs(x) < 122
/** 水流：只有深水才推人，往下游（+x）。回傳公尺/秒 */
export const flow = (x: number, z: number, h: number) => z < 160 || h > -0.8 ? 0 : 1.3 * clamp((-0.8 - h) / 2)
