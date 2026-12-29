import { Scene } from '@babylonjs/core/scene'
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import { Color4 } from '@babylonjs/core/Maths/math.color'
import { Geo, rngOf, type V3 } from '../geo'
import { M } from '../mats'
import { SKY_GLSL } from '../world/atmo'
import { TONE_GLSL } from '../world/tone'
import type { Game } from './game'
import type { Terrain } from '../world/terrain'
import { type Flight, type Route, wind } from './flight'

// 與首頁共用已上傳的 KTX2。只借用貼圖，飛行場景不接管原場景的資源。
export function icePaint(scene: Scene, terrain: Terrain['flightMaps'], water = false) {
  const maps = {
    soil: terrain.tReg, soilN: terrain.tRegN, rock: terrain.tRock, rockN: terrain.tRockN,
    ice: terrain.tIceT, wear: M.paint.albedoTexture!, wearN: M.paint.bumpTexture!,
    hull: M.hull.albedoTexture!, hullN: M.hull.bumpTexture!, foil: M.foil.albedoTexture!,
    foilN: M.foil.bumpTexture!, decal: M.decal.albedoTexture!, cell: M.cell.albedoTexture!
  }
  const mat = new ShaderMaterial('polar',scene,{
    vertexSource: `precision highp float;
      attribute vec3 position, normal; attribute vec4 color; attribute vec2 uv;
      uniform mat4 worldViewProjection,world;
      varying vec3 p,n; varying vec4 c; varying vec2 st;
      void main(){
        p=(world*vec4(position,1.)).xyz; n=mat3(world)*normal; c=color; st=uv;
        gl_Position=worldViewProjection*vec4(position,1.);
        if(c.r>2.5 && c.r<3.5) gl_Position.z=gl_Position.w;
      }`,
    fragmentSource: `precision highp float;
      varying vec3 p,n; varying vec4 c; varying vec2 st;
      uniform vec3 eye,drone,beacon,last; uniform float cave,t,lit,progress;
      uniform sampler2D ${Object.keys(maps).join(',')};
      ${SKY_GLSL}
      ${TONE_GLSL}
      const vec3 S=vec3(-.58,.74,-.34);
      const vec4 day=vec4(0.,1.,1.,0.);
      float spill(vec3 b){
        vec3 q=p-b;
        return 1./(1.+dot(q,q)*.025);
      }
      void main(){
        vec3 N=normalize(n),V=normalize(eye-p);
        if(c.r>2.5 && c.r<3.5){gl_FragColor=vec4(tone(skyCol(-V,S,day,0.)),1.);return;}
        float d=distance(eye,p),alpha=1.,kind=floor(c.r+.5),finish=floor(c.w+.5);
        vec3 a;
        if(c.r>3.5){
          // 依坡面選投影軸，法線貼圖的 R/G 各沿 U/V。鏡像只存在湖面下。
          vec3 P=p; P.y=abs(P.y);
          bool floorFace=abs(N.y)>max(abs(N.x),abs(N.z)),side=abs(N.x)>abs(N.z);
          vec2 uv=floorFace?P.xz:side?P.zy:P.xy;
          float scale=c.r<4.5?.42:c.r<5.5?c.g:.12;
          vec2 h=(c.r<4.5?texture2D(soilN,uv*scale):texture2D(rockN,uv*scale)).rg*2.-1.;
          vec3 bump=floorFace?vec3(h.x,0.,h.y):side?vec3(0.,h.y,h.x):vec3(h,0.);
          N=normalize(N+(bump-N*dot(bump,N))*(c.r<5.5?.86:kind==7.?.035:.34));
          if(kind==8.)N.y=-N.y;
          float light=max(0.,dot(N,S));
          if(c.r<5.5){
            vec3 albedo=c.r<4.5?texture2D(soil,uv*scale).rgb:texture2D(rock,uv*scale).rgb;
            vec3 broad=texture2D(soil,mat2(.8,.6,-.6,.8)*uv*.071).rgb;
            albedo=mix(albedo,broad,c.r<4.5?.27+.53*smoothstep(10.,55.,d):.16);
            albedo*=albedo;
            a=mix(dot(albedo,vec3(.34,.52,.14))*vec3(1.42,1.02,.74),albedo,.4);
            a*=c.b*(.42+1.12*light);
            vec2 q=abs(p.xz)-vec2(15.,10.);
            a*=.56+.44*smoothstep(1.8,4.4,length(q));
          }else{
            vec2 u=uv*.12;
            float vein=texture2D(ice,mat2(.8,.6,-.6,.8)*u*.29+.008*h).r;
            float grain=texture2D(ice,u+vec2(.7,-.5)*(vein-.75)).g;
            float frost=smoothstep(.65,.94,mix(grain,vein,.35));
            float crack=(1.-smoothstep(.002,.009,abs(vein-.68)))*smoothstep(.69,.83,grain);
            float rim=pow(1.-min(1.,abs(dot(V,N))),3.);
            // 燈斑穿過薄冰，壓力裂縫與冰下夾氣層有不同的深度。
            vec3 ray=p-drone;
            float lamp=spill(drone)*(1.+2.4*smoothstep(.32,.96,dot(normalize(ray),vec3(0.,-.43,.90))));
            float glow=lamp+1.25*spill(beacon)+.56*spill(last);
            float thick=smoothstep(.24,.93,vein*.6+grain*.4+.16*sin(P.z*.19+P.x*.32));
            vec2 fault=mat2(.86,.51,-.51,.86)*uv+vec2(vein*.67,grain*.45);
            vec2 seam=abs(fract(fault*vec2(.12,.23)+.31)-.5);
            float gap=min(seam.x,seam.y+.055*seam.x);
            crack=max(crack,(1.-smoothstep(.001,.006+min(.012,fwidth(gap)),gap))*(.35+.65*thick));
            vec2 cellUV=uv*3.1+h*.095+V.xy*.22;
            vec2 seed=fract(floor(cellUV)*mat2(.319,.743,.851,.239));
            float bead=length(fract(cellUV)-.24-.52*seed);
            float bubble=(1.-smoothstep(.035,.12,bead))*step(.64,seed.x)*smoothstep(.46,.84,grain);
            float poolLight=glow*(.48+.52*abs(dot(N,normalize(ray))));

            float r=distance(P.xz,vec2(0.,609.));
            float wave=lit*(1.-smoothstep(0.,5.,abs(r-lit*43.)));
            float pool=lit*exp(-r*.039);
            vec3 deep=mix(vec3(.003,.017,.051),vec3(.018,.16,.205),thick);
            vec3 frostColor=mix(deep,vec3(.32,.53,.58),frost*frost*.86);
            float energy=.085+.22*light+poolLight*.98+pool*.69+wave*.81;
            vec3 through=vec3(.017,.3,.41)*(.4+thick)*(pool+wave+poolLight*.38);
            a=(frostColor*energy+through)*c.b;
            a+=vec3(.52,.81,.93)*(.56*crack+.17*rim+.84*bubble)*energy;
            a+=vec3(.72,.93,1.)*pow(max(0.,dot(reflect(-V,N),normalize(-ray))),32.)*lamp*.43;
            if(kind==7.){
              alpha=clamp(.32+.27*frost+.2*rim+.36*crack,.28,.93);
              a=a*.71+through*.34+vec3(.26,.6,.68)*(rim*.27+pool*(.19+crack));
            }
            if(kind==8.)a*=vec3(.29,.55,.69);
            if(kind==9.)alpha=.18+.39*frost+.27*crack;
            if(cave>.5)a*=mix(1.,.13,smoothstep(22.+lit*36.,67.+lit*44.,d));
          }
        }else{
          vec3 texel=texture2D(wear,st).rgb;
          vec2 h=texture2D(wearN,st).rg;
          if(finish==2.){texel=texture2D(hull,st).rgb;h=texture2D(hullN,st).rg;}
          if(finish==3.){texel=texture2D(foil,st).rgb;h=texture2D(foilN,st).rg;}
          if(finish==4.)texel=texture2D(decal,st).rgb;
          if(finish==5.)texel=texture2D(cell,st).rgb;
          vec3 U=dFdx(p),W=dFdy(p); vec2 A=dFdx(st),B=dFdy(st);
          vec3 T=cross(W,N)*A.x+cross(N,U)*B.x, D=cross(W,N)*A.y+cross(N,U)*B.y;
          N=normalize(N+((h.x-.5)*T+(h.y-.5)*D)*inversesqrt(max(1.e-16,max(dot(T,T),dot(D,D))))*1.3);
          a=c.rgb*texel*texel*(.46+.78*max(0.,dot(N,S)))+vec3(.24)*pow(max(0.,dot(N,normalize(S+V))),24.);
          a*=mix(vec3(1.),vec3(.66,.87,1.12),cave);
          if(c.r>1.5)a=c.g>1.5 && p.z<progress?vec3(.3,1.5,.96):vec3(2.,.79,.13);
          if(c.b>1.5)a=vec3(.33,1.8,2.)*(.9+.1*sin(t*3.+p.z));
        }
        if(p.y<.12)a*=.48+.52*smoothstep(.15,1.45,distance(p.xz,drone.xz));
        vec3 fog=cave>.5?vec3(.002,.006,.016):skyCol(normalize(vec3(-V.x,max(-V.y,.012),-V.z)),S,day,.6);
        float density=cave>.5?.009:.00042*exp(-.012*max(0.,eye.y+p.y)*.5);
        float fade=max(1.-exp(-density*d),smoothstep(76.,132.,d));
        gl_FragColor=vec4(tone(mix(a,fog,fade)),alpha);
      }`
  },{attributes:['position','normal','color','uv'],samplers:Object.keys(maps),needAlphaBlending:water,
    uniforms:['world','worldViewProjection','eye','drone','cave','t','lit','progress','beacon','last','uTM','uVG']},false)
  for (const [key,tex] of Object.entries(maps)) mat.setTexture(key,tex)
  mat.backFaceCulling = false
  return mat
}
const metal: V3 = [.095,.105,.12], white: V3 = [.8,.79,.76], glow: V3 = [.1,.88,2]
const pi = Math.PI

// 只取本地幾何，保留原始 UV、漆色。原件即使已併入基地批次也不必叫醒。
function stamp(g: Geo, m: Mesh, x=0,y=0,z=0,s=1,sy=s,kind=0,shore=false) {
  const p=m.getVerticesData('position')!, n=m.getVerticesData('normal')!, u=m.getVerticesData('uv')
  const c=m.getVerticesData('color'), base=g.p.length/3
  const mat=m.material, tag=mat===M.hull?2:mat===M.foil?3:mat===M.decal?4:mat===M.cell?5:1
  g.hasColor=true
  for(let i=0;i<p.length/3;i++){
    const j=i*3,k=i*4,ny=n[j+1]*s/sy, inv=1/Math.sqrt(n[j]**2+ny**2+n[j+2]**2)
    g.p.push(x+p[j]*s,y+(shore?Math.max(0,p[j+1]):p[j+1])*sy,z+p[j+2]*s)
    g.n.push(n[j]*inv,ny*inv,n[j+2]*inv)
    g.u.push(u?.[2*i]??0,u?.[2*i+1]??0)
    if(kind) g.c.push(kind,.62,(shore?1.2:1)*(c?.[k]??1),1)
    else if(c) g.c.push(c[k],c[k+1],c[k+2],tag)
    else if(m.name==='ata_eye') g.c.push(...glow,1)
    else g.c.push(1,1,1,tag)
  }
  const indices=m.getIndices()!
  for(let j=0;j<indices.length;j+=3){
    const a=indices[j],b=indices[j+1],d=indices[j+2]
    if(shore && Math.max(p[a*3+1],p[b*3+1],p[d*3+1])<=0)continue
    g.i.push(base+a,base+(sy<0?d:b),base+(sy<0?b:d))
  }
}

// 洞壁從地面下連到拱頂，最後一段抬高，讓結尾的升鏡始終在冰層內。
export function vault() {
  const g=new Geo(), random=rngOf(19)
  g.grid(26,185,(i,j)=>{
    const z=j*4-20,a=i*pi/26,k=Math.min(1,Math.max(0,(z-520)/34))
    const r=19+27*k+1.3*Math.sin(z*.11+a*3)+random()*1.8
    const h=25+33*k+2*Math.sin(z*.14)+random()*2
    return g.col(6,0,.63+random()*.37).v(new Vector3(r*Math.cos(a),h*Math.sin(a)-1.5,z),
      new Vector3(-Math.cos(a),-Math.sin(a)*r/h,0).normalize(),0,0)
  })
  VertexData.ComputeNormals(g.p,g.i,g.n)
  return g
}
function upland(height:(x:number,z:number)=>number) {
  const g=new Geo()
  // 飛行範圍平整，兩邊直接取原本地形的高低起伏。
  const y=(x:number,z:number)=>{
    const d=Math.max(0,Math.abs(x)-16,z-291)
    const ground=Math.min(1,d/34)*(13+Math.max(-8,Math.min(28,height(x*2,z-140)*.82)))
    // 沙脊在岩腳迎風面堆高，避開航道和停機坪。
    const bank=Math.max(0,1-Math.abs(Math.abs(x)-17-2*Math.sin(z*.071))/7)
    if(z<=272 || z>=300)return ground+Math.min(1,Math.abs(z-272)/10)*bank*bank*(.68+.44*Math.sin(z*.19+x*.37))
    const a=Math.abs(x)
    return Math.max(ground,Math.min((z-272)*.55,(300-z)*.33,(a-6)*.68,(32-a)*.4))
  }
  g.grid(80,118,(i,j)=>{
    const x=i*4-160,z=j*4-32,h=y(x,z)
    const n=new Vector3(y(x-2,z)-y(x+2,z),4,y(x,z-2)-y(x,z+2)).normalize()
    const shade=z>276 && z<308 && Math.abs(x)<10?Math.max(.06,1-(z-276)/16):1
    return g.col(n.y>.86?4:5,.16,shade*(.86+.14*n.y)).v(new Vector3(x,h,z),n,0,0)
  })
  return g
}

// 每塊碎岩有獨立的斷面、斜頂與埋入沙面的暗根。湖岸用相同輪廓向下鏡射。
function shard(g:Geo,x:number,z:number,r:number,h:number,ice:boolean,random:()=>number) {
  const count=5+Math.floor(random()*4), angle=random()*pi, tilt=random()*.64-.32
  const corners=Array.from({length:count},(_,i)=>{
    const a=i*pi*2/count+angle, size=r*(.68+random()*.38)
    return [size*Math.cos(a),size*Math.sin(a)*.77,.64+random()*.36]
  })
  const skew=r*(random()-.5)*.7, cap=.16+random()*.47
  for(const sign of ice?[1,-1]:[1]){
    const kind=ice?(sign>0?6:8):5
    for(let j=0;j<count;j++){
      const a=corners[j],b=corners[(j+1)%count]
      const normal=new Vector3(b[1]-a[1],r*.24,a[0]-b[0]).normalize()
      g.grid(1,3,(u,v)=>{
        const [dx,dz,k]=u?b:a
        const w=v===0?1.13:v===1?1:v===2?cap:0
        const y=v===0?(ice?0:-.32):v===1?.38*k:v===2?k+tilt*dx/r:1
        const n=v===3?Vector3.Up():normal
        return g.col(kind,.36,(v===0?.23:v===1?.64:1.13)*k).v(
          new Vector3(x+dx*w+skew*y,sign*y*h,z+dz*w),n,u,v)
      })
    }
  }
}

function landscape(game: Game,path: Route,cave: boolean) {
  const end=path[path.length-1].z, random=rngOf(124)
  const g=cave?vault():upland((x,z)=>game.w.terrain.surface(x,z))
  for(const m of game.pad.tiles){
    stamp(g,m,0,0,0,.39)
    if(!cave)stamp(g,m,0,0,end,.39)
  }
  const chips=rngOf(257)
  if(!cave){
    for(const m of game.view('hab')!.meshes) if(m.material)
      stamp(g,m,15,-.07,10,1.07)
    // 太陽能翼與支架，沿用原基地的太陽能電池圖集。
    for(let i=0;i<4;i++){
      g.col(...metal).at(-14,.95,8+i*4).cyl(.12,2,8).at(0,1,0,-.58).slab(4.7,.1,2.4)
      const k=g.c.length
      g.col(1,1,1).at(0,.055).plane(4.6,2.3,0,0,2,1).end().end().end()
      for(let j=k+3;j<g.c.length;j+=4)g.c[j]=5
    }
    // 冰層退到岩唇後，兩側山脊向前伸進沙坡。
    const rings=[[0,308,.06],[7,296,.12],[9,284,.72],[10,279,.67],[14,277,.95],[22,280,.78],[34,286,.85],[48,303,.9]]
    g.grid(32,rings.length-1,(i,j)=>{
      const a=i*pi/32,[r,z,v]=rings[j],d=r*(.94+random()*.12)
      const n=new Vector3(-Math.cos(a),-Math.sin(a),j<3?-.32:-1).normalize()
      if(j>3)n.set(Math.cos(a)*.5,Math.sin(a)*.5,-1).normalize()
      const h=j===7?-1:d*Math.sin(a)*(j>4?.74+.16*Math.sin(5*a):1)-.8
      const lip=j>2 && j<7?5*Math.abs(Math.cos(a)):0
      return g.col(j>2?5:6,.16,v).v(new Vector3(d*Math.cos(a),h,z-lip+random()*1.6),n,0,0)
    })
  }else{
    g.col(6,0,.83).at(0,0,268).plane(112,610).end()
    // 冰下的湖床與倒影都寫入同一批不透明幾何，只疊一層透明冰面。
    g.col(6,0,.34).at(0,-26,625).plane(240,220).end()
    for(let i=0;i<40;i++){
      const a=i*2.4,central=i<7,r=central?random()*4:35+random()*3
      const x=r*Math.cos(a),z=609+r*Math.sin(a)
      if(z<586 && Math.abs(x)<22)continue
      const size=central?2+random()*2:5+random()*4,h=central?7+random()*9:9+random()*15
      shard(g,x,z,size,h,true,chips)
    }
  }
  for(let z=0;z<end;z+=4)for(const s of [-1,1]){
    const x=s*(15.7+random()*2.5),r=.6+random()*2.1
    if(cave)stamp(g,game.w.rocks.fragment(Math.floor(random()*4)),x,-.18,z,r,r*(.6+random()*1.6),6)
    else if(z>26){
      shard(g,x,z,r,r*(.7+chips()*.85),false,chips)
      for(let j=0;j<3;j++)shard(g,x-s*(1+chips()*3),z+chips()*3,r*.23,r*(.09+chips()*.21),false,chips)
    }
  }
  for(let i=0;i<150;i++){
    const x=(random()-.5)*29,z=4+random()*(end-10),r=.04+random()**3*.18
    stamp(g,game.w.rocks.fragment(i%4),x,-.015,z,r,r*.44,cave?6:5)
  }
  for (const p of path) {
    if (!p.y) continue
    g.at(p.x,p.y+.7,p.z,pi/2).col(...metal).torus(3.35,.19,24,5).col(2,2,0).torus(3.13,.085,28,5)
    for (let i=0;i<4;i++) g.at(0,0,0,0,i*pi/2).at(3.35,0).col(...white).slab(.48,.54,.9).end().end()
    g.end()
    if (p.gust) for (let i=0;i<4;i++) {
      g.at(-Math.sign(p.gust)*11,3,p.z-19-i*5).col(...metal).cylX(1.4,1,10)
        .col(2,1,0).at(0,0,0,0,0,pi/2).torus(1.4,.13,12,4).end().end()
    }
  }
  return g
}
export function iceScene(game:Game, f: Flight, path: Route, rank: number) {
  const {engine,terrain}=game.w, scene=new Scene(engine), cave=f.leg===2
  const mat=icePaint(scene,terrain.flightMaps), sheet=cave?icePaint(scene,terrain.flightMaps,true):null
  scene.detachControl()
  scene.skipPointerMovePicking = scene.skipPointerDownPicking = scene.skipPointerUpPicking = true
  scene.clearColor = cave ? new Color4(.022,.052,.102,1) : new Color4(.8,.69,.57,1)
  const cam = new FreeCamera('chase',Vector3.Zero(),scene)
  cam.inputs.clear(); cam.minZ=.15; cam.maxZ=160; cam.fov=.98
  const body=new Geo(), rotor=new Geo()
  for(const m of game.ata.meshes){
    if(m.name==='ataR')stamp(rotor,m)
    else if(m.material && !m.name.startsWith('ataR'))stamp(body,m)
  }
  for(let i=0;i<rank;i++)body.col(...glow).at((i-2.5)*.043,-.017,-.181).slab(.024,.041,.01).end()
  const drone=body.mesh('scout',scene,mat,false)
  drone.scaling.setAll(2.5)
  const blades=[.255,.375].map(y=>{
    const blade=rotor.mesh('rotor',scene,mat,false)
    blade.parent=drone; blade.position.y=y
    return blade
  })
  landscape(game,path,cave).mesh('rim',scene,mat,false).freezeWorldMatrix()
  if(sheet){
    const skin=new Geo().col(7,0,1).at(0,0,648).plane(160,150).end()
    // 信標旁的冰簾只有一層，後面看得見較深的岩冰。
    for(const p of path.slice(0,-1))for(const s of [-1,1]){
      skin.col(9,0,1.3).grid(9,5,(i,j)=>{
        const a=i*pi/9,b=j/5
        return skin.v(new Vector3(s*(23-8.6*Math.sin(a)+b*b*9),b*(9+2*Math.sin(a*3+p.z))-.4,p.z+2*i-9),
          new Vector3(-s,b*1.8,-1.5*Math.cos(a)).normalize(),0,0)
      })
    }
    skin.mesh('lake',scene,sheet,false).freezeWorldMatrix()
  }
  const sky=cave?null:new Geo().col(3,0,0).sphere(138,20).mesh('sky',scene,mat,false)
  const dust = new Geo(),random=rngOf(77)
  for (let i=0;i<54;i++) dust.col(...(cave?glow:white)).at(2*Math.sin(i*8),Math.sin(i*4)*.6,2*Math.cos(i*8)).slab(.07,.04,.035).end()
  const spray = dust.mesh('spray',scene,mat,false)
  const mist=new Geo()
  if(cave)for(let i=0;i<146;i++){
    const r=3+random()*16,a=random()*pi*2
    mist.col(...(i%6?white:glow)).at(r*Math.cos(a),random()**2*8,r*Math.sin(a),random(),a).slab(.045+random()*.09,.13,.055).end()
  }
  const flakes=cave?mist.mesh('frost',scene,mat,false):null
  const target = new Vector3(),beacon=new Vector3(),last=new Vector3()
  const tone=new Vector4(),vignette=new Vector4(.45,.255,.05,-2.2)
  const paints=sheet?[mat,sheet]:[mat]
  for(const m of paints)m.setFloat('cave',+cave)
  function draw(reveal: number, flash: number, preview=0) {
    const k = cave ? Math.min(1,reveal/4) : 0, t = f.time+reveal, w = wind(f,path[f.i])
    const rise=k*k*(3-2*k),pulse=Math.sin(pi*k)*Math.exp(-k*3)
    drone.position.set(f.x,f.y+1.02+.035*Math.sin(t*4),f.z)
    drone.rotation.set(f.vz*.047,0,-f.vx*.055)
    blades[0].rotation.y=t*37; blades[1].rotation.y=-t*33
    spray.position.set(f.x+(w?Math.sin(t*5)*3:0),w||flash?f.y+.8:.69,f.z)
    spray.rotation.y=t*3
    spray.scaling.set(w?4:1+flash*2,1+flash*5,1+flash)
    if(flakes){
      flakes.setEnabled(k>0)
      flakes.position.set(0,.2+rise*2,609)
      flakes.rotation.y=k*.76
      flakes.scaling.set(.23+rise*1.25,.16+rise*1.3,.23+rise*1.25)
    }
    cam.position.set(f.x*(1-rise)+rise*4*Math.sin(t*.35),f.y+3.78+15*rise+pulse*Math.sin(t*27)*.38,f.z-6.3-18*rise)
    const focus=path[f.i]
    if(focus && preview>0){
      const k=Math.min(1,preview/2)**2
      cam.position.x+=(focus.x-cam.position.x)*k
      cam.position.y+=(focus.y+3.1-cam.position.y)*k
      cam.position.z+=(focus.z-8-cam.position.z)*k
    }
    sky?.position.copyFrom(cam.position)
    cam.rotation.set(.265+.15*rise,0,-f.vx*.009+pulse*.02*Math.sin(t*21))
    cam.getViewMatrix(); cam.getProjectionMatrix()
    const p=path[f.i],q=path[f.i-1]
    beacon.set(p?.x??0,p?.y??4,p?.z??609)
    last.set(q?.x??0,q?.y??2,q?.z??0)
    tone.set(cave?1.6:1.18,1.12,1/engine.getRenderWidth(),1/engine.getRenderHeight())
    for(const m of paints)m.setVector3('eye',cam.position).setVector3('drone',drone.position)
      .setVector4('uTM',tone)
      .setVector4('uVG',vignette).setVector3('beacon',beacon).setVector3('last',last)
      .setFloat('t',t).setFloat('lit',Math.min(1,k*1.4)).setFloat('progress',q?q.z+1:-10)
    if (p) {
      target.set(p.x,p.y+.7,p.z)
      Vector3.TransformCoordinatesToRef(target,cam.getTransformationMatrix(),target)
    }
  }
  draw(0,0)
  return {scene,draw,target}
}
