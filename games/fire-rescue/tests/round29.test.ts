import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MISSIONS,M16,M17 } from '../src/missions.ts'
import { daily } from '../src/daily.ts'
import { migrate,merge,store } from '../src/game/save.ts'
import { measurements } from '../src/qa.ts'
import { CushionSim } from '../src/sim/cushion.ts'
const {phone}=await import('../tools/novice.mjs' as string)
const {playHarbor:playCart}=await import('../tools/harbor.mjs' as string)
const {dayOf,nextOf}=await import('../src/game/hub.ts')
const {view}=await import('../src/game/screen.ts')
const tick=(a:any,n:number)=>{
  for(let k=0;k<n;k++){a.input.poll(1/30);a.tw.update(1/30)}
}
test('十五關舊檔從首頁玩到公寓和百貨，回隊後星數、舊裝備與曾玩過的每日題都在',()=>{
  const a=phone(15),old=a.save
  old.days['2027-01-03']={kind:'depot',stars:3,saved:3,time:120}
  old.up.air=3;old.seen.c_deck_fog=1
  const copy=migrate(JSON.parse(JSON.stringify(old)))
  assert.deepEqual(copy.best,old.best)
  assert.equal(dayOf(copy,'2027-01-03').kind,'depot')
  assert.equal(daily('2027-01-03').kind,'alley')
  assert.equal(daily('2027-01-08').kind,'mall')
  assert.equal(nextOf(copy),M16)
  Object.assign(a.save,copy);a.first({off(){}})
  assert.match(a.html,/氣墊接貓/);assert.doesNotMatch(a.html,/thumb\/alley.webp/)
  a.actions.go();tick(a,150)
  assert.equal(a.tw.m,M16);assert.equal(a.tw.p.x,8);assert.equal(a.coach.cur.id,'pt')
  a.free()
  for(const m of [M16,M17]){
    const q=playCart(m,'slow',{reaction:1.4,help:false})
    assert.ok(q.ok&&!q.helps);assert.deepEqual(q.blind,[])
    assert.equal(q.G.res.saved.length,m.need)
    assert.equal(q.G.res.pets,+(m===M16))
    assert.ok(q.t>=(m===M16?120:180)&&q.t<=(m===M16?180:300),String(q.t))
    assert.equal(q.G.h.save.seen.c_pad_inflate,1)
    assert.equal(q.G.h.save.seen.c_pad_push,1)
    const merged=merge(q.G.h.save,copy)
    assert.ok(merged.best[m.id]);assert.equal(merged.up.air,3);assert.equal(merged.seen.c_deck_fog,1)
    if(m===M16){assert.equal(nextOf(merged),M17);Object.assign(copy,merged)}
    q.G.dispose()
  }
  const b=phone(16)
  b.first({off(){}});assert.match(b.html,/暮色百貨/)
  b.actions.go();assert.equal(b.tw.m,M17);b.free()
})
test('煙遮住時不能接人，按一下充氣後只有一次彈跳，演出與交接不吃舊觸控',()=>{
  const s=new CushionSim(true)
  assert.ok(!s.act());s.preview('smoke');assert.ok(s.blocked&&!s.act())
  s.step(2.6);assert.ok(!s.blocked&&s.act());assert.ok(!s.act())
  s.step(5.1);assert.ok(s.ride && !s.act());assert.equal(s.n,0)
  Object.assign(view,{w:640,h:300})
  const a=phone(16);a.cushion(17,'ready');tick(a,5)
  const r=a.tw,g=r.h.guide
  assert.deepEqual(a.coach.cur.at,[568,228])
  a.pause(true);a.actions.left();a.actions.q();tick(a,3)
  assert.deepEqual(a.coach.cur.at,[82,228])
  a.input.fire('primary');tick(a,1)
  assert.ok(g.hidden&&!a.input.enabled&&!a.coach.cur&&!r.trail.m.visible)
  assert.equal(a.save.seen.c_pad_inflate,1)
  a.input.fire('primary');tick(a,152)
  assert.ok(r.sim.ride&&a.input.enabled&&!g.hidden&&!g.action)
  assert.equal(a.save.seen.c_pad_support,undefined)
  a.free()
})
test('整場沒碰不代玩，錯按後只代過一步，不發學會紀錄',()=>{
  const a=phone(15);a.menu();a.actions.go();tick(a,1200)
  assert.equal(a.tw.p.x,8);assert.equal(a.save.seen.c_pad_push,undefined)
  a.cushion(16,'ready');tick(a,4)
  for(let j=0;j<2;j++){a.input.fire('tap');a.input.tap=[34,60];tick(a,1)}
  assert.ok(a.tw.h.guide.slow)
  tick(a,330);assert.ok(a.tw.sim.jump);assert.equal(a.save.seen.c_pad_inflate,undefined)
  tick(a,1010);assert.ok(a.tw.sim.ride&&a.tw.h.guide.waitingForInput)
  assert.equal(a.tw.sim.n,0);assert.equal(a.tw.p.x,-6);a.free()
})
test('推反六秒後帶回，原手勢不充氣，未學會的步驟仍要自己按',()=>{
  const a=phone(15);a.menu();a.actions.go()
  const r=a.tw,g=r.h.guide
  for(let j=0;j<1500;j++){
    a.input.mx=1;r.update(1/30)
    if(j===156)assert.equal(a.coach.cur.kind,'drag')
    if(j===190)assert.ok(g.helping)
  }
  assert.ok(r.sim.parked&&!r.sim.jump&&g.waitingForInput)
  tick(a,750)
  assert.ok(!r.sim.jump&&!r.sim.ride&&!a.save.seen.c_pad_push&&!a.save.seen.c_pad_inflate)
  a.input.fire('primary');tick(a,2)
  assert.ok(r.sim.jump&&a.save.seen.c_pad_inflate);a.free()
})
test('建好每個正式鏡位、載入人物、計算三角形並釋放，結算只付一次',async()=>{
  Object.assign(view,{w:915,h:412})
  const a=phone(15)
  for(const level of [16,17])for(const stage of ['start','ready','jump','return','family',...(level===17?['smoke','hose']:[]),'finale']){
    a.cushion(level,stage)
    const r=a.tw
    await Promise.all([...r.persons.values(),...r.npc].map((q:any)=>q.ready))
    tick(a,5);r.frame(1/30,1)
    let count=0
    r.scene.traverse((o:any)=>{
      if(o.isMesh)count+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1)
    })
    if(stage==='start')console.log('氣墊場景含隱藏網格三角形',level,Math.round(count))
    assert.ok(count>10000&&count<280000,String(count))
    if(stage==='jump'){
      tick(a,77);r.frame(1/30,3)
      assert.ok(r.pad.scale.y<1&&r.persons.get(0).g.position.y<1.6)
    }
    if(stage==='finale'){
      tick(a,142);r.frame(1/30,5)
      assert.ok(!r.trail.m.visible&&!a.coach.cur&&!a.input.enabled)
      if(level===17)assert.ok(r.fx.pt.n>=280)
      tick(a,240);assert.equal(a.mode,'result')
      assert.equal(a.save.saved,level===16?1:6)
      assert.equal(a.save.pets,1)
      assert.ok(a.save.best[r.m.id])
      a.actions.out();assert.equal(a.mode,'title')
    }
    a.free();assert.equal(r.scene.children.length,0)
  }
})
test('每日氣墊只記當日題目，正式量測跳關不寫主檔和備份，16 張分鏡語法正確',()=>{
  for(const k of ['2027-01-03','2027-01-08']){
    const d=daily(k),q=playCart(d)
    assert.ok(q.ok);assert.equal(q.G.h.save.days[k].kind,d.kind)
    assert.equal(q.G.h.save.best[d.kind],undefined);q.G.dispose()
  }
  for(const file of ['newlevel6_steps','phone_add','phone_add_prev']){
    const ops=JSON.parse(readFileSync('tools/'+file+'.json','utf8')).do
    if(file==='newlevel6_steps')assert.equal(ops.filter(([op]:string[])=>op==='shot').length,16)
    for(const [op,js] of ops)if(op==='js')new Function('return '+js)
  }
  const a=phone(15),{__game:G}=measurements(a,MISSIONS),db=new Map()
  const env=globalThis as any
  env.localStorage={getItem:(k:string)=>db.get(k)??null,setItem:(k:string,v:string)=>db.set(k,v)}
  try{
    store(a.save);const before=new Map(db);assert.equal(db.size,2)
    G.cushion(17,'finale');tick(a,380);assert.equal(a.mode,'result')
    store(a.save);assert.deepEqual(db,before);a.free()
  }finally{delete env.localStorage}
})
