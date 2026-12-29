import { MoonPilot, moonRoute, moonStart, type MoonLog, moving, tapping, awardMoon, nextMoon } from '../../src/game/phobos'
import {expect,it,vi} from 'vitest'
import {Vector3,Quaternion} from '@babylonjs/core/Maths/math.vector'
import {NullEngine} from '@babylonjs/core/Engines/nullEngine'
import {Scene} from '@babylonjs/core/scene'
import {FreeCamera} from '@babylonjs/core/Cameras/freeCamera'
import {Mesh} from '@babylonjs/core/Meshes/mesh'
import {STEPS} from '../../src/game/story'
import {Game} from '../../src/game/game'
import {Guide} from '../../src/world/guide'
import {G,mat} from '../../src/world/materials'
import {M} from '../../src/mats'
import {ModView} from '../../src/base/modules'
import {load,migrate,store} from '../../src/game/save'
import {samples} from '../../src/game/days'
import {VP} from '../../src/ui/view'
import {depart,stormRoute,StormWalk,nextStorm,awardStorm,stormGrade,type StormLog} from '../../src/game/storm'

vi.mock('../../src/game/home',()=>({homeView:()=>null}))
vi.mock('../../src/mats',async original=>({...await original<typeof import('../../src/mats')>(),M:{}}))
vi.mock('../../src/ui/view',()=>({VP:{w:640,h:300,l:0,r:0,t:0,b:0},
  sty:(e:any,k:string,v:string)=>e.style[k]=v,txt:(e:any,v:string)=>e.textContent=v,at:vi.fn(),cls:vi.fn()}))
const nop=()=>{}
class El {
  style:any={setProperty(k:string,v:string){this[k]=v}}
  classes=new Set<string>()
  classList={contains:(k:string)=>this.classes.has(k),remove:(k:string)=>this.classes.delete(k),
    add:(k:string)=>this.classes.add(k),toggle:(k:string,on:boolean)=>on?this.classes.add(k):this.classes.delete(k)}
  nodes:Record<string,El>={}
  children:El[]=[]
  disabled=false;hidden=false;id='';ariaLabel='';innerHTML=''
  removeEventListener=nop;setPointerCapture=nop;remove=nop;onclick=nop
  getAttribute(k:string){return this.style[k]}
  setAttribute(k:string,v:string){this.style[k]=v}
  append(o:El){this.children.push(o)}
  querySelector(k:string):El{return this.nodes[k]??=new El()}
  querySelectorAll(k:string){
    if(k==='button')return Array.from(this.innerHTML.matchAll(/id="(\w+)"/g),m=>{
      const b=this.querySelector(m[1]);b.id=m[1];return b
    })
    return [this.querySelector(k)]
  }
}
const base=()=>({...Game.prototype.fresh(),step:STEPS.length-1,flags:{signalDone:1,surveyDone:1,mate:3},
  flight:{pad:2,lake:3},rappel:{strata:1,lamps:2},sp:9})
it('舊檔解鎖、續行優先順序、每日日期與最高分只加差額',()=>{
  const old=base(),s=migrate(structuredClone(old))!
  expect(s).toEqual(old)
  expect(nextStorm(s)).toBe(true)
  expect(nextStorm({...s,rappel:{strata:3}})).toBe(false)
  expect(nextStorm({...s,rappel:{...s.rappel,run:{} as any}})).toBe(false)
  const f=depart(),log=s.stormRun={run:f}
  f.assisted=true
  expect(awardStorm(s,f)).toBe(1)
  expect(nextStorm(s)).toBe(false)
  f.assisted=false
  expect(awardStorm(s,f)).toBe(2)
  expect(awardStorm(s,f)).toBe(0)
  f.day='2026-12-29'
  expect(stormRoute(f.day)).not.toEqual(stormRoute('2026-12-30'))
  log.run=f
  expect(nextStorm(s)).toBe(true)
  expect(awardStorm(s,f)).toBe(3)
  expect(s.sp).toBe(15);expect(samples(s)).toBe(1)
  expect(s.stormRun.daily).toEqual({'2026-12-29':3})
})
it('從沒操作不會通關、學過卡十秒只帶一步、出口不記學會',()=>{
  const f=depart(),p=stormRoute(''),n=new StormWalk(),log:StormLog={}
  const u={x:0,z:0,tap:false,walk:false,touch:0}
  const run=(steps:number,exit=false)=>{for(let i=0;i<steps;i++)n.move(f,p,log,-Math.PI/2,.05,u,true,exit)}
  n.reset(0,false)
  run(800);expect(f.x).toBe(-4);expect(n.show).toBe(true)
  run(1,true);expect(f.ready).toBe(true)
  run(800);expect(f.i).toBe(0);expect(log.learned).toBeUndefined()
  run(1,true);expect(f.i).toBe(1);expect(log.learned).toBeUndefined()
  f.ready=true;log.learned={fold:true};u.touch++
  run(200);expect(f.i).toBe(1)
  run(2);expect(f.i).toBe(2)
  const x=f.x;run(800);expect(f.x).toBe(x);expect(stormGrade(f)).toBe(1)
})

// NullEngine 只算幾何與相機矩陣，不建立 WebGL 或執行渲染。
function setup(w:number,height:number){
  const doc=new El(),disk=new Map<string,string>()
  vi.stubGlobal('document',Object.assign(doc,{createElement:()=>new El()}))
  vi.stubGlobal('localStorage',{getItem:(k:string)=>disk.get(k)??null,setItem:(k:string,v:string)=>disk.set(k,v)})
  Object.assign(VP,{w,h:height})
  const engine=new NullEngine({renderWidth:w,renderHeight:height,textureSize:256,deterministicLockstep:false,lockstepMaxSteps:4})
  const scene=new Scene(engine),cam=new FreeCamera('cam',new Vector3(),scene)
  for(const k of ['alu','white','dark','orange','hull','foil','fabric','decal','cell','lampG']) (M as any)[k]=mat(scene,k)
  const mesh=new Mesh('spare',scene),parts=()=>[null,mesh]
  const T:any={flightMaps:{},height:()=>0,update:nop,mat:M.dark,normal:(_x:number,_z:number,n:Vector3)=>n.set(0,1,0)}
  const hab=new ModView(scene,T,base().sim.mods[0],true)
  const actor=()=>({root:mesh,meshes:[],pos:new Vector3(),vel:new Vector3(),yaw:0,lamp:{pos:new Vector3()},
    animate:nop,setVisible:nop,show:nop,make:nop,here:true,n:{armR:{rotationQuaternion:Quaternion.Identity()}},
    put(p:Vector3){this.pos.copyFrom(p)},teleport(p:Vector3){this.pos.copyFrom(p)}})
  const g:any=Object.assign(Object.create(Game.prototype),{
    helpOn:true,mode:'title',can:()=>true,due:[],later:[],gov:{rest:nop},guide:new Guide(scene),saveT:0,
    w:{scene,cam,stars:{primes:()=>[parts()]},terrain:T,rocks:{clear:nop,update:nop,casters:[],mat:M.alu},front:{parts},
      tracks:{update:nop},dust:{parts,puff:nop,clear:nop,step:nop,update:nop},env(){cam.getViewMatrix(true);cam.getProjectionMatrix(true)},
      sg:{getShadowMap:()=>({renderList:[]})},atmo:{dome:mesh,hour:15,update:nop,flushEnv:nop}},
    gale:{parts,bits:[],update:nop},hero:actor(),mate:actor(),trip:{save:nop},cave:{on:false},view:()=>hab,
    hud:{objective:nop,show:nop,clearSay:nop,gesture:nop,cinema:nop,closeSheet:nop,input:{drop:nop},freezeFeedback:nop},
    wonder:{prime:nop},snd:new Proxy({},{get:()=>nop}),unbatch:nop,onTitle:nop,begin:nop,
    restore(s:any){this.phobos?.dispose();this.phobos=undefined;this.storm?.dispose();this.storm=undefined;this.S=s;this.mode='walk';this.paused=false}
  })
  const ready=vi.spyOn(Mesh.prototype,'isReady').mockReturnValue(true)
  load();store(base())
  const count=scene.meshes.length,lights=G.lamps.length
  function play(){
    g.showTitle()
    for(let i=0;i<16;i++)g.warm(i)
    const title=doc.querySelector('#over').children.at(-1)!
    expect(title.innerHTML).toContain('沙塵暴')
    title.querySelector('[data-g]').onclick()
    for(let j=0;j<15&&g.opening;j++)g.advanceStart()
    expect(g.storm).toBeDefined()
    g.frame(.05)
  }
  return {g,doc,play,disk,clean(){
    g.phobos?.dispose()
    g.storm?.dispose()
    expect(G.lamps.length).toBe(lights)
    expect(scene.meshes.length).toBe(count)
    hab.dispose();engine.dispose();ready.mockRestore();vi.unstubAllGlobals()
  }}
}

for(const [w,h] of [[640,300],[915,412],[1200,540]])for(const user of ['示範','亂推','反方向','單指']){
  it(w+'×'+h+' 沙塵暴 '+user+' 舊檔首頁玩、暫停、續行到結算',()=>{
    const {g,play,clean}=setup(w,h)
    play()
    const start=load()!
    expect(start.hero).toEqual(base().hero)
    expect(start.stormRun?.run?.i).toBe(0)
    g.portal(true)
    const pause=structuredClone(g.storm.f)
    for(let i=0;i<150;i++)g.frame(.05)
    expect(g.storm.f).toEqual(pause)
    g.portal(false)
    let resume=false,holding=false,events=0,marks=0,stall=0,last=-1
    let seed=321
    const point=(x:number,y:number)=>({pointerId:1,clientX:x,clientY:y,type:'pointerup',target:{closest:()=>null}})
    for(let i=0;i<14000&&g.storm.timer>=0;i++){
      const v=g.storm,f=v.f,c=v.controls,ui=v.ui,p=c.point
      if(ui.classList.contains('end')){
        expect(g.guide.shown).toBe(0)
        holding=false
      }else{
        if(last!==f.i){last=f.i;stall=0;holding=false}
        stall++
        const job=v.path[f.i],work=ui.querySelector('.work'),hand=ui.querySelector('.move i')
        if(i%10===1&&stall>12){
          const icons=ui.querySelector('.stages').style['data-stage']
          const a=icons.slice(0,-1).split(',')
          expect(new Set(a).size).toBe(3)
          expect(a[Number(icons.at(-1))]).toBe(job.job)
          expect(p.x).toBeGreaterThan(25);expect(p.x).toBeLessThan(w-25)
          expect(p.y).toBeGreaterThan(70)
          if(!p.edge)expect(Math.abs(p.x-c.rawX)).toBeLessThanOrEqual(3.01)
          if(!f.ready&&Math.hypot(f.x-job.x,f.z-job.z)>3)expect(g.guide.shown).toBeGreaterThan(0)
          if(user==='示範' && stall<25){
            expect(p.y+20,'stop '+f.i+' x '+p.x+' hero '+g.screen(g.hero.pos,2).y).toBeLessThan(c.rawY)
            expect(p.y+24).toBeLessThan(g.screen(g.hero.pos,2).y)
          }
          marks++
        }
        if(f.ready){
          expect(work.disabled).toBe(false)
          expect(ui.querySelector('.finger').hidden).toBe(false)
          holding=false;work.onpointerdown();events++
        }else if(user==='單指'){
          if(!c.nav.walking && stall>10){const e=point(p.x,p.y);ui.onpointerdown(e);ui.onpointerup(e)}
        }else{
          if(!holding){ui.onpointerdown(point(105,h-78));holding=true}
          const dx=parseFloat(hand.style['--dx']),dy=parseFloat(hand.style['--dy'])
          seed=(1664525*seed+1013904223)>>>0
          const r=seed/4294967296*6.28
          const k=user==='反方向'&&stall<150?-1:1
          if(user==='亂推'&&stall<160)ui.onpointermove(point(105+54*Math.cos(r),h-78+54*Math.sin(r)))
          else ui.onpointermove(point(105+dx*k*1.5,h-78+dy*k*1.5))
        }
      }
      g.frame(.05)
      if(!resume&&f.i===3&&v.action<0){
        const before=structuredClone(f);g.toTitle();play();resume=true;holding=false
        expect(g.storm.f.i).toBe(before.i);expect(g.storm.f.x).toBeCloseTo(before.x,1)
      }
    }
    const result=load()!
    expect(resume).toBe(true);expect(events).toBe(8);expect(marks).toBeGreaterThan(200)
    expect(g.storm.ending).toBe(true);expect(g.storm.el('result').hidden).toBe(false)
    expect(result.stormRun?.run).toBeUndefined()
    expect(result.hero).toEqual(start.hero);expect(result.storm).toBe(start.storm)
    expect(result.rappel).toEqual(start.rappel)
    if(user==='反方向')expect(result.stormRun?.best).toBe(1)
    if(user==='示範'||user==='單指'){
      expect(g.storm.f.time).toBeGreaterThan(180);expect(g.storm.f.time).toBeLessThan(280)
      expect(result.stormRun?.best).toBe(3)
    }
    clean()
  })
}

it('火衛一救援門檻當下才推對，仍須走完才能記為學會',()=>{
  const f=moonStart(1),pilot=new MoonPilot(),log:MoonLog={},path=moonRoute(f)
  f.i=1;f.mode='walk';pilot.idle=22
  pilot.tick(f,path,log,.05,{x:0,z:1,tap:false,walk:false,touch:1,errors:0},true)
  expect(f.mode).toBe('walk')
  expect(f.walk).toBeCloseTo(.105)
  expect(log.learned?.walk).toBeUndefined()
})

it('火衛一舊檔直接接續、代做不學會、跨日只補最高分差額',()=>{
  const old={...base(),stormRun:{best:2}},s=migrate(structuredClone(old))!
  expect(s).toEqual(old);expect(nextMoon(s)).toBe(true)
  const f=moonStart(1),path=moonRoute(f),n=new MoonPilot(),book:MoonLog=s.phobos={run:f}
  const input={x:0,z:0,tap:false,walk:false,touch:0,errors:0}
  const tick=(steps:number,exit=false)=>{for(let i=0;i<steps;i++)n.tick(f,path,book,.05,input,true,exit)}
  tick(600);expect(f.mode).toBe('jet')
  tick(1,true);tick(800);expect(f.mode).toBe('brake')
  expect(book.learned).toBeUndefined()
  expect(f.u).toBeLessThan(1)
  input.tap=true;tick(1);input.tap=false;tick(48)
  expect(book.learned).toEqual({brake:true})
  expect(f.mode).toBe('walk')
  input.z=-1;tick(155);expect(f.walk).toBeGreaterThan(-1)
  input.z=1;tick(60);input.z=0
  expect(f.mode).toBe('jet')
  book.learned!.jet=true
  tick(202);expect(f.mode).toBe('coast')
  tick(600);expect(f.mode).toBe('brake')
  const daily=moonStart(2,'2026-12-28')
  daily.clean=14;daily.caught=95;daily.time=201
  expect(awardMoon(s,daily)).toBe(3);expect(awardMoon(s,daily)).toBe(0)
  expect(book.routes?.[daily.day]).toBe(2);expect(samples(s)).toBe(1)
  expect(nextMoon(s)).toBe(true)
})

for(const [w,h] of [[640,300],[915,412],[1200,540]])it(w+' 火衛一舊檔首頁玩、暖身、暫停、跨關、結算和再進首頁',()=>{
  const {g,doc,clean}=setup(w,h)
  store({...base(),stormRun:{best:3}})
  const enter=()=>{
    g.showTitle()
    for(let j=0;j<16;j++)g.warm(j)
    const title=doc.querySelector('#over').children.at(-1)!
    expect(title.innerHTML).toContain('火衛一漫步')
    title.querySelector('[data-g]').onclick()
    while(g.advanceStart()){}
    g.frame(.05)
  }
  enter()
  expect(g.phobos.f.mode).toBe('jet')
  g.phobos.el('work').onpointerdown()
  g.portal(true);g.frame(.05);g.portal(false);g.frame(.05)
  expect(g.phobos.f.mode).toBe('jet')
  for(const leg of [1,2]){
    while(g.advanceStart()){}
    g.frame(.05)
    expect(g.phobos.f.leg).toBe(leg)
    const tris=g.w.stage.reduce((n:number,o:Mesh)=>n+(o.layerMask?o.getTotalIndices()/3:0),0)
    expect(tris).toBeLessThan(160000)
    let resumed=false,marks=0
    for(let j=0;j<9000&&g.phobos.timer>=0;j++){
      const v=g.phobos,f=v.f,c=v.controls
      if(moving(f)){
        const b=v.el('work')
        if(tapping(f)){
          expect(b.disabled).toBe(false)
          expect(v.el('finger').hidden).toBe(false)
          b.onpointerdown()
        }else if(f.mode==='walk')c.stick.z=1
        if(j%8===0){
          const p=c.point
          expect(p.x).toBeGreaterThan(23);expect(p.x).toBeLessThan(w-23)
          expect(p.y).toBeGreaterThan(70)
          if(!p.edge)expect(Math.abs(p.x-c.rawX)).toBeLessThan(1)
          if(f.mode==='jet'||f.mode==='take'||f.mode==='brake'&&f.u>.9){
            const mars=g.screen(g.w.scene.getMeshByName('Mars').position)
            expect(mars.x).toBeGreaterThan(0);expect(mars.x).toBeLessThan(w)
            expect(mars.y).toBeGreaterThan(-h*.25)
            expect(mars.y).toBeLessThan(h*.52)
          }
          if(f.mode==='coast'&&f.u<.5){
            const arrows=g.w.stage.filter((o:Mesh)=>o.name==='course'&&o.isVisible)
            expect(arrows.length).toBeGreaterThan(0)
            expect(arrows.every((o:Mesh)=>Number.isFinite(o.position.length()))).toBe(true)
            for(const o of arrows)expect(g.screen(o.position).y).toBeGreaterThan(VP.t+64)
          }
          const hero=g.screen(g.hero.pos,1)
          expect(hero.x).toBeGreaterThan(30);expect(hero.x).toBeLessThan(w-30)
          expect(hero.y,'角色 '+JSON.stringify(f)).toBeLessThan(h-8)
          marks++
        }
      }else expect(v.ui.classList.contains('end')).toBe(true)
      g.frame(.05)
      if(!resumed&&f.i===3&&f.mode==='coast'){
        g.toTitle();enter();resumed=true
        expect(g.phobos.f.mode).toBe('coast')
      }
    }
    expect(resumed).toBe(true);expect(marks).toBeGreaterThan(90)
    expect(g.phobos.el('result').hidden).toBe(false)
    expect(load()?.phobos?.run).toBeUndefined()
    expect(load()?.hero).toEqual(base().hero)
    if(leg===1)g.phobos.el('result').children[0].onclick()
  }
  g.toTitle()
  expect(doc.querySelector('#over').children.at(-1)!.innerHTML).toContain('moonBadge')
  expect(load()?.phobos?.rescue).toBe(3)
  clean()
})

it('每日沙塵暴從首頁選單進入，外層暫停取消尚未消費的一按，保留出發日',()=>{
  const {g,doc,clean}=setup(915,412)
  g.showTitle()
  const title=doc.querySelector('#over').children.at(-1)!
  title.querySelector('#more').onclick()
  const link=title.querySelector('.options').children.at(-1)!
  link.querySelector('stormDay').onclick()
  while(g.advanceStart()){}
  g.frame(.05)
  const day=g.today().key
  expect(g.storm.f.day).toBe(day)
  g.rescue()
  expect(g.storm.f.ready).toBe(true)
  g.storm.el('work').onpointerdown()
  g.portal(true);g.frame(.05);g.portal(false);g.frame(.05)
  expect(g.storm.f.i).toBe(0)
  expect(g.S.stormRun.learned).toBeUndefined()
  g.storm.el('work').onpointerdown();g.frame(.05)
  expect(g.S.stormRun.learned.fold).toBe(true)
  g.portal(true)
  const t=g.storm.timer
  for(let i=0;i<40;i++)g.frame(.05)
  expect(g.storm.timer).toBe(t)
  g.portal(false);g.toTitle()
  expect(load()?.stormRun?.run?.day).toBe(day)
  clean()
})

it('正式跳關的每個位置與大場面皆有限，結算只寫測試格',()=>{
  const {g,disk,clean}=setup(915,412)
  const api=g.debug(),old=disk.get('mars-base.v2')
  expect(old).toBeTruthy()
  for(const leg of [1,2] as const){
    for(const part of leg===1?['start','high','brake','probe','third']:['start','catch','pair','home','sky']){
      api.phobos(leg,part)
      while(g.advanceStart()){}
      g.frame(.05)
      expect(api.key()).toBe('mars-base.test')
      expect(g.phobos.f.leg).toBe(leg)
      expect(g.phobos.warming).toBe(false)
      expect([...g.w.cam.position.asArray(),...g.w.cam.rotation.asArray(),...g.hero.pos.asArray()].every(Number.isFinite),part).toBe(true)
    }
  }
  for(let i=0;i<170;i++)g.frame(.05)
  expect(JSON.parse(disk.get('mars-base.test')!).phobos.rescue).toBe(3)
  expect(disk.get('mars-base.v2')).toBe(old)
  for(const part of ['start','fold','wall','mate','trail','link','gate','wipe','light']){
    api.storm(part)
    g.frame(.05)
    expect(api.key()).toBe('mars-base.test')
    expect([...g.w.cam.position.asArray(),...g.w.cam.rotation.asArray(),g.storm.f.x,g.storm.f.z].every(Number.isFinite),part).toBe(true)
    expect(g.w.stageGround).toBe(true)
    expect(g.storm.f.ready).toBe(['fold','mate','link','gate','wipe'].includes(part))
  }
  for(let i=0;i<155;i++)g.frame(.05)
  expect(JSON.parse(disk.get('mars-base.test')!).stormRun.best).toBe(3)
  expect(disk.get('mars-base.v2')).toBe(old)
  clean()
})

it('每日火衛一從選單出發，背景不消耗噴氣，離開後玩會續接同一日',()=>{
  const {g,doc,clean}=setup(915,412)
  store({...base(),stormRun:{best:3}})
  g.showTitle()
  const title=doc.querySelector('#over').children.at(-1)!
  title.querySelector('#more').onclick()
  title.querySelector('.options').children.at(-1)!.querySelector('moonDay').onclick()
  while(g.advanceStart()){}
  g.frame(.05)
  const v=g.phobos,day=g.today().key
  expect(v.f.day).toBe(day)
  const path=structuredClone(v.path)
  v.el('work').onpointerdown()
  g.portal(true);g.frame(.05);g.portal(false);g.frame(.05)
  expect(v.f.mode).toBe('jet')
  v.el('work').onpointerdown()
  for(let j=0;j<45;j++)g.frame(.05)
  expect(v.f.mode).toBe('coast')
  const arc=v.f.u
  g.toTitle()
  doc.querySelector('#over').children.at(-1)!.querySelector('[data-g]').onclick()
  while(g.advanceStart()){}
  expect(g.phobos.f.day).toBe(day)
  expect(g.phobos.path).toEqual(path)
  expect(g.phobos.f.u).toBe(arc)
  clean()
})
