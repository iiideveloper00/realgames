// 無頭 Chrome 測試的共用底座：開一個本機靜態伺服器、開 Chrome（用獨立顯卡）、進到開頭畫面。
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import puppeteer from 'puppeteer-core'
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', mp3: 'audio/mpeg', wasm: 'application/wasm' }
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
export async function lab({ dir = 'dist-test', phone = true, dpr = 2.6, gl = [] } = {}) {
  const root = path.resolve(dir), net = { bytes: 0 }
  const srv = http.createServer((q, r) => { if (q.url === '/favicon.ico') { r.writeHead(204).end(); return } const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404).end(); return } const b = fs.readFileSync(f); net.bytes += b.length; r.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] ?? 'application/octet-stream' }).end(b) }).listen(0, '127.0.0.1')
  await new Promise((r) => srv.once('listening', r)); const url = `http://127.0.0.1:${srv.address().port}/`
  const br = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 600000, args: ['--use-angle=d3d11', '--mute-audio', '--ignore-gpu-blocklist', '--js-flags=--expose-gc', '--enable-precise-memory-info', ...gl] })
  const pg = await br.newPage(), errs = []
  pg.on('pageerror', (e) => errs.push(e.message + ' ' + (e.stack ?? '').split('\n')[1])); pg.on('console', (m) => ['error', 'warn'].includes(m.type()) && !/X4122/.test(m.text()) && errs.push(m.text())); pg.on('requestfailed', (r) => errs.push('fail ' + r.url()))
  await pg.emulate({ viewport: { width: 915, height: 412, deviceScaleFactor: dpr, isMobile: phone, hasTouch: phone, isLandscape: true }, userAgent: phone ? 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36' : 'Mozilla/5.0 (Windows NT 10.0) Chrome/140.0' })
  const cdp = await pg.createCDPSession()
  const boot = async (go = true) => { if (go) await pg.goto(url); await pg.waitForFunction(() => window.__game?.g.ready && document.querySelector('.title.on'), { timeout: 60000 }); await pg.evaluate(() => { window.G = window.__game; window.g = window.G.g }); await pg.waitForFunction(() => window.__pilot || !/test/.test(document.documentElement.dataset.m ?? 'test'), { timeout: 5000 }).catch(() => {}); await pg.evaluate(() => { window.P = window.__pilot }) }
  const close = async () => { await br.close(); srv.close() }
  return { url, pg, br, cdp, errs, net, boot, close }
}
