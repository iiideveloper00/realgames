import type { Game } from './game'
import { pilot, grade, rescueFlight, route, wind, type Flight } from './flight'
import { iceScene } from './iceScene'
import { icon, stars } from '../ui/icons'
import '../ui/flight.css'

import { Pilot, deck } from '../ui/pilot'
import { VP } from '../ui/view'
const label = (e: HTMLElement,s: string) => { if (e.textContent!==s) e.textContent=s }
export class FlightView {
  private ui = document.createElement('div')
  private controls: Pilot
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
    this.ui.id='flight'
    document.querySelector('#ui')!.classList.add('flying')
    this.ui.innerHTML = `<button class="ib" aria-label="暫停">${icon('pause',28)}</button>
      <div class="meter">${icon("bat",23)}<b></b></div>
      ${deck("beacon")}<div class="score" hidden></div>`
    document.querySelector('#over')!.append(this.ui)
    this.el('.ib').onclick=()=>g.pause()
    this.controls=new Pilot(g,this.ui)
    g.snd.play(f.leg===1?'explore':'cave')
    this.drawHud()
  }
  drop(){this.controls.drop()}
  help(){this.controls.nav.idle=3}
  rescue(){
    if(this.ending||this.controls.blocked)return
    this.drop();rescueFlight(this.f,this.path);this.controls.nav.reset();this.g.snapshot(true)
  }
  private drawHud(){
    const {f,path,el}=this,p=path[f.i]
    if(!p)return
    const pos=this.view.target
    this.controls.paint((1+pos.x)*VP.w/2,(1-pos.y)*VP.h/2,VP.w/2,VP.h*.71,
      p.x-f.x,p.z-f.z,f.i,path.length,['jet','beacon',f.leg===1?'down':'ice'],false,p.z<f.z-2)
    el('.meter').hidden=f.power>40
    label(el('.meter b'),Math.ceil(f.power/2.3)+'%')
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
    const goal=path[i]
    if(goal){
      const u=this.controls.input(goal.x-f.x,goal.z-f.z,false,dt,f)
      if(!u)return
      pilot(f,path,u.x,u.y,dt,g.helpOn)
    }
    if(i!==f.i){
      this.controls.finish();this.burst=1;this.save=5;this.delay=0
      g.snd.chain(1+i%5)
    }
    const p=path[f.i]
    if (!p || !f.power) {
      this.ending=true; this.drop(); g.snd.calm(); this.ui.classList.add('end')
      if (!p) { if (i!==f.i) g.snapshot(true); this.reveal=.001; g.snd.big() }
      else { g.snd.thud(.8); this.result(false) }
      return
    }
    this.burst=Math.max(0,this.burst-dt*1.6)
    this.view.draw(0,this.burst,this.controls.preview)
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
      if (win && f.leg===2) {
        button('flag','回第一關',()=>g.openFlight(1))
        button('rope','水手谷繩降',()=>g.openRappel())
      }
    }
    button('home','首頁',()=>g.toTitle())
  }
  dispose() { this.drop(); this.g.snd.calm(); this.scene.dispose(); this.ui.remove(); document.querySelector('#ui')!.classList.remove('flying') }
}
