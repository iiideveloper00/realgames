// 每日遠征：用當地日期當種子，決定地圖、天候、目標與當天的特別狀況。完全離線；漏掉哪天都沒關係。
import { V, rng } from '../core/math'
import { obst, groundH, wet, bank } from '../world/sdf'
import { SPOT, PITS, type MapId } from '../world/layout'
import { K } from '../world/kitchen'
import { SKIES, type SkyId } from '../world/skies'
import { I, pic, dots } from '../ui/icons'
import { beetleStep, spiderStep, bridgeSteps, haul, at, nest, mmss, safe, fast, type Mission, type Step, type Show } from './missions'
import { FOOD, type FoodKind } from './foodgeo'
import type { Game } from './game'

export type GoalId = 'harvest' | 'heavy' | 'defend' | 'spider' | 'beetle' | 'rescue'
export interface Day { key: string; map: MapId; sky: SkyId; goal: GoalId; cond: CondId; seed: number }
export const GOALS: Record<GoalId, { name: string; pic: string; lower: boolean }> = {
  harvest: { name: '限時搶收', pic: 'cookie', lower: false }, heavy: { name: '大搬運', pic: 'cheese', lower: true }, defend: { name: '守住蟻巢', pic: 'rival', lower: true }, spider: { name: '獵跳蛛', pic: 'spider', lower: true }, beetle: { name: '獵步行蟲', pic: 'beetle', lower: true }, rescue: { name: '搶救蟻繭', pic: 'cocoon', lower: true },
}
/** 當天的特別狀況：一個圖示加一個數字 */
export const CONDS = {
  plain: { name: '風平浪靜', tag: '' }, lean: { name: '精簡小隊', tag: I.ant + '10' }, fade: { name: '氣味散得快', tag: I.phero + '½' }, bulky: { name: '特大份', tag: I.food + '×1.5' + I.ant + '+2' }, brisk: { name: '大家精神好', tag: I.speed + '+20%' }, sweep: { name: '打掃日', tag: pic('robot') }, rich: { name: '豐收日', tag: I.food + '×1.5' }, rivals: { name: '冤家路窄', tag: pic('rival') },
} as const
export type CondId = keyof typeof CONDS
export const TEAMS = [{ id: 'worker', name: '搬運隊', pic: 'worker', tag: '+4' }, { id: 'soldier', name: '兵蟻隊', pic: 'soldier', tag: '+3' }, { id: 'scout', name: '斥候隊', pic: '', tag: I.speed + '+12%' }] as const
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const shift = (key: string, n: number) => { const [y, m, d] = key.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n)) }
export const dayName = (key: string) => { const [y, m, d] = key.split('-').map(Number); return `${m} 月 ${d} 日・週${'日一二三四五六'[new Date(y, m - 1, d).getDay()]}` }
const YS: SkyId[] = ['clear', 'dusk', 'mist', 'cloudy', 'rain', 'windy', 'moon'], KS: SkyId[] = ['knight', 'kmorning', 'kevening']
/** 目標六天一輪（前三天、後三天各一組，組內洗牌，所以任何一週至少五種），天色連著兩天一定不同 */
export function makeDay(key: string): Day {
  const n = Math.round(Date.UTC(+key.slice(0, 4), +key.slice(5, 7) - 1, +key.slice(8, 10)) / 864e5), six = Math.floor(n / 6), r = rng((Math.imul(n, 2654435761) ^ 0x51ab3) >>> 0), bag = (k: number) => { const q = rng((Math.imul(k, 40503) ^ 77123) >>> 0), mix = (l: GoalId[]) => { for (let i = 2; i > 0; i--) { const j = Math.floor(q() * (i + 1)); [l[i], l[j]] = [l[j], l[i]] } return l }; return [...mix(['harvest', 'spider', 'defend']), ...mix(['heavy', 'beetle', 'rescue'])] }
  const goal = bag(six)[((n % 6) + 6) % 6]
  const map: MapId = goal === 'spider' || goal === 'rescue' ? 'yard' : goal === 'beetle' ? (n % 2 ? 'kitchen' : 'yard') : r() < 0.5 ? 'kitchen' : 'yard', sky = map === 'yard' ? YS[(n * 3 + six) % YS.length] : KS[(n + six) % KS.length]
  const pool: CondId[] = ['plain', 'lean', 'fade', 'brisk', 'rich']; if (goal === 'harvest' || goal === 'heavy') pool.push('bulky'); if (map === 'kitchen' && goal !== 'beetle') pool.push('sweep', 'sweep'); if (map === 'yard' && (goal === 'harvest' || goal === 'heavy')) pool.push('rivals', 'rivals'); if (goal === 'heavy') pool.splice(pool.indexOf('lean'), 1)
  return { key, map, sky, goal, cond: pool[Math.floor(r() * pool.length)], seed: Math.floor(r() * 1e9) }
}
export const dayTitle = (d: Day) => `${SKIES[d.sky].name}的${d.map === 'yard' ? '草地' : '廚房'}・${GOALS[d.goal].name}`

/** 找一塊沒有障礙、離巢夠遠的空地 */
function spot(r: () => number, d0: number, d1: number, R: number, used: { x: number; z: number }[], west = false) {
  for (let i = 0; i < 400; i++) { const a = r() * 6.2832, d = d0 + r() * (d1 - d0), x = Math.cos(a) * d, z = Math.sin(a) * d; if (z < -300 || PITS.some((p) => Math.hypot(p.x - x, p.z - z) < p.r + 20) || obst(x, groundH(x, z) + 4, z) < R || wet(x, z) < R + 6 || (west && bank(x, z) > 0) || used.some((u) => Math.hypot(u.x - x, u.z - z) < 90)) continue; const p = { x, z }; used.push(p); return p } return { x: 90, z: 40 }
}
/** 加碼時間的場地：再放兩樣大東西和一些碎屑，位置也由日期決定 */
export function encoreField(g: Game, d: Day) {
  const r = rng(d.seed ^ 0x3c6ef), kit = d.map === 'kitchen', used = g.food.items.filter((i) => i.def.big && !i.done).map((i) => ({ x: i.c.x, z: i.c.z })), kinds: FoodKind[] = kit ? ['nut', 'cheese'] : ['leg', 'cookie']
  for (const k of kinds) { const p = spot(r, 110, 220, 16, used, kit); g.food.add(k, p.x, p.z, 'big-' + k) } for (let i = 0; i < 12; i++) { const p = spot(r, 45, 200, 5, [], kit); g.food.add(r() < 0.45 ? 'seed' : 'crumb', p.x, p.z, 'bit') }
}
export function dayMission(d: Day): Mission {
  const r = rng(d.seed), used: { x: number; z: number }[] = [], kit = d.map === 'kitchen', G = GOALS[d.goal], robot = (g: Game) => { if (d.cond === 'sweep') g.robot.start(38, 44, [0, 1, 2, 3]) }, base = { id: 'day-' + d.goal, name: G.name, pic: G.pic, map: d.map, sky: d.sky }
  const bigs: FoodKind[] = kit ? ['cheese', 'nut', 'sugar'] : ['leg', 'cookie', 'berry']; const left = (g: Game) => g.food.items.filter((i) => i.tag.startsWith('big') && !i.done), close = (g: Game) => left(g).sort((a, b) => a.c.distanceTo(g.player.b.c) - b.c.distanceTo(g.player.b.c))[0]
  if (d.goal === 'harvest') {
    const T = d.cond === 'lean' ? 300 : 270, k = (d.cond === 'rich' || d.cond === 'bulky' ? 1.5 : 1) * (kit ? 0.95 : 1), goal = [30, 60, 95].map((v) => Math.round((v * k) / 5) * 5)
    return { ...base, par: T, limit: T, stars: goal.map((v) => [I.food + v, (g) => g.got >= v]) as Mission['stars'], setup: (g) => { robot(g); for (let i = 0; i < 2; i++) { const p = spot(r, 110, 230, 16, used, kit); g.food.add(bigs[i], p.x, p.z, 'big' + i) } for (let i = 0; i < 22; i++) { const p = spot(r, 48, 300, 5, []); g.food.add(r() < 0.45 ? 'seed' : 'crumb', p.x, p.z, 'bit') } if (d.cond === 'rivals') { const p = spot(r, 150, 220, 14, used); g.colony.rivals(p.x, p.z, 5, null) } }, steps: [{ show: (g) => [I.food, `${Math.floor(g.got)}／${goal[Math.min(2, goal.filter((v) => g.got >= v).length)]}　${mmss(T - g.clock)}`, T - g.clock < 20], at: (g) => close(g)?.c ?? null, done: (g) => g.clock >= T || g.got >= goal[2] }] }
  }
  if (d.goal === 'heavy') {
    const steps: Step[] = []; if (kit) steps.push({ show: (g) => { const c = left(g).filter((i) => i.kind !== 'sugar'); return c[0] ? haul(g, c[0].tag) : [I.ok] }, at: (g) => close(g)?.c ?? null, done: (g) => !left(g).some((i) => i.kind !== 'sugar') }, ...bridgeSteps('big2')); else steps.push({ show: (g) => { const c = close(g); if (!c) return [I.ok]; const h = haul(g, c.tag); return [h[0], (h[1] ? h[1] + '　' : '') + dots(3 - left(g).length, 3), h[2]] }, at: (g) => close(g)?.c ?? null, hint: (g) => (g.clock < 9 && !g.colony.followers ? 'rally' : null), done: (g) => !left(g).length })
    return { ...base, par: 300, stars: [[I.ok, () => true], fast(kit ? 420 : 360), fast(kit ? 320 : 260)], setup: (g) => { robot(g); bigs.forEach((b, i) => { const p = b === 'sugar' ? K.sugar : spot(r, 130, 260, 18, used, kit); g.food.add(b, p.x, p.z, 'big' + i) }); if (d.cond === 'rivals') g.colony.rivals(used[1].x, used[1].z, 6, null) }, steps }
  }
  if (d.goal === 'defend') {
    const at0 = [14, 66, 122, 180, 240], size = [5, 7, 10, 11, 15].map((n) => (d.cond === 'lean' ? Math.round(n * 0.7) : n)), a0 = r() * 6.28, foes = (g: Game) => g.colony.ants.filter((a) => a.side === 1 && a.alive)
    return { ...base, par: 260, stars: [[I.ok, () => true], [I.food + '−4', (g) => g.stolen <= 4], [I.food + I.heart, (g) => g.stolen === 0]], setup: (g) => { g.wave = 0; robot(g); for (let i = 0; i < 6; i++) { const p = spot(r, 40, 120, 4, []); g.food.add('crumb', p.x, p.z, 'bit') } },
      steps: [{ show: (g) => { let k = g.wave; while (k < 5 && (g.clock >= at0[k] || (k > 0 && !foes(g).length && g.clock > at0[k - 1] + 20 && g.clock < at0[k] - 12 && (at0[k] = g.clock + 12) > 1e9))) { const a = a0 + k * 2.2, kd = kit ? 150 : 210; let x = Math.cos(a) * kd, z = Math.sin(a) * kd; if (kit && x > 120) x = 120; if (kit && z < -200) z = -200; if (k === 2 || k === 4) { g.colony.raid(x, z, size[k] >> 1); let u = -x, w = -z; if (kit && u > 120) u = 120; if (kit && w < -200) w = -200; g.colony.raid(u, w, size[k] - (size[k] >> 1)) } else g.colony.raid(x, z, size[k]); g.wave = ++k; g.hud.banner(k === 3 || k === 5 ? pic('rival') + pic('rival') : pic('rival'), `${k}／5`, 1.6); g.audio.play('rattle') } const n = foes(g).length; return n ? [pic('rival'), `${n}　${dots(k, 5)}`] : k < 5 ? [I.clock, `${Math.max(0, Math.ceil(at0[k] - g.clock))}　${dots(k, 5)}`] : [I.ok] }, at: (g) => foes(g).sort((a, b) => Math.hypot(a.b.c.x, a.b.c.z) - Math.hypot(b.b.c.x, b.b.c.z))[0]?.b.c ?? null, hint: (g) => (!g.colony.followers ? 'rally' : foes(g).some((a) => a.b.c.distanceTo(g.player.b.c) < 55) && !g.colony.ants.some((a) => a.side === 0 && a.st === 'attack') ? 'bite' : null), done: (g) => g.wave >= 5 && !foes(g).length }] }
  }
  if (d.goal === 'rescue') {
    const eggs = (g: Game) => g.food.items.filter((i) => i.kind === 'cocoon' && !i.done)
    return { ...base, par: 240, stars: [[I.ok, () => true], fast(270), safe(d.cond === 'lean' ? 2 : 3)], setup: (g) => { for (let i = 0; i < 3; i++) { const p = spot(r, 120 + i * 30, 170 + i * 45, 14, used); g.food.add('cocoon', p.x, p.z, 'cocoon' + i); g.colony.rivals(p.x, p.z, i + 2, null) } }, steps: [{ show: (g) => [pic('cocoon') + (g.player.carry?.kind === 'cocoon' ? I.to + I.nest : ''), dots(3 - eggs(g).length, 3)], at: (g) => (g.player.carry?.kind === 'cocoon' ? nest() : (eggs(g).filter((i) => !i.holder).sort((a, b) => a.c.distanceTo(g.player.b.c) - b.c.distanceTo(g.player.b.c))[0]?.c ?? nest())), hint: (g) => (g.clock < 9 && !g.colony.followers ? 'rally' : null), done: (g) => !eggs(g).length }] }
  }
  const beetle = d.goal === 'beetle', tag = beetle ? 'beetle' : 'spider'
  return { ...base, par: 240, stars: [[I.ok, () => true], fast(beetle ? 420 : 360), safe(d.cond === 'lean' ? 3 : 5)], setup: (g) => { if (beetle) { const p = kit ? K.beetle : spot(r, 150, 210, 26, used); g.beetle.spawn(p.x, p.z) } else { g.spider.spawn(); g.food.add('berry', SPOT.berry.x, SPOT.berry.z, 'bonus') } }, steps: [
    { show: (g) => [I.ant, `${g.colony.followers}／${Math.min(10, g.colony.own.length)}`], at: nest, hint: () => 'rally', done: (g) => g.colony.followers >= Math.min(10, g.colony.own.length) || !g[tag].active },
    beetle ? beetleStep() : { ...spiderStep(), show: (g) => (g.spider.st === 'hide' ? [pic('berry')] : (spiderStep().show as (g: Game) => Show)(g)) },
    { show: (g) => haul(g, tag), at: at(tag), hint: (g) => { const it = g.food.byTag(tag); return it && g.food.count(it) < 4 && !g.player.grip && it.c.distanceTo(g.player.b.c) < 30 ? 'bite' : null }, done: (g) => !g.food.byTag(tag), leave: beetle ? (g) => { const p = spot(r, 150, 230, 24, used, kit); g.beetle.spawn(p.x, p.z, 1.22); g.hud.banner(pic('beetle'), '2／2', 1.6) } : undefined },
    ...(beetle ? [beetleStep(), { show: (g: Game) => haul(g, tag), at: at(tag), done: (g: Game) => !g.food.byTag(tag) }] as Step[] : [{ show: (g: Game) => haul(g, 'bonus'), at: at('bonus'), done: (g: Game) => !g.food.byTag('bonus') }] as Step[]),
  ] }
}
export { FOOD, V }
