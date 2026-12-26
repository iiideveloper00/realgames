// 救出貓狗的過程連拍（真的時間在跑，不快轉）：抱著、放下、跑過去、坐好，再把阿嬤也救出來。
// node tools/pet.mjs http://localhost:5317/ [寬x高]   → .shots/round/pet_*.png
import puppeteer from 'puppeteer-core'
const [url = 'http://localhost:5317/', size = '844x390'] = process.argv.slice(2), [W, H] = size.split('x').map(Number), w = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] })
const p = await b.newPage(), bad = []; p.on('pageerror', (e) => bad.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') bad.push(m.text().slice(0, 200)) })
await p.setViewport({ width: W, height: H, deviceScaleFactor: 1, isMobile: true, hasTouch: true, isLandscape: true }); await p.goto(url + '?fresh&t=1', { waitUntil: 'load' }); await p.waitForFunction("window.__game?.mode==='title'||window.__game?.mode==='menu'", { timeout: 60000 })
await p.evaluate(async () => { const g = __game; g.save.best = {}; g.idle = () => {}; g.start(g.nextJob(), true) }); await p.waitForFunction("__game.mode==='play'", { timeout: 60000 }); await w(1500)
const st = () => p.evaluate(() => { const R = __game.run, c = R.vics.find((v) => v.who === 'cat'), o = c.p.g.position, d = Math.hypot(o.x - R.p.x, o.z - R.p.z); return `${c.state} 在(${o.x.toFixed(1)},${o.y.toFixed(2)},${o.z.toFixed(1)}) 離玩家 ${d.toFixed(1)}m 放大 ${c.p.g.scale.x.toFixed(2)} 在 ${c.by?.who ?? '-'} 身邊 頭燈 ${__game.w.lamp.intensity.toFixed(1)}` })
const shot = async (n) => { const s = await st(); await p.screenshot({ path: `.shots/round/pet_${W}_${n}.png` }); console.log(n, s) }
const take = (who) => p.evaluate((who) => { const R = __game.run, v = R.vics.find((q) => q.who === who); R.p.x = v.x; R.p.z = v.z; R.lift(v) }, who), give = () => p.evaluate(() => { const R = __game.run; R.p.x = 5.6; R.p.z = 17.2; R.p.yaw = 3.14; if (R.carry) R.deliver() })
await take('cat'); await w(900); await shot('1抱著'); await give(); for (const [n, t] of [['2剛放下', 40], ['3跑', 250], ['4快到', 300], ['5坐好', 900]]) { await w(t); await shot(n) }
await take('ama'); await w(700); await give(); await w(500); await shot('6阿嬤出來'); await w(1500); await shot('7在腿上'); await p.evaluate(() => { const R = __game.run, a = R.vics.find((v) => v.who === 'ama').p.g; R.p.x = a.position.x + Math.sin(a.rotation.y) * 2; R.p.z = a.position.z + Math.cos(a.rotation.y) * 2; R.p.yaw = a.rotation.y; R.p.pitch = -0.4 }); await w(400); await shot('8近看')
console.log('錯誤', bad.length, bad.slice(0, 3).join('｜')); await b.close()
