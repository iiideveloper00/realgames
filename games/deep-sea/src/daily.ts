// 每日下潛：由日期決定，同一天每個人看到的都一樣（只受裝備與進度影響可去的海域）。純函式，方便測試。
import { SPECIES, SpeciesId } from './config'
import { mulberry } from './rand'

export type ZoneId = 'reef' | 'arch' | 'relic' | 'wreck' | 'trench' | 'vent' | 'ice' | 'stream' | 'fall' | 'stern' | 'bell' | 'floe' | 'moon' | 'passage'
export interface Zone { zh: string; hull: number; /** 需要完成的任務（−1 表示不用） */ need: number; species: SpeciesId[]; rare: SpeciesId[]; /** 從船邊出發，或從吊籃出發 */ cage: boolean; start: [number, number, number, number]; area: [number, number, number, number]; m: number }
export const ZONES: Record<ZoneId, Zone> = {
  reef: { zh: '珊瑚礁坡', hull: 0, need: -1, species: ['fusilier', 'angelfish', 'turtle', 'manta', 'moonjelly'], rare: ['mola', 'whaleshark'], cage: false, start: [4, 0, 14, .25], area: [-34, 34, -88, -14], m: 30 },
  arch: { zh: '礁緣海拱', hull: 0, need: 0, species: ['fusilier', 'angelfish', 'turtle', 'manta', 'moonjelly'], rare: ['whaleshark', 'mola'], cage: false, start: [-44, 0, -78, .5], area: [-104, -26, -140, -84], m: 80 },
  relic: { zh: '福順號遺址', hull: 0, need: 4, species: ['fusilier', 'angelfish', 'manta', 'moonjelly'], rare: ['mola', 'whaleshark'], cage: false, start: [82, 0, -76, 0], area: [54, 108, -128, -84], m: 60 },
  wreck: { zh: '永海號沉船', hull: 1, need: 1, species: ['sixgill', 'lanternfish'], rare: ['oarfish', 'mola'], cage: true, start: [-2, -132, -196, -.2], area: [-14, 44, -262, -208], m: 210 },
  trench: { zh: '海溝中層', hull: 2, need: 1, species: ['lanternfish', 'atolla', 'siphonophore', 'spermwhale'], rare: ['oarfish'], cage: true, start: [4, -236, -396, 0], area: [-34, 34, -432, -388], m: 480 },
  vent: { zh: '熱泉盆地', hull: 2, need: 2, species: ['tubeworm', 'squatlobster', 'angler', 'atolla'], rare: ['dumbo'], cage: true, start: [6, -520, -478, .1], area: [-34, 26, -548, -486], m: 1350 },
  ice: { zh: '海冰底下', hull: 1, need: 5, species: ['seal', 'penguin', 'icefish'], rare: [], cage: false, start: [892, -5, 20, 0], area: [858, 952, -150, -24], m: 48 },
  stream: { zh: '礁緣洋流', hull: 0, need: 6, species: ['eagleray', 'fusilier', 'manta', 'moonjelly'], rare: ['mola', 'whaleshark'], cage: false, start: [-100, -17, -46, -.28], area: [-90, 60, -140, -80], m: 44 },
  fall: { zh: '鯨落', hull: 1, need: 7, species: ['sixgill', 'hagfish', 'isopod', 'osedax'], rare: ['oarfish'], cage: true, start: [-74, -140, -212, .6], area: [-116, -68, -270, -222], m: 220 },
  stern: { zh: '福順號後艙', hull: 0, need: 8, species: ['octopus', 'angelfish', 'fusilier'], rare: ['mola', 'whaleshark'], cage: false, start: [97, 0, -58, -.3], area: [88, 128, -112, -70], m: 54 },
  bell: { zh: '銅鐘陸棚', hull: 2, need: 12, species: ['lanternfish','sixgill'], rare: ['oarfish'], cage: true, start: [-30,-132,-201,0], area: [-54,-12,-229,-193], m: 206 },
  floe: {zh:'浮冰水道',hull:1,need:14,species:[],rare:[],cage:false,start:[900,-10,18,0],area:[876,934,-142,14],m:10},
  moon: {zh:'月光淺灘',hull:0,need:15,species:[],rare:[],cage:false,start:[-155,-5,41,0],area:[-168,-142,-225,35],m:6},
  passage: {zh:'星光海山',hull:0,need:17,species:[],rare:[],cage:false,start:[-210,-38,24,0],area:[-232,-188,-256,24],m:38},
}
export function zonePic(zone:ZoneId){
  return zone==='passage'?'arch':zone==='moon'?'reef':zone==='bell'?'wreck':zone==='floe'?'ice':zone
}
export type GoalId = 'cross' | 'transfer' | 'pilot' | 'brood' | 'guide' | 'rescue' | 'melt' | 'trace' | 'breath' | 'sensor' | 'scan' | 'film' | 'relic' | 'shard' | 'hull' | 'air' | 'fast'
export interface Goal { id: GoalId; n: number; sp?: SpeciesId; txt: string; pts: number }
export interface Daily { key: string; zone: ZoneId; cur: 0 | 1 | 2; dir: number; vis: 0 | 1 | 2; time: 0 | 1 | 2; goals: Goal[]; rare: SpeciesId | null; mul: number; seed: number }
export const CUR = ['無流', '弱流', '強流'], VIS = ['清澈', '普通', '混濁'], TIME = ['白天', '黃昏', '夜間']

export const dayKey = (d = new Date()) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
export const addDay = (n: number, d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)

/** hull：耐壓殼等級；fin：已完成的任務編號 */
export function daily(key: string, hull: number, fin: (m: number) => boolean): Daily {
  const seed = [...key].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0, r = mulberry(seed); for (let i = 0; i < 5; i++) r()
  // 每個海域先抽一個分數，取「能去的」裡面最高分：升級之後不會整天換題目，只有新海域分數更高時才換
  const r2 = mulberry(seed ^ 0x51ed), rank = (Object.keys(ZONES) as ZoneId[]).map((z, i) => [i < 7 ? r() : r2() /* 新篇章的海域用另一串亂數，原本排好的日子不會變 */, z] as const), ok = rank.filter(([, z]) => ZONES[z].hull <= hull && (ZONES[z].need < 0 || fin(ZONES[z].need))), zone = (ok.length ? ok : [[0, 'reef'] as const]).sort((a, b) => b[0] - a[0])[0][1], Z = ZONES[zone]
  const cur = [0, 1, 1, 2][Math.floor(r() * 4)] as 0 | 1 | 2, vis = [0, 0, 1, 2][Math.floor(r() * 4)] as 0 | 1 | 2, deep = Z.m > 150, tm = Math.floor(r() * 3) as 0 | 1 | 2, time = (deep ? 0 : tm) as 0 | 1 | 2, dir = r() * Math.PI * 2, goals: Goal[] = [], a = r(), b = r(), c = r(), d = r()
  if(zone==='passage'){
    goals.push({id:'cross',n:1,txt:'抵達海山',pts:260},{id:'transfer',n:1,txt:'親自換乘',pts:140},{id:'pilot',n:1,txt:'親自領航',pts:120})
    return {key,zone,cur,dir,vis,time:1,goals,rare:null,mul:1.2+.1*cur+.05*vis,seed}
  }
  if(zone==='moon'){
    goals.push({id:'brood',n:8,txt:'護送 8 隻',pts:240},{id:'guide',n:1,txt:'親自引路',pts:130},{id:'rescue',n:1,txt:'親自驅魚剪網',pts:120})
    return {key,zone,cur,dir,vis,time:2,goals,rare:null,mul:1.2+.1*cur+.05*vis,seed}
  }
  if(zone==='floe'){
    const n=3+Number(key)%2
    goals.push({id:'melt',n,txt:'呼吸孔 ×'+n,pts:60*n},{id:'trace',n:1,txt:'沿線融冰',pts:130},{id:'breath',n:9,txt:'每孔餘 9 秒',pts:90})
    return {key,zone,cur,dir,vis,time,goals,rare:null,mul:1+[0,.1,.2][cur]+[0,.05,.15][vis]+[0,.1,.2][time],seed}
  }
  const n = 3 + Math.floor(a * 3); if (zone === 'relic' && b < .7) goals.push({ id: 'relic', n: 1, txt: '撈一件文物', pts: 160 }); else if (zone === 'stern') goals.push({ id: 'shard', n: 3, txt: '瓷片 ×3', pts: 150 }); else goals.push({ id: 'sensor', n, txt: `感測器 ×${n}`, pts: 40 * n })
  const sp = Z.species[Math.floor(c * Z.species.length)], k = Math.min(Z.species.length, 2 + Math.floor(d * 2)); if (d < .55) goals.push({ id: 'film', n: 2, sp, txt: `${SPECIES[sp].zh} ★★`, pts: 130 }); else goals.push({ id: 'scan', n: k, txt: `記錄 ${k} 種`, pts: 50 * k })
  goals.push([{ id: 'hull', n: 85, txt: '船殼 85%', pts: 90 }, { id: 'air', n: 45, txt: '氧氣 45%', pts: 90 }, { id: 'fast', n: 300, txt: '5 分鐘內', pts: 90 }][Math.floor(r() * 3)] as Goal)
  const rare = Z.rare.length ? Z.rare[Math.floor(r() * Z.rare.length)] : null
  return { key, zone, cur, dir, vis, time, goals, rare, mul: 1 + [0, .1, .2][cur] + [0, .05, .15][vis] + [0, .1, .2][time], seed }
}
export const grade = (v: number) => (v >= .92 ? 'S' : v >= .72 ? 'A' : v >= .45 ? 'B' : 'C')
