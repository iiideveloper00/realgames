import { Vector3, Vector4, Quaternion } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import type { Scene } from '@babylonjs/core/scene'
import { Geo, Kit, rngOf } from '../geo'
import { M, wrapOn } from '../mats'
import { G, mat, type Lamp } from '../world/materials'
import { toned, TONE_GLSL, TONE_U } from '../world/tone'
import { Lander } from '../actors/lander'
import type { Game } from './game'
import { legPoints, moving, partner, smooth, type MoonRun, type Route } from './phobos'

const {sin,cos,abs,hypot,exp}=Math
const mix=(a:number,b:number,u:number)=>a+(b-a)*u
const angle=(x:number)=>Math.atan2(sin(x),cos(x))
// 月塵用網格的緩坡與頂點色，岩塊才用岩石貼圖。
function* surface(g:Game,path:Route){
  const {scene,terrain:{flightMaps:maps}}=g.w,rand=rngOf(1937)
  const pits=path.slice(1).map((p,i)=>{
    const a=path[i],r=hypot(p.x-a.x,p.z-a.z)*.31
    return {x:(p.x+a.x)/2,z:(p.z+a.z)/2,r}
  })
  // 小坑避開落點，外圈只留寬闊的撞擊盆地。碎石仍只沿原路線分布。
  const hollows=[...pits,{x:-81,z:72,r:26},{x:100,z:153,r:31},{x:6,z:273,r:23},{x:31,z:-54,r:21}]
  const scatter=rngOf(923)
  for(let i=0;i<36;i++){
    const x=scatter()*122-47,z=scatter()*250-15,r=2.6+scatter()**2*5
    if(path.every(q=>hypot(q.x-x,q.z-z)>r+6))hollows.push({x,z,r})
  }
  const height=(x:number,z:number)=>{
    const edge=Math.max(0,abs(x-14)-44,abs(z-108)-126)
    const far=smooth(edge/64)
    let y=60+.32*sin(.12*x+.03*z)+.45*sin(.093*z-.03*x)+.09*cos(.29*x+.23*z)
      +far*(3.2+1.6*sin(x*.027+z*.031)+1.3*cos(z*.046-x*.018))-.0015*edge*edge
    for(const p of hollows){
      const dz=z-p.z,dx=x-p.x
      if(abs(dz)>p.r*1.55||abs(dx)>p.r*1.55)continue
      const d=hypot(dx,dz)/p.r+.019*sin(dx*.67+dz*.48)
      y+=Math.min(11,p.r)*(.10*exp(-26*(d-1)**2)-.48*(1-smooth((d-.12)/.86)))
    }
    return y
  }
  const soil=new Geo(),stones=new Geo(),p=new Vector3(),n=new Vector3()
  // 外圍逐步拉寬格距，遠處的輪廓隨地表向下彎。
  const axis=(i:number,l:number)=>i+Math.sign(i)*Math.max(0,abs(i)-l)**2*.36
  const X=Array.from({length:117},(_,i)=>14+axis(i-58,38)*1.38)
  const Z=Array.from({length:211},(_,j)=>108+axis(j-105,85)*1.46)
  // 分批產生地形；最後一次 yield 前沒有持有待釋放的 GPU 資源。
  const heights:number[][]=[]
  for(const z of Z){
    heights.push(X.map(x=>height(x,z)))
    if(heights.length%48===0)yield
  }
  for(let row=0;row<210;row+=30){
    yield
    soil.grid(X.length-1,30,(i,offset)=>{
      const j=row+offset
      const x=X[i],z=Z[j],y=heights[j][i],a=Math.max(0,i-1),b=Math.min(i+1,X.length-1)
      const c=Math.max(0,j-1),d=Math.min(j+1,Z.length-1)
      n.set((heights[j][a]-heights[j][b])/(X[b]-X[a]),1,(heights[c][i]-heights[d][i])/(Z[d]-Z[c])).normalize()
      const k=(.92+.04*sin(x*.062+sin(z*.08))+.035*cos(z*.095-x*.032))*(.78+.22*smooth((y-55)/5))
      return soil.col(k,k,k).v(p.set(x,y,z),n,x,z)
    })
  }
  // 不規則角礫和遠稜共用一批幾何，不建立獨立剛體。
  for(let k=0;k<630;k++){
    if(k%105===0)yield
    const pit=pits[k%pits.length],a=rand()*6.28,r=pit.r*(.94+rand()*.74)
    const x=k<410?pit.x+r*cos(a):rand()*162-64,z=k<410?pit.z+r*sin(a):rand()*262-20
    if(path.some(q=>hypot(q.x-x,q.z-z)<5))continue
    const size=.1+rand()**3*(k<410?1.05:3.1),v=.36+rand()*.54
    stones.col(v,v*.97,v*.95).at(x,height(x,z)-size*.26,z,rand()*.51,a,rand()*.47)
    const skew=.55+rand()*.73
    stones.grid(6,4,(i,j)=>{
      const t=i*Math.PI/3,b=(j-2)*.7854
      const q=size*(1+cos(b)*(.17*sin(t*3+a+j)+.12*cos(t*2+j)))
      n.set(cos(t)*cos(b),sin(b)/skew,sin(t)*cos(b))
      return stones.v(p.set(n.x*q,sin(b)*q*skew,n.z*q*.78),n,i*q*.36,j*q*.32)
    })
    stones.end()
  }
  yield
  const ground=mat(scene,'phobos',{color:[.225,.204,.185],dust:0,rough:.98,cut:false})
  const basalt=mat(scene,'ejecta',{tex:maps.tRock,nrm:maps.tRockN,color:[.63,.81,1],dust:0,rough:.89,cut:false})
  const fixed=[soil.mesh('moonFloor',scene,ground,false),stones.mesh('breccia',scene,basalt)]
  for(const o of fixed)o.freezeWorldMatrix()
  return {fixed,height,ground,basalt}
}

// 從火衛一望見火星。斜照的晨昏線、極冠、狹谷和夜側的基地燈都附在球面上。
function planet(g:Game){
  const {scene,terrain:{flightMaps:maps}}=g.w
  const material=toned(new ShaderMaterial('homeworld',scene,{
    vertexSource:`precision highp float;
      attribute vec3 position; uniform mat4 worldViewProjection; varying vec3 v;
      void main(){v=position;gl_Position=worldViewProjection*vec4(position,1.);}`,
    fragmentSource:`precision highp float;
      varying vec3 v;uniform sampler2D sand,rock,bump;uniform float light;
      uniform vec4 baseA,baseB,baseC;
      float lamps(vec2 u,vec4 pair){
        return exp(-length(u-pair.xy)*3.)+exp(-length(u-pair.zw)*3.);
      }
      ${TONE_GLSL}
      void main(){
        vec3 n=normalize(v);
        vec2 p=vec2(atan(n.x,n.z),asin(clamp(n.y,-1.,1.)));
        vec3 grain=texture2D(rock,p*.54+.37).rgb;
        vec2 q=p+grain.rg*.088;
        vec3 detail=texture2D(sand,q*1.46).rgb;
        float m=sin(9.*q.x+sin(8.*q.y))*cos(7.*q.y+grain.g*4.)+.75*sin(q.y*16.+q.x*5.+detail.b*4.);
        float trench=abs(p.y+.07+.065*sin(q.x*6.)+.012*sin(q.x*25.)+grain.b*.025);
        float scar=exp(-trench*70.)*(1.-smoothstep(.09,.65,abs(p.x+.15)));
        vec3 rust=mix(vec3(.23,.072,.037),vec3(.91,.38,.14),smoothstep(-1.1,1.2,m));
        rust*=.52+detail*.54+grain*.39;
        rust*=1.-scar*.77;
        rust=mix(rust,vec3(.95,.78,.67),smoothstep(.79,.96,abs(n.y)+.08*m));
        vec3 normal=normalize(n+.067*(texture2D(bump,p*2.3).rgb*2.-1.));
        float sun=dot(normal,normalize(vec3(-.81,.47,-.23)));
        float edge=1.-max(0.,dot(n,normalize(vec3(0.,-.24,1.)-n*.51)));
        vec3 col=rust*(.044+1.12*max(0.,sun));
        col+=vec3(1.,.385,.15)*exp(-abs(sun)*11.)*.22;
        col+=vec3(.40,.61,.84)*pow(edge,5.)*(.25+.64*max(0.,sun));
        vec2 u=(p-vec2(.13,-.16))*100.;
        float home=exp(-length(u)*1.14)*2.+exp(-length(u*vec2(.24,5.))*1.7);
        col+=vec3(1.,.75,.35)*light*(home*.53+lamps(u,baseA)+lamps(u,baseB)+lamps(u,baseC));
        gl_FragColor=vec4(tone(col),1.);
      }`
  },{attributes:['position'],uniforms:['worldViewProjection','light','baseA','baseB','baseC',...TONE_U],samplers:['sand','rock','bump']}))
  material.setTexture('sand',maps.tReg);material.setTexture('bump',maps.tRegN);material.setTexture('rock',maps.tRock)
  // 把自己的艙位投到火星夜面，放大到手機上看得見燈的間隔。
  const mods=g.S.sim.mods.filter(o=>Math.hypot(o.x,o.z)<45)
  for(const [i,name] of ['baseA','baseB','baseC'].entries()){
    const a=mods[i*2],b=mods[i*2+1]
    material.setVector4(name,new Vector4(a?a.x*.095:20,a?a.z*.095:20,b?b.x*.095:20,b?b.z*.095:20))
  }
  const globe=new Geo().sphere(1,80).mesh('Mars',scene,material,false)
  globe.scaling.setAll(445);globe.receiveShadows=false
  return {globe,material}
}

function instruments(scene:Scene){
  const kit=new Kit({alu:M.alu,white:M.white,cell:M.cell,foil:M.foil,dark:M.dark,glow:M.lampG,decal:M.decal})
  const {alu,white,cell,foil,dark,glow,decal}=kit.g
  for(const s of [-1,1]){
    alu.at(s*.65,.64,0).box(.82,.065,.69).end()
    cell.at(s*.65,.68,0).plane(.79,.65).end()
  }
  for(let i=0;i<3;i++){
    const x=.51*cos(i*2.094),z=.51*sin(i*2.094)
    alu.tube([[0,.53,0],[x,0,z]],.034)
    dark.at(x,.02,z).cyl(.12,.07,8).end()
  }
  foil.at(0,.53,0).cyl(.31,.42,12).end()
  white.at(0,.84,0).cyl(.31,.21,12).end()
  wrapOn(decal,'badge',-1.57,.84,.318,.17)
  alu.at(0,1.1,0).cyl(.05,.43,8).end()
  white.at(0,1.28,0,.87).lathe([[0,0],[.24,.034],[.44,.15],[.42,.18],[.22,.065],[0,.04]],18).end()
  glow.at(0,1.46,-.22).sphere(.094,9).end()
  return kit.build('observer',scene,null)
}

export function* moonScene(g:Game,f:MoonRun,path:Route){
  const {hero:h,mate:m,w}=g,{scene,cam,atmo:A,dust}=w
  const old={hour:A.hour,storm:A.storm,stormTarget:A.stormTarget,density:A.density,alt:A.alt,nightTrail:A.nightTrail}
  const {casters}=w,fov=cam.fov,step=h.stepCb
  const ground=yield* surface(g,path)
  const {height}=ground,{globe,material}=planet(g)
  const pair=f.leg===2,ship=pair?Geo.low(()=>new Lander(scene),.65):null
  ship?.set(new Vector3(4.6,height(4.6,-3)+.14,-3),0,0)
  const observer=pair?[]:instruments(scene)
  const glow=mat(scene,'guidance',{emissive:[.23,2.1,1.84],dust:0,cut:false})
  const amber=mat(scene,'ring',{emissive:[3,1.36,.29],dust:0,cut:false})
  const ring=new Geo().torus(1.15,.036,36,5).mesh('landing',scene,amber,false)
  const arrow=new Geo().tube([[-.24,0,-.18],[0,0,.14],[.24,0,-.18]],.042,5)
  const trail=Array.from({length:10},()=>arrow.mesh('course',scene,glow,false))
  const cable=new Geo().cyl(.032,1,6)
  const lines=Array.from({length:9},()=>{
    const o=cable.mesh('tether',scene,M.orange,false)
    o.rotationQuaternion=Quaternion.Identity()
    return o
  })
  const shadow=mat(scene,'contact',{color:[.006,.004,.008],dust:0,alpha:.67,cut:false})
  shadow.zOffset=-2;shadow.disableDepthWrite=true
  const contact=new Geo()
  contact.grid(10,10,(i,j)=>{
    const x=i/5-1,z=j/5-1
    const v=contact.col(1,1,1).v(new Vector3(x,.03,z),Vector3.Up(),x,z)
    contact.c[4*v+3]=Math.max(0,1-x*x-z*z)**2
    return v
  })
  const shade=Array.from({length:3},()=>{
    const o=contact.mesh('bootprint',scene,shadow,false)
    o.hasVertexAlpha=true;o.receiveShadows=false
    return o
  })
  const own=[...ground.fixed,globe,ring,...observer,...trail,...lines,...shade]
  const fill:Lamp={pos:new Vector3(),color:new Color3(.73,.86,1),range:7,power:2,on:true}
  const spot:Lamp={pos:new Vector3(),color:new Color3(1,.45,.14),range:6,power:3,on:true}
  G.lamps.push(fill,spot);G.cut[3]=0
  h.setVisible(true);h.pose='move';h.stepCb=null;h.lampOn=false
  if(pair){m.make();m.show(true);m.pose='move'}
  const objects=[...own,...h.meshes,...(pair?m.meshes:[]),...(ship?.meshes??[])]
  // 共用基地已預熱的亮星網格，深度測試會讓火星擋住背面的星光。
  w.stage=[A.dome,w.stars.primes()[0][1],dust.parts()[1],...objects]
  w.casters=new Set(objects.filter(o=>(o as any).castS||(o as any).cast0))
  const warming=w.stage.filter(o=>o.layerMask)
  const ready=()=>{
    for(let i=warming.length-1;i>=0;i--)if(warming[i].isReady(true))warming.splice(i,1)
    return !warming.length
  }
  A.alt=1;A.nightTrail=0;A.storm=A.stormTarget=0;A.density=.0012
  dust.clear()
  const target=new Vector3(),focus=new Vector3(),look=new Vector3(),tmp=new Vector3()
  const a=new Vector3(),b=new Vector3(),delta=new Vector3()
  const link=(i:number,p:Vector3,q:Vector3)=>{
    const o=lines[i]
    Vector3.LerpToRef(p,q,.5,o.position)
    q.subtractToRef(p,delta)
    o.scaling.y=delta.length()
    o.isVisible=o.scaling.y>.01
    if(o.isVisible)Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly as Vector3,delta.normalize(),o.rotationQuaternion!)
  }
  let yaw=0,kick=0,fx=0,first=true
  const draw=(dt:number,ending=0,screen?:{h:number;t:number})=>{
    const {goal,x,z,dx,dz,high}=legPoints(f,path)
    const {i,mode,time}=f,end=mode==='end',u=end?1:f.u
    const atMate=pair&&i===6,joined=pair&&i>=7,hug=mode==='hug',walk=mode==='walk'
    const buddy=pair?partner(f,path):null
    const baseY=height(x,z)+(pair&&i===7?buddy!.lift:0)
    const destY=height(goal.x,goal.z)+(atMate&&!walk?buddy!.lift:0)
    const arc=4*u*(1-u),side=f.side*arc
    const px=mix(x,goal.x,u)+side*dz,pz=mix(z,goal.z,u)-side*dx
    const floor=height(px,pz),py=Math.max(floor,mix(baseY,destY,u)+high*arc)
    const flying=py-floor>.12,turn=atMate&&hug?smooth((f.elapsed-.9)/2.7):0
    const face=Math.atan2(dx,dz),newFace=turn?Math.atan2(path[8].x-px,path[8].z-pz):face
    const heading=face+angle(newFace-face)*turn
    yaw=first?heading:yaw+angle(heading-yaw)*Math.min(1,dt*6)
    const pull=smooth(ending/5.6),s=sin(yaw),c=cos(yaw)
    kick*=exp(-dt*5)
    const actor=(o:typeof h,X:number,Y:number,Z:number,dir:number,air:boolean,reach:number)=>{
      if(first){
        o.pos.set(X,Y,Z)
        if(o===h)h.teleport(o.pos,dir)
      }
      o.vel.set(X-o.pos.x,Y-o.pos.y,Z-o.pos.z).scaleInPlace(1/(dt||1))
      if(o.vel.lengthSquared()>25)o.vel.normalize().scaleInPlace(5)
      o.pos.set(X,Y,Z);o.grounded=!air;o.air=air?.6:0;o.reachT=reach
      o.lookYaw=o.yaw=dir;o.animate(dt)
    }
    actor(h,px,py,pz,yaw+pull*(pair?.41:2.55),flying,hug?1:mode==='catch'?.76:0)
    if(buddy){
      const near=joined||hug,offset=hug?1.12-.45*sin(Math.PI*Math.min(1,f.elapsed/2)):1.12
      const follow=joined?1:turn
      const X=mix(buddy.x+offset*dz,px+1.39*c-.43*s,follow)
      const Z=mix(buddy.z-offset*dx,pz-1.39*s-.43*c,follow)
      const Y=mix(height(buddy.x,buddy.z)+buddy.lift,Math.max(height(X,Z),py+.2*sin(time*2)*arc),follow)
      actor(m,X,Y,Z,near?yaw+(1-follow)*Math.PI-pull*.55:yaw+Math.PI,!joined||flying,hug?1:.22)
      if(!joined||pull>.4)Quaternion.RotationYawPitchRollToRef(0,-2.23,.38+.37*sin(time*4+ending),m.n.armR.rotationQuaternion!)
    }
    // 滑索在最大行程時拉直。斷繩的兩端分開縮回，接住同伴後換成兩人間的短索。
    const taut=smooth((u-.72)/.21)
    const tied=flying&&!end
    a.set(x,height(x,z)+.15,z)
    const anchorY=a.y
    for(let j=0;j<7;j++){
      if(!tied){lines[j].isVisible=false;continue}
      const t=(j+1)/7,bow=sin(t*Math.PI)*(1-taut)
      b.set(mix(x,px-.28*c,t)+.33*bow,mix(anchorY,py+1,t)-bow*1.15,mix(z,pz+.28*s,t))
      link(j,a,b);a.copyFrom(b)
    }
    lines[7].isVisible=lines[8].isVisible=false
    if(pair){
      a.copyFrom(h.pos);a.y+=1;b.copyFrom(m.pos);b.y+=1
      if(joined||hug)link(7,a,b)
      else{
        const snap=smooth((time-.55)/.72)
        tmp.set(mix(a.x,b.x,.5-.5*snap),mix(a.y,b.y,.5-.5*snap)-.31,mix(a.z,b.z,.5-.5*snap))
        if(snap<1)link(7,a,tmp)
        tmp.set(mix(a.x,b.x,.5+.5*snap)+snap*.55*sin(time*3),mix(a.y,b.y,.5+.5*snap)-.31-.65*snap,mix(a.z,b.z,.5+.5*snap))
        link(8,b,tmp)
      }
    }
    const probe=path[Math.min(9,3+3*Math.floor(i/3))]
    if(!pair){
      const prev=path[Math.min(8,2+3*Math.floor(i/3))],d=hypot(probe.x-prev.x,probe.z-prev.z)
      const grab=hug?smooth(f.elapsed/1.52):0
      for(const o of observer){
        o.isVisible=!end
        o.position.set(mix(probe.x+(probe.z-prev.z)/d*.96,px,grab),height(probe.x,probe.z)+1.4*grab,probe.z-(probe.x-prev.x)/d*.96)
        o.rotation.y=Math.atan2(probe.x-prev.x,probe.z-prev.z)+grab*3;o.scaling.setAll(1-grab*.98)
      }
    }
    target.set(goal.x,destY+.24,goal.z)
    if(atMate&&!walk)target.copyFrom(m.pos).addInPlaceFromFloats(0,1.83,0)
    if(!pair&&i%3===2&&!walk){target.copyFrom(observer[0].position);target.y+=1.59}
    ring.isVisible=moving(f)&&(!atMate||walk)
    ring.position.set(goal.x,destY+.24,goal.z);ring.scaling.setAll(walk?.69:1.04)
    const near=hypot(px-goal.x,pz-goal.z)
    for(let j=0;j<trail.length;j++){
      const o=trail[j],t=(j+.65+(time*.86%1))/11
      o.isVisible=moving(f)&&near>.4&&(near>6||j%3===0)
      if(!o.isVisible)continue
      const q=mix(u,1,t)
      o.position.set(mix(px,goal.x,t),walk?mix(py,destY,t)+.22:mix(baseY,destY,q)+4*q*(1-q)*high+.32,mix(pz,goal.z,t))
      o.rotation.set(-Math.atan2(walk?0:4*(1-2*q)*high,hypot(goal.x-x,goal.z-z)),face,0)
      o.scaling.setAll(Math.min(1.6,.36+near*.11))
    }
    for(let j=0;j<3;j++){
      const o=shade[j],v=j===0?h.pos:j===1?m.pos:ship?.root.position??observer[0].position
      o.isVisible=j===0||j===1&&joined||j===2&&(!end||pair)
      if(!o.isVisible)continue
      const y=height(v.x,v.z),size=j===2?(pair?4.2:1.4):.92+Math.min(1,(v.y-y)*.2)
      o.position.set(v.x,y+.035,v.z);o.scaling.set(size,1,size*.81)
      o.rotation.set((y-height(v.x,v.z+.3))/.3,0,(height(v.x+.3,v.z)-y)/.3)
    }
    const lift=py-destY
    const pitch=Math.atan2(lift,near+7)
    const back=6.2+arc*2,off=2.85+arc
    cam.position.set(px-back*s+off*c,py+2.85+arc*2.5+kick*.16,pz-back*c-off*s)
    look.set(px+3*s+.52*c,py+1.96-pitch*4.1,pz+3*c-.52*s)
    if(end){
      // 直線從背後切到正面會穿過落點，改沿水平圓弧繞行，腳下留出結算列。
      const from=Math.atan2(cam.position.x-px,cam.position.z-pz)
      const az=from+angle(Math.atan2(pair?-2:3,9)-from)*pull
      const radius=mix(hypot(back,off),hypot(pair?-2:3,9),pull)
      cam.position.set(px+radius*sin(az),py+mix(2.85,1.34,pull),pz+radius*cos(az))
      Vector3.LerpToRef(look,tmp.set(px+.6,py+2.06,pz-.74),pull,look)
    }
    look.subtractToRef(cam.position,tmp)
    cam.rotation.set(-Math.atan2(tmp.y,hypot(tmp.x,tmp.z)),Math.atan2(tmp.x,tmp.z),kick*.009)
    cam.fov=.84+.08*arc+.042*kick-.18*pull
    g.yaw=cam.rotation.y
    // 用本格鏡頭的上界裁掉飛過三格圖示的箭頭，保留箭頭本身的寬度。
    if(!end){
      const limit=(1-2*((screen?.t??0)+68)/(screen?.h||320))*Math.tan(cam.fov/2)
      const sy=sin(g.yaw),cy=cos(g.yaw),sp=sin(cam.rotation.x),cp=cos(cam.rotation.x)
      for(const o of trail)if(o.isVisible){
        const v=o.position.subtractToRef(cam.position,tmp)
        const d=v.x*sy+v.z*cy,depth=d*cp-v.y*sp
        const room=depth*(limit-.012)-(d*sp+v.y*cp)
        o.isVisible=depth>0&&room>0
        if(o.isVisible&&room<o.scaling.x*.45)o.scaling.setAll(room/.45)
      }
    }
    focus.copyFrom(h.pos);focus.y+=1
    fill.pos.copyFrom(focus).addInPlaceFromFloats(-s,1.75,-c);fill.power=2.35+kick*5
    spot.pos.copyFrom(target);spot.pos.y+=.86;spot.power=2.4+sin(time*4)
    // 去回程都從左前方看見火星。收尾推近夜側，讓基地燈回到視野中央。
    const bearing=g.yaw-.43*(1-pull)
    globe.position.copyFrom(cam.position).addInPlaceFromFloats(864*sin(bearing),146+70*pull,864*cos(bearing))
    globe.rotation.y=bearing+Math.PI
    globe.scaling.setAll(282+163*pull)
    material.setFloat('light',pair?(.26+pull*2.5)*(.84+.16*cos(ending*5+time)):0)
    A.hour=14.7+Math.min(2.05,time*.007)+.69*pull
    w.env(dt,focus)
    fx+=dt
    if(fx>=.033){dust.update(fx,cam.position,0,null);fx=0}
    first=false
  }
  draw(0);A.flushEnv()
  for(const o of warming)o.computeWorldMatrix(true)
  ready()
  return {draw,ready,target,impact(reverse:boolean){
    kick=1
    const p=h.pos
    for(let j=0;j<18;j++){
      const speed=(reverse?1:-1)*(1.6+Math.random()*3)
      dust.puff(p.x+.32*(j%2?1:-1),p.y+.89,p.z,sin(yaw)*speed+Math.random()-.5,-1-Math.random(),cos(yaw)*speed,
        {s:.08,gs:.72,life:.5+Math.random()*.55,a:.38,c:2.7,g:.025,drag:.05})
    }
  },dispose(){
    w.stage=undefined;w.casters=casters;w.sg.getShadowMap()!.renderList!.length=0
    for(const o of own)o.dispose()
    ship?.dispose()
    for(const o of [ground.ground,ground.basalt,glow,amber,shadow,material])o.dispose()
    for(const l of [fill,spot])G.lamps.splice(G.lamps.indexOf(l),1)
    dust.clear();cam.fov=fov;h.stepCb=step
    h.air=m.air=h.reachT=m.reachT=0;h.grounded=m.grounded=true
    Object.assign(A,old);A.update(0);A.flushEnv()
  }}
}
