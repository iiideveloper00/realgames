// 自動降級實測：用 CPU 降速把幀率壓到 27 以下，看畫質有沒有真的降、降完有沒有變快、下次開啟記不記得
// node tools/tier.mjs [降速倍數] [輸出.json]
import { lab } from './lib.mjs'; import fs from 'node:fs'
const soft = process.env.SOFT, rate = soft ? 1 : +(process.argv[2] || 24), L = await lab(soft ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : []), log = []   // SOFT=1：純軟體繪圖，模擬顯示晶片很弱的手機
const pg = await L.open({ tier: 'auto', save: { autoTier: 'high' }, ...(soft ? { w: 640, h: 300, dpr: 1 } : {}) }); const cdp = await pg.context().newCDPSession(pg)
await pg.evaluate(() => __game.untilTrip('musk', 11, { sky: 'noon' }, 'ring', 3)); await pg.waitForTimeout(800)
if (soft) await pg.evaluate(() => { const g = __game.g, f = g.frame.bind(g), gl = g.stage.r.getContext(), px = new Uint8Array(4); g.frame = (t) => { f(t); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px) } })   // 每幀等畫完：無頭瀏覽器不會自己等，不等就量不到真正的速度
const look = () => pg.evaluate(() => { const s = __game.stats(), S = __game.S; return { tier: s.tier, pr: +s.prScale.toFixed(2), fps: s.fps, cap: s.cap, calls: s.calls, tris: +(s.tris / 1e4).toFixed(1), tex: s.texMB, w: document.querySelector('canvas').width, saved: S.autoTier, state: __game.g.state } })
await pg.waitForTimeout(2500); log.push({ t: '不降速', ...await look() }); await cdp.send('Emulation.setCPUThrottlingRate', { rate }); const t0 = Date.now(); let last = ''
while (Date.now() - t0 < 36000) { await new Promise((r) => setTimeout(r, 1000)); const q = await look(), k = q.tier + q.pr + q.cap; if (k !== last || (Date.now() - t0) > 35000) { last = k; log.push({ t: ((Date.now() - t0) / 1000).toFixed(0) + 's', ...q }) } if (q.state !== 'play') { await pg.evaluate(() => __game.untilTrip('musk', 11, { sky: 'noon' }, 'ring', 3)) } }
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await pg.reload(); await pg.waitForFunction('window.__game && __game.g.state === "title"', null, { timeout: 60000 }); log.push({ t: '重新開啟', ...await look() })
console.table(log); if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ rate, log }, null, 1)); await L.done()
