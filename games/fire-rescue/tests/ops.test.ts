import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Winch, Pump, Block, blow } from '../src/sim/ops.ts'
import { FireSim } from '../src/sim/fire.ts'
import { Level, type LevelDef } from '../src/sim/level.ts'
const box: LevelDef = { id: 't', w: 16, d: 8, h: 3, rooms: [{ id: 'a', x: 0.5, z: 0.5, w: 7, d: 7, floor: 'concrete', wall: 'concrete' }, { id: 'b', x: 7.5, z: 0.5, w: 8, d: 7, floor: 'concrete', wall: 'concrete' }], doors: [], wins: [], props: [], victims: [], ignite: [], spawn: { x: 1, z: 1, yaw: 0 }, exits: [{ x: 0.5, z: 0.5, w: 2, d: 2 }] }
test('絞盤：一直按會彈掉，鬆一下就能拉到底', () => {
  const a = new Winch(19); a.on = true; let r = ''; for (let i = 0; i < 400 && !r; i++) r = a.step(1 / 60, true); assert.equal(r, 'snap'); assert.ok(a.pos > 2 && a.pos < 6, String(a.pos))
  const b = new Winch(19); b.on = true; r = ''; let t = 0; while (!r && t < 90) { t += 1 / 60; r = b.step(1 / 60, b.ten < 0.75 && !(b.ten > 0.3 && b.v < 0.2)) } assert.equal(r, 'home'); assert.ok(t > 14 && t < 45, `${t}`)
})
test('絞盤：車子燒著時拉得慢、繃得快', () => { const a = new Winch(19), b = new Winch(19); a.on = b.on = true; for (let i = 0; i < 60; i++) { a.step(1 / 60, true); b.step(1 / 60, true, 1) } assert.ok(b.pos < a.pos * 0.7); assert.ok(b.ten > a.ten * 1.8) })
test('手抬泵：車上的水會用完，拉三下就源源不絕', () => { const p = new Pump(20); for (let i = 0; i < 60 * 22; i++) p.step(1 / 60, 1); assert.ok(p.dry && p.press < 0.3); assert.equal(p.cord(0.1), 'weak'); assert.equal(p.cord(), 'cough'); assert.equal(p.cord(), 'cough'); assert.equal(p.cord(), 'run'); for (let i = 0; i < 200; i++) p.step(1 / 60, 1); assert.ok(p.press > 1.1 && !p.dry) })
test('拖著走的車：佔的格子跟著走，火也跟著走，原地恢復', () => {
  const s = new FireSim(new Level(box)), b = new Block(s, 4, 4, 4.4, 1.8, 1.45); b.flare(0.8); const f = b.fire(); assert.ok(f > 0.3); const at = s.L.idx(4, 4), k = b.cells.length; assert.ok(s.L.blocked(at))
  for (let x = 4; x <= 12; x += 0.05) b.move(x, 4); assert.ok(Math.abs(b.fire() - f) < 1e-6); assert.equal(b.cells.length, k); assert.equal(s.L.blocked(at), false); assert.equal(s.burn[at], 0); assert.ok(s.L.blocked(s.L.idx(12, 4))); b.drown(); assert.equal(b.fire(), 0)
  s.kindle([{ x: 4, z: 4, r: 1 }]); assert.equal(s.burn[at], 0, '空地不會自己燒起來') })
test('風機：近的煙先散', () => { const s = new FireSim(new Level(box)); for (const z of s.z) { z.s = 2; z.dens = 1; z.T = 200 } for (let i = 0; i < 600; i++) blow(s, [0, 1], 1, 1 / 60); assert.ok(s.z[0].s < 0.2, String(s.z[0].s)); assert.ok(s.z[1].s > s.z[0].s) })
