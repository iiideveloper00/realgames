import { ground, RidgeView } from '../render/ridge.ts'
import { RidgeSim, type Point } from '../sim/ridge.ts'
import type { MissionDef } from '../missions.ts'
import type { Host,Result } from './run.ts'
import { store } from './save.ts'
import { I } from './icons.ts'
import { buzz } from './hud.ts'


const key=(m:MissionDef)=>m.id==='daily'?'cabin-'+(m as {date?:string}).date:m.id
const dist=(a:Point,b:Point)=>Math.hypot(a[0]-b[0],a[1]-b[1])
// 正式量測用的固定鏡位，經 __game 呼叫前已隔離整頁寫入。
export function ridgePreview(m:MissionDef,stage:string){
  const g=new RidgeSim(m.ridge==='village'),s=g.s
  if(stage==='start')return s
  for(let n=0;n<(stage==='dawn'?g.waves:1);n++){
    s.wave=n;s.tracks[n]=[]
    for(let j=0;j<3;j++){
      g.draw([g.stake(j),g.stake(j+1)])
      s.blade=(j+1)*16
      if(g.night)s.wet++
    }
    s.blade=s.wet=0
  }
  if(stage==='dawn'){s.front=g.track.map(z=>z-.38);s.blade=48;s.wet=3;s.dawn=.02;s.t=134}
  else {g.track.length=17;s.blade=2}
  return s
}
export class Ridge extends RidgeView{
  m:MissionDef;h:Host;res:Result|null=null
  private id:string
  private finger=-1
  private line:Point[]=[]
  private el?:HTMLElement
  private ui:Record<string,HTMLElement>={}
  private trace?:SVGPolylineElement
  private guide?:[Point,Point]
  private last=''
  private since=0
  private motor=0
  private uiClock=0
  private live=()=>false
  constructor(m:MissionDef,pl:ConstructorParameters<typeof RidgeView>[1],tier:ConstructorParameters<typeof RidgeView>[2],
    fx:ConstructorParameters<typeof RidgeView>[3],h:Host){
    super(new RidgeSim(m.ridge==='village',h.save.ridge?.[key(m)],m.variant),pl,tier,fx)
    this.m=m;this.h=h;this.id=key(m)
  }
  html(){
    return '<div class="slope"></div><div class="rmap"><svg viewBox="0 0 84 58"><path stroke="#ff7740" fill="none" stroke-width="3"/></svg><i></i><b>'+I.home+'</b></div>'+
      '<div class="gust">'+I.wind+I.next+'</div><div class="rows">'+
      '<i></i>'.repeat(this.sim.waves)+'</div><div class="route"></div>'+
      '<div class="peg"></div><div class="target"></div><div class="watermark">'+I.straight+'<i></i></div>'+
      '<svg class="trace"><polyline fill="none" stroke="#ffc45d" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></svg>'+
      '<button class="pausebtn" data-a="ps" aria-label="暫停">'+I.pause+'</button>'+
      (this.h.guide?'':'<button class="assist" data-a="assist" hidden>協助</button>')
  }
  mount(el:HTMLElement,live:()=>boolean){
    this.el=el;this.live=live;this.last='';this.sim.idle=5
    if(this.h.guide){
      this.h.guide.mount(el,false)
      this.sim.gentle=this.h.guide.auto
    }
    for(const k of ['slope','gust','rows','route','peg','target','watermark','assist','rmap'])
      this.ui[k]=el.querySelector<HTMLElement>('.'+k)!
    this.trace=el.querySelector('polyline')!
    const b=this.ui.slope,g=this.sim
    const point=(e:PointerEvent):Point=>[e.clientX,e.clientY]
    const move=(e:PointerEvent)=>{
      if(!live()||e.pointerId!==this.finger||!this.guide)return
      const p=point(e)
      if(g.flow){
        if(dist(p,this.guide[0])>52){this.cancel();this.wrong()}
        return
      }
      if(!this.line.length||dist(p,this.line.at(-1)!)>=2){
        g.idle=0;this.line.push(p);if(this.line.length>360){this.cancel();this.wrong();return}
        this.trace?.setAttribute?.('points',this.line.join(' '))
      }
    }
    b.addEventListener('pointerdown',e=>{
      if(!live()||this.finger>=0||!this.guide)return
      const nav=this.h.guide
      if(nav && (nav.hit(e.clientX,e.clientY) || dist(point(e),this.guide[1])<=36)){
        if(g.task==='water'){g.flow=true;g.idle=0;this.h.audio.click(.1,740);return}
        if(g.task==='line' && dist(point(e),this.guide[0])>42){
          this.connect();return
        }
      }
      if(dist(point(e),this.guide[0])>(nav?44:34)){this.wrong();return}
      this.finger=e.pointerId
      try{b.setPointerCapture(e.pointerId)}catch{}
      this.h.audio.click(.08,740);g.idle=0
      if(g.task==='water')g.flow=true
      else move(e)
    })
    b.addEventListener('pointermove',move)
    b.addEventListener('pointerup',e=>{
      if(e.pointerId!==this.finger)return
      if(!live()||!this.guide){this.cancel();return}
      move(e)
      if(e.pointerId!==this.finger)return
      const [a,b]=this.guide
      let ok=false
      if(g.task==='line' && dist(point(e),b)<=(this.h.guide?48:34) && dist(this.line[0],point(e))>=dist(a,b)*.58){
        // 以兩個實際落指點消除整段偏移，保留中途轉彎。小螢幕遠坡一公尺只有幾像素。
        const [x0,y0]=this.line[0],[x1,y1]=point(e),dx=x1-x0,dy=y1-y0
        const points=this.line.map(([x,y])=>{
          const t=Math.min(1,Math.max(0,((x-x0)*dx+(y-y0)*dy)/(dx*dx+dy*dy)))
          return this.pick(x+(a[0]-x0)*(1-t)+(b[0]-x1)*t,y+(a[1]-y0)*(1-t)+(b[1]-y1)*t)
        })
        points[0]=g.stake(g.segments);points[points.length-1]=g.stake(g.segments+1)
        ok=g.draw(points)
      }
      if(this.h.guide && !ok && g.task==='water'){this.finger=-1;return}
      if(this.h.guide && !ok && g.task==='line' && dist(point(e),this.line[0])<10){
        this.cancel();this.connect();return
      }
      this.cancel()
      if(ok)this.learn('ridgeLine')
      else this.wrong()
    })
    for(const k of ['pointercancel','lostpointercapture'] as const)b.addEventListener(k,e=>{
      if(this.finger===e.pointerId)this.cancel()
    })
    this.paint()
  }
  private connect(){
    const g=this.sim
    if(g.draw([g.stake(g.segments),g.stake(g.segments+1)]))this.learn('ridgeLine')
  }
  private cancel(){
    this.sim.cancel();this.finger=-1;this.line.length=0;this.trace?.setAttribute?.('points','')
  }
  private wrong(){
    const g=this.sim;g.fail();this.h.audio.tone(155,.14,.07,'triangle')
    this.h.guide?.miss()
    this.h.coach?.oops(g.task==='water'?'ridgeWater':'ridgeLine')
    if(g.errors%2===0)this.h.coach?.none()
  }
  private learn(id:string){
    if(this.h.guide)this.h.guide.success(id)
    else this.h.coach?.did(id)
    this.h.coach?.none()
    this.h.audio.tone(860,.14,.09,'triangle');buzz(22)
    this.paint();this.save()
  }
  private save(){
    if(this.res)return
    const s=this.h.save,book=s.ridge??={},g=this.sim
    const old=book[this.id]
    if(old&&(old.round>g.s.round||old.round===g.s.round&&old.t>g.s.t))return
    book[this.id]=structuredClone(g.s);store(s);this.since=0
  }
  restart(persist=true){
    this.cancel()
    const s=this.h.save,book=s.ridge??={},next=new RidgeSim(this.sim.night,undefined,this.m.variant)
    if((book[this.id]?.round??0)>this.sim.s.round)return
    next.s.round=this.sim.s.round+1
    book[this.id]=next.s;if(persist)store(s)
  }
  pause(){this.cancel();this.save()}
  assist(){
    if(!this.live()||!this.sim.canHelp)return
    this.cancel();this.sim.assist();this.h.coach?.none();this.h.audio.ui();this.save();this.paint()
  }
  override resize(){super.resize();this.cancel();this.last='';this.paint()}
  private paint(){
    if(!this.el?.isConnected)return
    const g=this.sim,s=g.s,task=g.task,u=this.ui
    const stamp=[task,s.wave,g.segments,g.wind,s.wet,this.cam.view?.enabled?this.cam.view.width:0].join('/')
    const put=(e:HTMLElement,[x,y]:Point)=>e.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'
    if(stamp!==this.last){
      this.last=stamp;this.el.dataset.task=task
      this.guide=undefined
      if(task==='line'){
        const a=this.project(g.stake(g.segments)),b=this.project(g.stake(g.segments+1))
        this.guide=[a,b];put(u.peg,a);put(u.target,b)
        u.route.style.transform='translate('+a[0]+'px,'+a[1]+'px) rotate('+Math.atan2(b[1]-a[1],b[0]-a[0])+'rad) scaleX('+dist(a,b)/180+')'
      }else if(task==='water'){
        const a=this.project(g.hotspot)
        this.guide=[a,a];put(u.watermark,a)
      }
      u.gust.style.transform='scaleX('+g.wind+')'
      for(let i=0;i<g.waves;i++)u.rows.children[i].className=i<s.wave?'safe':i===s.wave?'now':''
    }
    if(task==='clear')put(u.target,this.project(g.blade))
    if(u.assist)u.assist.hidden=!g.canHelp
    const [x,z]=g.blade
    put(u.rmap.querySelector('i')!,[42+3*x,28+2.6*z])
    if(this.h.guide)return
    let edge=''
    for(let i=0;i<=48;i+=4)edge+=(i?'L':'M')+(42+g.dir*(i-24)*1.5)+' '+(28+2.6*s.front[i]).toFixed(1)
    u.rmap.querySelector('path')!.setAttribute?.('d',edge)
    if(task==='water')u.watermark.querySelector<HTMLElement>('i')!.style.transform='scaleX('+Math.min(1,g.soak/1.65)+')'
  }
  private teach(dt:number){
    const g=this.sim,c=this.h.coach
    if(!c)return
    if(!this.guide||this.finger>=0 && g.idle<5){c.none();return}
    if(g.waited>=20&&g.waited-dt<20)c.none()
    const [a,b]=this.guide
    c.wait=5;c.idle=g.idle
    c.teach(dt,[g.task==='water'?{id:'ridgeWater',kind:'hold',at:a}:
      {id:'ridgeLine',kind:'drag',at:a,v:[b[0]-a[0],b[1]-a[1]]}],true)
  }
  update(dt:number){
    if(this.res)return
    const g=this.sim,s=g.s,a=this.h.audio,task=g.task,wet=s.wet,wind=g.wind,wave=s.wave,breaches=s.breaches
    const nav=this.h.guide
    let assisted=false
    if(nav){
      g.gentle=nav.auto
      if(nav.freeze>0){nav.freeze-=dt;return}
      const end:Point=task==='water'?g.hotspot:task==='dawn'?[0,6]:g.stake(task==='line'?g.segments+1:g.segments)
      const start=task==='line'?g.stake(g.segments):g.blade
      const distance=task==='water'?Math.max(0,1.65-g.soak):dist(g.blade,end)
      const id=[wave,g.segments,task].join('/')
      nav.tick(dt,id,distance,this.finger>=0)
      const button=task==='line'?'line':task==='water'&&!g.flow?'straight':''
      nav.tally(wave*3+g.segments,g.waves*3)
      nav.world(this.cam,{x:end[0],z:end[1],y:ground(...end)+.08,id,icon:task==='dawn'?'home':task==='water'?'straight':task==='clear'?'dozer':'line'},button,
        ['line',g.night?'straight':'dozer','home'],task==='dawn'?2:task==='line'?0:1,this.project(start))
      if(task==='line' || task==='water'){
        const press=nav.request(!!button,task==='line'?'ridgeLine':'ridgeWater')
        if(press==='manual'){
          if(task==='line')this.connect()
          else {g.flow=true;a.click(.1,740)}
        }else if(press==='assist'){
          this.cancel();g.assist();assisted=true;nav.success('',false);this.paint();this.save()
        }
      }
      if(g.flow || this.finger>=0 || !this.guide)this.h.coach?.none()
      else{
        const [from,to]=this.guide
        nav.show(task==='line'?{id:'ridgeLine',kind:'drag',at:from,v:[to[0]-from[0],to[1]-from[1]]}:{id:'ridgeWater',kind:'tap',at:from})
      }
    }
    g.step(dt*(nav?.slow?.55:1))
    if(g.task!==task||wave!==s.wave||breaches!==s.breaches){
      this.cancel();this.h.coach?.none();this.paint()
      if(s.wet>wet && !assisted){a.douse();this.learn('ridgeWater')}
      else {if(s.breaches>breaches){a.flare();buzz(100)}else if(wave!==s.wave)a.ok();this.save()}
    }else if((this.since+=dt)>4)this.save()
    if(g.wind!==wind){a.burst(310,.68,.32,.6,'lowpass',0,720);buzz(30);this.paint()}
    if(s.blade<g.track.length-1 && (this.motor-=dt)<=0){
      a.tone(67,.19,.044,'sawtooth',0,49);this.motor=.18
    }
    a.mix({fire:Math.max(0,.55-s.dawn*.15),roar:g.night?.29:.13,flow:+g.flow,fog:false,steam:g.flow?.5:0,breath:0,rate:0,mask:false,low:false,amb:1})
    if((this.uiClock+=dt)>.065){this.uiClock=0;this.paint()}
    if(!nav)this.teach(dt)
    if(g.done){
      nav?.hide()
      this.res={ok:true,why:'',m:this.m,time:s.t+s.dawn,people:0,pets:0,saved:[],who:[],water:s.water,
        stars:g.stars(this.m.par),all:!s.assisted,heat:Math.min(1,s.breaches),left:0,bd:0,air:1}
      this.restart(false);a.cheer();this.h.settle?.(this.res);this.h.end(this.res)
    }
  }
  override dispose(){this.cancel();this.el=undefined;super.dispose()}
}
