// 無頭瀏覽器：開頁面、跑一段腳本、截圖。用法 node tools/shot.mjs <腳本.mjs> [--url ...]
import puppeteer from 'puppeteer-core'
import { pathToFileURL } from 'node:url'
import { basename, resolve } from 'node:path'
import { execSync } from 'node:child_process'
// IGPU=1：改用 Intel 內建顯示晶片（接近手機；請包在 tools/igpu.py 裡，同時間只能有一個在量）；UNCAP=1：不限格數
const luid = process.env.IGPU === '1' && execSync(`powershell -NoProfile -Command "(Get-ChildItem HKLM:/SOFTWARE/Microsoft/DirectX | Get-ItemProperty | ? { $_.Description -like 'Intel*' } | Sort LastSeen -Desc | Select -First 1).AdapterLuid"`).toString().trim()
// 可以一次給兩支腳本，會在同一個瀏覽器的兩個視窗裡同時跑。測試頁不接熱更新，改檔不會把它重新整理掉。
const url = process.env.URL_ ?? 'http://localhost:5310/', W = Number(process.env.W ?? 1200), H = Number(process.env.H ?? 554), D = Number(process.env.D ?? 1), touch = process.env.TOUCH === '1'
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 900000, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-background-timer-throttling', `--window-size=${W},${H}`, ...(luid ? ['--use-adapter-luid=0,' + luid] : []), ...(process.env.UNCAP === '1' ? ['--disable-frame-rate-limit', '--disable-gpu-vsync'] : [])] })
let code = 0
const run = async file => {
  const tag = process.argv.length > 3 ? '<' + basename(file, '.mjs') + '> ' : '', log = (...a) => console.log(tag + a.join(' ')), ctx = await b.createBrowserContext(), p = await ctx.newPage(); await p.setViewport({ width: W, height: H, deviceScaleFactor: D, isMobile: touch, hasTouch: touch })
  await p.evaluateOnNewDocument(() => { const W0 = window.WebSocket; window.WebSocket = class extends EventTarget { constructor() { super(); this.readyState = 0 } send() {} close() {} }; void W0 })
  // LINKS=1：整場記下「能操作的時候」才現編的著色器（跳關、過場、暫停、黑幕那一刻不算）
  if (process.env.LINKS) await p.evaluateOnNewDocument(() => { const L = window.__LK = []; let t0 = 0; const h = setInterval(() => { const G = window.__game; if (!G?.g?.booted) return; clearInterval(h); const e = G.w.engine, g = G.g, f = e.createEffect.bind(e), w = (o, k) => { const q = o[k].bind(o); o[k] = (...a) => { t0 = performance.now(); return q(...a) } }; w(g, 'restore'); w(g, 'startDay'); const M = Object.getPrototypeOf(G.w.terrain.meshes[0]), r0 = M.render; let cur = ''; M.render = function (...a) { cur = this.name + '/' + this.material?.name; return r0.apply(this, a) }; e.createEffect = (...a) => { const c = e._compiledEffects, n = Object.keys(c).length, r = f(...a); if (Object.keys(c).length > n) { const s = `${g.run?.d.type ?? g.step.id}/${g.mode}：${cur}`; if (!g.quiet && performance.now() - t0 > 900) L.push(s); else (L.q ??= {})[s] = (L.q[s] ?? 0) + 1 }; return r } }, 60) })
  const seen = new Map(); p.on('console', m => { const t = m.text(); if (['error', 'warn', 'warning'].includes(m.type())) { const k = t.slice(0, 700); seen.set(k, (seen.get(k) ?? 0) + 1); if (seen.get(k) === 1) log(`[${m.type()}]`, k) } }); let bad; const dead = new Promise((_, r) => { bad = r }); dead.catch(() => {})
  p.on('pageerror', e => { if (!process.env.KEEP) bad(new Error('頁面出錯，提早結束')); log('[pageerror]', String(e.stack ?? e).slice(0, 900)) }); p.on('requestfailed', r => log('[reqfail]', r.url(), r.failure()?.errorText)); p.on('response', r => { if (r.status() >= 400) log('[http]', r.status(), r.url()) })
  try { await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); const f = await import(pathToFileURL(resolve(file)).href); await Promise.race([dead, f.default({ p, b, log, shot: n => p.screenshot({ path: `shots/${n}.jpg`, type: 'jpeg', quality: 88 }), wait: ms => new Promise(r => setTimeout(r, ms)) })]) } catch (e) { log('[FAIL]', String(e.stack ?? e).slice(0, 1500)); code = 1; await p.screenshot({ path: 'shots/fail.jpg', type: 'jpeg' }).catch(() => {}) }
  if (process.env.LINKS) log('遊玩中現編', await p.evaluate(() => JSON.stringify(window.__LK ?? '沒有掛上') + '　換場時 ' + JSON.stringify(window.__LK?.q ?? {})).catch(e => e.message))
}
await Promise.all(process.argv.slice(2).map(run)); await b.close(); process.exit(code)
