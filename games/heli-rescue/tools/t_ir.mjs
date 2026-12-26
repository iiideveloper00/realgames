import { start } from './pilot.mjs'
// 熱像：飛近落海者，比對熱像與一般畫面；並確認沒有持續的 WebGL 錯誤
export default async (o) => { const { ev, snap, wait } = o; await start(o, 2, true)
 const go = () => ev(() => { const g = __game; for (let i = 0; i < 12; i++) g.sim(1 / 30); P.draw() })
 await ev(() => { P.manual = () => ({ up: 0, yaw: 0, fwd: 0, right: 0 }); const g = __game, q = g.victims.find((x) => x.state === 'wait').pos; g.place(q.clone().set(q.x - 52, 32, q.z - 52), Math.PI / 4); for (let i = 0; i < 20; i++) g.sim(1 / 30); P.draw() }); await wait(500)
 await ev(() => { if (!__game.ir) __game.toggleIR(); const w = __game.victims.map((v) => v.found); __game.victims.forEach((v) => (v.found = false)) }); await go(); await wait(300); await go(); await snap('i0'); await ev(() => __game.toggleIR()); await go(); await wait(300); await go(); await snap('i1')
 console.log('GL 錯誤（穩定後 20 幀）', await ev(() => { const gl = __game.engine._gl; while (gl.getError()); let n = 0; for (let i = 0; i < 20; i++) { __game.sim(1 / 30); P.draw(); if (gl.getError()) n++ } return n })) }
