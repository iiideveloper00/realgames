// 連拍一段運鏡：node tools/seq.mjs <輸出名> <種類> <種子> '<選項JSON>' <步驟> <先跑幾秒> <間隔毫秒> <張數> [按鍵JS]
import { lab } from './lib.mjs'
const [, , out, t, sd, o, st, ex, gap, n, js] = process.argv, L = await lab(); const pg = await L.open({ raw: { v: 1, m: 4, cp: 0, done: true, hunts: 3, tier: process.env.TIER || 'high', traits: ['coat', 'legs'], food: .8, time: 900, music: 0, fx: 0, sens: 1 } })
await pg.evaluate(() => { __game.S.land = { home: 6, pine: 3, meadow: 1 } }); console.log(JSON.stringify(await pg.evaluate((a) => __game.untilTrip(...a), [t, +sd, JSON.parse(o), st, +ex]))); if (js) await pg.evaluate(js)
for (let i = 0; i < +n; i++) { await pg.screenshot({ path: `shots/q-${out}${i}.png` }); await pg.waitForTimeout(+gap) } await L.done()
