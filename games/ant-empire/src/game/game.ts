import { active, delay } from '../core/timers'
import * as THREE from 'three'
import { V, clamp, damp, lerp, smooth, hyp } from '../core/math'
import { Engine } from '../render/engine'
import { QUALITY, type Quality } from '../render/post'
import { Hud } from '../ui/hud'
import { Audio } from '../audio'
import { Player } from './player'
import { Trails, type Trail } from './trail'
import { Food, type Item } from './food'
import { readyFood, foodKit, foodMesh, type FoodKind } from './foodgeo'
import { Colony, type Ant } from './colony'
import { Spider } from './spider'
import { Beetle } from './beetle'
import { Robot } from './robot'
import { Bridge } from './bridge'
import { Rhythm } from './rhythm'
import { Antlion } from './antlion'
import { FX } from './fx'
import { Pot } from './pot'
import { NestView } from '../nest/nestview'
import { AntRenderer } from '../ants/render'
import { weavePress, unsafeTrail, CH, CMAP, DONE, nextRun, SPOTS_FREE, SPOTS_KIT, mmss, spiderStep, beetleStep, bridgeSteps, type Mission, type Hint, type Show } from './missions'
import { Coach, type Gest } from './coach'
import { dayMission, encoreField, type Day } from './daily'
import { ROOMS, RANKS, SLOTS, free as rooms, rankOf, lv, pairOn, ALBUM } from './growth'
import { LINES, VOICED } from './lines'
import { I, pic, dots } from '../ui/icons'
import { NEST, SPOT, MAP, PITS, honeyStem, L, type MapId } from '../world/layout'
import { K } from '../world/kitchen'
import type { SkyId } from '../world/skies'
import { B } from '../world/pot'
import { bank, wet, obst, groundH, ford, water } from '../world/sdf'
import { take, apply, type Snap } from './snap'
import { flow, askFlow, flowReady, clearFlow } from './flow'
import { later, rest } from '../core/later'
import type { Batch } from '../render/batch'
import { pace } from '../core/pace'
import { gen } from '../gen/gen'
import { U, NEED, previews } from '../world/materials'
import { load, store, canStore, fresh, type Save, type RoomId, type DayRec } from '../save'

/** 按「咬」時，離表面這麼近（mm）就會自己走過去 */
const REACH = 30
const cutaway = (m: Mission | null) => m?.id === 'b7' || m?.id === 'b8' || m?.id === 'day-flood'
export type Mode = 'title' | 'load' | 'play' | 'pause' | 'nest' | 'result'
export type Run = { kind: 'story'; ch: 0 | 1 | 2; i: number } | { kind: 'free'; map: MapId } | { kind: 'day'; day: Day; team: string }
export interface Result { run: Run; name: string; pic: string; stars: boolean[]; tags: string[]; time: number; best: number; record: boolean; got: number; extra: number; lost: number; next: Run | null; /** 新拿到的星星換來什麼；from＝本來就有幾顆 */ gift: { ants: number; food: number; from: number } }
const _v = V(), _w = V(), _dir = V()
/** 掛在莖上、要爬上去才拿得到的（草地第一關的蜜露） */
const stem = (it?: Item | null) => !!it?.perched && MAP.id === 'yard'
/** 各地圖平常的配樂 */
const tune = () => (MAP.id === 'yard' ? 'explore' : MAP.id === 'pot' ? 'pot' : 'kitchen')
/** 大甲蟲登場鏡頭的長度（秒） */
const SHOT = 2.9
// 每段各佔一格，入口網站暫停時不跨到下一段。
const setupFrame = () => new Promise<void>(resolve => requestAnimationFrame(() => delay(resolve)))
export class Game {
  burrow?: import('./burrow').Burrow
  get floodRank() { return Math.floor(((this.save.stars[14] || 0) + (this.save.stars[15] || 0)) / 2) }
  save: Save = load(); mode: Mode = 'title'; engine: Engine; hud: Hud; audio = new Audio(); player!: Player; trails!: Trails; food!: Food; colony!: Colony; spider!: Spider; beetle!: Beetle; robot!: Robot; bridge!: Bridge; rhythm!: Rhythm; antlion!: Antlion; pot!: Pot; fx!: FX; nest!: NestView; ants!: AntRenderer
  /** 操作教學：哪些動作自己做對過、現在該示範哪一個 */ coach = new Coach(this); /** 系統正在幫忙走的那一段還剩幾秒 */ autoT = 0; /** 剛叫過同伴幾秒 */ calledT = 9; /** 加碼時間想收工了：帶路回巢 */ private bound = false
  run: Run = { kind: 'free', map: 'yard' }; mission: Mission | null = null; result: Result | null = null
  shakeV = 0; stormTo = 0; rainT = 0; walked = 0; looked = 0; step = 0; eggs = 0; clock = 0; got = 0; stolen = 0; hurts = 0; losses = 0; bridges = 0; raids = false; speedMul = 1; encore = -1; wave = 0; doneT = -1; private snap: Snap | null = null; private snapT = 0; private got0 = 0
  /** 過關慶祝過了幾秒；−1＝沒有 */ party = -1; private eggAt: THREE.Vector3[] = []; /** 開場帶你看大甲蟲的鏡頭還剩幾秒 */ shot = 0
  private hatchT = 6; private fadeTo = 0; private downT = -1; private lackT = 0; private met: Item | null = null; private roundT = 0; private aidT = 0; private road: { x: number; z: number }[] = []; /** 正要回巢替它找人 */ private fetch: Item | null = null; /** 開場放在腳邊的第一口 */ private snack: Item | null = null; private hintNow: Hint | '' = ''; private nudgeT = 0; private along = 0; private nBest = 0; private nStep = -1; private nAt = V(); private goalAt: THREE.Vector3 | null = null; /** 鏡頭該慢慢轉過去的方向；沒有就不轉 */ camAt: THREE.Vector3 | null = null; private calmT = 0; private freeT = 0; private spT = 160; private wallT = 0;  private biteT = 0; private last = V(); private hitT = 0; private stash: { w: number; s: number } | null = null; private from: 'play' | 'title' | 'result' = 'play'; private said = new Set<string>(); private helpT = 0
  constructor(canvas: HTMLCanvasElement) { this.engine = new Engine(canvas); this.hud = new Hud()
    this.input.onButtonEnd = (act, cancelled, quick) => {
      if (act === 'phero' && cancelled) this.trails?.cancelStroke()
      if (act !== 'bite' || !this.pot) return false
      if (cancelled) this.pot.flight.cancelHold()
      return this.pot.endPress(cancelled, quick)
    }
  }
  /** 世界準備好了沒：沒好之前首頁就能看、能按，按了先記著 */ ready = false
  get input() { return this.hud.input }
  get herd() { return this.pot.herd }
  get rank() { return rankOf(this.save.total) }
  /** 住得下幾隻：育嬰室、聚落等級，再加每顆關卡星星一隻；總數封頂，畫面才不會變慢 */
  get cap() { return Math.min(46, 20 + [0, 12, 16, 20][lv(this.save, 'nursery')] + this.rank + this.save.stars.reduce((a, b) => a + (b ?? 0), 0)) }
  get soldierCap() { return [0, 6, 8, 10][lv(this.save, 'barracks')] }
  /** 目前要對付的大型天敵 */
  get boss() { return this.beetle.active ? this.beetle : this.spider }
  /** 任務需要的最低人手：低於這個數，蟻后免費補卵，不會因為傷亡卡關 */
  get floor() { return this.run.kind === 'story' ? (this.run.ch ? 14 : [8, 10, 13, 14][this.run.i]) : this.run.kind === 'day' ? 11 : 14 }
  get daily() { return this.run.kind === 'day' ? this.run : null }
  quality(): Quality { return this.save.quality === 'auto' ? QUALITY[this.guess()] : QUALITY[this.save.quality] }
  private guess() { const m = matchMedia('(pointer: coarse)').matches, n = navigator.hardwareConcurrency || 4, mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 6; return !m ? 'high' : n >= 8 && mem >= 6 ? 'mid' : 'low' }
  /** 先準備入口關卡，再趁封面還在時備好這張地圖和蟻巢 */
  async init(prog: (k: number, t: string) => void) {
    const e = this.engine, r = this.entry, m = r.kind === 'story' ? CH[r.ch][r.i] : r.kind === 'day' ? dayMission(r.day) : null, map = m?.map ?? (r as { map: MapId }).map, sky = m?.sky ?? this.localSky(map); MAP.mound = this.rank; MAP.mound2 = this.second(r); foodKit.adopt = (o, now) => e.adopt(o, now); gen.ahead(map, MAP.mound, MAP.mound2); for (let i = 0; i < 4; i++) void gen.body('ant' + i)
    const land = new Promise<void>((ok) => (e.onLand = ok)); const go = e.begin(this.quality(), map, sky).then(() => rest()).then(() => { const w = e.setMap(map); return w }); /* 材質好了就開始等地圖 */ void go
    await Promise.race([land, go]) /* 地圖那邊失敗就跟著失敗，不要一直等 */; e.onLand = undefined; prog(0.3, '高度圖'); this.player = new Player(this); this.trails = new Trails(this); this.ants = new AntRenderer(e.scene); const ants = this.ants.want(true); await rest(); this.food = new Food(this); this.colony = new Colony(this); this.colony.lost = this.save.lost || 0; this.eggs = this.save.eggs; this.spider = new Spider(this); await rest(); this.beetle = new Beetle(this); this.robot = new Robot(this); this.bridge = new Bridge(this); this.rhythm = new Rhythm(this); this.antlion = new Antlion(this); this.pot = new Pot(this); await rest(); this.fx = new FX(this); this.nest = new NestView(this); await rest()
    pace.eco = this.save.eco; this.audio.volume(this.save.music, this.save.sfx, this.save.voice); this.applyRooms(); this.colony.reset(this.save.workers, this.save.soldiers); this.player.spawn(18, 24, 0.75, 0.66); await rest(); const shade = e.compileRest(), kit = readyFood(this.fare(r, map), true), foe = this.foes(r), sk = e.setSky(sky)
    clearFlow(true, await go); prog(0.6, '地圖'); await Promise.all([ants, shade, kit, sk, ...foe.map((b) => b.bt.want(true))]); prog(0.8, '模型與著色器'); if (map === 'kitchen') { this.robot.make(); await e.adopt(this.robot.group, true) } if (map === 'pot') await this.pot.want(r, true);
    await Promise.all([this.prepareMap(map), this.nest.prepare(true)])
    this.fx.crumbs(this.player.b.c, 3); this.titleCam(0.01); this.world(0.016, true, false); await e.warm(e.scene.children.filter((o) => !(o as THREE.Light).isLight)); this.food.clear(); this.engine.setQuality(this.quality()); this.ready = true; prog(1, '好了')
  }
  /** 首頁按下去那一局一開場就看得到的食物 */
  private fare(r: Run, map: MapId): FoodKind[] { const s = this.save.snap, id = r.kind === 'story' ? CH[r.ch][r.i].id : '', big = ({ m2: 'leg', m3: 'cookie', m4: 'berry', k1: 'sugar', k2: 'cheese', b1: 'petal' } as Record<string, FoodKind>)[id]; return s ? [...new Set<FoodKind>(['crumb', ...s.items.map((i) => i.k)])] : r.kind === 'story' ? ['crumb', 'seed', ...(big ? [big] : [])] : this.larder(map).slice(0, 4) }
  /** 這張地圖會出現的食物，常見的在前 */
  private larder(map: MapId): FoodKind[] { return map === 'pot' ? ['crumb', 'seed', 'petal', 'cookie', 'nut', 'cheese', 'leg'] : map === 'yard' ? ['crumb', 'seed', 'leg', 'cookie', 'berry', 'cocoon'] : ['crumb', 'sugar', 'nut', 'cheese', 'cookie', 'seed', 'cocoon'] }
  /** 這一局一開場就會看到的天敵 */
  private foes(r: Run) { const l: { bt: Batch }[] = []; if (r.kind === 'story' && r.ch === 0 && r.i > 1) l.push(this.spider); if (r.kind === 'story' && r.ch === 0 && r.i === 2) l.push(this.antlion); if ((r.kind === 'story' && r.ch === 1 && r.i === 2) || (r.kind === 'day' && (r.day.goal === 'beetle' || r.day.map === 'kitchen'))) l.push(this.beetle); if (r.kind === 'day' && r.day.map === 'yard') l.push(this.spider); return l }
  /** 只準備當張地圖。別張的著色器由 setMap 在換場時編譯。 */
  private async prepareMap(map: MapId) {
    const e = this.engine
    const models = map === 'yard' ? Promise.all([this.fx.giant.make(), this.spider.bt.want(true), this.antlion.bt.want(true)])
      : map === 'kitchen' ? this.beetle.bt.want(true) : this.pot.want(null, true)
    await Promise.all([models, readyFood(this.larder(map), true), e.sharpen(map), e.sharpen('nest')])
    if (map !== 'kitchen') {
      const dew = foodMesh('dew') as THREE.InstancedMesh
      try { await e.adopt(dew, true) } finally { dew.dispose() }
    }
  }
  private applyRooms() { const s = this.save, d = this.daily; this.trails.life = 95 * [1, 2, 3, 4][lv(s, 'scent')] * (d?.day.cond === 'fade' ? 0.5 : 1) * (d?.team === 'scout' ? 1.3 : 1); this.speedMul = [1, 1.06, 1.1, 1.14][lv(s, 'track')] * (d?.team === 'scout' ? 1.12 : 1); this.colony.call = pairOn(s, 'call') ? 190 : 130; this.colony.tough = pairOn(s, 'guard') ? 1.4 : 1; this.colony.mul = d?.day.cond === 'brisk' ? 1.2 : 1; this.food.mul = d?.team === 'worker' ? 1.15 : 1; this.food.extra = d?.day.cond === 'bulky' ? 2 : 0; this.food.rich = d && (d.day.cond === 'bulky' || d.day.cond === 'rich') ? 1.5 : 1; this.colony.out = 7 + this.rank * 2 }
  // ---- 流程 ----
  /** 繼續主線：正在玩的那一章沒過完就接著玩，否則從前面找第一個還沒過完的；都過了就是自由覓食 */
  get next(): Run { return nextRun(this.save) }
  /** 第二個巢有多高：婚飛之前還沒有，之後跟著聚落長 */
  private second(r: Run) { return (r.kind !== 'story' || (r.ch === 2 && r.i >= 4)) && this.save.ch3 > 3 ? 1 + Math.max(0, this.rank - 5) * 0.14 : 0 }
  /** 首頁按下去會進的那一局：有沒玩完的先接著玩 */
  get entry(): Run { return this.save.snap?.run ?? this.next }
  begin() { void this.start(this.next) }
  startMission(i: number) { void this.start(i < 4 ? { kind: 'story', ch: 0, i } : { kind: 'free', map: 'yard' }) }
  /** 接著玩上次離開的那一局 */
  resumeRun() { const s = this.save.snap; if (s) void this.start(s.run, s) }
  start(run: Run, snap: Snap | null = null): Promise<void> {
    if (this.mode === 'load') return Promise.resolve(); this.snap = snap; this.chap0 = this.save.chap; this.restore(); this.run = run; const m = (this.mission = run.kind === 'story' ? CH[run.ch][run.i] : run.kind === 'day' ? dayMission(run.day) : null), map = m?.map ?? (run as { map: MapId }).map, sky = m?.sky ?? this.localSky(map)
    if (run.kind !== 'day') this.save.chap = CMAP.indexOf(map) as 0 | 1 | 2
    // 地下剖面自己繪製，不需要換掉首頁背後的地表、預熱另一張地圖。
    if (cutaway(m) || (map === MAP.id && sky === this.engine.moodId && !this.stale(map) && this.foes(run).every((b) => b.bt.ready))) return this.setup().catch(async error => {
      console.error(error); await active()
      this.save.chap = this.chap0; this.mode = 'load'; this.toTitle()
    })
    return this.travel(map, sky)
  }
  private chap0: 0 | 1 | 2 = 0
  /** 同一張地圖，但第二個巢的樣子變了，要重建 */
  private stale(map: MapId) { return map === 'pot' && (this.pot.dirty || Math.abs(MAP.mound2 - this.second(this.run)) > 0.01) }
  onLoad?: (v: boolean, pic: string, sky: SkyId) => void
  private async travel(map: MapId, sky: SkyId) {
    const replaceWorld = map !== MAP.id || this.stale(map)
    this.mode = 'load'; this.input.reset(); this.input.enabled = false; this.hud.show(false); this.clearField(); this.onLoad?.(true, this.mission?.pic ?? 'worker', sky); if (replaceWorld) { gen.ahead(map, this.rank, this.second(this.run)); void previews(NEED[map]) } /* 黑幕淡入的時候背景已經在算新地圖 */ await new Promise<void>((r) => delay(r, 380))
    later.hurry(true); try { const e = this.engine, foe = this.foes(this.run).map((b) => b.bt.want(true)); if (replaceWorld) { MAP.mound = this.rank; MAP.mound2 = this.second(this.run); this.pot.dirty = false; const kit = readyFood(this.larder(map), true); clearFlow(true, await e.setMap(map, undefined, true)); await kit; if (map === 'kitchen' && !this.robot.made) { this.robot.make(); await e.adopt(this.robot.group, true) } } if (replaceWorld) await this.prepareMap(map); await Promise.all(foe); /* 同一張地圖換關也要等對手備好，不然牠會先隱形 */ await e.setSky(sky); await active(); await this.setup(); await readyFood([...new Set(this.food.items.map((i) => i.kind))], true); await active(); this.frame(0.016, 0.016); later.hurry(false); this.onLoad?.(false, '', sky) } catch (x) { /* 換關失敗：不要卡在黑幕，回首頁再按一次就會重試 */ console.error(x); await active(); later.hurry(false); this.onLoad?.(false, '', sky); this.save.chap = this.chap0; this.toTitle() /* 沒玩完的那一局還留著 */ }
  }
  /** 自由覓食的天色跟著使用者當地時間 */
  private localSky(map: MapId): SkyId { const h = new Date().getHours(); if (map === 'pot') return h >= 5 && h < 11 ? 'bmorning' : h >= 11 && h < 16 ? 'bnoon' : 'bsunset'; return map === 'yard' ? (h < 5 || h >= 19 ? 'moon' : h < 9 ? 'mist' : h < 16 ? 'clear' : 'dusk') : h >= 6 && h < 15 ? 'kmorning' : h >= 15 && h < 22 ? 'kevening' : 'knight' }
  /** 每日遠征用臨時編隊；離開時把原來的族群還回來 */
  private restore() { if (!this.stash) return; const s = this.stash; this.stash = null; this.run = { kind: 'free', map: MAP.id }; this.applyRooms(); this.colony.reset(s.w, s.s) }
  private clearField() { this.burrow?.dispose(); this.burrow = undefined; this.fx.scent = null; this.hud.side = 0; this.party = -1; this.player.low = 0; this.shot = 0; this.bridge.release(); this.pot.clear(); this.food.clear(); this.trails.clear(); this.colony.removeRivals(); this.spider.gone(); this.beetle.gone(); this.robot.stop(); this.stormTo = 0; this.rainT = 0; this.raids = false; this.fx.raining = this.engine.mood.rain ?? 0; this.hud.struggle(-1); this.downT = -1; this.fadeTo = 0; this.hitT = 0 }
  private async setup() {
    const staged = typeof requestAnimationFrame === 'function' && (this.mode === 'title' || this.mode === 'load' || this.mission?.id === 'b6')
    if (staged) { this.mode = 'load'; this.input.enabled = false }
    if (pace.fresh() && this.save.quality === 'auto' && this.engine.q.name === 'low') this.engine.setQuality(QUALITY.mid); const r = this.run, m = this.mission, d = this.daily; this.clearField(); this.fetch = this.met = this.snack = null; this.hud.clearNotes(); this.fx.giant.rest(); this.lackT = 0; this.hud.say('', ''); this.step = 0; this.doneT = -1; this.encore = -1; this.clock = this.got = this.stolen = this.hurts = this.losses = this.bridges = 0; this.walked = this.looked = 0; this.helpT = 0; this.rhythm.best = 0; this.said.clear(); this.coach.reset(); this.nudgeT = this.along = this.biteT = this.guideT = 0; this.nStep = -1; this.goalAt = null; this.autoT = 0; this.bound = false; this.applyRooms(); this.food.stray = r.kind !== 'day' || r.day.goal === 'harvest'
    if (staged) await setupFrame()
    if (d) { this.stash = { w: this.colony.workers, s: this.colony.soldiers }; const lean = d.day.cond === 'lean', w = lean ? 7 : clamp(this.save.workers, 14, 22) + (d.team === 'worker' ? 4 : 0), s = lean ? (d.team === 'soldier' ? 5 : 3) : clamp(this.save.soldiers, 2, 5) + (d.team === 'soldier' ? 3 : 0); this.colony.out = w + s; this.colony.reset(w, s); this.raids = d.day.goal === 'defend' }
    else { for (const a of this.colony.ants) if (a.side === 0 && a.alive) { a.leg = -1; a.foe = null; a.item = null; a.b.fly = false; a.bk = -1; a.hp = a.max; if (a.st !== 'nest') this.colony.emerge(a, 14 + Math.random() * 26) } const min = r.kind === 'story' ? (r.ch ? 14 : [9, 9, 12, 14][r.i]) : 9; while (this.colony.workers < min) this.colony.birth(false) }
    this.player.spawn(7, -13, 0.55, -0.83); this.last.copy(this.player.b.c); this.engine.post.fade = 1; this.input.reset(); this.audio.hidden(false); this.audio.level('amb', MAP.id === 'kitchen' ? 0 : 0.55); this.audio.level('night', MAP.id === 'kitchen' ? 0.7 : 0)
    if (staged) await setupFrame()
    this.input.weaving = m?.id === 'b6'
    this.wave = 0; if (m?.id === 'b6') this.calledT = 9
    if (m && cutaway(m)) {
      this.mode = 'load'; this.hud.show(false); this.hud.gesture(''); this.hud.banner('', '', 0)
      const { Burrow } = await import('./burrow')
      await active()
      this.burrow = new Burrow(this,m.id === 'b8',this.snap?.flood)
      await this.burrow.prepare()
      this.clock = this.snap?.clock ?? 0; this.snap = null; this.step = this.burrow.sim.stage
      this.mode = 'play'; this.input.enabled = true; this.persist()
      return
    }
    if (m) {
      m.setup(this); const s = this.snap; this.snap = null
      if (s) {
        if (staged) await setupFrame()
        try { apply(this, s) } catch (error) {
          // 只捨棄套用失敗的這一局，載入資源失敗仍可再試。
          this.save.snap = null; this.mode = 'load'; throw error
        }
      }
      this.hud.banner('', m.name, 1.7); if (!s) { this.spider.prowl(); this.later(r.kind === 'day' ? 'day' : m.id); const a = m.steps.map((s) => s.at?.(this)).find((p) => p && hyp(p.x, p.z) > 40), l = a ? hyp(a.x, a.z) : 0, k = MAP.id === 'yard'; if (a && m.id !== 'b6') { this.player.spawn(k ? (a.x / l) * 15 : 7, k ? (a.z / l) * 15 : -13, a.x / l, a.z / l); this.last.copy(this.player.b.c) } /* 開場就看得到目標在哪 */ if (this.coach.knows('rally') && (r.kind === 'day' ? r.day.goal !== 'harvest' : ['m3', 'm4', 'k3', 'b1', 'b2', 'b4'].includes(m.id))) this.colony.rally(true) /* 要打要扛的：一開場同伴就跟著。還沒學會召集的不代叫，第一步就教 */; if (a && r.kind === 'story' && m.id !== 'm1' && r.ch < 2) this.scatter(a); if (this.beetle.active && k === false) { this.snack = null; this.beetle.enter(true); this.shot = SHOT; this.hud.show(false); this.hud.banner('', '', 0) } /* 先看到要打的東西，再輪到你 */ } } else { this.free() }
    if (staged) await setupFrame()
    this.mode = 'play'; this.input.enabled = true; this.hud.show(!this.shot)
    askFlow(6); /* 主角自己走的路也先算好 */ for (const it of this.food.items) if (it.def.big) askFlow(it.def.r); this.engine.litter.force(); this.persist()
  }
  /** 腳邊放第一口小食物：按一下就叼到、再按就送回巢。往目標的路上再撒幾粒，同伴會自己撿 */
  private scatter(a: THREE.Vector3) {
    const q = this.player.b.c, l = hyp(a.x - q.x, a.z - q.z) || 1, dx = (a.x - q.x) / l, dz = (a.z - q.z) / l, yard = MAP.id === 'yard', ok = (x: number, z: number) => hyp(x, z) > 20 && obst(x, groundH(x, z) + 1, z) > 4 && (yard ? PITS.every((p) => hyp(x - p.x, z - p.z) > p.r + 14) : bank(x, z) <= 0 && wet(x, z) > 14)
    const put = (d: number, side: number, tag: string) => { for (const w of [side, -side, side * 2, -side * 2, 0]) { const x = q.x + dx * d + dz * w, z = q.z + dz * d - dx * w; if (ok(x, z)) return this.food.add('crumb', x, z, tag) } return null }
    this.snack = put(17, 4, 'snack') ?? put(22, 7, 'snack'); for (let i = 1; i < 5 && 26 + i * 34 < l - 20; i++) put(26 + i * 34, i % 2 ? 12 : -15, '')
  }
  /** 第一口還沒送到家之前，先帶你做這件事；走遠了或有危險就算了 */
  private first(): { hint: Hint; at: THREE.Vector3; show: Show } | null {
    const it = this.snack, p = this.player; if (!it) return null; if (it.done || this.clock > 30 || hyp(p.b.c.x, p.b.c.z) > 95 || (this.robot.on && this.robot.st !== 'idle') || (this.boss.active && this.boss.st !== 'hide' && this.boss.c.distanceTo(p.b.c) < 95)) { it.tag = ''; this.snack = null; return null }
    return p.carry === it ? { hint: 'bite', at: NEST, show: [pic(it.kind) + I.to + I.nest] } : { hint: 'bite', at: it.c, show: [pic(it.kind)] }
  }
  private lineT = 0; private lineId = ''
  private later(id: string) { this.lineId = id; this.lineT = 4 }
  /** 角色說一句話；同一局同一句只說一次。沒有配音的不顯示，畫面不多放字 */
  say(id: string) { if (this.said.has(id) || !VOICED.has(id)) return; this.said.add(id); this.hud.say(...LINES[id]); void this.audio.say(id) }
  restart() { this.audio.hidden(false); this.onPause?.(false); this.mode = 'result'; void this.start(this.run) }
  newGame() { this.restore(); const s = fresh(); s.generation = Date.now() + '-' + Math.random(); for (const k of ['quality', 'eco', 'music', 'sfx', 'voice', 'buzz'] as const) (s as unknown as Record<string, unknown>)[k] = this.save[k]; this.save = s; this.eggs = this.colony.lost = 0; this.applyRooms(); this.colony.reset(s.workers, 0); store(s) }
  cancelInput() {
    this.burrow?.cancel(); this.coach.stopHelp(); this.input.interrupt()
    this.pot?.endPress(true, false)
    this.trails?.cancelStroke()
    this.pot?.flight.cancelHold()
  }
  pause() { if (this.mode !== 'play') return; if (this.doneT > 0) { this.doneT = 1e-3; return } /* 過關的星星正在亮：直接看成績，不疊暫停頁 */ this.mode = 'pause'; this.pauseDraw = -1; this.cancelInput(); this.input.enabled = false; this.audio.hidden(true); this.persist(); this.onPause?.(true) }
  resume() { if (this.mode !== 'pause') return; this.mode = 'play'; this.input.enabled = true; this.audio.hidden(false); this.onPause?.(false) }
  onPause?: (v: boolean) => void
  onResult?: (r: Result) => void
  onTitle?: () => void
  /** 蟻巢裡的日曆、標本冊、設定 */ onOpen?: (a: string) => void
  toTitle() { this.keep(); this.restore(); this.clearField(); this.mission = null; this.persist(); for (const a of this.colony.ants) if (a.side === 0) { if (a.b.c.distanceTo(this.player.b.c) < 22) a.st = 'nest'; else if (a.st === 'cheer') a.st = 'wander' } /* 特寫只留主角 */; this.mode = 'title'; this.hud.show(false); this.hud.point(null); this.input.reset(); this.input.enabled = false; this.hud.gesture(''); this.audio.hidden(false); this.player.spawn(18, 24, 0.75, 0.66); this.audio.playMusic(tune()); this.onTitle?.() }
  enterNest() { if (this.burrow && this.mode !== 'result') return
    if (this.burrow) { this.burrow.dispose(); this.burrow = undefined }
    if (!this.nest.ready) { void this.nest.prepare(true).then(active).then(() => this.enterNest()); return } if (this.mode === 'play' && this.encore >= 0) { if (this.doneT === -1) this.finish(); return } if (!['play', 'title', 'result'].includes(this.mode) || (this.mode === 'play' && this.player.dead)) return; this.from = this.mode as 'play'; if (this.from !== 'play') this.restore(); this.cancelInput(); this.mode = 'nest'; this.input.enabled = false; this.hud.show(false); this.hud.gesture(''); this.nest.enter(this.from !== 'play'); this.audio.playMusic('nest'); this.audio.level('amb', 0.12); this.audio.level('night', 0); this.audio.play('ui') }
  leaveNest() { if (this.mode !== 'nest') return; this.hud.point(null); this.nest.leave(); this.audio.play('ui'); this.persist(); if (this.from === 'title') { this.mode = 'title'; this.toTitle(); return } if (this.from === 'result') { this.mode = 'result'; if (this.result?.next) void this.start(this.result.next); else this.toTitle(); return } this.mode = 'play'; this.input.enabled = true; this.hud.show(true); this.audio.level('amb', MAP.id === 'kitchen' ? 0 : 0.55); this.audio.level('night', MAP.id === 'kitchen' ? 0.7 : 0); this.player.spawn(5, -12, 0.4, -0.9) }
  /** 記下進行中的一局 */
  private keep() { if (!this.mission || (this.mode !== 'play' && this.mode !== 'pause')) return; const s = take(this); if (s !== undefined && (s || this.run.kind !== 'free')) this.save.snap = s }
  saving?: Promise<boolean>
  saveFailed = false
  onSaveChanged?: (r:Result) => void
  private saveState(failed:boolean) {
    if (failed === this.saveFailed) return
    this.saveFailed = failed
    if (this.mode === 'result' && this.result) this.onSaveChanged?.(this.result)
  }
  persist() { this.keep(); const s = this.save; const st = this.stash; s.workers = Math.max(6, st ? st.w : this.colony.workers); s.soldiers = st ? st.s : this.colony.soldiers; if (!st) { s.lost = this.colony.lost; s.eggs = this.eggs }
    const commit = canStore() ? store(s) : true
    if (typeof commit === 'boolean') { this.saving = undefined; this.saveState(!commit) }
    else {
      this.saving = commit
      void commit.then(ok => { if (this.saving === commit) { this.saving = undefined; this.saveState(!ok && canStore()) } })
    }
    return commit
  }
  private free() { this.freeT = 30; this.spT = 150; if (MAP.id === 'yard') for (const p of SPOTS_FREE.slice(0, 3)) this.addFree(p); else if (MAP.id === 'kitchen') { for (const p of SPOTS_KIT.slice(0, 4)) this.addFree(p); this.robot.start(70, 80, [0, 1, 2, 3]) } else this.pot.open(this.save.ch3, true) }
  private addFree(p: { x: number; z: number }) { const k = MAP.id === 'yard' ? (['leg', 'cookie', 'berry'] as const)[Math.floor(Math.random() * 3)] : bank(p.x, p.z) > 0 ? 'sugar' : (['cheese', 'nut', 'cookie'] as const)[Math.floor(Math.random() * 3)]; this.food.add(k, p.x, p.z, 'free') }
  startRain() { this.stormTo = 1; this.rainT = 150; this.fx.raining = 0.25; this.audio.play('thunder'); this.audio.level('rain', 0.25); this.hud.banner(I.rain, mmss(this.rainT), 1.8) }
  /** 任務完成。每日遠征（限時搶收除外）先鎖定成績，再給一段加碼時間：想多搬就多搬，想休息就進巢收工 */
  private finish() {
    if (this.encore >= 0) { const r = this.result!; r.got = this.got; r.extra = Math.floor(this.got - this.got0); r.lost = this.losses; this.encore = Math.max(0, this.encore); this.doneT = 2.8; this.hud.end(true); this.hud.gesture(''); this.hud.marker(null); this.audio.play('win'); this.persist(); this.cheer(); return }
    this.tally(); const d = this.daily; if (!d || d.day.goal === 'harvest') { this.cheer(); return }
    this.hud.end(false); this.doneT = -1; this.encore = clamp(300 - this.clock, 90, 210); this.got0 = this.got; this.raids = false; encoreField(this, d.day); this.hud.banner(I.star.repeat(this.result!.stars.filter(Boolean).length), `+${mmss(this.encore)}`, 2.6)
  }
  private tally() { this.save.snap = null;
    const m = this.mission!, r = this.run, s = this.save, ok = m.stars.map(([, f]) => f(this)), n = ok.filter(Boolean).length; this.doneT = 2.8; this.hud.end(true); this.hud.gesture(''); this.hud.marker(null); let best = 0, record = false, next: Run | null = null; const from = Math.min(n, r.kind === 'story' ? s.stars[r.ch * 4 + r.i] ?? 0 : r.kind === 'day' ? s.days[r.day.key]?.stars ?? 0 : n), gift = this.reward(n - from, from)
    if (r.kind === 'story') { const k = r.ch * 4 + r.i; best = s.best[k]; record = best > 0 && this.clock < best; s.best[k] = best ? Math.min(best, this.clock) : this.clock; s.stars[k] = Math.max(s.stars[k] ?? 0, n); s[DONE[r.ch]] = Math.max(s[DONE[r.ch]], r.i + 1); if (r.i + 1 < CH[r.ch].length) next = { kind: 'story', ch: r.ch, i: r.i + 1 }; else { for (const c of [1, 2, 0] as const) if (!next && c !== r.ch && s[DONE[c]] < CH[c].length) next = { kind: 'story', ch: c, i: s[DONE[c]] }; next ??= { kind: 'free', map: m.map } } }
    else if (r.kind === 'day') { const g = r.day.goal, low = g !== 'harvest', score = low ? this.clock : this.got; best = s.dbest[g] ?? 0; record = n > 0 && best > 0 && (low ? score < best : score > best); if (n > 0) s.dbest[g] = !best ? score : low ? Math.min(best, score) : Math.max(best, score); const o: DayRec | undefined = s.days[r.day.key]; if (!o || n > o.stars || (n === o.stars && (low ? score < o.score : score > o.score))) s.days[r.day.key] = { goal:g, stars: n, score, time: this.clock, team: r.team, met: ok, ...(o?.old || r.day.old ? { old: true } : {}) }; const ks = Object.keys(s.days).sort(); while (ks.length > 400) delete s.days[ks.shift()!] }
    if (n) this.audio.play('win'); else this.hud.banner(I.clock, '0:00', 1.6)
    this.result = { run: r, name: m.name, pic: m.pic, stars: ok, tags: m.stars.map(([t]) => t), time: this.clock, best: s.best[r.kind === 'story' ? r.ch * 4 + r.i : 0] ?? 0, record, got: this.got, extra: 0, lost: this.losses, next, gift }; if (r.kind === 'day') { this.result.best = s.dbest[r.day.goal] ?? 0; this.said.delete('end') } this.persist()
  }
  /** 過關：先不出成績。同伴圍過來碰觸角、把食物叼進巢，兩秒多之後才浮出星星 */
  private cheer() {
    const p = this.player, near = hyp(p.b.c.x, p.b.c.z) < 46 && !this.boss.active && !(this.robot.on && this.robot.st !== 'idle') && !p.b.fly && !p.climbing; this.party = 0; this.doneT = 2.3; this.hud.show(false); this.hud.say('', ''); this.input.reset(); this.input.enabled = false; this.hitT = 0; this.stormTo = 0; this.rainT = 0; p.settle()
    if (!near) { /* 人還在外頭：眨個眼，回到巢口再慶祝 */ this.engine.post.fade = 1; this.fadeTo = 0; this.spider.gone(); this.beetle.gone(); this.robot.stop(); this.colony.removeRivals(); p.spawn(9, -17, 0.47, -0.88); this.last.copy(p.b.c); p.moveCam(9) } this.colony.cheer(!near)
    const c = p.b.c, q = this.engine.cam.position, a = Math.atan2(q.x - c.x, q.z - c.z); this.eggAt = [0.95, -0.95, 1.35].map((k) => { const x = c.x + Math.sin(a + k) * 9.5, z = c.z + Math.cos(a + k) * 9.5; return V(x, groundH(x, z) + 1.6, z) }); this.fx.joy(c, 46)
  }
  private celebrate(dt: number) { this.hud.quiet = true // 名牌也先不要跳出來
    this.party += dt; if (this.doneT > 0) { this.doneT -= dt; if (this.doneT <= 0 && this.saving) this.doneT = .001; if (this.doneT <= 0) { this.doneT = -2; this.mode = 'result'; this.fx.joy(this.player.b.c, 40); this.onResult?.(this.result!) } }
    this.engine.post.aperture = lerp(this.engine.post.aperture, 0.45, damp(3, dt)); this.world(dt, true); this.player.pose(dt)
  }
  /** 廚房第三關開場：大甲蟲從櫃子下的黑縫爬出來，張開大顎，才輪到你 */
  private entrance(dt: number) {
    const B = this.beetle, e = this.engine, c = e.cam, t = (SHOT - this.shot) / SHOT; this.shot -= dt; if (this.shot < 0.16 && this.fadeTo === 0) this.fadeTo = 1
    if (this.shot <= 0) { this.shot = 0; this.fadeTo = 0; e.post.fade = 1; B.enter(false); this.hud.show(true); c.fov = 52; c.updateProjectionMatrix(); this.player.moveCam(9); return }
    B.update(dt); this.colony.update(dt); this.fx.update(dt); this.audio.update(dt); const k = smooth(0, 1, t), q = B.c, x = K.beetle.x + lerp(34, 22, k), z = K.edge + lerp(92, 74, k); c.up.set(0, 1, 0); c.position.set(x, groundH(x, z) + lerp(5, 9, k), z); if (this.shakeV > 0.01) c.position.y += (Math.random() - 0.5) * this.shakeV; c.lookAt(q.x, q.y + 3, q.z); if (c.fov !== 40) { c.fov = 40; c.updateProjectionMatrix() } e.post.focus = c.position.distanceTo(q) - 6; e.post.aperture = 0.9; this.ants.begin(); this.ants.end(); e.update(dt, q); e.render()
  }
  /** 星星要落在哪裡（畫面座標）；落地就站起一隻新同伴 */
  egg(i: number) { const v = this.eggAt[i % 3].clone().project(this.engine.cam); return { x: (v.x * 0.5 + 0.5) * innerWidth, y: (0.5 - v.y * 0.5) * innerHeight } }
  born(i: number, ant: boolean) { this.fx.joy(this.eggAt[i % 3], 14); if (ant) this.colony.join(this.eggAt[i % 3]) }
  /** 每顆新的星星換一隻新同伴；巢住滿了就換糧食 */
  private reward(n: number, from: number) {
    const s = this.save, st = this.stash, have = st ? st.w : this.colony.workers, ants = clamp(Math.min(46, this.cap + (st ? 0 : n)) - have, 0, n), food = (n - ants) * 3; if (st) st.w += ants; else for (let i = 0; i < ants; i++) this.colony.birth(false)
    s.food += food; s.total += food; return { ants, food: ants ? 0 : food, from }
  }
  // ---- 事件 ----
  shake(v: number) { this.shakeV = Math.max(this.shakeV, v) }
  buzz(ms: number) { if (this.save.buzz && this.mode === 'play') try { navigator.vibrate?.(ms) } catch { /* 裝置不支援就算了 */ } }
  /** 咬中：停一下、鏡頭往前頓、震動 */
  private impact(k: number) { this.hitT = 0.055 * k; this.player.punch(k); this.shake(0.22 * k); this.buzz(18); const b = this.player.b; this.fx.crumbs(V().copy(b.c).addScaledVector(b.f, 3), Math.round(4 * k)) }
  /** 第一次見到的東西記進標本冊 */
  seen(id: string) { const s = this.save; if (s.seen.includes(id)) return; const a = ALBUM.find((x) => x.id === id); if (!a) return; s.seen.push(id); this.hud.note(pic(id), a.name); this.audio.play('star', 0.5) }
  wallNear(p: THREE.Vector3) { let b: THREE.Vector3 | null = null, bd = 1e9; const L0 = MAP.id === 'kitchen' ? K.legs : L.rocks.filter((r) => r.kind === 'rock' && Math.min(r.sc.x, r.sc.z) > 8 && hyp(r.c.x, r.c.z) > 45).map((r) => r.c); for (const q of L0) { const d = hyp(q.x - p.x, q.z - p.z); if (d < bd) { bd = d; b = q } } return b ? V(b.x, 14, b.z) : null }
  onPick(it: Item) { this.seen(it.kind); this.buzz(10); this.coach.learn('bite') }
  onGrip(it: Item) { this.seen(it.kind); this.buzz(14); this.coach.learn('grip'); this.colony.assign(it) }
  /** 第一次自己做對：原地打個勾、一聲、輕輕震一下 */
  praise(k: Gest) { if (this.mode !== 'play') return; this.hud.praise(k); this.audio.play('star', 0.45, 1.25); this.buzz(14) }
  onTrail(t: Trail) {
    const id = this.mission?.id, target = this.food.byTag(id === 'm2' ? 'leg' : 'cookie')
    const valid = t.linked && (id === 'b4' ? this.pot.road : (id !== 'm2' && id !== 'm3' && t.nodes.some(n => n.p.distanceToSquared(NEST) > 46 * 46)) || (!!target && this.trails.nearest(t, target.c).d < 60 && (id !== 'm3' || !unsafeTrail(t))))
    if (!valid) this.coach.miss()
    if (valid) { this.coach.learn('phero'); for (const a of this.colony.ants) if (a.side === 0 && a.st === 'follow') { a.st = 'trail'; a.trail = t; a.dir = 1; a.ti = this.trails.nearest(t, a.b.c).i; a.t = 0 } this.hud.toast(I.phero + I.to + I.nest + I.ok, '', 'good', 1.6); this.audio.play('rally') } else this.hud.toast(I.phero + I.to + I.nest + I.no, '', 'warn', 2) }
  onLoss(a: Ant) { this.losses++; if (this.player && a.b.c.distanceTo(this.player.b.c) < 220) this.hud.toast(a.soldier ? I.soldier : I.ant, '−1', 'warn', 1.4) }
  onGiant() { this.seen('giant') }
  onSpider() { this.seen('spider'); this.hud.toast(pic('spider'), '!', 'warn', 1.6); this.shake(0.4); this.say('shake') }
  onBeetle() { this.seen('beetle'); this.hud.toast(pic('beetle'), '!', 'warn', 1.6); this.shake(0.3) }
  private armorT = 0
  onWarn(k: 'leap' | 'shake' | 'pit' | 'antpit' | 'tired' | 'armor' | 'charge' | 'flip') { if (k === 'pit' || k === 'antpit') this.seen('antlion'); if (k === 'armor') { if (this.engine.time - this.armorT < 4) return; this.armorT = this.engine.time } this.hud.toast({ leap: I.sides, shake: I.rally, pit: I.sides, antpit: pic('antlion') + I.ant, tired: I.jaw, armor: pic('beetle') + I.to + I.wall, charge: I.sides, flip: pic('flip') + I.jaw }[k], '', k === 'tired' || k === 'flip' ? 'good' : 'warn', 1.6) }
  onGrabbed() { this.input.take('bite'); this.hud.struggle(0) }
  onSpiderDead() { this.audio.play('win') }
  onBeetleDead() { this.audio.play('win') }
  onBridge() { this.bridges++; this.seen('bridge'); this.hud.toast(I.bridge + I.ok, '', 'good', 1.6); this.audio.play('rally'); this.say('bridge') }
  onHoney(_n: number) { this.seen('aphid'); this.seen('dew') }
  onRaft() { this.seen('raft'); this.hud.toast(pic('raft') + I.ok, '', 'good', 1.8); this.audio.play('rally'); this.shake(0.3) }
  onLadies(n: number) { this.hud.toast(pic('lady'), n > 1 ? `×${n}` : '!', 'warn', 1.8); this.buzz(40) }
  onEaten() { this.hud.toast(pic('aphid'), '−1', 'warn', 1.4); this.buzz(20) }
  onLadyOut() { this.seen('lady'); this.hud.toast(pic('lady') + I.ok, '', 'good', 1.4); this.audio.play('star', 0.7) }
  /** 婚飛的新蟻后挖好了巢：換回工蟻，帶著第一批同伴站在新巢口 */
  onFounded() {
    const p = this.player, c = B.nest2; this.pot.found(); this.pot.flight.stop(); this.seen('princess'); this.engine.post.fade = 1; const l = hyp(B.far.x - c.x, B.far.z - c.z), dx = (B.far.x - c.x) / l, dz = (B.far.z - c.z) / l; p.spawn(c.x + dx * 15, c.z + dz * 15, dx, dz); this.last.copy(p.b.c); p.moveCam(9); let i = 0
    for (const a of this.colony.ants) if (a.side === 0 && a.alive && !a.soldier && !a.busy && i < 9) { const q = (i++ / 9) * 6.28; if (a.st === 'nest') this.colony.emerge(a); a.unhaul(); a.st = 'follow'; a.t = 0; a.b.fly = false; a.b.c.set(c.x + Math.cos(q) * 13, 0, c.z + Math.sin(q) * 13); a.b.c.y = groundH(a.b.c.x, a.b.c.z) + 3; a.b.f.set(Math.cos(q), 0, Math.sin(q)); a.b.snap() } this.hud.banner(I.nest + I.nest, '', 2); this.audio.play('star')
  }
  private swimT = 0
  onSwim() { this.say('water'); if (this.engine.time - this.swimT > 20) { this.swimT = this.engine.time; this.hud.toast(I.ant + I.to + I.bridge, '', '', 2) } }
  onRobot(k: 'warn' | 'gone') { if (k === 'warn') { this.seen('robot'); this.shake(0.5); this.audio.play('clunk'); this.buzz(120); if (this.run.kind === 'story') this.say('k2'); for (const a of this.colony.ants) if (a.side === 0 && a.st === 'wander') { a.goal.set(0.1, 0, 0); a.t = 0 } } else { const n = this.robot.caught; this.hud.toast(n ? pic('robot') : pic('robot') + I.ok, n ? `${n}` : '', n ? '' : 'good', 1.6) } }
  onSwept(a: Ant) { a.unhaul(); a.st = 'nest'; a.t = -14; a.leg = -1; a.foe = null; this.audio.play('drop', 0.4) }
  onStolen(n: number) { this.stolen = Math.max(0, this.stolen + n); this.hud.toast(I.food, n > 0 ? `−${n}` : `+${-n}`, n > 0 ? 'warn' : 'good', 1.4); if (n > 0) this.audio.play('hurt', 0.5) }
  onDig(id: RoomId, first: boolean) { if (first) this.coach.learn('room'); this.applyRooms(); this.hatchT = 1; if (id === 'barracks' && first) { this.eggs += 1; for (let i = 0; i < 3; i++) this.colony.birth(true) } this.persist() }
  deliver(it: Item) {
    if (it.tag === 'treat') { this.fx.crumbs(V(NEST.x, NEST.y + 6, NEST.z), 6); this.audio.play('ui', 0.4); return } // 慶祝時叼進去的，不算分
    const s = this.save, k = this.rank, g = lv(s, 'garden'), v = Math.round((it.def.value + (it.def.big ? 0 : Math.max(0, lv(s, 'granary') - 1))) * this.food.rich * (1 + [0, 0.15, 0.25, 0.35][g] + (pairOn(s, 'save') ? 0.1 : 0)) * (it.kind === 'dew' ? [1, 1.5, 2, 2.5][lv(s, 'honey')] : 1)); s.food += v; s.total += v; this.got += v; s.delivered++; this.audio.play('deliver'); this.buzz(30); this.fx.crumbs(V(NEST.x, NEST.y + 8, NEST.z), 14); if (this.party < 0) this.hud.toast(pic(it.kind), `+${v}`, 'good', 1.8)
    if (it.tag === 'spider') this.spider.gone(); if (it.kind === 'beetle') this.beetle.gone(); if (this.rank > k) { this.hud.note(I.nest, RANKS[this.rank].name); this.audio.play('star') } this.persist()
  }
  playerDown() { this.downT = 0; this.player.held = 0; this.hud.struggle(-1); this.food.drop(this.player); this.colony.lost++; this.losses++; this.audio.play('hurt'); if (this.spider.active) this.spider.hp = Math.min(100, this.spider.hp + 12); if (this.beetle.active) this.beetle.hp = Math.min(100, this.beetle.hp + 12) }
  // ---- 每幀 ----
  private pauseDraw = -1
  frame(dt: number, real: number) {
    const e = this.engine; void real; e.post.scale = pace.scale; e.every = pace.cap < 60 ? 1 : 2; this.shakeV *= 1 - damp(4.5, dt); e.post.hurt = lerp(e.post.hurt, this.player.hp < 35 && this.mode === 'play' ? 0.45 : 0, damp(3, dt)); e.post.fade = lerp(e.post.fade, this.fadeTo, damp(7, dt))
    if (this.mode === 'load') return
    if (this.burrow) {
      if (this.mode !== 'play') {
        if (this.pauseDraw !== e.viewId) {
          e.post.fade = 0; this.burrow.draw(); this.pauseDraw = e.viewId
        }
        return
      }
      if (this.input.take('pause')) { this.pause(); return }
      if (this.doneT < 0) {
        this.clock += dt; this.save.time += dt
        const done = this.burrow.tick(dt), sim = this.burrow.sim
        this.hurts = sim.damage
        if (done) this.tally()
        else if (this.step !== sim.stage || (this.snapT += dt) > 5) {
          this.step = sim.stage; this.snapT = 0; this.persist()
        }
      }
      if (this.doneT >= 0 && !this.saving) { this.mode = 'result'; this.input.enabled = false; this.onResult?.(this.result!) }
      return
    }
    if (this.mode !== 'pause') this.hud.update(dt)
    if (this.mode === 'nest') { this.nest.update(dt); this.hatch(dt); this.inNest(dt); this.wallT -= dt; if (this.wallT < 0) { this.wallT = 1; this.nest.labels() } e.post.storm = 0; e.r.shadowMap.needsUpdate = true; e.post.render(this.nest.scene, this.nest.cam, false); return }
    if (this.mode === 'pause') {
      // 暫停後保留最後一格；淡入淡出、視窗改變與裝置恢復時重畫。
      if (this.pauseDraw !== e.viewId || Math.abs(e.post.fade - this.fadeTo) > .001 || e.post.hurt > .001) { e.render(); this.pauseDraw = e.viewId }
      return
    }
    if (this.party >= 0 && (this.mode === 'play' || this.mode === 'result')) { this.celebrate(dt); return } // 成績浮在慶祝的畫面上
    if (this.mode === 'title' || this.mode === 'result') { this.titleCam(dt); this.world(dt, true); return }
    if (this.shot > 0) { this.entrance(dt); return }
    if (this.hitT > 0) { this.hitT -= dt; dt *= 0.06 }
    this.play(dt); if (this.mode === 'play') this.world(dt, false); this.input.clearHelp()
  }
  private nestT = 0
  /** 第一次進巢：手指帶著挖第一間、再回地面；之後停住五秒才再出現 */
  private inNest(dt: number) {
    const i = this.input, K = this.coach; K.idle = i.n !== this.nestN ? 0 : K.idle + dt; this.nestN = i.n; if ((this.nestT -= dt) > 0) return; this.nestT = 0.2; const q = (s: string) => this.hud.root.querySelector(s), over = !!q('.sheet.on,.menu.on'); const new1 = !K.knows('room')
    this.hud.point(over || (!new1 && !this.nest.shifting && K.idle < 5) ? null : this.nest.shifting ? (q('.nestui .tag.can:not(.off)') ?? q('.nestui .tag.own:not(.off)')) /* 搬家：點一個新位置 */ : this.canDig ? (q('.nestui .side.on button.ok') ?? q('.nestui .tag.slot.can:not(.off)')) : new1 ? null : q('.nestui .go'))
  }
  private nestN = 0
  /** 差幾步也算：自己走到最近的敵蟻或食物前面咬下去 */
  private lunge() {
    const p = this.player, foe = this.colony.foeNear(REACH), boss = this.boss, busy = boss.active && boss.st !== 'hide' && boss.c.distanceTo(p.b.c) < 90, it = foe || busy || this.fetch ? null : this.food.close(p, REACH, this.goalAt ? 7 : REACH)
    if (!foe && !it) { const o = this.coach.op; if (!this.coach.knows('stick') || ((o === 'rally' || o === 'phero' || o === 'drop' || o === 'look') && !this.coach.knows(o))) { this.coach.miss(); return } } // 還沒學會該做的那一個：不代做，再示範一次
    if (MAP.id === 'pot' && this.goalAt && !foe && !it) { this.dashTo(this.goalAt, 7); return }
    if (!foe && !it) { // 附近沒東西：該召集就召集，不然往目標跑一段
      if (this.spider.active && !['hide', 'dying'].includes(this.spider.st)) { // 打天敵：沒同伴就叫人，附近叫不到就回巢口找；人夠了再回去
        const near = hyp(p.b.c.x, p.b.c.z) < 40, few = this.colony.followers < 3; if (few && this.coach.knows('rally') && this.callAll() > 2) return; if (few && !near) { p.seekT = 1.5; p.seek = { far: true, home: true, at: () => this.way(this.homeAt.set(NEST.x, p.b.c.y, NEST.z), 6), act: () => hyp(p.b.c.x, p.b.c.z) < 30 }; return }
        if (!busy) { p.seekT = 1.5; p.seek = { far: true, at: () => this.way(boss.c, 6), act: () => boss.c.distanceTo(p.b.c) < 70 } } return
      }
      if (busy) { if (!this.colony.followers && this.coach.knows('rally')) this.callAll(); return }
      if (this.hintNow === 'rally' && !this.coach.knows('rally')) return; if (this.hintNow === 'rally' && !this.colony.followers) { this.callAll(); return } if (!this.goalAt) { if (this.hintNow === 'rally') this.callAll(); return }
      const far = this.food.atPoint(this.goalAt); if (p.on >= 0 && (!stem(far) || p.on !== honeyStem.group)) { p.letGo(); return } /* 爬錯東西先跳下來 */
      p.seekT = 1.5; p.seek = { far: true, hold: this.nudgeT > 5, up: stem(far) ? honeyStem.group : undefined, goal: far?.c, at: () => (this.goalAt ? (stem(far) ? this.stemAim(far!.c) : this.way(this.goalAt, far?.def.big ? far.def.r : 6)) : null), act: () => (!this.fetch && this.food.tryGrab(p, false)) || (!!this.goalAt && this.goalAt.distanceTo(p.b.c) < 7) }; return
    }
    if (it && p.on >= 0 && !(stem(it) && p.on === honeyStem.group)) { p.letGo(); return } p.seekT = stem(it) ? 9 : 1.7; p.seek = foe ? { at: () => (foe.alive ? foe.b.c : null), act: () => { const ok = foe.b.c.distanceTo(p.b.c) < 8 && this.colony.playerBite(); if (ok) { p.bite = 1; this.audio.play('bite', 1.1); this.impact(1) } return ok } } : { up: stem(it) ? honeyStem.group : undefined, goal: it!.c, at: () => (it!.holder || it!.done || it!.eat > 0 ? null : stem(it) ? this.stemAim(it!.c) : it!.c), act: () => this.food.tryGrab(p) }
  }
  /** 往目標去，下一步該往哪裡走（繞開流沙、找浮橋、爬莖） */
  route(a: THREE.Vector3) { const it = this.food.atPoint(a); return stem(it) ? this.stemAim(a) : this.way(a, it?.def.big ? it.def.r : 6) }
  /** 直線會踩進流沙時，改沿著搬運路線走 */
  private way(c: THREE.Vector3, R: number) {
    const q = this.player.b.c, dx = c.x - q.x, dz = c.z - q.z, l2 = dx * dx + dz * dz || 1; if (MAP.id === 'pot') { if (!water.bridges.length) return c /* 還沒有橋（被雨滴彈到對岸）：直接游回來 */; const o = { x: 0, z: 0 }; ford(q.x, q.z, c.x, c.z, o); return o.x === c.x && o.z === c.z ? c : _w.set(o.x, q.y, o.z) } if (MAP.id !== 'yard' || !PITS.some((p) => { const u = clamp(((p.x - q.x) * dx + (p.z - q.z) * dz) / l2, 0, 1); return hyp(q.x + dx * u - p.x, q.z + dz * u - p.z) < p.r + 9 }) || !flowReady(R)) return c
    const o = { x: 0, z: 0 }; if (hyp(c.x, c.z) < 20) return flow(q.x, q.z, R, o) < 0 ? c : V(q.x + o.x * 20, q.y, q.z + o.z * 20)
    if (!this.road.length || hyp(this.road[0].x - c.x, this.road[0].z - c.z) > 12) { this.road = [{ x: c.x, z: c.z }]; let { x, z } = c; for (let i = 0; i < 160 && hyp(x, z) > 30 && flow(x, z, R, o) >= 0; i++) this.road.push({ x: (x += o.x * 7), z: (z += o.z * 7) }) }
    let n = 0, b = 1e9; this.road.forEach((p, i) => { const d = hyp(p.x - q.x, p.z - q.z); if (d < b) { b = d; n = i } }); return n < 4 ? c : V(this.road[n - 3].x, q.y, this.road[n - 3].z)
  }
  /** 掛在莖上的東西：先走到莖腳，再沿著莖往上 */
  private stemAim(c: THREE.Vector3) { const P = honeyStem.pts, q = this.player.b.c; if (this.player.on !== honeyStem.group) return V(P[1].x, q.y, P[1].z); if (c.y - q.y < 11) return c; const y = q.y + 10; let i = 0; while (i < P.length - 2 && P[i + 1].y < y) i++; const s = P[i].clone().lerp(P[i + 1], clamp((y - P[i].y) / (P[i + 1].y - P[i].y), 0, 1)), t = this.engine.time
    if (this.player.b.n.y < -0.35) this.roundT = t + 0.7; if (t < this.roundT) { const x = q.x - s.x, z = q.z - s.z, l = hyp(x, z) || 1; return V(q.x + (-z * 12 - x * 5) / l, q.y - 3, q.z + (x * 12 - z * 5) / l) } return s } // 倒掛在葉子背面：先繞著莖轉開
  private callAll() { const p = this.player; this.calledT = 0; this.audio.play('rally'); this.buzz(12); const n = this.colony.rally((this.boss.active && this.boss.c.distanceTo(p.b.c) < 130) || (this.robot.on && this.robot.st !== 'idle')); if (!n && !this.colony.followers) this.hud.toast(I.ant, '0', '', 1.2); this.fx.dust(p.b.c, 4); return n }
  /** 往某個地方跑一段（花盆：會自己找浮橋過去） */
  dashTo(at: THREE.Vector3, r: number) { const p = this.player; if (p.on >= 0 && p.climbing) { p.letGo(); return } const c = at.clone(); p.seekT = 1.6; p.seek = { home: true, far: true, hold: this.nudgeT > 5, at: () => this.way(c, 6), act: () => hyp(p.b.c.x - c.x, p.b.c.z - c.z) < r } }
  /** 叼著東西：往巢口跑一段 */
  private homeAt = V()
  private dash() { const p = this.player; if (p.on >= 0) { p.letGo(); return } p.seekT = 1.6; p.seek = { home: true, far: true, hold: this.nudgeT > 5, at: () => (p.carry ? this.way(this.homeAt.set(NEST.x, p.b.c.y, NEST.z), 6) : null), act: () => !p.carry } }
  /** 沒進展就一級一級幫忙：5 秒出手勢、10 秒放大標記、40 秒才幫忙走一段；有前進就歸零 */
  private nudge(a: THREE.Vector3 | null, dt: number): number {
    const p = this.player, i = this.input, d = a ? a.distanceTo(p.b.c) : 0, K = this.coach
    if (!a || p.grip || p.held > 0 || p.dead || i.phero || this.pot.flight.busy || this.pot.dance || this.herd.cur || (this.boss.active && this.boss.st !== 'hide' && this.boss.c.distanceTo(p.b.c) < 95) || this.step !== this.nStep || this.nAt.distanceTo(a) > 12 || d < this.nBest - 5 || d < 9) { if (a && this.step === this.nStep && this.nAt.distanceTo(a) <= 12 && d < this.nBest && d > 20 && (this.along += this.nBest - d) > 45) { this.along = 0; this.audio.play('ui', 0.28, 1.25); this.buzz(6); const m = this.hud.b.mark; m.classList.remove('hit'); void m.offsetWidth; m.classList.add('hit') } /* 走對了：輕輕一聲 */ this.nStep = this.step; this.nBest = d; this.nudgeT = 0; if (a) this.nAt.copy(a); return 0 }
    this.nAt.copy(a); this.nudgeT += dt; if (this.nudgeT > 40) { this.nudgeT = 21; if (!K.helping && (!K.op || K.knows(K.op)) && K.knows('stick') && K.knows(p.carry ? 'home' : 'bite') && K.idle < 45 && !p.seek && !this.colony.foeNear(60) && !(this.robot.on && this.robot.st !== 'idle')) { if (!p.climbing) { this.autoT = 1.7; if (p.carry) this.dash(); else this.dashTo(a, 7) } } } /* 學會了還是卡住才幫忙走一段，畫面上看得出是系統在推 */
    return this.nudgeT > 10 ? 2 : this.nudgeT > 5 ? 1 : 0
  }
  /** 替它找夠人了：差一兩隻也照樣帶回去，不要在巢口來回指 */ private full: Item | null = null
  /** 扛不動又沒人來：帶你回巢口召集（或按住費洛蒙畫路回去），人夠了再回頭 */
  private short(a: THREE.Vector3 | null, dt: number): { hint: Hint | null; at: THREE.Vector3 | null; show: Show } | null {
    if (this.mission?.id === 'm2' && this.step === 0) return null
    if (this.fetch) { const it = this.fetch, p = this.player, q = p.b.c, need = this.food.need(it), n = this.food.count(it) + this.colony.followers, near = it.c.distanceTo(q) < it.def.r + 42
      if (it.done || it.dry || it.eat > 0 || p.grip === it || this.boss.active || (n >= need && it.c.distanceTo(q) < it.def.r + 24) || this.trails.list.some((t) => t.linked && !t.rec && this.trails.nearest(t, it.c).d < 60)) { this.fetch = null; this.lackT = 0; return null }
      if (n >= need) this.full = it; else if (n < need - 2) this.full = null; if (this.full === it) return { hint: null, at: it.c, show: [pic(it.kind)] }; const far = hyp(q.x, q.z) > 46; return { hint: !far ? 'rally' : near || (this.input.phero && this.trails.cur) ? 'phero' : null, at: NEST, show: [I.ant, `${n}／${need}`] } }
    const it = a ? this.food.items.find((i) => i.c === a && i.def.big && !i.dry && i.eat <= 0) : null, p = this.player.b.c, need = it ? this.food.need(it) : 0, n = it ? this.food.count(it) + this.colony.followers : 0
    if (it && it.c.distanceTo(p) < it.def.r + 26) this.met = it; if (!it || this.met !== it || n >= need || this.boss.active || this.trails.list.some((t) => t.linked && !t.rec && this.trails.nearest(t, it.c).d < 60)) { this.lackT = 0; return null }
    if ((this.lackT += dt) < 4 || this.player.grip === it) return null; this.fetch = it; return this.short(a, dt) /* 決定去找人就一路帶到底，不要走到一半又叫你回頭 */
  }
  /** 目標在哪：畫面上的泡泡（目標的圖＋方向）與地上往目標飄的氣味 */
  private markerSource = ''; private markerIcon = ''
  private lead(a: THREE.Vector3 | null, show = '') {
    if (a && MAP.id === 'pot' && !this.pot.flight.busy && water.bridges.length && bank(a.x, a.z) !== bank(this.player.b.c.x, this.player.b.c.z)) { const s = bank(this.player.b.c.x, this.player.b.c.z) < 0 ? B.dock : B.far; if (hyp(s.x - this.player.b.c.x, s.z - this.player.b.c.z) > 16) a = s } // 要去對岸：先指到浮橋
    const p = this.player.b.c, d = a ? a.distanceTo(p) : 0, home = !!a && hyp(a.x - NEST.x, a.z - NEST.z) < 2; if (!home && this.markerSource !== show) { this.markerSource = show; this.markerIcon = show.match(/<img[^>]*>|<svg[\s\S]*?<\/svg>/)?.[0] ?? '' }
    this.hud.marker(a, d, home ? I.nest : this.markerIcon); this.fx.scent = a && d > 20 && !this.pot.flight.busy ? a : null; this.goalAt = a && d > 7 ? a : null
  }
  /** 巢裡現在有沒有新的巢室挖得起 */
  get canDig() { const s = this.save; return SLOTS.some((S, i) => S.need <= this.rank && !s.rooms.some((r) => r.slot === i)) && rooms(s).some((id) => s.food >= ROOMS[id].cost[0]) }
  private act() { // 右下按鈕的圖跟著情境換
    const p = this.player, H = this.hud, q = p.b.c, h = this.hintNow, big = !p.carry && h !== 'phero' && !this.input.phero && this.food.items.some((i) => i.def.big && !i.locked && !i.done && !i.dry && i.eat <= 0 && hyp(i.c.x - q.x, i.c.z - q.z) < i.def.r + 60)
    // 叫同伴、畫氣味：地面行動時固定顯示；現在按了有用就亮，沒用就暗
    const fl = this.pot.flight.st !== 'off', followers = this.colony.followers; const spare = this.bridge.spare; H.flag('rally', 'gone', fl); H.dim('rally', !(h === 'rally' || (!p.grip && !p.carry && (followers > 0 || spare || this.callable)) || this.boss.active)); H.flag('phero', 'gone', fl); H.dim('phero', !(h === 'phero' || this.input.phero || (!p.carry && (big || this.pot.founded || (MAP.id === 'pot' && !this.mission && this.save.ch3 > 3 && hyp(q.x - B.nest2.x, q.z - B.nest2.z) < 60))))); H.icon('bite', this.pot.icon() || (p.carry ? (p.climbing && p.alt > 8 ? 'leap' : 'nest') : p.grip ? (this.rhythm.on ? 'heave' : 'rally') : this.bridge.ready ? 'bridge' : 'jaw')); H.icon('rally', this.rhythm.on ? 'heave' : spare && hyp(p.b.c.x - this.bridge.a.x, p.b.c.z - this.bridge.a.z) < 45 ? 'unbridge' : 'rally'); H.count(followers)
  }
  private play(dt: number) {
    const inp = this.input, p = this.player; if (inp.take('pause')) { this.pause(); return } this.save.time += dt; if ((this.snapT += dt) > 5) { this.snapT = 0; this.persist() } if (this.doneT === -1) { if (this.encore < 0) { if (this.mission?.id !== 'b6' || this.wave < this.mission.steps.length) this.clock += dt } else this.encore = Math.max(0, this.encore - dt) } if (this.lineT > 0 && (this.lineT -= dt) <= 0) this.say(this.lineId)
    if (this.downT >= 0) { this.downT += dt; if (this.downT > 0.9) this.fadeTo = 1; if (this.downT > 1.7) { this.downT = -1; this.fadeTo = 0; if (this.colony.workers > 6) { const w = this.colony.ants.find((a) => a.side === 0 && !a.soldier && (a.st === 'nest' || a.st === 'wander')); if (w) { this.colony.ants = this.colony.ants.filter((a) => a !== w); this.colony.workers-- } } p.spawn(7, -13, 0.55, -0.83); this.hud.toast(I.ant, '−1', 'warn', 1.6) } }
    this.engine.post.aperture = lerp(this.engine.post.aperture, this.lensTo, damp(2, dt))
    inp.clearHelp(); this.coach.assist(dt)
    const expected = this.coach.lit, bite = inp.take('bite'), rally = inp.take('rally'), drop = inp.take('drop')
    if (this.mission?.id === 'b6') {
      this.coach.tick(dt)
      this.guideT += dt
      const manual = inp.taps.length > 0
      for (const tap of inp.taps) {
        weavePress(this,tap.key !== 'rally',tap.key !== 'bite')
        // 中間各拍沒有進出場事件，最後一拍仍須等花瓣靠岸。
        if (this.wave > this.step && this.wave < this.mission.steps.length) this.step++
      }
      inp.taps.length = 0
      if (!manual && (bite || rally)) weavePress(this,bite,rally)
      if (this.guideT > .055 || manual || bite || rally) {
        this.guide(this.guideT)
        this.guideT = 0
      }
      this.hud.track(this.engine.cam, dt)
      return
    }
    const wrongBefore = this.coach.wrong
    const wrongKey = expected && ((bite && expected !== 'bite') || (rally && expected !== 'rally' && !this.rhythm.on) || (drop && expected !== 'drop'))
    this.calledT += dt; this.autoT = p.seek ? this.autoT - dt : 0; this.coach.tick(dt); let call = rally, auto = false; this.biteT -= dt; if (bite && (this.biteT <= 0 || p.held > 0 || this.pot.dance)) { p.bite = 1; this.biteT = 0.3; if (p.held > 0) { this.spider.struggle(); this.audio.play('bite', 0.6); this.buzz(12) } else if (!p.dead && !p.b.fly) { if (this.pot.press()) { /* 花盆的動作：撫摸、叼蚜蟲、踩拍子、抖翅膀 */ } else if (p.grip) call = auto = true; /* 一起扛：大按鈕就是嘿咻或叫人 */ else if (p.carry && p.climbing && p.alt > 8) { p.letGo(); this.coach.learn('leap') } /* 叼著東西在高處：直接跳下來 */ else if (p.carry && !this.colony.foeNear(16)) { const it = p.carry; if (it !== this.snack && !it.tag && hyp(p.b.c.x, p.b.c.z) > 60 && this.colony.followers) { this.food.drop(p); this.colony.relay(it); this.audio.play('ui', 0.5) } /* 路上撿的：交給同伴送回家 */ else this.dash() } else if (this.bridge.ready && this.bridge.start()) { this.audio.play('rally'); this.coach.learn('bridge') } else { if (p.carry) this.food.drop(p); const n = this.colony.charge(), foe = this.colony.playerBite(), hit = foe || this.boss.bitten(p.b.c); if (hit || n) this.coach.learn('fight'); if (hit) { this.audio.play('bite', 1.1); this.impact(foe ? 1 : 1.2) } else if (this.fetch || !this.food.tryGrab(p)) { this.audio.play('bite', 0.35); const s = this.bridge.site(); if (!s) this.lunge(); else this.hud.toast(I.bridge, `${this.colony.followers}／${s.need}`, 'warn', 1.8) } if (n) this.hud.toast(I.ant + I.jaw, `×${n}`, 'good', 1.2) } } }
    if (call && !this.rhythm.press()) { const a = this.bridge.a, it = p.grip; if (!it && this.bridge.spare && hyp(p.b.c.x - a.x, p.b.c.z - a.z) < 45) this.bridge.release(); const n = this.callAll(); if (auto && n > 0) this.coach.learn('call'); else if (n) this.coach.learn('rally'); else if (!this.colony.followers) this.coach.miss(); if (it && auto && !n && !it.dry && this.food.count(it) + this.colony.followers < this.food.need(it) && !this.trails.list.some((t) => t.linked && !t.rec && this.trails.nearest(t, it.c).d < 60)) { this.food.drop(p); this.fetch = it } /* 附近沒人可叫：放開，回巢口找人 */ }
    if (drop) { if (p.grip) { this.food.drop(p); this.coach.learn('drop') } else if (p.climbing && !p.carry) { p.letGo(); if (p.b.fly) this.coach.learn('drop') } else if (p.carry) { this.food.drop(p); this.coach.learn('drop') } }
    if (wrongKey && this.coach.wrong === wrongBefore) this.coach.miss()
    this.hud.flag('drop', 'on', !p.b.fly && (p.climbing || !!p.grip || !!p.carry)); this.hud.flag('hud', 'lean', this.save.mission === 0 && this.run.kind === 'story' && this.run.ch === 0 && this.run.i === 0)
    const near = this.pot.flight.st === 'off' && !p.load && (!this.daily || (this.encore >= 0 && this.doneT === -1)) && p.nearNest(17) && !p.carry && !p.grip && !p.dead && (this.encore >= 0 || !this.mission || (this.got > 0 && this.canDig)); this.hud.flag('enter', 'on', near); this.hud.icon('enter', this.encore >= 0 ? 'done' : 'nest'); const walked = p.b.c.distanceTo(this.last); if (walked < 20) this.walked += walked; this.last.copy(p.b.c); this.looked += Math.abs(inp.dx) + Math.abs(inp.dy)
    // 援軍：打天敵打到同伴快沒了，巢裡會慢慢補人，不會打不下去
    if (this.boss.active) { let own = 0, outside = 0, rest
      for (const a of this.colony.ants) if (a.side === 0 && a.alive) {
        own++
        if (a.st !== 'nest') { if (++outside >= 8) break }
        else if (!rest && a.t > 0) rest = a
      }
      this.aidT += dt; if (outside >= 8) this.aidT = 0; else if (rest && this.aidT > 4) { this.aidT = 0; this.colony.emerge(rest); rest.st = 'follow'; rest.hp = rest.max; rest.t = 0 } /* 回巢休息夠了：再出來跟著打 */ else if (own < 8 && this.aidT > 12) { this.aidT = 0; const a = this.colony.birth(false); this.colony.emerge(a); a.st = 'follow'; a.t = 0; this.hud.toast(I.ant, '+1', 'good', 1.4) } } else this.aidT = 0
    this.guideT += dt; if (this.guideT > 0.055) { const t = this.guideT; this.guideT = 0; this.guide(t) } if (this.mode === 'play') this.hud.track(this.engine.cam, dt)
  }
  private guideT = 0; private lensTo = 1; private bigAt = V()
  /** 任務推進、提示、介面上的數字：每秒約 15 次就夠，標記的位置另外更新 */
  private guide(dt: number) {
    const m = this.mission, p = this.player
    if (m && this.encore >= 0) { if (this.doneT === -1) { this.hud.goal(I.food, `+${Math.floor(this.got - this.got0)}　${mmss(this.encore)}`, this.encore < 15); if (this.coach.idle > 7) this.bound = true; if (p.carry || p.grip) this.bound = false; if (this.bound) this.teach(null, NEST, I.nest, dt, 0); else { const r = this.roam(dt); this.teach(r.h, r.a, r.show, dt, this.nudge(r.a, dt)) } if (this.encore <= 0) this.finish() } }
    else if (m && this.doneT === -1) {
      let s = m.steps[this.step]; const sk = this.first(); if (!sk && s?.done(this)) { s.leave?.(this); this.step++; this.audio.play('ui', 0.6); s = m.steps[this.step]; if (!s) this.finish() } else if (!sk && s?.back?.(this)) { s = m.steps[--this.step] }
      if (s) { let sh = typeof s.show === 'function' ? s.show(this) : s.show, h = s.hint?.(this) ?? null, a = s.at?.(this) ?? null; this.coach.rest = !!s.rest?.(this); const lk = sk ?? this.short(a, dt); if (sk) { sh = sk.show; h = sk.hint; a = sk.at } else if (lk && (this.fetch || !h || h === 'bite')) { sh = lk.show; h = lk.hint; a = lk.at } this.hud.goal(...sh); const nd = m.id === 'b6' ? 0 : this.nudge(a, dt); if (this.spider.prowling === 2) { a = null; h = null } /* 牠在瞪你：先不擋著 */ this.teach(h, a, sh[0], dt, nd) }
    }
    if (!m) this.freePlay(dt)
    if (m?.id === 'b6') {
      const H = this.hud
      H.flag('enter','on',false); H.flag('drop','on',false); H.flag('phero','gone',true); H.flag('rally','gone',false)
      H.icon('bite','bridge'); H.icon('rally','rally'); H.count(0)
      H.dim('bite', this.coach.lit !== 'bite'); H.dim('rally', this.coach.lit !== 'rally')
    } else { this.act(); this.usable() }
    // 雨與倒數
    if (this.rainT > 0) { this.rainT -= dt; const k = 1 - this.rainT / 150; this.fx.raining = 0.25 + k * 0.9; if (this.rainT <= 0) { const b = this.food.byTag('berry'); if (b) { this.food.remove(b); this.save.food += 12; this.save.total += 12; this.hud.toast(pic('berry') + I.rain, '½', 'warn', 2.4) } } } else { const R = this.engine.mood.rain ?? 0; this.fx.raining += clamp(R - this.fx.raining, -dt * 0.1, dt * 0.1) } this.audio.level('rain', Math.min(0.85, this.fx.raining * 0.75))
    // 大型食物的人數
    let big = p.grip; if (!big) { let bd = 1e9; for (const i of this.food.items) if (i.def.big && !i.locked && i.eat <= 0) { const d = i.c.distanceTo(p.b.c); if (d < bd && (d < 40 || this.food.count(i) > 0)) { bd = d; big = i } } } if (big && big.c.distanceTo(p.b.c) < 150) { if (this.mark === big.c) this.hud.marker(this.markAt.set(big.c.x, big.c.y + big.def.h - 1, big.c.z), big.c.distanceTo(p.b.c) + 9, pic(big.kind)) /* 標記疊在人數上面 */; this.hud.load(this.bigAt.set(big.c.x, big.c.y + big.def.h + 6, big.c.z), this.food.count(big), this.food.need(big), big.dry ? I.bridge : big.stuck > 1.2 ? I.sides : '') } else this.hud.load(null)
    if (p.grip && p.grip.lift > 0.8 && this.run.kind === 'story' && (this.helpT += dt) > 1.5) this.say('hey')
    const sp = this.boss, ds = sp.active ? sp.c.distanceTo(p.b.c) : 999, on = sp.active && sp.st !== 'hide' && sp.st !== 'roam', rob = this.robot.on && this.robot.st !== 'idle'; p.wantDist = p.grip ? 27 : ds < 90 && on ? 31 : rob && this.robot.danger(p.b.c.x, p.b.c.z, 40) ? 26 : this.bridge.st === 'build' ? 24 : this.colony.followers > 6 ? 19 : 13; const pt = this.pot, up = pt.flight.st; if (pt.on) { if (m?.id === 'b6') p.wantDist = 32; else if (pt.dance) p.wantDist = 29; else if (up === 'walk') p.wantDist = 23; else if (pt.flight.busy) p.wantDist = up === 'fly' ? 27 : 24; else if (this.herd.cur) p.wantDist = 11 }
    this.lensTo = sp === this.spider && this.spider.prowling > 1 ? 0.3 : ds < 100 && on ? 0.4 : this.fx.giant.step >= 0 || rob ? 0.3 : p.grip ? 0.6 : pt.dance ? 0.45 : up === 'fly' ? 0.35 : up !== 'off' ? 0.6 : 1 // 打鬥時收光圈，天敵要看得清楚
    const fight = this.colony.foes(p.b.c, 80), base = this.daily ? 'daily' : tune(); if ((on && ds < 200) || this.rainT > 0) { this.audio.playMusic('storm'); this.calmT = 5 } else if (up !== 'off') { this.audio.playMusic('flight'); this.calmT = 6 } else if (rob) { this.audio.playMusic('machine'); this.calmT = 3 } else if (fight || this.antlion.near >= 0 || (pt.on && pt.ladies.active)) { this.audio.playMusic('danger'); this.calmT = 5 } else { this.calmT -= dt; if (this.calmT <= 0) this.audio.playMusic(base) } this.hud.quiet = rob || fight || up !== 'off' || pt.dance || (on && ds < 200)
    if (fight && !this.save.seen.includes('rival')) this.seen('rival'); if (this.raids && fight) this.say('raid')
    this.hatch(dt); this.hud.stats(Math.floor(this.daily ? this.got : this.save.food), this.colony.workers, this.daily ? 0 : this.cap, this.colony.soldiers, Math.max(0, p.hp))
  }
  /** 現在按召集叫得到人嗎 */
  private get callable() { const q = this.player.b.c; return hyp(q.x, q.z) < 50 || this.colony.ants.some((a) => a.side === 0 && a.st === 'wander' && a.b.c.distanceTo(q) < this.colony.call) }
  private mark: THREE.Vector3 | null = null; private markAt = V()
  /** 標記、鏡頭與手指：關卡、加碼、自由活動都走這裡。h 是指定的動作，沒有就看情況 */
  private teach(h: Hint | null, a: THREE.Vector3 | null, show: string, dt: number, nd: number) {
    const p = this.player, K = this.coach, g = p.grip
    if (this.mission?.id === 'b6') {
      this.fx.scent = null; this.hud.side = 0
      this.hud.flag('mark','big',false)
      K.guide(h,a,dt,nd)
      this.hud.gesture(K.gest,0,0,K.auto); this.hud.glow(K.lit); this.hud.way(false,0,0)
      this.hud.marker(a,50,pic('petal')); this.camAt = null
      return
    }
    // 正叼著蜜露時不能搬蚜蟲，先把路標與回巢鍵對齊。
    if (p.carry && this.pot.on) { a = NEST; h = null }
    if (g && (a === g.c || !a)) a = g.goal ?? NEST /* 咬住了：改指要扛去的地方 */; if (h === 'rally') { if (!a || !this.boss.active || this.boss.st === 'hide') a = NEST /* 要叫人就指巢口，不要指著食物又叫人召集 */; if (!this.callable) { a = NEST; h = null } /* 身邊沒人可叫：先帶回巢口 */ } if (h === 'bite' && !g && a && !p.carry && !this.boss.active && hyp(a.x - p.b.c.x, a.z - p.b.c.z) > REACH + 4) h = null /* 咬不到就別叫人咬 */
    this.hud.flag('mark', 'big', nd > 1); K.guide(h, a, dt, nd); this.camAt = K.helping && K.op === 'look' ? a : K.knows('look') && (nd || (this.save.mission < 2 && !this.daily)) ? a : K.behind; this.lead(a, show); this.mark = a; this.hintNow = K.op === 'rally' || K.op === 'phero' ? K.op : h ?? ''; const door = this.hud.entering && a === NEST && !p.carry && !g && K.op !== 'rally' && K.op !== 'phero' /* 到巢口是為了叫人或畫路，不是要進去 */
    this.hud.gesture(door ? '' : K.gest, K.dx, K.dy, K.auto); this.hud.side = K.has ? K.dx : 0; this.hud.way(!door && K.way && !['stick', 'dodge', 'phero'].includes(K.gest), K.dx, K.dy); this.hud.glow(door ? '' : K.lit); this.hud.point(door ? this.hud.b.enter : null)
  }
  /** 沒有關卡指定的時候：最近的一件事；扛不動就帶去找人 */
  private roamSpider = spiderStep(); private roamBeetle = beetleStep(); private roamBridge = bridgeSteps('free')[0]
  private roam(dt: number): { h: Hint | null; a: THREE.Vector3 | null; show: string } {
    const b = this.boss, pt = this.pot, q = this.player.b.c; this.coach.rest = false; if (b.active && b.st !== 'hide' && b.c.distanceTo(q) < 150) { const S = b === this.beetle ? this.roamBeetle : this.roamSpider; return { h: S.hint!(this), a: S.at!(this), show: pic(b === this.beetle ? 'beetle' : 'spider') } }
    if (pt.on && pt.ladies.active) { const l = pt.ladies.first(); if (l) return { h: null, a: l.b.c, show: pic('lady') } }
    if (MAP.id === 'kitchen' && !this.player.grip && !this.player.carry && !this.coach.passed('bridge')) {
      if (this.bridge.st === 'none' && (this.bridge.site() || this.food.items.some(it => it.dry))) {
        const step = this.roamBridge, a = step.at!(this)
        return { h: step.hint!(this), a, show: a === NEST ? I.ant + I.to + I.bridge : I.bridge }
      }
    }
    const a = this.coach.forage(), lk = this.short(a, dt); if (lk) return { h: lk.hint, a: lk.at ?? a, show: lk.show[0] }; const it = this.food.atPoint(a); return { h: null, a, show: it ? pic(it.kind) : a === NEST ? I.nest : pt.on ? (this.herd.carrying ? I.leaf : pic('aphid')) : '' }
  }
  /** 大按鈕現在按了有沒有用：有用就亮，沒用就暗 */
  private usable() {
    const p = this.player, pt = this.pot, f = pt.flight, b = this.boss; this.hud.dim('bite', !(p.held > 0 || p.carry || p.grip || (f.st !== 'off' ? f.busy || f.top : (pt.on && (pt.dance || this.herd.cur || this.herd.carrying || this.herd.ripe() || this.herd.move())) || this.bridge.ready || (b.active && b.st !== 'hide' && b.c.distanceTo(p.b.c) < 95) || this.colony.foeNear(REACH) || this.food.close(p, REACH) || (this.goalAt && this.coach.knows('stick')))))
  }
  private freePlay(dt: number) {
    const s = this.save, k = this.rank, n = RANKS[k + 1], rob = this.robot, p = this.player.b.c, run = rob.on && rob.danger(p.x, p.z, 6); if (run) this.hud.goal(pic('robot') + I.to + I.wall, '', true); else if (n) this.hud.goal(I.nest, `${Math.floor(s.total)}／${n.at}`); else this.hud.goal('', ''); if (run) this.teach(null, rob.haven(p, this.refuge), I.wall, dt, 0); else { const r = this.roam(dt); if (this.pot.on && this.pot.ladies.active) this.hud.goal(pic('lady'), '!', true); this.teach(r.h, r.a, r.show, dt, this.nudge(r.a, dt)) } this.freeT -= dt
    if (this.freeT < 0 && MAP.id !== 'pot') { this.freeT = 30; const l = this.food.items.filter((i) => i.tag === 'free'), P = MAP.id === 'yard' ? SPOTS_FREE : SPOTS_KIT; if (l.length < 3) { const f = P.filter((q) => !l.some((i) => hyp(i.c.x - q.x, i.c.z - q.z) < 60)); if (f.length) this.addFree(f[Math.floor(Math.random() * f.length)]) } }
    this.spT -= dt; if (this.spT < 0 && !this.boss.active && !this.spider.item && !this.beetle.item) { this.spT = 260; if (MAP.id === 'yard') this.spider.spawn(); else if (MAP.id === 'kitchen') this.beetle.spawn(K.beetle.x, K.beetle.z) }
  }
  private refuge = V()
  private hatch(dt: number) {
    if (this.stash) { if (this.mode !== 'play' || this.colony.workers >= this.floor - (this.daily?.day.cond === 'lean' ? 5 : 0)) return; this.hatchT -= dt; if (this.hatchT < 0) { this.hatchT = 9; this.colony.emerge(this.colony.birth(false)) } return } // 遠征時人手太少，巢裡會補一隻
    const s = this.save, few = this.colony.workers < this.floor; if (s.mission === 0 && !s.ch2 && !s.ch3 && s.delivered < 2) return // 第一口食物之前，蟻后還沒開始產卵
    if (this.eggs < 2 && this.colony.workers + this.eggs < this.cap && (s.food >= 2 || few)) { this.eggs++; if (!few) s.food -= 1.5 } if (this.eggs <= 0) return; this.hatchT -= dt * [1, 1.8, 2.1, 2.4][lv(s, 'nursery')] * (pairOn(s, 'feed') ? 1.5 : 1) * (few ? 2.4 : 1); if (this.hatchT <= 0) { this.hatchT = 13; this.eggs--; const sol = this.colony.soldiers < this.soldierCap && Math.random() < 0.3, a = this.colony.birth(sol); if (this.mode === 'play') this.colony.emerge(a); this.audio.play('hatch', 0.5); this.persist() }
  }
  private world(dt: number, idle: boolean, draw = true) {
    const e = this.engine; this.engine.storm = lerp(e.storm, this.stormTo, damp(0.35, dt)); if (!idle) { if (!this.pot.flight.busy) this.player.update(dt); this.bridge.update(dt) } this.food.update(dt); this.trails.update(dt); this.colony.update(dt); this.pot.update(dt, idle); if (!idle) this.rhythm.update(dt); this.antlion.update(dt); if (!idle || this.spider.item) this.spider.update(dt); if (!idle || this.beetle.item) this.beetle.update(dt); if (!idle) this.robot.update(dt); this.fx.update(dt); this.audio.update(dt); U.uWet.value = lerp(U.uWet.value, this.fx.raining > 0.3 ? 0.85 : 0, damp(0.12, dt))
    // 畫螞蟻：最近的用精細模型
    const cam = e.cam.position, dir = e.cam.getWorldDirection(_dir), R = this.ants, L = this.seenAnts, pd = this.player.b.c.distanceTo(cam); let nl = 0, out = 0
    for (const a of this.colony.ants) { if (a.st === 'nest') continue; out++; const d = (a.far2 = a.b.c.distanceTo(cam))
      const visible = d < 420 && (d < 40 || _v.copy(a.b.c).sub(cam).dot(dir) > -10)
      if (visible && !a.b.visible) a.b.snap()
      a.b.visible = visible
      if (visible) { let i = nl++; while (i > 0 && L[i - 1].far2 > d) { L[i] = L[i - 1]; i-- } L[i] = a } }
    R.begin(); R.push(this.player.b, e.q.name === 'low' ? 1 : 0); const hi = e.q.name === 'high', near = hi ? 40 : e.q.name === 'mid' ? 26 : 15, mob = out > 30, most = e.q.name === 'low' ? 1 : !hi ? 2 : mob ? 2 : 4, some = !hi ? 7 : mob ? 5 : 10, mid = hi ? 75 : 55  // 巢外超過 30 隻時少用精細模型
    let nn = 0, nm = 0; const t = _v; for (let i = 0; i < nl; i++) {
      // 擋在鏡頭與主角之間、或整隻貼到鏡頭上的同伴：很快變淡；離遠一點才回來
      const a = L[i], d = a.far2, b = a.b, s = b.s, e = d < 30 ? Math.min(t.copy(b.c).addScaledVector(b.f, 3 * s).distanceTo(cam), t.copy(b.c).addScaledVector(b.f, -3.4 * s).distanceTo(cam)) : 99, lim = a.dim < 1 ? 1.12 : 1, block = (d < pd * 0.74 * lim && t.copy(b.c).sub(cam).dot(dir) > d * 0.6) || e < 10.5 * lim; a.dim = clamp(a.dim + (block ? -dt * 6 : dt * 3.5), 0, 1); if (a.dim < 0.02) continue
      if (a.dim < 0.98) { R.fade(b, a.dim); continue } R.push(b, d < near && nn++ < most ? 1 : d < mid && nm++ < some ? 2 : 3, d >= 26 && dt < .025 && !b.fly ? a.id : -1)
    } e.update(dt, this.player.b.c); R.end(e.r.shadowMap.needsUpdate); if (draw) e.render()
  }
  private seenAnts: Ant[] = []
  private titleT = 0
  private right = V(); private focusAt = V()
  private titleCam(dt: number) { this.titleT += dt; const b = this.player.b, a = this.titleT * 0.045 + 0.5; b.vel.multiplyScalar(0.9); b.gait(dt); b.basis(); const c = this.engine.cam, f = b.f; const x = this.right.crossVectors(b.n, f); c.up.set(0, 1, 0); c.position.copy(b.c).addScaledVector(f, 6.8 + Math.sin(a) * 1.2).addScaledVector(x, 5.6 + Math.cos(a * 1.3) * 1.2).addScaledVector(b.n, 1.1 + 0.5 * Math.sin(a * 2)); c.lookAt(this.focusAt.copy(b.c).addScaledVector(x, -2.9).addScaledVector(f, 0.8).addScaledVector(b.n, 0.5)); if (c.fov !== 44) { c.fov = 44; c.updateProjectionMatrix() } this.engine.post.focus = c.position.distanceTo(b.c) - 0.9; this.engine.post.aperture = 1 }
  /** 降解析度也撐不住：再降一檔（自己選了畫質的不動） */
  lower() { if (this.save.quality !== 'auto' || this.engine.q.name === 'low') return false; this.engine.setQuality(QUALITY[this.engine.q.name === 'high' ? 'mid' : 'low']); return true }
  /** 省電：30 格、低解析度 */
  setEco(v: boolean) { this.save.eco = pace.eco = v; store(this.save, 'eco') }
  setQuality(q: Save['quality']) { this.save.quality = q; if (this.player) this.engine.setQuality(this.quality()); store(this.save, 'quality') }
  spots = SPOT; clamp = clamp
}
export { THREE, ROOMS }
