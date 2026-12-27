// 貼圖記憶體：攔住 WebGL 配置，加總真正佔用的大小。node tools/texmem.mjs <dist> [dist2…]（包 heavy.py）
import { createServer } from 'node:http'; import { readFileSync, existsSync, statSync } from 'node:fs'; import { join, extname } from 'node:path'; import puppeteer from 'puppeteer-core'
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.svg': 'image/svg+xml' }
for (const dist of process.argv.slice(2)) {
  const srv = createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = join(dist, u === '/' ? 'index.html' : u); if (!existsSync(f) || statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', MT[extname(f)] ?? 'application/octet-stream'); r.end(readFileSync(f)) }).listen(0); await new Promise(r => srv.once('listening', r))
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--mute-audio', '--ignore-gpu-blocklist', '--enable-gpu'] })
  try {
    const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true, isLandscape: true })
    await p.evaluateOnNewDocument(() => {
      const P = WebGL2RenderingContext.prototype, M = window.__TM = new Map(), cur = {}; let unit = 0; const at = P.activeTexture; P.activeTexture = function (u) { unit = u; return at.call(this, u) }; const bt = P.bindTexture; P.bindTexture = function (t, x) { cur[unit + ':' + t] = x; return bt.call(this, t, x) }; const dt = P.deleteTexture; P.deleteTexture = function (x) { M.delete(x); return dt.call(this, x) }
      const face = t => t >= 34069 && t <= 34074 ? 34067 : t, tex = t => cur[unit + ':' + face(t)]
      /* 每像素幾個位元組 */ const B = f => ({ 36492: 1, 36493: 1, 37808: 1, 37840: 1, 37492: .5, 37493: .5, 37496: 1, 37497: 1, 33777: .5, 33779: 1, 33776: .5, 35917: 1, 35919: 1, 35916: .5, 36196: .5, 33321: 1, 33323: 2, 34842: 8, 34836: 16, 33326: 4, 33328: 8, 33325: 2, 33327: 4, 33189: 2, 33190: 4, 36012: 4, 35056: 4, 35898: 4 })[f] ?? 4
      const put = (x, lv, n) => { if (!x) return; const q = M.get(x) ?? {}; q[lv] = n; M.set(x, q) }, full = (w, h, d, L, k) => { let n = 0; for (let i = 0; i < L; i++) n += Math.max(1, w >> i) * Math.max(1, h >> i) * d; return n * k }
      const s2 = P.texStorage2D; P.texStorage2D = function (t, L, f, w, h) { put(tex(t), 's', full(w, h, t === 34067 ? 6 : 1, L, B(f))); return s2.apply(this, arguments) }; const s3 = P.texStorage3D; P.texStorage3D = function (t, L, f, w, h, d) { put(tex(t), 's', full(w, h, d, L, B(f))); return s3.apply(this, arguments) }
      const i2 = P.texImage2D; P.texImage2D = function (t, l, f, w, h) { if (arguments.length > 6) put(tex(t), 'i' + t + ':' + l, w * h * B(f)); else { const im = arguments[5]; put(tex(t), 'i' + t + ':' + l, (im?.width ?? 0) * (im?.height ?? 0) * B(f)) } return i2.apply(this, arguments) }
      const c2 = P.compressedTexImage2D; P.compressedTexImage2D = function (t, l, f, w, h) { put(tex(t), 'i' + t + ':' + l, w * h * B(f)); return c2.apply(this, arguments) }; const gm = P.generateMipmap; P.generateMipmap = function (t) { const x = tex(t), q = x && M.get(x); if (q && !q.s) { let n = 0; for (const k in q) if (k.endsWith(':0')) n += q[k]; q.mip = n / 3 } return gm.call(this, t) }
    })
    await p.goto(`http://localhost:${srv.address().port}/?q=1`, { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.__game?.g, { timeout: 60000 }); await new Promise(r => setTimeout(r, 6000))
    const sum = () => p.evaluate(() => { const L = [...window.__TM.values()].map(q => Object.values(q).reduce((a, b) => a + b, 0)); return [(L.reduce((a, b) => a + b, 0) / 1048576).toFixed(1) + ' MB', L.length + ' 張', L.sort((a, b) => b - a).slice(0, 8).map(n => +(n / 1048576).toFixed(1)).join(' ')] })
    const out = [['首頁', ...await sum()]]; await p.evaluate(() => { __game.go(2) }); await new Promise(r => setTimeout(r, 5000)); out.push(['雨夜關', ...await sum()]); console.log(dist, out.map(o => o.join('　')).join('\n   '))
  } catch (e) { console.log(dist, '失敗', e.message) } finally { await b.close(); srv.close() }
}
