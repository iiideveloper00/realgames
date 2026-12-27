// 潰堤結尾：壩破 → 水牆灌下來 → 浪撞斷橋。每 0.6 秒一張 fin_*
import { install } from './pilot.mjs'
import { valleyPilot } from './pilot_v.mjs'
export default async ({ ev, snap }) => {
  await ev(install); await ev(() => { Object.assign(__save, { quality: 1, assist: 0 }); for (let i = 1; i < 12; i++) __save.done['m' + i] = { stars: 1, best: 400 }; __save.tips.flown = 1 }); await ev(async () => { await __game.play(__game.missions()[10]) }); await ev(valleyPilot)
  const till = async (c, s = 70) => { const t0 = Date.now(); while (Date.now() - t0 < s * 1000) if (await ev((c) => { P.run(c, 15); return !!new Function('g', 'return ' + c)(__game) }, c)) return true; return false }, film = async (n, k, s) => { for (let i = 0; i < n; i++) { await ev((s) => { for (let i = 0; i < s * 30; i++) { P.think(); __game.sim(1 / 30) } __game.scene.render(); __game.scene.render() }, s); await snap(`fin_${k}${String(i).padStart(2, '0')}`) } }
  await ev(() => { __game.victims.forEach((v, i) => { if (i < 2) { v.state = 'aboard'; v.kept = true; v.human.root.setEnabled(false); __game.take(v.name) } }) }); console.log('壩破', await till('g.cine_')); await film(9, 'a', 0.6); console.log('起飛', await till("/快離開/.test(g.goalText)")); console.log('橋斷', await till('g.cine_')); await film(10, 'b', 0.6); console.log(JSON.stringify(await ev(() => ({ m: __game.mode, a: __game.aboard, s: __game.stats() }))))
}
