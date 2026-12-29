import * as T from 'three'
import { rng, smooth } from '../core/math'
import { ATMOS_PARS, G, MOODS, current, skyLight } from './atmos'
import { surfaceAt } from './terrain'
import type { Festival } from '../game/festival'

// 以球冠為原點、半徑為單位。近景縫片有真正的凹槽，遠景保留輪廓、吊索和吊籃。
function envelope(near: boolean) {
  const xyz:number[]=[], uv:number[]=[], part:number[]=[], faces:number[]=[]
  function skin(code:number, n:number, m:number, at:(u:number,v:number)=>number[]) {
    const start=part.length
    for(let j=0;j<=m;j++) for(let i=0;i<=n;i++){
      const u=i/n,v=j/m
      xyz.push(...at(u,v)); uv.push(u,v); part.push(code)
      if(i*j) {
        const b=start+j*(n+1)+i
        faces.push(b-n-2,b,b-1,b-n-2,b-n-1,b)
      }
    }
  }
  const tau=2*Math.PI
  skin(0,near ? 100 : 10,near ? 22 : 7,(u,v)=>{
    const a=u*tau,t=v*2.99
    const r=Math.sin(t)*(1+.19*Math.cos(t))*(near ? 1-.024*Math.pow(.5+.5*Math.cos(a*20),3) : 1)
    return [r*Math.cos(a),1.21*(Math.cos(t)-1),r*Math.sin(a)]
  })
  function cylinder(code:number,x:number,y:number,z:number,r:number,h:number,segments=8,taper=1) {
    skin(code,segments,1,(u,v)=>{
      const w=r*(1-v+v*taper)
      return [x+w*Math.cos(u*tau),y-h*v,z+w*Math.sin(u*tau)]
    })
  }
  cylinder(1,0,-2.72,0,.116,.115,near?24:6,.87)
  cylinder(2,0,-2.39,0,.13,.06,near?24:6,.86)
  for(let i=0;i<4;i++) {
    const angle=(i+.5)*tau/4
    cylinder(2,.104*Math.cos(angle),-2.407,.104*Math.sin(angle),near?.0023:.009,.32,near?5:3)
  }
  if(near) {
    cylinder(2,0,-2.711,0,.119,.019,24)
    cylinder(2,0,-2.82,0,.107,.018,24)
    cylinder(2,0,-2.55,0,.038,.045,12,.85)
    skin(2,24,1,(u,v)=>[.114*v*Math.cos(u*tau),-2.817,.114*v*Math.sin(u*tau)])
    // 乘客以籃緣為高度零點，單位為半徑的千分之一。面向落腳處與來時的鏡頭。
    function oval(code:number,x:number,y:number,z:number,w:number,h:number,d:number,n=8,m=5) {
      skin(code,n,m,(u,v)=>{
        const a=u*tau,r=Math.sin(v*Math.PI)
        return [x+w*r*Math.cos(a),y+h*Math.cos(v*Math.PI),z+d*r*Math.sin(a)]
      })
    }
    function limb(code:number,from:number[],to:number[],r:number) {
      const a=new T.Vector3(...from), b=new T.Vector3(...to)
      const axis=b.clone().sub(a).normalize(), side=new T.Vector3(0,0,1).cross(axis).normalize()
      const up=axis.clone().cross(side)
      skin(code,8,4,(u,v)=>{
        const w=r*(v===0 || v===1 ? .08 : 1)
        return a.clone().lerp(b,v).addScaledVector(side,w*Math.cos(tau*u)).addScaledVector(up,w*Math.sin(tau*u)).toArray()
      })
    }
    for(const kid of [false,true]){
      const start=xyz.length, coat=kid?4:3, y=kid?54:78, shoulder=kid?29:49
      const width=kid?19:24, head=kid?17:18
      // 蓬鬆外套、立領、脖子。橫向車線在片段著色器裡跟著同一組 UV。
      skin(coat,16,16,(u,v)=>{
        const a=tau*u, w=width*(.64+.36*Math.sin(Math.PI*Math.min(1,v*1.8))+.06*Math.sin(8*Math.PI*v))
        return [w*Math.cos(a),shoulder+9-v*(shoulder+31),w*.81*Math.sin(a)]
      })
      oval(5,0,shoulder+10,0,10,12,10)
      oval(14,0,shoulder+7,0,width*.84,7,width*.78,12,5)
      oval(5,0,y,2,head,21,17,16,10)
      oval(6,0,y+8,-3,head+1,15,17,12,6)
      oval(6,-5,y+13,12,12,5,5)
      for(const side of [-1,1]){
        oval(5,side*head,y-1,1,3,5,4,6,4)
        oval(8,side*7,y+1,17.6,2.1,2.7,1.6,7,4)
        oval(6,side*7,y+6,16.7,4,1,1.2,6,4)
      }
      oval(5,0,y-3,18,2.8,3.6,3.5)
      skin(9,10,1,(u,v)=>{
        const t=2*u-1
        return [7*t,y-10+3*t*t+2*v,18.2-.7*t*t]
      })
      if(kid){
        oval(7,0,y+16,-1,20,12,20,12,6)
        oval(7,0,y+12,0,21,5,21,14,4)
        oval(7,0,y+29,-2,6,6,6)
        // 左手越過籃緣，食指朝向獵隼。
        limb(12,[-14,29,0],[-28,24,14],8)
        oval(12,-28,24,14,7,7,7)
        limb(12,[-28,24,14],[-43,21,23],7)
        oval(13,-43,21,23,7,6,6)
        limb(13,[-46,22,23],[-63,13,19],2.4)
      }else{
        limb(3,[18,49,0],[37,41,10],10)
        oval(3,36,42,9,9,9,9)
        limb(10,[36,42,9],[39,69,14],8)
        oval(11,39,72,14,7,9,5)
        for(let j=-1;j<=1;j++) oval(11,39+4*j,80,14,1.9,6-Math.abs(j),2,5,4)
        oval(11,33,74,16,3,5,3,6,4)
      }
      const x=kid?1:-1
      limb(coat,[x*(width-5),shoulder,0],[x*(width+7),shoulder-20,7],9)
      limb(coat,[x*(width+7),shoulder-17,7],[x*(width+6),5,23],8)
      oval(5,x*(width+6),5,24,8,8,9)
      for(let j=start;j<xyz.length;j+=3){
        const right=xyz[j], front=xyz[j+2]
        xyz[j]=((kid?-29:6)-.51*right-.86*front)*.001
        xyz[j+1]=xyz[j+1]*.001-2.711
        xyz[j+2]=((kid?-30:35)+.86*right-.51*front)*.001
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('piece',new T.Float32BufferAttribute(part,1))
  g.setIndex(faces); g.computeVertexNormals()
  return g
}
const palette=[0xcf3428,0x127a91,0xe88316,0x3855a0,0x8d2943,0x298670,0xe3ad2d,0x823972]
const vertex=`
  ${ATMOS_PARS}
  attribute float piece;
  attribute vec3 info;
  varying vec2 st;
  varying vec3 n, p, dye, local;
  varying vec4 fog, detail;
  void main(){
    vec3 q=position, N=normal;
    float arm=info.y;
    if(piece>9.5 && piece<13.5){
      bool wave=piece<11.5;
      vec2 pivot=wave ? vec2(-2.669,.061) : vec2(-2.682,-.046);
      float a=wave ? mix(.98,.08+.39*sin(9.*uTime),arm) : mix(-.78,.0,arm);
      mat2 rotate=mat2(cos(a),sin(a),-sin(a),cos(a));
      q.yz=rotate*(q.yz-pivot)+pivot;
      N.yz=rotate*N.yz;
    }
    p=(instanceMatrix*vec4(q,1.)).xyz;
    local=q; n=normalize(mat3(instanceMatrix)*N);
    dye=instanceColor; st=uv;
    vec3 ray=p-cameraPosition;
    fog=atmosOf(ray,cameraPosition);
    detail=vec4(piece,info.x,info.z,0.);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`
const fragment=`
  ${ATMOS_PARS}
  uniform vec3 foot, chick;
  varying vec2 st;
  varying vec3 n, p, dye, local;
  varying vec4 fog, detail;
  void main(){
    float piece=detail.x, seed=detail.y, fire=detail.z;
    vec3 N=normalize(n), base=dye;
    float shade=1., glow=0.;
    if(piece<.5) {
      vec2 cloth=vec2(st.x*20.,st.y*13.);
      vec2 panelID=floor(cloth);
      float pattern=mod(seed,4.);
      float pale=pattern<1. ? mod(floor(panelID.x*.5),2.) :
        pattern<2. ? mod(floor((panelID.x+step(6.,panelID.y))*.5),2.) :
        pattern<3. ? step(1.,mod(panelID.x+panelID.y,4.))*step(5.,panelID.y)*step(panelID.y,7.) :
        step(.68,fract(cloth.y*.28+abs(fract(cloth.x*.25)-.5)*.62));
      vec3 silk=mix(vec3(.98,.68,.26),vec3(.98,.9,.7),step(2.,mod(seed,5.)));
      base=mix(dye,silk,pale*.93);
      if(st.y<.11 || st.y>.84) base=mix(dye,vec3(.06,.04,.03),.42);
      if(abs(st.y-.14)<.012 || abs(st.y-.81)<.012) base=silk;
      float close=1.-smoothstep(36.,112.,distance(cameraPosition,p));
      if(close>.01){
        vec2 seam=abs(fract(cloth+.5)-.5);
        vec3 grain=texture2D(tNoise,local.xz*4.+vec2(local.y*2.,seed)).rgb-.5;
        vec2 rip=texture2D(tNoise,cloth*vec2(.36,.084)+grain.r*.032).gb-.5;
        float fold=sin(cloth.x*6.283)*.13+sin(cloth.x*56.+grain.g*7.)*.047;
        vec3 tangent=normalize(vec3(-local.z,.0001,local.x));
        N=normalize(N+close*(tangent*(fold+rip.x*.21)+grain*.10+vec3(0.,rip.y*.24,0.)));
        shade+=close*(grain.b*.26+rip.x*.17-.33*(1.-smoothstep(.004,.029,seam.x))-.18*(1.-smoothstep(.002,.012,seam.y)));
      }
      glow=fire*pow(smoothstep(.39,1.,st.y),2.)*2.8;
    } else if(piece<1.5) {
      vec2 weave=st*vec2(87.,29.);
      float reed=sin(weave.y*6.28+.8*sin(weave.x*3.14));
      vec2 grain=texture2D(tNoise,st*vec2(6.,.6)).rg-.5;
      N=normalize(N+vec3(grain.x,.32*reed,grain.y));
      base=vec3(.52,.24,.075)*(.75+.17*reed+.3*grain.x);
      shade=.54+.46*sin(st.y*3.14);
    } else if(piece<2.5) base=vec3(.076,.047,.027);
    else if(piece<4.5 || abs(piece-10.)<.4 || abs(piece-12.)<.4){
      base=piece<3.5 || abs(piece-10.)<.4 ? vec3(.024,.068,.18) : vec3(.045,.19,.32);
      float seam=cos(st.y*25.133+.45*sin(st.x*12.566));
      shade=.91-.23*seam;
    }else if(abs(piece-6.)<.4) base=vec3(.055,.024,.014);
    else if(abs(piece-7.)<.4 || piece>13.5){
      base=vec3(.91,.82,.62);
      shade=.91+.09*sin(st.x*100.53);
    }else if(abs(piece-8.)<.4) base=vec3(.009,.006,.008);
    else if(abs(piece-9.)<.4) base=vec3(.21,.032,.026);
    else base=vec3(.94,.49,.31);
    float lambert=dot(N,uSunDir);
    vec3 lit=uAmbSky*(.46+.2*N.y)+uSunCol*(.10+.26*max(0.,lambert));
    if(piece<.5) lit+=uSunCol*.13*max(0.,-lambert);
    vec3 color=base*lit*shade+vec3(1.,.29,.044)*(base+.13)*glow;
    if(piece>2.5){
      vec3 toFire=vec3(0.,-2.56,0.)-local;
      float warm=(.23+.77*max(0.,dot(N,normalize(toFire))))/(1.+60.*dot(toFire,toFire));
      color+=base*(vec3(.18,.20,.25)*(.68+.32*N.y)+vec3(1.36,.61,.21)*warm*fire);
    }else if(piece>.5) color+=base*vec3(.63,.24,.06)*fire;
    vec3 a=(p-foot)*vec3(3.6,6.,5.), b=(p-chick)*vec3(4.,7.,6.);
    color*=1.-.68*max(exp(-dot(a,a)),exp(-dot(b,b)));
    gl_FragColor=vec4(mix(color,fog.rgb,fog.a),1.);
  }`

// 火舌從燃燒器往上捲，熱氣照亮球囊內襯；半透明區只佔火口的尺寸。
function burner() {
  return new T.ShaderMaterial({
    uniforms:{...G},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      varying vec2 st; varying float heat; attribute vec3 info;
      void main(){
        vec3 at=(instanceMatrix*vec4(0.,-2.56,0.,1.)).xyz;
        vec3 right=normalize(cross(vec3(0.,1.,0.),cameraPosition-at));
        vec3 w=at+(right*position.x*.18+vec3(0.,uv.y*.26,0.))*length(instanceMatrix[0].xyz);
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); st=uv; heat=info.z;
      }`,
    fragmentShader:`
      varying vec2 st; varying float heat; uniform sampler2D tNoise; uniform float uTime;
      void main(){
        vec2 noise=texture2D(tNoise,st*vec2(.22,.37)-vec2(0.,uTime*.87)).gb-.5;
        float y=st.y, x=(st.x-.5)*2.+noise.x*y*.46+.13*sin(y*9.+uTime*6.)*y;
        float core=exp(-x*x*(9.+y*14.))*(1.-smoothstep(.16,.98,y+noise.y*.33));
        vec3 c=mix(vec3(.14,.36,1.),vec3(1.,.37,.055),smoothstep(.04,.3,y));
        gl_FragColor=vec4(c*(1.+core*3.),core*heat);
      }`
  })
}

// 低雲沿谷地浮動，頂面與陰影取不同頻率的雜訊，穿出雲層時淡入。
function cloudSea() {
  const geometry=new T.PlaneGeometry(4500,3400,72,46)
  geometry.rotateX(-Math.PI/2)
  const material=new T.ShaderMaterial({
    uniforms:{...G},transparent:true,depthWrite:false,
    vertexShader:`
      ${ATMOS_PARS}
      varying vec3 w; varying float depth;
      void main(){
        w=position+vec3(700.,392.,450.);
        vec2 p=w.xz*.00085+vec2(uTime*.0007,0.);
        depth=texture2D(tNoise,p).r+.48*texture2D(tNoise,p*2.8).g;
        w.y+=90.*(depth-.65);
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
      }`,
    fragmentShader:`
      ${ATMOS_PARS}
      varying vec3 w; varying float depth;
      void main(){
        vec2 q=w.xz*.00085+vec2(uTime*.0007,0.);
        vec2 curl=texture2D(tNoise,q*2.42).rg-.5;
        vec3 tuft=texture2D(tNoise,q*5.+curl*.21).rgb;
        float a=.41*tuft.g+.24*tuft.b+.35*texture2D(tNoise,q*14.-curl*.4).r;
        float d=depth+.51*a;
        vec3 N=normalize(vec3(.6*curl.x+.6*tuft.g-.3,.66,.4*curl.y+tuft.b-.5));
        vec3 L=mix(.73*uAmbSky+.18*uHorizon,.83*uHorizon+.16*uSunCol,
          smoothstep(.57,1.39,d+.46*dot(N,uSunDir)));
        float opacity=smoothstep(.65,1.12,d)*smoothstep(415.,485.,cameraPosition.y);
        opacity*=1.-smoothstep(1150.,1640.,distance(w.xz,vec2(700.,450.)));
        gl_FragColor=vec4(applyAtmos(L,w-cameraPosition,cameraPosition),opacity*.94);
      }`,
  })
  const mesh=new T.Mesh(geometry,material)
  mesh.frustumCulled=false; mesh.renderOrder=5
  return mesh
}
const mat=new T.Matrix4(), color=new T.Color(), none=new T.Vector3(0,-1000,0)
const count=256
export class Balloons {
  group=new T.Group()
  private fabric=new T.ShaderMaterial({uniforms:{...G,foot:{value:none},chick:{value:none}},side:T.DoubleSide,vertexShader:vertex,fragmentShader:fragment})
  private near=new T.InstancedMesh(envelope(true),this.fabric,3)
  private far=new T.InstancedMesh(envelope(false),this.fabric,count+15)
  private flame=new T.InstancedMesh(new T.PlaneGeometry(),burner(),3)
  private clouds=cloudSea()
  private set=new Float32Array(count*5)
  private active=0
  private light=-1
  constructor(){
    const r=rng(2906)
    for(let i=0; i<count; i++){
      const k=5*this.active, high=i>=124, x=high ? 1300+r()*1140 : -870+r()*2610
      const z=high ? 300+(r()-.58)*(x-1030)*1.45 : 770-(x+700)*.19+(i%2 ? 1 : -1)*(156+670*r())
      const radius=6+r()*8, floor=surfaceAt(x,z)+radius*3+30
      // 避開高山，讓相聚的那顆始終高過旁邊的球冠，從檢查點直接進場也一樣。
      const y=high ? 396+r()*82 : 75+r()*388, phase=r()*6.28
      if(floor>478) continue
      this.set[k]=x; this.set[k+1]=Math.max(floor,y)
      this.set[k+2]=z; this.set[k+3]=radius; this.set[k+4]=phase
      this.active++
    }
    for(const b of [this.near,this.far,this.flame]){
      b.frustumCulled=false
      b.instanceMatrix.setUsage(T.DynamicDrawUsage)
      b.geometry.setAttribute('info',new T.InstancedBufferAttribute(new Float32Array(b.count*3),3).setUsage(T.DynamicDrawUsage))
      if(b!==this.flame) b.setColorAt(0,color)
      this.group.add(b)
    }
    this.flame.renderOrder=7
    this.group.add(this.clouds)
  }
  private place(b:T.InstancedMesh,id:number,seed:number,x:number,y:number,z:number,r:number,wave:number,fire:number) {
    if(b===this.near) mat.identity()
    else mat.makeRotationY(seed*1.31)
    mat.multiplyScalar(r); mat.elements[15]=1
    mat.setPosition(x,y,z)
    b.setMatrixAt(id,mat)
    b.setColorAt(id,color.setHex(palette[seed%palette.length]))
    b.geometry.attributes.info.setXYZ(id,seed,wave,fire)
    if(b===this.near) {
      this.flame.setMatrixAt(id,mat)
      this.flame.geometry.attributes.info.setXYZ(id,seed,wave,fire)
    }
  }
  frame(run:Festival) {
    const s=run.c.s,t=s.t, f=s.falcon, i=run.index, a=run.action
    const k=.39+.28*(i/run.last)+.33*run.sun
    if(this.light!==Math.floor(64*k)){
      this.light=Math.floor(64*k)
      G.uSunDir.value.set(.99,.024+.145*run.sun,-.105).normalize()
      G.uSunCol.value.setRGB(1,.55+.19*k,.28+.16*k).multiplyScalar(1.65+2.15*k)
      G.uFogDen.value=.00054-.00023*k
      G.uHorizon.value.setRGB(.88+.22*k,.56+.24*k,.49+.09*k)
      current.exposure=MOODS.dawn.exposure
      skyLight()
    }
    this.clouds.visible=f.pos.y>410
    this.fabric.uniforms.foot.value=run.contact?f.pos:none
    this.fabric.uniforms.chick.value=run.hideout(i)?run.child:none
    let near=0,far=0
    for(let j=0;j<=run.last;j++){
      const p=run.seats[j],r=run.radius(j), basket=run.basket(j)
      const close=j>=i-1 && j<=i+1
      const arm=j===i ? run.kick ? 1-smooth(.52,1,a) : smooth(.42,.64,a) : 0
      const flame=.28+.72*smooth(.17,.92,Math.sin(1.6*t+j*3.2))+.26*arm
      this.place(close ? this.near : this.far,close ? near++ : far++,j+2,
        p.x,p.y+(basket ? 2.711*r : 0),p.z+(basket ? .119*r : 0),r,arm,flame)
    }
    for(let j=0;j<this.active;j++){
      const n=j*5, phase=this.set[n+4], drift=t*.11+phase
      const scatter=run.windy ? 32*Math.sin(phase)*smooth(1,6,i+run.c.travel) : 0
      const x=this.set[n]+18*Math.sin(drift),z=this.set[n+2]+12*Math.cos(drift)+scatter
      if(x<f.pos.x-75 || x>f.pos.x+1450) continue
      const y=this.set[n+1]+13*Math.sin(1.4*drift)+70*(1-Math.exp(-s.t0/110))
      this.place(this.far,far++,j+5,x,y,z,this.set[n+3],0,.5+.5*Math.sin(1.9*t+phase))
    }
    this.near.count=this.flame.count=near; this.far.count=far
    this.update(this.near); this.update(this.flame); this.update(this.far)
  }
  private update(b:T.InstancedMesh){
    b.instanceMatrix.needsUpdate=true
    if(b.instanceColor) b.instanceColor.needsUpdate=true
    b.geometry.attributes.info.needsUpdate=true
  }
  dispose(){
    this.group.removeFromParent()
    for(const b of [this.near,this.far,this.flame]) { b.dispose(); b.geometry.dispose() }
    this.flame.material.dispose(); this.fabric.dispose()
    this.clouds.geometry.dispose(); this.clouds.material.dispose()
  }
}
