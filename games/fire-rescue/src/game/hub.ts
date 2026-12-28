// 出勤板、車庫、成果。少字：圖、圖示、數字；只管版面與存檔加減，流程交給 App。
import { MISSIONS, type MissionDef } from '../missions.ts'
import { call, daily, dayKey, oldKind, shiftDay, type Daily } from '../daily.ts'
import { qs } from '../qa.ts'
import { CARDS, CHAL, LIVERY, livery, RANKS, bonusOf, draw, has, rankOf, xpFor } from './meta.ts'
import { collect, count, tripOf, cost, resync, store, type Save } from './save.ts'
import { VEH, type App } from './app.ts'
import type { Result } from './run.ts'
import type { Who } from '../render/people.ts'
import { I } from './icons.ts'
const ic = (k: string) => `<span class="ic">${I[k]}</span>`
export const tm = (t: number) => `${(t / 60) | 0}:${String((t | 0) % 60).padStart(2, '0')}`
const back = `<button class="ib" data-a="back" aria-label="返回">${ic('back')}</button>`
const forced = qs.get('day')
export const today = () => (forced && /^\d{4}-\d\d-\d\d$/.test(forced) ? forced : dayKey())
export const isDaily = (m: MissionDef): m is Daily => m.id === 'daily'
const isCall = (m: MissionDef): m is Daily => m.id === 'call'
/** 天候與現場狀況只用圖示 */
const marks = (d: Daily) => `${d.weather === 'clear' ? '' : ic(d.weather)}${d.cond === 'none' || d.cond === 'wind' ? '' : ic(d.cond)}`
const PIC = { cabin:'inn', family: 'tower', house: 'kitchen', floor: 'apartment', depot: 'warehouse', tower: 'tower', crash: 'crash', park: 'park', inn: 'inn', tunnel: 'tunnel' } as const
/** 那一天的題目：打過的照當時那一題，星星才不會掛到別的現場 */
export const dayOf = (s: Save, q: string): Daily => { const r = s.days[q]; return daily(q, r ? (r.kind && r.kind in PIC ? (r.kind as Daily['kind']) : oldKind(q)) : undefined) }
/** 這一關的縮圖 */
export const thumbOf = (m: MissionDef) => (m.ridge ? 'inn' : m.boom ? 'tower' : isDaily(m) || isCall(m) ? PIC[m.kind] : m.id === 'relay' || m.id === 'pipes' ? 'apartment' : m.id)
/** 有大頭照的人和動物；躺著的三位改放那一關的縮圖 */
export const FACES: Record<string, 1> = { ama: 1, agong: 1, kid: 1, guard: 1, cat: 1, dog: 1, girl: 1, shiba: 1, boss: 1, hiker: 1, driver: 1 }
/** 救過人，首頁就換成消防隊門口 */
export const atHQ = (s: Save) => s.met.length > 0 || Object.keys(s.best).length > 0 || Object.keys(s.days).length > 0
/** 每一關救得到誰：舊存檔沒記名字，照完成的任務補 */
const CAST: Record<string, Who[]> = { kitchen: ['ama', 'cat'], apartment: ['agong', 'kid', 'dog'], warehouse: ['guard', 'worker', 'clerk'], tower: ['ama', 'kid'], crash: ['agong', 'dog'], park: ['clerk', 'agong', 'cat'], inn: ['boss', 'hiker', 'girl', 'shiba'], tunnel: ['driver', 'ama', 'kid'], relay: ['agong', 'kid'] }
/** 躺著被抬出來的、摀著眼睛的，康復後是另一個站著揮手的模樣 */
const WELL: Partial<Record<Who, Who>> = { man: 'uncle', worker: 'uncle', clerk: 'aunt', guard: 'uncle', teen: 'aunt' }
/** 今天站在門口的人：上次救到的排最前面，最多七位 */
export const crew = (s: Save): Who[] => { const L = [...s.last.who, ...s.met, ...MISSIONS.filter((m) => s.best[m.id]).flatMap((m) => CAST[m.id] ?? [])].map((w) => WELL[w as Who] ?? (w as Who)).filter((w) => w in FACES || w === 'uncle' || w === 'teen' || w === 'aunt'); const R = [...new Set(L)].slice(0, 7); /* 阿嬤的貓一定跟著她 */ if (R.includes('ama') && !R.includes('cat')) R.splice(R.length > 6 ? 6 : R.length, 1, 'cat'); return R }
export const pic = (id: string) => `style="background-image:url(./thumb/${id}.webp)"`

// ── 出勤板：一張圖就是一件，點了就出動 ──
const insignia=['straight','hose','heat','truck','ladderT','home','badge']
export function stamps(s:Save){
  const n=s.stamps?.length??0
  return '<div class="insignia">'+insignia.map((k,i)=>
    '<i class="tier'+Math.ceil(Math.max(0,n-i)/7)+'">'+I[k]+'</i>').join('')+'</div>'
}
export function dayScreen(a: App) {
  a.stack = 'menu'; const T = today(), s = a.save, L = Array.from({ length: 8 }, (_, i) => shiftDay(T, i - 6))
  a.screen('shade2', `<div class="row head">${back}${ic('cal')}${stamps(s)}</div><div class="board">${L.map((q) => { const d = dayOf(s, q), r = s.days[q], f = q > T; return `<button class="pc ${q === T ? 'now' : ''}" data-a="d${q}" ${f ? 'disabled' : ''} ${pic(PIC[d.kind])}><b>${q === T ? '今天' : +q.slice(8)}</b><span class="mk">${marks(d)}</span><span class="st">${f ? ic('lock') : a.starRow(r?.stars ?? 0)}</span></button>` }).join('')}</div>`,
    { back: () => a.menu(), ...Object.fromEntries(L.map((q) => ['d' + q, () => a.start(dayOf(s, q))])) }) }

// ── 車庫：車、階級、裝備都在這一頁 ──
export function squad(a: App) {
  a.stack = 'menu'; a.garage = 1; const s = a.save, r = rankOf(s.xp), n = RANKS[r + 1], p = n ? (s.xp - RANKS[r].xp) / (n.xp - RANKS[r].xp) : 1, cur = livery(s), hex = (c: number) => '#' + c.toString(16).padStart(6, '0')
  a.screen('gar', `<div class="row head">${back}<div class="rank">${ic('badge')}<div><b>${RANKS[r].n}</b><div class="bar"><i style="width:${Math.round(p * 100)}%"></i></div></div></div><span class="pts">${ic('star')}${s.pts}</span></div>
  <div class="ups">${UPS.map((u) => { const l = s.up[u.k], c = cost(l); return `<button data-a="u${u.k}" aria-label="${u.name}" ${l < 3 && s.pts >= c ? '' : 'disabled'}>${ic(u.icon)}<span class="pip">${[1, 2, 3].map((i) => `<i class="${i <= l ? 'y' : ''}"></i>`).join('')}</span>${l < 3 ? `<em>${ic('star')}${c}</em>` : ''}</button>` }).join('')}</div>
  <div class="veh">${VEH.map((_, i) => `<button class="ib ${i === s.veh ? 'sel' : ''}" data-a="v${i}" aria-label="${['消防車', '雲梯車', '救助車'][i]}">${ic(['truck', 'ladderT', 'craneT'][i])}</button>`).join('')}</div>
  <button class="cta joy" data-a="joy" aria-label="開出去">${ic('wheel')}${s.joy[VEH[s.veh]] ? `<em>${tm(s.joy[VEH[s.veh]])}</em>` : ''}</button>
  <div class="sws">${LIVERY.map((l, i) => `<button class="sw ${i === cur ? 'sel' : ''}" data-a="p${i}" aria-label="${l.n}" style="background:${hex(l.c)}" ${l.r <= r ? '' : 'disabled'}>${l.r <= r ? '' : ic('lock')}</button>`).join('')}</div>`,
    { back: () => a.menu(), joy: () => a.joy(), ...Object.fromEntries(VEH.map((_, i) => ['v' + i, () => { if (i === s.veh) { a.audio.horn(); return } s.veh = i; store(s); a.swap(true); squad(a) }])), ...Object.fromEntries(UPS.map((u) => ['u' + u.k, () => { const c = cost(s.up[u.k]); if (s.up[u.k] > 2 || s.pts < c) return; s.pts -= c; s.up[u.k]++; store(s); a.audio.ok(); squad(a) }])), ...Object.fromEntries(LIVERY.map((l, i) => ['p' + i, () => { if (l.r > r) return; s.truck = i; store(s); a.paint(); a.audio.horn(); squad(a) }])) }) }
const UPS = [{ k: 'air', name: '氣瓶', icon: 'air' }, { k: 'gear', name: '消防衣', icon: 'coat' }, { k: 'pump', name: '水帶', icon: 'hose' }, { k: 'tow', name: '絞盤', icon: 'winch' }] as const
const afford = (s: Save) => UPS.some((u) => s.up[u.k] < 3 && s.pts >= cost(s.up[u.k]))

/** 城外開了：五關都過了；far＝還沒去過，首頁的地圖會亮起來 */
export const farOpen = (s: Save) => MISSIONS.slice(0, 5).every((m) => !!s.best[m.id])
// ── 完成：結算只做一次，畫面可以重畫 ──
/** 首頁大按鈕與「下一件」：主任務 → 今天的 → 臨時出勤，一直有得玩 */
export const nextOf = (s: Save): MissionDef => MISSIONS.find((m) => !s.best[m.id]) ?? (s.days[today()] ? call(s.call.no, true) : daily(today()))
interface Paid { gain: number; xp: number; card: { i: number; fresh: boolean }; up: number; ch: string[]; bonus: boolean; fast: boolean; first: boolean }
export function settle(a: Pick<App, 'save'>, r: Result): Paid {
  const q = r as Result & { paid?: Paid }; if (q.paid) return q.paid; resync(a.save); const s = a.save, m = r.m, D = isDaily(m), C = isCall(m), key = D ? m.date : m.id
  const id = D || C ? `${m.id}/${m.date}/${m.kind}` : m.id, prize = s.prizes?.[id]
  const prior = D && s.days[key]?.kind === m.kind ? s.days[key] : D && prize ? { ...prize, time:Infinity, saved:0 } : undefined, old = D ? prior : C ? undefined : s.best[key], rk0 = rankOf(s.xp), f = { t: r.time, water: r.water, heat: r.heat, air: r.air, bd: r.bd, left: r.left, all: r.all, snaps: r.snaps, wet: r.wet }
  let gain = old ? Math.max(0, r.stars - old.stars) : m.reward + r.stars - (D ? 1 : 0); const ch: string[] = []; let bonus = false
  if (C) { bonus = bonusOf(m).ok(f); gain = r.stars - 1 + (bonus ? 1 : 0); s.call.done++; /* 城外開通後的題號是 far- */ if (m.date === 'call-' + s.call.no || m.date === 'far-' + s.call.no) s.call.no++ } else if (D) { bonus = bonusOf(m).ok(f); if (bonus && !prior?.bonus) gain++ } else for (const c of CHAL[m.id] ?? []) if (c.ok(f) && !(s.chal[m.id] ??= []).includes(c.k)) { s.chal[m.id].push(c.k); ch.push(c.k); gain++ }
  if (has(s, 6) && !old) gain++; if (m.tower) { const l = s.ladder; count(s,'ladder'); count(s,'rescued',r.people); l.best = l.best ? Math.min(l.best, Math.round(r.time)) : Math.round(r.time) } const xp = Math.round(xpFor(r) * (old ? 0.5 : 1)), fast = !!old && Number.isFinite(old.time) && r.time < old.time - 0.5; s.pts += gain; s.xp += xp; s.saved += r.people; s.pets += r.pets; s.last = { who: [...new Set(r.who)].sort((x, y) => +(y in FACES) - +(x in FACES)).slice(0, 3), pic: thumbOf(m) }
  const trip = tripOf(s)
  trip.n++; trip.saved += r.people; trip.pets += r.pets
  // 臨時出勤每趟都給全額。其餘任務每趟有一半經驗，首通補另一半。
  if (C) { trip.xp += xp; trip.pts += gain; trip.calls++ }
  else {
    const repeat = Math.round(xpFor(r) / 2)
    trip.xp += repeat
    const paid = (s.prizes ??= {})[id] ??= { xp:xp-repeat, pts:old ? 0 : gain-r.stars-ch.length-Number(bonus), stars:old?.stars ?? 0, bonus:!!prior?.bonus }
    paid.stars = Math.max(paid.stars,r.stars); paid.bonus ||= bonus
  }
  for (const w of r.who) if (!s.met.includes(w)) s.met.push(w)
  const best = { stars: Math.max(r.stars, old?.stars ?? 0), time: Math.min(m.id==='pipes' ? Math.round(r.time*1000)/1000 : Math.round(r.time * 10) / 10, old?.time ?? 1e9), saved: Math.max(r.saved.length, old?.saved ?? 0) }; if (D) { if (!s.days[key] || s.days[key].kind === m.kind || best.stars > s.days[key].stars) s.days[key] = { ...best, bonus: bonus || !!prior?.bonus, kind: m.kind } } else if (!C) s.best[key] = best
  if(D)collect(s,[key])
  if (!D && !C && !s.facts.includes(m.id)) s.facts.push(m.id); const card = draw(s, m.id); if (card.fresh) s.cards.push(card.i); store(s); const rk = rankOf(s.xp); return (q.paid = { gain, xp, card, up: rk > rk0 ? rk : 0, ch, bonus, fast, first: !old }) }
export function success(a: App, r: Result) {
  const p = settle(a, r), m = r.m, s = a.save, D = isDaily(m), C = isCall(m), n = D || C ? undefined : MISSIONS[MISSIONS.indexOf(m) + 1], rk = rankOf(s.xp), nx = RANKS[rk + 1], pr = nx ? (s.xp - RANKS[rk].xp) / (nx.xp - RANKS[rk].xp) : 1, L = p.up ? LIVERY.find((l) => l.r === p.up) : undefined, tom = D && m.date === today() ? dayOf(s, shiftDay(m.date, 1)) : null
  const ck = (i: string, t: string, y: boolean) => `<span class="ck ${y ? 'y' : ''}">${ic(i)}${t}</span>`, b = D || C ? bonusOf(m) : null, ch = b ? ck(b.i, b.n, p.bonus) : (CHAL[m.id] ?? []).map((c) => ck(c.i, c.n, (s.chal[m.id] ?? []).includes(c.k))).join('')
  a.after(1.7, () => { if (a.mode === 'result') a.audio.say('card_' + p.card.i) })
  const e = a.screen('shade2 res', `<div class="stars">${[0, 1, 2].map((i) => `<span class="${i < r.stars ? 'y' : ''}" style="animation-delay:${0.35 + i * 0.33}s">${I.star}</span>`).join('')}</div>
  <div class="row got"><span>${m.ridge?ic('home')+(m.ridge==='village'?5:1):m.id==='pipes'?ic('hose')+'9':ic('person')+r.people}</span>${r.pets ? `<span>${ic('paw')}${r.pets}</span>` : ''}<span class="${p.fast ? 'y' : ''}">${ic('clock')}${m.id==='pipes'?tm(Math.ceil(r.time))+' / '+tm(m.par):tm(r.time)}</span><span class="y">${ic('star')}+${p.gain}</span></div>
  <div class="row cks">${ch}${D?stamps(s):''}</div>
  <div class="row rank ${p.up ? 'up' : ''}">${ic('badge')}<div><b>${RANKS[rk].n}</b><div class="bar"><i style="width:${Math.round(pr * 100)}%"></i></div></div>${p.up ? `<em>${RANKS[p.up].perk}</em>` : ''}${L ? `<u style="background:#${L.c.toString(16).padStart(6, '0')}">${ic('truck')}</u>` : ''}</div>
  ${p.card.fresh ? `<button class="fact" data-a="fact">${ic('book')}<span>${CARDS[p.card.i][0]}</span></button>` : ''}
  <div class="row"><button class="cta nx" data-a="next" aria-label="下一件">${(n??a.nextJob()).title}${ic('next')}<i ${pic(thumbOf(n ?? a.nextJob()))}></i></button><button class="ib" data-a="re" aria-label="再來一次">${ic('again')}</button><button class="ib ${afford(s) ? 'dot' : ''}" data-a="ups" aria-label="車庫">${ic('badge')}</button><button class="ib" data-a="out" aria-label="回首頁">${ic('home')}</button>${tom ? `<span class="tom">明天${ic('next')}${marks(tom) || ic('clear')}<i ${pic(PIC[tom.kind])}></i></span>` : ''}</div>`,
    { /* 新的一張只寫標題，想看再點開 */ fact: () => { const f = e?.querySelector('.fact>span:last-child'); if (f) f.textContent = CARDS[p.card.i][1] }, next: () => a.start(n ?? a.nextJob()), ups: () => a.title(() => squad(a)), re: () => a.start(m, true), out: () => a.title() }) }
