import * as T from 'three'
import { AntBody, BODY_H } from '../ants/rig'
import { ball, pipe, join, rgb, loft } from '../ants/parts'
import { chitin } from '../ants/chitin'
import { V, clamp, lerp, smooth, rng, damp } from '../core/math'
import { M, U, previews, sharpen, patch } from '../world/materials'
import { groundH, obst } from '../world/sdf'
import { splash } from '../world/roommats'
import { cx3, hw3 } from '../world/pot'
import { foodMesh, readyFood } from './foodgeo'
import type { Game } from './game'
import { LINKS, type Living } from './living'

const Z=34, X=cx3(Z), span=49, pitch=span/LINKS
const m=new T.Matrix4(), tilt=new T.Matrix4(), tmp=V(), aim=V()
const hook=(i:number)=>(i+.5)*pitch-span/2

// 斷口鋸齒、樹節與沿纖維劈開的木刺，貼原草地的樹皮與法線。
function branch(side:number) {
  const g=new T.CylinderGeometry(6,8,54,42,20).rotateZ(side*Math.PI/2)
  const p=g.attributes.position, uv=g.attributes.uv
  for(let i=0;i<p.count;i++){
    const a=Math.atan2(p.getZ(i),p.getY(i)), u=27+p.getX(i)*side
    const r=1+.042*Math.sin(9*a+side+u*.09)+.031*Math.sin(16*a-u*.17)+.08*Math.exp(-((u-16)**2)/14)
    const tear=(1.1*Math.sin(a*7)+.62*Math.cos(a*13+side)+.5*Math.sin(a*19))*smooth(6,0,u)
    p.setXYZ(i,side*(span/2+u+tear),4+p.getY(i)*r-u*.086,Z+p.getZ(i)*r+Math.sin(u*.1+side)*1.15)
    uv.setXY(i,uv.getX(i)*1.3,uv.getY(i)*2.1)
  }
  g.computeVertexNormals()
  return g
}

function skater() {
  const black=rgb(.035,.022,.014), gold=rgb(.33,.19,.064)
  const parts=[loft([[-6,1.9,.03,.03],[-3,2,.66,.52],[.9,2,.83,.7],[3,2.2,.75,.52],[3.8,2.1,.1,.1]],18,4,
    (x,y)=>Math.abs(x)>.5 && y>2.18?[.29,.17,.052]:[.055,.032,.017],.28),
    ball(0,2.2,4,.83,.69,.83,14,9,black)]
  for(const s of [-1,1]){
    parts.push(ball(.65*s,2.45,4.25,.35,.4,.45,10,7,black,.09),
      pipe([V(s*.2,2.4,4.5),V(s*1.6,2.9,6),V(s*2.5,2.4,8.6)],[.1,.065,.01],6,black))
    for(const [z,x,t] of [[2.7,4,5],[.4,12,2],[-1,9,-10]]){
      const knee=V(x*.54*s,3.9,z+(t-z)*.24), toe=V(x*s,.14,t)
      parts.push(pipe([V(.4*s,1.9,z),knee,toe,V(x*s*1.09,.08,t-2.2)],[.24,.155,.08,.025],7,black),
        ball(knee.x,knee.y,knee.z,.2,.22,.22,8,6,gold))
    }
  }
  return join(...parts)
}

export class LivingScene {
  private group=new T.Group()
  private bodies:AntBody[]=[]
  private shore:T.Vector3[]=[]
  private loads:T.Object3D[]=[]
  private insect?:T.Mesh
  private leaves?:T.InstancedMesh
  private rain?:T.InstancedMesh
  private wakeMesh?:T.Mesh<T.PlaneGeometry,T.ShaderMaterial>
  private clock=0; private wake=0; private impact=0; private strain=0
  private focus=V(); private destination=V(); private source=V()
  private projection=V()
  private own:T.BufferGeometry[]=[]
  private mats:T.Material[]=[]
  private previousWet=U.uWet.value
  private oldStorm:number
  private oldFov:number
  private oldLens:number
  private oldFocus:number
  constructor(private g:Game,private s:Living){
    const e=g.engine
    this.oldStorm=e.storm; this.oldFov=e.cam.fov; this.oldLens=e.post.aperture; this.oldFocus=e.post.focus
    const rand=rng(4586)
    for(let i=0;i<(s.raft?29:17);i++){
      const b=new AntBody()
      b.flat=true; b.s=i===0?1:.83+rand()*.12; b.hero=i===0?1:0
      if(i) b.tint.setScalar(.79+rand()*.38)
      if(s.raft && i===1){ b.s=1.24; b.gasterS=1.6 }
      this.bodies.push(b)
    }
    e.scene.add(this.group)
  }
  private mesh(geo:T.BufferGeometry,mat:T.Material) {
    const o=new T.Mesh(geo,mat)
    o.castShadow=o.receiveShadow=true; o.customDepthMaterial=M.depth as T.MeshDepthMaterial
    this.group.add(o); this.own.push(geo)
    return o
  }
  async prepare(){
    const e=this.g.engine
    if(this.s.raft){
      // 岸上按實際水線、碎石與已佔用的位置散開，最遠也留在鏡頭內。
      const rand=rng(863)
      for(let i=0;i<this.bodies.length;i++){
        let p=V()
        for(let j=0;j<160;j++){
          const center=i===1&&j<100
          const z=-124+(i?(rand()-.5)*(center?10:39):0), x=cx3(z)+hw3(z)+5+(i?center?7+rand()*9:rand()*24:12)
          p.set(x,groundH(x,z),z)
          if(obst(x,p.y+1,z)>(i===1?4:2.6) && !this.shore.some(q=>p.distanceToSquared(q)<17))break
        }
        this.shore.push(p)
      }
      const shell=chitin(1,12,.12)
      this.mats.push(shell); this.insect=this.mesh(skater(),shell)
      const geo=new T.SphereGeometry(1,22,14)
      this.own.push(geo)
      const rain=this.rain=new T.InstancedMesh(geo,M.dew,1)
      rain.frustumCulled=false; this.group.add(rain)
      // 接觸暗部和兩股尾波沿水流散去，岸上由原本的實體陰影接手。
      const wake=new T.ShaderMaterial({
        transparent:true,depthWrite:false,uniforms:{time:{value:0},alpha:{value:1}},
        vertexShader:'varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:`varying vec2 p; uniform float time,alpha;
          void main(){
            float z=-p.y, x=p.x+.57*sin(z*.85+time*3.)+.33*cos(z*.3-time);
            float d=length(vec2(x,z*1.11));
            float shade=1.-smoothstep(6.,15.,d);
            float ridge=abs(x)-10.-z*.31+.61*sin(z*.69-time*3.);
            float tail=smoothstep(1.,10.,z)*(1.-smoothstep(11.,23.,z));
            float chop=sin(z*3.1-time*6.+x*.7)+sin(x*2.3+z*1.4+time*3.);
            float foam=tail*exp(-ridge*ridge*4.)*smoothstep(.15,1.6,chop);
            float lip=d-12.3-.44*chop;
            float w=.24*foam+.17*exp(-lip*lip*7.)*smoothstep(.4,1.8,chop);
            float dark=.39*shade;
            vec3 c=(vec3(.012,.023,.019)*dark+vec3(.49,.61,.65)*w)/max(.001,w+dark);
            gl_FragColor=vec4(c,alpha*(w+dark));
          }`
      })
      const sheet=new T.PlaneGeometry(48,48)
      this.mats.push(wake); this.own.push(sheet)
      this.wakeMesh=new T.Mesh(sheet,wake); this.wakeMesh.rotation.x=-Math.PI/2
      this.wakeMesh.renderOrder=13; this.group.add(this.wakeMesh)
    }else{
      const tex=['bark','bark_n']
      if(typeof e.r.initTexture==='function'){
        await previews(tex); await sharpen(e.r,tex,async()=>{})
      }
      const splinters:T.BufferGeometry[]=[], r=rng(374)
      for(const sign of [-1,1]){
        this.mesh(branch(sign),M.bark).position.x=X
        for(let j=0;j<32;j++){
          const a=r()*6.28,y=4+Math.cos(a)*5.1,z=Z+Math.sin(a)*5.2+sign
          const x=sign*span/2
          splinters.push(pipe([V(x+sign*4,y,z),V(x,y,z),V(x-sign*(r()*3+.3),y+r()-.5,z+r()-.5)],[.58,.34,.025],5,rgb(.4+r()*.2,.24,.092)))
        }
      }
      const wood=join(...splinters)
      wood.setAttribute('aO',wood.attributes.position)
      this.mesh(wood,M.wood).position.x=X
      await readyFood(['seed'],true)
      for(let i=0;i<3;i++){ const o=foodMesh('seed'); this.group.add(o); this.loads.push(o) }
    }
    // 捲曲的落葉浮在兩側緩流，中央留給路線與蟻群。
    const leaf=new T.PlaneGeometry(1,1,6,10),v=leaf.attributes.position
    for(let i=0;i<v.count;i++){
      const x=v.getX(i)*2,z=v.getY(i)*2
      v.setXYZ(i,x*(.02+Math.pow(Math.max(0,1-z*z),.74)),.16*x*x+.23*z*z+.075*Math.sin(7*z+x),-z*2.3)
    }
    leaf.computeVertexNormals()
    const litter=patch(new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.44}),{
      vPars:'varying vec2 leafUV;',vMain:'leafUV=uv;',
      fPars:'varying vec2 leafUV;',
      fMap:`{float a=abs(leafUV.x-.5),vein=abs(fract(leafUV.y*7.-a*2.)-.5);
      diffuseColor.rgb*=.62+.56*vn(vW*2.4)+.46*(1.-smoothstep(.01,.06,min(a,vein)));}`
    })
    this.mats.push(litter);this.own.push(leaf)
    const leaves=this.leaves=new T.InstancedMesh(leaf,litter,12)
    leaves.frustumCulled=false
    for(let j=0;j<12;j++)leaves.setColorAt(j,new T.Color([0xbd7228,0x835031,0x978632,0x776c23][j%4]))
    this.group.add(leaves)
    await e.adopt(this.group,true)
    e.litter.force()
  }
  dispose(){
    const e=this.g.engine
    e.scene.remove(this.group); this.rain?.dispose();this.leaves?.dispose();U.uRiver.value=0
    for(const a of this.own)a.dispose()
    for(const a of this.mats)a.dispose()
    e.cam.fov=this.oldFov; e.cam.updateProjectionMatrix(); e.storm=this.oldStorm
    e.post.aperture=this.oldLens; e.post.focus=this.oldFocus
    U.uWet.value=this.previousWet; e.litter.force()
  }
  skim(){
    const p=this.hazard
    splash(p.x,p.z,1.5); this.g.fx.burst(p,18,1,true)
  }
  feedback(hit=false) {
    this.impact=hit?1:.34
    const p=hit && this.s.raft?this.hazard:this.source
    if(hit || this.s.raft) splash(p.x,p.z,hit?1.8:.7)
    if(hit) this.g.fx.burst(tmp.copy(p).setY(.8),24,1.2,true)
    else this.g.fx.spark(p,7)
  }
  private place(i:number,x:number,y:number,z:number,dx:number,dy:number,dz:number,walk=0) {
    const b=this.bodies[i], t=this.clock
    b.c.set(x,y,z); b.f.set(dx,dy,dz).normalize()
    b.n.set(0,1,0).addScaledVector(b.f,-b.f.y).normalize()
    b.basis(); b.t=t+i*2.1; b.jaw=.09+.07*Math.sin(i+t*5)
    b.headP=walk?.12:-.12; b.lift=.05*Math.sin(t*4+i)
    for(let k=0;k<6;k++){
      const foot=b.home(k,b.legs[k].foot), a=t*walk+(k%2)*Math.PI+i
      if(walk) foot.addScaledVector(b.f,Math.cos(a)*.86).y+=Math.max(0,Math.sin(a))*.69
      else {
        // 身體側伏，前後足交疊勾住相鄰工蟻，水面上的外足交錯划水。
        foot.y+=this.s.raft?.55+.28*Math.sin(t*5+i+k):1.13+.13*Math.sin(t*4+i+k)
        foot.addScaledVector(b.f,(1-k%3)*.68)
      }
    }
    this.g.ants.push(b,!i?this.g.engine.q.name==='low'?1:0:i<4?1:i<13?2:3,i?i:-1)
    return b
  }
  private deck(x:number){
    const s=this.s, a=clamp((x+span/2)/span,0,1), t=this.clock
    const weight=Math.exp(-(((x-hook(s.weak))/7)**2))
    return 10.55-Math.sin(a*Math.PI)*(s.building?2.1:3.5+.48*Math.sin(t*3.3))-
      this.strain*weight*(s.slipped?5.2:2.45)-this.burden*Math.exp(-(((x-this.loadX)/10)**2))
  }
  private sway(x:number){ return Z+Math.sin(this.clock*2.45+x*.082)*Math.max(0,1-Math.abs(x)/26)*1.3 }
  private burden=0; private loadX=0
  private crossing(){
    const s=this.s, p=s.hold/s.interval, tip=s.links-1
    // 一次整列前進一個身長，下一隻從左斷口咬住前足，橋上不會空一節。
    const shift=s.building?p:0
    const u=(s.stage%4+Math.min(1,s.elapsed/s.period))/4+s.finish*.035
    this.loadX=49.7-u*99
    this.burden=s.building?0:1.35*smooth(32,18,Math.abs(this.loadX))
    for(let i=0;i<Math.min(LINKS,s.links+(s.building?3:0));i++) {
      const x=hook(tip-i+shift), turn=i%2?1:-1
      const z=this.sway(x)+turn*.88, waiting=i>s.links
      this.place(i,X+x,this.deck(x)+Math.min(1,Math.max(0,-x-24))*.65,z,1,
        this.deck(x+.5)-this.deck(x-.5),-turn*.24,waiting && shift?16:0)
    }
    if(!s.building){
      for(let j=0;j<3;j++){
        const x=42+j*7.7-u*99, b=this.place(12+j,X+x,this.deck(x)+2.18-smooth(23,28,Math.abs(x))*(1.13+.052*(Math.abs(x)-25)),this.sway(x),-1,this.deck(x-.5)-this.deck(x+.5),0,s.slipped&&s.ready?0:14)
        const o=this.loads[j]; o.position.copy(b.c).addScaledVector(b.f,3).y+=1.15; o.quaternion.copy(b.q)
      }
      const x=hook(s.weak)
      const brace=s.solved?1:p
      this.place(15,X+lerp(-28,x,brace),this.deck(lerp(-28,x,brace))+.22,this.sway(lerp(-28,x,brace))+lerp(3,2.55,brace),1,0,-.3,brace<1?16:0)
    }
    for(const o of this.loads) o.visible=!s.building
    const mark=s.building?-24:hook(s.weak)
    this.source.set(X+mark,this.deck(mark),this.sway(mark))
    this.destination.set(X+(s.building?24:-26),11,Z)
    this.focus.set(X,9,Z)
  }
  private hazard=V()
  private floating(){
    const s=this.s,t=this.clock,f=s.finish, z=lerp(256,-124,s.progress), river=cx3(z)
    const land=smooth(0,4.4,f), bank=hw3(z), x=river+lerp(s.lane,bank-6,land)
    const turn=smooth(2,8,f), spill=s.slipped&&s.ready
    this.focus.set(x+turn*16,1.4+turn*2,z-2)
    const roll=s.tilt+(spill?s.side*.095:0)+Math.sin(t*3)*.024
    for(let i=0;i<this.bodies.length;i++){
      const ring=i<2?0:i<12?1:2, a=i*2.39996
      let px=ring?Math.cos(a)*(ring===1?6.4:11.9):i?0:.4
      let pz=ring?Math.sin(a)*(ring===1?6.4:10.4):i?-3.2:2.35
      // 從低側拉出三隻，滑過背脊到另一側。第二道大浪要再移一隊。
      const slot=i-23, group=slot<3?0:1, k=clamp(s.solved+s.drag-group,0,1)
      if(slot>=0 && group<s.need) { px=s.side*(1-2*k)*(8+slot%3*1.2); pz=(slot%3-1)*4.4+(group?2:-1.5) }
      const crawl=smooth(2.3+(i%7)*.32,6.4+(i%7)*.38,f)
      const qx=lerp(x+px+Math.sin(t*1.9+i)*.26,this.shore[i].x,crawl)
      const qz=lerp(z+pz+Math.cos(t*2+i)*.38,this.shore[i].z,crawl)
      const afloat=Math.max(.38,1.48+.29*Math.sin(t*3.3+pz*.17)-px*roll+(ring===0?1.8:0)+(slot>=0?1.2:0))
      const floor=groundH(qx,qz)+BODY_H*this.bodies[i].s
      const h=Math.max(floor,lerp(afloat,1.32,crawl))
      this.place(i,qx,h,qz,lerp(Math.sin(a*1.2)*.84,1,crawl),0,lerp(-1,Math.sin(a)*.7,crawl),crawl>0&&crawl<1?18:0)
    }
    // 從水道上方看向岸邊，鏡頭中心跟著蟻后上岸。
    this.focus.lerp(this.bodies[1].c,smooth(2.6,6.5,f))
    this.source.set(x+s.side*9,2-s.side*roll*9,z)
    this.destination.set(x-s.side*9,2+s.side*roll*9,z)
    const r=clamp(s.elapsed/s.deadline,0,1), pass=Math.max(0,s.elapsed-s.deadline)
    this.hazard.set(river+s.side*11,.2,z)
    const wake=this.wakeMesh!
    wake.position.set(x,.07,z); wake.material.uniforms.time.value=t
    wake.material.uniforms.alpha.value=1-smooth(2,5,f)
    const insect=this.insect!,rain=this.rain!
    insect.visible=s.strider && !f
    if(insect.visible){
      insect.position.set(river+s.side*(11+6*(1-r)),.12,z-33*(1-r)+pass*32)
      insect.rotation.y=-s.side*(.18+Math.sin(t*6)*.085)
    }
    rain.visible=!s.strider && !f && !pass && !spill
    if(rain.visible){
      rain.setMatrixAt(0,m.makeScale(4.25,5.3,4.25).setPosition(this.hazard.x,5.2+(1-r)*49+.4*Math.sin(t*9),z))
      rain.instanceMatrix.needsUpdate=true
    }
    if(t>this.wake && f<4){
      this.wake=t+.24+.07*Math.sin(t*5)
      const side=Math.sin(t*13)>0?1:-1
      tmp.set(x+side*11,.28,z+5+Math.sin(t*7)*4)
      splash(tmp.x,tmp.z,.22)
      this.g.fx.burst(tmp,3,.32,true)
      if(insect.visible)splash(insect.position.x-6,insect.position.z,.52)
    }
  }
  private landed=false; private bloom=false
  draw(dt:number){
    const g=this.g,e=g.engine,s=this.s,c=e.cam
    this.clock+=dt; this.impact*=Math.exp(-dt*6)
    this.strain=lerp(this.strain,s.stress,damp(7,dt))
    const end=smooth(0,s.raft?7:4,s.finish)
    e.storm=(s.raft?.85:.22)*(1-end)
    U.uWet.value=s.raft?.68:.31
    g.ants.begin()
    if(s.raft)this.floating(); else this.crossing()
    U.uRiver.value=s.raft?3:2
    if(this.leaves){
      const t=this.clock
      for(let j=0;j<12;j++){
        const z=(s.raft?this.focus.z:Z)+((j*13.3+t*1.45)%102)-63
        const x=cx3(z)+(j%2?1:-1)*(9+17*((j*.61)%1)+Math.sin(t*.4+j)*2)
        m.makeRotationY(j*2.53+.24*Math.sin(t*.67+j)).multiply(tilt.makeRotationX(.12*Math.sin(t*2+j)))
        this.leaves.setMatrixAt(j,m.scale(tmp.setScalar(.55+.23*(j%5))).setPosition(x,.07+.042*Math.sin(t*2+j),z))
      }
      this.leaves.instanceMatrix.needsUpdate=true
    }
    const fov=s.raft?45:40
    if(c.fov!==fov){ c.fov=fov; c.updateProjectionMatrix() }
    const zoom=Math.max(1,2.04/c.aspect)
    const intro=s.finish?0:Math.max(1-smooth(.55,3,this.clock),s.stage&&!s.ready&&s.elapsed<1?.45*Math.sin(Math.PI*s.elapsed):0)
    this.focus.lerp(this.source,intro*.22)
    const d=(s.raft?45+end*12:55-end*5)*zoom-this.impact*(s.raft?1.6:.65)-intro*3
    const a=s.raft?.79+end*.24:.34+.06*Math.sin(this.clock*.39)
    const orbit=s.raft?-.13-end*.94:.046*Math.sin(this.clock*.33)-end*.37
    const reach=d*Math.cos(a)
    c.up.set(0,1,0); c.position.copy(this.focus).add(tmp.set(reach*Math.sin(orbit),d*Math.sin(a)+this.impact*Math.sin(this.clock*44),reach*Math.cos(orbit)))
    c.lookAt(this.focus); c.updateMatrixWorld()
    e.post.focus=d; e.post.aperture=.21
    g.player.b.c.copy(this.bodies[0].c)
    if(dt){
      if(s.finish && !this.landed){ this.landed=true; g.audio.play('deliver'); g.fx.spark(this.focus,34) }
      if(s.raft && s.finish>=5.2 && !this.bloom){ this.bloom=true; g.fx.joy(this.shore[0],68); g.audio.play('hatch',.76) }
      if(s.finish && Math.random()<dt*8) g.fx.spark(tmp.copy(this.focus).add(aim.set(Math.sin(this.clock*4)*13,2,0)),5)
      if(s.raft) g.audio.level('rain',Math.round((1-end)*16)/24)
      g.fx.raining=s.raft?(1-end)*.94:0; g.fx.update(dt); g.audio.update(dt)
    }
    e.update(dt,this.focus)
    // 上岸後補天空反光，讓甲殼在背光的泥地上也有輪廓。
    if(s.raft && s.finish) e.scene.environmentIntensity+=.72*smooth(2,7,s.finish)
    g.ants.end(e.r.shadowMap.needsUpdate); e.render()
  }
  // 手指、目標圈、拖曳判斷和量測腳本都取同一個世界座標投影。
  distance(){return this.source.distanceTo(this.destination)}
  hero(){
    const p=this.projection.copy(this.bodies[0].c).project(this.g.engine.cam)
    return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]
  }
  project(end=false,hazard=false):[number,number]{
    const v=this.projection.copy(hazard?this.hazard:end?this.destination:this.source).project(this.g.engine.cam)
    return [(.5+.5*v.x)*innerWidth,(.5-.5*v.y)*innerHeight]
  }
}
