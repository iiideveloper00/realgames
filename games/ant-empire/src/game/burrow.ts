import { stepIcons } from '../ui/hud'
import { BurrowScene, type Grain } from './burrowScene'
import { active } from '../core/timers'
import { I } from '../ui/icons'
import { Flood, W, H, xy, type FloodSave, type Point } from './flood'
import type { Game } from './game'

type Ctx = CanvasRenderingContext2D
const tau = Math.PI*2
function oval(c:Ctx,x:number,y:number,r:number,h:number,color:string | CanvasGradient,a=0) {
  c.fillStyle=color; c.beginPath(); c.ellipse(x,y,r,h,a,0,tau); c.fill()
}
function line(c:Ctx,x:number,y:number,u:number,v:number,w:number,color:string) {
  c.strokeStyle=color; c.lineWidth=w; c.beginPath(); c.moveTo(x,y); c.lineTo(u,v); c.stroke()
}
function along(path:number[] | Point[],f:number):Point {
  const k=Math.max(0,Math.min(1,f))*(path.length-1), i=Math.floor(k)
  const p=path[i], q=path[i+1]??p
  const [x,y]=typeof p==='number'?xy(p):p, [a,b]=typeof q==='number'?xy(q):q
  return [x+(a-x)*(k-i),y+(b-y)*(k-i)]
}

// 觸控與提示共用格心投影，立體場景交給原有的 WebGL 引擎。
export class Burrow {
  readonly sim: Flood
  readonly root = document.createElement('div')
  readonly canvas = document.createElement('canvas')
  private scene:BurrowScene
  private map=document.createElement('canvas')
  private c = this.canvas.getContext('2d')!
  private hand = document.createElement('i')
  private pause = document.createElement('button')
  private strip=document.createElement('div')
  private phase=-1
  private version = -1; private time = 0; private shake = 0
  private pointer = -1; private last:Point = [0,0]; private cursor?:Point
  private first = -2; private dug = 0; private shown = false
  private focus=3; private freeze=0; private width = 0; private height = 0; private demoTime = 0
  private left = 0; private top = 0; private sx = 1; private sy = 1; private ratio = 1
  private particles:Grain[] = []
  constructor(private g:Game,hard:boolean,save?:FloodSave) {
    this.sim = new Flood(hard,!!g.daily,(g.daily?.day.seed ?? (hard?2:0))%5,g.floodRank,save)
    const root=this.root
    root.className='burrow'; this.canvas.className='soil'
    this.hand.innerHTML=I.hand; this.hand.hidden=true
    this.pause.className='pause'; this.pause.innerHTML=I.pause; this.pause.setAttribute('aria-label','暫停')
    this.pause.onclick=()=>g.pause()
    this.strip.className='steps'
    root.append(this.strip)
    root.append(this.canvas,this.hand,this.pause)
    root.addEventListener('pointerdown',e=>e.stopPropagation())
    this.canvas.addEventListener('pointerdown',e=>{
      if(e.clientX<28 && Math.abs(e.clientY-innerHeight/2)<29)return
      if (g.mode !== 'play' || this.pointer >= 0 || this.sim.flood) return
      g.coach.engage();this.pointer=e.pointerId; this.first=this.sim.target; this.dug=0
      this.last=this.point(e); try { this.canvas.setPointerCapture?.(e.pointerId) } catch { /* 合成觸控沒有原生指標 */ }
    })
    this.canvas.addEventListener('pointermove',e=>this.drag(e))
    this.canvas.addEventListener('pointerup',e=>{
      if (this.pointer!==e.pointerId) return
      this.drag(e)
      const path=this.sim.guide
      if(!this.dug&&path.length&&this.first===this.sim.target){
        const near=path.some((p,i)=>{
          const [x,y]=this.screen(p),[u,v]=this.screen(path[i+1]??p)
          const dx=u-x,dy=v-y
          const f=Math.max(0,Math.min(1,((e.clientX-x)*dx+(e.clientY-y)*dy)/(dx*dx+dy*dy||1)))
          return Math.hypot(e.clientX-x-f*dx,e.clientY-y-f*dy)<45
        })
        if(near)for(let i=1;i<path.length;i++)this.dug+=this.sim.cut(path[i-1],path[i])
      }
      this.finishStroke()
      this.cancel()
    })
    for (const type of ['pointercancel','lostpointercapture'] as const)
      this.canvas.addEventListener(type,e=>{ if (e.pointerId===this.pointer) this.cancel() })
    this.scene=new BurrowScene(g.engine,this.sim)
  }
  async prepare() {
    await this.scene.prepare()
    await active()
    const g=this.g
    g.hud.root.appendChild(this.root)
    this.resize(); window.addEventListener('resize',this.resize)
    const f=this.sim.flood
    g.audio.playMusic(f>3.5?'nest':'storm'); g.audio.level('rain',Math.max(0,.55-f*.13))
    if (!f) g.audio.play('thunder',.65)
  }
  private resize=()=>{
    const {left,right,top,bottom}=this.g.input
    this.width=innerWidth; this.height=innerHeight
    this.left=left; this.top=top+56
    this.sx=(this.width-left-right)/(W-1); this.sy=(this.height-this.top-bottom)/(H-1)
    this.ratio=Math.min(2,devicePixelRatio||1)
    this.canvas.width=Math.round(this.width*this.ratio); this.canvas.height=Math.round(this.height*this.ratio)
    this.version=-1; this.cancel(); this.draw()
  }
  screen([x,y]:Point):Point { return [this.left+x*this.sx,this.top+y*this.sy] }
  private point(e:PointerEvent):Point {
    return [Math.max(0,Math.min(80,(e.clientX-this.left)/this.sx)),Math.max(0,Math.min(36,(e.clientY-this.top)/this.sy))]
  }
  cancel() {
    // 最後一個移動事件可能還沒等到下一幀。只認已連通的路，中斷不算失誤。
    if(this.dug && this.sim.dirty) this.finishStroke(true)
    this.pointer=-1; this.dug=0
  }
  replay() { this.demoTime=this.time; this.sim.demo=6 }
  private finishStroke(interrupted=false) {
    const g=this.g, learned=this.sim.stroke([],false,this.first,this.dug,interrupted)
    this.first=-2
    if (!learned) return
    this.freeze=.06; this.focus=1;this.demoTime=this.time
    if (!g.save.tips.includes(learned)) { g.save.tips.push(learned); this.freeze=.16; g.hud.stars(this.root); g.audio.play('star') }
    g.buzz(18); this.shake=.24; g.persist()
  }
  dispose() {
    window.removeEventListener?.('resize',this.resize)
    this.g.audio.level('rain',0); this.root.remove()
    this.scene.dispose(); this.canvas.width=this.canvas.height=this.map.width=this.map.height=0
  }
  private drag(e:PointerEvent) {
    if (e.pointerId!==this.pointer || this.g.mode!=='play' || this.sim.flood) return
    const p=this.point(e)
    if (Math.hypot(p[0]-this.last[0],p[1]-this.last[1])<.5) return
    const n=this.sim.cut(this.last,p)
    this.last=p; this.cursor=p; this.dug+=n
    if (n) { this.dust(p,false); this.g.audio.play('dig',.5); this.shake=.08 }
  }
  private dust([x,y]:Point,blue:boolean) {
    for (let i=0;i<7 && this.particles.length<90;i++) this.particles.push({x,y,dx:Math.random()*15-7.5,dy:-Math.random()*12,life:.25+Math.random()*.4,blue})
  }
  private sound=(id:'thump'|'splash'|'hatch'|'thunder')=>{
    this.g.audio.play(id); this.shake=id==='thunder'?.55:.24; this.g.buzz(id==='thunder'?38:14)
    const s=this.sim
    if (id==='splash') for (const a of s.springs) if (a.connected) this.dust(a.to,true)
    if (id==='hatch') this.dust(s.home,false)
  }
  tick(dt:number) {
    if(this.freeze>0){this.freeze-=dt;dt*=.1}
    if(this.pointer<0)this.focus=Math.max(0,this.focus-dt)
    this.time+=dt; this.shake*=Math.exp(-dt*6)
    const s=this.sim, prior=s.stage, target=s.target, end=s.tick(dt,this.sound)
    if(this.pointer<0&&this.g.coach.due(s.idle,s.action)&&s.guide.length&&!s.flood){
      this.g.coach.helpedStep()
      this.cancel();s.stroke(s.guide,true);this.sound('splash');this.g.persist()
    }
    if(target!==s.target||prior!==s.stage)this.focus=1
    if(end)this.pause.hidden=true
    if (prior!==s.stage || s.flood) { this.cancel(); this.cursor=undefined }
    // 連通就換提示。即使下一刻切到背景，已完成的拖曳也不必等放手才記。
    else if (this.dug && this.first!==-2 && this.first!==s.target) this.finishStroke()
    if (s.flood && s.flood < 5) {
      this.g.audio.level('rain',Math.max(0,.6-s.flood*.13))
      if (s.flood > 3.5 && s.flood-dt<=3.5) this.g.audio.playMusic('nest')
    }
    for (let i=this.particles.length-1;i>=0;i--) {
      const p=this.particles[i]; p.x+=dt*p.dx; p.y+=dt*p.dy; p.dy+=dt*32
      if ((p.life-=dt)<=0) this.particles.splice(i,1)
    }
    this.draw()
    return end
  }
  private board(c:Ctx) {
    const d=this.ratio
    c.setTransform(d*this.sx,0,0,d*this.sy,d*this.left,d*this.top); c.lineCap='round'; c.lineJoin='round'
  }
  draw() {
    const c=this.c,s=this.sim,t=this.time
    // 剖面、光路、指尖共用同一組投影。落指後固定，避免拖曳中地面滑動。
    const {left,right,top,bottom}=this.g.input
    const aim=s.guide.at(-1)??s.home
    const f=s.flood?0:this.focus>1?Math.min(1,(this.focus-1)/1.5):.45*Math.sin(this.focus*Math.PI)
    const w=this.width-left-right,h=this.height-top-bottom-56
    this.sx=w*(1-.16*f)/(W-1);this.sy=h*(1-.16*f)/(H-1)
    // 縮放繞著目標，格心、距離和箭頭不隨鏡頭漂移。
    this.left=left+w*.16*f*aim[0]/(W-1);this.top=top+56+h*.16*f*aim[1]/(H-1)
    this.scene.render(t,this.shake,this.particles,this.left,this.top,this.sx,this.sy,this.width,this.height)
    c.resetTransform(); c.clearRect(0,0,this.canvas.width,this.canvas.height)
    this.board(c)
    const phase=s.flood?3:s.target>=0?0:s.route.length?2:1
    if(phase!==this.phase){this.phase=phase;this.strip.innerHTML=stepIcons([I.rain,I.dig,I.nest],phase)}
    this.root.classList.toggle('helping',s.idle>=6&&!!s.guide.length&&this.g.save.assist)
    if(s.flood) {
      if(this.shown) {this.hand.hidden=true; this.shown=false}
      if(s.flood>3.2)return
    }
    // 只有雨線和互動標記留在透明 HUD。水體、蟻群與土屑都在景深內。
    c.beginPath()
    for(let i=0;i<124;i++) {
      const x=(i*21.13+110-t*9%110)%110-14,y=(i*37.4+t*35)%17-18
      c.moveTo(x,y); c.lineTo(x-.34,y+1.3)
    }
    c.strokeStyle='#c3e6ff77'; c.lineWidth=.095; c.stroke()
    if(s.flood)return
    for(const a of s.springs) {
      const [x,y]=a.from,[u,v]=a.to
      for(let j=0;j<3;j++) {
        const r=(t*1.5+j/3)%1
        line(c,u-1.1,v-.7+r,u,v+r,.18,'#85dffa'); line(c,u+1.1,v-.7+r,u,v+r,.18,'#85dffa')
      }
      if(s.march<a.opens) line(c,x-1,y-1,x+.4,y,.22,'#89ced5')
    }
    for(const [k,life] of s.cracks) {
      const [x,y]=xy(k)
      line(c,x-.9,y-1,x+.4,y-.5,.3,'#ff8147'); line(c,x+.4,y-.5,x,y+.35,.21,'#ffc167')
      oval(c,x,y+(2-life)*2%2,.26,.45,'#86edff')
    }
    if(s.guide.length)this.hint()
    else {this.hand.hidden=true;this.shown=false}
    this.status()
  }
  private hint() {
    const c=this.c,s=this.sim,t=this.time,path=s.guide
    const aim=path.at(-1)??s.home, color=s.target>=0?'#86edff':'#ffd476'
    const pulse=1+Math.sin(t*5)*.12
    c.strokeStyle=color; c.lineWidth=.26; c.beginPath(); c.arc(...aim,2.9*pulse,0,tau); c.stroke()
    const [x,y]=aim
    const offset=3.8*(this.height-this.g.input.top-this.g.input.bottom-56)/(H-1)
    const tip=Math.max((this.g.input.top+58-this.top)/this.sy+1,y-offset/this.sy)
    line(c,x-1,tip-1,x,tip,.44,color); line(c,x+1,tip-1,x,tip,.44,color)
    const show=(!this.g.save.tips.includes(s.action)||s.idle>=3||s.demo>0)
    {
      c.beginPath()
      for(const p of path)c.lineTo(...p)
      c.setLineDash([.35,1.55]); c.lineDashOffset=-t*4; c.strokeStyle=color; c.lineWidth=.46; c.stroke(); c.setLineDash([])
    }
    if(this.top+(tip-4)*this.sy>=this.g.input.top+58){
      c.save();c.font='bold 2.2px sans-serif';c.fillStyle=color;c.textAlign='center'
      c.fillText(String(Math.ceil(path.reduce((n,p,i)=>i?n+Math.hypot(p[0]-path[i-1][0],p[1]-path[i-1][1]):0,0))),x,tip-1.5)
      c.restore()
    }
    if(show){
      if (!this.shown || s.idle===0) this.demoTime=t
      const [x,y]=this.screen(along(path,((t-this.demoTime)*(s.wrong>=2?.58:1)%2.45-.28)/1.75))
      // 指尖旁的圓圈落在格心，掌心始終在路徑旁，靠近底邊時轉向內側。
      const side=x<this.width*.5?1:-1
      c.setTransform(this.ratio,0,0,this.ratio,0,0)
      c.beginPath(); c.arc(x,y,7,0,tau); c.lineWidth=2; c.strokeStyle=color; c.stroke()
      const angle=side*(y>this.height-52?-112:-55)
      this.hand.style.transform='translate('+(x-28)+'px,'+(y-10)+'px) rotate('+angle+'deg)'
    }
    if (show!==this.shown) { this.hand.hidden=!show; this.shown=show }
  }
  private status() {
    const c=this.c,s=this.sim,d=this.ratio,l=this.g.input.left,y=this.g.input.top+18
    const space=this.width-this.g.input.right-l-126
    const mw=Math.max(82,Math.min(166,space*.49,this.width/2-this.g.input.right-166)), mh=54
    const width=Math.min(132,this.width/2-l-125), mx=this.width-this.g.input.right-mw-65, my=this.g.input.top+1
    c.setTransform(d,0,0,d,0,0)
    const hot=s.pressure>.72, color=hot?'#ff8056':'#64d9ff'
    line(c,l+12,y,l+width+24,y,24,'#0d1726e6')
    line(c,l+30,y,l+width+24,y,13,'#374451')
    line(c,l+30,y,l+30+(width-6)*s.pressure,y,13,color)
    c.fillStyle=color; c.beginPath(); c.moveTo(l+13,y-9)
    c.bezierCurveTo(l-7,y+15,l+33,y+15,l+13,y-9); c.fill()
    for(let i=0;i<s.stages;i++) {
      const x=l+10+i*18
      oval(c,x,y+23,6.8,6.8,'#151b20d9')
      oval(c,x,y+23,4.6,4.6,i<s.stage?'#ffd676':s.stage===i?'#fff6da':'#596065')
    }
    const dx=(mw-18)/80,dy=(mh-12)/36
    if(this.version!==s.version) {
      this.version=s.version
      this.map.width=Math.ceil(mw*d); this.map.height=mh*d
      const m=this.map.getContext('2d')!
      m.setTransform(d,0,0,d,0,0); m.lineCap='round'
      m.fillStyle='#120f0cee'; m.beginPath(); m.roundRect(0,0,mw,mh,13); m.fill()
      m.strokeStyle='#ffd68b99'; m.lineWidth=1.3; m.stroke()
      m.translate(9,6)
      for(let k=0;k<s.open.length;k++) if(s.open[k]) {
        const x=k%W, y=Math.floor(k/W)
        while(s.open[k+1]) k++
        line(m,x*dx,y*dy,k%W*dx+.1,y*dy,3,'#986949')
      }
      for(const a of s.springs) {
        oval(m,a.from[0]*dx,a.from[1]*dy,3.6,3,'#79dbff')
        oval(m,a.to[0]*dx,a.to[1]*dy,3,2,'#4092be')
      }
      const x=s.home[0]*dx,h=s.home[1]*dy
      oval(m,x,h,10,6.4,'#ffd075')
      line(m,x-5,h-7,x,h-11,2.3,'#ffe4a5'); line(m,x+5,h-7,x,h-11,2.3,'#ffe4a5')
    }
    c.drawImage(this.map,mx,my,mw,mh)
    if(s.hard) {
      const tide=my+6+s.tide*dy
      c.fillStyle='#49c5f555'; c.fillRect(mx+9,tide,mw-18,my+mh-5-tide)
      line(c,mx+9,tide,mx+mw-9,tide,1.5,'#87e5ff')
    }
    const at=this.pointer>=0 && this.cursor?this.cursor:s.route.length?along(s.route,s.march):s.start
    const px=mx+9+at[0]*dx,py=my+6+at[1]*dy
    oval(c,px,py,6.4,6.4,'#271914'); oval(c,px,py,4.6,4.6,'#fffef1')
  }
}
