import { Game, Layout, steps, size, ground } from '../sim/game'
import { flakeX } from '../sim/land'
import { dodgeSide } from '../sim/ocean'
import { clamp } from '../sim/body'
import type { Input } from '../sim/guide'
import { icons } from './icons'
import type { View } from '../render/view'
export const el=(id:string)=>document.getElementById(id)!
const embedded=window.top!==window
const actions:Record<string,string>={slide:'滑',jump:'跳',catch:'接',hug:'靠緊',call:'叫',touch:'輕碰',feed:'餵',dash:'衝刺',dodge:'閃',dive:'跳海'}
const settings={music:'音樂',sound:'音效',swap:'左右互換',assist:'幫忙',eco:'省電'}
function button(id:string,icon:string,label:string,cls='',text=''){
  return '<button id="'+id+'" aria-label="'+label+'" class="'+cls+'">'+(icons[icon]||'')+text+'</button>'
}
const transforms=new WeakMap<HTMLElement,string>()
function move(e:HTMLElement,x:number,y:number,scale=1){
  const next='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+scale.toFixed(3)+')'
  if(transforms.get(e)!==next){transforms.set(e,next);e.style.transform=next}
}
function show(e:HTMLElement,v:boolean){if(e.hidden===v)e.hidden=!v}
export class Hud {
  page='home';layout=new Layout()
  input:Input={mx:0,my:0,btn:false,tapWorld:null}
  private joy=-1;private jx=0;private jy=0
  private held=new Map<number,{x:number;y:number;id:string;start:number}>()
  private p={x:0,y:0,z:0}
  private lastIcon='';private lastDist=-1;private lastAct='';private lastStep=-1
  private preview=new Map<string,HTMLElement>()
  private lastLevel=-1;private pop=0;private winAt=0;private prevCount=0
  private sparks:HTMLElement[]=[]
  private stick!:HTMLElement;private action!:HTMLElement;private marker!:HTMLElement;private hand!:HTMLElement
  constructor(public g:Game,private command:(id:string)=>void,private unlock:()=>void){
    el('play').insertAdjacentHTML('afterbegin',icons.play)
    el('extras').innerHTML=button('daily','snow','今天的雪')+button('select','levels','選關')
    if(embedded)el('home').insertAdjacentHTML('beforeend',button('exit','home','主頁','portal'))
    const back=button('back','back','返回','corner')
    const levels=Array.from({length:6},(_,i)=>{
      const h=[.64,.85,1,.76,.44,.13][i]
      return '<button id="lv'+(i+1)+'" class="level" style="left:calc('+(10+i*16)+'% - 32px);top:calc('+(24+h*45)+'% - 29px)"><span class="medal"><span>'+(i+1)+'</span></span><small></small></button>'
    }).join('')
    el('ui').insertAdjacentHTML('beforeend',
      '<section id="levels" class="shade" hidden><span class="year"></span><svg viewBox="0 0 100 50" preserveAspectRatio="none" id="arc"><path d="M3 29Q29 56 49 39T97 6"/></svg>'+levels+back+'</section>'+
      '<section id="hud" hidden><div id="steps"><i class="step"></i><i class="step"></i><i class="step"></i></div>'+
      '<div id="stick"><i></i></div>'+button('action','','動作','gold')+button('pause','pause','暫停')+
      '<button id="marker"><span></span><small></small><i></i></button><div id="hand">'+icons.hand+'</div></section>'+
      '<section class="shade" hidden id="menu"><div class="grid">'+button('restart','redo','重來')+button('house','back','回開頭')+
      button('help','help','重看示範')+button('options','settings','設定')+(embedded?button('portal','home','主頁'):'')+
      '</div>'+button('resume','play','繼續','gold major','繼續')+'</section>'+
      '<section id="settings" class="shade" hidden><div class="row">'+Object.entries(settings).map(([k,v])=>button(k,'',v,'',v)).join('')+'</div>'+button('close','back','返回','corner')+'</section>'+
      '<section id="win" class="shade col" hidden><div class="row" id="stars">'+icons.star.repeat(3)+'</div><div id="family">'+icons.child+'家人 <span></span></div><div class="row">'+button('again','redo','重來')+button('next','next','下一關','major gold','下一關')+'</div></section>'+
      '<section hidden id="load"><i></i><b></b></section><section hidden id="error" class="shade">'+button('retry','redo','再試一次','gold major')+'</section>'+
      '<section id="rotate"><svg viewBox="0 0 40 40"><rect x="10" y="3" width="20" height="34" rx="4"/><path d="M17 32h6"/></svg></section>')
    for(let j=0;j<5;j++){
      const e=document.createElement('i');e.className='spark';e.innerHTML=icons.snow;el('hud').prepend(e);this.sparks.push(e)
    }
    this.stick=el('stick');this.action=el('action');this.marker=el('marker');this.hand=el('hand')
    for(const key of Object.keys(icons)){
      const e=document.createElement('span');e.innerHTML=icons[key];e.hidden=true;this.preview.set(key,e);this.marker.firstElementChild!.append(e)
    }
    for(const key of Object.keys(actions)){
      this.action.insertAdjacentHTML('beforeend','<span hidden id="act-'+key+'">'+icons[key]+'</span>')
    }
    window.addEventListener('pointerdown',e=>this.down(e))
    window.addEventListener('pointermove',e=>this.drag(e))
    window.addEventListener('pointerup',e=>this.up(e,false))
    window.addEventListener('pointercancel',e=>this.up(e,true))
    window.addEventListener('contextmenu',e=>e.preventDefault())
    this.resize()
  }
  enabled=true
  resize(){
    const css=getComputedStyle(el('ui')),l=this.layout
    l.left=parseFloat(css.paddingLeft)||0;l.right=parseFloat(css.paddingRight)||0;l.bottom=parseFloat(css.paddingBottom)||0
    this.g.view(innerWidth,innerHeight)
    l.size(innerWidth,innerHeight,this.g.save.swap)
    this.clear()
  }
  clear(){
    this.held.clear();this.joy=-1
    this.input.mx=this.input.my=0;this.input.btn=false;this.input.tapWorld=null
    this.jx=this.layout.cx;this.jy=this.layout.cy
  }
  consumed(){this.input.btn=false;this.input.tapWorld=null}
  private down(e:PointerEvent){
    if(!this.enabled||e.button!==0)return
    this.unlock()
    const id=(e.target as Element)?.closest?.('button')?.id||''
    const x=e.clientX,y=e.clientY
    this.held.set(e.pointerId,{id,x,y,start:performance.now()})
    if(id==='action'){if(this.g.guide.ready){this.input.btn=true;this.pop=-.1}return}
    if(id||this.page!=='hud'||this.g.film)return
    if((x<innerWidth/2)!==this.g.save.swap&&this.joy<0){
      this.joy=e.pointerId;this.jx=x;this.jy=y
    }
  }
  private drag(e:PointerEvent){
    if(this.joy!==e.pointerId)return
    const dx=e.clientX-this.jx,dy=this.jy-e.clientY,k=1/Math.max(43,Math.hypot(dx,dy))
    this.input.mx=dx*k;this.input.my=dy*k
  }
  private up(e:PointerEvent,cancel:boolean){
    const h=this.held.get(e.pointerId)
    this.held.delete(e.pointerId)
    if(e.pointerId===this.joy){
      this.input.mx=this.input.my=0;this.joy=-1;this.jx=this.layout.cx;this.jy=this.layout.cy
    }
    if(!h||cancel||!this.enabled||Math.hypot(e.clientX-h.x,e.clientY-h.y)>19)return
    if(h.id==='action')return
    if(h.id&&h.id!=='marker'){this.command(h.id);return}
    if(this.page!=='hud')return
    if(this.g.film){this.command('skip');return}
    if(performance.now()-h.start>530)return
    const g=this.g,a=g.guide,c=g.frame.cam
    if(h.id==='marker'||Math.hypot(h.x-this.layout.x,h.y-this.layout.y)<58||(a.near||a.locked)&&Math.abs(h.x-g.w/2)<60&&Math.abs(h.y-g.h*.62)<g.h*.32){
      this.input.tapWorld={x:a.x,y:a.y,z:a.z,marker:true};return
    }
    // 從觸點送出鏡頭射線，沿途找第一個地面交點。
    const yaw=Math.atan2(c.tx-c.x,c.tz-c.z),sn=Math.sin(yaw),cs=Math.cos(yaw)
    const scale=2*Math.tan(c.fov*Math.PI/360)/g.h
    const pitch=Math.atan2(c.ty-c.y,Math.hypot(c.tx-c.x,c.tz-c.z))
    const right=(h.x-g.w/2)*scale,up=(g.h/2-h.y)*scale
    const forward=Math.cos(pitch)-up*Math.sin(pitch)
    const dx=sn*forward-cs*right,dz=cs*forward+sn*right,dy=Math.sin(pitch)+up*Math.cos(pitch)
    let d=.5
    if(g.frame.under)d=Math.max(3,a.dist)
    else while(d<72&&c.y+dy*d>ground(g.frame.place,c.x+dx*d,c.z+dz*d))d+=.14
    const x=c.x+d*dx,z=c.z+d*dz
    const marker=Math.hypot(x-a.x,z-a.z)<a.radius+1||Math.hypot(h.x-this.p.x,h.y-this.p.y)<54
    this.input.tapWorld={x,y:c.y+dy*d,z,marker}
  }
  open(page:string){
    this.clear();this.page=page
    for(const id of ['home','hud','win','settings','menu','levels','load','error'])show(el(id),id===page)
    if(page==='levels'){
      el('levels').querySelector('.year')!.textContent='第 '+this.g.save.year+' 年'
      this.g.save.stars.forEach((n,i)=>{
        const e=el('lv'+(i+1));e.querySelector('small')!.textContent='★'.repeat(n)+'☆'.repeat(3-n)
        e.firstElementChild!.classList.toggle('gold',i+1===this.g.save.level)
      })
    }
    if(page==='settings')for(const k of Object.keys(settings) as (keyof typeof settings)[])el(k).setAttribute('aria-pressed',String(this.g.save[k]))
    if(page==='win'){
      this.winAt=performance.now();this.prevCount=-1
      Array.from(el('stars').children).forEach((e,i)=>e.classList.toggle('got',i<this.g.s.stars))
      show(el('family'),this.g.level===6)
      el('next').lastChild!.textContent=this.g.s.day?'首頁':'下一關'
    }
    if(page==='hud'){this.lastStep=-1;this.lastDist=-1;this.lastLevel=-1;this.layout.ready=false}
  }
  progress(k:number){el('load').lastElementChild!.setAttribute('style','transform:scaleX('+k+')')}
  draw(view:View,dt:number){
    const g=this.g,a=g.guide,l=this.layout,f=g.frame
    if(this.page==='win'&&g.level===6){
      const n=size(g.save),count=Math.round(n-80*(1-clamp((performance.now()-this.winAt)/1300)))
      if(count!==this.prevCount){el('family').lastElementChild!.textContent=String(count);this.prevCount=count}
    }
    if(this.page!=='hud')return
    show(el('hud'),!g.film)
    if(g.film)return
    if(this.lastStep!==a.slot||this.lastLevel!==g.level){
      this.lastStep=a.slot;this.lastLevel=g.level
      for(let i=0;i<3;i++){
        const e=el('steps').children[i];e.innerHTML=icons[i<a.slot?'check':steps[g.level][i]]
        e.className='step '+(i===a.slot?'current':i<a.slot?'done':'')
      }
    }
    const t=f.t,beat=.5-.5*Math.cos(t*5.3)
    const showAction=!!a.act,escape=a.icon==='seal'?dodgeSide(g.s.round):0
    show(this.action,showAction)
    if(this.lastAct!==a.act){
      if(this.lastAct)el('act-'+this.lastAct).hidden=true
      if(a.act){el('act-'+a.act).hidden=false;this.action.setAttribute('aria-label',actions[a.act])}
      if(a.act==='dodge'){
        const mirror=escape<0?'scaleX(-1)':''
        const arrowIcon=this.preview.get('dodge')!.firstElementChild as SVGElement
        el('act-dodge').style.transform=arrowIcon.style.transform=mirror
        l.ready=false
      }
      this.lastAct=a.act;this.pop=.22
    }
    if(showAction){
      const ready=a.ready
      if(this.action.classList.contains('gold')!==ready)this.action.classList.toggle('gold',ready)
      move(this.action,l.bx,l.by,1+this.pop+(ready&&g.shot?beat*.05:0))
      this.pop*=Math.max(0,1-dt*12)
    }
    show(this.stick,!a.locked)
    move(this.stick,this.jx,this.jy)
    move(this.stick.firstElementChild as HTMLElement,39*this.input.mx,-39*this.input.my)
    const q=this.p
    if(escape){
      // 鏡頭鎖定時只需按閃避。箭頭放在逃開的一側，不追著海豹跑。
      q.x=g.w/2+escape*g.h*.36;q.y=g.h*.46;q.z=0
    }else view.project(a.x,a.y+(f.under?.45:a.near||a.locked?1.42:.85),a.z,q)
    // 目標在正前方時，標記往上讓，別把主角蓋住
    const me=view.project(g.x,g.y+(f.under?.35:g.b[4]>.8?.55:1.12),g.z,this.head)
    if(q.z<=1&&Math.abs(q.x-me.x)<56&&q.y>me.y-40&&q.y<me.y+110)q.y=me.y-40
    l.locate(g.w,g.h,q.x,q.y,q.z>1,this.jx,this.jy,dt||.5,f.under&&a.icon==='fish')
    const marker=this.marker
    const icon=escape?'dodge':a.icon
    if(this.lastIcon!==icon){const old=this.preview.get(this.lastIcon);if(old)old.hidden=true;this.preview.get(icon)!.hidden=false;this.lastIcon=icon}
    show(marker,escape?a.ready:!(g.shot&&(a.near||a.locked)))
    const distance=Math.ceil(a.dist)
    if(this.lastDist!==distance){marker.children[1].textContent=distance>1?distance+' m':'';this.lastDist=distance}
    marker.classList.toggle('hot',a.near)
    const arrow=marker.lastElementChild as HTMLElement
    const rotation=escape?(escape>0?'rotate(-90deg)':'rotate(90deg)'):l.arrow?'rotate('+(l.angle-Math.PI)+'rad)':''
    if(arrow.style.transform!==rotation)arrow.style.transform=rotation
    move(marker,l.x,l.y-(a.stalled>=3?beat*6:0),a.near?1.09:1)
    show(this.hand,a.demo)
    if(a.demo){
      const action=((a.near||a.locked)&&a.act)||a.prompt
      this.hand.classList.toggle('help',a.help)
      move(this.hand,action?l.bx:this.jx+a.ux*beat*46,action?l.by:this.jy-a.uy*beat*46,action?1-.21*beat:1)
    }
    for(let i=0;i<5;i++){
      const e=this.sparks[i],z=g.s.next+8*i,x=flakeX(z)
      const on=g.level===1&&g.s.stage===2&&z<164
      show(e,on)
      if(on){
        const p=view.project(x,ground('march',x,z)+.47,z,this.flake)
        move(e,p.x,p.y,clamp(7/(z-g.z+.1),.33,1.1))
      }
    }
  }
  private flake={x:0,y:0,z:0}
  private head={x:0,y:0,z:0}
}
