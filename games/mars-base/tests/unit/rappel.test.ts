import {VP} from '../../src/ui/view'
import { it,expect,vi } from 'vitest'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Game } from '../../src/game/game'
import { STEPS } from '../../src/game/story'
vi.mock('../../src/game/home',()=>({homeView:()=>null}))
import { extra, load, migrate, store } from '../../src/game/save'
import { samples } from '../../src/game/days'
import { launch,awardFlight } from '../../src/game/flight'
import { dailyCliff, awardRope, coords, descend, gradeRope, hint, pitches, rescueRope, rig, tolerance } from '../../src/game/rappel'
import { scarp, basin } from '../../src/game/cliff'
import { newSim } from '../../src/base/sim'

vi.mock('../../src/ui/view',()=>({VP:{l:0,r:0,t:0,b:0,w:522,h:320},at:vi.fn(),cls:vi.fn(),sty:vi.fn(),txt:vi.fn()}))
vi.mock('../../src/game/cliff',async original=>({...await original<typeof import('../../src/game/cliff')>(),
  cliff:()=>({draw:vi.fn(),impact:vi.fn(),dispose:vi.fn()})}))
const nop=()=>{}
const idle={feed:false,reel:false,steer:0,work:false,release:false}
const old=()=>migrate({...extra(),v:2,step:STEPS.length-1,flags:{surveyDone:1,signalDone:1},
  flight:{pad:2,lake:3},sim:newSim(),hour:16,sol:1,time:0,hero:[0,0,0],cables:[],sci:[],sp:7,rover:{p:[0,0,0],bat:3,ice:0},storm:0,score:{min:99,off:[]},seen:0})!

it('沒有操作、放到繩尾、未正常放開、沒有蹬牆、安裝提前鬆手都不進站',()=>{
  const f=rig(1),path=pitches(f)
  for(let k=0;k<1800;k++)descend(f,path,idle,.05)
  expect(f.i).toBe(0);expect(f.length).toBe(1.7)
  for(let k=0;k<400;k++)descend(f,path,{...idle,feed:true},.05)
  expect(f.length).toBe(path[0].limit)
  descend(f,path,{...idle,release:true},.03)
  expect(f.brake).toBe(false)
  while(f.length>path[0].length)descend(f,path,{...idle,reel:true},.03)
  for(let k=0;k<50;k++)descend(f,path,{...idle,steer:1},.04)
  expect(f.brake).toBe(false);expect(f.angle).toBe(0)
  descend(f,path,{...idle,release:true},.04)
  for(let k=0;k<90;k++)descend(f,path,{...idle,work:true},.04)
  expect(f.docked).toBe(false)
  for(let k=0;k<90&&!f.docked;k++)descend(f,path,{...idle,steer:1},.04)
  expect(f.docked).toBe(true)
  for(let k=0;k<20;k++)descend(f,path,{...idle,work:true},.04)
  descend(f,path,idle,.04)
  expect(f.work).toBe(0);expect(f.i).toBe(0)
  rescueRope(f)
  const s=old();s.rappel={run:f}
  expect(gradeRope(f)).toBe(1)
  awardRope(s,f)
  expect(s.rappel.learned).toBeUndefined()
})

// 手指依實際亮起的鍵操作，保留反應延遲，放手只送一次。
it('兩關與一週的分歧路線，觸控快慢和每秒 30/60 次都能過',()=>{
  for(const leg of [1,2] as const)for(const hz of [30,60])for(let day=0;day<8;day++){
    const f=rig(leg,day?'2026-12-2'+day:''),path=pitches(f)
    let key='feed',wait=0
    for(let k=0;k<hz*300&&path[f.i];k++){
      const p=path[f.i]
      let goal=hint(f,p)
      if(!f.docked&&!f.brake){
        if(Math.abs(f.length-p.length)<=tolerance(f))goal='release'
        if(day%2 && p.other && p.other.length>p.length)goal='feed'
      }
      let release=false
      if(key===goal)wait=0
      else if((wait+=1/hz)>=(hz===30?.57:.26)){
        release=key==='feed'||key==='reel';key=goal;wait=0
      }
      const event=descend(f,path,{feed:key==='feed',reel:key==='reel',steer:key==='right'?1:key==='left'?-1:0,release,work:key==='work'},1/hz)
      if(event==='set') key='feed'
      if(!f.docked&&event!=='set'&&k%60===0){
        const q=coords(f,path[f.i])
        expect(Math.hypot(q.x-path[f.i].ax,q.y-path[f.i].ay+1.7,q.z)).toBeCloseTo(f.length)
      }
    }
    expect(f.i,JSON.stringify(f)).toBe(path.length)
    expect(f.assisted).toBe(false)
    if(!day) expect(f.time).toBeGreaterThan(leg===1?60:120)
    expect(f.time).toBeLessThan(leg===1?180:300)
  }
})

it('崖壁法線朝外、洞壁朝內，貼圖座標有限',()=>{
  for(const cave of [false,true]){
    const wall=scarp(130,cave),far=basin(130,cave)
    expect(wall.n[32*3+2]).toBeLessThan(0)
    expect(far.n[2]).toBeLessThan(0)
    for(const g of [wall,far]){
      expect(g.u.length*3).toBe(g.p.length*2)
      expect([...g.p,...g.n,...g.u].every(Number.isFinite)).toBe(true)
    }
  }
})

// 不建立瀏覽器或 WebGL。替代排版、場景與音效，其餘用正式首頁事件及關卡控制器。
class ElementStub {
  style={};classList={add:nop,remove:nop,toggle:nop,contains:()=>false};getAttribute=()=>null
  events:Record<string,Function>={};children:ElementStub[]=[];id='';ariaLabel='';innerHTML=''
  onclick=nop
  addEventListener(k:string,f:Function){this.events[k]=f}
  setPointerCapture=nop
  send(k:string){this.events['pointer'+k]({preventDefault:nop,pointerId:1})}
  append(b:ElementStub){this.children.push(b)}
  remove=nop
  insertAdjacentHTML(_k:string,h:string){this.innerHTML+=h}
  setAttribute=nop
  querySelector(k:string):ElementStub{return nodes[k]??=new ElementStub()}
  querySelectorAll(k:string){
    if(k==='button')return Array.from(this.innerHTML.matchAll(/id="(\w+)"/g),m=>{
      const b=this.querySelector(m[1]);b.id=m[1];return b
    })
    if(k==='#more'||k==='#hideMenu')return [this.querySelector(k)]
    return []
  }
}
const nodes:Record<string,ElementStub>={}
it.each([[640,300],[915,412],[1200,540]])('%i×%i 冰湖舊檔點首頁 → 正式觸控 → 外層暫停 → 續玩 → 兩次結算 → 回首頁',async(w,h)=>{
  vi.resetModules()
  const {Game}=await import('../../src/game/game'),{load,store}=await import('../../src/game/save')
  for(const key in nodes)delete nodes[key]
  Object.assign(VP,{w,h})
  const disk=new Map(),doc=new ElementStub()
  vi.stubGlobal('document',Object.assign(doc,{createElement:()=>new ElementStub()}))
  vi.stubGlobal('localStorage',{getItem:(k:string)=>disk.get(k)??null,setItem:(k:string,v:string)=>disk.set(k,v)})
  load();store(old())
  const S=load()!
  expect(S.rappel).toBeUndefined()
  const g:any=Object.assign(Object.create(Game.prototype),{
    helpOn:true,leftHand:false,S,titleSave:S,mode:'title',shown:true,due:[],gov:{rest:nop},saveT:0,
    snd:new Proxy({},{get:()=>nop}),hud:{closeSheet:nop,objective:nop,show:nop,clearSay:nop,gesture:nop,freezeFeedback:nop,input:{drop:nop}},
    w:{terrain:{height:()=>0},atmo:{hour:16,update:nop,flushEnv:nop}},trip:{save:nop},hero:{teleport:nop,pos:Vector3.Zero()},rover:{root:{absolutePosition:Vector3.Zero()},fwd:Vector3.Forward(),battery:3,cargoIce:0},
    begin:nop,settle(){g.mode='walk'},screen:()=>({x:200,y:145}),later:[],cave:{on:false},can:()=>true,onTitle:nop,
    restore(s:any){g.rappel?.dispose();g.rappel=undefined;g.S=s;g.paused=false;g.settle()}
  })
  g.showTitle()
  nodes['#more'].onclick()
  expect((nodes['.options'] as any).hidden).toBe(false)
  nodes.ropeStart.onclick()
  for(let i=0;i<10&&g.opening;i++)g.advanceStart()
  expect(g.rappel.f.leg).toBe(1)
  const frame=()=>g.frame(1/30)
  const point={pointerId:1,clientX:100,clientY:190,target:{closest:()=>null}}
  g.rappel.ui.onpointerdown(point)
  g.rappel.ui.onpointermove({...point,clientY:225})

  for(let i=0;i<60;i++)frame()
  g.rappel.controls.working=g.rappel.controls.nav.walking=true
  g.portal(true)
  expect(g.rappel.controls.working).toBe(false)
  expect(g.rappel.controls.nav.walking).toBe(false)
  const paused=structuredClone(g.rappel.f)
  for(let i=0;i<130;i++)frame()
  expect(g.rappel.f).toEqual(paused)
  g.portal(false);frame()
  expect(g.rappel.f.length).toBe(paused.length)
  g.rappel.dispose();g.rappel=undefined;g.S=load();g.openRappel()
  expect(g.rappel.f.length).toBe(paused.length)
  expect(g.rappel.f.brake).toBe(paused.brake)
  for(const leg of [1,2]){
    const f=g.rappel.f
    expect(f.leg).toBe(leg)
    const path=pitches(f)
    for(let i=0;i<9000&&f.i<path.length;i++){
      const v=g.rappel, p=v.controls.point
      if(i%15===0){
        const tap={...point,type:'pointerup',clientX:p.x,clientY:p.y}
        v.ui.onpointerdown(tap);v.ui.onpointerup(tap)
      }
      frame()
    }
    expect(f.i,JSON.stringify(f)).toBe(path.length)
    for(let i=0;i<900;i++)frame()
    expect(g.rappel.f).toBe(f)
    expect(g.rappel.ending).toBe(true)
    expect(load()!.rappel!.run).toBeUndefined()
    const button=nodes['.result'].children.find(b=>b.ariaLabel===(leg===1?'熔岩管天窗':'首頁'))!
    button.onclick()
  }
  expect(g.mode).toBe('title')
  expect(load()!.rappel!.learned).toBe(true)
  expect(load()!.flight).toEqual(S.flight)
  expect(load()!.sp).toBeGreaterThan(7)
  // 用正式量測入口重複跳關，結算也只能落在測試鍵。
  expect(nodes.ropeDay).toBeDefined()
  nodes.ropeDay.onclick()
  for(let i=0;i<10&&g.opening;i++)g.advanceStart()
  expect(g.rappel.f.day).toBe(g.today().key)
  g.toTitle()
  expect(g.titleSave.rappel.run.day).toBe(g.today().key)
  const real=disk.get('mars-base.v2')
  expect(real).toBeTruthy()
  const api=g.debug()
  for(const [leg,part] of [[1,'mid'],[2,'swing'],[2,'light']]){
    api.rappel(leg,part)
    expect(api.key()).toBe('mars-base.test')
    expect(api.g.rappel.f.leg).toBe(leg)
  }
  for(let i=0;i<210;i++)frame()
  expect(JSON.parse(disk.get('mars-base.test')).rappel.lamps).toBe(3)
  expect(disk.get('mars-base.v2')).toBe(real)
  vi.unstubAllGlobals()
})

it('每日收藏跨模式去重、漏日不退、跨日飛行不會蓋掉舊星或重領',()=>{
  const s=old()
  s.days={'2026-11-02':2,'2026-11-03':0}
  s.flight={pad:2,lake:3,date:'2026-11-08',daily:3}
  expect(samples(s)).toBe(2)
  awardFlight(s,launch(2,'2026-12-01'))
  expect(samples(s)).toBe(3)
  expect(awardFlight(s,launch(2,'2026-11-08'))).toBe(0)
  expect(samples(s)).toBe(3)
  s.rappel={}
  const routes=new Set(),legs=new Set()
  for(let i=1;i<=7;i++){
    const date='2026-12-0'+i,leg=dailyCliff(date),f=rig(leg,date)
    legs.add(leg)
    const path=pitches(f)
    routes.add(JSON.stringify(path))
    f.i=path.length
    awardRope(s,f)
    expect(s.rappel.routes?.[date]).toBe(leg)
    expect(awardRope(s,f)).toBe(0)
    expect(samples(migrate(JSON.parse(JSON.stringify(s)))!)).toBe(Math.min(7,2+i))
  }
  expect(routes.size).toBe(7)
  expect(legs.size).toBe(2)
})
