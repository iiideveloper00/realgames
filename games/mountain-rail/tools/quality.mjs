// 慢手機改畫質會不會停住：node tools/quality.mjs [網址]
// 640×360、處理器放慢 4 倍；首頁 → 設定，低／中／高來回切，每次看後面 1.2 秒最長的一格
import puppeteer from 'puppeteer-core'
const url = process.argv[2] ?? 'http://localhost:5316/?slow=4', wait = ms => new Promise(r => setTimeout(r, ms))
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 120000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio'] })
const p = await b.newPage(); await p.setViewport({ width: 640, height: 360, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, isLandscape: true }); const c = await p.createCDPSession(), errs = []; p.on('pageerror', e => errs.push(e.message)); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 })
await p.goto(url, { waitUntil: 'domcontentloaded' }); const t0 = Date.now(); while (Date.now() - t0 < 60000 && !(await p.evaluate(`!!window.__game?.hotMs`))) await wait(200); await wait(1500)
await p.evaluate(() => { const F = window.__D = []; let l = 0; const f = () => { const n = performance.now(); if (l) F.push([l, n - l]); l = n; requestAnimationFrame(f) }; requestAnimationFrame(f) })
const tap = async s => { const q = await p.evaluate(s => { const e = document.querySelector(s); if (!e) return 0; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }, s); if (!q) throw new Error('找不到 ' + s); const t = await p.evaluate('performance.now()'); await p.touchscreen.tap(...q); return t }
await tap('[data-a=set]'); await wait(800); const Q = await p.evaluate(`[...document.querySelectorAll('#set [data-q]')].map(e=>e.dataset.q)`); let bad = 0; const seq = [...Q, ...Q].filter(q => +q >= 0)
for (const q of seq) { const a = await tap(`#set [data-q="${q}"]`); await wait(1200); const mx = await p.evaluate(a => Math.max(...__D.filter(d => d[0] + d[1] >= a).map(d => d[1])), a), st = await p.evaluate('__game.w.step+"/"+__game.w.tier'); if (mx > 200) bad++; console.log(mx > 200 ? 'BAD ' : 'ok  ', `慢四倍改畫質 ${q}（${st}）最長一格 ${mx.toFixed(0)} 毫秒`) }
console.log('錯誤:', errs.join('; ') || '無'); await b.close(); process.exit(bad || errs.length ? 1 : 0)
