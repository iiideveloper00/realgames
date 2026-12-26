// 無頭 Chrome：直接從磁碟回應頁面請求，不需要開伺服器
import puppeteer from 'puppeteer-core'
import { readFileSync, existsSync } from 'node:fs'
import { extname, join } from 'node:path'
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.wasm': 'application/wasm', '.json': 'application/json', '.m4a': 'audio/mp4' }
export async function open(dir, path, { w = 844, h = 390, dpr = 2, touch = true, args = ['--use-angle=d3d11'] } = {}) {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 240000, args: [...args, '--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] })
  const p = await b.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: touch, hasTouch: touch, isLandscape: w > h })
  const errors = []; p.on('pageerror', (e) => errors.push('PAGE ' + String(e.message).slice(0, 700))); p.on('console', (m) => { if (['error', 'warn'].includes(m.type())) errors.push(m.type() + ' ' + m.text().slice(0, 900)) })
  await p.setRequestInterception(true); p.on('request', (r) => { const u = new URL(r.url()); if (u.host !== 'localhost:5999') return r.continue(); const f = join(dir, decodeURIComponent(u.pathname)); if (!existsSync(f)) { errors.push('404 ' + u.pathname); return r.respond({ status: 404, body: '' }) } const B = readFileSync(f), rg = /bytes=(\d+)-(\d*)/.exec(r.headers().range ?? ''); if (rg) { const a = +rg[1], z = rg[2] ? +rg[2] : B.length - 1; return r.respond({ status: 206, contentType: MIME[extname(f)] ?? 'application/octet-stream', headers: { 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${z}/${B.length}` }, body: B.subarray(a, z + 1) }) } r.respond({ status: 200, contentType: MIME[extname(f)] ?? 'application/octet-stream', headers: { 'Accept-Ranges': 'bytes' }, body: B }) })
  await p.goto('http://localhost:5999/' + path); return { b, p, errors }
}
export const wait = (ms) => new Promise((r) => setTimeout(r, ms))
