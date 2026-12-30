import { Vector3 } from 'three'
import type { Sim } from './sim'
import { under } from './colony'
import { clearance } from './obstacles'
import { bearing, HOME } from './field'
import { grassTop } from './flight'
import { clamp, dt, rad, smooth, wrap } from './state'

const frame=new Vector3()
export class CameraRig {
  yaw=0
  pitch=-12*rad
  speed=0
  pitchSpeed=0
  reverse=0
  clear=1
  range=6.5
  lift=2.6
  pivot=new Vector3()
  wallOffset=new Vector3()

  update(g:Sim,cut=false) {
    const s=g.state,b=s.bee,cam=s.cam,d=s.dance,f=g.flower
    const wall=s.place==='hive', dancing=d.on
    const collecting=g.stage==='flower' && g.arrived && f && (b.mode==='collect'||b.mode==='rest') && !wall
    const bell=g.stage==='flower' && f?.kind==='foxglove' && (collecting || (s.target?.dist??Infinity)<55)
    const goal=s.target?.p??b.p
    let wanted=this.yaw, tilt=-12*rad, dist=6.5, lift=2.6
    let center=b.p
    if(s.level==='swarm' && !wall && (dancing || g.stage==='gather')) {
      wanted=0
      tilt=lift=0
      center=frame.copy(s.swarm.hang)
      center.y-=8
      dist=20
    } else if(s.airflow.on && wall) {
      wanted=0
      tilt=lift=0
      center=frame.lerpVectors(s.airflow.from,s.airflow.to,.46)
      center.x=b.p.x
      dist=5.86
    } else if(dancing) {
      wanted=0
      tilt=0
      center=d.center
      dist=wall?5.8:6.6
      lift=0
    } else if(wall) {
      wanted=0
      tilt=36*rad
      lift=-1.72
      dist=2.75
    } else if(g.stage==='shelter') {
      // Look under the blade from the lee side, clear of the stem.
      wanted=Math.PI
      tilt=12*rad
      dist=10.6
      lift=-2.56
    } else if(g.stage==='orient') {
      const u=smooth((-b.p.z-45)/72)
      const back=bearing(-b.p.x,HOME.hole.z-b.p.z)
      wanted=(Math.PI+wrap(back-Math.PI))*u
      dist=3.35+u*5.65
      tilt=(-10-5*u)*rad
      lift=1.05+u*1.65
    } else if(g.stage==='parade') {
      wanted=Math.PI
      dist=25
      tilt=-5*rad
      lift=4
    } else if(g.stage==='forage' && f) {
      wanted=bearing(-f.n.x,-f.n.z)
      tilt=-28*rad
      dist=f.kind==='sunflower'?7.5:4.6
      lift=dist*Math.tan(-tilt)
    } else if(bell) {
      wanted=bearing(-f.n.x,-f.n.z)
      tilt=12*rad
      dist=3.95
      lift=-1.22
      if(collecting) center=frame.copy(f.p).addScaledVector(f.n,-.26)
    } else if(collecting) {
      wanted=g.landingYaw+0.74
      tilt=-6*rad
      lift=1.25
      dist=5.4
    } else {
      const to=bearing(goal.x-b.p.x,goal.z-b.p.z)
      const moving=Math.hypot(b.v.x,b.v.z)>4
      const heading=moving ? bearing(b.v.x,b.v.z) : to
      const back=Math.abs(wrap(heading-this.yaw))>2.1
      this.reverse=back ? this.reverse+dt : 0
      if(moving && back && this.reverse<0.5 && g.wrong<3) wanted=this.yaw
      else if(g.wrong>=3 || g.guided) wanted=to
      else if(moving || (s.target?.dist??0)>4) wanted=heading
      if(s.phase==='intro') {
        wanted=to
        const k=1-smooth(s.time/1.5)
        const elevation=Math.atan2(goal.y-b.p.y-4,Math.hypot(goal.x-b.p.x,goal.z-b.p.z)+11)
        tilt=-12*rad+(clamp(elevation,-28*rad,12*rad)+12*rad)*k
        dist+=5*k
        lift+=1.4*k
      }
      // 還在洞口時一律朝外看。目標在側面也先飛出去，鏡頭才慢慢轉，不會貼著樹壁一片黑。
      const out=HOME.hole.z-b.p.z
      if(Math.abs(b.p.x-HOME.hole.x)<16 && out> -6 && out<34 && Math.abs(b.p.y-HOME.hole.y)<14 &&
          Math.hypot(goal.x-HOME.hole.x,goal.z-HOME.hole.z)>40) {
        const limit=(12+95*smooth((out-10)/24))*rad
        wanted=clamp(wrap(wanted),-limit,limit)
      }
      if(g.stage==='migration') { tilt=-5*rad; lift=2.1 }
      if(g.stage==='guard'||g.stage==='wave') {
        wanted=Math.PI
        dist=g.stage==='guard'?15.4:19.4
        center=frame.copy(HOME.hole)
        center.x=s.hornet.p.x*.39
        center.y+=.25*(b.p.y-center.y)+.46*(s.hornet.p.y-center.y)
        lift=1.2
        tilt=-4*rad
      }
      if(g.stage==='ball'||g.stage==='escape') {
        wanted=Math.PI
        dist=10.65
        lift=1.3
        tilt=-9*rad
      }
      if(g.stage==='pour') {
        center=frame.copy(HOME.hole)
        center.z-=4
        wanted=Math.PI-.65
        dist=14
        tilt=-7*rad
        lift=1.75
      }
    }
    // 限制角加速度，煞車距離跟著剩餘角度縮短，反向也不會瞬間改變角速度。
    if(cut) {
      this.yaw=wanted
      this.pitch=tilt
      this.speed=this.pitchSpeed=0
      this.range=dist
      this.lift=lift
      this.pivot.copy(center)
    } else {
      const diff=wrap(wanted-this.yaw)
      const desired=clamp(diff*3.7,-75*rad,75*rad)
      this.speed+=clamp(desired-this.speed,-180*rad*dt,180*rad*dt)
      this.yaw=wrap(this.yaw+this.speed*dt)
      this.pitchSpeed+=clamp(clamp((tilt-this.pitch)*3,-32*rad,32*rad)-this.pitchSpeed,-95*rad*dt,95*rad*dt)
      this.pitch=clamp(this.pitch+this.pitchSpeed*dt,-28*rad,(wall?38:12)*rad)
      this.range+=(dist-this.range)*0.072
      this.lift+=(lift-this.lift)*0.072
      // 高速時跟著位移，不能用固定比例追主角而落後幾十公分。
      if(dancing || g.stage==='escape') this.pivot.lerp(center,0.12)
      else this.pivot.copy(center)
    }
    // 邊緣構圖往巢內移，腳下的格子仍留在畫面內。
    if(s.airflow.on) this.range=Math.max(5.78,this.range)
    if(wall && !dancing && !s.airflow.on) {
      let dx=0,dy=0
      for(let j=1;j<=10;j++) {
        const x=j*.43,y=j*.21
        if(under(s.colony,b.p.x+x,b.p.y)<0) dx-=.245
        if(under(s.colony,b.p.x-x,b.p.y)<0) dx+=.245
        if(under(s.colony,b.p.x,b.p.y+y)<0) dy-=.15
        if(under(s.colony,b.p.x,b.p.y-y)<0) dy+=.1
      }
      const k=cut?1:.18
      this.wallOffset.x+=(dx-this.wallOffset.x)*k
      this.wallOffset.y+=(dy-this.wallOffset.y)*k
      this.pivot.add(this.wallOffset)
    } else this.wallOffset.set(0,0,0)
    const x=Math.sin(this.yaw), z=-Math.cos(this.yaw)
    cam.p.copy(this.pivot)
    cam.p.x-=x*this.range
    cam.p.y+=s.airflow.on?-Math.tan(this.pitch)*this.range:this.lift
    cam.p.z-=z*this.range
    cam.look.set(cam.p.x+x*this.range,cam.p.y+Math.tan(this.pitch)*this.range,cam.p.z+z*this.range)
    if(!wall) {
      // 取水或停在矮花時退後俯看，地面高度以鏡頭自己的位置計算。
      const rise=grassTop(cam.p.x,cam.p.z)+4-cam.p.y
      if(rise>0) {
        cam.p.x-=x*rise
        cam.p.z-=z*rise
        cam.p.y=grassTop(cam.p.x,cam.p.z)+4
        cam.look.y=Math.max(b.p.y,cam.p.y-(this.range+rise)*Math.tan(28*rad))
      }
    }
    const gap=wall?1:clearance(s,b.p,cam.p)
    this.clear=cut?gap:Math.min(gap,this.clear+(1-this.clear)*.085)
    if(gap===1 && this.clear>.999) this.clear=1
    if(this.clear<1) {
      cam.p.lerp(b.p,1-this.clear)
      cam.look.lerp(b.p,1-this.clear)
      if(!wall) {
        const lift=Math.max(0,grassTop(cam.p.x,cam.p.z)+4-cam.p.y)
        cam.p.y+=lift
        cam.look.y+=lift
      }
    }
    cam.focus=cam.p.distanceTo(b.p)
  }
}
