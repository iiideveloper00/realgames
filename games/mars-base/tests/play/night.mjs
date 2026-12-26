// 夜間基地、溫室、升級卡、夜裡開燈
import { boot } from './lib.mjs'
export default async ({ p, shot, wait }) => {
  await boot(p, wait, 'plant'); await p.evaluate(() => { const g = __game.g; g.w.atmo.hour = 20.6; g.w.atmo.flushEnv(); g.yaw = -.5; g.pitch = .06; g.hero.teleport(g.hero.pos.clone().set(6, g.w.terrain.height(6, -13), -13), -.5) }); await wait(3500); await shot('n1')
  await p.evaluate(() => { const g = __game.g; g.w.atmo.hour = 23.5; g.w.atmo.flushEnv(); g.yaw = 2.6 }); await wait(2500); await shot('n2')
  await p.evaluate(() => { const g = __game.g; g.w.atmo.hour = 19.05; g.w.atmo.flushEnv(); g.yaw = -1.75; g.pitch = -.03; g.hero.teleport(g.hero.pos.clone().set(16, g.w.terrain.height(16, -10), -10), -1.75) }); await wait(3500); await shot('n3')
}
