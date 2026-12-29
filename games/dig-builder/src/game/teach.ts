import type { Game } from './game';

/** 駕駛手勢的動作代號與螢幕方向。 */
export type Axis = [string, 'l', number, number];
/** 這些教一次就好，不用每一關重來 */
const once = (k: string) => k[0] === 'x' || k === 'dumpb' || k === 'look';

/** 操作示範的規則：一次只教一個動作；玩家親手「做對」才算會，碰到、看到、系統代做、時間到都不算。
 * 會了就收起來，停住 5 秒會再出現；連錯三次也當作忘了，重新示範。每一關各記各的，換了機具、換了地方就再教一次。
 * 記在存檔的 seen 裡，格式「k:動作:關卡」（到處通用的動作關卡記 0） */
export class Teach {
  private known = new Set<string>(); private n: Record<string, number> = {}; private miss: Record<string, number> = {}; private full = false; private had = false; private hung = false; private placed = 0; private scoops = 0; private prog = 0; private fwd = 0; private rev = 0; private off = 0; private sw = 0; private ran = 0; private run = 0; private a0 = '';
  /** 這一斗是按倒土鈕倒的 */ btn = false;
  private bad: Record<string, number> = {}; private led = new Set<string>(); private oldStick: Game['inp']['left'] = null; private pst = '';
  private steeringFor = 0; private lastAngle = 0; private wrongTurn = 0;
  pileInput = false;
  private prompt = ''; private elapsed = 0;
  constructor(readonly g: Game) { }
  private waiting = false;
  private lastDown = 0;
  private attempted = false; private startDown = 0;
  newStep() { this.startDown=this.g.inp.downs; this.attempted=false; }
  get touching() {
    const {inp:i,hud:h}=this.g;
    return !!(i.busy || i.point || i.left || i.right || i.keys.size || h.held.size || h.touching);
  }
  /** 每次協助只做一步。下一步需有新的觸碰，才重新計時。 */
  input() { this.waiting=false; this.attempted=true; }
  get blocked() {
    const held=this.touching;
    if(this.waiting && (this.g.inp.downs!==this.lastDown || held)) this.input();
    return this.waiting || held;
  }
  delay(k:string,alt?:string) {
    const done=(key:string)=>!this.need(key) || !!this.n[key] || this.g.save.seen.includes(this.tag(key));
    if(done(k) || alt && done(alt)) return 20;
    // 只看示範不會開始代做。至少要在這一步試過，放開後才給一次協助。
    return this.attempted || this.g.inp.downs!==this.startDown || this.bad[k] ? 10 : Infinity;
  }
  assisted() { this.waiting=true; this.lastDown=this.g.inp.downs; }
  private tag(k: string) { return `k:${k}:${once(k) ? 0 : this.g.mission}`; }
  /** 進關、換階段：從這一關的紀錄開始算 */
  enter() { this.waiting=false; this.newStep(); const g = this.g; this.steeringFor = this.lastAngle = this.wrongTurn = 0; this.pileInput = false; this.prompt = ''; this.elapsed = 0; this.oldStick = null; this.known.clear(); for (const q of g.save.seen) { const [h, k, m] = q.split(':'); if (h === 'k' && (m === '0' ? once(k) : +m === g.mission)) this.known.add(k); } this.n = {}; this.miss = {}; this.bad = {}; this.led.clear(); this.btn = false; this.base(); this.fwd = this.rev = this.off = this.sw = this.ran = this.run = 0; }
  need(k: string) { return !this.known.has(k); }
  /** 不論碰錯或停住，都能離開這一步。只由 did 寫入學習紀錄。 */
  tired(k: string) { return !!k && this.need(k) && k === this.prompt && this.elapsed >= 10; }
  slow(k: string) { return (this.bad[k] ?? 0) >= 2; }
  /** 系統開始帶這一步：不記成學會，只是之後這一步不再卡住他 */
  lead(k: string) { this.elapsed = 0; this.led.add(k); this.bad[k] = 0; }
  /** 這一步還要不要「做對才往下」 */
  gate(k: string) { return this.need(k) && !this.led.has(k); }
  /** 做對一次。第一關的挖和倒各要兩次，其他一次就會 */
  did(k: string) {
    if (this.g.auto || this.g.coach.on || this.g.bot || this.g.assisting) return;
    if (k === this.prompt) { this.elapsed = 0; }
    this.miss[k] = this.bad[k] = 0; if (this.known.has(k)) return; const g = this.g; this.n[k] = (this.n[k] ?? 0) + 1;
    if(this.n[k]===1 && !g.save.seen.includes(this.tag(k))) g.success();
    if (this.n[k] < (g.mission === 1 && (k === 'dig' || k === 'dump') ? 2 : 1)) return; this.known.add(k); const t = this.tag(k); if (!g.save.seen.includes(t)) g.save.seen.push(t); }
  /** 做錯一次：還沒學會的馬上重新示範；學會的連錯兩次就當作忘了 */
  wrong(k: string) { const g = this.g; if (this.known.has(k)) { if ((this.miss[k] = (this.miss[k] ?? 0) + 1) < 2) return; this.bad[k]=2; this.known.delete(k); this.n[k] = 9; } else this.bad[k] = (this.bad[k] ?? 0) + 1; this.miss[k] = 0; g.coach.nag(); g.tutT = 0; }
  /** 暫停頁的「？」：這一關的動作從頭示範一次 */
  again() { this.enter(); this.known.clear(); this.g.coach.reset(); }
  /** 落錘：舉得剛好才算會 */
  hit(r: number, crack: boolean) { const g = this.g; if (g.coach.on || g.auto) return; !crack && r >= .8 && r <= 1.3 ? this.did('hammer') : this.wrong('hammer'); }
  /** 正在做對（漿在流、路在變平）：手先讓開 */
  get going() { return this.run > 0; }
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
    const g = this.g, m = g.m, i = g.inp, a = g.active, P = g.mission >= 21 && !!g.harbor.ship, E = m.excavator; if (g.assisting || g.coach.on || g.auto || g.bot /* 教練剛做完的那一格也不算玩家的 */) { this.pileInput = false; this.base(); return; }
    if (this.prompt !== hk) {
      this.oldStick=i.left; this.prompt=hk; this.elapsed=0; this.newStep();
    }
    if (hk && this.need(hk)) {
      this.elapsed += dt;
      if (this.elapsed >= 3 && this.elapsed - dt < 3) { g.tutT = 0; g.coach.nag(); }
    }
    if (this.a0 !== a) { this.a0 = a; this.fwd = this.rev = this.off = 0; }
    if (a === 'excavator') { const f = E.loaded; if (f && !this.full) this.did('dig'); this.full = f; if (f) this.had = true; else if (this.had && E.fill < .05) { this.had = false; this.did('dump'); if (this.btn) { this.did('dumpb'); if (g.gigs.here) this.did('holeDump'); } this.btn = false; } }
    if (g.has('crane')) { const L = !!m.crane.load_; if (L && !this.hung) this.did('hook'); this.hung = L; if (g.placed > this.placed) this.did('place'); } this.placed = g.placed;
    const up = Math.max(0, g.prog - this.prog); this.prog = g.prog; this.run -= dt; if ((a === 'pump' || g.mission === 22) && up && up < .2 && (i.point || i.left || g.pouring || g.hud.held.has('pour'))) { this.run = .8; this.ran += up; if (this.ran > .05) { this.ran = 0; this.did(a === 'pump' || P && !g.stage ? 'pour' : 'roll'); } }
    const ly = i.axis('KeyS', 'KeyW') - (i.left?.dy ?? 0), lx = i.axis('KeyA', 'KeyD') + (i.left?.dx ?? 0), on = Math.hypot(lx, ly) > .2; if (on && (a === 'truck' || a === 'dozer' || a === 'excavator')) { const v = m[a].v ?? 0, X = a === 'excavator'; if (v > .15 && (X || ly > .2)) this.fwd += v * dt; else if (v < -.15 && (X || ly < -.2)) this.rev -= v * dt; if (this.fwd > 4) { this.fwd = 0; this.did(a === 'dozer' ? 'push' : a === 'truck' ? 'drive' : 'walk'); } if (this.rev > 2) { this.rev = 0; this.did(a === 'dozer' ? 'pull' : X ? 'walk' : 'back'); } }
    if (!g.driving && hk && (!i.left || i.left !== this.oldStick) && g.state === 'play' /* 自由玩要倒車就倒車 */ && (pad === 'drive' && ly < -.4 || pad === 'back' && ly > .4 && (m[a].v ?? 0) > -.15)) { if ((this.off += dt) > 1.3) { this.off = 0; this.wrong(hk); } } else this.off = 0;   // 一直往反方向推
    if (a === 'crane' && on && (this.sw += dt) > .8) { this.sw = 0; this.did('swing'); }
    if (g.has('piler')) { const s = m.piler.stage; if (a === 'piler' && this.pst === 'walk') {
      if (on) this.pileInput = true;
      if (s !== 'walk') { if (this.pileInput) this.did('pileAim'); this.pileInput = false; }
    } this.pst = s; }   // 自己點的樁位，開到、對準了才算
    if (P) { const h = g.harbor; if (h.scoops > this.scoops && h.byMe) this.did('scoop'); this.scoops = h.scoops; }
  }
}
