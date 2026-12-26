// 近拍：太空人、六輪車、登陸艇、艙門、地面，專門找粗糙的地方。Q=2 看精緻檔，PRE 換檔名前綴
import { boot } from './lib.mjs'
import { FULL } from './base.mjs'
export default async ({ p, wait, log, shot }) => {
  const PRE = process.env.PRE ?? 'c'; await boot(p, wait, 'free', Number(process.env.Q ?? 2)); await p.evaluate(FULL); await p.evaluate(() => { const g = __game.g; g.gov.auto = false; g.hud.show(false); g.hud.clearSay() }); await wait(1500)
  // 以目標物為中心的環繞鏡頭：角度 a、距離 d、高 h、看向高度 l
  const orb = async (n, who, a, d, h, l, fov = .6) => { await p.evaluate((who, a, d, h, l, fov) => { const g = __game.g, V = g.hero.pos, o = who === 'hero' ? g.hero.pos : who === 'rover' ? g.rover.root.absolutePosition : who === 'mate' ? g.mate.pos : V.clone().set(...who), f = who === 'rover' ? Math.atan2(g.rover.fwd.x, g.rover.fwd.z) : who === 'hero' ? g.hero.yaw ?? g.yaw : 0, x = o.x + Math.sin(f + a) * d, z = o.z + Math.cos(f + a) * d; g.camFix = { p: V.clone().set(x, Math.max(g.w.terrain.surface(x, z) + .12, o.y + h), z), l: V.clone().set(o.x, o.y + l, o.z), k: 99, fov } }, who, a, d, h, l, fov); await wait(700); await shot(`${PRE}_${n}`) }
  await p.evaluate(() => { const g = __game.g, x = -26, z = -30; g.hero.teleport(g.hero.pos.clone().set(x, g.w.terrain.surface(x, z) + .1, z), 2.4); g.yaw = 2.4; g.rover.teleport(g.hero.pos.clone().set(-33, g.w.terrain.surface(-33, -30) + 1, -30), 2.1) }); await wait(2500)
  await orb('a1', 'hero', .5, 1.7, 1.55, 1.25); await orb('a2', 'hero', 3.6, 1.8, 1.7, 1.2); await orb('a3', 'hero', .25, .8, 1.75, 1.7); await orb('a4', 'hero', .7, 1.3, .35, .35)
  await orb('r1', 'rover', .7, 4.6, 1.5, .5); await orb('r2', 'rover', 1.5, 2.2, .3, 0); await orb('r3', 'rover', 3.7, 3.6, 1.7, .6); await orb('r4', 'rover', -.5, 2.6, 1.6, .7)
  const c = await p.evaluate(() => { const g = __game.g, y = (x, z) => g.w.terrain.surface(x, z); return { hab: [0, y(0, -4), -4], gnd: [-30, y(-30, -24), -24], lan: [-44, y(-44, -22), -22], shop: [16, y(16, -8), -8] } })
  await orb('h1', c.hab, 2.8, 4.5, 1.7, 1.6); await orb('g1', c.gnd, 0, 2.6, 1.1, 0); await orb('l1', c.lan, 2.4, 7.5, 1.7, 2.4); await orb('s1', c.shop, 2.6, 7, 1.7, 1.4)
  log(JSON.stringify(await p.evaluate(() => __game.stats())))
}
