import { V, hyp, clamp } from '../core/math'
import { groundH, obst, terrainRevision, water, wet } from '../world/sdf'
import { onPad } from '../world/pot'
import { MAP, PITS, PLAY_R, honeyStem } from '../world/layout'
import type { Vector3 } from 'three'

// 只在換目標或偏離路線時找路。格子通行性跨次重用，搭橋後失效。
const width=103, size=width*width, step=8
const cell=(x:number,z:number)=>Math.round(x/step)+51+(Math.round(z/step)+51)*width
const X=(i:number)=>(i%width-51)*step, Z=(i:number)=>(Math.floor(i/width)-51)*step
const offsets=[1,-1,width,-width,width+1,width-1,1-width,-width-1]
export class Path {
  points:Vector3[]=[]
  private terrain=-1
  private free=new Int8Array(size)
  private prev=new Int16Array(size)
  private queue=new Int16Array(size)
  private end=V()
  private origin=V()
  private next=0
  length=0
  reset(){this.points.length=0;this.terrain=-1}
  private clear(x:number,z:number,margin=0){
    if(x*x+z*z>PLAY_R*PLAY_R || wet(x,z)<1) return false
    // 橋邊保留一隻工蟻的寬度，避免平滑時提前斜切進水裡。
    if(water.on&&Math.abs(x-water.cx(z))<water.hw(z)+3){
      let deck=false
      for(const b of water.bridges){
        const dx=b.bx-b.ax,dz=b.bz-b.az
        const u=clamp(((x-b.ax)*dx+(z-b.az)*dz)/(dx*dx+dz*dz),0,1)
        if(hyp(x-b.ax-u*dx,z-b.az-u*dz)<5.8){deck=true;break}
      }
      if(!deck)return false
    }
    for(const p of PITS) if((p.x-x)**2+(p.z-z)**2<(p.r+6)**2)return false
    // 牧場葉面能走，葉片下方的實心幾何不應切斷兩岸的路。
    if(MAP.id==='pot'&&onPad(x,z,10))return true
    return obst(x,groundH(x,z)+2,z)>2+margin
  }
  private line(a:Vector3,b:Vector3,margin=0){
    const n=Math.ceil(hyp(a.x-b.x,a.z-b.z)/3)
    for(let i=1;i<n;i++)if(!this.clear(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,margin))return false
    return true
  }
  private find(a:Vector3,b:Vector3,margin:number){
    const list=this.points
    list.length=0
    if(!this.line(a,b,margin)){
      const {prev,queue,free}=this
      const start=cell(a.x,a.z)
      prev.fill(-1); prev[start]=start; queue[0]=start
      let best=start, d=Infinity, count=1
      for(let k=0;k<count;k++){
        const i=queue[k], dist=(X(i)-b.x)**2+(Z(i)-b.z)**2
        if(dist<d){best=i;d=dist;if(d<64)break}
        for(const off of offsets){
          const j=i+off
          if(prev[j]!==-1)continue
          if(!free[j])free[j]=this.clear(X(j),Z(j))?1:-1
          if(free[j]<0)continue
          prev[j]=i;queue[count++]=j
        }
      }
      for(let j=best;j!==start;j=prev[j]){
        const x=X(j),z=Z(j)
        list.push(V(x,groundH(x,z)+1.6,z))
      }
      list.reverse()
    }
    list.push(b);this.next=0
    this.end.copy(b);this.origin.copy(a)
  }
  update(a:Vector3,b:Vector3,air=false,margin=0){
    if(this.terrain!==terrainRevision){this.terrain=terrainRevision;this.free.fill(0);this.points.length=0}
    const list=this.points
    if(air){list.length=0;list.push(b);this.next=0;this.end.copy(b)}
    else if(!list.length||this.end.distanceToSquared(b)>81||this.origin.distanceToSquared(a)>1&&!this.line(a,list[this.next],margin))this.find(a,b,margin)
    this.origin.copy(a)
    list[list.length-1]=b
    while(this.next<list.length-1 && (hyp(a.x-list[this.next].x,a.z-list[this.next].z)<6 || this.line(a,list[this.next+1],margin)))this.next++
    if(this.next){list.splice(0,this.next);this.next=0;this.origin.copy(a)}
    this.length=0
    let last=a
    for(const p of list){this.length+=last.distanceTo(p);last=p}
    return list[0]
  }
  stem(a:Vector3,b:Vector3,attached:boolean){
    const pts=honeyStem.pts
    this.points.length=0
    if(!attached)this.points.push(pts[1])
    for(let i=2;i<pts.length&&pts[i].y<b.y;i++)if(pts[i].y>a.y+1)this.points.push(pts[i])
    this.points.push(b)
    this.length=0
    let last=a
    for(const q of this.points){this.length+=q.distanceTo(last);last=q}
    this.end.copy(b)
    return this.points[0]
  }
  sample(a:Vector3,f:number,out:Vector3){
    let dist=this.length*clamp(f,0,1)
    for(const p of this.points){
      const len=a.distanceTo(p)
      if(len>=dist)return out.copy(a).lerp(p,dist/(len||1))
      dist-=len;a=p
    }
    return out.copy(a)
  }
}
