import * as T from 'three'
import { V } from '../core/math'
import { M, pano, SKY_GLSL } from '../world/materials'
import { waterReflection } from '../world/roommats'
import { SKIES } from '../world/skies'
import { W,H,cell,type Flood } from './flood'

const waves=`
  uniform float clock, surge, tide;
  float crest(float x) {
    return sin(x*.52-clock*4.)*(.15+.32*surge)+.115*sin(x*1.71-clock*7.)+.06*cos(x*3.3+clock*8.);
  }`
const vertex=`
  varying vec3 P;
  void main(){ P=position; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`
const surface=SKY_GLSL+waves+`
  varying vec3 P;
  uniform sampler2D stream;
  void main(){
    vec2 q=vec2(P.x,-P.y);
    #ifdef FLOOD
      float d=P.z;
      float rim=1.-smoothstep(.02,.72,d);
      vec2 p=vec2(q.x*.29+d*1.13,d*1.67-q.x*.16);
      float flow=q.x*.18-clock*2.8+d*.74;
    #else
      vec2 w=texture2D(stream,(q+.5)/vec2(${W}.,${H}.)).rg;
      float d=w.r-.22;
      if(d<=0.) discard;
      float rim=1.-smoothstep(.0,.48,d);
      float flow=w.g*255.*.96-clock*10.;
      float fall=sin(q.y*4.8-clock*9.+1.7*sin(q.x*4.));
      flow+=fall*.58;
      float alpha=smoothstep(0.,.18,d)*.91;
      vec2 p=q*vec2(1.4,3.);
    #endif
    float h=sin(flow+sin(p.x+p.y*.4))*.5+.5;
    float glint=sin(p.x+sin(p.y*1.3-clock*3.)+clock*2.)*.5+.5;
    vec3 V=vec3(0.,0.,-1.);
    vec3 N=normalize(vec3(.18*cos(p.x-clock*4.)+.32*(h-.5),.19+rim*.8+.35*glint,.88-.36*h));
    ${waterReflection}
    vec3 ink=mix(vec3(.014,.105,.16),vec3(.055,.34,.44),h*.58+glint*.28);
    vec3 light=c*(F*.7+.13+.17*rim)+uGlow*min(s,2.);
    float froth=pow(glint,4.)*(.18+rim*.8)+pow(h,8.)*.28+rim*.32;
    #ifndef FLOOD
      light+=vec3(.25,.49,.63)*pow(max(0.,glint*fall),5.)+.17*rim*vec3(.3,.65,.74);
    #endif
    #ifdef FLOOD
      float mud=smoothstep(0.,5.,d);
      ink=mix(ink,vec3(.047,.083,.077)+.022*h,.48+.44*mud);
      light*=1.-.92*mud;
      froth*=rim+.04;
      float alpha=.67+surge*.2+mud*.11;
    #endif
    gl_FragColor=vec4(ink+light+froth*vec3(.55,.88,1.),alpha);
  }`

export class BurrowWater {
  // R 為連通水域，G 為沿實際排水路徑的距離。只在水頭或濕格改變時上傳。
  readonly mask=new T.DataTexture(new Uint8Array(W*H*2),W,H,T.RGFormat)
  private fronts=[-1,-1,-1]
  private u={
    tP:pano, uRoom:{value:0},uSun:{value:V(-.42,.78,.46).normalize()},
    uSkyT:{value:new T.Color(...SKIES.rain.tint)},uGlow:{value:new T.Color(...SKIES.rain.glow)},
    uStorm:{value:.75},uLamp:{value:new T.Color(0)},clock:{value:0},surge:{value:0},tide:{value:36},stream:{value:this.mask}
  }
  readonly spray:T.InstancedMesh
  readonly front:T.Mesh
  constructor(group:T.Group) {
    const uniforms=this.u
    this.mask.minFilter=this.mask.magFilter=T.LinearFilter
    const sky=new T.Mesh(new T.PlaneGeometry(300,100).translate(40,48,-15),new T.ShaderMaterial({
      uniforms,vertexShader:vertex,fragmentShader:SKY_GLSL+`
        varying vec3 P;
        void main(){vec3 d=normalize(vec3((P.x-40.)*.018,.13+P.y*.056,-1.));
          gl_FragColor=vec4(skyCol(d)*.57+vec3(.024,.044,.06),1.);}`
    }))
    sky.renderOrder=3
    const channel=new T.Mesh(new T.PlaneGeometry(81,37).translate(40,-18,-3.19),new T.ShaderMaterial({
      uniforms,vertexShader:vertex,fragmentShader:surface,transparent:true,depthWrite:false
    }))
    channel.renderOrder=4
    // 近側水牆有隆起的波唇，與洞內水分開，水面以下仍看得到被淹沒的洞。
    const wave=new T.PlaneGeometry(112,1,256,3).translate(40,-.5,0)
    this.front=new T.Mesh(wave,new T.ShaderMaterial({uniforms,defines:{FLOOD:1},transparent:true,depthWrite:false,
      vertexShader:waves+`
        varying vec3 P;
        void main(){
          float top=crest(position.x)-tide;
          P=vec3(position.x,top+position.y*2.,4.+cos(position.y*3.));
          if(position.y<-.99) P.y=-120.;
          gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
          P.z=top-P.y;
        }`,fragmentShader:surface}))
    this.front.frustumCulled=false; this.front.renderOrder=5
    const dew=M.dewTint as T.ShaderMaterial
    this.spray=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.ShaderMaterial({
      uniforms:{...dew.uniforms,...uniforms},vertexShader:dew.vertexShader,fragmentShader:dew.fragmentShader
    }),128)
    this.spray.frustumCulled=false
    for(let i=0;i<128;i++) this.spray.setColorAt(i,new T.Color(.46,1.12,1.48))
    group.add(sky,channel,this.front,this.spray)
  }
  update(s:Flood,time:number,calm:number) {
    this.u.clock.value=time; this.u.tide.value=s.tide; this.u.surge.value=Math.min(1,s.flood*1.4)*(1-calm*.86)
    this.u.uStorm.value=.75*(1-calm)
    this.u.uGlow.value.setRGB(.22+calm*.84,.24+calm*.43,.29+calm*.12)
    this.front.visible=s.hard
    let changed=s.water()
    for(let i=0;i<s.springs.length;i++) {
      const a=s.springs[i], f=s.march<a.opens?-1:Math.ceil(a.front)
      if(this.fronts[i]!==f) {changed=true; this.fronts[i]=f}
    }
    if(!changed) return
    const data=this.mask.image.data as Uint8Array
    for(let k=0;k<s.wet.length;k++) {data[2*k]=s.wet[k]*255; data[2*k+1]=0}
    for(const a of s.springs) if(s.march>=a.opens) {
      const k=cell(...a.from)
      for(let j=-1;j<=1;j++) for(let i=-2;i<=2;i++) if(i*i+3*j*j<=4) data[(k+j*W+i)*2]=255
      for(let i=0;i<a.front;i++) {
        const p=a.path[i]*2
        for(const d of [0,2,-2,2*W,-2*W]) if(s.open[(p+d)/2]) {
          data[p+d]=Math.max(data[p+d],d?143:255); data[p+d+1]=i%256
        }
      }
    }
    this.mask.needsUpdate=true
  }
}
