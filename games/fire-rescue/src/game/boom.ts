import * as THREE from 'three'
import type { MissionDef } from '../missions.ts'
import { BoomSim, REACH } from '../sim/boom.ts'
import { BoomView } from '../render/boom.ts'
import { view } from './screen.ts'
import { I } from './icons.ts'
import type { Host,Result } from './run.ts'
import type { Demo } from './coach.ts'
import { store } from './save.ts'
import { buzz } from './hud.ts'

export const boomKey=(m:MissionDef)=>m.id==='daily'?'daily-'+(m as {date?:string}).date:m.id
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(v,b))
export function padCenters(){
  const l=Math.max(view.left,42)+58,r=view.w-Math.max(view.right,14)-58,b=view.h-Math.max(view.bottom,12)-65
  return [[l,b],[r,b],[l+(view.h<=300?58:0),b-94]] as [number,number][]
}
const arrows='<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M17 42L9 50L17 58M83 42L91 50L83 58"/>'
const controls=arrows+'<path d="M42 17L50 9L58 17M42 83L50 91L58 83"/></svg>'
export class Boom extends BoomView {
  m:MissionDef; h:Host
  private key:string
  private round:number
  private pads=[-1,-1,-1]
  private centers=padCenters()
  private el?:HTMLElement
  private ui:Record<string,HTMLElement>={}
  private memo:Record<string,string>={}
  private hudClock=0
  private spot=new THREE.Vector3()
  private since=0;private over=0;private motor=false
  res:Result|null=null
  constructor(m:MissionDef,pl:ConstructorParameters<typeof BoomView>[1],tier:ConstructorParameters<typeof BoomView>[2],fx:ConstructorParameters<typeof BoomView>[3],h:Host){
    super(new BoomSim(m.boom==='roof',h.save.boom?.[boomKey(m)]),pl,tier,fx)
    this.m=m; this.h=h; this.key=boomKey(m);this.round=h.save.boomRounds?.[this.key]??0
    this.sim.learned=id=>{if(this.h.guide)return;h.coach?.did('boom_'+id);h.audio.tone(790,.09,.05,'triangle');buzz(14)}
  }
  html(){
    if(this.h.guide)return '<div class="basketDrag"></div><button class="pausebtn" data-a="ps" aria-label="暫停">'+I.pause+'</button>'
    const b=(k:string,title:string,svg:string)=>'<button class="'+k+'" aria-label="'+title+'">'+svg+'</button>'
    return '<button class="pausebtn" data-a="ps" aria-label="暫停">'+I.pause+'</button>'+
      '<div class="elev"><i class="fireline"></i><i class="destination"></i><i class="here"></i></div>'+
      '<div class="manifest">'+this.sim.list.map(q=>'<span>'+I[q[2]==='cat'?'paw':'person']+'</span>').join('')+'</div>'+
      '<div class="beacon"><b></b><i></i></div>'+
      '<div class="stroke"><span></span><i></i></div>'+
      b('turnPad','轉向',arrows+'</svg><i>'+I.wheel+'</i>')+
      b('boomPad','升降、伸縮',controls+'<i>'+I.ladderT+'</i>')+
      (this.sim.night?b('cannon','梯頭水砲',I.straight):'')+
      '<button class="assist" hidden data-a="assist">協助</button>'
  }
  mount(el:HTMLElement,available:()=>boolean){
    this.el=el;this.memo={};this.centers=padCenters();this.sim.idle=5
    const nav=this.h.guide
    if(nav){
      nav.mount(el,false)
      const b=el.querySelector<HTMLElement>('.basketDrag')!
      let x=0,y=0
      b.addEventListener('pointerdown',e=>{
        if(!available() || this.pads[0]>=0)return
        x=e.clientX;y=e.clientY;this.pads[0]=e.pointerId
        try{b.setPointerCapture(e.pointerId)}catch{}
      })
      const drag=(e:PointerEvent)=>{
        if(!available() || this.pads[0]!==e.pointerId)return
        const dx=e.clientX-x,dy=e.clientY-y,p=nav.pin
        if(!p){this.pads[0]=-1;return}
        if(nav.hit(e.clientX,e.clientY) || Math.hypot(dx,dy)>20 && dx*(p.x-x)+dy*(p.y-y)>0){
          if(nav.action)this.h.input.fire('primary')
          else nav.walking=true
          this.pads[0]=-1;this.h.audio.click(.12,910)
        }else if(e.type==='pointerup'){this.pads[0]=-1;nav.miss()}
      }
      b.addEventListener('pointermove',drag);b.addEventListener('pointerup',drag)
      for(const type of ['pointercancel','lostpointercapture'] as const)b.addEventListener(type,e=>{
        if(this.pads[0]===e.pointerId)this.pads[0]=-1
      })
      return
    }
    for(const k of ['turnPad','boomPad','cannon','beacon','manifest','here','destination','fireline','stroke','assist']){
      this.ui[k]=el.querySelector<HTMLElement>('.'+k)!
    }
    this.ui.icon=this.ui.beacon.querySelector('b')!
    this.ui.bar=this.ui.beacon.querySelector('i')!
    this.ui.depth=this.ui.stroke.querySelector('span')!
    for(const [i,k] of ['turnPad','boomPad','cannon'].entries()){
      const b=this.ui[k]
      if(!b)continue
      const move=(e:PointerEvent)=>{
        if(!available()||this.pads[i]!==e.pointerId)return
        const [x,y]=this.centers[i]
        this.drag(i,e.clientX-x,e.clientY-y)
      }
      const up=(e:PointerEvent)=>{
        if(this.pads[i]!==e.pointerId)return
        if(e.type!=='pointerup')this.sim.cancelled()
        this.pads[i]=-1;this.drag(i,0,0,false)
      }
      b.addEventListener('pointerdown',e=>{
        if(!available()||this.pads[i]!==-1)return
        this.pads[i]=e.pointerId
        try {b.setPointerCapture(e.pointerId)} catch { /* 合成事件 */ }
        move(e)
      })
      b.addEventListener('pointermove',move)
      for(const type of ['pointerup','pointercancel','lostpointercapture'] as const)b.addEventListener(type,up)
      b.addEventListener('cancelhold',()=>{this.pads[i]=-1;this.drag(i,0,0,false)})
    }
    this.paint()
  }
  drag(i:number,x:number,y:number,down=true){
    const g=this.sim, scale=(v:number)=>Math.sign(v)*clamp((Math.abs(v)-6)/27,0,1)
    if(i===2){g.spray=down;return}
    // 右手小斜角只走主軸，刻意斜推才能同時升高、伸長。
    if(!i)g.input[0]=scale(x)
    else {
      g.input[1]=Math.abs(y)<Math.abs(x)*.55?0:scale(-y)
      g.input[2]=Math.abs(x)<Math.abs(y)*.55?0:scale(x)
    }
    const knob=this.ui[i?'boomPad':'turnPad']?.querySelector('i')
    if(knob)knob.style.transform='translate('+22*g.input[i?2:0]+'px,'+(i?-22*g.input[1]:0)+'px)'
  }
  resize(){
    super.resize();this.centers=padCenters();this.sim.clear();this.pads?.fill(-1)
    if(this.el?.isConnected)for(let i=0;i<2;i++)this.drag(i,0,0,false)
  }
  pause(){this.pads.fill(-1);this.sim.clear();this.save()}
  save(){
    if(this.res || this.sim.done)return
    const s=this.h.save, b=s.boom??={}
    const prev=b[this.key],q=this.sim.s
    if(this.round!==(s.boomRounds?.[this.key]??0) || prev && (prev.n>q.n || prev.n===q.n && (+prev.aboard>+q.aboard || prev.aboard===q.aboard && prev.t>q.t)))return
    b[this.key]={...q}
    for(const k of Object.keys(b).filter(k=>k.startsWith('daily-')).sort().slice(0,-8))delete b[k]
    store(s);this.since=0
  }
  restart(persist=true){
    const s=this.h.save,rounds=s.boomRounds??={}
    if(this.round!==(rounds[this.key]??0))return
    rounds[this.key]=this.round+1
    if(s.boom)delete s.boom[this.key]
    if(persist)store(s)
  }
  assist(){if(this.sim.canHelp){this.sim.help();this.pads.fill(-1);this.drag(0,0,0,false);this.drag(1,0,0,false);this.h.audio.ui();this.save()}}
  private demo?:Demo
  private demos:Demo[]=[]
  private teach(dt:number){
    const c=this.h.coach,g=this.sim
    if(!c)return
    const axis=g.axis, kind=g.move, id='boom_'+kind
    const pad=kind==='still'?this.pads.findIndex(n=>n>=0):kind==='cannon'?2:axis===0?0:1
    if(pad<0 || g.stable>=.65){c.none();return}
    const at=this.centers[pad], dir=g.direction
    const vx=axis===1?0:dir*36,vy=axis===1?-dir*36:0
    if(this.demo?.id!==id || this.demo.at!==at || axis>=0 && (this.demo.v?.[0]!==vx || this.demo.v?.[1]!==vy)){
      this.demo={id,at,kind:kind==='still'?'lift':pad===2?'hold':'drag',v:axis>=0?[vx,vy]:undefined}
    }
    c.wait=5;c.idle=g.idle
    this.demos[0]=this.demo
    c.teach(dt,this.demos,true)
  }
  private change(k:string,v:string,f:(v:string)=>void){
    if(this.memo[k]===v)return
    this.memo[k]=v;f(v)
  }
  private paint(){
    if(this.h.guide || !this.el?.isConnected)return
    const g=this.sim,s=g.s,u=this.ui,[x,h,who]=g.target
    const p=this.spot.set(s.aboard?0:x,s.aboard?.28:h+2.28,s.aboard?6.65:.38).project(this.cam)
    const left=Math.max(this.centers[0][0]+76,this.centers[2][0]+48), right=this.centers[1][0]-76
    const px=Math.round(clamp((1+p.x)*view.w/2,left,right))
    const py=Math.round(clamp((1-p.y)*view.h/2,Math.max(10,view.top)+70,view.h-Math.max(12,view.bottom)-64))
    const icon=s.aboard?'truck':g.hot?'heat':who==='cat'?'paw':'person'
    this.change('marker',px+','+py,()=>u.beacon.style.transform='translate('+px+'px,'+py+'px)')
    this.change('icon',icon,v=>u.icon.innerHTML=I[v])
    this.change('edge',p.y>1?'up':'',v=>u.beacon.dataset.edge=v)
    this.change('cue',g.move==='still'?(g.shake?'wait':'ok'):g.hot?'hot':'go',v=>u.beacon.dataset.cue=v)
    this.change('bar',String(Math.round(40*(g.hot?s.heat:g.progress))),v=>u.bar.style.transform='scaleX('+(+v/40)+')')
    this.change('people',s.n+'-'+s.aboard,()=>{for(let i=0;i<g.list.length;i++)u.manifest.children[i].className=i<s.n?'safe':i===s.n?'next':''})
    this.change('help',String(g.canHelp),()=>u.assist.hidden=!g.canHelp)
    const scale=g.night?2.56:9
    this.change('here',Math.round(s.x*5)+','+Math.round(s.y*scale),()=>u.here.style.transform='translate('+Math.round(s.x*5)+'px,'+-Math.round(s.y*scale)+'px)')
    this.change('dest',s.n+'-'+s.aboard,()=>u.destination.style.transform='translate('+(s.aboard?0:x*5)+'px,'+(s.aboard?0:-h*scale)+'px)')
    if(g.night){
      this.change('line',String(Math.round(g.front*scale)),v=>u.fireline.style.height=v+'px')
      this.change('cannon',g.flow?'flow':g.move==='cannon'?'ready':'',v=>u.cannon.className='cannon '+v)
    }
    this.change('reach',String(Math.round(s.reach*100/REACH)),v=>u.depth.style.width=v+'%')
    this.change('pad',g.move,v=>this.el!.dataset.move=v)
  }
  private assistedJet=false
  update(dt:number){
    if(this.res){if((this.over-=dt)<=0)this.h.end(this.res);return}
    const g=this.sim,s=g.s,back=s.aboard,fall=s.collapse,a=this.h.audio
    const nav=this.h.guide
    if(nav){
      if(nav.freeze>0){nav.freeze-=dt;return}
      const [x,y,who]=g.target,id=s.n+'-'+back
      const d=Math.hypot(g.dx,g.dy,g.dz)
      nav.tick(dt,id,d,this.pads[0]>=0)
      const p=this.spot.set(s.x,s.y+1,6.65-s.reach).project(this.cam)
      const at:[number,number]=[clamp((1+p.x)*view.w/2,60,view.w-60),clamp((1-p.y)*view.h/2,92,view.h-65)]
      if(this.assistedJet && this.h.input.touching){g.spray=false;nav.walking=false;this.assistedJet=false}
      const water=g.hot && g.near
      nav.tally(s.n,g.list.length)
      nav.world(this.cam,{id,x:back?0:x,y:back?.35:y+1.55,z:back?6.65:.38,icon:back?'truck':water?'straight':who==='cat'?'paw':'person'},
        water && !g.spray?'straight':'',['ladderT','carry','truck'],back?2:g.near?1:0,at)
      const jet=nav.request(water && !g.spray,'boom_cannon')
      if(jet){this.assistedJet=jet==='assist';g.spray=true;nav.walking=true}
      if(!g.hot && g.spray){g.spray=false;nav.success('boom_cannon',!this.assistedJet);nav.walking=!this.assistedJet;this.assistedJet=false}

      // 吊籃一到位便接人，因此六秒只亮路，滿代做時間才啟動吊臂。
      if(!nav.walking && !water && nav.due('basket')){nav.consume();s.assisted=true}
      if(this.assistedJet)s.assisted=true
      const moving=nav.walking || nav.helping && nav.waitingForInput
      g.input.fill(0)
      if(moving){
        if(Math.abs(g.dx)>.38)g.input[0]=Math.sign(g.dx)
        if(Math.abs(g.dy)>.32)g.input[1]=Math.sign(g.dy)
        if((back||g.near&&!g.hot) && Math.abs(g.dz)>.19)g.input[2]=Math.sign(g.dz)
      }
      const mark=nav.pin!
      if(water && !g.spray)nav.show()
      else if(!moving && g.move!=='still')nav.show({kind:'drag',id:'basket',at,v:[mark.x-at[0],mark.y-at[1]]})
      else this.h.coach?.none()
      g.step(dt,false)
      if(back!==s.aboard){nav.success('basket',nav.walking&&!nav.helping&&!this.assistedJet);this.assistedJet=false}
    }else g.step(dt,this.pads[0]>=0 || this.pads[1]>=0)
    if(!fall && s.collapse){a.boom(1.35);a.crash();buzz(160)}
    const moving=!!(g.input[0]||g.input[1]||g.input[2])
    if(moving!==this.motor){this.motor=moving;a.tone(moving?145:215,.16,.09,'triangle')}
    a.mix({fire:g.night?.35+s.heat*.45:.2,roar:moving?.43:.08,flow:+g.flow,fog:false,steam:g.flow?.4:0,breath:0,rate:0,mask:false,low:false,amb:1})
    if(g.done){
      nav?.hide()
      this.restart(false)
      this.h.coach?.none();a.cheer()
      this.res={ok:true,why:'',m:this.m,time:s.t,people:this.m.need,pets:g.night?0:1,
        saved:g.list.map(q=>q[3]),who:g.list.map(q=>q[2]),water:s.water,stars:g.stars(this.m.par),
        all:true,air:1,heat:0,bd:0,left:0}
      this.over=1.6;this.h.settle?.(this.res)
    }else{
      if(back!==s.aboard){
        if(s.aboard && g.target[2]==='cat')a.meow(0,1)
        else if(back){
          const who=g.list[s.n-1][2], met=this.h.save.met
          if(!met.includes(who))met.push(who)
          a.cheer()
        }
        this.save()
      } else if((this.since+=dt)>4)this.save()
      if(!nav)this.teach(dt)
    }
  }
  frame(dt:number,t:number){
    super.frame(dt,t)
    this.hudClock+=dt
    if(this.hudClock>=1/30 || this.memo.pad!==this.sim.move){
      this.hudClock%=1/30;this.paint()
    }
  }
  dispose(){this.el=undefined;super.dispose()}
}
