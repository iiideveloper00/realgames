// 場景定點截圖：node tools/world.mjs "x=..&z=..&yaw=.." ... → shots/w-0.png…（正式版）
import { lab } from './lib.mjs'
const L = await lab(), t = process.env.TIER || 'high'; await L.pool(4, process.argv.slice(2).map((q, i) => async () => { const pg = await L.raw(`?world&tier=${t}&${q}`, 'window.__w'); await pg.waitForTimeout(900); await pg.screenshot({ path: `shots/w-${i}.png` }); console.log(i, q, JSON.stringify(await pg.evaluate('__w.info()'))); await pg.context().close() })); await L.done()
