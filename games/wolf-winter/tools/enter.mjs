// 開頁、按下、換關各等多久（CPU 降速 4 倍，真的觸控）：DIST=資料夾 node tools/enter.mjs [跑幾次] [降速]
// 「能操作」＝畫面沒有被黑幕蓋住、左手一推狼就走（開場過場用手指點掉）
import { lab } from './lib.mjs'
const L = await lab(), N = +(process.argv[2] || 3), rate = +(process.argv[3] || 4), OUT = {}, add = (k, v) => (OUT[k] ||= []).push((v / 1000).toFixed(2)), KEY = 'wolf-winter.v1'
const seen = `(() => { const f = document.querySelector('.fade'); return !f || +getComputedStyle(f).opacity < .5 })()`
for (let i = 0; i < N; i++) for (const kind of ['新玩家', '老玩家', '急著按']) {
  const ctx = await L.br.newContext({ viewport: { width: 915, height: 412 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), pg = await ctx.newPage(), c = await ctx.newCDPSession(pg); pg.on('pageerror', (e) => L.errs.push(e.message))
  await pg.addInitScript(([k, s]) => { if (!localStorage.getItem(k) && !localStorage.getItem('wolf-winter.v2')) localStorage.setItem(k, s) }, [KEY, JSON.stringify(kind !== '老玩家' ? { v: 1, m: 0, cp: 0, tier: 'mid' } : { v: 1, m: 4, cp: 0, done: true, hunts: 3, tier: 'mid' })])
  const touch = (type, l) => c.send('Input.dispatchTouchEvent', { type, touchPoints: l.map(([id, x, y]) => ({ id, x, y })) }), at = async (s) => { const b = await pg.locator(s).first().boundingBox(); const x = b.x + b.width / 2, y = b.y + b.height / 2; await touch('touchStart', [[9, x, y]]); await touch('touchEnd', []) }, T = () => Date.now()
  const drive = async (t0) => { let k = 0; while (T() - t0 < 15000) { if (await pg.evaluate(`window.__game?.g.state === 'play' && ${seen}`)) { if (await pg.evaluate('__game.g.inCine')) { await touch('touchStart', [[7, 640, 150]]); await touch('touchEnd', []) } else { await touch('touchStart', [[1, 150, 300]]); await touch('touchMove', [[1, 150, 245]]); await pg.waitForTimeout(30); const m = await pg.evaluate('__game.g.player.wantSpeed > .3'); if (m) { const t = T() - t0; await touch('touchEnd', []); return t } await touch('touchEnd', []) } } await pg.waitForTimeout(30); k++ } return 99000 }
  await c.send('Emulation.setCPUThrottlingRate', { rate }); let t = T(); await pg.goto(L.url, { waitUntil: 'commit' }); await pg.waitForFunction(() => document.querySelector('.boot button, [data-k=go]')?.getBoundingClientRect().width > 0 && performance.getEntriesByName('first-contentful-paint').length, null, { polling: 30, timeout: 60000 }); add('開頁 → 按鈕能按', T() - t)
  if (kind === '急著按') { t = T(); await at('.boot button, [data-k=go]'); add('一出現就按 → 狼會走', await drive(t)); await ctx.close(); continue }
  await pg.waitForFunction(() => { const b = document.querySelector('.panel.on [data-k=go], [data-k=go]'); return b && b.getBoundingClientRect().width > 0 && getComputedStyle(b).pointerEvents !== 'none' }, null, { polling: 30, timeout: 60000 }); add('開頁 → 整個載好', T() - t)
  await pg.waitForTimeout(1500); t = T(); await at('[data-k=go]')
  if (kind === '新玩家') { add('新玩家：按下 → 狼會走', await drive(t)); await ctx.close(); continue }
  await pg.waitForFunction(`document.querySelector('.panel.on') && __game.g.state === 'den' && ${seen}`, null, { polling: 30, timeout: 20000 }); add('老玩家：按下 → 巢穴', T() - t)
  for (let j = 0; j < 8 && !(await pg.locator('.dn nav').count()); j++) { await at('.panel.on .card, .panel.on .btn.main'); await pg.waitForTimeout(1500) } await pg.waitForTimeout(800); const go = (await pg.locator('[data-go=story]').count()) ? '[data-go=story]' : '[data-go=day]'
  t = T(); await at(go); add('巢穴 → 下一關能走', await drive(t))
  await pg.evaluate(() => { const g = __game.g; g.den.results(__game.S.run.T, { ...__game.S.run.stat }) }); await pg.waitForTimeout(2500); t = T(); await at('[data-k=ok]'); await pg.waitForFunction(`document.querySelector('.panel.on') && __game.g.state === 'den' && ${seen}`, null, { polling: 30, timeout: 20000 }); add('結算 → 巢穴', T() - t); await ctx.close()
}
for (const k in OUT) console.log(k.padEnd(16, '　'), OUT[k].join('、'), '秒'); await L.done()
