// 玩到一半自動換畫質檔：量那一瞬間最長的一格、有沒有現編著色器，並存換檔前後的畫面（影子要還在）
export default async ({ p, wait, log, shot }) => {
  await p.waitForFunction('window.__game?.g.booted', { timeout: 60000 }); await p.evaluate(() => { __game.g.gov.auto = false; const f = window.__f = []; let l = 0; const t = () => { const n = performance.now(); f.push(n - l); l = n; requestAnimationFrame(t) }; t(); const e = __game.w.engine, c = e.createEffect.bind(e); window.__c = 0; e.createEffect = (...a) => { const r = c(...a); if (!r.isReady()) __c++; return r } })
  const cdp = await p.createCDPSession()
  for (const at of (process.env.AT ?? 'solar,gorge').split(',')) {
    await p.evaluate(at => { __game.w.setQuality(1); __game.jump(at) }, at); await wait(2500); await p.waitForFunction(() => !__game.g.frozen, { timeout: 40000 }); for (let i = 0; i < 4; i++) { await p.evaluate(() => { const g = __game.g; g.busy = 0; g.skip() }); await wait(150) } await p.evaluate(at => { const g = __game.g; if (at === 'gorge' && g.mode === 'walk') g.enter() }, at); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); await wait(4000); await shot('tier_' + at + '_1')
    for (const q of [0, 1, 0]) { const r = await p.evaluate(async q => { const W = ms => new Promise(r => setTimeout(r, ms)); __f.length = 0; __c = 0; await W(1500); const a = Math.max(...__f); __f.length = 0; __game.w.setQuality(q); await W(1500); return [a.toFixed(0), Math.max(...__f).toFixed(0), __c] }, q); log(at, '換到', q, '平常最長', r[0], 'ms　換檔時最長', r[1], 'ms　現編', r[2]); if (r[2]) throw Error('換檔時現編了著色器') }
    await shot('tier_' + at + '_0'); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 })
  }
}
