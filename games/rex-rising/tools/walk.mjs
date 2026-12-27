// 走路連拍，修前修後對照用。拍法照 _shared/review/tools/rex_walk.mjs（同視窗、同裁切、每 90 毫秒一格），幼龍從破殼開始走，少年與成年直接跳到那一關。
// node tools/walk.mjs <網址> <輸出夾>
import puppeteer from 'puppeteer-core'; import fs from 'fs'
const [, , url, out] = process.argv, sleep = (ms) => new Promise((r) => setTimeout(r, ms)); fs.mkdirSync(out, { recursive: true })
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
const p = await b.newPage(), err = []; p.on('pageerror', (e) => err.push(String(e))); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 1, isMobile: true, hasTouch: true }); const J = (s) => p.evaluate(s), play = () => p.waitForFunction('window.__game?.g.playing && !__game.g.lock', { timeout: 40000 }).catch(() => console.log('沒等到能操作'))
await p.goto(url, { waitUntil: 'load' }); await J('localStorage.clear()'); await p.reload({ waitUntil: 'load' }); await p.waitForFunction('window.__game?.ready', { timeout: 60000 }); await sleep(500)
const shoot = async (tag, n, gap) => { for (let i = 0; i < n; i++) { await p.screenshot({ path: `${out}/${tag}_${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 82, clip: { x: 237, y: 50, width: 440, height: 330 } }); await sleep(gap) } }
for (const k of ['baby', 'juv', 'adult']) {
  if (k === 'baby') { const r = await J("(() => { const r = document.querySelector('#start').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })()"); await p.touchscreen.tap(...r); await sleep(2500); for (let i = 0; i < 6; i++) { await p.touchscreen.tap(457, 230); await sleep(700) } } else await J(`__game.jump(${k === 'juv' ? 4 : 6})`)
  await sleep(600); await play(); await sleep(500); await J("__game.g.invuln = 1e9; document.querySelector('#hud').style.opacity = 0; document.querySelector('#hand')?.style.setProperty('visibility', 'hidden')")
  const t = await p.touchscreen.touchStart(150, 300); await sleep(100); await t.move(150, 240); await sleep(1500); await shoot(`${k}_fwd`, 10, 90); await t.move(210, 300); await sleep(1200); await shoot(`${k}_side`, 10, 90); await t.move(150, 360); await sleep(900); await shoot(`${k}_back`, 10, 90); await t.end()
}
console.log(out, '錯誤', err.length, err.slice(0, 2).join(' | ')); await Promise.race([b.close(), sleep(3000)]); process.exit(0)
