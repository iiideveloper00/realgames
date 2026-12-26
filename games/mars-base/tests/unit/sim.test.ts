import { test } from 'vitest'
import assert from 'node:assert/strict'
import { newSim, stepSim, stepSuit, outTemp, cap, WATER_PER_O2, type Env } from '../../src/base/sim.ts'
const env = (o: Partial<Env> = {}): Env => ({ sunY: .8, direct: .9, storm: 0, outT: -20, charging: false, inHab: false, nearO2: false, exert: 0, ...o })
const solar = (id: number, o = {}) => ({ id, kind: 'solar' as const, x: 0, z: 0, yaw: 0, linked: true, ok: true, dust: 0, built: 1, ...o })
test('太陽能板接上線才發電，灰塵會讓發電下降', () => {
  const s = newSim(); s.mods.push(solar(3, { linked: false })); stepSim(s, env(), .01); assert.equal(s.gen, 0)
  s.mods[2].linked = true; stepSim(s, env(), .01); const clean = s.gen; assert.ok(clean > 2 && clean < 3.5, String(clean)); s.mods[2].dust = .8; stepSim(s, env(), .01); assert.ok(s.gen < clean * .35)
})
test('電解水產氧且質量守恆', () => {
  const s = newSim(); s.mods[1].ok = true; s.mods.push(solar(3)); const w = s.water, o = s.o2; for (let i = 0; i < 100; i++) stepSim(s, env(), .02)
  assert.ok(s.o2 > o); assert.ok(Math.abs((w - s.water) / (s.o2 - o) - WATER_PER_O2) < 1e-6)
})
test('沒電就跳電，居住艙會變冷；電量不為負也不超過上限', () => {
  const s = newSim(); s.battery = .3; for (let i = 0; i < 400; i++) { stepSim(s, env({ sunY: -1, direct: 0, outT: -80 }), .02); assert.ok(s.battery >= 0 && s.battery <= cap(s)) }
  assert.ok(s.dead.includes('heat')); assert.ok(s.habT < 5)
})
test('沙塵暴幾乎沒有電，也讓板子積灰', () => { const s = newSim(); s.mods.push(solar(3)); stepSim(s, env({ direct: .01, storm: 1 }), 1); assert.ok(s.gen < .3); assert.ok(s.mods[2].dust > .08) })
test('植物有光、水、暖才會長，失溫會受傷', () => {
  const s = newSim(); s.water = 100; s.planted = true; s.mods.push(solar(3), solar(4), { ...solar(5), kind: 'greenhouse' } as any); for (let i = 0; i < 300; i++) stepSim(s, env(), .02); assert.ok(s.grow > .2, String(s.grow))
  const g = s.grow; s.on.green = false; for (let i = 0; i < 800; i++) stepSim(s, env({ sunY: -1, direct: 0, outT: -80 }), .02); assert.ok(s.grow - g < .02); assert.ok(s.plantHealth < 1)
})
test('太空衣在外耗氧、回艙補氧；沒氧會失去意識', () => {
  const s = newSim(); stepSuit(s, env(), 60); assert.ok(s.suitO2 < .42); s.o2 = 5; for (let i = 0; i < 100; i++) stepSuit(s, env({ inHab: true }), .1); assert.ok(s.suitO2 > .99)
  s.suitO2 = 0; for (let i = 0; i < 300; i++) stepSuit(s, env(), .1); assert.equal(s.health, 0)
})
test('氣溫符合火星中緯度範圍', () => { assert.ok(outTemp(14) > -20 && outTemp(14) < -10); assert.ok(outTemp(4) < -75) })
