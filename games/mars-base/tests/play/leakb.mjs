// 反覆進出峽谷（劇情、星光夜行、觀星、火箭升空）四輪：場景裡的東西第二輪之後不能再增加，記憶體也不能一直長
import { boot } from './lib.mjs'
export default async ({ p, wait, log }) => {
  await boot(p, wait, 'free', 1); await p.evaluate(() => { __game.g.gov.auto = false }); const cdp = await p.createCDPSession(), rows = [], skip = async () => { for (let i = 0; i < 5; i++) { await p.evaluate(() => { const g = __game.g; if (g.cineQ) { g.busy = 0; g.skip() } }); await wait(200) } }
  const settle = (f, a) => p.waitForFunction(f, { timeout: 30000 }, a), at = async id => { await p.evaluate(i => __game.jump(i), id); await settle(i => __game.g.step.id === i && !__game.g.frozen && !__game.g.trip.busy, id); await wait(400); await skip() }
  const n = () => p.evaluate(() => { const g = __game.g, s = g.w.scene, by = {}; for (const m of s.meshes) by[m.name] = (by[m.name] ?? 0) + 1; for (const t of s.textures) { const k = 't ' + (t.name || '').slice(-28); by[k] = (by[k] ?? 0) + 1 } return { v: [s.meshes.length, s.materials.length, s.textures.length, s.geometries.length, s.transformNodes.length, s.lights.length, s.onBeforeRenderObservable.observers.length, g.w.casters?.size ?? 0], by } })
  for (let k = 0; k < 4; k++) {
    await at('gorge'); await p.evaluate(() => __game.g.enter()); await wait(900); await at('stars'); await p.evaluate(() => { const g = __game.g; g.step.spots(g)[0].run() }); await wait(1200); await at('launch'); await wait(1500); await at('free')
    await p.evaluate(() => { const g = __game.g; g.startDay({ n: 1, key: 'xs', type: 'star', wx: 'clear', cond: 'wide', seed: 77 }) }); await wait(600); await settle(() => __game.g.trip.on && !__game.g.frozen && !__game.g.trip.busy); await skip(); await wait(1200); await p.evaluate(() => { const g = __game.g; g.hud.closeSheet(); g.endDay() }); await wait(500); await settle(() => !__game.g.trip.on && !__game.g.frozen && !__game.g.trip.busy); await skip(); await wait(900)
    await cdp.send('HeapProfiler.collectGarbage'); const { usedSize } = await cdp.send('Runtime.getHeapUsage'), r = await n(); rows.push({ ...r, mb: usedSize / 1048576 }); log(`第 ${k + 1} 輪`, r.v.join(' '), (usedSize / 1048576).toFixed(1), 'MB')
  }
  const a = rows[1].by, b = rows[3].by, more = Object.keys(b).filter(q => b[q] > (a[q] ?? 0)).map(q => `${q} ${a[q] ?? 0}→${b[q]}`); log('模型 材質 貼圖 幾何 節點 燈 監聽 投影子；第二輪到第四輪多出來的：', more.join('、') || '無'); if (more.length || rows[3].mb > rows[1].mb + 12) throw Error('越積越多')
}
