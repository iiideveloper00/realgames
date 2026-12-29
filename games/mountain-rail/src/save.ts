/** 自動存檔。鍵名沿用第一階段，舊存檔讀進來時補上新欄位。 */
export type Up = { loco: number, coach: number, boiler: number, brake: number, sand: number, view: number, diesel: number, /** 雪犁號的葉輪 */ rotor: number }
export type Save = { v: number, cash: number, stars: Record<string, number>, best: Record<string, number>, up: Up, settled?: string[], receiptV?: number, expired?: number, advances?: Record<string, number>, ck: { mail?: number[], armed?: number, eve?: import('./eve.ts').EveSave, fog?: import('./fog.ts').FogSave, timber?: import('./timber.ts').TimberSave, chase?: import('./chase.ts').ChaseSave, tripId?: string, code?: number, aided?: boolean, m: string, i: number, t: number, cash: number, sc: number[], /** 已經先放進口袋的 */ paid?: number, /** 每日班次是哪一種 */ tp?: string, /** 這一趟已經堆好的雪人 */ figs?: string[], /** 這一步裡清到第幾公尺的倒木、每棵鋸得多好 */ at?: number, clr?: number[], /** 不在車站上存的：從第幾公尺、多快接著開（雪崩前後） */ pos?: number, vel?: number, rev?: 1 | -1, brake?: number, /** 市集：招呼到幾位、來了幾位、擺過幾站 */ guests?: number[], vends?: number } | null, set: { music: number, sfx: number, voice: number, /** 暫停頁的總音量 */ vol: number, q: number, cam: number, leftHand?: boolean, precise?: boolean, /** 自動降到第幾級、哪一天量的 */ qa?: { s: number, k: string, /** 鎖 30 格 */ h?: number }, /** 省電 */ eco?: boolean }, tut: boolean, runs: number, km: number, useDiesel: boolean,
  /** 第二階段：小鎮、每日班次（日期 → 三班的星數）、收藏、塗裝、汽笛、今天的等級 */
  town: Record<string, number>, days: Record<string, number[]>, got: string[], /** 最近每趟大概賺多少 */ pay: number, paint: string, horn: string, today: { k: string, lv: number, /** 今天的班表是改版前排的：照舊的走到換日 */ old?: boolean },
  /** 已經教過、會一直亮著的操作 */ seen: string[], /** 第一次開車是哪一天（天數） */ d0: number, /** 上一批乘客：會坐在首頁那列車的窗邊 */ pax: number[], /** 噴雪做好的雪人，永遠站在那裡 */ figs: string[] }
const K = 'mountain-rail-v1', D = (): Save => ({ v: 2, receiptV: 1, settled: [], advances: {}, cash: 0, stars: {}, best: {}, up: { loco: 0, coach: 0, boiler: 0, brake: 0, sand: 0, view: 0, diesel: 0, rotor: 0 }, ck: null, set: { music: .7, sfx: .9, voice: 1, vol: 1, q: -1, cam: 2 }, tut: false, runs: 0, km: 0, useDiesel: false, town: {}, days: {}, got: [], pay: 0, paint: 'green', horn: 'three', today: { k: '', lv: 0 }, seen: [], d0: 0, pax: [], figs: [] })
export function upgrade(s: Partial<Save> | null): Save {
  const d = D(); if (!s || typeof s !== 'object') return d; const o: Save = { ...d, ...s, up: { ...d.up, ...s.up }, set: { ...d.set, ...s.set }, stars: { ...s.stars }, best: { ...s.best }, town: { ...s.town }, days: { ...s.days }, got: [...(s.got ?? [])], seen: [...(s.seen ?? [])], pax: [...(s.pax ?? [])], figs: [...(s.figs ?? [])], d0: s.d0 || (s.stars?.m1 ? 1 : 0), today: { ...d.today, ...s.today } }
  o.settled = Array.isArray(s.settled) ? s.settled.filter(k => typeof k === 'string') : []
  o.advances = Object.fromEntries(Object.entries(s.advances ?? {}).filter(([,v]) => Number.isFinite(v) && v >= 0))
  o.receiptV = 1
  if (!Number.isSafeInteger(o.expired) || o.expired! < 0) delete o.expired
  // 第十二輪可能已累積超過上限，第一次壓縮時保留仍在開的那一趟。
  if (!s.receiptV && o.ck && o.settled.length > 64) o.advances[tripOf(o.ck)] ??= o.ck.paid ?? 0
  compact(o)
  /* 改版前的存檔（還沒有葉輪）當天已經排好班：那張班表留到明天，星星才不會跑到別班車上 */ if (s.today?.k && (s.up as Partial<Up> | undefined)?.rotor === undefined) o.today.old = true
  if (!(s.v! >= 2)) { const t = { m1: 'sk', m2: 'ws', m3: 'yd', m4: 'yd' } as Record<string, string>; for (const k in t) if (o.stars[k]) o.town[t[k]] = (o.town[t[k]] ?? 0) + 1 + o.stars[k]; o.v = 2 } return o
}
const B = K + '-b', top = (a: Record<string, number>, b: Record<string, number>) => { for (const k in b) a[k] = Math.max(a[k] ?? 0, b[k]) }, both = (a: string[], b: string[]) => [...new Set([...a, ...b])], same = (x: unknown, y: unknown) => JSON.stringify(x ?? null) === JSON.stringify(y ?? null)
type Point = NonNullable<Save['ck']>
/** 舊紀錄沒有趟次編號。兩個分頁讀到同一站時仍須認得彼此。 */
export const tripOf = (p: Point) => p.tripId ?? 'old:' + [p.m,p.tp,p.i,p.pos,p.at,p.t,p.cash].join('/')
// 只保留最近的收據。淘汰時一併封存該批舊編號，離線很久的分頁也不能重領。
const stamp = (id: string) => /^\w+-/.test(id) ? parseInt(id.split('-')[0], 36) || 0 : 0
export const closed = (s: Save, id: string) => !!s.settled?.includes(id) ||
  (s.expired !== undefined && stamp(id) <= s.expired && !Object.hasOwn(s.advances ?? {}, id))
function compact(s: Save) {
  const ids = s.settled ?? [], advances = s.advances ?? {}
  const retire = (id: string) => { s.expired = Math.max(s.expired ?? 0, stamp(id)) }
  if (ids.length > 64) for (const id of ids.splice(0, ids.length - 64)) retire(id)
  for (const id of ids) delete advances[id]
  const active = Object.keys(advances)
  if (active.length > 64) {
    const keep = s.ck && tripOf(s.ck)
    for (const id of active.filter(id => id !== keep).sort((a,b) => stamp(a) - stamp(b)).slice(0,active.length-64)) {
      retire(id); delete advances[id]
    }
  }
  if (s.ck && closed(s, tripOf(s.ck))) s.ck = null
}
function receipts(s: Save, b: Partial<Save>, authoritative = false) {
  // 很久沒動的分頁可能還握有已淘汰的預支紀錄，不能靠它重開舊趟次。
  if (authoritative && b.expired !== undefined) for (const id in s.advances) {
    if (stamp(id) <= b.expired && !Object.hasOwn(b.advances ?? {}, id)) delete s.advances[id]
  }
  if (Array.isArray(b.settled)) s.settled = both(s.settled ?? [], b.settled.filter(k => typeof k === 'string'))
  if (b.expired !== undefined) s.expired = Math.max(s.expired ?? 0, b.expired)
  if (b.advances) top(s.advances ??= {}, b.advances)
  compact(s)
}
const actions = (p:Point) => p.eve ? 2*p.eve.done + Number(p.eve.thrown) : p.fog ? p.fog.signal + Number(p.fog.pushed) : p.mail?.length ?? p.timber?.offsets.length ?? p.code ?? 0
export const behind = (a: Point, b: Point) => tripOf(a) === tripOf(b) &&
  (a.i < b.i || a.i === b.i && (actions(a) < actions(b) || actions(a) === actions(b) && (a.pos ?? a.at ?? 0) < (b.pos ?? b.at ?? 0)))
/** 兩份存檔併成一份，寫回 a。a：自己手上的；b：剛讀到、別的分頁寫的；c：兩邊還一樣時的樣子（null＝b 是改版前的分頁整份蓋回來的，沒有共同的起點）。
 *  進度（星星、紀錄、小鎮、升級、收藏、教過的）只會變多。錢把兩邊各自賺的和花的都算進去。
 *  其他（開到一半的那一趟、設定、塗裝、乘客）誰動過就照誰的；自己沒動過就留著對方剛存的，不會拿手上的舊資料蓋掉 */
export function merge(a: Save, b: Save, c: Save | null = null) {
  if (c) {
    for (const k of ['cash', 'runs', 'km'] as const) a[k] = Math.max(0, b[k] + a[k] - c[k])
    // 對方有新的續玩時，這頁的結算不能清掉它。未改動時保留原參照，讓本趟能正常結算。
    if (!same(b.ck, c.ck)) {
      const previous = c.ck && tripOf(c.ck), disk = b.ck && tripOf(b.ck)
      if (!a.ck || same(a.ck,c.ck) || (disk !== previous && (tripOf(a.ck) === previous ||
          (!previous && b.ck?.m === a.ck.m))) || (b.ck && behind(a.ck,b.ck))) a.ck = b.ck
    }
    for (const k of ['pay', 'paint', 'horn', 'useDiesel', 'pax'] as const) if (same(a[k], c[k])) Object.assign(a, { [k]: b[k] })
    const S = a.set as Record<string, unknown>, T = b.set as Record<string, unknown>, U = c.set as Record<string, unknown>; for (const k of new Set([...Object.keys(S), ...Object.keys(T)])) if (same(S[k], U[k])) S[k] = T[k]
  } else {
    /* 舊分頁不知道這邊買過什麼：這邊比較新就照這邊的錢，不會把花掉的退回來；沒買過東西就留多的 */ const n = (q: Save) => Object.values(q.up).reduce((x, y) => x + y, 0) + q.got.length
    if (n(a) <= n(b)) a.cash = Math.max(a.cash, b.cash); a.runs = Math.max(a.runs, b.runs); a.km = Math.max(a.km, b.km)
  }
  /* 同一天、兩邊排的班表卻不一樣（一邊是改版前排的，或那天的等級不同）：星星是照第幾班記的，併起來會跑到別班車上。那一天只留一邊——有共同起點時照先存進去的，舊分頁蓋回來的就照自己的 */
  const x = a.today, y = b.today, odd = x.k && x.k === y.k && (x.lv !== y.lv || !x.old !== !y.old) ? x.k : ''; if (odd && c) { a.today = { ...y }; a.days[odd] = [...(b.days[odd] ?? [])]; if (!b.days[odd]) delete a.days[odd] } else if (y.k > x.k) a.today = { ...y }
  for (const d in b.days) if (d !== odd) a.days[d] = [0, 1, 2].map(i => Math.max(a.days[d]?.[i] ?? 0, b.days[d][i] ?? 0))
  for (const k of ['stars', 'best', 'town', 'up'] as const) top(a[k], b[k]); a.got = both(a.got, b.got); a.seen = both(a.seen, b.seen); a.figs = both(a.figs, b.figs)
  receipts(a, b, !!c)
  if (!a.ck && b.ck && !closed(a,tripOf(b.ck)) && c && !same(b.ck,c.ck)) a.ck = b.ck
  a.tut ||= b.tut; a.d0 = a.d0 && b.d0 ? Math.min(a.d0, b.d0) : a.d0 || b.d0; return a
}
/** 這個分頁上次讀到或寫進去的樣子：對不上，就是別的分頁也開著這個遊戲 */ let last: string | null = null
/** 存不進去（空間滿了、無痕模式）時叫一次 */ export const trouble = { on: () => { }, clear: () => { }, n: 0 }
const read = (s: string | null) => { try { return s ? JSON.parse(s) as Partial<Save> : null } catch { return null } }, /** 改版前的格式（還沒有葉輪） */ stale = (a: Partial<Save>) => (a.up as Partial<Up> | undefined)?.rotor === undefined
// 舊版會整份覆寫主備檔，甚至會更新舊收據。首次讀舊格式，取得鎖後才建立完整保護副本。
const ledger = K + '-receipts', progress = K + '-progress'
// 單一副本的 JSON 語法正確也可能缺欄位。逐份驗證，避免壞檔遮住另一份可用進度。
function candidate(raw: string | null) {
  const s = read(raw)
  if (!s || typeof s !== 'object' || Array.isArray(s) || (!Number.isFinite(s.cash) && !(s.cash === undefined && s.stars && stale(s)))) return null
  for (const a of [s.seen,s.got,s.figs,s.pax,s.settled]) if (a != null && !Array.isArray(a)) return null
  for (const d of Object.values(s.days ?? {})) if (!Array.isArray(d) || !d.every(Number.isFinite)) return null
  for (const o of [s.stars,s.best,s.up,s.town]) if (o != null &&
    (typeof o !== 'object' || Array.isArray(o) || !Object.values(o).every(Number.isFinite))) return null
  const p = s.ck
  if (p != null) {
    if (typeof p.m !== 'string' || !Number.isInteger(p.i) || p.i < 0 || p.i > 32 ||
        !Array.isArray(p.sc) || p.sc.length < 6 || !p.sc.every(Number.isFinite) ||
        !Number.isFinite(p.t) || !Number.isFinite(p.cash)) return null
    for (const a of [p.figs,p.guests,p.clr]) if (a != null && !Array.isArray(a)) return null
    if (p.mail!=null && (!Array.isArray(p.mail) || !p.mail.every(Number.isFinite))) return null
    for (const v of [p.pos,p.vel,p.armed,p.paid,p.brake]) if (v != null && !Number.isFinite(v)) return null
    if (p.eve && (!Number.isInteger(p.eve.done) || p.eve.done<0 || p.eve.done>(p.m==='y1'?3:5) ||
        typeof p.eve.thrown!=='boolean' || typeof p.eve.aided!=='boolean')) return null
    if (p.fog && (!Number.isInteger(p.fog.signal) || p.fog.signal<0 || p.fog.signal>2 ||
        typeof p.fog.pushed!=='boolean' || typeof p.fog.aided!=='boolean')) return null
    if (p.chase && ![p.chase.rear,p.chase.speed,p.chase.impact,p.chase.penalty,p.chase.reg,p.chase.brake].every(Number.isFinite)) return null
    if (p.timber) {
      const t=p.timber
      for (const v of [t.lean,t.speed,t.grip,t.sand,t.heat]) if (v!==undefined && !Number.isFinite(v)) return null
    }
    if (p.timber && (!Array.isArray(p.timber.offsets) || p.timber.offsets.length > 3 ||
        !p.timber.offsets.every(x => Number.isFinite(x) && Math.abs(x) <= 1) ||
        ![p.timber.damage,p.timber.misses,p.timber.assists].every(Number.isFinite))) return null
  }
  return s
}
const protectedSave = (raw: string | null) => {
  const s = candidate(raw)
  return s?.receiptV === 1 && s.up && s.stars && Number.isFinite(s.cash) ? s : null
}
// 沿用最早版本的星星合併。舊分頁不能改新版的餘額、續玩或收據。
function legacyStars(s: Save, full: string) {
  const raw = localStorage.getItem(K)
  if (raw === full) return
  const old = candidate(raw)
  if (old?.stars && stale(old)) merge(s, upgrade({ v:2, stars:old.stars, best:old.best, days:old.days, today:old.today }))
}
export function load(): Save {
  try {
    const snapshot = localStorage.getItem(progress), full = protectedSave(snapshot)
    if (snapshot && full) {
      const s = upgrade(full)
      last = snapshot
      legacyStars(s,snapshot)
      return s
    }
    const raw = localStorage.getItem(K), a = candidate(raw)
    const b = !a || stale(a) ? candidate(localStorage.getItem(B)) : null
    const s = b && a ? merge(upgrade(b), upgrade(a)) : upgrade(a ?? b)
    if (b && a?.ck && !s.settled?.includes(tripOf(a.ck))) s.ck ??= a.ck
    const guard = read(localStorage.getItem(ledger))
    if (guard?.receiptV === 1) receipts(s, guard, true)
    // 基準是玩家實際讀到的進度。修復主檔也等下一次取得寫鎖。
    last = JSON.stringify(s)
    return s
  } catch { return D() }
}
/** 跳關、機器人這些測試用的玩法：從這時起改存到另一格，不碰玩家的存檔 */ let test = false; export const sandbox = () => { test = true }
let memory = false
/** 玩家選擇本次遊玩後，包含已排隊的寫入都只更新記憶體。 */
export const sessionOnly = () => { memory = true; trouble.clear() }
/** 沒有 Web Locks 的 WebView 以同一個 IndexedDB 物件庫的讀寫交易排序。
 * 只借用互斥性，玩家進度仍存在原來的 localStorage。 */
const lockName = 'mountain-rail-upgrade'
let gate: Promise<IDBDatabase> | undefined
function serial(commit: () => boolean) {
  if (globalThis.navigator?.locks) return navigator.locks.request(lockName, commit)
  if (!globalThis.indexedDB) return typeof window === 'undefined' ? commit() : warn()
  gate ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(lockName, 1)
    req.onupgradeneeded = () => req.result.createObjectStore('writes')
    req.onblocked = () => reject(Error("blocked"))
    req.onerror = () => reject(req.error)
    req.onsuccess = () => resolve(req.result)
  })
  return gate.then(db => new Promise<boolean>((resolve, reject) => {
    const tx = db.transaction('writes', 'readwrite')
    tx.onabort = () => reject(tx.error)
    tx.objectStore('writes').get(0).onsuccess = () => {
      try { resolve(commit()) } catch (e) { reject(e) }
    }
  }))
}
const warn = () => { if (!trouble.n++) trouble.on(); return false }
type Change = (candidate: Save) => boolean
export const purchase = (s: Save, buy: Change, done: () => void) => store(s, buy, done)
export function store(s: Save, change?: Change, done?: () => void) {
  let live = true
  const commit = () => {
    if (!live) return false
    live = false
    // 等鎖期間也可能已經跳關。正式檔與收據都不能再碰。
    const prev = test || memory ? null : localStorage.getItem(progress)
    const full = prev === last ? prev : protectedSave(prev) ? prev : null
    const raw = test || memory ? null : full ?? localStorage.getItem(K)
    if (raw && raw !== last) {
      const o = candidate(raw)
      if (o) { merge(s, upgrade(o), stale(o) ? null : upgrade(read(last))); last = raw }
    }
    if (full) legacyStars(s,full)
    const guard = test || memory || full ? null : read(localStorage.getItem(ledger))
    if (guard?.receiptV === 1) receipts(s, guard, true)
    const draft: Save = change ? JSON.parse(JSON.stringify(s)) : s
    if (change && !change(draft)) return false
    compact(draft)
    const t = JSON.stringify(draft)
    if (test && !memory) localStorage.setItem(K + '-test', t)
    else if (!memory) {
      localStorage.setItem(progress, t)
      try { localStorage.setItem(K, t) } catch {
        localStorage.setItem(progress, prev ?? 'null')
        return warn()
      }
      last = t
      try { localStorage.setItem(B, t) } catch { /* 保留舊備份 */ }
      if (trouble.n) trouble.clear()
      trouble.n = 0
    }
    if (draft !== s) {
      // 音量與自動畫質回呼持有原物件。
      Object.assign(s, draft, { set: Object.assign(s.set, draft.set), up: Object.assign(s.up, draft.up) })
    }
    done?.()
    return true
  }
  const failed = () => { live = false; gate = undefined; return warn() }
  try {
    const result = test || memory ? commit() : serial(commit)
    if (typeof result === 'boolean') return result
    return new Promise<boolean>(resolve => {
      const timer = setTimeout(() => resolve(failed()), 3000)
      result.then(ok => { clearTimeout(timer); resolve(ok) }, () => { clearTimeout(timer); resolve(failed()) })
    })
  } catch { return failed() }
}
/** 小鎮等級 0–5 */
export const LV = [2, 6, 12, 20, 30], townLv = (n: number) => LV.filter(q => n >= q).length
