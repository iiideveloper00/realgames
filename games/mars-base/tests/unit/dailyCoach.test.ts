import { expect, it, vi } from 'vitest'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { DailyRun } from '../../src/game/daily'
import { Launch } from '../../src/game/exped'
import { StarGaze } from '../../src/game/stargaze'
import { Game } from '../../src/game/game'
import { STEPS, ICE, ICE_R } from '../../src/game/story'
vi.mock('../../src/ui/view', () => ({ VP: {}, at() {}, sty() {}, cls() {} }))
const nop = () => {}
function setup(type: string) {
  const run: any = new DailyRun({ type, seed: 1 } as any)
  const g: any = {
    main: { flags: {} }, hero: { pos: Vector3.Zero() }, knows: () => false,
    rover: { root: { absolutePosition: new Vector3(1, 0, 4) }, right: vi.fn(), gain() {}, flipped: 0 },
    mode: 'walk', snd: { thud() {}, gate() {} }, hud: { assisting: vi.fn(), toast() {} },
  }
  return { run, g }
}
it('快遞徒步先指車，穿旗門要開車，翻車先讓玩家做', () => {
  const { run, g } = setup('rally')
  run.ps = [Vector3.Zero(), new Vector3(30, 0, 30)]
  run.total = 2
  expect(run.at(g)).toBe(g.rover.root.absolutePosition)
  run.tick(g, .05)
  expect(run.got).toBe(0)
  g.mode = 'drive'
  run.tick(g, .05)
  expect(run.got).toBe(1)
  g.rover.flipped = 21
  run.tick(g, .05)
  expect(g.rover.right).not.toHaveBeenCalled()
  g.rover.flipped = 41
  run.tick(g, .05)
  expect(g.rover.right).toHaveBeenCalledOnce()
  expect(g.hud.assisting).toHaveBeenCalledOnce()
  expect(g.main.flags.k_right).toBeUndefined()
})
it.each([
  [true, 5, 0, true, 1, false],
  [true, 0, 10, true, 0, false],
  [true, 0, 0, false, 1, false],
  [false, 0, 0, true, 2, true],
  [true, 0, 0, true, 2, true],
] as const)('主線已學 %s、摔過 %i 次、偏離 %i 公尺、有推力 %s，按本次降落教學', (known, miss, dx, thrust, minStars, manual) => {
  const { run, g } = setup('land')
  if (known) g.main.flags.k_land = 1
  Object.setPrototypeOf(g, Game.prototype)
  delete g.knows
  g.run = run
  g.w = { terrain: { surface: () => 0 }, cam: { position: Vector3.Zero() }, dust: { puff: nop } }
  Object.assign(g.hud, { input: { mx: 0, my: 0 }, gesture: nop, action: nop, gauge: nop, praise: nop })
  Object.assign(g.snd, { loop: nop, big: nop, ok: nop, pick: nop })
  Object.assign(g, { jolt: nop, startMini(m: any) { g.mini = m; g.mode = 'mini' }, endMini() { g.mode = 'walk' } })
  run.wait = 0
  run.tick(g, .04)
  const m = g.mini
  m.cam = nop
  m.o.miss = miss; m.o.wind = 0
  m.ship = { thr: 0, set: nop, update: nop }
  m.ring = { position: Vector3.Zero(), scaling: Vector3.One(), setEnabled: nop }
  if (known && !miss) {
    g.hud.gesture = vi.fn()
    m.pos.set(m.o.pad[0], 100, m.o.pad[1]); m.vel.y = -23
    m.update(g, .04, false)
    expect(g.hud.gesture).toHaveBeenCalledWith('hold', 'press')
  }
  m.pos.set(m.o.pad[0] + dx, 2, m.o.pad[1]); m.vel.y = -4.5
  for (let i = 0; i < 90 && g.mode === 'mini'; i++) m.update(g, .04, thrust && i < 10)
  expect(run.scores).toHaveLength(1)
  expect(m.res.assisted).toBe(!!miss)
  expect(m.res.manual).toBe(manual)
  if (minStars === 0 || miss) expect(run.scores[0]).toBe(minStars)
  else expect(run.scores[0]).toBeGreaterThanOrEqual(minStars)
  run.tick(g, .04)
  expect(!!g.main.flags.how_land).toBe(manual)
})

it('找冰要從移動中煞停，靜止點煞車與超時不記成學會', () => {
  const step = STEPS.find(s => s.id === 'radar')!
  const g: any = Object.assign(Object.create(Game.prototype), {
    mode: 'drive', S: { step: STEPS.indexOf(step), flags: {}, sim: { mods: [] } },
    hero: { pos: new Vector3(ICE[0], 0, ICE[1]) }, cave: {}, trip: {}, wayC: {}, blk: [], habs: [],
    context: [], still: 0, idle: 0, lead: 0, away: 0, turnT: 0, lastD: 0, stepT: 20,
    rover: { speed: 0, root: { absolutePosition: new Vector3(ICE[0] - 4, 0, ICE[1]) }, fwd: Vector3.Right() },
    hud: { input: {}, assisting: vi.fn(), hint: vi.fn(), praise: nop, pulse: nop, recall: nop },
    radar: { push: nop }, snd: { beep: nop, pick: nop },
  })
  const frame = (speed: number, brake: boolean) => {
    g.rover.speed = speed
    g.rover.root.absolutePosition.x += speed * .04
    g.hud.input.brake = brake
    step.tick!(g, .04)
    g.coach(.04, g.hero.pos)
  }
  frame(0, true)
  expect(g.knows('brake')).toBe(false)
  for (let i = 0; i < 500; i++) frame(0, false)
  expect(step.done(g)).toBe(false)
  for (let i = 0; i < 501; i++) frame(0, false)
  expect(step.done(g)).toBe(true)
  expect(g.hud.assisting).toHaveBeenCalledOnce()
  expect(g.S.flags.k_brake).toBeUndefined()
  g.rover.root.absolutePosition.x += ICE_R + 5
  frame(0, false)
  expect(step.done(g)).toBe(false)
  g.rover.root.absolutePosition.x = ICE[0] - 6
  frame(4, false); frame(3, true); frame(1.6, true)
  expect(step.done(g)).toBe(false)
  frame(1.3, true); frame(0, true)
  expect(g.knows('brake')).toBe(true)
  expect(step.done(g)).toBe(true)
})

it('首次點火連續長按，放開和暫停都重算，超時輔助不授予技能', () => {
  const g: any = {
    trip: { rocket: { thr2: 0, set: nop, update: nop } }, hero: { pos: Vector3.Zero() },
    w: { cam: {}, atmo: {}, dust: { puff: nop } }, learn: vi.fn(), jolt: nop,
    snd: { beep: nop, loop: nop, boom: vi.fn(), calm: nop },
    hud: { action: nop, gesture: nop, toast: nop, gauge: nop, assisting: vi.fn() },
  }
  const push = (n: number, down: boolean) => { for (let i = 0; i < n; i++) g.mini.update(g, .05, down) }
  g.hud.input = { releases: 0 }
  g.mini = new Launch(nop)
  push(42, true); g.hud.input.releases++; push(14, true)
  expect(g.snd.boom).not.toHaveBeenCalled()
  push(1, false)
  push(30, true); push(2, false); push(28, true)
  expect(g.snd.boom).not.toHaveBeenCalled()
  Game.prototype['halt'].call(g, true); Game.prototype['halt'].call(g, false)
  push(30, true)
  expect(g.snd.boom).not.toHaveBeenCalled()
  push(23, true)
  expect(g.snd.boom).toHaveBeenCalledOnce()
  expect(g.learn).toHaveBeenCalledWith('launch')
  g.mini = new Launch(nop)
  push(870, false)
  expect(g.snd.boom).toHaveBeenCalledTimes(2)
  expect(g.hud.assisting).toHaveBeenCalledOnce()
  expect(g.learn).toHaveBeenCalledOnce()
})

it('北斗七星延長靠輔助，下一步有完整等待時間，親手下拉仍能學會', () => {
  const done = vi.fn(), m: any = new StarGaze({ cg: 'uma', done })
  const g: any = { learn: vi.fn(), hud: { action: nop, assisting: vi.fn(), flash: nop },
    snd: { big: nop, chain: nop, medal: nop }, jolt: nop, after: nop, endMini: nop }
  Object.assign(m, { ph: 'ext', lost: 39.99, k: .9, hand: { style: {} }, cam: nop,
    sky: { dir: () => new Vector3(0, .6, .8) }, F: { clear: nop, add: nop }, seal: nop, ring: nop, at: nop })
  m.update(g, .04)
  expect(m.ph).toBe('drop')
  for (let n = 0; n < 200; n++) m.update(g, .04)
  expect(m.k).toBe(0)
  expect(g.learn).not.toHaveBeenCalled()
  m.grab = true; m.finger = { x: 0, y: 150 }
  m.ray = (_x: number, _y: number, out: Vector3) => out.set(0, 0, 1)
  for (let n = 0; n < 50 && !done.mock.calls.length; n++) m.update(g, .04)
  expect(g.learn.mock.calls).toEqual([['drop']])
  expect(done.mock.calls[0][0].manual).toBe(false)
})

it('地底薄殼優先跑，落下仍能攀爬，自由探索指向最近的出口', () => {
  const g: any = Object.assign(Object.create(Game.prototype), {
    S: { step: STEPS.findIndex(s => s.id === 'free'), flags: { rope2: 1 }, sim: { mods: [] } },
    hero: { pos: new Vector3(170, 0, 0), grounded: true }, mode: 'walk', yaw: 0, wayC: {}, blk: [], habs: [],
    cave: { on: true, toWorld: () => Vector3.Zero(), spot: () => new Vector3(214, 0, 0),
      uOf: (p: Vector3) => p.x, inGap: (u: number) => u > 172 && u < 190, ledge: () => null }, rover: {},
  })
  expect(g.goal().x).toBe(214)
  expect(g.markIcon(g.goal())).toBe('rope')
  expect(g.lesson(g.goal(), 44, false).k).toBe('dash')
  g.cur = { id: 'ledge', hold: .7, icon: 'jump' }
  expect(g.lesson(g.goal(), 44, true).t[0]).toBe('hold')
})

it('第一輪輔助觀星並撿取，第二輪親自觀星後仍須撿取才學會', () => {
  const { run, g } = setup('star')
  Object.assign(run, { ps: [Vector3.Zero(), Vector3.Zero(), Vector3.Zero()], sky: ['uma', 'cyg', 'uma'], total: 3, pods: nop, pickSky: nop })
  g.trip = { guide: { on: true, hide: nop, show: nop } }
  g.snd.ok = nop; g.startMini = (m: any) => { g.mini = m }
  const act = () => run.spots(g)[0].run()
  act(); g.mini.o.done({ stars: 2, manual: false }); act()
  act(); g.mini.o.done({ stars: 3, manual: true }); run.tick(g, .04)
  expect(g.main.flags.how_star).toBeUndefined()
  g.assistedHold = true; act()
  expect(g.main.flags.how_star).toBeUndefined()
  g.assistedHold = false; g.dayDone = nop; g.hud.gauge = nop; act(); g.mini.o.done({ stars: 3, manual: true }); act()
  expect(g.main.flags.how_star).toBe(1)
})
