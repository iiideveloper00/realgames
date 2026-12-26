// 自由探索：六個科學點各走近、分析、看卡片
import { boot, hold } from './lib.mjs'
export default async ({ p, shot, wait, log }) => {
  await boot(p, wait, 'free'); await p.evaluate(() => { __game.g.w.atmo.hour = 10; __game.g.w.atmo.flushEnv() })
  for (const id of ['pebble', 'mud', 'berry', 'vein', 'cross', 'probe']) {
    await p.evaluate(id => { const g = __game.g, v = g.sites.find(s => s.d.id === id), d = id === 'probe' ? 3.2 : 2.6, a = id === 'probe' ? .5 : 2.4, x = v.pos.x - Math.sin(a) * d, z = v.pos.z - Math.cos(a) * d; g.hero.teleport(g.hero.pos.clone().set(x, g.w.terrain.height(x, z) + .1, z), a); g.yaw = a + .35; g.pitch = .22 }, id); await wait(1700); await shot('s_' + id)
    await hold(p, wait, 3300); await wait(500); log(id, await p.evaluate(id => __game.g.S.sci.includes(id), id)); await shot('c_' + id); await p.evaluate(() => { [...document.querySelectorAll('#over .go')].at(-1)?.click() }); await wait(250)
  }
}
