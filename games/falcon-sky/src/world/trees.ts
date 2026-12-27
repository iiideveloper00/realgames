import { SIZE, forest, forestAt, heightAt, noiseBytes, plant, ranges, setField, surfaceAt, unpack, type World } from './height'
import { rng, smooth } from '../core/math'

/** 每一棵樹的位置（固定亂數種子）：畫面、碰撞、貼樹冠追獵與沒有畫面的試玩都用同一份 */
export const CS = 128, CN = SIZE / CS
export interface Cell { x: number; z: number; y0: number; y1: number; d: Float32Array; n: number[] }  // d: [x,y,z,s, rot,tint] * 樹，依樹種排好
export let cells: (Cell | null)[] = []
/** 崖面碎岩：每顆 [x, y, z, 大小, 轉角, 坡度] */ export let boulders: Float32Array
/** 背景算好的一整個世界 */
export interface Survey { H: Uint16Array<ArrayBuffer>; forest: Uint8Array<ArrayBuffer>; lo: Float32Array<ArrayBuffer>; hi: Float32Array<ArrayBuffer>; noise: Uint8Array<ArrayBuffer>; trees: Float32Array<ArrayBuffer>; /** 每格 [起點, 雲杉數, 闊葉數, y0, y1] */ at: Float32Array<ArrayBuffer>; rocks: Float32Array<ArrayBuffer> }
export async function survey(buf: ArrayBuffer, w: World): Promise<Survey> { const [h, f0] = await unpack(buf), f = f0 ?? plant(h, w), [lo, hi] = ranges(h); setField(h, f); const [trees, at] = plantTrees(); return { H: h, forest: f, lo, hi, noise: noiseBytes(), trees, at, rocks: scatter(1300, !!w.place) } }
/** 換上這個世界的樹和石頭 */
export function adopt(v: Survey) { boulders = v.rocks; cells = []; for (let k = 0; k < CN * CN; k++) { const o = k * 5, [p, a, b, y0, y1] = v.at.subarray(o, o + 5), n = a + b; cells.push(n ? { x: (k % CN) * CS - SIZE / 2, z: Math.floor(k / CN) * CS - SIZE / 2, y0, y1, d: v.trees.subarray(p * 6, (p + n) * 6), n: [a, b] } : null) } }
function plantTrees(): [Float32Array<ArrayBuffer>, Float32Array<ArrayBuffer>] {
  const r = rng(9), at = new Float32Array(CN * CN * 5), out: number[] = []
  for (let cj = 0; cj < CN; cj++) for (let ci = 0; ci < CN; ci++) {
    const x0 = ci * CS - SIZE / 2, z0 = cj * CS - SIZE / 2, L: number[][] = [[], []]; let y0 = 1e9, y1 = -1e9, any = false
    for (let j = 0; j < 16 && !any; j += 2) for (let i = 0; i < 16; i += 2) if (forest[(cj * 16 + j) * 1024 + ci * 16 + i] > 20) { any = true; break }
    if (!any) continue
    const st = 9.2, n = Math.floor(CS / st)
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = x0 + (i + r()) * CS / n, z = z0 + (j + r()) * CS / n, f = forestAt(x, z)
      if (r() > f * 1.05 - .04) continue
      const y = heightAt(x, z), k = r() < .25 + Math.min(Math.max((y - 90) / 330, 0), .7) ? 0 : 1
      const s = (k ? .75 + r() * .55 : .7 + r() * .75) * (.72 + .28 * f)
      L[k].push(x, y - .4, z, s, r() * 6.283, r()); y0 = Math.min(y0, y); y1 = Math.max(y1, y)
    }
    at.set([out.length / 6, L[0].length / 6, L[1].length / 6, y0, y1 + 26], (cj * CN + ci) * 5); for (const A of L) for (const v of A) out.push(v)
  }
  return [Float32Array.from(out), at]
}
/** 沿著海岸陡坡散布的碎岩 */
function scatter(count: number, south: boolean) {
  const r = rng(91), out: number[] = []
  for (let i = 0; i < 60000 && out.length < count * 6; i++) {
    const z = south ? -2950 + r() * 2450 : -3300 + r() * 6600, x = south ? -2600 + r() * 5200 : -2000 + r() * 1100, h = heightAt(x, z); if (h < -4 || h > 210) continue
    const s = Math.hypot(heightAt(x + 5, z) - heightAt(x - 5, z), heightAt(x, z + 5) - heightAt(x, z - 5)) / 10, foot = h < 6
    if (!(foot && r() < .75) && (s < .7 || s > 1.25)) continue   // 陡壁上不掛石頭
    out.push(x, h, z, foot ? 1.4 + r() ** 3 * 7 : 1.0 + r() ** 2 * 3.2, r() * 6.283, s)
  }
  return Float32Array.from(out)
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
