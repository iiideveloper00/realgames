// 後製：場景（HDR＋深度）→ 半解析度散景景深 → 輕微光暈 → 合成（色調映射、暗角、顆粒、受傷與暴雨調色）
import * as THREE from 'three'

export interface Quality { name: 'low' | 'mid' | 'high'; pr: number; shadow: number; samples: number; dof: number; bloom: boolean; litter: number; ground: number; footRange: number }
export const QUALITY: Record<string, Quality> = {
  low: { name: 'low', pr: 0.85, shadow: 1024, samples: 0, dof: 0, bloom: false, litter: 0.35, ground: 14, footRange: 60 },
  mid: { name: 'mid', pr: 1.15, shadow: 1024, samples: 2, dof: 16, bloom: true, litter: 0.56, ground: 26, footRange: 100 },
  high: { name: 'high', pr: 1.75, shadow: 2048, samples: 4, dof: 34, bloom: true, litter: 0.76, ground: 38, footRange: 150 },
}
const VS = 'varying vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }'
const LIN = 'uniform float uNear,uFar; float lin(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); }'
export class Post {
  rt!: THREE.WebGLRenderTarget; a!: THREE.WebGLRenderTarget; b!: THREE.WebGLRenderTarget; c!: THREE.WebGLRenderTarget; d!: THREE.WebGLRenderTarget
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private quad: THREE.Mesh; private sc = new THREE.Scene()
  focus = 16; aperture = 1; hurt = 0; storm = 0; fade = 0; q: Quality = QUALITY.high; stats = { calls: 0, tris: 0 }
  private pre: THREE.ShaderMaterial; private blur!: THREE.ShaderMaterial; private bright: THREE.ShaderMaterial; private gauss: THREE.ShaderMaterial; private out: THREE.ShaderMaterial
  constructor(private r: THREE.WebGLRenderer) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.quad = new THREE.Mesh(g); this.quad.frustumCulled = false; this.sc.add(this.quad)
    const mk = (fs: string, u: string[]) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false, toneMapped: false, uniforms: Object.fromEntries(u.map((k) => [k, { value: null }])) })
    this.pre = mk(LIN + `uniform sampler2D tC,tD; uniform float uF,uA; uniform vec2 uPx; varying vec2 vUv;
      float coc(float z){ float c=(z-uF)/z; return c>0.? clamp((c-.16)*1.15,0.,1.) : -clamp((-c-.12)*.8,0.,1.); }
      void main(){ vec3 c=vec3(0.); float m=0.; for(int i=0;i<4;i++){ vec2 u=vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx; c+=min(texture2D(tC,u).rgb,vec3(9.)); float k=coc(lin(texture2D(tD,u).r)); m = i==0? k : (abs(k)<abs(m)? k : m); }
      gl_FragColor=vec4(c*.25,m*uA); }`, ['tC', 'tD', 'uF', 'uA', 'uPx', 'uNear', 'uFar'])
    this.bright = mk('uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++) c+=texture2D(tC,vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx*2.).rgb; c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.9,2.6,l),1.); }', ['tC', 'uPx'])
    this.gauss = mk('uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=texture2D(tC,vUv).rgb*.227; c+=(texture2D(tC,vUv+uPx*1.385).rgb+texture2D(tC,vUv-uPx*1.385).rgb)*.316; c+=(texture2D(tC,vUv+uPx*3.23).rgb+texture2D(tC,vUv-uPx*3.23).rgb)*.0703; gl_FragColor=vec4(c,1.); }', ['tC', 'uPx'])
    this.out = mk(`uniform sampler2D tC,tB,tG; uniform float uDof,uBloom,uHurt,uStorm,uFade,uT,uAsp; varying vec2 vUv;
      vec3 aces(vec3 v){ v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.); }
      void main(){ vec3 c=texture2D(tC,vUv).rgb; if(uDof>0.){ vec4 b=texture2D(tB,vUv); c=mix(c,b.rgb,smoothstep(.06,.3,b.a)); } if(uBloom>0.) c+=texture2D(tG,vUv).rgb*.42;
      c*=mix(vec3(1.),vec3(.78,.9,1.06),uStorm); c=aces(c*1.18); vec2 p=(vUv-.5)*vec2(min(uAsp,1.9)/1.6,1.); float r=dot(p,p); c*=1.-r*.62; 
      c=mix(c,c*c*(3.-2.*c),.16); c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.08); c=mix(c,vec3(.32,.02,.01)*(.4+c),uHurt*smoothstep(.08,.5,r)); c=pow(max(c,0.),vec3(1./2.2));
      c+=(fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.016; gl_FragColor=vec4(c*(1.-uFade),1.); }`, ['tC', 'tB', 'tG', 'uDof', 'uBloom', 'uHurt', 'uStorm', 'uFade', 'uT', 'uAsp'])
    this.setQuality(QUALITY.high)
  }
  setQuality(q: Quality) {
    this.q = q; this.blur?.dispose()
    this.blur = new THREE.ShaderMaterial({ vertexShader: VS, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { tC: { value: null }, uPx: { value: new THREE.Vector2() }, uR: { value: 12 } },
      fragmentShader: `uniform sampler2D tC; uniform vec2 uPx; uniform float uR; varying vec2 vUv;
      void main(){ vec4 c0=texture2D(tC,vUv); float s0=abs(c0.a)*uR; vec3 c=c0.rgb; float tot=1.,cov=0.,ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
      const int N=${Math.max(4, q.dof)}; for(int i=0;i<N;i++){ float r=sqrt((float(i)+.7)/float(N))*uR; ang+=2.39996; vec4 s=texture2D(tC,vUv+vec2(cos(ang),sin(ang))*r*uPx); float z=abs(s.a)*uR; if(s.a>=c0.a) z=min(z,s0*1.6); float m=smoothstep(r-1.2,r+.8,z); c+=mix(c/tot,s.rgb,m); if(s.a<0.) cov+=m; tot+=1.; }
      gl_FragColor=vec4(c/tot,max(abs(c0.a),min(1.,cov/float(N)*1.6))); }` })
    this.resize()
  }
  resize() {
    const w = innerWidth, h = innerHeight, pr = Math.min(this.q.pr, devicePixelRatio || 1), W = Math.max(2, Math.round(w * pr)), H = Math.max(2, Math.round(h * pr)); this.r.setPixelRatio(pr); this.r.setSize(w, h, true)
    for (const t of [this.rt, this.a, this.b, this.c, this.d]) t?.dispose()
    const o = { type: THREE.HalfFloatType, depthBuffer: false }
    this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: this.q.samples }); this.rt.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType)
    this.a = new THREE.WebGLRenderTarget(W >> 1, H >> 1, o); this.b = new THREE.WebGLRenderTarget(W >> 1, H >> 1, o); this.c = new THREE.WebGLRenderTarget(W >> 3, H >> 3, o); this.d = new THREE.WebGLRenderTarget(W >> 3, H >> 3, o)
  }
  private pass(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null) { this.quad.material = m; this.r.setRenderTarget(t); this.r.render(this.sc, this.cam) }
  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera, dof = true) {
    const r = this.r, q = this.q; r.info.autoReset = false; r.info.reset(); r.setRenderTarget(this.rt); r.render(scene, cam); this.stats.calls = r.info.render.calls; this.stats.tris = r.info.render.triangles
    const useD = dof && q.dof > 0, u = this.pre.uniforms, px = (t: THREE.WebGLRenderTarget) => new THREE.Vector2(1 / t.width, 1 / t.height)
    if (useD || q.bloom) { u.tC.value = this.rt.texture; u.tD.value = this.rt.depthTexture; u.uF.value = this.focus; u.uA.value = this.aperture; u.uPx.value = px(this.rt); u.uNear.value = cam.near; u.uFar.value = cam.far; this.pass(this.pre, this.a) }
    if (useD) { const b = this.blur.uniforms; b.tC.value = this.a.texture; b.uPx.value = px(this.a); b.uR.value = Math.max(5, this.a.height * 0.026); this.pass(this.blur, this.b) }
    if (q.bloom) { const src = useD ? this.b : this.a; this.bright.uniforms.tC.value = src.texture; this.bright.uniforms.uPx.value = px(src); this.pass(this.bright, this.c); const g = this.gauss.uniforms; for (let i = 0; i < 2; i++) { g.tC.value = this.c.texture; g.uPx.value = new THREE.Vector2((1 + i) / this.c.width, 0); this.pass(this.gauss, this.d); g.tC.value = this.d.texture; g.uPx.value = new THREE.Vector2(0, (1 + i) / this.c.height); this.pass(this.gauss, this.c) } }
    const o = this.out.uniforms; o.tC.value = this.rt.texture; o.tB.value = this.b.texture; o.tG.value = this.c.texture; o.uDof.value = useD ? 1 : 0; o.uBloom.value = q.bloom ? 1 : 0; o.uHurt.value = this.hurt; o.uStorm.value = this.storm; o.uFade.value = this.fade; o.uT.value = (performance.now() / 1000) % 10; o.uAsp.value = cam.aspect
    this.pass(this.out, null)
  }
}
