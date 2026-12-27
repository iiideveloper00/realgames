// 改前改後同場景並排：node tools/ab.mjs <改前dist> <改後dist> 1,9,11 [out]
import { open, wait } from './lib.mjs'; const [A, B, L = '1,9', out = 'ab'] = process.argv.slice(2);
for (const [k, d] of [['a', A], ['b', B]]) { process.env.DIST = d; const g = await open({ w: 915, h: 412, dpr: 2.625, q: 'let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}' }), S = (f, ...a) => g.p.evaluate(f, ...a);
  for (const t of L.split(',')) { const [m, n = 90, js] = t.split(':'); await S(async m => { if (m === 11) __game.town('cafe'); await __game.goto(m); }, +m); await wait(900); if (js) await S(js); await S(n => { __game.manual(true); __game.step(n, 1 / 30); for (let i = 0; i < 6; i++) __game.step(1, 1 / 30, true); }, +n); await wait(200); await g.shot(`${out}_${m}_${k}`); await S(() => __game.manual(false)); }
  console.log(k, g.ok, [...new Set(g.errs)].slice(0, 6).join('\n')); await g.close(); }
