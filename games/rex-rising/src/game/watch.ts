import { BufferGeometry, Float32BufferAttribute, Group, Mesh, Vector3 } from 'three'
import { clamp, G, lerp, rng, smooth, wrap } from '../core/g'
import { buzz } from '../core/haptic'
import { ground } from '../world/terrain'
import type { Actor } from './actor'
import { Cancel, type Game } from './game'
import type { Missions } from './missions'
import { save, settle, type CrownRun } from './save'

type Chapter = 21 | 22
type Site = readonly [number,number]
const brood: Site[] = [[-111,101],[-140,79],[-147,119]]
// 三窩輪流受襲。第二夜從外圍兩條獸徑退守，最後在孩子面前合上缺口。
const raids = [0,1,2,1,0,2,0,1,2].map(i=>brood[i])
const storm: Site[] = [
  [-109,79],[-148,69],[-161,107],[-123,128],
  [-94,98],[-127,75],[-157,101],[-137,140],
  [-98,123],[-122,89],[-154,82],[-143,116]
]
const sites = (cp:Chapter) => cp===21 ? raids : storm
const start = (cp:Chapter,i:number):Site => i ? sites(cp)[i-1] : cp===21 ? [-104,96] : [-130,110]
const bearing = (from:Site,to:Site) => Math.atan2(to[0]-from[0],to[1]-from[1])
const point = (x:number,z:number,a:number,d:number) => ({x:x+Math.sin(a)*d,z:z+Math.cos(a)*d})
function resume(cp:Chapter):CrownRun {
  const r=save.watch?.[cp]
  if (!r || !Number.isInteger(r.step) || r.step<0 || r.step>=sites(cp).length) return {step:0,clean:0,skips:0}
  return {step:r.step,clean:clamp(r.clean|0,0,r.step),skips:clamp(r.skips|0,0,r.step)}
}

// 共用預熱過的樹皮與法線。樹身沿彎曲的軸收細，側枝和折口併成同一個網格。
function timber(seed:number, nest=false) {
  const random=rng(341+seed), geo=new BufferGeometry()
  const pos:number[]=[], uv:number[]=[], colors:number[]=[], idx:number[]=[]
  const x=new Vector3(), y=new Vector3(), z=new Vector3(), v=new Vector3()
  function limb(a:Vector3,b:Vector3,r:number,tip:number,shade:number) {
    const n=nest?5:9, rows=nest?2:6, length=a.distanceTo(b)
    y.subVectors(b,a).normalize()
    x.set(.3,.1,1).cross(y).normalize(); z.crossVectors(x,y)
    const kink=(random()-.5)*r, phase=random()*6, offset=pos.length/3
    for(let j=0;j<=rows;j++) for(let i=0;i<=n;i++){
      const t=j/rows, q=2*Math.PI*i/n, radius=lerp(r,tip,t)*(1+.09*Math.cos(q*3+phase+t*3))
      v.lerpVectors(a,b,t).addScaledVector(x,Math.cos(q)*radius+Math.sin(Math.PI*t)*kink)
        .addScaledVector(z,Math.sin(q)*radius+.32*r*Math.sin(t*5))
      if(j===rows)v.addScaledVector(y,r*.52*Math.cos(q*4+phase))
      pos.push(v.x,v.y,v.z); uv.push(i/n*Math.max(.4,r*2),t*length*.39+phase)
      const c=shade*(.78+.22*t+.07*Math.cos(q*3))
      colors.push(c,c*.91,c*.76)
      const k=offset+j*(n+1)+i
      if(j && i)idx.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
      if(j===rows && i>1)idx.push(k-i,k,k-1)
    }
  }
  if(nest) {
    for(let j=0;j<74;j++){
      const a=random()*6.28, r=1.3+random()*.68, h=.09+random()*.23
      const end=(q:number)=>new Vector3(Math.sin(q)*r,h+random()*.13,Math.cos(q)*r)
      limb(end(a),end(a+.38+random()*.6),.045+random()*.08,.029,.57+random()*.53)
    }
  } else {
    limb(new Vector3(0,-.32,0),new Vector3(.18,7.2,0),.54,.21,.93)
    for(let j=0;j<8;j++){
      const q=j*2.4+random(), h=2.2+j*.6, l=.78+random()*1.46
      const tip=new Vector3(Math.sin(q)*l,h+.6+random()*1.9,Math.cos(q)*l)
      limb(new Vector3(.07,h,0),tip,.08+random()*.11,.035,.8+random()*.4)
      if(j%2)limb(tip.clone().multiplyScalar(.72).setY(lerp(h,tip.y,.72)),tip.clone().add(new Vector3(.48,.8,-.6)),.076,.018,.73)
    }
  }
  geo.setAttribute('position',new Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new Float32BufferAttribute(colors,3))
  geo.setIndex(idx); geo.computeVertexNormals()
  return geo
}

// 蹲低移重心、反扭、髖先轉，尾端靠原本的六節彈簧跟上。雙腳仍由原來的地面 IK 支撐。
function stroke(a:Actor,yaw:number,side:number,t:number) {
  const load=smooth(0,.36,t), release=smooth(.32,.73,t), settle=smooth(.86,1.72,t)
  const twist=side*(-.32*load+.94*release-.42*settle)
  a.wantYaw=yaw+twist
  a.rig.braceRoll=side*(.095*load-.19*release+.095*settle)
  a.target.crouch=.72*load-.48*release-.24*settle
  a.target.sweep=-twist*.46*(1-settle)
  a.target.tailSwing=side*(-.5*load+1.05*release-.55*settle)
  a.target.tailLift=-.85*load+.85*settle
  a.target.jaw=.62*(release-settle)
}
export function denHatchling(g:Game,x:number,z:number) {
  const a=g.spawn('baby',.215,x+1.72,z+.12,-.85,{mark:[1,.65,.17]})
  a.name='守巢幼龍'; a.solid=false
  a.brain=q=>{
    q.stop()
    if(save.tut?.['watch:22'])stroke(q,-.85,1,q.t%7)
    else q.rig.lookYaw=.6*Math.sin(q.t*1.7)
  }
}

export class Watch {
  private group=new Group()
  private geos:BufferGeometry[]=[]
  private restore:()=>void
  private wind=G.uWind.value.z
  private clutch:Mesh[][]=[]
  private trees=new Map<number,Mesh>()
  private pack:Actor[]=[]
  private child:Actor
  private age=0
  private timely=false
  private manual=false
  private hit=false
  private contactAt=0
  private light=0
  private facing=0
  private yaw=0
  private queued=false
  private carrying=false
  private dropped=false
  private drop=new Vector3()
  private tip=new Vector3()
  phase:'walk'|'brace'|'ready'|'swing'|'vista'|'won'='walk'
  assisted=false
  strayed=false
  get ready(){return this.phase==='ready'}
  get step(){return this.run.step}
  get part(){return Math.floor(this.step/(this.night?4:3))}
  get night(){return this.cp===22}
  private get last(){return this.step===sites(this.cp).length-1}
  private get side(){return [1,-1,-1,1,-1,1,1,-1,1,-1,-1,1][this.step]}
  private get tree(){return this.trees.get(this.step)}
  private get target(){return sites(this.cp)[this.step]}
  private get eggs(){return this.clutch[brood.indexOf(this.target)]}
  private get lead(){return this.pack[this.step%this.pack.length]}
  constructor(readonly g:Game,readonly cp:Chapter,public run:CrownRun) {
    g.watch=this
    const path=sites(cp), p=g.player, [x,z]=start(cp,this.step)
    this.restore=g.plants.clearPass([start(cp,0),...path])
    g.scene.add(this.group)
    g.hud.root.classList.add('watch')
    p.ghost=true; p.place(x,z,bearing([x,z],this.target))
    const bark=g.props.fallen().material
    const mesh=(geo:BufferGeometry,x:number,z:number)=>{
      const m=new Mesh(geo,bark)
      m.castShadow=m.receiveShadow=true
      m.position.set(x,ground(x,z),z)
      this.group.add(m); return m
    }
    const nest=timber(0,true)
    this.geos.push(nest)
    for(const [nx,nz] of brood){
      mesh(nest,nx,nz).rotation.y=nx
      const eggs:Mesh[]=[]
      for(let j=0;j<3;j++){
        const e=g.props.egg(nx+Math.sin(2.16*j)*.69,nz+Math.cos(2.16*j)*.69,.56-.04*j,.28,this.night).m
        this.group.add(e); eggs.push(e as Mesh)
      }
      this.clutch.push(eggs)
    }
    const trunks=[timber(1),timber(2)]
    this.geos.push(...trunks)
    for(const i of this.night?[0,2,3,5,6,8,10,11]:[1,5,8]){
      const [tx,tz]=path[i], a=bearing(start(cp,i),path[i])
      const root=this.night?{x:tx,z:tz}:point(tx,tz,a+(i===1?-1:1)*1.52,1.97)
      const m=mesh(trunks[i%2],root.x,root.z)
      m.scale.setScalar(this.night?1.08+.13*Math.sin(i):.53+.05*Math.sin(i))
      m.rotation.order='YXZ'; m.rotation.y=a+Math.PI/2
      this.trees.set(i,m)
      this.fall(m,+(i<this.step))
    }
    this.child=g.spawn('baby',.25,x+2,z-2,0,{mark:[1,.65,.17]})
    this.child.d.mat.userData.uHero.value=1
    this.child.data.hideMe=!this.night
    this.child.solid=false; this.child.ghost=true
    for(let i=0;i<(this.night?2:3);i++){
      const a=g.spawn(this.night?i?'trike':'rex':'raptor',this.night?i?1.28:1.19:.34-i*.027,x,z,0,
        {tint:i?[1.13,.91,.74]:[.74,.83,1]})
      a.solid=false; a.ghost=true; a.data.far=true
      this.pack.push(a)
    }
    if(this.night){
      G.uWind.value.z=.97
      g.weather.set('storm',true); g.audio.loop('music','m_boss',.47)
    }
    g.tick=dt=>this.update(dt)
    this.begin(true)
  }

  private fall(m:Mesh,f:number) {
    const {x,z}=m.position, a=m.rotation.y, len=6.8*m.scale.x
    const end=point(x,z,a,len)
    const slope=Math.atan2(ground(end.x,end.z)-ground(x,z),len)
    m.rotation.x=lerp(.12*Math.sin(x),Math.PI/2-slope,f)
    m.position.y=ground(x,z)+f*.39*m.scale.x
  }
  private begin(first=false) {
    const g=this.g,p=g.player,[x,z]=this.target
    this.phase='walk'; this.age=0
    this.hit=this.queued=this.assisted=this.strayed=this.manual=this.carrying=this.dropped=false
    g.cine=null; g.lock=g.hot=false; g.ctx='whip'; g.hud.show(true)
    p.target={}; p.rig.braceRoll=0
    this.yaw=Math.atan2(x-p.x,z-p.z)
    g.cy=this.yaw+(!this.night && this.step===0 ? .84 : 0)
    g.snapCam()
    g.objective={x,z,h:this.night?this.tree?5:1.5:2.55,near:5,icon:this.night?this.tree?'snag':'block':this.part===2?'nest':'egg'}
    g.coach.clearHelp('whip'); g.coach.urge(5)
    const firstRaid=this.step===0 && !this.night
    for(const a of this.pack){
      const j=(this.pack.indexOf(a)-this.step%this.pack.length+this.pack.length)%this.pack.length
      a.target={}; a.data.rank=j
      const angle=this.yaw+(j===1?1:-1)*this.side*(.52+j*.46)
      const spot=point(x,z,angle,this.night?16+j*6:firstRaid?3+j*2:10+j*3)
      if(first)a.place(spot.x,spot.z,angle+Math.PI)
      a.data.hideMe=!this.night && j>this.part
    }
    if(this.night){
      g.sky.bolt=.65; this.light=.78
      g.audio.play(this.lead.kind==='trike'?'bellow':'roar_rival',{vol:.62})
    } else g.audio.play('screech',{vol:.64})
  }
  control(act:boolean,dt:number) {
    const g=this.g,p=g.player,o=g.objective
    if(!o || g.lock){p.stop();return}
    if(this.ready){
      p.stop(); p.wantYaw=this.facing
      if(act)this.swing(false)
      return
    }
    const {mx,my}=g.input, power=Math.hypot(mx,my)
    if(power<.05){p.stop();return}
    const angle=g.cy+Math.atan2(-mx,my), off=wrap(angle-p.to(o))
    const wrong=Math.abs(off)>1.24
    if(wrong && !save.precise)this.strayed=true
    if(!wrong && !g.returning)g.coach.walked(dt)
    const turn=!save.precise && wrong?smooth(4.5,6,g.stalled):0
    p.wantYaw=angle-off*turn
    p.wantSp=Math.min(1,power*1.8)*(this.night?2.88:2.74)*(wrong?1-.78*turn:1)
  }
  private move(a:Actor,x:number,z:number,speed:number,stop=.42) {
    const d=Math.hypot(x-a.x,z-a.z)
    if(d<stop){a.stop();return}
    a.wantYaw=Math.atan2(x-a.x,z-a.z)
    a.wantSp=Math.min(speed,d*2.4)
  }
  private defend() {
    const g=this.g,p=g.player,o=g.objective!
    this.phase='brace'; this.age=0
    p.sp=0; p.stop()
    this.yaw=p.to(o)
    this.facing=this.yaw+this.side*2.12
    g.lock=true; g.hud.show(false)
    if(this.night){this.light=.92; g.sky.bolt=.78}
    g.audio.play(this.night?'thunder':'chatter',{vol:.58})
  }
  // 留在側後方等玩家按，沒有會過期的攻擊窗口。
  private offer() {
    const g=this.g,p=g.player,[x,z]=this.target
    this.phase='ready'; this.age=0
    g.lock=false; g.hot=true; g.hud.show(true)
    if(!this.night || !this.tree)this.facing=p.to(this.lead)+this.side*2.12
    g.cy=this.yaw+this.side*.82; g.snapCam()
    const rival=this.lead
    const a=this.night && this.tree?undefined:rival
    g.objective={x:a?.x??x,z:a?.z??z,near:5,h:a?a.S*4.2:3.7,a,icon:'whip'}
    p.wantYaw=this.facing
    g.coach.urge(5)
    g.audio.play('growl',{vol:.56,rate:this.night ? .78:1.22})
  }
  swing(auto:boolean) {
    const g=this.g,p=g.player
    if(!this.ready || g.paused || g.lock || g.hud.carded)return
    this.assisted ||= auto
    this.manual=!auto
    this.timely=!this.assisted && this.age<(this.night?2.1:3.2)-.28*this.part
    this.phase='swing'; this.age=0
    g.lock=true; g.hot=false; g.hud.show(false); p.stop()
    g.audio.play('strain',{rate:.84}); buzz('light')
    const start=g.cam.position.clone(),look=new Vector3()
    g.cam.getWorldDirection(look).multiplyScalar(18).add(start)
    g.cine=(_,pos,aim)=>{
      const t=this.age, k=smooth(0,this.night ? .72 : .42,t), pull=smooth(.96,2.6,t)
      const a=this.yaw+this.side*(1.16+.36*pull)
      if(!this.night){
        // 先貼近巢邊看壓腰和尾尖，再沿擊飛方向拉開。
        const d=(8.8+pull*5)*Math.max(1,1.85/g.cam.aspect)
        const cx=lerp(p.x,this.target[0],.65), cz=lerp(p.z,this.target[1],.65)
        pos.set(cx-Math.sin(a)*d,ground(cx,cz)+2.15+pull*1.6,cz-Math.cos(a)*d)
        pos.y=Math.max(pos.y,ground(pos.x,pos.z)+1)
        pos.lerp(start,1-k)
        aim.set(cx,ground(cx,cz)+1.48,cz).lerp(look,1-k)
        return 46-6*k+pull*9
      }
      const d=(this.tree ? 11.4 : 10.2)*Math.max(1,1.85/g.cam.aspect)+pull*3.8
      pos.set(p.x-Math.sin(a)*d,p.rig.y+2.65+pull*2,p.z-Math.cos(a)*d).lerp(start,1-k)
      aim.set(p.x+Math.sin(this.yaw)*2.6,p.rig.y+1.95,p.z+Math.cos(this.yaw)*2.6).lerp(look,1-k)
      return 50-6*k+pull*8
    }
  }
  private impact() {
    const g=this.g,p=g.player,[x,z]=this.target
    this.hit=true; this.contactAt=this.age
    if(this.manual)g.coach.learn('whip')
    g.addShake(this.tree ? .48 : .34); g.slow(.19,.13); buzz('heavy')
    g.audio.play('thud',{rate:.76})
    if(this.timely)g.fx.spark(this.tip.x,this.tip.y,this.tip.z,1,[2.8,1.75,.4],10)
    if(this.tree)g.audio.play('treefall',{vol:.83,rate:this.night ? .84:1.24})
    g.fx.spark(x,ground(x,z)+1.38,z,1.5,[1.3,.85,.41],14)
    g.fx.dust(x,z,1.8,13)
    for(const a of this.pack){
      if(a.data.hideMe || this.night && (this.tree || a!==this.lead) || a.dist(p)>10)continue
      a.stop(); a.knock(p,this.night?12:23); a.rig.roll.v+=this.side*6
      a.target={crouch:.82,jaw:.76}
    }
    if(this.carrying){
      this.carrying=false
      this.dropped=true
      this.drop.copy(this.eggs[0].position)
    }
  }
  private flock(dt:number) {
    const g=this.g,p=g.player,[x,z]=this.target
    for(const a of this.pack){
      if(a.data.hideMe){a.stop();continue}
      const j=a.data.rank, angle=this.yaw+this.side*(j===1?1:-1)*(j===0?0:1.42)
      if(this.hit){
        const blocked=this.night && this.tree && this.age-this.contactAt<1.04
        if(blocked){
          a.stop(); a.target.lower=.46; a.target.jaw=.84
        } else if(this.age-this.contactAt>.35){
          a.target.crouch=0; a.target.lower=0
          a.wantYaw=p.to(a)+this.side*.36; a.wantSp=a.run*.9
        }
        continue
      }
      const distance=this.night ? (j?12:this.tree?6:4.05) : j?1.8:1.13
      const off=this.night && this.tree ? 3.15 : 0
      const tx=x+Math.cos(this.yaw)*off+Math.sin(angle)*distance
      const tz=z-Math.sin(this.yaw)*off+Math.cos(angle)*distance
      // 巨獸逼到障礙前會壓低頭。第二批開始，有迅猛龍會把蛋叼離巢口。
      if(this.ready || this.phase==='swing'){
        a.stop(); a.face(p)
        if(this.night && this.tree && !j && this.ready){
          // 樹倒在巨獸的進路上。晚按時牠已經衝到樹邊，最後兩步留給玩家。
          const rush=smooth(0,2.4-.4*this.part,this.age)*1.8
          this.move(a,tx-Math.sin(angle)*rush,tz-Math.cos(angle)*rush,2)
        }
        a.target.jaw=.45+.38*Math.sin(4*a.t)
        if(this.ready && this.age>2 && !j && Math.floor((this.age-dt)/2)!==Math.floor(this.age/2)){
          g.audio.play('heart',{vol:.64}); g.addShake(.15)
          this.child.target.crouch=.82
        }
      } else {
        const d=Math.hypot(tx-a.x,tz-a.z)
        const remaining=Math.max(1,(Math.hypot(x-p.x,z-p.z)-7)/2.88)
        this.move(a,tx,tz,Math.min(a.run,Math.max(this.night?3.3:3.7+this.part,d/remaining+.8)))
        if(d<.6){
          a.face(p); a.sp=0; a.stop()
          a.target.lower=this.night ? .62:.9
          if(!j && !this.night && this.part && !this.carrying){
            this.carrying=true
            g.audio.play('chatter',{vol:.65})
          }
        }
      }
    }
    if(this.carrying)this.lead.rig.mouth(this.eggs[0].position)
    if(this.night){
      const k=this.child
      const goal=point(p.x,p.z,this.yaw+Math.PI+this.side*.96,4.1)
      this.move(k,goal.x,goal.z,k.run)
      if(k.dist(goal)<.7)k.face(this.lead)
      if(this.phase==='walk')k.target.crouch=0
    }
  }
  private update(dt:number) {
    if(this.queued || this.phase==='won')return
    const g=this.g,p=g.player,old=this.age
    const t=this.age+=dt
    if(this.light>0){
      this.light=Math.max(0,this.light-dt*1.55)
      g.sky.flash=this.light*(this.light>.52 && this.light<.68 ? .18:1)
    }
    if(this.phase==='vista'){this.dawn(old,t);return}
    this.flock(dt)
    if(this.phase==='walk'){
      const d=p.dist(g.objective!)
      if(d<5.42)this.defend()
      return
    }
    if(this.phase==='brace'){
      p.wantYaw=this.facing
      p.target.crouch=.26
      g.cy=this.yaw+this.side*.82*smooth(0,1.2,t)
      const dist=p.dist(this.lead)
      if(t>=1.52 && (this.night && this.tree || dist<(this.night?10.3:7.2)))this.offer()
      return
    }
    if(this.phase!=='swing')return
    stroke(p,this.facing,this.side,t)
    // 小型獵手的背低於樹幹的受力點，尾梢也要壓低，坡上依兩腳與巢口的高差補償。
    if(!this.night){
      const [x,z]=this.target
      p.target.tailLift=(p.target.tailLift??0)-smooth(.18,.75,t)*(1-smooth(.99,1.58,t))*clamp(1.64+p.rig.y-ground(x,z),1.1,2.24)
    }
    if(old<.35 && t>=.35){
      g.fx.dust(p.x,p.z,1.1,7)
      g.audio.play('tailwhoosh',{rate:.84})
    }
    if(t>.52 && t<1.26){
      const v=p.d.bones.tail6.getWorldPosition(this.tip)
      g.fx.p(v.x,v.y,v.z,{s:.19,gs:.85,life:.27,a:.5,vy:.68,c:this.night?[.7,.86,1]:[.88,.64,.32]})
    }
    // 用上一幀實際的尾端骨頭過目標方位時觸發。長幀跨過弧線也能命中。
    if(!this.hit && t>.72){
      const goal=this.night && this.tree?g.objective!:this.lead
      const arc=wrap(p.to(this.tip)-p.to(goal))*this.side
      if(arc>=-.09 && p.dist(goal)<(this.night?10.6:7.5))this.impact()
      else if(t>=1.25){
        // 沒碰到就重給窗口，不能只因為演完動畫就記成學會。
        g.cine=null; p.target={}; p.rig.braceRoll=0
        this.offer()
        return
      }
    }
    if(!this.hit)return
    const after=t-this.contactAt
    if(this.tree){
      const f=clamp(after/.89)
      this.fall(this.tree,f*f)
      if(after-dt<.89 && after>=.89){
        g.addShake(.31); g.audio.play('crack',{rate:.7})
        const m=this.tree
        for(let i=1;i<=6;i++){
          const q=point(m.position.x,m.position.z,m.rotation.y,i*m.scale.x)
          g.fx.dust(q.x,q.z,1.1,5)
        }
        if(this.night){
          this.lead.knock(p,9); this.light=.83
          g.audio.play('bellow',{vol:.8,rate:.8})
        }
      }
    }
    if(this.dropped){
      const e=this.eggs[0], [x,z]=this.target, u=clamp(after/.84)
      e.position.set(x,ground(x,z+.69)+.28,z+.69).lerp(this.drop,1-u)
      e.position.y+=1.15*Math.sin(Math.PI*u)
    }
    if(t>(this.night?3.42:2.86)){
      if(this.last)this.showVista()
      else this.queued=true
    }
  }

  showVista() {
    const g=this.g,p=g.player,k=this.child,[x,z]=this.target
    if(this.phase!=='swing'){
      const at=point(x,z,this.yaw,-5.4)
      p.place(at.x,at.z,this.yaw+this.side*2.32)
      const behind=point(at.x,at.z,this.yaw+Math.PI+this.side*.74,4.8)
      k.place(behind.x,behind.z,this.yaw)
      for(const a of this.pack){
        const q=point(x,z,this.yaw+(a===this.lead ? .41:-.56),a===this.lead?9:16)
        a.place(q.x,q.z,p.to(q))
      }
      if(this.tree)this.fall(this.tree,1)
      this.timely=true
    }
    this.phase='vista'; this.age=0
    g.lock=true; g.hot=false; g.objective=null; g.hud.show(false)
    p.target={}; p.rig.braceRoll=0; p.stop()
    for(const a of this.pack){a.wantYaw=p.to(a);a.wantSp=a.run}
    if(this.night){
      this.light=.94
      g.weather.set('clear')
      g.sky.set('dawn',5); g.fx.mood('dawn'); G.uWind.value.z=.28
    } else {
      this.eggs[0].visible=false
      const shell=g.props.egg(x,z+.69,.56,.34,true).m
      this.group.add(shell)
      k.place(x,z+.69,this.yaw+Math.PI); k.data.hideMe=false; k.target.crouch=1
      g.audio.play('crack')
    }
    g.audio.loop('music','m_dawn',.58)
    g.cine=(_,pos,aim)=>{
      const u=smooth(0,4.4,this.age), d=lerp(14,6.45,u)*Math.max(1,1.85/g.cam.aspect)
      const from=this.yaw+this.side*1.4, a=from+wrap(.49-from)*u
      const cx=lerp(p.x,k.x,.62), cz=lerp(p.z,k.z,.62)
      pos.set(cx-d*Math.sin(a),ground(cx,cz)+lerp(4.3,1.14,u),cz-d*Math.cos(a))
      pos.y=Math.max(pos.y,ground(pos.x,pos.z)+.78)
      aim.set(cx,lerp(ground(cx,cz)+2.65,k.rig.y+1.16,u),cz)
      return 48-6*u
    }
  }
  private dawn(old:number,t:number) {
    const g=this.g,p=g.player,k=this.child
    const near=point(p.x,p.z,2.49,4.65)
    if(t<4.7){
      this.move(k,near.x,near.z,k.run)
      k.target.crouch=1-smooth(0,1,t)
      p.face(k); p.target.lower=smooth(1.25,3.75,t)
      if(old<1.3 && t>=1.3)g.audio.play('chirp1')
      if(this.night && t>2.15){
        // 孩子看著大龍收尾，停半拍，再照著做。
        p.target.tailSwing=.44*Math.sin(Math.PI*clamp((t-2.15)/1.7))
        k.rig.lookYaw=clamp(wrap(k.to(p)-k.yaw),-.9,.9)
      }
    } else {
      k.stop()
      if(this.night){
        k.rig.lookYaw=0
        stroke(k,2.38,-1,t-4.7)
        // 小尾巴使勁過頭，收勢時晃兩下再站穩。
        const wobble=clamp((t-5.52)/1.12)
        k.rig.braceRoll+=.23*Math.sin(wobble*Math.PI*4)*(1-wobble)
      }
      else k.face(p)
      if(old<5.52 && t>=5.52){
        if(this.night){
          g.audio.play('tailwhoosh',{rate:1.72,vol:.54})
          g.fx.dust(k.x,k.z,.62,8)
        }
        g.audio.play('chirp2'); p.target.lower=.65
      }
      if(t>6.4)p.target.jaw=.24+.13*Math.sin(t*5)
    }
    if(t>8.15)this.queued=true
  }
  dispose() {
    this.g.sky.flash=0; this.g.sky.bolt=0; G.uWind.value.z=this.wind
    this.g.weather.set('clear',true)
    this.restore()
    this.group.removeFromParent()
    for(const geo of this.geos)geo.dispose()
    this.g.hud.root.classList.remove('watch')
  }
  async play(home:()=>void) {
    const g=this.g, valid=()=>g.watch===this,cp=this.cp
    for(;;){
      await g.until(()=>this.queued)
      const next={step:this.step+1,clean:this.run.clean+ +this.timely,skips:this.run.skips+ +this.assisted}
      const stars=1+ +(next.skips===0)+ +(next.skips===0 && next.clean>=next.step-1)
      for(;;){
        const ok=await settle(commit=>{
          const before=resume(cp), old=save.watch, tut=save.tut, rv=save.rv
          if(before.step!==this.step || before.clean!==this.run.clean || before.skips!==this.run.skips)return null
          save.watch={...old,[cp]:this.last?undefined:next}
          if(this.last)save.tut={...tut,['watch:'+cp]:Math.max(tut?.['watch:'+cp]??0,stars)}
          if(commit())return true
          save.watch=old; save.tut=tut; save.rv=rv
          return false
        },valid,g)
        if(!valid())throw new Cancel()
        if(g.paused)await g.until(()=>!g.paused)
        if(ok)break
        if(ok===null){home();throw new Cancel()}
        g.hud.card('<h2>無法存檔</h2><div><button id="retrySave">重試</button><button id="leaveSave">回巢</button></div>')
        let choice=''
        document.getElementById('retrySave')!.onclick=()=>{choice='retry'}
        document.getElementById('leaveSave')!.onclick=()=>{choice='leave'}
        await g.until(()=>!!choice)
        g.hud.card(null)
        if(choice==='leave'){home();throw new Cancel()}
      }
      if(this.last){
        this.phase='won'; g.clearGuide(); g.audio.play('win')
        return stars
      }
      this.run=next; g.hud.check(); this.begin()
    }
  }
}

export async function playWatch(m:Missions,cp:Chapter) {
  const g=m.g, run=resume(cp), from=start(cp,run.step)
  m.setup(false,'adult',...from,bearing(from,sites(cp)[run.step]),1,cp===21?'day':'gale')
  const watch=new Watch(g,cp,run)
  const stars=await watch.play(()=>m.onEnd?.())
  g.hud.result(stars, cp === 22 ? '' : 'nextWatch', 'againWatch')
  let choice=''
  if (cp === 21) document.getElementById('nextWatch')!.onclick=()=>{choice='next'}
  document.getElementById('fin')!.onclick=()=>{choice='home'}
  document.getElementById('againWatch')!.onclick=()=>{choice='replay'}
  await g.until(()=>!!choice)
  g.hud.card(null)
  if(choice==='replay')void m.run(cp)
  else if (choice==='next') void m.run(22)
  else m.onEnd?.()
}
