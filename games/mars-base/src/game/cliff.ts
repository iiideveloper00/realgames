import { Quaternion, Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Geo, Kit, rngOf } from '../geo'
import { M } from '../mats'
import { G, mat, type Lamp } from '../world/materials'
import { coords, type Descent, type Pitch } from './rappel'
import type { Game } from './game'

const X=900,Y=225, tau=Math.PI*2
const clamp=(x:number)=>Math.max(0,Math.min(1,x))
const ease=(x:number)=>clamp(x)**2*(3-2*clamp(x))
const V=(x:number,y:number,z:number)=>new Vector3(x,y,z)
// 每層依硬度形成外凸的帽岩或凹進去的薄層。節理在相鄰層間錯位。
export function scarp(depth:number,cave:boolean) {
  const g=new Geo(), rng=rngOf(278)
  const beds:{y:number;hard:number;seam:number;t:number;tint:number}[]=[]
  for(let y=5;y>-depth-18;){
    const h=.72+rng()*1.48, hard=rng(), seam=rng()*5, tint=rng()
    for(const t of [0,.075,.19,.82,.96])beds.push({y:y-h*t,hard,seam,t,tint})
    y-=h
  }
  g.grid(64,beds.length-1,(i,j)=>{
    const {y,hard,seam,t,tint}=beds[j]
    const x=(i-32)*.32+.14*Math.sin(y*.73+i*.6)+.05*rng()
    const a=y+.21*Math.sin(.61*x+y*.16)+.078*x+.035*Math.sin(2*x-y*.4)
    const flank=ease((Math.abs(x)+.48*Math.sin(a*.32)-7.35)/2.9)
    const joint=ease((Math.cos(2.13*x+seam+.3*t)-.89)/.11)
    const lip=t===.075||t===.19, cut=t===0?.24:t===.96?.15:0
    const z=.99+cut-.32*hard-(lip?.21:0)+.19*joint+.065*Math.sin(x*3+y)+.06*rng()
      +flank*(8+2.4*Math.cos(x*2.5+y*.55))
    const k=(.86+.33*hard+.09*rng())*(1-.44*flank)*(1-.48*joint)*(t===0?.43:t===.96?.67:lip?1.14:1)
    if(!cave){
      // 水平層理連續跨過節理，薄而脆的暗色頁岩夾在厚砂岩之間。
      const bed=y+.047*Math.sin(x*.62+y*.12)+.021*x
      const face=.86+cut*.53-.24*hard-(lip?.08:0)+.11*joint+.032*Math.sin(x*1.7+y*.36)
        +.04*Math.sin(x*.63+y*2.6)+flank*(8+1.5*Math.cos(x*1.8+y*.33))
      const band=(.72+.31*tint+.13*hard)*(1-.22*joint)*(1-.4*flank)*(t===0?.58:lip?1.08:.95)
      return g.col(band*(1.35+tint*.17),band*(1.09-tint*.15),band*(.94-tint*.27))
        .v(V(x,bed,face),V(0,0,-1),x*.068+.014*Math.sin(y*.53),bed*.32+.012*Math.sin(x*.53))
    }
    return g.col(k*.63,k*.82,k*1.04)
      .v(V(x,a,z),V(0,0,-1),x*.113+z*.045+.037*Math.sin(a*.83),y*.18+.037*Math.sin(1.4*x))
  })
  VertexData.ComputeNormals(g.p,g.i,g.n)
  return g
}
// 不規則環狀熔岩管，天窗逐漸擴成穹頂。谷地則分成三道侵蝕崖。
export function basin(depth:number,cave:boolean) {
  const g=new Geo(), rng=rngOf(93)
  for(let k=0;k<(cave?1:3);k++){
    const cols=cave?128:192, rows=cave?48:32
    g.grid(cols,rows,(i,j)=>{
      const u=i/cols, a=u*tau, v=j/rows
      const ridge=Math.sin(a*6+k*2)+.52*Math.cos(a*13)+.32*Math.sin(a*29+k)
      const spur=Math.sin(17*a+2*k)+.44*Math.sin(41*a+3.1*k)+.19*Math.cos(79*a)
      const top=cave?4:-depth*.72+k*29+ridge*(8+3*k)+spur*4
      const y=top-(top+depth+35)*v
      const base=cave?12+ease(v*4)*24+ease(v*1.45)*19:64+k*83
      const r=base+ridge*(cave?3:12)+1.25*Math.sin(y*.78+a*3)+rng()*2.4+Math.cos(33*a+y*.13)*1.8
      const b=(.61+.25*rng()+ridge*.12+.1*Math.sin(y*1.6))*(cave?.68:1)
      if(!cave){
        const fold=r+(9*spur+5*Math.sin(9*a+k+y*.021))*(1-v)+v*9
        const l=b*(.89+.18*spur+.18*Math.sin(y*.72+ridge))*(1-.23*v)
        return g.col(l*(1.19-.12*k),l*(.86+.05*k),l*(.71+.13*k))
          .v(V(fold*Math.sin(a),y,fold*Math.cos(a)),V(-Math.sin(a),0,-Math.cos(a)),u*base*.23,y*.084)
      }
      return g.col(b,b*1.09,b*1.22).v(V(r*Math.sin(a),y,r*Math.cos(a)),
        V(-Math.sin(a),0,-Math.cos(a)),u*base*.51+.093*Math.sin(y*.21+a),y*.097+ridge*.08)
    })
  }
  const floor=(x:number,z:number)=>-depth-8+.78*Math.sin(x*.21)+1.24*Math.sin(.17*z+x*.07)
  // 崩塌的板塊沿洞壁堆積。各塊共用破裂的稜線，不把圓柱拉高成石筍。
  if(cave)for(let i=0;i<135;i++){
    const a=(rng()-.5)*4.8, R=13+rng()*32
    const x=R*Math.sin(a),z=R*Math.cos(a),r=.48+rng()**2*6.4
    const h=r*(.48+rng()*1.5), skew=(rng()-.5)*r, wide=.42+rng()*.65
    const n=5+Math.floor(rng()*4),rim=Array.from({length:n},()=>.68+rng()*.36)
    const shade=.51+.38*rng(),tilt=(rng()-.5)*.63
    g.grid(n,4,(u,v)=>{
      const b=u*tau/n+a, w=r*rim[u%n]*[1,1,.88,.64,.006][v]
      const dx=Math.cos(b)*w,dz=Math.sin(b)*w*wide
      const t=[-.58,.16,.76,.96,1][v], k=shade*(v===0?.42:v===1?.71:1)
      return g.col(k*.77,k*.92,k*1.09).v(V(x+dx+skew*t,floor(x,z)+t*h+dx*tilt,z+dz),
        V(Math.cos(b),v>=3?2:.15,Math.sin(b)),dx*.094+t*.14+a,dz*.12+t*h*.087)
    })
  }
  // 已冷卻的熔岩沿低處留下繩狀流紋，薄脊頂面反射天窗的光。
  const cols=cave?96:52, rows=cave?72:52
  g.grid(cols,rows,(i,j)=>{
    const x=(i/cols-.5)*134,z=(j/rows-.5)*134
    const flow=x+2.3*Math.sin(z*.26+x*.11)+.56*Math.sin(z*.54+x*.69)
    const band=cave?ease((Math.sin(flow*1.46)+.45*Math.cos(flow*2.71)-.17)*1.15):0
    const y=floor(x,z)+rng()*.23+band*.29
    const k=.48+.42*band
    return g.col(k,k*.94,k*.88).v(V(x,y,z),V(0,1,0),flow*.096,z*.063)
  })
  VertexData.ComputeNormals(g.p,g.i,g.n)
  return g
}
function ceiling(depth:number){
  const g=new Geo(),rng=rngOf(519)
  // 天窗周圍的熔岩頂棚向外壓低。中心保留繩降通道，鏡頭拉開才見到外緣。
  g.grid(96,10,(i,j)=>{
    const a=i*tau/96,v=j/10,r=15+v*47+2.6*Math.sin(5*a)+1.3*Math.cos(a*11)
    const x=r*Math.sin(a),z=r*Math.cos(a),y=22-v*15+1.15*Math.sin(13*a+v*6)+rng()*1.45
    const k=.51+.35*rng()+.24*Math.sin(a*8+v*3)
    return g.col(k*.76,k*.93,k).v(V(x,y-depth,z),V(0,-1,0),x*.074,z*.076)
  })
  VertexData.ComputeNormals(g.p,g.i,g.n)
  return g
}
function shelf(g:Geo,x:number,y:number,rng:()=>number) {
  const profile=[[.01,-2],[.66,-1.42],[.91,-.74],[.8,-.57],[1,-.36],[.95,-.12],[.76,0],[.01,0]]
  g.grid(22,profile.length-1,(i,j)=>{
    const a=tau*i/22,[r,h]=profile[j], R=r*(1+.12*Math.cos(3*a+x)+.08*Math.sin(7*a)+.07*rng())
    const dx=R*1.65*Math.cos(a), dz=R*1.55*Math.sin(a), l=[.29,.49,.82,.46,.83,.72,.95,.76][j]
    return g.col(1.16*l,l,.81*l).v(V(x+dx,y+h+.07*rng()-.06,.43+dz),
      V(Math.cos(a),j>=6?2:-.2,Math.sin(a)).normalize(),dx*.14+y,(dz+h)*.23)
  })
  for(let i=0;i<19;i++){
    const a=rng()*tau
    g.col(.61,.52,.49).at(x+Math.cos(a)*1.08,y-.052,.36+Math.sin(a)*.97,rng(),rng()).sphere(.055+rng()*.126,7).end()
  }
}
export function cliff(g:Game,f:Descent,path:Pitch[]) {
  const {w,hero}=g, {scene:s,atmo:A,cam,dust}=w, cave=f.leg===2
  const depth=path[path.length-1].y, rng=rngOf(782), meshes:Mesh[]=[], lamps:Lamp[]=[]
  const old={hour:A.hour,storm:A.storm,stormTarget:A.stormTarget,cave:A.cave,density:A.density}
  const casters=w.casters
  const m=w.terrain.flightMaps
  // 岩壁不需要基地的半透明裁切。先畫岩棚、近壁，讓深度測試擋掉後方的多燈材質。
  const stone=mat(s,'basalt',{tex:m.tRock,nrm:w.terrain.strataNormal,rough:cave?.67:.88,dust:.035,cut:false})
  const glow=mat(s,'cliffLamp',{emissive:[4,2.8,1.2],dust:0})
  const sunken=mat(s,'socket',{color:[.07,.08,.08],metal:.6,dust:.12})
  const add=(o:Mesh)=>{
    o.position.set(X,Y,0); meshes.push(o)
    return o
  }
  const rock=(geo:Geo)=>add(geo.mesh('strata',s,stone))
  const wall=scarp(depth,cave)
  const face=rock(wall)
  const far=rock(basin(depth,cave))
  Object.assign(face,{ord:6})
  Object.assign(far,{ord:7})
  // 終場鏡頭只看洞底。崖壁索引由上往下，保留上方 45 米供廣角與投影使用。
  const bottomStart=cave?Math.floor(wall.i.findIndex(i=>wall.p[i*3+1]<45-depth)/3)*3:0
  // 三束散射光合併成一個面，靠頂點透明度柔化邊界。入場先準備材質，拉遠時只調亮度。
  const shafts=cave?mat(s,'skylight',{color:[0,0,0],emissive:[.52,.65,.83],alpha:.001,dust:0,cut:false}):null
  if(shafts){
    const rays=new Geo()
    for(const [x,z,width,strength] of [[-11,-3,4.7,.68],[-7,-4,1.2,.43],[12,3,3.2,.57]]){
      rays.grid(12,5,(i,j)=>{
        const u=i/6-1,v=j/5
        const n=rays.col(1,1,1).v(V(x+v*5+u*width*(1.24-.68*v),-depth-8+v*46,z+v*2),V(0,0,-1),u,v)
        rays.c[n*4+3]=strength*(1-u*u)**2*[0,.52,.84,1,.73,0][j]
        return n
      })
    }
    const ray=add(rays.mesh('sunbeams',s,shafts,false))
    ray.hasVertexAlpha=true;ray.receiveShadows=false
  }
  // 一批實體燈芯沿地面向兩側散開，光源仍用原本的六組。
  const roof=cave?rock(ceiling(depth)):null
  let runway: Mesh | undefined
  if(cave){
    const lights=new Geo()
    for(const sign of [-1,1])for(let i=0;i<17;i++){
      const x=sign*(3.4+i*1.62),z=-4.5-.52*i+1.45*Math.sin(i*.4)
      const y=-depth-8+.78*Math.sin(x*.21)+1.24*Math.sin(.17*z+x*.07)
      lights.at(x,y+.53,z).cyl(.12,.48,7).end()
    }
    runway=add(lights.mesh('gallery',s,glow,false))
  }
  const shelves=new Geo(), kit=new Kit({white:M.white,alu:M.alu,dark:M.dark,orange:M.orange})
  const {white,alu,dark,orange}=kit.g
  const spots:{x:number;y:number;i:number;lens:Mesh}[]=[]
  function station(x:number,y:number,i:number) {
    shelf(shelves,x,-y,rng)
    const side=x>0?-1:1, dx=x+.96*side
    // 岩釘、鋼索、制動輪與有防撞籠的燈座。
    kit.at(x,-y,0)
    dark.at(0,2.52,.94).cylZ(.22,1.2,12).end()
    alu.tube([[0,2.52,.66],[0,2.52,-1.54],[0,2.67,-1.54]],.058)
    dark.tube([[0,1.97,.87],[0,2.52,-1.38]],.041)
    orange.at(0,2.64,-1.54,Math.PI/2).torus(.126,.045,16,6).end()
    alu.at(dx-x,.29,.16).cyl(.058,.73,10).end()
    for(let j=0;j<3;j++){
      const a=j*tau/3
      dark.tube([[dx-x,.36,.16],[dx-x+Math.cos(a)*.32,-.09,.16+Math.sin(a)*.32]],.036)
    }
    white.at(dx-x,.66,.16).cyl(.215,.2).end()
    orange.at(dx-x,1.08,.16).cyl(.206,.08).end()
    for(const off of [-.158,.158]) alu.at(dx-x+off,.9,.04).cyl(.017,.38,7).end()
    kit.end()
    const core=new Geo()
    if(cave || i<0) core.at(dx,.9-y,.16).cyl(.16,.31,16).end()
    else {
      // 層狀岩芯取走後，讓空架留在岩棚上。
      for(let j=0;j<7;j++){
        const k=j%3===1?.57:1.24
        core.col(k,k*.79,k*.59).at(dx,.773-y+j*.042,.16).cyl(.16+rng()*.025,.043,12).end()
      }
    }
    const lens=add(core.mesh('lens',s,cave||i<0?sunken:stone,false))
    spots.push({x,y,i,lens})
  }
  station(0,0,-1)
  path.forEach((p,i)=>{station(p.x,p.y,i); if(p.other) station(p.other.x,p.other.y,i)})
  VertexData.ComputeNormals(shelves.p,shelves.i,shelves.n)
  rock(shelves)
  for(const o of kit.build('piton',s,null)) add(o)
  const rope=add(new Geo().cyl(.029,1,8).mesh('line',s,M.orange,false))
  const trim=add(new Geo().cyl(.009,1,6).mesh('trace',s,M.white,false))
  rope.scaling.y=trim.scaling.y=1.7
  rope.rotationQuaternion=Quaternion.Identity()
  trim.rotationQuaternion=Quaternion.Identity()
  const buckle=add(new Geo().torus(.24,.033,20,6).mesh('harness',s,M.orange,false))
  const lamp=(color:Color3,range:number)=>{
    const l:Lamp={pos:new Vector3(),color,power:0,range,on:true}
    G.lamps.push(l); lamps.push(l); return l
  }
  const head=lamp(new Color3(.88,.94,1),13),dustLight=new Vector4()
  head.dir=V(0,-.56,.83).normalize();head.cone=.49;head.on=cave
  const fill=lamp(new Color3(.93,.93,1),12), mark=lamp(new Color3(1,.53,.21),11)
  const shift=f.day?Date.parse(f.day)/86400000%7:0
  const hour=shift===0&&f.day?6.8:shift===2?10.8:15.9
  const banks=Array.from({length:6},(_,i)=>lamp((i+shift)%2?new Color3(.37,.72,1):new Color3(1,.61,.27),42))
  const focus=new Vector3(), anchor=new Vector3(),look=new Vector3(),delta=new Vector3()
  const target=new Vector3(), heroAt=new Vector3()
  hero.setVisible(true)
  G.cut[3]=0
  w.casters=new Set([...hero.meshes,...meshes].filter(o=>(o as any).castS && o!==far))
  w.stage=[...meshes,...hero.meshes,A.dome,dust.parts()[1]]
  A.cave=cave?1:0; A.hour=cave?11.6:hour; A.stormTarget=A.storm=cave?0:shift===2?.29:.13
  A.density=.0048
  A.update(0); A.flushEnv()
  dust.clear()
  for(const o of meshes) {
    if(![rope,trim,buckle].includes(o)) o.freezeWorldMatrix()
    else o.computeWorldMatrix(true)
    if(o.layerMask) o.isReady(true)
  }
  // 燈芯兩種狀態在開始操作前一起準備，所有燈共用材質。
  const first=spots[0].lens
  first.material=glow; first.isReady(true)
  const originalCam=cam.fov
  let shake=0, flash=0, elapsed=0, pull=0
  function light(){
    A.fog[1]=.0001
    if(!cave) A.fog[0]=.0063
    if(cave) {
      s.environmentIntensity=.32+pull*.63
      A.light.intensity=.53+pull*1.08
      A.light.diffuse.set(.54,.72,1)
      A.exposure=1.73
      A.fog[0]=.0075
    }
    A.vf.set(...A.fog as [number,number,number,number])
  }
  function pose(p:Pitch,q:ReturnType<typeof coords>,stand:boolean,a:number) {
    // 越過出發平台外緣再靠牆，避免穿過腳下的岩棚。
    const edge=stand?0:1-ease((f.length-4)/2.2)
    heroAt.set(X+q.x,Y-q.y,-q.z-.12-1.52*edge)
    hero.hang(heroAt.x,heroAt.y,heroAt.z,a,stand?0:f.kick,stand,Math.min(1,f.work*4))
    focus.copyFrom(heroAt); focus.y+=stand?1:.9
    buckle.position.copyFrom(focus); buckle.rotation.z=a*.24
    anchor.set(X+p.ax,Y-p.ay+2.64,-1.54)
    anchor.subtractToRef(focus,delta)
    const len=delta.length()
    delta.scaleInPlace(1/len)
    Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly as Vector3,delta,rope.rotationQuaternion!)
    trim.rotationQuaternion!.copyFrom(rope.rotationQuaternion!)
    for(const o of [rope,trim]){
      Vector3.LerpToRef(focus,anchor,.5,o.position)
      o.position.x+=o===trim?.033:0
      o.scaling.y=len
    }
    target.set(X+p.x+(p.x>0?-.96:.96),Y-p.y+1.18,.08)
  }
  let fixed=false
  const landing=V(path[path.length-1].x,depth,0)
  function draw(dt:number,reveal=0,preview=0) {
    const end=f.i===path.length,p=path[Math.min(path.length-1,f.i)]
    const q=end?landing:coords(f,p)
    const stand=end||f.docked, a=stand?0:f.angle
    elapsed+=dt; shake*=Math.exp(-7*dt); flash*=Math.exp(-3*dt)
    pull=ease(reveal/4.8)
    if(runway && roof)runway.isVisible=roof.isVisible=pull>.09
    if(!fixed)pose(p,q,stand,a)
    if(cave && end && !fixed){
      fixed=true
      if(bottomStart>0){
        const sub=face.subMeshes[0]
        sub.indexStart=bottomStart;sub.indexCount-=bottomStart
      }
      for(const o of [rope,trim,buckle])o.freezeWorldMatrix()
    }
    const zoom=cave?pull:0
    look.copyFrom(focus)
    look.x+=Math.max(-1.3,Math.min(1.3,(target.x-focus.x)*.35))
    look.y+=Math.max(-1.14,Math.min(0,(target.y-focus.y)*.37))+zoom*3.65
    // 峭壁側拍，終場從最後的燈拉遠到整座地下大廳。
    const d=(cave?7.1:6.32)+Math.abs(a)*(cave?2.8:2.35)+zoom*26
    cam.position.set(look.x-5.2+zoom*8+Math.sin(elapsed*41)*shake,
      focus.y+1.15+zoom*3.1+Math.sin(elapsed*53)*shake,-d-q.z*.65)
    if(preview>0){
      const w=Math.min(1,preview/2)**2
      cam.position.x+=(target.x-look.x)*w;cam.position.y+=(target.y-look.y)*w
      Vector3.LerpToRef(look,target,w,look)
    }
    look.subtractToRef(cam.position,delta)
    cam.rotation.set(-Math.atan2(delta.y,Math.hypot(delta.x,delta.z)),Math.atan2(delta.x,delta.z),-a*.048)
    cam.fov=(cave?.81:.76)+.19*zoom+shake*.3
    fill.pos.copyFrom(focus).addInPlaceFromFloats(-1,1.35,-1.62)
    fill.power=(cave?4.2:.67)+flash
    if(shafts){
      shafts.alpha=.001+.29*pull
      head.pos.copyFrom(focus).addInPlaceFromFloats(0,.71,-.28)
      head.dir!.set(clamp((target.x-focus.x)*.15+.5)-.5,-.74,.72).normalize()
      head.power=4.6*(1-pull)
      dustLight.set(head.pos.x,head.pos.y,head.pos.z,11)
    }
    mark.pos.copyFrom(target).addInPlaceFromFloats(0,0,-1.36)
    mark.power=3.2+Math.sin(elapsed*4)+flash*4
    for(const o of spots){
      const on=o.i<0 || o.i<f.i && path[o.i].x===o.x
      if(!cave && o.i>=0){o.lens.isVisible=!on;continue}
      const material=on?glow:sunken
      if(o.lens.material!==material) o.lens.material=material
    }
    banks.forEach((l,j)=>{
      const b=path[f.i-1-j]
      if(!b){l.power=0;return}
      const wave=ease((reveal-j*.41)/1.3)
      l.pos.set(X+b.x,Y-b.y+1.6,-1.5)
      if(wave){
        const side=j%2?-1:1
        l.pos.x+=wave*(side*(10+3*j)-b.x)
        l.pos.y+=wave*(b.y-depth+(j<2?-6:j<4?1:14))
        l.pos.z+=wave*(j<2?-6:j<4?5:-3)
      }
      l.power=(cave?9:1.5)+wave*(j<4?73:112)
    })
    if(!cave) A.hour=hour+Math.min(1.42,f.time*.016)
    w.env(dt,focus,light,fixed && reveal>.15)
    if(!cave && rng()<dt*12){
      const x=focus.x+Math.sin(Math.floor(elapsed*.7)*4.1)*2.6
      dust.puff(x,focus.y+2.8,.22,.21,-.8,-.16,{a:.19,s:.055+.08*rng(),gs:.13,life:1.8,g:2.6,drag:.2})
    }
    if(cave && rng()<dt*(8+24*pull)){
      const v=rng(), side=rng()<.65?-11:12
      dust.puff(focus.x+(rng()-.5)*2+pull*(side-q.x+v*2.6),focus.y-3+v*(5+18*pull),
        focus.z-.25+pull*(side<0?-3:2),.18,-.28,0,{a:.32,s:.04+rng()*.12,gs:.04,life:3,g:.12,drag:.2})
    }
    dust.update(dt,cam.position,0,cave?dustLight:null,head.dir)
  }
  draw(0)
  return {draw,target,heroAt,
    impact(k:number) {
      shake=k*.081; flash=k
      dust.step(heroAt,k)
    },
    dispose(){
      w.stage=undefined; w.casters=casters
      const list=w.sg.getShadowMap()!.renderList!
      list.length=0
      for(const o of meshes) o.dispose()
      for(const l of lamps) G.lamps.splice(G.lamps.indexOf(l),1)
      shafts?.dispose()
      for(const m of [glow,stone,sunken]) m.dispose()
      cam.fov=originalCam; Object.assign(A,old); A.update(0); dust.clear()
    }}
}
