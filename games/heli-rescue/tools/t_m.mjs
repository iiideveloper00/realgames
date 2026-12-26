import { start } from './pilot.mjs'
const M = +(process.env.M ?? 0), T = 'm' + (M + 1)
export default async (o) => { const { ev, snap } = o, go = (u, m) => ev((u, m) => P.run(u, m), u, m), shot = async (n) => { await ev(() => P.draw()); await snap(T + '_' + n) }
  await start(o, M); if (process.env.ORDER) await ev((x) => (P.order = x.split(',')), process.env.ORDER)
  await go('g.fl.vel.length()>14', 60); await shot('a'); await go('g.goalAt&&Math.hypot(g.goalAt().x-g.fl.pos.x,g.goalAt().z-g.fl.pos.z)<70&&!/最後座標|落海點/.test(g.goalText)', 200); await shot('b')
  await go('g.winch.out&&g.winch.L>9', 200); await shot('c'); await go('g.near||g.winch.onDeck', 90); await shot('d'); await go('g.winch.riders.length&&g.winch.L<8', 200); await shot('e')
  for (let i = 0; i < 9; i++) { await go('', 60); if ((await ev(() => __game.mode)) === 'result') break } await ev(() => P.draw()); await snap(T + '_z'); console.log(JSON.stringify(await ev(() => P.stat()))); console.log((await ev(() => P.log)).join('\n')) }
