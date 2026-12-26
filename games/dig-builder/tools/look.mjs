import { open, wait } from './lib.mjs';
const g = await open(); console.log('ok', g.ok, g.bootMs);
if (g.ok) { await wait(2500); await g.shot('title'); console.log(JSON.stringify(await g.p.evaluate(() => __game.stats())));
  for (const m of (process.argv[2] || '1,2,3,4').split(',')) { const [a, s] = m.split('.'); await g.p.evaluate((a, s) => __game.goto(a, s), +a, +(s || 0)); await wait(3500); await g.shot('m' + m); console.log(m, JSON.stringify(await g.p.evaluate(() => __game.stats()))); } } else await g.shot('boot');
console.log([...new Set(g.errs)].slice(0, 14).join('\n')); await g.close();
