// 教學錄影前先量位置：各關開場時提示的手勢在畫面哪裡（0–1 比例）。node tools/tut_spots.mjs
import { open, wait } from './lib.mjs'; const g = await open({ w: 960, h: 444, dpr: 1.3334 }), S = (f, ...a) => g.p.evaluate(f, ...a);
const btn = () => S(() => [...document.querySelectorAll('button,[data-a]')].filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return `${e.dataset.a ?? ''}「${(e.textContent || '').trim().slice(0, 8)}」${((r.x + r.width / 2) / innerWidth).toFixed(3)},${((r.y + r.height / 2) / innerHeight).toFixed(3)} ${Math.round(r.width)}x${Math.round(r.height)}`; }).join('\n  '));
const at = () => S(() => { const G = __game.game, e = document.querySelector('.ring'), r = e?.getBoundingClientRect(), off = !e || e.classList.contains('hid'); return { st: G.state, stage: G.stage, act: G.active, prog: +G.prog.toFixed(2), hand: off ? null : [+((r.x + r.width / 2) / innerWidth).toFixed(3), +((r.y + r.height / 2) / innerHeight).toFixed(3)] }; });
await wait(1500); console.log('首頁\n  ' + (await btn())); await g.shot('tut_home');
for (const [m, s] of [[1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [7, 0]]) { await S((m, s) => __game.goto(m, s), m, s); await wait(2200); console.log(m, s, JSON.stringify(await at())); await wait(700); console.log('   ', JSON.stringify((await at()).hand)); await g.shot(`tut_${m}_${s}`); }
console.log(g.errs.slice(0, 3).join('\n')); await g.close();
