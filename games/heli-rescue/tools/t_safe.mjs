// 測試入口碰不到玩家的存檔；舊版頁面蓋掉存檔後補得回來。直接執行：node tools/t_safe.mjs [dist]
import { open, wait } from './chrome.mjs'
const dir = process.argv[2] ?? 'dist', R = [], ok = (n, v, x = '') => { R.push(!!v); if (!v) process.exitCode = 1; console.log((v ? 'OK   ' : 'FAIL ') + n + ' ' + (typeof x === 'string' ? x : JSON.stringify(x))) }
const { b, p, errors } = await open(dir, 'index.html', { own: false }), boot = () => p.waitForFunction(() => window.__ready && !document.getElementById('boot'), { timeout: 45000 }), K = 'heli-rescue-v1'
await boot(); const mine = { v: 3, money: 555, saved: 12, done: { m1: { stars: 3, best: 90 }, m2: { stars: 2, best: 200 } }, tips: { flown: 1, op_rfwd: 1 }, log: [], quality: 0 }
await p.evaluate((K, s) => localStorage.setItem(K, s), K, JSON.stringify(mine)); await p.reload(); await boot(); const before = await p.evaluate((K) => localStorage.getItem(K), K)
const r = await p.evaluate(async (K) => { const g = __game; __save.money = 1; if (!await __store()) throw Error('隔離存檔失敗'); await g.play(g.missions()[0]); g.aboard = 2; g.step = null; g.win(); const res = g.mode; g.hud.settings(g, () => {}); g.hud.acts.wipe(); return { res, same: localStorage.getItem(K), test: !!localStorage.getItem('heli-rescue-test') } }, K)
ok('跳關、過關、改錢、清除存檔：正式存檔一個字都沒變', r.res === 'result' && r.same === before && r.test, { res: r.res, test: r.test })
await p.reload(); await boot(); const m = await p.evaluate((K) => JSON.parse(localStorage.getItem(K)).money, K); ok('重開還是玩家自己的進度', m === 555, m); await b.close()
// 舊版頁面（v2）蓋掉新存檔
{ const { b, p, errors: second } = await open(dir, 'index.html', { own: false }), boot = () => p.waitForFunction(() => window.__ready && !document.getElementById('boot'), { timeout: 45000 }); await boot()
  await p.evaluate((K, s) => localStorage.setItem(K + 'b', JSON.stringify(s)), K, {
    ...mine, money: 900, saved: 20, done: { ...mine.done, m8: { stars: 3, best: 300 } },
    tips: { ...mine.tips, op_lower: 1 }, daily: { '2026-12-26': { s: 500, g: 1, n: 2, t: 300 } }
  })
  await p.evaluate((K) => { localStorage.setItem(K, JSON.stringify({ v: 2, money: 700, saved: 14, done: { m1: { stars: 3, best: 80 }, m2: { stars: 2, best: 200 }, m3: { stars: 1, best: 300 } }, tips: { flown: 1 }, log: [], up: { fuel: 1 }, daily: { '2026-12-26': { s: 800, g: 2, n: 3, t: 250 } }, quality: 0 })) }, K); await p.reload(); await boot()
  const a = await p.evaluate(() => ({ money: __save.money, saved: __save.saved, done: Object.keys(__save.done).sort().join(), best: __save.done.m1.best, op: __save.tips.op_lower, up: __save.up.fuel, day: __save.daily['2026-12-26'].s, v: __save.v })); ok('舊版頁面蓋掉之後重開：兩邊的進度都在', a.money === 900 && a.saved === 20 && a.done === 'm1,m2,m3,m8' && a.best === 80 && a.op === 1 && a.up === 1 && a.day === 800, a)
  // 上面讀過 __save，重載後透過一般操作驗證正式寫回。
  await p.reload(); await boot(); await p.tap('[data-a=set]'); await p.tap('[data-a=vib]')
  await p.waitForFunction(K => JSON.parse(localStorage.getItem(K))?.vib === false, {}, K)
  const c = await p.evaluate(K => JSON.parse(localStorage.getItem(K)), K)
  ok('補完可以正常存', c.money === 900 && !!c.done.m8 && !!c.done.m3, c.money); await b.close(); errors.push(...second) }
console.log(`存檔安全 ${R.filter(Boolean).length}/${R.length}`, [...new Set(errors)].slice(0, 4))
if (errors.length || R.length !== 4) process.exitCode = 1
