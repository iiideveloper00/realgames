// 改前改後同場景截圖（同一秒、同一個位置）：TAG=before|after。另外試吊掛鏡頭的位置（BOOM=1）
export default async ({ ev, snap, wait }) => {
  const T = process.env.TAG ?? 'after', go = (mi, f) => ev(async (mi, f) => { const g = __game; await g.play(g.missions()[mi], true); g.engine.stopRenderLoop(); const V = (x, y, z) => g.fl.pos.clone().set(x, y, z); Math.random = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647 })(); await eval('(' + f + ')')(g, V); for (let i = 0; i < 3; i++) { g.sim(1 / 60); g.scene.render() } }, mi, String(f)), on = () => ev(() => { const g = __game; g.engine.runRenderLoop(() => g.frame()) }), shot = async (n) => { await wait(1300); await ev(() => __game.scene.render()); await snap('ab_' + n + '_' + T); await on() }
  const sim = (g, n) => { for (let i = 0; i < n; i++) g.sim(1 / 30) }
  if (!process.env.BOOM) {
    await go(0, `(g, V) => { const q = g.goalAt(); g.place(V(q.x - 60, 26, q.z - 60), 0.785); for (let i = 0; i < 40; i++) g.sim(1 / 30) }`); await shot('near')
    await go(2, `(g, V) => { const q = g.victims.find((x) => x.state === 'wait').pos; g.place(V(q.x - 40, 30, q.z - 40), 0.785); for (let i = 0; i < 40; i++) g.sim(1 / 30) }`); await shot('sea')
    await go(2, `(g, V) => { const q = g.victims.find((x) => x.state === 'wait').pos; g.place(V(q.x - 52, 32, q.z - 52), 0.785); g.toggleIR(); for (let i = 0; i < 30; i++) g.sim(1 / 30) }`); await shot('ir')
    await go(3, `(g, V) => { g.place(V(-820, 60, -420), 3.9); for (let i = 0; i < 40; i++) g.sim(1 / 30) }`); await shot('rig')
    await go(0, `(g, V) => { g.place(V(90, 45, 60), 4.1); for (let i = 0; i < 40; i++) g.sim(1 / 30) }`); await shot('isle')
  }
  const B = process.env.BOOM ? [[4.6, 0.7, -1.0], [5.4, 1.2, -1.0], [4.0, 0.2, -1.2]] : [null]
  for (const [i, b] of B.entries()) for (const L of [9, 20]) { await go(1, `(g, V) => { const v = g.nearestWaiting(), t = v.center(); if (${JSON.stringify(b)}) g.boom.set(...${JSON.stringify(b ?? [0, 0, 0])}); g.place(V(t.x - 1.86, t.y + ${L} + 1.5, t.z - 0.75), 0); g.hoist(); g.winch.setOut(true, g.hoistW); g.winch.L = ${L} - 1; g.setView('hoist'); for (let i = 0; i < 90; i++) g.sim(1 / 30) }`); await shot('hoist' + L + (b ? '_' + i : '')) }
}
