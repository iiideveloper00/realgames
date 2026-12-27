/** 遊戲自己的鐘。過場、字幕、延遲的音效都用這一個：外層選單蓋上來、切到背景、直拿手機時停住，收掉才接著走 */
export const clock = { run: () => true }
interface Job { left: number; f: () => void }
const L = new Set<Job>(); let raf = 0, prev = 0
const again = () => { raf ||= requestAnimationFrame(tick) }
function tick(t: number) {
  raf = 0; const d = Math.min(Math.max(t - prev, 0), 250); prev = t
  if (clock.run()) for (const q of [...L]) if (L.has(q) && (q.left -= d) <= 0) { L.delete(q); q.f() }
  if (L.size) again()
}
/** ms 毫秒以後做 f；回傳的函式可以取消 */
export function after(ms: number, f: () => void) { const q = { left: ms, f }; if (!L.size && !raf) prev = performance.now(); L.add(q); again(); return () => { L.delete(q) } }
export const wait = (ms: number) => new Promise<void>(r => after(ms, r))
