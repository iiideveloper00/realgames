// 第 5 輪新畫面一次看完：自己的基地首頁、車開到面前、暫停頁、沙塵暴、少了框的畫面、頭盔視角
export default async ({ p, shot, wait, log }) => {
  const G = e => p.evaluate(new Function('const g = window.__game.g; return ' + e)), J = async (id, ms = 2600) => { await p.evaluate(id => __game.jump(id), id); await wait(300); await G('(g.busy = 0, g.skip())'); await G('(g.busy = 0, g.skip())'); await wait(ms) }, ready = () => p.waitForFunction('window.__game && document.querySelector("#boot").classList.contains("off")', { timeout: 90000 })
  await ready(); await wait(1000); await shot('x_title0')
  await p.evaluate(() => __game.jump('board')); for (const [i, ms] of [[0, 500], [1, 900], [2, 1000], [3, 1000], [4, 700]]) { await wait(ms); await shot('x_board' + i) } log('board', await G('JSON.stringify([g.mode, g.valet, g.rover.root.position.asArray().map(v => +v.toFixed(1)), g.hero.pos.asArray().map(v => +v.toFixed(1)), g.yaw])'))
  await G('g.pause()'); await wait(400); await shot('x_pause'); await G('g.back()')
  await J('battery'); await shot('x_hud')
  await p.evaluate(() => __game.jump('warn')); await wait(3200); await shot('x_warn0'); await G('(g.busy = 0, g.skip())'); await wait(6000); await shot('x_warn1')
  await J('decide', 600); await G('(g.w.atmo.storm = .7, 0)'); for (let i = 0; i < 6; i++) { await wait(850); await shot('x_storm' + i) } await G('(g.yaw = -1.35, g.hud.input.jx = 0, g.hud.input.jy = 1)'); await wait(1600); await shot('x_walk0'); await wait(1300); await shot('x_walk1'); await G('g.hud.input.jy = 0'); log('storm', await G('JSON.stringify([g.gale.k, g.gale.gust, g.gale.blown, g.gale.bolts, g.hero.windF, !!document.querySelector(".pre")])')); await G('g.openPower()'); await wait(700); await shot('x_power'); await G('document.querySelector(".veil #pk").click()'); await wait(400)
  for (const [id, n] of [['valve', 'a'], ['wash', 'b'], ['upgrade', 'c'], ['calm', 'd']]) { await J(id, 500); await G('g.toTitle()'); await wait(1700); await shot('x_home_' + n); log(n, await G('JSON.stringify([!!g.tview, g.S.sim.mods.length, g.w.atmo.hour.toFixed(1), g.tview?.p.asArray().map(v => +v.toFixed(1))])')) }
  await wait(600); log('存了首頁照', await p.evaluate(() => (localStorage.getItem('mars-base.shot') ?? '').length)); await p.reload({ waitUntil: 'domcontentloaded' }); await wait(260); await shot('x_boot'); await ready()
}
