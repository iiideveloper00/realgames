import type { Game } from './game'
import { DAILY, clamp, lerp, smooth } from './config'
import { Passage, TAU } from './floe'
import { FloeScene, radius } from './floeScene'
import { HAND } from './hud'
import { V, VP } from './util'
import type { Vector3 } from 'three'

export class FloeView {
  readonly h:Passage
  readonly scene:FloeScene
  private ui=document.createElement('div')
  private pad=document.createElement('div')
  private finger=document.createElement('i')
  private spot=document.createElement('i')
  private meter=document.createElement('div')
  private help=document.createElement('button')
  private beacon=document.createElement('div')
  private mark={p:V(),txt:'',k:'o' as const}
  private lamp=V()
  get tip(){return this.lamp}
  private owner=-1
  private last=-6
  private refresh=0
  private saveIn=4
  private lastTick=0
  private pressedAt=0
  private pressedArc=0
  private sweeping=false
  private lastCut=false
  private lastBreath=0
  private startDemo=0
  private lastSail=-6
  private get active(){return this.g.mode==='dive'&&!this.g.paused&&!this.g.held&&this.g.floe===this}
  constructor(private g:Game,ck:string){
    const h=this.h=new Passage(g.mission,ck,g.mission===DAILY?Number(g.dv.day!.key):0)
    h.guided=!!g.helm;h.precise=!!g.s.precise
    this.lastCut=h.cutting
    this.scene=new FloeScene(h,g.texs.t)
    g.scene.add(this.scene.root)
    const hud=g.hud
    hud.hint('');hud.doing(false);hud.reticle(0,0,0,'',0,false);hud.markers([],0);hud.danger(0)
    hud.hud.classList.add('polar')
    this.ui.className='polarHud'
    this.pad.className='melt'
    this.pad.setAttribute('aria-label','沿光圈融冰')
    this.finger.className='demonstrate';this.finger.innerHTML=HAND
    this.spot.className='lampTip'
    this.pad.append(this.finger,this.spot)
    this.beacon.className='hoistMark'
    this.meter.className='breath'
    this.help.className='iceHelp';this.help.textContent='協助'
    this.help.onclick=()=>{
      if (!this.active||!h.help)return
      this.cancel();h.assist();g.hud.toast('協助中');g.save();this.replay()
    }
    this.ui.append(this.pad,this.meter)
    if(!g.helm)this.ui.append(this.beacon,this.help)
    hud.hud.append(this.ui)
    this.pad.onpointerdown=e=>{
      e.preventDefault()
      if (!this.active || g.helm?.opening || this.sweeping || this.owner!==-1 || !h.cutting || h.opening)return
      if (this.trace(e,true)) {
        this.owner=e.pointerId;this.pad.setPointerCapture(e.pointerId)
        this.pressedAt=h.time;this.pressedArc=h.arc;this.sweeping=false
        g.snd.play('blow',.38,1.48)
      }
    }
    this.pad.onpointermove=e=>{
      if (!this.active||this.owner!==e.pointerId)return
      if (!this.trace(e,false))this.cancel()
    }
    this.pad.onpointerup=e=>{
      if(this.owner!==e.pointerId)return
      if(this.active && this.trace(e,false) && g.helm && !h.opening && h.time-this.pressedAt<.38 &&
         Math.abs(this.pressedArc-h.arc)<.03){
        // 單點光點會跟著冰縫走，只有親手描完才記錄畫圈。
        this.sweeping=true;h.assisted=true;g.snd.play('blow',.5)
      }
      this.cancel()
    }
    this.pad.onpointercancel=this.pad.onlostpointercapture=e=>{if(this.owner===e.pointerId)this.cancel()}
    g.objs.push(this.mark);g.sub.lamp=true
    g.ocean.env={day:[.19,.34,.51],k:.5,vis:.77,tint:[.53,1.03,1.14],caus:.62}
    if(h.day){
      const d=g.dv.day!
      g.ocean.env.day=[[.52,.68,.82],[.82,.38,.29],[.09,.19,.37]][d.time] as [number,number,number]
      g.ocean.env.vis=.68+.28*d.vis;h.crossFlow=.36*d.cur
    }
    this.replay();this.pose(0,0);this.display()
  }
  // 仰視鏡頭在冰面正下方，半徑由垂直視角和實際水深推算。
  get r(){return VP.h*radius/(2*(16.45-(this.g.helm?.zoomIce??0))*Math.tan(Math.PI/6))}
  private trace(e:PointerEvent,down:boolean){
    const h=this.h, x=e.clientX-VP.w/2,y=e.clientY-VP.h/2
    h.precise=!!this.g.s.precise
    const ok=h.touch(Math.atan2(x,-y),Math.hypot(x,y)/this.r,down)
    if(!ok){this.g.snd.play('creak1',.3,1.55);this.replay();return false}
    if(!down && h.opening){
      this.g.s.lab.melt=1
      this.cancel();this.g.save()
    }
    if (!down && Math.abs(h.arc-this.lastTick)>.34) {
      this.lastTick=h.arc; this.g.snd.play('tick',.49,.82+Math.abs(h.arc)*.12)
      this.g.fx.bubbles(this.lamp,5,.17,.045)
    }
    this.last=h.time
    return true
  }
  get drawing(){return this.owner!==-1 || this.sweeping}
  cancel(){this.owner=-1;this.h.cancel()}
  replay(){this.last=-6;this.startDemo=this.h.time;this.refresh=0}
  tick(dt:number,surge:number,side:number){
    const {h,g}=this
    if (!dt)return
    if (!h.cutting && g.inp.lt)this.lastSail=h.time
    if(this.sweeping && h.cutting && !h.opening){
      h.arc+=(h.arc<0?-1:1)*dt*2.2
      if(Math.abs(h.arc)>=TAU){h.arc=Math.sign(h.arc)*TAU;h.opening=.001;this.sweeping=false}
    }
    const old=h.opening, event=h.advance(dt,surge,side)
    if (event){
      this.cancel();this.replay()
      if(g.helm)this.last=h.time
      if(event==='done'){g.dv.done();return}
      if(event==='retry'){g.snd.play('alarm');g.hud.toast('再試一次');g.shake=.45}
      else g.snd.play('scanok',.55)
      g.save()
    }
    if (h.opening && old<=.001) {
      g.snd.play('crack');g.shake=.7
      g.fx.bubbles(this.mark.p,65,4,.09);g.snd.play('creak2',.8,.73)
    }
    if(h.opening>=1.1 && old<1.1) {g.snd.play('splash');if(h.pod)g.snd.play('whalemoan',.64,1.6)}
    if(h.final && h.opening>=3.35 && old<3.35)g.snapCam=true
    if(h.final && h.opening>=4.53 && old<4.53){g.shake=.42;g.snd.play('splash',1,.84)}
    if(h.pod && h.final && h.opening>=4.8 && h.opening<7.1 && h.opening>=this.lastBreath){
      this.lastBreath=h.opening+.47;g.snd.play('blow',.61,1.13+h.opening*.04)
    }
    if(h.cutting!==this.lastCut){
      this.lastCut=h.cutting;g.snapCam=true;g.inp.clear();this.replay()
    }
    if (h.pod && !h.opening && h.air<9 && Math.floor(h.air)!==Math.floor(h.air+dt))g.snd.play('beep',.42,1.42)
    this.pose(dt,surge)
    if((this.refresh-=dt)<=0){this.refresh=.045;this.display()}
    if((this.saveIn-=dt)<=0){this.saveIn=4;g.save()}
  }
  private pose(dt:number,surge:number){
    const {h,g}=this,[x,z]=h.target,s=g.sub,t=h.opening
    const up=h.final?smooth(1.4,4.7,t):0
    this.mark.txt=h.hole?'呼吸孔':'冰脊'
    this.mark.p.set(x,h.hole?-1.6:-10,z)
    this.lamp.set(x+radius*Math.sin(h.angle),-1.62,z+radius*Math.cos(h.angle))
    const aim=h.cutting?this.lamp:this.mark.p
    const cut=h.cutting ? h.final?1:smooth(4.6,3.7,t) : 0
    s.pos.set(lerp(h.x,x-5.95,cut)+up*(h.pod?4.75:5.95),lerp(-10,-9,cut)+up*8.74+.12*Math.sin(h.time*2),lerp(h.z,z+1.8,cut)+up*(h.pod?.85:-1.8))
    s.yaw=s.ty=-1.25*cut+up*.73;s.pitch=s.tp=.63*cut*(1-up);s.roll=.046*Math.sin(h.time*1.7)
    s.thrust=h.cutting?up*.2:Math.max(0,surge);s.vel.set(0,0,-s.thrust*2.5)
    s.sync(dt);s.track=aim;s.expo=.6;s.lamp=up<.8
    this.scene.update(this.lamp)
    g.ocean.env.k=.47+smooth(.18,1.44,t)*.31
    g.ocean.env.caus=.4+smooth(.3,1.6,t)*.64
  }
  camera(p:Vector3,look:Vector3){
    const h=this.h,[x,z]=h.target,t=h.opening
    if(!h.cutting){
      p.set(h.x,-9.3,h.z+(this.g.helm?7.4:9.8))
      look.set(h.x+clamp(h.dx,-7,7)*.58,-7.2,h.z-11)
    }else if(h.final && t>=3.35){
      const a=(t-3.35)*.092-.38
      const leave=h.pod?smooth(7.23,10,t):0
      const r=h.pod?9.2:10.8
      p.set(x+Math.sin(a)*r,2.35+.35*Math.sin(t*.72)+leave*2,z+Math.cos(a)*r-9*leave)
      look.set(x,h.pod?.92-.62*leave:1.64,z-(h.pod?1:0)-10*leave)
    }else {
      const k=smooth(.05,2.84,t)
      p.set(x,-18+7*k,z+.001+5*k)
      look.set(x,-1.55,z)
    }
    return h.pod&&h.final&&t>=3.35 ? 48 : 60
  }
  marker(x:number,y:number){
    if(this.h.cutting)return
    const pos='translate('+Math.round(clamp(x,VP.w*.26,VP.w*.74))+'px, '+Math.round(clamp(y,VP.h*.28,VP.h*.73))+'px)'
    if(this.beacon.style.transform!==pos)this.beacon.style.transform=pos
  }
  private display(){
    const {h,g}=this,cut=h.cutting&&!h.opening, sailing=!h.cutting
    this.pad.hidden=!cut;this.help.hidden=!h.help;this.beacon.hidden=!sailing
    this.meter.hidden=h.final&&h.opening>2
    g.hud.hud.classList.toggle('tracing',!sailing)
    const a=Math.atan2(h.dx*.7,h.dz)
    g.hud.pulse(.05);g.hud.putStick()
    if(!g.helm)g.hud.hint(sailing && (h.time-this.lastSail>=3 || h.showing || h.time-this.startDemo<.6)?'stick':'','',a)
    if(!g.helm)g.hud.aim(sailing?a:null,0)
    const label=h.pod ? (h.index+1)+' / '+h.points.length+'　'+Math.ceil(h.opening?38:h.air)+' s' : sailing?Math.ceil(h.distance)+' m':''
    if(this.meter.textContent!==label)this.meter.textContent=label
    this.meter.classList.toggle('urgent',!h.opening&&h.air<9)
    this.meter.style.setProperty('--air',h.opening?'1':clamp(h.air/38).toFixed(3))
    if(!cut)return
    const r=this.r, sign=h.arc<0?-1:1
    this.pad.style.setProperty('--radius',r+'px')
    this.pad.style.setProperty('--start',(h.start+Math.min(0,h.arc))+'rad')
    this.pad.style.setProperty('--sweep',Math.abs(h.arc)+'rad')
    this.pad.classList.toggle('cold',h.hot>0)
    const at=(a:number)=>'translate('+Math.round(r*Math.sin(a))+'px,'+Math.round(-r*Math.cos(a))+'px)'
    this.spot.style.transform=at(h.angle)
    const hidden=this.sweeping || !!g.helm?.opening || (h.time-this.last<3&&!h.showing)
    if(!hidden&&this.finger.hidden)this.startDemo=h.time
    this.finger.hidden=hidden
    if(hidden)return
    const u=(h.time-this.startDemo)%5.3
    this.finger.style.transform=at(h.angle+sign*Math.min(TAU-Math.abs(h.arc),Math.max(0,u-.55)*1.45))
    this.finger.style.opacity=u>4.94?'0':'1'
  }
  dispose(){
    this.cancel();this.scene.dispose();this.ui.remove()
    this.g.hud.hud.classList.remove('polar');this.g.hud.hud.classList.remove('tracing')
    this.g.hud.hint('');this.g.hud.aim(null,0);this.g.sub.track=null
  }
}
