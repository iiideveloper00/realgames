import type { Game } from './game'
import type { Guide } from '../world/guide'
import { deck, Pilot } from '../ui/pilot'
import { icon,stars } from '../ui/icons'
import { CLEAN, GATE, MATE, direction, stormGrade, stormRoute, StormWalk, type StormRun } from './storm'
import { stormScene } from './stormScene'

const names={fold:'收帆',two:'扣上安全索',link:'拉緊燈索',home:'進氣閘',brush:'擦亮面板',lamp:'沿燈索走'}
export class StormView {
  private ui=document.createElement('div')
  private nodes:Record<string,HTMLElement>={}
  private el=(s:string)=>this.nodes[s]??=this.ui.querySelector<HTMLElement>('.'+s)!
  private controls:Pilot
  private walk=new StormWalk()
  private path
  private view
  private delay=0
  private save=0
  private action=-1
  private timer=0
  private duration=0
  private icon=''
  private replay=true
  private warming=true
  ending=false
  constructor(private g:Game,readonly f:StormRun,private guide:Guide){
    this.path=stormRoute(f.day)
    this.view=stormScene(g,f,this.path)
    this.ui.id='rappel'
    this.ui.className='shelter'
    this.ui.innerHTML='<button class="pause" aria-label="暫停">'+icon('pause',28)+'</button>'+
      deck('fold')+'<button class="work"><span></span><i class="finger">'+icon('tap',44)+'</i></button><div class="result" hidden></div>'
    document.querySelector('#ui')!.classList.add('flying')
    document.querySelector('#over')!.append(this.ui)
    this.el('pause').onclick=()=>g.pause()
    this.controls=new Pilot(g,this.ui)
    this.walk.reset(0,!!f.waitForTouch)
    g.snd.play(f.i>GATE?'home':'storm')
    this.hide()
  }
  private get blocked(){return this.g.paused||this.g.shell||this.g.hud.background}
  drop(){
    this.controls.drop()
    this.controls.working=this.controls.nav.walking=false
  }
  help(){this.replay=true;this.delay=0}
  rescue(){if(!this.warming&&!this.blocked&&!this.ending&&this.action<0)this.advance(0,true)}
  private hud(dt:number){
    const {f,path,g,controls:c,el,view,walk}=this,p=path[f.i],job=p.job
    const u=direction(f,p,view.yaw),a=g.screen(view.target),b=g.screen(g.hero.pos,1)
    const phase=f.i<3?0:f.i<=MATE?1:2
    const icons=['fold',f.i<MATE&&phase===1?'lamp':'two',phase===2?job:'home']
    const learned=g.S.stormRun?.learned?.[f.i>MATE&&f.i<=GATE?'trail':'walk']
    const warning=f.ready&&!walk.assistedStep&&(walk.warning||walk.idle>9&&!!g.S.stormRun?.learned?.[job])
    c.paint(a.x,a.y,b.x,b.y,u.x,u.y,f.i,path.length,icons,f.ready,a.z<0,
      {phase,dt,show:this.replay||!learned||walk.show||c.nav.errors>=2,aid:walk.returning||g.helpOn&&warning})
    const button=el('work') as HTMLButtonElement
    if(job!==this.icon){
      this.icon=job;button.ariaLabel=names[job];el('work span').innerHTML=icon(job,39)
    }
    if(button.disabled===f.ready)button.disabled=!f.ready
    el('finger').hidden=!f.ready
    this.guide.update(dt,!f.ready,f.ready?null:[[f.x,f.z],[p.x,p.z]],g.w.terrain,false,.8)
    this.guide.circle(dt,u.d<22,p.x,p.z,p.radius+.45,g.w.terrain)
  }
  private hide(){
    this.drop()
    this.ui.classList.add('end')
    this.guide.update(0,false,null,this.g.w.terrain,false)
    this.guide.circle(0,false,0,0,0,this.g.w.terrain)
  }
  private reveal(){
    this.ending=true;this.timer=0;this.hide()
    this.g.snd.hiss(1.5)
  }
  private advance(dt:number,exit=false){
    const {g,f,controls:c,walk}=this,i=f.i,was=walk.returning
    const event=walk.move(f,this.path,g.S.stormRun!,this.view.yaw,dt,{
      x:c.stick.x,z:c.stick.z,tap:c.working,walk:c.nav.walking,touch:c.touches
    },g.helpOn,exit)
    if((walk.returning&&!was)||exit)g.snd.beep()
    if(!event)return
    if(event!=='pass'||walk.assistedStep||c.nav.walking)this.drop()
    c.nav.reset();this.delay=0;this.save=0
    this.replay=true
    this.view.impact()
    if(event==='act'){
      this.hide()
      if(i===CLEAN)this.reveal()
      else{
        this.action=i;this.timer=0;this.duration=i===GATE?3.6:i===MATE?2.2:1.6
        if(i===GATE){g.snd.hiss();g.snd.play('home')}
        else if(i===MATE)g.snd.radio()
        else g.snd.clunk()
      }
    }else{
      if(event==='pass')g.snd.chain(i%6+1)
      else g.snd.pick()
      if(exit){this.view.draw(0);this.hud(.05)}
    }
    g.snapshot(true)
  }
  tick(dt:number){
    const {g,f,view}=this
    if(this.warming){
      if(!view.ready()){
        if((this.timer+=dt)>6){this.timer=0;g.pause()}
        return
      }
      this.timer=0
      this.warming=false
      if(f.i===this.path.length)this.reveal()
      else {this.ui.classList.remove('end');this.hud(.05)}
    }
    if(this.ending){
      if(this.timer<0)return
      this.timer+=dt
      if(this.timer>=1.55&&this.timer-dt<1.55){g.snd.powerUp();g.snd.big()}
      view.draw(dt,-1,0,this.timer)
      if(this.timer>=7.2){this.timer=-1;this.commit()}
      return
    }
    if(this.action>=0){
      this.timer+=dt
      const t=this.timer/this.duration
      if(t>=.71&&(this.timer-dt)/this.duration<.71){g.snd.chain(1+this.action%6);view.impact()}
      view.draw(dt,this.action,Math.min(1,t))
      if(t>=1){this.action=-1;view.draw(0);this.ui.classList.remove('end');this.hud(.05)}
      return
    }
    this.advance(dt)
    if(this.ending||this.action>=0)return
    view.draw(dt)
    this.save+=dt
    if(this.save>=5){g.snapshot(true);this.save=0}
    if((this.delay-=dt)<=0){
      this.hud(.05-this.delay);this.delay=.05
      if(this.walk.best<Infinity&&this.walk.idle<.2&&this.controls.stick.z>.25)this.replay=false
      g.snd.update({exert:g.hero.vel.length()*.39,o2:1,storm:g.w.atmo.storm,speed:0,power:0,
        air:0,driving:false,helmet:false,inside:false,quiet:false})
    }
  }
  private commit(){
    const {g,f}=this,bar=this.el('result')
    bar.hidden=true
    g.finishStorm(f,ok=>{
      bar.hidden=false
      bar.innerHTML=ok?stars(stormGrade(f),3,30):'沒存到'
      const add=(i:string,t:string,go:()=>void)=>{
        const b=document.createElement('button')
        if(i==='next')b.className='next'
        b.ariaLabel=t;b.innerHTML=icon(i,25)
        b.onclick=()=>{if(!this.blocked){g.snd.click();go()}}
        bar.append(b)
      }
      if(ok&&!f.day)add('next','火衛一漫步',()=>g.openMoon())
      add('turn',ok?'重來':'再存一次',()=>ok?g.openStorm(f.day):this.commit())
      add('home','首頁',()=>g.toTitle())
    })
  }
  dispose(){
    this.hide();this.g.snd.calm();this.ui.remove();this.view.dispose()
    document.querySelector('#ui')!.classList.remove('flying')
  }
}
