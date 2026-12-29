import {V,clamp} from '../core/math'
import {Field,BLOCK} from '../sim/field'

export interface Chunk {
  key:number
  vertices:Float32Array
  indices:Uint16Array
}
const cell=new Int32Array(17**3)
// Per-worker scratch space. Only exact-size slices cross the message port.
const packed=new Float32Array(17**3*10)
const triangles=new Uint16Array(16**3*18)
const densities=new Float32Array(8)
const p=new V(),n=new V(),side=new V()
const up=new V(0,1,0),east=new V(1,0,0)

/** Each edge belongs to the block containing its lower node. The one-cell
 * skirt uses the same world-space operations on both sides of a seam. */
export function mesh(f:Field,key:number):Chunk {
  const ox=(key&255)*BLOCK,oy=((key>>8)&255)*BLOCK,oz=(key>>16)*BLOCK
  const endX=Math.min(ox+16,f.nx-1)
  const endY=Math.min(oy+16,f.ny-1)
  const endZ=Math.min(oz+16,f.nz-1)
  let cursor=0,faces=0
  const stride=[1,17,289]
  const corner=[0,1,f.nx,f.nx+1,f.stride,f.stride+1,f.stride+f.nx,f.stride+f.nx+1]
  const d=f.d
  cell.fill(-1)
  for (let z=Math.max(0,oz-1);z<endZ;z++) {
    for (let y=Math.max(0,oy-1);y<endY;y++) {
      for (let x=Math.max(0,ox-1);x<endX;x++) {
        const base=x+y*f.nx+z*f.stride
        let mask=0
        for (let i=0;i<8;i++) {
          const v=d[base+corner[i]]
          densities[i]=v
          if (v<0) mask|=1<<i
        }
        if (!mask || mask===255) continue
        let sx=0,sy=0,sz=0,count=0,wet=-100,kind=0
        for (let i=0;i<8;i++) {
          const node=base+corner[i]
          if (f.wet[node]>wet) {
            wet=f.wet[node]
            kind=f.kind[node]
          }
          for (let bit=1;bit<=4;bit*=2) {
            if ((i&bit) || (densities[i]<0)===(densities[i+bit]<0)) continue
            const t=densities[i]/(densities[i]-densities[i+bit])
            sx+=bit===1?t:i&1
            sy+=bit===2?t:(i>>1)&1
            sz+=bit===4?t:i>>2
            count++
          }
        }
        p.set(x+sx/count,y+sy/count,z+sz/count).mul(f.h).add(f.origin)
        f.grad(p,n)
        side.cross(n,Math.abs(n.y)>.8?east:up).unit()
        let shade=0,thick=0
        for (let j=1;j<=4;j++) {
          const s=j*2
          const a=j===1?0:(j%2?-.6:.6)*s
          const space=f.at(p.x+n.x*s+side.x*a,p.y+n.y*s+side.y*a,p.z+n.z*s+side.z*a)
          shade+=clamp(1-space/s)
          if (f.at(p.x,p.y+j*2.5,p.z+j*.72)<0) thick+=.25
        }
        const k=x-ox+1+17*(y-oy+1)+289*(z-oz+1)
        const id=cell[k]=cursor/10
        packed[cursor++]=p.x
        packed[cursor++]=p.y
        packed[cursor++]=p.z
        packed[cursor++]=n.x
        packed[cursor++]=n.y
        packed[cursor++]=n.z
        packed[cursor++]=1-.65*shade/4
        packed[cursor++]=thick
        packed[cursor++]=wet
        packed[cursor++]=kind
        if (x<ox || y<oy || z<oz) continue
        for (let axis=0;axis<3;axis++) {
          if ((densities[0]<0)===(densities[1<<axis]<0)) continue
          const u=stride[(axis+1)%3],v=stride[(axis+2)%3]
          const a=cell[k-u],b=cell[k-u-v],c=cell[k-v]
          if (Math.min(a,b,c)<0) continue
          triangles[faces++]=id
          triangles[faces++]=mask&1?a:c
          triangles[faces++]=b
          triangles[faces++]=id
          triangles[faces++]=b
          triangles[faces++]=mask&1?c:a
        }
      }
    }
  }
  return {key,vertices:packed.slice(0,cursor),indices:triangles.slice(0,faces)}
}
