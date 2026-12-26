import { SIZE, forest, forestAt, heightAt, surfaceAt } from './terrain'
import { rng, smooth } from '../core/math'

/** 每一棵樹的位置（固定亂數種子）：畫面、碰撞、貼樹冠追獵與沒有畫面的試玩都用同一份 */
export const CS = 128, CN = SIZE / CS
export interface Cell { x: number; z: number; y0: number; y1: number; d: Float32Array; n: number[] }  // d: [x,y,z,s, rot,tint] * 樹，依樹種排好
export const cells: (Cell | null)[] = []
export function plantTrees() {
  if (cells.length) return
  const r = rng(9)
  for (let cj = 0; cj < CN; cj++) for (let ci = 0; ci < CN; ci++) {
    const x0 = ci * CS - SIZE / 2, z0 = cj * CS - SIZE / 2, L: number[][] = [[], []]; let y0 = 1e9, y1 = -1e9, any = false
    for (let j = 0; j < 16 && !any; j += 2) for (let i = 0; i < 16; i += 2) if (forest[(cj * 16 + j) * 1024 + ci * 16 + i] > 20) { any = true; break }
    if (!any) { cells.push(null); continue }
    const st = 9.2, n = Math.floor(CS / st)
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = x0 + (i + r()) * CS / n, z = z0 + (j + r()) * CS / n, f = forestAt(x, z)
      if (r() > f * 1.05 - .04) continue
      const y = heightAt(x, z), k = r() < .25 + Math.min(Math.max((y - 90) / 330, 0), .7) ? 0 : 1
      const s = (k ? .75 + r() * .55 : .7 + r() * .75) * (.72 + .28 * f)
      L[k].push(x, y - .4, z, s, r() * 6.283, r()); y0 = Math.min(y0, y); y1 = Math.max(y1, y)
    }
    cells.push(L[0].length + L[1].length ? { x: x0, z: z0, y0, y1: y1 + 26, d: Float32Array.from([...L[0], ...L[1]]), n: [L[0].length / 6, L[1].length / 6] } : null)
  }
}
const cellAt = (x: number, z: number) => cells[Math.floor((z + SIZE / 2) / CS) * CN + Math.floor((x + SIZE / 2) / CS)]
const hit = { deep: 0, gap: 99 }
/** 樹冠碰撞：deep 樹冠深度（0 = 沒碰到）、gap 離最近樹冠邊緣幾公尺 */
export function canopy(x: number, y: number, z: number) {
  hit.deep = 0; hit.gap = 99; const c = cellAt(x, z); if (!c || y > c.y1 + 4) return hit
  for (let k = 0, i = 0; k < c.d.length; k += 6, i++) {
    const dx = x - c.d[k], dz = z - c.d[k + 2]; if (dx * dx + dz * dz > 120) continue
    const s = c.d[k + 3], sp = i < c.n[0], h = (sp ? 19 : 14) * s, t = (y - c.d[k + 1]) / h; if (t < .12 || t > 1.12) continue   // 最頂端的細梢擦過去不算撞
    const R = (sp ? 3.6 * (1 - t) + .4 : 5 * Math.sqrt(Math.max(0, 1 - ((t - .6) / .42) ** 2))) * s, d = Math.hypot(dx, dz)
    if (t <= .88 && d < R) { hit.deep = Math.max(hit.deep, 1 - d / R + .01); hit.gap = 0 } else hit.gap = Math.min(hit.gap, Math.hypot(Math.max(d - R, 0), Math.max(t - 1, 0) * h))
  }
  return hit
}
/** 樹冠層的平均高度：高出這一層的樹尖就是要閃的障礙 */
export const roofAt = (x: number, z: number) => surfaceAt(x, z) + 14.5 * smooth(.12, .55, forestAt(x, z))
