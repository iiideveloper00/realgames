import {V,clamp} from '../../core/math'
import {chamber,spawn,site,source,breach} from '../rooms'
import {Walker,screenDir} from '../walker'
import {Guide,Goal,route} from '../guide'
import {Colony} from '../colony'
import {Builder} from '../build'
import type {Save,Bite} from '../save'
import {award} from '../save'
import type {Level,Input,EventName} from '../level'

const aim=new V(),motion=new V(),towards=new V()
export class Roof implements Level {
  readonly level=1
  stars=0
  field=chamber()
  hero=new Walker(spawn.clone(),this.field)
  colony=new Colony(this.field)
  build=new Builder(this.field,this.colony)
  guide:Guide
  mud:Goal={p:this.field.settle(source.clone()),r:4.3,icon:'scoop'}
  lip:Goal={p:this.field.settle(site.clone()),r:5.8,icon:'stick'}
  goal=this.mud
  steps=['scoop','move','stick']
  step=0
  time=0
  round=0
  near=false
  moving=false
  acting=0
  finish=0
  done=false
  light=1
  successes=0
  progress=0
  auto=false
  private tapped=false
  private manual=false
  private destination:V[]=[]
  private nextSound=0
  private recovery=0
  private wasPushing=false
  onEvent=(name:EventName,p:V)=>{}
  onSave=()=>{}
  constructor(public save:Save) {
    this.time=save.seconds
    this.guide=new Guide(save)
    // The tunnel lip compresses projected samples. Keep the second point
    // ahead of the walker until the guide refreshes after 1.35 mm.
    this.guide.trace=(f,p,q)=>route(f,p,q,1.15)
    this.round=save.round
    for (let i=0;i<this.round;i++) {
      const b=save.bites[save.bites.length-this.round+i]
      this.build.start(b,i,-30,true)
    }
    if (this.round===3) this.finish=1/60
    if (save.loaded) {
      this.goal=this.lip
      this.hero.place(this.mud.p)
    }
    this.build.onMud=p=>this.onEvent('crumble',p)
    this.refresh()
  }
  get busy() { return !!(this.acting || this.build.queue.length || this.finish) }
  get carrying() { return this.goal===this.lip }
  refresh() {
    this.near=this.guide.update(this.field,this.hero.p,this.goal,0)
    this.step=this.carrying?(this.near?2:1):0
  }
  /** Testing entry and checkpoint recovery both rebuild real completed courses. */
  jump(step:number) {
    const n=clamp(Math.floor(step/2),0,2)
    this.hero.place(this.lip.p)
    while (this.round<n) this.build.start(this.mark(),this.round++,-30,true)
    this.goal=step%2?this.lip:this.mud
    this.hero.place((step%2?this.mud.p:step?this.lip.p:spawn).clone())
    this.guide.reset()
    this.refresh()
  }
  private mark():Bite {
    const p=this.hero.p
    aim.copy(this.lip.p).add(p,-1).unit()
    const q=this.field.settle(p.clone().add(aim,3.2))
    return {level:1,angle:Math.atan2(q.z-breach.z,q.x-breach.x),height:q.y,x:q.x,y:q.y,z:q.z}
  }
  /** Only a completed player-initiated action is a tutorial success. */
  private complete() {
    if (this.manual && !this.auto) this.save.learned[this.goal.icon]=true
    this.successes++
    this.progress++
    this.onEvent('star',this.hero.p)
    if (this.carrying) {
      const bite=this.mark()
      this.save.bites.push(bite)
      this.build.start(bite,this.round++,this.time)
      this.save.round=this.round
      this.goal=this.mud
    } else this.goal=this.lip
    this.save.loaded=this.carrying
    this.save.seconds=this.time
    this.guide.reset()
    this.refresh()
    this.onSave()
  }
  tick(dt:number,input:Input) {
    if (this.done) return
    this.time+=dt
    this.colony.tick(dt,this.hero,!!this.finish)
    this.light+=((1-this.build.placed/20)-this.light)*dt*3
    this.hero.turn*=.95
    this.moving=false
    const tap=input.tap,press=input.press
    input.tap=input.press=false
    if (this.finish) {
      this.finish+=dt
      if (this.finish>=3) {
        this.done=true
        this.save.round=0
        this.save.cm=Math.max(6,this.save.cm)
        this.save.rooms=Math.max(1,this.save.rooms)
        this.stars=award(this.save,1,this.time)
        this.onEvent('win',this.hero.p)
        this.onSave()
      }
      return
    }
    if (this.build.queue.length) {
      this.build.tick(dt,this.time)
      if (!this.build.queue.length) {
        if (this.round===3) this.finish=dt
        this.hero.place(this.hero.p)
        this.field.settle(this.lip.p)
        this.guide.reset()
        this.refresh()
      }
      return
    }
    if (this.acting) {
      this.acting=Math.max(0,this.acting-dt)
      if (!this.acting) this.complete()
      return
    }
    const h=this.hero,g=this.goal,guide=this.guide
    this.near=guide.update(this.field,h.p,g,dt)
    this.step=this.carrying?(this.near?2:1):0
    const power=clamp(Math.hypot(input.x,input.y))
    if (guide.assisting && (tap || input.ground || (power && !this.wasPushing))) {
      guide.idle=0
      guide.assisting=false
    }
    this.wasPushing=power>0
    if (tap || power || input.ground) {
      this.tapped=tap
      if (input.ground) this.destination=route(this.field,h.p,input.ground)
      else this.destination.length=0
      input.ground=undefined
    }
    if (this.near) {
      this.recovery=0
      // A distant tap only chose the route. The action needs a fresh tap here.
      if (press || tap || this.auto || guide.help(true,g.icon)) {
        this.manual=press || tap
        if (!this.manual || this.auto) this.save.assisted=true
        guide.assisting=!this.manual
        this.tapped=false
        this.destination=[]
        this.acting=this.carrying?.4:.35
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
    towards.copy(g.p).add(h.p,-1).plane(h.n).unit()
    let speed=this.carrying?3.95:4.65
    if (guide.assisting || this.tapped) {
      motion.copy(aim)
      if (guide.assisting && !this.auto) speed*=.88
    } else if (power) {
      screenDir(motion,input.x,input.y,input.right,input.up,h.n)
      if (this.save.help && motion.dot(towards)>.55) motion.toward(aim,.7).unit()
      if (this.save.help && guide.away>3) {
        this.recovery=2.2
        if (this.save.learned.move) {
          const turn=clamp((guide.away-3)/3)
          motion.toward(aim,turn).unit()
        }
      }
      if (this.save.help && this.recovery>0) {
        // Resist travel into a dead end. A deliberate correction earns a sprint.
        if (motion.dot(aim)<0) speed*=.12
        else {
          this.recovery-=dt
          speed*=5.8
        }
      }
      speed*=power
    } else if (this.destination.length) {
      const p=this.destination[0]
      motion.copy(p).add(h.p,-1).unit()
      if (h.p.dist(p)<1.4) this.destination.shift()
    } else return
    const before=h.p.dist(g.p)
    h.walk(motion,speed*dt)
    this.moving=true
    if (this.time>this.nextSound) {
      this.nextSound=this.time+.34
      this.onEvent('step',h.p)
    }
    if (before>g.r && h.p.dist(g.p)<=g.r && !guide.assisting && !this.auto) {
      this.save.learned.move=true
      this.progress++
      this.onSave()
    }
  }
}
