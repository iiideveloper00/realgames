import {V,clamp,tau} from '../../core/math'
import {Walker,screenDir} from '../walker'
import {Guide,Goal} from '../guide'
import {Colony,WorkerAnt} from '../colony'
import {award,Bite,Save,Day,buildDay} from '../save'
import type {Input,EventName,Level} from '../level'
import {arc,course,gap,polar,ramp,pitch,siteField,up,vents} from './sites'

const delta=new V(),aim=new V(),motion=new V(),old=new V()
type Relay={p:V,r:number,at:number,ant:WorkerAnt}
export class Works implements Level {
  field
  hero
  colony
  guide
  build={queue:[]}
  preview=''
  lastChip?:V
  chipAt=-10
  goal!:Goal
  steps:string[]
  step=0
  time=0
  count=0
  mouth=0
  repair=-1
  near=false
  moving=false
  acting=0
  finish=0
  done=false
  stars=0
  successes=0
  progress=0
  auto=false
  lift=0
  quake=0
  surge=-10
  stock=9
  heading=0
  source:V
  marks:Bite[]=[]
  blooms:{p:V,time:number}[]=[]
  relay:Relay[]=[]
  private tapped=false
  private manual=false
  private pushed=false
  climbing=false
  private recovery=0
  private initialized=0
  private nextSound=0
  private waypoint=0
  private destination?:V
  private courseStart=0
  onEvent=(name:EventName,p:V)=>{}
  onSave=()=>{}
  constructor(public save:Save,public readonly level:2|3|4,public day?:Day) {
    this.field=siteField(level)
    this.colony=new Colony(this.field)
    this.guide=new Guide(save)
    if (level===4) this.guide.trace=(f,p,q)=>{
      const a=Math.atan2(p.z,p.x),b=Math.atan2(q.z,q.x)
      const sweep=Math.atan2(Math.sin(b-a),Math.cos(b-a))
      const r=Math.hypot(p.x,p.z),end=Math.hypot(q.x,q.z)
      const n=Math.max(1,Math.ceil((Math.abs(sweep)*Math.max(r,end)+Math.abs(end-r))/.95))
      const path:V[]=[]
      for (let i=0;i<=n;i++) {
        const t=i/n
        const pt=polar(a+sweep*t,r+(end-r)*t)
        this.floor(pt)
        pt.y+=.65
        path.push(pt)
      }
      return path
    }
    this.source=this.field.settle(level===2?new V(-32,1,14):polar(-1.12,12,1))
    this.hero=new Walker(level===2?new V(-30,1,29):level===3?ramp(0):polar(-1.52,23),this.field)
    this.steps=level===3?['heat','move','dig']:['scoop','move','stick']
    const cp=save.checkpoint
    if (cp?.level===(day?7:level) && cp.date===day?.date) {
      this.time=save.seconds
      this.rebuild(cp.count,cp.repair,cp.marks)
      this.mouth=cp.mouth
    }
    this.target()
    this.populate()
    this.refresh()
  }
  get round() { return Math.floor(this.count/(this.day?5:this.level===4?10:3)) }
  get capacity() { return this.level===2?3:5 }
  get carrying() { return this.mouth>0 }
  get busy() { return !!(this.acting || this.finish || this.quake || this.lift) }
  get light() { return this.level===3?.12+.28*this.round:1 }
  get fixing() { return this.repair>=0 && this.repair<3 }
  get duration() { return this.level===2?3.8:7 }
  get height() { return 12*(this.round-(this.lift?this.lift/1.8:0)) }
  private floor(p:V) {
    let lo=-5,hi=8
    for (let j=0;j<11;j++) {
      const y=(lo+hi)*.5
      if (this.field.at(p.x,y,p.z)>0) hi=y
      else lo=y
    }
    p.y=hi
    return p
  }
  private checkpoint() {
    const {level,count,mouth,repair,marks}=this
    this.save.seconds=this.time
    this.save.checkpoint={level:this.day?7:level,count,mouth,repair,marks,date:this.day?.date}
    this.onSave()
  }
  private rebuild(count:number,repair:number,marks:Bite[]) {
    let index=0
    const replay=(p:V)=>{
      const b=marks[index++]??this.bite(p)
      this.marks.push(b)
      this.deposit(b,true)
    }
    for (;this.count<count;this.count++) {
      if (this.level===3) this.cut()
      else replay(this.spot())
      if (this.level===4 && !this.day && this.count%10===9) this.field.narrow(this.round+1)
      if (this.level===4 && this.count===14 && repair>=0) {
        this.collapse()
        for (this.repair=0;this.repair<repair;this.repair++) replay(gap.clone())
      }
    }
    if (this.round>=3) this.finish=.001
    if (this.level===3) {
      this.heading=Math.max(0,(vents[this.round-1]??-.5)+.42)
      if (count%3) this.heading=vents[this.round]-.34
      this.hero.place(ramp(this.heading))
    } else if (this.marks.length) {
      const b=this.marks.at(-1)!
      this.hero.place(new V(b.x,b.y+4,b.z))
    }
    if (this.level===4 && !this.day && count===15 && repair<0) this.quake=.001
  }
  relocate() {
    if (this.level===3) this.heading=clamp(this.hero.p.y/pitch,0,vents[this.round]??12.56)
    this.target()
  }
  jump(step:number) {
    if (!step) return
    const n=clamp(Math.floor(step),0,3)
    this.rebuild(n*(this.level===4?10:3),this.level===4 && n>=2?3:-1,[])
    this.target()
    this.populate()
    this.refresh()
  }
  spectacle(name:string) {
    this.preview=name
    if (name==='elephant') this.rebuild(15,-1,[])
    else this.jump(3)
    this.target()
    this.populate()
    this.refresh()
  }
  spot(offset=0) {
    if (this.day) {
      const t=(this.count%5+offset)/5,j=this.round
      switch (this.day.shape) {
        case 0:return polar(-.96+t*tau+j*.35,19-j*3.5)
        case 1:return polar(-.5+t*1.35,19+j*2+2*Math.sin(t*tau))
        case 2:return polar(.55+j*.3,12+t*15)
        default:return polar(-1.12+t*tau,12+j*.45)
      }
    }
    if (this.fixing) return gap.clone().add(new V(1.2,0,3.6),this.repair-1)
    if (this.level===2) return arc(this.round,clamp((this.count%3+offset)/2))
    return course(this.round,(this.count%10+offset)/10)
  }
  private target() {
    this.guide.reset()
    this.tapped=false
    this.destination=undefined
    if (this.finish || this.round===3) {
      this.goal={p:this.hero.p.clone(),r:4,icon:'stick'}
      return
    }
    if (this.level===3) {
      const stop=vents[this.round]-.174
      this.waypoint=Math.min(stop,this.heading+.89)
      const p=this.field.settle(ramp(this.waypoint))
      this.goal={p,r:this.waypoint===stop?4.9:3.8,icon:'dig'}
    } else {
      const p=this.field.settle(this.carrying?this.spot().add(up,this.level===4?4:2):this.source.clone().add(up,2))
      if (this.level===4) this.floor(p)
      this.goal={p,r:this.fixing && this.carrying?4.5:this.carrying?5.9:4.9,icon:this.carrying?'stick':'scoop',
        lesson:(this.carrying?'stick':'scoop')+this.capacity+(this.mouth>1?'-'+this.mouth:'')}
    }
  }
  refresh() {
    this.near=this.guide.update(this.field,this.hero.p,this.goal,0)
    if (this.level===3 && !this.finish && this.near && this.waypoint<vents[this.round]-.175) {
      this.progress++
      this.target()
      this.near=this.guide.update(this.field,this.hero.p,this.goal,0)
    }
    this.step=this.level===3?(this.near?2:!this.climbing && this.count===0?0:1):
      this.carrying?(this.near?2:1):0
  }
  private bite(p:V):Bite {
    return {level:this.level,x:p.x,y:p.y,z:p.z,height:p.y,angle:Math.atan2(p.z,p.x)}
  }
  private deposit(b:Bite,replay=false) {
    const plant=this.level===2,p=new V(b.x,b.y,b.z),f=this.field
    const time=replay?this.time-30:this.time
    const kind=plant?2:1
    if (plant) f.addMud(p,3.25,up,time,kind)
    else f.tamp(new V(b.x,0,b.z),5.8,2.25+this.round*.6,time)
    if (plant) this.blooms.push({p,time})
    const next=this.spot(1)
    const n=plant?6:4
    for (let i=0;i<n;i++) {
      const t=(i>>1)/(n/2)
      const q=p.clone().toward(next,t)
      if (plant && this.count%3===2) q.x-=t*5
      q.y=(plant?4.6:0)+.45+(i%2)*(plant?3.3:2.2)+.42*Math.sin(b.angle*5+i)+clamp(b.height-(plant?4.6:0),-1,2)*.5
      const r=plant?3.05:3.55
      if (!plant) q.y=1.3+(i%2)*1.1+this.round*.6+.38*Math.sin(b.angle*5+i)+clamp(b.height*.15,0,.6)
      if (replay && !plant) f.tamp(new V(q.x,0,q.z),6,q.y,time)
      else if (replay) f.addMud(q,r,up,time,kind)
      else {
        // Tamp the footprint first. The courier adds only the final crest,
        // so the next target need not move when its neighbour is finished.
        if (!plant) f.tamp(new V(q.x,0,q.z),6,q.y-1,time)
        const a=this.helper(q)
        a.job=a.hauling=true
        a.dest.copy(q)
        this.relay.push({p:q,r,at:time+.45+i*.19,ant:a})
      }
    }
  }
  private helper(p:V) {
    let best=Infinity,pick=this.colony.ants[0]
    for (const a of this.colony.ants) {
      const d=a.p.dist(p)
      if (!a.job && d<best) { best=d; pick=a }
    }
    return pick
  }
  private cut() {
    const a=vents[this.round],i=this.count%3
    const q=ramp(a,24+(i===0?-3:i===1?3:0))
    q.y+=i===2?6.9:6
    q.add(polar(a+Math.PI/2,i===2?0:-2.6))
    this.field.carve(q,i===2?7.45:4.35)
    this.lastChip=q
    this.chipAt=this.time
    return q
  }
  private collapse() {
    this.field.tamp(gap,8,-3.2,this.time,true)
    this.repair=0
  }
  private complete() {
    const {goal,hero,save}=this
    if (this.manual && !this.auto) save.learned[goal.lesson??goal.icon]=true
    this.successes++
    this.progress++
    this.onEvent('star',hero.p)
    if (this.level===3) {
      const q=this.cut()
      this.onEvent('crumble',q)
      if (++this.count%3===0) {
        this.surge=this.time
        this.onEvent('wind',hero.p)
      }
    } else if (!this.carrying) {
      this.mouth=this.capacity
      this.stock=Math.max(2,this.stock-4)
    } else {
      const p=hero.p.clone().add(hero.f,Math.min(4.3,hero.p.dist(goal.p)))
      this.field.settle(p)
      const b=this.bite(p)
      this.marks.push(b)
      if (!this.day) save.bites.push(b)
      this.deposit(b)
      this.mouth--
      if (this.fixing) this.repair++
      else {
        this.count++
        if (this.level===4 && !this.day && this.count===15) this.quake=.001
        if (this.level===4 && this.count%(this.day?5:10)===0) {
          if (!this.day) this.field.narrow(this.round)
          this.lift=1.8
          this.courseStart=this.time
          this.onEvent('rise',hero.p)
        }
      }
    }
    if (this.round===3 && !this.lift) this.finish=.001
    hero.place(hero.p)
    this.target()
    this.refresh()
    this.checkpoint()
  }
  private populate() {
    const ants=this.colony.ants
    const total=this.level===2?12+Math.floor(28*clamp(this.finish/2)):
      this.level===3?Math.min(60,40+7*this.round):60+16*this.round
    for (let i=this.initialized;i<total;i++) {
      if (ants[i] && ants[i].job) continue
      const a=ants[i]??(ants[i]=new WorkerAnt(new V(),this.field))
      a.job=true
      a.size=.72+.16*this.colony.random()
      a.tint=.85+this.colony.random()*.3
      const p=this.level===3?ramp((i*.618%1)*12.45,18+i%13):
        this.level===2?polar(i*2.4,i<12?12+i*1.7:34,2):polar(i*2.4,10+i%18,1)
      if (i<3 && this.level===2) p.set(-51+i*4,1,14+i*1.8)
      if (i<3 && this.level===4) p.copy(polar(-1.48+i*.49,8.4))
      a.place(p)
      a.dest.copy(a.p)
      a.timer=i*.03
      a.job=false
    }
    this.initialized=total
  }
  private crowd(dt:number) {
    const ants=this.colony.ants
    const want=this.level===2?12+Math.floor(28*clamp(this.finish/2)):
      this.level===3?Math.min(60,40+7*this.round):60+16*this.round
    if (ants.length<want) this.populate()
    while (this.relay[0] && this.relay[0].at<=this.time) {
      const {p,r,ant}=this.relay.shift()!
      if (this.level===2) this.field.addMud(p,r,up,this.time,2)
      else this.field.tamp(new V(p.x,0,p.z),6,p.y,this.time)
      ant.mode='stick'
      ant.job=ant.hauling=false
      ant.timer=.32
      this.onEvent('crumble',p)
      this.hero.place(this.hero.p)
      this.guide.resetPath()
    }
    for (let i=0;i<ants.length;i++) {
      const a=ants[i]
      a.timer-=dt
      if (this.finish && this.level===2 && !a.job && a.mode!=='stick') {
        a.dest.copy(this.blooms[i%this.blooms.length].p).add(polar(i*2.4,2+i%5))
        a.timer=.4
        if (a.p.dist(a.dest)<4.5) a.mode='stick'
      }
      if (this.quake) { a.mode='rest'; continue }
      if (this.level===3) {
        const d=a.p.dist(this.hero.p)
        a.mode=this.round===0 && !(this.count && d<14)?'rest':'roam'
        if (a.mode==='rest') continue
        if (d<15 && this.near) {
          a.dest.copy(this.goal.p)
          if (this.acting) a.mode='stick'
        } else if (a.timer<0) {
          a.dest.copy(ramp(clamp(a.p.y/pitch+.22*Math.cos(i+this.time),0,12.25),19+i%10))
          a.timer=3
        }
      } else if (!a.job) {
        if (i<3 && !this.finish) {
          if (a.p.dist(a.dest)<3 || a.timer<0) {
            if (a.hauling) this.stock=Math.min(11,this.stock+2)
            a.hauling=!a.hauling
            a.dest.copy(a.hauling?this.source:this.level===2?new V(-51,2,16):polar(i*2,7.6))
            a.timer=8
          }
        } else if (a.timer<=0 || a.mode==='rest') {
          a.mode='roam'
          const t=this.colony.random()*tau
          if (this.finish && this.level===2) {
            a.dest.copy(this.blooms[i%this.blooms.length].p).add(polar(t,3+i%5))
            if (a.p.dist(a.dest)<5) a.mode='stick'
          } else if (this.fixing || this.lift) a.dest.copy(this.fixing?gap:this.hero.p).add(polar(t,3+i%9))
          else a.dest.copy(polar(t,this.level===2?12+i%22:10+i%16,1))
          a.timer=1+this.colony.random()*3
        }
      }
      const d=delta.copy(a.dest).add(a.p,-1).len()
      if (d>1) {
        const speed=a.job?Math.min(32,5+d*2):this.finish?9:4
        if (this.level===4) {
          const q=old.copy(a.p).add(delta.unit(),Math.min(d,dt*speed))
          const r=Math.hypot(q.x,q.z)
          if (r<8 || r>27-this.round) {
            const side=Math.atan2(q.z,q.x)+(i%2?.006:-.006)
            q.copy(polar(side,clamp(r,8,27-this.round)))
          }
          this.floor(q)
          a.phase+=a.p.dist(q)/a.size
          a.place(q)
          a.f.toward(delta,.18).plane(a.n).unit()
        } else a.walk(delta,Math.min(d,dt*speed))
      }
    }
  }
  tick(dt:number,input:Input) {
    if (this.done) return
    this.time+=dt
    const h=this.hero,guide=this.guide
    const tap=input.tap,press=input.press
    input.tap=input.press=false
    this.crowd(dt)
    if (this.finish) {
      this.finish+=dt
      if (this.preview && this.finish>=this.duration && !tap && !press) this.finish=.001
      if (this.finish>=this.duration || (this.level===3 && (tap || press))) {
        this.done=true
        if (this.day) buildDay(this.save,this.day,this.marks)
        else {
          this.save.rooms=Math.max(this.level,this.save.rooms)
          this.save.cm=Math.max(this.save.cm,[0,6,16,30,60][this.level])
        }
        this.stars=award(this.save,this.day?7:this.level,this.time)
        this.onEvent('win',h.p)
        this.onSave()
      }
      return
    }
    if (this.quake) {
      const beat=Math.floor(this.quake/1.55)
      this.quake+=dt
      if (this.quake<.02 || Math.floor(this.quake/1.55)!==beat && beat<2) {
        if (beat===1) this.collapse()
        this.onEvent('quake',beat===1?gap:h.p)
      }
      if (this.quake>4.4) {
        if (this.preview==='elephant' && !tap) {
          this.quake=.001
          this.repair=-1
          this.field.tamp(gap,8,2.5,this.time)
          return
        }
        this.quake=0
        this.surge=this.time
        this.target()
        this.refresh()
        this.checkpoint()
      }
      return
    }
    if (this.lift) {
      this.lift=Math.max(0,1.8-(this.time-this.courseStart))
      if (!this.lift && this.round===3) this.finish=.001
      return
    }
    if (this.acting) {
      this.acting=Math.max(0,this.acting-dt)
      if (!this.acting) this.complete()
      return
    }
    if (this.level===4 && this.moving && guide.path[1] && h.p.dist(guide.path[1])<.88) guide.resetPath()
    this.near=guide.update(this.field,h.p,this.goal,dt)
    this.refresh()
    const g=this.goal,power=clamp(Math.hypot(input.x,input.y))
    if (tap || input.ground || power && !this.pushed) {
      guide.assisting=false
      this.tapped=tap
      this.destination=input.ground
      input.ground=undefined
    }
    this.pushed=!!power
    if (this.near) {
      this.moving=false
      h.f.copy(g.p).add(h.p,-1).plane(h.n).unit()
      if (h.f.len()<.1) h.f.set(0,0,-1)
      if (press || tap || this.auto || guide.help(true,g.lesson??g.icon)) {
        this.manual=press || tap
        if (!this.manual || this.auto) this.save.assisted=true
        this.acting=.4
        this.onEvent(g.icon,h.p)
      }
      return
    }
    if (press) guide.wrong++
    if (guide.help(false,g.icon) || this.auto) {
      guide.assisting=true
      this.save.assisted=true
    }
    const path=guide.path
    aim.copy(path[Math.min(2,path.length-1)]??g.p).add(h.p,-1).plane(h.n).unit()
    if (this.level===4) {
      aim.copy(path[Math.min(4,path.length-1)]??g.p).add(h.p,-1)
      aim.y=0
      aim.unit()
    }
    this.moving=true
    let speed=this.level===3?3.55:this.level===2?3.55:6.55
    if (this.day) speed=[5.25,2.64,2.87,4.3][this.day.shape]
    if (guide.assisting || this.tapped) motion.copy(aim)
    else if (power) {
      screenDir(motion,input.x,input.y,input.right,input.up,h.n)
      delta.copy(g.p).add(h.p,-1).unit()
      const sx=delta.dot(input.right),sy=delta.dot(input.up)
      // Compare in screen space too. Uphill and across the crater the
      // projected marker can differ sharply from the surface tangent.
      const aligned=sx*input.x+sy*input.y>.82*power*Math.hypot(sx,sy)
      if (this.save.help && (aligned || motion.dot(delta)>.38)) motion.copy(aim)
      speed*=power
    } else if (this.destination && h.p.dist(this.destination)>1) {
      motion.copy(this.destination).add(h.p,-1).unit()
    } else { this.moving=false; return }
    if (this.save.help && guide.idle>2.8 && power && !this.successes) this.recovery=1.8
    if (this.recovery>0 && motion.dot(aim)>.2) {
      speed*=5
      this.recovery-=dt
    }
    if (this.level===4 && Math.hypot(h.p.x,h.p.z)<9.2 && motion.dot(h.p)<0) {
      const a=Math.atan2(h.p.z,h.p.x)
      const lateral=polar(a+Math.PI/2,1)
      motion.copy(lateral.mul(Math.sign(lateral.dot(aim))||1))
    }
    old.copy(h.p)
    if (this.level===3) {
      if (this.heading>.04) this.climbing=true
      const t=this.heading
      const tangent=polar(t+Math.PI/2,1,pitch/24).unit()
      const advance=motion.dot(tangent)
      this.heading=clamp(t+advance*dt*speed/25,Math.max(0,(vents[this.round-1]??0)-.4),this.waypoint)
      const lane=Math.abs(t-(vents[this.round-1]??-1))<.28?1.9:6
      const r=clamp(Math.hypot(old.x,old.z)+motion.dot(polar(t,1))*speed*dt,24-lane,24+lane)
      h.place(ramp(this.heading,r))
      h.phase+=old.dist(h.p)
      h.f.toward(motion,.25).plane(h.n).unit()
    } else {
      if (this.level===4) {
        motion.y=0
        motion.unit()
        const q=h.p.clone().add(motion,speed*dt)
        this.floor(q)
        h.place(q)
        h.f.toward(motion,.25).plane(h.n).unit()
        h.phase+=old.dist(h.p)
      } else h.walk(motion,speed*dt)
      const r=Math.hypot(h.p.x,h.p.z)
      if (this.level===4 && (r<8.3 || r>27-this.round*1.4) ||
          this.level===2 && Math.hypot(h.p.x*.82,h.p.z)>38) h.place(old)
    }
    if (this.time>=this.nextSound) {
      this.nextSound=this.time+.34
      this.onEvent('step',h.p)
    }
    if (old.dist(g.p)>g.r && h.p.dist(g.p)<=g.r && !guide.assisting && !this.auto) {
      this.save.learned.move=true
      this.progress++
    }
  }
}
