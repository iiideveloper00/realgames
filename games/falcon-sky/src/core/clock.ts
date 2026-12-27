/** 遊戲自己的鐘。過場、字幕、延遲的音效都用這一個：外層選單蓋上來、切到背景、直拿手機時停住，收掉才接著走 */
export const clock = { run: () => true, playing: () => true, reset: () => { prev = NaN; wake() }, clearPlay: () => { for (const q of L) if (q.gameplay) L.delete(q) } }
interface Job { gameplay: boolean; left: number; f: () => void }
const pending: Job[] = [], L = new Set<Job>(); let raf = 0, prev = 0
const again = () => { raf ||= requestAnimationFrame(tick) }
function wake() {
  if (raf || !clock.run()) return
  for (const q of L) if (!q.gameplay || clock.playing()) { again(); break }
}
function tick(t: number) {
  raf = 0; const d = Number.isFinite(prev) ? Math.min(Math.max(t - prev, 0), 250) : 0; prev = t
  if (clock.run()) {
    for (const q of L) if ((!q.gameplay || clock.playing()) && (q.left -= d) <= 0) pending.push(q)
    for (const q of pending) if (L.delete(q)) q.f()
    pending.length = 0
  }
  wake()
}
/** ms 毫秒以後做 f；回傳的函式可以取消 */
export function after(ms: number, f: () => void, gameplay = false) { const q = { left: ms, f, gameplay }; if (!raf) prev = performance.now(); L.add(q); wake(); return () => { L.delete(q) } }
export const wait = (ms: number) => new Promise<void>(r => after(ms, r))
