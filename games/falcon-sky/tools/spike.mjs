// 找突然變長的那幾格：降速 4 倍、自動玩家飛一段，列出最長的幾格和那一格裡時間花在哪些函式。
// npx vite build --minify false --outDir art/dist_prof；node tools/spike.mjs art/dist_prof 0,4 [秒] [--cpu=4]
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), A = process.argv.slice(2).filter(a => a[0] !== '-'), DIST = path.resolve(ROOT, A[0] ?? 'art/dist_prof'), CH = (A[1] ?? '0').split(',').map(Number), SEC = +(A[2] ?? 24), CPU = +(process.argv.find(a => a.startsWith('--cpu=')) ?? '--cpu=4').slice(6), sleep = ms => new Promise(r => setTimeout(r, ms))
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.bin': 'application/octet-stream', '.m4a': 'audio/mp4', '.png': 'image/png' }
await Promise.all(CH.map(async ch => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, protocolTimeout: 120000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling'] })
  try {
    const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 1.35, isMobile: true, hasTouch: true, isLandscape: true }); const c = await p.createCDPSession(); await p.setRequestInterception(true)
    p.on('request', r => { const u = new URL(r.url()); if (u.protocol === 'data:' || u.protocol === 'blob:') return r.continue(); const f = path.join(DIST, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)); if (!fs.existsSync(f)) return r.respond({ status: 404, body: '' }); r.respond({ status: 200, contentType: MIME[path.extname(f)] ?? 'application/octet-stream', body: fs.readFileSync(f) }) })
    if (ch) await p.evaluateOnNewDocument(m => localStorage.setItem('falcon-sky-lab', JSON.stringify({ v: 2, mission: m, stage: Math.min(m, 8), done: m > 7, prey: 40, pts: 30, days: 9, tips: 255, stars: Array(8).fill(7) })), ch)
    await c.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await p.goto('https://app.local/', { waitUntil: 'domcontentloaded' }); await p.waitForFunction('window.__game && window.__game.ready', { timeout: 60000, polling: 100 }); await sleep(1500)
    await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 1000 }); await c.send('Profiler.start'); await p.evaluate(async i => { const g = window.__game; g.start(i); await g.bot(true) }, ch); await sleep(SEC * 1000)
    const { profile: P } = await c.send('Profiler.stop'), at = new Map(P.nodes.map(n => [n.id, n])), up = new Map(); for (const n of P.nodes) for (const k of n.children ?? []) up.set(k, n.id)
    const name = n => n.callFrame.functionName + ':' + (n.callFrame.lineNumber + 1), path_ = id => { const L = []; for (let q = id; q; q = up.get(q)) L.push(q); return L }, spans = [], other = new Map(); let t = P.startTime, cur = null
    P.samples.forEach((s, i) => { t += P.timeDeltas[i]; const L = path_(s), fn = at.get(s).callFrame.functionName, task = L.some(q => at.get(q).callFrame.functionName === 'loop') || cur && fn === '(garbage collector)' ? 1 : null; if (!task && fn !== '(idle)' && fn !== '(program)') other.set(fn, (other.get(fn) ?? 0) + (P.timeDeltas[i + 1] ?? 0) / 1000); const d = (P.timeDeltas[i + 1] ?? 0) / 1000; if (!task) { cur = null; return } if (!cur) spans.push(cur = { t: (t - P.startTime) / 1e6, ms: 0, f: new Map() }); cur.ms += d; const seen = new Set(); for (const q of L) { const k = name(at.get(q)); if (!seen.has(k) && !/^\((root|program)\)/.test(k)) { seen.add(k); cur.f.set(k, (cur.f.get(k) ?? 0) + d) } } })
    console.log(`\n== 第 ${ch + 1} 章，最長的幾格（降速 ${CPU} 倍，1 毫秒取樣）`); for (const s of spans.filter(s => s.ms > 28).sort((x, y) => y.ms - x.ms).slice(0, 9)) console.log(`${s.t.toFixed(1)}s ${s.ms.toFixed(0)}ms ｜ ` + [...s.f].sort((x, y) => y[1] - x[1]).filter(q => q[1] > s.ms * .06).slice(0, 34).map(q => `${q[0]} ${q[1].toFixed(0)}`).join('、'))
    console.log('畫面迴圈以外的程式（整段合計毫秒）', [...other].sort((x, y) => y[1] - x[1]).slice(0, 12).map(q => `${q[0]} ${q[1].toFixed(0)}`).join('、'))
  } finally { await b.close() }
}))
