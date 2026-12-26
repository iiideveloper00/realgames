// 主執行緒閒著卻掉格時用：錄 GPU 行程的追蹤，看那段時間卡在哪　node tools/stallgpu.mjs --url= [--ms=60]
import puppeteer from 'puppeteer-core'
import { readFileSync } from 'node:fs'
const A = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] })), lim = +(A.ms ?? 60), W = (ms) => new Promise((r) => setTimeout(r, ms))
const RUNS = [['沒預熱：沉船', '?wm=0', ['g.go(1)', 'g.go(3)']], ['沉船→礁緣→熱泉→冰下', '', ['g.go(1)', 'g.go(3)', 'g.go(2)', 'g.go(5)']], ['第一次下潛→暫停→碼頭→沉船', '', ['g.begin()', `g.fall=null;g.scanT=g.life.targets.find(t=>t.id==='turtle');g.tp(g.scanT.pos.x,g.scanT.pos.y,g.scanT.pos.z+8,0);g.record('turtle')`, 'g.back()', 'g.dock()', `g.s.ups.hull=1;g.dive(1)`, `g.go(0);g.need.forEach(k=>g.got.add(k))`, 'g.finish()', 'g.dock()', `g.dock(0,'job')`, 'g.dive(0)']], ['熱泉→古船→礁緣', '', ['g.go(2)', 'g.go(4)', 'g.go(3)']]]
for (const [name, qs, steps] of RUNS) {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, protocolTimeout: 240000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--disable-gpu-shader-disk-cache'] })
  const p = await b.newPage(); await p.setViewport({ width: 844, height: 390, deviceScaleFactor: 2, hasTouch: true, isMobile: true }); p.on('pageerror', (e) => console.log('[pageerror]', e.message))
  await p.goto(A.url + qs); const tl = Date.now(); await p.waitForFunction('window.__game && __game.mode==="title" && __game.ready', { timeout: 120000 }); const load = Date.now() - tl; await W(1500)
  await p.evaluate(() => { window.Q = []; window.tag = ''; let l = performance.now(); const f = () => { const n = performance.now(); if (tag) { Q.push([tag, n - T0, n - l]); if (n - l > 45) performance.measure('LONG', { start: l, end: n }) } l = n; requestAnimationFrame(f) }; requestAnimationFrame(f) })
  console.log(`\n== ${name}（載入後 ${load} ms 可以按）`)
  for (const [i, js] of steps.entries()) {
    const path = `.tmp/tr.json`; await p.tracing.start({ path, categories: ['blink.user_timing', 'gpu', 'gpu.angle', 'viz', 'toplevel', 'disabled-by-default-gpu.service', 'disabled-by-default-gpu.angle', 'disabled-by-default-gpu.decoder'] }); await W(300)
    await p.evaluate((js) => { Q.length = 0; window.T0 = performance.now(); tag = js; new Function('g', js)(__game) }, js); await W(2600); const q = await p.evaluate(() => { tag = ''; return Q.slice() }); await p.tracing.stop()
    const d = q.map((x) => x[2]), big = q.filter((x) => x[2] > lim).map((x) => `+${x[1].toFixed(0)}:${x[2].toFixed(0)}ms`); console.log(` ${i + 1}. ${js.length > 40 ? '拍照' : js} 影格 ${q.length} 最長 ${Math.max(...d).toFixed(0)} ms ${big.join(' ')}`)
    if (!big.length) continue
    const E = JSON.parse(readFileSync(path, 'utf8')).traceEvents, pn = {}, tn = {}; for (const e of E) { if (e.name === 'process_name') pn[e.pid] = e.args.name; if (e.name === 'thread_name') tn[e.pid + ':' + e.tid] = e.args.name }
    const st = {}, L = []; for (const e of E) if (e.name === 'LONG') { const k = JSON.stringify(e.id2 ?? e.id); if (e.ph === 'b') st[k] = e.ts; else if (e.ph === 'e' && st[k]) L.push([st[k], e.ts]) }
    const w = L.sort((x, y) => y[1] - y[0] - x[1] + x[0])[0]; if (!w) { console.log('    找不到標記'); continue }
    const o = {}; for (const e of E) { if (e.ph !== 'X' || !e.dur) continue; const s = Math.max(e.ts, w[0]), t = Math.min(e.ts + e.dur, w[1]); if (t <= s) continue; const k = `${pn[e.pid] ?? e.pid}/${tn[e.pid + ':' + e.tid] ?? e.tid} ${e.name}${e.args?.src_func ? ' ' + e.args.src_func : ''}`; o[k] ??= [0, 0, 0]; o[k][0] += (t - s) / 1000; o[k][1]++; o[k][2] = Math.max(o[k][2], e.dur / 1000) }
    for (const [k, [t, n, m]] of Object.entries(o).sort((x, y) => y[1][0] - x[1][0]).slice(0, 26)) if (t > 4) console.log(`    ${t.toFixed(0)} ms ×${n} 最長 ${m.toFixed(0)}  ${k}`)
  }
  await b.close()
}
