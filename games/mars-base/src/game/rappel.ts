import type { Save } from './save'
import type { Leg } from './flight'

export interface RappelLog {
  run?: Descent
  strata?: number
  lamps?: number
  learned?: boolean
  daily?: Record<string, number>
  routes?: Record<string, Leg>
}
export interface Descent {
  leg: Leg; day: string; i: number; time: number; clean: number
  length: number; angle: number; omega: number; kick: number
  brake: boolean; swung: boolean; docked: boolean; work: number
  errors: number; helped: boolean; assisted: boolean; stall: number; forks: number
}
export type Controls = { feed: boolean; reel: boolean; release: boolean; steer: number; work: boolean }
// 固定由任務日期決定，跨午夜續玩也沿用出發時的關卡與氣流。
export const dailyCliff=(day:string):Leg=>[0,2,5].includes(Date.parse(day)/86400000%7)?1:2
export const rig = (leg: Leg, day=''): Descent => ({
  leg, day, i:0, time:0, clean:0, length:1.7, angle:0, omega:0, kick:0,
  brake:false, swung:false, docked:false, work:0, errors:0, helped:false, assisted:false, stall:0, forks:0
})
// 每站的落差和橫移。座標是往下為正的剖面圖，主繩扣在腰帶上。
const gorge = [[8,3],[10,-5],[9,4.6],[12,3.4],[11,-6.4],[12,-3]]
const tube = [[9,-4],[11,6],[12,-4],[10,5.4],[13,-6.5],[11,-3],[12,5.2],[10,3.8],[13,-7],[12,5],[14,-3]]
export function pitches(f: Descent) {
  const seed=f.day ? Math.floor(Date.parse(f.day)/86400000) : 0
  let x=0, y=0, bx=0, by=0
  return (f.leg===1 ? gorge : tube).map(([depth,side],i)=>{
    const ax=x, ay=y
    const sign=seed%2?-1:1
    bx+=side*sign
    by+=depth+(seed ? (seed+i*3)%5-2 : 0)
    const fork=f.leg===2 && (i===3 || i===7)
    const otherX=ax-(i===3?3.6:6.1)*sign,otherY=by+(i===3?-2.3:2.2)
    const alt=fork && !!(f.forks & 1<<i)
    x=alt?otherX:bx; y=alt?otherY:by
    const span=(x:number,y:number)=>Math.hypot(x-ax,y-ay+1.7)
    const length=span(x,y)
    const other=fork?{x:alt?bx:otherX,y:alt?by:otherY,length:alt?span(bx,by):span(otherX,otherY)}:null
    return {ax,ay,x,y,length,other,limit:Math.min(21,Math.max(length,other?.length??0)+1.1+(i%3)*.6)}
  })
}
export type Pitch = ReturnType<typeof pitches>[number]
export function coords(f: Descent,p: Pitch) {
  if (f.docked) return {x:p.x,y:p.y,z:0}
  const z=1.35*Math.sin(Math.PI*f.kick)
  const radius=Math.sqrt(Math.max(0,f.length*f.length-z*z))
  return {x:p.ax+radius*Math.sin(f.angle),y:p.ay-1.7+radius*Math.cos(f.angle),z}
}
export const tolerance=(f:Descent)=>f.helped?1.1:f.leg===1?.76:.56
export const gust=(f:Descent)=>f.leg===1||f.helped ? 0 : Math.sin(f.time*1.45+f.i*4)*.88
export function hint(f:Descent,p:Pitch) {
  if(f.docked) return 'work'
  if(f.brake) return p.x>coords(f,p).x?'right':'left'
  if(f.length<p.length-tolerance(f)*.72) return 'feed'
  if(f.length>p.length+tolerance(f)*.72) return 'reel'
  return 'release'
}
export const precisionGoal=(leg:Leg)=>leg===1?5:9
export const timeGoal=(leg:Leg)=>leg===1?85:172
export const gradeRope=(f:Descent)=> f.assisted?1:
  1+Number(f.time<timeGoal(f.leg))+Number(f.clean>=precisionGoal(f.leg))
export function rescueRope(f: Descent) {
  Object.assign(f,rig(f.leg,f.day),{i:f.i, time:f.time, forks:f.forks, clean:f.clean, assisted:true, helped:true})
}
// 放開與系統取消分開傳入。跳到錨點、背景中斷或按到繩尾都不能當作煞住。
export function descend(f:Descent,path:Pitch[],u:Controls,dt:number) {
  let p=path[f.i]
  if(!p) return
  f.time+=dt
  f.stall+=dt
  if(f.docked) {
    f.work=u.work?f.work+dt:0
    if(f.work<(f.helped?.5:1.25)) return
    const clean=!f.helped && !f.errors && Math.abs(f.length-p.length)<.32
    Object.assign(f,rig(f.leg,f.day),{i:f.i+1, time:f.time, forks:f.forks, clean:f.clean+Number(clean), assisted:f.assisted})
    return 'set'
  }
  const feed=Number(u.feed)-Number(u.reel)
  const prev=f.length
  f.length=Math.min(p.limit,Math.max(1.7,prev+dt*feed*(feed>0?1.22:1.85)))
  if(feed) {
    f.brake=f.swung=false
    if(p.other && Math.abs(f.length-p.other.length)<Math.abs(f.length-p.length)){
      f.forks^=1<<f.i
      const next=pitches(f)
      path.splice(f.i,2,next[f.i],next[f.i+1])
      p=path[f.i]
    }
  }
  if(prev!==f.length){
    // 放繩時角動量守恆，摩擦煞車只鎖繩長。
    f.omega*= (prev/f.length)**2
    if(Math.abs(prev-p.length)>Math.abs(f.length-p.length)) f.stall=0
  }
  const ready=Math.abs(f.length-p.length)<=tolerance(f)
  if(u.release && !feed) {
    f.brake=ready
    if(!ready) f.errors++
  }
  const side=Math.sign(p.x-p.ax)
  const push=f.brake && u.steer && f.kick<=0
  if(push) {
    f.kick=1
    f.omega+=u.steer*2.35/f.length
    if(side*u.steer<0) f.errors++
  }
  f.kick=Math.max(0,f.kick-dt/1.62)
  // 火星重力的單擺。雙腳回壁才能再蹬，空中側身只提供微調。
  const a=(f.brake?u.steer*1.68+gust(f):0)-3.71*Math.sin(f.angle)
  f.omega+=dt*(a/f.length-f.omega*(f.brake?.47:1.6))
  f.angle+=dt*f.omega
  const wall=Math.asin(Math.min(.808,(7.65-Math.sign(f.angle)*p.ax)/f.length))
  if(Math.abs(f.angle)>wall) { f.angle=Math.sign(f.angle)*wall; f.omega*=-.24 }
  const q=coords(f,p)
  if(f.brake && u.steer*side>0 && (q.x-p.ax)*side>1.1) f.swung=true
  if(f.brake && f.swung && Math.abs(q.x-p.x)<(f.helped?1.5:.88) && Math.abs(q.y-p.y)<tolerance(f)+.36 && q.z<.88) {
    f.docked=true; f.stall=0; f.omega=f.kick=0
    return 'catch'
  }
  if(push) return 'kick'
  if(prev<p.limit && f.length===p.limit) return 'end'
  if(u.release) return f.brake?'brake':'miss'
}
export function awardRope(s:Save,f:Descent) {
  const log=s.rappel!, n=gradeRope(f)
  let bonus:number
  if(f.day){
    const scores=log.daily??={}
    const routes=log.routes??={}
    routes[f.day]=f.leg
    bonus=Math.max(0,n-(scores[f.day]??0))
    scores[f.day]=(scores[f.day]??0)+bonus
  } else {
    const key=f.leg===1?'strata':'lamps'
    bonus=Math.max(0,n-(log[key]??0))
    log[key]=(log[key]??0)+bonus
  }
  if(!f.assisted) log.learned=true
  delete log.run
  s.sp+=bonus
  return bonus
}

/** 推向下一個岩點，靠近時固定吊索。 */
export function traverse(f:Descent,path:Pitch[],x:number,y:number,work:boolean,dt:number,help:boolean){
  let p=path[f.i]
  if(!p)return
  if(f.docked)return descend(f,path,{feed:false,reel:false,release:false,steer:0,work},dt)
  f.time+=dt
  const q=coords(f,p)
  if(p.other && x*(p.other.x-p.ax)>1 && Math.abs(q.x-p.ax)<1.5){
    f.forks^=1<<f.i
    const next=pitches(f)
    path.splice(f.i,2,next[f.i],next[f.i+1]); p=path[f.i]
  }
  const dx=Math.max(-7.6,Math.min(7.6,q.x+x*dt*4.8))-p.ax
  const dy=Math.max(1.7,q.y+y*dt*4.8-p.ay+1.7)
  f.length=Math.min(p.limit,Math.hypot(dx,dy))
  f.angle=Math.atan2(dx,dy)
  f.omega=0; f.kick=0
  const at=coords(f,p)
  if(Math.hypot(at.x-p.x,at.y-p.y)>(help?1.25:.65))return
  f.brake=f.swung=f.docked=true
  if(Math.abs(at.x-p.x)<.55) f.length=p.length
  return 'catch'
}
