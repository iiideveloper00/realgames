import { clamp, V } from '../core/math'
import { active } from '../core/timers'
import { I, pic } from '../ui/icons'
import { stepIcons } from '../ui/hud'
import type { Game } from './game'
import { MarchScene, along } from './marchScene'

export interface MarchSave {
  index:number; distance:number; lane:number; waiting:boolean; delay:number
  assisted:boolean; damage:number; finish:number; blocked?:boolean; timedOut?:boolean
}

const point=(i:number)=>i===0?12:26+(i-1)*20
const icons=[pic('cocoon'),I.file,pic('princess')]
const waves=[4,7,10,12,15,19,21,23]
const breaks=[4,12,21]
const action=(i:number)=>i===0?'jaw':i===1?'file':i===17?'rally':i===25?'nest':'recall'

// 每個標記都是一截走得完的樹根。靠近了才接受按鍵，不會把上一個手勢帶到下一步。
export class March {
  sim={index:0,stage:0,distance:0,lane:0,waiting:false,delay:0,assisted:false,damage:0,finish:0}
  private scene:MarchScene
  private goal=V()
  private auto=false
  private tapped=false
  private idle=0
  private best=0
  private wrong=0
  private prompted=false
  private returning=false
  private reviewed=0
  private lastStrip=-1
  private phase=0
  private blocked=false
  private blockedAt=-1
  private timedOut=false
  private cinematic=false
  constructor(private g:Game,save?:MarchSave){
    const s=this.sim
    if(save){
      const {index,lane,waiting,delay,damage,assisted,finish}=save
      const end=point(index)
      Object.assign(s,{index,lane,waiting,delay,damage,assisted,finish,
        distance:waiting||finish?end:clamp(save.distance,index?point(index-1):0,end)})
    }
    this.phase=(g.daily?.day.seed??0)%2
    this.scene=new MarchScene(g,s)
    this.target()
    this.blocked=!!save?.blocked
    this.timedOut=!!save?.timedOut
  }
  snapshot():MarchSave{
    const {index,distance,lane,waiting,delay,assisted,damage,finish}=this.sim
    return {index,distance,lane,waiting,delay,assisted,damage,finish,blocked:this.blocked,timedOut:this.timedOut}
  }
  async prepare(){
    await this.scene.prepare(); await active()
    const g=this.g
    g.hud.b.hud.classList.add('march')
    g.hud.show(true); g.hud.update(1); g.hud.gesture('')
    g.audio.playMusic(this.sim.finish?'flight':'storm'); if(!this.sim.finish)g.audio.play('thunder',.46)
  }
  dispose(){
    const g=this.g
    g.hud.b.hud.classList.remove('march')
    g.hud.way(false); g.hud.gesture(''); g.hud.show(false); g.hud.marker(null)
    g.fx.hideWay(); g.fx.scent=null; g.audio.level('rain',0)
    this.scene.dispose()
  }
  cancel(){ this.returning=this.tapped=this.auto=false;this.wrong=0 }
  replay(){ this.reviewed=6; this.g.hud.replay() }
  tap(x:number,y:number){
    if(!this.g.hud.hit(x,y)||this.sim.finish)return
    this.g.coach.engage(); this.tapped=true
  }
  // 只由已隔離的量測入口呼叫。定位到這一段的操作前。
  preview(index:number){
    const s=this.sim
    s.index=clamp(Math.floor(index),0,25)
    s.distance=point(s.index); s.waiting=s.index!==25
    s.delay=0; s.finish=s.waiting?0:.001
    this.target(); this.g.step=s.stage; this.draw()
  }
  private lane(){
    const n=waves.indexOf(this.sim.index)
    return n<0?0:(n+this.phase)%2?4.4:-4.4
  }
  private target(){
    const s=this.sim,c=this.g.coach
    s.stage=s.index<=1?0:s.index<=17?1:2
    const i=s.index
    const split=s.waiting&&action(i)==='recall'
    const where=split?point(i)-(i>17?33:21):i===0?14:i===17?351:i===25?514:point(i)
    this.goal=along(where,split?5:i===17?-3:i===25?-2:this.lane(),V())
    this.goal.y+=i===25?3:1.45
    this.timedOut=this.returning=this.prompted=false; this.best=s.distance; this.idle=this.wrong=c.idle=0
    this.tapped=this.auto=false
    this.g.wave=s.index*2+Number(s.waiting)
    this.scene.stream=waves.includes(i)
  }
  private learn(skill:string){
    const g=this.g
    if(!g.save.tips.includes(skill)){
      g.save.tips.push(skill); g.audio.play('star',.58)
      g.hud.praise(skill==='k:stick'?'stick':'bite')
    }
  }
  private next(){
    const s=this.sim
    s.waiting=false
    if(s.index===25)s.finish=.001
    else s.index++
    this.target()
  }
  private press(help:boolean){
    const s=this.sim,g=this.g,k=action(s.index)
    if(help){
      s.assisted=this.blocked=true; this.blockedAt=g.input.n; g.coach.helpedStep()
    }else{
      this.learn('k:march-'+k); this.blocked=false
    }
    g.audio.play(k==='jaw'?'grab':k==='nest'?'deliver':'hook',.93,k==='recall'?1.24:1)
    g.buzz(22); g.fx.spark(this.goal,16)
    s.delay=k==='file'?1.9:k==='recall'?1.35:.75
    this.next()
    if(s.finish){s.delay=0;g.audio.playMusic('flight')}
  }
  private arrive(){
    const s=this.sim,g=this.g,i=s.index
    if(this.auto||this.returning){s.assisted=true;this.blocked=true;this.blockedAt=g.input.n;g.coach.helpedStep()}
    else if(!this.tapped)this.learn('k:stick')
    const split=breaks.includes(i)||waves.includes(i)&&Math.abs(s.lane-this.lane())>3
    if(!split&&i!==0&&i!==1&&i!==17&&i!==25){this.next();return}
    if(split){
      g.audio.play('splash'); g.fx.burst(g.player.b.c,24,.72,true); g.buzz(36)
    }
    s.waiting=true
    this.target()
  }
  tick(dt:number){
    const g=this.g,s=this.sim,c=g.coach,button=g.input.take('bite')
    g.hud.update(dt); this.reviewed-=dt
    if(s.finish)s.finish+=dt
    else if(s.delay>0){s.delay=Math.max(0,s.delay-dt);this.tapped=false}
    else {
      const [x,y]=g.input.move(), pushed=Math.hypot(x,y)>.16
      if(button||this.tapped||pushed&&g.input.n!==this.blockedAt){this.blocked=false;c.engage()}
      if(button||pushed)this.auto=false
      if(pushed&&!s.waiting)this.tapped=false
      this.idle+=dt
      const k=action(s.index), skill=s.waiting?'k:march-'+k:'k:stick'
      // 第一次先等親手操作。停滿 20 秒再示範一次，仍無進展才開一次救援。
      const help=!this.blocked&&c.canHelp&&this.idle>=(g.save.tips.includes(skill)?10:25)
      if(this.idle-dt<20&&this.idle>=20)this.replay()
      if(s.waiting){
        if(k==='recall'&&this.idle>=6&&!this.timedOut){this.timedOut=true;s.damage++;g.audio.play('splash',.72)}
        if(button||this.tapped||help)this.press(!button&&!this.tapped)
      }else{
        if(button){this.wrong++;this.reviewed=5}
        if(help&&!this.tapped){this.auto=s.assisted=true}
        const dot=x*c.dx-y*c.dy, forward=this.tapped||this.auto||dot>.18
        if(pushed&&!forward){this.wrong+=dt;this.tapped=false}
        if(g.save.assist&&this.wrong>=5.95&&!this.blocked){this.returning=true;s.assisted=true}
        if(pushed&&forward)this.returning=false
        const old=s.distance
        if(this.returning&&!forward){
          // 推反時先折回原路，只帶到眼前這個路標。仍按著也不能越過操作點。
          s.distance=Math.min(point(s.index),old+dt*4.1)
          s.lane*=Math.exp(-dt*2)
          if(s.distance>=point(s.index))this.arrive()
        }else if(forward){
          const speed=(g.daily?3.32:2.92)*(g.daily?.team==='scout'?1.12:1)
          s.distance=Math.min(point(s.index),old+speed*dt)
          const drift=pushed?x*(-c.dy)-y*c.dx:0
          const aim=this.lane()+drift*8
          s.lane=clamp(s.lane+clamp(aim-s.lane,-dt*4,dt*4),-6,6)
          if(s.distance>this.best+.32){this.best=s.distance;this.idle=this.wrong=0}
          if(s.distance>=point(s.index))this.arrive()
        }else if(pushed||g.save.assist&&this.idle>=6&&!this.blocked){
          const bring=g.save.assist&&this.idle>=6&&!this.blocked
          s.distance=bring?Math.max(old,Math.min(this.best,old+dt*3)):Math.max(this.best-4,0,old-dt*1.5)
          s.lane*=Math.exp(-dt*2)
        }
      }
    }
    this.draw(dt)
    return s.finish>=10
  }
  draw(dt=0){
    const s=this.sim,g=this.g,h=g.hud,c=g.coach
    this.scene.pose(dt)
    const p=g.player.b.c
    if(s.finish||s.delay){
      if(!this.cinematic||g.input.enabled){
        this.cinematic=true
        h.show(false);h.marker(null);h.way(false);h.gesture('');g.fx.scent=null;g.fx.hideWay()
        g.input.interrupt();g.input.enabled=false
      }
    }else{
      if(this.cinematic){
        this.cinematic=false;h.show(true);g.input.enabled=g.mode==='play'
      }
      const ready=s.waiting, k=ready||s.index<2||s.index===17||s.index===25?action(s.index):'file', demo=this.reviewed>0||this.idle>=5||this.wrong>=1
      const icon=ready&&k==='recall'?I.recall:s.index===25?I.nest:s.index===17?icons[2]:s.index===1?I.file:icons[s.stage]
      const strip=s.index*2+Number(ready)
      if(strip!==this.lastStrip){
        const row=icons.slice();row[s.stage]=icon
        if(s.index===1)row[1]=I.rain
        if(s.index===17)row[2]=I.nest
        h.b.steps.innerHTML=stepIcons(row,s.stage);this.lastStrip=strip
      }
      c.target=g.fx.scent=this.goal;c.path.update(p,this.goal,true)
      c.distance=c.path.length;c.idle=this.idle
      const du=Math.max(4,point(s.index)-s.distance), side=(this.lane()-s.lane)/du
      const x=.89+.46*side,y=.31-.6*side,l=Math.hypot(x,y)
      c.dx=x/l;c.dy=-y/l
      const hand=ready?'bite':'stick'
      if(ready||demo||!g.save.tips.includes('k:stick')||!g.input.busy&&!this.tapped)this.prompted=true
      const show=this.prompted&&!this.tapped
      const guide=this.auto||this.returning||this.idle>=6&&g.save.assist&&!this.blocked
      h.action(k,ready,ready,guide);h.way(!ready&&!show,c.dx,c.dy)
      h.gesture(show?hand:'',Math.round(c.dx*20)/20,Math.round(c.dy*20)/20,guide)
      h.marker(this.goal,c.distance,icon);h.track(g.engine.cam,dt,p,1.6)
    }
    this.scene.render(dt)
  }
}
