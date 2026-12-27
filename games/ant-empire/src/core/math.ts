import * as THREE from 'three'
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
/** 兩三個數的長度。Math.hypot 每次呼叫都會配置一塊暫存，遊玩迴圈裡一律用這個 */
export const hyp = (a: number, b: number, c = 0) => Math.sqrt(a * a + b * b + c * c)
export const damp = (k: number, dt: number) => 1 - Math.exp(-k * dt)
export function rng(seed: number) {
  let s = seed >>> 0
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const hash = (x: number, y: number) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296 }
export function noise2(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10)
  return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), u), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v) * 2 - 1
}
export const fbm = (x: number, y: number, o = 4) => { let a = 0.5, s = 0; for (let i = 0; i < o; i++) { s += a * noise2(x, y); x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; a *= 0.5 } return s }
/** 在切平面上取與 f 最接近的單位向量 */
export function tangent(f: THREE.Vector3, n: THREE.Vector3) {
  f.addScaledVector(n, -f.dot(n))
  if (f.lengthSq() < 1e-8) { f.set(n.y, -n.x, 0.001); f.addScaledVector(n, -f.dot(n)) }
  return f.normalize()
}
