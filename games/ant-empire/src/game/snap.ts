import { Object3D } from 'three'
// 進行中的一局：暫停、離開、切到背景時記下來，下次從巢口接著玩
import type { Game, Run } from './game'
import type { FoodKind } from './foodgeo'
import type { PotSnap } from './pot'

export interface Snap {
  flight?: ReturnType<import('./flight').Flight['snapshot']>
  road?: number[][]
  carried?: number
  grip?: number
  bridge?: number[]
  garden?: import('./garden').GardenSave
  march?: import('./march').MarchSave
  living?: import('./living').LivingSave
  flood?: import('./flood').FloodSave
  run: Run; step: number; clock: number; got: number; stolen: number; hurts: number; losses: number; bridges: number; caught: number; best: number; wave: number; rain: number; w: number; s: number
  items: { k: FoodKind; x: number; y: number; z: number; t: string; l: boolean; p: boolean; /** 正在巢口切碎：還剩幾秒 */ e?: number; value?: number; scale?: number }[]; foes: { x: number; z: number; r: boolean; loot?: number[] }[]; boss: { k: 'spider' | 'beetle'; hp: number; x: number; z: number; sc: number } | null; /** 花盆關卡的浮橋、牧場、瓢蟲 */ pot?: PotSnap
}
/** 死亡演出被中斷時，續玩直接從可搬運的獵物開始。 */
export function take(g: Game): Snap | null | undefined {
  if ((!g.mission && g.run.kind !== 'free') || g.encore >= 0 || g.doneT !== -1) return null
  const items=g.food.items.filter(i=>!i.done&&i.tag!=='loot')
  const b = g.spider.active ? g.spider : g.beetle.active ? g.beetle : null, n = (v: number) => Math.round(v * 10) / 10
  const dead=b&&b.hp<=0, kind=b===g.spider?'spider':'beetle'
  const snap:Snap = {
    run: g.run, step: g.step, clock: g.garden || g.march || g.living || g.burrow || g.mission?.id === 'b6' ? g.clock : n(g.clock), got: g.got, stolen: g.stolen, hurts: g.hurts, losses: g.losses, bridges: g.bridges, caught: g.robot.caught, best: g.rhythm.best, wave: g.wave, rain: n(g.rainT), w: g.colony.workers, s: g.colony.soldiers,
    ...(g.bridge.st==='none'?{}:{bridge:[g.bridge.a.x,g.bridge.a.z,g.bridge.b.x,g.bridge.b.z,g.bridge.ants.length,g.bridge.built]}),
    ...(g.pot.flight.st!=='off'?{flight:g.pot.flight.snapshot()}:{}),
    ...(g.mission?.id==='b4'&&g.pot.founded&&g.trails.cur?{road:g.trails.cur.nodes.map(({p})=>[n(p.x),n(p.y),n(p.z)])}:{}),
    ...(g.player.carry?{carried:items.indexOf(g.player.carry)}:{}),
    ...(g.player.grip?{grip:items.indexOf(g.player.grip)}:{}),
    items: items.map((i) => ({ k: i.kind, x: n(i.c.x), y: n(i.c.y), z: n(i.c.z), t: i.tag === 'snack' ? '' : i.tag, l: i.locked, p: i.perched, ...(i.kind === 'dew' ? { value: i.def.value, scale: i.o.scale.x } : {}), ...(i.eat > 0 ? { e: n(i.eat) } : {}) })),
    foes: g.colony.ants.filter((a) => a.side === 1 && a.alive).map((a) => ({ x: n(a.raid ? a.b.c.x : a.home.x), z: n(a.raid ? a.b.c.z : a.home.z), r: a.raid, ...(a.st==='loot'?{loot:[a.home.x,a.home.z,a.t]}:{}) })), boss: b && !dead ? { k: b === g.spider ? 'spider' : 'beetle', hp: n(b.hp), x: n(b.c.x), z: n(b.c.z), sc: g.beetle.scale } : null, ...(g.garden ? { garden:g.garden.snapshot() } : g.march ? { march:g.march.snapshot() } : g.living ? { living:g.living.sim.snapshot() } : g.burrow ? { flood:g.burrow.sim.snapshot() } : g.pot.on ? { pot: g.pot.snap() } : {}),
  }
  if(dead)snap.items.push({k:kind,t:kind,x:b.c.x,y:b.c.y,z:b.c.z,l:false,p:false})
  return snap
}
/** 關卡擺好之後套上紀錄。回傳接下來要做的步驟 */
export function apply(g: Game, s: Snap) {
  const S = g.mission?.steps ?? [], F = g.food; let k = Math.max(0,Math.min(s.step, S.length - 1)); for (let i = 0; i < k; i++) S[i].leave?.(g)
  if (s.pot && g.pot.on) g.pot.restore(s.pot); F.clear(); for (const i of s.items) { const it = F.add(i.k, i.x, i.z, i.t, i.p ? i.y : undefined, i.k==='beetle'||i.k==='spider'?new Object3D():undefined); it.locked = i.l; it.eat = i.e ?? 0
    if (i.k === 'dew') {
      // 舊檔採蜜沒存品質；沒人接力時標籤也會清空。按完美採蜜補，地圖原生露珠仍是 5。
      const harvest = i.t === 'honey' || (!i.t && s.pot && s.pot.honey > 0)
      it.def = { ...it.def, value: i.value ?? (harvest ? 7 : it.def.value) }
      it.o.scale.setScalar(i.scale ?? 1)
    }
  }
  if (g.daily) g.colony.reset(s.w, s.s); else g.colony.removeRivals(); for (const f of s.foes) {
    if (!f.r) { g.colony.rivals(f.x,f.z,1,null); continue }
    g.colony.raid(f.x,f.z,1)
    const a=g.colony.ants.at(-1)!
    a.b.c.x=f.x; a.b.c.z=f.z
    if(Array.isArray(f.loot)&&f.loot.length===3&&f.loot.every(Number.isFinite)){
      a.home.set(f.loot[0],0,f.loot[1]); a.t=f.loot[2]; a.st='loot'; a.stole=true
    }
  }
  if (s.boss?.k !== 'spider') g.spider.gone(); else g.spider.hp = s.boss.hp; if (s.boss?.k === 'beetle') { g.beetle.spawn(s.boss.x, s.boss.z, s.boss.sc); g.beetle.hp = s.boss.hp } else g.beetle.gone()
  for(const it of F.items)if(it.kind==='beetle'||it.kind==='spider')g[it.kind].restoreCatch(it)
  if(s.road&&g.mission?.id==='b4'&&g.pot.founded&&k===3)g.trails.restoreRoad(s.road)
  if(s.flight&&g.mission?.id==='b4'&&!g.pot.founded)g.pot.flight.restore(s.flight)
  if(s.bridge&&(g.mission?.map==='kitchen'||g.run.kind==='free'&&g.run.map==='kitchen'))g.bridge.restore(s.bridge)
  const held=F.items[s.carried??-1],big=F.items[s.grip??-1]
  if(held&&!held.def.big&&!held.locked){g.player.carry=held;held.holder=g.player.b}
  if(big?.def.big&&!big.locked&&!big.eat){
    g.player.spawn(big.c.x,big.c.z)
    big.player=F.freeSlot(big,g.player.b.c);g.player.grip=big;g.colony.helpCarry(big)
  }
  Object.assign(g, { clock: s.clock, got: s.got, stolen: s.stolen, hurts: s.hurts, losses: s.losses, bridges: s.bridges, wave: s.wave }); if (s.rain > 0) g.rainT = s.rain; g.robot.caught = s.caught; g.rhythm.best = s.best
  const k0 = k; while (k > 0 && g.bridge.st==='none' && !g.player.grip && !F.items.some(i=>i.eat>0) && S[k].redo?.(g)) k--; g.step = k; if (k < k0 && g.bridges > 0) g.bridges-- /* 橋要重搭：不算多搭一次 */
}
