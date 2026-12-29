// 長線成長：階級、防火手冊、任務挑戰。純資料，可在 node 測試。
import type { Save } from './save.ts'
export const RANKS = [
  { n: '見習隊員', xp: 0, perk: '' }, { n: '隊員', xp: 45, perk: '頭燈更亮' }, { n: '資深隊員', xp: 120, perk: '換瓶更快' }, { n: '小隊長', xp: 230, perk: '傷患撐更久' },
  { n: '分隊長', xp: 380, perk: '空氣更多' }, { n: '中隊長', xp: 580, perk: '雲梯更快' }, { n: '特搜隊長', xp: 850, perk: '點數更多' },
  { n: '大隊長', xp: 1250, perk: '水箱更大' }, { n: '總指揮', xp: 1800, perk: '隊友更快' }, { n: '雲梯教官', xp: 2000, perk: '解鎖星港藍' },
]
/** 消防車塗裝：升階級解鎖。c 車漆（線性化前的 sRGB） */
export const LIVERY = [{ n: '經典紅', r: 0, c: 0x8e0b0a }, { n: '山林橘', r: 1, c: 0xa8430a }, { n: '機場黃綠', r: 2, c: 0x9aa40c }, { n: '雪山白', r: 3, c: 0xb9bcbc }, { n: '特搜深藍', r: 4, c: 0x0d2a5e }, { n: '夜勤黑', r: 6, c: 0x101214 }, { n: '夕陽金', r: 7, c: 0xb07a16 }, { n: '青嵐綠', r: 8, c: 0x155040 }, { n: '星港藍', r: 9, c: 0x1677a4 }]
export const livery = (s: Save) => { const l = LIVERY[s.truck]; return l && rankOf(s.xp) >= l.r ? s.truck : 0 }
export const rankOf = (xp: number) => { let r = 0; RANKS.forEach((q, i) => { if (xp >= q.xp) r = i }); return r }
export const has = (s: Save, r: number) => rankOf(s.xp) >= r
/** 任務結束只給一句話。只放常見、確定正確的防火常識 */
export const CARDS: [string, string][] = [
  ['油鍋起火', '關瓦斯，蓋鍋蓋。絕不潑水。'],
  ['關門保命', '受困先關門。塞門縫。到窗邊求救。'],
  ['小心爆燃', '門縫吸煙別開門。快離開。'],
  ['報案說清楚', '打119先說地址。'],
  ['往下跑', '往下往外逃。別搭電梯。'],
  ['濃煙很快', '樓梯有煙。退回屋裡關門。'],
  ['摸門把', '手背先探門溫。燙手別開門。'],
  ['住警器', '每月測試住警器。'],
  ['滅火器', '背對出口。拉、瞄、壓、掃。'],
  ['先逃再說', '火燒到天花板。關門快跑。'],
  ['延長線', '延長線別串接。也別綑綁。'],
  ['插座灰塵', '每半年擦插頭灰塵。'],
  ['電暖器', '暖器離被一公尺。'],
  ['行動電源', '充電別壓枕頭下。膨脹就停用。'],
  ['機車充電', '樓梯間別充電。'],
  ['樓梯淨空', '鞋櫃紙箱移開。'],
  ['鐵窗要能開', '留一個逃生口。從裡面能打開。'],
  ['家庭逃生圖', '每房找兩條逃生路。'],
  ['衣服著火', '停下躺下。遮臉打滾。'],
  ['燒燙傷', '先沖冷水。沖15到30分鐘。'],
  ['燒金紙', '燒完澆水。熄了再走。'],
  ['瓦斯外洩', '聞到瓦斯味。別碰電器。開窗後離開。'],
  ['讓開消防車', '聽到警笛靠右讓。'],
  ['山上用火', '炭火澆到不冒煙。'],
  ['電動車起火', '遠離並打119。別自己滅。'],
  ['地下室起火', '走樓梯上去。別回頭開車。'],
  ['隧道起火', '靠右熄火。鑰匙留車上。往逃生門走。'],
  ['山上住宿', '進房找兩個出口。'],
  ['充電發燙', '發燙或冒煙。先斷電再離開。'],
  ['隧道裡的煙', '看綠色逃生燈。壓低身體走。'],
]
const OWN: Record<string, number> = { kitchen: 0, apartment: 1, warehouse: 2, drive: 22, park: 24, tunnel: 26, inn: 27 }
/** 完成任務給一張還沒有的手冊卡；全部收齊就回傳一張舊的當複習 */
export function draw(s: Save, id: string): { i: number; fresh: boolean } { const o = OWN[id]; if (o !== undefined && !s.cards.includes(o)) return { i: o, fresh: true }; for (let k = 0; k < CARDS.length; k++) { const i = (k * 7 + 3) % CARDS.length; if (!s.cards.includes(i)) return { i, fresh: true } } return { i: (s.runs * 5) % CARDS.length, fresh: false } }
export interface Facts { t: number; water: number; heat: number; air: number; bd: number; left: number; all: boolean; /** 斷鉤幾次、第幾秒引到水 */ snaps?: number; wet?: number }
export const CHAL: Record<string, { k: string; i: string; n: string; ok: (r: Facts) => boolean }[]> = {
  alley:[{k:'t',i:'clock',n:'2:10',ok:r=>r.all && r.t<=130}],
  mall:[{k:'t',i:'clock',n:'3:40',ok:r=>r.all && r.t<=220},{k:'s',i:'wind',n:'迎風接住',ok:r=>r.all && !r.heat}],
  harbor:[{ k:'t', i:'clock', n:'3:30', ok:r=>r.all && r.t<=210 }, { k:'w', i:'fog', n:'420 公升', ok:r=>r.all && r.water<=420 }],
  cabin:[{ k:'t', i:'clock', n:'1:24', ok:r=>r.t<=84 && r.all }],
  village:[{ k:'h', i:'home', n:'零突破', ok:r=>r.all && !r.heat }],
  family: [{ k:'t', i:'clock', n:'1:35', ok:r=>r.t<=95 }],
  roof: [{ k:'t', i:'clock', n:'2:45', ok:r=>r.t<=165 }, { k:'w', i:'straight', n:'160 公升', ok:r=>r.water<=160 }],
  kitchen: [{ k: 'w', i: 'straight', n: '80 公升', ok: (r) => r.water <= 80 }, { k: 't', i: 'clock', n: '2:00', ok: (r) => r.t <= 120 }, { k: 'h', i: 'heat', n: '沒熱到', ok: (r) => r.heat < 0.3 }],
  apartment: [{ k: 'a', i: 'paw', n: '全救到', ok: (r) => r.all }, { k: 't', i: 'clock', n: '3:30', ok: (r) => r.t <= 210 }, { k: 'h', i: 'heat', n: '沒熱到', ok: (r) => r.heat < 0.5 }],
  tower: [{ k: 'a', i: 'paw', n: '全救到', ok: (r) => r.all }, { k: 't', i: 'clock', n: '2:00', ok: (r) => r.t <= 120 }, { k: 'h', i: 'heat', n: '沒熱到', ok: (r) => r.heat < 0.4 }],
  crash: [{ k: 'a', i: 'paw', n: '全救到', ok: (r) => r.all }, { k: 't', i: 'clock', n: '1:30', ok: (r) => r.t <= 90 }, { k: 'h', i: 'heat', n: '沒燙到', ok: (r) => r.heat < 0.4 }],
  park: [{ k: 'a', i: 'paw', n: '全救到', ok: (r) => r.all }, { k: 's', i: 'hook', n: '沒斷鉤', ok: (r) => !r.snaps }, { k: 't', i: 'clock', n: '3:00', ok: (r) => r.t <= 180 }],
  inn: [{ k: 'a', i: 'paw', n: '全救到', ok: (r) => r.all }, { k: 'c', i: 'cord', n: '1:20 出水', ok: (r) => !!r.wet && r.wet <= 80 }, { k: 't', i: 'clock', n: '4:00', ok: (r) => r.t <= 240 }],
  tunnel: [{ k: 's', i: 'hook', n: '沒斷鉤', ok: (r) => !r.snaps }, { k: 'h', i: 'heat', n: '沒熱到', ok: (r) => r.heat < 0.4 }, { k: 't', i: 'clock', n: '3:20', ok: (r) => r.t <= 200 }],
  warehouse: [{ k: 'b', i: 'door', n: '沒爆燃', ok: (r) => r.bd === 0 }, { k: 'l', i: 'out', n: '剩 25 秒', ok: (r) => r.left >= 25 }, { k: 't', i: 'clock', n: '4:30', ok: (r) => r.t <= 270 }],
}
/** 每日加分目標：由日期決定一條 */
export function bonusOf(d: { cushion?:string; harbor?:boolean; ridge?:string; date: string; par: number; evac?: unknown; fire?: boolean; tower?: unknown; crash?: unknown }): { i: string; n: string; ok: (r: Facts) => boolean } {
  if(d.cushion)return CHAL[d.cushion][0]
  if(d.harbor)return CHAL.harbor[1]
  if(d.ridge)return {i:'home',n:'零突破',ok:r=>r.all&&!r.heat}
  const T = Math.round((d.par * (d.tower || d.crash ? 0.85 : 0.62)) / 10) * 10, h = [...d.date].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); if (d.tower || d.crash) { const Q = [{ i: 'clock', n: `${(T / 60) | 0}:${String(T % 60).padStart(2, '0')}`, ok: (r: Facts) => r.t <= T }, { i: 'paw', n: '全救到', ok: (r: Facts) => r.all }, { i: 'heat', n: '沒熱到', ok: (r: Facts) => r.heat < 0.4 }]; return Q[h % 3] } const L: { i: string; n: string; ok: (r: Facts) => boolean }[] = [{ i: 'clock', n: `${(T / 60) | 0}:${String(T % 60).padStart(2, '0')}`, ok: (r) => r.t <= T }, { i: 'heat', n: '沒熱到', ok: (r) => r.heat < 0.5 }, { i: 'paw', n: '全救到', ok: (r) => r.all }, { i: 'straight', n: '60 公升', ok: (r) => r.water <= 60 }, d.evac ? { i: 'out', n: '剩 15 秒', ok: (r) => r.left >= 15 } : { i: 'air', n: '剩六成', ok: (r) => r.air >= 0.6 }]
  return L[h % L.length] }
export const xpFor = (r: { people: number; pets: number; stars: number }) => r.people * 10 + r.pets * 5 + r.stars * 4
