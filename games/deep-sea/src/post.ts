import * as THREE from 'three'

const VS = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }'
/** 輕量後製：1/4 解析度泛光、曝光、暗角、顆粒，一次合成 */
export class Post {
  rt: THREE.WebGLRenderTarget; b: THREE.WebGLRenderTarget[] = []; q: THREE.Mesh; s = new THREE.Scene(); c = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); down: THREE.ShaderMaterial; up: THREE.ShaderMaterial; out: THREE.ShaderMaterial
  constructor(public r: THREE.WebGLRenderer, public samples: number) {
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter } as const
    this.rt = new THREE.WebGLRenderTarget(4, 4, { ...o, samples }); for (let i = 0; i < 4; i++) this.b.push(new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false }))
    const mk = (fs: string, u: any, bl = false) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 v; uniform sampler2D t; uniform vec2 px;' + fs, uniforms: { t: { value: null }, px: { value: new THREE.Vector2() }, ...u }, depthTest: false, depthWrite: false, blending: bl ? THREE.AdditiveBlending : THREE.NoBlending, transparent: bl })
    this.down = mk('uniform float th; vec3 S(vec2 u){ vec3 q=texture2D(t,u).rgb; return q.r+q.g+q.b<1.9e5?max(q,0.):vec3(0.); } void main(){ vec3 c=S(v+px*vec2(-1.,-1.))+S(v+px*vec2(1.,-1.))+S(v+px*vec2(-1.,1.))+S(v+px*vec2(1.,1.)); c*=.25; c=min(c,vec3(14.)); if(th>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(th*.6,th*1.8,l); } gl_FragColor=vec4(c,1.); }', { th: { value: 0 } })
    this.up = mk('void main(){ vec3 c=texture2D(t,v).rgb*4.; c+=2.*(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb); c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+px*vec2(1.,-1.)).rgb+texture2D(t,v+px*vec2(-1.,1.)).rgb; gl_FragColor=vec4(c/16.,1.); }', {}, true)
    this.out = mk(`uniform sampler2D bl; uniform float ex,tm,vg,wet,red,blk,fl; uniform vec2 rs;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 uv=v; vec2 q=v-.5; if(wet>.001){ float w=sin(uv.y*22.+tm*5.)*sin(uv.x*17.-tm*3.); uv+=wet*vec2(w,cos(uv.x*19.+tm*4.))*.012; }
        vec3 c=texture2D(t,uv).rgb; if(!(c.r+c.g+c.b<1.9e5)) c=vec3(0.); float ca=dot(q,q)*.0032; c.r=texture2D(t,uv+q*ca).r; c.b=texture2D(t,uv-q*ca).b; c+=texture2D(bl,uv).rgb*.55; c*=ex; c*=1.-vg*smoothstep(.12,.62,dot(q*vec2(1.,1.15),q*vec2(1.,1.15))); c=aces(c*.82);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12); c=pow(c,vec3(1./2.2)); c+=red*vec3(.55,.02,.0)*smoothstep(.08,.5,dot(q,q)); c+=(h(gl_FragCoord.xy*.5+fract(tm)*61.)-.5)*.022; c*=1.-blk; c=mix(c,vec3(1.),fl*.7); gl_FragColor=vec4(c,1.); }`, { bl: { value: null }, ex: { value: 1 }, tm: { value: 0 }, vg: { value: .5 }, wet: { value: 0 }, red: { value: 0 }, blk: { value: 0 }, fl: { value: 0 }, rs: { value: new THREE.Vector2() } })
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.out); this.q.frustumCulled = false; this.s.add(this.q)
  }
  size(w: number, h: number) { this.rt.setSize(w, h); this.b.forEach((b, i) => b.setSize(Math.max(2, w >> (i + 2)), Math.max(2, h >> (i + 2)))) }
  private pass(m: THREE.ShaderMaterial, src: THREE.Texture, dst: THREE.WebGLRenderTarget | null, sx: number, sy: number) { m.uniforms.t.value = src; m.uniforms.px.value.set(sx, sy); this.q.material = m; this.r.setRenderTarget(dst); this.r.render(this.s, this.c) }
  render(scene: THREE.Scene, cam: THREE.Camera) {
    const r = this.r; r.setRenderTarget(this.rt); r.render(scene, cam); const info = { calls: r.info.render.calls, tris: r.info.render.triangles }; const ac = r.autoClear; r.autoClear = false
    let src = this.rt; for (let i = 0; i < 4; i++) { this.down.uniforms.th.value = i ? 0 : .85 / this.out.uniforms.ex.value; this.pass(this.down, src.texture, this.b[i], .5 / this.b[i].width, .5 / this.b[i].height); src = this.b[i] }
    for (let i = 3; i > 0; i--) this.pass(this.up, this.b[i].texture, this.b[i - 1], 1 / this.b[i].width, 1 / this.b[i].height)
    this.out.uniforms.bl.value = this.b[0].texture; this.pass(this.out, this.rt.texture, null, 0, 0); r.autoClear = ac; return info
  }
  dispose() { this.rt.dispose(); this.b.forEach((b) => b.dispose()) }
}
