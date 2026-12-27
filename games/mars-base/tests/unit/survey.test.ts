import { beforeAll, afterAll, beforeEach, expect, it, vi } from 'vitest'
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { readFileSync } from 'node:fs'
import HavokPhysics from '@babylonjs/havok'
import { NullEngine } from '@babylonjs/core/Engines/nullEngine'
import { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { HavokPlugin } from '@babylonjs/core/Physics/v2/Plugins/havokPlugin'
import '@babylonjs/core/Physics/joinedPhysicsEngineComponent'
import '@babylonjs/core/Physics/v2/physicsEngineComponent'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox } from '@babylonjs/core/Physics/v2/physicsShape'
import { Mate } from '../../src/actors/mate'
import { JN } from '../../src/actors/astronaut'
import { Rover } from '../../src/actors/rover'
import { stepSuit } from '../../src/base/sim'
import { Game } from '../../src/game/game'
import { STEPS } from '../../src/game/story'
import { SITES } from '../../src/base/props'
import { load } from '../../src/game/save'
import { setSurvey, SURVEY as task } from '../../src/game/survey'
import { Hud } from '../../src/ui/hud'
import * as panels from '../../src/ui/panels'

vi.mock('../../src/ui/view', () => ({ VP: { w: 915, h: 412 }, at() {}, cls() {}, sty() {} }))
vi.mock('../../src/mats', () => ({ stick() {}, wrapOn() {}, M: new Proxy({}, { get: () => ({ emissiveColor: { set() {} }, getClassName: () => 'M', name: 'M' }) }) }))
const nop = () => {}
let full = false
beforeEach(() => {
  full = false
  const disk = new Map()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => disk.get(k) ?? null, removeItem: (k: string) => disk.delete(k),
    setItem(k: string, v: string) { if (full) throw Error('full'); disk.set(k, v) },
  })
  vi.stubGlobal('document', { querySelector: () => ({ classList: { add: nop, remove: nop }, remove: nop }) })
  load()
})
// 只替換場景、音效和 DOM。任務、距離、按鍵、重來和讀寫都用正式程式。
function game(scanned = false) {
  const car = new Vector3(-13, 0, -3), pos = new Vector3(0, 0, -6.7)
  const g: any = Object.assign(Object.create(Game.prototype), {
    mode: 'walk', spots: [], sites: SITES.map(d => ({ d, pos: new Vector3(d.x, 0, d.z) })),
    due: [], context: [], views: new Map(), cableM: [], needN: 0, saveT: 0, seatT: 0, yaw: 0,
    wayC: {}, blk: [], habs: [], idle: 0, lead: 0, lastD: 0, turnT: 0, away: 0, fum: 0,
    cave: { on: false }, trip: { on: false, save: nop, abort: nop, leave: nop, dress: nop },
    hero: { pos, yaw: 0, ctl: { setPosition: nop }, setVisible: nop, teleport(p: Vector3) { pos.copyFrom(p) } },
    rover: { root: { absolutePosition: car, position: car, getDirection: Vector3.Right }, fwd: Vector3.Forward(),
      speed: 0, horizontalSpeed: 0, air: 0, up: Vector3.Up(), flipped: 0, driven: false, gain: nop,
      battery: 4, cargoIce: 0, iceBox: { setEnabled: nop }, tune: nop, teleport(p: Vector3) { car.copyFrom(p) } },
    w: { terrain: { height: () => 0 }, atmo: { hour: 10, storm: 0, stormTarget: 0, flushEnv: nop, update: nop },
      rocks: { clear: nop, restore: nop, free: () => true }, rockBody: nop },
    laser: { setEnabled: nop }, crate: { show: nop }, crate2: { show: nop }, camP: new Vector3(), mate: {}, gov: { rest: nop },
    simClock: { reset: nop }, unbatch: nop, addView: nop, dressUp: nop,
    hud: { award: vi.fn(), action: vi.fn(), hint: vi.fn(), gesture: vi.fn(), gauge: vi.fn(), assisting: vi.fn(),
      input: {}, toast: vi.fn(), praise: nop, show: nop, flash: nop, mode: nop, speed: nop, pulse: nop, recall: nop,
      trimSay: nop, clearSay: nop, clearPops: nop, warn: nop, cinema: nop },
    snd: { loop: nop, thud: nop, ok: nop, beep: nop, click: nop, pick: nop, chain: nop, calm: nop, step: nop, clunk: nop },
  })
  g.S = g.fresh()
  g.S.step = STEPS.findIndex(s => s.id === 'free')
  g.S.rover.free = true
  g.S.flags = { rk: 2, power: 1, tower: 1 }
  g.S.sp = 12; g.S.proj = ['path']
  if (scanned) g.S.sci = SITES.map(s => s.id)
  g.fixedSpots()
  g.sites.forEach(g.siteSpot)
  return g
}
const dt = .04
function frame(g: any, held = false, tap = false) {
  g.interact(dt, held, tap)
  g.step.tick?.(g, dt)
  if (g.step.done(g)) g.goto(g.S.step + 1)
  g.coach(dt, g.goal())
}
function start(g: any) { setSurvey(g, true); g.begin() }
function parked(g: any, distance = 7) {
  g.enter()
  g.rover.root.position.copyFrom(g.goal()).x += distance
  for (let i = 0; i < 30; i++) frame(g)
}
function hold(g: any, id: string) {
  g.hero.pos.copyFrom(g.goal())
  expect(g.pickSpot()?.id).toBe(id)
  for (let i = 0; i < 50 && !g.paused && g.pickSpot()?.id === id; i++) frame(g, true, !i)
}
it('04 停在 11 公尺也能等到放寬，不能誤記成學會', () => {
  const g = game()
  start(g); parked(g, 11)
  expect(g.S.flags.parked).toBeUndefined()
  for (let i = 0; i < 1000; i++) frame(g)
  expect(g.S.flags.parked).toBe(1)
  expect(g.S.flags.k_brake).toBeUndefined()
})
it('02 每次採樣與裝車都能原地重來，寫回後重開仍是同一站', () => {
  const g = game(true)
  start(g)
  for (let i = 1; i <= 4; i++) {
    parked(g); g.leave()
    for (const id of ['collect', 'loadSample']) {
      hold(g, id)
      const station = i + Number(id === 'loadSample'), sample = id === 'collect' ? 1 : undefined
      expect(load()!.flags.survey).toBe(station)
      g.retry()
      expect(g.S.flags.survey).toBe(station)
      expect(g.S.flags.sample).toBe(sample)
      g.snapshot(true)
      g.restore(load()); g.begin(true); g.retry()
      expect(g.S.flags.survey).toBe(station)
      expect(g.S.flags.sample).toBe(sample)
    }
  }
  parked(g); g.leave(); g.snapshot(true); g.restore(load()); g.begin(true)
  hold(g, 'deliver')
  g.restore(load()); g.begin(true); g.retry()
  expect(g.step.id).toBe('free')
  expect(g.S.flags.surveyDone).toBe(1)
  expect(g.S.sp).toBe(17)
  expect(g.S.sci).toEqual(SITES.map(s => s.id))
  expect(g.S.proj).toEqual(['path'])
  expect(g.pickSpot()?.id).not.toBe('deliver')
  const menu = vi.spyOn(panels, 'pick').mockImplementation(nop)
  g.openHab()
  expect(menu.mock.calls[0][2].some(o => o.i === 'scan')).toBe(false)
  menu.mockRestore()
})
it('03 交樣寫不進去不顯示得獎，按重存只領一次', () => {
  const g = game()
  start(g); g.S.flags.survey = 5; parked(g); g.leave(); g.snapshot(true)
  g.hud.award.mockClear()
  const menu = vi.spyOn(panels, 'pick').mockImplementation(nop)
  full = true
  hold(g, 'deliver')
  expect(g.hud.award).not.toHaveBeenCalled()
  expect(load()!.sp).toBe(12)
  expect(load()!.flags.survey).toBe(5)
  expect(menu.mock.calls[0][2][0].i).toBe('turn')
  expect(menu.mock.calls[0][6]).toBe(true)
  expect(menu.mock.calls[0][2][1].i).toBe('home')
  full = false
  menu.mock.calls[0][3](0)
  expect(load()!.sp).toBe(17)
  expect(load()!.flags.surveyDone).toBe(1)
  expect(g.hud.award).toHaveBeenCalledOnce()
  g.retry(); g.snapshot(true)
  expect(load()!.sp).toBe(17)
  menu.mockRestore()
})
it('提前離開不發獎，也不清除其他進度', () => {
  const g = game()
  start(g); g.S.flags.sample = 1
  setSurvey(g, false)
  expect(g.S.flags).toEqual({ rk: 2, power: 1, tower: 1 })
  expect(g.S.sp).toBe(12)
})

it('05–09 接地停穩才能下車，未掃描也不搶採樣鍵，樣本指向箱子', () => {
  const g = game()
  start(g); g.enter()
  const car = g.rover.root.position
  car.copyFrom(g.goal()).x += 8
  for (const [air, speed, up] of [[6, 0, 1], [0, 3, 1], [0, 0, .2]]) {
    Object.assign(g.rover, { air, horizontalSpeed: speed })
    g.rover.up.y = up
    for (let i = 0; i < 30; i++) frame(g)
    expect(g.S.flags.parked).toBeUndefined()
  }
  g.rover.up.y = 1
  frame(g, false, true)
  expect(g.mode).toBe('drive')
  expect(g.hud.hint.mock.lastCall[0][0]).toBe('jump')
  for (let i = 0; i < 26; i++) frame(g)
  frame(g, false, true)
  expect(g.mode).toBe('walk')
  g.hero.pos.copyFrom(g.goal()).x -= 3.5
  expect(g.pickSpot()).toBeNull()
  hold(g, 'collect')
  expect(g.markIcon(g.goal())).toBe('box')
  expect(g.S.sci).toEqual([])
  hold(g, 'loadSample')
  g.hero.pos.copyFrom(g.sites.find((s: any) => s.d.id === 'cross').pos)
  expect(g.pickSpot()?.id).toBe('sci_cross')
})

// 與 rover.test 相同的無繪圖 Havok 平地，沿用六輪車的轉向、摩擦與煞車。
let scene: Scene, engine: NullEngine, rover: Rover
beforeAll(async () => {
  const bin = readFileSync('node_modules/@babylonjs/havok/lib/esm/HavokPhysics.wasm')
  const hk = await HavokPhysics({ wasmBinary: bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength) } as any)
  engine = new NullEngine()
  scene = new Scene(engine)
  scene.enablePhysics(new Vector3(0, -3.71, 0), new HavokPlugin(true, hk))
  scene.getPhysicsEngine()!.setTimeStep(.02)
  const ground = new PhysicsBody(new TransformNode('ground', scene), 0, false, scene)
  ground.shape = new PhysicsShapeBox(new Vector3(0, -1, 0), Quaternion.Identity(), new Vector3(2000, 2, 2000), scene)
  ground.shape.filterMembershipMask = 1
  rover = new Rover(scene, scene.getPhysicsEngine() as any, { height: () => 0, surface: () => 0 } as any,
    { puff: nop } as any, { roll: nop } as any, Vector3.Up(), 0)
})
afterAll(() => { vi.unstubAllGlobals(); scene.dispose(); engine.dispose() })

it.each(Array.from({ length: 10 }, (_, i) => i + 1))('慢一秒、偶爾做錯，地質接力第 %i 次', seed => {
  const g = game(seed % 2 === 0), r = g.rover = rover, h = g.hud, I = h.input
  r.teleport(new Vector3(-13, 1, -3), -1 + seed * .18)
  r.driven = false; r.steer = r.throttle = 0; r.battery = 4
  g.S.load = seed % 4; r.tune(g.S.load, 0)
  const hud = { button: '', mark: '', x: 0, drive: false, tip: '', dx: 0, dy: 0, station: '', parking: false, award: false }
  Object.assign(h, {
    mode: (on: boolean) => { hud.drive = on },
    action: (a: any) => { hud.button = a?.icon ?? '' },
    wantK: ['', 'tap', 0, 0], hintK: ['', 'tap', 0, 0],
    gesture: Hud.prototype.gesture, hint: Hud.prototype.hint,
    point() { [hud.tip, , hud.dx, hud.dy] = this.currentTip },
    buttonRects: [], root: { classList: { toggle: nop } }, vitals: nop, base: nop, tank: nop,
    objective: (_i: string, _t: string, sub: string) => { hud.station = sub },
    marker: (x: number, _: number, visible: boolean, _d: string, icon: string) => {
      hud.mark = visible ? icon : ''; hud.x = visible ? (x - 457.5) / 240 : 0
    },
    award: (items: any[]) => { hud.award = items.some(i => i[1] === '+5') },
    gauge: (o: any) => { hud.parking = !!o?.eligible && o.p > 0 }, helmet: nop, praise: nop, assisting: nop, toast: nop,
  })
  // 以車頭為鏡頭方向投影，交給正式 ui() 裁切與選擇標記。
  Object.defineProperty(h, 'currentTip', Object.getOwnPropertyDescriptor(Hud.prototype, 'currentTip')!)
  const stations = new Set<string>()
  let green = false
  g.simRes = { net: 0 }; g.uiT = 0; g.ata = {}; g.pixels = []; g.mkUp = 0; g.w.engine = { getDeltaTime: () => 40 }
  g.screen = (p: Vector3) => {
    const a = hud.drive ? r.root.absolutePosition : g.hero.pos
    const yaw = hud.drive ? Math.atan2(r.fwd.x, r.fwd.z) : g.yaw
    const d = Math.atan2(p.x - a.x, p.z - a.z) - yaw, angle = Math.atan2(Math.sin(d), Math.cos(d))
    return { x: 457.5 + angle * 240, y: 100, z: 1 }
  }
  // 從艙內選有手指的圖示開始，按鍵與方向全部讀取一秒前的畫面。
  const menu = vi.spyOn(panels, 'pick').mockImplementation(nop)
  g.openHab()
  const [, , options, select] = menu.mock.calls[0]
  menu.mockRestore()
  select(options.findIndex(o => o.demo))
  expect(g.step).toBe(task)
  expect(options.some(o => o.i === 'build')).toBe(true)
  const history: (typeof hud)[] = [], inputs: string[] = []
  let misstep = 0, seconds = 0, prev = '', wrong = false, early = false, release = 0, walkX = 0, walkY = 0
  for (; seconds < 650 && !hud.award; seconds += dt) {
    history.push({ ...hud })
    const s = history.length > 25 ? history.shift()! : null
    let key = '', x = 0, y = 0
    if (s?.drive) {
      if (s.button === 'exit' && s.tip === 'hold') key = 'exit'
      else if (s.tip === 'jump' || s.parking) key = 'brake'
      else {
        x = Math.max(-1, Math.min(1, s.x * .68))
        y = Math.abs(x) > .5 ? .38 : .84
      }
    } else if (s) {
      if (s.button && (s.mark === s.button || s.tip === 'hold')) key = s.button
      else if (s.tip === 'move') {
        x = s.dx / 50; y = -s.dy / 50
        if (!wrong) { wrong = true; misstep = seconds + seed * .08 }
        if (seconds < misstep) { x *= -1; y *= -1 }
        walkX = x; walkY = y
      } else if (!s.button) { x = walkX; y = walkY }
      if (seconds < release) key = ''
      if (key === 'scan' && !early) { early = true; release = seconds + .8 }
    }
    if (key && key !== prev) inputs.push(key)
    Object.assign(I, { mx: x, my: y, steer: !!(x || y), brake: key === 'brake', jump: key === 'brake' && prev !== key, jet: false, busy: !!(key || x || y) })
    if (hud.drive) {
      g.driveInput(I)
    } else {
      const c = Math.cos(g.yaw), b = Math.sin(g.yaw)
      g.hero.pos.addInPlaceFromFloats((x*c + y*b) * 1.75 * dt, 0, (y*c - x*b) * 1.75 * dt)
    }
    for (let n = 0; n < 2; n++) (scene as any)._advancePhysicsEngineStep(20)
    r.root.computeWorldMatrix(true)
    r.update(dt, dt / 75, Vector3.UpReadOnly as Vector3, .8, 0, 0)
    if (hud.drive) { g.spring(); g.hero.pos.copyFrom(r.root.absolutePosition) }
    stepSuit(g.S.sim, { exert: hud.drive ? 0 : .4, outT: -50 } as any, dt * (g.step.gentle ?? 1))
    const act = !!key && key !== 'brake'
    frame(g, act, act && key !== prev)
    prev = key
    if (!hud.award) { g.ui(dt, g.goal()); stations.add(hud.station); green ||= hud.parking }
  }
  expect(hud.award, JSON.stringify({ hud, inputs: inputs.slice(-10), flags: g.S.flags, pos: g.hero.pos.asArray() })).toBe(true)
  expect(wrong && early && green).toBe(true)
  expect([...stations]).toEqual(['0/4', '1/4', '2/4', '3/4', '4/4'])
  expect(g.S.sim.health).toBeGreaterThan(0)
  expect(load()!.flags.surveyDone).toBe(1)
  expect(load()!.sp).toBe(17)
})

it('10 巡測期間艙內可取消任務，暫時不賣建築', () => {
  const g = game()
  start(g)
  const menu = vi.spyOn(panels, 'pick').mockImplementation(nop)
  g.openHab()
  const [, , choices, choose] = menu.mock.calls[0]
  expect(choices.some(o => o.i === 'build')).toBe(false)
  choose(choices.findIndex(o => o.i === 'scan'))
  expect(g.step.id).toBe('free')
  expect(load()!.sp).toBe(12)
  menu.mockRestore()
})

it('19 發現卡只扣實際遊玩時間，暫停十秒仍能接著看', () => {
  const g = game(), remove = vi.fn()
  g.hud.card = () => ({ remove })
  g.science(SITES[0])
  g.clock(3); g.halt(true); g.clock(10)
  expect(remove).not.toHaveBeenCalled()
  g.halt(false); g.clock(3.4)
  expect(remove).not.toHaveBeenCalled()
  g.clock(.2)
  expect(remove).toHaveBeenCalledOnce()
})

it('21 遠景每秒取樣 20 次，回到近景後位置、骨盆與轉向同步內插', () => {
  const m: any = new Mate(scene, {} as any, {} as any, {} as any)
  m.here = true; m.ctl = {}; m.wait = 100
  for (const name of JN) m.n[name] = { position: Vector3.Zero(), rotationQuaternion: Quaternion.Identity() }
  m.joints = JN.map(() => {
    const q = Quaternion.Identity()
    return { set rotationQuaternion(v: Quaternion) { q.copyFrom(v) }, get rotationQuaternion() { return q } }
  })
  m.move = () => { m.pos.x++; m.yaw += .1; m.vel.x = 1 }
  const left = JN.indexOf('armL'), right = JN.indexOf('armR')
  m.poseFrame = vi.fn(() => {
    m.n.pelvis.position.x = m.pos.x
    for (const i of [left, right]) Quaternion.RotationYawPitchRollToRef(0, m.pos.x * (i === left ? .03 : -.04), 0, m.n[JN[i]].rotationQuaternion)
  })
  const far = new Vector3(0, 0, 100)
  for (let n = 0; n < 60; n++) m.think(1 / 60, far, nop)
  expect(m.poseFrame).toHaveBeenCalledTimes(20)
  m.root.off = m.root.casting = true
  m.think(3 / 30, far, nop)
  expect(m.joints[left].rotationQuaternion.x).toBeCloseTo(Math.sin(m.pos.x * .015), 5)
  m.root.off = false
  const near = new Vector3(m.pos.x, 0, 5)
  m.think(1 / 30, near, nop); m.think(1 / 30, near, nop); m.think(1 / 60, near, nop)
  expect(m.displayed.x).toBeCloseTo(m.pos.x - .5)
  expect(m.joints[0].position.x).toBeCloseTo(m.displayed.x)
  expect(m.joints[left].rotationQuaternion.x).toBeCloseTo(Math.sin(m.displayed.x * .015), 5)
  expect(m.joints[right].rotationQuaternion.x).toBeCloseTo(Math.sin(m.displayed.x * -.02), 5)
  expect(m.root.rotationQuaternion.y).toBeCloseTo(Math.sin((m.yaw - .05) / 2))
})

it('死亡動畫不能交樣或在切背景時存下零血量', () => {
  const g = game()
  start(g); g.S.flags.survey = 5; parked(g); g.leave(); g.snapshot(true)
  g.hold = .98; g.holdId = 'deliver'; g.wasOn = true
  g.snd.powerDown = nop; g.S.sim.health = 0; g.die('太冷了')
  g.deliverSurvey(); g.snapshot(true)
  expect(load()!.sp).toBe(12)
  expect(load()!.sim.health).toBeGreaterThan(0)
  expect([g.hold, g.holdId, g.wasOn]).toEqual([0, '', false])
})

it('巡測中途收成選種後重來，收穫和巡測站數都保留', () => {
  const g = game()
  start(g); parked(g); g.leave(); hold(g, 'collect'); hold(g, 'loadSample')
  const menu = vi.spyOn(panels, 'pick').mockImplementation(nop)
  g.snd.big = nop; g.harvest(); menu.mock.calls[0][3](1); menu.mockRestore()
  const saved = load()!
  g.retry(); g.snapshot(true)
  expect(load()!.sp).toBe(13)
  expect(load()!.sim.crop).toEqual(saved.sim.crop)
  expect(g.S.flags.survey).toBe(2)
})

it('車在目標旁，背向採樣點下車仍指向步行，橫滑、騰空和斜坡要重新停車', () => {
  for (const [speed, air, up] of [[3, 0, 1], [0, 3, 1], [0, 0, .5]]) {
    const g = game()
    start(g); parked(g, 3); g.leave()
    g.hero.pos.copyFrom(g.rover.root.position).x += 2.3; frame(g)
    expect(g.cur.id).toBe('rover')
    expect(g.mainAct(g.cur)).toBe(false)
    expect(g.hud.hint.mock.lastCall[0][0]).toBe('move')
    g.enter(); g.seatT = 2; g.rover.horizontalSpeed = speed; g.rover.air = air; g.rover.up.y = up
    frame(g, false, true)
    expect(g.mode).toBe('drive')
    expect(g.S.flags.parked).toBeUndefined()
  }
})

it('斜坡救援要手動按，重新接地才開始綠色倒數，區外煞車可彈跳', () => {
  const g = game(), r = g.rover
  start(g); g.enter(); g.S.load = 2; g.jolt = nop
  r.hop = vi.fn(() => true)
  const I = g.hud.input = { my: 0, mx: 0, brake: true, jump: true, jet: false }
  g.driveInput(I); g.spring()
  expect(r.hop).toHaveBeenCalledOnce()
  r.root.position.copyFrom(g.goal()).x += 11
  g.driveInput(I); g.spring(); frame(g)
  expect(r.hop).toHaveBeenCalledOnce()
  expect(r.brake).toBe(1)
  expect(g.hud.gauge.mock.lastCall[0].eligible).toBe(false)
  r.up.y = .5; g.S.flags.waitPark = 41; g.seatT = 2
  frame(g); expect(g.hud.action.mock.lastCall[0].icon).toBe('turn')
  g.braking = true
  frame(g, false, true)
  expect(g.S.flags.k_brake).toBeUndefined()
  expect(g.mode).toBe('drive')
  expect(g.S.flags.k_right).toBeUndefined()
  expect(g.S.flags.parked).toBeUndefined()
  r.up.y = 1; frame(g)
  expect(g.hud.gauge.mock.lastCall[0].eligible).toBe(true)
  for (let i = 0; i < 8; i++) frame(g)
  expect(g.S.flags.parked).toBe(1)
})
