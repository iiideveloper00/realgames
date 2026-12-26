// 找停頓：跟審查腳本一樣亂玩，記下每次超過 45 毫秒的停頓發生時遊戲在做什麼、瀏覽器哪條執行緒在忙。
// node tools/gaps.mjs [--dist=dist] 模式:章:降速倍數 ...　模式 full＝會截圖和掃描按鈕（跟審查腳本一樣）、quiet＝只有手指
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), args = process.argv.slice(2), DIST = path.join(ROOT, (args.find(a => a.startsWith('--dist=')) ?? '--dist=dist').slice(7)), trace = !args.includes('--notrace'), sleep = ms => new Promise(r => setTimeout(r, ms))
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.bin': 'application/octet-stream', '.m4a': 'audio/mp4', '.png': 'image/png' }
for (const run of args.filter(a => !a.startsWith('--'))) {
  const [mode, ch, cpu] = [run.split(':')[0], +run.split(':')[1], +run.split(':')[2]], S = cpu > 1, W = S ? 640 : 844, H = S ? 360 : 390
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, protocolTimeout: 120000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] })
  try {
    const p = await b.newPage(); await p.setViewport({ width: W, height: H, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, isLandscape: true }); const c = await p.createCDPSession()
    await p.setRequestInterception(true); p.on('request', r => { const u = new URL(r.url()); if (u.protocol === 'data:' || u.protocol === 'blob:') return r.continue(); const f = path.join(DIST, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)); if (!fs.existsSync(f)) return r.respond({ status: 404, body: '' }); r.respond({ status: 200, contentType: MIME[path.extname(f)] ?? 'application/octet-stream', body: fs.readFileSync(f) }) }); p.on('pageerror', e => console.log('  pageerror', String(e.message).slice(0, 300)))
    if (S) await c.send('Emulation.setCPUThrottlingRate', { rate: cpu })
    await p.goto('http://localhost:5999/', { waitUntil: 'domcontentloaded' }); await p.waitForFunction('window.__game && window.__game.ready', { timeout: 60000, polling: 100 }); await sleep(2200)
    await p.evaluate(ch => {
      const g = window.__game, G = window.__gaps = [], A = window.__acts = [], C = window.__chg = []; let l = performance.now(), k = ''
      new PerformanceObserver(x => x.getEntries().forEach(e => A.push([Math.round(e.startTime), '長任務' + Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] })
      const f = () => { const n = performance.now(), s = g.sim, q = s.phase + '/' + s.cur?.id + (s.held ? '/抓著' : '') + (s.slow > 0 ? '/慢' : ''); if (q !== k) { k = q; C.push([Math.round(n), q]) } if (n - l > 45) { G.push([Math.round(l), Math.round(n - l), q]); performance.mark('GAP' + Math.round(n - l)) } l = n; requestAnimationFrame(f) }; requestAnimationFrame(f)
      const st = g.audio; void st; const E = document.querySelector('#ui') ?? document.body; new MutationObserver(m => { const seen = new Set(); for (const r of m) if (r.type === 'attributes' && r.attributeName === 'class') { const e = r.target, w = (e.id || e.className?.baseVal || e.className || e.tagName) + '.' + String(e.className?.baseVal ?? e.className).slice(0, 24); if (!seen.has(w)) { seen.add(w); A.push([Math.round(performance.now()), w]) } } }).observe(E, { subtree: true, attributes: true, attributeFilter: ['class'] })
    }, ch)
    if (trace) await p.tracing.start({ categories: ['toplevel', 'gpu', 'viz', 'cc', 'blink.user_timing', 'devtools.timeline', 'disabled-by-default-devtools.timeline', 'disabled-by-default-gpu.service', 'v8'] })
    const act = n => p.evaluate(n => window.__acts.push([Math.round(performance.now()), '★' + n]), n), T = (type, L) => c.send('Input.dispatchTouchEvent', { type, touchPoints: L.map(q => ({ x: q[0], y: q[1], id: q[2], radiusX: 8, radiusY: 8 })) })
    const scan = () => p.evaluate(() => { let n = 0; for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(); getComputedStyle(e).cursor; let o = 1; for (let q = e; q; q = q.parentElement) { const c = getComputedStyle(q); if (c.display === 'none') { o = 0; break } o *= +c.opacity } if (o > .15 && r.width > 4) n++ } return n })
    if (ch) await p.evaluate(ch => { window.__game.set({ mission: 8, stage: 8, done: true, pts: 9 }); window.__game.start(ch) }, ch); else { const q = await p.evaluate(() => { const r = document.querySelector('#panel .bt.main').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }); await T('touchStart', [[...q, 1]]); await sleep(70); await T('touchEnd', [[...q, 1]]) }
    const X = W * .16, Y = H * .72, tk = [W * .87, H * .8], fin = Date.now() + (S ? 24 : 26) * 1000; await sleep(4200); let i = 0, n = Date.now() + 1200; await T('touchStart', [[X, Y, 1]])
    while (Date.now() < fin) { const a = i * .35, A = [X + Math.sin(a) * 34, Y - 30 - Math.cos(a * .6) * 18, 1]; await T('touchMove', [A]); if (i % 9 === 4) { if (mode === 'full') { await act('掃描'); await scan() } await act('按收翅'); await T('touchStart', [A, [...tk, 2]]); await sleep(i % 27 === 4 ? 900 : 110); await T('touchEnd', [[...tk, 2]]) } if (mode === 'full' && Date.now() > n) { await act('截圖'); await p.screenshot({ type: 'jpeg', quality: 78 }); await act('截完'); n += 5500 } await sleep(140); i++ }
    await T('touchEnd', [[X, Y, 1]]); const buf = trace ? await p.tracing.stop() : null, [gaps, acts, chg] = await p.evaluate(() => [window.__gaps, window.__acts, window.__chg])
    console.log(`\n== ${run}　停頓 >45ms：${gaps.length} 次，最長 ${Math.max(0, ...gaps.map(g => g[1]))}`); const t0 = chg[1]?.[0] ?? 0; console.log('  狀態：' + chg.map(q => `${((q[0] - t0) / 1000).toFixed(1)} ${q[1]}`).join('｜').slice(0, 700))
    let E = [], N = {}; if (buf) { E = JSON.parse(new TextDecoder().decode(buf)).traceEvents; for (const e of E) if (e.ph === 'M' && (e.name === 'thread_name' || e.name === 'process_name')) N[e.name[0] + e.pid + (e.name[0] === 't' ? '/' + e.tid : '')] = e.args.name }
    const marks = E.filter(e => /^GAP/.test(e.name)).sort((x, y) => x.ts - y.ts)
    gaps.forEach((g, k) => {
      const near = acts.filter(a => a[0] > g[0] - 120 && a[0] < g[0] + g[1] + 5).map(a => `${a[0] - g[0]}:${a[1]}`).slice(0, 14).join('，'); console.log(`  ${((g[0] - t0) / 1000).toFixed(1)}s 停 ${g[1]}ms [${g[2]}] 前後：${near}`); const m = marks[k]; if (!m) return
      const z = m.ts, a = z - g[1] * 1000, sum = {}; for (const e of E) if (e.ph === 'X' && e.dur > 6000 && e.ts < z && e.ts + e.dur > a) { const key = (N['p' + e.pid] ?? e.pid) + '|' + (N['t' + e.pid + '/' + e.tid] ?? e.tid) + '|' + e.name + (e.args?.src_func ? ':' + e.args.src_func : '') + (e.args?.data?.type ? ':' + e.args.data.type : ''); const L = Math.round((Math.min(z, e.ts + e.dur) - Math.max(a, e.ts)) / 1000); sum[key] = Math.max(sum[key] ?? 0, L) }
      const pt = [...new Set(E.filter(e => /^(Paint|PaintImage|Decode Image|ImageDecodeTask)$/.test(e.name) && e.ts > a - 200000 && e.ts < z).map(e => e.name[0] + ':' + (e.args?.data?.nodeName ?? '').slice(0, 60) + (e.args?.data?.clip ? '@' + [0, 1, 4, 5].map(i => Math.round(e.args.data.clip[i])).join(',') : '')))]; if (pt.length) console.log('      畫了 ' + pt.slice(-10).join('；'))
      console.log('      ' + Object.entries(sum).sort((x, y) => y[1] - x[1]).slice(0, 10).map(q => q.join(' ')).join('；'))
    })
  } catch (e) { console.log('ERR', e.message.slice(0, 300)) } finally { await b.close() }
}
