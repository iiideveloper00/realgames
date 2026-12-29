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
import { Guidance } from '../../src/game/navigation'
import { Game } from '../../src/game/game'
import { Geo } from '../../src/geo'
import { M } from '../../src/mats'
import { STEPS } from '../../src/game/story'
import { SITES } from '../../src/base/props'
import { Trip } from '../../src/game/trip'
import { load, saving, wipe } from '../../src/game/save'
import { setSurvey, SURVEY as task } from '../../src/game/survey'
import { bindAction, Hud, Input } from '../../src/ui/hud'
import * as panels from '../../src/ui/panels'

import { VP } from '../../src/ui/view'
const gauge = vi.hoisted(() => {
  const label = { dataset: {} }, classes = new Set<string>()
  return { classes, firstChild: true, querySelector: () => label }
})
vi.mock('../../src/ui/view', () => ({ VP: { w: 915, h: 412, l:0, r:0, t:0, b:0 },
  at: (q: string) => q === '#gauge' ? gauge : q==='#stages'?{getAttribute:()=>null,setAttribute:()=>{}}:null,
  cls(el: any, key: string, on: boolean) { if (el === gauge) on ? gauge.classes.add(key) : gauge.classes.delete(key) }, sty(e:any,k:string,v:string) {if(e?.style)e.style[k]=v},txt(){} }))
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
  expect(g.hud.hint.mock.lastCall[0]?.[0]).not.toBe('jump')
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
    placeMarker: Hud.prototype.placeMarker,
    buttonRects: [{left:813,right:897,top:312,bottom:396,width:84}, {left:721,right:799,top:315,bottom:393,width:78},
      {left:699,right:761,top:224,bottom:286,width:62}], root: { classList: { toggle: nop } }, vitals: nop, base: nop, tank: nop,
    objective: (_i: string, _t: string, sub: string) => { hud.station = sub },
    marker: (x: number, _: number, visible: boolean, _d: string, icon: string) => {
      hud.mark = visible ? icon : ''; hud.x = visible ? (x - 457.5) / 240 : 0
    },
    award: (items: any[]) => { hud.award = items.some(i => i[1] === '+5') },
    gauge: (o: any) => { Hud.prototype.gauge.call(h, o); hud.parking = gauge.classes.has('good') && !gauge.classes.has('hide') }, helmet: nop, praise: nop, assisting: nop, toast: nop,
  })
  // 以車頭為鏡頭方向投影，交給正式 ui() 裁切與選擇標記。
  Object.defineProperty(h, 'currentTip', Object.getOwnPropertyDescriptor(Hud.prototype, 'currentTip')!)
  const stations: string[] = []
  let green = false
  g.nav=new Guidance();g.helpOn=true;g.ping=0;I.touches=0;g.simRes = { net: 0 }; g.uiT = 0; g.ata = {}; g.pixels = []; g.mkUp = 0; g.w.engine = { getDeltaTime: () => 40 }
  g.w.cam={getTransformationMatrix:()=>({m:[]})}
  g.screen = (p: Vector3) => {
    const a = hud.drive ? r.root.absolutePosition : g.hero.pos
    const yaw = g.yaw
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
      g.navigate(dt);g.driveInput(I)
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
    if (!hud.award) { g.ui(dt, g.goal()); if (stations.at(-1) !== hud.station) stations.push(hud.station); green ||= hud.parking }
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
    expect(g.cur).toBeNull() // 不再顯示會把人送上車的次要動作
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

it('14-03 選種時重開不會重複收成', () => {
  const g = game(), menu = vi.spyOn(panels, 'pick').mockImplementation(nop)
  start(g); g.S.sim.planted = true; g.S.sim.grow = 1; g.snd.big = nop
  g.harvest(); menu.mockRestore(); g.snapshot(true)
  expect(load()!.sp).toBe(13)
  expect(load()!.sim.grow).toBeLessThan(.98)
})

function suspension(g: any) {
  ;(scene as any)._advancePhysicsEngineStep(20)
  rover.root.computeWorldMatrix(true)
  rover.update(.02, 0, Vector3.UpReadOnly as Vector3, .8, 0, 0)
  task.tick!(g, .02)
}

it.each([1,5])('14-04 第 %i 站讀檔離地後仍能裝車或交樣', station => {
  const g = game()
  start(g); g.S.flags.survey = station; parked(g); g.leave()
  if (station === 1) hold(g, 'collect')
  g.snapshot(true); g.rover = rover; rover.driven = false
  g.restore(load()); g.begin(true)
  suspension(g)
  expect(rover.air).toBe(6)
  expect(task.spots!(g).some(s => s.ok())).toBe(false)
  for (let i = 0; i < 120; i++) suspension(g)
  expect(g.S.flags.parked).toBe(1)
  g.hero.pos.copyFrom(g.goal())
  expect(g.pickSpot()?.id).toBe(station === 1 ? 'loadSample' : 'deliver')
})

it('14-05 站外受困可原地翻正', () => {
  const g = game()
  start(g); g.enter(); g.rover.up.y = .5; g.rover.right = vi.fn()
  for (let i=0; i<1100; i++) frame(g)
  expect(g.hud.action.mock.lastCall[0]?.icon).toBe('turn')
  expect(g.hud.hint.mock.lastCall[0][0]).toBe('hold')
  frame(g, false, true)
  expect(g.rover.right).toHaveBeenCalledOnce()
  expect(g.S.flags.k_right).toBeUndefined()
})

it('14-11 救援移車後確實接地才開始停車', () => {
  const g = game()
  start(g); g.rover = rover; g.enter()
  const dest = g.goal()
  rover.teleport(dest.clone().addInPlaceFromFloats(11, 1, 0), 0)
  rover.root.computeWorldMatrix(true)
  for (let i=0; i<1050; i++) task.tick!(g,dt)
  g.interact(dt,false,true)
  rover.root.computeWorldMatrix(true)
  expect(Math.hypot(rover.root.position.x-dest.x,rover.root.position.z-dest.z)).toBeCloseTo(7)
  task.tick!(g,dt)
  expect(g.hud.gauge.mock.lastCall[0].eligible).toBe(false)
  suspension(g)
  expect(g.S.flags.parking).toBe(0)
  for(let i=0;i<100;i++) suspension(g)
  expect(g.S.flags.parked).toBe(1)
  rover.driven = false
})

it('14-06 裝車後靠近舊站仍顯示上車，不教一般掃描', () => {
  const g = game()
  start(g); parked(g,3); g.leave(); hold(g,'collect'); hold(g,'loadSample')
  const old = g.sites.find((s: any) => s.d.id === 'cross').pos
  g.hero.pos.copyFrom(old).x += .7
  frame(g)
  expect(g.cur.id).toBe('rover')
  expect(g.mainAct(g.spots.find((s: any) => s.id === 'sci_cross'))).toBe(false)
})

it('14-10 點一下放手會做完，重按不重複給獎', () => {
  const g = game()
  start(g); parked(g); g.leave()
  g.hero.pos.copyFrom(g.goal())
  frame(g,true,true)
  expect(g.hold).toBeGreaterThan(0)
  const b = Object.assign(new EventTarget(), {setPointerCapture:nop,classList:{add:nop,remove:nop}})
  const input = Object.assign(g.hud.input, {validReleases:0,releases:0})
  bindAction(b as any, input)
  for (const type of ['pointerdown','pointerup','pointerdown']) b.dispatchEvent(Object.assign(new Event(type),{pointerId:2}))
  expect(input.validReleases).toBe(1)
  expect(input.actHeld).toBe(true)
  frame(g,true,true)
  for(let i=0;i<50;i++)frame(g)
  expect(g.S.flags.sample).toBe(1)
  expect(g.S.flags.k_neat).toBeUndefined()
})

it.each([320,354,400,519,520,521,550])('14-15 寬 %i 模擬控制區矩形與安全區避讓', width => {
  const [l,r,t,b] = width === 550 ? [18,12,8,12] : [0,0,0,0]
  const w = width-l-r
  Object.assign(VP,{w:width,h:240+t+b,l,r,t,b})
  const rect = (x:number,y:number,width:number,height:number) => ({left:x+l,top:y+t,width,right:x+l+width,bottom:y+t+height})
  const baseRect = rect(w-94,72,82,56)
  const buttonRects = [rect(14,70,108,24),rect(w-88,132,64,30),...[62,124,186].map(x => rect(w-x,178,56,56))]
  const input = { touch:true,centerX:l+Math.min(112,w-252),centerY:t+170 }
  const p = {x:0,y:0}
  try {
    for(const [x,y] of [[w-240,100.8],[w-60,205],[90,85]]) {
      Hud.prototype.placeMarker.call({baseRect,buttonRects,input} as any,p,x+l,y+t)
      expect(p.x>=l+38 && p.x<=width-r-38 && p.y>=t+38 && p.y<=t+240-38).toBe(true)
      expect(Math.hypot(p.x-input.centerX,p.y-input.centerY)).toBeGreaterThanOrEqual(100)
      for(const b of [...buttonRects,baseRect]) expect(p.x<=b.left-38 || p.x>=b.right+38 || p.y<=b.top-42 || p.y>=b.bottom+38).toBe(true)
    }
  } finally { Object.assign(VP,{w:915,h:412,l:0,r:0,t:0,b:0}) }
})

function consolePanel(g:any) {
  const node = () => {
    const classes = new Set<string>()
    const values: Record<string,string> = {}
    return { values, classes, classList: { add:(k:string)=>classes.add(k),remove:(k:string)=>classes.delete(k),toggle:(k:string,on:boolean) => on ? classes.add(k) : classes.delete(k) },
      style:{setProperty:(k:string,v:string)=>{values[k]=v}}, setAttribute:nop, onclick:nop, textContent:'', innerHTML:'', querySelector:() => row.innerHTML.includes('冰洞飛行') ? {} : retry }
  }
  const retry:any = {onclick:nop}, dials = [node(),node(),node()], head = node(), leave = node(), row = node()
  const el = {dataset:{}, isConnected:true,querySelectorAll:()=>dials,
    querySelector:(q:string)=>q==='strong'?head:q==='.cx'?leave:row}
  g.hud.sheet = (html:string,bind:any) => {
    expect(html.match(/data-dial=/g)).toHaveLength(3)
    g.hud.veil = el
    bind(el,()=>{g.hud.veil=null;el.isConnected=false})
  }
  g.snd.big = vi.fn()
  g.openSignal()
  return {head,leave,retry,dials,row,guide:()=>dials.findIndex(b=>b.classes.has('guide'))}
}

it.each(Array.from({length:10},(_,i)=>i+1))('星盤狀態機依提示與預排錯按切換、續玩，第 %i 次', seed => {
  const g = game()
  g.S.flags.surveyDone = 1
  let panel = consolePanel(g), ticks = 0, attempts = 0, correct = 0, resumed = false
  expect(panel.guide()).toBe(0)
  expect(g.S.flags.k_dial).toBeUndefined()
  let random = seed
  const roll = () => (random = random*16807 % 2147483647) / 2147483647
  while(!g.S.flags.signalDone && ticks < 6000) {
    const hint = panel.guide()
    expect(hint).toBeGreaterThanOrEqual(0)
    const phase = (attempts++ + seed) % 5
    const press = phase < 3 ? hint : (hint + 1 + Math.floor(roll()*2))%3
    if (press===hint) correct++
    for(let t=0;t<30;t++) { g.clock(.04); ticks++ }
    panel.dials[press].onclick()
    if (panel.guide() < 0) g.clock(.5)
    if (!resumed && g.S.flags.signal === 2) {
      resumed = true; panel.leave.onclick()
      expect(g.paused).toBe(false)
      const saved = load()!
      expect(saved.flags).toEqual(g.S.flags)
      g.restore(saved); g.begin(true)
      panel = consolePanel(g)
      expect(panel.head.textContent).toBe('2 / 3')
    }
  }
  expect(resumed).toBe(true)
  expect(Math.abs(correct - attempts*.6)).toBeLessThanOrEqual(1.2)
  expect(panel.head.textContent).toBe('訊號接通')
  expect(load()!.flags).toMatchObject({surveyDone:1,signalDone:1,k_dial:1})
  expect(load()!.sp).toBe(15)
  panel.leave.onclick(); g.retry()
  expect(g.canSignal).toBe(false)
  expect(g.S.sp).toBe(15)
})

it('星盤離開或暫停不授課，結算失敗可重存且只發一次', () => {
  const g = game()
  g.S.flags.surveyDone = 1
  let p = consolePanel(g)
  g.hud.shell = true; p.dials[0].onclick(); g.hud.shell = false
  expect(g.S.flags.dials).toBe(0)
  p.dials[0].onclick(); p.leave.onclick()
  expect(load()!.flags.k_dial).toBeUndefined()
  expect(load()!.flags.dials).toBe(1)
  p = consolePanel(g)
  for(let i=0;i<24 && p.guide()>=0;i++) {
    if(g.S.flags.signal===3) full=true
    p.dials[p.guide()].onclick(); g.clock(.5)
  }
  expect(p.head.textContent).toBe('沒存到')
  expect(load()!.sp).toBe(12)
  full=false; p.retry.onclick(); p.retry.onclick()
  expect(load()!.sp).toBe(15)
  expect(g.snd.big).toHaveBeenCalledOnce()
})

it('旋鈕腳本順序符合提示與四個進度標題（模擬面板）', () => {
  const g = game()
  g.S.flags.surveyDone = 1
  const p = consolePanel(g)
  const shots: string[] = []
  for (const [op, arg] of JSON.parse(readFileSync('tools/newlevel2_steps.json','utf8')).do) {
    if (op === 'wait') g.clock(arg/1000)
    if (op === 'shot') shots.push(arg + ' ' + p.head.textContent)
    if (op !== 'js' || !arg.startsWith('window.turnSignal(')) continue
    const [stage, ...ids] = arg.slice('window.turnSignal('.length, -1).split(',').map(Number)
    for (const id of ids) {
      expect(p.guide()).toBe(id)
      p.dials[id].onclick()
    }
    expect(g.S.flags.signal ?? 0).toBe(stage)
  }
  expect(shots).toEqual(['進關教學 1 / 3','遊玩中段 2 / 3','快完成 3 / 3','結算 訊號接通'])
})

it('16-01 星盤領獎後購買太陽能板，重來不能保留建材又退錢', () => {
  const g = game()
  g.S.flags.surveyDone = 1
  const p = consolePanel(g)
  for (let i=0;i<15;i++) { p.dials[p.guide()].onclick(); g.clock(.6) }
  p.leave.onclick()
  expect(g.S.sp).toBe(15)
  expect(g.check.flags).not.toBe(g.S.flags)
  g.startBuild = vi.fn()
  const spy = vi.spyOn(panels,'projects').mockImplementationOnce((_,o) => o.extra(0))
  g.openProj(); spy.mockRestore(); g.startBuild.mockClear(); g.retry()
  expect(g.S.sp).toBe(13)
  expect(g.S.flags.wipx).toBe(1)
  expect(g.startBuild).toHaveBeenCalledWith('solar')
})

it('16-02 新局直到能操作的那一幀都不能讀回上一局重來點', () => {
  const g = game()
  g.checkpoint(); g.mode = 'title'; g.snd.start = nop
  g.begin = vi.fn(() => g.checkpoint())
  g.start(true)
  for (let i=0;i<30 && g.advanceStart();i++) {
    if (g.mode === 'walk') expect(g.check?.step).toBe(0)
    else { g.retry(); expect(g.mode).toBe('title') }
  }
  expect(g.S.step).toBe(0)
  expect(g.begin).toHaveBeenCalledOnce()
})

it('16-03 顯示資源回收先等位置存好，失敗不能直接重新載入', async () => {
  const g = game()
  let release!: () => void
  vi.stubGlobal('window',{navigator:{locks:{request: (...args:any[]) => new Promise(resolve => {
    release = () => resolve(args.at(-1)())
  })}}})
  try {
    const reload = vi.fn()
    const job = g.saveForReload().then((ok:boolean) => { if (ok) reload() })
    await Promise.resolve()
    expect(reload).not.toHaveBeenCalled()
    release(); await job
    expect(reload).toHaveBeenCalledOnce()
    expect(load()?.hero).toEqual([0,-6.7,0])
    full = true
    const fail = g.saveForReload()
    release(); expect(await fail).toBe(false)
  } finally { vi.unstubAllGlobals() }
})

it('16-06 首頁停留一天按繼續，只補一次成長與補給並刷新夜間反射', () => {
  const g = game()
  g.mode = 'title'; g.snd.start = nop; g.shown = true
  g.S.hour = 1; g.w.atmo.hour = 17.6; g.w.atmo.flushEnv = vi.fn()
  Object.assign(g.S.sim,{planted:true,grow:.2,water:1,tree:.4})
  g.S.seen = Date.now()-86400000
  g.titleSave = structuredClone(g.S)
  g.start(false)
  for(let i=0;i<10 && g.advanceStart();i++) {}
  expect(g.S.sim.grow).toBeCloseTo(.6)
  expect(g.S.sim.tree).toBeCloseTo(.48)
  expect(g.S.sim.water).toBe(18)
  expect(g.w.atmo.flushEnv).toHaveBeenCalledOnce()
})

it('星盤換組先停在三個綠勾，外層暫停期間不換組、不接受連點', () => {
  const g = game()
  g.S.flags.surveyDone = 1
  const p = consolePanel(g)
  for (const i of [0,1,1,2,2,2]) p.dials[i].onclick()
  expect(p.dials.every(d => d.classes.has('aligned'))).toBe(true)
  expect(p.dials.map(d => d.values['--dial'])).toEqual(['90deg','180deg','270deg'])
  p.dials[0].onclick()
  expect(g.S.flags.dials).toBe(0)
  g.shell = true; g.clock(2); g.shell = false
  expect(p.head.textContent).toBe('1 / 3')
  g.clock(.5)
  expect(p.head.textContent).toBe('2 / 3')
  expect(p.dials.every(d => d.values['--dial']==='0deg')).toBe(true)
})

it('地圖關掉後同一根手指以原始按下處歸零，移動才推動搖桿', () => {
  Object.assign(VP,{w:320,h:240})
  const events = new EventTarget(), canvas = Object.assign(new EventTarget(), { setPointerCapture:nop })
  vi.stubGlobal('addEventListener', events.addEventListener.bind(events))
  vi.stubGlobal('matchMedia', () => ({matches:true}))
  try {
    const input = new Input(canvas as any, {firstElementChild:{style:{}},classList:{toggle:nop}} as any)
    const touch = (type:string,x:number) => {
      for (const target of [events,canvas]) target.dispatchEvent(Object.assign(new Event(type),
        {pointerId:9,pointerType:'touch',clientX:x,clientY:120,buttons:1}))
    }
    touch('pointerdown',130)
    input.drop(); input.regrab(); input.read()
    expect(Math.hypot(input.mx,input.my)).toBe(0)
    touch('pointermove',104); input.read()
    expect(input.mx).toBeCloseTo(-.5)
    input.drop(); input.enabled=false
    touch('pointermove',240); input.enabled=true; input.regrab(); input.read()
    expect(input.mx).toBe(0)
    touch('pointermove',100); input.read()
    expect(input.mx).toBe(0)
  } finally { Object.assign(VP,{w:915,h:412}); vi.unstubAllGlobals() }
})

it('交樣寫入期間外層暫停，恢復才發獎並離開巡測', async () => {
  const g = game()
  start(g); g.S.flags.survey = 5
  vi.stubGlobal('window',{navigator:{locks:{request:async (_:string,_options:object,fn:()=>boolean) => fn()}}})
  try {
    g.deliverSurvey(); g.shell = true
    expect(await saving()).toBe(true)
    g.clock(2)
    expect(g.S.sp).toBe(12)
    expect(g.committing).toBeTruthy()
    g.snapshot(true)
    expect(JSON.parse(localStorage.getItem('mars-base.v2')!).sp).toBe(17)
    g.shell = false; g.clock(.04)
    expect(g.S.sp).toBe(17)
    expect(g.step.id).toBe('free')
    expect(g.committing).toBeFalsy()
  } finally { vi.unstubAllGlobals() }
})

it('計時賽 900 毫秒先顯示等待，稍後成功才通知同一張卡', async () => {
  const g = game()
  let release!: () => void
  const panel = vi.spyOn(panels,'trialEnd').mockImplementationOnce(nop)
  vi.stubGlobal('window',{navigator:{locks:{request:(...args:any[]) => new Promise(resolve => {
    release = () => resolve(args.at(-1)())
  })}}})
  try {
    g.main = structuredClone(g.S); g.snd.big = nop; g.medal = (_:unknown,t?:number) => t ? 2 : 0
    g.trialDone({id:'t',gold:5,silver:10},8,nop)
    g.clock(.91)
    const save = panel.mock.calls[0][1].save
    expect(save.ok).toBeUndefined()
    save.change = vi.fn()
    release(); await saving(); g.clock(.04)
    expect(save.ok).toBe(true)
    expect(save.change).toHaveBeenCalledOnce()
  } finally { panel.mockRestore(); vi.unstubAllGlobals() }
})

it('預熱峽谷按繼續走實際 settle，沿用既有模組並還原人車座標', () => {
  const g = game()
  g.snd.start = nop; g.mode = 'title'; g.shown = true
  g.trip.ok = true; g.trip.enter = vi.fn()
  g.titleSave = structuredClone(g.S)
  g.titleSave.trip.in = true; g.titleSave.hero = [55,10,1]; g.titleSave.rover.p = [62,12,0]
  const restore = vi.spyOn(g.w.rocks,'restore'), add = vi.spyOn(g,'addView')
  g.start(false)
  for(let i=0;i<10 && g.advanceStart();i++) {}
  expect(g.trip.enter).toHaveBeenCalledWith([55,10,1],[62,12,0])
  expect(g.hero.pos.x).toBe(55)
  expect(g.rover.root.position.x).toBe(62)
  expect(restore).not.toHaveBeenCalled()
  expect(add).not.toHaveBeenCalled()
})

it('標記約每秒投影 30 次，低幀率恢復後不補畫欠下的格數', () => {
  const g = game(), target = new Vector3(55,0,0)
  const matrix=vi.fn(()=>({m:[]}))
  g.w.cam={getTransformationMatrix:matrix}
  Object.assign(g,{booted:true,markerDt:0,uiT:10,mkUp:0,ata:{},pixels:[],screen:()=>({x:300,y:140,z:1})})
  Object.assign(g.hud,{marker:vi.fn(),placeMarker:nop,helmet:nop})
  for (let i=0;i<20;i++) g.ui(1/20,target)
  expect(g.hud.marker).toHaveBeenCalledTimes(20)
  g.hud.marker.mockClear()
  for (let i=0;i<60;i++) g.ui(1/60,target)
  expect(g.hud.marker).toHaveBeenCalledTimes(30)
  expect(matrix).toHaveBeenCalledTimes(50)
  g.hud.marker.mockClear()
  for (let i=0;i<60;i++) g.ui(i%2 ? .0334 : .0332,target)
  expect(g.hud.marker.mock.calls.length).toBeGreaterThanOrEqual(59)
  g.ui(1/60,null)
  expect(g.hud.marker).toHaveBeenLastCalledWith(0,0,false)
})

it('17-01 峽谷失敗又取消回首頁後仍須重試成功，不能進空地形',async()=>{
  const g=game()
  g.trip=Object.assign(Object.create(Trip.prototype),{g,ok:false,
    load:vi.fn().mockRejectedValueOnce(Error('offline')).mockImplementation(async()=>{g.trip.ok=true})})
  g.hud.retry=vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true)
  full=true
  const pick=vi.spyOn(panels,'pick').mockImplementationOnce((_h,_t,_o,_cb,cancel)=>cancel!())
  try {
    await g.trip.sure()
    expect(g.trip.ok).toBe(true)
    expect(g.hud.retry).toHaveBeenCalledTimes(2)
  } finally {pick.mockRestore()}
})

it('17-02 每日退出回首頁直接保存峽谷主線，不先在缺圖的世界重生',()=>{
  const g=game()
  g.main=structuredClone(g.S); g.main.trip.in=true; g.main.hero=[45,55,0]
  g.run={exit:vi.fn()}
  g.trip.enter=vi.fn(); g.hud.closeSheet=nop; g.hud.objective=nop; g.snd.play=nop
  g.later=[]; g.can=()=>true; g.onTitle=nop; g.w.terrain.surface=()=>0
  const title=vi.spyOn(panels,'title').mockImplementation(nop)
  try {
    g.toTitle()
    expect(g.trip.enter).not.toHaveBeenCalled()
    expect(load()?.hero).toEqual([45,55,0])
    expect(g.mode).toBe('title')
  } finally {title.mockRestore()}
})

it('17-05 顯示資源回收時結算存檔失敗，再存仍然包含獎勵',async()=>{
  const g=game()
  let write!:()=>void
  vi.stubGlobal('window',{navigator:{locks:{request: (...args:any[])=>new Promise(resolve=>{
    write=()=>resolve(args.at(-1)())
  })}}})
  try {
    const result=structuredClone(g.S)
    result.flags.signalDone=1; result.sp+=3; full=true
    g.commitResult(result,nop)
    const first=g.saveForReload()
    write(); expect(await first).toBe(false)
    expect(g.committing).toBeNull()
    full=false
    const next=g.saveForReload()
    write(); expect(await next).toBe(true)
    expect(load()).toMatchObject({sp:15,flags:{signalDone:1}})
  } finally {vi.unstubAllGlobals()}
})

it('17-07 真正接完額外太陽能板，重來保留模組和電纜',()=>{
  const g=game()
  g.S.flags.wipx=1; g.S.sp-=2; g.checkpoint()
  const m={id:101,kind:'solar',linked:false,x:10,z:10}
  g.S.sim.mods.push(m)
  for (const o of [m,{id:1,kind:'hab'}]) g.views.set(o.id,{m:o,port:Vector3.Zero,dispose:nop})
  g.plugDist=()=>1; g.w.dropCaster=nop; g.addCable=nop; g.spark=nop; g.snd.powerUp=nop
  g.startBuild=vi.fn(); g.startCable(101); g.cableTick(.04)
  expect(m.linked).toBe(true)
  g.retry()
  expect(g.startBuild).not.toHaveBeenCalled()
  expect(g.S.sim.mods).toContainEqual(m)
  expect(g.S.cables).toContainEqual(expect.objectContaining({a:101,b:1}))
  expect(g.S.sp).toBe(10)
})

it('17-09 新局無法儲存時不存回首頁，舊進度仍可讀取',()=>{
  const g=game()
  g.checkpoint(); wipe(); full=true
  g.S=g.fresh(); g.hud.closeSheet=nop; g.hud.objective=nop; g.snd.play=nop
  g.later=[]; g.can=()=>true; g.onTitle=nop; g.w.terrain.surface=()=>0
  const title=vi.spyOn(panels,'title').mockImplementation(nop)
  const pick=vi.spyOn(panels,'pick').mockImplementationOnce((_h,_t,_o,cb)=>cb(1))
  try {
    g.toTitle()
    expect(g.titleSave?.sp).toBe(12)
    expect(load()?.sp).toBe(12)
  } finally {title.mockRestore(); pick.mockRestore()}
})

function flightGame() {
  const g=game(), engine=new NullEngine()
  const buttons:any[]=[]
  // 最小 DOM 只負責收事件，使用正式標題、手把、飛行、結算與存檔程式。
  const node=():any=>{
    const children=new Map(), find=(s:string)=>{ if (!children.has(s)) children.set(s,node()); return children.get(s) }
    const n:any={style:{setProperty(k:string,v:string){this[k]=v}},classList:{add:nop,remove:nop,toggle:nop,contains:()=>false},getAttribute:()=>null,setAttribute:nop,remove:nop,
      addEventListener:nop,append:(b:any)=>{if(b.ariaLabel) buttons.push(b)},querySelector:find,
      querySelectorAll:(s:string)=>{
        if (s==='.track circle') return Array.from({length:10},node)
        if (s==='button' && n.innerHTML?.includes('flyStart')) {
          const links=[{id:'flyStart'}]
          if(n.innerHTML.includes('flyDay')) links.push({id:'flyDay'})
          buttons.push(...links); return links
        }
        return []
      },setPointerCapture:nop,getBoundingClientRect:()=>({left:-60,top:-60,width:120,height:120})}
    return n
  }
  vi.stubGlobal('document',{...node(),removeEventListener:nop,createElement:node})
  Object.assign(g,{helpOn:true,leftHand:false,later:[],can:()=>true,onTitle:nop})
  Object.assign(g.hud,{closeSheet:nop,objective:nop,freezeFeedback:nop}); g.hud.input.drop=nop
  Object.assign(g.snd,{start:nop,play:nop,big:nop,gust:nop,pause:nop})
  g.w.engine=engine; g.w.terrain.surface=()=>0
  // 這套測試的主場景沒有載入美術資源。共用模型與貼圖的實體核對在 iceScene.test。
  const part=new Geo().col(1,1,1).slab(.2,.2,.2).mesh('ataR',scene,null as any,false)
  const body=new Geo().col(1,1,1).slab(.4,.3,.36).mesh('ata_paint',scene,M.paint,false)
  g.w.terrain.flightMaps={}
  g.w.rocks.fragment=()=>part
  g.w.rocks.casters=Array(12).fill(part)
  g.ata={meshes:[part,body]}
  g.pad={tiles:[]}
  g.view=()=>({meshes:[]})
  Object.assign(g.S.flags,{signalDone:1,surveyDone:1})
  const click=(name:string)=>buttons.slice().reverse().find(b=>(b.ariaLabel||b.id)===name).onclick()
  const open=(day=false)=>{
    expect(g.mode).toBe('title')
    click(day?'flyDay':'flyStart')
    for(let i=0;i<12 && g.advanceStart();i++) {}
    expect(engine.scenes).toHaveLength(1)
  }
  return {g,engine,click,open,dispose(){body.dispose();part.dispose();engine.dispose()}}
}

it('20-01 起飛後每秒跟一次手指推到底，第一圈不會反覆叫人倒退再前進',()=>{
  const {g,open,dispose}=flightGame()
  try {
    g.toTitle(); open()
    const v=g.flight, f=v.f
    Object.assign(f,{lifted:true,y:3})
    for(let i=0;i<40 && !f.i;i++){
      v.help(); v.drawHud()
      const dy=parseFloat(v.el('.move i').style['--dy'])
      v.controls.stick.z=-Math.sign(dy)
      for(let j=0;j<25 && !f.i;j++)g.frame(.04)
    }
    expect(f).toMatchObject({i:1,braked:true,assisted:false})
  } finally { dispose() }
})

it('20-02 冰湖升鏡前已存最後信標，中斷續飛只領一次，重玩每日不重領',()=>{
  const {g,click,open,dispose}=flightGame()
  const pause=vi.spyOn(panels,'pause').mockImplementation(nop)
  try {
    g.S.flight={pad:3}
    g.toTitle(); open()
    const finish=()=>{
      Object.assign(g.flight.f,{i:8,z:573,y:4,clean:8,lifted:true,moved:true})
      g.frame(.04)
    }
    const reveal=()=>{for(let i=0;i<150;i++)g.frame(.04)}
    finish()
    expect(load()?.flight?.run?.i).toBe(9)
    g.showTitle(); open(); g.frame(.04)
    const v=g.flight, time=v.reveal
    g.bg(true); g.frame(1); g.bg(false)
    expect(v.reveal).toBe(time)
    expect(pause).not.toHaveBeenCalled()
    full=true; reveal()
    expect(g.S.sp).toBe(12)
    full=false; click('再存一次')
    expect(load()).toMatchObject({sp:15,flight:{pad:3,lake:3}})
    click('首頁'); open(true); finish(); reveal()
    expect(load()).toMatchObject({sp:18,flight:{date:g.today().key,daily:3}})
    click('再飛一次'); finish(); reveal(); click('首頁')
    expect(load()?.sp).toBe(18)
  } finally { pause.mockRestore(); dispose() }
})

it('20-03 推錯、救援、暫停切背景、重飛，再跑每日火星日不會改掉續飛',()=>{
  const {g,open,engine,dispose}=flightGame()
  const pause=vi.spyOn(panels,'pause').mockImplementation(nop)
  try {
    g.toTitle(); open()
    const v=g.flight
    v.controls.stick.z=-1
    for(let j=0;j<210;j++)g.frame(.04)
    expect(v.f.assisted).toBe(false)
    expect(v.controls.nav.show).toBe(true)
    v.controls.drop()
    for(let j=0;j<420;j++)g.frame(.04)
    expect(g.S.flags.k_fly).toBeFalsy()
    expect(v.f.assisted).toBe(true)
    expect(v.f.z).toBeGreaterThan(0)
    v.rescue()
    expect(v.f.assisted).toBe(true)
    v.controls.stick.x=1;g.frame(.04)
    v.el('.ib').onclick()
    const before=structuredClone(v.f)
    g.bg(true); g.frame(1); g.bg(false); g.portal(true); g.portal(false); g.frame(1)
    expect(g.paused).toBe(true)
    expect(v.controls.stick).toEqual({x:0,z:0})
    expect(v.f).toEqual(before)
    pause.mock.calls[0][1].retry()
    expect(engine.scenes).toHaveLength(1)
    expect(g.flight.f).toMatchObject({time:0,assisted:false,lifted:false})
    g.flight.controls.stick.z=1; g.frame(.04)
    g.portal(true); g.frame(1); g.portal(false)
    expect(g.paused).toBe(false)
    expect(g.flight.controls.stick.z).toBe(0)
    const run=structuredClone(g.flight.f)
    g.toTitle()
    g.hud.banner=nop; g.w.dust={devils:[]}
    const d={...g.today(),type:'devil',wx:'clear',cond:'wide'}
    g.startDay(d)
    expect(g.w.dust.devils).toHaveLength(4)
    g.dayDone({stars:2,score:130})
    g.endDay()
    expect(g.w.dust.devils).toHaveLength(0)
    expect(g.mode).toBe('walk')
    g.toTitle(); open()
    expect(g.flight.f).toEqual(run)
    expect(g.S.sp).toBe(14)
    expect(g.S.done[d.key]).toBe('devil,clear,wide')
  } finally {pause.mockRestore();dispose()}
})

it('舊存檔從首頁起飛，單指飛完兩關、續飛、看冰湖、回首頁並釋放兩個場景', () => {
  const {g,engine,click,open,dispose}=flightGame()
  try {
    g.toTitle()
    expect(load()!.flight).toBeUndefined()
    open()
    for (const leg of [1,2]) {
      let resumed=false
      const clamp=(n:number)=>Math.max(-1,Math.min(1,n))
      for (let n=0;n<6200;n++) {
        const v=g.flight, f=v.f, p=v.path[f.i]
        expect(f.leg).toBe(leg)
        if (!p) break
        if (!resumed && f.i===2) {
          const before=structuredClone(f)
          g.toTitle(); expect(engine.scenes).toHaveLength(0)
          open(); expect(g.flight.f).toEqual(before); resumed=true
          continue
        }
        const pointer={pointerId:1,clientX:110,clientY:240,target:{closest:()=>null}}
        const dx=p.x-f.x,dz=p.z-f.z,d=Math.hypot(dx,dz)||1
        v.ui.onpointerdown(pointer)
        v.ui.onpointermove({...pointer,clientX:110+dx/d*50,clientY:240-dz/d*50})
        g.frame(.04)
        if (n===100) {
          const saved=structuredClone(f)
          g.shell=true; g.frame(1); g.shell=false
          expect(f).toEqual(saved)
        }
      }
      const f=g.flight.f
      expect(f.i,JSON.stringify(f)).toBe(g.flight.path.length)
      expect(f.time).toBeGreaterThan(leg===1?18:40)
      expect(f.time).toBeLessThan(leg===1?180:300)
      expect(resumed).toBe(true)
      expect(f.assisted).toBe(false)
      for(let i=0;i<150;i++) g.frame(.04)
      expect(g.flight.view.scene.meshes.length).toBe(leg===1?6:7) // 另有冰面及冰霧
      if (leg===2) {
        const rim=g.flight.scene.getMeshByName('rim').getVerticesData('position')
        // 最後一圈及其後方視線不應被湖岸冰柱堵住。
        for(let j=0;j<rim.length;j+=3) {
          if (Math.abs(rim[j])<5 && rim[j+2]>567 && rim[j+2]<581) {
            // 保留完整拱頂，10–40 公尺的升鏡空間不能有遮擋。
            expect(rim[j+1]<10 || rim[j+1]>40).toBe(true)
          }
        }
      }
      expect(load()!.flight!.run).toBeUndefined()
      if (leg===1) click('飛進冰洞')
      else click('首頁')
    }
    expect(engine.scenes).toHaveLength(0)
    expect(g.mode).toBe('title')
    const s=load()!
    expect(s.sp).toEqual(12+s.flight!.pad!+s.flight!.lake!)
  } finally { dispose() }
})

it('正式量測介面跳到自由模式後可開星盤，正式進度原封不動（模擬場景）', () => {
  const g = game()
  g.hud.closeSheet = nop
  g.checkpoint()
  const before = localStorage.getItem('mars-base.v2')
  const api = g.debug()
  api.jump('free')
  expect(api.key()).toBe('mars-base.test')
  api.g.S.flags.surveyDone = 1
  const p = consolePanel(api.g)
  expect(p.head.textContent).toBe('1 / 3')
  p.dials[0].onclick()
  expect(JSON.parse(localStorage.getItem(api.key())!).flags.dials).toBe(1)
  expect(localStorage.getItem('mars-base.v2')).toBe(before)
  g.openFlight=vi.fn(()=>g.snapshot(true))
  for (const [leg,part,i] of [[1,'start',0],[1,'pad',4],[2,'mid',2],[2,'lake',9]] as const) {
    api.ice(leg,part)
    expect(JSON.parse(localStorage.getItem(api.key())!).flight.run).toMatchObject({leg,i})
    expect(localStorage.getItem('mars-base.v2')).toBe(before)
  }
})
