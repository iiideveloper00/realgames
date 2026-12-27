// 冰室地面與岩石的深淺要平滑，不能看到一格一格的方塊邊（shots/ice_*.jpg）
import { boot } from './lib.mjs'
export default async ({ p, wait, shot }) => {
  await boot(p, wait, 'free', 1); await p.evaluate(() => { const g = __game.g; g.gov.auto = false; g.cineQ = null; g.S.cave.lights = [[196, 2.5], [206, -3], [216, 3.6]].map(([u, v]) => { const q = g.cave.spot(u, v); return [q.x, q.y, q.z] }); g.dive(g.cave.spot(208, -.6), .1); g.yaw = .12; g.pitch = .2 }); await wait(2600); await shot('ice_a')
  await p.evaluate(() => { const g = __game.g; g.hero.teleport(g.cave.spot(222, 2), 2.6); g.yaw = 2.6 }); await wait(1200); await shot('ice_b')
}
