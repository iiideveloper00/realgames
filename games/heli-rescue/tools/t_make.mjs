// 飛到一半才蓋的東西要多久：每日出勤各種任務第一次出現時花的毫秒（沒降速；手機約 ×5）。各跑兩次，看第二次有沒有變快
export default async ({ ev }) => {
  await ev(async () => { __save.quality = 0; await __game.play({ ...__daily.dailyMission(__daily.planFor('2026-12-25')), weather: 'grey', mod: {}, *run() { yield () => false } }) })
  for (let r = 0; r < 2; r++) console.log('第' + (r + 1) + '次', JSON.stringify(await ev(() => { const g = __game, D = __daily, o = {}; g.engine.stopRenderLoop(); for (const k of Object.keys(D.OPS)) { const a = performance.now(); D.OPS[k].run(g, D.rng(7)).next(); const b = performance.now(); g.sim(1 / 60); g.scene.render(); const c = performance.now(); g.sim(1 / 60); g.scene.render(); o[k] = [b - a, c - b, performance.now() - c].map((x) => +x.toFixed(1)) } return o })))
}
