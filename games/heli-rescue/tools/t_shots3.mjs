// 第 3 輪要看的畫面：第一關、熱像、平台大火（到場、舀水、澆火）、暫停頁、首頁（有人揮手）。W=844 H=390 X=1 DPR=2。ONLY=名字開頭
export default async ({ ev, wait, snap }) => {
  const only = process.env.ONLY ?? '', want = (n) => !only || only.split(',').some((q) => n.startsWith(q))
  const go = async (i, s) => { await ev(async (i) => { await __game.play(__game.missions()[i]) }, i); await wait(300); await run(s) }
  const run = async (s) => { await ev((s) => { const g = __game; g.engine.stopRenderLoop(); for (let k = 0; k < s * 30; k++) g.sim(1 / 30); g.engine.runRenderLoop(() => g.frame()) }, s); await wait(250) }
  await ev(() => { __save.assist = 0; delete __save.done.m1 })
  if (want('m1')) { await go(0, 1.5); await snap('s3_m1a'); await ev(() => { __game.input.auto = 0; const r = __game.input.read; __game.input._r = r; __game.input.read = () => ({ up: 1, yaw: 0, fwd: 0, right: 0 }) }); await run(4); await ev(() => { __game.input.read = __game.input._r }); await run(3); await snap('s3_m1b'); await run(10); await snap('s3_m1c'); console.log('放手 17 秒後離船', await ev(() => { const g = __game, q = g.goalAt?.(); return JSON.stringify({ goal: g.goalText, d: q ? Math.round(Math.hypot(q.x - g.fl.pos.x, q.z - g.fl.pos.z)) : -1, y: Math.round(g.fl.pos.y) }) })); await run(14); await snap('s3_m1d') }
  await ev(() => { __save.done.m1 = { stars: 1, best: 200 } })
  if (want('ir')) { await go(2, 6); await ev(() => { const g = __game, v = g.victims[0].pos, V = v.constructor; g.goal('把人找出來', () => g.seek(v), 150); g.place(new V(v.x - 75, 34, v.z - 45), Math.atan2(75, 45) + 0.25); g.victims.forEach((q) => (q.found = false)); if (!g.ir) g.toggleIR() }); await run(0.7); await ev(() => __game.victims.forEach((q) => (q.found = false))); await snap('s3_ir1'); await run(0.35); await snap('s3_ir2') }
  if (want('m6')) { await go(5, 9); await snap('s3_m6a'); await run(8); await snap('s3_m6b'); await run(14); await snap('s3_m6c'); await run(14); await snap('s3_m6d'); await run(12); await snap('s3_m6e'); console.log(await ev(() => __game.goalText + ' 火 ' + __game.fire.alive)) }
  if (want('m2')) { await go(1, 14); await snap('s3_m2a'); await run(10); await snap('s3_m2b') }
  if (want('pause')) { await go(1, 3); await ev(() => __game.pause(true)); await wait(300); await snap('s3_pause'); await ev(() => __game.pause(false)) }
  if (want('title')) { for (const [i, w] of ['clear', 'dusk', 'night', 'grey', 'moon'].entries()) { await ev(async (w, i) => { const g = __game; __save.log = [{ n: '陳志明', r: '船長', w: '', d: '' }, { n: '林淑芬', r: '甲板員', w: '', d: '' }, { n: '王怡君', r: '二副', w: '', d: '' }].slice(0, i ? 3 : 1); __save.saved = 3; await g.env.load(w); g.lightUp(); g.title() }, w, i); await run(1.6); await wait(500); await snap('s3_title_' + w) } }
}
