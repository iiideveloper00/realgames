import { Vector3 } from 'three'
import { ICON } from '../ui/icons'
import { S } from '../core/save'
import { height, riverDist } from '../render/field'
import { RiverCamp, spring } from '../render/riverCamp'
import { COATS } from '../animal/fur'
import { Mission } from './missions'
import { Creature, clamp, dist, lerp, wrap, type P2 } from './creature'
import { TYPE, type Trip } from './daily'
import type { Game } from './game'
import { Pup } from './young'

const home={x:137,z:185}
const coats=['pup','white','iron','rust','black']
const names=['栗子','霜花','灰耳','赤豆','小夜']
const seats=[[.26,-1.12],[-.36,-.46],[.45,.05],[-.42,.54],[.2,1.08]]
const bearing=(p:P2,q:P2)=>Math.atan2(q.x-p.x,q.z-p.z)
const ease=(x:number)=>{const t=clamp(x,0,1);return t*t*(3-2*t)}

// 同一窩五隻。夜裡上游的橋已淹沒，從下游的溫泉繞到同一個穴口。
export class Crossing extends Mission {
  readonly night:boolean
  readonly path:P2[]
  private camp?:RiverCamp
  private familyBar=document.createElement('div')
  private clock=-1
  private counter=-1
  private mate!:Creature
  private bear?:Creature
  private heading=0
  private sway=0
  private cry=0
  private wet=false
  private safe=new Vector3()
  private lure=0
  private steam=0
  private at=new Vector3()
  private beside=new Vector3()
  private resting=false
  private nod=0
  n=0
  index=0
  constructor(g:Game,T:Trip){
    super(g)
    this.T=T;this.title=TYPE[T.type].name
    this.night=T.type==='haven'
    this.path=(this.night?
      [[46.6,198],[47,211],[65,211],[78,211],[84,229],[96,232],[98,202],[124,202],[130,191]]:
      [[50,185],[68,185],[81,185],[109,181]]
    ).map(([x,z])=>({x,z}))
    this.path.push(home)
  }
  get tree(){return this.path[+this.night]}
  get last(){return this.path.length-1}
  get cinematic(){return this.step==='falling'||this.step==='over'}
  get feat(){return this.n*30+this.index}
  get onSpan(){return this.index>=+this.night && this.index<=+this.night+2}
  private get kid(){return this.g.pups[this.n]}
  lead(){
    if(this.step==='timber'||this.step==='falling')return this.tree
    if(this.step==='fetch' && (this.index<0||this.resting))return this.kid.pos
    return this.path[this.index]||home
  }
  act(){
    if(this.cinematic)return null
    const d=dist(this.g.player.pos,this.lead())
    if(this.step==='timber'&&d<2.6)return 'bridge' as const
    if(this.step==='fetch'&&(this.index<0||this.resting)&&d<2.15)return 'carry' as const
    if(this.step==='cross'&&this.index===this.last&&d<2.45)return 'drop' as const
    return null
  }
  start(cp:number){
    const g=this.g,run=S.run!,s=run.crossing,night=this.night
    this.dress(this.T!)
    g.hud.unlock(['pause','pounce']);g.hud.foe(false);g.hud.vitals(1,1,1,0,0)
    this.familyBar.className='riverFamily'
    g.hud.root.querySelector('.hud')!.append(this.familyBar)
    this.n=s?cp:cp===4?(night?4:2):night?3:0
    this.index=s?.index??(cp===4?this.last:cp===3?6:cp===2?+night+1:cp===1?-1:+night)
    this.lure=s?.lure||0
    this.resting=!!s && s.phase==='rest'
    this.go(s?(this.resting?'fetch':s.phase):cp===0?'timber':cp===1?'fetch':'cross')
    const tree=this.tree
    if(!g.noRender)this.camp=new RiverCamp(g.stage,tree,home,night)
    g.env.ground=(x,z)=>this.floor(x,z)
    g.env.raft=(x,z)=>this.deck(x,z)
    for(let i=0;i<5;i++){
      const p=new Pup(g.env,names[i],coats[i],.45+.016*((3*i)%5))
      g.pups.push(p);p.a.lit=.68
      if(i<this.n)this.nest(i)
      else p.place(42.8+(i%2)*.94,185.65+(i-2)*.91,1.15+i*.21)
    }
    const from=s || (cp===4?{x:135,z:185}:cp===3?{x:97,z:223}:cp===2?{x:tree.x+3,z:tree.z}:
      cp===1?{x:this.kid.pos.x+1.72,z:this.kid.pos.z+.43}:{x:tree.x-2.12,z:tree.z+.44})
    if(this.resting&&s){
      this.kid.place(s.px,s.pz,1.1)
      if(this.deck(s.px,s.pz))this.kid.floe=this
    }
    this.heading=bearing(from,this.lead())
    run.party=g.crew().slice(0,1)
    g.team(run.party,from.x,from.z,this.heading)
    this.mate=g.mates[0]||g.join('frost')
    this.mate.place(night?95:44,night?205:187,-1.4)
    if(night){
      this.bear=new Creature(g.env,'bear',{...COATS.bear,base:'#292120',light:'#67574b',dark:'#100f12'},1.14)
      this.bear.place(101+Math.min(this.lure,9),211,2.6)
      g.extra.push(this.bear)
    }
    if(this.step==='cross')this.lift()
    this.camp?.fall(this.step==='timber'?0:1)
    this.camp?.rise(this.flood)
    this.status()
    this.safe.copy(g.player.pos)
    this.footing()
    g.sound.play('pupcry',.72,1.16)
  }
  private status(){
    const bar=this.familyBar,sec=Math.floor(this.stat.t)
    if(this.counter!==this.n){
      this.counter=this.n
      bar.innerHTML=(this.night?ICON.moon:ICON.ford)+coats.map((c,i)=>
        '<i style="color:'+(i<this.n?'#ffdb90':COATS[c].light)+'" class="'+(i<this.n?'safe':i===this.n?'next':'')+'">'+ICON.head+'</i>').join('')
    }
    if(this.clock!==sec){
      this.clock=sec
      bar.style.setProperty('--water',String(clamp(sec/this.T!.par,0,1)))
      bar.classList.toggle('late',sec>this.T!.par*.8)
    }
  }
  private get flood(){return this.night?1:clamp(this.stat.t/this.T!.par,0,1)}
  private deck(x:number,z:number){return this.step!=='timber' && this.step!=='falling' &&
    x>=this.tree.x-1 && x<=this.tree.x+32 && Math.abs(z-this.tree.z)<(x<this.tree.x+18?1.04:1.43)}
  private floor(x:number,z:number){
    const h=height(x,z)
    if(!this.deck(x,z))return h
    const u=x-this.tree.x
    return Math.max(h,u<18 ? .81-.009*u+.05*Math.sin(u*.21):.61+.055*Math.cos((u-18)*2.38))
  }
  private footing(){
    const p=this.g.player
    p.floe=this.deck(p.pos.x,p.pos.z)?this:null
  }
  progress(){
    const r=S.run
    if(!r||r.T!==this.T||r.cp===99||this.step==='over')return
    const {x,z}=this.g.player.pos
    r.cp=this.n;r.stat={...this.stat}
    const falling=this.step==='falling'
    r.crossing={x,z,index:falling?+this.night-1:this.index,phase:falling?'fetch':this.resting?'rest':this.step,
      waiting:!!this.g.guide?.awaitInput,lure:this.lure,px:this.kid.pos.x,pz:this.kid.pos.z}
  }
  private lift(){
    const g=this.g,p=this.kid
    g.carrying=p;p.carried=p.rig.dangling=true;p.look(null);p.pose({});p.rig.sink=0
    p.rig.wag=.51;p.wantSpeed=0;p.a.fade=1;p.a.veil=false
    p.pos.copy(g.player.pos);this.cry=2.6
  }
  restPup(){
    const g=this.g,p=this.kid
    if(!p.carried)return
    this.nod=0
    p.rig.dangling=false;g.drop()
    // 踏石和倒木上只肯放在腳邊，避免小狼掉進水裡。
    const q=g.player.pos
    if(this.deck(q.x,q.z)){
      p.place(q.x+(q.x>this.tree.x+31?-.8:.8),this.tree.z,g.player.yaw)
      p.floe=this
    }else if(riverDist(p.pos.x,p.pos.z)<1)p.place(q.x-.8*Math.sin(g.player.yaw),q.z-.8*Math.cos(g.player.yaw),g.player.yaw)
    this.resting=true;this.go('fetch');g.sound.play('pupcry',.45,1.24);g.save()
  }
  private nest(i:number){
    const p=this.g.pups[i],[x,z]=seats[i]
    p.place(home.x+x,home.z+z,-1.5+z*.36);p.saved=true;p.pose({sit:1})
  }
  onAct(){
    const g=this.g,p=g.player,a=this.act()
    if(!a)return
    if(!g.coach.lending)g.coach.did(a,true)
    p.face(this.lead());p.wantSpeed=0
    if(a==='bridge'){
      this.go('falling');g.input.calm();g.hud.cine(true)
      p.rig.want.brace=1;g.buzz([24,70,36]);g.sound.play('icecrack',.74,.63)
    }else if(a==='carry'){
      this.lift();this.go('cross');this.nod=.52
      if(!this.resting)this.index=0
      this.resting=false
      g.sound.play('pupcry',.64,1+.06*this.n);g.buzz(16)
      g.stage.puffs.burst(p.pos,7,1,.32,.45)
    }else{
      this.kid.rig.dangling=false;g.drop()
      this.kid.saved=true;this.n++;this.nod=.55
      g.sound.play('chime',.63,1+this.n*.1);g.sound.play('pupcry',.63,1.26)
      g.stage.puffs.burst(p.pos,12,1.6,.46,.55);g.buzz([12,55,17])
      if(this.n===(this.night?5:3)){
        this.go('over');g.clinch();g.input.calm();g.hud.cine(true)
        g.stage.sky.set(this.night?'night':'dusk',4)
        return
      }
      this.index=this.last-1;this.go('fetch')
    }
    g.save()
  }
  protected tick(dt:number){
    const g=this.g,p=g.player,q=p.pos,t=this.st
    this.nod=Math.max(0,this.nod-dt)
    g.gust=.15+.09*Math.sin(.65*this.t);g.snowAmt=this.night ? .12 : .18*(1-this.flood)
    g.wind.set(.8+3*g.gust,0,-1.6)
    this.camp?.rise(this.flood)
    if(this.step==='over'){this.reunion(dt);return}
    this.status()
    this.family()
    if(this.step==='falling'){
      const k=ease((t-.35)/1.72)
      p.wantSpeed=t<.43?Math.min(3,Math.max(0,dist(q,this.tree)-1)*7):0
      this.camp?.fall(k)
      p.rig.headLow=1-k
      if(t>=1.96 && t-dt<1.96){
        g.impact(this.tree,.88);g.sound.play('splash',.9,.78)
        for(let i=3;i<19;i+=3)g.stage.puffs.splash(this.at.set(this.tree.x+i,.35,this.tree.z),12,3.6,.74)
      }
      if(t>=2.54){
        this.index=+this.night-1;this.go('fetch')
        p.rig.want.brace=0;g.hud.cine(false);g.sound.play('pupcry',.65,1.28)
      }
      return
    }
    if(!this.night){
      // 融水逼近窩口時，先聽見冰裂，還沒搬走的小狼退上石階。
      if(this.stat.t>=this.T!.par && this.stat.t-dt<this.T!.par){
        g.sound.play('icebreak',.67,.84);g.stage.spring.burst(this.tree.z+13)
      }
      if(this.flood===1)for(let i=this.n;i<5;i++){
        const pup=g.pups[i]
        if(!pup.carried && !this.resting && pup.pos.x>41.85)pup.go(this.beside.set(41.6,0,pup.pos.z),1.1,.12)
        else pup.wantSpeed=0
      }
    }
    if(this.bear)this.patrol(dt,this.bear)
    if((this.cry-=dt)<=0){
      this.cry=4.8+Math.random()*3
      g.sound.at('pupcry',g.carrying?q:this.kid.pos,.42,1+.08*this.n)
    }
    const cross=this.step==='cross'
    if(this.nod)p.rig.headLow=Math.sin(this.nod*5.7)*.8
    p.wantSpeed=Math.min(p.wantSpeed,this.nod?0:cross?(this.night?2.05:3.04):6.55)
    if(this.act()){p.wantSpeed=0;p.face(this.lead())}
    if(!this.resting && (cross?this.index<this.last:this.step==='fetch'&&this.index>=0) &&
      dist(q,this.lead())<(this.onSpan ? .96 : 2.15)){
      this.index+=cross?1:-1
      if(this.index===+this.night+1)g.sound.play('chime',.31,1.33)
    }
    this.footing()
  }
  settle(dt:number){
    const g=this.g,p=g.player,q=p.pos
    if(g.carrying){
      this.sway+=dt*(3.4+p.speed)
      const r=g.carrying.rig
      const m=p.rig.mouth,c=g.carrying.pos
      r.yaw=p.yaw+1.08+.16*Math.sin(this.sway)
      r.airPitch=.31+.13*Math.cos(this.sway)
      c.x=m.x-.28*r.scale*Math.sin(r.yaw);c.z=m.z-.28*r.scale*Math.cos(r.yaw)
      r.airY=m.y-1.02*r.scale-g.env.ground(c.x,c.z)+.019*Math.sin(this.sway*2)
    }
    // 保留上一個能站穩的腳點。偏離木頭時踩水退回，不讓幼狼漂到無路可走的河心。
    const span=q.x-this.tree.x
    const first=+this.night
    const onWood=!this.resting && (this.step==='cross' && (this.index===first+1 || this.index===first+2) ||
      this.step==='fetch' && (this.index===first || this.index===first+1))
    const edge=span<18 ? .48 : .87
    const offTrack=riverDist(q.x,q.z)<-.45&&!this.deck(q.x,q.z) ||
      onWood && Math.abs(q.z-this.tree.z)>edge+.5
    if(offTrack){
      q.copy(this.safe)
      p.rig.speed=0
    }else {
      if(onWood)q.z=lerp(q.z,this.tree.z,Math.min(1,dt*5))
      this.safe.copy(q)
    }
    if(offTrack&&!this.wet){
      this.stat.hurt++;g.sound.play('splash',.72);g.stage.puffs.splash(q,13,2.6,.7)
    }
    this.wet=offTrack
  }
  private family(){
    const g=this.g
    for(let i=0;i<5;i++){
      const c=g.pups[i]
      if(c.carried)continue
      const [x,z]=seats[i],atHome=i<this.n
      const close=dist(c.pos,g.player.pos)<9
      c.look(close?g.player.rig.headPos:null)
      c.rig.wag=close ? .76 : .18
      if(atHome){
        const d=c.go(this.beside.set(home.x+x,0,home.z+z),2.7,.2)
        if(d<.27){c.wantSpeed=0;c.wantYaw=-1.6+.31*z}
      }
      const sit=c.wantSpeed===0 && i!==this.n
      c.rig.want.sit=sit && (i%2===0||close)?1:0
      c.rig.want.lie=sit&&!close&&i%2?1:0
      c.rig.headLow=.15+.12*Math.sin(this.t*3+i)
    }
  }
  private patrol(dt:number,b:Creature){
    const g=this.g,p=g.player.pos,w=this.mate
    const d=dist(b.pos,p),danger=this.T!.hard?7:5
    // 伴侶從岔路另一頭叫走黑熊。若玩家繞回熊身邊，熊會回頭逼近。
    if(this.lure<=0 && d<24){
      this.lure=17;g.sound.play('bark',.84);g.sound.at('growl',b.pos,.79,.8,38)
      w.howl(1.1)
    }
    if(this.lure>0){
      this.lure=Math.max(0,this.lure-dt)
      w.go(this.at.set(111,0,184),6.7,.8)
      b.go(w.pos,3.6,3.6);b.look(w.rig.headPos)
      b.rig.want.rear=this.lure>15.7?1:0
      if(b.rig.want.rear)b.wantSpeed=0
    }else{
      w.go(this.at.set(102,0,200),5,.8)
      b.go(this.at.set(101+Math.sin(this.t*.51)*3,0,209+7*Math.cos(this.t*.34)),2.6,1)
      b.look(null)
    }
    if(d<danger){
      if(!this.alarm){
        this.stat.miss++;this.alarm=3;g.shake=.46;g.buzz(45)
        g.sound.play('roar',.7,.82)
      }
      b.face(p);b.rig.want.rear=1;b.wantSpeed=0
      g.player.wantSpeed=Math.min(1.2,g.player.wantSpeed)
      if(d<3){const a=bearing(b.pos,p);g.player.shoveX=Math.sin(a)*5;g.player.shoveZ=Math.cos(a)*5}
    }
    this.alarm=Math.max(0,this.alarm-dt)
    if((this.steam-=dt)<=0 && dist(p,spring)<37){
      this.steam=.085
      const x=spring.x+Math.sin(this.t*11)*3.5,z=spring.z+Math.sin(this.t*7.6)*2.6
      g.stage.puffs.emit(x,height(x,z)+.16,z,.38,.46+Math.random()*.54,-.32,2.4,.24,1.7,.28,0,1)
    }
  }
  private alarm=0
  private reunion(dt:number){
    const g=this.g,t=this.st,p=g.player
    if(this.bear)this.bear.wantSpeed=0
    if(t<=dt){
      // 穴口外側的緩坡，讓岩壁留在鏡頭後面。
      p.place(133.08,184.37,1.05);this.mate.place(133.08,185.63,2.09)
      p.pose({sit:1});this.mate.pose({sit:1})
      for(let i=0;i<this.n;i++){
        const c=g.pups[i],j=i-(this.n-1)/2
        c.place(133.79-.045*j*j,185+.32*j,Math.PI/2+j*.2)
        c.pose({sit:1});c.look(null);c.rig.wag=.1
      }
    }
    if(t>6.45)this.mate.pose({lie:1})
    p.look(g.pups[this.n-1].rig.headPos)
    this.mate.look(g.pups[0].rig.headPos)
    if(t>=2.1&&t-dt<2.1){p.look(null);p.howl(3.6);g.sound.howl(p,.79)}
    if(t>2.1&&t<6)p.look(null)
    if(t>=3.2&&t-dt<3.2){this.mate.howl(2.9);g.sound.howl(this.mate,.54)}
    for(let i=0;i<this.n;i++){
      const u=t-3.6-i*.43,c=g.pups[i]
      if(u>=0&&u<dt){c.howl(1.65);g.sound.play('howl4',.24,1.79+i*.12)}
      if(u>2)c.rig.headLow=.32+.11*Math.sin(t*1.8+i)
      if(u>2 && i%2){c.rig.want.sit=0;c.rig.want.lie=1}
    }
    if(t>(this.night?13:8))void g.finish()
  }
  camera(C:{pos:Vector3;look:Vector3;fov:number},dt:number){
    const g=this.g,p=g.player.pos,q=this.lead(),h=g.env.ground(p.x,p.z)
    if(this.step==='over'){
      const k=ease((this.st-.5)/(this.night?11.8:7)),x=133.4,d=4.5-1.73*k
      C.pos.set(x+d,0,185+.58-.54*k)
      C.pos.y=height(C.pos.x,C.pos.z)+.31
      C.look.set(x,height(x,185)+1.45-.55*k,185);C.fov=53-11*k
      return
    }
    if(this.step==='falling'){
      const k=ease(this.st/2.3),b=this.tree
      C.pos.set(b.x-3.8+5*k,2.7+1.4*k,b.z+6.1+6*k)
      C.look.set(b.x+2+5*k,3.2-2.4*k,b.z);C.fov=65
      return
    }
    const a=g.guide?.angle??bearing(p,q)
    this.heading=wrap(this.heading+wrap(a-this.heading)*(1-Math.exp(-dt*4.6)))
    g.camYaw=this.heading
    const x=Math.sin(this.heading),z=Math.cos(this.heading)
    const side=g.carrying?3.05:1.05
    const back=this.step==='fetch'&&p.x>131
    const d=g.carrying?3.25:back?3.2:4.85-.64*this.nod
    C.pos.set(p.x-x*d+z*side,h+(g.carrying?1.44:2.12),p.z-z*d-x*side)
    C.pos.y=Math.max(C.pos.y,height(C.pos.x,C.pos.z)+.6)
    const slope=(g.env.ground(q.x,q.z)-h)/Math.max(8,dist(p,q))
    C.look.set(p.x+x*2,h+(g.carrying?.98:1.35)+clamp(slope*5,-.35,.48),p.z+z*2)
    C.fov=52-6*this.nod
  }
  end(){
    this.familyBar.remove()
    this.camp?.dispose()
    this.g.player.floe=null;this.g.player.look(null);this.g.player.rig.want.brace=0
    this.g.hud.auto(false)
  }
}
