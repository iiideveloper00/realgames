// 慢手機量測：CPU 降速下，載入時間花在哪、按下開始後哪一格最長、是誰造成的。DIST=資料夾 node tools/prof.mjs [降速倍數] [按開始後幾秒]
// 要看得懂函式名，用 npx vite build --minify false --outDir .tmp/distP 的版本
import { lab } from './lib.mjs'
const L = await lab(), rate = +(process.argv[2] || 4), sec = +(process.argv[3] || 14)
const pg0 = await L.open({ dpr: 1, tier: 'low' }), br = pg0.context().browser(); await pg0.context().close(); L.errs.length = 0
const ctx = await br.newContext({ viewport: { width: 640, height: 360 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true }), pg = await ctx.newPage(), c = await ctx.newCDPSession(pg); pg.on('pageerror', (e) => L.errs.push(e.message))
await pg.addInitScript(() => { const F = (window.__F = []); let l = 0; const f = (t) => { if (l) F.push([Math.round(t), Math.round(t - l)]); l = t; requestAnimationFrame(f) }; requestAnimationFrame(f) })
await c.send('Emulation.setCPUThrottlingRate', { rate }); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 400 }); await c.send('Profiler.start'); const t0 = Date.now()
await pg.goto(L.url, { waitUntil: 'commit' }); const T = () => ((Date.now() - t0) / 1000).toFixed(1)
await pg.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => /開始|接著玩/.test(b.getAttribute('aria-label') || '')), null, { timeout: 60000, polling: 50 }); console.log('看到開始鈕', T() + 's')
if (process.argv[4] !== 'early') { await pg.waitForFunction(() => window.__game && __game.g.state === 'title' && document.querySelector('.panel.title.on [data-k=go]'), null, { timeout: 60000, polling: 50 }); console.log('首頁可按', T() + 's'); await pg.waitForTimeout(1500) }
await pg.evaluate(() => { window.__click = performance.now(); [...document.querySelectorAll('button')].find((b) => /開始|接著玩/.test(b.getAttribute('aria-label') || '')).click() }); if (process.argv[4] === 'early') console.log('先按了', T() + 's')
await pg.waitForFunction(() => window.__game && __game.g.mission && document.getElementById('ui').classList.contains('play'), null, { timeout: 60000, polling: 50 }); console.log('進到雪地', T() + 's')
await pg.waitForTimeout(sec * 1000); const { profile } = await c.send('Profiler.stop'), M = await pg.evaluate(() => ({ F: __F, click: __click, step: __game.g.mission.step, t: performance.now() }))
const N = new Map(profile.nodes.map((n) => [n.id, n])), par = new Map(); for (const n of profile.nodes) for (const k of n.children || []) par.set(k, n.id)
const nm = (n) => n.callFrame.functionName || `(${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber + 1})`; let t = profile.startTime; const seg = []; let cur = null, idle = 0
for (let i = 0; i < profile.samples.length; i++) { const d = profile.timeDeltas[i] / 1000; t += profile.timeDeltas[i]; const n = N.get(profile.samples[i]), f = n.callFrame.functionName; if (f === '(idle)') { idle += d; if (idle > .8) cur = null; continue } idle = 0; if (!cur) seg.push((cur = { t0: t, ms: 0, tot: new Map(), self: new Map() })); cur.ms += d; const seen = new Set(); let id = n.id; cur.self.set(nm(n), (cur.self.get(nm(n)) || 0) + d); while (id) { const q = nm(N.get(id)); if (!seen.has(q)) { seen.add(q); cur.tot.set(q, (cur.tot.get(q) || 0) + d) } id = par.get(id) } }
const top = (m, k) => [...m].filter(([n]) => !/^\((root|program)\)$/.test(n) || k < 9).sort((a, b) => b[1] - a[1]).slice(0, k).map(([n, v]) => `${n} ${v.toFixed(0)}`).join('、')
const b0 = profile.startTime; console.log('—— 主執行緒最長的幾段（毫秒；時間從開頁起算）'); for (const s of seg.sort((a, b) => b.ms - a.ms).slice(0, 26).sort((a, b) => a.t0 - b.t0)) console.log(`${((s.t0 - b0) / 1e6).toFixed(2)}s 長 ${s.ms.toFixed(0)}｜總：${top(s.tot, 14)}｜自己：${top(s.self, 6)}`)
console.log('按下開始', (M.click / 1000).toFixed(2) + 's', '之後最長的格：', JSON.stringify(M.F.filter((q) => q[0] > M.click + 300).sort((a, b) => b[1] - a[1]).slice(0, 8).map((q) => [((q[0] - M.click) / 1000).toFixed(1) + 's', q[1]]))); console.log('步驟', M.step)
await L.done()
