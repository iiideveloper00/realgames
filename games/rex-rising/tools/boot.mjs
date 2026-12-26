// 冷啟動時間花在哪：每次都用全新的瀏覽器資料夾（沒有著色器快取），等於第一次玩的人。node tools/boot.mjs [網址] [cost]
import puppeteer from 'puppeteer-core'
const URL_ = process.argv[2] ?? 'http://localhost:5315/', cost = process.argv[3] === 'cost'
async function one(name, w, h, rate, serial, url) {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] }), p = await b.newPage(); await p.setViewport({ width: w, height: h, isMobile: true, hasTouch: true }); const err = []; p.on('pageerror', (e) => err.push(String(e)))
  await p.evaluateOnNewDocument((serial) => {
    const L = window.__pg = [], G = WebGL2RenderingContext.prototype, src = new WeakMap(), sh = new WeakMap(), ss = G.shaderSource, at = G.attachShader, lk = G.linkProgram, gp = G.getProgramParameter
    G.shaderSource = function (s, t) { src.set(s, t); return ss.call(this, s, t) }; G.attachShader = function (p, s) { sh.set(p, [...(sh.get(p) ?? []), src.get(s) ?? '']); return at.call(this, p, s) }
    G.linkProgram = function (p) { const t = performance.now(); lk.call(this, p); const S = sh.get(p) ?? [], f = S[1] ?? '', nm = (f.match(/#define SHADER_NAME (.+)/) ?? [, '?'])[1] + (/uAlb/.test(f) ? '/地形' : /uDet|uSkin|furK/.test(f) ? '/龍' : /uFade/.test(S.join('')) ? '/植物' : '') + (/USE_SHADOWMAP/.test(f) ? '' : ''); if (serial) gp.call(this, p, this.LINK_STATUS); L.push([nm, Math.round(performance.now() - t), Math.round(t), f.length]) }
  }, serial)
  const c = await p.createCDPSession(); if (rate > 1) await c.send('Emulation.setCPUThrottlingRate', { rate }); const t = Date.now(); await p.goto(url, { waitUntil: 'domcontentloaded' }); await p.waitForFunction('window.__game?.ready', { timeout: 60000 }); const s = ((Date.now() - t) / 1000).toFixed(1)
  const r = await p.evaluate(() => [window.__prof ?? [], window.__pg, performance.getEntriesByType('resource').reduce((a, e) => a + e.encodedBodySize, 0) / 1048576]); console.log(`${name}：可按 ${s} 秒、${r[2].toFixed(1)} MB、著色器 ${r[1].length} 支`); console.log('  ' + r[0].map(([k, v]) => k + ' ' + v).join('、')); if (serial) console.log(r[1].sort((a, b) => b[1] - a[1]).slice(0, 40).map((q) => `  ${q[1]} ms @${q[2]} ${q[0]} ${q[3]}`).join('\n')); if (err.length) console.log('錯誤', err[0]); await b.close()
}
// 不帶網址時：先量 5315（dist），再量 5305（目前原始碼）
for (const u of process.argv[2] && process.argv[2] !== 'both' && !cost ? [URL_] : ['http://localhost:5315/', 'http://localhost:5305/']) { console.log('== ' + u); await one('一般', 844, 390, 1, false, u); await one('慢手機', 640, 360, 4, false, u) }
if (process.argv[3] === 'each') await one('逐支計時', 844, 390, 1, true, URL_)
