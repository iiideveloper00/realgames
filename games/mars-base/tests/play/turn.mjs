// 六輪車轉彎：不同側向抓地，全速打死方向盤與煞車甩尾各試一次，量迴轉半徑、轉 90 度要幾秒、最斜多少、有沒有翻
import { boot } from './lib.mjs'
export default async ({ p, wait, log }) => {
  await boot(p, wait, 'free', 1); await p.evaluate(() => { const g = __game.g; g.gov.auto = false; g.cineQ = null })
  for (const [side, roll] of [[1.35, .3], [1.5, .5], [1.7, .55], [1.9, .6]]) for (const br of [0, 1]) log('側向', side, '側力高度', roll, br ? '煞車甩尾' : '油門到底', JSON.stringify(await p.evaluate(async (side, roll, br) => {
    const g = __game.g, r = g.rover, I = g.hud.input, V = g.hero.pos.clone(), F = () => new Promise(r => requestAnimationFrame(r)); r.side = side; r.roll = roll; r.teleport(V.set(-60, g.w.terrain.surface(-60, -100) + 1, -100), .3); if (g.mode !== 'drive') g.enter(); I.jx = 0; I.jy = 1; let t = performance.now(); while (performance.now() - t < 5200) await F(); const v0 = r.speed
    let y0 = Math.atan2(r.fwd.x, r.fwd.z), sum = 0, t90 = 0, tilt = 1, x0 = r.root.absolutePosition.x, z0 = r.root.absolutePosition.z, path = 0, gas = r.tank, dr = 0; r.tank = 0; I.jx = 1; if (br) I.brake = true; t = performance.now()
    while (performance.now() - t < 5000) { await F(); if (br && performance.now() - t > 900) I.brake = false; const y = Math.atan2(r.fwd.x, r.fwd.z), d = Math.atan2(Math.sin(y - y0), Math.cos(y - y0)); y0 = y; sum += Math.abs(d); const q = r.root.absolutePosition; path += Math.hypot(q.x - x0, q.z - z0); x0 = q.x; z0 = q.z; tilt = Math.min(tilt, r.up.y); dr = Math.max(dr, r.drift); if (!t90 && sum > Math.PI / 2) t90 = +((performance.now() - t) / 1000).toFixed(2) }
    I.jx = 0; I.jy = 0; I.brake = false; return { 入彎: +(v0 * 3.6).toFixed(0), 半徑: +(path / sum).toFixed(1), 轉90度秒: t90, 出彎: +(r.speed * 3.6).toFixed(0), 最斜: +tilt.toFixed(2), 甩尾: +dr.toFixed(1), 氣: +r.tank.toFixed(2) }
  }, side, roll, br)))
}
