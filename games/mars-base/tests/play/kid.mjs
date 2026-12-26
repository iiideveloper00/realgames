// 亂玩的小孩：左手每一兩秒換一個方向亂推、右手亂按跳，看多久拿到第一箱；另外故意往反方向跑，看會不會被帶回來。CPU=4 TOUCH=1 W=844 H=390
export default async ({ p, shot, wait, log }) => {
  const c = await p.createCDPSession(), bad = [], ok = (n, v, d = '') => { log(v ? '過' : '沒過', n, d); if (!v) bad.push(n) }, G = e => p.evaluate(new Function('const g = window.__game.g; return ' + e))
  await c.send('Emulation.setCPUThrottlingRate', { rate: Number(process.env.CPU ?? 4) }); await p.waitForFunction('window.__game && document.querySelector("#boot").classList.contains("off")', { timeout: 90000 }); await wait(500)
  const dist = 'Math.hypot(g.crate.x - g.hero.pos.x, g.crate.z - g.hero.pos.z)', begin = async () => { await p.evaluate(() => { const g = __game.g; localStorage.removeItem('mars-base.save'); g.restore(g.fresh()); g.hud.show(true); document.querySelector('#title')?.remove(); g.begin(); g.busy = 0; g.skip() }); await wait(300) }
  // 三個不同的亂玩法：每次都要在 20 秒內拿到，看得到的第一次成功要快
  const T = []; for (const seed of [3, 11, 29]) {
    await begin(); let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, t0 = Date.now(); let far = 0, got = 0
    while (Date.now() - t0 < 24000) { const a = (rnd() - .5) * 2.6 * (rnd() < .3 ? 2 : 1); await p.evaluate(a => { const I = __game.g.hud.input; I.jx = Math.sin(a); I.jy = Math.cos(a) }, a); if (rnd() < .4) await p.evaluate(() => { __game.g.hud.input.jump = true }); for (let i = 0; i < 9; i++) { await wait(150); const [d, s] = await G(`[${dist}, g.S.crate]`); far = Math.max(far, d); if (s) { got = (Date.now() - t0) / 1000; break } } if (got) break }
    T.push([seed, got ? +got.toFixed(1) : '沒拿到', +far.toFixed(0)]); if (seed === 3) { await wait(500); await shot('k_got') } await p.evaluate(() => { const I = __game.g.hud.input; I.jx = I.jy = 0 })
  } log('亂玩：種子、秒、最遠', JSON.stringify(T)); ok('亂玩都拿得到第一箱', T.every(t => typeof t[1] === 'number')); ok('最遠不超過 40 公尺', T.every(t => t[2] < 40))
  // 直直往前走的人
  await begin(); let t0 = Date.now(); await p.evaluate(() => { __game.g.hud.input.jy = 1 }); await wait(1500); await shot('k_start'); await p.waitForFunction('window.__game.g.S.crate', { timeout: 15000 }).catch(() => {}); ok('只往前推，10 秒內拿到', await G('g.S.crate') && Date.now() - t0 < 10000, ((Date.now() - t0) / 1000).toFixed(1) + ' 秒')
  // 背對目標一直往前推
  await begin(); await p.evaluate(() => { const g = __game.g; g.goto(1); g.yaw = Math.atan2(g.hero.pos.x - g.crate.x, g.hero.pos.z - g.crate.z); g.hud.input.jy = 1 }); t0 = Date.now(); let far = 0; for (let i = 0; i < 90 && !(await G('g.S.crate')); i++) { await wait(180); far = Math.max(far, await G(dist)); if (i === 24) await shot('k_back') } ok('跑反方向會被帶回來', await G('g.S.crate'), `最遠 ${far.toFixed(0)} 公尺，${((Date.now() - t0) / 1000).toFixed(1)} 秒`); await p.evaluate(() => { __game.g.hud.input.jy = 0 })
  if (bad.length) throw new Error('沒過：' + bad.join('、'))
}
