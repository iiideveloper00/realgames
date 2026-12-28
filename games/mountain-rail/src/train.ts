/** 把一列車擺到路線上：車體姿態、車輪、連桿 */
import * as THREE from 'three'
import { Path } from './route.ts'
import { LogCar, MailCar, WorkCar, MarketCar } from './cars.ts'
import { Vehicle, Wheels, Steam, Tender, Coach, Boxcar, Diesel, Plow } from './loco.ts'
const P = { x: 0, y: 0, z: 0 }, a = new THREE.Vector3(), b = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), M = new THREE.Matrix4(), R = new THREE.Matrix4(), AX = [-1.35, -.25, .85]
const wheelBasis = new THREE.Matrix4(), driverBasis = new THREE.Matrix4()
export type CarKind = 'steam' | 'tender' | 'coach' | 'coach2' | 'view' | 'med' | 'wood' | 'diesel' | 'mail' | 'work' | 'log1' | 'log2' | 'log3' | 'plow' | 'market'
const cache = new Map<string, Vehicle>()
export function car(kind: CarKind): Vehicle {
  let c = cache.get(kind); if (!c) {
    c = kind === 'steam' ? new Steam() : kind === 'tender' ? new Tender() : kind === 'coach' ? new Coach('檜木客車', 11) : kind === 'coach2' ? new Coach('檜木客車 二號', 29) : kind === 'view' ? new Coach('雲海觀景車', 41, true, .1) : kind === 'med' ? new Boxcar('急件 醫藥', .3) : kind === 'wood' ? new Boxcar('林務 貨運', .75, [.26, .24, .2]) : kind === 'mail' ? new MailCar() : kind === 'work' ? new WorkCar() : kind === 'plow' ? new Plow() : kind === 'market' ? new MarketCar() : kind.startsWith('log') ? new LogCar(+kind[3] * 13) : new Diesel(); c.shade(); cache.set(kind, c)
  } return c
}
/** 火車頭零件多，開場時分段組裝 */
export function* sliced(kind: 'steam') { if (cache.has(kind)) return; const c = new Steam(.55, false); yield* c.make(); yield; c.shade(); yield; if (!cache.has(kind)) cache.set(kind, c) }
export class Train {
  g = new THREE.Group(); cars: Vehicle[] = []; off: number[] = []; wh = new Wheels(); dist = 0; drv = 0
  constructor() { this.g.add(this.wh.big, this.wh.small) }
  setup(kinds: CarKind[]) { this.restPath = null; for (const c of this.cars) this.g.remove(c.g); this.cars = kinds.map(car); this.off = []; let o = 0; this.cars.forEach((c, i) => { if (i) o += (this.cars[i - 1].len + c.len) / 2 + .1; this.off.push(o); this.g.add(c.g) }) }
  get steam() { return this.cars[0] instanceof Steam ? this.cars[0] as Steam : null }
  get loco() { return this.cars[0] }
  private restPath: Path | null = null
  private restS: number[] = []
  private restRoll: number[] = []
  private restFacing = 0; private restDist = 0; private restDrv = 0
  /** s＝各車中心里程；facing＝車頭朝向；drv＝動輪轉角 */
  place(p: Path, s: number[], facing: 1 | -1, roll: number[], shake = 0, t = 0, off?: (s: number) => number) {
    // 月台等玩家推汽門。只有整列車姿態完全沒變時才重用輪軸矩陣。
    if (!shake && !off) {
      let same = this.restPath === p && facing === this.restFacing && this.dist === this.restDist && this.drv === this.restDrv
      for (let i = 0; i < this.cars.length; i++) {
        if (s[i] !== this.restS[i] || roll[i] !== this.restRoll[i]) same = false
        this.restS[i] = s[i]; this.restRoll[i] = roll[i]
      }
      if (same) return
      this.restPath = p; this.restFacing = facing; this.restDist = this.dist; this.restDrv = this.drv
    } else this.restPath = null
    let nb = 0, ns = 0, radius = -1
    for (let i = 0; i < this.cars.length; i++) {
      const c = this.cars[i], sa = s[i] + facing * c.bf, sb = s[i] - facing * c.bb; p.pos(sa, P); a.set(P.x, P.y, P.z); p.pos(sb, P); b.set(P.x, P.y, P.z); if (off) { const ta = p.at(p.th, sa), tb = p.at(p.th, sb), oa = off(sa), ob = off(sb); a.x += Math.cos(ta) * oa; a.z += Math.sin(ta) * oa; b.x += Math.cos(tb) * ob; b.z += Math.sin(tb) * ob } Z.copy(b).sub(a).normalize(); X.crossVectors(UP, Z).normalize(); Y.crossVectors(Z, X); a.lerp(b, c.bf / (c.bf + c.bb))
      M.makeBasis(X, Y, Z); M.setPosition(a); const r = roll[i] ?? 0, w = shake * (Math.sin(t * 9 + i * 2.1) * .5 + Math.sin(t * 5.3 + i) * .5)
      if (Math.abs(r) > .02) { const e = Math.sign(r) * -.4; M.multiply(R.makeTranslation(e, 0, 0)).multiply(R.makeRotationZ(r)).multiply(R.makeTranslation(-e, 0, 0)) } else M.multiply(R.makeRotationZ(r))
      c.m.copy(M); c.g.matrix.copy(M); if (w) { c.g.matrix.multiply(R.makeRotationZ(w * .006)).multiply(R.makeTranslation(0, w * .006, 0)) } c.g.matrixWorldNeedsUpdate = true
      for (const q of c.wheels) {
        if (radius !== q.r) { radius = q.r; wheelBasis.makeRotationX(-this.dist / radius).scale(X.setScalar(radius / .3).setX(1)) }
        R.copy(wheelBasis).setPosition(0, radius, q.z); this.wh.small.setMatrixAt(ns++, R.premultiply(M))
      }
      if (c instanceof Steam) { driverBasis.makeRotationX(-this.drv); for (const z of AX) { R.copy(driverBasis).setPosition(0, .42, z); this.wh.big.setMatrixAt(nb++, R.premultiply(M)) } c.pose(this.drv) }
    }
    this.upload(this.wh.big, nb); this.upload(this.wh.small, ns)
  }
  private upload(m: THREE.InstancedMesh, count: number) {
    m.count = count; m.visible = !!count
    if (!count) return
    const buf = m.instanceMatrix
    buf.clearUpdateRanges(); buf.addUpdateRange(0, count * 16); buf.needsUpdate = true
  }
}
