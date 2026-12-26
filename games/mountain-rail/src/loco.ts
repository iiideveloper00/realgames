/** 車輛：老蒸汽火車頭（含汽門連桿）、煤水車、檜木客車、貨車、觀景車、柴油車頭 */
import * as THREE from 'three'
import { Kit } from './kit.ts'
import { std, fx, tex } from './mats.ts'
import { textMat } from './track.ts'
import { drain, noise, rng } from './util.ts'
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), U = 'uber'
type RGBMR = [number, number, number, number, number]
const PAL: Record<string, RGBMR> = {
  black: [.022, .024, .027, .15, .36], smoke: [.03, .03, .032, .1, .7], green: [.022, .085, .058, 0, .32], red: [.44, .035, .022, 0, .38], cream: [.72, .64, .46, 0, .45], iron: [.085, .085, .09, .7, .52], frame: [.035, .035, .037, .3, .62],
  steel: [.4, .4, .41, 1, .36], brass: [.83, .56, .2, 1, .2], copper: [.76, .38, .22, 1, .28], coal: [.012, .012, .014, .1, .42], leather: [.13, .05, .028, 0, .5], lamp: [1, .82, .5, 5, .3], lampR: [1, .06, .02, 3, .3], white: [.82, .81, .77, 0, .5],
  hinoki: [.42, .13, .045, 0, .34], blue: [.05, .2, .27, 0, .3], roof: [.2, .21, .21, .1, .75], dark: [.01, .01, .011, 0, .9], fire: [1, .32, .05, 6, .5], skin: [.6, .36, .24, 0, .6],
}
export const pal = (k: Kit, n: string, s = 1) => { const p = PAL[n]; k.tint(p[0] * s, p[1] * s, p[2] * s); k.mr = [p[3], p[4]]; return k }
export function carMats(dirt = .5, cab?: { value: THREE.Vector4 }) {
  return { uber: std({ rough: .5, vc: true, dirt, n: .16, mr: true, env: 1.15, cab }), wood: std({ map: 'wood', rough: .55, vc: true, n: .7, cab }), glass: fx(new THREE.MeshStandardMaterial({ color: 0x0b1213, roughness: .05, metalness: .2, transparent: true, opacity: .38, envMapIntensity: 1.8, side: THREE.DoubleSide }), 'glass') }
}
type CM = ReturnType<typeof carMats>
export type WheelSpec = { z: number, r: number }
export class Vehicle {
  g = new THREE.Group(); wheels: WheelSpec[] = []; bf = 2; bb = 2; mats: CM; roll = 0; m = new THREE.Matrix4()
  /** 車廂燈：中心 z、半長、燈高、亮度 */ cab = { value: new THREE.Vector4(0, 0, 2.5, 0) }
  constructor(public name: string, public len: number, public mass: number, dirt = .5) { this.mats = carMats(dirt, this.cab); this.g.matrixAutoUpdate = false }
  set dirt(d: number) { this.mats.uber.userData.dirt.value = d; const w = this.mats.wood; w.roughness = .3 + d * .6; w.color.setScalar(1.12 - d * .5) }
  body(k: Kit) { const o = k.build(this.mats); this.g.add(o); return o }
  /** 修車廠買的零件：看得到的那些，照等級重新拼成一個網格 */
  private add?: THREE.Group; private key = ''
  fit(lv: number[]) { const q = lv.join(); if (q === this.key) return; this.key = q; if (this.add) { this.g.remove(this.add); this.add.traverse(o => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose() }); this.add = undefined } const k = new Kit(); this.trim(k, lv); if (k.bufs.size) this.g.add(this.add = k.build(this.mats)) }
  /** 各車自己決定長什麼樣 */ protected trim(_k: Kit, _lv: number[]) { }
}
/** 弧形車頂 */
export function roof(k: Kit, mat: string, hw: number, y0: number, rise: number, th: number, z0: number, z1: number, n = 10) {
  const R = (hw * hw + rise * rise) / (2 * rise), a = Math.asin(hw / R), o: [number, number][] = [], i: [number, number][] = []
  for (let q = 0; q <= n; q++) { const t = a - 2 * a * q / n; o.push([Math.sin(t) * R, y0 + rise - R + Math.cos(t) * R]); i.unshift([Math.sin(t) * (R - th), y0 + rise - R + Math.cos(t) * (R - th)]) }
  k.at(0, 0, (z0 + z1) / 2, () => k.extrude(mat, [...o, ...i], z1 - z0, 0, 1))
}
export function bogie(k: Kit, z: number, wb: number, r: number, w: WheelSpec[]) {
  for (const e of [-1, 1]) w.push({ z: z + e * wb / 2, r })
  pal(k, 'frame'); for (const x of [-.6, .6]) {
    k.box(U, x, r + .04, z, .07, .16, wb + .5, .015); for (const e of [-1, 1]) { k.box(U, x, r, z + e * wb / 2, .12, .22, .2, .02); pal(k, 'iron'); k.cylX(U, x + Math.sign(x) * .07, r, z + e * wb / 2, .065, .05, 10); pal(k, 'frame') }
    k.box(U, x, r - .02, z, .12, .3, .26, .02); pal(k, 'iron'); for (const e of [-.07, .07]) for (let i = 0; i < 4; i++) k.cylY(U, x + Math.sign(x) * .03, r - .08 + i * .055, z + e, .045, .03, 8); pal(k, 'frame')
  } k.box(U, 0, r + .1, z, 1.2, .1, .3, .02)
}
export function coupler(k: Kit, z: number, dir: number) {
  pal(k, 'iron'); k.cylZ(U, 0, .62, z + dir * .1, .05, .24, 10); k.cylZ(U, 0, .62, z + dir * .23, .13, .04, 18); k.at(0, .52, z + dir * .2, () => k.pipe(U, [[0, 0, 0], [0, -.04, dir * .08], [0, .03, dir * .13], [0, .07, dir * .08]], .02, 6))
  pal(k, 'black'); for (const e of [-1, 1]) k.pipe(U, [[e * .33, .62, z], [e * .33, .6, z + dir * .1], [e * .3, .38, z + dir * .17], [e * .26, .42, z + dir * .24]], .024, 7)
}
/* ───────────── 車輪（實例化） ───────────── */
export class Wheels {
  big: THREE.InstancedMesh; small: THREE.InstancedMesh; mat: THREE.MeshStandardMaterial; bs = .42
  constructor() {
    this.mat = std({ rough: .5, vc: true, dirt: .4, n: .15, mr: true })
    const mk = (r: number, spokes: number, crank: boolean) => {
      const k = new Kit(); for (const e of [-1, 1]) {
        k.at(e * .4, 0, 0, () => {
          pal(k, 'steel', .8); k.at(0, 0, 0, () => k.lathe(U, 0, 0, 0, [[r - .07, -.05], [r, -.05], [r, .035], [r + .025, .04], [r + .025, .06], [r - .07, .06], [r - .07, -.05]].map(q => [q[0], q[1] * -e]).sort((a, b) => 0 * (a[0] - b[0])) as [number, number][], 36), 0, 0, Math.PI / 2)
          pal(k, 'red', .9); for (let i = 0; i < spokes; i++) { const a = i / spokes * Math.PI * 2; k.at(0, 0, 0, () => k.box(U, 0, (r - .07) / 2 + .02, 0, .035, r - .06, .05, .01), 0, a) }
          k.cylX(U, 0, 0, 0, r * .24, .11, 16)
        })
      }
      // 輪緣補面（兩側圓環）
      pal(k, 'steel', .75); for (const e of [-1, 1]) for (const [x, ri, ro] of [[e * .455, r - .075, r], [e * .345, r - .075, r + .025]] as const) { const g = new THREE.RingGeometry(ri, ro, 36); g.rotateY((x > e * .4) === (e > 0) ? Math.PI / 2 : -Math.PI / 2); if (e < 0) g.rotateY(Math.PI); k.at(x, 0, 0, () => k.add(U, g)) }
      pal(k, 'iron'); k.cylX(U, 0, 0, 0, .055, 1.0, 10)
      if (crank) for (const e of [-1, 1]) {
        const ph = e > 0 ? 0 : Math.PI / 2; k.at(e * .46, 0, 0, () => {
          pal(k, 'red', .8); k.at(0, 0, 0, () => k.extrude(U, (() => { const p: [number, number][] = []; for (let i = 0; i <= 8; i++) { const a = -.75 + 1.5 * i / 8; p.push([Math.sin(a) * (r - .07), -Math.cos(a) * (r - .07)]) } p.push([.16, -.14], [-.16, -.14]); return p })(), .05, .008), Math.PI / 2, 0, 0)
          k.at(0, CR / 2, 0, () => k.box(U, 0, 0, 0, .06, CR + .16, .15, .02)); pal(k, 'steel'); k.cylX(U, e * .12, CR, 0, .045, .24, 12)
        }, 0, ph)
      }
      return k
    }
    const kb = mk(.42, 12, true), ks = mk(.3, 8, false); const im = (k: Kit, n: number) => { const g = k.geo(U), m = new THREE.InstancedMesh(g, this.mat, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.count = 0; return m }
    this.big = im(kb, 3); this.small = im(ks, 40)
  }
}
export const CR = .2
/* ───────────── 蒸汽火車頭 ───────────── */
const AX = [-1.35, -.25, .85], ZC = -2.55, LM = 1.52
export class Steam extends Vehicle {
  rods!: THREE.SkinnedMesh; bones: THREE.Bone[] = []; needles: THREE.Object3D[] = []; reg!: THREE.Object3D; brk!: THREE.Object3D; door: THREE.Object3D[] = []; water!: THREE.Mesh; fireMat!: THREE.MeshStandardMaterial; stack = v(0, 3.08, -2.62); whistleAt = v(.12, 2.62, .98); lampAt = v(0, 2.42, -3.3); cutoff = 1; cabin = new THREE.Group(); lampMat!: THREE.MeshStandardMaterial
  constructor(dirt = .55, all = true) { super('老樟號', 7.2, 15.5, dirt); if (all) drain(this.make()) }
  /** lv＝[車頭, 鍋爐, 煞車, 砂箱] */
  protected trim(k: Kit, [L, B, K, S2]: number[]) {
    const by = 1.6, S = [-1, 1]
    if (L > 0) { /* 黃銅箍加寬、煙箱門鑲銅圈 */ pal(k, 'brass'); for (const z of [-2.1, .9]) k.cylZ(U, 0, by, z, .548, .09, 40); k.at(0, by, -3.135, () => k.add(U, new THREE.TorusGeometry(.46, .032, 10, 44))); k.at(0, 2.4, -3.2, () => k.add(U, new THREE.TorusGeometry(.2, .03, 10, 30))); k.cylZ(U, 0, by, -3.29, .075, .06, 18) }
    if (L > 1) { /* 銅煙囪 */ pal(k, 'copper'); k.lathe(U, 0, 2.08, -2.62, [[.325, -.01], [.25, .06], [.206, .14], [.192, .3], [.192, .52], [.245, .62], [.335, .76], [.365, .79], [.36, .84], [.27, .95], [.2, .965], [.165, .95]], 34); pal(k, 'brass'); k.lathe(U, 0, 2.08, -2.62, [[.2, .24], [.215, .26], [.215, .32], [.2, .34]], 30) }
    if (L > 2) { /* 紅底金邊的走板、車頭金星 */ for (const x of S) { pal(k, 'red', 1.3); k.box(U, x * 1.036, 1.09, -.85, .012, .13, 4.86, .003); pal(k, 'brass'); for (const y of [1.03, 1.15]) k.box(U, x * 1.044, y, -.85, .012, .022, 4.86, 0); for (const z of [-3.2, 1.5]) k.sphere(U, x * 1.03, 1.2, z, .05, 12, 8) } pal(k, 'red', 1.4); k.cylZ(U, 0, by, -3.2, .3, .03, 36); pal(k, 'brass'); k.at(0, by, -3.225, () => { const p: [number, number][] = []; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = i % 2 ? .1 : .25; p.push([Math.sin(a) * r, Math.cos(a) * r]) } k.extrude(U, p, .03, .004) }) }
    if (B > 0) { /* 銅皮包鍋爐：先包前半，再包到駕駛室 */ pal(k, 'copper', .74); const a = -2.05, b = B > 1 ? .86 : -.5; k.cylZ(U, 0, by, (a + b) / 2, .537, b - a, 44); pal(k, 'brass'); for (let z = a + .4; z < b - .1; z += .46) k.cylZ(U, 0, by, z, .545, .03, 44); for (const x of S) for (let z = a + .17; z < b; z += .23) for (const y of [-.12, .12]) k.rivet(U, x * Math.sqrt(.537 * .537 - y * y), by + y, z, x, y * 2, 0, .012) }
    if (K > 0) { /* 紅色閘瓦與拉桿 */ for (const x of S) { pal(k, 'red', 1.7); for (const z of AX) { k.box(U, x * .5, .5, z - .5, .13, .34, .1, .02); k.beam(U, v(x * .5, .66, z - .5), v(x * .5, .95, z - .42), .05, .05) } pal(k, 'cream'); k.pipe(U, [[x * .57, .3, -1.9], [x * .57, .3, .6]], .026, 8, false) } }
    if (K > 1) for (const x of S) { /* 大風缸，掛在走板下面 */ pal(k, 'red', 1.3); k.cylZ(U, x * .86, .9, .1, .155, 1.7, 26); pal(k, 'brass'); for (const z of [-.72, -.3, .5, .92]) k.cylZ(U, x * .86, .9, z, .164, .05, 26); k.pipe(U, [[x * .86, .9, .95], [x * .86, .86, 1.2], [x * .7, .5, 1.35]], .022, 8) }
    if (S2 > 0) { /* 黃銅砂箱 */ pal(k, 'brass'); k.lathe(U, 0, 2.04, -1.62, [[.355, 0], [.285, .07], [.253, .13], [.248, .34], [.203, .455], [.09, .512], [0, .518]], 34) }
    if (S2 > 1) { /* 加大一圈，兩側粗砂管直通輪前 */ pal(k, 'red', 1.5); k.lathe(U, 0, 2.04, -1.62, [[.262, .16], [.272, .18], [.272, .26], [.262, .28]], 34); pal(k, 'brass'); k.lathe(U, 0, 2.54, -1.62, [[.1, 0], [.12, .03], [.07, .09], [.045, .16], [0, .18]], 20); for (const x of S) k.pipe(U, [[x * .22, 2.24, -1.62], [x * .52, 1.92, -1.6], [x * .61, 1.5, -1.66], [x * .64, 1.05, -1.8], [x * .5, .3, -1.88]], .036, 10) }
  }
  /** 零件多，可以分段組裝 */
  *make() {
    this.bf = 2.3; this.bb = 1.5; const k = new Kit(), by = 1.6, S = [-1, 1]
    this.wheels = [{ z: -2.98, r: .27 }, { z: 2.0, r: .27 }]
    // 車架
    pal(k, 'frame'); for (const x of S) { k.box(U, x * .27, .62, -.5, .05, .34, 6.2, .01); k.box(U, x * .27, .42, -2.98, .05, .3, .5, .01) } k.box(U, 0, .7, -.8, .5, .05, 5, 0); for (const z of [-1.9, -.8, .3, 1.4]) k.box(U, 0, .5, z, .54, .2, .06, .01)
    for (const x of S) for (const z of AX) { pal(k, 'iron'); for (let i = 0; i < 5; i++) k.box(U, x * .33, .88 + i * .022, z, .06, .018, .62 - i * .1, 0) }
    // 煙箱、鍋爐
    pal(k, 'smoke'); k.cylZ(U, 0, by, -2.62, .55, .96, 40); pal(k, 'black'); k.cylZ(U, 0, by, -.62, .52, 3.05, 40); k.cylZ(U, 0, by, 1.24, .57, .72, 40)
    pal(k, 'brass'); for (const z of [-2.1, -1.25, -.45, .35, .9]) k.cylZ(U, 0, by, z, .532, .035, 40); pal(k, 'smoke'); for (const z of [-3.09, -2.16]) k.cylZ(U, 0, by, z, .565, .05, 40)
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; k.rivet(U, Math.cos(a) * .555, by + Math.sin(a) * .555, -2.2, Math.cos(a), Math.sin(a), 0, .013); k.rivet(U, Math.cos(a) * .52, by + Math.sin(a) * .52, -3.12, 0, 0, -1, .014); if (a < 3.3 || a > 6) k.rivet(U, Math.cos(a) * .575, by + Math.sin(a) * .575, 1.55, Math.cos(a), Math.sin(a), 0, .012) }
    k.lathe(U, 0, by, -3.115, [[0, -.115], [.2, -.1], [.36, -.06], [.43, -.02], [.44, 0]], 36, 'z'); pal(k, 'iron'); for (const y of [-.16, .16]) { k.box(U, .06, by + y, -3.2, .74, .06, .03, .008); k.cylY(U, .44, by + y, -3.17, .035, .1, 8) } k.cylZ(U, 0, by, -3.26, .035, .12, 10); pal(k, 'steel'); for (const a of [.6, 2.7]) k.at(0, by, -3.3, () => k.beam(U, v(0, 0, 0), v(Math.cos(a) * .2, Math.sin(a) * .2, 0), .025, .025))
    yield
    // 煙囪
    pal(k, 'smoke'); k.lathe(U, 0, 2.08, -2.62, [[.31, 0], [.235, .05], [.19, .13], [.175, .3], [.175, .52], [.23, .62], [.315, .76]], 32); pal(k, 'copper', .8); k.lathe(U, 0, 2.08, -2.62, [[.315, .76], [.34, .79], [.335, .83], [.25, .93], [.2, .945], [.165, .94]], 32); pal(k, 'dark'); k.lathe(U, 0, 2.08, -2.62, [[.165, .94], [.16, .5], [0, .5]], 20)
    // 砂箱、汽包、鐘、安全閥、汽笛
    pal(k, 'black'); k.lathe(U, 0, 2.04, -1.62, [[.34, 0], [.27, .07], [.24, .13], [.235, .34], [.19, .45], [.08, .5], [0, .505]], 30); pal(k, 'iron'); k.cylY(U, 0, 2.55, -1.62, .06, .05, 12)
    pal(k, 'black'); k.lathe(U, 0, 2.04, -.05, [[.38, 0], [.3, .07], [.275, .14], [.27, .38]], 32); pal(k, 'brass'); k.lathe(U, 0, 2.04, -.05, [[.27, .38], [.268, .44], [.23, .54], [.13, .61], [0, .63]], 32); k.lathe(U, 0, 2.04, -.05, [[.385, -.01], [.385, .02], [.36, .035]], 32)
    pal(k, 'iron'); for (const x of S) k.beam(U, v(x * .17, 2.08, -.86), v(x * .15, 2.42, -.86), .03, .05); k.cylX(U, 0, 2.42, -.86, .015, .36, 8); pal(k, 'brass'); k.lathe(U, 0, 2.16, -.86, [[.135, 0], [.125, .03], [.095, .1], [.075, .19], [.04, .235], [0, .24]], 22); k.lathe(U, 0, 2.17, -.86, [[0, .2], [.06, .17], [.12, .01], [.133, .0]].reverse() as [number, number][], 14)
    for (const x of [-.08, .08]) { pal(k, 'brass'); k.cylY(U, x, 2.2, .72, .045, .22, 14); k.lathe(U, x, 2.31, .72, [[.06, 0], [.06, .03], [.03, .06], [.012, .1]], 12) } k.box(U, 0, 2.12, .72, .3, .06, .16, .01)
    k.pipe(U, [[.12, 2.1, 1.0], [.12, 2.32, .98]], .022, 8); k.cylY(U, .12, 2.44, .98, .045, .2, 14); k.lathe(U, .12, 2.56, .98, [[.045, 0], [.045, .02], [.02, .06], [.01, .1]], 12)
    yield
    // 頭燈
    pal(k, 'black'); k.box(U, 0, 2.18, -3.0, .26, .06, .3, .01); k.cylZ(U, 0, 2.4, -3.03, .19, .3, 26); pal(k, 'brass'); k.lathe(U, 0, 2.4, -3.19, [[.17, -.03], [.205, -.025], [.205, .02]], 26, 'z'); pal(k, 'iron'); k.cylY(U, 0, 2.62, -3.02, .05, .08, 12); pal(k, 'dark'); k.lathe(U, 0, 2.4, -3.19, [[0, .02], [.17, 0]], 20, 'z')
    yield
    // 走板與扶手、管路
    for (const x of S) {
      pal(k, 'black'); k.box(U, x * .79, 1.13, -.85, .46, .035, 4.85, .008); pal(k, 'red'); k.box(U, x * 1.022, 1.095, -.85, .02, .1, 4.85, .004); pal(k, 'iron'); for (const z of [-2.9, -1.7, -.4, .9]) k.beam(U, v(x * .5, 1.3, z), v(x * .98, 1.1, z), .03, .05)
      pal(k, 'brass'); k.pipe(U, [[x * .6, 1.93, -2.95], [x * .6, 1.93, 1.5]], .016, 8); for (const z of [-2.8, -1.9, -.9, .1, 1.1]) k.pipe(U, [[x * .47, 1.86, z], [x * .6, 1.93, z]], .014, 6)
      pal(k, 'copper'); k.pipe(U, [[x * .34, 2.02, 1.5], [x * .58, 1.75, 1.2], [x * .6, 1.72, 0], [x * .56, 1.68, -.95], [x * .5, 1.6, -1.0]], .021, 8); pal(k, 'iron'); k.pipe(U, [[x * .2, 2.25, -1.62], [x * .5, 1.9, -1.55], [x * .57, 1.5, -1.62], [x * .6, 1.05, -1.75], [x * .42, .25, -1.78]], .018, 6); k.pipe(U, [[x * .2, 2.25, -1.62], [x * .52, 1.88, -1.45], [x * .58, 1.4, -1.0], [x * .5, .9, -.86], [x * .42, .25, -.72]], .018, 6)
      // 階梯
      k.beam(U, v(x * .92, 1.1, -3.15), v(x * .92, .55, -3.2), .03, .03); pal(k, 'black'); for (const y of [.35, .72]) k.box(U, x * .9, y, 2.9, .24, .03, .34, .006); k.box(U, x * 1.0, .72, 3.08, .03, .85, .03, 0); k.box(U, x * 1.0, .72, 2.72, .03, .85, .03, 0)
      yield; // 汽缸與汽門室
      pal(k, 'black'); k.cylZ(U, x * .78, .46, ZC, .245, .66, 28); pal(k, 'green'); k.cylZ(U, x * .78, .46, ZC, .255, .46, 28); pal(k, 'iron'); for (const e of S) { k.cylZ(U, x * .78, .46, ZC + e * .345, .265, .04, 28); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; k.rivet(U, x * .78 + Math.cos(a) * .225, .46 + Math.sin(a) * .225, ZC + e * .365, 0, 0, e, .016) } } pal(k, 'brass'); k.lathe(U, x * .78, .46, ZC - .365, [[0, -.05], [.1, -.045], [.16, 0]], 20, 'z')
      pal(k, 'black'); k.cylZ(U, x * .74, .87, ZC, .15, .72, 24); pal(k, 'iron'); for (const e of S) k.cylZ(U, x * .74, .87, ZC + e * .37, .16, .03, 24); pal(k, 'black'); k.box(U, x * .72, .7, ZC, .34, .22, .5, .02); k.pipe(U, [[x * .44, 1.62, ZC - .02], [x * .68, 1.4, ZC - .02], [x * .74, 1.0, ZC - .02]], .075, 10)
      pal(k, 'steel', .8); k.box(U, x * .74, .555, -1.82, .075, .035, .74, .006); k.box(U, x * .74, .365, -1.82, .075, .035, .74, .006); pal(k, 'frame'); k.box(U, x * .66, .72, -1.44, .34, .78, .05, .01); k.box(U, x * .74, .95, -1.15, .06, .3, .1, .01); k.box(U, x * .64, 1.06, -1.15, .26, .07, .1, .01)
      // 閘瓦
      pal(k, 'iron'); for (const z of AX) { k.box(U, x * .4, .42, z + .47, .1, .24, .05, .01); k.beam(U, v(x * .46, .82, z + .47), v(x * .46, .3, z + .47), .025, .05) }
    }
    pal(k, 'black'); k.box(U, 0, 1.02, -2.6, .86, .36, .84, .03)
    // 空氣泵（左）、注水器（右）
    pal(k, 'black'); k.cylY(U, -.72, 1.5, -1.0, .12, .3, 18); k.cylY(U, -.72, 1.86, -1.0, .1, .26, 18); pal(k, 'brass'); for (const y of [1.36, 1.66, 1.72, 2.0]) k.cylY(U, -.72, y, -1.0, .13, .03, 18); pal(k, 'copper'); k.pipe(U, [[-.72, 2.02, -1.0], [-.6, 2.12, -.9], [-.42, 2.02, -.5], [-.3, 2.1, -.1]], .02, 7); pal(k, 'frame'); k.cylZ(U, -.76, 1.0, .35, .13, 1.1, 18); pal(k, 'brass'); k.cylZ(U, .74, 1.24, 1.1, .05, .3, 12); pal(k, 'copper'); k.pipe(U, [[.74, 1.24, .95], [.7, 1.45, .5], [.56, 1.7, .1], [.5, 1.72, -.2]], .024, 8)
    yield
    // 前端：緩衝梁、排障器、連結器
    pal(k, 'black'); k.box(U, 0, .95, -3.3, 1.7, .03, .7, .006); pal(k, 'red'); k.box(U, 0, .8, -3.62, 1.96, .3, .09, .015); pal(k, 'cream'); k.box(U, 0, .8, -3.668, 1.9, .018, .005, 0); pal(k, 'iron'); for (let i = -4; i <= 4; i++) for (const y of [.71, .89]) k.rivet(U, i * .21, y, -3.666, 0, 0, -1, .014)
    pal(k, 'frame'); for (let i = -5; i <= 5; i++) k.beam(U, v(i * .165, .64, -3.62), v(i * .15, .12, -3.98 + Math.abs(i) * .055), .035, .05); k.pipe(U, [[-.78, .12, -3.7], [-.4, .12, -3.86], [0, .12, -3.99], [.4, .12, -3.86], [.78, .12, -3.7]], .03, 6); coupler(k, -3.66, -1)
    // 火箱與灰盤
    pal(k, 'smoke'); k.box(U, 0, 1.08, 1.2, 1.02, .75, .85, .04); pal(k, 'frame'); k.box(U, 0, .6, 1.2, .5, .3, .8, .02); k.box(U, 0, .82, 2.0, 1.5, .1, 1.7, .01)
    yield
    // 駕駛室
    pal(k, 'green'); for (const x of S) {
      k.box(U, x * .99, 1.52, 2.32, .035, .96, 1.5, .008); k.box(U, x * .99, 2.86, 2.32, .035, .26, 1.5, .008); for (const [z, d] of [[1.63, .12], [2.98, .18]] as const) k.box(U, x * .99, 2.36, z, .035, .78, d, .008)
      k.box(U, x * .77, 1.52, 1.585, .42, .96, .035, .008); k.box(U, x * .955, 2.36, 1.585, .07, .76, .035, .008); k.box(U, x * .4, 2.4, 1.585, .08, .7, .035, .008)
    } k.box(U, 0, 2.86, 1.585, 1.98, .26, .035, .008); k.box(U, 0, 2.4, 1.585, .76, .66, .03, .006); k.box(U, 0, 1.06, 2.32, 1.98, .06, 1.56, .008)
    pal(k, 'cream'); for (const x of S) { for (const [y, h, z, d] of [[1.98, .012, 2.32, 1.42], [1.1, .012, 2.32, 1.42], [1.54, .88, 1.615, .012], [1.54, .88, 3.025, .012]]) k.box(U, x * 1.0095, y, z, .004, h, d, 0) } pal(k, 'brass'); for (const x of S) { k.pipe(U, [[x * 1.05, 1.2, 3.1], [x * 1.05, 2.4, 3.1]], .016, 8); k.box(U, x * 1.0, 2.0, 2.27, .06, .035, 1.25, .008) }
    k.tint(.5, .32, .2); k.mr = null; for (const x of S) { k.box('wood', x * .985, 2.02, 2.3, .09, .04, 1.24, .008); for (const [a, b] of [[2.02, .03], [2.7, .03]]) k.box('wood', x * .68, a + .02, 1.6, .5, b, .06, 0) }
    pal(k, 'black'); roof(k, U, 1.14, 2.96, .26, .035, 1.28, 3.42, 14); k.box(U, 0, 3.24, 2.35, .62, .06, .6, .015); k.tint(.34, .22, .13); k.mr = null; roof(k, 'wood', 1.0, 2.9, .24, .015, 1.6, 3.2, 10)
    k.box('glass', .68, 2.37, 1.585, .5, .66, .01, 0); k.box('glass', -.68, 2.37, 1.585, .5, .66, .01, 0)
    this.body(k)
    yield
    // 頭燈玻璃
    this.lampMat = fx(new THREE.MeshStandardMaterial({ color: 0x665f4c, emissive: 0xffe2a8, emissiveIntensity: .6, roughness: .15 }), 'lamp'); const lens = new THREE.Mesh(new THREE.SphereGeometry(.3, 20, 8, 0, 6.283, 0, .6).rotateX(-Math.PI / 2), this.lampMat); lens.position.set(0, 2.4, -2.95); this.g.add(lens)
    yield
    // 牌子
    const pl = (t: string, w: number, h: number, x: number, y: number, z: number, ry: number, o = { bg: '#7a1610', fg: '#e8c98a', w: 256, h: 128, font: '800 84px Georgia,"Noto Serif TC",serif' }) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), textMat(t, o)); (m.material as THREE.MeshStandardMaterial).metalness = .4; m.position.set(x, y, z); m.rotation.y = ry; this.g.add(m) }
    pl('17', .34, .17, 0, by + .36, -3.19, Math.PI); for (const e of S) { yield; pl('老樟', .52, .24, e * 1.0135, 1.74, 2.32, e * Math.PI / 2); pl('17', .3, .15, e * 1.0135, 1.36, 2.32, e * Math.PI / 2) } pl('17', .3, .2, .62, .8, -3.672, Math.PI, { bg: '#7a1610', fg: '#f2e6c8', w: 192, h: 128, font: '800 96px Georgia,serif' })
    yield; this.interior(); yield; this.fireMat = this.fm; this.gear()
  }
  private fm = fx(new THREE.MeshStandardMaterial({ color: 0x200800, emissive: 0xff6a18, emissiveIntensity: 3, map: tex('noise'), emissiveMap: tex('noise') }), 'lamp')
  private interior() {
    const k = new Kit(), by = 1.6, z = 1.63; pal(k, 'smoke', 1.3); k.lathe(U, 0, by, z, [[.565, -.05], [.565, .03], [.53, .05], [0, .06]].reverse().map(q => q) as [number, number][], 36, 'z'); k.cylZ(U, 0, by, z + .02, .56, .1, 36)
    for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283; k.rivet(U, Math.cos(a) * .5, by + Math.sin(a) * .5, z + .07, 0, 0, 1, .015) }
    // 爐門框
    pal(k, 'iron'); k.box(U, 0, 1.36, z + .09, .5, .36, .05, .02); k.box(U, 0, 1.56, z + .12, .7, .03, .03, .005); k.box(U, 0, 1.16, z + .12, .7, .03, .03, .005); k.box(U, 0, 1.13, z + .2, .5, .02, .22, .005)
    // 管路、閥
    pal(k, 'copper'); k.pipe(U, [[-.42, 1.2, z + .1], [-.46, 1.7, z + .12], [-.3, 2.05, z + .1], [-.14, 2.22, z + .1]], .018, 8); k.pipe(U, [[.42, 1.2, z + .1], [.45, 1.75, z + .13], [.36, 2.1, z + .1], [.14, 2.24, z + .1]], .018, 8); k.pipe(U, [[-.6, 1.12, z + .1], [-.62, 1.8, z + .1], [-.5, 2.3, z + .08], [-.18, 2.4, z + .08]], .015, 8); k.pipe(U, [[.1, 2.18, z + .08], [.34, 2.12, z + .1], [.6, 1.98, z + .1], [.7, 1.8, z + .12]], .015, 8); k.pipe(U, [[-.25, 1.75, z + .09], [-.33, 1.6, z + .12], [-.36, 1.3, z + .1]], .012, 7)
    pal(k, 'brass'); for (const [x, y] of [[-.42, 1.72], [.44, 1.7], [-.6, 1.6], [.24, 2.14]] as const) { k.cylZ(U, x, y, z + .16, .012, .12, 8); k.at(x, y, z + .22, () => { k.add(U, new THREE.TorusGeometry(.045, .01, 6, 16)); k.box(U, 0, 0, 0, .09, .012, .01, 0); k.box(U, 0, 0, 0, .012, .09, .01, 0) }) }
    // 錶
    const gz = z + .13; for (const [x, r] of [[0, .115], [-.29, .09]] as const) { pal(k, 'iron'); k.cylZ(U, x, 2.26, gz - .03, r + .015, .06, 28); pal(k, 'brass'); k.at(x, 2.26, gz + .005, () => k.add(U, new THREE.TorusGeometry(r + .006, .013, 8, 32))) } pal(k, 'iron'); k.box(U, -.13, 2.13, gz - .06, .6, .05, .03, .008)
    // 水位計
    pal(k, 'brass'); for (const y of [1.66, 2.0]) { k.cylZ(U, .29, y, z + .1, .02, .1, 10); k.box(U, .29, y, z + .15, .05, .05, .05, .01) } k.mr = null; k.tint(1); k.cylY('glass', .29, 1.83, z + .15, .018, .3, 10)
    // 煞車閥座、反向輪座、座椅、煤鏟
    pal(k, 'brass'); k.cylY(U, .74, 1.78, z + .16, .055, .12, 16); pal(k, 'iron'); k.cylY(U, .74, 1.45, z + .16, .025, .6, 10); k.box(U, .8, 1.35, z + .42, .06, .5, .1, .01); pal(k, 'brass'); k.at(.76, 1.62, z + .42, () => { k.add(U, new THREE.TorusGeometry(.13, .012, 8, 28).rotateY(Math.PI / 2)); for (let i = 0; i < 4; i++) k.at(0, 0, 0, () => k.box(U, 0, .065, 0, .012, .13, .012, 0), 0, i * Math.PI / 2) })
    pal(k, 'leather'); for (const x of [-.74, .74]) { k.box(U, x, 1.56, 2.82, .42, .08, .36, .03); pal(k, 'iron'); k.box(U, x, 1.3, 2.82, .06, .46, .06, 0); pal(k, 'leather') }
    pal(k, 'iron'); k.pipe(U, [[-.1, 2.86, 1.7], [.5, 2.8, 2.2], [.72, 2.78, 2.7]], .008, 5)
    const o = k.build(this.mats); this.cabin.add(o); this.g.add(this.cabin)
    const face = (kind: number) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')!; x.fillStyle = '#efe7d2'; x.beginPath(); x.arc(128, 128, 128, 0, 7); x.fill(); x.translate(128, 128); const a0 = -2.35, a1 = 2.35; if (!kind) { for (const [p, q, cl] of [[.5, .83, '#3f8f4a'], [.88, 1, '#c03020']] as const) { x.strokeStyle = cl; x.lineWidth = 14; x.beginPath(); x.arc(0, 0, 92, a0 + (a1 - a0) * p - Math.PI / 2, a0 + (a1 - a0) * q - Math.PI / 2); x.stroke() } } x.fillStyle = x.strokeStyle = '#1b1712'; for (let i = 0; i <= 12; i++) { x.save(); x.rotate(a0 + (a1 - a0) * i / 12); x.fillRect(-2, -112, 4, i % 2 ? 14 : 24); if (!(i % 2)) { x.translate(0, -70); x.rotate(-(a0 + (a1 - a0) * i / 12)); x.font = '700 24px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i), 0, 0) } x.restore() } x.font = '600 20px "Microsoft JhengHei"'; x.textAlign = 'center'; x.fillText(kind ? '煞車' : '汽壓', 0, 58); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return fx(new THREE.MeshStandardMaterial({ map: t, roughness: .35 }), 'text') }
    for (const [i, x, r] of [[0, 0, .115], [1, -.29, .09]] as const) { const f = new THREE.Mesh(new THREE.CircleGeometry(r, 32), face(i)); f.position.set(x, 2.26, gz + .004); this.cabin.add(f); const n = new THREE.Mesh(new THREE.BoxGeometry(.007, r * .85, .003).translate(0, r * .32, 0), new THREE.MeshBasicMaterial({ color: 0x16100c })); n.position.set(x, 2.26, gz + .012); this.cabin.add(n); this.needles.push(n) }
    this.water = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .3, 8).translate(0, .15, 0), new THREE.MeshBasicMaterial({ color: 0x5a8f9a })); this.water.position.set(.29, 1.68, z + .15); this.cabin.add(this.water)
    const lever = (f: (k: Kit) => void) => { const q = new Kit(); f(q); const g = q.build(this.mats); this.cabin.add(g); return g }
    this.reg = lever(q => { pal(q, 'red'); q.cylZ(U, 0, 0, 0, .05, .05, 14); pal(q, 'steel'); q.box(U, .22, 0, .02, .46, .035, .02, .006); pal(q, 'red'); q.cylX(U, .48, 0, .02, .024, .12, 10) }); this.reg.position.set(0, 2.0, z + .14)
    this.brk = lever(q => { pal(q, 'brass'); q.cylY(U, 0, 0, 0, .04, .04, 12); q.box(U, 0, .01, .13, .025, .02, .26, .005); pal(q, 'leather'); q.sphere(U, 0, .01, .28, .032) }); this.brk.position.set(.74, 1.86, z + .16)
    for (const e of [-1, 1]) { const d = lever(q => { pal(q, 'smoke', 1.6); q.box(U, e * .085, 0, 0, .168, .3, .025, .008); pal(q, 'steel'); q.box(U, e * .035, 0, .03, .015, .12, .03, .004) }); d.position.set(0, 1.36, z + .135); d.userData.e = e; this.door.push(d) }
    const fire = new THREE.Mesh(new THREE.PlaneGeometry(.34, .28), this.fm); fire.position.set(0, 1.36, z + .118); this.cabin.add(fire)
  }
  /** 汽門連桿：骨架一次繪製 */
  private gear() {
    const k = new Kit(), eye = (z: number, r = .062) => { k.cylX(U, 0, 0, z, r, .05, 18) }
    const rod = (L: number, h: number, w = .035) => { k.box(U, 0, 0, L / 2, w, h, L - .06, .008); eye(0); eye(L) }
    pal(k, 'steel')
    for (const s of [0, 1]) {
      const b = s * 7
      k.bone = b; k.box(U, 0, 0, 0, .035, .075, 2.2, .01); for (const z of [-1.1, 0, 1.1]) { eye(z, .075); pal(k, 'brass'); k.cylX(U, 0, 0, z, .035, .06, 12); pal(k, 'steel') }          // 連桿
      k.bone = b + 1; k.box(U, 0, 0, LM / 2, .034, .085, LM - .1, .012); eye(0, .07); eye(LM, .09); pal(k, 'red'); for (const e of [-1, 1]) k.box(U, e * .0175, 0, LM / 2, .003, .034, LM - .4, 0); pal(k, 'steel')     // 主連桿 (從十字頭往後)
      k.bone = b + 2; k.box(U, 0, 0, 0, .1, .15, .2, .015); k.cylZ(U, 0, 0, -.3, .028, .6, 12); k.box(U, .0, -.13, 0, .03, .16, .06, .005)            // 十字頭＋活塞桿
      k.bone = b + 3; rod(1, .045, .025)                                             // 偏心桿
      k.bone = b + 4; k.box(U, 0, .02, 0, .03, .42, .07, .015); k.box(U, 0, -.24, .02, .025, .2, .04, .006); eye(0, .045)       // 滑環
      k.bone = b + 5; rod(1.02, .04, .022)                                         // 半徑桿
      k.bone = b + 6; k.box(U, 0, -.33, 0, .022, .66, .045, .006); eye(0, .035); k.at(0, -.66, 0, () => k.cylX(U, 0, 0, 0, .035, .05, 12)); k.cylZ(U, 0, 0, -.2, .016, .42, 8)     // 合併桿＋閥桿
    }
    const g = k.geo(U), bi = k.bones.get(U)!, n = bi.length, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = bi[i]; sw[i * 4] = 1 } g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4))
    for (let i = 0; i < 14; i++) { const b = new THREE.Bone(); b.matrixAutoUpdate = false; this.bones.push(b) } const root = new THREE.Bone(); this.bones.forEach(b => root.add(b))
    this.rods = new THREE.SkinnedMesh(g, this.mats.uber); this.rods.add(root); this.rods.bind(new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4())), new THREE.Matrix4()); this.rods.castShadow = true; this.rods.receiveShadow = true; this.rods.frustumCulled = false; this.g.add(this.rods); this.pose(0)
  }
  /** a＝動輪轉角（前進為正） */
  pose(a: number) {
    const M = new THREE.Matrix4(), set = (i: number, x: number, y: number, z: number, y2: number, z2: number) => { const L = Math.hypot(y2 - y, z2 - z), c = (z2 - z) / L, s = (y2 - y) / L; M.set(1, 0, 0, x, 0, c, s, y, 0, -s, c, z, 0, 0, 0, 1); this.bones[i].matrix.copy(M) }
    for (const s of [0, 1]) {
      const X = s ? 1 : -1, ph = -a + (s ? 0 : Math.PI / 2), py = .42 + Math.cos(ph) * CR, pz = Math.sin(ph) * CR, b = s * 7
      set(b, X * .6, py, AX[1] + pz, py, AX[1] + pz + 1)
      const cy = .46, hz = AX[1] + pz - Math.sqrt(LM * LM - (py - cy) ** 2); set(b + 1, X * .7, cy, hz, py, AX[1] + pz); set(b + 2, X * .74, cy, hz, cy, hz + 1)
      const ep = ph + 1.75, ey = .42 + Math.cos(ep) * .1, ez = AX[1] + Math.sin(ep) * .1, lz = -1.15, ly = .93, sw = (ez - AX[1]) * 1.9, fy = ly - .33 * Math.cos(sw), fz = lz + .33 * Math.sin(sw) + .02
      { const L = Math.hypot(ey - fy, ez - fz), c = (ez - fz) / L, q = (ey - fy) / L; M.set(1, 0, 0, X * .79, 0, c, q * L, fy, 0, -q, c * L, fz, 0, 0, 0, 1); this.bones[b + 3].matrix.copy(M) }
      set(b + 4, X * .79, ly, lz, ly - Math.sin(sw), lz + Math.cos(sw)); const vz = -2.05 + sw * .16 * this.cutoff + (hz + 1.77) * .12
      set(b + 5, X * .76, .9, vz, ly + .1 * this.cutoff, lz); { const y2 = cy - .2, dz = hz - vz, L = .66, q = Math.asin(THREE.MathUtils.clamp(dz / L, -.9, .9)); void y2; set(b + 6, X * .8, .9, vz, .9 - Math.sin(-q), vz + Math.cos(q)) }
    }
  }
}
/* ───────────── 煤水車 ───────────── */
export class Tender extends Vehicle {
  coal: THREE.Mesh
  constructor(dirt = .5) {
    super('煤水車', 4.5, 8, dirt); this.bf = this.bb = 1.15; const k = new Kit(), S = [-1, 1]; bogie(k, -1.15, .95, .3, this.wheels); bogie(k, 1.15, .95, .3, this.wheels)
    pal(k, 'frame'); k.box(U, 0, .74, 0, 1.5, .14, 4.1, .02); for (const x of S) k.box(U, x * .72, .7, 0, .06, .22, 4.1, .01); pal(k, 'red'); k.box(U, 0, .76, 2.08, 1.9, .26, .07, .012); coupler(k, 2.1, 1)
    pal(k, 'green'); k.box(U, 0, 1.33, .12, 1.86, 1.04, 3.8, .035); for (const x of S) k.at(x * .955, 1.94, .12, () => k.box(U, 0, 0, 0, .03, .3, 3.8, .006), 0, 0, -x * .28); k.box(U, 0, 1.94, 2.0, 1.95, .28, .03, .006)
    pal(k, 'cream'); for (const x of S) { for (const [y, h, z, d] of [[1.72, .012, .12, 3.5], [.94, .012, .12, 3.5], [1.33, .79, -1.63, .012], [1.33, .79, 1.87, .012]]) k.box(U, x * .9315, y, z, .004, h, d, 0) }
    pal(k, 'green'); for (const x of S) { for (let i = 0; i < 24; i++) for (const y of [.86, 1.8]) k.rivet(U, x * .93, y, -1.72 + i * .16, x, 0, 0, .012); for (let i = 0; i < 6; i++) for (const z of [-1.72, 1.96]) k.rivet(U, x * .93, .98 + i * .14, z, x, 0, 0, .012) } for (let i = 0; i < 12; i++) for (const y of [.86, 1.8]) k.rivet(U, -.85 + i * .155, y, 2.02, 0, 0, 1, .012)
    pal(k, 'iron'); for (const y of [1.05, 1.35, 1.65, 1.95]) k.box(U, .62, y, 2.07, .32, .025, .03, 0); for (const x of [.47, .77]) k.beam(U, v(x, .85, 2.07), v(x, 2.12, 2.05), .025, .025); pal(k, 'black'); k.box(U, 0, 1.89, 1.35, .7, .1, .6, .02); k.cylY(U, 0, 1.97, 1.35, .22, .06, 20); k.box(U, -.6, 2.2, 2.0, .16, .22, .14, .015); pal(k, 'lampR'); k.cylZ(U, -.6, 2.2, 2.08, .055, .02, 14)
    k.mr = null; k.tint(.4, .28, .2); k.box('wood', 0, 1.6, -1.8, 1.4, 1.1, .05, .008); this.body(k)
    const g = new THREE.PlaneGeometry(1.75, 2.75, 26, 40).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), e = Math.max(0, 1 - (Math.abs(x) / .9) ** 3) * Math.max(0, 1 - (Math.abs(z) / 1.42) ** 4); p.setY(i, e * .34 + Math.abs(noise(x * 7, z * 7)) * .1 + noise(x * 17, z * 17) * .05); p.setX(i, x + noise(x * 11, z * 11 + 5) * .035) } const gg = g.toNonIndexed(); gg.computeVertexNormals(); this.coal = new THREE.Mesh(gg, std({ color: 0x15161a, rough: .38, metal: .15, dirt: .1, rust: 0, n: .6 })); this.coal.position.set(0, 1.78, -.42); this.coal.castShadow = this.coal.receiveShadow = true; this.g.add(this.coal)
    for (const e of S) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .36), textMat('雲頂林鐵', { bg: '#1a4635', fg: '#e6d6a6', w: 512, h: 97, font: '700 70px "Noto Serif TC","PMingLiU",serif' })); m.position.set(e * .936, 1.36, .12); m.rotation.y = e * Math.PI / 2; this.g.add(m) }
  }
  setCoal(f: number) { this.coal.position.y = 1.3 + .48 * f }
}
const CL = [[.32, .05, .05], [.08, .14, .3], [.5, .45, .36], [.12, .22, .16], [.45, .28, .1], [.18, .16, .2], [.55, .5, .5]]
export function seated(k: Kit, x: number, y: number, z: number, q: () => number, rx = 0) {
  k.at(x, y, z, () => { const s = .92 + q() * .14, c = CL[(q() * CL.length) | 0]; k.mr = [0, .85]; k.tint(c[0], c[1], c[2]); k.at(0, .26 * s, 0, () => k.add(U, new THREE.CapsuleGeometry(.14, .28, 4, 12).scale(1.18, 1, .8))); for (const e of [-1, 1]) k.at(e * .18, .28, -.08, () => k.add(U, new THREE.CapsuleGeometry(.045, .3, 3, 8)), 0, .6, e * .12); k.tint(.05, .05, .07); for (const e of [-1, 1]) k.at(e * .08, .02, -.2, () => k.add(U, new THREE.CapsuleGeometry(.065, .3, 3, 8).rotateX(Math.PI / 2))); pal(k, 'skin', .8 + q() * .4); k.sphere(U, 0, .66 * s, -.01, .095, 14, 10); k.cylY(U, 0, .54 * s, 0, .045, .12, 8); k.tint(.02, .015, .012); k.mr = [0, .5]; k.at(0, .685 * s, .012, () => k.add(U, new THREE.SphereGeometry(.105, 14, 8, 0, 6.283, 0, 1.7).rotateX(.35))); if (q() < .3) { const h = CL[(q() * 7) | 0]; k.tint(h[0], h[1], h[2]); k.cylY(U, 0, .73 * s, 0, .16, .015, 16); k.cylY(U, 0, .77 * s, 0, .095, .09, 14, .085) } }, rx)
}
/** 客車；view＝觀景車（大窗、露台） */
export class Coach extends Vehicle {
  protected trim(k: Kit, [l]: number[]) {
    const S = [-1, 1], W = .98, F = .82; for (const x of S) {
      if (l > 0) { /* 窗下一道米黃寬帶 */ pal(k, 'cream', 1.05); k.box(U, x * (W + .031), 1.45, 0, .012, .2, 6.9, 0); pal(k, 'red', 1.2); for (const y of [1.34, 1.56]) k.box(U, x * (W + .034), y, 0, .012, .025, 6.9, 0) }
      if (l > 1) { /* 黃銅窗框 */ pal(k, 'brass'); for (const y of [1.6, 2.345]) k.box(U, x * (W + .036), y, 0, .022, .03, 6.9, 0); for (let i = 0; i <= 7; i++) k.box(U, x * (W + .034), 1.97, -3.45 + i * .9857, .018, .74, .03, 0) }
      if (l > 2) { /* 紅裙板、金字牌邊、車頂燈串 */ pal(k, 'red', 1.1); k.box(U, x * (W + .03), 1.09, 0, .012, .42, 6.9, 0); pal(k, 'brass'); for (const y of [.89, 1.29]) k.box(U, x * (W + .036), y, 0, .012, .022, 6.9, 0); pal(k, 'lamp'); for (let i = 0; i < 12; i++) k.sphere(U, x * 1.09, 2.52, -3.9 + i * .709, .038, 8, 6) }
    } void F
  }
  constructor(name: string, seed: number, view = false, dirt = .7) {
    super(name, 8.7, 7.5, dirt); this.bf = this.bb = 2.75; const k = new Kit(), S = [-1, 1], q = rng(seed), W = .98, F = .82, body = view ? 'cream' : 'hinoki'
    bogie(k, -2.75, 1.05, .3, this.wheels); bogie(k, 2.75, 1.05, .3, this.wheels); pal(k, 'frame'); k.box(U, 0, F - .1, 0, 1.7, .16, 8.2, .02); for (const x of S) { k.box(U, x * .84, F - .12, 0, .07, .2, 8.2, .01); k.pipe(U, [[x * .7, F - .16, -2.1], [x * .7, F - .42, -.9], [x * .7, F - .42, .9], [x * .7, F - .16, 2.1]], .018, 6, false) } k.box(U, .45, F - .36, .2, .55, .34, 1.0, .02); pal(k, 'iron'); k.cylZ(U, -.4, F - .36, -.4, .14, .7, 16); coupler(k, -4.12, -1); coupler(k, 4.12, 1)
    const L0 = -3.45, L1 = 3.45, wy = view ? 1.35 : 1.62, wh = view ? .98 : .7, top = 2.56, n = view ? 5 : 7, pitch = (L1 - L0) / n, ww = pitch - (view ? .16 : .3)
    for (const x of S) {
      if (view) { pal(k, 'blue'); k.box(U, x * W, (F + wy) / 2, 0, .05, wy - F, L1 - L0, .01); pal(k, 'cream'); k.box(U, x * (W + .026), wy - .06, 0, .01, .05, L1 - L0, 0); k.box(U, x * W, (wy + wh + top) / 2, 0, .05, top - wy - wh, L1 - L0, .01) } else {
        k.mr = null; k.tint(.62, .27, .14); k.at(x * W, (F + wy) / 2, 0, () => k.box('wood', 0, 0, 0, .05, wy - F, L1 - L0, .01, 1.6)); k.box('wood', x * W, (wy + wh + top) / 2, 0, .05, top - wy - wh, L1 - L0, .01, .6); k.tint(.36, .15, .08); k.box('wood', x * (W + .025), wy - .03, 0, .035, .05, L1 - L0, .005); k.box('wood', x * (W + .025), wy + wh + .02, 0, .03, .04, L1 - L0, .005); k.box('wood', x * (W + .02), F + .05, 0, .03, .08, L1 - L0, .005)
        pal(k, 'cream'); k.box(U, x * (W + .027), wy - .12, 0, .004, .014, L1 - L0 - .2, 0) }
      for (let i = 0; i <= n; i++) { const z = L0 + i * pitch, pw = i === 0 || i === n ? .16 : pitch - ww; if (view) { pal(k, 'cream'); k.box(U, x * W, wy + wh / 2, z, .05, wh, pw, .008) } else { k.mr = null; k.tint(.5, .21, .11); k.box('wood', x * W, wy + wh / 2, z, .05, wh, pw, .008) } }
      for (let i = 0; i < n; i++) { const z = L0 + (i + .5) * pitch; if (!view) { k.mr = null; k.tint(.72, .56, .36); const lift = q() < .35 ? .3 : 0; k.box('wood', x * (W - .012), wy + wh / 2 + lift * .5, z, .025, .035, ww, 0); for (const e of S) k.box('wood', x * (W - .012), wy + wh / 2, z + e * (ww / 2 - .015), .025, wh, .03, 0) } }
      k.mr = null; k.tint(1); k.box('glass', x * (W - .02), wy + wh / 2, 0, .006, wh, L1 - L0 - .1, 0)
      if (view) { pal(k, 'cream'); for (const e of S) k.box(U, x * W, (F + top) / 2, e * (L1 - .02), .052, top - F, .05, .006) }
    }
    // 端牆與門、平台欄杆
    for (const e of S) { const z = e * L1; if (view) pal(k, 'blue'); else { k.mr = null; k.tint(.58, .25, .13) } const mt = view ? U : 'wood'; for (const x of S) k.box(mt, x * .66, (F + top) / 2, z, .64, top - F, .05, .01, 1.6); k.box(mt, 0, 2.48, z, .7, .2, .05, .01); if (!view) k.tint(.4, .17, .09); k.box(mt, 0, F + .42, z - e * .02, .64, .8, .04, .008); k.mr = null; k.tint(1); k.box('glass', 0, 2.0, z - e * .02, .56, .7, .01, 0)
      pal(k, 'frame'); k.box(U, 0, F, e * 3.8, 1.75, .05, .7, .01); pal(k, 'iron'); for (const x of [-.84, -.5, .5, .84]) k.cylY(U, x, F + .48, e * 4.1, .018, .92, 8); for (const y of [F + .5, F + .93]) for (const x of S) k.box(U, x * .67, y, e * 4.1, .36, .025, .03, 0); for (const x of S) { k.box(U, x * .86, .56, e * 3.8, .26, .03, .5, .006); k.box(U, x * .9, .34, e * 3.8, .22, .03, .5, .006); pal(k, 'brass'); k.pipe(U, [[x * .92, F + .1, e * 3.52], [x * .95, F + 1.1, e * 3.52]], .013, 6); pal(k, 'iron'); k.cylY(U, x * .84, 1.85, e * 4.12, .02, 1.95, 8) } }
    if (view) pal(k, 'white', .7); else pal(k, 'roof'); roof(k, U, 1.08, 2.56, .34, .04, -4.28, 4.28, 14); k.mr = null; k.tint(.62, .5, .36); roof(k, 'wood', .96, 2.52, .3, .015, L0, L1, 8); pal(k, 'iron'); for (const z of [-2.4, 0, 2.4]) { k.cylY(U, .3, 2.93, z, .07, .1, 12); k.lathe(U, .3, 2.98, z, [[.12, 0], [.1, .03], [0, .05]], 12) }
    // 內裝：地板、座椅、燈、乘客
    k.mr = null; k.tint(.42, .3, .2); k.box('wood', 0, F + .02, 0, 1.9, .04, 6.9, 0); for (let i = 0; i < (view ? 5 : 6); i++) { const z = -2.75 + i * 1.12; for (const x of S) { if (view) { pal(k, 'red', .5); k.box(U, x * .55, F + .42, z, .7, .1, .42, .03); k.box(U, x * .55, F + .75, z + .22, .7, .62, .08, .03) } else { k.mr = null; k.tint(.55, .36, .22); k.box('wood', x * .55, F + .42, z, .72, .05, .42, .01); k.box('wood', x * .55, F + .72, z + .22, .72, .55, .04, .01) } if (q() < .72) seated(k, x * (.42 + q() * .3), F + .48, z - .02, q) } }
    pal(k, 'lamp'); for (const z of [-2, 0, 2]) k.sphere(U, 0, 2.55, z, .065, 10, 8); pal(k, 'brass'); for (const z of [-2, 0, 2]) k.cylY(U, 0, 2.66, z, .03, .14, 8); void body
    this.body(k); for (const e of S) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .15), textMat(name, view ? { bg: '#d8ccaa', fg: '#1c3c46', w: 512, h: 52, font: '700 40px "Noto Serif TC",serif' } : { bg: '#4a1f10', fg: '#e8cf96', w: 512, h: 52, font: '700 40px "Noto Serif TC","PMingLiU",serif' })); m.position.set(e * (W + .031), 2.46 - (view ? 0 : .02), 0); m.rotation.y = e * Math.PI / 2; this.g.add(m) }
  }
}
/** 有蓋貨車 */
export class Boxcar extends Vehicle {
  constructor(label: string, dirt = .7, tint: [number, number, number] = [.4, .17, .1], name = '貨車') {
    super(name, 6.7, 8.5, dirt); this.bf = this.bb = 1.95; const k = new Kit(), S = [-1, 1], F = .82; bogie(k, -1.95, 1.0, .3, this.wheels); bogie(k, 1.95, 1.0, .3, this.wheels); pal(k, 'frame'); k.box(U, 0, F - .1, 0, 1.7, .16, 6.2, .02); coupler(k, -3.12, -1); coupler(k, 3.12, 1)
    k.mr = null; k.tint(...tint); for (const x of S) { k.box('wood', x * .97, 1.65, 0, .05, 1.66, 6.1, .01, 1.4); k.tint(tint[0] * .8, tint[1] * .8, tint[2] * .8); k.box('wood', x * 1.01, 1.6, .15, .05, 1.5, 1.7, .012, 1.4); k.tint(...tint) } for (const e of S) k.box('wood', 0, 1.65, e * 3.05, 1.94, 1.66, .05, .01, 1.4)
    pal(k, 'iron'); for (const x of S) { for (const z of [-3.0, -2, -1, 1.35, 2.2, 3.0]) k.box(U, x * 1.0, 1.65, z, .03, 1.66, .06, .004); k.beam(U, v(x * 1.0, .9, -2.95), v(x * 1.0, 2.4, -1.05), .02, .05); k.beam(U, v(x * 1.0, .9, 2.95), v(x * 1.0, 2.4, 1.4), .02, .05); k.box(U, x * 1.05, 2.42, .15, .03, .05, 3.2, .004); k.box(U, x * 1.05, .84, .15, .03, .04, 3.2, .004); k.box(U, x * 1.045, 1.6, .75, .03, .3, .05, .006); for (const y of [1.0, 2.2]) k.box(U, x * 1.04, y, .15, .012, .06, 1.7, 0) } for (const e of S) for (const y of [1.1, 1.4, 1.7, 2.0, 2.3]) k.box(U, .7, y, e * 3.1, .3, .025, .03, 0)
    pal(k, 'roof'); roof(k, U, 1.06, 2.46, .26, .035, -3.15, 3.15, 12); this.body(k); for (const e of S) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.95, .34), textMat(label, { bg: '#e6dcc2', fg: '#8c1f14', w: 384, h: 138, font: '800 92px "Noto Sans TC","Microsoft JhengHei",sans-serif' })); m.position.set(e * 1.038, 1.75, .15); m.rotation.y = e * Math.PI / 2; this.g.add(m) }
  }
}
/** 柴油車頭「山嵐號」 */
export class Diesel extends Vehicle {
  stack = v(.0, 2.62, -1.6); lampAt = v(0, 1.95, -3.75); lampMat: THREE.MeshStandardMaterial; cabin = new THREE.Group()
  constructor(dirt = .12) {
    super('山嵐號', 7.4, 21, dirt); this.bf = this.bb = 2.0; const k = new Kit(), S = [-1, 1]; bogie(k, -2.0, 1.25, .3, this.wheels); bogie(k, 2.0, 1.25, .3, this.wheels)
    pal(k, 'frame'); k.box(U, 0, .74, 0, 1.9, .2, 7.1, .02); k.box(U, 0, .5, 0, 1.3, .36, 1.4, .04); pal(k, 'red'); for (const e of S) k.box(U, 0, .74, e * 3.56, 2.0, .34, .06, .012); coupler(k, -3.6, -1); coupler(k, 3.6, 1); pal(k, 'cream'); for (const e of S) for (let i = -3; i <= 3; i++) k.at(i * .28, .74, e * 3.594, () => k.box(U, 0, 0, 0, .07, .3, .004, 0), 0, 0, .5)
    // 引擎罩
    pal(k, 'blue'); k.box(U, 0, 1.38, -1.95, 1.36, 1.1, 3.0, .07); k.box(U, 0, 1.38, 2.35, 1.36, 1.1, 2.1, .07); pal(k, 'cream'); for (const x of S) for (const [z, d] of [[-1.95, 2.9], [2.35, 2.0]]) k.box(U, x * .684, 1.1, z, .006, .12, d, 0)
    pal(k, 'frame'); for (const x of S) { for (const z of [-3.0, -2.2, -1.4, 1.9, 2.7]) { k.box(U, x * .682, 1.56, z, .012, .5, .62, 0); pal(k, 'blue', .7); for (let i = 0; i < 8; i++) k.at(x * .69, 1.36 + i * .058, z, () => k.box(U, 0, 0, 0, .03, .008, .58, 0), 0, 0, x * -.6); pal(k, 'frame') } } k.box(U, 0, 1.45, -3.46, .9, .6, .02, .005); pal(k, 'iron'); for (let i = 0; i < 9; i++) k.box(U, 0, 1.2 + i * .065, -3.475, .86, .016, .02, 0)
    k.cylY(U, 0, 2.15, -1.6, .09, .5, 16); pal(k, 'dark'); k.cylY(U, 0, 2.401, -1.6, .075, .004, 14)
    // 走道欄杆
    pal(k, 'cream'); for (const x of S) { k.pipe(U, [[x * .92, 1.75, -3.45], [x * .92, 1.75, -.5]], .016, 6); k.pipe(U, [[x * .92, 1.75, 1.35], [x * .92, 1.75, 3.45]], .016, 6); for (const z of [-3.45, -2.5, -1.5, -.55, 1.4, 2.4, 3.45]) k.cylY(U, x * .92, 1.3, z, .015, .92, 6) }
    // 駕駛室
    pal(k, 'blue'); for (const x of S) { k.box(U, x * .97, 1.35, .4, .05, 1.06, 1.75, .01); k.box(U, x * .97, 2.68, .4, .05, .2, 1.75, .01); for (const z of [-.43, .4, 1.23]) k.box(U, x * .97, 2.23, z, .05, .72, .1, .01) } for (const z of [-.45, 1.25]) { k.box(U, 0, 1.35, z, 1.9, 1.06, .05, .01); k.box(U, 0, 2.68, z, 1.9, .2, .05, .01); for (const x of [-.93, 0, .93]) k.box(U, x, 2.23, z, .1, .72, .05, .01) } k.box(U, 0, .87, .4, 1.9, .05, 1.7, 0)
    pal(k, 'cream'); for (const x of S) k.box(U, x * .997, 1.1, .4, .006, .12, 1.7, 0); pal(k, 'cream'); roof(k, U, 1.06, 2.78, .2, .04, -.65, 1.45, 12); k.mr = null; k.tint(1); for (const x of S) k.box('glass', x * .97, 2.23, .4, .01, .7, 1.6, 0); for (const z of [-.45, 1.25]) k.box('glass', 0, 2.23, z, 1.8, .7, .01, 0)
    pal(k, 'black'); for (const e of S) { k.box(U, 0, 2.0, e < 0 ? -3.4 : 3.34, .5, .2, .16, .03) } pal(k, 'lampR'); for (const x of [-.7, .7]) k.cylZ(U, x, 1.0, 3.6, .05, .03, 14); this.body(k)
    this.lampMat = fx(new THREE.MeshStandardMaterial({ color: 0x665f4c, emissive: 0xfff0cc, emissiveIntensity: 1, roughness: .15 }), 'lamp'); for (const x of [-.12, .12]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .03, 18).rotateX(Math.PI / 2), this.lampMat); l.position.set(x, 2.0, -3.49); this.g.add(l) }
    // 儀表台（駕駛視角）
    const c = new Kit(); pal(c, 'frame', 1.5); c.box(U, .42, 1.72, -.2, .95, .5, .35, .03); pal(c, 'iron'); for (const x of [.15, .4, .65]) c.at(x, 1.99, -.12, () => { c.cylY(U, 0, 0, 0, .085, .03, 20) }, 0, .4); pal(c, 'cream'); for (const x of [.15, .4, .65]) c.at(x, 2.002, -.114, () => { c.cylY(U, 0, .012, 0, .072, .01, 20) }, 0, .4); pal(c, 'red'); c.sphere(U, .72, 2.1, .05, .035); pal(c, 'steel'); c.cylY(U, .72, 2.02, .05, .01, .15, 6); pal(c, 'leather'); c.box(U, .5, 1.45, .8, .5, .09, .45, .03); c.box(U, .5, 1.75, 1.02, .5, .55, .08, .03); this.cabin.add(c.build(this.mats)); this.g.add(this.cabin)
    for (const e of S) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.95, .3), textMat('山嵐', { bg: '#d9cfae', fg: '#17404c', w: 384, h: 121, font: '700 86px "Noto Serif TC","PMingLiU",serif' })); m.position.set(e * 1.0, 1.5, .4); m.rotation.y = e * Math.PI / 2; this.g.add(m) }
  }
}
