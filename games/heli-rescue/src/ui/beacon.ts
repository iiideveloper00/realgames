import { clamp, V } from '../core/math'
import type { Game } from '../game/game'

/** 使用實際鏡頭座標投影。光路與標記共用同一份取樣，永遠在 3D 場景上層。 */
export class Beacon {
  x=0; y=0; tx=0; ty=0; edge=false; angle=0; scale=1
  path=''; compact=false
  private lastPos=V()
  private heading=0
  private lifting=false
  private remaining=0
  private view=''
  private right=V()
  private up=V()
  private forward=V()
  layout(g:Game,W:number,H:number,left=0,right=0,top=0,bottom=0,dt=0){
    const a=g.pilot!,cam=g.cam,c=cam.position,q=cam.rotationQuaternion!,p=g.fl.pos
    const r=this.right,u=this.up,f=this.forward
    r.set(1,0,0).rotateByQuaternionToRef(q,r)
    u.set(0,1,0).rotateByQuaternionToRef(q,u)
    f.set(0,0,1).rotateByQuaternionToRef(q,f)
    const lens=H*.5/Math.tan(cam.fov*.5),t=a.marker
    let path='',X=0,Y=0,Z=0
    // 前方空域越近取樣越密，飛過的點自然消失。
    for(let i=0;i<=10;i++){
      const k=(i/10)**2,x=p.x+(t.x-p.x)*k,z=p.z+(t.z-p.z)*k
      const floor=i && i<10 && a.distance>30 ? a.clearance(x,z)-4 : -Infinity
      const y=Math.max(floor,p.y-2+(t.y-p.y+2)*k)
      const dx=x-c.x,dz=z-c.z,dy=y-c.y
      Z=dx*f.x+dy*f.y+dz*f.z
      const l=lens/Math.max(.1,Z)
      X=W/2+(dx*r.x+dy*r.y+dz*r.z)*l
      Y=H/2-(dx*u.x+dy*u.y+dz*u.z)*l
      if(Z>.1 && X>-W && X<2*W && Y>-H && Y<2*H)path+=(path?'L':'M')+Math.round(X)+' '+Math.round(Y)
    }
    this.tx=X;this.ty=Y
    const dx=X-W/2,dy=Y-H/2
    this.edge=Z<=0 || X<0 || X>W || Y<0 || Y>H
    this.angle=Math.atan2(dy,dx)
    // 機身與人的大小依透視距離換算。只沿目標的垂直線避讓。
    const px=p.x-c.x,py=p.y-c.y,pz=p.z-c.z
    const depth=px*f.x+py*f.y+pz*f.z
    const m=lens/Math.max(.1,depth)
    const hx=W/2+m*(px*r.x+py*r.y+pz*r.z),hy=H/2-m*(px*u.x+py*u.y+pz*u.z)
    const scale=H<=355?.84:1
    const k=this.edge?Math.min(W*.5/Math.max(.1,Math.abs(dx)),H*.5/Math.max(.1,Math.abs(dy))):1
    const x=clamp(W/2+dx*k,left+12,W-right-12)
    // 步驟列 top 20 + 高 48 + 間隔 12。右上另留暫停鍵。
    const ceiling=top+(x>W-right-120?88:80)
    const floor=H-bottom-(x<left+195 || x>W-right-195?158:8)
    const tip=this.edge?H/2+dy*k:Y-Math.max(18,1.35*lens/Z)
    const view=[W,H,a.overhead].join('/')
    const follow=dt>0 && this.view===view
    // 圓牌上緣 -25，距離與向下的尖端到 +64。放不下就只留箭頭。
    const head=25*scale,foot=64*scale
    const inColumn=depth>.1 && Math.abs(x-hx)<4*m+40*scale
    const bodyTop=hy-2.7*m,bodyBottom=hy+2.7*m
    let y=Math.min(floor-foot,tip-(this.edge?0:foot))
    const lift=inColumn && y-head<bodyBottom && y+foot>bodyTop
    if(lift)y=bodyTop-foot
    if(!follow || lift!==this.lifting)this.remaining=follow?.2:0
    this.lifting=lift
    const small=x<left+42 || x>W-right-42 || y<ceiling+head+(follow && this.compact?3:0)
    y=clamp(y,ceiling+10,floor-10)
    if(follow){
      // 懸停時抑制波浪和鏡頭微動；飛行中只平滑升降，不拖慢橫向追蹤。
      const still=Math.hypot(p.x-this.lastPos.x,p.y-this.lastPos.y,p.z-this.lastPos.z)<.001 && Math.abs(g.fl.heading-this.heading)<.0001
      const rate=still?Math.min(1,4*dt/(Math.hypot(x-this.x,y-this.y)||1)):1
      this.x+=(x-this.x)*rate
      this.y+=(y-this.y)*Math.min(rate,dt/Math.max(dt,this.remaining))
      this.remaining=Math.max(0,this.remaining-dt)
    }else {this.x=x;this.y=y}
    // 抬升、放回途中仍然相交時，避免整張圓牌掃過機身。
    this.compact=small || this.y-head<ceiling || this.y+foot>floor ||
      (!this.edge && this.y+foot>tip+.5) || (inColumn && this.y-head<bodyBottom && this.y+foot>bodyTop+.5)
    // 目標就在機腹下，圓牌縮成箭頭時也要避開機身。光圈仍釘在落點上。
    if(this.compact && inColumn && a.distance<12 && this.y>bodyTop-10 && this.y<bodyBottom+10){
      if(bodyBottom+10<=floor-10 && bodyBottom+10<Y)this.y=bodyBottom+10
      else if(bodyTop-10>=ceiling+10)this.y=bodyTop-10
    }
    this.scale=this.compact?1:scale
    this.lastPos.copyFrom(p);this.heading=g.fl.heading;this.view=view
    // 觀景鏡頭兩端都在視野外時，仍沿出框方向導引。
    if(!path)path='M'+Math.round(W*.5)+' '+Math.round(H*.65)
    this.path=path+'L'+Math.round(this.edge?this.x:X)+' '+Math.round(this.edge?this.y:Y)
    return this
  }
  hit(x:number,y:number){
    return Math.hypot(x-this.x,y-this.y)<48 || !this.edge && Math.hypot(x-this.tx,y-this.ty)<48
  }
}
