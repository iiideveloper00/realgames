import { V, clamp } from '../core/math'
import { active } from '../core/timers'
import { I } from '../ui/icons'
import { stepIcons } from '../ui/hud'
import type { Game } from './game'
import { GardenScene, road, arc, bed } from './gardenScene'

export interface GardenSave {
  index:number; progress:number; drift:number; damage:number
  delay:number; finish:number; assisted:boolean; blocked:boolean
  missed?:boolean; guided?:boolean
}

// 一段只接受一次點選。切口三段共用一條曲線，方向跟著大顎的切線轉。
export class Garden {
  sim={index:0,progress:0,drift:0,damage:0,stage:0,delay:0,finish:0,
    assisted:false,blocked:false,missed:false,guided:false}
  readonly first:number
  readonly spans:number
  readonly last:number
  private scene:GardenScene
  private goal=V()
  private from=V()
  private ahead=V()
  private idle=0
  private tapped=false
  private auto=false
  private review=0
  private hidden=false
  private prompted=false
  private lastStrip=-1
  private beat=0
  private hold=-1
  constructor(private g:Game,readonly hard:boolean,save?:GardenSave){
    this.first=hard?6:0
    this.spans=g.daily?14:hard?24:19
    this.last=hard?this.spans+16:24
    if(save)Object.assign(this.sim,save)
    this.scene=new GardenScene(g,this)
    this.target()
  }
  snapshot():GardenSave{
    const {stage,...save}=this.sim
    return save
  }
  get part(){return this.sim.index-this.first}
  get indoors(){return this.hard&&(this.part<0||this.part>=this.spans+5)}
  get plot(){return this.part<0?this.sim.index>>1:3+((this.part-5-this.spans)>>1)}
  get ready(){return this.indoors?this.sim.index===this.last||this.part<0&&this.sim.index%2===1||
    this.part>=0&&(this.last-this.sim.index)%2===0:this.part===1||this.sim.index===this.last}
  get cutting(){return this.part>=2&&this.part<=4}
  get cut(){return clamp((this.part-2+this.sim.progress)/3,0,1)}
  get span(){return this.part-5}
  get moving(){return this.span>=0&&this.span<this.spans}
  get travel(){return 14+20*clamp(this.span+this.sim.progress,0,this.spans)}
  get gust(){
    if(!this.moving)return 0
    const j=this.span+(this.g.daily?.day.seed??0)%5
    return (this.hard?.97:.66)*Math.sin(1.83*j+.5)*Math.sin(Math.PI*this.sim.progress)
  }
  private lane(j:number){
    return j<=0||j>=this.spans?0:Math.sin(j*1.72)*(this.hard?5:3)
  }
  position(t:number,out:ReturnType<typeof V>){
    if(this.indoors){
      const n=this.plot
      const start=n%3===0?bed(n,out).addScaledVector(this.from.set(-1,0,0),17):bed(n-1,out)
      return start.lerp(bed(n,this.ahead),this.ready?1:t)
    }
    if(this.part<=1)return road(this.part===1?0:(t-1)*14,0,out)
    if(this.cutting)return arc((this.part-2+t)/3,out)
    const j=this.span
    return road(14+20*Math.min(this.spans,j+t),this.lane(j)*(1-t)+this.lane(j+1)*t+this.sim.drift,out)
  }
  private target(){
    const s=this.sim
    s.stage=this.hard?this.part<0?0:this.indoors?2:1:this.part<5?0:this.span<13?1:2
    this.g.wave=s.index
    this.goal=V()
    this.position(1,this.goal).y+=1.1
    if(this.ready&&this.part!==1)this.goal.x+=3.3
    this.tapped=this.auto=false
    this.idle=this.beat=0;this.prompted=false
  }
  async prepare(){
    await this.scene.prepare();await active()
    const g=this.g
    g.hud.b.hud.classList.add('march')
    g.hud.show(true);g.hud.update(1);g.hud.gesture('')
    g.audio.playMusic(this.indoors?'nest':'pot')
  }
  dispose(){
    const g=this.g,h=g.hud
    h.b.hud.classList.remove('march');h.show(false);h.marker(null);h.gesture('');h.way(false)
    g.fx.hideWay();g.fx.scent=null;this.scene.dispose()
  }
  cancel(){this.tapped=this.auto=false}
  replay(){this.review=6;this.g.hud.replay()}
  tap(x:number,y:number){
    if(this.g.hud.hit(x,y)&&!this.hidden)this.tapped=true
  }
  preview(at:string){
    const s=this.sim
    s.index=at==='finale'?this.last:at==='wind'?this.first+4+Math.floor(this.spans/2):
      at==='carry'?this.first+5:at==='arc'?this.first+2:at==='edge'?this.first+1:at==='bed'?1:0
    s.finish=at==='finale'?.001:0
    s.delay=at==='parade'&&this.hard?3.8:0
    if(s.delay)s.index=this.first+15
    s.progress=s.drift=0
    this.target();this.g.step=s.stage;this.draw()
  }
  private get skill(){
    return this.ready?this.indoors?'mulch':this.part===1?'cut':'deliver':
      this.cutting?'arc':this.moving?'sail':'walk'
  }
  private advance(){
    const s=this.sim,g=this.g,action=this.skill
    const key='k:garden-'+action
    if(this.auto){
      s.blocked=true;this.hold=g.input.n;g.coach.helpedStep()
    }else if(!s.guided&&(!this.tapped||this.ready)&&!g.save.tips.includes(key)){
      g.save.tips.push(key);g.audio.play('star',.48)
    }
    if(this.ready){
      g.audio.play(action==='cut'?'bite':action==='mulch'?'scrape':'deliver')
      g.buzz(24);g.fx.crumbs(this.goal,12)
    }
    if(this.part===4){
      s.delay=1.65;g.audio.play('snap');g.buzz(36);g.fx.spark(this.goal,24)
    }
    if(action==='mulch'){
      s.delay=2.25;g.audio.play('hatch',.68)
      if(this.part===-1)return // 先看第三床萌芽，再切到巢外
    }
    if(this.moving&&this.hard&&this.span===9){s.delay=3.8;g.audio.play('shake')}
    if(s.index===this.last){
      s.finish=.001;s.delay=0;g.audio.playMusic('flight')
    }else {
      const was=this.indoors
      s.index++
      if(this.indoors!==was){s.delay=2.8;g.audio.playMusic(this.indoors?'nest':'storm')}
    }
    s.progress=s.drift=0;s.missed=s.guided=false
    this.target()
  }
  tick(dt:number){
    const g=this.g,s=this.sim,c=g.coach
    g.hud.update(dt);this.review-=dt
    if(s.finish)s.finish+=dt
    else if(s.delay){
      s.delay=Math.max(0,s.delay-dt)
      if(!s.delay&&this.part===-1){
        s.index++;s.delay=2.8;s.guided=false;this.target();g.audio.playMusic('storm')
      }
    }
    else {
      const [x,y]=g.input.move(),pushed=Math.hypot(x,y)>.16
      const button=g.input.take('bite'),dot=x*c.dx-y*c.dy
      if(button||this.tapped||pushed&&this.hold!==g.input.n){
        s.blocked=false;c.engage()
      }
      if(pushed&&!this.ready)this.tapped=false
      this.idle+=dt
      if(this.idle>=20&&this.idle-dt<20)this.replay()
      const known=g.save.tips.includes('k:garden-'+this.skill)
      const right=!s.blocked&&!this.ready&&dot>.16
      if(right||this.tapped||button&&this.ready)this.auto=false
      else if(g.save.assist&&!s.blocked&&this.idle>=(known?10:25)){
        this.auto=true;s.assisted=s.guided=true
      }
      if(this.ready){
        if(button||this.tapped||this.auto)this.advance()
      }else {
        const rescue=!right&&pushed&&this.idle>=6&&g.save.assist&&!s.blocked
        // 六秒先拉回中線。第一次推反不能靠持續按住直接切完。
        if(rescue&&!this.auto){
          s.drift*=Math.exp(-dt*3)
          if(s.progress<.22){
            s.progress=Math.min(.22,s.progress+dt*.12)
            s.assisted=s.guided=true
          }
        }
        if(this.auto||right||this.tapped){
          const steering=this.tapped||this.auto?1:dot/Math.max(.16,Math.hypot(x,y))
          const wind=Math.abs(this.gust),trim=clamp((steering-.62)*3,0,1)
          const base=this.cutting?.245:this.moving?.146:.18
          const boost=this.moving?1+wind*(trim*.96-.31):.65+trim*.35
          s.progress=Math.min(1,s.progress+dt*base*boost*(g.daily?.team==='scout'?1.12:1))
          s.drift=this.gust*(1-trim)*4.7
          if(Math.abs(s.drift)>2.5&&!s.missed){s.missed=true;s.damage++;g.audio.play('rattle');g.buzz(18)}
          if(!this.auto)this.idle=0
          if((this.beat-=dt)<=0){
            this.beat=this.cutting?.29:.55
            if(this.cutting){g.audio.play('bite',.54,1+this.cut*.55);g.fx.crumbs(this.scene.tip,3);g.buzz(6)}
            else g.audio.play('step',.38,1+wind*.45)
          }
          if(s.progress>=1)this.advance()
        }else if(this.moving&&pushed&&!rescue){
          if(!s.missed&&this.idle>1.5){s.damage++;s.missed=true;g.audio.play('rattle')}
          s.drift=clamp(s.drift-dt*y*3,-4,4)
        }
      }
    }
    this.draw(dt)
    return s.finish>=(this.hard?11:7)
  }
  draw(dt=0){
    const g=this.g,s=this.sim,h=g.hud,c=g.coach
    this.scene.pose(dt)
    if(s.finish||s.delay){
      if(!this.hidden||g.input.enabled){
        this.hidden=true;h.show(false);h.gesture('');h.way(false);h.marker(null)
        g.fx.hideWay();g.fx.scent=c.target=null;g.input.interrupt();g.input.enabled=false
      }
    }else{
      if(this.hidden){this.hidden=false;h.show(true);g.input.enabled=g.mode==='play'}
      const key=this.indoors?'garden':this.part<5?'jaw':s.index===this.last?'nest':this.hard?'wind':'leaf'
      const mark=this.indoors&&s.stage===0?I.jaw:this.hard&&this.part<5?I.leaf:!this.hard&&s.stage===2?I.nest:I[key]
      if(this.lastStrip!==s.index){
        const row=this.hard?[I.jaw,I.wind,I.garden]:[I.jaw,I.leaf,I.nest]
        row[s.stage]=mark
        h.b.steps.innerHTML=stepIcons(row,s.stage);this.lastStrip=s.index
      }
      const p=g.player.b.c
      c.target=g.fx.scent=this.goal;c.path.update(p,this.goal,true)
      c.distance=c.path.length;c.idle=this.idle
      const dir=this.scene.direction
      const a=Math.atan2(dir.y,dir.x)-this.gust*.78
      c.dx=Math.cos(a);c.dy=Math.sin(a)
      this.prompted ||= this.ready||this.review>0||this.idle>=5||!g.input.busy||!g.save.tips.includes('k:garden-'+this.skill)
      const hand=this.prompted
      const help=this.auto||s.blocked||this.idle>=6&&g.input.busy&&g.save.assist
      h.action(this.indoors&&s.stage===0?'jaw':key,this.ready,this.ready,help)
      h.way(!this.ready&&!hand,c.dx,c.dy)
      h.gesture(hand&&!this.tapped?this.ready?'bite':'stick':'',Math.round(c.dx*20)/20,Math.round(c.dy*20)/20,help)
      h.marker(this.goal,c.distance,mark);h.track(g.engine.cam,dt,p,1.5)
    }
    this.scene.render(dt)
  }
}
