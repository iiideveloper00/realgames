// 入口網站封面候選：沒有介面的代表畫面。W=1280 H=720 DPR=1 X=1 t_cover → 暫存夾 cv_*.jpg
import { start } from './pilot.mjs'
export default async (o) => {
  const { ev, snap, wait, p } = o, L = [
    ['a', 1, "g.winch.riders.length>0&&g.winch.L<8", [-10, -4.5, 13], [0, -2.2, 0], 56], ['b', 1, "g.winch.riders.length>0&&g.winch.L<5", [11, -2, 11], [0, -0.8, 0], 52],
    ['c', 2, "g.winch.out&&g.winch.L>8", [11, -5, 14], [0, -2.4, 0], 58], ['d', 3, "g.winch.riders.length>0&&g.winch.L<11", [13, -3, 14], [0, -3, 0], 60], ['e', 3, "g.winch.riders.length>0&&g.winch.L<8", [16, 4, 18], [0, -4, 0], 58]]
  await p.addStyleTag({ content: 'body *{visibility:hidden!important}#view{visibility:visible!important}' }); let was = -1
  for (const [n, i, u, c, t, fov] of L) {
    if (was !== i) { await start(o, i); was = i } console.log(n, await ev((u) => { const r = P.run(u, 150); return JSON.stringify(P.stat()).slice(0, 200) }, u))
    await ev((c, t, fov) => { const g = __game, f = g.fl, h = f.heading, s = Math.sin(h), k = Math.cos(h), at = (v) => f.pos.clone().set(f.pos.x + v[0] * k + v[2] * s, f.pos.y + v[1], f.pos.z - v[0] * s + v[2] * k); g._cam ??= g.camera; g.camera = () => { const w = at(c), y = g.waves.height(w.x, w.z) + 2; if (w.y < y) w.y = y; g.cam.position.copyFrom(w); const z = at(t), dx = z.x - w.x, dy = z.y - w.y, dz = z.z - w.z, q = g.cam.rotationQuaternion; g.cam.upVector.set(0, 1, 0); q.constructor.RotationYawPitchRollToRef(Math.atan2(dx, dz), -Math.atan2(dy, Math.hypot(dx, dz)), 0, q); g.cam.fov = fov / 57.3 }; for (let q = 0; q < 12; q++) g.sim(1 / 60); g.thaw?.(); g.scene.render(); g.scene.render() }, c, t, fov)
    await wait(250); await ev(() => { __game.scene.render() }); await snap('cv_' + n); await ev(() => { const g = __game; g.camera = g._cam })
  }
}
