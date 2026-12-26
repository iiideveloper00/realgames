// node tools/dailytest.ts：檢查 400 天的時刻表都排得出來、開得完、天天不一樣，舊存檔能升級
import { timetable, addDay, dailyById, dayKey } from '../src/daily.ts'
import { legsOf } from '../src/missions.ts'
import { A, DA, C, DN, STOPS, PATHS } from '../src/route.ts'
import { upgrade, townLv } from '../src/save.ts'
let bad = 0; const no = (t: string) => { bad++; if (bad < 20) console.log('BAD', t) }, count: Record<string, number> = {}
for (const lv of [1, 2, 3]) { let prev = '', k = '2026-12-25'; for (let i = 0; i < 400; i++, k = addDay(k, 1)) { const T = timetable(k, lv), names = T.map(m => m.name).join('/'); if (names === prev) no(`${k} 和昨天一樣 ${names}`); prev = names; if (new Set(T.map(m => m.name)).size < 3) no(`${k} 同天重複 ${names}`)
  if (JSON.stringify(timetable(k, lv).map(m => [m.name, m.mood, m.ev.map(e => (e as { s?: number }).s)])) !== JSON.stringify(T.map(m => [m.name, m.mood, m.ev.map(e => (e as { s?: number }).s)]))) no('不固定'); if (dailyById(T[1].id)?.name !== T[1].name) no('續玩找不到班次')
  for (const m of T) { count[m.name + '｜' + m.mood] = (count[m.name + '｜' + m.mood] ?? 0) + 1; const L = legsOf(m); for (const l of L) if (l.b <= l.a || l.b > l.p.len) no(`${m.name} 里程反了 ${l.a} ${l.b}`)
    for (const e of m.ev) { if (!('s' in e)) continue; const p = e.p; if (p.inStruct(e.s) || p.inStruct(e.s + 6)) no(`${m.name} ${e.k} 落在橋或隧道 ${e.s}`); if (!L.some(l => l.p === p && e.s > l.a + 60 && e.s < l.b - 60)) no(`${m.name} ${e.k} 不在路段內 ${e.s}`); if ((e.k === 'tree' || e.k === 'rock') && STOPS.some(q => PATHS[q.path] === p && e.s > q.a - 70 && e.s < q.b + 60)) no(`${m.name} ${e.k} 在車站裡 ${e.s}`) } } } }
const old = upgrade({ v: 1, cash: 555, stars: { m1: 3, m2: 2 }, up: { loco: 2 } } as never); if (old.cash !== 555 || old.up.loco !== 2 || old.up.sand !== 0 || old.v !== 2 || !(old.town.sk === 4) || !Array.isArray(old.got)) no('舊存檔升級 ' + JSON.stringify(old)); if (upgrade(null).v !== 2 || upgrade(old).town.sk !== 4) no('重複升級')
console.log(Object.entries(count).map(([a, b]) => a + ' ' + b).join('、')); console.log(dayKey(), timetable(dayKey(), 3).map(m => `${m.time} ${m.name} ${m.sub} ${m.mood}`).join('｜')); console.log('等級', [0, 2, 7, 30].map(townLv)); void [A, DA, C, DN]
console.log(bad ? `有 ${bad} 個問題` : '全部通過'); process.exit(bad ? 1 : 0)
