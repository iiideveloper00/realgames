export const clamp = (x:number,a=0,b=1) => Math.max(a,Math.min(b,x))
export const mix = (a:number,b:number,t:number) => a+(b-a)*t
export const tau = Math.PI*2
export function rng(seed:number) {
  return () => {
    seed = Math.imul(seed,1664525)+1013904223 | 0
    return (seed>>>0)/4294967296
  }
}

/** Mutable vectors keep the simulation independent of the renderer. */
export class V {
  constructor(public x=0,public y=0,public z=0) {}
  set(x:number,y:number,z:number) {
    this.x=x
    this.y=y
    this.z=z
    return this
  }
  copy(v:V) { return this.set(v.x,v.y,v.z) }
  clone() { return new V(this.x,this.y,this.z) }
  add(v:V,t=1) { return this.set(this.x+v.x*t,this.y+v.y*t,this.z+v.z*t) }
  mul(t:number) { return this.set(this.x*t,this.y*t,this.z*t) }
  dot(v:V) { return this.x*v.x+this.y*v.y+this.z*v.z }
  cross(a:V,b:V) {
    return this.set(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x)
  }
  len() { return Math.sqrt(this.dot(this)) }
  unit() { return this.mul(1/(this.len()||1)) }
  plane(n:V) { return this.add(n,-this.dot(n)) }
  dist(v:V) { return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z) }
  toward(v:V,t:number) { return this.mul(1-t).add(v,t) }
}
