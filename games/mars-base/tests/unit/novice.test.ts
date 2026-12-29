import { MoonPilot, moonRoute, moonStart, type MoonLog, moving, tapping, legPoints, stageOf, faces } from '../../src/game/phobos'
import {migrate} from '../../src/game/save'
import {readFileSync} from 'node:fs'
import {depart,stormRoute,StormWalk} from '../../src/game/storm'
import {PROJ,nextProj} from '../../src/game/growth'
import {Geo} from '../../src/geo'
import {SITES} from '../../src/base/props'
import {DailyRun,dress} from '../../src/game/daily'
import {dayAt,TRIALS,TYPES} from '../../src/game/days'
import {nextDial,turnDial} from '../../src/game/signal'
import {launch,route as flightPath,pilot} from '../../src/game/flight'
import {StarGaze} from '../../src/game/stargaze'
import {PowerLesson} from '../../src/ui/power'
import {PIT} from '../../src/world/route'
import {ENTRY,OLD} from '../../src/game/trip'
import {Guide} from '../../src/world/guide'
import {it,expect,vi,beforeEach,afterEach} from 'vitest'
import {Vector3 as V} from '@babylonjs/core/Maths/math.vector'
import {Game,scenario,HOME} from '../../src/game/game'
import {STEPS} from '../../src/game/story'
import {Guidance,pin,PinMotion,targetPin} from '../../src/game/navigation'
import {coords,pitches,rig,traverse} from '../../src/game/rappel'
import {Pilot} from '../../src/ui/pilot'
import {VP} from '../../src/ui/view'
import * as panels from '../../src/ui/panels'
import {LandMini} from '../../src/game/landing'
import {DrillMini} from '../../src/game/mini'

const seeds=[28,1729,5801]
const players=['a','b','c','d',...seeds.map(n=>'e'+n)]
function random(seed:number){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
beforeEach(()=>{vi.spyOn(Math,'random').mockImplementation(random(28))})
afterEach(()=>{vi.mocked(Math.random).mockRestore()})
// 故意干擾一次，然後跟著畫面重新找路。暫停與背景時間不算可操作秒數。
function mistakes(user:string){
  const rnd=random(Number(user.slice(1)))
  let last='',wrong=0
  return (key:string,pause:(kind:number)=>void)=>{
    if(!user.startsWith('e'))return -1
    if(key!==last){
      last=key
      const kind=Math.floor(rnd()*5)
      if(kind===1)wrong=32
      if(kind>1)pause(kind)
      return kind
    }
    return wrong-->0?1:-1
  }
}
const stage=vi.hoisted(()=>({icons:'',dir:'',edge:false,small:false}))
vi.mock('../../src/ui/view',()=>({VP:{w:640,h:300,l:0,r:0,t:0,b:0},at:(s:string)=>({style:{},selector:s,getAttribute:()=>null,setAttribute:(k:string,v:string)=>{if(k==='data-stage')stage.icons=v}}),
  cls:(e:any,k:string,v:boolean)=>{if(e.selector==='#mk'&&(k==='edge'||k==='small'))stage[k]=v},sty:(e:any,k:string,v:string)=>{e.style[k]=v;if(e.selector==='#mk'&&k==='--dir')stage.dir=v},txt:(e:any,v:string)=>e.textContent=v}))
const nop=()=>{}, dt=.05
const silent=()=>new Proxy({} as any,{get:(v,k)=>v[k]??nop})
function element():any{
  const nodes=new Map()
  return {getAttribute:nop,setAttribute(k:string,v:string){this.style[k]=v},style:{},classList:{add:nop,remove:nop,toggle:nop,contains:()=>false},
    append(b:any){this.last=b},remove:nop,querySelectorAll(k:string){return [this.querySelector(k)]},setPointerCapture:nop,querySelector(k:string){if(!nodes.has(k))nodes.set(k,element());return nodes.get(k)}}
}
vi.mock('@babylonjs/core/Materials/shaderMaterial',()=>({ShaderMaterial:class{setVector4(){}onDisposeObservable={add(){}}}}))
vi.mock('../../src/world/stars',async original=>({...await original(),Lines:class{clear(){}add(){}arc(){}dispose(){}}}))
vi.mock('../../src/mats',()=>({M:{white:{}}}))
vi.mock('../../src/game/ghost',()=>({Ghost:class{tick(){}split(){}}}))
vi.mock('../../src/world/materials',async original=>({...await original(),mat:()=>({})}))
function mesh(){
  let on=true
  return Object.assign(silent(),{position:new V(),rotation:new V(),scaling:V.One(),setEnabled:(v:boolean)=>on=v,isEnabled:()=>on})
}
vi.spyOn(Geo.prototype,'mesh').mockImplementation(mesh)
vi.spyOn(panels,'find').mockImplementation(()=>nop)
vi.spyOn(panels,'pause').mockImplementation((h,o)=>{
  const sheet=element()
  sheet.resume=()=>{h.veil=null;o.resume()}
  h.veil=sheet
})
const doc=element()
doc.createElement=element
vi.stubGlobal('document',doc)
vi.spyOn(panels,'pick').mockImplementation((h,_t,_o,select)=>{
  const sheet=element();sheet.isConnected=true;h.veil=sheet
  sheet.querySelector('[data-i="0"]').click=()=>{sheet.isConnected=false;h.veil=null;select(0)}
})
// 包含指尖與距離字樣的外框。以兩者較小的面積為分母，避免小物件整個被吞掉。
function checkOverlap(p:any,x:number,y:number,w:number,h:number){
  const r=p.small?10:28*p.size,b=p.small?10:38*p.size
  const dx=Math.max(0,Math.min(p.x+r,x+w)-Math.max(p.x-r,x-w))
  const dy=Math.max(0,Math.min(p.y+b,y+h)-Math.max(p.y-r,y-h))
  if(dx*dy>.30*Math.min(4*w*h,2*r*(r+b)))throw Error('遮住目標或主角 '+JSON.stringify({p,x,y,w,h}))
}
class Log{
  time=0;last=0;first=Infinity;gap=0;fail=0;samples=0
  missing=0;empty=0;jumps=0;badStage=0
  lastPin?:{key:string;x:number;y:number}
  observe(key:string,p:any,icons:string,goal:string,cut=false){
    if(cut){this.lastPin=undefined;this.empty=0;return}
    this.first=Math.min(this.first,this.time+dt)
    const valid=p&&Number.isFinite(p.x+p.y)&&goal
    this.empty=valid?0:this.empty+dt
    this.missing=Math.max(this.missing,this.empty)
    const list=icons.slice(0,-1).split(',')
    if(list.length!==3||new Set(list).size!==3||list[Number(icons.at(-1))]!==goal)this.badStage++
    const prev=this.lastPin
    if(valid&&prev?.key===key&&Math.hypot(prev.x-p.x,prev.y-p.y)>40)this.jumps++
    this.lastPin=valid?{key,x:p.x,y:p.y}:undefined
  }
  tick(progress:boolean){
    this.time+=dt;this.gap=Math.max(this.gap,this.time-this.last)
    if(progress)this.last=this.time
  }
  check(p:any,path:number[][],target:number[],origin:number[]){
    this.samples++
    const r=p?.small?10:28*p?.size
    if(!p||!Number.isFinite(p.x+p.y)||p.x<r||p.x>VP.w-r||p.y-r<71||p.y>VP.h-54||
      (p.y>VP.h-165&&(p.x<205||p.x>VP.w-205))) throw Error('標記越界或蓋住控制區 '+JSON.stringify(p))
    if(path.length<2||Math.hypot(path[0][0]-origin[0],path[0][1]-origin[1])>.01||path.some(v=>!Number.isFinite(v[0]+v[1]))||
      Math.hypot(path.at(-1)![0]-target[0],path.at(-1)![1]-target[1])>.01)throw Error('光路斷開 '+JSON.stringify({origin,target,path}))
  }
  result(level:string,user:string){
    console.log([VP.w,level,user,this.first.toFixed(2),this.gap.toFixed(2),this.fail,this.samples,this.time.toFixed(2),this.missing.toFixed(2),this.jumps,this.badStage].join(' | '))
    expect(this.missing).toBeLessThanOrEqual(2);expect(this.jumps).toBe(0);expect(this.badStage).toBe(0)
    expect(this.first).toBeLessThanOrEqual(6);expect(this.gap).toBeLessThanOrEqual(15)
    expect(this.fail).toBe(0);expect(this.samples).toBeGreaterThan(0)
  }
}
// 保留任務、觸控決策、提示、停車、施工與結算條件。地形為平地，場景模型以座標替代。
function story(level:string,user:string){
  const project=PROJ.find(p=>level==='proj-'+p.id)
  const daily=level in TYPES||TRIALS.some(t=>t.id===level)
  const m=Number(level)||10
  const mistake=mistakes(user),log=new Log(),pos=new V(),car=new V(),I:any={drop:nop,dragX:0,dragY:0,touches:0,mx:0,my:0,act:false}
  let button='',tip:any,gesture='',marker:any,completed=false
  const van={a:{x:-20,z:-26,yaw:0},b:{x:-20,z:-33,yaw:0},tongue:()=>new V(-20,0,-21),hook:nop}
  const cavePoint=(u:number,v=0)=>new V(v,0,u)
  const star={at:new V(),on:false,show(_:string,x:number,z:number){this.at.set(x,0,z);this.on=true},hide(){this.on=false}}
  const cave={on:false,rope:{position:new V(PIT[0]+11.6,0,PIT[1]),setEnabled:nop},toWorld:cavePoint,spot:cavePoint,at:cavePoint,
    uOf:(p:V)=>p.z,inGap:()=>false,ledge:()=>false,setLights:nop}
  const old={pos:new V(OLD[0],0,OLD[1]),face:()=>new V(OLD[0],0,OLD[1]-2)}
  const canyon=JSON.parse(readFileSync('public/data/canyon.json','utf8'))
  const trip={on:m===8||level==='star',make:nop,load:async()=>{},dress:nop,crew:nop,port:nop,town:nop,gather:nop,warm:nop,
    porch:()=>new V(car.x+4,0,car.z+2),guide:star,van,old,slide:silent(),rocket:Object.assign(silent(),{ship:mesh()}),
    go:(a:Function,b:Function)=>{a();b()},enter:(a:number[],b:number[])=>{trip.on=true;pos.set(a[0],0,a[1]);car.set(b[0],0,b[1])},
    haul:(done:Function)=>{g.S.trip.old=3;done()}}
  const sites=SITES.map(d=>({d,pos:new V(d.x,0,d.z)}))
  const guide=Object.assign(Object.create(Guide.prototype),{m:new Float32Array(144),k:0,t:0,rt:0,L:[],nr:new V(),f:new V(),r:new V(),mesh:silent()})
  const g:any=Object.assign(Object.create(Game.prototype),{
    guide,sites,trip,cave,cableM:[],unbatch:nop,power:true,t:0,sky:silent(),gale:silent(),snap:nop,spark:nop,ropeDown:nop,
    fade:(a:Function)=>a(),dive:(q:V)=>{cave.on=true;pos.copyFrom(q)},surface:(q:V)=>{cave.on=false;pos.copyFrom(q)},
    openPower(){const l=new PowerLesson(true);s.sim.on.charge=false;l.changed=true;l.ok=true;if(l.confirm())s.flags.panel=1},
    deliverSurvey(){completed=true},openHab(){
      if(project){if(s.flags.wip)throw Error('未接線就重回艙門');g.openProj();return}
      if(level==='freeSignal'){
        s.flags.signal=1;s.flags.dials=0
        for(let i=0;i<48&&!completed;i++){
          const index=nextDial(s.flags)
          if(index<0)throw Error('沒有可按的星盤')
          const err=mistake('signal'+s.flags.signal+':'+s.flags.dials,kind=>{
            if(kind===4)Object.assign(s.flags,JSON.parse(JSON.stringify(s.flags)))
            else {g.halt(true);g.halt(false)}
          })
          for(let k=0;k<(user==='a'?20:10);k++)log.tick(false)
          completed=turnDial(s.flags,err===0?(index+1)%3:index)
          log.tick(true)
        }
      }else if(level==='free')completed=true
      else throw Error('意外進艙')
    },extras:silent(),
    snapshot:nop,dayDone(){completed=true},trialDone(){completed=true},dropCaster:nop,
    due:[],shown:true,gov:silent(),settle:nop,
    nav:new Guidance(),helpOn:true,mode:'walk',spots:[],views:new Map(),spare:new Map(),context:[],
    wayC:{},blk:[],habs:[],pixels:[],simRes:{net:0},uiT:0,still:0,lead:0,stepT:0,ping:0,shake:0,
    idleLook:2,seatT:0,fum:0,hold:0,stepD:Infinity,near0:Infinity,readyT:0,phase:2,ata:silent(),radar:silent(),
    hero:{pos,vel:new V(),yaw:0,grounded:true,ctl:silent(),teleport:(q:V)=>pos.copyFrom(q),n:{handR:{computeWorldMatrix:nop,absolutePosition:pos}}},
    rover:{air:0,teleport:(p:V)=>car.copyFrom(p),gain:nop,body:{applyImpulse:nop,getLinearVelocity:()=>new V()},root:{absolutePosition:car,position:car,getDirection:V.Right},fwd:V.Forward(),heading:0,speed:0,
      horizontalSpeed:0,flipped:0,battery:4,cap:4,tank:0,up:V.Up(),iceBox:silent(),ease:nop},
    w:{canvas:silent(),dropCaster:nop,stars:{dir:(_id:string,v=new V())=>v.set(0,0,1),fit:()=>[0,.4],raw:()=>V.Forward(),lines:[],trails:nop,set:nop},terrain:{canyon,height:()=>0,surface:()=>0,normal:(_x:number,_z:number,n:V)=>n.set(0,1,0)},dust:Object.assign(silent(),{devils:[]}),rocks:Object.assign(silent(),{clone:mesh,free:()=>true}),rockBody:nop,addCaster:nop,
      atmo:{update:nop,flushEnv:nop,hour:12,storm:0,k:[0,0,0,0]},cam:{position:new V(),getTransformationMatrix:()=>({m:[]})}},
    laser:mesh(),mate:{displayed:new V(-44,0,-22)},pad:{show:nop,posts:[-2,2,6,10].map(x=>({p:new V(-44+x,0,-22)}))},
    crate:{x:HOME.box[0],z:HOME.box[1],on:true,root:{position:new V(HOME.box[0],0,HOME.box[1])}},crate2:{on:false},
    snd:silent(),hud:{input:I,freezeFeedback:nop,flash:nop,root:element(),action:(a:any)=>button=a?.icon??'',hint:(t:any)=>tip=t,gesture:(s:string)=>gesture=s,
      marker:(x:number,y:number,on:boolean,_d:string,key:string,_hot:boolean,size:number)=>marker=on?{x,y,key,size,small:stage.small}:null,show:nop,mode:nop,gauge:nop,speed:nop,tank:nop,base:nop,vitals:nop,helmet:nop,
      warn:nop,trimSay:nop,toast:nop,award:nop,banner:nop,say:nop,praise:nop,pulse:nop,assisting:nop,objective:nop},
    play:(_:unknown,cb:Function)=>cb(),sleep:(_:number,cb:Function)=>cb(),arrive:()=>false,
    checkpoint:nop,addCable:nop,adopt:nop,dressUp:nop,die(){log.fail++},
    screen(q:V,lift=0){if(q===(g.mode==='drive'?car:pos))return {x:VP.w/2,y:VP.h*.85-lift*45,z:1};const a=Math.atan2(q.x-pos.x,q.z-pos.z)-g.yaw;return {x:VP.w/2+Math.sin(a)*VP.w*.52*Math.sign(Math.cos(a)),y:VP.h*.60-lift*18,z:Math.cos(a)}},
    model(kind:string){const v=view({kind,x:0,z:0});return {v,ring:{setEnabled:nop,position:new V(),dispose:nop}}},
    startMini(mini:any){
      g.mini=mini;g.mode='mini'
      if(mini instanceof DrillMini){g.drill={set:nop,core:{setEnabled:nop,position:new V()}};g.camFix={l:pos};(mini as any).g=g}
      else if(mini instanceof LandMini){
        const l:any=mini;l.ship={dispose:nop,meshes:[],thr:0,set:nop,update:nop};l.g=g;l.ring={dispose:nop,position:new V(),scaling:V.One(),setEnabled:nop};l.begin()
      }else if(mini instanceof StarGaze){
        Object.assign(mini,{g,sky:g.w.stars,L:silent(),F:silent(),A:silent(),hand:element(),at:()=>({x:250,y:160}),ring:nop})
      }else mini.start(g)
    }
  })
  function view(mod:any):any{
    const world=(x:number,y:number,z:number)=>new V(mod.x+x,y,mod.z+z)
    return {m:mod,spin:mesh(),root:{setEnabled:nop,position:world(0,0,0)},world,port:()=>world(0,0,-1),lamps:[],valve:{rotation:{}},needle:{rotation:{}},
      place:nop,preview:nop,settle:view}
  }
  const start=STEPS.findIndex(s=>s.m===m)
  g.S=scenario(g,start);const s=g.S
  if(project){
    s.sp=project.sp;s.proj=PROJ.slice(0,PROJ.indexOf(project)).map(q=>q.id)
    vi.spyOn(panels,'projects').mockImplementationOnce((_h,o)=>{
      const next=nextProj(o.done)!
      expect(next).toBe(project)
      o.buy(next)
    })
  }
  if(level==='survey')s.flags.survey=1
  if(level==='freeSignal')s.flags.surveyDone=1
  if(level==='freeHarvest')s.sim.grow=1
  if(level==='freeCable')s.sim.mods.at(-1).linked=false
  if(daily){
    const trial=TRIALS.find(t=>t.id===level),type=trial?'rally':level
    let day=dayAt(21100)
    for(let n=21101;day.type!==type&&n<21500;n++)day=dayAt(n)
    expect(day.type).toBe(type)
    if(trial)Object.assign(day,{seed:trial.seed,wx:trial.wx})
    g.main=structuredClone(s);dress(s,day);g.run=new DailyRun(day,trial)
  }
  for(const mod of s.sim.mods)g.views.set(mod.id,view(mod))
  car.set(s.rover.p[0],0,s.rover.p[1]);pos.set(s.hero[0],0,s.hero[1]);g.yaw=s.hero[2]
  g.fixedSpots()
  if(m===1){
    panels.title(g.hud,false,()=>g.start(false))
    const home=doc.querySelector('#over')
    // The title's event is bound on its own child.
    home.last.querySelector('[data-g]').onclick()
    while(g.advanceStart()){}
    expect(g.step.id).toBe('look')
  }else if(daily)g.run.enter(g)
  else g.begin(true)
  let waiting=0,stillTravel=0
  const queue:any[]=[]
  for(let i=0;i<12000&&!completed;i++){
    g.clock(dt)
    if(g.paused){
      if((waiting+=dt)>=(user==='a'?2:1))g.hud.veil.querySelector('[data-i="0"]').click()
      log.tick(!g.paused);continue
    }
    g.stepT+=dt
    const objective=()=>[g.step.id,g.mode,g.mini?.ph,g.mini?.done?.size,g.run?.got,g.run?.devs.map((v:any)=>v.k>=1).join(),g.run?.todo.map((v:any)=>v.done()).join(),g.run?.scores.length,g.run?.extra,s.flags.survey,s.flags.sample,s.flags.parked,s.flags.wg,s.flags.wp,s.flags.wb,s.flags.posts,s.cave.finds.length,!!g.build,!!g.cable].join()
    const logStep=objective()
    const goal=g.goal(),old=pos.clone(),id=g.step.id,drive=g.mode==='drive'
    if(!goal)throw Error('無目標 '+id)
    const dx=goal.x-pos.x,dz=goal.z-pos.z,d=Math.hypot(dx,dz),a=Math.atan2(dx,dz)-g.yaw
    const lastMarker=marker
    g.ui(dt,goal)
    log.observe([logStep,pos.x,pos.z,goal.x,goal.z,g.yaw].join(),marker,stage.icons,marker?.key,g.mini?.presenting)
    if(id==='free'&&!g.build&&!g.cable){
      if(g.loose())expect(marker.key).toBe('plug')
      else if(level==='freeHarvest')expect(marker.key).toBe('leaf')
      else if(Math.hypot(goal.x,goal.z+6.7)<1)expect(marker.key).toBe('home')
    }
    if(user==='idle' && i>0 && i<=20){
      expect(marker.key).toBe(lastMarker.key)
      stillTravel+=Math.hypot(marker.x-lastMarker.x,marker.y-lastMarker.y)
      if(i===20)expect(stillTravel).toBeLessThanOrEqual(4)
    }
    if(i%10===0){
      const path=g.way(goal),v=g.screen(goal),tipY=g.screen(goal,g.mode==='mini'?(id==='valve'?.18:id==='drill'?1.25:0):marker.key==='wheel'?2.25:marker.key==='box'||g.build?1.1:1.65).y
      log.check(marker,path,[goal.x,goal.z],drive?[car.x,car.z]:[pos.x,pos.z])
      if(!g.mini){
        guide.update(.5,true,path,g.w.terrain,drive,drive?5:2,g.nav.show)
        if(d>(drive?9:4)&&(!guide.shown||guide.m.some((x:number)=>!Number.isFinite(x))))throw Error('箭頭未繪製')
      }
      const icons=stage.icons.slice(0,-1).split(',')
      if(icons.length!==3||new Set(icons).size!==3||icons[Number(stage.icons.at(-1))]!==marker.key)throw Error('步驟與標記不同步 '+stage.icons+' '+marker.key)
      checkOverlap(marker,VP.w/2,VP.h*.85-45,25,45)
      if(v.z>0)checkOverlap(marker,v.x,(v.y+tipY)/2,30,Math.max(10,(v.y-tipY)/2))
      if(!Number.isFinite(marker.size))throw Error('缺少標記尺寸')
      for(let j=1;j<path.length;j++){
        const [x,z]=path[j-1],[X,Z]=path[j]
        if(!g.gone&&(z-25.5)*(Z-25.5)<0 && Math.abs(x+(X-x)*(25.5-z)/(Z-z)-6)<46)
          throw Error('路線穿過裂縫 '+JSON.stringify(path))
      }
    }
    Object.assign(I,{mx:0,my:0,act:false})
    queue.push(gesture==='hold'||g.mini instanceof StarGaze&&button?['hold']:tip)
    const t=queue.length>20?queue.shift():null
    if(user==='a'||user.startsWith('e')||user==='d'&&i>=220){
      if(t?.[0]==='move'){I.mx=t[2]/50;I.my=-t[3]/50}
      if(t?.[0]==='hold'&&button&&i%10===1)I.act=true
    }else if(user==='b'){
      // 朝投影後的標記推，畫面外則跟隨箭頭。
      const projected=g.screen(goal)
      const dir=stage.edge?parseFloat(stage.dir):Math.atan2(projected.y-VP.h*.72,projected.x-VP.w/2)
      I.mx=Math.cos(dir);I.my=-Math.sin(dir);I.act=!!button
    }else if(user==='c'&&i%10===1)g.tapGoal(marker.x,marker.y)
    else if(user==='d'&&i<160){I.mx=-Math.sin(a);I.my=-Math.cos(a)}
    const mistakeNow=mistake(logStep,kind=>{
      const before=JSON.stringify(s)
      if(kind===2){g.pause();g.hud.veil.resume()}
      if(kind===3){
        g.bg(true)
        for(let t=0;t<200;t++)g.frame(dt)
        g.bg(false)
        g.hud.veil.resume()
      }
      if(kind===4){
        // 經正式存檔轉換再接回場景，重建導航，不調用會寫正式存檔的 API。
        const saved=migrate(JSON.parse(before))
        if(!saved)throw Error('存檔不能讀')
        for(const mod of saved.sim.mods){
          const v=g.views.get(mod.id)
          if(v)v.m=mod
        }
        Object.assign(s,saved)
        g.nav.reset()
        if(!g.mini&&!g.run&&!g.build&&!g.cable&&g.mode==='walk'&&id!=='look')g.begin(true)
      }
      expect(JSON.parse(JSON.stringify(s))).toEqual(JSON.parse(before))
    })
    if(mistakeNow===0)I.act=true
    if(mistakeNow===1){I.mx=-Math.sin(a);I.my=-Math.cos(a);I.act=false}
    I.steer=!!(I.mx||I.my)
    if(user==='idle' && i===1400){
      expect(s.crate).toBe(false);expect(g.step.id).toBe('look');expect(V.Distance(pos,new V(HOME.first[0],0,HOME.first[1]))).toBe(0)
      expect(s.flags.k_walk).toBeUndefined();expect(s.flags.k_tap_box).toBeUndefined()
      expect(s.sim.mods.some((m:any)=>m.kind==='solar')).toBe(false)
      return
    }
    if(user==='d'&&i===220)I.touches++
    if(I.act||I.steer)I.rescued=false
    I.touching=I.steer
    g.navigate(dt)
    if(!g.mini&&!g.holdId){
      if(drive){
        g.driveInput(I)
        const r=g.rover
        r.heading+=r.steer*dt*2.4;r.speed=r.horizontalSpeed=r.throttle*13
        r.fwd.set(Math.sin(r.heading),0,Math.cos(r.heading))
        car.addInPlace(r.fwd.scale(r.speed*dt));pos.copyFrom(car)
      }else{
        const c=Math.cos(g.yaw),b=Math.sin(g.yaw)
        pos.addInPlaceFromFloats((I.mx*c+I.my*b)*dt*4.6,0,(I.my*c-I.mx*b)*dt*4.6)
      }
    }
    if(g.build)g.ghost(dt)
    if(g.cable){g.cable.t=-1;g.cableTick(dt)}
    const mini=g.mini
    const altitude=mini?.pos?.y, phaseTime=mini?.T, scanning=g.run?.devs.reduce((a:number,v:any)=>a+v.k,0)
    g.interact(dt,false,I.act)
    if(mini===g.mini)mini?.update(g,dt,false)
    if(id==='refill'&&d<4)s.sim.suitO2=Math.min(1,s.sim.suitO2+dt*.3)
    if(g.mate.follow)g.mate.displayed.copyFrom(pos)
    if(mini?.res?.ok===false)log.fail++
    const step=g.step
    step.tick?.(g,dt)
    if(project&&s.proj.includes(project.id)){expect(s.sp).toBe(0);completed=true}
    if(level==='freeCable'&&!g.loose()||level==='freeHarvest'&&s.sim.grow<.98)completed=true
    if(step.done(g)){
      if(STEPS[s.step+1]?.m!==m)completed=true
      else g.goto(s.step+1)
    }
    g.coach(dt,g.goal())
    const approach=V.Distance(old,goal)-V.Distance(pos,goal)
    log.tick((mini?.presenting&&(altitude!==mini.pos?.y||phaseTime!==mini.T))||scanning!==g.run?.devs.reduce((a:number,v:any)=>a+v.k,0)||completed||g.step!==step||logStep!==objective()||approach>.02||g.hold>0&&g.wasOn)
    if(user!=='idle'&&log.time-log.last>(15))throw Error(JSON.stringify({m,user,id,d,button,tip,pos:pos.asArray(),nav:g.nav,mode:g.mode,goal:goal.asArray()}))
  }
  expect(user).not.toBe('idle')
  expect(completed,JSON.stringify({step:g.step.id,pos:pos.asArray(),nav:g.nav})).toBe(true)
  log.result(level,user)
}
function rope(leg:1|2,user:string,day=''){
  const f=rig(leg,day),path=pitches(f),root=element(),log=new Log(),mistake=mistakes(user)
  const c=new Pilot({helpOn:true,leftHand:false,hud:{},snd:silent()} as any,root)
  const history:any[]=[]
  for(let i=0;i<12000&&f.i<path.length;i++){
    const p=path[f.i],q=coords(f,p),dx=p.x-q.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1
    const x=VP.w/2+dx*22,y=VP.h/2-dy*22
    c.paint(x,y,VP.w/2,VP.h/2,dx,dy,f.i,path.length,['rope',leg===1?'sci':'beacon','flag'],f.docked)
    assertStage(root,f.docked?(leg===1?'sci':'beacon'):'rope')
    const mark=(c as any).point
    log.observe([f.i,f.docked,q.x,q.y].join(),mark,root.querySelector('.stages').style['data-stage'],root.querySelector('.destination i').style['data-icon'])
    if(i%10===0){
      log.check((c as any).point,[[q.x,q.y],[p.x,p.y]],[p.x,p.y],[q.x,q.y])
      if(!mark.edge)expect(Math.abs(mark.x-x)).toBeLessThanOrEqual(3)
      const length=parseFloat(root.querySelector('.beam').style.width)
      expect(length).toBeCloseTo(Math.hypot((mark.edge?mark.x:x)-VP.w/2,(mark.edge?mark.y:y)-VP.h/2))
      checkOverlap(mark,VP.w/2,VP.h/2,26,42)
      checkOverlap(mark,x,y+18,24,18)
    }
    const h=root.querySelector('.move i')
    history.push([h.hidden?0:parseFloat(h.style['--dx'])/36,h.hidden?0:-parseFloat(h.style['--dy'])/36,f.docked])
    const sample=history.length>20?history.shift():[0,0,false]
    if(user==='a'||user.startsWith('e')){
      c.stick.x=sample[0];c.stick.z=sample[1]
      if(sample[2])root.querySelector('.work').onpointerdown()
    }else if(user==='c'&&i%10===1){
      const e={clientX:mark.x,clientY:mark.y,pointerId:1,type:'pointerup',target:{closest:()=>null}}
      root.onpointerdown(e);root.onpointerup(e)
    }else if(user==='b'||user==='d'){
      const k=user==='b'?1:i<160?-1:i<220?0:1
      const dir=mark.edge?mark.angle:Math.atan2(y-VP.h/2,x-VP.w/2)
      c.stick.x=user==='b'?Math.cos(dir):k*dx/d;c.stick.z=user==='b'?-Math.sin(dir):k*dy/d
      if(f.docked&&(user==='b'||i>=220))root.querySelector('.work').onpointerdown()
    }

    const error=mistake(f.i+'-'+f.docked,kind=>interrupt(c,f,kind))
    if(error===0)root.querySelector('.work').onpointerdown()
    if(error===1){c.stick.x=-dx/d;c.stick.z=-dy/d}
    const u=c.input(dx,dy,f.docked,dt,f)
    if(!u){log.tick(false);continue}
    const event=traverse(f,path,u.x,-u.y,c.working,dt,true)
    if(event)c.finish()
    const at=coords(f,p)
    log.tick(!!event||Math.hypot(at.x-p.x,at.y-p.y)<d-.02&&!f.docked)
  }
  expect(f.i).toBe(path.length)
  if(user==='d')expect(f.time).toBeGreaterThan(8)
  log.result((day?'dailyRope':'rope')+leg,user)
}
function assertStage(root:any,icon:string){
  const key=root.querySelector('.stages').style['data-stage']
  const a=key.slice(0,-1).split(',')
  if(a.length!==3||a[Number(key.at(-1))]!==icon||root.querySelector('.destination i').style['data-icon']!==icon)
    throw Error('目標與步驟不同 '+key+' '+icon)
}
function interrupt(c:Pilot,f:any,kind:number){
  const g=(c as any).g,before=JSON.stringify(f)
  c.drop()
  if(kind===4)Object.assign(f,JSON.parse(before))
  else{
    const k=kind===2?'paused':'shell'
    g[k]=true
    for(let i=0;i<(kind===2?10:200);i++)if(!c.blocked)throw Error('暫停中仍可操作')
    g[k]=false
  }
  expect(JSON.stringify(f)).toBe(before)
}
function moon(level:string,user:string){
  const day=level.startsWith('daily')?'2026-12-29':''
  const f=moonStart(level.endsWith('1')?1:2,day),path=moonRoute(f),pilot=new MoonPilot(),log=new Log(),mistake=mistakes(user)
  const root=element(),book:MoonLog={},g:any={phobos:{f},helpOn:true,leftHand:false,hud:{},snd:silent()}
  const c=new Pilot(g,root),history:any[]=[]
  let paused=0
  for(let i=0;i<16000&&f.mode!=='end';i++){
    const {goal,x,z}=legPoints(f,path),phase=stageOf(f),dock=tapping(f),visible=moving(f)
    const key=f.i+'-'+f.mode,a=[x+(goal.x-x)*f.u,z+(goal.z-z)*f.u],b=[goal.x,goal.z]
    const d=Math.hypot(b[0]-a[0],b[1]-a[1])
    const face=faces(f.leg)
    if(visible){
      c.paint(VP.w*.54,VP.h*.55,VP.w*.34,VP.h*.71,0,d,f.i,path.length,face,dock,false,
        {phase,show:f.mode==='walk',aid:pilot.returning,dt})
      const mark=(c as any).point
      log.observe(key,mark,root.querySelector('.stages').style['data-stage'],root.querySelector('.destination i').style['data-icon'])
      assertStage(root,f.leg===1?['beacon','dish','sat'][Math.floor(f.i/3)]:f.i<4?'jet':f.i<7?'two':'home')
      if(i%10===0)log.check(mark,[a,b],b,a)
    }else log.observe(key,null,'','',true)
    const hand=root.querySelector('.move i')
    history.push([visible&&!hand.hidden?-parseFloat(hand.style['--dy'])/36:0,dock])
    const delayed=history.length>20?history.shift():[0,false]
    const err=mistake(key,kind=>{interrupt(c,f,kind);paused++})
    const tap=()=>root.querySelector('.work').onpointerdown()
    if(visible){
      if(err===0){tap();c.nav.errors++}
      else if(err===1||user==='d'&&i<160)c.stick.z=-1
      else if(user==='d'&&i<220)c.drop()
      else if(user==='c'){
        if(i%10===1){
          const p=(c as any).point,e={clientX:p.x,clientY:p.y,pointerId:1,type:'pointerup',target:{closest:()=>null}}
          root.onpointerdown(e);root.onpointerup(e)
        }
      }else if(user==='b'){c.stick.z=1;if(dock)tap()}
      else {c.stick.z=delayed[0];if(delayed[1])tap()}
    }
    const last=f.walk
    const event=pilot.tick(f,path,book,dt,{...c.stick,walk:c.nav.walking,tap:c.working,touch:c.touches,errors:c.nav.errors},true)
    if(event){c.drop();c.nav.reset();c.working=false}
    log.tick(!!event||!visible||f.walk>last||f.mode==='coast')
  }
  expect(f.mode).toBe('end')
  if(user.startsWith('e'))expect(paused).toBeGreaterThan(0)
  if(user==='a'){
    expect(f.time).toBeGreaterThanOrEqual(f.leg===1?120:180)
    expect(f.time).toBeLessThanOrEqual(f.leg===1?180:300)
    expect(f.assisted).toBe(false)
  }
  log.result(level,user)
}
for(const [w,h] of [[640,300],[915,412],[1200,540]])for(const user of players){
  for(const level of ['moon1','moon2','dailyMoon1','dailyMoon2'])
    it(w+' '+user+' 關 '+level,()=>{Object.assign(VP,{w,h});moon(level,user)})
}

function air(level:string,user:string){
  const day=level.startsWith('daily')?'2026-12-29':'',storm=level.endsWith('storm')
  const leg=level.endsWith('1')?1:2
  const f=launch(leg,day),path=flightPath(f),s=depart(day),jobs=stormRoute(day),walk=new StormWalk(),book={}
  const root=element(),log=new Log(),mistake=mistakes(user)
  const c=new Pilot({flight:!storm,helpOn:true,leftHand:false,hud:{},snd:silent(),S:{flags:{}}} as any,root)
  const history:any[]=[]
  for(let i=0;i<16000;i++){
    const body=storm?s:f,j=body.i,p=storm?jobs[j]:path[j]
    if(!p)break
    const dock=storm&&s.ready,dx=p.x-body.x,dz=p.z-body.z,d=Math.hypot(dx,dz)||.001
    const phase=j<3?0:j<=5?1:2
    const icons=storm?['fold',j<5&&phase===1?'lamp':'two',phase===2?jobs[j].job:'home']:['jet','beacon',leg===1?'down':'ice']
    c.paint(VP.w/2+dx*10,VP.h*.71-dz*10,VP.w/2,VP.h*.71,dx,dz,j,storm?jobs.length:path.length,icons,dock,false,
      storm?{phase,show:true,aid:false,dt}:undefined)
    const mark=(c as any).point
    log.observe([j,dock,body.x,body.z].join(),mark,root.querySelector('.stages').style['data-stage'],root.querySelector('.destination i').style['data-icon'])
    assertStage(root,storm?jobs[j].job:j===path.length-1?icons[2]:'beacon')
    if(i%10===0)log.check(mark,[[body.x,body.z],[p.x,p.z]],[p.x,p.z],[body.x,body.z])
    const h=root.querySelector('.move i')
    history.push([h.hidden?0:parseFloat(h.style['--dx'])/36,h.hidden?0:-parseFloat(h.style['--dy'])/36,dock])
    const a=history.length>20?history.shift():[0,0,false]
    const error=mistake(j+'-'+dock,kind=>interrupt(c,body,kind))
    if(error===0)root.querySelector('.work').onpointerdown()
    if(error===1||user==='d'&&i<160){c.stick.x=-dx/d;c.stick.z=-dz/d}
    else if(user==='d'&&i<220)c.drop()
    else if(user==='c'){
      if(i%10===1){
        const e={clientX:mark.x,clientY:mark.y,pointerId:1,type:'pointerup',target:{closest:()=>null}}
        root.onpointerdown(e);root.onpointerup(e)
      }
    }else if(user==='b'){
      const dir=mark.edge?mark.angle:Math.atan2(-dz,dx)
      c.stick.x=Math.cos(dir);c.stick.z=-Math.sin(dir)
      if(dock)root.querySelector('.work').onpointerdown()
    }else{
      c.stick.x=a[0];c.stick.z=a[1]
      if(a[2])root.querySelector('.work').onpointerdown()
    }
    if(storm){
      const event=walk.move(s,jobs,book,0,dt,{x:c.stick.x,z:c.stick.z,tap:c.working,walk:c.nav.walking,touch:c.touches},true)
      if(event){c.working=false;c.nav.reset()}
    }else{
      const u=c.input(dx,dz,false,dt,f)
      if(u)pilot(f,path,u.x,u.y,dt,true)
      if(j!==f.i)c.finish()
    }
    log.tick(j!==body.i||dock!==!!(storm&&s.ready)||Math.hypot(p.x-body.x,p.z-body.z)<d-.02)
    if(log.gap>15)throw Error(JSON.stringify({level,user,j,body,d}))
  }
  expect(storm?s.i:f.i).toBe(storm?jobs.length:path.length)
  log.result(level,user)
}
for(const user of players){
  for(const level of ['flight1','flight2','dailyFlight2','storm','dailystorm'])
    it('915 '+user+' 關 '+level,()=>{Object.assign(VP,{w:915,h:412});air(level,user)})
  for(const leg of [1,2] as const)it('915 '+user+' 關 dailyRope'+leg,()=>{Object.assign(VP,{w:915,h:412});rope(leg,user,'2026-12-29')})
}
for(const [w,h] of [[640,300],[915,412],[1200,540]])for(const user of (w===915?players:[...'abcd'])){
  for(const level of w===915?['1','2','3','4','5','6','7','8','11','survey','free','freeCable','freeSignal','freeHarvest',...PROJ.map(p=>'proj-'+p.id),...Object.keys(TYPES),...TRIALS.map(t=>t.id)]:['1','2','3','5'])
    it(w+' '+user+' 關 '+level,()=>{Object.assign(VP,{w,h});story(level,user)})
  for(const leg of [1,2] as const)it(w+' '+user+' 關 rope'+leg,()=>{Object.assign(VP,{w,h});rope(leg,user)})
}

it('幫忙可關閉，走偏後新觸控立即收回控制權',()=>{
  const n=new Guidance()
  for(let i=0;i<240;i++)expect(n.update(dt,2,-1,1,false)).toBe(false)
  expect(n.returning).toBe(false)
  n.reset()
  for(let i=0;i<125;i++)n.update(dt,5,-1,1,true,false,true)
  expect(n.returning).toBe(true)
  n.update(dt,5,.1,2,true)
  expect(n.returning).toBe(false)
  expect(n.show).toBe(false)
})
// 依橫向 CSS 的安全邊界、搖桿和圖釘尺寸檢查靜止時的控制區。
it.each([[640,300],[915,412],[1200,540]])('%i×%i 首頁、暫停、雙手配置及結算安全區',(w,h)=>{
  type Rect=[number,number,number,number]
  const clear=(rects:Rect[])=>{
    rects.forEach(([x,y,a,b],i)=>{
      expect(x>=20&&y>=20&&x+a<=w-20&&y+b<=h-20).toBe(true)
      for(const [l,t,r,u] of rects.slice(i+1))
        expect(x+a<=l||l+r<=x||y+b<=t||t+u<=y,JSON.stringify(rects)).toBe(true)
    })
  }
  const pause:Rect=[w-76,20,56,56]
  clear([[w*.07,h*.91-96,144,96],pause,[w-142,20,56,56]])
  const menu:Rect[]=Array.from({length:10},(_,i)=>[36+61*(i%6),20+61*Math.floor(i/6),56,56])
  clear([...menu,[w-166,20,146,h-40],[36,h-138,330,118]])
  clear([[w/2-190,h-98,380,78]])
  for(const swapped of [false,true]){
    const joy:Rect=[(swapped?w-112:112)-62,h-(h<350?84:104)-62,124,124]
    const action:Rect=[swapped?36:w-126,h-126,100,100]
    for(const x of [-20,100,w/2,w-100,w+55])for(const y of [-10,h/2,h+200]){
      const p=pin({w,h,t:0,l:0,b:0,r:0},x,y)
      clear([pause,joy,action,[p.x-30,p.y-30,60,80],[w/2-80,20,160,36]])
    }
  }
})

it('首次進場七十秒不碰不走路也不拿箱子',()=>story('1','idle'))
it('三秒提示、六秒帶路，同動作學會後二十秒才代做，手指按著不接管',()=>{
  const n=new Guidance()
  n.update(0,5,0,0,true)
  for(let i=1;i<=19;i++){
    expect(n.update(1,5,0,0,true,false,true)).toBe(false)
    expect(n.show).toBe(i>=3);expect(n.returning).toBe(i>=6)
  }
  expect(n.update(1,5,0,0,true,false,true)).toBe(true)
  for(let i=0;i<30;i++)expect(n.update(1,5,-1,1,true,true)).toBe(false)
  expect(n.returning).toBe(false)
})

// 讀取實際樣式，防止改了尺寸或換手偏移，測試卻仍拿舊常數驗算。
const css=['style','rappel'].map(name=>readFileSync(new URL('../../src/ui/'+name+'.css',import.meta.url),'utf8')).join('\n')
function pixels(selector:string,prop:string){
  const rule=css.split(selector+'{').at(-1)!.split('}')[0]
  const value=rule.split(prop+':')[1]?.split(';')[0]
  const px=value?.match(/([0-9.]+)px/)
  if(!px)throw Error(selector+' '+prop)
  return Number(px[1])
}
it.each([[640,300],[915,412],[1200,540]])('%i×%i 大鈕四邊含換手、瀏海與彈出動畫都在螢幕內',(w,h)=>{
  expect(css).toContain('#ui #btns #ba,#ui #btns #bj{')
  for(const [selector,box,left] of [
    ['#ui #btns #bj','#ui #btns','#ui.leftHand #btns'],
    ['#ui #rappel .work','#ui #rappel .work','#ui #rappel.swap .work']
  ])for(const swap of [false,true])for(const inset of [0,24]){
    const width=pixels(selector,'width'),height=pixels(selector,'height')
    const x=swap?inset+pixels(left,'left'):w-inset-pixels(box,'right')-width
    const y=h-inset-pixels(box,'bottom')-height
    expect(Math.min(x-width*.06,y-height*.06,w-x-width*1.06,h-y-height*1.06)).toBeGreaterThanOrEqual(inset)
  }
})

it.each([[640,300],[915,412],[1200,540]])('%i×%i 同一目標靜止時每秒累計位移不超過 4 px',(w,h)=>{
  Object.assign(VP,{w,h})
  const c=new Pilot({hud:{},snd:silent()} as any,element())
  // 主角不動，模擬鏡頭微晃，涵蓋避讓邊界、接近 80px、步驟列及畫面外。
  for(const [id,x,y] of [[0,w/2+82,h*.65],[1,w/2+80,h*.6],[2,w/2,105],[3,-50,h*.6]]){
    let last:any,travel=0
    for(let i=0;i<=60;i++){
      c.input(1,2,false,dt,{assisted:false})
      c.paint(x+1.3*Math.sin(i),y+1.3*Math.cos(i*.8),w/2,h*.6,1,2,id,5,['rope','sci','flag'])
      const p=(c as any).point
      if(last)travel+=Math.hypot(p.x-last.x,p.y-last.y)
      if(i%20===0){expect(travel).toBeLessThanOrEqual(4);travel=0}
      last=p
    }
  }
})
it('沿正上方平滑避開主角，0.3 秒內到位，步驟列下方不足時只留箭頭',()=>{
  const v={w:640,h:300,l:0,r:0,t:0,b:0},motion=new PinMotion()
  const at=(hx:number)=>targetPin(v,320,253,hx,224)
  const first=motion.update(at(210),1,0),goal=at(320)
  const next=motion.update(at(320),1,.05)
  expect(next.y).toBeLessThan(first.y)
  expect(next.y).toBeGreaterThan(goal.y)
  for(let i=0;i<5;i++){
    const p=motion.update(at(320),1,.05)
    expect(p.x).toBe(320);expect(p.angle).toBe(Math.PI/2)
    expect(p.y-28*p.size).toBeGreaterThanOrEqual(59+12)
    if(i===4)expect(p.y).toBeCloseTo(goal.y)
  }
  const arrow=targetPin(v,320,128,320,150)
  expect(arrow.small).toBe(true);expect(arrow.x).toBe(320)
  expect(arrow.y-10).toBeGreaterThanOrEqual(59+12)
  expect(arrow.y+10).toBeLessThan(128)
})

it('靠近 80 像素才縮小，距離數字留在目標上方',()=>{
  const v={w:915,h:412,l:0,r:0,t:0,b:0}
  const close=targetPin(v,430,265,430,344),far=targetPin(v,430,265,430,345)
  expect(close.near).toBe(true);expect(far.near).toBe(false)
  expect(close.size).toBeLessThan(far.size)
  expect(close.y+38*close.size).toBeLessThan(265)
})
it('已學過飛行，在信標旁等待不扣星，直到真正帶路才算協助',()=>{
  const c=new Pilot({flight:{},helpOn:true,hud:{},snd:silent(),S:{flags:{k_fly:1}}} as any,element())
  const f={assisted:false}
  for(let i=0;i<160;i++)c.input(3,0,false,.05,f)
  expect(c.nav.returning).toBe(true)
  expect(f.assisted).toBe(false)
  for(let i=0;i<260;i++)c.input(3,0,false,.05,f)
  expect(f.assisted).toBe(true)
})

it('繩降完全未操作不會自己出發或採樣',()=>{
  const f=rig(1),path=pitches(f),S={flags:{}},root=element()
  const c=new Pilot({helpOn:true,hud:{},snd:silent(),S} as any,root)
  for(let i=0;i<1200;i++){
    const p=path[f.i],q=coords(f,p),u=c.input(p.x-q.x,q.y-p.y,f.docked,dt,f)
    if(u&&traverse(f,path,u.x,-u.y,c.working,dt,true))c.finish()
  }
  expect(f.docked).toBe(false);expect(f.i).toBe(0);expect(f.assisted).toBe(false)
  expect(S.flags).toEqual({})
})
