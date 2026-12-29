import type { Save } from './save'

export type MoonLeg=1|2
type Skill='walk'|'jet'|'brake'|'take'|'catch'
export type MoonRun={
  leg:MoonLeg; day:string; i:number; mode:Skill|'coast'|'settle'|'hug'|'end'
  time:number; elapsed:number; u:number; start:number; side:number; walk:number
  assisted:boolean; wait:boolean; clean:number; caught:number
}
export type MoonLog={
  run?:MoonRun; probes?:number; rescue?:number; learned?:Partial<Record<Skill,boolean>>
  daily?:Record<string,number>; routes?:Record<string,MoonLeg>
}
export function moonStart(leg:MoonLeg,day=''):MoonRun{
  return {leg,day,i:0,mode:'jet',time:0,elapsed:0,u:0,start:0,side:0,walk:0,
    assisted:false,wait:false,clean:0,caught:0}
}
export const nextMoon=(s?:Save|null)=>!!s?.stormRun?.best && (!!s.phobos?.run ||
  !s.phobos?.rescue && !s.stormRun.run && !s.rappel?.run && !s.flight?.run)
export const dailyMoon=(day:string):MoonLeg=>Date.parse(day)/86400000%2?1:2
export const count=(f:MoonRun)=>f.leg===1?9:14
export const stageOf=(f:MoonRun)=>f.leg===1?Math.min(2,Math.floor(f.i/3)):f.i<4?0:f.i<7?1:2
export const faces=(leg:MoonLeg)=>leg===1?['beacon','dish','sat']:['jet','two','home']
export const moonStars=(f:MoonRun)=>f.assisted?1:1+Number(f.clean>=count(f)*.7)+
  Number(f.leg===1?f.time<166:f.caught>0&&f.caught<125&&f.time<255)
export function awardMoon(s:Save,f:MoonRun){
  const log=s.phobos!,key=f.leg===1?'probes':'rescue', scores=log.daily??={}
  const old=(f.day?scores[f.day]:log[key])??0, bonus=Math.max(0,moonStars(f)-old)
  if(f.day){scores[f.day]=old+bonus;(log.routes??={})[f.day]=f.leg}
  else log[key]=old+bonus
  s.sp+=bonus
  delete log.run
  return bonus
}

export type Point={x:number;z:number}
export const clamp01=(x:number)=>Math.min(1,Math.max(0,x))
export const smooth=(x:number)=>clamp01(x)**2*(3-2*clamp01(x))
// 回程沿另一側的稜線繞回同一艘艇。每日版保留起終點，改變坑緣、仰角與漂移速度。
export function moonRoute(f:MoonRun){
  const day=f.day?Date.parse(f.day)/86400000:0
  const coords=f.leg===1?[[0,0],[3,19],[-6,42],[4,72],[22,91],[18,120],[-5,139],[-20,164],[-13,196],[8,219]]:
    [[0,0],[3,22],[-5,47],[-3,76],[4,102],[0,131],[6,156],[5,183],
      [32,168],[45,144],[38,120],[46,92],[40,62],[27,35],[0,0]]
  return coords.map(([x,z],i)=>{
    const a=i*7.4+day*1.7
    return {x:x+(day&&z?3*Math.sin(a):0),z:z+(day&&z?2*Math.cos(a):0),
      high:6.5+2.4*Math.sin(a+.7)+(i%3===2?3:0),
      duration:(f.leg===1?12.9:12.6)+1.45*Math.cos(a+1)+(i%3===2?1:0)}
  })
}
export type Route=ReturnType<typeof moonRoute>
export function partner(f:MoonRun,path:Route){
  // 安全繩斷裂後慣性漂離，最後進入一段幾乎平行的軌道，慢玩家仍可接近。
  const t=f.caught||f.time,p=path[7],d=Math.min(1,t/83)
  return {x:p.x*d+2.6*Math.sin(t*.12),z:5+(p.z-5)*d+8*(1-Math.exp(-Math.max(0,t-83)*.026)),
    lift:2.1+4.5*d+.68*Math.sin(t*.25)}
}
export function legPoints(f:MoonRun,path:Route){
  const j=Math.min(f.i,path.length-2),a=path[j],b=path[j+1],mate=f.leg===2&&j===6
  const from=f.leg===2&&j===7?partner(f,path):a
  const to=mate?partner(f,path):b
  const dx=to.x-from.x,dz=to.z-from.z,d=Math.hypot(dx,dz)||1
  const run=j&&!(f.leg===2&&j===7)?3:0
  const step=f.mode==='walk'?f.walk:run
  const x=from.x+dx*step/d,z=from.z+dz*step/d
  const goal=f.mode==='walk'?{x:from.x+dx*run/d,z:from.z+dz*run/d}:to
  return {x,z,goal,dx:dx/d,dz:dz/d,high:a.high}
}
export const tapping=(f:MoonRun)=>['jet','brake','take','catch'].includes(f.mode)
export const moving=(f:MoonRun)=>f.mode==='walk'||f.mode==='coast'||tapping(f)
export const beacon=(f:MoonRun)=>f.leg===1&&f.i%3===2

export class MoonPilot{
  idle=0
  returning=false
  private tried=false
  private best=0
  private touch=0
  private errors=0
  get show(){return this.idle>=5||this.errors>=2}
  tick(f:MoonRun,path:Route,log:MoonLog,dt:number,
       input:{x:number;z:number;tap:boolean;walk:boolean;touch:number;errors:number},help:boolean,exit=false){
    const mode=f.mode
    if(mode==='end')return
    f.time+=dt;f.elapsed+=dt
    const change=(next:MoonRun['mode'])=>{
      this.idle=this.errors=this.best=f.elapsed=0
      this.tried=this.returning=false;this.touch=input.touch
      f.mode=next
      return next
    }
    const onward=()=>{
      f.i++;f.u=f.side=f.walk=0
      return change(f.i===count(f)?'end':f.leg===2&&f.i===7?'jet':'walk')
    }
    if(mode==='hug')return f.elapsed>=(f.leg===1?1.65:3.6)?onward():undefined
    if(mode==='settle'){
      // 反噴後沿切線減速，抵達時相對速度為零。
      const t=clamp01(f.elapsed/2.25)
      f.u=1-(1-f.start)*(1-t)**2
      if(t<1)return
      f.side=0
      if(beacon(f))return change('take')
      if(f.leg===2&&f.i===6)return change('catch')
      return onward()
    }
    if(mode==='coast'){
      f.u+=dt/path[f.i].duration
      f.side=Math.min(1.6,Math.max(-1.6,f.side+input.x*dt))
      if(f.u>=.72)return change('brake')
      return
    }
    if(mode==='brake'){
      // 過了最佳窗口仍能煞停。安全繩受力後回彈，在落點上方等玩家反噴。
      const t=f.elapsed
      f.u=.72+.195*(1-Math.exp(-t*.56))+.027*Math.sin(2*t)*Math.min(1,t)*Math.exp(-t*.34)
    }
    const amount=Math.hypot(input.x,input.z),forward=input.z>.24*amount&&amount>.06
    const manual=mode==='walk'?forward||input.walk:input.tap
    const fresh=this.touch!==input.touch
    if(fresh||manual||input.errors)this.tried=true
    if(fresh||manual)f.wait=false
    this.touch=input.touch
    this.errors=Math.max(this.errors,input.errors)
    this.idle+=dt
    const known=!!log.learned?.[mode]
    const rescue=exit||help&&!f.wait&&(known||this.tried)&&this.idle>=(known?10:22)
    if(mode==='walk'){
      this.returning=help&&!manual&&this.idle>=6&&f.walk<=0
      const speed=manual?2.1:this.returning?Math.min(1.4,-f.walk/(dt||1)):amount>.1?-1.5:0
      f.walk=rescue&&!manual?3:Math.max(-2,Math.min(3,f.walk+speed*dt))
      if(manual&&f.walk>this.best+.35){this.best=f.walk;this.idle=0}
      if(f.walk<3)return
    }else if(!manual&&!rescue)return
    if(exit||!manual)f.wait=f.assisted=true
    else if(mode!=='walk'||!input.walk)(log.learned??={})[mode]=true
    if(mode==='walk')return change('jet')
    if(mode==='jet')return change('coast')
    if(mode==='brake'){
      if(f.elapsed<2.45&&manual&&!exit)f.clean++
      f.start=f.u
      return change('settle')
    }
    if(mode==='catch')f.caught=f.time
    return change('hug')
  }
}
