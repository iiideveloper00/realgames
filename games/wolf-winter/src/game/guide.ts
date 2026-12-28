import { Vector3 } from 'three'
import type { Game } from './game'
import { clamp, dist, wrap, type P2 } from './creature'
import { S } from '../core/save'
import { VIEW } from '../render/shared'
import { ICON, type Icon } from '../ui/icons'
import { isRelay, isChorus } from './daily'
import { Descent } from './descent'
import { Roundup } from './roundup'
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
  private actionTime=0
  private success=0
  private pulse=0
  private sniff=0
  private chime=0
  private lastIcon=''
  private lastCell=-1
  private time=0
  private previousGoal?:P2
  private glow?: {value:number}
  private pos=new Vector3()
  private look=new Vector3()
  private screen={x:0,y:0,on:false,behind:false}
  private body={...this.screen}
  private top={...this.screen}
  private hero={...this.screen}
  private heroTop={...this.screen}
  private height=1.25
  marker={x:0,y:0,edge:false}
  private drawing=0
  private plan: string[][]
  private key:string
  private badge:HTMLElement
  private text:HTMLElement
  private trail:SVGPathElement
  private circle:HTMLElement
  private steps:HTMLElement
  private button:HTMLElement
  private hud:HTMLElement
  private alternatives:HTMLElement[]=[]
  constructor(private g:Game){
    const m=g.mission!, T=m.T, h=g.hud.root
    this.key=T ? isRelay(T)?'relay':isChorus(T)?'chorus':T.type : ['family','elk','ice','night'][S.m]
    this.plan=plans[this.key].map(s=>s.split(' '))
    this.route=new Route(g)
    this.goal=m.lead() || g.goal || g.player.pos
    this.hud=h
    this.badge=h.querySelector('.mk')!
    this.text=h.querySelector('.meters')!
    this.steps=h.querySelector('.steps')!
    this.button=h.querySelector('.b1')!
    this.trail=h.querySelector('.snowline path')!
    this.circle=h.querySelector('.arrival')!
    h.classList.add('simple','preview')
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
    if(!this.easy||this.waiting||this.g.input.busy||this.reclaim||seconds<(S.hands[skill]?20:10))return false
    this.waiting=!this.engaged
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
  skipIntro(){this.intro=0;this.hud.classList.remove('preview')}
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
    if(!a||g.inCine||g.hidden||this.opening||g.state!=='play'||!I.enabled||auto&&I.busy)return
    if(!auto)this.touch()
    if(auto){g.coach.lend(a==='scent'?3.2:1.2);g.hud.press('pounce')}
    else {g.coach.takeOver();g.buzz(14);g.sound.play('chime',.17,1.4)}
    if(M instanceof Roundup){M.assign(M.missing);return}
    if(M instanceof Descent){M.glide(auto);return}
    if(a==='scent'){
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
    if(I.busy)this.touch()
    this.reclaim=Math.max(0,this.reclaim-dt)
    this.peek=Math.max(0,this.peek-dt)
    this.slow=Math.max(0,this.slow-dt)
    this.pulse=Math.max(0,this.pulse-dt)
    if(this.sniff>0 && (this.sniff-=dt)<=0){I.scent=I.autoScent=false;I.scentRelease++}
    if(this.opening){
      if(I.mag>.3&&I.my*Math.cos(this.angle-g.camYaw)-I.mx*Math.sin(this.angle-g.camYaw)<-.5)this.away+=dt
      this.intro=Math.max(0,this.intro-dt)
      if(!this.intro)this.hud.classList.remove('preview')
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
    const sneak=m.step==='sneak'||this.key==='sow'&&m.step==='back'||m.step==='lone'||m.step==='hide'||
      this.key==='gorge'&&m.step==='climb'||m.step==='observe'||m.step==='wait'&&!!g.bear
    g.stalk=sneak || I.mag>.05&&I.mag<.53 || I.mag<=1.18 && !!g.herd && !g.target && this.distance<32
    if(m.step==='flank'||m.step==='plan'){
      if(g.lastOrder!=='flank' && m.st<1)g.command('flank',true)
      else if(m.st>=1 && g.lastOrder!=='drive')g.command('drive',true)
    }else if((m.step==='drive'||m.step==='fight'&&g.bear) && g.lastOrder!=='drive')g.command('drive',true)
  }
  move(speed:number){
    const g=this.g,p=g.player,I=g.input,m=g.mission!,k=m.step
    if(g.inCine||p.airborne||p.stun>0||p.howlT>0||g.sunk>0)return speed
    const a=this.angle, direct=Math.atan2(this.goal.x-p.pos.x,this.goal.z-p.pos.z)
    // 標記為了讓出頭頂而側移時，朝標記推也應走向牠。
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
      if(this.key==='ice' && k!=='ice')speed=Math.min(5.5,speed)
      if(g.stalk)speed=Math.min(speed,1.75)
      if(g.carrying)speed=Math.min(speed,3.4)
      if(this.walk)g.moved+=p.speed*g.env.dt

    }
    if(this.easy&&k==='climb'&&this.key==='gorge'&&speed>0)speed=3.9
    if(this.easy && (k==='ice'||m.approach))speed=Math.min(speed,1.7)
    if(this.easy && k==='run' && speed>1)speed=11.5
    if(this.easy && ready && !speed)p.face(this.goal)
    return speed
  }
  private get finished(){
    const k=this.g.mission!.step
    return k==='over'||this.key==='night'&&k==='won'
  }
  private decide(){
    const g=this.g,m=g.mission!,p=g.player,k=m.step, ask=g.hud.asks
    if(this.opening||g.inCine||this.finished||this.pulse>0||p.stun>0||p.airborne||g.sunk>0)return ''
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
    const q=g.pups.find(c=>c.inWater>0)?.pos || m.lead() || g.goal ||
      (g.bear&&!g.bear.away?g.bear.pos:null) || g.rivals.find(c=>!c.leave)?.pos ||
      g.mates.find(c=>!c.here&&!c.gone)?.pos || g.pups[0]?.pos || g.mates[0]?.pos || this.goal
    if(this.previousGoal!==q){
      this.previousGoal=q
      if(this.glow)this.glow.value=0
      const c=g.all().find(c=>c.pos===q && c!==p)
      this.height=c ? (c.kind==='musk'||c.kind==='deer'||c.kind==='stag'||c.kind==='bear'?2.1:1.18)*c.rig.scale : 1.15
      this.glow=c?.a.fur.u.uMark
    }
    if(this.glow)this.glow.value=.9
    this.goal=q
    const change=this.lastStep!==k || this.lastFeat!==m.feat || this.shielding!==m.shieldingPup
    this.shielding=m.shieldingPup
    const d=this.distance=dist(q,p.pos)
    const next=this.route.update(dt,q,special||!!g.floes)
    if(!this.route.direct){
      this.goal=this.route.points[this.route.points.length-1]
      this.distance=dist(p.pos,this.goal)
    }
    this.angle=Math.atan2(next.x-p.pos.x,next.z-p.pos.z)
    if(change){
      this.hud.classList.toggle('meeting',k==='meet')
      this.hud.classList.toggle('finale',this.finished)
      if(this.lastStep && (k!==this.lastStep||k==='chorus'||special) && !this.opening && !g.inCine && this.lastStep!=='intro'){
        this.peek=1;g.sound.play('chime',.28,1.25)
        g.impact(p.pos,.3,true)
        this.hud.classList.toggle('spark',false)
        requestAnimationFrame(()=>this.hud.classList.add('spark'))
      }
      if(this.lastStep!==k || special || m.step==='chorus'){
        this.walk=this.auto=false
        if(this.lastStep!=='intro' && k!=='come')this.away=0
      }
      this.lastStep=k;this.lastFeat=m.feat;this.best=Infinity
      this.idle=this.mistakes=this.actionTime=0
    }
    this.action=this.decide()
    if(this.action!==this.lastIcon)this.actionTime=0
    if(this.lastIcon!==this.action||this.button.classList.contains('lock')===!!this.action){
      this.lastIcon=this.action
      this.button.classList.toggle('lock',!this.action)
      this.button.dataset.kind=this.action
      if(this.action){
        h.act(this.action)
        if(special)h.rehand()
        this.button.setAttribute('aria-label',({scent:'嗅',howl:'嚎',carry:'叼起',drop:'放下',dig:'挖',claw:'抓痕',ski:'滑行',flank:'補位'} as Record<string,string>)[this.action]||'撲')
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
      if(this.easy&&!this.waiting&&!I.busy&&!this.reclaim&&!special && !g.duel && k!=='chorus' && (this.away>=6||this.idle>=6) && !this.walk)this.auto=true
      if(this.auto&&this.action)this.walk=false
      if(I.grabs!==this.grab){
        this.grab=I.grabs;h.rehand()
      }
      if(this.auto&&d<1)this.auto=false
    }
    this.previous=d
    g.coax=this.idle>=10?3:this.idle>=6?2:this.idle>=3||this.away>=3?1:0
    if(this.action && !special)this.walk=false
    g.actKind=this.action==='carry'?'carry':this.action==='drop'?'drop':'pounce'
    if(this.auto && I.mag>.1 && Math.cos(Math.atan2(-I.mx,I.my)+g.camYaw-this.angle)>.6 && !this.away)this.auto=false
    if(!special){
      const a=wrap(this.angle-g.camYaw)
      const helpful=this.auto||this.slow>0||g.coax>0
      const wanted=this.action?'pounce':(m.rest||g.duel||k==='chorus'||d<.8||this.sniff>0||this.pulse>0)?'':k==='ice'?'soft':'move'
      const skill=this.action?this.skill():wanted
      const show=active && (helpful || !!g.floes&&!!this.action || g.coach.fresh(skill) || I.holding && g.coach.shown===wanted) && (!this.walk || !!this.action)
      if(wanted!=='pounce')h.aim(a)
      g.coach.key=skill
      h.coax(g.coach.shown=show?wanted:'')
      h.auto(this.auto||g.coach.lending)
    }
    const cell=this.cell(), completed=k==='over'||k==='down'||k==='bloom'?3:cell
    if(completed!==this.lastCell){
      this.lastCell=completed
      this.steps.innerHTML=this.plan[0].map((icon,i)=>'<i class="'+(i===completed?'current':i<completed&&!special&&this.key!=='family'&&k!=='chorus'?'done':'')+'">'+ICON[icon as Icon]+'</i>').join('')
    }
    this.mark=this.action || (this.key==='family'?'head':m instanceof Roundup ? 'drive': m instanceof Descent ? m.destination :
      g.carrying?'home':k==='trail'?'scent':k==='find'||k==='sneak'?'carry':k==='drive'||k==='chase'?'pounce':
      h.symbol || this.plan[0][cell] as Icon)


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
    cam.position.lerp(this.pos,k)
    this.look.lerp(look,1-k)
    // 回拉沿途也要避樹。山隘、滑雪有自己的佈景，不查主地圖的樹。
    const forest=g.stage.forest
    if(!g.stage.valley && forest.treeAt && forest.treeAt(cam.position.x,cam.position.z,.95)){
      const rightX=Math.cos(a),rightZ=-Math.sin(a)
      for(let i=1;i<=16;i++){
        const offset=Math.ceil(i/2)*(i%2?1:-1)*.55
        const x=cam.position.x+rightX*offset,z=cam.position.z+rightZ*offset
        if(!forest.treeAt(x,z,.95)){
          cam.position.x=x;cam.position.z=z;break
        }
      }
    }
    // 回拉路徑經過主角時從肩膀上方越過，避免近景只剩一團毛。
    const p=g.player.pos, rise=clamp(1-dist(cam.position,p)/3.5,0,1)
    cam.position.y=Math.max(cam.position.y,g.env.ground(cam.position.x,cam.position.z)+.45,p.y+rise*3.9)
    cam.lookAt(this.look)
    return true
  }
  draw(){
    const g=this.g,m=g.mission!,h=g.hud,q=this.goal,w=VIEW.w,H=VIEW.h
    // 結尾演出已無可操作的目的地，清掉上一幕的指引。
    if(this.finished)return
    const y=g.env.ground(q.x,q.z), body=g.proj(q.x,y+.65,q.z,this.body)
    const P=g.player.pos, py=P.y+g.player.rig.airY
    const top=g.proj(q.x,y+this.height,q.z,this.top)
    const hero=g.proj(P.x,py+.65,P.z,this.hero), head=g.proj(P.x,py+1.3,P.z,this.heroTop)
    const near=clamp(1-this.distance/35,0,1)
    const spot=m instanceof Roundup&&!this.opening?m.station:null
    const edge=!body.on&&!spot
    const a=wrap(g.camYaw-Math.atan2(q.x-g.player.pos.x,q.z-g.player.pos.z))
    let x=body.x, ty=top.y-75
    if(edge){
      const ax=body.behind?Math.sin(a):body.x-w/2,ay=body.behind?-Math.cos(a):body.y-H/2
      const t=Math.min((w/2-54)/Math.max(.001,Math.abs(ax)),(H/2-63)/Math.max(.001,Math.abs(ay)))
      x=w/2+t*ax;ty=H/2+t*ay
    }
    if(spot){x=spot.x;ty=spot.y}
    else {
      // 優先放在頭頂。上方被步驟列佔用時，連同公尺數一起讓到側邊。
      const left=h.sl+54,right=w-h.sr-54,bottom=H-h.sb-65
      const foot=g.proj(q.x,y,q.z,this.screen)
      const tw=clamp(Math.abs(foot.y-top.y)*.46,16,w*.28)
      // 拉近時胸口可能已出畫，仍須替畫面裡的頭和肩留位置。
      const feet=g.proj(P.x,py,P.z,this.screen)
      const pw=clamp(Math.abs(feet.y-head.y)*.48,26,w*.55), px=(feet.x+head.x)*.5
      const bottomY=feet.y,visible=!head.behind&&!feet.behind&&head.y<H&&bottomY>0
      let score=Infinity
      for(let i=0;i<17;i++){
        const offset=i<=2?tw+34:Math.ceil((i-2)/2)*32
        const cx=clamp(x+(i?(i%2?-1:1)*offset:0),left,right)
        const low=h.st+(cx<h.sl+191||cx>w-h.sr-112?105:Math.abs(cx-w/2)<110?89:51)
        const high=cx<h.sl+178||cx>w-h.sr-178?Math.min(bottom,H-h.sb-165):bottom
        const lateral=!edge&&Math.abs(cx-x)>=tw+33
        let cy=clamp(lateral?Math.max(ty,body.y-(Math.abs(cx-x)>138?35:170)):ty,low,high)
        let penalty=0
        if(!edge&&Math.abs(cx-body.x)<tw+33&&cy>top.y-53)penalty+=1000
        if(visible&&Math.abs(cx-px)<pw+31&&cy>head.y-54&&cy<bottomY+38){
          if(!edge&&head.y-54>=low&&body.y-head.y<135)cy=head.y-54
          else penalty+=1000
        }
        if(!edge&&Math.hypot(cx-body.x,cy-body.y)>Math.max(203,tw+45))penalty+=600
        const cost=penalty+Math.abs(cx-x)*1.35+Math.abs(cy-ty)*.55
        if(cost<score){score=cost;this.screen.x=cx;this.screen.y=cy}
        if(!cost)break
      }
      x=this.screen.x;ty=this.screen.y
    }
    const b=this.badge
    const mx=Math.round(x),my=Math.round(ty)
    if(mx!==this.marker.x||my!==this.marker.y)b.style.transform='translate('+mx+'px,'+my+'px)'
    this.marker.x=mx;this.marker.y=my;this.marker.edge=edge
    const cls='mk'+(edge?' edge':'')+(g.coax?' bounce':'')+(spot?' station':'')
    if(b.className!==cls)b.className=cls
    const close=!edge&&!spot && (Math.hypot(x-body.x,ty-body.y)<80 ||
      !hero.behind && (Math.hypot(x-hero.x,ty-hero.y)<80||Math.hypot(body.x-hero.x,body.y-hero.y)<80))
    const opacity=close?'0.64':'1'
    if(b.style.opacity!==opacity)b.style.opacity=opacity
    b.style.setProperty('--zoom',close?'.72':'1')
    b.style.setProperty('--label',close?'23px':'31px')
    b.style.setProperty('--k',near.toFixed(2))
    const angle=edge?(body.behind?a:Math.atan2(body.x-w/2,H/2-body.y)):Math.atan2(top.x-x,ty-top.y+5)
    b.style.setProperty('--a',angle+'rad')
    b.style.setProperty('--tail',Math.cos(angle)<-.62?(close?'-57px':'-42px'):'-13px')
    if(b.dataset.icon!==this.mark){
      b.dataset.icon=this.mark;b.querySelector('b')!.innerHTML=ICON[this.mark]
    }
    const meters=Math.round(this.distance)+' m'
    if(this.text.textContent!==meters)this.text.textContent=meters
    if(this.time<this.drawing&&!this.opening&&!g.inCine)return
    this.drawing=this.time+.045
    const v=this.screen, p=g.player.pos
    // 自選與每日追獵只給最近的一隻大標記，其他可追的獵物留一點微光。
    let count=0
    if(m.T && !m.T.story && !g.inCine && !this.opening && (this.key==='hare'||m.step==='waves')){
      for(const c of m.prey()){
        if(c.pos===q||!g.proj(c.pos.x,c.pos.y+1.15,c.pos.z,v).on||Math.hypot(v.x-x,v.y-ty)<65)continue
        if(v.x<145||v.x>w-145||v.y<80||v.y>H-60)continue
        if(!this.alternatives[count]){
          const dot=document.createElement('i')
          dot.className='otherPrey';this.hud.querySelector('.hud')!.append(dot);this.alternatives.push(dot)
        }
        const dot=this.alternatives[count++]
        dot.style.transform='translate('+Math.round(v.x)+'px,'+Math.round(v.y)+'px)'
        if(count===3)break
      }
    }
    while(this.alternatives.length>count)this.alternatives.pop()!.remove()
    let path='',prev:P2=p
    for(const point of this.route.points){
      const n=Math.min(30,Math.max(1,Math.ceil(dist(prev,point)/2)))
      for(let j=path?1:0;j<=n;j++){
        const r=j/n,X=prev.x+(point.x-prev.x)*r,Z=prev.z+(point.z-prev.z)*r
        g.proj(X,g.env.ground(X,Z)+.08,Z,v)
        if(!v.behind&&Number.isFinite(v.x+v.y)){
          path+=(path?'L':'M')+Math.round(clamp(v.x,-w,w*2))+' '+Math.round(clamp(v.y,-H,H*2))
        }
      }
      prev=point
    }
    if(!path)path='M'+Math.round(w/2)+' '+Math.round(H*.8)
    if(spot)path='M'+Math.round(w/2)+' '+Math.round(H*.80)+'L'+mx+' '+my
    else if(edge||!path.includes('L'))path+='L'+mx+' '+my
    this.trail.setAttribute('d',path)
    this.hud.classList.toggle('lost',g.coax>0)
    this.circle.style.opacity=body.on&&!spot?'1':'0'
    this.circle.style.transform='translate('+Math.round(v.x)+'px,'+Math.round(v.y)+'px) scale('+(.5+near*1.2)+')'
  }
}
