/** 狼群、領地、見聞：會一直累積的東西都在這裡 */
import { S, type Gift, type Member } from '../core/save'
import type { RegionId } from '../render/field'
import type { Persona } from './pack'
import type { TripType } from './daily'
import type { Icon } from '../ui/icons'
export const GIFT: Record<Gift, { name: string; text: string; icon: Icon }> = { swift: { name: '疾風', text: '跑得快', icon: 'dash' }, brave: { name: '無畏', text: '敢衝', icon: 'pounce' }, calm: { name: '沉著', text: '耐力好', icon: 'bolt' }, keen: { name: '敏鼻', text: '聞得遠', icon: 'scent' }, warm: { name: '暖毛', text: '很暖和', icon: 'flame' } }
const NEED = [24, 60]
export const HALF_AT = NEED[0], FULL_AT = NEED[1]
const NAMES = ['小雪', '阿松', '石頭', '月牙', '小鹿', '栗子', '雲杉', '灰灰', '小風', '冰糖', '阿苔', '星星'], COATS = ['ash', 'sand', 'mist', 'night', 'white', 'iron'], COLOR: Record<string, string> = { ash: '#c9b08d', sand: '#e0c48f', mist: '#c3cad4', night: '#77747d', white: '#f2efe6', black: '#5d5a5b', iron: '#a5a6a8' }
export const color = (coat: string) => COLOR[coat] || '#ccc'
const freeName = () => NAMES.find((n) => !S.pack.some((m) => m.name === n)) || '雪' + S.pack.length
export const member = (id: string) => S.pack.find((m) => m.id === id)
export const adults = () => S.pack.filter((m) => m.stage === 2), young = () => S.pack.filter((m) => m.stage < 2)
/** 依本領與毛色算出個性 */
export function persona(m: Member): Persona { const h = [...m.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), r = (k: number) => ((h >> k) & 255) / 255; return { id: m.id, name: m.name, coat: m.coat, color: color(m.coat), scale: (m.stage === 2 ? 1 : .74) * (.95 + r(3) * .1), bold: m.gift === 'brave' ? .95 : .45 + r(5) * .25, wind: m.gift === 'calm' ? 1.35 : .9 + r(7) * .2, pace: m.gift === 'swift' ? 1.12 : .97 + r(9) * .06, obey: m.gift === 'calm' ? .15 : .3 + r(11) * .3 } }
/** 分食：每隻還在長大的都吃得到。回傳這次長大的 */
export function feed(n: number) { S.meat += n; const up: Member[] = []; for (const m of S.pack) if (m.stage < 2) { m.grow = Math.min(FULL_AT, m.grow + n); if (m.stage === 0 && m.grow >= HALF_AT) { up.push(m) } else if (m.stage === 1 && m.grow >= FULL_AT) up.push(m) } return up }
/** 半大時選老師、成年時加入隊伍 */
export function promote(m: Member, gift?: Gift) { if (m.stage === 0) { m.stage = 1; m.gift = gift || 'keen' } else if (m.stage === 1) { m.stage = 2; if (S.party.length < 3) S.party.push(m.id) } }
export const pending = () => S.pack.find((m) => (m.stage === 0 && m.grow >= HALF_AT) || (m.stage === 1 && m.grow >= FULL_AT))
/** 都長大了、領地也穩了：新的一窩 */
export function litter() { if (young().length || S.pack.length >= 11 || levels() < 4 + S.litters * 3) return null; S.litters++; const out: Member[] = []; for (let i = 0; i < 2; i++) { const m: Member = { id: `b${S.litters}${i}`, name: freeName(), coat: COATS[(S.litters * 2 + i) % COATS.length], stage: 0, grow: 0, gift: null, from: 'born', trips: 0 }; S.pack.push(m); out.push(m) } return out }
/** 孤狼加入 */
export function adopt() { const k = S.pack.filter((m) => m.from === 'lone').length; const m: Member = { id: 'l' + k, name: freeName(), coat: COATS[(k * 3) % COATS.length], stage: 2, grow: FULL_AT, gift: (['keen', 'warm', 'swift', 'brave'] as Gift[])[k % 4], from: 'lone', trips: 0 }; S.pack.push(m); if (S.party.length < 3) S.party.push(m.id); return m }
export const wantsLone = () => S.pack.filter((m) => m.from === 'lone').length < 3 && S.pack.length < 11 && levels() >= 3 + S.pack.filter((m) => m.from === 'lone').length * 4
export const gift = (g: Gift, ids: string[] = S.party) => ids.some((i) => member(i)?.gift === g)
// —— 領地
const STEP = [1, 3, 6]
export const level = (r: RegionId) => { const n = S.land[r] || 0; return n >= 6 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0 }
export const nextAt = (r: RegionId) => STEP[level(r)] || 0
export const levels = () => (['pine', 'meadow', 'ford', 'home', 'east', 'north', 'tundra', 'gorge'] as RegionId[]).reduce((a, r) => a + level(r), 0)
/** 0–1：地盤帶來的好處，在哪裡都有效 */
export const perk = (r: RegionId) => level(r) / 3
export const open = (): TripType[] => ['hare', 'elk', 'patrol', ...(S.m > 4 ? ['musk'] : []), ...(S.m > 5 ? ['gorge'] : [])] as TripType[]
// —— 見聞錄
export const BOOK: { id: string; name: string; text: string; kind: '動物' | '天象' | '足跡' }[] = [
  { id: 'elk', kind: '動物', name: '鹿群', text: '一隻抬頭，整群都會抬頭。牠們的鼻子不比狼差。' }, { id: 'old', kind: '動物', name: '落後的那一隻', text: '狼不挑最壯的。跟得上的，就讓牠跟著鹿群走。' }, { id: 'hare', kind: '動物', name: '雪兔', text: '冬天換成一身白，只有耳朵尖還是黑的。後腳像雪鞋，跑在雪上幾乎不會陷。' }, { id: 'musk', kind: '動物', name: '麝牛', text: '長毛幾乎拖到地上。遇到狼不跑，把小牛圍在中間。' }, { id: 'bear', kind: '動物', name: '灰熊', text: '本來該冬眠，餓醒了。力氣比整群狼加起來還大。' }, { id: 'rival', kind: '動物', name: '外來狼', text: '紫色的氣味。牠們也在找一塊能過冬的地方。' }, { id: 'lone', kind: '動物', name: '孤狼', text: '離開家，自己找一群新的家人。急不得，得讓牠先聞聞你。' },
  { id: 'aurora', kind: '天象', name: '極光', text: '北方的光。狼群常在這樣的夜裡一起嚎叫。' }, { id: 'storm', kind: '天象', name: '白毛風', text: '風把地上的雪再捲起來，天和地分不清楚。' }, { id: 'fog', kind: '天象', name: '凍霧', text: '霧滴一碰到樹枝就結成冰。看不見的時候，就靠鼻子。' }, { id: 'moon', kind: '天象', name: '滿月', text: '雪地把月光反回天上，夜裡也看得見自己的影子。' }, { id: 'dawn', kind: '天象', name: '雪停後的清晨', text: '最冷的時候，常常是天剛亮。' }, { id: 'gale', kind: '天象', name: '陣風', text: '樹叢背風的那一側，雪會堆得特別高。' },
  { id: 'r-pine', kind: '足跡', name: '雪松坡', text: '狼群重新集結的地方。' }, { id: 'r-meadow', kind: '足跡', name: '白樺草原', text: '鹿在這裡把雪刨開，吃底下的乾草。' }, { id: 'r-ford', kind: '足跡', name: '冰河口', text: '白的可以走，黑的不要踩。' }, { id: 'r-home', kind: '足跡', name: '新巢谷', text: '背風的大石頭圍出一個家。' }, { id: 'r-east', kind: '足跡', name: '東岸松林', text: '白色之夜就在這裡度過。' }, { id: 'r-north', kind: '足跡', name: '北岸老林', text: '最老的樹，樹幹要三隻狼才圍得住。' }, { id: 'r-tundra', kind: '足跡', name: '凍原高地', text: '沒有樹，只有風。雪薄得看得見石頭。' }, { id: 'r-gorge', kind: '足跡', name: '雪崩谷', text: '兩邊的雪簷很重，別大聲說話。' },
  { id: 'cache', kind: '足跡', name: '雪下的存糧', text: '前一場風雪凍死的鹿。雪是最好的冰庫，鼻子靈的先找到。' }, { id: 'side', kind: '足跡', name: '並肩奔跑', text: '跟同伴貼得夠近，跑起來會省力。' }, { id: 'nice', kind: '足跡', name: '漂亮的一撲', text: '從側後方、在對的距離起跳。' }, { id: 'ring', kind: '足跡', name: '方陣散了', text: '不是靠力氣，是靠耐心。' }, { id: 'ava', kind: '足跡', name: '跑贏雪崩', text: '別回頭，一直跑到開闊的地方。' }, { id: 'duel', kind: '足跡', name: '嚎叫對決', text: '聲音越整齊，聽起來狼就越多。' }, { id: 'grown', kind: '足跡', name: '長大了', text: '第一次跟著大人出門狩獵。' }, { id: 'litter', kind: '足跡', name: '新的一窩', text: '冬天還沒過完，家裡又熱鬧起來。' },
]
export const found = () => BOOK.filter((b) => S.book[b.id]).length
/** 下一個快達成的事：圖示、名字、完成幾成。永遠答得出來 */
export type Next = { icon: Icon; t: string; v: number; go: string }
export function goals(REG: Record<RegionId, { name: string }>): Next[] {
  const o: Next[] = [], y = young().slice().sort((a, b) => (b.stage ? FULL_AT : HALF_AT) - b.grow - ((a.stage ? FULL_AT : HALF_AT) - a.grow)).pop(); if (y) o.push({ icon: 'head', t: y.name, v: y.grow / (y.stage ? FULL_AT : HALF_AT), go: 'pack:' + y.id })
  const L = (Object.keys(REG) as RegionId[]).filter((r) => level(r) < 3 && !(r === 'tundra' && S.m <= 4) && !(r === 'gorge' && S.m <= 5)).sort((a, b) => nextAt(a) - (S.land[a] || 0) - (nextAt(b) - (S.land[b] || 0)))[0]; if (L) o.push({ icon: 'map', t: REG[L].name, v: (S.land[L] || 0) / nextAt(L), go: 'land:' + L }); o.push({ icon: 'book', t: `${found()}／${BOOK.length}`, v: found() / BOOK.length, go: 'book' }); return o
}
