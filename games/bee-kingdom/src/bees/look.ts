import { loadMaterials } from '../world/tex'
import * as T from 'three'
import { COLS,ROWS,cellX,cellY,type GameState } from '../game/contract'
import { rng } from '../game/field'
import { Post,QUALITY } from '../render/post'
import { makeHive } from '../hive/hive'
import { HeroBee } from './hero'
import { CrowdView } from './crowd'
import { SwarmView } from './swarm'
import { Hornet } from './hornet'
import { Queen,flightBody } from './queen'
import { V,output } from './mesh'

// 獨立預覽不載入模擬、主迴圈與任何存檔。
const query=new URLSearchParams(location.search),v=query.get('v')??'hero'
const flower=(['daisy','sunflower','poppy','foxglove'] as const).find(kind=>kind===query.get('flower'))
const r=new T.WebGLRenderer({antialias:true})
const post=new Post(r)
post.setQuality(QUALITY.mid)
document.body.appendChild(r.domElement)
const cam=new T.PerspectiveCamera(38,1,.025,520)
function resize(){
  post.resize();cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
}
resize();addEventListener('resize',resize)
const F=(n=1)=>new Float32Array(200*n),rand=rng(359)
const b=flightBody(),size=COLS*ROWS
const sunlight=V(-.4,.8,.5).normalize()
const s:GameState={
  level:'first',place:'hive',phase:'play',time:0,veil:0,bee:b,flowers:[],target:null,
  crowd:{cap:200,n:0,pos:F(3),quat:F(4),wing:F(),pollen:F(),waggle:F(),stride:F(),scale:F().fill(1),seed:F().map(()=>rand()),heat:F()},
  queen:{on:v==='queen',p:V(),q:new T.Quaternion()},
  hornet:{on:v==='hornet'||v==='ball',p:V(),q:new T.Quaternion(),mode:v==='ball'?'balled':'hover',t:0,heat:0},
  swarm:{on:v==='swarm'||v==='hang',count:3000,origin:V(-45,-6,-6),hang:V(0,7,0),
    path:Array.from({length:81},(_,i)=>V(i-45,5*Math.sin(i*.064)-3,7*Math.sin(i*.1))),
    spread:8,length:63,pour:1,head:69,gather:v==='hang'?1:0},
  weather:{day:.3,sun:0,wind:0,storm:0,rain:0,heat:v==='hot'||v==='fan'?.94:0},
  colony:{bees:600,sheets:3,kind:new Uint8Array(size),fill:new Float32Array(size),tint:new Float32Array(size),version:0,days:0,hatched:0},
  dance:{on:v==='dance',center:V(),length:4,angle:.56,run:0,phase:'run',ring:0,lap:0,laps:4,grade:1,recruits:0},
  airflow:{on:v==='fan'||v==='hot',from:V(0,-1.4,0),to:V(1.3,2.72,0),k:.96},
  coach:{kind:'tap',show:false,nudge:false,helping:false,x:0,y:0},cam:{p:V(),look:V(),fov:38,focus:4},
  drops:{n:0,pos:F()},path:{n:0,pts:F()},steps:[],step:0,events:[],stars:0,
  actionReady:false,action:null,beat:{on:false,count:0,total:0,ring:0}
}
for(let i=0;i<size;i++){
  const row=Math.floor(i/COLS),x=cellX(i%COLS,row),y=cellY(row)
  if(Math.hypot(x*1.19,Math.min(0,y-5))>12+.18*rand())continue
  const ring=Math.hypot(x-2,y-2),k=rand()
  s.colony.kind[i]=v==='brood'?5+Math.floor(3*k):ring<2.59?5+Math.floor(3*k):ring<3.28?4:k<.14?1:k<.56?2:3
  s.colony.fill[i]=.44+.5*rand();s.colony.tint[i]=rand()
}
const inside=['walk','hive','hot','dance','fan','brood'].includes(v)
if(!inside)sunlight.set(Math.sin(s.weather.sun),.68,-Math.cos(s.weather.sun)).normalize()
const hive=inside?makeHive(r,s):null,scene=hive?.scene??new T.Scene()
const hero=new HeroBee(),crowd=new CrowdView(),queen=new Queen(),hornet=new Hornet(),swarm=new SwarmView()
const c=s.crowd,axis=V(0,1,0),q=new T.Quaternion(),e=new T.Euler()
if(inside||v==='hero'||v==='collect')scene.add(hero.group)
scene.add(crowd.group,queen.group,hornet.group,swarm.group)
if(!inside){
  const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthTest:false,depthWrite:false,uniforms:{gold:{value:+s.swarm.on}},
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99,1.);}`,
    fragmentShader:`varying vec2 v;uniform float gold;void main(){
      vec2 p=(v-vec2(.68,.79))*vec2(1.8,1.);
      vec3 c=mix(vec3(.016,.048,.012),vec3(.43,.57,.38),v.y);
      c=mix(c,mix(vec3(.16,.047,.023),vec3(1.47,.61,.21),v.y),gold);
      c+=vec3(1.74,1.37,.73)*exp(-6.*dot(p,p));
      for(int i=1;i<19;i++){
        float k=float(i);
        vec2 a=vec2(sin(k*32.1),cos(k*72.))*vec2(.88,.55);
        c+=vec3(.16,.14,.061)*(1.-smoothstep(.027,.108,length(p-a)));
      }
      gl_FragColor=vec4(c,1.);
    ${output}`}))
  bg.frustumCulled=false;bg.renderOrder=-100;scene.add(bg)
}
cam.position.set(2.49,1.17,-1.93)
if(inside){
  b.wing=0;b.q.setFromEuler(e.set(Math.PI/2,0,-.56,'ZXY'))
  b.mode=v==='dance'?'dance':v==='fan'||v==='hot'?'fan':v==='walk'?'walk':'rest'
  cam.position.set(.64,-.82,v==='brood'?3.6:v==='walk'?4.7:v==='hive'?21:10.4)
  if(v==='fan'||v==='hot')b.p.copy(s.airflow.from)
  if(v==='brood')b.p.x=-1.54
}else if(v==='collect'){
  b.mode='collect';b.wing=.12
  const head=new T.Mesh(new T.SphereGeometry(2.4,48,28),new T.MeshStandardMaterial({color:0xd4870a}))
  head.position.y=-2.4;scene.add(head,new T.HemisphereLight(0xffefcf,0x853715,2))
  const florets=new T.InstancedMesh(new T.IcosahedronGeometry(.065),new T.MeshStandardMaterial({color:0xffc833}),960)
  const m=new T.Matrix4()
  for(let i=0;i<960;i++){
    const rad=Math.sqrt(i)*.059,a=i*2.39996
    florets.setMatrixAt(i,m.makeTranslation(rad*Math.cos(a),Math.sqrt(5.76-rad*rad)-2.4+rand()*.05,rad*Math.sin(a)))
  }
  scene.add(florets);cam.position.set(2.21,1.45,-1.71)
}else if(v==='queen')cam.position.multiplyScalar(1.32)
else if(v==='hornet')cam.position.multiplyScalar(2.83)
else if(v==='crowd')cam.position.set(3,2.6,-10)
else if(v==='ball')cam.position.set(1,1,16)
else if(v==='swarm')cam.position.set(19,8,42)
else if(v==='hang')cam.position.set(4,-1,28)
cam.lookAt(0,v==='collect'?.21:0,0)
c.n=v==='ball'?200:v==='crowd'?38:v==='dance'?14:0
for(let i=0;i<c.n;i++){
  const a=i*2.39996
  if(v==='ball'){
    const layer=i%2,j=Math.floor(i/2),y=(j+.5)/50-1,radius=Math.sqrt(1-y*y),angle=j*2.3999632+layer*1.65
    V(Math.sin(angle)*radius,y,Math.cos(angle)*radius).multiplyScalar(3.52+layer*.91).toArray(c.pos,i*3)
    q.setFromUnitVectors(axis,V().fromArray(c.pos,i*3).normalize()).multiply(new T.Quaternion().setFromAxisAngle(axis,c.seed[i]*6.28))
    c.waggle[i]=1
  }else if(v==='dance'){
    V(Math.sin(a)*3.33,Math.cos(a)*3.33,0).toArray(c.pos,i*3)
    q.setFromEuler(e.set(Math.PI/2,0,-a+Math.PI,'ZXY'))
  }else{
    V((rand()-.5)*11,(rand()-.5)*5,rand()*12-2).toArray(c.pos,i*3)
    q.setFromAxisAngle(axis,.56*rand()-.22);c.wing[i]=1
  }
  q.toArray(c.quat,i*4)
}
let last=performance.now(),t=0
function frame(now:number){
  const dt=Math.min(.04,(now-last)*.001);last=now;t+=dt
  if(query.has('t'))t=Number(query.get('t'))
  s.time=b.t=t
  if(v==='collect'||v==='hero')b.pollen=b.basket=b.nectar=v==='hero'?.59:.55-.45*Math.cos(1.85*t)
  if(v==='dance'){
    const run=s.dance.run=(t*.64)%1
    b.p.set(Math.sin(.56),Math.cos(.56),0).multiplyScalar(4*(run-.5))
    b.waggle=1;b.stride=4*t
  }
  if(v==='walk'){
    b.p.set(Math.sin(t)*.46,Math.sin(t)*.73,0)
    b.stride=t;b.v.set(.46*Math.cos(t),.73*Math.cos(t),0)
  }
  if(v==='ball'){s.hornet.t=t;s.hornet.heat=.53+.47*Math.sin(t*1.32);c.heat.fill(s.hornet.heat);c.waggle.fill(s.hornet.heat)}
  if(v==='hornet')s.hornet.mode=t%10<5?'hover':t%10<7?'chase':'dizzy'
  if(v==='swarm')s.swarm.head=64+9*Math.sin(t*.38)
  hero.update(b,dt,t,sunlight,flower);crowd.update(c,cam,t);swarm.update(s.swarm,t,cam)
  queen.update(s.queen,t,sunlight);hornet.update(s.hornet,t,sunlight)
  hive?.update(s,dt,cam)
  post.time=t;post.aperture=inside?.54:.91
  post.focus=cam.position.distanceTo(inside?b.p:s.cam.look)
  post.heat=s.weather.heat
  post.render(scene,cam)
}
void loadMaterials(r).then(()=>r.setAnimationLoop(frame))
