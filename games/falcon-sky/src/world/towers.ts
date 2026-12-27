import { clamp, hyp, rng, smooth } from '../core/math'

/** 南方海港城市的樓房：固定亂數排好，畫面、碰撞、追逐路線、沒有畫面的試玩都用同一份 */
export const CITY = { x0: -1290, x1: 1370, z0: 1620, z1: 3600, y: 8, bx: 110, bz: 90, ox: 40, oz: 1700, /** 街道一半寬 */ st: 9 }
/** 一個方塊：中心 x,z、底 y、寬 w（東西）、高 h、深 d（南北）、款式、亂數 */
export interface Box { x: number; z: number; y: number; w: number; h: number; d: number; k: number; r: number }
/** 光塔：市中心最高的那棟；窗台：你落腳的那棟 */
export const BEAM = { x: -15, z: 2465, top: 268 }, LEDGE = { x: 205, y: 121.2, z: 2083.2 }, CROWN = { x: -15, y: 229.4, z: 2449.4 }
export const inCity = (x: number, z: number, m = 0) => x > CITY.x0 - m && x < CITY.x1 + m && z > CITY.z0 - m && z < CITY.z1 + m
const NX = Math.round((CITY.x1 - CITY.x0) / CITY.bx) + 1, NZ = Math.round((CITY.z1 - CITY.z0) / CITY.bz) + 1
const col = (x: number) => Math.floor((x - CITY.ox) / CITY.bx) + 13, row = (z: number) => Math.floor((z - CITY.oz) / CITY.bz) + 1
let grid: Box[][] = [], all: Box[] = []
export const boxes = () => { if (!all.length) build(); return all }
function build() {
  const r = rng(616); grid = Array.from({ length: (NX + 2) * (NZ + 2) }, () => [])
  const put = (b: Box) => { all.push(b); grid[row(b.z) * (NX + 2) + col(b.x)]?.push(b) }
  for (let m = -1; m < NZ; m++) for (let k = -13; k < NX - 12; k++) {
    const x = CITY.ox + (k + .5) * CITY.bx, z = CITY.oz + (m + .5) * CITY.bz; if (!inCity(x, z, -46)) continue
    if (Math.abs(x + 420) < 150 && Math.abs(z - 2320) < 110) continue   // 公園
    const d0 = hyp(x + 15, (z - 2465) / 1.1), base = 13 + 128 * Math.exp(-((d0 / 330) ** 2)) + 42 * Math.exp(-((d0 / 800) ** 2)) + 58 * Math.exp(-((hyp(x + 930, z - 2650) / 230) ** 2)), y = CITY.y
    if (k === -1 && m === 8) {   // 光塔：一節一節往上收
      let h = y; for (const [w, d, t] of [[62, 50, 40], [48, 40, 92], [42, 34, 92], [30, 26, 32], [14, 14, 8]]) { put({ x: BEAM.x, z: BEAM.z, y: h, w, h: t, d, k: 0, r: .37 }); h += t } put({ x: CROWN.x, z: CROWN.z + .4, y: CROWN.y - 1.8, w: 13, h: 1.28, d: 2.6, k: 6, r: .5 }); continue
    }
    if (k === 1 && m === 4) { put({ x, z, y, w: 84, h: 15, d: 64, k: 1, r: .2 }); put({ x, z, y: y + 15, w: 48, h: 138, d: 40, k: 1, r: .62 }); put({ x, z, y: y + 153, w: 22, h: 7, d: 16, k: 5, r: .3 }); put({ x: LEDGE.x, z: LEDGE.z + .4, y: LEDGE.y - 1.8, w: 14, h: 1.28, d: 2.6, k: 6, r: .5 }); continue }
    const tall = base * (.62 + .78 * r())
    if (tall > 66) {
      const w = 36 + r() * 22, d = 30 + r() * 20, st = r() < .55 ? 0 : 1 + Math.floor(r() * 2), s = r(), pod = 10 + r() * 10; put({ x, z, y, w: 78 + r() * 10, h: pod, d: 58 + r() * 10, k: 1 + Math.floor(r() * 2), r: r() })
      const cut = tall > 95 && r() < .7 ? .62 + r() * .2 : 1; put({ x, z, y: y + pod, w, h: (tall - pod) * cut, d, k: st, r: s }); if (cut < 1) put({ x, z, y: y + pod + (tall - pod) * cut, w: w * .72, h: (tall - pod) * (1 - cut), d: d * .72, k: st, r: s })
      put({ x: x + (r() - .5) * 8, z: z + (r() - .5) * 6, y: y + tall, w: 9 + r() * 6, h: 3 + r() * 3, d: 7 + r() * 5, k: 5, r: r() })
    } else {
      const nx = r() < .7 ? 2 : 3, nz = r() < .75 ? 2 : 1, W = 92 / nx, D = 72 / nz
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        if (r() < .06) continue; const h = Math.max(9, tall * (.6 + r() * .75)), w = W - 3 - r() * 7, d = D - 3 - r() * 8, X = x - 46 + (i + .5) * W, Z = z - 36 + (j + .5) * D; put({ x: X, z: Z, y, w, h, d, k: r() < .16 ? 0 : 1 + Math.floor(r() * 4), r: r() })
        if (r() < .8) put({ x: X + (r() - .5) * w * .5, z: Z + (r() - .5) * d * .5, y: y + h, w: 4 + r() * 5, h: 2.4 + r() * 2.4, d: 3.5 + r() * 4, k: 5, r: r() })
      }
    }
  }
}
const cellOf = (x: number, z: number) => { if (!all.length) build(); return grid[row(z) * (NX + 2) + col(x)] }
/** 這個位置的屋頂多高（沒有樓就是街道） */
export function roofOf(x: number, z: number, m = 0) { let y = CITY.y; if (!inCity(x, z)) return y; for (const b of cellOf(x, z) ?? []) if (Math.abs(x - b.x) < b.w / 2 + m && Math.abs(z - b.z) < b.d / 2 + m) y = Math.max(y, b.y + b.h); return y }
const hit = { deep: 0, nx: 0, nz: 0, top: 0, roof: false }
/** 撞牆：deep 陷進去多少、往哪邊推、是不是踩在屋頂上 */
export function wallAt(x: number, y: number, z: number, rad: number) {
  hit.deep = 0; hit.roof = false; if (!inCity(x, z, 5)) return hit
  for (const b of cellOf(x, z) ?? []) {
    const top = b.y + b.h, dx = x - b.x, dz = z - b.z, px = b.w / 2 + rad - Math.abs(dx), pz = b.d / 2 + rad - Math.abs(dz); if (px <= 0 || pz <= 0 || y > top + .35 || y < b.y - 3) continue
    if (y > top - 2.4) { hit.deep = top + .35 - y; hit.roof = true; hit.top = top; hit.nx = hit.nz = 0; return hit }
    const d = Math.min(px, pz); if (d > hit.deep) { hit.deep = d; hit.top = top; if (px < pz) { hit.nx = Math.sign(dx) || 1; hit.nz = 0 } else { hit.nx = 0; hit.nz = Math.sign(dz) || 1 } }
  }
  return hit
}
/** 樓間的風：迎風面往上托，街道順著吹 */
export function cityWind(x: number, y: number, z: number) {
  if (!inCity(x, z, 40) || y > 190) return 0; const top = Math.max(roofOf(x + 13, z), roofOf(x + 26, z)); return top > y - 12 && roofOf(x, z) < y ? 5.2 * smooth(top + 14, top - 6, y) * clamp((top - 30) / 40) : 0
}
