// 畫面管線：場景（HDR＋深度，alpha＝熱）→ 低解析煙火層（煙是體積步進、不疊片；火焰與粒子也畫在這層，填充率降到 1/4～1/9）→ 合成（面罩、熱像儀、色調映射）
import * as THREE from 'three'
import { W, tex } from './mats.ts'
import { TIERS, type Tier } from '../quality.ts'
const FS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`
export const SMOKE_FN = `
uniform sampler2D uState,uStat,uSmoke,uNoise; uniform vec4 uInv; uniform float uTime,uIn;
float hash12(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec4 smokeAt(vec3 p,out vec4 sk,out float H){ vec2 uv=p.xz*uInv.xy; sk=textureLod(uSmoke,uv,0.); H=textureLod(uStat,uv,0.).g*10.; return textureLod(uState,uv,0.); }
float smokeDens(vec3 p,vec4 sk,float H,vec4 n){ float L=H-sk.r*10.; float b=L+(n.r-.5)*.75*min(1.,sk.r*8.); float d=smoothstep(-.22,.42,p.y-b)*step(p.y,H+.02);
  return sk.g*1.4*(d*(.55+n.g*.9)+.035*min(1.,sk.r*10.)); }
`
// 煙密度與天花板滾火都低的區段，跳過後面的雜訊取樣。
const SMOKE_F = `precision highp float; varying vec2 vUv; uniform sampler2D uDepth; uniform mat4 uIP,uIV; uniform vec3 uCam; uniform vec3 uBox; uniform vec3 uLampP,uLampD; uniform float uLamp,uFrame; uniform int uN; uniform vec3 uFireCol; uniform vec3 uStrobe; uniform float uFog; uniform vec2 uS;
${SMOKE_FN}
vec3 fireRamp(float t){ return vec3(1.,.36,.06)*smoothstep(0.,.45,t)*1.6+vec3(1.,.62,.18)*smoothstep(.35,.9,t)*2.4+vec3(.7,.6,.35)*smoothstep(.75,1.2,t)*2.; }
void main(){
  float d=texture2D(uDepth,vUv*uS).r; vec4 v=uIP*vec4(vUv*2.-1.,d*2.-1.,1.); v.xyz/=v.w; vec3 wp=(uIV*vec4(v.xyz,1.)).xyz; vec3 rd=wp-uCam; float tm=length(rd); rd/=tm; tm=min(tm,60.);
  vec3 col=vec3(0.); float T=1.;
  if(uIn>.5){
    vec3 inv=1./(rd+vec3(1e-5)); vec3 a=(vec3(0.,0.,0.)-uCam)*inv,b=(uBox-uCam)*inv; vec3 mn=min(a,b),mx=max(a,b); float t0=max(0.,max(mn.x,max(mn.y,mn.z))),t1=min(tm,min(mx.x,min(mx.y,mx.z)));
    if(t1>t0){
      float L=t1-t0, j=hash12(gl_FragCoord.xy+uFrame*5.588238), pt=0.;
      for(int i=0;i<STEPS;i++){ if(i>=uN) break;
        float u=(float(i)+j)/float(uN); float tt=u*u*.55+u*.45; float s=t0+L*tt; float ds=max((tt-pt)*L,.0); pt=tt;
        vec3 p=uCam+rd*s; vec4 sk; float H; vec4 st=smokeAt(p,sk,H);
        if(sk.g<.006&&sk.a<.03) continue;
        vec2 w=vec2(uTime*.045,uTime*.03); vec4 n=textureLod(uNoise,p.xz*.21+w+p.y*.13,0.); n=mix(n,textureLod(uNoise,p.xz*.63-w*2.3+p.y*.35,1.),.4);
        float de=smokeDens(p,sk,H,n); float sig=de*uFog;
        float fl=st.b*st.b*st.b*5.; vec3 li=vec3(.008,.008,.009)*(1.+sk.r*2.)+uFireCol*(fl/(1.+fl*1.6))*(.05+.07*n.g*n.g)+uStrobe*.012;
        vec3 q=p-uLampP; float ql=length(q); float c=dot(q/ql,uLampD); li+=vec3(1.,.93,.82)*uLamp*smoothstep(.86,.985,c)/(1.+ql*ql*.5)*(.1+.1*n.b);
        float cf=sk.a; vec3 em=vec3(0.);
        if(cf>.03){ float th=.12+cf*.95; float y=smoothstep(H-th,H-.02,p.y)*step(p.y,H); vec2 q2=p.xz*.42+(n.rg-.5)*.5; float r=textureLod(uNoise,q2+vec2(uTime*.10,-uTime*.22),0.).a*.55+textureLod(uNoise,q2*2.7-vec2(uTime*.33,uTime*.2),1.).g*.6;
          float f=smoothstep(1.02-cf*.62,1.28-cf*.42,r+y*.28*cf)*y; em=fireRamp(f*(.55+cf*.6))*f*5.; sig=max(sig*(1.-f*.75),f*2.2); }
        float a2=exp(-sig*ds); vec3 S=li*sig+em; col+=T*S*(sig>1e-3?(1.-a2)/sig:ds); T*=a2;
        if(T<.012) break;
      }
    }
  }
  gl_FragColor=vec4(col,T);
}`
// 煙火層放大：遠近差不多的地方直接內插；只有物件邊緣才四點依深度挑，邊不會糊也不會冒白邊
// 面罩另外合成水珠折射、深色橡膠邊、呼吸霧氣與高溫紅光。
const COMP_F = `precision highp float; varying vec2 vUv; uniform sampler2D uScene,uFx,uBl,uDepth,uNoise; uniform vec2 uRes,uFxRes; uniform float uTime,uExp,uMask,uBreath,uWetV,uHeatV,uTic,uFlash,uDark,uHaze,uHQ,uAir,uSat; uniform vec4 uTicR; uniform vec2 uNF,uS,uSE; uniform float uFade;
float lin(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec4 fxAt(vec2 uv){
  vec4 s=texture2D(uFx,uv); if(uHQ<.5) return s; vec2 o=1./uFxRes; float d=lin(texture2D(uDepth,uv).r), d1=lin(texture2D(uDepth,uv+o*vec2(.5,.5)).r), d2=lin(texture2D(uDepth,uv-o*vec2(.5,.5)).r);
  if(abs(d1-d)+abs(d2-d)<d*.05+.02) return s;
  vec4 a=vec4(0.); vec2 p=uv*uFxRes-.5, f=fract(p), b=(floor(p)+.5)*o; float ws=0.;
  for(int i=0;i<4;i++){ vec2 k=vec2(float(i&1),float(i>>1)); vec2 q=b+k*o; float w=mix(1.-f.x,f.x,k.x)*mix(1.-f.y,f.y,k.y); float dd=lin(textureLod(uDepth,q,0.).r); w*=1./(.02+abs(dd-d)/max(d,.1)); a+=textureLod(uFx,q,0.)*w; ws+=w; }
  return a/max(ws,1e-4); }
vec2 S(vec2 q){ return min(clamp(q,0.,1.)*uS,uSE); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
float rbox(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
void main(){
  vec2 uv=vUv; float asp=uRes.x/uRes.y; vec4 nz=texture2D(uNoise,uv*vec2(asp,1.)*.5+vec2(uTime*.03,-uTime*.32));
  float haze=uHaze<0.?-uHaze*smoothstep(.38,.61,uv.y)*(1.-smoothstep(.73,.95,uv.y)):uHaze;
  uv+=(nz.rg-.5)*.010*haze*(1.-uv.y*.3);
  float drop=0.; vec2 dref=vec2(0.); if(uWetV>.02&&uMask>.5){ for(int l=0;l<2;l++){ float n=l==0?7.:13.; vec2 g=vUv*vec2(asp,1.)*n; float col=floor(g.x); float sp=.02+.05*hash12b(vec2(col,3.+float(l))); g.y+=uTime*sp*n*.35+hash12b(vec2(col,9.))*7.; vec2 id=floor(g), f=fract(g)-.5; float h=hash12b(id+float(l)*17.), h2=hash12b(id+41.); if(h<uWetV*.55){ vec2 o=(vec2(h2,fract(h2*7.3))-.5)*.5; vec2 q=(f-o)*vec2(1.,.82-.2*h2); float r=(.10+.17*fract(h2*13.7)); float d2=length(q)/r; if(d2<1.){ float k=1.-d2*d2; dref+=q/r*k*.055; drop=max(drop,smoothstep(1.,.72,d2)*(.35+.65*k)); dref.y+=.01*k; } } } uv-=dref; }
  bool tic=false; vec2 tp=(vUv-uTicR.xy)*vec2(asp,1.); float tb=rbox(tp,uTicR.zw,.012);
  if(uTic>.01&&tb<0.) tic=true;
  vec3 c;
  if(tic){
    vec2 px=vec2(200.*asp,200.); vec2 q=(floor(vUv*px)+.5)/px; float h=texture2D(uScene,S(q)).a; vec4 fx=texture2D(uFx,S(q)); h=max(h*mix(.72,1.,fx.a),clamp(dot(fx.rgb,vec3(.2,.1,0.))*1.6,0.,1.)); h+=(texture2D(uNoise,q*7.+uTime*3.).g-.5)*.05; h=clamp(h,0.,1.);
    float g=smoothstep(.02,.62,h); c=vec3(g*.92,g*.95,g); vec3 hot=mix(vec3(1.,.86,.18),vec3(1.,.12,.02),smoothstep(.72,.95,h)); c=mix(c,hot,smoothstep(.6,.7,h)); c*=.92+.08*sin(vUv.y*px.y*6.283); c=pow(c,vec3(1.35))*uTic;
    vec2 cr=abs(tp); c=mix(c,vec3(.2,1.,.35),step(min(cr.x,cr.y),.0012)*step(max(cr.x,cr.y),.02)*step(.006,max(cr.x,cr.y)));
  } else {
    vec2 su=S(uv); vec4 fx=fxAt(su); c=texture2D(uScene,su).rgb*fx.a+fx.rgb;
    if(uHQ>.5) c+=texture2D(uBl,su).rgb;
    c*=uExp; c+=uFlash*vec3(1.,.55,.2);
    float lum=dot(c,vec3(.3,.6,.1)); c=mix(vec3(lum),c,uSat); c=aces(c);
    vec2 m=(vUv-.5)*vec2(asp,1.); 
    if(uMask>.01){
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
/** 火光暈開：先縮成很小一張，合成時只要取一次 */
const BLOOM_F = `precision highp float; varying vec2 vUv; uniform sampler2D uFx; uniform vec2 uS,uSE; uniform float uAsp; void main(){ vec3 b=vec3(0.); for(int i=0;i<6;i++){ float a=float(i)*1.047+.3; b+=max(textureLod(uFx,min(clamp(vUv+vec2(cos(a),sin(a)*uAsp)*.016*(1.+float(i&1)),0.,1.)*uS,uSE),0.).rgb-.5,0.); } gl_FragColor=vec4(b*.045,1.); }`
export class Pipeline {
  r: THREE.WebGLRenderer; rt!: THREE.WebGLRenderTarget; fx!: THREE.WebGLRenderTarget; private bl!: THREE.WebGLRenderTarget; tier: Tier; fxScene = new THREE.Scene()
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); private qs = new THREE.Scene(); private qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  smoke: THREE.ShaderMaterial; comp: THREE.ShaderMaterial; private bloom: THREE.ShaderMaterial; stats = { calls: 0, tris: 0, fxCalls: 0 }; frame = 0; /** 3D 解析度倍率：畫布與介面不變，只畫緩衝區左下的一塊，切換不用重新配置 */ res = 1
  private hdr:boolean
  constructor(r: THREE.WebGLRenderer, tier: Tier) {
    // 沒有可繪製的半浮點格式時，三個畫面緩衝一起退到 RGBA8。
    this.hdr=r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float')
    this.r = r; this.tier = tier; this.quad.frustumCulled = false; this.qs.add(this.quad); r.autoClear = false; r.info.autoReset = false; const uS = { value: new THREE.Vector2(1, 1) }, uSE = { value: new THREE.Vector2(1, 1) }
    this.smoke = new THREE.ShaderMaterial({ vertexShader: FS, fragmentShader: SMOKE_F, depthTest: false, depthWrite: false, defines: { STEPS: tier.steps }, uniforms: { ...W, uS, uDepth: { value: null }, uIP: { value: new THREE.Matrix4() }, uIV: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector3(1, 1, 1) }, uLampP: { value: new THREE.Vector3() }, uLampD: { value: new THREE.Vector3(0, 0, -1) }, uLamp: { value: 1 }, uFrame: { value: 0 }, uN: { value: tier.steps }, uStrobe: { value: new THREE.Color(0, 0, 0) }, uFog: { value: 2.1 } } })
    this.comp = new THREE.ShaderMaterial({ vertexShader: FS, fragmentShader: COMP_F, depthTest: false, depthWrite: false, uniforms: { uS, uSE, uScene: { value: null }, uFx: { value: null }, uBl: { value: null }, uDepth: { value: null }, uNoise: W.uNoise, uRes: { value: new THREE.Vector2() }, uFxRes: { value: new THREE.Vector2() }, uTime: W.uTime, uExp: { value: 1 }, uMask: { value: 0 }, uBreath: { value: 0 }, uWetV: { value: 0 }, uHeatV: { value: 0 }, uTic: { value: 0 }, uTicR: { value: new THREE.Vector4(0.5, 0.4, 0.42, 0.27) }, uFlash: { value: 0 }, uDark: { value: 0 }, uHaze: { value: 0 }, uHQ: { value: 1 }, uAir: { value: 1 }, uSat: { value: 1 }, uFade: { value: 0 }, uNF: { value: new THREE.Vector2(0.05, 150) } } })
    this.bloom = new THREE.ShaderMaterial({ vertexShader: FS, fragmentShader: BLOOM_F, depthTest: false, depthWrite: false, uniforms: { uS, uSE, uFx: this.comp.uniforms.uFx, uAsp: { value: 2 } } })
    W.uNoise.value = tex('noise.png', false); W.uChar.value = tex('char.webp'); this.setTier(tier)
  }
  /** 掉格時先省煙：取樣約少一半、煙霧層再縮小，不必重編著色器 */
  lite = false; setLite(v: boolean) { if (v === this.lite) return; this.lite = v; this.fxSize() }
  setTier(t: Tier) { this.tier = t; if (this.smoke.defines.STEPS !== t.steps) { this.smoke.defines.STEPS = t.steps; this.smoke.needsUpdate = true } this.comp.uniforms.uHQ.value = this.hdr && t.samples ? 1 : 0; this.resize() }
  setRes(k: number) { if (Math.abs(k - this.res) < 0.001) return; this.res = k; this.view() }
  resize() {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, this.tier.dpr); this.r.setPixelRatio(dpr); this.r.setSize(w, h)
    const W2 = Math.max(2, Math.round(w * dpr)), H2 = Math.max(2, Math.round(h * dpr))
    this.rt?.depthTexture?.dispose(); this.rt?.dispose()
    this.rt = new THREE.WebGLRenderTarget(W2, H2, { type: this.hdr ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: this.hdr ? this.tier.samples : 0, depthTexture: new THREE.DepthTexture(W2, H2, THREE.UnsignedIntType) }); this.rt.scissorTest = true
    const c = this.comp.uniforms; c.uScene.value = this.rt.texture; c.uDepth.value = this.rt.depthTexture; c.uRes.value.set(W2, H2); W.uPx.value = 430 / H2; this.bloom.uniforms.uAsp.value = W2 / H2; this.smoke.uniforms.uDepth.value = this.rt.depthTexture; this.fxSize()
  }
  private fxSize() {
    const k = this.tier.fx * (this.lite ? 0.75 : 1), fw = Math.max(2, Math.round(this.rt.width * k)), fh = Math.max(2, Math.round(this.rt.height * k)); this.fx?.dispose(); this.fx = new THREE.WebGLRenderTarget(fw, fh, { type: this.rt.texture.type, depthBuffer: false }); this.fx.scissorTest = true; this.bl?.dispose(); this.bl = new THREE.WebGLRenderTarget(Math.max(2, fw >> 2), Math.max(2, fh >> 2), { type: this.rt.texture.type, depthBuffer: false }); this.bl.scissorTest = true
    const c = this.comp.uniforms; c.uFx.value = this.fx.texture; c.uBl.value = this.bl.texture; c.uFxRes.value.set(fw, fh); this.smoke.uniforms.uN.value = this.lite ? Math.max(5, Math.round(this.tier.steps * 0.55)) : this.tier.steps; this.view()
  }
  /** 各層實際畫多大一塊；比例以煙火層的整數像素為準，三層才會對齊 */
  private view() { const f = this.fx, w = Math.max(2, Math.round(f.width * this.res)), h = Math.max(2, Math.round(f.height * this.res)), x = w / f.width, y = h / f.height, u = this.comp.uniforms; u.uS.value.set(x, y); u.uSE.value.set(x - 0.5 / f.width, y - 0.5 / f.height); if (this.res >= 0.999) u.uSE.value.set(1, 1); for (const t of [this.rt, f, this.bl]) { const a = Math.max(1, Math.round(t.width * x)), b = Math.max(1, Math.round(t.height * y)); t.viewport.set(0, 0, a, b); t.scissor.set(0, 0, a, b) } }
  /** 煙、火焰水花、合成：這幾個大的先送去編，第一次畫才不用等 */
  /** 每一檔的煙取樣步數不同，著色器也不同：全部先送編，降檔的那一格才不用等 */ private sm: THREE.ShaderMaterial[] = []
  spare() { if (this.sm.length) return; const { r, smoke: s, quad: q } = this, old = r.getRenderTarget(), m0 = q.material; r.setRenderTarget(this.fx); for (const t of TIERS) { const m = new THREE.ShaderMaterial({ vertexShader: s.vertexShader, fragmentShader: s.fragmentShader, depthTest: false, depthWrite: false, defines: { STEPS: t.steps }, uniforms: s.uniforms }); this.sm.push(m); q.material = m; r.compile(this.qs, this.qc) } q.material = m0; r.setRenderTarget(old) }
  compile(cam: THREE.Camera) { const { r } = this, old = r.getRenderTarget(); r.setRenderTarget(this.fx); this.quad.material = this.smoke; r.compile(this.qs, this.qc); this.quad.material = this.bloom; r.compile(this.qs, this.qc); r.compile(this.fxScene, cam); r.setRenderTarget(null); this.quad.material = this.comp; r.compile(this.qs, this.qc); r.setRenderTarget(old) }
  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera) {
    const { r } = this; this.frame++; r.info.reset(); r.setRenderTarget(this.rt); r.setClearColor(0x04060a, 0.03); r.clear(); r.render(scene, cam); const sc = r.info.render.calls, st = r.info.render.triangles
    const u = this.smoke.uniforms; u.uIP.value.copy(cam.projectionMatrixInverse); u.uIV.value.copy(cam.matrixWorld); u.uCam.value.setFromMatrixPosition(cam.matrixWorld); this.comp.uniforms.uNF.value.set(cam.near, cam.far); u.uFrame.value = this.frame % 8
    r.setRenderTarget(this.fx); this.quad.material = this.smoke; r.render(this.qs, this.qc); r.render(this.fxScene, cam)
    if (this.rt.samples) { r.setRenderTarget(this.bl); this.quad.material = this.bloom; r.render(this.qs, this.qc) }
    r.setRenderTarget(null); this.quad.material = this.comp; r.render(this.qs, this.qc)
    this.stats.calls = r.info.render.calls; this.stats.fxCalls = this.stats.calls - sc; this.stats.tris = st
  }
}
