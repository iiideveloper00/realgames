// 效能：三檔畫質 × CPU 降速，量每影格時間（只能模擬處理器變慢，顯示晶片仍是這台電腦的）。PART=1..3 分批，可以同時跑但數字會互相影響，要正式紀錄就單獨跑
import { boot } from './lib.mjs'
import { FULL } from './base.mjs'
const S = { base: ['decide', '沙塵暴前的基地'], full: ['free', '全部擴建完'], drive: ['drive', '開車'], cave: ['deep', '熔岩管'] }
export const make = keys => async ({ p, wait, log }) => {
  const c = await p.createCDPSession(); await boot(p, wait, 'decide'); await p.evaluate(() => { __game.g.gov.auto = false; __game.g.yaw = .1 })
  for (const k of keys) {
    const [step, n] = S[k]; await p.evaluate(s => { __game.jump(s) }, step); await wait(500); if (k === 'drive') await p.evaluate(() => { __game.g.enter(); __game.g.hud.input.jy = 1 }); if (k === 'full') await p.evaluate(FULL); if (k === 'cave') await p.evaluate(() => { const g = __game.g; g.S.cave.lights = [[14, 3], [34, -3], [58, -3]].map(([u, v]) => g.cave.at(u).asArray()); g.dive(g.cave.at(24), 0) }); await wait(900)
    for (const q of [0, 1, 2]) for (const r of q === 2 ? [1] : [1, 4, 6]) {
      await p.evaluate(q => __game.w.setQuality(q), q); await c.send('Emulation.setCPUThrottlingRate', { rate: r }); await wait(600)
      const v = await p.evaluate(async () => { const a = []; let l = performance.now(); for (let i = 0; i < 90; i++) { await new Promise(r => requestAnimationFrame(r)); const n = performance.now(); a.push(n - l); l = n } a.sort((x, y) => x - y); const s = __game.stats(); return `平均 ${(a.reduce((x, y) => x + y) / a.length).toFixed(1)}ms  p95 ${a[85].toFixed(1)}ms  CPU ${__game.w.inst.frameTimeCounter.lastSecAverage.toFixed(1)}ms  繪製 ${s.draws}  三角形 ${s.tris}  貼圖 ${s.texMB}MB` })
      log(n, ['省電', '標準', '精緻'][q], r + 'x', v)
    }
    await c.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await p.evaluate(() => { __game.g.hud.input.jy = 0 })
  }
}
export default make((process.env.KEYS ?? 'base,full').split(','))
