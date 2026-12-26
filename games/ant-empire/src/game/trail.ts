// 費洛蒙路線：一串會消散的節點。越多蟻走越濃；連到巢口的路線會有工蟻自動沿著走。
import * as THREE from 'three'
import { V, clamp } from '../core/math'
import { NEST } from '../world/layout'
import { U } from '../world/materials'
import { SOLID } from '../world/sdf'
import type { Game } from './game'

export interface Node { p: THREE.Vector3; n: THREE.Vector3; s: number; mode: number }
export interface Trail { id: number; nodes: Node[]; rec: boolean; linked: boolean; used: number }
const MAX = 520, STEP = 4.2, LINK = 46
export class Trails {
  list: Trail[] = []; cur: Trail | null = null; private id = 1; life = 95; private mist: THREE.InstancedMesh; private disc: THREE.InstancedMesh; private aP: THREE.InstancedBufferAttribute; private aN: THREE.InstancedBufferAttribute
  constructor(private g: Game) {
    const mk = (flat: boolean) => {
      const geo = new THREE.PlaneGeometry(1, 1), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uTime: U.uTime },
        vertexShader: `attribute vec4 aP; attribute vec3 aN; varying vec2 vU; varying float vS; varying float vR; uniform float uTime; void main(){ vU=position.xy*2.; vS=aP.w; float sd=fract(sin(dot(aP.xz,vec2(12.98,78.2)))*43758.5); vR=sd; vec3 p;
          ${flat ? 'vec3 t=normalize(cross(aN,vec3(.3,.1,.9))), b=cross(aN,t); float r=2.9+sd*1.2; p=aP.xyz+(t*position.x+b*position.y)*2.*r+aN*(.22+sd*.1);' : 'float k=fract(uTime*.22+sd); float r=(1.2+k*3.2); vec3 c=aP.xyz+aN*(1.+k*7.)+vec3(sin(uTime+sd*40.),0.,cos(uTime*.8+sd*30.))*k*1.8; vS*=sin(k*3.14)*.55; vec4 v=viewMatrix*vec4(c,1.); v.xy+=position.xy*2.*r; gl_Position=projectionMatrix*v; return;'}
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
        fragmentShader: `varying vec2 vU; varying float vS; varying float vR; uniform float uTime; void main(){ float d=dot(vU,vU); if(d>1.||vS<=0.) discard; float a=pow(1.-d,1.7)*clamp(vS,0.,1.6); a*=.82+.18*sin(uTime*2.4+vR*30.); vec3 c=mix(vec3(1.,.55,.16),vec3(1.,.86,.42),clamp(vS*.6,0.,1.)); gl_FragColor=vec4(c*a*${flat ? '.62' : '.4'},a*.16); }` })
      const im = new THREE.InstancedMesh(geo, m, MAX); im.frustumCulled = false; im.count = 0; im.renderOrder = 20; geo.setAttribute('aP', this.aP); geo.setAttribute('aN', this.aN); g.engine.scene.add(im); return im
    }
    this.aP = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); this.aN = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3); this.disc = mk(true); this.mist = mk(false)
  }
  clear() { this.list = []; this.cur = null }
  update(dt: number) {
    const pl = this.g.player, b = pl.b, hold = this.g.input.phero && this.g.input.enabled && !pl.dead, air = b.fly || pl.held > 0, on = hold && !air
    if (on) {
      if (!this.cur) { this.cur = { id: this.id++, nodes: [], rec: true, linked: false, used: 0 }; this.list.push(this.cur); if (this.list.length > 4) this.list.shift(); this.g.audio.loop('phero', true) }
      const t = this.cur, l = t.nodes[t.nodes.length - 1]
      if (!pl.swim && (!l || l.p.distanceTo(b.c) > STEP + 1.4)) { if (t.nodes.length < 170) t.nodes.push({ p: b.c.clone().addScaledVector(b.n, -1.4), n: b.n.clone(), s: 0.15, mode: pl.mode }) }
    } else if (this.cur && !(hold && air)) { this.finish(this.cur); this.cur = null; this.g.audio.loop('phero', false) }
    let k = 0; const P = this.aP.array as Float32Array, N = this.aN.array as Float32Array
    for (const t of this.list) { let dead = 0; for (const n of t.nodes) { if (t.rec && n.s < 1.1) n.s += dt * 1.5; n.s -= t.rec ? 0 : dt / this.life; if (n.s <= 0.02) dead++; else if (k < MAX) { P[k * 4] = n.p.x; P[k * 4 + 1] = n.p.y; P[k * 4 + 2] = n.p.z; P[k * 4 + 3] = n.s; N[k * 3] = n.n.x; N[k * 3 + 1] = n.n.y; N[k * 3 + 2] = n.n.z; k++ } } if (!t.rec && dead > 1) t.linked = false; t.used = dead }
    this.list = this.list.filter((t) => t.rec || (t.nodes.length > 1 && t.used < t.nodes.length * 0.5)); this.mist.count = this.disc.count = k; this.aP.needsUpdate = this.aN.needsUpdate = true
  }
  private finish(t: Trail) {
    t.rec = false; if (t.nodes.length < 3) { this.list = this.list.filter((x) => x !== t); return }
    // 接上前一條沒畫完的路線
    for (const o of this.list) if (o !== t && !o.rec && !o.linked) { const a = o.nodes[o.nodes.length - 1], b = t.nodes[0], c = o.nodes[0], e = t.nodes[t.nodes.length - 1]; if (a.p.distanceTo(b.p) < 55) { t.nodes = [...o.nodes, ...t.nodes]; this.list = this.list.filter((x) => x !== o); break } if (c.p.distanceTo(e.p) < 55) { t.nodes = [...t.nodes, ...o.nodes]; this.list = this.list.filter((x) => x !== o); break } }
    const d = (n: Node) => Math.hypot(n.p.x - NEST.x, n.p.z - NEST.z), a = d(t.nodes[0]), z = d(t.nodes[t.nodes.length - 1]); if (z < a) t.nodes.reverse(); t.linked = Math.min(a, z) < LINK
    this.g.onTrail(t)
  }
  /** 從 p 最近的節點 */
  nearest(t: Trail, p: THREE.Vector3) { let b = 0, bd = 1e9; t.nodes.forEach((n, i) => { const d = n.p.distanceToSquared(p); if (d < bd) { bd = d; b = i } }); return { i: b, d: Math.sqrt(bd) } }
  tread(n: Node) { n.s = clamp(n.s + 0.035, 0, 1.7) }
  /** 選一條連到巢口、最濃的路線 */
  pick() { const l = this.list.filter((t) => t.linked && !t.rec); return l.length ? l[Math.floor(Math.random() * l.length)] : null }
}
export { SOLID, V }
