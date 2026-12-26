// 反覆進出每日任務和計時賽三輪，場景裡的東西數量第二輪之後不能再增加
import { boot } from './lib.mjs'
export default async ({ p, wait, log }) => {
  await boot(p, wait, 'free', 1); const { out: r, more, tiles } = await p.evaluate(async () => {
    const g = __game.g, W = ms => new Promise(r => setTimeout(r, ms)), m = await import('/src/game/days.ts'), M = await import('/src/world/materials.ts'), s = g.w.scene, out = [], C = () => s.meshes.reduce((a, m) => (a[m.name] = (a[m.name] ?? 0) + 1, a), {}); let c1, c2; g.gov.auto = false; g.cineQ = null; g.snapshot(true); g.devT = 1e9 /* 平原上會自己出現塵捲風，不算沒清掉 */
    const n = () => [s.meshes.length, s.materials.length, s.textures.length, s.geometries.length, s.transformNodes.length, M.G.lamps.length, g.w.dust.devils.length, s.onBeforeRenderObservable.observers.length]
    const day = t => { for (let i = 0; i < 90; i++) { const d = g.today(-i); if (d.type === t) return d } throw Error('找不到 ' + t) }
    for (let k = 0; k < 3; k++) { for (const t of ['rally', 'meteor', 'land', 'cave', 'devil', 'repair', 'shower', 't0', 'n2']) { const T = m.TRIALS.find(x => x.id === t); T ? g.startTrial(T) : g.startDay(day(t)); await W(700); g.hud.closeSheet(); g.endDay(); g.cineQ = null; await W(250) } await W(600); out.push(n()); if (k === 1) c1 = C(); if (k === 2) c2 = C() }
    return { tiles: c2.t, out, more: Object.keys(c2).filter(k => c2[k] > (c1[k] ?? 0)).map(k => `${k} ${c1[k] ?? 0}→${c2[k]}`) }
  })
  log('模型 材質 貼圖 幾何 節點 燈 塵捲風 監聽'); for (const x of r) log(x.join(' ')); log('多出來的', more.join('、'), '地形磚', tiles); const real = more.filter(x => !x.startsWith('t ')); if (tiles > 260) throw Error('地形磚太多'); if (real.length || r[2].some((v, i) => i !== 0 && i !== 3 && v > r[1][i])) throw Error('有東西沒清掉'); log('沒有洩漏')
}
