// 開場海報：把標題畫面（沒有介面）拍成 .shots/poster.png，再用 PIL 壓成 public/poster.webp。加 hq＝消防隊門口（poster2.webp，不放人和日期）
import puppeteer from 'puppeteer-core'
const hq = process.argv[2] === 'hq'
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] })
const p = await b.newPage({ type: 'window' }); await p.setViewport({ width: 1600, height: 660 }); await p.goto('http://localhost:5307/?fresh&t=2', { waitUntil: 'load' }); await p.waitForSelector('[data-a=go]', { timeout: 30000 }); await new Promise((r) => setTimeout(r, 2500))
if (hq) { await p.evaluate(() => { __game.save.best = { kitchen: { stars: 1, time: 60, saved: 1 } }; __game.title() }); await new Promise((r) => setTimeout(r, 3500)); await p.evaluate(() => { for (const q of __game.pals) q.p.g.visible = false; __game.pals = []; const B = __game.w.scene.getObjectByName('boards'); B.children[1].visible = B.children[2].visible = false }) }
await p.evaluate(() => { document.querySelector('#ui').style.display = 'none'; __game.mt = 0 }); await new Promise((r) => setTimeout(r, 120)); await p.screenshot({ path: hq ? '.shots/poster2.png' : '.shots/poster.png' }); await b.close()
