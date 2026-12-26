// 找卡頓：node tools/stall.mjs [--url=] [--rate=1] [--ms=60]　全新存檔按「下潛」後，列出超過 ms 的影格和那段時間最花時間的函式
import puppeteer from 'puppeteer-core'
const A = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] })), rate = +(A.rate ?? 1), lim = +(A.ms ?? 60)
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, protocolTimeout: 240000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio'] })
const p = await b.newPage(); await p.setViewport({ width: 844, height: 390, deviceScaleFactor: 2, hasTouch: true, isMobile: true }); p.on('pageerror', (e) => console.log('[pageerror]', e.message)); const c = await p.createCDPSession(), W = (ms) => new Promise((r) => setTimeout(r, ms))
if (rate > 1) await c.send('Emulation.setCPUThrottlingRate', { rate }); await c.send('Performance.enable'); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 500 })
const open = async () => { await p.goto(A.url ?? 'http://localhost:5302/'); await p.evaluate(() => localStorage.clear()); await p.waitForFunction('window.__game && __game.mode==="title" && __game.ready', { timeout: 200000 }); await W(+(A.wait ?? 1500)) }; await open()
const parts = { 第一次下潛: null, 沉船: 'g.go(1)', 熱泉: 'g.go(2)', 第一次下潛中途截圖: null }
for (const [name, js] of Object.entries(parts)) {
  if (/截圖/.test(name)) { await p.evaluate(() => { __game.save = () => 0; localStorage.clear() }); await open() }
  const now = await p.evaluate(() => performance.now()), M = (await c.send('Performance.getMetrics')).metrics.find((m) => m.name === 'Timestamp').value * 1e6 - now * 1000
  await c.send('Profiler.start'); await p.evaluate(() => { window.Q = []; window.go1 = true; let l = performance.now(); const f = () => { const n = performance.now(), i = __game.info(); Q.push([l, n - l, i.prog, i.tex, i.geo, __game.fall ? +__game.fall.t.toFixed(2) : -1]); l = n; if (go1) requestAnimationFrame(f) }; requestAnimationFrame(f) })
  if (js) await p.evaluate((js) => new Function('g', js)(__game), js); else { const r = await p.evaluate(() => { const e = document.querySelector('.title .go').getBoundingClientRect(); return [e.x + e.width / 2, e.y + e.height / 2] }); await p.touchscreen.tap(...r) }
  if (/截圖/.test(name)) { await W(1300); await p.screenshot({ path: '.tmp/snap.jpg', type: 'jpeg', quality: 78 }) } /* 看看截圖本身會讓影格停多久 */
  await W(+(A.dur ?? 7000)); const Q = await p.evaluate(() => { go1 = false; return Q }), P = (await c.send('Profiler.stop')).profile, by = new Map(P.nodes.map((n) => [n.id, n])), par = new Map(); for (const n of P.nodes) for (const k of n.children ?? []) par.set(k, n.id)
  const T = []; let t = P.startTime; P.samples.forEach((s, i) => { t += P.timeDeltas[i]; T.push([(t - M) / 1000, s, P.timeDeltas[i] / 1000]) }); const s = Q.map((q) => q[1]).sort((a, b) => a - b)
  console.log(`\n== ${name}（CPU ÷${rate}）影格 ${Q.length}，中位 ${s[s.length >> 1]?.toFixed(1)}，最長 ${s.at(-1)?.toFixed(0)} ms`)
  for (const [a, d, ...i] of Q.filter((q) => q[1] > lim).sort((x, y) => y[1] - x[1]).slice(0, 5)) { const self = {}, tot = {}; for (const [t, id, dt] of T) { if (t < a || t > a + d) continue; const n = (k) => { const f = by.get(k).callFrame; return `${f.functionName || '(匿名)'}:${f.lineNumber + 1}:${f.columnNumber}` }; self[n(id)] = (self[n(id)] ?? 0) + dt; const seen = new Set(); for (let k = id; k; k = par.get(k)) { const q = n(k); if (!seen.has(q)) { seen.add(q); tot[q] = (tot[q] ?? 0) + dt } } } const top = (o, k) => Object.entries(o).sort((x, y) => y[1] - x[1]).slice(0, k).map(([k, v]) => `${k} ${v.toFixed(0)}`).join('｜'); console.log(`  +${(a - Q[0][0]).toFixed(0)} ms 長 ${d.toFixed(0)} ms [著色器,貼圖,幾何,下潛] ${i}\n    自身：${top(self, 9)}\n    累計：${top(tot, 22)}`) }
}
await b.close()
