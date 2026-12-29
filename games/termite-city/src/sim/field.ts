import {V,clamp,mix} from '../core/math'
export const BLOCK=16
export type SDF=(x:number,y:number,z:number)=>number
export type Edit={p:V,r:number,n:V,time:number,kind:number,cut:boolean,course?:boolean,trim?:number}
export function smoothMin(a:number,b:number,k:number) {
  const t=clamp(.5+.5*(b-a)/k)
  return mix(b,a,t)-k*t*(1-t)
}

/** Air is positive. Neighbouring chunks share nodes and gradients. */
export class Field {
  nx:number
  ny:number
  nz:number
  stride:number
  d:Float32Array
  wet:Float32Array
  kind:Uint8Array
  dirty=new Set<number>()
  edits:Edit[]=[]
  private normal=new V()
  constructor(sdf?:SDF,public h=2,public origin=new V(-80,-24,-80),size=new V(160,90,160)) {
    this.nx=Math.ceil(size.x/h)+1
    this.ny=Math.ceil(size.y/h)+1
    this.nz=Math.ceil(size.z/h)+1
    this.stride=this.nx*this.ny
    const count=this.stride*this.nz
    this.d=new Float32Array(count)
    this.wet=new Float32Array(count).fill(-100)
    this.kind=new Uint8Array(count)
    if (!sdf) return
    let i=0
    for (let z=0;z<this.nz;z++) {
      for (let y=0;y<this.ny;y++) {
        for (let x=0;x<this.nx;x++) {
          this.d[i++]=sdf(origin.x+x*h,origin.y+y*h,origin.z+z*h)
          if (!(x%16 || y%16 || z%16)) this.dirty.add(this.key(x,y,z))
        }
      }
    }
  }
  key(x:number,y:number,z:number) { return (x>>4)+((y>>4)<<8)+((z>>4)<<16) }
  /** Trilinear sampling at world coordinates. */
  at(x:number,y:number,z:number,data=this.d) {
    x=clamp((x-this.origin.x)/this.h,0,this.nx-1.00001)
    y=clamp((y-this.origin.y)/this.h,0,this.ny-1.00001)
    z=clamp((z-this.origin.z)/this.h,0,this.nz-1.00001)
    const a=this.nx,b=this.stride
    const i=(x|0)+(y|0)*a+(z|0)*b
    x-=x|0
    y-=y|0
    z-=z|0
    return mix(
      mix(mix(data[i],data[i+1],x),mix(data[i+a],data[i+a+1],x),y),
      mix(mix(data[i+b],data[i+b+1],x),mix(data[i+a+b],data[i+a+b+1],x),y),z)
  }
  sample(p:V) { return this.at(p.x,p.y,p.z) }
  grad(p:V,out=new V()) {
    const {x,y,z}=p
    const s=this.h*.56
    return out.set(this.at(x+s,y,z)-this.at(x-s,y,z),
      this.at(x,y+s,z)-this.at(x,y-s,z),this.at(x,y,z+s)-this.at(x,y,z-s)).unit()
  }
  settle(p:V,offset=0) {
    for (let i=0;i<12;i++) {
      const gap=offset-this.sample(p)
      if (Math.abs(gap)<.015) break
      p.add(this.grad(p,this.normal),clamp(gap,-4,4))
    }
    return p
  }
  raycast(p:V,dir:V,max=120,out=new V()) {
    out.copy(p)
    let t=0
    while (t<max) {
      const d=this.sample(out)
      if (d<.06) return out
      const step=clamp(d*.65,.05,this.h)
      out.add(dir,step)
      t+=step
    }
    return null
  }
  addMud(p:V,r:number,n:V,time=0,kind=1) {
    this.apply({p:p.clone(),r,n:n.clone(),time,kind,cut:false})
  }
  carve(p:V,r:number) {
    this.apply({p:p.clone(),r,n:new V(),time:-100,kind:0,cut:true})
  }
  /** Broad, tamped courses join the previous layer without an overhang. */
  tamp(p:V,r:number,height:number,time:number,cut=false) {
    this.apply({p:p.clone(),r,n:new V(0,height,0),time,kind:1,cut,course:true})
  }
  narrow(layer:number) {
    this.apply({p:new V(),n:new V(),r:0,time:-100,kind:0,cut:true,trim:layer})
  }
  /** Invalidate the AO and sunlight halo around the brush. */
  apply(edit:Edit) {
    const {p,n,r,time,kind,cut}=edit
    const {h,origin:o}=this
    if (edit.trim) {
      for (let z=0;z<this.nz;z++) for (let x=0;x<this.nx;x++) {
        const a=x*h+o.x,c=z*h+o.z,rad=Math.hypot(a,c)
        if (rad<21) continue
        const angle=Math.atan2(c,a)
        const radius=30-edit.trim*1.45+Math.sin(5*angle)+.55*Math.sin(9*angle)
        for (let y=0;y<this.ny;y++) {
          const i=z*this.stride+y*this.nx+x
          this.d[i]=Math.max(this.d[i],rad-radius+.16*(y*h+o.y))
          this.dirty.add(this.key(x,y,z))
        }
      }
      this.edits.push(edit)
      return
    }
    const reach=r+2*h
    const box=(v:number,m:number,count:number,pad:number)=>{
      const a=Math.max(0,Math.floor((v-m-reach-pad)/h))
      const b=Math.min(count-1,Math.ceil((v-m+reach+pad)/h))
      return [a,b]
    }
    const ranges=(pad:number)=>[box(p.x,o.x,this.nx,pad),box(p.y,o.y,this.ny,pad),box(p.z,o.z,this.nz,pad)]
    const [X,Y,Z]=ranges(12)
    for (let k=Z[0]>>4;k<=Z[1]>>4;k++)
      for (let j=Y[0]>>4;j<=Y[1]>>4;j++)
        for (let l=X[0]>>4;l<=X[1]>>4;l++) this.dirty.add(l+(j<<8)+(k<<16))
    const [A,B,C]=ranges(0)
    for (let z=C[0];z<=C[1];z++) {
      for (let y=B[0];y<=B[1];y++) {
        for (let x=A[0];x<=A[1];x++) {
          const i=x+y*this.nx+z*this.stride
          const a=x*h+o.x-p.x,b=y*h+o.y-p.y,c=z*h+o.z-p.z
          if (edit.course) {
            const w=Math.max(0,1-(a*a+c*c)/(r*r))
            if (!w || Math.abs(b)>r) continue
            const surface=b-n.y*w*w
            const next=cut?Math.max(this.d[i],surface):Math.min(this.d[i],surface)
            if (next!==this.d[i]) {
              this.d[i]=next
              this.kind[i]=kind
              this.wet[i]=time
            }
            continue
          }
          const height=a*n.x+b*n.y+c*n.z
          const brush=Math.sqrt(a*a+b*b+c*c+.65*height*height)-r+.24*Math.sin(i*37.31)
          if (brush>h*1.6) continue
          const old=this.d[i]
          this.d[i]=cut ? -smoothMin(-old,brush,1.2) : smoothMin(old,brush,1.4)
          if (this.d[i]===old) continue
          this.kind[i]=kind
          this.wet[i]=time
        }
      }
    }
    this.edits.push(edit)
  }
}
