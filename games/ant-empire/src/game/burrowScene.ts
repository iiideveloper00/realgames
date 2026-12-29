import * as T from 'three'
import { AntBody,BODY_H } from '../ants/rig'
import { AntRenderer } from '../ants/render'
import { V,clamp,lerp,rng,smooth } from '../core/math'
import { brood } from '../nest/nestview'
import { M,U,previews,sharpen,slot } from '../world/materials'
import { SKIES } from '../world/skies'
import { later } from '../core/later'
import { EYE,type Engine } from '../render/engine'
import { send } from '../render/batch'
import { W, type Flood } from './flood'
import { wall,planting,boulder,Relief,depth } from './burrowWall'
import { BurrowWater } from './burrowWater'

export interface Grain {x:number;y:number;dx:number;dy:number;life:number;blue:boolean}
const assets=['soil','soil_n','rock','rock_n','bark','bark_n','blade','moss','pano']
const matrix=new T.Matrix4(),rot=new T.Quaternion(),size=V(),pos=V()
const rootTurn=new T.Euler()
const facing=V(),old=V(),next=V(),prev=V(),across=V()
const warm=new T.Color(0xffd998),cool=new T.Color(0xcfe6ff)
// 蟻室內錯開長腹與幼蟲。最後一席留給蟻后，朝向隨洞口左右翻轉。
const seats=[[3.9,.45,2.08],[.6,2.12,-.36],[-3.25,1.56,-.54],[-3.94,-.85,1.36],[2.85,-1.95,2.87],[-1.55,-2.31,.27],[.56,-.35,2.97]]

// 取格心的局部加權平均，直角處先轉頭，避免每過一格就左右擺動。
function route(out:T.Vector3,path:number[],at:number) {
  out.set(0,0,0)
  const k=Math.floor(at)
  for(let j=-2;j<=2;j++) {
    const a=path[clamp(k+j,0,path.length-1)],b=path[clamp(k+j+1,0,path.length-1)], w=(3-Math.abs(j))/9
    out.x+=lerp(a%W,b%W,at-k)*w
    out.y-=lerp(Math.floor(a/W),Math.floor(b/W),at-k)*w
  }
}

export class BurrowScene {
  readonly scene=new T.Scene()
  readonly cam=Object.assign(new T.OrthographicCamera(-1,1,1,-1,.1,100),{aspect:1})
  private group=new T.Group()
  private ants=new AntRenderer(this.scene,[1,1,7,1])
  private bodies=Array.from({length:7},()=>new AntBody())
  private larvae=brood(7)
  private field=new Relief()
  private rooms=new T.Vector4()
  private rocks=[4,5,6,7].map(boulder)
  private shade=[new T.Vector4(),new T.Vector4()]
  private shadows=Array.from({length:7},()=>new T.Vector4(-200,-200,1,0))
  private water=new BurrowWater(this.group)
  private stones=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({
    map:slot('rock').value,normalMap:slot('rock_n').value,roughness:.85
  }),272)
  private roots=new T.InstancedMesh(new T.CylinderGeometry(.06,1,1,5,3,true),M.bark,156)
  private timbers=new T.InstancedMesh(new T.CylinderGeometry(.14,.19,2.45,7),M.bark,120)
  private key=new T.DirectionalLight(0xffdfb0,3.5)
  private window=new T.PointLight(0xffbd79,55,15,1.8)
  private stage=-1; private version=-1; private time=0
  private floorCount=0
  private random=rng(47)
  constructor(private engine:Engine,private sim:Flood) {
    const scene=this.scene
    scene.environment=engine.scene.environment; scene.environmentIntensity=.57
    scene.fog=new T.FogExp2(new T.Color(...SKIES.rain.fog),SKIES.rain.fd)
    scene.background=new T.Color(0x26313a)
    this.key.position.set(-20,42,48)
    for(const light of [this.key,this.window]) {light.layers.enable(EYE); scene.add(light)}
    this.cam.position.z=40
    this.group.add(wall(this.field,this.rooms,this.shade,this.shadows),...planting(),...this.rocks.map(r=>r.mesh),this.stones,this.roots,this.timbers,this.larvae)
    for(const m of [this.stones,this.roots,this.timbers,this.larvae]) { m.frustumCulled=false; m.count=0 }
    const root=this.roots.geometry.attributes.position
    for(let i=0;i<root.count;i++)root.setX(i,root.getX(i)+.63*Math.sin(8*root.getY(i)+.8))
    this.roots.geometry.computeVertexNormals()
    const color=new T.Color()
    for(let i=0;i<272;i++) this.stones.setColorAt(i,color.setRGB(.64,.42,.27).multiplyScalar(.6+this.random()*1.6))
    scene.add(this.group)
  }
  async prepare() {
    const e=this.engine
    await previews(assets)
    // 縮圖和 KTX2 都使用原材質的插槽。碎石的內建 map 也要跟著換。
    this.stones.material.map=slot('rock').value; this.stones.material.normalMap=slot('rock_n').value
    this.carve()
    const put=(o:T.Object3D)=>e.adopt(o,true,this.scene)
    await Promise.all([put(this.group),this.ants.sets[1].want(true,put),this.ants.sets[2].want(true,put)])
    if(typeof e.r.initTexture==='function') void sharpen(e.r,assets,()=>later.slot())
  }
  private carve() {
    const s=this.sim
    if(this.stage!==s.stage) {
      this.rooms.set(s.home[0],-s.home[1],s.start[0],-s.start[1])
      this.window.position.set(s.home[0]-1,-s.home[1]+2,1.4)
      this.rocks.forEach(r=>r.place(s))
      this.shade.forEach((v,i)=>{
        const rock=s.rocks[i]
        if(rock) v.set(rock[0],-rock[1],1/rock[2],1/rock[3])
        else v.set(-200,-200,1,1)
      })
      this.stage=s.stage
    }
    this.field.carve(s.open); this.version=s.version
    const random=rng(814+s.seed+s.stage)
    this.floorCount=0
    const scatter=(x:number,y:number,r:number)=>{
      const d=this.field.at(x,y), angle=random()*6.28
      if(d>.6||this.floorCount>=182) return
      matrix.makeRotationZ(angle).scale(size.set(r*1.35,r*.82,r)).setPosition(x,-y,.04-depth*d)
      this.stones.setMatrixAt(this.floorCount++,matrix)
    }
    // 採樣洞頂與兩側的切面。根的粗端埋入表土，細端沿斷面垂入洞內。
    this.roots.count=0
    for(let j=1;j<36;j++)for(let i=1;i<W-1;i++){
      const d=this.field.at(i,j)
      if(d<.08||d>.57)continue
      if(this.floorCount<76&&random()<.32)scatter(i,j,.09+random()**2*.38)
      if(this.roots.count>=154||random()>.34||this.field.at(i,j+1)<d+.2)continue
      const h=.47+random()**2*1.86, w=.046+random()*.093
      for(let k=0;k<2;k++){
        const len=h*(k?.56:1)
        rot.setFromEuler(rootTurn.set(.52+random()*.6,random()*.3,Math.PI+random()*1.1-.55))
        pos.set(0,len*.5,0).applyQuaternion(rot)
        pos.x+=i;pos.y-=j;pos.z+=.09-depth*d
        this.roots.setMatrixAt(this.roots.count++,matrix.compose(pos,rot,size.set(w,len,w)))
      }
    }
    send(this.roots.instanceMatrix,this.roots.count)
    for(let i=0;i<98;i++) scatter(random()*86-3,random()*39,.08+random()**3*.5)
    for(const [x,y,w,h] of s.rocks) for(let i=0;i<22;i++) {
      const a=random()*3.14
      scatter(x+(w+.33)*Math.cos(a),y+h*Math.sin(a),.14+random()*.56)
    }
    send(this.stones.instanceMatrix,this.floorCount)
    this.timbers.count=0
    for(const k of s.braced) if(s.open[k] && k%4===0 && Math.floor(k/W)%3===0 && this.timbers.count<120) {
      const x=k%W,y=-Math.floor(k/W)
      this.timbers.setMatrixAt(this.timbers.count++,matrix.makeRotationZ(-.14).setPosition(x-.91,y,-1.65))
      this.timbers.setMatrixAt(this.timbers.count++,matrix.makeRotationZ(1.5).setPosition(x,y+1.1,-1.6))
    }
    send(this.timbers.instanceMatrix,this.timbers.count)
  }
  private march(dt:number,calm:number) {
    const s=this.sim, face=Math.sign(s.home[0]-s.start[0])
    this.ants.begin()
    this.larvae.count=0
    for(let i=0;i<s.count;i++) {
      const a=this.bodies[i], queen=s.queen && i===s.count-1
      a.flat=true; a.feel=1.18; a.headS=queen?.92:1; a.gasterS=queen?2.05:1
      a.hero=queen?1:.92; a.tint.setScalar(queen?1.75:2.1)
      const f=clamp(s.march-i*.13,0,1), k=f*(s.route.length-1)
      old.copy(a.c)
      const room=f>.5?s.home:s.start
      const [u,v,angle]=seats[i], rx=room[0]+face*u, ry=-room[1]+v
      const rest=1-smooth(0,.085,Math.min(f,1-f))
      a.s=(queen?.7:.58)-.115*rest
      if(f>0&&f<1&&s.route.length) {
        route(a.c,s.route,k); route(prev,s.route,k-1.6); route(next,s.route,k+1.6)
        facing.subVectors(next,prev).normalize()
        a.c.x=lerp(a.c.x,rx,rest); a.c.y=lerp(a.c.y,ry,rest)
      } else {a.c.set(rx,ry,0); facing.set(face,0,0)}
      if(rest) {
        const yaw=angle+.14*Math.sin(a.t*1.6)
        facing.lerp(next.set(face*Math.cos(yaw),Math.sin(yaw),0),rest).normalize()
      }
      const offset=queen?.84:.36, scale=queen?.59:1
      this.shadows[i].set(a.c.x-offset*facing.x+.12,a.c.y-offset*facing.y-.24,facing.x*scale,facing.y*scale)
      a.f.copy(facing)
      // 三角步態在後壁的局部切平面上解算。身體到落腳面的距離與地表相同。
      const x=a.c.x,y=-a.c.y,d=this.field.at(x,y)
      a.n.set((this.field.at(x+.4,y)-this.field.at(x-.4,y))*depth,
              (this.field.at(x,y-.4)-this.field.at(x,y+.4))*depth,.8).normalize()
      a.f.addScaledVector(a.n,-a.n.dot(a.f)).normalize()
      a.c.z=-depth*d; a.c.addScaledVector(a.n,BODY_H*a.s+.05)
      a.vel.subVectors(a.c,old).multiplyScalar(dt?1/dt:0).clampLength(0,7)
      if(!dt||old.distanceToSquared(a.c)>1.5) a.snap()
      else {a.basis(); a.gait(dt)}
      this.ants.push(a,queen||(!s.queen&&calm>.45&&i===1)?1:2)
      if(!queen) {
        across.crossVectors(a.f,a.n)
        pos.copy(a.c).addScaledVector(a.f,2.65*a.s).addScaledVector(a.n,.25)
        rot.setFromRotationMatrix(matrix.makeBasis(a.f,a.n,across))
        this.larvae.setMatrixAt(this.larvae.count++,matrix.compose(pos,rot,size.set(.36,.38,.97)))
      }
    }
    this.ants.end(false); send(this.larvae.instanceMatrix,this.larvae.count)
  }
  private particles(list:Grain[],t:number,calm:number) {
    const s=this.sim, drops=this.water.spray
    let count=0, dirt=this.floorCount
    for(const p of list) {
      const r=Math.min(.22,p.life*.95)
      matrix.makeRotationZ(p.life*13).scale(size.set(r,r*.76,r)).setPosition(p.x,-p.y,1+p.life)
      if(p.blue) drops.setMatrixAt(count++,matrix)
      else this.stones.setMatrixAt(dirt++,matrix)
    }
    this.stones.count=dirt
    if(dirt>this.floorCount) {
      const a=this.stones.instanceMatrix
      a.addUpdateRange(this.floorCount*16,(dirt-this.floorCount)*16)
      a.needsUpdate=true
    }
    const splash=(x:number,y:number,z:number,r:number,stretch:number)=>{
      if(count<128) drops.setMatrixAt(count++,matrix.makeScale(r,r*stretch,r).setPosition(x,-y,z))
    }
    for(const a of s.springs) if(s.march>=a.opens) {
      for(let i=0;i<7;i++) {
        const u=(i*.41+t*1.8)%1
        splash(a.from[0]+Math.cos(i*9)*u*2.4,a.from[1]-4.6*u*(1-u),-1.6,.11+.14*(1-u),1.3)
      }
    }
    // 水道中往下的格段有懸滴，重力加速，落底時收扁。
    for(const a of s.springs)if(s.march>=a.opens){
      const n=Math.min(a.path.length,Math.ceil(a.front))
      for(let j=1;j<n&&count<32;j+=3){
        const k=a.path[j]
        if(k-a.path[j-1]!==W)continue
        const u=(t*1.56+j*.37)%1
        splash(k%W+.48*Math.sin(j),Math.floor(k/W)-.93+1.74*u*u,-2.37,.13,1+u*2)
      }
    }
    if(s.hard) for(let i=0;i<50;i++) {
      const u=(t*1.46+i*.433)%1,x=(i*13.71+t*6)%96-8
      const h=(s.flood?1.1+Math.sin(i*7)*.7:.3)*(1-.7*calm)
      splash(x,s.tide-4*h*u*(1-u)+.24,5.5,.08+.16*(1-u),1+u*.45)
    }
    // 洪峰撞上空巢時，兩側噴起水柱。用水位決定撞擊點，續玩仍在同一刻。
    const hit=(s.start[1]+3-s.tide)/6
    if(s.hard&&s.flood&&hit>0&&hit<1.4) for(let i=0;i<42;i++) {
      const u=hit-i%7*.057
      if(u<=0||u>=1) continue
      const x=s.start[0]+(i%2?1:-1)*(1.8+u*(3+i%6))
      splash(x,s.tide-(14+i%9)*u*(1-u),5.7,(1-u)*.27+.06,2.1-u)
    }
    drops.count=count; send(drops.instanceMatrix,count)
  }
  render(t:number,shake:number,particles:Grain[],left:number,top:number,sx:number,sy:number,width:number,height:number) {
    const s=this.sim, f=s.flood, calm=smooth(3.2,6.2,f), dt=Math.min(.05,t-this.time)
    this.time=t
    if(s.version!==this.version) this.carve()
    this.stones.material.map=slot('rock').value; this.stones.material.normalMap=slot('rock_n').value
    U.uTime.value=t
    this.water.update(s,t,calm); this.march(dt,calm); this.particles(particles,t,calm)
    const cam=this.cam, z=1+2.56*calm, w=width/sx/z,h=height/sy/z
    const impact=s.hard&&f?Math.exp(-((s.tide-s.start[1])**2)*.21):0
    cam.left=-w/2; cam.right=w/2; cam.top=h/2; cam.bottom=-h/2; cam.aspect=width/height
    cam.position.x=lerp((width/2-left)/sx,s.home[0],calm)+impact*.13*Math.sin(t*28)
    // 操作期間正對格心，洪峰後才從上方斜看，繞著後壁上的育嬰室推近。
    cam.rotation.x=-calm*.225
    cam.position.y=-lerp((height/2-top)/sy,s.home[1]+.75,calm)+(shake*.44+impact*.26)*Math.sin(t*43)
      -(cam.position.z+depth)*Math.tan(cam.rotation.x)
    cam.updateProjectionMatrix()
    this.key.color.copy(cool).lerp(warm,.34+.66*calm)
    this.key.intensity=3.3+calm*.62+Math.max(0,shake-.27)*4
    this.window.intensity=62+calm*19+Math.sin(t*1.6)*2
    this.engine.post.storm=.34*(1-calm)
    this.engine.post.render(this.scene,cam,false)
  }
  dispose() {
    this.field.map.dispose(); this.water.mask.dispose()
    const shared=new Set(Object.values(M))
    this.scene.traverse(o=>{
      if(o instanceof T.Mesh) {
        o.geometry.dispose()
        if(!shared.has(o.material)) o.material.dispose()
        if(o instanceof T.InstancedMesh) o.dispose()
        o.customDepthMaterial?.dispose()
      }
    })
    for(const b of [...this.ants.sets,this.ants.ghosts]) b.tex.dispose()
    this.scene.clear()
  }
}
