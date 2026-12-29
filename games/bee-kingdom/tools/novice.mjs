import { Sim,save,project,field,daily,input } from './test.mjs'
import assert from 'node:assert/strict'
import { performance } from 'node:perf_hooks'

const start=performance.now()
const configs=save.levels.map(level=>[level,7])
for(const kind of ['foxglove','sunflower']) {
  let seed=1
  while(daily('2026-12-29',seed).patch.kind!==kind) seed++
  configs.push(['daily',seed])
}
const sizes=[640/300,915/412,16/9]
const rows=[]
const icons={orient:'tree',home:'home',cell:'cell',stage:'dance',dance:'dance',dew:'honey',
  wet:'heat',spot:'fan',fanning:'fan',rescue:'friend',cover:'rain',guard:'team',wave:'shake',
  bait:'hornet',chase:'surround',ball:'shake',queen:'queen',door:'home',follow:'queen',
  regroup:'team',branch:'branch',migration:'tree',chain:'gather'}
function check(g,s,i) {
  const t=s.target
  assert.ok(t && t.place===s.place && t.r>0 && Math.abs(t.p.distanceTo(s.bee.p)-t.dist)<0.001,'目標距離')
  const m=project(t.p,s.cam,i.aspect)
  assert.ok(Number.isFinite(m.angle) && Math.max(Math.abs(m.x),Math.abs(m.y))<=1.00001,'標記超界')
  if(!m.on) assert.ok(Math.max(Math.abs(m.x),Math.abs(m.y))>0.9999,'邊緣箭頭')
  assert.ok(s.steps.length===3 && s.steps[s.step] && s.actionReady===!!s.action,'步驟或按鈕')
  assert.equal(new Set(s.steps).size,s.steps.length,'步驟重複')
  assert.equal(s.steps[s.step],t.icon,'亮格與目標不符')
  const kind=g.flower?.kind
  const expected=g.stage==='rim'?(g.index===4?'rain':'friend'):
    ['flower','forage'].includes(g.stage)?(kind==='sunflower'||kind==='foxglove'?kind:'flower'):icons[g.stage]
  assert.equal(t.icon,expected,g.stage+' 段落圖示')
  const {pts,n}=s.path
  assert.ok(n>0 && n<=64,'光路消失')
  assert.ok(Math.hypot(pts[0]-s.bee.p.x,pts[1]-s.bee.p.y,pts[2]-s.bee.p.z)<0.001,'光路起點')
  for(let j=1;j<n;j++) {
    const k=3*j,x=pts[k],y=pts[k+1],z=pts[k+2]
    const len=Math.hypot(x-pts[k-3],y-pts[k-2],z-pts[k-1])
    assert.ok(len<=25.001 && (j===n-1||len>=5.999),'光路間隔 '+len)
    if(s.place==='meadow') {
      assert.ok(y>field.groundY(x,z),'光路穿地')
      assert.ok(Math.hypot(x,z)>45 || (Math.abs(x)<13&&z<=-36),'光路穿舊樹 '+x+' '+z)
      assert.ok(Math.hypot(x-120,z+2750)>51 || (Math.abs(x-120)<13&&z>=-2704),'光路穿新樹')
    }
  }
  if(n<64) {
    const j=(n-1)*3
    assert.ok(Math.hypot(pts[j]-t.p.x,pts[j+1]-t.p.y,pts[j+2]-t.p.z)<0.011,'光路未到目標')
  }
}
function run(level,seed,player,trial) {
  let g=new Sim(save.newSave(),seed)
  g.start(level)
  const i=input(),random=field.rng(177+trial),key=level==='daily'?daily(undefined,seed).patch.kind:level
  i.aspect=sizes[trial%3]
  let first=Infinity,last=0,gap=0,missing=0,fail=0,closest=Infinity,tag='',since=0
  let paused=false,reloaded=false,wrong=0,angle=0,delay=0,reason=''
  const dt=1/30
  for(let frame=0;frame<30*220 && g.state.phase!=='won';frame++) {
    const s=g.state,t=s.target,d=s.dance,c=s.coach
    const badge=t && project(t.p,s.cam,i.aspect)
    i.press=false
    i.tap=null
    i.mx=i.my=0
    if(s.phase==='play') {
      if(!t) { missing+=dt; fail++;break }
      const id=[t.icon,t.p.x,t.p.y,t.p.z,s.action,d.phase,d.lap,s.beat.count].join('/')
      const changed=id!==tag
      if(changed) {
        tag=id
        since=s.time
        delay=0
        closest=t.dist
        wrong=0.45+random()*1.5
        angle=random()*Math.PI*2
      }
      if(changed || frame%15===0) {
        try {check(g,s,i)} catch(e) { fail++; reason=e.message+' '+g.stage+' '+s.time.toFixed(2);break }
      }
      const norm=Math.hypot(badge.x,badge.y)||1
      if(player==='d' && s.time<8) {
        i.mx=-c.x
        i.my=-c.y
      } else if(player==='e' && s.time-since<wrong) {
        i.mx=Math.sin(angle)
        i.my=Math.cos(angle)
        i.press=random()<0.065
      } else if(player==='a') {
        if(c.show) delay+=dt
        if(delay>=1) {
          if(c.kind==='button') i.press=true
          else {i.mx=c.x;i.my=c.y}
        }
      } else if(player==='c') {
        if(frame%9===0) i.tap={x:badge.x,y:badge.y}
      } else if(s.actionReady) i.press=true
      else {
        i.mx=badge.x/norm
        i.my=badge.y/norm
      }
      if(player==='e' && !paused && s.time>2) {
        // 主迴圈暫停不送 dt，背景十秒也不能消耗拍窗。
        const before=JSON.stringify(s)
        for(let f=0;f<300;f++) g.step(0,i)
        assert.equal(JSON.stringify(s),before)
        paused=true
      }
      if(player==='e' && !reloaded && s.time>5) {
        g.checkpoint()
        const disk=save.loadSave()
        g.save.timestamp=disk.timestamp
        assert.ok(save.saveGame(g.save))
        const next=new Sim(save.loadSave())
        assert.ok(next.resume())
        assert.equal(next.state.time,s.time)
        assert.equal(next.stage,g.stage)
        assert.ok(next.state.bee.p.equals(s.bee.p))
        g=next
        reloaded=true
      }
    }
    const oldHeat=s.weather.heat,oldBall=s.hornet.heat,oldRun=d.run
    g.step(dt,i)
    const after=g.state
    const success=Object.keys(g.learned).length>0
    if(success && first===Infinity) first=after.time
    if(after.phase==='play' && !after.target) missing+=dt
    const advance=after.target && after.target.dist<closest-(after.place==='hive'?0.15:1)
    if(advance) closest=after.target.dist
    const event=after.events.some(e=>['land','collect','pollen','step','recruit','join','greet','beat','build','cellfill','win','surround','chase','cool','cluster','arrive','pour'].includes(e.type))
    if(advance||event||after.weather.heat!==oldHeat||after.hornet.heat!==oldBall||after.dance.run!==oldRun) last=after.time
    gap=Math.max(gap,after.time-last)
    after.events.length=0
  }
  const s=g.state
  if(s.phase!=='won' || first>10 || gap>15 || missing>0 || (player==='e' && !(paused&&reloaded))) fail++
  if(fail) console.error('FAIL',key,player,trial,reason,g.stage,s.time.toFixed(2),s.target?.dist.toFixed(2),first,gap)
  return {level:key,player,first,gap,missing,time:s.time,fail}
}
for(const [level,seed] of configs) for(const player of 'abcde') {
  const attempts=[]
  for(let trial=0;trial<(player==='e'?3:1);trial++) attempts.push(run(level,seed,player,trial))
  const row={...attempts[0]}
  for(const field of ['first','gap','missing','time','fail']) row[field]=Math.max(...attempts.map(a=>a[field]))
  rows.push(row)
}
console.log('關卡 玩家 首次成功 最久停滯 無目標 過關 失敗（秒，e 取三次最大值）')
for(const r of rows) console.log(r.level,r.player,...[r.first,r.gap,r.missing,r.time].map(x=>x.toFixed(2)),r.fail)
const elapsed=(performance.now()-start)/1000
const passed=rows.filter(r=>r.fail===0).length
console.log(passed+'/'+rows.length,'通過，耗時',elapsed.toFixed(2),'秒')
for(const player of 'ab') {
  const total=rows.filter(r=>r.player===player && save.levels.includes(r.level)).reduce((sum,r)=>sum+r.time,0)
  console.log('六關合計',player,total.toFixed(2),'秒')
  assert.ok(total>=(player==='a'?510:390),'六關時長不足 '+player)
  const threat=rows.find(r=>r.level==='hornet' && r.player===player)
  assert.ok(threat.time>=55 && threat.time<=75,'大黃蜂應為 55–75 秒')
}
if(passed!==rows.length||elapsed>60) process.exitCode=1
