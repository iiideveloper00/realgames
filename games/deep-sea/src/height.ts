// 海床高度。公式很貴（一次要算十幾層雜訊），所以先用 tools/bake.mjs 算好整張網格放在 public/bake/h.bin，遊戲裡只查表；網格和畫出來的地形三角形完全一致，東西才會剛好貼在地上
import { ARCH, BASE, FALL, ICE, RELIC, STERN, VENT, WRECK, lerp, smooth } from './config'
import { V, fbm2, noise2 } from './util'
// ───────── 地形高度：礁坡 → 陡降 → 陸棚階地（沉船）→ 海溝 → 熱泉盆地 ─────────
const P: [number, number][] = [[-140, -9], [-60, -13], [0, -19], [45, -23], [92, -34], [122, -62], [165, -150], [195, -173], [225, -176], [285, -178], [312, -200], [345, -290], [400, -440], [440, -535], [470, -558], [560, -562], [610, -540], [680, -430]]
function prof(s: number) { if (s <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (s < P[i][0]) { const t = (s - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return lerp(P[i - 1][1], P[i][1], t * t * (3 - 2 * t) * 0.45 + t * 0.55) } return P[P.length - 1][1] }
/** 冰下海床：緩坡、落石堆，和一道延伸到冰脊的隆起 */
function iceFloor(x: number, z: number) { const u = x - ICE.x; return -46 - smooth(-20, -220, z) * 14 + fbm2(x * .022, z * .022 + 5, 4) * 13 + noise2(x * .3, z * .3) * .4 + smooth(70, 130, Math.abs(u)) * 34 + smooth(30, 78, z) * 32 + smooth(-190, -238, z) * 34 }
/** 公式本尊：只有烘焙工具和網格外面會用到 */
export function heightExact(x: number, z: number) {
  if (x > 500) return Math.min(iceFloor(x, z), -8)
  const s = -z + fbm2(x * 0.013, z * 0.006 + 3, 3) * 46 * smooth(60, 130, -z)
  let h = prof(s); const e = 1.5
  const slope = Math.abs(prof(s + e) - prof(s - e)) / (2 * e)
  const deep = smooth(60, 160, -h), reef = 1 - deep
  h += fbm2(x * 0.03, z * 0.03, 4) * (5 + slope * 9 + deep * 3)
  // 礁頭：淺水區的塊狀隆起；溝裡是白沙
  if (reef > 0) { const r = fbm2(x * 0.055 + 40, z * 0.055, 3); h += reef * smooth(0.04, 0.3, r) * 6.5; h += reef * Math.abs(noise2(x * 0.16, z * 0.16)) * smooth(0.02, 0.2, r) * 1.9 }
  // 岩壁的橫向岩階
  if (slope > 0.8) h += Math.sin(h * 0.42 + noise2(x * 0.05, z * 0.05) * 4) * 1.5 * smooth(0.8, 2, slope)
  h += noise2(x * 0.35, z * 0.35) * 0.35
  // 峽谷側壁與邊界
  h += smooth(120, 200, Math.abs(x)) * (12 + 150 * smooth(330, 440, s))
  const wd = Math.hypot((x - WRECK.x) / 1.5, z - WRECK.z); const hold = smooth(5, 13, Math.hypot(x - 15.5, z + 231)); h = lerp(WRECK.floor + fbm2(x * 0.06, z * 0.06, 3) * 1.6 * hold - .25 * (1 - hold), h, smooth(22, 48, wd))
  const vd = Math.hypot(x - VENT.x, z - VENT.z); h = lerp(VENT.floor + fbm2(x * 0.05, z * 0.05, 4) * 6, h, smooth(26, 60, vd))
  const bd = Math.hypot(x - BASE.x, z - BASE.z); if (bd < 26) h = lerp(BASE.floor + noise2(x * .2, z * .2) * .25, h, smooth(12, 26, bd))
  { const ax = Math.abs(x - ARCH.x), az = Math.abs(z - ARCH.z); if (ax < 13 && az < 44) h -= 7 * (1 - smooth(5, 13, ax)) * (1 - smooth(18, 44, az)) }
  const rd = Math.hypot(x - RELIC.x, (z - RELIC.z) * 1.15); if (rd < 40) h = lerp(RELIC.floor + fbm2(x * .07, z * .07, 3) * 1.3, h, smooth(17, 40, rd))
  const sd = Math.hypot(x - STERN.x, z - STERN.z); if (sd < 26) h = lerp(STERN.floor + noise2(x * .16, z * .16) * .5, h, smooth(9, 26, sd))
  const fd = Math.hypot(x - FALL.x, z - FALL.z); if (fd < 46) h = lerp(FALL.floor + fbm2(x * .06 + 9, z * .06, 3) * 1.8, h, smooth(20, 46, fd))
  return Math.min(h, -5)
}
/** 地形一塊 40、切 28 格；兩張網格：主海域與冰下 */
export const S = 40, N = 28, D = S / N
export interface Grid { x0: number; z0: number; nx: number; nz: number; h: Float32Array }
const mk = (cx0: number, cx1: number, cz0: number, cz1: number): Grid => ({ x0: cx0 * S, z0: cz0 * S, nx: (cx1 - cx0) * N + 1, nz: (cz1 - cz0) * N + 1, h: new Float32Array(0) })
export const GRID: [Grid, Grid] = [mk(-6, 6, -17, 4), mk(20, 25, -6, 2)]
const Q = 100 /* 一公分 */
export function bakeGrid() { const n = GRID.reduce((s, g) => s + g.nx * g.nz, 0), o = new Uint16Array(n); let k = 0; for (const g of GRID) for (let j = 0; j < g.nz; j++) for (let i = 0; i < g.nx; i++) o[k++] = Math.round(-heightExact(g.x0 + i * D, g.z0 + j * D) * Q); return o }
export function unpackGrid(b:ArrayBuffer){
  const bytes=new Uint8Array(b), grid=new Uint16Array(GRID.reduce((sum,g)=>sum+g.nx*g.nz,0))
  // 舊快取存高度差。H2 存坡度差，還原後仍是原來的整數公分。
  const packed=bytes[0]===72 && bytes[1]===51
  const slopeFormat=packed || bytes[0]===72 && bytes[1]===50
  let i=slopeFormat?2:0,h=0,slope=0,zeros=0
  for(let j=0;j<grid.length;j++){
    let d=zeros ? 0 : bytes[i++]
    if(zeros)zeros--
    const absolute=d===255
    if(packed && !absolute){
      if(d===254){zeros=bytes[i++]-1;d=0}
      else if(d>=240)d=(d-240)*256+bytes[i++]
      d=d&1?-(d+1)/2:d/2
    }
    const next=absolute ? bytes[i++] + 256*bytes[i++] : h+slope+d-(packed?0:127)
    if(slopeFormat)slope=next-h
    grid[j]=h=next
  }
  if(i!==bytes.length)throw Error('Invalid height grid')
  return grid.buffer
}
export function loadGrid(b: ArrayBuffer) { const a = new Uint16Array(b); let k = 0; for (const g of GRID) { const n = g.nx * g.nz, h = new Float32Array(n); for (let i = 0; i < n; i++) h[i] = a[k++] / -Q; g.h = h } }
/** 海床高度：照著畫出來的三角形內插 */
export function height(x: number, z: number) {
  const g = x > 500 ? GRID[1] : GRID[0], u = (x - g.x0) / D, v = (z - g.z0) / D, nx = g.nx; if (!(u >= 0 && v >= 0 && u < nx - 1 && v < g.nz - 1) || !g.h.length) return heightExact(x, z)
  const i = u | 0, j = v | 0, a = u - i, b = v - j, h = g.h, k = j * nx + i, h10 = h[k + 1], h01 = h[k + nx]; if (a + b <= 1) { const h00 = h[k]; return h00 + a * (h10 - h00) + b * (h01 - h00) } const h11 = h[k + nx + 1]; return h11 + (1 - a) * (h01 - h11) + (1 - b) * (h10 - h11)
}
export function normalAt(x: number, z: number, out = V()) { const e = 0.8; return out.set(height(x - e, z) - height(x + e, z), 2 * e, height(x, z - e) - height(x, z + e)).normalize() }
