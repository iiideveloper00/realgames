// 費洛蒙路線：一串會消散的節點。越多蟻走越濃；連到巢口的路線會有工蟻自動沿著走。
import * as THREE from 'three'
import { V, clamp, hyp } from '../core/math'
import { NEST } from '../world/layout'
import { U } from '../world/materials'
import { SOLID } from '../world/sdf'
import { send } from '../render/batch'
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
  private sent = 0; /** 這一次按住已經畫到家了，放手之前不再畫新的 */ private home = false
  cancelStroke() {
    if (!this.cur) return
    this.list = this.list.filter(t => t !== this.cur)
    this.cur = null
    this.g.audio.loop('phero', false)
  }
  clear() { if (this.cur) this.g.audio.loop('phero', false); this.list = []; this.cur = null }
  update(dt: number) {
    const pl = this.g.player, b = pl.b, hold = (this.g.input.phero || this.g.input.helpTrail) && this.g.input.enabled && !pl.dead, air = b.fly || pl.held > 0, on = hold && !air
    if (!hold) this.home = false; if (on && !this.home) {
      if (!this.cur) { this.cur = { id: this.id++, nodes: [], rec: true, linked: false, used: 0 }; this.list.push(this.cur); if (this.list.length > 4) this.list.shift(); this.g.audio.loop('phero', true) }
      const t = this.cur, l = t.nodes[t.nodes.length - 1]
      if (!pl.swim && (!l || l.p.distanceTo(b.c) > STEP + 1.4)) { if (t.nodes.length < 170) t.nodes.push({ p: b.c.clone().addScaledVector(b.n, -1.4), n: b.n.clone(), s: 0.15, mode: pl.mode }) }
      if (t.nodes.length > 8 && hyp(b.c.x - NEST.x, b.c.z - NEST.z) < 24 && hyp(t.nodes[0].p.x - NEST.x, t.nodes[0].p.z - NEST.z) > 60) { this.home = true; this.finish(t); this.cur = null; this.g.audio.loop('phero', false) } /* 一路畫到巢口：不用等放手，這條路就算好了 */
    } else if (this.cur && !(hold && air)) { this.finish(this.cur); this.cur = null; this.g.audio.loop('phero', false) }
    if (!this.list.length && !this.sent) return
    let k = 0; const P = this.aP.array as Float32Array, N = this.aN.array as Float32Array
    for (const t of this.list) { let dead = 0; for (const n of t.nodes) { if (t.rec && n.s < 1.1) n.s += dt * 1.5; n.s -= t.rec ? 0 : dt / this.life; if (n.s <= 0.02) dead++; else if (k < MAX) { P[k * 4] = n.p.x; P[k * 4 + 1] = n.p.y; P[k * 4 + 2] = n.p.z; P[k * 4 + 3] = n.s; N[k * 3] = n.n.x; N[k * 3 + 1] = n.n.y; N[k * 3 + 2] = n.n.z; k++ } } if (!t.rec && dead > 1) t.linked = false; t.used = dead }
    for (let i = this.list.length - 1; i >= 0; i--) { const t = this.list[i]; if (!t.rec && !(t.nodes.length > 1 && t.used < t.nodes.length * 0.5)) this.list.splice(i, 1) } this.mist.count = this.disc.count = k; this.mist.visible = this.disc.visible = k > 0; send(this.aP, k); if (k !== this.sent || this.cur || k < this.sent) send(this.aN, k); this.sent = k
  }
  private finish(t: Trail) {
    t.rec = false; if (t.nodes.length < 3) { this.g.coach.miss() /* 點一下就放開：沒畫到 */; this.list = this.list.filter((x) => x !== t); return }
    // 接上前一條沒畫完的路線
    for (const o of this.list) if (o !== t && !o.rec && !o.linked) {
      const a = o.nodes[o.nodes.length - 1].p, b = t.nodes[0].p, c = o.nodes[0].p, e = t.nodes[t.nodes.length - 1].p
      const d = [a.distanceTo(b), c.distanceTo(b), a.distanceTo(e), c.distanceTo(e)], best = Math.min(...d)
      if (best >= 55) continue
      const pair = d.indexOf(best)
      t.nodes = [...(pair & 1 ? o.nodes.slice().reverse() : o.nodes), ...(pair & 2 ? t.nodes.reverse() : t.nodes)]
      this.list = this.list.filter((x) => x !== o)
      break
    }
    const d = (n: Node) => hyp(n.p.x - NEST.x, n.p.z - NEST.z), a = d(t.nodes[0]), z = d(t.nodes[t.nodes.length - 1]); if (z < a) t.nodes.reverse(); t.linked = Math.min(a, z) < LINK
    this.g.onTrail(t)
  }
  /** 畫到一半、還沒連到家的那一條：斷在哪裡（離 p 遠的那一端） */
  loose(p: THREE.Vector3, r = 60) { for (const t of this.list) if (!t.rec && !t.linked && t.nodes.length > 2 && this.nearest(t, p).d < r) { const a = t.nodes[0].p, b = t.nodes[t.nodes.length - 1].p; return hyp(a.x - NEST.x, a.z - NEST.z) < hyp(b.x - NEST.x, b.z - NEST.z) ? a : b } return null }
  /** 從 p 最近的節點 */
  nearest(t: Trail, p: THREE.Vector3, out = { i: 0, d: 0 }) { let b = 0, bd = 1e9; const N = t.nodes; for (let i = 0; i < N.length; i++) { const d = N[i].p.distanceToSquared(p); if (d < bd) { bd = d; b = i } } out.i = b; out.d = Math.sqrt(bd); return out }
  tread(n: Node) { n.s = clamp(n.s + 0.035, 0, 1.7) }
  /** 選一條連到巢口、最濃的路線 */
  pick() { let n = 0; for (const t of this.list) if (t.linked && !t.rec) n++
    if (n) { let k = Math.floor(Math.random() * n); for (const t of this.list) if (t.linked && !t.rec && !k--) return t }
    return null }
}
export { SOLID, V }
