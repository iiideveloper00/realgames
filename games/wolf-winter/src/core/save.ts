import type { Tier } from '../render/stage'
import type { RegionId } from '../render/field'
import type { TripType, Trip } from '../game/daily'
export type Trait = 'coat' | 'legs' | 'nose'
/** 同伴傳下來的本領 */
export type Gift = 'swift' | 'brave' | 'calm' | 'keen' | 'warm'
export type Member = { id: string; name: string; coat: string; stage: 0 | 1 | 2; grow: number; gift: Gift | null; from: 'first' | 'born' | 'lone'; trips: number }
/** 出獵中途離開時記住的進度 */
export type Running = {
  T: Trip; cp: number; stat: Record<string, number>; prep: string; party: string[]; pups?: string[]
  lone?: { trust: number; t: number; x: number; z: number; px: number; pz: number }
  descent?: { at: number; x: number; gap: number; stuck: number; assisted: boolean; steered?: boolean
    flight?: { takeoff: number; speed: number; good: boolean } }
  climbing?: boolean; hidePasses?: number
  crossing?: { x:number; z:number; index:number; phase:string; waiting:boolean; lure:number; px:number; pz:number }
  raven?: { x: number; z: number; following: boolean; waiting: boolean }
  herd?: { at: number; x: number; posts: number[]; angles: number[]; wait: number; helped: boolean; manual: boolean; gust: boolean; errors: number; late: boolean }
  beat?: { waiting: number; misses: number }
}
export type SaveData = {
  assist?: boolean; swapped?: boolean
  rescued: number; horns: number; peaks: number; v: 2; m: number; cp: number; traits: Trait[]; food: number; time: number; hunts: number; done: boolean; seen: string[]
  den: boolean; pack: Member[]; party: string[]; land: Partial<Record<RegionId, number>>; book: Record<string, { d: string; img?: string }>; days: Record<string, { s: number; p: number; /** 那天玩的是哪一種 */ k?: TripType }>; best: Record<string, number>; nights: number; meat: number; litters: number; run: Running | null; prep: string; /** 每個按鈕用過幾次；用熟了就不再寫字 */ used: Record<string, number>; /** 每種操作做過幾次；沒做過的示範會一直留著 */ hands: Record<string, number>; /** 上次玩到哪裡的小圖 */ last?: string
  tier: Tier | 'auto'; autoTier: Tier | null; music: number; fx: number; voice: number; sens: number; buzz: boolean; /** 省電：30 格 */ eco: boolean
}
const REAL = 'wolf-winter.v2', LAB = 'wolf-winter.lab', OLD = 'wolf-winter.v1'
/** 現在讀寫哪一份。碰過測試入口的分頁改用另一份（重新整理後也是），玩家真的那份不會被動到 */
let KEY = REAL; try { if (sessionStorage.getItem(LAB)) KEY = LAB } catch { /* 私密模式 */ }
export const saveKey = () => KEY
export const FIRST: Member[] = [
  { id: 'frost', name: '細雪', coat: 'white', stage: 2, grow: 60, gift: 'swift', from: 'first', trips: 0 }, { id: 'fir', name: '黑杉', coat: 'black', stage: 2, grow: 60, gift: 'brave', from: 'first', trips: 0 }, { id: 'iron', name: '鐵尾', coat: 'iron', stage: 2, grow: 60, gift: 'calm', from: 'first', trips: 0 },
  { id: 'chestnut', name: '小栗', coat: 'sand', stage: 0, grow: 0, gift: null, from: 'born', trips: 0 }, { id: 'fog', name: '小霧', coat: 'mist', stage: 0, grow: 0, gift: null, from: 'born', trips: 0 },
]
const fresh = (): SaveData => ({ assist:true, swapped:false, rescued:0, horns: 0, peaks: 0, v: 2, m: 0, cp: 0, traits: [], food: .55, time: 0, hunts: 0, done: false, seen: [], den: false, pack: FIRST.map((m) => ({ ...m })), party: ['frost', 'fir', 'iron'], land: {}, book: {}, days: {}, best: {}, nights: 0, meat: 0, litters: 0, run: null, prep: '', used: {}, hands: {}, tier: 'auto', autoTier: null, music: .7, fx: .9, voice: .9, sens: 1, buzz: true, eco: false })
export const S: SaveData = fresh()
/** 第一階段的存檔升級：故事進度、成長、設定全部留著；舊檔不動，當備份 */
export function migrate(o: any): SaveData {
  const s = fresh(); for (const k of ['m', 'cp', 'food', 'time', 'hunts', 'music', 'fx', 'sens'] as const) if (Number.isFinite(o?.[k])) (s as any)[k] = o[k]; for (const k of ['traits', 'seen'] as const) if (Array.isArray(o?.[k])) (s as any)[k] = o[k]; s.done = !!o?.done; if (['auto', 'low', 'mid', 'high'].includes(o?.tier)) s.tier = o.tier; s.autoTier = ['low','mid','high'].includes(o?.autoTier) ? o.autoTier : null
  s.m = Math.max(0, Math.min(4, s.m | 0)); if (s.m >= 3 || s.done) s.den = true; if (s.m >= 4 || s.done) { s.m = Math.max(4, s.m); s.cp = 0; s.done = true }     // 已經走完故事：從巢穴接第五章
  if (s.m >= 1) s.land.pine = 1; if (s.m >= 2) s.land.meadow = 1 + Math.min(2, Math.max(0, s.hunts - 1)); if (s.m >= 3) { s.land.ford = 1; s.land.home = 1 } if (s.m >= 4) s.land.east = 1; s.meat = s.hunts * 4; const seen = (at: number, ids: string[]) => { if (s.m >= at) for (const i of ids) s.book[i] = { d: '' } }; seen(1, ['r-pine', 'rival']); seen(2, ['elk', 'old', 'r-meadow']); seen(3, ['r-ford', 'r-home', 'aurora']); seen(4, ['bear', 'storm', 'dawn', 'r-east']); for (const p of s.pack) if (p.stage === 0) p.grow = Math.min(20, s.hunts * 4)
  return s
}
/** 舊存檔沒有記「學過什麼」：走完的章節裡一定要用到的就算會，不必從走路重教；沒有證據的（跳倒木、跳浮冰、閃避…）留著教 */
export function veteran(s: SaveData) {
  const h: Record<string, number> = {}, on = (ok: boolean, ...k: string[]) => { if (ok) for (const q of k) h[q] = 1 }, m = s.done ? Math.max(4, s.m) : s.m
  on(m > 0 || s.cp > 0, 'move'); on(m > 0, 'look', 'dash', 'scent', 'howl'); on(m > 1, 'pounce', 'stalk', 'flank', 'drive'); on(m > 2, 'soft', 'carry', 'shield'); on(m > 3, 'dodge'); on(m > 5, 'dig'); on(!!s.best?.patrol, 'duel'); return h
}
export function load() {
  mark = rev(); snapshot = stored(); queued = null
  const pending = KEY === REAL ? recover() : null
  try {
    const j = JSON.parse(pending?.data || snapshot || 'null')
    if (j && j.v === 2) {
      const defaults = fresh()
      Object.assign(S, defaults, j)
      if (!['auto','low','mid','high'].includes(S.tier)) S.tier = 'auto'
      if (S.autoTier && !['low','mid','high'].includes(S.autoTier)) S.autoTier = null
      for (const k of ['music','fx','voice','sens'] as const)
        if (!Number.isFinite(S[k]) || S[k]<0 || S[k]>(k==='sens'?3:1)) S[k]=defaults[k]
      if (!j.hands) S.hands = veteran(S)
      wrote = JSON.stringify(S)
      if (pending) submit(pending)
      return S
    }
  } catch { /* 壞檔往下找舊檔 */ }
  if (KEY === REAL) try { const o = JSON.parse(localStorage.getItem(OLD) || 'null'); if (o && o.v === 1) { Object.assign(S, migrate(o)); S.hands = veteran(S); save() } } catch { /* 都壞了就當新局 */ } return S
}
/** 每寫一次就換一個記號。寫之前先看記號還是不是自己上次留的：不是，就代表別的分頁寫過了，手上這份是舊的 */
// 舊版分頁只改存檔，不更新 .rev，storage 事件也可能還在排隊。
const stored = () => { try { return localStorage.getItem(KEY) } catch { return null } }
let snapshot: string | null = null
let mark = '', wrote = '', other = false, tell: (() => void) | null = null
const rev = () => { try { return localStorage.getItem(KEY + '.rev') || '' } catch { return '' } }
const old = () => { if (!other) { other = true; tell?.() } }
try { addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) old() }) } catch { /* 測試環境 */ }
/** 另一個分頁寫過存檔：這一頁手上的是舊的，不能再寫，要重新載入 */
export const stale = () => other
/** 發現自己變舊的那一刻叫誰（只叫一次） */
export const onStale = (f: () => void) => { tell = f; if (other) f() }
// 關頁不會等 Web Locks。每頁先同步留一份，連舊版沒更新 .rev 的內容也要比對。
const prefix = REAL + '.pending.', slot = prefix + Date.now() + '.' + Math.random().toString(36).slice(2)
type Pending = { key: string; raw: string; data: string; at: number }
let queued: Pending | null = null
let warn: (()=>void) | undefined
export function onSaveError(f:()=>void) { warn=f }
function failed() { warn?.(); warn=undefined }
function recover() {
  let latest: Pending | null = null
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (!key?.startsWith(prefix)) continue
      try {
        const raw = localStorage.getItem(key)!
        if (key === queued?.key && raw === queued.raw) {
          if (!latest || queued.at > latest.at) latest = queued
          continue
        }
        const [base, before, at, data] = JSON.parse(raw)
        if (base === mark && before === snapshot && Number.isFinite(at) && (!latest || at > latest.at) && JSON.parse(data).v === 2)
          latest = { key, raw, data, at }
      } catch { /* 其他頁可能已提交 */ }
    }
  } catch { /* 私密模式 */ }
  return latest
}
function submit(item: Pending) {
  queued = item
  try {
    void globalThis.navigator?.locks?.request(REAL, () => {
      if (KEY !== REAL || queued !== item || other) return
      if (rev() !== mark || stored() !== snapshot) return old()
      if (item.raw && localStorage.getItem(item.key) !== item.raw) return old()
      write(item.data)
      if (snapshot === item.data) {
        queued = null
        if (item.raw && localStorage.getItem(item.key) === item.raw) localStorage.removeItem(item.key)
      }
    }).catch(() => {}) // 拿不到鎖只留待寫檔，不搶寫正式檔
  } catch { /* WebView 可能拒絕存取 locks */ }
}
const compact = () => JSON.stringify({ ...S, last: undefined, book: Object.fromEntries(Object.entries(S.book).map(([k, b]) => [k, { d: b.d }])) })
export function save() {
  if (other) return
  if (rev() !== mark || stored() !== snapshot) return old()
  const data = JSON.stringify(S)
  if (KEY !== REAL) { if (data !== wrote) write(data); return }
  if (data === (queued?.data ?? wrote)) return
  // 另一頁已暫存、但尚未拿到鎖（或根本沒有鎖），也不能用舊進度插隊。
  const pending = recover()
  if (pending && (pending.key !== queued?.key || pending.raw !== queued.raw)) return old()
  const at = Math.max(Date.now(), (queued?.at ?? 0) + 1)
  const stage = (value: string) => {
    const raw = JSON.stringify([mark, snapshot, at, value])
    // 沒有 Web Locks 的舊 WebView 仍由這份暫存續玩，重開後不再多佔一份。
    const key = pending?.key ?? slot
    localStorage.setItem(key, raw)
    submit({ key, raw, data: value, at })
  }
  try { stage(data) } catch {
    try { stage(compact()) } catch { failed(); submit({ key: slot, raw: '', data, at }) }
  }
}
function write(data: string) {
  const put = (t: string) => { localStorage.setItem(KEY, t); snapshot = wrote = t; const m = Date.now().toString(36) + Math.random().toString(36).slice(2, 7); localStorage.setItem(KEY + '.rev', m); mark = m }
  try { put(data) } catch {
    try { put(compact()) } catch { failed() }
  }
}
/** 換到測試用的那一份：先照抄一份現在的進度，之後跳關、清除、機器人都只動得到它 */
export function sandbox() {
  if (KEY === LAB) return; try { sessionStorage.setItem(LAB, '1'); const r = localStorage.getItem(REAL); for (const k of [LAB, LAB + '.rev']) localStorage.removeItem(k); if (r) localStorage.setItem(LAB, r) } catch { /* 私密模式 */ } KEY = LAB; queued = null; mark = rev(); snapshot = stored(); wrote = ''; other = false
}
/** 只清得掉測試用的那一份 */
export function wipe() { if (KEY === LAB) for (const k of [LAB, LAB + '.rev']) localStorage.removeItem(k) }
/** 新遊戲：保留設定 */
export function reset() { const { tier, autoTier, music, fx, voice, sens, buzz, eco, assist, swapped } = S; delete S.last; Object.assign(S, fresh(), { tier, autoTier, music, fx, voice, sens, buzz, eco, assist, swapped }); save() }
