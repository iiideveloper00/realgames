// 第二階段的玩法：跟拍、考古、冰下救援、每日下潛、無線電。Game 負責主迴圈，這裡只管「這趟在做什麼」。
import * as THREE from 'three'
import { ARCH, BASE, DAILY, ICE, MISSIONS, RELIC, RELICS, SPECIES, STERN, SpeciesId, VENT, clamp, damp, lerp, smooth } from './config'
import { DAYLIGHT, Env } from './ocean'
import { Tex, height } from './world'
import { Ctx, School, Target } from './creatures'
import { More } from './more'
import { Arch, Base, Cage, Ice, Lift, Mound, RelicSite, Rope, Sensors, snowSub } from './zones'
import { CUR, Daily, TIME, VIS, ZONES, daily, dayKey, grade } from './daily'
import { CAP, LINES } from './lines'
import type { Game } from './game'
import { Ch2, Drift, Echo } from './ch2'
import { WhaleFall } from './fall'
import { Stern } from './stern'
import { Giant } from './giant'
import { Hall } from './hall'
import { Puzzle } from './puzzle'
import { DISHES, N } from './shards'
import { CLOCK, T3, V, lazyMatrix, mulberry, outward } from './util'

type V3 = THREE.Vector3
const GLOWS = ['atolla', 'siphonophore', 'angler', 'lanternfish', 'squid']
export interface Result { title: string; sub: string; stars: { t: string; ok: boolean }[]; grade?: string; pts: number; next: string }
const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), HOME = V(), WS: SpeciesId[] = ['whaleshark']
export class Dives {
  more: More; arch: Arch; relic: RelicSite; ice: Ice; base: Base; cage = new Cage(); sens = new Sensors(); rope = new Rope(12, 7); line = new Rope(8, 5, .035, 0xd8dedc); lift = new Lift(); snow = snowSub(); day: Daily | null = null
  /** 這趟的狀態 */
  shots: Record<string, number> = {}; found: string[] = []; time = 0; sharkHit = false; minHp = 100; picked = 0; combo = 0; rareSeen = false; cal = 0
  film = { on: false, T: null as Target | null, p: 0, sum: 0, w: 0, msg: '', q: 0, t: 0, /** 這次打開之後拍成了 */ got: false }; /** 現在要拍的就在附近：教他按攝影 */ fnow = false
  scanNow = false
  filmPass = false
  skipFilm(){ this.filmPass=true; this.film.on=false }
  private ventHold = 0
  releaseVent() { this.ventHold = 0 }
  ventLesson = false
  private assistedDig = new WeakSet<Mound>()
  jet = { m: null as Mound | null, on: false, t: 0 }; bag = { on: false, gas: 1, y: 0, vy: 0, p: V(), hot: 0, burst: false, integ: 100, hint: 0 }; tow = { on: false, p: V(), v: V(), hp: 100, hits: 0, cd: 0, /** 剛撞到：示範拉慢 */ slow: 0 }; private way: V3[] = []; private icek = 0; private said = new Set<string>(); private rq: string[] = []; private rt = 0; private step0 = -1; lvl = 0; use: '' | 'jet' | 'vent' | 'wing' = ''; /** 新篇章；背景載入完才有 */ c2: Ch2 | null = null; /** 新篇章蓋到第幾關了 */ up2 = 5; /** 這趟撿到幾片瓷片 */ shards = 0; private T: Tex; private R: THREE.Material
  /** 新篇章的東西一塊一塊做，做好一塊就交出去編譯 */
  /* 蓋好一關就能玩那一關，不必等所有關卡都好 */ *build2(lock: (o: THREE.Object3D) => void): Generator<[THREE.Object3D, number[]][]> { const had = !!this.c2, c = this.c2 ?? new Ch2(this.g, this, this.T, this.R); if (!had) {
      lock(c.wings.o); this.c2 = c
      yield [[c.wings.o, [6, 7, 8, 9, 10, 11]]]
    }
    let m = 6; for (const L of [Drift, WhaleFall, Stern, Giant, Echo]) { const l = new L(c), at = m === 6 ? [4, 6, 8] /* 那排礁石從福順號也看得到、撞得到 */ : [m]; c.add(l); l.idle(); lock(l.group); l.far.forEach(lock); this.c2 = c; this.zone(this.isIce); this.up2 = m; const out: [THREE.Object3D, number[]][] = [l.group, ...l.far].map((o) => [o, at]); m++; yield out } }
  /** 拼瓷盤：六片拖回原位；拼完記下來，展廳多一個盤子 */ pz = new Puzzle(); private dimg: Record<string, HTMLImageElement> = {}
  prep(k: number) { const n = DISHES[k]; if (!this.dimg[n]) { const i = (this.dimg[n] = new Image()); i.src = `img/dish_${n}.webp`; i.onerror = () => { delete this.dimg[n] } /* 下次重新讀 */; void i.decode().catch(() => {}) } return this.dimg[n] }
  private run = 0
  private mending = false /* 圖還在載入、或正在拼：背後的「回到船上」判斷會繼續跑，不能再算一次 */
  /** bits：這次帶回來的瓷片，跟盤子一起記；拼到一半離開就兩樣都還沒記 */
  mend(k: number, fin: () => void, cap = '', bits = 0) {
    if (this.mending) return; this.mending = true; const g = this.g, n = DISHES[k], i = this.prep(k), run = this.run, end = () => { g.paused = false; this.mending = false; g.s.bits += bits; if (!g.s.dish.includes(n)) g.s.dish.push(n); fin() }
    const go = () => {
      if (g.mode !== 'dive' || run !== this.run || this.pz.on) return /* 圖到的時候已經離開那一趟了 */; if (g.paused || g.held) { CLOCK.set(go, 200); return } if (!i.naturalWidth) return end() /* 圖壞了：直接算拼好，不擋住這一關 */
      g.paused = true; this.hush(); try { this.pz.open(g.hud.root, i, k + 3, (a, v, r) => g.snd.play(a, v, r), cap, end, !g.s.precise, g.s.eco) } catch (e) { console.error(e); return end() } g.inp.enabled = false; g.inp.clear(); g.hud.hint(''); g.hud.show(false)
    }; if (i.complete) go(); else { i.addEventListener('load', go); i.addEventListener('error', go) }
  }
  /** 基地與展廳照存檔擺好 */ hall!: Hall; dress() { const s = this.g.s; this.base.set(s.base, s.days, s.relics); this.hall.set(s.base.hall ?? 0, s.dish, s.relics, s.seen, !!s.fin[9]) }
  constructor(public g: Game, t: Tex, rock: THREE.Material, q: number) {
    this.T = t; this.R = rock
    this.more = new More(t, q); this.arch = new Arch(rock); this.relic = new RelicSite(t, rock); this.ice = new Ice(t, g.tier); const st = g.flora.sets[1].mesh; this.base = new Base(t, st.geometry.clone(), st.material as THREE.Material); this.hall = new Hall(t, () => (g.life.whale.o as THREE.Mesh).geometry); this.base.group.add(this.hall.group)
    g.scene.add(this.more.group, this.arch.group, this.relic.group, this.ice.group, this.base.group, this.cage.group, this.sens.group, this.rope.mesh, this.line.mesh, this.lift.group, this.snow.o); for (const o of [this.arch.group, this.relic.group, this.ice.group, this.base.group, this.cage.group, this.sens.group, this.lift.group, this.snow.o]) lazyMatrix(o); g.life.targets.push(...this.more.targets)
    if (g.s.fin[6]) this.c2 = new Ch2(g, this, t, rock) /* 滑翔翼已經學會的人：跟潛艇一起準備好，一打開就去舊關卡也有翼 */
  }
  get m() { return this.g.mission }
  get isIce() { return this.m === 5 || (this.m === DAILY && this.day?.zone === 'ice') }
  today() { const g = this.g; return daily(dayKey(), g.s.ups.hull, (m) => !!g.s.fin[m]) }

  // ───────── 無線電 ─────────
  /** 同一趟同一句只說一次 */
  say(id: string, force = false) { if (this.g.helm && ['m1c','m2b','dD','m4c','m6a','m7b','dC','bat','m0a','m0b'].includes(id))return; if (!force && this.said.has(id)) return; this.said.add(id); if (this.rq.length < 3) this.rq.push(id) }
  private radio(dt: number) {
    this.rt -= dt
    while (this.rt <= 0 && this.rq.length) {
      const id = this.rq.shift()!, cap = CAP[id] ?? '', voice = this.g.snd.voice(id)
      if (!cap && !voice) continue
      const d = Math.max(2.6, cap.length * .17, voice + .5)
      this.rt = d + .5; this.g.hud.radio(LINES[id][0], cap, d)
    }
  }
  hush() { this.rq = []; this.rt = 0; this.g.hud.radio('', '', 0); this.g.snd.stopVoice() }

  // ───────── 開始一趟 ─────────
  /** 依海域切換碰撞與可見物 */
  zone(ice: boolean) { const s = this.g.sub; s.roof = ice ? this.ice.roof : null; s.balls = ice ? [] : [...this.relic.balls, ...(this.c2?.balls ?? [])]; s.solids = ice ? [this.ice.solid] : [this.arch.solid, ...(this.c2?.solids ?? [])]; School.rock = s.solids[0]; School.roof = s.roof; this.ice.group.visible = ice }
  env(): Env {
    const d = this.m === DAILY && this.g.mode !== 'dock' && this.g.mode !== 'title' ? this.day : null; let e: Env = { ...DAYLIGHT }; if (this.isIce && (this.g.mode === 'dive' || this.g.mode === 'fail')) e = { day: [.86, .95, 1.08], k: .38, vis: .92, tint: [.72, .86, 1.06], caus: .08 }
    if (!d) return e; e.vis *= [.88, 1.15, 1.75][d.vis]; e.k *= [1, .95, .8][d.vis]
    if (d.time === 1) { e.day = [1.05, .56, .40]; e.k *= .55; e.tint = [e.tint[0] * 1.7, e.tint[1] * .86, e.tint[2] * .88]; e.caus *= .5 } if (d.time === 2) { e.day = [.045, .065, .12]; e.k *= .10; e.tint = [e.tint[0] * .6, e.tint[1] * .82, e.tint[2] * 1.25]; e.caus *= .2 } return e
  }
  shipPos(m: number) { if (m === DAILY) { const z = ZONES[(this.day ?? this.today()).zone]; return z.start[0] > 500 ? MISSIONS[5].ship : z.cage ? { x: z.start[0], z: z.start[2] + 14 } : { x: z.start[0], z: z.start[2] } } return MISSIONS[m].ship }
  start(m: number, ck: string) {
    const g = this.g, s = g.sub; this.run++; this.shots = {}; this.found = []; this.time = 0; this.sharkHit = false; this.minHp = 100; this.picked = 0; this.combo = 0; this.rareSeen = false; this.film.got = this.filmPass = this.scanNow = this.fnow = this.ventLesson = this.film.on = false; this.film.T = null; this.film.p = 0; this.jet.m = null; this.assistedDig = new WeakSet(); this.bag.on = this.bag.burst = false; this.tow.on = false; this.said.clear(); this.hush(); this.mending = false; this.step0 = -1; this.lvl = 0; this.use = ''; this.icek = 0; this.ice.close(0); this.way = []; this.cal = 0
    this.lift.group.visible = this.snow.o.visible = this.rope.mesh.visible = this.line.mesh.visible = this.cage.group.visible = false; this.sens.place([]); this.zone(this.isIce); this.pgT = this.hailT = 0; this.more.peng.come = this.more.peng.look = null; this.more.peng.tight = 1; g.halo.put(g.haloIce, V(0, -900, 0)); this.relic.setup(g.s.relics, m === DAILY ? this.day!.seed : g.s.relics.length * 7 + (g.s.fin[4] ?? 0), m === 4 ? 3 : m === DAILY && this.day!.zone === 'relic' ? 2 : 0)
    const mk = this.more; mk.show([]); g.ocean.env = this.env()
    if (m === 0 && !g.s.fin[0]) this.say('m0a'); if (m === 1 && !ck) this.say('m1a'); if (m === 2 && !ck) this.say('m2a')
    if (m === 3) { mk.show(['mola']); this.say('m3a'); if (ck === 'shark') { g.step = 1; this.shark() } }
    if (m === 4) this.say('m4a')
    if (m === 5) { mk.show(['seal', 'penguin', 'icefish']); s.reset(ICE.lead.x - 8, -4.8, ICE.lead.z - 2, 0); this.placeSnow(); if (ck !== 'tow') this.icy(s.pos, -6.5); if (ck === 'tow') { g.step = 2; s.reset(ICE.stuck.x + 9, height(ICE.stuck.x, ICE.stuck.z) + 9, ICE.stuck.z + 14, .3); this.hook(true) } else this.say('m5a') }
    this.shards = 0; this.c2?.start(ck); if (m === DAILY && this.day!.zone !== 'floe' && this.day!.zone !== 'moon' && this.day!.zone !== 'passage') this.startDaily()
  }
  private startDaily() {
    const g = this.g, d = this.day!, Z = ZONES[d.zone], s = g.sub, [x, y, z, a] = Z.start, r = mulberry(d.seed + 5); if (Z.cage) { s.reset(x, y, z, a); this.cage.group.visible = true; this.cage.group.position.set(x, y + .6, z + 1); this.cage.group.rotation.y = a } else if (d.zone === 'ice') { s.reset(x, y, z, a) }
    this.more.show([...(d.zone === 'ice' ? (['seal', 'penguin', 'icefish'] as SpeciesId[]) : []), ...(d.rare ? [d.rare] : [])]); if (d.zone === 'ice') this.icy(s.pos, -6.5); s.lamp = d.time === 2 || Z.m > 100
    if (d.rare) { const b = this.more.beasts[d.rare]!, [x0, x1, z0, z1] = Z.area, px = lerp(x0, x1, .3 + r() * .4), pz = lerp(z0, z1, .3 + r() * .4), py = Z.cage ? (d.zone === 'vent' ? height(px, pz) + 6 : y - 22) : Math.max(height(px, pz) + 9, -34); if (b.home) b.home.set(px, py, pz); this.more.put(d.rare, V(px, py, pz)) }
    const goal = d.goals.find((q) => q.id === 'sensor'), L2 = this.c2?.cur; if (L2) { L2.on = true; L2.day(r) } if (goal) this.say('dA'); if (goal && d.zone !== 'stream') { const ps: V3[] = [], [x0, x1, z0, z1] = Z.area; for (let i = 0; i < 400 && ps.length < goal.n; i++) { const px = lerp(x0, x1, r()), pz = lerp(z0, z1, r()), h = height(px, pz); let py = h + 1.7 + r() * 4.5; if (d.zone === 'trench') py = Math.max(h + 4, y - 8 - r() * 42); if (d.zone === 'ice') py = Math.min(py, this.ice.roof(px, pz) - 3); if (py > -5) py = -5; const p = V(px, py, pz), gap = d.zone === 'bell' && i >= 300 ? 10 : 17; if (ps.some((q) => q.distanceToSquared(p) < gap * gap) || s.boxes.some((b) => { const l = p.clone().applyMatrix4(b.inv); return Math.abs(l.x) < b.h.x + 2 && Math.abs(l.y) < b.h.y + 2 && Math.abs(l.z) < b.h.z + 2 }) || s.balls.some((b) => V((p.x - b.p.x) / (b.r.x + 2), (p.y - b.p.y) / (b.r.y + 2), (p.z - b.p.z) / (b.r.z + 2)).length() < 1)) continue; ps.push(p) } this.sens.place(ps) }
    if (d.cur === 2) this.say('dB'); else if (d.vis === 2) this.say('dC'); else if (d.time === 2) this.say('dD')
  }

  // ───────── 每一格 ─────────
  flow(p: V3, o: V3) { this.c2?.flow(p, o); const d = this.m === DAILY ? this.day : null; if (d?.cur) { const k = (.75 * d.cur) * (1 + .25 * Math.sin(this.g.t * .23)); o.x += Math.cos(d.dir) * k; o.z += Math.sin(d.dir) * k } }
  visible(cam: V3, base: boolean) { this.arch.group.visible = !this.isIce && Math.hypot(cam.x - ARCH.x, cam.z - ARCH.z) < 105 && cam.y > -140 && cam.y < 3; this.relic.group.visible = Math.hypot(cam.x - RELIC.x, cam.z - RELIC.z) < 78 && cam.y > -130; this.base.group.visible = base || (Math.hypot(cam.x - BASE.x, cam.z - BASE.z) < 78 && cam.y < 2 && cam.y > -100); if (this.sens.list.length) this.sens.update(this.g.t, this.m === 11 ? (this.c2?.cipher?.cue ? this.g.step : -1) : undefined) }
  tick(dt: number, x: Ctx) {
    const g = this.g, s = g.sub, dive = g.mode === 'dive'; this.more.update(dt, x); this.c2?.tick(dt, x); if (!dive) { if (this.film.on) this.film.on = false; return } this.time += dt; this.minHp = Math.min(this.minHp, g.hp); if(!g.helm?.opening)this.radio(dt); if (g.o2 < 26 && !g.cl) this.say('low'); if (g.pw < 22 && g.pw > 0 && !g.cl) this.say('bat')
    // 夜裡動起來會發光
    if (this.m === DAILY && this.day!.time === 2 && s.vel.length() > 1.6 && Math.random() < dt * 26) g.fx.sparks(T3().copy(s.pos).addScaledVector(s.fwd, 1.4), 1, 1.8, T3().copy(s.vel).multiplyScalar(.3))
    // 企鵝衝刺時身上冒泡
    if (this.more.peng.mesh.visible && Math.random() < dt * 14) { const P = this.more.peng, i = Math.floor(Math.random() * P.n) * 3; g.fx.bubbles(T3(P.p[i], P.p[i + 1], P.p[i + 2]), 2, .15, .03) }
    if (this.m !== 10 && this.m !== 11) for (const o of this.sens.list) if (!o.got && !(this.m === 6 && (this.c2!.cur as Drift).shut) && o.p.distanceTo(s.pos) < 3.3 * (this.sens.sc > 2 ? 1.35 : 1)) { o.got = true; this.picked++; this.combo++; g.snd.play('grab', .8, .9 + this.picked * .1); g.snd.play('scanok', .7, .85 + this.picked * .12); g.fx.bubbles(o.p, 26, .5); g.pulse(o.p); g.bank(20); if(this.m===6)g.save() }
    if (this.film.on) this.filmTick(dt)
    // 鯨鯊的一星掃描不能代替初次實拍。協助只放行，不發影片星、不寫學習紀錄。
    if (this.m === 3 && g.step === 1 && !this.shots.whaleshark && !this.filmPass &&
        (g.got.has('whaleshark') || this.more.beasts.whaleshark!.o.position.distanceTo(s.pos) < 30) && g.stuck('film', dt, 60)) {
      this.skipFilm()
    }
    this.digTick(dt)
    if (this.bag.on) this.bagTick(dt)
    if (this.snow.o.visible) this.towTick(dt)
    if (this.pgT > 0 || this.more.peng.come) this.penguins(dt)
    if (this.hailT > 0 || this.more.hail) this.hailTick(dt)
    if (this.icek > 0 && this.icek < 1) { this.icek = Math.min(1, this.icek + dt * .16); this.ice.close(this.icek); g.shake = Math.max(g.shake, .25 * (1 - this.icek)) }
  }

  // ───────── 跟拍 ─────────
  toggleFilm() { const f = this.film; if (f.on && f.got) this.g.learn('film') /* 會自己收起來 */; f.got = false; f.on = !f.on; f.T = null; f.p = f.sum = f.w = 0; f.t = 0; this.g.snd.play('tap', 1, f.on ? 1.35 : .95) }
  private filmTick(dt: number) {
    const g = this.g, s = g.sub, f = this.film; if (g.arm || g.cl || this.bag.on) f.on = false; if (!f.on) return; f.t += dt; const h = Math.tan(g.cam.fov * .00873), d = T3(); let best: Target | null = null, bs = 1e9, bf = 0, bo = 0, bl = 0
    for (const T of g.life.targets) { if (!T.on) continue; d.subVectors(T.pos, g.cam.position); const l = d.length(); if (l > 48) continue; const a = d.angleTo(s.fwd); if (a > .55) continue; const fr = T.r / (l * h) + (T.r < 1.6 ? .07 : 0), sc = a * 10 + Math.abs(Math.log(Math.max(.02, fr) / .55)) * 1.1 - (T === f.T ? 1.4 : 0); if (sc < bs) { bs = sc; best = T; bf = fr; bo = a / (g.cam.fov * .00873); bl = l } }
    if (best !== f.T) { if (!best || !f.T || f.T.id !== best.id) f.p = f.sum = f.w = 0; f.T = best } if (!best) { f.msg = ''; f.q = damp(f.q, 0, 5, dt); return }
    const dark = g.ocean.env.k * Math.exp(s.pos.y * .024) < .10, glow = GLOWS.includes(best.id), lamp = s.lamp && g.pw > 0; let q = smooth(.10, .36, bf) * (1 - smooth(1.05, 1.7, bf)) * (1 - smooth(.22, 1.0, bo)) * Math.exp(-Math.max(0, bl - 7) * .016 * g.ocean.env.vis), msg = ''; if (dark && !lamp && !glow) { q *= .4; msg = '開燈' } else if (glow && lamp && dark) { q *= .78; msg = '關燈' } else if (bf < .24) msg = '靠近'; else if (bf > 1.25) msg = '太近'; else if (bo > .5) msg = '置中'; else if (q < .55) msg = '穩住'
    f.q = damp(f.q, q, 6, dt); f.msg = msg; if (f.q > .12) { const o = f.p; f.p += dt / 3.4 * (.3 + .7 * f.q) * (1 + .15 * (g.s.base.obs ?? 0)); f.sum += f.q * dt; f.w += dt; if (Math.floor(o * 6) !== Math.floor(f.p * 6)) g.snd.play('tick', .5, 1.2 + f.q * .5) }
    if (f.p >= 1) { const id = best.id, a = f.sum / f.w, st = a > .74 ? 3 : a > .48 ? 2 : 1, old = g.s.photo[id] ?? 0, up = Math.max(0, st - old), first = !g.s.seen[id]; f.p = f.sum = f.w = 0; this.shots[id] = Math.max(this.shots[id] ?? 0, st); f.got = true; g.prA = 'film'; if (!g.s.lab.film) g.learn('film') /* 真的拍成才算會 */; if (up) g.s.photo[id] = st; if (first) g.s.seen[id] = 1; g.s.last = id; g.got.add(id); const p = up * 45 + (first ? SPECIES[id].pts : 0) + (up ? 0 : 10); g.bank(p); g.save(); g.snd.play('scanok', 1, .9 + st * .1); g.flash = .8; g.hud.species(id, p, st); if (id === this.day?.rare && this.m === DAILY) this.rareSeen = true; g.progress() }
  }

  // ───────── 考古 ─────────
  private digTick(dt: number) {
    const g = this.g, s = g.sub, J = this.jet; if (!(this.m === 4 || (this.m === DAILY && this.day!.zone === 'relic')) || this.bag.on) { J.m = null; if (!this.bag.on) this.use = this.c2?.can ? 'wing' : ''; return }
    let b: Mound | null = null, bd = 7.5; for (const m of this.relic.mounds) { if (m.taken || m.dig >= 1 || (g.helm && !m.item)) continue; const d = m.p.distanceTo(s.pos); if (d < bd) { bd = d; b = m } } J.m = b; const wasOn = J.on; const own = g.helm ? g.helm.using==='jet' && g.helm.manualUse : g.inp.held.has('use'); J.on = !!b && !g.arm && (own || g.helm?.using==='jet' || (!!b.item && !g.s.lab.jet && g.stuck('jet', dt))) && (g.pw > 0 || !!b.item); this.use = b && !g.arm ? 'jet' : this.c2?.can ? 'wing' : ''
    if (b && J.on) { if (!own) this.assistedDig.add(b); const k = bd < 3.1 ? 1.5 : 1; b.dig = Math.min(1, b.dig + dt / 3.4 * k); g.pw = Math.max(0, g.pw - dt * .25 / g.cap); if (bd < 3.1 && b.item) { b.dmg += dt * 15; if (Math.floor(b.dmg / 12) !== Math.floor((b.dmg - dt * 15) / 12)) g.snd.play('crack', .3, 1.8); this.say('m4b') } this.relic.dig(b); J.t -= dt; const n = s.hull.localToWorld(T3(.62, -.8, -1.9)), v = T3().subVectors(b.p, n).normalize(); if (J.t < 0) { J.t = .05; g.fx.jet(n, v, bd); g.fx.silt(b.p, 1, 1, .8 + Math.random() * .5) } if (!wasOn || (g.t % .6) < dt) g.snd.play('blow', .3, 1.7); s.vel.addScaledVector(v, -dt * .55); g.shake = Math.max(g.shake, .10)
      if (b.dig >= 1) { if (own && !this.assistedDig.has(b)) { g.learn('jet'); g.prA = 'use' } g.tries.jet = 0; g.snd.play(b.item ? 'scanok' : 'tick', 1); g.fx.silt(b.p, 14, 1.6, 1.2); if (b.item) g.hud.toast(RELICS.find((q) => q.id === b!.item)!.zh, false, 2000) } }
    if (!g.arm) for (const m of this.relic.mounds) if (m.dig >= 1 && m.item && !m.taken && m.p.distanceTo(s.pos) < 5.2) g.pick = this.rpick(m.item)
  }
  takeRelic(id: string) { const g = this.g, m = this.relic.mounds.find((q) => q.item === id)!; m.taken = true; this.found.push(id); this.bag.integ = this.found.length === 1 ? 100 - m.dmg : Math.min(this.bag.integ, 100 - m.dmg); const first = !g.s.relics.includes(id); g.bank(Math.round((first ? 90 : 35) * (1 + .25 * (g.s.base.lab ?? 0)))); if (first) this.say('m4d') }
  private pull = V(); private pk = { id: '', p: V(), zh: '文物' }
  private rpick(it: string) { const k = this.pk; if (!k.id.endsWith(it)) k.id = 'relic:' + it; k.p.copy(this.relic.items[it].position); k.p.y += .22; return k }
  bagStart() { const g = this.g, s = g.sub, B = this.bag; B.on = true; this.ventHold = 0; this.ventLesson = !g.s.lab.vent; g.inp.held.delete('use'); B.gas = 1.12; B.vy = 0; B.hot = 0; B.p.copy(s.pos).add(V(3.2, -1.5, 2)); this.lift.group.visible = this.line.mesh.visible = true; this.line.len = 4.6; this.line.reset(s.pos, B.p); this.use = 'vent'; this.say('m4c'); g.snd.play('blow', .9); g.fx.bubbles(B.p, 40, 1.2) ; for (const id of this.found) this.relic.items[id].visible = false; g.carry = null }
  private bagTick(dt: number) {
    const B = this.bag, g = this.g, s = g.sub; if (!B.on || dt <= 0) return; this.use = 'vent'; const P = 1 + Math.max(0, -B.p.y) / 10, P0 = 1 + 54 / 10; let vol = B.gas * P0 / P; if (vol > 2.6) { B.gas *= 2.6 * P / P0 / B.gas; vol = 2.6; if (Math.random() < .3) g.fx.bubbles(T3(B.p.x, B.p.y + 1.2, B.p.z), 1, .4) } // 袋口會自己溢氣
    const vent = (g.helm ? g.helm.using==='vent'||(!this.ventLesson && B.vy>3.2) : g.inp.held.has('use')) && B.gas > .3
    if (this.ventLesson) {
      this.ventHold = vent ? this.ventHold + dt : 0
      if (this.ventHold >= .4) { this.ventLesson = false; if(!g.helm||g.helm.manualUse)g.learn('vent'); g.prA = 'use' }
      else if (g.stuck('vent', dt)) { this.ventLesson = false; B.gas = Math.max(.3, B.gas - .25) }
      else if (!vent) B.gas = Math.max(B.gas, .8)
    }
    if (vent) { B.gas = Math.max(.3, B.gas - dt * .52 * P / P0 * 1.9); g.fx.bubbles(T3(B.p.x, B.p.y + 3.4, B.p.z), 3, .3, .08); if ((g.t % .5) < dt) g.snd.play('blow', .35, 1.4) } if (vol < .9 && B.vy < .3) B.gas = Math.min(1.15, B.gas + dt * .05)
    const a = (vol - 1) * 3.4 - B.vy * Math.abs(B.vy) * .11 - B.vy * .35; B.vy += a * dt; const top = this.ventLesson ? -8 : -2.6; B.p.y = Math.min(top, B.p.y + B.vy * dt); if (B.p.y >= top) B.vy = Math.min(0, B.vy); const f = height(B.p.x, B.p.z) + .6; if (B.p.y < f) { B.p.y = f; B.vy = Math.max(0, B.vy) }
    B.p.x = damp(B.p.x, s.pos.x + Math.cos(s.yaw) * 3, .8, dt); B.p.z = damp(B.p.z, s.pos.z - Math.sin(s.yaw) * 3, .8, dt); this.pull.subVectors(B.p, s.pos); const l = this.pull.length(), L = 5.4; if (l > L) { this.pull.multiplyScalar(1 / l); s.vel.addScaledVector(this.pull, Math.min(3, l - L) * dt * 3.2); B.p.addScaledVector(this.pull, -(l - L) * Math.min(1, dt * 6)) }
    const fast = B.vy > 4.4; B.hot = clamp(B.hot + (fast ? dt * .55 : -dt * .4)); if (fast && (g.t % .7) < dt) g.snd.play('alarm', .45, 1.3); if (B.hot >= 1) { B.hot = .25; B.burst = true; B.integ -= 22; B.gas *= .55; g.snd.play('crack', .8); g.snd.play('blow', 1); g.fx.bubbles(B.p, 90, 1.6, .1); g.shake = .8; g.hud.toast('太快！', true) }
    this.lift.group.position.copy(B.p); this.lift.group.rotation.set(Math.sin(g.t * 1.1) * .05, s.yaw, Math.cos(g.t * .9) * .05); this.lift.set(vol, g.t); this.line.update(dt, s.hull.localToWorld(T3(.6, -.6, .4)), T3(B.p.x, B.p.y + 1.4, B.p.z))
  }

  // ───────── 冰下救援 ─────────
  /** 鯨鯊登場：從斜前方游過來，橫過面前，再去穿海拱 */
  private hailT = 0; private hail = V()
  private shark() { this.more.show(['mola', 'whaleshark']); const s = this.g.sub, h = Math.hypot(s.fwd.x, s.fwd.z) || 1, x = s.fwd.x / h, z = s.fwd.z / h, p = V(s.pos.x + x * 34 - z * 24, 0, s.pos.z + z * 34 + x * 24); p.y = Math.max(height(p.x, p.z) + 7, Math.min(-9, s.pos.y + 1)); this.more.put('whaleshark', p); this.hailT = 13 }
  private hailTick(dt: number) { const M = this.more; if (this.hailT <= 0) { M.hail = null; return } this.hailT -= dt; const s = this.g.sub, h = Math.hypot(s.fwd.x, s.fwd.z) || 1, x = s.fwd.x / h, z = s.fwd.z / h, r = lerp(-26, 10, clamp(this.hailT / 13)); M.hail = this.hail.set(s.pos.x + x * 13 - z * r, 0, s.pos.z + z * 13 + x * r); this.hail.y = Math.max(height(this.hail.x, this.hail.z) + 6, Math.min(-7, s.pos.y + 1.5)) }
  /** 冰下的開場：整群企鵝從旁邊衝到前面，再回頭看你，一路往雪燕號的方向帶 */
  private pg = V(); private pl = V(); private pgT = 0
  private penguins(dt: number) {
    const P = this.more.peng, s = this.g.sub; if (this.pgT <= 0) { P.come = null; P.look = null; P.tight = 1; return } this.pgT -= dt; if (this.tow.on || (this.m === 5 && s.pos.distanceTo(this.tow.p) < 34)) { this.pgT = 0; return }
    const t = 30 - this.pgT, h = Math.hypot(s.fwd.x, s.fwd.z) || 1, x = s.fwd.x / h, z = s.fwd.z / h, back = t > 2.4 && (t - 2.4) % 7 < 3.6 /* 回頭 */, f = t < 2.4 ? 8 : back ? 3.5 : 8, r = back ? -4.6 + Math.sin(t * .55) * .8 : Math.sin(t * .55) * 1.6 - 1.5, c = this.g.cam.position; P.tight = .42; P.look = back ? this.pl.set(c.x + z * 7, c.y, c.z - x * 7) /* 稍微側一點，看得到身體 */ : null; this.pg.set(s.pos.x + x * f - z * r, 0, s.pos.z + z * f + x * r); this.pg.y = Math.max(height(this.pg.x, this.pg.z) + 2.5, Math.min(s.pos.y + (back ? 1.7 : 1.1) + Math.sin(t * .8) * .5, this.ice.roof(this.pg.x, this.pg.z) - 1.8, -3)); P.come = this.pg
  }
  private icy(p: V3, y: number) { const s = this.g.sub, h = Math.hypot(s.fwd.x, s.fwd.z) || 1, x = s.fwd.x / h, z = s.fwd.z / h; this.more.peng.move(V(p.x - x * 7 - z * 4, y, p.z - z * 7 + x * 4)); this.pgT = 30; this.more.put('seal', V(884, -11, -20)) }
  private placeSnow() { const T = this.tow, x = ICE.stuck.x, z = ICE.stuck.z; T.p.set(x, height(x, z) + 6.5, z); T.v.set(0, 0, 0); T.hp = 100; T.hits = 0; T.slow = this.g.failWhy === 'tow' ? 9 : 0 /* 上次撞壞了：一開始就先示範慢慢來 */; const o = this.snow.o; o.visible = true; o.position.copy(T.p); o.rotation.set(.18, .9, .32) }
  ring(o = T3()) { return this.snow.o.localToWorld(o.set(0, .2, 2.75)) }
  hook(quiet = false) { const g = this.g; g.halo.put(g.haloIce, V(0, -900, 0)); this.tow.on = true; this.rope.mesh.visible = true; this.rope.reset(g.sub.pos, this.ring()); this.icek = .001; this.ice.close(.001); if (!quiet) { g.snd.play('eruption', .5, 1.4); g.snd.play('creak1', .8, .7); g.shake = .8 } this.say('m5c'); this.say('m5d'); const y = -17; this.way = [V(892, y - 4, -98), V(903, y, -146), V(934, -12, -164), V(ICE.exit.x, -4.5, ICE.exit.z)]; this.more.guide = this.way[0]; this.more.put('seal', V(884, y - 2, -80)) }
  private towTick(dt: number) {
    const T = this.tow, g = this.g, s = g.sub, o = this.snow.o; if (!o.visible) return; const seal = this.more.beasts.seal!; if (this.more.guide && seal.o.position.distanceTo(this.more.guide) < 5) { this.way.shift(); if (this.way.length) this.more.guide = this.way[0]; else this.more.guide.set(ICE.exit.x + Math.cos(g.t * .5) * 4, -4 + Math.sin(g.t * .4) * 1.5, ICE.exit.z + Math.sin(g.t * .5) * 5) } if (this.more.guide) { this.cal -= dt; if (this.cal < 0) { this.cal = 4.5 + Math.random() * 3; g.snd.at('whalemoan', seal.o.position, g.cam, .8, 2.3) } }
    if (!T.on) { o.position.y = T.p.y + Math.sin(g.t * .7) * .06; if (dt > 0 && Math.random() < dt * 9 && T.p.distanceTo(g.cam.position) < 90) g.fx.bubbles(T.p, 2, .5, .10) /* 漏出來的氣泡，遠遠就看得到 */; g.halo.put(g.haloIce, T3(T.p.x, T.p.y + 2.6, T.p.z)); return } if (dt <= 0) return
    const h = s.hull.localToWorld(T3(0, -.1, 2.15)), r = this.ring(), d = T3().subVectors(h, r), l = d.length(), L = 6.4; d.multiplyScalar(1 / Math.max(l, .01)); T.v.multiplyScalar(Math.exp(-dt * .55)); T.v.y += Math.sin(g.t * .8) * dt * .12; if (l > L) { const e = Math.min(4, l - L); T.v.addScaledVector(d, e * dt * 9); s.vel.addScaledVector(d, -Math.min(e, 2) * dt * 1.15) } T.p.addScaledVector(T.v, dt); T.cd -= dt; T.slow -= dt
    const bump = (n: V3) => { const v = T.v.dot(n); if (v < 0) { T.v.addScaledVector(n, -v * 1.4); if (v < -1.7 && T.cd < 0) { T.cd = 1; T.slow = 3; T.hits++; T.hp -= -v * 5 * ((g.failN[5] ?? 0) > 1 ? .4 : 1) /* 撞壞兩次了：船殼撐久一點 */; g.snd.at('hit', T.p, g.cam, .9); g.shake = Math.max(g.shake, .3); g.fx.bubbles(T.p, 16, 1); g.hud.toast('慢一點！', true, 2000) } } }
    const R = 1.4, up = T3(0, 1, 0), f = height(T.p.x, T.p.z) + R; if (T.p.y < f) { T.p.y = f; bump(up) } const rf = this.ice.roof(T.p.x, T.p.z) - R; if (T.p.y > rf) { T.p.y = rf; bump(T3(0, -1, 0)) } if (T.p.y > -1.2) T.p.y = -1.2; { const q = this.ice.solid(T.p); if (q < R) { const n = outward(this.ice.solid, T.p, q, T3()); T.p.addScaledVector(n, R - q); bump(n) } }
    o.position.copy(T.p); const m = M4.lookAt(h, T.p, up), qt = Q4.setFromRotationMatrix(m); o.quaternion.slerp(qt, 1 - Math.exp(-dt * 1.6)); this.rope.update(dt, h, this.ring())
  }

  // ───────── 目標 ─────────
  goals(dt: number): boolean {
    const g = this.g, s = g.sub, H = g.hud, ob = g.objs, m = this.m; if (m === DAILY) return this.dailyGoals(); if (m > 5) { this.c2!.cur!.goals(dt); return true } const sp = g.ship.position, home = HOME.set(sp.x + 7, -1.5, sp.z - 4), dh = Math.hypot(s.pos.x - sp.x, s.pos.z - sp.z), dock = dh < 20 && s.pos.y > -5; void dt
    if (m === 3) {
      let n = 0; for (const k in this.shots) if (k !== 'whaleshark') n++; if (g.step === 0) { g.slots(g.trio()); if (n >= 1) this.say('m3b'); if (n >= 3 && !H.fly && !g.shooting) { g.step = 1; g.s.ck = 'shark'; g.save(); this.shark(); this.say('m3c') } else { let b: Target | null = null, bd = 1e9; for (const T of g.life.targets) if (T.on && !this.shots[T.id] && (!g.lead || T.id === g.lead)) { const l = T.pos.distanceTo(s.pos); if (l < bd) { bd = l; b = T } } if (b) ob.push({ p: b.pos, txt: '', k: 'o' }) /* 多遠都指著，不會不知道往哪開 */ } }
      if (g.step === 1) { const W = this.more.beasts.whaleshark!, d = W.o.position.distanceTo(s.pos); g.lead = 'whaleshark'; g.slots(WS); ob.push({ p: W.o.position, txt: '鯨鯊', k: 'o' }); if ((this.filmPass || this.shots.whaleshark) && !H.fly && !g.shooting) { g.step = 2; this.say('m3d') } }
      if (g.step === 2) { H.objective('回船上'); ob.push({ p: home, txt: '磐石號', k: 's' }); if (dock) this.done() }
    }
    if (m === 4) {
      const left = this.relic.mounds.filter((q) => q.item && !q.taken); if (g.step === 0) { const d = Math.hypot(s.pos.x - RELIC.x, s.pos.z - RELIC.z); if (s.pos.y > -38 || d > 24) { H.objective('找到福順號'); ob.push({ p: V(RELIC.x, RELIC.floor + 4, RELIC.z), txt: '遺址', k: 'o' }) } else g.step = 1 }
      if (g.step === 1) { H.objective('沖開沙堆', this.jet.m && this.jet.on && this.jet.m.p.distanceTo(s.pos) < 3.1 ? '太近' : '', [this.found.length, 3]); const pinged = g.sonarT < 14; let n0 = left[0]; for (const q of left) if (q.p.distanceToSquared(s.pos) < n0.p.distanceToSquared(s.pos)) n0 = q; for (const q of left) { const d = q.p.distanceTo(s.pos); if (d < 13 || pinged || q === n0) ob.push({ p: q.p, txt: q.dig >= 1 ? '文物' : '沙堆', k: 'o' }) } if (!left.length && !g.arm && g.hbT <= 0) { g.step = 2; this.bagStart() } }
      if (g.step === 2) { const v = this.bag.vy; H.objective(v > 4.4 ? '太快！' : '護送上浮', `${Math.max(0, Math.round(this.bag.integ))}%`); ob.push({ p: home, txt: '磐石號', k: 's' }); if (!this.ventLesson && this.bag.p.y > -4.5 && dh < 26) { this.bag.on = false; this.done() } }
    }
    if (m === 5) {
      const d = s.pos.distanceTo(this.tow.p); if (g.step === 0) { H.objective('找到雪燕號'); ob.push({ p: this.tow.p, txt: '雪燕號', k: 'o' }); if (d < 24) { g.step = 1; this.say('m5b') } }
      if (g.step === 1) { const r = this.ring(); H.objective('接上纜繩'); ob.push({ p: r, txt: '尾環', k: 'o' }); if (r.distanceTo(s.pos) < 5 && !g.arm) g.pick = { id: 'hook', p: r.clone(), zh: '尾環' } }
      if (g.step === 2) { const S = this.more.beasts.seal!.o.position, e = V(ICE.exit.x, -3, ICE.exit.z), de = s.pos.distanceTo(e); H.objective('跟著海豹', `${Math.max(0, Math.round(this.tow.hp))}%`); ob.push(de < 34 ? { p: e, txt: '開口', k: 's' } : { p: S, txt: '海豹', k: 'o' }); if (de < 60) this.say('m5e'); if (Math.hypot((s.pos.x - e.x) / ICE.exit.rx, (s.pos.z - e.z) / ICE.exit.rz) < 1 && s.pos.y > -4.5) this.done(); if (this.tow.hp <= 0) { g.fail('tow') } }
    }
    return true
  }
  /** 機械臂抓到東西 */
  collect(id: string) { const g = this.g; if (id === 'hook') { g.step = 2; g.s.ck = 'tow'; g.save(); this.hook(); g.hud.toast('接上了', false, 1600); return } if (id.startsWith('c2')) { this.c2!.cur!.collect(id); return } this.takeRelic(id.slice(6)) }
  // 遊玩時重用進度，結算時另取一份快照。
  private liveGoals: { q: Daily['goals'][number]; n: number; ok: boolean }[] = []
  private dailyDots: [number, number] = [0, 0]
  private dailyHome = V()
  private nearby: Sensors['list'] = []
  private byRange = (a: Sensors['list'][number], b: Sensors['list'][number]) => a.p.distanceToSquared(this.g.sub.pos) - b.p.distanceToSquared(this.g.sub.pos)
  goalState(out: typeof this.liveGoals = []) {
    const goals = this.day!.goals, g = this.g
    out.length = goals.length
    for (let i = 0; i < goals.length; i++) {
      const q = goals[i], row = out[i] ??= { q, n: 0, ok: false }
      let n = 0
      switch (q.id) {
        case 'cross': n = Number(!!g.ride?.finale); break
        case 'transfer': n = Number(g.ride?.stars()[0] ?? false); break
        case 'pilot': n = Number(g.ride?.stars()[1] ?? false); break
        case 'brood': n = g.moon?.finale ? g.moon.count : 0; break
        case 'guide': n = Number(g.moon?.stars()[0] ?? false); break
        case 'rescue': n = Number(g.moon?.stars()[1] ?? false); break
        case 'melt': n = g.floe ? g.floe.h.index + Number(!!g.floe.h.opening) : 0; break
        case 'trace': n = Number(g.floe?.h.stars()[0] ?? false); break
        case 'breath': n = g.floe && !g.floe.h.assisted ? g.floe.h.minimum : 0; break
        case 'sensor': n = this.picked; break
        case 'scan': for (const k of g.got) if (k in SPECIES) n++; break
        case 'film': n = this.shots[q.sp!] ?? 0; break
        case 'relic': n = this.found.length; break
        case 'shard': n = this.shards; break
        case 'hull': n = this.minHp; break
        case 'air': n = g.o2; break
        case 'fast': n = this.time; break
      }
      row.q = q; row.n = n; row.ok = q.id === 'fast' ? n <= q.n : n >= q.n
    }
    return out
  }
  private dailyGoals() {
    const g = this.g, d = this.day!, s = g.sub, H = g.hud, ob = g.objs, st = this.goalState(this.liveGoals), Z = ZONES[d.zone]
    let cur: typeof st[number] | undefined, c = ''
    const dots = this.dailyDots
    dots[0] = dots[1] = 0
    for (const row of st) {
      if (row.q.id === 'fast') { c = `${Math.floor(this.time / 60)}:${String(Math.floor(this.time % 60)).padStart(2, '0')}`; continue }
      if (row.q.id === 'air' || row.q.id === 'hull') continue
      dots[1]++
      if (row.ok) dots[0]++
      else cur ??= row
    }
    if (cur) {
      const progress = cur.q.id === 'film' ? '★'.repeat(cur.n) : `${cur.n}/${cur.q.n}`
      H.objective(cur.q.txt, c ? progress + (progress ? '　' : '') + c : progress, dots)
    } else { H.objective(Z.cage ? '回吊籃' : '回船上', c, dots); this.say('dF') }
    this.scanNow = cur?.q.id === 'scan'; this.fnow = false
    if (cur?.q.id === 'sensor') {
      const near = this.nearby
      near.length = 0
      for (const o of this.sens.list) if (!o.got) near.push(o)
      near.sort(this.byRange)
      for (let i = 0; i < 3 && i < near.length; i++) {
        const p = near[i].p, l = p.distanceTo(s.pos)
        if (l < 34 || g.sonarT < 13) ob.push({ p, txt: `感測器 ${Math.round(l)} m`, k: 'o' })
      }
    }
    const fl = cur?.q.id === 'film' ? cur : null; if (fl) { let b: Target | null = null, bd = 1e9; for (const T of g.life.targets) if (T.on && T.id === fl.q.sp) { const l = T.pos.distanceTo(s.pos); if (l < bd) { bd = l; b = T } } this.fnow = bd < 28; if (b && (bd < 40 || g.contacts.has(b))) ob.push({ p: b.pos, txt: SPECIES[b.id].zh, k: 'o' }) } if (cur?.q.id === 'shard' && s.pos.distanceTo(HOME.set(STERN.x, STERN.floor + 3, STERN.z)) < 60) (this.c2!.cur as Stern).seek(ob); if (cur?.q.id === 'relic') for (const q of this.relic.mounds) if (q.item && !q.taken && (g.sonarT < 14 || q.p.distanceTo(s.pos) < 14)) ob.push({ p: q.p, txt: q.dig >= 1 ? '文物' : '沙堆', k: 'o' })
    if (d.rare && !this.rareSeen) { const b = this.more.beasts[d.rare]!, l = b.o.position.distanceTo(s.pos); if (l < 34) this.say('dE'); if (l < 46 || g.contacts.has(b.t)) ob.push({ p: b.o.position, txt: g.s.seen[d.rare] ? SPECIES[d.rare].zh : '稀客', k: 'o', x: 1 }) }
    const back = Z.cage ? this.cage.group.position : d.zone === 'ice' ? this.dailyHome.set(ICE.lead.x, -3, ICE.lead.z) : this.dailyHome.set(g.ship.position.x + 7, -1.5, g.ship.position.z - 4), l = s.pos.distanceTo(back); if (!cur || (!g.helm && (g.o2 < 40 || g.pw < 25))) ob.push({ p: back, txt: `${Z.cage ? '吊籃' : d.zone === 'ice' ? '出口' : '磐石號'} ${Math.round(l)} m`, k: 's' })
    if (!ob.some((o) => !o.x) && cur) { /* 附近沒有：指著最近的那一個 */ let p: V3 | null = null, bd = 1e9; const see = (q: V3) => { const l = q.distanceToSquared(s.pos); if (l < bd) { bd = l; p = q } }, id = cur.q.id; if (id === 'sensor') for (const o of this.sens.list) { if (!o.got) see(o.p) } else if (id === 'relic') for (const q of this.relic.mounds) { if (q.item && !q.taken) see(q.p) } else if (id === 'shard') see(HOME.set(STERN.x, STERN.floor + 3, STERN.z)); else for (const T of g.life.targets) if (T.on && (id === 'film' ? T.id === cur.q.sp : !g.got.has(T.id))) see(T.pos); if (p) ob.push({ p, txt: '', k: 'o' }) }
    if ((g.helm || this.time > 20) && (Z.cage ? l < 4.2 : d.zone === 'ice' ? l < 9 && s.pos.y > -5 : Math.hypot(s.pos.x - g.ship.position.x, s.pos.z - g.ship.position.z) < 18 && s.pos.y > -4) && (!cur || (!g.helm && this.far))) this.done(); if (l > 26) this.far = true; return true
  }
  far = false
  // ───────── 收尾 ─────────
  stars(): { t: string; ok: boolean }[] {
    const g = this.g, m = this.m, kinds = [...g.got].filter((k) => k in SPECIES).length, ch = MISSIONS[m].ch, ok: [boolean, boolean] = g.ride ? g.ride.stars() : g.moon ? g.moon.stars() : g.floe ? g.floe.h.stars() : g.salvage ? g.salvage.h.stars() : m > 5 ? this.c2!.cur!.stars() : [
     
      [kinds >= 6, this.minHp >= 95], [this.time <= 240, !this.sharkHit], [kinds >= 4, this.minHp >= 40], [(this.shots.whaleshark ?? 0) >= 3, Object.keys(this.shots).length >= 5], [this.bag.integ >= 90, !this.bag.burst], [this.tow.hits === 0, g.o2 >= 40],
    ][m] as [boolean, boolean]; return [{ t: '完成', ok: true }, { t: ch[0], ok: ok[0] }, { t: ch[1], ok: ok[1] }]
  }
  done() {
    if (this.mending) return; this.film.on = false; const S = this.g.s; if (this.m === DAILY && this.day!.zone === 'stern' && this.shards >= 3) { const k = DISHES.findIndex((d, i) => i > 0 && !S.dish.includes(d)); if (k > 0 && Math.floor((S.bits + 3) / N) > S.dish.filter((d) => d !== DISHES[0]).length) return this.mend(k, () => this.g.finish(), '', 3) /* 片數夠拼的盤子比手上的多：包括以前拼到一半離開、欠著的那一個 */; S.bits += 3 }
    this.hush(); this.g.finish()
  }
  /** 每日下潛的分數 */
  score() { const d = this.day!, st = this.goalState(), g = this.g, a = st.reduce((s, x) => s + (x.ok ? x.q.pts : 0), 0), sp = [...g.got].filter((k) => k in SPECIES).length * 20, film = Object.values(this.shots).reduce((s, v) => s + v * 15, 0), rare = this.rareSeen ? 120 : 0, tot = Math.round((a + sp + film + rare) * d.mul * (1 + .1 * (g.s.base.hall ?? 0))), k = st.filter((x) => x.ok).length / 3 * .84 + (rare ? .12 : d.rare ? 0 : .08) + Math.min(.08, sp / 1000); return { st, a, sp, film, rare, tot, g: grade((d.zone==='passage'||d.zone==='moon'||d.zone==='floe') && st.every(q=>q.ok) ? 1 : k) } }
  condTxt(d: Daily) { return [ZONES[d.zone].m > 150 ? '深處' : TIME[d.time], CUR[d.cur], VIS[d.vis]] }
}
export { VENT }
