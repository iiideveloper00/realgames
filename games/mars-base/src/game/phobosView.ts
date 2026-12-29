import type { Game } from './game'
import { MoonPilot, faces, moonRoute, moonStars, moving, stageOf, tapping, type MoonRun } from './phobos'
import { moonScene } from './phobosScene'
import { Pilot, deck } from '../ui/pilot'
import { VP, sty } from '../ui/view'
import { icon, stars } from '../ui/icons'

const actions={
  jet:['jet','噴氣'],brake:['brake','反噴減速'],walk:['jet','噴氣'],
  coast:['brake','反噴減速'],take:['hand','回收'],catch:['two','接住若海']
}

export class MoonView{
  private ui=document.createElement('div')
  private nodes:Record<string,HTMLElement>={}
  private el=(key:string)=>this.nodes[key]??=this.ui.querySelector<HTMLElement>('.'+key)!
  private controls:Pilot
  private pilot=new MoonPilot()
  private path
  private icons
  private builder
  private view?:ReturnType<typeof moonScene> extends Generator<unknown,infer R>?R:never
  get building(){return !this.view}
  prepare(){
    const part=this.builder.next()
    if(part.done)this.view=part.value
  }
  private delay=0
  private request=true
  private last=''
  private wait=0
  private aid=0
  private saving=0
  private timer=0
  warming=true
  get ending(){return this.f.mode==='end'}
  constructor(private g:Game,readonly f:MoonRun){
    this.path=moonRoute(f)
    this.icons=faces(f.leg)
    this.ui.id='rappel'
    this.ui.className='shelter moon end'
    this.ui.innerHTML='<button class="pause" aria-label="暫停">'+icon('pause',28)+'</button>'+
      deck(this.icons[0])+'<button class="work"><span></span><i class="finger">'+icon('tap',44)+'</i></button><div class="result" hidden></div>'
    this.controls=new Pilot(g,this.ui)
    this.el('pause').onclick=()=>g.pause()
    document.querySelector('#ui')!.classList.add('flying')
    document.querySelector('#over')!.append(this.ui)
    g.snd.play('');g.snd.hush()
    this.builder=moonScene(g,f,this.path)
  }
  drop(){
    this.controls.drop()
    this.controls.working=false
    this.controls.nav.reset()
  }
  help(){this.request=true;this.delay=0}
  rescue(){if(!this.warming&&!this.controls.blocked&&moving(this.f)&&this.f.mode!=='coast')this.advance(0,true)}
  private hud(dt:number){
    const {g,f,controls:c,el,pilot:n}=this
    const {mode}=f
    if(mode==='end'||mode==='hug'||mode==='settle')return
    const dock=tapping(f),phase=stageOf(f)
    const a=g.screen(this.view!.target),b=g.screen(g.hero.pos,1)
    const dist=Math.max(.001,this.view!.target.subtract(g.hero.pos).length())
    const show=this.request||n.show||c.nav.errors>=2
    c.paint(a.x,a.y,b.x,b.y,0,dist,f.i,this.path.length,this.icons,dock,a.z<0,
      {phase,dt,show:mode==='walk'&&(show||!g.S.phobos?.learned?.walk),aid:n.returning||this.aid>0})
    const button=el('work') as HTMLButtonElement
    if(this.last!==mode){
      const [face,name]=actions[mode]
      button.ariaLabel=name;button.disabled=!dock
      button.classList.toggle('reverse',mode==='brake')
      el('work span').innerHTML=icon(face,43)
      this.last=mode
    }
    sty(button,'--work',(mode==='coast'?Math.round(f.u*500):0)+'deg')
    if(f.leg===2&&!f.caught)sty(el('destination'),'--signal',Math.max(0,360-Math.floor(f.time*360/125))+'deg')
    el('finger').hidden=!dock
    el('destination').classList.toggle('distress',f.leg===2&&!f.caught)
    el('destination').classList.toggle('urgent',f.leg===2&&!f.caught&&f.time>84)
  }
  private advance(dt:number,exit=false){
    const {g,f,controls:c,pilot:n}=this
    const prev=f.mode,was=f.wait
    const event=n.tick(f,this.path,g.S.phobos!,dt,{...c.stick,tap:c.working,
      walk:c.nav.walking,touch:c.touches,errors:c.nav.errors},g.helpOn,exit)
    if(n.returning||n.idle>=9&&g.helpOn&&!f.wait)this.aid=.7
    if(!event)return
    if(f.wait&&!was||exit)this.aid=1.5
    this.drop();this.delay=this.saving=0;this.request=true
    this.ui.classList.toggle('end',!moving(f))
    if(prev==='settle'&&f.start<.9&&!f.wait&&moving(f)){
      this.el('sparkle').animate?.([{opacity:1,transform:'scale(.7)'},{opacity:0,transform:'translateY(-26px) scale(1.35)'}],750)
    }
    if(event==='coast'||event==='settle')this.view!.impact(event==='settle')
    if(event==='coast'||event==='brake'||event==='settle'||event==='hug'||prev==='hug'||event==='end')g.snd.radio()
    g.snapshot(true)
  }
  tick(dt:number){
    const {g,f,view}=this
    if(!view){this.prepare();return}
    if(this.warming){
      if(!view.ready()){
        if((this.wait+=dt)>6){this.wait=0;g.pause()}
        return
      }
      this.warming=false
      this.ui.classList.toggle('end',!moving(f))
    }
    if(this.timer<0)return
    if(this.ending){
      this.timer+=dt
      if(this.timer>=3&&this.timer-dt<3)g.snd.radio()
      if(this.timer>=(f.leg===1?4.4:8.2)){this.timer=-1;this.commit();return}
    }else this.advance(dt)
    view.draw(dt,this.timer,VP)
    this.aid-=dt
    if((this.saving+=dt)>5&&!this.ending){this.saving=0;g.snapshot(true)}
    if((this.delay-=dt)<=0){
      this.hud(.05-this.delay);this.delay=.05
      if(f.walk>.3&&!this.pilot.show)this.request=false
      g.snd.update({exert:f.leg===2&&!f.caught?.8:f.mode==='coast'?.46:.15,o2:1,storm:0,speed:0,power:0,
        air:0,driving:false,helmet:true,inside:false,quiet:false,vacuum:true})
    }
  }
  private commit(){
    const {g,f}=this,bar=this.el('result')
    bar.hidden=true
    g.finishMoon(f,ok=>{
      bar.hidden=false
      bar.innerHTML=ok?stars(moonStars(f),3,30):'沒存到'
      const add=(i:string,t:string,go:()=>void)=>{
        const b=document.createElement('button')
        if(i==='next')b.className='next'
        b.ariaLabel=t;b.innerHTML=icon(i,25)
        b.onclick=()=>{if(!g.paused&&!g.shell&&!g.hud.background)go()}
        bar.append(b)
      }
      if(ok&&f.leg===1&&!f.day)add('next','救援',()=>g.openMoon(2))
      add('turn',ok?'重來':'再存一次',()=>ok?g.openMoon(f.leg,f.day):this.commit())
      add('home','首頁',()=>g.toTitle())
    })
  }
  dispose(){
    this.drop();this.ui.remove();this.view?.dispose()
    document.querySelector('#ui')!.classList.remove('flying')
  }
}
