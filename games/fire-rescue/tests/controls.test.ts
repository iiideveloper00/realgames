import { test } from 'node:test'
import assert from 'node:assert/strict'
import { phone } from '../tools/novice.mjs'
import { actionAt, locate } from '../src/game/guidance.ts'
import { view } from '../src/game/screen.ts'
import { unpackIndices } from '../src/render/meshbin.ts'

const dt=1/30
function begin(index=0){
  const app=phone(index)
  app.menu()
  app.actions.go()
  return app
}
test('代噴不記成學會，關掉幫忙後只示範',()=>{
  for(const off of [0,1]){
    const a=begin(),r=a.run,g=r.h.guide
    a.save.set.precise=off
    for(let j=0;j<340;j++)r.update(dt)
    assert.equal(!!a.save.seen.c_sp,false)
    assert.equal(g.assisted,!off)
    if(off){assert.equal(g.action,'straight');assert.equal(r.hose.used,0)}
    else assert.ok(r.hose.used>0)
    a.free()
  }
})
test('山村代畫一段不記成學會，也不會順便開水車',()=>{
  const a=begin(13),r=a.tw
  for(let j=0;j<310;j++)r.update(dt)
  assert.equal(r.sim.task,'water')
  assert.equal(r.sim.s.assisted,true)
  assert.equal(r.sim.s.wet,0)
  assert.ok(!a.save.seen.c_ridgeLine && !a.save.seen.c_ridgeWater)
  a.free()
})
test('暫停確認可以取消，換手後按鈕與標記仍在安全區',()=>{
  const a=begin()
  a.run.update(dt)
  a.pause(true)
  a.actions.out()
  assert.ok(a.actions.yes && a.actions.no)
  a.actions.no();a.actions.left();a.actions.r()
  assert.equal(a.paused,false)
  assert.equal(a.input.left,true)
  for(const [w,h] of [[640,300],[915,412]]){
    Object.assign(view,{w,h})
    a.run.update(dt)
    const g=a.run.h.guide,b=actionAt(true),home=a.input.homeAt()
    assert.ok(g.pin && b[0]>=80 && b[1]+52<=h-20 && home[0]>w/2)
    for(let x=0;x<=w;x+=20)for(let y=0;y<=h;y+=20){
      const [px,py]=locate(x,y,home,b)
      assert.ok(px>=48 && py>=48 && px<=w-48 && py<=h-54)
      for(const [u,v] of [b,home])assert.ok(Math.abs(px-u)>=100 || Math.abs(py-v)>=106)
      if(Math.abs(px-w/2)<108 || px>w-110)assert.ok(py>=110)
    }
  }
  a.free()
})
test('網格解碼保留跳號和負差，截斷的資料不能當成成功',()=>{
  assert.deepEqual([...unpackIndices(Uint8Array.of(0,4,1,200,1),4)],[0,2,1,101])
  assert.throws(()=>unpackIndices(Uint8Array.of(128),1))
})

test('完全不操作一分鐘也只代做一步，實際操作後才重新計時',()=>{
  for(const n of [0,12,13]){
    const a=begin(n),r=a.run??a.tw,g=r.h.guide
    for(let j=0;j<1800;j++){a.input.poll(dt);r.update(dt)}
    assert.equal(a.mode,'play')
    assert.ok(a.coach.cur)
    assert.equal(g.waiting,true)
    if(n===0){assert.ok(r.hose.used>0);assert.equal(r.work,'');assert.ok(!a.save.seen.c_sp)}
    else {assert.equal(r.sim.segments,1);assert.equal(r.sim.s.wet,0)}
    a.free()
  }
})
test('已會的操作等滿二十秒，按著不代做，放開後只代做一次',()=>{
  const a=begin(),g=a.run.h.guide
  a.save.seen.c_sp=1
  for(let i=0;i<599;i++)g.tick(dt,'fire',3)
  assert.equal(g.request(true,'sp'),'')
  g.tick(dt,'fire',3,true);g.tick(dt,'fire',3,true)
  assert.equal(g.request(true,'sp'),'')
  assert.equal(g.helping,false)
  assert.equal(g.idle<1,true)
  for(let i=0;i<595;i++)g.tick(dt,'fire',3)
  assert.equal(g.request(true,'sp'),'')
  for(let i=0;i<6;i++)g.tick(dt,'fire',3)
  assert.equal(g.request(true,'sp'),'assist')
  g.success('sp',false)
  for(let i=0;i<900;i++)g.tick(dt,'door',3)
  assert.equal(g.request(true,'a_door'),'')
  assert.equal(g.helping,false)
  a.free()
})

test('水管與山村直接顯示手勢後，連錯兩次仍能重教且不記學會',()=>{
  for(const index of [9,13]){
    const a=begin(index),r=a.run??a.tw
    if(index===9)r.turnPipe(0)
    for(let j=0;j<110;j++)r.update(dt)
    const id=a.coach.cur.id,seen={...a.save.seen}
    for(let j=0;j<2;j++){
      if(index===9)r.turnPipe(0)
      else r.wrong()
      r.update(dt)
    }
    assert.equal(a.coach.cur.id,id)
    assert.equal(r.h.guide.slow,true)
    assert.deepEqual(a.save.seen,seen)
    a.free()
  }
})
