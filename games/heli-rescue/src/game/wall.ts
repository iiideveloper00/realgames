import type { Pose } from '../people/human'
import type { Ledge } from '../sea/land'
import type { Valley } from '../ships/valley'
import { clamp, damp, smooth, V, wrapPi } from '../core/math'
import { hasFac, save } from '../core/save'
import type { Stick } from '../heli/flight'
import type { Game, Npc } from './game'
/** 單輪貼壁：機身貼著岩壁懸停，右邊的輪子踩住岩棚，人從牆邊跑進機艙。
 *  玩家只做一件事：右搖桿往岩壁那邊輕輕推住。放掉就飄開，推太重會打滑，陣風來了要多推一點。 */
export class WallHover {
  /** 輪子踩住時機身的位置 */ tgt = V(); yaw: number; nx: number; nz: number; /** 0 還沒靠近、1 進入貼壁 */ k = 0; cap = false; /** 輪子踩住了 */ on = false; gap = 9; done = false; left = false
  /** 要推多少才貼得住（下限、上限） */ lo = 0.16; hi = 9; push = 0; gust = 0; private gT = 7; private gL = 0; private hardT = 0; private offT = 0; private idle = 0; /** 機長正在幫忙靠 */ get helping() { return this.help > 0 && this.cap && !this.done } private cool = 0; private help = 0; private cur: Npc | null = null; private halo; private dust = 0; slips = 0; wheel = V()
  constructor(private g: Game, public v: Valley, public L: Ledge, public people: { n: Npc; name: string }[], /** 陣風多強 */ private gusty = 0.5) {
    this.nx = L.n[0]; this.nz = L.n[1]; this.yaw = Math.atan2(this.nz, -this.nx); const e = v.at(...L.p); this.tgt.set(e.x + this.nx * 1.7 + Math.sin(this.yaw) * 1.4, e.y + 1.97, e.z + this.nz * 1.7 + Math.cos(this.yaw) * 1.4); this.halo = g.fx.addHalo([0.3, 1, 0.5], 0, 0.9, 0.012)
  }
  dispose() { this.g.fx.removeHalo(this.halo) }
  /** 還有幾個人在岩棚上 */ get waiting() { return this.people.length }
  /** 還在找位置：回傳 false，照平常飛；進入貼壁後由這裡接手搖桿 */
  tick(dt: number, st: Stick): boolean {
    const g = this.g, fl = g.fl, p = fl.pos, easy = save.assist === 0, fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), dx = p.x - this.tgt.x, dy = p.y - this.tgt.y, dz = p.z - this.tgt.z, along = dx * fx + dz * fz, gap = (this.gap = dx * this.nx + dz * this.nz), sp = Math.hypot(fl.vel.x, fl.vel.z); this.cool -= dt
    if (!this.cap) { this.k = damp(this.k, 0, 2, dt); this.halo.i = damp(this.halo.i, 0, 4, dt); if (this.left || this.cool > 0 || Math.hypot(dx, dz) > (easy ? 30 : 20) || Math.abs(dy) > 20 || sp > (easy ? 13 : 8) || gap < -1.2) return false; this.cap = true; this.idle = 0; g.setView('wall'); g.snd.clip(); if (g.winch.out) g.input.auto = -1 }
    this.k = damp(this.k, 1, 1.5, dt); const raw = st.right, near = gap < 5.5 && Math.abs(along) < 3 && Math.abs(dy) < 2.5; this.push = damp(this.push, raw, 9, dt)
    // 陣風：先聽到風聲、看到落葉，再被往外推
    const busy = near && this.people.length > 0; this.gT -= busy ? dt : 0; if (this.gT < 0) { this.gT = 6.5 + Math.random() * 4; this.gL = 1.9; if (this.gusty > 0.05) { g.snd.gust(this.gusty); g.shakeBy(0.25 + 0.3 * this.gusty) } } this.gL = Math.max(0, this.gL - dt); this.gust = this.gL > 0 ? Math.sin(this.gL / 1.9 * Math.PI) * this.gusty * (hasFac('camp3') ? 0.7 : 1) : 0
    this.lo = (easy ? 0.12 : 0.24) + this.gust * (easy ? 0.18 : 0.42); this.hi = easy ? 9 : 0.80 + this.gust * 0.3
    // 「輕鬆」：一直沒推，機長自己靠上去；人正在跑的時候也不會突然飄走
    const hand = g.hand, manual = Math.max(Math.abs(hand.fwd), Math.abs(hand.right), Math.abs(hand.up), Math.abs(hand.yaw)) > 0.1
    this.idle = busy && raw < 0.1 ? this.idle + dt : 0; if ((easy && g.can('rwall') && this.idle > 12) || (busy && (easy || !manual) && g.hud.les.takeHelp('rwall'))) this.help = 6; /* 自己貼住過了才幫忙 */ this.help = !easy && manual ? 0 : Math.max(0, this.help - dt); const u = this.help > 0 ? clamp(this.push, this.lo + 0.2, this.hi) : this.push
    // 往外推住一秒，或拉高：離開
    if (raw < -0.55 || st.up > 0.6) this.offT += dt; else this.offT = 0; if (this.offT > (this.done ? 0.35 : 1.1)) { if (this.done && (g.hand.right < -0.55 || g.hand.up > 0.6)) g.hud.les.win('rout'); this.release(); return true }
    const want = !near ? 3.2 : this.done ? 3.2 : u > this.lo ? -0.06 : 2.9, grip = this.on ? 0.55 : 1; let v = clamp((want - gap) * (want < 0 ? 1.1 : 0.8), -1.25, 1.0 * grip) + this.gust * (u > this.lo ? 0 : 1.3); if (want < 0 && gap > 0.05) v = Math.min(v, -0.22)
    if (u > this.hi && this.on) { this.hardT += dt; if (this.hardT > 0.55) { this.hardT = -1.2; this.slips++; g.slips++; g.shakeBy(0.8); g.snd.thud(0.8); g.buzz(60); g.damage(4, '輪子打滑'); this.puff(18); fl.vel.x += this.nx * 1.6; fl.vel.z += this.nz * 1.6; this.kick = 0.9 } } else this.hardT = Math.max(0, this.hardT - dt); this.kick = Math.max(0, this.kick - dt); if (this.kick > 0) v = 1.1
    // 換成機身座標的小指令：往牆是右邊
    const e = wrapPi(this.yaw - fl.heading), square = smooth(0.7, 0.15, Math.abs(e)), vf = clamp(-along * 0.7, -4, 4) + (near && !this.on ? st.fwd * 0.8 : 0); st.yaw = clamp(e * 1.5, -0.8, 0.8); fl.dock = true; fl.fine = true; fl.guide = 0; fl.sink = 0; fl.pull.setAll(0)
    /* 輪子要從岩棚上面跨過去才放下來：還沒過邊緣時比踩住的高度高一點，沉下去了就先升再靠，不然輪子會頂在岩棚側邊推不進去 */ const over = this.on ? 0 : clamp(0.14 + gap * 0.3, 0.14, 0.6); if (!this.on && gap > 0.15 && gap < 2.2 && dy < 0.05) v = Math.max(v, (1.35 - gap) * 0.9)
    if (gap > 7 || !near) v = clamp((3.2 - gap) * 0.45, -5, 3); { /* 機身有慣性：先算好會滑到哪裡，提早煞住，不會撞進岩壁 */ const vn = fl.vel.x * this.nx + fl.vel.z * this.nz, soft = gap + vn * 0.9; if (soft < want - 0.25) v = Math.max(v, Math.min(1.2, (want - 0.25 - soft) * 0.8)); const q = clamp((v - vn) * 2.4, -2.6, 3.4) * this.k, s = clamp((clamp(-along * 0.7, -2, 2) - (fl.vel.x * fx + fl.vel.z * fz)) * 1.2, -2, 2) * this.k; fl.aid.set(this.nx * q + fx * s, 0, this.nz * q + fz * s); fl.aiding = true } st.fwd = clamp(vf * square + (1 - square) * 0, -7, 7) / 7; st.right = clamp(-v * square, -7, 7) / 7; const y = this.tgt.y + over - p.y; st.up = clamp(y * 0.42, -0.5, 0.55); if (Math.abs(st.up) < 0.065) st.up = Math.abs(y) > 0.05 ? Math.sign(y) * 0.065 : 0; fl.floor = -99; fl.ceil = 400
    const was = this.on; this.on = gap < (was ? 0.55 : 0.24) && Math.abs(along) < 1.8 && Math.abs(dy) < 0.7 && u > this.lo * 0.7 && this.kick <= 0; if (this.on && !was) { g.snd.touch(); g.buzz(25); this.puff(7) }
    { const h = this.yaw, w = this.wheel.set(p.x + Math.cos(h) * 1.36 - Math.sin(h) * 1.4, this.tgt.y - 1.75, p.z - Math.sin(h) * 1.36 - Math.cos(h) * 1.4); this.halo.p.copyFrom(w); this.halo.i = damp(this.halo.i, near ? (this.on ? 2.1 : 1.1 + 0.8 * Math.sin(g.time * 7)) : 0, 8, dt); const c = this.halo.c as number[]; c[0] = this.hardT > 0.15 ? 1 : this.on ? 0.25 : 1; c[1] = this.hardT > 0.15 ? 0.15 : this.on ? 1 : 0.65; c[2] = this.on ? 0.45 : 0.12 }
    this.dust -= dt; if (near && this.dust < 0) { this.dust = this.on ? 0.5 : 0.8; this.puff(1 + Math.round(3 * this.gust)) }
    this.crowd(dt); return true
  }
  private kick = 0; get slipping() { return this.hardT > 0.15 || this.kick > 0 }
  private puff(n: number) { const g = this.g, w = this.wheel; g.fire.puff(g.v3(w.x - this.nx * 1.2, w.y + 0.1, w.z + (Math.random() - 0.5) * 3), n) }
  release() { this.cap = false; this.cool = 3.5; this.on = false; this.left = this.done; if (this.cur) { this.cur.to = null; this.cur.h.pose = 'kneel'; this.cur = null } const g = this.g; g.relax = true; g.setView('chase'); g.push(this.nx * 6, 2.2, this.nz * 6) }
  /** 一個接一個：踩住了才跑，飄開就先蹲下等 */
  dock(dt: number) {
    this.cap=this.on=true
    this.crowd(dt)
    if (this.done) this.release()
  }
  private crowd(_dt: number) {
    const g = this.g; if (!this.people.length) { if (!this.done && !this.cur) { this.done = true; g.praise() } return } const q = this.cur ?? this.people[0].n, d = g.door(1.75)
    if (this.on && g.can('rwall')) { if (!q.to) { this.cur = q; q.speed = 3.4; q.h.pose = 'run'; q.to = () => g.door(1.75); const nm = this.people[0].name; q.done = () => { this.people.shift(); this.cur = null; g.hop(q, nm) } } }
    else if (q.to && Math.hypot(q.p.x - d.x, q.p.z - d.z) > 1.1) { q.to = null; q.h.pose = 'kneel'; this.cur = null }
    for (let i = 0; i < this.people.length; i++) { const n = this.people[i].n; if (n === this.cur || n.to) continue; const pose: Pose = this.k > 0.4 && this.gap < 9 ? 'kneel' : 'wave'; if (n.h.pose !== pose) n.h.pose = pose; n.yaw = Math.atan2(g.fl.pos.x - n.p.x, g.fl.pos.z - n.p.z) }
  }
}
