import {rng,V} from '../core/math'
import {Field} from './field'
import {Walker} from './walker'
import {source} from './rooms'

type Mode='roam'|'touch'|'fetch'|'carry'|'stick'|'rest'|'retreat'|'line'
export class WorkerAnt extends Walker {
  mode:Mode='roam'
  timer=0
  dest=new V()
  hauling=false
  job=false
}
const delta=new V(),push=new V()
export class Colony {
  ants:WorkerAnt[]=[]
  random=rng(129)
  constructor(public field:Field) {
    for (let i=0;i<12;i++) {
      const p=new V(-29+(i%6)*10,3,8+Math.floor(i/6)*10)
      const ant=new WorkerAnt(p,field)
      ant.size=.76+.18*this.random()
      ant.tint=.85+.3*this.random()
      ant.timer=i*.21
      ant.dest.copy(ant.p)
      this.ants.push(ant)
    }
  }
  /** Each courier has a real surface position, even during a rush. */
  tick(dt:number,hero:Walker,finished=false) {
    for (const a of this.ants) {
      a.timer-=dt
      if (finished) a.mode='rest'
      if (a.mode==='rest' || a.job) continue
      if (!a.job && a.timer<=0) {
        if (a.mode==='fetch' && a.p.dist(a.dest)>4) {
          a.timer=1
        } else if (a.mode==='fetch') {
          a.mode='carry'
          a.hauling=true
          a.dest.set(11+this.random()*12,9,this.random()*13-7)
          a.timer=9
        } else if (!a.hauling && this.random()<.55) {
          a.mode='fetch'
          a.dest.copy(source)
          a.timer=9
        } else {
          a.mode='roam'
          a.dest.set(this.random()*54-27,1,this.random()*20)
          a.timer=3+this.random()*5
        }
        this.field.settle(a.dest)
      }
      delta.copy(a.dest).add(a.p,-1)
      const dist=delta.len()
      if (dist<4 && a.mode==='fetch') a.timer=0
      if (a.mode==='touch' || a.mode==='stick' || dist<1) delta.mul(0)
      else delta.unit()
      for (let i=-1;i<this.ants.length;i++) {
        const other=i<0?hero:this.ants[i]
        if (other===a) continue
        push.copy(a.p).add(other.p,-1)
        const d=push.len(),reach=i<0?7:5.4
        if (d<reach && d>.001) {
          delta.add(push,(reach-d)/(d*2.4))
          if (!a.job && a.mode==='roam' && d>5 && i>=0) {
            a.mode='touch'
            a.timer=.6
            a.f.copy(push).mul(-1).unit()
          }
        }
      }
      if (delta.len()>.05) a.walk(delta,Math.min(1,delta.len())*dt*4.4)
    }
  }
  command(mode:'retreat'|'line'|'rest',point:V) {
    this.ants.forEach((a,i)=>{
      a.mode=mode
      a.timer=4
      a.dest.copy(point)
      if (mode==='line') a.dest.z+=i*6
      if (mode==='retreat') a.dest.copy(a.p).mul(2).add(point,-1)
    })
  }
}
