// 第二階段的生物：鯨鯊、翻車魨、皇帶魚、小飛象章魚（稀客）；海豹、企鵝、冰魚（冰下）
import * as THREE from 'three'
import { sea } from './ocean'
import { ARCH, ICE, SpeciesId, clamp } from './config'
import { Tex, height } from './world'
import { Ctx, SWIM, School, Swimmer, Target, fin, loft, mirror, skin, uvAt } from './creatures'
import { V, merge, paint, tube, xf } from './util'

type V3 = THREE.Vector3
interface Beast { home?: V3; id: SpeciesId; s: Swimmer; o: THREE.Object3D; t: Target; way: (tt: number, o: V3, x: Ctx) => number; far: number; floor: number }
export class More {
  group = new THREE.Group(); targets: Target[] = []; beasts: Partial<Record<SpeciesId, Beast>> = {}; peng: School; ice: School; private ups: ((dt: number, x: Ctx) => void)[] = []
  /** 海豹要帶去的地方；null 時在冰脊附近閒晃 */
  guide: V3 | null = null; guided = false; /** 鯨鯊剛出現時先游去的地方 */ hail: V3 | null = null
  constructor(t: Tex, q: number) {
    this.whaleshark(t); this.mola(t); this.oarfish(t); this.dumbo(); this.seal(t)
    // 企鵝：飛羽拍動、背黑腹白；一整隊衝刺
    const L = .72, blk = new THREE.Color(.035, .042, .055), wht = new THREE.Color(.92, .93, .92), body = loft(L, [[0, .012, .012, .012], [.10, .022, .02, .022], [.14, .075, .07, .07], [.24, .098, .09, .092], [.32, .092, .088, .088], [.50, .150, .165, .150], [.70, .150, .170, .150], [.88, .075, .08, .08], [1, .012, .012, .03]], 20, 7)
    paint(body, (p, n) => { const back = p.z > L * .19 ? p.y > -.03 || p.z > L * .25 : n.y > -.12; return p.z > L * .40 ? new THREE.Color(.10, .035, .02) : back ? blk : wht })
    const pg = merge([body, ...mirror((s) => paint(fin([s * .10, .0, .10], [s * .10, 0, -.04], [s * .37, -.01, -.13], [s * .40, -.01, -.06], .01, 3, 5), blk)), ...mirror((s) => paint(fin([s * .03, -.05, -.30], [s * .02, -.05, -.34], [s * .05, -.06, -.46], [s * .08, -.06, -.44], 0, 2, 2), new THREE.Color(.7, .32, .22))), ...mirror((s) => paint(xf(new THREE.SphereGeometry(.013, 6, 5), [s * .058, .028, .232]), wht))])
    const pm = sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42, side: THREE.DoubleSide }), { key: 'peng', vertPars: 'attribute float ph;', vert: 'float wf=smoothstep(.10,.40,abs(position.x)); transformed.y+=wf*.17*sin(ph*1.6); transformed.z+=wf*.05*cos(ph*1.6);' })
    this.peng = new School('penguin', pg, pm, Math.round(16 * Math.max(.7, q)), (tt, o) => { const a = tt * .16, e = tt * .5; o.set(ICE.x + 6 + Math.cos(a) * 34, -13 + Math.sin(e) * 6, -70 + Math.sin(a) * 62); return o }, V(6, 2.4, 6), 4.6, 1.6, 0); this.peng.target.r = 3
    // 冰魚：趴在海床上，受驚才游走
    const ig = merge([loft(1, [[0, .03, .03, .06], [.08, .075, .06, .085], [.24, .12, .09, .10], [.36, .11, .10, .08], [.7, .055, .05, .035], [.92, .025, .022, .014], [1, .03, .03, .006]], 12, 5), fin([0, .10, .16], [0, .075, .02], [0, .20, -.02], [0, .24, .08], .01, 3, 2), fin([0, .075, -.02], [0, .03, -.42], [0, .09, -.44], [0, .15, -.06], .01, 5, 2), fin([0, -.07, -.06], [0, -.028, -.42], [0, -.08, -.43], [0, -.13, -.10], .01, 4, 2), fin([0, .035, -.47], [0, -.03, -.47], [0, -.08, -.62], [0, .09, -.62], 0, 3, 3), ...mirror((s) => fin([s * .075, -.01, .18], [s * .06, -.05, .08], [s * .24, -.07, .02], [s * .26, -.03, .12], 0, 3, 3))])
    this.ice = new School('icefish', ig, skin(t.icefish, { swim: SWIM(1, .05, 'x', 4), key: 'fish', inst: true, rough: .35 }).m, Math.round(8 * Math.max(.7, q)), (tt, o) => { o.set(ICE.stuck.x + 14 + Math.sin(tt * .02) * 6, 0, ICE.stuck.z + 16 + Math.cos(tt * .017) * 6); o.y = height(o.x, o.z) + .6; return o }, V(9, .3, 9), .5, .62, 0); this.ice.target.r = 1.6
    for (const s of [this.peng, this.ice]) { this.group.add(s.mesh); this.targets.push(s.target) }
    for (const b of Object.values(this.beasts)) { this.group.add(b.o); this.targets.push(b.t) } this.show([])
  }
  private add(id: SpeciesId, o: THREE.Object3D, ph: { value: number } | null, base: number, turn: number, beat: number, climb: number, r: number, far: number, floor: number, way: Beast['way']) { this.beasts[id] = { id, o, s: new Swimmer(o, ph, base, turn, beat, climb), t: { id, pos: o.position, r, on: false }, way, far, floor }; return this.beasts[id]! }
  private active: Beast[] = []
  /** 這趟會出現哪些（其他完全不算） */
  show(ids: SpeciesId[]) { this.active.length = 0; for (const b of Object.values(this.beasts)) { b.t.on = ids.includes(b.id); if (b.t.on) this.active.push(b); b.o.visible = false } const ic = ids.includes('penguin'); this.peng.target.on = this.ice.target.on = ic; this.peng.mesh.visible = this.ice.mesh.visible = false; this.guide = null; this.guided = false }
  put(id: SpeciesId, p: V3) { const b = this.beasts[id]!; b.o.position.copy(p); b.s.spd = b.s.base }
  update(dt: number, x: Ctx) {
    const w = this.w; for (const b of this.active) { if (!b.t.on) continue; const sp = b.way(x.t, w, x); b.s.go(dt, w, sp, b.floor); b.o.visible = b.o.position.distanceTo(x.cam) < b.far }
    if (this.peng.target.on) { // 企鵝很好奇：潛艇慢下來，整群會靠過來繞著看；衝太快就散開
      const P = this.peng, slow = x.subV.length() < 3.2, d = P.c.distanceTo(x.sub); this.curious = P.come ? 0 : clamp(this.curious + dt * (slow && d < 58 ? .22 : -.35)); P.path(P.t, w); w.negate().add(x.sub); w.x += Math.cos(x.t * .5) * 9; w.y += 1.5; w.z += Math.sin(x.t * .5) * 9; if (!P.come) P.shift.lerp(w.multiplyScalar(this.curious * this.curious * (3 - 2 * this.curious)), 1 - Math.exp(-dt * 1.2)); P.update(dt, x); this.ice.update(dt, x) } for (const u of this.ups) u(dt, x)
  }
  private w = V(); private curious = 0
  private whaleshark(t: Tex) {
    const L = 9.6, g = merge([loft(L, [[0, .022, .020, .078], [.02, .036, .032, .098], [.08, .055, .050, .112], [.18, .078, .066, .112], [.32, .092, .078, .102], [.46, .084, .070, .084], [.64, .056, .046, .052], [.82, .030, .024, .026], [.93, .017, .015, .019], [1, .010, .008, .006]], 50, 14, .9, false, .010), fin([0, .080 * L, -.02 * L], [0, .066 * L, -.105 * L], [0, .128 * L, -.150 * L], [0, .160 * L, -.105 * L], .10, 6, 7), fin([0, .040 * L, -.20 * L], [0, .032 * L, -.245 * L], [0, .058 * L, -.265 * L], [0, .068 * L, -.24 * L], .04), fin([0, .012 * L, -.44 * L], [0, -.004 * L, -.485 * L], [0, .160 * L, -.610 * L], [0, .175 * L, -.585 * L], .30, 6, 10), fin([0, -.008 * L, -.44 * L], [0, .002 * L, -.485 * L], [0, -.085 * L, -.555 * L], [0, -.095 * L, -.535 * L], .16, 5, 7), ...mirror((s) => fin([s * .092 * L, -.030 * L, .20 * L], [s * .080 * L, -.040 * L, .09 * L], [s * .225 * L, -.085 * L, .005 * L], [s * .245 * L, -.080 * L, .045 * L], .12, 6, 8)), ...mirror((s) => fin([s * .03 * L, -.05 * L, -.13 * L], [s * .02 * L, -.044 * L, -.18 * L], [s * .065 * L, -.062 * L, -.205 * L], [s * .075 * L, -.064 * L, -.18 * L], .03)), uvAt(xf(new THREE.SphereGeometry(1, 18, 6), [0, .004 * L, .502 * L], [0, 0, 0], [.074 * L, .008 * L, .006 * L]), .012, .53)])
    const k = skin(t.whaleshark, { key: 'shark', swim: SWIM(L, .065, 'x', 3.6), rough: .5 }), m = new THREE.Mesh(g, k.m); m.castShadow = true
    this.add('whaleshark', m, k.ph, 1.9, .28, 1.25, .35, 3.4, 120, 6, (tt, o, x) => { const W = this.beasts.whaleshark!.s; W.turn = this.hail ? 1 : .28; if (this.hail) { o.copy(this.hail); return Math.min(10, 4.4 + x.subV.length() + Math.max(0, m.position.distanceTo(this.hail) - 14) * .3) } // 穿過海拱繞大圈；潛艇安靜靠近時會放慢
      const a = tt * .042; o.set(ARCH.x + Math.sin(a * 2) * 44, -40 + Math.sin(a * 1.3) * 9, ARCH.z + 6 + Math.sin(a) * 30); const d = m.position.distanceTo(x.sub), fast = x.subV.length() > 6; return d < 6 && fast ? 4.2 : d < 20 && !fast ? 1.5 : 2.1 })
  }
  private mola(t: Tex) {
    const L = 2.3, g = merge([loft(L, [[0, .03, .03, .02], [.04, .08, .08, .05], [.16, .25, .25, .10], [.36, .40, .40, .125], [.60, .42, .42, .10], [.82, .36, .36, .055], [.95, .29, .29, .02], [1, .25, .25, .004]], 26, 10), fin([0, .37 * L, -.22 * L], [0, .30 * L, -.44 * L], [0, .92 * L, -.56 * L], [0, .95 * L, -.44 * L], .02, 5, 9), fin([0, -.37 * L, -.22 * L], [0, -.30 * L, -.44 * L], [0, -.92 * L, -.56 * L], [0, -.95 * L, -.44 * L], .02, 5, 9), ...mirror((s) => { const f = new THREE.CircleGeometry(.092 * L, 14, -.6, 4.3); f.rotateY(Math.PI / 2).scale(1, .82, 1.1).rotateY(s * -.42).translate(s * .118 * L, 0, -.02 * L); const u = f.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, .78 + u.getX(i) * .2, .1 + u.getY(i) * .8); return f })])
    const k = skin(t.mola, { key: 'mola', swim: '{ float a=smoothstep(.72,2.1,abs(position.y)); transformed.x+=a*.62*sin(PH-a*1.2); float b=smoothstep(-.85,-1.2,position.z)*(1.-a); transformed.x+=b*.05*sin(PH+1.); }', rough: .45 }), m = new THREE.Mesh(g, k.m); m.castShadow = true
    const home = V(18, -26, -92); this.add('mola', m, k.ph, 1, .5, 2.1, .4, 1.9, 90, 5, (tt, o, x) => { o.set(home.x + Math.cos(tt * .06) * 20, home.y + Math.sin(tt * .09) * 8, home.z + Math.sin(tt * .06) * 14); return m.position.distanceTo(x.sub) < 5 && x.subV.length() > 4 ? 3 : 1 }).home = home
  }
  private oarfish(t: Tex) {
    const L = 8, g = merge([loft(L, [[0, .006, .010, .004], [.02, .020, .018, .007], [.08, .026, .024, .008], [.3, .027, .025, .008], [.6, .020, .018, .006], [.85, .010, .009, .003], [1, .002, .002, .001]], 70, 5)])
    const sail = fin([0, .020 * L, .475 * L], [0, .012 * L, -.42 * L], [0, .034 * L, -.44 * L], [0, .050 * L, .46 * L], 0, 60, 2), crest = [0, 1, 2, 3, 4, 5].map((i) => uvAt(tube([V(0, .02 * L, (.468 - i * .006) * L), V(0, (.062 + i * .004) * L, (.488 - i * .013) * L), V(0, (.104 - i * .007) * L, (.468 - i * .026) * L)], .010, .016, 8, 4), .9, .5)), whisk = mirror((s) => uvAt(tube([V(s * .04, -.018 * L, .42 * L), V(s * .10, -.12 * L, .40 * L), V(s * .06, -.20 * L, .34 * L)], .012, .020, 10, 4), .9, .5)); { const u = sail.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, .80 + .18 * u.getY(i), u.getX(i) * 9) }
    const k = skin(t.oarfish, { key: 'oar', swim: `{ float k=clamp(.5-position.z/${L.toFixed(1)},0.,1.); transformed.x+=k*(.10+.55*k)*sin(k*9.-PH*.8); float f=smoothstep(.17,.30,position.y); transformed.x+=f*.07*sin(position.z*7.+PH*5.); }`, rough: .16, metal: .55 }), m = new THREE.Mesh(merge([g, sail, ...crest, ...whisk]), k.m)
    const home = V(10, -150, -214); this.add('oarfish', m, k.ph, .7, .35, 1.5, 1.6, 2.4, 80, 6, (tt, o, x) => { const a = tt * .05, up = Math.sin(tt * .11); o.set(home.x + Math.cos(a) * 16, home.y + up * 13, home.z + Math.sin(a) * 12); if (m.position.distanceTo(x.sub) < 22) o.set(m.position.x + Math.cos(a) * 6, m.position.y + (up > 0 ? 9 : -7), m.position.z + Math.sin(a) * 6); return m.position.distanceTo(x.sub) < 4 ? 2.4 : .8 }).home = home
  }
  private dumbo() {
    const pts = [[.0, .62], [.12, .60], [.24, .52], [.31, .38], [.30, .24], [.26, .14], [.30, .02], [.46, -.16], [.62, -.34], [.66, -.40]].map((q) => new THREE.Vector2(q[0], q[1])).reverse(), g = new THREE.LatheGeometry(pts, 32), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y < .05) { const a = Math.atan2(z, x), k = (.05 - y) / .45, s = 1 + .16 * k * Math.cos(a * 8); p.setXYZ(i, x * s, y - .10 * k * Math.cos(a * 8), z * s) } } g.computeVertexNormals()
    const skinC = (q: V3) => new THREE.Color(1, .46, .30).lerp(new THREE.Color(1, .72, .58), clamp((q.y + .3) * 1.1)).lerp(new THREE.Color(.75, .20, .16), clamp(-q.y * 1.8 - .1)); paint(g, skinC)
    const ears = mirror((s) => paint(fin([s * .24, .42, .06], [s * .24, .42, -.12], [s * .72, .56, -.20], [s * .74, .56, .08], -.10, 6, 6), new THREE.Color(1, .55, .42))), eyes = mirror((s) => paint(xf(new THREE.SphereGeometry(.062, 12, 10), [s * .22, .22, .20]), new THREE.Color(.02, .02, .03))), arms = Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283 + .39, c = Math.cos(a), s = Math.sin(a); return paint(tube([V(c * .5, -.22, s * .5), V(c * .7, -.44, s * .7), V(c * .74, -.62, s * .74)], .045, .012, 6, 5), new THREE.Color(1, .62, .5)) })
    const ph = { value: 0 }, mat = sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, side: THREE.DoubleSide }), { key: 'dumbo', uniforms: { uPh: ph }, vertPars: 'uniform float uPh;', vert: 'float e=smoothstep(.27,.72,abs(position.x))*smoothstep(.34,.44,position.y); transformed.y+=e*.36*sin(uPh*2.); float b=smoothstep(.05,-.45,position.y); transformed.xz*=1.+b*.24*sin(uPh-1.);' }), body = new THREE.Mesh(merge([g, ...ears, ...eyes, ...arms]), mat), o = new THREE.Group(); body.rotation.x = -.25; o.add(body); o.scale.setScalar(.95)
    const home = V(4, -546, -500); this.add('dumbo', o, ph, .45, .6, 2, .8, .8, 60, 2.2, (tt, w, x) => { w.set(home.x + Math.cos(tt * .09) * 7, home.y + Math.sin(tt * .13) * 2.5, home.z + Math.sin(tt * .09) * 7); return o.position.distanceTo(x.sub) < 3.4 ? 1.6 : .45 }).home = home
  }
  private seal(t: Tex) {
    const L = 2.9, g = merge([loft(L, [[0, .012, .012, .016], [.03, .028, .026, .032], [.08, .048, .038, .044], [.14, .052, .046, .048], [.22, .066, .068, .066], [.40, .105, .112, .108], [.58, .112, .120, .118], [.76, .074, .078, .080], [.90, .030, .032, .040], [1, .012, .012, .026]], 34, 11, 1, false, .008), ...mirror((s) => fin([s * .085 * L, -.045 * L, .235 * L], [s * .085 * L, -.055 * L, .165 * L], [s * .17 * L, -.085 * L, .06 * L], [s * .19 * L, -.08 * L, .10 * L], .04, 4, 5)), ...mirror((s) => fin([s * .015 * L, .010 * L, -.465 * L], [s * .012 * L, -.012 * L, -.475 * L], [s * .045 * L, -.040 * L, -.615 * L], [s * .055 * L, .045 * L, -.610 * L], .05, 4, 5)), ...mirror((s) => uvAt(xf(new THREE.SphereGeometry(.036, 10, 8), [s * .115, .068, 1.14]), .003, .5)), uvAt(xf(new THREE.SphereGeometry(.034, 8, 6), [0, .03, 1.455]), .003, .5)]); { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) if (Math.abs(u.getX(i) - .003) < 1e-4) u.setXY(i, .9, .06) }
    const k = skin(t.seal, { key: 'seal', swim: SWIM(L, .075, 'x', 3.4), rough: .34 }), m = new THREE.Mesh(g, k.m); m.castShadow = true
    this.add('seal', m, k.ph, 2.2, 1.1, 2.4, .7, 1.4, 90, 2, (tt, o, x) => {
      if (this.guide) { const d = m.position.distanceTo(x.sub), to = V().subVectors(this.guide, m.position); if (d > 15) { o.copy(m.position).add(V(Math.cos(tt * .9) * 5, Math.sin(tt * .7) * 1.5, Math.sin(tt * .9) * 5)); return 1.4 } o.copy(m.position).addScaledVector(to.normalize(), 8); o.y += Math.sin(tt * .8) * 1.2; return d < 7 ? 4.6 : 3 }
      const a = tt * .11; o.set(ICE.x - 6 + Math.cos(a) * 22, -13 + Math.sin(a * 1.7) * 5, -52 + Math.sin(a) * 26); return 2.2 })
  }
}


