// 60 格限制器：假時鐘餵各種刷新率、抖動、偶爾停一下，看每秒實際畫幾格。node tools/pacetest.ts
import { Pace } from '../src/pace.ts'
let bad = 0, sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647
for (const beat of [1000 / 60, 1000 / 30]) for (const hz of [60, 90, 120, 144, 165, 240, 1000, 4500]) for (const jit of [0, .15, .4]) for (const stop of [0, 1]) {
  const p = new Pace(), T: number[] = []; let t = 0, base = 0; for (let i = 0; base < 20000; i++) { base += 1000 / hz; if (stop && i % (hz * 4) === hz) base += 180; const n = Math.max(t, base + (rnd() - .5) * jit * 1000 / hz); t = n; if (p.hit(n, beat)) T.push(n) }
  const run = base - (stop ? 180 * 5 : 0), fps = T.length / run * 1000, D = T.slice(1).map((v, i) => v - T[i]).filter(d => d < 150).sort((a, b) => a - b), p99 = D[Math.floor(D.length * .99)], want = 1000 / beat, ok = Math.abs(fps - want) < want * .02 && p99 < beat + Math.max(1000 / hz, 0) * 1.45 + .5; if (!ok) bad++
  if (!ok || (jit === .15 && !stop)) console.log(ok ? 'ok  ' : 'BAD ', `要 ${want.toFixed(0)} 格｜瀏覽器每秒 ${hz} 次、抖 ${jit * 100}%${stop ? '、偶爾停' : ''}：畫 ${fps.toFixed(1)} 格，間隔 99% 在 ${p99.toFixed(1)} 毫秒內`)
}
console.log(bad ? `沒過 ${bad}` : '全部通過'); process.exit(bad ? 1 : 0)
