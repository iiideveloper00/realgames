// 節拍模擬：各種螢幕更新率、一格要畫幾毫秒，實際會畫幾格、間隔穩不穩。node tools/pace_sim.mjs
import fs from 'node:fs'
import { build } from 'vite'
await build({ logLevel: 'silent', publicDir: false, build: { outDir: 'art/pace_build', emptyOutDir: true, lib: { entry: 'src/core/pace.ts', formats: ['es'], fileName: 'pace' } } })
const f = fs.readdirSync('art/pace_build').find(n => /pace\.m?js$/.test(n)), { Pace } = await import('../art/pace_build/' + f); let bad = 0
for (const hz of [60, 90, 120, 144, 165, 240, 4300]) for (const w of [1.5, 6]) {
  const p = new Pace(() => { }); p.start(2, false, false); const v = 1000 / hz, L = []; let n = 0, busy = 0, last = 0
  for (let t = 1000; t < 21000; t += v) { if (t < busy) continue; const r = p.tick(t); if (r) { busy = t + w; if (t > 9000) { n++; if (last) L.push(t - last) } last = t } }
  L.sort((a, b) => a - b); const fps = n / 12, ok = fps >= 50 && fps <= 66; if (!ok) bad++; console.log(ok ? '過　' : '沒過', `${hz} Hz、一格 ${w} 毫秒 → ${fps.toFixed(1)} 格，間隔 ${L[L.length * .05 | 0].toFixed(1)}～${L[L.length * .95 | 0].toFixed(1)} 毫秒`)
}
process.exit(bad ? 1 : 0)
