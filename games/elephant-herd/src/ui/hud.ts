import type { Game } from '../game/game'
import type { Input } from '../core/input'
import { framed, fullscreen, portalHome } from '../game/bridge'
import { icon, type Glyph } from './icons'
type Project=(x:number,y:number,z:number,out:{x:number;y:number})=>boolean

function btn(id:string,k:Glyph,label:string,cls=''){
  return '<button type="button" class="'+cls+'" id="'+id+'" aria-label="'+label+'">'+icon(k)+'</button>'
}
const by=(id:string)=>document.getElementById(id)!
function move(el:HTMLElement,t:string){if(el.style.transform!==t)el.style.transform=t}
function fade(el:HTMLElement,a:number){const v=''+a;if(el.style.opacity!==v)el.style.opacity=v}
function show(el:HTMLElement,b:boolean){if(el.hidden===b)el.hidden=!b}
function draw(el:HTMLElement,k:Glyph){
  if(el.dataset.glyph===k)return
  el.dataset.glyph=k;el.innerHTML=icon(k)
}
const xy=(x:number,y:number)=>'translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)'
export class Hud {
  private panel='';private pending='';private point={x:0,y:0};private lastSteps=''
  private down=new Map<number,string>()
  private ui=by('ui');private distance=-1;private lastButton=''
  private anchorX=0;private anchorY=0;private arrow=0
  blocked=false
  constructor(private g:Game,private input:Input,private project:Project,private sync:()=>void,private prepare:()=>Promise<void>){
    const portal=framed?btn('portal','home','主頁'):''
    this.ui.innerHTML='<section id="home">'+btn('play','play','玩','hero')+btn('settings','settings','設定')+portal+'</section>'+
      '<section id="game"><div id="steps"></div><div id="title"></div>'+
      '<div id="stick"><i></i></div><button id="marker" aria-label="目標"><b></b><span></span><i>'+icon('arrow')+'</i></button>'+
      btn('action','twig','動作','hero')+'<div id="hand">'+icon('hand')+'</div></section>'+
      btn('pause','pause','暫停')+
      '<section id="menu" class="shade"><div id="tools">'+btn('back',framed?'exit':'home','回開頭')+btn('restart','retry','重來')+
      btn('demo','help','示範')+btn('volume','sound','音量')+btn('swap','swap','左右互換')+btn('assist','hand','自動幫忙')+
      (framed?btn('leave','home','主頁'):'')+'</div>'+btn('resume','play','繼續','hero')+'</section>'+
      '<section id="volumePage" class="shade"><div class="vol">'+btn('sound','sound','音效')+btn('music','music','音樂')+'</div>'+btn('close','yes','確定')+'</section>'+
      '<section id="confirm" class="shade"><strong></strong>'+btn('cancel','no','取消')+btn('accept','yes','確定')+'</section>'+
      '<section id="result"><div id="leaves"></div>'+btn('next','next','下一關','hero')+'</section>'
    this.ui.addEventListener('pointerdown',e=>{
      const b=(e.target as Element).closest('button')
      if(!b||this.blocked)return
      e.preventDefault();b.setPointerCapture(e.pointerId);this.down.set(e.pointerId,b.id)
      this.input.touched=true
      if(b.id==='action')this.input.press()
    })
    this.ui.addEventListener('pointercancel',e=>this.down.delete(e.pointerId))
    this.ui.addEventListener('pointerup',e=>{
      const id=this.down.get(e.pointerId);this.down.delete(e.pointerId)
      if(!id||this.blocked||id==='action')return
      if(id==='marker'){
        const t=g.guide.target
        if(t)input.tap(t.x,t.z)
        return
      }
      this.command(id)
    })
    this.refresh()
  }
  clear(){this.down.clear();this.input.reset()}
  back(){
    if(this.blocked)return
    if(this.panel==='confirm'||this.panel==='volume')this.command('cancel')
    else if(this.g.pause)this.command('resume')
    else if(this.g.mode==='result')this.command('next')
    else if(this.g.mode!=='home')this.command('pause')
  }
  private command(id:string){
    const g=this.g,s=g.save.settings
    this.clear()
    switch(id){
      case 'play':{
        void fullscreen()
        // Keep the animated home scene alive while the worker prepares the first game.
        if(by('play').classList.contains('loading'))return
        by('play').classList.add('loading')
        void this.prepare().catch(console.warn).finally(()=>{
          by('play').classList.remove('loading')
          if(!this.blocked&&g.mode==='home'&&!g.pause){g.play();this.refresh();this.sync()}
        })
        return
      }
      case 'next':g.next();break
      case 'settings':case 'pause':g.pause=true;this.panel='menu';g.checkpoint();break
      case 'demo':g.replay=true;g.idle=0;g.pause=false;break
      case 'resume':g.pause=false;break
      case 'swap':s.leftHand=!s.leftHand;g.changed?.();break
      case 'assist':s.assist=!s.assist;g.changed?.();break
      case 'volume':this.panel='volume';break
      case 'sound':case 'music':s[id]=s[id]>=.99?0:Math.min(1,s[id]+.25);g.changed?.();break
      case 'close':case 'cancel':if(this.panel==='confirm'&&this.pending==='portal')g.pause=false;else this.panel='menu';break
      case 'back':case 'restart':case 'leave':case 'portal':
        this.pending=id;this.panel='confirm';g.pause=true
        draw(by('confirm').querySelector('strong')!,id==='restart'?'retry':id==='back'&&framed?'exit':'home');break
      case 'accept':
        if(this.pending==='back')g.home()
        else if(this.pending==='restart'){g.play(g.level,false);g.checkpoint()}
        else {g.checkpoint();portalHome();g.pause=false}
        break
    }
    this.refresh();this.sync()
  }
  private refresh(){
    const {g,input}=this,s=g.save.settings,home=g.mode==='home',playing=g.mode==='play'
    const active=!g.pause&&playing&&g.growth<=0
    if(!g.pause)this.panel=''
    show(by('game'),active);show(by('home'),home&&!g.pause)
    show(by('pause'),!g.pause&&(playing||g.mode==='scene'))
    show(by('result'),g.mode==='result'&&!g.pause)
    show(by('menu'),this.panel==='menu');show(by('confirm'),this.panel==='confirm');show(by('volumePage'),this.panel==='volume')
    for(const id of ['back','restart','demo'])show(by(id),!home&&(id!=='demo'||playing))
    for(const id of ['sound','music'] as const){
      const b=by(id);b.dataset.value=Math.round(s[id]*100)+'%';b.classList.toggle('off',!s[id])
    }
    by('assist').classList.toggle('off',!s.assist);by('swap').classList.toggle('lit',s.leftHand)
    input.swap=s.leftHand;this.ui.classList.toggle('swap',input.swap)
    input.enabled=playing&&!g.pause&&!this.blocked
    if(g.mode==='result'){
      by('leaves').innerHTML=icon('leaf').repeat(g.stars)
      draw(by('next'),g.level===6?'home':'next')
    }
    by('title').textContent=g.script.title
    this.lastMode=g.mode+g.level+g.pause+(g.growth>0)
  }
  private lastMode=''
  update(){
    const {g,input}=this
    if(this.lastMode!==g.mode+g.level+g.pause+(g.growth>0))this.refresh()
    if(g.pause||g.mode!=='play'||g.growth>0)return
    const t=g.guide.target;if(!t)return
    const w=innerWidth,h=innerHeight,swap=input.swap,a=g.guide
    const key=a.step+'/'+a.part+'/'+a.parts+'/'+a.steps.join(',')
    if(key!==this.lastSteps){
      this.lastSteps=key
      by('steps').innerHTML=a.steps.map((k,i)=>{
        let dots=''
        if(i===a.step&&a.parts>1)for(let n=0;n<a.parts;n++)dots+='<u class="'+(n<Math.round(a.part*a.parts)?'done':'')+'"></u>'
        return '<div class="'+(i===a.step?'now':i<a.step?'past':'')+'">'+icon(i<a.step?'yes':k)+'<small>'+dots+'</small></div>'
      }).join('')
    }
    fade(by('title'),Math.round(10*Math.max(0,Math.min(1,(1.5-g.elapsed)*3)))/10)
    const stick=by('stick'),sx=input.id<0?(swap?w-91:91):input.cx,sy=input.id<0?h-86:input.cy
    move(stick,xy(sx,sy));move(stick.firstElementChild as HTMLElement,xy(input.stick.x*39,input.stick.y*39))
    const button=by('action'),k=g.button?.icon??''
    if(k!==this.lastButton){
      show(button,!!k);this.lastButton=k
      if(k){draw(button,k);button.animate([{transform:'scale(.82)'},{transform:'scale(1.11)'},{transform:'scale(1)'}],{duration:250})}
    }
    if(!k)show(button,false)
    // Side play (dust bath, greeting...) stays small and quiet; only the current step glows.
    button.classList.toggle('extra',!!k&&!g.mainReady)
    const q=this.point,front=this.project(t.x,t.y+.38*g.me.S,t.z,q)
    let x=q.x,y=q.y-46
    const bearing=Math.atan2(t.x-g.p.x,t.z-g.p.z)-g.camera.yaw
    const vx=-Math.sin(bearing),vy=-Math.cos(bearing)
    if(!front||!Number.isFinite(x+y)){x=w/2+vx*w;y=h/2+vy*h}
    const edge=x<57||x>w-54||y<40||y>h-47
    this.arrow=Math.atan2(x-w/2,h/2-y)
    x=Math.max(61,Math.min(w-57,x));y=Math.max(45,Math.min(h-55,y))
    if(Math.abs(x-w/2)<111)y=Math.max(y,g.elapsed<1.5?128:107)
    if(x>w-121)y=Math.max(y,115)
    if(x<174||x>w-174)y=Math.min(y,h-180)
    if(Math.abs(x-this.anchorX)>1.25)this.anchorX=x
    if(Math.abs(y-this.anchorY)>1.25)this.anchorY=y
    const m=by('marker'),arr=m.querySelector('i')!
    move(m,xy(this.anchorX,this.anchorY));draw(m.querySelector('b')!,t.icon)
    show(arr,edge);if(edge)move(arr,'rotate('+this.arrow+'rad)')
    const distance=Math.ceil(g.distance)
    if(distance!==this.distance){m.querySelector('span')!.textContent=distance+' m';this.distance=distance}
    show(m,!g.acting)
    m.classList.toggle('jump',g.idle>=3||g.away>=3);m.classList.toggle('near',g.near)
    const hand=by('hand'),press=g.mainReady
    show(hand,g.hint)
    if(g.hint){
      const u=(g.time%1.45)/1.45,r=press?0:Math.min(1,u*2)*39
      const hx=press?(swap?85:w-85):sx+vx*r,hy=press?h-84:sy+vy*r
      move(hand,xy(hx,hy)+' scale('+(press?.92+.11*Math.cos(u*6.28):1)+')')
      fade(hand,Math.min(1,(1-u)*4));hand.classList.toggle('helping',g.helping)
    }
  }
}
