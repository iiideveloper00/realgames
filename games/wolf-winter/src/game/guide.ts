import { Vector3 } from 'three'
import type { Game } from './game'
import { clamp, dist, wrap, type P2 } from './creature'
import { S } from '../core/save'
import { VIEW } from '../render/shared'
import { ICON, type Icon } from '../ui/icons'
import { isRelay, isChorus } from './daily'
import { Descent } from './descent'
import { Roundup } from './roundup'
import { Crossing } from './crossing'
import { Route } from './route'

const plans: Record<string, [string, string, string]> = {
  family:['head howl scent','intro move come','howl answer'],
  elk:['elk flank pounce','near observe','plan flank'],
  ice:['follow ice home','intro walk','ice'],
  night:['meat bear howl','intro wait','fight retreat'],
  musk:['musk pounce dash','near','ring'], gorge:['scent dig dash','climb','dig meet'],
  cub:['pounce stalk carry','walk leap','vole hide'],
  floe:['floe carry home','shore calve','chase'],
  sow:['stalk carry bear','sneak','back'],stand:['claw carry howl','wait waves','snatch thief'],
  relay:['howl scent carry','call','trail find'], chorus:['head howl pounce','',''],
  ski:['ski dash pounce','',''],rush:['ski carry pounce','',''],
  ford:['bridge carry home','timber falling','fetch lift'],
  haven:['bridge carry home','timber falling','fetch lift'],
  raven:['raven follow dig','seekBird sky','followBird'],
  herding:['flank herding safe','',''], pass:['flank herding pass','',''],
  hare:['scent dash pounce','track','chase'],patrol:['scent claw howl','walk','lone join']
}

export class Guide {
  route: Route
  goal: P2
  distance=0
  angle=0
  action: Icon | ''=''
  mark: Icon='follow'
  walk=false
  auto=false
  idle=0
  away=0
  slow=0
  intro=3
  peek=0
  mistakes=0
  private shielding=false
  private dodge={x:0,z:0}
  private dodgeTime=0
  hide: 'manual'|'help'|''=''
  evade(from:P2,side:string){
    const g=this.g,p=g.player.pos,a=Math.atan2(from.x-p.x,from.z-p.z)
    const turn=side==='right'?-1:1
    for(const d of [4,-4,2.5,-2.5]){
      const q=this.dodge
      q.x=p.x+Math.cos(a)*turn*d;q.z=p.z-Math.sin(a)*turn*d
      if(!this.route.blocked(p,q)&&!g.stage.forest.collide(this.pos.set(q.x,0,q.z),.45)){
        this.dodgeTime=1.25
        return
      }
    }
    this.dodgeTime=0
  }
  private lastStep=''
  private lastFeat=-1
  private best=Infinity
  private previous=Infinity
  private grab=-1
  private reclaim=0
  private engaged=false
  private moveHelped=false
  get waitingForMove(){return !this.moveHelped && (!this.engaged || this.g.coach.owes('move'))}
  private waiting=false
  get awaitInput(){return this.waiting||this.auto&&this.g.mission?.step!=='followBird'}
  private actionTime=0
  private success=0
  private pulse=0
  private sniff=0
  private chime=0
  private lastIcon=''
  private lastCell=-1
  private role='goal'
  private currentIcon=''
  private time=0
  private previousGoal?:P2
  private glow?: {value:number}
  private pos=new Vector3()
  private look=new Vector3()
  private screen={x:0,y:0,on:false,behind:false}
  private body={...this.screen}
  private top={...this.screen}
  private heroTop={...this.screen}
  private height=1.25
  marker={x:0,y:0,edge:false}
  private drawing=0
  private plan: string[][]
  private key:string
  private badge:HTMLElement
  private text:HTMLElement
  private pointer:HTMLElement
  private dots:HTMLElement[]
  private dotCount=0
  private lastDraw=-1
  private lift=0
  private raised=false
  private liftTime=0
  private anchor={yaw:0,px:0,pz:0,x:0,z:0,w:0,h:0,spot:null as {x:number,y:number}|null}
  private circle:HTMLElement
  private steps:HTMLElement
  private button:HTMLElement
  private hud:HTMLElement
  private alternatives:HTMLElement[]=[]
  constructor(private g:Game){
    const m=g.mission!, T=m.T, h=g.hud.root
    this.key=T ? isRelay(T)?'relay':isChorus(T)?'chorus':T.type : ['family','elk','ice','night'][Math.min(S.m,3)]
    this.plan=plans[this.key].map(s=>s.split(' '))
    this.route=new Route(g)
    this.goal=m.lead() || g.goal || g.player.pos
    this.hud=h
    this.badge=h.querySelector('.mk')!
    this.text=h.querySelector('.meters')!
    this.steps=h.querySelector('.steps')!
    this.button=h.querySelector('.b1')!
    this.pointer=this.badge.querySelector('i')!
    this.dots=Array.from(h.querySelectorAll<HTMLElement>('.snowline i'))
    for(const dot of this.dots)dot.style.opacity='0'
    this.circle=h.querySelector('.arrival')!
    h.classList.add('simple','preview')
    if(m instanceof Crossing){
      this.skipIntro()
      this.waiting=!!S.run?.crossing?.waiting
      h.classList.add('crossing')
    }
    if(this.key==='family')this.skipIntro()
    if(this.key==='raven'){
      this.skipIntro()
      this.waiting=!!S.run?.raven?.waiting
    }
    this.layout()
    if(m instanceof Roundup)m.boardTap=(x,y)=>this.tap(x,y)
    g.input.onGrab=()=>{this.touch();this.walk=false;this.away=0}
    g.input.onTarget=(x,y)=>this.tap(x,y)
    g.input.onAction=()=>this.press(false)
    g.player.screenMove=true
    this.button.classList.remove('quiet','dull','hot')
    this.button.classList.add('lock')
    this.update(0)
  }
  layout(){
    this.hud.classList.toggle('swap',this.g.input.swapped=!!S.swapped)
    this.g.hud.rehand()
  }
  get easy(){return S.assist!==false}
  touch(){
    if(this.waiting)this.idle=this.actionTime=0
    this.engaged=true;this.waiting=this.auto=false;this.reclaim=.6
  }
  // 從未操作過，只帶過一步。下一個示範留在原位，直到玩家接手。
  canHelp(skill:string,seconds:number){
    if(this.g.mission instanceof Crossing){
      if(!this.easy||this.waiting||this.g.input.busy||seconds<(S.hands[skill]?10:23))return false
      this.waiting=true
      return true
    }
    const raven=this.key==='raven'
    if(!this.easy||this.waiting||this.g.input.busy||(!raven&&this.reclaim)||seconds<(S.hands[skill]&&this.key!=='family'?10:23))return false
    this.waiting=this.key==='raven'||!this.engaged
    return true
  }
  celebrate(){
    if(this.success>0)return
    this.success=.35
    this.g.sound.play('chime',.65,1.45)
    this.g.buzz(28)
    this.hud.classList.remove('spark')
    requestAnimationFrame(()=>this.hud.classList.add('spark'))
  }
  freeze(dt:number){
    const stop=this.success>.18
    this.success=Math.max(0,this.success-dt)
    return stop
  }
  skipIntro(){this.intro=0;this.hud.classList.remove('preview');this.g.stage.forest.maskOpening?.()}
  get opening(){return this.intro>0}
  private miss(){
    if(++this.mistakes>=2){
      this.slow=1.4;this.mistakes=0;this.g.hud.rehand()
    }
  }
  private tap(x:number,y:number){
    const g=this.g, m=g.mission
    if(g.state!=='play'||g.hidden||g.inCine||this.opening||this.finished)return
    this.touch()
    if(Math.hypot(x-this.marker.x,y-this.marker.y)>54 &&
       (!this.body.on || Math.hypot(x-this.body.x,y-this.body.y)>65)) return this.miss()
    if(m instanceof Roundup){if(m.missing>=0)m.assign(m.missing);return}
    if(this.action)this.press(false)
    else if(m instanceof Descent)m.glide()
    else {this.walk=true;this.auto=false;g.sound.play('chime',.18,1.3);g.buzz(9)}
  }
  press(auto:boolean){
    const g=this.g,I=g.input,M=g.mission!, a=this.action
    if(!a && !auto && M instanceof Crossing && g.carrying && !g.inCine && !g.hidden && g.state==='play' && I.enabled){
      this.touch();M.restPup();this.update(0)
      return
    }
    if(!a||g.inCine||g.hidden||this.opening||g.state!=='play'||!I.enabled||auto&&I.busy)return
    if(!auto)this.touch()
    if(auto){g.coach.lend(a==='scent'?3.2:1.2);g.hud.press('pounce')}
    else {g.coach.takeOver();g.buzz(14);g.sound.play('chime',.17,1.4)}
    if(M instanceof Crossing||M.T?.type==='raven'){
      this.action=''
      M.onAct()
      this.update(0)
      return
    }
    if(M instanceof Roundup){M.assign(M.missing);return}
    if(M instanceof Descent){M.glide(auto);return}
    if(a==='flank'||a==='drive')g.command(a,auto)
    else if(a==='stalk'){this.hide=auto?'help':'manual';g.stalk=true}
    else if(a==='scent'){
      this.sniff=1.2
      if(auto)I.autoScent=true
      else I.scent=true
    }else{
      if(this.easy && this.distance>.1 && !g.duel && M.step!=='chorus'){
        g.player.rig.yaw=g.player.wantYaw=Math.atan2(this.goal.x-g.player.pos.x,this.goal.z-g.player.pos.z)
      }
      I.pressed.add(a==='howl'?'howl':'pounce')
    }
    this.pulse=.55
    this.mistakes=0
  }
  // 遊戲時間與示範分開。動畫慢下來時，提醒仍按真實秒數計。
  before(dt:number){
    const g=this.g, m=g.mission!, I=g.input
    this.dodgeTime=Math.max(0,this.dodgeTime-dt)
    if(I.busy && !(this.auto&&this.away>=6&&I.mag>.2) && this.key!=='raven' && !(m instanceof Crossing))this.touch()
    this.reclaim=Math.max(0,this.reclaim-dt)
    this.peek=Math.max(0,this.peek-dt)
    this.slow=Math.max(0,this.slow-dt)
    this.pulse=Math.max(0,this.pulse-dt)
    if(this.sniff>0 && (this.sniff-=dt)<=0){I.scent=I.autoScent=false;I.scentRelease++}
    if(this.opening){
      if(I.mag>.3&&I.my*Math.cos(this.angle-g.camYaw)-I.mx*Math.sin(this.angle-g.camYaw)<-.5)this.away+=dt
      this.intro=Math.max(0,this.intro-dt)
      if(!this.intro)this.skipIntro()
      return
    }
    if(g.inCine||m instanceof Roundup||m instanceof Descent||m.step==='chorus')return
    if(I.mag>.05)this.walk=false
    if(this.action)this.actionTime+=dt
    if(this.action && !this.pulse && !g.duel && this.canHelp(this.skill(),this.actionTime)){
      g.coach.pass(this.skill())
      this.press(true)
    }
    if(this.key==='family' && m.step==='come' && this.waitingForMove && this.canHelp('move',this.idle)){
      this.moveHelped=true;g.coach.pass('move')
    }
    if(m.step==='ring' && g.coach.owes('gap') && this.canHelp('gap',this.idle))g.coach.pass('gap')
    const sneak=m.step==='sneak'||this.key==='sow'&&m.step==='back'||m.step==='lone'||m.step==='hide'&&!!this.hide||
      this.key==='gorge'&&m.step==='climb'||m.step==='observe'&&(!g.coach.owes('stalk')||!!this.hide)||m.step==='wait'&&!!g.bear
    if(m.step==='observe' && this.hide==='manual' && g.coach.owes('stalk') && g.player.rig.want.crouch>.5)g.coach.did('stalk')
    g.stalk=sneak || I.mag>.05&&I.mag<.53 || I.mag<=1.18 && !!g.herd && !g.target && this.distance<32
  }
  move(speed:number){
    const g=this.g,p=g.player,I=g.input,m=g.mission!,k=m.step
    if(g.inCine||p.airborne||p.stun>0||p.howlT>0||g.sunk>0)return speed
    const a=this.angle, direct=Math.atan2(this.goal.x-p.pos.x,this.goal.z-p.pos.z)
    // 標記為了讓出頭頂而抬高時，朝標記推也應走向牠。
    const dx=this.marker.x-VIEW.w/2,dy=VIEW.h*.74-this.marker.y
    const toward=I.mag>.05&&(Math.cos(p.wantYaw-direct)>.42 ||
      I.mx*dx+I.my*dy>.92*Math.hypot(dx,dy))
    const halt=m.halt || m.rest && k!=='observe'||k==='lone'&&this.distance<8
    const ready=this.action || this.sniff>0 || this.pulse>0 || m.step==='duel'
    if(this.auto&&k==='come'&&this.waitingForMove&&this.distance<4)return 0
    if(this.auto||this.walk||this.easy&&toward) {
      if((this.easy && halt)||ready||this.distance<.7){
        p.face(this.goal)
        return 0
      }
      p.wantYaw=a
      if(this.auto||this.walk)speed=this.auto&&this.idle<10?3.5:10.8
      if(this.easy && k==='chase' && (this.key==='musk'||this.key==='hare') && speed>1)speed=10.8
      if(this.key==='ice' && k!=='ice')speed=Math.min(5.5,speed)
      if(g.stalk)speed=Math.min(speed,1.75)
      if(g.carrying)speed=Math.min(speed,3.4)
      if(this.walk)g.moved+=p.speed*g.env.dt

    }
    if(this.easy&&k==='climb'&&this.key==='gorge'&&speed>0)speed=3.9
    if(this.easy && (k==='ice'||m.approach))speed=Math.min(speed,1.7)
    if(this.easy && k==='run' && speed>1)speed=11.5
    // 持續走反時先放慢，留給玩家自己轉向的時間。
    if(this.easy && !this.auto && !this.walk && this.away>2 && Math.cos(p.wantYaw-a)<-.45)speed=Math.min(speed,2.2)
    if(this.easy && ready && !speed)p.face(this.goal)
    return speed
  }
  private get finished(){
    const k=this.g.mission!.step
    return k==='over'||k==='down'||k==='bloom'||k==='end'||
      this.key==='family'&&k==='meet'||(this.key==='night'||this.key==='patrol')&&k==='won'||
      this.key==='cub'&&k==='rest'||this.key==='ice'&&k==='home'
  }
  private decide(){
    const g=this.g,m=g.mission!,p=g.player,k=m.step, ask=g.hud.asks
    if(this.opening||g.inCine||this.finished||this.pulse>0||p.stun>0||p.airborne||g.sunk>0)return ''
    if(this.dodgeTime||m.halt||this.key==='night'&&k==='retreat')return ''
    if(k==='observe'&&g.coach.owes('stalk')&&!this.hide)return 'stalk'
    if(k==='hide'&&!this.hide&&this.distance<7&&ask!=='move'&&ask!=='pounce')return 'stalk'
    if((k==='flank'||k==='plan')&&(!g.lastOrder||g.coach.owes('flank')))return 'flank'
    if((k==='drive'||k==='plan'||k==='fight'&&g.bear)&&g.lastOrder!=='drive'&&g.mates.length)return 'drive'
    if(m.cache?.p===this.goal)return m.canDig()||''
    if(m instanceof Crossing||this.key==='raven')return m.act()||''
    if(m instanceof Roundup)return m.missing>=0?'flank':''
    if(m instanceof Descent)return m.button
    if(k==='chorus'||g.duel)return ask==='howl'||ask==='pounce'?ask:''
    if(p.howlT>0||this.sniff>0)return ''
    if(g.pups.some(q=>q.inWater>0 && dist(q.pos,p.pos)<3.6))return 'carry'
    const act=m.act()
    if(act && (act!=='pounce'||m.ready()) && (act!=='howl'||g.howlCd<=0))return act
    if(ask==='howl'&&g.howlCd<=0)return 'howl'
    if(ask==='scent' && (k!=='fir'||g.coach.owes('scent')))return 'scent'
    if((k==='run'||k==='ring')&&ask==='pounce')return 'pounce'
    if(g.carrying||k==='ring'||g.sta<.08)return ''
    if(k==='thief'&&this.easy&&m.prey().some(c=>dist(c.pos,p.pos)<6.6))return 'pounce'
    if(g.target?.alive && g.target.known && dist(g.target.pos,p.pos)<5.35)return 'pounce'
    if(g.bear && !g.bear.away && dist(g.bear.pos,p.pos)<5.35)return 'pounce'
    if(m.prey().some(c=>dist(c.pos,p.pos)<5.25))return 'pounce'
    if(m.canDig())return 'dig'
    return ''
  }
  private skill(){
    if(this.action==='stalk')return this.g.mission?.step==='hide'?'hide':'stalk'
    if(this.action==='flank'||this.action==='drive')return this.action
    if(this.action==='scent')return this.key==='relay'?'trailSniff':'scent'
    if(this.action==='howl')return 'howl'
    return this.g.mission!.skill()
  }
  private cell(){
    const m=this.g.mission!, k=m.step
    if(this.key==='family'){
      if(k==='meet')return clamp(this.lastCell,0,2)
      if(this.action==='howl'||k==='answer'||k==='howl'||k==='rivals'&&this.g.player.howlT>0)return 1
      return this.action==='scent'||this.sniff>0?2:0
    }
    if(k==='over'||k==='won'||k==='home'||k==='down')return 2
    if(m instanceof Roundup)return m.missing>=0?0:m.fraction>.9?2:1
    if(m instanceof Descent){
      if(!this.action&&this.key==='ski'&&m.destination==='ski')return 1
      return Math.max(0,this.plan[0].indexOf(this.action||m.destination))
    }
    const action=this.plan[0].indexOf(this.action)
    if(action>=0)return action
    if(k==='chorus')return 0
    if(this.key==='patrol'&&k==='walk')return this.g.hud.asks==='pounce'?1:0
    return this.plan[1].includes(k)?0:this.plan[2].includes(k)?1:2
  }
  update(dt:number){
    const g=this.g,h=g.hud,m=g.mission!,p=g.player,k=m.step,I=g.input
    const special=m instanceof Descent||m instanceof Roundup
    const lead=m.lead()
    // 路過埋鹿時沿用同一顆大鈕。走開或挖完就回到原來的方向。
    const cache=m.cache
    const detour=cache && cache.n<3 && dist(cache.p,p.pos)<12 && /^(near|track|climb|walk)$/.test(k) && !m.act() &&
      (!lead || dist(lead,p.pos)>10) && !g.duel && !g.carrying
    const q=this.dodgeTime?this.dodge:g.pups.find(c=>c.inWater>0)?.pos || (detour ? cache.p : lead) || g.goal ||
      (g.bear&&!g.bear.away?g.bear.pos:null) || g.rivals.find(c=>!c.leave)?.pos ||
      g.mates.find(c=>!c.here&&!c.gone)?.pos || g.pups[0]?.pos || g.mates[0]?.pos || this.goal
    const newGoal=this.previousGoal!==q
    if(newGoal){
      this.previousGoal=q
      if(this.glow)this.glow.value=0
      const c=g.all().find(c=>c.pos===q && c!==p)
      this.height=c ? (c.kind==='musk'||c.kind==='deer'||c.kind==='stag'||c.kind==='bear'?2.1:1.18)*c.rig.scale : 1.15
      this.glow=c?.a.fur.u.uMark
      this.role=c?.kind==='bear'?'bear':g.rivals.some(r=>r.pos===q)?'rival':
        c && ['hare','deer','stag','musk'].includes(c.kind)?'prey':
        c && (c.kind==='wolf'||c.kind==='pup')?'pack':'goal'
    }
    if(this.glow)this.glow.value=this.opening||g.inCine||this.finished?0:.9
    this.goal=q
    const change=this.lastStep!==k || this.lastFeat!==m.feat || this.shielding!==m.shieldingPup
    this.shielding=m.shieldingPup
    const d=this.distance=dist(q,p.pos)
    const next=this.route.update(dt,q,special||!!g.floes)
    const heading=!this.route.direct&&dist(next,p.pos)<.1?q:next
    this.angle=Math.atan2(heading.x-p.pos.x,heading.z-p.pos.z)
    if(change){
      this.hud.classList.toggle('meeting',k==='meet')
      this.hud.classList.toggle('finale',this.finished)
      if(m instanceof Crossing){
        if(this.auto)this.waiting=true
        this.auto=false;this.away=0
      }else if(this.key==='raven'){
        if(this.auto)this.waiting=true
        this.auto=false;this.away=0
        if(k!=='followBird')this.walk=false
      }else if(this.lastStep && (k!==this.lastStep||k==='chorus'||special) && !this.opening && !g.inCine && this.lastStep!=='intro'){
        // 同一目標換步驟時，不再來回搖鏡。
        if(newGoal)this.peek=1
      }
      if(this.lastStep!==k || special || m.step==='chorus'){
        this.walk=this.auto=false
        if(this.lastStep!=='intro' && k!=='come')this.away=0
      }
      if(k!=='hide'&&k!=='observe')this.hide=''
      this.lastStep=k;this.lastFeat=m.feat;this.best=Infinity
      this.idle=this.mistakes=this.actionTime=0
    }
    this.action=this.decide()
    if(this.action!==this.lastIcon)this.actionTime=0
    if(m instanceof Crossing){
      const icon=this.action || (g.carrying?'drop':m.step==='timber'?'bridge':'carry')
      const ready=!!this.action || !!g.carrying
      this.lastIcon=this.action
      this.button.classList.toggle('lock',!ready)
      if(this.button.dataset.kind!==icon){
        this.button.dataset.kind=icon;h.act(icon);h.rehand()
        this.button.setAttribute('aria-label',icon==='bridge'?'推木架橋':icon==='carry'?'叼起':'放下')
      }
    }else if(this.lastIcon!==this.action||this.button.classList.contains('lock')===!!this.action){
      this.lastIcon=this.action
      this.button.classList.toggle('lock',!this.action)
      this.button.dataset.kind=this.action
      if(this.action){
        h.act(this.action)
        if(special)h.rehand()
        this.button.setAttribute('aria-label',({raven:'抬頭找渡鴉',scent:'嗅',howl:'嚎',carry:'叼起',drop:'放下',dig:'挖',claw:'抓痕',ski:'滑行',flank:special?'補位':'包抄',drive:'驅趕',stalk:'趴下'} as Record<string,string>)[this.action]||'撲')
      }
    }
    const active=!this.opening&&!g.inCine&&!this.finished
    if(active){
      this.time+=dt
      this.idle+=dt
      if(d<this.best-1){
        this.best=d
        if(!this.auto && (this.walk || I.mag>.05))this.idle=0
        if(d<24 && this.chime<this.time){g.sound.play('chime',.11,1.1+(24-d)/28);this.chime=this.time+.32+d*.07}
      }
      const reverse=I.mag>.2&&Math.cos(Math.atan2(-I.mx,I.my)+g.camYaw-this.angle)<-.45
      this.away=reverse||d>this.previous+.002?this.away+dt:d<this.previous-.002?0:this.away
      if(reverse&&this.away>=2&&this.away-dt<2)this.slow=1.25
      if((this.idle>=5&&this.idle-dt<5)||(this.idle>=20&&this.idle-dt<20))h.rehand()
      if(m instanceof Crossing){
        if(this.action && this.auto){this.auto=false;this.waiting=true}
        if(this.easy&&!this.waiting&&!this.walk&&!this.action && (this.away>=6||this.idle>=(S.hands.move?10:23)&&(!I.busy||I.mag>.05)))this.auto=true
      }else if(this.key==='raven'){
        if(this.easy&&!this.waiting&&k==='followBird'&&!this.walk&&
          (this.away>=6||this.idle>=22&&(!I.busy||I.mag>.05)))this.auto=true
      }else if(this.easy&&!this.waiting&&!special && !g.duel && k!=='chorus' && (this.away>=6&&!!S.hands.move&&I.mag>.2||!I.busy&&!this.reclaim&&this.idle>=(S.hands.move&&this.key!=='family'?10:22)) && !this.walk)this.auto=true
      if(this.auto&&this.action)this.walk=false
      if(I.grabs!==this.grab){
        this.grab=I.grabs;h.rehand()
      }
      if(this.auto&&d<1&&!(m instanceof Crossing))this.auto=false
    }
    this.previous=d
    g.coax=this.idle>=10?3:this.idle>=6?2:this.idle>=3||this.away>=3?1:0
    if(this.action && !special)this.walk=false
    g.actKind=this.action==='carry'?'carry':this.action==='drop'?'drop':'pounce'
    if(this.auto && I.mag>.1 && Math.cos(Math.atan2(-I.mx,I.my)+g.camYaw-this.angle)>.6 && !this.away)this.auto=false
    if(!special){
      const a=wrap(this.angle-g.camYaw)
      const helpful=this.dodgeTime>0||this.auto||this.slow>0||g.coax>0
      const wanted=this.action?'pounce':(m.halt||m.rest||g.duel||k==='chorus'||d<.8||this.sniff>0||this.pulse>0)?'':k==='ice'?'soft':'move'
      const skill=this.action?this.skill():wanted
      const show=active && (m instanceof Crossing || helpful || detour || k==='ring' || k==='chase' || !!g.floes || this.key==='hare' || k==='stray' || g.coach.fresh(skill) || I.holding && g.coach.shown===wanted) && (!this.walk || !!this.action)
      if(wanted!=='pounce')h.aim(a)
      g.coach.key=skill
      h.coax(g.coach.shown=show?wanted:'')
      h.auto(this.auto||g.coach.lending)
    }
    const icons=this.plan[0], phase=this.cell()
    this.mark=this.dodgeTime?'dodge':m.halt?'still':this.action || (m instanceof Crossing ? icons[phase] as Icon : detour?'dig':this.key==='family'?'head':m instanceof Roundup ? 'drive': m instanceof Descent ? m.destination :
      g.carrying?'home':k==='trail'?'scent':k==='find'||k==='sneak'?'carry':k==='drive'||k==='chase'?'pounce':
      h.symbol || icons[phase] as Icon)
    // 當下要做的動作可能不在原本的三格內（例如送小狼回家）。
    const slot=icons.indexOf(this.mark)
    const completed=k==='over'||k==='down'||k==='bloom'?3:slot<0?phase:slot
    if(completed!==this.lastCell || this.currentIcon!==this.mark){
      this.lastCell=completed
      this.currentIcon=this.mark
      this.steps.innerHTML=icons.map((icon,i)=>{
        const key=i===completed ? this.mark : icon
        return '<i data-icon="'+key+'" class="'+(i===completed?'current':i<completed&&i<phase&&!special&&!detour&&!this.dodgeTime&&!m.halt&&this.key!=='family'&&k!=='chorus'?'done':'')+'">'+ICON[key as Icon]+'</i>'
      }).join('')
    }
  }
  camera(dt:number,cam:import('three').PerspectiveCamera,look:Vector3){
    if(!this.opening&&this.peek<=0)return false
    const g=this.g,q=this.goal, a=this.angle, y=g.env.ground(q.x,q.z)
    const t=clamp((this.intro-.1)/2.35,0,1)
    const k=this.opening?t*t*(3-2*t):Math.sin(this.peek*Math.PI)*.20
    // 下一站可能在百米外。只改看向的方向，不能把鏡頭送到狼的前面。
    if(!this.opening){
      this.look.set(q.x,y+.66,q.z).sub(cam.position).setLength(look.distanceTo(cam.position)).add(cam.position)
      cam.lookAt(this.look.lerp(look,1-k))
      return true
    }
    this.pos.set(q.x-Math.sin(a)*4,y+1.85,q.z-Math.cos(a)*4)
    this.look.set(q.x,y+.66,q.z)
    if(!g.stage.valley)g.stage.forest.maskOpening?.(cam.position,this.pos)
    cam.position.lerp(this.pos,k)
    this.look.lerp(look,1-k)
    // 回拉路徑經過主角時從肩膀上方越過，避免近景只剩一團毛。
    const p=g.player.pos, rise=clamp(1-dist(cam.position,p)/3.5,0,1)
    cam.position.y=Math.max(cam.position.y,g.env.ground(cam.position.x,cam.position.z)+.45,p.y+rise*3.9)
    cam.lookAt(this.look)
    return true
  }
  draw(){
    const g=this.g,m=g.mission!,h=g.hud,q=this.goal,w=VIEW.w,H=VIEW.h
    if(this.opening||g.inCine||this.finished){
      this.lastDraw=-1
      return
    }
    const air=this.key==='raven'&&m.step==='seekBird'&&q instanceof Vector3?q.y-.65:0
    const y=air||g.env.ground(q.x,q.z), body=g.proj(q.x,y+.65,q.z,this.body)
    const P=g.player.pos, py=P.y+g.player.rig.airY
    const top=g.proj(q.x,y+this.height,q.z,this.top)
    const head=g.proj(P.x,py+1.3,P.z,this.heroTop), feet=g.proj(P.x,py,P.z,this.screen)
    const near=clamp(1-this.distance/35,0,1)
    const spot=m instanceof Roundup?m.station??null:null
    const edge=!body.on&&!spot, small=H<=330
    const b=this.badge, last=this.marker, anchor=this.anchor
    const dt=this.time-this.lastDraw
    const same=this.lastDraw>=0 && anchor.w===w && anchor.h===H && last.edge===edge && anchor.spot===spot
    this.lastDraw=this.time
    let x=spot?.x??body.x, ty=spot?.y??top.y, angle=0
    if(edge){
      const a=wrap(g.camYaw-Math.atan2(q.x-P.x,q.z-P.z))
      const ax=body.behind?Math.sin(a):body.x-w/2,ay=body.behind?-Math.cos(a):body.y-H/2
      const t=Math.min((w/2-54)/Math.max(.001,Math.abs(ax)),(H/2-55)/Math.max(.001,Math.abs(ay)))
      x=w/2+t*ax;ty=H/2+t*ay
      angle=Math.atan2(ax,-ay)
    }
    // 只沿目標的垂線避讓。步驟列頂距 14、高 44，另留 12 px。
    const margin=edge?48:14
    x=clamp(x,h.sl+margin,w-h.sr-margin)
    const radius=small?17:23, tail=small?46:56
    const ceiling=h.st+(x<h.sl+191||x>w-h.sr-112?88:70)
    const controls=x<h.sl+178||x>w-h.sr-178
    const low=ceiling+(edge?14:radius)
    const high=H-h.sb-(controls?Math.min(174,H*.55):edge?55:tail+8)
    const limit=spot?spot.y-25:edge?Infinity:top.y
    const base=clamp(edge?ty:limit-tail-10,low,high)
    const pw=clamp(Math.abs(feet.y-head.y)*.48,26,w*.55)
    const avoid=!head.behind&&!feet.behind&&Math.abs(x-(feet.x+head.x)*.5)<pw+28&&(feet.y>base-this.lift-radius-8||edge&&this.distance<1.5)
    const clearance=avoid?Math.min(limit,head.y):limit
    const tailRoom=edge?34:tail
    const lift=Math.max(0,base-Math.max(low,clearance-tailRoom-5))
    // 新的遮擋在 0.24 秒內平滑抬高，鏡頭移動時仍跟著目標。
    if(!same||edge)this.lift=lift
    if((lift>0)!==this.raised){
      this.raised=lift>0
      this.liftTime=.24
    }
    this.lift+=(lift-this.lift)*(this.liftTime>dt?dt/this.liftTime:1)
    this.liftTime=Math.max(0,this.liftTime-dt)
    ty=Math.max(low,base-this.lift)
    if(ty+tailRoom+2>clearance)ty=Math.max(ceiling+(edge?14:7),Math.min(ty,clearance-(edge?16:10)))
    // 同一地點的投影只受鏡頭餘震、呼吸影響時，限制每秒總位移。
    if(same && last.y+9<=clearance && Math.abs(x-last.x)<11 && Math.abs(ty-last.y)<11 && P.x===anchor.px && P.z===anchor.pz && q.x===anchor.x && q.z===anchor.z && !g.looking && Math.abs(wrap(g.camYaw-anchor.yaw))<=dt*.01){
      const dx=x-last.x,dy=ty-last.y,len=Math.hypot(dx,dy)
      const ratio=len<1?0:Math.min(1,3.95*dt/len)
      x=last.x+ratio*dx;ty=last.y+ratio*dy
    }
    if(edge && avoid && head.y<ceiling+30){
      x=clamp(head.x+(x<head.x?-1:1)*(pw+32),h.sl+48,w-h.sr-48)
      ty=ceiling+15
    }
    const tiny=x<h.sl+28 || x>w-h.sr-28 || ty+tailRoom+(same&&b.classList.contains('tiny')?5:2)>clearance || ty<low
    anchor.yaw=g.camYaw;anchor.px=P.x;anchor.pz=P.z;anchor.x=q.x;anchor.z=q.z;anchor.w=w;anchor.h=H;anchor.spot=spot
    if(x!==last.x||ty!==last.y)b.style.transform='translate('+x+'px,'+ty+'px)'
    last.x=x;last.y=ty;last.edge=edge
    const cls='mk'+(edge?' edge':'')+(tiny?' tiny':'')
    if(b.className!==cls)b.className=cls
    if(b.style.opacity!=='1')b.style.opacity='1'
    if(edge)this.pointer.style.transform='rotate('+angle+'rad)'
    else if(this.pointer.style.transform)this.pointer.style.transform=''
    const role=this.role==='goal' && (this.key==='hare'||this.key==='elk'||this.key==='musk')?'prey':this.role
    if(b.dataset.role!==role)b.dataset.role=role
    if(b.dataset.icon!==this.mark){
      b.dataset.icon=this.mark;b.querySelector('b')!.innerHTML=ICON[this.mark]
    }
    const meters=Math.round(this.distance)+' m'
    if(this.text.textContent!==meters){
      this.text.textContent=meters
      b.style.setProperty('--k',near.toFixed(2))
    }
    if(same && this.time<this.drawing)return
    this.drawing=this.time+.045
    const v=this.screen, p=g.player.pos
    // 非目標的威脅僅畫警示，不要把返家路線或小狼指成敵人。
    let count=0
    if(g.bear||g.rivals.length||this.key==='sow'||this.key==='raven'||this.key==='hare'){
      for(const c of g.all()){
        const danger=c.kind==='bear'&&c.a.visible?'bear':c.kind==='wolf'&&g.rivals.some(r=>r===c&&!r.leave)?'rival':''
        if(!danger && !(this.key==='hare'&&c.kind==='hare'&&m.prey().includes(c)))continue
        if(c.pos===q||!g.proj(c.pos.x,c.pos.y+1.15,c.pos.z,v).on||Math.hypot(v.x-x,v.y-ty)<65)continue
        if(v.x<145||v.x>w-145||v.y<80||v.y>H-60)continue
        if(!this.alternatives[count]){
          const dot=document.createElement('i')
          dot.className='otherPrey';this.hud.querySelector('.hud')!.append(dot);this.alternatives.push(dot)
        }
        const dot=this.alternatives[count++]
        if(dot.dataset.role!==danger)dot.dataset.role=danger
        dot.style.opacity='1'
        dot.style.transform='translate('+Math.round(v.x)+'px,'+Math.round(v.y)+'px)'
        if(count===3)break
      }
    }
    for(let i=count;i<this.alternatives.length;i++)this.alternatives[i].style.opacity='0'
    // 固定的光點池沿投影後的雪地路線移動，不改 SVG 幾何或版面。
    let used=0, offset=this.time*(g.coax?66:38)%16, ax=0, ay=0, started=false
    let prev:P2=p
    for(const point of this.route.points){
      const n=spot?1:Math.min(30,Math.max(1,Math.ceil(dist(prev,point)/2)))
      for(let j=started?1:0;j<=n;j++){
        const r=j/n,X=prev.x+(point.x-prev.x)*r,Z=prev.z+(point.z-prev.z)*r
        const ground=j===0&&prev===p?p.y:g.env.ground(X,Z)
        g.proj(X,air?ground+.08+(air+.57-ground)*r:ground+.08,Z,v)
        if(!spot&&(v.behind||!Number.isFinite(v.x+v.y)))continue
        const bx=spot?(j?spot.x:w/2):clamp(v.x,-w,w*2)
        const by=spot?(j?spot.y:H*.8):clamp(v.y,-H,H*2)
        if(started){
          const dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy)
          if(!used && len>0 && len<offset)offset=len/2
          for(;offset<len && used<this.dots.length;offset+=16){
            const u=offset/len, cx=Math.round(ax+dx*u),cy=Math.round(ay+dy*u)
            if(cx<0||cx>w||cy<0||cy>H)continue
            const dot=this.dots[used++]
            dot.style.transform='translate('+cx+'px,'+cy+'px)'
            if(dot.style.opacity!=='1')dot.style.opacity='1'
          }
          offset-=len
        }
        ax=bx;ay=by;started=true
      }
      prev=point
    }
    // 仰視或跳起時整段地面可能在畫面下方，接一小段到仍可見的目標。
    if(!used && this.route.direct && body.on && head.on && this.distance>2){
      for(let i=1;i<=3;i++){
        const dot=this.dots[used++], u=i/4
        dot.style.transform='translate('+Math.round(head.x+(body.x-head.x)*u)+'px,'+Math.round(head.y+(body.y-head.y)*u)+'px)'
        dot.style.opacity='1'
      }
    }
    for(let i=used;i<this.dotCount;i++)this.dots[i].style.opacity='0'
    this.dotCount=used
    this.hud.classList.toggle('lost',g.coax>0)
    this.circle.style.opacity=body.on&&!spot&&this.route.direct?'1':'0'
    if(body.on&&!spot)this.circle.style.transform='translate('+Math.round(ax)+'px,'+Math.round(ay)+'px) scale('+(.5+near*1.2)+')'
  }
}
