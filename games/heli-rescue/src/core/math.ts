import { Vector3 } from '@babylonjs/core/Maths/math.vector'
export const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x)
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
/** 與幀率無關的趨近 */
export const damp = (a: number, b: number, rate: number, dt: number) => lerp(a, b, 1 - Math.exp(-rate * dt))
export const wrapPi = (a: number) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a }
export const DEG = Math.PI / 180
export const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
export const hdist = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z)
export function rng(seed: number) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
/** 把一件重活切成小段：每做滿 ms 毫秒就讓瀏覽器畫一格、收一次觸控 */
const gate = new MessageChannel(), queue: (() => void)[] = []; gate.port1.onmessage = () => queue.shift()?.()
/** 讓出一下主執行緒；setTimeout 連續用會被瀏覽器硬加 4 毫秒，切很多段時很可觀 */
export const rest = () => new Promise<void>((f) => { queue.push(f); gate.port2.postMessage(0) })
/** 在背景把圖片解開，主執行緒不用等 */
export const bitmap = async (url: string) => createImageBitmap(await (await fetch(url)).blob())
export async function slice<T>(g: Generator<unknown, T>, ms = 12): Promise<T> { let t = performance.now(); for (;;) { const r = g.next(); if (r.done) return r.value; if (performance.now() - t > ms) { await rest(); t = performance.now() } } }
/** 任務開場佈置到一半的記號：讓瀏覽器先畫一格 */
export const breath = () => true
/** 在任務程式裡分段造東西 */
export function* bits<T>(g: Generator<unknown, T>): Generator<() => boolean, T, unknown> { for (;;) { const r = g.next(); if (r.done) return r.value; yield breath } }
/** 一口氣做完 */
export function whole<T>(g: Generator<unknown, T>): T { for (;;) { const r = g.next(); if (r.done) return r.value } }
const G: number[] = []; { const r = rng(99); for (let i = 0; i < 4096; i++) G.push(r() * 2 - 1) }
const h3 = (x: number, y: number, z: number) => G[(Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177)) >>> 7 & 4095]
/** 值雜訊，-1..1 */
export function noise3(x: number, y: number, z: number) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let u = x - i, v = y - j, w = z - k
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w)
  const L = (a: number, b: number, t: number) => a + (b - a) * t
  return L(L(L(h3(i, j, k), h3(i + 1, j, k), u), L(h3(i, j + 1, k), h3(i + 1, j + 1, k), u), v), L(L(h3(i, j, k + 1), h3(i + 1, j, k + 1), u), L(h3(i, j + 1, k + 1), h3(i + 1, j + 1, k + 1), u), v), w)
}
export function fbm3(x: number, y: number, z: number, n = 4) { let a = 0.5, s = 0; for (let i = 0; i < n; i++) { s += a * noise3(x, y, z); x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 1.3; a *= 0.5 } return s }
