import { MarkerPosition, stepIcons } from '../ui/hud'
import { clamp, lerp, smooth, V } from '../core/math'
import { active } from '../core/timers'
import { I, pic } from '../ui/icons'
import { Living, LINKS, type LivingSave } from './living'
import { LivingScene } from './livingScene'
import type { Game } from './game'

type XY=[number,number]
const dist=(e:PointerEvent,p:XY)=>Math.hypot(e.clientX-p[0],e.clientY-p[1])
const hide=(el:HTMLElement,v:boolean)=>{ if(el.hidden!==v)el.hidden=v }

export class LivingView {
  readonly sim:Living
  readonly root=document.createElement('div')
  readonly pad=document.createElement('div')
  readonly hand=document.createElement('i')
  readonly help=document.createElement('button')
  readonly pause=document.createElement('button')
  private from=document.createElement('b')
  private to=document.createElement('b')
  private arrow=document.createElement('div')
  private count=document.createElement('div')
  private scene:LivingScene
  private finger=-1; private pointerStart:XY=[0,0]; private end:XY=[0,0]
  private time=0; private demo=0; private hud=0; private value=''
  private linked=false
  private chain=false
  private dragged=false
  private strip=document.createElement('div')
  private route=document.createElement('div')
  private phase=-1
  private freeze=0
  private tap(){
    const s=this.sim
    if(!s.ready||this.g.mode!=='play')return
    this.g.coach.engage();this.chain=s.building
    this.apply(false,true)
  }
  constructor(private g:Game,raft:boolean,n:number,save?:LivingSave){
    const s=this.sim=new Living(raft,n,(g.daily?.day.seed??0)%11,save)
    this.scene=new LivingScene(g,s)
    const root=this.root
    root.className='burrow living'; this.pad.className='soil'
    this.from.innerHTML=s.raft?I.sides:I.bridge
    this.from.className='joinRing'; this.to.className='joinRing goalRing'
    this.arrow.className='crossArrow'; this.arrow.innerHTML=I.to
    this.hand.innerHTML=I.hand
    this.count.className='crossCount'
    this.pause.innerHTML=I.pause; this.pause.setAttribute('aria-label','暫停')
    this.pause.onclick=()=>g.pause()
    this.help.className='simpleAct'
    this.help.innerHTML=s.raft?I.sides:I.bridge
    this.help.setAttribute('aria-label',s.raft?'移到另一側':'接橋')
    this.help.onclick=()=>this.tap()
    this.strip.className='steps';this.route.className='thread'
    root.append(this.strip,this.route)
    root.append(this.pad,this.count,this.from,this.to,this.arrow,this.hand,this.help,this.pause)
    root.addEventListener('pointerdown',e=>e.stopPropagation())
    this.pad.addEventListener('pointerdown',e=>{
      if(e.clientX<28 && Math.abs(e.clientY-innerHeight/2)<29)return
      if(g.mode!=='play' || this.finger>=0 || !s.ready) return
      g.coach.engage()
      if(Math.min(dist(e,this.screen()),dist(e,this.screen(true)),dist(e,this.scene.project()),dist(e,this.scene.project(true)))>53){ s.miss(); this.demo=this.time; return }
      this.finger=e.pointerId; this.pointerStart=[e.clientX,e.clientY]; this.end=dist(e,this.screen())<=53?this.screen(true):this.scene.project(true)
      this.linked=this.dragged=false
      try{this.pad.setPointerCapture?.(e.pointerId)}catch{ /* 合成指標 */ }
      g.audio.play('grab',.38)
    })
    this.pad.addEventListener('pointermove',e=>this.moveFinger(e))
    this.pad.addEventListener('pointerup',e=>{
      if(this.finger!==e.pointerId || g.mode!=='play') return
      this.moveFinger(e)
      if(this.finger<0) return
      if(!this.dragged&&!this.linked)this.tap()
      else if(s.raft && s.drag===1) this.apply(false)
      else if(!this.linked) { s.miss(); this.demo=this.time }
      this.cancel()
    })
    for(const type of ['pointercancel','lostpointercapture'] as const)
      this.pad.addEventListener(type,e=>{ if(this.finger===e.pointerId)this.cancel() })
  }
  async prepare(){
    await this.scene.prepare(); await active()
    this.g.hud.root.appendChild(this.root)
    window.addEventListener('resize',this.resize)
    window.addEventListener('blur',this.cancel)
    this.g.audio.playMusic(this.sim.raft?'storm':'pot')
    if(this.sim.raft)this.g.audio.play('thunder',.62)
    this.draw()
  }
  dispose(){
    window.removeEventListener('resize',this.resize); window.removeEventListener('blur',this.cancel)
    this.g.audio.level('rain',0); this.scene.dispose(); this.root.remove()
  }
  private pins=[new MarkerPosition(),new MarkerPosition()]
  private placedAt=0
  private lastHero=V()
  private resize=()=>{ this.cancel(); for(const pin of this.pins)pin.reset(); this.draw() }
  screen(end=false):XY{
    const pin=this.pins[+end]
    // 兩個落指點共用較高的那一列，手勢光路只走水平。
    return [pin.x,Math.min(this.pins[0].y,this.pins[1].y)]
  }
  private position(end:boolean,dt:number,still:boolean){
    const [x,y]=this.scene.project(end),[hx,hy]=this.scene.hero()
    const {left,right,top,bottom,swap}=this.g.input
    const bx=swap?left+52:innerWidth-right-52
    const base=y-(end?60:98)
    let limit=base
    if(Math.abs(x-hx)<(end?60:78))limit=Math.min(limit,hy-(end?60:106))
    if(Math.abs(x-bx)<98)limit=Math.min(limit,innerHeight-bottom-(end?130:167))
    const pin=this.pins[+end],s=this.sim
    pin.place(s.building?-1:s.stage,dt,still,x,base,limit,top,
      Math.max(100,Math.min(y-34,limit+(end?12:58))))
  }
  cancel=()=>{ if(this.g.mode!=='play')this.chain=false;this.sim.cancel(); this.finger=-1 }
  private reviewing=false
  replay(){ this.reviewing=true; this.sim.replay=6; this.demo=this.time; this.hud=0 }
  private moveFinger(e:PointerEvent){
    if(this.finger!==e.pointerId || this.g.mode!=='play') return
    const s=this.sim
    if(dist(e,this.pointerStart)>18)this.dragged=true
    if(!s.raft){
      if(dist(e,this.pointerStart)>65){ this.cancel(); s.miss() }
      return
    }
    const dx=(this.pointerStart[0]-e.clientX)*s.side
    const travel=Math.max(1,Math.abs(this.pointerStart[0]-this.end[0]))
    s.drag=dx>=Math.max(32,travel*.42) && dist(e,this.end)<=69?1:clamp(dx/travel,0,.99)
  }
  private apply(help:boolean,tap=false){
    const s=this.sim, g=this.g, key=s.commit(help,tap)
    if(!key) return
    this.freeze=.055
    if(!s.building)this.chain=false
    this.linked=true; this.demo=this.time; this.hud=0
    if(key!=='assist' && !g.save.tips.includes(key)){
      g.save.tips.push(key); this.freeze=.16; g.hud.stars(this.root); g.audio.play('star',.8)
    }
    g.audio.play(s.raft?'splash':'hook',.82,.84+.035*s.links)
    g.buzz(15); this.scene.feedback()
    if(!s.building || help)this.cancel()
    if(help || s.links===1 || !s.building)g.persist()
  }
  tick(dt:number){
    const s=this.sim,g=this.g
    this.time+=dt
    if(this.freeze>0){this.freeze-=dt;dt*=.08}
    if(s.ready&&this.chain&&s.building){
      s.hold+=dt
      if(s.hold>=s.interval)this.apply(false)
    }else if(s.ready&&this.finger<0&&g.coach.due(s.idle,s.skill)){g.coach.helpedStep();this.apply(true)}
    const before=s.elapsed, event=s.tick(dt)
    if(event==='hit'){
      g.audio.play(s.raft?'splash':'thump'); g.buzz(42); this.scene.feedback(true)
    }else if(s.raft && before<s.deadline && s.elapsed>=s.deadline){
      this.scene.skim(); g.audio.play('splash',.54)
    }
    if(event==='next' || event==='land'){
      this.demo=this.time; this.hud=0
      g.audio.play(event==='land'?'star':s.strider?'rattle':'ui',.65)
      if(event==='land')g.audio.playMusic('flight')
    }
    this.scene.draw(dt)
    if((this.hud-=dt)<=0 || s.complete || this.from.hidden===(s.ready&&!this.chain&&(this.time>=3||this.reviewing))){ this.overlay(); this.hud=1/30 }
    return s.complete
  }
  draw(){this.scene.draw(0);this.overlay()}
  private overlay(){
    if(this.from.hidden)for(const pin of this.pins)pin.reset()
    const dt=this.time-this.placedAt
    this.placedAt=this.time
    const hero=this.g.player.b.c,still=hero.distanceToSquared(this.lastHero)<.0001
    this.position(false,dt,still);this.position(true,dt,still)
    this.lastHero.copy(hero)
    const s=this.sim, a=this.screen(), b=this.screen(true)
    this.from.classList.toggle('arrow',this.pins[0].arrow||a[1]<this.g.input.top+90)
    this.to.classList.toggle('arrow',this.pins[1].arrow||b[1]<this.g.input.top+80)
    const done=!!s.finish, active=s.ready&&!this.chain&&(this.time>=3||this.reviewing)
    const t=(this.time-this.demo)*(s.wrong>=2?.55:1)%1.68
    const show=active && (this.finger<0 || s.raft) && (!this.g.save.tips.includes(s.skill) || s.idle>=3 || s.replay>0 || s.wrong>=2)
    hide(this.hand,!show)
    if(show){
      const u=s.raft?smooth(.3,1.28,t):0
      const press=smooth(.02,.26,t)*smooth(1.53,1.32,t)
      this.hand.style.transform='translate('+(lerp(a[0],b[0],u)-28)+'px,'+(lerp(a[1],b[1],u)-20+press*10)+'px) rotate('+(a[0]<b[0]?65:-65)+'deg)'
    }
    const phase=done?2:s.raft?(s.ready?1:0):s.building?0:1
    const key=phase+(s.strider?3:0)
    if(this.phase!==key){
      this.phase=key
      this.strip.innerHTML=stepIcons(s.raft?[s.strider?I.jaw:pic('bigdrop'),pic('raft'),I.nest]:[pic('bridge'),pic('seed'),I.nest],phase)
    }
    hide(this.help,!s.ready||this.chain);hide(this.pause,s.complete)
    hide(this.from,!active);hide(this.to,!active);hide(this.arrow,!active);hide(this.route,!active)
    this.root.classList.toggle('helping',s.idle>=6&&this.g.save.assist)
    this.route.style.width=Math.abs(b[0]-a[0])+'px'
    this.route.style.transform='translate('+Math.min(a[0],b[0])+'px,'+a[1]+'px)'
    const meters=Math.round(this.scene.distance())+' mm'
    if(this.from.dataset.distance!==meters)this.from.dataset.distance=meters
    {
      const [x,y]=this.scene.project(),[hx,hy]=this.scene.hero()
      const close=Math.hypot(x-hx,y-hy)<80
      this.from.style.transform='translate('+a[0]+'px,'+a[1]+'px) scale('+(close?.8:1)+')'
      this.from.style.opacity=close?'.76':'1'
      this.to.style.transform='translate('+b[0]+'px,'+b[1]+'px)'
      this.from.style.setProperty('--fill',Math.round((s.raft?s.drag:s.hold/s.interval)*360)+'deg')
      this.from.classList.toggle('danger',s.stress>.64)
    }
    this.arrow.style.transform='translate('+((a[0]+b[0])/2)+'px,'+Math.max(this.g.input.top+78,a[1]-36)+'px) rotate('+(a[0]<b[0]?0:180)+'deg)'
    const value=s.building?s.links+' / '+LINKS:(s.stage+(s.ready?0:1))+' / '+s.count+(s.double?' · '+s.solved+'/2':'')
    if(value!==this.value){
      this.count.innerHTML=(s.building?I.bridge:s.raft?s.strider?I.jaw:I.rain:pic('seed'))+value
      this.value=value
    }
  }
}
