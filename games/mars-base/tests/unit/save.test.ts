import { beforeEach, describe, expect, it, vi } from 'vitest'
/** 每個分頁各自載入一份模組，共用同一個 localStorage，各有自己的 sessionStorage */
class Box { m = new Map<string, string>(); full = false; getItem(k: string) { return this.m.get(k) ?? null } setItem(k: string, v: string) { if (this.full) throw new Error('full'); this.m.set(k, v) } removeItem(k: string) { this.m.delete(k) } }
let ls: Box; const tab = async (ss = new Box()) => { vi.stubGlobal('localStorage', ls); vi.stubGlobal('sessionStorage', ss); vi.resetModules(); return await import('../../src/game/save') }
const S = (o: object = {}): any => ({ v: 2, step: 10, sim: { mods: [] }, hour: 9, sol: 3, hero: [0, 0, 0], rover: { p: [0, 0, 0], bat: 3, ice: 0, free: true }, cables: [], sci: [], sp: 0, flags: {}, storm: 0, time: 100, seen: 1000, days: {}, cave: { in: false, lights: [], finds: [] }, ...o })
vi.mock('../../src/ui/view', () => ({ VP: {}, at: vi.fn(), cls: vi.fn(), sty: vi.fn() }))
beforeEach(() => { ls = new Box() })
describe('存檔不會被蓋掉', () => {
  it('舊格子的進度會自動搬過來，舊格子原封不動', async () => { const t = JSON.stringify(S({ step: 12 })); ls.setItem('mars-base.v1', t); const a = await tab(), s = a.load()!; expect(s.step).toBe(12); expect(a.store(s)).toBe(true); expect(ls.getItem('mars-base.v1')).toBe(t); expect(JSON.parse(ls.getItem('mars-base.v2')!).step).toBe(12) })
  it('兩個分頁：後來寫的那個贏，手上是舊進度的那個寫不進去', async () => {
    ls.setItem('mars-base.v1', JSON.stringify(S())); const a = await tab(), x = a.load()!, b = await tab(), y = b.load()!
    expect(a.store(x)).toBe(true); expect(b.newer()).toBe(true); y.sp = 999; expect(b.store(y)).toBe(false); expect(JSON.parse(ls.getItem('mars-base.v2')!).sp).toBe(0)
    const z = b.load()!; z.step = 11; expect(b.store(z)).toBe(true); expect(a.newer()).toBe(true); expect(a.store(x)).toBe(false); expect(JSON.parse(ls.getItem('mars-base.v2')!).step).toBe(11)
  })
  it('還開著的舊版分頁寫到舊格子：進度落後就不理它，玩得比較前面才接過來', async () => {
    ls.setItem('mars-base.v1', JSON.stringify(S())); const a = await tab(), s = a.load()!; s.step = 14; s.time = 200; a.store(s)
    ls.setItem('mars-base.v1', JSON.stringify(S({ step: 11, seen: Date.now() + 9e6 }))); expect(a.load()!.step).toBe(14); ls.setItem('mars-base.v1', JSON.stringify(S({ step: 16, seen: Date.now() + 9e6 }))); expect(a.load()!.step).toBe(16)
  })
  it('重新開始以後，舊格子的進度不會自己跑回來', async () => { ls.setItem('mars-base.v1', JSON.stringify(S())); const a = await tab(); a.store(a.load()!); a.wipe(); expect(a.load()).toBeNull(); ls.setItem('mars-base.v1', JSON.stringify(S({ step: 20, seen: Date.now() + 9e6 }))); expect(a.store(S({ step: 0, from: 9e15 }))).toBe(true); expect(a.load()!.step).toBe(0) })
  it('存不下會回報失敗，之後有空間了可以再存一次', async () => { const a = await tab(), s = S(); ls.full = true; expect(a.store(s)).toBe(false); ls.full = false; expect(a.store(s)).toBe(true) })
  it('時鐘被往回調，也不會把自己鎖在外面', async () => { const a = await tab(); ls.setItem('mars-base.v2', JSON.stringify(S({ seen: Date.now() + 9e9 }))); const s = a.load()!; s.step = 13; expect(a.store(s)).toBe(true); expect(a.load()!.step).toBe(13) })
  it('壞掉的內容當作沒有，不會當掉', async () => { ls.setItem('mars-base.v2', '{壞'); const a = await tab(); expect(a.load()).toBeNull(); expect(a.store(S())).toBe(true) })
})
describe('除錯跳關碰不到玩家的進度', () => {
  it('跳關以後讀寫清除都在另一格，重新整理還是', async () => {
    const t = JSON.stringify(S({ step: 7 })); ls.setItem('mars-base.v2', t); ls.setItem('mars-base.shot', 'pic'); const ss = new Box(), a = await tab(ss); expect(a.load()!.step).toBe(7); a.sandbox(); expect(a.load()).toBeNull(); expect(a.store(S({ step: 30 }))).toBe(true); expect(ls.getItem('mars-base.v2')).toBe(t)
    const b = await tab(ss); expect(b.load()!.step).toBe(30); b.wipe(); expect(ls.getItem('mars-base.v2')).toBe(t); expect(ls.getItem('mars-base.shot')).toBe('pic'); expect((await tab()).load()!.step).toBe(7)
  })
})
describe('舊存檔裡每日任務的星星', () => {
  it('記住當時是什麼任務，之後再解鎖也不會變', async () => {
    const a = await tab(), { dayAt, doneDay, NEW8 } = await import('../../src/game/days'), few = (t: string) => t !== 'cave' && t !== 'repair' && t !== 'star', keys = [NEW8 - 5, NEW8 - 2, NEW8 + 1].map(n => new Date(n * 864e5).toISOString().slice(0, 10))
    const s = a.migrate(S({ days: Object.fromEntries(keys.map(k => [k, 2])) }))!; expect(Object.keys(s.done)).toEqual(keys); for (const k of keys) { const n = Date.parse(k) / 864e5, d = doneDay(n, s.done[k])!; expect(few(d.type)).toBe(true); expect(d).toEqual(dayAt(n, few as any, true)) }
    s.cave.finds = ['ice']; s.flags.tower = 1; expect(a.migrate(JSON.parse(JSON.stringify(s)))!.done).toEqual(s.done)
  })
})

it('星光夜行撿完第三箱，限時內累計七星，重新讀檔仍有三星與當日題目', async () => {
  const a = await tab()
  const { Game } = await import('../../src/game/game')
  const { DailyRun } = await import('../../src/game/daily')
  const { doneDay } = await import('../../src/game/days')
  const d = doneDay(20800, 'star,night,wide')!
  const run = Object.assign(new DailyRun(d) as any, { got: 2, total: 3, seen: true, ps: [{}, {}, {}], scores: [2, 2, 3], time: 300, par: 300, pods: vi.fn() })
  const g: any = { run, main: a.migrate(S()), hud: { toast: vi.fn(), gauge: vi.fn() }, snd: { ok: vi.fn(), big: vi.fn() }, trip: { guide: { hide: vi.fn() } }, halt: vi.fn(), after: vi.fn(), dayDone: Game.prototype.dayDone }
  run.spots(g)[0].run()
  const saved = (await tab()).load()!
  expect(saved.days[d.key]).toBe(3)
  expect(saved.sp).toBe(3)
  expect(doneDay(d.n, saved.done[d.key])).toEqual(d)
})

it('舊首頁按重新開始時，先保留另一分頁剛寫入的進度', async () => {
  const a = await tab()
  a.load()
  const { Game } = await import('../../src/game/game')
  const g: any = { gov: { rest: vi.fn() }, snd: { start: vi.fn() }, toTitle: vi.fn() }
  const b = await tab()
  b.store(S({ step: 18 }))
  Game.prototype.start.call(g, true)
  expect(g.toTitle).toHaveBeenCalledOnce()
  expect(b.load()!.step).toBe(18)
})

it('量測入口直接搬位置、換關、重新開始，先隔離再執行；讀取不切換', async () => {
  for (const move of ['hero', 'rover', 'trip', 'goto', 'start', 'step']) {
    ls = new Box()
    const m = await tab()
    m.store(S())
    const original = ls.getItem('mars-base.v2')
    const save = () => m.store(S({ step: 32 }))
    const g = m.debugGame({ S: S(), hero: { teleport: save }, rover: { teleport: save }, trip: { put: save }, goto: save, start: save })
    expect(g.S.step).toBe(10)
    expect(m.keyNow()).toBe('mars-base.v2')
    if (move === 'hero' || move === 'rover') g[move].teleport()
    else if (move === 'trip') g.trip.put()
    else if (move === 'step') { g.S.step = 31; save() }
    else if (move === 'start') g.start()
    else g.goto()
    expect(m.keyNow()).toBe('mars-base.test')
    expect(ls.getItem('mars-base.v2')).toBe(original)
    expect(m.load()?.step).toBe(32)
  }
})

it.each(['首頁快照', '點數', '旗標', '維生', '一般方法', '改時間', 'state'])('01 正式存檔隔離：%s', async action => {
  const a = await tab()
  const { Game } = await import('../../src/game/game')
  const { Vector3 } = await import('@babylonjs/core/Maths/math.vector')
  a.store(S({ trip: { in: true } }))
  const before = ls.getItem('mars-base.v2')
  const game: any = Object.assign(Object.create(Game.prototype), {
    S: S({ step: 999 }), mode: action === '首頁快照' ? 'title' : 'walk', saveT: 0,
    trip: { save() {} }, hero: { pos: Vector3.Zero() },
    rover: { root: { absolutePosition: Vector3.Zero() }, fwd: Vector3.Forward(), battery: 4, speed: 0 },
    w: { atmo: { hour: 10, storm: 0, update() {}, flushEnv() {} } },
  })
  const d = game.debug(), g = d.g
  if (action === 'state') {
    d.state().sim.mods.push({})
    expect(game.S.sim.mods).toHaveLength(0)
    expect(a.keyNow()).toBe('mars-base.v2')
  } else if (action === '首頁快照') g.snapshot(true)
  else {
    if (action === '點數') g.S.sp = 999
    if (action === '旗標') g.S.flags.surveyDone = 1
    if (action === '維生') g.S.sim.mods.push({})
    if (action === '一般方法') g.begin()
    if (action === '改時間') d.hour(22)
    game.snapshot(true)
  }
  expect(ls.getItem('mars-base.v2')).toBe(before)
})

it('時鐘倒退後重新開始仍排在原存檔之後，舊分頁不得回寫', async () => {
  const future = Date.now() + 9e9
  ls.setItem('mars-base.v2', JSON.stringify(S({ seen: future })))
  const a = await tab(), old = a.load()!, b = await tab()
  b.load(); b.wipe()
  expect(b.store(S({ step: 0, from: 9e15 }))).toBe(true)
  expect(a.store(old)).toBe(false)
  expect(b.load()!.seen).toBeGreaterThan(future)
})

it('量測讀取技能和座標後仍存正式進度，改設定後才隔離', async () => {
  const a = await tab(), { setPref } = await import('../../src/pref')
  const g = a.debugGame({ knows: (_: string) => true, hero: { pos: { asArray: () => [1, 2, 3], clone: () => ({ x: 1 }) } },
    w: { setQuality: () => setPref('q', '0') }, gov: { setEco: () => setPref('eco', '1') } })
  expect(g.knows('walk')).toBe(true)
  expect(g.hero.pos.asArray()).toEqual([1, 2, 3])
  g.hero.pos.clone().x = 9
  expect(a.keyNow()).toBe('mars-base.v2')
  g.w.setQuality(); g.gov.setEco()
  expect(ls.getItem('mars-base.q')).toBeNull()
  expect(ls.getItem('mars-base.eco')).toBeNull()
})
