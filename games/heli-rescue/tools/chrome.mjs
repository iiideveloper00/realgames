// 無頭 Chrome：直接從磁碟回應頁面請求，不需要開伺服器
import puppeteer from 'puppeteer-core'
import { readFileSync, existsSync } from 'node:fs'
import { extname, join } from 'node:path'
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.wasm': 'application/wasm', '.json': 'application/json', '.m4a': 'audio/mp4' }
export async function open(dir, path, { w = 844, h = 390, dpr = 2, touch = true, args = ['--use-angle=d3d11'], /* 假裝這個檔案載不到 */ deny, /* false：和玩家一樣，測試入口碰不到正式存檔 */ own = true, browser, noLocks = false } = {}) {
  const b = browser ?? await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 240000, args: [...args, '--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] })
  const p = await b.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: dpr, isMobile: touch, hasTouch: touch, isLandscape: w > h })
  const errors = []; p.on('pageerror', (e) => errors.push('PAGE ' + String(e.message).slice(0, 700))); p.on('console', (m) => { if (['error', 'warn'].includes(m.type())) errors.push(m.type() + ' ' + m.text().slice(0, 900)) })
  await p.setRequestInterception(true); p.on('request', (r) => { const u = new URL(r.url()); if (u.host !== 'localhost:5999') return r.continue(); if (deny?.(u.pathname)) return r.respond({ status: 404, contentType: 'text/html', body: '<h1>404</h1>' }); const f = join(dir, decodeURIComponent(u.pathname)); if (!existsSync(f)) { errors.push('404 ' + u.pathname); return r.respond({ status: 404, body: '' }) } const B = readFileSync(f), rg = /bytes=(\d+)-(\d*)/.exec(r.headers().range ?? ''); if (rg) { const a = +rg[1], z = rg[2] ? +rg[2] : B.length - 1; return r.respond({ status: 206, contentType: MIME[extname(f)] ?? 'application/octet-stream', headers: { 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${z}/${B.length}` }, body: B.subarray(a, z + 1) }) } r.respond({ status: 200, contentType: MIME[extname(f)] ?? 'application/octet-stream', headers: { 'Accept-Ranges': 'bytes' }, body: B }) })
  // 僅限本工具啟動的獨立設定檔。重載前後都讀寫同一份樣本，不改遊戲入口權限。
  if (noLocks) await p.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'locks', { value: undefined })
    Object.defineProperty(window, 'indexedDB', { value: undefined })
  })
  if (own) await p.evaluateOnNewDocument(() => {
    const proto = Storage.prototype
    for (const method of ['getItem', 'setItem', 'removeItem']) {
      const original = proto[method]
      proto[method] = function (key, ...args) {
        const k = key === 'heli-rescue-test' ? 'heli-rescue-v1' : key
        return original.call(this, k.startsWith('heli-rescue-') ? 'fixture:' + k : k, ...args)
      }
    }
  })
  await p.goto('http://localhost:5999/' + path); return { b, p, errors }
}
export const wait = (ms) => new Promise((r) => setTimeout(r, ms))

export async function measureQuality(p, q) {
  await p.evaluate(async q => {
    Object.assign(__save, { quality: q, res: 1, auto: 0, eco: false })
    if (!await __store()) throw Error('測試畫質寫入失敗')
  }, q)
  await p.reload()
  await p.waitForFunction(() => window.__ready && __game.mode === 'title', { timeout: 60000 })
  await p.evaluate(q => {
    const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (matchMedia('(pointer:coarse)').matches && Math.min(screen.width,screen.height) < 600)
    const tier = q === 'auto' ? (mobile ? (navigator.deviceMemory ?? 6) >= 6 ? 1 : 0 : 2) : q
    const g = __game, ratio = Math.max(.6, Math.min(devicePixelRatio, [1, 1.35, 1.75][tier]))
    if (__save.quality !== q || g.tier !== tier || !Number.isFinite(ratio) || Math.abs(g.ratio - ratio) > .005 ||
        Math.abs(g.engine.getRenderWidth() - innerWidth * ratio) > 2 ||
        Math.abs(g.engine.getRenderHeight() - innerHeight * ratio) > 2)
      throw Error('畫質或解析度不符 Q' + q + ' ' + JSON.stringify(g.stats()))
  }, q)
}
