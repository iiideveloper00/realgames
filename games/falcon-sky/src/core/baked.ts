import { planes } from './planes'
import { asset } from './asset'
import * as THREE from 'three'
import type { Job } from './slice'

/** 事先烘好的模型（tools/make_mesh.mjs）：鳥、雛鳥、樹、巢石都不在手機上現算，開頁直接搬上顯示晶片。檔案裡沒有的照原來的方法長出來 */
export interface Rec { geo: Record<string, THREE.BufferGeometry>; arr: Record<string, ArrayLike<number> & ArrayBufferView>; num: number[] }
type Raw = [type: number, size: number, norm: number, off: number, len: number]   // 型別、分量數、是否正規化、位移、個數
export type Head = Record<string, { g: Record<string, Record<string, Raw>>; a: Record<string, Raw>; n: number[] }>
const S = new Map<string, Rec>(), T = [Int8Array, Uint8Array, Int16Array, Uint16Array, Float32Array, Uint32Array] as const, HALF = 6
/** 離線烘焙時（vite --mode bake）把每一件都記下來 */
export const REC = (import.meta as any).env?.MODE === 'bake'
export function* baked(key: string, make: () => Job<Rec>): Job<Rec> { const h = S.get(key); if (h) return h; const v = yield* make(); if (REC) S.set(key, v); return v }
export const recorded = () => S
const view = (b: ArrayBuffer, r: Raw) => new (r[0] === HALF ? Uint16Array : T[r[0]] as any)(b, r[3], r[4])
export async function loadBaked(url: string) {
  const b = await asset(url, true).catch(() => null)
  if (!b) return // 缺少烘焙檔時由各模型分格建立。
  const n = new DataView(b).getUint32(0, true), raw = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)))
  const H: Head = raw.head ?? raw, body = b.slice(4 + ((n + 3) & ~3))
  if (raw.planar) planes(new Uint8Array(body), false)
  if (raw.delta) {
    const seen = new Set<number>()
    for (const h of Object.values(H)) for (const g of Object.values(h.g)) {
      const r = g.index
      if (!r || r[0] !== 3 || seen.has(r[3])) continue
      seen.add(r[3])
      const a = view(body, r)
      for (let i = 1; i < a.length; i++) a[i] += a[i - 1]
    }
  }
  for (const k in H) {
    const h = H[k], rec: Rec = { geo: {}, arr: {}, num: h.n }
    for (const g in h.g) { const G = new THREE.BufferGeometry(); for (const a in h.g[g]) { const r = h.g[g][a], at = new THREE.BufferAttribute(view(body, r), r[1], !!r[2]); if (r[0] === HALF) (at as any).isFloat16BufferAttribute = true; if (a === 'index') G.setIndex(at); else G.setAttribute(a, at) } rec.geo[g] = G }
    for (const a in h.a) rec.arr[a] = view(body, h.a[a]); S.set(k, rec)
  }
}
/** 拆成一般浮點數的副本：檔案裡存的是半精度和小整數，要搬動、合併之前先還原 */
export function loose(g: THREE.BufferGeometry) {
  const o = new THREE.BufferGeometry(); if (g.index) o.setIndex(new THREE.BufferAttribute(Uint32Array.from(g.index.array), 1))
  for (const k in g.attributes) { const a = g.attributes[k] as THREE.BufferAttribute, n = a.count * a.itemSize, f = new Float32Array(n), half = (a as any).isFloat16BufferAttribute; for (let i = 0; i < n; i++) f[i] = half ? THREE.DataUtils.fromHalfFloat(a.array[i]) : a.getComponent(i / a.itemSize | 0, i % a.itemSize); o.setAttribute(k, new THREE.BufferAttribute(f, a.itemSize)) }
  return o
}
