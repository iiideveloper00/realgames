// 用 NullEngine＋Havok 在 Node 裡直接開車：確認會加速、會轉彎、停得住，而且六輪各自接地。
import { describe, expect, it, beforeAll, vi } from 'vitest'
vi.mock('../../src/mats', () => ({ stick: () => {}, wrapOn: () => {}, M: new Proxy({}, { get: (_, k) => ({ emissiveColor: { set() {} }, getClassName: () => 'M', name: String(k) }) }) }))
import { readFileSync } from 'node:fs'
import HavokPhysics from '@babylonjs/havok'
import { NullEngine } from '@babylonjs/core/Engines/nullEngine'
import { Scene } from '@babylonjs/core/scene'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { HavokPlugin } from '@babylonjs/core/Physics/v2/Plugins/havokPlugin'
import '@babylonjs/core/Physics/joinedPhysicsEngineComponent'
import '@babylonjs/core/Physics/v2/physicsEngineComponent'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox } from '@babylonjs/core/Physics/v2/physicsShape'
import { Quaternion } from '@babylonjs/core/Maths/math.vector'
import { Rover } from '../../src/actors/rover'
let scene: Scene, r: Rover, eng: NullEngine
const step = (n: number) => { for (let i = 0; i < n; i++) { (scene as any)._advancePhysicsEngineStep(1000 / 60); r.root.computeWorldMatrix(true) } }
beforeAll(async () => {
  const bin = readFileSync('node_modules/@babylonjs/havok/lib/esm/HavokPhysics.wasm'); const hk = await HavokPhysics({ wasmBinary: bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength) } as any)
  eng = new NullEngine(); scene = new Scene(eng); scene.enablePhysics(new Vector3(0, -3.71, 0), new HavokPlugin(true, hk)); const pe = scene.getPhysicsEngine() as any
  const g = new TransformNode('g', scene), b = new PhysicsBody(g, 0, false, scene), s = new PhysicsShapeBox(new Vector3(0, -1, 0), Quaternion.Identity(), new Vector3(2000, 2, 2000), scene); s.filterMembershipMask = 1; b.shape = s
  r = new Rover(scene, pe, { height: () => 0, surface: () => 0 } as any, { puff() {} } as any, { roll() {} } as any, new Vector3(0, 1, 0), 0); r.driven = true
})
const info = () => `v ${r.speed.toFixed(2)} yaw ${r.body.getAngularVelocity().y.toFixed(2)} up ${r.up.y.toFixed(3)} air ${r.air} slip ${r.wheels.map(w => w.slip.toFixed(1)).join('/')} N ${r.wheels.map(w => w.load.toFixed(0)).join('/')}`
describe('六輪車物理', () => {
  it('靜止時六輪都著地、車身水平', () => { step(180); console.log('rest', r.root.position.y.toFixed(3), info()); expect(r.air).toBe(0); expect(Math.abs(r.speed)).toBeLessThan(.05); expect(r.up.y).toBeGreaterThan(.999) })
  it('直線加速', () => { r.throttle = 1; for (let i = 0; i < 5; i++) { step(120); console.log('straight', info()) } expect(r.speed).toBeGreaterThan(6) })
  it('高速轉彎不會自己翻，但會側傾', () => { r.throttle = .8; r.steer = 1; let y = 0, up = 1; for (let i = 0; i < 6; i++) { step(30); y = Math.max(y, r.body.getAngularVelocity().y); up = Math.min(up, r.up.y); console.log('turn', info()) } expect(y).toBeGreaterThan(.5); expect(up).toBeGreaterThan(.9); r.steer = 0 })
  it('煞得住', () => { r.throttle = 0; r.brake = 1; step(240); console.log('stop', info()); expect(Math.abs(r.speed)).toBeLessThan(.15); r.brake = 0 })
  it('怎麼翻都不會越彈越高，幾秒內靜下來，扶正後四平八穩', () => {
    r.driven = false; for (const a of [1, 1.3, 1.6, 1.9, 2.4, 3.1]) {
      r.root.position.set(0, 1.4, 0); r.root.rotationQuaternion = Quaternion.RotationYawPitchRoll(0, 0, a); r.body.disablePreStep = false; r.body.setLinearVelocity(Vector3.Zero()); r.body.setAngularVelocity(Vector3.Zero()); step(1); r.body.disablePreStep = true
      let top = 0; for (let i = 0; i < 540; i++) { step(1); top = Math.max(top, r.root.position.y) } expect(top).toBeLessThan(1.9); expect(r.body.getAngularVelocity().length()).toBeLessThan(.15); expect(r.up.y > .98 || r.up.y < .35).toBe(true)   // 不是四輪落地，就是明顯躺著（遊戲會幫忙翻正），不會卡在中間
    }
    r.right(); step(200); expect(r.up.y).toBeGreaterThan(.98); expect(r.air).toBe(0)
  })
})
