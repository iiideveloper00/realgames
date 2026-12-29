// 存檔：格式、舊版換算、兩個分頁同時開著時怎麼合
import { iceSave, MISSIONS, type ModId, type UpId } from './config'
import type { Act } from './hud'

/** 每一種操作做對過幾次；兩次以上就算會了 */
export type Know = Act | 'suction' | 'release' | 'pilot' | 'guide' | 'flare' | 'snip' | 'melt' | 'inflate' | 'clasp' | 'pulse' | 'jet' | 'still' | 'dodge' | 'shark' | 'way' | 'vent'
type Score = { s: number; g: string; z?: string }
export interface Save {
  // 隨趟次一起保存，不參與跨趟的數值取大合併。
  diveState?: string
  leftHand?: boolean
  precise?: boolean
  // 單一字串讓 ebaf144 的遞迴合併不會將兩趟的欄位拆開混用。
  checkpoint?: string
  pulseCheckpoint?: string // 舊版會重建 checkpoint，但會原樣保留未知字串。
  paid?: string[]
  payouts?: Record<string, Payout>
  atlas?: Record<string, number> // 海域最佳評等，獨立於只保留六十日的明細
  byZone?: Record<string, Record<string, Score>>
  v: 1; /** 寫過幾次：舊的不准蓋新的 */ rev: number; runId: string; runRev: number; /** 潛到一半離開的那一趟（和檢查點）：下次按下潛接著玩 */ rs: { m: number; ck: string } | null; done: number; pts: number; ups: Record<UpId, number>; seen: Record<string, number>; tut: boolean; ck: string; got: string[]; music: number; sfx: number; q: number; view: number; ended: boolean
  /* 第二階段新增；舊存檔沒有這些欄位時由 fresh() 補上 */ voice: number; fin: Record<number, number>; ch: Record<number, boolean>; best: Record<number, number>; photo: Record<string, number>; relics: string[]; base: Partial<Record<ModId, number>>; /** 每日成績；z＝那天是哪個海域的題目 */ log: Record<string, Score>; days: number; top: number; /** 去過的任務 */ vis: Record<number, number>; /** 上次遇到的生物 */ last: string; chart: boolean; /** 省電 */ eco: boolean; /** 每顆按鈕按過幾次；會用了就不再顯示名稱 */ lab: Partial<Record<Know, number>>
  /* 第三階段新增 */ /** 滑翔翼開過幾次 */ wing: number; /** 拼好的瓷盤 */ dish: string[]; /** 每日撿到的瓷片，六片拼一個 */ bits: number; /** 新地方在首頁亮過了沒 */ lit: number; /** 巨影這一趟看過牠的眼睛了（從檢查點接著玩也算） */ giantEye: boolean }
export const fresh = (): Save => ({ v: 1, rev: 0, runId: '', runRev: 0, done: 0, pts: 0, ups: { hull: 0, battery: 0, thruster: 0, lamp: 0, wing: 0 }, seen: {}, tut: false, ck: '', got: [], music: 1, sfx: 1, q: -1, view: 0, ended: false, voice: 1, fin: {}, ch: {}, best: {}, photo: {}, relics: [], base: {}, log: {}, days: 0, top: 0, chart: false, eco: false, lab: {}, vis: {}, last: '', wing: 0, dish: [], bits: 0, lit: 0, rs: null, giantEye: false })
/** 讀檔：第一階段的存檔只有 done，換算成每個任務一顆星 */
export function migrate(o: any): Save {
  const s: Save = o?.v === 1 ? { ...fresh(), ...o, ups: { ...fresh().ups, ...o.ups }, fin: { ...o.fin } } : fresh(); for (let i = 0; i < s.done; i++) s.fin[i] = Math.max(1, s.fin[i] ?? 0)
  if (o?.v === 1 && !('rs' in o)) { /* 第二版以前的存檔：看過海溝結尾的補上通關，留著的檢查點接回那一趟 */
    if (s.ended && s.fin[1] && !s.fin[2]) { s.fin[2] = 1; s.done = Math.max(s.done, 3); s.pts += MISSIONS[2].reward; if (s.ck === 'climax' || s.ck === 'vent') s.ck = '' }
    const m = ({ wreck: 1, vent: 2, climax: 2, shark: 3, tow: 5 } as Record<string, number>)[s.ck]; if (m !== undefined) s.rs = { m, ck: s.ck }
    /* 那時候按一下就算會，現在要做對才算：攝影看有沒有真的拍成過，聲納和掃描重新算；走完第一潛的不用從推搖桿教起 */ s.lab = { ...o.lab, film: Object.values(s.photo).some((n) => n >= 2) ? 1 : 0 }; delete s.lab.sonar; delete s.lab.scan; if (s.fin[0]) s.tut = true
  }
  if (s.checkpoint) {
    try {
      const run = JSON.parse(s.checkpoint)
      if (run.runRev >= s.runRev && typeof run.runId === 'string') Object.assign(s, resume(run))
    } catch { /* 保留原有續玩欄位 */ }
  }
  // 線上版連點選關可能已寫入錯配的檢查點，保留所選關卡，從該關起點出發。
  if (s.rs) {
    const { m } = s.rs
    let ck = s.rs.ck
    if (m === 11 && !ck && s.pulseCheckpoint && !s.paid?.includes(s.runId)) {
      try {
        const q = JSON.parse(s.pulseCheckpoint)
        if (q.runId === s.runId && q.runRev === s.runRev && q.rs?.m === m) ck = q.rs.ck
      } catch { /* 備份無效，仍使用主檔 */ }
    }
    const valid: Record<number, string[]> = { 1: ['wreck'], 2: ['vent', 'climax'], 3: ['shark'], 5: ['tow'], 6: ['up'], 7: ['bone'], 9: ['tow', 'up'] }
    const code = m === 11 && /^pulse:[0-5]:[01]:[01]:[0-9]{1,9}(:[01])?$/.test(ck)
    const lift = (m === 12 || m === 13) && /^lift:[23]:[0-3]:[0-3]:\d{1,4}:\d{1,10}:\d{1,7}:\d{1,7}:[01](:\d{1,3}){2,3}$/.test(ck)
    const ice = iceSave.exec(ck)
    const moon = (m===16 || m===99) && typeof ck==='string' && ck.startsWith('moon:'+m+':') && /^moon:(16:0|99:\d{8}):([0-9]|1[0-4]):[01]:[01]:\d{1,8}$/.test(ck)
    const ride = typeof ck==='string' && ck.startsWith('ride:'+m+':') &&
      /^ride:(1[78]:0|99:\d{8}):\d{1,2}:\d{1,4}:[01]:[012]:\d{1,8}:\d{1,4}:[01]$/.test(ck)
    s.ck = ride || moon || code || lift || (ice && +ice[1] === m) || ck && valid[m]?.includes(ck) ? ck : ''
    s.rs = { m, ck: s.ck }
    if (m !== 9 || !s.ck) s.giantEye = false
  }
  normalizeDays(s)
  return s
}
/** 只跟自己這個分頁有關的：我改過才用我的，沒改過就跟著別的分頁 */
export const resume = ({ runId, runRev, rs, ck, got, giantEye, diveState }: Save) => ({ runId, runRev, rs, ck, got, giantEye, diveState })
export const sameRun = (a: Save, b: Save) => JSON.stringify(resume(a)) === JSON.stringify(resume(b))
export const OWN = ['music', 'sfx', 'voice', 'q', 'view', 'eco', 'last', 'precise', 'leftHand'] as const
/** 只會往前的進度：次數取大的，清單合在一起 */
const mix = (m: any, o: any): any => { if (Array.isArray(m) && Array.isArray(o)) return [...new Set([...o, ...m])]; if (typeof m === 'number' && typeof o === 'number') return Math.max(m, o); if (typeof m === 'boolean' && typeof o === 'boolean') return m || o; if (m && o && typeof m === 'object' && typeof o === 'object') { const r: any = { ...o }; for (const k in m) r[k] = k in o ? mix(m[k], o[k]) : m[k]; return r } return o ?? m }
/** 內容一不一樣：欄位先排好順序再比，寫入次數不算 */
export const sig = (s: Save): string => JSON.stringify({ ...s, rev: 0 }, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v))
/** 兩個分頁都玩過：m＝我的，o＝對方剛寫的，b＝我上次讀寫時的樣子。點數和瓷片兩邊各自的增減都算，花掉的不會退回來 */
export function merge(b: Save, m: Save, o: Save): Save {
  /* 對方寫的時候沒有跟著往上數：是更新前就開著的舊分頁，它的點數不能信，只收它的進度 */ const old = o.rev <= m.rev && m.rev > 0, r: Save = mix(m, o), sum = (k: 'pts' | 'bits') => Math.max(0, o[k] + m[k] - b[k])
  r.pts = old ? m.pts : sum('pts'); r.bits = old ? Math.max(m.bits, o.bits) : sum('bits'); r.days = old ? Math.max(m.days, o.days) : o.days + Object.keys(m.log).filter((k) => !b.log[k] && !o.log[k]).length
  r.best = { ...o.best }; for (const k in m.best) r.best[k] = Math.min(m.best[k], o.best[k] ?? 1e9) /* 時間越短越好 */; r.log = { ...o.log }; for (const k in m.log) if (!o.log[k] || m.log[k].s > o.log[k].s) r.log[k] = m.log[k] /* 同一天留高分的那一筆，連海域一起 */
  // 任務、重來位置與巨眼資格必須來自同一趟。
  const run = old || o.runRev < b.runRev || sameRun(b, o) ? m : o
  Object.assign(r, resume(run))
  if(!run.diveState)delete r.diveState
  if (run.checkpoint) r.checkpoint = run.checkpoint
  if (m.byZone || o.byZone || Object.keys(r.log).length) {
    r.byZone = {}
    for (const k in r.log) {
      const scores = { ...o.byZone?.[k] }
      for (const [z, score] of Object.entries(m.byZone?.[k] ?? {}))
        scores[z] = higher(scores[z], score)
      for (const row of [m.log[k], o.log[k]]) if (row?.z) scores[row.z] = higher(scores[row.z], row)
      r.byZone[k] = scores
    }
  }
  normalizeDays(r)
  if (o.paid || m.paid) {
    const latest = old ? m : o
    r.paid = latest.paid
    r.payouts = latest.payouts
  }
  for (const k of OWN) if(k in m || k in o) (r as any)[k] = old || JSON.stringify(m[k]) !== JSON.stringify(b[k]) ? m[k] : o[k]; return r
}

function higher(a: Score | undefined, b: Score): Score {
  if (!a) return b
  return { ...b, s: Math.max(a.s, b.s), g: 'CBAS'.indexOf(a.g) > 'CBAS'.indexOf(b.g) ? a.g : b.g }
}
function stamp(s: Save, zone: string, grade: string) {
  const rank = 'CBAS'.indexOf(grade)+1
  if (!rank || grade.length!==1 || !/^[a-z]+$/.test(zone)) return
  const a = s.atlas ??= {}
  a[zone] = Math.max(rank,a[zone]??0)
}
function normalizeDays(s: Save) {
  if(s.atlas) s.atlas={...s.atlas}
  for (const key in s.log) {
    const row = s.log[key]
    if (!row.z) continue
    const scores = ((s.byZone ??= {})[key] ??= {})
    s.log[key] = scores[row.z] = higher(scores[row.z], row)
  }
  for(const key in s.byZone) {
    const scores=s.byZone[key]
    for(const zone in scores) stamp(s,zone,scores[zone].g)
  }
}
export function dayBest(s: Save, key: string, zone: string) {
  const old = s.log[key]
  const score = s.byZone?.[key]?.[zone]
  return old?.z === zone ? higher(score, old) : score ?? null
}

export type Payout = { unseen?: number; gain: number; first: boolean; fast: boolean; rec: boolean }
export interface Receipt {
  draft?: { key: string; points: number }
  id: string; m: number; time: number; stars: { t: string; ok: boolean }[]
  day?: { key: string; zone: string; tot: number; g: string }
  found: string[]; bits: number; dish: string[]; points: number
}

/** 一趟只入帳一次。跨日仍按出發那天的題目計分。 */
export function award(s: Save, r: Receipt) {
  const { id, m, stars, day } = r
  const first = !s.fin[m], fast = !s.best[m] || r.time < s.best[m]
  const rec = !!day && day.tot > s.top
  if (s.paid?.includes(id)) {
    if (!day) improve(s,r)
    return { gain: 0, first, fast, rec }
  }
  // 防重複的 ID 要等主檔寫入時確認收據已刪才能淘汰。顯示用結果獨立設限。
  ;(s.paid ??= []).push(id)
  if (s.payouts) {
    const recent = new Set(s.paid.slice(-64))
    const waiting = Object.keys(s.payouts).filter(k => (s.payouts![k].unseen ?? 0) > Date.now() - 86400000)
    for (const k of waiting.slice(-16)) recent.add(k)
    for (const k of Object.keys(s.payouts)) if (!recent.has(k)) delete s.payouts[k]
  }
  for (const k of r.found) if (!s.relics.includes(k)) s.relics.push(k)
  let gain: number
  if (day) {
    const { key, zone, tot, g } = day, old = s.log[key], best = dayBest(s, key, zone)
    gain = best ? Math.max(0, tot - best.s) + Math.round(Math.min(tot, best.s) * .2) : tot
    if (!old) s.days++
    const scores = ((s.byZone ??= {})[key] ??= {})
    if (old?.z && !scores[old.z]) scores[old.z] = old
    scores[zone] = { s: Math.max(tot, best?.s ?? 0), g: best && 'CBAS'.indexOf(best.g) > 'CBAS'.indexOf(g) ? best.g : g, z: zone }
    stamp(s,zone,scores[zone].g)
    if (!old || scores[zone].s >= old.s) s.log[key] = scores[zone]
    s.top = Math.max(s.top, tot)
    const keys = Object.keys(s.log).sort()
    while (keys.length > 60) { const k = keys.shift()!; delete s.log[k]; delete s.byZone[k] }
  } else {
    const n = stars.filter(x => x.ok).length, reward = MISSIONS[m].reward
    gain = (first ? reward : Math.round(reward * .35)) + Math.max(0, n - (s.fin[m] ?? 1)) * 60
    improve(s,r)
    if (m < 3) s.done = Math.max(s.done, m + 1)
  }
  s.pts += gain
  return (s.payouts ??= {})[id] = { gain, first, fast, rec }
}

export function improve(s:Save,{m,stars,time}:Receipt){
  s.fin[m]=Math.max(s.fin[m]??0,stars.filter(x=>x.ok).length)
  stars.slice(1).forEach((x,i)=>{if(x.ok)s.ch[m*2+i]=true})
  if(!s.best[m]||time<s.best[m])s.best[m]=time
}
