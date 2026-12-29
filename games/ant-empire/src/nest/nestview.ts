// 蟻巢剖面：整塊泥土剖開，巢室與坑道是凹進去的；帶回的糧食、卵、幼蟲、螞蟻都對應真實數量
import * as THREE from 'three'
import { V, clamp, damp, lerp, rng, hyp } from '../core/math'
import { AntBody, BODY_H } from '../ants/rig'
import { AntRenderer } from '../ants/render'
import { EYE } from '../render/engine'
import { patch, slot, U } from '../world/materials'
import { gen } from '../gen/gen'
import { unpack, type Geo } from '../gen/pack'
import { later } from '../core/later'
import type { Game } from '../game/game'

import { ROOMS, SLOTS, free, PAIRS, RANKS, pairOn, lv, type Slot } from '../game/growth'
import type { RoomId } from '../save'
import { I, dots } from '../ui/icons'

export function brood(count:number) {
    const eg = patch(new THREE.MeshStandardMaterial({ color: 0xfff1d8, roughness: 0.3 }), { trans: 'gTrans=.6; gTransCol=vec3(1.3,1.05,.8);', /* 大的是幼蟲：一節一節、會扭 */ vMain: '{ float L=length(instanceMatrix[2].xyz); if(L>.95){ float ph=instanceMatrix[3].x*2.7+instanceMatrix[3].z, z=position.z; transformed.xy*=1.-.1*cos(z*17.); float w=sin(uTime*2.9+ph)*.6+sin(uTime*1.3+ph*2.1)*.4; transformed.x+=w*.75*(z*z-.35); transformed.y+=(.25+.35*abs(w))*z*z; } }' })
    return new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), eg, count)
}

type Job = 'haul' | 'nurse' | 'roam'
type Room = Slot & { id: RoomId; slot: number; lv: number }
const _q = new THREE.Quaternion(), _zz = V(0, 0, 1), _v = V(), _s = V(), _d = V(), _n = V(), _mm = new THREE.Matrix4()
export class NestView {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(38, 1, 1, 300); on = false; private open: number[] = SLOTS.map(() => 0); private mesh!: THREE.Mesh; private r!: AntRenderer; private ants: { b: AntBody; path: THREE.Vector3[]; i: number; sp: number; wait: number; job: Job; load: 0 | 1 | 2; rush?: number }[] = []; private queen = new AntBody(); private eggs!: THREE.InstancedMesh; private seeds!: THREE.InstancedMesh; private t = 0; private ui: HTMLElement; private dirty = true; /** 立體的部分做好了沒 */ ready = false; private job: Promise<void> | null = null; private digging = false; private layT = 2; private laid = 0; private sel = -1; private moving = -1; private side!: HTMLElement
  /** 每個巢位的燈：正＝蓋好的暖光，負＝預覽的冷光 */ private glow = SLOTS.map((R) => new THREE.Vector4(R.x, R.y, R.rx, 0)); private loads: THREE.InstancedMesh[] = []; private props!: THREE.InstancedMesh; private ghost: { slot: number; id: RoomId } | null = null; private gt = 0
  cancelDrag() { this.hold = null; this.slid = false; this.vp = 0 }
  constructor(private g: Game) {
    this.ui = document.createElement('div'); this.ui.className = 'panel nestui'; this.ui.innerHTML = `<h3><b></b><small></small></h3><button class="go rnd" aria-label="回到地面">${I.up}</button><div class="pairs"></div><div class="side"></div><div class="row dock"><button data-a="daily" aria-label="日曆與隊伍">${I.day}</button><button data-a="album" aria-label="標本冊">${I.book}</button><button data-a="set" aria-label="設定">${I.gear}</button></div>`; g.hud.root.appendChild(this.ui); this.side = this.ui.querySelector('.side')!; this.ui.querySelector('.go')!.addEventListener('click', () => g.leaveNest())
    this.ui.addEventListener('click', (e) => { if (this.slid) { this.slid = false; return } const o = (e.target as HTMLElement).closest('[data-a]') as HTMLElement | null; if (o) { g.onOpen?.(o.dataset.a!); return } const b = (e.target as HTMLElement).closest('[data-s],[data-do]') as HTMLElement | null; if (!b) { if (e.target === this.ui) { this.sel = this.moving = -1; this.labels() } return } if (b.dataset.do) this.act(b.dataset.do, b.dataset.r as RoomId); else this.tap(+b.dataset.s!) })
    // 左右滑：從空地或巢室的標籤開始滑都可以；滑過之後那一下不算點
    this.ui.addEventListener('pointerdown', (e) => { if (this.hold || (e.target as HTMLElement).closest('.side,.go,.dock')) return; this.hold = { id: e.pointerId, x: e.clientX, far: 0 }; this.slid = false; this.vp = 0; this.to = null })
    addEventListener('pointermove', (e) => { const h = this.hold; if (!h || !this.on || e.pointerId !== h.id) return; const d = e.clientX - h.x; h.x = e.clientX; h.far += Math.abs(d); if (h.far > 9) { this.slid = true; if (this.sel >= 0 && this.moving < 0) { this.sel = -1; this.labels() } this.pan -= d * this.unit; this.vp = lerp(this.vp, -d * this.unit * 60, 0.35) } })
    const off = (e: PointerEvent) => { if (this.hold?.id !== e.pointerId) return; this.hold = null; if (this.slid) window.setTimeout(() => (this.slid = false), 60) }; addEventListener('pointerup', off); addEventListener('pointercancel', off)
  }
  /** 立體的部分：在載入期間分段準備 */
  prepare(now = false) { return (this.job ??= this.make(now)) }
  private async make(now: boolean) {
    const rest = () => later.slot(now); const own = new Set(this.g.save.rooms.map((r) => r.slot)); this.open = SLOTS.map((_, i) => (own.has(i) ? 1 : 0)); this.cut = this.open.join()
    const s = this.scene; s.background = new THREE.Color(0x0c0703); s.environment = this.g.engine.scene.environment; s.environmentIntensity = 0.5
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.95, side: THREE.DoubleSide }), { vPars: 'attribute float aD; varying float vD;', vMain: 'vD=aD;', uniforms: { tA: slot('soil'), tN: slot('soil_n'), tR: slot('rock'), uR: { value: this.glow } }, fPars: `varying float vD; uniform sampler2D tA,tN,tR; uniform vec4 uR[${SLOTS.length}]; vec3 gT;`,
      /* 每間巢室自己的燈：蓋好是暖的，預覽是冷的 */ fEmis: `{ vec3 L=vec3(.95,.6,.34)*(.16+.75*smoothstep(.1,.6,vD)); for(int i=0;i<${SLOTS.length};i++){ vec2 d=(vW.xy-uR[i].xy)/vec2(uR[i].z,uR[i].z*.56); float w=uR[i].w; L+=abs(w)*exp(-dot(d,d)*1.25)*(w<0.?vec3(.4,.72,1.):vec3(1.,.6,.27)); } totalEmissiveRadiance+=diffuseColor.rgb*L; }`,
      fMap: 'vec2 q=vec2(vW.x,vW.y+vW.z*.8)/26.; vec3 c=texture2D(tA,q).rgb*.8+texture2D(tA,q*2.7).rgb*.55; float lay=vn(vec3(vW.x*.05,vW.y*.33,3.)); c*=mix(vec3(.95,.78,.62),vec3(1.7,1.25,.86),lay); /* 土裡的小石頭：一格最多一顆，大小、位置、歪的方向都不同 */ vec2 pg=vW.xy*.19, ic=floor(pg); vec3 ph=fract(sin(vec3(dot(ic,vec2(127.1,311.7)),dot(ic,vec2(269.5,183.3)),dot(ic,vec2(419.2,371.9))))*43758.5453); float pr=mix(.08,.3,ph.z*ph.z)*step(.42,ph.x), wall=1.-smoothstep(.02,.2,vD); vec2 pd=pg-ic-.5-(ph.yz-.5)*(1.-2.6*pr); float an=ph.y*6.28; pd=mat2(cos(an),-sin(an),sin(an),cos(an))*pd; pd.y*=1.4; float pe=length(pd)/max(pr,.001)+.3*(vn(vec3(vW.xy*.45,4.))-.5), st=smoothstep(1.,.94,pe)*wall; c*=1.-.4*smoothstep(1.4,1.,pe)*(1.-st)*wall*step(.01,pr); c=mix(c,texture2D(tR,vW.xy/9.).rgb*vec3(.66,.5,.37)*(.35+.75*sqrt(max(0.,1.-pe*pe))),st*.9); c*=mix(1.,.72,smoothstep(.45,1.,vD)); c*=mix(1.,1.5,smoothstep(.02,.18,vD)*(1.-smoothstep(.18,.5,vD))); diffuseColor.rgb=c; gT=texture2D(tN,q).rgb*2.-1.;', fNormal: 'normal=normalize(normal+gT.x*vec3(.9,0.,0.)+gT.y*vec3(0.,.9,0.));' })
    const G = unpack(await gen.nest(this.open)); await rest(); this.mesh = new THREE.Mesh(G, m); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; s.add(this.mesh)
    const key = new THREE.DirectionalLight(0xffdfb0, 3.5); key.position.set(-20, 42, 60); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); const c = key.shadow.camera; c.left = -56; c.right = 56; c.top = 36; c.bottom = -36; c.far = 160; key.shadow.bias = -0.002; key.shadow.normalBias = 0.12; const warm = new THREE.PointLight(0xffc080, 260, 44, 1.7); warm.position.set(0, -10, 6); const sky = new THREE.PointLight(0xcfe6ff, 500, 40, 1.8); sky.position.set(0, 29, 9); s.add(key, warm, sky); for (const l of [key, warm, sky]) l.layers.enable(EYE); await rest()
    this.eggs = brood(90); this.eggs.castShadow = this.eggs.receiveShadow = true; const sg = new THREE.SphereGeometry(1, 12, 9).rotateX(Math.PI / 2), sp = sg.attributes.position, sc: number[] = []; for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i), w = 1 - 0.35 * z; sp.setXYZ(i, x * 0.95 * w, y * 0.7 * w, z * 1.95); const k = 0.75 + 0.35 * Math.abs(Math.sin(Math.atan2(y, x) * 4)); sc.push(0.72 * k, 0.5 * k, 0.24 * k) } sg.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3)); sg.computeVertexNormals(); this.seeds = new THREE.InstancedMesh(sg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42 }), 70); this.seeds.castShadow = this.seeds.receiveShadow = true; this.loads = [new THREE.InstancedMesh(sg, this.seeds.material, 32), new THREE.InstancedMesh(this.eggs.geometry, new THREE.MeshStandardMaterial({ color: 0xfff1d8, roughness: 0.3 }), 32)]
    await rest(); this.props = new THREE.InstancedMesh(this.eggs.geometry, new THREE.MeshStandardMaterial({ roughness: 0.38 }), 141); this.props.setColorAt(0, new THREE.Color(1, 1, 1)); this.props.castShadow = this.props.receiveShadow = true; this.props.count = 0
    for (const x of [this.eggs, this.seeds, this.props, ...this.loads]) { x.frustumCulled = false; s.add(x) } await rest()
    this.r = new AntRenderer(s, [1, 6, 40, 48]); const q = this.queen; q.flat = true; q.s = 1.75; q.gasterS = 2.05; q.headS = 0.92; q.c.set(1, -13 - 6.6 * 0.62 + BODY_H * 1.75 + 0.3, -3.5); q.f.set(-0.97, 0, 0.26).normalize(); q.snap()
    const E = this.g.engine, put = (o: THREE.Object3D) => E.adopt(o, now, s); for (const x of [this.mesh, this.eggs, this.seeds, this.props, ...this.loads]) await put(x); await this.r.want(now, put); this.ready = true
  }
  /** 目前的巢室：存檔裡的房間加上它所在的位置 */
  get rooms(): Room[] { return this.g.save.rooms.map((r) => ({ ...SLOTS[r.slot], ...r })) }
  private at(id: RoomId) { return this.rooms.find((r) => r.id === id) }
  /** 重挖：請背景算好再換上去；還在算的時候又變了，就用最新的再算一次 */
  private carve() {
    const key = this.open.join(); if (key === this.cut || this.digging) return; this.digging = true
    void gen.nest(this.open).then((d: Geo) => { this.digging = false; this.cut = key; const A = this.mesh.geometry.attributes; for (const k of ['position', 'normal', 'aD']) { (A[k].array as Float32Array).set(d.a[k][0]); A[k].needsUpdate = true } this.carve() })
  }
  private floor(R: Slot, u: number) { const x = R.x + u * R.rx * 0.72; return V(x, R.y - R.ry * 0.62 * Math.sqrt(1 - u * u * 0.4), -3.6 + Math.sin(u * 9) * 1.2) }
  private cut = ''; /** 鏡頭左右滑到哪裡、手指放開後的慣性、按著的手指 */ private pan = 0; private vp = 0; private to: number | null = null; private hold: { id: number; x: number; far: number } | null = null; private slid = false
  /** 鏡頭靠近糧倉與蟻后，左右滑著看其他地方；點了巢室就滑過去 */
  private look(dt: number) {
    const c = this.cam, asp = innerWidth / innerHeight, D = 48 * Math.max(1, 1.5 / asp), half = Math.tan((19 * Math.PI) / 180) * (D + 3) * asp, max = Math.max(0, 53 - half); c.aspect = asp; this.unit = (half * 2) / innerWidth
    if (!this.hold) { if (this.sel >= 0) { const R = SLOTS[this.sel]; this.to = R.x + (R.x > 0 ? -0.34 : 0.34) * half } if (this.to !== null) { this.pan = lerp(this.pan, this.to, damp(3.4, dt)); if (Math.abs(this.pan - this.to) < 0.1) this.to = null } else { this.pan += this.vp * dt; this.vp *= 1 - damp(3.2, dt) } } const m = max + 3; this.pan = clamp(this.pan, -m, m); if (!this.hold && Math.abs(this.pan) > max) this.pan = lerp(this.pan, Math.sign(this.pan) * max, damp(9, dt))
    c.position.set(this.pan, -1.6, D); c.lookAt(this.pan, -2.2, -2); c.updateProjectionMatrix(); c.updateMatrixWorld()
  }
  private unit = 0.1
  /** 一進來從右邊滑到糧倉和蟻后之間：看得出可以左右滑 */
  enter(dock = true) { this.fill(); this.vp = 0; this.hold = null; this.slid = false; this.pan = 14; this.to = -3; this.look(0); this.ui.classList.toggle('nodock', !dock); this.ui.classList.add('on'); this.labels() }
  private fill() {
    this.on = true; this.sel = this.moving = -1; this.ghost = null; const own = new Set(this.g.save.rooms.map((r) => r.slot)); SLOTS.forEach((_, i) => { this.open[i] = own.has(i) ? 1 : 0; this.glow[i].w = own.has(i) ? 1.7 : 0 }); this.carve(); this.dirty = false; const r = rng(this.g.colony.workers * 7 + 3), n = clamp(this.g.colony.workers, 4, 30); this.ants = []
    for (let i = 0; i < n + this.g.colony.soldiers; i++) { const b = new AntBody(), sol = i >= n; b.flat = true; b.s = sol ? 1.65 : 1.2; b.headS = sol ? 1.34 : 1; b.hero = 0.45; b.tint.setScalar(1.35); const job: Job = sol ? 'roam' : i % 10 < 5 ? 'haul' : i % 10 < 8 && this.at('nursery') ? 'nurse' : i % 10 < 7 ? 'haul' : 'roam', a: (typeof this.ants)[0] = { b, path: [], i: 0, sp: job === 'roam' ? 6 + r() * 5 : 11 + r() * 5, wait: job === 'roam' ? r() * 3 : r() * 0.5, job, load: 0 }; const R = this.pickRoom(); b.c.copy(this.floor(R, (r() - 0.5) * 1.6)); b.c.y += BODY_H * b.s; b.f.set(r() < 0.5 ? 1 : -1, 0, 0.2).normalize(); b.snap(); this.ants.push(a); /* 一打開就已經在路上了 */ if (job !== 'roam' && i % 4) { const Q = SLOTS[4]; a.load = job === 'nurse' ? 2 : i % 2 ? 1 : 0; if (a.load) b.c.set(a.load === 1 ? 0 : Q.x, a.load === 1 ? 33 : Q.y, -3.5); this.route(a); a.i = Math.floor(r() * Math.max(1, a.path.length - 1)); b.c.copy(a.path[a.i]); b.c.y += BODY_H * b.s; b.snap(); a.wait = 0 } } this.piles()
  }
  /** 正在搬家：等玩家點新位置 */
  get shifting() { return this.moving >= 0 }
  leave() { this.on = false; this.ui.classList.remove('on') }
  private pickRoom() { const l = this.rooms; return l[Math.floor(Math.random() * l.length)] }
  /** 下一趟去哪：搬糧的在地面與糧倉之間、保母在卵堆與育嬰室之間，其他的到處走 */
  private route(a: (typeof this.ants)[0]) {
    const top: [number, number][] = [[0, 13], [0.6, 22], [0, 34]], up = a.b.c.y > 24, rooms = this.rooms, z = -3.4 - Math.random(), to = (l: [number, number][]) => { for (const [x, y] of l) a.path.push(V(x, y - 0.9, z)) }; a.path = []; a.i = 0
    const here = rooms.reduce((m, q) => (hyp(q.x - a.b.c.x, q.y - a.b.c.y) < hyp(m.x - a.b.c.x, m.y - a.b.c.y) ? q : m)), rush = rooms.find((q) => q.slot === a.rush); a.rush = undefined
    const out = !rush && a.job === 'haul' && !a.load, R = rush ?? (a.job === 'haul' ? this.at('granary') : a.job === 'nurse' ? this.at(a.load ? 'nursery' : 'queen') : null) ?? this.pickRoom()
    if (out) { if (!up) { to([...here.path].reverse()); to(top) } return }
    if (up) { to([...top].reverse()); to(R.path) } else if (here.slot !== R.slot) { to([...here.path].reverse()); to(R.path) } a.path.push(this.floor(R, a.job === 'nurse' && !a.load ? 0.62 : (Math.random() - 0.5) * 1.7))
  }
  /** 走到了：放下或叼起東西 */
  private arrive(a: (typeof this.ants)[0]) { a.wait = a.job === 'roam' ? 1 + Math.random() * 4 : 0.25 + Math.random() * 0.5; if (a.job === 'haul') a.load = a.b.c.y > 24 ? 1 : 0; else if (a.job === 'nurse') { const Q = SLOTS[(this.at('queen') ?? this.rooms[0]).slot]; a.load = !a.load && hyp(a.b.c.x - Q.x, a.b.c.y - Q.y) < 16 ? 2 : 0 } }
  /** 內容真的變了才重建那一塊：每秒都重建的話，手指按下的瞬間按鈕被換掉，那一下就沒反應 */
  private was: Record<string, string> = {}
  private fresh(k: string, v: string) { if (this.was[k] === v) return false; this.was[k] = v; return true }
  labels() {
    const g = this.g, s = g.save, k = g.rank, T: [number, string, string, string][] = []
    SLOTS.forEach((S, i) => { const R = s.rooms.find((r) => r.slot === i), shut = !R && S.need > k, can = !R && !shut && free(s).some((id) => s.food >= ROOMS[id].cost[0]); if (this.moving >= 0 && (shut || i === 4 || i === this.moving)) return; T.push([i, 'tag ' + (R ? 'own' : shut ? 'shut' : 'slot') + (can || (this.moving >= 0 && !R) ? ' can' : '') + (i === this.sel ? ' sel' : ''), R ? ROOMS[R.id].name : shut ? '還沒開放' : '空位', R ? ROOMS[R.id].icon + (ROOMS[R.id].cost.length ? dots(R.lv, 3) : '') : shut ? I.lock : this.moving >= 0 ? I.move : I.plus]) })
    if (this.fresh('tags', JSON.stringify(T))) { this.ui.querySelectorAll('.tag').forEach((e) => e.remove()); for (const [i, c, n, h] of T) { const e = document.createElement('button'); e.className = c; e.dataset.s = String(i); e.setAttribute('aria-label', n); e.innerHTML = h; this.ui.appendChild(e) } this.tags = [] }
    const put = (q: string, h: string) => { if (this.fresh(q, h)) this.ui.querySelector(q)!.innerHTML = h }; put('h3 b', RANKS[k].name); put('small', `${I.food}${Math.floor(s.food)}${I.ant}${g.colony.workers}／${g.cap}` + (g.colony.soldiers || g.soldierCap ? `${I.soldier}${g.colony.soldiers}／${g.soldierCap}` : ''))
    put('.pairs', this.moving >= 0 ? '' : PAIRS.filter((p) => pairOn(s, p.id)).map((p) => `<span>${ROOMS[p.a].icon}${ROOMS[p.b].icon}<em>${p.gain}</em></span>`).join('')); const h = this.sheet(); if (h !== null) put('.side', h); this.place()
  }
  /** 選中的巢室：可以挖什麼、升級、搬家 */
  private sheet(): string | null {
    const S = this.side, s = this.g.save, i = this.sel; S.classList.toggle('on', i >= 0 && this.moving < 0); S.classList.toggle('left', i >= 0 && SLOTS[i].x > 0); if (i < 0 || this.moving >= 0) return null; const R = s.rooms.find((r) => r.slot === i), row = (d: string, r: RoomId, name: string, gain: string, cost: number) => `<button data-do="${d}" data-r="${r}" class="${cost > s.food ? 'no' : 'ok'}" aria-label="${ROOMS[r].name}">${d === 'dig' ? ROOMS[r].icon : I.up}<span>${name}<small>${gain}</small></span>${cost ? `<em>${I.food}${cost}</em>` : ''}</button>`
    if (!R) return free(s).map((id) => row('dig', id, ROOMS[id].name, ROOMS[id].gain[0], ROOMS[id].cost[0])).join('') || I.ok
    const D = ROOMS[R.id], up = D.cost[R.lv], P = PAIRS.filter((p) => p.a === R.id || p.b === R.id); return `<h4>${D.icon}${D.name}<small>${D.gain[R.lv - 1] ?? ''}</small></h4>` + (up ? row('up', R.id, dots(R.lv + 1, 3), D.gain[R.lv], up) : '') + P.map((p) => `<p class="${pairOn(s, p.id) ? 'on' : ''}">${ROOMS[p.a].icon}${ROOMS[p.b].icon}${I.to}${p.gain}</p>`).join('') + (R.id === 'queen' ? '' : `<button data-do="move" data-r="${R.id}" aria-label="搬到別的位置">${I.move}</button>`)
  }
  private tap(i: number) {
    const s = this.g.save; this.g.audio.play('ui'); if (this.moving >= 0) { const a = s.rooms.find((r) => r.slot === this.moving)!, b = s.rooms.find((r) => r.slot === i); a.slot = i; if (b) b.slot = this.moving; else { this.open[this.moving] = 0; this.open[i] = 0.02 } this.moving = -1; this.sel = i; this.dirty = true; this.g.audio.play('dig'); this.g.onDig(a.id, false); this.piles(); this.labels(); return }
    if (SLOTS[i].need > this.g.rank && !s.rooms.some((r) => r.slot === i)) { this.g.hud.toast(I.lock + I.food, `${Math.floor(s.total)}／${RANKS[SLOTS[i].need].at}`, '', 2); return } this.sel = this.sel === i ? -1 : i; this.labels()
  }
  private act(d: string, id: RoomId) {
    const s = this.g.save, R = s.rooms.find((r) => r.id === id); if (d === 'move') { this.moving = this.sel; this.labels(); return } const cost = ROOMS[id].cost[R?.lv ?? 0]; if (s.food < cost) { this.g.hud.toast(I.food, `−${Math.ceil(cost - s.food)}`, 'warn', 1.6); return }
    s.food -= cost; if (R) R.lv++; else { s.rooms.push({ id, slot: this.sel, lv: 1 }); this.open[this.sel] = Math.max(0.02, this.open[this.sel] * 0.98); this.dirty = true; const slot = this.sel; this.ants.slice(0, 7).forEach((a) => { a.rush = slot; a.load = 0; a.wait = 0; a.path = [] }) } this.glow[R ? R.slot : this.sel].w = R ? 5 : 6.5; const n = PAIRS.filter((p) => (p.a === id || p.b === id) && pairOn(s, p.id)); this.g.audio.play('dig'); this.g.buzz(20); this.g.hud.toast(ROOMS[id].icon + (R ? '' : n.length ? I.plus + n[0].gain : ''), R ? `${R.lv}` : '', 'good', 2); this.g.onDig(id, !R); this.labels()
  }
  private head = 60
  /** 牌子：重建之後量一次大小，之後只有鏡頭動了才重擺，而且只寫位置真的變了的 */
  private tags: { e: HTMLElement; R: Slot; slot: number; own: boolean; w: number; h: number; x: number; y: number; off: boolean }[] = []
  private at0 = NaN; private viewW = 0; private viewH = 0; private ghostSlot = -1
  private place() {
    const pan = Math.round(this.pan * 100), ghost = this.ghost?.slot ?? -1
    const resized = this.viewW !== innerWidth || this.viewH !== innerHeight
    if (!resized && this.tags.length && pan === this.at0 && this.ghostSlot === ghost) return
    if (!this.tags.length || resized) {
      this.head = this.ui.querySelector('h3')!.getBoundingClientRect().bottom
      this.tags = [...this.ui.querySelectorAll<HTMLElement>('.tag')].map((e) => ({ e, slot: +e.dataset.s!, R: SLOTS[+e.dataset.s!], own: e.classList.contains('own'), w: e.offsetWidth / 2, h: e.offsetHeight / 2, x: NaN, y: NaN, off: e.classList.contains('off') }))
    }
    this.at0 = pan; this.viewW = innerWidth; this.viewH = innerHeight; this.ghostSlot = ghost
    const safe = this.g.input
    for (const T of this.tags) { const R = T.R, own = T.own || this.ghost?.slot === T.slot; _v.set(R.x, own ? R.y + R.ry + 1.8 : R.y, 0).project(this.cam); const x = (_v.x * 0.5 + 0.5) * innerWidth, min = Math.max(this.head, x + T.w > innerWidth - safe.right - 62 ? safe.top + 60 : 0) + T.h + 4; let y = (-_v.y * 0.5 + 0.5) * innerHeight; if (y < min) y = Math.max(min, own ? (-_v.set(R.x, R.y - R.ry - 1.8, 0).project(this.cam).y * 0.5 + 0.5) * innerHeight : y) /* 頂端那一排的牌子改掛到巢室下面，不壓到上面的數字 */
      const max = innerHeight - safe.bottom - T.h - (x + T.w > innerWidth - safe.right - 182 ? 62 : 0)
      y = Math.min(max, y)
      // 在可用高度內找最接近投影的空位，避開其他房間與右側工具列。
      let best = Infinity, target = y
      for (let cy = min; cy <= max; cy += 2) {
        if (Math.abs(cy - y) >= best) continue
        let clear = true
        for (const p of this.tags) {
          if (p === T) break
          if (!p.off && Math.abs(p.x - x) < T.w + p.w + 2 && Math.abs(p.y - cy) < T.h + p.h + 2) { clear = false; break }
        }
        if (clear) { best = Math.abs(cy - y); target = cy }
      }
      const off = x < safe.left + T.w || x > innerWidth - safe.right - T.w || !Number.isFinite(best)
      if (off !== T.off) { T.off = off; T.e.classList.toggle('off', off) }
      if (!off && (Math.abs(T.x - x) >= 0.1 || T.y !== target)) {
        T.x = x; T.y = target
        T.e.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${target}px)`
      }
    }
  }
  /** 每種巢室蓋好的樣子：菌圃的白菌球、香腺室的琥珀滴、兵蟻房的大繭、斥候室的卵石 */
  private furnish(list: { id: RoomId; slot: number; lv: number }[]) {
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = V(), C = new THREE.Color(), r = rng(21); let k = 0
    for (const { id, slot, lv } of list) {
      const R = SLOTS[slot], put = (u: number, up: number, z: number, a: number, b: number, c: number, col: [number, number, number]) => { if (k >= 130) return; const y = R.y - R.ry * 0.62 * Math.sqrt(1 - u * u * 0.4) + up; this.props.setMatrixAt(k, M.compose(V(R.x + u * R.rx * 0.74, y, z), q.setFromEuler(e.set(r() * 0.5, r() * 6, r() * 0.5 - 0.25)), s.set(a, b, c))); this.props.setColorAt(k++, C.setRGB(...col)) }
      if (id === 'garden') for (let i = 0; i < 20 + lv * 6; i++) { const u = r() * 1.7 - 0.85, w = 0.45 + r() * 0.5, t = r(); put(u, 0.35 + r() * 1.7 * (1 - u * u), -5 + r() * 3, w, w * 0.85, w, t < 0.3 ? [0.3, 0.42, 0.12] : [0.92, 0.9, 0.74]) }
      if (id === 'scent') for (let i = 0; i < 8 + lv * 3; i++) { const u = r() * 1.6 - 0.8, w = 0.5 + r() * 0.55; put(u, w * 0.75, -4.8 + r() * 2.8, w, w * 0.9, w, [2.4, 1.05, 0.18]) }
      if (id === 'barracks') for (let i = 0; i < 6 + lv * 2; i++) put(((i % 6) / 5 - 0.5) * 1.6, 0.75 + Math.floor(i / 6) * 1.15, -4.6 + r() * 1.2, 0.72, 0.72, 1.55, [0.86, 0.62, 0.36])
      if (id === 'honey') for (let i = 0; i < 5 + lv * 3; i++) { /* 蜜罐蟻：掛在屋頂，肚子撐成一顆琥珀 */ const u = ((i + 0.5) / (5 + lv * 3)) * 1.7 - 0.85, w = 0.62 + r() * 0.3, z = -4.6 + r() * 2.4, up = R.ry * 1.2 * Math.sqrt(1 - u * u * 0.6) - 0.5; put(u, up, z, 0.24, 0.5, 0.24, [0.3, 0.14, 0.06]); put(u, up - 0.45 - w * 0.8, z, w, w * 1.05, w, [2.7, 1.3, 0.2]) }
      if (id === 'track') for (let i = 0; i < 16 + lv * 4; i++) { const u = r() * 1.8 - 0.9, w = 0.45 + r() * 0.5, t = 0.5 + r() * 0.4; put(u, w * 0.3, -5 + r() * 3.6, w, w * 0.55, w * 1.2, [t, t * 0.97, t * 0.9]) }
    }
    // 遠征帶回的琥珀鑲在蟻后室上緣。沿用巢內擺設批次，保留原有擺設的名額。
    const Q=SLOTS[4]
    Object.values(this.g.save.stamps).forEach((stars,i)=>{
      const x=(i%2?-1:1)*Math.ceil(i/2)*1.61, w=.54+.055*stars
      this.props.setMatrixAt(k,M.compose(V(Q.x+x,Q.y+Q.ry*.72-x*x*.02,-3.5),q.setFromEuler(e.set(.06,i*.51,x*-.05)),s.set(w,w*1.19,w)))
      this.props.setColorAt(k++,C.setRGB(.62*stars,.19*stars+.13,.052))
    })
    this.props.count = k; this.props.instanceMatrix.needsUpdate = true; this.props.instanceColor!.needsUpdate = true
  }
  /** 點了空位：先看到蓋好的樣子，能蓋的巢室輪流出現 */
  private preview(dt: number) {
    const s = this.g.save, i = this.sel, on = i >= 0 && this.moving < 0 && !s.rooms.some((r) => r.slot === i), l = on ? free(s).sort((a, b) => +(ROOMS[a].cost[0] > s.food) - +(ROOMS[b].cost[0] > s.food)) : []; this.gt = on && this.ghost?.slot === i ? this.gt + dt : 0
    const id = l.length ? l[Math.floor(this.gt / 3) % l.length] : null; if (id === (this.ghost?.id ?? null) && (!id || this.ghost!.slot === i)) return
    this.ghost = id ? { slot: i, id } : null; this.side.querySelectorAll<HTMLElement>('[data-r]').forEach((b) => b.classList.toggle('show', !!id && b.dataset.r === id)); this.piles()
  }
  private piles() {
    this.furnish([...this.g.save.rooms, ...(this.ghost ? [{ ...this.ghost, lv: 1 }] : [])]); const gh = this.ghost?.id === 'nursery' ? { ...SLOTS[this.ghost.slot], lv: 1 } : null
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = V(), r = rng(9), n = Math.min(70, Math.floor(this.g.save.food)), G = this.at('granary') ?? SLOTS[0]; for (let i = 0; i < n; i++) { const lay = Math.floor(i / 14), x = G.x + ((i % 14) / 13 - 0.5) * (G.rx * 1.5 - lay * 2.4) + r() - 0.5, z = -4.5 + ((i * 7) % 5) * 0.8; this.seeds.setMatrixAt(i, m.compose(V(x, G.y - G.ry * 0.62 + 0.4 + lay * 1.0 + r() * 0.3, z), q.setFromEuler(e.set(r() - 0.5, r() * 6, r() - 0.5)), s.setScalar(0.62))) } this.seeds.count = n; this.seeds.instanceMatrix.needsUpdate = true
    let k = 0; const put = (x: number, y: number, z: number, a: number, b: number) => { if (k < 90) this.eggs.setMatrixAt(k++, m.compose(V(x, y, z), q.setFromEuler(e.set(r() * 3, r() * 3, 0.4)), s.set(a, a, b))) }; const E = Math.min(30, 5 + Math.floor(this.g.eggs) * 3 + this.laid); for (let i = 0; i < E; i++) { const u = Math.sqrt(i) * 0.62, a = i * 2.4; put(8.6 + Math.cos(a) * u, -16.6 + Math.max(0, 1.5 - u * 0.6) * (0.4 + r() * 0.6), -3 + Math.sin(a) * u, 0.32, 0.55) } const N = this.at('nursery') ?? gh; if (N) for (let i = 0; i < 16 + N.lv * 6; i++) put(N.x + (r() - 0.5) * N.rx * 1.24, N.y - N.ry * 0.56 + r() * 0.6, -4 + r() * 2.6, 0.48 + r() * 0.2, 1.1 + r() * 0.4); this.eggs.count = k; this.eggs.instanceMatrix.needsUpdate = true
  }
  update(dt: number) {
    this.t += dt; U.uHero.value = 0; U.uTime.value += dt; this.preview(dt); SLOTS.forEach((_, i) => { const own = this.g.save.rooms.some((r) => r.slot === i), gh = this.ghost?.slot === i, G = this.glow[i], o = this.open[i]; if (own) { if (o < 1) { this.open[i] = Math.min(1, o + dt / 1.8); this.dirty = true } } else if (o !== (gh ? 0.97 : 0)) { this.open[i] = gh ? 0.97 : 0; this.dirty = true } if (G.w < 0 && !gh) G.w = 0; G.w = lerp(G.w, own ? 1.7 : gh ? -2.6 - 0.8 * Math.sin(this.t * 3.4) : 0, damp(own ? 1.1 : 6, dt)) }); if (this.dirty) { this.carve(); this.dirty = false; this.piles() }
    this.layT -= dt; if (this.layT < 0) { this.layT = 3.4; if (this.g.eggs > 0 && this.laid < 12) { this.laid++; this.piles(); this.g.audio.play('hatch', 0.4) } }
    for (const L of this.loads) L.count = 0; this.r.begin(); const q = this.queen; q.t += dt; q.gasterP = 0.08 * Math.sin(this.t * 1.6) - 0.05; q.lift = 0.05 * Math.sin(this.t * 1.6); q.basis(); this.r.push(q, 0)
    this.ants.forEach((a, k) => {
      const b = a.b; a.wait -= dt; const T = a.path[a.i]; if (a.wait > 0 || !T) { b.vel.multiplyScalar(0.8); b.turn = 0; if (!T && a.wait <= 0) this.route(a) } else { const d = _d.set(T.x - b.c.x, T.y + BODY_H * b.s * 0.9 - b.c.y, T.z - b.c.z), l = d.length(); if (l < 0.7) { a.i++; if (a.i >= a.path.length) this.arrive(a) } else { d.divideScalar(l); const n = _n.set(-d.y, d.x, 0).multiplyScalar(d.x < 0 ? -1 : 1); if (n.lengthSq() < 0.02) n.set(0, 1, 0); if (Math.abs(d.x) < 0.35) n.set(d.y > 0 ? -0.9 : 0.9, 0.25, 0.4); b.n.lerp(n.normalize(), damp(6, dt)).normalize(); b.f.lerp(d, damp(8, dt)); b.f.addScaledVector(b.n, -b.f.dot(b.n)).normalize(); b.vel.copy(d).multiplyScalar(a.sp); b.c.addScaledVector(b.vel, dt) } }
      b.basis(); b.gait(dt); this.r.push(b, k < 5 ? 1 : 2); if (a.load) { const L = this.loads[a.load - 1], j = L.count++; _q.setFromUnitVectors(_zz, _v.crossVectors(b.n, b.f).normalize()); L.setMatrixAt(j, _mm.compose(_v.copy(b.c).addScaledVector(b.f, 3.5 * b.s).addScaledVector(b.n, 0.1), _q, a.load === 1 ? _s.set(0.72, 0.72, 0.72) : _s.set(0.42, 0.42, 0.75))) }
    }); for (const L of this.loads) L.instanceMatrix.needsUpdate = true; this.r.end()
    this.look(dt); this.place()
  }
}
