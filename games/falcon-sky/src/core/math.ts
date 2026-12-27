export const clamp = (x: number, a = 0, b = 1) => x < a ? a : x > b ? b : x
/** 和 Math.hypot 一樣，但不會每次呼叫都配置記憶體 */
export const hyp = (x: number, y: number, z = 0) => Math.sqrt(x * x + y * y + z * z)
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
/** 與影格率無關的趨近 */
export const damp = (a: number, b: number, rate: number, dt: number) => b + (a - b) * Math.exp(-rate * dt)
export const wrapPi = (a: number) => { a = (a + Math.PI) % (Math.PI * 2); return (a < 0 ? a + Math.PI * 2 : a) - Math.PI }

export function rng(seed: number) {
  let s = seed >>> 0
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const P = new Uint8Array(512)
{ const r = rng(5); const a = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } for (let i = 0; i < 512; i++) P[i] = a[i & 255] }
/** 2D 值雜訊 -1..1 */
export function noise2(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy)
  const h = (a: number, b: number) => P[P[(i + a) & 255] + ((j + b) & 255)] / 127.5 - 1
  return (h(0, 0) * (1 - u) + h(1, 0) * u) * (1 - v) + (h(0, 1) * (1 - u) + h(1, 1) * u) * v
}
export function fbm2(x: number, y: number, o = 4) { let a = .5, r = 0; for (let i = 0; i < o; i++) { r += a * noise2(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= .5 } return r }
