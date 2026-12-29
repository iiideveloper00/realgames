// 進行中的一局：暫停、離開、切到背景時記下來，下次從巢口接著玩
import type { Game, Run } from './game'
import type { FoodKind } from './foodgeo'
import type { PotSnap } from './pot'

export interface Snap {
  march?: import('./march').MarchSave
  living?: import('./living').LivingSave
  flood?: import('./flood').FloodSave
  run: Run; step: number; clock: number; got: number; stolen: number; hurts: number; losses: number; bridges: number; caught: number; best: number; wave: number; rain: number; w: number; s: number
  items: { k: FoodKind; x: number; y: number; z: number; t: string; l: boolean; p: boolean; /** 正在巢口切碎：還剩幾秒 */ e?: number; value?: number; scale?: number }[]; foes: { x: number; z: number; r: boolean }[]; boss: { k: 'spider' | 'beetle'; hp: number; x: number; z: number; sc: number } | null; /** 花盆關卡的浮橋、牧場、瓢蟲 */ pot?: PotSnap
}
/** 獵物正在被扛的時候不更新（沿用打倒牠之前的紀錄）；自由覓食與加碼時間不需要記 */
export function take(g: Game): Snap | null | undefined {
  if (!g.mission || g.run.kind === 'free' || g.encore >= 0 || g.doneT !== -1 || (g.mission.id === 'b4' && !g.pot.founded)) return null /* 飛行那段很短，重來就好；第二個巢挖好之後才記 */; if (g.spider.item || g.beetle.item || (g.boss.active && g.boss.hp <= 0)) return undefined
  const b = g.spider.active ? g.spider : g.beetle.active ? g.beetle : null, n = (v: number) => Math.round(v * 10) / 10
  return {
    run: g.run, step: g.step, clock: g.march || g.living || g.burrow || g.mission.id === 'b6' ? g.clock : n(g.clock), got: g.got, stolen: g.stolen, hurts: g.hurts, losses: g.losses, bridges: g.bridges, caught: g.robot.caught, best: g.rhythm.best, wave: g.wave, rain: n(g.rainT), w: g.colony.workers, s: g.colony.soldiers,
    items: g.food.items.filter((i) => !i.done && i.tag !== 'loot').map((i) => ({ k: i.kind, x: n(i.c.x), y: n(i.c.y), z: n(i.c.z), t: i.tag === 'snack' ? '' : i.tag, l: i.locked, p: i.perched, ...(i.kind === 'dew' ? { value: i.def.value, scale: i.o.scale.x } : {}), ...(i.eat > 0 ? { e: n(i.eat) } : {}) })),
    foes: g.colony.ants.filter((a) => a.side === 1 && a.alive && a.st !== 'loot').map((a) => ({ x: n(a.raid ? a.b.c.x : a.home.x), z: n(a.raid ? a.b.c.z : a.home.z), r: a.raid })), boss: b ? { k: b === g.spider ? 'spider' : 'beetle', hp: n(b.hp), x: n(b.c.x), z: n(b.c.z), sc: g.beetle.scale } : null, ...(g.march ? { march:g.march.snapshot() } : g.living ? { living:g.living.sim.snapshot() } : g.burrow ? { flood:g.burrow.sim.snapshot() } : g.pot.on ? { pot: g.pot.snap() } : {}),
  }
}
/** 關卡擺好之後套上紀錄。回傳接下來要做的步驟 */
export function apply(g: Game, s: Snap) {
  const S = g.mission!.steps, F = g.food; let k = Math.min(s.step, S.length - 1); for (let i = 0; i < k; i++) S[i].leave?.(g)
  if (s.pot && g.pot.on) g.pot.restore(s.pot); F.clear(); for (const i of s.items) { const it = F.add(i.k, i.x, i.z, i.t, i.p ? i.y : undefined); it.locked = i.l; it.eat = i.e ?? 0
    if (i.k === 'dew') {
      // 舊檔採蜜沒存品質；沒人接力時標籤也會清空。按完美採蜜補，地圖原生露珠仍是 5。
      const harvest = i.t === 'honey' || (!i.t && s.pot && s.pot.honey > 0)
      it.def = { ...it.def, value: i.value ?? (harvest ? 7 : it.def.value) }
      it.o.scale.setScalar(i.scale ?? 1)
    }
  }
  if (g.daily) g.colony.reset(s.w, s.s); else g.colony.removeRivals(); for (const f of s.foes) if (f.r) g.colony.raid(f.x, f.z, 1); else g.colony.rivals(f.x, f.z, 1, null)
  if (s.boss?.k !== 'spider') g.spider.gone(); else g.spider.hp = s.boss.hp; if (s.boss?.k === 'beetle') { g.beetle.spawn(s.boss.x, s.boss.z, s.boss.sc); g.beetle.hp = s.boss.hp } else g.beetle.gone()
  Object.assign(g, { clock: s.clock, got: s.got, stolen: s.stolen, hurts: s.hurts, losses: s.losses, bridges: s.bridges, wave: s.wave }); if (s.rain > 0) g.rainT = s.rain; g.robot.caught = s.caught; g.rhythm.best = s.best
  const k0 = k; while (k > 0 && S[k].redo?.(g)) k--; g.step = k; if (k < k0 && g.bridges > 0) g.bridges-- /* 橋要重搭：不算多搭一次 */
}
