// 同一組鏡頭拍改前、改後，並排比較。TAG=前綴；VIEW=名稱,名稱 只拍其中幾張
const V = {
  home: ['calm', 10, [12, 3.2, -24], [-1, 1.6, 0], .8], base: ['calm', 15.5, [9, 2.1, -9], [-1, 1.4, 2], .7], hero: ['calm', 9, 'hero', null, .6], far: ['drive', 13, [-6, 4, -14], [80, 0, 300], .82], road: ['radar', 14, [70, 6, 372], [92, 0, 420], .8], cliff: ['drill', 11, [80, 5, 366], [90, 3, 392], .8],
  dusk: ['sunset', 17.9, [80, 4, 366], [30, 6, 372], .8], night: ['calm', 21, [12, 3.2, -24], [-1, 1.6, 0], .8], storm: ['decide', 15.9, [12, 3, -24], [-1, 1.6, 0], .8], rocks: ['drive', 12, [60, 3, 60], [90, 0, 95], .8], rover: ['drive', 13, 'rover', null, .6], frost: ['valve', 7, [16, 2.6, -26], [-1, 1.2, 0], .8] }
export default async ({ p, wait, log }) => {
  const tag = process.env.TAG ?? 'x', L = process.env.VIEW?.split(',') ?? Object.keys(V); await p.waitForFunction('document.querySelector("#boot").classList.contains("off")', { timeout: 90000 }); await wait(500); let last = ''
  for (const n of L) {
    const [at, h, c, l, fov] = V[n]; if (at !== last) { await p.evaluate(at => { localStorage.removeItem('mars-base.v2'); __game.g.gov.auto = false; __game.jump(at) }, at); await wait(3500); for (let i = 0; i < 3; i++) { await p.evaluate(() => { const g = __game.g; g.busy = 0; g.skip() }); await wait(250) } last = at }
    await p.evaluate((h, c, l, fov) => { const g = __game.g, T = __game.w.terrain, Vv = (x, y, z) => g.hero.pos.clone().set(x, T.surface(x, z) + y, z); let P, A; if (typeof c === 'string') { const r = c === 'hero' ? g.hero.pos : g.rover.root.absolutePosition, y = c === 'hero' ? g.hero.yaw : Math.atan2(g.rover.fwd.x, g.rover.fwd.z), d = c === 'hero' ? 2.6 : 6; P = r.clone(); P.x += Math.sin(y + .7) * d; P.z += Math.cos(y + .7) * d; P.y += c === 'hero' ? 1.5 : 1.9; A = r.clone(); A.y += c === 'hero' ? 1.05 : .5 } else { P = Vv(...c); A = Vv(...l) } g.rate = 0; g.camFix = { p: P, l: A, k: 1e4, fov }; __game.hour(h); document.querySelector('#ui').style.visibility = 'hidden' }, h, c, l, fov)
    await wait(1800); await p.screenshot({ path: `shots/look/${tag}_${n}.png` }); log(n, JSON.stringify(await p.evaluate(() => __game.stats())))
  }
}
