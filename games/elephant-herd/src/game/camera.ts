import { FLORA } from '../world/trees'
import { LM, ground } from '../world/land'
import { angle, toward, DT, sat } from './level'
import type { Game } from './game'

export class Chase {
  yaw=0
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
    let want=act?p.yaw+this.sign*g.view:d>.75?Math.atan2(dx,dz):this.yaw
    if(home)want=p.yaw+2.35+Math.sin(g.time*.09)*.38
    if(growth)want=p.yaw+1.48
    if(end)want=g.level===6?-1.9+g.sceneTime*.055:p.yaw+.95
    if(snap)this.yaw=want
    else this.yaw+=toward(angle(want-this.yaw)*DT*(act?2.6:g.away>3?3:1.65),DT*(act?1.5:g.away>3?1.5:.95))
    const s=Math.sin(this.yaw),co=Math.cos(this.yaw)
    const hs=sat((g.sceneTime-2)/8),high=end&&g.level===6?hs*hs*(3-2*hs):0
    let len=home?9:end?base*(p.S<.5?1.2:1.43)+high*5:base*(1-this.side*.13)
    const h=home?2.25:(p.S<.5?.99:p.S<.8?1.9:3.1)*(1-this.side*.2)-p.lie*.55+high*1.6
    // Pull in along the boom before the nearest occluder. Return more slowly.
    for(let i=1;i<g.actors.length+2;i++){
      const a=g.actors[i]
      if(a&&!a.on)continue
      const tree=i===g.actors.length?LM.tree:LM.snag
      if(!a && tree===LM.snag && (g.level!==6||g.index>3))continue
      const x=p.x-(a?a.el.x:tree[0]),z=p.z-(a?a.el.z:tree[1]),f=x*s+z*co
      const r=a?1.22*a.S:1.45
      if(f>0 && f<len+r && Math.abs(x*co-z*s)<r && (!a || a.S*3>h*.7))
        len=Math.min(len,Math.max(base*.52,f-r))
    }
    for(let j=0;j<FLORA.length;j++){
      const f=FLORA[j]
      if(!f.r || Math.abs(p.x-f.x)>len+2 || Math.abs(p.z-f.z)>len+2)continue
      const x=p.x-f.x,z=p.z-f.z,along=x*s+z*co
      if(along>0 && Math.abs(x*co-z*s)<f.r+.25)len=Math.min(len,Math.max(base*.5,along-f.r-.25))
    }
    this.boom=snap?len:Math.min(len,this.boom+DT*base*.8)
    const b=this.boom
    const intro=g.intro>0?sat(g.intro/1.8):0
    const t=intro*intro*(3-2*intro)
    const x=p.x+dx*t,z=p.z+dz*t,y=ground(x,z)
    // Over the shoulder while walking; aim at the trunk while acting.
    const off=home||end?0:base*.17*(1-this.side),fw=p.S*1.25*this.side
    const ox=-co*off+Math.sin(p.yaw)*fw,oz=s*off+Math.cos(p.yaw)*fw
    c.x=x-s*b+ox;c.z=z-co*b+oz
    let floor=ground(c.x,c.z)+.31
    for(let i=1;i<5;i++){
      const u=i*.2
      floor=Math.max(floor,y+(ground(x-s*b*u,z-co*b*u)+.16-y-p.S*1.6*(1-u))/u)
    }
    c.y=Math.max(floor,y+h)
    c.tx=x+s*base*.32+ox;c.tz=z+co*base*.32+oz
    c.ty=y+p.S*(1.92-p.lie*.8)+high*.5
    c.fov=home?45:52
    c.shake*=.87
  }
}
