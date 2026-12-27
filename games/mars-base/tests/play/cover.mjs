// 入口網站的封面：1280×720、沒有介面。W=1280 H=720 D=1；拍幾個候選到 shots/cover_*.jpg，挑一張複製成 tutorial/cover.jpg
import { boot } from './lib.mjs'
import { FULL } from './base.mjs'
export default async ({ p, wait, log }) => {
  await boot(p, wait, 'free', 2); await p.evaluate(() => { const g = __game.g; g.gov.auto = false; g.cineQ = null }); await p.evaluate(FULL); await p.addStyleTag({ content: '#ui,#over,#fx{display:none!important}' }); await p.evaluate(() => { for (const n of ['goalring', 'guide']) { const m = __game.w.scene.getMeshByName(n); if (m) m.isVisible = false } })
  const cam = async (n, hour, hx, hz, hy, a, b, fov = .72, st = 0) => { await p.evaluate((hour, hx, hz, hy, a, b, fov, st) => { const g = __game.g, T = g.w.terrain, V = (q) => g.hero.pos.clone().set(q[0], T.height(q[0], q[2]) + q[1], q[2]); g.cineQ = null; g.busy = 0; g.mode = 'walk'; g.rate = 0; g.w.atmo.hour = hour; g.w.atmo.storm = g.w.atmo.stormTarget = st; g.w.atmo.update(0); g.w.atmo.flushEnv(); g.hero.teleport(V([hx, 0, hz]), hy); g.camFix = { p: V(a), l: V(b), fov, k: 99 } }, hour, hx, hz, hy, a, b, fov, st); await wait(1500); await p.screenshot({ path: `shots/cover_${n}.jpg`, type: 'jpeg', quality: 90 }) }
  await cam('a', 17.75, 9.2, -9.6, 2.2, [12.6, 1.15, -11.6], [-2, 2.7, -3.6], .66); await cam('b', 18.05, 9.2, -9.6, -1.1, [12.9, 1.0, -11.2], [-2, 3.0, -4.2], .7); await cam('c', 9.4, -5.8, -14.5, 2.7, [-7.6, 1.2, -18.2], [1.5, 2.9, -1], .66); log(await p.evaluate(() => JSON.stringify(__game.stats())))
}
