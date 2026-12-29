import type { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { bits, breath, clamp, hdist, smooth, V } from '../core/math'
import { cutterS } from '../ships/ship'
import type { WindFarm } from '../ships/structures'
import type { Game } from './game'
import type { Mission, Step } from './missions'
import { FARM } from './places'

const tower = 11, pitch = 2*Math.PI/3
export const topSite = () => FARM[tower].clone()
// 北側支線沿淺灘延伸，飛入時從兩台近景風機之間通過。保留原有實例數。
export function topLayout(){
  const sites=FARM.map((p,i)=>i===tower ? p.clone() : p.add(V(15*Math.sin(i*5),0,19*Math.sin(i*8))))
  sites[1].set(540,0,821)
  sites[2].set(861,0,957)
  sites[3].set(1122,0,862)
  return sites
}
export type TopPhase = 'start'|'brake'|'pickup'|'return'|'finale'

export class Offshore {
  readonly roof: Vector3
  // 待命點在葉輪掃掠範圍外，停妥後從機艙尾端接近。
  readonly hold: Vector3
  readonly home = V(668,4,808)
  private readonly speeds: number[]
  private readonly angles: number[] = []
  private readonly arcs: number[] = []
  private readonly status: ReturnType<Game['fx']['addHalo']>
  private readonly vent: ReturnType<Game['flame']>
  readonly hub: Vector3
  private manual = false
  private squall = 0
  private spray = 0
  locked = false
  braking = 0
  returning = false
  finale = 0
  get cut(){return this.braking || this.finale}
  // 沿輪軸量距離，鎖定後仍不讓直升機旋翼切進葉片平面。
  protect(p:Vector3){
    if(!this.locked){
      if(this.story)p.z=Math.max(p.z,this.roof.z+74)
      return
    }
    const d=hdist(p,this.roof)
    if(this.returning && p.y<35){
      // 低空偏離航線時沿塔腳滑開，避免橫穿維修平台。
      for(const a of this.farm.at){
        const dx=p.x-a.x,dz=p.z-a.z,r=Math.hypot(dx,dz)
        if(r<16 && r>0){p.x=a.x+dx*16/r;p.z=a.z+dz*16/r}
      }
      return
    }
    if(d>63)return
    const x=-Math.sin(this.farm.yaw), z=-Math.cos(this.farm.yaw)
    const n=(p.x-this.roof.x)*x+(p.z-this.roof.z)*z
    const push=Math.max(0,-2-n)*smooth(63,54,d)
    p.x+=x*push
    p.z+=z*push
  }
  get story(){return this.g.mission?.id==='m18'}
  constructor(private g:Game, readonly farm:WindFarm) {
    this.hub=farm.at[tower]
    this.roof=farm.deck(tower)
    this.hold=this.roof.add(V(-34,0,94))
    this.speeds=farm.spin.slice()
    this.status=g.fx.addHalo([1,.23,.04],3,2,.009)
    this.vent=g.flame(farm.deck(tower,0,2),3.2,true,1.45)
    this.status.p.copyFrom(this.roof).addInPlaceFromFloats(0,3,0)
  }
  startBrake(mine:boolean) {
    if(this.braking || this.locked)return
    this.manual=mine
    this.braking=.001
    this.g.snd.creak(1.2)
    this.g.buzz(45)
    this.g.input.park()
    for(let i=0;i<this.speeds.length;i++){
      const a=this.angles[i]=this.farm.ang[i]
      // 一片垂直朝下，另兩片分開，機艙正上方留空。只向前轉。
      const d=Math.PI-a
      this.arcs[i]=d-pitch*Math.floor((d-1.92)/pitch)
    }
    this.farm.spin.fill(0)
  }
  brake(dt:number) {
    const g=this.g, t=this.braking+=dt
    // 以原轉速進入，末速為零。直接算角度，掉幀也停在同一位置。
    for(let i=0;i<this.speeds.length;i++){
      const duration=6.8+(i%4)*.24, u=clamp(t/duration)
      this.farm.ang[i]=this.angles[i]+this.arcs[i]*u*u*(3-2*u)+this.speeds[i]*duration*u*(1-u)**2
    }
    if(t-dt<4.5 && t>=4.5 && dt<1)g.fire.puff(this.vent.p,16)
    this.vent.k=1-smooth(1,6,t)
    this.status.i=2+2*Math.sin(t*10)
    if(t<7.6)return
    this.braking=0
    this.locked=true
    this.status.c[0]=.12; this.status.c[1]=1; this.status.c[2]=.65
    this.status.i=3
    if(this.manual)g.hud.les.got('brake')
    g.shakeBy(.36); g.snd.thud(.65); g.buzz(32)
    g.setAction(null)
  }
  step(dt:number) {
    const g=this.g
    if(g.mode!=='play')return
    if(this.braking)this.brake(dt)
    if(!this.returning)return
    const e=g.env, p=g.fl.pos, prev=this.squall
    this.squall+=dt
    if(!this.finale && (prev<2 && this.squall>=2 || prev<27 && this.squall>=27))e.strike(950, -1.3)
    const distance=hdist(p,this.home)
    const storm=smooth(0,8,this.squall)*smooth(45,290,distance)
    e.dirty=true
    e.sea.w=e.w.rain=.72*storm
    e.sea.z=.1+.28*storm
    e.fog=e.w.fog=g.scene.fogDensity=.0003+.00125*storm
    e.w.sunI=3.4-2.25*storm
    e.sunCol.set(e.w.sunI,.6*e.w.sunI,.32*e.w.sunI)
    if(p.y<13 && distance>60 && (this.spray-=dt)<=0){
      this.spray=.18
      g.fx.splash(V(p.x,1,p.z),6,6,.6,2,4)
    }
    if(!this.finale)return
    const t=this.finale+=dt
    // 迎風排先送電，再向遠處逐台接上。
    for(let i=0;i<this.speeds.length;i++){
      const delay=(i%4)*.55+(2-(i>>2))*.72
      this.farm.spin[i]=this.speeds[i]*smooth(delay,delay+3.5,t)
    }
  }
  camera(P:Vector3,T:Vector3) {
    const p=this.g.fl.pos, r=this.roof
    if(this.braking){
      const u=smooth(0,7.6,this.braking)
      P.set(p.x+11-10*u,p.y+5+7*u,p.z+29)
      T.set(r.x-10,r.y+4,r.z+10)
    }else{
      // 從艙門的兩位夥伴拉遠，朝金色天空的太陽方位收進巡護船和三排風機。
      const u=smooth(.4,9.6,this.finale), a=Math.PI+.32-1.0*u, d=12+34*u
      P.set(p.x-Math.sin(a)*d,p.y+.7+4*u,p.z-Math.cos(a)*d)
      T.set(p.x+7*u,p.y+.4-1.4*u,p.z+4*u)
    }
  }
  dispose(){
    this.g.fx.removeHalo(this.status)
    this.g.fire.remove(this.vent)
    this.farm.reset()
  }
}

export function* topRescue(g:Game, phase:TopPhase='start'):Step {
  const farm=g.zone('farm') as WindFarm
  farm.reset()
  if(g.mission?.kind==='daily')g.newSite('風機頂端')
  const w=g.offshore=new Offshore(g,farm), pilot=g.pilot!
  if(w.story){
    const ship=yield* bits(cutterS(g.scene))
    ship.pos.set(w.home.x,0,w.home.z+13)
    g.addShip(ship)
    const mate=g.victim('captain','接應員',ship,V(2.6,ship.deckY(-9),-9))
    mate.state='safe'
    yield breath
    const start=phase==='start' && !g.stage?V(327,94,1000):w.hold.add(V(0,16,0))
    g.place(start,Math.atan2(w.hold.x-start.x,w.hold.z-start.z))
    pilot.intro=0
    pilot.yaw=g.fl.heading
  }else{
    g.from=topSite()
    g.total+=2
  }
  const crew=[-1,1].map((k,j)=>g.victim(j?'crew':'oilskin',j?'師傅':'學徒',farm,
    farm.deck(tower,1.24*k,-6.7-.6*k).subtract(farm.pos),j?'wave':'cling'))
  const old=g.tick
  g.tick=dt=>{old?.(dt);w.step(dt)}
  g.goal('風機',()=>w.hold)
  g.setAction({icon:'brake',label:'請求停機',ready:()=>!w.cut && hdist(g.fl.pos,w.hold)<3,
    fn:mine=>w.startBrake(mine)})
  if((w.story && g.stage) || (phase!=='start' && phase!=='brake')){w.startBrake(false);w.brake(8)}
  yield ()=>w.locked
  if(w.story)g.checkpoint(1)
  for(const v of crew){
    if(w.story && g.saved(v.name)){v.state='aboard';v.human.root.setEnabled(false);continue}
    if(phase==='return' || phase==='finale'){
      v.state='aboard';v.human.root.setEnabled(false);g.take(v.name)
    }else{
      g.goal('吊救',()=>v.center(),12)
      yield ()=>v.state==='aboard'
      if(w.story)g.checkpoint(1+g.aboard)
    }
  }
  if(!w.story){
    g.tick=old;w.dispose();g.offshore=null
    g.goal('',null)
    return
  }
  w.returning=true
  g.goal('巡護艇',()=>w.home)
  if(phase==='return')g.place(w.roof.add(V(-160,-75,52)),-1.35)
  if(phase==='finale')g.place(w.home.add(V(0,17,0)),-1.35)
  yield ()=>hdist(g.fl.pos,w.home)<2 && g.fl.pos.y<25
  g.goal('',null)
  g.fl.vel.setAll(0); g.input.park(); g.snd.good()
  w.finale=.001
  yield ()=>w.finale>=10
}

export const turbineTop:Mission={
  id:'m18',staged:true,no:'18',name:'風機頂端',place:'離岸風場北端',weather:'gold',
  zones:['farm'],need:2,total:2,reward:2400,par:207,fuel:900,mod:{hs:1.23,gust:1.45},
  *run(g){yield* topRescue(g)}
}
