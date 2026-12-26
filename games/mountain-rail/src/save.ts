/** 自動存檔。鍵名沿用第一階段，舊存檔讀進來時補上新欄位。 */
export type Up = { loco: number, coach: number, boiler: number, brake: number, sand: number, view: number, diesel: number }
export type Save = { v: number, cash: number, stars: Record<string, number>, best: Record<string, number>, up: Up, ck: { m: string, i: number, t: number, cash: number, sc: number[], /** 已經先放進口袋的 */ paid?: number } | null, set: { music: number, sfx: number, voice: number, /** 暫停頁的總音量 */ vol: number, q: number, cam: number, /** 自動降到第幾級、哪一天量的 */ qa?: { s: number, k: string } }, tut: boolean, runs: number, km: number, useDiesel: boolean,
  /** 第二階段：小鎮、每日班次（日期 → 三班的星數）、收藏、塗裝、汽笛、今天的等級 */
  town: Record<string, number>, days: Record<string, number[]>, got: string[], /** 最近每趟大概賺多少 */ pay: number, paint: string, horn: string, today: { k: string, lv: number },
  /** 已經教過、會一直亮著的操作 */ seen: string[], /** 第一次開車是哪一天（天數） */ d0: number, /** 上一批乘客：會坐在首頁那列車的窗邊 */ pax: number[] }
const K = 'mountain-rail-v1', D = (): Save => ({ v: 2, cash: 0, stars: {}, best: {}, up: { loco: 0, coach: 0, boiler: 0, brake: 0, sand: 0, view: 0, diesel: 0 }, ck: null, set: { music: .7, sfx: .9, voice: 1, vol: 1, q: -1, cam: 2 }, tut: false, runs: 0, km: 0, useDiesel: false, town: {}, days: {}, got: [], pay: 0, paint: 'green', horn: 'three', today: { k: '', lv: 0 }, seen: [], d0: 0, pax: [] })
export function upgrade(s: Partial<Save> | null): Save {
  const d = D(); if (!s || typeof s !== 'object') return d; const o: Save = { ...d, ...s, up: { ...d.up, ...s.up }, set: { ...d.set, ...s.set }, stars: { ...s.stars }, best: { ...s.best }, town: { ...s.town }, days: { ...s.days }, got: [...(s.got ?? [])], seen: [...(s.seen ?? [])], pax: [...(s.pax ?? [])], d0: s.d0 || (s.stars?.m1 ? 1 : 0), today: { ...d.today, ...s.today } }
  if (!(s.v! >= 2)) { const t = { m1: 'sk', m2: 'ws', m3: 'yd', m4: 'yd' } as Record<string, string>; for (const k in t) if (o.stars[k]) o.town[t[k]] = (o.town[t[k]] ?? 0) + 1 + o.stars[k]; o.v = 2 } return o
}
export function load(): Save { try { return upgrade(JSON.parse(localStorage.getItem(K) ?? 'null')) } catch { return D() /* 損壞的存檔就重來 */ } }
export function store(s: Save) { try { localStorage.setItem(K, JSON.stringify(s)) } catch { /* 無痕模式 */ } }
export const wipe = () => { try { localStorage.removeItem(K) } catch { /* */ } }
/** 小鎮等級 0–5 */
export const LV = [2, 6, 12, 20, 30], townLv = (n: number) => LV.filter(q => n >= q).length
