// 模型在執行緒之間搬運用的格式：只有數字陣列，整塊移交、不複製
import * as THREE from 'three'

export interface Geo { a: Record<string, [Float32Array, number]>; i: Uint16Array | Uint32Array | null; s: number[] | null }
/** 場景裡的一個物件：材質用名字，回到主執行緒才對到真的材質 */
export interface Part { name: string; mat: string; geo: Geo; /** 遠一點換這個 */ far?: Geo; cast: boolean; /** 影子用的材質 */ dm: '' | 'sway' | 'leaf'; /** 重複擺放：每 16 個數字一個位置 */ inst?: Float32Array; line?: boolean; water?: boolean; /** 合併過的：每一段的位置與範圍、有幾級遠近 */ seg?: Float32Array; lv?: number }

export function pack(g: THREE.BufferGeometry, sphere = true): Geo {
  if (sphere && !g.boundingSphere) g.computeBoundingSphere(); const a: Geo['a'] = {}, s = g.boundingSphere
  for (const [k, v] of Object.entries(g.attributes)) a[k] = [v.array as Float32Array, v.itemSize]
  return { a, i: (g.index?.array as Uint16Array | Uint32Array) ?? null, s: s ? [s.center.x, s.center.y, s.center.z, s.radius] : null }
}
export function unpack(d: Geo, g: THREE.BufferGeometry = new THREE.BufferGeometry()) {
  for (const [k, [v, n]] of Object.entries(d.a)) g.setAttribute(k, new THREE.BufferAttribute(v, n)); if (d.i) g.setIndex(new THREE.BufferAttribute(d.i, 1))
  if (d.s) g.boundingSphere = new THREE.Sphere(new THREE.Vector3(d.s[0], d.s[1], d.s[2]), d.s[3]); return g
}
/** 找出裡面所有的陣列，移交給另一條執行緒（同一塊只列一次） */
export function moved(x: unknown, out = new Set<ArrayBuffer>()) {
  if (ArrayBuffer.isView(x)) out.add(x.buffer as ArrayBuffer); else if (Array.isArray(x)) for (const v of x) { if (typeof v !== 'object') break; moved(v, out) } else if (x && typeof x === 'object') for (const v of Object.values(x)) moved(v, out)
  return out
}
