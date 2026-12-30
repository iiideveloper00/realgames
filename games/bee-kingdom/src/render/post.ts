// 後製：場景（HDR＋深度）→ 四分之一邊長散景景深 → 輕微光暈 → 合成（色調映射、暗角、顆粒、熱浪與暴雨調色）
import { Air,airCode } from './air'
import type { Tier } from '../game/contract'
import * as THREE from 'three'

/** pr：立體畫面的解析度倍率（每個 CSS 像素幾格）；cv：畫布的倍率。立體畫面畫完再放大銳化到畫布 */
export interface Quality extends Tier { name: 'low' | 'mid' | 'high'; pr: number; cv: number; shadow: number; samples: number; dof: number; bloom: boolean;  }
export const QUALITY: Record<string, Quality> = {
  low: { name: 'low', pr: 1.1, cv: 1.5, shadow: 1024, samples: 2, dof: 0, bloom: false, density: .55 },
  mid: { name: 'mid', pr: 1.55, cv: 2, shadow: 1024, samples: 2, dof: 10, bloom: true, density: 1 },
  high: { name: 'high', pr: 2, cv: 2, shadow: 1024, samples: 4, dof: 16, bloom: true, density: 1.2 },
}
const VS = 'uniform vec2 uS; varying vec2 vUv; void main(){ vUv=(position.xy*.5+.5)*uS; gl_Position=vec4(position.xy,0.,1.); }'
const LIN = 'uniform float uNear,uFar; float lin(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); }'
/** 在紋理邊緣夾住取樣點，避免模糊外溢 */
const AT = 'uniform vec2 uM; vec4 at(sampler2D t,vec2 u){ return texture2D(t,clamp(u,vec2(0.),uM)); }'
type U = Record<string, { value: unknown }>
export class Post {
  readonly air=new Air()
  rt!: THREE.WebGLRenderTarget; a!: THREE.WebGLRenderTarget; b!: THREE.WebGLRenderTarget; c!: THREE.WebGLRenderTarget; d!: THREE.WebGLRenderTarget
  readonly hdr: boolean
  private supported:number[]
  private packed:boolean
  private readonly autoResolve:boolean
  private readonly transient:number[]
  private readonly depthOnly:number[]
  scale=1
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private quad: THREE.Mesh; private sc = new THREE.Scene()
  time = 0; focus = 16; aperture = 1; heat = 0; storm = 0; fade = 0; q: Quality = QUALITY.high; stats = { calls: 0, tris: 0 };
  private pre: THREE.ShaderMaterial; private blurs = new Map<number, THREE.ShaderMaterial>(); private blur!: THREE.ShaderMaterial; private bright: THREE.ShaderMaterial; private gauss: THREE.ShaderMaterial; private out: THREE.ShaderMaterial
  constructor(private r: THREE.WebGLRenderer) {
    this.hdr = r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float')
    const gl = r.getContext() as WebGL2RenderingContext
    this.autoResolve=r.extensions.has('WEBGL_multisampled_render_to_texture')
    this.transient=[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT]
    this.depthOnly=[gl.DEPTH_ATTACHMENT]
    const counts=(format:number):number[]=>Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)??[])
    const rgb=r.extensions.has('EXT_color_buffer_float') && gl.R11F_G11F_B10F!==undefined ? counts(gl.R11F_G11F_B10F) : []
    this.packed=rgb.includes(4)
    this.supported=this.packed?rgb:counts(this.hdr?gl.RGBA16F:gl.RGBA8)
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.quad = new THREE.Mesh(g); this.quad.frustumCulled = false; this.sc.add(this.quad)
    const V2 = ['uPx', 'uM', 'uS', 'uD'], mk = (fs: string, u: string[]) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false, toneMapped: false, uniforms: Object.fromEntries(u.map((k) => [k, { value: V2.includes(k) ? new THREE.Vector2(1, 1) : null }])) })
    this.pre = mk(LIN + AT + `uniform sampler2D tC,tD; uniform float uF,uA; uniform vec2 uPx; varying vec2 vUv;
      float coc(float z){ float c=(z-uF)/z; return c>0.? clamp((c-.16)*1.15,0.,1.) : -clamp((-c-.2)*.83,0.,1.); }
      void main(){ vec3 c=vec3(0.); float m=0.; for(int i=0;i<4;i++){ vec2 u=vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx*2.; c+=min(at(tC,u).rgb,vec3(9.)); float k=uA>0.?coc(lin(at(tD,u).r)):0.; m = i==0? k : (abs(k)<abs(m)? k : m); }
      gl_FragColor=vec4(c*.25,m*uA); }`, ['tC', 'tD', 'uF', 'uA', 'uPx', 'uNear', 'uFar', 'uS', 'uM'])
    this.bright = mk(AT + 'uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++) c+=at(tC,vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx*2.).rgb; c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(1.08,2.45,l),1.); }', ['tC', 'uPx', 'uS', 'uM'])
    this.gauss = mk(AT + 'uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=at(tC,vUv).rgb*.227; c+=(at(tC,vUv+uPx*1.385).rgb+at(tC,vUv-uPx*1.385).rgb)*.316; c+=(at(tC,vUv+uPx*3.23).rgb+at(tC,vUv-uPx*3.23).rgb)*.0703; gl_FragColor=vec4(c,1.); }', ['tC', 'uPx', 'uS', 'uM'])
    this.out = mk(LIN + AT + `uniform sampler2D tC,tB,tG,tD; uniform vec2 uPx,uS; uniform float uDof,uBloom,uHeat,uStorm,uFade,uT,uAsp,uK; varying vec2 vUv;
      ${airCode}
      vec3 aces(vec3 v){ v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.); }
      vec3 tn(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); }
      void main(){
      vec2 uvHeat=vUv;
      float heat=0.;
      if(uBall.w>0.){
        heat=plume(vUv/uS);
        uvHeat+=uS*heat*vec2(.004*sin(vUv.y*108.-uT*9.),.009*sin(vUv.x*78.+uT*5.));
      }
      if(uHeat>0.){
        vec2 screen=vUv/uS;
        heat=heatAt(screen);
        float wave=sin(screen.y*83.-uT*4.+2.*sin(screen.x*18.+uT));
        uvHeat+=uS*heat*smoothstep(.16,.51,length(screen-.5))*vec2(.004*wave,.002*sin(screen.x*54.+uT*3.));
      }
      vec3 c=at(tC,uvHeat).rgb; float dz=0.; vec4 b=vec4(0.);
      float z0=0.;
      if(uDof>0. || uEvening>=0.)z0=lin(at(tD,uvHeat).r);
      if(uDof>0.){
        float delta=abs(1.-uF/z0);
        if(delta>.13){
          b=texture2D(tB,clamp(uvHeat*uBlur.xy,vec2(0.),uBlur.zw));
          dz=smoothstep(.13,.46,delta)*smoothstep(.04,.52,b.a);
        }
      }
      /* 對到焦的地方：和上下左右比一比，把邊緣拉利，放大之後觸角與細毛才不糊。先壓亮部再比，亮點旁邊才不會出現黑邊 */
      if(uK>0. && dz<1.){ vec3 m=tn(c), n=tn(at(tC,uvHeat+vec2(0.,uPx.y)).rgb), s=tn(at(tC,uvHeat-vec2(0.,uPx.y)).rgb), e=tn(at(tC,uvHeat+vec2(uPx.x,0.)).rgb), w=tn(at(tC,uvHeat-vec2(uPx.x,0.)).rgb); vec3 lo=min(m,min(min(n,s),min(e,w))), hi=max(m,max(max(n,s),max(e,w))); vec3 t=(hi-lo)*.12, q=clamp(clamp(m+(m*4.-n-s-e-w)*uK*(1.-dz),lo-t,hi+t),0.,.985); c=q/(1.-max(q.r,max(q.g,q.b))); }
      if(uDof>0.) c=mix(c,b.rgb,dz); if(uBloom>0.) c+=texture2D(tG,clamp(uvHeat*uGlow.xy,vec2(0.),uGlow.zw)).rgb*.29;
      if(uBall.w>0.)c+=vec3(.135,.038,.008)*heat;
      vec2 z=uvHeat/uS; c=air(c,z,z0); c*=mix(vec3(1.),vec3(.94,.97,1.06),uStorm); c=aces(c*1.18); vec2 p=(z-.5)*vec2(min(uAsp,1.9)/1.6,1.); float r=dot(p,p); c*=1.-r*.62;
      c=mix(c,c*c*(3.-2.*c),.16); c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.08); c=mix(c,c*vec3(1.08,.56,.36)+vec3(.027,.004,.001),uBall.w>0.?.08*heat:heat); c=pow(max(c,0.),vec3(1./2.2));
      c+=(fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.016; gl_FragColor=vec4(c*(1.-uFade),1.); }`, ['tC', 'tB', 'tG', 'uDof', 'uBloom', 'uHeat', 'uStorm', 'uFade', 'uT', 'uAsp', 'uPx', 'uS', 'uM', 'uK', 'tD', 'uNear', 'uFar'])
    Object.assign(this.out.uniforms,this.air.uniforms)
    this.out.uniforms.uBlur={value:new THREE.Vector4()}
    this.out.uniforms.uGlow={value:new THREE.Vector4()}
    this.out.uniforms.uF=this.pre.uniforms.uF
  }
  /** 散景的取樣數寫死在程式裡，每一檔一支 */
  private blurOf(n: number) {
    let m = this.blurs.get(n); if (!m) this.blurs.set(n, (m = new THREE.ShaderMaterial({ vertexShader: VS, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { tC: { value: null }, uPx: { value: new THREE.Vector2() }, uM: { value: new THREE.Vector2(1, 1) }, uS: { value: new THREE.Vector2(1, 1) }, uR: { value: 12 } },
      fragmentShader: AT + `uniform sampler2D tC; uniform vec2 uPx; uniform float uR; varying vec2 vUv;
      void main(){ vec4 c0=at(tC,vUv); float s0=abs(c0.a)*uR; vec3 c=c0.rgb; float tot=1.,cov=0.,ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
      const int N=${n}; for(int i=0;i<N;i++){ float r=sqrt((float(i)+.7)/float(N))*uR; ang+=2.39996; vec4 s=at(tC,vUv+vec2(cos(ang),sin(ang))*r*uPx); float z=abs(s.a)*uR; if(s.a>=c0.a) z=min(z,s0*1.6); float m=smoothstep(r-1.2,r+.8,z); c+=mix(c/tot,s.rgb,m); if(s.a<0.) cov+=m; tot+=1.; }
      gl_FragColor=vec4(c/tot,max(abs(c0.a),min(1.,cov/float(N)*1.6))); }` }))); return m
  }
  /** 這一檔要用的後製程式，開場先編好 */
  shaders(q: Quality) { return [q.dof || q.bloom ? this.pre : null, q.dof ? this.blurOf(q.dof) : null, q.bloom ? this.bright : null, q.bloom ? this.gauss : null].filter((m) => m) as THREE.ShaderMaterial[] }
  get last() { return this.out }
  setQuality(q: Quality) { this.q = q; this.scale=1; if (q.dof) this.blur = this.blurOf(q.dof); this.resize() }
  // 只改有效區域，不重建畫布、深度或 MSAA 緩衝。各層分別扣半個 texel，避免讀到上一格的邊。
  setScale(value:number){
    this.scale=THREE.MathUtils.clamp(value,.75,1)
    for(const t of [this.rt,this.a,this.b,this.c,this.d]){
      t.viewport.set(0,0,Math.round(t.width*this.scale),Math.round(t.height*this.scale))
      t.scissor.copy(t.viewport)
      t.scissorTest=this.scale<1
    }
    const bounds=(t:THREE.WebGLRenderTarget,v:THREE.Vector4)=>{
      v.set(t.viewport.z/t.width*this.rt.width/this.rt.viewport.z,t.viewport.w/t.height*this.rt.height/this.rt.viewport.w,
        (t.viewport.z-.5)/t.width,(t.viewport.w-.5)/t.height)
    }
    bounds(this.b,this.out.uniforms.uBlur.value)
    bounds(this.c,this.out.uniforms.uGlow.value)
  }
  resize() {
    const w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1, pr = Math.min(this.q.pr, dpr), W = Math.max(16, Math.round(w * pr)), H = Math.max(16, Math.round(h * pr)); this.r.setPixelRatio(Math.min(this.q.cv, dpr)); this.r.setSize(w, h, true); const o = { type: this.hdr ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: false }
    const samples = this.supported.includes(this.q.samples)?this.q.samples:(this.supported.find(n=>n>0 && n<=4)??0)
    if (this.rt && this.rt.samples === samples) { this.rt.setSize(W, H); this.a.setSize(W >> 2, H >> 2); this.b.setSize(W >> 2, H >> 2); this.c.setSize(W >> 3, H >> 3); this.d.setSize(W >> 3, H >> 3); this.setScale(this.scale);return }
    for (const t of [this.rt, this.a, this.b, this.c, this.d]) t?.dispose()
    const rgb=this.packed?{format:THREE.RGBFormat,type:THREE.UnsignedInt101111Type}:{type:o.type}
    this.rt = new THREE.WebGLRenderTarget(W, H, { ...rgb, samples }); this.rt.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType)
    this.a = new THREE.WebGLRenderTarget(W >> 2, H >> 2, o); this.b = new THREE.WebGLRenderTarget(W >> 2, H >> 2, o)
    this.c = new THREE.WebGLRenderTarget(W >> 3, H >> 3, {...rgb,depthBuffer:false})
    this.d = new THREE.WebGLRenderTarget(W >> 3, H >> 3, {...rgb,depthBuffer:false})
    this.setScale(this.scale)
  }
  private pass(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null) { this.quad.material = m; this.r.setRenderTarget(t); this.r.render(this.sc, this.cam) }
  /** 告訴著色器來源圖用了多大一塊 */
  private from(u: U, t: THREE.WebGLRenderTarget, kx = 1, ky = 1) { u.tC.value = t.texture; (u.uPx.value as THREE.Vector2).set(kx / t.width, ky / t.height); (u.uS.value as THREE.Vector2).set(t.viewport.z / t.width, t.viewport.w / t.height); (u.uM.value as THREE.Vector2).set((t.viewport.z - 0.5) / t.width, (t.viewport.w - 0.5) / t.height) }
  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera | (THREE.OrthographicCamera & {aspect:number}), dof = true) {
    const r = this.r, q = this.q
    const useD = this.hdr && dof && q.dof > 0, glow = this.hdr && q.bloom, u = this.pre.uniforms
    // 景深和戶外光束、露珠才讀深度。Three 在主場景 render 結尾一次合併色彩與所需深度。
    const depth=useD || this.air.uniforms.uEvening.value>=0
    this.rt.resolveDepthBuffer=depth
    this.rt.storeMultisampledDepthBuffer=depth
    r.info.autoReset=false
    r.info.reset()
    r.setRenderTarget(this.rt)
    r.render(scene,cam)
    // r186 手動 blit 後 DRAW 仍是多重採樣緩衝。自動合併的裝置則要保留顏色與所需深度。
    const gl=r.getContext() as WebGL2RenderingContext
    if(this.rt.samples>0 && !this.autoResolve)gl.invalidateFramebuffer(gl.DRAW_FRAMEBUFFER,this.transient)
    else if(!depth)gl.invalidateFramebuffer(gl.DRAW_FRAMEBUFFER,this.depthOnly)
    u.uF.value=this.focus
    if (useD || glow) { this.from(u, this.rt); u.tD.value = this.rt.depthTexture; u.uA.value = useD ? this.aperture : 0; u.uNear.value = cam.near; u.uFar.value = cam.far; this.pass(this.pre, this.a) }
    if (useD) { const b = this.blur.uniforms; this.from(b, this.a); b.uR.value = Math.max(5, this.a.viewport.w * 0.018); this.pass(this.blur, this.b) }
    if (glow) { this.from(this.bright.uniforms, useD ? this.b : this.a); this.pass(this.bright, this.c); const g = this.gauss.uniforms; this.from(g, this.c, 1, 0); this.pass(this.gauss, this.d); this.from(g, this.d, 0, 1); this.pass(this.gauss, this.c) }
    const o = this.out.uniforms; this.from(o, this.rt); o.tD.value=this.rt.depthTexture; o.uNear.value=cam.near; o.uFar.value=cam.far; o.tB.value = this.b.texture; o.tG.value = this.c.texture; o.uDof.value = useD ? 1 : 0; o.uBloom.value = glow ? 1 : 0; o.uHeat.value = this.heat; o.uStorm.value = this.storm; o.uFade.value = this.fade; o.uT.value = this.time; o.uAsp.value = cam.aspect; o.uK.value = q.name === 'mid' ? .14 : 0
    this.pass(this.out, null)
    this.stats.calls=r.info.render.calls; this.stats.tris=r.info.render.triangles
  }
}
