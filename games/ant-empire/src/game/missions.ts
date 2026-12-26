// 兩章任務（草地四個、廚房三個）。每一步：目標（一張圖＋一個數字）、標記、手勢示範、完成條件。每日遠征也用同一種格式。
import { V } from '../core/math'
import { I, pic } from '../ui/icons'
import { wet, bank, water } from '../world/sdf'
import { SPOT, honeyStem, PITS, NEST, type MapId } from '../world/layout'
import { K } from '../world/kitchen'
import type { SkyId } from '../world/skies'
import type { Game } from './game'
import type * as THREE from 'three'

/** 左上角的目標：圖示、數字、要不要變紅閃一下。不寫句子 */
export type Show = [icon: string, val?: string, hot?: boolean]
export type Hint = 'stick' | 'bite' | 'phero' | 'rally' | 'drop' | 'dodge'
export interface Step { show: Show | ((g: Game) => Show); at?: (g: Game) => THREE.Vector3 | null; done: (g: Game) => boolean; hint?: (g: Game) => Hint | null; enter?: (g: Game) => void; leave?: (g: Game) => void; /** 接著玩的時候，如果這個成立就退回前一步 */ redo?: (g: Game) => boolean }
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
const through = (g: Game) => g.trails.list.some((t) => t.linked && t.nodes.some((n) => PITS.some((p) => Math.hypot(n.p.x - p.x, n.p.z - p.z) < p.r - 2)))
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
export const spiderStep = (leave?: (g: Game) => void): Step => ({ show: (g) => [pic('spider'), hp(g.spider.hp), ['warn', 'aim'].includes(g.spider.st)], at: (g) => (g.spider.active ? g.spider.c : null), hint: (g) => (g.spider.st === 'warn' ? 'rally' : g.spider.st === 'aim' ? 'dodge' : g.colony.followers && !g.colony.ants.some((a) => a.st === 'latch' || (a.st === 'attack' && a.side === 0)) && g.spider.st !== 'grab' ? 'bite' : null), done: (g) => !g.spider.active, leave })
/** 步行蟲：引牠撞硬物，翻倒才咬得動 */
export const beetleStep = (): Step => ({
  show: (g) => { const b = g.beetle; return b.st === 'flip' ? [pic('flip') + I.jaw] : b.st === 'wind' || b.st === 'charge' ? [pic('beetle') + I.sides, '', true] : b.st === 'roam' ? [pic('beetle')] : [pic('beetle') + I.to + I.wall] },
  at: (g) => { const b = g.beetle; if (!b.active) return null; if (b.st === 'flip' || b.st === 'roam') return b.c; return g.wallNear(P(g)) }, hint: (g) => (g.beetle.st === 'flip' && !g.colony.ants.some((a) => a.st === 'latch') ? 'bite' : g.beetle.st === 'wind' ? 'dodge' : null), done: (g) => !g.beetle.active })
/** 到水邊、湊人、搭橋、過橋 */
export const bridgeSteps = (tag: string): Step[] => {
  const site = (g: Game) => K.narrow.reduce((a, b) => (Math.hypot(a.x - P(g).x, a.z - P(g).z) < Math.hypot(b.x - P(g).x, b.z - P(g).z) ? a : b)), over = (g: Game) => bank(P(g).x, P(g).z) > 0 && wet(P(g).x, P(g).z) > 2
  const far = (g: Game) => { const it = item(g, tag); return !!it && bank(it.c.x, it.c.z) > 0 }
  return [
    { show: (g) => (g.colony.followers >= 8 ? [I.bridge] : [I.ant, `${g.colony.followers}／8`]), at: (g) => { const s = site(g); return g.colony.followers >= 8 ? V(water.cx(s.z) - water.hw(s.z) - 5, 1, s.z) : NEST }, hint: (g) => (g.colony.followers < 8 && Math.hypot(P(g).x, P(g).z) < 70 ? 'rally' : g.bridge.ready ? 'bite' : null), done: (g) => g.bridge.st !== 'none' || !item(g, tag) },
    { redo: () => true, show: (g) => (g.bridge.st === 'build' ? [pic('bridge'), '…'] : [pic('bridge') + I.to]), at: (g) => (g.bridge.st === 'on' ? g.bridge.b : g.bridge.a), done: (g) => over(g) || !item(g, tag) || g.bridge.st === 'none' },
    { redo: far, show: (g) => haul(g, tag), at: at(tag), hint: (g) => { const it = item(g, tag); return it && !g.player.grip && it.c.distanceTo(P(g)) < it.def.r + 14 ? 'bite' : null }, done: (g) => !item(g, tag) },
  ]
}

export const MISSIONS: Mission[] = [
  { id: 'm1', name: '第一口食物', pic: 'seed', map: 'yard', sky: 'clear', par: 120, stars: [fin, fast(120), [I.heart, (g) => g.hurts === 0]],
    setup: (g) => { g.food.add('seed', SPOT.seed.x, SPOT.seed.z, 'seed'); const k = 6, p = honeyStem.pts[k], r = honeyStem.rs[k]; g.food.add('dew', p.x + (r + 1.1), p.z, 'dew', p.y) },
    steps: [
      { show: [pic('seed')], at: at('seed'), hint: (g) => (g.walked < 24 ? 'stick' : null), done: (g) => near(g, 'seed', 13) },
      { show: [pic('seed')], at: at('seed'), hint: () => 'bite', done: (g) => have(g)?.tag === 'seed' || !item(g, 'seed') },
      { show: home('seed'), at: (g) => (have(g) ? nest() : at('seed')(g)), done: (g) => !item(g, 'seed') },
      { show: [pic('dew') + I.up], at: at('dew'), hint: (g) => (!g.player.climbing && item(g, 'dew') && Math.hypot(item(g, 'dew')!.c.x - P(g).x, item(g, 'dew')!.c.z - P(g).z) < 30 || near(g, 'dew', 9) ? 'bite' : null), done: (g) => have(g)?.tag === 'dew' || !item(g, 'dew') },
      { show: home('dew'), at: (g) => (have(g) ? nest() : at('dew')(g)), hint: (g) => (g.player.alt > 14 && have(g) ? 'bite' : null), done: (g) => !item(g, 'dew') },
    ] },
  { id: 'm2', name: '一起扛回家', pic: 'leg', map: 'yard', sky: 'clear', par: 130, stars: [fin, fast(130), [I.heave + '×4', (g) => g.rhythm.best >= 4]],
    setup: (g) => { const it = g.food.add('leg', SPOT.leg.x, SPOT.leg.z, 'leg'); it.yaw = 0.6 },
    steps: [
      { show: [pic('leg')], at: at('leg'), done: (g) => near(g, 'leg', 26) },
      { show: [I.phero + I.to + I.nest], at: nest, hint: (g) => (g.input.phero ? null : 'phero'), done: (g) => !item(g, 'leg') || linkedNear(g, item(g, 'leg')!.c) },
      { redo: () => true, show: (g) => haul(g, 'leg'), at: at('leg'), hint: (g) => (g.player.grip && g.rhythm.on && g.rhythm.best < 2 ? 'rally' : null), done: (g) => !item(g, 'leg') },
    ] },
  { id: 'm3', name: '繞開流沙', pic: 'cookie', map: 'yard', sky: 'clear', par: 210, stars: [fin, fast(210), safe(1)],
    setup: (g) => { const it = g.food.add('cookie', SPOT.cookie.x, SPOT.cookie.z, 'cookie'); it.locked = true; g.colony.rivals(SPOT.cookie.x, SPOT.cookie.z, 4, it) },
    steps: [
      { show: (g) => [I.ant, `${g.colony.followers}／${Math.min(6, g.colony.own.length)}`], at: nest, hint: () => 'rally', done: (g) => g.colony.followers >= Math.min(6, g.colony.own.length) },
      { show: [pic('cookie')], at: at('cookie'), done: (g) => near(g, 'cookie', 62) },
      { show: (g) => [pic('rival'), `${g.colony.ants.filter((a) => a.side === 1 && a.alive).length}`], at: (g) => g.colony.ants.find((a) => a.side === 1 && a.alive)?.b.c ?? null, hint: (g) => (g.colony.ants.some((a) => a.side === 0 && a.st === 'attack') ? null : g.colony.followers ? 'bite' : 'rally'), done: (g) => !g.colony.ants.some((a) => a.side === 1 && a.alive), leave: (g) => { const it = item(g, 'cookie'); if (it) it.locked = false } },
      { show: (g) => (through(g) ? [pic('antlion') + I.no, '', true] : [I.phero + I.to + I.nest]), at: nest, hint: (g) => (g.input.phero ? null : 'phero'), done: (g) => !item(g, 'cookie') || (linkedNear(g, item(g, 'cookie')!.c) && !through(g)) },
      { redo: () => true, show: (g) => haul(g, 'cookie'), at: at('cookie'), done: (g) => !item(g, 'cookie') },
    ] },
  { id: 'm4', name: '雨前決戰', pic: 'spider', map: 'yard', sky: 'clear', par: 270, stars: [fin, fast(270), safe(4)],
    setup: (g) => { g.stormTo = 0.55; const it = g.food.add('berry', SPOT.berry.x, SPOT.berry.z, 'berry'); it.locked = true; g.spider.spawn() },
    steps: [
      { show: (g) => [I.ant, `${g.colony.followers}／${Math.min(10, g.colony.own.length)}`], at: nest, hint: () => 'rally', done: (g) => g.colony.followers >= Math.min(10, g.colony.own.length) },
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
      { show: (g) => (g.robot.danger(P(g).x, P(g).z, 6) ? [pic('robot') + I.to + I.wall, '', true] : [pic('robot')]), at: (g) => (g.robot.danger(P(g).x, P(g).z, 6) ? g.robot.haven(P(g), _h) : null), done: (g) => g.robot.sweeps >= 1 },
      { show: (g) => (g.robot.danger(P(g).x, P(g).z, 6) ? [pic('robot') + I.to + I.wall, '', true] : haul(g, 'cheese')), at: (g) => (g.robot.danger(P(g).x, P(g).z, 6) ? g.robot.haven(P(g), _h) : at('cheese')(g)), hint: (g) => (g.robot.st === 'warn' && g.colony.followers < 3 && g.colony.ants.some((a) => a.busy) ? 'rally' : g.colony.followers < 5 && Math.hypot(P(g).x, P(g).z) < 60 && !g.food.count(item(g, 'cheese')!) ? 'rally' : null), done: (g) => !item(g, 'cheese') },
    ] },
  { id: 'k3', name: '咬不動的背甲', pic: 'beetle', map: 'kitchen', sky: 'knight', par: 240, stars: [fin, fast(240), safe(4)],
    setup: (g) => { g.beetle.spawn(K.beetle.x, K.beetle.z) },
    steps: [
      { show: (g) => [I.ant, `${g.colony.followers}／${Math.min(10, g.colony.own.length)}`], at: nest, hint: () => 'rally', done: (g) => g.colony.followers >= Math.min(10, g.colony.own.length) || !g.beetle.active },
      beetleStep(),
      { show: (g) => haul(g, 'beetle'), at: at('beetle'), hint: (g) => { const it = item(g, 'beetle'); return it && g.food.count(it) < 4 && !g.player.grip && it.c.distanceTo(P(g)) < 30 ? 'bite' : null }, done: (g) => !item(g, 'beetle') },
    ] },
]
export const CH = [MISSIONS, KITCHEN]
const _h = V()
export const SPOTS_FREE = [SPOT.leg, SPOT.cookie, SPOT.berry, V(-90, 0, 210), V(235, 0, 120), V(-60, 0, -230)].map((p) => ({ x: p.x, z: p.z }))
export const SPOTS_KIT = [K.sugar, K.cheese, K.nut, K.jam, V(-150, 0, 300), V(330, 0, 170)].map((p) => ({ x: p.x, z: p.z }))
