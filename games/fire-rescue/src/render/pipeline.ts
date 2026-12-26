// 畫面管線：場景（HDR＋深度，alpha＝熱）→ 低解析煙火層（煙是體積步進、不疊片；火焰與粒子也畫在這層，填充率降到 1/4～1/9）→ 合成（面罩、熱像儀、色調映射）
import * as THREE from 'three'
import { W, tex } from './mats.ts'
import type { Tier } from '../quality.ts'
const FS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`
export const SMOKE_FN = `
uniform sampler2D uState,uStat,uSmoke,uNoise; uniform vec4 uInv; uniform float uTime,uIn;
float hash12(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec4 smokeAt(vec3 p,out vec4 sk,out float H){ vec2 uv=p.xz*uInv.xy; sk=texture2D(uSmoke,uv); H=texture2D(uStat,uv).g*10.; return texture2D(uState,uv); }
float smokeDens(vec3 p,vec4 sk,float H,vec4 n){ float L=H-sk.r*10.; float b=L+(n.r-.5)*.75*min(1.,sk.r*8.); float d=smoothstep(-.22,.42,p.y-b)*step(p.y,H+.02);
  return sk.g*1.4*(d*(.55+n.g*.9)+.035*min(1.,sk.r*10.)); }
`
const SMOKE_F = `precision highp float; varying vec2 vUv; uniform sampler2D uDepth; uniform mat4 uIP,uIV; uniform vec3 uCam; uniform vec3 uBox; uniform vec3 uLampP,uLampD; uniform float uLamp,uFrame; uniform int uN; uniform vec3 uFireCol; uniform vec3 uStrobe; uniform float uFog;
${SMOKE_FN}
vec3 fireRamp(float t){ return vec3(1.,.36,.06)*smoothstep(0.,.45,t)*1.6+vec3(1.,.62,.18)*smoothstep(.35,.9,t)*2.4+vec3(.7,.6,.35)*smoothstep(.75,1.2,t)*2.; }
void main(){
  float d=texture2D(uDepth,vUv).r; vec4 v=uIP*vec4(vUv*2.-1.,d*2.-1.,1.); v.xyz/=v.w; vec3 wp=(uIV*vec4(v.xyz,1.)).xyz; vec3 rd=wp-uCam; float tm=length(rd); rd/=tm; tm=min(tm,60.);
  vec3 col=vec3(0.); float T=1.;
  if(uIn>.5){
    vec3 inv=1./(rd+vec3(1e-5)); vec3 a=(vec3(0.,0.,0.)-uCam)*inv,b=(uBox-uCam)*inv; vec3 mn=min(a,b),mx=max(a,b); float t0=max(0.,max(mn.x,max(mn.y,mn.z))),t1=min(tm,min(mx.x,min(mx.y,mx.z)));
    if(t1>t0){
      float L=t1-t0, j=hash12(gl_FragCoord.xy+uFrame*5.588238), pt=0.;
      for(int i=0;i<STEPS;i++){ if(i>=uN) break;
        float u=(float(i)+j)/float(uN); float tt=u*u*.55+u*.45; float s=t0+L*tt; float ds=max((tt-pt)*L,.0); pt=tt;
        vec3 p=uCam+rd*s; vec4 sk; float H; vec4 st=smokeAt(p,sk,H);
        vec2 w=vec2(uTime*.045,uTime*.03); vec4 n=texture2D(uNoise,p.xz*.21+w+p.y*.13); n=mix(n,texture2D(uNoise,p.xz*.63-w*2.3+p.y*.35),.4);
        float de=smokeDens(p,sk,H,n); float sig=de*uFog;
        float fl=st.b*st.b*st.b*5.; vec3 li=vec3(.008,.008,.009)*(1.+sk.r*2.)+uFireCol*(fl/(1.+fl*1.6))*(.05+.07*n.g*n.g)+uStrobe*.012;
        vec3 q=p-uLampP; float ql=length(q); float c=dot(q/ql,uLampD); li+=vec3(1.,.93,.82)*uLamp*smoothstep(.86,.985,c)/(1.+ql*ql*.5)*(.1+.1*n.b);
        // 天花板翻滾火舌
        float cf=sk.a; vec3 em=vec3(0.);
        if(cf>.03){ float th=.12+cf*.95; float y=smoothstep(H-th,H-.02,p.y)*step(p.y,H); vec2 q2=p.xz*.42+(n.rg-.5)*.5; float r=texture2D(uNoise,q2+vec2(uTime*.10,-uTime*.22)).a*.55+texture2D(uNoise,q2*2.7-vec2(uTime*.33,uTime*.2)).g*.6;
          float f=smoothstep(1.02-cf*.62,1.28-cf*.42,r+y*.28*cf)*y; em=fireRamp(f*(.55+cf*.6))*f*5.; sig=max(sig*(1.-f*.75),f*2.2); }
        float a2=exp(-sig*ds); vec3 S=li*sig+em; col+=T*S*(sig>1e-3?(1.-a2)/sig:ds); T*=a2;
        if(T<.012) break;
      }
    }
  }
  gl_FragColor=vec4(col,T);
}`
const COMP_F = `precision highp float; varying vec2 vUv; uniform sampler2D uScene,uFx,uDepth,uNoise; uniform vec2 uRes,uFxRes; uniform float uTime,uExp,uMask,uBreath,uWetV,uHeatV,uTic,uFlash,uDark,uHaze,uHQ,uAir,uSat; uniform vec4 uTicR; uniform vec2 uNF; uniform float uFade;
float lin(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec4 fxAt(vec2 uv){
  vec4 s=texture2D(uFx,uv); if(uHQ>=.5){ vec4 a=vec4(0.);
  float d=lin(texture2D(uDepth,uv).r); vec2 p=uv*uFxRes-.5, f=fract(p), b=(floor(p)+.5)/uFxRes, o=1./uFxRes; float ws=0.;
  for(int i=0;i<4;i++){ vec2 k=vec2(float(i&1),float(i>>1)); vec2 q=b+k*o; float w=mix(1.-f.x,f.x,k.x)*mix(1.-f.y,f.y,k.y); float dd=lin(texture2D(uDepth,q).r); w*=1./(.02+abs(dd-d)/max(d,.1)); a+=texture2D(uFx,q)*w; ws+=w; }
  s=a/max(ws,1e-4); } return s; }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
float rbox(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
void main(){
  vec2 uv=vUv; float asp=uRes.x/uRes.y; vec4 nz=texture2D(uNoise,uv*vec2(asp,1.)*.5+vec2(uTime*.03,-uTime*.32));
  uv+=(nz.rg-.5)*.010*uHaze*(1.-uv.y*.3);
  // 面罩上的水珠折射
  float drop=0.; vec2 dref=vec2(0.); if(uWetV>.02&&uMask>.5){ for(int l=0;l<2;l++){ float n=l==0?7.:13.; vec2 g=vUv*vec2(asp,1.)*n; float col=floor(g.x); float sp=.02+.05*hash12b(vec2(col,3.+float(l))); g.y+=uTime*sp*n*.35+hash12b(vec2(col,9.))*7.; vec2 id=floor(g), f=fract(g)-.5; float h=hash12b(id+float(l)*17.), h2=hash12b(id+41.); if(h<uWetV*.55){ vec2 o=(vec2(h2,fract(h2*7.3))-.5)*.5; vec2 q=(f-o)*vec2(1.,.82-.2*h2); float r=(.10+.17*fract(h2*13.7)); float d2=length(q)/r; if(d2<1.){ float k=1.-d2*d2; dref+=q/r*k*.055; drop=max(drop,smoothstep(1.,.72,d2)*(.35+.65*k)); dref.y+=.01*k; } } } uv-=dref; }
  bool tic=false; vec2 tp=(vUv-uTicR.xy)*vec2(asp,1.); float tb=rbox(tp,uTicR.zw,.012);
  if(uTic>.01&&tb<0.) tic=true;
  vec3 c;
  if(tic){
    vec2 px=vec2(200.*asp,200.); vec2 q=(floor(vUv*px)+.5)/px; float h=texture2D(uScene,q).a; vec4 fx=texture2D(uFx,q); h=max(h*mix(.72,1.,fx.a),clamp(dot(fx.rgb,vec3(.2,.1,0.))*1.6,0.,1.)); h+=(texture2D(uNoise,q*7.+uTime*3.).g-.5)*.05; h=clamp(h,0.,1.);
    float g=smoothstep(.02,.62,h); c=vec3(g*.92,g*.95,g); vec3 hot=mix(vec3(1.,.86,.18),vec3(1.,.12,.02),smoothstep(.72,.95,h)); c=mix(c,hot,smoothstep(.6,.7,h)); c*=.92+.08*sin(vUv.y*px.y*6.283); c=pow(c,vec3(1.35))*uTic;
    vec2 cr=abs(tp); c=mix(c,vec3(.2,1.,.35),step(min(cr.x,cr.y),.0012)*step(max(cr.x,cr.y),.02)*step(.006,max(cr.x,cr.y)));
  } else {
    vec4 fx=fxAt(uv); c=texture2D(uScene,uv).rgb*fx.a+fx.rgb;
    if(uHQ>.5){ vec3 bl=vec3(0.); for(int i=0;i<6;i++){ float a=float(i)*1.047+.3; bl+=max(texture2D(uFx,uv+vec2(cos(a),sin(a)*asp)*.016*(1.+float(i&1))).rgb-.5,0.); } c+=bl*.045; }
    c*=uExp; c+=uFlash*vec3(1.,.55,.2);
    float lum=dot(c,vec3(.3,.6,.1)); c=mix(vec3(lum),c,uSat); c=aces(c);
    vec2 m=(vUv-.5)*vec2(asp,1.); 
    if(uMask>.01){ // 面罩：深色橡膠邊、呼吸霧氣、熱時邊緣發紅
      float e=rbox(m-vec2(0.,.045),vec2(asp*.5+.035,.60),.36); float nose=length((m-vec2(0.,-.70))*vec2(.72,1.)); e=max(e,.29-nose);
      float fog=smoothstep(-.34,.02,e)*(.12+.88*texture2D(uNoise,m*1.3).r)*uBreath; c=mix(c,vec3(.32,.35,.38)*(.25+lum*.6),fog*.55*uMask);
      c*=mix(1.,smoothstep(.12,-.30,e),.62*uMask); float rim=smoothstep(.0,.012,e); vec3 rub=vec3(.012,.013,.015)+vec3(.05,.055,.06)*smoothstep(.028,.012,abs(e-.018))*(.5+.5*m.y)+lum*.02; c=mix(c,rub,rim*uMask);
      c+=vec3(.9,.16,.02)*uHeatV*smoothstep(-.26,.02,e)*(1.-rim)*(.55+.2*sin(uTime*7.))*.7; c=c*(1.+drop*.18)+drop*.006;
    } else c*=1.-.35*dot(m,m);
    c*=1.-uDark*smoothstep(.0,.5,length(m)+uDark*.4);
  }
  if(uTic>.01&&tb>=0.&&tb<.022){ float k=smoothstep(.022,.0,tb); c=mix(c,vec3(.05,.055,.05)+.12*smoothstep(.012,.016,tb)*smoothstep(.022,.016,tb),step(tb,.021)*uTic); }
  c*=1.-uFade; c=pow(clamp(c,0.,1.),vec3(1./2.2)); c+=hash(vUv*uRes+fract(uTime)*61.)*.016; gl_FragColor=vec4(c,1.);
}`.replace('void main(){', 'float hash12b(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }\nfloat hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z)-.5; }\nvoid main(){')
export class Pipeline {
  r: THREE.WebGLRenderer; rt!: THREE.WebGLRenderTarget; fx!: THREE.WebGLRenderTarget; tier: Tier; fxScene = new THREE.Scene()
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); private qs = new THREE.Scene(); private qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  smoke: THREE.ShaderMaterial; comp: THREE.ShaderMaterial; stats = { calls: 0, tris: 0, fxCalls: 0 }; scale = 1; frame = 0
  constructor(r: THREE.WebGLRenderer, tier: Tier) {
    this.r = r; this.tier = tier; this.quad.frustumCulled = false; this.qs.add(this.quad); r.autoClear = false; r.info.autoReset = false
    this.smoke = new THREE.ShaderMaterial({ vertexShader: FS, fragmentShader: SMOKE_F, depthTest: false, depthWrite: false, defines: { STEPS: tier.steps }, uniforms: { ...W, uDepth: { value: null }, uIP: { value: new THREE.Matrix4() }, uIV: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector3(1, 1, 1) }, uLampP: { value: new THREE.Vector3() }, uLampD: { value: new THREE.Vector3(0, 0, -1) }, uLamp: { value: 1 }, uFrame: { value: 0 }, uN: { value: tier.steps }, uStrobe: { value: new THREE.Color(0, 0, 0) }, uFog: { value: 2.1 } } })
    this.comp = new THREE.ShaderMaterial({ vertexShader: FS, fragmentShader: COMP_F, depthTest: false, depthWrite: false, uniforms: { uScene: { value: null }, uFx: { value: null }, uDepth: { value: null }, uNoise: W.uNoise, uRes: { value: new THREE.Vector2() }, uFxRes: { value: new THREE.Vector2() }, uTime: W.uTime, uExp: { value: 1 }, uMask: { value: 0 }, uBreath: { value: 0 }, uWetV: { value: 0 }, uHeatV: { value: 0 }, uTic: { value: 0 }, uTicR: { value: new THREE.Vector4(0.5, 0.4, 0.42, 0.27) }, uFlash: { value: 0 }, uDark: { value: 0 }, uHaze: { value: 0 }, uHQ: { value: 1 }, uAir: { value: 1 }, uSat: { value: 1 }, uFade: { value: 0 }, uNF: { value: new THREE.Vector2(0.05, 150) } } })
    W.uNoise.value = tex('noise.png', false); W.uChar.value = tex('char.webp'); this.setTier(tier)
  }
  /** 掉格時先省煙：取樣約少一半、煙霧層再縮小，不必重編著色器 */
  lite = false; setLite(v: boolean) { if (v === this.lite) return; this.lite = v; this.fxSize() }
  setTier(t: Tier, scale = 1) { this.tier = t; this.scale = scale; if (this.smoke.defines.STEPS !== t.steps) { this.smoke.defines.STEPS = t.steps; this.smoke.needsUpdate = true } this.comp.uniforms.uHQ.value = t.samples ? 1 : 0; this.resize() }
  resize() {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, this.tier.dpr) * this.scale; this.r.setPixelRatio(dpr); this.r.setSize(w, h)
    const W2 = Math.max(2, Math.round(w * dpr)), H2 = Math.max(2, Math.round(h * dpr))
    this.rt?.depthTexture?.dispose(); this.rt?.dispose()
    this.rt = new THREE.WebGLRenderTarget(W2, H2, { type: THREE.HalfFloatType, samples: this.tier.samples, depthTexture: new THREE.DepthTexture(W2, H2, THREE.UnsignedIntType) })
    const c = this.comp.uniforms; c.uScene.value = this.rt.texture; c.uDepth.value = this.rt.depthTexture; c.uRes.value.set(W2, H2); this.smoke.uniforms.uDepth.value = this.rt.depthTexture; this.fxSize()
  }
  private fxSize() {
    const k = this.tier.fx * (this.lite ? 0.75 : 1), fw = Math.max(2, Math.round(this.rt.width * k)), fh = Math.max(2, Math.round(this.rt.height * k)); this.fx?.dispose(); this.fx = new THREE.WebGLRenderTarget(fw, fh, { type: THREE.HalfFloatType, depthBuffer: false })
    const c = this.comp.uniforms; c.uFx.value = this.fx.texture; c.uFxRes.value.set(fw, fh); this.smoke.uniforms.uN.value = this.lite ? Math.max(5, Math.round(this.tier.steps * 0.55)) : this.tier.steps
  }
  /** 煙、火焰水花、合成：這幾個大的先送去編，第一次畫才不用等 */
  compile(cam: THREE.Camera) { const { r } = this, old = r.getRenderTarget(); r.setRenderTarget(this.fx); this.quad.material = this.smoke; r.compile(this.qs, this.qc); r.compile(this.fxScene, cam); r.setRenderTarget(null); this.quad.material = this.comp; r.compile(this.qs, this.qc); r.setRenderTarget(old) }
  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera) {
    const { r } = this; this.frame++; r.info.reset(); r.setRenderTarget(this.rt); r.setClearColor(0x04060a, 0.03); r.clear(); r.render(scene, cam); const sc = r.info.render.calls, st = r.info.render.triangles
    const u = this.smoke.uniforms; u.uIP.value.copy(cam.projectionMatrixInverse); u.uIV.value.copy(cam.matrixWorld); u.uCam.value.setFromMatrixPosition(cam.matrixWorld); this.comp.uniforms.uNF.value.set(cam.near, cam.far); u.uFrame.value = this.frame % 8
    r.setRenderTarget(this.fx); this.quad.material = this.smoke; r.render(this.qs, this.qc); r.render(this.fxScene, cam)
    r.setRenderTarget(null); this.quad.material = this.comp; r.render(this.qs, this.qc)
    this.stats.calls = r.info.render.calls; this.stats.fxCalls = this.stats.calls - sc; this.stats.tris = st
  }
}
