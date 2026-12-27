import '@babylonjs/core/Physics/joinedPhysicsEngineComponent';
import '@babylonjs/core/Physics/v2/physicsEngineComponent';
import { HavokPlugin } from '@babylonjs/core/Physics/v2/Plugins/havokPlugin';
import { PhysicsShape } from '@babylonjs/core/Physics/v2/physicsShape';
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody';
import { PhysicsMotionType, PhysicsShapeType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin';
import { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector';
import { PhysicsShapeBox } from '@babylonjs/core/Physics/v2/physicsShape';
import HavokPhysics from '@babylonjs/havok';
import wasm from '@babylonjs/havok/lib/esm/HavokPhysics.wasm?url';
import type { Scene } from '@babylonjs/core/scene';
import { inFrames } from '../core/util';
import type { Terrain } from './terrain';
import type { Machine } from '../machines/base';

export async function initPhysics(scene: Scene) { const hk = await HavokPhysics({ locateFile: () => wasm }); const p = new HavokPlugin(true, hk); scene.enablePhysics(new Vector3(0, -9.81, 0), p); return p; }

/** 高度場碰撞：每塊 33x33，地形變動後節流重建 */
export class GroundCollider {
  private b: (PhysicsBody | null)[] = []; private dirty = new Set<number>(); private t = 0; private n: TransformNode[] = [];
  constructor(readonly ter: Terrain, readonly scene: Scene) { for (let k = 0; k < ter.chunks.length; k++) { this.b.push(null); this.n.push(new TransformNode('gc' + k, scene)); this.dirty.add(k); } }
  mark(k: number) { this.dirty.add(k); }
  update(dt: number, all = false) { this.t -= dt; if (!this.dirty.size || (this.t > 0 && !all)) return; this.t = .3; let left = 2; for (const k of this.dirty) { this.dirty.delete(k); this.make(k); if (!all && !--left) break; } }
  async prepare() {
    const keys = [...this.dirty];
    await inFrames('collider', keys.length, i => { this.make(keys[i]); this.dirty.delete(keys[i]); });
    this.t = .3;
  }
  private make(k: number) {
    const c = this.ter.chunks[k], s = this.ter.soil, N = 33, st = s.chunk / (N - 1), d = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) d[(N - 1 - j) * N + i] = s.h[(c.cj * s.chunk + j * st) * s.S + c.ci * s.chunk + i * st];
    const w = s.chunk * s.cell, sh = new PhysicsShape({ type: PhysicsShapeType.HEIGHTFIELD, parameters: { numHeightFieldSamplesX: N, numHeightFieldSamplesZ: N, heightFieldSizeX: w, heightFieldSizeZ: w, heightFieldData: d } }, this.scene); sh.material = { friction: .9, restitution: 0 }; let b = this.b[k]; if (!b) { this.n[k].position.set(c.cx, 0, c.cz); this.n[k].computeWorldMatrix(true); b = this.b[k] = new PhysicsBody(this.n[k], PhysicsMotionType.STATIC, false, this.scene); } const old = b.shape; b.shape = sh; old?.dispose();
  }
}
/** 機具車體：運動學方塊，會把三角錐撞開 */
export class Hull {
  node: TransformNode; body: PhysicsBody;
  constructor(readonly m: Machine, scene: Scene, h = 2.2) { this.node = new TransformNode('hull', scene); this.node.rotationQuaternion = Quaternion.Identity(); this.body = new PhysicsBody(this.node, PhysicsMotionType.ANIMATED, false, scene); const s = new PhysicsShapeBox(new Vector3(0, h / 2 + .1, 0), Quaternion.Identity(), new Vector3(m.wid + .5, h, m.len + 1), scene); this.body.shape = s; this.body.disablePreStep = false; }
  update() {
    const root = this.m.root, pos = this.node.position, rot = this.node.rotationQuaternion!;
    if (!root.isEnabled()) { if (pos.y !== -50) pos.y = -50; return; }
    if (!pos.equals(root.position)) pos.copyFrom(root.position);
    if (!rot.equals(root.rotationQuaternion!)) rot.copyFrom(root.rotationQuaternion!);
  }
}
