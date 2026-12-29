// 三章任務（草地四個、廚房三個、陽台花盆十一個）。每一步：目標（一張圖＋一個數字）、標記、手勢示範、完成條件。每日遠征也用同一種格式。
import { V, hyp } from '../core/math'
import { I, pic, dots } from '../ui/icons'
import { wet, bank, water } from '../world/sdf'
import { SPOT, honeyStem, PITS, NEST, type MapId } from '../world/layout'
import { K } from '../world/kitchen'
import { B, board, pads } from '../world/pot'
import { MOTES } from './flight'
import type { SkyId } from '../world/skies'
import type { Game } from './game'
import type { Trail } from './trail'
import type * as THREE from 'three'

/** 左上角的目標：圖示、數字、要不要變紅閃一下。不寫句子 */
export type Show = [icon: string, val?: string, hot?: boolean]
export type Hint = 'stick' | 'bite' | 'phero' | 'rally' | 'drop' | 'dodge' | 'hold'
export interface Step { show: Show | ((g: Game) => Show); at?: (g: Game) => THREE.Vector3 | null; done: (g: Game) => boolean; hint?: (g: Game) => Hint | null; enter?: (g: Game) => void; leave?: (g: Game) => void; /** 接著玩的時候，如果這個成立就退回前一步 */ redo?: (g: Game) => boolean; /** 玩到一半前一步做好的東西沒了（橋散了）：退回去 */ back?: (g: Game) => boolean; /** 現在只要等：標記照指，手指不催 */ rest?: (g: Game) => boolean }
/** 三顆星的條件（圖示＋數字）；第一顆通常是完成任務 */
export type Star = [tag: string, ok: (g: Game) => boolean]
export interface Mission { id: string; name: string; pic: string; map: MapId; sky: SkyId; par: number; stars: Star[]; setup: (g: Game) => void; steps: Step[]; limit?: number }
const item = (g: Game, t: string) => g.food.byTag(t)
export const at = (t: string) => (g: Game) => item(g, t)?.c ?? null
export const nest = () => NEST
const have = (g: Game) => g.player.carry
const P = (g: Game) => g.player.b.c
const near = (g: Game, t: string, r: number) => { const it = item(g, t); return !!it && it.c.distanceTo(P(g)) < r }
const linkedNear = (g: Game, p: THREE.Vector3, r = 60) => g.trails.list.some((t) => t.linked && !t.rec && g.trails.nearest(t, p).d < r)
export const unsafeTrail = (t: Trail) => t.nodes.some((n) => PITS.some((p) => hyp(n.p.x - p.x, n.p.z - p.z) < p.r - 2))
/** 只有踩進流沙的路、還沒有一條安全的 */
const through = (g: Game) => g.trails.list.some((t) => t.linked && !t.rec && unsafeTrail(t)) && !safeRoad(g, 'cookie')
const safeRoad = (g: Game, t: string) => { const it = item(g, t); return !!it && g.trails.list.some((r) => r.linked && !r.rec && !unsafeTrail(r) && g.trails.nearest(r, it.c).d < 60) }
/** 從東西旁邊按住費洛蒙走回巢。走開了先帶回去；畫到一半斷掉，指著斷掉的那一端 */
// 起點遲滯狀態放在本局教學，避免切關沿用上一條路。
/** 氣味從哪裡畫起：走到起點（或斷掉的那一端）旁邊才叫你按，按之前走遠了才叫回來；進出的距離不同，不會兩邊來回指 */
const from = (g: Game, s: THREE.Vector3, r: number, near = 60) => { if (g.input.phero || g.input.helpTrail) { g.coach.close = true; return NEST } const e = g.trails.loose(s, near), a = e ?? s, d = a.distanceTo(P(g)), k = e ? 26 : r; g.coach.close = d < (g.coach.close ? k + (e ? 20 : 34) : k); return g.coach.close ? NEST : a }
const draw = (t: string): Pick<Step, 'at' | 'hint'> => { const spot = (g: Game) => { const it = item(g, t); return it ? from(g, it.c, it.def.r + 22) : NEST }; return { at: spot, hint: (g) => (g.input.phero || spot(g) === NEST ? 'phero' : null) } }
/** 把東西扛回巢：人不夠就顯示人數，卡住就叫你往旁邊拉 */
export const haul = (g: Game, t: string): Show => { const it = item(g, t); if (!it) return [I.nest]; const n = g.food.count(it), p = pic(it.kind); return it.dry ? [p + I.to + I.bridge] : it.stuck > 1.2 ? [p + I.sides, '', true] : n < g.food.need(it) ? [p, `${n}／${g.food.need(it)}`] : [p + I.to + I.nest] }
const home = (k: string): Show => [pic(k) + I.to + I.nest]
export const mmss = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`
export const fast = (s: number): Star => [I.clock + mmss(s), (g) => g.clock <= s]
export const safe = (n: number): Star => [I.ant + (n ? `≤${n}` : I.heart), (g) => g.losses <= n]
const fin: Star = [I.ok, () => true]
/** 跳蛛戰：依牠的狀態提示該做什麼 */
/** 剩多少力氣：圖示底下一條短線，滿的時候不畫 */
const hp = (v: number) => (v >= 99 ? '' : `<i class="hb"><u style="width:${Math.max(4, Math.ceil(v / 5) * 5)}%"></u></i>`)
/** 身邊沒剩幾隻了：先回巢口叫人再打 */
const thin = (g: Game) => g.colony.followers < 3 && !g.colony.ants.some((a) => a.side === 0 && (a.st === 'latch' || a.st === 'attack' || a.st === 'fall' as string)) && g.colony.ownCount > 5
export const spiderStep = (leave?: (g: Game) => void): Step => ({ show: (g) => [pic('spider'), hp(g.spider.hp), ['warn', 'aim'].includes(g.spider.st)], at: (g) => (g.spider.active ? g.spider.c : null), hint: (g) => (g.spider.st === 'warn' ? 'rally' : g.spider.st === 'aim' ? 'dodge' : g.spider.st === 'hide' || g.spider.c.distanceTo(P(g)) > 95 ? null : thin(g) && g.spider.st === 'stalk' ? 'rally' : g.colony.followers && !g.colony.ants.some((a) => a.st === 'latch' || (a.st === 'attack' && a.side === 0)) && g.spider.st !== 'grab' ? 'bite' : null), done: (g) => !g.spider.active, leave })
/** 步行蟲：引牠撞硬物，翻倒才咬得動 */
export const beetleStep = (): Step => ({
  show: (g) => { const b = g.beetle; return b.st === 'flip' ? [pic('flip') + I.jaw] : b.st === 'wind' || b.st === 'charge' ? [pic('beetle') + I.sides, '', true] : b.st === 'roam' ? [pic('beetle')] : [pic('beetle') + I.to + I.wall] },
  at: (g) => { const b = g.beetle; if (!b.active) return null; if (b.st === 'flip' || b.st === 'roam') return b.c; return g.wallNear(P(g)) }, hint: (g) => (g.beetle.st === 'flip' && !g.colony.ants.some((a) => a.st === 'latch') ? 'bite' : g.beetle.st === 'wind' ? 'dodge' : thin(g) && g.beetle.st !== 'charge' ? 'rally' : null), done: (g) => !g.beetle.active })
/** 到水邊、湊人、搭橋、過橋 */
export const bridgeSteps = (tag: string): Step[] => {
  const bankTarget = V(), site = (g: Game) => K.narrow.reduce((a, b) => (hyp(a.x - P(g).x, a.z - P(g).z) < hyp(b.x - P(g).x, b.z - P(g).z) ? a : b)), over = (g: Game) => bank(P(g).x, P(g).z) > 0 && wet(P(g).x, P(g).z) > 2
  const far = (g: Game) => { const it = item(g, tag); return !!it && bank(it.c.x, it.c.z) > 0 }, lack = (g: Game) => Math.max(0, g.bridge.need(site(g).z) - g.colony.followers), shore = (g: Game) => { const s = site(g), k = bank(P(g).x, P(g).z); return bankTarget.set(water.cx(s.z) + k * (water.hw(s.z) + 5), 1, s.z) }
  /** 東西在對岸、橋散了，人還在這一岸 */
  const cut = (g: Game) => g.bridge.st === 'none' && !over(g) && far(g)
  return [
    { show: (g) => (lack(g) ? [I.ant, `${g.colony.followers}／${g.bridge.need(site(g).z)}`] : [I.bridge]), at: (g) => (lack(g) ? NEST : shore(g)), hint: (g) => (lack(g) && hyp(P(g).x, P(g).z) < 70 ? 'rally' : g.bridge.ready ? 'bite' : null), done: (g) => g.bridge.st !== 'none' || !item(g, tag) },
    { redo: () => true, show: (g) => (g.bridge.st === 'build' ? [pic('bridge'), '…'] : [pic('bridge') + I.to]), at: (g) => (g.bridge.st === 'on' ? g.bridge.b : g.bridge.a), rest: (g) => g.bridge.st === 'build', back: cut, done: (g) => over(g) || !item(g, tag) },
    { redo: far, back: cut, show: (g) => haul(g, tag), at: (g) => { const it = item(g, tag); return it?.dry && g.bridge.st === 'none' ? (lack(g) && !g.bridge.ready ? it.c : shore(g)) : it?.c ?? null }, hint: (g) => { const it = item(g, tag); if (it?.dry && g.bridge.st === 'none') return g.bridge.ready ? 'bite' : lack(g) ? 'rally' : null; return it && !g.player.grip && it.c.distanceTo(P(g)) < it.def.r + 14 ? 'bite' : null }, done: (g) => !item(g, tag) },
  ]
}

export const MISSIONS: Mission[] = [
  { id: 'm1', name: '第一口食物', pic: 'seed', map: 'yard', sky: 'clear', par: 120, stars: [fin, fast(120), [I.heart, (g) => g.hurts === 0]],
    setup: (g) => { g.food.add('seed', SPOT.seed.x, SPOT.seed.z, 'seed'); const k = 6, p = honeyStem.pts[k], r = honeyStem.rs[k]; g.food.add('dew', p.x + (r + 1.1), p.z, 'dew', p.y) },
    steps: [
      { show: [pic('seed')], at: at('seed'), done: (g) => !item(g, 'seed') || near(g, 'seed', 13) },
      { show: [pic('seed')], at: at('seed'), hint: () => 'bite', done: (g) => have(g)?.tag === 'seed' || !item(g, 'seed') },
      { show: home('seed'), at: (g) => (have(g) ? nest() : at('seed')(g)), done: (g) => !item(g, 'seed') },
      { show: [pic('dew') + I.up], at: at('dew'), hint: (g) => (!g.player.climbing && item(g, 'dew') && hyp(item(g, 'dew')!.c.x - P(g).x, item(g, 'dew')!.c.z - P(g).z) < 30 || near(g, 'dew', 9) ? 'bite' : null), done: (g) => have(g)?.tag === 'dew' || !item(g, 'dew') },
      { show: home('dew'), at: (g) => (have(g) ? nest() : at('dew')(g)), hint: (g) => (g.player.alt > 14 && have(g) ? 'bite' : null), done: (g) => !item(g, 'dew') },
    ] },
  { id: 'm2', name: '一起扛回家', pic: 'leg', map: 'yard', sky: 'clear', par: 130, stars: [fin, fast(130), [I.heave + '×4', (g) => g.rhythm.best >= 4]],
    setup: (g) => { const it = g.food.add('leg', SPOT.leg.x, SPOT.leg.z, 'leg'); it.yaw = 0.6 },
    steps: [
      { show: [pic('leg')], at: at('leg'), done: (g) => !item(g, 'leg') || near(g, 'leg', 26) },
      { show: [I.rally], at: at('leg'), done:g=>!!g.player.grip||!item(g,'leg') },
      { redo: () => true, show: (g) => haul(g, 'leg'), at: at('leg'), done: (g) => !item(g, 'leg') },
    ] },
  { id: 'm3', name: '繞開流沙', pic: 'cookie', map: 'yard', sky: 'clear', par: 210, stars: [fin, fast(210), safe(1)],
    setup: (g) => { const it = g.food.add('cookie', SPOT.cookie.x, SPOT.cookie.z, 'cookie'); it.locked = true; g.colony.rivals(SPOT.cookie.x, SPOT.cookie.z, 4, it) },
    steps: [
      { show: (g) => [I.ant, `${g.colony.followers}／${Math.min(6, g.colony.ownCount)}`], at: nest, hint: () => 'rally', done: (g) => g.colony.followers >= Math.min(6, g.colony.ownCount) },
      { show: [pic('cookie')], at: at('cookie'), done: (g) => near(g, 'cookie', 62) },
      { show: (g) => [pic('rival'), `${g.colony.ants.filter((a) => a.side === 1 && a.alive).length}`], at: (g) => g.colony.ants.find((a) => a.side === 1 && a.alive)?.b.c ?? null, hint: (g) => (g.colony.ants.some((a) => a.side === 0 && a.st === 'attack') ? null : g.colony.followers ? 'bite' : 'rally'), done: (g) => !g.colony.ants.some((a) => a.side === 1 && a.alive), leave: (g) => { const it = item(g, 'cookie'); if (it) it.locked = false } },
      { show: [I.rally], at: at('cookie'), done:g=>!!g.player.grip||!item(g,'cookie') },
      { redo: () => true, show: (g) => haul(g, 'cookie'), at: at('cookie'), done: (g) => !item(g, 'cookie') },
    ] },
  { id: 'm4', name: '雨前決戰', pic: 'spider', map: 'yard', sky: 'clear', par: 270, stars: [fin, fast(270), safe(4)],
    setup: (g) => { g.stormTo = 0.55; const it = g.food.add('berry', SPOT.berry.x, SPOT.berry.z, 'berry'); it.locked = true; g.spider.spawn() },
    steps: [
      { show: (g) => [I.ant, `${g.colony.followers}／${Math.min(10, g.colony.ownCount)}`], at: nest, hint: () => 'rally', done: (g) => g.colony.followers >= Math.min(10, g.colony.ownCount) },
      { show: [pic('berry')], at: at('berry'), done: (g) => g.spider.st !== 'hide' || !g.spider.active },
      spiderStep((g) => { const it = item(g, 'berry'); if (it) it.locked = false; g.startRain() }),
      { show: (g) => [haul(g, 'berry')[0] + I.rain, mmss(g.rainT), g.rainT < 30], at: at('berry'), hint: (g) => { const it = item(g, 'berry'); return it && g.food.count(it) < 4 && !g.player.grip && it.c.distanceTo(P(g)) < 24 ? 'bite' : null }, done: (g) => !item(g, 'berry') },
    ] },
]
export const KITCHEN: Mission[] = [
  { id: 'k1', name: '牆縫後面', pic: 'sugar', map: 'kitchen', sky: 'knight', par: 200, stars: [fin, fast(200), [I.bridge + '×1', (g) => g.bridges <= 1]],
    setup: (g) => { g.food.add('sugar', K.sugar.x, K.sugar.z, 'sugar') },
    steps: [{ show: [pic('sugar')], at: at('sugar'), done: (g) => wet(P(g).x, P(g).z) < 16 || near(g, 'sugar', 40) }, ...bridgeSteps('sugar')] },
  { id: 'k2', name: '會走路的房子', pic: 'robot', map: 'kitchen', sky: 'kmorning', par: 190, stars: [fin, fast(190), [pic('robot') + '≤2', (g) => g.robot.caught <= 2]],
    setup: (g) => { g.food.add('cheese', K.cheese.x, K.cheese.z, 'cheese'); g.robot.start(9, 24, [0, 1]) },
    steps: [
      { show: [pic('cheese')], at: at('cheese'), done: (g) => g.robot.st !== 'idle' || near(g, 'cheese', 24) },
      { show: (g) => (g.robot.danger(P(g).x, P(g).z, 6) ? [pic('robot') + I.to + I.wall, '', true] : [pic('cheese')]), at: (g) => (g.robot.danger(P(g).x, P(g).z, 6) ? g.robot.haven(P(g), _h) : at('cheese')(g)), rest: (g) => !g.robot.danger(P(g).x, P(g).z, 6), done: (g) => g.robot.sweeps >= 1 },
      { show: (g) => (g.robot.danger(P(g).x, P(g).z, 6) ? [pic('robot') + I.to + I.wall, '', true] : haul(g, 'cheese')), at: (g) => (g.robot.danger(P(g).x, P(g).z, 6) ? g.robot.haven(P(g), _h) : at('cheese')(g)), hint: (g) => (g.robot.st === 'warn' && g.colony.followers < 3 && g.colony.ants.some((a) => a.busy) ? 'rally' : g.colony.followers < 5 && hyp(P(g).x, P(g).z) < 60 && !g.food.count(item(g, 'cheese')!) ? 'rally' : null), done: (g) => !item(g, 'cheese') },
    ] },
  { id: 'k3', name: '咬不動的背甲', pic: 'beetle', map: 'kitchen', sky: 'knight', par: 240, stars: [fin, fast(240), safe(4)],
    setup: (g) => { g.beetle.spawn(K.beetle.x, K.beetle.z) },
    steps: [
      { show: (g) => [I.ant, `${g.colony.followers}／${Math.min(10, g.colony.ownCount)}`], at: nest, hint: () => 'rally', done: (g) => g.colony.followers >= Math.min(10, g.colony.ownCount) || !g.beetle.active },
      beetleStep(),
      { show: (g) => haul(g, 'beetle'), at: at('beetle'), hint: (g) => { const it = item(g, 'beetle'); return it && g.food.count(it) < 4 && !g.player.grip && it.c.distanceTo(P(g)) < 30 ? 'bite' : null }, done: (g) => !item(g, 'beetle') },
    ] },
]
/** 還沒送到渡口的花瓣 */
export const petals = (g: Game) => g.food.items.filter((i) => i.kind === 'petal' && !i.done)
/** 三片花瓣扛到渡口，鋪成浮橋 */
export const raftStep = (): Step => ({
  show: (g) => { const p = g.player.grip, n = p ? g.food.count(p) : 0; return p && n < g.food.need(p) ? [pic('petal') + I.ant, `${n}／${g.food.need(p)}`] : [pic('petal') + I.to + I.bridge, dots(g.pot.raft, 3)] },
  at: (g) => { if (g.player.grip) return B.dock; const c = P(g), l = petals(g).filter((i) => g.food.count(i) < g.food.need(i)).sort((a, b) => a.c.distanceTo(c) - b.c.distanceTo(c)); return l[0]?.c ?? (g.pot.raft < 3 ? (petals(g)[0]?.c ?? B.dock) : null) },
  hint: (g) => { if (g.player.grip) return null; const c = P(g); return petals(g).some((i) => i.c.distanceTo(c) < i.def.r + 14 && g.food.count(i) < g.food.need(i)) ? 'bite' : g.colony.followers < 5 && hyp(c.x, c.z) < 60 ? 'rally' : null }, done: (g) => g.pot.raft >= 3 && !!water.bridges.length })
/** 守住牧場：踩著拍子把瓢蟲晃下去 */
export const ladyStep = (waves: number): Step => ({
  show: (g) => {
    const p = g.pot, l = p.ladies
    if (p.retryWave) return [I.heave + (g.coach.passed('beat') ? I.ok : '×2') + I.to + pic('lady') + (l.out ? I.ok : '×1'), p.soon ? I.clock + p.soon : '', true]
    const progress = Math.min(waves, p.wave) + '／' + waves + ' 波'
    return [pic('lady') + (l.out ? I.ok : '×1'), (p.soon ? I.clock + p.soon + '　' : '') + progress, l.list.some(x => x.st === 'eat')]
  },
  at: (g) => g.pot.dance ? g.pot.ladies.first()!.b.c : pads[g.pot.raidPad].c,
  rest: (g) => !g.pot.dance && g.herd.under(P(g), -8) === g.pot.raidPad,
  /* 至少要自己踩翻一隻：牠們吃飽自己走掉的不算，再來一隻 */ done: (g) => { if (g.pot.left) return false; if (g.pot.ladies.out && g.coach.passed('beat')) return true; if (!g.herd.alive) g.herd.put(1, 5); g.pot.raid(1, [1], 2); g.pot.wave = waves; g.pot.retryWave = true; return false } })
const readyHoney = (g: Game) => g.herd.near(P(g), Infinity, x => x.milk >= 1 && x.pad >= 0 && x.fear <= 0)
export const milk = (n: number, tag = 'dew'): Step => ({
  show: (g) => [g.herd.carrying ? pic('aphid') + I.to + I.leaf : pic(tag) + (g.herd.cur || readyHoney(g) ? '' : I.clock), `${Math.min(n, g.herd.honey - g.pot.mark)}／${n}`],
  at: (g) => {
    g.herd.goal = -1
    if (g.herd.carrying) return pads[g.herd.fresh()].c
    if (g.herd.cur) return g.herd.cur.p
    return readyHoney(g)?.p ?? g.herd.near(P(g), Infinity, x => x.pad >= 0)?.p ?? pads[g.herd.fresh()].c
  },
  hint: (g) => g.herd.carrying ? (g.pot.icon() === 'put' ? 'bite' : null) : (g.herd.cur || g.herd.ripe() ? 'hold' : null),
  done: (g) => g.herd.honey - g.pot.mark >= n && g.coach.passed('milk')
})
const relocate = (): Step => ({ show: (g) => [pic('aphid') + I.to + I.leaf, dots(g.herd.on(1), 6), g.herd.on(0) > 0 && !g.herd.carrying && g.herd.under(P(g)) === 0], at: (g) => { g.herd.goal = 1; return g.herd.carrying ? pads[1].c : (g.herd.near(P(g), 500, (a) => a.pad !== 1)?.p ?? pads[1].c) }, hint: (g) => (g.herd.carrying ? (g.herd.dropPad() === 1 ? 'bite' : null) : g.herd.move() ? 'bite' : null), done: (g) => g.herd.on(1) >= 6 && !g.herd.carrying && (g.coach.passed('move') || g.herd.on(1) === g.herd.alive), leave: (g) => { g.pot.mark = g.herd.honey } })
// 每一組最後一下固定花瓣。先召集，再按圖示交替拉、扣。
const weave = ['rally','bite','bite', 'bite','rally','bite','rally','bite', 'rally','rally','bite','rally','bite','bite','bite'] as const
const sockets = [120,146,172].map(x => V(x, 1, B.dock.z))
const weaveSteps: Step[] = weave.map((key,i) => {
  const stage = i < 3 ? 0 : i < 8 ? 1 : 2, end = [3,8,15][stage]
  const icon = (k: string) => k === 'rally' ? I.rally : I.bridge
  const start = [0,3,8][stage]
  const progress: Show = [weave.slice(i, Math.min(i+2,end)).map(icon).join(I.to), dots(stage,3) + ' ' + (i-start) + '／' + (end-start)]
  return {
    show: g => g.wave === weave.length ? [I.clock, dots(3,3)] : progress, at: () => sockets[stage],
    hint: () => key,
    done: g => g.wave > i && (i < weave.length-1 || g.pot.joined)
  }
})
export function weavePress(g: Game, bite: boolean, rally: boolean) {
  const i = g.step
  if (g.wave !== i || !weave[i] || !(bite || rally)) return
  if (bite === rally) {
    g.hurts++; g.coach.miss(); g.hud.toast(I.bridge,'×','warn',.5); g.audio.play('splash',.4)
    return
  }
  rally=weave[i]==='rally'
  g.wave++
  if (g.coach.helping) g.pot.mark = 1
  g.audio.play(rally ? 'rally' : 'hook'); g.buzz(12)
  if ([3,8,15].includes(g.wave)) {
    if (!g.pot.mark) g.coach.learn('weave')
    g.pot.mark = 0
    g.pot.launchPetal()
  }
}
export function floodMission(hard = false, daily = false): Mission {
  const par = daily ? 60 : hard ? 190 : 95
  return { id: daily ? 'day-flood' : hard ? 'b8' : 'b7', name: daily ? '雨夜排洪' : hard ? '蟻后大遷徙' : '雨夜地下城',
    pic: hard ? 'princess' : 'cocoon', map:'pot', sky:'brain', par,
    stars: [fin,fast(par),[I.rain + ' ×0',g => !g.hurts && !g.burrow?.sim.assisted]],
    setup: () => {}, steps: Array.from({length: daily ? 2 : hard ? 5 : 3}, () =>
      ({ show:[I.dig], done:g => !!g.burrow && g.burrow.sim.flood >= 8 })) }
}
export function livingMission(raft=false,daily=false):Mission {
  const par=daily?53:raft?155:85
  return { id:daily?'day-chain':raft?'b10':'b9', name:daily?'急流接力':raft?'暴雨蟻筏':'活的橋',
    pic:raft?'raft':'bridge', map:'pot', sky:raft?'bsunset':'bmorning', par,
    stars:[fin,[I.clock+mmss(par),g=>g.clock<=par && !g.living?.sim.assisted],
      [I.heart+' ×0',g=>!g.hurts && !g.living?.sim.assisted]],
    setup:()=>{}, steps:Array.from({length:daily?8:raft?26:12},()=>({show:[I.bridge],done:g=>!!g.living?.sim.complete})) }
}
export function gardenMission(hard=false,daily=false):Mission {
  const par=daily?180:hard?231:145
  return {id:daily?'day-garden':hard?'b13':'b12',name:daily?'菌圃補給':hard?'風中的菌圃':'切葉歸巢',
    pic:hard?'dew':'petal',map:'pot',sky:hard?'bsunset':'bmorning',par,
    stars:[fin,[I.clock+mmss(par),g=>g.clock<=par&&!g.garden?.sim.assisted],
      [I.wind+' ×0',g=>!g.hurts&&!g.garden?.sim.assisted]],
    setup:()=>{},steps:(hard?[I.jaw,I.wind,I.garden]:[I.jaw,I.leaf,I.nest])
      .map(icon=>({show:[icon],done:g=>!!g.garden?.sim.finish}))}
}
export function moveMission(daily=false):Mission {
  const par=daily?196:211
  return { id:daily?'day-march':'b11', name:daily?'樹根護送':'大搬家', pic:'cocoon', map:'pot', sky:'bmorning', par,
    stars:[fin,[I.clock+mmss(par),g=>g.clock<=par && !g.march?.sim.assisted],
      [I.rain+' ×0',g=>!g.hurts && !g.march?.sim.assisted]],
    setup:()=>{}, steps:[pic('cocoon'),I.file,I.nest].map(icon=>({show:[icon],done:g=>!!g.march?.sim.finish})) }
}
export const POT: Mission[] = [
  { id: 'b1', name: '花瓣浮橋', pic: 'petal', map: 'pot', sky: 'brain', par: 240, stars: [fin, fast(240), [I.rain + '≤6', (g) => g.pot.rain.hits <= 6]],
    setup: (g) => { B.petals.forEach((p, i) => { g.food.add('petal', p.x, p.z, 'petal' + i) }); g.pot.rain.on = 1; g.food.add('dew', B.far.x + 13, B.far.z + 3, 'dew'); g.herd.put(0, 5) },
    steps: [raftStep(),
      { show: [pic('raft') + I.to], at: () => B.far, done: (g) => (bank(P(g).x, P(g).z) > 0 && wet(P(g).x, P(g).z) > 4) || !item(g, 'dew'), leave: (g) => { g.pot.rain.on = 0.6 } },
      { show: [pic('dew')], at: at('dew'), hint: (g) => (near(g, 'dew', 14) ? 'bite' : null), done: (g) => have(g)?.tag === 'dew' || !item(g, 'dew') },
      { show: home('dew'), at: (g) => (have(g) ? nest() : at('dew')(g)), done: (g) => !item(g, 'dew') },
    ] },
  { id: 'b2', name: '蜜露牧場', pic: 'aphid', map: 'pot', sky: 'bmorning', par: 200, stars: [fin, fast(180), [pic('dew') + '×4', (g) => g.herd.best >= 4]],
    setup: (g) => { g.pot.build(3); g.herd.put(0, 8); g.herd.wilt[0] = 0.4; g.herd.thirst = 0.4 },
    steps: [
      { show: [pic('aphid')], at: () => pads[0].c, done: (g) => g.herd.under(P(g), -4) === 0 },
      { ...milk(8), leave: (g) => { g.herd.wilt[0] = 0.78; g.pot.mark = g.herd.honey } },
      relocate(),
      { redo: (g) => g.herd.on(1) < 6, ...milk(16) },
    ] },
  { id: 'b3', name: '踩翻瓢蟲', pic: 'lady', map: 'pot', sky: 'bnoon', par: 170, stars: [fin, [pic('aphid') + '≥7', (g) => g.herd.alive >= 7], [I.heave + '×4', (g) => g.rhythm.best >= 4]],
    setup: (g) => { g.pot.build(3); g.herd.put(1, 10); g.herd.thirst = 0.2; g.pot.raid(1, [1, 1, 2], 6) },
    steps: [
      { show: (g) => [I.ant, `${g.colony.followers}／${Math.min(8, g.colony.ownCount)}`], at: nest, hint: () => 'rally', done: (g) => g.colony.followers >= Math.min(8, g.colony.ownCount) || g.pot.ladies.active },
      ladyStep(3),
    ] },
  { id: 'b4', name: '婚飛', pic: 'princess', map: 'pot', sky: 'bsunset', par: 170, stars: [fin, fast(170), [I.mote + '≥9', (g) => g.pot.flight.got >= 9]],
    setup: (g) => { g.pot.build(3); g.herd.put(1, 8); g.pot.flight.start() },
    steps: [
      { show: [pic('princess') + I.up], at: ramp, hint: (g) => (g.pot.flight.top ? 'hold' : null), done: (g) => g.pot.flight.st !== 'walk' },
      { show: (g) => [I.mote, `${g.pot.flight.got}／${MOTES}`], at: (g) => g.pot.flight.target(_h), done: (g) => g.pot.flight.st !== 'fly' },
      { show: (g) => (g.pot.flight.st === 'shed' ? [I.wing, dots(4 - g.pot.flight.left, 4)] : [I.dig, `${Math.round(g.pot.flight.dug * 100)}%`]), at: () => B.nest2, done: (g) => g.pot.founded },
      { show: [I.nest + I.phero + I.nest], at: nest, done: (g) => g.pot.road },
    ] },
  { id: 'b5', name: '守護蜜田', pic: 'lady', map: 'pot', sky: 'bsunset', par: 260,
    stars: [fin, fast(260), [pic('lady') + I.jaw + '×0', (g) => !g.pot.ladies.eaten]],
    setup: (g) => { g.pot.build(3); g.herd.put(0, 10); g.herd.thirst = 0 },
    steps: [
      { show: [I.rally + I.ant], at: nest, hint: () => 'rally', done: (g) => g.colony.followers > 0 },
      { show: [pic('raft') + I.to + pic('aphid')], at: () => pads[0].c, done: (g) => g.herd.under(P(g), -4) === 0 },
      { ...milk(24), leave: (g) => { g.herd.wilt[0] = 0.78 } },
      { ...relocate(), leave: (g) => { g.herd.goal = -1; g.pot.raid(1, [1, 1, 2, 1, 2, 2, 1, 2], 8) } },
      { ...ladyStep(8), leave: (g) => {
        // 守完才重新計蜜。全數被吃掉時仍能復耕，損失保留在星等條件。
        if (!g.herd.on(1)) g.herd.put(1, 5)
        g.pot.mark = g.herd.honey
      } },
      milk(28),
    ] },
  { id: 'b6', name: '花瓣拼橋', pic: 'raft', map: 'pot', sky: 'bsunset', par: 60,
    stars: [fin, fast(60), [I.no + ' 0', g => !g.hurts]],
    setup: g => g.player.spawn(B.dock.x - 8, B.dock.z, 1, 0), steps: weaveSteps },
  floodMission(), floodMission(true), livingMission(), livingMission(true), moveMission(), gardenMission(), gardenMission(true),
]
/** 木牌只能從牌腳正面走上去：從旁邊靠近就先繞到前面 */
function ramp(g: Game) { const p = P(g), a = board.a, d = board.dir, h = hyp(d.x, d.z), x = p.x - a.x, y = p.y - a.y, z = p.z - a.z, t = x * d.x + y * d.y + z * d.z, s = (x * d.z - z * d.x) / h, w = Math.abs(s), f = (x * d.x + z * d.z) / h, k = Math.sign(s) || 1, to = (F: number, S: number) => _h.set(a.x + (d.x * F + d.z * S) / h, a.y, a.z + (d.z * F - d.x * S) / h)
  return (w < 14 && t > -4 && y > d.y * t - 3) || (w < 10 && f < 2) ? board.b : f < -4 ? to(-12, 0) : w < 20 ? to(f, k * 28) /* 在牌子底下：先往旁邊出來 */ : to(-14, k * 22) }
/** 從新家畫路回老家：離開了先帶回去，斷掉了指著斷的那一端 */
const road = (g: Game) => from(g, B.nest2, 26, 46)
export const CH = [MISSIONS, KITCHEN, POT]
/** 每章的地圖，與存檔裡記進度的欄位 */
export const CMAP: MapId[] = ['yard', 'kitchen', 'pot'], DONE = ['mission', 'ch2', 'ch3'] as const
const _h = V()
export const SPOTS_FREE = [SPOT.leg, SPOT.cookie, SPOT.berry, V(-90, 0, 210), V(235, 0, 120), V(-60, 0, -230)].map((p) => ({ x: p.x, z: p.z }))
export const SPOTS_KIT = [K.sugar, K.cheese, K.nut, K.jam, V(-150, 0, 300), V(330, 0, 170)].map((p) => ({ x: p.x, z: p.z }))
/** 按「開始」會進哪一關：先接著目前這一章，再照順序找還沒破完的 */
export function nextRun(s: { chap: 0 | 1 | 2; mission: number; ch2: number; ch3: number }): { kind: 'story'; ch: 0 | 1 | 2; i: number } | { kind: 'free'; map: MapId } { for (const c of [s.chap, 0, 1, 2] as const) if (s[DONE[c]] < CH[c].length) return { kind: 'story', ch: c, i: s[DONE[c]] }; return { kind: 'free', map: CMAP[s.chap] } }
