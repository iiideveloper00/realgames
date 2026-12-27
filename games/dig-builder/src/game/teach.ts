import type { Game, Kind } from './game';

/** 雙搖桿：一次只教一個方向 [代號, 哪一根, x, y]。順序就是挖一斗、吊一件會用到的順序 */
export type Axis = [string, 'l' | 'r', number, number];
const AX: Partial<Record<Kind, Axis[]>> = {
  excavator: [['xturn', 'l', 1, 0], ['xdown', 'r', 0, -1], ['xin', 'l', 0, 1], ['xscoop', 'r', -1, 0], ['xup', 'r', 0, 1], ['xout', 'l', 0, -1], ['xtip', 'r', 1, 0]],
  crane: [['xcturn', 'l', 1, 0], ['xcfar', 'l', 0, -1], ['xcdown', 'r', 0, 1], ['xcup', 'r', 0, -1], ['xcnear', 'l', 0, 1]],
  dozer: [['xblade', 'r', 0, 1], ['xpush', 'l', 0, -1], ['xlift', 'r', 0, -1], ['xpull', 'l', 0, 1]]
}, TRACK: Axis[] = [['xtl', 'l', 0, -1], ['xtr', 'r', 0, -1]];
/** 這些教一次就好，不用每一關重來 */
const once = (k: string) => k[0] === 'x' || k === 'dumpb' || k === 'look';

/** 操作示範的規則：一次只教一個動作；玩家親手「做對」才算會，碰到、看到、系統代做、時間到都不算。
 * 會了就收起來，停住 5 秒會再出現；連錯三次也當作忘了，重新示範。每一關各記各的，換了機具、換了地方就再教一次。
 * 記在存檔的 seen 裡，格式「k:動作:關卡」（到處通用的動作關卡記 0） */
export class Teach {
  private known = new Set<string>(); private n: Record<string, number> = {}; private miss: Record<string, number> = {}; private full = false; private had = false; private hung = false; private placed = 0; private scoops = 0; private prog = 0; private fwd = 0; private rev = 0; private off = 0; private sw = 0; private ax = 0; private ran = 0; private run = 0; private orb = 0; private a0 = '';
  /** 這一斗是按倒土鈕倒的 */ btn = false;
  /** 還沒學會的動作：做錯幾次、手一直在動卻做不出來幾秒；系統帶過的是哪些 */ private bad: Record<string, number> = {}; private hard: Record<string, number> = {}; private led = new Set<string>(); /** 手剛離開兩秒內也算還在試（小朋友多半是一下一下點） */ private act = 0; private oldPoint: Game['inp']['point'] = null; private oldStick: Game['inp']['left'] = null; private oldHold = false; private pst = '';
  private sailTouch?: number; private sailX = 0; private sailY = 0;
  private steeringFor = 0; private lastAngle = 0; private wrongTurn = 0;
  pileInput = false;
  private prompt = ''; private elapsed = 0; get offerSimple() { return this.elapsed >= 22 && (this.elapsed - 22) % 8 < 2; }
  constructor(readonly g: Game) { }
  private tag(k: string) { return `k:${k}:${once(k) ? 0 : this.g.mission}`; }
  /** 進關、換階段：從這一關的紀錄開始算 */
  enter() { const g = this.g; this.sailTouch = undefined; this.steeringFor = this.lastAngle = this.wrongTurn = 0; this.pileInput = false; this.prompt = ''; this.elapsed = this.act = 0; this.oldPoint = this.oldStick = null; this.oldHold = false; this.known.clear(); for (const q of g.save.seen) { const [h, k, m] = q.split(':'); if (h === 'k' && (m === '0' ? once(k) : +m === g.mission)) this.known.add(k); } this.n = {}; this.miss = {}; this.bad = {}; this.hard = {}; this.led.clear(); this.btn = false; this.base(); this.fwd = this.rev = this.off = this.sw = this.ax = this.ran = this.run = this.orb = 0; }
  need(k: string) { return !this.known.has(k); }
  /** 真的試過還是不行（動手 25 秒沒做出來，或 12 秒裡錯了六次；帶過一次之後減半）：輪到系統帶他做這一步。完全沒碰不算，放著不動什麼都不會完成 */
  tired(k: string) { const z = this.led.has(k) ? .5 : 1; const h = this.hard[k] ?? 0; return !!k && this.need(k) && (k === this.prompt && (h > 25 * z || this.elapsed > 12 * z && (this.bad[k] ?? 0) >= 6 * z)); }
  /** 系統開始帶這一步：不記成學會，只是之後這一步不再卡住他 */
  lead(k: string) { this.elapsed = this.act = 0; this.led.add(k); this.bad[k] = this.hard[k] = 0; }
  /** 這一步還要不要「做對才往下」 */
  gate(k: string) { return this.need(k) && !this.led.has(k); }
  /** 做對一次。第一關的挖和倒各要兩次，其他一次就會 */
  did(k: string) {
    if (this.g.auto || this.g.coach.on || this.g.bot) return;
    if (k === this.prompt) { this.elapsed = this.act = 0; }
    this.miss[k] = this.bad[k] = this.hard[k] = 0; if (this.known.has(k)) return; const g = this.g; this.n[k] = (this.n[k] ?? 0) + 1; if (this.n[k] < (g.mission === 1 && (k === 'dig' || k === 'dump') ? 2 : 1)) return; this.known.add(k); const t = this.tag(k); if (!g.save.seen.includes(t)) g.save.seen.push(t); }
  /** 做錯一次：還沒學會的馬上重新示範；學會的連錯三次就當作忘了 */
  wrong(k: string) { const g = this.g; if (this.known.has(k)) { if ((this.miss[k] = (this.miss[k] ?? 0) + 1) < 3) return; this.known.delete(k); this.n[k] = 9; } else this.bad[k] = (this.bad[k] ?? 0) + 1; this.miss[k] = 0; g.coach.nag(); g.tutT = 0; }
  /** 暫停頁的「？」：這一關的動作從頭示範一次 */
  again() { const g = this.g, e = ':' + g.mission; g.save.seen = g.save.seen.filter(q => !(q.startsWith('k:') && (q.endsWith(e) || q.endsWith(':0')))); this.enter(); g.coach.reset(); }
  /** 拖著轉鏡頭（像素） */
  turn(px: number) { this.orb += Math.abs(px); if (this.orb > 60) { this.orb = 0; this.did('look'); } }
  /** 落錘：舉得剛好才算會 */
  hit(r: number, crack: boolean) { const g = this.g; if (g.coach.on || g.auto) return; !crack && r >= .8 && r <= 1.3 ? this.did('hammer') : this.wrong('hammer'); }
  /** 正在做對（漿在流、路在變平）：手先讓開 */
  get going() { return this.run > 0; }
  /** 雙搖桿現在該教的那個方向 */
  axis(k: Kind, tracks: boolean): Axis | null { return (tracks && k !== 'dozer' ? TRACK : AX[k])?.find(q => this.gate(q[0])) ?? null; }
  /** 搖桿有沒有往示範的方向推 */
  push(q: Axis) { const s = q[1] === 'l' ? this.g.inp.left : this.g.inp.right; return s ? s.dx * q[2] + s.dy * q[3] : 0; }
  private base() { const g = this.g, m = g.m, P = g.mission >= 21 && !!g.harbor.ship; /* 一打開就在港口時，船還沒蓋好 */ this.full = m.excavator.loaded; this.had = this.full; this.hung = g.has('crane') && !!m.crane.load_; this.placed = g.placed; this.scoops = P ? g.harbor.scoops : 0; this.prog = g.prog; this.a0 = g.active; this.pst = g.has('piler') ? m.piler.stage : ''; }
  /** 第一次送貨轉向：自己推對側、車有往前走，而且真的轉進直行範圍。 */
  steer(angle: number | null, dt: number) {
    const prev = this.lastAngle, g = this.g;
    this.lastAngle = angle ?? 0;
    if (angle === null || g.bot || g.auto || g.coach.on || Math.abs(prev) <= .32 || Math.abs(prev) > 2.8) {
      this.steeringFor = this.wrongTurn = 0; return;
    }
    const x = (g.inp.left?.dx ?? 0) + g.inp.axis('KeyA','KeyD') + g.inp.axis('ArrowLeft','ArrowRight');
    const push = Math.sign(prev) * x;
    this.steeringFor = push < -.2 || g.m.truck.v <= .15 ? 0 : push > .2 ? .3 : Math.max(0, this.steeringFor - dt);
    if (this.steeringFor > 0 && Math.abs(angle) <= .32) this.did('turn');
    this.wrongTurn = push < -.2 && Math.abs(angle) >= Math.abs(prev) ? this.wrongTurn + dt : 0;
    if (this.wrongTurn > 1.3) { this.wrongTurn = 0; this.wrong('turn'); }
  }
  /** hk、pad＝剛才在示範哪個動作、哪個方向 */
  update(dt: number, hk: string, pad: string) {
    const g = this.g, m = g.m, i = g.inp, a = g.active, P = g.mission >= 21 && !!g.harbor.ship, E = m.excavator; if (g.coach.on || g.auto || g.bot /* 教練剛做完的那一格也不算玩家的 */) { this.pileInput = false; this.base(); return; }
    const button = pad.startsWith('b:') ? pad.slice(2) : hk === 'unload' ? 'dump' : 'pour';
    const held = g.hud.held.has(button) || button === 'pour' && i.keys.has('Space');
    if (this.prompt !== hk) {
      this.oldPoint = i.point; this.oldStick = i.left; this.oldHold = held; this.prompt = hk; this.elapsed = this.act = 0;
    }
    if (!held) this.oldHold = false;
    if (hk && this.need(hk)) {
      this.elapsed += dt;
      if (this.elapsed >= 20 && this.elapsed - dt < 20) { g.tutT = 0; g.coach.nag(); }
    }
    const point = i.point && i.point !== this.oldPoint;
    const pressing = held && !this.oldHold;
    const steering = i.left && i.left !== this.oldStick && Math.hypot(i.left.dx, i.left.dy) > .2;
    const trying = hk === 'hammer' ? point || pressing : pad === 'hold' || pad.startsWith('b:') ? pressing :
      pad === 'drive' || pad === 'back' ? steering :
      hk === 'sail' ? i.point && i.point.t === this.sailTouch && g.harbor.addedPoint && Math.hypot(i.point.x - this.sailX, i.point.y - this.sailY) > 1 :
      hk === 'pour' || hk === 'roll' ? point || pressing || steering :
      hk === 'pileAim' ? point || steering : point;
    this.sailTouch = hk === 'sail' ? i.point?.t : undefined;
    if (hk === 'sail' && i.point) { this.sailX = i.point.x; this.sailY = i.point.y; }
    if (trying) this.act = 2; else this.act = Math.max(0, this.act - dt);
    if (hk && this.need(hk) && this.act > 0) this.hard[hk] = (this.hard[hk] ?? 0) + dt;
    if (this.a0 !== a) { this.a0 = a; this.fwd = this.rev = this.off = 0; }
    if (a === 'excavator') { const f = E.loaded; if (f && !this.full) this.did('dig'); this.full = f; if (f) this.had = true; else if (this.had && E.fill < .05) { this.had = false; this.did('dump'); if (this.btn) { this.did('dumpb'); if (g.gigs.here) this.did('holeDump'); } this.btn = false; } }
    if (g.has('crane')) { const L = !!m.crane.load_; if (L && !this.hung) this.did('hook'); this.hung = L; if (g.placed > this.placed) this.did('place'); } this.placed = g.placed;
    const up = Math.max(0, g.prog - this.prog); this.prog = g.prog; this.run -= dt; if ((a === 'pump' || g.mission === 22) && up && up < .2 && (i.point || i.left || g.hud.held.has('pour'))) { this.run = .8; this.ran += up; if (this.ran > .05) { this.ran = 0; this.did(a === 'pump' || P && !g.stage ? 'pour' : 'roll'); } }
    const ly = i.axis('KeyS', 'KeyW') - (i.left?.dy ?? 0), lx = i.axis('KeyA', 'KeyD') + (i.left?.dx ?? 0), on = Math.hypot(lx, ly) > .2; if (on && (a === 'truck' || a === 'dozer' || a === 'excavator')) { const v = m[a].v ?? 0, X = a === 'excavator'; if (v > .15 && (X || ly > .2)) this.fwd += v * dt; else if (v < -.15 && (X || ly < -.2)) this.rev -= v * dt; if (this.fwd > 4) { this.fwd = 0; this.did(a === 'dozer' ? 'push' : a === 'truck' ? 'drive' : 'walk'); } if (this.rev > 2) { this.rev = 0; this.did(a === 'dozer' ? 'pull' : X ? 'walk' : 'back'); } }
    if (hk && (!i.left || i.left !== this.oldStick) && g.state === 'play' /* 自由玩要倒車就倒車 */ && (pad === 'drive' && ly < -.4 || pad === 'back' && ly > .4 && (m[a].v ?? 0) > -.15)) { if ((this.off += dt) > 1.3) { this.off = 0; this.wrong(hk); } } else this.off = 0;   // 一直往反方向推
    if (a === 'crane' && on && (this.sw += dt) > .8) { this.sw = 0; this.did('swing'); }
    if (g.has('piler')) { const s = m.piler.stage; if (a === 'piler' && this.pst === 'walk') {
      if (on) this.pileInput = true;
      if (s !== 'walk') { if (this.pileInput) this.did('pileAim'); this.pileInput = false; }
    } this.pst = s; }   // 自己點的樁位，開到、對準了才算
    if (g.real) { const q = this.axis(a, g.stick2); if (q) { const v = this.push(q); this.ax = v > .55 ? this.ax + dt : 0; if (this.ax > .3) { this.ax = 0; this.did(q[0]); } } }
    if (P) { const h = g.harbor; if (h.scoops > this.scoops && h.byMe) this.did('scoop'); this.scoops = h.scoops; }
  }
}
