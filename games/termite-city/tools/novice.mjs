import {sim} from './sim.mjs'
import assert from 'node:assert/strict'
const {levels,fresh,rng,controls,clear,V}=sim
const start=performance.now()
const dt=1/60
let failed=0
function play(make,mode,seed) {
  const random=rng(seed)
  let g=make(fresh())
  const pause=new sim.Pause()
  const input=controls(),v=new V()
  let first=Infinity,longest=0,noGoal=0,missing=0,progress=0,last=0
  let min=Infinity,age=0,mark='',prev='',errors=0,reload=false
  let t=0,wrong=0,imitateAt=Infinity
  for(let i=0;i<10800 && !g.done;i++) {
    t=i*dt
    const p=g.hero.p,goal=g.goal,d=p.dist(goal.p)
    const key=[g.round,g.step,g.count,g.repair,g.progress].join('-')
    if(key!==prev) {
      age=0
      imitateAt=Infinity
      min=Infinity
      mark=goal.p.clone()
      prev=key
      wrong=mode==='random'?random()*1.5:0
    }
    if(!g.busy) {
      age+=dt
      const path=g.guide.path
      const ok=goal && path.length && path.at(-1).dist(goal.p)<2
      missing=ok?0:missing+dt
      noGoal=Math.max(noGoal,missing)
      if(i%30===0) {
        if(!ok || mark.dist(goal.p)>.2 || g.steps[g.step]!==(
          g.level===3 && !g.near?(g.count===0 && !g.climbing?'heat':'move'):
          g.level>=5?(g.climbing && !g.near?'move':goal.icon):g.carrying && !g.near?'move':goal.icon)) errors++
        for(let j=1;j<path.length;j++) {
          if(!clear(g.field,path[j-1],path[j])) { if(!errors) console.log("blocked",g.count,path[j-1],path[j]); errors++ }
        }
      }
      if(d<min-.75 || progress!==g.progress) {
        min=d
        last=t
        progress=g.progress
      }
      longest=Math.max(longest,t-last)
    }
    input.x=input.y=0
    const ready=g.near
    // Finish the demonstrated gesture even if the hand fades during the drag.
    if(g.guide.demo) imitateAt=Math.min(imitateAt,t+1)
    const mimic=mode!=='finger' || t>=imitateAt
    if(mimic && !g.busy) {
      if(mode==='tap') {
        if(i%18===0) input.tap=true
      } else if(ready) input.press=true
      else {
        v.copy(goal.p).add(p,-1)
        const sign=mode==='reverse' && t<8?-1:1
        const norm=Math.hypot(v.x,v.z)||1
        input.x=sign*v.x/norm
        input.y=-sign*v.z/norm
      }
    }
    if(mode==='random' && !g.busy) {
      if(age<wrong) {
        input.x=-.9
        input.y=.6
        input.press=i%8===0
      }
      if(!reload && g.round===1 && (g.level!==1 || !g.carrying) && age>.1) {
        const save=structuredClone(g.save)
        g=make(save)
        reload=true
        prev=''
        continue
      }
      if(i%481===0) {
        const before=JSON.stringify([g.time,g.hero.p,g.save])
        pause.manual=true
        pause.portal=true
        pause.portal=false
        assert.ok(pause.stopped)
        pause.manual=false
        pause.hidden=true
        const run=()=>g.tick(dt,input)
        for(let frame=0;frame<600;frame++) pause.step(run)
        pause.hidden=false
        assert.equal(JSON.stringify([g.time,g.hero.p,g.save]),before)
      }
    }
    g.tick(dt,input)
    if(g.successes && first===Infinity) first=t+dt
  }
  if(!g.done || first>10 || longest>15 || noGoal>2 || errors) {
    failed++
    console.log('CHECK',g.hero.p,g.round,g.step,g.guide.idle,errors,g.count,g.goal.p,g.guide.path.length)
  }
  console.log(mode,seed,...[first,longest,noGoal,t+dt].map(n=>n.toFixed(2)),errors)
}
const dates=[]
for(let i=1;i<=366 && dates.filter(Boolean).length<4;i++) {
  const date=new Date(Date.UTC(2027,0,i)).toISOString().slice(0,10)
  dates[sim.dailyPlan(date).shape]??=date
}
assert.equal(dates.filter(Boolean).length,4)
for(const [i,make] of [...levels.slice(0,6),...dates.map(date=>s=>sim.daily(s,date))].entries()) {
  console.log('Level',i<6?i+1:'daily-'+(i-6),'mode seed first longest missing clear failures')
  for(const mode of ['finger','marker','tap','reverse']) play(make,mode,0)
  for(const seed of [12,71,109]) play(make,'random',seed)
}
const seconds=(performance.now()-start)/1000
console.log('elapsed',seconds.toFixed(2),'s, failed',failed)
assert.equal(failed,0)
assert.ok(seconds<60)
