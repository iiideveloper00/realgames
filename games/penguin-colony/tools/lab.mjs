// 實驗台截圖：node tools/lab.mjs [場景…]  → artifacts/lab/<場景>.jpg；--sheet 併成一張
import { build } from 'esbuild'
import puppeteer from 'puppeteer-core'
import { readFileSync, existsSync, mkdirSync } from 'node:fs'
import { extname, join } from 'node:path'
const R = join(import.meta.dirname, '..'), O = join(R, 'artifacts/lab'); mkdirSync(O, { recursive: true })
const L = process.argv.slice(2).filter((a) => a[0] !== '-')
const js = (await build({ entryPoints: [join(R, 'src/dev/lab.ts')], bundle: true, format: 'esm', write: false, define: { 'import.meta.env.PROD': 'false' }, logLevel: 'error' })).outputFiles[0].text
const M = { '.webp': 'image/webp', '.js': 'text/javascript', '.html': 'text/html' }
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio'] }), kill = setTimeout(() => { console.log('逾時'); b.process()?.kill(); process.exit(3) }, 90000)
const p = await b.newPage(); await p.setViewport({ width: +(process.env.W ?? 915), height: +(process.env.H ?? 412), deviceScaleFactor: 1.6 }); const errs = new Set(); p.on('console', (m) => ['error', 'warn', 'warning'].includes(m.type()) && errs.add(m.text().slice(0, 700))); p.on('pageerror', (e) => errs.add(String(e.stack ?? e).slice(0, 700)))
await p.setRequestInterception(true); p.on('request', (r) => { const u = new URL(r.url()); if (u.pathname === '/') return r.respond({ contentType: 'text/html', body: '<!doctype html><style>*{margin:0}canvas{width:100vw;height:100vh;display:block}</style><canvas></canvas><script type=module src=/lab.js></script>' }); if (u.pathname === '/lab.js') return r.respond({ contentType: 'text/javascript', body: js }); const f = join(R, 'public', u.pathname); existsSync(f) ? r.respond({ contentType: M[extname(f)] ?? 'application/octet-stream', body: readFileSync(f) }) : r.respond({ status: 404, body: '' }) })
await p.goto('http://localhost:5998/'); await p.waitForFunction('window.ok', { timeout: 15000 }).catch(() => {})
for (const n of L) { try { const t = Date.now(), s = await p.evaluate((n) => window.lab(n), n); await p.screenshot({ path: join(O, n + '.jpg'), type: 'jpeg', quality: 88 }); console.log(n, Date.now() - t + 'ms', s) } catch (e) { console.log(n, '失敗', String(e.message).slice(0, 400)) } }
for (const e of errs) console.log('!!', e); clearTimeout(kill); await b.close()
