// 每格配置多少記憶體、是誰配置的：node tools/alloc.mjs [--dist=art/dist_prof] 章 章 …
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), args = process.argv.slice(2), DIST = path.join(ROOT, (args.find(a => a.startsWith('--dist=')) ?? '--dist=art/dist_prof').slice(7)), sleep = ms => new Promise(r => setTimeout(r, ms))
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.bin': 'application/octet-stream' }
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, protocolTimeout: 120000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] })
try {
  const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 1, isMobile: true, hasTouch: true, isLandscape: true }); const c = await p.createCDPSession()
  await p.setRequestInterception(true); p.on('request', r => { const u = new URL(r.url()); if (u.protocol === 'data:' || u.protocol === 'blob:') return r.continue(); const f = path.join(DIST, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)); if (!fs.existsSync(f)) return r.respond({ status: 404, body: '' }); r.respond({ status: 200, contentType: MIME[path.extname(f)] ?? 'application/octet-stream', body: fs.readFileSync(f) }) }); p.on('pageerror', e => console.log('pageerror', String(e.message).slice(0, 300)))
  await p.goto('http://localhost:5999/', { waitUntil: 'domcontentloaded' }); await p.waitForFunction('window.__game && window.__game.ready && window.__game.stage.full', { timeout: 60000, polling: 100 })
  for (const ch of args.filter(a => !a.startsWith('--'))) {
    await p.evaluate(async ch => { const g = window.__game; await g.bot(true); g.set({ mission: 13, done: true, prey: 40, pts: 30 }); g.start(ch) }, +ch); await sleep(5000); const n0 = await p.evaluate(() => (window.__fc = 0, window.__fr ??= (() => { const f = () => { window.__fc++; requestAnimationFrame(f) }; requestAnimationFrame(f); return 1 })(), 0)); void n0
    await c.send('HeapProfiler.collectGarbage'); await c.send('HeapProfiler.startSampling', { samplingInterval: 512, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true }); const T0 = Date.now(); await sleep(8000); const { profile } = await c.send('HeapProfiler.stopSampling'), sec = (Date.now() - T0) / 1000, L = {}; let tot = 0
    const walk = (n, up) => { const k = `${n.callFrame.functionName || '(匿名)'}${n.callFrame.url ? ':' + (n.callFrame.lineNumber + 1) : ''}`; if (n.selfSize) { L[k + ' ← ' + up] = (L[k + ' ← ' + up] ?? 0) + n.selfSize; tot += n.selfSize } for (const q of n.children) walk(q, k) }; walk(profile.head, '')
    console.log(`第 ${ch} 個場景：每秒 ${(tot / 1024 / sec).toFixed(0)} KB，每格約 ${(tot / sec / 60).toFixed(0)} 位元組`); for (const [k, v] of Object.entries(L).sort((a, b) => b[1] - a[1]).slice(0, 16)) console.log('   ' + (v / sec / 60).toFixed(0).padStart(6), k)
  }
} catch (e) { console.log('ERR', e.message.slice(0, 400)) } finally { await b.close() }
