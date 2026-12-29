import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Geo } from '../core/geo'
import { mats } from '../core/mats'
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { rng, smooth, V } from '../core/math'
import type { Game } from '../game/game'
import type { Eye } from '../game/eye'
import { TONE } from '../sea/glsl'

// 三圈雲共用一張無縫密度圖。圓形雲瓣由後往前疊，亮度與透明度分開，沒有流線位移。
const wallVertex=`precision highp float;
attribute vec3 position;
attribute vec2 uv;
uniform mat4 viewProjection;
uniform float time;
varying vec2 st;
varying vec3 wp;
varying vec4 wall;
void main(){
 float layer=position.z;
 st=vec2(uv.x+layer*(.317+1./3.),uv.y);
 float a=position.x+time*(.003+.0017*layer);
 float r=690.+layer*103.+uv.y*uv.y*175.;
 vec2 radial=vec2(sin(a),cos(a));
 wp=vec3(320.+radial.x*r,position.y,1480.+radial.y*r);
 // 外擴曲面的平滑法線，另存每圈未偏移的橫向座標。
 wall=vec4(radial.x,-350.*uv.y/(465.+115.*layer),radial.y,uv.x);
 gl_Position=viewProjection*vec4(wp,1.);
}`
const wallFragment=`precision highp float;
uniform sampler2D mist;
uniform vec3 sun,cam;
uniform vec4 flash;
uniform float rain,wallOpacity;
varying vec2 st;
varying vec3 wp;
varying vec4 wall;
${TONE}
void main(){
 vec3 d=normalize(wp-cam);
 vec4 cloud=texture2D(mist,st);
 float h=st.y;
 float light=smoothstep(.08,.91,h+.34*(cloud.r-.5));
 vec3 col=mix(vec3(.115,.16,.21),vec3(1.6,1.73,1.84),light);
 float curtain=smoothstep(.1,.37,h+.09*cloud.g);
 col=mix(vec3(.31,.38,.44)*(.74+.38*cloud.g),col,curtain);
 col=mix(col,vec3(.48,.56,.61),1.-smoothstep(.08,.19,h));
 float alpha=mix(.67+.21*cloud.g,cloud.a*.86,curtain);
 // 從雲頂缺口照到風眼中心的陽光。沿視線取離光軸最近的一點。
 vec3 toEye=vec3(320.,0.,1480.)-cam;
 float c=dot(d,sun);
 float t=clamp((dot(toEye,d)-dot(toEye,sun)*c)/max(.001,1.-c*c),0.,length(wp-cam));
 vec3 ray=t*d-toEye;
 float y=dot(ray,sun);
 float beam=(1.-smoothstep(12.,115.,length(ray-sun*y)))*smoothstep(-10.,90.,y)*smoothstep(10.,220.,t);
 col+=vec3(1.1,.92,.6)*beam;
 alpha=max(alpha,.45*beam);
 col=mix(col,col*vec3(.12,.14,.16),rain);
 col+=vec3(.57,.72,1.)*flash.w*(.23+2.*pow(max(0.,dot(d,flash.xyz)),12.));
 // 圈外斜看時，左右輪廓取決於視線與曲面的夾角。連光束、雨幕也一起淡出。
 float n=.75*cloud.b+.25*cloud.g;
 float edge=smoothstep(.08,.34+.24*n,abs(dot(d,wall.xyz)));
 edge*=smoothstep(0.,.035+.04*n,min(wall.w,1.-wall.w));
 edge*=smoothstep(0.,.06+.06*n,h)*smoothstep(0.,.12+.14*n,1.-h);
 gl_FragColor=outC(col,alpha*edge*wallOpacity*smoothstep(5.,78.,length(wp-cam)));
}`

function clouds(g:Game,root:TransformNode){
  const width=512,height=96,data=new Uint8Array(width*height*4),rand=rng(193)
  // 每團由一個寬底和幾個不同高度的圓頂組成，外緣保留約四成半徑給羽化。
  for(let row=0;row<3;row++)for(let i=0;i<19;i++){
    const x=(i+rand()*.65)*width/19,y=31+row*14+rand()*13
    for(let j=0;j<5;j++){
      const cx=x+rand()*29-14,cy=y+rand()*13-6
      const rx=j?8+rand()*11:26,ry=j?8+rand()*10:19
      for(let v=Math.floor(cy-ry);v<=Math.min(height-1,cy+ry);v++){
        const dy=(v-cy)/ry
        for(let u=Math.floor(cx-rx);u<=cx+rx;u++){
          const dx=(u-cx)/rx,r=dx*dx+dy*dy
          if(r>=1)continue
          const k=(v*width+((u+width)%width))*4,a=.78*smooth(1,.29,r)
          data[k]+=a*(128+100*dy-40*dx-data[k])
          data[k+3]+=a*(255-data[k+3])
        }
      }
    }
  }
  // 連續的大尺度明暗，底部另留垂直的雨幕濃淡。
  const noise=Array.from({length:64},rand), shade=Array.from({length:32*7},rand)
  for(let x=0;x<width;x++){
    const i=x>>3,f=smooth(0,8,x%8),n=noise[i]*(1-f)+noise[(i+1)%64]*f
    const j=x>>4,k=(j+1)%32,w=smooth(0,16,x%16)
    for(let y=0;y<height;y++){
      const a=(y>>4)*32,b=a+32,v=smooth(0,16,y%16),p=(y*width+x)*4
      const soft=(shade[a+j]*(1-w)+shade[a+k]*w)*(1-v)+(shade[b+j]*(1-w)+shade[b+k]*w)*v
      data[p]=Math.min(255,data[p]*(.76+.48*soft))
      data[p+1]=255*n
      data[p+2]=255*soft
      data[p+3]*=.72+.28*soft
    }
  }
  const mist=RawTexture.CreateRGBATexture(data,width,height,g.scene,true,false,Texture.TRILINEAR_SAMPLINGMODE)
  mist.wrapU=Texture.WRAP_ADDRESSMODE;mist.wrapV=Texture.CLAMP_ADDRESSMODE
  root.onDisposeObservable.addOnce(()=>mist.dispose())
  const mat=new ShaderMaterial('eyewall',g.scene,{vertexSource:wallVertex,fragmentSource:wallFragment},{
    attributes:['position','uv'],uniforms:['viewProjection','time','sun','cam','flash','rain','wallOpacity','uTone'],
    samplers:['mist'],needAlphaBlending:true})
  mat.disableDepthWrite=true;mat.backFaceCulling=false
  mat.setVector3('sun',g.env.sunDir).setVector4('flash',g.env.flash).setVector4('uTone',g.env.tone)
  mat.setVector3('cam',g.cam.position).setTexture('mist',mist)
  const banks=[]
  for(let i=0;i<3;i++){
    // 三圈首尾錯開，避免在同一方位露出整條天空。
    const bank=new Geo().surf((u,v)=>[(u+i/3)*Math.PI*2,v*(465+115*i)-52,i,0,0,1,u,v],
      96,6).build('spiral',g.scene,mat,root)
    bank.alwaysSelectAsActiveMesh=true
    bank.alphaIndex=-8-i
    banks.push(bank)
  }
  return {mat,banks}
}

type Point=[number,number,number]
function tanker(g:Game,root:TransformNode){
  const skin=mats.surf('hull',{bump:.55}),body=new Geo(),props=[]
  const white:Point=[.79,.82,.81], dark:Point=[.055,.083,.115], orange:Point=[.95,.19,.035]
  // 機腹前圓後收，機尾向上翹，翼剖面由前緣向後緣收尖。
  body.color=white
  body.loft((u,v)=>{
    const a=u*Math.PI*2,r=2.05*Math.sqrt(1-Math.pow(2*v-1,6))*(.3+.7*smooth(0,.42,v))
    return [r*Math.cos(a),r*1.08*Math.sin(a)+2.1*smooth(.4,.02,v),30*v-15]
  },24,32,([x,y,z])=>[x,y-2.1*smooth(-3,-14,z),z*.02],undefined,0,(u,v)=>[u*3,v*7])
  body.color=dark
  body.at([0,1.02,12.3],null,q=>q.sphere(1.65,.86,1.95,14))
  const foil=(l:number,chord:number,taper:number,sweep:number)=>{
    body.loft((u,v)=>{
      const a=u*Math.PI*2, f=1-v*taper
      body.color=v>.92?orange:v<.06?dark:white
      return [v*l,f*chord*.073*Math.sin(a)*(1+.42*Math.cos(a)),chord*f*.5*Math.cos(a)-sweep*v]
    },12,20,([x,y,z])=>[0,y,z+sweep*x/l],undefined,0,(u,v)=>[u*2,v*4])
  }
  body.at([0,2,-10],[0,0,90],()=>foil(6.6,5,.59,3))
  for(const s of [-1,1]){
    body.at([0,1.4,1],[0,0,s*3],()=>foil(19.5*s,5.6,.6,2.4))
    body.at([0,2.4,-12],null,()=>foil(7.8*s,3.5,.58,1.6))
    for(let i=0;i<8;i++)body.col(...dark).at([s*2.01,.42,8-i*1.46],null,q=>q.sphere(.08,.23,.23,8))
    for(const x of [5.3,11.4]){
      const y=1+x*.045,z=1-x*.09
      body.col(...dark).at([x*s,y,z],null,q=>q.sphere(.82,.86,3.6,12))
      body.col(...orange).at([x*s,y,z+2.4],[90,0,0],q=>q.cyl(.66,.54,.64,12))
      const blade=new Geo()
      for(let i=0;i<5;i++)blade.at([0,0,0],[0,0,i*72],q=>{
        q.col(...dark).at([0,1.17,0],[0,23,0],b=>b.sphere(.17,1.19,.052,8))
        q.col(...orange).at([0,2.24,0],null,b=>b.sphere(.13,.16,.055,6))
      })
      const prop=blade.build('prop',g.scene,skin,root)
      prop.position.set(x*s,y,z+3.08)
      props.push(prop)
    }
    body.col(...orange).at([s*8,1,-1],null,q=>q.sphere(.52,.55,2.8,12))
  }
  body.build('tanker',g.scene,skin,root).receiveShadows=true
  return props
}

export class EyeView {
  private root:TransformNode
  private plane:TransformNode
  private props
  private cloud
  private hose
  private cone
  private probe
  private lamp
  private socket=V()
  private delta=V()
  constructor(private g:Game,storm:boolean){
    const s=g.scene
    this.root=new TransformNode('eye',s)
    this.plane=new TransformNode('refuel',s);this.plane.parent=this.root
    this.props=tanker(g,this.plane)
    this.cloud=storm?clouds(g,this.root):null
    const skin=mats.surf('hull',{bump:.55})
    const boom=new Geo().col(.22,.26,.26).tube([[.95,-.65,2.3],[1.24,-.28,4],[1.24,-.28,8.3]],.099)
    boom.col(.9,.53,.09).tube([[1.24,-.28,7.6],[1.24,-.28,8.1]],.114)
    this.probe=boom.build('probe',s,skin,g.heli.root)
    const path:Point[]=Array.from({length:17},(_,i)=>[0,-1.53*Math.sin(i*Math.PI/16),i*2])
    this.hose=new Geo().col(.065,.07,.074).tube(path,.115).build('hose',s,skin,this.root)
    const b=new Geo()
    for(let i=0;i<22;i++){
      const a=i*Math.PI/11,x=Math.cos(a),y=Math.sin(a)
      b.col(.59,.56,.46).tube([[x*1.24,y*1.24,0],[x*.83,y*.83,.68],[x*.18,y*.18,1.2]],.033,5)
    }
    b.col(1,.39,.036).at([0,0,0],[90,0,0],q=>q.torus(1.24,.09,36,7))
    b.col(.26,.29,.25).at([0,0,1.1],[90,0,0],q=>q.cyl(.25,.19,.8))
    b.col(.93,.84,.55).at([0,0,.35],[90,0,0],q=>q.cyl(1.23,1.04,.54,32,false))
    this.cone=b.build('drogue',s,skin,this.root)
    this.lamp=g.fx.addHalo([1,.44,.04],2,1.3,.006)
  }
  draw(e:Eye,u:number,strain:number){
    const t=this.g.time,f=e.finale
    if(this.cloud){
      this.cloud.mat.setFloat('time',t).setFloat('rain',this.g.env.w.rain).setFloat('wallOpacity',e.wallOpacity)
      for(const bank of this.cloud.banks)bank.setEnabled(e.wallOpacity>0)
    }
    this.plane.setEnabled(u<7 || !!f)
    if(f){
      const p=this.g.fl.pos
      this.plane.position.set(p.x+165-21*f,p.y+34+f,p.z+104-4*f)
      this.plane.rotation.y=-1.8
    }else this.plane.position.copyFrom(e.lead)
    this.plane.rotation.z=.035*Math.sin(t*.83)+smooth(0,6,u)*.36
    for(const prop of this.props)prop.rotation.z=t*33
    // 直接進結尾時，加油機已飛回基地，不可把油管一路拉到海上。
    const hose=!f && u<5
    this.hose.setEnabled(hose);this.cone.setEnabled(hose)
    this.probe.setEnabled(!e.full)
    this.lamp.on=!e.full
    if(!hose)return
    this.lamp.p.copyFrom(e.basket)
    this.lamp.c[0]=e.linked && !strain?.08:1;this.lamp.c[1]=e.linked && !strain?1:.38
    this.lamp.i=1.6+.6*Math.sin(t*6)
    this.cone.position.copyFrom(e.basket)
    Vector3.TransformCoordinatesFromFloatsToRef(8,1,-3.6,this.plane.computeWorldMatrix(true),this.socket)
    const d=this.socket.subtractToRef(e.basket,this.delta)
    this.hose.position.copyFrom(e.basket)
    this.hose.scaling.z=d.length()/32
    this.hose.rotation.set(-Math.atan2(d.y,Math.hypot(d.x,d.z)),Math.atan2(d.x,d.z),0)
    this.cone.rotation.copyFrom(this.hose.rotation)
  }
  dispose(){
    this.g.fx.removeHalo(this.lamp)
    this.probe.dispose();this.root.dispose();this.cloud?.mat.dispose()
  }
}
