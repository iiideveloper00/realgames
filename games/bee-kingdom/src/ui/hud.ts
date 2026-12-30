import { HOME } from '../game/field'
import { project } from '../game/marker'
import type { GameState, Icon } from '../game/contract'
import { el, move, svg, visible } from './icons'
import type { Input } from './input'

const clamp = (v:number,a:number,b:number) => Math.max(a,Math.min(b,v))
const pulse = [{transform:'scale(.78)'},{transform:'scale(1.15)', offset:.56},{transform:'scale(1)'}]
export class Hud {
  private controls = el('controls')
  private steps: HTMLElement[] = []
  private icons: (Icon|undefined)[] = []
  private step = -1
  private marker = el('marker')
  private homeLine=document.createElement('div')
  private homePoint={x:0,y:0,on:false,angle:0}
  private heroPoint={x:0,y:0,on:false,angle:0}
  private badge = el('badge')
  private symbol = this.badge.querySelector('i')!
  private distance = this.badge.querySelector('b')!
  private arrow = this.marker.querySelector('span')!
  private projection = {x:0,y:0,on:false,angle:0}
  private mx = 0
  private my = 0
  private prev?: Icon
  private lastScale = -1
  private lastAngle = NaN
  private lastArrowOnly = false
  private lastDist = -1
  private age = 0
  private button = el('action')
  private face = this.button.querySelector('i')!
  private ring = this.button.querySelector('span')!
  private stars = el('spark')
  private icon: Icon|null = null
  private sun = el('sun')
  private dot = el('stick').querySelector('b')!
  private hand = el('finger')
  private demo = 0
  private clock = 0
  private lastKind = ''
  constructor(private input: Input) {
    this.homeLine.id='homeLine'
    this.controls.prepend(this.homeLine)
    el('pause').innerHTML = svg('pause')
    this.sun.innerHTML = svg('sun')
    this.arrow.innerHTML = svg('arrow')
    this.hand.innerHTML = svg('hand')
    this.stars.innerHTML = svg('star').repeat(3)
    for (let i=0;i<3;i++) {
      const slot = document.createElement('div')
      slot.innerHTML = '<i></i><b>'+svg('yes')+'</b>'
      el('steps').append(slot)
      this.steps.push(slot)
    }
  }
  reset() { this.prev=undefined; this.demo=0; this.clock=0; this.lastKind='' }
  replay() { this.demo=5; this.clock=0 }
  hit(x:number,y:number) {
    if (this.controls.hidden || this.marker.hidden || Math.hypot(this.mx-x,this.my-y)>42) return false
    // 標記刻意高於花心，點擊時還原模擬用的投影；邊緣箭頭也可以點。
    this.input.tap(this.projection.x,this.projection.y)
    return true
  }
  private target(s:GameState, dt:number) {
    const goal=s.target, pad=this.input
    if (!goal || goal.place!==s.place || goal.dist<=goal.r || s.actionReady ||
        s.dance.on || s.beat.on || ['collect','fan','cling'].includes(s.bee.mode)) { visible(this.marker,false); this.prev=undefined; return }
    const w=innerWidth, h=innerHeight
    const p=project(goal.p,s.cam,w/h,this.projection)
    const close=clamp(1-(goal.dist-goal.r)/Math.max(4*goal.r,s.place==='hive'?8:60),0,1)
    const scale=Math.round((.9+.24*close)*40)/40
    const tx=(1+p.x)*w/2, ty=(1-p.y)*h/2
    let x=tx, y=ty
    // 高處目標讓開步驟列和暫停鈕，空間不足只顯示指向實際目標的箭頭。
    const arrowOnly=p.on && ty<pad.top+121
    const edge=!p.on || arrowOnly
    if (p.on) {
      y=arrowOnly?pad.top+41:ty-83
      if (Math.abs(x-w/2)<114 && y<pad.top+80) x=w/2+(x>w/2?130:-130)
      if (x>w-pad.right-92 && y<pad.top+96) x=w-pad.right-104
    } else {
      if (Math.abs(x-w/2)<114) y=Math.max(y,pad.top+90)
      if (x>w-pad.right-92) y=Math.max(y,pad.top+96)
    }
    x=clamp(x,Math.max(pad.left+42,edge?81:62),w-pad.right-42)
    y=clamp(y,pad.top+37,h-pad.bottom-46)
    if (Math.abs(x-pad.bx)<90 && y>pad.by-90) x=pad.bx+(pad.bx>w/2?-98:98)
    // 只避開常駐底圈，不能因為手指按到標記、搖桿移過去就把標記推走。
    if (Math.abs(x-pad.idleX)<88 && Math.abs(y-pad.idleY)<90 && y>h/2)
      x=clamp(pad.idleX+(pad.idleX>w/2?-96:96),pad.left+40,w-pad.right-40)
    const jump=this.prev!==goal.icon || Math.abs(x-this.mx)+Math.abs(y-this.my)>62
    // 小抖動濾掉，大幅轉鏡最多差四個像素，換目標直接跳到新位置。
    const lag=jump ? 0 : Math.exp(-dt*29)
    this.mx=x+clamp((this.mx-x)*lag,-4,4)
    this.my=y+clamp((this.my-y)*lag,-4,4)
    move(this.marker,this.mx,this.my)
    if (this.prev!==goal.icon) { this.symbol.innerHTML=svg(goal.icon); this.prev=goal.icon }
    visible(this.marker,true)
    visible(this.badge,!arrowOnly)
    visible(this.arrow,edge)
    if (edge) {
      const angle=arrowOnly?Math.atan2(ty-this.my,tx-this.mx):-p.angle
      if(Math.abs(angle-this.lastAngle)>.002 || !Number.isFinite(this.lastAngle) || arrowOnly!==this.lastArrowOnly){
        this.lastAngle=angle
        this.lastArrowOnly=arrowOnly
        this.arrow.style.transform=`rotate(${angle}rad) translateX(${arrowOnly?0:36}px)`
      }
    }
    this.badge.classList.toggle('near',close>.56)
    this.marker.classList.toggle('nudge',s.coach.nudge)
    if(this.lastScale!==scale){this.lastScale=scale;this.badge.style.transform=`scale(${scale})`}
    this.age+=dt
    const cm=Math.max(0,Math.round(goal.dist))
    if (jump || this.age>=.09) {
      this.age=0
      if (cm!==this.lastDist) { this.distance.textContent=String(cm); this.lastDist=cm }
    }
  }
  private action(s:GameState) {
    const d=s.dance, beat=d.on && d.phase==='beat'
    const show=beat || s.beat.on
    const ring=clamp(beat?d.ring:s.beat.ring,0,1)
    visible(this.button,!!s.action)
    if (this.icon!==s.action) {
      this.icon=s.action
      if (this.icon) { this.face.innerHTML=svg(this.icon); this.face.animate(pulse,240) }
    }
    this.button.classList.toggle('ready',s.actionReady)
    visible(this.ring,show)
    if (show) this.ring.style.transform=`scale(${1+ring*.67})`
    this.button.classList.toggle('now',show && ring<.15)
    el('steps').classList.toggle('dancing',d.on)
    visible(this.sun,d.on)
    visible(this.dot,d.on)
    if (d.on) this.dot.style.transform=`rotate(${d.angle}rad) translateY(-58px)`
    for (let i=0;i<s.events.length;i++) {
      if (s.events[i].type==='perfect') {
        // 命中當格按鈕已經收起，星光要留在按鈕外面才能播完。
        this.stars.style.translate=this.input.bx+'px '+this.input.by+'px'
        this.stars.animate([{opacity:1,transform:'scale(.5)'},{opacity:1,offset:.5},{opacity:0,transform:'scale(1.55) rotate(20deg)'}],560)
        navigator.vibrate?.(19)
      }
    }
  }
  private coach(s:GameState,dt:number) {
    this.demo=Math.max(0,this.demo-dt)
    const c=s.coach, k=c.kind
    const available=s.bee.mode!=='collect' && (!s.dance.on || s.dance.phase==='aim' || s.dance.phase==='beat')
    const show=(c.show || this.demo>0 && available || c.helping) && s.phase==='play' &&
      (k==='stick' || (k==='tap' ? !this.marker.hidden : !!s.action && s.actionReady))
    visible(this.hand,show)
    if (!show) { this.lastKind=''; return }
    if (k!==this.lastKind) { this.clock=0; this.lastKind=k }
    this.hand.classList.toggle('helping',c.helping)
    this.clock=(this.clock+dt)%1.42
    const t=this.clock, a=this.input
    let x=a.bx,y=a.by
    if (k==='stick') {
      const u=clamp((t-.18)/.74,0,1), r=u*u*(3-2*u)*52
      x=a.sx+c.x*r
      y=a.sy-c.y*r
    } else if (k==='tap') { x=this.mx; y=this.my }
    const down=k==='stick' || (s.dance.phase==='beat' && s.dance.on ? s.dance.ring<.15 :
      s.beat.on ? s.beat.ring<.15 : t>.42 && t<.74)
    const opacity=String(Math.round(100*clamp((1.42-t)*4,0,1))/100)
    if(this.hand.style.opacity!==opacity)this.hand.style.opacity=opacity
    move(this.hand,x,y+(down?0:-9),down?' scale(.89)':'')
  }
  update(s:GameState,dt:number) {
    const active=s.phase==='play'||s.phase==='intro'
    visible(this.controls,active)
    if (!active) { this.prev=undefined; return }
    for (let i=0;i<3;i++) {
      const e=this.steps[i]
      if (this.icons[i]!==s.steps[i]) {
        this.icons[i]=s.steps[i]
        e.querySelector('i')!.innerHTML=svg(s.steps[i])
      }
      if (this.step!==s.step) e.className=i<s.step?'done':i===s.step?'current':''
    }
    this.step=s.step
    const orient=s.level==='first' && s.target?.icon==='tree' && s.bee.p.z<HOME.hole.z-5
    visible(this.homeLine,orient)
    if(orient) {
      const w=innerWidth,h=innerHeight
      const a=project(s.bee.p,s.cam,w/h,this.heroPoint), b=project(HOME.hole,s.cam,w/h,this.homePoint)
      const dx=(b.x-a.x)*w/2,dy=(a.y-b.y)*h/2
      move(this.homeLine,(1+a.x)*w/2,(1-a.y)*h/2,
        ' rotate('+Math.atan2(dy,dx)+'rad) scaleX('+Math.hypot(dx,dy)/100+')')
    }
    this.target(s,dt)
    this.action(s)
    this.coach(s,dt)
  }
}
