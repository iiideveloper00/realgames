// 把 docs/ 裡的量測結果排成 README 用的表：node tools/perf-md.mjs
import fs from 'node:fs'
const J = (f) => JSON.parse(fs.readFileSync('docs/' + f + '.json', 'utf8')), A = J('perf-before'), B = J('perf-after'), S = J('slow-ab').rows, old = new Set(Object.keys(A.mid)), rg = (o, k) => { const v = Object.values(o).map((r) => r[k]); return `${Math.min(...v)}–${Math.max(...v)}` }, only = (o, f) => Object.fromEntries(Object.entries(o).filter(([k]) => f(k)))
const out = ['| 畫質 | 繪製呼叫 改前→改後 | 三角形（萬） 改前→改後 | 貼圖（MB） 改前→改後 | 新玩法場景：呼叫／三角形 |', '|---|---|---|---|---|']
for (const [t, n] of [['high', '高'], ['mid', '中'], ['low', '低']]) { const o = only(B[t], (k) => old.has(k)), w = only(B[t], (k) => !old.has(k)); out.push(`| ${n} | ${rg(A[t], 'calls')} → ${rg(o, 'calls')} | ${rg(A[t], 'tris')} → ${rg(o, 'tris')} | ${Object.values(A[t])[0].tex} → ${Object.values(o)[0].tex} | ${rg(w, 'calls')}／${rg(w, 'tris')} |`) }
out.push('', '| CPU 降速 5 倍、中畫質 | 中位 ms 改前→改後 | 95% ms | 最慢一幀 ms |', '|---|---|---|---|'); for (const r of S) out.push(`| ${r.場景} | ${r.中位前} → ${r.中位後} | ${r.p95前} → ${r.p95後} | ${r.最大前} → ${r.最大後} |`)
console.log(out.join('\n'))
