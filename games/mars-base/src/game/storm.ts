import type { Save } from './save'

export interface StormLog {
  run?: StormRun
  best?: number
  daily?: Record<string,number>
  learned?: Record<string,boolean>
}
export type StormRun = {
  day:string; i:number; x:number; z:number; time:number; ready:boolean
  assisted:boolean; detour:number; waitForTouch?:boolean; helping?:boolean
}
export const depart=(day=''):StormRun=>({day,i:0,x:-4,z:-17,time:0,ready:false,assisted:false,detour:0})
const start=depart()
export const nextStorm=(s?:Save|null)=>!!s?.stormRun?.run ||
  !!(s?.rappel?.lamps && !s.stormRun?.best && !s.rappel.run && !s.flight?.run)
export type Job='fold'|'two'|'link'|'home'|'brush'|'lamp'
export interface Stop { x:number; z:number; job:Job; radius:number }
export const MATE=5, GATE=13, CLEAN=14
// 出發日期固定折返點和兩段風口。讀檔跨日仍走同一條路。
export function stormRoute(day:string) {
  const n=day?Date.parse(day)/86400000:0
  const a=day?n%7-3:0, b=day?n%5-2:0
  const stop=(x:number,z:number,job:Job='lamp',radius=1.35):Stop=>({x,z,job,radius})
  return [
    stop(-18,-17,'fold',2.25),stop(-34,-41+a,'fold',2.25),stop(-62,-54+b,'fold',2.25),
    stop(-76,-49+a),stop(-91,-54+b),stop(-104+a,-44,'two',1.45),
    stop(-101,-28+b),stop(-87+a,-20,'link'),stop(-74,-23+a),stop(-60,-14+b),
    stop(-46+a,-18,'link'),stop(-27,-9+b),stop(-4,-13.7),stop(0,-6.6,'home',1.1),
    stop(-18,-17,'brush',2.25)
  ]
}
export const stormGrade=(f:StormRun)=>f.assisted?1:1+Number(f.time<237)+Number(f.detour<8)
export function awardStorm(s:Save,f:StormRun){
  const log=s.stormRun!, scores=log.daily??={}, n=stormGrade(f)
  const old=(f.day?scores[f.day]:log.best)??0
  const bonus=Math.max(0,n-old)
  if(f.day)scores[f.day]=old+bonus
  else log.best=old+bonus
  s.sp+=bonus
  delete log.run
  return bonus
}

export function direction(f:StormRun,p:Stop,yaw:number){
  const x=p.x-f.x,z=p.z-f.z,c=Math.cos(yaw),s=Math.sin(yaw)
  return {x:x*c-z*s,y:x*s+z*c,d:Math.hypot(x,z)}
}

export class StormWalk {
  idle=0
  best=Infinity
  returning=false
  private tried=false
  private spent=false
  get assistedStep(){return this.spent}
  get warning(){return this.tried&&this.idle>9}
  private wrong=0
  private blockedTouch=-1
  get show(){return this.idle>=5||this.wrong>1}
  reset(touch:number,assisted:boolean){
    this.spent=assisted
    this.blockedTouch=touch
    this.tried=this.returning=false
    this.best=Infinity
    this.idle=this.wrong=0
  }
  // 只讓本步的新觸控解除代做鎖。錯向持續推也要能離開死角。
  move(f:StormRun,path:Stop[],log:StormLog,yaw:number,dt:number,
       u:{x:number;z:number;tap:boolean;walk:boolean;touch:number},help:boolean,exit=false){
    const p=path[f.i]
    if(!p)return
    f.time+=dt
    const {x,y,d}=direction(f,p,yaw),len=d||1
    const skill=f.ready?p.job:f.i>MATE&&f.i<=GATE?'trail':'walk'
    const known=!!log.learned?.[skill]
    const amount=Math.hypot(u.x,u.z),dot=(u.x*x+u.z*y)/len
    if(u.touch!==this.blockedTouch || u.tap || u.walk)f.waitForTouch=this.spent=false
    this.tried ||= amount>.1 || u.walk || u.tap || u.touch>this.blockedTouch && u.touch>0
    if(!this.returning&&d<this.best-.4){this.best=d;this.idle=0}
    else this.idle+=dt
    this.wrong=dot<-.1?this.wrong+dt:0
    const canHelp=help&&!this.spent && (known||this.tried)
    const rescue=exit || canHelp && this.idle>=(known?10:20)
    const manual=f.ready?u.tap:u.walk||amount>=.06&&dot>.36*amount
    if(manual||!help)this.returning=false
    if(!f.ready && canHelp && this.idle>=(known?6:20) && !manual)this.returning=true
    const finish=(event:'arrive'|'act'|'pass')=>{
      const assist=!!f.helping||!manual||exit
      f.helping=false;f.waitForTouch=assist
      if(assist)f.assisted=true
      else if(!u.walk)(log.learned??={})[skill]=true
      if(event==='arrive')f.ready=true
      else {f.i++;f.ready=false}
      this.reset(u.touch,assist)
      return event
    }
    if(f.ready){
      if(u.tap||rescue)return finish('act')
      return
    }
    if(rescue || this.returning){
      f.helping=f.assisted=true
      this.returning=true
    }
    const auto=this.returning||u.walk
    if(!auto&&amount<.06)return
    const pace=f.i<=2?1.39:f.i<=MATE?1.15:f.i<=GATE?1.03:1.53
    const speed=exit?len:dt*(this.returning?(rescue?4.6:1.7):pace)*(auto?1:Math.min(1,amount*1.55))
    // 第一次推反先帶回路上，停在操作圈外，留時間讓玩家自己靠近。
    if(this.returning && !rescue && d<=p.radius+.65)return
    // 鏡頭始終朝下一盞燈。頂風時腳步變短，推對大方向就貼著索走。
    const straight=auto||dot>.36*amount
    const along=straight?1:dot/amount, side=straight?0:(u.x*y-u.z*x)/(len*amount)
    const ahead=Math.min(d-p.radius,speed*along)
    const prev=path[f.i-1]??start
    const dx=p.x-f.x,dz=p.z-f.z
    const nx=f.x+(dx*ahead+dz*side*speed)/len,nz=f.z+(dz*ahead-dx*side*speed)/len
    const ax=p.x-prev.x,az=p.z-prev.z,l=Math.hypot(ax,az)
    const offset=Math.max(-3,Math.min(3,((nx-prev.x)*az-(nz-prev.z)*ax)/l))
    const travel=Math.max(-3,((nx-prev.x)*ax+(nz-prev.z)*az)/l)
    f.x=prev.x+(travel*ax+offset*az)/l
    f.z=prev.z+(travel*az-offset*ax)/l
    const left=Math.hypot(p.x-f.x,p.z-f.z)
    if(!auto)f.detour+=Math.max(0,left-d)
    if(left<=p.radius+.001)return finish(p.job==='lamp'?'pass':'arrive')
  }
}
