import { Vector3, Matrix, Quaternion } from '@babylonjs/core/Maths/math.vector';
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import type { Scene } from '@babylonjs/core/scene';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { Excavator, type DigTarget } from '../machines/excavator';
import { Truck } from '../machines/truck';
import { Dozer } from '../machines/dozer';
import { Crane, GIR, makeGirder, unbody, type Girder } from '../machines/crane';
import { Concrete, Pump } from '../machines/pump';
import { Piler, type Pile } from '../machines/piler';
import { Hillside } from './hillside';
import { Town } from './townjob';
import type { Park } from './park';
import { Rescue, ROAD } from './rescue';
import { Tunnel, tunneling, RIDGE, CHANNEL } from './tunnel';
import { Demolition, breaking, WALL, STACK } from './demolition';
import { Yard, postcard } from '../world/breakyard';
import { CARGO, Cargo, normalizeCargo } from './cargo';
import { Harbor, SHIPS, STRAIT } from './harbor';
import { PORT } from '../world/portland';
import { bldOf, popOf } from '../world/shops';
import { validPlan } from '../world/town';
import { restoreJob, dailyJob, extraJob, FINDS, goalOf, nameOf, ownJob, rankOf, RANK, STEP, stepsOf, today, WXI, type Job } from './jobs';
import { HAVE, LINES, NAME } from './voice';
import { planEditor } from '../ui/planner';
import { DESIGN_DITCH } from '../world/hill';
import { bounds, noCtl, type Ctl, type Ctx, type Machine } from '../machines/base';
import type { Terrain } from '../world/terrain';
import type { SoilFX } from '../world/soilfx';
import type { Sky } from '../world/sky';
import type { Water } from '../world/water';
import type { Scenery } from '../world/scenery';
import { GIRX, GTY, GTZ, type Structures } from '../world/structures';
import type { Crowd } from '../world/crowd';
import type { SoilPlugin } from '../world/terrainMat';
import { world } from '../world/terrainMat';
import { GroundCollider, Hull } from '../world/physics';
import { designAt, baseHeight, BREACH, CREST, DESIGN_DIKE, DESIGN_PIT, DESIGN_ROAD, designY, fillSoil, LOAD, PIT, PIPE, type Design } from '../world/layout';
import { Hud, IC, type Act, type Ic } from '../ui/hud';
import { Input } from '../core/input';
import type { Sound } from '../core/audio';
import { load, validCheck, onWriteFailure, outdated, packSoil, sandbox, store, unpackSoil, type Check, type Save } from '../core/save';
import { clamp, damp, lerp, smooth, wrapPi, view, timed, startTiming } from '../core/util';
import { SURF, type V2 } from '../geo/build';

export type Kind = 'excavator' | 'truck' | 'dozer' | 'crane' | 'pump' | 'piler' | 'port';
const ALL: Kind[] = ['excavator', 'truck', 'dozer', 'crane', 'pump', 'piler'], DIST: Record<Kind, number> = { excavator: 13.5, truck: 14, dozer: 12, crane: 34, pump: 16, piler: 17, port: 20 };
const MIS = [
  { name: '挖地基', pay: 60000, par: 330 }, { name: '整平道路', pay: 80000, par: 300 },
  { name: '吊裝鋼梁', pay: 110000, par: 300 }, { name: '颱風搶險', pay: 160000, par: 200 },
  { name: '自由工地', pay: 0, par: 0 },
  { name: '開挖山坡', pay: 180000, par: 400 }, { name: '打樁灌地基', pay: 200000, par: 260 },
  { name: '吊裝房屋', pay: 240000, par: 420 }, { name: '豪雨搶險', pay: 300000, par: 190 },
];
for (const [i, name, pay, par] of [[21, '挖開航道', 320000, 260], [22, '蓋新碼頭', 340000, 300], [23, '跨海大橋', 380000, 200], [24, '第一艘船', 420000, 420], [26, '今天的海峽', 90000, 150]] as [number, string, number, number][]) MIS[i - 1] = { name, pay, par };
const PROJ: Record<number, { n: string; i: Ic; ids: number[]; free: number }> = { 0: { n: '溪口新橋', i: 'bridge', ids: [1, 2, 3, 4], free: 5 }, 1: { n: '山坡上的家', i: 'hill', ids: [6, 7, 8, 9], free: 10 }, 3: { n: '海峽港', i: 'ship', ids: [21, 22, 23, 24], free: SHIPS } };
const TOWN = 11, VISIT = 12;
const parkLevel=(m:number)=>m===33 || m===34;
const isTown = (m: number) => m === TOWN || m === VISIT, isPort = (m: number) => m >= PORT, tabOf = (m: number) => (isPort(m) ? 3 : isTown(m) ? 2 : m >= 6 ? 1 : 0);
const isFree = (m: number) => m === 5 || m === 10 || m === VISIT || m === SHIPS || m === CARGO, nextOf = (d: number) => (d < 4 ? d + 1 : d < 6 ? 6 : d < 9 ? d + 1 : d < PORT ? PORT : Math.min(24, d + 1));
const UP: { k: 'excavator' | 'truck' | 'dozer' | 'crane'; n: string; d: string[]; c: number[] }[] = [
  { k: 'excavator', n: '挖土機', d: ['大斗 2.4 立方', '巨斗 3.2 立方'], c: [70000, 150000] }, { k: 'truck', n: '砂石車', d: ['加高車斗 14 立方', '重載車斗 17 立方'], c: [50000, 110000] },
  { k: 'dozer', n: '推土機', d: ['加寬鏟刀 4.2 公尺', '巨型鏟刀 4.8 公尺'], c: [60000, 130000] }, { k: 'crane', n: '吊車', d: ['加重配重，更穩', '重型配重，最穩'], c: [80000, 160000] }];
const TRUCK_IN: V2[] = [[0, -31], [-4.4, -21], [-6.5, -12], [-6.5, -2.7]], TRUCK_OUT: V2[] = [[-6.5, -12], [-4.4, -21], [0, -31], [0, -58]];
/** 首頁鏡頭：看哪裡 x y z、方位、距離、俯角。主角放在右邊，左邊留給按鈕 */
/** 首頁的鏡頭：同一個工程永遠從同一個角度看，才看得出一天比一天高 */
const VIEW: Record<number, [number, number, number, number, number, number]> = { 0: [1.6, .8, 5.5, .34, 28, .4], 1: [0, 2.2, 2, .62, 22, .27] };
import { Coach, type Aid } from './coach';
import { Teach, type Axis } from './teach';
import { Haul } from './haul';
import { Gigs } from './gigs';
import { Route } from '../world/route';
import { waypoint, touches, hitsMarker, type Marker, type Point } from '../ui/waypoint';
import { Signal } from '../world/signal';
export type Tag = { p: Vector3; t: string } | null; /** 示範按哪裡：搖桿往前／往後、發亮的鈕、指定的鈕 */ export type Pad = '' | 'drive' | 'back' | 'hold' | 'park' | 'axis' | `b:${string}`;
/** 挖土機的工作鏡頭 [工作面 x, z, 方位, 往工作面偏多少, 多俯多少, 拉遠]：方位固定、不跟車身轉，從機身側面看，鏟斗、藍色挖區和倒土的地方都看得到 */
const BENCH: Record<number, [number, number, number, number, number, number]> = { 1: [PIT.cx, PIT.cz, -.9, .62, .12, 1.04], 4: [-12, -4.4, -1.1, .85, .1, 1.02], 6: [1.4, 6, .85, .6, .2, 1.05] };
const usd = (n: number) => '$' + n.toLocaleString('en-US'), pic = (k: string) => `<img src="img/${k}.webp" alt="" draggable="false">`, hb = (a: string, i: Ic, n: string) => `<button class="ic hb" data-a="${a}" data-h="600" aria-label="${n}"><svg class="hr" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28"/></svg>${IC[i]}</button>`, ib = (a: string, i: Ic, n: string, c = '', cap = '') => `<button class="ic ${c}" data-a="${a}" aria-label="${n}">${IC[i]}${cap ? `<u>${cap}</u>` : ''}</button>`, go = (a: string, n: string, i: Ic = 'play') => `<button class="go" data-a="${a}" aria-label="${n}">${IC[i]}</button>`, star = (y: number, i: Ic, n: string) => `<div class="${y ? 'y' : ''}" aria-label="${n}">${IC.star}<i>${IC[i]}</i></div>`;
interface Snap { h: Int16Array; m: { k: Kind; x: number; z: number; yaw: number; q: number[] }[] }

const CAMERA: Record<string, [number, number, number, number]> = { excavator: [4.3, .7, .42, .30], truck: [4.2, 1.2, 0, .42], dozer: [3, 1, 0, .2], crane: [9, 3, -.62, .02], pump: [0, 0, 0, 0], piler: [2.2, 3, .5, 0] };
const jobId = (j: Job) => JSON.stringify([j.k, j.seed, j.p, j.day, j.daily]);
const PIT_STEPS: Ic[] = ['excavator', 'truck', 'pump'], ROAD_STEPS: Ic[] = ['truck', 'tip', 'dozer'];
const HOLES: V2[] = [[-.6, -6.4], [.7, -13.6]];
const IDLE_MACHINES: Kind[] = ['excavator', 'truck', 'dozer', 'crane'];
const BIG: Kind[] = ['excavator', 'truck', 'dozer'], IDLE = Object.freeze(noCtl());
export class Game {
  save: Save; cam: FreeCamera; m: Record<Kind, any> & { port: any; excavator: Excavator; truck: Truck; dozer: Dozer; crane: Crane; pump: Pump; piler: Piler }; active: Kind = 'excavator'; mission = 0; stage = 0; state: 'title' | 'play' | 'cine' | 'pause' | 'result' | 'fail' | 'free' = 'title'; time = 0; fuel = 1; cost = 0; acc = 0; quality = 1; prog = 0; hulls: Hull[] = []; ground: GroundCollider; concrete: Concrete | null = null; girders: Girder[] = []; ghost: Mesh; base = new Float32Array(257 * 257); camY = 0; camP = .42; camD = 15; camMode = 0; cEye = new Vector3(0, 8, -20); cLook = new Vector3(); shake = 0; snaps: Snap[] = []; snapT = 0; clock = 0; progT = 0; saveT = 0; tut = ''; tutT = 0; burst: Vector3 | null = null; valve = false; flood = -.5; level = -1.35; evT = 0; npcT = 0; thunderT = 5; film: { k: number; t: number; T: number; to: Float32Array; from: Float32Array } | null = null; intro = 0; autoP = { x: 0, z: 0, t: 0 }; placed = 0; craneT: { x: number; z: number; hy: number } | null = null; paused = false; holeDone = [false, false]; loads = 0; seenAt = 0; fails = ''; readonly tmp = new Vector3(); lastPointer: DigTarget | null = null; userOrbit = 0; onQuality?: (q: Save['q']) => void; rainN = 0; stick2 = false; won = false; real = false; auto: ((g: Game, dt: number) => void) | null = null; idleT = 0;
  cargo = new Cargo(this);
  park?:Park;
  rescue?: Rescue;
  tunnel?: Tunnel;
  demolition?: Demolition;
  private breakDay = 0;
  coach = new Coach(this); teach = new Teach(this); haul = new Haul(this); gigs = new Gigs(this); route: Route; /** 挖好了，工人修邊 */ private trim = 0; /** 鏟斗入土時鏡頭推近多少 */ private push = 0; hill: Hillside; town: Town; harbor: Harbor; pour = PIT as { cx: number; cz: number; hx: number; hz: number }; overW = false; proj = 0;
  constructor(readonly scene: Scene, readonly ter: Terrain, readonly fx: SoilFX, readonly sky: Sky, readonly water: Water, readonly scn: Scenery, readonly str: Structures, readonly crowd: Crowd, readonly soilP: SoilPlugin, readonly ctx: Ctx, readonly hud: Hud, readonly inp: Input, readonly snd: Sound, ghostMat: PBRMaterial) {
    this.route = new Route(scene, ter); this.save = load();
    const s=this.save;
    if(s.cp && !validCheck(s.cp,false)) s.cp=null;
    if(s.pc && !validCheck(s.pc,true)) s.pc=null;
    for(const [id,c] of Object.entries(s.other??{}))
      if(!c || c.m!==+id || !validCheck(c,+id>=PORT)) delete s.other![+id];
    onWriteFailure(()=>this.saveProblem(false));
    inp.mirror=!!this.save.leftHand; hud.flag('mirror',inp.mirror); inp.tapGoal=(x,y)=>this.tapGoal(x,y); this.cam = new FreeCamera('cam', new Vector3(0, 8, -20), scene); this.cam.fov = .85; this.cam.minZ = .25; this.cam.maxZ = 1100; this.cam.inputs.clear(); scene.activeCamera = this.cam;
const mk: Record<Exclude<Kind, 'port'>, () => Machine> = { excavator: () => new Excavator(ctx), truck: () => new Truck(ctx), dozer: () => new Dozer(ctx), crane: () => new Crane(ctx), pump: () => new Pump(ctx), piler: () => new Piler(ctx) }; this.m = {} as Game['m']; for (const k of ALL) Object.defineProperty(this.m, k, { enumerable: true, get: () => this.made[k] ?? this.fit(k, this.made[k] = mk[k as 'crane']()) }); Object.defineProperty(this.m, 'port', { get: () => this.harbor.cur }); this.hill = new Hillside(this, str.paint, ghostMat, scn.wn); this.town = new Town(this, str.paint, ghostMat); this.harbor = new Harbor(this, str.paint, ghostMat); this.ground = new GroundCollider(ter, scene); const old = ter.onRebuild; ter.onRebuild = (k, r) => { old?.(k, r); this.ground.mark(k); };
    this.ghost = makeGirder({ ...ctx, cast: () => { } }, ghostMat); this.ghost.setEnabled(false); this.ghost.receiveShadows = false; this.signal = new Signal(scene, LOAD.x + 1.72, this.ter.groundAt(LOAD.x, LOAD.z) + 4.1, LOAD.z - 2.4); const E = this.m.excavator; E.onPipe = (p: Vector3) => this.pipeBurst(p); 
    crowd.eye = this.cEye; crowd.look = this.cLook; hud.on = (id, d, cancel) => {
      const opening = d && (id === 'start' || id === 'resume') && !this.going;
      const at = opening ? performance.now() : 0;
      void this.ui(id, d, cancel);
      if (opening) timed('start', at);
    };
    inp.hit = (x, y) => this.canPoint(x, y); inp.onTap = () => this.poke(); inp.onCancelPoint = () => this.cancelPoint(); snd.setVol(this.save.vol);
    /* 入口網站會自己造一個「切到背景」的假事件，緊接著送 portal-pause；假的不理它，只聽訊息，不用猜是誰按的暫停 */
    document.addEventListener('visibilitychange', e => { if (!e.isTrusted && window.top !== window) return; if (document.hidden) { this.hud.drop(); if (!this.frozen && (this.state === 'play' || this.state === 'free')) this.pause(); else this.flush(); snd.suspend(); } else if (!this.frozen) snd.resume(); });
  }
  /** 入口網站的外層選單打開了：整個停格，不跳自己的暫停選單；關上就從原地接著玩。玩家自己按的暫停不動它 */
  frozen = false; freeze(on: boolean) { if (on === this.frozen) return; this.frozen = on; if (this.hud.root) this.hud.root.inert = on; this.hud.freeze?.(on); if (on) { this.flush(); this.hush(); this.snd.suspend(); } else { this.inp.clear(); if (!document.hidden) this.snd.resume(); } }
  /** 停下來的那一刻：按住的鈕、拖到一半的東西全部放掉 */
  private get lifting() { return this.hud.held.has('pour') || !!this.inp.point || this.inp.keys.has('Space'); }
  private cancelPoint() {
    this.cancelLift();
    if ((this.mission === 23 || this.mission === STRAIT) && !this.stage) this.harbor.hush();
  }
  private cancelLift(force = false) { if (this.active === 'piler' && (force || !this.lifting)) { this.m.piler.cancelLift(); } }
  private hush() { this.cancelLift(true); this.inp.keys.clear(); this.inp.clear(); this.hud.drop(); if (this.mission === 2 && this.active === 'truck' && !this.m.truck.auto && !this.coach.on) this.m.truck.dumpWanted = false; if (isPort(this.mission)) this.harbor.hush(); }
  /** 停格中就等它恢復 */
  async thawed() { while (this.frozen) await new Promise(r => setTimeout(r, 80)); }
  /** 用遊戲時間算的等待：暫停、停格時不走，換場景就作廢。施工流程不可以用瀏覽器的計時器 */
  private waits: { t: number; f: () => void }[] = []; private gen = 0; later(t: number, f: () => void) { this.waits.push({ t, f }); }
  private tickWaits(dt: number) { if (!this.waits.length) return; let ready = false; for (const w of this.waits) if ((w.t -= dt) <= 0) ready = true; if (!ready) return; const due = this.waits.filter(w => w.t <= 0); this.waits = this.waits.filter(w => w.t > 0); for (const w of due) w.f(); }
  /** 等一下在黑幕後面換階段。黑幕拉到一半被暫停、切到背景就換不成，回來再換一次，不會卡在做完的那一步 */
  stepOn(t: number, f: () => Promise<void>) { const n = this.gen, go = () => { let ok = false; void this.swap(async () => { ok = true; await f(); }).finally(() => { if (!ok && this.gen === n) this.later(.1, go); }); }; this.later(t, go); }
  private unpause() { this.hud.screen(null); this.state = this.prev; this.hud.play(true); this.hud.real(this.real); this.actionsKey(); }
  /** 機具第一次用到才組裝：首頁只要挖土機和卡車，其他的在載入期間一台一台組好 */
  private made: Partial<Record<Kind, any>> = {}; has(k: Kind) { return !!this.made[k]; }
  private fit(k: Kind, q: any) {
    if (k === 'truck') this.fx.catchers.push(q); if (k !== 'pump') this.hulls.push(new Hull(q, this.scene)); if (k in this.save.up) this.level_(k as 'crane', this.save.up[k as 'crane']); if (k === 'piler') { const PL = q as Piler; PL.onHit = (r: number, _p: unknown, c: boolean) => this.site.hit(r, c); PL.onDone = () => this.site.pileDone(); }
    if (k === 'crane') { const C = q as Crane; C.onFall = () => this.later(.9, () => this.fail('翻車了', 'crane')); C.onLatch = () => { this.hud.toast(this.placed ? 'check' : 'star', '', false, this.placed ? 700 : 1300); if (this.state === 'play') { this.buzz([20, 30, 40]); this.shake = Math.max(this.shake, .18); if (this.placed) this.snd.play('whistle', .8); else this.cheer(2.6); } this.checkpoint(); }; }
    this.show(k, false); return q;
  }
  level_(k: 'excavator' | 'truck' | 'dozer' | 'crane', l: number) { if (k === 'truck') { this.m.truck.cap = [11, 14, 17][l]; } else (this.m[k] as any).setLevel(l); }
  show(k: Kind, v: boolean) { if (!v && !this.has(k)) return; const m = this.m[k]; if (k === 'crane' || k === 'pump' || k === 'piler') m.setVisible(v); else m.root.setEnabled(v); if (!v) { m.x = 200 + ALL.indexOf(k) * 20; } }
  isOn(k: Kind) { return this.has(k) && this.m[k].root.isEnabled(); }

  /** 目前工地的規則：山坡、小鎮或港口 */ get site(): Hillside | Town | Harbor { return isPort(this.mission) ? this.harbor : this.mission >= TOWN ? this.town : this.hill; }
  /** 吊車照圖把東西放到定位的關卡 */ private get slotted() { const m = this.mission; return m === 8 || m === TOWN || m === 24; }

  // ───────── 場景設定 ─────────
  onSetup?: () => void; onShadowR?: (k: number) => void; onEco?: (on: boolean) => void;
  /** 鋪場景中：主迴圈先不要動 */ loading = false; private going = false; warm: (() => Promise<void>) | null = null;
  private rest() { return new Promise<void>(r => setTimeout(r)); }
  /** 黑幕後面先畫幾格，把第一次才會發生的事做完 */
  private settle() { return new Promise<void>(r => { const t = setTimeout(r, 500), f = (n: number): void => { requestAnimationFrame(() => { if (n) f(n - 1); else { clearTimeout(t); r(); } }); }; f(4); }); }
  /** 換場景一次只能一件事，連按不會疊在一起 */
  private async solo(f: () => Promise<void>) { if (this.going) return; this.going = true; try { await f(); } finally { this.going = false; } }
  async setup(mi: number, stage = 0, cp = false) { this.loading = true; try { await this.lay(mi, stage, cp); } finally { this.loading = false; } }
  private async lay(mi: number, stage: number, cp: boolean) { this.inp.clear(); this.hud.drop(); this.onSetup?.(); this.gen++; this.waits = [];
    this.target=this.marker=undefined; this.running=this.action=this.lastLeg=''; this.best=Infinity;
    this.assisting=this.travel=this.nearHole=this.dumped=false; this.hitStop=this.intro=this.glance=this.stalled=0; this.inp.stickOn=false;
    if(this.park){
      this.inp.clear(); this.inp.swing=undefined; this.park.dispose(); this.park=undefined;
    }
    if (this.rescue) {
      this.inp.clear(); this.inp.swing=undefined; this.rescue.site.dispose(); this.rescue=undefined;
    }
    if (this.demolition) {
      this.inp.clear(); this.inp.swing = undefined; this.demolition.yard.dispose(); this.demolition = undefined;
    }
    if (this.tunnel) {
      this.inp.clear(); this.inp.swing = undefined; this.tunnel.site.dispose(); this.tunnel = undefined;
      this.hud.bore();
    }
    const demolition = breaking(mi), bore = tunneling(mi), road = mi===ROAD, park=parkLevel(mi);
    this.mission = mi; this.stage = stage; this.hud.notch(mi === TOWN ? 14 : 10); this.time = 0; this.fuel = 1; this.cost = 0; this.acc = 0; this.quality = 1; this.prog = 0; this.snaps = []; this.snapT = 0; this.placed = 0; this.burst = null; this.valve = false; this.flood = -.5; this.level = -1.35; this.film = null; this.filmDone = false; this.hud.cine(null); this.grip = null; this.holeDone = [false, false]; this.loads = 0; this.won = false; this.craneT = null; this.fx.clear(); this.gigs.leave(); this.crowd.clear(); this.crowd.shy = isFree(mi); this.ter.deck = mi === 5; this.camMode = 0; this.camY = 0; this.userOrbit = 0; this.tut = ''; this.once = null; this.lastPointer = null; this.coach.reset(); this.surge=0; this.sw4 = false; this.hk = this.pd = ''; this.dgP = null; this.haul.reset(); this.route.off(); this.trim = this.push = 0; this.onceC = null; this.gT = null; this.gId = ''; this.gOn = false; this.trio = 0; this.benched = false; const Q = !park && !road && !demolition && !bore && isPort(mi), W = isTown(mi), H = mi >= 6 && !W && !Q && !demolition && !bore && !road && !park, layout = park ? (mi===34?24:1) : road || bore || demolition || mi === 0 ? 1 : W ? TOWN : mi; this.overW = false; this.pour = PIT; this.proj = mi ? tabOf(mi) : this.proj; if (!W) this.town.leave(); if (H) this.hill.enter(); else this.hill.leave(); if (Q) { this.harbor.pre(mi); this.harbor.enter(); this.scn.goto(4); } else this.harbor.leave(); this.onShadowR?.(Q ? 1.5 : 1); this.ter.thrift = mi === 5 || mi === 10; if (Q) { /* 上面做完了 */ } else if (W) { this.town.enter(); this.scn.lots = this.town.lots(); this.scn.goto(3, false, this.town.trees()); } else this.scn.goto(mi===34 ? 4 : H ? 2 : 1, mi === 10); this.pk = this.combo = 0; this.p0 = -1; await this.rest();
    const soil = this.ter.soil; await this.ter.reset(layout, (s, row, end) => fillSoil(s, layout, row, end)); this.base.set(soil.h); this.ter.ref = this.base; world.dug = H ? 1 : 0; await this.rest(); soil.wet = 0; world.wet = 0; world.rain = 0; if (mi < 6) this.str.set(mi === 0 ? 0 : mi === 5 ? 3 : mi - 1); this.concrete?.dispose(); this.concrete = null; for (const g of this.girders) { unbody(g); g.mesh.dispose(); } this.girders = []; this.aimP = null; this.signal.mesh.setEnabled(mi === 2); this.signal.set(false); this.signal.on_ = false; this.ghost.setEnabled(false); this.water.pitY = -9; const M = this.m, { excavator: E, truck: T } = M, D = (mi > 1 || this.has('dozer') ? M.dozer : null)!; for (const k of ALL) this.show(k, false); E.walk = mi === 2 || mi === 3 ? 0 : 1; E.resetArm(); D?.reset(); T.setFill(0); T.path = null; T.dumpWanted = false; T.tilt = 0; T.auto = false; E.design = null; if (D) { D.design = null; D.fillMode = false; } this.soilP.design = null; this.water.plugin.mud = .25; this.water.plugin.chop = .7; const cones: { k: 'cone' | 'drum'; x: number; z: number }[] = [];
    if (cp && this.ck(mi)) { const c = this.ck(mi)!; this.time = c.t; this.fuel = c.fuel; this.cost = c.cost; this.acc = c.acc; if (c.q !== undefined) this.quality = c.q; else if (mi === 7 && c.cost < 24000) this.quality = 1 - .08 * c.cost / 3000; /* 舊存檔沒記品質：打裂一次扣 3000，可以推回來 */ if (mi === 1 && c.stage && c.extra.length === 1) { this.time = 0; this.fuel = 1; } /* 舊存檔沒記漿面，要重灌，時間和油就不算玩家的 */ if (c.soil) unpackSoil(soil, this.base, c.soil); }
    if (mi <= 1) { this.show('excavator', true); E.place(0, -4.4, 0); E.resetArm(); this.active = 'excavator'; if (stage < 1) { this.show('truck', true); T.place(-6.5, -2.7, 0); this.setDesign(DESIGN_PIT); for (const [x, z] of [[4.0, 4.2], [4.6, .6], [4.6, -3], [4.6, -6.5], [-3.9, 4.2]]) cones.push({ k: 'cone', x, z }); } else { this.toPour(); if (cp) this.concrete!.load(this.ck(mi)?.extra); } cones.push({ k: 'drum', x: 9, z: -9 }, { k: 'drum', x: 9.7, z: -9.2 }, { k: 'drum', x: 9.3, z: -8.5 }); }
    if (mi === 2) { this.show('truck', true); this.show('dozer', true); D.place(-6.4, -26.4, .4); T.place(21.4, LOAD.z, -Math.PI / 2); this.active = 'truck'; const c2 = cp ? this.ck(2) : null, n2 = !c2 ? 0 : c2.loads ?? (this.filled(-.6, -6.4) ? this.filled(.7, -13.6) ? 2 : 1 : 0); if (stage >= 1 || n2 > 1) { this.toLevel(); if (stage >= 1 && (c2?.p0 ?? -1) >= 0) this.p0 = c2!.p0!; } else if (n2) { this.holeDone[0] = true; this.loads = 1; } /* 接著玩：第一個坑填了沒，看存下來的地形就知道 */ for (const s of [-1, 1]) for (let i = 0; i < 5; i++) cones.push({ k: 'cone', x: s * 3.9, z: -19 + i * 4 }); }
    if (mi === 3) { const C = M.crane; this.show('crane', true); C.place(12, -6, 0); C.resetArm(1.35); this.active = 'crane'; const n = cp ? (this.ck(mi)?.extra[0] ?? 0) : 0; for (let i = 0; i < 3; i++) { const mesh = makeGirder(this.ctx, this.m.crane.mat); const g: Girder = { mesh, body: null, placed: false, mass: 5500, tx: GIRX[i], tz: GTZ, ty: GTY }; if (i < n) { mesh.position.set(g.tx, g.ty, g.tz); g.placed = true; } else mesh.position.set(20.6 + (i - 1) * .95, this.ter.groundAt(20.6, -12) + .68, -11.5); this.girders.push(g); } this.placed = n; for (let i = 0; i < 4; i++) cones.push({ k: 'cone', x: 7.6, z: -10 + i * 2.6 }); this.show('truck', true); T.place(-9, -20, 2.2); }
    if (mi === 4) { this.show('excavator', true); this.show('dozer', true); this.show('truck', true); E.place(-16.8, -4.6, -.05); E.resetArm(); E.q[0] = 2.1; /* 一開始就對著土堆 */ this.hand = 0; D.place(-5.5, -14, -1.0); T.place(-15, -9.8, -Math.PI / 2); this.npcS = 0; this.active = 'excavator'; this.setDesign(DESIGN_DIKE); D.fillMode = true; if(cp && this.ck(4)) [this.flood=-.5,this.surge=0]=this.ck(4)!.extra; else { soil.deposit(-10.6, -9.2, 13, 1.7); soil.deposit(-9.8, -10.2, 6, 1.3); } this.level = -.6; soil.wet = .85; world.wet = .85; world.rain = 1; this.water.plugin.mud = 1; this.water.plugin.chop = 1.5; this.npcT = 6; }
    if (mi === 5) { this.crowd.openDay(); this.show('excavator', true); this.show('dozer', true); this.show('truck', true); this.show('crane', true); Object.assign(bounds, { z0: -60, z1: 56 }); E.place(-11, -9, 2.4); E.resetArm(); D.place(-17, -19, 1); M.crane.place(14, -5, 0); M.crane.resetArm(.3); this.active = 'excavator'; this.setDesign(null); }
    if(park) {
      const {Park}=await import('./park');
      this.str.hide(); this.water.floodY=-9; this.level=this.water.level=-.83;
      this.inp.clear(); this.bot=null; this.active='crane'; this.show('crane',true);
      const p=this.save.park, key=this.breakDay?'daily':mi===33?'small':'beach';
      const d=this.park=new Park(this,mi===34,this.breakDay,cp?p[key]:undefined);
      await d.build(); p[key]=d.run; this.inp.swing=d;
      this.hud.actions([]); this.hud.flag('sea',false); this.hud.flag('first',true);
      this.hud.flag('low',false); this.hud.flag('big',false); this.hud.meter(null);
      this.hud.tag(null); this.hud.hand(null); this.hud.gauge(null); this.hud.notch(d.track.n);
      void this.flush();
    } else if (road) {
      this.str.hide(); this.water.floodY=-9; this.water.level=this.level=-.96;
      this.inp.clear(); this.active='excavator'; this.show('excavator',true); this.bot=null;
      const p=this.save.rescue, key=this.breakDay?'daily':'route';
      const d=this.rescue=new Rescue(this,this.breakDay,cp?p[key]:undefined);
      await d.build(); p[key]=d.run; this.inp.swing=d;
      this.hud.actions([]); this.hud.flag('sea',false); this.hud.flag('first',true);
      this.hud.flag('low',false); this.hud.flag('big',false); this.hud.meter(null);
      this.hud.tag(null); this.hud.hand(null); this.hud.gauge(null); this.hud.notch(8);
      void this.flush();
    } else if (bore) {
      this.str.hide(); this.water.floodY = -9; this.water.level = this.level; this.active = 'port'; this.harbor.sk = 'excavator'; this.inp.clear();
      const p = this.save.tunnel, key = this.breakDay ? 'daily' : mi === CHANNEL ? 'sea' : 'hill';
      const d = this.tunnel = new Tunnel(this, mi === CHANNEL, this.breakDay, cp ? p[key] : undefined);
      p[key] = d.run; this.inp.swing = d; this.bot = null;
      const h = this.hud;
      h.actions([]); h.flag('sea', true); h.flag('first', true);
      h.flag('low', false); h.flag('big', false); h.meter(null); h.tag(null); h.hand(null); h.gauge(null); h.notch(d.count);
      void this.flush();
    } else if (demolition) {
      this.str.hide(); this.water.floodY = -9; this.water.level = this.level; this.active = 'port'; this.harbor.sk = 'crane'; this.inp.clear();
      const p = this.save.demolition, key = this.breakDay ? 'daily' : mi === STACK ? 'stack' : 'wall';
      const d = this.demolition = new Demolition(this, mi, this.breakDay, cp ? p[key] : undefined);
      d.yard = new Yard(d); p[key] = d.run; this.inp.swing = d;
      this.bot = null; // 拆除不跑一般機具的 control，不能沿用上一關教練的輸入。
      this.hud.actions([]); this.hud.flag('sea', true);
      if (!cp) void this.flush();
      this.hud.flag('first', true); this.hud.flag('low', false); this.hud.flag('big', false);
      this.hud.meter(null); this.hud.tag(null); this.hud.hand(null); this.hud.gauge(null);
      this.hud.notch(mi === WALL ? 12 : 9);
    } else if (mi >= 6) { cones.push(...this.site.setup(mi, stage, cp)); if (cp) (this.concrete as Concrete | null)?.load(this.ck(mi)?.concrete); /* 第 7 關和小鎮：灌到一半的漿 */ } else this.workers(mi); if (mi === 5 || mi === 10) this.gigs.enter(); await this.rest(); await this.scn.makeProps(cones); await this.scn.resetTufts(); const wx = mi === TOWN ? this.town.job!.wx : null; await Promise.all([this.ter.prepare(),this.sky.set(mi === 4 || mi === 9 || wx === 'rain' ? 'storm' : isFree(mi) && mi !== VISIT || wx === 'gold' || road || mi===34 || mi === CHANNEL ? 'gold' : 'clear', this.fx.puffs)]);
    if (mi===SHIPS) {
      this.scene.fogDensity=.0032; this.scene.fogColor.set(.62,.74,.83);
      this.sky.sun?.diffuse.set(1,.91,.78);
    }
    if (road) { this.sky.az=.42; this.sky.el=.4; this.sky.orient(); this.scene.fogDensity=.005; this.scene.fogColor.set(.65,.72,.76); }
    // 洞口朝 +Z，把原本工地背後的日光轉向洞口，貫通後光線才照得進來。
    if (bore) { this.sky.az=.13; this.sky.el=mi===CHANNEL?.17:.29; this.sky.orient(); }
    if (wx === 'fog') { this.scene.fogDensity = .0125; this.scene.fogColor.set(.74, .78, .80); } else if (wx === 'rain') this.scene.fogDensity = .0045; await this.rest(); if (mi === SHIPS) await this.harbor.ship.prepare(); await Promise.all([this.warm?.(), this.ground.prepare()]); this.autoP.t = 0; this.teach.enter(); /* 東西都擺好、接著玩的進度也還原了，才從這裡開始算 */ this.camSnap();
  }
  private filled(x: number, z: number) { const S = this.ter.soil; let u = 0; for (const [a, b] of [[0, 0], [.6, 0], [-.6, 0], [0, .6], [0, -.6]]) u += S.height(x + a, z + b) - S.height(x + a, z + b, this.base); return u / 5 > .35; }
  /** 進度條只往前：坑邊的土塌回來時停住，之後每挖一斗還是會往前一點。完工看的是真的進度 */
  private shown = 0; private shown0 = 0; bar(p: number) { if (p >= 1) return 1; this.shown = Math.max(this.shown, p); return Math.min(.98, this.shown); }
  setDesign(d: Design | null) { this.shown = this.shown0 = 0; this.soilP.design = d; this.m.excavator.design = d; if (this.has('dozer')) this.m.dozer.design = d; }
  workers(mi: number) { const c = this.crowd, w = (p: V2[], o = {}) => c.person(p, true, o); if (mi <= 1) { w([[-10.5, 1.5]], { yaw: 1.9, guide: true }); w([[7.4, -11], [8.6, -20], [5.6, -26]]); w([[-19, -23.4], [-14, -18], [-12, -9]]); } if (mi === 2) { w([[-5.4, -3]], { yaw: 1.7 }); w([[7, -18], [7.4, -8]]); w([[17.6, -19.9]], { yaw: 3.4, guide: true }); } if (mi === 3) { w([[-4.6, 1.2]], { yaw: .9 }); w([[4.8, 1.0]], { yaw: -.4 }); w([[-4.4, 24.5]], { yaw: 2.6 }); w([[17.6, -4.2]], { yaw: 2.4, guide: true }); } if (mi === 4) { w([[-23.5, -4.8]], { yaw: .9, guide: true }); w([[-11.2, -2.6], [-9.6, -4.6]]); w([[-25, -10], [-22, -7]]); } }

  // ───────── 流程 ─────────
  title(tab = -1, fresh = false) { return this.solo(() => this.title_(tab, fresh)); }
  private async title_(tab: number, fresh: boolean) { if (!fresh) { await this.hud.fade(true); await this.thawed(); } this.pick(tab); const T = isTown(this.sel); this.state = 'title'; this.film = null; const cp = T || parkLevel(this.sel) ? null : this.ck(this.sel), mi = this.sel===ROAD || parkLevel(this.sel) ? 1 : T ? VISIT : isPort(this.sel) ? this.harbor.sel(this.sel) : cp || this.save.done ? this.sel : 1; if (this.mission!==1 || !fresh || mi !== 1 || cp) await this.setup(mi, cp?.stage ?? 0, !!cp); if (mi === 2 && !cp?.stage) this.m.dozer.place(3.4, -8.2, 2.5); if (mi === 7 && this.stage) this.show('piler', false); /* 首頁要看得到灌好的地基 */ this.camSnap(); this.camD = 11; if(tab<0 || this.returning) this.homeScreen(); else this.menu(); this.returning=false; this.hud.play(false); this.snd.music(T ? 'town' : isPort(this.sel) ? 'port' : 'calm'); if (!parkLevel(this.sel) && isPort(this.sel)) { this.save.port.seen = 1; store(this.save); } if (!fresh) await this.settle(); await this.thawed(); this.hud.fade(false); }
  private returning=false;
  private portal() {
    return window.parent && window.parent !== window ? ib('portal','home','主頁') : '';
  }
  private lastAction() {
    const s=this.save, last=s.lastSite;
    if(!last) return '';
    const {m,day}=last;
    if(day) {
      if(day!==today()) return '';
      if(m===STRAIT && s.port.daily?.d===day) return 'strait';
      if(m===34 && s.park.daily?.day===day) return 'parkDaily';
      if(m===ROAD && s.rescue.daily?.day===day) return 'rescueDaily';
      if(m===CHANNEL && s.tunnel.daily?.day===day) return 'boreDaily';
      if(m===WALL && s.demolition.daily?.day===day) return 'breakDaily';
      return '';
    }
    if(m===33 && s.park.small || m===34 && s.park.beach) return 'park:'+m;
    if(m===ROAD && s.rescue.route) return 'rescue';
    if(m===RIDGE && s.tunnel.hill || m===CHANNEL && s.tunnel.sea) return 'bore:'+m;
    if(m===WALL && s.demolition.wall || m===STACK && s.demolition.stack) return 'break:'+m;
    if(m===CARGO && s.port.sort) return 'cargo';
    return this.ck(m)?'resume':'';
  }
  private homeScreen() {
    const s=this.save, m=this.sel, cargo=!!s.port.sort && s.done>=24 && !tunneling(m) && !breaking(m);
    const action=s.lastSite?.m===m && this.lastAction() || (parkLevel(m)?'park:'+m:m===ROAD?'rescue':tunneling(m)?'bore:'+m:breaking(m)?'break:'+m:cargo?'cargo':
      this.ck(m)?'resume':m===TOWN?s.day.last>=today()?'extra':'daily':'start');
    const name=m===STRAIT?'今天的海峽':parkLevel(m)?(m===33?'樂園 · 小飛車':'樂園 · 海灣之夜'):m===ROAD?'搶通山路':tunneling(m)?'穿山隧道 · '+(m===RIDGE?'山嶺':'海峽'):breaking(m)?'拆除大隊 · '+(m===WALL?'壁畫':'煙囪'):
      action==='cargo'?'貨櫃歸位':m===TOWN?'溪口小鎮':MIS[m-1]?.name ?? '工地大師';
    this.hud.screen(`<div class="scr menu launch"><div class="in"><h1>工地大師</h1>
      <h2>下一站　${name}</h2><button class="go" data-a="${action}" aria-label="玩">${IC.play}</button>
      <div class="row">${ib('sites','album','選工地與設定')}${this.portal()}${s.park.junior?`<button class="parkMedal" data-a="proj:7" aria-label="我的樂園">${IC.coaster}${s.park.pier?IC.wheel:''} ★${s.park.junior+s.park.pier}</button>`:''}</div></div></div>`);
    if(this.hud.scr) this.hud.point('.launch .go');
  }
  /** 一打開該看到什麼：沒做完的先繼續，其次是主線，主線做完就是今天的小鎮工程 */
  pick(tab = -1) { const b = this.save.tunnel;
    if((tab<0 && !this.sel || this.returning) && this.lastAction()){
      const id=this.save.lastSite!.m;
      this.sel=id===CARGO ? this.save.pc?.m??24 : id; return;
    }
    const park=this.save.park;
    if(this.save.rescue.best && (tab===7 || tab<0 && !this.sel && (!park.pier || park.small || park.beach))){
      this.sel=park.junior && !park.small?34:33; return;
    }
    if(tab===7) tab=-1;
    if (this.save.done>=24 && b.crossing && (tab===6 || tab<0 && !this.sel && (!this.save.rescue.best || this.save.rescue.route))) {
      this.sel=ROAD; return;
    }
    if (tab===6) tab=-1;
    if (this.save.done >= 24 && this.save.demolition.park && (tab === 5 ||
      tab < 0 && !this.sel && (!b.crossing || b.hill || b.sea))) {
      this.sel = b.short && !b.hill ? CHANNEL : RIDGE; return;
    }
    if (tab === 5) tab = -1;
    if (tab === 4 && this.save.done < 24) tab = -1; normalizeCargo(this.save.port); const s = this.save, n = nextOf(s.done), at = (a: number) => Math.max(0, Math.min(3, a)); if (s.done >= 24 && (tab === 4 || tab < 0 && !this.sel && !s.port.sort && (s.demolition.stack || s.demolition.wall || !s.demolition.park))) {
      this.sel = s.demolition.stack || s.demolition.mural && !s.demolition.wall ? STACK : WALL; return;
    }
    if (tab === 2) this.sel = TOWN; else if (tab >= 0) this.sel = tab === 3 && s.pc ? s.pc.m : s.cp && tabOf(s.cp.m) === tab ? s.cp.m : Math.min(n, PROJ[tab].ids[at(tab === 3 ? s.done - 20 : tab ? s.done - 5 : s.done)]); else if (!this.sel) this.sel = s.port.sort && s.done >= 24 ? s.pc?.m ?? 24 : this.ck(TOWN) ? TOWN : s.pc ? s.pc.m : s.cp ? s.cp.m : s.done >= 9 && s.done < 24 ? n : s.done >= 24 && s.day.last >= today() ? 24 : s.done >= 9 || s.done >= 4 && s.day.last < today() && s.day.n > 0 ? TOWN : n; }
  bootAction() {
    const play=document.querySelector?.<HTMLElement>('.launch .go')?.dataset.a;
    if(play) return play;
    if(this.save.lastSite?.m===this.sel && this.lastAction()) return this.lastAction();
    if(parkLevel(this.sel)) return 'park:'+this.sel;
    if (this.sel===ROAD) return 'rescue';
    if (tunneling(this.sel)) return 'bore:' + this.sel;
    if (this.save.done >= 24 && this.save.port.sort) return 'cargo';
    return document.querySelector<HTMLElement>('.menu .go')?.dataset.a;
  }
  menu() {
    if(parkLevel(this.sel)) { this.parkMenu(); return; }
    if (this.sel===ROAD) { this.rescueMenu(); return; }
    if (tunneling(this.sel)) { this.tunnelMenu(); return; }
    if (breaking(this.sel)) { this.breakMenu(); return; }
    if (isTown(this.sel)) { this.townMenu(); return; } if (isPort(this.sel) && this.save.done >= 24 && !this.save.pc) { this.portMenu(); return; }
    const n = nextOf(this.save.done), cp = this.ck(this.sel); this.sel = this.sel || cp?.m || n; if (this.sel > n) this.sel = n; const pi = tabOf(this.sel), P = PROJ[pi], open = this.save.done >= 1, on = cp && cp.m === this.sel;
    this.hud.screen(`<div class="scr menu"><div class="in"><h1>工地大師</h1>${open ? this.tabs(pi) : ''}<div class="jobs">${P.ids.filter(i => i <= n).map(i => { const c = i === this.sel; return `<button data-a="${c ? on ? 'resume' : 'start' : 'sel:' + i}" aria-label="${MIS[i - 1].name}" class="${c ? 'cur' : ''}">${pic('m' + i)}${c ? `<b>${MIS[i - 1].name}</b>` : ''}<span>${IC.star.repeat(this.save.stars[i - 1] || 0)}</span></button>`; }).join('')}${n < P.ids[3] ? `<i aria-label="還沒開放">${IC.lock}</i>` : ''}</div><div class="row">${on ? go('resume', '繼續施工') + ib('ask:start', 'retry', '重新開始') : go('start', '開工')}${this.save.done >= P.ids[3] ? ib('free:' + P.free, 'sand', '自由工地') : ''}${pi === 3 && this.save.done >= 24 ? ib('convoy', 'light', '燈塔值班', '', '值班') + this.cargoButton() : ''}${this.save.done ? ib('shop', 'shop', '機具行') : ''}${ib('set', 'gear', '設定')}</div></div></div>`); if (!open && !on) this.hud.point('.go'); /* 第一次來：手指指著開工 */
  }
  sel = 0;
  private tabs(pi: number) { const d = this.save.done, L: [number, Ic, string][] = [[0, 'bridge', PROJ[0].n], ...(d >= 4 ? [[1, 'hill', PROJ[1].n]] : []) as [number, Ic, string][], [2, 'town', '溪口小鎮'], ...(d >= 9 ? [[3, 'ship', PROJ[3].n]] : []) as [number, Ic, string][]], P = this.save.port, dot = (i: number) => i===7 ? !this.save.park.pier || this.save.park.last<today() : i===6 ? !this.save.rescue.best || this.save.rescue.last<today() : i === 5 ? !this.save.tunnel.crossing || this.save.tunnel.last < today() : i === 4 ? !this.save.demolition.park || this.save.demolition.last < today() : i === 2 ? this.save.day.last < today() : i === 3 && (!P.seen || d >= 24 && (P.last < today() || !P.sorted || !!P.sort)); if (d >= 24) L.push([4, 'ball', '拆除大隊']); if (d >= 24 && this.save.demolition.park) L.push([5, 'tunnel', '穿山隧道']); if(d>=24 && this.save.tunnel.crossing) L.push([6,'grapple','搶通山路']); if(this.save.rescue.best) L.push([7,'coaster','蓋遊樂園']); return `<div class="seg proj">${L.map(([i, k, n]) => `<button data-a="proj:${i}" aria-label="${n}" class="${i === pi ? 'on' : i === 3 && !P.seen || i === 4 && !this.save.demolition.park || i === 5 && !this.save.tunnel.crossing ? 'new' : ''}">${IC[k]}${i !== pi && dot(i) ? '<i class="dot"></i>' : ''}</button>`).join('')}</div>`; }
  private parkMenu() {
    const p=this.save.park;
    this.hud.screen(`<div class="scr menu"><div class="in tn"><div class="hd"><h1>蓋遊樂園</h1>
      <div class="pp">${IC.star.repeat(p.junior+p.pier)}</div></div>${this.tabs(7)}
      <div class="row">${go('park:33',p.small?'繼續':'小飛車','coaster')}
      ${p.junior?go('park:34',p.beach?'繼續':'海灣之夜','wheel'):ib('park:locked','lock','尚未開放')}
      ${ib('parkDaily','sun','每日飛車','',p.last===today()?'★'+p.stars:'')}${ib('set','gear','設定')}</div></div></div>`);
  }
  parkDone(){
    const d=this.park!;
    d.overview();
    this.state='result'; this.inp.clear(); this.hud.drop(); this.hud.cine(null); this.hud.play(false); this.snd.play('win');
    const next=!d.sea && !d.run.day;
    this.hud.screen(`<div class="scr menu rs"><div class="card">
      <div class="stars">${star(1,'coaster','通車')}${star(+(d.stars>=2),'bend','歡呼')}${star(+(d.stars===3),'dive','尖叫')}</div>
      <div class="row">${next?go('park:34','海灣之夜','wheel'):go('home','回首頁','home')}${ib('retry','retry','再玩一次')}${next?ib('home','home','回首頁'):''}</div></div></div>`);
  }
  private rescueMenu() {
    const p=this.save.rescue;
    this.hud.screen(`<div class="scr menu"><div class="in tn"><div class="hd"><h1>搶通山路</h1><div class="pp">${IC.star.repeat(p.best)}</div></div>
      ${this.tabs(6)}<div class="row">${go('rescue',p.route?'繼續':'開工','grapple')}${ib('rescueDaily','sun','每日山路','',p.last===today()?'★'+p.stars:'')}${ib('set','gear','設定')}</div></div></div>`);
  }
  rescueDone() {
    this.hud.cine(null);
    const d=this.rescue!;
    this.state='result'; this.inp.clear(); this.hud.drop(); this.hud.play(false); this.snd.play('win');
    this.hud.screen(`<div class="scr menu rs"><div class="card">
      <div class="stars">${star(1,'bridge','通車')}${star(+!d.run.aids,'grapple','獨力搶通')}${star(+d.fast,'clock','四分鐘內')}</div>
      <div class="row">${d.run.day?go('home','回首頁','home'):go('park:33','蓋遊樂園','coaster')+ib('home','home','回首頁')}${ib('retry','retry','再玩一次')}</div></div></div>`);
  }
  private tunnelMenu() {
    const p=this.save.tunnel, mi=this.sel;
    const card=(m:number,name:string,score:number,resume:boolean)=>`<button class="${mi===m?'cur':''}" data-a="bore:${m}" aria-label="${name}">
      <svg class="breakArt" viewBox="0 0 240 94" preserveAspectRatio="xMidYMid slice">
        <rect width="240" height="94" fill="${m===RIDGE?'#73a8bc':'#c08a64'}"/><circle cx="175" cy="23" r="17" fill="#ffe3a2"/>
        <path d="M0 44L56 18 88 37 140 7 181 42 240 27V94H0Z" fill="#496c67"/>
        <path d="M0 86L84 36 119 46 148 25 240 76V94H0Z" fill="#33494b"/>
        <path d="M87 94V74a33 33 0 1 1 66 0v20" fill="#101d24" stroke="#bdbaad" stroke-width="7"/>
        <path d="M110 73L81 94M130 73L159 94" stroke="#f3c68e" stroke-width="3"/>
        ${m===CHANNEL?'<path d="M0 78h90v16H0Zm150 0h90v16h-90Z" fill="#307c91"/><path d="M5 83h55m99 4h66" stroke="#77bfd4" stroke-width="2"/>':''}
      </svg><b>${resume?'繼續':name}</b><span>${IC.star.repeat(score)}</span></button>`;
    this.hud.screen(`<div class="scr menu"><div class="in tn demolition"><div class="hd"><h1>穿山隧道</h1><div class="pp">${IC.train}${p.trains}<u class="rk">${IC.star.repeat(p.short+p.crossing)}</u></div></div>
      ${this.tabs(5)}<div class="jobs">${card(RIDGE,'山嶺',p.short,!!p.hill)}${p.short?card(CHANNEL,'海峽',p.crossing,!!p.sea):'<i>'+IC.lock+'</i>'}</div>
      <div class="row">${go('bore:'+mi,'開工','disc')}${p.short?ib('boreDaily','sun','每日隧道','',p.last===today()?'★'+p.stars:''):''}${ib('set','gear','設定')}</div></div></div>`);
  }
  // 最後一片扣好就入帳。即使通車鏡頭中切回首頁，也不會遺失或重領。
  tunnelScore() {
    this.hideGuide();
    const d=this.tunnel!, r=d.run, p=this.save.tunnel;
    const stars=1 + +d.safe + +d.accurate;
    if (r.day) {
      delete p.daily;
      if (r.day>p.last) { p.last=r.day; p.stars=stars; p.trains++; }
      else if (r.day===p.last) p.stars=Math.max(p.stars,stars);
    } else if (d.sea) {
      delete p.sea; if (!p.crossing) p.trains++; p.crossing=Math.max(p.crossing,stars);
    } else { delete p.hill; p.short=Math.max(p.short,stars); }
  }
  tunnelDone() {
    if (this.state!=='play') return;
    const d=this.tunnel!, {safe,accurate}=d;
    this.state='result'; this.prog=1; this.inp.clear(); this.hud.drop(); this.hud.play(false);
    this.snd.play('win');
    this.hud.screen(`<div class="scr menu rs"><div class="card">
      <div class="stars">${star(1,'tunnel','貫通')}${star(+safe,'shield','獨力安全推進')}${star(+accurate,'segment','精準安裝')}</div>
      <div class="row">${d.sea && !d.run.day?go('rescue','搶通山路','grapple'):d.sea?go('home','回首頁','home'):go('bore:31','穿越海峽','train')}${ib('retry','retry','再玩一次')}${d.sea && d.run.day?'':ib('home','home','回首頁')}</div></div></div>`);
  }
  private album() {
    const mask=this.save.demolition.album ?? 0;
    const tiles=Array.from({length:7},(_,i)=>mask & (1<<i) ? '<div>'+postcard(i)+'</div>' : '<i>'+IC.lock+'</i>');
    this.hud.screen(`<div class="scr dim"><div class="card"><div class="coast">${tiles.join('')}${ib('home2','check','回選單')}</div></div></div>`);
  }
  private breakMenu() {
    const p = this.save.demolition, mi = this.sel, tower = mi === STACK;
    const art = (tower: boolean) => `<svg viewBox="0 0 260 94" preserveAspectRatio="xMidYMid slice" class="breakArt">
      <rect width="260" height="94" fill="#71bbcd"/><circle cx="193" cy="29" r="22" fill="#ffe197"/>
      <path d="M0 48L40 35 120 55 203 38 260 62V94H0Z" fill="#36675b"/>
      ${tower ? '<path d="M111 90L120 4H149L158 90Z" fill="#ad4833"/><path d="M119 13H150M117 33H152" stroke="#f6dfc2" stroke-width="8"/><path fill="#ffdd98" d="M68 84V61L89 45 108 61V84Z"/><path d="M63 64L89 44 114 64" stroke="#8f3324" stroke-width="6" fill="none"/>' : '<path d="M103 88V26H120V16H166V29H204V88Z" fill="#bb5335"/><path d="M104 30H197M103 44H203M103 58H203M103 72H203M130 30V44M165 30V44M150 44V58M182 44V58M130 58V72M166 58V72" stroke="#f3c192" stroke-width="2"/>'}
      <path d="M87 0L63 44" stroke="#282b2f" stroke-width="5"/><circle cx="62" cy="49" r="21" fill="#33373a"/>
      <path d="M43 40L84 53" stroke="#ffb71b" stroke-width="6"/><path d="M26 38L37 42M19 49L34 50M26 61L38 58" stroke="white" stroke-width="3"/></svg>`;
    const card = (m: number, name: string, score: number, cp: boolean) =>
      `<button class="${mi === m ? 'cur' : ''}" data-a="break:${m}" aria-label="${name}">${art(m === STACK)}<b>${cp ? '繼續' : name}</b><span>${IC.star.repeat(score)}</span></button>`;
    this.hud.screen(`<div class="scr menu"><div class="in tn demolition"><div class="hd"><h1>拆除大隊</h1><div class="pp">${IC.tree}${p.groves}<u class="rk">${IC.star.repeat(p.mural+p.park)}</u></div></div>
      ${this.tabs(4)}<div class="jobs">${card(WALL,'壁畫',p.mural,!!p.wall)}${p.mural ? card(STACK,'煙囪',p.park,!!p.stack) : '<i>'+IC.lock+'</i>'}</div>
      <div class="row">${go('break:'+mi,(tower?p.stack:p.wall)?'繼續':'開工','ball')}${ib('breakDaily','sun','每日拆牆','',p.last===today()?'今日 ★'+p.stars:'每日')}${ib('album','album','海岸圖冊',p.album?'new':'')}${ib('set','gear','設定')}</div></div></div>`);
  }
  private cargoButton() {
    const p = this.save.port;
    return `<button class="ic cargo${!p.sorted || p.sort ? ' new' : ''}" data-a="cargo" aria-label="貨櫃歸位${p.sort ? '，目前位置' : ''}"${p.sort ? ' aria-current="step"' : ''}>${IC.box}<u>${p.sort ? '目前位置' : '理貨'}</u>${p.sorted ? IC.check : ''}</button>`;
  }
  portMenu() {
    const s = this.save, P = s.port, dn = P.last >= today(), [lv, a, b] = this.harbor.rank(P.ships); this.hud.screen(`<div class="scr menu"><div class="in tn"><div class="hd"><h1>海峽港</h1><div class="pp">${IC.ship}<b>${P.ships}</b><i><s style="width:${b ? Math.round((P.ships - a) / (b - a) * 100) : 100}%"></s></i><u class="rk">${IC.star.repeat(lv)}</u></div></div>${this.tabs(3)}<div class="day ${dn ? 'ok' : ''}">${pic('m23')}<div>${dn ? `<span class="g">${IC.star.repeat(P.stars)}</span><b>明天</b><span>${IC.bridge}</span>` : `<b>今天的海峽</b><span>${IC.bridge}<s></s>${IC.pier}</span><span class="g">${IC.star}${IC.pier}≤${this.harbor.today().best}</span>`}</div></div><div class="row">${dn ? go('free:' + SHIPS, '帶船進港', 'ship') : go('strait', '開工') + ib('free:' + SHIPS, 'ship', '帶船進港', '', '進港')}${ib('convoy', 'light', '燈塔值班', '', '值班') + this.cargoButton()}</div><div class="row sm">${dn ? ib('strait', 'retry', '再造一次', '', '再造') : ''}${ib('replay', 'star', '重玩四關', '', '重玩')}${ib('shop', 'shop', '機具行', '', '機具')}${ib('set', 'gear', '設定')}</div></div></div>`);
  }
  private replay() { this.hud.screen(`<div class="scr menu replay"><div class="in"><h1>海峽港</h1>${this.tabs(3)}<div class="jobs">${PROJ[3].ids.map(i => `<button data-a="play:${i}" aria-label="${MIS[i - 1].name}">${pic('m' + i)}<span>${IC.star.repeat(this.save.stars[i - 1] || 0)}</span></button>`).join('')}</div><div class="row">${go('home2', '回選單', 'check')}</div></div></div>`); }
  /** 小鎮選單：今天的工程最顯眼，其他都是想做才做 */
  townMenu() {
    const s = this.save, pop = popOf(s.town), rk = rankOf(pop), cp = this.ck(TOWN) ? s.job : null, dn = s.day.last >= today(), j = cp ?? (dn ? null : dailyJob(s)), tm = dailyJob(s, today() + 1), base = RANK[rk.i][0], q = j ?? tm;
    const im = q.k === 'own' ? `<em class="own">${IC.plan}</em>` : pic('b' + q.k), body = j ? `<b>${nameOf(j)}</b><span>${IC[WXI[j.wx]]}<s></s>${stepsOf(j).map(q => IC[STEP[q.t]]).join('')}</span><span class="g">${IC.star}${IC[goalOf(j)[0]]}${goalOf(j)[1]}</span>` : `<span class="g">${IC.star.repeat(s.day.stars[today()] ?? 0) || IC.check}</span><b>明天</b><span>${IC[WXI[tm.wx]]}</span>`;
    this.hud.screen(`<div class="scr menu"><div class="in tn"><div class="hd"><h1>溪口小鎮</h1><div class="pp">${IC.man}<b>${pop}</b><i><s style="width:${rk.next ? Math.round((pop - base) / (rk.next[0] - base) * 100) : 100}%"></s></i></div></div>${this.tabs(2)}<div class="day ${cp ? 'cp' : j ? '' : 'ok'}">${im}<div>${body}</div></div><div class="row">${s.tc && !cp ? '舊案失效，按住換' + hb('dropjob', 'swap', '按住換一個') : cp ? go('resume', '繼續施工') + hb('dropjob', 'swap', '按住換一個') : j ? go('daily', '開工') + ib('extra', 'swap', '接別的') : go('extra', '再接一個')}</div><div class="row sm">${ib('plan', 'plan', '畫藍圖', '', '藍圖')}${ib('visit', 'truck', '逛小鎮', '', '兜風')}${ib('finds', 'find', '挖到的寶物', '', `${s.finds.length}/${FINDS.length}`)}${ib('shop', 'shop', '機具行', '', '機具')}${ib('set', 'gear', '設定')}</div></div></div>`);
  }
  finds() { const s = this.save; this.hud.screen(`<div class="scr dim"><div class="card wide"><div class="finds">${FINDS.map((f, i) => (s.finds.includes(i) ? `<button data-a="find:${i}" class="y">${pic('f' + i)}<b>${f.n}</b></button>` : '<div><em>?</em></div>')).join('')}</div><div class="row">${go('home2', '好了', 'check')}<p class="fd"></p></div></div></div>`); }
  startJob(j: Job) {
    if (this.going) return;
    if (this.save.tc) { this.townMenu(); return; }
    this.save.tc = null; this.save.job = j; this.begin(TOWN); }
  drawPlan() { planEditor(this.hud, this.save.draft, p => { this.save.draft = p; store(this.save); }, p => { this.startJob(ownJob(this.save, p)); }, () => this.menu(), n => this.snd.play(n)); }
  begin(mi: number, cp = false, convoy = false, day = 0) {
    return this.solo(async () => {
      startTiming(); this.breakDay = day;
      try { await this.begin_(mi, cp, convoy); }
      catch (err) {
        if (!cp || mi !== TOWN) throw err;
        console.warn('無法還原工程', err);
        this.state = 'title'; this.sel = TOWN; this.hud.play(false);
        try { await this.title_(2, true); } finally { this.hud.fade(false); }
      }
    });
  }
  private async begin_(mi: number, cp: boolean, convoy: boolean) {
    this.exitApp = undefined; this.leaving = false;
    if (this.hud.unsaved) this.saveProblem(false);
    const pit = this.state === 'title' && mi === 1 && this.mission === 1 && !this.stage && cp === !!this.ck(1);
    const dark = this.hud.fade(true, pit);
    await dark; await this.thawed();
    if (mi === TOWN) {
      if (cp && !this.ck(TOWN)) {
        this.state = 'title'; this.sel = TOWN; this.townMenu(); this.hud.fade(false); return;
      }
      this.save.job ??= dailyJob(this.save);
    }
    const at = performance.now();
    this.snd.play('horn', .8); this.hud.screen(null);
    timed('closeMenu', at);
    if (!cp && !pit) {
      this.setCp(mi, null);
      if (mi === CARGO) void this.flush(); else store(this.save);
    }
    if (mi === CARGO) {
      // 港口選單已經畫過碼頭、吊機與貨櫃。從值班結算進來也沿用同一個碼頭。
      if (this.mission !== SHIPS && this.mission !== CARGO) await this.setup(SHIPS);
      this.mission = CARGO; this.stage = 0; this.harbor.convoy = this.harbor.lighting = false;
      this.inp.clear(); this.coach.reset(); this.teach.enter(); this.cargo.enter();
      this.hud.actions([]); this.hud.flag('sea', true); this.hud.flag('big', false);
      this.hud.flag('first', true); this.hud.flag('low', false);
      this.hud.meter(null); this.hud.tag(null); this.hud.hand(null);
    } else if (pit) {
      // 首頁已備妥地形，第一鏟直接停在提示點上方。
      await new Promise<void>(r => requestAnimationFrame(() => r())); await this.thawed();
      const prep = performance.now();
      if (this.p0 < 0) this.p0 = this.measure(DESIGN_PIT, 'cut', this.base).p;
      const start = this.digAt(); this.hud.objective(PIT_STEPS, this.bar(this.prog), '', this.full ? 1 : 0);
      timed('pitHud', prep);
      this.m.excavator.resetArm(); if (start) this.m.excavator.readyAt(...start); this.inp.clear(); this.userOrbit = this.camY = 0; this.camP = .42;
      this.snapT = .5; this.deferHint = true;
    } else await this.setup(mi, cp ? this.ck(mi)?.stage ?? 0 : 0, cp);
    await this.thawed();
    startTiming(true); this.traceTo = this.clock + 2;
    const enter = performance.now();
    this.save.lastSite={m:mi,day:mi===STRAIT ? this.harbor.day : this.breakDay};
    this.harbor.convoy = mi === SHIPS && convoy && this.save.done >= 24; this.state = isFree(mi) ? 'free' : 'play'; this.intro=mi===1?0:1; this.inp.stickOn=this.driving; this.hud.actions?.([]); this.camD = DIST[this.active]; this.hud.play(true); this.hud.real(this.real); this.snd.music(mi === ROAD ? 'hill' : mi === 4 || mi === 9 ? 'storm' : isPort(mi) ? 'port' : mi >= TOWN ? 'town' : isFree(mi) ? 'calm' : mi >= 6 ? 'hill' : 'work');
    if(mi===2 && !this.stage) {
      this.target=new Vector3(LOAD.x,4.4,LOAD.z);
      this.camera(0,true);
    }
    timed('enterPlay', enter);
    if (!pit) await this.settle(); await this.thawed(); this.hud.fade(false); if (mi === 4 || mi === 9) this.later(.9, () => this.snd.play('siren', 1)); this.seenAt = this.clock; if (!parkLevel(mi) && mi!==ROAD && !isFree(mi) && !breaking(mi) && !tunneling(mi)) this.later(3.1, () => this.say(mi === TOWN ? this.town.step?.t ?? '' : 'm' + mi)); }
  pause() { if (this.state !== 'play' && this.state !== 'free') return; this.flush(); this.prev = this.state; this.state = 'pause'; this.snd.quiet?.(); this.hush(); this.hud.play(false); this.pausePage(); }
  private pauseAt = 0;
  pausePage() {
    this.pauseAt=performance.now();
    const s=this.save, free=this.prev==='free', port=this.mission===23 || this.mission===STRAIT;
    const fleet=free && (this.gigs.here || this.mission===VISIT) ?
      (['truck','excavator','dozer','crane'] as const).filter(k=>k!==this.active && this.isOn(k)).map(k=>ib('fleet:'+k,k,'換機具')).join(''):'';
    this.hud.screen(`<div class="scr dim pz controls" data-a="back"><div class="tl">
      ${free?'':ib('ask:retry','retry','重來')}${ib('ask:home','album','回遊戲首頁')}${this.portal()}${ib('teach','help','重看操作')}
      ${ib('assist','man','幫忙',s.precise?'':'on','幫忙')}${ib('mirror','swap','左右手互換',s.leftHand?'on':'')}
      ${this.park?.canHelp?ib('parkHelp','help','幫忙一步','','一步'):''}${this.rescue?.canHelp?ib('roadHelp','help','幫忙一步','','一步'):''}${ib('set','gear','設定')}${port && !this.stage ? ib('undoPier','retry','撤銷橋墩'):''}${fleet}
      </div>${go('back','繼續')}</div>`);
  }
  private volBar() { const v = Math.max(this.save.vol.fx, this.save.vol.mus), n = v < .05 ? 0 : v < .5 ? 1 : v < .9 ? 2 : 3; return `${IC.spk}<i class="vb">${[1, 2, 3].map(k => `<s class="${k <= n ? 'y' : ''}"></s>`).join('')}</i>`; }
  prev: 'play' | 'free' = 'play';
  settings() {
    const s = this.save, g = (id: string, v: any, o: [any, string, string?][]) => `<div class="seg">${o.map(([k, l, n]) => `<button data-a="${id}:${k}" ${n ? `aria-label="${n}"` : ''} class="${String(v) === String(k) ? 'on' : ''}">${l}</button>`).join('')}</div>`, bar = (n: number) => `<i class="vb">${[1, 2, 3].map(k => `<s class="${k <= n ? 'y' : ''}"></s>`).join('')}</i>`, LEV: [number, string, string][] = [[0, IC.cross, '關'], [.35, bar(1), '小'], [.7, bar(2), '中'], [1, bar(3), '大']], lb = (i: Ic, n: string) => `<label aria-label="${n}">${IC[i]}</label>`;
    this.hud.screen(`<div class="scr dim"><div class="card st"><div class="set"><div>${lb('vib', '震動')}${g('hap', s.hap, [[true, IC.check, '開'], [false, IC.cross, '關']])}</div><div>${lb('note', '音樂')}${g('vm', s.vol.mus, LEV)}</div><div>${lb('spk', '音效')}${g('vf', s.vol.fx, LEV)}</div>${HAVE.size ? `<div>${lb('talk', '語音')}${g('vv', s.vol.voice, LEV)}</div>` : ''}<div>${lb('eye', '畫質')}${g('q', s.q, [['auto', '自動'], ['low', '低'], ['mid', '中'], ['high', '高']])}${lb('batt', '省電')}${g('eco', s.eco, [[true, IC.check, '開'], [false, IC.cross, '關']])}</div></div><div class="row">${go('ok', '好了', 'check')}</div></div></div>`);
  }
  shop() { const s = this.save; this.hud.screen(`<div class="scr dim"><div class="card"><h2 class="mo">${IC.coin}${usd(s.money)}</h2><div class="shop">${UP.map(u => { const l = s.up[u.k], c = u.c[l]; return `<button data-a="buy:${u.k}" aria-label="${u.n}${c ? '，' + u.d[l] : ''}" class="${c && s.money >= c ? 'can' : ''}" ${c ? '' : 'disabled'}>${IC[u.k]}<i class="vb">${[0, 1, 2].map(k => `<s class="${k <= l ? 'y' : ''}"></s>`).join('')}</i><span>${c ? usd(c) : IC.check}</span></button>`; }).join('')}</div><div class="row">${go('home2', '回工地', 'check')}</div></div></div>`); }
  fail(t: string, i: Ic) { if (this.state !== 'play' || this.won) return; this.state = 'fail'; this.fails = t; this.snd.play('fail'); this.hud.play(false); this.inp.clear(); this.hud.screen(`<div class="scr dim"><div class="card fl"><h2>${IC[i]}${t}</h2><div class="row">${go(this.ck(this.mission) ? 'resume' : 'retry', '馬上再試', 'retry')}${ib('home', 'home', '離開工地')}</div></div></div>`); }
  async ui(id: string, d: boolean, cancel = false) {
    if (cancel && id === 'pour') { this.cancelLift(); if (this.harbor.lighting) this.harbor.hush(); }
    if (this.frozen && d) return;
    if (d && ['work','pour','dump','valve','gobuild'].includes(id)) { this.teach.input(); this.takeOver(); }
    if (id === 'dump') { if (this.coach.on) { if (!d || this.coach.forced) return; this.coach.stop(); } if (this.active === 'truck') this.m.truck.dumpWanted = d || this.mission === 2 && this.nearHole && this.m.truck.vol > .05; else if (d) { if (!this.bring()) this.m.excavator.forceDump = true; this.teach.btn = !!this.once?.dump || this.m.excavator.forceDump; } return; } if (!d) return;
    // 先啟動轉場，聲音喚醒若被裝置延遲也不擋住按鍵回饋。
    if (id === 'start') this.begin(this.sel);
    if (id === 'resume') this.begin(this.state === 'fail' ? this.mission : isTown(this.sel) ? TOWN : this.sel, true);
    if (this.snd.ctx === null || this.snd.ctx.state !== 'running') try { this.snd.start(); } catch (e) { console.warn('沒有聲音也能玩', e); } if (!['horn', 'up', 'down', 'pour'].includes(id)) this.snd.play('ui'); const [k, v] = id.split(':'), s = this.save;
    switch (k) {
      case 'portal': if (window.parent && window.parent!==window) window.parent.postMessage({type:'portal-home'},location.origin); break;
      case 'opening': if (this.state==='result' && (this.mission===4 || this.mission===9)) await this.opening(); break;
      case 'sites': this.menu(); break;
      case 'ask':
        this.hud.screen(`<div class="scr dim confirm"><div class="card"><h2>${v==='home'?'回首頁？':'重來？'}</h2><div class="row">
          ${ib('cancelAsk','cross','否')}${ib(v,'check','是')}</div></div></div>`);
        break;
      case 'cancelAsk': this.state==='pause'?this.pausePage():this.menu(); break;
      case 'assist': s.precise=!s.precise; this.coach.stop(); this.assisting=false; store(s); this.pausePage(); break;
      case 'mirror': this.inp.mirror=s.leftHand=!s.leftHand; this.hud.flag('mirror',this.inp.mirror); store(s); this.pausePage(); break;
      case 'fleet': await this.ui('m:'+v,true); this.unpause(); break;
      case 'pour': if (this.active==='piler') this.m.piler.one=true; else this.harbor.startAction(); this.buzz(12); break;
      case 'parkHelp': if(this.state==='pause' && this.park?.canHelp){this.unpause();this.park.command(true);} break;
      case 'park': case 'parkDaily':
        if(s.rescue.best && (k==='parkDaily' || v==='33' || v==='34' && s.park.junior))
          await this.begin(k==='parkDaily'?34:+v,true,false,k==='parkDaily'?today():0);
        break;
      case 'rail': this.park?.command(false,+v); break;
      case 'roadHelp': if(this.state==='pause' && this.rescue?.canHelp) { this.unpause(); this.rescue.command(true); } break;
      case 'rescue': case 'rescueDaily':
        if(s.done>=24 && s.tunnel.crossing) await this.begin(ROAD,true,false,k==='rescueDaily'?today():0);
        break;
      case 'work': if(this.park) this.park.command(); else if(this.rescue) this.rescue.command(); else if(this.tunnel) this.tunnel.command(); else this.work(); break;
      case 'bore': if (s.done >= 24 && s.demolition.park && (+v === RIDGE || +v === CHANNEL && s.tunnel.short)) await this.begin(+v,true); break;
      case 'boreDaily': if (s.tunnel.short) await this.begin(CHANNEL,true,false,today()); break;
      case 'boreHelp': this.tunnel?.assist(); break;
      case 'break': if (s.done >= 24 && (+v === WALL || +v === STACK && s.demolition.mural)) await this.begin(+v, true); break;
      case 'album': this.album(); break;
      case 'breakDaily': if (s.done >= 24) await this.begin(WALL, true, false, today()); break;
      case 'breakHelp': this.demolition?.assist(); break;
      case 'sel': if (this.sel === +v) { this.begin(this.sel, !!this.ck(this.sel)); break; } this.sel = +v; this.menu(); break; case 'find': { const e = document.querySelector('.fd'); if (e) e.textContent = FINDS[+v].n; break; } case 'proj': if (+v === 7 || +v === 6 || +v === 5 || +v === 4 || +v === 2 || +v === 3 || this.mission === VISIT || isPort(this.mission)) { this.title(+v); } else { this.pick(+v); this.menu(); } break; case 'daily': this.startJob(dailyJob(s)); break; case 'extra': this.startJob(extraJob(s)); break; case 'dropjob': s.tc = null; s.job = null; store(s); this.townMenu(); break; case 'plan': this.drawPlan(); break; case 'visit': this.begin(VISIT); break; case 'finds': this.finds(); break; case 'undoPier': this.harbor.undoPier(); break; case 'gobuild': { const ok = this.harbor.allOk; if (this.harbor.goBuild() && ok) this.teach.did('open'); break; } case 'cargo': if (s.done >= 24) this.begin(CARGO); break;
      case 'crate': if (this.mission === CARGO && this.state === 'free' && !this.going) this.cargo.tap(+v); break;
      case 'convoy': if (s.done >= 24) this.begin(SHIPS, false, true); break; case 'strait': this.begin(STRAIT); break; case 'replay': this.replay(); break; case 'play': this.begin(+v,!!this.ck(+v)); break; case 'free': this.begin(+v || 5); break; case 'shop': this.shop(); break; case 'set': this.settings(); break; case 'ok': store(s); this.state==='pause'?this.pausePage():this.menu(); break; case 'home2': this.menu(); break; case 'saveAgain': await this.flush(); break;
      case 'askExit':
        if(this.leaving) this.hud.saveWarning('不存檔離開？'+ib('stay','cross','否')+ib(this.exitApp?'exitUnsaved':'leaveUnsaved','check','是'));
        break;
      case 'stay': this.saveProblem(true); break;
      case 'exitUnsaved': if (this.state === 'title' && this.leaving) this.exitApp?.(); break;
      case 'reloadSave': if (outdated()) location.reload(); break;
      case 'home': case 'leaveUnsaved': {
        const page = this.state, gen = this.gen;
        const saved = k === 'leaveUnsaved' || await this.flush() !== false;
        if (this.state !== page || this.gen !== gen || this.going) return;
        if (!saved) { this.saveProblem(true); return; }
        this.leaving = false; this.exitApp = undefined; this.hud.saveWarning?.('');
      } await this.thawed(); if (!isTown(this.mission)) this.sel = 0; this.returning=true; await this.title(parkLevel(this.mission) || this.mission===ROAD && this.save.rescue.best && !this.save.park.junior?7:this.mission===ROAD ? 6 : tunneling(this.mission) ? 5 : breaking(this.mission) ? 4 : isTown(this.mission) ? 2 : isPort(this.mission) ? 3 : -1); break; case 'retry':
        if(this.mission===TOWN && this.state==='result'){
          const {k,seed,day,wx,goal,p}=this.res.job;
          const replay=restoreJob({k,seed,day,wx,goal,p,daily:false,find:-1} as Job,s);
          if(replay)this.startJob(replay);
          break;
        }
        if (this.mission === STRAIT) s.port.daily = null; await this.begin(this.mission, false, this.harbor.convoy, this.breakDay); break; case 'next': if (this.mission === TOWN) this.title(2); else if (this.mission === STRAIT) this.title(3); else if (this.mission === 24) await this.begin(SHIPS, false, true); else { this.sel = nextOf(this.mission); await this.begin(this.sel,!!this.ck(this.sel)); } break;
      case 'back': if (performance.now() - this.pauseAt < 350) break; void this.flush(); if (this.state === 'pause') this.unpause(); else this.menu(); break; case 'q': s.q = v as any; this.onQuality?.(s.q); this.settings(); break; case 'eco': s.eco = v === 'true'; this.onEco?.(s.eco); this.settings(); break; case 'hap': s.hap = v === 'true'; try { if (s.hap) navigator.vibrate?.(20); } catch { /* */ } this.settings(); break; case 'vm': case 'vf': case 'vv': s.vol[k === 'vm' ? 'mus' : k === 'vf' ? 'fx' : 'voice'] = +v; this.snd.setVol(s.vol); this.settings(); break;
      case 'vol': { const m = Math.max(s.vol.fx, s.vol.mus), n = m < .05 ? 1 : m < .5 ? 0 : m < .9 ? .35 : .7; if (m >= .05 && !n) s.vol0 = { ...s.vol }; const z = s.vol0 ?? { mus: .7, fx: 1, voice: 1 }, zk = 1 / Math.max(.05, z.mus, z.fx); s.vol = m < .05 ? { mus: z.mus * zk, fx: z.fx * zk, voice: Math.min(1, z.voice * zk) } : { mus: s.vol.mus * n / m, fx: s.vol.fx * n / m, voice: s.vol.voice * n / m }; this.snd.setVol(s.vol); const b = document.querySelector('.lv'); if (b) b.innerHTML = this.volBar(); this.snd.play('ui'); break; }
      case 'buy': { const u = UP.find(q => q.k === v)!, l = s.up[u.k], c = u.c[l]; if (c && s.money >= c) { s.money -= c; s.up[u.k]++; this.level_(u.k, s.up[u.k]); this.snd.play('coin'); store(s); this.shop(); } else this.snd.play('creak', .5, 1.5); break; }
      case 'pause': this.pause(); break; case 'm': if (v !== this.active) this.teach.did('swap');
        else if (v === 'truck' && this.mission === VISIT) this.town.continueTrips(); this.hush(); this.once = null; this.active = v as Kind; this.camD = DIST[this.active]; this.userOrbit = 0; this.tut = ''; break; case 'horn': { this.snd.play('horn'); const a = this.m[this.active]; for (const w of this.crowd.people) if (Math.hypot(w.x - a.x, w.z - a.z) < 28) w.wave = 1.6; break; } case 'teach': if(this.park) this.park.replay(); else if(this.rescue) this.rescue.replay(); else if (this.tunnel) this.tunnel.replay(); else if (this.demolition) this.demolition.replay(); else if (this.mission === CARGO) this.cargo.replay(); else this.teach.again(); this.pauseAt = 0; this.ui('back', true); break; case 'send': this.teach.did('send'); this.mission === 6 ? this.hill.send() : this.sendTruck(); break; case 'valve': this.teach.did('valve'); this.closeValve(); break; case 'skip': if(this.state==='play' && this.park?.end) this.park.skip(); else if(this.state==='play' && this.rescue?.end) this.rescueDone(); else if(this.state==='play' && this.demolition?.finished) this.breakDone(); else if (this.film) this.film.t = this.film.T; else if (this.state === 'cine') this.openT = 15; break;
    }
  }
  actionsKey() { this.tut = ''; }
  back() { if (this.state === 'play' || this.state === 'free') { this.pause(); return true; } if (this.state === 'pause') { this.ui('back', true); return true; } if (this.state === 'title') { if (this.hud.scr?.classList.contains('replay')) { this.menu(); return true; } if (this.hud.scr?.classList.contains('menu')) return false; this.menu(); return true; } if (this.state === 'result' || this.state === 'fail') void this.ui('home', true); else this.title(); return true; }
  /** 主線和小鎮各有一格進度，互不覆蓋 */
  ck(mi: number) { const s = this.save, latest = isTown(mi) ? s.tc : isPort(mi) ? s.pc : s.cp;
    const c=latest?.m===mi ? latest : s.other?.[mi]; if (c && mi === TOWN) {
      const j = s.job;
      if (!j || c.m !== TOWN || !Number.isInteger(c.stage)) return null;
      const step = stepsOf(j)[c.stage];
      if (!step) return null;
      if (c.jobId !== undefined && c.jobId !== jobId(j)) return null;
      if (j.k === 'own' ? !validPlan(j.p) : !bldOf(j.k) || j.p !== undefined) return null;
      const restored = restoreJob(j, s);
      if (!restored || !Array.isArray(c.extra) || !c.extra.every(Number.isFinite) ||
          ![c.t,c.fuel,c.cost,c.acc].every(Number.isFinite) || typeof c.soil !== 'string') return null;
      const [n, found] = c.extra;
      if (step.t === 'pile') {
        if (c.extra.length !== 1 || !Number.isInteger(n) || n < 0 || n > step.ps.length) return null;
        const p = c.piles;
        if (p !== undefined && (!Array.isArray(p) || p.length !== n || new Set(p).size !== n ||
            !p.every(i => Number.isInteger(i) && i >= 0 && i < step.ps.length))) return null;
      } else {
        if (c.piles !== undefined || c.extra.length !== 2 || (found !== 0 && found !== 1)) return null;
        const count = step.t === 'lift' ? bldOf(j.k)?.parts?.length ?? 0 : 0;
        if (!Number.isInteger(n) || n < 0 || n > count) return null;
      }
      if (step.t === 'dig' || step.t === 'level') {
        try {
          const a = atob(c.soil);
          let cells = 0;
          for (let i = 0; i < a.length;) {
            const word = a.charCodeAt(i) | (a.charCodeAt(i + 1) << 8);
            i += word & 32768 ? 2 : 3;
            cells += word & 32768 ? word & 32767 : 1;
            if (i > a.length || cells > this.base.length) return null;
          }
        } catch { return null; }
      } else if (c.soil) return null;
      if (step.t === 'pour') {
        const blocks = (half: number) => Math.ceil((Math.round(half * 8) + 1) / 4);
        const length = blocks(step.hx) * blocks(step.hz) + 1;
        if (c.concrete === undefined && c.jobId === undefined) {
          c.concrete = Array(length).fill(0); c.t = 0; c.fuel = 1;
        }
        if (!Array.isArray(c.concrete) || c.concrete.length !== length || !c.concrete.every(Number.isFinite)) return null;
      } else if (c.concrete !== undefined) return null;
      Object.assign(j, restored); c.jobId = jobId(j);
    }
    return c?.m === mi ? c : null; }
  setCp(mi: number, c: Check | null) {
    if (isFree(mi) || mi >= SHIPS) return;
    const s=this.save;
    if (isTown(mi)) { s.tc=c; return; }
    // 最新一關維持舊版欄位，切換時才收起前一關，地形不重複存兩份。
    const key=isPort(mi)?'pc':'cp', prev=s[key];
    if(s.other) delete s.other[mi];
    if(!c && prev?.m!==mi) return;
    if(prev && prev.m!==mi) (s.other??={})[prev.m]=prev;
    s[key]=c;
    if(!c && s.other) {
      const q=Object.values(s.other).find(v=>isPort(v.m)===isPort(mi));
      if(q){s[key]=q;delete s.other[q.m];}
    }
  }
  checkpoint() { if (parkLevel(this.mission) || this.mission===ROAD || tunneling(this.mission) || breaking(this.mission)) return; if (this.loading || this.won || this.state !== 'play' || isFree(this.mission)) return; /* 完工領過錢就不再存續玩點，不然鎖屏回來會再領一次 */ this.setCp(this.mission, { jobId: this.mission === TOWN && this.save.job ? jobId(this.save.job) : undefined, m: this.mission, stage: this.stage, t: this.time, fuel: this.fuel, cost: this.cost, acc: this.acc, q: +this.quality.toFixed(3), p0: this.base0, loads: this.loads, piles: this.active === 'piler' ? (this.m.piler.piles as Pile[]).flatMap((p, i) => (p.done ? [i] : [])) : undefined, soil: this.mission <= 2 || this.mission === 4 || this.mission === 9 || this.mission === 6 || this.mission === PORT || this.mission === TOWN && ['dig', 'level'].includes(this.town.step?.t ?? '') ? packSoil(this.ter.soil, this.base) : '', concrete: this.mission === 7 || this.mission === TOWN ? this.concrete?.save() : undefined, extra: this.mission === 4 ? [this.flood,this.surge] : this.mission >= 6 ? this.site.extra() : this.mission === 1 && this.stage && this.concrete ? this.concrete.save() : [this.placed] }); return store(this.save); }
  /** 進度條從哪裡開始算（重新載入時不能拿做到一半的地形當起點） */
  private get base0() { return this.mission === 2 ? this.p0 : this.mission === TOWN ? this.town.p0 : -1; }
  private saving?: Promise<boolean>;
  private leaving = false;
  private exitApp?: () => void;
  async nativeBack(exit: () => void) {
    if (this.back()) return;
    const gen = this.gen;
    const ok = await this.flush();
    if (this.state !== 'title' || this.gen !== gen || this.going || this.frozen) return;
    if (ok) exit();
    else { this.exitApp = exit; this.saveProblem(true); }
  }
  saveProblem(leaving: boolean) {
    this.leaving ||= leaving;
    const stale = outdated();
    const retry = stale ? ib('reloadSave', 'retry', '重載較新存檔') : ib('saveAgain', 'retry', '重試儲存');
    const exit = this.leaving ? ib('askExit','home','不存檔離開') : '';
    this.hud.saveWarning?.((stale ? '有新存檔，重載' : '未儲存，重試') + retry + exit);
  }
  async flush() {
    const write = this.saving = (this.state === 'play' ? this.checkpoint() : undefined) ?? store(this.save);
    const ok = await write;
    if (write === this.saving) {
      if (ok) { this.leaving = false; this.exitApp = undefined; this.hud.saveWarning?.(''); }
      else this.saveProblem(false);
    }
    return ok;
  }

  // ───────── 任務 1 ─────────
  sendTruck() { const T = this.m.truck; if (T.path || T.auto) return; T.auto = true; T.follow(TRUCK_OUT, true); this.snd.play('horn', .7); this.npcT = 0; }
  pipeBurst(p: Vector3) { if (this.burst || this.valve || this.mission !== 1) return; this.say('pipe', true); this.burst = new Vector3(PIPE.x, PIPE.y, p.z); this.acc++; this.cost += 8000; this.shake = .5; this.snd.play('burst'); this.hud.toast('valve', '', true, 2200); this.water.pitY = -1.9; }
  closeValve() { if (!this.burst) return; this.valve = true; this.burst = null; this.snd.play('clank', 1, 1.6); this.hud.toast('coin', '−$8,000', true); }
  toPour() { this.prog = 0; const P = this.m.pump, T = this.m.truck; this.stage = 1; this.setDesign(null); if (this.isOn('truck') && !T.path) this.sendTruck(); this.show('pump', true); P.place(9.6, -3.4, -.0); P.nozzle.set(0, 3, PIT.cz); this.concrete = new Concrete(this.ter, PIT.cx - PIT.hx - 1.6, PIT.cz - PIT.hz - 1.6, PIT.hx * 2 + 3.2, PIT.hz * 2 + 3.2, -.42); P.concrete = this.concrete; P.rate = 2.5; this.active = 'pump'; this.camD = 15; this.userOrbit = 0; this.water.pitY = -9; this.burst = null; this.m.excavator.place(9, -18, -.5); this.m.excavator.resetArm(); this.tut = ''; }
  // ───────── 任務 2 ─────────
  toLevel() { this.nearHole=false; this.travel=this.assisting=false; this.haul.reset(); this.stage = 1; this.show('truck', false); this.show('dozer', true); this.m.dozer.place(0, -25.5, 0); this.m.dozer.reset(); this.active = 'dozer'; this.p0 = -1; this.camD = 12; this.setDesign(DESIGN_ROAD); this.tut = ''; this.userOrbit = 0; }
  async reload(keep = false) { const n = this.gen; this.m.truck.auto = true; await this.hud.fade(true); await this.thawed(); if (this.gen !== n) return;
    if (this.state === 'pause') { this.hud.fade(false); this.later(.01, () => { if (this.gen === n) void this.reload(keep); }); return; }
    const T = this.m.truck, full = keep && T.vol > T.cap * .5; if (!full) T.setFill(0); T.dumpWanted = false; T.tilt = 0; T.place(full ? 9 : 21.4, LOAD.z, -Math.PI / 2); this.haul.reset(); T.auto = false; this.userOrbit = 0; this.camSnap(); this.hud.fade(false); }
  // ───────── 進度 ─────────
  /** 格子藍圖的完成度：每一格挖夠、堆夠都算 */
  measureMap(d: Design) { const s = this.ter.soil, { n, m, c, h } = d.map!; let N = 0, ok = 0, cut = 0, cn = 0, fill = 0, fn = 0, over = 0; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const y = h[j * n + i]; if (Number.isNaN(y)) continue; for (const a of [.2, .5, .8]) for (const b of [.2, .5, .8]) { const e = s.height(d.cx - d.hx + (i + a) * c, d.cz - d.hz + (j + b) * c) - y; N++; let q: number; if (y < 0) { q = clamp(1 - (e - d.tol) / Math.max(.3, -y)); cut += q; cn++; if (e < -.45) over++; } else { q = clamp(1 + (e + d.tol) / Math.max(.3, y)); fill += q; fn++; } ok += q; } } return { p: ok / Math.max(1, N), over: over / Math.max(1, N), n: N, cut: cn ? cut / cn : 1, fill: fn ? fill / fn : 1 }; }
  /** K：差這麼多公尺算 0 分。要比最深的地方還深，不然深處挖了也不會動 */
  measure(d: Design, mode: 'cut' | 'level' | 'fill', H = this.ter.soil.h, K = mode === 'fill' ? 2.2 : 1.6) { const s = this.ter.soil; let n = 0, ok = 0, over = 0; const i0 = Math.ceil((d.cx - d.hx - s.ox) / s.cell), i1 = Math.floor((d.cx + d.hx - s.ox) / s.cell), j0 = Math.ceil((d.cz - d.hz - s.oz) / s.cell), j1 = Math.floor((d.cz + d.hz - s.oz) / s.cell); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const h = H[j * s.S + i], y = designY(d, s.oz + j * s.cell); n++; const e = h - y; if (mode === 'cut') { ok += clamp(1 - (e - d.tol) / K); if (e < -d.tol * (d.s ? 4 : 2.2)) over++; } else if (mode === 'fill') ok += clamp(1 + (e + d.tol) / K); else { ok += Math.abs(e) <= d.tol ? 1 : 0; } } return { p: ok / n, over: over / n, n }; }
  lowest() { const s = this.ter.soil; let lo = 9, lx = 0; for (let x = BREACH.x0; x <= BREACH.x1; x += .25) { let c = -9; for (let z = .6; z <= 4.4; z += .25) c = Math.max(c, s.height(x, z)); if (c < lo) { lo = c; lx = x; } } return { y: lo, x: lx }; }

  complete() {
    if (this.won) return; this.won = true; this.snap(); const mi = this.mission, J = mi === TOWN ? this.town.job! : null, M = J ? { name: nameOf(J), pay: J.pay, par: J.par } : MIS[mi - 1]; this.snd.play('win'); this.cheer(16); const time = this.time <= M.par ? 1 : 0, safe = this.acc === 0 ? 1 : 0, good = this.quality >= .85 ? 1 : 0; const fuelC = Math.round((1 - this.fuel) * 24000 / 100) * 100, bonus = Math.round((time * .18 + safe * .15 + good * .15) * M.pay / 100) * 100, tot = Math.max(5000, M.pay + bonus - fuelC - this.cost); if (!Number.isFinite(tot)) { this.won = false; this.fail('工程資料異常','warn'); return; } const goal = J && this.town.goalMet(J) ? 1 : 0; this.res = { first: !J && this.save.done < mi, time, safe, good, fuelC, bonus, tot, mi, name: M.name, pay: M.pay, goal, job: J, t: this.time }; const s = this.save; s.money += tot; if (mi === STRAIT) { const P = s.port, n = time + safe + good, d = this.harbor.day; /* 記在開工那一天：跨過午夜才完工，不能把今天的新題目也算做完 */ P.daily = null; if (P.last < d) { P.bridges++; P.last = d; P.stars = n; } else if (P.last === d) P.stars = Math.max(P.stars, n); } else if (J) { if (goal) { const x = Math.round(M.pay * .3 / 100) * 100; s.money += x; this.res.bonus += x; this.res.tot += x; } if (J.daily) { s.day.stars = { [J.day]: Math.max(s.day.stars[J.day] ?? 0, time + safe + good + goal) }; } const b = s.rec[J.k]; this.res.best = J.k !== 'own' && (!b || this.time < b); if (this.res.best) s.rec[J.k] = Math.round(this.time); this.res.old = b; Object.assign(this.res, this.town.finish()); } else { s.done = Math.max(s.done, mi); s.stars[mi - 1] = Math.max(s.stars[mi - 1], time + safe + good); } this.setCp(mi, null); void this.flush(); this.hud.play(false); this.inp.clear(); this.later(.9, () => { if (this.mission === mi && this.won && this.state === 'play') { if (mi === 24) this.result(); else this.playFilm(); } });
  }
  res: any = null;
  snap() { const s = this.ter.soil, h = new Int16Array(129 * 129); for (let j = 0; j < 129; j++) for (let i = 0; i < 129; i++) h[j * 129 + i] = s.h[j * 2 * s.S + i * 2] * 500; const m = (['excavator', 'truck', 'dozer', 'crane', 'piler'] as Kind[]).filter(k => this.isOn(k)).map(k => { const q = this.m[k]; return { k, x: q.x, z: q.z, yaw: q.yaw, q: [...(q.q ?? [q.tilt ?? 0])] }; }); this.snaps.push({ h, m }); if (this.snaps.length > 60) this.snaps = this.snaps.filter((_, i) => i % 2 === 0 || i === this.snaps.length - 1); }
  /** 縮時：重播整段施工的地形快照，再長出完工的結構 */
  playFilm() { const mi = this.mission; this.resT = 0; this.state = 'cine'; this.hud.play(false); this.hud.gauge(null); this.fx.clear(); this.setDesign(null); this.hud.cine(mi === TOWN ? this.town.title() : ['橋台完工', '道路完工', '橋面完工', '堤防守住了', '', '邊坡穩固', '地基完工', '房子蓋好了', '水退了'][mi - 1] ?? ({ 21: '航道通了', 22: '碼頭完工', 23: '大橋通車', 26: '大橋通車' } as Record<number, string>)[mi]); const H = mi >= 6; this.snd.music(mi === TOWN ? 'town' : 'calm'); const to = new Float32Array(257 * 257), s = this.ter.soil, L = isPort(mi) ? mi === PORT ? 22 : mi : mi === TOWN ? TOWN : H ? [7, 8, 8, 10][mi - 6] : mi === 4 ? 5 : mi + 1; for (let j = 0; j < 257; j++) for (let i = 0; i < 257; i++) to[j * 257 + i] = baseHeight(s.ox + i * .25, s.oz + j * .25, L); this.film = { k: mi, t: 0, T: isPort(mi) ? this.harbor.filmT(mi) : mi === 4 ? 9 : mi === 8 ? 14 : 11, to, from: s.h.slice() }; this.ghost.setEnabled(false); this.burst = null; for (const p of this.crowd.people) p.v = 0; if (mi === 3) for (const g of this.girders) { g.mesh.position.set(g.tx, g.ty, g.tz); g.mesh.rotationQuaternion = Quaternion.Identity(); } if (H) this.site.film(mi); this.scn.clearProps(); }
  film_(dt: number) {
    const f = this.film!; f.t += dt * Math.max(1, f.T/1.8); const t = clamp(f.t / f.T), a = isPort(f.k) ? 1 : clamp(t / .42), n = this.snaps.length; if (t < 1 || f.t < f.T + dt * 2) {
      if (a < 1 && n > 1) { const k = a * (n - 1), i = Math.min(n - 2, k | 0), u = k - i, A = this.snaps[i], B = this.snaps[i + 1]; this.ter.morph(k => { const x = k % 257, j = (k / 257) | 0, p = (j >> 1) * 129 + (x >> 1), q = p + (x & 1 ? 1 : 0) + (j & 1 ? 129 : 0); return lerp((A.h[p] + A.h[q]) / 1000, (B.h[p] + B.h[q]) / 1000, u); }); for (const m of A.m) { const b = B.m.find(z => z.k === m.k); if (!b) continue; const q = this.m[m.k]; q.x = lerp(m.x, b.x, u); q.z = lerp(m.z, b.z, u); q.yaw = m.yaw + wrapPi(b.yaw - m.yaw) * u; q.settle(1); if (q.q) { q.q = m.q.map((v: number, e: number) => (e === 0 ? v + wrapPi(b.q[e] - v) * u : lerp(v, b.q[e], u))); m.k === 'excavator' ? (q as any).pose() : (q as any).poseArm?.(); } if (q.track) { q.track.off[0] += .1; q.track.update(); } } }
      else { const u = isPort(f.k) ? 1 : smooth(.44, .8, t); if (u < 1 || !this.filmDone) { this.ter.morph(k => lerp(f.from[k], f.to[k], u), true); this.filmDone = u >= 1; } if (this.concrete && u > .5) { this.concrete.dispose(); this.concrete = null; } if (this.mission === 1) this.show('pump', false); if (f.k < 4) this.str.play(f.k, clamp((t - .42) / .52)); if (f.k === 2 || f.k === 1 || f.k === 6) this.show('truck', false); }
      if (f.k >= 6) this.site.filmStep(f.k, t, a);
    }
    if (!isPort(f.k)) this.sky.az = 2.35 + (t - .5) * 1.5; if (!isPort(f.k)) this.sky.el = f.k === 4 || f.k === 9 || this.sky.name === 'storm' ? 1 : .35 + .75 * Math.sin(t * Math.PI); this.sky.orient(); if (Math.random() < .2 && a < 1) this.snd.play(['scrape', 'clank', 'pour'][(Math.random() * 3) | 0], .25, 1.5);
    if (isPort(f.k)) { this.harbor.update(dt); this.harbor.filmCam(f.k, t, this.cEye, this.cLook); if (f.t >= f.T) { this.film = null; this.filmDone = false; this.result(); } return; }
    const hc: any = f.k >= 6 ? (this.site as Hillside).filmCam(f.k) : null, c = hc ? new Vector3(hc.x, hc.y, hc.z) : f.k === 4 ? new Vector3(-17, 1, 1) : f.k === 3 ? new Vector3(0, 1.5, 11) : f.k === 2 ? new Vector3(0, 1, -9) : new Vector3(0, .8, 0), ang = f.k === 1 ? lerp(-2.35, -.62, smooth(.12, .62, t)) + t * .12 : -2.5 + t * 1.15 + (f.k === 4 ? .3 : hc?.a ?? 0), r = hc ? hc.r : f.k === 3 ? 27 : f.k === 2 ? 23 : f.k === 1 ? lerp(17, 13.5, smooth(.4, .8, t)) : 17; this.cEye.set(c.x + Math.sin(ang) * r, c.y + r * .42, c.z + Math.cos(ang) * r); const gy = this.ter.groundAt(this.cEye.x, this.cEye.z) + 1.5; this.cEye.y = Math.max(this.cEye.y, gy); this.cLook.copyFrom(c); if (f.t >= f.T) { this.film = null; this.filmDone = false; this.result(); }
  }
  filmDone = false;
  result() { if (this.res.job) { this.townResult(); return; } const r = this.res, next=r.mi===24?'燈塔值班':r.mi===STRAIT?'海峽港':MIS[nextOf(r.mi)-1]?.name; this.state = 'result'; this.hud.cine(null); this.snd.play('coin'); this.hud.screen(`<div class="scr menu rs"><div class="card">
      <div class="stars">${star(r.time, 'clock', '準時')}${star(r.safe, 'shield', '零事故')}${star(r.good, r.mi === 23 || r.mi === STRAIT ? 'pier' : 'gem', '高品質')}</div><div class="row">${go('next',next?'下一關 '+next:'下一關')}${ib('retry','retry','再玩一次')}${ib('home','home','回首頁')}</div></div></div>`); }
  breakScore(stars: number) {
    const d = this.demolition!, p = this.save.demolition, day = d.run.day;
    if (this.state !== 'play') return;
    this.hideGuide();
    if (day) {
      delete p.daily;
      p.album=(p.album ?? 0) | (1 << (day%7));
      if (day > p.last) { p.groves++; p.stars = stars; p.last = day; }
      else if (day === p.last) p.stars = Math.max(p.stars, stars);
    } else if (d.tower) {
      delete p.stack; if (!p.park) p.groves++;
      p.park = Math.max(p.park, stars);
    } else { delete p.wall; p.mural = Math.max(p.mural, stars); }
    void this.flush();
  }
  breakDone() {
    this.hud.cine(null);
    const d = this.demolition!, next = !d.run.day && !d.tower;
    this.state = 'result'; this.inp.clear(); this.hud.drop(); this.hud.play(false);
    this.snd.play('win');
    this.hud.screen(`<div class="scr menu rs"><div class="card">
      <div class="stars">${star(1,'ball','完工')}${star(+(!d.run.faults && !d.run.aids),'shield','獨力安全拆除')}${star(+(d.run.clean >= .7*d.run.swings),'gem','精準')}</div>
      <div class="row">${next ? go('break:29','拆煙囪') : d.tower ? go('bore:30','穿山隧道','tunnel') : go('home','回首頁','home')}${ib('retry','retry','再玩一次')}${next||d.tower?ib('home','home','回首頁'):''}</div></div></div>`);
  }
  cargoDone() {
    this.state = 'result'; this.inp.clear(); this.hud.drop(); this.hud.play(false);
    this.snd.play('win'); void this.flush();
    this.hud.screen(`<div class="scr menu rs"><div class="card"><div class="stars">${star(1,'box','貨櫃歸位 3/3')}</div><div class="row">${go('break:28','拆除大隊','ball')}${ib('home','home','回港口')}${ib('cargo', 'retry', '再玩一次')}</div></div></div>`);
  }
  convoyDone() {
    this.state = 'result'; this.coach.reset(); this.inp.clear(); this.hud.drop(); this.hud.play(false);
    this.snd.play('win'); this.flush();
    this.hud.screen(`<div class="scr menu rs"><div class="card"><div class="stars">${star(1,'ship','燈塔值班 5/5')}</div><div class="row">${go('cargo', '貨櫃歸位')}${ib('convoy', 'retry', '再值班')}${ib('home','home','回港口')}</div></div></div>`);
  }
  resT = 0;
  private townResult() { this.resT = 0; this.say('done' + (1 + this.save.town.length % 3));
    const r = this.res; this.state = 'result'; this.hud.cine(null); this.snd.play('coin'); if (r.up) this.snd.play('win');
    this.hud.screen(`<div class="scr menu rs"><div class="card">
      <div class="stars">${star(r.time, 'clock', '準時')}${star(r.safe, 'shield', '零事故')}${star(r.good, 'gem', '高品質')}${star(r.goal, goalOf(r.job)[0], '挑戰')}</div><div class="row">${go('extra','再接一個')}${ib('retry','retry','再玩一次')}${ib('home','home','回首頁')}</div></div></div>`);
  }
  private opening() { return this.solo(() => this.opening_()); }
  private async opening_() { const h = this.mission === 9; await this.hud.fade(true); await this.thawed(); this.hud.screen(null); await this.setup(h ? 10 : 5); await this.thawed(); if (h) this.hill.startOpening(); this.state = 'cine'; this.hud.play(false); this.hud.gauge(null); this.hud.cine(h ? '山坡上的家' : '溪口新橋'); this.snd.music('calm'); this.openT = 0; this.hud.fade(false); }
  openT = -1;

  // ───────── 輸入 → 機具 ─────────
  /** createPickingRay 自己會除以縮放倍率，要給 CSS 座標 */ ray(x: number, y: number) { return this.scene.createPickingRay(x, y, Matrix.Identity(), this.cam); }
  /** 雙搖桿模式。泵車沒有搖桿，照樣用拖的；打樁機照樣可以點樁位 */
  get stickMode() { return this.real && this.active !== 'pump' && this.active !== 'piler'; }
  marker?: Marker;
  private hideGuide() {
    this.marker=undefined;
    this.hud.tag(null);
  }
  target?: Vector3;
  private action='';
  private travel=false;
  get pouring(){return this.running==='pour' || this.active==='port' && this.harbor.engaged;}
  private running='';
  private orderId=-1;
  private glance=0;
  private bell=0;
  private best=Infinity;
  private stalled=0;
  private lastLeg='';
  private lastStick=-1;
  private releaseAt=-1;
  assisting=false;
  get toMarker(){return this.travel || this.assisting;}
  get driving() { return !!this.park?.travel || !!this.rescue?.travel || this.active==='truck'||this.active==='dozer'||this.active==='port' && this.mission===22 && !!this.stage; }
  private atTarget(x:number,y:number) {
    const r=this.save.precise?30:52;
    return hitsMarker(this.marker,x,y,r) ||
      !!this.target && touches(this.screen(this.target),x,y,r);
  }
  private takeOver() {
    if(this.coach.on) this.coach.stop();
    if(this.assisting) this.stalled=0;
    this.assisting=false;
  }
  private tapGoal(x:number,y:number) {
    if (!this.atTarget(x,y)) return;
    if (this.driving && !this.nearHole) { this.teach.input(); this.takeOver(); this.travel=true; this.buzz(9); }
    else this.work();
  }
  /** 目標本身和情境鍵共用指令。只排這一次，完成後等下一次觸碰。 */
  private work() {
    if(this.frozen || this.won || this.state!=='play' && this.state!=='free') return;
    const k=this.active, m=this.m;
    this.intro=0; this.teach.input(); this.takeOver(); this.buzz(12); this.snd.play('ui',.5);
    if(this.burst) { this.closeValve(); this.teach.did('valve'); return; }
    if(k==='truck' && this.nearHole) { m.truck.dumpWanted=true; return; }
    if(k==='piler') {
      if(m.piler.stage==='drive') m.piler.one=true;
      else if(m.piler.stage==='walk') this.toPile(m.piler.next());
    }
    if(k==='pump') this.running='pour';
    if(k==='port' && this.hk) this.harbor.startAction();
    if(k==='excavator' && this.state==='free' && this.target) {
      if(this.full) { m.excavator.forceDump=true; this.teach.btn=true; }
      else if(this.hk==='hole') { this.once={x:this.target.x,z:this.target.z,y:this.target.y,dump:false,dumpY:0}; this.onceT=0; }
    }
    if(k==='excavator' && this.guided && this.full && !this.once?.dump) { this.bring(); return; }
    if(k==='excavator' && this.guided && !this.once && !this.full && !this.busyArm(k)) {
      this.gT=null;
      const q=this.order(0);
      if(q){ this.once=q; this.onceT=0; }
    }
    if(k==='crane' && this.state==='play') {
      const q=this.coach.lift();
      if(q) this.onceC={...q,k:+!!m.crane.load_+','+this.placed,hit:true,t:0,at:performance.now()};
    }
  }
  /** 將螢幕方向轉成世界方向，再交給車輛的油門和轉向。循跡時由 Haul 決定轉彎、倒車及煞車。 */
  private helpDrive() {
    if(!this.hk || this.stalled<10 || this.save.precise || this.assisting || this.teach.blocked || this.stalled<this.teach.delay(this.hk)) return;
    this.assisting=true; this.teach.assisted();
  }
  private travelControl(dt:number,c:Ctl,x:number,y:number) {
    const road=this.mission===2, m=this.m[this.active], point=this.target;
    const strength=Math.min(1,Math.hypot(x,y)), stick=this.inp.left;
    if(stick && stick.t!==this.lastStick) {
      this.lastStick=stick.t; this.takeOver(); this.travel=false;
    }
    if(!this.haul.loading && !this.nearHole) this.releaseAt=-1;
    const manual=strength>.07 && stick?.t!==this.releaseAt;
    if(manual && !this.assisting) this.travel=false;
    const dir=this.camYaw()+Math.atan2(x,y);
    const dist=point ? Math.hypot(point.x-m.x,point.z-m.z) : Infinity;
    const ref=road && !this.stage && m.vol>m.cap*.5? m.rearWorld():m;
    const angle=point ? Math.atan2(point.x-ref.x,point.z-ref.z) : dir;
    const stopped=this.nearHole || this.mission===VISIT && this.town.parking;
    if(!stopped && point && !this.travel) this.helpDrive();
    // 倒車時終點會在鏡頭背後。玩家推向邊緣箭頭也算對準，油門仍由手指控制。
    const mark=this.marker, pos=manual && mark ? this.screen(this.a4.set(m.x,m.y,m.z)) : null;
    const aligned=mark && pos && Math.abs(wrapPi(Math.atan2(x,y)-Math.atan2(mark.x-pos.x,pos.y-mark.y)))<.6;
    const follow=this.travel || this.assisting || manual && !this.save.precise && (aligned || Math.abs(wrapPi(dir-angle))<1.15 || road && !this.stage && ref!==m && dist<6);
    const power=this.assisting ? this.stalled>10?1:.62 : this.travel?1:manual?strength:0;
    const guided=follow && (road || this.gigs.here && this.active==='truck');
    const a=wrapPi((follow?angle:dir)-m.yaw), rev=Math.abs(a)>1.72;
    const turn=wrapPi(a+(rev?Math.PI:0));
    c.drive=power*(guided ? this.haul.rev && road?-1:1 : (rev?-1:1)*clamp(1.3-Math.abs(turn)*.65,.3,1));
    c.steer=guided || !power ? 0 : clamp(turn*2,-1,1)*(rev && this.active==='truck'?-1:1);
    if(follow && point && this.mission===TOWN && this.active==='dozer') {
      const back=this.hk==='pull', sign=back?-1:1;
      const heading=Math.atan2((point.x-m.x)*sign,Math.max(3,Math.abs(point.z-m.z)*.45));
      c.steer=clamp(wrapPi(heading-m.yaw)*2.5,-1,1);
      c.drive=sign*power;
    }
    if(road) this.haul.update(dt,follow ? c : null);
    else if(guided) this.gigs.steer(c,dt);
    if(stopped || !power && !m.auto || road && this.haul.loading) {
      if(!this.haul.loading || !road) c.drive=c.steer=0;
      m.v=0;
      if(stopped || this.haul.loading) { this.travel=false; this.releaseAt=stick?.t??-1; }
    }
    if(dist<2 && this.mission===VISIT) this.travel=false;
  }
  canPoint(x: number, y: number) { if (this.state !== 'play' && this.state !== 'free') return false; if (this.atTarget(x,y)) return true; if (this.active === 'port') return this.harbor.points; if (this.stickMode) return false; if (this.active === 'truck' || this.active === 'dozer') return false; if (this.active === 'piler' && this.m.piler.stage !== 'walk') return this.m.piler.stage === 'drive'; const r = this.ray(x, y), p = this.ter.ray(r.origin, r.direction); if (!p) return false; const m = this.m[this.active]; const d = Math.hypot(p.x - m.x, p.z - m.z); return this.active === 'excavator' ? d < (this.m.excavator.walk ? 26 : 13) && d > 1.5 : d < 34; }
  /** 手指 → 挖土機目標（點到車斗就倒進車斗） */
  /** 手指按著沒動時記住指的是哪裡：鏡頭會跟著斗轉，不記住的話手指下的地面一直換，怪手就追著跑掉 */
  private grip: { px: number; py: number; truck: boolean; f: number | null; p: Vector3 | null } | null = null;
  digTarget(px: number, py: number): DigTarget | null {
    const T = this.m.truck, E = this.m.excavator, can = this.isOn('truck') && !T.path && T.tilt < .05; let H = this.grip; if (H && (Math.hypot(px - H.px, py - H.py) > 10 || H.truck !== can)) H = this.grip = null;
    if (H?.f != null) { const c = T.bedCenter(); return { x: c.x + Math.sin(T.yaw) * H.f, y: c.y + .9, z: c.z + Math.cos(T.yaw) * H.f, dump: true, dumpY: T.bedTop() - .1 }; }
    const r = this.ray(px, py); if (can && !H) { const c = T.bedCenter(); const o = r.origin, d = r.direction, top = c.y + .9, t = (top - o.y) / d.y; if (t > 0) { const x = o.x + d.x * t, z = o.z + d.z * t, s = Math.sin(T.yaw), q = Math.cos(T.yaw), dx = x - c.x, dz = z - c.z, f = dx * s + dz * q, a = dx * q - dz * s; if (Math.abs(f) < 3.1 && Math.abs(a) < 1.9) { const fc = clamp(f, -1.6, 1.6); this.grip = { px, py, truck: can, f: fc, p: null }; return { x: c.x + s * fc, y: top, z: c.z + q * fc, dump: true, dumpY: T.bedTop() - .1 }; } } }
    const p = H?.p?.clone() ?? this.ter.ray(r.origin, r.direction); if (!p) return this.lastPointer; if (!H) this.grip = { px, py, truck: can, f: null, p: p.clone() }; let dump = false; const d = this.soilP.design; if (this.mission === 4 && d && Math.abs(p.x - d.cx) < d.hx + .6 && Math.abs(p.z - d.cz) < d.hz + .9) { dump = true; p.x = clamp(p.x, d.cx - d.hx + .5, d.cx + d.hx - .5); p.z = clamp(p.z, d.cz - .5, d.cz + .5); } if ((this.mission === 9 || this.mission === 10 || this.mission === 5) && (E.fill > E.cap * .5 || !!this.lastPointer?.dump && E.fill > .02) && (this.mission !== 9 || Math.abs(p.x - DESIGN_DITCH.cx) > DESIGN_DITCH.hx + .5 || Math.abs(p.z - DESIGN_DITCH.cz) > DESIGN_DITCH.hz + .4)) dump = true; if (this.mission === TOWN && this.town.dumpAt(p.x, p.z) || this.mission === VISIT && (E.fill > E.cap * .5 || !!this.lastPointer?.dump && E.fill > .02)) dump = true; return { x: p.x, y: p.y, z: p.z, dump, dumpY: p.y + (dump ? .5 : .4) };
  }
  /** 這一關挖哪裡、倒哪裡是固定的（自由工地不算） */
  get guided() { const m = this.mission; return this.active === 'excavator' && this.state === 'play' && !this.trim && (m === 1 && !this.stage || m === 4 || m === 6 || m === 9 || m === TOWN && this.town.step?.t === 'dig'); }
  private get full() { const E = this.m.excavator; return E.loaded || E.phase === 'dump' && E.fill > .01; }
  /** 點的地方還有東西可挖 */
  private useful(x: number, z: number) {
    const d = this.soilP.design, s = this.ter.soil; if (this.mission === 4) { const q = this.coach.spot(); return !q || Math.hypot(q[0] - x, q[1] - z) < 3.2; } if (!d) return true; if (d.map) return designAt(d, x, z) !== null; if (Math.abs(x - d.cx) > d.hx + .8 || Math.abs(z - d.cz) > d.hz + .8) return false;
    for (const [a, b] of [[0, 0], [.7, 0], [-.7, 0], [0, .7], [0, -.7]]) { const u = clamp(x + a, d.cx - d.hx, d.cx + d.hx), v = clamp(z + b, d.cz - d.hz, d.cz + d.hz); if (s.height(u, v) - designY(d, v) > .16) return true; } return false;
  }
  /** 亂點也算數：空斗點到沒用的地方就去挖最該挖的，滿斗就去該倒的地方。同一個指令做完才換下一個，連點不會改來改去 */
  private gId = ''; private gAt = 0; private gOn = false; private gIdle = 0; private gAge = 0; private gT: DigTarget | null = null;
  private order(dt: number): DigTarget | null { const full = this.full; this.gAge += dt; if (!this.gT || this.gT.dump !== full || this.gAge > 6) { this.gAge = 0; const q = full ? null : this.mission===TOWN && this.aimF===false && this.hk==='dig' ? [this.aimV.x,this.aimV.z] : this.coach.spot(); this.gT = full ? this.coach.dump() : q && { x: q[0], y: 0, z: q[1], dump: false, dumpY: 0 }; } return this.gT; }
  /** 點對地方了沒：該挖的時候點在挖區，該倒的時候點在倒的地方 */
  private right(T: DigTarget) { if (this.full) return T.dump || !this.coach.dump(); /* 卡車還沒回來，點哪裡都不算錯 */ if (T.dump) return this.m.excavator.fill > .05; const d = this.soilP.design; if (this.mission === 4) { const q = this.coach.spot(); return !q || Math.hypot(q[0] - T.x, q[1] - T.z) < 5; } if (!d) return true; if (d.map) { const y = designAt(d, T.x, T.z); return y !== null && y < 0; } return Math.abs(T.x - d.cx) < d.hx + .8 && Math.abs(T.z - d.cz) < d.hz + .8; }
  /** 點錯了：紅圈，手指重新示範 */
  private bad = false; private miss(k: string) { this.bad = true; this.teach.wrong(k); }
  /** 這一下按錯、而且這個動作還沒學會：不替他改成對的，也不打斷正在做的 */
  private deny = -1; private rT = -1;
  /** 點在手指上、或點在該點的東西旁邊，都算點對：鏡頭還在轉、點到卡車的車頭或側板，不能說他錯 */
  private hx = 0; private hy = 0; private hT = -9; private onHand(x: number, y: number) { return this.clock - this.hT < .3 && this.clock >= this.hT && Math.hypot(x - this.hx, y - this.hy) < 52; }
  private aimV = new Vector3(); private aimF: boolean | null = null; private fol = -1; private folK = ''; private onAim(x: number, y: number) { if (this.onHand(x, y)) return true; if (this.aimF !== this.full) return false; const s = this.screen(this.aimV); return s.z < 1 && Math.hypot(x - s.x, y - s.y) < 76; }
  private guide(dt: number, T: DigTarget | null, px: { x: number; y: number; t: number }) {
    if (!this.guided || this.real || !T) { this.gOn = false; return T; } const k = this.full ? 'dump' : 'dig'; if (px.t !== this.rT) { this.rT = px.t; this.deny = this.fol = -1; if (!this.right(T) && !this.busyArm('excavator') && !this.once) { if (this.onAim(px.x, px.y)) { this.fol = px.t; this.folK = k; } else { this.miss(k); if (this.teach.need(k)) this.deny = px.t; } } } if (this.fol === px.t) { this.gOn = this.folK === k || !this.teach.need(k); return this.gOn ? this.order(dt) : null; } if (this.deny === px.t && !this.right(T)) { this.gOn = false; return null; } this.deny = -1; if (this.teach.need(k) && !this.right(T)) { this.gOn = false; return this.busyArm('excavator') ? T : null; } /* 同一根手指一直按著也一樣：這一步還沒學會就停下來等他自己點對，不順手替他倒 */ const help = !this.teach.need(k), id = `${px.t},${Math.round(px.x / 26)},${Math.round(px.y / 26)}`; if (id !== this.gId) { this.gId = id; this.gAt = performance.now(); this.gOn = T.dump ? this.m.excavator.fill < .05 : this.full || !this.useful(T.x, T.z); this.gIdle = 0; }
    // 手指一直按著、這一斗已經做完：不要停在那裡等，自己接著做下一步
    else if (help && !this.gOn && (this.gIdle = (T.dump ? this.m.excavator.fill < .05 : this.full) ? this.gIdle + dt : 0) > .7) { this.gOn = true; this.gAt = performance.now(); }
    return this.gOn ? this.order(dt) : T;
  }
  /** 倒土鈕：轉到該倒的地方再倒。回傳 false＝沒有指定的地方，原地倒 */
  private bring() { if (!this.guided || this.real) return false; this.gT = null; const q = this.coach.dump(); if (q) { this.once = this.gT = q; this.onceT = this.gAge = 0; this.gAt = performance.now(); } else this.snd.play('horn', .3); return true; }
  /** 點一下就挖完一斗、倒完一斗，不必一直按著。只記挖區裡面的點，外面還是放手就停 */
  private once: DigTarget | null = null; private onceT = 0;
  private tap(dt: number, T: DigTarget | null, down: boolean) {
    if (this.real || this.auto || this.coach.on || this.state !== 'play' && this.state !== 'free' || this.state === 'free' && this.inp.left && Math.hypot(this.inp.left.dx, this.inp.left.dy) > .3) return this.once = null, T; const E = this.m.excavator, d = this.soilP.design;
    if (down) { this.once = T && (T.dump || this.mission === 4 || this.state === 'free' || d && (d.map ? designAt(d, T.x, T.z) !== null : Math.abs(T.x - d.cx) < d.hx + .3 && Math.abs(T.z - d.cz) < d.hz + .3)) ? T : null; this.onceT = 0; return T; }
    const L = this.once; if (!L) return T; this.onceT += dt; const done = L.dump ? E.fill < .03 : this.onceT > .15 && (E.phase === 'lift' || E.phase === 'carry'); if (done || this.onceT > (this.guided || this.state === 'free' ? 9 : 6) || E.forceDump) { this.gT = null; return this.once = null; } return L;
  }
  /** 吊車也一樣：點一下鋼梁就自己過去扣，點一下目的地就自己放好 */
  private onceC: { x: number; z: number; hy: number; k: string; hit: boolean; t: number; at: number } | null = null;
  get longLift() {
    const order = this.onceC;
    return this.state==='play' && !this.frozen && !this.loading && !this.won &&
      this.active==='crane' && !!order?.hit && order.t>1.2 &&
      order.k===+!!this.m.crane.load_+','+this.placed && !this.inp.left && !this.inp.point;
  }
  private tapC(dt: number, ct: Game['craneT'], down: boolean, push: number): Game['craneT'] {
    const C = this.m.crane, key = +!!C.load_ + ',' + this.placed, i = this.inp, now = performance.now(); if (this.real || this.auto || this.coach.on || this.state !== 'play') { this.onceC = null; return ct; }
    const go = down && !i.point!.far && now - i.point!.t < 1300 ? this.coach.lift() : null, kk = C.load_ ? 'place' : 'hook'; let ok = !!go; if (go) { const P = i.point!, near = this.onHand(P.x, P.y) || this.nearC(P.x, P.y, ct, go); if (P.t !== this.cT) { this.cT = P.t; if (!near && !this.onceC?.hit) this.miss(kk); } ok = near || !this.teach.need(kk); if (!ok && this.onceC?.hit && this.onceC.k === key) down = false; /* 剛點對的先做完 */ } if (go && ok) { this.onceC = { ...go, k: key, hit: true, t: 0, at: i.point!.t }; return go; }   // 點哪裡都一樣：去做下一步。拖著手指才是自己指定位置
    if (down) { const S = this.mission === 3 ? null : this.site.slot(), hit = !!ct && (C.load_ ? ct.x === (S ? S.x : GIRX[this.placed]) && ct.z === (S ? S.z : GTZ) : (S ? [S.q] : this.girders).some(q => !q.placed && q.mesh.position.x === ct.x && q.mesh.position.z === ct.z)); this.onceC = ct ? { ...ct, k: key, hit, t: 0, at: now } : null; return ct; }
    const o = this.onceC; if (!o) return ct; o.t += dt; if (o.k !== key || !o.hit && (o.t > 5 || o.t > 1.2 && push > .3 || Math.hypot(C.hook.x - o.x, C.hook.z - o.z) < .8) || o.hit && i.left && i.left.t > o.at && push > .35) { this.onceC = null; return ct; }   /* 點完才新推的搖桿算數；一直按著的不算 */ const w = this.craneT; return w && w.x === o.x && w.z === o.z ? w : { x: o.x, z: o.z, hy: o.hy };
  }
  /** 手指點的是不是該點的那個東西 */
  private cT = -1; private nearC(x: number, y: number, ct: Game['craneT'], go: { x: number; z: number; hy: number }) { if (ct && Math.hypot(ct.x - go.x, ct.z - go.z) < .5) return true; const L = !!this.m.crane.load_, s = this.screen(this.a4.set(go.x, L ? this.mission === 3 ? GTY : this.site.slot()?.y ?? 2 : go.hy - 4, go.z)); return s.z < 1 && Math.hypot(s.x - x, s.y - y) < 96; }
  /** 颱風關：把土堆圈起來，知道土從哪裡挖；開推土機時畫一條線到缺口 */
  private r4 = 0; private ring4() { if (isPort(this.mission)) return; /* 港口的航線港口自己畫 */ if (this.state === 'free' && this.gigs.here) return; if (this.mission === 4 && this.active === 'dozer' && this.state === 'play') { if (this.clock - this.r4 > .2 || this.clock < this.r4) { this.r4 = this.clock; const D = this.m.dozer, f = this.lowest().x; this.route.line([[D.x + Math.sin(D.yaw) * 3.4, D.z + Math.cos(D.yaw) * 3.4], [f, -2.4], [f, 2.2]], 2.9); } return; } if (this.mission !== 4 || this.active !== 'excavator' || this.state !== 'play' || this.m.excavator.loaded) { this.route.off(); return; } const q = this.coach.spot(); q ? this.route.ring(q[0], q[1], 1.9) : this.route.off(); }
  private ctl = noCtl();
  private controls = { c: this.ctl, T: null as DigTarget | null, ct: null as Game['craneT'] };
  control(dt: number) {
    this.inp.frame();
    const i=this.inp, k=this.active, m=this.m, c=Object.assign(this.ctl,IDLE);
    if((this.coach.on || this.assisting) && this.teach.touching) this.takeOver();
    const px=i.point, ax=i.axis('KeyA','KeyD')+i.axis('ArrowLeft','ArrowRight')+(i.left?.dx??0);
    const ay=i.axis('KeyS','KeyW')+i.axis('ArrowDown','ArrowUp')-(i.left?.dy??0);
    i.stickOn=this.driving;
    let T:DigTarget|null=null, ct=this.craneT;
    if(k==='port' && this.driving) {
      if(i.left && i.left.t!==this.lastStick){this.lastStick=i.left.t;this.takeOver();this.travel=false;}
      if(!this.travel) this.helpDrive();
    }
    const fresh=!!px && this.tapT!==px.t;
    if(fresh) {
      this.tapT=px!.t; this.bad=false;
      const hit=this.atTarget(px!.x,px!.y);
      if(hit && (k!=='port'||!['pier','movePier'].includes(this.hk))) {
        this.orderId=px!.t; this.tapGoal(px!.x,px!.y);
        if(k==='port' && this.hk==='sail') i.point=null;
      } else if(k==='pump' && this.target && touches(this.screen(this.target),px!.x,px!.y,100)) this.work();
      else if(k==='crane') this.snd.play('ui',.5);
      else if(k==='piler' && m.piler.stage==='drive') this.miss('hammer');
    }
    if (!px) this.grip=this.gripC=null;
    const direct=px && (px.t!==this.orderId || px.far && k==='crane' && m.crane.load_);
    if (direct && px && !this.coach.on) {
      if(k==='excavator' && (!this.guided || !this.full)) {
        T=this.guide(dt,this.digTarget(px.x,px.y),px); this.gigs.snap(T); this.lastPointer=T;
      } else if(k==='crane') ct=this.craneHold(px.x,px.y);
      else if(k==='piler' && m.piler.stage==='walk' && fresh) {
        const r=this.ray(px.x,px.y), p=this.ter.ray(r.origin,r.direction);
        const q=p && m.piler.piles.find((q:Pile)=>!q.done && Math.hypot(q.x-p.x,q.z-p.z)<4);
        if(q) this.toPile(q); else this.miss('pileAim');
      }
    }
    if(k==='excavator') {
      T=this.trim ? null : this.tap(dt,T,!!direct && !this.full && this.deny!==px?.t);
    } else if(k==='crane') ct=this.tapC(dt,ct,!!direct,0);
    else if(k==='pump' && this.running==='pour') {
      const q=this.lowPour(); this.autoP.x=q[0]; this.autoP.z=q[1];
    }
    if(px && fresh) { this.hud.ripple(px.x,px.y,this.bad); if(this.bad) this.snd.play('ui',.7,.5); }
    if((k==='truck'||k==='dozer') && !this.auto) this.travelControl(dt,c,ax,ay);
    else if(this.mission===2) this.haul.update(dt,null); else this.ring4();
    if (this.auto) { sandbox(); const o: any = { ctl: c, T: null, ct: null }; this.bot = o; this.auto(this, dt); T = o.T ?? T; ct = o.ct ?? ct; } else if (this.coach.on && (this.state === 'play' || this.mission === SHIPS)) { Object.assign(c, IDLE); const o: Aid = this.bot = { ctl: c, T: null, ct: null }; this.coach.drive(o); T = o.T; ct = o.ct ?? ct; } else this.bot = null; this.craneT = ct; if (Math.abs(c.drive) + Math.abs(c.steer) + (px ? 1 : 0) + Math.abs(c.a) + Math.abs(c.b) + Math.abs(c.c) + Math.abs(c.d) > .05) this.idleT = 0; else this.idleT += dt; this.controls.T = T; this.controls.ct = ct; return this.controls;
  }
  /** 點到天上或太遠的地方，也當成「去做下一步」 */
  private poke() { if (this.state !== 'play' || this.real || this.auto || this.coach.on || this.won) return; const kk = this.active === 'crane' ? this.m.crane.load_ ? 'place' : 'hook' : this.guided && !this.once && !this.busyArm('excavator') ? this.full ? 'dump' : 'dig' : ''; if (kk) { this.teach.wrong(kk); if (this.teach.need(kk)) return; } if (this.active === 'crane') { const go = this.coach.lift(), C = this.m.crane; if (go) this.onceC = { ...go, k: +!!C.load_ + ',' + this.placed, hit: true, t: 0, at: performance.now() }; } else if (this.active === 'piler') this.toPile(); }
  /** 點樁位後由打樁機自己開過去。 */
  toPile(q: Pile | null = null) { const P = this.m.piler; if (this.auto || P.stage !== 'walk' || (this.real || this.teach.gate('pileAim')) && !q) return; this.teach.pileInput = !!q; P.tgt = q ?? P.next(); }
  /** 點擊落錘由 Piler.one 執行。教練另行控制舉錘高度。 */
  private press(real:boolean) { return this.bot ? !!this.bot.hold : real && this.lifting; }
  bot: any = null;
  say(id: string, urgent = false) { const l = LINES[id]; if (l && HAVE.has(id) && this.snd.say(id, urgent)) this.hud.sub(NAME[l[0]], l[1]); }
  pop(x: number, y: number, i: Ic, n: number) { this.hud.pop(x, y, `${IC[i]}+$${n.toLocaleString('en-US')}`); }
  /** 黑幕後面換階段；中途離開就不換 */
  swap(f: () => Promise<void>) { return this.solo(async () => { const m = this.mission; await this.hud.fade(true); await this.thawed(); if (this.mission === m && (this.state === 'play' || this.state === 'free')) { this.hush(); this.fx.clear(); await f(); this.userOrbit = 0; this.camY = 0; this.onSetup?.(); this.camSnap(); await this.settle(); } await this.thawed(); this.hud.fade(false); }); }
  buzz(ms: number | number[]) { if (this.save.hap && (this.state === 'play' || this.state === 'free')) try { navigator.vibrate?.(ms); } catch { /* 不支援就算了 */ } }
  /** 工人停下來鼓掌、吹哨 */
  cheer(t = 2.4, v = 1) { this.crowd.cheer(t); this.snd.play('cheer', v); }
  private trio = 0;
  /** 滿斗連擊：挖得滿、倒得快就連續加分。挖土是最常做的事，做得好要有感覺 */
  private pk = 0; private combo = 0; private comboT = 0; scoops = 0;
  private ph = ''; private thud = 0;
  private scoop(dt: number) {
    const E = this.m.excavator, dig = E.phase === 'bite' || E.phase === 'drag'; this.hud.hold = dig && !this.real && this.active === 'excavator'; if (E.phase !== this.ph) { if (!dig && (this.ph === 'drag' || this.ph === 'bite') && E.fill > E.cap * .25) this.gigs.dug(E.tip.x, E.tip.z); if (E.phase === 'drag' && this.state === 'play') { this.shake = Math.max(this.shake, .22); this.snd.play('heavy', .7); this.buzz(12); for (let i = 0; i < 3; i++) this.fx.puffs.dust(E.tip.x, E.tip.y + .5, E.tip.z, 1.2, .3 * (1 - this.ter.soil.wet)); } if (E.phase === 'dump' && this.state === 'play') this.thud = .42; if (!dig && (this.ph === 'drag' || this.ph === 'bite') && E.fill > E.cap * .25 && this.state === 'play') { if (this.shown < this.shown0 + .015) this.shown += (.97 - this.shown) * .12; this.shown0 = this.shown; this.hud.bump(); this.snd.play('prog', 1, 1 + .6 * this.prog); this.buzz([18, 24, 12]); this.shake = Math.max(this.shake, .16); const t = E.tip; for (let i = 0; i < 12; i++) this.fx.spawn(t.x + (Math.random() - .5) * 1.3, t.y + .1, t.z + (Math.random() - .5) * 1.3, (Math.random() - .5) * 2.4, 1.6 + Math.random() * 1.8, (Math.random() - .5) * 2.4, .05 + Math.random() * .12, 0); for (let i = 0; i < 4; i++) this.fx.puffs.dust(t.x, t.y + .4, t.z, 1.5, .34 * (1 - this.ter.soil.wet)); } this.ph = E.phase; } if (this.thud > 0 && (this.thud -= dt) <= 0) { const b = E.bucketAt(), T = this.m.truck, on = this.isOn('truck') && Math.hypot(b.x - T.x, b.z - T.z) < 5; this.snd.play('heavy', 1.2, .8); this.shake = Math.max(this.shake, .3); if (on) T.thump(E.cap * .5); const y = on ? T.bedTop() : this.ter.groundAt(b.x, b.z) + .3; for (let i = 0; i < 7; i++) this.fx.puffs.dust(b.x + (Math.random() - .5) * 1.8, y, b.z + (Math.random() - .5) * 1.8, 1.7, .42 * (1 - this.ter.soil.wet * .8)); } this.comboT -= dt; if (this.comboT <= 0) this.combo = 0; if (E.fill > this.pk) { if (this.pk < E.cap * .9 && E.fill >= E.cap * .9) this.buzz(14); this.pk = E.fill; } if (E.fill > .02 || this.pk < .1) return;
    const r = this.pk / E.cap; this.pk = 0; if (this.state !== 'play') return; if (r > .25 && ++this.trio % 3 === 0) { this.cheer(2.4, .8); this.hud.toast('star', '', false, 900); } this.buzz(r > .8 ? [16, 30, 22] : 10); const p = this.screen(E.bucketAt()); if (r < .8) { const add = Math.max(10, Math.round(r * 10) * 10); this.combo = 0; this.save.money += add; this.snd.play('combo', .6, .75); this.hud.pop(p.x, p.y - 26, `${IC.coin}+$${add}`); return; } this.shown += (.97 - this.shown) * .04; this.combo++; this.scoops++; this.comboT = 20; const n = Math.min(this.combo, 8), add = 100 * n; this.save.money += add; this.shake = Math.max(this.shake, .05); if (this.combo === 5) this.say('full'); this.snd.play('combo', .8, 2 ** ([0, 2, 4, 5, 7, 9, 11, 12][n - 1] / 12)); this.hud.pop(p.x, p.y - 26, `${IC.star}${this.combo > 1 ? '×' + this.combo : ''}　+$${add}`);
  }
  /** 跟挖土機一樣：手指沒動就一直指同一個地方，鏡頭轉了也不變 */
  private gripC: { px: number; py: number; k: string; x: number; z: number; hy: number } | null = null;
  private craneHold(px: number, py: number): Game['craneT'] {
    const k = +!!this.m.crane.load_ + ',' + this.placed, w = this.craneT; let H = this.gripC; if (!H || H.k !== k || Math.hypot(px - H.px, py - H.py) > 10) { const c = this.cranePoint(px, py); if (!c) return c; H = this.gripC = { px, py, k, x: c.x, z: c.z, hy: c.hy }; }
    return { x: H.x, z: H.z, hy: w && Math.hypot(w.x - H.x, w.z - H.z) < .6 ? w.hy : H.hy };
  }
  cranePoint(px: number, py: number) { const r = this.ray(px, py), C = this.m.crane, g = C.load_, S = this.slotted ? this.site.slot() : null, ty = ((S ? S.y : GTY) - r.origin.y) / r.direction.y, p = g ? ty > 0 && ty < 90 ? r.origin.add(r.direction.scale(ty)) : null : this.ter.ray(r.origin, r.direction, 90); if (!p) return this.craneT; let x = p.x, z = p.z; if (!g) { let best: Girder | null = null, bd = 9; for (const q of S ? [S.q] : this.girders) if (!q.placed) { const dx = Math.max(0, Math.abs(p.x - q.mesh.position.x) - (q.d ? q.d[0] / 2 : 0)), dz = Math.max(0, Math.abs(p.z - q.mesh.position.z) - (q.d ? q.d[2] / 2 : GIR.len / 2)), d = dx + dz; if (d < bd) { bd = d; best = q; } } if (best && bd < 5) { C.near = best; return { x: best.mesh.position.x, z: best.mesh.position.z, hy: best.mesh.position.y + (best.sl ?? 3.9) + .45 }; } return { x, z, hy: S ? Math.max(9, S.q.mesh.position.y + (S.q.sl ?? 0) + 1) : 9 }; } const tx = S ? S.x : GIRX[this.placed], tz = S ? S.z : GTZ; if (Math.abs(x - tx) < (S ? 3 : 3.5) && Math.abs(z - tz) < (S ? 3 : 9.5)) { x = tx; z = tz; } /* 輔助模式：不讓人拖出安全半徑 */ const dx = x - C.x, dz = z - C.z, d = Math.hypot(dx, dz), lim = Math.max(S ? 15 : 0, Math.hypot(tx - C.x, tz - C.z) + .2); if (d > lim) { x = C.x + dx / d * lim; z = C.z + dz / d * lim; } const o = this.craneT; return { x, z, hy: o && Math.hypot(o.x - x, o.z - z) < .6 ? o.hy : S ? this.site.high : 10.4 }; }

  // ───────── 每格 ─────────
  private soundDt = 0;
  private foc: [number, number] = [0, 0]; private dng: number[][] = [];
  update(dt: number) {
    if (this.state === 'pause' || this.frozen) return;
    if(this.hitStop>0){ this.hitStop-=dt; dt=0; }
    this.glance=Math.max(0,(this.glance||0)-dt);
    dt = Math.min(dt, .05); this.clock += dt; this.hud.planTick?.(dt); world.time = this.clock; if (this.mission === 2) this.signal.update(dt); const soil = this.ter.soil; soil.surcharge.length = 0; const run = this.state === 'play' || this.state === 'free' || this.state === 'title' || this.state === 'result' && isFree(this.mission); const m = this.m;
    const special=this.park??this.rescue;
    if(special) {
      if(this.state==='play') special.update(dt);
      else if(this.state==='result' && this.park?.sea) this.park.overview(dt);
      this.crowd.update(dt); this.fx.update(dt,this.cam); this.water.update(); this.camera(dt);
      if(this.state==='play') special.hint(dt);
      this.sky.update(dt); this.updateSound(dt); return;
    }
    if (this.demolition || this.tunnel) {
      if (this.state === 'play') (this.tunnel ?? this.demolition!).update(dt);
      this.fx.update(dt, this.cam); this.water.update(); this.camera(dt); this.sky.update(dt); this.updateSound(dt);
      return;
    }
    if (this.film) { this.film_(dt); this.crowd.update(dt); this.fx.update(dt, this.cam); }
    else if (this.state === 'cine') { this.openT += dt * 6; const h = this.mission === 10, t = this.openT / 15; if (h) { this.hill.opening(clamp(t)); this.hill.run.update(dt); this.ground.update(dt); } else { const ang = lerp(-2.75, -1.1, smooth(0, 1, t)); this.cLook.set(0, 2.2, lerp(2, 12, t)); this.cEye.set(Math.sin(ang) * lerp(16, 30, t), lerp(4.4, 9, t), 6 + Math.cos(ang) * lerp(22, 30, t)); } this.idle(dt); this.crowd.update(dt); this.fx.update(dt, this.cam); if (t > 1) { this.state = 'free'; this.hud.cine(null); this.hud.play(true); this.hud.real(this.real); this.camD = 14; this.save.done = Math.max(this.save.done, h ? 9 : 4); store(this.save); } }
    else if (run) {
      const trace = this.clock <= this.traceTo;
      let mark = trace ? performance.now() : 0;
      if (this.state === 'title') this.titleBot(dt); else {
        const { c, T, ct } = this.control(dt); if (trace) mark = timed('control', mark); const real = this.real && !this.coach.on; const E = m.excavator, idle = IDLE;
        if (this.isOn('excavator')) { E.engineOn = true; E.update(dt, this.active === 'excavator' ? c : idle, this.active === 'excavator' ? T : null, real && this.active === 'excavator'); } if (this.isOn('dozer')) m.dozer.update(dt, this.active === 'dozer' ? c : idle, real && this.active === 'dozer'); if (this.isOn('truck')) {
          const shuttle = m.truck.auto && this.guided && (this.mission === 1 || this.mission === 6);
          // 空車來回不占玩家下一斗的時間。保留原本的物理步長與轉彎路線。
          for (let i = 0; i < (shuttle ? 4 : 1); i++)
            m.truck.update(dt, this.active === 'truck' && !m.truck.auto ? c : idle);
        } if (this.isOn('crane')) m.crane.update(dt, this.active === 'crane' ? c : idle, this.active === 'crane' ? ct : null, real, !this.save.precise); if (this.isOn('pump')) m.pump.update2(dt, { x: this.autoP.x, y: -.2, z: this.autoP.z || this.pour.cz }, this.pouring || this.bot?.pour); if (this.isOn('piler')) { const on = this.active === 'piler', P = m.piler; P.strict = this.teach.gate('hammer') && !this.auto && !this.coach.on; const autoMove = on && !real && P.stage === 'walk' && P.tgt;
          for (let j = 0; j < (autoMove ? 3 : 1); j++) P.update(dt, on ? c : idle, on && this.press(real), real && on); }
        if (trace) mark = timed('machines', mark);
        this.tickWaits(dt); if (this.state === 'play') { this.time += dt; this.fuel = Math.max(0, this.fuel - (m[this.active].fuelUse ?? 0) * dt * .0011); if (this.fuel <= 0) { this.fuel = 1; this.cost += 24000; this.hud.toast('fuel', '−$24,000', true); } this.mission_(dt); } this.snapT -= dt; if (this.snapT <= 0 && this.state === 'play') { this.snapT = 3; this.snap(); }
      }
      if (trace) mark = timed('missionSnap', mark);
      if (this.isOn('excavator')) this.scoop(dt);
      if (!(this.state === 'title' && this.mission === 1 && !this.stage)) {
        soil.relax(dt); if (soil.collapsed > .02) { const p = soil.collapseAt; this.snd.play(soil.collapsed > .12 ? 'slide' : 'pour', clamp(soil.collapsed * 5, .15, 1)); for (let i = 0; i < 4; i++) this.fx.spawn(p.x + Math.random() - .5, p.y + .2, p.z + Math.random() - .5, Math.random() - .5, .6, Math.random() - .5, .1 + Math.random() * .16, 0); if (soil.wet < .4) this.fx.puffs.dust(p.x, p.y, p.z, 1.5, .3); }
      }
      if (trace) mark = timed('soilStep', mark);
      this.concrete?.update(dt); if (isPort(this.mission)) { this.harbor.update(dt); if (this.state === 'free' && this.mission !== CARGO) this.harbor.free(dt); } if (this.mission === 9 || this.mission === 10) this.hill.run.update(dt); if (isTown(this.mission)) { this.town.mesh.update(dt); if (this.mission === VISIT) { const A = this.crowd.avoid; if (A.length !== 3 || A[0] !== m.truck) this.crowd.avoid = [m.truck, m.excavator, m.dozer]; if (this.state === 'free') this.town.courier(dt); } } if (this.state === 'free' && this.gigs.here) this.gigs.update(dt); { const a = m[this.active], h = this.active === 'crane' ? m.crane.hook : a; const F = this.foc, D = this.crowd.danger; F[0] = h.x; F[1] = h.z; this.crowd.focus = F; let n = 0; for (const k of BIG) if (this.isOn(k)) { const q = this.dng[n] ??= [0, 0, 0]; q[0] = m[k].x; q[1] = m[k].z; q[2] = k === 'excavator' ? 4.7 : 4.1; D[n++] = q; } D.length = n; } this.crowd.update(dt); this.fx.update(dt, this.cam); this.ground.update(dt); for (const h of this.hulls) h.update();
      if (trace) timed('crowdFxGround', mark);
    }
    const frameAt = this.clock <= this.traceTo ? performance.now() : 0;
    this.weather(dt); this.water.level = this.level + Math.sin(this.clock * .9) * .012; this.water.floodY = this.flood; this.water.update(); this.camera(dt); { const s = this.state, all = s === 'result' || s === 'fail'; if (all !== this.crowd.all) { this.crowd.all = all; if (all) this.crowd.update(0); } } this.sky.update(dt);
    const uiAt = frameAt ? timed('skyCamera', frameAt) : 0;
    if(this.state==='play'||this.state==='free') this.scene.updateTransformMatrix();
    this.overlay(dt); const soundAt = uiAt ? timed('overlay', uiAt) : 0;
    if(this.won || this.state==='cine' || this.state==='result' || this.state==='fail' || this.going ||
       this.active==='port' && this.harbor.inCutscene) this.route.cut?.();
    else if (this.state !== 'play' && !(this.state === 'free' && (this.gigs.here || this.mission === SHIPS))) this.route.off();
    this.route.update(dt);
    this.soilP.designA = damp(this.soilP.designA, this.soilP.design && this.state === 'play' ? 1 : 0, 3, dt); this.updateSound(dt); if (soundAt) timed('routeAudio', soundAt);
  }
  private updateSound(dt: number) {
    const m = this.m;
    this.soundDt += dt; if (this.soundDt < .032) return;
    const a = m[this.active], q = this.state === 'pause' || this.state === 'fail' || this.state === 'result'; this.snd.update(this.soundDt, { kind: this.active === 'port' ? this.harbor.sk : this.active, rpm: a.rpm, load: a.load, hyd: a.hyd, v: a.v, on: !q && !this.park?.end && !this.film && this.state !== 'cine', reverse: a.v < -.2, soft: 1 }, { rain: world.rain, wind: this.park?.rideView ? .32+1.65*this.park.site.descent : this.mission === 4 || this.mission === 9 ? .9 : this.mission === 3 || this.town.job && this.mission === TOWN && this.active === 'crane' ? .25 : .08, river: isPort(this.mission) ? .3 : this.mission >= TOWN ? 0 : this.mission >= 6 ? (this.mission === 9 ? 1.3 : this.mission === 10 ? .35 : .08) : clamp(1 - Math.abs(this.cEye.z - 12) / 45) * (this.mission === 4 ? 1.7 : 1), day: this.mission !== 4 && this.mission !== 9 && world.rain < .1 }); this.soundDt = 0;
  }
  idle(dt: number) { for (const k of IDLE_MACHINES) if (this.isOn(k)) { const q = this.m[k]; k === 'excavator' ? q.update(dt, IDLE, null, false) : k === 'crane' ? q.update(dt, IDLE, null, false) : q.update(dt, IDLE, false); } }
  titleBot(dt: number) { if (this.mission !== 1 || this.stage) { this.idle(dt); if (this.isOn('pump')) this.m.pump.update2(dt, { x: this.pour.cx + Math.sin(this.clock * .5) * (this.pour.hx - .4), y: -.2, z: this.pour.cz + Math.sin(this.clock * .23) * (this.pour.hz - .4) }, !!this.concrete && this.concrete.progress(this.pour.cx, this.pour.cz, this.pour.hx, this.pour.hz) < .9); return; } this.m.excavator.preview(this.clock); this.m.truck.update(dt, IDLE); }

  mission_(dt: number) {
    const { excavator: E, truck: T } = this.m, mi = this.mission; this.progT -= dt; const tick = this.progT <= 0; if (tick) this.progT = .25; this.saveT -= dt; if (this.saveT <= 0) { this.saveT = 14; if (this.time > 6) this.checkpoint(); }
    if (mi === 1 && this.stage === 0) {
      if (tick) { const r = this.measure(DESIGN_PIT, 'cut'); if (this.p0 < 0) this.p0 = this.measure(DESIGN_PIT, 'cut', this.base).p; this.prog = clamp((r.p - this.p0) / (.84 - this.p0) / .47); this.quality = 1 - r.over * 2; if (this.prog >= 1 && !this.trim && E.fill < .03 && E.phase !== 'dump') this.finish1(); } if (this.trim) this.tidy(dt); this.hud.objective(PIT_STEPS, this.bar(this.prog), '', this.full ? 1 : 0);
      if (!T.path && !T.auto && T.vol > T.cap * 1.3 && E.phase !== 'dump' && E.fill < .1) this.sendTruck(); if (T.auto && T.path && T.reverse && T.z < -36) T.path = null; /* 開出工地就算倒完，不必跑到底 */ if (T.auto && !T.path && !this.trim) { this.npcT += dt; if (T.z < -34) { T.setFill(0); T.place(0, -36, 0); T.follow(TRUCK_IN); } else if (T.z > -10) { T.auto = false; } else if (this.npcT > 2) { T.follow(T.vol > 1 ? TRUCK_OUT : TRUCK_IN, T.vol > 1); this.npcT = 0; } }
      if (this.burst) { const b = this.burst; for (let i = 0; i < 6; i++) { const j = i < 4 ? 1 : 3.4; this.fx.puffs.splash(b.x + (Math.random() - .5) * .3, b.y + .3 + Math.random() * .8, b.z + (Math.random() - .5) * .3, (Math.random() - .5) * 1.5 * j, (i < 4 ? 9.5 : 6) + Math.random() * 3, (Math.random() - .5) * 1.5 * j, i < 4 ? .8 : 1.1, 1); } this.water.pitY = Math.min(-.35, this.water.pitY + dt * .12); this.ter.soil.wet = Math.min(.75, this.ter.soil.wet + dt * .06); world.wet = Math.max(world.wet, this.ter.soil.wet * .7); if (this.ter.soil.wet > .4 && Math.random() < dt) this.ter.soil.wakeAll(); } else if (this.water.pitY > -3) { this.water.pitY -= dt * .16; this.ter.soil.wet = Math.max(0, this.ter.soil.wet - dt * .04); world.wet = Math.max(0, world.wet - dt * .03); }
    } else if (mi === 1) { if (tick && this.concrete) { const p = this.concrete.progress(PIT.cx, PIT.cz, PIT.hx, PIT.hz); this.prog = clamp(p / .92); if (this.prog >= 1) this.complete(); } if (T.auto && !T.path) { this.show('truck', false); T.auto = false; } this.hud.objective(PIT_STEPS, this.prog, '', 2); }
    if (mi === 2 && this.stage === 0) {
      const holes = HOLES, cur = this.holeDone[0] ? 1 : 0, bed = T.bedCenter(), L = Math.hypot(bed.x - LOAD.x, bed.z - LOAD.z); const need = T.vol < T.cap * .5 && !T.pouring && !T.dumpWanted; const fillN = T.vol < T.cap * .9 && L < 2.7 && !T.dumpWanted && Math.abs(Math.sin(T.yaw)) > .96 /* 車身擺正了才下料 */; if (fillN && !this.signal.on_) { this.snd.play('step', .8); this.shake = Math.max(this.shake, .12); } this.signal.on_ = fillN; this.signal.set(fillN || T.vol > T.cap * .5); if (fillN) { const p = this.scn.hopperLip, v = 6.8 * dt; this.fx.pour(p.x, p.y, p.z, v, .75, 0, -2, 0); if (Math.random() < dt * 6) { this.snd.play('pour', .85); this.fx.puffs.dust(p.x + (Math.random() - .5) * 1.4, p.y - 1.6, p.z + (Math.random() - .5) * 2, 1.9, .34); this.shake = Math.max(this.shake, .05); } if (T.vol > T.cap * .89) { this.snd.play('horn', .5); this.hud.toast('go', '', false, 1100); } }
      const R = T.rearWorld(), h = holes[cur], dist = Math.hypot(R.x - h[0], R.z - h[1]); this.nearHole = !need && dist < 2.4; if (T.pouring && dist < 4) this.dumped = true; if (this.dumped && T.vol < .3 && !T.auto) { this.dumped = false; if (Math.hypot(R.x - h[0], R.z - h[1]) < 9) { this.holeDone[cur] = true; this.loads++; this.checkpoint(); if (!this.coach.on && !this.auto && !this.assisting) this.teach.did('unload'); this.snd.play('step'); if (this.holeDone[1]) { this.hud.toast('dozer'); this.stepOn(.9, async () => { this.toLevel(); this.checkpoint(); }); T.auto = true; } else { this.hud.toast('check'); this.later(1.1, () => void this.reload()); } } } else if (T.vol < .3 && !need && !T.dumpWanted) { /* 倒在別處 */ }
      this.prog = Math.max(this.dumped || T.pouring ? this.prog : 0, (this.loads + .5 * clamp(T.vol / (T.cap * .885))) / 2); this.hud.objective(ROAD_STEPS, this.prog, `${this.loads}/2`, this.nearHole || T.pouring || this.dumped ? 1 : 0);
    } else if (mi === 2) { if (tick) { const r = this.measure(DESIGN_ROAD, 'level'); if (this.p0 < 0) this.p0 = Math.min(.7, r.p); this.prog = clamp((r.p - this.p0) / (.88 - this.p0)); this.quality = clamp(r.p * 1.12); if (this.prog >= 1) this.complete(); } this.hud.objective(ROAD_STEPS, this.prog, '', 2); }
    if (mi === 3) this.lift(dt); if (mi === 4) this.storm(dt, this.m.dozer); if (mi >= 6) this.site.mission(dt, tick);
  }
  /** 第 1 關最後一斗：卡車滿載開走，工人把坑修到圖上的樣子，接著灌漿 */
  private finish1() { this.trim = .01; this.soilP.design = null; this.prog = 1; this.hud.objective(PIT_STEPS, 1); this.snd.play('step'); this.hud.toast('star', '', false, 1500); this.buzz([20, 40, 30]); this.cheer(3); if (!this.m.truck.path && !this.m.truck.auto) this.sendTruck(); }
  private tidy(dt: number) {
    const s = this.ter.soil, t = this.trim += dt, k = 1 - Math.exp(-dt * 3.4), d = PIT, i0 = Math.ceil((d.cx - d.hx - s.ox) / s.cell), i1 = Math.floor((d.cx + d.hx - s.ox) / s.cell), j0 = Math.ceil((d.cz - d.hz - s.oz) / s.cell), j1 = Math.floor((d.cz + d.hz - s.oz) / s.cell); if (t < 1.9) { for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const q = j * s.S + i; s.h[q] += (d.depth - s.h[q]) * k; s.l[q] *= 1 - k; } s.touch(i0 - 1, j0 - 1, i1 + 1, j1 + 1); if (Math.random() < dt * 14) this.fx.puffs.dust(d.cx + (Math.random() - .5) * d.hx * 2, d.depth + .4, d.cz + (Math.random() - .5) * d.hz * 2, 1.1, .3); if (Math.random() < dt * 4) this.snd.play('scrape', .4); }
    if (t > 1.7 && t - dt <= 1.7) this.solo(async () => { const mi = this.mission; await this.hud.fade(true); await this.thawed(); if (this.mission !== mi || this.state !== 'play') { this.hud.fade(false); this.trim = 1.5; return; } this.toPour(); this.trim = 0; this.camSnap(); this.checkpoint(); this.hud.fade(false); this.hud.toast('pump'); }); else if (t > 5) this.trim = 1.6;
  }
  p0 = -1; npcS = 0; nearHole = false; dumped = false;
  lift(dt: number) {
    const C = this.m.crane, g = C.load_; const next = this.girders.filter(q => !q.placed)[0]; this.hud.objective(['hook','crane','bridge'], (this.placed + (g ? .5 : 0)) / 3, `${this.placed}/3`,this.placed>=3?2:g?1:0); if (this.placed >= 3) { if (!this.won) this.complete(); return; }
    const wk = this.placed === 2 ? 1 : .35; const gs = Math.sin(this.clock * .5) * Math.sin(this.clock * .17); C.wind.set(gs * .35 * wk, 0, gs * .2 * wk); this.ghost.setEnabled(!!g); if (g) { this.ghost.position.set(GIRX[this.placed], GTY, GTZ); this.ghost.scaling.setAll(1.01); }
    if (!g) { let b: Girder | null = null, bd = this.real ? 1.3 : 1.9; const w = this.craneT; for (const q of this.girders) { if (q.placed || !this.real && q!==next) continue; const h = new Vector3(q.mesh.position.x, q.mesh.position.y + 3.9 + .5, q.mesh.position.z), d = Vector3.Distance(h, C.hook); if (!this.real && w && Math.hypot(w.x - h.x, w.z - h.z) < .6 && Math.hypot(h.x - C.hook.x, h.z - C.hook.z) < 4) C.pull(h.x, h.z, 1 - Math.exp(-3 * dt)); if (d < bd) { bd = d; b = q; } } if (b && w) { C.latchT += dt; if (C.latchT > (this.placed ? .6 : .2)) { b.mesh.position.y += .02; C.attach(b); C.q[2] = Vector3.Distance(C.tip, C.pivotOf(b)); this.craneT = { x: b.mesh.position.x, z: b.mesh.position.z, hy: 10.4 }; } } else C.latchT = 0; void next; return; }
    // 自動控高：平移時抬高，到位且擺動小才放
    const tx = GIRX[this.placed], p = g.mesh.position, ex = p.x - tx, ez = p.z - GTZ, err = Math.hypot(ex, ez), v = g.body!.getLinearVelocity(), sp = Math.hypot(v.x, v.z); if (!this.real && this.craneT) { const aim = this.craneT.x === tx && this.craneT.z === GTZ; const low = p.y - GTY; C.tag = aim && err < 3.5 ? [tx, GTZ, this.placed === 2 ? .45 : 1] : null; if (aim && err < .55 && sp < .55) this.craneT = { x: tx, z: GTZ, hy: Math.max(GTY + 3.9 - .12, C.hook.y - .5 - Math.min(2.2, .5 + low * 1.2)) }; else if (aim && low < 2.2 && err > .8) this.craneT.hy = 9; else if (!aim || low > 2.2) this.craneT.hy = Math.max(this.craneT.hy, aim ? C.hook.y - .5 : 10.4); if (!aim) this.craneT.hy = 10.4; }
    const yw = Math.abs(wrapPi(g.mesh.rotationQuaternion!.toEulerAngles().y)); if (Math.abs(p.y - GTY) < .16 && err < .6 && sp < .5) { this.place = Math.max(0, this.place + dt); if (this.place > .55 && Math.min(yw, Math.PI - yw) < .12) { this.quality -= clamp(err - .15, 0, .6) * .4; const G = C.release()!; unbody(G); G.placed = true; C.tag = null; G.mesh.position.set(tx, GTY, GTZ); G.mesh.rotationQuaternion = Quaternion.Identity(); this.placed++; this.place = 0; this.snd.play('bolt'); this.snd.play('thud', 1); this.shake = .25; for (let i = 0; i < 5; i++) this.fx.puffs.dust(tx, GTY - .4, i & 1 ? 3.6 : 20.6, .8, .3); this.hud.toast(this.placed === 2 ? 'wind' : err < .2 ? 'star' : 'check'); C.q[2] -= .8; this.craneT = null; this.cheer(2.6); this.checkpoint(); } } else this.place = 0;
    if (p.y < -2 || (p.y < this.ter.groundAt(p.x, p.z) + .2 && sp > 3)) { if(this.save.precise) this.fail('摔壞了','crack'); else if(!this.onceC) this.craneT=this.coach.lift(); } if (C.ratio > .95) this.snd.play('alarm');
  }
  place = 0; /** 颱風關：斗裡的土先算一點進度，倒下去才慢慢換成真的 */ private hand = 0;
  // 洪峰快轉只影響河水，準時星用實際施工時間。
  private surge=0;
  storm(dt: number, D: Dozer) {
    const PEAK = 225, t = this.time + this.surge, s = this.ter.soil; const top = 2.12; this.level = lerp(-.6, top, smooth(0, PEAK, t)) + Math.sin(this.clock * 1.7) * .025; const lo = this.lowest(); const over = this.level - lo.y; const r = this.progT === .25 ? this.measure(DESIGN_DIKE, 'fill') : null; if (r) { if (this.p0 < 0) this.p0 = this.measure(DESIGN_DIKE, 'fill', this.base).p; this.prog = Math.min(clamp((r.p - this.p0) / (.95 - this.p0)), lo.y > top + .02 ? 1 : .96); /* 最低處還擋不住水就不算滿，提示和幫手才會繼續 */ this.quality = this.flood < .02 ? 1 : .5; }
    if (over > .01) { this.flood = Math.min(1, Math.max(-.3, this.flood) + clamp(over * 1.6, .05, .9) * dt * .055); if (Math.random() < .9) { const x = lo.x + (Math.random() - .5) * 1.6; for (const z of [1.2, -.5, -2]) this.fx.puffs.splash(x, s.height(x, z) + .1, z, (Math.random() - .5), .8, -3.2, .75, .5); } const i = Math.round((lo.x - s.ox) / s.cell); for (let k = 0; k < 3; k++) { const j = Math.round((lerp(.4, 4, Math.random()) - s.oz) / s.cell), id = j * s.S + i + ((Math.random() * 3) | 0) - 1; const e = Math.min(.05, clamp(over, 0, .5) * dt * 1.0); s.h[id] -= e; s.l[id] = Math.max(0, s.l[id] - e); s.touch(i - 1, j - 1, i + 1, j + 1); } if (!this.overW) { this.overW = true; this.hud.toast('drop', '', true, 2200); this.snd.play('siren'); this.shake = .3; } } else { this.overW = false; if (this.flood > -.5) this.flood -= dt * .006; }
    if (this.flood > .42) { this.acc++; if(this.save.precise) this.fail('淹水了','drop'); else { this.flood=0; this.level-=.4; } return; }
    { const E = this.m.excavator; this.hand = Math.max(this.hand - dt * .015, .05 * clamp(E.fill / E.cap)); } this.hud.objective(['excavator'], this.prog >= 1 ? 1 : Math.min(.98, this.prog + this.hand)); this.hud.meter({ v: clamp((this.level + 1.4) / 4), line: clamp((lo.y + 1.4) / 4), bad: over > 0 });
    if (this.prog >= 1 && lo.y > top + .02) { if (t < PEAK) { this.surge += dt * 100; } else this.complete(); } else if (t > PEAK + 45 && over < 0 && this.prog > 0 && !this.teach.need('dump')) this.complete();
    // 支援車隊一直送土來
    const T = this.m.truck, S = this.npcS; this.npcT -= dt;
    if (S === 0) { T.dumpWanted = T.vol > .05; if (!T.dumpWanted && T.tilt < .15) { T.follow([[-20.5, -11.5], [-24, -16], [-21, -22.5], [-12, -27], [-2, -31], [0, -62]]); this.npcS = 1; } }
    else if (S === 1 && !T.path) { this.npcS = 2; this.npcT = 4; } else if (S === 2 && this.npcT <= 0) { if (s.height(-10.4, -9.7) < 1.9) { T.setFill(T.cap); T.place(0, -56, 0); T.follow([[0, -30], [-1.5, -19], [-5.5, -12], [-10, -9.8], [-15, -9.8]]); this.snd.play('horn', .5); this.npcS = 3; } else this.npcT = 4; } else if (S === 3 && !T.path) this.npcS = 0; void D;
    this.thunderT -= dt; if (this.thunderT < 0) { this.thunderT = 7 + Math.random() * 12; this.sky.flash = 1; this.later(.5 + Math.random() * 1.6, () => this.snd.play('thunder', .5 + Math.random() * .5)); }
  }
  weather(dt: number) { const r = world.rain; if (r <= .01) return; this.ter.soil.wet = damp(this.ter.soil.wet, .9, .1, dt); world.wet = damp(world.wet, 1, .2, dt); this.rainN += dt * 260 * r * this.fx.puffs.scale; const e = this.cam.position; while (this.rainN > 1) { this.rainN--; if (Math.random() < .13) { const a = Math.random() * 6.28, d = 2 + Math.random() * 14, x = e.x + Math.sin(this.camYaw()) * 9 + Math.sin(a) * d, z = e.z + Math.cos(this.camYaw()) * 9 + Math.cos(a) * d, y = this.ter.groundAt(x, z); this.fx.puffs.add(x, Math.max(y, z > 4 ? this.level : -9) + .05, z, 0, .5, 0, .12, .8, .3, .22, [.75, .8, .84]); } } }
  camYaw() { return Math.atan2(this.cLook.x - this.cEye.x, this.cLook.z - this.cEye.z); }

  // ───────── 鏡頭 ─────────
  camSnap() { this.camera(1, true); this.crowd.update(0); } private eyeT = new Vector3(); private lookT = new Vector3();
  camera(dt: number, snap = false) {
    const m = this.m[this.active], i = this.inp; let E = this.cEye, L = this.cLook; if (!this.film && this.state !== 'cine') {
      i.orbit.x=i.orbit.y=i.zoom=0;
      const veh=this.active==='truck'||this.active==='dozer';
      this.userOrbit-=dt;
      const lead=veh && this.stalled>=6 && this.target && !this.teach.touching ?
        wrapPi(Math.atan2(this.target.x-m.x,this.target.z-m.z)-m.yaw-CAMERA[this.active][2]) :
        this.mission===2 && this.state==='play'?this.haul.turn:0;
      if (veh && this.userOrbit < 0 && (Math.abs(m.v) > .3 || lead)) this.camY = damp(this.camY, lead, lead ? 2.2 : 1.2, dt); else if (this.lost && this.userOrbit < 0) this.camY = damp(this.camY, 0, 1.4, dt); if (this.active === 'port' && this.userOrbit < 0 && (this.state === 'play' || this.state === 'free' && this.mission === SHIPS) && this.harbor.aiming) { this.camY = damp(this.camY, 0, 1.4, dt); this.camP = damp(this.camP, .42, 1.4, dt); this.camD = damp(this.camD, DIST.port, 1.4, dt); } { const X = this.m.excavator, on = this.active === 'excavator' && this.state === 'play' && !this.real, p = !on ? 0 : X.phase === 'bite' || X.phase === 'drag' ? 1 : X.phase === 'move' && Math.hypot(X.tip.x - X.dig0.x, X.tip.z - X.dig0.z) < 1.8 ? .6 : X.phase === 'lift' ? .8 : X.phase === 'dump' ? .45 : this.trim ? .7 : 0; this.push = snap ? 0 : damp(this.push, p, p > this.push ? 3.4 : 1.3, dt); }
      const eye = this.eyeT.setAll(0), look = this.lookT.setAll(0);
      if(this.park) { this.park.camera(eye,look); snap=true; }
      else if(this.rescue) { this.rescue.camera(eye,look); snap=true; }
      else if (this.tunnel) { this.tunnel.site.camera(eye, look); snap = true; }
      else if (this.demolition) { this.demolition.camera(eye, look); snap = true; }
      else if (this.mission === CARGO && this.state === 'free') {
        const w = Math.max(1, (view.w - view.sl - view.sr) / view.h);
        // 讓外側貨櫃的遠角與隔壁的近角在水平方向也能分開。
        const dist = Math.max(14, 9.7 / (Math.tan(.41) * w));
        look.set(-4, 4.1, -21); eye.set(-4, 4.1 + Math.sin(.44) * dist, -21 - Math.cos(.44) * dist);
        snap = true;
      } else if (this.state === 'result' && this.mission === TOWN) { this.resT += dt; this.town.resultCam(this.resT, eye, look); } else if (this.state === 'result' && this.mission === 1) { this.resT += dt; const a = -.5 + Math.min(.5, this.resT * .012), k = 5.2 * smooth(0, 1.6, this.resT), sx = Math.cos(a) * k, sz = -Math.sin(a) * k; look.set(sx, .8, sz); eye.set(sx + Math.sin(a) * 13.5, 6.5, sz + Math.cos(a) * 13.5); } else if (this.state === 'title' && isPort(this.mission)) this.harbor.titleCam(this.clock, eye, look); else if (this.state === 'result' && isPort(this.mission)) { this.resT += dt; this.harbor.resultCam(this.resT, eye, look); } else if (isPort(this.mission)) { const o = this.harbor.shot(dt, look), a = o.a + this.camY, p = clamp(o.p + this.camP - .42, .08, 1.4), D = o.D * clamp(this.camD / DIST[this.active], .6, 1.5); eye.set(look.x - Math.sin(a) * Math.cos(p) * D, look.y + Math.sin(p) * D, look.z - Math.cos(a) * Math.cos(p) * D); } else if (this.state === 'title' && this.mission === VISIT) this.town.titleCam(this.clock, eye, look); else if (this.state === 'title' && (this.mission !== 1 || this.stage)) { const q = this.m[this.active], [sx, sy, sz, yw, r, pt] = VIEW[this.mission >= 6 ? 1 : 0] ?? [q.x, q.y + 1.4, q.z, .7, 14, .24], a = yw + Math.sin(this.clock * .07) * .12, k = clamp(view.w / view.h * .5, .5, 1.1) * r * .3; look.set(sx - Math.cos(a) * k, sy, sz + Math.sin(a) * k); eye.set(look.x - Math.sin(a) * Math.cos(pt) * r, sy + Math.sin(pt) * r, look.z - Math.cos(a) * Math.cos(pt) * r); }
      else if (this.state === 'title') { const w = Math.sin(this.clock * .07), wide = view.w / view.h; eye.set(11.6 - w * .8, 2.9 + w * .25, -2.2 + w * 1.7); look.set(0, 2.35, -.6 - clamp(wide * 1.75, 1.6, 3.9)); }
      else {
        const [fw, up, off, pp] = CAMERA[this.active]; let a = m.yaw + off + this.camY, p = this.camP + pp * .4; let D = this.camD * (1); look.set(m.x + Math.sin(m.yaw) * fw, m.y + up, m.z + Math.cos(m.yaw) * fw); if (this.gigs.here && this.active === 'truck') { p -= .2; look.x += Math.sin(m.yaw) * 4; look.z += Math.cos(m.yaw) * 4; } if (this.mission >= 6) { const v = (this.site as Hillside).view(this.active, look, a, p); a = v.a; p = v.p; D *= v.D; } else { if (this.active === 'crane') { const H = m.hook, G = isFree(this.mission) ? null : this.coach.lift(), gx = G?.x ?? H.x, gz = G?.z ?? H.z, sep = Math.hypot(gx - H.x, gz - H.z), nr = smooth(15, 2, sep), u = m.load_ ? lerp(.25, .5, nr) : .6; look.set(lerp(H.x, gx, u), m.load_ ? clamp(m.load_.mesh.position.y * .62 + 2, 3.2, 8.4) : 3.2, lerp(H.z, gz, u)); a = -.95 + this.camY; p = this.camP * .95 - .04 - .06 * nr; if (!isFree(this.mission)) D *= (13.5 + Math.min(30, sep) * .32) / 34; } if (this.active === 'pump') { look.set(1.4, .8, .8); a = -.55 + this.camY; p = this.camP + .1; } } const w = this.active === 'excavator' ? BENCH[this.mission] : undefined; this.benched = !!w || this.active === 'excavator' && (this.mission === 9 || this.mission === TOWN); if (w) { const [wx, wz, a0, u, pt, dd] = w, dx = wx - m.x, dz = wz - m.z, d = Math.hypot(dx, dz); let q = a0; if (d > 2.5) { const g = Math.atan2(dx, dz), e = wrapPi(q - g); if (Math.abs(e) < .72) q = g + (e < 0 ? -.72 : .72); } a = q + this.camY; p = this.camP + pt; D = this.camD * (1) * dd * (1 + clamp(d - 7, 0, 12) * .05); look.set(lerp(m.x, wx, u), m.y + .5, lerp(m.z, wz, u)); } if (this.active === 'excavator' && this.push > .01) { const b = m.bucketAt(), k = this.push * .3; D *= 1 - .24 * this.push; look.set(lerp(look.x, b.x, k), look.y, lerp(look.z, b.z, k)); } eye.set(look.x - Math.sin(a) * Math.cos(p) * D, look.y + Math.sin(p) * D, look.z - Math.cos(a) * Math.cos(p) * D);
      }
      if (this.mission === 2 && this.active === 'truck' && this.state !== 'title') { const k = smooth(8, 4, Math.abs(eye.x - LOAD.x)) * smooth(7, 3.5, Math.abs(eye.z - LOAD.z)); eye.z -= 7.5 * k; eye.y += 1.5 * k; this.loadK = snap ? 0 : damp(this.loadK, this.signal.on_ ? 1 : 0, 3, dt); if (this.loadK > .01 && this.userOrbit <= 0) { const q = this.loadK, y = this.ter.groundAt(LOAD.x, LOAD.z); eye.set(lerp(eye.x, LOAD.x + 9.4, q), lerp(eye.y, y + 4.6, q), lerp(eye.z, LOAD.z + 6.8, q)); look.set(lerp(look.x, LOAD.x + .4, q), lerp(look.y, y + 2.9, q), lerp(look.z, LOAD.z, q)); } }
      if (!this.park && !this.rescue && (this.state === 'play' || this.state === 'free') && this.active !== 'port' && this.intro <= 0 && this.userOrbit <= 0) this.keep(eye, look);
      eye.y = Math.max(eye.y, this.ter.groundAt(eye.x, eye.z) + .9);
      const focus=this.park || this.rescue?undefined:this.target;
      if(i.left || i.point || this.hud.touching) this.intro=0;
      if(this.intro>0) this.intro=Math.max(0,this.intro-dt/1.25);
      if((this.tunnel && !this.tunnel.end && this.tunnel.step==='spin' || this.demolition && this.prog<1) && this.intro>0) Vector3.LerpToRef(eye,look,.08*smooth(.05,.88,this.intro),eye);
      if(focus && !this.film && !this.inp.point && (this.intro>0 || this.glance>0)) {
        const k=this.intro>0?smooth(.06,.66,this.intro):.35*Math.sin(Math.PI*this.glance);
        if(this.mission===2 && !this.stage && this.intro>0) {
          eye.x=lerp(eye.x,LOAD.x+10,k); eye.y=lerp(eye.y,9,k); eye.z=lerp(eye.z,LOAD.z+10,k);
        }
        Vector3.LerpToRef(look,focus,k,look);
        Vector3.LerpToRef(eye,look,k*.24,eye);
      }
      const slow = this.active === 'crane' && this.state === 'play' && this.userOrbit <= 0, rt = slow ? 2.2 : this.state === 'title' ? 30 : 5; if (snap) { E.copyFrom(eye); L.copyFrom(look); } else { const k = 1 - Math.exp(-rt * dt); Vector3.LerpToRef(E, eye, k, E); Vector3.LerpToRef(L, look, this.camMode === 1 || slow ? k : 1 - Math.exp(-7 * dt), L); }
    }
    this.shake = Math.max(0, this.shake - dt); const s = this.park?0:this.shake * .22 + m.load * (this.active === 'excavator' && m.phase === 'drag' ? .012 : .004); this.cam.position.set(E.x + (Math.random() - .5) * s, E.y + (Math.random() - .5) * s, E.z + (Math.random() - .5) * s); this.cam.setTarget(L); this.cam.fov = .82;
    this.cam.rotation.z=0;
    if(this.park?.rideView){
      const {site,rideView}=this.park;
      this.cam.fov+=(.18+.16*site.descent)*rideView;
      this.cam.rotation.z=site.bank*rideView;
    }
    // FreeCamera 只在側傾值改變時更新 upVector，拉遠轉向時不能沿用車上的上方向。
    if(!this.cam.rotation.z)this.cam.upVector.set(0,1,0);
    if (this.dbg) { E.set(this.dbg.e[0], this.dbg.e[1], this.dbg.e[2]); L.set(this.dbg.l[0], this.dbg.l[1], this.dbg.l[2]); this.cam.position.copyFrom(E); this.cam.setTarget(L); this.cam.fov = this.dbg.f ?? .8; } if (this.shN++ % (this.state==='title' ? Math.max(3,this.shadowEvery) : this.shadowEvery) === 0) { const su = this.sky.sun, c = this.shadowC(); su.direction.scaleToRef(-70, su.position); su.position.addInPlace(c); this.onShadow?.(); }
  }
  /** 現在該按的地方 */ aimP: Vector3 | null = null; /** 裝料時鏡頭移到側面多少 */ private loadK = 0; private tapT = 0; signal!: Signal & { on_?: boolean };
  /** 該按的地方不能落在按鈕、進度條或搖桿底下：會落進去就把鏡頭平移過去一點 */
  private forwardV = new Vector3(); private rightV = new Vector3(); private upV = new Vector3(); private delta = new Vector3();
  private keep(eye: Vector3, look: Vector3) {
    const P = this.aimP; if (!P) return; const f = look.subtractToRef(eye, this.forwardV).normalize(), r = Vector3.CrossToRef(Vector3.UpReadOnly, f, this.rightV).normalize(), u = Vector3.CrossToRef(f, r, this.upV), d = P.subtractToRef(eye, this.delta), z = Vector3.Dot(d, f); if (z < 3) return; const W = view.w, H = view.h, k = H / 2 / (z * Math.tan(.41)), sx = W / 2 + Vector3.Dot(d, r) * k, sy = H / 2 - Vector3.Dot(d, u) * k, mx = (sx - clamp(sx, W * (this.mission === 4 ? .38 : .31), W - view.sr - 152)) / k, my = (clamp(sy, 112, H * .62) - sy) / k; if (!mx && !my) return; const s = r.scaleInPlace(clamp(mx, -9, 9)).addInPlace(u.scaleInPlace(clamp(my, -7, 7))); eye.addInPlace(s); look.addInPlace(s);
  }
  dbg: { e: number[]; l: number[]; f?: number } | null = null;
  /** 影子每幾格重畫一次；光源位置只在重畫那格移動，影子才不會漂 */
  shadowEvery = 1; private shN = 0; onShadow?: () => void;
  shadowR = 26;
  private shadowCenter = new Vector3();
  shadowC() { const E = this.cEye, L = this.cLook, c = L.subtractToRef(E, this.shadowCenter), l = c.length(); c.scaleInPlace(Math.min(1, 20 / Math.max(1, l)) * Math.min(1, l / 14)).addInPlace(E); if (this.active === 'crane' || this.film) c.copyFrom(L); if (this.state === 'cine' && this.mission === 10) c.set(2, 0, -2); const q = this.shadowR * 2 / 1024 * 4; c.x = Math.round(c.x / q) * q; c.z = Math.round(c.z / q) * q; c.y = 0; return c; }
  // 全畫布相機。直接從裁切空間換算 CSS 座標，省下每個標記兩次矩陣相乘。
  screen(p: Vector3) {
    const e = this.scene.getEngine(), v = Vector3.TransformCoordinatesToRef(p, this.scene.getTransformMatrix(), this.tmp);
    return { x: (1 + v.x) * view.w * .5, y: (1 - v.y) * view.w * .5 * e.getRenderHeight() / e.getRenderWidth(), z: e.isNDCHalfZRange ? v.z : (1 + v.z) * .5 };
  }
  private cameraCoord(p: Vector3, i = 8) {
    const m = this.cam.getWorldMatrix().m, e = this.cam.position;
    return (p.x-e.x)*m[i] + (p.y-e.y)*m[i+1] + (p.z-e.z)*m[i+2];
  }

  // ───────── 提示與按鈕 ─────────
  private rearSide = 1;
  private traceTo = 0; private deferHint = false; private ovN = 0;
  private hitStop=0;
  success() {
    if(this.hitStop>0) return;
    this.glance=1; this.hitStop=.115;
    this.hud.celebrate?.(); this.snd.play('step',.65); this.buzz(14);
  }
  overlay(dt: number) {
    this.deferHint=false;
    if (this.state === 'free' && this.mission === CARGO) { this.cargo.update(dt); return; }
    if(this.state!=='play' && this.state!=='free') return;
    if(this.won) { this.hideGuide(); return; }
    const h=this.hud,m=this.m,k=this.active,E=m.excavator,T=m.truck,i=this.inp,W=view.w,H=view.h;
    h.flag('sea',k==='port');
    h.stick('sl', this.driving ? {x:i.left?.x??i.base.x,y:i.left?.y??i.base.y,dx:i.left?.dx??0,dy:i.left?.dy??0}:null);
    if (k === 'excavator' && (E.fill > .02 || E.phase === 'drag')) { const s = this.screen(E.bucketWorld()); h.gauge(s.z > 0 && s.z < 1 ? { x: Math.max(96, s.x + 54), y: Math.max(92, s.y - 34), v: clamp(E.fill / E.cap) } : null); } else if (k === 'truck' && T.vol > .1 && this.mission === 2) { const c = T.bedCenter(); c.y += 2.6; const s = this.screen(c); h.gauge({ x: s.x, y: s.y, v: clamp(T.vol / T.cap) }); } else h.gauge(null); h.lmi(k === 'crane' && (this.real || m.crane.ratio > .7) ? m.crane.ratio : null); if (this.mission !== 4 && this.mission !== 9 && this.mission !== 7 && this.mission !== TOWN && this.mission !== PORT && !this.harbor.lighting) h.meter(null);
    let ax: Axis | null = null, tag: Tag = null, A: Vector3 | null = null, B: Vector3 | null = null, pad: Pad = '', via: Vector3[] | undefined, hk = ''; const free = this.state === 'free', S2 = this.teach, need = (q: string) => S2.need(q);
    if (this.state === 'play' && !this.won && !this.trim) {
      S2.update(dt, this.hk, this.pd);
      if (this.mission === 1 && !this.stage) { const full = this.full, c = this.v1(T.bedCenter()); c.y += 1.2; const park = !T.path && !T.auto; if (full && !park) tag = { p: this.v2(-6.5, 2.4, -2.7), t: 'clock' }; else if (full) { A = B = c; tag = { p: c, t: 'dump' }; hk = 'dump'; } else { const q = this.digAt() ?? [PIT.cx, PIT.cz + .8]; A = B = this.v2(q[0], .1, q[1]); tag = { p: A, t: '' }; hk = 'dig'; } }
      else if (this.mission === 1) { const q = this.lowPour(); A = this.v1(PIT.cx - 1.6, -.4, PIT.cz); B = this.v2(PIT.cx + 1.6, -.4, PIT.cz); tag = { p: this.v3(q[0], -.1, q[1]), t: '' }; hk = 'pour'; }
      if (this.mission === 2 && !this.stage) { const want = T.vol < T.cap * .5, hx = HOLES[+this.holeDone[0]], H2 = this.haul; if (H2.loading) tag = { p: this.v1(LOAD.x, 4.4, LOAD.z), t: 'clock' }; else if (want && !this.dumped) tag = { p: this.v1(LOAD.x, 4.4, LOAD.z), t: '' }; else tag = { p: this.v1(hx[0], this.ter.groundAt(hx[0], hx[1]) + 1.2, hx[1]), t: 'tip' }; if (!T.auto && !H2.loading && !T.dumpWanted && !T.pouring) { if (this.nearHole && T.vol > 1 && Math.abs(T.v) < .6) { pad = 'hold'; hk = 'unload'; } else if (H2.rev) { pad = 'back'; hk = 'back'; } else { pad = 'drive'; hk = 'drive'; } } }
      else if (this.mission === 2) { const r = this.haul.rev, e = this.haul.pts[this.haul.pts.length - 1]; pad = r ? 'back' : 'drive'; hk = r ? 'pull' : 'push'; if (!e) tag={p:this.v1(m.dozer.x,.8,r?-22:-1.8),t:"dozer"}; else tag = { p: this.v1(e[0], this.ter.groundAt(e[0], e[1]) + .8, e[1]), t: '' }; }
      if (this.mission === 3) { const C = m.crane, g = C.load_, n = this.girders.find(q => !q.placed); if (!g && n) { const p = this.v1(n.mesh.position); tag = { p: this.v2(p.x, p.y + 1, p.z), t: '' }; A = B = p; hk = 'hook'; } else if (g) { A = B = this.v1(GIRX[this.placed], GTY + .4, GTZ); tag = { p: A, t: '' }; hk = 'place'; } }
      if (this.mission === 4) { if (k === 'excavator' && this.full) { const lo = this.lowest(); A = B = this.v1(lo.x, lo.y + .7, 2.2); tag = { p: A, t: 'dump' }; hk = 'dump'; } else if (k === 'excavator' && this.prog < 1) { const q = this.digAt() ?? [-10.5, -9.6]; A = B = this.v1(q[0], this.ter.groundAt(q[0], q[1]) + .3, q[1]); tag = { p: A, t: '' }; hk = 'dig'; } else if (k === 'dozer') { const lo = this.lowest(); tag = { p: this.v1(lo.x, lo.y + .7, 2.2), t: '' }; pad = 'b:m:excavator'; hk = 'swap'; } }
      if (this.mission >= 6) { const q: any = (this.site as Hillside).hint(i); ({ tag, A, B, pad, via } = q); hk = q.k ?? ''; }
      if (this.burst) { pad = 'b:valve'; hk = 'valve'; tag = { p: this.v3(this.burst.x, this.burst.y + 1.4, this.burst.z), t: 'valve' }; }
    } else if (free) {
      S2.update(dt, this.hk, this.pd); if (this.mission === VISIT) { tag = this.town.courierTag(); if (tag) {
        const angle = wrapPi(Math.atan2(tag.p.x - T.x, tag.p.z - T.z) - T.yaw);
        S2.steer(this.town.parking ? null : angle, dt);
        if (Math.abs(angle) > 2.8) pad = hk = 'back';
        else if (Math.abs(angle) > .32) { pad = 'axis'; hk = 'turn'; ax = [hk, 'l', Math.sign(angle) * .8, -.6]; }
        else pad = hk = 'drive';
      } else S2.steer(null, dt); if (k === 'truck' && this.town.parking) { pad = 'park'; hk = 'park'; } } else if (this.mission === SHIPS) { const q = this.harbor.hint(); ({ tag, A, B, via, pad } = q); hk = q.k ?? ''; } else if (this.gigs.here) { const q = this.gigs.hint(dt); tag = q.tag; if (q.hole && E.loaded) { pad = 'b:dump'; hk = 'holeDump'; } else if (q.hole) { A = B = this.v1(q.hole[0], this.ter.groundAt(q.hole[0], q.hole[1]) + .2, q.hole[1]); hk = 'hole'; } }
      if (!hk && this.driving) { hk='drive'; pad='drive'; }
    }
    if(this.guided && this.full && !this.burst) { hk='dump'; pad=''; A=B=tag?.t==='clock'?null:tag?.p??null; }
    if(this.active==='pump' && tag) A=B=tag.p;
    if(k==='crane' && hk==='place' && m.crane.load_) B=A;
    if(!tag && A) tag={p:A,t:''};
    const vehicle = m[k], ship=k==='port' && (this.mission===SHIPS || this.mission===24 && this.stage) ? this.harbor.ship:null;
    const origin=ship || (k==='crane'?m.crane.hook:this.mission===2 && !this.stage && T.vol>T.cap*.5?T.rearWorld():vehicle);
    if(!tag && this.mission===VISIT) { this.target=undefined; this.hideGuide(); h.hand(null); h.actions([]); this.hk=this.action=''; return; }
    if(!tag && this.target) tag={p:this.target,t:'clock'};
    if(!tag && Number.isFinite(origin.x)) tag={p:new Vector3(origin.x,(vehicle.y||0)+1,origin.z+2),t:'clock'};
    const act:Act[]=[];
    if(this.burst) act.push({id:'valve',icon:'valve',label:'關水閥'});
    else if(k==='port') {
      const a=this.harbor.acts().find(a=>!a.disabled && a.id!=='undoPier' && (a.id!=='gobuild'||a.hot));
      if(a) act.push(a);
    }
    else if(hk==='unload') act.push({id:'dump',icon:'tip',label:'卸土'});
    else if(hk==='hammer' && !m.piler.one) act.push({id:'pour',icon:'hammer',label:'落錘'});
    else if(hk==='dump' && tag?.t!=='clock' && !this.once?.dump && !this.coach.on) act.push({id:'dump',icon:'dump',label:'倒土'});
    else if(hk==='holeDump') act.push({id:'dump',icon:'dump',label:'倒土'});
    else if(!this.coach.on && !this.once && !this.onceC?.hit && !this.busyArm(k) && !this.running && !i.point) {
      if(hk==='hole' || hk==='dig' && this.guided) act.push({id:'work',icon:'excavator',label:'挖土'});
      if(hk==='pour' && k==='pump') act.push({id:'work',icon:'pump',label:'灌漿'});
      if(hk==='hook'||hk==='place') act.push({id:'work',icon:hk==='hook'?'hook':'crane',label:'吊裝'});
      if(hk==='pileAim') act.push({id:'work',icon:'piler',label:'就位'});
    }
    if(act[0]) act[0].hot=true;
    this.action=act[0]?.id??''; h.actions(act);
    if(pad==='hold') pad=this.action?('b:'+this.action as Pad):'';
    if(k==='port' && hk==='pour' && this.action) pad='b:pour';
    if(hk!==this.hk){
      if(!this.coach.on) this.coach.still=0;
      this.tutT=0;
    }
    this.hk=hk; this.pd=pad;
    if(!this.auto && !this.won && !this.trim && (!free || this.mission===SHIPS)) {
      this.coach.update(dt,tag?.p??null,!!hk && (!this.driving || hk==='unload' || k==='port') && !this.running,hk);
    }
    const idle=this.coach.still>=3 || this.stalled>=3 || free && (hk==='hole' || hk==='holeDump');
    h.flag('big',false);
    const aim0=A??tag?.p??null;
    if(aim0 && k==='excavator') { this.aimV.copyFrom(aim0); this.aimF=this.full; } else this.aimF=null;
    this.aimP=k==='excavator'||k==='crane'||k==='piler'||k==='pump'?tag?.p??null:null;
    if(this.trim || this.mission===TOWN && this.town.busy || isPort(this.mission) && this.harbor.inCutscene) this.hideGuide();
    else if(tag && Number.isFinite(origin.x)) {
      const to=this.target??=new Vector3(); to.copyFrom(tag.p);
      const d=hk==='go' && (this.mission===23 || this.mission===STRAIT) ? this.harbor.remaining : Math.hypot(to.x-origin.x,to.z-origin.z);
      const leg=this.mission+'/'+this.stage+'/'+this.loads+'/'+(this.driving && k==='truck'?+(T.vol>T.cap*.5):0)+'/'+hk;
      if(leg!==this.lastLeg) {
        this.best=Infinity; this.lastLeg=leg; this.stalled=0;
        this.assisting=false;
        if(!this.driving || hk==='unload') this.travel=false;
      }
      if(d<this.best-.65) {
        this.best=d; this.stalled=0;
        if(this.driving && this.bell<=0 && this.intro<=0) {this.snd.play('step',.2,1.4-clamp(d/40)*.6);this.bell=.25+clamp(d/32);}
      } else if(this.driving) this.stalled+=dt;
      this.bell-=dt;
      const screen=this.screen(to), side=i.mirror?-1:1;
      const kind=tag.t || act[0]?.icon || (k==='port'?ship?'ship':this.mission===21?'dredger':'hammer':k);
      // 正後方的目標在鏡頭中線附近時沿用上次方向，避免每格左右跳邊。
      const sideDist=this.cameraCoord(to,0);
      if (Math.abs(sideDist)>.8) this.rearSide=Math.sign(sideDist);
      const back=this.cameraCoord(to)<.5 ? this.rearSide:0;
      const start=this.screen(this.a4.set(origin.x,origin.y||0,origin.z));
      const actor=k==='port' ? start : this.screen(this.a4.set(vehicle.x,vehicle.y+1.3,vehicle.z));
      const mark=this.marker=waypoint(screen,kind,d,back,this.driving?-side:0,this.action?side:0,actor,this.marker,dt);
      const path:Point[]=[start.z>0 && start.z<1?start:{x:W*.5,y:H*.78}];
      if(via) for(const p of via) path.push(this.screen(p));
      else if(ship?.path.length && hk!=='beacon') {
        for(let j=0;j<ship.path.length;j+=Math.ceil(ship.path.length/12)) {
          const [x,z]=ship.path[j]; path.push(this.screen(this.a4.set(x,.25,z)));
        }
      }
      else if(this.mission===2 || free && this.gigs.here && k==='truck') {
        const pts=this.mission===2?this.haul.pts:this.gigs.path(origin.x,origin.z);
        for(let j=this.mission===2?1:0;j<pts.length;j+=Math.max(1,Math.floor(pts.length/9))) {
          const [x,z]=pts[j], p=this.screen(this.a4.set(x,this.ter.groundAt(x,z)+.25,z));
          if(this.mission===2 && !this.stage && (T.vol>T.cap*.5 ? z>=to.z : x<=to.x)) break;
          if(p.z>0 && p.z<1) path.push(p);
        }
      }
      path.push(mark.rot?mark:screen);
      h.guide(mark,path,idle);
      h.flag('lead',this.stalled>=6 || this.coach.still>=6);
      if(this.driving && pad!=='park' && hk!=='unload' && !this.haul.loading && !this.travel && !this.assisting) {
        const a=wrapPi(Math.atan2(to.x-origin.x,to.z-origin.z)-this.camYaw());
        if(!need(hk) || d<6 || hk==='pull'){ A=B=to; pad=''; }
        else {ax=[hk,'l',Math.sin(a),-Math.cos(a)]; pad='axis';}
      }
      if(this.driving && (mark.rot || A===to) && !this.action && !this.travel && !this.assisting && !this.haul.loading && this.intro<.05) {
        this.tutT=(this.tutT+dt)%1.4; h.hand(mark.x,mark.y,this.tutT>.28 && this.tutT<.6);h.aid(false);return;
      }
      if(mark.rot && !this.driving && this.action) { pad=('b:'+this.action) as Pad; A=B=null; }
    }
    if(via && via.some(p=>{const s=this.screen(p);return s.z<=0 || s.z>=1 || s.x<32 || s.x>W-44 || s.y<88 || s.y>H-58 || !this.harbor.onSea(s.x,s.y);})) { A=B=null; via=undefined; this.tutT=0; }
    if(this.auto || this.intro>.05 || !need(hk) && !idle && hk!=='sail' && hk!=='beacon' || this.busyArm(k) || this.once || this.onceC?.hit ||
      this.running || S2.going || k==='port' && this.harbor.drawing || this.travel || this.assisting) {
      A=B=null; pad=''; via=undefined;
    }
    if((hk==='pier'||hk==='movePier') && A && B) {
      for(const p of [A,B]) {const s=this.screen(p); if(h.overActions(s.x,s.y)||s.y<72||s.y>H-8) {this.userOrbit=0; A=B=null; break;} }
    }
    h.aid(this.coach.on || this.assisting);
    this.gesture(S2.slow(hk)?dt*.5:dt,A,B,via,pad,tag?.p??null,ax);

  }
  // ───────── 操作示範 ─────────
  /** 剛才在示範哪個動作、怎麼按 */ private hk = ''; private pd: Pad = ''; /** 要點的東西在畫面外：左 -1、右 1 */ private lost = 0; /** 第 4 關的切換鈕出現過了 */ private sw4 = false;
  private a1 = new Vector3(); private a2 = new Vector3(); private a3 = new Vector3(); private a4 = new Vector3(); private put(v: Vector3, x: number | Vector3, y = 0, z = 0) { return typeof x === 'number' ? v.set(x, y, z) : v.copyFrom(x); }
  private v1(x: number | Vector3, y = 0, z = 0) { return this.put(this.a1, x, y, z); } private v2(x: number | Vector3, y = 0, z = 0) { return this.put(this.a2, x, y, z); } private v3(x: number | Vector3, y = 0, z = 0) { return this.put(this.a3, x, y, z); }
  /** 下一斗挖哪裡。挖到一半不換位置，標記才不會跳來跳去 */
  private dgP: V2 | null = null; digAt(f: () => V2 | null = () => this.coach.spot()) { const p = this.m.excavator.phase; if (!this.dgP || p !== 'bite' && p !== 'drag' && p !== 'lift') this.dgP = f(); return this.dgP; }
  /** 漿面還最低的地方，半秒看一次 */
  private lpT = -9; private lpQ: V2 = [0, 0]; lowPour(): V2 { if (Math.abs(this.clock - this.lpT) < .5) return this.lpQ; this.lpT = this.clock; const q = this.pour, C = this.concrete; let b = 9; if (C) for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) { const x = q.cx + i / 2 * (q.hx - .5), z = q.cz + j * (q.hz - .5), v = C.progress(x, z, .5, .5); if (v < b - .02) { b = v; this.lpQ = [x, z]; } } return this.lpQ; }
  /** 機具正在照剛剛的指令做，先不用再教 */
  private busyArm(k: Kind) { return k === 'excavator' && (this.m.excavator.phase === 'bite' || this.m.excavator.phase === 'drag' || this.m.excavator.phase === 'lift'); }
  /** 手指怎麼動：在世界裡點或拖、推搖桿、按鈕、滑天空。整個過程手都看得到，拖的方向另外用一排點和箭頭畫出來 */
  private dots: number[] = [];
  private gesture(dt: number, A: Vector3 | null, B: Vector3 | null, via: Vector3[] | undefined, pad: Pad, to: Vector3 | null, ax: Axis | null) {
    const h = this.hud, i = this.inp, k = this.active, m = this.m, W = view.w, H = view.h, sx = i.left?.x ?? i.base.x, sy = i.left?.y ?? i.base.y, D = this.dots; D.length = 0; const bot = this.coach.on ? this.bot : null, cx = (x: number) => clamp(x, 44, W - 40), cy = (y: number) => clamp(y, 84, H - 34);
    if (bot) { if (k === 'excavator' || k === 'crane') { const c = k === 'crane' ? this.craneT : null, s = this.screen(c ? this.a4.set(c.x, c.hy - (m.crane.load_ ? 3 : 4), c.z) : m.excavator.bucketAt()), x = cx(s.x), y = cy(s.y); /* 往哪動：從手指畫一排點到目標 */ if (to) { const e = this.screen(to), X = cx(e.x), Y = cy(e.y), L = Math.hypot(X - x, Y - y); if (L > 70) for (let q = 1; q <= 6; q++) { const u = lerp(46 / L, 1, q / 6); D.push(lerp(x, X, u), lerp(y, Y, u)); } } return h.hand(x, y, true, 1, -1, D); } if (k === 'truck' || k === 'dozer') return h.hand(sx + clamp(bot.ctl.steer, -1, 1) * 44, sy - clamp(bot.ctl.drive, -1, 1) * 44, true, 1); if (k === 'pump') { const s = this.screen(this.a4.set(this.autoP.x, -.2, this.autoP.z || this.pour.cz)); return h.hand(cx(s.x), cy(s.y), true, 1); } const q = bot.hold ? h.where('.hot') : null; return q ? h.hand(q.x, q.y, true, 1) : h.hand(null); }
    const stick = pad === 'drive' || pad === 'back', btn = pad === 'hold' ? h.where('.hot') : pad.startsWith('b:') ? h.where(`[data-a="${pad.slice(2)}"]`) : null, held = h.held.has('pour') || h.held.has('dump');
    // 做對了才讓開；碰錯地方、推錯方向，手還在，只是淡一點
    if (pad === 'park') return h.hand(sx, sy, false, 1, this.town.parkP);
    if (pad === 'axis' && ax) { const on=i.left, X=sx, Y=sy; this.tutT = (this.tutT + dt / 1.8) % 1; const t = this.tutT, u = smooth(.14, .46, t) - smooth(.86, 1, t); for (let q = 0; q < 4; q++) D.push(X + ax[2] * (30 + q * 15), Y + ax[3] * (30 + q * 15)); return h.hand(X + ax[2] * 46 * u, Y + ax[3] * 46 * u, t > .1 && t < .88, on ? .6 : 1, -1, D); }
    if (btn ? held : stick ? !!i.left && (pad === 'back' ? i.left.dy : -i.left.dy) > .3 : !(A && B)) return h.hand(null); const al = i.point || i.left ? .55 : 1;
    this.tutT = (this.tutT + dt / (btn ? 2 : stick ? 2 : pad ? 2.6 : via ? 4 : A === B ? 1.5 : 2.6)) % 1; const t = this.tutT;
    if(btn) return h.hand(btn.x,btn.y,t>.24 && t<.46,al);
    if (stick) { const n = pad === 'back' ? 1 : -1, u = smooth(.16, .5, t) - smooth(.86, 1, t); for (let q = 0; q < 4; q++) D.push(sx, clamp(sy + n * (34 + q * 20), 8, H - 10)); return h.hand(sx, sy + n * 46 * u, t > .1 && t < .88, al, -1, D); }
    if (via && via.length > 1) { const n = via.length - 1, u = n * clamp((t - .16) / .66), v = Math.min(n - 1, Math.floor(u)), s = this.screen(Vector3.LerpToRef(via[v], via[v + 1], u - v, this.a4)), x = s.x, y = s.y; for (const q of via) { const e = this.screen(q); D.push(e.x, e.y); } return h.hand(x, y, t > .12 && t < .86, t > .9 ? .6 : al, -1, D); }
    const a = this.screen(A!), x0 = a.x, y0 = a.y; if (A === B) return i.point && Math.hypot(i.point.x - x0, i.point.y - y0) < 60 ? h.hand(null) : (this.hx = cx(x0), this.hy = cy(y0), this.hT = this.clock, h.hand(this.hx, this.hy, t > .3 && t < .8, al)); const b = this.screen(B!), u = smooth(.2, .68, t) - smooth(.88, 1, t); for (let q = 1; q <= 6; q++) D.push(lerp(x0, b.x, q / 6), lerp(y0, b.y, q / 6)); h.hand(lerp(x0, b.x, u), lerp(y0, b.y, u), t > .12 && t < .86, t > .86 ? .6 : al, -1, D, this.hk === 'pier' || this.hk === 'movePier');
  }
  private benched = false; _ = [SURF, CREST, this.seenAt];
}
