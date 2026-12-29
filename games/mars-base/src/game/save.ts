// 存檔：每到一個任務步驟就存一份，失敗時從同一份立刻重來。第一階段的舊存檔會自動升級，進度不會消失。
import type { Sim } from '../base/sim'
import { box, name } from '../pref'
import { dayAt, packDay, type DType } from './days'
import { count as moonCount } from './phobos'
export interface Cable { a: number; b: number; seed: number }
export interface Save {
  v: number; step: number; sim: Sim; hour: number; sol: number; hero: [number, number, number]; rover: { p: [number, number, number]; bat: number; ice: number; free: boolean }; cables: Cable[]; sci: string[]; sp: number; flags: Record<string, number>; storm: number; time: number; crate: boolean; score: { off: string[]; min: number }; set: { eye: boolean }
  /** 第二階段：熔岩管、基地計畫、每日任務、六輪車配備、上次離開的時間 */
  cave: { in: boolean; lights: number[][]; finds: string[] }; proj: string[]; harvest: number; days: Record<string, number>; best: Record<string, number>; load: number; seen: number; /** 玩過的每日任務當天是什麼（任務,天候,條件） */ done: Record<string, string>
  /** 第三階段：長途遠征 */
  rappel?: import('./rappel').RappelLog
  stormRun?: import('./storm').StormLog
  phobos?: import('./phobos').MoonLog
  flight?: import('./flight').FlightLog
  trip: TripS
  /** 從舊格子搬過來時，舊檔那時候的時間；重新開始的不再搬 */ from?: number
}
/** in：人在大峽谷；van：拖車停的位置；hook：掛在車後面；camp：遮陽棚打開；old：老探測器 0 埋著、1 擦乾淨、2 醒了、3 在平台車上、4 住在基地 */
export interface TripS { in: boolean; van: [number, number, number] | null; hook: boolean; camp: number; old: number }
export const trip0 = (): TripS => ({ in: false, van: null, hook: false, camp: 0, old: 0 })
export const extra = () => ({ cave: { in: false, lights: [], finds: [] }, proj: [], harvest: 0, days: {}, best: {}, load: 0, seen: 0, done: {}, trip: trip0() })
/** v1（第一階段）→ v2：步驟 0–24 完全沿用；舊版最後一步「自由探索」的編號 25，剛好接上第五個任務的開頭 */
export function migrate(s: any): Save | null {
  if (!s || typeof s !== 'object' || !s.sim || !(s.v === 1 || s.v === 2)) return null
  const o = { ...extra(), ...s, v: 2 } as Save; o.cave = { ...extra().cave, ...(s.cave ?? {}) }; o.trip = { ...trip0(), ...(s.trip ?? {}) }; if (s.v === 1) o.step = Math.min(25, Math.max(0, s.step | 0))
  // 舊版只記了哪天幾顆星，沒記那天是什麼任務：照舊版的排法和現在解鎖到哪推回去，釘住，之後再解鎖也不會換
  if (!s.done) { const can = (t: DType) => t === 'cave' ? o.cave.finds.includes('ice') : t === 'repair' ? !!o.flags?.tower : t !== 'star'; o.done = {}; for (const k in o.days) { const n = Date.parse(k) / 864e5; if (Number.isInteger(n)) o.done[k] = packDay(dayAt(n, can, true)) } }
  return o
}
/** 舊版寫的那一格。還開著的舊版分頁只會寫到這裡，蓋不到新進度；我們只讀不寫，剛好也是備份 */
const OLD = 'mars-base.v1', BOX = 'mars-base.box'
let K = 'mars-base.v2', /** 這個分頁上次讀到或寫下的是哪一份 */ mine = 0
let generation = 0, protectedSave = false
const BACK = 'mars-base.v2.previous'
// 僅在讀取實際存檔時檢查重建場景用的資料。舊版本缺少的選填欄位仍由 migrate 補齊。
function usable(raw: any) {
  try {
    const s = migrate(raw)
    const pos = (p: unknown) => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite)
    const record = (o: unknown) => o && typeof o === 'object' && !Array.isArray(o)
    if (!s || !Number.isInteger(s.step) || s.step < 0 || !pos(s.hero) || !pos(s.rover?.p) ||
        ![s.flags,s.sim.on,s.sim.up,s.days,s.best,s.done].every(record) || !Array.isArray(s.sim.mods) ||
        !s.sim.mods.every(m => m && ['hab','solar','oxy','battery','greenhouse','tower','shop','dome'].includes(m.kind)
          && [m.x,m.z,m.yaw,m.id].every(Number.isFinite)) ||
        ![s.hour,s.sol,s.time,s.sp,s.sim.health,s.sim.battery,s.sim.suitO2,s.sim.suitPow,
          s.sim.suitT,s.sim.water,s.rover.bat,s.rover.ice,s.storm,s.score?.min].every(Number.isFinite) ||
        ![s.cables,s.sci,s.proj,s.cave.finds,s.cave.lights,s.sim.dead,s.score.off].every(Array.isArray) ||
        !s.cables.every(c => c && [c.a,c.b,c.seed].every(Number.isFinite)) ||
        (s.trip.van && !pos(s.trip.van))) return null
    // 火衛一只有終幕可停在路線尾端，否則下一格會讀到不存在的落點。
    const f=s.phobos?.run
    if(f){
      const end=moonCount(f)
      if((f.leg!==1&&f.leg!==2)||!Number.isInteger(f.i)||f.i<0||f.i>end||
        (f.mode==='end')!==(f.i===end)||
        !['jet','coast','brake','settle','walk','take','catch','hug','end'].includes(f.mode)||
        ![f.time,f.elapsed,f.u,f.start,f.side,f.walk,f.clean,f.caught].every(Number.isFinite)||
        (f.day&&!Number.isFinite(Date.parse(f.day))))return null
    }
    return s
  } catch { return null }
}
let revision: string | null = null, legacy: string | null = null, restarting = false
const raw = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const parse = (t: string | null): any => { try { return JSON.parse(t ?? 'null') } catch { return null } }
/** 除錯跳關與量測：這個分頁從此用另一格存檔，碰不到玩家的進度 */
export const sandbox = () => { if (box.on) return; box.on = true; K = 'mars-base.test'; restarting = false; mine = parse(revision = raw(K))?.seen ?? 0; try { sessionStorage.setItem(BOX, '1') } catch { /* 記不住就只有這次 */ } }
try { if (sessionStorage.getItem(BOX)) sandbox() } catch { /* 沒有這個功能的環境 */ }
export const keyNow = () => K
const ahead = (b: Save, a: Save) => b.step !== a.step ? b.step > a.step : b.time > a.time
export const load = (): Save | null => {
  try {
    if (restarting && !newer()) return null
    generation++
    restarting = false
    protectedSave = true
    const r = parse(revision = localStorage.getItem(K)), a = usable(r)
    mine = r?.seen ?? 0
    if (box.on) return migrate(r)
    legacy = localStorage.getItem(OLD)
    if (!a && revision !== null) {
      if (r?.v > 2) return null
      const previous = usable(parse(localStorage.getItem(BACK)))
      protectedSave = !previous
      return previous
    }
    protectedSave = false
    const b = usable(parse(legacy)); if (b && (!a || (b.seen > (a.from ?? 0) && ahead(b, a)))) { b.from = b.seen; return b } return a   // 第一次換過來，或舊分頁真的玩得比較前面
  } catch { return null }
}
/** 別的分頁已經寫了更新的一份：這個分頁手上的是舊的 */
export const newer = () => raw(K) !== revision
export const legacyChanged = () => !box.on && raw(OLD) !== legacy
/** 這次開啟期間，存檔空間滿了（十款遊戲共用同一份空間） */
export const full = { on: false }
/** 存不進去就先丟掉自己的首頁照片再試一次；還是不行回傳 false，讓畫面告訴玩家 */
function putSave(s: Save) {
  if ((!box.on && protectedSave) || newer()) return false
  const prev = revision
  s.seen = Math.max(Date.now(), mine + 1); const t = JSON.stringify(s), put = () => { if (newer()) return false; localStorage.setItem(K, t); revision = t; mine = s.seen
    // 先確保主檔成功。備份空間不足不能拖累這次的存檔，也不拿損壞的資料輪替。
    if (!box.on && prev && usable(parse(prev))) {
      try { localStorage.setItem(BACK, prev) } catch { /* 主檔已成功 */ }
    }
    if (restarting) { restarting = false; try { localStorage.removeItem(name('shot')) } catch { /* 照片可留 */ } }
    return true }
  try { return put() } catch { try { full.on = true; localStorage.removeItem(name('shot')); return put() } catch { return false } }
}
// 同一頁依序排隊。切換存檔或重新讀取後，作廢仍在等鎖的舊快照。
let pending: Promise<boolean> | null = null
export const saving = () => pending
// 沒有 Web Locks 的舊 WebView 用同一個讀寫交易排隊。資料仍只存原本那一格。
let guard: Promise<IDBDatabase> | undefined
async function withGuard(work: () => boolean, signal: AbortSignal) {
  const connection = guard ??= new Promise<IDBDatabase>((resolve, reject) => {
    const open = indexedDB.open('mars-base.writer', 1)
    open.onupgradeneeded = () => open.result.createObjectStore('guard')
    open.onsuccess = () => {
      const db = open.result
      if (guard !== connection) { db.close(); reject(); return }
      db.onversionchange = db.onclose = () => { if (guard === connection) guard = undefined; db.close() }
      resolve(db)
    }
    open.onerror = open.onblocked = () => reject()
  })
  const reset = () => {
    if (guard !== connection) return
    guard = undefined
    void connection.then(db => db.close(), () => {})
  }
  signal.addEventListener('abort', reset, { once: true })
  try {
    const db = await connection
    if (signal.aborted) return false
    return await new Promise<boolean>((resolve, reject) => {
      const tx = db.transaction('guard', 'readwrite')
      signal.addEventListener('abort', () => { try { tx.abort() } catch { /* 交易已結束 */ } }, { once: true })
      tx.onabort = tx.onerror = () => reject()
      tx.objectStore('guard').get(0).onsuccess = () => resolve(work())
    })
  } catch { reset(); return false }
  finally { signal.removeEventListener('abort', reset) }
}
export function store(s: Save): boolean | Promise<boolean> {
  if (restarting) s.from = 9e15
  const locks = typeof window !== 'undefined' && window.navigator?.locks
  if (box.on || (!locks && typeof indexedDB === 'undefined')) return putSave(s)
  const key = K, id = generation, copy = structuredClone(s), controller = new AbortController()
  const { signal } = controller
  const write = () => {
    if (signal.aborted || key !== K || id !== generation || !putSave(copy)) return false
    s.seen = copy.seen
    if (copy.from !== undefined) s.from = copy.from
    return true
  }
  // 即使平台沒回報取消，也要放行重試。延遲抵達的回呼不可再寫入。
  const job = new Promise<boolean>(resolve => {
    const timer = setTimeout(() => { controller.abort(); resolve(false) }, 4000)
    const finish = (ok: boolean) => { clearTimeout(timer); resolve(ok) }
    const request = locks ? locks.request(key, { signal }, write) : withGuard(write, signal)
    void request.then(finish, () => finish(false))
  }).catch(() => false)
  pending = job
  void job.then(() => { if (pending === job) pending = null })
  return job
}
export function saved(s: Save, done: (ok: boolean) => void) {
  const write = store(s)
  if (typeof write === 'boolean') done(write)
  else void write.then(done)
}
// 等新局真正寫成功才取代舊局，沿用原本的版本下限，保留 v1 備份。
export const wipe = () => { generation++; restarting = true }
export const cancelRestart = () => { if (restarting) { generation++; restarting = false } }

/** 讀取統計不影響存檔。從量測入口直接移動角色或換關，也必須先隔離。
 * 方法綁回遊戲本體，正常遊戲裡的重生、上下車不經過代理。 */
export function debugGame<T extends object>(game: T): T {
  // 預設只讀欄位。任何深度的寫入或方法呼叫都先換格，包含先前取出的參照。
  const cache = new WeakMap<object, object>()
  const wrap = (o: object): any => {
    if (box.on) return o
    if (cache.has(o)) return cache.get(o)
    const read = (k: PropertyKey) => {
      const v = Reflect.get(o, k, o)
      if (typeof v === 'function') return (...args: unknown[]) => {
        const root = game as any
        const query = (o === root && k === 'knows') || (o === root.w && (k === 'profile' || k === 'stats')) ||
          (o === root.w?.terrain && (k === 'height' || k === 'surface')) ||
          (!args.length && (k === 'asArray' || k === 'clone' || k === 'length' || k === 'lengthSquared') &&
            (o === root.hero?.pos || o === root.rover?.root?.absolutePosition))
        if (!query) sandbox()
        return v.apply(o, args)
      }
      return v && typeof v === 'object' ? wrap(v) : v
    }
    const proxy = new Proxy(Object.create(null), {
      get: (_, k) => read(k),
      has: (_, k) => Reflect.has(o, k),
      ownKeys: () => Reflect.ownKeys(o),
      getOwnPropertyDescriptor(_, k) {
        const d = Reflect.getOwnPropertyDescriptor(o, k)
        if (d) return { configurable: true, enumerable: d.enumerable, value: read(k) }
      },
      set(_, k, value) { sandbox(); return Reflect.set(o, k, value, o) },
      deleteProperty(_, k) { sandbox(); return Reflect.deleteProperty(o, k) },
      defineProperty(_, k, d) { sandbox(); return Reflect.defineProperty(o, k, d) },
    })
    cache.set(o, proxy)
    return proxy
  }
  return wrap(game) as T
}
