// 看自動玩家邊玩邊畫：在頁面裡 const {watch}=await import('/tools/watch.js'); watch(任務索引, 每幀走幾步)
import { autoplay } from './autoplay.js'
export function watch(i, k = 1) {
  const g = globalThis.__game, st = globalThis.setTimeout; g.save.seen.tut = 1
  globalThis.setTimeout = (f, t, ...a) => t === 0 ? requestAnimationFrame(() => { const R = g.run; if (R) R.w.frame(1 / 30, g.t, { drops: () => R.draw() }); f() }) : st(f, t, ...a)
  return import('/src/missions.ts').then(({ MISSIONS }) => autoplay(g, MISSIONS[i], k / 6)).then((r) => { globalThis.setTimeout = st; globalThis.__r = r; return r })
}
