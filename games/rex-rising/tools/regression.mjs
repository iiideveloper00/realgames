import { execFileSync } from 'node:child_process'
import { build } from 'vite'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { Bone, Group, Vector3 } from 'three'

async function bundle(entry, plugins=[]) {
  const r = await build({plugins,configFile:false, logLevel:'error', build:{write:false, minify:false, lib:{entry, formats:['es']}}})
  return 'data:text/javascript,' + encodeURIComponent((Array.isArray(r) ? r[0] : r).output[0].code)
}
const { Rig, QUAD, BIPED } = await import(await bundle('src/dino/rig.ts'))
for (const hz of [60,30]) for (const [name, speed] of [['edmonto',9], ['trike',10.5], ['anky',4], ['titan',2.6], ['rex_baby',8.6], ['rex_juv',13.2], ['rex_adult',7.4]]) {
  const buf = readFileSync('public/dino/'+name+'.bin')
  const d = new Group()
  d.asset = JSON.parse(buf.subarray(4,4+buf.readUInt32LE()).toString())
  d.asset.name = name
  d.rest = {}
  d.bones = {}
  for (const {n,p,t} of d.asset.bones) {
    const b = d.bones[n] = new Bone()
    b.position.copy(d.rest[n] = new Vector3(...t))
    if (p) b.position.sub(d.rest[p])
    ;(d.bones[p] ?? d).add(b)
  }
  const rex = name.startsWith("rex_")
  const r = new Rig(d, rex ? BIPED : QUAD, 1, () => 0)
  r.place(0,0,0)
  r.phase = r.t = 0
  let lo = Infinity, hi = -Infinity
  let slip = 0, count = 0
  for (let i=0;i<420;i++) {
    r.z += speed/hz
    r.update(1/hz)
    if (i<120) continue
    if (rex) {
      const at = n => d.bones['tail'+n].getWorldPosition(new Vector3())
      const front = at(3).sub(at(1)).normalize()
      const rear = at(6).sub(at(4)).normalize()
      const bend = front.cross(rear).y
      lo = Math.min(lo,bend)
      hi = Math.max(hi,bend)
      continue
    }
    for (const l of r.legs) {
      const v = l.down ? d.bones[l.toe].getWorldPosition(new Vector3()) : null
      if (v && l.last) {
        slip += Math.hypot(v.x-l.last.x,v.z-l.last.z)
        count++
      }
      l.last = v
    }
  }
  if (rex) {
    assert.ok(lo < -0.1 && hi > 0.1, name)
    console.log(name, hz, 'tail bend OK')
    continue
  }
  assert.ok(count > 100 && slip*hz/count/r.hipH < 0.0001, name)
  console.log(name, hz, count, (slip*hz/count/r.hipH).toFixed(5))
}

const data = new Map()
Object.defineProperty(globalThis,'localStorage',{value:{
  getItem: k => data.get(k) ?? null,
  setItem: (k,v) => data.set(k,v), removeItem:k=>data.delete(k)
}})
const url = await bundle('src/game/save.ts')
const a = await import(url+'#a'), b = await import(url+'#b')
const key = a.SAVE
// Run the previous writer unchanged, including its own merge and backup code.
const oldCode=execFileSync('git',['-c','safe.directory=*','show','86a352e:src/game/save.ts'],{encoding:'utf8'})
const legacy=await import(await bundle('src/game/save.ts',[{name:'previous-save',enforce:'pre',
  load(id){if(id.replaceAll('\\','/').endsWith('/game/save.ts'))return oldCode}}]))
assert.equal(legacy.claimReunion,undefined)
const freshTab=async id=>{const t=await import(url+'#'+id);t.loadSave();return t}
data.set(key,JSON.stringify({cp:17,crown:{17:{step:13,clean:9,skips:0}}}))
const current=await freshTab('ridge'), other=await freshTab('stale')
current.save.crown[17].step=18;await current.putSave();await other.putSave()
assert.equal(JSON.parse(data.get(key)).crown[17].step,18)
await current.settle(commit=>{current.save.crown={};return commit()});await other.putSave()
assert.equal(JSON.parse(data.get(key)).crown[17],undefined)
data.clear()
console.log('stale tab preserves crown checkpoint and completion OK')
data.set(key,JSON.stringify({cp:17,done:true,far:true,reunion:true,best:456,tut:{'echo:step':9,'crown:16':2,'crown:17':3}}))
const bayOwner=await freshTab('bay-owner'), bayPeer=await freshTab('bay-peer')
assert.equal(bayOwner.nextTrek(),18)
await bayOwner.settle(commit=>{bayOwner.save.bay={18:{step:4,clean:2,skips:0}};return commit()})
await bayPeer.putSave()
assert.equal(JSON.parse(data.get(key)).bay[18].step,4)
await bayOwner.settle(commit=>{bayOwner.save.bay={};bayOwner.save.tut['bay:18']=2;return commit()})
await bayPeer.putSave()
const bayReload=await freshTab('bay-reload')
assert.equal(bayReload.nextTrek(),19)
assert.equal(bayReload.save.best,456)
assert.equal(bayReload.save.bay[18],undefined)
bayReload.save.cp=19
bayReload.save.tut['bay:19']=3
await bayReload.putSave()
const oldWinner=await freshTab('winner19'),oldPeer=await freshTab('peer19')
assert.equal(oldWinner.nextTrek(),20)
assert.equal(oldWinner.storyLimit(),20)
assert.equal(oldWinner.save.best,456)
assert.equal(oldWinner.save.tut['bay:19'],3)
await oldWinner.settle(commit=>{oldWinner.save.march={step:3,clean:1,skips:0};return commit()})
await oldPeer.putSave()
assert.equal(JSON.parse(data.get(key)).march.step,3)
await oldWinner.settle(commit=>{oldWinner.save.march=undefined;oldWinner.save.tut['march:20']=2;return commit()})
await oldPeer.putSave()
const reload20=await freshTab('winner20')
assert.equal(reload20.nextTrek(),21)
assert.equal(reload20.save.march,undefined)
assert.equal(reload20.save.tut['march:20'],2)
console.log('old bay winner → march, stale page preserves checkpoint and stars OK')
assert.equal(reload20.storyLimit(),21)
await reload20.settle(commit=>{reload20.save.watch={21:{step:4,clean:2,skips:1}};return commit()})
await oldPeer.putSave()
const midway=await freshTab('watch-midway')
assert.equal(midway.save.watch[21].step,4)
await midway.settle(commit=>{midway.save.watch={};midway.save.tut['watch:21']=2;return commit()})
await reload20.putSave()
const winner21=await freshTab('winner21')
assert.equal(winner21.nextTrek(),22)
assert.equal(winner21.storyLimit(),22)
assert.equal(winner21.save.watch[21],undefined)
assert.equal(winner21.save.best,456)
winner21.save.tut['watch:22']=3
await winner21.putSave()
assert.equal((await freshTab('winner22')).nextTrek(),null)
console.log('march → both nest chapters, old tab preserves stars and checkpoint OK')
data.clear()
console.log('old crown save → bay, peer cannot erase or revive a checkpoint OK')
data.set(key,JSON.stringify({done:true,far:true,cp:13}))
legacy.loadSave()
const winner=await freshTab('winner')
await winner.claimReunion()
legacy.save.vm=0.3
legacy.putSave()
for(const k of [key,key+'-b']){
  assert.equal(JSON.parse(data.get(k)).vm,0.3)
  assert.equal(JSON.parse(data.get(k)).reunion,undefined)
}
const reload=await freshTab('reload')
assert.equal(reload.nextTrek(),15)
await reload.claimReunion()
assert.equal(reload.save.h.relic.shell,1)
console.log('86a352e rewrites both keys after reunion OK')
for(const reverse of [false,true]){
  data.clear()
  const first=await freshTab('first'+reverse)
  first.save.h.relic.shell=5;first.putSave()
  const second=await freshTab('second'+reverse)
  const fish=()=>second.settle(()=>{second.win('shell');second.putSave()})
  if(reverse){await first.claimReunion();await fish()}
  else {await fish();await first.claimReunion()}
  assert.equal((await freshTab('check'+reverse)).save.h.relic.shell,7)
}
console.log('fish + reunion in both orders OK')
data.clear()
const day='2026-12-27', daily12={day,seed:12,area:'coast',goal:'fish'}, daily44={...daily12,seed:44}
const dailyA=await freshTab('dailyA')
dailyA.save.h.today=daily12;dailyA.save.h.cur={s:daily12,seg:1};dailyA.putSave()
const dailyB=await freshTab('dailyB')
dailyB.save.h.cur=null;dailyB.save.h.today=daily44;dailyB.putSave()
dailyA.putSave()
assert.equal(dailyA.save.h.today.seed,12)
assert.equal(dailyA.save.h.cur.s.seed,12)
dailyB.save.h.log[day]=2;dailyB.save.h.today=daily44;dailyB.putSave()
dailyA.putSave()
assert.equal(dailyA.save.h.today.seed,44)
assert.equal(dailyA.save.h.log[day],2)
assert.equal(dailyA.save.h.cur,null)
for(const change of [{seed:13},{area:'river'},{goal:'guard'},{day:'2026-12-28'},{free:true}])
  assert.equal(dailyA.sameDaily(daily12,{...daily12,...change}),false)
console.log('daily checkpoint and scored topic stay paired OK')
data.clear()
a.loadSave()
a.save.cp = 6
a.save.el = 250
a.putSave()
b.loadSave()
a.save.cp = 8
a.putSave()
b.save.h.relic.horn = 2
b.putSave()
assert.equal(b.save.cp,8)
assert.equal(b.save.el,250)
const old = data.get(key)
a.restartStory()
b.save.cp = 9
b.putSave()
assert.equal(JSON.parse(data.get(key)).cp,0)
data.set(key,old)
b.loadSave()
assert.equal(b.save.cp,0)
assert.equal(b.save.hatched,false)
assert.equal(b.save.el,undefined)
assert.equal(b.save.h.relic.horn,2)
console.log('merge + restart OK')
b.putSave()
a.loadSave()
a.save.h.cur = {s:{day:'2026-12-27'},seg:1}
a.putSave()
b.loadSave()
b.save.h.cur = null
b.save.h.n++
b.save.h.log['2026-12-27'] = 2
b.putSave()
a.putSave()
assert.equal(a.save.h.cur,null)
console.log('finished hunt OK')
data.delete(key)
a.putSave()
assert.ok(!data.has(key))
a.loadSave()
assert.equal(a.save.h.n,0)
assert.equal(a.save.cp,0)
a.simulate()
a.save.cp = 7
a.putSave()
assert.ok(!data.has(key))
console.log('deletion + simulation OK')
b.storageChanged({storageArea:localStorage,key,newValue:null})
data.clear()
data.set(key,JSON.stringify({cp:1}))
b.save.cp = 10
b.putSave()
assert.equal(JSON.parse(data.get(key)).cp,1)
b.sync()
assert.equal(b.save.cp,1)
assert.equal(b.save.h.relic.horn,undefined)
console.log('replacement after deletion OK')

// The old app writes only the primary. Its old story must not supersede a restart.
const tab=await import(url+'#upgrade')
tab.loadSave()
tab.save.cp=12
tab.save.done=true
tab.save.h.today={day:'2026-12-27',seed:73}
tab.putSave()
tab.restartStory()
// Simulate a pre-epoch backup too. A valid legacy primary alone cannot prove
// that a newer, tagged backup belongs to it (see the import-before-event case).
const oldBackup=JSON.parse(data.get(key+'-b'))
delete oldBackup.tut['save:epoch']
data.set(key+'-b',JSON.stringify(oldBackup))
data.set(key,JSON.stringify({cp:9,done:true,best:200}))
tab.loadSave()
assert.equal(tab.save.cp,0)
assert.equal(tab.save.h.today.seed,73)
assert.equal(tab.save.best,200)
console.log('2.1 primary + restart backup OK')
tab.storageChanged({storageArea:localStorage,key,newValue:null})
data.set(key,JSON.stringify({cp:2}))
tab.putSave()
assert.equal(JSON.parse(data.get(key)).cp,2)
tab.sync()
assert.equal(tab.save.cp,2)
assert.equal(tab.save.h.today,undefined)
const reopened=await import(url+'#fresh')
reopened.loadSave()
assert.equal(reopened.save.cp,2)
assert.equal(reopened.save.h.today,undefined)
legacy.loadSave()
assert.equal(legacy.save.cp,2)
assert.equal(legacy.save.h.today,undefined)
tab.putSave()
console.log('86a352e cannot resurrect quarantined backup OK')
console.log('delete + immediate replacement with stale backup OK')
const future=Date.now()+1e6
data.set(key,JSON.stringify({...tab.save,rv:future,cp:5}))
tab.putSave()
assert.ok(tab.save.rv>future)
assert.equal(tab.save.cp,5)
tab.save.h.today={day:'2026-12-27',seed:12}
data.set(key,JSON.stringify({...tab.save,rv:future+30,h:{...tab.save.h,today:{day:'2026-12-27',seed:44}}}))
tab.putSave()
assert.equal(tab.save.h.today.seed,44)
console.log('newer same-day spec OK')
const snapshot=[...data]
tab.simulate()
tab.loadSave()
tab.restartStory()
tab.meet('titan')
assert.deepEqual([...data],snapshot)
console.log('monotone revision + both save keys isolated OK')

data.clear()
data.set(key,JSON.stringify({cp:14,done:true,far:true,reunion:true,h:{st:1,relic:{shell:1}}}))
const migrated=await freshTab('migrated')
assert.equal(JSON.parse(data.get(key)).tut['finish:14'],1)
assert.equal(migrated.save.h.relic.shell,1)
console.log('5606be1 reunion marker persisted at load OK')
data.clear()
data.set(key,JSON.stringify({cp:6,h:{today:daily12,st:1}}))
legacy.loadSave()
const scored=await freshTab('scored')
Object.assign(scored.save.h,{today:daily44,topics:{[day]:daily44},log:{[day]:2}})
scored.putSave()
legacy.save.vm=.4;legacy.putSave()
assert.equal(JSON.parse(data.get(key)).h.today.seed,12)
const paired=await freshTab('paired')
assert.equal(paired.save.h.today.seed,44)
assert.equal(paired.save.h.log[day],2)
console.log('86a352e wrong daily topic repaired OK')
data.clear()
data.set(key,JSON.stringify({cp:6,h:{today:daily44,topics:{[day]:daily44},log:{[day]:2}}}))
await freshTab('protectTopics')
assert.equal(JSON.parse(data.get(key+'-daily'))[day].s.seed,44)
console.log('existing scored topics protected at load OK')
data.clear()
const firstSeg=await freshTab('seg1')
firstSeg.save.h.cur={runId:'abc',s:daily12,seg:1,updated:1}
firstSeg.putSave()
const lastSeg=await freshTab('seg3')
Object.assign(lastSeg.save.h.cur,{seg:3,updated:2})
lastSeg.putSave()
firstSeg.save.vm=.7;firstSeg.putSave()
assert.equal(JSON.parse(data.get(key)).h.cur.seg,3)
lastSeg.save.h.cur.updated=3;lastSeg.save.h.cur.t=91;lastSeg.putSave()
firstSeg.putSave()
assert.equal(JSON.parse(data.get(key)).h.cur.t,91)
console.log('later checkpoint and same-segment revision preserved OK')

data.clear()
const slow=await freshTab('slow')
slow.save.cp=2;slow.save.el=100;slow.putSave()
const fast=await freshTab('fast')
fast.save.cp=4;fast.save.el=300;fast.putSave()
slow.save.vm=.5;slow.putSave()
assert.deepEqual([slow.save.cp,slow.save.el],[4,300],'#8 paired time')
fast.sync();Object.assign(fast.save.h,{log:{[day]:2},topics:{[day]:daily12},cur:{s:daily12,runId:'repeat',seg:1}})
fast.putSave();slow.putSave()
assert.equal(slow.save.h.cur?.runId,'repeat','#4 repeat daily')
console.log('paired story time and repeat daily OK')
data.clear()
const beforeImport=await freshTab('before-import')
beforeImport.save.cp=12;beforeImport.save.restart=7;await beforeImport.putSave()
data.set(key,JSON.stringify({cp:2}))
assert.equal((await freshTab('before-event')).save.cp,2,'#7 import before storage event')
await beforeImport.putSave()
assert.equal(JSON.parse(data.get(key)).cp,2,'#7 stale writer must leave import alone')
data.set(key,'{')
assert.equal((await freshTab('broken-main')).save.cp,12,'#7 damaged primary rescued')
for (const bad of ['{}','{"unexpected":true}','{"cp":12,"tut":[]}']){
  data.set(key,bad)
  assert.equal((await freshTab('empty-'+bad.length)).save.cp,12,'invalid primary must recover backup')
}
console.log('legacy import before event and broken primary rescue OK')
// 86a352e ignores new checkpoints for an already scored daily.
data.clear()
const replayTab=await freshTab('daily-repeat')
Object.assign(replayTab.save.h,{today:daily12,n:1,log:{[day]:2},topics:{[day]:daily12}})
await replayTab.putSave();legacy.loadSave()
replayTab.save.h.cur={s:daily12,runId:'replay',seg:1}
await replayTab.putSave()
legacy.save.vm=.25;legacy.putSave()
assert.ok(!JSON.parse(data.get(key)).h.cur)
await replayTab.putSave()
assert.equal(JSON.parse(data.get(key)).h.cur?.runId,'replay','#4 stale volume change')
const dailyBefore=data.get(key+'-daily'),normalWrite=localStorage.setItem
let dailyWrites=0
localStorage.setItem=(k,v)=>{if(k===key+'-daily')dailyWrites++;normalWrite(k,v)}
try {replayTab.save.vm=.35;await replayTab.putSave()}finally{localStorage.setItem=normalWrite}
assert.equal(dailyWrites,0)
assert.equal(data.get(key+'-daily'),dailyBefore,'#18 unchanged daily')
console.log('legacy volume change keeps daily retry and stable backup OK')
// Hold the lock at the boundary of each transaction. Neither tab may write outside it.
const queue=[]
Object.defineProperty(navigator,'locks',{configurable:true,value:{
  request(k,f){assert.equal(k,key);return new Promise(resolve=>queue.push(()=>resolve(f())))}
}})
const flush=()=>queue.shift()()
const next=()=>new Promise(resolve=>setImmediate(resolve))
// Delete + immediate import, with Web Locks not granted yet.
data.clear()
const owner=await freshTab('owner')
owner.save.cp=12;owner.save.restart=7
Object.assign(owner.save.h,{log:{[day]:1},topics:{[day]:daily12}})
owner.putSave();flush()
data.set(key,JSON.stringify({cp:2,h:{log:{[day]:3},topics:{[day]:daily44}}}))
owner.storageChanged({key,storageArea:localStorage,newValue:null})
const opening=await freshTab('opening')
assert.equal(opening.save.cp,2,'#6 pending backup isolation')
while(queue.length)flush()
const imported=await freshTab('imported')
assert.equal(imported.save.h.log[day],3,'#7 imported daily')
assert.equal(imported.save.h.topics[day].seed,44)
while(queue.length)flush()
assert.equal(JSON.parse(data.get(key+'-daily'))[day].s.seed,44)
const updated=JSON.parse(data.get(key))
data.set(key+'-daily',JSON.stringify({epoch:updated.tut['save:epoch'],rv:updated.rv-1,[day]:{s:daily12,claws:1}}))
const intact=await freshTab('intact')
assert.equal(intact.save.h.log[day],3)
assert.equal(intact.save.h.topics[day].seed,44)
console.log('immediate import, backup quarantine and conflicting daily OK')
data.clear()
const left=await freshTab('left'),right=await freshTab('right')
const before=data.get(key)
const pending=left.claimReunion()
right.save.vs=.25;right.putSave()
assert.equal(data.get(key),before)
assert.equal(queue.length,2)
flush();flush();assert.equal(await pending,'awarded')
assert.equal(JSON.parse(data.get(key)).vs,.25)
assert.equal(JSON.parse(data.get(key)).h.relic.shell,1)
console.log('ordinary save queues behind award on same lock OK')
data.clear()
const inactive=await freshTab('inactive')
let active=true
const abandoned=inactive.claimReunion(()=>active)
active=false;flush()
assert.equal(await abandoned,'invalid')
assert.ok(!data.has(key)&&!inactive.save.reunion)
const replaced=inactive.claimReunion()
inactive.loadSave();flush()
assert.equal(await replaced,'invalid')
assert.ok(!data.has(key))
console.log('abandoned mission and replaced generation cannot award OK')
let resume
const clock={paused:false,until:()=>new Promise(resolve=>resume=resolve)}
const deferred=inactive.claimReunion(()=>true,clock)
clock.paused=true;flush();await next()
assert.ok(!data.has(key)&&!inactive.save.reunion&&queue.length===0)
clock.paused=false;resume();await next();flush()
assert.equal(await deferred,'awarded')
console.log('paused award releases lock and rechecks on resume OK')
data.clear()
inactive.loadSave()
const invalid=inactive.claimReunion()
data.set(key,JSON.stringify({restart:7,cp:1}));flush()
assert.equal(await invalid,'invalid')
assert.equal(JSON.parse(data.get(key)).reunion,undefined)
inactive.loadSave()
const realSet=localStorage.setItem
let attempts=0
data.set('rex-rising-bg','thumbnail')
localStorage.setItem=(k,v)=>{if(k===key && !attempts++)throw Error('quota');realSet(k,v)}
inactive.putSave();flush()
assert.ok(attempts===2 && !data.has('rex-rising-bg') && !inactive.unsaved)
localStorage.setItem=()=>{throw Error('quota')}
const failed=inactive.claimReunion();flush()
assert.equal(await failed,'failed')
assert.ok(!inactive.save.reunion&&!inactive.save.h.relic.shell)
localStorage.setItem=realSet
const retry=inactive.claimReunion();flush()
assert.equal(await retry,'awarded')
const repeat=inactive.claimReunion();flush()
assert.equal(await repeat,'claimed')
assert.equal(inactive.save.h.relic.shell,1)
console.log('invalid, quota failure, retry and replay outcomes OK')
const prior=data.get(key)
inactive.save.cp=10;inactive.putSave();inactive.simulate();flush()
assert.equal(data.get(key),prior)
delete navigator.locks
console.log('queued write cancelled on simulation OK')

const { Coach } = await import(await bundle('src/game/coach.ts'))
const g = { playing:true, player:{}, input:{} }
const c = Object.assign(Object.create(Coach.prototype),{g,stuck:new Map(),helped:new Set(),clk:10,aid:0})
c.rescue('bite',0.05)
for (const state of ['paused','lock','cine']) {
  g[state] = true
  for(let i=0;i<1000;i++) { c.tried('bite'); c.rescue('bite',0.05) }
  g[state] = false
}
assert.deepEqual(c.stuck.get('bite'),{t:.05,n:0,q:9})
for(let i=0;i<820;i++) { if(i%60===0)c.tried('bite'); c.rescue('bite',0.05) }
assert.ok(c.carry('bite') && g.input.act)
c.clk += 5
c.learn('bite')
assert.ok(!c.known('bite'))
console.log('paused + cinematic + rescue OK')

const { Input } = await import(await bundle('src/game/input.ts'))
globalThis.addEventListener = () => {}
const handlers = {}
const input = new Input({addEventListener:(name, fn) => { handlers[name] = fn }})
const pointer = {pointerId:1,pointerType:'touch'}
handlers.pointerdown(pointer)
input.reset()
assert.equal(input.free,false)
handlers.pointerup({...pointer,type:'pointerup'})
assert.ok(input.free && !input.act && !input.skill,'release while paused')
handlers.pointerdown(pointer)
handlers.pointercancel({...pointer,type:'pointercancel'})
assert.equal(input.free,false)
handlers.pointerdown(pointer)
handlers.pointerup({...pointer,type:'pointerup'})
assert.equal(input.free,true)
assert.ok(input.take().act,'a cancelled gesture must not eat the next ordinary tap')
globalThis.innerWidth=915
handlers.pointerdown({...pointer,clientX:10,clientY:10})
handlers.pointermove({...pointer,clientX:10,clientY:-50});input.poll()
assert.ok(input.my>0)
handlers.lostpointercapture({...pointer,type:'lostpointercapture'});input.poll()
assert.ok(!input.stick && !input.my && !input.take().act && !input.free)
input.requireRelease()
assert.ok(input.confirmRelease)
handlers.pointerdown(pointer)
handlers.pointerup({...pointer,type:'pointerup'})
assert.ok(input.free && !input.act)
handlers.pointerdown(pointer);input.reset()
handlers.pointerdown({...pointer,pointerId:2});input.reset()
handlers.pointerup({...pointer,type:'pointerup',pointerId:2})
assert.ok(!input.free)
handlers.pointerup({...pointer,type:'pointerup'})
assert.ok(input.free)
input.requireRelease();handlers.pointerdown(pointer)
input.pts.get(1).t-=500;input.poll()
assert.ok(!input.skill)
input.reset(true);handlers.pointerdown(pointer);handlers.pointerup({...pointer,type:'pointerup'})
assert.ok(input.free&&input.take().act)
input.requireRelease();handlers.pointerdown(pointer);input.reset()
handlers.pointerup({...pointer,type:'pointerup'})
handlers.pointerdown(pointer);handlers.pointerup({...pointer,type:'pointerup'})
assert.ok(input.free && input.take().act)
handlers.pointerdown(pointer);input.reset()
handlers.pointerdown({...pointer,pointerId:2});input.reset()
handlers.pointercancel({...pointer,type:'pointercancel'})
handlers.pointerup({...pointer,type:'pointerup',pointerId:2})
assert.ok(!input.free && input.confirmRelease)
console.log('pending fingers, hold confirmation and clean scene reset OK')
console.log('release during pause + cancellation + assisted hide OK')
const trial=Object.assign(Object.create(Coach.prototype),{g,stuck:new Map(),helped:new Set(),clk:10,aid:0})
for (const [paused,n] of [[false,120],[true,600],[false,70]]) {
  g.paused=paused
  for(let i=0;i<n;i++){trial.rescue('stay',0.05);if(i%36===0)trial.tried('stay')}
  assert.equal(trial.done('stay'),false)
}
for(let i=0;i<249;i++)trial.rescue('stay',0.05)
assert.ok(!trial.done('stay'))
trial.rescue('stay',.05)
assert.ok(trial.carry('stay'))
trial.learn('stay')
assert.equal(trial.known('stay'),false)
console.log('22s active help, 30s paused excluded OK')


// Run the actual entry-point declarations against an isolated clock and inert UI.
const {transformWithOxc,parseAst}=await import('vite')
const {code:mainText}=await transformWithOxc(readFileSync('src/main.ts','utf8'),'main.ts')
const tree=parseAst(mainText)
const snippet=node=>mainText.slice(node.start,node.end)
function declarations(names) {
  const items=[]
  for(const node of tree.body){
    if(node.type==='VariableDeclaration')for(const d of node.declarations){
      if(names.includes(d.id.name))items.push('let '+snippet(d))
    }
    if(node.type==='FunctionDeclaration'&&names.includes(node.id.name))items.push(snippet(node))
  }
  assert.equal(items.length,names.length)
  return items.join(';\n')
}
const execute=(code,env)=>new Function(...Object.keys(env),code)(...Object.values(env))
{
  const noop=()=>{}, b={classList:{add:noop,remove:noop}},confirmBox={hidden:true,firstElementChild:{}}
  let triggered=0,muted=false
  const g={paused:false,coach:{hand:{hide:noop},flash:noop,lessons:()=>[],urge:noop},input:{reset:noop},hud:{cine:noop}}
  const {portal,ask,yes,replay,rotate}=execute(declarations(['replay','di','L','wasCine','held','portalPaused','pending','unhold','confirmAction','portal','turn','turned'])+';let last=0,innerWidth=915,innerHeight=412,started=true;return {portal,ask:confirmAction,yes:()=>pending?.(),replay,rotate:w=>{innerWidth=w;turn()}}',{
    confirmBox,
    save:{},lesson:noop,menu:{classList:{remove:noop,contains:()=>true}},$:()=>null,
    g,map:{open:false},lost:false,doze:noop,document:{hidden:false,body:b},
    audio:{play:noop,setPaused:v=>muted=v}
  })
  const open=()=>ask('retry',()=>triggered++)
  open();assert.equal(confirmBox.hidden,false)
  portal(true);open()
  assert.ok(g.paused&&muted&&confirmBox.hidden)
  yes()
  assert.equal(triggered,0)
  portal(false);assert.ok(!g.paused&&!muted)
  rotate(320);portal(true);rotate(915)
  assert.ok(g.paused&&muted,'rotation released portal pause')
  portal(false);assert.ok(!g.paused&&!muted)
  portal(true);rotate(320);portal(false);assert.ok(g.paused&&muted)
  rotate(915);assert.ok(!g.paused&&!muted)
  g.paused=true;portal(true);portal(false)
  assert.ok(g.paused)
  open();replay();yes()
  assert.equal(triggered,0)
  open();yes();assert.equal(triggered,1)
  console.log('portal and replay cancel confirmation OK')
}
{
  let streams=0
  const m={elapsed:0},g={playing:true,calm:5,lock:true,rest:()=>streams++,update:()=>false,render:()=>{renders++;g.redraw=false}}
  let renders=0, samples=0
  const frame=execute(declarations(['frame'])+';let last=0,fps=60,entered=false;return frame',{
    g,m,requestAnimationFrame:()=>{},ready:true,manual:false,document:{},lost:false,portalPaused:false,
    pace:{go:()=>true,fed:()=>samples++},hunts:{on:false},started:true})
  for(let t=20;t<=60000;t+=20)frame(t)
  assert.deepEqual([renders,samples,m.elapsed],[0,0,0])
  g.redraw=true;frame(60020);frame(60040)
  assert.deepEqual([renders,samples,m.elapsed],[1,0,0])
  assert.equal(streams,0)
  g.lock=false;g.update=()=>true;frame(60060)
  assert.deepEqual([renders,samples,m.elapsed],[2,1,0.02])
  g.cine=true;frame(60080);assert.equal(m.elapsed,0.02)
  assert.equal(streams,1)
  console.log('60s waiting: no story time, drawing or quality samples, resize redraws once OK')
}
// The actual production hooks and write order are exercised by dist-audit.mjs.
