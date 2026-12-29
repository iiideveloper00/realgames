import test from 'node:test'
import assert from 'node:assert/strict'
import { MISSIONS as M } from '../src/missions.ts'
import { daily,shiftDay } from '../src/daily.ts'
import { RidgeSim, readRidge } from '../src/sim/ridge.ts'
import { measurements } from '../src/qa.ts'
import * as S from '../src/game/save.ts'
const {mk}=await import('../tools/sim.mjs' as string)
const {boomPanel}=await import('../tools/boom.mjs' as string)
const {followRidge}=await import('../tools/ridge.mjs' as string)
const {App}=await import('../src/game/app.ts')
const {Coach}=await import('../src/game/coach.ts')
const {stamps,settle}=await import('../src/game/hub.ts')
test('每日徽章保留舊成績、漏日補玩、重玩不加、跨頁合併，三圈後封頂',()=>{
  const date='2027-01-02'
  const a=S.migrate({v:2,days:{[date]:{kind:'tower',stars:2,time:99,saved:2}}})
  assert.deepEqual(a.stamps,[date])
  const play=(date:string)=>settle({save:a} as any,{m:daily(date),ok:true,stars:2,time:88,people:1,pets:0,
    who:[],saved:[],heat:0,bd:0,all:true,water:0,air:1,left:0} as any)
  play(shiftDay(date,4));play(shiftDay(date,4))
  assert.equal(a.stamps?.length,2)
  const b=S.migrate(a)
  for(const n of [1,2,3])play(shiftDay(date,n))
  S.collect(b,[5,6].map(n=>shiftDay(date,n)))
  const c=S.merge(a,b)
  assert.equal(c.stamps?.length,7);assert.equal(stamps(c).match(/tier1/g)?.length,7)
  S.collect(c,Array.from({length:40},(_,i)=>shiftDay(date,i)))
  assert.equal(c.stamps?.length,21)
  assert.equal(stamps(S.migrate({...c,days:{}})).match(/tier3/g)?.length,7)
})

const {view}=await import('../src/game/screen.ts')
const {nextOf,dayOf}=await import('../src/game/hub.ts')
const noop=()=>{}
function old(n=12){
  return S.migrate({v:2,xp:1910,pts:110,seen:{c_pipe:1},up:{gear:2},
    best:Object.fromEntries(M.slice(0,n).map(m=>[m.id,{stars:2,time:81,saved:m.need}]))})
}
function phone(save:S.Save){
  const {pl,stub,input,vm}=mk()
  return Object.assign(Object.create(App.prototype),{
    save,pl,input:Object.assign(input,{ring:{classList:{remove:noop}}}),vm,coach:new Coach(save.seen),
    fg:true,framed:true,sync:true,mode:'title',hud:stub(),audio:stub(),lost:new Map(),q:{tier:0},soon:[],
    pinup:noop,screen(cls:string,html:string,on:any={}){
      this.actions=on;this.html=html;this.panel=boomPanel();return this.panel
    }
  })
}
test('十二關舊檔 → 首頁 → 選關 → 暫停重載 → 兩關手勢 → 結算 → 首頁',()=>{
  const initial={...view}, env=globalThis as any
  try{
    for(const [w,h] of [[522,320],[915,412]]){
      Object.assign(view,{w,h,left:42,right:14})
      const data=new Map()
      env.localStorage={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)}
      S.store(old())
      assert.equal(nextOf(old(11)),M[11])
      let a=phone(S.load())
      a.menu();assert.match(a.html,/山屋防線/);a.actions.list()
      assert.match(a.html,/data-a="m13" aria-label="守到天亮" disabled/)
      a.actions.m12();const first=a.tw
      followRidge(first,a.panel,'follow',3)
      a.pause(true);const saved=S.load()
      assert.equal(saved.ridge?.cabin.tracks[0].length,17)
      assert.equal(saved.up.gear,2);assert.equal(saved.best.roof.time,81)
      assert.equal(saved.seen.c_ridgeLine,1)
      assert.deepEqual(S.merge(saved,old()).ridge,saved.ridge)
      a.free();assert.equal(first.scene.children.length,0)
      a=phone(saved);a.menu();a.actions.go()
      assert.equal(a.tw.sim.s.blade,saved.ridge!.cabin.blade)
      for(const m of M.filter(m=>m.ridge)){
        const q=a.tw
        assert.equal(q.m,m)
        const directions=new Set(),actions=new Set()
        followRidge(q,a.panel,'follow',300,(g:any,i:number)=>{
          if(i%12===0)g.frame(1/30,i/30)
          directions.add(g.sim.wind)
          const d=g.h.coach.cur
          if(!d)return
          actions.add(d.id)
          for(const [x,y] of [d.at,[d.at[0]+(d.v?.[0]??0),d.at[1]+(d.v?.[1]??0)]]){
            assert.ok(x>=view.left+24 && x<=w-view.right-24 && y>=70+24 && y<h-24,[x,y].join(','))
          }
        },w===522?1.4:.4)
        console.log(w,m.title,q.res?.time,q.res?.stars,q.sim.s.breaches,q.sim.s.misses)
        assert.ok(q.res);assert.equal(directions.size,2)
        assert.ok(q.res.time>=(m===M[12]?60:120)&&q.res.time<(m===M[12]?180:300))
        assert.ok(actions.has('ridgeLine'));assert.equal(actions.has('ridgeWater'),m===M[13])
        assert.equal(a.mode,'result');assert.ok(S.load().best[m.id])
        if(m===M[12])a.actions.next()
        else a.actions.out()
        assert.equal(q.scene.children.length,0)
      }
      assert.equal(a.mode,'title');assert.ok(a.actions.go);assert.ok(a.save.seen.c_ridgeWater)
    }
  }finally{delete env.localStorage;Object.assign(view,initial)}
})
test('閒置、短畫、倒畫、取消、請求協助不記學會，按住水點中斷不能繼續',()=>{
  const a=phone(old());a.start(M[13])
  const g=a.tw,s=g.sim
  followRidge(g,a.panel,'idle',26)
  assert.equal(s.segments,0);assert.ok(s.canHelp)
  const b=a.panel.querySelector('.slope'),send=(type:string,[x,y]:number[])=>b.dispatchEvent(Object.assign(new Event(type),{pointerId:3,clientX:x,clientY:y}))
  const [p,q]=g.guide
  for(const [from,to] of [[p,p],[q,p]]){send('pointerdown',from);send('pointerup',to)}
  send('pointerdown',p);send('pointercancel',q)
  assert.equal(s.segments,0);g.assist();assert.equal(s.task,'water');assert.ok(!a.save.seen.c_ridgeLine)
  send('pointerdown',g.guide[0]);for(let i=0;i<25;i++)g.update(1/30)
  g.pause();assert.equal(s.soak,0)
  for(let i=0;i<155;i++)g.update(1/30)
  assert.equal(s.s.wet,0);assert.ok(!a.save.seen.c_ridgeWater);assert.ok(a.coach.cur)
  assert.equal(s.stars(999),1);a.free()
})
test('遠坡手指偏移、停住五秒、連續水點協助和舊頁重來',()=>{
  const a=phone(old());a.start(M[13])
  const g=a.tw,b=a.panel.querySelector('.slope'),[p,q]=g.guide
  const send=(type:string,t:number)=>b.dispatchEvent(Object.assign(new Event(type),
    {pointerId:1,clientX:p[0]+(q[0]-p[0])*t+9,clientY:p[1]+(q[1]-p[1])*t+20}))
  send('pointerdown',0)
  followRidge(g,a.panel,'idle',5.1)
  assert.ok(a.coach.cur)
  for(let i=1;i<12;i++)send('pointermove',i/12)
  send('pointerup',1)
  assert.equal(g.sim.task,'water')
  assert.ok(a.save.seen.c_ridgeLine)
  g.sim.waited=26;g.assist()
  assert.equal(g.sim.s.wet,1);assert.ok(!a.save.seen.c_ridgeWater)
  const newer=new RidgeSim(true).s
  newer.round=3;a.save.ridge.village=newer
  g.pause();g.restart()
  assert.equal(a.save.ridge.village,newer)
  a.free()
})
test('每一坡先攔住火牆，下一坡飛火落在舊防線另一側',()=>{
  const g=new RidgeSim(false)
  for(let i=0;i<1200 && !g.s.wave;i++){
    if(g.task==='line')g.draw([g.stake(g.segments),g.stake(g.segments+1)])
    g.step(1/30)
  }
  assert.equal(g.s.wave,1)
  assert.ok(g.s.front.every((v,i)=>v>g.s.tracks[0][48-i]))
  assert.deepEqual(readRidge(g.s,false),g.s)
})
test('曲線逐格留下，火只停在已挖過的位置，損壞的檢查點可重玩',()=>{
  const g=new RidgeSim(false)
  assert.ok(g.draw([g.stake(0),[-8,-5],g.stake(1)]))
  assert.equal(g.track[8],-5)
  g.s.front.fill(-5.8);g.step(.01)
  assert.equal(g.s.front[0],g.track[0]-.38);assert.ok(g.s.front[8]>-5.8)
  assert.equal(readRidge({...g.s,blade:99},false).blade,0)
  const s=old(),date='2027-01-02'
  assert.equal(dayOf(s,date).kind,'cabin')
  s.days[date]={kind:'tower',time:10,stars:2,saved:3}
  assert.equal(dayOf(s,date).kind,'tower')
})
test('民宿火光與貼圖只重算變動的資料，轉頭、灑水和換場都會反映',async()=>{
  const {World}=await import('../src/game/world.ts')
  const {pl,TIERS}=mk(),m=M.find(m=>m.id==='inn')!
  const w=new World(m,pl,TIERS[0],0),s=w.sim
  w.cam.position.set(13,1.6,19)
  const list=s.list
  let reads=0
  Object.defineProperty(s,'list',{get(){reads++;return list}})
  w.frame(1/60,0)
  assert.ok(reads>0)
  const version=w.st.state.version
  reads=0
  for(let i=1;i<=5;i++){w.cam.rotation.y+=.1;w.frame(1/60,i/60)}
  assert.equal(reads,0);assert.equal(w.st.state.version,version)
  s.splash(13,0,19,1,false)
  w.frame(1/60,.1);w.frame(1/60,.12)
  assert.ok(reads>0);assert.ok(w.st.state.version>version)
  assert.ok(w.st.a[s.L.idx(13,19)*4+1]>0)
  const fl=w.fl
  w.dispose()
  const other=new World(m,pl,TIERS[0],0)
  other.frame(1/60,0)
  assert.equal(other.fl,fl)
  assert.equal((fl as any).field,other.sim.fieldId)
  other.dispose()
})
test('正式入口跳到天亮下雨，結算不能回寫兩份玩家檔',()=>{
  const env=globalThis as any,writes:string[]=[],a=phone(old())
  env.localStorage={getItem:()=>null,setItem:(k:string)=>writes.push(k)}
  try{
    measurements(a,M).__game.wildfire(14,'dawn')
    const q=a.tw
    for(let i=0;i<380&&!q.res;i++){q.update(1/30);if(i%30===0)q.frame(1/30,i/30)}
    assert.ok(q.res);assert.equal(a.mode,'result');assert.deepEqual(writes,[])
    a.free()
  }finally{delete env.localStorage}
})
