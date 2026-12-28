import test from 'node:test'
import assert from 'node:assert/strict'
import { MISSIONS as M } from '../src/missions.ts'
import { daily } from '../src/daily.ts'
import { BoomSim } from '../src/sim/boom.ts'
import * as S from '../src/game/save.ts'
import { measurements } from '../src/qa.ts'
const {mk}=await import('../tools/sim.mjs' as string)
const {boomPanel,follow,playBoom}=await import('../tools/boom.mjs' as string)
const {App}=await import('../src/game/app.ts')
const {Coach}=await import('../src/game/coach.ts')
const {nextOf,dayOf}=await import('../src/game/hub.ts')
const {padCenters}=await import('../src/game/boom.ts')
const {view}=await import('../src/game/screen.ts')
const noop=()=>{}
function old(n:number){
  return S.migrate({v:2,xp:1910,pts:110,seen:{c_pipe:1},
    best:Object.fromEntries(M.slice(0,n).map(m=>[m.id,{stars:2,time:81,saved:m.need}]))})
}
function phone(save:S.Save){
  const {pl,stub,input,vm}=mk()
  const a=Object.assign(Object.create(App.prototype),{
    save,pl,input:Object.assign(input,{ring:{classList:{remove:noop}}}),vm,coach:new Coach(save.seen),
    fg:true,framed:true,sync:true,mode:'title',hud:stub(),audio:stub(),lost:new Map(),q:{tier:0},soon:[],
    pinup:noop,screen(cls:string,html:string,on:any={}){
      this.actions=on;this.html=html
      this.panel=boomPanel()
      return this.panel
    }
  })
  return a
}
test('升級十關舊檔，首頁與任務圖 → 兩關實際手勢 → 結算 → 首頁',()=>{
  const data=new Map(),env=globalThis as any
  env.localStorage={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)}
  try{
    assert.equal(nextOf(old(9)),M[9])
    S.store(old(10))
    let a=phone(S.load())
    a.menu();assert.match(a.html,/三樓一家/);a.actions.list()
    assert.match(a.html,/data-a="m10" aria-label="三樓一家"  style/)
    assert.match(a.html,/data-a="m11" aria-label="末班雲梯" disabled/)
    a.actions.m10()
    const g=a.tw
    follow(g,a.panel,'follow',12)
    assert.equal(g.sim.s.aboard,true)
    a.pause(true)
    const saved=S.load()
    assert.ok(saved.boom?.family.aboard);assert.equal(saved.seen.c_pipe,1)
    assert.equal(saved.pts,110);assert.equal(saved.best.pipes.time,81)
    a.free();assert.equal(g.scene.children.length,0)
    a=phone(saved);a.menu();a.actions.go()
    for(const m of M.slice(10,12)){
      const q=a.tw
      assert.equal(q.m,m)
      if(m===M[10]) assert.equal(q.sim.s.aboard,true)
      let fall=false
      follow(q,a.panel,'follow',300,(g:any,i:number)=>{
        if(g.sim.s.collapse && !fall){
          assert.equal(g.sim.s.n,4);assert.ok(g.sim.s.aboard);fall=true
        }
        if(i%30===0)g.frame(1/30,i/30)
      })
      assert.ok(q.res);assert.equal(fall,m===M[11])
      assert.equal(q.res.people,m.need);assert.equal(q.res.pets,m===M[10]?1:0)
      const done=S.load()
      assert.equal(done.best[m.id].stars,3);assert.ok(!done.boom?.[m.id])
      for(let i=0;i<60 && a.mode==='play';i++)q.update(1/30)
      assert.equal(a.mode,'result');assert.equal(S.load().xp,done.xp)
      console.log(m.title,q.res.time.toFixed(1),'秒',q.res.stars,'星')
      if(m===M[10])a.actions.next()
      else a.actions.out()
    }
    assert.equal(a.mode,'title');assert.ok(a.actions.go);assert.equal(a.tw,null)
    assert.equal(a.save.saved,8);assert.equal(a.save.pets,1);assert.ok(a.save.xp>=2000)
  }finally{delete env.localStorage}
})
test('閒置、推反、只碰、協助均不記學會；晃動與未放手不能接人',()=>{
  const g=new BoomSim(false),seen:string[]=[]
  g.learned=k=>seen.push(k)
  for(let i=0;i<800;i++){g.input[0]=i<18?1:0;g.step(1/30)}
  assert.ok(g.canHelp);assert.deepEqual(seen,[])
  g.help();assert.equal(g.move,'raise');assert.deepEqual(seen,[])
  g.s.y=6.6;g.s.reach=4.8;g.input[1]=-.01
  for(let i=0;i<90;i++)g.step(1/30)
  assert.ok(!g.s.aboard)
  g.clear();g.sway=1.2
  for(let i=0;i<50;i++)g.step(1/30)
  assert.ok(!g.s.aboard)
  for(let i=0;i<100;i++)g.step(1/30)
  assert.ok(g.s.aboard);assert.deepEqual(seen,[]);assert.equal(g.stars(100),1)
})
test('每日輪替保留舊題，小手機及一般手機操作範圍與慢手試玩',()=>{
  const d=daily('2026-12-30')
  assert.equal(d.kind,'family')
  const save=old(10);save.days[d.date]={kind:'crash',stars:2,saved:3,time:120}
  assert.equal(dayOf(save,d.date).kind,'crash')
  const initial={...view}
  try{
    for(const [w,h] of [[522,320],[915,412]]){
      Object.assign(view,{w,h,left:44,right:44,top:10,bottom:34})
      const centers=padCenters()
      const rects=centers.map(([x,y],i)=>[x,y,i===2?28:55])
      rects.push([w-44-28,38,28],[centers[1][0],centers[2][1],28])
      for(const [i,[x,y,r]] of rects.entries()){
        assert.ok(x-r>=44 && x+r<=w-44 && y-r>=10 && y+r<=h-34)
        for(const [a,b,c] of rects.slice(i+1))assert.ok(Math.abs(a-x)>=c+r || Math.abs(b-y)>=c+r)
      }
      const r=playBoom(M[11],'slow')
      assert.ok(r.ok && r.t>120 && r.t<300 && r.stars===2)
      assert.ok(r.learned.includes('boom_cannon'));r.G.dispose()
    }
  }finally{Object.assign(view,initial)}
})
test('舊關直接接雲梯，推到底一定看得到放手示範，手指未離盤不能接人',()=>{
  const a=phone(old(10))
  a.coach.watch(1/30,a.input)
  a.start(M[10])
  const g=a.tw, [x,y]=padCenters()[1], b=a.panel.querySelector('.boomPad')
  Object.assign(g.sim.s,{x:-5.1,y:6.6,reach:4.5})
  const send=(type:string,dx:number)=>b.dispatchEvent(Object.assign(new Event(type),{pointerId:2,clientX:x+dx,clientY:y}))
  send('pointerdown',36)
  const ticks=(n:number)=>{while(n--)g.update(1/30)}
  ticks(40)
  assert.equal(a.coach.cur?.kind,'lift')
  send('pointermove',0);ticks(60)
  assert.ok(!g.sim.s.aboard && !a.save.seen.c_boom_still)
  send('pointerup',0);ticks(60)
  assert.ok(g.sim.s.aboard && a.save.seen.c_boom_still)
  a.free()
})
test('空間只夠主檔，雲梯送回第一人後暫停、重開與重來都保留正確進度',()=>{
  const data=new Map(),env=globalThis as any
  env.localStorage={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>{
    if(k===S.KEEP)throw Error('quota')
    data.set(k,v)
  }}
  try{
    S.store(old(10))
    const a=phone(S.load())
    a.menu();a.actions.go()
    follow(a.tw,a.panel,'follow',22)
    a.pause(true)
    const s=S.load()
    assert.equal(a.tw.sim.s.n,1)
    assert.deepEqual(s.boom?.family,a.tw.sim.s)
    assert.ok(s.met.includes('kid'))
    a.tw.restart()
    assert.ok(!S.load().boom?.family)
    assert.equal(S.load().pts,110)
    a.free()
  }finally{delete env.localStorage}
})
test('首頁與兩個雲梯場景往返五次，釋放獨有物件、沿用共用貼圖',async()=>{
  const {texes}=await import('../src/render/mats.ts')
  const a=phone(old(12))
  a.title()
  const counts=()=>{
    let n=0
    a.w.scene.traverse(()=>n++)
    return [n,[...texes()].length,a.pl.fxScene.children.length]
  }
  const watch=(scene:any,mats:any[])=>{
    const pending=new Set(mats)
    scene.traverse((o:any)=>{
      if(o.isMesh && !o.userData.keep)pending.add(o.geometry)
      if(o.material?.userData.own) {pending.add(o.material);if(o.material.map)pending.add(o.material.map)}
    })
    for(const o of pending)o.addEventListener('dispose',()=>pending.delete(o))
    return ()=>assert.equal(pending.size,0)
  }
  for(const m of M.slice(10,12)){
    a.start(m);a.title()
    const base=counts()
    for(let i=0;i<5;i++){
      const home=watch(a.w.scene,[a.hero.m,a.w.street.sky.material,a.w.mug?.material,
        ...a.pals.flatMap((q:any)=>[q.p.m,q.flag?.material])].filter(Boolean))
      a.start(m);home()
      const g=a.tw, people=[...g.persons.values(),...g.npc]
      a.need=people
      const release=watch(g.scene,[g.city.material,g.sky.material,...people.map(p=>p.m)])
      g.frame(1/30,1);a.pause(true);a.title()
      release();assert.equal(a.need.length,0)
      assert.deepEqual(counts(),base)
    }
  }
  a.free()
})
test('只會壓火、不會伸梯，反覆復燃仍能請求協助，協助不記成學會',()=>{
  const g=new BoomSim(true,{x:5.1,y:6.6}), learned:string[]=[]
  g.learned=id=>learned.push(id)
  for(let i=0;i<40*30 && !(g.canHelp && g.move==='extend');i++){
    g.spray=g.hot
    g.step(1/30)
  }
  assert.ok(g.canHelp && g.move==='extend')
  assert.equal(g.s.reach,0)
  g.help()
  assert.equal(g.move,'still')
  assert.ok(!learned.includes('extend') && g.s.assisted)
})
test('協助壓火後剛復燃，輕點一下不能算學會按住水砲',()=>{
  const g=new BoomSim(true,{x:5.1,y:6.6}), learned:string[]=[]
  g.learned=id=>learned.push(id)
  for(let i=0;i<26*30;i++)g.step(1/30)
  g.help()
  for(let i=0;i<13*30 && !g.hot;i++)g.step(1/30)
  assert.ok(g.hot)
  g.spray=true;g.step(1/30);g.clear()
  assert.deepEqual(learned,[])
  g.s.heat=.8;g.spray=true
  for(let i=0;i<90;i++)g.step(1/30)
  assert.deepEqual(learned,['cannon'])
})
test('量測跳至屋頂後，結算不寫主檔與備份',()=>{
  const env=globalThis as any,writes:string[]=[]
  env.localStorage={getItem:()=>null,setItem:(k:string)=>writes.push(k)}
  try{
    const a=phone(old(10))
    measurements(a,M).__game.highrise(12,true)
    const g=a.tw
    g.update(1/30);assert.ok(g.sim.s.collapse>0)
    follow(g,a.panel);assert.ok(g.res);assert.ok(a.save.best.roof);assert.deepEqual(writes,[])
    a.free()
  }finally{delete env.localStorage}
})

test('一指轉管後，另一格仍保留按壓；取消後放手不轉',async()=>{
  const {Pipes}=await import('../src/game/pipes.ts')
  const {press}=await import('../src/game/hud.ts')
  const p=new Pipes(),buttons=Array.from({length:9},(_,i)=>{
    const keys=new Set<string>()
    const b=Object.assign(new EventTarget(),{firstElementChild:{setAttribute:noop},
      classList:{add:(v:string)=>keys.add(v),remove:(v:string)=>keys.delete(v),contains:(v:string)=>keys.has(v)}})
    Object.defineProperty(b,'className',{get:()=>[...keys].join(' '),set:(s:string)=>{keys.clear();s.split(' ').filter(Boolean).forEach(v=>keys.add(v))}})
    press(b as never,()=>p.turn(i))
    return b
  })
  p.el={querySelector:(q:string)=>buttons[Number(q.match(/p(\d+)/)?.[1])]} as never
  p.paint()
  function send(i:number,type:string){buttons[i].dispatchEvent(Object.assign(new Event(type),{pointerId:i+1,clientX:80*i,clientY:25}))}
  send(0,'pointerdown');send(1,'pointerdown');send(0,'pointerup')
  assert.ok(buttons[1].classList.contains('on'));assert.ok(buttons[1].classList.contains('target'))
  send(1,'pointercancel');send(1,'pointerup');assert.ok(!buttons[1].classList.contains('on'))
  assert.equal(p.state.left[1],1)
})
test('入口選單凍結結算星星和換場等待，不接管玩家暫停',()=>{
  const a=phone(old(10)), running={playState:'running',pause(){this.playState='paused'},play(){this.playState='running'}}
  const prior={...running,playState:'paused'}
  Object.assign(a,{paused:true,mode:'load',ui:{getAnimations:()=>[running,prior]},scr:{querySelectorAll:()=>[]},
    hud:{el:{querySelectorAll:()=>[]}},job:{wait:0,min:100,then:()=>a.finished=true},portal:true})
  a.input.freeze=noop;a.quiet();a.loading(performance.now(),5000)
  assert.equal(running.playState,'paused');assert.equal(a.job.min,100)
  a.portal=false;a.quiet();assert.ok(a.paused)
  assert.equal(running.playState,'running');assert.equal(prior.playState,'paused')
  a.loading(performance.now(),60);assert.equal(a.job.min,40)
  a.loading(performance.now(),40);assert.ok(a.finished)
})
