import { Elephant } from '../ele/elephant'
import type { Skel } from '../ele/asset'
import { ground, depthAt, grassAt } from '../world/land'
import { angle, toward, DT, dist, sizes, skill } from './level'
import type { Actor, Kind } from './types'
import type { Game } from './game'

const names = ['me','gran','mom','sis','bro','aunt','cousin','friend','newborn'] as const
const scales = [1,1,.94,.62,.30,.9,.55,.88,.30]
// The family walks beside and slightly ahead of the player, so the journey is never lonely.
const side = [0,5.2,-4.6,-2.6,2.1,7.6,-7.8,-10.5,-1.7]
const back = [0,-3.6,-1.2,2.4,1.6,1.4,-4.6,.6,1.9]
const slack = side.map((v,i) => Math.hypot(v,back[i]))
const feet = ['fc.L','fc.R','hc.L','hc.R']
const foot = [0,0,0]
export function reach(e: Elephant,x:number,y:number,z:number) {
  e.trunk.act='reach'
  e.toModel(x,y,z,e.trunk.target)
}
export function turn(e:Elephant,yaw:number) {
  const d=angle(yaw-e.yaw)
  e.yaw += toward(d,DT*(e.S>=.8?.6:e.S>.5?1.35:2.5))
  e.lookYaw = toward(d,.68)
}
export function walk(e: Elephant, x:number,z:number,speed:number,stop=.1) {
  const dx=x-e.x,dz=z-e.z,d=Math.hypot(dx,dz)
  if(d<=stop) return
  const a=Math.atan2(dx,dz)
  turn(e,a)
  const v=Math.min(d-stop,DT*speed*Math.max(0,Math.cos(a-e.yaw)))
  e.x+=dx/d*v; e.z+=dz/d*v
}

// Radius of a rotated ellipse along the line joining the two animals.
function radius(e:Elephant,x:number,z:number) {
  const f=Math.sin(e.yaw)*x+Math.cos(e.yaw)*z
  return e.S/Math.sqrt(1.56-1.18*f*f)
}
function separate(a:Actor,b:Actor,under:boolean) {
  const p=a.el,q=b.el
  let dx=q.x-p.x,dz=q.z-p.z
  if(Math.abs(dx)>3.4 || Math.abs(dz)>3.4) return
  if(under){
    // Only a small calf approaching broadside can pass between the legs.
    for(let j=0;j<4;j++){
      q.bone(feet[j],foot)
      dx=foot[0]-p.x; dz=foot[2]-p.z
      const d=Math.hypot(dx,dz)||.001, k=(.24*q.S+.68*p.S-d)/d
      if(k>0){p.x-=dx*k; p.z-=dz*k}
    }
    return
  }
  let d=Math.sqrt(dx*dx+dz*dz)
  if(d<.00001){dx=.0001;dz=0;d=.0001}
  dx/=d;dz/=d
  const k=radius(p,dx,dz)+radius(q,dx,dz)-d
  if(k<=0) return
  // Adults yield to a passing calf. Never carry an idle player along with the herd.
  const w=a.id===0 ? 0 : b.id===0 ? 1 : q.S/(p.S+q.S)
  p.x-=dx*k*w;p.z-=dz*k*w;q.x+=dx*k*(1-w);q.z+=dz*k*(1-w)
}

export class Family {
  actors:Actor[]=[]
  private orders = new Uint8Array(17)
  private delay = new Float32Array(17)
  constructor(private g:Game,private assets:Record<Kind,Skel>){}
  reset(level:number,x:number,z:number,yaw:number,home=false) {
    const arr=this.actors
    arr.length=0
    for(let id=0;id<(level===6&&!home?17:9);id++){
      const S=id===0?sizes[level]:scales[id]??(.79+(id%4)*.055)
      const kind:Kind=S<.5?'calf':S<.8?'juv':'adult'
      const name=names[id]??'friend'
      const on=id===0 || (id<9 && (home?this.g.save.family.includes(name):
        id<=3 || (id<=5&&level>=3) || (id<=7&&level>=4) || level>=6))
      const el=new Elephant(this.assets[kind],S,ground,id===0?skill[level]:Math.min(1,S*1.2))
      const a:Actor={id,name,S,kind,on,el,wet:0,tint:((id*17)%7-3)*.025}
      const dx=side[id]??0,dz=back[id]??0
      el.place(x+dx*Math.cos(yaw)-dz*Math.sin(yaw),z-dx*Math.sin(yaw)-dz*Math.cos(yaw),yaw)
      el.onStep=(x,y,z,f,front)=>this.g.foot(a,x,y,z,f,front)
      arr.push(a)
    }
    this.delay.fill(0)
  }
  hold(id:number){this.orders[id]=1;return this.actors[id].el}
  lead(id:number,x:number,z:number,speed=1.18,stop=.18){
    const e=this.hold(id)
    walk(e,x,z,Math.min(speed,e.S<.5?2.3:3.9),stop)
    return e
  }
  prepare(){
    this.orders.fill(0)
    for(let i=0;i<this.actors.length;i++){
      const e=this.actors[i].el
      e.alert=e.rock=e.roll=e.pitch=e.lookPitch=e.lookYaw=e.jaw=e.shut=e.trunk.hold=0
      e.trunk.act='idle';e.trunk.amt=1
    }
  }
  update(frame:number,initial=false){
    const g=this.g,p=g.me.el,arr=this.actors,s=Math.sin(p.yaw),c=Math.cos(p.yaw)
    for(let i=1;i<arr.length;i++){
      const a=arr[i],e=a.el
      if(!a.on || this.orders[i] || i>=9)continue
      const d=dist(e,p),t=g.time*.34+i*2.7
      if(g.mode!=='home' && (p.speed>.18 || d>slack[i]+3.5)){
        const x=p.x+side[i]*c-back[i]*s,z=p.z-side[i]*s-back[i]*c
        walk(e,x,z,Math.min(a.kind==='calf'?2.3:3.9,(a.kind==='calf'?.9:1.15)+Math.max(0,Math.hypot(x-e.x,z-e.z)-.8)*.42),.7)
      }else if(d<3.6*e.S+1){
        turn(e,Math.atan2(p.x-e.x,p.z-e.z)); e.lookPitch=.32
        reach(e,p.x,p.y+2.05*p.S,p.z)
      }else{
        const q=arr[1+i%Math.min(7,arr.length-1)]
        if(q.on && dist(e,q.el)<3.4 && Math.sin(t)>.45){
          turn(e,Math.atan2(q.el.x-e.x,q.el.z-e.z))
          reach(e,q.el.x,q.el.y+1.6*q.S,q.el.z)
        }else{
          e.lookYaw=.42*Math.sin(t);e.yaw+=Math.sin(t*.7)*DT*.11
          if(Math.cos(t)>.04 && grassAt(e.x,e.z)>.06){e.trunk.act='ground';e.lookPitch=.3;e.jaw=.3+.28*Math.sin(t*10)}
        }
      }
    }
    for(let pass=0;pass<3;pass++)for(let i=0;i<arr.length;i++){
      if(!arr[i].on)continue
      for(let j=i+1;j<arr.length;j++)if(arr[j].on)
        separate(arr[i],arr[j],i===0&&j===2&&g.under)
    }
    for(let i=0;i<arr.length;i++){
      const a=arr[i],e=a.el
      if(!a.on)continue
      const d2=(e.x-g.cam.x)**2+(e.z-g.cam.z)**2
      // Skip most animation work for elephants behind the camera; the hero never drops frames.
      const h=g.camera.yaw,ahead=(e.x-g.cam.x)*Math.sin(h)+(e.z-g.cam.z)*Math.cos(h)
      const hidden=i>0&&d2>9&&ahead<Math.sqrt(d2)*.35-2.8*e.S
      const stride=d2>2500?4:hidden?3:d2>484?2:1
      this.delay[i]+=DT
      if(!initial && (frame+i)%stride!==0) continue
      const depth=depthAt(e.x,e.z,g.wells)
      a.wet=e.wet=Math.max(a.wet-this.delay[i]*.017, Math.min(1,depth/(1.5*a.S)))
      if(depth>1.12*a.S && e.trunk.act==='idle')e.trunk.act='up'
      e.update(this.delay[i]);this.delay[i]=0
    }
  }
}
