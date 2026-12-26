import { boot, st, pilot, hold } from './lib.mjs'
export default async ({ p, shot, wait, log }) => {
  const T0 = Date.now(), mark = async n => log(((Date.now() - T0) / 1000).toFixed(0) + 's', n, await st(p)); await boot(p, wait, 'calm'); await p.evaluate(() => { for (const m of __game.g.S.sim.mods) if (m.kind === 'solar') m.dust = .88 })
  log(JSON.stringify(await pilot(p, "g.pickSpot()?.id==='dust'", 20))); for (let i = 0; i < 6 && await p.evaluate(() => __game.g.step.id === 'calm'); i++) { await hold(p, wait, 2700); await wait(300) } await wait(900); await mark('epilogue'); await shot('k9')
}
