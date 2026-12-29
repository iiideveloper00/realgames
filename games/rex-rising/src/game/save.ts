import { clamp, lerp } from '../core/g'
import type { Kind } from './actor'
export const SAVE = 'rex-rising-v1'
/** 家族：這一窩的名字與長大程度；長大離巢的孩子留在 grown */
export type Fam = { gen: number; age: number; names: string[]; grown: { n: string; a: string; /** 成家的程度 0–3：在牠那一區打過幾次獵；1 有巢，2、3 是孵出來的孩子 */ k?: number }[] }
export type HuntSave = { n: number; days: number; last: string; log: Record<string, number>; best: Record<string, { c: number; t: number }>; terr: Record<string, number>; relic: Record<string, number>; amber: number; seen: string[]; fam: Fam; push: number; /** 剛贏回來、還沒在巢邊亮相的戰利品 */ nw: string[]; /** 故事戰利品補發過了 */ st: number; /** 上次看圖鑑時有幾種、上次看家族時的階段：用來決定要不要亮點 */ sd: number; sf: number; cur?: { runId?: string; updated?: number; s: any; seg: number; t: number; f: any; d: number[] } | null; /** 今天的題目：第一次看到就固定，當天走過大河也不換題 */ today?: any; topics?: Record<string, any> }
export type CrownRun = { step: number; clean: number; skips: number }
export type Save = { precise?: boolean; leftHand?: boolean; watch?: Partial<Record<21 | 22, CrownRun>>; march?: CrownRun; bay?: Partial<Record<18 | 19, CrownRun>>; crown?: Partial<Record<16 | 17, CrownRun>>; restart?: number; cp: number; done: boolean; /** 已經破殼：首頁放自己的小龍，不再重看破殼 */ hatched: boolean; best: number; vm: number; vs: number; vv: number; q?: string; /** 省電：30 格 */ eco?: boolean; /** 走完大遷徙 */ far?: boolean; reunion?: boolean; /** 第幾次寫入（時間戳）：分得出哪一份比較新 */ rv?: number; /** 從頭玩起的故事累計幾秒；中途離開接著算。舊存檔沒有，就不拿來比最佳時間 */ el?: number; /** 已經照著做過的操作：沒做過的才一直示範 */ tut?: Record<string, number>; h: HuntSave }
const NAMES = ['小岩', '阿焰', '栗子', '雷雷', '灰灰', '松果', '夜夜', '阿蕨', '泥巴', '小吼', '雲朵', '石頭', '辣辣', '米米', '阿浪', '星星']
const names = (gen: number) => [NAMES[(gen * 2 - 2) % NAMES.length], NAMES[(gen * 2 - 1) % NAMES.length]]
const fresh = (): HuntSave => ({ n: 0, days: 0, last: '', log: {}, best: {}, terr: {}, relic: {}, amber: 0, seen: [], fam: { gen: 1, age: 0, names: names(1), grown: [] }, push: 0, nw: [], st: 1, sd: 0, sf: 10 })
const initial = (): Save => ({ cp: 0, done: false, hatched: false, best: 0, vm: 0.8, vs: 1, vv: 1, h: fresh() })
export const save = initial()
/** 故事裡每贏一關帶回巢邊的東西 */
export const LOOT: Record<number, string> = { 3: 'feather', 4: 'ribs', 5: 'claw', 6: 'horn', 7: 'club', 8: 'tooth', 10: 'scute' }
export const win = (k: string) => { save.h.relic[k] = (save.h.relic[k] ?? 0) + 1; save.h.nw.push(k) }
/** 86a352e 也會合併 tut 裡的數字。永久成就另用保留名稱，不能從海螺數量推算。 */
function achievements(s: Save) {
  if (s.reunion || s.tut?.['finish:14']) { s.reunion = true; (s.tut ??= {})['finish:14'] = 1 }
}
export const sameDaily = (a: any, b: any) => !!a && !!b && !a.free && !b.free &&
  a.day === b.day && a.seed === b.seed && a.area === b.area && a.goal === b.goal
function alignDaily(h: HuntSave) {
  const c = h.cur?.s, day = h.today?.day
  if (day && h.topics?.[day]) h.today = h.topics[day]
  if (c && !c.free && c.day === day && !sameDaily(c, h.today)) {
    if (h.log[day]) h.cur = null
    else h.today = c
  }
}
/** 舊版存檔只有前幾個欄位：缺的補預設值，故事進度、最佳時間、音量、畫質原樣保留；已經見過的恐龍依進度補進圖鑑 */
export const loadSave = () => {
  generation++
  const replaced = deleted
  deleted = stale = false
  let d: any = {}
  try { raw = localStorage.getItem(SAVE); d = (replaced ? progress(raw) : read(raw)) ?? {} } catch { /* 無痕模式 */ }
  for (const k of Object.keys(save)) Reflect.deleteProperty(save, k)
  Object.assign(save, initial())
  const { h, ...o } = d; Object.assign(save, o); if (!save.tut || typeof save.tut !== 'object') save.tut = {}; save.cp = clamp(Math.floor(+save.cp) || 0, 0, save.reunion || save.tut?.['finish:14'] ? storyLimit() : save.far ? 14 : 13); save.hatched = !!save.hatched || save.cp > 0 || (save.done && !save.restart); save.h = { ...fresh(), ...(h && typeof h === 'object' ? h : {}) }; save.h.fam = { ...fresh().fam, ...(save.h.fam ?? {}) }
  const migrate = save.reunion && !parse(raw)?.tut?.['finish:14']
  achievements(save); alignDaily(save.h)
  const cur = save.h.cur
  if (cur && typeof cur === 'object' && !cur.runId) cur.runId = legacyId(save.h)
  const c = save.done ? 9 : save.cp; if (!Array.isArray(save.h.nw)) save.h.nw = []; /* 以前的故事沒有給戰利品：過了幾關就補幾個 */ if (h && !h.st || !h) for (const i in LOOT) if (+i < c) save.h.relic[LOOT[i]] = (save.h.relic[LOOT[i]] ?? 0) + 1
  for (const [k, at] of [['rex', 0], ['raptor', 1], ['edmonto', 2], ['trike', 5], ['anky', 8]] as const) if ((c >= at && (save.cp > 0 || save.done)) && !save.h.seen.includes(k)) save.h.seen.push(k)
  // 第九輪已存的對照表也要先備份，否則舊分頁下一次寫入就會丟失。
  let protectTopics = false
  try {
    if (save.h.topics && Object.keys(save.h.topics).length) {
      const records = parse(localStorage.getItem(DAILY))
      protectTopics = !records || !!records.previous || records.epoch !== save.tut?.['save:epoch']
    }
  } catch { /* 無痕模式 */ }
  if (migrate || protectTopics) putSave()
}
/** 同一份存檔的備份：舊版的分頁不認得這一份，蓋不到 */ const BAK = SAVE + '-b', DAILY = SAVE + '-daily'
// 舊續玩點沒有編號。兩個分頁要算出相同的編號，不能各自抽一個。
const legacyId = (h: HuntSave) => 'old:' + (h.n ?? 0) + ':' + JSON.stringify(h.cur?.s)
function restoreDaily(d: Save) {
  const h = d?.h
  if (!h?.log) return
  const records = parse(localStorage.getItem(DAILY))
  if (!records || records.previous || records.epoch !== d.tut?.['save:epoch']) return
  for (const day of Object.keys(h.log)) {
    const r = records[day]
    if (!r?.s || r.s.day !== day || h.topics?.[day]) continue
    const topic = h.topics?.[day] ?? (h.today?.day === day ? h.today : null)
    h.log[day] = sameDaily(topic, r.s) ? Math.max(h.log[day], r.claws) : r.claws
    ;(h.topics ??= {})[day] = r.s
  }
  alignDaily(h)
}
/** 上次讀到或寫下的內容。現在存著的不是這一份，就是別的分頁寫過了 */ let raw: string | null = null
const parse = (s: string | null): any => { try { const d = JSON.parse(s ?? 'null'); return d && typeof d === 'object' && !Array.isArray(d) ? d : null } catch { return null } }
/** 兩份進度合成一份：以 a 為準，b 玩得比較多的地方補上來，誰都不會被吃掉 */
const join = (a: any, b: any): any => {
  const o = (x: any) => x && typeof x === 'object' ? x : {}, n = (x: any) => +x || 0, top = (x: any, y: any) => { const r = { ...o(x) }; for (const k in o(y)) r[k] = Math.max(n(r[k]), n(y[k])); return r }, r = { ...a, cp: Math.max(n(a.cp), n(b.cp)), tut: top(a.tut, b.tut) }
  // 重開只重設故事位置。圖鑑、狩獵與歷史成就仍可合併。
  if (n(a.restart) !== n(b.restart)) {
    const latest = n(a.restart) > n(b.restart) ? a : b
    Object.assign(r, { restart: latest.restart, cp: latest.cp, hatched: latest.hatched, el: latest.el })
  } else {
    r.hatched = a.hatched || b.hatched
    if (n(b.cp) > n(a.cp) || n(b.cp) === n(a.cp) && n(b.el) > n(a.el)) r.el = b.el
  }
  for (const k of ['done', 'far', 'reunion']) if (a[k] || b[k]) r[k] = true; achievements(r); if (n(b.best) && (!n(a.best) || b.best < a.best)) r.best = b.best; if (!b.h) return r; if (!a.h) { r.h = b.h; return r }
  const p = a.h, q = b.h, h: any = r.h = { ...p, log: top(p.log, q.log), terr: top(p.terr, q.terr), relic: top(p.relic, q.relic), best: { ...o(p.best) }, seen: [...new Set([...(p.seen ?? []), ...(q.seen ?? [])])] }; for (const k of ['n', 'days', 'amber', 'push']) h[k] = Math.max(n(p[k]), n(q[k])); if (String(q.last ?? '') > String(p.last ?? '')) h.last = q.last
  for (const k in o(q.best)) { const x = h.best[k], y = q.best[k]; if (y && (!x || y.c > x.c || y.c === x.c && y.t < x.t)) h.best[k] = y } const F = (x: any) => n(x?.gen) * 100 + n(x?.age); if (F(q.fam) > F(p.fam)) h.fam = q.fam
  // 當天題目與紀錄一起合併。另一頁已結算時，舊頁手上的續玩點也要失效。
  if (q.today && (!p.today || q.today.day > p.today.day || q.today.day === p.today.day && n(b.rv) > n(a.rv))) h.today = q.today
  // 已結算的題目優先，兩邊同日不同題時不把另一題的爪痕算進來。
  h.topics = { ...q.topics, ...p.topics }
  for (const day of Object.keys(h.log)) {
    const x = p.log?.[day] && (p.topics?.[day] ?? (p.today?.day === day ? p.today : null))
    const y = q.log?.[day] && (q.topics?.[day] ?? (q.today?.day === day ? q.today : null))
    if (!x && !y) continue
    const other = !x || y && !sameDaily(x, y) && n(b.rv) > n(a.rv)
    h.topics[day] = other ? y : x
    if (!sameDaily(x, y)) h.log[day] = (other ? q : p).log[day]
  }
  // 普通寫入不取得續玩權。不同場次以已落盤的為準，只有 Hunts.keep 能開新場。
  const x = p.cur, y = q.cur
  if (a === save || n(b.rv) >= n(a.rv) || n(q.n) > n(p.n)) {
    // 舊頁調音量會丟掉已得分的每日重玩點，只有結算次數增加才表示結束。
    if (y || n(q.n) > n(p.n)) h.cur = y ?? null
    if (x && y && (x.runId ?? legacyId(p)) === (y.runId ?? legacyId(q))) {
      h.cur = x.seg > y.seg || x.seg === y.seg && n(x.updated) > n(y.updated) ? x : y
      if (x.f?.amber || y.f?.amber) (h.cur.f ??= {}).amber = true
    }
  }
  alignDaily(h)
  return r
}
// 每日對照表也使用 parse，只有主檔與備份需要故事進度。
function progress(s: string | null) {
  const d = parse(s)
  if (!d || !Number.isInteger(d.cp) || d.cp < 0) return null
  for (const value of [d.h, d.tut, d.crown, d.bay]) {
    if (value != null && (typeof value !== 'object' || Array.isArray(value))) return null
  }
  // 先隔離壞掉的子欄位，避免主檔和備份合併時整份進度都讀不出來。
  const h = d.h
  if (h) {
    for (const k of ['seen','nw']) if (!Array.isArray(h[k])) delete h[k]
    for (const k of ['log','best','terr','relic','topics','fam']) {
      if (!h[k] || typeof h[k] !== 'object' || Array.isArray(h[k])) delete h[k]
    }
    const f = h.fam
    if (f) {
      if (!Array.isArray(f.names) || f.names.length !== 2 || !f.names.every((n:unknown) => typeof n === 'string')) delete f.names
      if (!Array.isArray(f.grown)) delete f.grown
      else f.grown = f.grown.filter((k:any) => k && typeof k.n === 'string')
    }
    const c = h.cur
    if (c && (!c.s || typeof c.s !== 'object' || !Number.isInteger(c.seg) || c.seg < 0 || c.seg > 3)) h.cur = null
  }
  return d
}
/** 別的分頁寫過存檔：把那邊多玩的併進來。回傳有沒有變 */
function read(s: string | null) {
  if (s === null) return null
  const d = progress(s), b = progress(localStorage.getItem(BAK))
  if (!d && b && !b.invalidated) { restoreDaily(b); return b }
  const epoch = d?.tut?.['save:epoch']
  const result = b && !b.invalidated && (!d || epoch === b.tut?.['save:epoch']) && ((b.restart ?? 0) > (d?.restart ?? 0) || (b.rv ?? 0) > (d?.rv ?? 0)) ? join(b, d ?? {}) : d
  if (result?.h?.cur && typeof result.h.cur === 'object' && !result.h.cur.runId) result.h.cur.runId = legacyId(result.h)
  restoreDaily(result)
  return result
}
let generation = 0, stale = false, deleted = false
// 刪除後可能馬上寫入另一份新檔，不能只看下一次讀取時鍵還在不在。
export function storageChanged(e: StorageEvent) {
  if (e.storageArea === localStorage && (e.key === BAK || e.key === DAILY) && parse(e.newValue)?.previous) deleted = true
  if (e.storageArea === localStorage && (e.key === SAVE || e.key === null) && e.newValue === null) {
    deleted = true
    if (simulation) return
    // 讀檔是同步的，不能把隔離排到 Web Lock 後面。只隔離舊世代，保留原資料。
    try {
      const b = parse(localStorage.getItem(BAK)), main = parse(localStorage.getItem(SAVE))
      const epoch = main?.tut?.['save:epoch']
      if (b && !b.previous && (!epoch || b.tut?.['save:epoch'] !== epoch) && localStorage.getItem(BAK) !== localStorage.getItem(SAVE))
        localStorage.setItem(BAK, JSON.stringify({ invalidated: true, previous: b }))
      const records = parse(localStorage.getItem(DAILY))
      if (records && !records.previous && (!epoch || records.epoch !== epoch))
        localStorage.setItem(DAILY, JSON.stringify({ previous: records }))
    } catch { unsaved = true }
  }
}
export const sync = (writing = false) => {
  let s, d
  try {
    s = localStorage.getItem(SAVE)
    if (!deleted && s === raw && !stale) return false
    d = read(s)
  } catch { return false }
  // 舊局還在跑時不能把重開標記套在舊進度上。回首頁後才採用新局。
  const epoch = save.tut?.['save:epoch'], incoming = d?.tut?.['save:epoch']
  stale = deleted || s === null || !!(epoch && d && epoch !== incoming) || (d?.restart ?? 0) > (save.restart ?? 0)
  if (stale) { if (writing) return false; loadSave(); return true }
  raw = s
  if (!d) return false
  const h = save.h
  const merged = join(save, d)
  // 角力只在 settle 的鎖內推進。普通寫入必須保留另一頁剛寫入或已結算清空的續玩點。
  merged.crown = d.crown
  merged.bay = d.bay
  merged.march = d.march
  merged.watch = d.watch
  merged.rv = Math.max(save.rv ?? 0, d.rv ?? 0)
  Object.assign(save, merged)
  save.h = Object.assign(h, save.h)
  return true
}
let simulation = false
export function simulate() { simulation = true }
export let unsaved = false

/** 同一頁的結算與普通寫入也要排隊。排隊時切進量測模式，就作廢先前的寫入。 */
async function locked<T>(fn: () => T): Promise<T | null> {
  const real = !simulation
  const run = () => real && simulation ? null : fn()
  return real && globalThis.navigator?.locks ? navigator.locks.request(SAVE, run) : run()
}
function write() {
  if (simulation) return true
  achievements(save); alignDaily(save.h)
  ;(save.tut ??= {})['save:epoch'] ??= Date.now() * 1000 + Math.floor(Math.random() * 1000)
  save.rv = Math.max(Date.now(), (save.rv ?? 0) + 1)
  const d = JSON.stringify(save)
  const put = () => {
    localStorage.setItem(SAVE, d); raw = d; unsaved = false
    try {
      localStorage.setItem(BAK, d)
      // 86a352e 會把主檔與備份的 topics 一起蓋掉。
      if (save.h.topics && Object.keys(save.h.topics).length) {
        const records: Record<string, unknown> = { epoch: save.tut!['save:epoch'] }
        for (const [day, s] of Object.entries(save.h.topics))
          if (save.h.log[day]) records[day] = { s, claws: save.h.log[day] }
        const value = JSON.stringify(records)
        if (value !== localStorage.getItem(DAILY)) localStorage.setItem(DAILY, value)
      }
    } catch { /* 主檔已寫入 */ }
  }
  try { put() } catch {
    try { localStorage.removeItem('rex-rising-bg'); put() } catch { unsaved = true }
  }
  return !unsaved
}
export function putSave() {
  if (simulation) return Promise.resolve()
  const gen = generation
  return locked(() => {
    if (generation !== gen) return
    sync(true)
    if (stale) { unsaved = true; return false }
    return write()
  }).catch(() => { unsaved = true; return false })
}
export async function restartStory(valid?: () => boolean) {
  const gen = generation, revision = save.rv
  return locked(() => {
    if (gen !== generation || valid && !valid()) return false
    const changed = !simulation && sync()
    if (valid && (changed || save.rv !== revision)) return false
    const before = { restart: save.restart, cp: save.cp, hatched: save.hatched, el: save.el, rv: save.rv }
    save.restart = Math.max(Date.now(), (save.restart ?? 0) + 1)
    save.cp = 0; save.hatched = false; delete save.el
    if (!write()) { Object.assign(save, before); return false }
    generation++
    return true
  })
}

type Clock = { paused: boolean; until: (p: () => boolean) => Promise<void> }
/** 不在持鎖期間等待解除暫停。回到遊戲後，重新核對任務及存檔世代。 */
export async function settle<T>(award: (commit: typeof write) => T, valid = () => true, clock?: Clock) {
  const gen = generation, restart = save.restart, paused = Symbol()
  for (;;) {
    const result = await locked(() => {
      if (!valid() || gen !== generation || restart !== save.restart) return null
      if (clock?.paused) return paused
      if (!simulation) { sync(true); if (stale) return null }
      return award(write)
    })
    if (result !== paused) return result
    await clock!.until(() => !clock!.paused)
  }
}
// 每答對一拍就保存，舊版合併 tut 也能保留。第九拍即永久通關紀錄。
export async function saveEcho(step: number, valid: () => boolean, clock: Clock) {
  return (await settle(commit => {
    const tut = save.tut ??= {}, old = tut['echo:step'] ?? 0, rv = save.rv
    if (step <= old) return 'saved'
    tut['echo:step'] = step
    if (commit()) return 'saved'
    tut['echo:step'] = old; save.rv = rv
    return 'failed'
  }, valid, clock)) ?? 'invalid'
}
export async function claimReunion(valid = () => true, clock?: Clock) {
  return (await settle(() => {
    if (save.reunion) return 'claimed' as const
    const before = save.h.relic.shell, rv = save.rv
    save.reunion = true; achievements(save); win('shell')
    if (write()) return 'awarded' as const
    save.rv = rv; delete save.reunion; delete save.tut!['finish:14']; save.h.nw.pop()
    if (before === undefined) delete save.h.relic.shell
    else save.h.relic.shell = before
    return 'failed' as const
  }, valid, clock)) ?? 'invalid'
}
export const meet = (k: string) => { if (save.h.seen.includes(k)) return false; save.h.seen.push(k); putSave(); return true }
/** 孩子的四個階段；每次狩獵長一點，當天第一次長兩點 */
export const FORMS: { at: number; name: string; kind: Kind; s0: number; s1: number; can: string }[] = [
  { at: 0, name: '雛龍', kind: 'baby', s0: 0.125, s1: 0.165, can: '草叢埋伏' },
  { at: 3, name: '幼龍', kind: 'juv', s0: 0.25, s1: 0.33, can: '快跑助攻' },
  { at: 6, name: '少年', kind: 'juv', s0: 0.42, s1: 0.52, can: '並肩衝鋒' },
  { at: 9, name: '亞成年', kind: 'rex', s0: 0.62, s1: 0.74, can: '即將獨立' },
]
export const LEAVE = 12
export const formOf = (age: number) => { let i = 0; while (i < 3 && age >= FORMS[i + 1].at) i++; const f = FORMS[i], n = FORMS[i + 1]?.at ?? LEAVE; return { i, f, S: lerp(f.s0, f.s1, clamp((age - f.at) / (n - f.at))), next: n - age, nextName: FORMS[i + 1]?.name ?? '離巢自立' } }
/** 走過河以後，南邊才是自己的地盤 */
export const storyLimit = () => save.tut?.['watch:21'] ? 22 : save.tut?.['march:20'] ? 21 : save.tut?.['bay:19'] ? 20 : save.tut?.['bay:18'] ? 19 : save.tut?.['crown:17'] ? 18 : save.tut?.['crown:16'] ? 17 : (save.tut?.['echo:step'] ?? 0) >= 9 ? 16 : save.reunion || save.tut?.['finish:14'] ? 15 : save.far ? 14 : 10
export const nextTrek = () => !save.done ? null : !save.far ? Math.max(10, save.cp) : !save.reunion ? 14 : (save.tut?.['echo:step'] ?? 0) < 9 ? 15 : !save.tut?.['crown:16'] ? 16 : !save.tut?.['crown:17'] ? 17 : !save.tut?.['bay:18'] ? 18 : !save.tut?.['bay:19'] ? 19 : !save.tut?.['march:20'] ? 20 : !save.tut?.['watch:21'] ? 21 : !save.tut?.['watch:22'] ? 22 : null
export const southOpen = () => !!save.far || save.cp >= 11
/** 離巢的孩子今天誰回來看你：每天換一個 */
export const visitor = () => { const l = save.h.fam.grown; return save.far && l.length ? l[Math.floor(Date.now() / 864e5) % l.length] : null }
/** 長大；回傳這次發生的事 */
export function growUp(k: number, area: string): { form?: string; left?: string[] } {
  const F = save.h.fam, a = formOf(F.age).i; F.age += k; if (F.age >= LEAVE) { const left = [...F.names]; for (const n of left) F.grown.push({ n, a: area }); if (F.grown.length > 24) F.grown.splice(0, F.grown.length - 24); F.gen++; F.age = 0; F.names = names(F.gen); return { left } } const b = formOf(F.age); return b.i !== a ? { form: b.f.name } : {}
}
