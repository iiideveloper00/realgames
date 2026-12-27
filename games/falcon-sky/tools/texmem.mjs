// 貼圖實際佔多少顯示記憶體：python ../_shared/heavy.py -- node tools/texmem.mjs <dist> [另一個 dist…]
// 攔下建貼圖的呼叫，照格式算位元組（含縮圖層）；畫面緩衝與影子圖另外算。每個版本：首頁停好 → 第五章 → 回報。
import fs from 'node:fs'
import path from 'node:path'
import puppeteer from 'puppeteer-core'
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.m4a': 'audio/mp4', '.wasm': 'application/wasm' }
const one = async D => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--disable-background-timer-throttling'], protocolTimeout: 90000 })
  try {
    const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 1.5, hasTouch: true, isMobile: true }); await p.setRequestInterception(true)
    p.on('request', r => { const u = new URL(r.url()); if (u.host !== 'app.local') return r.continue(); const f = path.join(D, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)); if (!fs.existsSync(f)) return r.respond({ status: 404, body: '' }); r.respond({ status: 200, contentType: MIME[path.extname(f)] ?? 'application/octet-stream', body: fs.readFileSync(f) }) })
    await p.evaluateOnNewDocument(() => {
      const P = WebGL2RenderingContext.prototype, B = new Map(), RT = new Set(); window.__tex = [B, RT]
      const bpp = f => ({ 0x8058: 4, 0x8C43: 4, 0x881A: 8, 0x8814: 16, 0x822D: 2, 0x822F: 4, 0x822E: 4, 0x8229: 1, 0x822B: 2, 0x8C3A: 4, 0x81A5: 2, 0x81A6: 4, 0x8CAC: 4, 0x88F0: 4, 0x1908: 4, 0x1907: 4, 0x8051: 4, 0x8C41: 4, 0x1902: 4, 0x83F0: .5, 0x83F1: .5, 0x8C4C: .5, 0x8C4D: .5, 0x8DBB: .5, 0x9274: .5, 0x9278: 1 })[f] ?? 1   // 其餘壓縮格式（BC3／BC5／BC7／ASTC 4x4）都是 1
      const at = (g, t) => g.getParameter(t === g.TEXTURE_CUBE_MAP || t > 0x8514 && t < 0x851B ? g.TEXTURE_BINDING_CUBE_MAP : t === g.TEXTURE_3D ? g.TEXTURE_BINDING_3D : t === g.TEXTURE_2D_ARRAY ? g.TEXTURE_BINDING_2D_ARRAY : g.TEXTURE_BINDING_2D)
      const wrap = (k, fn) => { const o = P[k]; P[k] = function (...a) { try { fn(this, ...a) } catch { } return o.apply(this, a) } }
      wrap('texStorage2D', (g, t, n, f, w, h) => { let s = 0; for (let i = 0; i < n; i++) s += Math.max(1, w >> i) * Math.max(1, h >> i); B.set(at(g, t), [s * bpp(f) * (t === g.TEXTURE_CUBE_MAP ? 6 : 1), w, h, f.toString(16)]) })
      wrap('texStorage3D', (g, t, n, f, w, h, d) => { let s = 0; for (let i = 0; i < n; i++) s += Math.max(1, w >> i) * Math.max(1, h >> i) * d; B.set(at(g, t), [s * bpp(f), w, h, f.toString(16)]) })
      wrap('texImage2D', (g, t, l, f, w, h) => { if (typeof h !== 'number' || h > 60000) return; const k = at(g, t), o = l ? B.get(k)?.[0] ?? 0 : 0; B.set(k, [o + w * h * bpp(f), l ? B.get(k)?.[1] : w, l ? B.get(k)?.[2] : h, f.toString(16)]) })
      wrap('framebufferTexture2D', (g, a, c, d, t) => t && RT.add(t)); wrap('framebufferTextureLayer', (g, a, c, t) => t && RT.add(t)); wrap('deleteTexture', (g, t) => B.delete(t))
    })
    await p.goto('https://app.local/', { waitUntil: 'load' }); await p.waitForFunction('window.__game && window.__game.ready && window.__game.stage.full !== false', { timeout: 60000 })
    const read = () => p.evaluate(() => { const [B, RT] = window.__tex; let a = 0, c = 0, n = 0; const L = []; for (const [t, v] of B) if (RT.has(t)) c += v[0]; else { a += v[0]; n++; L.push(v) } return { mb: +(a / 1048576).toFixed(1), n, rt: +(c / 1048576).toFixed(1), top: L.sort((x, y) => y[0] - x[0]).slice(0, 6).map(v => `${v[1]}x${v[2]} ${v[3]} ${(v[0] / 1048576).toFixed(1)}`) } })
    await new Promise(r => setTimeout(r, 2500)); const t = await read(); await p.evaluate('window.__game.start(5)'); await new Promise(r => setTimeout(r, 6000)); const c = await read()
    return `${D}\n  首頁：貼圖 ${t.n} 張 ${t.mb} MB，畫面緩衝 ${t.rt} MB\n  第六章：貼圖 ${c.n} 張 ${c.mb} MB，畫面緩衝 ${c.rt} MB\n  最大的：${c.top.join('、')}`
  } finally { await b.close() }
}
for (const r of await Promise.allSettled(process.argv.slice(2).map(one))) console.log(r.status === 'fulfilled' ? r.value : 'ERR ' + r.reason?.message)
