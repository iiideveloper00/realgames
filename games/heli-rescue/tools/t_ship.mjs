// 船隻近拍
import { install } from './pilot.mjs'
export default async ({ ev, snap }) => {
  await ev(install); for (const [op, L] of [['trawler', [['bow', [7, 5, 17], [0, 3, 8]], ['side', [16, 7, 2], [0, 2, 0]]]], ['yacht', [['st', [-9, 6, -11], [0, 2, 0]]]], ['capsize', [['cap', [-8, 4, -7], [0, 0, 0]]]]]) {
    await ev(async (op) => { const D = __daily; await __game.play({ ...D.dailyMission(D.planFor('2026-12-25')), weather: 'gold', mod: {}, *run(g) { g.place(g.fl.pos.clone().set(60, 60, 100), 0); yield* D.OPS[op].run(g, D.rng(7)) } }); const g = __game, s = g.ships.find((q) => !q.keep); g.place(s.pos.clone().set(s.pos.x + 30, 26, s.pos.z + 30), 3.9) }, op)
    for (const [n, P, T] of L) { await ev(async (P, T) => { const g = __game, s = g.ships.find((q) => !q.keep), c = g.scene.activeCamera, V = (a) => c.position.clone().set(...a); g.cam0 ??= g.camera; g.camera = () => { c.position.copyFrom(s.toWorld(V(P))); c.setTarget(s.toWorld(V(T))); c.fov = 0.75; c.computeWorldMatrix() }; for (let i = 0; i < 20; i++) g.sim(1 / 30); g.scene.render(); await new Promise((r) => setTimeout(r, 300)); g.sim(1 / 30); g.scene.render() }, P, T); await snap('s_' + op + '_' + n) } await ev(() => { __game.camera = __game.cam0 })
  }
}
