// 拉人進機艙的畫面：掛上人、收到頂、進艙、坐下、外面看得到人。WHAT=m2 Q=1
import { install } from './pilot.mjs'
export default async ({ ev, snap }) => {
  const W = process.env.WHAT ?? 'm2'; await ev(install); await ev((q) => { __save.quality = q; __save.done.m1 = { stars: 1, best: 300 } }, +(process.env.Q ?? 1)); await ev((i) => __game.play(__game.missions()[i]), +W.slice(1) - 1)
  const draw = () => ev(async () => { P.draw(); await new Promise((r) => setTimeout(r, 200)); P.draw() }), till = async (c, s = 40) => { const t0 = Date.now(); while (Date.now() - t0 < s * 1000) if (await ev((c) => { P.run(c, 12); return !!new Function('g', 'return ' + c)(__game) }, c)) return true; return false }
  console.log('掛上', await till('g.winch.riders.length&&g.winch.L<5')); await draw(); await snap('bd0'); console.log('收完', await till('!g.winch.out&&g.aboard')); for (const [n, t] of [['1', 0.35], ['2', 0.4], ['3', 0.4], ['4', 1.2]]) { await ev((t) => { for (let i = 0; i < t * 30; i++) { P.think(); __game.sim(1 / 30) } }, t); await draw(); await snap('bd' + n) }
  await ev(() => { const g = __game; g.lx = -1.25; g.ly = -0.15; g.lookT = 9; for (let i = 0; i < 40; i++) { g.lookT = 9; g.lx = -1.25; P.think(); g.sim(1 / 30) } }); await draw(); await snap('bd5'); console.log(JSON.stringify(await ev(() => ({ ...P.stat(), ...__game.stats() }))))
}
