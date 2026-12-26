// 換場卡頓：走玩家真正會走的流程（黑幕＋分批建），處理器降速 4 倍，記下畫面最久停住多久。node tools/switch.mjs <before|after>
import puppeteer from 'puppeteer-core'
import { writeFileSync } from 'node:fs'
const tag = process.argv[2] ?? 'after', K = +(process.argv[3] ?? 4), sl = (t) => new Promise((r) => setTimeout(r, t)), out = []
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] })
const p = await b.newPage({ type: 'window' }), err = []; p.on('pageerror', (e) => err.push(e.message)); await p.setViewport({ width: 844, height: 390, deviceScaleFactor: 2, isMobile: true, hasTouch: true, isLandscape: true })
await p.goto(`http://localhost:${tag === 'before' ? 5397 : 5307}/?fresh&t=1`, { waitUntil: 'load' }); await p.waitForFunction("window.__game?.mode==='title'||location.search.includes('view')", { timeout: 30000 }); await sl(5000)
await p.evaluate("(()=>{const g=__game,o=g.frame.bind(g);g.sync=false;g.__f=[];g.frame=(t)=>{const a=performance.now();o(t);g.__f.push([performance.now()-a,g.mode==='load'])};Object.assign(g.save.seen,{tut:1,tower:1,crash:1,drive:1,door:1})})()")
const c = await p.createCDPSession(); await c.send('Emulation.setCPUThrottlingRate', { rate: K })
const M = (i, skip) => `const {MISSIONS}=await import('/src/missions.ts');if(!MISSIONS[${i}])return null;const a0=performance.now();__game.start(MISSIONS[${i}],${skip});`
for (const [n, js] of [['廚房', M(0, true)], ['公寓', M(1, true)], ['倉庫', M(2, true)], ['雲梯', M(3, true)], ['車禍', M(4, true)], ['開車', M(1, false)], ['抵達', M(0, false)], ['首頁', 'const a0=performance.now();__game.title();']]) {
  const r = await p.evaluate(`(async()=>{const g=__game;g.__f.length=0;${js}const block=performance.now()-a0;let t=0;await new Promise(r=>setTimeout(r,60));while(g.mode==='load'&&performance.now()-a0<15000)await new Promise(r=>setTimeout(r,30));t=performance.now()-a0;const n=g.__f.length;await new Promise(r=>setTimeout(r,1200));const mx=(q)=>Math.round(Math.max(0,...q.map(x=>x[0])));return{block:Math.round(block),dark:mx(g.__f.filter(x=>x[1])),shown:mx(g.__f.filter(x=>!x[1])),cover:Math.round(t)}})()`).catch((e) => (err.push(n + ' ' + e.message.slice(0, 120)), null))
  if (r) { out.push({ n, ...r }); console.log(`${n}\t按下當場 ${r.block}\t黑幕下最長一格 ${r.dark}\t看得到畫面時最長一格 ${r.shown}\t黑幕 ${r.cover} ms`) } }
if (err.length) console.log('ERR', [...new Set(err)].join('\n')); writeFileSync(`.shots/switch_${tag}.json`, JSON.stringify(out, null, 1)); await b.close()
