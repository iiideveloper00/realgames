// 測試入口碰不到玩家的存檔；舊版頁面蓋掉存檔後補得回來。直接執行：node tools/t_safe.mjs [dist]
import { open, wait } from './chrome.mjs'
const dir = process.argv[2] ?? 'dist', R = [], ok = (n, v, x = '') => { R.push(!!v); if (!v) process.exitCode = 1; console.log((v ? 'OK   ' : 'FAIL ') + n + ' ' + (typeof x === 'string' ? x : JSON.stringify(x))) }
const { b, p, errors } = await open(dir, 'index.html', { own: false }), boot = () => p.waitForFunction(() => window.__ready && !document.getElementById('boot'), { timeout: 45000 }), K = 'heli-rescue-v1'
await boot(); const mine = { v: 3, money: 555, saved: 12, done: { m1: { stars: 3, best: 90 }, m2: { stars: 2, best: 200 } }, tips: { flown: 1, op_rfwd: 1 }, log: [], quality: 0 }
await p.evaluate((K, s) => localStorage.setItem(K, s), K, JSON.stringify(mine)); await p.reload(); await boot(); const before = await p.evaluate((K) => localStorage.getItem(K), K)
const r = await p.evaluate(async (K) => { const g = __game; __save.money = 1; if (!await __store()) throw Error('隔離存檔失敗'); await g.play(g.missions()[0]); g.aboard = 2; g.step = null; g.win(); const res = g.mode; g.hud.settings(g, () => {}); g.hud.acts.wipe(); return { res, same: localStorage.getItem(K), test: !!localStorage.getItem('heli-rescue-test') } }, K)
ok('跳關、過關、改錢、清除存檔：正式存檔一個字都沒變', r.res === 'result' && r.same === before && r.test, { res: r.res, test: r.test })
await p.reload(); await boot(); const m = await p.evaluate(() => __save.money); ok('重開還是玩家自己的進度', m === 555, m); await b.close()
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
// 同一個獨立 Chrome 設定檔的兩個頁面。直到重開讀回前，都不碰測試 getter。
for (const mode of ['正常提交', '等鎖關頁', '無鎖']) {
  const opts = { own: false, noLocks: mode === '無鎖' }
  const a = await open(dir, 'index.html', opts)
  const ready = page => page.waitForFunction(() => window.__ready && !document.getElementById('boot'), { timeout: 45000 })
  const toggle = async page => { await page.tap('[data-a=set]'); await page.tap('[data-a=vib]') }
  try {
    await ready(a.p)
    // 建立共同起點，兩頁都讀到震動關閉。無鎖時起點本身就是候選。
    await toggle(a.p)
    await a.p.waitForFunction((K, unlocked) => unlocked
      ? Object.keys(localStorage).some(k => k.startsWith('heli-rescue-pending-') && JSON.parse(localStorage.getItem(k)).save.vib === false)
      : JSON.parse(localStorage.getItem(K))?.vib === false, {}, K, opts.noLocks)
    const other = await open(dir, 'index.html', { ...opts, browser: a.b })
    await ready(other.p)
    if (mode === '等鎖關頁') await other.p.evaluate(K => new Promise(acquired => {
      void navigator.locks.request(K, () => { acquired(); return new Promise(() => {}) })
    }), K)
    await other.p.tap('[data-a=set]')
    await other.p.waitForSelector('[data-a=vib][aria-pressed="false"]')
    await other.p.tap('[data-a="as:1"]')
    await other.p.waitForFunction((K, normal) => normal
      ? JSON.parse(localStorage.getItem(K))?.assist === 1
      : Object.keys(localStorage).some(k => k.startsWith('heli-rescue-pending-') && JSON.parse(localStorage.getItem(k)).save.assist === 1),
      {}, K, mode === '正常提交')
    await other.p.close()
    await a.p.bringToFront()
    await a.p.waitForSelector('.redo button')
    await a.p.reload(); await ready(a.p)
    const state = await a.p.evaluate(K => ({ vib: __save.vib, assist: __save.assist, main: JSON.parse(localStorage.getItem(K))?.assist }), K)
    ok(mode + '：舊頁收到衝突，重開讀到另一頁的設定', state.vib === false && state.assist === 1 && state.main === (opts.noLocks ? undefined : mode === '正常提交' ? 1 : 0), state)
    errors.push(...a.errors, ...other.errors)
  } finally { await a.b.close() }
}
console.log(`存檔安全 ${R.filter(Boolean).length}/${R.length}`, [...new Set(errors)].slice(0, 4))
if (errors.length || R.length !== 7) process.exitCode = 1
