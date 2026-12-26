// 第四章反覆試玩，看會不會卡住：node tools/ch4.mjs [章=3] [次數=8]
import { lab } from './lib.mjs'
const L = await lab(), m = +(process.argv[2] || 3), n = +(process.argv[3] || 8)
await L.pool(4, Array.from({ length: n }, (_, i) => async () => { const pg = await L.open({ tier: 'low' }); const r = await pg.evaluate((m) => __game.auto(m, 0, 420), m); console.log(`第${m + 1}章 #${i + 1} ${r.T}s ${r.state || ''} ${r.ok ?? ''}\n   ` + r.log.slice(-7).join('\n   ').slice(0, 1500)); await pg.context().close() }))
{ const pg = await L.open({ tier: 'low' }); const r = await pg.evaluate(async () => { const g = __game.g; await __game.auto(3, 0, 1); const B = g.bear, k = B.food, bad = []; let gh = 0; g.noRender = true
  for (let i = 0; i < 240; i++) for (const R of [4, 12, 20]) { const a = i / 240 * 6.283; B.enter(k.x + Math.sin(a) * R, k.z + Math.cos(a) * R); Object.assign(B, { state: 'leave', t: 14, far: R, stuck: 0 }); for (let s = 0; s < 1200 && !B.away; s++) { B.think(1 / 30, []); B.update(1 / 30) } if (B.ghost) gh++; if (!B.away) bad.push([a.toFixed(2), R]) } return { 走不掉: bad.length, 需要穿樹: gh, 共: 720 } })
  console.log((r.走不掉 ? 'FAIL ' : 'ok   ') + '灰熊從每個方向都走得掉  ' + JSON.stringify(r)) }
await L.done()
