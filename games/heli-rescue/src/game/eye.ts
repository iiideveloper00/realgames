import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { breath, clamp, hdist, smooth, V } from '../core/math'
import { makeReef } from '../ships/island'
import { makeCargo, makeTrawler } from '../ships/ship'
import { EyeView } from '../ships/eye'
import type { Game } from './game'
import type { Mission, Step } from './missions'

export type EyePhase = 'start'|'wall'|'eye'|'dock'|'pickup'|'return'|'finale'
const axis=320, altitude=42
const probeTip=V(1.24,-.28,8.3)
export class Eye {
  readonly slot:Vector3
  readonly end:Vector3
  readonly basket=V()
  readonly lead=V()
  readonly tip=V()
  private view:EyeView
  private readonly rendezvous:number
  private revealed=false
  reveal=0
  get cut(){return this.reveal || this.finale}
  private manual=false
  private assisted=false
  private departed=0
  private spray=0
  private wall=false
  wallOpacity=1
  private fuel=0
  private peak=0
  private strain=0
  linked=false
  full=false
  returning=false
  finale=0
  misses=0
  get stars(){return this.g.pilot!.used ? 1 : this.misses || this.g.elapsed>this.g.mission!.par ? 2 : 3}
  constructor(private g:Game,readonly storm:boolean){
    this.slot=V(axis,altitude,storm?1050:390)
    this.rendezvous=this.slot.z
    this.end=this.slot.add(V(0,0,storm?395:260))
    this.view=new EyeView(g,storm)
    // 雨牆前後只改光量，避免穿牆時開關燈源而重新編譯所有船、機身材質。
    if(storm)g.fx.sunFor=1
  }
  latch(mine:boolean){
    const g=this.g
    this.linked=true
    this.manual=mine
    this.fuel=g.fuel/g.fuelMax
    g.setAction(null)
    g.goal('跟飛',()=>this.end)
    g.pilot!.focus()
    g.fx.splash(this.basket,7,1.3,.2,0,-2)
    g.snd.hook();g.buzz(40);g.shakeBy(.42)
    g.input.park()
  }
  // 以編隊航程計量。鬆桿或偏出航線就停止輸油，倒退不能重複加油。
  formation(v:Vector3,help:boolean){
    const g=this.g,p=g.fl.pos
    const cross=axis-p.x, wind=this.storm?2.9*Math.sin(g.time*.91):.45*Math.sin(g.time)
    const speed=Math.hypot(v.x,v.z)
    const off=Math.abs(cross)>4.5 || v.z<-.5
    if(off && !this.strain){this.misses++;g.shakeBy(.42);g.snd.creak(.6);g.buzz(26)}
    this.strain=off?1:0
    v.x=clamp(v.x*.45+wind+cross*1.65,-9,9)
    v.z=off?0:clamp(v.z,0,18)
    if(speed<.2)v.z=0
    if(help)this.assisted=true
    const before=this.peak
    this.peak=Math.max(before,clamp((p.z-this.slot.z)/(this.end.z-this.slot.z)))
    g.fuel=g.fuelMax*(this.fuel+(1-this.fuel)*this.peak)
    if(Math.floor(before*4)!==Math.floor(this.peak*4)){g.pilot!.progress++;g.snd.clip();g.buzz(18)}
  }
  finish(){
    const g=this.g
    if(this.manual && !this.assisted)g.hud.les.got('refuel')
    this.full=true;this.linked=false;g.fuel=g.fuelMax
    g.fx.splash(this.basket,12,1.8,.24,0,-3)
    g.snd.good();g.buzz(55);g.shakeBy(.24)
  }
  private weather(dt:number){
    const g=this.g,e=g.env,p=g.fl.pos
    const r=Math.hypot(p.x-axis,p.z-1480)
    // 只在回程離開外圈後收起雲牆，保留同一距離的進場景觀。
    this.wallOpacity=this.finale?0:this.returning?smooth(1450,1150,r):1
    const rain=smooth(655,810,r)*smooth(1500,1350,r)
    const crossing=rain>.8
    if(crossing && !this.wall){e.strike(860,this.returning?3.4:.32);g.shakeBy(.75)}
    this.wall=crossing
    e.dirty=true
    e.sea.w=e.w.rain=rain
    e.sea.y=.69; e.sea.z=0
    e.w.lightning=.14*rain
    e.w.gust=1.5+rain*6
    e.wind.set(3+rain*14,0,2+rain*9)
    e.fog=e.w.fog=g.scene.fogDensity=.00034+.0033*rain
    e.w.sunI=4.15-3.35*rain
    e.sunCol.set(1,.93,.82).scaleInPlace(e.w.sunI)
    if((this.spray-=dt)<0 && !this.finale){
      this.spray=.21
      const pt=this.tip.set(p.x+g.fl.fwd.x*27+Math.sin(g.time*4)*11,0,p.z+g.fl.fwd.z*27)
      pt.y=g.waves.height(pt.x,pt.z)
      if(pt.y>1.4)g.fx.splash(pt,8,6,.63,4,1)
    }
  }
  step(dt:number){
    const g=this.g,p=g.fl.pos
    if(g.mode!=='play')return
    if(this.storm){
      this.weather(dt)
      if(!this.revealed && !this.full && p.z>=865 && p.z<925){
        this.revealed=true;this.reveal=.001
        g.input.park();g.snd.good();g.buzz(28)
      }
      if(this.reveal && (this.reveal+=dt)>5.8)this.reveal=0
    }
    if(this.finale)this.finale+=dt
    if(this.full)this.departed+=dt
    const t=g.time,u=this.departed
    // 會合時加油機在前方等速拉開，最後一段收斂到探管尖端。
    if(!this.linked && !this.full){
      const gap=Math.max(0,this.rendezvous-p.z)
      this.slot.z=this.rendezvous-Math.min(160,gap*.38)*smooth(12,75,gap)
      const a=smooth(0,120,gap)
      this.slot.x=axis+a*4*Math.sin(t*.43)
      this.slot.y=altitude+a*1.8*Math.sin(t*.62)
    }
    Vector3.TransformCoordinatesToRef(probeTip,g.heli.root.getWorldMatrix(),this.tip)
    const z=this.full?this.end.z+u*31:this.linked?p.z:this.slot.z
    const x=axis+Math.sin(t*.46)*(this.storm?2.5:1)+u*u*1.4
    this.lead.set(x-8,altitude+10+Math.sin(t*.73)+u*4,z+49)
    if(this.linked)this.basket.copyFrom(this.tip)
    else this.basket.copyFrom(this.full?this.end:this.slot).addInPlace(probeTip).addInPlaceFromFloats(u*u*1.4,u*5,u*33)
    this.view.draw(this,u,this.strain)
  }
  camera(P:Vector3,T:Vector3){
    const g=this.g,p=g.fl.pos,a=g.pilot!
    if(this.reveal){
      // 穿過雨幕後鏡頭繞到浪尖，仰拍雲牆的頂光，再回到會合航線。
      const u=Math.sin(Math.PI*smooth(0,5.8,this.reveal)),a=-.55*u,d=22+33*u
      P.set(p.x+7+d*Math.sin(a),p.y+5-24*u,p.z-d*Math.cos(a))
      T.set(p.x-1,p.y+2+8*u,p.z+8)
    }else if(this.finale){
      // 先貼近艙門，再跟著低空飛越機坪的僚機拉遠。
      const k=smooth(.5,10,this.finale),d=11+14*k
      // 拉遠時留在機坪旁的平地上方，避開醫療站前的高坡。
      P.set(p.x-d*.68,p.y+1.3+7*k,p.z-d*(.43+.16*k))
      T.set(p.x+3*k,p.y+.2+3.6*k,p.z+5*k)
    }else if(!this.full){
      const k=smooth(130,18,a.distance),side=this.linked?1:k
      P.set(p.x+7+13*side,p.y+5-2*side,p.z-21+10*side)
      T.set(p.x-1,p.y+2+side,p.z+8+3*side)
    }else{
      const s=Math.sin(a.yaw),c=Math.cos(a.yaw)
      P.set(p.x-22*s+8*c,p.y+5,p.z-22*c-8*s)
      T.set(p.x+7*s+3*c,p.y+2,p.z+7*c-3*s)
    }
  }
  dispose(){this.g.fx.sunFor=null;this.view.dispose()}
}

export function* eyeFlight(g:Game,storm:boolean,phase:EyePhase='start'):Step{
  const ship=storm?makeCargo(g.scene):makeTrawler(g.scene)
  ship.pos.set(storm?465:480,0,storm?2040:1180)
  ship.heading=storm?-.83:.62
  ship.list=storm?.18:.07
  ship.response=storm?.13:.78
  if(storm){
    ship.sink=-1.6;ship.trim=.055
    g.extra.push(makeReef(g.scene,g.ocean,ship.pos.add(V(-29,0,31)),ship.heading,2))
  }
  g.addShip(ship,0,storm?10:5)
  yield breath
  const e=g.eye=new Eye(g,storm), a=g.pilot!, home=g.pads[0].p
  const crew=storm?[
    g.victim('crew','輪機長',ship,V(8.5,ship.deckY(-40)+11.3,-42)),
    g.victim('oilskin','水手',ship,V(3.4,ship.deckY(0)+3.74,-5.6),'cling'),
    g.victim('captain','船長',ship,V(1.2,ship.deckY(41)+.15,40.5))
  ]:[
    g.victim('oilskin','漁家女兒',ship,V(-1.3,ship.deckY(-5)+.2,-4),'wave'),
    g.victim('captain','漁船爸爸',ship,V(.3,ship.deckY(1.5)+4.52,3.6))
  ]
  g.npc('crew',home.add(V(-6,0,-4)),.2,'wave')
  g.npc('oilskin',home.add(V(-7,0,-2.5)),.4,'wave')
  g.tick=dt=>e.step(dt)
  a.intro=0
  if(g.stage)phase='pickup'
  if(phase==='start'||phase==='wall'||phase==='eye'||phase==='dock'){
    const z=phase==='wall'?530:phase==='eye'?885:phase==='dock'?e.slot.z-1:storm?215:265
    g.place(V(axis,altitude,z),0)
    g.goal('空中加油',()=>e.slot)
    g.setAction({icon:'refuel',label:'接上油管',ready:()=>!e.linked && hdist(g.fl.pos,e.slot)<1.25 && Math.abs(g.fl.pos.y-e.slot.y)<1,
      fn:mine=>e.latch(mine)})
    yield ()=>e.linked
    yield ()=>hdist(g.fl.pos,e.end)<1.4
    e.finish()
    g.from.copyFrom(e.end);g.checkpoint(1)
  }else{
    e.full=true
    g.place(phase==='finale'?home.add(V(0,1.96,0)):phase==='return'?V(axis,35,955):
      g.stage?e.end:ship.pos.add(V(12,41,-106)),phase==='return'||phase==='finale'?Math.PI:0)
  }
  for(const v of crew){
    if(g.saved(v.name)){v.state='aboard';v.human.root.setEnabled(false);continue}
    if(phase==='return'||phase==='finale'){
      v.state='aboard';v.human.root.setEnabled(false);g.take(v.name)
    }else{
      g.goal('吊救',()=>v.center(),12)
      yield ()=>v.state==='aboard'
      g.checkpoint(1+g.aboard)
    }
  }
  e.returning=true
  g.goal('回家',()=>home)
  yield ()=>g.landed && hdist(g.fl.pos,home)<3
  g.goal('',null);g.input.park();g.fl.vel.setAll(0);g.snd.good()
  e.finale=.001
  yield ()=>e.finale>=11
}

export function eyeMission(storm:boolean):Mission{
  return {id:storm?'m20':'m19',no:storm?'20':'19',name:storm?'颱風眼':'黃昏會合',
    place:storm?'颱風眼':'遠洋漁場',weather:storm?'clear':'gold',eye:true,staged:true,
    need:storm?3:2,total:storm?3:2,reward:storm?3200:2600,par:storm?270:155,
    fuel:600,fill:.24,mod:{hs:storm?6:.55},run:g=>eyeFlight(g,storm)}
}
