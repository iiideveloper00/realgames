import type { Game } from './game'
import { DAILY, clamp, lerp, smooth } from './config'
import { V } from './util'
import { U, waveH } from './ocean'
import { MoonScene } from './moonScene'
import type { Vector3 } from 'three'

// 光斑的航點。前三窩沿沙嘴分布，第四窩留在第一道破網後方。
const lane = [
  [4,25],[-6,8],[6,-10],[-2,-26],[3,-42],
  [-9,-59],[-11,-77],[-2,-95],[10,-111],[8,-130],
  [0,-146],[-8,-164],[4,-183],[9,-201],[0,-222]
]
const nests = [0,1,2,5]
const danger:Record<number,'flare'|'snip'> = {3:'flare',5:'snip',7:'flare',9:'snip',12:'flare'}
const start = V(-155,-6.6,35)

export class Moon {
  readonly scene:MoonScene
  get root(){return this.scene.root}
  readonly path:Vector3[]
  readonly light=start.clone()
  readonly young=Array.from({length:8},()=>V())
  readonly heading=new Float32Array(8)
  private delta=V()
  private aim=V()
  private coast: {visible:boolean}[]=[]
  private day:string
  private helped=false
  private skipped=false
  correcting=false
  private carried=false
  private crossed=false
  private drift=0
  private moved=0
  private glow=0
  private warned=false
  private release=0
  index=0
  count=0
  finale=0
  time=0
  skipIntro(){if(this.intro)this.time=1.85}
  get intro(){return !this.index && this.time<1.85}
  get stage(){return this.index<4?0:this.index<10?1:2}
  get target(){return this.path[this.index]}
  get distance(){return this.light.distanceTo(this.target)}
  get action(){return this.crossed && !this.release ? danger[this.index]??'':''}
  get busy(){return !!(this.finale || this.release)}
  get icon(){return danger[this.index] ?? (this.stage===0?'hatch':this.stage===1?'snip':'tide')}
  get net(){return danger[this.index]==='snip'}
  constructor(private g:Game,ck:string){
    const daily=g.mission===DAILY?g.dv.day:null
    this.day=daily?.key??'0'
    this.drift=daily ? Math.sin(daily.dir)*daily.cur*.22 : 0
    this.path=lane.map(([x,z],i)=>V(-155+x*(daily && daily.seed%2?-1:1),danger[i]==='flare'?-4.4:-6.6,z))
    if(ck.startsWith('moon:'+g.mission+':'+this.day+':')){
      const a=ck.split(':').map(Number)
      this.index=clamp(a[3],0,lane.length-1)
      this.helped=!!a[4];this.skipped=!!a[5];g.dv.time=a[6]/10
    }
    if(g.trial){
      if(ck==='shoal')this.index=2
      if(ck==='shadow')this.index=3
      if(ck==='net')this.index=5
      if(ck==='tide')this.index=13
      if(ck==='home'){this.index=14;this.finale=.001}
    }
    this.light.copy(this.index?this.path[this.index-1]:start)
    if(this.finale||g.trial&&(ck==='shadow'||ck==='net')){
      this.light.copy(this.target);this.crossed=true
    }
    this.count=nests.filter(n=>n<this.index).length*2
    this.young.forEach((p,i)=>{
      const inPod=i<this.count
      p.copy(inPod?this.light:this.path[nests[i>>1]])
      p.x+=(i%2?1:-1)*(inPod?1.2+(i%3)*.68:.86)
      p.z+=inPod?1+i*.43:(i%2-.5)*.8
      if(!inPod)p.y=-7.1
    })
    g.ocean.env={day:[.075,.14,.29],k:.24,vis:daily?.vis===2?1.05:.76,tint:[.56,.94,1.38],caus:.68}
    g.step=this.stage
    g.sub.reset(this.light.x,-5.1,this.light.z+6,0)
    this.scene=new MoonScene(g,this)
    // 避免從舊海域直接切過來時留下鏡頭前的魚和遠處海拱。
    this.coast=[g.life.group,g.dv.arch.group,g.dv.base.group,g.dv.relic.group,
      ...(g.dv.c2?.lv??[]).map(l=>l.group)].filter(o=>o?.visible)
    for(const o of this.coast)o.visible=false
    g.scene.add(this.root)
    g.hud.hud.classList.add('moon')
    this.pose(0)
  }
  checkpoint(){
    // 重進時從上一個安全點接回，已使用的協助不能藉重讀洗掉。
    return ['moon',this.g.mission,this.day,this.index,+this.helped,+this.skipped,Math.round(this.g.dv.time*10)].join(':')
  }
  stars():[boolean,boolean]{return [!!this.finale&&!this.helped,!!this.finale&&!this.skipped]}
  use(manual:boolean){
    const k=this.action,g=this.g
    if(!k)return
    this.release=.001
    if(!manual)this.skipped=true
    else g.learn(k)
    g.snd.play(k==='flare'?'glow':'servo',.85,1.18)
    g.snd.play(k==='flare'?'ping':'crack',.65,1.35)
    if(k==='flare')g.flash=.6
    g.shake=.36
    g.fx.bubbles(this.light,35,1.3,.07)
    g.fx.sparks(this.light,24,.9,V(0,1,-1))
    g.save()
  }
  private advance(){
    const g=this.g
    const group=nests.indexOf(this.index)
    if(group>=0){
      this.count+=2
      g.snd.play('scanok',.72,1+group*.12)
      g.fx.sparks(this.light,18,1.4,V(0,.5,0))
    }
    if(this.index===lane.length-1){
      this.finale=.001;g.inp.clear();g.snd.play('whalemoan',.65,1.3)
    }else this.index++
    this.release=this.moved=0;this.warned=this.crossed=this.carried=false
    g.step=this.stage
    g.save()
  }
  tick(dt:number,surge:number,side:number){
    const g=this.g,h=g.helm,p=this.light
    if(this.intro && this.time+dt>=1.85)g.snapCam=true
    this.time+=dt
    if(this.finale){
      const t=this.finale
      this.finale+=dt
      if(t<4.2&&this.finale>=4.2)g.snd.play('splash',.7)
      if(this.finale>=12){g.dv.done();return}
    }else if(this.release){
      this.release+=dt
      if(this.release>1.55)this.advance()
    }else if(!this.crossed){
      const before=this.distance
      if(h.auto||this.correcting){this.helped=this.carried=true;this.correcting=false}
      const v=this.delta.set(side,0,-surge).clampLength(0,1)
      if(v.lengthSq()){
        const pace=h.auto?5.6:1.62
        p.addScaledVector(v,dt*pace)
        p.x+=this.drift*dt
        const last=this.index?this.path[this.index-1]:start
        // 沿狹窄航道移動，未剪斷的網不讓光斑越過。
        p.z=clamp(p.z,this.target.z,last.z+2)
        const t=clamp((p.z-last.z)/(this.target.z-last.z))
        const x=lerp(last.x,this.target.x,t)
        p.x=clamp(p.x,x-4,x+4)
        if(p.z>16)p.x=Math.min(p.x,-150.5) // 右岸是露出水面的沙嘴
        p.y=lerp(last.y,this.target.y,t)
      }
      if(!h.auto)this.moved+=Math.max(0,before-this.distance)
      if(danger[this.index] && this.distance<10 && !this.warned){
        this.warned=true;g.snd.play('creak1',.55,.7)
      }
      if(this.distance<.65){
        p.copy(this.target);this.crossed=true
        if(!this.carried && this.moved>5 && (g.s.lab.guide??0)<2)g.learn('guide')
        if(!danger[this.index])this.advance()
        else g.snd.play('beep',.58,1.25)
      }
    }
    this.pose(dt)
  }
  private pose(dt:number){
    const {g,light:p,finale:end,time:t}=this,s=g.sub
    const rise=smooth(1.6,5.3,end),away=smooth(3,12,end)
    const close=this.distance<7
    const flash=danger[this.index]==='flare'&&this.release?Math.exp(-this.release*2.6):0
    this.glow=flash
    const q=this.aim.set(p.x-2.75,-5.25,p.z+6.4)
    q.y+=rise*5.06+.09*Math.sin(t*1.45)
    if(dt){
      s.vel.subVectors(q,s.pos).multiplyScalar(3.6)
      s.pos.lerp(q,1-Math.exp(-3.6*dt))
    }else s.pos.copy(q)
    s.yaw=s.ty=Math.atan2(s.pos.x-p.x,s.pos.z-p.z)
    s.pitch=s.tp=.15*rise-.08;s.roll=.04*Math.sin(t*1.7)
    s.thrust=clamp(s.vel.length()*.45)
    s.sync(dt);s.track=p;s.lamp=end<2;s.near=6;s.expo=.21+flash*2.3
    const bunch=this.action||this.release
    for(let i=0;i<this.count;i++){
      const a=this.young[i],dir=i%2?1:-1
      const delay=i===7?1.35:i*.095
      // 落在最後的小龜多跟燈一會，再加速追上同伴。
      const run=Math.max(0,end-delay)+(i===7?2.4*smooth(6,11,end):0)
      const spread=(bunch?.72:1)+away*.62
      q.set(p.x+dir*(1.05+(i%3)*.73)*spread+.39*Math.sin(t*1.6+i)+away*4,
        -6+.19*Math.sin(t*2.6+i),p.z+.65+(i>>1)*1.2+.36*Math.cos(i*3+t)-run*(1+away*1.3))
      q.y=lerp(q.y,waveH(q.x,q.z,U.uTime.value)+.04,smooth(1.2,4.75,run))
      const turn=Math.atan2(a.x-q.x,Math.max(.42,a.z-q.z))
      this.heading[i]+= (turn-this.heading[i])*(1-Math.exp(-3*dt))
      a.lerp(q,1-Math.exp(-dt*(1.7+.24*(i%3))))
      if(run>4)a.y=lerp(a.y,waveH(a.x,a.z,U.uTime.value)+.085,smooth(4,5,run))
    }
    this.scene.update(this.release,flash,close)
  }
  camera(p:Vector3,look:Vector3){
    const a=this.light,t=this.finale,up=smooth(2.1,5.4,t),run=smooth(4,12,t)
    if(this.intro){
      p.set(-150,1.35,31-this.time*1.6)
      look.set(-146,.5,21-this.time)
      return 51
    }
    const x=clamp((this.target.x-a.x)*.23,-3,3)
    p.set(a.x+2.9-4*up,-1.06+3.7*up,a.z+15.6-1.4*this.glow-up*8-run*17)
    look.set(a.x+x+run*3,-4.57+4.96*up,a.z-5-run*21)
    if(this.release && this.icon==='snip'){
      const cut=Math.sin(Math.PI*this.release/1.55)
      p.z-=cut*2.8;p.y-=cut*1.15
    }
    if(t>0 && t<4){
      const sweep=Math.sin(t*Math.PI/4)
      p.z-=8*sweep;p.y-=2.2*sweep
    }
    return 54-6*up
  }
  dispose(){
    this.g.hud.hud.classList.remove('moon','moonShow')
    for(const o of this.coast)o.visible=true
    this.g.sub.track=null
    this.scene.dispose()
  }
}
