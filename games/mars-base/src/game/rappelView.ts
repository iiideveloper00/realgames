import type { Game } from './game'
import { cliff } from './cliff'
import { coords, traverse, gradeRope, pitches, rescueRope, type Descent } from './rappel'
import { icon, stars } from '../ui/icons'
import { Pilot, deck } from '../ui/pilot'
import { sty } from '../ui/view'
import '../ui/rappel.css'

export class RappelView {
  private ui=document.createElement('div')
  private nodes:Record<string,HTMLElement>={}
  private el=(s:string)=>this.nodes[s]??=this.ui.querySelector<HTMLElement>('.'+s)!
  private controls:Pilot
  private path
  private view
  private delay=0
  private save=0
  private reveal=0
  ending=false
  constructor(private g:Game,readonly f:Descent){
    const path=this.path=pitches(f)
    this.view=cliff(g,f,path)
    const button=(key:string,i:string,label:string)=>'<button class="'+key+'" aria-label="'+label+'">'+icon(i,31)+'</button>'
    this.ui.id='rappel'
    this.ui.innerHTML=button('pause','pause','暫停')+
      deck(f.leg===1?'sci':'beacon')+
      button('work',f.leg===1?'sci':'beacon',f.leg===1?'採樣':'裝燈')+'<div class="result" hidden></div>'
    document.querySelector('#ui')!.classList.add('flying')
    document.querySelector('#over')!.append(this.ui)
    this.el('pause').onclick=()=>g.pause()
    this.controls=new Pilot(g,this.ui)
    f.work=0
    this.el('work').insertAdjacentHTML('beforeend','<i class="finger">'+icon('tap',44)+'</i>')
    g.snd.play(f.leg===1?'explore':'cave')
    this.hud()
  }
  private get blocked(){return this.g.paused||this.g.shell||this.g.hud.background}
  drop(){
    this.controls.drop();this.controls.nav.reset();this.controls.working=false
    this.f.work=0
  }
  help(){this.controls.nav.idle=3; this.delay=0}
  rescue(){
    if(this.ending||this.blocked)return
    this.drop();rescueRope(this.f);this.controls.nav.reset();this.g.snapshot(true)
  }
  private hud(){
    const {f,path,el}=this,p=path[f.i]
    if(!p)return
    const q=coords(f,p),at=this.g.screen(this.view.target),h=this.g.screen(this.view.heroAt,1)
    this.controls.paint(at.x,at.y,h.x,h.y,p.x-q.x,q.y-p.y,f.i,path.length,
      ['rope',f.leg===1?'sci':'beacon','flag'],f.docked,at.z<0)
    el('work').hidden=!f.docked
    el('finger').hidden=this.controls.working
    if(f.docked)sty(el('work'),'--work',Math.floor(f.work*360/(f.helped?.5:1.25))+'deg')
  }
  tick(dt:number){
    const {f,path,g,view}=this
    if(this.ending){
      // 結算提交由遊戲的存檔鎖處理。
      if(this.reveal>0){
        this.reveal+=dt; view.draw(dt,this.reveal)
        if(this.reveal>(f.leg===1?2:6.4)){this.reveal=0; this.commit()}
      }
      return
    }
    const p=path[f.i]
    if(p){
      const q=coords(f,p)
      const u=this.controls.input(p.x-q.x,q.y-p.y,f.docked,dt,f)
      if(!u)return
      const event=traverse(f,path,u.x,-u.y,this.controls.working,dt,g.helpOn)
      if(event==='set'||event==='catch'){
        this.controls.finish();this.drop();this.save=4;this.delay=0
        if(event==='set'){g.snd.chain(1+(f.i-1)%6); if(f.leg===2) g.snd.powerUp(); else g.snd.crack(.68)}
        else g.snd.land(2.2)
        view.impact(.65)
      }
    }
    if(f.i===path.length){
      this.ending=true;this.reveal=.001;this.ui.classList.add('end');this.drop()
      g.snd.calm();g.snd.big();g.snapshot(true);view.draw(dt)
      return
    }
    this.save+=dt;this.delay-=dt
    if(this.save>=4){this.save=0;g.snapshot(true)}
    view.draw(dt,0,this.controls.preview)
    if(this.delay<=0){
      this.delay=.05;this.hud()
      g.snd.loop(f.leg===1?'drill':'valve',f.work>0,.44)
    }
  }
  private commit(){
    const {g,el,f}=this,bar=el('result')
    bar.hidden=true
    g.finishRappel(f,ok=>{
      bar.hidden=false
      bar.innerHTML=ok?stars(gradeRope(f),3,30):'沒存到'
      const add=(i:string,t:string,go:()=>void)=>{
        const b=document.createElement('button')
        if(i==='next')b.className='next'
        b.ariaLabel=t;b.innerHTML=icon(i,25)
        b.onclick=()=>{if(!this.blocked){g.snd.click();go()}}
        bar.append(b)
      }
      if(ok){
        add('turn','重來',()=>g.openRappel(f.leg,f.day))
        if(!f.day && f.leg===2) add('next','沙塵暴',()=>g.openStorm())
        if(!f.day && f.leg===1) add('next','熔岩管天窗',()=>g.openRappel(2))
      } else add('turn','再存一次',()=>this.commit())
      add('home','首頁',()=>g.toTitle())
    })
  }
  dispose(){
    this.drop();this.g.snd.calm();this.ui.remove();this.view.dispose()
    document.querySelector('#ui')!.classList.remove('flying')
  }
}
