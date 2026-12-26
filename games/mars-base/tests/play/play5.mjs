// 第五個任務：導引燈 → 遙控降落 → 帶若海回家 → 工坊車庫
import { boot, st, pilot, hold } from './lib.mjs'
const T0 = Date.now()
export const tools = (p, wait, log) => ({
  mark: async n => log(((Date.now() - T0) / 1000).toFixed(0) + 's', n, await st(p)),
  skip: async () => { for (let i = 0; i < 6; i++) { if (!await p.evaluate(() => !!__game.g.cineQ)) return; await p.mouse.click(600, 250); await wait(450) } },
  ok: async () => { for (let i = 0; i < 6 && !await p.evaluate(() => !!document.querySelector('.sheet .go')); i++) await wait(200); await p.evaluate(() => { [...document.querySelectorAll('.sheet .go')].at(-1)?.click() }); await wait(300) },
})
export default async ({ p, shot, wait, log }) => {
  const K = p.keyboard, { mark, skip, ok } = tools(p, wait, log); await boot(p, wait, 'posts', 1); await p.evaluate(() => { __game.g.gov.auto = false }); await wait(300)
  for (let i = 0; i < 4; i++) { const r = await pilot(p, `g.pickSpot()?.id==='post${i}'`, 30, 2); if (!r[0]) log('燈', i, JSON.stringify(r)); await hold(p, wait, 1000) } await mark('四盞燈')
  await p.evaluate(() => { __game.g.stepT = 8 }); for (let i = 0; i < 30 && !await p.evaluate(() => !!__game.g.mini); i++) await wait(200)
  log('降落', JSON.stringify(await p.evaluate(async () => { const g = __game.g, I = g.hud.input, m = g.mini, c = (x, a = 1) => Math.max(-a, Math.min(a, x)), t0 = performance.now(); while (g.mini === m && !m.res && performance.now() - t0 < 60000) { const h = m.pos.y - m.gy, sp = -m.vel.y; I.jumpHeld = sp > 1.6 + h * .12; I.jx = c((-44 - m.pos.x) * .10 - m.vel.x * .45); I.jy = c((-22 - m.pos.z) * .10 - m.vel.z * .45); await new Promise(r => requestAnimationFrame(r)) } I.jumpHeld = false; I.jx = I.jy = 0; return m.res })))
  await wait(4600); await shot('5a'); await skip(); await wait(400); await mark('落地'); log(JSON.stringify(await pilot(p, "g.pickSpot()?.id==='hi'", 20))); await K.press('KeyE'); await wait(900); await shot('5b'); log('回家', JSON.stringify(await pilot(p, "g.step.id!=='meet'", 45))); await wait(500); await shot('5c'); await ok(); await wait(900); await mark('shop')
  log('走到位置', JSON.stringify(await pilot(p, "!!g.build", 40))); await wait(600); log('放置', await p.evaluate(() => __game.g.build?.ok ?? 'none')); await shot('5d'); await K.press('KeyE'); await wait(1600); log(JSON.stringify(await pilot(p, "g.step.id==='rope'", 40))); await wait(900); await shot('5e'); await skip(); await mark('完成')
  await p.evaluate(() => { const g = __game.g, v = g.view('shop').world(0, 0, -4); g.hero.teleport(v, 0) }); await wait(500); log('車庫', await p.evaluate(() => __game.g.pickSpot()?.id)); await K.press('KeyE'); await wait(500); await shot('5f'); await p.evaluate(() => document.querySelector('.pick button[data-i="2"]').click()); await wait(300); log('配備', await p.evaluate(() => __game.g.S.load))
}
