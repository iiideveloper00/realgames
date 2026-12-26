import type { Assist } from '../heli/flight'
import { rng } from './math'
export type UpKey = 'fuel' | 'winch' | 'light' | 'stab'
export type FacKey = 'radar' | 'fuel' | 'med' | 'shop' | 'dorm' | 'hangar' | 'mast' | 'pier'
/** 救援名冊的一筆 */
export interface LogRow { n: string; r: string; w: string; d: string }
/** 某一天的出勤成績：s 分數、g 完成幾個條件、n 救了幾人、t 秒數 */
export interface DayRec { s: number; g: number; n: number; t: number }
/** 每日出勤飛到一半：哪一天、做完幾件、當時的狀態。關掉 App 也能接著飛 */
export interface Resume { key: string; n: number; s: any }
export interface Save {
  v: number; money: number; up: Record<UpKey, number>; done: Record<string, { stars: number; best: number }>; assist: Assist; quality: 'auto' | 0 | 1 | 2; sfx: number; music: number; voice: number; vib: boolean; sens: number; tut: boolean; /** 自動畫質上次停在第幾段 */ auto: number
  /** 救過的人（最新在後，最多留 400 筆）與總人數 */ log: LogRow[]; saved: number
  fac: Partial<Record<FacKey, 1>>; daily: Record<string, DayRec>; dbest: number; patrol: { best: number; n: number }; stat: { flights: number; hoists: number; smooth: number; ops: number; fires: number; patients: number }; tips: Record<string, number>; mile: number; skin: number; resume: Resume | null
}
const K = 'heli-rescue-v1'
const def = (): Save => ({ v: 2, money: 0, up: { fuel: 0, winch: 0, light: 0, stab: 0 }, done: {}, assist: 0, quality: 'auto', sfx: 0.9, music: 0.6, voice: 0.9, vib: true, sens: 1, tut: false, auto: 0, log: [], saved: 0, fac: {}, daily: {}, dbest: 0, patrol: { best: 0, n: 0 }, stat: { flights: 0, hoists: 0, smooth: 0, ops: 0, fires: 0, patients: 0 }, tips: {}, mile: 0, skin: 0, resume: null })
export let save: Save = def()
export function load() { try { const s = JSON.parse(localStorage.getItem(K) || 'null'); if (s) save = upgrade(s) } catch { /* 存檔損壞就重新開始 */ } }
/** 第一階段的存檔沒有版本號：經費、改裝、星等原樣保留，並把已完成任務救過的人補進名冊 */
export function upgrade(s: any): Save {
  const d = def(), o: Save = { ...d, ...s, up: { ...d.up, ...s.up }, done: { ...s.done }, fac: { ...s.fac }, daily: { ...s.daily }, patrol: { ...d.patrol, ...s.patrol }, stat: { ...d.stat, ...s.stat }, tips: { ...s.tips }, log: Array.isArray(s.log) ? s.log : [] }
  if (!s.v) { const add = (id: string, w: string, roles: string[]) => { if (o.done[id]) roles.forEach((r, i) => o.log.push({ n: person(w.length * 97 + i * 13 + id.charCodeAt(1)), r, w, d: '' })) }; add('m2', '沉船角礁區', ['船長', '輪機員', '甲板員']); add('m3', '外海搜索區', ['二副', '水手']); add('m4', '颱風暴風圈', ['輪機長', '二管輪', '水手長', '廚師', '實習生', '大副', '船長']); o.saved = o.log.length; o.stat.hoists = o.saved; o.stat.smooth = Math.round(o.saved / 2); o.stat.flights = Object.keys(o.done).length }
  o.v = 2; return o
}
export function store() { try { localStorage.setItem(K, JSON.stringify(save)) } catch { /* 無痕模式 */ } }
export function wipe() { const { assist, quality, sfx, music, voice, vib, sens, auto } = save; save = { ...def(), assist, quality, sfx, music, voice, vib, sens, auto }; store() }
export const UPS: Record<UpKey, { name: string; desc: string[]; cost: number[] }> = {
  fuel: { name: '副油箱', desc: ['標準油箱', '航程多 25%', '航程多 50%', '航程多 80%'], cost: [300, 600, 1000] },
  winch: { name: '絞車', desc: ['每秒 3 公尺', '收放更快、擺盪較小', '可一次吊兩個人', '最快速、強力減擺'], cost: [350, 700, 1100] },
  light: { name: '探照燈', desc: ['標準光束', '更亮更遠', '光圈加寬、熱像更遠', '氙氣大燈'], cost: [250, 500, 900] },
  stab: { name: '飛行穩定系統', desc: ['標準', '陣風影響減 17%', '陣風影響減 34%', '陣風影響減一半'], cost: [400, 800, 1200] },
}
/** 基地設施：救過的人越多、能蓋的越多，蓋了就真的出現在島上 */
export const FACS: { k: FacKey; name: string; need: number; cost: number; text: string }[] = [
  { k: 'radar', name: '雷達站', need: 3, cost: 300, text: '遠 35% 就能發現落海的人' }, { k: 'fuel', name: '油料庫', need: 8, cost: 500, text: '每趟出勤多 12% 油料' }, { k: 'med', name: '醫護站', need: 15, cost: 700, text: '失溫時間更長，病患更能撐' }, { k: 'shop', name: '維修工廠', need: 24, cost: 900, text: '機身碰撞損傷少 25%' },
  { k: 'dorm', name: '機組宿舍', need: 35, cost: 1100, text: '救生員受傷少 30%' }, { k: 'mast', name: '通訊塔', need: 48, cost: 1300, text: '每日出勤經費多 25%' }, { k: 'hangar', name: '第二機棚', need: 64, cost: 1600, text: '開放兩種機身塗裝' }, { k: 'pier', name: '感謝碼頭', need: 85, cost: 2000, text: '獲救的漁船會回來停靠' },
]
export const hasFac = (k: FacKey) => !!save.fac[k]
/** 機組經驗：吊得多、吊得穩、送得多，就會慢慢變熟練（0–5 級） */
export const CREW = { diver: { name: '救生員', by: () => save.stat.hoists, step: [4, 12, 28, 55, 100], unit: '次吊掛', text: '每級扣掛快 5%' }, winch: { name: '機工長', by: () => save.stat.smooth, step: [3, 10, 24, 48, 90], unit: '次平穩吊掛', text: '每級吊索更穩' }, medic: { name: '醫官', by: () => save.stat.patients, step: [1, 3, 7, 14, 25], unit: '位病患送達', text: '每級病患耐受多 4%' } }
export const crewLevel = (k: keyof typeof CREW) => { const v = CREW[k].by(); return CREW[k].step.filter((s) => v >= s).length }
const SUR = '陳林黃張李王吳劉蔡楊許鄭謝郭洪邱曾廖賴徐周葉蘇莊江何蕭羅高簡', G1 = ['志明', '淑芬', '俊傑', '雅婷', '建宏', '怡君', '家豪', '美玲', '承恩', '詩涵', '冠宇', '佳穎', '宗翰', '欣怡', '柏翰', '雅雯', '信宏', '惠雯', '國華', '秀英', '文雄', '麗華', '阿水', '春生', '明德', '玉珍', '子軒', '宜庭', '品睿', '若瑄']
/** 固定種子的人名，同一個人永遠同名 */
export const person = (seed: number) => { const r = rng(seed * 7919 + 13); return SUR[Math.floor(r() * SUR.length)] + G1[Math.floor(r() * G1.length)] }
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
/** 把這一趟救到的人寫進名冊 */
export function logRescue(L: { r: string; w: string }[], place: string) { const d = dayKey(); for (const x of L) { save.saved++; save.log.push({ n: person(save.saved * 31 + d.length + new Date().getDate()), r: x.r, w: x.w || place, d }) } if (save.log.length > 400) save.log.splice(0, save.log.length - 400); store() }
