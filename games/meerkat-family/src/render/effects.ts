import type {Herd} from '../animal/herd'
import {ROOMS} from '../game/home'
import * as T from 'three'
import {patch} from './shared'
// A ground patch reuses scale Y and the spare short for two surface slopes.
class Cloud extends T.Mesh<T.InstancedBufferGeometry>{
  data:T.InstancedInterleavedBuffer
  constructor(input:T.BufferGeometry,mat:T.Material,n:number){
    const geo=new T.InstancedBufferGeometry()
    geo.setIndex(input.index)
    for(const [key,value] of Object.entries(input.attributes))geo.setAttribute(key,value)
    const data=new T.InstancedInterleavedBuffer(new Int16Array(n*8),8).setUsage(T.DynamicDrawUsage)
    geo.setAttribute('centerYaw',new T.InterleavedBufferAttribute(data,4,0))
    geo.setAttribute('span',new T.InterleavedBufferAttribute(data,4,4))
    const compile=mat.onBeforeCompile
    mat.onBeforeCompile=(sh,r)=>{
      compile.call(mat,sh,r)
      sh.vertexShader='attribute vec4 centerYaw;attribute vec4 span;\n'+sh.vertexShader.replace('#include <project_vertex>',`
        float ang=centerYaw.w/4096.;
        transformed*=span.xyz/8192.;
        transformed.xz=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*transformed.xz;
        ${mat.userData.groundPatch?'transformed.y=dot(transformed.xz,span.yw/8192.);':''}
        transformed+=centerYaw.xyz/vec3(192.,512.,192.);
        #include <project_vertex>`)
    }
    super(geo,mat);this.data=data;this.used=0;this.frustumCulled=false
  }
  get used(){return this.geometry.instanceCount}
  set used(n:number){this.geometry.instanceCount=n}
}
function batch(s:T.Scene,g:T.BufferGeometry,m:T.Material,n:number){
  const o=new Cloud(g,m,n);s.add(o);return o
}
function put(o:Cloud,x:number,y:number,z:number,w:number,h:number,d:number,yaw=0,flat=false){
  const a=o.data.array,i=o.used++*8
  a[i]=Math.round(x*192);a[i+1]=Math.round(y*512);a[i+2]=Math.round(z*192);a[i+3]=Math.round(yaw%(2*Math.PI)*4096)
  a[i+4]=Math.round(w*8192);a[i+5]=Math.round(h*8192);a[i+6]=Math.round(d*8192)
  if(flat)a[i+5]=a[i+7]=0
  else if((o.material as T.Material).userData.groundPatch){
    a[i+5]=Math.round((ground(x+.08,z)-ground(x-.08,z))*51200)
    a[i+7]=Math.round((ground(x,z+.08)-ground(x,z-.08))*51200)
  }else a[i+7]=0
}
function sent(o:Cloud){
  o.data.clearUpdateRanges();o.data.addUpdateRange(0,o.used*8);o.data.needsUpdate=true
}
import {distance,ground,clamp,rng} from '../game/world'
import type {Game} from '../game/game'

const random=rng(123)
function gauze(color:number,opacity:number,key:string){
  const mat=new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide})
  mat.userData.groundPatch=key!=='glow'
  return patch(mat,{
    key,vertHead:'varying vec2 local;',fragHead:'varying vec2 local;',
    vert:{begin_vertex:`#C
      float twist=(fract(float(gl_InstanceID)*.618034)-.5)*${key==='glow'?'6.28':'.48'};
      local=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*(uv-.5);`},
    frag:{map_fragment:`
      vec2 uvDust=local*.49+vWP.xz*.09,dxDust=dFdx(uvDust),dyDust=dFdy(uvDust);
      if(dot(local,local)>=.25)discard;
      vec2 warp=textureGrad(uNoise,uvDust,dxDust,dyDust).rg-.5;
      vec2 q=local+warp*.093;
      ${key==='paw'?`
      vec2 foot=vec2(abs(q.x),q.y);
      float toe=min(length(foot-vec2(.10,-.20)),length(foot-vec2(.27,-.12)));
      float pad=length((foot-vec2(0.,.105))*vec2(.78,1.14));
      diffuseColor.a*=1.-smoothstep(.035,.22,min(pad,toe*1.88));`:`
      float d=length(q*vec2(.97,1.19));
      diffuseColor.a*=pow(1.-smoothstep(.0,.46,d),1.6)*(.86+.45*warp.y);`}
      diffuseColor.a*=1.-smoothstep(.38,.5,length(local));`}})
}
export class Effects {
  motes:Cloud;sand:Cloud;dots:Cloud;prints:Cloud;ring:T.Mesh;ao:Cloud
  particles=Array.from({length:140},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:0}))
  changing:Cloud[]
  next=0;index=0;dust=0;lastStep=0
  constructor(s:T.Scene){
    const plane=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
    this.prints=batch(s,plane,gauze(0x492314,.57,'paw'),124)
    this.ao=batch(s,plane,gauze(0x19150f,.48,'feet'),32)
    this.motes=batch(s,new T.PlaneGeometry(1,1),gauze(0xffe8b0,.6,'glow'),128)
    this.sand=batch(s,new T.IcosahedronGeometry(1,0),patch(new T.MeshLambertMaterial({color:0xe49a55}),{key:'grains'}),140)
    this.dots=batch(s,new T.OctahedronGeometry(1),patch(new T.MeshBasicMaterial({color:0xffda57}),{key:'path'}),180)
    this.ring=new T.Mesh(new T.PlaneGeometry(1.36,.76).rotateX(-Math.PI/2),patch(new T.MeshBasicMaterial({color:0xffcb50,side:T.DoubleSide,transparent:true,opacity:.82,depthWrite:false}),{
      key:'goal',vertHead:'varying vec2 signUV;',fragHead:'varying vec2 signUV;',
      vert:{begin_vertex:'#C\n signUV=uv-.5;'},
      frag:{map_fragment:`float x=abs(signUV.x),v=signUV.y+.22-x*.96;
        diffuseColor.a*=(1.-smoothstep(.018,.14,abs(v)))*(1.-smoothstep(.19,.46,x));`}}))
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
    const m=this.prints;m.used=this.index++%124
    put(m,p.x,p.y+.018,p.z,.125,1,.195,a+Math.PI);m.data.addUpdateRange((m.used-1)*8,8);m.data.needsUpdate=true;m.used=Math.min(124,this.index)
    if(speed>4)this.emit(p.x,p.y,p.z,a,speed*.2)
    if(hero&&g.clock-this.lastStep>.128){g.sound('step');this.lastStep=g.clock}
  }
  update(g:Game,dt:number,h:Herd){
    const p=g.hero,t=g.clock,b=g.target,n=this.motes,s=this.sand,l=this.dots
    n.used=l.used=s.used=this.ao.used=0
    this.prints.visible=!g.den
    for(let i=0;i<g.count;i++){
      const a=g.actors[i];if(a.sink>.62)continue
      const m=h.all[i]
      if(!m.visible||a.carrier>=0||a.lift>.18||m.fade<.25)continue
      if(!i&&!g.den){
        for(const leg of m.rig.legs)if(leg.planted)put(this.ao,leg.world.x,leg.world.y+.016,leg.world.z,.37,1,.49,a.yaw)
      }else put(this.ao,a.x,g.den?a.floor+.02:ground(a.x,a.z)+.025,a.z,.88*m.scale,1,1.31*m.scale,a.yaw,g.den)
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
        put(n,x+r*Math.sin(v),ground(x,z)+u*7,z+r*Math.cos(v),r*.66*clamp(u*15),r*.84,1,g.yaw)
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
        put(l,x,y+.03*Math.sin(i+t*7),z,r,r*.85,r*1.43,g.yaw+i*2.4)
      }
      const a=Math.atan2(b.x-p.x,b.z-p.z),x=b.x-.79*Math.sin(a),z=b.z-.79*Math.cos(a)
      this.ring.position.set(x,ground(x,z)+.115,z)
      this.ring.rotation.set(-Math.atan((ground(x,z+.2)-ground(x,z-.2))*2.5),a,Math.atan((ground(x+.2,z)-ground(x-.2,z))*2.5),'ZXY')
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
    for(const m of this.changing)if(m.used)sent(m)
  }
}
