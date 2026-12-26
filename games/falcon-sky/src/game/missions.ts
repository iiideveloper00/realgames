import * as THREE from 'three'
import { smooth } from '../core/math'
import { surfaceAt } from '../world/terrain'
import type { SeasonK } from '../world/atmos'
import { Kind, QUARRY } from './ai'
import type { Sim } from './sim'

const V3 = THREE.Vector3
export interface Marker { p: THREE.Vector3; kind: 'thermal' | 'nest' | 'prey' | 'flock' | 'eagle' | 'mate' | 'swarm' }
/** hunt：這一步可以鎖定獵物；chase：貼樹冠追獵的操作；act：煞車鍵改成放手 */
export interface Step { id: string; text: string; /** 可以從這一步接著玩 */ cp?: boolean; /** 這一步開始時爪上有獵物 */ carry?: boolean; hint?: string; hunt?: boolean; chase?: boolean; act?: 'drop'; /** 還不能鎖定 */ wait?(s: Sim): boolean; enter?(s: Sim): void; run(s: Sim, dt: number): boolean | void; marker?(s: Sim): Marker | null; bar?(s: Sim): number }
/** icon＋v 是畫面上看到的；text 給輔助朗讀與點開查看 */
export interface Goal { id: string; icon: string; v: string; text: string; ok(s: Sim): boolean }
export interface Mission { name: string; sub: string; mood: string; season: SeasonK; steps: Step[]; goals: Goal[]; easy: number; par: number; reward?: string; rewardSub?: string; food?: boolean; raid?: boolean; look?: number; reach?: number; wind?: number; start?(s: Sim): void; always?(s: Sim, dt: number): void }
export const FREE = 100, DAILY = 101

// ---------- 挑戰條件 ----------
export const G = {
  speed: (n: number): Goal => ({ id: 'speed', icon: 'tuck', v: `${n}`, text: `俯衝時速超過 ${n} 公里（從 ${Math.round(n * n / 3000) * 10} 公尺高收翅）`, ok: s => s.topSpeed * 3.6 >= n }),
  first: (n = 0): Goal => ({ id: 'first', icon: 'aim', v: n ? `≤ ${n}` : '0', text: n ? `出手落空不超過 ${n} 次` : '每次出手都命中', ok: s => s.st.miss <= n }),
  clean: (n = 0): Goal => ({ id: 'clean', icon: 'tree', v: n ? `≤ ${n}` : '0', text: n ? `碰到樹枝或地面不超過 ${n} 次` : '全程不碰到樹枝和地面', ok: s => s.st.bumps <= n }),
  quick: (m: number): Goal => ({ id: 'quick', icon: 'clock', v: `${m}:00`, text: `${m} 分鐘內完成`, ok: s => s.t0 <= m * 60 }),
  save: (n: number): Goal => ({ id: 'save', icon: 'wing', v: `≤ ${n}`, text: `拍翅不超過 ${n} 秒`, ok: s => s.st.flap <= n }),
  low: (): Goal => ({ id: 'low', icon: 'low', v: '', text: '高速俯衝後，在離地 15 公尺內拉起', ok: s => s.st.low > 0 }),
  safe: (): Goal => ({ id: 'safe', icon: 'crow', v: '0', text: '不被烏鴉或金鵰碰到', ok: s => s.st.hurt === 0 }),
  style: (n: number): Goal => ({ id: 'style', icon: 'quill', v: `${n}`, text: `花式分數達到 ${n}`, ok: s => s.st.style >= n }),
  skim: (): Goal => ({ id: 'skim', icon: 'wave', v: '', text: '貼著水面掠過一次', ok: s => s.st.skim > 0 }),
  splits: (n: number): Goal => ({ id: 'splits', icon: 'swarm', v: `× ${n}`, text: `衝散鳥群 ${n} 次`, ok: s => s.st.splits >= n }),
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
const pick = (text = '接住獵物', hint = '飛過去就能抓起'): Step => ({ id: 'pick', text, hint, marker: s => s.fallen ? { p: s.fallen.p, kind: 'prey' } : null, run: s => { if (s.held) return true; if (!s.fallen) s.goto('seek') } })
export const hunt = (kind: Kind | null = 'pigeon', i = 6): Step[] => {
  const q = () => QUARRY[kind ?? 'pigeon']
  return [
    { id: 'seek', cp: true, text: kind ? `飛到${q().name}上空` : '找一群獵物，飛到牠們上空', hint: '高度就是速度', hunt: true, enter: s => s.ensure(kind ?? (['pigeon', 'duck', 'pigeon', 'snipe'] as Kind[])[s.flights++ % 4], kind ? i : -1), marker: s => s.overMark(), run: s => { const q = s.lock?.p ?? s.flock.c, f = s.falcon.pos, up = f.y - q.y; return up > (s.flock.k.id === 'duck' ? 88 - 32 * s.help : 46 - 14 * s.help) && Math.hypot(q.x - f.x, q.z - f.z) < up * 2.7 + 60 || !!s.held || !!s.fallen } },
    { id: 'dive', text: kind ? `對準落單的${q().who}，按住收翅俯衝` : '對準落單的那隻，按住收翅俯衝', hint: q().tip, hunt: true, marker: s => s.lock ? null : s.flockMark(), run: (s, dt) => { if (s.fallen || s.held) return true; s.acc = !s.input.tuck && s.falcon.tuck < .3 && s.falcon.pos.y < (s.lock?.p ?? s.flock.c).y + (s.flock.k.id === 'duck' ? 40 : 20) ? s.acc + dt : 0; if (s.acc > 2.5) s.goto('seek') } },
    pick(),
  ]
}
/** 貼著樹冠追：收翅鍵變成衝刺 */
const chase = (seed: number): Step[] => [
  { id: 'seek', cp: true, text: '飛進河谷，找那隻林鴿', enter: s => { if (!s.runner.on) s.runner.spawn(s.falcon.pos, seed + s.tries * 13, s.radius) }, marker: s => ({ p: s.runner.q.p, kind: 'prey' }), run: s => s.runner.run },
  { id: 'chase', text: '貼著樹冠咬住牠', hint: 'sprint', chase: true, marker: s => s.falcon.pos.distanceTo(s.runner.q.p) > 34 ? { p: s.runner.q.p, kind: 'prey' } : null, bar: s => 1 - s.runner.wind, run: s => !!s.held },
]
const murmur = (): Step[] => [
  { id: 'seek', cp: true, text: '黃昏的鳥群在山谷上空，飛到牠們上方', enter: s => { if (!s.murmur.on) s.murmur.spawn(-690, 380); s.flock.off() }, marker: s => s.over(s.murmur.c, 64, 'swarm'), run: s => s.murmur.c.distanceTo(s.falcon.pos) < 330 && s.falcon.pos.y > s.murmur.c.y + 55 || s.st.splits > 0 },
  { id: 'split', text: '收翅衝進去，把牠們衝散', hint: '時速要過 90', marker: s => s.help > .5 ? { p: s.murmur.c, kind: 'swarm' } : s.falcon.pos.y < s.murmur.c.y + 30 && s.falcon.tuck < .3 || s.murmur.c.distanceTo(s.falcon.pos) > 90 ? s.over(s.murmur.c, 40, 'swarm') : null, run: s => s.flock.active && s.flock.birds.some(q => q.st === 'flee') },
  { id: 'dive', text: '有幾隻落單了，趁現在', hint: QUARRY.starling.tip, hunt: true, marker: s => s.lock ? null : s.lone(), run: s => { if (s.fallen || s.held) return true; if (s.stepT > 1 && !s.flock.birds.some(q => !q.hide && q.st !== 'gone')) s.goto('split') } },
  pick(),
]
/** 伴侶趕、你在上面等 */
const pair = (i = 6): Step[] => [
  { id: 'join', cp: true, text: '飛到伴侶身邊', hint: '牠在崖頂上空等你', enter: s => { s.ensure('pigeon', i); if (s.mate.mode === 'off' || !s.mate.has && s.mate.p.distanceTo(s.falcon.pos) > 420) s.mate.spawn(new V3(s.nest.x + 170, s.nest.y + 95, s.nest.z + 190)) }, marker: s => ({ p: s.mate.p, kind: 'mate' }), run: s => { if (s.stepT > 8 && s.mate.mode === 'circle') s.mate.set('escort') /* 沒過去，牠就自己飛過來 */; return s.falcon.pos.distanceTo(s.mate.p) < 42 } },
  { id: 'seek', text: '爬到鴿群上空，等伴侶把牠們趕出來', hint: '高過鴿群 75 公尺', enter: s => { s.ensure('pigeon', i); s.flock.loiter(); s.mate.set('escort'); s.emit('mateCall') }, marker: s => s.over(s.flock.c, 84, 'flock'), bar: s => Math.max(0, Math.min(1, (s.falcon.pos.y - s.flock.c.y) / 75)) * smooth(520, 330, s.falcon.pos.distanceTo(s.flock.c)), run: (s, dt) => { s.acc = s.falcon.pos.y > s.flock.c.y + 75 && Math.hypot(s.falcon.pos.x - s.flock.c.x, s.falcon.pos.z - s.flock.c.z) < 300 ? s.acc + dt : 0; return s.acc > .5 || !!s.fallen || !!s.held } },
  { id: 'dive', text: '伴侶衝下去了，盯住被趕上來的那隻', hint: '十秒的機會', hunt: true, wait: s => s.mate.mode === 'drive', enter: s => { if (!s.fallen && !s.held) { s.mate.set('drive'); s.emit('mateCall') } }, marker: s => s.lock ? null : s.lone() ?? s.flockMark(), run: (s, dt) => { if (s.fallen || s.held) return true; s.acc = !s.input.tuck && s.falcon.tuck < .3 && s.falcon.pos.y < (s.lock?.p ?? s.flock.c).y + 15 ? s.acc + dt : 0; if (s.stepT > 6 && s.mate.mode === 'circle' && (s.acc > 3 || !s.lock && !s.flock.birds.some(q => q.st === 'driven'))) { s.emit('retryDrive'); s.goto('seek') } } },
  pass('伴侶接走了，飛到牠正下方', false),
  pick('接住牠拋下的獵物', '保持在下方，迎上去'),
]
/** 空中接食：伴侶帶著獵物，飛到牠下方等牠鬆爪 */
function pass(text: string, bring: boolean): Step {
  return { id: 'pass', cp: bring, text, hint: '保持在下方二十公尺內', enter: s => { if (bring) { if (s.mate.mode === 'off') s.mate.spawn(new V3(s.nest.x - 60, s.nest.y + 70, s.nest.z + 90)); const h = s.spare(); s.mate.has = h; h.st = 'held'; h.limp = 1; s.mate.set('bring'); s.emit('mateCall') } else if (s.fallen) s.mate.set('fetch') }, marker: s => ({ p: s.mate.p, kind: 'mate' }), bar: s => Math.min(1, s.mate.hold / .8), run: s => { if (s.held) return true; if (s.mate.has || s.mate.mode !== 'circle') return; if (s.fallen) return true; if (bring) s.give(); else s.goto('seek') } }
}
/** 帶獵物爬高、放手，讓幼鳥在空中接 */
const teach = (first: boolean): Step[] => [
  ...(first ? [] : [pass('伴侶又帶回一隻，飛到牠下方接住', true)]),
  { id: 'pick', cp: first, text: first ? '帶上巢裡的存糧' : '接住獵物', hint: '飛過去就能抓起', enter: s => { if (first && !s.held && !s.fallen) s.give() }, marker: s => s.fallen ? { p: s.fallen.p, kind: 'prey' } : null, run: s => { if (s.held) return true; if (!s.fallen) { s.give(); s.emit('newFood') } } },
  { id: 'lift', text: '爬高，孩子會跟上來', hint: '離地 100 公尺以上', marker: () => null, bar: s => s.above / (100 - 40 * s.help), run: s => { if (!s.held) { s.goto('pick'); return } return s.above > 100 - 40 * s.help && !!s.kids.learner && s.kids.learner.p.distanceTo(s.falcon.pos) < 70 + 60 * s.help } },
  { id: 'drop', text: '按「放手」，讓牠在空中接住', act: 'drop', run: s => { if (s.above < 60 - 25 * s.help) { s.goto('lift'); return } return !s.held } },
  { id: 'watch', text: '看牠追上去', run: s => { if (s.kids.birds.some(k => k.st === 'eat')) return true; if (!s.kids.target && s.stepT > .5) s.goto('pick') } },
]
const eagle = (): Step[] => ['飛到金鵰上方，收翅撞擊', '別讓牠靠近巢，再一次', '最後一擊'].map((text, k): Step => ({ id: 'eagle', cp: true, text, hint: k ? '' : '速度要超過 110', marker: s => s.over(s.eagle.p, 32, 'eagle'), run: s => s.eagle.hp <= 2 - k, bar: s => (3 - s.eagle.hp) / 3 }))
/** 從巢的上方朝海面起飛，金鵰就在正前方、比你低一點，迎面飛過來 */
const raid = (s: Sim) => { s.danger = 0; s.falcon.reset(s.nest.clone().add(new V3(70, 66, 0)), new V3(-1, .02, 0), 16); s.eagle.hp = 3; s.eagle.spawn('raid', s.nest.clone().add(new V3(-200, 26, 14))); s.eagle.v.set(15, 0, 0); s.emit('eagleSteal') }
const raidFail = (s: Sim) => { if (s.danger >= 1) s.fail('金鵰攻占了巢穴', '從牠上方收翅俯衝，速度夠快才擊得退') }

// ---------- 八章 ----------
const climbTo = 290
export const MISSIONS: Mission[] = [
  {
    name: '乘風', look: 1, sub: '學會不拍翅膀也能飛高', mood: 'day', season: 'spring', reward: '領地擴大到河谷', rewardSub: '鷹眼開啟：能鎖定遠處的獵物', easy: .85, par: 200, goals: [G.speed(200), G.save(25)], start: s => s.falcon.reset(new V3(s.nest.x - 330, 400, s.nest.z + 420), new V3(.12, .02, -1), 17),
    steps: [
      { id: 'steer', cp: true, text: '左右推動，傾身轉彎', hint: 'steer', enter: s => s.meet(), run: (s, dt) => { s.acc += Math.abs(s.input.x) > .45 ? dt : 0; return s.acc > .9 && s.stepT > 2.6 || s.stepT > 5.5 }, bar: s => s.acc / .9 },
      { id: 'stoop', cp: true, text: '按住收翅，俯衝抓住牠', hint: 'tuck', enter: s => s.meet(), run: s => !!s.held, bar: s => s.giftK },
      { ...toNest('把牠帶回巢', false), carry: true, enter: s => s.sweep() },
      { id: 'find', cp: true, text: '往海鷗盤旋的地方飛', hint: '牠們腳下有上升的熱空氣', enter: s => s.nearThermal(), marker: s => ({ p: s.thermalMark(), kind: 'thermal' }), run: s => s.inThermal > .5 },
      { id: 'climb', text: '繞著圈，讓熱氣流托你上去', hint: 'circle', enter: s => { s.baseY = s.falcon.pos.y; s.topY = Math.max(s.nest.y + 55, Math.min(climbTo, s.baseY + 120), s.baseY + 45) }, marker: s => s.inThermal > .3 ? null : { p: s.thermalMark(), kind: 'thermal' }, run: s => s.falcon.pos.y > s.topY, bar: s => (s.falcon.pos.y - s.baseY) / Math.max(s.topY - s.baseY, 20) },
      toNest('飛回巢', false),
    ],
  },
  { name: '第一次俯衝', look: 1, sub: '雛鳥餓了，帶一隻鴿子回家', mood: 'warm', season: 'spring', reward: '雛鳥長出羽毛', rewardSub: '俯衝更快，領地延伸到森林。每日飛行也開啟了', easy: .85, par: 240, goals: [G.first(), G.speed(220)], start: s => { s.crows.place(-640, 330); meetFlock(s, 'pigeon', 1, 235, 52) }, steps: [...hunt('pigeon', 6), toNest('帶獵物回巢')] },
  {
    name: '風雨', look: 2, sub: '暴風雨來了，雛鳥等不了太久', mood: 'storm', season: 'summer', reward: '雛鳥站上了崖邊', rewardSub: '體力更持久，領地直到山脈', easy: .7, par: 420, food: true, goals: [G.quick(6), G.safe()],
    start: s => { s.crows.place(-560, 420); s.food = .72; meetFlock(s, 'pigeon', 7, 235, 52, -.6) },
    always: (s, dt) => {
      s.food = Math.max(0, s.food - dt / 620); if (s.food <= 0) s.fail('雛鳥撐不下去了', '早點俯衝，節省拍翅的時間')
      if (s.held && s.eagle.mode === 'off' && s.stolen < 1 && s.falcon.pos.distanceTo(s.nest) > 260 && s.stepT > 1.2) { s.stolen++; const f = s.falcon; s.eagle.spawn('steal', f.pos.clone().addScaledVector(f.vel.clone().setY(0).normalize(), -210).add(new V3(40, 70, 30))); s.emit('eagleSteal') }
    },
    steps: [...hunt('pigeon', 7), toNest('帶獵物回巢'), ...hunt('pigeon', 6), toNest('把第二隻帶回家')],
  },
  { name: '守巢', look: 3, sub: '金鵰盯上了你的孩子', mood: 'dusk', season: 'summer', reward: '牠們準備好了', rewardSub: '', easy: .55, par: 200, raid: true, goals: [G.quick(4), G.speed(250)], start: raid, always: raidFail, steps: [...eagle(), toNest('回到孩子身邊', false)] },
  { name: '樹冠線', look: 4, sub: '牠貼著樹梢逃，你也只能貼著樹梢追', mood: 'warm', season: 'autumn', reward: '翅膀記住了森林', rewardSub: '孩子們離巢了，下一章在河口的晨霧裡', easy: .7, par: 240, goals: [G.clean(4), G.quick(4)], start: s => { meetRunner(s, -62, 846, 3); s.kids.spawn(2, s.falcon.pos) }, steps: [...chase(3), toNest('帶獵物回巢')] },
  { name: '晨霧河口', look: 4, sub: '鴨群飛得又低又快，而且離不開水', mood: 'mist', season: 'autumn', reward: '河口也是你的獵場', rewardSub: '冬天快到了，伴侶在崖頂等你', easy: .7, par: 220, goals: [G.speed(240), G.low()], start: s => meetFlock(s, 'duck', 15, 285, 86), steps: [...hunt('duck', 6), toNest('帶獵物回巢')] },
  { name: '並肩', look: 4, sub: '雪停了，兩隻隼一起狩獵', mood: 'clear', season: 'winter', reward: '默契', rewardSub: '黃昏時，山谷裡會聚集上千雙翅膀', easy: .75, par: 330, goals: [G.first(1), G.quick(6)], start: s => meetMate(s, 6), steps: [...pair(6), toNest('一起回到崖上')] },
  { name: '萬翅', look: 4, sub: '上千隻椋鳥像一團會呼吸的雲', mood: 'dusk', season: 'autumn', reward: '牠們學會了', rewardSub: '', easy: .75, par: 480, goals: [G.splits(3), G.style(500)], start: s => { meetSwarm(s); s.kids.spawn(2, s.falcon.pos) }, steps: [...murmur(), toNest('帶獵物回巢'), ...teach(true), ...teach(false), toNest('回到崖上，看牠們飛', false)] },
]
export const FREEM: Mission = {
  name: '自由翱翔', sub: '這片天空是你的', mood: 'warm', season: 'summer', easy: .7, par: 0, goals: [],
  start: s => { s.crows.place(-640, 330); s.eagle.spawn('patrol', new V3(200, 420, 300)); const l = s.life; if (l.i === 4) s.kids.spawn(3, s.nest); if (l.i >= 4) { s.mate.spawn(new V3(s.nest.x + 120, s.nest.y + 90, s.nest.z + 100)); if (l.i === 5) s.mate.set('escort') } if (l.s !== 'summer') s.murmur.spawn(-690, 380) },
  always: s => { if (s.held && s.eagle.mode === 'patrol' && s.stolen < 1 && s.stepT > 6 && s.falcon.pos.distanceTo(s.nest) > 400) { s.stolen = 1; s.eagle.mode = 'steal'; s.eagle.t = 0; s.emit('eagleSteal') } if (!s.held) { s.stolen = 0; if (s.eagle.mode === 'off') s.eagle.mode = 'patrol' } },
  steps: [...hunt(null), toNest('帶獵物回巢')],
}

// ---------- 每日飛行用的任務積木 ----------
export type TaskId = 'pigeon' | 'duck' | 'snipe' | 'chase' | 'murmur' | 'pair' | 'teach' | 'eagle'
export const TASKS: Record<TaskId, { place: string; what: string; par: number; no: string[]; steps: (n: number) => Step[]; start?: (s: Sim, n: number) => void }> = {
  pigeon: { place: '河谷', what: '從鴿群裡帶一隻回來', par: 150, no: [], start: (s, n) => meetFlock(s, 'pigeon', n % 10, 240, 52), steps: n => hunt('pigeon', 4 + n % 5) },
  duck: { place: '河口', what: '攔下離不開水的綠頭鴨', par: 170, no: [], start: (s, n) => meetFlock(s, 'duck', 13 + n % 4, 290, 86), steps: n => hunt('duck', 3 + n % 8) },
  snipe: { place: '溼草地', what: '跟上田鷸左右急轉的節奏', par: 170, no: [], start: (s, n) => meetFlock(s, 'snipe', n % 6, 220, 52), steps: n => hunt('snipe', n % 6) },
  chase: { place: '樹冠線', what: '貼著樹梢追到林鴿', par: 180, no: ['save', 'low', 'speed'], start: (s, n) => meetRunner(s, [-62, 130, 322][n % 3], [846, 826, 742][n % 3], n), steps: n => chase(n) },
  murmur: { place: '鳥群', what: '衝散椋鳥，帶一隻回來', par: 190, no: ['save'], start: meetSwarm, steps: () => murmur() },
  pair: { place: '崖頂', what: '和伴侶一趕一撲', par: 230, no: ['save'], start: (s, n) => meetMate(s, [6, 1, 3, 8][n % 4]), steps: n => pair(4 + n % 5) },
  teach: { place: '山坡', what: '教孩子在空中接食', par: 200, no: ['first', 'save'], start: s => s.kids.spawn(2, s.nest), steps: () => [...teach(true), ...teach(false)] },
  eagle: { place: '巢崖', what: '趕走盯上巢的金鵰', par: 190, no: ['safe', 'first', 'save'], start: raid, steps: () => eagle() },
}
export { raidFail }
