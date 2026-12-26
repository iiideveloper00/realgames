// node tools/shot.mjs <腳本.json|->  ；腳本：[{name, js, wait}]  輸出到 shots/
import puppeteer from 'puppeteer-core'
import { readFileSync, mkdirSync } from 'node:fs'
const steps = JSON.parse(readFileSync(process.argv[2], 'utf8')), url = process.argv[3] ?? 'http://localhost:5306/', W = +(process.env.W ?? 1200), H = +(process.env.H ?? 540)
mkdirSync('shots', { recursive: true })
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] })
const p = await b.newPage(); await p.setViewport({ width: W, height: H, deviceScaleFactor: 1, hasTouch: true, isMobile: true, isLandscape: true })
const errs = []; p.on('pageerror', e => errs.push('ERR ' + e.message.slice(0, 600))); p.on('console', m => { if (['error', 'warn', 'warning'].includes(m.type())) errs.push(m.text().slice(0, 900)) })
await p.goto(url); try { await p.waitForFunction(() => window.__game?.ready, { timeout: 45000 }) } catch { console.log('NOT READY') }
for (const s of steps) { let r; try { r = await p.evaluate(s.js) } catch (e) { r = 'EX ' + e.message.slice(0, 300) } await new Promise(q => setTimeout(q, s.wait ?? 700)); if (s.name) await p.screenshot({ path: `shots/${s.name}.jpg`, type: 'jpeg', quality: 88 }); const i = await p.evaluate(s.after ?? 'JSON.stringify(window.__game?.info?.())').catch(e => e.message); console.log(s.name ?? '-', r ?? '', i) }
console.log([...new Set(errs)].slice(0, 12).join('\n')); await b.close()
