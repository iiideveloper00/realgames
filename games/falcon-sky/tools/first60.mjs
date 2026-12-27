// 第一次玩的人：清掉存檔，從首頁按起飛，在第 3、10、20、40、60 秒各截一張。
// still＝完全不碰；follow＝只照畫面上的手指做（真的觸控，不讀遊戲內部）；ring＝第一次遇到盤旋時照做；wrong＝一直往反方向推（示範要跟著手指走；45 秒後由遊戲帶過去，不可以記成學會）。
// python ../_shared/heavy.py -- node tools/first60.mjs [dist] [still,follow,ring]　→ shots/f60_*.jpg，再 python tools/first60.py 拼圖
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), DIST = path.resolve(ROOT, process.argv[2] ?? 'dist'), WHO = (process.argv[3] ?? 'still,follow,ring').split(','), sleep = ms => new Promise(r => setTimeout(r, ms))
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.bin': 'application/octet-stream', '.m4a': 'audio/mp4', '.png': 'image/png' }
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
let bad = 0
for (const who of WHO) {
  const p = await b.newPage(), err = []; p.on('pageerror', e => err.push(String(e))); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 1.35, isMobile: true, hasTouch: true, isLandscape: true }); await p.setRequestInterception(true)
  p.on('request', r => { const u = new URL(r.url()); if (u.protocol === 'data:' || u.protocol === 'blob:') return r.continue(); const n = decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname), f = path.join(DIST, n); if (!fs.existsSync(f)) return r.respond({ status: 404, body: '' }); r.respond({ status: 200, contentType: MIME[path.extname(f)] ?? 'application/octet-stream', body: fs.readFileSync(f) }) })
  if (who === 'ring') await p.evaluateOnNewDocument(() => localStorage.setItem('falcon-sky-lab', '{"v":2,"mission":8,"stage":8,"prey":40,"pts":30,"days":9,"tips":255,"stars":[7,7,7,7,7,7,7,7]}')); else await p.evaluateOnNewDocument(() => localStorage.clear())   // 同一個瀏覽器共用存檔，每輪都要從零開始
  await p.goto('https://app.local/?lab=1', { waitUntil: 'load' }); await p.waitForFunction('window.__game && window.__game.ready && !document.getElementById("load")', { timeout: 60000 }); await sleep(900)
  const shot = n => p.screenshot({ path: path.join(ROOT, `shots/f60_${who}_${n}.jpg`), type: 'jpeg', quality: 82 }); await shot('00')
  const go = await p.evaluate(() => { const r = document.querySelector('.bt.main').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }); await p.touchscreen.tap(...go); const t0 = Date.now(), log = []; let last = '', stop = false
  const see = () => p.evaluate(() => { const t = document.getElementById('teach'), on = t.classList.contains('on') && !document.getElementById('hud').classList.contains('hide'), k = [...t.classList].find(c => /^(steer|push|tuck|brake|release)$/.test(c)), r = t.getBoundingClientRect(), s = getComputedStyle(t); return on ? { k, x: r.x, y: r.y, dx: parseFloat(s.getPropertyValue('--x')) || 0, dy: parseFloat(s.getPropertyValue('--y')) || 0 } : null })
  const play = (async () => {
    if (who === 'still') return
    if (who === 'wrong') { for (let n = 0; !stop; n++) { const f = await p.touchscreen.touchStart(330, 200 + n % 3 * 60); for (let i = 1; i <= 6; i++) { await f.move(330 - 10 * i, 200 + n % 3 * 60); await sleep(16) } await sleep(4200); await f.end(); await sleep(300) } return }
    while (!stop) { const g = await see(); if (!g) { await sleep(120); continue } const key = g.k + (g.k === 'push' ? `${g.dx},${g.dy}` : ''); if (key !== last) { last = key; log.push(`${((Date.now() - t0) / 1000).toFixed(0)}s ${key}`) }
      if (g.k === 'tuck' || g.k === 'brake') { const f = await p.touchscreen.touchStart(g.x, g.y); await sleep(g.k === 'tuck' ? 2200 : 300); await f.end(); await sleep(250) }
      else { const dx = g.k === 'steer' ? 60 : g.dx, dy = g.k === 'steer' ? 0 : g.dy, f = await p.touchscreen.touchStart(g.x, g.y); for (let i = 1; i <= 6; i++) { await f.move(g.x + dx * i / 6, g.y + dy * i / 6); await sleep(16) } await sleep(1100); await f.end(); await sleep(250) } }
  })().catch(e => err.push(String(e)))
  for (const s of [3, 10, 20, 40, 60]) { await sleep(Math.max(0, s * 1000 - (Date.now() - t0))); await shot(String(s).padStart(2, '0')); const q = await p.evaluate(() => [window.__game.sim.mi, window.__game.sim.phase, window.__game.sim.cur.id, document.getElementById('teach').className]); log.push(`［${s}s ${q.join(' ')}］`); const led = who === 'wrong' && s === 60   // 一直推錯：四十五秒後要被帶過去，但不記成學會
    if ((who === 'still' || who === 'wrong') && (q[1] !== 'fly' || (q[2] === 'steer') === led || !q[3].startsWith('on'))) bad++ }
  stop = true; await play; const q = await p.evaluate(() => Object.keys(window.__game.save.cnt).filter(k => k.startsWith('m_')).map(k => k.slice(2))); console.log(`${who}：${log.join(' → ')}｜學會 ${q.join('、') || '（沒有）'}｜錯誤 ${err.length} ${err[0] ?? ''}`); if (err.length || who === 'follow' && q.length < 3 || (who === 'still' || who === 'wrong') && q.length) bad++; await p.close()
}
console.log(bad ? `沒過 ${bad}` : '通過'); await Promise.race([b.close(), sleep(3000)]); process.exit(bad ? 1 : 0)
