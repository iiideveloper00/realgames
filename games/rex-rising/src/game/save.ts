import { clamp, lerp } from '../core/g'
import type { Kind } from './actor'
export const SAVE = 'rex-rising-v1'
/** 家族：這一窩的名字與長大程度；長大離巢的孩子留在 grown */
export type Fam = { gen: number; age: number; names: string[]; grown: { n: string; a: string; /** 成家的程度 0–3：在牠那一區打過幾次獵；1 有巢，2、3 是孵出來的孩子 */ k?: number }[] }
export type HuntSave = { n: number; days: number; last: string; log: Record<string, number>; best: Record<string, { c: number; t: number }>; terr: Record<string, number>; relic: Record<string, number>; amber: number; seen: string[]; fam: Fam; push: number; /** 剛贏回來、還沒在巢邊亮相的戰利品 */ nw: string[]; /** 故事戰利品補發過了 */ st: number; /** 上次看圖鑑時有幾種、上次看家族時的階段：用來決定要不要亮點 */ sd: number; sf: number; cur?: { s: any; seg: number; t: number; f: any; d: number[] } | null; /** 今天的題目：第一次看到就固定，當天走過大河也不換題 */ today?: any }
export type Save = { cp: number; done: boolean; /** 已經破殼：首頁放自己的小龍，不再重看破殼 */ hatched: boolean; best: number; vm: number; vs: number; vv: number; q?: string; /** 省電：30 格 */ eco?: boolean; /** 走完大遷徙 */ far?: boolean; /** 第幾次寫入（時間戳）：分得出哪一份比較新 */ rv?: number; /** 從頭玩起的故事累計幾秒；中途離開接著算。舊存檔沒有，就不拿來比最佳時間 */ el?: number; /** 已經照著做過的操作：沒做過的才一直示範 */ tut?: Record<string, number>; h: HuntSave }
const NAMES = ['小岩', '阿焰', '栗子', '雷雷', '灰灰', '松果', '夜夜', '阿蕨', '泥巴', '小吼', '雲朵', '石頭', '辣辣', '米米', '阿浪', '星星']
const names = (gen: number) => [NAMES[(gen * 2 - 2) % NAMES.length], NAMES[(gen * 2 - 1) % NAMES.length]]
const fresh = (): HuntSave => ({ n: 0, days: 0, last: '', log: {}, best: {}, terr: {}, relic: {}, amber: 0, seen: [], fam: { gen: 1, age: 0, names: names(1), grown: [] }, push: 0, nw: [], st: 1, sd: 0, sf: 10 })
export const save: Save = { cp: 0, done: false, hatched: false, best: 0, vm: 0.8, vs: 1, vv: 1, h: fresh() }
/** 故事裡每贏一關帶回巢邊的東西 */
export const LOOT: Record<number, string> = { 3: 'feather', 4: 'ribs', 5: 'claw', 6: 'horn', 7: 'club', 8: 'tooth', 10: 'scute' }
export const win = (k: string) => { save.h.relic[k] = (save.h.relic[k] ?? 0) + 1; save.h.nw.push(k) }
/** 舊版存檔只有前幾個欄位：缺的補預設值，故事進度、最佳時間、音量、畫質原樣保留；已經見過的恐龍依進度補進圖鑑 */
export const loadSave = () => {
  let d: any = {}; try { raw = localStorage.getItem(SAVE); d = parse(raw) ?? {}; const b = raw === null ? null : parse(localStorage.getItem(BAK)); /* 比備份還舊：被一個早就開著的舊版分頁寫回去了。以備份為準，舊分頁裡多玩的也算進來 */ if (b && (+b.rv || 0) > (+d.rv || 0)) d = join(b, d) } catch { /* 壞檔就當新玩家 */ }
  const { h, ...o } = d; Object.assign(save, o); if (!save.tut || typeof save.tut !== 'object') save.tut = {}; save.cp = clamp(Math.floor(+save.cp) || 0, 0, 13); save.hatched = !!save.hatched || save.cp > 0 || save.done; save.h = { ...fresh(), ...(h && typeof h === 'object' ? h : {}) }; save.h.fam = { ...fresh().fam, ...(save.h.fam ?? {}) }
  const c = save.done ? 9 : save.cp; if (!Array.isArray(save.h.nw)) save.h.nw = []; /* 以前的故事沒有給戰利品：過了幾關就補幾個 */ if (h && !h.st || !h) for (const i in LOOT) if (+i < c) save.h.relic[LOOT[i]] = (save.h.relic[LOOT[i]] ?? 0) + 1
  for (const [k, at] of [['rex', 0], ['raptor', 1], ['edmonto', 2], ['trike', 5], ['anky', 8]] as const) if ((c >= at && (save.cp > 0 || save.done)) && !save.h.seen.includes(k)) save.h.seen.push(k)
}
/** 同一份存檔的備份：舊版的分頁不認得這一份，蓋不到 */ const BAK = SAVE + '-b'
/** 上次讀到或寫下的內容。現在存著的不是這一份，就是別的分頁寫過了 */ let raw: string | null = null
const parse = (s: string | null): any => { try { const d = JSON.parse(s ?? 'null'); return d && typeof d === 'object' && !Array.isArray(d) ? d : null } catch { return null } }
/** 兩份進度合成一份：以 a 為準，b 玩得比較多的地方補上來，誰都不會被吃掉 */
const join = (a: any, b: any): any => {
  const o = (x: any) => x && typeof x === 'object' ? x : {}, n = (x: any) => +x || 0, top = (x: any, y: any) => { const r = { ...o(x) }; for (const k in o(y)) r[k] = Math.max(n(r[k]), n(y[k])); return r }, r = { ...a, cp: Math.max(n(a.cp), n(b.cp)), tut: top(a.tut, b.tut) }
  for (const k of ['done', 'hatched', 'far']) if (a[k] || b[k]) r[k] = true; if (n(b.best) && (!n(a.best) || b.best < a.best)) r.best = b.best; if (!b.h) return r; if (!a.h) { r.h = b.h; return r }
  const p = a.h, q = b.h, h: any = r.h = { ...p, log: top(p.log, q.log), terr: top(p.terr, q.terr), relic: top(p.relic, q.relic), best: { ...o(p.best) }, seen: [...new Set([...(p.seen ?? []), ...(q.seen ?? [])])] }; for (const k of ['n', 'days', 'amber', 'push']) h[k] = Math.max(n(p[k]), n(q[k])); if (String(q.last ?? '') > String(p.last ?? '')) h.last = q.last
  for (const k in o(q.best)) { const x = h.best[k], y = q.best[k]; if (y && (!x || y.c > x.c || y.c === x.c && y.t < x.t)) h.best[k] = y } const F = (x: any) => n(x?.gen) * 100 + n(x?.age); if (F(q.fam) > F(p.fam)) h.fam = q.fam
  /* 那邊打到一半的狩獵也留著；這邊已經打完的那一場不撿回來 */ const c = q.cur?.s; if (!p.cur && c && !(!c.free && c.day in h.log) && n(q.n) >= n(p.n)) h.cur = q.cur; return r
}
/** 別的分頁寫過存檔：把那邊多玩的併進來。回傳有沒有變 */
export const sync = () => { let s: string | null = null; try { s = localStorage.getItem(SAVE) } catch { return false } if (s === null || s === raw) return false; raw = s; const d = parse(s); if (!d) return false; const h = save.h; Object.assign(save, join(save, d)); /* 狩獵中拿著的是同一個物件，不能換掉 */ save.h = Object.assign(h, save.h); return true }
/** 存檔寫不進去（空間滿了或無痕模式） */
export let unsaved = false
export const putSave = () => { sync(); save.rv = Math.max(Date.now(), (save.rv ?? 0) + 1); const d = JSON.stringify(save), put = () => { localStorage.setItem(SAVE, d); raw = d; unsaved = false; try { localStorage.setItem(BAK, d) } catch { /* 備份放不下沒關係 */ } }; try { put() } catch { /* 同一個網站的其他遊戲也用這份空間：先丟掉首頁那張縮圖，把位置讓給進度 */ try { localStorage.removeItem('rex-rising-bg'); localStorage.removeItem(BAK); put() } catch { unsaved = true } } }
export const meet = (k: string) => { if (save.h.seen.includes(k)) return false; save.h.seen.push(k); putSave(); return true }
/** 孩子的四個階段；每次狩獵長一點，當天第一次長兩點 */
export const FORMS: { at: number; name: string; kind: Kind; s0: number; s1: number; can: string }[] = [
  { at: 0, name: '雛龍', kind: 'baby', s0: 0.125, s1: 0.165, can: '會躲在草叢裡埋伏' },
  { at: 3, name: '幼龍', kind: 'juv', s0: 0.25, s1: 0.33, can: '跑得比誰都快，會幫忙咬' },
  { at: 6, name: '少年', kind: 'juv', s0: 0.42, s1: 0.52, can: '跟你並肩衝鋒' },
  { at: 9, name: '亞成年', kind: 'rex', s0: 0.62, s1: 0.74, can: '快要能獨當一面' },
]
export const LEAVE = 12
export const formOf = (age: number) => { let i = 0; while (i < 3 && age >= FORMS[i + 1].at) i++; const f = FORMS[i], n = FORMS[i + 1]?.at ?? LEAVE; return { i, f, S: lerp(f.s0, f.s1, clamp((age - f.at) / (n - f.at))), next: n - age, nextName: FORMS[i + 1]?.name ?? '離巢自立' } }
/** 走過河以後，南邊才是自己的地盤 */
export const southOpen = () => !!save.far || save.cp >= 11
/** 離巢的孩子今天誰回來看你：每天換一個 */
export const visitor = () => { const l = save.h.fam.grown; return save.far && l.length ? l[Math.floor(Date.now() / 864e5) % l.length] : null }
/** 長大；回傳這次發生的事 */
export function growUp(k: number, area: string): { form?: string; left?: string[] } {
  const F = save.h.fam, a = formOf(F.age).i; F.age += k; if (F.age >= LEAVE) { const left = [...F.names]; for (const n of left) F.grown.push({ n, a: area }); if (F.grown.length > 24) F.grown.splice(0, F.grown.length - 24); F.gen++; F.age = 0; F.names = names(F.gen); return { left } } const b = formOf(F.age); return b.i !== a ? { form: b.f.name } : {}
}
