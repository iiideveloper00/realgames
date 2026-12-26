// 無頭瀏覽器：開頁面、跑一段腳本、截圖。用法 node tools/shot.mjs <腳本.mjs> [--url ...]
import puppeteer from 'puppeteer-core'
import { pathToFileURL } from 'node:url'
import { basename, resolve } from 'node:path'
// 可以一次給兩支腳本，會在同一個瀏覽器的兩個視窗裡同時跑。測試頁不接熱更新，改檔不會把它重新整理掉。
const url = process.env.URL_ ?? 'http://localhost:5310/', W = Number(process.env.W ?? 1200), H = Number(process.env.H ?? 554), D = Number(process.env.D ?? 1), touch = process.env.TOUCH === '1'
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 900000, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-background-timer-throttling', `--window-size=${W},${H}`] })
let code = 0
const run = async file => {
  const tag = process.argv.length > 3 ? '<' + basename(file, '.mjs') + '> ' : '', log = (...a) => console.log(tag + a.join(' ')), ctx = await b.createBrowserContext(), p = await ctx.newPage(); await p.setViewport({ width: W, height: H, deviceScaleFactor: D, isMobile: touch, hasTouch: touch })
  await p.evaluateOnNewDocument(() => { const W0 = window.WebSocket; window.WebSocket = class extends EventTarget { constructor() { super(); this.readyState = 0 } send() {} close() {} }; void W0 })
  const seen = new Map(); p.on('console', m => { const t = m.text(); if (['error', 'warn', 'warning'].includes(m.type())) { const k = t.slice(0, 700); seen.set(k, (seen.get(k) ?? 0) + 1); if (seen.get(k) === 1) log(`[${m.type()}]`, k) } }); let bad; const dead = new Promise((_, r) => { bad = r }); dead.catch(() => {})
  p.on('pageerror', e => { if (!process.env.KEEP) bad(new Error('頁面出錯，提早結束')); log('[pageerror]', String(e.stack ?? e).slice(0, 900)) }); p.on('requestfailed', r => log('[reqfail]', r.url(), r.failure()?.errorText)); p.on('response', r => { if (r.status() >= 400) log('[http]', r.status(), r.url()) })
  try { await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); const f = await import(pathToFileURL(resolve(file)).href); await Promise.race([dead, f.default({ p, b, log, shot: n => p.screenshot({ path: `shots/${n}.jpg`, type: 'jpeg', quality: 88 }), wait: ms => new Promise(r => setTimeout(r, ms)) })]) } catch (e) { log('[FAIL]', String(e.stack ?? e).slice(0, 1500)); code = 1; await p.screenshot({ path: 'shots/fail.jpg', type: 'jpeg' }).catch(() => {}) }
}
await Promise.all(process.argv.slice(2).map(run)); await b.close(); process.exit(code)
