import { CAP } from './game/herd'
import type { Snap } from './game/snap'
import { dayMission, GOALS } from './game/daily'
import { CH } from './game/missions'
import { seed } from './game/coach'
export type RoomId = 'granary' | 'queen' | 'nursery' | 'barracks' | 'scent' | 'garden' | 'track' | 'honey'
export interface RoomRec { id: RoomId; slot: number; lv: number }
export interface DayRec { stars: number; score: number; time: number; team: string; /** 三顆星各自有沒有拿到 */ met?: boolean[]; /** 花盆目標加進來之前的輪替（舊版玩的） */ old?: boolean }
export interface Save {
  v: 2; mission: number; ch2: number; /** 陽台花盆過了幾關 */ ch3: number; chap: 0 | 1 | 2; food: number; total: number; workers: number; soldiers: number; rooms: RoomRec[]; delivered: number; lost: number; quality: 'auto' | 'low' | 'mid' | 'high'; music: number; sfx: number; voice: number; buzz: boolean; /** 省電：30 格＋低解析度 */ eco: boolean; time: number
  /** 任務星等與最佳秒數：0–3 草地、4–6 廚房、8–13 花盆 */
  stars: number[]; best: number[]; days: Record<string, DayRec>; dbest: Record<string, number>; seen: string[]; team: string; tips: string[]; /** 已經付過糧食、還沒孵出來的卵 */ eggs: number
  /** 還沒玩完的那一局 */
  snap: Snap | null
}
// 舊版會截掉第 13 格。只在第一次讀舊鍵，保留原檔供舊版使用。
const legacy = 'ant-empire-save', K = 'ant-empire-save-v3'
export const fresh = (): Save => ({ v: 2, mission: 0, ch2: 0, ch3: 0, chap: 0, food: 4, total: 0, workers: 9, soldiers: 0, rooms: [{ id: 'queen', slot: 4, lv: 1 }, { id: 'granary', slot: 0, lv: 1 }], delivered: 0, lost: 0, quality: 'auto', music: 0.7, sfx: 0.9, voice: 0.9, buzz: true, eco: false, time: 0, stars: Array(14).fill(0), best: Array(14).fill(0), days: {}, dbest: {}, seen: [], team: 'worker', tips: [], eggs: 0, snap: null })
/** 第一階段存檔：巢室搬到同樣的位置，累計糧食用現有糧食加上運回的份數估，過關的任務先給一顆星 */
const OLD: Record<string, number> = { granary: 0, queen: 4, nursery: 1, barracks: 2, scent: 3 }, REWARD = [9, 20, 30, 94]
export function migrate(raw: unknown): Save {
  const f = fresh(); if (!raw || typeof raw !== 'object') return f; const o = raw as { v?: number; mission?: number; food?: number; delivered?: number; rooms?: unknown }
  if (o.v === 1) {
    const done = Math.max(0, Math.min(4, o.mission ?? 0)), rooms = (Array.isArray(o.rooms) ? (o.rooms as string[]) : ['queen', 'granary']).filter((r) => r in OLD).map((r) => ({ id: r as RoomId, slot: OLD[r], lv: 1 })); for (const r of ['queen', 'granary']) if (!rooms.some((x) => x.id === r)) rooms.push({ id: r as RoomId, slot: OLD[r], lv: 1 })
    return { ...f, ...(raw as Partial<Save>), v: 2, rooms, total: Math.max(o.food ?? 0, REWARD.slice(0, done).reduce((a, b) => a + b, 0), (o.delivered ?? 0) * 5), stars: f.stars.map((_x, i) => (i < done ? 1 : 0)), best: f.best, days: {}, dbest: {}, tips: seed({ mission: done, ch2: 0, ch3: 0, delivered: o.delivered ?? 0 }), snap: null, seen: ['seed', 'dew', 'leg', 'cookie', 'antlion', 'rival', 'spider', 'berry'].slice(0, [0, 2, 3, 6, 8][done]) }
  }
  if (o.v !== 2) return f; const s = { ...f, ...(raw as Partial<Save>), v: 2 as const }; for (const k of ['stars', 'best'] as const) { const a = Array.isArray(s[k]) ? s[k] : []; s[k] = f[k].map((_v, i) => +(a[i] ?? 0) || 0) } /* 舊存檔保留原位置，新關卡補零 */ if (!('ch3' in o) && s.days) for (const [k, d] of Object.entries(s.days)) if (k >= '2026-12-28') d.old = true; s.eggs = Math.max(0, Math.min(3, +s.eggs || 0)); s.ch3 = Math.max(0, Math.min(6, +s.ch3 || 0)); s.rooms = (Array.isArray(s.rooms) ? s.rooms : f.rooms).filter((r) => r && typeof r.slot === 'number'); if (!s.rooms.some((r) => r.id === 'queen')) s.rooms = f.rooms; if (!s.snap?.run || !Array.isArray(s.snap.items)) s.snap = null; if (!Array.isArray(s.tips)) s.tips = []; const r = s.snap?.run
  if (s.snap && r) {
    const mission = r.kind === 'story' && Number.isInteger(r.ch) && Number.isInteger(r.i) ? CH[r.ch]?.[r.i]
      : r.kind === 'day' && r.day && Object.hasOwn(GOALS, r.day.goal) ? dayMission(r.day) : null
    const p = s.snap.pot
    if (p && typeof p !== 'object') s.snap = null
    if (s.snap && p) {
      const valid = Array.isArray(p.herd) && p.herd.length === 3 && p.herd.every(n => Number.isInteger(n) && n >= 0) && p.herd.reduce((a,b) => a+b,0) <= CAP
      const cells = new Set<number>(), counts = [0,0,0]
      if (!Array.isArray(p.positions) || p.positions.length > CAP || !p.positions.every(a => {
        if (!a || !Number.isInteger(a.pad) || a.pad < -1 || a.pad > 2 || !Number.isInteger(a.slot) || a.slot < 0 || a.slot >= CAP || !Number.isFinite(a.milk) || a.milk < 0 || a.milk > 1.15) return false
        counts[Math.max(0,a.pad)]++
        if (a.pad < 0) return true // 舊版搬運中沒有來源，復原時另找空格
        const cell = a.pad * CAP + a.slot
        if (cells.has(cell)) return false
        cells.add(cell); return true
      }) || (valid && counts.some((n,i) => n !== p.herd[i]))) delete p.positions
      if (!valid) p.herd = p.positions ? counts : [0,0,0]
      const step = s.snap.step
      if ((mission?.id === 'b5' && step < 4 || mission?.id === 'b2') && p.herd.reduce((a,b) => a+b,0) < 6 ||
          (mission?.id === 'b5' && step === 5 || r.kind === 'day' && r.day?.goal === 'honey') && !p.herd.some(Boolean)) s.snap = null
    }
    if (s.snap && mission?.id === 'b6') {
      // 只有最後一片滑行時，已按對的次數才會比步驟多一。
      const n = s.snap.step
      s.snap.wave = n === 14 && s.snap.wave === 15 ? 15 : n
      if (p) p.raft = s.snap.wave === 15 ? 3 : n >= 8 ? 2 : n >= 3 ? 1 : 0
      else s.snap = null
    }
    if (s.snap && (!mission || !Number.isInteger(s.snap.step) || !mission.steps[s.snap.step])) s.snap = null
  }
  if (!('ch3' in o) && r?.kind === 'day' && r.day?.key >= '2026-12-28') r.day.old = true
  if (!('ch3' in o) && !s.tips.some((t) => typeof t === 'string' && t.startsWith('k:'))) s.tips = [...s.tips, ...seed(s)] /* 以前的「教過」只是看過；照進度補上學會了哪些 */; return s
}
const settings = ['quality','music','sfx','voice','buzz','eco'] as const
type Setting = typeof settings[number]
const prefix = K + ':pending:'
let previous: string | null = null, source: string | null = null, other = false, measuring = false
let journal = '', sequence = 0
const progress = (raw: string | null) => JSON.stringify(migrate(raw && JSON.parse(raw)), (k,v) => settings.includes(k as Setting) ? undefined : v)
const same = (a: string | null, b: string | null) => a === b || progress(a) === progress(b)
const failed = () => { globalThis.document?.body.classList.add('nosave'); return false }
const conflict = () => { other = true; globalThis.document?.body.classList.add('conflicted'); return failed() }
export const behind = () => other
/** 量測端取得可寫物件或操作遊戲後，本頁直到重載都只用記憶體。 */
export function isolateMeasurement() {
  if (measuring) return
  measuring = true
  try { if (journal) localStorage.removeItem(journal) } catch { /* 無痕模式 */ }
}
globalThis.addEventListener?.('storage', e => {
  if (!measuring && e.key === K && e.newValue !== previous) {
    try {
      const disk = localStorage.getItem(K)
      if (same(disk, previous ?? source)) return
      // 另一頁可能剛好替本頁接回並提交同一份暫存。
      const pending = journal && localStorage.getItem(journal)
      if (pending && same(disk, JSON.stringify(JSON.parse(pending).save))) return
      conflict()
    } catch { conflict() }
  }
})
export function load(): Save {
  try {
    previous = localStorage.getItem(K)
    source = previous === null ? localStorage.getItem(legacy) : null
    const base = previous ?? source
    const saved = base === null ? fresh() : migrate(JSON.parse(base))
    if (!measuring && globalThis.navigator?.locks) {
      // WebView 可能在取得鎖前被回收。只接回與目前進度同源的最後一份。
      let latest = 0, pending = saved, key = ''
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i)
        if (!k?.startsWith(prefix)) continue
        try {
          const item = JSON.parse(localStorage.getItem(k)!)
          if (item.at > latest && item.save?.v === 2 && same(item.base, base)) {
            pending = migrate(item.save); latest = item.at; key = k
          }
        } catch { /* 損壞的暫存不影響原檔 */ }
      }
      if (key) {
        Object.assign(pending, Object.fromEntries(settings.map(k => [k, saved[k]])))
        const copy = localStorage.getItem(key)
        void Promise.resolve(store(pending)).then(ok => {
          if (ok && !measuring && localStorage.getItem(key) === copy) localStorage.removeItem(key)
        }).catch(failed)
        return pending
      }
    }
    return saved
  } catch { return fresh() }
}
/** 設定只改指定欄位。進度在鎖內比對，保留其他頁剛調過的設定。 */
export function store(s: Save, setting?: Setting): boolean | Promise<boolean> {
  if (measuring || import.meta.env?.MODE && import.meta.env.MODE !== 'production') return true
  if (other && !setting) return false
  try {
    const raw = JSON.stringify(s), locks = globalThis.navigator?.locks
    const seq = setting ? 0 : ++sequence
    if (locks && !setting) {
      journal ||= prefix + Date.now() + '-' + Math.random()
      try { localStorage.setItem(journal, JSON.stringify({base:previous ?? source, at:Date.now(), save:s})) }
      catch { failed() } // 暫存空間不足仍嘗試正式寫入
    }
    const write = () => {
      if (measuring) return false
      try {
        const current = localStorage.getItem(K), disk = current ?? localStorage.getItem(legacy)
        const matches = same(disk, previous ?? source) || (!setting && same(disk, raw))
        if (!setting && (other || !matches)) {
          if (journal) localStorage.removeItem(journal)
          return conflict()
        }
        let data = JSON.parse(raw)
        if (setting || disk !== null) {
          const latest = disk === null ? fresh() : migrate(JSON.parse(disk))
          if (setting) data = { ...latest, [setting]: data[setting] }
          else for (const k of settings) data[k] = latest[k]
        }
        const next = JSON.stringify(data)
        localStorage.setItem(K, next)
        if (matches) previous = next
        else conflict()
        if (!setting && journal) {
          if (seq === sequence) localStorage.removeItem(journal)
          else {
            const p = JSON.parse(localStorage.getItem(journal)!)
            if (p) localStorage.setItem(journal, JSON.stringify({...p, base:next}))
          }
        }
        if (!other) globalThis.document?.body.classList.remove('nosave')
        return true
      } catch { return failed() }
    }
    return locks ? locks.request(K, write).catch(failed) : write()
  } catch { return failed() }
}
