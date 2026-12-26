// 鏟斗和挖區是不是同時看得到：每關拍「剛開始」「挖」「倒土」三張。node tools/both.mjs 1,4,6,9,11
import { open, wait } from './lib.mjs'; const g = await open({ w: 640, h: 360, dpr: 1.5 }), S = (f, ...a) => g.p.evaluate(f, ...a);
for (const m of (process.argv[2] ?? '1,4,6,9,11').split(',')) {
  await S(async m => { if (m === 11) __game.town('cafe', 2, 'clear'); await __game.goto(m); }, +m); await wait(2600); await g.shot('v' + m + 'a');
  for (const [p, n] of [['drag', 'b'], ['dump', 'c']]) { const ok = await S(async p => { const G = __game, q = G.game, E = q.m.excavator; G.manual(true); if (!q.coach.on && p === 'drag') q.coach.still = 17; let i = 0; while (i < 900 && E.phase !== p) { q.coach.still = Math.max(q.coach.still, 17); G.step(2, 1 / 30); i += 2; if (i % 60 === 0) await new Promise(r => setTimeout(r)); } G.step(6, 1 / 30); G.manual(false); return E.phase + ' ' + i; }, p); await wait(60); await g.shot('v' + m + n); console.log(m, p, ok, await S(() => __game.game.prog.toFixed(3) + ' 斗 ' + __game.game.m.excavator.fill.toFixed(2))); }
}
console.log([...new Set(g.errs)].slice(0, 6).join('\n')); await g.close();
