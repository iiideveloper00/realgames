import * as T from 'three'
import { V } from './mesh'
import { HOME } from '../game/field'

// 洞口有翻起的樹皮與木瘤，圓柱半徑不足以決定落腳點。只索引老樹正面的樹皮，
// 依高度分桶；守衛的 x、y 不動，波浪抬尾時沿用上次求出的接觸面。
type Face={a:T.Vector3;b:T.Vector3;c:T.Vector3;n:T.Vector3}
export class BarkContacts {
  private rows=new Map<number,Face[]>()
  private feet:{x:number;y:number;z:number;n:T.Vector3}[]=[]
  private origin=V()
  private up=V(0,1,0)
  private correction=new T.Quaternion()
  private sampled=false
  private index(root:T.Object3D){
    const H=HOME.hole.y
    for(const o of root.children){
      if(!(o instanceof T.Mesh)||o instanceof T.InstancedMesh)continue
      const g=o.geometry,part=g.attributes.part,p=g.attributes.position,ix=g.index
      if(!part||!ix||part.getX(0)!==14)continue
      for(let j=0;j<ix.count;j+=3){
        const i=ix.getX(j)
        if((part.getX(i)!==4&&part.getX(i)!==14)||p.getZ(i)>-20||Math.abs(p.getX(i))>23||Math.abs(p.getY(i)-H)>48)continue
        const a=V().fromBufferAttribute(p,i),b=V().fromBufferAttribute(p,ix.getX(j+1)),c=V().fromBufferAttribute(p,ix.getX(j+2))
        const lo=Math.max(H-19,Math.floor(Math.min(a.y,b.y,c.y))),hi=Math.min(H+19,Math.floor(Math.max(a.y,b.y,c.y)))
        if(lo>hi)continue
        const n=T.Triangle.getNormal(a,b,c,V())
        if(Math.abs(n.z)<.001)continue
        if(n.z>0)n.negate()
        const face={a,b,c,n}
        for(let y=lo;y<=hi;y++){
          if(!this.rows.has(y))this.rows.set(y,[])
          this.rows.get(y)!.push(face)
        }
      }
    }
    this.sampled=true
  }
  fit(group:T.Group,i:number,x:number,y:number,z:number,q:T.Quaternion){
    if(!this.sampled){
      let root:T.Object3D=group
      while(root.parent)root=root.parent
      if(!(root instanceof T.Scene))return z
      this.index(root)
    }
    let foot=this.feet[i]
    if(!foot||foot.x!==x||foot.y!==y){
      foot=this.feet[i]={x,y,z:Infinity,n:V()}
      for(const {a,b,c,n} of this.rows.get(Math.floor(y))??[]){
        const dx=x-a.x,dy=y-a.y,ux=b.x-a.x,uy=b.y-a.y,vx=c.x-a.x,vy=c.y-a.y
        const det=ux*vy-uy*vx,u=(dx*vy-dy*vx)/det,v=(dy*ux-dx*uy)/det
        if(u<0||v<0||u+v>1)continue
        const depth=a.z+u*(b.z-a.z)+v*(c.z-a.z)
        if(depth<foot.z){foot.z=depth;foot.n.copy(n)}
      }
    }
    if(!Number.isFinite(foot.z))return z
    q.premultiply(this.correction.setFromUnitVectors(this.origin.copy(this.up).applyQuaternion(q).normalize(),foot.n))
    return foot.z-.024
  }
}
