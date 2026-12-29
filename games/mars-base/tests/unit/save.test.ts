import { newSim } from '../../src/base/sim'
import { beforeEach, describe, expect, it, vi } from 'vitest'
/** 每個分頁各自載入一份模組，共用同一個 localStorage，各有自己的 sessionStorage */
class Box { m = new Map<string, string>(); full = false; getItem(k: string) { return this.m.get(k) ?? null } setItem(k: string, v: string) { if (this.full) throw new Error('full'); this.m.set(k, v) } removeItem(k: string) { this.m.delete(k) } }
let ls: Box; const tab = async (ss = new Box()) => { vi.stubGlobal('localStorage', ls); vi.stubGlobal('sessionStorage', ss); vi.resetModules(); return await import('../../src/game/save') }
const S = (o: object = {}): any => ({ v: 2, step: 10, sim: { ...newSim(), mods: [] }, score:{min:99,off:[]}, hour: 9, sol: 3, hero: [0, 0, 0], rover: { p: [0, 0, 0], bat: 3, ice: 0, free: true }, cables: [], sci: [], sp: 0, flags: {}, storm: 0, time: 100, seen: 1000, days: {}, cave: { in: false, lights: [], finds: [] }, ...o })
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
  it.each(['{壞', JSON.stringify(S({ v: 3 })), JSON.stringify(S({ sim: {} })), JSON.stringify(S({ phobos: {run:{leg:2,i:99,mode:'coast'}} }))])('無法讀取的存檔不被新局蓋掉 %s', async raw => {
    ls.setItem('mars-base.v2', raw)
    const a = await tab()
    expect(a.load()).toBeNull()
    expect(a.store(S())).toBe(false)
    expect(ls.getItem('mars-base.v2')).toBe(raw)
  })
  it('主檔缺欄位時還原上一份，重存後仍有可用備份', async () => {
    const a = await tab()
    a.store(S({ step: 11 })); a.store(S({ step: 12 }))
    ls.setItem('mars-base.v2', JSON.stringify(S({ hero: null })))
    expect(a.load()?.step).toBe(11)
    expect(a.store(S({ step: 13 }))).toBe(true)
    expect(a.load()?.step).toBe(13)
    expect(JSON.parse(ls.getItem('mars-base.v2.previous')!).step).toBe(11)
  })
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
  Object.setPrototypeOf(g, Game.prototype)
  g.hud = {}; g.startPeak = 0
  g.start(true)
  expect(g.toTitle).not.toHaveBeenCalled()
  g.advanceStart(); g.advanceStart()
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

it.each(['首頁快照', '點數', '旗標', '維生', '一般方法', '改時間', 'state', '一般存檔'])('01 正式存檔隔離：%s', async action => {
  const a = await tab()
  const { Game } = await import('../../src/game/game')
  const { Vector3 } = await import('@babylonjs/core/Maths/math.vector')
  a.store(S({ trip: { in: true } }))
  const before = ls.getItem('mars-base.v2')
  const game: any = Object.assign(Object.create(Game.prototype), {
    S: S({ step: 999 }), mode: action === '首頁快照' ? 'title' : 'walk', saveT: 0,
    trip: { save() {} }, hero: { pos: Vector3.Zero() },
    rover: { root: { absolutePosition: Vector3.Zero() }, fwd: Vector3.Forward(), battery: 4, cargoIce: 0, speed: 0 },
    w: { atmo: { hour: 10, storm: 0, stormTarget: 0, update() {}, flushEnv() {} } },
  })
  const d = game.debug(), g = d.g
  if (action === '一般存檔') {
    game.S.sp = 31; game.snapshot(true)
    expect(a.keyNow()).toBe('mars-base.v2')
    expect(a.load()?.sp).toBe(31)
    return
  }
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
  if (action !== 'state') {
    expect(a.keyNow()).toBe('mars-base.test')
    const saved = JSON.parse(ls.getItem('mars-base.test')!)
    expect(saved.step).toBe(999)
    expect(saved.sp).toBe(game.S.sp)
    expect(saved.flags).toEqual(game.S.flags)
    expect(saved.sim.mods).toEqual(game.S.sim.mods)
    expect(saved.hour).toBe(game.S.hour)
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

it('14-01 空間不足回首頁再開新局仍封存舊檔', async () => {
  ls.setItem('mars-base.v1', JSON.stringify(S()))
  const a = await tab()
  a.store(a.load()!); a.wipe(); ls.full = true
  expect(a.store(S({ step: 0 }))).toBe(false)
  expect(a.load()).toBeNull()
  ls.full = false
  expect(a.store(S({ step: 0 }))).toBe(true)
  expect((await tab()).load()?.step).toBe(0)
})

it('14-02 重開新局和舊局寫入由跨分頁鎖排序', async () => {
  const a = await tab(), b = await tab()
  a.load(); b.load(); b.wipe()
  const jobs: (() => void)[] = []
  const request = vi.fn((_key, _options, work) => new Promise(resolve => jobs.push(() => resolve(work()))))
  vi.stubGlobal('window', { navigator: { locks: { request } } })
  try {
    const old = a.store(S()), fresh = b.store(S({step: 0}))
    expect(request).toHaveBeenCalledTimes(2)
    expect(request.mock.calls[0][0]).toBe(request.mock.calls[1][0])
    jobs[1](); jobs[0]()
    expect(await fresh).toBe(true)
    expect(await old).toBe(false)
    expect(b.load()?.step).toBe(0)
  } finally { vi.unstubAllGlobals() }
})

it('14-02 清照片後重試也要核對版本', async () => {
  const a = await tab(), b = await tab()
  a.load(); b.load()
  const put = ls.setItem.bind(ls)
  vi.spyOn(ls,'setItem').mockImplementationOnce(() => {
    put('mars-base.v2', JSON.stringify(S({step: 21})))
    throw Error('full')
  })
  expect(a.store(S())).toBe(false)
  expect(b.load()?.step).toBe(21)
})

it('開始按下及第一次 advanceStart 不讀檔、不初始化場景和音效', async () => {
  await tab()
  const { Game } = await import('../../src/game/game')
  const read = vi.spyOn(ls, 'getItem'), heavy = vi.fn()
  const g = Object.assign(Object.create(Game.prototype), {
    hud: {}, startPeak: 0, gov: { rest: heavy }, snd: { start: heavy },
    fresh: heavy, settle: heavy, restore: heavy, begin: heavy,
  })
  g.start(false); g.start(false)
  expect(g.advanceStart()).toBe(true)
  expect(read).not.toHaveBeenCalled()
  expect(heavy).not.toHaveBeenCalled()
})

it('測試跳關時，等鎖中的正式快照也必須作廢', async () => {
  const a = await tab()
  a.load()
  let release!: () => void
  vi.stubGlobal('window', { navigator: { locks: {
    request: (_: string, _options: object, fn: () => boolean) => new Promise(resolve => { release = () => resolve(fn()) }),
  } } })
  try {
    const old = a.store(S())
    a.sandbox()
    expect(a.store(S({ step: 23 }))).toBe(true)
    release()
    expect(await old).toBe(false)
    expect(ls.getItem('mars-base.v2')).toBeNull()
    expect(a.load()?.step).toBe(23)
  } finally { vi.unstubAllGlobals() }
})

it.each([false,true])('首頁預熱後選擇 settle 分支，峽谷 %s', async far => {
  const a = await tab(), { Game } = await import('../../src/game/game')
  const titleSave = S({ trip: { ...a.trip0(), in: far }, hero:[5,10,1], rover:{p:[6,12,0]} })
  const g = Object.assign(Object.create(Game.prototype), {
    S: S({trip: a.trip0()}), shown:true, titleSave, trip:{ok:true},
    hud:{show:vi.fn()}, gov:{rest:vi.fn()}, snd:{start:vi.fn()},
    w:{atmo:{update:vi.fn()}}, begin:vi.fn(), settle:vi.fn(), restoreParts:vi.fn(),
  })
  g.start(false)
  g.shell = true; g.advanceStart(); g.shell = false
  expect(g.settle).not.toHaveBeenCalled()
  let frames = 0
  while (frames < 10 && g.advanceStart()) frames++
  expect(frames).toBeLessThanOrEqual(5)
  expect(g.restoreParts).not.toHaveBeenCalled()
  expect(g.settle).toHaveBeenCalledOnce()
  expect(g.begin).toHaveBeenCalledWith(true)
  if (far) {
    expect(g.S.trip.in).toBe(true)
    expect(g.S.hero).toEqual(titleSave.hero)
    expect(g.S.rover.p).toEqual(titleSave.rover.p)
  }
})

it('16-04 等鎖逾時可重存，舊回呼晚到也不能蓋新檔', async () => {
  const a = await tab()
  a.load()
  let late!: () => void
  vi.useFakeTimers()
  vi.stubGlobal('window',{navigator:{locks:{request:(...args:any[]) => new Promise(resolve => {
    late = () => resolve(args.at(-1)())
  })}}})
  try {
    const old = a.store(S())
    await vi.advanceTimersByTimeAsync(6000)
    expect(a.saving()).toBeNull()
    expect(await old).toBe(false)
    vi.stubGlobal('window',{})
    expect(a.store(S({step:21}))).toBe(true)
    late()
    expect(JSON.parse(ls.getItem('mars-base.v2')!).step).toBe(21)
  } finally { vi.useRealTimers(); vi.unstubAllGlobals() }
})

it('IndexedDB 交易逾時會中止，已排隊的回呼不可補寫', async () => {
  const a = await tab(), read:any = {}
  const tx = {abort:vi.fn(),objectStore:()=>({get:()=>read})}
  vi.useFakeTimers()
  vi.stubGlobal('indexedDB',{open:() => {
    const r:any = {result:{close:vi.fn(),transaction:()=>tx}}
    queueMicrotask(() => r.onsuccess())
    return r
  }})
  try {
    const old = a.store(S())
    await vi.advanceTimersByTimeAsync(4100)
    expect(await old).toBe(false)
    expect(tx.abort).toHaveBeenCalledOnce()
    read.onsuccess()
    expect(ls.getItem('mars-base.v2')).toBeNull()
  } finally { vi.useRealTimers(); vi.unstubAllGlobals() }
})

it('16-05 IndexedDB 第一次開啟失敗，下一次可重新開啟', async () => {
  const a = await tab()
  let attempts = 0
  const request = () => {
    const r:any = {}
    queueMicrotask(() => r.onsuccess())
    return r
  }
  vi.stubGlobal('indexedDB',{open:() => {
    const r:any = {result:{transaction:()=>({objectStore:()=>({get:request})})}}
    queueMicrotask(() => ++attempts === 1 ? r.onerror() : r.onsuccess())
    return r
  }})
  try {
    expect(await a.store(S())).toBe(false)
    expect(await a.store(S())).toBe(true)
    expect(attempts).toBe(2)
  } finally { vi.unstubAllGlobals() }
})

it('16-07 首頁停留期間舊版分頁推進一關，繼續時採用新進度', async () => {
  const a = await tab(), { Game } = await import('../../src/game/game')
  ls.setItem('mars-base.v1',JSON.stringify(S()))
  const g = Object.assign(Object.create(Game.prototype), {
    S:a.load(), titleSave:a.load(), shown:true, mode:'title', hud:{show:vi.fn()},
    gov:{rest:vi.fn()},snd:{start:vi.fn()},w:{atmo:{update:vi.fn(),flushEnv:vi.fn()}},
    begin:vi.fn(),settle:vi.fn(),*restoreParts(s:any){this.S=s},
  })
  ls.setItem('mars-base.v1',JSON.stringify(S({step:11,seen:Date.now()})))
  g.start(false)
  for(let i=0;i<10 && g.advanceStart();i++) {}
  expect(g.S.step).toBe(11)
})
