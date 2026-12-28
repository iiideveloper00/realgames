import * as THREE from 'three'
import { U } from './shared'

/** 雪痕：所有足跡存在環形緩衝，視窗內即時蓋印到貼圖；走遠再回來時整批重畫，所以腳印真的會留著。 */
const MAX = 9000, F = 8
export const enum Print { Paw, Hoof, Bear, Plow, Pit }
export class Trail {
  rt: THREE.WebGLRenderTarget; size: number; private data = new Float32Array(MAX * F); private n = 0; private head = 0; private pending = new Int32Array(128); private np = 0; /** 還沒送進顯卡的有幾筆 */ private late = 0
  private scene = new THREE.Scene(); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2); private full: THREE.Mesh; private inc: THREE.Mesh; private gFull: THREE.InstancedBufferGeometry; private gInc: THREE.InstancedBufferGeometry; private incData = new Float32Array(128 * F); private center = new THREE.Vector2(1e9, 1e9); private lastFull = 0; private lastInc = 0
  uni = { uTrail: { value: null as THREE.Texture | null }, uTrailC: { value: new THREE.Vector4(0, 0, 1, 1) } }     // 中心 xz、1/邊長、紋素
  private life = { value: 900 }
  constructor(res: number, size: number) {
    this.size = size; this.rt = new THREE.WebGLRenderTarget(res, res, { format: THREE.RGFormat, depthBuffer: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true }); this.uni.uTrail.value = this.rt.texture; this.uni.uTrailC.value.set(0, 0, 1 / size, 1 / res)
    const mk = (arr: Float32Array) => {
      const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3])
      const ib = new THREE.InstancedInterleavedBuffer(arr, F); ib.setUsage(THREE.DynamicDrawUsage); g.setAttribute('a', new THREE.InterleavedBufferAttribute(ib, 4, 0)); g.setAttribute('b', new THREE.InterleavedBufferAttribute(ib, 4, 4)); g.instanceCount = 0; return g
    }
    this.gFull = mk(this.data); this.gInc = mk(this.incData)
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...this.uni, uNow: U.uTime, uLife: this.life, uNoise: U.uNoise } as any, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true,
      vertexShader: `attribute vec4 a, b; uniform vec4 uTrailC; uniform float uNow, uLife; varying vec2 q; varying vec3 k; 
        void main(){ float f = clamp(1. - (uNow - b.z) / uLife, 0., 1.); q = position.xy; k = vec3(b.x, b.y * f, a.w); float s = sin(a.z), c = cos(a.z); vec2 o = position.xy * a.w * vec2(1., b.w); vec2 w = a.xy + vec2(o.x * c + o.y * s, -o.x * s + o.y * c); 
          vec2 p = (w - uTrailC.xy) * uTrailC.z * 2.; gl_Position = f <= 0. ? vec4(9.) : vec4(p, 0., 1.); }`,
      // q.y 朝前。R 凹陷深度、G 翻起的雪緣
      fragmentShader: `varying vec2 q; varying vec3 k; uniform sampler2D uNoise;
        float el(vec2 p, vec2 c, vec2 r){ return 1. - smoothstep(.70, 1.12, length((p - c) / r)); }
        void main(){ float d = 0., rim = 0.; vec2 p = q; int t = int(k.x + .5);
          if (t == 0) { d = max(el(p, vec2(0., -.34), vec2(.40, .30)), max(max(el(p, vec2(-.47, .10), vec2(.19, .27)), el(p, vec2(.47, .10), vec2(.19, .27))), max(el(p, vec2(-.19, .42), vec2(.18, .28)), el(p, vec2(.19, .42), vec2(.18, .28)))));
            d = max(d, .62 * (1. - smoothstep(.45, .95, length(p * vec2(1.05, .95))))); rim = (1. - smoothstep(.0, .24, abs(length(p) - .82))); }
          else if (t == 1) { float x = abs(p.x); d = el(vec2(x, p.y), vec2(.27, .05 - x * .1), vec2(.24, .66)); d = max(d, .55 * (1. - smoothstep(.5, .95, length(p * vec2(1.2, .9))))); d = max(d, .5 * el(p, vec2(0., -.75), vec2(.12, .35))); rim = 1. - smoothstep(0., .22, abs(length(p) - .85)); }
          else if (t == 2) { d = max(el(p, vec2(0., -.25), vec2(.62, .52)), max(el(p, vec2(0., .52), vec2(.17, .20)), max(max(el(p, vec2(-.34, .46), vec2(.16, .20)), el(p, vec2(.34, .46), vec2(.16, .20))), max(el(p, vec2(-.60, .32), vec2(.15, .19)), el(p, vec2(.60, .32), vec2(.15, .19)))))); rim = 1. - smoothstep(0., .18, abs(length(p) - .88)); }
          else if (t == 3) { float n = texture2D(uNoise, gl_FragCoord.xy * .013).r; d = (1. - smoothstep(.35, .85, abs(p.x) + (n - .5) * .5)) * (1. - smoothstep(.7, 1., abs(p.y))); rim = (1. - smoothstep(.0, .26, abs(abs(p.x) - .80))) * (1. - smoothstep(.6, 1., abs(p.y))) * (.5 + n); }
          else { float n = texture2D(uNoise, gl_FragCoord.xy * .01).r; float r = length(p) + (n - .5) * .35; d = 1. - smoothstep(.45, .85, r); rim = 1. - smoothstep(0., .2, abs(r - .85)); }
          gl_FragColor = vec4(d * k.y, rim * k.y * .8, 0., 1.); }`,
    })
    this.full = new THREE.Mesh(this.gFull, mat); this.inc = new THREE.Mesh(this.gInc, mat); this.full.frustumCulled = this.inc.frustumCulled = false; this.scene.add(this.full, this.inc)
  }
  /** r 半寬（公尺）、depth 0–1（1＝0.5 m） */
  /** 先在離屏貼圖畫過整批和增量腳印，正式場景會清空重畫。 */
  prime(r: THREE.WebGLRenderer) {
    this.stamp(0, 0, 0, .2, Print.Paw, 0)
    this.update(r, 0, 0, 0)
    this.lastInc = -1
    this.stamp(0, 0, 0, .2, Print.Paw, 0)
    this.update(r, 0, 0, 0)
    this.clear()
  }
  private route = new Set<number>()
  private firstStamp = 0
  private overwritten = false
  get routeExpired() { return this.overwritten || !this.route.size || U.uTime.value - this.firstStamp >= this.life.value }
  clearRoute() {
    this.overwritten = false
    if (!this.route.size) return
    // Set 按蓋印順序走，跨過環形緩衝尾端時另開一段。
    const b = (this.gFull.attributes.a as THREE.InterleavedBufferAttribute).data
    let start = -1, last = -1
    for (const i of this.route) {
      if (start < 0 || i !== last + 1) {
        if (start >= 0) b.addUpdateRange(start * F, (last - start + 1) * F)
        start = i
      }
      this.data[i * F + 5] = 0
      last = i
    }
    b.addUpdateRange(start * F, (last - start + 1) * F)
    b.needsUpdate = true
    this.route.clear()
    this.center.set(1e9, 1e9) // 已蓋到貼圖的也要撤回，下一格重畫其餘動物的腳印。
  }
  stamp(x: number, z: number, yaw: number, r: number, type: Print, depth: number, aspect = 1, route = false) {
    if (route) {
      if (!this.route.size) this.firstStamp = U.uTime.value
      this.route.add(this.head)
    } else if (this.route.delete(this.head)) this.overwritten = true
    const o = this.head * F; const D = this.data; D[o] = x; D[o + 1] = z; D[o + 2] = yaw; D[o + 3] = r; D[o + 4] = type; D[o + 5] = depth; D[o + 6] = U.uTime.value; D[o + 7] = aspect; this.late = Math.min(MAX, this.late + 1); if (this.np < 128) this.pending[this.np++] = this.head; this.head = (this.head + 1) % MAX; this.n = Math.min(MAX, this.n + 1)
  }
  clear() { this.route.clear(); this.overwritten = false; this.n = this.head = this.late = this.np = 0; this.center.set(1e9, 1e9) }
  update(r: THREE.WebGLRenderer, fx: number, fz: number, storm: number) {
    const now = U.uTime.value; this.life.value = 1500 - storm * 1390; const snap = 8, cx = Math.round(fx / snap) * snap, cz = Math.round(fz / snap) * snap
    const moved = cx !== this.center.x || cz !== this.center.y; const old = r.getRenderTarget(), ac = r.autoClear
    const full = moved || now - this.lastFull > (storm > .3 ? 6 : 40)
    if (!full && !(this.np && (Math.abs(now - this.lastInc) > .03 || this.np > 96))) return
    if (full) {
      this.center.set(cx, cz); this.uni.uTrailC.value.x = cx; this.uni.uTrailC.value.y = cz; this.lastFull = now
      if (this.late) { const b = (this.gFull.attributes.a as THREE.InterleavedBufferAttribute).data, s = (this.head - this.late + MAX) % MAX, k = Math.min(this.late, MAX - s); b.addUpdateRange(s * F, k * F); if (k < this.late) b.addUpdateRange(0, (this.late - k) * F); b.needsUpdate = true; this.late = 0 } this.gFull.instanceCount = this.n; this.full.visible = true; this.inc.visible = false
      r.setRenderTarget(this.rt); r.setClearColor(0, 1); r.autoClear = true; r.render(this.scene, this.cam); this.np = 0
    } else {   // 一秒最多蓋 30 批：每批都要把整張圖的縮小版重算一次
      this.lastInc = now
      for (let i = 0; i < this.np; i++) { const p = this.pending[i] * F; for (let k = 0; k < F; k++) this.incData[i * F + k] = this.data[p + k] } const b = (this.gInc.attributes.a as THREE.InterleavedBufferAttribute).data; b.addUpdateRange(0, this.np * F); b.needsUpdate = true; this.gInc.instanceCount = this.np; this.full.visible = false; this.inc.visible = true
      r.setRenderTarget(this.rt); r.autoClear = false; r.render(this.scene, this.cam); this.np = 0
    }
    r.autoClear = ac; r.setRenderTarget(old)
  }
}
