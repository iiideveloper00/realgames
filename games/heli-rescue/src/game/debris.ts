import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import type { Scene } from '@babylonjs/core/scene'
import { Geo } from '../core/geo'
import { mats } from '../core/mats'
import { boxUV } from '../ships/ship'
import type { Waves } from '../sea/waves'
import { clamp, V } from '../core/math'
/** 會浮、會撞、會翻滾的箱體：四角取浪高算浮力，全部交給 Havok。一次繪製。 */
export class Debris {
  items: { n: TransformNode; b: PhysicsBody; m: number }[] = []; private mesh: Mesh; private mat: Float32Array; private col: Float32Array; private v = V(); private w = V(); private c = V(); private p = V(); private f = V()
  constructor(private scene: Scene, private size: Vector3, private max: number, tex: 'cont' | 'cloth' = 'cont', private density = 0.32) { const g = new Geo(); boxUV(g, size.x, size.y, size.z); this.mesh = g.build('debris', scene, mats.surf(tex, { bump: 1.1 })); this.mesh.alwaysSelectAsActiveMesh = true; this.mat = new Float32Array(max * 16); this.col = new Float32Array(max * 4).fill(1); this.mesh.thinInstanceSetBuffer('matrix', this.mat, 16, false); this.mesh.thinInstanceSetBuffer('color', this.col, 4, false); this.mesh.receiveShadows = true }
  add(p: Vector3, q: Quaternion, v: Vector3, c: [number, number, number]) { if (this.items.length >= this.max) return; const i = this.items.length, n = new TransformNode('db', this.scene); n.position.copyFrom(p); n.rotationQuaternion = q.clone(); const b = new PhysicsBody(n, PhysicsMotionType.DYNAMIC, false, this.scene), s = new PhysicsShapeBox(V(), Quaternion.Identity(), this.size, this.scene); s.material = { friction: 0.35, restitution: 0.1 }; b.shape = s; const m = this.size.x * this.size.y * this.size.z * 1000 * this.density; b.setMassProperties({ mass: m }); b.setLinearVelocity(v); b.setAngularVelocity(V(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)); this.items.push({ n, b, m }); this.col.set([c[0], c[1], c[2], 1], i * 4); this.mesh.thinInstanceBufferUpdated('color') }
  step(w: Waves, wind: Vector3) { const S = this.size; for (const it of this.items) { it.b.getLinearVelocityToRef(this.v); it.b.getAngularVelocityToRef(this.w); const o = it.n.position, vol = it.m / this.density / 4; let wet = 0; for (let k = 0; k < 4; k++) { this.p.set((k & 1 ? 0.42 : -0.42) * S.x, 0, (k & 2 ? 0.42 : -0.42) * S.z).rotateByQuaternionToRef(it.n.rotationQuaternion!, this.c); this.c.addInPlace(o); const s = w.sample(this.c.x, this.c.z), sub = clamp((s.h - this.c.y) / S.y + 0.5); if (sub <= 0) continue; wet += sub / 4; const rx = this.c.x - o.x, ry = this.c.y - o.y, rz = this.c.z - o.z, vx = this.v.x + this.w.y * rz - this.w.z * ry, vy = this.v.y + this.w.z * rx - this.w.x * rz, vz = this.v.z + this.w.x * ry - this.w.y * rx, d = it.m * 0.5 * sub; this.f.set((s.vx - vx) * d, vol * 9.81 * sub + (s.vy - vy) * d * 1.3, (s.vz - vz) * d); it.b.applyForce(this.f, this.c) } if (wet > 0) { it.b.setAngularVelocity(this.w.scaleInPlace(0.985)) } else it.b.applyForce(this.f.set(wind.x * it.m * 0.02, 0, wind.z * it.m * 0.02), o) } }
  render() { this.items.forEach((it, i) => it.n.computeWorldMatrix(true).copyToArray(this.mat, i * 16)); this.mesh.thinInstanceCount = this.items.length; if (this.items.length) this.mesh.thinInstanceBufferUpdated('matrix'); this.mesh.setEnabled(this.items.length > 0) }
  dispose() { for (const i of this.items) { const s = i.b.shape; i.b.dispose(); s?.dispose(); i.n.dispose() } this.items = []; this.mesh.dispose() }
}
