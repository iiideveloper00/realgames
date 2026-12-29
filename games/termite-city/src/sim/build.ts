import {V,clamp,tau} from '../core/math'
import {Field} from './field'
import {Colony,WorkerAnt} from './colony'
import {breach} from './rooms'
import {route} from './guide'
import type {Bite} from './save'

type Node={p:V,r:number}
type Delivery=Node & {ant:WorkerAnt,path:V[],index:number,duration:number,age:number}
const down=new V(0,-1,0)
const dir=new V()
const old=new V()
const foot=new V()

/** Two concentric courses, then a keystone. The approach selects the seam. */
export function blueprint(bite:Bite) {
  const nodes:Node[]=[]
  for (const [count,radius] of [[12,7.8],[7,4],[1,0]]) {
    for (let i=0;i<count;i++) {
      const angle=bite.angle+tau*i/count
      const y=35.8-radius*.17+.25*Math.sin(angle*3)+clamp((bite.height-9)*.07,-.5,.5)
      nodes.push({p:new V(9+radius*Math.cos(angle),y,-9+radius*Math.sin(angle)),r:3.65})
    }
  }
  return nodes
}

export class Builder {
  queue:Delivery[]=[]
  wait=0
  placed=0
  round=0
  onMud=(p:V)=>{}
  constructor(public field:Field,public colony:Colony) {}
  /** Select unfilled controls near the new mark, preferring the outer rim. */
  start(b:Bite,round:number,time:number,replay=false) {
    this.round=round
    const point=new V(b.x,b.y,b.z)
    this.field.addMud(point,3,this.field.grad(point),time)
    const nodes=blueprint(b)
    const ants=this.colony.ants.slice()
    const count=[2,6,12][round]
    for (let i=0;i<count;i++) {
      let best=Infinity,pick=0
      for (let j=0;j<nodes.length;j++) {
        const q=nodes[j].p
        const score=q.dist(point)-q.dist(breach)*3+Math.max(0,-this.field.sample(q)-.7)*45
        if (score<best) {
          pick=j
          best=score
        }
      }
      const node=nodes.splice(pick,1)[0]
      point.copy(node.p)
      if (replay) {
        this.deposit(node,time)
        continue
      }
      ants.sort((a,c)=>a.p.dist(point)-c.p.dist(point))
      const ant=ants.shift()!
      ant.job=ant.hauling=true
      ant.mode='carry'
      const lip=point.clone().add(breach,-1)
      lip.y=0
      lip.unit().mul(10).add(breach)
      lip.y=33
      this.field.settle(lip)
      this.queue.push({...node,ant,path:[],index:0,duration:1.52+.19*i,age:0})
      ant.dest.copy(lip)
    }
    this.wait=1.65
    if (replay && round===2) this.seal(time)
  }
  private deposit(node:Node,time:number) {
    this.field.addMud(node.p,node.r,down,time)
    this.onMud(node.p)
    this.placed++
  }
  private seal(time:number) {
    // Validate the whole solar aperture, including holes between courses.
    for (let x=-11;x<=11;x+=2) for (let z=-11;z<=11;z+=2) {
      // Test lattice corners, so bilinear interpolation cannot leave a slit.
      if (x*x+z*z>122) continue
      const p=new V(9+x,36,-9+z)
      if (this.field.sample(p)>-.55) this.field.addMud(p,3.1,down,time)
    }
  }
  /** Couriers follow a connected surface. A late carrier sprints the final stretch. */
  tick(dt:number,time:number) {
    if (!this.queue.length) return
    this.wait-=dt
    for (let i=0;i<this.queue.length;i++) {
      const job=this.queue[i]
      const a=job.ant
      if (!job.path.length) {
        job.path=route(this.field,a.p,a.dest)
        break
      }
      job.age+=dt
      const path=job.path
      const u=clamp(job.age/job.duration)*(path.length-1)
      job.index=Math.floor(u)
      old.copy(a.p)
      if (job.index<path.length-1) {
        foot.copy(path[job.index]).toward(path[job.index+1],u-job.index)
        a.place(foot)
      } else if (a.p.dist(job.p)>4.5) {
        // The previous carrier just created more walkable surface.
        dir.copy(job.p).add(a.p,-1).plane(a.n).unit()
        foot.copy(a.p).add(dir,Math.min(1.1,a.p.dist(job.p)-4))
        a.place(foot)
      }
      dir.copy(a.p).add(old,-1)
      a.phase+=dir.len()/a.size
      if (dir.len()>.02) a.f.toward(dir.unit(),.38).plane(a.n).unit()
      if (i===0 && this.wait<=0) {
        // Reach over the lip with the mandibles. Reproject onto the fresh course.
        if (a.p.dist(job.p)>5.8) {
          // Extend from the mandibles on the near side of a deep gap.
          dir.copy(job.p).add(a.p,-1).unit()
          job.p.copy(a.p).add(dir,4.6)
        }
        a.f.copy(job.p).add(a.p,-1).plane(a.n).unit()
        if (a.f.len()<.5) a.f.set(1,0,0)
        this.deposit(job,time)
        a.place(a.p)
        a.mode='stick'
        a.job=a.hauling=false
        a.timer=.45
        this.queue.shift()
        this.wait=.19
        if (!this.queue.length && this.round===2) this.seal(time)
        break
      }
    }
  }
}
