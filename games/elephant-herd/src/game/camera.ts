import { FLORA } from '../world/trees'
import { LM, ground, depthAt } from '../world/land'
import { angle, toward, DT, sat } from './level'
import type { Game } from './game'
import type { Actor } from './types'

// Distance to the first shoulder, rump or head along the actual player-to-lens segment.
function hit(p:Actor['el'],a:Actor,vx:number,vz:number,len:number,height:number){
  const e=a.el,r=a.S,x=e.x-p.x,z=e.z-p.z
  if(x*x+z*z>(len+2.5*r+.2)**2)return len
  const sx=Math.sin(e.yaw)*r,sz=Math.cos(e.yaw)*r
  let first=len
  for(let i=-1;i<=1;i++){
    const u=x+sx*i*1.1,v=z+sz*i*1.1,f=u*vx+v*vz
    if(f<.22*p.S||f>len+1.25*r+.2)continue
    const gap=(r*(i===1?.93:1.02)+.14)**2-(u*vz-v*vx)**2
    if(gap<=0)continue
    const eye=p.y+1.65*p.S
    if(eye+(height-eye)*Math.min(1,f/len)>e.y+3.25*r+.12)continue
    first=Math.min(first,Math.max(0,f-Math.sqrt(gap)))
  }
  return first
}

export class Chase {
  private heading=0
  private orbit=0
  get yaw(){return this.heading+this.orbit}
  set yaw(a:number){this.heading=a;this.orbit=0}
  private boom=0
  private side=0
  private sign=1
  private cue=''
  /** Pick the clearer side once per cue, so the trunk is seen in profile and nobody stands in the way. */
  private choose(g:Game,base:number){
    const p=g.me.el;let best=1e9
    for(const k of [1,-1]){
      const a=p.yaw+k*g.view,s=Math.sin(a),c=Math.cos(a);let cost=k===this.sign?-.4:0
      for(const q of g.actors)if(q.on&&q.id){
        const x=p.x-q.el.x,z=p.z-q.el.z,f=x*s+z*c
        if(f>-q.S&&f<base+2*q.S){const d=Math.abs(x*c-z*s);if(d<2*q.S)cost+=(2-d/q.S)*q.S}
      }
      for(const q of FLORA){const x=p.x-q.x,z=p.z-q.z,f=x*s+z*c;if(q.r&&f>0&&f<base+2&&Math.abs(x*c-z*s)<q.r+.8)cost+=2}
      if(cost<best){best=cost;this.sign=k}
    }
  }
  update(g:Game,snap=false){
    const p=g.me.el, c=g.cam, target=g.guide.target
    const home=g.mode==='home',end=g.mode==='scene'||g.mode==='result'
    const growth=g.growth>0
    const dx=target?target.x-p.x:0,dz=target?target.z-p.z:0,d=Math.hypot(dx,dz)
    const base=p.S<.5?2.6:p.S<.8?5:9
    const act=g.mode==='play'&&g.view>0&&(g.acting||g.near&&g.cue.press),key=act?g.level+'/'+g.index:''
    if(key&&key!==this.cue)this.choose(g,base)
    this.cue=key
    this.side=snap?+act:this.side+((act?1:0)-this.side)*DT*2.4
    let want=act?p.yaw+this.sign*g.view:d>.75?Math.atan2(dx,dz):this.heading
    if(home)want=p.yaw+2.35+Math.sin(g.time*.09)*.38
    if(growth)want=p.yaw+1.48
    if(end)want=g.level===6?-1.9+g.sceneTime*.055:p.yaw+.95
    if(snap)this.yaw=want
    else this.heading+=toward(angle(want-this.heading)*DT*(act?2.6:g.away>3?3:1.65),DT*(act?1.5:g.away>3?1.5:.95))
    const hs=sat((g.sceneTime-2)/8),high=end&&g.level===6?hs*hs*(3-2*hs):0
    let len=home?9:end?base*(p.S<.5?1.2:1.43)+high*5:base*(1-this.side*.13)
    const eye=p.skel.meta.eye[1]*p.S
    const h=home?2.25:end?eye*1.3+high*1.6:eye*(1-.49*p.lie)+.06
    const intro=sat(g.intro/1.8),t=intro*intro*(3-2*intro)*Math.min(1,base*.12/(d||1))
    const x=p.x+dx*t,z=p.z+dz*t,y=ground(x,z)
    const off=home||end?0:base*.17*(1-this.side),fw=p.S*1.25*this.side
    const fx=Math.sin(p.yaw)*fw,fz=Math.cos(p.yaw)*fw
    // Prefer a small orbit to a shorter boom. Penalise side swaps in a moving herd.
    const clear=(offset:number)=>{
      const a=this.heading+offset,s=Math.sin(a),co=Math.cos(a)
      const u=x-p.x-s*len-co*off+fx,v=z-p.z-co*len+s*off+fz
      const l=Math.hypot(u,v)||.001
      let free=l
      for(const q of g.actors)if(q.on&&q!==g.me)
        free=Math.min(free,hit(p,q,u/l,v/l,l,y+h))
      return free/l
    }
    let turn=0,free=home?1:clear(0),best=free
    if(free<1)for(const a of [.32,-.32,.65,-.65,1.03,-1.03]){
      if(Math.abs(a)>.7&&!(act||end))break
      const room=clear(a)
      if(free===1&&room<1)continue
      const score=room-.11*Math.abs(a)-.12*Math.abs(a-this.orbit)
      if((room===1&&free<1)||score>best){best=score;turn=a;free=room}
    }
    this.orbit=snap?turn:this.orbit+toward((turn-this.orbit)*DT*6,DT*(turn?1.32:.72))
    const s=Math.sin(this.yaw),co=Math.cos(this.yaw)
    const ox=-co*off+fx,oz=s*off+fz
    const safe=1.53+2.12*p.S
    if(free<1){
      const shorter=Math.max(safe,len*free)
      len=Math.min(len,snap?shorter:Math.max(shorter,this.boom-DT*base*2.4))
    }
    for(const tree of [LM.tree,LM.snag]){
      if(tree===LM.snag && (g.level!==6||g.index>3))continue
      const x=p.x-tree[0],z=p.z-tree[1],f=x*s+z*co
      if(f>0 && f<len+1.45 && Math.abs(x*co-z*s)<1.45)
        len=Math.min(len,Math.max(base*.52,f-1.45))
    }
    for(let j=0;j<FLORA.length;j++){
      const f=FLORA[j]
      if(!f.r || Math.abs(p.x-f.x)>len+2 || Math.abs(p.z-f.z)>len+2)continue
      const x=p.x-f.x,z=p.z-f.z,along=x*s+z*co
      if(along>0 && Math.abs(x*co-z*s)<f.r+.25)len=Math.min(len,Math.max(base*.5,along-f.r-.25))
    }
    this.boom=snap?len:Math.min(len,this.boom+DT*base*.8)
    const b=this.boom
    c.x=x-s*b+ox;c.z=z-co*b+oz
    // A close obstacle can retract the boom into the calf. Keep the lens outside
    // the body envelope, even when the target is offset from the player.
    const distance=Math.hypot(c.x-p.x,c.z-p.z)
    if(distance<safe){
      const u=distance>.001?(c.x-p.x)/distance:-s,v=distance>.001?(c.z-p.z)/distance:-co
      c.x=p.x+u*safe;c.z=p.z+v*safe
    }
    let floor=ground(c.x,c.z)+Math.max(.31,depthAt(c.x,c.z,g.wells)+.16)
    for(let i=1;i<5;i++){
      const u=i*.2
      const ridge=ground(p.x+(c.x-p.x)*u,p.z+(c.z-p.z)*u)
      floor=Math.max(floor,y+(ridge+.16-y-p.S*1.6*(1-u))/u)
    }
    c.y=Math.max(floor,y+h)
    if(!home)c.y=Math.max(floor,Math.min(c.y,p.y+.56*Math.max(distance,safe)))
    // Only a body still crossing the retracted sightline fades. Never lift over it.
    const l=Math.max(distance,safe),vx=(c.x-p.x)/l,vz=(c.z-p.z)/l
    for(const a of g.actors){
      if(!a.on||a===g.me||home){a.fade=0;continue}
      const blocked=hit(p,a,vx,vz,l,c.y)<l-.015
      const goal=blocked?1:0,prev=a.fade??0
      a.fade=snap?goal:prev+toward(goal-prev,DT*(blocked?7:3.5))
    }
    c.tx=x+s*base*.32+ox;c.tz=z+co*base*.32+oz
    // With a 52° vertical field of view, 9.2° puts the horizon one third down.
    if(home)c.ty=y+p.S*1.92
    else {
      // On a steep bank leave a small margin below the feet, up to 15° pitch.
      const toFeet=Math.atan2(c.y-p.y,(p.x-c.x)*s+(p.z-c.z)*co)
      const slope=Math.max(.162-.025*this.side,Math.tan(Math.min(.26,toFeet-.41)))
      c.ty=c.y-Math.hypot(c.tx-c.x,c.tz-c.z)*slope
    }
    c.fov=home?45:52
    c.shake*=.87
  }
}
