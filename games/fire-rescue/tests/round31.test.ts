import test from 'node:test'
import assert from 'node:assert/strict'
import { bad, fresh, KEY, KEEP, store, sync } from '../src/game/save.ts'
const {phone}=await import('../tools/novice.mjs' as string)
const {view}=await import('../src/game/screen.ts')

test('貓和孩子落下全程在鏡頭內，放慢時看得清楚，落墊下陷再彈起',async()=>{
  Object.assign(view,{w:915,h:412})
  for(const level of [16,17]){
    const a=phone(level-1)
    a.cushion(level,'jump')
    const r=a.tw,q=r.persons.get(0)
    await Promise.all([...r.persons.values(),...r.npc].map((p:any)=>p.ready))
    let low=Infinity,high=0
    for(let i=36;i<=115;i++){
      const t=r.sim.jump=i/30
      r.pose();r.frame(1/30,t)
      const foot=q.g.position.clone(),head=foot.clone()
      head.y+=q.u.uH.value*q.g.scale.y
      foot.project(r.cam);head.project(r.cam)
      for(const v of [foot,head])assert.ok(Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(v.z))<1,level+' '+t+' '+v.toArray())
      if(t>=1.55&&t<=2.15){
        assert.ok(head.y-foot.y>.5,String(head.y-foot.y))
      }
      if(t>2.65&&t<2.86)low=Math.min(low,q.g.position.y)
      if(t>3)high=Math.max(high,q.g.position.y)
    }
    assert.ok(low<1 && high>2)
    a.free()
  }
})

test('舊分頁收到更高版本的主檔或備份後，兩份都不覆寫',()=>{
  const old=globalThis.localStorage,failed=bad.save
  try{
    for(const key of [KEY,KEEP]){
      const files=new Map<string,string>(),s=fresh()
      Object.assign(globalThis,{localStorage:{getItem:(k:string)=>files.get(k)??null,setItem:(k:string,v:string)=>files.set(k,v)}})
      store(s)
      assert.equal(bad.save,false)
      files.set(key,JSON.stringify({...s,v:s.v+1,xp:123}))
      const before=new Map(files)
      sync(s,files.get(KEY)!)
      s.runs++
      store(s)
      assert.equal(bad.save,true)
      assert.deepEqual(files,before)
    }
  }finally{globalThis.localStorage=old;bad.save=failed}
})

test('首頁玩、氣墊結算接百貨、暫停繼續及確認回主頁',()=>{
  for(const index of [0,15,16]){
    const a=phone(index)
    a.first({off(){}});a.actions.go()
    assert.equal(a.cur.id,index===0?'kitchen':index===15?'alley':'mall')
    if(index===15){
      a.tw.sim.preview('finale')
      for(let j=0;j<245&&a.mode==='play';j++)a.tw.update(1/30)
      assert.equal(a.mode,'result')
      a.actions.next()
      assert.equal(a.cur.id,'mall')
    }
    assert.equal(a.mode,'play')
    a.pause(true);assert.ok(a.paused)
    a.actions.r();assert.ok(!a.paused)
    a.pause(true);a.actions.out();a.actions.yes()
    assert.equal(a.mode,'title')
    assert.ok(a.actions.go)
    a.free()
  }
})

test('沒有半浮點色彩緩衝時，所有畫質的主畫面、煙火、光暈都用一般貼圖',async()=>{
  const {Pipeline}=await import('../src/render/pipeline.ts')
  const {TIERS}=await import('../src/quality.ts')
  const {UnsignedByteType}=await import('three')
  const dpr=globalThis.devicePixelRatio
  try{
    Object.assign(globalThis,{devicePixelRatio:1})
    const pl=new Pipeline({extensions:{has:()=>false},info:{},setPixelRatio(){},setSize(){}} as never,TIERS[2])
    for(const tier of TIERS){
      pl.setTier(tier)
      assert.equal(pl.rt.samples,0)
      for(const key of ['uScene','uFx','uBl'])assert.equal(pl.comp.uniforms[key].value.type,UnsignedByteType)
    }
  }finally{Object.assign(globalThis,{devicePixelRatio:dpr})}
})
