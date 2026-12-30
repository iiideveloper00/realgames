import {sim} from './sim.mjs'
import assert from 'node:assert/strict'
const {V,Field,Walker,mesh,chamber,levels,fresh,controls,Journal,KEY}=sim
const ball=new Field((x,y,z)=>Math.hypot(x,y-17,z)-21)
const edges=new Map(),normals=new Map()
let seams=0
for (const key of ball.dirty) {
  const {vertices:v,indices:t}=mesh(ball,key)
  const names=[]
  for(let i=0;i<v.length;i+=10) {
    const name=v.slice(i,i+3).join()
    const n=v.slice(i+3,i+6).join()
    if(normals.has(name)) {
      seams++
      assert.equal(normals.get(name),n)
    }
    normals.set(name,n)
    names.push(name)
  }
  for(let i=0;i<t.length;i+=3) for(let j=0;j<3;j++) {
    const edge=[names[t[i+j]],names[t[i+(j+1)%3]]].sort().join('|')
    edges.set(edge,(edges.get(edge)||0)+1)
  }
}
assert.ok(seams>0 && edges.size>500)
for(const n of edges.values()) assert.equal(n,2)
console.log('Closed surface',edges.size,'edges,',seams,'shared vertices')
const f=new Field((x,y,z)=>y)
f.addMud(new V(0,0,0),6,new V(0,1,0),5)
const a=new Walker(new V(-10,1,0),f)
const right=new V(1,0,0)
let peak=0
for(let i=0;i<260;i++) {
  a.walk(right,.1)
  peak=Math.max(a.p.y,peak)
  assert.ok(Math.abs(f.sample(a.p))<.1)
}
assert.ok(peak>3 && a.p.x>6)
const wall=new Field((x,y,z)=>Math.min(y,Math.abs(x)-2.5))
wall.carve(new V(0,3,0),6)
const b=new Walker(new V(-10,1,0),wall)
for(let i=0;i<225;i++) b.walk(right,.1)
assert.ok(b.p.x>7)
console.log('Walked over mud and through carved wall')
let data=null
const store={getItem:()=>data,setItem:(k,v)=>{assert.equal(k,KEY);data=v}}
const first=new Journal(store),stale=new Journal(store)
first.data.cm=6
assert.ok(first.write())
assert.ok(!stale.write())
first.isolated=true
assert.ok(!first.write())
assert.equal(JSON.parse(data).cm,6)
const stranded=levels[0](fresh())
const idle=controls()
for(let i=0;i<1200;i++) stranded.tick(1/60,idle)
assert.equal(stranded.hero.phase,0)
for(let i=0;i<2100;i++) stranded.tick(1/60,idle)
assert.ok(stranded.successes>=1)
assert.deepEqual(stranded.save.learned,{})
const learner=levels[0](fresh())
for(const action of ['scoop','stick']) {
  const cmd=controls()
  cmd.tap=true
  for(let i=0;i<900 && !learner.near;i++) learner.tick(1/60,cmd)
  for(let i=0;i<60;i++) learner.tick(1/60,cmd)
  assert.ok(learner.near && learner.guide.demo && !learner.busy)
  assert.equal(learner.goal.icon,action)
  assert.equal(learner.save.learned[action],undefined)
  if(action==='scoop') cmd.press=true
  else cmd.tap=true
  learner.tick(1/60,cmd)
  assert.equal(learner.save.learned[action],undefined)
  while(learner.acting) learner.tick(1/60,cmd)
  assert.equal(learner.save.learned[action],true)
}
console.log('Roof: distant taps wait for a fresh scoop and stick pass')
for(const [x,z] of [[-21,50],[-4,-50]]) {
  const roof=levels[0](fresh()),cmd=controls()
  roof.jump(1)
  roof.hero.place(new V(x,4,z))
  roof.guide.reset()
  roof.refresh()
  cmd.tap=true
  for(let i=0;i<1200 && !roof.near;i++) roof.tick(1/60,cmd)
  assert.ok(roof.near && roof.carrying && !roof.save.assisted)
  assert.equal(roof.successes,0)
}
console.log('Both side tunnels lead back to the roof without rescue')
const g=levels[0](fresh())
for(let i=0;i<1199;i++) g.tick(1/60,controls())
assert.equal(g.hero.phase,0)
g.auto=true
const input=controls()
let checkpoint
const deliveries=[0,0,0]
let previous=-1
for(let i=0;i<9000 && !g.done;i++) {
  const job=g.build.queue[0]
  const count=g.build.placed
  g.tick(1/60,input)
  if(g.build.placed>count) {
    if(deliveries[g.round-1]++) assert.ok(i-previous>=7 && i-previous<=15)
    previous=i
    assert.ok(job.ant.p.dist(job.p)<8)
  }
  if(g.round===3 && !checkpoint) checkpoint=structuredClone(g.save)
}
assert.deepEqual(deliveries,[2,6,12])
const resume=levels[0](checkpoint)
for(let i=0;i<185;i++) resume.tick(1/60,input)
assert.ok(resume.done && resume.save.cm===6)
assert.ok(g.done)
assert.deepEqual(g.save.learned,{})
assert.equal(g.build.placed,20)
for(let x=-9;x<=9;x++) for(let z=-9;z<=9;z++) {
  assert.ok(g.field.raycast(new V(x+9,24,z-9),new V(0,1,0),20),'roof opening')
}
console.log('Save isolation, unlearned timeout, 20 deliveries and sealed roof pass')
const test=chamber()
test.dirty.clear()
const times=[]
for(let i=0;i<15;i++) {
  test.addMud(new V(12+i*.2,34,-9),3,new V(0,-1,0))
  for(const key of test.dirty) {
    const t=performance.now()
    mesh(test,key)
    if(i>=2) times.push(performance.now()-t)
  }
  test.dirty.clear()
}
times.sort((a,b)=>a-b)
console.log('Chunk ms p95 / max',times[Math.floor(.95*times.length)].toFixed(3),times.at(-1).toFixed(3))
// Wall-clock peaks belong to whatever else this shared machine runs; the median is ours.
assert.ok(times[times.length>>1]<5)

// Load a real version-one shape, without any chapter or rating keys.
const legacy={version:1,rooms:1,cm:6,round:0,loaded:false,learned:{move:true},bites:[],stamp:72}
const old=new Journal({getItem:()=>JSON.stringify(legacy),setItem:()=>assert.fail()})
assert.equal(sim.nextLevel(old.data),2)
assert.equal(old.data.learned.move,true)
assert.deepEqual(old.data.stars,[])
for (const level of [2,3,4]) {
  const make=levels[level-1]
  let run=make(fresh())
  const input=controls()
  for(let i=0;i<1200;i++) run.tick(1/60,input)
  assert.equal(run.hero.phase,0)
  assert.equal(run.successes,0)
  for(let i=0;i<2300 && !run.successes;i++) run.tick(1/60,input)
  assert.ok(run.successes && run.save.assisted)
  assert.deepEqual(run.save.learned,{})
  const save=old.data
  assert.equal(sim.nextLevel(save),level)
  run=make(save)
  let reloaded=false,shakes=0,cuts=0
  const listen=name=>{ if(name==='quake') shakes++; if(name==='dig') cuts++ }
  run.onEvent=listen
  for(let i=0;i<11000 && !run.done;i++) {
    if (!run.busy && i%18===0) input.tap=true
    run.tick(1/60,input)
    if(!reloaded && (level===4?run.repair===1:run.count===1)) {
      const restored=make(structuredClone(run.save))
      assert.equal(restored.mouth,run.mouth)
      assert.equal(restored.count,run.count)
      assert.equal(restored.repair,run.repair)
      assert.ok(restored.guide.path.length)
      run=restored
      run.onEvent=listen
      reloaded=true
    }
  }
  assert.ok(reloaded && run.done)
  assert.equal(run.colony.ants.length,[0,12,40,60,108][level])
  assert.equal(run.save.cm,[0,6,16,30,60][level])
  assert.equal(run.save.rooms,level)
  assert.equal(run.save.checkpoint,null)
  assert.ok(run.stars>=2)
  assert.equal(cuts,level===3?9:0)
  assert.equal(shakes,level===4?3:0)
  if (level===4) assert.equal(run.repair,3)
  assert.ok(run.save.learned[level===3?'dig':'stick'+run.capacity])
  Object.assign(save,run.save)
  console.log('Checkpoint, rescue, rating, population:',level,'pass')
}

for (const level of [5,6]) {
  const make=levels[level-1]
  assert.equal(sim.nextLevel(old.data),level)
  const idle=make(fresh())
  for(let i=0;i<1200;i++) idle.tick(1/60,controls())
  assert.equal(idle.successes,0)
  for(let i=0;i<600;i++) idle.tick(1/60,controls())
  assert.ok(idle.successes && idle.save.assisted)
  assert.deepEqual(idle.save.learned,{})
  let run=make(old.data),bang=0,restore=0
  const input=controls()
  const listen=name=>{ if(name==='bang' && !run.finish) bang++ }
  run.onEvent=listen
  for(let i=0;i<10800 && !run.done;i++) {
    if(!run.busy && i%18===0) input.tap=true
    run.tick(1/60,input)
    if(!restore && run.count===(level===5?7:17)) {
      const after=make(structuredClone(run.save))
      assert.equal(after.count,run.count)
      assert.equal(after.mouth,run.mouth)
      assert.equal(after.goal.icon,run.goal.icon)
      assert.ok(after.guide.path.length)
      run=after
      run.onEvent=listen
      restore++
    }
  }
  assert.ok(restore && run.done)
  assert.equal(bang,9)
  assert.equal(run.save.rooms,level)
  assert.equal(run.save.checkpoint,null)
  assert.equal(run.save.cm,level===5?150:300)
  Object.assign(old.data,run.save)
  console.log('Three alarms, checkpoint and completion:',level,'pass')
}
assert.equal(sim.nextLevel(old.data),7)
const finale=levels[5](fresh())
finale.jump(24)
const skip=controls()
skip.tap=true
finale.tick(1/60,skip)
assert.ok(!finale.done)
for (let i=0;i<241;i++) finale.tick(1/60,skip)
skip.tap=true
finale.tick(1/60,skip)
assert.ok(finale.done && finale.save.cm===300)
const peek=levels[4](fresh())
peek.jump(15)
const ray=new V(-38,12,1),toward=new V(0,0,-1)
assert.ok(!peek.field.raycast(ray,toward,27))
for(let i=0;i<205;i++) peek.tick(1/60,controls())
assert.ok(peek.field.raycast(ray,toward,27))
console.log('Eye slit, closure and four-second skip pass')
const city=old.data
city.lastDay='2026-12-01'
const gained=sim.overnight(city,'2027-01-05')
assert.ok(gained>=7 && gained<=14)
assert.equal(sim.overnight(city,'2027-01-05'),0)
assert.equal(sim.overnight(city,'2027-01-04'),0)
const day=sim.dailyPlan('2027-01-05')
for(let i=0;i<2;i++) {
  const work=sim.daily(city,day.date)
  work.auto=true
  for(let frame=0;frame<8000 && !work.done;frame++) work.tick(1/60,controls())
  assert.ok(work.done)
  assert.equal(city.cm,300+gained+day.gain)
  assert.equal(city.days.length,1)
  assert.deepEqual(city.days[0],{...day,cm:city.cm})
  assert.equal(city.bites.at(-1).shape,day.shape)
}
console.log('Legacy progression, overnight cap and same-day replay pass')


const pace=new sim.Pace()
assert.deepEqual(sim.resolution(915,412,2.625,0),{width:1830,height:824,canvas:2})
assert.deepEqual(sim.resolution(915,412,2.625,4),{width:1373,height:618,canvas:2})
assert.deepEqual(sim.resolution(800,400,1.5,4),{width:900,height:450,canvas:1.5})
assert.ok(sim.QUALITY.every(q=>q.samples===4 && q.scale>=.75))
let now=100
const feed=(p,hz,seconds)=>{
  for(let i=0;i<hz*seconds;i++) p.frame(now+=1000/hz,()=>{})
}
pace.frame(now,()=>{})
feed(pace,54,2)
feed(pace,55,1)
feed(pace,50,2)
assert.equal(pace.tier,0)
feed(pace,50,1)
assert.equal(pace.scale,.9375)
feed(pace,30,15)
assert.equal(pace.scale,.75)
feed(pace,60,4)
assert.equal(pace.scale,.75)
feed(pace,60,1)
assert.equal(pace.scale,.8125)
feed(pace,60,16)
assert.equal(pace.scale,1)
for(const fixed of [new sim.Pace(true),new sim.Pace(false,false)]) {
  feed(fixed,30,16)
  assert.equal(fixed.scale,1)
}
console.log('Resolution, 55 fps threshold, recovery and fixed high quality pass')
