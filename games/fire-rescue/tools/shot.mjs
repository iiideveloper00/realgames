// 截圖：node tools/shot.mjs 名稱 "查詢字串" [等待毫秒] [寬x高] [eval]；多組用 --- 分隔，共用一個瀏覽器
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
mkdirSync('.shots', { recursive: true })
const sets = []; let c = []; for (const a of process.argv.slice(2)) if (a === '---') { sets.push(c); c = [] } else c.push(a); sets.push(c)
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] })
await Promise.all(sets.map(async ([name, qs = '', wait = '2500', size = '844x390', ev]) => {
  const p = await b.newPage(), [w, h] = size.split('x').map(Number); const log = []
  p.on('console', (m) => { if (['error', 'warn'].includes(m.type())) log.push(m.text().slice(0, 1500)) }); p.on('pageerror', (e) => log.push('PAGEERR ' + e.message + (e.stack || '').slice(0, 300)))
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: true, hasTouch: true, isLandscape: w > h })
  await p.goto('http://localhost:5307/?' + qs, { waitUntil: 'load' }); await p.waitForFunction("window.__game?.mode==='title'||location.search.includes('view')", { timeout: 30000 }); await p.bringToFront(); await new Promise((r) => setTimeout(r, +wait))
  if (ev) { console.log(name, 'eval', JSON.stringify(await p.evaluate(ev))); await new Promise((r) => setTimeout(r, 600)) } 
  await p.screenshot({ path: `.shots/${name}.png` }); console.log(name, JSON.stringify(await p.evaluate(() => window.__game?.stats?.()).catch(() => null)), log.slice(0, 5).join('\n')); await p.close()
}))
await b.close()
