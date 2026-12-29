// node tools/novice.mjs [--levels=1,7,star,flight2] [--report]
import {spawnSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
const args=process.argv.slice(2)
const levels=args.find(a=>a.startsWith('--levels='))?.slice(9).split(',')
if(levels?.some(s=>!/^[\w-]+$/.test(s)))throw Error('請使用關卡代號，以逗號分隔')
const tests=['tests/unit/novice.test.ts']
if(!levels)tests.push('tests/unit/rappel.test.ts','tests/unit/storm.test.ts','tests/unit/dailyCoach.test.ts')
const filter=levels?['-t',' 關 ('+levels.join('|')+')$']:[]
const r=spawnSync(process.execPath,['node_modules/vitest/vitest.mjs','run',...tests,...filter,'--reporter=verbose','--maxWorkers=2'],
  {encoding:'utf8',maxBuffer:8*1024*1024,timeout:180000})
process.stdout.write(r.stdout??'')
process.stderr.write(r.stderr??'')
if(r.error)throw r.error
if(r.status!==0)process.exit(r.status??1)
const rows=r.stdout.split(/\r?\n/).filter(line=>line.startsWith('915 | ')).map(line=>line.split(' | ').slice(1))
for(const level of levels??new Set(rows.map(r=>r[0]))){
  const users=rows.filter(r=>r[0]===level).map(r=>r[1])
  for(const u of ['a','b','c','d','e28','e1729','e5801'])if(!users.includes(u))throw Error('缺少結果 '+level+' '+u)
}
if(!rows.length)throw Error('沒有量到關卡')
if(args.includes('--report')){
  const title=['# 火星基地逐關模擬','',
    '**原本不過、這輪修好的關**　自由收成、二號溫室、觀景圓頂、二號居住艙曾誤進艙。每日搶修重讀模組後，舊的清灰和接線判斷會卡住。','',
    '915 × 412，步長 0.05 秒。A 跟示範慢一秒，B 推向標記，C 點目標，D 反推八秒、放手三秒後跟示範，E 為三組固定種子。時間單位為秒。首次操作是模擬器可接受輸入的時間，不含網路和繪圖。','',
    '每列從該關就緒開始計時。地面使用平地和簡化車身，互動與任務條件走遊戲程式。選單和演出簡化，基地計畫從點數足夠開始，採收以收到作物為止。暫停與背景時間不列入停滯。','',
    'E 在步驟切換時抽取誤按、反走、暫停、背景或序列化重掛。場景與每日任務物件保留，不涵蓋作業系統終止程序。靜止跳動指目標、角色和朝向固定時單次位移超過 40 px，另有小幅晃動測試。','',
    '|關卡|玩家|可操作|最久停滯|失敗|路徑抽查|過關|無目標|靜止跳動|步驟錯配|',
    '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|']
  writeFileSync(levels?'NOVICE-28-selection.md':'NOVICE-28.md',[...title,...rows.map(r=>'|'+r.join('|')+'|'),''].join('\n'))
}
console.log(rows.length+' runs / '+new Set(rows.map(r=>r[0])).size+' levels')
