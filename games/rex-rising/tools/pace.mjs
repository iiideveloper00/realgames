// 節奏控制器單獨測：各種螢幕更新率、手機變熱、撐不住。node tools/pace.mjs
import { build } from 'vite'; import { pathToFileURL } from 'node:url'
const o = await build({ configFile: false, logLevel: 'error', build: { write: false, minify: false, lib: { entry: 'src/core/pace.ts', formats: ['es'] } } }); const { Pace } = await import('data:text/javascript,' + encodeURIComponent((Array.isArray(o) ? o[0] : o).output[0].code)); void pathToFileURL
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.log(c ? '通過' : '沒過', n, x) }
/** hz 螢幕、cost(res,秒,half) 每格要幾毫秒；回傳逐格間隔 */
function sim(hz, secs, cost, set) { const p = new Pace(), I = 1000 / hz, L = [], log = []; let q = 2; p.onLow = () => q > 0 ? (q--, true) : false; p.onRes = (k) => log.push(k); set?.(p); let t = 0, last = 0, busy = 0; while (t < secs * 1000) { t += I; if (t < busy) continue; const J = t + (Math.random() - 0.5) * 0.3; if (!p.go(J)) continue; const c = cost(p.res, t / 1000, q); busy = t + c * 0.98; if (last) { L.push({ d: J - last, t: t / 1000 }); p.fed(J - last, c * 0.4) } last = J } return { L, p, q, log } }
const st = (L, a = 3, b = 1e9) => { const x = L.filter((v) => v.t > a && v.t < b).map((v) => v.d), m = x.reduce((s, v) => s + v, 0) / x.length; return { fps: +(1000 / m).toFixed(1), max: +Math.max(...x).toFixed(1), sd: +Math.sqrt(x.reduce((s, v) => s + (v - m) ** 2, 0) / x.length).toFixed(2) } }
for (const hz of [59.94, 60, 60.05, 72, 75, 90, 100, 120, 135, 144, 165, 163.4, 240, 861, 4090]) { const r = sim(hz, 60, () => 5), s = st(r.L); ok(`${hz}Hz`, s.fps >= 50 && s.fps <= 61 && s.max < 29 && r.p.lv === 0 && !r.p.half, JSON.stringify(s)) }
{ const r = sim(60, 60, () => 5, (p) => { p.eco = true }), s = st(r.L); ok('省電 30', s.fps > 29 && s.fps < 31 && s.sd < 1, JSON.stringify(s) + ' 解析度 ' + r.p.res) }
{ const r = sim(120, 60, () => 9), s = st(r.L); ok('120Hz 一格 9ms', s.fps > 55, JSON.stringify(s)) }
{ const r = sim(60, 60, (k) => 21 * k * k), s = st(r.L, 10); ok('稍慢：降解析度就回到 60', s.fps > 57 && r.p.lv > 0 && !r.p.half, JSON.stringify(s) + ' 級 ' + r.p.lv + ' 變動 ' + r.log.length) }
{ const r = sim(60, 600, (k, t) => (10 + Math.min(12, t / 30)) * k * k), a = st(r.L, 300), b = st(r.L, 500); ok('十分鐘慢慢變熱', a.fps > 56 && b.fps > 56 && r.log.length < 20, JSON.stringify([a, b]) + ' 解析度變動 ' + r.log.length + ' 次') }
{ const r = sim(60, 180, () => 26), s = st(r.L, 25, 80), e = st(r.L, 25); ok('怎麼降都 26ms：穩定 30', s.fps > 29 && s.fps < 31 && s.sd < 2, JSON.stringify([s, e]) + ' 畫質剩 ' + r.q) }
console.log(bad ? `沒過 ${bad}` : '全部通過'); process.exit(bad ? 1 : 0)
