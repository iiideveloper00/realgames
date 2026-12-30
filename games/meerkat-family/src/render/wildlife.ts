import {Scorpion} from '../critter/scorpion'
import {bugs} from '../critter/bugs'
import {vulnerable} from '../game/levels/l3'
import {cover,lost} from '../game/levels/l4'
import {marching} from '../game/levels/l5'
import {upright,bushCard} from './flora'
import {sent,rock} from './land'
import {Eagle} from '../critter/eagle'
import {Cobra} from '../critter/cobra'
import * as T from 'three'
import {batch,put,natural,type Maps} from './land'
import {patch,U} from './shared'
import {clamp,ground,meals} from '../game/world'
import type {Game} from '../game/game'
import type {Herd} from '../animal/herd'
function wing(){
  const v:number[]=[],color:number[]=[],uv:number[]=[]
  function strip(x:number,z:number,h:number,b:number,c:number){
    for(const j of [0,1]){
      v.push(x,h,z+j*b);uv.push(x*.55,j)
      color.push(c,c*.79,c*.58)
    }
  }
  strip(0,-.48,0,.87,.17);strip(.52,-.63,.15,1.12,.33);strip(.81,-.5,.17,.94,.91)
  strip(1.22,-.36,.13,.84,.58);strip(1.62,-.35,.1,.74,.18)
  const ix:number[]=[]
  for(let i=0;i<8;i+=2)ix.push(i,i+1,i+2,i+1,i+3,i+2)
  for(let i=0;i<7;i++){
    const n=v.length/3,z=-.41+i*.116
    strip(1.44,z,.115,.16,.19);strip(2.04+.25*Math.sin(i*.56),z*1.51-.18,.02+i*.016,.035,.075)
    ix.push(n,n+1,n+2,n+1,n+3,n+2)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g
}
export class Wildlife{
  wings:T.InstancedMesh;body:T.InstancedMesh;snake:Cobra;eagle:Eagle;t=0;larva:T.InstancedMesh;beetle:T.InstancedMesh
  scorps:Scorpion[]=[];sting:T.InstancedMesh;warning:T.Mesh;refuges=new T.Group();hide:((cam:T.Vector3)=>void)[]=[]
  rockCover:T.InstancedMesh;shrubCover:T.InstancedMesh
  moving:T.InstancedMesh[]
  bounds=new T.Sphere(new T.Vector3(),7);animals=new T.Group()
  plumage:T.MeshLambertMaterial; gaze=new T.Vector3()
  constructor(s:T.Group,m:Maps,scene:T.Scene){
    const ball=new T.SphereGeometry(1,9,6)
    this.plumage=natural(m.bark,0xffefde,'feathers');this.plumage.vertexColors=true
    this.wings=batch(s,wing(),this.plumage,24)
    this.body=batch(s,ball,natural(m.bark,0x976e51),40)
    this.snake=new Cobra(scene,m.scale,m.scale_n)
    this.eagle=new Eagle(s,m.eagle);this.eagle.mesh.visible=false
    this.snake.place(-23,21,2)
    this.snake.update(.016,ground)
    this.larva=bugs(s,'grub',4);this.beetle=bugs(s,'beetle',3)
    for(let i=0;i<3;i++){
      const a=new Scorpion(s);a.root.scale.setScalar(1);a.root.visible=false;this.scorps.push(a)
    }
    this.sting=batch(s,ball,patch(new T.MeshBasicMaterial({color:0xffb534}),{key:'sting-light'}),3)
    this.sting.frustumCulled=false
    this.warning=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),patch(new T.MeshBasicMaterial({color:0xe42f18,transparent:true,opacity:.64,depthWrite:false}),{
      key:'warning',fragHead:'varying vec2 tailUV;',vertHead:'varying vec2 tailUV;',
      vert:{begin_vertex:'#C\n tailUV=uv;'},frag:{map_fragment:`
        vec2 q=tailUV-.5;
        q.x+=.058*sin(q.y*9.)+.1*(texture2D(uNoise,vWP.xz*.76).r-.5);
        diffuseColor.a*=(1.-smoothstep(.03,.38,abs(q.x)))*(1.-smoothstep(.15,.5,abs(q.y)));`}}))
    s.add(this.warning,this.refuges,this.animals)
    const bush=this.shrubCover=batch(this.refuges,upright(1),bushCard(m.bush),7)
    const clay=this.rockCover=batch(this.refuges,rock(2,3),natural(m.clay,0xa6653d),5,true)
    const [,island,hill]=cover
    for(let i=0;i<7;i++)put(bush,island.x+Math.sin(i)*1.15,ground(island.x,island.z),island.z+Math.cos(i),2.4,2.1,2,i)
    for(let i=0;i<5;i++)put(clay,hill.x+.87*Math.sin(i*2),ground(hill.x,hill.z),hill.z+1+.52*Math.cos(i),.68,1.3+i*.42,.67,i)
    // 鏡頭鑽進掩護物裡的時候先收起來，不要整個畫面都是土牆
    for(const [m,c,r] of [[bush,island,3.4],[clay,hill,2.5]] as const)this.hide.push(cam=>{m.visible=Math.hypot(cam.x-c.x,cam.z-c.z-(m===clay?1:0))>r})
    const far=batch(this.animals,ball,natural(m.bark,0x715034),18)
    for(let i=0;i<2;i++){
      const x=-32+i*6,z=54+i*4,y=ground(x,z)
      put(far,x,y+3,z,1.65,1,.66);put(far,x+1.67,y+5,z,.43,2.6,.42,0,-.29)
      put(far,x+2.6,y+7.43,z,.7,.39,.38)
      for(let j=0;j<4;j++)put(far,x+(j%2?1:-1),y+1.43,z+(j<2?.37:-.37),.14,1.58,.14)
    }
    // Small antelope groups on separate ridges. One opaque batch, no collision bodies.
    const silhouettes=batch(s,new T.IcosahedronGeometry(1,0),patch(new T.MeshLambertMaterial({color:0x624739}),{key:'oryx',
      vert:{begin_vertex:`#C
        float d=length(instanceMatrix[3].xz-cameraPosition.xz);
        transformed*=smoothstep(26.,49.,d);`}}),160)
    for(const [x,z,count] of [[-47,23,5],[39,81,4],[68,17,5]]){
      for(let i=0;i<count;i++){
        const u=x+i*3.76,v=z+Math.sin(i*5+x)*4.4,y=ground(u,v),h=.79+.33*Math.sin(i*1.1+z)**2
        put(silhouettes,u,y+1.94*h,v,1.42*h,.68*h,.5*h)
        put(silhouettes,u+1.08*h,y+2.65*h,v,.37*h,.94*h,.34*h,0,-.45)
        put(silhouettes,u+1.57*h,y+3.31*h,v,.61*h,.32*h,.28*h,0,-.32)
        for(const side of [-1,1]){
          put(silhouettes,u+1.23*h,y+3.98*h,v+side*.18,.05,.88*h,.055,0,.43)
          for(const end of [-1,1])put(silhouettes,u+end*.82*h,y+.89*h,v+side*.27,.105,1.17*h,.12,0,side*.18)
        }
      }
    }
    this.moving=[this.wings,this.body,this.larva,this.beetle]
    for(const a of this.moving)a.frustumCulled=false
  }
  bird(x:number,y:number,z:number,a:number,size:number,beat:number,dive=0){
    if(size>1){   // 老鷹：逐根羽毛的骨架模型，一次只會有一隻
      const e=this.eagle,p=e.pose;e.mesh.visible=true;e.mesh.position.set(x,y,z);e.mesh.rotation.set(dive*.35,a,.12*Math.sin(this.t*1.1),'YXZ');e.mesh.scale.setScalar(size*3.5)
      p.dihedral=.09+beat*.8;p.bend=.5;p.flutter=.6;p.spread=.35+dive*.6;p.fold=dive*.22;p.legs=dive;p.headPitch=-.15*dive;p.headYaw=-.22*dive;e.apply(this.t)
      return
    }
    put(this.body,x,y,z,.19*size,.18*size,.71*size,a)
    put(this.body,x+.62*size*Math.sin(a),y+.09*size,z+.62*size*Math.cos(a),.149*size,.16*size,.22*size,a)
    for(let j=-1;j<=1;j+=2)put(this.wings,x,y,z,size*j,size,size,a,beat*j)
  }
  scorpions(g:Game,h:Herd,dt:number){
    const k=g.kind,j=g.round,t=g.time,q=g.foe,child=h.all[7+j]
    this.sting.count=0
    for(let i=0;i<3;i++){
      const a=this.scorps[i],active=i===j,previous=i<j&&k==='imitate'
      a.root.visible=g.level===3&&g.mode==='play'&&(previous||active&&k!=='dig'&&(k!=='uncover'||t>2.25))
      if(!a.root.visible)continue
      const carried=k==='give'||k==='pluck'&&t>3||k==='lap'||k==='chew'||k==='snuggle'||k==='catch'&&t>1.6
      const free=k==='pin'&&!vulnerable(g)
      a.sting=active&&(k==='uncover'||k==='discover'||k==='pin'||k==='pluck'&&t<2.2)
      a.want.raise=free||a.sting&&k!=='pin'&&k!=='pluck'?1:.38;a.root.scale.setScalar(carried?.62:k==='imitate'?.79:1)
      a.want.wave=free?.92:.18;a.want.flip=+(previous||k==='chew')
      a.speed=active&&k==='chase'?1.6:0
      const loc=a.root.position
      if(previous||k==='imitate'){
        const kit=h.all[7+i].rig.pos,x=kit.x+.09*Math.sin(i*4),z=kit.z+.57+.08*i
        loc.set(x,ground(x,z)+.035,z)
      }else if(carried)loc.copy((k==='lap'||k==='chew'||k==='catch'||k==='snuggle'||j===2?child:h.all[0]).rig.mouth)
      else loc.set(q.x,ground(q.x,q.z)+.025,q.z)
      a.root.rotation.y=carried?g.hero.yaw+1.57:Math.atan2(g.hero.x-loc.x,g.hero.z-loc.z)
      if(k==='pin'&&t%3.2>=1.25&&t%3.2<1.25+dt)a.strike()
      a.update(dt)
      if(a.sting&&a.want.raise>.9)put(this.sting,a.tip.x,a.tip.y,a.tip.z,.048,.056,.048)
      if(k==='pluck'&&t>2.2&&t<2.68){const u=(t-2.2)/.48;put(this.sting,q.x+u*.8,loc.y+.55*Math.sin(u*3.14),q.z,.036,.063,.036,0,u*7)}
    }
    if(this.sting.count)sent(this.sting)
  }
  update(g:Game,h:Herd,dt:number,fr:T.Frustum,cam:T.Vector3){
    const t=g.time,k=g.kind,p=g.hero,q=g.target
    this.t+=dt;this.eagle.mesh.visible=false
    this.wings.count=this.body.count=this.larva.count=this.beetle.count=0
    this.plumage.emissive.setHex(g.locked&&g.watch?0x995718:0)
    this.refuges.visible=g.level===4&&g.mode==='play'
    this.animals.visible=g.level===2&&g.mode==='play'
    if(this.refuges.visible)for(const f of this.hide)f(cam)
    this.scorpions(g,h,dt)
    const mob=g.level===5&&g.mode==='play'&&!marching(g)
    this.warning.visible=mob&&(k==='dodge'||k==='hood'&&t>3)
    if(this.warning.visible){this.warning.position.set(p.x,ground(p.x,p.z+1)+.1,p.z+1);this.warning.scale.set(1.55,1,3.7)}
    this.snake.mesh.visible=mob||g.snake&&(k==='snake'||t<1.8)
    const shade=U.uHawk.value;shade.w=0;U.uShake.value.z=0
    if(k==='flock')for(let i=0;i<9;i++)this.bird(p.x+Math.sin(i)*3+t,ground(p.x,p.z)+2+i*.17+t*.76,p.z+7+i,.83,.36,.78*Math.sin(i+t*13))
    if(k==='gift'&&t<7){const jaw=h.all[t<5.7?1:0].rig.mouth;put(this.larva,jaw.x,jaw.y,jaw.z,.34,.34,.34)}
    if(g.level===4&&g.mode==='play'){
      if(k==='march'||k==='carry'){
        const b=lost[g.round],x=b.x+Math.cos(t*3)*.64,z=b.z+.55*Math.sin(t*3)
        if(g.round===1)put(this.beetle,x,ground(x,z),z,.42,.42,.42,t)
        else this.bird(x,ground(x,z)+.63+.2*Math.cos(6*t),z,t,.105,.9*Math.sin(25*t))
      }
      if(k==='stand')shade.set(p.x+Math.sin(t*2)*5,p.z,.45,.8)
      if(g.round===3){
        const gap=k==='sweep'?1-t*4:Math.max(.8,6-t*1.32)
        const x=p.x-.3,z=p.z-gap
        this.bird(x,ground(x,z)+(k==='sweep'?1.6:2.25+gap*.39),z,0,1.73,.3*Math.sin(t*6),k==='sweep'?1:clamp((4.5-gap)/3))
        shade.set(x,z,0,.95)
      }
    }
    if(k==='birds')for(let i=0;i<9;i++)this.bird(q.x+Math.sin(i*47)*4,g.height+i*.28,q.z+Math.cos(15*i)*3,.9,.32,.71*Math.sin(t*17+i))
    if(k==='sky'&&!g.recover){
      const a=Math.atan2(p.x-q.x,p.z-q.z)+Math.cos(t*.74)*.84
      this.bird(q.x,g.height,q.z,a,1.35,.19*Math.sin(t*3))
      if(g.step===12)shade.set(p.x+Math.sin(t*1.4)*5,p.z-t%2,.28,.75)
    }
    if(g.alarm&&!g.snake){
      const a=g.yaw,v=(t-(g.late?1.25:.65))*12
      const tail=g.actors[6],close=g.late&&g.kind==='flight'
      const x=(close?tail.x:p.x)+Math.sin(a)*v,z=(close?tail.z:p.z)+Math.cos(a)*v
      this.bird(x,ground(x,z)+3.9+Math.abs(v)*.35,z,a,1.6,.21*Math.sin(7*t),clamp(1.2-Math.abs(v)*.12))
      shade.set(x,z,a,.84)
    }
    if(this.snake.mesh.visible){
      const b=mob?g.foe:k==='snake'?q:this.snake.pos
      this.bounds.center.set(b.x,ground(b.x,b.z)+1,b.z)
      this.snake.mesh.visible=fr.intersectsSphere(this.bounds)
    }
    if(k==='gust')U.uShake.value.set(p.x+15-t*3,p.z+3,2.6,4)
    if(mob&&this.snake.mesh.visible){
      const c=this.snake,f=g.foe,dx=f.x-c.pos.x,dz=f.z-c.pos.z,d=Math.hypot(dx,dz)
      const push=k==='leap'||k==='highest'||k==='counter'
      if(d>3)c.place(f.x,f.z,Math.PI)
      else if(d>.001)c.yaw=Math.atan2(dx,dz)+(push?Math.PI:0)
      else if(k!=='retreat')c.yaw=Math.atan2(p.x-c.pos.x,p.z-c.pos.z)
      c.speed=d>3?0:Math.min(6,d/dt)*(push?-1:1)
      c.want.hood=k==='retreat'?0:k==='call'?.17:1;c.want.rear=k==='retreat'?0:k==='call'?.24:k==='hood'||k==='dodge'?1:.82
      c.want.strike=k==='dodge'?clamp((t-2.9)/.3):k==='counter'?clamp(1-t/.48):0
      c.lookAt(k==='retreat'?null:this.gaze.set(p.x,ground(p.x,p.z)+.7,p.z))
      c.update(dt,ground)
    }else if(this.snake.mesh.visible){
      this.snake.want.strike=0
      const c=this.snake,x=q.x,z=q.z,bro=g.actors[6]
      if(k==='snake'){
        const dx=x-c.pos.x,dz=z-c.pos.z,d=Math.sqrt(dx*dx+dz*dz)
        if(d>2||t<dt)c.place(x,z,-.94)
        else if(d>.001)c.yaw=Math.atan2(dx,dz)
        c.speed=Math.min(3.5,d/dt)
        c.want.rear=clamp((t-6)/6);c.want.hood=clamp((t-7)/5)
      }else{c.speed=-2.6;c.want.hood=1;c.want.rear=1}
      c.lookAt(this.gaze.set(bro.x,ground(bro.x,bro.z)+.55,bro.z))
      c.update(dt,ground)
      U.uShake.value.set(c.head.x,c.head.z,1,2)
    }
    if(k==='pounce'||k==='unearth'&&t>1.09||k==='bite'&&t<.4){
      const x=k==='unearth'?meals[1].x:k==='bite'?p.x:q.x,z=k==='unearth'?meals[1].z:k==='bite'?p.z:q.z,y=ground(x,z)+.15
      put(this.beetle,x,y-.15,z,.5,.5,.5,-t*1.26)
    }
    if((k==='eat'||k==='share')&&t>=1.2){
      for(let j=0;j<(k==='share'?2:1);j++){
        const u=t-1.2-j*.45;if(u<0||u>1.3)continue
        const a=h.all[j?6:0].rig.mouth,f=clamp((u-.19)*2.3),b=meals[j?2:0]
        const r=.36*(1-clamp((u-.8)*2))
        put(this.larva,b.x+(a.x-b.x)*f,ground(b.x,b.z)*(1-f)+a.y*f+Math.sin(f*Math.PI)*.12,b.z+(a.z-b.z)*f,r,r,r)
      }
    }
    for(const m of this.moving)if(m.count)sent(m)
  }
}
