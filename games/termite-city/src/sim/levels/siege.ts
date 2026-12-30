import {V,clamp,mix} from '../../core/math'
import {Field,smoothMin} from '../field'
import {Colony,WorkerAnt} from '../colony'
import {Walker,screenDir} from '../walker'
import {Guide,Goal} from '../guide'
import {award,Save,localDate} from '../save'
import type {EventName,Input,Level} from '../level'

const up=new V(0,1,0),wall=new V(0,0,1)
const old=new V(),dir=new V(),aim=new V(),q=new V()
const bend=(x:number)=>.0014*x*x
export const slope=(z:number)=>clamp((z-14)/48)*23
const cracks=[-44,43,-38],gates=[-30,30,0]
export function breach(j:number) {
  const x=cracks[j]
  return new V(x,j===1?15:9,bend(x)-21)
}
export function gate(j:number) { return new V(gates[j],5.6,-31) }
export function hatch(j:number) { return new V((j-1)*23,29,84) }
function chamber(level:number) {
  const edge=level===5
  return new Field((x,y,z)=>{
    const grain=.43*Math.sin(x*.34+z*.22)+.26*Math.cos(z*.49-y*.2)+.18*Math.sin(x+z*.68+y)
    if (edge) {
      const d=z-bend(x)
      const inside=smoothMin(75-Math.abs(x),Math.min(22-d,20+d),5)
      return Math.max(-25-d,smoothMin(Math.min(y,39-y),inside,5)+grain)
    }
    const half=46-24*clamp((z-6)/21)+14*clamp((z-51)/16)
    const h=y-slope(z)
    let space=Math.min(half-Math.abs(x),82-z,z+21)
    const throat=clamp(1-Math.abs(z+30)/8)
    for (const dx of gates) space=Math.max(space,Math.min(10.9-2.7*throat-Math.abs(x-dx),z+47,14-6.4*throat-h))
    return Math.max(z-87,smoothMin(space,Math.min(h,36-h),4)+grain*.7)
  },edge?2:2.55,edge?new V(-80,-6,-34):new V(-52,-6,-50),
    edge?new V(160,52,70):new V(104,71,142))
}
const starts=[0,4,9,15]
export const tongueLength=98
/** The shadow, the tongue mesh and contact tests all follow the same centreline. */
export function taste(j:number,t:number,u:number,out:V) {
  const s=j===1?-1:1,base=cracks[j]
  const x=base+s*tongueLength*u
  const z=mix(bend(base)-26,bend(x)+Math.sin(9*u-2*t)*6,clamp(u*5))
  const curl=clamp((u-.83)*6)
  return out.set(x-5*s*curl*curl,1.8+(j===1?11:5)*Math.max(0,1-u*6)**2+
    curl*curl*(3+2*Math.sin(t*3)),z)
}
export class Siege implements Level {
  field
  hero
  colony
  guide
  goal!:Goal
  steps=['bang','stick','guard']
  step=0
  build={queue:[]}
  relay=[]
  time=0
  count=0
  progress=0
  successes=0
  mouth=0
  capacity=5
  moving=false
  near=false
  acting=0
  done=false
  stars=0
  finish=0
  auto=false
  preview=''
  age=0
  wave=-100
  origin=new V()
  wet=-100
  last=-100
  stolen=new Set<number>()
  private tapped=false
  private destination?:V
  private manual=false
  private opened=false
  private beat=0
  delay=0
  private nextSound=0
  onEvent=(name:EventName,p:V)=>{}
  onSave=()=>{}
  constructor(public save:Save,public readonly level:5|6) {
    this.field=chamber(level)
    this.hero=new Walker(level===5?new V(12,1,4):new V(-30,1,-13),this.field)
    this.colony=new Colony(this.field)
    this.guide=new Guide(save)
    const cp=save.checkpoint
    if (cp?.level===level) {
      this.time=save.seconds
      this.jump(cp.count)
    } else this.target()
    this.populate()
  }
  get round() {
    return this.level===5?(this.count<4?0:this.count<9?1:2):Math.min(2,Math.floor(this.count/4))
  }
  get repair() { return this.level===5?this.count-starts[this.round]-1:this.count%4-1 }
  get carrying() { return this.mouth>0 && !this.delay }
  get light() { return this.level===5?(this.opened?1:.22):.5 }
  get climbing() { return this.level===6 && this.count>=15 }
  get opening() { return this.level===5 && this.repair<0 && this.age<3 }
  get busy() { return !!(this.preview || this.acting || this.delay || this.finish || this.opening) }
  get tongue() {
    if (this.level!==5 || this.finish || this.repair>=0 && !this.delay) return 0
    return clamp((this.age-4.5)/2.8)*clamp((this.delay || (this.repair<0?5:0))/2.3)
  }
  get drumming() { return this.time-this.wave }
  get duration() { return this.level===5?6:14 }
  private populate() {
    const ants=this.colony.ants
    const n=this.level===5?60+14*this.round:24
    for (let i=0;i<n;i++) {
      const a=ants[i]??(ants[i]=new WorkerAnt(new V(),this.field))
      const x=this.level===5?i*37%132-66:i*17%72-36
      a.place(new V(x,1,this.level===5?bend(x)+i*13%29-14:i*7%26-12))
      a.size=.72+.19*this.colony.random()
      a.dest.copy(a.p)
      a.timer=0
      a.hauling=this.level===5
    }
  }
  private open() {
    this.opened=true
    const j=this.round,p=breach(j)
    this.field.carve(p,10.6+j*1.2)
    if (j===1) this.field.carve(p.clone().add(new V(0,7,0)),5.5)
    if (j===2) for (const dx of [-7,7]) this.field.carve(p.clone().add(new V(dx,2,0)),5)
    this.onEvent('crumble',p)
  }
  private edit() {
    const i=this.count,j=this.round,k=this.repair
    if (this.level===5) {
      if (k<0) return
      const p=breach(j),n=3+j
      p.x+=(k-(n-1)/2)*4.8
      this.field.addMud(p,6.9,wall,this.time)
      if (k===n-1) {
        const center=breach(j)
        this.field.addMud(center,11.8+j*1.3,wall,this.time)
        if (j===1) this.field.addMud(center.clone().add(new V(0,7,0)),6.2,wall,this.time)
        if (j===2) this.slit(true)
      }
    } else if (i<12) {
      if (k>=0) {
        const p=gate(j)
        p.x+=(k-1)*7
        this.field.addMud(p,7.2,wall,this.time)
      }
    } else if (i<15) {
      this.field.carve(gate(i-12),11)
    } else {
      const p=hatch(Math.floor((i-15)/3))
      p.x+=[-4,4,0][i%3]
      this.field.carve(p,i%3===2?7:4.4)
    }
  }
  private slit(open:boolean) {
    const center=breach(2).add(new V(0,3,0))
    for (let dz=-10;dz<=10;dz+=4) {
      const p=center.clone().add(wall,dz)
      if (open) this.field.carve(p,3.6)
      else this.field.addMud(p,4.5,wall,this.time)
    }
  }
  jump(step:number) {
    const n=clamp(Math.floor(step),0,this.level===5?15:24)
    while (this.count<n) {
      if (this.level===5 && this.repair<0) this.open()
      this.edit()
      this.count++
    }
    if (this.level===5 && this.repair>=0) this.age=16
    if (this.count===n && n===(this.level===5?15:24)) this.finish=.001
    if (n && !this.finish) {
      this.target()
      const p=this.goal.p
      this.hero.place(new V(p.x,p.y+1,p.z+(this.climbing?-9:7)))
    }
    this.target()
    this.populate()
  }
  spectacle(name:string) {
    this.preview=name
    this.jump(name==='eye'?15:name==='flight'?24:name==='plug'?1:0)
    if (name==='tongue') {
      this.age=7.5
      this.open()
      this.hero.place(new V(1,1,10))
      this.wave=this.time-.58
    }
    if (name==='plug') this.wave=this.time-2
  }
  relocate() { this.target() }
  private target() {
    this.guide.reset()
    this.tapped=false
    this.destination=undefined
    const j=this.round,i=this.count,k=this.repair
    this.mouth=0
    if (this.finish) this.goal={p:this.hero.p.clone(),r:5,icon:'dig'}
    else if (this.level===5) {
      if (k<0) this.goal={p:this.hero.p.clone(),r:5,icon:'bang'}
      else {
        const p=breach(j)
        this.mouth=5-k
        this.goal={p:new V(p.x+(k-(2+j)/2)*5,1,p.z+12),r:4.5,icon:'stick',lesson:'seal'}
      }
    } else if (i<12) {
      if (k>=0) this.mouth=5-k
      this.goal={p:new V(gates[j]+(k<0?0:(k-1)*6),1,k<0?-13:-19),r:4.8,
        icon:k<0?'bang':'stick',lesson:k<0?'summon':'guardSeal'}
    } else if (i<15) {
      this.goal={p:new V(gates[i-12],1,-20),r:4.8,icon:'dig',lesson:'reunion'}
    } else {
      const p=hatch(Math.floor((i-15)/3))
      this.goal={p:new V(p.x+(i%3-1)*5,24,75),r:4,icon:'dig',lesson:'hatch'}
    }
    this.field.settle(this.goal.p)
    this.refresh()
  }
  refresh() {
    this.near=this.guide.update(this.field,this.hero.p,this.goal,0)
    this.steps=this.climbing?['move','dig','fly']:this.level===6?['bang','stick','dig']:['bang','stick','guard']
    this.step=this.climbing?Number(this.near):this.goal.icon==='dig'?2:this.goal.icon==='stick'?1:0
  }
  private complete() {
    const {save,level,goal,hero}=this
    if (this.manual && !this.auto) save.learned[goal.lesson??goal.icon]=true
    this.successes++
    this.progress++
    this.last=this.time
    this.edit()
    this.onEvent(goal.icon==='dig'?'crumble':'star',goal.p)
    this.count++
    if (goal.icon==='bang') this.delay=level===5?[6.6,5.9,7.3][this.round]:3.4
    else if (level===5) {
      if (this.count===15) this.finish=.001
      else if (this.repair<0) {
        this.age=0
        this.opened=false
        this.populate()
      }
    } else if (this.count===24) this.finish=.001
    else if (this.count===15) this.delay=5
    else if (this.count>=12 && this.count<=14) this.delay=this.count===12?3.8:2.4
    else if (this.count%4===0) this.delay=1.6
    this.target()
    save.seconds=this.time
    save.checkpoint={level,count:this.count,mouth:this.mouth,repair:this.repair,marks:[]}
    this.onSave()
    hero.place(hero.p)
  }
  private crowd(dt:number) {
    const edge=this.level===5,h=this.hero,t=this.time,j=this.round
    const reach=this.tongue
    if (edge && !this.finish) {
      if (this.age<3 && Math.floor(this.age*1.6)!==Math.floor((this.age-dt)*1.6)) {
        this.onEvent('dig',breach(j))
        if (j===2) this.onEvent('crumble',breach(j).add(new V(8,3,0)))
        this.onEvent('crumble',breach(j))
      }
      if (!this.opened && this.age>=2.45) this.open()
      if (this.age>=4.5 && this.age-dt<4.5) this.onEvent('lick',h.p)
      if (reach>0 && t-this.wet>1) {
        const u=clamp((h.p.x-cracks[j])/(j===1?-tongueLength:tongueLength),0,reach)
        if (taste(j,t,u,q).dist(h.p)<5) {
          this.wet=t
          // A lick must never push the alarm button out of reach or restart its lesson.
          const refuge=this.goal.icon==='bang'?this.goal.p.z+3.7:13
          h.place(new V(h.p.x,1,Math.min(refuge,h.p.z+3)))
        }
      }
      h.tint=1+clamp(1-t+this.wet)
    }
    const ants=this.colony.ants
    for (let i=0;i<ants.length;i++) {
      const a=ants[i]
      if (!this.stolen.has(i)) a.timer-=dt
      const arrive=this.drumming-a.p.dist(this.origin)/30
      if (edge && reach && !this.stolen.has(i) && a.mode!=='retreat') {
        const u=clamp((a.p.x-cracks[j])/(j===1?-tongueLength:tongueLength),0,reach)
        if (taste(j,t,u,q).dist(a.p)<4.6) {
          this.stolen.add(i)
          a.timer=clamp(u/reach,.21,.94)
        }
      }
      if (this.stolen.has(i)) {
        if (!this.finish) {
          // Stay on the same patch of saliva as the tongue waves and retracts.
          if(!reach) a.timer=0
          const u=a.timer*reach
          taste(j,t,u,a.p)
          a.p.y+=.38*(3.5-1.5*a.timer+.28*Math.sin(23*u+t*4))*Math.sqrt(clamp(14*(1-a.timer)))
          a.n.set(0,1,0)
          a.f.set(Math.sin(i*2.4),0,Math.cos(i*2.4))
          a.hauling=false
          a.size=.68*clamp((u-.18)*18)
          continue
        }
        a.size=.83
        a.place(new V(-38+i%12,1,-9))
        this.stolen.delete(i)
      }
      if (!edge && this.count>=13 && this.count<=15 && t-this.last<3) {
        const k=this.count-13
        a.dest.set(gates[k]+Math.cos(i*2.4)*(7+i%5),0,-12+Math.sin(i*2.4)*(6+i%5))
        a.timer=.1
        if (a.p.dist(a.dest)<2) {
          a.f.set(gates[k]-a.p.x,0,-12-a.p.z).unit()
          continue
        }
      } else if (edge && this.finish) {
        a.mode='stick'
        a.hauling=false
        a.dest.set(-38+Math.sin(i)*16,1,-5+i%18)
      } else if (edge && this.age>=this.drumming && this.drumming>=0 && arrive>=0 && this.drumming<8) {
        a.hauling=false
        a.mode=arrive<.67?'stick':'retreat'
        if (a.mode==='stick') continue
        a.dest.set(clamp(a.p.x,-65,65),1,bend(a.p.x)+16+i%3)
      } else if (!edge && this.count>=12 && !this.climbing) {
        a.dest.copy(gate(clamp(this.count-13,0,2))).add(wall,13+i%10)
        a.dest.x+=Math.sin(i)*10
        a.dest.y=0
      } else if (edge && this.mouth && i===0) {
        a.dest.copy(h.p)
        a.hauling=a.p.dist(h.p)>4
      } else if (a.timer<=0 || a.mode!=='roam') {
        a.mode='roam'
        a.hauling=edge
        a.timer=edge?18:4
        if (edge) a.dest.set(a.p.x>0?-66:66,1,i*13%27-12)
        else a.dest.set(Math.sin(i+t)*34,1,Math.sin(i*4+t)*13)
      }
      const d=dir.copy(a.dest).add(a.p,-1)
      d.y=0
      const dist=d.len()
      if (dist<1) { a.timer=0; continue }
      const speed=a.mode==='retreat' || !edge && this.count>=13?13:5
      a.walk(d,dt*speed)
    }
  }
  tick(dt:number,input:Input) {
    if (this.done) return
    this.time+=dt
    this.age+=dt
    const {hero:h,guide,goal:g}=this
    const {tap,press,ground}=input
    input.press=input.tap=false
    input.ground=undefined
    if (this.preview==='tongue' && this.age>14) {
      this.stolen.clear()
      this.populate()
      this.age=5.9
      this.wave=this.time+.35
    }
    if (this.preview==='plug') this.wave=this.time-2
    if (!this.finish || this.level===5) this.crowd(dt)
    if (this.finish) {
      this.finish+=dt
      if (this.level===5 && this.finish>3 && Math.floor(this.finish/.68)!==Math.floor((this.finish-dt)/.68))
        this.onEvent('step',h.p)
      if (this.level===5 && this.finish>=4.2 && this.finish-dt<4.2) this.onEvent('bang',h.p)
      if (this.level===5 && this.finish>=3 && this.finish-dt<3) {
        this.slit(false)
        this.onEvent('quake',h.p)
      }
      if (this.preview && this.finish>=this.duration) {
        this.finish=.001
        if (this.level===5) this.slit(true)
      }
      if (this.finish>=this.duration || this.level===6 && this.finish>=4 && (tap || press)) {
        this.done=true
        this.save.cm=Math.max(this.save.cm,this.level===5?150:300)
        if (this.level===6 && this.save.rooms<6) this.save.lastDay=localDate()
        this.save.rooms=Math.max(this.level,this.save.rooms)
        this.stars=award(this.save,this.level,this.time)
        this.onEvent('win',h.p)
        this.onSave()
      }
      return
    }
    if (this.preview || this.opening) return
    if (this.delay) {
      this.delay=Math.max(0,this.delay-dt)
      if (this.level===6 && this.count===12 && this.delay<=2.6 && this.delay+dt>2.6) this.onEvent('rise',h.p)
      if (this.climbing && this.delay<=2 && this.delay+dt>2) this.onEvent('thunder',h.p)
      return
    }
    if (this.acting) {
      this.acting=Math.max(0,this.acting-dt)
      if (g.icon==='bang' && this.beat<3 && this.drumming>=this.beat*.31) {
        this.beat++
        this.onEvent('bang',h.p)
      }
      if (!this.acting) this.complete()
      return
    }
    this.near=guide.update(this.field,h.p,g,dt)
    this.step=this.climbing?Number(this.near):this.step
    const power=clamp(Math.hypot(input.x,input.y))
    if (tap || ground || power) {
      this.tapped=tap
      this.destination=ground
    }
    this.moving=false
    if (this.near) {
      h.f.copy(g.p).add(h.p,-1).plane(h.n).unit()
      if (!h.f.len()) h.f.set(0,0,-1)
      if (press || tap || this.auto || guide.help(true,g.lesson??g.icon)) {
        this.manual=press || tap
        if (!this.manual || this.auto) this.save.assisted=true
        this.acting=g.icon==='bang'?.93:.65
        if (g.icon==='bang') {
          this.origin.copy(h.p)
          this.wave=this.time
          this.beat=1
        }
        this.onEvent(g.icon,h.p)
      }
      return
    }
    if (press) guide.wrong++
    const assisted=guide.help(false,g.icon) || this.auto
    guide.assisting=assisted
    if (assisted) this.save.assisted=true
    aim.copy(guide.path[Math.min(3,guide.path.length-1)]??g.p).add(h.p,-1).unit()
    let speed=this.level===5?4.55:4.6
    if (this.tapped || assisted) dir.copy(aim)
    else if (power) {
      screenDir(dir,input.x,input.y,input.right,input.up,h.n)
      if (this.save.help && dir.dot(aim)>.28) dir.copy(aim)
      speed*=power
    } else if (this.destination && h.p.dist(this.destination)>1) dir.copy(this.destination).add(h.p,-1).unit()
    else return
    this.moving=true
    old.copy(h.p)
    h.walk(dir,dt*speed)
    const {x,z}=h.p
    if (h.n.y<.65 || (this.level===5?Math.abs(x)>68 || Math.abs(z-bend(x))>15:
      z< -21 || z>77 || (!this.climbing && z>14) || Math.abs(x)>41)) h.place(old)
    if (this.time>=this.nextSound) {
      this.nextSound=this.time+.36
      this.onEvent('step',h.p)
    }
    if (h.p.dist(g.p)<=g.r && !assisted) this.save.learned.move=true
  }
}
