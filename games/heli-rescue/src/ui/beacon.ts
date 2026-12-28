import { clamp, V } from '../core/math'
import type { Game } from '../game/game'

/** 使用實際鏡頭座標投影。光路與標記共用同一份取樣，永遠在 3D 場景上層。 */
export class Beacon {
  x=0; y=0; tx=0; ty=0; edge=false; angle=0; scale=1
  path=''; tail=''; opacity=1
  private right=V()
  private up=V()
  private forward=V()
  layout(g:Game,W:number,H:number,left=0,right=0,top=0,bottom=0){
    const a=g.pilot!,cam=g.cam,c=cam.position,q=cam.rotationQuaternion!,p=g.fl.pos
    const r=this.right,u=this.up,f=this.forward
    r.set(1,0,0).rotateByQuaternionToRef(q,r)
    u.set(0,1,0).rotateByQuaternionToRef(q,u)
    f.set(0,0,1).rotateByQuaternionToRef(q,f)
    const lens=H*.5/Math.tan(cam.fov*.5),t=a.target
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
    // 機身與人的大小依透視距離換算。上方空間不足時，向旁邊讓位。
    const px=p.x-c.x,py=p.y-c.y,pz=p.z-c.z
    const depth=px*f.x+py*f.y+pz*f.z
    const m=lens/Math.max(.1,depth)
    const hx=W/2+m*(px*r.x+py*r.y+pz*r.z),hy=H/2-m*(px*u.x+py*u.y+pz*u.z)
    const near=this.edge?1:clamp(Math.hypot(X-hx,Y-hy)/80)
    this.scale=.69+.31*near
    this.opacity=.58+.42*near
    const k=this.edge?Math.min(W*.5/Math.max(.1,Math.abs(dx)),H*.5/Math.max(.1,Math.abs(dy))):1
    const tip=Y-Math.max(18,1.35*lens/Math.max(.1,Z))
    const wantX=W/2+dx*k,wantY=this.edge?H/2+dy*k:tip-56*this.scale
    const bearing=Math.sin(a.bearing)
    let best=Infinity
    for(let i=0;i<39;i++){
      const j=i%13
      const offset=j ? (j%2?1:-1)*Math.ceil(j/2)*54 : 0
      let x=clamp(wantX+offset,left+65,W-right-56)
      let y=clamp(wantY+(i>=26?82:i>=13?-82:0),top+56,H-bottom-64)
      if(Math.abs(x-W/2)<131 || x>W-right-120)y=Math.max(y,top+111)
      if(y>H-bottom-182){
        if(this.edge && Math.abs(dx)>Math.abs(dy))y=H-bottom-184
        else x=clamp(x,left+208,W-right-208)
      }
      const ax=Math.abs(x-X),ay=Math.abs(y-Y)
      const target=!this.edge && ax<42*this.scale+19 && ay<52*this.scale+Math.max(17,Y-tip)
      const body=depth>.1 && Math.abs(x-hx)<m*4+42*this.scale && Math.abs(y+10*this.scale-hy)<m*2.7+42*this.scale
      const wrongSide=(x-W/2)*bearing<-4 && !this.edge
      const cost=Math.abs(x-wantX)+Math.abs(y-wantY)+(+target+ +body)*1000+(wrongSide?400:0)
      if(cost<best){best=cost;this.x=Math.round(x);this.y=Math.round(y)}
      if(cost<50)break
    }
    this.tail=this.edge?'':'M'+this.x+' '+Math.round(this.y+50*this.scale)+'L'+Math.round(X)+' '+Math.round(tip)
    // 觀景鏡頭兩端都在視野外時，仍沿出框方向導引。
    if(!path)path='M'+Math.round(W*.5)+' '+Math.round(H*.65)
    this.path=path+'L'+(this.edge ? this.x+' '+this.y : Math.round(X)+' '+Math.round(Y))
    return this
  }
  hit(x:number,y:number){
    return Math.hypot(x-this.x,y-this.y)<48 || !this.edge && Math.hypot(x-this.tx,y-this.ty)<48
  }
}
