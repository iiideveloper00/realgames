import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

// 全破的上一版：先按封面，再做正式的 HUD 暖身及地圖預備，完成後才放行。
export async function checkMarch(base,api,pass){
  const old={...base.save,mission:4,ch2:3,ch3:10,chap:2,snap:null,tips:[],assist:true,
    stars:Array(18).fill(2),best:Array(18).fill(51)}
  const disk=new Map([['ant-empire-save-v4',JSON.stringify(old)]])
  const storage=globalThis.localStorage,raf=globalThis.requestAnimationFrame
  globalThis.localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}
  try{
    const page=await api.newPage('march')
    const g=new page.Game(),ui=new page.Panels(g,g.hud.root)
    ui.soon=f=>f()
    let work
    const start=g.start.bind(g)
    g.start=(...args)=>work=start(...args)
    ui.home();ui.chap()
    assert.deepEqual(g.save.stars,[...old.stars,0,0,0]);assert.deepEqual(g.save.best,[...old.best,0,0,0])
    assert.match(ui.p.title.innerHTML,/下一站　大搬家/)
    assert.match(ui.p.chap.innerHTML,/lv now[^>]*data-m="10"/)
    ui.act('go',api.element())
    assert.equal(work,undefined)
    globalThis.requestAnimationFrame=fn=>setImmediate(fn)
    g.hud.warm(true);await g.init(()=>{});g.hud.warm(false)
    ui.ready();await work
    pass('18 格舊檔、封面先按玩、暖身後進大搬家',g.mode==='play'&&g.march&&g.step===0&&g.fx.way.visible)
    const tick=sec=>{for(let i=0;i<Math.round(sec*20);i++)g.frame(.05,.05)}
    const tap=(button=false)=>{
      for(const type of ['pointerdown','pointerup'])api.pointer(type,316,button?g.hud.b.bite:document.body,g.hud.x,g.hud.y)
    }
    tick(5.1);assert.ok(g.hud.gl.classList.contains('on'))
    tap();tick(4.5)
    assert.ok(g.march.sim.waiting)
    tick(20.2);assert.equal(g.march.sim.index,0)
    tick(33);assert.equal(g.march.sim.index,1)
    pass('首次未操作重播、協助一步不學會、不連過',g.march.sim.assisted&&!g.save.tips.length&&!g.march.sim.waiting)
    g.toTitle();await g.start({kind:'story',ch:2,i:10})
    let restored=false,finale=false,broken=false,queen=false
    const ray=new page.Raycaster(),delta=new page.Vector3()
    for(let frame=0;frame<5500&&g.mode==='play';frame++){
      const v=g.march,s=v.sim
      if(!s.finish&&frame%10===0){
        if(!s.delay)tap(s.waiting)
        const eye=g.engine.cam.position,p=g.player.b.c
        ray.set(eye,delta.subVectors(p,eye).normalize());ray.far=eye.distanceTo(p)-.2
        const hits=ray.intersectObjects(v.scene.group.children.filter(m=>m.isMesh&&!m.isInstancedMesh&&!m.material.transparent))
        assert.equal(hits.length,0,'樹根不可擋住領隊 '+[s.index,s.distance,hits[0]?.distance])
        assert.ok(page.obst(eye.x,eye.y,eye.z)>0,'鏡頭在地表障礙物中')
      }
      if(!restored&&s.index===4&&s.waiting){
        g.pause();const clock=g.clock;tick(1);assert.equal(clock,g.clock)
        const prev=v.scene.group
        g.toTitle();assert.ok(!prev.parent)
        const raw=page.load()
        assert.ok(raw.snap.march.waiting)
        assert.ok(!page.migrate({...raw,snap:{...raw.snap,march:{...raw.snap.march,index:99}}}).snap)
        g.save=raw;ui.act('go',api.element());await work
        g.pause();ui.act('help',api.element());tick(.15)
        assert.ok(g.hud.gr.classList.contains('on'))
        restored=true;continue
      }
      if(s.waiting&&s.index===4){
        broken=true
        assert.ok(v.scene.bodies[2].c.distanceTo(g.coach.target)<1)
      }
      if(s.index===19)queen=v.scene.bodies[6].c.distanceTo(g.player.b.c)<17
      if(s.finish){
        finale=true
        assert.ok(!g.fx.way.visible&&!+g.hud.b.mark.style.opacity&&!g.hud.b.hud.classList.contains('on')&&!g.input.faint)
      }
      g.frame(.05,.05)
    }
    assert.ok(restored&&broken&&queen&&finale)
    for(const op of ['jaw','file','recall','rally','nest'])assert.ok(g.save.tips.includes('k:march-'+op))
    pass('大搬家召回續玩、問號、護送與三星 '+g.clock.toFixed(1)+' 秒',g.mode==='result'&&g.result.stars.every(Boolean)&&g.clock>=180&&g.clock<=300)
    const before=g.march.scene.group
    g.toTitle()
    pass('完成寫入新位置、退場釋放、接切葉歸巢',!before.parent&&!g.march&&!page.load().snap&&g.next.kind==='story'&&g.next.i===11&&g.save.stars[18]===3)
    const day=Array.from({length:28},(_,i)=>'2027-01-'+String(i+1).padStart(2,'0')).find(k=>page.makeDay(k).goal==='march')
    assert.ok(day&&page.makeDay(day,false,'flood').goal==='flood')
    await g.start({kind:'day',team:'worker',day:page.makeDay(day)})
    tick(5.1);assert.ok(g.hud.gl.classList.contains('on'))
    for(let i=0;i<450&&g.mode==='play';i++){tap();tick(.5)}
    pass('樹根護送每日保留題目、同日舊題不變',g.mode==='result'&&page.load().days[day]?.goal==='march'&&page.load().stamps.march===3)
    g.toTitle()
    // 重放主審兩份腳本的 JS 和等待，只有繪圖、擷取和真實時間改成替身。
    const events=[document.body,g.hud.b.bite]
    for(const el of events)el.dispatchEvent=e=>api.pointer(e.type,e.pointerId,el,e.clientX,e.clientY)
    const context={
      window:{__game:{g,stats:()=>({mode:g.mode}),async march(i){
        await g.start({kind:'story',ch:2,i:10})
        if(i)g.march.preview(i)
      }}},
      PointerEvent:class { constructor(type,args){Object.assign(this,{type},args)} },
      document, setTimeout(fn,ms){tick(ms/1000);fn()}
    }
    for(const file of ['phone_add_prev','newlevel5_steps']){
      const script=JSON.parse(readFileSync(new URL(file+'.json',import.meta.url)))
      for(const [op,a] of script.do.slice(script.do.findIndex(row=>row[1]?.includes?.('G.march(')))){
        if(op==='js')await runInNewContext(a,context)
        if(op==='wait')tick(a/1000)
        if(op==='shot'){
          assert.ok(g.march&&!g.march.sim.delay,'拍攝時動作沒做完 '+a)
          if(a==='舊巢淹沒')assert.ok(g.march.sim.finish>2&&g.march.sim.finish<5.8)
          if(a==='新家亮起')assert.ok(g.march.sim.finish>8)
        }
      }
      g.toTitle()
    }
    for(const el of events)delete el.dispatchEvent
    pass('手機場景與十二張截圖腳本可依序操作',true)
  }finally{
    globalThis.localStorage=storage
    if(raf)globalThis.requestAnimationFrame=raf
    else delete globalThis.requestAnimationFrame
  }
}
