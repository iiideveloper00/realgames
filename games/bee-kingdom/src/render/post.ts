// 後製：場景（HDR＋深度）→ 半解析度散景景深 → 輕微光暈 → 合成（色調映射、暗角、顆粒、熱浪與暴雨調色）
import { Air,airCode } from './air'
import type { Tier } from '../game/contract'
import * as THREE from 'three'

/** pr：立體畫面的解析度倍率（每個 CSS 像素幾格）；cv：畫布的倍率。立體畫面畫完再放大銳化到畫布 */
export interface Quality extends Tier { name: 'low' | 'mid' | 'high'; pr: number; cv: number; shadow: number; samples: number; dof: number; bloom: boolean;  }
export const QUALITY: Record<string, Quality> = {
  low: { name: 'low', pr: 1.1, cv: 1.5, shadow: 1024, samples: 0, dof: 8, bloom: false, density: .55 },
  mid: { name: 'mid', pr: 1.55, cv: 2, shadow: 1024, samples: 2, dof: 16, bloom: true, density: 1 },
  high: { name: 'high', pr: 2, cv: 2, shadow: 1024, samples: 2, dof: 34, bloom: true, density: 1.2 },
}
const VS = 'uniform vec2 uS; varying vec2 vUv; void main(){ vUv=(position.xy*.5+.5)*uS; gl_Position=vec4(position.xy,0.,1.); }'
const LIN = 'uniform float uNear,uFar; float lin(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); }'
/** 每一張中間圖只用左下角的一塊（動態解析度），取樣時夾在那一塊裡面 */
const AT = 'uniform vec2 uM; vec4 at(sampler2D t,vec2 u){ return texture2D(t,clamp(u,vec2(0.),uM)); }'
type U = Record<string, { value: unknown }>
export class Post {
  readonly air=new Air()
  rt!: THREE.WebGLRenderTarget; a!: THREE.WebGLRenderTarget; b!: THREE.WebGLRenderTarget; c!: THREE.WebGLRenderTarget; d!: THREE.WebGLRenderTarget
  private hdr: boolean
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private quad: THREE.Mesh; private sc = new THREE.Scene()
  time = 0; focus = 16; aperture = 1; heat = 0; storm = 0; fade = 0; q: Quality = QUALITY.high; stats = { calls: 0, tris: 0 }; /** 動態解析度：這一檔的幾成（長寬各乘這麼多） */ scale = 1; private at = 0
  private pre: THREE.ShaderMaterial; private blurs = new Map<number, THREE.ShaderMaterial>(); private blur!: THREE.ShaderMaterial; private bright: THREE.ShaderMaterial; private gauss: THREE.ShaderMaterial; private out: THREE.ShaderMaterial
  constructor(private r: THREE.WebGLRenderer) {
    this.hdr = r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float')
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.quad = new THREE.Mesh(g); this.quad.frustumCulled = false; this.sc.add(this.quad)
    const V2 = ['uPx', 'uM', 'uS', 'uD'], mk = (fs: string, u: string[]) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false, toneMapped: false, uniforms: Object.fromEntries(u.map((k) => [k, { value: V2.includes(k) ? new THREE.Vector2(1, 1) : null }])) })
    this.pre = mk(LIN + AT + `uniform sampler2D tC,tD; uniform float uF,uA; uniform vec2 uPx; varying vec2 vUv;
      float coc(float z){ float c=(z-uF)/z; return c>0.? clamp((c-.16)*1.15,0.,1.) : -clamp((-c-.6)*.32,0.,1.); }
      void main(){ vec3 c=vec3(0.); float m=0.; for(int i=0;i<4;i++){ vec2 u=vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx; c+=min(at(tC,u).rgb,vec3(9.)); float k=coc(lin(at(tD,u).r)); m = i==0? k : (abs(k)<abs(m)? k : m); }
      gl_FragColor=vec4(c*.25,m*uA); }`, ['tC', 'tD', 'uF', 'uA', 'uPx', 'uNear', 'uFar', 'uS', 'uM'])
    this.bright = mk(AT + 'uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++) c+=at(tC,vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx*2.).rgb; c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.9,2.6,l),1.); }', ['tC', 'uPx', 'uS', 'uM'])
    this.gauss = mk(AT + 'uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=at(tC,vUv).rgb*.227; c+=(at(tC,vUv+uPx*1.385).rgb+at(tC,vUv-uPx*1.385).rgb)*.316; c+=(at(tC,vUv+uPx*3.23).rgb+at(tC,vUv-uPx*3.23).rgb)*.0703; gl_FragColor=vec4(c,1.); }', ['tC', 'uPx', 'uS', 'uM'])
    this.out = mk(LIN + AT + `uniform sampler2D tC,tB,tG,tD; uniform vec2 uPx,uS; uniform float uDof,uBloom,uHeat,uStorm,uFade,uT,uAsp,uK; varying vec2 vUv;
      ${airCode}
      vec3 aces(vec3 v){ v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.); }
      vec3 tn(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); }
      void main(){
      vec2 uvHeat=vUv;
      float heat=0.;
      if(uHeat>0.){
        vec2 screen=vUv/uS;
        heat=heatAt(screen);
        float wave=sin(screen.y*83.-uT*4.+2.*sin(screen.x*18.+uT));
        uvHeat+=uS*heat*smoothstep(.16,.51,length(screen-.5))*vec2(.004*wave,.002*sin(screen.x*54.+uT*3.));
      }
      vec3 c=at(tC,uvHeat).rgb; float dz=0.; vec4 b=vec4(0.); if(uDof>0.){ b=at(tB,uvHeat); dz=smoothstep(.06,.3,b.a); }
      /* 對到焦的地方：和上下左右比一比，把邊緣拉利，放大之後觸角與細毛才不糊。先壓亮部再比，亮點旁邊才不會出現黑邊 */
      if(uK>0. && dz<1.){ vec3 m=tn(c), n=tn(at(tC,uvHeat+vec2(0.,uPx.y)).rgb), s=tn(at(tC,uvHeat-vec2(0.,uPx.y)).rgb), e=tn(at(tC,uvHeat+vec2(uPx.x,0.)).rgb), w=tn(at(tC,uvHeat-vec2(uPx.x,0.)).rgb); vec3 lo=min(m,min(min(n,s),min(e,w))), hi=max(m,max(max(n,s),max(e,w))); vec3 t=(hi-lo)*.12, q=clamp(clamp(m+(m*4.-n-s-e-w)*uK*(1.-dz),lo-t,hi+t),0.,.985); c=q/(1.-max(q.r,max(q.g,q.b))); }
      if(uDof>0.) c=mix(c,b.rgb,dz); if(uBloom>0.) c+=at(tG,uvHeat).rgb*.29;
      vec2 z=uvHeat/uS; c=air(c,z); c*=mix(vec3(1.),vec3(.94,.97,1.06),uStorm); c=aces(c*1.18); vec2 p=(z-.5)*vec2(min(uAsp,1.9)/1.6,1.); float r=dot(p,p); c*=1.-r*.62;
      c=mix(c,c*c*(3.-2.*c),.16); c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.08); c=mix(c,c*vec3(1.08,.56,.36)+vec3(.12,.012,.002),heat); c=pow(max(c,0.),vec3(1./2.2));
      c+=(fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.016; gl_FragColor=vec4(c*(1.-uFade),1.); }`, ['tC', 'tB', 'tG', 'uDof', 'uBloom', 'uHeat', 'uStorm', 'uFade', 'uT', 'uAsp', 'uPx', 'uS', 'uM', 'uK', 'tD', 'uNear', 'uFar'])
    Object.assign(this.out.uniforms,this.air.uniforms)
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
  setQuality(q: Quality) { this.q = q; if (q.dof) this.blur = this.blurOf(q.dof); this.resize() }
  resize() {
    const w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1, pr = Math.min(this.q.pr, dpr), W = Math.max(16, Math.round(w * pr)), H = Math.max(16, Math.round(h * pr)); this.r.setPixelRatio(Math.min(this.q.cv, dpr)); this.r.setSize(w, h, true); this.at = 0; const o = { type: this.hdr ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: false }
    if (this.rt && this.rt.samples === this.q.samples) { this.rt.setSize(W, H); this.a.setSize(W >> 1, H >> 1); this.b.setSize(W >> 1, H >> 1); this.c.setSize(W >> 3, H >> 3); this.d.setSize(W >> 3, H >> 3); return }
    for (const t of [this.rt, this.a, this.b, this.c, this.d]) t?.dispose()
    this.rt = new THREE.WebGLRenderTarget(W, H, { type: this.hdr ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: this.q.samples }); this.rt.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType)
    this.a = new THREE.WebGLRenderTarget(W >> 1, H >> 1, o); this.b = new THREE.WebGLRenderTarget(W >> 1, H >> 1, o); this.c = new THREE.WebGLRenderTarget(W >> 3, H >> 3, o); this.d = new THREE.WebGLRenderTarget(W >> 3, H >> 3, o)
  }
  /** 只改要畫的範圍，不重配緩衝：換解析度那一格不會頓 */
  private fit() { if (this.at === this.scale) return; this.at = this.scale; for (const t of [this.rt, this.a, this.b, this.c, this.d]) { const w = Math.max(2, Math.round(t.width * this.scale)), h = Math.max(2, Math.round(t.height * this.scale)); t.viewport.set(0, 0, w, h); t.scissor.set(0, 0, w, h); t.scissorTest = this.scale < 1 } }
  private pass(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null) { this.quad.material = m; this.r.setRenderTarget(t); this.r.render(this.sc, this.cam) }
  /** 告訴著色器來源圖用了多大一塊 */
  private from(u: U, t: THREE.WebGLRenderTarget, kx = 1, ky = 1) { u.tC.value = t.texture; (u.uPx.value as THREE.Vector2).set(kx / t.width, ky / t.height); (u.uS.value as THREE.Vector2).set(t.viewport.z / t.width, t.viewport.w / t.height); (u.uM.value as THREE.Vector2).set((t.viewport.z - 0.5) / t.width, (t.viewport.w - 0.5) / t.height) }
  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera | (THREE.OrthographicCamera & {aspect:number}), dof = true) {
    this.fit(); const r = this.r, q = this.q; r.info.autoReset = false; r.info.reset(); r.setRenderTarget(this.rt); r.render(scene, cam); this.stats.calls = r.info.render.calls; this.stats.tris = r.info.render.triangles
    const useD = dof && q.dof > 0, u = this.pre.uniforms
    if (useD || q.bloom) { this.from(u, this.rt); u.tD.value = this.rt.depthTexture; u.uF.value = this.focus; u.uA.value = this.aperture; u.uNear.value = cam.near; u.uFar.value = cam.far; this.pass(this.pre, this.a) }
    if (useD) { const b = this.blur.uniforms; this.from(b, this.a); b.uR.value = Math.max(5, this.a.viewport.w * 0.018); this.pass(this.blur, this.b) }
    if (q.bloom) { this.from(this.bright.uniforms, useD ? this.b : this.a); this.pass(this.bright, this.c); const g = this.gauss.uniforms; for (let i = 0; i < 2; i++) { this.from(g, this.c, 1 + i, 0); this.pass(this.gauss, this.d); this.from(g, this.d, 0, 1 + i); this.pass(this.gauss, this.c) } }
    const o = this.out.uniforms; this.from(o, this.rt); o.tD.value=this.rt.depthTexture; o.uNear.value=cam.near; o.uFar.value=cam.far; o.tB.value = this.b.texture; o.tG.value = this.c.texture; o.uDof.value = useD ? 1 : 0; o.uBloom.value = q.bloom ? 1 : 0; o.uHeat.value = this.heat; o.uStorm.value = this.storm; o.uFade.value = this.fade; o.uT.value = this.time; o.uAsp.value = cam.aspect; o.uK.value = q.name === 'low' ? 0 : 0.22
    this.pass(this.out, null)
  }
}
