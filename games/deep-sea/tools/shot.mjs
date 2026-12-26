// 無頭截圖：node tools/shot.mjs <腳本.json 或內建名> [--q=2] [--w=915 --h=412 --dpr=2]
// 每一格：{n:'名稱', js:'進場 JS', t:秒數, hud:true}
import puppeteer from 'puppeteer-core'
import { readFileSync, mkdirSync } from 'node:fs'
const A = Object.fromEntries(process.argv.slice(3).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] }))
const list = JSON.parse(readFileSync(process.argv[2], 'utf8')), only = A.only?.split(',')
const W = +(A.w ?? 915), H = +(A.h ?? 412), D = +(A.dpr ?? 1.6), out = A.out ?? 'shots'; mkdirSync(out, { recursive: true })
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, protocolTimeout: 240000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--hide-scrollbars'] })
const p = await b.newPage(); await p.setViewport({ width: W, height: H, deviceScaleFactor: D, hasTouch: true, isMobile: true })
p.on('console', (m) => { if (['error', 'warn'].includes(m.type())) console.log('[' + m.type() + ']', m.text().slice(0, 900)) }); p.on('pageerror', (e) => console.log('[pageerror]', e.message, (e.stack || '').split('\n')[1]))
const t0 = Date.now(); await p.goto((A.url ?? 'http://localhost:5302/') + '?q=' + (A.q ?? 2)); await p.waitForFunction('window.__game && __game.mode==="title" && __game.ready', { timeout: 45000 }); console.log('載入', Date.now() - t0, 'ms', await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); return g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL) }))
await p.evaluate(() => { const g = window.__game; g.auto = true; g.r.setAnimationLoop(null); window.run = (s, fn) => { const n = Math.round(s * 30); for (let i = 0; i < n; i++) { fn?.(i / 30); g.tick(1 / 30) } g.render() } })
for (const s of list) { if (only && !only.includes(s.n)) continue; try { const r = await p.evaluate((js, t, hud) => { const g = window.__game; const f = new Function('g', js)(g); document.querySelector('.hud').style.transition='none'; window.run(t ?? 1, typeof f === 'function' ? f : undefined); document.querySelector('.hud').style.opacity = hud === false ? '0' : ''; const i = g.info(); return `${i.mode} ${i.m}m pos ${i.pos} n${g.sub.near} calls ${i.calls} tris ${i.tris} ${i.cl} hp${i.hp} pw${i.pw} o2${i.o2} step${i.step} got ${i.got}` }, s.js ?? '', s.t, s.hud); await new Promise((r) => setTimeout(r, s.wait ?? 120)); await p.evaluate(() => window.__game.render()); await p.screenshot({ path: `${out}/${s.n}.jpg`, type: 'jpeg', quality: 86 }); console.log(s.n, r) } catch (e) { console.log(s.n, 'FAIL', e.message.slice(0, 500)) } }
await b.close()
