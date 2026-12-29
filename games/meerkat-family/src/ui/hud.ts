import {Vector3} from 'three'
import type {Game} from '../game/game'
import {inBeat} from '../game/levels/l5'
import {excavate} from '../game/den'
import {levels} from '../game/game'
import type {View} from '../game/camera'
import {angle,bearing,clamp,ground} from '../game/world'
import {icons,labels} from './icons'
import {taps} from './tap'
import './game.css'

const el=(id:string)=>document.getElementById(id)!
const show=(e:HTMLElement,v:boolean)=>{if(e.hidden===v)e.hidden=!v}
const move=(e:HTMLElement,x:number,y:number,s=1)=>{
  x=Math.round(x);y=Math.round(y);s=Math.round(s*100)/100
  const a=e as HTMLElement&{x:number,y:number,zoom:number}
  if(a.x===x&&a.y===y&&a.zoom===s)return
  a.x=x;a.y=y;a.zoom=s
  e.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+s+')'
}
const button=(id:string,key=id,cls='')=>'<button id="'+id+'" class="'+cls+'" aria-label="'+labels[key]+'">'+icons[key]+'</button>'
const setIcon=(e:HTMLElement,key:string)=>{
  if(e.dataset.key===key)return
  e.dataset.key=key;e.innerHTML=icons[key];e.setAttribute('aria-label',labels[key]||key)
}
const framed=parent!==window
export class Hud{
  g:Game;v:View
  pointer=-1;x=0;y=0;drag=false;side=false
  keys=new Set<string>();cancel:()=>void
  vec=new Vector3()
  lastMark='';lastDist=-1;oldMode='';oldAction='';oldCount=-1
  select=(level:number)=>this.g.play(level,0)
  pauseChanged=()=>{};settingsChanged=()=>{}
  constructor(g:Game,v:View){
    this.g=g;this.v=v
    const ui=el('ui')
    ui.innerHTML='<div id="veil"></div><div id="cue"></div><div id="steps"><i></i><i></i><i></i></div>'+
      '<div id="stick" class="float"><i></i></div><button id="mark" class="float"><span></span><b></b><em>'+icons.arrow+'</em></button>'+
      button('act','dig','big float')+'<div id="finger" class="float">'+icons.hand+'</div>'+button('pause')+
      '<div id="chapters">'+['dig','sky','pin','carry','snake'].map((key,i)=>button('chapter'+i,key)).join('')+'</div>'+button('skip','next')+
      '<div id="heads">'+('<i>'+icons.head+'</i>').repeat(18)+'</div>'+
      '<div id="won"><div id="stars">'+('<i>'+icons.star+'</i>').repeat(3)+'</div>'+button('next','next','big')+'</div>'+
      '<div id="panel"><div id="options">'+button('home')+button('swap')+button('assist')+button('resume','play','big')+button('help')+button('sound')+button('eco')+'</div></div>'+button('portal','home')
    this.cancel=taps(ui)
    el('skip').onclick=()=>g.den?excavate(g,true):g.requestHelp()
    for(let i=0;i<5;i++)el('chapter'+i).onclick=()=>{if(g.mode==='title'&&!g.pause.stopped)this.select(i+1)}
    el('act').onclick=()=>g.press()
    el('mark').onclick=()=>g.tap()
    el('pause').onclick=()=>this.pause(true)
    el('resume').onclick=()=>this.pause(false)
    el('help').onclick=()=>{g.show=true;g.idle=0;this.pause(false)}
    el('portal').onclick=()=>parent.postMessage({type:'portal-home'},location.origin)
    el('home').onclick=()=>{if(framed)parent.postMessage({type:'portal-home'},location.origin);else{this.pause(false);g.home()}}
    el('next').onclick=()=>g.next()
    const opts={swap:'left',assist:'help',sound:'sound',eco:'eco'} as const
    for(const [id,key] of Object.entries(opts))el(id).onclick=()=>{
      const o=g.data.settings;o[key]=!o[key];g.journal.write();this.settingsChanged();this.options()
    }
    const c=el('c')
    c.onpointerdown=e=>{
      if(this.pointer!==-1||g.pause.stopped||!g.live)return
      this.pointer=e.pointerId;c.setPointerCapture(e.pointerId)
      g.grab();this.x=e.clientX;this.y=e.clientY;this.drag=false
      this.side=(this.x<v.width/2)!==g.data.settings.left
    }
    c.onpointermove=e=>{
      if(e.pointerId!==this.pointer||g.pause.stopped)return
      let x=e.clientX-this.x,y=this.y-e.clientY
      if(Math.hypot(x,y)<6&&!this.drag)return
      this.drag=true
      if(!this.side&&!g.watch)return
      const d=Math.max(42,Math.hypot(x,y))
      g.stick(x/d,y/d)
    }
    c.onpointerup=e=>{
      if(e.pointerId!==this.pointer)return
      this.pointer=-1;g.stick(0,0)
      if(!this.drag&&!g.pause.stopped){
        const r=this.vec.set(2*e.clientX/v.width-1,1-2*e.clientY/v.height,.4).unproject(v.cam)
        const eye=v.cam.position;r.sub(eye).normalize()
        if(g.watch||g.action||r.y>=-.02){g.tap();return}
        for(let d=.25;d<55;d+=.25){
          const x=eye.x+r.x*d,z=eye.z+r.z*d
          if(eye.y+r.y*d<ground(x,z)){g.tap(x,z);return}
        }
        g.tap()
      }
    }
    c.onlostpointercapture=c.onpointercancel=e=>{if(this.pointer===e.pointerId)this.reset()}
    addEventListener('keydown',e=>{
      if(e.repeat||g.pause.hidden||g.pause.portal)return
      if(e.code==='Escape'&&g.mode==='play'){this.pause(!g.pause.manual);return}
      if(g.pause.stopped)return
      if(e.code==='Space'){
        e.preventDefault()
        if(g.mode==='title')el('play').click();else if(g.mode==='win')g.next();else g.press()
      }else if(['KeyW','KeyA','KeyS','KeyD'].includes(e.code)){g.grab();this.keys.add(e.code);this.keyboard()}
    })
    addEventListener('keyup',e=>{if(this.keys.delete(e.code))this.keyboard()})
    addEventListener('blur',()=>this.reset())
    this.options();this.update()
  }
  options(){
    const o=this.g.data.settings
    for(const [id,val] of Object.entries({swap:o.left,assist:o.help,sound:o.sound,eco:o.eco}))el(id).setAttribute('aria-pressed',String(val))
  }
  keyboard(){const k=this.keys;this.g.stick(+k.has('KeyD')-+k.has('KeyA'),+k.has('KeyW')-+k.has('KeyS'))}
  reset(){this.pointer=-1;this.keys.clear();this.g.clear();this.cancel()}
  pause(on:boolean){this.g.pause.manual=on;this.reset();this.pauseChanged();this.update()}
  update(){
    const g=this.g,v=this.v,w=v.width,h=v.height,m=v.marker,t=g.clock
    const live=g.live&&!g.pause.stopped,demo=live&&g.demo,title=g.mode==='title',win=g.mode==='win'
    show(el('title'),title);show(el('portal'),title&&framed)
    show(el('pause'),g.mode==='play'&&!g.pause.stopped)
    show(el('panel'),g.pause.manual);show(el('won'),win)
    show(el('heads'),g.den&&!win)
    show(el('skip'),(g.den||g.stuck)&&!win&&!g.pause.stopped)
    show(el('chapters'),title&&!!g.data.stars[4])
    if(win&&this.oldMode!=='win'){
      for(let i=0;i<3;i++)el('stars').children[i].classList.toggle('on',i<g.stars)
      setIcon(el('next'),g.level===levels.length?'home':'next')
    }
    this.oldMode=g.mode
    if(g.den){
      const count=Math.min(g.count,Math.floor(g.time*g.count/3.6))
      if(count!==this.oldCount){for(let i=0;i<18;i++){const e=el('heads').children[i] as HTMLElement;show(e,i<g.count);e.classList.toggle('on',i<count)}this.oldCount=count}
    }
    const fade=g.kind==='dive'?clamp((g.time-.33)*3):g.den||g.reunion?clamp(1-g.time*3):0
    if(fade||el('veil').style.opacity!=='0')el('veil').style.opacity=String(fade)
    show(el('stick'),live&&!g.den);show(el('mark'),live);show(el('steps'),live&&!g.den)
    const tail=g.kind==='pin'&&g.dist<1.65,dim=tail&&!g.action||g.kind==='hop'&&!inBeat(g)
    const alarm=g.action==='sky'||g.action==='snake'
    show(el('finger'),demo&&!dim);show(el('act'),live&&(!!g.action||tail));
    el('act').classList.toggle('dim',dim);el('act').classList.toggle('lit',!dim&&(tail||g.kind==='hop'||alarm))
    show(el('cue'),demo&&g.watch&&!g.locked)
    if(!live)return
    const flip=g.data.settings.left,sz=clamp(h*.23,96,118),ax=flip?sz/2+26:w-sz/2-26,ay=h-sz/2-24
    const floating=this.pointer!==-1&&this.side
    const sx=floating?this.x:flip?w-90:90,sy=floating?this.y:h-81
    move(el('stick'),sx-50,sy-50)
    move(el('stick').firstElementChild as HTMLElement,31*g.mx,-31*g.my)
    if(g.action||tail){
      setIcon(el('act'),g.action||g.mark);move(el('act'),ax-sz/2,ay-sz/2)
      if(this.oldAction!==g.action){const at=el('act').style.transform;el('act').animate([.77,1.08,1].map(k=>({transform:at+' scale('+k+')'})),{duration:220})} // 用 scale 屬性會把位移也放大，鈕會飛出畫面
    }
    this.oldAction=g.action
    const mark=el('mark')
    if(g.mark!==this.lastMark){
      setIcon(mark.firstElementChild as HTMLElement,g.mark);mark.setAttribute('aria-label',labels[g.mark])
      this.lastMark=g.mark
    }
    if(this.lastDist!==Math.ceil(g.dist)){this.lastDist=Math.ceil(g.dist);mark.children[1].textContent=String(this.lastDist)}
    show(mark.children[1] as HTMLElement,!g.den&&!g.def.instant)
    const arrow=mark.lastElementChild as HTMLElement
    show(arrow,m.edge)
    if(m.edge)arrow.style.transform='rotate('+m.angle+'rad)'
    move(mark,m.x-28,m.y-28,1+.15*clamp(1-g.dist/10)+(g.idle>3?.045*Math.sin(6*t):0))
    for(let i=0;i<3;i++){
      const e=el('steps').children[i] as HTMLElement,cls=i<g.slot?'ok':i===g.slot?'on':''
      if(e.className!==cls)e.className=cls
      setIcon(e,i<g.slot?'check':g.steps[i])
    }
    if(demo&&g.watch&&!g.locked){
      const cue=el('cue'),side=g.delta>0?'none':'translateX(566.67%) scaleX(-1)'
      if(cue.style.transform!==side)cue.style.transform=side
    }
    if(demo&&!dim){
      const e=el('finger');e.classList.toggle('aided',g.helping)
      // 警報只要點一下。短促落下、抬起後停一拍，再重播。
      const u=alarm?Math.max(0,1-Math.abs(g.idle%1.35-.28)*5):.5-.5*Math.cos(t*4.6)
      if(g.action)move(e,ax-19,ay-6+(alarm?(u-1)*32:u*7),1.15-.23*u)
      else{
        const a=g.watch?0:angle(bearing(g.hero,g.via)-g.yaw)
        const dx=g.watch?-Math.sign(g.delta):-Math.sin(a),dy=g.watch?0:-Math.cos(a)
        move(e,sx+dx*u*46-19,sy+dy*u*46-6,1.12)
      }
    }
  }
}
