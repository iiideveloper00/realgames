import type * as THREE from 'three'
import { Mission } from './missions'
import type { Game } from './game'
import { Creature, clamp, damp, wrap } from './creature'
import { TYPE, rng, type Trip } from './daily'
import { S } from '../core/save'
import { COATS } from '../animal/fur'
import { bisonShape, releaseBison } from '../animal/species'
import { Pass, basin } from '../render/pass'
import { Print } from '../render/trail'
import { VIEW } from '../render/shared'
import { HAND, ICON } from '../ui/hud'
import { invalidateMini } from '../ui/map'

// 從鏡頭左側到右側，角度以牛群正後方為零。空位是真正的缺口。
const ARC = [-1.38,-.47,.47,1.38]
const GAP = [[2,3],[0,3],[0,1]]
const R = 8, LEG = 24
export class Roundup extends Mission {
  private world?: Pass
  private storm: boolean
  private at = 0
  private x = 0
  private gates: number[] = []
  private index = 0
  private posts = [0,3]
  private angles = [ARC[0],ARC[3]]
  private wait = 0
  private errors = 0
  private late = false
  private helped = false
  private manual = false
  private blew = false
  private pulse = 0
  private herd: { c:Creature; x:number; z:number; phase:number }[] = []
  private cast: Creature[] = []
  private originalFoot: Creature['rig']['onFoot'] = null
  private board!: HTMLElement
  private buttons: HTMLElement[] = []
  private arrow!: HTMLElement
  private hand!: HTMLElement
  private drag?: {id:number; from:number}
  private lastUI = -1
  private layout = {w:0,h:0,sl:0,sr:0,sb:0}
  private coords = ARC.map(()=>({x:0,y:0}))
  private lastMap = -1
  private lastSave = 0
  private goal = {x:0,z:0}
  private view = {x:0,y:0,on:false,behind:false}
  private hoof = 0
  constructor(g:Game,T:Trip) {
    super(g);this.T=T;this.storm=T.type==='pass';this.title=TYPE[T.type].name
    const side=T.seed%2 ? 1 : -1
    // 直道銜接兩段反向彎。每日由種子決定先往哪邊走。
    const path=this.storm ? [-6,-6,0,0,6,6,0,6,0,0,-6,-6,0,-6,0,0,6,0] : [-6,-6,0,0,6,6,0,0]
    this.gates=path.map(x=>x*side)
  }
  boardTap?: (x:number,y:number)=>void
  get fraction(){return this.at/this.endAt}
  get station(){return this.step==='roundup'?this.coords[this.missing]:undefined}
  private gapGoal={x:0,z:0}
  lead(){
    const i=this.missing
    if(this.step==='over')return this.herd[0].c.pos
    if(i<0)return this.goal
    this.gapGoal.x=this.x+Math.sin(ARC[i])*R
    this.gapGoal.z=-this.at+Math.cos(ARC[i])*R
    return this.gapGoal
  }
  get feat(){return this.index}
  private get endAt(){return LEG*this.gates.length}
  private get dir(){return Math.sign(this.gates[this.index]-(this.gates[this.index-1]||0))}
  private get wanted(){return GAP[1+this.dir]}
  get missing(){return this.wanted.find(i=>!this.posts.includes(i)) ?? -1}
  private get mover(){
    const reserve=this.posts.indexOf(-1)
    return reserve>=0 ? reserve : this.posts.findIndex(p=>!this.wanted.includes(p))
  }
  start(cp:number){
    const g=this.g, T=this.T!, run=S.run!, prev=run.herd, random=rng(T.seed)
    this.dress(T);this.go('roundup')
    this.index=Math.min(cp,this.gates.length-1)
    this.at=prev?.at ?? this.index*LEG;this.x=prev?.x ?? (this.gates[this.index-1]||0)
    if(prev){
      this.posts=prev.posts.slice();this.angles=prev.angles.slice()
      this.wait=prev.wait;this.helped=prev.helped;this.manual=prev.manual
      this.blew=prev.gust;this.errors=prev.errors;this.late=prev.late
    }
    g.stage.look2=null;g.env.ground=basin(this.endAt,this.storm)
    if(!g.noRender)this.world=new Pass(g.stage,this.endAt,this.storm,T.seed,g.env.ground)
    g.snowAmt=this.storm?.88:.19;g.wind.set(this.storm?3.8:1.1,0,.7)
    g.sound.mood(this.storm?'chase':'calm')
    run.party=g.crew(2).slice(0,2)
    g.team(run.party,this.x,8-this.at,Math.PI)
    // 領牛在前，小牛留在成牛之間。每條足跡錯開，外側兩列比中心短。
    const shape=bisonShape()
    const spots=this.storm ? [
      [-1,-7.7],[1.2,-6.1],[-3.3,-5.1],[-.9,-4],[3.4,-4.4],
      [-4.8,-1.9],[-2.5,-1.35],[.2,-.9],[2.25,-2],[4.5,-.65],
      [-3.7,1.94],[-1.45,2.48],[1.15,2.15],[3.47,2.82],[-.42,5.52],[1.96,5.85]
    ] : [[-.6,-3.7],[1.8,-2.1],[-2.25,-.6],[.14,.23],[1.56,2.85]]
    for(let i=0;i<spots.length;i++){
      const calf=i===3 || i===10, coat={...COATS.musk,base:calf?'#885536':i%3?'#483224':'#593f2e',light:calf?'#cf9e6d':'#997555'}
      const c=new Creature(g.env,'musk',coat,calf?.77:1.02+.15*random(),shape)
      g.extra.push(c)
      const [x,z]=spots[i]
      this.herd.push({c,x:x+(random()-.5)*.32,z:z+(random()-.5)*.47,phase:random()*6.28})
      c.rig.phase=random();c.rig.headLow=.26
    }
    this.cast=[g.player,...g.mates,...g.extra]
    this.originalFoot=g.player.rig.onFoot
    for(const c of this.cast){
      c.a.fur.u.uSnow.value=this.storm?.14:.06
      c.a.fur.u.uPass.value=this.storm?1:0
      c.rig.onFoot=(i,p,yaw,v)=>{
        if(v<.35)return
        const bull=c.kind==='musk'
        g.stage.trail.stamp(p.x,p.z,yaw,bull?.19:.125,bull?Print.Hoof:Print.Paw,.47)
        if(i===0||i===3)g.sound.step(c,p,v,'snow')
        if(i%2===0)g.stage.puffs.emit(p.x,p.y+.03,p.z,-.7,.48+v*.16,v*.33,.55,.045,.24+v*.06,.52,3.2)
      }
    }
    this.position(0,0);g.goal=this.goal
    const h=g.hud
    h.root.classList.add('roundup');h.unlock(['pause']);h.coax('');h.vitals(1,1,1,0,0);h.foe(false)
    this.mount();this.refresh()
    if(!cp && !prev)g.sound.play(this.storm?'snort':'icecrack',.75)
  }
  end(){
    const g=this.g
    this.cancel();this.board.remove();g.hud.root.classList.remove('roundup')
    g.hud.auto(false);g.hud.cine(false);g.hud.hand('')
    g.player.rig.onFoot=this.originalFoot;g.player.rig.speed=g.player.rig.yawRate=0
    g.player.a.fur.u.uSnow.value=g.player.a.fur.u.uPass.value=0
    this.world?.dispose();releaseBison();invalidateMini()
  }
  progress(){
    const run=S.run
    if(!run||run.T!==this.T||run.cp===99)return
    run.cp=this.index;run.stat={...this.stat}
    run.herd={at:this.at,x:this.x,posts:this.posts.slice(),angles:this.angles.slice(),
      wait:this.wait,helped:this.helped,manual:this.manual,gust:this.blew,errors:this.errors,late:this.late}
  }
  private mount(){
    const h=this.g.hud,b=this.board=document.createElement('div')
    b.className='stations'
    b.innerHTML=ARC.map((_,i)=>`<button data-post="${i}" aria-label="${['左翼','左後','右後','右翼'][i]}">${ICON.follow}</button>`).join('')+
      `<i class="trailhead">${ICON.drive}</i><i class="postHand">${HAND}</i>`
    h.root.querySelector('.hud')!.append(b)
    this.arrow=b.querySelector('.trailhead')!;this.hand=b.querySelector('.postHand')!
    this.buttons=[...b.querySelectorAll<HTMLElement>('[data-post]')]
    const pick=(e:PointerEvent,from:number)=>{
      if(this.drag||!this.live())return
      const el=this.buttons[from]
      e.preventDefault();el.setPointerCapture(e.pointerId)
      this.g.guide?.touch();this.drag={id:e.pointerId,from};el.classList.add('picked')
    }
    // 也能直接從立體隊友身上起拖，不必先瞄準爪印。
    b.addEventListener('pointerdown',e=>{
      if(e.target!==b||this.drag||!this.live())return
      let from=-1, best=34*34
      for(let i=0;i<2;i++){
        if(this.posts[i]<0)continue
        const p=this.g.mates[i].pos, q=this.g.proj(p.x,p.y+.5,p.z,this.view)
        const d=(q.x-e.clientX)**2+(q.y-e.clientY)**2
        if(q.on&&d<best){best=d;from=this.posts[i]}
      }
      if(from>=0)pick(e,from)
      else this.boardTap?.(e.clientX,e.clientY)
    })
    this.buttons.forEach((el,from)=>{
      el.addEventListener('pointerdown',e=>pick(e,from))
      el.addEventListener('pointermove',e=>{
        if(this.drag?.id!==e.pointerId)return
        const p=this.coords[from]
        el.style.setProperty('--dx',(e.clientX-p.x)+'px')
        el.style.setProperty('--dy',(e.clientY-p.y)+'px')
      })
      el.addEventListener('pointerup',e=>{
        if(this.drag?.id!==e.pointerId)return
        let to=this.coords.findIndex(p=>Math.abs(p.x-e.clientX)<=30&&Math.abs(p.y-e.clientY)<=30)
        const p=this.station
        if(p && this.g.guide?.easy && Math.hypot(p.x-e.clientX,p.y-e.clientY)<49)to=this.missing
        this.cancel()
        if(to>=0)this.assign(to,from===to ? -1 : this.posts.indexOf(from))
      })
      for(const ev of ['lostpointercapture','pointercancel'])el.addEventListener(ev,e=>{
        if(this.drag?.id===(e as PointerEvent).pointerId)this.cancel()
      })
    })
  }
  private live(){return this.g.state==='play'&&!this.g.hidden&&this.g.input.enabled&&this.step==='roundup'}
  cancel(){
    if(!this.drag)return
    const el=this.buttons[this.drag.from]
    el.classList.remove('picked');el.style.removeProperty('--dx');el.style.removeProperty('--dy')
    this.drag=undefined
  }
  // 點空位會調離擋住出口的狼，拖曳則以玩家挑的那隻為準。
  assign(to:number, wolf=-1){
    if(!this.live()||!Number.isInteger(to)||to<0||to>=4)return
    if(this.posts.includes(to)){this.mistake();return}
    const i=wolf<0 ? this.mover : wolf
    const who=i<0 ? (to<2?0:1) : i
    if(who>1)return
    const better=this.wanted.includes(to)&&!this.wanted.includes(this.posts[who])
    this.posts[who]=to
    if(better)this.wait=0
    this.manual=better && this.missing<0
    if(!better)this.mistake()
    this.signal(who,better)
    this.refresh()
  }
  private mistake(){
    this.errors++;if(this.errors===2 && this.g.guide)this.g.guide.slow=1.4;this.stat.miss++;this.refresh()
    this.g.sound.play('ice1',.36,.78);this.g.buzz(12)
  }
  private signal(i:number,good:boolean){
    const g=this.g, c=g.mates[i]
    this.pulse=1;g.buzz(good?24:10);g.sound.at('bark',c.pos,.74,good?1.15:.85)
    g.stage.puffs.burst(c.pos,7,1.7,.46);g.shake=.21
  }
  private arrange(dt:number){
    const g=this.g, target=this.missing
    if(target>=0){
      const old=this.wait;this.wait+=dt
      if((old<3&&this.wait>=3)||(old<6&&this.wait>=6)){
        this.hand.getAnimations({subtree:true}).forEach(a=>a.currentTime=0);g.sound.play('chime',.32)
      }
      if(!this.late && this.wait>(this.storm?4.5:7)){
        this.late=true;this.stat.miss++;g.sound.play(this.storm?'snort':'icecrack',.54)
      }
      if(!this.drag && (g.guide ? g.guide.canHelp('post',this.wait) : this.wait>=75)){
        this.cancel()
        const i=this.mover
        this.posts[i]=target;this.helped=true;this.manual=false;this.wait=0
        this.stat.miss+=3;this.signal(i,false)
      }
    }
    let ready=true
    for(let i=0;i<2;i++){
      const a=this.angles[i],post=this.posts[i], aim=post<0?Math.sign(a)*1.85:ARC[post]
      const delta=aim-a, change=clamp(delta,-dt*1.32,dt*1.32)
      this.angles[i]+=change
      if(Math.abs(delta)>.015||post<0)ready=false
    }
    if(!ready || this.missing>=0)return false
    if(this.manual){
      this.manual=false;g.coach.did('post',true);g.sound.play('chime',.54,1.24);g.buzz([12,30,16])
      this.wait=0;g.save()
    }
    return true
  }
  protected tick(dt:number){
    const g=this.g
    this.pulse=Math.max(0,this.pulse-dt*1.6)
    if(this.step==='over')return this.runout(dt)
    const next=(this.index+1)*LEG, left=next-this.at
    const gust=this.storm && this.index%3===1 && !this.blew && left<LEG*.57
    if(gust){
      this.blew=true;this.cancel();this.posts[this.index%2]=-1;this.manual=false
      this.wait=0;g.shake=.42;g.sound.play('whoosh',.85,.8);g.buzz([28,45,28])
    }
    g.gust=this.storm?damp(g.gust,this.posts.includes(-1)?.76:.12+.1*Math.sin(this.t),3,dt):0
    const ready=this.arrange(dt)
    // 狼尚未跑到位時，壓力仍來自當下的位置。側風會把沒守住的牛帶離路線。
    const push=-(Math.sin(this.angles[0])+Math.sin(this.angles[1]))/1.434
    const aligned=ready&&Math.abs(push-this.dir)<.08
    const speed=aligned ? (this.storm?3.4:3.05) : 0
    this.at=Math.min(next,this.at+speed*dt)
    const dest=this.gates[this.index], lane=dest-this.dir*(next-this.at)*.25
    const wind=this.posts.includes(-1)?(this.index%2?1:-1)*.83:0
    const dx=aligned?push*speed*.25+clamp((lane-this.x)*1.9,-2,2):push*1.9+wind
    this.x=clamp(this.x+dt*dx,Math.max(-8,lane-3.5),Math.min(8,lane+3.5))
    this.position(dt,speed)
    if(this.at>=next && aligned && Math.abs(this.x-dest)<.6){
      if(!this.helped&&!this.late&&!this.errors){this.stat.nice++;g.sound.play('chime',.36,1.45)}
      if(++this.index>=this.gates.length)return this.finale()
      this.cancel();this.blew=this.helped=this.late=this.manual=false;this.wait=this.errors=0
      g.track(this.index)
    }
    if(this.t-this.lastSave>5){this.lastSave=this.t;g.save()}
    this.refresh()
  }
  private move(c:Creature,x:number,z:number,dt:number){
    if(!dt){c.place(x,z,Math.PI);return}
    const dx=x-c.pos.x,dz=z-c.pos.z,r=c.rig
    r.speed=damp(r.speed,Math.min(12,Math.hypot(dx,dz)/dt),12,dt)
    const yaw=Math.abs(dx)+Math.abs(dz)>dt*.42?Math.atan2(dx,dz):Math.PI
    const turn=wrap(yaw-r.yaw)
    r.yawRate=clamp(turn*7,-4.8,4.8);r.yaw+=r.yawRate*dt
    c.pos.set(x,this.g.env.ground(x,z),z)
  }
  private position(dt:number,speed:number){
    const g=this.g, z=-this.at, sprint=this.step==='over'?clamp(this.st/3,0,1):0
    this.move(g.player,this.x+Math.sin(this.at*.35)*.16,z+9.48-sprint*.85,dt)
    for(let i=0;i<2;i++){
      const a=this.angles[i], flank=Math.sign(a)||1
      this.move(g.mates[i],this.x+Math.sin(a)*R*(1-sprint)+flank*(i?9.2:8.1)*sprint,
        z+Math.cos(a)*R*(1-sprint)+sprint*(i?3:-1),dt)
      g.mates[i].look(this.herd[0].c.pos)
    }
    const spread=1+sprint*.52+(this.posts.includes(-1)?.13:0)
    for(const b of this.herd){
      const t=this.t+b.phase, c=b.c
      const tx=this.x+b.x*spread+Math.sin(t*.84)*.23
      // 轉彎與受驚時，前排先變向，後排再跟上。停下來仍會低頭、吐霧。
      const follow=dt ? damp(c.pos.x,tx,4.2-b.z*.24,dt) : tx
      this.move(c,follow,z+b.z*(1+sprint*.36)+Math.sin(t*.64)*.26-sprint*(2.6+Math.cos(b.phase)),dt)
      c.rig.want.feed=speed===0 && Math.sin(t*.88)>.55?.31:0
      c.rig.earBack=speed*.08
      c.rig.headLow=.24+.14*Math.sin(t*1.36)
      if(dt && Math.random()<dt*(speed>0?.35:.12)){
        g.stage.puffs.emit(c.pos.x,c.pos.y+1,c.pos.z-1,-1,.46,-.3,1.05,.05,.52,.39,0,1)
      }
    }
    if(speed>0 && (this.hoof-=dt)<=0){
      this.hoof=speed>5?.16:.33
      g.sound.play('thump',speed>5?.52:.21,.72+Math.random()*.19)
    }
  }
  finale(){
    const g=this.g
    const jump=this.at<this.endAt
    this.cancel();this.index=this.gates.length-1;this.at=this.endAt;this.x=0
    this.go('over');g.clinch();g.hud.hand('');g.hud.cine(true)
    g.stage.sky.set(this.storm?'morning':'dawn',4);g.sound.mood('calm')
    g.sound.play('snort',.9,.84);g.buzz([38,54,70])
    if(jump)this.position(0,0)
  }
  private runout(dt:number){
    const g=this.g,t=this.st,speed=(this.storm?9.5:6.7)*clamp(t*.85,.44,1)
    this.at+=speed*dt;this.position(dt,speed)
    g.gust=Math.max(0,.5-t*.15);g.snowAmt=Math.max(.12,.8-t*.18)
    g.shake=(.31+.12*Math.sin(t*22))*clamp(1-t/10,0,1)
    // 蹄尖雪粉之外，讓被捲起的細雪滯留在後排，沿側風散開。
    if(this.storm && Math.floor(t*18)!==Math.floor((t-dt)*18)){
      const p=this.herd[Math.floor(t*18)%this.herd.length].c.pos
      g.stage.puffs.emit(p.x,p.y+.38,p.z+.8,2.8,1.22,1.5,2.05,.51,2.56,.47,.76)
    }
    for(const {c} of this.herd)if(Math.random()<dt*5)
      g.stage.puffs.emit(c.pos.x,c.pos.y+.11,c.pos.z+.77,-1,1.6+Math.random(),2.6,1.28,.16,1.26,.68,2.35)
    if(t>(this.storm?12:7))void g.finish()
  }
  camera(C:{pos:THREE.Vector3;look:THREE.Vector3;fov:number}){
    const x=this.x,z=-this.at, y=this.g.env.ground(x,z)
    if(this.step==='over'){
      // 從隊伍後方降到雪面，再沿側翼追拍；頭狼始終在近景。
      if(this.storm){
        const p=this.g.player.pos,u=clamp(this.st/7,0,1),k=u*u*(3-2*u)
        C.pos.set(p.x+4.25*k,p.y+2.18-.96*k,p.z+4.32-1.27*k)
        C.look.set(p.x,p.y+.73,p.z-2.52)
        C.fov=50-7*k
        return
      }
      const u=clamp(this.st/7,0,1), k=u*u*(3-2*u), a=1.33*k
      C.pos.set(x+Math.sin(a)*18,y+10.5-8.05*k+Math.sin(this.st*.7)*.28,z+Math.cos(a)*19+3*k)
      C.look.set(x,y+.48+k*.53,z+1.7-1.2*k);C.fov=55+5*k
    }else if(this.g.guide){
      C.pos.set(x,y+3.2,z+12.8);C.look.set(x,y+.65,z+7.25);C.fov=52-1.35*this.pulse
    }else{
      C.pos.set(x,y+10.5,z+19);C.look.set(x,y+.48,z+1.7);C.fov=54-1.35*this.pulse
    }
  }
  private refresh(){
    const g=this.g,h=g.hud, next=this.missing
    this.goal.x=this.gates[this.index];this.goal.z=-(this.index+1)*LEG
    const L=this.layout
    if(L.w!==VIEW.w||L.h!==VIEW.h||L.sl!==h.sl||L.sr!==h.sr||L.sb!==h.sb){
      this.layout={w:VIEW.w,h:VIEW.h,sl:h.sl,sr:h.sr,sb:h.sb}
      this.cancel();this.lastUI=-1
      const w=VIEW.w-h.sl-h.sr, H=VIEW.h-h.sb, center=h.sl+w/2
      const offset=Math.min(H*.495,w*.5-36)
      this.coords.forEach((p,i)=>{
        const outer=i===0||i===3
        p.x=Math.round(center+Math.sign(ARC[i])*offset*(outer?1:.51))
        p.y=Math.round(Math.min(H-49,H*(outer?.615:.842)))
        const b=this.buttons[i]
        b.style.left=p.x+'px';b.style.top=p.y+'px'
      })
    }
    const guide=next>=0&&(!S.hands.post||this.wait>=3||this.errors>0)
    const formation=(this.index*5+this.posts[0]+1)*5+this.posts[1]+1
    const key=formation*16 + +guide + 2*+this.helped + 4*+this.late + 8*+this.manual
    if(key===this.lastUI)return
    this.lastUI=key
    h.hand(guide?'post':'');h.auto(this.helped)
    h.objective(this.storm?'pass':'herding','',Math.floor(this.index/ (this.storm?3:1)),this.storm?6:8)
    const danger=this.posts.includes(-1)||this.late
    this.board.classList.toggle('gap',danger&&next>=0)
    this.buttons.forEach((b,i)=>{
      const wolf=this.posts.indexOf(i)
      b.classList.toggle('filled',wolf>=0);b.classList.toggle('want',i===next)
      if(wolf>=0)b.style.setProperty('--coat',g.mates[wolf].p.color)
    })
    this.arrow.style.setProperty('--turn',this.dir*.73+'rad')
    this.arrow.classList.toggle('clear',next<0&&!this.manual)
    // 從堵住出口的隊友拖到空位。狼被風吹離時，改示範直接點空位。
    const hint=next>=0?next:ARC.findIndex((_,i)=>!this.posts.includes(i))
    const p=this.coords[hint]
    this.hand.style.left=p.x+'px';this.hand.style.top=p.y+'px'
    const source=g.guide?undefined:this.coords[this.posts[this.mover]]
    this.hand.style.setProperty('--arc',source ? Math.min(-18,(source.y-p.y)*.5-52)+'px' : '0px')
    this.hand.style.setProperty('--hx',((source?.x??p.x)-p.x)+'px')
    this.hand.style.setProperty('--hy',((source?.y??p.y)-p.y)+'px')
    this.hand.classList.toggle('dragGuide',!!source)
    this.hand.classList.toggle('show',guide)
  }
  ui(){
    this.world?.draw(this.cast,this.at,this.g.env.ground)
    if(this.step==='over')return
    const p=this.goal, q=this.g.proj(p.x,this.g.env.ground(p.x,p.z)+.8,p.z,this.view)
    const h=this.g.hud
    const x=Math.round(clamp(q.x,Math.max(h.sl+28,VIEW.w*.28),Math.min(VIEW.w*.72,VIEW.w-h.sr-(VIEW.h<=330?180:210))))
    const y=Math.round(clamp(q.y-24,Math.max(h.st+82,VIEW.h*.26),Math.max(h.st+82,VIEW.h*.34)))
    if(this.ax!==x||this.ay!==y){
      this.arrow.style.transform='translate('+x+'px,'+y+'px)'
      this.ax=x;this.ay=y
    }
    if(!this.g.guide&&!this.g.noRender&&this.t-this.lastMap>.12){this.map(this.g.hud.mini,false);this.lastMap=this.t}
  }
  private ax=0
  private ay=0
  atlas(){const c=document.createElement('canvas');c.width=c.height=552;this.map(c,true);return c}
  private map(c:HTMLCanvasElement,all:boolean){
    const ctx=c.getContext('2d')!, y=(s:number)=>all?174-s/this.endAt*164:117-(s-this.at)*1.76
    const x=(v:number)=>92+v*5
    ctx.setTransform(c.width/184,0,0,c.height/184,0,0)
    ctx.fillStyle='#324858';ctx.fillRect(0,0,184,184)
    ctx.beginPath();ctx.moveTo(92,y(0))
    this.gates.forEach((v,i)=>ctx.lineTo(x(v),y((i+1)*LEG)))
    ctx.lineJoin='round';ctx.lineWidth=all?10:42;ctx.strokeStyle='#b6cfd8';ctx.stroke()
    this.gates.forEach((v,i)=>{
      ctx.fillStyle=i===this.index?'#ffc053':i<this.index?'#439874':'#536675'
      const k=i===this.index?7:3
      ctx.fillRect(x(v)-k,y((i+1)*LEG)-k,k*2,k*2)
    })
    const p=this.g.player.pos
    ctx.beginPath();ctx.moveTo(x(p.x),y(-p.z)-10);ctx.lineTo(x(p.x)-8,y(-p.z)+8);ctx.lineTo(x(p.x)+8,y(-p.z)+8);ctx.closePath()
    ctx.fillStyle='#ff8d30';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#201a19';ctx.stroke()
  }
}
