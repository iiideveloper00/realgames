/** 每日時刻表：只看本機日期與司機等級，同一天重開都一樣。純資料，可在 node 測試。 */
import { A, B, C, DN, DA, DB, DS, STUB, STATIONS, stopAt } from './route.ts'
import { FIGS, type FigKind } from './snowline.ts'
import { nightTrain, fogLine, recovery, timberLine, st, type Mission, type Evt, type Step, type Job } from './missions.ts'
import type { CarKind } from './train.ts'
import { rng } from './util.ts'
import { lookFor } from './season.ts'
import type { Save } from './save.ts'
const pad = (n: number) => String(n).padStart(2, '0')
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const dayNum = (k: string) => { const [y, m, d] = k.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5) }
export const addDay = (k: string, n: number) => new Date((dayNum(k) + n) * 864e5).toISOString().slice(0, 10)
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0) % 999983 + 1 }
type R = () => number
type Tpl = { lv: number, name: string, job: Job, from: string, to: string, tip: string, moods: string[], make: (q: R, mood: string) => Pick<Mission, 'kinds' | 'p' | 's' | 'steps' | 'ev' | 'pay' | 'music'> }
const pick = <T>(q: R, a: T[]) => a[Math.min(a.length - 1, Math.floor(q() * a.length))], span = (q: R, a: number, b: number) => Math.round(a + q() * (b - a)), PAX: CarKind[] = ['steam', 'tender', 'coach', 'coach2']
/** 濕滑、濃霧跟著天氣走 */
const sky = (mood: string, p: Evt & { p: typeof A }, wet: Evt & { p: typeof A }): Evt[] => mood === 'mist' ? [p] : mood === 'storm' ? [wet] : []
const zigDown = (): Step[] => [{ k: 'switch', p: DN, s: DN.len - STUB + 36, to: DB, park: DN.len - STUB + 50, line: 'swd_ok' }, { k: 'switch', p: DB, s: DB.len - STUB + 24, to: DA, park: DB.len - STUB + 34, line: 'sw2_ok' }]
const T: Record<string, Tpl> = {
  mail: { lv: 1, name: '郵便快車', job: 'mail', from: 'qz', to: 'sk', tip: '不停站，伸手接郵袋', moods: ['morning', 'mist', 'dawn'], make: (q, m) => ({ kinds: ['steam', 'tender', 'mail'], p: A, s: 128, steps: [st('sk', 205, 'cargo')], ev: [{ k: 'cross' }, ...[300, 540, 860, 1090, 1310].map(s => ({ k: 'bag', s: s + span(q, -22, 22), p: A }) as Evt), ...sky(m, { k: 'fog', a: 900, b: 1240, p: A }, { k: 'slick', a: 430, b: 540, p: A })], pay: 260, music: 'ride' }) },
  flat: { lv: 1, name: '平地普通車', job: 'pax', from: 'qz', to: 'sk', tip: '兩站接客，慢慢開', moods: ['morning', 'storm', 'mist'], make: (q, m) => ({ kinds: PAX, p: A, s: 128, steps: [st('xq', 118), st('sk', 128, 'off')], ev: [{ k: 'cow', n: 2, s: 292, p: A, sd: -1 }, { k: 'cross' }, { k: 'bend', a: 456, b: 638, v: 8.4, p: A }, { k: 'animal', kind: 'goat', n: span(q, 2, 4), s: span(q, 990, 1290), p: A }, ...sky(m, { k: 'fog', a: 880, b: 1200, p: A }, { k: 'slick', a: 470, b: 600, p: A })], pay: 240, music: 'ride' }) },
  back: { lv: 1, name: '回程普通車', job: 'pax', from: 'sk', to: 'qz', tip: '往平地開，兩站放客', moods: ['dusk', 'morning', 'storm'], make: (q, m) => { const x = stopAt('sk', DA); return { kinds: PAX, p: DA, s: x.stop, steps: [st('xq', 118, 'on', DA), st('qz', 118, 'off', DA)], ev: [{ k: 'cow', n: 3, s: 2690, p: DA }, { k: 'bend', a: 3390, b: 3570, v: 8.4, p: DA }, { k: 'cross', p: DA }, { k: 'animal', kind: 'goat', n: span(q, 2, 4), s: span(q, 2800, 3060), p: DA }, ...sky(m, { k: 'fog', a: 2700, b: 3000, p: DA }, { k: 'slick', a: 3390, b: 3500, p: DA })], pay: 240, music: 'home' } } },
  night: { lv: 1, name: '末班夜車', job: 'pax', from: 'sk', to: 'qz', tip: '看著車燈和燈火回家', moods: ['night'], make: q => { const x = stopAt('sk', DA); return { kinds: PAX, p: DA, s: x.stop, steps: [st('xq', 126, 'off', DA), st('qz', 126, 'off', DA)], ev: [{ k: 'bend', a: 3390, b: 3570, v: 8.4, p: DA }, { k: 'cross', p: DA }, { k: 'animal', kind: pick(q, ['goat', 'deer']), n: 2, s: span(q, 2760, 3060), p: DA }], pay: 280, music: 'home' } } },
  climb: { lv: 2, name: '上山普通車', job: 'pax', from: 'sk', to: 'ws', tip: '螺旋線爬坡，霧杉會車', moods: ['mist', 'morning', 'storm'], make: (q, m) => ({ kinds: PAX, p: A, s: 1563, steps: [{ k: 'pass', p: A, s: 2700, v: 5.5 }, st('ws', 310, 'meet')], ev: [{ k: 'animal', kind: 'deer', n: 2, s: span(q, 2380, 2560), p: A }, ...(q() < .5 ? [{ k: 'signal', s: 3010, p: A } as Evt] : []), ...sky(m, { k: 'fog', a: 1900, b: 2330, p: A }, { k: 'slick', a: 1790, b: 1990, p: A })], pay: 340, music: 'mist' }) },
  down: { lv: 2, name: '下山普通車', job: 'pax', from: 'ws', to: 'sk', tip: '一路下坡，煞車別燙壞', moods: ['dusk', 'morning', 'mist'], make: (q, m) => { const x = stopAt('ws', DA); return { kinds: PAX, p: DA, s: x.stop, steps: [{ k: 'pass', p: DA, s: 1300, v: 7 }, st('sk', 285, 'off', DA)], ev: [{ k: 'animal', kind: 'deer', n: 2, s: span(q, 1420, 1640), p: DA }, ...sky(m, { k: 'fog', a: 1700, b: 2100, p: DA }, { k: 'slick', a: 1900, b: 2100, p: DA })], pay: 330, music: 'ride' } } },
  lamp: { lv: 2, name: '夜行上山', job: 'pax', from: 'sk', to: 'ws', tip: '滿天星星陪你爬坡', moods: ['night'], make: q => ({ kinds: PAX, p: A, s: 1563, steps: [{ k: 'pass', p: A, s: 2700, v: 5.5 }, st('ws', 320, 'off')], ev: [{ k: 'animal', kind: 'deer', n: 3, s: span(q, 2150, 2560), p: A }], pay: 380, music: 'mist' }) },
  log: { lv: 3, name: '檜木專列', job: 'log', from: 'jk', to: 'ws', tip: '重車下山，過彎別讓木頭滾', moods: ['mist', 'dusk', 'storm'], make: (q, m) => { const x = stopAt('jk', DN); return { kinds: ['steam', 'tender', 'log1', 'log2', 'log3'], p: DN, s: x.stop, steps: [...zigDown(), st('ws', 330, 'cargo', DA)], ev: [{ k: 'animal', kind: 'deer', n: 2, s: span(q, 2440, 2560), p: DN }, ...sky(m, { k: 'fog', a: 2700, b: 3000, p: DN }, { k: 'slick', a: 2720, b: 2900, p: DN })], pay: 460, music: 'mist' } } },
  peak: { lv: 3, name: '雲海觀景列車', job: 'pax', from: 'jk', to: 'yd', tip: '載客上山看雲海', moods: ['dawn', 'dusk'], make: q => ({ kinds: PAX, p: C, s: 1155, steps: [{ k: 'pass', p: C, s: 2080, v: 7 }, st('yd', 295, 'off')], ev: [{ k: 'animal', kind: 'goat', n: 3, s: span(q, 2560, 2800), p: C }, ...(q() < .5 ? [{ k: 'rock', s: span(q, 2160, 2280), p: C } as Evt] : [])], pay: 430, music: 'dawn' }) },
  clear: { lv: 3, name: '除障列車', job: 'clear', from: 'sk', to: 'ws', tip: '鋸倒木、推落石，搶通山線', moods: ['mist', 'storm'], make: q => { const a = pick(q, [[1800, 2330, 2960], [1860, 2400, 3150], [2050, 2560, 3180]]), rock = span(q, 0, 2); return { kinds: ['steam', 'tender', 'work', 'coach'], p: A, s: 1563, steps: [st('ws', 520, 'cargo')], ev: a.map((s, i) => ({ k: i === rock ? 'rock' : 'tree', s: s + span(q, -15, 15), p: A }) as Evt), pay: 520, music: 'storm' } } },
}
/** 今天要堆哪幾個雪人、各是什麼造型 */
const snowmen = (q: R, id: string, n: number): Evt[] => { const L = FIGS.filter(f => f.id[0] === id && f.k !== 'train'), K: FigKind[] = ['man', 'hare', 'bear', 'dino']; while (L.length > n) L.splice(Math.floor(q() * L.length), 1); return L.map(f => ({ k: 'fig', id: f.id, p: DS, as: pick(q, K) })) }
Object.assign(T, {
  market: { lv: 2, name: '市集列車', job: 'market', from: 'qz', to: 'sk', tip: '', moods: ['morning', 'dusk'], make: () => ({ kinds: ['steam', 'tender', 'market', 'coach'], p: A, s: 128, steps: [st('xq', 125, 'stall'), st('sk', 135, 'stall')], ev: [{ k: 'cow', n: 2, s: 292, p: A, sd: -1 }, { k: 'cross' }, { k: 'bend', a: 456, b: 638, v: 8.4, p: A }], pay: 220, music: 'ride' }) },
  plow: { lv: 4, name: '除雪班', job: 'plow', from: 'yd', to: 'bl', tip: '', moods: ['snowsun', 'snow'], make: q => ({ kinds: ['plow', 'coach'], p: DS, s: 329, steps: [{ k: 'pass', p: DS, s: 700, v: 6 }, st('bl', 180, 'off', DS)], ev: [{ k: 'snow', a: 432, b: 636, d: .9 + q() * .4, p: DS }, { k: 'snow', a: 736, b: 1066, d: 1.1 + q() * .5, p: DS }, ...snowmen(q, 'a', 5)], pay: 480, music: 'dawn' }) },
  supply: { lv: 5, name: '山頂補給', job: 'plow', from: 'bl', to: 'cy', tip: '', moods: ['snowsun', 'alpine'], make: q => ({ kinds: ['plow', 'med', 'wood', 'coach'], p: DS, s: 1168, steps: [st('cy', 215, 'off', DS)], ev: [{ k: 'snow', a: 1212, b: 1318, d: 1 + q() * .3, p: DS }, { k: 'snow', a: 1348, b: 1612, d: 1.4 + q() * .3, p: DS }, { k: 'cornice', s: span(q, 1425, 1500), sd: 1, p: DS }, ...snowmen(q, 'b', 3)], pay: 560, music: 'mist' }) },
  fair: { lv: 5, name: '雪山市集', job: 'market', from: 'yd', to: 'bl', tip: '', moods: ['snowsun', 'alpenglow'], make: q => ({ kinds: ['plow', 'market', 'coach'], p: DS, s: 329, steps: [{ k: 'pass', p: DS, s: 700, v: 6 }, st('bl', 185, 'stall', DS)], ev: [{ k: 'snow', a: 432, b: 636, d: .9, p: DS }, { k: 'snow', a: 736, b: 1066, d: 1 + q() * .3, p: DS }, ...snowmen(q, 'a', 3)], pay: 430, music: 'dawn' }) },
} satisfies Record<string, Tpl>)
const POOL = [['mail', 'climb', 'flat', 'fair'], ['back', 'log', 'market', 'down', 'peak'], ['clear', 'night', 'lamp']], /** 雪山線開通以後，每天至少有一班在雪山上 */ SNOW = ['plow', 'fair', 'supply'], TIME: [number, number][] = [[6, 40], [12, 20], [18, 30]]
export const SLOT = ['早班', '午班', '末班']
export const levelOf = (stars: Record<string, number>) => stars.y2 ? 10 : stars.f1 ? 9 : stars.t2 ? 8 : stars.t1 ? 7 : stars.r1 ? 6 : stars.s3 ? 5 : stars.m4 ? 4 : stars.m3 ? 3 : stars.m2 ? 2 : 1
/** 看得到雲海的路線，雲頂在多高 */
export const CLOUD: Record<string, number> = { climb: 62, log: 84, down: 70 }
export const RAIN: Record<string, [number, number]> = { storm: [1, 1], mist: [.25, .5] }
/** 改版前（沒有雪山線和市集）的班表：舊存檔開到一半的那一趟要照這張找 */
const POOL0 = [['mail', 'climb', 'flat'], ['back', 'log', 'down', 'peak'], ['clear', 'night', 'lamp']]
const which = (n: number, i: number, lv: number, old = false) => { const p = (old ? POOL0 : POOL)[i].filter(id => T[id].lv <= lv), sn = old ? [] : SNOW.filter(id => T[id].lv <= lv); return sn.length && i === n % 3 ? sn[Math.floor(n / 3) % sn.length] : p[(n + i) % p.length] }
function trip(key: string, i: number, lv: number, id: string): Mission {
  if (id === 'lake') return { ...nightTrain(true), id:`d-${key}-${i}-${lv}`, intro:'d_lake', time:'23:56' }
  if (id === 'fog') return { ...fogLine(), id:`d-${key}-${i}-${lv}`, intro:'d_fog', time:'06:25' }
  if (id === 'longwood') return { ...timberLine(true), id:`d-${key}-${i}-${lv}`, intro:'d_longwood', time:'12:35' }
  if (id === 'timber') return { ...timberLine(false), id: `d-${key}-${i}-${lv}`, intro:'d_timber', name:'運木班', time:'12:25', look:Math.floor(dayNum(key)/7)%2 ? 'maple':'sakura' }
  if (id === 'rescue') return { ...recovery(false), id: `d-${key}-${i}-${lv}`, intro: 'd_rescue', name: '救援班', time: '12:40' }
  const n = dayNum(key), q = rng(hash(key + '#' + i)); for (let k = 0; k < 3; k++) q(); const t = T[id], mood = pick(q, t.moods), m = t.make(q, mood), [rain, wet] = RAIN[mood] ?? [0, 0], name = (x: string) => STATIONS.find(s => s.id === x)!.name
  return { id: `d-${key}-${i}-${lv}`, name: t.name, sub: `${name(t.from)} → ${name(t.to)}`, mood, rain, wet, sea: id === 'peak', look: m.p === DS ? 'snow' : id === 'peak' ? 'sea' : lookFor(n, i, !!CLOUD[id]), intro: `d_${id}`, job: t.job, to: t.to, time: `${pad(TIME[i][0])}:${pad(TIME[i][1] + span(q, 0, 28))}`, ...m, ev: m.ev.filter(e => e.k !== 'fog') /* 每天的景色要看得清楚，不放濃霧 */ }
}
/** 某一天的三班車 */
// 開通運木線後，每天仍有雪班。午班七天七種，週次改變短木線的季節。
const week = [
  ['fair','timber','lamp'], ['climb','supply','night'], ['plow','market','clear'],
  ['mail','fair','lamp'], ['supply','rescue','night'], ['flat','plow','clear'],
  ['fair','log','night']
]
export function timetable(key: string, lv: number, old = false): Mission[] {
  const n = dayNum(key)
  if (!old && lv >= 7) {
    return week[n % 7].map((tag,i)=>{
      const id=lv>=10 && tag==='night' && n%7===4 ? 'lake' : tag==='flat' && i===0 && lv>=9 ? 'fog' : tag==='log' && lv>=8 ? 'longwood' : tag
      const m=trip(key,i,lv,id)
      if(i===0 && m.p!==DS && m.look==='snow') m.look=n%2 ? 'sakura':'maple'
      return m
    })
  }
  const I = POOL.map((_, i) => which(n, i, lv, old)); /* 雪山班剛好和別的時段一樣時，那個時段換下一種 */ I.forEach((id, i) => { if (i !== n % 3 && I.indexOf(id) !== I.lastIndexOf(id)) { const p = POOL[i].filter(q => T[q].lv <= lv); I[i] = p[(p.indexOf(id) + 1) % p.length] } }); if (!old && lv >= 6 && n % 3 !== 1) I[1] = 'rescue'; const L = I.map((id, i) => trip(key, i, lv, id)); /* 同一天的早班和午班不要一樣 */ if (L[0].look === L[1].look && L[0].p !== DS) L[0].look = lookFor(n, 0, false); return L
}
/** 今天（或指定那天）這位司機的三班車；首頁和班次頁都問這裡 */
export const tableOf = (S: Pick<Save, 'today' | 'stars'>, k = dayKey()) => S.today.k === k ? timetable(k, S.today.lv, S.today.old) : timetable(k, levelOf(S.stars))
export const tipOf = (m: Mission) => T[m.intro.slice(2)]?.tip ?? ''
/** 開到一半的班次：存檔記了是哪一種（tp）就照它找；沒記的是改版前的存檔，照舊班表找，不會接到另一趟車 */
export function dailyById(id: string, tp?: string) { const r = /^d-(\d{4}-\d\d-\d\d)-(\d)-(10|\d)$/.exec(id); if (!r) return null; const i = +r[2], lv = +r[3], w = tp ?? which(dayNum(r[1]), i, lv, true), m = timetable(r[1], lv)[i]; return m?.intro === 'd_' + w ? m : m && (T[w] || w === 'rescue' || w === 'timber' || w === 'longwood' || w === 'fog' || w === 'lake') ? trip(r[1], i, lv, w) : null }
void B
