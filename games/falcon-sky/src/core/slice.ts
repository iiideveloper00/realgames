/** 會中途讓出來的工作：每次 yield 都可以先停下來，讓畫面先走 */
export type Job<T> = Generator<void, T>
/** 一口氣做完（載入畫面時用） */
export function run<T>(g: Job<T>): T { for (;;) { const r = g.next(); if (r.done) return r.value } }
/** 等下一格畫面；沒有畫面可等（切到背景）就等一下下 */
export const frame = () => new Promise<void>(ok => { let done = false; const go = () => { if (!done) { done = true; clearTimeout(t); ok() } }, t = setTimeout(go, 120); requestAnimationFrame(go) })
/** 最長的一小步花了多久（測試用） */ export const longest = { ms: 0, over8: 0, n: 0 }
/** 每一格只做 ms() 毫秒，做不完留到下一格 */
export async function slice<T>(g: Job<T>, ms: () => number): Promise<T> {
  for (;;) { const t = performance.now(), lim = ms(); do { const a = performance.now(), r = g.next(), d = performance.now() - a; longest.n++; longest.ms = Math.max(longest.ms, d); if (d > 8) longest.over8++; if (r.done) return r.value } while (performance.now() - t < lim); if (lim > 12) await new Promise(ok => setTimeout(ok, 0)); else await frame() }
}
