import type { Game } from '../game/game'
import { dist, wrap, type P2 } from '../game/creature'
import { CROSS_Z, GORGE_LEN, gorgeAt, gorgePt, riverDist, riverX, safePath } from '../render/field'
import { make, harder, type TripType } from '../game/daily'
import type { Hare } from '../game/hare'
import type { Musk } from '../game/musk'
import { hyp } from '../core/num'
/** 自動試玩：照玩家看得到的目標操作，用來驗證整條流程走得完 */
export function bot(g: Game) {
  let cd = 0; const I = g.input; const tap = (a: string, wait = 1) => { if (cd <= 0) { I.pressed.add(a); cd = wait } }
  let jx = 0, jz = 0, jt = 0, jam = 0, side = 1   // 頂到樹一直沒前進就繞一下，跟人一樣
  const to = (p: P2, mag: number) => { const q = g.player.pos; if (g.env.t - jt > 1) { if (jam <= 0 && hyp(q.x - jx, q.z - jz) < .5 && jt > 0 && mag > .5) { jam = 1.3; side = -side } jx = q.x; jz = q.z; jt = g.env.t } if (jam > 0) jam -= 1 / 30; const a = Math.atan2(p.x - g.player.pos.x, p.z - g.player.pos.z), av = g.stage.forest.avoid(g.player.pos.x, g.player.pos.z, Math.sin(a), Math.cos(a), 4), d = wrap(g.camYaw - a - av * .8 - (jam > 0 ? side * 1.35 : 0)); I.mx = Math.sin(d); I.my = Math.cos(d); I.mag = mag }
  /** 新玩法：雪兔、麝牛、峽谷、巡守 */
  const trips = (_dt: number) => {
    const m = g.mission as any, s = m.step as string, P = g.player, ty = m.T!.type as TripType, d0 = (p: P2) => dist(p, P.pos)
    if (ty === 'hare') { const h = (m.hares as Hare[]).filter((q) => !q.gone && q.state !== 'caught').sort((a, b) => (a.state === 'run' ? 0 : 60) + d0(a.pos) - (b.state === 'run' ? 0 : 60) - d0(b.pos))[0]; if (!h) return; const d = d0(h.pos); if (h.state === 'run') { if (g.stalk) tap('stalk', .3); if (g.lastOrder !== 'flank') { I.order = 'flank'; g.lastOrder = 'flank' } const k = Math.min(.6, d / 14), q = { x: h.pos.x + Math.sin(h.yaw) * h.speed * k, z: h.pos.z + Math.cos(h.yaw) * h.speed * k }; to(q, g.sta > .1 ? 1.3 : .95); if (d < 5.2 && h.open && Math.abs(wrap(Math.atan2(h.pos.x - P.pos.x, h.pos.z - P.pos.z) - P.yaw)) < .9) tap('pounce', .9) } else if (d < 15) { if (!g.stalk) tap('stalk', .5); to(h.pos, .8); if (d < 3.6) tap('pounce', 1.2) } else to(h.pos, .95); return }
    if (ty === 'musk') {
      const R = m.ring, o = R.old as Musk; if (s === 'near') { to(R.c, d0(R.c) > 50 ? 1.2 : .9); return } if (s === 'ring') { const f = R.gap; if (f && R.focus === P && (f.act === 'warn' || f.act === 'charge')) { const a = Math.atan2(P.pos.x - f.pos.x, P.pos.z - f.pos.z) + 1.35; to({ x: P.pos.x + Math.sin(a) * 6, z: P.pos.z + Math.cos(a) * 6 }, 1.3); return } const gp = R.gapAt(); if (gp && f.act !== 'warn') { to(gp, 1.3); if (d0(gp) < 4.2) tap('pounce', 1.6); if (g.lastOrder !== 'drive' && cd <= 0) { I.order = 'drive' } return } const a = Math.atan2(P.pos.x - R.c.x, P.pos.z - R.c.z) + .35; to({ x: R.c.x + Math.sin(a) * 10.5, z: R.c.z + Math.cos(a) * 10.5 }, .9); if (g.howlCd <= 0 && R.press > 2) tap('howl', 6); return }
      if (s === 'chase') { const a = o.yaw + Math.PI * .72, rel = Math.abs(wrap(Math.atan2(P.pos.x - o.pos.x, P.pos.z - o.pos.z) - o.yaw)), q = { x: o.pos.x + Math.sin(a) * 2.6, z: o.pos.z + Math.cos(a) * 2.6 }; if (rel > 1.2 && d0(o.pos) < 5) { to(o.pos, .9); tap('pounce', 1.5) } else to(d0(o.pos) > 9 ? { x: o.pos.x + Math.sin(o.yaw) * 4, z: o.pos.z + Math.cos(o.yaw) * 4 } : q, g.sta > .12 ? 1.3 : .95) } return }
    if (ty === 'gorge') { const A = gorgeAt(P.pos.x, P.pos.z); if (s === 'climb') { const q = gorgePt(A.s - 14); to(A.s > 58 ? q : m.lost.pos, m.noise > .55 ? .4 : .72); return } if (s === 'dig') { if (d0(m.lost.pos) > 2.1) to(m.lost.pos, .7); else tap('pounce', .4); return } if (s === 'run') { let d = A.s > GORGE_LEN - 62 ? -12 : 0; const l = m.ava.logs.find((k: any) => k.s > A.s && k.s - A.s < 3.4); if (l) tap('pounce', 1); for (const sl of m.slabs) if (sl.done && sl.s > A.s - 2 && sl.s - A.s < 26) d = -sl.side * 3; to(gorgePt(Math.min(GORGE_LEN - 12, A.s + 12), d), g.sta > .06 ? 1.3 : .95) } return }
    const q = m.posts[m.n] as P2; if (s === 'walk') { if (d0(q) > 2.4) to(q, .95); else if (m.read < 1) I.scent = true; else tap('pounce', 1.8) } else if (s === 'lone') { const d = d0(m.lone.pos); if (d > 7) to(m.lone.pos, d > 14 ? .62 : .42); else if (!g.stalk && P.speed < .3) tap('stalk', 1) } else if (s === 'duel') { if (m.rt > m.T1 - .02) tap('howl', .5) } else if (s === 'fight') { const r = g.rivals.filter((k) => !k.leave).sort((a, b) => d0(a.pos) - d0(b.pos))[0]; if (g.howlCd <= 0) tap('howl', 1); else if (r) { to(r.pos, .95); if (d0(r.pos) < 4) tap('pounce', 2) } }
  }
  /** 春天：帶小狼、浮冰、母熊、守領地 */
  const spring = (): boolean => {
    const m = g.mission as any, s = m.step as string, P = g.player, ty = m.T!.type as TripType, d0 = (p: P2) => dist(p, P.pos), yaw = (p: P2) => Math.atan2(p.x - P.pos.x, p.z - P.pos.z)
    if (m.T.story === 11) {
      if (s === 'call') tap('howl', .5)
      else if (g.hud.asks === 'scent') I.scent = true
      else if (g.hud.asks === 'pounce') tap('pounce', .5)
      else if (g.goal) to(g.goal, .95)
      return true
    }
    if (ty === 'cub') { if (g.stalk && s !== 'hide') { tap('stalk', .4); return true } if (s === 'walk') { to(m.L.p, .72); return true } const L = m.L, ready = m.count() > 0 && m.ne === m.nl
      if (s === 'leap') { const q = m.rel(P.pos), e = q.f > 0 ? 1 : -1, at = (f: number) => ({ x: L.p.x + Math.sin(L.yaw) * f, z: L.p.z + Math.cos(L.yaw) * f }); if (ready) { to(at(-e * 3), .95); if (Math.abs(q.f) < 3 && Math.abs(q.s) < 2 && Math.abs(wrap(yaw(at(-e * 3)) - P.yaw)) < .5) tap('pounce', 1.4) } else { if (d0(at(e * 3.2)) > .8) to(at(e * 3.2), .5); if (m.kids.some((k: any) => k.fly > 0) && g.howlCd <= 0) tap('howl', 4) } }
      else if (s === 'vole') { const v = m.near(); if (v && ready) tap('pounce', 1.2); else if (!v) { const w = m.voles.filter((q: any) => !q.got).sort((a: any, b: any) => d0(a) - d0(b))[0]; if (w && d0(w) > 4) to(w, .5) } else if (m.kids.some((k: any) => k.fly > 0) && g.howlCd <= 0) tap('howl', 4) }
      else if (s === 'hide') { if (!g.stalk) tap('stalk', .6) } else if (s === 'stray') { if (g.carrying) to(m.base, .95); else if (m.lone?.st === 'stray') { to(m.lone.p.pos, 1.3); if (d0(m.lone.p.pos) < 2.2) tap('pounce', .5) } } return true }
    if (ty === 'floe') { if (s === 'shore') { if (g.goal) to(g.goal, .95); return true } if (s !== 'chase' && s !== 'back') return true; const T: P2 = s === 'chase' ? m.lost.p.pos : m.shore; if (s === 'chase' && m.can) { tap('pounce', .4); return true } const wet = riverDist(P.pos.x, P.pos.z); if (wet > 1.2 && s === 'chase') { to(Math.abs(T.z - P.pos.z) > 7 ? m.bank(T.z, m.from, 1) : T, 1.3); return true } const a = m.reach(yaw(T), g.carrying ? 5 : 5.4, .95); if (a) { const q = { x: P.pos.x + Math.sin(a.yaw) * 4, z: P.pos.z + Math.cos(a.yaw) * 4 }; to(q, .9); tap('pounce', .75) } else to(T, .5); return true }
    if (ty === 'sow') { if (s === 'sneak' || s === 'back') { const T = s === 'sneak' ? m.q.p.pos : m.from; if (m.mood === 'rise' || m.mood === 'look') return true; if (!g.stalk && s === 'sneak') { tap('stalk', .5); return true } to(T, .8); if (s === 'sneak' && d0(T) < 2.2) tap('pounce', .5); return true } if (g.stalk) tap('stalk', .4); if (s === 'fight' && g.bear && !g.bear.away && g.lastOrder !== 'drive' && cd <= 0) { I.order = 'drive'; g.lastOrder = 'drive'; cd = 1 } return s !== 'fight' }
    if (s === 'waves') { const r = m.near(); if (r) { to(r.pos, .95); if (d0(r.pos) < 4.2) tap('pounce', 1.5) } } else if (s === 'thief') { if (m.thief) { to(m.thief.pos, g.sta > .1 ? 1.3 : .95); if (d0(m.thief.pos) < 4.6) tap('pounce', 1.3) } else if (g.carrying) to(m.home, .95); else { to(m.q.p.pos, .9); if (d0(m.q.p.pos) < 2.2) tap('pounce', .5) } } else if (s === 'duel') { if (m.rt > m.T1 - .02) tap('howl', .5) } return true
  }
  return (dt: number) => {
    cd -= dt; I.mag = 0; I.scent = false; const btn = document.querySelector<HTMLElement>('.panel.on .card, .panel.on.dim .btn.main'); if (g.state === 'choose') { btn?.click(); return } if (g.state !== 'play' || g.inCine) return
    const m = g.mission!, s = m.step, P = g.player, H = g.herd, B = g.bear; if (g.hud.asks === 'scent' && g.coach.fresh('scent')) I.scent = true; if (g.hud.asks === 'look' && g.coach.fresh('look')) { (I as any).turn = true; g.looked += 6 } else (I as any).turn = false
    if (m.T && /^(cub|floe|sow|stand)$/.test(m.T.type)) { if (spring()) return } else if (m.T && m.T.type !== 'elk') { trips(dt); return }
    if (s === 'move') { I.mx = 0; I.my = 1; I.mag = .95 } else if (s === 'look') I.lookX += 6; else if (s === 'scent') I.scent = true; else if (s === 'howl') tap('howl', 6)
    else if (s === 'fir' && dist(g.goal!, P.pos) < 26) tap('howl', 6)
    else if (s === 'rivals') { const r = g.rivals.slice().sort((a, b) => dist(a.pos, P.pos) - dist(b.pos, P.pos))[0]; if (g.howlCd <= 0) tap('howl', 1); else if (r) { to(r.pos, .95); if (dist(r.pos, P.pos) < 4) tap('pounce', 2) } }
    else if (H && H.active) {
      const T = H.members.find((d) => d.weak)!; const D = dist(H.center, P.pos)
      if (s === 'near' || s === 'observe') { // 繞到側面再靠近
        const side = { x: H.center.x + 62, z: H.center.z + 8 }; if (s === 'near' && P.pos.z < H.center.z - 20) to({ x: H.center.x + 78, z: H.center.z }, .95); else if (D > 66) to(side, .8); else { if (!g.stalk) tap('stalk', 1); g.camYaw = Math.atan2(T.pos.x - P.pos.x, T.pos.z - P.pos.z) } }
      else if (s === 'flank') { if (g.lastOrder !== 'flank') { I.order = 'flank'; g.lastOrder = 'flank' } g.camYaw = Math.atan2(T.pos.x - P.pos.x, T.pos.z - P.pos.z) }
      else if (s === 'plan' || s === 'drive') { if (s === 'plan' && g.coach.owes('flank')) { I.order = 'flank'; return } if (g.lastOrder !== 'drive' && cd <= 0) { I.order = 'drive'; cd = 2 } const d = dist(T.pos, P.pos); to(T.pos, d > 6 && g.sta > .1 ? 1.3 : .95); if (d < 4) tap('pounce', 1.4) }
      else if (s === 'bay') { const a = T.yaw + Math.PI * .8, q = { x: T.pos.x + Math.sin(a) * 3, z: T.pos.z + Math.cos(a) * 3 }; const rel = Math.abs(wrap(Math.atan2(P.pos.x - T.pos.x, P.pos.z - T.pos.z) - T.yaw)); if (rel > 1.4 && dist(T.pos, P.pos) < 4.6) { to(T.pos, .3); tap('pounce', 1.6) } else to(q, .9) }
    } else if (g.pups.length && s !== 'home') {
      const w = g.pups.find((q) => q.inWater > 0); if (w) { to(w.pos, .7); if (dist(w.pos, P.pos) < 3.2) tap('pounce', .6); return } const lag = g.pups.reduce((n, q) => Math.max(n, dist(q.pos, P.pos)), 0)
      if (g.gust > .25) { const f = g.pups.slice().sort((a, b) => b.cold - a.cold)[0]; if (dist(f.pos, P.pos) > 1.6) to(f.pos, .8); return } if (lag > 12) { if (g.howlCd <= 0) tap('howl', 4); return }
      const x = P.pos.x + 4, on = riverDist(x, CROSS_Z) < 4 && Math.abs(x - riverX(CROSS_Z)) < 30; to(on ? { x, z: safePath(x) } : g.goal || P.pos, on ? .5 : .62); if (g.carrying && !on) tap('pounce', 1)
    } else if (B) {
      if (B.away) { if (s === 'wait') { if (g.warmth < .85 && (m as any).away > 9) { if (!g.stalk) tap('stalk', 1) } else { if (g.stalk) tap('stalk', 1); I.scent = true } } return }
      const rel = wrap(Math.atan2(P.pos.x - B.pos.x, P.pos.z - B.pos.z) - B.yaw), d = dist(B.pos, P.pos); if (g.lastOrder !== 'drive' && cd <= 0) { I.order = 'drive'; g.lastOrder = 'drive'; cd = 1 }
      if (B.focus === P && (B.charging || B.state === 'warn')) { const a = Math.atan2(P.pos.x - B.pos.x, P.pos.z - B.pos.z) + (rel > 0 ? 1.1 : -1.1); to({ x: P.pos.x + Math.sin(a) * 6, z: P.pos.z + Math.cos(a) * 6 }, 1.3) } else if (Math.abs(rel) > 1.4 && d < 6) { to(B.pos, .9); tap('pounce', 2.2) } else { const a = B.yaw + Math.PI + (rel > 0 ? -.5 : .5) * 0, q = Math.atan2(P.pos.x - B.pos.x, P.pos.z - B.pos.z), n = q + Math.max(-.6, Math.min(.6, wrap(a - q))); to({ x: B.pos.x + Math.sin(n) * 5, z: B.pos.z + Math.cos(n) * 5 }, .95) }
    } else if (g.goal) { to(g.goal, g.sta > .4 && dist(g.goal, P.pos) > 14 ? 1.3 : .95) }
  }
}
/** 不畫面快轉：跑到章節改變、失敗或逾時，回傳每一步的時間與狀態 */
export async function auto(g: Game, m: number, cp = 0, limit = 400, go?: () => Promise<void>) {
  const q = g as any, log: string[] = []; g.noRender = true; g.input.fake = true; g.onDebug = bot(g); const nap = (ms: number) => new Promise((r) => setTimeout(r, ms)); await (go ? go() : g.begin(m, cp)); let T = 0, last = ''; const m0 = g.mission
  while (T < limit) {
    for (let i = 0; i < 15; i++) g.step(1 / 30); T += .5
    if (q.cineFn) { q.cineT += .5; if (q.cineT >= q.cineDur) { const e = q.cineEnd; q.cineFn = null; q.cineEnd = null; g.hud.cine(false); e?.() } }
    const s = `${g.state}/${g.mission?.step}`; if (s !== last) { log.push(`${T.toFixed(0)}s ${s} @${g.player.pos.x.toFixed(0)},${g.player.pos.z.toFixed(0)} 溫${g.warmth.toFixed(2)} 傷${g.hp.toFixed(2)} 飽${g.food.toFixed(2)}${g.bear ? ` 熊${g.bear.resolve.toFixed(2)} 肉${q.mission.left?.toFixed(2)}` : ''}${g.herd ? ` 警${g.herd.alert.toFixed(2)}${g.herd.state}` : ''}`); last = s }
    if (/feast|down|home|won|meet|safe|over|end|rest|call|bloom/.test(g.mission?.step || '')) await nap(60); if (g.mission !== m0) { log.push(`→ ${g.mission?.title}`); break } if (g.state === 'fail' || g.state === 'end') { log.push('結束 ' + document.querySelector('.panel h2')?.textContent); break } if (T % 10 === 0) await nap(1)
  }
  g.noRender = false; g.onDebug = null; g.input.fake = false; return { T, log }
}
/** 快轉到某章某步驟再過 extra 秒，然後恢復正常畫面（截圖用） */
export async function until(g: Game, m: number, cp: number, step: string, extra = 0, limit = 240, go?: () => Promise<void>) {
  const q = g as any; g.noRender = true; g.input.fake = true; g.onDebug = bot(g); await (go ? go() : g.begin(m, cp)); let T = 0, hit = -1
  while (T < limit) { g.step(1 / 30); for (const c of g.all()) c.render(1 / 30); T += 1 / 30; if (q.cineFn && (g.mission?.step !== step || hit >= 0 && extra > 0)) { q.cineT += 1 / 30; if (q.cineT >= q.cineDur) { const e = q.cineEnd; q.cineFn = null; q.cineEnd = null; g.hud.cine(false); e?.() } } if (hit < 0 && g.mission?.step === step) hit = T; if (hit >= 0 && T >= hit + extra) break; if (g.state !== 'play') break; if (/feast|down|safe|rest|call|bloom/.test(g.mission?.step || '') && Math.floor(T * 30) % 15 === 0) await new Promise((r) => setTimeout(r, 30)); if (Math.floor(T * 30) % 900 === 0) await new Promise((r) => setTimeout(r, 1)) }
  g.noRender = false; return { T: +T.toFixed(1), step: g.mission?.step, state: g.state }
}
/** 指定玩法開一趟（測試用） */
export const outing = (type: TripType, seed = 7, o: { hard?: boolean; cp?: number; region?: string; sky?: string; mods?: any[]; story?: number } = {}) => { let T = make('free-' + type, type, seed); if (o.region) T.region = o.region as any; if (o.sky) T.sky = o.sky; if (o.mods) T.mods = o.mods; if (o.story) T.story = o.story; if (o.hard) T = harder(T); return T }
