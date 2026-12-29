import type { Grid } from '../game/auto.ts'
import type { Destination } from '../game/guidance.ts'
import type { Who } from '../render/people.ts'

export type CushionStage='start'|'smoke'|'ready'|'jump'|'return'|'family'|'hose'|'finale'
export const ease=(x:number)=>x<=0?0:x>=1?1:x*x*(3-2*x)
export const dock=2.5
export const impact=2.65
export const landing=5
export const handoff=2.4

// 氣墊中心可走的範圍。四周已扣掉輪距、消防車和臨街台階。
export class Apron implements Grid {
  cs=.5;nx=49;nz=17;x0=-11.75;z0=.75
  idx(x:number,z:number){return Math.floor((z-this.z0)*2)*this.nx+Math.floor((x-this.x0)*2)}
  cost(k:number){return this.wall(k)?0:1}
  wall(k:number){const x=k%this.nx,z=Math.floor(k/this.nx);return x<3||x>44||z<3||z>14}
}
export class CushionSim {
  grid=new Apron()
  mall:boolean
  people:Who[]
  windows:number[]
  station:number
  height:number
  p={x:0,z:7,yaw:0,pitch:0}
  t=0;n=0;stride=0;water=0;misses=0
  ride=false
  jump=0;handover=0;finale=0
  variant:number
  constructor(mall:boolean,variant=0){
    this.mall=mall;this.variant=variant
    this.station=this.p.x=mall?10:8
    this.height=mall?10.5:6.9
    this.people=mall?['kid','aunt','girl','uncle','guard']:['cat','ama']
    this.windows=mall?[-8,0,4,-4,8]:[-6,2]
    if(variant%2)this.windows.reverse()
  }
  get nozzle(){return this.n===this.people.length}
  get x(){return this.windows[this.n]??-10}
  get destX(){return this.ride?this.station:this.x}
  get destZ(){return this.ride||this.nozzle?7:dock}
  get distance(){return Math.hypot(this.destX-this.p.x,this.destZ-this.p.z)}
  get parked(){return this.distance<.001}
  get acting(){return !!(this.jump||this.handover||this.finale)}
  // 風向改變時煙團掃過落點，最後兩人空檔縮短。已放行起跳的人不受下一陣風影響。
  get smoke(){
    if(!this.mall||this.ride||this.nozzle||this.jump)return 0
    const phase=(this.t+this.variant*.72+this.n*1.6)%(9.5-this.n*.59)
    return ease(phase/.95)*ease((3.7-phase)/.95)
  }
  get blocked(){return this.smoke>.35}
  get action(){return this.nozzle?'straight':this.ride?'support':'inflate'}
  get target():Destination{
    return {id:'pad/'+this.n+'/'+Number(this.ride),x:this.destX,z:this.destZ,
      y:this.nozzle?1.65:this.ride?1:.55,icon:this.nozzle||this.parked||this.ride?this.action:'cart'}
  }
  move(dt:number,mx:number,my:number,guide:boolean){
    const p=this.p,r=this.distance
    if(this.acting||this.parked||!guide&&!mx&&!my)return 0
    // 煙遮住窗口時先在外圍等風，保留這次推車指令。
    if(this.blocked&&r<1.45)return 0
    const speed=this.nozzle?1.5:this.mall?.76:.435
    const step=Math.min(r,speed*dt)
    const l=Math.hypot(mx,my)||1
    const x=p.x+step*(guide?(this.destX-p.x)/r:mx/l)
    const z=p.z+step*(guide?(this.destZ-p.z)/r:my/l)
    const ox=p.x,oz=p.z
    p.x=Math.min(10,Math.max(-10,x));p.z=Math.min(7.75,Math.max(dock,z))
    if(this.distance<.24){p.x=this.destX;p.z=this.destZ}
    const d=Math.hypot(p.x-ox,p.z-oz)
    this.stride+=d
    return d
  }
  act(){
    if(this.acting||!this.parked||this.blocked)return false
    if(this.nozzle)this.finale=.001
    else if(this.ride)this.handover=.001
    else this.jump=.001
    return true
  }
  step(dt:number){
    if(this.finale){this.finale+=dt;if(this.mall && this.finale<10.8)this.water+=dt*14;return}
    this.t+=dt
    if(this.jump && (this.jump+=dt)>=landing){this.jump=0;this.ride=true}
    if(this.handover && (this.handover+=dt)>=handoff){
      this.handover=0;this.ride=false;this.n++
      if(this.nozzle&&!this.mall)this.finale=.001
    }
  }
  preview(stage:CushionStage){
    if(stage==='start')return
    if(stage==='family')this.n=this.people.length-1
    if(stage==='hose'||stage==='finale')this.n=this.people.length
    this.t=stage==='smoke'?1.5:this.n?this.mall?202:116:24
    this.ride=stage==='family'
    this.p.x=this.destX;this.p.z=this.destZ
    if(stage==='jump')this.jump=.001
    if(stage==='return')this.ride=true
    if(stage==='finale')this.finale=.001
  }
}
