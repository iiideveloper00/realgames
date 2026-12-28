/** 人物與動物：骨架蒙皮；步態由腳的著地相位推出，不滑步。外形在 body.ts。 */
import * as THREE from 'three'
import { ghost, SHADE } from './kit.ts'
import { std } from './mats.ts'
import { body, BUFFALO, DEER, GOAT, OUT, type BoneDef, type QSpec, type Shape } from './body.ts'
import { clamp, damp, lerp, rng, ss, hy as hyp } from './util.ts'
/** 鏡頭在哪、看哪邊（world.ts 每格更新）：遠的人和動物用省面的外形，看不到的不畫 */
export const EYE = { x: 0, z: 0, fx: 0, fz: -1, /** 鏡頭放大時，遠的也要細 */ k: 1 }
class Rig {
  mesh: THREE.SkinnedMesh; b: Record<string, THREE.Bone> = {}; rest: Record<string, THREE.Vector3> = {}; private shade: THREE.SkinnedMesh; private near = true; /** 遠處慢慢動的：這一格沒動姿勢，骨架就不重算、不重送 */ slow = false; private moved = true
  constructor(private hi: THREE.BufferGeometry, private lo: THREE.BufferGeometry, mat: THREE.Material, defs: BoneDef[], private size: number) {
    const bones = defs.map(d => { const b = new THREE.Bone(); b.name = d.n; return b }); defs.forEach((d, i) => { const p = d.p >= 0 ? defs[d.p].at : [0, 0, 0]; bones[i].position.set(d.at[0] - p[0], d.at[1] - p[1], d.at[2] - p[2]); if (d.p >= 0) bones[d.p].add(bones[i]); this.b[d.n] = bones[i]; this.rest[d.n] = new THREE.Vector3(...d.at) })
    this.mesh = new THREE.SkinnedMesh(hi, mat); this.mesh.add(bones[0]); const k = new THREE.Skeleton(bones); this.mesh.bind(k); this.mesh.receiveShadow = true; /* 月台人群與路旁動物原本在鏡頭背後也送繪圖。包住整段動作，影子仍由獨立替身投射。 */
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 3 * size)
    const up = k.update, root = bones[0], um = root.updateMatrixWorld; k.update = () => { if (this.slow && !this.moved) return; this.moved = false; up.call(k) }; root.updateMatrixWorld = f => { if (this.mesh.visible && (!this.slow || this.moved)) um.call(root, f) }
    if (!this.b.chest) root.visible = false // 動物只有骨頭。人物胸前有行李，手上會掛旗子，仍須走訪。
    this.shade = ghost(new THREE.SkinnedMesh(lo, SHADE)); this.mesh.add(this.shade); this.shade.bind(k, this.mesh.bindMatrix); this.shade.frustumCulled = false
  }
  /** 回傳看不看得到 */
  lod(g: THREE.Object3D) {
    this.moved = true; const e = g.matrixWorld.elements, dx = e[12] - EYE.x, dz = e[14] - EYE.z, d = hyp(dx, dz); if (!e[12] && !e[14]) return true; const see = d < 7 || dx * EYE.fx + dz * EYE.fz > d * .45 - 3; this.shade.visible = d < 34; const near = d < (this.near ? 15 : 12) * this.size * EYE.k; if (near !== this.near) { this.near = near; this.mesh.geometry = near ? this.hi : this.lo } return this.mesh.visible = d < 34 || see && d < 130 * this.size * g.scale.x * EYE.k /* 再遠就不到五個點高 */
  }
}
/** 二節腿：在矢狀面解 IK。hip/knee/foot 為 (y,z)；bend＝膝蓋朝向 (−1 前、1 後) */
function leg(up: THREE.Bone, lo: THREE.Bone, L1: number, L2: number, dy: number, dz: number, bend: number, pitch: number, r1: number, r2: number) {
  const d = Math.min(hyp(dy, dz), L1 + L2 - 1e-3), a = Math.atan2(dz, -dy), A = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), t1 = a + bend * A, ky = -Math.cos(t1) * L1, kz = Math.sin(t1) * L1, t2 = Math.atan2(dz - kz, -(dy - ky)); up.rotation.x = -(t1 - r1) - pitch; lo.rotation.x = -(t2 - r2) + (t1 - r1)
}
/* ───────── 四足動物 ───────── */const geoC = new Map<string, { g: THREE.BufferGeometry, lo: THREE.BufferGeometry, d: BoneDef[], m: THREE.Material }>()
/** 顏色都在頂點上，所有的人共用一份材質、動物共用一份 */ let HM: THREE.Material | undefined, AM: THREE.Material | undefined
/** 背景算好的外形裝進來；沒裝過的，用到時當場算 */
export function fit(key: string, s: Shape) { if (geoC.has(key)) return; const g = new THREE.BufferGeometry(), A = (n: string, a: THREE.TypedArray, k: number) => g.setAttribute(n, new THREE.BufferAttribute(a, k)); A('position', s.p, 3); A('normal', s.n, 3); A('uv', s.u, 2); A('color', s.c, 3); A('skinIndex', s.si, 4); A('skinWeight', s.sw, 4); g.setIndex(new THREE.BufferAttribute(s.i, 1)); const lo = new THREE.BufferGeometry(); for (const n in g.attributes) lo.setAttribute(n, g.attributes[n]); lo.setIndex(new THREE.BufferAttribute(s.lo, 1)); geoC.set(key, { g, lo, d: s.d, m: key[0] === 'h' ? HM ??= std({ rough: .85, vc: true, dirt: .02, rust: 0, n: .35, env: .7 }) : AM ??= std({ rough: .82, vc: true, dirt: .02, rust: 0, n: .5, env: .7 }) }) }
/** 外形算好了沒 */ export const has = (key: string) => geoC.has(key)
/** 不會動骨架的小東西 */ export const still = (key: string) => { const q = geo(key), r = new Rig(q.lo, q.lo, q.m, q.d, 1); r.slow = true; r.mesh.children[1].removeFromParent(); /* 站在牛背上的白鷺：影子小到看不見 */ return r.mesh }
const geo = (key: string) => { if (!geoC.has(key)) fit(key, body(key)); return geoC.get(key)! }
const OFF = { fL: 0, fR: 0, hL: .5, hR: 0 }, LEGS = [['f', 'f1L', 'f2L', 'fL'], ['h', 'h1L', 'h2L', 'hL'], ['f', 'f1R', 'f2R', 'fR'], ['h', 'h1R', 'h2R', 'hR']] as const, SIDES = [['L', 0, 'l1L', 'l2L', 'a1L', 'a2L', 1], ['R', .5, 'l1R', 'l2R', 'a1R', 'a2R', -1]] as const
export class Animal {
  rig: Rig; g = new THREE.Group(); s: QSpec; state: 'graze' | 'alert' | 'run' | 'gone' = 'graze'; t = Math.random() * 9; ph = Math.random(); v = 0; dir = 0; wantDir = 0; delay = 0; x = 0; z = 0; private hd = 1; seed = Math.random() * 9; /** 走多快；0＝照種類 */ pace = 0
  private groundX = NaN; private groundZ = NaN; private heading = NaN
  private groundY = 0; private aheadY = 0
  constructor(public kind: 'deer' | 'goat' | 'buffalo', public height: (x: number, z: number) => number) { this.s = kind === 'deer' ? DEER : kind === 'buffalo' ? BUFFALO : GOAT; const q = geo(kind); this.rig = new Rig(q.g, q.lo, q.m, q.d, kind === 'buffalo' ? 1.5 : 1.1); this.g.add(this.rig.mesh); this.g.scale.setScalar(.9 + Math.random() * .2) }
  scare(dir: number, delay: number) { if (this.state === 'graze') { this.state = 'alert'; this.delay = delay; this.wantDir = dir } }
  update(dt: number) {
    const { s, rig } = this, b = rig.b, H = s.H; this.t += dt; if (this.state === 'alert') { this.delay -= dt; if (this.delay < 0) this.state = 'run' }
    const run = this.state === 'run', tv = run ? this.pace || (this.kind === 'deer' ? 7.5 : 5.5) : 0; this.v = damp(this.v, tv, 2.6, dt); if (run) { let e = this.wantDir - this.dir; e = Math.atan2(Math.sin(e), Math.cos(e)); this.dir += clamp(e, -3.2 * dt, 3.2 * dt) }
    this.x += Math.sin(this.dir) * this.v * dt; this.z -= Math.cos(this.dir) * this.v * dt; // 牛群停住時腳下的地形不變，免去每頭每格兩次地形與軌道路距查詢。
    if (this.x !== this.groundX || this.z !== this.groundZ || this.dir !== this.heading) {
      this.groundX = this.x; this.groundZ = this.z; this.heading = this.dir
      this.groundY = this.height(this.x, this.z)
      this.aheadY = this.height(this.x + Math.sin(this.dir) * .5, this.z - Math.cos(this.dir) * .5)
    }
    const f = this.g.scale.x, y = this.groundY, y2 = this.aheadY; const gal = ss(2.5, 5.5, this.v), T = lerp(.72, .44, ss(1, 7, this.v)), du = lerp(.62, .36, gal); this.ph = (this.ph + dt / T) % 1; const st = this.v * T * du / f, mv = ss(.05, .6, this.v)
    const hop = gal * (.09 * H * (1 - Math.cos((this.ph + .1) * 6.283 * 1)) - .02), pit = gal * .1 * Math.sin(this.ph * 6.283) - Math.atan2(y2 - y, .5) * .8; this.g.position.set(this.x, y, this.z); this.g.rotation.y = -this.dir; if (!rig.lod(this.g)) return
    const ry = H * .86 + hop + Math.sin(this.t * 1.7) * .004; b.root.position.y = ry; b.root.rotation.x = pit
    this.hd = damp(this.hd, this.state === 'graze' ? 1 : 0, this.state === 'graze' ? 1.2 : 7, dt); const look = this.state === 'graze' ? 0 : Math.sin(this.t * .9) * .25 * (1 - mv), gz = this.hd * (.88 + .12 * Math.sin(this.t * .7 + this.seed))
    b.neck.rotation.set(-(this.kind === 'buffalo' ? .85 : 1.75) * gz + .1 * mv * Math.sin(this.ph * 6.283), look, 0, 'YXZ'); b.head.rotation.set(.55 * gz + Math.sin(this.t * 5.1) * .04 * gz - .1 * mv, look * .6, 0, 'YXZ'); b.tail.rotation.z = Math.sin(this.t * 3 + this.seed) * .25; b.tail.rotation.x = mv * 1.2
    const off = OFF; off.fR = lerp(.5, .12, gal); off.hR = lerp(0, .6, gal)
    for (const q4 of LEGS) {
      const [e, k1, k2, kp] = q4, hip = rig.rest[k1], kn = rig.rest[k2], fty = .025, ftz = e === 'f' ? -s.L / 2 + .03 : s.L / 2 + .06, p = (this.ph + off[kp]) % 1; let fz = 0, fy = 0; if (p < du) fz = lerp(-st / 2, st / 2, p / du); else { const q = (p - du) / (1 - du); fz = lerp(st / 2, -st / 2, q * q * (3 - 2 * q)); fy = Math.sin(q * Math.PI) * (.07 + .16 * gal) * H * mv }
      const c = Math.cos(pit), sn = Math.sin(pit), hy = ry + (hip.y - H * .86) * c - hip.z * sn, hz = hip.z * c + (hip.y - H * .86) * sn, L1 = hyp(kn.y - hip.y, kn.z - hip.z), L2 = hyp(fty - kn.y, ftz - kn.z)
      leg(b[k1], b[k2], L1, L2, fty + fy - hy, ftz + fz * mv - hz, e === 'f' ? -1 : 1, pit, Math.atan2(kn.z - hip.z, -(kn.y - hip.y)), Math.atan2(ftz - kn.z, -(fty - kn.y)))
    }
  }
}
/* ───────── 人物 ───────── */export class Person {
  rig: Rig; g = new THREE.Group(); t = Math.random() * 9; ph = 0; v = 0; dir = 0; wave = 0; wantWave = 0; path: THREE.Vector3[] = []; done = false; /** 走多快 */ pace = 1; flag?: THREE.Mesh; mode: 'stand' | 'walk' = 'stand'; carry: THREE.Object3D | null = null; work: number | null = null; /** 騎腳踏車：踏板轉角 */ ride: number | null = null
  constructor(i: number) { const q = geo('h' + i % OUT.length); this.rig = new Rig(q.g, q.lo, q.m, q.d, 1); this.g.add(this.rig.mesh); this.g.scale.setScalar(.92 + ((i * 37) % 10) * .012) }
  go(p: THREE.Vector3[]) { this.path = p; this.mode = 'walk'; this.done = false }
  hold(o: THREE.Object3D | null) { if (this.carry) this.rig.b.chest.remove(this.carry); this.carry = o; if (o) { o.position.set(0, -.06, -.36); this.rig.b.chest.add(o) } }
  update(dt: number) {
    this.t += dt; const b = this.rig.b, p = this.g.position; let want = this.dir; if (this.path.length) { const q = this.path[0], dx = q.x - p.x, dz = q.z - p.z, d = hyp(dx, dz); if (d < .12) { this.path.shift(); if (!this.path.length) { this.done = true; this.mode = 'stand' } } else { want = Math.atan2(dx, -dz); p.y = damp(p.y, q.y, 5, dt) } }
    let e = want - this.dir; e = Math.atan2(Math.sin(e), Math.cos(e)); this.dir += clamp(e, -5 * this.pace * dt, 5 * this.pace * dt); this.v = damp(this.v, this.path.length ? 1.25 * this.pace * (Math.abs(e) < 1 ? 1 : .2) : 0, 6, dt); if (this.path.length) { p.x += Math.sin(this.dir) * this.v * dt; p.z -= Math.cos(this.dir) * this.v * dt } this.g.rotation.y = -this.dir; if (!this.rig.lod(this.g)) return
    const T = 1.02, du = .6, mv = ss(.05, .5, this.v), st = this.v * T * du; this.ph = (this.ph + dt / T) % 1; const br = Math.sin(this.t * 1.5) * .006, sway = Math.sin(this.t * .55) * .02 * (1 - mv), hy = .92 - .018 * mv + .014 * mv * Math.cos(this.ph * 12.566); b.hips.position.set(sway * .6, hy, 0); b.chest.rotation.set(-.04 * mv + br, Math.sin(this.ph * 6.283) * .12 * mv, -sway * .5); b.head.rotation.set(0, Math.sin(this.t * .37 + this.ph) * .3 * (1 - mv), 0)
    this.wave = damp(this.wave, this.wantWave, 5, dt)
    for (const S of SIDES) { const x = S[1], l1 = b[S[2]], l2 = b[S[3]], a1 = b[S[4]], a2 = b[S[5]], q = (this.ph + x) % 1; let fz = 0, fy = 0; if (q < du) fz = lerp(-st / 2, st / 2, q / du); else { const r = (q - du) / (1 - du); fz = lerp(st / 2, -st / 2, r * r * (3 - 2 * r)); fy = Math.sin(r * Math.PI) * .09 } leg(l1, l2, .4, .4, .075 + fy * mv - (hy - .04), .01 + fz * mv, -1, 0, 0, 0); const sw = Math.sin((this.ph + x) * 6.283) * .45 * mv; a1.rotation.set(-sw, 0, -.06 * S[6]); a2.rotation.set(.12 + .25 * mv, 0, 0) }
    if (this.carry) for (const S of SIDES) { b[S[4]].rotation.set(.62, 0, .1 * S[6]); b[S[5]].rotation.set(.75, 0, .25 * S[6]) }
    if (this.work !== null) { const w = this.work; b.chest.rotation.x = -.34 - .1 * w; for (const S of SIDES) { b[S[4]].rotation.set(1.05 + .32 * w, 0, .16 * S[6]); b[S[5]].rotation.set(.55 - .38 * w, 0, .2 * S[6]) } }
    if (this.ride !== null) { const Y = 1.0; b.hips.position.set(0, Y, .16); b.chest.rotation.set(-.42, 0, Math.sin(this.ride) * .03); b.head.rotation.x = .3; for (const S of SIDES) { const o = S[1] * Math.PI * 2; leg(b[S[2]], b[S[3]], .4, .4, .34 + Math.sin(this.ride + o) * .15 - (Y - .04), -.16 + Math.cos(this.ride + o) * .15, -1, 0, 0, 0); b[S[4]].rotation.set(1.28, 0, .03 * S[6]); b[S[5]].rotation.set(.24, 0, 0) } }
    if (this.wave > .01) { const w = this.wave; b.a1R.rotation.z = lerp(b.a1R.rotation.z, 2.55 + Math.sin(this.t * 7) * .12, w); b.a1R.rotation.x *= 1 - w; b.a2R.rotation.set(lerp(b.a2R.rotation.x, 0, w), 0, (.3 + Math.sin(this.t * 7) * .4) * w) }
  }
}
export { rng }
