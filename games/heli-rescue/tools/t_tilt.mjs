// 右搖桿推到底 10 秒：機頭低幾度、目標和前方海面看不看得到；兩種難度都量，截圖 tl_<難度>_<秒>
export default async ({ p, ev, snap, wait }) => {
  const R = [], ok = (n, v, x = '') => { R.push(!!v); console.log((v ? 'OK   ' : 'FAIL ') + n + ' ' + x) }
  for (const as of [0, 1]) {
    await ev(async (as) => { __save.done.m1 = { stars: 3, best: 99 }; __save.assist = as; window.S = { up: 0, yaw: 0, fwd: 0, right: 0 }; __game.input.read = () => S; await __game.play(__game.missions()[0]); const g = __game; g.place(g.fl.pos.clone().set(-900, 60, -900), 0.8); g.goal('飛到船上', () => g.fl.pos.clone().addInPlaceFromFloats(Math.sin(0.8) * 400, -50, Math.cos(0.8) * 400)); window.T = []; window.fly = (st, sec) => { for (let t = 0; t < sec; t += 1 / 30) { Object.assign(S, { up: 0, yaw: 0, fwd: 0, right: 0 }, st); g.sim(1 / 30); const f = g.fl; T.push([+(Math.asin(-f.fwd.y) * 57.3).toFixed(0), +(f.tilt * 57.3).toFixed(0), Math.round(Math.hypot(f.vel.x, f.vel.z)), Math.round(f.pos.y)]) } g.hud.update(0.03, g, g.fl.pos.y); g.scene.render() } }, as)
    for (const [i, st, s] of [[1, { fwd: 1 }, 1], [2, { fwd: 1 }, 1.5], [5, { fwd: 1 }, 2.5], [10, { fwd: 1 }, 5], [12, {}, 2], [14, { fwd: 1, yaw: 1 }, 2], [16, { fwd: 1, right: 1, up: 1 }, 2]]) { await ev((st, s) => fly(st, s), st, s); await snap(`tl_${as}_${i}`) }
    const r = await ev(() => ({ maxNose: Math.max(...T.map((q) => q[0])), minNose: Math.min(...T.map((q) => q[0])), maxTilt: Math.max(...T.map((q) => q[1])), at: [15, 30, 60, 75, 150, 300, 360, 420, 479].map((i) => T[i]?.join('/')) })); ok((as ? '進階' : '輕鬆') + '：機頭最多低 ' + r.maxNose + '°，最大傾斜 ' + r.maxTilt + '°', r.maxNose <= (as ? 27 : 21) && r.maxTilt <= (as ? 30 : 25), JSON.stringify(r))
  }
  console.log(`姿態 ${R.filter(Boolean).length}/${R.length}`)
}
