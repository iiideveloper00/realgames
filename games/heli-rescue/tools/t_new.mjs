// 新區域與新介面的截圖：SET=farm|rig|city（介面截圖在 t_ui.mjs）
import { install } from './pilot.mjs'
export default async ({ p, snap, ev, wait }) => {
  const S = (process.env.SET ?? 'farm,rig,city').split(',')
  await ev(() => { Object.assign(__save, { money: 1500, saved: 26, tut: true }); for (const m of ['m1', 'm2', 'm3', 'm4']) __save.done[m] = { stars: 3, best: 200 }; __save.log = [{ n: '陳志明', r: '船長', w: '沉船角礁區', d: '' }, { n: '林淑芬', r: '二副', w: '外海搜索區', d: '2026-12-24' }]; __save.fac = { radar: 1, fuel: 1, med: 1, shop: 1, dorm: 1, mast: 1, hangar: 1, pier: 1 } })
  const cam = (P, T, fov = 0.9) => ev((P, T, fov) => { const g = __game; g.engine.stopRenderLoop(); const c = g.scene.activeCamera, o = c.position; g.camera0 ??= g.camera; g.camera = () => { const q = c.position.clone(); c.position.set(...P); c.setTarget(q.clone().set(...T)); c.fov = fov; c.computeWorldMatrix() }; for (let i = 0; i < 40; i++) g.sim(1 / 30); g.scene.render(); g.scene.render(); void o }, P, T, fov).then(() => wait(300)).then(() => ev(() => { for (let i = 0; i < 90; i++) __game.sim(1 / 30); __game.scene.render() }))
  const go = async (i) => { await ev(async (i) => { await __game.play(__game.missions()[i]) }, i); await wait(500) }
  if (S.includes('farm')) { await go(4); await ev(() => __game.hud.root.classList.add('x')); await cam([700, 60, -260], [1000, 60, 260]); await snap('n_farm1'); const d = await ev(() => { const a = __game.farm.deck(5); return a.asArray() }); await cam([d[0] - 16, d[1] + 10, d[2] + 14], [d[0], d[1], d[2]], 0.8); await snap('n_farm2') }
  if (S.includes('rig')) { await go(5); await cam([-780, 70, -380], [-900, 32, -500]); await snap('n_rig1'); await cam([-930, 46, -440], [-890, 34, -500]); await snap('n_rig2'); await cam([-852, 50, -512], [-871, 43, -500], 0.8); await snap('n_rig3') }
  if (S.includes('city')) { await go(6); await ev(() => { __game.zone('city') }); await cam([140, 90, -1060], [230, 25, -1330]); await snap('n_city1'); await cam([190, 56, -1290], [230, 36, -1330]); await snap('n_city2') }
  console.log(JSON.stringify(await ev(() => __game.stats())))
}
