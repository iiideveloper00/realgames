// 不開瀏覽器的規則檢查：每日遠征一整年的組合、舊存檔升級、巢位相鄰。node tools/logic.mjs
import { execFileSync } from 'node:child_process'
import { rolldown } from 'rolldown'
const f = 'artifacts/tmp/logic.bundle.mjs', b = await rolldown({ input: 'virtual', platform: 'node', plugins: [{ name: 'v', resolveId: (i) => (i === 'virtual' ? i : null), load: (i) => (i === 'virtual' ? `export * from '${process.cwd().replace(/\\/g, '/')}/src/game/daily.ts'; export * from '${process.cwd().replace(/\\/g, '/')}/src/save.ts'; export * from '${process.cwd().replace(/\\/g, '/')}/src/game/growth.ts'; export { CH, nextRun } from '${process.cwd().replace(/\\/g, '/')}/src/game/missions.ts'` : null) }] }); await b.write({ file: f, codeSplitting: false })
const G = await import('../' + f); const OLDDAYS = '["beetlemoonfade596802399","rescuemistbrisk591672760","defendmoonplain697863307"]'; let bad = 0; const ck = (n, ok, d = '') => { if (!ok) bad++; console.log(ok ? 'PASS' : 'FAIL', n, d) }
const N = 366, days = Array.from({ length: N }, (_, i) => G.makeDay(G.shift('2026-12-25', i))), cnt = (k) => days.reduce((o, d) => ((o[d[k]] = (o[d[k]] ?? 0) + 1), o), {})
ck('同一天每次都一樣', days.every((d) => JSON.stringify(d) === JSON.stringify(G.makeDay(d.key)))); ck('連兩天天候都不同', days.every((d, i) => !i || d.sky !== days[i - 1].sky)); ck('連兩天目標都不同', days.every((d, i) => !i || d.goal !== days[i - 1].goal)); const w = days.map((_, i) => new Set(days.slice(i, i + 7).map((d) => d.goal)).size).slice(0, N - 7); ck('任一週至少五種目標', Math.min(...w) >= 5, `最少 ${Math.min(...w)}`)
console.log('目標', JSON.stringify(cnt('goal')), '\n天候', JSON.stringify(cnt('sky')), '\n條件', JSON.stringify(cnt('cond')), '\n地圖', JSON.stringify(cnt('map')), '不同組合', new Set(days.map((d) => d.sky + d.goal + d.cond)).size)
for (const d of days.slice(0, 7)) console.log(' ', d.key, G.dayTitle(d), G.CONDS[d.cond].name)
{
  const old=G.fresh(); delete old.stamps
  for(const [i,d] of days.slice(10,17).entries())
    old.days[d.key]={stars:i%3+1,score:15,time:15,team:'worker',goal:d.goal}
  const s=G.migrate(old), earned=Object.keys(s.stamps).length
  ck('七天舊成績補發不同目標的收藏', earned===new Set(days.slice(10,17).map(d=>d.goal)).size)
  const first=days[10].goal
  G.stamp(s,first,3); G.stamp(s,first,1); G.stamp(s,first,0)
  s.days={}
  const resumed=G.migrate(JSON.parse(JSON.stringify(s)))
  ck('補玩不重複、零星不降級、過期不扣收藏', resumed.stamps[first]===3 && Object.keys(resumed.stamps).length===earned)
}
const key = '2026-12-28', original = G.makeDay(key, true)
delete original.old
const pending = G.migrate({ v: 2, delivered: 1, tips: [], snap: { step: 0, items: [], run: { kind: 'day', day: original } } })
ck('舊每日未結算仍沿用原題', pending.snap.run.day.old && G.makeDay(key, pending.snap.run.day.old).goal === original.goal && original.goal !== G.makeDay(key).goal)
ck('送過一份不推定學會操作', pending.tips.length === 0)
ck('新版空白教學紀錄不重新推定', G.migrate({ ...G.fresh(), mission: 4 }).tips.length === 0)
ck('第二關目標消失仍能繼續', G.CH[0][1].steps[0].done({ food: { byTag: () => null } }))
const m = days.map((d) => G.dayMission(d)); ck('每天都有三個星等條件', m.every((x) => x.stars.length === 3))
const v1 = { v: 1, mission: 4, food: 41, workers: 20, soldiers: 5, rooms: ['queen', 'granary', 'nursery', 'barracks', 'scent'], delivered: 20, lost: 4, quality: 'mid', music: 0.3, sfx: 0.6, time: 1800 }, s = G.migrate(v1); ck('v1 → v2 保留進度', s.v === 2 && s.food === 41 && s.workers === 20 && s.soldiers === 5 && s.rooms.length === 5 && new Set(s.rooms.map((r) => r.slot)).size === 5 && s.quality === 'mid' && s.time === 1800, JSON.stringify({ rooms: s.rooms, total: s.total, rank: G.RANKS[G.rankOf(s.total)].name, stars: s.stars })); const v0 = { ...s, stars: [3, 3, 3, 3, 2, 2, 1], best: [50, 60, 70, 80, 90, 100, 110], mission: 4, ch2: 3 }; delete v0.ch3; const s0 = G.migrate(v0); ck('第二階段存檔 → 花盆', s0.ch3 === 0 && s0.mission === 4 && s0.ch2 === 3 && s0.stars.length === 21 && s0.best.length === 21 && s0.stars[6] === 1 && s0.best[6] === 110 && s0.stars[8] === 0 && s0.total === s.total && s0.rooms.length === s.rooms.length); ck('12/28 以前的每日不變', JSON.stringify(['2026-12-25', '2026-12-26', '2026-12-27'].map((k) => G.makeDay(k).goal + G.makeDay(k).sky + G.makeDay(k).cond + G.makeDay(k).seed)) === OLDDAYS, JSON.stringify(['2026-12-25', '2026-12-26', '2026-12-27'].map((k) => G.makeDay(k).goal + G.makeDay(k).sky + G.makeDay(k).cond + G.makeDay(k).seed))); ck('升兩次不變', JSON.stringify(G.migrate(s)) === JSON.stringify(s))
{ const n = (o) => { const r = G.nextRun({ ...G.fresh(), ...o }); return r.kind === 'free' ? 'free ' + r.map : r.ch + '-' + r.i }, T = [['全新玩家', {}, '0-0'], ['草地玩到第三關', { mission: 2 }, '0-2'], ['草地破完', { mission: 4 }, '1-0'], ['廚房玩到一半', { mission: 4, ch2: 1, chap: 1 }, '1-1'], ['回草地自由覓食', { mission: 4, ch2: 1 }, '1-1'], ['兩章破完', { mission: 4, ch2: 3, chap: 1 }, '2-0'], ['還沒破完就先去花盆', { mission: 4, ch2: 1, ch3: 1, chap: 2 }, '2-1'], ['舊版全破接守護蜜田', { mission: 4, ch2: 3, ch3: 4, chap: 2 }, '2-4'], ['守護蜜田後接花瓣拼橋', { mission: 4, ch2: 3, ch3: 5, chap: 2 }, '2-5'], ['拼橋後接地下城', { mission: 4, ch2: 3, ch3: 6, chap: 2 }, '2-6'], ['地下城後接活的橋', { mission:4, ch2:3, ch3:8, chap:2 }, '2-8'], ['暴雨蟻筏後接大搬家', { mission:4,ch2:3,ch3:10,chap:2 },'2-10'], ['大搬家後接切葉', {mission:4,ch2:3,ch3:11,chap:2},'2-11'], ['切葉後接菌圃',{mission:4,ch2:3,ch3:12,chap:2},'2-12'], ['全破', { mission: 4, ch2: 3, ch3: 13, chap: 2 }, 'free pot']]; for (const [t, o, w] of T) ck('下一關：' + t, n(o) === w, n(o)) }
for (const x of [null, 3, 'x', {}, { v: 2, rooms: 5 }, { v: 1, rooms: ['???'] }]) try { const r = G.migrate(x); if (r.v !== 2 || !r.rooms.length) throw new Error('空') } catch (e) { ck('壞存檔 ' + JSON.stringify(x), false, String(e)) }
{
  const old = 'ant-empire-save', legacy = { ...G.fresh(), mission: 4, ch3: 4, food: 53 }
  const disk = new Map([[old, JSON.stringify(legacy)]])
  globalThis.localStorage = { getItem: k => disk.get(k) ?? null, setItem: (k,v) => disk.set(k,v), removeItem:k=>disk.delete(k), get length(){return disk.size}, key:i=>[...disk.keys()][i] }
  const upgrade = G.load()
  const damaged=G.migrate({v:2,mission:3,days:{'2026-12-28':null,'2026-12-29':{stars:2,score:60,time:60,team:'worker'}}})
  ck('每日壞一筆保留主線和其他日期',damaged.mission===3 && !damaged.days['2026-12-28'] && damaged.days['2026-12-29'].old)
  const partial={run:{kind:'story',ch:2,i:0},step:0,pot:{herd:[0,0,0]},items:[1,2].map(i=>({k:'petal',x:40*i,y:2,z:50}))}
  const savedRaft=G.migrate({...upgrade,snap:partial}).snap
  ck('復原已送到渡口的一片，剩兩片仍可拼完',savedRaft?.pot.raft===1 && savedRaft.items.length===2)
  for(const st of ['invalid','walk']) {
    const a={...partial,run:{kind:'story',ch:2,i:2},pot:{...partial.pot,active:[{st,pad:st==='walk'?3:0}]}}
    ck('異常瓢蟲不進入更新 '+st,!G.migrate({...upgrade,snap:a}).snap?.pot?.active?.length)
  }
  const badWave={run:{kind:'day',day:{...original,goal:'defend'}},step:0,wave:-1,items:[]}
  ck('防守負波次回到合法起點',G.migrate({...upgrade,snap:badWave}).snap?.wave===0)
  const farm = (herd, positions, step=2) => G.migrate({...upgrade, snap:{items:[],run:{kind:'story',ch:2,i:4},step,pot:{herd,positions,honey:12}}})
  const pos = {pad:1,slot:2,milk:.57}
  const full = Array.from({length:10},(_,slot)=>({...pos,slot}))
  ck('十隻蚜蟲位置正確照原位續玩',farm([0,10,0],full).snap?.pot.positions?.length===10)
  const restored = farm([0,5,0],full).snap
  ck('位置足夠時修復不足六隻的數量', restored?.pot.herd[1]===10 && restored.pot.positions.length===10)
  ck('舊快照補空敵軍，損壞元素不會進入套用', Array.isArray(farm([0,10,0],full).snap.foes) &&
    !G.migrate({...upgrade,snap:{...farm([0,10,0],full).snap,foes:[null]}}).snap)
  for (const positions of [[],...[null,{...full[0],pad:3},{...full[0],slot:14},{...full[0],milk:-1},full[1]].map(a=>[a,...full.slice(1)])]) {
    const saved = farm([0,10,0],positions)
    ck('異常位置退回合法數量', saved.snap && !saved.snap.pot.positions && saved.snap.pot.herd[1]===10)
  }
  const thin = {items:[],run:{kind:'story',ch:2,i:1},step:3,pot:{herd:[0,5,0]}}
  ck('牧場末段續玩會退回搬家，至少須有六隻',!G.migrate({...upgrade,snap:thin}).snap)
  ck('無法復耕只捨棄採蜜快照', !farm([0,0,0],[]).snap && farm([0,0,0],[]).food===53 && farm([0,0,0],[],4).snap)

  ck('只讀舊檔尚未寫入正式鍵', disk.size === 1 && disk.has(old))
  for (const run of [{kind:'story',ch:2,i:4},{kind:'day',day:original}]) {
    for (const step of [-1, .5, undefined, 999]) {
      const s = G.migrate({ ...upgrade, snap:{ run, step, items:[] } })
      ck('拒絕異常步驟 ' + run.kind + ' ' + step, !s.snap && s.food === 53 && s.ch3 === 4)
    }
  }
  ck('首次搬移沿用舊進度', upgrade.food === 53 && upgrade.ch3 === 4)
  const stale = await import('../'+f+'?old')
  const prior = stale.load()
  disk.set(old, JSON.stringify({...legacy,food:54}))
  const flush = () => globalThis.navigator?.locks?.request('ant-empire-save-v4', () => {})
  stale.store(prior); await flush()
  ck('搬移前舊頁更新不能被蓋掉', stale.behind() && disk.size===1)
  disk.set(old, JSON.stringify(legacy))
  upgrade.ch3 = 5; upgrade.stars[12] = 3; upgrade.best[12] = 197
  G.store(upgrade); await flush()
  ck('首次正常存檔才建立新版鍵', JSON.parse(disk.get('ant-empire-save-v4')).food===53)
  disk.set(old, JSON.stringify({ ...legacy, music: .1 }))
  const back = G.load()
  ck('舊版另存設定不截掉第五關', back.ch3 === 5 && back.stars[12] === 3 && back.best[12] === 197)
  for (const [ch, i] of [[0,4],[2,-1],[3,0],[1,3],[1,1.5]]) {
    const s = G.migrate({ ...back, snap: { run: { kind:'story', ch, i }, step:0, items: [] } })
    ck('略過無效續玩 ' + ch + '-' + i, !s.snap && s.food === 53)
  }
  const current = [...disk.keys()].find(k=>k !== old)
  ck('留存舊鍵供舊版使用', current && JSON.parse(disk.get(old)).ch3 === 4)
  // 兩頁同時排隊，第一頁寫完才輪到第二頁重新比對。
  const listeners = []
  globalThis.addEventListener = (name, fn) => { if (name==='storage') listeners.push(fn) }
  const A = await import('../'+f+'?a'), B = await import('../'+f+'?b')
  const a = A.load(), b = B.load(), queue = []
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:{locks:{request(key,fn) {
    queue.push([key,fn]); return Promise.resolve()
  }}}})
  a.food = 77; A.store(a); B.store(b); a.food = 99
  const locked = queue.length === 2 && queue[0][0] === queue[1][0]
  for (const [,fn] of queue) fn()
  ck('兩頁搶存只能由第一頁寫入當時的進度', locked && B.behind() && JSON.parse(disk.get(current)).food === 77)
  const C = await import('../'+f+'?c')
  const c = C.load(); C.store({...c,food:88}); C.isolateMeasurement()
  queue.at(-1)?.[1]()
  C.store({...c,food:999})
  ck('量測後不寫檔，隔離前暫存仍可接回', JSON.parse(disk.get(current)).food === 77 && [...disk.keys()].some(k=>k.includes(':pending:') && JSON.parse(disk.get(k)).save.food===88))
  const D = await import('../'+f+'?d')
  const d = D.load()
  queue.splice(3).forEach(([,fn])=>fn())
  ck('重開只接回量測前進度',d.food===88 && JSON.parse(disk.get(current)).food===88)
  navigator.locks.request = (_,fn) => new Promise(resolve => queue.push([_,()=>resolve(fn())]))
  const pending = D.store({...d,food:93})
  ck('排隊不是成功', typeof pending?.then==='function' && JSON.parse(disk.get(current)).food===d.food)
  const E = await import('../'+f+'?e')
  const recovered = E.load()
  ck('等鎖時關頁仍能接回', recovered.food===93)
  const [writer,reader] = queue.splice(3)
  writer[1]()
  const event = {key:current,newValue:disk.get(current)}
  listeners.at(-1)(event)
  reader[1]()
  listeners.at(-2)(event)
  ck('兩頁接收事件前後都不誤報',!D.behind() && !E.behind())
  ck('鎖內完成才回報', await pending && JSON.parse(disk.get(current)).food===93)
  ck('兩頁接回同一進度不誤報衝突', !E.behind())
  const lost = await import('../'+f+'?lost')
  lost.store({...lost.load(),food:94})
  queue.pop() // 模擬 WebView 被回收，原頁永遠拿不到鎖
  const restart = await import('../'+f+'?restart')
  const rescued = restart.load()
  const [,recover] = queue.pop()
  recover(); await Promise.resolve()
  ck('原頁未執行回呼，重開後接回並提交', rescued.food===94 && JSON.parse(disk.get(current)).food===94 && !restart.behind())
  // 開發版刻意使用自己的建置常數，確認不接管正式暫存。
  const bundleSave = async (name,src) => {
    const path=process.cwd().replace(/\\/g,'/')+'/src/save.ts'
    const build=await rolldown({input:path,platform:'node',plugins:[{name,load:id=>id.replace(/\\/g,'/')===path ? src : null}]})
    const file='artifacts/tmp/logic-'+name+'.mjs'
    await build.write({file,codeSplitting:false})
    return import('../'+file)
  }
  const {readFileSync}=await import('node:fs')
  const dev=await bundleSave('dev',readFileSync('src/save.ts','utf8').replaceAll('import.meta.env', "({MODE:'development'})"))
  const devKey=current+':pending:dev'
  disk.set(devKey,JSON.stringify({base:disk.get(current),at:100,save:{...rescued,food:111}}))
  queue.length=0
  const preview=dev.load()
  await new Promise(resolve=>setImmediate(resolve))
  ck('開發版不接管或刪除正式暫存',preview.food===94 && !dev.store(preview) && disk.has(devKey) && !queue.length)
  disk.delete(devKey)
  delete globalThis.navigator
  const oldSave=await bundleSave('previous',execFileSync('git',['show','5c1ff4e:src/save.ts'],{encoding:'utf8'}))
  const before=new Map(disk)
  disk.clear()
  disk.set('ant-empire-save-v3',JSON.stringify({...rescued,ch3:5}))
  const quota=await import('../'+f+'?quota'), limited=quota.load(), write=localStorage.setItem
  localStorage.setItem=(k,v)=>{
    if(k===current && [...disk.keys()].some(x=>x.includes(':pending:'))) throw new DOMException('full','QuotaExceededError')
    write(k,v)
  }
  ck('首次搬移只夠一份空間仍能存檔',await quota.store(limited) && JSON.parse(disk.get(current)).food===94)
  localStorage.setItem=write; disk.delete(current)
  const latest=await import('../'+f+'?latest'), win=latest.load()
  win.ch3=6; win.stars[13]=3; win.best[13]=47
  await latest.store(win)
  ck('從 v3 搬移保留舊鍵與原進度',win.food===94 && JSON.parse(disk.get('ant-empire-save-v3')).ch3===5)
  const older=oldSave.load(); older.music=.1
  ck('舊程式實際回寫仍保留第六關',older.ch3===5 && await oldSave.store(older) && latest.load().ch3===6 && latest.load().stars[13]===3 && latest.load().best[13]===47)
  disk.clear()
  disk.set(current,'{壞掉')
  const repair=await import('../'+f+'?repair'), reset=repair.load()
  reset.food=63
  ck('損壞 JSON 能重新寫入並讀回',await repair.store(reset) && repair.load().food===63)
  ck('損壞原文已保留',disk.get(current+':damaged')==='{壞掉')
  disk.set(current,'{"v":99}')
  const future=await import('../'+f+'?future'), empty=future.load()
  ck('未知版本不會被設定或新進度覆寫',!await future.store(empty,'music')&&!await future.store(empty)&&disk.get(current)==='{"v":99}')
  disk.set(current,'{again')
  const staleRepair=await import('../'+f+'?staleRepair'), staleReset=staleRepair.load()
  disk.set(current,JSON.stringify(rescued))
  ck('壞檔已由別頁修好時不可覆寫',!await staleRepair.store(staleReset) && JSON.parse(disk.get(current)).food===94)
  disk.clear(); for(const [k,v] of before) disk.set(k,v)
  const F = await import('../'+f+'?f'), H = await import('../'+f+'?h')
  const progress = F.load(), volume = H.load()
  volume.music=.19
  await H.store(volume,'music')
  progress.ch3=5; progress.best[12]=101
  ck('另一頁改音量仍可結算', await F.store(progress) && G.load().music===.19 && G.load().best[12]===101)
  volume.sfx=.11
  await H.store(volume,'sfx')
  ck('設定不回寫舊進度', G.load().sfx===.11 && G.load().best[12]===101)
  const first = G.load()
  ck('同一分頁可連續存檔', G.store(first) && G.store(first))
  const newer = JSON.stringify({ ...first, mission: 3 }); disk.set(current, newer)
  ck('另一分頁先寫入後拒絕舊進度', !G.store(first) && G.behind() && disk.get(current) === newer)
}
console.log('等級門檻', G.RANKS.map((r) => r.name + r.at).join(' '), '\n蓋滿花費', Object.values(G.ROOMS).flatMap((r) => r.cost).reduce((a, b) => a + b, 0)); process.exit(bad ? 1 : 0)
