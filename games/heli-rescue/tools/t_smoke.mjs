// 健全檢查：標題、進第一關、教學手勢、直拿、每日出勤，各一張圖（sm_*）
export default async ({ p, ev, snap, wait }) => {
  await snap('sm_title'); await ev(() => { document.querySelector('.menu [data-a=go]').click() }); await p.waitForFunction(() => __game.mode === 'play' && !document.querySelector('.fade.show'), { timeout: 40000 }); await wait(2200); await snap('sm_m1'); console.log(await ev(() => JSON.stringify({ goal: __game.goalText, teach: __game.hud.teachK, nw: document.getElementById('hud').className })))
  await ev(async () => { __save.done.m1 = { stars: 3, best: 120 }; const D = __daily; await __game.play(D.dailyMission(D.planFor('2026-12-25'))) }); await wait(1500); await snap('sm_day'); await ev(async () => { await __game.play(__game.missions()[1], true); const g = __game, v = g.nearestWaiting(), t = v.center(); g.place(g.fl.pos.clone().set(t.x, t.y + 16, t.z), 0.5); g.hud.les.show('lower', 0.6) }); await wait(1200); await snap('sm_hoist')
}
