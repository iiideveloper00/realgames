import { B, BN, STRIDE, type Ev, type Frame } from '../contract'
import { ground, BERGS, edgeZ, HOLES, crackZ, trailX } from '../field'
import type { Game } from './game'

export const dt = 1/60, PI = Math.PI
export const clamp = (v:number,a=0,b=1)=>Math.max(a,Math.min(b,v))
export const angle = (v:number)=>v-2*PI*Math.round(v/(2*PI))
export const turn = (v:number, goal:number, d=2.62*dt)=>v+clamp(angle(goal-v),-d,d)
export const length = (x:number,z:number)=>Math.sqrt(x*x+z*z)
export function makeFrame():Frame {
  return {
    t:0,place:'colony',mood:'summer',mood2:'summer',moodK:0,
    cam:{x:0,y:1,z:-3,tx:0,ty:1,tz:0,fov:58,roll:0},
    birds:{data:new Float32Array(420*BN),n:0},heroAt:0,
    windX:-1,windZ:0,wind:0,under:false,
    fish:{data:new Float32Array(180*6),n:0},seal:null,egg:null,
    path:{data:new Float32Array(384),n:0},ring:{x:0,y:0,z:0,r:0,hot:false},
    rippleR:-1,rippleX:0,rippleZ:0
  }
}

// 事件只在當次繪製前有效，後續格子重用同一批物件。
export class Events {
  evs:Ev[]=[]
  private pool=Array.from({length:2048},()=>({
    t:'step' as Ev['t'],x:0,y:0,z:0,yaw:0,hero:false,side:0,scale:1,k:1,v:0,r:0,sec:0,
    stars:0,who:'hero' as 'hero'|'mate'|'chick'|'other',up:false,s:'tap'
  }))
  emit(t:Ev['t'],x:number,y:number,z:number,k=1) {
    const a=this.pool[Math.min(this.evs.length,this.pool.length-1)]
    a.t=t; a.x=x; a.y=y; a.z=z; a.k=k
    if(this.evs.length<this.pool.length) this.evs.push(a as Ev)
    return a
  }
}

export function pose(g:Game,i:number,x:number,z:number,yaw:number,belly=0,y=ground(g.frame.place,x,z)) {
  const b=g.b, dx=x-b[i], dz=z-b[i+2], d=length(dx,dz), rot=angle(yaw-b[i+3])
  const scale=b[i+B.SCALE], phase=b[i+B.PHASE]
  b[i]=x; b[i+1]=y; b[i+2]=z; b[i+3]+=rot
  const pitch=b[i+B.PITCH]+=clamp((.05+belly*1.52)-b[i+B.PITCH],-3.05*dt,4.4*dt)
  const walk=pitch<.55 && !belly
  const travel=walk ? d+.17*scale*Math.abs(rot) : 0
  b[i+B.GAIT]+=clamp(Math.min(1,travel*180)-b[i+B.GAIT],-4*dt,4*dt)
  const p=b[i+B.PHASE]+=travel/(STRIDE*scale)
  b[i+B.FLIP]+=clamp((belly?.85:Math.min(.17,d*4+.05))-b[i+B.FLIP],-.06,.06)
  b[i+B.FLAP]=belly?.48*Math.sin(g.frame.t*(i?10:12)+b[i+B.SEED]*5):0
  b[i+B.ROLL]=belly?clamp(rot*6,-.38,.38):0
  if((!i||g.level===3||dx*dx+dz*dz>.00001 && (x-g.x)**2+(z-g.z)**2<225) && Math.floor(p*2)!==Math.floor(phase*2)) foot(g,i)
  if(belly && d && (i===0||Math.abs(z-g.z)<18) && Math.floor(z*4)!==Math.floor((z-dz)*4)){
    const e=g.emit('slide',x,y,z); e.yaw=yaw; e.hero=!i; e.v=d*60
  }
}
export function foot(g:Game,i:number) {
  const b=g.b,e=g.emit('step',b[i],b[i+1],b[i+2])
  e.hero=!i; e.yaw=b[i+3]; e.scale=b[i+B.SCALE]; e.side=Math.floor(b[i+B.PHASE]*2)&1
}
export function place(g:Game,i:number,x:number,z:number,yaw=0) {
  const b=g.b
  b[i]=x; b[i+1]=ground(g.frame.place,x,z); b[i+2]=z; b[i+3]=yaw
}
export function land(g:Game,x:number,z:number,yaw:number,belly=0) {
  const f=g.frame,b=g.b,rocks=BERGS(f.place)
  if(g.level!==3) {
    for(let i=BN;i<f.birds.n*BN;i+=BN) {
      if(i===2*BN && g.level===4 || Math.abs(b[i+1]-g.y)>1) continue
      const dx=b[i]-x,dz=b[i+2]-z, q=dx*dx+dz*dz
      if(q>=.24 || !q) continue
      const k=(.49/Math.sqrt(q)-1)
      if(i===BN && (g.level===1||g.level===2||g.level===4)) { x-=dx*k; z-=dz*k }
      else { b[i]+=dx*k; b[i+2]+=dz*k }
    }
  }
  for(let j=0;j<rocks.length;j++){
    const a=rocks[j],dx=x-a.x,dz=z-a.z,r=a.r+.34,d=length(dx,dz)
    if(d<r){ x=a.x+(d?dx/d:1)*r; z=a.z+(d?dz/d:0)*r }
  }
  if(f.place==='edge'){
    for(let j=0;j<HOLES.length;j++){
      const h=HOLES[j],dx=x-h.x,dz=z-h.z,d=length(dx,dz)
      if(d<h.r+.5){x=h.x+(d?dx/d:1)*(h.r+.5);z=h.z+(d?dz/d:0)*(h.r+.5)}
    }
    z=Math.max(z,edgeZ(x)+.38)
  }
  if(g.level===1){
    x=clamp(x,trailX(z)-6,trailX(z)+6)
    z=g.s.crossed?Math.max(z,crackZ(x)+1.4):Math.min(z,crackZ(x)-1.4)
  }
  pose(g,0,x,z,turn(b[3],yaw),belly)
}
