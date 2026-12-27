// 手指碰到螢幕，幾格後看得到反應：node tools/lag.mjs（CPU 降速 4 倍，每種動作試 12 次）
import { lab } from './lib.mjs'
const L = await lab(), pg = await L.open({ tier: 'mid' }), c = await pg.context().newCDPSession(pg), touch = (type, l) => c.send('Input.dispatchTouchEvent', { type, touchPoints: l.map(([id, x, y]) => ({ id, x, y })) })
await pg.evaluate(async () => { const g = __game.g; await __game.untilTrip('patrol', 5, {}, g.mission?.step || 'walk', 2).catch(() => 0); g.onDebug = null; g.input.fake = false; g.input.reset(); const P = g.player, r = g.stage.r.info.render
  window.__lag = { move: [], hit: [], turn: [] }; let f = 0, armed = null; const now = () => ({ want: P.wantSpeed, air: P.airborne, yaw: g.camYaw })
  const tick = () => { if (r.frame !== f) { f = r.frame; if (armed) { armed.n++; const s = now(), a = armed; if (a.k === 'move' ? s.want > .3 && a.s.want <= .3 : a.k === 'hit' ? s.air && !a.s.air : Math.abs(s.yaw - a.s.yaw) > .002) { __lag[a.k].push(a.n); armed = null } else if (a.n > 30) { __lag[a.k].push(99); armed = null } } } requestAnimationFrame(tick) }; requestAnimationFrame(tick)
  window.__arm = (k) => { addEventListener(k === 'hit' ? 'pointerdown' : 'pointermove', () => (armed = { k, n: 0, s: now() }), { once: true, capture: true }) } })
await c.send('Emulation.setCPUThrottlingRate', { rate: 4 }); const hit = await pg.evaluate(() => { const b = document.querySelector('.b1').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2] })
for (let i = 0; i < 12; i++) {
  await touch('touchStart', [[1, 150, 300]]); await pg.waitForTimeout(60); await pg.evaluate("__arm('move')"); await touch('touchMove', [[1, 150, 250]]); await pg.waitForTimeout(300)
  await pg.evaluate("__arm('turn')"); await touch('touchStart', [[1, 150, 250], [2, 560, 150]]); await touch('touchMove', [[1, 150, 250], [2, 600, 150]]); await touch('touchMove', [[1, 150, 250], [2, 640, 150]]); await pg.waitForTimeout(300); await touch('touchEnd', []); await pg.waitForTimeout(300)
  await pg.evaluate("__arm('hit')"); await touch('touchStart', [[3, ...hit]]); await pg.waitForTimeout(80); await touch('touchEnd', []); await pg.waitForTimeout(1500)
}
const R = await pg.evaluate('__lag'); for (const [k, n] of [['move', '搖桿推動 → 狼開始走'], ['turn', '右手滑動 → 視角轉'], ['hit', '按撲 → 起跳']]) console.log(n, '幾格：', R[k].join(' ')); await L.done()
