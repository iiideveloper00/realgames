// 噴射的加速差別、隕石雨整場（自動駕駛追碎片）
import { boot } from './lib.mjs'
import { race } from './racer.mjs'
export default async ({ p, wait, log, shot }) => {
  await boot(p, wait, 'free', 1); await p.evaluate(() => { const g = __game.g; g.gov.auto = false; g.cineQ = null })
  const dash = jet => p.evaluate(async jet => { const g = __game.g, r = g.rover, I = g.hud.input; if (g.mode === 'drive') g.leave(true); r.teleport(g.hero.pos.clone().set(-60, g.w.terrain.surface(-60, 40) + 1, 40), .2); await new Promise(r => setTimeout(r, 900)); g.enter(); r.tank = 1; I.jy = 1; I.jet = jet; const t0 = performance.now(), p0 = r.root.absolutePosition.clone(); let top = 0; while (performance.now() - t0 < 3200) { await new Promise(r => requestAnimationFrame(r)); top = Math.max(top, r.speed) } const d = Math.hypot(r.root.absolutePosition.x - p0.x, r.root.absolutePosition.z - p0.z), left = r.tank; I.jet = false; I.jy = 0; I.brake = true; const b0 = r.tank; await new Promise(r => setTimeout(r, 2500)); I.brake = false; return JSON.stringify({ 噴射: jet, '3.2秒開多遠': +d.toFixed(1), 最高時速: Math.round(top * 3.6), 剩餘氣瓶: +left.toFixed(2), 煞停後: +r.tank.toFixed(2) }) }, jet)
  log(await dash(false)); const j = dash(true); await wait(1900); await shot('m1'); log(await j)
  await p.evaluate(() => { const g = __game.g; g.startDay({ ...g.today(), type: 'shower', wx: 'night', cond: 'big' }) }); await wait(1200); await p.evaluate(() => { const g = __game.g, r = g.rover; r.teleport(g.hero.pos.clone().set(-90, g.w.terrain.surface(-90, 70) + 1, 70), 0); g.enter() }); const run = race(p, 'g.run.over', 150)
  for (const [i, s] of [[2, 14], [3, 16], [4, 40], [5, 42]]) { await wait(s * 1000); await shot('m' + i); log('途中', JSON.stringify(await p.evaluate(() => { const g = __game.g, R = g.run; return [Math.round(R.time), R.extra, R.rain?.hits, R.rain?.bits.length, __game.stats()] }))) }
  log('隕石雨', JSON.stringify(await run), JSON.stringify(await p.evaluate(() => [__game.g.run.extra, __game.g.run.rain.hits]))); await wait(1400); await shot('m6')
}
