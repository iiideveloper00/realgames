// 小地圖、大地圖、提示淡出：node tools/hud.mjs → shots/h-*.png
import { lab } from './lib.mjs'
const L = await lab()
await L.pool(2, [[915, 412], [740, 360]].map(([w, h]) => async () => { const pg = await L.open({ w, h, raw: { v: 1, m: 4, cp: 0, done: true, hunts: 3, tier: 'high', traits: ['coat', 'legs'], food: .8, time: 900, music: 0, fx: 0, sens: 1 } }), sh = (n) => pg.screenshot({ path: `shots/h-${n}-${w}.png` })
  await pg.evaluate(() => __game.untilTrip('patrol', 5, { sky: 'morning' }, 'walk', 4)); await pg.waitForTimeout(1500); await sh('early'); await pg.waitForTimeout(6800); await sh('later'); await pg.evaluate(() => __game.g.openMap()); await pg.waitForTimeout(600); await sh('map'); console.log(w, await pg.evaluate(() => { const g = __game.g; g.resume(); const c = g.hud.mini, t = performance.now(); for (let i = 0; i < 200; i++) { g.mapT = -1; g.ui() } return '每次畫小地圖＋介面 ' + ((performance.now() - t) / 200).toFixed(3) + ' ms' }))
  await pg.evaluate(() => __game.den('morning')); await pg.waitForTimeout(1600); await sh('den') })); await L.done()
