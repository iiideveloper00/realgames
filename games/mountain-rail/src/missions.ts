/** 任務資料：路線步驟、事件、報酬 */
import { A, B, C, DN, DB, DA, STUB, DS, DD, SPUR, SPUR_AT, S1, S2, Path, stopAt, type Station } from './route.ts'
import type { CarKind } from './train.ts'
import type { Look } from './season.ts'
export type Load = 'on' | 'off' | 'med' | 'meet' | 'cargo' | /** 市集列車：停下來擺攤 */ 'stall'
export type Step = { k: 'stop', st: Station, par: number, load?: Load, p: Path, s: number } | { k: 'switch', p: Path, s: number, to: Path, park: number, line: string } | { k: 'spur', p: Path, s: number } | { k: 'pass', p: Path, s: number, v: number }
export type Evt = { k: 'cross', p?: Path } | { k: 'animal', kind: 'deer' | 'goat', n: number, s: number, p: Path } | { k: 'fog', a: number, b: number, p: Path } | { k: 'slick', a: number, b: number, p: Path } | { k: 'signal', s: number, p: Path } | { k: 'rock', s: number, p: Path } | { k: 'clear', s: number, p: Path } | { k: 'runaway', s: number, p: Path } | { k: 'tree', s: number, p: Path } | { k: 'bag', s: number, p: Path } | /** 牛站在軌道上，鳴笛才走 */ { k: 'cow', n: number, s: number, p: Path, /** 往哪邊走（＋右 −左） */ sd?: 1 | -1 } | /** 要減速的彎 */ { k: 'bend', a: number, b: number, v: number, p: Path }
  /* 雪山線：積雪（d＝多深、wall＝兩旁雪牆、plug＝隧道裡塞滿）、掛在坡上的雪簷、隧道冰柱、等著噴雪的雪人、出隧道看到雲上的天、雪崩（e＝逃進去的隧道口）、慶典 */
  | { k: 'snow', a: number, b: number, d: number, wall?: number, plug?: boolean, p: Path } | { k: 'cornice', s: number, sd: 1 | -1, p: Path } | { k: 'ice', s: number, p: Path } | { k: 'fig', id: string, p: Path, /** 今天換成什麼造型 */ as?: 'man' | 'hare' | 'bear' | 'dino' | 'train' } | { k: 'glow', s: number, p: Path } | { k: 'ava', s: number, e: number, p: Path } | { k: 'fest', s: number, p: Path }
export type Job = 'pax' | 'mail' | 'log' | 'clear' | 'plow' | 'market'
export type Mission = { eve?: 'yard' | 'lake', fog?: boolean, timber?: 'mill' | 'storm', chase?: 'freight' | 'night',  id: string, name: string, sub: string, mood: string, rain: number, wet: number, sea?: boolean, kinds: CarKind[], p: Path, s: number, steps: Step[], ev: Evt[], pay: number, music: string, intro: string, begin?: 'med', job?: Job, to?: string, time?: string, /** 今天的景色 */ look?: Look }
export const st = (id: string, par: number, load: Load = 'on', p: Path = /^(jk|yd)$/.test(id) ? C : /^(bl|cy|yt)$/.test(id) ? DS : A): Step => { const q = stopAt(id, p); return { k: 'stop', st: q, par, load, p, s: q.stop } }
const figs = (p: Path, ...id: string[]): Evt[] => id.map(q => ({ k: 'fig', id: q, p }))
export function nightTrain(lake:boolean):Mission {
  const p=lake?DA:A, s=lake?p.len-1830:160, stop=lake?p.len-655:952
  const st={...stopAt('xq',p), name:lake?'湖畔高架橋':'調車場', stop}
  return { id:lake?'y2':'y1', name:lake?'跨年夜車':'黃昏調車場', sub:'', eve:lake?'lake':'yard',
    p, s, steps:[{k:'stop',p,s:stop,par:0,st}], ev:[], to:'xq', intro:'',
    kinds:lake?['steam','tender','coach','coach2','view']:['steam','tender'],
    mood:lake?'stars':'dusk', look:lake?'stars':'maple', rain:0, wet:lake?.38:.16,
    music:lake?'home':'ride', pay:lake?1860:1450 }
}
export function fogLine(): Mission {
  const crest = 3118
  return { id:'f1', name:'霧中救援車', sub:'雲門 → 雲頂', fog:true, p:C, s:1955,
    kinds:['steam','tender'], look:'sea', mood:'mist', music:'mist', rain:0, wet:.38, sea:true,
    steps:[{ k:'stop', p:C, s:crest, par:0, st:{...stopAt('yd',C), stop:crest} }],
    ev:[], pay:1580, intro:'', to:'yd' }
}
export function recovery(night: boolean): Mission {
  const name = night ? '斷橋救援' : '追車接掛', edge = DA.len - (night ? 682 : 880)
  const station = { ...stopAt('xq', DA), name: night ? '斷橋' : '救援線', stop: edge }
  return { id: night ? 'r2' : 'r1', name, sub: '失控車廂', chase: night ? 'night' : 'freight',
    kinds: ['diesel'], mood: night ? 'night' : 'morning', music: night ? 'runaway' : 'ride',
    rain: 0, wet: 0, p: DA, s: DA.len - (night ? 1520 : 1290), ev: [], pay: night ? 1450 : 940,
    steps: [{ k: 'stop', p: DA, s: edge, par: 0, st: station }], intro: '', to: 'xq' }
}
/** 大彎在迴環棧橋下游，停在出彎後的直線。 */
export function timberLine(long: boolean): Mission {
  const mill = stopAt('sk', DA), s = long ? 1720 : mill.stop
  const turns: Step[] = long ? [
    { k:'switch',p:DN,s:DN.len-STUB+66,park:DN.len-STUB+66,to:DB,line:'swd_ok' },
    { k:'switch',p:DB,s:DB.len-STUB+38,park:DB.len-STUB+38,to:DA,line:'sw2_ok' }
  ] : []
  return { id:long?'t2':'t1', name:long?'暴雨長木':'吊掛裝車', sub:'運木線', timber:long?'storm':'mill',
    kinds:long?['diesel','log1','log2']:['diesel','log1'], p:long?DN:DA, s:long?3080:1658,
    mood:long?'storm':'dawn', rain:long?1:0, wet:long?1:.28, music:long?'storm':'ride', intro:'',
    steps:[...turns,{k:'stop',p:DA,s,par:long?286:125,st:{...mill,name:long?'迴環場':'鋸木場',stop:s,
      ...(long?{a:s-46,b:s+10,kind:'halt'}:{})}}],
    ev:[], to:long?'ws':'sk', pay:long?1750:1150 }
}
export const MISSIONS: Mission[] = [
  { id: 'm1', name: '平地試車', sub: '青竹 → 石坎｜學會起步與停站', mood: 'morning', rain: 0, wet: 0, kinds: ['steam', 'tender', 'coach'], p: A, s: 128, steps: [st('xq', 115), st('sk', 125, 'off')], ev: [{ k: 'cow', n: 3, s: 286, p: A, sd: -1 }, { k: 'cross' }, { k: 'bend', a: 456, b: 638, v: 8.4, p: A }, { k: 'animal', kind: 'goat', n: 3, s: 1130, p: A }], pay: 220, music: 'ride', intro: '', to: 'sk' },
  { id: 'm2', name: '霧林爬坡', sub: '石坎 → 霧杉｜存夠汽壓，趕上會車', mood: 'mist', rain: 0, wet: .2, kinds: ['steam', 'tender', 'coach', 'coach2'], p: A, s: 1563, steps: [{ k: 'pass', p: A, s: 2700, v: 5.5 }, st('ws', 300, 'meet')], ev: [{ k: 'slick', a: 1800, b: 1990, p: A }, { k: 'fog', a: 2130, b: 2620, p: A }, { k: 'animal', kind: 'deer', n: 2, s: 2480, p: A }, { k: 'signal', s: 3010, p: A }], pay: 320, music: 'mist', intro: 'meet', to: 'ws' },
  { id: 'm3', name: '冒雨送藥', sub: '霧杉 → 雲頂｜之字形、落石、雲海', mood: 'storm', rain: 1, wet: 1, kinds: ['steam', 'tender', 'coach', 'med'], p: A, s: 3638, begin: 'med', steps: [{ k: 'switch', p: A, s: S1 + 36, to: B, park: S1 + 50, line: 'sw1_ok' }, { k: 'switch', p: B, s: S2 + 24, to: C, park: S2 + 34, line: 'sw2_ok' }, { k: 'pass', p: C, s: 660, v: 6 }, st('jk', 340), { k: 'pass', p: C, s: 2080, v: 7 }, st('yd', 290, 'off')], ev: [{ k: 'rock', s: 872, p: C }, { k: 'clear', s: 2140, p: C }], pay: 520, music: 'storm', intro: 'm3', to: 'yd' },
  { id: 'm4', name: '夕照下山', sub: '雲頂 → 山下｜聽說煞車管有點舊', mood: 'dusk', look: 'maple', rain: 0, wet: 0, sea: true, kinds: ['steam', 'tender', 'coach', 'coach2'], p: DN, s: 71, steps: [{ k: 'pass', p: DN, s: 790, v: 8 }, { k: 'spur', p: DN, s: SPUR_AT }], ev: [{ k: 'animal', kind: 'deer', n: 2, s: 560, p: DN }, { k: 'runaway', s: 900, p: DN }], pay: 700, music: 'ride', intro: 'm4', to: 'yd' },
  /* 第二篇：雪山線 */
  { id: 's1', name: '初雪', sub: '雲頂 → 白嶺', mood: 'snowsun', look: 'snow', rain: 0, wet: .3, job: 'plow', kinds: ['plow', 'coach'], p: DS, s: 329, steps: [{ k: 'pass', p: DS, s: 700, v: 6 }, st('bl', 175, 'off', DS)], ev: [{ k: 'snow', a: 432, b: 636, d: .95, p: DS }, { k: 'snow', a: 736, b: 1066, d: 1.35, p: DS }, ...figs(DS, 'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7')], pay: 560, music: 'snow', intro: '', to: 'bl' },
  { id: 's2', name: '齒軌', sub: '白嶺 → 穿雲', mood: 'snow', look: 'snow', rain: 0, wet: .3, job: 'plow', kinds: ['plow', 'med', 'coach'], p: DS, s: 1168, steps: [st('cy', 205, 'off', DS)], ev: [{ k: 'snow', a: 1212, b: 1318, d: 1.1, p: DS }, { k: 'snow', a: 1348, b: 1612, d: 1.7, p: DS }, { k: 'cornice', s: 1468, sd: 1, p: DS }, ...figs(DS, 'b1', 'b2', 'b3', 'b4', 'b5')], pay: 640, music: 'snow', intro: '', to: 'cy' },
  { id: 's3', name: '穿雲', sub: '穿雲 → 銀頂', mood: 'snow', look: 'snow', rain: 0, wet: .3, job: 'plow', kinds: ['plow', 'coach', 'coach2'], p: DS, s: 1714, steps: [{ k: 'pass', p: DS, s: 2392, v: 6 }, st('yt', 300, 'off', DS)], ev: [{ k: 'ice', s: 1905, p: DS }, { k: 'ice', s: 2075, p: DS }, { k: 'ice', s: 2245, p: DS }, { k: 'glow', s: 2352, p: DS }, { k: 'snow', a: 2392, b: 2640, d: 1.25, wall: 4.6, p: DS }, { k: 'snow', a: 2712, b: 3160, d: 1.5, p: DS }, { k: 'cornice', s: 2815, sd: 1, p: DS }, { k: 'cornice', s: 2935, sd: 1, p: DS }, ...figs(DS, 'c1', 'c2', 'c3', 'c4', 'c5', 'c6')], pay: 760, music: 'snow', intro: '', to: 'yt' },
  { id: 's4', name: '雪崩', sub: '銀頂 → 穿雲', mood: 'alpenglow', look: 'snow', rain: 0, wet: .3, job: 'plow', kinds: ['plow', 'coach'], p: DD, s: stopAt('yt', DD).stop, steps: [{ k: 'pass', p: DD, s: 1240, v: 5 }, st('cy', 330, 'off', DD)], ev: [{ k: 'snow', a: 330, b: 1080, d: .7, p: DD }, { k: 'ava', s: 392, e: 1101, p: DD }, { k: 'snow', a: 1636, b: 1682, d: 3.3, plug: true, p: DD }, { k: 'fest', s: 1660, p: DD }], pay: 1100, music: 'ride', intro: '', to: 'cy' },
  { id: 's5', name: '星夜郵車', sub: '白嶺 → 銀頂', mood: 'snownight', look: 'snownight', rain: 0, wet: .25, job: 'mail', kinds: ['plow', 'mail', 'coach'], p: DS, s: 1168, steps: [st('yt', 280, 'cargo', DS)], ev: [{ k: 'ice', s: 1905, p: DS }, { k: 'bag', s: 2470, p: DS }, { k: 'bag', s: 2710, p: DS }, { k: 'bag', s: 2960, p: DS }], pay: 980, music: 'snow', intro: '', to: 'yt' },
  { id: 's6', name: '雪線調度', sub: '雲頂 → 白嶺', mood: 'snowsun', look: 'snow', rain: 0, wet: .15, kinds: ['plow', 'coach'], p: DS, s: 329, steps: [{ k: 'pass', p: DS, s: 630, v: 6 }, { k: 'pass', p: DS, s: 910, v: 6 }, st('bl', 185, 'off', DS)], ev: [], pay: 860, music: 'snow', intro: '', to: 'bl' },
  recovery(false), recovery(true),
  timberLine(false), timberLine(true), fogLine(), nightTrain(false), nightTrain(true),
]
export const legsOf = (m: Mission) => { const o: { p: Path, a: number, b: number }[] = []; let p = m.p, a = m.s; for (const q of m.steps) if (q.k === 'switch') { o.push({ p, a, b: q.park }); a = p.len - q.park; p = q.to } else if (q.k !== 'pass') { o.push({ p, a, b: q.k === 'spur' ? SPUR.len - 90 : q.s }); a = q.s } return o }
