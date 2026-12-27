// 港口區自動試玩：node tools/port.mjs [21,22,23,24,26,25] [shot|play]。play＝用教練的操作一路玩到完工，計時、抓錯、每階段拍照
import { open, wait } from './lib.mjs';
const L = (process.argv[2] ?? '21,22,23,24,26,25').split(',').map(Number), MODE = process.argv[3] ?? 'play';
const seed = JSON.stringify({ v: 1, done: 23, stars: Array(24).fill(3), money: 500000, seen: ['pier'], q: 'auto' });
const g = await open({ w: 915, h: 412, dpr: 1.5, pre: p => p.evaluateOnNewDocument(s => { if (!localStorage.getItem('dig-builder-1')) localStorage.setItem('dig-builder-1', s); }, seed) });
const S = (f, ...a) => g.p.evaluate(f, ...a); let bad = 0; const th = {};
console.log('開啟', g.ok, g.bootMs + 'ms'); if (!g.ok) { console.log(g.errs.slice(0, 8).join('\n')); await g.close(); process.exit(1); }
const say = () => S(() => { const G = __game.game, s = __game.stats(); return `state=${G.state} 階段=${G.stage} 進度=${G.prog.toFixed(3)} 時間=${G.time.toFixed(0)} 意外=${G.acc} 繪製=${Math.round(s.draws)} 三角=${(s.tris / 1e4).toFixed(1)}萬 貼圖=${s.texMB}MB`; });
for (const m of L) {
  const t0 = Date.now(); await S(async m => { if (m === 25) { __game.game.save.port.ships = 26; __game.game.save.port.bridges = 12; } /* 最熱鬧的樣子 */ await __game.goto(m); }, m); await wait(400); console.log(`── ${m} 換關 ${Date.now() - t0}ms`);
  await S(m => { __game.manual(true); __game.step(m === 24 ? 150 : 90, 1 / 30); for (let i = 0; i < 4; i++) __game.step(1, 1 / 30, true); }, m); await wait(150); await g.shot(`p${m}_0`); console.log(await say());
  if (MODE === 'play') {
    await S(() => { const G = __game.game; G.auto = (_, dt) => { G.bot.hold = G.harbor.steady; if (G.active === 'crane') G.bot.ct = G.coach.lift(); }; }); let last = '', n = 0, done = false, k = 0;
    for (let i = 0; i < 200 && !done; i++) {
      const q = await S(() => { __game.manual(true); __game.step(45, 1 / 30); __game.step(1, 1 / 30, true); const G = __game.game; return { st: G.stage, s: G.state, w: G.won, p: G.prog, x: G.harbor.runT > 6 }; }); await wait(30);
      const key = q.st + (q.p > .5 ? 'b' : 'a') + (q.x ? 'x' : ''); if (key !== last) { last = key; await g.shot(`p${m}_${++k}`); console.log(' ', key, await say()); }
      // 選單小圖：每關挑一個最有戲的時候，藏起介面拍一張
      if (!th[m] && await S(m => { const G = __game.game, H = G.harbor; return m === 21 ? H.lift > .7 : m === 22 ? G.stage === 1 && G.prog > .45 : m === 23 ? H.tx > -14 && H.runT > 4 : m === 24 ? G.stage === 1 && H.ship.z < 34 : false; }, m)) { th[m] = 1; await S(() => { document.getElementById('ui').style.visibility = 'hidden'; }); await wait(60); await g.shot('th_m_' + m); await S(() => { document.getElementById('ui').style.visibility = ''; }); }
      if (q.s === 'cine') { await S(() => { for (let i = 0; i < 60; i++) __game.step(1, 1 / 30); __game.step(1, 1 / 30, true); }); await g.shot(`p${m}_film`); }
      if (q.s === 'result') { done = true; await S(() => { __game.step(40, 1 / 30); __game.step(1, 1 / 30, true); }); await wait(300); await g.shot(`p${m}_end`); console.log('  完工', await say()); }
      if (m === 25 && ++n % 25 === 0) { await g.shot(`p25_n${n}`); console.log('  船', await S(() => { const H = __game.game.harbor; return [H.ship.state, Math.round(H.ship.x), Math.round(H.ship.z), H.shipN]; }), await say()); } if (m === 25 && n > 100) { done = true; await g.shot(`p${m}_end`); console.log('  船', await S(() => __game.game.save.port)); }
      await S(() => __game.manual(false)); await wait(q.w || q.s === 'cine' ? 250 : 20);
    }
    if (!done) { bad++; await g.shot(`p${m}_stuck`); console.log('  ✗ 沒玩完', await say()); }
    await S(() => { __game.game.auto = null; });
  }
  await S(() => __game.manual(false));
}
console.log('錯誤', [...new Set(g.errs)].slice(0, 12).join('\n') || '沒有'); await g.close(); process.exitCode = bad ? 1 : 0;
