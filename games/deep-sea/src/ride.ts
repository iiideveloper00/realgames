import { clamp, DAILY, lerp, smooth } from './config'
import type { Game } from './game'
import type { Vector3 } from 'three'
import { V } from './util'
import { RideScene } from './rideScene'

type Button = 'suction'|'release'|'flare'|''
type Leg = {p:Vector3,stage:number,button:Button,seconds:number,aboard:boolean}

// p 是艇身到達的位置。吸盤落點在艇首前下方，與手指、光路共用同一個投影。
export class Ride {
  readonly deep:boolean
  readonly legs:Leg[]=[]
  readonly light=V()
  readonly target=V()
  readonly start:Vector3
  readonly scene:RideScene
  private day:string
  private coast:{visible:boolean}[]=[]
  private skipped=false
  private helped=false
  private carried=false
  private side=0
  private prev=V()
  private course=V()
  private moving=false
  loose=false
  private temporary=false
  private fired:Button=''
  // 航行中也能隨時鬆開。逆流讓艇跟不上，動物會回頭等玩家重新吸附。
  get optional(){return this.leg.aboard && !this.busy && !this.loose && this.fraction<1}
  correcting=false
  index=0
  fraction=0
  time=0
  alarm=0
  effect=0
  finale=0
  get root(){return this.scene.root}
  get leg(){return this.legs[this.index]}
  get stage(){return this.leg.stage}
  get action():Button{return this.busy?'':this.loose?'suction':this.fraction===1?this.leg.button:''}
  get busy(){return !!(this.effect||this.finale)}
  get distance(){return this.target.distanceTo(this.light)}
  get icon(){
    if(this.action)return this.action
    if(this.deep)return this.stage===0?'beluga':this.stage===2?'tide':this.leg.button==='flare'?'flare':this.leg.button==='suction'?'suction':'fish'
    return this.stage===0?'fish':this.stage===1?'ray':'summit'
  }
  get separation(){return this.temporary || this.loose?1-this.link:0}
  get previous(){return this.legs[this.index-1]?.p??this.start}
  get link(){
    if(this.finale&&!this.deep)return 0
    const t=smooth(0,.55,this.effect)
    if(this.temporary)return this.loose?t:1-t
    if(this.loose)return 0
    return this.leg.aboard ? this.leg.button==='release'?1-t:1 : this.leg.button==='suction'?t:0
  }
  get threat(){
    if(!this.deep)return -1
    return this.legs.findIndex((l,i)=>l.button==='flare' && i>=this.index)
  }
  constructor(readonly g:Game,ck:string){
    this.deep=g.mission===18
    const day=g.mission===DAILY?g.dv.day:null
    this.day=day?.key??'0'
    const flip=day && day.seed%2?-1:1
    this.start=V(-210,this.deep?-192:-38,24)
    let aboard=false
    const add=(x:number,y:number,z:number,stage:number,seconds:number,button:Button='')=>{
      this.legs.push({p:V(-210+x*flip,y,z),stage,button,seconds,aboard})
      if(button==='suction')aboard=true
      if(button==='release')aboard=false
    }
    if(!this.deep){
      add(4,-38,12,0,4,'suction')
      // 兩股逆流之間只有一個背流區，可以安全放開、換到蝠魟。
      const xs=[-4,-12,2,11,5,-8,6,13,2,-11,-5,9,2]
      xs.forEach((x,i)=>{
        const y=[-40,-34,-32,-36,-42,-40,-37,-34,-31,-27,-26,-22,-20][i]
        add(x+(day?day.cur*Math.sin(i+day.dir)*2:0),y,12-(i+1)*21,i<5?0:i<10?1:2,
          i===6?6:9.3,i===5||i===12?'release':i===6?'suction':'')
      })
    }else{
      add(-4,-190,12,0,4,'suction')
      // 每次脫隊先趕走魷魚，再回到媽媽背上。母子竄升的弧度逐段增加。
      let y=-190,z=12
      for(let i=0;i<16;i++){
        const danger=i===3||i===8||i===12
        const stage=i<3?0:i<13?1:2
        y+=i<8?9:12;z-=i<8?20:16
        const x=10*Math.sin(i*1.13+.5)
        add(x,y,z,stage,i>=13?6.4:8.85,danger?'release':'')
        if(danger){
          const dir=i===8?-1:1
          add(x+dir*13,y+2,z-10,1,5.2,'flare')
          y+=3;z-=18
          add(x-dir*2,y,z,1,6,'suction')
        }
      }
    }
    if(ck.startsWith('ride:'+g.mission+':'+this.day+':')){
      const a=ck.split(':').map(Number)
      if(this.legs[a[3]] && a[4]<=1000){
        this.index=a[3];this.fraction=a[4]/1000
        this.skipped=!!a[5];this.helped=!!a[6];this.carried=a[6]===2;g.dv.time=this.time=a[7]/10;this.alarm=a[8]/10;this.loose=!!a[9] && this.leg.aboard && this.fraction<1
      }
    }
    if(g.trial){
      if(ck==='cloud')this.index=3
      if(ck==='swap'){this.index=6;this.fraction=1}
      if(ck==='ray')this.index=9
      if(ck==='calf'&&this.deep){this.index=5;this.fraction=1;this.alarm=7}
      if(ck==='grip')this.fraction=1
      if(ck==='rush')this.index=this.legs.length-3
      if(ck==='summit'||ck==='breach'){this.index=this.legs.length-1;this.fraction=1;this.finale=.001}
    }
    g.ocean.env={day:this.deep?[1.32,.64,.38]:[.55,.76,.94],k:this.deep?.65:.79,
      vis:.68+(day?.vis??0)*.08,tint:this.deep?[1.22,.91,1.06]:[.61,.98,1.17],caus:1}
    this.coast=[g.life.group,g.dv.more.group,g.dv.arch.group,g.dv.base.group,g.dv.relic.group,
      ...(g.dv.c2?.lv??[]).map(l=>l.group)].filter(o=>o?.visible)
    for(const o of this.coast)o.visible=false
    this.locate()
    g.sub.reset(this.light.x,this.light.y,this.light.z,0)
    this.scene=new RideScene(g,this)
    g.hud.hud.classList.add('moon')
    g.scene.add(this.root)
    this.pose(0)
  }
  checkpoint(){
    return ['ride',this.g.mission,this.day,this.index,Math.floor(this.fraction*1000),+this.skipped,this.carried?2:+this.helped,
      Math.round(this.g.dv.time*10),Math.min(9999,Math.ceil(this.alarm*10)),+this.loose].join(':')
  }
  stars():[boolean,boolean]{return [!!this.finale&&!this.skipped,!!this.finale&&!this.helped&&!this.skipped]}
  use(manual:boolean){
    const k=this.action||(manual&&this.optional?'release':''),g=this.g
    if(!k)return
    this.fired=k;this.temporary=this.optional||this.loose
    this.effect=.001
    if(!manual)this.skipped=true
    if(k==='flare'){
      g.flash=.55;g.snd.play('ping',.92,1.34);g.fx.ink(this.target,14)
      if(this.alarm>12)this.helped=true
      this.alarm=0
    }else g.snd.play(k==='suction'?'servo':'blow',.81,k==='suction'?1.18:.83)
    const impact=this.temporary?this.scene.contact:this.target
    g.fx.bubbles(impact,32,1.6,.065)
    g.fx.sparks(impact,18,1,V(0,1,-1))
    if(manual)g.learn(k)
    g.save()
  }
  private advance(){
    const g=this.g
    if(this.index===this.legs.length-1){
      this.finale=.001;g.inp.clear();g.snd.play('whalemoan',.9,this.deep?.92:1.26)
    }else{
      if(this.deep&&this.leg.button==='release')this.alarm=.001
      this.index++;this.fraction=0
    }
    this.effect=this.side=0;this.moving=this.carried=false
    this.locate()
    g.save()
  }
  tick(dt:number,surge:number,side:number){
    const g=this.g,b=this.leg
    this.time+=dt
    if(this.finale){
      const t=this.finale
      this.finale+=dt
      if(this.deep)for(const a of [2.3,3.1,6.8,7.6])if(t<a&&this.finale>=a){
        g.snd.play('splash',.9,.8+a*.053);g.shake=.45
      }
      if(this.finale>=11.8){g.dv.done();return}
    }else if(this.effect){
      if(this.effect<.48 && this.effect+dt>=.48){
        g.shake=.46;g.snd.play(this.fired==='suction'?'grab':this.fired==='flare'?'squidhit':'glow',.83)
      }
      this.effect+=dt
      if(this.effect>=(this.fired==='flare'?1.8:1.08)){
        if(this.temporary){
          this.loose=!this.loose;this.temporary=false;this.effect=0
          this.moving=false;this.locate();g.save()
        }else this.advance()
      }
    }else{
      if(this.alarm){
        const old=this.alarm
        this.alarm+=dt
        if(Math.floor(this.alarm)!==Math.floor(old))g.snd.play('whaleclick',.7,1+clamp(this.alarm/12))
      }
      if(!this.action){
        const v=this.course.subVectors(this.target,this.light)
        const dot=(side*v.x-surge*v.z)/(Math.hypot(v.x,v.z)||1)
        const auto=g.helm.auto
        if(auto||this.correcting)this.carried=this.helped=true
        if(dot>.8 && b.aboard)this.moving=true
        const steer=auto?2.6:this.correcting?.35:this.moving?1:clamp(dot,-.25,1)
        this.side=lerp(this.side,dot<.25&&!auto&&!this.moving?side*2:0,1-Math.exp(-dt*2))
        this.fraction=clamp(this.fraction+dt*steer/b.seconds)
        this.correcting=false
        this.locate()
        if(this.fraction===1){
          if(!this.carried&&!auto&&!g.s.lab.pilot)g.learn('pilot')
          g.snd.play(b.button?'beep':'glow',.6,1+this.index%4*.13)
          g.fx.sparks(this.light,30,2.2,V(0,.4,1))
          if(!b.button)this.advance()
        }
      }
    }
    this.pose(dt)
  }
  private locate(){
    const b=this.leg,f=this.fraction
    this.g.step=b.stage
    this.light.lerpVectors(this.previous,b.p,f)
    this.light.x+=this.side*(1-f)
    this.target.copy(this.loose?this.light:b.p)
    // 到站後仍保留一小截通到生物背部的光路。
    this.target.y-=2.05;this.target.z-=2.35
  }
  private pose(dt:number){
    const s=this.g.sub
    this.prev.copy(s.pos)
    s.pos.copy(this.light)
    s.pos.y+=.13*Math.sin(this.time*1.45)
    if(this.separation){
      s.pos.y+=this.separation*.68
      s.pos.z+=this.separation*1.25
    }
    if(this.finale&&this.deep)this.scene.breach(s.pos)
    if(dt)s.vel.subVectors(s.pos,this.prev).multiplyScalar(1/dt)
    s.yaw=s.ty=lerp(s.yaw,Math.atan2(this.previous.x-this.leg.p.x,this.previous.z-this.leg.p.z)*.46,dt?dt*3:1)
    s.pitch=s.tp=this.deep?.25+.37*Math.sin(clamp(this.finale/7.4)*Math.PI*2):-.11
    s.roll=.05*Math.sin(this.time*1.6)-this.side*.08
    s.thrust=clamp(s.vel.length()*.36)
    s.lamp=!this.finale;s.track=this.target;s.near=7;s.expo=.45
    s.sync(dt)
    this.scene.update(dt)
  }
  camera(p:Vector3,look:Vector3){
    const a=this.light,t=this.finale,sw=smooth(0,3,t)
    const grab=this.effect?Math.sin(Math.PI*clamp(this.effect/1.08)):0
    const x=clamp((this.target.x-a.x)*.4,-5,5)
    // 上衝也要把下一束光留在步驟列下方。從側後方看，艇身和背鰭分開。
    const y=this.deep?5.9:2.7
    p.set(a.x+8.4-2*grab,a.y+5.2-grab,a.z+15.6-grab*2)
    look.set(a.x+x,a.y+y,a.z-6)
    if(this.deep&&t){
      const up=smooth(0,2.2,t),wide=smooth(5,9,t)
      p.set(a.x+8.4+up*(7+wide*9)-t*.9,lerp(a.y+5.2,3.6+wide*2,up),a.z+15.6+up*wide*8-t*2.8)
      look.set(a.x-t*.9,lerp(a.y+y,4.7,up)-4.9*wide,a.z-6-t*2.8)
      return 60-9*up*(1-wide)
    }else if(t){
      p.x-=sw*15;p.y+=sw*4;p.z+=sw*7
      look.y-=sw*6.8
    }
    return 60-6*grab
  }
  dispose(){
    this.g.hud.hud.classList.remove('moon','moonShow')
    for(const o of this.coast)o.visible=true
    this.g.sub.track=null
    this.scene.dispose()
  }
}
