// 站在艙邊同一個地方亂推搖桿，跑 N 次，看幾秒走到製氧機；記下路線，看是哪裡卡住。AT=x,z
import { boot } from './lib.mjs'
export default async ({ p, wait, log }) => {
  const c = await p.createCDPSession(), W = p.viewport().width, H = p.viewport().height, T = (t, q) => c.send('Input.dispatchTouchEvent', { type: t, touchPoints: q ? [{ id: 1, x: q[0], y: q[1] }] : [] }), [x, z] = (process.env.AT ?? '-3.7,0.7').split(',').map(Number); await boot(p, wait, 'valve', 1)
  for (let n = 0; n < Number(process.env.N ?? 5); n++) {
    await p.evaluate(() => __game.jump('valve')); await wait(300); for (let i = 0; i < 2; i++) await p.evaluate(() => { const g = __game.g; g.busy = 0; g.skip() }); await wait(250)
    await p.evaluate((x, z) => { const g = __game.g; g.hero.teleport(g.hero.pos.clone().set(x, g.w.terrain.height(x, z) + .1, z), Math.atan2(x, z)); g.yaw = Math.atan2(x, z) }, x, z); const t0 = Date.now(), tr = []; let k = 0; await T('touchStart', [W * .16, H * .72])
    while (Date.now() - t0 < 14000 && !(await p.evaluate(() => !!__game.g.mini))) { const a = k++ * .35; await T('touchMove', [W * .16 + Math.sin(a) * 34, H * .72 - 30 - Math.cos(a * .6) * 18]); if (k % 5 === 0) tr.push(await p.evaluate(() => { const g = __game.g; return [+g.hero.pos.x.toFixed(1), +g.hero.pos.z.toFixed(1), +g.tug.toFixed(1), g.cur?.id ?? '']. join('/') })); await wait(130) } await T('touchEnd'); log(((Date.now() - t0) / 1000).toFixed(1), '秒', tr.join(' '))
  }
}
