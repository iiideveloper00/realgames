import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MISSIONS, M15 } from '../src/missions.ts'
import { daily } from '../src/daily.ts'
import { Crossing } from '../src/sim/harbor.ts'
import { migrate, merge, store } from '../src/game/save.ts'
import { measurements } from '../src/qa.ts'
const {phone}=await import('../tools/novice.mjs' as string)
const {playHarbor}=await import('../tools/harbor.mjs' as string)
const {dayOf,nextOf}=await import('../src/game/hub.ts')
const {view}=await import('../src/game/screen.ts')
const {ViewModel}=await import('../src/render/viewmodel.ts')
const run=(a:any,n:number)=>{
  for(let j=0;j<n;j++){a.input.poll(1/30);a.tw.update(1/30)}
}
test('十四關舊檔 → 首頁玩 → 貨輪，保留已購裝備、舊題與星數',()=>{
  const old=phone(14).save,date='2027-01-06'
  old.up.gear=3;old.xp=1830;old.seen.c_fs=1
  old.days[date]={kind:'tower',stars:3,time:66,saved:3}
  const s=migrate(JSON.parse(JSON.stringify(old)))
  assert.deepEqual(s.best,old.best);assert.equal(s.up.gear,3);assert.equal(s.xp,1830)
  assert.equal(s.seen.c_fs,1);assert.ok(!s.seen.c_deck_fog)
  assert.equal(dayOf(s,date).kind,'tower');assert.equal(daily(date).kind,'harbor')
  assert.equal(nextOf(s),M15)
  const a=phone(14);Object.assign(a.save,s);a.first({off(){}})
  assert.equal(a.mode,'title');assert.match(a.html,/港邊貨輪/);assert.doesNotMatch(a.html,/thumb\/harbor.webp/)
  a.actions.go();assert.equal(a.tw.m,M15);assert.equal(a.mode,'play')
  run(a,90);assert.ok(a.coach.cur && a.tw.trail.m.visible)
  assert.equal(a.tw.p.x,-18);a.free()
  const b=playHarbor(M15,'slow',{reaction:1.4})
  assert.ok(b.ok && !b.helps && b.t>=180 && b.t<=300)
  assert.equal(b.G.res.people,3);assert.deepEqual(b.G.res.who,['uncle','guard','aunt'])
  assert.equal(b.log.filter((q:string[])=>q[1]==='deck_fog').length,2)
  const combined=merge(s,b.G.h.save)
  assert.equal(combined.best.harbor.stars,2);assert.equal(combined.up.gear,3)
  assert.equal(combined.seen.c_deck_fog,1)
  b.G.dispose()
  const d=playHarbor(daily(date))
  assert.equal(d.G.h.save.days[date].kind,'harbor')
  assert.equal(d.G.h.save.best.harbor,undefined);d.G.dispose()
})
test('火道不讓人硬闖，水幕隨人前進、熄過的地方留出退路',()=>{
  const s=new Crossing();s.n=1;Object.assign(s.p,{x:0,z:-5,yaw:0})
  for(let i=0;i<300;i++)s.walk(1/30,0,-1)
  assert.ok(s.p.z>=-7.5 && s.ready);assert.equal(s.cooled(0,-9),0)
  assert.ok(s.advance());for(let i=0;i<30;i++)s.step(1/30)
  assert.ok(s.cooled(0,-9)>.97);assert.equal(s.cooled(0,-20),0)
  for(let i=0;i<510;i++){s.step(1/30);s.walk(1/30,0,-1)}
  assert.ok(s.cooled(0,-20)>.98);assert.equal(s.cooled(1,-49),0)
})
test('水霧示範在大鈕上，錯按和十秒協助不教會、不連走，換手重播仍按得到',()=>{
  Object.assign(view,{w:640,h:300})
  const a=phone(14);a.harbor('mist');const r=a.tw,g=r.h.guide
  run(a,3)
  for(let j=0;j<2;j++){
    for(const type of ['pointerdown','pointerup'])a.input.el.dispatchEvent(Object.assign(new Event(type),
      {pointerType:'touch',pointerId:4,clientX:110,clientY:118}))
    run(a,1)
  }
  assert.ok(g.slow);run(a,70);assert.equal(g.action,'fog')
  assert.deepEqual(a.coach.cur.at,[568,228]);assert.ok(!a.save.seen.c_deck_fog)
  a.pause(true);a.actions.left();a.actions.q();run(a,2)
  assert.deepEqual(a.coach.cur.at,[82,228])
  run(a,153);assert.equal(r.sim.n,2);assert.ok(g.waitingForInput)
  assert.ok(!a.save.seen.c_deck_fog);const z=r.p.z
  run(a,720);assert.equal(r.p.z,z);assert.equal(r.sim.n,2)
  a.free()
  const b=phone(14);b.harbor('mist');run(b,20)
  b.input.fire('primary');run(b,2);assert.equal(b.save.seen.c_deck_fog,1)
  b.free()
})
test('所有正式鏡位走過進場、粒子和釋放，彩虹演出停用導引，結算一次',async()=>{
  Object.assign(view,{w:915,h:412})
  const a=phone(14)
  a.vm=new ViewModel();await a.vm.ready
  for(const stage of ['start','mist','cross','crew','gust','deck','boat','rainbow']){
    a.harbor(stage);const r=a.tw
    await Promise.all(r.npc.map((p:any)=>p.ready))
    run(a,23);r.frame(1/30,1)
    let triangles=0
    r.scene.traverse((o:any)=>{
      if(!o.isMesh)return
      triangles+=((o.geometry.index?.count??o.geometry.attributes.position.count)/3)*(o.count??1)
    })
    assert.ok(triangles<280000 && triangles>50000)
    if(stage==='start')console.log('含水槍與隱藏裝備的場景三角形',triangles)
    if(stage==='rainbow'){
      run(a,33);r.frame(1/30,2)
      assert.ok(r.npc.every((p:any)=>Math.abs(p.g.position.x-18)<.01 && p.g.position.y>=0))
      run(a,165);r.frame(1/30,8)
      assert.ok(!r.trail.m.visible && !a.input.enabled && !a.coach.cur)
      assert.ok(r.rainbow.value>.99 && r.fx.pt.n>=300)
      run(a,160);assert.equal(a.mode,'result');assert.equal(a.save.saved,3)
      assert.equal(a.save.best.harbor.stars,3)
      a.actions.re();assert.equal(a.tw.sim.n,0)
    }else assert.ok(r.h.guide.pin)
    a.free();assert.equal(r.scene.children.length,0);assert.equal(a.vm.root.parent,null)
  }
})
test('量測腳本可解析，測試入口到彩虹結算後主檔與備份都不寫入',()=>{
  for(const name of ['phone_add','phone_add_prev','newlevel5_steps']){
    const jobs=JSON.parse(readFileSync('tools/'+name+'.json','utf8')).do
    for(const [type,js] of jobs)if(type==='js')new Function('return '+js)
    if(name==='newlevel5_steps')assert.equal(jobs.filter(([op]:string[])=>op==='shot').length,12)
  }
  const a=phone(14),{__game:G}=measurements(a,MISSIONS)
  const data=new Map()
  const env=globalThis as any
  env.localStorage={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)}
  try{
    store(a.save);assert.equal(data.size,2);const before=new Map(data)
    G.harbor('rainbow');run(a,380);assert.equal(a.mode,'result')
    store(a.save);assert.deepEqual(data,before);a.free()
  }finally{delete env.localStorage}
})
