// 標題畫面跟著下一趟的天色：第一次、第二關、每日出勤、巡邏，按下大鍵到能飛要多久；截圖 tt_*
export default async ({ p, ev, snap, wait }) => {
  await ev(() => { window.go = async () => { const t = performance.now(), n = __game.next(); document.querySelector('.menu [data-a=go]').click(); while (!(__game.mode === 'play' && !document.querySelector('.fade.show'))) await new Promise((r) => setTimeout(r, 15)); return { id: n.id, w: n.weather, ms: Math.round(performance.now() - t), same: n === __game.mission, sky: __game.env.w === undefined ? 0 : __game.env.w.sunI } } })
  await wait(400); await snap('tt_first'); console.log('第一次', JSON.stringify(await ev(() => go())))
  for (const [k, set] of [['second', { m1: 1 }], ['daily', { m1: 1, m2: 1 }]]) { await ev(async (s) => { __save.done = {}; for (const k in s) __save.done[k] = { stars: 3, best: 99 }; __save.daily = {}; await __game.toTitle() }, set); await wait(700); await snap('tt_' + k); console.log(k, JSON.stringify(await ev(() => go()))) }
  await ev(async () => { for (const m of __game.missions()) __save.done[m.id] = { stars: 3, best: 99 }; const d = new Date(), k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; __save.daily[k] = { s: 1, n: 1, c: [1, 1, 1] }; await __game.toTitle() }); await wait(600); await snap('tt_patrol'); console.log('patrol', JSON.stringify(await ev(() => go())))
}
