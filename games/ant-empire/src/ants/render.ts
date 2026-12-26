// 全部螞蟻共用的合批：四級細度，各一次繪製；影子一律用最粗的那級
import * as THREE from 'three'
import { V } from '../core/math'
import { antGeometry, PARTS, NECK, WAIST, SOCKET, JAW, type PartName, type PartGeo } from './antgeo'
import { chitin } from './parts'
import { Batch } from '../render/batch'
import type { AntBody } from './rig'

const COUNT: Record<PartName, number> = { thorax: 1, head: 1, gaster: 1, mand: 2, scape: 2, funi: 2, femur: 6, tibia: 6, tarsus: 6 }
const cache: Record<PartName, PartGeo>[] = [], AT = {} as Record<PartName, number>; { let k = 0; for (const p of PARTS) { AT[p] = k; k += COUNT[p] } }
const _m = new THREE.Matrix4(), _b = new THREE.Matrix4(), _r = new THREE.Matrix4(), _e = new THREE.Euler(), _x = V(), _y = V(), _z = V(), _o = V(), _pts = [V(), V(), V(), V()]
export class AntRenderer {
  /** 0 特寫、1 近、2 中、3 遠＋影子 */
  sets: Batch[] = []; /** 靠鏡頭太近、正在變淡的同伴：真的半透明，不用網點 */ ghosts!: Batch
  constructor(scene: THREE.Object3D, caps = [2, 8, 40, 110]) {
    caps.forEach((cap, i) => { const lv = (3 - i) as 0 | 1 | 2 | 3, g = (cache[lv] ??= antGeometry(lv)), B = new Batch(scene, PARTS.map((p) => ({ ...g[p], n: COUNT[p] })), (u) => chitin(lv > 1 ? 1 : 0, 24, 0.035, u), cap, lv === 0); B.mesh.name = 'ant' + lv; this.sets.push(B) })
    const g = (cache[1] ??= antGeometry(1)); this.ghosts = new Batch(scene, PARTS.map((p) => ({ ...g[p], n: COUNT[p] })), (u) => chitin(0, 24, 0.035, u, true), 3, false); this.ghosts.mesh.name = 'antGhost'; this.ghosts.mesh.renderOrder = 5
  }
  begin() { for (const s of this.sets) s.n = 0; this.ghosts.n = 0 }
  fade(a: AntBody, k: number) { const S = this.ghosts; if (S.n < S.cap) this.draw(a, S, S.n++, k) }
  push(a: AntBody, lv: number) { while (lv < 3 && this.sets[lv].n >= this.sets[lv].cap) lv++; const S = this.sets[lv]; if (S.n < S.cap) this.draw(a, S, S.n++) }
  /** 其他級的螞蟻也抄一份到最粗級，只給影子用 */
  end() { const F = this.sets[3]; let k = F.n; for (let i = 0; i < 3; i++) for (let j = 0; j < this.sets[i].n && k < F.cap; j++) F.copy(k++, this.sets[i], j); for (let j = 0; j < this.ghosts.n && k < F.cap; j++) F.copy(k++, this.ghosts, j); F.shadowN = k; for (const s of this.sets) s.flush(); this.ghosts.flush() }
  private draw(a: AntBody, S: Batch, row: number, rim = a.hero) {
    const T0 = a.tint, put = (p: PartName, m: THREE.Matrix4, i = 0) => S.set(row, AT[p] + i, m, T0.r, T0.g, T0.b, rim)
    const s = a.s, w = 0.04 * Math.sin(a.phase * 12.566) * Math.min(1, a.vel.length() / 10)
    _b.makeRotationFromQuaternion(a.q); _b.scale(_x.set(s, s, s)); _b.setPosition(_o.copy(a.c).addScaledVector(a.n, (a.lift + w) * s).addScaledVector(a.f, a.reach * s)); put('thorax', _b)
    const T = a.t
    // 腹部
    _r.makeRotationFromEuler(_e.set(a.gasterP + 0.03 * Math.sin(T * 2.1), 0.05 * Math.sin(T * 1.3) - a.turn * 0.05, 0)); _r.scale(_x.setScalar(a.gasterS)); _r.setPosition(WAIST); put('gaster', _m.multiplyMatrices(_b, _r))
    // 頭
    _r.makeRotationFromEuler(_e.set(a.headP + 0.03 * Math.sin(T * 3.3), a.headY + 0.06 * Math.sin(T * 1.7), 0.03 * Math.sin(T * 2.3))); _r.scale(_x.setScalar(a.headS)); _r.setPosition(NECK); const H = _m.multiplyMatrices(_b, _r).clone(); put('head', H)
    for (const k of [1, -1]) { const j = k > 0 ? 0 : 1
      _r.makeRotationFromEuler(_e.set(0, k > 0 ? a.jaw * 0.9 : -a.jaw * 0.9, k > 0 ? 0 : Math.PI)); _r.setPosition(JAW.x * k, JAW.y, JAW.z); put('mand', _m.multiplyMatrices(H, _r), j)
      // 觸角：柄節外張，鞭節向前下方探，左右不同步地點地
      const f = a.feel, ay = k * (0.72 + 0.26 * Math.sin(T * 3.1 + k) * f), ax = -0.42 + 0.22 * Math.sin(T * 4.3 + k * 1.7) * f, L1 = 1.28, L2 = 1.72
      _z.set(Math.sin(ay) * Math.cos(ax), -Math.sin(ax), Math.cos(ay) * Math.cos(ax)); _o.set(SOCKET.x * k, SOCKET.y, SOCKET.z); const tip = _pts[0].copy(_o).addScaledVector(_z, L1)
      put('scape', _m.multiplyMatrices(H, bone(_o, tip, _y.set(0, 1, 0))), j)
      const by = k * (0.16 - 0.32 * Math.sin(T * 3.7 + k * 2.2) * f), bx = 0.5 + 0.38 * Math.sin(T * 6.1 + k * 2.6) * f; _pts[1].set(Math.sin(by) * Math.cos(bx), -Math.sin(bx), Math.cos(by) * Math.cos(bx)).multiplyScalar(L2).add(tip)
      put('funi', _m.multiplyMatrices(H, bone(tip, _pts[1], _y.set(0, 1, 0))), j)
    }
    for (let i = 0; i < 6; i++) { a.leg(i, _pts); put('femur', bone(_pts[0], _pts[1], a.n, s), i); put('tibia', bone(_pts[1], _pts[2], a.n, s), i); put('tarsus', bone(_pts[2], _pts[3], a.n, s), i) }
  }
}
const _bm = new THREE.Matrix4(), _bx = V(), _by = V(), _bz = V()
/** 單位長度沿 +z 的零件，擺到 a→b */
export function bone(a: THREE.Vector3, b: THREE.Vector3, up: THREE.Vector3, thick = 1) {
  _bz.copy(b).sub(a); const l = _bz.length() || 1e-4; _bz.divideScalar(l); _bx.crossVectors(up, _bz); if (_bx.lengthSq() < 1e-6) _bx.set(1, 0, 0); _bx.normalize(); _by.crossVectors(_bz, _bx)
  return _bm.makeBasis(_bx.multiplyScalar(thick), _by.multiplyScalar(thick), _bz.multiplyScalar(l)).setPosition(a)
}
