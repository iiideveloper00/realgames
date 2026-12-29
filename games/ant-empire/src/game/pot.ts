// 陽台花盆的總管：雨滴、花瓣浮橋、蚜蟲牧場、瓢蟲來襲、婚飛與第二個巢。主程式只跟這裡說話
import * as THREE from 'three'
import { V, clamp, lerp, smooth, hyp } from '../core/math'
import { groundH, patchHeights, raiseBridge } from '../world/sdf'
import { B, pads, rise } from '../world/pot'
import { MAP } from '../world/layout'
import { M, U, instDepth, patch } from '../world/materials'
import { splash } from '../world/roommats'
import { petalGeo } from '../world/props'
import { send } from '../render/batch'
import { clearFlow, askFlow } from './flow'
import { foodKit } from './foodgeo'
import { Herd } from './herd'
import { Ladies } from './lady'
import { Showers } from './drops'
import { Flight } from './flight'
import type { Item } from './food'
import type { Game, Run } from './game'

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = V(1, 1, 1), _p = V()
/** 三片花瓣在水面上的位置 */
const SEAT = [120, 146, 172], HR = 34, HN = 22
export interface PotSnap { raft: number; honey: number; best: number; hits: number; herd: number[]; positions?: ReturnType<Herd['positions']>; slowRelease?: boolean; wilt: number[]; out: number; eaten: number; wave: number; retryWave?: boolean; beatPassed?: boolean; milkPassed?: boolean; movePassed?: boolean; pending?: number[]; active?: ReturnType<Ladies['snap']>; wait?: number; pad?: number; /** 這一段採蜜從第幾份算起 */ mark?: number; /** 第二個巢挖好了 */ nest2?: boolean; motes?: number }
export class Pot {
  herd: Herd; ladies: Ladies; rain: Showers; flight: Flight; /** 浮橋上有幾片花瓣 */ raft = 0; /** 瓢蟲第幾波 */ wave = 0; /** 第二個巢挖好了（這一局） */ founded = false; /** 地形改過，換局要重建 */ dirty = false; /** 關卡開始時的蜜露數，算新葉子上收了多少 */ mark = 0
  private petals?:THREE.InstancedMesh
  private beads?:THREE.InstancedMesh
  private beadPose:THREE.Matrix4[]=[]
  private beadWorld=new THREE.Matrix4()
  private seat: { t: number; x: number; z: number; a: number }[] = []; private im!: THREE.InstancedMesh; private heap!: THREE.Mesh; private hk = -1; private undo: (() => void) | null = null; private waves: number[] = []; private waveT = 0; private pad = 1; private joltT = 9; private tradeT = 6; private ladyT = 120; private wetT = 90; private job: Promise<void> | null = null; private free = false; private beatT = 0; private beatHeld = false
  constructor(private g: Game) { this.herd = new Herd(g); this.ladies = new Ladies(g); this.rain = new Showers(g); this.flight = new Flight(g) }
  get on() { return MAP.id === 'pot' }
  /** 先準備本關，再於載入完成前補齊當張地圖 */
  want(run: Run | null, now = false) {
    const all = !run || run.kind !== 'story', i = run?.kind === 'story' ? run.i : -1, l: Promise<void>[] = [this.base(now)]; if (all || i === 0) l.push(this.rain.want(now)); if (all || i < 3 || i === 4) l.push(this.herd.want(now)); if (all || i === 2 || i === 4) l.push(this.ladies.want(now)); if (all || i === 3) l.push(this.flight.want(now)); return Promise.all(l)
  }
  private base(now: boolean) {
    return (this.job ??= (async () => {
      const s = this.g.engine.scene; this.im = new THREE.InstancedMesh(petalGeo(18, 12), M.petalI, 3); this.im.name = 'raft'; this.im.castShadow = this.im.receiveShadow = true; this.im.customDepthMaterial = instDepth; for (let i = 0; i < 3; i++) this.im.setMatrixAt(i, _m.identity())
      // 第二個巢的土堆：挖的時候一點一點長高
      const g = new THREE.BufferGeometry(), n = HN + 1, id: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * n * 3), 3)); g.setAttribute('aMask', new THREE.BufferAttribute(new Float32Array(n * n * 3), 3)); for (let j = 0; j < HN; j++) for (let i = 0; i < HN; i++) { const a = j * n + i; id.push(a, a + n, a + 1, a + 1, a + n, a + n + 1) } g.setIndex(id)
      this.heap = new THREE.Mesh(g, M.ground); this.heap.name = 'heap'; this.heap.receiveShadow = true; for (const o of [this.im, this.heap]) { o.frustumCulled = false; o.visible = false; s.add(o); await foodKit.adopt(o, now) }
    })())
  }
  // 僅用於花瓣浮橋，搬到水面後改用細分的花瓣和隨瓣傾斜的水珠。
  async prepareBridge(){
    if(this.petals || !this.im)return
    const geo=petalGeo(32,22),p=geo.attributes.position
    for(let i=0;i<p.count;i++){
      const u=(i%23)/11-1,v=Math.floor(i/23)/32
      const curl=u**4*(.85+.48*Math.sin(v*17+u*3))
      p.setXYZ(i,p.getX(i)-u*curl*.62,p.getY(i)+curl,p.getZ(i))
    }
    geo.computeVertexNormals()
    const mat=patch(new THREE.MeshStandardMaterial({side:THREE.DoubleSide,vertexColors:true,roughness:.46}),{
      vPars:'varying vec2 pet;',vMain:'pet=position.xz;',
      fPars:'varying vec2 pet; float rib;',
      fMap:`{
        float l=(pet.y+16.)/32.,r=abs(pet.x);
        float x=r/(.42+l)+.27*sin(pet.y*.54+r*.27);
        float vein=abs(fract(x*.54)-.5);
        float twig=abs(fract(pet.y*.51-r*.68+sin(x)*.52)-.5);
        rib=.63*(1.-smoothstep(.008,.11,vein))+.25*(1.-smoothstep(.01,.1,twig))+.46*exp(-r*r*3.);
        float silk=vn(vec3(pet*vec2(5.,2.),3.));
        diffuseColor.rgb*=vec3(1.,.86,.86)*(.81+.25*silk)+vec3(.26,.43,.32)*rib;
        rib+=silk*.26;
      }`,
      fNormal:`{vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),x=cross(b,normal),y=cross(normal,a);
        float det=dot(a,x);normal=normalize(max(1.e-7,abs(det))*normal-sign(det)*.067*(dFdx(rib)*x+dFdy(rib)*y));}`,
      trans:'gTrans=.92;gTransCol=vec3(1.5,.62,.74);'
    })
    const petals=this.petals=new THREE.InstancedMesh(geo,mat,3)
    petals.receiveShadow=petals.castShadow=true;petals.customDepthMaterial=instDepth
    const beads=this.beads=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,7),M.dew,18)
    for(let j=0;j<18;j++){
      const i=(7+(j*13)%20)*23+3+(j*7)%17,r=.18+.46*(.5+.5*Math.sin(j*8))**3
      this.beadPose.push(new THREE.Matrix4().makeScale(r,r*.78,r).setPosition(p.getX(i),p.getY(i)+r*.46,p.getZ(i)))
    }
    for(const o of [petals,beads]){
      o.frustumCulled=false;o.visible=false;this.g.engine.scene.add(o);await foodKit.adopt(o,true)
    }
  }
  // ---- 開場與收場 ----
  clear() { if(this.petals&&this.beads)this.petals.visible=this.beads.visible=false; this.retryWave = false; this.beatHeld = false; this.undo?.(); this.undo = null; this.raft = 0; this.seat = []; this.waves = []; this.wave = 0; this.mark = 0; this.free = this.founded = false; this.herd.clear(); this.ladies.clear(); this.rain.clear(); this.flight.stop(); this.herd.hide(); if (this.im) this.im.visible = this.heap.visible = false; this.hk = -1; U.uJolt.value.set(0, 0, 0, 0) }
  /** 直接擺好浮橋（第二關以後） */
  build(n = 3) { for (let i = this.raft; i < n; i++) this.seat.push({ t: 1, x: SEAT[i], z: B.dock.z, a: 0 }); this.raft = n; if (n >= 3) this.join() }
  private join() { if (this.undo) return; this.undo = raiseBridge(B.dock.x, B.dock.z, B.far.x, B.far.z, 1.5); clearFlow(); askFlow(6) }
  /** 拼橋完成一組指令，沿用搭橋時的花瓣滑行、碰水與接合。 */
  launchPetal() {
    if (this.raft >= SEAT.length) return
    const end=[3,8,15][this.raft],start=[0,3,8][this.raft]
    const t=(end-start-1)/(end-start)
    this.seat.push({ t, x: B.dock.x, z: B.dock.z, a: 0 })
    this.raft++
    this.g.audio.play('deliver')
  }
  get joined() { return !!this.undo }
  /** 花瓣扛到渡口：滑進水裡，漂到自己的位置 */
  dock(it: Item) {
    const g = this.g, i = this.raft; if (i >= 3) { g.food.remove(it); return } this.seat.push({ t: 0, x: it.c.x, z: it.c.z, a: it.yaw }); this.raft++; g.food.remove(it); splash(B.dock.x + 14, B.dock.z, 1.5); g.fx.burst(_p.set(B.dock.x + 12, 1, B.dock.z), 14, 0.8, true); g.audio.play('splash', 0.9); g.audio.play('deliver', 0.8); g.buzz(30); g.fx.joy(_p, 14)
  }
  /** 自由覓食與每日遠征：能做的事都打開 */
  open(lv: number, free: boolean) { this.free = free; this.build(3); this.herd.put(this.herd.fresh(), lv >= 2 ? 9 : 7); this.ladyT = 70 + Math.random() * 60; this.wetT = 60 + Math.random() * 60; this.tradeT = 3 }
  // ---- 瓢蟲 ----
  retryWave = false
  raid(pad: number, waves: number[], wait = 5) { this.retryWave = false; this.pad = pad; this.waves = [...waves]; this.wave = 0; this.waveT = wait }
  get raidPad() {
    const current = this.ladies.first()
    if (current) return current.pad
    let k = this.pad
    if (!this.herd.on(k)) for (let i = 0; i < pads.length; i++) if (this.herd.on(i) > this.herd.on(k)) k = i
    return k
  }
  get left() { let n = this.waves.length; for (const l of this.ladies.list) if (l.st !== 'out' && l.st !== 'back') n++; return n }
  get soon() { return this.waves.length && !this.ladies.active ? Math.ceil(this.waveT) : 0 }
  /** 站在被攻擊的葉子上：大按鈕變成跟著拍子踩 */
  get dance() { const p = this.g.player; if (!this.on || p.dead || p.carry || p.grip || p.b.fly || !this.ladies.active) return false; const k = this.herd.under(p.b.c, -4); return k >= 0 && this.ladies.on(k) > 0 && p.b.c.y > 1 }
  /** 踩中拍子 */
  stomp(combo: number) {
    const g = this.g, p = g.player, k = Math.max(0, this.herd.under(p.b.c, -4)); let crew = 0; for (const a of g.colony.ants) if (a.side === 0 && a.st === 'follow' && hyp(a.b.c.x - pads[k].c.x, a.b.c.z - pads[k].c.z) < pads[k].r) { crew++; a.b.lift = 0.9 } p.b.lift = 0.9; this.bounce(k, 1.1 + combo * 0.16); this.ladies.jolt(k, combo, crew); g.shake(0.12 + combo * 0.03); g.audio.play('thump', 0.35 + combo * 0.05, 1.3); g.fx.dust(p.b.c, 3)
  }
  /** 整片葉子彈一下 */
  bounce(pad: number, amp: number) { this.joltT = 0; U.uJolt.value.set(pads[pad].c.x, pads[pad].c.z, amp, 0) }
  // ---- 第二個巢 ----
  /** 挖到幾成；土堆跟著長高 */
  setHeap(k: number) {
    if (!this.heap || Math.abs(k - this.hk) < 0.03 && k < 1) return; if (k === this.hk) return; this.hk = k; const P = this.heap.geometry.attributes.position as THREE.BufferAttribute, N = this.heap.geometry.attributes.normal as THREE.BufferAttribute, A = this.heap.geometry.attributes.aMask as THREE.BufferAttribute, n = HN + 1, c = B.nest2, y = (x: number, z: number) => { const d = hyp(x - c.x, z - c.z); return groundH(x, z) + (d > HR - 1 ? -0.4 : Math.max(0.12, rise(d, k)) * smooth(HR, HR - 6, d) + 0.05) }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = (i / HN) * 2 - 1, v = (j / HN) * 2 - 1, x = c.x + u * HR * (0.35 + 0.65 * Math.abs(u)), z = c.z + v * HR * (0.35 + 0.65 * Math.abs(v)), q = j * n + i, d = hyp(x - c.x, z - c.z); P.setXYZ(q, x, y(x, z), z); _p.set(y(x - 1.2, z) - y(x + 1.2, z), 2.4, y(x, z - 1.2) - y(x, z + 1.2)).normalize(); N.setXYZ(q, _p.x, _p.y, _p.z); A.setXYZ(q, 0.12, 0, 1 - 0.85 * k * smooth(8, 3, d)) }
    P.needsUpdate = N.needsUpdate = A.needsUpdate = true; this.heap.visible = k > 0
  }
  /** 挖好了：腳下的地形也跟著變 */
  found() { const c = B.nest2; this.setHeap(1); this.founded = this.dirty = true; patchHeights(c.x - 32, c.z - 32, c.x + 32, c.z + 32, (x, z, h) => h + Math.max(0, rise(hyp(x - c.x, z - c.z), 1))) }
  /** 有沒有一條連到家的路經過第二個巢 */
  get road() { const T = this.g.trails; return T.list.some((t) => t.linked && !t.rec && T.nearest(t, B.nest2).d < 46) }
  /** 對岸的巢把東西放在門口，路通了就有螞蟻搬回家 */
  private trade(dt: number) { if ((this.tradeT -= dt) > 0) return; this.tradeT = this.road ? 6 : 16; const F = this.g.food; let n = 0; for (const i of F.items) if (!i.def.big && !i.holder && hyp(i.c.x - B.nest2.x, i.c.z - B.nest2.z) < 46) n++; if (n > 4) return; const a = Math.random() * 6.28, r = 15 + Math.random() * 14; F.add(Math.random() < 0.55 ? 'seed' : 'crumb', B.nest2.x + Math.cos(a) * r, B.nest2.z + Math.sin(a) * r) }
  // ---- 大按鈕 ----
  endPress(cancelled: boolean, quick: boolean) {
    const beat = this.beatHeld
    this.beatHeld = false
    if (cancelled) this.herd.cancelStroke()
    else if (this.on && !beat && !this.dance && this.flight.st === 'off') {
      // 按下和放開都在兩格之間時，採蜜也要逐次判斷，不受咬合冷卻限制。
      if (quick && this.herd.ripe()) { this.g.coach.miss(); return true }
      this.herd.releaseStroke()
    }
    return false
  }
  press() { if (!this.on) return false; if (this.flight.st !== 'off') { this.flight.press(); return true } if (this.dance) { this.beatHeld = this.g.input.hold || this.g.input.helpHold; this.g.rhythm.press(); return true } if (this.g.player.grip || this.g.player.carry) return false; return this.herd.press() }
  icon(): string { if (!this.on) return ''; const f = this.flight.st; if (f === 'walk') return this.flight.top ? 'wing' : 'jaw'; if (f === 'fly' || f === 'shed') return 'wing'; if (f !== 'off') return 'dig'; if (this.dance) return 'heave'; if (this.herd.carrying) { return this.herd.dropPad() >= 0 ? 'put' : 'jaw' } return this.herd.cur || this.herd.ripe() ? 'stroke' : '' }
  // ---- 每格 ----
  update(dt: number, idle: boolean) {
    if (!this.on || !this.im) return; const g = this.g, hold = !idle && g.input.helpHold && g.input.enabled, T = g.engine.time; this.ladies.update(dt)
    // 就算最後一下已經把牠打飛，手指還沒放開就不能接著採蜜。
    const dance = this.dance
    if (dance || this.beatHeld) this.herd.cancelStroke()
    this.beatHeld = hold && (this.beatHeld || dance)
    this.herd.update(dt, hold && !this.beatHeld); this.rain.update(dt); this.flight.update(dt, hold)
    this.joltT += dt; const j = U.uJolt.value; if (j.z > 0) { j.w = this.joltT * 21; j.z = Math.max(0, j.z - dt * j.z * 4.2); if (j.z < 0.02) j.z = 0 } if (g.player.b.lift && !g.player.grip && !this.flight.busy) { g.player.b.lift = lerp(g.player.b.lift, 0, 1 - Math.exp(-8 * dt)); if (g.player.b.lift < 0.01) g.player.b.lift = 0 } if (this.beatT > 0 || this.dance) { this.beatT = this.dance ? 1 : this.beatT - dt; for (const a of g.colony.ants) if (a.b.lift && a.st === 'follow') { a.b.lift = lerp(a.b.lift, 0, 1 - Math.exp(-8 * dt)); if (a.b.lift < 0.01) a.b.lift = 0 } }
    if (this.waves.length && !idle && (this.free || g.step > 0 || g.coach.passed('rally')) && (!this.ladies.active || this.waveT < -60)) { this.waveT -= dt; if (this.waveT <= 0) { const n = this.waves.shift()!; this.wave++; const k = this.raidPad; for (let i = 0; i < n; i++) this.ladies.come(k); g.onLadies(n); this.waveT = 6 } }
    if (this.free && !idle) this.life(dt)
    // 浮橋：花瓣先滑到自己的位置，再跟著水輕輕晃；有人走過就往下沉一點
    const detailed=g.mission?.id==='b1'&&this.petals&&this.beads
    const mesh=detailed?this.petals!:this.im
    let n = 0, ch = false; for (let i = 0; i < this.seat.length; i++) { const s = this.seat[i], was = s.t; s.t = Math.min(1, s.t + dt / 1.5); if (was < 1 && s.t >= 1) { splash(SEAT[i], B.dock.z, 0.8); g.audio.play('hook', 0.6, 0.8 + i * 0.15); if (i === 2) { this.join(); g.onRaft() } }
      const k = s.t * s.t * (3 - 2 * s.t), x = lerp(s.x, SEAT[i], k), z = lerp(s.z, B.dock.z + (i - 1) * 0.8, k), p = g.player.b.c, load = hyp(p.x - x, p.z - z) < 13 && p.y < 9 ? 1 : 0, y = (s.t >= 0.5 ? 1.15 : lerp(groundH(s.x, s.z) + 3.9, 1.15, smooth(0, 0.5, s.t))) + Math.sin(T * 1.7 + i * 1.9) * 0.18 - load * 0.22; _q.setFromEuler(_e.set(Math.sin(T * 1.3 + i * 2.1) * 0.022, lerp(s.a, Math.PI / 2 + (i % 2 ? 0.07 : -0.05), k), Math.sin(T * 1.1 + i) * 0.03 + load * clamp((p.z - z) * 0.006, -0.05, 0.05), 'YXZ')); mesh.setMatrixAt(n++, _m.compose(_p.set(x, y, z), _q, _s.set(1, 1, 1)))
      if(detailed)for(let j=i*6;j<i*6+6;j++)detailed.setMatrixAt(j,this.beadWorld.multiplyMatrices(_m,this.beadPose[j]))
      ch = true }
    // 拼橋每拍都將同一片花瓣推近接合點，最後一拍才交給原本的落水動畫。
    if(g.mission?.id==='b6'&&n<3){
      const start=n===0?0:n===1?3:8,end=n===0?3:n===1?8:15
      const t=clamp((g.wave-start)/(end-start),0,1),k=t*t*(3-2*t)
      _p.set(lerp(B.dock.x,SEAT[n],k),1.35+2.5*(1-k),B.dock.z+(n-1)*.8*k)
      _q.setFromEuler(_e.set(0,Math.PI*.5*k,0))
      mesh.setMatrixAt(n++,_m.compose(_p,_q,_s.setScalar(1)));ch=true
    }
    mesh.count = n; mesh.visible = n > 0; if (ch) send(mesh.instanceMatrix, n)
    if(detailed){
      U.uRiver.value=n*.25
      detailed.count=n*6;detailed.visible=n>0;send(detailed.instanceMatrix,n*6)
    }
  }
  /** 自由覓食：偶爾下雨、瓢蟲來、第二個巢有東西要搬 */
  private life(dt: number) {
    const g = this.g, L = g.save.ch3; if (L > 3) this.trade(dt); if (L > 2) { this.ladyT -= dt; if (this.ladyT < 0) { this.ladyT = 130 + Math.random() * 70; if (this.herd.alive > 3 && !this.rain.on) { let k = 0; for (let i = 1; i < 3; i++) if (this.herd.on(i) > this.herd.on(k)) k = i; this.raid(k, [g.rank > 6 ? 2 : 1], 0.1) } } }
    if (this.herd.alive < 9 && Math.random() < dt / 26) { let k = -1; for (let i = 0; i < 3; i++) if (this.herd.on(i) && (k < 0 || this.herd.on(i) > this.herd.on(k))) k = i; this.herd.put(k < 0 ? this.herd.fresh() : k, 1) } // 牧場慢慢生出小的
    this.wetT -= dt; if (this.wetT < 0) { if (this.rain.on) { this.rain.on = 0; this.wetT = 110 + Math.random() * 90 } else if (!this.ladies.active) { this.rain.on = 0.7; this.wetT = 24 } }
  }
  // ---- 存檔 ----
  snap(): PotSnap {
    const h = this.herd, positions = h.positions(); return { raft: this.raft, honey: h.honey, positions, slowRelease: h.slowRelease, best: h.best, hits: this.rain.hits, herd: [0, 1, 2].map((k) => positions.filter(a => a.pad === k).length), wilt: h.wilt.map((w) => Math.round(w * 100) / 100), out: this.ladies.out, eaten: this.ladies.eaten, wave: this.wave, retryWave: this.retryWave, beatPassed: this.g.coach.passed('beat'), milkPassed:this.g.coach.passed('milk'), movePassed:this.g.coach.passed('move'), active: this.ladies.snap(), pending: [...this.waves], wait: Math.max(0, this.waveT), pad: this.pad, mark: this.mark, nest2: this.founded, motes: this.flight.got } }
  restore(s: PotSnap) {
    if (s.beatPassed === true) this.g.coach.resumeHelp('beat')
    if (s.milkPassed === true) this.g.coach.resumeHelp('milk')
    if (s.movePassed === true) this.g.coach.resumeHelp('move')
    const h = this.herd; for (let i = this.raft; i < s.raft; i++) this.seat.push({ t: 1, x: SEAT[i], z: B.dock.z, a: 0 }); this.raft = s.raft; if (s.raft >= 3) this.join(); h.list = []; h.slowRelease = s.slowRelease ?? false; if (s.positions) h.restore(s.positions); else s.herd.forEach((n, k) => h.put(k, n)); h.wilt = [0,1,2].map(k => s.wilt?.[k] ?? 0); h.honey = s.honey; this.mark = s.mark ?? 0; h.best = s.best; this.rain.hits = s.hits; this.ladies.out = s.out; this.ladies.eaten = s.eaten; this.ladies.restore(s.active ?? []); const total = this.waves.length; this.waves = s.pending?.slice() ?? this.waves.slice(s.wave); this.waveT = s.wait ?? this.waveT; this.pad = s.pad ?? this.pad; this.wave = s.wave; this.retryWave = s.retryWave ?? (total > 0 && !s.out && s.wave >= total && (s.wave > total || !!s.pending?.length)); if (s.nest2) { this.g.onFounded(); this.flight.got = s.motes ?? 0 } }
}
