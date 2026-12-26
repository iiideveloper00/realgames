// 量載入：node tools/loadprof.mjs <dist> [cpu=4] [q]；不開伺服器，直接從磁碟回應。列出各階段時間、長工作、最花時間的函式
import { readFileSync, existsSync } from 'node:fs'
import { extname, join } from 'node:path'
import puppeteer from 'puppeteer-core'
const [dir = 'dist', cpu = '4', q = ''] = process.argv.slice(2), M = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.wasm': 'application/wasm', '.ktx2': 'image/ktx2', '.bin': 'application/octet-stream' }
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio'] })
try {
  for (let run = 0; run < 2; run++) {
    const c = await b.createBrowserContext(), p = await c.newPage(), cdp = await p.createCDPSession(); let bytes = 0; await p.setViewport({ width: 640, height: 360, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, isLandscape: true })
    await p.setRequestInterception(true); p.on('request', (r) => { const u = new URL(r.url()); if (u.protocol === 'data:' || u.protocol === 'blob:') return r.continue(); let f = join(dir, decodeURIComponent(u.pathname)); if (u.pathname.endsWith('/')) f = join(f, 'index.html'); if (!existsSync(f)) return r.respond({ status: 404 }); const body = readFileSync(f); bytes += body.length; r.respond({ status: 200, contentType: M[extname(f)] ?? 'application/octet-stream', body }) })
    p.on('pageerror', (e) => console.log('PAGE', e.message)); p.on('console', (m) => { if (['error', 'warn'].includes(m.type())) console.log(m.type(), m.text().slice(0, 200)) })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: +cpu }); await p.evaluateOnNewDocument(() => { window.__L = []; new PerformanceObserver((x) => x.getEntries().forEach((e) => window.__L.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }) })
    if (run) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 1000 }); await cdp.send('Profiler.start') }
    await p.goto('http://localhost:5999/index.html' + (q ? '?q=' + q : ''), { waitUntil: 'domcontentloaded' }); const t0 = Date.now(); for (;;) { if (await p.evaluate(() => window.__game?.ready).catch(() => false)) break; if (Date.now() - t0 > 60000) throw new Error('沒載完'); await new Promise((r) => setTimeout(r, 50)) }
    const early = bytes, prof = run ? (await cdp.send('Profiler.stop')).profile : null
    const R = await p.evaluate(() => ({ now: Math.round(performance.now()), fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? -1), m: performance.getEntriesByType('mark').map((m) => m.name.slice(2) + '@' + Math.round(m.startTime)).join(' '), L: window.__L })); await new Promise((r) => setTimeout(r, 6000))
    console.log(`#${run} 載完 ${R.now} ms，首次畫面 ${R.fcp} ms，下載 ${(early / 1e6).toFixed(2)} MB（6 秒後 ${(bytes / 1e6).toFixed(2)}）\n  階段 ${R.m}\n  長工作 ${R.L.map((l) => l.join('+')).join(' ')}`); { const L = await p.evaluate((n) => window.__L.slice(n), R.L.length); console.log('  載完後的長工作', L.map((l) => l.join('+')).join(' ') || '無') }
    if (prof) { const N = new Map(prof.nodes.map((n) => [n.id, n])), par = new Map(); prof.nodes.forEach((n) => (n.children ?? []).forEach((k) => par.set(k, n.id))); const self = new Map(), tot = new Map(), nm = (n) => `${n.callFrame.functionName || '(匿名)'}:${n.callFrame.lineNumber}`; prof.samples.forEach((id, i) => { const d = (prof.timeDeltas[i] ?? 0) / 1000; self.set(nm(N.get(id)), (self.get(nm(N.get(id))) ?? 0) + d); const seen = new Set(); for (let k = id; k; k = par.get(k)) { const s = nm(N.get(k)); if (!seen.has(s)) { seen.add(s); tot.set(s, (tot.get(s) ?? 0) + d) } } }); const top = (m, n) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `    ${Math.round(v)} ${k}`).join('\n'); console.log('  自己花的\n' + top(self, 26) + '\n  含底下\n' + top(tot, 46)) }
    await c.close()
  }
} finally { await b.close() }
