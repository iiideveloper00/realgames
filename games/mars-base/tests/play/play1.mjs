// 從頭玩：任務一
import { boot, st, pilot, hold } from './lib.mjs'
export default async ({ p, shot, wait, log }) => {
  const K = p.keyboard, skip = async () => { for (let i = 0; i < 4; i++) { if (!await p.evaluate(() => !!__game.g.cineQ)) return; await p.mouse.click(600, 250); await wait(500) } }, T0 = Date.now(), mark = async n => log(((Date.now() - T0) / 1000).toFixed(0) + 's', n, await st(p))
  await boot(p, wait); await p.click('.go'); await wait(1500); await skip(); await wait(600)
  await p.mouse.move(700, 250); await p.mouse.down(); await p.mouse.move(950, 260, { steps: 12 }); await p.mouse.up(); await wait(300); await K.down('KeyW'); await wait(1800); await K.up('KeyW'); await mark('after look')
  log(JSON.stringify(await pilot(p, "g.S.crate", 15))); await mark('crate')
  log(JSON.stringify(await pilot(p, "!!g.build", 25))); await wait(500); log('放哪', await p.evaluate(() => { const b = __game.g.build; return JSON.stringify([b.ok, b.view.m.x.toFixed(1), b.view.m.z.toFixed(1)]) })); await shot('g0'); await K.press('KeyE'); await wait(1800); await mark('solar'); log(JSON.stringify(await pilot(p, "g.step.id==='valve'", 25))); await wait(500); await shot('g1'); await skip(); await wait(400); await mark('valve'); log(JSON.stringify(await pilot(p, "g.pickSpot()?.id==='fix'", 25))); await K.press('KeyE'); await wait(1200); await shot('g2')
  const t0 = Date.now(); while (Date.now() - t0 < 25000) { const v = await p.evaluate(() => { const m = __game.g.mini; if (!m) return -1; const mid = .62 + .07 * Math.sin(m.t * .55); __game.g.hud.input.jx = m.v < mid - .02 ? .55 : -.1; return m.p }); if (v < 0) break; await wait(50) } await p.evaluate(() => { __game.g.hud.input.jx = 0 }); await mark('valve done'); await wait(300); log(JSON.stringify(await pilot(p, "g.step.id==='board'", 40))); await mark('refilled'); await wait(800); await shot('g3')
}
