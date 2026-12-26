// 看圖用：夜裡頭燈照車、冰室、降落俯視、繩子回地面、全景
import { boot } from './lib.mjs'
export default async ({ p, shot, wait, log }) => {
  await boot(p, wait, 'free', 2); await p.evaluate(() => { const g = __game.g; g.gov.auto = false; g.cineQ = null; g.startDay({ ...g.today(0), type: 'rally', cond: 'turbo', wx: 'night' }) }); await wait(3500); await shot('8a')
  await p.evaluate(() => { const g = __game.g; g.startDay({ ...g.today(0), type: 'land', cond: 'spring', wx: 'clear' }) }); await wait(4200); await shot('8b'); await p.evaluate(() => { const g = __game.g; g.endDay(); g.cineQ = null; g.dive(g.cave.spot(214, 0), 0) }); await wait(1600); await shot('8c')
  await p.evaluate(() => { const g = __game.g; g.surface(g.hero.pos.clone().set(-140 + 19.5, 0, -30 + 4.5), 1.35); g.w.atmo.hour = 9 }); await wait(1600); await shot('8d'); await p.evaluate(() => { const g = __game.g; g.hero.teleport(g.hero.pos.clone().set(-60, g.w.terrain.height(-60, -70) + .1, -70), .9); g.yaw = .9; g.pitch = .02 }); await wait(1500); await shot('8e'); await p.evaluate(() => { const g = __game.g; g.yaw = 3.6; g.pitch = -.05 }); await wait(900); await shot('8f')
}
