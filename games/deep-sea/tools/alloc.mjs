// 量每格配置多少記憶體：node tools/alloc.mjs <dist> [秒=8] [場景編號,…]；不開伺服器。列出每秒配置量與最會配置的函式（要用 vite build --minify false 的版本才看得到名字）
import { readFileSync, existsSync } from 'node:fs'
import { extname, join } from 'node:path'
import puppeteer from 'puppeteer-core'
const [dir = 'dist', sec = '8', list = '0,3,1,2:vent,4,5'] = process.argv.slice(2), M = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.m4a': 'audio/mp4', '.wasm': 'application/wasm' }
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] })
try {
  const p = await b.newPage(), cdp = await p.createCDPSession(); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 1, isMobile: true, hasTouch: true, isLandscape: true })
  await p.setRequestInterception(true); p.on('request', (r) => { const u = new URL(r.url()); if (u.protocol !== 'http:') return r.continue(); let f = join(dir, decodeURIComponent(u.pathname)); if (u.pathname.endsWith('/')) f = join(f, 'index.html'); if (!existsSync(f)) return r.respond({ status: 404 }); r.respond({ status: 200, contentType: M[extname(f)] ?? 'application/octet-stream', body: readFileSync(f) }) })
  p.on('pageerror', (e) => console.log('PAGE', e.message)); p.on('console', (m) => { if (['error', 'warn'].includes(m.type())) console.log(m.type(), m.text().slice(0, 200)) })
  await p.goto('http://localhost:5999/index.html?q=1', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.__game?.full, { timeout: 60000 }); await new Promise((r) => setTimeout(r, 4000))
  for (const it of list.split(',')) {
    const [m, ck = ''] = it.split(':'); await p.evaluate((m, ck) => { const g = window.__game; g.auto = true; g.go(+m, ck) }, m, ck); await new Promise((r) => setTimeout(r, 5000)); await cdp.send('HeapProfiler.collectGarbage'); const f0 = await p.evaluate(() => (window.__n = 0, (function k() { window.__n++; requestAnimationFrame(k) })(), 0)); void f0
    await cdp.send('HeapProfiler.startSampling', { samplingInterval: 2048, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true }); await new Promise((r) => setTimeout(r, sec * 1000)); const { profile } = await cdp.send('HeapProfiler.stopSampling'), F = new Map(); let tot = 0
    const go = (n) => { const s = n.selfSize ?? 0; tot += s; if (s) { const k = `${n.callFrame.functionName || '(匿名)'}:${n.callFrame.lineNumber}`; F.set(k, (F.get(k) ?? 0) + s) } n.children?.forEach(go) }; go(profile.head)
    console.log(`任務 ${it}：每秒 ${(tot / 1024 / sec).toFixed(0)} KB　${[...F].sort((a, b) => b[1] - a[1]).slice(0, 26).map(([k, v]) => `${k} ${(v / 1024 / sec).toFixed(1)}`).join('，')}`)
  }
} finally { await b.close() }
