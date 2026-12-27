// 無頭測試共用：正式版靜態伺服器＋手機分頁
import { chromium } from 'playwright-core'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
export const KEY = 'wolf-winter.v1'
export async function lab(extra = []) {
  const root = path.resolve(process.env.DIST || 'dist'); const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.bin': 'application/octet-stream', '.wasm': 'application/wasm' }; const L = { bytes: 0, errs: [] }
  const sub = process.env.SUB || '/', host = sub === '/' ? null : `<!doctype html><link rel=icon href="data:,"><meta name=viewport content="width=device-width,initial-scale=1"><style>*{margin:0}iframe{border:0;width:100vw;height:100vh;display:block}</style><iframe id=f src="${sub}" allow="autoplay; fullscreen; vibrate"></iframe>`   // SUB=/play/wolf-winter/：放在子資料夾，根目錄是一頁內嵌框架
  const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (host && u === '/') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end(host) } if (!u.startsWith(sub)) { r.writeHead(404); return r.end() } const f = path.join(root, u.slice(sub.length - 1).replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end() } const b = fs.readFileSync(f); L.bytes += b.length; r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(b) }).listen(0)
  const exe = fs.readdirSync(process.env.LOCALAPPDATA + '/ms-playwright').filter((d) => /^chromium-\d+/.test(d)).sort().pop(); const base = `${process.env.LOCALAPPDATA}/ms-playwright/${exe}`; const bin = ['chrome-win64/chrome.exe', 'chrome-win/chrome.exe'].map((p) => `${base}/${p}`).find((p) => fs.existsSync(p))
  const br = await chromium.launch({ executablePath: bin, headless: true, args: [...(extra.some((q) => q.includes('use-angle')) ? [] : ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']), '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--enable-precise-memory-info', ...extra] })
  L.top = `http://localhost:${srv.address().port}/`; L.url = L.top.slice(0, -1) + sub; L.br = br
  /** 開一個乾淨的手機分頁（各自獨立的存檔） */
  L.open = async ({ w = 915, h = 412, dpr = 2, save = {}, raw = null, q = '', tier = 'high', hook = null } = {}) => {
    const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: true, hasTouch: true }); const pg = await ctx.newPage(); pg.on('pageerror', (e) => L.errs.push('頁面錯誤 ' + e.message + ' ' + (e.stack || '').split('\n')[1])); pg.on('console', (m) => { if (m.type() === 'error') L.errs.push(m.text().slice(0, 300)) }); pg.on('response', (r) => { if (r.status() >= 400) L.errs.push(r.status() + ' ' + r.url()) })
    if (hook) await pg.addInitScript(hook)
    await pg.addInitScript(([k, t]) => { if (!localStorage.getItem(k) && !localStorage.getItem('wolf-winter.v2')) localStorage.setItem(k, JSON.stringify(t)) }, [KEY, raw || { v: 1, m: 0, cp: 0, tier, ...save }])
    await pg.goto(L.url + q); await pg.waitForFunction('window.__game && __game.g.state === "title"', null, { timeout: 90000 }); await pg.waitForTimeout(900); return pg
  }
  L.raw = async (q, wait, w = 915, h = 412) => { const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); const pg = await ctx.newPage(); pg.on('pageerror', (e) => L.errs.push('頁面錯誤 ' + e.message)); pg.on('console', (m) => { if (m.type() === 'error') L.errs.push(m.text().slice(0, 300)) }); await pg.goto(L.url + q); await pg.waitForFunction(wait, null, { timeout: 90000 }); return pg }
  L.pool = async (n, jobs) => { const q = jobs.slice(); await Promise.all(Array.from({ length: n }, async () => { while (q.length) { const j = q.shift(); try { await j() } catch (e) { L.errs.push('測試中斷 ' + e.message.slice(0, 300)) } } })) }
  L.t0 = Date.now(); L.done = async () => { console.log(`用時 ${((Date.now() - L.t0) / 1000).toFixed(0)}s ・ ` + (L.errs.length ? '錯誤：\n' + [...new Set(L.errs)].join('\n') : '沒有錯誤')); await br.close(); srv.close() }
  return L
}
