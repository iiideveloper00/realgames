// 自動遊玩：在真的遊戲裡找路、開門、滅火、救人，驗證每個任務都能完成。
// node tools/bot.mjs 任務索引 [倍速] [畫質] [截圖秒數,...]
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
mkdirSync('.shots', { recursive: true })
const jobs = []; { let c = []; for (const a of process.argv.slice(2)) if (a === '---') { jobs.push(c); c = [] } else c.push(a === '-' ? '' : a); jobs.push(c) }
const t00 = Date.now(); const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] })
await Promise.all(jobs.map(async ([mi = '0', sp = '6', tier = '0', shots = '', extra = '']) => {
  const p = await b.newPage(), log = []; p.on('console', (m) => { if (m.type() === 'error') log.push(m.text().slice(0, 300)); if (m.text().startsWith('BOT')) console.log(`[${mi}]`, m.text()) }); p.on('pageerror', (e) => log.push('PAGEERR ' + e.message + (e.stack || '').slice(0, 400)))
  await p.setViewport({ width: 844, height: 390, deviceScaleFactor: 1, isMobile: true, hasTouch: true, isLandscape: true }); await p.goto('http://localhost:5307/?fresh&t=' + tier, { waitUntil: 'load' }); await p.waitForFunction("window.__game?.mode==='title'||location.search.includes('view')", { timeout: 30000 }); await new Promise((r) => setTimeout(r, 1500))
  const S = shots ? shots.split(',').map(Number) : []; await p.exposeFunction('botShot', async (n) => { await p.screenshot({ path: `.shots/bot${mi}_${n}.png` }) })
  const r = await p.evaluate(async (mi, sp, S, extra) => { const { MISSIONS } = await import('/src/missions.ts'), { autoplay } = await import('/tools/autoplay.js'); if (extra) (0, eval)(extra); return autoplay(window.__game, (window.__missions ?? MISSIONS)[mi], sp, S, window.botShot)
  }, +mi, +sp, S, extra); console.log(`[${mi}]`, JSON.stringify(r), log.slice(0, 3).join('\n')); await p.close()
}))
await b.close()
