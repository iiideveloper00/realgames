import { Game } from '../../src/game/game'
import { expect, it, vi } from 'vitest'
import { Matrix, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { SimClock } from '../../src/game/simClock'
import { QS, Pace } from '../../src/game/quality'
import { clearPin } from '../../src/ui/touch'
import { PowerLesson, power } from '../../src/ui/power'
import { ValveMini, DrillMini } from '../../src/game/mini'
import { StarSky, STARS, skyDir } from '../../src/world/stars'
import { Rocks } from '../../src/world/rocks'
import { readFileSync } from 'node:fs'

vi.mock('../../src/ui/view', () => ({
  VP: { w: 568, h: 320 }, sty() {}, cls() {},
  at: () => ({ classList: { remove() {}, toggle() {} } }),
}))
import { Hud, brief, bindHold } from '../../src/ui/hud'
import { find, map } from '../../src/ui/panels'
vi.mock('../../src/base/props', () => ({ Drill: class {} }))
vi.mock('../../src/world/materials', () => ({}))
vi.mock('../../src/pre', () => ({}))

it('維生每秒 25 步，快轉與慢放切換不吞時間', () => {
  for (const fps of [20, 30, 53, 60, 120, 165]) {
    const c = new SimClock()
    let n = 0, hours = 0, suit = 0
    for (let i = 0; i < fps * 2; i++) {
      c.add(1 / fps, (i < fps ? .1 : 3) / fps, (i < fps ? .25 : 1) / fps)
      while (c.take()) { n++; hours += c.hours; suit += c.suit }
    }
    expect(n).toBe(50)
    expect(hours).toBeCloseTo(3.1, 8)
    expect(suit).toBeCloseTo(1.25, 8)
    c.add(.039, 2, 2); c.reset(); c.add(.001, .1, .1)
    expect(c.take()).toBe(false)
  }
})
it('標準畫質保持 1.35 / 1536，正式節拍可取消上限', () => {
  vi.stubGlobal('location', { search: '?uncap=1' })
  expect(QS[1]).toMatchObject({ dpr: 1.35, shadow: 1536 })
  const p = new Pace()
  expect([0, 1, 2, 3].every(t => p.ready(t))).toBe(true)
  vi.unstubAllGlobals()
})
it('依需求轉換星位與原本的球面公式一致', () => {
  const sky = Object.assign(Object.create(StarSky.prototype), { off: .12, last: Infinity, rot: Matrix.Identity(), inv: Matrix.Identity() })
  for (const hour of [0, 6, 17.5, 21.4]) {
    sky.set(hour)
    for (const s of STARS) {
      const expected = skyDir(sky.raw(s.id), hour / 12 * Math.PI + .12, new Vector3())
      expect(Vector3.Distance(sky.dir(s.id), expected)).toBeLessThan(1e-6)
    }
  }
})
it('四種岩石同一輪只查一次格網，保留每種實例且排除清除的石頭', () => {
  const r: any = new Rocks(null!, { height: () => 0 } as any)
  const mesh = () => ({ setEnabled() {}, thinInstanceSetBuffer() {}, _thinInstanceDataStorage: {} })
  r.meshes = Array.from({ length: 4 }, () => Array.from({ length: 5 }, mesh))
  r.pebble = mesh()
  r.grid.set(64064, [0, 1, 2, 3, 4].map(t => ({ x: 2, y: 0, z: 1, s: 1, t: t % 4, gone: t === 4, m: Matrix.Identity() })))
  const scan = vi.spyOn(r, 'near')
  r.update(Vector3.Zero(), 0)
  expect(scan).toHaveBeenCalledTimes(1)
  expect(r.meshes.map((ms: any[]) => ms[4].thinInstanceCount)).toEqual([1, 1, 1, 1])
  for (let n = 0; n < 7; n++) r.update(new Vector3(6, 0, 0), 0)
  expect(scan).toHaveBeenCalledTimes(2)
})
it('電力課不能直接按勾，重試可離開但沒有操作紀錄', () => {
  const p = new PowerLesson(true)
  for (let n = 0; n < 8; n++) expect(p.confirm()).toBe(false)
  p.elapsed = 21
  expect(p.confirm()).toBe(true)
  expect(p.changed).toBe(false)
  const q = new PowerLesson(true)
  q.changed = true
  expect(q.confirm()).toBe(false)
  q.ok = true
  expect(q.confirm()).toBe(true)
  expect(new PowerLesson(false).confirm()).toBe(true)
})
it('地圖排除對角重疊、瀏海、右上關閉鍵與底部手勢列', () => {
  const v = { w: 568, h: 320, l: 38, r: 18, t: 0, b: 20 }
  const ok = (x: number, y: number) => clearPin(x, y, 28, [[100, 100, 29]], v)
  expect([ok(150, 150), ok(60, 220), ok(505, 40), ok(250, 275), ok(162, 100)]).toEqual([false, false, false, false, true])
})
it('長時間全按或停住時，閥門、鑽機有出口且不記成學會', () => {
  const nop = () => {}, learn = vi.fn(), done = vi.fn()
  const g: any = {
    helpOn:true, takeHelp:Game.prototype.takeHelp, hud: { input: { mx: 0 }, assisting: nop, action: nop, gesture: nop, gauge: nop, toast: nop },
    hero: { teleport: nop }, S: { step: 4 }, w: { terrain: { height: () => 0 }, dust: { puff: nop } },
    view: () => ({ m: {}, world: () => new Vector3(), needle: { rotation: {} }, valve: { rotation: {} } }),
    snd: { hiss: nop, loop: nop, powerUp: nop, ok: nop }, jolt: nop, endMini: nop, knows: () => false, learn,
    drill: { set: nop, core: { setEnabled: nop, position: new Vector3() } },
  }
  for (const held of [true, false]) {
    const valve = new ValveMini(done)
    valve.start(g)
    const drill: any = new DrillMini(new Vector3(), done)
    drill.beat = { step: () => false }
    for (const m of [valve, drill]) {
      done.mockClear();g.hud.input.rescued=false
      for (let i = 0; i < 60 * 30 && !done.mock.calls.length; i++) {
        g.hud.input.touching=held && i<360
        m.update(g, 1 / 30, g.hud.input.touching)
        if (i === 9 * 30) expect(done).not.toHaveBeenCalled()
        if(i===301||i===598)expect(done).not.toHaveBeenCalled()
      }
      expect(done).toHaveBeenCalledOnce()
      expect(learn).not.toHaveBeenCalled()
    }
  }
})
it('遊玩對白與發現卡保留語音原句，畫面每句最多八字', () => {
  const add = vi.fn(), onSay = vi.fn(), card = vi.fn()
  const cap: any = { classList: { toggle() {}, add() {} }, querySelector: () => null, append: add }
  vi.stubGlobal('document', { querySelector: () => cap, createElement: () => ({ setAttribute() {} }) })
  const h = Object.assign(Object.create(Hud.prototype), { sayT: 0, queue: [], pops: [], fading: [], onSay, card })
  const line = '「你不是一個人。」'
  h.say('阿塔', line); h.tick(.4)
  expect(add.mock.calls[0][1]).toBe('你不是一個人')
  expect(onSay).toHaveBeenCalledWith('阿塔', line)
  h.cinema(true, line)
  expect(cap.textContent).toBe('你不是一個人')
  find(h, { name: '泥岩', text: '湖底一層層沉下來的。', sp: 2, spec: [], seed: 0, click() {} })
  expect(card.mock.calls[0][0]).toContain('<p>湖底的沉積物</p>')
  vi.unstubAllGlobals()
  const src = (p: string) => readFileSync('src/' + p + '.ts', 'utf8')
  for (const f of ['game/game', 'game/story', 'game/exped', 'game/daily', 'world/cave', 'base/props', 'base/modules']) {
    for (const [, t] of src(f).matchAll(/'([一-龥，。？！、「」…]{9,})'/g)) expect(brief(t).length, t).toBeLessThanOrEqual(8)
  }
})

it('夜間流星沿原方向移動、落地停畫，熱碎片雙倍且不重複撿取', async () => {
  const { Shower } = await import('../../src/game/shower')
  const { Quaternion } = await import('@babylonjs/core/Maths/math.vector')
  const mesh = (name: string) => ({
    name, enabled: false, isEnabled() { return this.enabled },
    setEnabled(v: boolean) { this.enabled = v }, thinInstanceBufferUpdated() {},
  })
  const m: any = Object.assign(Object.create(Shower.prototype), {
    g: { w: { terrain: {} } }, lamp: { power: 0 }, rocks: [{ at: new Vector3(1, 2, 3), t: 1, r: 0 }], bits: [],
    B: { streak: new Float32Array(16) }, q: Quaternion.Identity(), dir: Vector3.Up(),
    pos: new Vector3(), scale: new Vector3(), matrix: Matrix.Identity(), safe: 0, calm: 0,
    streak: mesh('streak'), ring: mesh('ring'), hot: mesh('hot'), cold: mesh('cold'),
  })
  m.update(.5)
  expect(m.streak.enabled).toBe(true)
  expect([...m.B.streak.slice(12, 15)]).toEqual([1, 49.5, 3])
  m.update(.51)
  expect(m.streak.enabled).toBe(false)
  const bits = m.bits
  for (const t of [.3, 1, 30]) bits.push({ t, p: Vector3.Zero() })
  expect(m.pick(Vector3.Zero(), 2)).toEqual({ n: 3, hot: 1 })
  expect(m.pick(Vector3.Zero(), 2).n).toBe(0)
  expect(m.bits).toBe(bits)
  expect(bits).toHaveLength(1)
})

it('地圖兩指換成單指，需重新拖足 70px，再縮放才通過', () => {
  const events: any = {}, learn = vi.fn(), noop = () => {}
  const el = { dataset: {}, append: noop, style: {}, classList: { add: noop, remove: noop, toggle: noop },
    querySelector: () => el, querySelectorAll: () => [], addEventListener: (k: string, f: any) => { events[k] = f } }
  vi.stubGlobal('document', { createElement: () => ({ animate: noop }) })
  vi.stubGlobal('requestAnimationFrame', noop); vi.stubGlobal('innerWidth', 568); vi.stubGlobal('innerHeight', 320)
  map({ sheet: (_: string, f: any) => f(el, noop) } as any,
    { me: [0, 0, 0], land: [], hour: 9, sol: 1, learn } as any)
  const send = (k: string, id: number, x: number) => events['pointer' + k]({ pointerId: id, clientX: x, clientY: 100 })
  send('down', 1, 100); send('down', 2, 230); send('move', 2, 300); send('up', 1, 100)
  send('move', 2, 302); send('move', 2, 305); send('down', 3, 100); send('move', 3, 170)
  expect(learn).not.toHaveBeenCalled()
  send('cancel', 3, 170); send('move', 2, 380); send('down', 4, 100)
  send('down', 5, 370); send('move', 5, 372)
  expect(learn).not.toHaveBeenCalled()
  send('up', 5, 372); send('move', 4, 190)
  expect(learn).toHaveBeenCalledOnce()
  vi.unstubAllGlobals()
})

it('直拿時電力課不倒數，回到橫向才計入等待時間', async () => {
  const { newSim } = await import('../../src/base/sim')
  const noop = () => {}, portrait = { matches: true }, done = vi.fn(), assist = vi.fn()
  let tick: any, time = 0
  const button: any = { click(){this.onclick()},classList: { add: noop, remove: noop, toggle: noop }, style: {}, setAttribute: noop,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 56, height: 56 }) }
  const panel = { ...button, isConnected: true, querySelector: () => button, querySelectorAll: () => [] }
  vi.stubGlobal('document', { hidden: false }); vi.stubGlobal('matchMedia', () => portrait)
  vi.stubGlobal('requestAnimationFrame', (f: any) => { tick = f }); vi.stubGlobal('cancelAnimationFrame', noop)
  vi.stubGlobal('innerWidth', 568); vi.stubGlobal('innerHeight', 320)
  const now = vi.spyOn(performance, 'now').mockImplementation(() => time)
  power({ input:{} as any, sheet: (_: string, f: any) => f(panel, () => {panel.isConnected=false}), assisting: assist } as any, newSim(),
    { lesson: true, hour: 9, storm: 1, car: 1, done, click: noop, sound: noop })
  for (let i = 0; i < 410; i++) { time += 100; tick() }
  button.onclick()
  expect(done).not.toHaveBeenCalled()
  portrait.matches = false
  for (let i = 0; i < 199; i++) { time += 100; tick() }
  button.onclick()
  expect(done).not.toHaveBeenCalled()
  for(let i=0;i<3;i++){time+=100;tick()}
  expect(done).not.toHaveBeenCalled()
  button.onclick()
  expect(done).toHaveBeenCalledWith(false)
  expect(assist).toHaveBeenCalledOnce()
  now.mockRestore(); vi.unstubAllGlobals()
})

it('副指取消不中斷主指，放開後的 lostpointercapture 不重複計次', () => {
  const nop = () => {}
  const el = Object.assign(new EventTarget(), { setPointerCapture: nop, classList: { add: nop, remove: nop } })
  const down = vi.fn(), up = vi.fn()
  bindHold(el as any, down, up)
  const send = (type: string, pointerId: number) => el.dispatchEvent(Object.assign(new Event(type), { pointerId }))
  send('pointerdown', 1); send('pointerdown', 2); send('pointercancel', 2)
  expect(down).toHaveBeenCalledOnce(); expect(up).not.toHaveBeenCalled()
  send('pointerup', 1); send('lostpointercapture', 1)
  expect(up.mock.calls).toEqual([[false]])
  send('pointerdown', 3); send('lostpointercapture', 3)
  expect(up.mock.calls).toEqual([[false], [true]])
})

it('沒有水、氧已滿或夜間低電量，面板和基地模擬都不計閒置負載', async () => {
  const { newSim, demand, stepSim, chargingNow, o2Cap } = await import('../../src/base/sim')
  for (const [water, o2] of [[0, 1], [1, o2Cap], [1, 1]]) {
    const s = newSim()
    s.mods = [{ ...s.mods[0], kind: 'oxy', ok: true, linked: true, built: 1 }]
    Object.assign(s, { water, o2, battery: 1 })
    const charging = chargingNow(s, -1, true, false, true)
    expect(charging).toBe(false)
    const kw = demand(s, -50, charging, true, false, false)
    expect(kw.oxy > 0).toBe(water > 0 && o2 < o2Cap)
    stepSim(s, { sunY: -1, storm: 0, direct: 0, outT: -50, charging, inHab: true, exert: 0, nearO2: false }, .001)
    expect(s.load).toBeCloseTo(kw.heat + kw.oxy)
  }
})

it('外層暫停或切到背景，獎勵、目標與提示保留剩餘時間', () => {
  const remove = vi.fn()
  const h = Object.assign(Object.create(Hud.prototype), {
    queue: [], pops: [], fading: [{ el: { remove }, left: .4 }], banT: 0, toT: 1, objT: 2, shell: true,
  })
  h.tick(3); h.shell = false; h.background = true; h.tick(3)
  expect([h.fading[0].left, h.toT, h.objT]).toEqual([.4, 1, 2])
  h.background = false; h.tick(.5)
  expect(remove).toHaveBeenCalledOnce()
  expect([h.toT, h.objT]).toEqual([.5, 1.5])
})
