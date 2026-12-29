import type {Herd} from '../animal/herd'
import {ROOMS} from '../game/home'
import * as T from 'three'
import {patch} from './shared'
import {sent,batch,put} from './land'
import {distance,ground,clamp,rng} from '../game/world'
import type {Game} from '../game/game'

const random=rng(123)
function gauze(color:number,opacity:number,key:string){
  return patch(new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide}),{
    key,vertHead:'varying vec2 local;',fragHead:'varying vec2 local;',
    vert:{begin_vertex:'#C\n local=uv-.5;'},frag:{map_fragment:'diffuseColor.a*=1.-smoothstep(.015,.5,length(local));'}})
}
export class Effects {
  motes:T.InstancedMesh;sand:T.InstancedMesh;dots:T.InstancedMesh;prints:T.InstancedMesh;ring:T.Mesh;ao:T.InstancedMesh
  particles=Array.from({length:140},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:0}))
  changing:T.InstancedMesh[]
  next=0;index=0;dust=0;lastStep=0
  constructor(s:T.Scene){
    const plane=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
    this.prints=batch(s,plane,gauze(0x492314,.57,'paw'),124)
    this.ao=batch(s,plane,gauze(0x19150f,.48,'feet'),32)
    this.motes=batch(s,new T.PlaneGeometry(1,1),gauze(0xffe8b0,.6,'glow'),128)
    this.sand=batch(s,new T.IcosahedronGeometry(1,0),patch(new T.MeshLambertMaterial({color:0xe49a55}),{key:'grains'}),140)
    this.dots=batch(s,new T.OctahedronGeometry(1),patch(new T.MeshBasicMaterial({color:0xffda57}),{key:'path'}),180)
    this.ring=new T.Mesh(new T.RingGeometry(.96,1,54).rotateX(-Math.PI/2),patch(new T.MeshBasicMaterial({color:0xffcb50,side:T.DoubleSide,transparent:true,opacity:.82,depthWrite:false}),{key:'goal'}))
    this.changing=[this.motes,this.sand,this.dots,this.ao]
    s.add(this.ring)
    for(const a of [this.ao,this.prints,this.sand,this.motes,this.dots])a.frustumCulled=false
  }
  emit(x:number,y:number,z:number,a:number,v:number){
    const p=this.particles[this.next++%140]
    p.x=x;p.y=y;p.z=z;p.t=.25+random()*.34
    p.vx=-Math.sin(a)*v+random()*2-1;p.vz=-Math.cos(a)*v+random()*2-1;p.vy=random()*v+1
  }
  foot(g:Game,p:T.Vector3,a:number,speed:number,hero:boolean){
    if(g.mode!=='play'||g.den||speed<1)return
    const m=this.prints;m.count=this.index++%124
    put(m,p.x,p.y+.045,p.z,.125,1,.195,a);m.count=Math.min(124,this.index);sent(m)
    if(speed>4)this.emit(p.x,p.y,p.z,a,speed*.2)
    if(hero&&g.clock-this.lastStep>.128){g.sound('step');this.lastStep=g.clock}
  }
  update(g:Game,dt:number,h:Herd){
    const p=g.hero,t=g.clock,b=g.target,n=this.motes,s=this.sand,l=this.dots
    n.count=l.count=s.count=this.ao.count=0
    this.prints.visible=!g.den
    for(let i=0;i<g.count;i++){
      const a=g.actors[i];if(a.sink>.62)continue
      const m=h.all[i]
      if(!m.visible||a.carrier>=0||a.lift>.18||m.fade<.25)continue
      if(!i&&!g.den){
        for(const leg of m.rig.legs)if(leg.planted)put(this.ao,leg.world.x,leg.world.y+.016,leg.world.z,.37,1,.49,a.yaw)
      }else put(this.ao,a.x,g.den?a.floor+.02:ground(a.x,a.z)+.025,a.z,.88*m.scale,1,1.31*m.scale,a.yaw)
      if(g.pulse>0&&g.level===5&&m.shown)this.emit(a.x,ground(a.x,a.z),a.z,a.yaw,1.6)
    }
    if(g.den)for(let i=0;i<52;i++){
      const u=(i*.31+t*.14)%1
      put(n,-4.3+u*2.7+.55*Math.sin(i*5+t),.3-3.1*u,-.6,.038,.038,1)
    }
    for(let i=0;!g.den&&i<52;i++){
      const x=p.x+((i*14.71+t*.48)%24)-12,z=p.z+(i*7.937)%25-12,y=ground(x,z)+1+(i*.963%4)+.4*Math.sin(t+i)
      const r=.025+.047*(.5+.5*Math.sin(i*83+t))
      if(!g.den)put(n,x,y,z,r,r,1,g.yaw)
    }
    if(g.kind==='dust'||g.kind==='gust'){
      const x=p.x+Math.sin(g.def.az!)*21,z=p.z+Math.cos(g.def.az!)*21
      for(let i=0;i<55;i++){
        const u=(i/55+t*.23)%1,r=.34+1.7*u,v=u*8+t*5+i*.12
        put(n,x+r*Math.sin(v),ground(x,z)+u*7,z+r*Math.cos(v),r*.66,r*.84,1,g.yaw)
      }
    }
    this.dust+=dt
    while(this.dust>.018){
      this.dust-=.018
      if(p.pose==='dig')this.emit(p.x+.44*Math.sin(p.yaw),ground(p.x,p.z)+.28,p.z+.44*Math.cos(p.yaw),p.yaw,2+random()*3)
      if(g.den&&g.flash>0){const r=ROOMS[g.rooms];this.emit(r.x+(random()-.5)*r.rx,r.y,.12,0,.6)}
      if(g.kind==='sweep')this.emit(p.x+random()*2-1,ground(p.x,p.z)+.2,p.z,0,3)
      if(g.den&&g.time<3)this.emit(random()*4-2,-1.2,-random()*1.2,0,.4)
    }
    for(const a of this.particles)if(a.t>0){
      a.t-=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.z+=a.vz*dt;a.vy-=16*dt
      const r=Math.min(.035,Math.max(.001,a.t*.21));put(s,a.x,a.y,a.z,r,r*.73,r)
    }
    this.ring.visible=g.live&&!g.watch&&!g.den
    if(g.live&&!g.den){
      const first=distance(p,g.via),d=first+distance(g.via,b),len=Math.min(d,38)
      for(let i=0;i<100;i++){
        const u=(i*.39+t*1.72)%39
        if(u>len||u<.45)continue
        const near=u<=first,from=near?p:g.via,to=near?g.via:b,f=near?u/first:(u-first)/(d-first)
        const x=from.x+(to.x-from.x)*f+.083*Math.cos(i*2.4),z=from.z+(to.z-from.z)*f+.083*Math.sin(i*1.4)
        const y=g.watch&&!g.snake?ground(p.x,p.z)+1.7+(g.height-ground(p.x,p.z)-1.7)*u/d:ground(x,z)+.113
        const r=(.022+.022*Math.sin(i*7.8)**2)*(g.idle>3?1.52:1)
        put(l,x,y+.03*Math.sin(i+t*7),z,r,r,r*1.43,g.yaw)
      }
      this.ring.position.set(b.x,ground(b.x,b.z)+.088,b.z)
      this.ring.scale.setScalar((g.kind==='hole'?.87:1.05)+.045*Math.sin(t*5))
      if(g.kind==='dig')for(let i=0;i<27;i++){
        const u=(i/27+t*.55)%1,r=.17+u*.27
        put(n,b.x+Math.sin(7*u+t)*.14+.26*u,ground(b.x,b.z)+u*1.6,b.z+.12*Math.cos(i+t),r,r*.95,1,g.yaw)
      }
    }
    if(g.flash>0&&g.mode==='play'&&!g.den)for(let i=0;i<24;i++){
      const r=1.4-g.flash*3
      put(l,p.x+r*Math.sin(i*2.4),ground(p.x,p.z)+.54+r*(i%5)*.22,p.z+r*Math.cos(i*2.4),.039,.089,.039)
    }
    for(const m of this.changing)if(m.count)sent(m)
  }
}
