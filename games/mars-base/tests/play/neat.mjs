// 動作圓圈的甜蜜點：在亮綠色那一段放手會直接做完，太早放手不會；翻車在計時任務裡會自動翻正
import { boot } from './lib.mjs'
export default async ({ p, wait, log, shot }) => {
  await boot(p, wait, 'free', 1); await p.evaluate(() => { const g = __game.g; g.gov.auto = false; g.cineQ = null; let n = 0; for (; n < 60; n++) if (g.today(-n).type === 'meteor') break; g.startDay(g.today(-n)) }); await wait(3500)
  const go = (i, where) => p.evaluate(async (i, where) => {
    const g = __game.g, I = g.hud.input, R = g.run, q = R.ps.filter(Boolean)[i], F = () => new Promise(r => requestAnimationFrame(r)); if (!q) return '沒有目標'; g.hero.teleport(q.clone().addInPlaceFromFloats(0, .2, 1), 3.14); for (let k = 0; k < 60; k++) await F(); const a = R.got, t0 = performance.now(), tm = R.time; I.act = true; I.actHeld = true; await F(); await F(); const z = [...g.sweet], stop = where === 'in' ? (z[0] + z[1]) / 2 : z[0] * .5; while (g.hold < stop && performance.now() - t0 < 4000) await F(); window.__stop = g.hold; if (where === 'shot') { return } I.actHeld = false; for (let k = 0; k < 8; k++) await F(); return JSON.stringify({ 放手: where, 綠區: z.map(x => +x.toFixed(2)), 停在: +window.__stop.toFixed(2), 做完: R.got - a, 花幾秒: +((performance.now() - t0) / 1000).toFixed(2), 省下: +(tm + (performance.now() - t0) / 1000 - R.time).toFixed(1) })
  }, i, where)
  log(await go(0, 'early')); log(await go(0, 'in')); await shot('neat')
  log('翻車', await p.evaluate(async () => { const g = __game.g, r = g.rover, W = ms => new Promise(r => setTimeout(r, ms)); g.hero.teleport(r.root.absolutePosition.clone().addInPlaceFromFloats(2.5, .3, 0), 0); await W(300); g.enter(); await W(600); r.body.applyImpulse(new g.hero.pos.constructor(0, 5200, 0), r.root.absolutePosition.add(new g.hero.pos.constructor(1.1, 0, 0))); let w = 9; for (let i = 0; i < 70; i++) { await W(100); w = Math.min(w, r.up?.y ?? 9) } return JSON.stringify({ 最斜: +w.toFixed(2), 最後: +(r.up?.y ?? 9).toFixed(2) }) }))
}
