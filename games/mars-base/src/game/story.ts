// 任務流程：六個任務、三十多個步驟。每一步只有一個圖示和三四個字；怎麼做靠標記、手勢和畫面，不寫說明。對白只留有情緒的短句。
import { at, sty } from '../ui/view'
import { PATH, RAD } from '../world/route'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { HOME, RATE, type Game, type Spot } from './game'
import { DishMini, DrillMini, ValveMini } from './mini'
import { LandMini } from './landing'
import { FINDS } from '../world/cave'
import { PAD, PIT } from '../world/route'
import { nextProj } from './growth'
import { TYPES } from './days'
import * as P from '../ui/panels'
import { ic } from '../ui/hud'
import { icon } from '../ui/icons'
import { FAR } from './exped'

import type { ModKind } from '../base/sim'

export interface Step { id: string; m: number; i: string; /** 要下車才能做 */ foot?: boolean; mi?: (g: Game) => string; t: string; s?: string | ((g: Game) => string); at?: (g: Game) => Vector3 | null; enter?: (g: Game, resume: boolean) => void; tick?: (g: Game, dt: number) => void; done: (g: Game) => boolean; exit?: (g: Game) => void; hab?: boolean; sleep?: boolean; gentle?: number; spots?: (g: Game) => Spot[] }
const V = (x: number, y: number, z: number) => new Vector3(x, y, z), on = (g: Game, x: number, z: number, h = 0) => V(x, g.w.terrain.height(x, z) + h, z), D = (g: Game, x: number, z: number) => Math.hypot(g.hero.pos.x - x, g.hero.pos.z - z)
const A = '阿塔', E = '地球', R = '若海'
export const ICE = [92, 380], /** 停在離冰多近算到了 */ ICE_R = 7.5
export const MIS = ['', '第一口氧氣', '冰在哪裡', '第一株植物', '全球沙塵暴', '第二個人', '地底下的河', '大峽谷', '老探測器', '', '', '小聚落']
const banner = (g: Game, m: number, r: boolean) => { if (!r) g.hud.banner('', MIS[m]) }
/** 放置＋接線的共通步驟：每一樣都有自己的位置，走到那裡才拿出來放（想放旁邊一點也可以） */
const setup = (id: string, m: number, kind: ModKind, i: string, t: string, site: (g: Game) => number[], after?: (g: Game) => void): Step => ({
  id, m, i, t, foot: true, gentle: .6, sleep: false, at: g => { const v = g.view(kind), s = site(g); return v ? v.port() : on(g, s[0], s[1]) },
  tick: g => { if (m === 3 && kind !== 'tower') g.rate = RATE * .3 /* 藍色的黃昏停久一點 */; const v = g.view(kind), s = site(g), d = D(g, s[0], s[1]); if (!v && !g.build && d < 7.5 && g.mode === 'walk') g.startBuild(kind); else if (!v && g.build && d > 19) g.endBuild(); if (v && !v.m.linked) g.offerCable(v.m.id, 'c_' + id) }, done: g => !!g.mod(kind)?.linked, exit: g => { delete g.S.flags['c_' + id]; g.rate = RATE; after?.(g) },
})
export const STEPS: Step[] = [
  // 只會走、不會轉鏡頭的人也過得去
  { id: 'look', m: 1, i: 'box', t: '拿補給箱', gentle: .4, at: g => g.crate.root.position,
    enter: (g, r) => {
      g.hud.input.looked = 0; const f = HOME.first; g.hero.teleport(on(g, f[0], f[1]), f[2]); g.yaw = f[2]; if (r) return; const h = g.hero.pos; banner(g, 1, false)
      g.play([{ d: 3.6, p0: on(g, 34, -40, 13), p1: on(g, 24, -33, 7.5), l0: V(-14, 10, 30), l1: V(-2, 3, 2) }, { d: 2.9, p0: h.add(V(2.1, 1.35, 2.5)), p1: h.add(V(1.0, 1.55, 2.2)), l0: h.add(V(0, 1.35, 0)), l1: h.add(V(0, 1.5, 0)), fov: .62 }], () => { g.hud.say(A, '早安。我是阿塔。') }); g.ataPin = h.add(V(-1.05, 2.0, .15)); g.ata.hello()
    }, done: g => g.S.crate || g.knows('walk') },
  { id: 'crate', m: 1, i: 'box', t: '拿補給箱', gentle: .5, at: g => g.crate.root.position,
    done: g => g.S.crate },
  { id: 'solar', m: 1, i: 'sun', t: '架太陽能板', gentle: .5, at: g => D(g, 0, 0) > 25 ? on(g, 4, -6, 1) : null,
    tick: g => { if (g.stepT > .9 && !g.build && !g.mod('solar')) g.startBuild('solar') }, done: g => !!g.mod('solar') },
  { id: 'cable1', m: 1, i: 'plug', t: '接上電纜', gentle: .5, at: g => g.cable ? null : g.view('solar')?.port() ?? null,
    tick: g => { const v = g.view('solar'); if (v && !v.m.linked) g.offerCable(v.m.id, 'c1') }, done: g => !!g.mod('solar')?.linked,
    exit: g => { delete g.S.flags.c1; g.S.flags.power = 1; g.S.sim.on.heat = true; g.S.sim.battery = Math.max(1.5, g.S.sim.battery); g.play([{ d: 2.5, p0: on(g, -6.0, -10.9, 1.7), p1: on(g, -5.0, -9.6, 1.9), l0: V(0, 2.2, -1), l1: V(0, 2.7, 0) }], () => { g.snd.ok(); g.hud.say(A, '有電了！') }) } },
  { id: 'valve', m: 1, i: 'valve', t: '修製氧機', gentle: .5, at: g => g.view('oxy')!.world(-.2, 0, -.7),
    spots: g => [{ id: 'fix', p: () => g.view('oxy')!.world(-.2, 0, -.8), r: 2.5, icon: 'valve', label: '修理', pri: 1, ok: () => !g.mod('oxy')!.ok, run: () => g.startMini(new ValveMini(() => { g.mod('oxy')!.ok = true; g.S.sim.o2 += .9; g.hud.say(A, '你聽，氧氣在流。') })) }], done: g => g.mod('oxy')!.ok },
  { id: 'refill', m: 1, i: 'o2', t: '補滿氧氣', at: g => g.view('oxy')!.world(0, 0, -1.6), enter: g => { g.S.sim.o2 = Math.max(g.S.sim.o2, 1.3); g.hud.input.looked = 0 }, tick: g => { const near = D(g, g.view('oxy')!.m.x, g.view('oxy')!.m.z) < 4; if (!near) g.hud.input.looked = 0; if (near && g.hud.input.looked >= 90) g.learn('look'); g.hud.gesture(near && !g.knows('look') ? 'look' : '') } /* 等氧氣灌滿時沒別的事，順便教轉鏡頭；自己轉過一次才往下 */, done: g => g.S.sim.suitO2 >= .97 && (g.knows('look') || g.stepT > 45 /* 一直不會轉也不要卡在這裡；沒有記成學會，之後還會再教 */),
    exit: g => { g.hud.gesture(''); g.S.rover.free = true; g.snd.big(); g.hud.award(['sun', 'bolt', 'drop', 'o2']) } },

  // 一開始就看到車，和遠遠北邊要去的地方
  { id: 'board', m: 2, i: 'wheel', t: '開車出發', at: g => g.mode === 'drive' ? null : g.rover.root.absolutePosition, enter: (g, r) => { if (r) return; if (g.arrive(() => banner(g, 2, false))) return; const p = g.rover.root.absolutePosition, v = (x: number, h: number, z: number) => on(g, p.x + x, p.z + z, h); g.play([{ d: 4.4, p0: v(4.6, 1.5, -6.4), p1: v(3.4, 2.1, -7.6), l0: v(-1.2, 1.5, 6), l1: v(-3, 4.5, 40), fov: .74 }], () => banner(g, 2, false)) }, done: g => g.mode === 'drive' },
  { id: 'drive', m: 2, i: 'flag', t: '去北邊懸崖', s: g => g.rover.battery < 1 ? ic('bat', g.rover.battery < .05 ? 0 : '', 'n') + ic('sun') : '', at: g => { if (g.mode !== 'drive') return g.rover.root.absolutePosition; const p = PATH[Math.min(PATH.length - 1, g.S.flags.wp ?? 0)]; return on(g, p[0], p[1]) },
    enter: g => { g.S.flags.wp ??= 0 }, tick: g => { const w = g.S.flags.wp ?? 0, p = PATH[w]; if (p && g.mode === 'drive' && D(g, p[0], p[1]) < RAD[w]) { g.S.flags.wp = w + 1; g.snd.beep(); if (w === 6) g.play([{ d: 6, p0: on(g, 26, 398, 1.7), p1: on(g, 38, 394, 2.4), l0: V(78, 12, 352), l1: V(96, 15, 350)  }], () => g.hud.say(A, '看，冰河。')) } }, done: g => (g.S.flags.wp ?? 0) >= PATH.length },
  { id: 'radar', m: 2, i: 'scan', t: '找冰', at: g => g.mode !== 'drive' ? g.rover.root.absolutePosition : D(g, ICE[0], ICE[1]) > 14 && D(g, 70, 384) > 10 && g.stepT < 14 ? on(g, 70, 384) : on(g, ICE[0], ICE[1]), /* 先開到附近看雷達，一會兒標記就移到冰的上面 */
    enter: g => { document.querySelector('#rad')!.classList.remove('hide'); g.radar.clear() }, tick: (g, dt) => { const d = D(g, ICE[0], ICE[1]), s = Math.exp(-((d / 24) ** 2)); const nearIce = g.mode === 'drive' && Math.hypot(g.rover.root.absolutePosition.x - ICE[0], g.rover.root.absolutePosition.z - ICE[1]) < ICE_R
      const f = g.S.flags
      f.iceWait = nearIce ? (f.iceWait ?? 0) + dt : 0
      if (f.iceWait >= 40 && f.iceWait - dt < 40 && !g.knows('brake')) g.hud.assisting()
      g.radar.push(d, s, dt * (.4 + Math.min(1, Math.abs(g.rover.speed) / 3))); sty(at('#rad u'), 'transform', `scaleX(${s.toFixed(2)})`); g.S.flags.bt = (g.S.flags.bt ?? 0) - dt; if (g.S.flags.bt < 0) { g.S.flags.bt = 1.6 - 1.35 * s; g.snd.beep() } }, done: g => g.mode === 'drive' && Math.hypot(g.rover.root.absolutePosition.x - ICE[0], g.rover.root.absolutePosition.z - ICE[1]) < ICE_R && Math.abs(g.rover.speed) < 1.4 && (g.knows('brake') || (g.S.flags.iceWait ?? 0) >= 40), exit: g => { delete g.S.flags.iceWait; document.querySelector('#rad')!.classList.add('hide'); delete g.S.flags.bt; g.snd.ok() } },
  { id: 'drill', m: 2, i: 'drill', t: '鑽到冰層', at: g => g.mode === 'drive' ? null : drillAt(g), spots: g => [{ id: 'rig', p: () => drillAt(g), r: 3.4, icon: 'drill', label: '架鑽機', hold: .8, pri: 1, ok: () => !g.S.flags.core, run: () => g.startMini(new DrillMini(drillAt(g), () => { g.S.flags.core = 1 })) }], done: g => !!g.S.flags.core,
    exit: g => { delete g.S.flags.core; g.S.rover.ice = g.rover.cargoIce = 1; g.rover.iceBox.setEnabled(true); g.S.sp += 2; g.snd.big(); g.hud.award([['ice', '+40'], 'wheel']) } },
  { id: 'sunset', m: 2, i: 'home', t: '載冰回家', s: g => g.rover.battery < .05 ? ic('bat', 0, 'n') : '', at: g => g.mode !== 'drive' ? g.rover.root.absolutePosition : home(g), enter: (g, r) => { g.S.flags.wb ??= PATH.length - 1; if (!r) g.hud.say(A, '天快黑了，回家吧。') },
    tick: g => { const h = g.w.atmo.hour, w = g.S.flags.wb ?? 0; if (w >= 0 && D(g, PATH[w][0], PATH[w][1]) < RAD[w] + 3) g.S.flags.wb = w - 1; for (let i = 0; i < w; i++) if (D(g, PATH[i][0], PATH[i][1]) < RAD[i] + 6) g.S.flags.wb = i - 1; const far = D(g, 0, 0); g.rate = h < 17.3 ? RATE * (far < 220 ? 5 : 2.2) : h < 17.62 ? RATE * .6 : 0 }, done: g => { const p = g.rover.root.absolutePosition; return Math.hypot(p.x, p.z) < 27 && g.hero.pos.length() < 34 && Math.abs(g.rover.speed) < 9 },
    exit: g => { delete g.S.flags.wb; g.S.sim.water += 40; g.S.rover.ice = g.rover.cargoIce = 0; g.rover.iceBox.setEnabled(false) /* 先入帳再演，演到一半離開也不會漏 */; g.rate = RATE; g.rover.throttle = 0; const p = g.mode === 'drive' ? g.rover.root.absolutePosition.clone() : g.hero.pos.clone(), A2 = g.w.atmo; A2.hour = 17.55; g.rate = .075; g.play([{ d: 9, p0: V(p.x + 9.5, p.y + 1.1, p.z - 2.4), p1: V(p.x + 8.2, p.y + 1.5, p.z - 1.6), l0: V(p.x - 30, p.y + 5.5, p.z + 2), l1: V(p.x - 30, p.y + 5.5, p.z + 1), fov: .62 }], () => {
      g.rate = RATE; A2.hour = 17.9; if (g.mode === 'drive') g.leave(); g.snd.big(); g.hud.award(['ice', ['drop', '+40']]) }) } },

  setup('battery', 3, 'battery', 'bat', '裝電池', g => { const m = g.mod('solar'); if (!m) return [8, 8]; const d = Math.hypot(m.x, m.z) || 1, k = 4.8 / d, p = [m.x - m.z * k, m.z + m.x * k], q = [m.x + m.z * k, m.z - m.x * k], far = (a: number[]) => Math.hypot(a[0] - g.crate.x, a[1] - g.crate.z); return far(p) > far(q) ? p : q }, g => { g.S.sim.battery += 7; g.hud.award(['bat', ['bolt', '+7']]) }),
  setup('house', 3, 'greenhouse', 'leaf', '蓋溫室', () => [-9.5, 11.5], g => { const v = g.view('greenhouse')!; g.S.sim.greenT = 18; const a = v.world(-5.2, 2.2, -8.5), b = v.world(-4.0, 1.9, -7.4); g.play([{ d: 4.6, p0: a, p1: b, l0: v.world(0, 1.2, -1), l1: v.world(0, 1.3, 0) }], () => { g.snd.ok() }) }),
  { id: 'wash', m: 3, i: 'drop', t: '沖洗土壤', at: g => g.view('greenhouse')!.world(0, 0, -2.6), gentle: .6, sleep: false, spots: g => [{ id: 'wash', p: () => g.view('greenhouse')!.world(0, 0, -1.4), r: 3.1, icon: 'drop', label: '沖洗', hold: 3.4, pri: 1, ok: () => !g.S.flags.washed, run: () => { g.S.flags.washed = 1; g.S.sim.water -= 6; g.snd.loop('brush', false); g.snd.ok() }, tick: (k, dt) => { g.snd.loop('brush', true); const v = g.view('greenhouse')!; if (Math.random() < dt * 26) { const p = v.world(Math.random() < .5 ? -1.42 : 1.42, .9, -2.2 + Math.random() * 3); g.w.dust.puff(p.x, p.y, p.z, 0, .5, 0, { s: .12, gs: .4, a: .22, c: 3, life: .7, g: 2 }) } void k } }], done: g => !!g.S.flags.washed },
  { id: 'plant', m: 3, i: 'leaf', t: '播種', at: g => g.view('greenhouse')!.world(0, 0, -.6), gentle: .6, sleep: false, spots: g => [{ id: 'plant', p: () => g.view('greenhouse')!.world(0, 0, -.6), r: 3.1, icon: 'leaf', label: '播種', hold: 2.2, pri: 1, ok: () => !g.S.sim.planted, run: () => { g.S.sim.planted = true; g.S.sim.grow = .02; g.S.sim.plantHealth = 1; g.snd.ok() } }], done: g => g.S.sim.planted },
  { id: 'sleep', m: 3, i: 'moon', t: '睡一覺', at: g => on(g, 0, -6.7), gentle: .6, hab: false, spots: g => [{ id: 'bed', p: () => on(g, 0, -6.7), r: 2.8, icon: 'moon', label: '睡覺', pri: 1, ok: () => true, run: () => { g.S.sim.grow = Math.max(g.S.sim.grow, .06); const S = g.S.sim, keep = S.battery, b0 = Math.max(keep, 9), up = () => { if (g.rate <= RATE) return; S.battery = Math.max(S.battery, 4); S.water = Math.max(S.water, 12); S.grow = Math.min(.62, S.grow + .016); g.after(200, up) }; g.after(200, up); S.battery = b0; g.sleep((31.3 - g.w.atmo.hour) % 24, () => { S.grow = Math.max(.6, S.grow); g.S.flags.woke = 1 }) } }], done: g => !!g.S.flags.woke, exit: g => { delete g.S.flags.woke } },
  setup('tower', 3, 'tower', 'dish', '架通訊塔', () => [-11.5, -14.5], g => { g.S.flags.tower = 1; const v = g.view('tower')!; g.play([{ d: 5, p0: v.world(8.6, 2, -9.2), p1: v.world(8.4, 5.2, -9), l0: v.world(0, 5, 0), l1: v.world(0, 9.0, 0) }], () => { g.snd.radio(); g.hud.say(E, '收到了！你種活了植物！') }) }),
  { id: 'upgrade', m: 3, i: 'dish', t: '等地球回信', enter: (g, r) => { g.S.flags.wait = r ? 1 : 5.5 }, tick: (g, dt) => { const f = g.S.flags; if ((f.wait ?? 0) > 0) { f.wait = f.wait! - dt; if (f.wait <= 0) { g.paused = true; g.snd.big(); P.pick(g.hud, '', [{ i: 'o2', t: '大氧氣瓶', d: '×1.5' }, { i: 'wheel', t: '強力馬達', d: '×1.35' }, { i: 'jet', t: '噴氣背包', d: icon('tap', 24) + icon('jump', 24) }], i => { const u = g.S.sim.up; if (i === 0) u.tank = 1; if (i === 1) { u.motor = 1; g.rover.motor = 1.35 } if (i === 2) u.jets = 1; g.paused = false; g.S.flags.got = 1; g.snd.ok() }) } } }, done: g => !!g.S.flags.got, exit: g => { delete g.S.flags.got; delete g.S.flags.wait } },

  { id: 'warn', m: 4, i: 'wind', t: '快回家', sleep: false, at: g => on(g, 0, -6.7), enter: (g, r) => {
      const a = g.w.atmo; a.stormRate = .02; g.gale.make(); if (r) { a.stormTarget = .5; return } g.S.sol += 4; g.S.sim.battery = Math.max(g.S.sim.battery, 11); a.hour = 15.7; a.storm = .06; a.stormTarget = .5; g.S.sim.suitO2 = Math.max(g.S.sim.suitO2, .8); a.flushEnv(); for (let i = 0; i < 4; i++) g.devil(-170 - i * 45, -60 + i * 38)
      g.play([{ d: 6.5, p0: on(g, 17, -12, 3.2), p1: on(g, 14, -10.5, 4.2), l0: V(-60, 9, 4), l1: V(-60, 14, 6), cap: '四天後' }], () => { banner(g, 4, false); g.hud.say(E, '沙塵暴往你那裡去了！') }) }, done: g => D(g, 0, -6.7) < 9 && g.stepT > 9 },
  // 一次只指一個：先走到艙門的光圈，大按鈕才變成電力
  { id: 'decide', m: 4, i: 'bolt', t: '分配電力', sleep: false, hab: false, spots: g => [{ id: 'pw', p: () => on(g, 0, -6.7), r: 5.4, icon: 'bolt', label: '分配電力', pri: 1, ok: () => true, run: () => g.openPower() }], at: g => on(g, 0, -6.7), enter: (g, r) => { g.w.atmo.stormTarget = .8; g.S.flags.panel = 0; if (!r) g.hud.say(A, '電不夠了，你決定。') }, tick: g => g.hud.gesture(g.mode === 'walk' && !g.hud.veil && D(g, 0, -6.7) < 5.4 ? 'hold' : ''), done: g => (g.S.flags.panel ?? 0) > 0, exit: g => { g.hud.gesture(''); g.S.score.off = Object.entries(g.S.sim.on).filter(x => !x[1]).map(x => x[0]) } },
  { id: 'ride', m: 4, i: 'lamp', t: '撐過去', sleep: false, at: g => on(g, 0, -6.7), enter: g => { g.w.atmo.stormTarget = 1; g.w.atmo.stormRate = .05; g.hero.lampOn = true; g.rover.lights = true }, done: g => g.stepT > 21, exit: g => { const v = g.view('tower')!; v.m.ok = false; const p = v.world(0, 9.4, 0); g.spark(p, 60); g.spark(v.world(.6, 1, -.3), 40); g.hud.flash(.0, .1); g.snd.powerDown(); g.snd.thud(1) } },
  { id: 'fuse', m: 4, i: 'bolt', t: '修通訊塔', sleep: false, at: g => g.view('tower')!.world(.6, 0, -.8), enter: (g, r) => { g.w.atmo.stormTarget = 1; g.hero.lampOn = true; if (!r) { g.hud.say(A, '通訊斷了！跟著電線走。') } }, spots: g => [{ id: 'fuse', p: () => g.view('tower')!.world(.6, 0, -.9), r: 2.6, icon: 'bolt', label: '修理', hold: 3.2, pri: 1, ok: () => !g.mod('tower')!.ok, run: () => { g.mod('tower')!.ok = true; g.snd.powerUp() }, tick: (_, dt) => { if (Math.random() < dt * 8) g.spark(g.view('tower')!.world(.6, .9, -.4), 2) } }], done: g => g.mod('tower')!.ok },
  { id: 'dish', m: 4, i: 'dish', t: '對準衛星', sleep: false, at: g => g.view('tower')!.world(.6, 0, -.9), enter: g => { g.w.atmo.stormTarget = 1; g.hero.lampOn = true }, spots: g => [{ id: 'dish', p: () => g.view('tower')!.world(.6, 0, -.9), r: 3, icon: 'dish', label: '對準', pri: 1, ok: () => !g.S.flags.link, run: () => { g.S.sim.on.tower = true; g.startMini(new DishMini(() => { g.S.flags.link = 1 })) } }], done: g => !!g.S.flags.link,
    exit: g => { delete g.S.flags.link; const v = g.view('tower')!; g.play([{ d: 6, p0: v.world(8.2, 1.6, -9), p1: v.world(8.0, 3.4, -8.8), l0: v.world(0, 5.5, 0), l1: v.world(0, 8.6, 0), cap: '「你不是一個人。」' }], () => {
      const a = g.w.atmo; g.frozen = true; a.hour = 15.6; a.stormTarget = 0; a.stormRate = .17; g.rate = .42; g.S.sim.battery = Math.max(g.S.sim.battery, 2.5); for (const m of g.S.sim.mods) if (m.kind === 'solar') m.dust = .9
      g.play([{ d: 9, p0: on(g, 21, -15, 3), p1: on(g, 19, -17, 4.2), l0: V(-14, 5, 3), l1: V(-14, 6, 0) }], () => { g.frozen = false; g.rate = RATE; a.hour = 8.4; a.storm = Math.min(a.storm, .05); a.flushEnv(); g.S.sol += 6; g.hero.lampOn = false; g.rover.lights = false; g.S.sim.suitO2 = Math.max(.8, g.S.sim.suitO2); g.S.sim.battery = Math.max(2, Math.min(g.S.sim.battery, 6)); for (const m of g.S.sim.mods) if (m.kind === 'solar') m.dust = .88 }, false) }) } },
  { id: 'calm', m: 4, i: 'brush', t: '擦乾淨', s: g => ic('sun', g.S.sim.mods.filter(m => m.kind === 'solar' && m.dust > .22).length), at: g => { const v = [...g.views.values()].find(v => v.m.kind === 'solar' && v.m.dust > .22); return v ? v.root.position : null }, enter: (g, r) => { g.w.atmo.stormTarget = 0; if (!r) g.hud.say(A, '風停了。') }, done: g => g.S.sim.mods.every(m => m.kind !== 'solar' || m.dust <= .22),
    exit: g => { g.snd.big(); const s = g.S; s.sp += 3; for (const k in s.sim.on) (s.sim.on as any)[k] = true; g.hud.award([['bat', Math.max(0, s.score.min).toFixed(1)], ['leaf', Math.round(s.sim.plantHealth * 100) + '%'], ['sci', '+3']], ''); s.sim.plantHealth = Math.max(.4, s.sim.plantHealth) } },

  { id: 'posts', m: 5, i: 'beacon', t: '架導引燈', s: g => `${g.S.flags.posts ?? 0}/4`, gentle: .6, at: g => { const o = nextPost(g); return o ? o.p : null },
    enter: (g, r) => { g.S.flags.posts ??= 0; g.pad.show(g.S.flags.posts, true); banner(g, 5, r); if (!r) { g.S.sol += 3; g.hud.say(E, '有人要下去陪你了。') } },
    spots: g => g.pad.posts.map((o, i) => ({ id: 'post' + i, p: () => o.p, r: 2.6, icon: 'beacon', label: '架燈', hold: .7, pri: 1, ok: () => (g.S.flags.posts ?? 0) === i, run: () => { g.S.flags.posts = i + 1; g.pad.show(i + 1, true); g.snd.gate(1 + i * 2); g.hud.toast(`${i + 1}/4`); g.w.dust.step(o.p, 1) } })), done: g => (g.S.flags.posts ?? 0) >= 4, exit: g => { g.snd.ok() } },
  { id: 'land', m: 5, i: 'jet', t: '接若海下來', gentle: .4, sleep: false, at: () => null, enter: (g, r) => { g.w.atmo.stormTarget = Math.min(g.w.atmo.storm, .06); g.w.atmo.stormRate = .4; if (!r) { g.hud.say(R, '我是若海。看到你的燈了！') } },
    tick: g => { if (!g.S.flags.lander && g.mode === 'walk' && !g.frozen && g.stepT > (g.S.flags.lt ? 1.5 : 6)) { g.S.flags.lt = 1; g.startMini(new LandMini({ pad: PAD, from: [-34, 22], h: 150, wind: .25, fuel: 1.25, vy: -13, first: true, done: (_, l) => { g.S.flags.lander = 1; g.S.flags.mate = 1; g.adopt(l); g.dressUp() } })) } }, done: g => !!g.S.flags.lander && g.mode === 'walk',
    exit: g => { delete g.S.flags.lt; const y = g.w.terrain.surface(PAD[0], PAD[1]), v = (x: number, h: number, z: number) => V(PAD[0] + x, y + h, PAD[1] + z); g.play([{ d: 5.5, p0: v(3.8, 1.2, -8.2), p1: v(2.6, 1.5, -6.6), l0: v(0, 2.6, -1), l1: v(0, 1.2, -3.2), fov: .66 }], () => { g.snd.big(); g.hud.say(R, '哇，降得好穩！') }) } },
  { id: 'meet', m: 5, i: 'two', t: '帶若海回家', gentle: .6, at: g => g.S.flags.mate === 2 ? on(g, 0, -6.7) : g.mate.displayed,
    spots: g => [{ id: 'hi', p: () => g.mate.displayed, r: 3, icon: 'hand', label: '打招呼', pri: 1, ok: () => g.S.flags.mate === 1, run: () => { g.S.flags.mate = 2; g.mate.follow = true; g.snd.ok(); g.hud.trimSay(); g.hud.say(R, '終於見到你了！') } }], done: g => g.S.flags.mate === 2 && D(g, 0, -6.7) < 7 && Math.hypot(g.mate.displayed.x, g.mate.displayed.z + 6.7) < 9,
    exit: g => { g.S.flags.mate = 3; g.mate.follow = false; g.S.sp += 3; g.snd.big(); g.hud.award(['home', 'two']) } },
  setup('shop', 5, 'shop', 'wheel', '蓋車庫', () => [16.5, -11], g => { const v = g.view('shop')!; g.play([{ d: 5, p0: v.world(-4.4, 1.7, -10.5), p1: v.world(-3.0, 1.6, -8.6), l0: v.world(0, 1.5, 0), l1: v.world(0, 1.4, 0) }], () => { g.snd.ok(); g.hud.say(R, '來改裝車子吧！') }) }),

  { id: 'rope', m: 6, i: 'rope', t: '去看大洞', at: g => g.cave.rope.position, enter: (g, r) => { banner(g, 6, r); if (!r) { g.hud.say(R, '西邊有個好深的洞。') } },
    spots: g => [{ id: 'winch', p: () => g.cave.rope.position, r: 3.4, icon: 'rope', label: '架繩子', hold: 1.6, pri: 1, ok: () => !g.S.flags.rope, run: () => { g.S.flags.rope = 1; g.cave.rope.setEnabled(true); g.snd.clunk(); g.snd.ok() } }], done: g => !!g.S.flags.rope },
  { id: 'deep', m: 6, i: 'rope', t: '往裡面走', s: g => { if (!g.cave.on) return ''; const u = g.cave.uOf(g.hero.pos), n = FINDS.filter(f => g.S.cave.finds.includes(f.id)).length; return `${Math.max(0, Math.round(u))} m${n ? ic('scan', `${n}/4`) : ''}` }, sleep: false, at: g => { if (!g.cave.on) return g.cave.rope.position; const u = g.cave.uOf(g.hero.pos); return u > 200 ? g.cave.spot(FINDS[3].u, FINDS[3].v) : nearFind(g) ?? g.cave.at(Math.min(212, u + 14)) }, mi: g => !g.cave.on ? 'rope' : nearFind(g) || g.cave.uOf(g.hero.pos) > 200 ? 'scan' : 'flag',
    enter: g => { heard.clear(); void g.trip.load() }, tick: g => {
      if (!g.cave.on) return; const u = g.cave.uOf(g.hero.pos), tell = (k: string, w: boolean, who: string, t: string) => { if (w && !heard.has(k)) { heard.add(k); g.hud.say(who, t) } }
      tell('a', u > 6, A, '好黑。放盞燈吧。'); tell('e', u > 163, A, '別停，快跑！'); tell('f', u > 197, A, '有光……是冰！')
    }, done: g => g.S.cave.finds.includes('ice'), exit: g => { g.hud.gesture(''); g.S.flags.rope2 = 1 } },
  { id: 'rise', m: 6, i: 'rope', t: '回到地面', sleep: false, at: g => g.cave.on ? g.cave.spot(214, 2.4) : null, enter: g => { g.ropeDown(); g.hud.say(R, '我在上面！抓緊！') }, done: g => !g.cave.on && g.mode === 'walk' && !g.frozen,
    exit: g => { g.snd.big(); g.hud.award(['build', 'star'], '') } },
  ...FAR,
  { id: 'free', m: 10, i: 'build', mi: g => g.canSignal ? 'dish' : 'build', t: '讓基地長大', s: g => { const n = nextProj(g.S.proj), t = g.S.days[g.today().key], S = g.S.sim; return (S.planted && S.grow >= .98 ? ic('leaf', '', 'y') : '') + (n ? ic(n.icon) + ic('sci', `${g.S.sp}/${n.sp}`, g.S.sp >= n.sp ? 'y' : '') : ic('check', '', 'y')) + (t ? '' : ic(TYPES[g.today().type].i, '', 'n')) }, done: () => false,
    // 有事可做才指路：沒接線的、熟了的菜、買得起的下一樣；都沒有就自己逛
    at: g => { const v = g.loose(), S = g.S.sim, n = nextProj(g.S.proj); return v ? v.port() : g.canSignal ? on(g, 0, -6.7) : S.planted && S.grow >= .98 ? g.view('greenhouse')?.world(0, 0, -.6) ?? null : ((n && g.S.sp >= n.sp) || !g.S.flags.signalDone) && !g.trip.on && !g.cave.on ? on(g, 0, -6.7) : null } },
]
const heard = new Set<string>()
/** 走近還沒看過的岩石時，在上面放一個掃描標記 */
const nearFind = (g: Game) => { for (const f of FINDS) if (!g.S.cave.finds.includes(f.id)) { const q = g.cave.spot(f.u, f.v); if (Math.hypot(q.x - g.hero.pos.x, q.z - g.hero.pos.z) < 13) return q } return null }
const nextPost = (g: Game) => g.pad.posts[g.S.flags.posts ?? 0] ?? null
const drillAt = (g: Game) => { const r = g.rover.root.absolutePosition, o = g.S.flags; if (o.dx === undefined || Math.hypot(o.dx - r.x, o.dz - r.z) > 14) { const f = g.rover.fwd; o.dx = r.x + f.x * 5.2; o.dz = r.z + f.z * 5.2 } return on(g, o.dx, o.dz) }
const home = (g: Game) => { const w = g.S.flags.wb ?? -1; return w >= 0 ? on(g, PATH[w][0], PATH[w][1]) : on(g, -14, -8) }

