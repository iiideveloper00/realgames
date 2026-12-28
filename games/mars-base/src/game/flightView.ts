import type { Game } from './game'
import { fly, grade, padRadius, rescueFlight, route, wind, type Flight } from './flight'
import { iceScene } from './iceScene'
import { icon, stars } from '../ui/icons'
import '../ui/flight.css'

const clamp = (n: number, limit=1) => Math.min(limit,Math.max(-limit,n))
const label = (e: HTMLElement,s: string) => { if (e.textContent!==s) e.textContent=s }
export class FlightView {
  private ui = document.createElement('div')
  private stick = { x:0,z:0,lift:0 }
  private release: (()=>void)[] = []
  private idle = 5
  private stuck = 0
  private record = Infinity
  private delay = 0
  private save = 0
  private burst = 0
  private gust = 0
  private reveal = 0
  ending = false
  private path
  private view
  get scene() { return this.view.scene }
  private el = (s: string) => this.ui.querySelector<HTMLElement>(s)!
  constructor(private g: Game, readonly f: Flight) {
    const path = this.path = route(f), log = g.S.flight!
    this.view = iceScene(g,f,path,(log.pad??0)+(log.lake??0))
    const xy = (x:number,z:number) => [12+z/path[path.length-1].z*146,23+x*1.35].join(',')
    const points = path.map(p=>xy(p.x,p.z))
    const control = (name:string,alt:string) => '<div class="stick '+name+'" aria-label="'+alt+'"><b></b><i>'+icon('tap',44)+'</i></div>'
    this.ui.id='flight'
    document.querySelector('#ui')!.classList.add('flying')
    this.ui.innerHTML = `<button class="ib" aria-label="暫停">${icon('pause',28)}</button>
      <div class="track"><svg viewBox="0 0 170 46"><polyline points="12,23 ${points.join(' ')}" stroke="#98c8e1" stroke-width="1.4" fill="none"/>
      ${points.map(p=>'<circle cx="'+p.split(',')[0]+'" cy="'+p.split(',')[1]+'" r="3" fill="#ffad59"/>').join('')}
      <circle class="here" r="4.5" fill="#fff" stroke="#0ab" stroke-width="2"/></svg><b></b></div>
      <div class="meter">${icon(f.leg===1?'ice':'bat',23)}<b></b></div>
      <div class="aim"><b></b><i>▼</i></div><div class="breeze"></div>
      ${control('move','移動')}${control('lift','升降')}<div class="alt"></div>
      <button class="aid" hidden>${icon('turn',23)}救援</button><div class="score" hidden></div>`
    document.querySelector('#over')!.append(this.ui)
    this.el('.ib').onclick=()=>g.pause()
    this.el('.aid').onclick=()=>this.rescue()
    this.bind(false); this.bind(true)
    this.ui.querySelectorAll('.track circle').forEach((c,i)=>{ if (i<f.i) c.setAttribute('fill','#59ffcc') })
    g.snd.play(f.leg===1?'explore':'cave')
    this.drawHud()
  }
  private bind(height: boolean) {
    const el=this.el(height?'.lift':'.move'), knob=el.querySelector('b')!, u=this.stick
    let id=-1, x=0, y=0
    const move=(e:PointerEvent)=>{
      if (e.pointerId!==id) return
      const a=height?0:clamp((e.clientX-x)/36), b=clamp((y-e.clientY)/36)
      if (height) u.lift=b
      else { u.x=a; u.z=b }
      knob.style.transform='translate('+a*34+'px,'+(-b*34)+'px)'
      if (Math.abs(a)+Math.abs(b)>.1) this.idle=0
    }
    const reset=()=>{
      id=-1; knob.style.transform=''
      if (height) u.lift=0
      else u.x=u.z=0
    }
    this.release.push(reset)
    el.onpointerdown=e=>{
      if (id!==-1 || this.g.paused || this.g.shell || this.g.hud.background || this.ending) return
      e.preventDefault(); el.setPointerCapture(e.pointerId); id=e.pointerId
      const r=el.getBoundingClientRect()
      x=r.left+r.width/2; y=r.top+r.height/2
      move(e)
    }
    el.onpointermove=move
    el.onlostpointercapture=el.onpointerup=el.onpointercancel=e=>{ if (e.pointerId===id) reset() }
  }
  drop() { for (const reset of this.release) reset() }
  help() { this.idle=5 }
  rescue() {
    if (this.ending || this.g.paused || this.g.shell || this.g.hud.background) return
    this.drop(); rescueFlight(this.f,this.path); this.idle=5; this.stuck=0; this.record=Infinity
    this.g.snapshot(true)
  }
  private drawHud() {
    const {f,path,el}=this, p=path[f.i]
    if (!p) return
    const dx=p.x-f.x,dz=p.z-f.z,dy=p.y-f.y,d=Math.hypot(dx,dz)
    // 全速反推到過圈速度約滑兩公尺，提前太遠會一直在圈外來回。
    const brake=f.leg===1 && !f.i && dz<5 && (!f.braked || f.vz>1.6)
    const landing=!p.y && d<=padRadius && Math.hypot(f.vx,f.vz)<1.2 && (f.y>.15 || f.down)
    const lift=!f.lifted || f.y<.3 || landing || Math.abs(dy)>1.1 && !!p.y && !brake
    const hint=lift ? (landing?'降落 ↓':dy<0 && f.lifted && f.y>.3?'降低 ↓':'拉高 ↑') : brake?'反推':''
    const aim=el('.aim'), pos=this.view.target
    aim.style.left=(50+clamp(pos.x,.4)*50)+'%'
    aim.style.top='clamp(88px,'+(39-clamp(pos.y,.38)*45)+'%,calc(100% - 134px))'
    label(el('.aim b'),(hint || Math.ceil(d)+' m')+(dz< -1?' ↩':''))
    label(el('.track b'),f.i+'/'+path.length)
    el('.here').setAttribute('transform','translate('+(12+146*f.z/path[path.length-1].z)+' '+(23+f.x*1.35)+')')
    label(el('.meter b'),f.leg===1?'冰洞口':Math.ceil(f.power/2.3)+'%')
    el('.meter').style.color=f.power<40?'#ff805e':''
    label(el('.alt'),f.y.toFixed(1)+' → '+p.y+' m')
    const w=wind(f,p)
    label(el('.breeze'),w>0?'風  ❯❯❯':w<0?'❮❮❮  風':'')
    const show=this.idle>=5 || this.stuck>=5 || !f.i || landing
    const a=el('.move i'),b=el('.lift i')
    a.hidden=!show || lift; b.hidden=!show || !lift
    const vx=dx-f.vx*1.25,vz=dz-f.vz*1.25
    const scale=34/Math.max(1,Math.hypot(vx,vz))
    const hand=lift?b:a
    hand.style.setProperty('--dx',(lift||brake?0:vx*scale)+'px')
    const reverse=f.vz<-.9 || (f.vz<=-.12 && f.brake>0)
    hand.style.setProperty('--dy',(lift?(hint.endsWith('↓')?36:-36):brake?(reverse?-36:36):-vz*scale)+'px')
    el('.aid').hidden=this.stuck<20
  }
  tick(dt:number) {
    const {g,f,path}=this
    if (this.ending) {
      if (this.reveal>0) {
        this.reveal+=dt; this.view.draw(this.reveal,0)
        if (this.reveal>(f.leg===1?1.6:5.5)) { this.reveal=0; this.commit() }
      }
      return
    }
    const i=f.i
    fly(f,path,this.stick,dt)
    if (i!==f.i) {
      this.burst=1; this.record=Infinity; this.stuck=0; this.save=5
      g.snd.chain(1+i%5)
      this.ui.querySelectorAll('.track circle')[i].setAttribute('fill','#59ffcc')
    }
    const p=path[f.i]
    if (!p || !f.power) {
      this.ending=true; this.drop(); g.snd.calm(); this.ui.classList.add('end')
      if (!p) { if (i!==f.i) g.snapshot(true); this.reveal=.001; g.snd.big() }
      else { g.snd.thud(.8); this.result(false) }
      return
    }
    const dist=Math.hypot(p.x-f.x,p.z-f.z,p.y-f.y)
    this.stuck+=dt; this.idle+=dt
    if (dist<this.record-.6) { this.record=dist; this.stuck=0 }
    if (this.idle>=5 && Math.abs(this.stick.z)+Math.abs(this.stick.lift)+Math.abs(this.stick.x)>.15 && this.stuck<5) this.idle=0
    this.burst=Math.max(0,this.burst-dt*1.6)
    this.view.draw(0,this.burst)
    this.delay-=dt; this.save+=dt
    if (this.delay<=0) {
      this.delay+=.0667; this.drawHud()
      const w=wind(f,p)
      if (w && !this.gust) g.snd.gust(.9)
      this.gust=w
      g.snd.loop('rotor',true,.3+.04*f.y,1+f.vy*.08+Math.abs(f.vz)*.035)
    }
    if (this.save>=5) { this.save=0; g.snapshot(true) }
  }
  private commit() {
    this.el('.score').hidden=true
    this.g.finishFlight(this.f,(ok,bonus)=>this.result(true,ok,bonus))
  }
  private result(win:boolean,ok=true,bonus=0) {
    const {el,g,f}=this, bar=el('.score')
    bar.hidden=false
    bar.innerHTML='<strong>'+(!win?'電量耗盡':!ok?'沒存到':stars(grade(f),3,29)+icon('sci',22)+'+'+bonus)+'</strong>'
    const button=(i:string,t:string,fn:()=>void)=>{
      const b=document.createElement('button'); b.className='go rb'; b.innerHTML=icon(i,27); b.ariaLabel=t
      b.onclick=()=>{ if (!g.paused && !g.shell && !g.hud.background) { g.snd.click(); fn() } }
      bar.append(b)
    }
    if (!ok) button('turn','再存一次',()=>this.commit())
    else {
      button('turn','再飛一次',()=>g.openFlight(f.leg,f.day))
      if (!win) button('beacon','信標救援',()=>{
        this.ending=false; bar.hidden=true; this.ui.classList.remove('end'); this.rescue()
      })
      if (win && f.leg===1) button('go','飛進冰洞',()=>g.openFlight(2))
      if (win && f.leg===2) button('flag','回第一關',()=>g.openFlight(1))
    }
    button('home','首頁',()=>g.toTitle())
  }
  dispose() { this.drop(); this.g.snd.calm(); this.scene.dispose(); this.ui.remove(); document.querySelector('#ui')!.classList.remove('flying') }
}
