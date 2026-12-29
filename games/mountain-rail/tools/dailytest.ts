// node tools/dailytest.ts：檢查 400 天的時刻表都排得出來、開得完、天天不一樣，舊存檔能升級
import { tableOf, timetable, addDay, dailyById, dayKey, levelOf } from '../src/daily.ts'
import { MISSIONS, legsOf } from '../src/missions.ts'
import { A, DA, C, DN, DS, STOPS, PATHS } from '../src/route.ts'
import { upgrade, townLv } from '../src/save.ts'
const OLD: [string, string][] = [["d-2026-12-20-0-3","平地普通車"],["d-2026-12-20-1-3","回程普通車"],["d-2026-12-20-2-3","末班夜車"],["d-2026-12-21-0-3","郵便快車"],["d-2026-12-21-1-3","檜木專列"],["d-2026-12-21-2-3","夜行上山"],["d-2026-12-22-0-3","上山普通車"],["d-2026-12-22-1-3","下山普通車"],["d-2026-12-22-2-3","除障列車"],["d-2026-12-23-0-3","平地普通車"],["d-2026-12-23-1-3","雲海觀景列車"],["d-2026-12-23-2-3","末班夜車"],["d-2026-12-24-0-3","郵便快車"],["d-2026-12-24-1-3","回程普通車"],["d-2026-12-24-2-3","夜行上山"],["d-2026-12-25-0-3","上山普通車"],["d-2026-12-25-1-3","檜木專列"],["d-2026-12-25-2-3","除障列車"],["d-2026-12-26-0-3","平地普通車"],["d-2026-12-26-1-3","下山普通車"],["d-2026-12-26-2-3","末班夜車"],["d-2026-12-27-0-3","郵便快車"],["d-2026-12-27-1-3","雲海觀景列車"],["d-2026-12-27-2-3","夜行上山"]]
let bad = 0; const no = (t: string) => { bad++; if (bad < 20) console.log('BAD', t) }, count: Record<string, number> = {}
for (const lv of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) { let prev = '', k = '2026-12-25'; for (let i = 0; i < 400; i++, k = addDay(k, 1)) { const T = timetable(k, lv), names = T.map(m => m.name).join('/'); if (names === prev) no(`${k} 和昨天一樣 ${names}`); prev = names; if (new Set(T.map(m => m.name)).size < 3) no(`${k} 同天重複 ${names}`)
  if (JSON.stringify(timetable(k, lv).map(m => [m.name, m.mood, m.ev.map(e => (e as { s?: number }).s)])) !== JSON.stringify(T.map(m => [m.name, m.mood, m.ev.map(e => (e as { s?: number }).s)]))) no('不固定'); for (const m of T) if (dailyById(m.id, m.intro.slice(2))?.name !== m.name) no('續玩找不到班次')
  for (const m of T) { count[m.name + '｜' + m.mood] = (count[m.name + '｜' + m.mood] ?? 0) + 1; const L = legsOf(m); for (const l of L) if (l.b <= l.a || l.b > l.p.len) no(`${m.name} 里程反了 ${l.a} ${l.b}`)
    for (const e of m.ev) { if (!('s' in e)) continue; const p = e.p; if (p.inStruct(e.s) || p.inStruct(e.s + 6)) no(`${m.name} ${e.k} 落在橋或隧道 ${e.s}`); if (!L.some(l => l.p === p && e.s > l.a + 60 && e.s < l.b - 60)) no(`${m.name} ${e.k} 不在路段內 ${e.s}`); if ((e.k === 'tree' || e.k === 'rock') && STOPS.some(q => PATHS[q.path] === p && e.s > q.a - 70 && e.s < q.b + 60)) no(`${m.name} ${e.k} 在車站裡 ${e.s}`) } } } }
/* 改版前的存檔沒有記班次種類：要接回當時那張班表上的車，不是現在這張（答案是用舊版程式算出來抄下來的） */ for (const [id, want] of OLD) { const m = dailyById(id); if (m?.name !== want) no(`舊存檔 ${id} 接到 ${m?.name}，應該是 ${want}`) }
if (levelOf({ m1: 1, m2: 1, m3: 1, m4: 1 }) !== 4) no('雪山線通車後沒有升到第四級'); for (let i = 0, k = '2026-12-25'; i < 400; i++, k = addDay(k, 1)) for (const lv of [4, 5]) if (!timetable(k, lv).some(m => m.p === DS)) no(`${k} 等級 ${lv} 沒有雪山班`)
const old = upgrade({ v: 1, cash: 555, stars: { m1: 3, m2: 2 }, up: { loco: 2 } } as never); if (old.cash !== 555 || old.up.loco !== 2 || old.up.sand !== 0 || old.v !== 2 || !(old.town.sk === 4) || !Array.isArray(old.got)) no('舊存檔升級 ' + JSON.stringify(old)); if (upgrade(null).v !== 2 || upgrade(old).town.sk !== 4) no('重複升級')
console.log(Object.entries(count).map(([a, b]) => a + ' ' + b).join('、')); console.log(dayKey(), timetable(dayKey(), 3).map(m => `${m.time} ${m.name} ${m.sub} ${m.mood}`).join('｜')); console.log('等級', [0, 2, 7, 30].map(townLv)); void [A, DA, C, DN]
for (const lv of [7,8]) {
  const key='2026-12-29', days=Array.from({length:21},(_,i)=>timetable(addDay(key,i),lv))
  for(let i=0;i<=14;i++){
    const week=days.slice(i,i+7)
    if(new Set(week.map(t=>t[1].intro)).size!==7 || week.some(t=>!t.some(m=>m.p===DS))) no('午班重複或缺雪山班')
    if(week.flat().filter(m=>m.timber).length!==lv-6) no('運木班解鎖順序')
  }
  for(const m of days.flat()){
    const q=dailyById(m.id,m.intro.slice(2))
    if(!q || q.look!==m.look || q.p!==m.p || q.timber!==m.timber || q.rain!==m.rain) no('跨日續玩換線或變天')
  }
  const s=upgrade({stars:lv===7?{t1:1}:{t1:2,t2:1},today:{k:key,lv:6},days:{[key]:[0,2,0]},up:{rotor:0}} as Parameters<typeof upgrade>[0])
  if(levelOf(s.stars)!==lv || s.days[key][1]!==2 || tableOf(s,key)[1].id!==timetable(key,6)[1].id ||
    tableOf(s,addDay(key,1))[1].id!==days[1][1].id) no('換版後當天的星星或班次錯置')
}
// 舊全破檔保留當天的班次。過霧線後下次排班才換第九級。
{
  const key='2026-12-29', stars=Object.fromEntries(MISSIONS.slice(0,MISSIONS.findIndex(m=>m.fog)).map(m=>[m.id,3]))
  const s=upgrade({v:2,cash:987,stars,up:{rotor:1},today:{k:key,lv:8},days:{[key]:[2,0,3]},seen:['x:couple']} as never)
  if(MISSIONS.find(m=>!s.stars[m.id])?.id!=='f1' || s.cash!==987 || s.seen.includes('x:push') ||
    s.seen[0]!=='x:couple' || JSON.stringify(s.stars)!==JSON.stringify(stars)) no('全破檔升級')
  s.stars.f1=3
  if(levelOf(s.stars)!==9 || s.days[key][0]!==2 || tableOf(s,key)[0].intro!=='d_flat') no('當日班表移位')
  const days=Array.from({length:14},(_,i)=>tableOf(s,addDay(key,i+1)))
  const trips=days.flat().filter(m=>m.fog)
  if(trips.length!==2 || trips.some(m=>!dailyById(m.id,m.intro.slice(2))?.fog) ||
    days.some(d=>!d.some(m=>m.p===DS))) no('霧線班次或跨日續玩')
}
{
  const key='2026-12-29', stars=Object.fromEntries(MISSIONS.filter(m=>!m.eve).map(m=>[m.id,3]))
  const s=upgrade({v:2,stars,cash:919,up:{rotor:2},today:{k:key,lv:9},days:{[key]:[1,2,3]},seen:['x:push']} as never)
  const next=()=>MISSIONS.find(m=>!s.stars[m.id])?.id
  if(next()!=='y1'||s.cash!==919||s.seen.join()!=='x:push'||s.up.rotor!==2) no('舊全破檔接調車場')
  s.stars.y1=2
  if(next()!=='y2')no('調車完成接夜車')
  s.stars.y2=3
  const week=Array.from({length:7},(_,i)=>tableOf(s,addDay(key,i+1)))
  const lake=week.flat().find(m=>m.eve==='lake')
  if(!lake||dailyById(lake.id,'lake')?.eve!=='lake'||levelOf(s.stars)!==10||
    s.days[key].join()!=='1,2,3'||tableOf(s,key)[2].id!==timetable(key,9)[2].id||
    week.some(d=>!d.some(m=>m.p===DS)))no('湖畔班次解鎖或舊班表移位')
}
console.log(bad ? `有 ${bad} 個問題` : '全部通過'); process.exit(bad ? 1 : 0)
