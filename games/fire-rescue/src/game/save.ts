// 自動存檔（localStorage）。欄位只增不改，舊檔缺的補預設；第 1 版的進度原樣帶上來。
import { measuring, qs } from '../qa.ts'
import { draw } from './meta.ts'
import { readPipes, joinPipes, type PipeSave } from './pipes.ts'
import { readBoom, type BoomSave } from '../sim/boom.ts'
import { readRidge, type RidgeSave } from '../sim/ridge.ts'
import { MISSIONS } from '../missions.ts'
import { oldKind } from '../daily.ts'
export interface Best { stars: number; time: number; saved: number }
export interface DayRec { stars: number; time: number; saved: number; bonus?: boolean; /** 那天是哪種現場（換過輪替表，舊的沒記） */ kind?: string }
const counters = ['runs','lift','drive','clean','early','ladder','rescued'] as const
type Counter = typeof counters[number]
type Trip = { n: number; xp: number; pts: number; saved: number; pets: number; calls: number } & Partial<Record<Counter,number>>
export interface Save {
  v: number; up: { air: number; gear: number; pump: number; /** 絞盤 */ tow: number }; pts: number; best: Record<string, Best>; facts: string[]; runs: number; saved: number; pets: number; seen: Record<string, number>
  set: { left?:number; precise?:number; music: number; sfx: number; voice: number; sens: number; tier: number; /** 省電：30 格＋低解析度 */ eco: number }
  /** 各關累計發放額，兩頁同時過不同關時只補尚未計入的差額。 */
  awards?: Record<string, { xp: number; pts: number }>
  /** 同一分頁的第 n 趟包含前 n-1 趟，只保留最新總計。 */
  trips?: Record<string, Trip>
  through?: string
  pipes?: PipeSave
  stamps?:string[]
  boom?: Record<string, BoomSave>
  boomRounds?:Record<string,number>
  ridge?: Record<string, RidgeSave>
  /** 首通額外經驗、基本點數與星數。每日按日期和現場分開。 */
  prizes?: Record<string, { xp: number; pts: number; stars: number; bonus: boolean; legacy?: boolean; priorStars?: number; priorBonus?: boolean }>
  /** 第 2 版 */
  xp: number; cards: number[]; days: Record<string, DayRec>; chal: Record<string, string[]>; drive: { runs: number; clean: number; early: number }; ladder: { runs: number; best: number; saved: number }; /** 臨時出勤：下一件的編號、完成幾件 */ call: { no: number; done: number }; /** 消防車塗裝 */ truck: number; /** 車庫裡展示的車 */ veh: number; /** 兜風最快幾秒 */ joy: Record<string, number>; /** 上次救到誰、哪一關：首頁的小圖 */ last: { who: string[]; pic: string }; /** 救過的人和動物：會來消防隊門口 */ met: string[]
}
export const KEY = 'fire-rescue'
/** 同一份再存一次。更新前就開著的舊分頁只認得上面那個，整份寫回來也蓋不到這一份 */ export const KEEP = KEY + '.keep'
export const fresh = (): Save => ({ v: 2, up: { air: 0, gear: 0, pump: 0, tow: 0 }, pts: 0, best: {}, facts: [], runs: 0, saved: 0, pets: 0, seen: {}, set: { music: 0.6, sfx: 0.9, voice: 1, sens: 1, tier: -1, eco: 0 }, xp: 0, cards: [], days: {}, chal: {}, drive: { runs: 0, clean: 0, early: 0 }, ladder: { runs: 0, best: 0, saved: 0 }, call: { no: 0, done: 0 }, truck: 0, veh: 0, joy: {}, last: { who: [], pic: '' }, met: [] })
const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d)
export function migrate(o: unknown): Save {
  const f = fresh(); if (!o || typeof o !== 'object') return f; const s = o as Partial<Save>, r: Save = { ...f, ...s, v: f.v, up: { ...f.up, ...s.up }, set: { ...f.set, ...s.set }, best: { ...s.best }, seen: { ...s.seen }, facts: [...(s.facts ?? [])], cards: [...(s.cards ?? [])], days: { ...s.days }, chal: { ...s.chal }, drive: { ...f.drive, ...s.drive }, ladder: { ...f.ladder, ...s.ladder }, call: { ...f.call, ...s.call }, joy: { ...s.joy }, last: { who: Array.isArray(s.last?.who) ? s.last.who.filter((w) => typeof w === 'string').slice(0, 3) : [], pic: typeof s.last?.pic === 'string' ? s.last.pic : '' }, met: Array.isArray(s.met) ? [...new Set(s.met.filter((w) => typeof w === 'string'))].slice(0, 24) : [] }; r.veh = Math.max(0, Math.min(2, num(r.veh, 0) | 0)); r.call.no = Math.max(0, num(r.call.no, 0) | 0)
  for (const k of ['air', 'gear', 'pump', 'tow'] as const) r.up[k] = Math.max(0, Math.min(3, num(r.up[k], 0) | 0)); r.pts = Math.max(0, num(r.pts, 0)); r.runs = num(r.runs, 0); r.saved = num(r.saved, 0); r.pets = num(r.pets, 0)
  if(![-1,0,1,2].includes(r.set.tier))r.set.tier=-1
  if(s.boomRounds)r.boomRounds=Object.fromEntries(Object.entries(s.boomRounds).filter(([k,n])=>
    /^(family|roof|daily-\d{4}-\d\d-\d\d)$/.test(k)&&Number.isSafeInteger(n)&&n>=0))
  if (s.boom) r.boom=Object.fromEntries(Object.entries(s.boom).filter(([k,v])=>
    v && (k==='roof'||k==='family'||/^daily-\d{4}-\d\d-\d\d$/.test(k))
  ).map(([k,v])=>[k,readBoom(v,k==='roof')]))
  if(s.ridge)r.ridge=Object.fromEntries(Object.entries(s.ridge)
    .filter(([k])=>/^(cabin|village|cabin-\d{4}-\d\d-\d\d)$/.test(k))
    .map(([k,v])=>[k,readRidge(v,k==='village')]))
  if (s.pipes) r.pipes=readPipes(s.pipes)
  if (typeof s.through !== 'string') delete r.through
  if (s.awards) {
    r.awards = {}
    for (const [key, a] of Object.entries(s.awards)) {
      if (Object.hasOwn(Object.prototype, key) || !a) continue
      r.awards[key] = { xp: Math.max(0, num(a.xp, 0)), pts: Math.max(0, num(a.pts, 0)) }
    }
  }
  for (const field of ['trips', 'prizes'] as const) {
    const entries = s[field]
    if (!entries) continue
    const clean = Object.entries(entries).filter(([k, v]) => !Object.hasOwn(Object.prototype, k) && v && typeof v === 'object' &&
      (field === 'trips' ? ['n','xp','pts','saved','pets','calls'] : ['xp','pts','stars'])
        .every(f => Number.isSafeInteger(Reflect.get(v,f)) && Reflect.get(v,f) >= 0))
    if (field==='trips') for (const [,t] of clean) for (const k of counters) {
      const n=Reflect.get(t,k)
      if (n!==undefined && (!Number.isSafeInteger(n) || n<0)) Reflect.deleteProperty(t,k)
    }
    Object.assign(r, { [field]: Object.fromEntries(clean) })
  }
  // 第 1 版沒有經驗值與手冊：依既有戰績補發
  if (!(s.v && s.v >= 2)) { r.xp = r.saved * 10 + r.pets * 5 + Object.values(r.best).reduce((a, b) => a + (b.stars ?? 0) * 4, 0); r.cards = ['kitchen', 'apartment', 'warehouse'].flatMap((k, i) => (r.facts.includes(k) || r.best[k] ? [i] : [])) }
  r.xp = num(r.xp, 0); r.truck = Math.max(0, num(r.truck, 0) | 0)
  // 每日紀錄只留最近 60 天；沒記是哪種現場的，照那一版的輪替表補上
  for (const k in r.days) { const d = r.days[k]; if (!d || typeof d !== 'object') delete r.days[k]; else if (!d.kind) r.days[k] = { ...d, kind: oldKind(k) } } const ks = Object.keys(r.days).sort(); for (const k of ks.slice(0, Math.max(0, ks.length - 60))) delete r.days[k]
  for (const [date,d] of Object.entries(r.days)) {
    const id = 'daily/' + date + '/' + d.kind
    ;(r.prizes ??= {})[id] ??= {xp:0,pts:0,stars:d.stars,bonus:!!d.bonus,legacy:true,priorStars:d.stars,priorBonus:!!d.bonus}
  }
  if(!Array.isArray(r.stamps))delete r.stamps
  collect(r,Object.keys(r.days))
  compact(r)
  return r }
// 不要求連續出勤。只留前三圈各七個不同日期，補登、重播與多分頁取聯集。
export function collect(s:Save,dates:string[]){
  const days=[...new Set([...(s.stamps??[]),...dates].filter(k=>typeof k==='string' && /^\d{4}-\d\d-\d\d$/.test(k)))].sort().slice(0,21)
  if(days.length)s.stamps=days
  else delete s.stamps
}
const sessions = new WeakMap<Save,string>()
// 一頁只記一筆，包含臨時出勤。結清的舊筆數已在總額內，延遲通知不可重播。
function compact(s: Save) {
  const ids = Object.keys(s.trips ?? {}).sort()
  for (const id of ids.slice(0,-64)) {
    if (!s.through || s.through < id) s.through = id
    delete s.trips![id]
  }
  if(s.ridge)for(const k of Object.keys(s.ridge).filter(k=>k.startsWith('cabin-')).sort().slice(0,-8))delete s.ridge[k]
  const dates = Object.keys(s.days).sort()
  for (const d of dates.slice(0,-60)) delete s.days[d]
  const first = dates.at(-60)
  if (first) for (const k in s.prizes) if (k.startsWith('daily/') && k.slice(6,16)<first) delete s.prizes[k]
}
// 別頁剛結清本頁的舊流水。只將上次寫入後的增量另開一筆。
function carryTrip(s:Save, disk:Save) {
  const key=sessions.get(s), cut=disk.through
  if (!key || !cut || key>cut || !s.trips?.[key]) return
  const prev:Trip|undefined=JSON.parse(base.get(s) ?? 'null')?.trips?.[key]
  const current=s.trips[key]
  delete s.trips[key]
  const delta:Trip={n:0,xp:0,pts:0,saved:0,pets:0,calls:0}
  for (const k of ['n','xp','pts','saved','pets','calls',...counters] as const) {
    const diff=(current[k]??0)-(prev?.[k]??0)
    if (diff>0) delta[k]=diff
  }
  if (Object.values(delta).some(Boolean)) {
    const id=tripId(cut)
    sessions.set(s,id)
    s.trips[id]=delta
  }
}
function tripId(cut?:string) {
  const stamp = Math.max(Date.now(), (Number(cut?.split(':')[1]) || 0)+1)
  return 'z:'+stamp+':'+crypto.getRandomValues(new Uint32Array(3)).join('-')
}
export function tripOf(s:Save):Trip {
  let key=sessions.get(s)
  if (!key || !s.trips?.[key]) {
    key=tripId(s.through)
    sessions.set(s,key)
  }
  return (s.trips ??= {})[key] ??= {n:0,xp:0,pts:0,saved:0,pets:0,calls:0}
}
function add(s:Save,k:Counter,n:number) {
  if (k==='runs') s.runs+=n
  else if (k==='lift') s.seen.lift=(s.seen.lift??0)+n
  else if (k==='ladder') s.ladder.runs+=n
  else if (k==='rescued') s.ladder.saved+=n
  else s.drive[k==='drive'?'runs':k]+=n
}
export function count(s:Save,k:Counter,n=1) {
  const t=tripOf(s)
  t[k]=(t[k]??0)+n
  add(s,k,n)
}
/** 上次讀到（或寫進去）的樣子：再寫之前比一下，被別的分頁改過就先合起來 */ const base = new WeakMap<Save, string | null>()
function combined(raw: string | null, backup: string | null) {
  const read = (t: string | null) => { try { const o = JSON.parse(t ?? 'null'); return o && typeof o === 'object' ? migrate(o) : null } catch { return null } }
  const a = read(raw), b = raw === backup ? null : read(backup)
  return a && b ? merge(b, a) : a ?? b
}
export function load(): Save {
  if (qs.has('fresh')) return fresh()
  const get = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
  const raw = get(KEY), s = combined(raw, get(KEEP)) ?? fresh(); base.set(s, raw); return s
}
/** 存不進去（隱私模式、空間滿了）：照樣能玩，首頁說一聲 */ export const bad = { save: false }
const checked=new WeakMap<Save,string|null>()
export function store(s: Save) {
  if (measuring) return
  try {
    const cur = localStorage.getItem(KEY), backup = localStorage.getItem(KEEP)
    // 不把新版分頁寫出的未知格式降回本版，也不改它的備份。
    if(cur!==checked.get(s)||backup!==cur){
      for(const data of new Set([cur,backup])){
        if(!data)continue
        let version:unknown
        try{version=JSON.parse(data)?.v}catch{continue}
        if(typeof version==='number'&&version>s.v){bad.save=true;return}
      }
      checked.set(s,cur)
    }
    // 舊版蓋回主檔時，另一頁可能還沒收到通知。先救回備份才寫兩份。
    if (cur !== base.get(s) || backup !== cur) {
      const b = combined(cur, backup)
      if (b) {
        carryTrip(s,b)
        const m = merge(s, b)
        Object.assign(m, { set: s.set, truck: s.truck, veh: s.veh, last: s.last })
        absorb(s, m)
      }
    }
    compact(s)
    const raw = JSON.stringify(s); localStorage.setItem(KEY, raw); base.set(s, raw); checked.set(s, raw); bad.save = false
    try { localStorage.setItem(KEEP, raw) } catch { /* 空間只夠一份 */ }
  } catch { bad.save = true }
}
function priorScore(s: Save, id: string): DayRec | undefined {
  const [,date,kind] = id.split('/')
  return date ? (s.days[date]?.kind === kind ? s.days[date] : undefined) : s.best[id]
}
/** 兩個分頁各玩各的：合起來，誰都不會蓋掉誰。經驗多的那份當底（一樣多就用剛存的），星數、救過的人這些取聯集 */
export function merge(mine: Save, their: Save): Save {
  /* 同一天、兩種現場（兩版的輪替表不同）：不能把這邊的星數掛到那邊的題目上，留星多的那一份 */
  let [hi, lo] = their.xp >= mine.xp ? [their, mine] : [mine, their]
  // 7c1352b 會原樣帶回 trips。以舊帳增加的一側為底，再加另一側缺少的流水，
  // 共同基準上已有的 trips、awards 都不再加。更早沒有 awards 的版本只看首通差額。
  const increased = (a:Save,b:Save) => Object.entries(a.awards??{}).some(([id,v])=>v.xp>(b.awards?.[id]?.xp??0))
  const cut = (s:Save) => s.through ?? ''
  if (cut(lo)>cut(hi) || (cut(lo)===cut(hi) && increased(lo,hi) && !increased(hi,lo))) [hi,lo]=[lo,hi]
  else if (cut(lo)===cut(hi) && hi.trips && !lo.trips && !lo.awards && !increased(hi,lo) &&
    Object.entries(hi.prizes ?? {}).some(([id,p]) => p.xp && !p.legacy && priorScore(lo,id))) {
    const recorded = Object.values(hi.trips).reduce((sum,t) => sum+t.xp,0)
      + Object.values(hi.prizes ?? {}).reduce((sum,p) => sum+p.xp,0)
    if (lo.xp > hi.xp - recorded) [hi,lo] = [lo,hi]
  }
  const r = structuredClone(hi), un = <T>(a: T[], b: T[]) => [...new Set([...a, ...b])], rec = (a: Record<string, DayRec>, b: Record<string, DayRec>) => { for (const k in b) { const p = a[k], q = b[k]; if (!p || (p.kind && q.kind && p.kind !== q.kind)) { if (!p || q.stars > p.stars) a[k] = { ...q }; continue } p.stars = Math.max(p.stars, q.stars); p.time = Math.min(p.time, q.time); p.saved = Math.max(p.saved, q.saved); if (q.bonus) p.bonus = true; if (q.kind && !p.kind) p.kind = q.kind } }
  // 吊籃的局次在清除檢查點後仍保留，防止另一頁把已完成的局補回來。
  if(lo.boom)r.boom??={} // 合併結果空了也要通知 absorb 清掉舊頁手上的檢查點
  for(const k of new Set([...Object.keys(lo.boomRounds??{}),...Object.keys(lo.boom??{})])){
    const a=hi.boomRounds?.[k]??0,b=lo.boomRounds?.[k]??0,x=hi.boom?.[k],y=lo.boom?.[k]
    if(b>a){
      ;(r.boomRounds??={})[k]=b
      if(r.boom)delete r.boom[k]
    }
    if(y && (b>a || b===a && (!x || y.n>x.n || y.n===x.n && (+y.aboard>+x.aboard || y.aboard===x.aboard && y.t>x.t))))
      (r.boom??={})[k]={...y}
  }
  // 重來、完成會開新一輪，舊頁不能把先前的施工進度寫回來。
  for(const [k,v] of Object.entries(lo.ridge??{})){
    const b=r.ridge??={}, a=b[k]
    if(!a || v.round>a.round || v.round===a.round && (v.t>a.t ||
      v.t===a.t && (v.dawn>a.dawn || v.wave>a.wave || v.wave===a.wave && v.tracks[v.wave].length>a.tracks[a.wave].length)))b[k]=structuredClone(v)
  }
  if (lo.awards) for (const [k, q] of Object.entries(lo.awards)) {
    const p = (r.awards ??= {})[k] ??= { xp: 0, pts: 0 }
    for (const field of ['xp', 'pts'] as const) {
      if (q[field] > p[field]) { r[field] += q[field] - p[field]; p[field] = q[field] }
    }
  }
  let extra = 0
  for (const [id, q] of Object.entries(lo.trips ?? {})) {
    const p = (r.trips ??= {})[id]
    if (r.through && id<=r.through) continue
    const entry = {...q}
    for (const k of counters) {
      const diff=(q[k]??0)-(p?.[k]??0)
      if (diff>0) add(r,k,diff)
      if (diff<0) entry[k]=p![k]
    }
    if (p && p.n >= q.n) { for (const k of counters) if (entry[k]) p[k]=entry[k]; continue }
    for (const k of ['xp','pts','saved','pets'] as const) r[k] += q[k] - (p?.[k] ?? 0)
    r.call.done += q.calls - (p?.calls ?? 0)
    extra += q.n - (p?.n ?? 0)
    r.trips[id] = entry
  }
  const oldest=Object.keys(r.days).sort().at(-60)
  for (const [id, q] of Object.entries(lo.prizes ?? {})) {
    if (oldest && id.startsWith('daily/') && id.slice(6,16)<oldest) continue
    const p = (r.prizes ??= {})[id], old = priorScore(r,id)
    const stars = Math.max(p?.stars??0, old?.stars??0, p?.priorStars??0)
    const bonus = !!(p?.bonus || old?.bonus || p?.priorBonus)
    // 同時首通按低星先過、高星再補星。舊版已有成績時，每多一星只多一半的經驗。
    const need = MISSIONS.find(m=>m.id===id)?.need
    const people = Math.min(old?.saved??0,need??Infinity)
    // 只有 days 的舊檔以零占位。另一頁有首通獎勵時才還原差額。
    const premium = p && !(p.legacy && !p.xp) ? p.xp : (old && q.xp ? Math.floor((people*10+(old.saved-people)*5+stars*4)/2) : 0)
    const xp = p || old ? Math.min(premium, q.xp || premium) : q.xp
    r.xp += xp - premium
    // 從 days 搬來的星與加分本來就在總額裡，只補搬移後新拿的部分。
    const priorStars=p?.priorStars ?? q.priorStars, priorBonus=p?.priorBonus ?? q.priorBonus
    r.pts += (p || old ? 0 : q.pts) + Math.max(0, q.stars - Math.max(stars,priorStars??0)) + Number(q.bonus && !bonus && !priorBonus)
    r.prizes[id] = { xp, pts:p?.pts ?? q.pts, stars:Math.max(stars,q.stars), bonus:bonus || q.bonus, priorStars, priorBonus }
    if (p?.legacy || q.legacy || (!p && old && q.xp)) r.prizes[id].legacy = true
  }
  for (const [id, list] of Object.entries(lo.chal)) for (const k of list)
    if (!r.chal[id]?.includes(k) && lo.prizes?.[id]) r.pts++
  const target = r.cards.length + extra
  rec(r.best, lo.best); rec(r.days, lo.days); r.cards = un(r.cards, lo.cards); r.facts = un(r.facts, lo.facts); r.met = un(r.met, lo.met).slice(0, 24); for (const k in lo.chal) r.chal[k] = un(r.chal[k] ?? [], lo.chal[k]); for (const k in lo.seen) r.seen[k] = Math.max(r.seen[k] ?? 0, lo.seen[k]); for (const k in lo.joy) r.joy[k] = Math.min(r.joy[k] ?? 1e9, lo.joy[k])
  while (r.cards.length < target) {
    const card = draw(r, '')
    if (!card.fresh) break
    r.cards.push(card.i)
  }
  for (const k of ['runs', 'saved', 'pets'] as const) r[k] = Math.max(r[k], lo[k]); for (const k of ['no', 'done'] as const) r.call[k] = Math.max(r.call[k], lo.call[k]); for (const k of ['runs', 'clean', 'early'] as const) r.drive[k] = Math.max(r.drive[k], lo.drive[k]); for (const k of ['runs', 'saved'] as const) r.ladder[k] = Math.max(r.ladder[k], lo.ladder[k]); if (lo.ladder.best) r.ladder.best = Math.min(r.ladder.best || 1e9, lo.ladder.best)
  if(lo.stamps)collect(r,lo.stamps)
  if (lo.pipes) r.pipes=r.pipes ? joinPipes(r.pipes,lo.pipes) : readPipes(lo.pipes)
  compact(r)
  /* 買過的裝備不會不見：另一份還沒買的，把等級補上，點數照價錢扣掉 */ for (const k of ['air', 'gear', 'pump', 'tow'] as const) while (r.up[k] < lo.up[k]) r.pts = Math.max(0, r.pts - cost(r.up[k]++)); return r }
/** 從第 l 級再升一級要幾點 */ export const cost = (l: number) => l + 2
/** 物件不換（到處都拿著同一個），只換內容 */
function absorb(s: Save, m: Partial<Save>) { const A = s as never as Record<string, unknown>, B = m as never as Record<string, unknown>
  for (const k of Object.keys(B)) { const x = A[k], y = B[k]; if (Array.isArray(x) && Array.isArray(y)) x.splice(0, x.length, ...y); else if (x && y && typeof x === 'object' && typeof y === 'object') { for (const j of Object.keys(x)) if (!(j in y)) delete (x as Record<string, unknown>)[j]; Object.assign(x, y) } else A[k] = y } }
/** 別的分頁存了檔（raw）：合進手上這一份 */
export function sync(s: Save, raw: string | null) {
  if (measuring) return
  if (!raw) return
  let backup: string | null = null
  try { backup = localStorage.getItem(KEEP) } catch { /* 仍可用通知裡的主檔 */ }
  if (raw === backup && raw === base.get(s)) return
  const b = combined(raw, backup); if (!b) return
  carryTrip(s,b)
  const m = merge(s, b); absorb(s, m); base.set(s, raw)
  /* 對方那份缺了什麼（例如還開著的舊版分頁整份寫回來）：補回去 */ if (JSON.stringify(m) !== raw) store(s) }
/** 重新看一眼存檔：從背景回來時用 */ export const resync = (s: Save) => { try { sync(s, localStorage.getItem(KEY)) } catch { /* 隱私模式 */ } }
/** 一救到就記住：沒打完就離開，牠還是會在消防隊門口等你 */
export const keep = (s: Save, who: string) => { if (!s.met.includes(who)) { s.met.push(who); store(s) } }
