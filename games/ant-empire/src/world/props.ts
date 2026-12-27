// 廚房與陽台共用的小工具：有頂點色的零件、圓角方塊、車製的瓶身，同時登記碰撞形狀
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { addBox } from './sdf'
import { L, nextGroup } from './layout'
import { pack, type Part } from '../gen/pack'

type C3 = [number, number, number]
const bits: { g: THREE.BufferGeometry; m: string }[] = []
/** 主執行緒只需要碰撞的形狀，不必把模型也算一次 */
let skin = true
export const begin = (full: boolean) => { skin = full; bits.length = 0 }
export const Q = (x = 0, y = 0, z = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z))
export const paint = (make: () => THREE.BufferGeometry, m: string, c: C3, p: THREE.Vector3, q = Q()) => {
  if (!skin) return; const g0 = make(), g = g0.index ? g0.toNonIndexed() : g0, n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c[0]; a[i * 3 + 1] = c[1]; a[i * 3 + 2] = c[2] }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); g.setAttribute('aO', g.attributes.position.clone()); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q).setPosition(p)); bits.push({ g, m })
}
export const box = (m: string, c: C3, p: THREE.Vector3, h: THREE.Vector3, r: number, q = Q(), solid = true, seg = 3) => { paint(() => new RoundedBoxGeometry(h.x * 2, h.y * 2, h.z * 2, seg, r), m, c, p, q); if (solid) addBox(p, q, h, r, nextGroup()) }
export const lathe = (pts: [number, number][], seg = 40) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg)
export const ao = (x: number, z: number, r: number, k = 0.55) => L.ao.push({ x, z, r, k })
/** 依材質與區域併成幾大塊 */
export function props(tag: string, zone: (c: THREE.Vector3) => string, rename: Record<string, string> = {}): Part[] {
  const by = new Map<string, { m: string; l: THREE.BufferGeometry[] }>(), out: Part[] = []; for (const b of bits) { b.g.computeBoundingSphere(); const k = b.m + zone(b.g.boundingSphere!.center); (by.get(k) ?? by.set(k, { m: b.m, l: [] }).get(k)!).l.push(b.g) } bits.length = 0
  for (const [k, { m, l }] of by) { for (const g of l) for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color', 'aO'].includes(a)) g.deleteAttribute(a); out.push({ name: tag + k, mat: rename[m] ?? m, geo: pack(mergeGeometries(l)!), cast: true, dm: '' }) } return out
}
/** 一條沿 z 的水帶：邊緣有表面張力鼓起 */
export function waterPart(z0: number, z1: number, cx: (z: number) => number, hw: (z: number) => number, bed: (x: number, z: number) => number, wob: (z: number) => number): Part {
  const p: number[] = [], d: number[] = [], idx: number[] = [], NZ = 150, us = [-1, -0.965, -0.9, -0.8, -0.5, 0, 0.5, 0.8, 0.9, 0.965, 1], W = us.length
  for (let j = 0; j <= NZ; j++) { const z = z0 + (j / NZ) * (z1 - z0), c = cx(z), w = Math.max(2, hw(z) + wob(z)); for (const u of us) { const e = (1 - Math.abs(u)) * w; p.push(c + u * w, Math.max(0, bed(c + u * w, z)) + 0.12 + 1.15 * (1 - Math.exp(-e * 0.7)), z); d.push(e) } }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i; idx.push(a, a + W, a + 1, a + 1, a + W, a + W + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aD', new THREE.Float32BufferAttribute(d, 1)); g.setIndex(idx); return { name: 'water', mat: 'water', geo: pack(g), cast: false, dm: '', water: true }
}
/** 一片花瓣：長 32、寬 22，中間凹、邊緣有皺摺；根部偏白、往外是桃紅 */
export function petalGeo(rows = 22, cols = 14) {
  const p: number[] = [], c: number[] = [], idx: number[] = []
  for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) {
    const t = i / rows, u = (j / cols) * 2 - 1, w = 11.4 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.04 + 0.93 * Math.pow(t, 0.72))), 0.55) * (0.32 + 0.68 * Math.min(1, t * 1.8)), notch = 1 - 0.09 * t * t * Math.exp(-((u / 0.22) ** 2)), z = (t * notch - 0.5) * 32
    const y = 2.1 * u * u * (0.5 + 0.5 * Math.sin(t * 3)) + 1.9 * (t - 0.5) * (t - 0.5) * 2 + 0.5 * Math.sin(u * 9 + t * 4) * t * Math.abs(u) ** 2 + 0.35 * Math.sin(t * 21 + u * 3) * Math.abs(u) ** 3; p.push(u * w, y - 0.6, z)
    const v = 1 - 0.22 * Math.pow(0.5 + 0.5 * Math.cos(u * 26 + Math.sin(t * 5) * 1.2), 6) * (1 - t * 0.5), k = Math.min(1, t * 1.5); c.push((0.95 - 0.1 * k) * v, (0.72 - 0.5 * k) * v, (0.7 - 0.3 * k) * v)
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const a = i * (cols + 1) + j; idx.push(a, a + cols + 1, a + 1, a + 1, a + cols + 1, a + cols + 2) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(idx); g.computeVertexNormals(); return g
}
