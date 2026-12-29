import { FOOD } from './game/foodgeo'
import { CAP } from './game/herd'
import type { Snap } from './game/snap'
import { makeDay, dayMission, GOALS, type GoalId } from './game/daily'
import { CH } from './game/missions'
import { seed } from './game/coach'
export type RoomId = 'granary' | 'queen' | 'nursery' | 'barracks' | 'scent' | 'garden' | 'track' | 'honey'
export interface RoomRec { id: RoomId; slot: number; lv: number }
export interface DayRec { goal?: GoalId; stars: number; score: number; time: number; team: string; /** 三顆星各自有沒有拿到 */ met?: boolean[]; /** 花盆目標加進來之前的輪替（舊版玩的） */ old?: boolean }
export interface Save {
  v: 2; mission: number; ch2: number; /** 陽台花盆過了幾關 */ ch3: number; chap: 0 | 1 | 2; food: number; total: number; workers: number; soldiers: number; rooms: RoomRec[]; delivered: number; lost: number; quality: 'auto' | 'low' | 'mid' | 'high'; music: number; sfx: number; voice: number; buzz: boolean; assist: boolean; swap: boolean; /** 省電：30 格＋低解析度 */ eco: boolean; time: number
  /** 任務星等與最佳秒數：0–3 草地、4–6 廚房、8–20 花盆至切葉花園 */
  stars: number[]; best: number[]; days: Record<string, DayRec>; dbest: Record<string, number>; seen: string[]; team: string; tips: string[]; /** 已經付過糧食、還沒孵出來的卵 */ eggs: number
  /** 每種每日遠征最高星等，不隨四百日紀錄淘汰 */
  stamps: Partial<Record<GoalId,number>>
  /** 還沒玩完的那一局 */
  generation?: string // 清除後，舊分頁和暫存即使來自空白進度也不得接回
  parked?: Snap | null
  snap: Snap | null
}
// 13 格版本會截掉花盆第六關。第一次正常存檔才搬移，舊鍵留給舊頁。
const legacy = 'ant-empire-save', v3 = 'ant-empire-save-v3', K = 'ant-empire-save-v4'
const prior = () => localStorage.getItem(v3) ?? localStorage.getItem(legacy)
export const fresh = (): Save => ({ v: 2, mission: 0, ch2: 0, ch3: 0, chap: 0, food: 4, total: 0, workers: 9, soldiers: 0, rooms: [{ id: 'queen', slot: 4, lv: 1 }, { id: 'granary', slot: 0, lv: 1 }], delivered: 0, lost: 0, quality: 'auto', music: 0.7, sfx: 0.9, voice: 0.9, buzz: true, assist: true, swap: false, eco: false, time: 0, stars: Array(21).fill(0), best: Array(21).fill(0), days: {}, dbest: {}, stamps: {}, seen: [], team: 'worker', tips: [], eggs: 0, snap: null })
/** 第一階段存檔：巢室搬到同樣的位置，累計糧食用現有糧食加上運回的份數估，過關的任務先給一顆星 */
const OLD: Record<string, number> = { granary: 0, queen: 4, nursery: 1, barracks: 2, scent: 3 }, REWARD = [9, 20, 30, 94]
export function stamp(s:Save, goal:GoalId, stars:number) {
  if (Object.hasOwn(GOALS,goal) && Number.isInteger(stars) && stars>0 && stars<=3)
    s.stamps[goal]=Math.max(stars,s.stamps[goal]??0)
}
export function migrate(raw: unknown): Save {
  const f = fresh(); if (!raw || typeof raw !== 'object') return f; const o = raw as { v?: number; mission?: number; food?: number; delivered?: number; rooms?: unknown }
  if (o.v === 1) {
    const done = Math.max(0, Math.min(4, o.mission ?? 0)), rooms = (Array.isArray(o.rooms) ? (o.rooms as string[]) : ['queen', 'granary']).filter((r) => r in OLD).map((r) => ({ id: r as RoomId, slot: OLD[r], lv: 1 })); for (const r of ['queen', 'granary']) if (!rooms.some((x) => x.id === r)) rooms.push({ id: r as RoomId, slot: OLD[r], lv: 1 })
    return { ...f, ...(raw as Partial<Save>), v: 2, rooms, total: Math.max(o.food ?? 0, REWARD.slice(0, done).reduce((a, b) => a + b, 0), (o.delivered ?? 0) * 5), stars: f.stars.map((_x, i) => (i < done ? 1 : 0)), best: f.best, days: {}, dbest: {}, tips: seed({ mission: done, ch2: 0, ch3: 0, delivered: o.delivered ?? 0 }), snap: null, seen: ['seed', 'dew', 'leg', 'cookie', 'antlion', 'rival', 'spider', 'berry'].slice(0, [0, 2, 3, 6, 8][done]) }
  }
  if (o.v !== 2) return f; const s = { ...f, ...(raw as Partial<Save>), v: 2 as const }; for (const k of ['stars', 'best'] as const) { const a = Array.isArray(s[k]) ? s[k] : []; s[k] = f[k].map((_v, i) => +(a[i] ?? 0) || 0) } /* 舊存檔保留原位置，新關卡補零 */
  for (const k of ['days','dbest'] as const)
    if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {}
  for (const [key,d] of Object.entries(s.days)) {
    if (!d || typeof d !== 'object' || !Number.isInteger(d.stars) || d.stars<0 || d.stars>3 || !Number.isFinite(d.score)) delete s.days[key]
  }
  if (!('ch3' in o) && s.days) for (const [k, d] of Object.entries(s.days)) if (k >= '2026-12-28') d.old = true; s.eggs = Math.max(0, Math.min(3, +s.eggs || 0)); s.ch3 = Math.max(0, Math.min(CH[2].length, Math.floor(+s.ch3 || 0))); s.rooms = (Array.isArray(s.rooms) ? s.rooms : f.rooms).filter((r) => r && typeof r.slot === 'number'); if (!s.rooms.some((r) => r.id === 'queen')) s.rooms = f.rooms; if (!s.snap?.run || !Array.isArray(s.snap.items)) s.snap = null; if (!Array.isArray(s.tips)) s.tips = []; const r = s.snap?.run
  if (s.snap && r) {
    const mission = r.kind === 'story' && Number.isInteger(r.ch) && Number.isInteger(r.i) ? CH[r.ch]?.[r.i]
      : r.kind === 'day' && r.day && Object.hasOwn(GOALS, r.day.goal) ? dayMission(r.day) : null
    const snap = s.snap, p = snap.pot
    if (snap.foes === undefined) snap.foes = []
    if (!Array.isArray(snap.foes) || !snap.foes.every(f => f && Number.isFinite(f.x) && Number.isFinite(f.z) && typeof f.r === 'boolean') ||
        !snap.items.every(i => i && Object.hasOwn(FOOD,i.k) && [i.x,i.y,i.z].every(Number.isFinite))) s.snap = null
    for (const k of ['clock','got','stolen','hurts','losses','bridges','wave','caught','best'] as const) {
      if (!Number.isFinite(snap[k])) snap[k] = 0
    }
    if (mission?.id === 'day-defend' && (!Number.isInteger(snap.wave) || snap.wave < 0 || snap.wave > 5)) snap.wave = 0
    if (s.snap && (mission?.id === 'b1' || mission?.id === 'day-petal')) {
      const left = snap.items.filter(i => i.k === 'petal').length
      if (!p || typeof p !== 'object' || left>3 || (snap.step>0 && left)) s.snap=null
      else p.raft=3-left
    }
    if (p && typeof p !== 'object') s.snap = null
    if (s.snap && p) {
      const pad = (n:number) => Number.isInteger(n) && n>=0 && n<3
      const vec = (v:number[]) => Array.isArray(v) && v.length===3 && v.every(Number.isFinite)
      if (p.pad !== undefined && !pad(p.pad)) p.pad=1
      if (p.active !== undefined && (!Array.isArray(p.active) || p.active.length>3 || !p.active.every(a =>
        a && pad(a.pad) && ['in','walk','eat','fall','back','out'].includes(a.st) &&
        [a.c,a.f,a.from,a.to].every(vec) && (!a.vel || vec(a.vel)) &&
        [a.t,a.grip,a.ate,a.meal,a.stun,a.roll,a.open].every(Number.isFinite) && a.t>=0))) {
        p.active=[]; p.pending=[1,...(Array.isArray(p.pending)?p.pending:[])]; p.wait=1
      }
      const valid = Array.isArray(p.herd) && p.herd.length === 3 && p.herd.every(n => Number.isInteger(n) && n >= 0) && p.herd.reduce((a,b) => a+b,0) <= CAP
      const cells = new Set<number>(), counts = [0,0,0]
      const step = s.snap.step
      const min = (mission?.id === 'b5' && step < 4 || mission?.id === 'b2') ? 6 :
        (mission?.id === 'b5' && step === 5 || r.kind === 'day' && r.day?.goal === 'honey') ? 1 : 0
      const enough = valid && p.herd.reduce((a,b) => a+b,0) >= min
      if (!Array.isArray(p.positions) || p.positions.length > CAP || !p.positions.every(a => {
        if (!a || !Number.isInteger(a.pad) || a.pad < -1 || a.pad > 2 || !Number.isInteger(a.slot) || a.slot < 0 || a.slot >= CAP || !Number.isFinite(a.milk) || a.milk < 0 || a.milk > 1.15) return false
        counts[Math.max(0,a.pad)]++
        if (a.pad < 0) return true // 舊版搬運中沒有來源，復原時另找空格
        const cell = a.pad * CAP + a.slot
        if (cells.has(cell)) return false
        cells.add(cell); return true
      }) || (enough && counts.some((n,i) => n !== p.herd[i]))) delete p.positions
      if (!enough) p.herd = p.positions ? counts : [0,0,0]
      if (p.herd.reduce((a,b) => a+b,0) < min) s.snap = null
      if (mission?.id !== 'b6' && (!Number.isInteger(p.raft ?? 0) || p.raft < 0 || p.raft > 3)) s.snap = null
      for (const k of ['raft','honey','best','hits','out','eaten','wave'] as const) if (!Number.isFinite(p[k])) p[k] = 0
    }
    if (s.snap && mission?.id === 'b6') {
      // 只有最後一片滑行時，已按對的次數才會比步驟多一。
      const n = s.snap.step
      s.snap.wave = n === 14 && s.snap.wave === 15 ? 15 : n
      if (p) p.raft = s.snap.wave === 15 ? 3 : n >= 8 ? 2 : n >= 3 ? 1 : 0
      else s.snap = null
    }
    if (s.snap && (mission?.id === 'b7' || mission?.id === 'b8' || mission?.id === 'day-flood')) {
      // 種子決定尋路的起點，不能讓損壞的值變成 NaN。
      if (r.kind==='day' && !(Number.isSafeInteger(r.day.seed) && r.day.seed>=0))
        r.day.seed=makeDay(String(r.day.key),false,'flood').seed
      const a = s.snap.flood
      const validCell = (k:number) => Number.isInteger(k) && k > 81 && k < 36*81 && k%81>0 && k%81<80
      if (!a || a.stage !== s.snap.step || ![a.march,a.elapsed,a.flood,a.damage,a.pressure].every(n=>Number.isFinite(n) && n>=0) ||
          a.pressure>1 || (a.fronts !== undefined && (!Array.isArray(a.fronts) || !a.fronts.every(Number.isFinite))) ||
          ![a.holes,a.braced].every(l=>Array.isArray(l) && l.length<=81*37 && l.every(validCell)) ||
          !Array.isArray(a.cracks) || !a.cracks.every(c=>Array.isArray(c) && validCell(c[0]) && Number.isFinite(c[1]))) s.snap = null
    }
    if (s.snap && mission && ['b12','b13','day-garden'].includes(mission.id)) {
      const a=s.snap.garden
      const last=mission.id==='b12'?24:mission.id==='b13'?40:30
      if (!a || !Number.isInteger(a.index) || a.index<0 || a.index>last || a.finish && a.index!==last ||
        ![a.progress,a.delay,a.finish,a.damage,a.drift].every(Number.isFinite) ||
        a.progress<0 || a.progress>1 || a.delay<0 || a.delay>4 || a.finish<0 || a.finish>12 ||
        !Number.isInteger(a.damage) || a.damage<0 || Math.abs(a.drift)>5 || typeof a.assisted!=='boolean' || typeof a.blocked!=='boolean') s.snap=null
    }
    if (s.snap && (mission?.id==='b11'||mission?.id==='day-march')) {
      const a=s.snap.march
      if(!a || !Number.isInteger(a.index) || a.index<0 || a.index>25 ||
        ![a.distance,a.damage,a.finish,a.delay].every(v=>Number.isFinite(v)&&v>=0) ||
        a.finish>11 || a.delay>2 || Math.abs(a.lane)>7 || !Number.isFinite(a.lane) ||
        typeof a.assisted!=='boolean' || typeof a.waiting!=='boolean' ||
        a.finish && a.index!==25) s.snap=null
    }
    if (s.snap && mission && ['b9','b10','day-chain'].includes(mission.id)) {
      const a=s.snap.living, raft=mission.id==='b10'
      if (r.kind==='day' && !(Number.isSafeInteger(r.day.seed) && r.day.seed>=0))
        r.day.seed=makeDay(String(r.day.key),false,'chain').seed
      if (!a || a.stage!==s.snap.step || !Number.isInteger(a.links) || a.links<0 || a.links>11 ||
          (a.links<11 && (raft || a.stage || a.solved || a.finish)) ||
          !Number.isInteger(a.solved) || a.solved<0 || a.solved>(raft?2:1) ||
          ![a.elapsed,a.finish,a.damage,a.idle,a.wrong].every(n=>Number.isFinite(n) && n>=0) ||
          !(Math.abs(a.lane)<=10 && Math.abs(a.tilt)<=.2) || typeof a.assisted!=='boolean' || typeof a.slipped!=='boolean' ||
          a.finish && a.stage!==mission.steps.length-1) s.snap=null
    }
    if (s.snap && (!mission || !Number.isInteger(s.snap.step) || !mission.steps[s.snap.step])) s.snap = null
  }
  if(s.parked){
    const parked=migrate({v:2,ch3:s.ch3,snap:s.parked}).snap
    s.parked=parked?.run.kind!==s.snap?.run.kind?parked:null
  }
  const earned=s.stamps
  s.stamps={}
  for(const goal of Object.keys(GOALS) as GoalId[]) {
    if(Number.isFinite(s.dbest[goal]) && s.dbest[goal]>0) stamp(s,goal,1)
    stamp(s,goal,earned?.[goal]??0)
  }
  for (const [key,rec] of Object.entries(s.days)) {
    if (!rec.goal && !rec.old && key >= '2027-01-06') rec.goal = makeDay(key,false,'petal').goal // 舊題若輪到花瓣日，維持花瓣
    if(rec.stars && /^\d{4}-\d{2}-\d{2}$/.test(key)) stamp(s,rec.goal??makeDay(key,rec.old).goal,rec.stars)
  }
  if (!('ch3' in o) && r?.kind === 'day' && r.day?.key >= '2026-12-28') r.day.old = true
  if (!('ch3' in o) && !s.tips.some((t) => typeof t === 'string' && t.startsWith('k:'))) s.tips = [...s.tips, ...seed(s)] /* 以前的「教過」只是看過；照進度補上學會了哪些 */; return s
}
const settings = ['quality','music','sfx','voice','buzz','eco','assist','swap'] as const
type Setting = typeof settings[number]
const production = !import.meta.env?.MODE || import.meta.env.MODE === 'production'
const prefix = K + ':pending:'
let previous: string | null = null, source: string | null = null, other = false, measuring = false
let journal = '', sequence = 0, broken: string | null = null
const progress = (raw: string | null) => JSON.stringify(migrate(raw && JSON.parse(raw)), (k,v) => settings.includes(k as Setting) ? undefined : v)
const same = (a: string | null, b: string | null) =>
  a === b || (broken === null || a !== broken && b !== broken) && progress(a) === progress(b)
const failed = () => { globalThis.document?.body.classList.add('nosave'); return false }
const conflict = () => { other = true; globalThis.document?.body.classList.add('conflicted'); return failed() }
export const behind = () => other
export const canStore = () => production && !measuring
/** 量測端取得可寫物件或操作遊戲後，本頁直到重載都只用記憶體。 */
export function isolateMeasurement() {
  // 隔離前已排隊的正式暫存留給下次開頁，隔離後連舊回呼也不落盤。
  measuring = true
}
globalThis.addEventListener?.('storage', e => {
  if (production && !measuring && e.key === K && e.newValue !== previous) {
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
    source = previous === null ? prior() : null
    const base = previous ?? source
    broken = null
    let parsed
    try { parsed = base === null ? null : JSON.parse(base) } catch { broken = base }
    if(base!==null && broken===null && parsed?.v!==1 && parsed?.v!==2) { conflict(); return fresh() }
    if(broken!==null)failed()
    const saved = migrate(parsed)
    if (production && !measuring && globalThis.navigator?.locks) {
      // WebView 可能在取得鎖前被回收。只接回與目前進度同源的最後一份。
      let latest = 0, pending = saved, key = ''
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i)
        if (!k || !(k.startsWith(prefix) || previous === null && k.startsWith(v3 + ':pending:'))) continue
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
          if (ok && !measuring && key.startsWith(prefix) && localStorage.getItem(key) === copy) localStorage.removeItem(key)
        }).catch(failed)
        return pending
      }
    }
    return saved
  } catch { failed(); return fresh() }
}
/** 設定只改指定欄位。進度在鎖內比對，保留其他頁剛調過的設定。 */
export function store(s: Save, setting?: Setting): boolean | Promise<boolean> {
  if (!canStore()) return false
  if (other && !setting) return false
  try {
    const raw = setting ? '' : JSON.stringify(s), value = setting && s[setting], locks = globalThis.navigator?.locks
    const seq = setting ? 0 : ++sequence
    if (locks && !setting) {
      journal ||= prefix + Date.now() + '-' + Math.random()
      try { localStorage.setItem(journal, `{"base":${JSON.stringify(previous ?? source)},"at":${Date.now()},"save":${raw}}`) }
      catch { failed() } // 暫存空間不足仍嘗試正式寫入
    }
    const write = () => {
      if (measuring) return false
      try {
        const current = localStorage.getItem(K), disk = current ?? prior()
        // 損壞原文先另存，空間不足就保留原檔並回報失敗。
        if(disk!==null && disk===broken) {
          const key=K+':damaged', old=localStorage.getItem(key)
          if(old!==disk)localStorage.setItem(old===null?key:key+Date.now(),disk)
        } else if(disk!==null && ![1,2].includes(JSON.parse(disk)?.v))return conflict()
        const matches = same(disk, previous ?? source) || (!setting && same(disk, raw))
        if (!setting && (other || !matches)) {
          if (journal) localStorage.removeItem(journal)
          return conflict()
        }
        let next = raw
        if (setting || disk !== null && disk !== broken) {
          if (disk !== null && disk === broken && !matches) return conflict()
          const latest = disk === null || disk === broken ? fresh() : migrate(JSON.parse(disk))
          if (setting) next = JSON.stringify({ ...latest, [setting]: value })
          else {
            const data = JSON.parse(raw)
            for (const k of settings) data[k] = latest[k]
            next = JSON.stringify(data)
          }
        }
        try { localStorage.setItem(K, next) }
        catch (e) {
          // 首次搬移時空間可能只夠暫存或正式檔之一。在鎖內只借用本頁最後一份暫存的空間。
          if (!locks || setting || seq !== sequence || !journal || (e as Error).name !== 'QuotaExceededError') throw e
          const pending = localStorage.getItem(journal)
          if (!pending || JSON.stringify(JSON.parse(pending).save) !== raw) throw e
          localStorage.removeItem(journal)
          try { localStorage.setItem(K,next) }
          catch (error) { localStorage.setItem(journal,pending); throw error }
        }
        if (matches) previous = next
        else conflict()
        if (locks && !setting && journal) {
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
