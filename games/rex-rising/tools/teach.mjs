// 操作教學驗收：清掉存檔，從首頁開始，只照著畫面上那隻手指做（看到才動、慢一拍），不看任何說明。
// node tools/teach.mjs <網址> <截圖資料夾> [秒數=60] [慢幾拍毫秒=900]
import puppeteer from 'puppeteer-core'; import fs from 'fs'
const URL_ = process.argv[2] ?? 'http://localhost:5315/', out = process.argv[3] ?? '.shots/teach', LEN = +(process.argv[4] ?? 60), LAG = +(process.argv[5] ?? 900), W = +(process.env.W ?? 844), HH = +(process.env.H ?? 390); fs.mkdirSync(out, { recursive: true })
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] }), p = await b.newPage(); await p.setViewport({ width: W, height: HH, isMobile: true, hasTouch: true, deviceScaleFactor: 1.5 })
const err = []; p.on('pageerror', (e) => err.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') err.push(m.text()) }); const J = (s) => p.evaluate(s), nap = (t) => new Promise((r) => setTimeout(r, t)), T = p.touchscreen
await p.goto(URL_ + '?q=mid', { waitUntil: 'domcontentloaded' }); await J('localStorage.clear()'); await p.reload({ waitUntil: 'domcontentloaded' }); const t0 = Date.now(), sec = () => (Date.now() - t0) / 1000
const at = [3, 10, 20, 40, 60].filter((t) => t <= LEN), log = []; let th = null, seen = '', since = 0, last = 0, lastS = 0
// 畫面上手指現在演什麼（只看畫面，不讀關卡內容）
const look = () => J("(() => { const G = window.__game; if (!G) return null; const h = G.g.coach.hand; return { on: h.on && getComputedStyle(document.querySelector('#hand')).display !== 'none', how: h.how, x: h.x, y: h.y, dx: h.dx, dy: h.dy, op: G.g.coach.op, lock: G.g.lock, mark: document.querySelector('#mark').style.opacity === '1', stick: +getComputedStyle(document.querySelector('#stick')).opacity } })()")
const lift = async () => { if (th) { await th.end(); th = null } }
let drag = null, until = 0; const ops = new Set()
if (process.env.CP) { await p.waitForFunction('window.__game?.ready', { timeout: 60000 }); await J(`(() => { const G = window.__game; Object.assign(G.save, { cp: 14, done: true, far: true, hatched: true, tut: ${process.env.TUT ?? '{ start: 1, move: 3, look: 1, bite: 3 }'} }); ${process.env.CP.startsWith('h:') ? `G.hunt({ ...G.free('${process.env.CP.split(':')[1]}'), goal: '${process.env.CP.split(':')[2]}', goal2: undefined, sky: 'day', seed: 1 }, 1)` : `G.jump(${process.env.CP})`} })()`) }
while (sec() < LEN + 0.6) {
  const s = await look(), t = sec(); if (at.length && t >= at[0]) { const k = at.shift(); await p.screenshot({ path: `${out}/${String(k).padStart(2, '0')}s.jpg`, type: 'jpeg', quality: 86 }); log.push(`第 ${k} 秒：手指 ${s?.on ? s.how + '／' + s.op : '沒有'}${th ? '（玩家正推著搖桿）' : ''} 標記 ${s?.mark ? '有' : '沒有'} 搖桿底圈 ${s?.stick ?? '-'}`) }
  if (!s) { await nap(60); continue } const key = s.on ? s.op + s.how : ''; if (key !== seen) { seen = key; since = Date.now(); if (key) log.push(`${t.toFixed(1)} 出現 ${s.op}`); if (key && !ops.has(s.op)) { ops.add(s.op); await nap(520); await p.screenshot({ path: `${out}/op_${s.op}.jpg`, type: 'jpeg', quality: 80 }) } }
  if (s.on && Date.now() - since > LAG) {
    if (s.how === 'tap' || s.how === 'mash') { if (Date.now() - last > (s.how === 'mash' ? 130 : 700)) { last = Date.now(); /* 左手推著的時候，右手直接去按 */ const f = await T.touchStart(s.x, s.y); await nap(50); await f.end(); if (th) until = Date.now() + 900 } }
    else if (s.how === 'drag') { /* 照箭頭方向推；推一段就放開，看手指怎麼說 */ if (!th) th = await T.touchStart(s.x, s.y); drag = [s.x + s.dx * 1.2, s.y + s.dy * 1.2]; await th.move(...drag); until = Date.now() + 1500 }
    else if (s.how === 'rest') { await lift(); drag = null }
    else if (s.how === 'swipe') { const f = await T.touchStart(s.x - 60, s.y); for (let i = 1; i <= 8; i++) { await f.move(s.x - 60 + i * 15, s.y); await nap(16) } await f.end() }
  }
  if (th && drag && Date.now() > until) { /* 推著的時候沒有手指可看，就照橘色標記的方向繼續走；走一段放開 */ const d = await J("(() => { const m = document.querySelector('#mark'); if (m.style.opacity !== '1') return null; const r = m.querySelector('.ar').getBoundingClientRect(); return [r.left + 13 - innerWidth / 2, r.top + 13 - innerHeight * 0.62] })()"); if (d && Date.now() < until + 5000) { const l = Math.hypot(...d) || 1, [bx, by] = await J('__game.g.hud.base'); const R = await J("document.querySelector('#stick').classList.contains('soft')") ? 26 : 60; await th.move(bx + d[0] / l * R, by + d[1] / l * R) } else { await lift(); drag = null } }
  await nap(40)
}
await lift(); console.log(log.join('\n')); console.log('學會了：', await J("Object.keys(__game.save.tut ?? {}).join(' ')"), '｜關卡', await J('__game.m.cp'), '｜零嘴', await J('__game.g.snacks'), '｜錯誤', err.length, err.slice(0, 3).join(' | ')); await b.close()
