import * as T from 'three'
import type { GameState, Flower } from '../game/contract'
import { groundY } from '../game/field'
import { batch,flush,upload,mat,put,rot,scale,Surface,tau,up,v } from './surface'
import { core,corolla,diskFlower,floret,kinds } from './corolla'
import type { SplashSites } from './weather'

type Batch=ReturnType<typeof batch>
type Work=Array<()=>void>
const spin=new T.Quaternion(), side=new T.Vector3(1,0,0), ball=new T.Sphere()
const offset=new T.Matrix4()
const point=new T.Vector3()
const max=128

function fuzz(){
  const g=new Surface()
  for(let j=0;j<102;j++){
    const a=j*2.399963,y=(j%37)*.46
    g.grid(1,1,9,(u,t,p)=>{
      const w=(u-.5)*.014*(1-t)
      p.set(.11*t,w+y+.071*t,0)
      p.applyAxisAngle(up,a)
      p.x+=.17*Math.cos(a);p.z-=.17*Math.sin(a)
    })
  }
  return g.geometry()
}

function stalk(){
  const g=new Surface()
  g.grid(7,5,2,(u,t,p)=>{
    const r=1-.32*t
    p.set(Math.cos(tau*u)*r,t,Math.sin(tau*u)*r)
  })
  return g.geometry()
}
function leaf() {
  const g=new Surface()
  g.grid(4,5,1,(u,t,p)=>{
    const x=(u-.5)*2
    p.set(.26*x*Math.sin(t*Math.PI)**.73,.46*t-.62*t*t+.077*Math.abs(x),t)
  })
  return g.geometry()
}

// 只在最接近的一朵長出立體管花，旋角與半徑分別決定螺旋和等面積密度。
function florets(mesh:Batch,tubes:Batch,buds:Batch,f:Flower,honey:number,pose:T.Matrix4) {
  const kind=f.kind==='daisy'?0:2,n=kind===0?172:412,r=core[kind]
  for(let j=0;j<n;j++){
    const a=j*2.39996323,d=Math.sqrt((j+.25)/n),w=r/Math.sqrt(n)*1.03
    const closed=kind===2 && d<.54+.045*Math.cos(7*a)
    const h=kind===0?.025+.011*Math.sin(23*a)+.014*d:
      (closed?.038:.064)+.009*Math.sin(23*a)+.006*Math.cos(17*a)
    point.set(Math.sin(a)*r*d,-.039-.096*d*d,Math.cos(a)*r*d)
    rot.setFromAxisAngle(up,a)
    mat.compose(point,rot,scale.set(w,h,w)).premultiply(pose)
    put(kind===0?mesh:closed?buds:tubes,mat,kind,closed?0:honey,.41+.58*d)
  }
}
const petalAxis=new T.Quaternion()
function align(f:Flower,m:T.Matrix4) {
  // 鐘的局部 +Z 是伸長的下唇，必須始終朝下。
  if(f.kind==='foxglove') {
    rot.setFromAxisAngle(up,Math.atan2(f.n.x,f.n.z)).multiply(spin.setFromAxisAngle(side,Math.acos(f.n.y)))
    m.compose(f.p,rot,scale.set(f.r,6.55/3.42,f.r))
  }else{
    petalAxis.setFromUnitVectors(up,f.n).multiply(spin.setFromAxisAngle(up,f.seed*tau))
    // 同種花共用一份頂點，單株的長寬和捲翹起伏仍由種子決定，投影也跟著變。
    const aspect=.94+.12*f.seed
    m.compose(f.p,petalAxis,scale.set(f.r*aspect,f.r*(.82+.36*f.seed),f.r/aspect))
  }
}
function stemFor(f:Flower,foot:T.Vector3,stems:Batch,leaves:Batch,detail:boolean) {
  const bell=f.kind==='foxglove',big=f.kind==='sunflower'
  foot.copy(f.p).addScaledVector(f.n,bell?-6.2:-f.r*.16)
  const y=groundY(foot.x,foot.z), h=bell?f.h*2:foot.y-y
  foot.y=y-.82
  const width=big?1.04:bell?.52:.18
  mat.makeScale(width,h+1,width).setPosition(foot)
  put(stems,mat,0,f.seed,0)
  const n=detail?7:3
  for(let i=0;i<n;i++) {
    const a=f.seed*tau+2.4*i,d=(big?28:bell?16:9)*(1-i*.053)
    v.copy(foot);v.y+=h*(.055+i/n*(bell?.38:.71))
    mat.compose(v,rot.setFromAxisAngle(up,a),scale.setScalar(d))
    put(leaves,mat,0,f.seed,0)
  }
}
function tower(o:Batch,foot:T.Vector3,h:number,seed:number) {
  // 正面的四個開口交給模擬的 Flower；低處的其餘鐘偏到塔背面，讓進入路徑留空。
  for(let j=0;j<21;j++){
    const a=Math.atan2(foot.x,foot.z)+(j<12?Math.sin(j*2.4+seed)*1.46:j*2.4)
    const d=1-j*.032, l=5.84*d
    rot.setFromAxisAngle(up,a).multiply(spin.setFromAxisAngle(side,1.96+.09*Math.sin(j)))
    v.set(0,l,0).applyQuaternion(rot).add(foot)
    v.y+=h*(.431+j*.0278)
    mat.compose(v,rot,scale.set(1.86*d,l/3.42,1.86*d))
    put(o,mat,3,0,seed)
  }
}

function halos(scene:T.Scene) {
  const pos=new T.BufferAttribute(new Float32Array(max*3),3)
  const power=new T.BufferAttribute(new Float32Array(max*2),2)
  const g=new T.BufferGeometry().setAttribute('position',pos).setAttribute('power',power)
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`attribute vec2 power; varying float glow;
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        float d=max(1.,-p.z);
        gl_PointSize=clamp(1050.*power.x/d,1.,220.);
        glow=power.y*(.15+.24*smoothstep(20.,160.,d))*(1.-smoothstep(330.,940.,d));
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`varying float glow;
      void main(){vec2 p=gl_PointCoord-.5;gl_FragColor=vec4(1.65,.78,.116,glow*exp(-22.*dot(p,p)));}`
  })
  const mesh=new T.Points(g,m)
  mesh.frustumCulled=false
  scene.add(mesh)
  return {g,pos,power}
}

export function flowers(scene:T.Scene,green:T.Material,petal:T.Material,jobs:Work){
  const close:Batch[]=[], far:Batch[]=[], all:Batch[]=[]
  const stalks=batch(stalk(),green,max,scene), leaves=batch(leaf(),green,max*7,scene)
  const rods=batch(floret(),petal,480,scene,true), glow=halos(scene)
  const tubes=batch(diskFlower(false),petal,364,scene,true)
  const buds=batch(diskFlower(true),petal,150,scene,true)
  const diskPose=new T.Matrix4()
  let diskKind=-1
  function updateDisk(f:Flower,k:number,h:number){
    // 花蕊相對花盤不會動。換花或姿勢改變才重排，採蜜只改開花部分的亮度。
    if(k!==diskKind || !diskPose.equals(offset)){
      diskKind=k
      diskPose.copy(offset)
      rods.count=tubes.count=buds.count=0
      florets(rods,tubes,buds,f,h,offset)
      flush(rods);flush(tubes);flush(buds)
      return
    }
    const open=k===0?rods:tubes, color=open.instanceColor!
    if(color.getY(0)!==h){
      for(let i=0;i<open.count;i++)color.setY(i,h)
      upload(color,open.count)
    }
    open.visible=true
    buds.visible=k===2
  }
  const hairs=batch(fuzz(),green,1,scene)
  const levels=new Float32Array(max).fill(-1), references:(Flower|undefined)[]=new Array(max)
  const foot=new T.Vector3(), frustum=new T.Frustum(), vp=new T.Matrix4()
  function add(k:number){
    far[k]=batch(corolla(k,false),petal,k===3?max*7:max,scene)
    all.push(far[k])
  }
  function hero(k:number){
    close[k]=batch(corolla(k,true),petal,1,scene,true)
    all.push(close[k])
  }
  add(0);hero(0)
  for(let k=1;k<4;k++){ jobs.push(()=>add(k),()=>hero(k)) }
  all.push(stalks,leaves,hairs)
  return (s:GameState,dt:number,cam:T.PerspectiveCamera,hits:SplashSites)=>{
    const flowers=s.flowers, n=Math.min(max,flowers.length)
    for(let j=0;j<all.length;j++) all[j].count=0
    rods.visible=tubes.visible=buds.visible=false
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    let nearest=-1,min=Infinity,lit=0
    let posStart=max,posEnd=0,powerStart=max,powerEnd=0
    const {pos,power}=glow
    for(let j=0;j<n;j++){
      const f=flowers[j],d=cam.position.distanceTo(f.p)
      if(references[j]!==f){levels[j]=f.nectar;references[j]=f}
      levels[j]+=T.MathUtils.clamp(f.nectar-levels[j],-dt/.59,dt/.32)
      const k=kinds.indexOf(f.kind)
      if(s.swarm.on || !close[k] || d>Math.max(24,3.8*f.r)) continue
      ball.center.copy(f.p);ball.radius=f.r+(k===3?7:0)
      if(d<min && frustum.intersectsSphere(ball)){nearest=j;min=d}
    }
    let bells=0
    for(let j=0;j<n;j++){
      const f=flowers[j],k=kinds.indexOf(f.kind), d=cam.position.distanceTo(f.p)
      // field.plant 每塔的四個鐘連續排列，不能用高度比猜下一座塔。
      const first=k!==3 || bells++%4===0
      if(!far[k] || d>(s.swarm.on?240:2100))continue
      const h=levels[j]
      ball.center.copy(f.p)
      if(k!==3)ball.center.y-=f.h*.5
      ball.radius=f.h*(k===3?1.1:.5)+f.r+7
      if(first && frustum.intersectsSphere(ball)) {
        stemFor(f,foot,stalks,leaves,d<250)
        if(k===3 && d<850) tower(far[k],foot,f.h*2,f.seed)
      }
      ball.center.copy(f.p);ball.radius=f.r+(k===3?7:0)
      if(!frustum.intersectsSphere(ball))continue
      align(f,offset)
      const hero=j===nearest
      if(hero && k!==3){
        v.copy(f.p).addScaledVector(f.n,-f.r*.16)
        v.y-=17
        const w=k===2?4.38:.81
        put(hairs,mat.makeScale(w,1,w).setPosition(v),0,0,0)
      }
      const head=hero?close[k]:far[k]
      put(head,offset,k,h,f.seed)
      if(s.weather.rain>.001 && d<110 && k!==3){
        // 取前面幾片花瓣的頂點，套用實際旋角和長寬，斜花盤也能對齊。
        const petals=head.geometry.attributes.position
        for(let i=0;i<4;i++){
          const index=Math.floor(petals.count*(.034+i*.084+f.seed*.023))
          hits.add(v.fromBufferAttribute(petals,index).applyMatrix4(offset))
        }
      }
      if(hero && (k===0 || k===2))updateDisk(f,k,h)
      if(h>.001) {
        v.copy(f.p).addScaledVector(f.n,.11*f.r)
        // 按實際繪製順序比對，花進出視野時也能更新移位的光點。
        if(pos.getX(lit)!==Math.fround(v.x) || pos.getY(lit)!==Math.fround(v.y) || pos.getZ(lit)!==Math.fround(v.z)){
          pos.setXYZ(lit,v.x,v.y,v.z)
          posStart=Math.min(posStart,lit);posEnd=lit+1
        }
        if(power.getX(lit)!==Math.fround(f.r) || power.getY(lit)!==h){
          power.setXY(lit,f.r,h)
          powerStart=Math.min(powerStart,lit);powerEnd=lit+1
        }
        lit++
      }
    }
    glow.g.setDrawRange(0,lit)
    if(posEnd>posStart)upload(pos,posEnd-posStart,posStart)
    if(powerEnd>powerStart)upload(power,powerEnd-powerStart,powerStart)
    for(let j=0;j<all.length;j++)flush(all[j])
  }
}

