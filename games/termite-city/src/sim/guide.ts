import {V,clamp} from '../core/math'
import {Field} from './field'
import type {Save} from './save'

export type Action='scoop'|'stick'|'dig'|'bang'|'guard'|'fly'
export type Goal={p:V,r:number,icon:Action,lesson?:string}
const probe=new V()
/** Check both headroom and continuity on a short segment. */
export function clear(f:Field,a:V,b:V) {
  const steps=Math.ceil(a.dist(b)/.8)
  for (let i=1;i<steps;i++) {
    const gap=f.sample(probe.copy(a).toward(b,i/steps))
    if (gap<-.08 || gap>3) return false
  }
  return true
}

/** Try a draped direct path. Around corners search the connected surface,
 * hashing in three dimensions so floor and ceiling never share a node. */
export function route(f:Field,start:V,end:V,minSpacing=0) {
  const a=f.settle(start.clone(),.65)
  const b=f.settle(end.clone(),.65)
  const points=[a]
  const steps=Math.max(1,Math.ceil(a.dist(b)/1.7))
  for (let i=1;i<=steps;i++) {
    const p=f.settle(a.clone().toward(b,i/steps),.65)
    const last=points[points.length-1]
    const span=p.dist(last)
    if (i<steps && span<minSpacing) continue
    if (span>4 || !clear(f,last,p)) break
    points.push(p)
    if (i===steps) return points
  }
  const queue=[a],parent=[-1]
  const seen=new Set<number>()
  const normal=new V(),axis=new V(),side=new V()
  // Expand the closest frontier point first. This avoids flooding the entire
  // chamber for each courier walking from the floor onto the vault.
  const frontier=[0]
  const score=[a.dist(b)]
  for (let steps=0;frontier.length && steps<12000;steps++) {
    const i=frontier.pop()!
    const p=queue[i]
    if (p.dist(b)<3.5 && clear(f,p,b)) {
      const path=[b]
      for (let j=i;j>=0;j=parent[j]) path.push(queue[j])
      return path.reverse()
    }
    f.grad(p,normal)
    side.set(0,1,0)
    if (Math.abs(normal.y)>.8) side.set(1,0,0)
    axis.cross(normal,side).unit()
    side.cross(normal,axis)
    for (let j=0;j<8;j++) {
      const t=j*Math.PI/4
      const q=f.settle(p.clone().add(axis,2.5*Math.cos(t)).add(side,2.5*Math.sin(t)),.65)
      const key=Math.round(q.x/2)+256*Math.round(q.y/2)+65536*Math.round(q.z/2)
      if (seen.has(key) || q.dist(p)>4 || !clear(f,p,q)) continue
      seen.add(key)
      parent.push(i)
      let lo=0,hi=frontier.length
      const value=q.dist(b)
      while (lo<hi) {
        const mid=(lo+hi)>>1
        if (score[frontier[mid]]>value) lo=mid+1
        else hi=mid
      }
      frontier.splice(lo,0,queue.length)
      score.push(value)
      queue.push(q)
    }
  }
  return points
}

export class Guide {
  path:V[]=[]
  trace=route
  idle=0
  away=0
  distance=Infinity
  wrong=0
  demo=true
  assisting=false
  private prompt=0
  private best=Infinity
  private from=new V(1000)
  private last?:Goal
  private arrived=false
  constructor(public save:Save) {}
  resetPath() { this.from.set(1000,0,0) }
  reset() {
    this.idle=this.away=this.wrong=0
    this.best=this.distance=Infinity
    this.last=undefined
    this.assisting=false
  }
  /** Assistance never sets learned flags. Active wrong input counts as idle. */
  update(f:Field,p:V,g:Goal,dt:number) {
    const d=p.dist(g.p)
    const near=d<=g.r
    const newStep=this.last!==g || this.arrived!==near
    this.prompt=Math.max(0,this.prompt-dt)
    if (newStep) {
      this.prompt=1.25
      this.reset()
      this.arrived=near
    }
    if (d<this.best-.45 && !near) {
      this.best=d
      this.idle=0
    }
    this.idle+=dt
    this.away=d>this.distance+.002 ? this.away+dt : Math.max(0,this.away-dt*.5)
    this.distance=d
    const known=this.save.learned[near?g.lesson??g.icon:'move']
    this.demo=this.prompt>0 || !known || this.idle>=3 || this.wrong>=2 || this.away>=3
    if (this.last!==g || p.dist(this.from)>1.35) {
      this.path=this.trace(f,p,g.p)
      this.from.copy(p)
      this.last=g
    }
    if (this.path.length) f.settle(this.path[0].copy(p),.65)
    return near
  }
  help(near:boolean,icon:string) {
    if (!this.save.help) return this.idle>20.000001
    const known=this.save.learned[near?icon:'move']
    return known ? this.idle>=(near?10:6) : this.idle>20.000001
  }
}
