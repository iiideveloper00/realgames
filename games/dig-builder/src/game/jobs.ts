import { rng } from '../core/util';
import { BLDS, bldOf, type Built, type Step } from '../world/shops';
import type { Save } from '../core/save';
import type { Ic } from '../ui/hud';

export type Wx = 'clear' | 'gold' | 'rain' | 'fog';
export type Goal = 'time' | 'fuel' | 'neat' | 'safe';
export interface Job { day: number; daily: boolean; k: string; seed: number; wx: Wx; goal: Goal; pay: number; par: number; p?: string; find: number }
/** 天氣、步驟、挑戰都用圖示表示 */
export const WXI: Record<Wx, Ic> = { clear: 'sun', gold: 'dusk', rain: 'rain', fog: 'fog' };
export const STEP: Record<Step['t'], Ic> = { dig: 'excavator', level: 'dozer', pile: 'piler', pour: 'pump', lift: 'crane' };
/** 本機日期的日序。用當地年月日算，跨時區也不會跳日 */
export const today = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const T: Record<Step['t'], number> = { dig: 230, level: 120, pile: 38, pour: 70, lift: 66 };
export const stepsOf = (j: { k: string }): Step[] => bldOf(j.k)?.steps ?? [{ t: 'dig', plan: 'own' }];
export const nameOf = (j: { k: string }) => bldOf(j.k)?.name ?? '自建公園';
const par = (k: string) => Math.round(stepsOf({ k }).reduce((a, s) => a + (s.t === 'pile' ? T.pile * s.ps.length : s.t === 'lift' ? T.lift * (bldOf(k)!.parts!.length) : T[s.t]), 0) / 10) * 10;
/** 還沒學過的機具先不出現 */
const NEED: Record<Step['t'], number> = { dig: 1, pour: 1, level: 2, lift: 3, pile: 4 };
const open = (done: number) => BLDS.filter(b => b.steps.every(s => NEED[s.t] <= done));
const shuffle = <T,>(a: T[], seed: number) => { const r = rng(seed), o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [o[i], o[j]] = [o[j], o[i]]; } return o; };
/** 每一輪把所有建築各輪一次，不會連著兩天一樣 */
function dailyKind(day: number, done: number) { const L = open(done).map(b => b.id), c = Math.floor(day / L.length), a = shuffle(L, c * 31 + 5), i = day % L.length; if (i === 0 && a.length > 1) { const p = shuffle(L, (c - 1) * 31 + 5); if (p[L.length - 1] === a[0]) [a[0], a[1]] = [a[1], a[0]]; } return a[i]; }
function make(k: string, seed: number, s: Save, daily: boolean, day: number): Job {
  const r = rng(seed * 101 + 7), st = stepsOf({ k }), dig = st.some(q => q.t === 'dig'), w = r(), wx: Wx = w < .4 ? 'clear' : w < .62 ? 'gold' : w < .82 ? 'rain' : 'fog'; const G: Goal[] = ['time', 'fuel', 'neat', 'safe'], left = shuffle(FINDS.map((_, i) => i), 77).filter(i => !s.finds.includes(i)); const P = par(k);
  return { day, daily, k, seed, wx, goal: G[(r() * 4) | 0], par: P, pay: Math.round(P * (daily ? 420 : 260) / 1000) * 1000, find: dig && left.length && (daily || r() < .5) ? left[0] : -1 };
}
/** 舊版未記報酬時，依原工程和種子還原。已錯過的寶物不重新發放。 */
export function restoreJob(j: Job, s: Save) {
  if (!Number.isSafeInteger(j.seed) || !Number.isSafeInteger(j.day) || typeof j.daily !== 'boolean') return null;
  const restored = Object.assign(make(j.k, j.seed, s, j.daily, j.day), { find: -1 }, j);
  if (!Number.isSafeInteger(restored.pay) || restored.pay <= 0 || restored.pay > 1e7 ||
      !Number.isFinite(restored.par) || restored.par <= 0 || restored.par > 86400 ||
      !['clear','gold','rain','fog'].includes(restored.wx) || !['time','fuel','neat','safe'].includes(restored.goal) ||
      !Number.isInteger(restored.find) || restored.find < -1 || restored.find >= FINDS.length) return null;
  return restored;
}
export const dailyJob = (s: Save, day = today()) => make(dailyKind(day, s.done), day, s, true, day);
/** 再接一個：避開今天和明天的每日工程，也盡量挑鎮上還沒有的 */
export function extraJob(s: Save): Job { const d = today(), av = open(s.done).map(b => b.id), no = [dailyKind(d, s.done), dailyKind(d + 1, s.done), s.town[s.town.length - 1]?.k], n = s.ex + 1, c = av.filter(k => !no.includes(k)), fresh = c.filter(k => !s.town.some(t => t.k === k)), L = fresh.length ? fresh : c.length ? c : av; return make(shuffle(L, n * 17 + 3)[0], 90000 + n * 13, s, false, d); }
export const ownJob = (s: Save, p: string): Job => ({ ...make('own', 50000 + s.town.length * 7 + s.ex, s, false, today()), k: 'own', p, wx: 'clear' });
export const goalOf = (j: Job): [Ic, string] => (j.goal === 'time' ? ['clock', mmss(Math.round(j.par * .82))] : j.goal === 'fuel' ? ['fuel', '75%'] : j.goal === 'neat' ? ['gem', '95%'] : ['shield', '']);
export const mmss = (t: number) => `${Math.floor(t / 60)}:${String(Math.round(t) % 60).padStart(2, '0')}`;
export const RANK: [number, string][] = [[0, '小聚落'], [40, '小村子'], [90, '熱鬧村莊'], [160, '小鎮'], [260, '大鎮'], [400, '小城市'], [650, '大城市']];
export const rankOf = (pop: number) => { let i = 0; while (i < RANK.length - 1 && pop >= RANK[i + 1][0]) i++; return { i, name: RANK[i][1], next: RANK[i + 1] ?? null }; };
/** 挖土時會挖到的東西 */
export const FINDS: { n: string; d: string }[] = [
  { n: '三葉蟲化石', d: '五億年前住在海底，捲起來像鼠婦' }, { n: '菊石化石', d: '有殼的章魚親戚，殼一圈一圈長大' }, { n: '恐龍牙齒', d: '邊緣像鋸子，是吃肉的恐龍' }, { n: '恐龍腳印', d: '三根腳趾，走過濕泥巴留下來的' }, { n: '恐龍蛋', d: '蛋殼變成石頭了，還看得到紋路' }, { n: '恐龍尾椎', d: '一節一節接起來，尾巴才會甩' },
  { n: '老茶壺', d: '以前的人蓋房子時忘在這裡' }, { n: '一罐銅錢', d: '中間有方孔，用繩子串起來帶' }, { n: '礦工的燈', d: '點火照亮坑道，比手電筒早一百年' }, { n: '鐵軌道釘', d: '這裡以前有運木頭的小火車' }, { n: '藍玻璃瓶', d: '裝汽水的，瓶口有一顆彈珠' }, { n: '隕石', d: '從太空掉下來，又重又會吸磁鐵' }];
export type { Built };
