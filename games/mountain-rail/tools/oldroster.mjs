// node tools/oldroster.mjs <改版前的 src 資料夾>：舊存檔當天的班表要和舊版程式排的一模一樣（400 天 × 3 個等級）
import { pathToFileURL } from 'node:url'
const O = await import(pathToFileURL(process.argv[2] + '/daily.ts').href), N = await import('../src/daily.ts'), { upgrade } = await import('../src/save.ts')
const flat = T => JSON.stringify(T.map(m => [m.id, m.name, m.time, m.mood, m.look, m.intro, m.steps.map(s => [s.k, s.s]), m.ev.map(e => [e.k, e.s])])); let bad = 0, moved = 0, n = 0
for (const lv of [1, 2, 3]) for (let i = 0, k = '2026-12-20'; i < 400; i++, k = N.addDay(k, 1)) {
  const S = upgrade({ v: 2, stars: { m1: 3 }, up: { loco: 1, coach: 0, boiler: 0, brake: 0, sand: 0, view: 0, diesel: 0 }, today: { k, lv }, days: { [k]: [0, 3, 0] } }), a = flat(O.timetable(k, lv)); n++
  if (a !== flat(N.tableOf(S, k))) { if (bad++ < 3) console.log('BAD', k, lv, a, flat(N.tableOf(S, k))) } if (a !== flat(N.timetable(k, lv))) moved++
  const T = upgrade(JSON.parse(JSON.stringify(S))); if (!T.today.old || T.days[k][1] !== 3) bad++; for (const m of O.timetable(k, lv)) if (N.dailyById(m.id)?.intro !== m.intro) bad++
}
console.log(`${n} 天，沒接上的 ${bad}；不修的話會換車的 ${moved} 天`); process.exit(bad ? 1 : 0)
