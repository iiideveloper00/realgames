// 介面第一次畫要多久：node tools/raster.mjs [網址]　先把所有網頁元件藏起來，再一個一個亮出來，列出顯示卡行程畫它花的毫秒（>12 才列）
import puppeteer from 'puppeteer-core'
import { createReadStream, rmSync } from 'fs'
import { createInterface } from 'readline'
const url = process.argv[2] ?? 'http://localhost:5316/', wait = ms => new Promise(r => setTimeout(r, ms)), out = `shots/raster_${process.pid}.json`
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 120000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio'] })
const p = await b.newPage(); await p.setViewport({ width: 640, height: 360, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, isLandscape: true })
await p.evaluateOnNewDocument(() => { performance.mark('ZERO'); addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = 'body *{visibility:hidden!important}canvas#c{visibility:visible!important}.zz,.zz *{visibility:visible!important}#ghost.zz,#big.zz,#cap.zz,#mark.zz{opacity:1!important}'; document.head.append(s) }) })
await p.tracing.start({ path: out, categories: ['toplevel', 'gpu', 'skia', 'cc', 'blink.user_timing', 'disabled-by-default-gpu.service', '__metadata'] })
await p.goto(url, { waitUntil: 'domcontentloaded' }); const t0 = Date.now(); while (Date.now() - t0 < 40000 && !(await p.evaluate('!!window.__game?.hotMs').catch(() => 0))) await wait(200); await wait(1500)
const show = async (q, js = '') => { await p.evaluate((q, js) => { if (js) (0, eval)(js); performance.mark('亮 ' + q); for (const e of document.querySelectorAll(q)) e.classList.add('zz') }, q, js); await wait(420) }
for (const q of ['#title', '#cash', '#title .n', '#title .pl', '#title .ib', '#vig']) await show(q)
await p.evaluate(`(()=>{const G=__game,g=G.g;g.auto=false;g.save.stars={m1:2,m2:2,m3:2,m4:2};g.save.seen=['gau','reg','brk','cord','mini','cam','coal','water','sand'];G.go(3);G.run(16)})()`); await wait(900)
for (const q of ['#reg .slot', '#reg .fill', '#reg .tick', '#reg .knob', '#reg .lab', '#brk', '#pause', '#cam', '#coal', '#sand', '#gau', '#mini', '#goal', '#lim', '#cord .r', '#cord .h', '#act', '#stopm']) await show(q)
await show('#ghost'); await show('#cap', `document.getElementById('cap').textContent='前面有落石'`); await show('#big', `document.getElementById('big').textContent='平地試車'`)
await show('#pz', `document.getElementById('pause').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:9}));__game.g.pause?.()`)
await p.tracing.stop(); await b.close()
const E = [], U = []; for await (let l of createInterface({ input: createReadStream(out) })) for (let s of l.split(/(?<=\}),(?=\{"args")/)) { const i = s.indexOf('{'); if (i < 0) continue; s = s.slice(s.startsWith('{"traceEvents":[') ? 16 : i).replace(/,\s*$/, '').replace(/\],"metadata".*$/, ''); let e; try { e = JSON.parse(s) } catch { continue } if (e.cat?.includes('user_timing') && e.name.startsWith('亮')) U.push(e); if (e.ph === 'X' && /DoEndRasterCHROMIUM$/.test(e.name)) E.push(e) }
U.sort((a, b) => a.ts - b.ts); const pre = E.filter(e => e.ts < (U[0]?.ts ?? 0)); console.log('全部藏著時最長', Math.round(Math.max(0, ...pre.map(e => e.dur / 1000))), '毫秒'); U.forEach((u, i) => { const z = U[i + 1]?.ts ?? Infinity, L = E.filter(e => e.ts >= u.ts && e.ts < z).map(e => Math.round(e.dur / 1000)).sort((a, b) => b - a); console.log(String(L[0] ?? 0).padStart(5), '毫秒', u.name, L.slice(1, 4).filter(v => v > 3).join(' ')) })
rmSync(out)
