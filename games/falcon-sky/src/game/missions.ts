import { festival } from './festival'
import { lighthouse } from './storm'
import { seaMission } from './sea'
import { catchMission } from './airCatch'
import * as THREE from 'three'
import { smooth } from '../core/math'
import { surfaceAt } from '../world/terrain'
import { BEAM, CROWN, LEDGE } from '../world/towers'
import { thermals } from '../world/wind'
import type { SeasonK } from '../world/atmos'
import { Kind, QUARRY } from './ai'
import type { Move } from './save'
import type { Sim } from './sim'

const V3 = THREE.Vector3
export interface Marker { p: THREE.Vector3; kind: 'balloon' | 'kick' | 'wave' | 'slit' | 'sun' | 'ledge' | 'shield' | 'beacon' | 'thermal' | 'nest' | 'prey' | 'flock' | 'eagle' | 'mate' | 'swarm' | 'family' | 'perch' | 'light' | 'up' | 'quill' }
/** hunt：這一步可以鎖定獵物；chase：貼樹冠追獵的操作；act：煞車鍵改成放手 */
export interface Step { id: string; bank?: number; text: string; /** 這一步要用到的動作；第一次一定等玩家自己做過，才會往下 */ learn?: Move; /** 可以從這一步接著玩 */ cp?: boolean; /** 這一步開始時爪上有獵物 */ carry?: boolean; hint?: string; hunt?: boolean; chase?: boolean; act?: 'drop'; /** 從盤旋裡往上衝出去 */ leap?: boolean; /** 還不能鎖定 */ wait?(s: Sim): boolean; enter?(s: Sim): void; run(s: Sim, dt: number): boolean | void; marker?(s: Sim): Marker | null; bar?(s: Sim): number }
/** icon＋v 是畫面上看到的；text 給輔助朗讀與點開查看 */
export interface Goal { id: string; icon: string; v: string; text: string; ok(s: Sim): boolean }
export interface Mission { festival?: 1 | 2; stormRun?: boolean; catchRun?: 1 | 2; sea?: 1 | 2; name: string; sub: string; mood: string; season: SeasonK; steps: Step[]; goals: Goal[]; easy: number; par: number; reward?: string; rewardSub?: string; food?: boolean; raid?: boolean; look?: number; reach?: number; wind?: number; /** 1 = 南方 */ place?: number; /** 這一章落腳的地方 */ home?: Spot; /** 光柱飄得多遠 */ wander?: number; /** 用樓邊的上升氣流盤旋 */ gust?: boolean; /** 帶著孩子飛海：牠們會累 */ wings?: boolean; start?(s: Sim): void; always?(s: Sim, dt: number): void }
export const FREE = 100, DAILY = 101
/** 落腳處：腳踩的那一點、站著面向哪裡（0 = 南）、是什麼 */
export interface Spot { p: [number, number, number]; yaw: number; k: 'light' | 'post' | 'ledge' | 'crown' }
export const HOMES: Record<'light' | 'post' | 'ledge' | 'crown', Spot> = {
  light: { p: [26.6, 45.2, -760], yaw: .5, k: 'light' }, post: { p: [-420, 5.2, 420], yaw: -1.2, k: 'post' },
  ledge: { p: [LEDGE.x, LEDGE.y - .4, LEDGE.z], yaw: Math.PI + .35, k: 'ledge' }, crown: { p: [CROWN.x, CROWN.y - .4, CROWN.z], yaw: Math.PI - .5, k: 'crown' },
}

// ---------- 挑戰條件 ----------
export const G = {
  speed: (n: number): Goal => ({ id: 'speed', icon: 'tuck', v: `${n}`, text: `時速≥${n}`, ok: s => s.topSpeed * 3.6 >= n }),
  first: (n = 0): Goal => ({ id: 'first', icon: 'aim', v: n ? `≤ ${n}` : '0', text: n ? `落空≤${n}次` : '每次都命中', ok: s => s.st.miss <= n }),
  clean: (n = 0): Goal => ({ id: 'clean', icon: 'tree', v: n ? `≤ ${n}` : '0', text: n ? `碰撞≤${n}次` : '不碰樹枝和地面', ok: s => s.st.bumps <= n }),
  quick: (m: number): Goal => ({ id: 'quick', icon: 'clock', v: `${m}:00`, text: `${m} 分鐘內`, ok: s => s.t0 <= m * 60 }),
  save: (n: number): Goal => ({ id: 'save', icon: 'wing', v: `≤ ${n}`, text: `拍翅≤${n}秒`, ok: s => s.st.flap <= n }),
  low: (): Goal => ({ id: 'low', icon: 'low', v: '<15m · >144km/h', text: '俯衝後拉起', ok: s => s.st.low > 0 }),
  safe: (): Goal => ({ id: 'safe', icon: 'crow', v: '0', text: '不被烏鴉和鵰碰到', ok: s => s.st.hurt === 0 }),
  style: (n: number): Goal => ({ id: 'style', icon: 'quill', v: `${n}`, text: `花式 ${n} 分`, ok: s => s.st.style >= n }),
  skim: (): Goal => ({ id: 'skim', icon: 'wave', v: '', text: '貼水面掠過', ok: s => s.st.skim > 0 }),
  splits: (n: number): Goal => ({ id: 'splits', icon: 'swarm', v: `× ${n}`, text: `衝散鳥群${n}次`, ok: s => s.st.splits >= n }),
}

// ---------- 開場：每一章換一個地方，第一個目標就在眼前 ----------
/** 在 from 之後 back 公尺、比牠高 up 公尺，朝著牠飛 */
const behind = (s: Sim, c: THREE.Vector3, dx: number, dz: number, back: number, up: number, v = 18) => { const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; let y = c.y + up; for (let k = 0; k <= back + 60; k += 20) y = Math.max(y, surfaceAt(c.x - dx * k, c.z - dz * k) + 30); s.falcon.reset(new V3(c.x - dx * back, y, c.z - dz * back), new V3(dx, .02, dz), v) }
/** 鳥群從斜前方迎面飛過來 */
const meetFlock = (s: Sim, kind: Kind, j: number, back: number, up: number, turn = .6) => { s.flock.spawn(j, kind); const v = s.flock.cv, a = Math.atan2(-v.x, -v.z) + turn, c = s.flock.c.clone().addScaledVector(v, 3.5); behind(s, c, Math.sin(a), Math.cos(a), back, up) }
const meetRunner = (s: Sim, x: number, z: number, seed: number) => { s.runner.spawn(new V3(x, 0, z), seed + s.tries * 13, s.radius); const q = s.runner.q; behind(s, q.p, q.v.x, q.v.z, 195, 26) }
const meetMate = (s: Sim, j: number) => { meetFlock(s, 'pigeon', j, 420, 82, Math.PI); const f = s.falcon, d = f.vel.clone().normalize(); s.mate.spawn(f.pos.clone().addScaledVector(d, 96).add(new V3(d.z * -17, -7, d.x * 17))); s.mate.v.copy(d).multiplyScalar(13) }
const meetSwarm = (s: Sim) => { s.murmur.spawn(-690, 380); behind(s, s.murmur.c, -1, -.15, 310, 78) }

// ---------- 步驟積木 ----------
export const toNest = (text: string, need = true): Step => ({
  id: 'home', cp: true, carry: need, text, marker: s => s.clearMark(s.nest, 'nest'),
  run: s => { if (need && !s.held) { s.goto(s.fallen ? 'pick' : 'seek'); return } return s.landed },
})
const pick = (text = '接住獵物', hint = '飛過去就能抓起'): Step => ({ id: 'pick', text, hint, marker: s => s.fallen ? s.mark(s.fallen.p, 'prey') : null, run: s => { if (s.held) return true; if (!s.fallen) s.goto('seek') } })
export const hunt = (kind: Kind | null = 'pigeon', i = 6): Step[] => {
  const q = () => QUARRY[kind ?? 'pigeon']
  return [
    { id: 'seek', cp: true, text: kind ? `飛到${q().name}上空` : '飛到獵物上空', hint: '高度就是速度', hunt: true, enter: s => s.ensure(kind ?? (['pigeon', 'duck', 'pigeon', 'snipe'] as Kind[])[s.flights++ % 4], kind ? i : -1), marker: s => s.overMark(), run: s => { const q = s.lock?.p ?? s.flock.c, f = s.falcon.pos, up = f.y - q.y; return up > (s.flock.k.id === 'duck' ? 88 - 32 * s.help : 46 - 14 * s.help) && Math.hypot(q.x - f.x, q.z - f.z) < up * 2.7 + 60 || !!s.held || !!s.fallen } },
    { id: 'dive', learn: 'aim', text: '瞄準後收翅', hint: q().tip, hunt: true, marker: s => s.lock ? null : s.flockMark(), run: (s, dt) => { if (s.fallen || s.held) return true; s.acc = !s.input.tuck && s.falcon.tuck < .3 && s.falcon.pos.y < (s.lock?.p ?? s.flock.c).y + (s.flock.k.id === 'duck' ? 40 : 20) ? s.acc + dt : 0; if (s.acc > 2.5) s.goto('seek') } },
    pick(),
  ]
}
/** 貼著樹冠追：收翅鍵變成衝刺 */
const chase = (seed: number): Step[] => [
  { id: 'seek', cp: true, text: '飛進河谷', enter: s => { if (!s.runner.on) s.runner.spawn(s.falcon.pos, seed + s.tries * 13, s.radius) }, marker: s => (s.mark(s.runner.q.p, 'prey')), run: s => s.runner.run },
  { id: 'chase', text: '貼著樹冠咬住牠', hint: 'sprint', learn: 'sprint', chase: true, marker: s => s.runner.on && !s.held ? s.mark(s.runner.q.p, 'prey') : null, bar: s => 1 - s.runner.wind, run: s => !!s.held },
]
const murmur = (): Step[] => [
  { id: 'seek', cp: true, text: '飛到鳥群上方', enter: s => { if (!s.murmur.on) s.murmur.spawn(-690, 380); s.flock.off() }, marker: s => s.over(s.murmur.c, 64, 'swarm'), run: s => s.murmur.c.distanceTo(s.falcon.pos) < 330 && s.falcon.pos.y > s.murmur.c.y + 55 || s.st.splits > 0 },
  { id: 'split', learn: 'split', text: '收翅衝散鳥群', hint: '時速要過 90', marker: s => s.help > .5 ? s.mark(s.murmur.c, 'swarm') : s.falcon.pos.y < s.murmur.c.y + 30 && s.falcon.tuck < .3 || s.murmur.c.distanceTo(s.falcon.pos) > 90 ? s.over(s.murmur.c, 40, 'swarm') : null, run: s => s.flock.active && s.flock.birds.some(q => q.st === 'flee') },
  { id: 'dive', learn: 'aim', text: '抓落單的', hint: QUARRY.starling.tip, hunt: true, marker: s => s.lock ? null : s.lone(), run: s => { if (s.fallen || s.held) return true; if (s.stepT > 1 && !s.flock.birds.some(q => !q.hide && q.st !== 'gone')) s.goto('split') } },
  pick(),
]
/** 伴侶趕、你在上面等 */
const pair = (i = 6): Step[] => [
  { id: 'join', cp: true, text: '飛到伴侶身邊', hint: '牠在崖頂上空等你', enter: s => { s.ensure('pigeon', i); if (s.mate.mode === 'off' || !s.mate.has && s.mate.p.distanceTo(s.falcon.pos) > 420) s.mate.spawn(new V3(s.nest.x + 170, s.nest.y + 95, s.nest.z + 190)) }, marker: s => (s.mark(s.mate.p, 'mate')), run: s => { if (s.stepT > 8 && s.mate.mode === 'circle') s.mate.set('escort') /* 沒過去，牠就自己飛過來 */; return s.falcon.pos.distanceTo(s.mate.p) < 42 } },
  { id: 'seek', text: '飛到鴿群上方', hint: '高過鴿群 75 公尺', enter: s => { s.ensure('pigeon', i); s.flock.loiter(); s.mate.set('escort'); s.emit('mateCall') }, marker: s => s.over(s.flock.c, 84, 'flock'), bar: s => Math.max(0, Math.min(1, (s.falcon.pos.y - s.flock.c.y) / 75)) * smooth(520, 330, s.falcon.pos.distanceTo(s.flock.c)), run: (s, dt) => { s.acc = s.falcon.pos.y > s.flock.c.y + 75 && Math.hypot(s.falcon.pos.x - s.flock.c.x, s.falcon.pos.z - s.flock.c.z) < 300 ? s.acc + dt : 0; return s.acc > .5 || !!s.fallen || !!s.held } },
  { id: 'dive', learn: 'aim', text: '抓落單的', hint: '十秒的機會', hunt: true, wait: s => s.mate.mode === 'drive', enter: s => { if (!s.fallen && !s.held) { s.mate.set('drive'); s.emit('mateCall') } }, marker: s => s.lock ? null : s.lone() ?? s.flockMark(), run: (s, dt) => { if (s.fallen || s.held) return true; s.acc = !s.input.tuck && s.falcon.tuck < .3 && s.falcon.pos.y < (s.lock?.p ?? s.flock.c).y + 15 ? s.acc + dt : 0; if (s.stepT > 6 && s.mate.mode === 'circle' && (s.acc > 3 || !s.lock && !s.flock.birds.some(q => q.st === 'driven'))) { s.emit('retryDrive'); s.goto('seek') } } },
  pass('飛到伴侶下方', false),
  pick('接住獵物', '保持在下方，迎上去'),
]
/** 空中接食：伴侶帶著獵物，飛到牠下方等牠鬆爪 */
function pass(text: string, bring: boolean): Step {
  return { id: 'pass', learn: 'pass', cp: true, text, hint: '保持在下方二十公尺內', enter: s => { if (bring || s.mate.mode === 'off') { if (s.mate.mode === 'off') s.mate.spawn(new V3(s.nest.x - 60, s.nest.y + 70, s.nest.z + 90)); const h = s.spare(); s.mate.has = h; h.st = 'held'; h.limp = 1; s.mate.set('bring'); s.emit('mateCall') } else if (s.fallen) s.mate.set('fetch') }, marker: s => s.mate.has ? s.passMark() : s.mark(s.mate.p, 'mate'), bar: s => Math.min(1, s.mate.hold / .8), run: s => { if (s.held) return true; if (s.mate.has || s.mate.mode !== 'circle') return; if (s.fallen) return true; if (bring) s.give(); else s.goto('seek') } }
}
/** 帶獵物爬高、放手，讓幼鳥在空中接 */
const teach = (first: boolean): Step[] => [
  ...(first ? [] : [pass('飛到伴侶下方', true)]),
  { id: 'pick', cp: first, text: first ? '帶上獵物' : '接住獵物', hint: '飛過去就能抓起', enter: s => { if (first && !s.held && !s.fallen) s.give() }, marker: s => s.fallen ? s.mark(s.fallen.p, 'prey') : null, run: s => { if (s.held) return true; if (!s.fallen) { s.give(); s.emit('newFood') } } },
  { id: 'lift', text: '帶孩子爬高', hint: '離地 100 公尺以上',
    marker: s => { const k = s.waitingKid && s.kids.learner(s.falcon.pos); return k ? s.mark(k.p, 'family') : s.riseMark(s.liftHeight) },
    bar: s => Math.min(s.above / s.liftHeight, s.kidNear),
    run: s => { if (!s.held) { s.goto('pick'); return } return s.above > s.liftHeight && s.kidNear === 1 } },
  { id: 'drop', text: '放手，讓孩子接', act: 'drop', learn: 'drop', run: s => { if (!s.held) return true; if (s.above < 60 - 25 * s.help) s.goto('lift') } },
  { id: 'watch', text: '看牠追上去', marker: s => s.kids.target ? s.mark(s.kids.target.p, 'prey') : null, run: s => { if (s.kids.pick?.fed || !s.kids.left) return true; const q = s.kids.target; if (q && (q.st === 'gone' || q.st === 'held')) s.kids.target = null; if (!s.kids.target && s.stepT > .5) s.goto('pick') } },
]
const eagle = (): Step[] => ['從上方俯衝撞開牠', '再一次', '最後一擊'].map((text, k): Step => ({ id: 'eagle', learn: 'repel', cp: true, text, hint: k ? '' : '速度要超過 110', marker: s => s.over(s.eagle.p, 32, 'eagle'), run: s => s.eagle.hp <= 2 - k, bar: s => (3 - s.eagle.hp) / 3 }))
/** 從巢的上方朝海面起飛，金鵰就在正前方、比你低一點，迎面飛過來 */
const raid = (s: Sim) => { s.danger = 0; s.falcon.reset(s.nest.clone().add(new V3(70, 66, 0)), new V3(-1, .02, 0), 16); s.eagle.hp = 3; s.eagle.spawn('raid', s.nest.clone().add(new V3(-200, 26, 14))); s.eagle.v.set(15, 0, 0); s.emit('eagleSteal') }
const raidFail = (s: Sim) => { if (s.danger >= 1) s.fail('金鵰攻占了巢穴', '從上方俯衝') }

// ---------- 遷徙：盤旋、滑翔、落腳 ----------
/** 一站：飛進別的鷹正在盤旋的地方 → 把圈子推到光柱上升高 → 收翅甩出去，朝下一站滑翔 */
const rise = (n: number, text = '收翅飛向島嶼', top = 70): Step[] => [
  { id: 'reach', cp: true, text: '飛進鷹群', hint: 'orbit', enter: s => { s.at = n }, marker: s => s.columnMark(n), run: s => s.ring.on && s.ring.q === thermals[n] || s.falcon.pos.y > thermals[n].top - 60 && Math.hypot(thermals[n].x - s.falcon.pos.x, thermals[n].z - s.falcon.pos.z) < 120 },
  { id: 'ring', text: '把圈子推到光柱上', hint: 'orbit', learn: 'ring', enter: s => { s.at = n; s.baseY = s.falcon.pos.y; s.topY = thermals[n].top - top }, marker: s => s.ring.on ? null : s.columnMark(n), run: s => s.falcon.pos.y > s.topY && s.past('ring') && (s.ring.on || s.past('fling')), bar: s => (s.falcon.pos.y - s.baseY) / Math.max(s.topY - s.baseY, 40) },
  { id: 'sail', text, hint: 'tuck', learn: 'fling', enter: s => { s.at = n + 1 }, marker: s => s.ring.on ? null : s.nextMark(), run: s => !s.ring.on },
]
/** 慢下來，停在那個落腳處 */
const land = (text: string, carry = false): Step => ({ id: 'land', cp: true, carry, text, hint: 'land', learn: 'brake', marker: s => s.clearMark(s.nest, 'perch'), run: s => s.landed })
/** 從後面貼近，把水鳥趕到孩子等著的地方。真的從後面趕過一段，孩子才會從另一邊包過來，牠們也才會順著走 */
const herd = (n: number, x: number, z: number): Step => ({
  id: 'herd', cp: true, text: '從後面趕鳥', learn: 'herd', enter: s => { s.wait(n, x, z) },
  marker: s => { const p = s.behind(); return s.mark(p ?? s.murmur.c, 'swarm') }, bar: s => 1 - s.herdD / Math.max(s.baseY, 60), run: (s, dt) => { if (!s.past('herd')) return; if (s.driving) s.acc += dt; if (s.acc > .35 || s.help > .5 || !s.knows('herd')) s.murmur.goal = s.kids.post; return s.herdD < 84 && !!s.murmur.goal && s.serve(n) },
})
/** 沿著樓間的街道追鴿子 */
const alley = (seed: number): Step[] => [
  { id: 'seek', cp: true, text: '追街上的鴿子', enter: s => { if (!s.runner.on || !s.runner.city) s.runner.spawnCity(seed + s.tries * 5) }, marker: s => (s.mark(s.runner.q.p, 'prey')), run: s => s.runner.run },
  { id: 'chase', text: '跟緊牠', hint: 'sprint', learn: 'sprint', chase: true, marker: s => s.runner.on && !s.held ? s.mark(s.runner.q.p, 'prey') : null, bar: s => 1 - s.runner.wind, run: s => !!s.held },
]
/** 大樓迎風面：風被牆擋住只能往上走 */
const gust = (): Step[] => [
  { id: 'reach', cp: true, text: '貼近迎風的牆', hint: 'orbit', marker: s => s.columnMark(-1), run: s => s.ring.on },
  { id: 'ring', text: '沿著牆盤旋上升', hint: 'orbit', learn: 'ring', enter: s => { s.baseY = s.falcon.pos.y; s.topY = 150 }, marker: s => s.ring.on ? null : s.columnMark(-1), run: s => s.falcon.pos.y > s.topY && s.past('ring') && (s.ring.on || s.past('fling')), bar: s => (s.falcon.pos.y - s.baseY) / Math.max(s.topY - s.baseY, 40) },
  { id: 'sail', text: '收翅，衝下街道', hint: 'tuck', learn: 'fling', marker: () => null, run: s => !s.ring.on },
]
/** 在城市那道光柱裡盤旋才算；別的熱氣流不算 */
const inBeam = (s: Sim) => s.ring.on && s.ring.q === thermals[10]
const beam = (): Step[] => [
  { id: 'reach', cp: true, text: '飛進光柱', hint: 'orbit', enter: s => { s.at = 10 }, marker: s => s.columnMark(10, 'light'), run: s => inBeam(s) },
  { id: 'gather', text: '帶牠們盤旋', hint: 'orbit', learn: 'ring', marker: s => inBeam(s) ? null : s.columnMark(10, 'light'), run: (s, dt) => { if (inBeam(s)) s.gather = Math.min(1, s.gather + dt * (.012 + .042 * s.ring.str)); return s.gather >= 1 && s.past('ring') }, bar: s => s.gather },
  { id: 'break', text: '收翅，衝出燈光', hint: 'tuck', learn: 'fling', leap: true, cp: true, marker: () => null, run: (s, dt) => { if (s.ring.on) { s.acc = 0; s.stepT = Math.min(s.stepT, 9); return } s.falcon.air.y = Math.max(s.falcon.air.y, 9 * (1 - s.stepT * .02)); s.acc += dt; if (s.acc > 1.7) { s.emit('dawn'); return true } } },
  { id: 'lead', cp: true, text: '帶牠們飛向晨光', hint: '', marker: s => (s.mark(s.away, 'flock')), run: (s, dt) => { const d = Math.hypot(s.away.x - s.falcon.pos.x, s.away.z - s.falcon.pos.z); if (d < 150 && s.murmur.mode === 'beam') { s.murmur.mode = 'away'; s.save.cnt.beam = (s.save.cnt.beam ?? 0) + 1; s.st.released = 1; s.recordStep(); s.emit('freed'); s.acc = 0 } if (s.murmur.mode === 'away' && (s.acc += dt) > 3.6) { s.arrive(); return true } }, bar: s => 1 - Math.hypot(s.away.x - s.falcon.pos.x, s.away.z - s.falcon.pos.z) / 990 },
]
const headTo = (s: Sim, x: number, y: number, z: number, dx: number, dz: number, v = 18) => s.falcon.reset(new V3(x, y, z), new V3(dx, .02, dz), v)

// ---------- 故事 ----------
// 追風計時：每道風有七秒，錯過只重來這一道。章節進度和失手數沿用檢查點。
const crosswind = (bank: number): Step => ({
  id: 'crosswind', bank, cp: true, text: bank > 0 ? '向右壓翼' : '向左壓翼',
  marker: s => s.windMark(bank), bar: s => s.acc / .55,
  run: (s, dt) => s.bankTurn(bank, dt),
})
const climbTo = 290
export const MISSIONS: Mission[] = [
  {
    name: '乘風', look: 1, sub: '學會不拍翅膀也能飛高', mood: 'day', season: 'spring', reward: '領地擴大到河谷', rewardSub: '鷹眼開啟：能鎖定遠處的獵物', easy: .85, par: 200, goals: [G.speed(200), G.save(25)], start: s => s.falcon.reset(new V3(s.nest.x - 330, 400, s.nest.z + 420), new V3(.12, .02, -1), 17),
    steps: [
      { id: 'steer', cp: true, text: '推右轉彎', hint: 'steer', learn: 'steer', enter: s => s.meet(), marker: s => s.gift ? s.mark(s.gift.p, 'prey') : null, run: (s, dt) => { s.acc += Math.abs(s.input.x) > .35 ? dt : 0; return s.past('steer') && (s.acc > .9 && s.stepT > 2.6 || s.stepT > 5.5) }, bar: s => s.acc / .9 },
      { id: 'stoop', cp: true, text: '按住收翅', hint: 'tuck', learn: 'tuck', enter: s => s.meet(), run: s => !!s.held, bar: s => s.giftK },
      { ...toNest('把牠帶回巢', false), carry: true, enter: s => s.sweep() },
      { id: 'find', cp: true, text: '飛向海鷗', hint: '牠們腳下有上升的熱空氣', learn: 'pull', enter: s => s.nearThermal(), marker: s => (s.mark(s.thermalMark(), 'thermal')), run: s => s.inThermal > .5 && s.past('pull') },
      { id: 'climb', text: '在氣流裡繞圈', hint: 'circle', learn: 'circle', enter: s => { s.baseY = s.falcon.pos.y; s.topY = Math.max(s.nest.y + 55, Math.min(climbTo, s.baseY + 120), s.baseY + 45) }, marker: s => s.inThermal > .3 ? null : s.mark(s.thermalMark(), 'thermal'), run: s => s.falcon.pos.y > s.topY && s.past('circle'), bar: s => (s.falcon.pos.y - s.baseY) / Math.max(s.topY - s.baseY, 20) },
      { ...toNest('飛回巢', false), learn: 'brake' },
    ],
  },
  { name: '第一次俯衝', look: 1, sub: '雛鳥餓了，帶一隻鴿子回家', mood: 'warm', season: 'spring', reward: '雛鳥長出羽毛', rewardSub: '俯衝更快，領地延伸到森林。每日飛行也開啟了', easy: .85, par: 240, goals: [G.first(), G.speed(220)], start: s => { s.crows.place(-640, 330); meetFlock(s, 'pigeon', 1, 235, 52) }, steps: [...hunt('pigeon', 6), toNest('帶獵物回巢')] },
  {
    name: '風雨', look: 2, sub: '暴風雨來了，雛鳥等不了太久', mood: 'storm', season: 'summer', reward: '雛鳥站上了崖邊', rewardSub: '體力更持久，領地直到山脈', easy: .7, par: 420, food: true, goals: [G.quick(6), G.safe()],
    start: s => { s.crows.place(-560, 420); s.food = .72; meetFlock(s, 'pigeon', 7, 235, 52, -.6) },
    always: (s, dt) => {
      s.food = Math.max(0, s.food - dt / 620); if (s.food <= 0) s.fail('雛鳥撐不下去了', '早點俯衝')
      if (s.held && s.eagle.mode === 'off' && s.stolen < 1 && s.falcon.pos.distanceTo(s.nest) > 260 && s.stepT > 1.2) { s.stolen++; const f = s.falcon; s.eagle.spawn('steal', f.pos.clone().addScaledVector(f.vel.clone().setY(0).normalize(), -210).add(new V3(40, 70, 30))); s.emit('eagleSteal') }
    },
    steps: [...hunt('pigeon', 7), toNest('帶獵物回巢'), ...hunt('pigeon', 6), toNest('把第二隻帶回家')],
  },
  { name: '守巢', look: 3, sub: '金鵰盯上了你的孩子', mood: 'dusk', season: 'summer', reward: '牠們準備好了', rewardSub: '', easy: .55, par: 200, raid: true, goals: [G.quick(4), G.speed(250)], start: raid, always: raidFail, steps: [...eagle(), toNest('回到孩子身邊', false)] },
  { name: '樹冠線', look: 4, sub: '牠貼著樹梢逃，你也只能貼著樹梢追', mood: 'warm', season: 'autumn', reward: '翅膀記住了森林', rewardSub: '孩子們離巢了，下一章在河口的晨霧裡', easy: .7, par: 240, goals: [G.clean(4), G.quick(4)], start: s => { meetRunner(s, -62, 846, 3); s.kids.spawn(2, s.falcon.pos) }, steps: [...chase(3), toNest('帶獵物回巢')] },
  { name: '晨霧河口', look: 4, sub: '鴨群飛得又低又快，而且離不開水', mood: 'mist', season: 'autumn', reward: '河口也是你的獵場', rewardSub: '冬天快到了，伴侶在崖頂等你', easy: .7, par: 220, goals: [G.speed(240), G.low()], start: s => meetFlock(s, 'duck', 15, 285, 86), steps: [...hunt('duck', 6), toNest('帶獵物回巢')] },
  { name: '並肩', look: 4, sub: '雪停了，兩隻隼一起狩獵', mood: 'clear', season: 'winter', reward: '默契', rewardSub: '黃昏時，山谷裡會聚集上千雙翅膀', easy: .75, par: 330, goals: [G.first(1), G.quick(6)], start: s => meetMate(s, 6), steps: [...pair(6), toNest('一起回到崖上')] },
  { name: '萬翅', look: 4, sub: '上千隻椋鳥像一團會呼吸的雲', mood: 'dusk', season: 'autumn', reward: '牠們學會了', rewardSub: '', easy: .75, par: 480, goals: [G.splits(3), G.style(500)], start: s => { meetSwarm(s); s.kids.spawn(2, s.falcon.pos) }, steps: [...murmur(), toNest('帶獵物回巢'), ...teach(true), ...teach(false), toNest('回到崖上', false)] },
  // ---------- 第三季：遷徙 ----------
  { name: '渡海', look: 4, sub: '帶著第一年的孩子，往南飛過海峽', mood: 'sail', season: 'autumn', reward: '南方的岸', rewardSub: '', easy: .7, par: 260, place: 1, home: HOMES.light, reach: 2900, wander: 11, wings: true, goals: [G.save(30), G.quick(5)], start: s => { headTo(s, -40, 190, -2930, .35, 1); s.kids.spawn(3, s.falcon.pos) }, steps: [...rise(0), ...rise(1), ...rise(2, '收翅，滑向燈塔'), land('慢下來，停上燈塔')] },
  { name: '濕地', look: 4, sub: '成千上萬的水鳥，也在這裡歇腳', mood: 'glow', season: 'autumn', reward: '孩子們吃飽了', rewardSub: '', easy: .7, par: 240, place: 1, home: HOMES.post, reach: 1700, wander: 11, raid: true, goals: [G.quick(4), G.safe()], start: s => { s.murmur.herd(-420, 260); headTo(s, -300, 46, -70, -.25, 1); s.kids.spawn(3, s.falcon.pos) }, steps: [herd(0, -560, 520), herd(1, -120, 380), { id: 'eagle', learn: 'repel', cp: true, text: '從上方撞開鷂鷹', enter: s => { s.eagle.hp = 1; const f = s.falcon, l = Math.hypot(f.vel.x, f.vel.z) || 1; s.hold.set(f.pos.x + 110 + f.vel.x / l * 60, 22, f.pos.z + f.vel.z / l * 60); s.eagle.spawn('raid', new V3(f.pos.x + f.vel.x / l * 190, f.pos.y, f.pos.z + f.vel.z / l * 190)); s.emit('eagleSteal') }, marker: s => s.over(s.eagle.p, 32, 'eagle'), run: s => s.eagle.hp <= 0, bar: s => 1 - s.eagle.hp }, herd(2, -480, 380), land('停上水裡那根木樁')] },
  { name: '高樓', look: 4, sub: '玻璃的懸崖，也有風和鴿子', mood: 'gold', season: 'autumn', reward: '城裡的窗台', rewardSub: '', easy: .7, par: 240, place: 1, home: HOMES.ledge, reach: 2600, wander: 7, gust: true, goals: [G.clean(3), G.quick(4)], start: s => { headTo(s, 96, 62, 1560, 0, 1); s.kids.spawn(3, s.falcon.pos) }, steps: [...gust(), ...alley(3), land('帶回窗台', true)] },
  { name: '燈海', look: 4, sub: '城市的光，困住了夜裡趕路的鳥', mood: 'night', season: 'autumn', reward: '天亮了', rewardSub: '', easy: .75, par: 220, place: 1, home: HOMES.crown, reach: 3400, wander: 26, goals: [G.save(20), G.quick(4)], start: s => { s.gather = 0; headTo(s, -60, 285, 2060, .1, 1); s.murmur.trap(s.falcon); s.kids.spawn(3, s.falcon.pos) }, steps: beam() },
  { name: '山谷接力', look: 4, sub: '帶孩子重返山谷', mood: 'warm', season: 'autumn', reward: '全家到齊', rewardSub: '', easy: .75, par: 270, goals: [G.clean(4), G.quick(5)], start: s => { meetRunner(s, -62, 846, 20); s.kids.spawn(2, s.falcon.pos) }, steps: [...chase(20), ...teach(true), ...hunt('duck', 3), toNest('帶獵物回巢')] },
  { name: '追風計時', look: 4, sub: '迎著風轉彎', mood: 'day', season: 'spring', reward: '風中穿梭', easy: .8, par: 90,
    goals: [{ ...G.first(), icon: 'quill', text: '失手 0 次' }, G.quick(1)], start: s => headTo(s, s.nest.x - 330, 400, s.nest.z + 420, .12, -1),
    steps: [1, -1, 1, -1, 1, -1].map(crosswind).concat(toNest('飛回巢', false)) },
  seaMission(false), seaMission(true),
  catchMission(false, toNest('餵雛鳥')), catchMission(true, toNest('餵雛鳥')),
  lighthouse(HOMES.light),
  festival(1), festival(2),
]
export const FREEM: Mission = {
  name: '自由翱翔', sub: '這片天空是你的', mood: 'warm', season: 'summer', easy: .7, par: 0, goals: [],
  start: s => { s.crows.place(-640, 330); s.eagle.spawn('patrol', new V3(200, 420, 300)); const l = s.life; if (l.i === 4) s.kids.spawn(3, s.nest); if (l.i >= 4) { s.mate.spawn(new V3(s.nest.x + 120, s.nest.y + 90, s.nest.z + 100)); if (l.i === 5) s.mate.set('escort') } if (l.s !== 'summer') s.murmur.spawn(-690, 380) },
  always: s => { if (s.held && s.eagle.mode === 'patrol' && s.stolen < 1 && s.stepT > 6 && s.falcon.pos.distanceTo(s.nest) > 400) { s.stolen = 1; s.eagle.mode = 'steal'; s.eagle.t = 0; s.emit('eagleSteal') } if (!s.held) { s.stolen = 0; if (s.eagle.mode === 'off') s.eagle.mode = 'patrol' } },
  steps: [...hunt(null), toNest('帶獵物回巢')],
}

/** 南方的自由翱翔：海峽的鷹柱、濕地的水鳥、城裡的鴿子都在 */
export const FREES: Mission = {
  name: '自由翱翔', look: 4, sub: '這片天空也是你的', mood: 'warm', season: 'autumn', easy: .7, par: 0, goals: [], place: 1, home: HOMES.ledge, reach: 4200, wander: 12,
  start: s => { headTo(s, -330, 130, 860, .3, 1); s.murmur.herd(-420, 300); s.kids.spawn(3, s.falcon.pos) },
  steps: [...alley(Math.floor(Math.random() * 90)), land('帶回窗台', true)],
}

// ---------- 每日飛行用的任務積木 ----------
export type TaskId = 'pigeon' | 'duck' | 'snipe' | 'chase' | 'murmur' | 'pair' | 'teach' | 'eagle' | 'strait' | 'marsh' | 'tower'
export const TASKS: Record<TaskId, { place: string; /** 在南方：落腳的地方和那裡的天色 */ south?: Partial<Mission>; what: string; par: number; no: string[]; steps: (n: number) => Step[]; start?: (s: Sim, n: number) => void }> = {
  pigeon: { place: '河谷', what: '從鴿群裡帶一隻回來', par: 150, no: [], start: (s, n) => meetFlock(s, 'pigeon', n % 10, 240, 52), steps: n => hunt('pigeon', 4 + n % 5) },
  duck: { place: '河口', what: '攔下離不開水的綠頭鴨', par: 170, no: [], start: (s, n) => meetFlock(s, 'duck', 13 + n % 4, 290, 86), steps: n => hunt('duck', 3 + n % 8) },
  snipe: { place: '溼草地', what: '跟上田鷸左右急轉的節奏', par: 170, no: [], start: (s, n) => meetFlock(s, 'snipe', n % 6, 220, 52), steps: n => hunt('snipe', n % 6) },
  chase: { place: '樹冠線', what: '貼著樹梢追到林鴿', par: 180, no: ['save', 'low', 'speed'], start: (s, n) => meetRunner(s, [-62, 130, 322][n % 3], [846, 826, 742][n % 3], n), steps: n => chase(n) },
  murmur: { place: '鳥群', what: '衝散椋鳥，帶一隻回來', par: 190, no: ['save'], start: meetSwarm, steps: () => murmur() },
  pair: { place: '崖頂', what: '和伴侶一趕一撲', par: 230, no: ['save'], start: (s, n) => meetMate(s, [6, 1, 3, 8][n % 4]), steps: n => pair(4 + n % 5) },
  teach: { place: '山坡', what: '教孩子在空中接食', par: 200, no: ['first', 'save'], start: s => s.kids.spawn(2, s.nest), steps: () => [...teach(true), ...teach(false)] },
  eagle: { place: '巢崖', what: '趕走盯上巢的金鵰', par: 190, no: ['safe', 'first', 'save'], start: raid, steps: () => eagle() },
  // 走過遷徙那一季才會出現
  strait: { place: '海峽', what: '跟著鷹群盤旋，滑到燈塔', par: 190, no: ['first', 'safe', 'speed', 'low', 'clean', 'style'], south: { home: HOMES.light, reach: 2900, wander: 14, wings: true }, start: (s, n) => { const w = n % 2; headTo(s, w ? -520 : 260, 230, w ? -2330 : -1640, w ? .7 : .6, 1); s.kids.spawn(3, s.falcon.pos) }, steps: n => [...(n % 2 ? rise(1) : []), ...rise(2, '收翅，滑向燈塔'), land('慢下來，停上燈塔')] },
  marsh: { place: '濕地', what: '把水鳥趕向等著的孩子', par: 170, no: ['first', 'safe', 'speed', 'save', 'low'], south: { home: HOMES.post, reach: 1700, wander: 11 }, start: (s, n) => { s.murmur.herd(-460 + n % 5 * 60, 260 + n % 3 * 90); headTo(s, -300, 46, -70, -.25, 1); s.kids.spawn(3, s.falcon.pos) }, steps: n => { const P = [[-620, 560], [-90, 400], [-500, 420], [-60, 560], [-640, 380]]; let at = [-460 + n % 5 * 60, 260 + n % 3 * 90]; return [0, 1, 2].map(k => { const d = (p: number[]) => Math.hypot(p[0] - at[0], p[1] - at[1]); P.sort((a, b) => d(b) - d(a)); at = P.splice(k ? 0 : n % 2, 1)[0]; return herd(k, at[0], at[1]) }).concat(land('停上水裡那根木樁')) }   /* 每次都挑遠的那一邊等 */ },
  tower: { place: '高樓', what: '在樓間追到一隻鴿子', par: 180, no: ['first', 'safe', 'save', 'low', 'speed'], south: { home: HOMES.ledge, reach: 2600, wander: 7, gust: true }, start: s => { headTo(s, 96, 62, 1560, 0, 1); s.kids.spawn(3, s.falcon.pos) }, steps: n => [...alley(n), land('帶回窗台', true)] },
}
export { raidFail }
