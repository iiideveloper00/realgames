// 第 4 輪要看的畫面：第一趟（沒人碰）、平台大火開場、暴雨夜搜開場、暫停頁。W=844 H=390 X=1 DPR=2；ONLY=m1,m6,m3,pause
export default async ({ ev, wait, snap }) => {
  const only = process.env.ONLY ?? '', want = (n) => !only || only.split(',').includes(n)
  const run = async (s) => { await ev((s) => { const g = __game; g.engine.stopRenderLoop(); for (let k = 0; k < s * 30; k++) { g.sim(1 / 30); if (g.aboard && !window.T1) window.T1 = +g.time.toFixed(1) } g.engine.runRenderLoop(() => g.frame()) }, s); await wait(250) }
  const go = async (i) => { await ev(async (i) => { await __game.play(__game.missions()[i]) }, i); await wait(350) }
  await ev(() => { __save.assist = 0; delete __save.done.m1 })
  if (want('m1')) { await go(0); await snap('r4_m1_0'); for (const [i, s] of [2, 4, 3, 3, 1.6, 3, 5, 6].entries()) { await run(s); await snap('r4_m1_' + (i + 1)); console.log(await ev(() => { const g = __game, w = g.winch, q = g.goalAt?.(); return JSON.stringify({ t: +g.time.toFixed(1), goal: g.goalText, ride: g.ride, aboard: g.aboard, r: w.riders.length, L: +w.L.toFixed(1), y: +g.fl.pos.y.toFixed(1), d: q ? Math.round(Math.hypot(q.x - g.fl.pos.x, q.z - g.fl.pos.z)) : -1, hot: g.hud.root.className }) })) } console.log('第一個人進機艙（完全不碰）', await ev(() => window.T1), '秒') }
  await ev(() => { __save.done.m1 = { stars: 1, best: 200 } })
  if (want('m6')) { await go(5); await snap('r4_m6_0'); await run(4); await snap('r4_m6_1'); await run(5); await snap('r4_m6_2'); await run(12); await snap('r4_m6_3') ; console.log(await ev(() => JSON.stringify({ heat: Math.round(__game.fire.heat), fps: __game.stats() }))) }
  if (want('m3')) { await go(2); await snap('r4_m3_0'); for (const [i, s] of [3, 3, 3, 4, 5].entries()) { await run(s); await snap('r4_m3_' + (i + 1)) } await ev(() => { const g = __game; g.env.strike(1300); g.engine.stopRenderLoop(); for (let k = 0; k < 8; k++) g.sim(1 / 30); g.scene.render(); g.scene.render() }); await snap('r4_m3_flash'); await ev(() => __game.engine.runRenderLoop(() => __game.frame())) }
  if (want('pause')) { await go(1); await run(3); await ev(() => __game.pause(true)); await wait(400); await snap('r4_pause'); await ev(() => __game.pause(false)) }
}
