// 主執行緒每格花在哪裡（處理器降速 4 倍）：node tools/cpu.mjs <dist 夾> 章節[,章節…] [秒數] [--top=30]
// 章節 t＝首頁。先印瀏覽器自己的分類（程式、排版、樣式），再印最花時間的函式；要看得懂函式名稱，用 npx vite build --minify false --outDir art/dist_prof
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'
const a = process.argv.slice(2).filter(x => !x.startsWith('--')), DIST = path.resolve(a[0] ?? 'dist'), SC = (a[1] ?? '0,4').split(','), SEC = +(a[2] ?? 7), TOP = +((process.argv.find(x => x.startsWith('--top=')) ?? '--top=30').slice(6)), RATE = +((process.argv.find(x => x.startsWith('--cpu=')) ?? '--cpu=4').slice(6)), sleep = ms => new Promise(r => setTimeout(r, ms))
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.bin': 'application/octet-stream', '.m4a': 'audio/mp4', '.png': 'image/png', '.wasm': 'application/wasm' }
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, protocolTimeout: 90000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] })
try {
  const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 2.625, hasTouch: true, isMobile: true }); await p.setRequestInterception(true)
  p.on('request', r => { const u = new URL(r.url()); if (u.host !== 'app.local') return r.continue(); const f = path.join(DIST, u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname)); fs.existsSync(f) ? r.respond({ status: 200, contentType: MIME[path.extname(f)] ?? 'application/octet-stream', body: fs.readFileSync(f) }) : r.respond({ status: 404 }) })
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warn') console.log('  ', m.text().slice(0, 200)) })
  await p.goto('https://app.local/', { waitUntil: 'load' }); await p.waitForFunction('window.__game&&window.__game.ready', { timeout: 60000 }); await p.evaluate(() => { window.__go = 1 }); await sleep(1500)
  const c = await p.createCDPSession(); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 400 }); await c.send('Performance.enable')
  for (const s of SC) {
    await c.send('Emulation.setCPUThrottlingRate', { rate: 1 })
    if (s !== 't') { await p.evaluate(async i => { const g = window.__game; await g.stage.more?.(); if (g.pace) g.pace.uncap = false; g.start(i) }, +s); await sleep(4500); await p.evaluate(() => window.__game.bot?.()) } else await sleep(3000)
    await c.send('Emulation.setCPUThrottlingRate', { rate: RATE }); await sleep(1200)
    const M = async () => Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value])), m0 = await M(); await p.evaluate(() => { window.__f = 0; const r = window.__game.stage.r, o = r.info; window.__fr = o.render.frame })
    await c.send('Profiler.start'); await sleep(SEC * 1000); const { profile: P } = await c.send('Profiler.stop'), m1 = await M(), fr = await p.evaluate(() => { const q = window.__game; return [q.stage.r.info.render.frame - window.__fr, q.stage.tier, q.sim.phase, q.sim.cur?.id] })
    const T = m1.Timestamp - m0.Timestamp, n = SEC * 60, d = k => ((m1[k] - m0[k]) / T * 100).toFixed(0) + '%'
    console.log(`\n== 第 ${s === 't' ? '首頁' : +s + 1} 章　主執行緒 ${d('TaskDuration')}　程式 ${d('ScriptDuration')}　排版 ${d('LayoutDuration')}（${((m1.LayoutCount - m0.LayoutCount) / T).toFixed(0)}/s）　樣式 ${d('RecalcStyleDuration')}（${((m1.RecalcStyleCount - m0.RecalcStyleCount) / T).toFixed(0)}/s）　畫 ${(fr[0] / T).toFixed(0)} 道/s 檔 ${fr.slice(1).join(' ')}`)
    // 瀏覽器端：主執行緒各種工作自己花多少（扣掉包在裡面的）
    await p.tracing.start({ categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'toplevel'] }); await sleep(3000); const J = JSON.parse(Buffer.from(await p.tracing.stop()).toString()), E = J.traceEvents, pid = E.filter(e => e.name === 'FireAnimationFrame').map(e => e.pid + ':' + e.tid)[0], W = E.filter(e => e.ph === 'X' && e.dur !== undefined && e.pid + ':' + e.tid === pid).sort((x, y) => x.ts - y.ts || y.dur - x.dur), S = new Map(), st = []; const rafs = E.filter(e => e.name === 'FireAnimationFrame' && e.pid + ':' + e.tid === pid).length
    for (const e of W) { while (st.length && st[st.length - 1].end <= e.ts) st.pop(); const q = st[st.length - 1]; if (q) S.set(q.n, (S.get(q.n) ?? 0) - e.dur / 1000); S.set(e.name, (S.get(e.name) ?? 0) + e.dur / 1000); st.push({ n: e.name, end: e.ts + e.dur }) }
    console.log(`瀏覽器分類（每格毫秒，${rafs} 格）`, [...S].sort((x, y) => y[1] - x[1]).slice(0, 18).map(([q, t]) => `${(t / rafs).toFixed(2)} ${q}`).join('｜'))
    const by = new Map(P.nodes.map(x => [x.id, x])), self = new Map(), tot = new Map(), par = new Map(); for (const x of P.nodes) for (const k of x.children ?? []) par.set(k, x.id)
    const name = x => `${x.callFrame.functionName || '(無名)'}:${x.callFrame.lineNumber}`; P.samples.forEach((id, i) => { const t = P.timeDeltas[i] / 1000, x = by.get(id); self.set(name(x), (self.get(name(x)) ?? 0) + t); const seen = new Set(); for (let k = id; k !== undefined; k = par.get(k)) { const m = name(by.get(k)); if (!seen.has(m)) { seen.add(m); tot.set(m, (tot.get(m) ?? 0) + t) } } })
    const show = (M, k) => [...M].sort((x, y) => y[1] - x[1]).filter(x => !/^\((idle|root)/.test(x[0])).slice(0, k).map(([q, t]) => `${(t / n).toFixed(2)} ${q}`).join('｜')
    console.log('自己花的（每格毫秒）', show(self, TOP)); console.log('連同底下的', show(tot, TOP))
  }
} finally { await b.close() }
