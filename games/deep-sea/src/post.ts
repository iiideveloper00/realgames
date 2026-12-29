import * as THREE from 'three'

const VS = 'varying vec2 v; uniform vec2 sc; void main(){ v=uv*sc; gl_Position=vec4(position.xy,0.,1.); }'
/** 後製只有一道全螢幕：放大＋曝光＋暗角＋顆粒＋光暈一次合成。光暈在八分之一的小圖上算，幾乎不花填充率。
 *  場景畫在固定大小的暫存圖裡，降解析度時只用左下角一部分（scale），所以可以每格平順地調，不必重新配置記憶體 */
export class Post {
  rt!: THREE.WebGLRenderTarget; private a!: THREE.WebGLRenderTarget; private b!: THREE.WebGLRenderTarget; private c!: THREE.WebGLRenderTarget; private q: THREE.Mesh; private s = new THREE.Scene(); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private down: THREE.ShaderMaterial; private up: THREE.ShaderMaterial; out: THREE.ShaderMaterial
  /** 目前的解析度比例 */ scale = 1; w = 4; h = 4; private info = { calls: 0, tris: 0 }
  constructor(public r: THREE.WebGLRenderer, public samples: number) {
    const mk = (fs: string, u: any) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 v; uniform sampler2D t; uniform vec2 px,mx;' + fs, uniforms: { t: { value: null }, px: { value: new THREE.Vector2() }, sc: { value: new THREE.Vector2(1, 1) }, mx: { value: new THREE.Vector2(1, 1) }, ...u }, depthTest: false, depthWrite: false, blending: THREE.NoBlending })
    this.down = mk('uniform float th; vec3 S(vec2 u){ vec3 q=texture2D(t,min(u,mx)).rgb; return q.r+q.g+q.b<1.9e5?max(q,0.):vec3(0.); } void main(){ vec3 c=S(v+px*vec2(-1.,-1.))+S(v+px*vec2(1.,-1.))+S(v+px*vec2(-1.,1.))+S(v+px*vec2(1.,1.)); c*=.25; c=min(c,vec3(14.)); if(th>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(th*.6,th*1.8,l); } gl_FragColor=vec4(c,1.); }', { th: { value: 0 } })
    this.up = mk('uniform sampler2D t2; uniform vec2 p2; vec3 B(sampler2D s,vec2 p){ vec3 c=texture2D(s,v).rgb*4.; c+=2.*(texture2D(s,v+vec2(p.x,0.)).rgb+texture2D(s,v-vec2(p.x,0.)).rgb+texture2D(s,v+vec2(0.,p.y)).rgb+texture2D(s,v-vec2(0.,p.y)).rgb); c+=texture2D(s,v+p).rgb+texture2D(s,v-p).rgb+texture2D(s,v+p*vec2(1.,-1.)).rgb+texture2D(s,v+p*vec2(-1.,1.)).rgb; return c/16.; } void main(){ gl_FragColor=vec4(B(t,px)*1.6+B(t2,p2)*2.4,1.); }', { t2: { value: null }, p2: { value: new THREE.Vector2() } })
    this.out = mk(`uniform sampler2D bl; uniform float ex,tm,vg,wet,red,blk,fl,bloom; varying vec2 v0;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 uv=v0; vec2 q=v0-.5; if(wet>.001){ float w=sin(uv.y*22.+tm*5.)*sin(uv.x*17.-tm*3.); uv+=wet*vec2(w,cos(uv.x*19.+tm*4.))*.012; }
        vec2 k=mx+px; vec3 c=texture2D(t,min(uv*k,mx)).rgb; if(!(c.r+c.g+c.b<1.9e5)) c=vec3(0.); c+=texture2D(bl,uv).rgb*bloom; c*=ex; c*=1.-vg*smoothstep(.12,.62,dot(q*vec2(1.,1.15),q*vec2(1.,1.15))); c=aces(c*.82);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12); c=pow(c,vec3(1./2.2)); c+=red*vec3(.55,.02,.0)*smoothstep(.08,.5,dot(q,q)); c+=(h(gl_FragCoord.xy*.5+fract(tm)*61.)-.5)*.022; c*=1.-blk; c=mix(c,vec3(1.),fl*.7); gl_FragColor=vec4(c,1.); }`, { bl: { value: null }, bloom: { value: .55 }, ex: { value: 1 }, tm: { value: 0 }, vg: { value: .5 }, wet: { value: 0 }, red: { value: 0 }, blk: { value: 0 }, fl: { value: 0 } })
    this.out.vertexShader = 'varying vec2 v; varying vec2 v0; void main(){ v=v0=uv; gl_Position=vec4(position.xy,0.,1.); }'
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.out); this.q.frustumCulled = false; this.s.add(this.q); this.s.matrixWorldAutoUpdate = false; this.make()
  }
  private make() {
    // R11G11B10：每個像素 4 位元組，比半浮點省一半頻寬；晶片不支援才退回半浮點
    const g = this.r.getContext() as WebGL2RenderingContext, small = !!g.getExtension('EXT_color_buffer_float'), o = { type: small ? THREE.UnsignedInt101111Type : g.getExtension('EXT_color_buffer_half_float') ? THREE.HalfFloatType : THREE.UnsignedByteType, format: small ? THREE.RGBFormat : THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter } as const
    // 支援浮點顏色附件，仍可能不支援該格式的多重採樣。
    const format=small?g.R11F_G11F_B10F:o.type===THREE.HalfFloatType?g.RGBA16F:g.RGBA8
    const counts: Int32Array|null=g.getInternalformatParameter(g.RENDERBUFFER,format,g.SAMPLES)
    const samples=counts?.find(n=>n<=this.samples)??0
    this.rt = new THREE.WebGLRenderTarget(this.w, this.h, { ...o, samples }); const m = (k: number) => new THREE.WebGLRenderTarget(Math.max(2, this.w >> k), Math.max(2, this.h >> k), { ...o, depthBuffer: false }); this.a = m(3); this.b = m(5); this.c = m(3)
  }
  size(w: number, h: number) { if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.rt.setSize(w, h); for (const [t, k] of [[this.a, 3], [this.b, 5], [this.c, 3]] as const) t.setSize(Math.max(2, w >> k), Math.max(2, h >> k)) }
  /** 換反鋸齒檔（只有換畫質檔時才會用到） */
  aa(n: number) { if (n === this.samples) return; this.samples = n; this.drop(); this.make() }
  private pass(m: THREE.ShaderMaterial, src: THREE.Texture, dst: THREE.WebGLRenderTarget | null, sx: number, sy: number) { m.uniforms.t.value = src; m.uniforms.px.value.set(sx, sy); this.q.material = m; this.r.setRenderTarget(dst); this.r.render(this.s, this.cam) }
  /** 先逐個編好後製材質，避免第一次繪圖同步等待三個程式。 */
  async prepare() {
    for (const mat of [this.down, this.up, this.out]) {
      this.q.material = mat
      this.r.setRenderTarget(mat === this.out ? null : this.a)
      const ready = this.r.compileAsync(this.s, this.cam)
      this.r.setRenderTarget(null)
      await ready
    }
  }
  render(scene: THREE.Scene, cam: THREE.Camera) {
    const r = this.r, W = this.w, H = this.h, vw = Math.round(W * this.scale), vh = Math.round(H * this.scale), sx = vw / W, sy = vh / H; this.rt.viewport.set(0, 0, vw, vh); this.rt.scissor.set(0, 0, vw, vh); this.rt.scissorTest = this.scale < 1
    r.setRenderTarget(this.rt); r.render(scene, cam); this.info.calls = r.info.render.calls; this.info.tris = r.info.render.triangles; const ac = r.autoClear; r.autoClear = false; const D = this.down.uniforms, U = this.up.uniforms, O = this.out.uniforms
    D.sc.value.set(sx, sy); D.mx.value.set(sx - .5 / W, sy - .5 / H); D.th.value = .85 / O.ex.value; this.pass(this.down, this.rt.texture, this.a, sx / this.a.width / 4, sy / this.a.height / 4)
    D.sc.value.set(1, 1); D.mx.value.set(1, 1); D.th.value = 0; this.pass(this.down, this.a.texture, this.b, 1 / this.a.width, 1 / this.a.height)
    U.t2.value = this.b.texture; U.p2.value.set(1 / this.b.width, 1 / this.b.height); this.pass(this.up, this.a.texture, this.c, 1 / this.a.width, 1 / this.a.height)
    O.bl.value = this.c.texture; O.mx.value.set(sx - .5 / W, sy - .5 / H); this.pass(this.out, this.rt.texture, null, .5 / W, .5 / H); r.autoClear = ac; return this.info
  }
  private drop() { for (const t of [this.rt, this.a, this.b, this.c]) t.dispose() }
  dispose() { this.drop(); this.down.dispose(); this.up.dispose(); this.out.dispose(); this.q.geometry.dispose() }
}
