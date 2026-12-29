import type { Assist } from '../heli/flight'
import { rng } from './math'
export type UpKey = 'fuel' | 'winch' | 'light' | 'stab'
export type FacKey = 'radar' | 'fuel' | 'med' | 'shop' | 'dorm' | 'hangar' | 'mast' | 'pier' | 'camp1' | 'camp2' | 'camp3'
/** 救援名冊的一筆 */
export interface LogRow { n: string; r: string; w: string; d: string }
/** 某一天的出勤成績：s 分數、g 完成幾個條件、n 救了幾人、t 秒數 */
export interface DayRec { s: number; g: number; n: number; t: number; /** 那天飛的是山谷那一份（舊紀錄沒有這一欄，一定是海上） */ valley?: boolean; power?: boolean; anchorage?: boolean; offshore?: boolean; eye?: boolean }
/** 每日出勤飛到一半：哪一天、做完幾件、當時的狀態。關掉 App 也能接著飛 */
export interface Resume { key: string; n: number; s: any; /** 飛的是山谷還是海上那一份（舊存檔沒有這一欄，一定是海上） */ valley?: boolean; power?: boolean; anchorage?: boolean; offshore?: boolean; eye?: boolean }
export interface CargoSave {
  n: number; back: boolean; x: number; z: number; angle: number; omega: number
  pitch?: number; rate?: number; vx?: number; vz?: number
  t: number; miss: number; perfect: number; aid: boolean; corrected?: boolean; guide?: boolean; approach?: boolean; stalled?: number
}
export interface WashSave {
  n:number; phase:number; cleared:number; t:number; x:number; y:number; z:number; rx:number; rz:number
  errors:number; used:boolean; assist:boolean; stall:number; lowered:boolean; steer:number; departure:number
}
export interface Save {
  flights?: Record<string, { n: number; s: import('../game/game').Snap; weather: string }>
  ongoing?: string
  wash?: Partial<Record<'m16'|'m17',WashSave>>
  washLast?: 'm16'|'m17'
  cargo?: Partial<Record<'m14' | 'm15', CargoSave>>
  cargoLast?: 'm14' | 'm15'
  /** 燈號定位：已確認人數與累計航時，與每日續飛分開。 */
  signals?: { n: number; t: number; hp?: number; fuel?: number; assisted?: boolean; lastAuto?: boolean }
  v: number; money: number; up: Record<UpKey, number>; done: Record<string, { stars: number; best: number }>; assist: Assist; swapped?: boolean; precise?: boolean; quality: 'auto' | 0 | 1 | 2; sfx: number; music: number; voice: number; vib: boolean; sens: number; tut: boolean; /** 自動畫質上次少畫了幾段（0–2） */ auto: number; /** 上次的解析度係數（0.7–1） */ res: number; /** 省電：30 格、低解析度 */ eco: boolean
  /** 救過的人（最新在後，最多留 400 筆）與總人數 */ log: LogRow[]; saved: number
  fac: Partial<Record<FacKey, 1>>; daily: Record<string, DayRec>; dbest: number; patrol: { best: number; n: number }; stat: { flights: number; hoists: number; smooth: number; ops: number; fires: number; patients: number }; tips: Record<string, number>; mile: number; skin: number; resume: Resume | null
}
let K = 'heli-rescue-v1'; /** 備份：舊版的頁面還開著時，它不會檢查就直接蓋掉整份存檔，下次開新版時靠這一份補回來 */ const B = 'heli-rescue-v1b'
// 保留原本兩個鍵。舊 v3 會同時覆蓋它們，所以另存最後一次提交和正在等鎖的快照。
const recovery = 'heli-rescue-recovery', pending = 'heli-rescue-pending'
let last: string | null = null, journal: string | null = null, revision = 0
let writing: Promise<boolean> | undefined
const parse = (s: string | null) => { try { return JSON.parse(s || 'null') } catch { return null } }
// 同一修訂的候選快照各自落盤。首次遷移不依賴仍會被舊版覆寫的主檔。
const own = pending + '-' + Math.random().toString(36).slice(2)
let requested = 0, staged = 0
// 僅認得讀檔時已比較過的候選。另一頁即使寫同一版、同一毫秒，也要重新載入。
let inherited: ReturnType<typeof validPending> = []
function candidates() {
  const keys = [pending]
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith(pending + '-')) keys.push(k)
  }
  return keys.map(k => ({ k, p: parse(localStorage.getItem(k)) })).filter(x => x.p?.save)
}
function validPending() {
  const id = parse(last)?.id
  return candidates().filter(({ k, p }) => p.rev === revision + 1 &&
    p.base === (id ?? (k === pending ? raw : 'initial')))
    .sort((a, b) => (b.p.at ?? 0) - (a.p.at ?? 0) || a.k.localeCompare(b.k))
}
function retireInherited() {
  for (const { k, p } of inherited) {
    if (k !== own && parse(localStorage.getItem(k))?.id === p.id) localStorage.removeItem(k)
  }
  inherited = []
}
/** 測試用的入口（跳關、自動駕駛、改存檔）一被用到，這一頁就改寫到另一個存檔鍵，碰不到玩家的進度 */
export function sandbox() { if (K === 'heli-rescue-test') return; K = 'heli-rescue-test'; raw = null; try { raw = localStorage.getItem(K) } catch { /* 無痕模式 */ } }
export function storeSky(sky: string) {
  if (K !== 'heli-rescue-test') try { localStorage.setItem('heli-rescue-sky', sky) } catch { /* 無痕模式 */ }
}
const def = (): Save => ({ v: 3, flights: {}, ongoing: undefined, money: 0, up: { fuel: 0, winch: 0, light: 0, stab: 0 }, done: {}, assist: 0, quality: 'auto', sfx: 0.9, music: 0.6, voice: 0.9, vib: true, sens: 1, tut: false, auto: 0, res: 1, eco: false, log: [], saved: 0, fac: {}, daily: {}, dbest: 0, patrol: { best: 0, n: 0 }, stat: { flights: 0, hoists: 0, smooth: 0, ops: 0, fires: 0, patients: 0 }, tips: {}, mile: 0, skin: 0, resume: null })
export let save: Save = def()
/** 上次讀到或寫進去的原文：和現在存著的不一樣，表示另一個分頁飛了更新的進度，這一頁就不能再寫，免得蓋回去 */
let raw: string | null = null
/** 給畫面接：另一頁有更新的進度、進度寫不進去 */
export const onSave = { clash: () => {}, loadFailed: false, lost: (_on: boolean) => {} }
export let clash = false; const stale = () => { if (!clash) { clash = true; onSave.clash() } }
export function load() {
  try {
    raw = localStorage.getItem(K)
    const s = parse(raw)
    if (K === 'heli-rescue-test') { if (s) save = upgrade(s); return }
    last = localStorage.getItem(recovery)
    const r = parse(last)
    revision = r?.rev ?? 0
    inherited = validPending()
    const restored = inherited[0]?.p.save ?? r?.save
    if (restored) save = upgrade(restored)
    else {
      const b = parse(localStorage.getItem(B))
      if (s && (s.v ?? 0) < 3 && b?.v === 3) save = merge(upgrade(s), upgrade(b))
      else if (s || b) save = upgrade(s || b)
    }
  } catch { onSave.loadFailed = true; onSave.lost(true) }
  try { window.addEventListener('storage', (e) => {
    if (K !== 'heli-rescue-test' && (e.key === K || e.key === recovery || e.key?.startsWith(pending))) current(K)
  }) } catch { /* 不支援 */ }
}
/** 第一階段的存檔沒有版本號：經費、改裝、星等原樣保留，並把已完成任務救過的人補進名冊 */
export function upgrade(s: any): Save {
  const d = def(), o: Save = { ...d, ...s, up: { ...d.up, ...s.up }, done: { ...s.done }, fac: { ...s.fac }, daily: { ...s.daily }, patrol: { ...d.patrol, ...s.patrol }, stat: { ...d.stat, ...s.stat }, tips: { ...s.tips }, log: Array.isArray(s.log) ? s.log : [] }
  if (!s.v) { const add = (id: string, w: string, roles: string[]) => { if (o.done[id]) roles.forEach((r, i) => o.log.push({ n: person(w.length * 97 + i * 13 + id.charCodeAt(1)), r, w, d: '' })) }; add('m2', '沉船角礁區', ['船長', '輪機員', '甲板員']); add('m3', '外海搜索區', ['二副', '水手']); add('m4', '颱風暴風圈', ['輪機長', '二管輪', '水手長', '廚師', '實習生', '大副', '船長']); o.saved = o.log.length; o.stat.hoists = o.saved; o.stat.smooth = Math.round(o.saved / 2); o.stat.flights = Object.keys(o.done).length }
  if ((s.v ?? 0) < 3 && o.quality === 'auto') { const a = +s.auto || 0; o.res = [1, 0.85, 0.72, 0.72, 0.72, 0.7][a] ?? 1; o.auto = a > 3 ? 2 : a > 2 ? 1 : 0 } // 舊的自動畫質是 0–5 段，換成解析度＋少畫幾段
  else if ((s.v ?? 0) < 3) { o.res = 1; o.auto = 0 } // 自己選過畫質的：照他選的，不套用以前降過的解析度
  // 舊燈號紀錄只有人數。從未手動成功過，已救的人必然是代按。
  if (o.signals && o.signals.n > 0 && o.signals.assisted == null && !o.tips.op_lamp)
    o.signals = { ...o.signals, assisted: true, lastAuto: o.signals.lastAuto ?? true }
  o.v = 3; return o
}
/** 舊版頁面寫的那一份（a）和新版最後的備份（b）合成一份：每一項都取比較多的，誰的進度都不會不見 */
function merge(a: Save, b: Save): Save {
  const top = <T extends Record<string, number>>(x: T, y: T) => { const o = { ...x, ...y } as Record<string, number>; for (const k in o) o[k] = Math.max(x[k] ?? 0, y[k] ?? 0); return o as T }, o: Save = { ...b, money: Math.max(a.money, b.money), saved: Math.max(a.saved, b.saved), dbest: Math.max(a.dbest, b.dbest), mile: Math.max(a.mile, b.mile), log: a.log.length > b.log.length || a.saved > b.saved ? a.log : b.log, up: top(a.up, b.up), stat: top(a.stat, b.stat), patrol: top(a.patrol, b.patrol), fac: { ...a.fac, ...b.fac }, tips: { ...a.tips, ...b.tips }, done: { ...a.done, ...b.done }, daily: { ...a.daily, ...b.daily }, resume: b.resume ?? a.resume }
  for (const k in a.done) if (b.done[k]) o.done[k] = { stars: Math.max(a.done[k].stars, b.done[k].stars), best: Math.min(a.done[k].best, b.done[k].best) }; for (const k in a.daily) if (b.daily[k] && a.daily[k].s > b.daily[k].s) o.daily[k] = a.daily[k]; return o
}
// 等鎖期間可能已經讀過測試入口，不能讓排隊中的寫入碰到正式鍵。
function current(key: string) {
  if (clash || key !== K) return false
  if (localStorage.getItem(key) !== raw || (key !== 'heli-rescue-test' &&
      (localStorage.getItem(recovery) !== last || validPending().some(({ k, p }) =>
        k !== own && !inherited.some(old => old.k === k && old.p.id === p.id))))) { stale(); return false }
  return true
}
function commit(key: string) {
  try {
    if (!current(key)) return false
    if (!journal || localStorage.getItem(own) !== journal) { onSave.lost(true); return false }
    const entry = JSON.parse(journal), s = JSON.stringify(entry.save)
    delete entry.base
    const next = JSON.stringify(entry)
    localStorage.setItem(recovery, next); last = next; revision = entry.rev
    localStorage.setItem(key, s); raw = s
    if (localStorage.getItem(own) === journal) localStorage.removeItem(own)
    journal = null; retireInherited()
    // 只有新版復原檔與主檔都已落盤，才回收先前中斷、確定已過期的快照。
    for (const { k, p } of candidates()) {
      if (p.rev <= revision && p.id && parse(localStorage.getItem(k))?.id === p.id) localStorage.removeItem(k)
    }
    try { localStorage.setItem(B, s) } catch { /* 另有獨立復原紀錄 */ }
    if (staged === requested) onSave.lost(false)
    return true
  } catch { onSave.lost(true); return false }
}
// 沒有 Web Locks 的 WebView 用同一個 IndexedDB 讀寫交易排隊，資料仍存在原來的鍵。
let queue: Promise<IDBDatabase> | undefined
async function queued(key: string, flush: () => boolean) {
  const db = await (queue ??= new Promise<IDBDatabase>((resolve, reject) => {
    const r = indexedDB.open('heli-rescue-lock', 1)
    r.onupgradeneeded = () => r.result.createObjectStore('writes')
    r.onsuccess = () => resolve(r.result)
    r.onblocked = () => reject(new Error('IDB blocked'))
    r.onerror = () => reject(r.error)
  }))
  return new Promise<boolean>((resolve, reject) => {
    const tx = db.transaction('writes', 'readwrite')
    tx.onabort = () => reject(tx.error)
    tx.objectStore('writes').get(key).onsuccess = () => resolve(flush())
  })
}
export async function store(): Promise<boolean> {
  const key = K, requestId = ++requested
  try {
    if (!current(key)) return false
    if (key === 'heli-rescue-test') {
      const s = JSON.stringify(save); localStorage.setItem(key, s); raw = s; onSave.lost(false); return true
    }
    const previous = inherited[0]?.p ?? parse(last)
    if (previous && !journal && JSON.stringify(save) === JSON.stringify(previous.save)) {
      onSave.lost(false); return true
    }
    // 在顯示獎勵、離開或切到背景前同步落盤。同頁連續寫入以最新快照為準。
    const at = Math.max(Date.now(), (previous?.at ?? 0) + 1)
    const next = JSON.stringify({ rev: revision + 1, id: at + '-' + Math.random(), at, base: parse(last)?.id ?? 'initial', save })
    localStorage.setItem(own, next); journal = next; staged = requestId
    if (writing) return writing
    const flush = () => { writing = undefined; return commit(key) }
    // 兩種鎖都不能用時僅保留可復原的私有快照，不在鎖外覆寫共用主檔。
    const fallback = () => {
      queue = undefined
      if (!current(key)) return false
      if (!journal || localStorage.getItem(own) !== journal) { onSave.lost(true); return false }
      retireInherited()
      inherited = [{ k: own, p: JSON.parse(journal) }]
      journal = null
      if (staged === requested) onSave.lost(false)
      return true
    }
    const idb = () => queued(key, flush).catch(fallback)
    writing = navigator.locks ? navigator.locks.request(key, flush).catch(idb) : idb()
    const request = writing
    try { return await request } finally { if (writing === request) writing = undefined }
  } catch { onSave.lost(true); return false }
}
export function wipe() { const { assist, quality, sfx, music, voice, vib, sens, auto, res, eco } = save; save = { ...def(), assist, quality, sfx, music, voice, vib, sens, auto, res, eco }; store() }
export const UPS: Record<UpKey, { name: string; desc: string[]; cost: number[] }> = {
  fuel: { name: '副油箱', desc: ['標準油箱', '航程多 25%', '航程多 50%', '航程多 80%'], cost: [300, 600, 1000] },
  winch: { name: '絞車', desc: ['每秒 3 公尺', '收放更快、擺盪較小', '可一次吊兩個人', '最快速、強力減擺'], cost: [350, 700, 1100] },
  light: { name: '探照燈', desc: ['標準光束', '更亮更遠', '光圈加寬、熱像更遠', '氙氣大燈'], cost: [250, 500, 900] },
  stab: { name: '飛行穩定系統', desc: ['標準', '陣風影響減 17%', '陣風影響減 34%', '陣風影響減一半'], cost: [400, 800, 1200] },
}
/** 基地設施：救過的人越多、能蓋的越多，蓋了就真的出現在島上 */
export const FACS: { k: FacKey; name: string; need: number; cost: number; text: string; /** 要先飛過哪一關 */ after?: string }[] = [
  { k: 'radar', name: '雷達站', need: 3, cost: 300, text: '遠 35% 就能發現落海的人' }, { k: 'fuel', name: '油料庫', need: 8, cost: 500, text: '每趟出勤多 12% 油料' }, { k: 'med', name: '醫護站', need: 15, cost: 700, text: '失溫時間更長，病患更能撐' }, { k: 'shop', name: '維修工廠', need: 24, cost: 900, text: '機身碰撞損傷少 25%' },
  { k: 'dorm', name: '機組宿舍', need: 35, cost: 1100, text: '救生員受傷少 30%' }, { k: 'mast', name: '通訊塔', need: 48, cost: 1300, text: '每日出勤經費多 25%' }, { k: 'hangar', name: '第二機棚', need: 64, cost: 1600, text: '開放兩種機身塗裝' }, { k: 'pier', name: '感謝碼頭', need: 85, cost: 2000, text: '獲救的漁船會回來停靠' },
  { k: 'camp1', name: '山區醫護屋', need: 20, cost: 700, text: '山區出勤多 15% 油料', after: 'm8' }, { k: 'camp2', name: '山區油庫與夜燈', need: 40, cost: 1200, text: '降落營地會修理機身', after: 'm9' }, { k: 'camp3', name: '山區觀測塔', need: 60, cost: 1800, text: '貼壁時陣風減弱三成', after: 'm11' },
]
export const hasFac = (k: FacKey) => !!save.fac[k]
/** 機組經驗：吊得多、吊得穩、送得多，就會慢慢變熟練（0–5 級） */
export const CREW = { diver: { name: '救生員', by: () => save.stat.hoists, step: [4, 12, 28, 55, 100], unit: '次吊掛', text: '每級扣掛快 5%' }, winch: { name: '機工長', by: () => save.stat.smooth, step: [3, 10, 24, 48, 90], unit: '次平穩吊掛', text: '每級吊索更穩' }, medic: { name: '醫官', by: () => save.stat.patients, step: [1, 3, 7, 14, 25], unit: '位病患送達', text: '每級病患耐受多 4%' } }
export const crewLevel = (k: keyof typeof CREW) => { const v = CREW[k].by(); let n = 0; for (const s of CREW[k].step) if (v >= s) n++; return n }
const SUR = '陳林黃張李王吳劉蔡楊許鄭謝郭洪邱曾廖賴徐周葉蘇莊江何蕭羅高簡', G1 = ['志明', '淑芬', '俊傑', '雅婷', '建宏', '怡君', '家豪', '美玲', '承恩', '詩涵', '冠宇', '佳穎', '宗翰', '欣怡', '柏翰', '雅雯', '信宏', '惠雯', '國華', '秀英', '文雄', '麗華', '阿水', '春生', '明德', '玉珍', '子軒', '宜庭', '品睿', '若瑄']
/** 固定種子的人名，同一個人永遠同名 */
export const person = (seed: number) => { const r = rng(seed * 7919 + 13); return SUR[Math.floor(r() * SUR.length)] + G1[Math.floor(r() * G1.length)] }
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
/** 把這一趟救到的人寫進名冊 */
export function logRescue(L: { r: string; w: string }[], place: string) { const d = dayKey(); for (const x of L) { save.saved++; save.log.push({ n: person(save.saved * 31 + d.length + new Date().getDate()), r: x.r, w: x.w || place, d }) } if (save.log.length > 400) save.log.splice(0, save.log.length - 400) }
