// 同一種材質的分塊合成一份（背景執行緒做）：主執行緒只要設定一次，再一口氣送出看得到的幾段
import type { Geo, Part } from './pack'

/** 一段：球心 x y z、半徑，接著每一級的〔起點、數量〕（以索引計） */
export interface Strip { geo: Geo; seg: Float32Array; /** 有幾級遠近 */ lv: number }
export function strip(list: Geo[][]): Strip {
  const lv = Math.max(...list.map((l) => l.length)), all = [...new Set(list.flat())], at = new Map<Geo, [number, number]>(), first = all[0], a: Geo['a'] = {}; let nv = 0, ni = 0
  const V = (g: Geo) => g.a.position[0].length / 3, N = (g: Geo) => g.i?.length ?? V(g); for (const g of all) { nv += V(g); ni += N(g) }
  for (const k of Object.keys(first.a)) a[k] = [new Float32Array(nv * first.a[k][1]), first.a[k][1]]
  const I = new Uint32Array(ni); let v = 0, i = 0
  for (const g of all) { for (const k of Object.keys(a)) a[k][0].set(g.a[k][0], v * a[k][1]); const n = N(g); at.set(g, [i, n]); if (g.i) for (let j = 0; j < n; j++) I[i + j] = g.i[j] + v; else for (let j = 0; j < n; j++) I[i + j] = v + j; v += V(g); i += n }
  const w = 4 + lv * 2, seg = new Float32Array(list.length * w)
  list.forEach((l, j) => { const s = l[0].s!; for (let k = 0; k < 4; k++) seg[j * w + k] = s[k]; for (let k = 0; k < lv; k++) { const [b, n] = at.get(l[Math.min(k, l.length - 1)])!; seg[j * w + 4 + k * 2] = b; seg[j * w + 5 + k * 2] = n } })
  return { geo: { a, i: I, s: null }, seg, lv }
}
/** 屬性、材質、影子都一樣的零件併成一條；重複擺放、線、水面照舊 */
export function strips(parts: Part[]): Part[] {
  const out: Part[] = [], m = new Map<string, Part[]>(); for (const p of parts) { if (p.inst || p.line || p.water) { out.push(p); continue } const k = [p.mat, p.cast, p.dm, Object.keys(p.geo.a).sort().join()].join('|'), l = m.get(k); if (l) l.push(p); else m.set(k, [p]) }
  for (const l of m.values()) { const s = strip(l.map((p) => (p.far ? [p.geo, p.far] : [p.geo]))); out.push({ name: l[0].name, mat: l[0].mat, cast: l[0].cast, dm: l[0].dm, geo: s.geo, seg: s.seg, lv: s.lv }) } return out
}
