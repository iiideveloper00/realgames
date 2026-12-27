/** 沿路的生活：揮手的小孩、吃草的水牛、跟火車賽跑的腳踏車。離火車近才出現，不影響行車 */
import * as THREE from 'three'
import { Animal, has, Person, still } from './creatures.ts'
import { Kit } from './kit.ts'
import { A } from './route.ts'
import { clamp, damp, lerp, rng, hy } from './util.ts'
import type { World } from './world.ts'
/** 平地段：里程、離軌道多遠（＋右 −左） */
const KIDS: [number, number, number][] = [[212, -4.8, 3], [330, 4.8, 2], [585, -4.7, 3], [930, 4.8, 3], [1330, -4.8, 2]], COWS: [number, number, number][] = [[262, -13, 2], [486, 14, 3], [1010, -14, 3], [1240, 13, 2]], BR = [646, 688], BX = 7.2
type Kid = { p: Person, y: number, ph: number }
type Spot = { c: THREE.Vector3, g: THREE.Object3D[], kids: Kid[], cows: Animal[], on: boolean, joy: number, done: boolean, make: (q: Spot) => void }
export class Side {
  spots: Spot[] = []; on = false; private bike: { g: THREE.Group, w: THREE.Object3D[], p: Person, s: number, v: number, on: boolean } | null = null; private way?: THREE.Object3D; private n = 0
  constructor(private w: World) {
    const at = (s: number, x: number) => { const q = w.at(A, s, x); q.y = w.hf.height(q.x, q.z); return q }, spot = (s: number, x: number, make: (q: Spot) => void) => this.spots.push({ c: at(s, x), g: [], kids: [], cows: [], on: false, joy: 0, done: false, make })
    KIDS.forEach(([s, x, n], k) => spot(s, x, q => { const R = rng(s); for (let i = 0; i < n; i++) { const p = new Person((k + i) % 3), P = at(s + i * 1.15 + R() * .5, x + (R() - .5) * 1.1), f = .6 + R() * .16; p.g.scale.setScalar(f); p.rig.b.head.scale.setScalar(1.32); /* 小孩的頭比較大 */ p.g.position.copy(P); p.rig.slow = true; q.kids.push({ p, y: P.y, ph: R() * 6 }); q.g.push(p.g) } }))
    COWS.forEach(([s, x, n]) => spot(s, x, q => { const R = rng(s), h = (a: number, b: number) => w.hf.height(a, b); for (let i = 0; i < n; i++) { const a = new Animal('buffalo', h), P = at(s + i * 4.2 + R() * 2, x + Math.sign(x) * R() * 5); a.rig.slow = true; a.x = P.x; a.z = P.z; a.dir = R() * 6.28; a.t = R() * 9; if (i === n - 1) a.g.scale.setScalar(.62); /* 小牛 */ q.cows.push(a); q.g.push(a.g); if (i === 0) { const e = still('egret'); e.position.set(0, 1.42, .12); e.rotation.y = .6; a.g.add(e) } } }))
  }
  /** 腳踏車道與過溪的小木橋 */
  path() {
    if (this.way) return;    const k = new Kit(), w = this.w, q = k.buf('plaster'), P = new THREE.Vector3(); let po = -1; for (let s = 520; s <= 742; s += 2) { const o = q.p.length / 3; for (const e of [-.75, .75]) { P.copy(w.at(A, s, BX + e)); P.y = this.y(s) + .05; q.p.push(P.x, P.y, P.z); q.n.push(0, 1, 0); q.u.push(e, s * .3); q.c.push(.3, .24, .17) } if (po >= 0 && !(s > BR[0] + 2 && s <= BR[1])) q.i.push(po, po + 1, o, po + 1, o + 1, o); po = o }
    for (let s = BR[0]; s < BR[1]; s += 1) { const a = w.at(A, s, BX), y = this.y(s); k.at(a.x, y, a.z, () => { const c = .8 + ((s * 37) % 10) * .03; k.tint(.62 * c, .46 * c, .32 * c); for (const z of [0, .5]) k.box('wood', 0, 0, z, 1.9, .07, .44, 0); k.tint(.42, .3, .21); for (const e of [-.92, .92]) { k.box('wood', e, .95, .25, .07, .07, 1.04, 0); k.box('wood', e, .55, .25, .05, .06, 1.04, 0); if ((s - BR[0]) % 2 === 0) k.box('wood', e, .45, 0, .08, 1.02, .08, 0); k.box('timber', e * .8, -.16, .25, .16, .24, 1.04, 0) } if ((s - BR[0]) % 7 === 3) { const h = y - w.hf.height(a.x, a.z) + .6; for (const e of [-.75, .75]) k.box('timber', e, -h / 2 - .2, 0, .2, h, .2, 0) } }, -A.at(A.th, s)) }
    this.way = k.build(w.tr.M); this.way.visible = false; w.sc.add(this.way)
  }
  /** 車道高度：貼著地面，過溪時走橋面 */
  private y(s: number) { const h = (q: number) => { const a = this.w.at(A, q, BX); return this.w.hf.height(a.x, a.z) }; if (s < BR[0] || s > BR[1]) return h(s); return lerp(h(BR[0]), h(BR[1]), (s - BR[0]) / (BR[1] - BR[0])) + Math.sin((s - BR[0]) / (BR[1] - BR[0]) * Math.PI) * .5 }
  rider() {
    if (this.bike) return;    const k = new Kit(), T = (r: number, t: number) => new THREE.TorusGeometry(r, t, 6, 26).rotateY(Math.PI / 2), M = this.w.tr.M, W = new Kit(); W.tint(.05); W.add('iron', T(.335, .02)); W.tint(.6); W.add('iron', T(.315, .008)); W.cylX('iron', 0, 0, 0, .03, .1, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; W.beam('iron', new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, Math.sin(a) * .31, Math.cos(a) * .31), .005, .005) }
    k.tint(.1, .24, .16); for (const L of [[[0, .34, -.02], [0, .82, .12]], [[0, .78, .1], [0, .86, -.42]], [[0, .34, -.02], [0, .78, -.42]], [[0, .34, -.02], [0, .335, .5]], [[0, .76, .1], [0, .335, .5]], [[0, .98, -.4], [0, .335, -.58]]]) k.pipe('paint', L, .018, 6, false); k.tint(.06); k.box('paint', 0, .92, .15, .15, .06, .26, .02); k.cylY('iron', 0, .86, .13, .013, .12, 6); k.tint(.5); k.pipe('iron', [[-.27, 1.03, -.3], [-.1, 1.05, -.4], [.1, 1.05, -.4], [.27, 1.03, -.3]], .012, 6); k.tint(.55, .4, .24); k.box('wood', 0, .74, .52, .32, .2, .36, .02); k.tint(.3); k.box('iron', 0, .63, .5, .14, .015, .42, 0)
    const g = new THREE.Group(), b = k.build(M), w0 = W.build(M), w1 = w0.clone(); w0.position.set(0, .335, -.58); w1.position.set(0, .335, .5); const p = new Person(3); p.g.scale.setScalar(1); p.ride = 0; g.add(b, w0, w1, p.g); g.visible = false; this.w.sc.add(g); this.bike = { g, w: [w0, w1], p, s: 0, v: 0, on: false }
  }
  /** 開始一趟：晚上和下雨天沒有人在外面 */
  set(day: boolean) { this.clear(); this.on = day; for (const q of this.spots) { q.done = false; q.joy = 0 } if (day) { this.path(); this.rider() } if (this.way) this.way.visible = true; if (this.bike) { this.bike.on = false; this.bike.g.visible = false; this.bike.s = 0 } }
  clear() { for (const q of this.spots) this.drop(q); this.on = false; if (this.bike) this.bike.g.visible = false }
  private drop(q: Spot) { if (!q.on) return; q.on = false; for (const o of q.g) { this.w.sc.remove(o); o.traverse(m => { if ((m as THREE.SkinnedMesh).isSkinnedMesh) (m as THREE.SkinnedMesh).skeleton.dispose() }) } q.g = []; q.kids = []; q.cows = [] }
  /** 首站附近會立即出現的骨架先建好、畫過，發車直接沿用。 */
  prepareStart() {
    const start = this.w.at(A, 128, 0), groups: THREE.Object3D[] = []
    for (const q of this.spots) if (hy(q.c.x - start.x, q.c.z - start.z) < 155) {
      if (!q.g.length) q.make(q)
      for (const a of q.cows) a.update(0)
      groups.push(...q.g)
    }
    return groups
  }
  /** 暖車用：每種先給一份 */
  sample() { return [new Animal('buffalo', () => 0).g, still('egret')] }
  update(dt: number, whistle: number, s: number, onA: boolean, cheer: () => void) {
    if (!this.on) return; const L = this.w.train.loco.m.elements, x = L[12], z = L[14]; let one = true; this.n++
    for (const q of this.spots) {
      const d = hy(q.c.x - x, q.c.z - z); if (!q.on) { if (d < 135 && one && has('buffalo')) { one = false; q.on = true; if (!q.g.length) q.make(q); for (const o of q.g) { this.w.sc.add(o) } } continue } if (d > 170) { this.drop(q); continue }
      if (whistle > .3 && d < 110 && !q.done && q.kids.length) { q.done = true; q.joy = 5; cheer() } q.joy = Math.max(0, q.joy - dt); /* 遠的隔幾格才動一次，省力氣 */ const nth = d > 75 ? 4 : d > 36 ? 2 : 1; if ((this.n + this.spots.indexOf(q)) % nth) continue; const dq = dt * nth
      for (const k of q.kids) { const g = k.p.g, e = Math.atan2(x - g.position.x, -(z - g.position.z)) - k.p.dir; k.p.dir += clamp(Math.atan2(Math.sin(e), Math.cos(e)), -3 * dq, 3 * dq); k.p.wantWave = d < 95 ? 1 : 0; const j = q.joy > 0 ? 1 : d < 45 ? .45 : 0; k.ph += dq * 7.5; g.position.y = damp(g.position.y, k.y + Math.max(0, Math.sin(k.ph)) * .2 * j, 18, dq); k.p.update(dq) } for (const a of q.cows) a.update(dq)
    }
    const b = this.bike; if (!b) return; if (onA && !b.on && b.s === 0 && s > 500 && s < 590) { b.on = true; b.s = s + 98; /* 剛好跟火車差不多時間過橋 */ b.v = 4 } if (!b.on) return
    b.v = damp(b.v, b.s > 728 ? 0 : 4.3, 1.2, dt); b.s += b.v * dt; if (Math.abs(b.s - s) > 260) { b.on = false; b.g.visible = false; return } b.g.visible = true; const P = this.w.at(A, b.s, BX); b.g.position.set(P.x, this.y(b.s) + .06, P.z); const y1 = this.y(b.s + .5), y0 = this.y(b.s - .5); b.g.rotation.set(Math.atan2(y1 - y0, 1), -A.at(A.th, b.s), 0, 'YXZ'); for (const o of b.w) o.rotation.x -= b.v / .335 * dt; b.p.ride = (b.p.ride ?? 0) - b.v / .335 * .42 * dt; b.p.wantWave = Math.abs(b.s - s) < 16 ? 1 : 0; b.p.update(dt)
  }
}
