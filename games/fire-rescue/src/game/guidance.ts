import { Vector3, type PerspectiveCamera } from 'three'
import type { Trail } from '../render/trail.ts'
import { $, buzz, type Pin } from './hud.ts'
import { I } from './icons.ts'
import { view } from './screen.ts'
import type { Demo } from './coach.ts'
import type { Host } from './run.ts'
import { beside, find, type Grid } from './auto.ts'

export type Point = [number,number]
export type Destination = { x:number; z:number; y:number; icon:string; id:string }
const limit=(x:number,a:number,b:number)=>Math.max(a,Math.min(b,x))
export function actionAt(left:boolean):Point {
  return [left?Math.max(30,view.left)+52:view.w-Math.max(20,view.right)-52,view.h-Math.max(20,view.bottom)-52]
}
// 步驟列高 36，選中框含外圈往外多 7，再留 12px。
type Box=[number,number,number,number]
export function markerBox(x:number,y:number,k=1):Box{
  return k ? [x-32*k,y-31*k,x+32*k,y+66*k] : [x-15,y-11,x+15,y+11]
}
export function locate(x:number,top:number,player:Box,stick:Point|null,button:Point|null,edge=false,compact=false){
  const {w,h}=view
  const ceiling=Math.max(20,view.top)+55
  const scale=h<=340?.8:1
  let bottom=Math.min(top,h-12-view.bottom)
  if(x>=player[0]-32 && x<=player[2]+32)bottom=Math.min(bottom,player[1]-4,edge?129:Infinity)
  for(const p of [stick,button])if(p && Math.abs(x-p[0])<96)bottom=Math.min(bottom,p[1]-80)
  // 只在原本的垂直線上找位置。臨界點留一點餘量，避免呼吸時反覆切換大小。
  const k=edge || bottom-ceiling<97*scale+(compact?6:0)?0:scale
  const y=k?bottom-66*k:Math.max(ceiling+11,Math.min(bottom-11,edge?h-32:ceiling+31*scale))
  return {x:edge?limit(x,32,w-32):x,y,k}
}
export class Guidance {
  host:Host
  pin?:Pin
  goal?:Destination
  distance=0
  path:Point[]=[]
  step=0
  idle=0
  age=0
  wrong=0
  returnTime=0
  walking=false
  helping=false
  assisted=false
  successes=0
  progress=0
  action=''
  freeze=0
  private best=Infinity
  private timer=0
  private routeTime=0
  private routeId=''
  private tx=0
  private tz=0
  private held=false
  private waiting=false
  get waitingForInput(){return this.waiting}
  private touching=false
  private first=new Set<string>()
  private lastDist=Infinity
  private away=0
  private glance=0
  private lastId=''
  private root?:HTMLElement
  private ui:Record<string,HTMLElement>={}
  private memo:Record<string,string>={}
  private v=new Vector3()
  trail?:Trail
  private raw:Point=[0,0]
  private raisedAt=0
  private raisedFrom=0
  private lastY=0
  private hidden=true
  deck=false
  standby='' // 推車時仍顯示下一個操作，抵達才點亮。
  private ended=false
  hide(ended=true){
    this.ended ||= ended
    this.visibility(true)
  }
  private visibility(hide:boolean){
    this.hidden=hide
    if(this.trail)this.trail.m.visible=!hide
    this.set('hidden',String(hide),()=>{if(this.root)this.root.dataset.hidden=hide?'1':'0'})
  }
  targetBox:Box=[0,0,0,0]
  playerBox:Box=[0,0,0,0]
  constructor(h:Host){this.host=h}
  get auto(){return !this.host.save.set.precise}
  get left(){return !!this.host.save.set.left}
  get slow(){return this.wrong>=2}
  mount(root:HTMLElement,stick=true){
    this.root?.remove?.()
    const el=this.root=$('<div class="rescue"><div class="beam"></div><div class="steps"></div><div class="halo"></div><div class="beacon24"><b></b><i></i><small></small></div><button class="primary" hidden></button><div class="spark">'+I.star+I.check+I.star+'</div></div>')
    this.host.input.guideRoot=el;root.append(el)
    const prev=this.memo
    this.memo={}
    for(const k of ['beam','steps','halo','beacon24','beacon24 b','beacon24 i','beacon24 small','primary','spark'])this.ui[k]=el.querySelector<HTMLElement>('.'+k)!
    const i=this.host.input
    i.simple=true;i.left=this.left
    i.button(this.ui.primary,'primary')
    i.pickPin=(x,y)=>this.hit(x,y)?this.pin!:null
    el.dataset.stick=stick?'1':'0'
    this.visibility(this.hidden)
    if(prev.steps)this.steps(prev.steps.slice(0,-1).split(','),this.step)
    if(prev.tally)this.ui.steps.dataset.tally=this.memo.tally=prev.tally
    if(prev.path)this.ui.beam.style.transform=this.memo.path=prev.path
    if(this.pin)this.paint()
  }
  private set(k:string,v:string,f:(v:string)=>void){if(this.memo[k]!==v){this.memo[k]=v;f(v)}}
  hit(x:number,y:number){
    const q=this.pin
    return !!q && (!this.hidden && Math.abs(x-q.x)<39 && Math.abs(y-q.y)<46 || !q.off && Math.hypot(x-this.raw[0],y-this.raw[1])<54)
  }
  miss(){this.wrong++;if(this.slow)this.idle=Math.max(3,this.idle)}
  made(){this.idle=this.away=this.wrong=0;this.progress++}
  success(lesson='',manual=true){
    if(!manual || this.helping && this.assisted && !lesson)this.consume()
    if(manual && lesson){this.waiting=false;this.host.coach?.did(lesson)}
    const first=manual && lesson && !this.first.has(lesson)
    if(first)this.first.add(lesson)
    this.glance=.26;this.made();this.feedback(!!first)
    this.walking=this.helping=false;this.routeTime=0;this.lastId=''
  }
  moved(lesson:string){
    if(this.host.save.seen['c_'+lesson])return
    this.host.coach?.did(lesson)
    this.feedback(true)
  }
  private feedback(first:boolean){
    this.successes++;this.freeze=first?.22:.085
    this.host.audio.ok();buzz(18)
    const a=this.ui.spark
    if(a)a.style.animationName=this.successes%2?'rescueStar':'rescueStar2'
  }
  assist(){this.assisted=true;this.helping=true}
  // 一次只代做一步。換目標不解鎖，等真人再操作。
  consume(){this.assist();this.waiting=true}
  // 只有實際靠近或操作完成會重設計時。按錯、轉頭、火勢變動都不算。
  tick(dt:number,id:string,d:number,held=false){
    this.glance=Math.max(0,this.glance-dt)
    this.age+=dt;this.idle+=dt;this.returnTime=Math.max(0,this.returnTime-dt)
    if(this.lastId!==id){this.away=0;this.best=this.lastDist=d;this.lastId=id;this.routeTime=0}
    const i=this.host.input,push=Math.hypot(i.mx,i.my)>.06
    this.touching=held||i.touching
    if(this.touching||push)this.age=Math.max(3,this.age)
    if(this.idle>=20 && this.idle-dt<20)this.host.coach?.none()
    if(this.touching && !(push && this.returnTime>0 && this.helping)){
      if(this.waiting || this.idle>=20)this.idle=0
      this.waiting=false
      if(this.helping){this.helping=false;this.returnTime=0;this.idle=0}
    }
    if(push&&!this.held){if(this.helping)this.idle=0;this.walking=this.helping=false;this.returnTime=0;this.away=0}
    if(!push && this.held)this.best=d
    this.held=push
    if(d<this.best-.32){this.best=d;this.made()}
    if(push && d>this.lastDist+.0001){
      if(this.away<1.5 && this.away+dt>=1.5 || this.away<3 && this.away+dt>=3)this.miss()
      this.away+=dt
    }
    else if(!push || d<this.lastDist-.01)this.away=0
    this.lastDist=d;this.distance=d
    if(!this.deck && this.auto && !this.waiting && (this.away>=6 || !this.touching && this.idle>=24) && !this.helping){
      this.helping=true;this.returnTime=2
    }
    if((this.timer-=dt)<=0 && d>.4 && d<9 && (push||this.walking||this.helping)){
      this.host.audio.click(.035,850+500/(1+d));this.timer=.32+d*.12
    }
  }
  due(lesson:string){
    const delay=this.host.save.seen['c_'+lesson]?20:this.deck && this.slow?10:24
    return this.auto && !this.waiting && !this.touching && this.idle>=delay
  }
  // 點下時和放開時若已換目標，不會誤做下一件事。
  request(ready:boolean,lesson:string){
    const i=this.host.input
    let press=i.take('primary') || i.take('act') || i.take('sprayd')
    if(press){this.waiting=false;this.age=Math.max(3,this.age)}
    while(i.take('tap')){
      this.waiting=false
      const [x,y]=i.tap
      if(i.tapPin ? i.tapPin.goalId!==this.lastId || i.tapPin.icon!==this.pin?.icon : !this.hit(x,y)){this.miss();continue}
      if(ready && this.action)press=true
      else this.walking=true
    }
    if(press && !ready)this.miss()
    if(ready && press){this.host.audio.click(.1,1020);buzz(12)}
    if(!ready)return ''
    if(press){this.helping=false;return 'manual'}
    if(!this.due(lesson))return ''
    this.consume()
    return 'assist'
  }
  route(dt:number,g:Grid,p:{x:number;z:number},dest:Destination){
    const moved=this.path.length && Math.hypot(p.x-this.path[0][0],p.z-this.path[0][1])>.55
    if((this.routeTime-=dt)>0 && !moved && this.routeId===dest.id && Math.hypot(dest.x-this.tx,dest.z-this.tz)<.4)return false
    this.routeTime=.32;this.routeId=dest.id;this.tx=dest.x;this.tz=dest.z
    // 櫃子靠在牆上時，不能選到背面近半公尺、卻隔著牆的格子。
    const end=dest.icon==='straight' && g.solid?beside(g,dest.x,dest.z):[dest.x,dest.z]
    this.path=find(g,p.x,p.z,end[0],end[1])
    return true
  }
  // 同一條格線供腳印、點按和搖桿避障。只略過無障礙的短直線。
  steer(p:{x:number;z:number;yaw:number;pitch:number},g:Grid,dest:Destination,dt:number,stop:boolean,aim=false):Point{
    const i=this.host.input,speed=Math.min(1,Math.hypot(i.mx,i.my)),path=this.path
    let x=dest.x,z=dest.z
    if(!stop && path.length>2){
      let j=Math.min(path.length-1,Math.ceil(1.6/g.cs))
      for(;j>1;j--){
        const [a,b]=path[j]
        let clear=true
        for(let n=1;n<10;n++){
          const k=Math.floor((p.z+(b-p.z)*n/10-g.z0)/g.cs)*g.nx+Math.floor((p.x+(a-p.x)*n/10-g.x0)/g.cs)
          if(!g.cost(k)||g.cost(k)>8){clear=false;break}
        }
        if(clear)break
      }
      ;[x,z]=path[j]
    }
    const dx=x-p.x,dz=z-p.z,angle=Math.atan2(-dx,-dz)-p.yaw
    const turn=Math.atan2(Math.sin(angle),Math.cos(angle))
    if(Math.hypot(dx,dz)>.08 && (aim || this.auto || this.walking || !speed))
      p.yaw+=limit(turn*dt*7,-dt*3.8,dt*3.8)
    p.pitch+=((aim?Math.atan2(dest.y-1.45,Math.max(.6,this.distance)):-.14)-p.pitch)*Math.min(1,dt*6)
    const sn=Math.sin(p.yaw),cs=Math.cos(p.yaw),d=Math.hypot(dx,dz)||1
    const u=(dx*cs-dz*sn)/d,v=(dx*sn+dz*cs)/d
    if(stop){if(this.helping && !this.waiting && this.assisted){this.waiting=true;this.helping=false}this.walking=false;return !this.helping && i.my>.6?[i.mx,i.my]:[0,0]}
    const dot=u*i.mx+v*i.my
    // 手指推向可見標記時，先走到轉角，避免在牆的另一面頂住。
    const px=(this.pin?.x??0)-view.w/2,py=(this.pin?.y??0)-view.h/2
    const toward=this.pin && (px*i.mx+py*i.my)>.78*Math.hypot(px,py)*speed
    if(this.helping||this.walking||this.auto&&speed && (toward || dot>speed*.22 || i.my<-.65 && Math.abs(turn)>1.3)){
      const k=this.helping && this.returnTime>1?.62:this.walking||this.helping?1:speed
      return [u*k,v*k]
    }
    return [i.mx,i.my]
  }
  private camera(cam:PerspectiveCamera,dest:Destination){
    const k=this.age<3?Math.min(1,(3-this.age)/2):.32*Math.sin(Math.PI*this.glance)
    if(k<=0 && !cam.view?.enabled)return
    if(cam.view?.enabled)cam.clearViewOffset()
    cam.zoom=1
    cam.updateProjectionMatrix()
    if(k<=0)return
    cam.updateMatrixWorld()
    const p=this.v.set(dest.x,dest.y,dest.z).project(cam)
    if(p.z>1 || p.z<0 || !Number.isFinite(p.x+p.y))return
    const {w,h}=view
    const a=k*k*(3-2*k),zoom=1+.48*a
    cam.setViewOffset(w,h,w*(1-1/zoom+limit(p.x,-1,1)*a)/2,h*(1-1/zoom-limit(p.y,-1,1)*a)/2,w/zoom,h/zoom)
  }
  world(cam:PerspectiveCamera,dest:Destination,button:string,steps:string[],stage:number,from?:Point){
    const same=this.goal?.id===dest.id
    this.goal=dest
    // 拉近鏡頭時仍用同一台相機投影觸控區，碰到畫面即可繼續操作。
    if(!this.standby)this.camera(cam,dest)
    cam.updateMatrixWorld()
    const v=this.v.set(dest.x,dest.y,dest.z).applyMatrix4(cam.matrixWorldInverse)
    const depth=-v.z
    const back=v.z>=-.05
    if(back)v.z=-Math.max(.1,v.z)
    v.applyMatrix4(cam.projectionMatrix)
    const {w,h}=view
    let x=v.x*w/2,y=-v.y*h/2
    if(back && Math.abs(x)<10)x=1
    const off=back||Math.abs(x)>w/2-32||Math.abs(y)>h/2-32
    if(off){
      if(back)y=h*.45
      const k=Math.max(Math.abs(x)/(w/2-48),Math.abs(y)/(h/2-56),.001)
      x/=k;y/=k
    }
    this.raw=[x+w/2,y+h/2]
    const stick=from?null:this.host.input.homeAt(),btn=button?actionAt(this.left):null
    const [cx,cy]=this.raw
    // 估計投影邊界，俯視時另留推土機或吊籃的位置。
    const door=dest.icon==='door'||dest.icon==='axe',fire=dest.icon==='straight'
    const ppm=h*cam.projectionMatrix.elements[5]/(2*Math.max(.5,depth))
    const half=limit(ppm*(door?.65:fire?.64:.46),34,w*.24)
    const head=limit(ppm*(door?1.05:fire?1.35:dest.icon==='paw'?.18:.78),34,h*.6)
    this.targetBox=[cx-half,cy-head,cx+half,cy+Math.max(34,ppm*dest.y)]
    this.playerBox=from?[from[0]-49,from[1]-45,from[0]+49,from[1]+36]:
      [w*.32,h*.61,w*.69,h]
    const old=same && this.pin?.off===off?this.pin:undefined
    const pos=locate(cx,off?cy+11:cy-head-5,this.playerBox,stick,btn,off,old?.k===0)
    // 邊緣箭頭固定在控制區以上，避免跨過搖桿或人物邊界時突然跳到底角。
    if(off){
      pos.y=Math.min(pos.y,118)
      if(old)pos.x=limit(pos.x,old.x-w*.16,old.x+w*.16)
    }
    // 同一目標只平滑調整高度。手指、點擊區和畫面共用最後的位置。
    let py=pos.y
    if(old && !off && !this.hidden){
      if(Math.abs(py-this.lastY)>6 && this.age-this.raisedAt>.22){
        this.raisedAt=this.age;this.raisedFrom=old.y
      }
      const f=limit((this.age-this.raisedAt)/.22,0,1)
      py=this.raisedFrom+(py-this.raisedFrom)*f*f*(3-2*f)
      py=Math.max(Math.max(20,view.top)+55+(pos.k?31*pos.k:11),py)
      if(Math.abs(py-old.y)<2 && old.k===pos.k)py=old.y
      // 鏡頭急轉時，過渡中的箭頭也不能追到光圈裡。
      py=Math.min(py,pos.k?pos.y:Math.max(pos.y,cy-45))
    }else this.raisedAt=-1
    if(!pos.k && this.playerBox[1]<97 && Math.abs(cx-(this.playerBox[0]+this.playerBox[2])/2)<64)
      py=Math.max(20,view.top)+66
    this.lastY=pos.y
    const px=old && Math.abs(old.x-pos.x)<.8?old.x:pos.x
    this.pin={goalId:dest.id,wx:dest.x,wy:dest.y,wz:dest.z,icon:dest.icon,life:-1,off,x:px,y:py,a:off?Math.atan2(x,-y):Math.PI,main:true,k:pos.k}
    this.visibility(this.ended || dest.icon==='home')
    if(this.trail){
      this.trail.flow(this.age,this.helping,this.idle>=3)
    }else{
      // 吊籃、車道及山坡的平面指引。步行時只畫場景內有深度測試的光點。
      const [a,b]=from??[w/2,h-12],dx=cx-a,dy=cy-b
      this.set('path','translate('+a+'px,'+b+'px) rotate('+Math.atan2(dy,dx)+'rad) scaleX('+Math.hypot(dx,dy)/200+')',
        v=>{if(this.ui.beam)this.ui.beam.style.transform=v})
    }
    this.action=button
    // 保留目前要找的物件、另兩格不重複。
    const active=dest.icon
    const duplicate=steps.indexOf(active)
    if(duplicate>=0)stage=duplicate
    steps[stage]=active
    this.steps(steps,stage);this.paint()
  }
  tally(n:number,total:number){
    this.set('tally',n+'/'+total,v=>{if(this.ui.steps)this.ui.steps.dataset.tally=v})
  }
  steps(icons:string[],stage:number){
    this.step=stage
    this.set('steps',icons.join()+stage,()=>{if(this.ui.steps)this.ui.steps.innerHTML=icons.map((k,j)=>'<i class="'+(j<stage?'checked':j===stage?'now':'')+'">'+I[k]+'</i>').join('')})
  }
  show(d?:Demo){
    const c=this.host.coach,q=this.pin
    if(!c)return
    if(q && this.hidden && !this.action){c.display(null);return}
    if(!d && q)d=this.action?{kind:'tap',id:'use_'+this.action,at:actionAt(this.left)}:{kind:'tap',id:'walk',at:[q.x,q.y]}
    c.display(d && (this.idle>=(this.action && !this.host.save.seen['c_sp'] && this.action==='straight'?.35:3) || c.tour || this.slow) ? d:null)
  }
  private paint(){
    const u=this.ui,q=this.pin,r=this.root
    if(!q||!r)return
    const b=u.primary,move=(k:string,p:Point)=>this.set(k,p.map(Math.round).join('px,' )+'px',v=>u[k].style.transform='translate('+v+')')
    const k=q.k??1
    this.set('mark',[Math.round(q.x),Math.round(q.y),k].join(),()=>{
      u.beacon24.style.transform='translate('+Math.round(q.x)+'px,'+Math.round(q.y)+'px) scale('+(k||1)+')'
    })
    this.set('arrow',k?'0':'1',v=>u.beacon24.dataset.arrow=v)
    const side=q.y>=view.h-view.bottom-100?'top':q.x<view.left+116?'right':'left'
    this.set('side',side,v=>u.beacon24.dataset.side=v)
    move('halo',this.raw);move('primary',actionAt(this.left))
    this.set('state',[q.off,this.idle>=3,this.slow,this.helping,!!this.action].join(),()=>{
      r.className='rescue'+(q.off?' edge':'')+(this.idle>=3?' hint':'')+(this.slow?' slow':'')+(this.helping?' helping':'')+(this.action?' ready':'')
    })
    this.set('dir',String(q.off?Math.round(q.a*40)/40:Math.PI),v=>u['beacon24 i'].style.transform='rotate('+v+'rad)')
    this.set('icon',q.icon,k=>{
      u['beacon24 b'].innerHTML=I[k]??I.person
      r.dataset.goal=/^(carry|child|person|support|paw)$/.test(k)?'person':/^(out|truck|ambu|boat)$/.test(k)?'exit':''
    })
    this.set('distance',String(Math.ceil(this.distance)),v=>u['beacon24 small'].textContent=v+' m')
    this.set('action',this.action || this.standby && '-'+this.standby,()=>{
      const k=this.action||this.standby
      if(this.standby)(b as HTMLButtonElement).disabled=!this.action
      b.hidden=!k;b.innerHTML=I[k]??'';b.dataset.icon=k
      b.setAttribute('aria-label',labels[k]??'操作')
      if(k)b.firstElementChild?.animate?.([{scale:'.76'},{scale:'1.09'},{scale:'1'}],{duration:260})
    })
  }
}
const labels:Record<string,string>={cart:'推氣墊車',inflate:'充氣',ship:'登船',fog:'水霧開路',boat:'上救生艇',line:'畫防火線',horn:'鳴笛',straight:'噴水',door:'開門',carry:'抱起',child:'抱起',support:'救人',paw:'抱起',axe:'破門',hose:'接管',winch:'拉車',hook:'掛鉤',cutter:'剪開',foam:'泡沫',lid:'蓋鍋蓋',pumpT:'搬幫浦',valve:'放水',truck:'收隊',fan:'開風機',crib:'墊穩'}

