// 連續玩：真實時間 SEC 秒（預設 200）、第 M+1 關（預設第三關）、處理器降速 RATE 倍，看記憶體有沒有一直長、回收時有沒有卡一下。自動駕駛只推搖桿
import { install } from './pilot.mjs'
export default async ({ p, ev, wait }) => {
  const c = await p.createCDPSession(), rate = +(process.env.RATE ?? 4), sec = +(process.env.SEC ?? 200); await ev(async (m) => { window.MI = m; __save.tips.flown = 1; await __game.play(__game.missions()[m]) }, +(process.env.M ?? 2))
  await c.send('Emulation.setCPUThrottlingRate', { rate }); await wait(2500)
  await ev(() => { const g = __game; let a = 0; g.input.read = () => { a += 0.012; const s = g.input.stick; s.up = g.fl.pos.y < 40 ? 0.6 : g.fl.pos.y > 80 ? -0.4 : 0; s.fwd = 0.5 + 0.3 * Math.sin(a); s.yaw = 0.45 * Math.sin(a * 0.31); s.right = 0; return s }; const S = (window.SK = { gap: [], heap: [], gc: [], n: 0 }); let o = 0, h = 0; const f = (t) => { const m = performance.memory.usedJSHeapSize; if (o) { const d = t - o; S.n++; if (d > 34) S.gap.push([Math.round(t / 1000), Math.round(d), m < h - 1e6 ? 1 : 0]); if (m < h - 1e6) S.gc.push([Math.round(t / 1000), Math.round((h - m) / 1e5) / 10, Math.round(d)]) } if (S.n % 600 === 1) S.heap.push(Math.round(m / 1e5) / 10); h = m; o = t; requestAnimationFrame(f) }; requestAnimationFrame(f) })
  const t0 = Date.now(); while (Date.now() - t0 < sec * 1000) { await wait(5000); await ev(() => { const g = __game; g.fuel = g.fuelMax; g.hp = 100; if (g.mode !== 'play') void g.play(g.missions()[MI]) }) }
  const r = await ev(() => SK), over = r.gap.filter((g) => g[1] > 50), gcg = r.gc.map((g) => g[2]).sort((a, b) => b - a); await c.send('HeapProfiler.collectGarbage'); const h = await ev(() => Math.round(performance.memory.usedJSHeapSize / 1e5) / 10)
  console.log(`${sec} 秒 ${r.n} 格，記憶體每 10 秒 ${r.heap.join(' ')} MB，最後強制回收後 ${h} MB`); console.log(`回收 ${r.gc.length} 次，回收那一格最長 ${gcg.slice(0, 5).join('、')} ms；超過 50 ms 的格 ${over.length}：${over.slice(0, 20).map((g) => g[0] + 's ' + g[1] + 'ms' + (g[2] ? '（回收）' : '')).join('、')}`)
  console.log((gcg[0] ?? 0) < 60 ? 'OK   回收沒有造成停頓' : 'FAIL 回收造成停頓')
}
