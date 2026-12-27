import { boot } from './lib.mjs'
import { race } from './racer.mjs'
export const trial = i => async ({ p, wait, log, shot }) => {
  await boot(p, wait, 'free', 1); await p.evaluate(() => { __game.g.gov.auto = false; __game.g.cineQ = null }); const go = () => p.evaluate(async i => { const g = __game.g, m = await import('/src/game/days.ts'); if (g.run) g.hud.closeSheet(); g.startTrial(m.TRIALS[i]); setTimeout(() => { const r = g.rover, a = g.run.ps[0]; r.teleport(g.hero.pos.clone().set(-20, g.w.terrain.surface(-20, -6) + 1, -6), Math.atan2(a.x + 20, a.z + 6)); g.enter() }, 400) }, i)
  await go(); await wait(1200); const par = await p.evaluate(() => [__game.g.run.par, __game.g.run.total]); const a = await race(p, 'g.run.over', 260); log('第一次', JSON.stringify(a), '參考', JSON.stringify(par), JSON.stringify(await p.evaluate(() => [__game.g.run.time, __game.g.main.best]))); await wait(1300); await shot('t' + i + 'a')
  await go(); await wait(1200); const b = race(p, 'g.run.got >= 3', 60); await wait(9000); await shot('t' + i + 'b'); log('影子', JSON.stringify(await b), JSON.stringify(await p.evaluate(() => [localStorage.getItem('mars-base.test.ghost.t0')?.length ?? localStorage.getItem('mars-base.test.ghost.t1')?.length ?? localStorage.getItem('mars-base.test.ghost.n2')?.length, __game.stats()])))
}
