import { clamp, lerp } from '../core/g'
import type { Kind } from './actor'
export const SAVE = 'rex-rising-v1'
/** 家族：這一窩的名字與長大程度；長大離巢的孩子留在 grown */
export type Fam = { gen: number; age: number; names: string[]; grown: { n: string; a: string }[] }
export type HuntSave = { n: number; days: number; last: string; log: Record<string, number>; best: Record<string, { c: number; t: number }>; terr: Record<string, number>; relic: Record<string, number>; amber: number; seen: string[]; fam: Fam; push: number; /** 剛贏回來、還沒在巢邊亮相的戰利品 */ nw: string[]; /** 故事戰利品補發過了 */ st: number; /** 上次看圖鑑時有幾種、上次看家族時的階段：用來決定要不要亮點 */ sd: number; sf: number; cur?: { s: any; seg: number; t: number; f: any; d: number[] } | null }
export type Save = { cp: number; done: boolean; /** 已經破殼：首頁放自己的小龍，不再重看破殼 */ hatched: boolean; best: number; vm: number; vs: number; vv: number; q?: string; h: HuntSave }
const NAMES = ['小岩', '阿焰', '栗子', '雷雷', '灰灰', '松果', '夜夜', '阿蕨', '泥巴', '小吼', '雲朵', '石頭', '辣辣', '米米', '阿浪', '星星']
const names = (gen: number) => [NAMES[(gen * 2 - 2) % NAMES.length], NAMES[(gen * 2 - 1) % NAMES.length]]
const fresh = (): HuntSave => ({ n: 0, days: 0, last: '', log: {}, best: {}, terr: {}, relic: {}, amber: 0, seen: [], fam: { gen: 1, age: 0, names: names(1), grown: [] }, push: 0, nw: [], st: 1, sd: 0, sf: 10 })
export const save: Save = { cp: 0, done: false, hatched: false, best: 0, vm: 0.8, vs: 1, vv: 1, h: fresh() }
/** 故事裡每贏一關帶回巢邊的東西 */
export const LOOT: Record<number, string> = { 3: 'feather', 4: 'ribs', 5: 'claw', 6: 'horn', 7: 'club', 8: 'tooth' }
export const win = (k: string) => { save.h.relic[k] = (save.h.relic[k] ?? 0) + 1; save.h.nw.push(k) }
/** 舊版存檔只有前幾個欄位：缺的補預設值，故事進度、最佳時間、音量、畫質原樣保留；已經見過的恐龍依進度補進圖鑑 */
export const loadSave = () => {
  let d: any = {}; try { d = JSON.parse(localStorage.getItem(SAVE) ?? '{}') ?? {} } catch { /* 壞檔就當新玩家 */ } if (typeof d !== 'object') d = {}
  const { h, ...o } = d; Object.assign(save, o); save.hatched = !!save.hatched || save.cp > 0 || save.done; save.h = { ...fresh(), ...(h && typeof h === 'object' ? h : {}) }; save.h.fam = { ...fresh().fam, ...(save.h.fam ?? {}) }
  const c = save.done ? 9 : save.cp; if (!Array.isArray(save.h.nw)) save.h.nw = []; /* 以前的故事沒有給戰利品：過了幾關就補幾個 */ if (h && !h.st || !h) for (const i in LOOT) if (+i < c) save.h.relic[LOOT[i]] = (save.h.relic[LOOT[i]] ?? 0) + 1
  for (const [k, at] of [['rex', 0], ['raptor', 1], ['edmonto', 2], ['trike', 5], ['anky', 8]] as const) if ((c >= at && (save.cp > 0 || save.done)) && !save.h.seen.includes(k)) save.h.seen.push(k)
}
export const putSave = () => { try { localStorage.setItem(SAVE, JSON.stringify(save)) } catch { /* 無痕模式 */ } }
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
/** 長大；回傳這次發生的事 */
export function growUp(k: number, area: string): { form?: string; left?: string[] } {
  const F = save.h.fam, a = formOf(F.age).i; F.age += k; if (F.age >= LEAVE) { const left = [...F.names]; for (const n of left) F.grown.push({ n, a: area }); if (F.grown.length > 24) F.grown.splice(0, F.grown.length - 24); F.gen++; F.age = 0; F.names = names(F.gen); return { left } } const b = formOf(F.age); return b.i !== a ? { form: b.f.name } : {}
}
