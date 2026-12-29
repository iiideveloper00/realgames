import {V,clamp} from '../core/math'
import {Field} from './field'

const dir=new V(),right=new V(),old=new V(),normal=new V()
const viewX=new V(),viewY=new V()
/** Project the two real screen axes, including camera roll on walls. */
export function screenDir(out:V,x:number,y:number,r:V,u:V,n:V) {
  viewX.copy(r).plane(n).unit()
  viewY.copy(u).plane(n).unit()
  return out.copy(viewX).mul(x).add(viewY,y).unit()
}
export class Walker {
  n=new V(0,1,0)
  f=new V(0,0,-1)
  phase=0
  turn=0
  size=1
  tint=1
  private safe:V
  constructor(public p:V,public field:Field) {
    this.place(p)
    this.safe=this.p.clone()
  }
  place(p:V) {
    this.field.settle(this.p.copy(p))
    this.field.grad(this.p,this.n)
    this.f.plane(this.n).unit()
  }
  /** Resolve a tangent step against the same field that generated the mesh. */
  walk(direction:V,distance:number) {
    old.copy(this.p)
    dir.copy(direction).plane(this.n).unit()
    this.p.add(dir,distance)
    const field=this.field
    field.settle(this.p)
    if (!(Math.abs(field.sample(this.p))<.35 && this.p.y<(field.origin.y+(field.ny-1)*field.h-14) && this.p.dist(old)<distance+2)) {
      this.place(this.safe)
      return
    }
    field.grad(this.p,normal)
    this.n.toward(normal,.45).unit()
    if (this.n.y>.65) this.safe.copy(this.p)
    right.cross(this.n,this.f).unit()
    const angle=Math.atan2(dir.dot(right),dir.dot(this.f))
    const step=clamp(angle,-.14,.14)
    this.f.mul(Math.cos(step)).add(right,Math.sin(step)).plane(this.n).unit()
    this.turn+=(step*3-this.turn)*.22
    this.phase+=old.dist(this.p)/this.size
  }
}
