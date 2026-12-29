// 雲梯救援：站在雲梯籃裡，左手開籃子、右手轉頭瞄準。先用水壓住窗口的火，再把人扶進籃子送下去。
import { view } from './screen.ts'
import { keep } from './save.ts'
import * as THREE from 'three'
import type { MissionDef } from '../missions.ts'
import { COLS, CW, FH, FLOOR, ROWS, SILL, TowerSim, WH, WW, Y0, type TV } from '../sim/tower.ts'
import { Builder } from '../render/geo.ts'
import { chunks } from '../render/road.ts'
import { nightSky } from '../render/street.ts'
import { skyline, roof, windowBay, runoff, weatherWall } from '../render/skyline.ts'
import { mat, patch, PL, tex, W } from '../render/mats.ts'
import { Truck, TX, TY, strobe } from '../render/truck.ts'
import { Person } from '../render/people.ts'
import { K, type Flames, type Particles } from '../render/fx.ts'
import type { Pipeline } from '../render/pipeline.ts'
import type { Tier } from '../quality.ts'
import { FxPool } from './hose.ts'
import { gearOf } from './player.ts'
import { has } from './meta.ts'
import { FIRST, hold, IDLE, NEW, tap, type Coach } from './coach.ts'
import { buzz, pinOf, type Act, type Pin, type VicIcon } from './hud.ts'
import type { Host, Result } from './run.ts'
const X0 = 8.45, ZF = -10.5, ZN = ZF + 1.95, ZO = ZF + 5.6, TT = new THREE.Vector3(18.4, TY, -2.5), CAP = 3
interface Drop { x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number; lit: number; s: number }
const wx = (c: number) => X0 + (c + 0.5) * CW, wy = (r: number) => Y0 + r * FH
let lastSeed = -1 // 同一題重來就跳過開場全景
let fails = 0 // 連續沒過幾次
export class Tower {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(64, 2, 0.05, 260); sim: TowerSim; m: MissionDef; h: Host; pl: Pipeline; tier: Tier; fl: Flames; pt: Particles; pool = new FxPool(); x = 20; y = 5.2; /** 籃子離牆：平常拉遠看全局，對準窗口才貼過去 */ z = ZO; intro = 2.9; vx = 0; vy = 0; yaw = 0; pitch = 0.34; press = 1; flow = 0; fog = false; heat = 0; shake = 0; kick = 0; t = 0; done = false; over = 0; res: Result | null = null; maxHeat = 0; hold = 0; carry: TV[] = []; persons = new Map<string, Person>(); drops: Drop[] = []; private emit = 0; private bucket = new THREE.Group(); private secs: THREE.Object3D[] = []; private panes: THREE.InstancedMesh; private glow: THREE.InstancedMesh; private lit: THREE.InstancedMesh; private lamps: number[] = []; private soot: THREE.InstancedMesh; private cuts: Record<string, THREE.Object3D> = {}; private holdId = ''; private cryT = 2; private lamp: THREE.SpotLight; private truck = new Truck('ladder', false, true); private near = 0; private puff = 0; private said = new Set<string>(); private sway = 0; npc: Person[] = []; private dmg = 0; private fade = 1; private rain: number; private speed: number; private gear; private flick = 1; private pulls = 0; private outs = 0; private hitT = 0; private pullT = 0; private pullX = 0; private leak: number; private falling: { x: number; y: number; v: number; w: number }[] = []
  constructor(m: MissionDef, pl: Pipeline, tier: Tier, fx: { fl: Flames; pt: Particles }, h: Host, k = 1) {
    if (lastSeed === m.tower!.seed) this.intro = 0.02; lastSeed = m.tower!.seed; this.m = m; this.h = h; this.pl = pl; this.tier = tier; this.fl = fx.fl; this.pt = fx.pt; const w = m.weather; this.sim = new TowerSim(m.tower!.seed, { wind: w === 'wind', rain: w === 'rain' || w === 'storm', k }); this.sim.ease = this.green ? 1.7 : 1
    this.firstRun = m.id === 'tower' && this.green
    if (this.green && !this.firstRun) this.ease(Math.min(3, fails))
    this.gear = gearOf(h.save.up); this.leak = (m as { cond?: string }).cond === 'lowwater' ? 0.6 : 1; this.speed = (has(h.save, 5) ? 1.25 : 1) * (0.94 + this.gear.speed * 0.06); this.rain = w === 'rain' ? 0.75 : w === 'storm' ? 1 : 0; if (has(h.save, 3)) for (const p of this.sim.people) p.life = p.max = p.max * 1.15
    const S = this.scene; S.fog = new THREE.Fog(0x120f10, 70, 210); const sky=nightSky(), city=skyline(); this.owned.push(sky.material,city.material); S.add(sky,city); S.add(chunks([[-80, 'home', 3], [-40, 'shop', 12], [0, 'tower', 21], [40, 'home', 30], [80, 'shop', 39]], true));
    S.add(this.facade()); const T = this.truck; T.g.position.set(TT.x - TX, 0, TT.z); T.ladder.visible = false; S.add(T.g)
    // 會變動的部分：玻璃、火光、燻黑
    const n = COLS * ROWS, q = new THREE.PlaneGeometry(1, 1); this.panes = new THREE.InstancedMesh(q, mat('glassB'), n); this.glow = new THREE.InstancedMesh(q, new THREE.MeshBasicMaterial({ map: glowTex(), color: 0xffffff, fog: false }), n); this.lit = new THREE.InstancedMesh(q, new THREE.MeshBasicMaterial({ map: tex('quilt.webp'), color: 0xffffff }), n); this.soot = new THREE.InstancedMesh(q, new THREE.MeshBasicMaterial({ map: sootTex(), transparent: true, depthWrite: false, fog: false }), n); for (const o of [this.panes, this.glow, this.lit, this.soot]) { o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.frustumCulled = false; S.add(o) } for (let i = 0; i < n; i++) { this.glow.setColorAt(i, new THREE.Color(0, 0, 0)); const k = (i * 7919 + m.tower!.seed * 31) % 97; this.lamps.push(k < 37 ? 1 : k < 89 ? 2 : 0); this.lit.setColorAt(i, k >= 37 ? new THREE.Color(0.24, 0.32, 0.46) : k % 3 ? new THREE.Color(1.5, 0.95, 0.5) : new THREE.Color(0.75, 0.95, 1.1)) }
    for (const v of this.sim.people) { const p = new Person(v.who); if (v.name === '王伯伯') p.m.color.set(0xb8c4d8); if (v.name === '弟弟') p.m.color.set(0xd8c8a8); p.g.position.set(wx(v.c), wy(v.r) + ({ ama: 0.86, agong: 0.86, kid: 0.9, guard: 0.86, cat: SILL, dog: 0.84 }[v.who]), ZF - 0.42); p.g.visible = false; S.add(p.g); this.persons.set(v.id, p); if (v.grille) { const b = new Builder(); for (let i = 0; i < 9; i++) b.cyl('metal', -WW / 2 + (i / 8) * WW, 0, 0, 0.012, 0.012, WH, 6); for (const y of [0.02, WH / 2, WH - 0.04]) b.box('metal', 0, y, 0, WW, 0.025, 0.025, 0.004); const g = b.build(); g.position.set(wx(v.c), wy(v.r) + SILL, ZF + 0.1); S.add(g); this.cuts[v.id] = g } }
    for (const [who, x, z] of [['medic', 24.6, -8.4], ['ff', 25.6, -8.9], ['medic', 23.6, -8.7]] as const) { const p = new Person(who); p.g.position.set(x, 0.15, z); p.g.rotation.y = Math.atan2(25.4 - x, ZO - z); S.add(p.g); this.npc.push(p) }
    this.makeBucket(); this.makeFlag(); this.lamp = new THREE.SpotLight(0xfff0dc, 26, 34, 0.55, 1, 1.25); this.lamp.position.set(0.1, 0.2, 0); this.lamp.target.position.set(0, -0.05, -5); this.cam.add(this.lamp, this.lamp.target, h.vm.root); S.add(this.cam); this.place(); this.resize(); h.hud.el.classList.add('tw') }
  /** 外牆：樓板線、窗洞、每間房的內裝；窗洞是真的凹進去 */
  private facade() {
    const b = new Builder(), stains=new Builder(), w = COLS * CW, H = Y0 + ROWS * FH, z = ZF, wall = 'facade_tile'; b.quad(wall, [X0, 0, z], [w, 0, 0], [0, 3.05, 0]); for (let r = 0; r <= ROWS; r++) { const y0 = r ? wy(r - 1) + SILL + WH : 3.05, y1 = r < ROWS ? wy(r) + SILL : H + 1; b.quad(wall, [X0, y0, z], [w, 0, 0], [0, y1 - y0, 0]) }
    for (let r = 0; r < ROWS; r++) { const y = wy(r) + SILL; for (let c = 0; c <= COLS; c++) { const a = c ? wx(c - 1) + WW / 2 : X0, e = c < COLS ? wx(c) - WW / 2 : X0 + w; b.quad(wall, [a, y, z], [e - a, 0, 0], [0, WH, 0]) } b.box('concrete', X0 + w / 2, wy(r) - 0.12, z + 0.05, w + 0.1, 0.14, 0.16, 0.02)
      for (let c = 0; c < COLS; c++) { const x = wx(c), L = x - WW / 2, R = x + WW / 2, d = 0.24, k = (r * 31 + c * 17) % 7; b.quad('concrete', [L, y, z], [0, 0, -d], [0, WH, 0]); b.quad('concrete', [R, y, z - d], [0, 0, d], [0, WH, 0]); b.quad('concrete', [L, y, z], [WW, 0, 0], [0, 0, -d]); b.quad('concrete', [L, y + WH, z - d], [WW, 0, 0], [0, 0, d]); const Z = z - d, D = 2.3, l = x - CW / 2 + 0.12, rr = x + CW / 2 - 0.12, f = wy(r), top = f + FH - 0.2
        b.quad('plaster', [l, f, Z - D], [rr - l, 0, 0], [0, top - f, 0]); b.quad('plaster', [l, f, Z], [0, 0, -D], [0, top - f, 0]); b.quad('plaster', [rr, f, Z - D], [0, 0, D], [0, top - f, 0]); b.quad('ceiling', [l, top, Z - D], [rr - l, 0, 0], [0, 0, D]); b.quad('wood_floor', [l, f, Z], [rr - l, 0, 0], [0, 0, -D]); b.box('veneer', x + 0.75, f, Z - D + 0.32, 1, 1.9, 0.5, 0.02); b.box('metal', x, y - 0.03, z + 0.03, WW + 0.14, 0.05, 0.1, 0.01); b.box('metal', x, y + WH - 0.02, z + 0.02, WW + 0.14, 0.05, 0.06, 0.01); for (const s of [-1, 1]) b.box('metal', x + s * (WW / 2 + 0.03), y, z + 0.02, 0.06, WH, 0.06, 0.01)
        windowBay(b,x,y,z,WW,WH,r*13+c*5,this.sim.people.some(v=>v.r===r && v.c===c))
        if(k===1||k===4)runoff(stains,x+1.28,y+.1,z+.005)
        // 窗洞之外才加窗台、滴水槽和管線，保留籃子與受困者的淨空。
        b.box('concrete',x,y-.11,z+.105,WW+.27,.083,.29,.009)
        b.quad('metalD',[L-.07,y-.144,z+.006],[WW+.14,0,0],[0,.044,0])
        if(c===1||c===4){
          const u=x+1.78
          b.cyl('metalD',u,f,z+.17,.057,.057,FH,8)
          b.cyl('metal',u,f+.43,z+.17,.079,.079,.11,8)
          b.box('metalD',u,f+.44,z+.074,.11,.055,.17)
        }
        if(k===0||k===3||k===6){
          const a=k===3?L+.16:R-.16
          for(let j=0;j<4;j++)b.quad('curtain',[a-.16+j*.08,y,Z+(j%2?.005:.055)],[.081,0,j%2?.05:-.05],[0,WH,0])
        }
        if (k === 1 || k === 4) { b.box('white', x + 1.28, y + 0.1, z + 0.173, 0.78, 0.55, 0.34, 0.03); b.cyl('metalD', x + 1.16, y + 0.38, z + 0.343, 0.22, 0.22, 0.012, 14, 1.571)
          for(const dx of [1.04,1.53])b.box('metalD',x+dx,y+.045,z+.2,.055,.055,.42)
          for(let n=-2;n<=2;n++)b.box('metal',x+1.16,y+.37+n*.072,z+.358,.35,.018,.02,0) } if (k === 2) b.quad('curtain', [L, y, Z + 0.03], [WW * 0.45, 0, 0], [0, WH, 0]); if (k === 5) b.push(x, y + WH + 0.05, z + 0.3, 0, 0.2).box((r + c) % 3 ? 'gasgrey' : 'green', 0, 0, 0, WW + 0.3, 0.03, 0.66, 0.006).pop() } }
    b.tube('metalD', [[X0 + 0.35, 0, z + 0.08], [X0 + 0.35, H / 2, z + 0.08], [X0 + 0.35, H, z + 0.08]], 0.055, 8, 8); b.tube('metalD', [[X0 + w - 0.3, 0, z + 0.08], [X0 + w - 0.3, H / 2, z + 0.08], [X0 + w - 0.3, H, z + 0.08]], 0.055, 8, 8); b.box('concrete', X0 + w / 2, H + 0.9, z - 3, w + 0.4, 0.5, 6.6, 0.03); b.quad('concrete', [X0, 0, z - 6], [0, 0, 6], [0, H + 1, 0]); b.quad('concrete', [X0 + w, 0, z], [0, 0, -6], [0, H + 1, 0])
    roof(b,X0,z,w,H+.9,-1,13)
    // 一樓：騎樓鐵門與招牌
    for (let c = 0; c < COLS; c++) { const x = wx(c), q = (c * 3 + 1) % 8, r = q >> 2; b.quad('shop', [x - 1.42, 0.15, z + 0.04], [2.84, 0, 0], [0, 2.75, 0], 1, [(q % 4) / 4 + 0.004, 0.754 - r * 0.25, (q % 4) / 4 + 0.246, 0.998 - r * 0.25]); b.box('gasgrey', x - 1.45, 0.15, z + 0.08, 0.1, 2.8, 0.12, 0.01) } b.quad('sign2', [X0 + 2, 2.95, z + 0.2], [4.6, 0, 0], [0, 0.62, 0], 1, [0, 0.625, 1, 0.75]); b.quad('sign2', [X0 + 14, 2.95, z + 0.2], [4.6, 0, 0], [0, 0.62, 0], 1, [0, 0.25, 1, 0.375]); const group=b.build()
    const streak=new THREE.MeshBasicMaterial({map:sootTex(),transparent:true,opacity:.41,depthWrite:false})
    this.owned.push(streak,weatherWall(group));group.add(stains.build({map:()=>streak}))
    return group }
  private makeBucket() { for (const _ of buildRig(this.scene,this.bucket,this.secs)); }
  /** 籃子與梯子的位置（梯子從車頂伸到籃子底） */
  private arm = new THREE.Vector3()
  private place() { const s = Math.sin(this.t * 0.9) * 0.02 * (1 + this.y * 0.05) + this.sway, B = this.bucket; B.position.set(this.x + s, this.y + Math.sin(this.t * 1.3) * 0.008, this.z); B.rotation.z = -this.vx * 0.006 + s * 0.12; const d = this.arm.set(B.position.x, B.position.y - 0.3, this.z + 0.6).sub(TT), L = d.length(), n = this.secs.length; this.secs.forEach((o, i) => { const u = (i / (n - 1)) * Math.max(0, L - 7.4); o.position.copy(TT).addScaledVector(d, u / L); o.position.y += i * 0.04; o.rotation.set(0, -Math.atan2(d.z, d.x), Math.asin(d.y / L), 'YXZ'); o.scale.x = Math.min(1, L / 7.4) }); this.truck.turn.rotation.y = -Math.atan2(d.z, d.x); this.cam.position.set(B.position.x, B.position.y + 1.56, this.z + 0.12) }
  private once(k: string, f: () => void) { if (!this.said.has(k)) { this.said.add(k); f() } }
  get people() { return this.sim.people.filter((v) => v.state === 'safe' && !v.bonus).length }
  /** 目前可以扶進籃子的人 */
  private firstRun: boolean
  private ease(level: number) {
    this.kind = level; this.sim.ease += level * 0.5; this.sim.G *= 1 - level * 0.28
    for (const p of this.sim.people) { p.life *= 1 + level * 0.45; p.max *= 1 + level * 0.45 }
  }
  target() { let b: TV | null = null, bd = 9; for (const v of this.sim.people) { if (v.state !== 'wait') continue; const dx = Math.abs(this.x - wx(v.c)), dy = Math.abs(this.y - wy(v.r) - 0.15); if (dx < (this.firstRun ? 1.5 : 1.15) && dy < (this.firstRun ? 1.25 : 0.95) && dx + dy < bd) { bd = dx + dy; b = v } } return b }
  private act(): (Act & { dur: number; run: () => void }) | null { const v = this.target(); if (!v) return null; const reach = this.z < ZN + 0.7; const i = this.sim.idx(v.r, v.c), a = this.h.audio; if (this.carry.length < CAP && !reach && this.sim.burn[i] < 0.3) return null; if (v.grille && reach) return { id: 'g' + v.id, icon: 'axe', label: '剪開', hold: true, dur: 1.5, run: () => { v.grille = false; this.cuts[v.id].visible = false; a.axe(true); a.latch(); for (let q = 0; q < 14; q++) this.pool.spark(wx(v.c), wy(v.r) + 1.5, ZF + 0.2, 1.5) } }; if (this.carry.length >= CAP) return null; const dn = this.sim.idx(v.r - 1, v.c), low = dn >= 0 && this.sim.burn[dn] > 0.5; if (low || this.sim.burn[i] > 0.3) { this.hotW = low ? dn : i; this.sprayT = 0.4; return null }
    return { id: 'v' + v.id, icon: v.bonus ? 'paw' : v.kind === 'child' ? 'child' : 'support', label: '上來', hold: true, dur: v.bonus ? 0.5 : 0.8, run: () => { v.state = 'basket'; this.carry.push(v); const p = this.persons.get(v.id)!, k = this.carry.length - 1; this.bucket.add(p.g); const X = [-0.66, 0.66, 0.1][k], Y = v.who === 'kid' || v.bonus ? 0 : -0.02, R = Math.PI + [0.5, -0.5, 0][k]; if (this.hug) { const h = this.hug; h.p.g.position.set(h.to[0], h.to[1], h.to[2]); h.p.g.rotation.y = h.to[3] } p.u.uBend.value = 0; p.g.position.set(X, Y, 0.36); p.g.rotation.y = R; p.g.scale.setScalar(0.96); this.hug = { p, t: 0, to: [X, Y, 0.36, R] }; this.call = null; this.rest = 0; a.ok(); a.cheer(); buzz([30, 40, 30]); for (const q of this.npc) q.hop = 1.6; this.h.hud.big(`接到${v.name}！`, false, 1.8) } } }
  /** 開場：先在街上抬頭看整棟樓，再切進籃子 */
  private opening(dt: number) { const i = this.h.input, k = 1 - this.intro / 2.9; this.intro -= dt; if (this.intro > 0 && this.intro < 2.2 && (i.spray || i.hold || Math.hypot(i.mx, i.my) > 0.5)) this.intro = 0; this.h.vm.root.visible = this.intro <= 0; if (this.intro <= 0) { this.cam.fov = 64; this.cam.updateProjectionMatrix(); this.fade = 0.7; this.place(); return } this.cam.fov = 66; this.cam.updateProjectionMatrix(); this.cam.position.set(31.5 - k * 1.6, 1.9 + k * 0.5, 7.6 - k * 0.8); this.cam.lookAt(18.5, 11.5 + k * 1.5, ZF); this.fade = Math.max(0, this.fade - dt * 4); this.pl.comp.uniforms.uFade.value = this.fade; this.pl.comp.uniforms.uMask.value = 0; this.h.hud.pins([]); this.sim.step(dt * 0.5); this.events(); this.pool.update(dt); for (const p of this.persons.values()) if (p.g.visible) p.update(dt); this.h.audio.mix({ fire: 0.5, roar: 0.4, flow: 0, fog: false, steam: 0, breath: 0, rate: 0, mask: false, low: false, amb: 1 }); this.h.hud.update(dt) }
  /** 點窗口或卡車標記：籃子自己開過去 */
  private aim: [number, number] | null = null
  private toPin(q: Pin) { if (q.icon === 'heat') return; this.aim = q.icon === 'truck' ? [this.x, 0.4] : [wx(Math.round((q.wx - X0) / CW - 0.5)), wy(Math.round((q.wy - Y0 - SILL - WH - 0.42) / FH)) + 0.15]; this.h.hud.select(q); this.h.audio.click(0.12, 1800) }
  prog() { let k = this.h.hud.good * 0.001 + this.hold + this.carry.length * 1e3 + Math.round(this.x / 4) + Math.round(this.y / 3) * 10; for (const v of this.sim.people) k += v.state === 'safe' ? 1e5 : 0; return k }
  /** 這個操作玩家自己做對過了沒：沒有的話，籃子、鏡頭都不替他動 */ private knows(id: string) { return this.h.coach?.knows(id) ?? true }
  help() { if (this.aim || this.done || this.target() || !this.knows('mvt')) return; const L = this.h.hud.suggest(); if (L && L.icon !== 'heat') this.toPin(L) }
  private seen = 0; private hand = 0; private look = 0
  private drift(dt: number): [number, number] | null { const i = this.h.input, H = this.h.hud; while (i.take('tap')) { const q = i.tapPin ?? H.pick(...i.tap); if (q) { this.toPin(q); if (this.aim) this.h.coach?.did('pt') } else this.h.coach?.fumble('pt') } if (i.looked !== this.seen) { this.seen = i.looked; this.hand = 1.2; this.look = 0 } this.hand -= dt; this.look -= dt; if (this.aim) this.look = 1.2; if (this.look > 0 && this.hand <= 0 && !i.spray) { const k = Math.min(1, dt * 2.4); this.yaw -= this.yaw * k; this.pitch += (-0.12 - this.pitch) * k } const g = this.aim; if (!g) return null; const dx = g[0] - this.x, dy = g[1] - this.y; if (Math.hypot(i.mx, i.my) > 0.15 || this.heat > 0.7 || (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) || (g[1] < 0.5 && this.y < 0.5)) { this.aim = null; H.select(null); return null } return [Math.max(-1, Math.min(1, dx * 0.9)), -Math.max(-1, Math.min(1, dy * 0.9))] }
  private windowGoal?:TV
  private jet=false
  private own=false
  private basket(dt:number){
    const {h,sim:s}=this,g=h.guide!,i=h.input
    if(g.freeze>0){g.freeze-=dt;return}
    if(g.auto){this.heat=Math.min(.7,this.heat);for(const v of s.people)v.life=Math.max(v.life,12)}
    const back=this.carry.length>=CAP || this.carry.length>0 && !s.people.some(v=>v.state==='wait')
    let v=this.windowGoal
    if(!v || v.state!=='wait'){
      let best=Infinity
      v=undefined
      for(const o of s.people)if(o.state==='wait'){
        const d=Math.hypot(wx(o.c)-this.x,wy(o.r)-this.y)+(o.bonus?10:0)
        if(d<best){best=d;v=o}
      }
      this.windowGoal=v;this.first=v??null
    }
    const down=back||!v,x=down?this.x:wx(v!.c),y=down?.48:wy(v!.r)+.15
    const dx=x-this.x,dy=y-this.y,d=Math.hypot(dx,dy),near=d<(down?.19:.6)
    const id=down?'truck':v!.id
    g.tick(dt,id,d)
    if(i.touching && !this.own){this.jet=false;this.holdId='';this.hold=0}
    const a=!down && near?this.act():null
    const hot=!down && near && !this.clear(v!)
    const b=this.holdId || this.jet?'':hot?'straight':a?.icon??''
    const req=g.request(!!b,hot?'sp':'a_tower_'+a?.icon)
    if(req){this.own=req==='manual';if(hot)this.jet=true;else this.holdId=a!.id}
    // 籃子對準窗口後鏡頭會俯仰，畫面上的箭頭不一定還和世界高度同向。
    const pin=g.goal?.id===id?g.pin:undefined
    const toward=pin && (i.mx*(pin.x-view.w/2)+i.my*(pin.y-view.h/2))>.78*Math.hypot(pin.x-view.w/2,pin.y-view.h/2)
    const move=g.walking||g.helping||toward||i.mx*dx-i.my*dy>.04
    if(move && !near){
      if(g.helping)g.assisted=true
      this.x+=dx/d*Math.min(d,dt*4.1);this.y+=dy/d*Math.min(d,dt*4.1)
    }
    if(near && !down && g.walking){g.walking=false;if(!g.helping)g.moved('mvt');g.made()}
    this.z+=((near && !hot && !down?ZN:ZO)-this.z)*Math.min(1,dt*5)
    this.place()
    const lo=v?s.idx(v.r-1,v.c):-1
    const ty=hot && lo>=0 && s.burn[lo]>.3?wy(v!.r-1)+1.6:y+1.38
    this.yaw+=(-Math.atan2(dx,this.z-ZF)-this.yaw)*Math.min(1,dt*5)
    this.pitch+=(Math.atan2(ty-this.y-1.56,Math.hypot(dx,this.z-ZF))-this.pitch)*Math.min(1,dt*5)
    if(this.jet && !hot){this.jet=false;g.success('sp',this.own)}
    this.fog=hot && this.z-ZF<3
    s.step(dt*(g.slow?.4:1));this.water(dt,this.jet)
    if(this.jet && this.flow>.1)s.splash(x-X0,ty,dt*8,this.fog)
    this.events();this.pool.update(dt)
    if(a && this.holdId===a.id){
      if((this.hold+=dt/a.dur)>=1){a.run();g.success('a_tower_'+a.icon,this.own);this.holdId='';this.hold=0}
    }else if(!a){this.holdId='';this.hold=0}
    if(back && this.y<.8){this.unload();g.success()}
    for(const p of this.persons.values())if(p.g.visible)p.update(dt)
    this.cries(dt);this.view(dt,0,0)
    g.tally(this.people,this.m.need)
    g.world(this.cam,{x,y:ty,z:ZF,id,icon:down?'truck':hot?'straight':a?.icon??(v?.bonus?'paw':'carry')},b,['ladderT','carry','truck'],down?2:near?1:0,[view.w/2,view.h-48])
    if(this.jet||this.holdId||g.walking||this.done)h.coach?.none()
    else if(b)g.show()
    else g.show({id:'basket',kind:'drag',at:[view.w/2,view.h-55],v:[g.pin!.x-view.w/2,g.pin!.y-view.h+55]})
  }
  update(dt: number) {
    const { h, sim: s } = this, inp = h.input, a = h.audio, H = h.hud; if(h.guide && this.intro>0){this.intro=0;h.vm.root.visible=true;this.place()} if (this.intro > 0) { this.opening(dt); return } if (!this.done) this.t += dt; else if ((this.over -= dt) <= 0 && this.res) { const r = this.res; this.res = null; h.end(r); return }
    if(h.guide){if(!this.done)this.basket(dt);return}
    const [lx, ly] = inp.look2(); this.yaw = Math.max(-2.9, Math.min(2.9, this.yaw - lx * 0.0036)); this.pitch = Math.max(-1.25, Math.min(1.2, this.pitch - ly * 0.0032)); if (inp.take('fog')) { this.fog = !this.fog; a.click(0.15, 1400); h.coach?.did(this.fog ? 'fg' : 'fs') }
    // 開籃子：左右平移、上下升降，有一點慣性
    if (this.pullT > 0) this.pullT -= dt; const ap = this.drift(dt), ca = this.reach(dt, inp.mx, inp.my), mx = this.done ? 0 : this.pullT > 0 ? this.pullX : ap ? ap[0] : ca[0], my = this.done ? 0 : this.pullT > 0 ? 0.35 : ap ? ap[1] : ca[1], q = Math.min(1, dt * 3.2), px = this.vx; this.vx += (mx * 3.3 * this.speed - this.vx) * q; this.vy += (-my * (my > 0 ? 3.6 : 3) * this.speed - this.vy) * q; this.x += this.vx * dt; this.y += this.vy * dt; const xa = X0 + 1, xb = X0 + COLS * CW - 1, yb = wy(ROWS - 1) + 0.7; if (this.x < xa || this.x > xb) { this.x = Math.max(xa, Math.min(xb, this.x)); this.vx = 0 } if (this.y < 0.45 || this.y > yb) { if (this.y < 0.45 && this.vy < -1.4) { this.shake = 0.4; a.step(1) } this.y = Math.max(0.45, Math.min(yb, this.y)); this.vy = 0 } const T0 = this.done ? null : this.target(), dock = T0 && Math.abs(this.x - wx(T0.c)) < 0.95 && Math.abs(this.y - wy(T0.r) - 0.15) < 0.8 && s.burn[s.idx(T0.r, T0.c)] < 0.35 && this.carry.length < CAP; this.z += Math.max(-dt * 3.4, Math.min(dt * 3.4, ((dock ? ZN : ZO) - this.z) * Math.min(1, dt * 4))); this.sway += ((px - this.vx) * 0.05 - this.sway) * Math.min(1, dt * 2)
    // 第一次自己出水就放慢火勢，不必先失敗，也不能全程不滅火。
    if (this.firstRun && !this.kind && inp.spray && !this.done) this.ease(3)
    s.step(dt); this.water(dt, inp.spray && !this.done); this.events(); this.pool.update(dt)
    // 熱
    let hot = 0; this.near = 0; for (let i = 0; i < s.burn.length; i++) { const b = s.burn[i]; if (b < 0.1) continue; const dx = this.x - wx(i % COLS), dy = this.y + 1.2 - (wy((i / COLS) | 0) + 1.6), d2 = dx * dx + dy * dy * (dy > 0 ? 0.55 : 1.5) + (this.z - ZN) ** 2 * 0.14; hot += b / (1 + d2 * 0.55); this.near += b / (1 + d2 * 0.12) } this.near = Math.min(1, this.near / 3); const k = Math.max(0, hot - 0.5) * (this.fog && this.flow > 0.3 ? 0.3 : 1); this.warm = k > 0; this.heat = Math.max(0, Math.min(1.02, this.heat + dt * (k > 0 ? (Math.min(0.13, k * 0.11) / this.gear.heat) * (this.green ? 0.45 / (1 + this.kind * 0.6) : 1) : -0.08))); this.maxHeat = Math.max(this.maxHeat, this.heat); if (this.heat > 0.65) this.once('heat' + ((this.t / 12) | 0), () => { this.fogT = 5 }); if (this.heat >= 1 && !this.done) { if (this.pulls++) { if (s.people.every((v) => v.bonus || v.state === 'safe' || v.state === 'lost' || v.state === 'basket')) { for (const v of this.carry) v.state = 'safe'; this.finish(true) } else this.finish(false, 'heat') } else { let l = 0, r = 0; for (let i = 0; i < s.burn.length; i++) { const dy = Math.abs(wy((i / COLS) | 0) - this.y); if (dy < 5) { if (wx(i % COLS) < this.x) l += s.burn[i]; else r += s.burn[i] } } const room = (this.x - xa) / (xb - xa); this.pullX = room < 0.2 ? 1 : room > 0.8 ? -1 : l < r ? -1 : 1; this.pullT = 1.7; this.heat = 0.62; this.shake = 0.7; a.flare(); H.big('太燙了！', true, 1.8); this.fogT = 6 } }
    // 落下的玻璃
    for (const f of this.falling) { f.w -= dt; if (f.w > 0) continue; f.v += 9.8 * dt; f.y -= f.v * dt; if (Math.random() < 0.8) this.pool.add({ x: f.x + (Math.random() - 0.5) * 1.1, y: f.y, z: ZF + 0.5 + Math.random() * 0.5, vx: 0, vy: -f.v * 0.6, vz: 0.3, life: 0.35, s0: 0.03, s1: 0.03, r: 0.7, g: 0.8, b: 0.85, a: 0.9, k: K.dot }); if (Math.abs(f.y - this.y - 1.8) < f.v * dt + 0.2 && Math.abs(f.x - this.x) < 1.15 && this.z < ZN + 1.6 && !this.done) { this.shake = 1; buzz(60); this.dmg = 0.8; this.heat = Math.min(0.98, this.heat + 0.12); a.glass(0); H.big('小心玻璃！', true); f.y = -99 } } if (this.falling.length) { let n = 0; for (const f of this.falling) if (f.y > 0) this.falling[n++] = f; this.falling.length = n }
    // 動作
    const A = this.done ? null : this.act(), own = !!A && this.knows('a_tower_' + A.icon) && this.green && !!this.call && this.target() === this.call && this.z < ZN + 0.7; H.acts(A ? [A] : []); this.gaze(dt); if (A && (inp.hold || own)) { if (this.holdId !== A.id) { this.holdId = A.id; this.hold = 0 } this.hold += (dt / A.dur) * (inp.hold ? 1 : 0.7); if (Math.random() < dt * 14 && A.id[0] === 'g' && this.target()) { const v = this.target()!; this.pool.spark(wx(v.c) + (Math.random() - 0.5), wy(v.r) + 1.5, ZF + 0.2, 1); if (Math.random() < 0.3) a.click(0.2, 3400) } if (this.hold >= 1) { this.hold = 0; this.holdId = ''; if (inp.hold) h.coach?.did('a_tower_' + A.icon); inp.hold = false; A.run() } } else this.hold = Math.max(0, this.hold - dt * 3); H.progress(this.hold); if (inp.take('act') || inp.take('act2')) { /* 都用長按 */ }
    if (this.carry.length && this.y < 0.75 && !this.done) this.unload(); for (const p of this.persons.values()) if (p.g.visible) p.update(dt); for (const p of this.npc) p.update(dt); this.cries(dt); this.script(dt, A); this.place(); this.view(dt, lx, ly) }
  private meet = 0
  private unload() { this.hug = null; this.meet = 2.2; if (this.green) this.rest = -1.4; const n = this.carry.length === 1 ? this.carry[0].name : this.carry.length + ' 位', a = this.h.audio; for (const v of this.carry) { v.state = 'safe'; keep(this.h.save, v.who); const p = this.persons.get(v.id)!, i = this.sim.people.filter((q) => q.state === 'safe').length; this.scene.add(p.g); p.g.position.set(26.6 + i * 0.85, 0.15, -8.2 - (i % 2) * 0.5); p.g.rotation.y = Math.atan2(this.x - p.g.position.x, this.z - p.g.position.z); p.hop = 1.6; p.g.scale.setScalar(1) } for (const q of this.npc) q.g.rotation.y = Math.atan2(this.x - q.g.position.x, this.z - q.g.position.z); this.carry = []; a.win(); a.cheer(); for (const q of this.npc) q.hop = 1.6; this.h.hud.big(`${n}平安！`, false, 1.8); if (!this.sim.people.some((v) => v.state === 'wait' || v.state === 'hidden')) this.finish(true); }
  private water(dt: number, want: boolean) {
    const g = this.gear; if (want) this.press = Math.max(0.35, this.press - (dt * (this.fog ? 0.04 : 0.055)) / g.pump / this.leak); else this.press = Math.min(1, this.press + dt * 0.22 * g.pump * this.leak); this.flow += ((want ? 0.35 + 0.65 * this.press : 0) - this.flow) * Math.min(1, dt * (want ? 5 : 9)); const n = this.h.vm.tip.getWorldPosition(new THREE.Vector3()), d = new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch)); if (n.distanceTo(this.cam.position) > 2) n.copy(this.cam.position)
    if (want && this.flow > 0.05) { const rate = (this.fog ? 90 : 72) * Math.min(1, this.tier.drops / 110), L = 7.2 * this.flow; this.emit += dt * rate; this.sim.used += L * dt; const v0 = (this.fog ? 11 : 24) * (0.55 + 0.45 * this.flow); let D = d.z < -0.05 ? (n.z - ZF) / -d.z : 14; D = Math.min(D, 18); const tt = D / v0; const e = d.clone().setY(d.y + Math.min(0.4, (4.9 * tt * tt) / D)).normalize(), r = new THREE.Vector3().crossVectors(e, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, e); while (this.emit > 1) { this.emit--; if (this.drops.length > this.tier.drops) this.drops.shift(); const sp = this.fog ? 0.3 : 0.022, w = Math.random() * 6.283, q = Math.sqrt(Math.random()) * sp, v = v0 * (0.92 + Math.random() * 0.16), c = Math.cos(w) * q, k = Math.sin(w) * q; this.drops.push({ x: n.x, y: n.y, z: n.z, vx: (e.x + r.x * c + u.x * k) * v, vy: (e.y + u.y * k) * v, vz: (e.z + r.z * c + u.z * k) * v, t: 0, lit: L / rate, s: Math.random() }) } this.kick += dt * 2.2 * this.flow; this.shake = Math.max(this.shake, 0.16 * this.flow) }
    let keep = 0; for (const p of this.drops) { p.t += dt; p.vy -= 9.8 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.z <= ZF && p.vz < 0) { const f = (p.z - ZF) / (p.vz * dt), X = p.x - p.vx * dt * f, Y = p.y - p.vy * dt * f, st = this.sim.splash(X - X0, Y, p.lit, this.fog); if (st > 0.002) { this.hitT = 0.3; if (Math.random() < 0.6) this.pool.steam(X, Y, ZF + 0.25, Math.min(1, st * 9)) } else if (Math.random() < 0.35) this.pool.add({ x: X, y: Y, z: ZF + 0.08, vx: (Math.random() - 0.5) * 2, vy: Math.random() * 1.6, vz: 0.6 + Math.random(), life: 0.4, s0: 0.03, s1: 0.012, r: 0.5, g: 0.58, b: 0.66, a: 0.5, k: K.dot }); continue } if (p.y > 0 && p.t < (this.fog ? 1.1 : 2.4)) this.drops[keep++] = p } this.drops.length = keep; this.hitT -= dt; this.h.hud.hit(this.hitT > 0) }
  private events() { const { h } = this, a = h.audio; for (const e of this.sim.drain()) { const x = wx(e.c), y = wy(e.r), pan = Math.max(-1, Math.min(1, (x - this.x) / 9)); if (e.t === 'glass') { a.glass(pan); for (let i = 0; i < 12; i++) this.pool.add({ x: x + (Math.random() - 0.5) * WW, y: y + SILL + Math.random() * WH, z: ZF + 0.2, vx: (Math.random() - 0.5) * 2, vy: Math.random() * 1.5, vz: 1 + Math.random() * 1.6, life: 0.9, s0: 0.035, s1: 0.03, r: 0.7, g: 0.8, b: 0.85, a: 0.9, k: K.dot }); this.falling.push({ x, y, v: 0, w: 0.7 }); a.flare() } else if (e.t === 'out') { a.douse(pan); buzz(20); this.outs++; for (let i = 0; i < 5; i++) this.pool.steam(x + (Math.random() - 0.5) * WW, y + SILL + Math.random() * WH, ZF + 0.3, 0.9); this.hail(); } else if (e.t === 'appear') { const v = e.v!; this.persons.get(v.id)!.g.visible = true; if (this.t > 3) { h.hud.big(`${v.name}！`); a.tone(1040, 0.25, 0.09, 'triangle') } } else if (e.t === 'lost') { const v = e.v!; this.persons.get(v.id)!.g.visible = false; a.fail(); if (!v.bonus && this.sim.people.filter((q) => !q.bonus && q.state === 'lost').length > 1) this.finish(false, 'tower'); else if (!this.carry.length && !this.sim.people.some((q) => q.state === 'wait' || q.state === 'hidden')) this.finish(true) } } }
  private cries(dt: number) { if ((this.cryT -= dt) > 0) return; this.cryT = 2.6 + Math.random() * 2; const L = this.sim.people.filter((v) => v.state === 'wait'); if (!L.length) return; const v = L[(Math.random() * L.length) | 0], dx = wx(v.c) - this.x, dy = wy(v.r) + 0.2 - this.y, d = Math.hypot(dx, dy), pan = Math.max(-0.9, Math.min(0.9, dx / 8)), k = Math.min(1, 2 / (1 + d * 0.22)), a = this.h.audio; if (v.who === 'cat') a.meow(pan, k); else if (v.who === 'dog') a.bark(pan, k); else a.cough(pan, k, v.who === 'kid' ? 1.5 : 1); if (d > 3) this.h.hud.cry(Math.atan2(dx, dy)) }
  private pv = new THREE.Vector3(); private v1 = new THREE.Vector3(); private v2 = new THREE.Vector3()
  private pins(down: boolean) { const c = this.cam, T = this.target(); c.updateMatrixWorld(); this.h.hud.pins(this.done ? [] : down ? [pinOf(c, this.pv.set(this.x, -1.5, this.z), 'truck')] : [...(this.hot >= 0 ? [pinOf(c, this.pv.set(wx(this.hot % COLS), wy((this.hot / COLS) | 0) + SILL + WH / 2, ZF), 'heat')] : []), ...this.sim.people.filter((v) => v.state === 'wait' && (v !== T || this.z > ZN + 0.7)).map((v) => { const q = pinOf(c, this.pv.set(wx(v.c), wy(v.r) + SILL + WH + 0.42, ZF + 0.1), v.bonus ? 'paw' : v.kind === 'child' ? 'child' : 'person', v.life / v.max); q.k = v === (this.call ?? this.first) ? 1.45 : 0.72; return { q, v } }).filter((e) => (this.green ? e.v === (this.call ?? this.first) : !e.q.off || e.v === (this.call ?? this.first))).map((e) => e.q)])
    /* 靠到窗口、標記都收起來時：還是留一個指著他 */ if (!this.done && T && !this.h.hud.suggest()) this.h.hud.pins([pinOf(c, this.pv.set(wx(T.c), wy(T.r) + SILL + WH * 0.86, ZF + 0.1), T.bonus ? 'paw' : T.kind === 'child' ? 'child' : 'person', T.life / T.max)]) }
  /** 最急的那一戶：剩的時間最少，或樓下正在燒。標記放大、窗口有人揮毛巾；在畫面外時只指他 */
  private first: TV | null = null
  /** 火一滅，路通了的那個人：馬上探身揮手，籃子自己靠過去接。玩家往反方向推就取消 */
  private call: TV | null = null; private callT = 0; private anti = 0; private rest = 0; private hug: { p: Person; t: number; to: [number, number, number, number] } | null = null; private leanK = new Map<string, number>(); private get green() { return !this.h.save.best.tower?.stars }
  private clear(v: TV) { const s = this.sim, d = s.idx(v.r - 1, v.c); return v.state === 'wait' && s.burn[s.idx(v.r, v.c)] < 0.3 && (d < 0 || s.burn[d] < 0.5) }
  private hail() { if (this.done || this.heat > 0.4 || this.carry.length >= CAP || this.call) return; let b: TV | null = null, m = 1e9; for (const v of this.sim.people) { if (!this.clear(v)) continue; const k = Math.abs(wx(v.c) - this.x) / 3.3 + Math.abs(wy(v.r) - this.y) / 3 + (v.grille ? 2.5 : 0) + (v.bonus ? 4 : 0) - (v === this.first ? 1.5 : 0); if (k < m) { m = k; b = v } } if (!b) return; this.call = b; this.callT = 0; this.anti = 0; this.h.audio.hey(Math.max(-0.9, Math.min(0.9, (wx(b.c) - this.x) / 8)), b.who === 'kid' ? 1.6 : b.who === 'ama' ? 1.25 : 1) }
  /** 往被叫到的窗口開：搖桿照樣有用，只是方向幫忙帶著 */
  private reach(dt: number, mx: number, my: number): [number, number] {
    const v = this.call; if (!v) return this.escort(dt, mx, my); this.front = -1; if (this.sprayT > 0 && this.hotW < 0) this.sprayT = 0; this.callT += dt; if (!this.clear(v) || this.done || this.heat > (this.green ? 0.45 : 0.6) || this.carry.length >= CAP) { this.call = null; return [mx, my] }
    const dx = wx(v.c) - this.x, dy = wy(v.r) + 0.15 - this.y, d = Math.hypot(dx, dy), l = Math.hypot(mx, my), op = l > 0.3 && d > 0.6 ? (mx * dx - my * dy) / l / d : 0; if (this.mine(l, op)) return [mx, my]; this.anti = op < -0.55 ? this.anti + dt : Math.max(0, this.anti - dt); if (this.anti > (this.green ? 4 : 0.7)) { this.call = null; this.rest = this.anti = 0; return [mx, my] } /* 玩過的人：手停著、或本來就往那邊開，才幫忙 */ if (!this.green && l > 0.15 && (l > 0.3 ? op : 0) < 0.8 && d > 0.6) return [mx, my]
    const c = (q: number) => Math.max(-1, Math.min(1, q)), k = Math.min(1, d); return [c(dx * 1.1 + mx * 0.3 * k), c(-dy * 1.1 + my * 0.3 * k)] }
  /** 有教學的時候：還不會開就讓他自己開；會了以後，方向差不多才順手帶一把，停手要停五秒（卡住了）才接手 */
  private mine(l: number, op: number) { const c = this.h.coach; return !!c && (!c.knows('mvt') || (l < 0.15 ? c.idle < IDLE : op < 0.1)) }
  /** 第一次開雲梯：手亂推也不會衝過頭。先開到擋路的那把火前面，火滅了去接人，載滿就帶回地面 */
  private front = -1; private warm = false; private kind = 0; private firstT = 0; private lock = -1; private back = false
  private escort(dt: number, mx: number, my: number): [number, number] {
    this.front = -1; if (!this.green || this.done || this.aim || this.t < 0.8) return [mx, my]; /* 太熱就自己往下退；籃子裡有人就直接送回地面 */ if (this.heat > 0.45) this.back = true; else if (this.heat < 0.15 && (!this.carry.length || this.y < 1)) this.back = false; if (this.back && this.knows('mvt')) { const q = (v: number) => Math.max(-1, Math.min(1, v)); return this.carry.length ? [q((25.4 - this.x) * 1.1), q((this.y - 0.4) * 1.1)] : /* 只退到不燙的高度就停住等降溫，不一路退回地面：動作慢的人才不會每次都從頭開上去 */ [mx * 0.6, this.warm && this.y > 1.2 ? 0.9 : Math.max(0, my)] } if ((this.rest += dt) < 1.2) return [mx, my]
    const s = this.sim, c = (q: number) => Math.max(-1, Math.min(1, q)), F = this.first, full = this.carry.length >= CAP || (this.carry.length > 0 && !F); let near = -1; if (!full && !this.outs && this.firstT < 16) { let m = 1e9; if (this.lock >= 0 && s.burn[this.lock] > 0) near = this.lock; else for (let i = 0; i < s.burn.length; i++) { const q = Math.abs(wx(i % COLS) - this.x) + Math.abs(wy((i / COLS) | 0) - this.y - 1.5) * 0.8; if (s.burn[i] > 0.4 && q < m) { m = q; near = i } } this.lock = near; if (near >= 0) this.firstT += dt } if (near < 0 && !full && F && this.clear(F)) { this.hail(); if (this.call) return [mx * 0.5, my * 0.5] } if (near < 0 && !full && !F) return [mx, my]
    let gx = 25.4, gy = 0.4; if (!full) { const o = s.idx(F!.r, F!.c), d = s.idx(F!.r - 1, F!.c); this.front = near >= 0 ? near : s.burn[o] >= 0.3 || d < 0 ? o : d; gx = wx(this.front % COLS); gy = Math.max(0.6, wy((this.front / COLS) | 0) - 0.1) } const dx = gx - this.x, dy = gy - this.y, d = Math.hypot(dx, dy), l = Math.hypot(mx, my), op = l > 0.3 && d > 0.6 ? (mx * dx - my * dy) / l / d : 0; /* 到了火前面：提示按噴水 */ if (this.front >= 0 && d < 1.4) this.sprayT = Math.max(this.sprayT, 0.2); if (this.mine(l, op)) return [mx, my]
    this.anti = op < -0.55 && !full ? this.anti + dt : Math.max(0, this.anti - dt); if (this.anti > 4) { this.rest = this.anti = 0; this.front = -1; return [mx, my] } const k = 0.12 + 0.25 * Math.min(1, d); return [c(dx * 1.1 + mx * k), c(-dy * 1.1 + my * k)] }
  /** 視線跟著被叫到的人（或擋路的火）；手一轉視角就讓開 */
  private gaze(dt: number) { const h = this.hug; this.meet -= dt; if (!this.knows('lk') && !this.knows('sa')) return; if (this.green && h && h.t < 1.6 && this.hand <= 0) { /* 剛接進籃子：轉頭看他一眼 */ const g = h.p.g.position, c = this.cam.position, b = this.bucket.position, X = b.x + g.x - c.x, Z = c.z - (b.z + g.z), k = Math.min(1, dt * 6); this.yaw += (Math.atan2(-X, Z) * 0.8 - this.yaw) * k; this.pitch += (Math.max(-0.75, Math.atan2(b.y + g.y + h.p.u.uH.value * 0.82 - c.y, Math.hypot(X, Z))) - this.pitch) * k; return } const v = this.call ?? (this.front >= 0 ? { c: this.front % COLS, r: (this.front / COLS) | 0 } : null); if (this.hand > 0) return; if (!v) { /* 載著人下去：看著底下等的人，回到地面看著他們團圓 */ const n = this.npc[1]; if (!n || !(this.carry.length || this.meet > 0) || (!this.green && !(this.meet > 0))) return; const o = n.g.position, e = this.cam.position, dx = o.x - e.x, dz = e.z - o.z, k = Math.min(1, dt * 2.2), y = Math.atan2(-dx, dz); this.yaw += (Math.max(-2.6, Math.min(2.6, y)) - this.yaw) * k; this.pitch += (Math.max(-0.85, Math.atan2(1.1 - e.y, Math.hypot(dx, dz))) - this.pitch) * k; return } const b = this.cam.position, X = wx(v.c) - b.x, Y = wy(v.r) + (this.call ? 1.75 : SILL + WH / 2) - b.y, Z = b.z - ZF, k = Math.min(1, dt * 2.6); this.yaw += (Math.atan2(-X, Z) - this.yaw) * k; this.pitch += (Math.max(-1, Math.min(1, Math.atan2(Y, Math.hypot(X, Z)))) - this.pitch) * k }
  /** 探出窗外、彎腰、揮手；被接進籃子的人先在面前跳兩下，再站到後面 */
  private pose(dt: number, t: number) {
    for (const v of this.sim.people) { if (v.state !== 'wait') continue; const p = this.persons.get(v.id)!, o = this.leanK.get(v.id) ?? 0, k = o + ((v === this.call ? 1 : 0) - o) * Math.min(1, dt * 4); this.leanK.set(v.id, k); if (o > 0.002 || k > 0.002) { p.g.position.z = ZF - 0.42 + k * 0.27; p.u.uBend.value += k * (0.1 + Math.abs(Math.sin(t * 5)) * 0.07); if (!v.bonus && k > 0.5 && !p.hop) p.hop = 0.8 } }
    const h = this.hug; if (!h) return; h.t += dt; const u = Math.max(0, Math.min(1, (h.t - 1.7) / 0.5)), e = u * u * (3 - 2 * u), s = Math.sign(h.to[0]) || 1; if (h.t < 1.5 && !h.p.hop) h.p.hop = 0.8; h.p.g.position.set(s * 0.62 + (h.to[0] - s * 0.62) * e, h.to[1], -0.44 + (h.to[2] + 0.44) * e); h.p.g.rotation.y = -s * 0.85 + (h.to[3] + s * 0.85) * e; if (u >= 1) this.hug = null }
  private triage() { let b: TV | null = null, m = 1e9; const s = this.sim; for (const v of s.people) { if (v.state !== 'wait') continue; const lo = s.idx(v.r - 1, v.c), k = v.life / v.max - (lo >= 0 ? s.burn[lo] * 0.3 : 0) - s.burn[s.idx(v.r, v.c)] * 0.3 + (v.bonus ? 1 : 0) - (v === this.first ? 0.15 : 0); if (k < m) { m = k; b = v } } this.first = b }
  /** 手臂加一條白毛巾，整條在窗外左右揮 */
  private owned:THREE.Material[]=[]
  private flag = new THREE.Group(); private cloth!: THREE.Mesh
  private makeFlag() { const g = new THREE.CapsuleGeometry(0.042, 0.5, 4, 8).translate(0, 0.25, 0), a = new THREE.Mesh(g, patch(new THREE.MeshStandardMaterial({ color: 0xd8a98a, roughness: 0.7 }), { burnable: 0, key: 'arm' })), q = new THREE.PlaneGeometry(0.62, 0.36, 8, 3).translate(0.31, 0.5, 0); this.cloth = new THREE.Mesh(q, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.46, 1.36), side: THREE.DoubleSide })); this.owned.push(a.material,this.cloth.material as THREE.Material); this.flag.add(a, this.cloth); this.flag.visible = false; this.scene.add(this.flag) }
  private wave(t: number) { const v = this.call ?? this.first, F = this.flag, lk = v ? this.leanK.get(v.id) ?? 0 : 0; F.visible = !!v && !v.bonus && !this.done; if (!v || !F.visible) return; F.position.set(wx(v.c) + 0.2 + lk * 0.2, wy(v.r) + SILL + 0.4, ZF - 0.3 + lk * 0.4); F.rotation.set(0.62, 0, -0.1 - lk * 0.45 + Math.sin(t * (6.2 + lk * 2)) * (0.62 + lk * 0.3)); const P = this.cloth.geometry.getAttribute('position') as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const u = (i % 9) / 8; P.setZ(i, Math.sin(t * 9 - u * 5) * 0.09 * u); P.setY(i, 0.68 - ((i / 9) | 0) * 0.12 - u * u * 0.16 + Math.sin(t * 11 - u * 6) * 0.03 * u) } P.needsUpdate = true; this.cloth.scale.x = lk < 0.5 && Math.cos(t * 6.2) > 0 ? -1 : 1 }
  /** 擋住接人的那扇火窗 */
  /** 現在該澆的窗：先看擋路的，再看眼前的 */ private get hot() { return this.front >= 0 ? this.front : this.sprayT > 0 ? this.hotW : -1 }
  /** 那扇窗在準心的左邊（正）、上面（正）多少 */ private off(i: number): [number, number] { if (i < 0) return [0, 0]; const b = this.cam.position, X = wx(i % COLS) - b.x, Z = b.z - ZF; return [Math.atan2(-X, Z) - this.yaw, Math.atan2(wy((i / COLS) | 0) + SILL + WH / 2 - b.y, Math.hypot(X, Z)) - this.pitch] }
  private hotW = -1; private sprayT = 0; private fogT = 0
  private script(dt: number, A: Act | null) { const H = this.h.hud, s = this.sim, down = !this.done && this.carry.length > 0 && (this.carry.length >= CAP || !s.people.some((v) => v.state === 'wait')); this.triage(); this.pins(down); if (this.done) return; this.fogT -= dt; this.sprayT -= dt; H.glow('fog', this.fogT > 0 && !this.fog); H.glow('spray', this.sprayT > 0 && this.flow < 0.1); H.goal(down ? 'truck' : ''); this.teach(dt, A)
    if (H.due) { const L: VicIcon[] = s.people.filter((v) => v.state !== 'hidden').map((v) => ({ id: v.id, icon: v.bonus ? 'paw' : v.kind === 'child' ? 'child' : 'person', state: v.state === 'wait' ? 'seen' : v.state === 'basket' ? 'carried' : (v.state as 'safe' | 'lost'), life: v.life / v.max, bonus: v.bonus })); H.vics(L) } H.gauges(1, 0, this.heat, this.press); H.mode(this.fog, false, false, true) }
  /** 教學的手：搖桿在這裡是上下左右開籃子，跟走路不一樣，另外教一次 */
  private teach(dt: number, A: Act | null) {
    const c: Coach | undefined = this.h.coach, i = this.h.input; if (!c) return; c.wait = this.green ? FIRST : this.h.save.best.tower ? IDLE : NEW; c.watch(dt, i, 'mvt', !this.done); const q = this.h.hud.suggest(), hot = this.hot, [e, v] = this.off(hot), /* 隔太遠、貼著牆斜斜地噴不到：先教他開過去，到了再教噴 */ fire = hot >= 0 && Math.abs(wx(hot % COLS) - this.x) < 6; c.wet(this.hitT > 0, fire, dt)
    /* 籃子要停的高度，不是標記的高度：標記在窗戶上面，照著推會停太高、接不到人 */ const ty = !q ? this.y : q.icon === 'truck' ? 0.4 : q.icon === 'heat' ? q.wy - 1.4 : wy(Math.round((q.wy - Y0 - SILL - WH - 0.42) / FH)) + 0.15, dx = q ? q.wx - this.x : 0, dy = this.y - ty, go = A ? null : !q ? c.push(0, -1, i, 'mvt') : Math.hypot(dx, dy) < 0.25 ? null : c.push(dx, dy, i, 'mvt')
    c.teach(dt, [this.fogT > 0 && !this.fog && tap('fg', '.fogb', 'Q'), !c.knows('mvt') && go, A && hold('a_tower_' + A.icon, '.a1', 'E'), fire && hold('sp', '.spray', 'R'), fire && c.knows('sp') && !c.knows('sa') && c.aim(e, v, i), fire && !c.knows('lk') && c.turn(e > 0 ? -1 : 1, 100), q && !q.off && q.icon !== 'heat' && !A && !fire && !c.knows('pt') && c.idle > 2.5 && { id: 'pt', kind: 'tap', at: [q.x, q.y] }, go, c.tour && c.turn(1), c.tour && hold('sp', '.spray', 'R'), c.tour && !this.fog && tap('fg', '.fogb', 'Q')]) }
  finish(ok: boolean, why = '') { if (this.done) return; this.h.guide?.hide(); this.done = true; fails = ok ? 0 : fails + 1; this.over = ok ? 2 : 1.2; const P = this.sim.people, safe = P.filter((v) => v.state === 'safe'), all = P.every((v) => v.state === 'safe'); this.h.hud.acts([]); this.h.coach?.none(); this.res = { ok, why, time: this.t, saved: safe.map((v) => v.name), who: safe.map((v) => v.who), people: this.people, pets: safe.filter((v) => v.bonus).length, all, water: this.sim.used, stars: ok ? 1 + (all ? 1 : 0) + (this.t <= this.m.par && !this.pulls ? 1 : 0) : 0, m: this.m, air: 1, heat: this.maxHeat, bd: 0, left: 0 }; if(ok && this.h.guide?.assisted)this.res.stars=1; if (ok) { this.h.settle?.(this.res); this.h.audio.win() } else this.h.audio.fail() }
  private view(dt: number, lx: number, ly: number) {
    const c = this.cam, t = this.t, sh = this.shake * this.shake * 0.03; this.shake = Math.max(0, this.shake - dt * 1.6); this.kick *= Math.exp(-dt * 6); c.rotation.set(this.pitch + this.kick * 0.012 + Math.sin(t * 41) * sh, this.yaw + Math.sin(t * 37) * sh, this.sway * 0.3 - this.vx * 0.004, 'YXZ'); this.h.vm.update(dt, { pose: this.hold > 0 && this.holdId[0] === 'g' ? 'axe' : 'hose', flow: this.flow, fog: this.fog, vx: 0, bob: 0, look: [lx, ly], size: 1, breath: 0, low: 0 }); this.dmg = Math.max(0, this.dmg - dt); this.fade = Math.max(0, this.fade - dt * 4)
    const u = this.pl.comp.uniforms; u.uTic.value = 0; u.uMask.value = 1; u.uBreath.value = 0; u.uWetV.value = this.rain * 0.35 + (this.fog && this.flow > 0.2 ? 0.25 : 0); u.uHeatV.value = Math.max(this.dmg, Math.max(0, this.heat - 0.35) * 1.5); u.uFlash.value = 0; u.uDark.value = Math.max(0, this.heat - 0.75) * 2; u.uHaze.value = this.near * 0.5; u.uSat.value = 1; u.uFade.value = Math.max(this.fade, this.done && !this.res?.ok ? 1 - this.over : 0); this.h.audio.mix({ fire: this.near, roar: this.near * 0.5, flow: this.flow, fog: this.fog, steam: 0, breath: 0, rate: 0, mask: false, low: false, amb: 1 }); this.h.hud.update(dt) }
  // ── 畫面 ──
  private paneState = new Int8Array(COLS * ROWS).fill(-1)
  private sootState = new Float32Array(COLS * ROWS).fill(-1)
  private occupied = new Uint8Array(COLS * ROWS)
  private nearest = new Int16Array(3)
  private weight = new Float64Array(3)
  private M = new THREE.Matrix4(); private C = new THREE.Color()
  frame(dt: number, t: number) {
    W.uTime.value = t; W.uIn.value = 0; W.uRain.value = this.rain; const s = this.sim, c = this.cam, F = this.fl; c.updateMatrixWorld(); const cp = c.getWorldPosition(this.v1), dir = c.getWorldDirection(this.v2); this.flick = 0.86 + 0.14 * Math.sin(t * 11.3) * Math.sin(t * 17.1 + 1) + 0.08 * Math.sin(t * 27.7); F.extra.length = 0; const L = this.nearest, weights = this.weight; L.fill(-1); weights.fill(0); this.puff += dt
    this.occupied.fill(0)
    for (const v of s.people) this.occupied[v.r * COLS + v.c] = 1
    let dirty = 0
    for (let i = 0; i < s.burn.length; i++) { const r = (i / COLS) | 0, q = i % COLS, x = wx(q), y = wy(r) + SILL, b = s.burn[i]; const open = s.broken[i] || this.occupied[i]
      const state = (open ? 1 : 0) | (b > 0.02 ? 2 : 0) | (this.lamps[i] && b < 0.05 && s.soot[i] < 0.25 && !open ? 4 : 0)
      const changed = state ^ this.paneState[i]
      this.paneState[i] = state; dirty |= changed
      if (changed & 1) this.panes.setMatrixAt(i, this.M.makeScale(open ? 0 : WW, WH, 1).setPosition(x, y + WH / 2, ZF - (this.lamps[i] ? 0.3 : 0.14)))
      if (changed & 2) this.glow.setMatrixAt(i, this.M.makeScale(state & 2 ? CW - 0.3 : 0, 2.6, 1).setPosition(x, wy(r) + 1.4, ZF - 2.5))
      if (changed & 4) this.lit.setMatrixAt(i, this.M.makeScale(state & 4 ? WW : 0, WH, 1).setPosition(x, y + WH / 2, ZF - 0.2))
      if (state & 2) { const f = b * (0.75 + 0.25 * Math.sin(t * (9 + (i % 5)) + i)); this.glow.setColorAt(i, this.C.setRGB(3.2 * f, 1.05 * f, 0.2 * f)); dirty |= 16 }
      if (this.sootState[i] !== s.soot[i]) {
        this.sootState[i] = s.soot[i]; dirty |= 8
        const o = Math.min(1, s.soot[i] * 1.4)
        this.soot.setMatrixAt(i, this.M.makeScale(o > 0.02 ? WW * (1 + o * 0.35) : 0, 0.6 + o * 2.1, 1).setPosition(x, y + WH * 0.82 + (0.6 + o * 2.1) / 2, ZF + 0.012))
      }
      if (b < 0.05) { if (s.wet[i] > 0.4 && s.soot[i] > 0.1 && Math.random() < dt * 0.7) this.pool.steam(x, y + WH, ZF + 0.2, 0.5); continue } const dy = y - cp.y, dx = x - cp.x; const score = b / (6 + dx * dx + dy * dy)
      if (score > weights[2]) {
        let j = 2
        while (j && score > weights[j-1]) { weights[j] = weights[j-1]; L[j] = L[j-1]; j-- }
        weights[j] = score; L[j] = i
      }
      const f = (i * 0.37) % 1; F.extra.push({ x: x - 0.32, y: y - 0.5, z: ZF - 0.75, w: 1.2 + b * 0.5, h: 1 + b * 1.2, k: 0.4 + b * 0.6, seed: f }); if (b > 0.3) F.extra.push({ x: x + 0.38, y: y - 0.4, z: ZF - 0.5, w: 1.1 + b * 0.5, h: 0.8 + b * 1.3, k: b, seed: f + 0.31 }); if (b > 0.5) F.extra.push({ x, y: y + 0.45, z: ZF + 0.16, w: 1.5 + b * 0.4, h: 1 + (b - 0.5) * 3.6, k: b, seed: f + 0.62 }); if (Math.random() < dt * b * 1.7) this.pool.add({ x: x + (Math.random() - 0.5), y: y + WH, z: ZF + 0.4, vx: (Math.random() - 0.5) * 0.4 + (this.m.weather === 'wind' ? 1.2 : 0.2), vy: 1.7 + Math.random(), vz: 0.35 + Math.random() * 0.3, life: 2.8 + Math.random() * 1.3, s0: 0.55, s1: 2.7, r: 0.06, g: 0.055, b: 0.055, a: 0.5 * Math.min(1, 0.4 + b) }); if (Math.random() < dt * b * 1.6) this.pool.spark(x, y + 0.8, ZF + 0.3, 1.2) }
    if (dirty & 1) this.panes.instanceMatrix.needsUpdate = true
    if (dirty & 2) this.glow.instanceMatrix.needsUpdate = true
    if (dirty & 4) this.lit.instanceMatrix.needsUpdate = true
    if (dirty & 8) this.soot.instanceMatrix.needsUpdate = true
    if (dirty & 16) this.glow.instanceColor!.needsUpdate = true
    const P = PL.uPL.value, Q = PL.uPC.value; for (let k = 0; k < 3; k++) { const e = L[k]; if (e < 0) { Q[k].setRGB(0, 0, 0); continue } const b = s.burn[e] * this.flick * 5.5; P[k].set(wx(e % COLS), wy((e / COLS) | 0) + 1.7, ZF + 0.85, 0.22); Q[k].setRGB(b, b * 0.4, b * 0.09) } const [r, b] = strobe(t, 1); P[3].set(this.y < 9 ? 23 : 20, this.y < 9 ? 4.2 : 6, -5, 0.02); Q[3].setRGB(0.55 * r + 0.3, 0.2 + 0.08 * b, 0.6 * b + 0.16); this.truck.update(dt, 0); this.lamp.intensity = 22 * (this.fog && this.flow > 0.3 ? 0.6 : 1); for (const v of s.people) if (v.state === 'wait') { const p = this.persons.get(v.id)!; p.u.uTwist.value += Math.sin(t * 5 + v.c) * 0.16 }
    this.pose(dt, t); this.wave(t); F.update(null, cp, dir, this.tier.flames); this.pt.begin(); for (const v of s.people) if (v.state === 'wait' && !v.bonus) { const w = Math.sin(t * 5.2 + v.c * 2), g = 2.2 + 1.2 * Math.sin(t * 9 + v.r); this.pt.put(K.dot, wx(v.c) + 0.42 + w * 0.2, wy(v.r) + SILL + 0.82 + Math.abs(w) * 0.16, ZF + 0.02, 0.09, 0, 0, 0, g, g, g * 0.86, 0.9) } for (const d of this.drops) { const v = Math.hypot(d.vx, d.vy, d.vz), l = this.fog ? 0.34 : Math.min(1.6, 0.35 + d.t * 7); this.pt.put(K.streak, d.x, d.y, d.z, this.fog ? 0.05 + d.t * 0.16 : 0.032 + d.t * 0.05, (d.vx / v) * l, (d.vy / v) * l, (d.vz / v) * l, 0.86, 0.93, 1, this.fog ? 0.3 * (1 - d.t) : 0.6 * Math.max(0.25, 1 - d.t * 0.5)) } if (this.rain) { const n = this.tier.drops * 1.4; for (let i = 0; i < n; i++) { const k = (i * 0.618034) % 1, f = (t * (1.5 + k * 0.4) + k * 7.7 + i * 0.137) % 1; this.pt.put(K.streak, cp.x + (((i * 0.7548) % 1) - 0.5) * 13 - f * 0.5, cp.y + 4 - f * 8, Math.max(ZF + 0.3, cp.z + (((i * 0.5698) % 1) - 0.35) * 11), 0.011, -0.05, -0.55, 0, 0.55, 0.62, 0.72, 0.26 * this.rain) } } this.pool.draw(this.pt); this.pt.end(); this.pl.render(this.scene, c) }
  setTier(t: Tier) { this.tier = t }
  resize() { this.cam.aspect = innerWidth / innerHeight; this.cam.updateProjectionMatrix() }
  dispose() { for(const m of this.owned)m.dispose(); this.h.hud.el.classList.remove('tw'); W.uRain.value = 0; this.fl.extra.length = 0; for (const c of PL.uPC.value) c.setRGB(0, 0, 0); this.cam.remove(this.h.vm.root); for (const p of [...this.persons.values(), ...this.npc]) p.dispose(); this.scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && !m.userData.keep) m.geometry.dispose() }); (this.glow.material as THREE.Material).dispose(); (this.lit.material as THREE.Material).dispose(); (this.soot.material as THREE.Material).dispose(); for (const o of [this.panes, this.glow, this.lit, this.soot]) o.dispose(); this.scene.clear() }
}
let ST: THREE.DataTexture | null = null
/** 窗戶上方的燻黑：下寬上淡的漸層 */
export function sootTex() { if (ST) return ST; const w = 32, h = 48, d = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = Math.abs(x / (w - 1) - 0.5) * 2, v = y / (h - 1), n = Math.sin(x * 1.7 + y * 0.6) * 0.06 + Math.sin(x * 0.7 - y * 0.35) * 0.08, a = Math.max(0, Math.min(1, (1 - v) * 1.25 + n)) * Math.max(0, 1 - Math.pow(u, 2.2 + v * 2)) * (v < 0.06 ? v / 0.06 : 1); const i = (y * w + x) * 4; d[i] = d[i + 1] = 6; d[i + 2] = 7; d[i + 3] = a * 225 } ST = new THREE.DataTexture(d, w, h); ST.magFilter = ST.minFilter = THREE.LinearFilter; ST.needsUpdate = true; return ST }
let GT: THREE.DataTexture | null = null
/** 房裡的火光：底下亮、往上往邊暗，帶一點不均勻 */
function glowTex() { if (GT) return GT; const w = 48, h = 40, d = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = Math.abs(x / (w - 1) - 0.5) * 2, v = y / (h - 1), n = 0.5 + 0.25 * Math.sin(x * 0.9 + y * 0.3) + 0.25 * Math.sin(x * 0.37 - y * 0.8 + 2), g = Math.pow(1 - v, 1.6) * (1 - u * u * 0.55) * (0.65 + 0.35 * n) + 0.06, i = (y * w + x) * 4; d[i] = d[i + 1] = d[i + 2] = Math.min(255, g * 255); d[i + 3] = 255 } GT = new THREE.DataTexture(d, w, h); GT.magFilter = GT.minFilter = THREE.LinearFilter; GT.colorSpace = THREE.NoColorSpace; GT.needsUpdate = true; return GT }

export function* buildRig(scene:THREE.Scene, bucket:THREE.Group, secs:THREE.Object3D[]) { const b = new Builder(), a = 1.0, d = 0.62; b.box('metalD', 0, -0.08, 0, a * 2, 0.08, d * 2, 0.02); for (let i = -3; i <= 3; i++) b.box('alu', i * 0.28, 0.0, 0, 0.05, 0.015, d * 1.9, 0.004); for (const y of [0.5, 1.02]) { for (const s of [-1, 1]) { b.cyl('alu', -a, y, s * d, 0.022, 0.022, a * 2, 10, 0, -1.571); b.cyl('alu', s * a, y, -d, 0.022, 0.022, d * 2, 10, 1.571) } } for (const x of [-a, 0, a]) for (const s of [-1, 1]) b.cyl('alu', x, 0, s * d, 0.022, 0.022, 1.04, 10); b.box('paintR', 0, 0.02, -d - 0.01, a * 2, 0.42, 0.03, 0.01); b.box('reflect', 0, 0.18, -d - 0.03, a * 1.9, 0.07, 0.012, 0.003); b.box('headl', -a + 0.12, 0.3, -d - 0.05, 0.16, 0.12, 0.04, 0.02); b.box('headl', a - 0.12, 0.3, -d - 0.05, 0.16, 0.12, 0.04, 0.02); b.box('metalD', 0, -0.42, d - 0.05, 0.5, 0.36, 0.34, 0.03); bucket.add(b.build()); scene.add(bucket)
    // 四節伸縮梯
    for (let s = 0; s < 4; s++) { const g = new Builder(), L = 7.4, w = 0.82 - s * 0.13, hh = 0.42 - s * 0.05; for (const e of [-1, 1]) { g.box('alu', L / 2, 0, (e * w) / 2, L, 0.07, 0.05, 0.01); g.box('alu', L / 2, hh, (e * w) / 2, L, 0.05, 0.04, 0.01); for (let x = 0; x < L - 0.3; x += 0.74) g.tube('alu', [[x, 0.05, (e * w) / 2], [x + 0.37, hh, (e * w) / 2], [x + 0.74, 0.05, (e * w) / 2]], 0.014, 2, 4) } for (let x = 0.2; x < L; x += 0.33) g.cyl('alu', x, 0.05, -w / 2, 0.015, 0.015, w, 6, 1.571); const o = g.build(); secs.push(o); scene.add(o); yield } }
