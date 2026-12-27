/** 自動存檔。鍵名沿用第一階段，舊存檔讀進來時補上新欄位。 */
export type Up = { loco: number, coach: number, boiler: number, brake: number, sand: number, view: number, diesel: number, /** 雪犁號的葉輪 */ rotor: number }
export type Save = { v: number, cash: number, stars: Record<string, number>, best: Record<string, number>, up: Up, ck: { m: string, i: number, t: number, cash: number, sc: number[], /** 已經先放進口袋的 */ paid?: number, /** 每日班次是哪一種 */ tp?: string, /** 這一趟已經堆好的雪人 */ figs?: string[], /** 這一步裡清到第幾公尺的倒木、每棵鋸得多好 */ at?: number, clr?: number[], /** 不在車站上存的：從第幾公尺、多快接著開（雪崩前後） */ pos?: number, vel?: number, /** 市集：招呼到幾位、來了幾位、擺過幾站 */ guests?: number[], vends?: number } | null, set: { music: number, sfx: number, voice: number, /** 暫停頁的總音量 */ vol: number, q: number, cam: number, /** 自動降到第幾級、哪一天量的 */ qa?: { s: number, k: string, /** 鎖 30 格 */ h?: number }, /** 省電 */ eco?: boolean }, tut: boolean, runs: number, km: number, useDiesel: boolean,
  /** 第二階段：小鎮、每日班次（日期 → 三班的星數）、收藏、塗裝、汽笛、今天的等級 */
  town: Record<string, number>, days: Record<string, number[]>, got: string[], /** 最近每趟大概賺多少 */ pay: number, paint: string, horn: string, today: { k: string, lv: number, /** 今天的班表是改版前排的：照舊的走到換日 */ old?: boolean },
  /** 已經教過、會一直亮著的操作 */ seen: string[], /** 第一次開車是哪一天（天數） */ d0: number, /** 上一批乘客：會坐在首頁那列車的窗邊 */ pax: number[], /** 噴雪做好的雪人，永遠站在那裡 */ figs: string[] }
const K = 'mountain-rail-v1', D = (): Save => ({ v: 2, cash: 0, stars: {}, best: {}, up: { loco: 0, coach: 0, boiler: 0, brake: 0, sand: 0, view: 0, diesel: 0, rotor: 0 }, ck: null, set: { music: .7, sfx: .9, voice: 1, vol: 1, q: -1, cam: 2 }, tut: false, runs: 0, km: 0, useDiesel: false, town: {}, days: {}, got: [], pay: 0, paint: 'green', horn: 'three', today: { k: '', lv: 0 }, seen: [], d0: 0, pax: [], figs: [] })
export function upgrade(s: Partial<Save> | null): Save {
  const d = D(); if (!s || typeof s !== 'object') return d; const o: Save = { ...d, ...s, up: { ...d.up, ...s.up }, set: { ...d.set, ...s.set }, stars: { ...s.stars }, best: { ...s.best }, town: { ...s.town }, days: { ...s.days }, got: [...(s.got ?? [])], seen: [...(s.seen ?? [])], pax: [...(s.pax ?? [])], figs: [...(s.figs ?? [])], d0: s.d0 || (s.stars?.m1 ? 1 : 0), today: { ...d.today, ...s.today } }
  /* 改版前的存檔（還沒有葉輪）當天已經排好班：那張班表留到明天，星星才不會跑到別班車上 */ if (s.today?.k && (s.up as Partial<Up> | undefined)?.rotor === undefined) o.today.old = true
  if (!(s.v! >= 2)) { const t = { m1: 'sk', m2: 'ws', m3: 'yd', m4: 'yd' } as Record<string, string>; for (const k in t) if (o.stars[k]) o.town[t[k]] = (o.town[t[k]] ?? 0) + 1 + o.stars[k]; o.v = 2 } return o
}
const B = K + '-b', top = (a: Record<string, number>, b: Record<string, number>) => { for (const k in b) a[k] = Math.max(a[k] ?? 0, b[k]) }, both = (a: string[], b: string[]) => [...new Set([...a, ...b])], same = (x: unknown, y: unknown) => JSON.stringify(x ?? null) === JSON.stringify(y ?? null)
/** 兩份存檔併成一份，寫回 a。a：自己手上的；b：剛讀到、別的分頁寫的；c：兩邊還一樣時的樣子（null＝b 是改版前的分頁整份蓋回來的，沒有共同的起點）。
 *  進度（星星、紀錄、小鎮、升級、收藏、教過的）只會變多。錢把兩邊各自賺的和花的都算進去。
 *  其他（開到一半的那一趟、設定、塗裝、乘客）誰動過就照誰的；自己沒動過就留著對方剛存的，不會拿手上的舊資料蓋掉 */
export function merge(a: Save, b: Save, c: Save | null = null) {
  if (c) {
    for (const k of ['cash', 'runs', 'km'] as const) a[k] = Math.max(0, b[k] + a[k] - c[k])
    // 對方有新的續玩時，這頁的結算不能清掉它。未改動時保留原參照，讓本趟能正常結算。
    if ((!a.ck || same(a.ck, c.ck)) && !same(b.ck, c.ck)) a.ck = b.ck
    for (const k of ['pay', 'paint', 'horn', 'useDiesel', 'pax'] as const) if (same(a[k], c[k])) Object.assign(a, { [k]: b[k] })
    const S = a.set as Record<string, unknown>, T = b.set as Record<string, unknown>, U = c.set as Record<string, unknown>; for (const k of new Set([...Object.keys(S), ...Object.keys(T)])) if (same(S[k], U[k])) S[k] = T[k]
  } else {
    /* 舊分頁不知道這邊買過什麼：這邊比較新就照這邊的錢，不會把花掉的退回來；沒買過東西就留多的 */ const n = (q: Save) => Object.values(q.up).reduce((x, y) => x + y, 0) + q.got.length
    if (n(a) <= n(b)) a.cash = Math.max(a.cash, b.cash); a.runs = Math.max(a.runs, b.runs); a.km = Math.max(a.km, b.km)
  }
  /* 同一天、兩邊排的班表卻不一樣（一邊是改版前排的，或那天的等級不同）：星星是照第幾班記的，併起來會跑到別班車上。那一天只留一邊——有共同起點時照先存進去的，舊分頁蓋回來的就照自己的 */
  const x = a.today, y = b.today, odd = x.k && x.k === y.k && (x.lv !== y.lv || !x.old !== !y.old) ? x.k : ''; if (odd && c) { a.today = { ...y }; a.days[odd] = [...(b.days[odd] ?? [])]; if (!b.days[odd]) delete a.days[odd] } else if (y.k > x.k) a.today = { ...y }
  for (const d in b.days) if (d !== odd) a.days[d] = [0, 1, 2].map(i => Math.max(a.days[d]?.[i] ?? 0, b.days[d][i] ?? 0))
  for (const k of ['stars', 'best', 'town', 'up'] as const) top(a[k], b[k]); a.got = both(a.got, b.got); a.seen = both(a.seen, b.seen); a.figs = both(a.figs, b.figs)
  a.tut ||= b.tut; a.d0 = a.d0 && b.d0 ? Math.min(a.d0, b.d0) : a.d0 || b.d0; return a
}
/** 這個分頁上次讀到或寫進去的樣子：對不上，就是別的分頁也開著這個遊戲 */ let last: string | null = null
/** 存不進去（空間滿了、無痕模式）時叫一次 */ export const trouble = { on: () => { }, n: 0 }
const read = (s: string | null) => { try { return s ? JSON.parse(s) as Partial<Save> : null } catch { return null } }, /** 改版前的格式（還沒有葉輪） */ stale = (a: Partial<Save>) => (a.up as Partial<Up> | undefined)?.rotor === undefined
export function load(): Save {
  try {
    const raw = last = localStorage.getItem(K), a = read(raw); if (!raw) return D(); /* 改版前就開著的舊分頁會整份蓋回來，它不認得備份：舊格式又有備份，就兩份併起來；存檔壞了也從備份接 */ const b = a && !stale(a) ? null : read(localStorage.getItem(B)); if (!b) return upgrade(a); if (!a) return upgrade(b)
    const o = upgrade(a), m = merge(upgrade(b), o); m.ck ??= o.ck; /* 馬上存成新的樣子，之後才有共同的起點可以比 */ const t = JSON.stringify(m); try { if (!test) { localStorage.setItem(K, t); last = t } } catch { /* 空間滿了仍用已救回的進度 */ } return m
  } catch { return D() }
}
/** 跳關、機器人這些測試用的玩法：從這時起改存到另一格，不碰玩家的存檔 */ let test = false; export const sandbox = () => { test = true }
/** 購買時先合併剛寫入的等級、餘額，再由原按鈕核對報價。 */
export function purchase(s: Save, buy: () => boolean) {
  const commit = () => store(s, buy)
  return globalThis.navigator?.locks?.request('mountain-rail-upgrade', commit) ?? commit()
}
export function store(s: Save, buy?: () => boolean) {
  if (test) { if (buy && !buy()) return false; try { localStorage.setItem(K + '-test', JSON.stringify(s)); return true } catch { return false } }
  try { const raw = localStorage.getItem(K); if (raw && raw !== last) { const o = read(raw), c = read(last); if (o) { merge(s, upgrade(o), stale(o) ? null : upgrade(c)); last = raw } } } catch { /* 讀不到時不扣款 */ if (buy) return false }
  if (buy && !buy()) return false
  const t = JSON.stringify(s), put = (k: string) => { try { localStorage.setItem(k, t); return true } catch { return false } }
  if (put(K) || (drop(B), put(K))) { last = t; put(B); return true } if (!trouble.n++) trouble.on(); return false
}
const drop = (k: string) => { try { localStorage.removeItem(k) } catch { /* */ } }
/** 小鎮等級 0–5 */
export const LV = [2, 6, 12, 20, 30], townLv = (n: number) => LV.filter(q => n >= q).length
