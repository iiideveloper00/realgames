// 拍長途遠征的幾個關鍵畫面：跟著星光開車（起點、轉彎、快到）、大峽谷白天、聚落
import { boot, pilot } from './lib.mjs'
export default async ({ p, wait, shot, log }) => {
  await boot(p, wait, 'follow', 1); await p.evaluate(() => { __game.g.gov.auto = false; window.__aim = { get follow() { return __game.g.trip.guide.at } } }); await wait(600); await p.evaluate(() => __game.g.enter()); await wait(3200); await shot("far/g_start")
  for (const n of [1, 2, 3]) { await pilot(p, `g.step.id !== 'follow'`, 12); const s = await p.evaluate(() => { const g = __game.g, q = g.rover.root.absolutePosition, a = g.trip.guide.at; return [g.step.id, q.x.toFixed(0), q.z.toFixed(0), a.x.toFixed(0), a.z.toFixed(0), (g.rover.speed * 3.6).toFixed(0)].join(' ') }); log(n, s); await shot('far/g_' + n) }
}
