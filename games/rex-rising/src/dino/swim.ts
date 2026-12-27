import * as THREE from 'three'
import type { DinoMesh } from './model'
import { clamp, damp, lerp, wrap } from '../core/g'
/** 滄龍的泳姿：前半身穩、後半身側向行波（鰻式＋尾鰭推進），速度決定頻率。位置＝身體中心。 */
const e = new THREE.Euler()
export class Swim {
  x = 0; y = -2; z = 0; yaw = 0; pitch = 0; roll = 0; speed = 0; jaw = 0; w = Math.random() * 9; turn = 0; private ly = 0; private t = Math.random() * 9
  constructor(public d: DinoMesh, public S: number) {}
  mouth(o: THREE.Vector3) { const m = this.d.asset.meta.mouth!; o.set(m[0], m[1], m[2]).sub(this.d.rest.head); return this.d.bones.head.localToWorld(o) }
  update(dt: number) {
    if (dt <= 0) return
    this.t += dt; const L = this.d.asset.meta.len * this.S, f = clamp(this.speed / (L * 0.62) + 0.16, 0.16, 1.7); this.w += f * Math.PI * 2 * dt
    this.turn = damp(this.turn, wrap(this.yaw - this.ly) / dt, 6, dt); this.ly = this.yaw; if (this.d.still) { this.d.position.set(this.x, this.y, this.z); return }
    const amp = lerp(0.06, 0.20, clamp(this.speed / (L * 0.8))), d = this.d, B = d.bones, rot = (n: string, x: number, y: number, z: number) => { const b = B[n]; if (b) { e.set(x, y, z, 'YXZ'); b.quaternion.setFromEuler(e) } }
    d.position.set(this.x, this.y, this.z); d.scale.setScalar(this.S); e.set(this.pitch, this.yaw, this.roll - clamp(this.turn * 0.35, -0.5, 0.5), 'YXZ'); d.quaternion.setFromEuler(e)
    const T = clamp(this.turn * 0.22, -0.4, 0.4), s = (k: number) => Math.sin(this.w - k)
    rot('root', 0, s(0) * amp * 0.22, 0); rot('spine1', 0, -s(0.2) * amp * 0.25 + T * 0.4, 0); rot('chest', 0, -s(0.1) * amp * 0.15 + T * 0.4, 0); rot('neck1', -this.pitch * 0.12, T * 0.5, 0); rot('head', -this.jaw * 0.16, T * 0.4 + s(0) * amp * 0.1, 0)
    for (let i = 1; i <= 6; i++) rot('tail' + i, 0, s(0.45 + i * 0.62) * amp * (0.35 + i * 0.32) - T * 0.35, 0)
    const jr = THREE.MathUtils.degToRad(d.asset.meta.jawOpen ?? 0); rot('jaw', -jr * (1 - clamp(this.jaw, 0, 1.9)), 0, 0)
    const fl = Math.sin(this.t * 1.3) * 0.12, br = clamp(this.turn * 0.4, -0.4, 0.4); rot('padF.L', 0.05 + br, 0.12 + fl * 0.4, fl); rot('padF.R', 0.05 - br, -0.12 - fl * 0.4, -fl); rot('padB.L', 0, 0.2 - fl * 0.4, -fl * 0.7); rot('padB.R', 0, -0.2 + fl * 0.4, fl * 0.7)
  }
}
