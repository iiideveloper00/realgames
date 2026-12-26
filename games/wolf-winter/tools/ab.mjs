// 改前改後對照表：把兩輪背靠背量測取較小值（同時有別的工作時，數字只會變大不會變小）：node tools/ab.mjs
import fs from 'node:fs'
const rd = (n) => [1, 2, 3].map((k) => `.tmp/ab-${n}${k}.json`).filter((f) => fs.existsSync(f)).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')).mid).filter(Boolean), A = rd('old'), B = rd('new'), mn = (l, s, k) => Math.min(...l.map((r) => r[s][k])), rows = []
for (const s of Object.keys(B[0])) rows.push({ 場景: s, 中位前: mn(A, s, 'cpu50'), 中位後: mn(B, s, 'cpu50'), p95前: mn(A, s, 'cpu95'), p95後: mn(B, s, 'cpu95'), 最大前: mn(A, s, 'cpuMax'), 最大後: mn(B, s, 'cpuMax'), 間隔前: mn(A, s, 'gapMax'), 間隔後: mn(B, s, 'gapMax'), 三角前: mn(A, s, 'tris'), 三角後: mn(B, s, 'tris') })
console.log(Object.keys(rows[0]).join('\t')); for (const r of rows) console.log(Object.values(r).join('\t')); fs.writeFileSync('docs/slow-ab.json', JSON.stringify({ rate: 5, tier: 'mid', rounds: B.length, rows }, null, 1))
