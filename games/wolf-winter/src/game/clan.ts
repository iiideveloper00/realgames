/** 狼群、領地、見聞：會一直累積的東西都在這裡 */
import { S, type Gift, type Member } from '../core/save'
import type { RegionId } from '../render/field'
import type { Persona } from './pack'
import { SPRING, type TripType } from './daily'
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
/** 春天：帶得出門的小狼至少 n 隻，不夠就再添一窩。回傳這次出生的 */
export function hatch(n = 3) { const out: Member[] = []; while (S.pack.filter((m) => m.stage === 0).length < n && S.pack.length < 14 - Math.max(0, Math.min(3 - lones(), 11 - born0()))) { const k = S.pack.filter((m) => m.id[0] === 'v').length, m: Member = { id: 'v' + k, name: freeName(), coat: COATS[(k * 2 + 1) % COATS.length], stage: 0, grow: 0, gift: null, from: 'born', trips: 0 }; S.pack.push(m); out.push(m) } return out }
/** 春天只生一窩；長大一點的也照樣跟著出門，全長大了才再生 */
export const wantsHatch = () => young().length < 3 || !S.pack.some((m) => m.id[0] === 'v')
/** 這一趟帶哪幾隻：先帶最小的；真的不夠（全長大了、家裡也滿了），就借鄰居的小狼 */
export function brood(n = 3, excluded: string[] = [], slots?: string[]): Member[] {
  if (young().length < n) hatch(n)
  const pool = young().filter(m => !excluded.includes(m.id)).sort((a, b) => a.stage - b.stage || a.grow - b.grow)
  const guest = (k: number): Member => ({ id: 'g' + k, name: ['小葉', '小溪', '芽芽'][k], coat: COATS[k], stage: 0, grow: 6, gift: null, from: 'born', trips: 0 })
  const choices = pool.slice(0, n)
  while (choices.length < n) choices.push(guest(choices.length))
  if (!Array.isArray(slots) || slots.length !== n || new Set(slots).size !== n) return choices
  // 保留每隻原來的位置，只有出勤衝突或已離隊的空位需要遞補。
  const fixed = slots.map(id => pool.find(m => m.id === id) || (/^g[0-2]$/.test(id) ? guest(+id[1]) : undefined))
  const spare = choices.filter(m => !slots.includes(m.id))
  return fixed.map(m => m || spare.shift()!)
}
/** 孤狼加入 */
export function adopt() { const k = S.pack.filter((m) => m.from === 'lone').length; const m: Member = { id: 'l' + k, name: freeName(), coat: COATS[(k * 3) % COATS.length], stage: 2, grow: FULL_AT, gift: (['keen', 'warm', 'swift', 'brave'] as Gift[])[k % 4], from: 'lone', trips: 0 }; S.pack.push(m); if (S.party.length < 3) S.party.push(m.id); return m }
const born0 = () => S.pack.filter((m) => m.id[0] !== 'v').length, lones = () => S.pack.filter((m) => m.from === 'lone').length
/** 春天生的不佔孤狼的位子：以前的算法是「十一隻以下才會來」，照舊只數春天以前的 */
export const wantsLone = () => lones() < 3 && born0() < 11 && S.pack.length < 14 && levels() >= 3 + S.pack.filter((m) => m.from === 'lone').length * 4
export const gift = (g: Gift, ids: string[] = S.party) => ids.some((i) => member(i)?.gift === g)
// —— 領地
const STEP = [1, 3, 6]
export const level = (r: RegionId) => { const n = S.land[r] || 0; return n >= 6 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0 }
export const nextAt = (r: RegionId) => STEP[level(r)] || 0
export const levels = () => (['pine', 'meadow', 'ford', 'home', 'east', 'north', 'tundra', 'gorge', 'slope', 'bend'] as RegionId[]).reduce((a, r) => a + level(r), 0)
/** 0–1：地盤帶來的好處，在哪裡都有效 */
export const perk = (r: RegionId) => level(r) / 3
export const open = (): TripType[] => ['hare', 'elk', 'patrol', ...(S.m > 4 ? ['musk'] : []), ...(S.m > 5 ? ['gorge'] : []), ...(SPRING && S.m > 6 ? ['cub'] : []), ...(SPRING && S.m > 7 ? ['floe'] : []), ...(SPRING && S.m >= 13 ? ['ski'] : []), ...(S.m >= 15 ? ['herding'] : []), ...(S.m >= 16 ? ['pass'] : []), ...(S.m >= 17 ? ['raven'] : []), ...(S.m>=18 ? ['ford'] : []), ...(S.m>=19 ? ['haven'] : [])] as TripType[]
/** 這個地方去得了嗎；late＝還要多走完一章才算 */
export const reach = (r: RegionId, late = 0) => !(r === 'tundra' && S.m <= 3 + late) && !(r === 'gorge' && S.m <= 4 + late) && !((r === 'slope' || r === 'bend') && (!SPRING || S.m <= 5 + late))
// —— 見聞錄
type Page = { id: string; name: string; text: string; kind: '動物' | '天象' | '足跡' }
const VERNAL: Page[] = [
  { id: 'outing', kind: '足跡', name: '第一次出門', text: '牠們在學你。' }, { id: 'eagle', kind: '動物', name: '金鵰', text: '影子來了，趴低。' }, { id: 'mouth', kind: '足跡', name: '叼回家', text: '輕輕叼著' }, { id: 'moose', kind: '動物', name: '麋鹿', text: '高個子會游泳' }, { id: 'sow', kind: '動物', name: '棕熊母子', text: '牠低頭時才靠近。' }, { id: 'spring', kind: '天象', name: '冬天過完了', text: '河醒了，家人都在' },
  { id: 'r-slope', kind: '足跡', name: '花坡', text: '雪早化，田鼠多' }, { id: 'r-bend', kind: '足跡', name: '柳灣', text: '浮冰從這漂走' },
]
export const BOOK: { id: string; name: string; text: string; kind: '動物' | '天象' | '足跡' }[] = [
  { id: 'elk', kind: '動物', name: '鹿群', text: '一隻警覺，全群看' }, { id: 'old', kind: '動物', name: '落後的那一隻', text: '跟不上的那一隻。' }, { id: 'hare', kind: '動物', name: '雪兔', text: '白毛，黑耳尖。' }, { id: 'musk', kind: '動物', name: '麝牛', text: '圍圈護小牛' }, { id: 'bear', kind: '動物', name: '灰熊', text: '冬眠時餓醒了。' }, { id: 'rival', kind: '動物', name: '外來狼', text: '紫色是外來狼' }, { id: 'lone', kind: '動物', name: '孤狼', text: '別急，等牠靠近。' },
  { id: 'aurora', kind: '天象', name: '極光', text: '向北光長嚎' }, { id: 'storm', kind: '天象', name: '白毛風', text: '天和地都分不清。' }, { id: 'fog', kind: '天象', name: '凍霧', text: '看不見就聞' }, { id: 'moon', kind: '天象', name: '滿月', text: '月下有影子' }, { id: 'dawn', kind: '天象', name: '雪停後的清晨', text: '天剛亮時最冷。' }, { id: 'gale', kind: '天象', name: '陣風', text: '背風處積雪深' },
  { id: 'r-pine', kind: '足跡', name: '雪松坡', text: '狼群重聚處' }, { id: 'r-meadow', kind: '足跡', name: '白樺草原', text: '刨雪找草' }, { id: 'r-ford', kind: '足跡', name: '冰河口', text: '踩白冰，避黑冰' }, { id: 'r-home', kind: '足跡', name: '新巢谷', text: '大石頭擋風的家。' }, { id: 'r-east', kind: '足跡', name: '東岸松林', text: '守過白色之夜' }, { id: 'r-north', kind: '足跡', name: '北岸老林', text: '三狼合抱的老樹' }, { id: 'r-tundra', kind: '足跡', name: '凍原高地', text: '沒有樹，只有風。' }, { id: 'r-gorge', kind: '足跡', name: '雪崩谷', text: '雪簷下輕走' },
  { id: 'cache', kind: '足跡', name: '雪下的存糧', text: '鼻子靈的先找到。' }, { id: 'side', kind: '足跡', name: '並肩奔跑', text: '並肩跑更省力' }, { id: 'nice', kind: '足跡', name: '漂亮的一撲', text: '從側後方起跳。' }, { id: 'ring', kind: '足跡', name: '方陣散了', text: '耐心等缺口' }, { id: 'ava', kind: '足跡', name: '跑贏雪崩', text: '別回頭，一直跑。' }, { id: 'duel', kind: '足跡', name: '嚎叫對決', text: '齊嚎聲勢大' }, { id: 'grown', kind: '足跡', name: '長大了', text: '初次跟獵' }, ...(SPRING ? VERNAL : []), { id: 'litter', kind: '足跡', name: '新的一窩', text: '家裡又熱鬧起來。' },
]
export const found = () => BOOK.filter((b) => S.book[b.id]).length
/** 下一個快達成的事：圖示、名字、完成幾成。永遠答得出來 */
export type Next = { icon: Icon; t: string; v: number; go: string }
export function goals(REG: Record<RegionId, { name: string }>): Next[] {
  const o: Next[] = [], y = young().slice().sort((a, b) => (b.stage ? FULL_AT : HALF_AT) - b.grow - ((a.stage ? FULL_AT : HALF_AT) - a.grow)).pop(); if (y) o.push({ icon: 'head', t: y.name, v: y.grow / (y.stage ? FULL_AT : HALF_AT), go: 'pack:' + y.id })
  const L = (Object.keys(REG) as RegionId[]).filter((r) => level(r) < 3 && reach(r, 1)).sort((a, b) => nextAt(a) - (S.land[a] || 0) - (nextAt(b) - (S.land[b] || 0)))[0]; if (L) o.push({ icon: 'map', t: REG[L].name, v: (S.land[L] || 0) / nextAt(L), go: 'land:' + L }); o.push({ icon: 'book', t: `${found()}／${BOOK.length}`, v: found() / BOOK.length, go: 'book' }); return o
}
