export const clamp = (x: number, a = 0, b = 1) => x < a ? a : x > b ? b : x
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const ss = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
export const damp = (a: number, b: number, k: number, dt: number) => lerp(b, a, Math.exp(-k * dt))
export function rng(seed: number) {
  let a = seed >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const P = new Uint8Array(512), GX = new Float32Array(256), GY = new Float32Array(256)
{ const r = rng(1234); const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0;[p[i], p[j]] = [p[j], p[i]] } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; for (let i = 0; i < 256; i++) { const a = r() * 6.2832; GX[i] = Math.cos(a); GY[i] = Math.sin(a) } }
/** 梯度噪聲 約 -1..1 */
export function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, X = xi & 255, Y = yi & 255
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10)
  const g = (h: number, a: number, b: number) => GX[h] * a + GY[h] * b
  const a = P[P[X] + Y], b = P[P[X + 1] + Y], c = P[P[X] + Y + 1], d = P[P[X + 1] + Y + 1]
  return 1.5 * lerp(lerp(g(a, fx, fy), g(b, fx - 1, fy), u), lerp(g(c, fx, fy - 1), g(d, fx - 1, fy - 1), u), v)
}
export function fbm(x: number, y: number, o = 4) { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * noise(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= .5 } return s }
export function ridged(x: number, y: number, o = 5) { let s = 0, a = .5, w = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(noise(x, y)); n *= n * w; w = clamp(n * 1.6); s += a * n; x = x * 2.07 + 5.3; y = y * 2.07 + 1.9; a *= .5 } return s }
/** 等幾毫秒 */ export const nap = (ms: number) => new Promise<void>(r => setTimeout(r, ms))
/** 讓出一下主執行緒，手指按下去才有反應；不用 setTimeout，免得每次被拖 4 毫秒 */
let shownAt = 0, asked = false
/** 讓一下路。超過 45 毫秒沒畫面了，就等到真的畫出一格再繼續；載入時才不會連著好幾格不動 */
export const breathe = () => { if (typeof requestAnimationFrame !== 'undefined' && !asked) { asked = true; requestAnimationFrame(() => { asked = false; shownAt = performance.now() }) } return performance.now() - shownAt > 45 && typeof document !== 'undefined' && !document.hidden ? new Promise<void>(r => { setTimeout(r, 50); requestAnimationFrame(() => setTimeout(r)) }) : tick0() }
const tick0 = () => new Promise<void>(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r() }; c.port2.postMessage(0) })
/** 把一長段計算切成小段跑（產生器每 yield 一次就檢查時間） */
export async function coop<T>(g: Generator<unknown, T, unknown>, ms = 12): Promise<T> { let t = performance.now(); for (; ;) { const r = g.next(); if (r.done) return r.value; if (performance.now() - t > ms) { await breathe(); t = performance.now() } } }
export function drain<T>(g: Generator<unknown, T, unknown>): T { for (; ;) { const r = g.next(); if (r.done) return r.value } }
/** 兩邊求斜邊：Math.hypot 又慢又會配置記憶體，每格要跑很多次的地方用這個 */
export const hy = (x: number, y: number) => Math.sqrt(x * x + y * y)

/** 畫面寬高，只在大小改變時更新。每格直接讀 innerWidth 會逼瀏覽器把版面重算一次 */
export let VW = globalThis.innerWidth || 0, VH = globalThis.innerHeight || 0
if (typeof window !== 'undefined') addEventListener('resize', () => { VW = innerWidth; VH = innerHeight })
