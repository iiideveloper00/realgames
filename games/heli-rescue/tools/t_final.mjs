// 交付截圖：標題、貨櫃頂吊掛、沉船、熱像
import { start } from './pilot.mjs'
export default async (o) => { const { ev, wait, snap } = o, go = (u, m) => ev((u, m) => P.run(u, m), u, m), shot = async (n) => { await ev(() => P.draw()); await wait(150); await ev(() => P.draw()); await snap(n) }
 await wait(1800); await snap('F1'); await start(o, 3, true); await ev(() => (P.order = ['貨櫃', '船橋', '船頭'])); await go('g.winch.out&&g.winch.L>9', 200); await go('', 6); await shot('F2'); await go('g.cineAt', 330); await go('', 6); await shot('F3')
 await start(o, 2, true); await go('g.goalAt', 40); await ev(() => { if (!__game.ir) __game.toggleIR(); const q = __game.victims.find((x) => x.state === 'wait').pos; __game.place(q.clone().set(q.x - 60, 34, q.z - 52), 0.75); for (let i = 0; i < 6; i++) __game.sim(1 / 30) }); await shot('F4') }
