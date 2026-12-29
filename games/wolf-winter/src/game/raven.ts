import { Object3D, Vector3 } from 'three'
import type { Game } from './game'
import { Mission } from './missions'
import { Creature, clamp, dist, lerp, wrap, type P2 } from './creature'
import { TYPE, type Trip } from './daily'
import { S } from '../core/save'
import { RavenMesh } from '../render/wildfx'
import { Print } from '../render/trail'

// 北岸老林到白樺草原。每個轉折都留在樹裙以外，熊佔著直行的雪溝。
const trail = [
  [-145,-278],[-175,-257],[-197,-220],[-185,-186],[-198,-147],[-177,-114],
  [-208,-78],[-220,-47],[-254,-12],[-261,21],[-241,37],[-196,37],
  [-164,79],[-124,99],[-111,139],[-130,180],[-107,216]
].map(([x,z])=>({x,z}))
const last = trail.length-1
const turns = [0,2,5,7,9,13,15]
const bearing = (p:P2,q:P2)=>Math.atan2(q.x-p.x,q.z-p.z)
const ease = (v:number)=>{const t=clamp(v,0,1);return t*t*(3-2*t)}
const seats = [[1.78,.42],[.16,1.35],[-1.63,.74],[-1.36,-.55],[1.16,-.69]]

export class Raven extends Mission {
  title = TYPE.raven.name
  index = 0
  private flock: RavenMesh
  private wing = new Object3D()
  private distant = new Object3D()
  private bird = this.wing.position
  private center = new Vector3()
  private target = new Vector3()
  private bear!: Creature
  private deer!: Creature
  private family: Creature[] = []
  private warning = 0
  private cry = 0
  private heading = 0
  private from = 0
  private rise = 0
  private dust = 0
  private descentStart = new Vector3()
  constructor(g:Game,T:Trip){
    super(g)
    this.T=T
    this.flock=new RavenMesh(g.stage.scene,6)
  }
  get feat(){return this.index}
  get searching(){return this.step==='seekBird'}
  lead(){return this.searching ? this.center : trail[Math.min(last,this.index+1)]}
  act(){return this.searching ? 'raven' as const : this.step==='uncover' ? 'dig' as const : null}
  start(cp:number){
    const g=this.g, run=S.run!, saved=run.raven
    this.dress(this.T!)
    g.hud.unlock(['pause','pounce'])
    g.hud.vitals(1,1,1,0,0);g.hud.foe(false)
    this.index=clamp(cp,0,last)
    const a=trail[this.index], b=trail[Math.min(last,this.index+1)]
    this.heading=this.index===last?bearing(trail[last-1],a):bearing(a,b)
    if(this.index===7&&!saved?.following)this.heading=bearing(trail[6],a)
    const x=saved?.x??(this.index===last?a.x-1.1:a.x)
    const z=saved?.z??(this.index===last?a.z-1.65:a.z)
    run.party=g.crew()
    g.team(run.party,x,z,this.heading)
    this.family.push(...g.mates)
    const young=S.pack.filter(m=>m.stage===0)
    for(let i=0;i<2;i++){
      const pup=new Creature(g.env,'pup',young[i]?.coat || (i?'pup':'iron'),i ? .61 : .57)
      const a=this.heading+(i?1:-1)*1.16
      pup.place(x+Math.sin(a)*1.33,z+Math.cos(a)*1.33,a+Math.PI)
      pup.a.lit=.46
      this.family.push(pup);g.extra.push(pup)
    }
    this.bear=new Creature(g.env,'bear','bear',1.12)
    this.bear.place(-226,-30,2.6)
    this.deer=new Creature(g.env,'deer','deer',.92)
    this.deer.place(trail[last].x,trail[last].z,1.36)
    this.deer.alive=false;this.deer.pose({side:1})
    g.extra.push(this.bear,this.deer)
    if(cp>=9)g.stage.sky.set('morning')
    this.arrive(!!saved?.following)
    this.weather();this.fly(0);this.snowCover()
    if(!cp&&!saved)g.sound.play('pupcry',.6,1.09)
  }
  private arrive(following=false){
    const g=this.g,p=g.player
    if(this.index===7)g.stage.understory?.place('drift',trail[7],bearing(trail[7],trail[8]))
    if(this.index===8)g.stage.understory?.clear()
    if(this.index===last){
      this.go('uncover');p.wantSpeed=0;p.face(this.deer.pos)
      return
    }
    if(following||!turns.includes(this.index)){this.go('followBird');return}
    this.go('seekBird');p.wantSpeed=0
    const a=this.from=this.index===7?bearing(p.pos,this.bear.pos):bearing(p.pos,trail[this.index+1])
    this.center.set(p.pos.x+Math.sin(a)*10,p.pos.y+3.15,p.pos.z+Math.cos(a)*10)
    p.face(this.center);g.sound.play('caw',.66,1.04)
    this.cry=5
    if(this.index===7)g.sound.at('growl',this.bear.pos,.82,.82,48)
  }
  progress(){
    const run=S.run
    if(!run||run.T!==this.T||run.cp===99)return
    const {x,z}=this.g.player.pos
    run.cp=this.index;run.stat={...this.stat}
    run.raven={x,z,following:this.step==='followBird'||this.step==='sky',waiting:!!this.g.guide?.awaitInput}
  }
  // 只接受當前亮著的動作。輔助完成這一站，下一站仍等玩家。
  onAct(){
    const g=this.g,action=this.act()
    if(!action)return
    if(!g.coach.lending)g.coach.did(action,true)
    if(action==='dig'){this.finale();return}
    this.go('sky');g.hud.cine(true);g.input.calm()
    g.sound.play('flap',.82,.87);g.buzz([14,38,20])
    g.stage.puffs.burst(g.player.pos,10,1.4,.45,.6)
    g.save()
  }
  private weather(){
    const g=this.g,storm=this.index<3 ? .46 : this.index<9 ? .25 : .08
    g.gust=this.step==='over'?0:storm*(.66+.33*Math.sin(this.t*.85))
    g.snowAmt=this.index<3 ? .53 : this.index<9 ? .29 : .12
    g.wind.set(2.2+g.gust*2,0,-.64)
  }
  protected tick(dt:number){
    const g=this.g,p=g.player, q=p.pos
    this.weather()
    if(this.step==='over'){this.feast(dt);return}
    // 貼著起伏的地面捲起雪粉，前方的光路留白。
    if(g.gust>.12&&(this.dust-=dt)<=0){
      this.dust=.18
      const a=p.yaw+(Math.random()-.5)*1.8,r=5+Math.random()*13
      const x=q.x+Math.sin(a)*r-3,z=q.z+Math.cos(a)*r
      g.stage.puffs.emit(x,g.env.ground(x,z)+.15,z,3+g.gust*6,.26,-.9,1.8,.24,2.4,.32,0)
    }
    if(this.searching){
      if((this.cry-=dt)<0){this.cry=6;g.sound.play('caw',.54,.93)}
    }else if(this.step==='sky'){
      this.rise=ease(this.st/.82)*(1-ease((this.st-1.32)/.98))
      if(this.st>=2.3){
        this.go('followBird');g.hud.cine(false)
        g.sound.play('caw',.66,1.16)
      }
    }else if(this.step==='followBird'){
      p.wantSpeed=Math.min(p.wantSpeed, this.index===7?3.2:4.45)
      if(dist(q,trail[this.index+1])< (this.index===last-1?2.05:2.6)){
        this.index++
        if(this.index===9)g.stage.sky.set('morning',10)
        this.arrive()
        if(this.searching||this.index===last)g.save()
      }
    }
    const d=dist(this.bear.pos,q)
    if(d<38){
      const alarm=d<(this.T!.hard?8:7)
      if(alarm&&!this.warning){
        this.stat.miss++;this.warning=3;g.sound.play('roar',.68,.91)
        g.shake=.48;g.buzz(58)
      }
      this.warning=Math.max(0,this.warning-dt)
      if(d<3.8){
        const a=bearing(this.bear.pos,q)
        p.shoveX=Math.sin(a)*5;p.shoveZ=Math.cos(a)*5
      }
      this.bear.face(q)
      this.bear.pose({rear:this.warning>1?1:0,feed:this.index>7&&!this.warning ? .86 : 0})
      this.bear.look(this.index<=7?q:null)
    }
    this.fly(dt)
    const watching=this.searching||this.step==='sky'
    p.look(watching?this.bird:null)
    for(let i=0;i<this.family.length;i++){
      const c=this.family[i],pup=c.kind==='pup'
      const side=i%2?1:-1
      const a=p.yaw+side*(watching?1.18:pup?1.66:2.08)+i*.08
      const r=pup?1.67:3+i*.39
      this.target.set(q.x+Math.sin(a)*r,q.y,q.z+Math.cos(a)*r)
      c.go(this.target,Math.min(8,p.speed+2.8),.55)
      c.look(watching?this.bird:null)
      c.rig.want.sit=watching&&c.speed<.2?1:0
      c.rig.headLow=pup&&!this.index&&this.searching ? .82 : 0
    }
  }
  snowCover(){
    const k=this.step==='over'?ease(this.st/1.8):0
    this.deer.rig.airY=lerp(-.39,-.055,k)
    this.deer.a.fur.u.uSnow.value=.95-.83*k
  }
  private fly(dt:number){
    const g=this.g,p=g.player.pos,t=this.t,s=this.st,q=this.lead()
    const landing=this.step==='over',search=this.searching||this.step==='sky'
    const a=search?this.from:bearing(p,q), r=Math.min(11,dist(p,q))
    const sweep=this.step==='sky'?ease((s-.55)/1.6):0
    const yaw=a+wrap(bearing(p,trail[Math.min(last,this.index+1)])-a)*sweep
    const u=t*1.45,bank=search ? .48 : .24
    let open=1,pitch=0,roll=bank*Math.sin(u),face=yaw+.36*Math.cos(u)
    if(landing){
      const k=ease(s/3.7), peck=ease((s-3.7)*3)
      const b=this.deer.pos
      this.bird.copy(this.descentStart).lerp(this.target.set(b.x+.22,b.y+.15,b.z-.76),k)
      this.bird.x-=Math.sin(k*Math.PI)*2.2
      this.bird.y+=Math.sin(k*Math.PI)*.9
      open=1-ease((s-3.3)/.65);roll*=open;face=lerp(2.8,.27,k)
      pitch=.16*open+peck*(.18+.43*Math.sin(t*6))
    }else{
      // 飛行時從光路側面領飛，停下才在標記正下方繞圈，避免被距離牌蓋住。
      const side=search?0:Math.min(1,r/10)*(3.05+.64*Math.sin(.6*u))
      const x=p.x+Math.sin(yaw)*r-Math.cos(yaw)*side
      const z=p.z+Math.cos(yaw)*r+Math.sin(yaw)*side
      const y=search?this.center.y+this.rise*4.1:g.env.ground(x,z)+1.9+.6*ease(r/10)
      this.target.set(x+Math.sin(u)*(search?1.45:.45),y+.22*Math.cos(2*u),z+.95*Math.cos(u))
      if(search)face=Math.atan2(1.45*Math.cos(u),-.95*Math.sin(u))
      if(!dt)this.bird.copy(this.target)
      else this.bird.lerp(this.target,1-Math.exp(-dt*(search?7:3.4)))
    }
    g.stage.look2=this.bird
    this.wing.rotation.set(pitch,face,roll,'YXZ')
    this.wing.scale.setScalar(1.52);this.wing.updateMatrix()
    this.flock.mesh.setMatrixAt(0,this.wing.matrix)
    this.flock.st.setXYZ(0,open,t*16,.22+.52*this.rise)
    // 遠處的同伴迎著夕陽掠過，和落地的渡鴉仍共用一次繪製。
    if(landing){
      const d=this.distant,b=this.deer.pos
      for(let i=1;i<6;i++){
        const v=s-i*.73
        d.position.set(b.x-8-v*2.35-i*2,b.y+5+i*.68+Math.sin(v),b.z+31-v*1.86+i*1.4)
        d.rotation.set(.06,-2.24,.19*Math.cos(v),'YXZ')
        d.scale.setScalar(1.18+i*.062);d.updateMatrix()
        this.flock.mesh.setMatrixAt(i,d.matrix)
        this.flock.st.setXYZ(i,1,t*13+i*2,.27+.23*Math.cos(v))
      }
    }
    this.flock.flush(landing?6:1)
  }
  finale(){
    const g=this.g
    g.stage.understory?.place('drift',this.deer.pos,-2.35)
    this.descentStart.copy(this.bird)
    this.go('over');g.clinch();g.hud.cine(true);g.input.calm()
    g.stalk=false;g.player.rig.headLow=g.player.rig.want.crouch=0
    g.sound.play('deep1',.9,.8);g.stage.sky.set('dusk',8)
    g.buzz([30,65,42])
  }
  private feast(dt:number){
    const g=this.g,p=g.player,t=this.st,b=this.deer.pos,k=ease(t/1.8)
    p.go(b,1.2,1.22);p.rig.want.feed=1-.78*ease((t-5)/1.25)*(1-ease((t-9)/1.6));p.rig.want.shake=(1-k)*.72
    if(t<1.9&&(this.dust-=dt)<=0){
      this.dust=.23
      g.stage.puffs.burst(b,9,2.6,.8,.74)
      g.stage.trail.stamp(b.x,b.z,1.36,.83,Print.Pit,.88,1.7)
    }
    if(t>=1.7&&t-dt<1.7){g.sound.play('pupcry',.6,1.34);g.sound.play('flap',.8)}
    if(t>=3.7&&t-dt<3.7){g.sound.play('caw',.44,1.2);g.stage.puffs.burst(this.bird,6,1,.3,.4)}
    this.fly(dt)
    for(let i=0;i<this.family.length;i++){
      const c=this.family[i],[x,z]=seats[c.kind==='pup'?5-this.family.length+i:i]
      c.rig.want.sit=c.rig.headLow=0;c.look(null)
      const d=c.go(this.target.set(b.x+x,b.y,b.z+z),4.8,.27)
      if(d<.45){c.face(b);c.rig.want.feed=.86+.14*Math.sin(4*t+i);c.rig.wag=.9}
    }
    if(t>=12)void g.finish()
  }
  camera(C:{pos:Vector3;look:Vector3;fov:number},dt:number){
    const g=this.g,p=g.player.pos
    if(this.step==='over'){
      const b=this.deer.pos,k=ease((this.st-1)/9),a=.49+k*.55,d=4.72-1.02*k
      C.pos.set(b.x+Math.sin(a)*d,b.y+1.94-.78*k,b.z+Math.cos(a)*d)
      // 渡鴉落地前留出上緣，落地後才收近到狼眼的高度。
      const high=clamp((this.bird.y-b.y-.8)*.48,0,1)
      C.look.set(b.x-.45*k,b.y+.52+.12*k+high,b.z-.41*k);C.fov=43-4*k+high*6
      return
    }
    const sky=this.step==='sky',q=this.lead(),a=sky?bearing(p,this.bird):g.guide?.angle??bearing(p,q)
    this.heading=wrap(this.heading+wrap(a-this.heading)*(1-Math.exp(-dt*4)))
    g.camYaw=this.heading
    const x=Math.sin(this.heading),z=Math.cos(this.heading)
    const h=g.env.ground(p.x,p.z),up=this.rise
    const raised=this.searching?(this.index?ease(this.st/.35):1):sky?1-ease((this.st-1.6)/.7):0
    const elevation=lerp(1.96,1.28,raised)
    const d=this.index===7?4.25:5.4
    C.pos.set(p.x-x*d,h+lerp(elevation,.64,up),p.z-z*d)
    C.pos.y=Math.max(C.pos.y,g.env.ground(C.pos.x,C.pos.z)+.45)
    const slope=(g.env.ground(q.x,q.z)-h)/Math.max(6,dist(q,p))
    C.look.set(p.x+x*2,h+1.94+clamp(slope*6,-.32,.56),p.z+z*2)
    C.look.y=lerp(C.look.y,h+2.6,raised)
    if(this.index===7)C.look.y-=.58
    C.look.lerp(this.bird,up)
    C.look.y-=up*2.66
    C.fov=54+up*3
  }
  end(){
    const m=this.flock.mesh
    m.removeFromParent();m.dispose();m.geometry.dispose()
    if(!Array.isArray(m.material))m.material.dispose()
    this.g.stage.look2=null
    this.g.player.look(null)
    this.g.hud.auto(false)
  }
}
