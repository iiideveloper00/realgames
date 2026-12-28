import * as THREE from 'three'
import { U } from './ocean'
import { V } from './util'

/** 氣泡（加亮邊緣）與煙塵/墨汁（半透明）兩組粒子 */
class Pool {
  pts: THREE.Points; p: Float32Array; v: Float32Array; a: Float32Array; life: Float32Array; i = 0
  constructor(public n: number, public kind: 0 | 1, tex: THREE.Texture) {
    this.p = new Float32Array(n * 3).fill(-9999); this.v = new Float32Array(n * 3); this.a = new Float32Array(n * 4); this.life = new Float32Array(n * 2)
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('a', new THREE.BufferAttribute(this.a, 4))
    this.pts = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...U, tS: { value: tex }, uPx: { value: 1 } } as any, transparent: true, depthWrite: false, blending: kind ? THREE.NormalBlending : THREE.AdditiveBlending,
      vertexShader: 'attribute vec4 a; varying vec4 vA; varying float vD; uniform float uPx; void main(){ vA=a; vec4 m=viewMatrix*vec4(position,1.); vD=length(m.xyz); gl_Position=projectionMatrix*m; gl_PointSize=min(uPx*a.w*620./max(-m.z,.4),420.); if(a.x+a.y+a.z<=0.||-m.z<.3) gl_Position=vec4(2.,2.,2.,1.); }',
      fragmentShader: `varying vec4 vA; varying float vD; uniform vec3 uAmb,uAbs; uniform float uLampK; uniform sampler2D tS,uCaus; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q);
        ${kind ? 'float n=texture2D(uCaus,q*.23+vA.w*.3).g; float al=smoothstep(1.,.1,r+n*.4)*vA.x; vec3 c=mix(vec3(.004,.004,.006),vec3(.34,.30,.24)*(uAmb*3.+uLampK*.16),vA.y); vec3 T=exp(-uAbs*vD); gl_FragColor=vec4(mix(uAmb*.6,c,T),al);' : 'if(r>1.)discard; float e=pow(r,5.)*(1.-smoothstep(.93,1.,r)); float s=smoothstep(.34,.0,length(q-vec2(-.35,-.4))); vec3 c=(uAmb*2.2+uLampK*.35)*(e*1.4+s*1.6+.06)*vA.x+vec3(.08,.6,1.3)*vA.y*pow(1.-r,1.5)*3.; gl_FragColor=vec4(c*exp(-uAbs*vD),1.);'}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); this.pts.frustumCulled = false; this.pts.renderOrder = kind ? 7 : 8
  }
  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, life: number, r: number, g = 0) { const i = this.i; this.i = (i + 1) % this.n; const j = i * 3, k = i * 4, P = this.p, W = this.v, A = this.a; P[j] = x; P[j + 1] = y; P[j + 2] = z; W[j] = vx; W[j + 1] = vy; W[j + 2] = vz; A[k] = r; A[k + 1] = g; A[k + 2] = 0; A[k + 3] = size; this.live = true; this.life[i * 2] = this.life[i * 2 + 1] = life; this.base[i] = r; this.sz[i] = size }
  base = new Float32Array(1024); sz = new Float32Array(1024); /** 還有沒有活著的粒子；沒有就不算、不上傳、不畫 */ live = true
  update(dt: number) {
    if (!this.live) return; let any = false, lo = 1e9, hi = -1 /* 活著的（和剛消失的）在哪一段：只傳那一段 */
    for (let i = 0; i < this.n; i++) { const j = i * 3; if (this.life[i * 2] <= 0) { if (this.p[j + 1] !== -9999) { this.a[i * 4] = this.a[i * 4 + 1] = 0; this.p[j + 1] = -9999; if (i < lo) lo = i; hi = i } continue } any = true; if (i < lo) lo = i; hi = i; this.life[i * 2] -= dt; const k = this.life[i * 2] / this.life[i * 2 + 1]
      if (this.kind) { const d = Math.exp(-dt * .9); this.v[j] *= d; this.v[j + 1] *= d; this.v[j + 2] *= d; this.a[i * 4] = this.base[i] * Math.min(1, k * 1.4) * Math.min(1, (1 - k) * 8); this.a[i * 4 + 3] = this.sz[i] * (1 + (1 - k) * 2.6) }
      else { this.v[j] *= .98; this.v[j + 2] *= .98; if (this.a[i * 4 + 1] === 0) this.v[j + 1] += (2.6 - this.v[j + 1]) * dt * 2; this.a[i * 4] = this.base[i] * Math.min(1, k * 4); if (this.a[i * 4 + 1] > 0) this.a[i * 4 + 1] = k * k; this.p[j] += Math.sin(this.life[i * 2] * 9 + i) * dt * .35 }
      this.p[j] += this.v[j] * dt; this.p[j + 1] += this.v[j + 1] * dt; this.p[j + 2] += this.v[j + 2] * dt; if (this.p[j + 1] > -.2) this.life[i * 2] = 0 }
    this.live = any; this.pts.visible = any; if (hi >= 0) for (const k of ['position', 'a']) { const A = this.pts.geometry.attributes[k] as THREE.BufferAttribute; A.addUpdateRange(lo * A.itemSize, (hi - lo + 1) * A.itemSize); A.needsUpdate = true }
  }
}
/** 遠方的光：沉船紀錄器的閃光、熱泉的暖光。隔著海水先看到一團光，靠近就淡掉 */
export class Halo {
  pts: THREE.Points; px = { value: 1 }; /** 熱泉遠光的強弱，由遊戲依距離調 */ glow = { value: 0 }
  /** 把第 i 團光搬到別的位置 */
  put(i: number, p: THREE.Vector3) { const a = this.pts.geometry.attributes.position as THREE.BufferAttribute; a.setXYZ(i, p.x, p.y, p.z); a.needsUpdate = true }
  constructor(l: { p: THREE.Vector3; c: [number, number, number]; s: number; /** 0 緩慢搖曳、1 規律閃光、2 只有遠處看得到的一大片、3 遠處的熱泉橘光（越近越亮） */ k: number }[]) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(l.flatMap((q) => q.p.toArray()), 3)); g.setAttribute('c', new THREE.Float32BufferAttribute(l.flatMap((q) => q.c), 3)); g.setAttribute('a', new THREE.Float32BufferAttribute(l.flatMap((q) => [q.s, q.k]), 2))
    this.pts = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uPx: this.px, uGlow: this.glow } as any, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec3 c; attribute vec2 a; varying vec3 vC; uniform float uTime,uPx,uGlow; void main(){ vec4 m=viewMatrix*vec4(position,1.); float d=length(m.xyz); float f=a.y>1.5? (a.y>2.5? uGlow:1.)*(.85+.15*sin(uTime*.9)) : a.y>.5? exp(-fract(uTime/1.6)*4.)*1.5+.10 : .72+.28*sin(uTime*1.1+position.x)*sin(uTime*2.3+position.z); vC=c*f*exp(-d*.013)*(a.y>1.5? smoothstep(a.y>2.5?14.:56.,a.y>2.5?40.:92.,d):smoothstep(7.,26.,d))*(1.-smoothstep(125.,175.,d)); gl_Position=projectionMatrix*m; gl_PointSize=min(uPx*a.x*620./max(-m.z,1.),700.); }',
      fragmentShader: 'varying vec3 vC; void main(){ float r=length(gl_PointCoord*2.-1.); if(r>1.) discard; float k=(exp(-r*r*4.6)-.01)*(1.-r*r)*.62; gl_FragColor=vec4(vC*k,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); this.pts.frustumCulled = false; this.pts.renderOrder = 9
  }
}
const R = () => Math.random() * 2 - 1, O = V()
export class Fx {
  bub: Pool; puff: Pool; group = new THREE.Group()
  constructor(tex: THREE.Texture, q: number) { this.bub = new Pool(Math.round(420 * q), 0, tex); this.puff = new Pool(Math.round(110 * q), 1, tex); this.group.add(this.puff.pts, this.bub.pts) }
  bubbles(p: THREE.Vector3, n: number, spread = .3, size = .05, v = O) { for (let i = 0; i < n; i++) this.bub.emit(p.x + R() * spread, p.y + R() * spread, p.z + R() * spread, v.x + R() * .8, v.y + Math.random() * 1.5, v.z + R() * .8, size * (.4 + Math.random() * 1.2), 1.6 + Math.random() * 2.4, .8) }
  sparks(p: THREE.Vector3, n: number, spread: number, v = O) { for (let i = 0; i < n; i++) this.bub.emit(p.x + R() * spread, p.y + R() * spread, p.z + R() * spread, v.x + R() * .7, v.y + R() * .7, v.z + R() * .7, .05 + Math.random() * .10, .8 + Math.random() * 1.2, .02, 1) }
  silt(p: THREE.Vector3, n: number, spread = .6, size = .9, falling = false) { for (let i = 0; i < n; i++) this.puff.emit(p.x + R() * spread, p.y + Math.random() * spread * .6, p.z + R() * spread, R() * 1.2, falling ? -1.5-Math.random() : Math.random() * 1.2, R() * 1.2, size * (.6 + Math.random() * .8), 2.4 + Math.random() * 2, .42, 1) }
  ink(p: THREE.Vector3, n: number) { for (let i = 0; i < n; i++) this.puff.emit(p.x + R() * 1.4, p.y + R() * 1.4, p.z + R() * 1.4, R() * 2.6, R() * 2, R() * 2.6, 1.5 + Math.random() * 1.6, 5 + Math.random() * 4, .8, .001) }
  /** 水刀：細長的一束氣泡 */
  jet(p: THREE.Vector3, d: THREE.Vector3, l: number) { for (let i = 0; i < 5; i++) { const k = Math.random() * l * .5, v = 11 + Math.random() * 5; this.bub.emit(p.x + d.x * k + R() * .04, p.y + d.y * k + R() * .04, p.z + d.z * k + R() * .04, d.x * v + R() * .7, d.y * v + R() * .7, d.z * v + R() * .7, .05 + Math.random() * .05, .16 + l * .035, .9) } }
  clear() { this.bub.life.fill(0); this.puff.life.fill(0); this.bub.live = this.puff.live = true; this.update(0, 1) }
  update(dt: number, px: number) { this.advance(this.bub, dt, px); this.advance(this.puff, dt, px) }
  private advance(k: Pool, dt: number, px: number) { (k.pts.material as THREE.ShaderMaterial).uniforms.uPx.value = px; k.update(dt) }
}

/** 鏡頭切過水面的那一瞬間：起伏的水線、浪花，和鏡頭上往下滑的水珠。直接畫在畫面上，不靠後製，最低畫質也有；平常不畫 */
export class WaterLine {
  mesh: THREE.Mesh; private u: Record<string, THREE.IUniform>; private life = 0; private was = 0
  constructor() {
    const pos: number[] = [], d: number[] = [], id: number[] = [], N = 72
    for (let i = 0; i <= N; i++) for (const v of [0, 1]) { pos.push(-1.06 + 2.12 * i / N, v, 0); d.push(0, 0, 0, 0) }
    for (let i = 0; i < N; i++) { const a = i * 2; id.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) }
    for (let i = 0; i < 30; i++) { const a = pos.length / 3, x = Math.random() * 2 - 1, y = Math.random() * 1.7 - .6, s = .010 + Math.pow(Math.random(), 3) * .045, k = Math.random(); for (const [cx, cy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { pos.push(cx, cy, 1); d.push(x, y, s, k) } id.push(a, a + 1, a + 2, a + 2, a + 1, a + 3) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('d', new THREE.Float32BufferAttribute(d, 4)); g.setIndex(id)
    this.u = { a: { value: 9 }, asp: { value: 2 }, tm: { value: 0 }, lf: { value: 0 }, wc: { value: new THREE.Color(.02, .3, .4) } }
    const m = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u,
      vertexShader: `attribute vec4 d; uniform float a,asp,tm,lf; varying vec3 q; varying float al;
        void main(){ if(position.z<.5){ float x=position.x, w=.042*sin(x*2.6+tm*2.3)+.024*sin(x*6.3-tm*3.6)+.011*sin(x*14.+tm*5.4); q=vec3(x*asp,position.y,0.); al=1.; gl_Position=vec4(x,a+w+mix(-.24-.04*sin(x*3.7-tm*2.),.125,position.y),0.,1.); }
          else { float t=1.-lf, s=d.z*(.8+.3*sin(d.w*40.)), run=step(.55,d.w)*t*t*(.5+d.w*1.6); q=vec3(position.xy,1.); al=lf*step(.001,lf)*smoothstep(0.,.12,t+.06); vec2 c=vec2(d.x+sin(t*9.+d.w*30.)*.006*run*4.,d.y-run); gl_Position=vec4(c+position.xy*vec2(s/asp,s*(1.+run*.7)),0.,1.); } }`,
      fragmentShader: `uniform float tm; uniform vec3 wc; varying vec3 q; varying float al;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ if(q.z<.5){ float v=q.y, k=n(vec2(q.x*9.+tm*.6,v*7.-tm*1.8))*.6+n(vec2(q.x*26.-tm,v*19.-tm*3.))*.4, crest=smoothstep(.70,.86,v+(k-.5)*.42), under=smoothstep(.30,.68,v)*(1.-crest);
            vec3 c=mix(wc*1.5,wc*.62,under); c=mix(c,vec3(.80,.90,.93),crest*(.62+.38*k)); c+=vec3(.5,.62,.64)*smoothstep(.70,.86,k)*smoothstep(.12,.5,v)*(1.-crest)*.8;
            gl_FragColor=vec4(c,smoothstep(0.,.34,v+(k-.5)*.18)*(1.-smoothstep(.93,1.,v+(k-.5)*.12))); }
          else { float r=length(q.xy); if(r>1.) discard; float e=smoothstep(.45,1.,r); vec3 c=mix(vec3(.55,.74,.80),vec3(.03,.13,.17),smoothstep(-.7,.8,q.y)); c+=vec3(1.)*smoothstep(.34,.10,length(q.xy-vec2(-.32,.42))); gl_FragColor=vec4(c,al*(.22+.5*e)*smoothstep(1.,.86,r)+al*.6*smoothstep(.34,.10,length(q.xy-vec2(-.32,.42)))); }
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 9999; this.mesh.visible = false
  }
  /** h：水面比鏡頭高多少。水線離開畫面、水珠滑完就不畫 */
  update(dt: number, cam: THREE.PerspectiveCamera, h: number, c: THREE.Color, on: boolean) {
    const e = cam.matrixWorld.elements, D = .082, y = (h + e[9] * D) / (Math.max(.2, e[5]) * D * Math.tan(cam.fov * Math.PI / 360)), show = on && y > -1.3 && y < 1.3, sd = h > 0 ? 1 : -1
    if (show && (this.was !== sd || this.life <= 0)) this.life = 1; this.was = show ? sd : 0; this.life = Math.max(0, this.life - dt / 1.5); this.mesh.visible = show || this.life > 0
    this.u.a.value = show ? y : 9; this.u.asp.value = cam.aspect; this.u.tm.value += dt; this.u.lf.value = this.life; (this.u.wc.value as THREE.Color).copy(c)
  }
}
