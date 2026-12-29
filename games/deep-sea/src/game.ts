import { Helm } from './helm'
import * as THREE from 'three'
import { ARCH, BASE, DAILY, HULL_RATING, ICE, LAND, MISSIONS, MODS, ModId, RELIC, RELICS, SPECIES, SpeciesId, UPGRADES, UpId, VENT, isJob, WRECK, clamp, damp, lerp, smooth, toMeters, toUnits } from './config'
import { DAYLIGHT, KD, Ocean, SUN, U, softSprite, waveH } from './ocean'
import { loadGrid, unpackGrid } from './height'
import { Bank, EARLY, LATE, LATE_AT, bin } from './tex'
import { Flora, Scatter, Terrain, loadFlora, WLIT, Wreck, height, patchBump, rockMaterial, supportShip } from './world'
import { focus, School, Ctx, Life, Swimmer, Target } from './creatures'
import { Sub, STOW } from './sub'
import { Fx, Halo, WaterLine } from './fx'
import { Pace } from './pace'
import { Post } from './post'
import { DockState, HintK, Hud, Mk, Act, Tab } from './hud'
import { polar } from './floe'
import { Ride } from './ride'
import { Moon } from './moon'
import { FloeView } from './floeView'
import { isSalvage } from './salvage'
import { SalvageView } from './salvageView'
import { Dives } from './dives'
import { zonePic, ZONES, addDay, daily, dayKey } from './daily'
import { Input } from './input'
import { MapView, SeaMap } from './map'
import { Sound, Track } from './audio'
import { CLOCK, RELAY, T3, V, VP, lazyMatrix, noise2, safeNormals, stillMatrix } from './util'
import { type Know, type Save, type Receipt, OWN, improve, award, dayBest, fresh, merge, migrate, resume, sameRun, sig } from './save'
/** 讓出主執行緒一下，按鈕和畫面才有機會動 */
const frame = () => new Promise<void>(r => requestAnimationFrame(() => r()))
const tick = () => new Promise<void>((r) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r() }; c.port2.postMessage(0) })

/** 礁緣跟拍：依序自己游過來的動物 */
const REEF3: SpeciesId[] = ['fusilier', 'turtle', 'manta', 'angelfish']
const isFilm = (q: { id: string }) => q.id === 'film'
const KEY = 'deep-sea-1', PENDING = KEY + ':pending:', DRAFT = KEY + ':draft:'
type Mode = 'load' | 'title' | 'dock' | 'dive' | 'fail' | 'end' | 'done'
type Climax = '' | 'erupt' | 'rise' | 'grab' | 'charge' | 'fight' | 'escape'

export class Game {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(62, 2, .08, 320); ocean!: Ocean; terrain!: Terrain; flora!: Flora; wreck!: Wreck; life!: Life; sub!: Sub; fx!: Fx; private line = new WaterLine(); post: Post | null = null; ship!: THREE.Group; hud = new Hud(); inp: Input; snd = new Sound()
  s: Save; mode: Mode = 'load'; paused = false; tier: number; prK = 1; t = 0; o2 = 100; pw = 100; hp = 100; mission = 0; step = 0; sel = 0; got = new Set<string>(); earned = 0; noise = 0; shake = 0; expo = 1; cockpit = false; view = 0
  sonarR = -1; sonarT = 9; contacts = new Map<Target, number>(); scanT: Target | null = null; scanP = 0; scanning = false; tut = 0; tutT = 0; arm: { t: V3; id: string; prog: number; hold: V3; yaw: number; loc: V3 } | null = null; pick: { id: string; p: V3; zh: string; mesh?: THREE.Object3D } | null = null; carry: THREE.Object3D | null = null
  cl: Climax = ''; clT = 0; dropP = 0; dropped = false; private creakT = 5; private almT = 0; private hitT = 0; private bubT = 0; private sinceProg = 0; private wasAbove = true; private wet = 0; hbT = 0; private track: Track = ''; stats = { calls: 0, tris: 0, ms: 16 }; auto = false; speed = 1; failWhy = ''; private camP = V(); private camQ = new THREE.Quaternion(); private endT = 0; private zone = -1; private wclick = 6; worms: V3[] = []; samples: Record<string, THREE.Object3D> = {}
  helm: Helm
  private readOnly=false
  private readSave(raw:string){
    const o=JSON.parse(raw)
    if(o?.v!==1 || !Number.isSafeInteger(o.done??0) || (o.done??0)>MISSIONS.length ||
      !Number.isFinite(o.pts??0) || !Number.isSafeInteger(o.rev??0) ||
      ['lab','seen','log','ups','fin','photo'].some(k=>k in o && (!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))) ||
      ['got','dish','relics','paid'].some(k=>k in o && !Array.isArray(o[k])))throw Error('Invalid save')
    return migrate(o)
  }
  constructor() {
    try { this.raw=localStorage.getItem(KEY); this.s=this.raw===null?fresh():this.readSave(this.raw) }
    catch { this.readOnly=true; this.s=fresh(); document.documentElement.classList.add('nosave') }
    const mob = matchMedia('(pointer:coarse)').matches, mem = (navigator as any).deviceMemory ?? 8; const qp = new URLSearchParams(location.search).get('q') ?? ''; this.tier = /^[012]$/.test(qp) ? +qp : [0, 1, 2].includes(this.s.q) ? this.s.q : mob ? (mem <= 4 ? 0 : 1) : 2; this.view = this.s.view
    this.r = new THREE.WebGLRenderer({ canvas: document.getElementById('c') as HTMLCanvasElement, antialias: this.tier === 0, powerPreference: 'high-performance' }); this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.info.autoReset = false; this.r.shadowMap.enabled = this.tier > 0; this.r.shadowMap.type = THREE.PCFShadowMap; this.inp = new Input(this.hud); this.helm = new Helm(this); this.inp.onPress = (a) => this.press(a); this.inp.onUseEnd = () => this.dv?.releaseVent(); this.inp.onMove = () => { if (!this.helm.action) this.dv?.c2?.cur?.interrupt?.('move') }; this.inp.onClear = k => this.cancelHold(k); this.snd.vol = { music: this.s.music, sfx: this.s.sfx, voice: this.s.voice }; this.hud.show(false)
    const cv=this.r.domElement
    cv.addEventListener('webglcontextlost',e=>{
      e.preventDefault()
      this.lost=true
      this.background(true)
      this.r.setAnimationLoop(null)
      this.hud.middle('顯示中斷','',[['重試',()=>location.reload(),true]])
    })
    cv.addEventListener('webglcontextrestored',()=>location.reload())
    addEventListener('blur',()=>{if(parent===window && this.mode==='dive')this.background(true)})
    addEventListener('focus',()=>{if(!document.hidden)this.background(false)})
    addEventListener('click', (e) => { if (!(e.target as Element).closest('button,.up')) this.hallTog() }); addEventListener('resize', () => this.resize()); addEventListener('storage', (e) => { if (e.key !== KEY || !e.newValue || this.trial || this.pend >= 0 || (this.mode !== 'title' && this.mode !== 'dock')) return /* 潛航中、正要出發：下次存檔時再合 */; const v = this.s.eco; const now = localStorage.getItem(KEY); if (!now || now === this.raw || !this.join(now)) return; if (this.s.eco !== v) this.pace.setEco(this.s.eco); this.snd.setVol(this.s.music, this.s.sfx, this.s.voice); if (this.mode === 'title') { if (!this.launch) this.toTitle() } else this.redock?.() }); document.addEventListener('visibilitychange', () => { this.still = 4; if (parent !== window && Object.prototype.hasOwnProperty.call(document, 'hidden')) return this.portal(true) /* 入口網站開了選單，假裝切到背景 */; this.background(document.hidden) }); addEventListener('message', (e) => { if (parent !== window && e.origin === location.origin && e.source === parent && e.data?.type === 'portal-pause') this.portal(!!e.data.paused) }); addEventListener('pagehide', () => this.leave()); addEventListener('pointerdown', () => { if (this.held) return; if (!this.paused || this.mapOn || this.dv?.pz.on) this.snd.unlock() /* 暫停頁上亂點，機器聲不會跑出來 */ }, true)
  }
  /** 潛航中（失敗、收尾動畫也算）記著是哪一趟；回到船上由 dock() 和 finish() 清掉。從首頁看圖鑑不算回船，檢查點還在 */
  salvage: SalvageView | null = null
  floe: FloeView | null = null
  moon: Moon | null = null
  ride: Ride | null = null
  get voyage(){return this.ride ?? this.moon}
  private unloadDive() {
    if (this.ride) { this.ride.dispose(); this.ride=null; this.objs.length=0; this.fill=0 }
    if (this.moon) { this.moon.dispose(); this.moon=null; this.objs.length=0 }
    if (this.floe) { this.floe.dispose(); this.floe=null; this.objs.length=0; this.fill=0 }
    if (!this.salvage) return
    this.salvage.dispose(); this.salvage = null; this.objs.length = this.fill = 0; this.sub.armGoal.copy(STOW); this.sub.grab = 0
  }
  private snapshotProgress() {
    if (this.mode === 'dive' && this.voyage) this.s.ck = this.voyage.checkpoint()
    if (this.mode === 'dive' && this.floe) this.s.ck = this.floe.h.checkpoint()
    if (this.mode === 'dive' && this.salvage) this.s.ck = this.salvage.h.checkpoint()
    if (this.mode === 'dive' && this.dv?.c2?.cipher && this.step < 6) this.s.ck = this.dv.c2.cipher.checkpoint()
    this.s.view = this.view; if (this.mode === 'dive') this.s.rs = { m: this.mission, ck: this.s.ck }
    if(this.mode==='dive' && this.mission<=10 && this.dv && this.got){
      const {time,minHp,sharkHit,shots,found,bag,filmPass,tow,c2}=this.dv
      this.s.got=[...this.got]
      this.s.diveState=JSON.stringify({time,minHp,sharkHit,shots,found,filmPass,integ:bag?.integ,burst:bag?.burst,
        towHits:this.mission===5?tow?.hits:undefined,o2:this.mission===5?this.o2:undefined,
        pw:this.mission>=6?this.pw:undefined,hits:c2?.hits,collected:c2?.cur?.collected?.()})
    }
  }
  save(leaving = false) {
    if (this.finishing) return false // 等結算一起寫入
    this.snapshotProgress()
    if (this.trial || this.auto || this.readOnly) return false
    if (leaving) this.keepDraft()
    let saved = false
    const wait = this.locked(() => { if (!this.finishing) saved = this.writeSave() })
    return wait ? wait.then(() => saved) : saved
  }
  private writeSave() {
    if (this.trial || this.auto || this.storageBlocked || this.readOnly) return false
    let bad = false
    try {
      this.refreshSave()
      const base = this.baseline()
      // 舊分頁保有自己的重試位置，但存回去時只帶最新一趟的續玩資訊。
      const out = this.detached ? { ...this.s, ...resume(base) } : { ...this.s }
      if (!sameRun(out, base)) out.runRev = Math.max(out.runRev, base.runRev + 1)
      out.checkpoint = JSON.stringify(resume(out))
      if (out.rs?.m === 11) out.pulseCheckpoint = out.checkpoint
      else delete out.pulseCheckpoint
      if(this.draftPoints && this.draftKey && !out.paid?.includes(this.draftKey)){
        out.paid=[...(out.paid??[]),this.draftKey]
      }
      if (out.paid && out.paid.length > 64) {
        const pinned = out.paid.slice(0, -64).filter(id => localStorage.getItem(PENDING + id) !== null)
        out.paid = pinned.concat(out.paid.slice(-64))
      }
      const k = sig(out)
      if (!this.raw || k !== this.kept) {
        out.rev = this.s.rev + 1
        const r = JSON.stringify(out)
        localStorage.setItem(KEY, r)
        this.s.rev = out.rev
        if(out.paid)this.s.paid=out.paid
        if(!this.detached){this.s.runRev=out.runRev;this.s.checkpoint=out.checkpoint;this.s.pulseCheckpoint=out.pulseCheckpoint}
        this.raw = r; this.kept = k
      }
      this.unposted?.clear()
      if (this.draftKey) {
        try { localStorage.removeItem(this.draftKey) } catch { /* 下次按基準比對 */ }
        this.draftKey = ''; this.draftPoints = 0
      }
      if (this.detached && (this.mode === 'dock' || this.mode === 'done')) {
        Object.assign(this.s, resume(out)); this.detached = false
      }
    } catch { bad = true }
    document.documentElement.classList.toggle('nosave', bad)
    return !bad
  }
  private baseline() {
    try { return this.raw ? migrate(JSON.parse(this.raw)) : fresh() } catch { return fresh() }
  }
  private detached = false
  private refreshSave() {
    if (this.trial || this.auto) return
    const now = localStorage.getItem(KEY)
    if (now!==null && now!==this.raw && !this.join(now)) throw Error('Unreadable save')
  }
  private join(now: string) {
    try {
      const o = this.readSave(now), b = this.baseline()
      const received = sig(o)
      if (b.checkpoint && o.runRev <= b.runRev && !sameRun(b, o)) {
        Object.assign(o, resume(b)); o.checkpoint = b.checkpoint
      }
      const local = resume(this.s), merged = merge(b, this.s, o)
      // 原頁從背景回來：同一趟的離頁快照已被別頁補回，仍由原頁繼續記錄。
      const restored = this.draftKey && local.runId && local.runId === o.runId && o.rs && !o.paid?.includes(local.runId)
      if (restored) Object.assign(merged, local, { runRev: o.runRev })
      if (this.draftPoints && o.paid?.includes(this.draftKey)) {
        merged.pts = Math.max(0, merged.pts - this.draftPoints)
        this.draftPoints = 0; this.draftKey = ''
      }
      // 失去鎖時畫面已給過的金額，別頁補發後不能再當成本頁新收入。
      this.unposted?.forEach((amount, id) => {
        if (o.paid?.includes(id) || localStorage.getItem(PENDING + id) === null) {
          merged.pts = Math.max(0, merged.pts - amount.points); merged.bits = Math.max(0, merged.bits - amount.bits)
          this.unposted!.delete(id)
        } else if (!merged.paid?.includes(id)) (merged.paid ??= []).push(id)
      })
      if (!restored && !sameRun(b, o) && o.rev > b.rev && (this.mode === 'dive' || this.mode === 'fail' || this.mode === 'end' || this.finishing || this.parked)) this.detached = true
      Object.assign(this.s, merged, this.detached ? local : {})
      this.raw = now; this.kept = received; this.view = this.s.view
      return true
    } catch { this.readOnly=true;document.documentElement.classList.add("nosave");return false }
  }
  /** 測試用的跳關：這一趟不寫進玩家的存檔 */ trial = false; private kept = ''; private redock: (() => void) | null = null
  private raw: string | null = null
  texs!: Bank
  /** 分兩段：首頁和第一潛要用的先做好，馬上可以玩；其他海域的著色器、貼圖、介面在首頁一格做一點（rest） */
  async load() {
    this.snd.prepare() // 載入中就點下潛也不在觸控事件裡產生音訊緩衝區
    await this.recover()
    this.snd.setVol(this.s.music, this.s.sfx, this.s.voice)
    if ([0, 1, 2].includes(this.s.q) && !/^[012]$/.test(new URLSearchParams(location.search).get('q') ?? '')) {
      this.tier = this.s.q; this.r.shadowMap.enabled = this.tier > 0
    }
    this.hud.loading(0); const mk = (n: string) => performance.mark('ds' + n); let t0 = performance.now(); const br = async () => { if (performance.now() - t0 > 6) { await tick(); t0 = performance.now() } }, q = [.55, .8, 1][this.tier]
    const B = this.texs = new Bank(this.r, [2, 4, 8][this.tier]), T = B.t, causP = B.caus().catch(()=>softSprite()), gridP = import.meta.env?.PROD ? bin('bake/h.delta').then(unpackGrid) : bin('bake/h.bin'), floraP = bin(`bake/f${this.tier}.bin`), sky = B.load('sky'); this.early = B.need(EARLY).then(async () => { while (B.up()) await tick() }); B.onBad = () => { if (this.pend >= 0 || this.hud.want) this.hud.busy(true, '連線中') }; mk('fetch'); await tick()
    B.onRestore = k => { this.texOk.add(k); this.ring() }
    this.ocean = new Ocean(this.scene, this.r, [500, 1100, 2000][this.tier], [2, 4, 6][this.tier]); this.ocean.setSun([0, 1024, 2048][this.tier]); mk('ocean'); this.hud.loading(.2); await br()
    const mkRock = () => patchBump(rockMaterial(T, this.tier === 0), .42), rock = mkRock(); loadGrid(await gridP); t0 = performance.now(); this.terrain = new Terrain(rock); this.scene.add(this.terrain.group); mk('terrain'); await br(); loadFlora(await floraP); t0 = performance.now(); this.flora = new Flora(T, mkRock() /* 成片的石頭另用一份：同一份材質混用兩種畫法，每格都得重新查著色器 */, q); this.scene.add(this.flora.group); mk('flora'); this.hud.loading(.4); await br(); this.wreck = new Wreck(T); this.scene.add(this.wreck.group); mk('wreck'); await br()
    const spr = softSprite(); this.life = new Life(T, q, spr); mk('life'); this.scene.add(this.life.group); this.life.addPoints('tubeworm', this.flora.wormP, 1); this.life.addPoints('squatlobster', this.flora.crabP, .8); this.hud.loading(.6); await br(); this.fx = new Fx(spr, [.5, .8, 1][this.tier]); this.scene.add(this.fx.group, this.line.mesh); { const c = this.flora.chimneys, top = (i: number) => c[i].p.clone().add(V(0, c[i].h * .8, 0)); this.halo = new Halo([{ p: V(WRECK.x - 1, WRECK.floor + 12, WRECK.z + 9), c: [.8, .55, .30], s: 5, k: 1 }, /* 船後面的一片微光，襯出船的輪廓 */ { p: V(WRECK.x + 11, WRECK.floor + 15, WRECK.z - 22), c: this.tier ? [.045, .19, .28] : [.03, .12, .18], s: 74, k: 2 }, { p: V(VENT.x, VENT.floor + 46, VENT.z), c: [.95, .36, .10], s: 60, k: 3 }, { p: top(0), c: [1, .40, .12], s: 17, k: 0 }, { p: top(6), c: [1, .34, .10], s: 13, k: 0 }, { p: top(5), c: [.9, .42, .16], s: 11, k: 0 }, ...WLIT.uWp.value.slice(0, 2).map((p) => ({ p, c: [.6, .8, .85] as [number, number, number], s: 3.4, k: 0 })), { p: V(0, -900, 0), c: [1, .5, .16], s: 9, k: 1 }]); this.haloIce = this.halo.pts.geometry.attributes.position.count - 1; this.scene.add(this.halo.pts) } this.ship = supportShip(T); this.scene.add(this.ship); mk('ship'); await br(); this.sub = new Sub(this.tier); this.scene.add(this.sub.o); mk('sub'); this.hud.loading(.75); await br(); this.sub.posts = this.flora.chimneys; this.makeSamples(); this.dv = new Dives(this, T, rock, q); mk('dives'); await br(); this.map = new SeaMap(this.hud.btn.map)
    this.scene.matrixAutoUpdate = false; /* 根節點不動，才不會每格強迫所有物件重算 */ stillMatrix(this.terrain.group); for (const o of [this.wreck.group, this.ship, ...this.life.group.children, ...this.dv.more.group.children]) lazyMatrix(o); if (this.tier > 0) this.post = new Post(this.r, this.tier === 2 ? 4 : 2); this.resize(); this.hud.loading(.85); mk('objs')
    U.uCaus.value = await causP; await sky; mk('sky'); t0 = performance.now(); B.up(); U.uSky.value = T.sky; this.ocean.bakeEnv(); mk('env'); await tick(); this.toShip(clamp(this.s.done, 0, 2)); this.toTitle(true); this.scene.traverse((o) => { if ((o as THREE.Light).isLight) o.layers.enable(5); const g = (o as THREE.Mesh).geometry; if (g) safeNormals(g) }); this.camera(0, true); this.tick(0);  mk('scene'); await tick()
    let at0: THREE.Object3D[] /* 第一潛和每一關都看得到的：跟開場一起編 */; this.wait = [this.wreck.group, ...this.flora.group.children.filter((o) => !this.flora.sets.some((s) => s.mesh === o)), ...this.life.group.children.filter((o) => !this.life.first.includes(o)), ...this.dv.more.group.children, this.dv.arch.group, this.dv.relic.group, this.dv.ice.group, this.dv.cage.group, this.dv.sens.group, this.dv.rope.mesh, this.dv.line.mesh, this.dv.lift.group, this.dv.snow.o, ...Object.values(this.samples), this.halo.pts]; { /* 每樣東西哪幾關看得到（6–9 是新篇章，D 是每日下潛） */ const D = DAILY, M = this.dv.more, L = this.life, F = this.flora, B = M.beasts, X = [1, 2, 7, 9] /* 深水 */, W = new Map<THREE.Object3D, number[]>(), at = (l: number[], ...os: THREE.Object3D[]) => os.forEach((o) => W.set(o, l)); at([1], this.wreck.group); at([2, 9], ...F.group.children, ...Object.values(this.samples), L.squid.o, L.squid.arms); at([0, ...X] /* 第一潛的結尾牠的影子會游過去 */, L.shark.o); at(X, L.whale.o, ...L.anglers.map((q) => q.s.o), ...L.schools.filter((q) => q.target.id === 'lanternfish').map((q) => q.mesh), ...L.deep); at([5], this.dv.ice.group, M.peng.mesh, M.ice.mesh, this.dv.snow.o, this.dv.rope.mesh, B.seal!.o); at([4, 8], this.dv.relic.group); at([4, D], this.dv.lift.group, this.dv.line.mesh); at([3, D], B.whaleshark!.o, B.mola!.o); at([D], B.oarfish!.o, B.dumbo!.o, this.dv.cage.group); at([6, 10, 11, D], this.dv.sens.group); at([3, 6, D], this.dv.arch.group); at0 = this.wait.filter((o) => W.get(o)?.includes(0) ?? true); this.wait = this.wait.filter((o) => !at0.includes(o)); this.jobs = this.wait.map((o) => ({ o, at: W.get(o), p: o === this.wreck.group ? WRECKP : o === this.dv.relic.group ? V(RELIC.x, RELIC.floor, RELIC.z) : o === this.dv.arch.group ? V(ARCH.x, -30, ARCH.z) : undefined })) } for (const o of this.wait) this.lock(o) /* 還沒準備好的先不畫：不然第一格就得當場編著色器，一個卡一百多毫秒 */
    /* 地形是開到哪裡生到哪裡，現在一塊都還沒有：放一片小樣本，材質才會跟著先編好 */ const chip = this.terrain.chip(); this.scene.add(chip); const A = [chip, ...this.ocean.group.children, this.ship, this.sub.o, this.line.mesh, this.fx.group, ...this.flora.sets.map((s) => s.mesh), ...this.life.first, ...at0];
    // 首頁只編第一潛。地形、介面、後製和主場景同時暖身。
    if(this.dv.c2)A.push(this.dv.c2.wings.o)
    const ui=this.hud.prewarm([],()=>false)
    const post=this.post?.prepare()
    const start=this.s.rs?.m ?? this.fresh1([11,12,13,14,15,16])
    const entry=start && MISSIONS[start]?.in || LAND
    const terrain=async()=>{
      const pos=V(entry[0],entry[1],entry[2])
      for(const d of [30,50,70,90,110,130]){await frame();this.terrain.update(pos,d)}
    }
    await Promise.all([this.compile(A),terrain(),this.early,post])
    mk('comp'); this.hud.loading(.95); for (let i = 0; i < A.length; i += 5) { this.prime(A.slice(i, i + 5), !i); await tick() } this.scene.remove(chip); this.r.setRenderTarget(null); if (this.post) {
      // 首張照片會用半尺寸視口與裁切，載入期間也走過這條繪製路徑。
      await frame()
      this.post.scale = .5
      try { this.post.render(this.scene, this.cam) } finally { this.post.scale = 1 }
      await frame()
      this.post.render(this.scene, this.cam)
      await frame()
    }
    await ui
    this.earlyOk=true
    mk('prime')
    this.hud.title(() => this.begin(), () => this.dock(), this.meet(), undefined, this.nova(), this.nextName(), this.s.fin[18]?2:this.s.fin[17]?1:0); this.pace = new Pace([.6, .62, .66][this.tier]); this.pace.setEco(this.s.eco); this.setLod(this.pace.lod); this.pace.skip(performance.now()); this.ready = true; mk('ready'); this.r.setAnimationLoop((t) => this.loop(t)); { const p = document.getElementById('p'); if (p) { p.classList.add('out'); setTimeout(() => p.remove(), 600) } } void this.rest().catch(e=>{console.error(e);this.retryScreen()}); const go = this.later ?? (this.hud.want ? () => this.begin() : null) /* 載入中就按過：直接出發 */; if (go && (this.held || this.suspended)) this.then = go; else go?.()
  }
  private early?: Promise<void>; /** 第一潛要的貼圖都上了顯示晶片、潛航介面也先畫過一次 */ private earlyOk = false; /** 全部海域都準備好了 */ full = false; /** 有人在等：優先準備所選海域 */ private rush = false; private wake: (() => void) | null = null
  /** 有人等也要留時間繪圖。以 5 ms 為切點，留 3 ms 給最後一件工作。 */
  private sliceStart = 0
  private async nap() {
    if (!this.rush) await new Promise<void>(r => { this.wake = r })
    else if (performance.now() - this.sliceStart < 5) return tick()
    else await frame()
    this.sliceStart = performance.now()
  }
  // compileAsync 在呼叫當下取 program 參數，不能讓首頁下一幀改回水面反射。
  private underwater<T>(work:()=>T){
    const env=this.scene.environment, target=this.r.getRenderTarget()
    this.scene.environment=this.ocean.envWater
    try {this.r.setRenderTarget(this.post?.rt??null);return work()}
    finally {this.r.setRenderTarget(target);this.scene.environment=env}
  }
  private compileObject(o:THREE.Object3D, single=false){
    // 只從真正的 scene 收集燈，否則艇上的燈會重算兩次。
    const list={traverse:(visit:(q:THREE.Object3D)=>void)=>single?visit(o):o.traverse(visit),traverseVisible(){}} as unknown as THREE.Object3D
    return this.underwater(()=>this.r.compileAsync(list,this.cam,this.scene))
  }
  private async compile(os: THREE.Object3D[]) {
    const ps:Promise<unknown>[]=[]
    for(const o of os){ps.push(this.compileObject(o));await tick()}
    await Promise.all(ps)
  }
  private async compile1(o: THREE.Object3D, go: () => Promise<void>) {
    const list:THREE.Object3D[]=[]
    o.traverse(q=>{if((q as THREE.Mesh).material)list.push(q)})
    for(const q of list){
      await go()
      await this.compileObject(q,true)
    }
  }
  /** 還沒編好著色器的東西先鎖起來：在場景裡，但鏡頭和陰影都看不到 */ private wait: THREE.Object3D[] = []; lock(o: THREE.Object3D, on = true) { o.traverse((q) => { if (!(q as THREE.Mesh).material) return; q.userData.lock = on; if (on) q.layers.disable(0); else q.layers.enable(0) }) }
  private reefPrimed=false
  private curtain?:HTMLElement
  private painting=false
  private transition(){
    if(this.curtain||!this.early)return
    const e=document.createElement('div')
    e.className='crossing'
    e.setAttribute('role','progressbar')
    e.innerHTML='<i></i>'
    document.body.append(e)
    this.curtain=e
    this.painting=true
  }
  private uncover(){
    this.painting=false
    this.curtain?.remove()
    this.curtain=undefined
  }
  /** 先畫一次（畫到離屏畫布，看不到）：把網格和貼圖送進顯示記憶體，第一次遇到時才不會頓。sh＝順便把陰影用的著色器也編好 */
  private prime(os: THREE.Object3D[], sh = false) {
    const st: [THREE.Object3D, boolean, boolean, number][] = [], c = this.cam, up = new Set<THREE.Object3D>(); for (const o of os) { for (let p = o.parent; p; p = p.parent) if (!p.visible && !up.has(p)) { up.add(p); st.push([p, false, p.frustumCulled, -1]); p.visible = true } o.traverse((q) => { const m = q as THREE.InstancedMesh; st.push([q, q.visible, q.frustumCulled, m.isInstancedMesh ? m.count : -1]); q.visible = true; q.frustumCulled = false; q.layers.enable(5); if (m.isInstancedMesh && !m.count) m.count = 1 }) }
    const K=sh?this.shadowKinds():null, layers=c.layers.mask
    if(K){K.traverse(q=>q.layers.enable(5));this.scene.add(K)}
    if(sh)this.ocean.sun.shadow.needsUpdate=true
    else this.ocean.sun.shadow.autoUpdate=false
    try {
      c.layers.set(5)
      this.underwater(()=>this.r.render(this.scene,c))
    }finally{
      c.layers.mask=layers
      if(K)this.scene.remove(K)
      for(let i=st.length-1;i>=0;i--){
        const [o,v,f,n]=st[i]
        o.visible=v;o.frustumCulled=f
        if(n>=0)(o as THREE.InstancedMesh).count=n
        if(!(o as THREE.Light).isLight)o.layers.disable(5)
      }
    }
    if(!this.post && this.ready && !this.rush)this.render()
  }
  /** 還沒準備好的東西，和哪幾關要用到它（沒寫＝每一關） */ private jobs: Job[] = []; private built = false
  private needs(at: number[] | undefined, m: number) { if(m===DAILY && this.dayLv()===17)m=17; return !at || at.includes(m) || ((m === 10 || m === 12) && at.includes(1)) || (m === 13 && at.includes(2)) || (polar(m) && at.includes(5)) || (m === DAILY && at.includes(this.dayLv())) }
  /** 今天的海域看得到的東西跟哪一關一樣 */ private dayLv() { return { reef: 0, arch: 3, relic: 4, wreck: 1, trench: 2, vent: 2, ice: 5, stream: 6, fall: 7, stern: 8, bell: 1, floe: 5, moon: 16, passage: 17 }[this.dv.today().zone] }
  private texOk = new Set<string>()
  /** 第 m 關需要先建到哪一批場景 */
  private buildLevel(m:number){
    const zone=m===DAILY?this.dayLv():m
    // 古船區會看見、碰到第六關的礁石。必須先建立那一批工作，can 才能判斷是否已編完。
    if(zone===17||zone===18)return 5 // 借用生物的網格，不依賴第二章或其暖身工作。
    if(zone===4)return 6
    if(zone===11||isSalvage(zone)||polar(zone)||zone===16)return this.dv.c2?5:zone
    return zone
  }
  private can(m: number) {
    return this.full || (this.buildLevel(m)<=this.dv.up2 &&
      !this.jobs.some(j=>this.needs(j.at,m)) &&
      LATE.every(k=>this.texOk.has(k)||this.texs.fallback.has(k)||!this.needs(LATE_AT[k],m)))
  }
  private okGo(m: number) { return this.earlyOk && (!m || this.can(m)) }
  /** 準備好一樣就看一下：有人在等的那一關能去了就出發。關卡和檢查點是同一次選的，後按的整組蓋掉前一次 */
  private ring() { if (this.suspended || this.painting || this.pend < 0 || this.held || this.recovering || !this.okGo(this.pend)) return; const m = this.pend, ck = this.pendCk; void Promise.resolve().then(() => { if (!this.suspended && !this.held && !this.recovering && this.pend === m && this.pendCk === ck) this.dive(m, ck) }) }
  /** 不等了：換頁、去看圖鑑、回首頁 */
  private calm() { this.uncover(); this.launch = null; if (!this.finishing) this.then = null; if (this.pend < 0) return; this.pend = -1; this.pendCk = ''; this.rush = false; this.hud.busy(false) }
  private extras=false
  private afterStart(){
    if(this.extras||!this.early)return
    this.extras=true
    void this.map.load()
    void this.snd.effects()
    void this.texs.detail()
    void this.texs.load('sixgill').then(ok=>{
      this.texs.put('sixgill')
      if(ok)this.texOk.add('sixgill')
      this.ring()
    })
    performance.mark('ds.control')
  }
  private retryScreen(){
    this.uncover()
    this.hud.screen(null)
    this.hud.loading(0)
    ;(window as any).oops?.()
  }
  private loaders=new Set<()=>void>()
  private notifyLoaders(){this.loaders?.forEach(f=>f());this.loaders?.clear()}
  private async rest() {
    const nod=()=>new Promise<void>(r=>this.rush?setTimeout(r,80):this.loaders.add(r))
    const go=async()=>{
      await this.nap()
      while(!this.rush && (this.mode==='dive'||this.mode==='title'))await nod()
    }
    const B=this.texs,D=this.dv
    const up=async()=>{while(B.up())await go()}
    await go()
    const each=async(o:THREE.Object3D)=>{
      await this.compile1(o,go)
      const children=o.children.filter(q=>!(q as THREE.Light).isLight)
      for(const q of (o as THREE.Mesh).isMesh||children.length<2?[o]:children){
        await go()
        this.prime([q])
      }
      this.lock(o,false)
    }
    /* 先做哪一關的：有人按了在等的、正在玩的、下一站 */ const next = () => (this.rush && this.pend > 0 ? this.pend : this.mode === 'dive' ? this.mission : this.dest().m)
    let lane = Promise.resolve(); const TX = [...LATE], put = (k: string) => (lane = lane.then(async () => { while ((this.mode === 'dive'||this.mode==='title') && !this.rush) await nod(); await frame(); B.put(k) })), pull = async () => { while (TX.length) { const w = next(); if (this.rush ? !TX.some((q) => this.needs(LATE_AT[q], w)) : this.mode === 'dive'||this.mode==='title') { await nod(); continue } /* 有人在等時只載那一關的 */ const k = TX.splice(Math.max(0, TX.findIndex((q) => this.needs(LATE_AT[q], w))), 1)[0]; if (!k) break; const loaded = await B.load(k); await put(k); if (loaded) this.texOk.add(k); this.ring() } }, txP = Promise.all([pull(), pull(), pull()]) /* 上了顯示晶片才算好；一次一張，不擠在同一格 */; const J = this.jobs, G = D.build2((o) => this.lock(o))
    while (J.length || !this.built) {
      await go()
      const w=next()
      // 礁緣的貼圖還在解碼時，不把剩餘時段拿去編別關。否則一開放操作，
      // 尚未結束的 build2 工作仍會把下一批材質送進顯示晶片。
      if(this.rush && this.buildLevel(w)<=D.up2 && !J.some(j=>this.needs(j.at,w))){
        this.ring()
        await nod()
        continue
      }
      if (!this.built && (!J.length || this.buildLevel(w) > D.up2)) { const r = G.next(); if (r.done) { this.built = true; this.ring() } else for (const [o, at] of r.value) J.push({ o, at }); continue }
      const j = J.find(q=>this.needs(q.at,w)) ?? J[0]
      await each(j.o); J.splice(J.indexOf(j), 1); this.ring()
    }
    await go()
    D.base.set(this.s.base, this.s.days, this.s.relics); this.lock(D.base.group); await go(); await each(D.base.group); await txP; await up(); B.close(); performance.mark('ds.full'); this.full = true; this.ring();  void this.warmUi()
  }
  /** 介面各頁先在看不見的地方畫過一次，第一次打開才不會頓；開始玩了就停 */
  private async warmUi() {
    const h = this.hud, no = () => {}, s = this.dockState(0), cb = { tab: no, back: no, sel: no, go: no, buy: no, build: no, home: () => 'job' as const, board: (c: HTMLCanvasElement, w: number, hh: number) => this.map.board(c, w, hh, 0, []) }, big = { pic: 'wreck', name: '沉船黑盒子', st: 2, cost: 0 }, stars = [{ t: '船殼 95%', ok: true }, { t: '6 種生物', ok: false }]
    await h.prewarm([() => h.dock({ ...s, tab: 'go', big }, cb), () => h.dock({ ...s, tab: 'job', fin: { 0: 2 } }, cb), () => h.dock({ ...s, tab: 'gear', pts: 999 }, cb), () => h.result({ title: '珊瑚礁普查', sub: '3:20', grade: 'S', stars, pts: 1234567890, next: '明天' }, { ok: no, again: no, home: no }), () => h.middle('船殼壓潰', '極限 120 m', [['繼續', no, true], ['重來', no]])], () => !!this.launch || this.mode === 'dive', false); h.ready(this.dockState(0).big.pic); performance.mark('ds.ui')
  }
  /** 載完了沒；沒載完時先記著要做的事 */
  ready = false; later: (() => void) | null = null
  /** three 的陰影材質是共用的，會依單雙面、有無貼圖、是否大量實例臨時多編幾種，而且只在「實例／非實例」交替時才重選；所以交錯排好，載入時一次編完 */
  private shadowKinds() {
    const g = new THREE.Group(), t = new THREE.PlaneGeometry(.01, .01), tx = new THREE.Texture(), id = new THREE.Matrix4(), w = new THREE.Color(1, 1, 1), p = V(0, 0, 6).applyQuaternion(this.cam.quaternion).add(this.cam.position) /* 鏡頭後面：只進陰影，不進主畫面 */
    for (const map of [tx, null]) for (const side of [THREE.FrontSide, THREE.DoubleSide] as const) { const m = new THREE.MeshBasicMaterial({ map, side }), a = new THREE.Mesh(t, m), b = new THREE.InstancedMesh(t, m, 1); b.setMatrixAt(0, id); b.setColorAt(0, w); const plain=new THREE.InstancedMesh(t,m,1);plain.setMatrixAt(0,id); for (const o of [a,b,plain]) { o.castShadow = true; o.position.copy(p); g.add(o) } }
    return g
  }
  private makeSamples() { const mk = (g: THREE.BufferGeometry, c: number) => { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, roughness: .7 })); m.visible = false; this.scene.add(m); return m }; const wg = this.flora.worms, w = new THREE.Mesh(wg.geometry.clone(), new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide })); w.geometry.deleteAttribute('ret'); w.scale.setScalar(.6); w.visible = false; this.scene.add(w); this.samples = { worm: w, sulf: mk(new THREE.DodecahedronGeometry(.17, 1), 0xb08a4a) } }
  resize() { if(VP.w!==innerWidth||VP.h!==innerHeight){this.inp.clear();if(this.dv?.pz.on){this.dv.pz.freeze(true);this.dv.pz.freeze(this.suspended||this.held)}} VP.now(); const w = VP.w, h = VP.h; const cap = [1, 1.5, 2][this.tier]; const pr = this.pr = Math.min(devicePixelRatio, cap) * this.prK; this.hud.so = null; this.hud.resize(); this.r.setPixelRatio(pr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.post?.size(Math.round(w * pr), Math.round(h * pr)); this.px = pr * (this.post?.scale ?? 1) * h / 720; this.still = 4; const q = this.hud.scr; if (q) RELAY.get(q)?.(); this.upright() }
  /** 手機直拿：看不到船也按不到，先停著不耗氧 */
  private upright() { if (parent !== window) return /* 入口網站自己會擋住，也會送暫停訊息 */; if (this.mode === 'dive' && !this.auto && matchMedia('(orientation:portrait) and (pointer:coarse)').matches) this.pause(true) }
  private px = 1; get pxK() { return this.px } halo!: Halo; /** 雪燕號的求救閃光 */ haloIce = 0
  map!: SeaMap; mapOn = false; way: V3 | null = null
  dv!: Dives; tab: Tab = 'job'; flash = 0
  private bookT = false
  private book() { this.dock(this.sel, 'book'); this.bookT = true }
  get cont() { return this.s.done > 0 || this.s.tut || Object.keys(this.s.seen).length > 0 }
  get rating() { return HULL_RATING[this.s.ups.hull] }
  get cap() { return [1, 1.35, 1.7][this.s.ups.battery] * (1 + .08 * (this.s.base.bay ?? 0)) }

  // ───────── 流程 ─────────
  private toShip(m: number, dive = false) { let p = this.dv ? this.dv.shipPos(m) : MISSIONS[m].ship; if (!dive && p.x > 500) p = MISSIONS[2].ship; if (!dive) { this.dv?.zone(false); this.ocean.env = { ...DAYLIGHT } } this.ship.position.set(p.x, 0, p.z); this.sub.reset(p.x + 9.5, -.2, p.z - 5, .25); this.sub.lamp = false; this.sub.motorK = this.sub.powerK = 1; const b = new THREE.Matrix4().makeTranslation(p.x, .2, p.z); this.sub.boxes = [...this.wreck.boxes, { radius: Math.hypot(4.6, 2.6, 18), m: b, inv: b.clone().invert(), h: V(4.6, 2.6, 18) }] }
  /** 首頁發亮的新地方：新篇章裡已經能去、還沒去過的下一個 */
  private nova() { const m = this.fresh1([6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]); return m === undefined ? undefined : { pic: MISSIONS[m].pic, name: MISSIONS[m].name, go: () => { this.snd.unlock(); this.s.lit = m; this.dive(m) } } }
  toTitle(silent = false) { if(this.voyage){this.unloadDive();this.toShip(0)} this.calm(); this.mode = 'title'; this.paused = this.parked; this.hud.show(false); this.inp.enabled = false; if (!silent) this.hud.title(() => this.begin(), () => this.dock(), this.meet(), undefined, this.nova(), this.nextName(), this.s.fin[18]?2:this.s.fin[17]?1:0) }
  private nextName() {
    const n=this.s.rs?.m ?? this.dest().m
    return n===DAILY ? ZONES[this.dv.today().zone].zh : MISSIONS[n].name
  }
  private launch: (() => void) | null = null
  begin() {
    if (this.launch || this.held) return
    this.hud.busy(true)
    performance.mark('ds.begin')
    this.snd.unlock()
    const go = this.launch = () => {
      if (this.launch !== go) return
      if (this.held || this.suspended) { this.then = go; return }
      this.launch = null
      performance.mark('ds.depart')
      this.depart()
    }
    // 先送出按鈕變色與轉圈的畫面，再做出發準備。
    requestAnimationFrame(() => requestAnimationFrame(go))
  }
  // 早期任務只有大段檢查點。同頁回首頁時暫停保留這一趟，連剛撿到的瓷片也不必重拿。
  private parked=false
  private homeFromDive(){
    if(this.mission===11||this.salvage||this.floe||this.voyage){
      this.paused=false;this.snd.pause(false);this.dock(this.mission);this.toTitle()
      return
    }
    this.save(true)
    this.toTitle()
    this.parked=true
    this.paused=true
    this.still=0
  }
  private depart() {
    if (this.recovering) { this.then = () => this.depart(); return }
    if(this.parked && this.s.rs?.m===this.mission){
      this.parked=false;this.mode='dive';this.pause(false)
      return
    }
    const q = this.s.rs; if (q && (q.m === DAILY || MISSIONS[q.m])) return this.dive(q.m, q.ck); if (this.s.done === 0 && !this.s.ck && !Object.keys(this.s.fin).length) return this.dive(0)
    if(!this.dv)return this.dock()
    const d=this.dest()
    // 有必要的付費改裝時仍由玩家在碼頭確認。
    if(d.cost)return this.dock()
    this.dive(d.m)
  }
  open(m: number) { const M = MISSIONS[m]; return (M.after < 0 || !!this.s.fin[M.after]) && (M.also === undefined || !!this.s.fin[M.also]) }
  /** 還沒去過、現在就能去的 */ private fresh1(l: number[]) { return l.find((i) => !this.s.fin[i] && this.open(i) && MISSIONS[i].hull <= this.s.ups.hull) }
  /** 買得到的改裝：滑翔翼和展廳要先在新篇章拿到 */ private canUp(k: UpId | ModId) { return k === 'wing' ? !!this.s.fin[6] : k === 'hall' ? !!this.s.fin[8] || !!this.s.base.hall : true }
  /** 永遠告訴玩家下一個值得做的事 */
  nextGoal(): { txt: string; tab: Tab; sel?: number } {
    let alt: number | undefined; const S = this.s, main = [0, 1, 2].find((i) => !S.fin[i]); if (main !== undefined) { const M = MISSIONS[main], lack = M.hull > S.ups.hull; if (lack) { const c = UPGRADES.hull.cost.slice(S.ups.hull, M.hull).reduce((a, b) => a + b, 0); return S.pts >= UPGRADES.hull.cost[S.ups.hull] ? { txt: '強化耐壓殼', tab: 'gear' } : (alt = this.fresh1([6, 7, 8, 3, 4])) !== undefined ? { txt: MISSIONS[alt].name, tab: 'job', sel: alt } /* 點數還不夠：先去別的新地方，不用重玩 */ : { txt: `耐壓殼還差 ${(c - S.pts).toLocaleString()}`, tab: 'day' } } return { txt: M.name, tab: 'job', sel: main } }
    const c2 = this.fresh1([6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]); if (c2 !== undefined) return { txt: MISSIONS[c2].name, tab: 'job', sel: c2 }; const side = this.fresh1([3, 4, 5]); if (!this.todayBest()) return { txt: `今天　${ZONES[this.dv.today().zone].zh}`, tab: 'day' }; if (side !== undefined) return { txt: MISSIONS[side].name, tab: 'job', sel: side }
    const b = (Object.keys(MODS) as ModId[]).filter((k) => this.canUp(k)).map((k) => ({ k, c: MODS[k].cost[S.base[k] ?? 0] ?? 1e9 })).sort((a, b) => a.c - b.c)[0]; if (b.c < 1e9) return { txt: S.pts >= b.c ? `蓋${MODS[b.k].zh}` : `${MODS[b.k].zh}還差 ${(b.c - S.pts).toLocaleString()}`, tab: 'base' }
    const st = MISSIONS.findIndex((_, i) => (S.fin[i] ?? 0) < 3); if (st >= 0) return { txt: `${MISSIONS[st].name} ${'★'.repeat(S.fin[st] ?? 0)}${'☆'.repeat(3 - (S.fin[st] ?? 0))}`, tab: 'job', sel: st }; const n = Object.keys(SPECIES).filter((k) => (S.photo[k] ?? 0) < 3).length; return { txt: n ? `三星影片還差 ${n}` : `文物 ${S.relics.length}/${RELICS.length}`, tab: 'book' }
  }
  /** 下一站：海圖第一頁那張大照片。錢夠又非換不可的耐壓殼，按鈕就直接升級 */
  private dest(): { m: number; cost: number } {
    const S = this.s, n = this.nextGoal(); if (n.tab === 'gear') return { m: [0, 1, 2].find((i) => !S.fin[i])!, cost: UPGRADES.hull.cost[S.ups.hull] }; if (n.tab === 'job') return { m: n.sel!, cost: 0 }; if (!this.todayBest()) return { m: DAILY, cost: 0 }
    const st = MISSIONS.findIndex((q, i) => this.open(i) && q.hull <= S.ups.hull && (S.fin[i] ?? 0) < 3); return { m: st < 0 ? DAILY : st, cost: 0 }
  }
  private todayBest() { const d = this.dv.today(); return dayBest(this.s, d.key, d.zone) }
  private dockState(sel: number): DockState {
    const S = this.s, d = this.dv.today(), log = Object.keys(S.log).sort().slice(-7).map(k => {
      const row=S.log[k]
      return {d:k,g:row.g}
    }), dots: Tab[] = [], D = this.dest(), B = D.m === DAILY ? null : MISSIONS[D.m]; if (!dayBest(S, d.key, d.zone) && this.tab !== 'day') dots.push('job'); if ((Object.keys(MODS) as ModId[]).some((k) => this.canUp(k) && (MODS[k].cost[S.base[k] ?? 0] ?? 1e9) <= S.pts)) dots.push('base'); if ((Object.keys(UPGRADES) as UpId[]).some((k) => this.canUp(k) && (UPGRADES[k].cost[S.ups[k]] ?? 1e9) <= S.pts)) dots.push('gear')
    return { current: S.rs?.m ?? sel, can: (k) => this.canUp(k), open: (i) => this.open(i), tab: this.tab, pts: S.pts, sel, fin: S.fin, ch: S.ch, best: S.best, ups: S.ups, base: S.base, seen: S.seen, photo: S.photo, relics: S.relics, needHull: MISSIONS.some((m, i) => this.open(i) && !S.fin[i] && m.hull > S.ups.hull), next: this.nextGoal(), dots, big: { pic: B ? B.pic : zonePic(d.zone), name: B ? B.name : ZONES[d.zone].zh, st: S.fin[D.m] ?? 0, cost: D.cost }, day: { atlas:S.atlas, today:d.zone, at: (([a, b, c, e]) => [(a + b) / 2, (c + e) / 2, -toUnits(ZONES[d.zone].m)] as [number, number, number])(ZONES[d.zone].area), m: `${ZONES[d.zone].m.toLocaleString()} m`, zone: ZONES[d.zone].zh, pic: zonePic(d.zone), cond: this.dv.condTxt(d), mul: d.mul, goals: d.goals, rare: d.rare ? (S.seen[d.rare] ? SPECIES[d.rare].zh : '？') : '', best: dayBest(S, d.key, d.zone), log } }
  }
  dock(sel = this.sel, tab: Tab = 'go') {
    if(this.parked){this.parked=this.paused=false;this.snd.pause(false)}
    this.afterStart()
    if (this.mode === 'dive' && (this.mission === 11 || this.salvage || this.floe || this.voyage)) this.snapshotProgress()
    this.unloadDive()
    if (this.arm) this.hud.armMode(false)
    this.calm(); this.notifyLoaders(); if (this.mode !== 'title' && this.mode !== 'dock' && this.mode !== 'done' && this.s.rs?.m !== 11 && !isSalvage(this.s.rs?.m ?? -1) && !polar(this.s.rs?.m ?? -1) && !this.s.rs?.ck.startsWith('ride:') && !this.s.rs?.ck.startsWith('moon:') && !this.s.rs?.ck.startsWith('ice:99:')) this.s.rs = null /* 真的回到船上了 */; this.bookT = false; this.tab = tab; if (tab === 'go') sel = this.dest().m; if (sel >= DAILY) sel = this.sel < DAILY ? this.sel : 0; this.dv.hush(); this.arm = null; this.pick = null; this.inp.setLever(0); this.mode = 'dock'; this.resetClimax(); this.snd.frame(0, 0, 0, true, 0); this.music(0, true); this.sel = sel; this.paused = false; this.hud.show(false); this.hud.finder(false, 0, 0, 0, ''); this.hud.hint(''); this.inp.enabled = false; this.o2 = 100; this.pw = 100; this.hp = 100; this.toShip(sel); this.save(); this.dv.dress(); this.snapCam = true
    const go = (t: Tab) => { if (t !== this.tab && [t, this.tab].some((k) => k === 'base' || k === 'gear')) this.snapCam = true; this.tab = t; this.snd.play('tap'); draw() }, home = (): Tab => (this.nextGoal().tab === 'day' ? 'day' : 'job'), spend = (cost: number, price: () => number | undefined, apply: () => void) => {
      const trial = this.trial || this.auto
      void this.locked(() => {
        if (this.held || this.suspended || this.mode !== 'dock' || (!trial && (this.trial || this.auto))) return
        try { this.refreshSave() } catch { /* 無法儲存時仍能玩 */ }
        if (price() !== cost || this.s.pts < cost) { draw(); return }
        this.s.pts -= cost; this.snd.play('upgrade')
        apply()
      })
    }
    const draw = this.redock = () => { this.calm(); this.save(); this.hud.dock(this.dockState(this.sel), { tab: go, back: () => this.back(), sel: (i) => { this.snd.play('tap'); this.tab = 'job'; this.sel = i; this.toShip(i); this.snapCam = true; draw() }, buy: (k) => { const price = () => UPGRADES[k].cost[this.s.ups[k]]; spend(price() ?? 1e9, price, () => { this.s.ups[k]++; draw(); const n = this.nextGoal(); if (k === 'hull' && n.sel !== undefined) CLOCK.set(() => { if (this.mode === 'dock' && this.tab === 'gear') { this.sel = n.sel!; this.toShip(n.sel!); go('go') } }, 1100) /* 耐壓殼夠了：直接翻到下一站 */ }) }, build: (k) => { const price = () => MODS[k].cost[this.s.base[k] ?? 0]; spend(price() ?? 1e9, price, () => { this.s.base[k] = (this.s.base[k] ?? 0) + 1; this.dv.dress(); this.inHall = k === 'hall'; this.hvT = 0; this.fx.bubbles(V(BASE.x, BASE.floor + 2, BASE.z), 90, 5, .09); this.fx.silt(V(BASE.x, BASE.floor + .5, BASE.z), 26, 6, 1.6); this.shake = .5; draw() }) }, go: () => { if (this.tab === 'day' || this.tab === 'job') return this.dive(this.tab === 'day' ? DAILY : this.sel); const d = this.dest(); if (!d.cost) return this.dive(d.m); if (this.tab !== 'go') return go('go'); spend(d.cost, () => this.dest().cost, () => { this.s.ups.hull++; draw() }) }, home, board: (cv, w, h) => this.map.board(cv, w, h, this.s.ups.hull, [[4, 14], ...MISSIONS.slice(0, 3).map((m) => [m.at[0], m.at[1]] as [number, number])]) }) }; draw()
  }
  /** 按了但那片海域還沒準備好的任務，和它的檢查點 */ private pend = -1; private pendCk = ''
  dive(m: number, ck = '') {
    if (this.recovering) { this.then = () => this.dive(m, this.s.rs?.m === m ? this.s.rs.ck : ''); return }
    this.launch = null
    if ((m === 11 || isSalvage(m) || polar(m) || m===16 || m===17 || m===18 || (m === DAILY && (this.s.rs?.ck.startsWith('ride:99:') || this.s.rs?.ck.startsWith('moon:99:') || this.s.rs?.ck.startsWith('ice:99:')))) && !ck && this.s.rs?.m === m) ck = this.s.rs.ck
    if (m===DAILY && ck.startsWith('ride:99:')) {
      const d=this.dv.today()
      if (d.zone!=='passage' || !ck.startsWith('ride:99:'+d.key+':')) ck=''
    }
    if (m===DAILY && ck.startsWith('moon:99:')) {
      const d=this.dv.today()
      if (d.zone!=='moon' || !ck.startsWith('moon:99:'+d.key+':')) ck=''
    }
    if (m===DAILY && ck.startsWith('ice:99:')) {
      const d=this.dv.today()
      if (d.zone!=='floe' || !ck.startsWith('ice:99:'+d.key+':')) ck=''
    }
    if (m!==0 && this.mode !== 'dive' && this.pend !== m) {
      const zone = m === DAILY ? this.dayLv() : m === 12 ? 1 : m === 13 ? 2 : polar(m) ? 5 : m
      if (zone === 8) this.dv.prep(0)
      this.snd.warm(zone === 5 ? 'm_ice' : zone === 7 ? 'm_fall' : zone === 2 || zone === 9 ? 'm_abyss' : zone === 1 || zone === 10 || zone === 18 ? 'm_twilight' : 'm_reef')
      if (zone === 2 || zone === 9) this.snd.warm('m_climax')
      if (m < 12) for (const suffix of 'abcde') this.snd.warm('v/m' + m + suffix)
    }
    // 先讓換場遮罩送到螢幕。快速換關時只接手最後一次選取的關卡和檢查點。
    if(this.early && m!==0 && !this.curtain){
      this.transition()
      this.pend=m;this.pendCk=ck;this.rush=true;this.notifyLoaders()
      this.inp.clear()
      const cover=this.curtain
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(this.curtain!==cover)return
        this.painting=false
        this.wake?.();this.wake=null
        this.ring()
      }))
      return
    }
    if(this.painting){this.pend=m;this.pendCk=ck;return}
    if (this.held || this.suspended || !this.okGo(m)) { /* 還在準備那片海域：按鈕轉圈，好了自動出發 */ this.hud.busy(true); this.pend = m; this.pendCk = ck; this.rush = true; this.notifyLoaders(); this.wake?.(); this.wake = null; return }
    if(this.parked || this.paused){this.parked=this.paused=false;this.snd.pause(false)}
    const cover=this.curtain
    this.curtain=undefined
    this.calm()
    if (this.mode !== 'fail' && this.mode !== 'dive') this.detached = false
    this.unloadDive()
    // 接著同一個檢查點玩，收據沿用原趟次。即使首筆寫入尚在排隊，補發也能清掉舊進度。
    const continuing=ck!=='restart' && m<=10 && this.s.diveState && this.s.rs?.m===m && this.s.rs.ck===ck && !this.s.paid?.includes(this.s.runId)
    if (!continuing && ((m !== 11 && !isSalvage(m) && !polar(m) && m!==16 && m!==17 && m!==18 && !(m === DAILY && (ck.startsWith('ride:99:') || ck.startsWith('moon:99:') || ck.startsWith('ice:99:')))) || !ck || this.s.rs?.m !== m || this.s.rs.ck !== ck || !this.s.runId || this.s.paid?.includes(this.s.runId))) {
      this.s.got=[];delete this.s.diveState
      this.s.runId = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)
      this.s.runRev = 0
    }
    this.hud.armMode(false)
    this.pace.fresh(); this.pace.skip(performance.now())
    if(this.helm && this.mission===0){
      for(const school of this.life.schools)if(school.target.id==='angelfish'||school.target.id==='fusilier')school.come=null
    }
    if (m === DAILY) this.dv.day = this.dv.today(); this.snd.play('tap'); this.mode = 'dive'; this.mission = m; if (m < DAILY) this.sel = m; this.hud.screen(null); this.hud.clearToast(); this.hud.show(true); this.inp.enabled = true; this.inp.clear(); this.inp.setLever(0); this.inp.used = { stick: 0, steer: 0, look: 0, lever: 0 }; this.sonarShown = false; this.offT = this.force = this.bad = this.missN = 0; this.tries = {}; this.carried = this.autoS = false; this.air = false; this.rep.length = 0; this.tg = null; this.aimV = this.aimA = 0; this.o2 = 100; this.pw = 100; this.hp = 100; this.step = 0; this.earned = 0; this.arm = null; this.pick = null; this.scanT = null; this.scanning = false; this.scanP = 0; this.contacts.clear(); this.sonarR = -1; this.sinceProg = 0; this.resetClimax(); this.got = new Set(); this.objs.length = 0; this.gN = 3; this.toShip(m, true); this.sub.lampRange = [38, 50, 64][this.s.ups.lamp]; this.tut = m === 0 && !this.s.tut ? 2 : 0; this.stage(); this.met = false; this.lead = ''; this.hiT = 0; this.sweepT = 0; this.tzOn = false; this.life.guide = null; for (const q of this.life.schools) if (q.shift.lengthSq() > 1) { q.move(q.path(q.t, V())); q.shift.set(0, 0, 0) } this.tutT = 0; this.wreck.vdr.visible = true; this.putBack(); this.zone = -1; this.worms = this.flora.wormP; this.sub.lamp = m === 1 || m === 2 || m === 5 || m === 7 || m === 9 || m === 10; this.dv.far = false; this.map.reset(); this.way = null; this.mapOn = false; this.dv.start(m, ck); this.hud.cipher(m === 11); this.snapCam = true
    if (m === 2 && (ck === 'vent' || ck === 'climax')) { this.sub.reset(VENT.x + 4, VENT.floor + 24, VENT.z + 34, .15); this.o2 = 78; this.pw = 72; this.step = 1; if (ck === 'climax') { this.got = new Set(['worm', 'sulf']); this.step = 2; this.sub.reset(VENT.x, -458, VENT.z + 42, 0); this.inp.setLever(1); this.pw = 24; this.cl = 'rise'; this.clT = 0; this.sub.vel.y = 3 } this.camera(0, true) }
    if (m === 1 && ck === 'wreck') { this.sub.reset(WRECK.x - 8, WRECK.floor + 22, WRECK.z + 32, -.2); this.step = 1 }
    if(continuing){
      try{
        const q=JSON.parse(this.s.diveState!),d=this.dv
        if(Number.isFinite(q.time)&&Number.isFinite(q.minHp)&&q.shots && Array.isArray(q.found)){
          d.time=q.time;d.minHp=q.minHp;d.sharkHit=q.sharkHit;d.shots=q.shots
          for(const id of this.s.got)this.got.add(id)
          if(m===1 && this.got.has('vdr')){this.step=3;this.wreck.vdr.visible=false}
          if(m===2 && !this.cl && this.got.has('worm') && this.got.has('sulf'))this.eruptT=.75
          if(m===3 && q.filmPass)d.skipFilm()
          if(m===5 && Number.isFinite(q.towHits) && Number.isFinite(q.o2)){d.tow.hits=q.towHits;this.o2=Math.max(20,q.o2) /* 留重試用氧，仍低於四成星等門檻 */}
          if(m>=6 && d.c2 && Array.isArray(q.collected) && q.collected.every(Number.isFinite)){
            if(Number.isFinite(q.pw))this.pw=q.pw
            if(Number.isFinite(q.hits))d.c2.hits=q.hits
            d.c2.cur?.restoreCollected?.(q.collected)
          }
          if(m===4 && Number.isFinite(q.integ)){d.bag.integ=q.integ;d.bag.burst=!!q.burst}
          if(m===4)for(const mound of d.relic.mounds)if(mound.item && q.found.includes(mound.item)){
            mound.taken=true;d.found.push(mound.item);d.relic.items[mound.item].visible=false
          }
        }
      }catch{ /* 仍可用舊檢查點 */ }
    }
    const riding=m===17 || m===18 || (m===DAILY && this.dv.day?.zone==='passage')
    /* 下潛不重複：第一次先快速沉一段；玩過的直接從目標上方下來 */ this.fall = null; if (this.tut) { const [x, y, z, a] = LAND; this.sub.reset(x + 1.5, -.3, z + 17, a); this.fall = { t: 0, T: .55, y0: -.3, y1: Math.max(y, height(x, z) + 4), x: x + 1.5, y: -.3, z: z + 17, dx: -1.5, dz: -17 }; this.snd.play('splash', .5); this.escort('fusilier', V(x, this.fall.y1 + .5, z), 0) } /* 按下潛就直接沉到珊瑚前面，到了水下才教操作 */ else if (!ck && !riding && m!==16 && !(m===DAILY && this.dv.day?.zone==='moon') && m !== 5 && m !== 11 && !isSalvage(m) && !polar(m)) { const Z = m === DAILY ? ZONES[this.dv.day!.zone] : null, M = Z ? null : MISSIONS[m], old = !!Z || !!this.s.fin[m] || !!this.s.vis[m], [x, y, z, a, tilt = 0] = Z ? (Z.cage || Z.start[0] > 500 ? [0, 0, 0, 0] : [Z.start[0], Z.m > 70 ? -16 : -10, Z.start[2] - 10, Z.start[3]]) : old ? M!.in! : M!.first ?? (m === 0 ? LAND : M!.in!); if (y) { const y1 = Math.max(y, height(x, z) + 7, -toUnits(this.rating * .85)) /* 船殼沒升級的人不會一到就被壓壞 */, y0 = old ? Math.min(-3, y1 + 26) : -3; this.sub.reset(x, y0, z, a); this.sub.pitch = this.sub.tp = tilt; this.sub.sync(0); this.fall = { t: 0, T: m===0?.55:old ? 1.5 : 2.4, y0, y1, x, y: y0, z }; this.snd.play('splash', .5); if (m === 3) this.parade(V(x, y1, z)); else if (m < 5) this.escort(m === 1 || m === 2 ? 'lanternfish' : 'fusilier', V(x, y1, z), m) } } if (m < DAILY) this.s.vis[m] = 1
    if (m===3 && !this.reefPrimed) {
      // 貼圖就緒後以水下反射實繪海拱、魚群的兩種細節與跟拍對象。陰影組合在 load 已暖身。
      const env=this.scene.environment
      this.scene.environment=this.ocean.envWater
      try {
        this.prime([this.dv.arch.group,...this.life.first,this.dv.more.beasts.whaleshark!.o,this.dv.more.beasts.mola!.o])
        this.reefPrimed=true
      } finally {this.scene.environment=env}
    }
    if (riding) {
      this.ride=new Ride(this,ck)
      this.prime([this.ride.root,this.ocean.dome,this.ocean.surf])
    }
    if (m===16 || (m===DAILY && this.dv.day?.zone==='moon')) {
      this.moon = new Moon(this,ck)
      this.prime([this.moon.root,this.ocean.dome,this.ocean.surf])
    }
    if (polar(m) || (m === DAILY && this.dv.day?.zone === 'floe')) {
      this.floe = new FloeView(this,ck)
      this.dv.time = this.floe.h.time
      this.prime([this.floe.scene.root])
    }
    if (isSalvage(m)) {
      this.salvage = new SalvageView(this,ck)
      this.dv.time = this.salvage.h.time
      this.prime([this.salvage.root])
    }
    if(this.helm){
      this.askS=false;this.tut=0;this.view=this.s.view===1?1:0;this.helm.reset()
      this.inp.setLever(0);this.sub.drive=null
      this.lit.set(0,1e4,0)
    }
    this.s.ck = ck; this.save(); this.upright()
    if(cover){
      // 首次實繪含深度材質、所有燈、陰影、後製。等這一格完成才撤掉遮罩。
      this.tick(0)
      this.ocean.sun.shadow.needsUpdate=true
      this.render()
      cover.remove()
      this.pace.skip(performance.now())
    }
    performance.mark('ds.dive')
  }
  /** 標題畫面：上次遇到的，和下一隻還沒見過的（由淺到深） */
  private meet() { const k = Object.keys(SPECIES) as SpeciesId[], seen = k.filter((q) => this.s.seen[q]); return seen.length ? { last: seen.includes(this.s.last as SpeciesId) ? this.s.last : seen[seen.length - 1], next: k.find((q) => !this.s.seen[q]) ?? '' } : undefined }
  /** 下潛的終點先安排一群魚在前面，不會一到就是空的海 */
  private escort(id: SpeciesId, p: V3, m: number) { const S = this.life.schools.filter((q) => q.target.id === id)[m === 2 ? 1 : 0], f = this.sub.fwd, h = Math.hypot(f.x, f.z) || 1, q = p.clone().add(V(f.x / h * 19 + f.z / h * 6, m === 4 ? -7 : m === 1 || m === 2 ? -1 : 1.5, f.z / h * 19 - f.x / h * 6)); q.y = Math.max(q.y, height(q.x, q.z) + 4); if (S) S.move(q); if (m === 2) { /* 熱泉的路上：管水母橫在前面，兩隻冠水母正在發光 */ const at = (a: number, b: number, c: number) => p.clone().add(V(f.x / h * a - f.z / h * b, c, f.z / h * a + f.x / h * b)); this.life.siph.copy(at(24, -14, 4)); this.life.atolla.slice(0, 2).forEach((j, i) => { j.p.copy(at(13 + i * 8, i ? 9 : -8, i ? -3 : 3.5)); j.g = 3 }) } }
  /** 礁緣跟拍的開場：一群魚從海拱裡游出來，海龜從潛艇旁邊經過；船還在下沉時就開始 */
  private parade(p: V3) {
    const s = this.sub, f = s.fwd, h = Math.hypot(f.x, f.z) || 1, x = f.x / h, z = f.z / h, S = this.life.schools[0], q = V(ARCH.x - x * 2, 0, ARCH.z - z * 2); q.y = Math.max(height(q.x, q.z) + 4, p.y - 6); S.move(q); this.lead = 'fusilier'; this.leadT = 0; this.spotT = 0; this.spot.set(p.x + x * 4.5, 0, p.z + z * 4.5); this.spot.y = Math.max(height(this.spot.x, this.spot.z) + 4, p.y + 1.5); S.come = this.spot
    const t = this.life.turtle0; t.o.position.set(p.x - x * 13 - z * 6, p.y + 1, p.z - z * 13 + x * 6); t.v.copy(f); this.hiT = 10
  }
  private hiT = 0
  private putBack() { this.wreck.vdr.position.copy(this.wreck.vdrPos); if (this.carry) { this.carry.visible = this.carry === this.wreck.vdr } this.carry = null }
  private resetClimax() { this.shot = School.photo = null; this.hud.clearPhotos(); this.hud.pauseDive(false); this.eruptT = 0; this.cl = ''; this.clT = 0; this.dropped = false; this.dropP = 0; this.hud.btn.drop.hidden = true; if (this.life) { this.life.squid.show(false); this.life.squid.grip = 0; this.life.squid.host = null; this.life.whaleAuto = true; this.life.whaleDist.value = this.life.squid.dist.value = 0; this.flora.ventU.uPow.value = 1 } }
  private cancelHold(k?: Act) {
    if (!k) { this.helm?.cancel(); this.salvage?.cancel(); this.floe?.cancel() }
    if ((!k || k === 'drop') && this.dropP) { this.dropP = 0; this.hud.drop(0) }
    if (k && k !== 'arm') return
    this.armStk = 0
    if (this.arm) { this.arm.prog = 0; this.sub.grab = 0 }
  }
  private peek = 0; /** 暫停時還要再畫幾格（轉向、從背景回來）；畫完就停，不耗電 */ private still = 0
  pause(p: boolean) { if (this.mode !== 'dive' || p === this.paused) return; this.paused = p; this.hud.pauseDive(p); this.clock(); this.still = 4; this.inp.enabled = !p; this.inp.clear(); if (p) { this.snd.pause(true); this.hud.show(false); this.hud.hasVoice = this.snd.hasVoice; const sl = this.hud.sliders(this.s, (m, s, v) => { this.s.music = m; this.s.sfx = s; this.s.voice = v; this.snd.setVol(m, s, v); /* 調音量時放出來聽一下 */ this.snd.pause(false); clearTimeout(this.peek); this.peek = window.setTimeout(() => { if (this.paused && !this.mapOn && !this.dv.pz.on) this.snd.pause(true) }, 1500) }); this.hud.ready(this.dockState(this.sel).big.pic); this.rep.length = 0; this.hud.paused({ go: () => this.pause(false), ask: () => { this.pause(false); if(this.helm)this.helm.replay();else this.replay() },
      chart:()=>{this.pause(false);this.press('map')},
      camera:()=>{this.view=1-this.view;this.save();return !!this.view},raised:!!this.view,
      swap:()=>{this.s.leftHand=!this.s.leftHand;this.helm.layout();this.save();return !!this.s.leftHand},
      aid:()=>{this.s.precise=!this.s.precise;this.save();return !this.s.precise},
      left:!!this.s.leftHand,easy:!this.s.precise, again: () => { this.paused = false; this.snd.pause(false); delete this.s.diveState; this.dive(this.mission, this.salvage ? 'rig' : this.floe || this.voyage ? 'restart' : this.s.ck) }, home: () => this.homeFromDive(), ql: () => void this.switchQuality() }, sl, this.tier, this.hud.eco(this.s.eco, (on) => this.eco(on))) } else { this.snd.pause(false); this.hud.screen(null); this.hud.show(true); this.save() } this.pace?.skip(performance.now()) }
  private async switchQuality() {
    const screen = this.hud.scr, q = this.s.q = (this.tier + 1) % 3
    if (await this.save() && !this.trial && !this.auto && this.s.q === q && this.mode === 'dive' && this.paused && !this.held && !this.suspended && screen === this.hud.scr) location.reload()
  }
  /** 入口網站的選單開著：整個遊戲（過場、計時、氧氣、音樂）停在原地，不出自己的選單；關掉就直接接著玩。玩家自己按的暫停不受影響 */
  private lost=false
  private suspended=false
  background(on:boolean){
    if(!on && (this.lost||document.hidden))return
    if(on===this.suspended)return
    this.suspended=on
    if(on){
      this.inp.clear();this.snd.pause(true);this.leave()
      if(this.mode==='dive'&&!this.auto&&!this.held)this.pause(true)
    }else if(!this.held){
      if(!this.paused||this.mapOn||this.dv?.pz.on)this.snd.pause(false)
      void this.resumePortal()
    }
    this.dv?.pz.freeze(on||this.held);this.clock();this.pace?.skip(performance.now())
  }
  held = false; private heldS = false; /** 選單關掉之後才做的事 */ private then: (() => void) | null = null
  /** 字幕、提示這些計時器跟著遊戲停：海圖和拼瓷盤時聲音還在，所以照走 */ private clock() { CLOCK.freeze(this.suspended || this.held || (this.paused && !this.mapOn && !this.dv?.pz.on)) }
  private portal(on: boolean) { if (on === this.held) return; this.held = on; this.still = 4; this.inp.clear(); if (this.dv) this.dv.pz.freeze(on||this.suspended); this.clock(); this.hud.freeze(on); if (!on) void this.resumePortal(); if (on) { this.heldS = this.snd.wants; this.snd.pause(true); if (this.mode !== 'load') this.save(true) } else if (!this.suspended && this.heldS) this.snd.pause(this.paused && !this.mapOn && !this.dv?.pz.on); this.pace?.skip(performance.now()) }
  private recovering = false
  private async resumePortal() {
    if (this.recovering || this.suspended) return
    if (this.recoveryHeld) {
      this.recovering = true
      do { this.recoveryHeld = false; await this.recover() } while (this.recoveryHeld && !this.held && !this.suspended)
      this.recovering = false
      if (this.pend >= 0 && this.pendCk) { this.calm(); this.then ??= () => this.depart() }
    } else await Promise.resolve()
    if (this.held || this.suspended) return
    const f = this.then; this.then = null
    if (f) f(); else this.ring()
  }
  private mv: MapView | null = null; private addDot = (_: number, T: Target) => { this.mv!.dots.push(T.pos) }
  private mapView(): MapView { const s = this.sub, v = (this.mv ??= { pos: s.pos, yaw: 0, objs: this.objs, dots: [], ship: this.ship.position, sonar: -1, sonarAt: this.sonarAt, hull: 0, way: null, lead: true, exit: false }); v.yaw = s.yaw; v.objs = this.objs; v.dots.length = 0; this.contacts.forEach(this.addDot); v.sonar = this.soft ? -1 : this.sonarR; v.hull = this.s.ups.hull; v.way = this.way; v.lead = !this.floe && !this.dv.ice.closed; v.exit = this.floe ? false : !!this.s.fin[5] || Math.hypot(s.pos.x - ICE.exit.x, s.pos.y, s.pos.z - ICE.exit.z) < 60; return v }
  /** 海圖：打開時遊戲暫停，慢慢看不耗氧 */
  chart(on: boolean) { if (this.mode !== 'dive' || on === this.mapOn || (on && this.paused)) return; this.mapOn = this.paused = on; if (!on) this.snd.pause(false); this.still = 4; this.s.chart = true; this.inp.enabled = !on; this.inp.clear(); this.snd.play('tap'); this.hud.show(!on); this.hud.screen(on ? this.map.open(this.mapView(), { close: () => this.chart(false), way: this.mission === 11 || this.salvage || this.floe || this.voyage ? undefined : (p) => { this.way = p; if (!p) this.learn('way'); this.snd.play('tap', 1, p ? 1.3 : .9) }, hand: () => !this.floe && !this.voyage && !this.salvage && this.mission !== 11 && !this.s.lab.way }) : null); this.pace?.skip(performance.now()) }
  back() { if (this.held || this.suspended || this.curtain || this.finishing) return true; if (!this.ready || !this.dv) return false /* 還在載入：返回鍵就是離開 */; if (this.dv.pz.on) return true; if (this.mapOn) { this.chart(false); return true } if (this.mode === 'dive') { this.pause(!this.paused); return true } /* 暫停中再按一次返回＝繼續，連按不會離開這趟 */ if (this.mode === 'dock') { if (this.tab === 'go' || (this.tab === 'book' && this.bookT)) this.toTitle(); else if (this.tab === 'book') this.dock(this.sel, this.nextGoal().tab === 'day' ? 'day' : 'job'); else this.dock(); return true } if (this.mode === 'end') { this.finish(); return true } if (this.mode === 'fail' || this.mode === 'done') { this.dock(this.mission); return true } return false }
  fail(why: string) { if (this.mode !== 'dive') return
    if(this.helm?.easy){
      this.hp=Math.max(20,this.hp);this.o2=Math.max(20,this.o2)
      if(this.dv.tow.on)this.dv.tow.hp=Math.max(20,this.dv.tow.hp)
      this.helm.assisted=true;return
    }
    this.mode = 'fail'; this.failN[this.mission] = (this.failN[this.mission] ?? 0) + 1; this.failWhy = why; this.inp.enabled = false; this.hud.hint(''); this.hud.show(false); this.snd.play('crack', 1); this.snd.play('powerdown', .8); this.sub.lamp = false; const M: Record<string, [string, string]> = { hull: ['船殼壓潰', `極限 ${this.rating.toLocaleString()} m`], o2: ['氧氣耗盡', ''], crash: ['船殼破裂', ''], tow: ['雪燕號進水了', ''] }; const [a, b] = M[why]; CLOCK.set(() => { if (this.mode === 'fail') this.hud.middle(a, b, [['重來', () => this.dive(this.mission, this.s.ck), true], ['回船上', () => this.dock(this.mission)]]) }, 1300) }
  private win() { if (this.mission === 2) { this.inp.enabled = false; this.hud.hint(''); this.hud.show(false); this.helm?.hideRoute(); this.dv.hush(); this.snd.play('upgrade'); this.mode = 'end'; this.endT = 0; this.s.ended = true; this.save(); return } this.finish() }
  /** 途中拿到的點數 */
  bank(p: number) { this.s.pts += p; this.earned += p }
  progress() { this.sinceProg = 0 }
  private nrI = 0; private nrV = 99; private sweepT = 0; private swp = V(); private fall: { t: number; T: number; y0: number; y1: number; x: number; y: number; z: number; dx?: number; dz?: number } | null = null; private comeT = 0; private met = false; private gv = new THREE.Vector3()
  pulse(p: V3) { U.uSonar.value.set(p.x, p.y, p.z, 0); this.sonarR = 0; this.sonarV = 26; this.soft = true }
  /** 收尾：算星、記最佳、預告下一步 */
  private finishing: Receipt | null = null
  private unposted?: Map<string, { points: number; bits: number }>
  private leave() {
    if (this.mode === 'end') this.finish()
    else if (!this.finishing && this.mode !== 'load') this.save(true)
  }
  // 離頁不能等鎖。快照按分頁區隔，途中收入只在基準未變且沒有結算單時補一次。
  private draftKey = ''
  private draftPoints = 0
  private keepDraft() {
    try {
      const s = this.s, base = this.baseline(), changes = OWN.filter(k => s[k] !== base[k])
      const settings = changes.map(k => [k, base[k], s[k]])
      const run = !this.detached && !sameRun(base, s) ? resume(s) : null
      const { lab, tut, seen, photo, vis, chart, wing } = s
      const key = this.draftKey ||= DRAFT + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)
      const points = !this.unposted?.size && s.runId ? Math.max(0, s.pts - base.pts) : 0
      localStorage.setItem(key, JSON.stringify({ rev: base.rev, base: resume(base), run, runId: s.runId, points, settings, lab, tut, seen, photo, vis, chart, wing }))
      this.draftPoints = points
    } catch { /* 仍嘗試直接寫入主檔 */ }
  }
  private restoreDraft(key: string, raw: string) {
    const d = JSON.parse(raw), s = this.s
    if (sameRun(d.base, s) && !s.paid?.includes(d.runId) && !localStorage.getItem(PENDING + d.runId)) {
      if (d.run) Object.assign(s, resume(d.run))
      if (d.points > 0 && !s.paid?.includes(key)) {
        s.pts += d.points
        ;(s.paid ??= []).push(key)
      }
    }
    for (const [key, before, value] of d.settings) {
      const k = OWN.find(name => name === key)
      if (k && s[k] === before) Object.assign(s, { [k]: value })
    }
    for (const k of ['lab', 'seen', 'photo', 'vis'] as const) {
      const counts: Record<string, number> = s[k]
      for (const id in d[k]) counts[id] = Math.max(counts[id] ?? 0, d[k][id])
    }
    s.tut ||= d.tut; s.chart ||= d.chart; s.wing = Math.max(s.wing, d.wing)
    this.view = s.view
  }
  /** 離頁可能來不及取得鎖。先按趟留下待結算資料，重新開啟也走同一把鎖。 */
  private storageBlocked = false
  private writing = false
  private locked(run: () => void): void | Promise<void> {
    if (this.writing || this.trial || this.auto) return run()
    const enter = (blocked = false) => {
      this.storageBlocked = blocked
      this.writing = true
      try { run() } finally { this.writing = false }
    }
    // 支援 Web Locks 時仍與降級路徑共用 IDB 序列，避免單頁取鎖失敗時分成兩組。
    const transact = (hasLock: boolean) => {
      let ran = false
      const fallback = () => {
        if (ran) return
        if (!hasLock) {
          // 兩種互斥機制都不可用，保留待結算單，仍可在記憶體內遊玩與看結算。
          document.documentElement.classList.add('nosave')
        }
        ran = true; enter(!hasLock)
      }
      if (!('indexedDB' in globalThis)) return fallback()
      let timer: ReturnType<typeof setTimeout> | undefined
      return new Promise<void>((resolve, reject) => {
        // IDB 無回應也要能離開結算。沒有 Web Lock 時只保留待補發收據。
        timer = setTimeout(reject, 3500)
        const open = indexedDB.open(KEY + ':mutex', 1)
        open.onupgradeneeded = () => open.result.createObjectStore('save')
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const db = open.result
          if (ran) { db.close(); return }
          try {
            const tx = db.transaction('save', 'readwrite')
            tx.oncomplete = () => { db.close(); resolve() }
            tx.onabort = () => { db.close(); reject(tx.error) }
            // 同一個 store 的讀寫交易互斥。只在取得交易後同步讀、合併、寫回。
            tx.objectStore('save').get(KEY).onsuccess = () => { if (!ran) { ran = true; enter() } }
          } catch (e) { db.close(); reject(e) }
        }
      }).catch(fallback).finally(() => clearTimeout(timer))
    }
    let entered = false
    try {
      if (navigator.locks) {
        // 排隊逾時改走同一把 IDB 鎖。遲到的回呼不得再結算。
        let expired=false, timer:ReturnType<typeof setTimeout>
        const wait=new Promise<void>((resolve,reject)=>{
          timer=setTimeout(()=>{if(!entered){expired=entered=true;resolve(transact(false))}},3500)
          navigator.locks.request(KEY,()=>{
            if(entered)return
            entered=true;return transact(true)
          }).then(()=>{if(!expired)resolve()},e=>{if(!expired)reject(e)})
        })
        return wait.catch(e=>{if(entered)throw e;return transact(false)}).finally(()=>clearTimeout(timer))
      }
    } catch (e) { if (entered) throw e }
    return transact(false)
  }
  private recoveryHeld = false
  private async recover() {
    if(this.readOnly || this.trial || this.auto)return
    try {
      const keys: string[] = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key?.startsWith(PENDING) || key?.startsWith(DRAFT)) keys.push(key)
      }
      if (!keys.length && this.recovering) this.refreshSave() // 暫停期間另頁已補發並移除收據
      if (keys.length) await this.locked(() => {
        if (this.trial || this.auto || this.storageBlocked) return
        if (this.held || this.suspended) { this.recoveryHeld = true; return }
        this.refreshSave()
        for (const key of keys) {
          const raw = localStorage.getItem(key)
          if (!raw) continue
          if (key.startsWith(DRAFT)) {
            try { this.restoreDraft(key, raw) } catch { continue }
            if (this.writeSave() && localStorage.getItem(key) === raw) {
              try { localStorage.removeItem(key) } catch { /* 可重複套用 */ }
            }
            continue
          }
          const r: Receipt = JSON.parse(raw)
          if (!r.id || key !== PENDING + r.id || !(MISSIONS[r.m] || r.m === DAILY && r.day)) continue
          const s = this.s
          if (!s.paid?.includes(r.id)) {
            s.bits += r.bits; s.pts += r.points
            if (r.draft && s.paid?.includes(r.draft.key)) s.pts -= r.draft.points
            for (const dish of r.dish) if (!s.dish.includes(dish)) s.dish.push(dish)
            if (s.runId === r.id) { s.ck = ''; s.rs = null }
            award(s, r)
            // 補發時原分頁可能仍暫停，保留顯示結果到它取回。
            s.payouts![r.id].unseen = Date.now()
          }
          if (this.writeSave()) { try { localStorage.removeItem(key) } catch { /* 保留已入帳 ID */ } }
        }
      })
    } catch { /* 無法讀寫時仍可進遊戲，保留待結算資料 */ }
  }
  finish() {
    if (this.finishing || this.mode === 'done') return
    const D = this.dv, m = this.mission, s = this.s, base = this.baseline()
    const score = m === DAILY ? D.score() : null
    const r: Receipt = this.finishing = {
      id: s.runId || crypto.randomUUID(), m, time: D.time, found: D.found,
      bits: s.bits - base.bits, points: s.pts - base.pts, dish: s.dish,
      day: score ? { key: D.day!.key, zone: D.day!.zone, tot: score.tot, g: score.g } : undefined,
      stars: score ? score.st.map(x => ({ t: x.q.txt, ok: x.ok })) : D.stars()
    }
    if (this.draftPoints) r.draft = { key: this.draftKey, points: this.draftPoints }
    this.unposted?.forEach(a => { r.points -= a.points; r.bits -= a.bits })
    this.mode = 'done'; this.inp.enabled = false; this.helm?.hideRoute()
    let posted = false
    if (!this.trial && !this.auto && !this.readOnly) {
      try { localStorage.setItem(PENDING + r.id, JSON.stringify(r)); posted = true } catch { /* 仍嘗試直接結算 */ }
    }
    const queue = (): Promise<void> | void => this.locked(() => {
      if (this.finishing !== r) return
      if (this.held || this.suspended) { this.then = queue; return }
      try { this.refreshSave() } catch { /* 儲存空間不可用時仍能結算 */ }
      // 另一頁可能已連同途中收入一起補發，不能再把本頁差額加回去。
      let consumed = !!this.s.paid?.includes(r.id)
      if (posted && !consumed) {
        try { consumed = localStorage.getItem(PENDING + r.id) === null } catch { consumed = true }
      }
      if (consumed) {
        const saved = this.baseline()
        this.s.pts = saved.pts; this.s.bits = saved.bits
      }
      this.finishing = null
      this.settle(r, consumed)
    })
    return queue()
  }
  private settle(r: Receipt, consumed: boolean) {
    const S = this.s, { m, stars, day } = r, D = this.dv
    this.hud.hint(''); this.hud.show(false); this.hud.finder(false, 0, 0, 0, '')
    D.hush(); this.snd.play('upgrade'); this.endT = 0; S.ck = ''; S.rs = null; this.failN[m] = 0
    const { gain, rec, fast, first } = consumed
      ? S.payouts?.[r.id] ?? { gain: 0, rec: false, fast: false, first: false }
      : award(S, r)
    if(consumed && !day && S.paid?.includes(r.id))improve(S,r)
    if(consumed){
      if(S.payouts?.[r.id]?.unseen)delete S.payouts[r.id].unseen
      this.writeSave()
    }
    if (!consumed) {
      if (this.writeSave()) {
        try { localStorage.removeItem(PENDING + r.id) } catch { /* 重開時核對已入帳的識別碼 */ }
      } else if (!this.trial && !this.auto) {
        (this.unposted ??= new Map()).set(r.id, { points: r.points + gain, bits: r.bits })
      }
    }
    const cb = {
      again: () => this.dive(m), ok: () => this.dock(),
      home: () => { this.dock(); this.toTitle() },
      next: day ? undefined : () => {
        if(m===17 && this.open(18))return this.dive(18)
        this.depart()
      }
    }, pts = gain + this.earned
    if (day) {
      const t = daily(dayKey(addDay(1)), S.ups.hull, (k) => !!S.fin[k])
      D.base.set(S.base, S.days, S.relics)
      this.hud.result({ title: ZONES[D.day!.zone].zh, sub: String(day.tot) + (rec ? '　新紀錄' : ''), grade: day.g, stars, pts, next: '明天　' + ZONES[t.zone].zh }, cb)
    } else {
      const time = Math.floor(r.time / 60) + ':' + String(Math.floor(r.time % 60)).padStart(2, '0')
      this.hud.result({ title: MISSIONS[m].name, sub: time + (fast && !first ? '　新紀錄' : ''), stars, pts, next: this.helm ? '下一站　'+this.nextName() : '' }, cb)
    }
    this.hud.ready(this.dockState(m).big.pic)
  }

  // ───────── 按鍵 ─────────
  press(a: Act) {
    if (this.held || this.suspended || this.dv?.pz.on) return
    if (a === 'map') { if (this.tut === 2 && !this.mapOn) return; if (this.mode !== 'dive' || (this.paused && !this.mapOn)) return; if (!this.mapOn) { this.learn('map'); this.prA = a } this.chart(!this.mapOn); return } if (this.mapOn) { this.chart(false); return }
    if (a === 'pause') { if (this.mode === 'dive') this.pause(!this.paused); return } if (this.mode !== 'dive' || this.paused) return
    if(this.helm && a!=='cam')return this.helm.fire(true)
    if (this.salvage || this.floe || this.voyage) return
    const cipher = this.dv.c2?.cipher
    if (cipher && a !== 'cam') {
      if (a === 'lamp' || a === 'sonar') {
        if (cipher.cue && cipher.cue !== a) this.hud.wrongCode(a)
        cipher.reply(a)
      }
      return
    }
    if (a === 'cam') { this.prA = a; this.view = 1 - this.view; this.learn('cam'); this.snd.play('tap') }
    else if (a === 'lamp') { if (this.pw > 0) { this.prA = a; this.learn('lamp'); if (this.sub.lamp && this.mission === 1 && this.life.sharkMood > .45) this.learn('shark'); this.sub.lamp = !this.sub.lamp; if (this.sub.lamp) this.dv.c2?.cur?.interrupt?.('lamp'); this.snd.play('tap', 1, this.sub.lamp ? 1.2 : .9) } }
    else if (a === 'sonar') this.ping()
    else if (a === 'scan') { if (this.arm) { this.arm = null; this.pick = null; this.armCd = 1.2; this.snd.play('servo', .8, .8); return } if (this.scanning) return; /* 連按不會取消，轉開就會停 */ if (this.scanT) { this.scanning = true; this.autoS = false; this.missN = 0; this.snd.play('tap', 1, 1.3) } else { this.snd.play('tick', .6, .6); if (++this.missN > 2) { this.missN = 0; this.force = 5 } /* 前面沒有東西還一直按：示範怎麼開過去 */ } }
    else if (a === 'film') { if (this.btnFilm) { this.dv.toggleFilm(); if (this.dv.film.on) this.dv.c2?.cur?.interrupt?.('film') } }
    else if (a === 'use') { if (this.dv.use === 'wing') { this.dv.c2!.toggle() } }
    else if (a === 'arm') { if (!this.arm && this.pick && this.armCd <= 0) { if (this.pick.id.startsWith('c2')) { this.dv.collect(this.pick.id); this.pick = null } /* 放相機、撿瓷片：按一下就好 */ else this.enterArm() } }
  }
  sonarV = 58; sonarAt = V(); private soft = false; /** 今天的題目要拍影片：沒過第一關也給攝影 */ private get day2() { return this.mission === DAILY && !!this.dv.day?.goals.some(isFilm) } get btnFilm() { return this.mission !== 11 && !this.tut && (!!this.s.fin[0] || this.mission === 3 || this.day2) && !this.arm && !this.cl && !this.dv.bag.on }
  ping(manual = true) { if (this.sonarT < 2.2) return
    // 感測站供電只夠這次任務回傳，沒電時不能用來一般探測。
    const reply = manual && this.dv.c2?.cur?.signal?.()
    const rescue=this.cl==='grab' && this.clT>1.2
    if (this.pw <= 0 && !reply && !rescue) return
    if (manual) { this.prA = 'sonar'; this.learn('sonar') }
    this.sonarT = 0
    if (this.pw <= 0) { if(rescue)this.clGo('charge'); this.pulse(this.sub.pos); this.snd.play('ping', .9); return }
    this.sonarR = 0; this.sonarV = 58; this.soft = false; this.sonarAt.copy(this.sub.pos); U.uSonar.value.set(this.sub.pos.x, this.sub.pos.y, this.sub.pos.z, 0); if (manual) this.pw = Math.max(this.cl === 'grab' ? .5 : 0, this.pw - 2.2 / this.cap); this.noise = 1; this.snd.play('ping', .9); this.contacts.clear(); if (this.cl === 'grab' && this.clT > 1.2) this.clGo('charge') }
  private enterArm() { const p = this.pick!, s = this.sub; const loc = V(.30, -.72, -2.18), dx = p.p.x - s.pos.x, dz = p.p.z - s.pos.z, yaw = Math.hypot(dx, dz) > .9 ? s.yaw + Math.atan2(Math.sin(Math.atan2(-dx, -dz) - s.yaw), Math.cos(Math.atan2(-dx, -dz) - s.yaw)) : s.yaw; const hold = p.p.clone().sub(loc.clone().applyAxisAngle(V(0, 1, 0), yaw)); hold.y = Math.max(hold.y, height(hold.x, hold.z) + 1.6); this.arm = { t: p.p.clone(), id: p.id, prog: 0, hold, yaw, loc }; s.ty = yaw; s.tp = 0; s.armGoal.set(.05, -.55, -1.9); this.snd.play('servo', 1); this.inp.held.delete('arm') }

  // ───────── 主迴圈 ─────────
  pace!: Pace; private frameN = 0
  private wall = 0
  loop(t = performance.now()) {
    if(this.suspended)return
    const P = this.pace; this.clock(); if(this.rush&&this.curtain){P.skip(t);return}  if (this.launch) { P.skip(t); return } if ((document.hidden || this.held) && !this.auto) { P.skip(t); return } if (!P.due(t,this.mode==='title')) return; const raw = P.raw; let dt = Math.min(.05, raw / 1000)
    this.stats.ms = lerp(this.stats.ms, raw, .05); if (!this.auto && !this.paused && this.mode !== 'load' && this.mode !== 'title' && !this.wake && P.tune()) this.setLod(P.lod); if (P.scale !== this.shown0) this.setScale(P.scale)
    if (this.paused && !this.auto) { if (this.still > 0) { this.still--; if (!this.dv.pz.on) this.render() } if (this.wake) { const w = this.wake; this.wake = null; w() } return } /* 暫停：不模擬也不重畫，畫面停在原地 */
    // 不透明的下一站照片下沒有物理或鏡頭要推進，仍讓分批載入工作繼續。
    if (this.mode === 'dock' && this.tab === 'go' && !this.auto) {
      if (this.wake) { const w = this.wake; this.wake = null; w() }
      return
    }
    if (this.paused) dt = 0; this.wall = Math.min(.2, raw / 1000); for (let i = 0; i < this.speed; i++) this.tick(dt); this.wall = 0; if ((this.mode !== 'dock' || this.tab !== 'go') && !this.dv?.pz.on && !(this.rush && this.mode !== 'dive' && ++this.wn % 3)) this.render() /* 有人在等的時候首頁少畫一點，把力氣留給準備工作 */ /* 大照片蓋滿整個畫面、或正在拼瓷盤時，後面不用畫 */; if (this.wake && (this.mode !== 'dive' || ++this.wn % 10 === 0)) { const w = this.wake; this.wake = null; w() }
  }
  private wn = 0; private shown0 = 1; private pr = 1
  /** 解析度比例：有後製時只改場景畫多大，不動畫布；最低畫質檔沒有後製，才一階一階改畫布 */
  private setScale(k: number) { this.shown0 = k; if (this.post) this.post.scale = k; else { const q = Math.round(k * 10) / 10; if (q !== this.prK) { this.prK = q; this.resize() } } this.px = this.pr * (this.post ? k : 1) * VP.h / 720 }
  /** 細節檔：珊瑚密度、浮游粒子、陰影更新頻率。都不需要重編著色器 */
  lod = 0; private shN = 0
  setLod(k: number) { this.lod = k; Scatter.k = [1, .8, .5][k]; this.ocean.snow.geometry.setDrawRange(0, Math.round(this.ocean.snow.geometry.attributes.position.count * [1, .75, .45][k])); for (const s of this.flora.sets) s.reset() }
  /** 省電開關：馬上生效 */
  eco(on: boolean) { this.snd.play('tap', 1, on ? .8 : 1.2); this.s.eco = on; this.save(); this.pace.setEco(on); this.setLod(this.pace.lod) }
  private flow(p: V3, o: V3) { const t = this.t; o.set(noise2(p.z * .02, t * .05) * .5, noise2(p.x * .02 + 9, t * .05) * .12, noise2(p.x * .02, t * .05 + 4) * .4); const w = 1 - smooth(18, 50, Math.hypot(p.x - WRECK.x, p.z - WRECK.z)); o.x += w * .55 * (1 + .5 * Math.sin(t * .3)); const s = smooth(-190, -230, p.y) * (1 - smooth(-440, -500, p.y)); o.y += s * .7 * Math.sin(t * .21 + p.y * .02); o.z -= s * .4; if (p.x > 500) { o.multiplyScalar(.6); return o } if (Math.abs(p.x) > 125) o.x -= Math.sign(p.x) * (Math.abs(p.x) - 125) * .22; if (p.z > 44) o.z -= (p.z - 44) * .4; if (p.z < -600) o.z += (-600 - p.z) * .2; const near = this.flora.chimneys[0]; const v = Math.hypot(p.x - near.p.x, p.z - near.p.z); if (p.y < near.p.y + 22 && v < 6) o.y += (1 - v / 6) * 2.2 * this.flora.ventU.uPow.value; if (this.mode === 'dive') this.dv.flow(p, o); return o }
  private cineOn = false; private cineH = V(); private fl = V(); private nq = V(); private fq = V(); /** 每格重用的暫存，遊玩中不再配置新物件 */ private k1 = V(); private k2 = V(); private k3 = V(); private k4 = V(); private k5 = V(); private k6 = V(); private k7 = V(); private cd = V(); private home = V()
  private ct = { surge: 0, sway: 0, dyaw: 0, dpitch: 0, heave: 0 }; private sk = { thrust: 1, free: true, ballast: 1, hold: null as V3 | null, wing: 0, tan: null as V3 | null, tk: 0 }; private hitF = (v: number, p: V3) => this.hit(v, p)
  private _cx: Ctx | null = null
  private get cx(): Ctx { const s = this.sub; return (this._cx ??= { busy: false, yaw: 0, sub: s.pos, subV: s.vel, lamp: false, noise: 0, cam: this.cam.position, dir: this.cd, t: 0, sound: (n, p, v) => this.snd.at(n, p, this.cam, v), bump: (d, dmg) => { if (this.mode !== 'dive' || this.salvage || this.floe || this.voyage) return; this.dv.sharkHit = true; this.dv.say('m1c'); s.vel.addScaledVector(d, 5); s.yv += (Math.random() - .5) * 1.6; this.damage(dmg, 'crash'); this.shake = 1; this.snd.play('hit', 1); this.fx.bubbles(s.pos, 24, 1.2); if(!this.helm)this.hud.toast('關燈！', true) } }) }
  private fdt = 0; private fade = (v: number, T: Target) => { if (v - this.fdt <= 0) this.contacts.delete(T); else this.contacts.set(T, v - this.fdt) }
  skipOpening(){
    this.moon?.skipIntro()
    const f=this.fall
    if(f){
      this.sub.pos.set(f.x+(f.dx??0)*(1-smooth(0,1,f.t)),f.y1,f.z+(f.dz??0)*(1-smooth(0,1,f.t)))
      this.sub.vel.setScalar(0)
      this.fall=null
    }
    this.snapCam=true
  }
  get descending(){return !!this.fall}
  get requestPing(){return this.mission===0 && this.askS && !this.sonarShown}
  destination(){return this.pickGoal()}
  clearance(q:V3){
    let gap=this.solid(q)
    for(const c of this.sub.posts){
      const y=q.y-c.p.y
      if(y>=-2 && y<c.h+1)gap=Math.min(gap,Math.hypot(q.x-c.p.x,q.z-c.p.z)-c.r*lerp(1.35,.45,clamp(y/c.h)))
    }
    return gap
  }
  transmit(manual:boolean){
    if(this.mission===0){this.sonarShown=true;this.gN=3}
    if(this.mission===10&&!manual)this.dv.c2?.cur?.signal?.(false)
    this.ping(manual)
    if(!manual && this.cl==='grab')this.clGo('charge')
  }
  capture(t:Target, manual:boolean, film:boolean){
    this.scanT=t
    if(film && !manual && this.mission===3 && t.id==='whaleshark'){
      this.dv.skipFilm()
      return
    }
    if(film){
      const stars=manual ? (this.sub.pos.distanceTo(t.pos)<SPECIES[t.id].range*.85*(1+.15*(this.s.base.obs??0))?3:2) : this.mission===DAILY?2:1
      this.dv.shots[t.id]=Math.max(stars,this.dv.shots[t.id]??0)
      if(manual)this.s.photo[t.id]=Math.max(stars,this.s.photo[t.id]??0)
    }
    this.record(t.id,manual)
    this.gN=3
    if(manual){
      if(this.mission===0 && this.helm.moved)this.s.tut=true
      this.learn(film?'film':'scan')
    }
  }
  grasp(id:string,manual:boolean){
    this.pick=null
    this.snd.play('servo');this.collect(id)
    if(manual && (this.s.lab.arm??0)<2)this.learn('arm')
    else if(this.mission<=4)this.save()
    this.gN=3
  }
  tick(dt: number) {
    const elapsed=dt
    if(this.mode==='dive' && this.helm){
      if(this.helm.freeze){this.helm.thaw(dt);return}
      if(this.helm.slow)dt*=.55
    }
    const rd = dt; if (this.shot) { this.shotTick(dt); if (this.shot) dt *= .07 } else if (this.hud.fly && (this.flyT += dt) > 2.4) this.hud.fly = ''
    this.t += dt; this.hallTick(rd); const s = this.sub, dive = this.mode === 'dive', c = this.inp.read(dt), flow = this.flow(s.pos, this.fl); U.uFlow.value.copy(flow); const m = toMeters(Math.max(0, -s.pos.y)); let hold: V3 | null = null
    if (dive && !this.salvage && !this.floe && !this.voyage) this.systems(dt, m, c)
    if(dive && this.mode!=='dive')return
    s.drive=null
    if (dive) this.helm?.update(elapsed,c)
    if(dive && this.helm && !this.helm.opening && !this.fall)this.afterStart()
    if(dive && this.mode!=='dive')return
    const grabbed = this.cl === 'grab' || this.cl === 'charge'; let surge = dive ? c.surge : 0, heave = dive ? this.inp.lever : 0; const sens = 2.6 / Math.min(VP.w, 900) * (this.scanning ? .7 : 1); let dyaw = -c.dx * sens, dpitch = -c.dy * sens * .8
    if (this.arm) { hold = this.arm.hold; surge = 0; heave = 0; dyaw = dpitch = 0; s.ty = this.arm.yaw; s.tp = damp(s.tp, 0, 3, dt); this.armTick(dt, c) } else if (dive) { s.armGoal.copy(STOW); if (this.hbT <= 0) s.grab = damp(s.grab, 0, 3, dt) }
    const cine = dive ? this.dv.c2?.cine : null; if (cine && !this.cineOn) this.inp.skip = false; this.cineOn = !!cine; this.hud.cine(!!cine); this.hud.tow(!!this.dv.c2?.tow && dive); if (cine) { surge = heave = dyaw = dpitch = 0; hold = this.cineH } else this.cineH.copy(s.pos); if (this.dropped) heave = 1; if (this.pw <= 0 && this.mission !== 10) surge = 0; if (grabbed) { hold = null; surge *= .15; heave *= .1 } if (!dive) { surge = heave = dyaw = dpitch = 0; if (this.mode === 'fail') heave = -.5 }
    if (dive && this.dv.c2?.cipher) {
      surge = heave = dyaw = dpitch = c.sway = 0
      hold = this.dv.c2.cipher.anchor
    }
    if (this.fall) { heave = 0; if (this.fall.t < .4) surge = 0 /* 還沒沉到底就能開始開 */ } s.powerK = this.pw <= 0 ? 0 : this.pw < 8 / this.cap ? .15 : 1; s.motorK = !s.powerK && this.mission === 10 ? .34 : s.powerK; const hurt = this.cl ? .7 : 1
    if (this.mode==='done' && (this.voyage||this.floe||this.salvage)) {
      s.anim(0) // 結尾保留最後一格的位置，不再套用一般潛艇物理。
    } else if (dive && this.voyage) {
      this.voyage.tick(dt,c.surge,c.sway)
      if (this.mode !== 'dive') return
      this.helm.refreshRig()
      s.anim(dt)
    } else if (dive && this.floe) {
      this.floe.tick(dt,c.surge,this.helm ? c.sway : this.inp.sway || c.sway)
      if (this.mode !== 'dive') return
      this.helm?.refreshRig()
      s.anim(dt,11)
    } else if (dive && this.salvage) {
      this.salvage.tick(dt)
      if (this.mode !== 'dive') return
      this.helm?.refreshRig()
      s.anim(dt, this.salvage.lightRange)
    } else if (dt > 0) { const C = this.ct, K = this.sk; C.surge = surge; C.sway = dive && !this.arm && !cine ? c.sway : 0; C.dyaw = dyaw; C.dpitch = dpitch; C.heave = heave; K.thrust = THR[this.s.ups.thruster] * hurt * (this.pw > 0 ? 1 : .34); K.free = (this.pw > 0 || this.mission !== 2) && !this.arm; K.ballast = this.dropped ? 1.55 : 1; K.hold = hold; { const Q = this.dv.c2; K.wing = Q?.wings.k ?? 0; K.tk = Q?.tk ?? 0; K.tan = Q?.st ? Q.st.T[Q.st.i] : null; if (Q?.tow) { Q.ax = C.sway; Q.ay = C.surge; C.sway = C.surge = C.heave = 0 } } s.step(dt, C, flow, K, this.hitF) } else s.anim(0); if (this.fall && Math.hypot(s.pos.x - this.fall.x, s.pos.y - this.fall.y, s.pos.z - this.fall.z) > 5) this.fall = null; /* 被移到別處就不再接管 */ if (this.fall && dt > 0) { const F = this.fall, e0 = smooth(0, 1, F.t); F.t += Math.max(dt, this.wall) / F.T; /* 慢手機也照真實時間沉，不會拖成七八秒 */ const e = smooth(0, 1, F.t); if (F.dx || F.dz) { const X = (F.dx ?? 0) * (e - e0), Z = (F.dz ?? 0) * (e - e0); s.pos.x += X; s.pos.z += Z; this.camP.x += X; this.camP.z += Z } const y = lerp(F.y0, F.y1, e), d = y - s.pos.y; s.pos.y = F.y = y; F.x = s.pos.x; F.z = s.pos.z; this.camP.y += d; s.vel.y = F.t < 1 ? clamp(d / dt, -9, 0) : -1.2; if (F.t < .4) s.vel.x = s.vel.z = 0; if (Math.random() < dt * 40) this.fx.bubbles(this.fq.copy(s.pos).addScaledVector(s.fwd, 1.5 + Math.random() * 3), 5, 1.6, .06); if (F.t >= 1 || !dive) this.fall = null } U.uSubP.value.copy(s.pos)
    if (dive && dt > 0 && !this.inp.lh && !this.inp.keys.has('KeyV') && !this.auto && this.inp.lever < 0 && s.gap < 1.3 && !this.cl && this.tut !== 1 /* 正在教他自己推回來 */) this.inp.setLever(this.inp.lever > -.04 ? 0 : damp(this.inp.lever, 0, 3.2, dt))   // 到底了：浮沉桿自己回到中間，停在海床上方
    if (grabbed) { s.vel.multiplyScalar(Math.exp(-dt * 1.6)); s.vel.y = damp(s.vel.y, -.5, 2, dt); s.roll += Math.sin(this.t * 3.1) * .012; s.pitch += Math.sin(this.t * 2.3) * .006 }
    // 燈：前方多近有東西、要不要追蹤目標
    if (this.voyage) this.nrI=0 // 燈距、曝光和追蹤點由引路光斑設定。
    else if (!s.lamp && s.now < .01 && !s.emerg && !this.arm) this.nrI = 0 /* 燈沒開就不用找 */; else { if (this.nrI-- <= 0) { /* 前方障礙三格找一次：亮度本來就是慢慢變的，看不出差別 */ this.nrI = 2; let nr = this.arm ? 3.4 : 99; const q = this.nq, L2 = this.dv.c2?.cur; for (const d of NEAR) { q.copy(s.pos).addScaledVector(s.fwd, d); q.y += .4 - d * .10; let h = q.y < height(q.x, q.z); for (const b of s.boxes) { if (h) break; if (s.outside(b, q, 1.05)) continue; const l = this.sv.copy(q).applyMatrix4(b.inv); h = Math.abs(l.x) < b.h.x + .6 && Math.abs(l.y) < b.h.y + .6 && Math.abs(l.z) < b.h.z + .6 } for (const c of s.posts) if (!h && q.y > c.p.y && q.y < c.p.y + c.h && Math.hypot(q.x - c.p.x, q.z - c.p.z) < c.r + .9) h = true; if (!h && L2) for (const f of L2.solids) if (f(q) < .5 + d * .36) h = true /* 光錐碰得到的肋骨、艙壁 */; if (h) { nr = d; break } } for (const T of this.life.targets) { if (!T.on) continue; q.subVectors(T.pos, s.pos); const l = q.length(); if (l - T.r < nr && l - T.r < 13 && q.dot(s.fwd) > l * .8) nr = Math.max(1.2, (l - T.r) * .72) } for (const c of s.posts) { const x = c.p.x - s.pos.x, z = c.p.z - s.pos.z, l = Math.hypot(x, z), e = l - c.r; if (e < nr && e < 13 && s.pos.y > c.p.y - 2 && s.pos.y < c.p.y + c.h + 1.5 && x * s.fwd.x + z * s.fwd.z > l * .55) nr = Math.max(1.2, e * .8) } this.nrV = nr } const nr = this.nrV; s.expo = this.dv.film.on ? .5 : this.arm ? lerp(.3, 1, smooth(60, 190, toMeters(-s.pos.y))) : lerp(.1, 1, smooth(14, 52, toMeters(-s.pos.y))); /* 淺處陽光本來就亮，燈自動收小 */ s.near = this.arm ? Math.max(2.4, this.arm.t.distanceTo(s.pos) - .2) : this.focus ? Math.min(nr, Math.max(2.4, Math.min(this.focus.distanceTo(s.pos), this.life.squid.o.position.distanceTo(s.pos)) - 2.2)) : nr }
    const L0 = this.life, war = this.cl === 'fight' || this.cl === 'charge'; this.focus = this.cl === 'grab' ? L0.squid.o.position : war || (this.cl === 'escape' && s.pos.y < -270) ? (this.fq.lerp(L0.whale.o.position, 1 - Math.exp(-dt * 4))) : null; if (!war && this.cl !== 'escape') this.fq.copy(s.pos).addScaledVector(s.fwd, 20); s.track = this.ride?.target ?? this.moon?.light ?? this.focus; if (dive && this.mission === 1 && this.step < 2 && !this.fall && !this.focus && this.sweepT < 6) { /* 剛到沉船：探照燈自己從船橋掃到船名 */ this.sweepT += dt; s.track = this.swp.copy(WLIT.uWp.value[1]).add(T3(6, 8, 4)).lerp(this.wreck.name, smooth(.6, 4.6, this.sweepT)) } s.emerg = !!this.cl
    // 生物
    const ctx = this.cx; ctx.busy = !!this.voyage || !!this.arm || !!this.salvage || !!this.floe; ctx.yaw = s.yaw; ctx.lamp = s.lamp && this.pw > 0; ctx.noise = this.noise; ctx.t = this.t; this.noise = Math.max(0, this.noise - dt * .5)
    this.sonarT += dt
    const fish=dive && !this.shot && this.helm?.fish
    if(fish)focus.value.set(fish.pos.x,fish.pos.y,fish.pos.z,Math.max(2,fish.r*1.75)**2)
    else focus.value.w=0
    if (this.voyage) { if (dive) this.dv.time+=dt }
    else if (dt > 0) { this.life.update(dt, ctx); this.dv.tick(dt, ctx); if (dive) this.climax(dt); this.teaseTick(dt) }
    if (!this.voyage) this.dv.visible(this.cam.position, this.mode === 'dock' && this.tab === 'base')
    this.flash = Math.max(0, this.flash - dt * 2.4); this.fx.update(dt, this.px); this.trail(dt); this.halo.px.value = this.px; { /* 熱泉的橘光：遠遠一點，越靠近越大、越低 */ const c = this.cam.position, v = this.gq.set(VENT.x, VENT.floor, VENT.z), l = c.distanceTo(v), k = smooth(165, 45, l); this.halo.glow.value = lerp(.25, 1.5, k) * this.flora.ventU.uPow.value; const h = Math.hypot(v.x - c.x, v.z - c.z); v.y = lerp(VENT.floor + 9, clamp(c.y - h * .16 - 3, VENT.floor + 9, VENT.floor + 80), smooth(22, 55, h)) /* 煙柱映出來的光，保持在前方看得到的高度 */; if (l < 200) this.halo.put(2, v); this.life.flyby = dive && this.mission === 2 && !this.step && !this.cl && !this.fall && l > 48 } this.halo.pts.visible = this.cam.position.x > 500 || this.cam.position.y < -90
    // 沉船與紀錄器
    const ws = this.wreck.group; ws.visible = this.cam.position.distanceTo(WRECKP) < 130; if ((ws.visible || (dive && this.mission === 1)) && !this.got.has('vdr')) { const b = (this.t % 1.6) < .08; (this.wreck.strobe.material as THREE.MeshBasicMaterial).color.setScalar(b ? 22 : .05); if (dive && this.mission === 1) { const d = s.pos.distanceTo(this.wreck.vdrPos); this.hitT -= dt; if (d < 45 && this.hitT < 0) { this.hitT = clamp(d / 22, .22, 2); this.snd.play('beep', clamp(1.3 - d / 45, .15, 1)) } } }
    if (this.carry) this.carryTick(dt)
    // 補給船隨浪起伏
    const sp = this.ship.position; this.ship.visible = this.cam.position.distanceToSquared(sp) < 160 * 160; if (this.ship.visible) { sp.y = waveH(sp.x, sp.z, U.uTime.value) * .45 + .1; this.ship.rotation.set(waveH(sp.x, sp.z - 12, U.uTime.value) * .022, 0, waveH(sp.x + 7, sp.z, U.uTime.value) * .045) }
    if (this.salvage?.h.finale && this.ship.visible) this.ship.rotation.z += this.salvage.wake
    // 聲納波
    if (this.sonarR >= 0) { this.sonarR += dt * this.sonarV; U.uSonar.value.w = this.sonarR; U.uSonarK.value = this.soft ? .55 * (1 - smooth(4, 26, this.sonarR)) : 1 - smooth(120, 260, this.sonarR); if (this.soft && this.sonarR > 26) { this.sonarR = -1; U.uSonarK.value = 0 } if (dive && !this.soft) for (const T of this.life.targets) if (T.on && !this.contacts.has(T) && s.pos.distanceTo(T.pos) < Math.min(this.sonarR, 115 * (1 + .2 * (this.s.base.mast ?? 0)))) this.contacts.set(T, 11); if (this.sonarR > 260) { this.sonarR = -1; U.uSonarK.value = 0 } } if (this.contacts.size) { this.fdt = dt; this.contacts.forEach(this.fade) }
    const cut = this.snapCam; this.camera(rd); const iceV = this.dv.ice.group.visible, wh = this.cam.position.y - waveH(this.cam.position.x, this.cam.position.z, U.uTime.value), above = !iceV && wh > 0, dip = above && wh < .16 /* 鏡頭快碰到水面：水線以下已經看得到海底 */; if (above !== this.wasAbove) { this.wasAbove = above; this.wet = 1; if (this.mode !== 'title' || this.t > 1) this.snd.play('splash', .7); if (!above && dive && dt > 0) { /* 穿過水面：鏡頭前湧上一片氣泡 */ const f = this.cam.getWorldDirection(this.fq); for (let i = 0; i < 5; i++) this.fx.bubbles(this.gq.copy(this.cam.position).addScaledVector(f, 1.3 + i * .9).add(T3((Math.random() - .5) * i, -.7 - i * .25, 0)), 22, 1 + i * .5, .035 + i * .012) } } this.wet = Math.max(0, this.wet - dt * 1.1); this.line.update(dt, this.cam, -wh, U.uAmb.value, !iceV && dive)
    const floraCut = cut || !this.flora.group.visible
    // 鏡頭仍在水上時先分批排好附近植被。首次看見海底時只補齊尚未就位的組別。
    if (above && !dip && this.fall) this.flora.update(dt, this.cam.position, this.cam.getWorldDirection(this.cd), s.pos, false)
    this.ship.visible = !this.voyage && !this.floe && this.ship.visible && !(iceV && this.dv.ice.closed); const L = this.ocean.update(dt, this.cam, this.mode === 'dock' && this.tab === 'base' ? this.dv.base.lamp : s.pos, this.px);
    if(this.ride && !above){
      const depth=smooth(48,150,-this.cam.position.y)
      U.uAmb.value.g+=depth*.028;U.uAmb.value.b+=depth*.062
    }
    if(this.floe && !above){
      // 仰視時冰層遮住直射光，避免一般海面散射在裂隙上再次疊亮。
      U.uAmb.value.multiplyScalar(this.floe.h.cutting?.24:.62)
      U.uShaft.value*=.23
    }
    // 深景只補散射和環境反射。保留真正的探照燈狀態，關燈時仍看得到船身和岩壁。
    const deep = dive && (this.mission===7 || this.mission===9) ? smooth(72,145,-this.cam.position.y) : 0
    if (deep) {
      const shelf=this.mission===7, tow=!!this.dv.c2?.tow
      if(!tow){
        U.uAbs.value.x*=.72
        const snow=this.ocean.snow?.material as THREE.ShaderMaterial
        if(snow?.uniforms?.uPx)snow.uniforms.uPx.value*=1.55
      }
      U.uAmb.value.r+=deep*(shelf?.021:tow?.002:.009)
      U.uAmb.value.g+=deep*(shelf?.047:tow?.021:.024)
      U.uAmb.value.b+=deep*(shelf?.047:tow?.036:.042)
    }
    this.fill = damp(this.fill, deep ? deep*(this.mission===7?.19:.27) : this.ride && !above ? .78 : this.floe && !above ? .22 : this.salvage && !above ? .48 : this.cl && this.cl !== 'erupt' && !above ? .13 : 0, 1.2, dt || .001); this.scene.environmentIntensity = Math.max(this.scene.environmentIntensity, this.fill); const far = this.sonarR >= 0 ? 150 : this.cam.position.y > -90 ? 125 : 82; this.terrain.group.visible = this.flora.group.visible = !this.voyage && (!above || dip); if (this.terrain.group.visible) { const cd = this.cam.getWorldDirection(this.cd); const instant = cut && !this.fall && this.mission !== 11 && !this.salvage; this.terrain.update(this.cam.position, far, instant); this.flora.update(dt, this.cam.position, cd, s.pos, s.lamp && this.pw > 0, floraCut) }
    const u = -this.cam.position.y, dark = 1 - smooth(.0, .32, L); s.setView(this.cockpit, dark, !!this.arm); const deepX = u < 60 ? lerp(1.85, 1.95, u / 60) : u < 150 ? lerp(1.95, 2.7, (u - 60) / 90) : u < 260 ? lerp(2.7, 2.1, (u - 150) / 110) : 2.1; { const e = this.ocean.env.k, lift = e < .3 ? 1.9 : e < .8 ? 1.22 : 1; const eT = this.ride ? (above ? .54 : 1.62) : this.moon ? (above ? 1.08 : 1.76) : this.floe ? (above?.65:this.floe.h.cutting?1.24:1.65) : this.salvage ? (above ? lerp(.52,.89,smooth(2.1,2.7,this.salvage.h.finale)) : deepX * (1 + this.fill * 1.35) * lift) : above ? (e < .3 ? 1.5 : .66) : deepX * (1 + this.fill * 3) * lift; this.expo = cut || (this.salvage && above) ? eT : damp(this.expo, eT, 2.2 /* 換場那一格直接到位，從深海重來時天空不會白成一片 */, dt || .001) }; void KD
    s.crack.value = this.hp < 72 ? clamp((78 - this.hp) / 78, .1, 1) : 0
    if (++this.sfN % 5 === 0) { /* 音訊參數一秒改十二次就夠平順 */ if (!above && this.mode !== 'title') this.snd.frame(s.thrust, s.bal, m, above, s.powerK); else this.snd.frame(0, 0, 0, above, 0); this.music(m, above) }
    if(dive && this.helm){
      if(this.mode!=='dive')return
      this.helm.paint(rd)
      if(this.stN++%9===0)this.hud.gauges(m,this.rating,this.o2/100,this.pw/100,this.hp/100)
    } else if (dive && (this.salvage || this.floe)) {
      const q = this.pv.copy(this.objs[0].p).project(this.cam)
      ;(this.floe ?? this.salvage!).marker((.5 + q.x*.5)*VP.w,(.5 - q.y*.5)*VP.h)
      if (this.stN++ % 6 === 0) {
        this.hud.gauges(m,this.rating,1,1,1)
        this.map.drawMini(this.mapView(),dt*6)
      }
    } else if (dive) this.ui(dt, m); if (this.mode === 'end') this.ending(dt)
  }
  private sfN = 0; private stN = 0
  private music(m: number, above: boolean) { if(!this.extras && this.mode!=='dock')return; let k: Track = this.mode === 'dock' || this.mode === 'title' ? 'm_home' : this.floe || this.dv.ice.group.visible ? 'm_ice' : m < 75 || above ? 'm_reef' : m < 520 ? 'm_twilight' : 'm_abyss'; if (this.mode === 'dive') { if (m > 60 && this.dv.c2?.cur?.song) k = this.dv.c2.cur.song; if (this.cl && this.cl !== 'escape') k = this.cl === 'erupt' || this.cl === 'rise' ? 'm_abyss' : 'm_climax'; if (this.dv.c2?.tow || (this.salvage?.h.section && m < 70)) k = 'm_climax'; if (this.cl === 'escape') k = m > 420 ? 'm_climax' : m > 40 ? 'm_twilight' : 'm_reef' } if (k !== this.track) { this.track = k; this.snd.music(k) } }
  private hit(v: number, p: V3) { if (this.mode !== 'dive') return; if (this.dv.c2) this.dv.c2.hits++; if (this.hbT > .01 && v < 3) return; this.snd.play('hit', clamp(v / 7, .2, 1)); this.shake = Math.max(this.shake, clamp(v / 8, .15, .9)); this.fx.silt(p, 10); this.fx.bubbles(p, 8, .5); if (v > 3) this.damage((v - 3) * (this.mission === 0 && !this.s.fin[0] ? 1.4 : this.dv.c2?.tow ? .5 : (this.dv.c2?.tk ?? 0) > .2 ? 1.6 : 4.2), 'crash') /* 第一趟撞到只受小傷 */ }
  damage(d: number, why: string) { this.hp -= d; if (d > 5) this.snd.play('crack', .5); if (this.hp <= 0) { this.hp = 0; this.fail(why) } }
  private systems(dt: number, m: number, c: { surge: number; sway: number }) {
    const s = this.sub, top = s.pos.y > -2.2; this.o2 -= dt * 100 / 520 / (1 + .08 * (this.s.base.hab ?? 0)) * (this.hp < 40 ? 1.5 : 1) * (top ? 0 : 1); if (top && this.o2 < 100) this.o2 = Math.min(100, this.o2 + dt * 6); if (this.o2 <= 0) { this.o2 = 0; return this.fail('o2') }
    if (this.pw > 0) { const k = .045 + .15 * Math.abs(c.surge) * (1 - .62 * (this.dv.c2?.wings.k ?? 0)) + .06 * Math.abs(c.sway) + (s.lamp ? .075 : 0) + (this.scanning ? .3 : 0) + (this.arm ? .1 : 0); this.pw = Math.max(0, this.pw - k * dt / this.cap); if (this.pw === 0) { this.snd.play('powerdown', 1); this.hud.toast('沒電了', true) } }
    const f = m / this.rating; this.creakT -= dt * (f > 1 ? 2.5 : 1); if (f > .8 && this.creakT < 0) { this.creakT = lerp(9, 3.2, smooth(.8, 1.1, f)) * (.7 + Math.random() * .6); this.snd.play('creak' + (1 + Math.floor(Math.random() * 3)), clamp((f - .7) * 1.5, .25, .8), .9 + Math.random() * .2); this.shake = Math.max(this.shake, .14 * f) }
    if (f > 1) { this.hp -= dt * (.9 + (f - 1) * 26); this.almT -= dt; if (this.almT < 0) { this.almT = 1.1; this.snd.play('alarm', .8) } if (Math.random() < dt * .8) { this.snd.play('crack', .6); this.shake = .3 } if (this.hp <= 0) { this.hp = 0; return this.fail('hull') } }
    this.hud.danger(clamp(Math.max((f - 1) * 6, (30 - this.hp) / 40, (12 - this.o2) / 14)) * (.6 + .4 * Math.sin(this.t * 5))); this.sinceProg += dt; if (!this.helm && this.mission !== 11) this.scanTick(dt); this.goals(dt)
    if(this.helm)return
     if (this.mode !== 'dive' || this.paused) return
    if (this.pick && !this.arm && !this.dv.film.on && !this.rep.length && !this.dv.c2?.cine) {
      if (this.pick.id !== this.pickId) { this.pickId = this.pick.id; this.tries.pick = 0 }
      if (this.stuck('pick', dt)) { this.tries.pick = 0; this.press('arm') }
    }
    if (!this.dv.c2?.cipher) this.tutorial(dt)
  }
  /** 記進圖鑑並給點數 */
  /** 近到不用掃描也算看過 */ see(id: SpeciesId) { if (!this.got.has(id)) this.record(id) }
  private record(id: SpeciesId, manual=true) { const first = !this.s.seen[id], m3 = this.mission === 3 && !this.dv.shots[id] && (id !== 'whaleshark' || (!!this.s.fin[3] && !!this.s.lab.film)) /* 礁緣跟拍：按掃描也算拍到一星；想拿三星再用攝影 */, p = Math.round((first ? SPECIES[id].pts : SPECIES[id].pts * .4) * (1 + .1 * (this.s.base.nursery ?? 0))); if (id === this.dv.day?.rare && this.mission === DAILY) this.dv.rareSeen = true; if (id === 'atolla') this.dv.say('m2b'); if (m3) { this.dv.shots[id] = 1; if(manual)this.s.photo[id] = Math.max(1, this.s.photo[id] ?? 0) } this.got.add(id); this.sinceProg = 0; this.s.seen[id] = (this.s.seen[id] || 0) + 1; this.s.last = id; this.s.pts += p; this.earned += p; this.save(); this.scanning = false; this.scanP = 0; this.snd.play('scanok', 1); if ((first || m3) && !(this.mission === 3 && id === 'whaleshark' && !m3) && !this.cl && this.scanT?.id === id) { this.shot = { T: this.scanT, id, p, t: 0, done: false }; School.photo = this.scanT; this.hud.fly = id; this.flyT = 0 } else this.hud.species(id, p); this.sinceProg = 0 }
  /** 第一次遇到的生物：時間幾乎停住，牠轉過來看你，按一張照片飛進目標格 */
  private shot: { T: Target; id: SpeciesId; p: number; t: number; done: boolean } | null = null; private flyT = 0; private pcam = new THREE.PerspectiveCamera(40, 2, .08, 320)
  private shotTick(dt: number) {
    const q = this.shot!, s = this.sub; q.t += Math.max(dt, this.wall); const d = this.gq.subVectors(s.pos, q.T.pos); d.y *= .3; d.normalize().applyAxisAngle(UPV, .65); let w: Swimmer | null = null, b = q.T.r + 1.5; for (const z of Swimmer.all) { const l = z.o.position.distanceTo(q.T.pos); if (l < b) { b = l; w = z } } w?.face(d, 1 - Math.exp(-dt * 10))
    if (q.t > .85 || this.mode !== 'dive') { if (!q.done) { this.hud.fly = ''; this.hud.species(q.id, q.p) } this.shot = School.photo = null }
  }
  /** 在同一格裡從近處另畫一張給照片用，畫完馬上換回原本的鏡頭 */
  private shotTo(cv: HTMLCanvasElement) { const e = this.r.domElement, H = Math.min(e.height, e.width / 1.6); cv.getContext('2d')!.drawImage(e, (e.width - H * 1.6) / 2, (e.height - H) / 2, H * 1.6, H, 0, 0, 320, 200) }
  private snapshot() {
    const q = this.shot!, s = this.sub, c = this.pcam, e = this.r.domElement, cv = document.createElement('canvas'), S = [...this.life.schools, this.dv.more.peng, this.dv.more.ice].find((z) => z.target === q.T), T = S ? S.pick(s.pos) : q.T; q.done = true; cv.width = 320; cv.height = 200; const d = V().subVectors(s.hull.localToWorld(V(0, .42, -2.35)), T.pos), l = d.length(), n = Math.min(l, T.r * 2.4 + 1.2); d.y = clamp(d.y, -l * .06, l * .3); d.setLength(l) /* 平視，不要仰拍肚子 */; c.position.copy(T.pos).addScaledVector(d, n / l); c.position.y = Math.max(c.position.y, height(c.position.x, c.position.z) + .5); c.aspect = this.cam.aspect; c.fov = clamp(114.6 * Math.atan(T.r * 1.0 / n), 16, 64); c.lookAt(T.pos); c.updateProjectionMatrix(); c.updateMatrixWorld()
    const bs = s.beams.map((x) => x.visible); s.beams.forEach((x) => (x.visible = false)); const ex = s.pos.y > -90 ? 1 : S ? 1.8 : s.pos.y < -300 ? .5 : 1.1 /* 靠這麼近，深海的燈光會過亮；小魚群反而要亮一點 */; if (this.post) { const P = this.post, u = P.out.uniforms.ex, k = P.scale; P.scale = Math.min(k, .5) /* 照片只有 320 寬，用小圖畫，那一格才不會頓 */; u.value *= ex; P.render(this.scene, c); u.value = this.expo; P.scale = k } else { const e0 = this.r.toneMappingExposure; this.r.toneMappingExposure = e0 * ex; this.r.setRenderTarget(null); this.r.render(this.scene, c); this.r.toneMappingExposure = e0 } s.beams.forEach((x, i) => (x.visible = bs[i]))
    this.shotTo(cv); this.r.info.reset(); this.snd.play('tap', 1, 1.7); this.hud.photo(q.id, cv, q.p)
  }
  private aim = V(); private armStk = 0; private pickId = ''
  private scanTick(dt: number) {
    const s = this.sub; if (this.arm || (this.cl && this.cl !== 'rise' && this.cl !== 'escape') || this.dv.film.on || this.dv.c2?.tow || this.dv.c2?.cine) { this.scanT = null; this.scanning = false; return } let best: Target | null = null, bs = 1e9; const d = this.aim, ez = this.mission === 0 || this.mission === 3 /* 第一個任務： 生平第一次掃描：晃來晃去也不會跟丟 */
    for (const T of this.life.targets) { if (!T.on) continue; const range = SPECIES[T.id].range + (this.scanT === T ? (ez && this.scanning ? 14 : 5) : 0); if (T.pos.distanceToSquared(s.pos) > range * range) continue; const seenNow = this.got.has(T.id), l = d.subVectors(T.pos, s.pos).length(), a = d.angleTo(s.fwd), lim = Math.atan2(T.r, l) + (this.scanT === T ? (this.scanning ? (ez ? 1.7 : .75) : .55) : .38); if (a > lim) continue; const sc = a * 14 + l * .12 + (seenNow ? 60 : 0) - (T === this.scanT ? (this.scanning ? 90 : 3) : 0); if (sc < bs) { bs = sc; best = T } }
    if (best !== this.scanT) { this.scanT = best; this.scanP = 0; if (!best) this.scanning = false } if (!best) return; if (this.got.has(best.id)) { this.scanning = false; this.scanP = 0; return }
    if (this.scanning) { const o = this.scanP; this.scanP += dt / SPECIES[best.id].time * (ez ? 1.5 : 1); if (Math.floor(o * 9) !== Math.floor(this.scanP * 9)) this.snd.play('tick', .9, 1 + this.scanP * .5); if (this.scanP >= 1) { if (!this.autoS) { this.prA = 'scan'; this.learn('scan') } this.autoS = false; this.tries.scan = 0; this.record(best.id) } } else if ((ez || (this.mission === DAILY && this.dv.scanNow)) && !this.fall && (!this.tut || this.tut === 4) && !this.shot && !this.s.lab.scan && this.stuck('scan', dt)) { this.scanning = this.autoS = true; this.tries.scan = 0; if (this.tut) this.carried = true } /* 還不會按掃描、對準了四十秒：替他拍這一張，不算學會 */
  }
  private armTick(dt: number, c: { dx: number; dy: number; surge: number; sway: number }) {
    const a = this.arm!, s = this.sub, k = 1.5 / Math.min(VP.w, 900), loc = s.hull.worldToLocal(T3().copy(a.t)), g = s.armGoal, auto = this.stuck('arm', dt); if (!auto) { g.x += c.dx * k + c.sway * dt * .9; g.y += -c.dy * k + c.surge * dt * .9 } g.x = clamp(g.x, -.55, 1.15); g.y = clamp(g.y, -1.35, .15); const press = this.inp.held.has('arm') || auto; if (auto) { g.x = damp(g.x, loc.x, 3, dt); g.y = damp(g.y, loc.y, 3, dt) } /* 一直夾不到：手臂自己伸過去 */ const err = Math.hypot(s.tip.x - loc.x, s.tip.y - loc.y), near = err < .20; g.z = damp(g.z, press && near ? loc.z : loc.z + .42, 4, dt); if (press && !near) g.z = loc.z + .42; this.armStk = press && near ? this.armStk + dt : 0; const touch = near && (Math.abs(s.tip.z - loc.z) < .16 || this.armStk > 1.3) // 艇身被擋住伸不到底時，多按一下也算夾到，不會卡關
    if (press && touch) { a.prog += dt / 1.1; s.grab = Math.min(1, a.prog) } else { a.prog = Math.max(0, a.prog - dt * 1.4); s.grab = damp(s.grab, 0, 6, dt) } if (Math.abs(c.dx) + Math.abs(c.dy) > 3 && Math.random() < .06) this.snd.play('servo', .35, 1.1)
    if (a.prog >= 1) { this.tries.arm = 0; this.collect(a.id); this.arm = null; this.pick = null }
  }
  private collect(id: string) { if (id === 'hook' || id.startsWith('c2')) { this.snd.play('grab', 1); this.hbT = 0; this.dv.collect(id); return } if (id.startsWith('relic:')) { this.snd.play('grab', 1); this.hbT = 2.2; this.sub.grab = 1; this.carry = this.dv.relic.items[id.slice(6)]; this.fx.silt(this.sub.tipWorld(), 8, .3, .5); this.dv.collect(id); this.hud.toast(RELICS.find((r) => r.id === id.slice(6))!.zh); return } this.got.add(id); this.sinceProg = 0; this.snd.play('grab', 1); this.hbT = 2.2; this.sub.grab = 1; const p = { vdr: 0, worm: 120, sulf: 120 }[id] ?? 0; this.s.pts += p; this.earned += p; this.carry = id === 'vdr' ? this.wreck.vdr : this.samples[id]; this.carry.visible = true; this.hud.toast(id === 'vdr' ? '拿到了' : `+${p}`); this.fx.silt(this.sub.tipWorld(), 8, .3, .5); if (id === 'vdr') { this.step = 3; this.dv.say('m1d'); this.life.sharkMood = Math.max(this.life.sharkMood, .7) } if (this.mission === 2 && this.got.has('worm') && this.got.has('sulf')) this.eruptT = this.helm ? .75 : 2.6 }
  private carryTick(dt: number) { const c = this.carry!, s = this.sub; if (this.hbT > 0) { this.hbT -= dt; s.grab = 1; s.armGoal.copy(s.basket); s.armGoal.y += clamp(this.hbT - .7, 0, .5); c.position.copy(s.tipWorld()); if (this.hbT <= 0) { s.grab = 0; if (this.mission >= 3) { c.visible = false; this.carry = null; return } } } else { const o = c === this.wreck.vdr ? T3(-.2, -1.02, -1.55) : c === this.samples.worm ? T3(-.4, -1.12, -1.6) : T3(.05, -1.05, -1.7); c.position.copy(s.hull.localToWorld(o)) } c.quaternion.copy(s.o.quaternion); if (c === this.samples.worm) c.rotateX(-1.4); const o2 = c === this.samples.worm ? this.samples.sulf : this.samples.worm; if (this.mission === 2 && o2.visible && this.hbT <= 0) { o2.position.copy(s.hull.localToWorld(o2 === this.samples.worm ? T3(-.4, -1.12, -1.6) : T3(.05, -1.05, -1.7))); o2.quaternion.copy(s.o.quaternion) } else if (this.mission === 2 && o2.visible) o2.position.copy(s.hull.localToWorld(o2 === this.samples.worm ? T3(-.4, -1.12, -1.6) : T3(.05, -1.05, -1.7))) }
  /** 第一趟：下一隻自己游到面前，不用去找；礁蝠魟留到最後 */
  get shooting() { return !!this.shot }
  lead: SpeciesId | '' = ''; private spot = V(); private spotT = 0; private leadT = 0
  /** 礁緣跟拍要拍的三種：拍過的在前面，後面補上接下來會自己游過來的 */
  trio(): SpeciesId[] { const h = Object.keys(this.dv.shots) as SpeciesId[]; return [...h, ...REEF3.filter((k) => !h.includes(k))].slice(0, 3) }
  private has(k: SpeciesId) { return this.mission === 3 ? !!this.dv.shots[k] : this.got.has(k) }
  private near2(k: SpeciesId) { let b = 1e9; for (const T of this.life.targets) if (T.id === k) b = Math.min(b, T.pos.distanceTo(this.sub.pos)); return b }
  private front(f: number, r: number) { const s = this.sub, h = Math.hypot(s.fwd.x, s.fwd.z) || 1, x = s.fwd.x / h, z = s.fwd.z / h, p = T3(); for (let i = 0; i < 4; i++, f *= .78) /* 前面是岩壁就停近一點 */ { p.set(s.pos.x + x * f - z * r, s.pos.y + .8, s.pos.z + z * f + x * r); p.y = Math.min(-3, Math.max(height(p.x, p.z) + 3, p.y)); if (this.mission !== 3 || this.solid(p) > 1.6) break } return p }
  private bring(dt: number) {
    const L = this.life, s = this.sub, m3 = this.mission === 3, want = m3 ? REEF3 : this.need, on = m3 ? this.step === 0 : this.mission === 0 && !this.s.fin[0] && this.got.size > 0, D = m3 ? BR3 : BR0; if (!on && !this.lead) { L.schools[0].big = m3 ? 1.7 : 1; return }
    L.schools[0].big = m3 ? 1.7 : 1 /* 礁緣水色暗，魚要大一點才看得出是一群魚 */; if ((!on && this.lead) || (this.lead && this.has(this.lead))) { for (const S of L.schools) if (want.includes(S.target.id)) S.come = null; L.call = null; this.lead = '' } if (!on || (m3 && this.fall)) return /* 還在下沉：照開場排好的游，不要追著船跑 */
    if (!this.lead) { const l = want.filter((k) => !this.has(k)); if (!l.length) return; const k = m3 ? l[0] : l.length > 1 ? l.filter((q) => q !== 'manta').sort((a, b) => this.near2(a) - this.near2(b))[0] : l[0]; this.lead = k; this.leadT = 0; this.spot.copy(this.front(D[k]!, 0)) }
    const k = this.lead; this.spot.addScaledVector(s.vel, dt); this.spot.y = Math.min(-3, Math.max(height(this.spot.x, this.spot.z) + 3, this.spot.y)) /* 潛艇在開，牠就在前面跟著游 */; { /* 太遠或被甩開的，搬到前側再游進畫面 */ const w = k === 'turtle' ? L.turtle0 : k === 'manta' ? L.manta : null; const late = (this.leadT += dt) > 12; if (late) this.leadT = 5; const r = w ? this.gq.subVectors(w.o.position, s.pos) : null; if (w && r && (late || r.length() > 29 || (r.length() > 12 && r.dot(s.fwd) < 0))) { w.o.position.copy(late ? this.front(17, 5) : this.front(18, 17)); w.v.subVectors(this.spot, w.o.position).normalize() } else if (late && !w) { const S = L.schools.filter((q) => q.target.id === k); S[0].move(this.front(17, 5)) } } const d = this.gq.subVectors(this.spot, s.pos), l = d.length(); this.spotT = l > D[k]! + 7 || l < D[k]! * .5 || d.dot(s.fwd) < l * .72 ? this.spotT + dt : 0; if (this.spotT > .5) { this.spotT = 0; this.spot.copy(this.front(D[k]!, 0)) }
    if (k === 'manta') L.call = this.spot; else if (k !== 'turtle') { let S = L.schools[0], b = 1e9; for (const q of L.schools) if (q.target.id === k) { const e = q.c.distanceToSquared(s.pos); if (e < b) { b = e; S = q } } if (S.c.distanceTo(s.pos) > 30) S.move(this.front(18, 17)); S.come = this.spot }
  }
  private gq = V()
  need = ['fusilier', 'angelfish', 'turtle', 'manta'] as SpeciesId[]
  objs: { p: V3; txt: string; k: 'o' | 's' | 'w'; /** 順便的，不搶主要標記 */ x?: 1 }[] = []
  private gN = 0; private gA = true; private eruptT = 0; private armCd = 0; private slK = -1
  /** 目標格子：有變才去動介面 */
  slots(ks: SpeciesId[]) { let h = this.mission; for (const k of ks) h = (Math.imul(h, 31) + (this.has(k) ? 1 : 0) + (k === this.lead ? 2 : 0) + (this.hud.fly === k ? 4 : 0) + k.charCodeAt(0) * 8) | 0; if (h === this.slK && this.hud.isSlots) return; this.slK = h; this.hud.slots(ks.map((k) => ({ k, on: this.has(k), nx: k === this.lead }))) }
  private goals(dt: number) {
    const s = this.sub, H = this.hud; this.armCd -= dt; if (this.eruptT > 0 && (this.eruptT -= dt) <= 0 && !this.cl) this.clGo('erupt'); if(!this.helm||this.mission===3)this.bring(dt); /* 找目標一秒十五次就夠 */ if (++this.gN % 4 && !this.arm === this.gA) return; this.gA = !this.arm; this.objs.length = 0; const sp = this.ship.position, home = this.home.set(sp.x + 7, -1.5, sp.z - 4), dh = Math.hypot(s.pos.x - sp.x, s.pos.z - sp.z); const dockable = dh < 20 && s.pos.y > -5; this.pick = this.arm ? this.pick : null; if (this.mission >= 3) { this.dv.goals(dt); return }
    if (this.mission === 0) { let n = 0; for (const k of this.need) if (this.got.has(k)) n++; this.askS = n >= (this.helm?4:2) && !this.s.lab.sonar && !this.sonarShown && this.pw > 0; if (this.askS) this.dv.say('m0b'); if (!this.helm && n < 4 && !this.tut && !this.lead && this.sinceProg > 12 && (this.comeT -= dt * 4) < 0) { this.comeT = 9; const S = this.life.schools.filter((q) => this.need.includes(q.target.id) && !this.got.has(q.target.id)); if (S.length && S.every((q) => q.c.distanceTo(s.pos) > 36)) { const p = s.pos.clone().addScaledVector(s.fwd, 34); p.y = Math.min(-4, Math.max(height(p.x, p.z) + 4, s.pos.y - 1)); S[0].move(p) } } /* 找不到魚就讓魚群游到前面，不會在空海裡白繞 */
      if (n < 4 || (!this.helm && H.fly)) { this.slots(this.need); let fb: Target | null = null, fd = 1e9; for (const k of this.need) if (!this.got.has(k) && (!this.lead || k === this.lead)) { let b: Target | null = null, bd = 1e9; for (const T of this.life.targets) if (T.id === k) { const d = T.pos.distanceTo(s.pos); if (d < bd) { bd = d; b = T } } if (b && bd < fd) { fd = bd; fb = b } if (b && (bd < 26 || k === this.lead || this.contacts.has(b) || (this.sinceProg > 14 && !this.tut))) this.objs.push({ p: b.pos, txt: SPECIES[k].zh, k: 'o' }) } if (!this.objs.length && fb) this.objs.push({ p: fb.pos, txt: '', k: 'o' }) /* 永遠有一個標記 */ } else if (this.askS) { H.objective('發出聲納') } else { this.dv.say('m0c'); if (!this.tzOn && !this.shot && !H.fly && !this.s.seen.sixgill && (this.sinceProg > 6 || !this.ahead(this.life.mantaT.pos)) /* 蝠魟還在正前方就先等牠游開，不然兩個影子疊成一隻怪東西 */) { this.tzOn = true; this.tz = 0; this.tzY = s.yaw; this.snd.play('whalemoan', .55, .55) } H.objective('回船上'); this.objs.push({ p: home, txt: '磐石號', k: 's' }); if (dockable && !this.tut && !this.askS) this.win() } }
    if (this.mission === 1) { const d = s.pos.distanceTo(this.wreck.entrance); if (this.step === 0) { H.objective('找到沉船'); if (d < 34 || (this.sonarR > d && d < 105)) { this.step = 1; this.s.ck = 'wreck'; this.save() } else this.objs.push({ p: V(WRECK.x, -160, WRECK.z), txt: '搜索區', k: 'o' }) } if (this.step === 1) { H.objective('進入裂口'); this.objs.push({ p: d < 9 ? this.wreck.vdrPos : this.wreck.entrance, txt: d < 9 ? '紀錄器' : '裂口', k: 'o' }); this.dv.say('m1b'); if (d < 5 || s.pos.distanceTo(this.wreck.vdrPos) < 8) this.step = 2 } if (this.step === 2) { H.objective('取回紀錄器'); this.objs.push({ p: this.wreck.vdrPos, txt: '紀錄器', k: 'o' }); const l = s.pos.distanceTo(this.wreck.vdrPos); if (l < (this.helm?.easy ? 6.5 : 5) && !this.arm) this.pick = { id: 'vdr', p: this.wreck.vdrPos, zh: '紀錄器' } } if (this.step === 3) { H.objective('回船上'); this.objs.push({ p: home, txt: '磐石號', k: 's' }); if (dockable) this.win() } }
    if (this.mission === 2) {
      const vd = s.pos.distanceTo(VENT_BASE); if (this.step === 0) { H.objective('下到海溝底'); this.objs.push({ p: VENT_GOAL, txt: '熱泉區', k: 'o' }); if (vd < 34) { this.step = 1; this.s.ck = 'vent'; this.save(); this.dv.say('m2c') } }
      if (this.step === 1 && !this.cl) { const w = this.got.has('worm'), u = this.got.has('sulf'); H.objective('採兩種樣本', '', [+w + +u, 2]); if (!w) { let b = this.worms[0], bd = 1e9; for (const p of this.worms) { const d = p.distanceTo(s.pos); if (d < bd) { bd = d; b = p } } this.objs.push({ p: b, txt: '管蟲', k: 'o' }); if (bd < (this.helm?.easy ? 7.5 : 5.2) && !this.arm) this.pick = { id: 'worm', p: b.clone().add(V(0, -.1, 0)), zh: '管蟲' } } if (!u) { const b = this.ventPick; let bd = 1e9; for (const c of this.flora.chimneys) { if (c.h < 5) continue; const y = clamp(s.pos.y - .7, c.p.y + 1.8, c.p.y + c.h * .7), f = (y - c.p.y) / c.h, dir = T3(s.pos.x - c.p.x, 0, s.pos.z - c.p.z).normalize(), p = T3(c.p.x, y, c.p.z).addScaledVector(dir, c.r * lerp(1.3, .5, f)), d = p.distanceTo(s.pos); if (d < bd) { bd = d; b.copy(p) } } this.objs.push({ p: b, txt: '煙囪', k: 'o' }); if (bd < (this.helm?.easy ? 7.5 : 5) && !this.arm && (!this.pick || bd < this.pick.p.distanceTo(s.pos))) this.pick = { id: 'sulf', p: b, zh: '硫化物' } } }
      if (this.cl) { this.objs.push({ p: home, txt: '海面', k: 's' }); H.objective({ erupt: '快離開！', rise: '上浮！', grab: '被纏住了！', charge: '抓緊！', fight: '快脫身！', escape: '回到海面' }[this.cl]); if (this.cl === 'escape' && s.pos.y > -1.6) { this.fx.bubbles(s.pos, 60, 2, .08); this.win() } }
    }
    void dt
  }
  // ───────── 操作示範 ─────────
  // 一次一個，手指畫在那個操作真正的位置上；玩家自己做對一次才算會、才換下一個，遊戲不代勞。停手、手指擺著不動、一直推錯，示範都會再出現
  private tk = 0; private seeT = 0; private offT = 0; private tg: V3 | null = null; private aimA = 0; private aimV = 0; private aimF = false; /** 推錯多久了 */ private bad = 0; /** 還要主動示範幾秒（按了「？」、一直按錯） */ private force = 0; private farD = 0; private farT = 0; private farP = V(0, 1e4, 0); private missN = 0; /** 氧氣不夠：先上去換氣 */ private air = false; private fmK = ''; private fmT = 0
  /** 每個要玩家自己做對的地方都有出口：試了 20 秒還不對就再示範，試滿 max 秒回傳 true，由遊戲帶過去，但不算學會。停手也重播示範，第一次重播後停手以半速累計 */
  tries: Record<string, number> = {}; stuck(k: string, dt: number, max = 40) {
    if(this.helm){
      if(!this.helm.easy || !['still','rib','lee','dodge','wing'].includes(k))return false
      const t=this.tries[k]=(this.tries[k]??0)+dt
      const learned=k==='wing'?this.s.wing:k==='still'||k==='dodge'?this.s.lab[k]:0
      if(t<(learned?20:24) || !this.helm.canHelp)return false
      this.helm.assisted=true
      return true
    }
    const o = this.tries[k] ?? 0; if (o >= 20 && this.offT >= 3) dt *= .5; this.tries[k] = o + dt; if (o <= max && o + dt > max && !k.startsWith('replay:')) this.hud.toast('協助中', false, 1800); if (Math.floor((o + dt) / 20) > Math.floor(o / 20)) { this.force = 6; this.bad = 2; this.hud.redo() } return this.tries[k] > max }
  /** 第一潛有哪一步是遊戲帶過去的：下次再教 */ private carried = false; /** 這次掃描是遊戲代按的 */ private autoS = false; /** 每一關連續失敗幾次 */ failN: Record<number, number> = {}
  /** 會了：做對才記，碰一下不算 */ learn(k: Know) { const L = this.s.lab; if ((L[k] ?? 0) < 2) { L[k] = (L[k] ?? 0) + 1; this.save() } }
  /** 目標在船的哪一邊：搖桿往哪推（0＝前、正＝右）、要不要先往上或往下 */
  private aimAt(p: V3) {
    const s = this.sub, x = p.x - s.pos.x, y = p.y - s.pos.y, z = p.z - s.pos.z, h = Math.hypot(x, z), e = Math.atan2(-x, -z) - s.yaw
    this.aimA = clamp(-Math.atan2(Math.sin(e), Math.cos(e)), -1.7, 1.7); this.aimF = h > 5; this.aimV = s.pos.y > -2.5 && p.y < -4 ? -1 /* 浮在水面上：先教他下去 */ : Math.abs(y) > 5 && Math.abs(y) > h * .55 ? Math.sign(y) : 0; if (this.inp.lever * this.aimV > .25) this.aimV = 0 /* 已經在往那邊了 */
  }
  /** 照做而且做對了，手指才讓開；擺著不動、推錯兩秒就再出現 */
  private follow(dt: number) {
    const H = this.hud, I = this.inp, k = H.hintK, d = H.hintD, t = H.hintT, sw = Math.hypot(I.surge, I.sway); let use = false, good = false
    if (k === 'stick') { use = I.lt; good = t !== 'rel' && sw > .2 && I.surge * Math.cos(d) + I.sway * Math.sin(d) > sw * .4 } else if (k === 'lever') { use = I.lh; good = t === 'mid' ? Math.abs(I.lever) < .16 : I.lever * Math.cos(d) > .2 } else if (k === 'steer') { use = I.rt; good = this.offT < .6 } else if (k === 'drag') { use = I.touching; good = this.offT < .6 } else if (k) use = good = I.held.has(k)
    this.bad = use && !good ? this.bad + dt : 0; H.doing(use && (good || (this.bad < 2 && this.offT < 3)))
  }
  /** 多久沒有真的在操作；離目標越開越遠也算不會 */
  private idle(dt: number) {
    const I = this.inp, go = I.tap || I.mv > 5 || Math.hypot(I.surge, I.sway) > .3 || I.keys.size > 0; if (go) { this.offT = 0; I.mv = 0 } else { this.offT += dt; I.mv *= Math.max(0, 1 - dt * 2) } I.tap = false; this.force -= dt
    const p = this.tg; if (!p || this.scanT || this.arm || this.dv.film.on || this.dv.c2?.tow) { this.farT = 0; this.farD = 0; return } const d = p.distanceTo(this.sub.pos); if (!this.farD || p.distanceTo(this.farP) > 14 || d < this.farD - .5) { this.farD = d; this.farT = 0; this.farP.copy(p); return } if (go && d > this.farD + 8 && (this.farT += dt) > (this.s.fin[this.mission] ? 14 : 7)) { this.farT = 0; this.farD = d; this.force = 5 }
  }
  /** 沒有特別要教的時候：停手一陣子就示範下一步該做的；第一潛提早一點 */
  private lead1() {
    const H = this.hud, T = this.scanT, busy = this.scanning || !!this.shot || !!H.fly
    if (busy || (this.offT < (this.s.fin[0] ? 5 : 2) && this.force <= 0)) H.hint(''); else if (T && !this.got.has(T.id)) H.hint('scan'); else if (!this.tg) H.hint(''); else if (this.aimV) H.hint('lever', '', this.aimV > 0 ? 0 : Math.PI); else if (!this.aimF && Math.abs(this.aimA) > .5) H.hint('steer', '', this.aimA < 0 ? -1.571 : 1.571) /* 就在旁邊，轉過去看 */; else H.hint('stick', '', this.aimF ? this.aimA : 0)
  }
  /** 攝影：看不清楚的原因就是該做的操作。拍成一次之後，教他再點一次收起來 */
  private filmHint(dt: number) {
    const H = this.hud, f = this.dv.film, T = f.T, L = this.s.lab.film ?? 0; if (f.got && L < 2) return H.hint('film'); if (L && this.offT < 4 && this.force <= 0) return H.hint('')
    if ((this.fmT -= dt) < 0) { this.fmT = .7; this.fmK = T ? f.msg || 'ok' : '找' } const k = this.fmK, p = T ? T.pos : this.tg, l = p ? this.sub.hull.worldToLocal(T3().copy(p)) : null, d = l ? Math.atan2(l.x, l.z > 0 ? 0 : l.y) : 1.571
    if (k === '開燈' || k === '關燈') H.hint('lamp'); else if (k === '太近') H.hint('stick', '', Math.PI); else if (k === '靠近') H.hint('stick'); else if (k === '置中' || (k === '找' && l && (l.z > 0 || Math.hypot(l.x, l.y) > -l.z * .5))) H.hint('steer', '', d); else H.hint(k === '找' && l ? 'stick' : '')
  }
  /** 暫停頁的「？」：把現在用得到的操作從頭示範一次，做對才換下一個；再按暫停就不看了。正在做特別的事，就重看那件事 */
  private rep: HintK[] = []; private repK = ''; /** 剛做成了哪一種操作 */ prA = ''
  private replay() {
    if (this.floe) return this.floe.replay()
    if (this.salvage) return this.salvage.replay()
    const H = this.hud, D = this.dv, see = (e: HTMLElement) => { const c = getComputedStyle(e); return !e.hidden && c.visibility !== 'hidden' && c.pointerEvents !== 'none' }; for (const key in this.tries) if (key.startsWith('replay:')) delete this.tries[key]; this.repK = ''; this.rep.length = 0; this.force = 9; this.bad = 2; H.redo()
    if (this.arm || this.cl || D.film.on || D.bag.on || this.air || this.tut || D.c2?.tow || D.c2?.cine || D.c2?.cur?.dark || (D.c2?.cur?.settle ?? -1) >= 0) return; this.rep = ['stick', ...(see(H.lever) ? ['lever' as const] : []), 'steer', ...(['scan', 'sonar', 'lamp', 'use', 'cam', 'map', 'film'] as const).filter((k) => see(H.btn[k]) && (k !== 'use' || D.use !== 'wing' || D.c2?.inS))]
  }
  private repTick(dt: number) {
    const k = this.rep[0], u = this.inp.used, H = this.hud, hold = k === 'use' && this.dv.use !== 'wing', e = H.btn[k as Act]; if (this.repK !== k) { this.repK = k; this.prA = ''; u.stick = u.steer = u.look = u.lever = 0 }
    const none = k === 'scan' && !this.scanning && (!this.scanT || this.got.has(this.scanT.id)), flat = this.pw <= 0 && (k === 'sonar' || k === 'lamp'); if (none || flat || e?.hidden || (k === 'use' && this.dv.use === 'wing' && !this.dv.c2?.inS)) { /* 現在沒東西可拍、沒電、那顆按鈕收起來了：先教下一個 */ this.rep.shift(); if (none && this.rep.length) this.rep.push(k); H.hint(''); return }
    /* 看結果，不看有沒有按：桿子要真的把船帶上帶下、掃描要掃完、聲納要真的發出去、沙堆要真的沖開 */ const ok = k === 'stick' ? u.stick > .6 : k === 'steer' ? u.look >= Math.min(70, H.steerLength ?? 96) : k === 'lever' ? u.lever > 0 && this.inp.mine && Math.abs(this.inp.lever) > .3 && this.sub.vel.y * this.inp.lever > 0 && Math.abs(this.sub.vel.y) > .2 : k === 'film' && this.dv.film.on ? this.dv.film.got : this.prA === k; if (ok || this.stuck('replay:' + k, dt)) { this.rep.shift(); H.hint(''); return }
    if (k === 'film' && this.dv.film.on) return this.filmHint(dt); if (k === 'use' && this.dv.use === 'wing' && this.dv.c2?.wings.on) return this.lead1(); const y = this.sub.pos.y; H.hint(k, hold ? '按住' : '', k === 'steer' ? 1.571 : k === 'lever' && (y > -4 || (y > -9 && this.sub.gap > 6)) ? Math.PI : 0) /* 快到底了就教往上 */
  }
  private tutorial(dt: number) {
    const H = this.hud, I = this.inp, u = I.used, s = this.sub, D = this.dv, C2 = D.c2, side = this.aimA < -.1 ? -1.571 : 1.571; this.idle(dt); if (this.tg) this.aimAt(this.tg); this.follow(dt)
    if ((this.hiT -= dt) > 0) { /* 海龜經過之後在前面不遠處等著 */ const F = this.fall, h = Math.hypot(s.fwd.x, s.fwd.z) || 1, x = s.fwd.x / h, z = s.fwd.z / h; this.gv.set(s.pos.x + x * 3.5 + z * 3.6, (F ? F.y1 : s.pos.y) + 1.3, s.pos.z + z * 3.5 - x * 3.6) }
    if (this.fall) { this.life.guide = this.hiT > 0 ? this.gv : this.tut ? this.gv.set(LAND[0] + 3, LAND[1] + 2.4, LAND[2] - 10) : null; if (!this.met && this.tut) { this.met = true; const t = this.life.turtle0; t.o.position.set(LAND[0] + 9, LAND[1] + 3.5, LAND[2] - 15); t.v.set(-.8, 0, .4) } H.hint(this.tut && this.fall.t > .3 ? 'stick' : '') /* 還在下沉就先看到手要放哪 */; return }
    if (this.tut !== this.tk) { this.tk = this.tut; this.seeT = 0 } this.tutT += dt; H.armMode(!!this.arm); I.solo = !this.arm && !C2?.tow
    if (this.mission === 0 && !this.s.fin[0] && this.got.size < 4 && !I.lh && s.pos.y > -7 && s.vel.y > 0) { if (I.lever > 0 && this.tut !== 1) I.setLever(0); s.vel.y *= Math.max(0, 1 - dt * 4) } /* 第一潛：桿子留在上面也不會一路浮出水面 */
    this.air = this.mission !== DAILY && !D.isIce && !this.cl && (this.o2 < 22 || (this.air && this.o2 < 80)) /* 快沒氣了：先上去，換飽了再繼續 */
    if (this.rep.length) { if (this.arm || this.cl || C2?.tow || C2?.cine || this.air || C2?.cur?.exitFilm || C2?.cur?.dark || (C2?.cur?.settle ?? -1) >= 0) this.rep.length = 0; else return this.repTick(dt) }
    if (!this.tut) {
      this.life.guide = this.lead === 'turtle' ? this.spot : this.hiT > 0 ? this.gv : null
      const T = this.scanT, lab = this.s.lab, m = this.mission, L = C2?.cur, film = D.film.on, busy = this.scanning || !!this.shot, free = !busy && !this.arm && !this.pick, ask = this.force > 0, still = this.offT > 5 || ask, J = D.jet.m
      // 危急、只有一種操作有用的時候
      if (C2?.cine || this.dropped) H.hint('') /* 已經在往上衝了 */
      else if (!H.btn.drop.hidden) H.hint('drop', '按住')
      else if (this.cl === 'erupt' || this.cl === 'rise' || this.cl === 'escape') H.hint(I.lever < .3 ? 'lever' : '')
      else if (this.cl) H.hint(this.cl === 'grab' && (this.clT > 2.2 || ask) ? 'sonar' : '')
      else if (C2?.tow) H.hint(C2.need > 1.2 && (!lab.dodge || this.offT > 2.5 || ask) ? 'stick' : '', '', C2.dodge) /* 手指指向安全的那一邊 */
      else if (this.arm) { const lt = s.hull.worldToLocal(T3().copy(this.arm.t)), x = lt.x - s.tip.x, y = lt.y - s.tip.y; if (Math.hypot(x, y) < .2) H.hint('arm', '按住'); else H.hint('drag', '', Math.atan2(x, y)) }
      else if (L?.exitFilm && film) H.hint('film')
      else if (film) this.filmHint(dt)
      else if (this.air) { if (s.pos.y < -3) H.hint(I.lever < .3 ? 'lever' : ''); else H.hint('') }
      // 這一關要的特別操作
      else if (this.aimV < 0 && s.pos.y > -2.5 && free && this.offT > .8) H.hint('lever', '', Math.PI) /* 浮在水面上：先教他怎麼下去 */
      else if (L?.dark && s.lamp && this.pw > 0) H.hint('lamp')
      else if (L?.readyPing) H.hint('sonar')
      else if (L && L.settle >= 0) { if (Math.abs(I.lever) >= .16) H.hint('lever', 'mid', I.lever > 0 ? Math.PI : 0); else H.hint(I.lt ? 'stick' : '', 'rel') } /* 桿子回正中間、搖桿放開，船才會停 */
      else if (m === 10 && this.step === 5 && s.pos.y <= -5 && Math.hypot(s.pos.x - this.ship.position.x, s.pos.z - this.ship.position.z) < 20) H.hint('lever')
      else if (L?.slow && I.lt) H.hint('stick', 'rel')
      else if (L?.fold) H.hint('use')
      else if (m === 1 && s.lamp && this.pw > 0 && this.life.sharkMood > (lab.shark ? .82 : .55)) H.hint('lamp') /* 鯊魚盯上了：把燈關掉 */
      else if (m === 0 && this.askS && !busy && !lab.sonar && this.sonarT >= 2.2) {
        H.hint('sonar')
        if (this.stuck('sonarHint', dt)) { this.sonarShown = true; this.ping(false) }
      }
      else if (((m === 0 && !this.s.fin[0]) || (m === 3 && this.step === 0) || (m === DAILY && D.scanNow)) && !busy && T && !this.got.has(T.id)) H.hint('scan')
      else if (!busy && m === 3 && this.step === 1 && T?.id === 'whaleshark' && !this.has(T.id)) H.hint('film')
      else if (!busy && !H.fly && (!lab.film || still) && (m === DAILY ? D.fnow && this.btnFilm : m === 3 && this.step === 1 && D.more.beasts.whaleshark!.o.position.distanceTo(s.pos) < 30)) H.hint('film')
      else if (m === 6 && this.step === 0 && D.use === 'wing' && !C2!.wings.on && (!this.s.wing || still)) H.hint('use')
      else if (m === 6 && this.step === 0 && this.s.wing <= 1 && C2!.wings.on && D.picked === 0 && u.steer < 90) H.hint('steer', '', side)
      else if (this.pick) H.hint('arm')
      else if (J && D.use === 'jet') { if (J.item && J.p.distanceTo(s.pos) < 3.1) H.hint('stick', '', Math.PI) /* 太近會沖壞：往後退 */; else H.hint(!D.jet.on && (!lab.jet || this.offT > 2 || ask) ? 'use' : '', '按住') }
      else if (D.bag.on && (D.ventLesson || D.bag.vy > 3.6 || I.held.has('use'))) H.hint(D.ventLesson || D.bag.vy > 2.2 ? 'use' : '', '按住')
      else if (D.tow.on && D.tow.slow > 0 && s.vel.length() > 2) H.hint('stick', '', Math.PI)
      else if (m !== 10 && m > 0 && !lab.sonar && this.tutT > 3 && free && this.pw > 5 && this.sonarT >= 2.2 && !this.sonarShown) { H.hint('sonar'); if (this.stuck('replay:sonarHint', dt)) this.sonarShown = true }
      else if (m === 1 && this.step === 0 && this.sonarT > 14 && s.pos.y < -100) H.hint('sonar')
      else if (!s.lamp && this.pw > 0 && s.pos.y < -130 && !L?.night && m > 0 && this.sonarT > 6 && this.life.sharkMood < .3) H.hint('lamp')
      else if (still && C2?.inS && D.use === 'wing' && !C2.wings.on && !(m === 6 && this.step === 1)) H.hint('use')
      else this.lead1()
      return
    }
    // 第一潛：推搖桿 → 拍下海龜 → 上下、推回正中間 → 右手轉頭看。每一步都要自己做對，多拍幾種也不會跳過
    const T = this.tut; this.life.guide = this.mission === 0 && (T === 2 || T === 4) ? this.gv.copy(s.pos).addScaledVector(s.fwd, 9).add(this.k5.set(s.fwd.z * 2, 2.1, -s.fwd.x * 2)) : this.lead === 'turtle' ? this.spot : null; if (this.life.guide) this.gv.y = Math.min(this.gv.y, -1.7)
    if (!this.met && this.mission === 0) { this.met = true; const t = this.life.turtle0, p = t.o.position; p.copy(s.pos).addScaledVector(s.fwd, 24).add(V(s.fwd.z * 7, 0, -s.fwd.x * 7)); p.y = Math.max(height(p.x, p.z) + 4, Math.min(-3, s.pos.y + 2)); t.v.copy(s.fwd).negate() } /* 海龜一開始就在前方 */
    const busy = this.scanning || !!this.shot || !!H.fly, snap = !busy && !!this.scanT && !this.got.has(this.scanT.id)
    if (T === 2) { H.hint('stick', '', clamp(this.aimA, -.9, .9)); if (u.stick > .9) this.tutNext(4); else if (this.stuck('t2', dt)) this.tutNext(4, true) }
    else if (T === 4) { if (this.got.size) this.tutNext(1); else if (busy) H.hint(''); else if (snap) H.hint('scan'); else H.hint('stick', '', this.aimA); if (!busy && !this.got.size && this.stuck('t4', dt, 60)) { this.carried = true; this.record('turtle') } /* 一直對不準：這一隻替他記下來，之後再練 */ }
    else if (T === 1) { const mid = this.seeT > .9 /* 會動了，再教他怎麼停；不然桿子留在下面會一路沉進溝裡 */; if (busy || this.tutT < .5) H.hint(''); else if (mid) H.hint('lever', 'mid', I.lever > 0 ? Math.PI : 0); else H.hint('lever', '', (s.gap < 6 ? 1 /* 底下就是礁石，教往上，不往洞裡鑽 */ : this.aimV || (s.pos.y > -9 ? -1 : 1)) > 0 ? 0 : Math.PI); if (I.mine && Math.abs(I.lever) > .3 && s.vel.y * Math.sign(I.lever) > .2) this.seeT += dt; if (mid && Math.abs(I.lever) < .16 && I.mine) this.tutNext(3) /* 自己推回來才算 */; else if (!busy && this.stuck(mid ? 'center' : 't1', dt)) { I.setLever(0); this.tutNext(3, true) } }
    else if (T === 3) { if (busy || this.tutT < .5) H.hint(''); else H.hint('steer', '', side); if (u.look >= Math.min(90, H.steerLength ?? 96)) this.tutNext(5); else if (!busy && this.stuck('t3', dt)) this.tutNext(5, true) }
    else { H.hint(''); if (this.tutT > .6) { this.tut = 0; if (!this.carried) this.s.tut = true; this.sonarT = 99; this.save() } } /* 聲納留給他自己按第一次 */
  }
  private tutNext(k: number, by = false) {
    this.tut = k; this.tutT = this.seeT = 0; this.inp.mine = false
    this.stage()
    if (by) this.carried = true
    if (k === 3) this.inp.used.look = 0
  }
  // ───────── 高潮：噴發 → 魷魚纏住 → 抹香鯨 → 斷電上浮 ─────────
  clGo(k: Climax) {
    this.cl = k; this.clT = 0; const L = this.life, q = L.squid, s = this.sub
    if (k === 'erupt') { this.step = 2; this.arm = null; this.snd.play('eruption', 1); this.shake = 1.2; this.pw = Math.min(this.pw, 28); this.o2 = Math.min(this.o2, 62); this.hud.toast('熱泉噴發！', true, 2600); this.snd.play('alarm', .9) }
    if (k === 'rise') { this.s.ck = 'climax'; this.save() }
    if (k === 'charge') this.dv.say('m2e'); if (k === 'escape' && !this.got.has('squid')) this.record('squid')
    if (k === 'grab') { q.host = s.hull; q.hostR = 1.62; q.hostC.set(0, -.05, -.35); q.hostS.set(1, .95, 1.25); this.snd.play('squidhit', 1); this.shake = 1; this.damage(8, 'crash'); this.fx.bubbles(s.pos, 40, 1.6); L.whaleAuto = false; L.whale.o.position.copy(s.pos).add(V(60, -14, -46)); this.wclick = 2.4 }
    if (k === 'charge') { const w = L.whale.o.position; w.copy(s.pos).addScaledVector(V(Math.cos(s.yaw) * .8, .12, -Math.sin(s.yaw) * .8).addScaledVector(s.fwd, .75).normalize(), 72); this.snd.play('whalemoan', 1); this.snd.play('whalebuzz', .9); L.whale.spd = 15 }
    if (k === 'fight') { this.snd.play('squidhit', 1); this.snd.play('whalemoan', .8, .9); this.shake = 1.5; const w = L.whale; s.vel.addScaledVector(w.v, 5).add(V(0, 1, 0)); s.yv += 1.2; this.fx.ink(q.o.position, 22); this.fx.sparks(q.o.position, 40, 3); this.fx.bubbles(s.pos, 50, 2); q.host = w.o; q.hostR = 1.75; q.hostC.set(0, .1, 6.1); q.hostS.set(1, 1, 1.35); this.pw = Math.min(this.pw, 5); this.damage(6, 'crash') }
  }
  private tmp = V()
  private climax(dt: number) {
    if (!this.cl) return; this.clT += dt; const t = this.clT, L = this.life, q = L.squid, s = this.sub, w = L.whale, k = this.cl; if ((k === 'erupt' || k === 'rise' || k === 'escape') && !this.dropped && this.inp.lever < .3 && this.stuck('up', dt)) this.inp.setLever(1) /* 試了很久都沒往上：替他推上去 */
    if (k === 'erupt') { this.flora.ventU.uPow.value = damp(this.flora.ventU.uPow.value, 2.4, 1.5, dt); this.shake = Math.max(this.shake, .35 * Math.exp(-t * .2)); if (Math.random() < dt * 6) this.fx.silt(T3().copy(s.pos).add(T3((Math.random() - .5) * 9, -3, (Math.random() - .5) * 9)), 2, 1, 1.6); if (s.pos.y > -500 || (t > 22 && (this.s.fin[2] || this.pw <= 0))) this.clGo('rise') } /* 第一次要自己把桿子推上去，時間到不會替他過 */
    if (k === 'rise') { // 先只看見牠掠過光圈邊緣
      L.whaleAuto = false; w.o.position.copy(s.pos).add(T3(80, 10, 60)); if (s.pos.y > -468) { if (!q.o.visible) { q.show(true); q.o.position.copy(s.pos).add(T3(0, 6, 0)).addScaledVector(s.fwd, 26) } const a = t * .55; const g = this.tmp.copy(s.pos).addScaledVector(s.fwd, 15 + Math.sin(a) * 4).add(T3(Math.cos(s.yaw) * Math.cos(a) * 14, 2 + Math.sin(a * 1.3) * 3 + s.vel.y, -Math.sin(s.yaw) * Math.cos(a) * 14)); const d = T3().subVectors(g, q.o.position); q.o.position.addScaledVector(d, Math.min(1, dt * 1.1)); m4.lookAt(d, T3(), T3(0, 1, 0)); qa.setFromRotationMatrix(m4); q.o.quaternion.slerp(qa, Math.min(1, dt * 2)); q.dist.value = .5 + .4 * Math.sin(this.t * 3) } this.wclick -= dt; if (this.wclick < 0) { this.wclick = 5; this.snd.play('whaleclick', .35, .9) } if (s.pos.y > -428) this.clGo('grab') }
    if (k === 'grab' || k === 'charge') { const loc = T3(.9, 2.7, -4.6 - Math.sin(this.t * .9) * .3), g = s.hull.localToWorld(loc), n = Math.min(1, dt * 5); q.o.position.lerp(g, n); m4.lookAt(s.pos, q.o.position, T3(0, 1, 0)); qa.setFromRotationMatrix(m4); q.o.quaternion.slerp(qa, n); q.grip = damp(q.grip, 1, 2.4, dt); q.dist.value = damp(q.dist.value, .25, 2, dt); this.shake = Math.max(this.shake, .10 + .08 * Math.sin(this.t * 7)); if (this.hp > 16) this.hp -= dt * 1.1; if (Math.random() < dt * .5) this.snd.play('creak' + (1 + Math.floor(Math.random() * 3)), .5); this.wclick -= dt; if (this.wclick < 0) { this.wclick = 3; this.snd.play('whaleclick', .6) } if (k === 'grab' && ((t > 26 && (this.s.fin[2] || this.pw <= 0)) || this.stuck('grab', dt))) this.clGo('charge') } /* 第一次要自己發聲納；沒電了才由牠先過來 */
    if (k === 'charge') { const p = w.o.position, d = T3().subVectors(q.o.position, p), l = d.length(); d.normalize(); w.v.lerp(d, Math.min(1, dt * 3)).normalize(); p.addScaledVector(w.v, dt * lerp(12, 23, smooth(0, 2, t))); m4.lookAt(w.v, T3(), T3(0, 1, 0)); w.o.quaternion.setFromRotationMatrix(m4); w.phase += dt * 5.5; w.ph!.value = w.phase; L.whaleDist.value = damp(L.whaleDist.value, 1, 1.5, dt); if (Math.random() < dt * 22) this.fx.sparks(T3().copy(p).addScaledVector(w.v, 6), 2, 2); if (l < 9.5) this.clGo('fight') }
    if (k === 'fight' || k === 'escape') { const cen = this.tmp; cen.set(s.pos.x, Math.min(s.pos.y + (k === 'fight' ? 1 - smooth(9, 22, t) * 26 : -34), -290), s.pos.z).addScaledVector(T3(-Math.sin(s.yaw), 0, -Math.cos(s.yaw)), 17); const a = t * .62, R = 9.5 + Math.sin(t * .8) * 2; const g = T3().copy(cen).add(T3(Math.cos(a) * R, Math.sin(a * 1.7) * 5, Math.sin(a) * R)), p = w.o.position, d = T3().subVectors(g, p); const sp = clamp(d.length() * 1.3, 4, 17); d.normalize(); w.v.lerp(d, Math.min(1, dt * 1.7)).normalize(); p.addScaledVector(w.v, sp * dt); m4.lookAt(w.v, T3(), T3(0, 1, 0)); qa.setFromRotationMatrix(m4); qb.setFromAxisAngle(T3(0, 0, 1), Math.sin(t * .9) * 1.5); qa.multiply(qb); w.o.quaternion.slerp(qa, Math.min(1, dt * 3)); w.phase += dt * 4.6; w.ph!.value = w.phase; w.o.updateMatrixWorld(); if (q.o.visible) { const h = w.o.localToWorld(T3(.6 + Math.sin(t) * .5, -2.2, 10.2)); q.o.position.lerp(h, Math.min(1, dt * 6)); m4.lookAt(w.o.localToWorld(T3(0, 0, 6)), q.o.position, T3(0, 1, 0)); qa.setFromRotationMatrix(m4); q.o.quaternion.slerp(qa, Math.min(1, dt * 5)); q.grip = damp(q.grip, 1, 1.6, dt) } L.whaleDist.value = q.dist.value = damp(L.whaleDist.value, k === 'fight' ? 1.25 : .7, 2, dt); if (Math.random() < dt * 34) this.fx.sparks(T3().copy(p).addScaledVector(w.v, (Math.random() - .5) * 14), 3, 2.4, T3().copy(w.v).multiplyScalar(1.5)); if (Math.random() < dt * .5) this.fx.ink(q.o.position, 3); this.wclick -= dt; if (this.wclick < 0) { this.wclick = 3.2 + Math.random() * 2; this.snd.at(['whalemoan', 'squidhit', 'whalebuzz'][Math.floor(Math.random() * 3)], p, this.cam, .9, .85 + Math.random() * .25); if (k === 'fight') { this.shake = Math.max(this.shake, .35); s.vel.addScaledVector(T3().subVectors(s.pos, p).normalize(), 1.6) } }
      const tail = T3().copy(p).addScaledVector(w.v, -7), dt2 = Math.min(tail.distanceTo(s.pos), p.distanceTo(s.pos) - 1); if (dt2 < 3.6 && this.hbT <= 0) { this.hbT = 2; const n = T3().subVectors(s.pos, p).normalize(); s.vel.addScaledVector(n, 7); this.damage(9, 'crash'); this.snd.play('hit', 1); this.shake = 1.1 } else if (!this.carry || this.hbT > 0) this.hbT -= this.carry ? 0 : dt
      if (k === 'fight') { if (t > 2.6 && this.pw > 0) { this.pw = 0; this.snd.play('powerdown', 1); this.o2 = Math.min(this.o2, 30); this.hud.toast('電力中斷', true) } if (this.pw <= 0 && !this.dropped) { this.hud.btn.drop.hidden = false; this.dv.say('m2d'); this.dropP = clamp(this.dropP + (this.helm?.lifting || this.inp.held.has('drop') || this.stuck('drop', dt) ? dt / 1.1 : -dt)); this.hud.drop(this.dropP); if (this.dropP >= 1) { this.dropped = true; this.hud.btn.drop.hidden = true; this.snd.play('blow', 1); this.snd.play('hit', .7); this.shake = .7; this.fx.bubbles(T3().copy(s.pos).add(T3(0, -1, 0)), 120, 1.6, .09); this.inp.setLever(1) } } if (this.dropped && s.pos.y > -300) this.clGo('escape') }
      else if (s.pos.y > -235) { q.show(false); L.whaleDist.value = 0; w.o.position.set(this.ship.position.x - 34, -40, this.ship.position.z - 30) } if (this.dropped) this.o2 = Math.max(2.5, this.o2 - dt * .22) }
  }
  private ending(dt: number) { // 海面上的收尾：鯨也上來換氣
    this.endT += dt; const w = this.life.whale, s = this.sub, a = this.endT, c = s.pos; w.o.visible = true; const x = c.x - 27 + a * 1.3, z = c.z - 24; w.o.position.set(x, waveH(x, z, U.uTime.value) - 1.35 + smooth(0, 5, a) * .4 - (1 - smooth(0, 5, a)) * 8, z); w.v.set(1, 0, .12).normalize(); m4.lookAt(w.v, T3(), T3(0, 1, 0)); w.o.quaternion.setFromRotationMatrix(m4); w.phase += dt * .9; w.ph!.value = w.phase; this.life.whaleDist.value = 0
    if (a > 5 && a - dt <= 5) { this.snd.play('blow', .7); this.snd.play('whalemoan', .4) }
    if (a > 7 && !this.hud.scr) this.finish()
  }
  private trail(dt: number) { const s = this.sub; this.bubT -= dt; if (s.pos.y > -1.4 || this.bubT > 0) return; this.bubT = .05; const p = Math.abs(s.thrust) * s.motorK; if (p > .15 && Math.random() < p * (s.pos.y > -120 ? .9 : .35)) for (const x of [-.92, .92]) this.fx.bubbles(s.hull.localToWorld(this.k5.set(x, .1, 2)), 1, .16, .034, this.k6.copy(s.fwd).multiplyScalar(-2)); if (Math.abs(this.inp.lever - s.bal) > .35 && this.mode === 'dive' && !this.arm) this.fx.bubbles(s.hull.localToWorld(T3(Math.random() < .5 ? 1.1 : -1.1, -.5, .4)), 2, .3, .05); if (this.hp < 45 && Math.random() < .25) this.fx.bubbles(s.hull.localToWorld(T3(-.5, .9, -.6)), 1, .1, .04); const h = s.pos.y - height(s.pos.x, s.pos.z); if (h < 3.4 && (p > .4 || s.bal < -.3) && Math.random() < .3) this.fx.silt(T3(s.pos.x, s.pos.y - h + .2, s.pos.z), 1, 1.2, 1) }

  // ───────── 鏡頭 ─────────
  private focus: V3 | null = null; private wasRigid = false; private fill = 0
  snapCam = false
  private side = 0; private sideT = 0; private sideS = 1; private sideK: Target | null = null
  /** 鎖定的生物正好在潛艇後面時，鏡頭往側上方讓開，看得到牠；離開後慢慢回正 */
  private shoulder(dt: number, q: THREE.Quaternion) {
    const T = this.scanT, s = this.sub, l = this.k5; let want = 0
    if (T && !this.cl && !this.got.has(T.id) && s.pos.y < -3.5) { l.subVectors(T.pos, s.pos).applyQuaternion(qb2.copy(q).invert()); if (this.sideK !== T) { this.sideK = T; this.sideS = l.x >= 0 ? 1 : -1 } const z = Math.max(1, -l.z), cz = z + 9.3, ax = Math.abs(l.x) / cz, ay = (l.y - 2.75) / cz + 2.75 / 9.3; want = (1 - smooth(.16, .30, ax - T.r / cz)) * (1 - smooth(.16, .30, ay)); if (want > .15) this.sideT = 1.2 } else this.sideK = null
    if (this.sideT > 0) { this.sideT -= dt; want = Math.max(want, .55) } this.side = damp(this.side, want * this.sideS, 2.6, dt); return this.side
  }
  private armK = 1; private alt = 0; private altT = 0; private altO = V(); private altW = 0
  /** 離最近的實心東西多遠：海床、冰底、海拱、冰山、沉船和母船的船身 */
  private solid(q: V3, fl = 0) {
    const s = this.sub; let m = q.y - height(q.x, q.z) + fl; if (s.roof) m = Math.min(m, s.roof(q.x, q.z) - q.y); for (const f of s.solids) m = Math.min(m, f(q)); for (const b of s.balls) { const r = Math.min(b.r.x, b.r.y, b.r.z); m = Math.min(m, (Math.hypot((q.x - b.p.x) / b.r.x, (q.y - b.p.y) / b.r.y, (q.z - b.p.z) / b.r.z) - 1) * r) }
    for (const b of s.boxes) { if (m >= 0 && s.outside(b, q, m)) continue; const l = this.sv.copy(q).applyMatrix4(b.inv); m = Math.min(m, Math.hypot(Math.max(0, Math.abs(l.x) - b.h.x), Math.max(0, Math.abs(l.y) - b.h.y), Math.max(0, Math.abs(l.z) - b.h.z))) } return m
  }
  private sv = V(); private sq = V()
  /** 從潛艇往鏡頭走，走到哪裡才會碰到東西（0–1）；離潛艇兩公尺內不算 */
  private arm1(a: V3, b: V3, gap: number) { const L = a.distanceTo(b); let t = 2.1; for (let i = 0; i < 24 && t < L; i++) { const d = this.solid(this.sq.lerpVectors(a, b, t / L), gap * .65 /* 貼著海床開是常態，離地近一點不算擋住 */) - gap; if (d < .02) return Math.max(2.1, t - .1) / L; t += Math.max(.25, d * .8) } return 1 }
  /** 正後方被擋住時，先試著從上面、旁邊看過去，選最開闊的那一邊 */
  private view1(i: number, a: V3, o: V3) { const A = ALT[i], r = T3().crossVectors(UPV, o).normalize(), q = T3().copy(o).applyAxisAngle(r, -A[1]).applyAxisAngle(UPV, A[0]).add(a), h = height(q.x, q.z) + .7, s = this.sub; if (q.y < h) q.y = h; if (s.roof) q.y = Math.min(q.y, s.roof(q.x, q.z) - .7); return q }
  private around(p: V3, look: V3, dt: number, snap: boolean) {
    const s = this.sub, a = this.k4.set(0, .5, 0).add(s.pos), o = this.k6.subVectors(p, a)
    this.altT -= dt; if (this.altT <= 0 || snap) { this.altT = .3; const k0 = this.arm1(a, p, .8); let best = 0, bs = k0 + .3; if (k0 < .7) for (let i = 1; i < 7; i++) { const k = this.arm1(a, this.view1(i, a, o), .8) - (i > 4 ? .22 : i > 3 ? .15 : .06) + (i === this.alt ? .2 : 0); if (k > bs) { bs = k; best = i } } this.alt = best }
    /* 換角度時先慢後快再慢，不會突然甩過去 */ const to = this.k7.set(0, 0, 0); if (this.alt) to.copy(this.view1(this.alt, a, o)).sub(p); const e = snap ? 1 : 1 - Math.exp(-dt * 4); this.altO.lerp(to, e); this.altW += ((this.alt ? .75 : 0) - this.altW) * e; if (this.altW > .002) { p.add(this.altO); look.lerp(this.k5.set(0, .6, 0).add(s.pos).addScaledVector(s.fwd, 2.5), this.altW) }
  }
  private camera(dt: number, snap = false) {
    const s = this.sub, c = this.cam, p = this.k1.set(0, 0, 0), look = this.k2.set(0, 0, 0); let fov = 62, rig = false; if (this.snapCam) { snap = true; this.snapCam = false } this.shake = Math.max(0, this.shake - dt * 1.3); this.cockpit = false
    if (this.mode === 'dock' && this.tab === 'base' && this.inHall && this.dv.hall.lv) { fov = this.dv.hall.cam(this.hvT, this.gb.set(BASE.x, BASE.floor, BASE.z), p, look); m4.lookAt(p, look, UPV); qa.setFromRotationMatrix(m4) }
    else if (this.mode === 'dock' && this.tab === 'base') { const a = .06 + Math.sin(this.t * .05) * .42, r = 18.5; p.set(BASE.x + Math.cos(a) * r, BASE.floor + 7.8, BASE.z + Math.sin(a) * r); look.set(BASE.x, BASE.floor + 1.8, BASE.z).add(T3(Math.sin(a) * 4.4, 0, -Math.cos(a) * 4.4)); fov = 50; m4.lookAt(p, look, UPV); qa.setFromRotationMatrix(m4) }
    else if ((this.mode==='dive'||this.mode==='done') && (this.voyage||this.floe||this.salvage)) { rig=true; fov=(this.voyage??this.floe??this.salvage!).camera(p,look); m4.lookAt(p,look,UPV); qa.setFromRotationMatrix(m4) }
    else if (this.mode === 'done') { const a = s.yaw + 2.5 + this.t * .06, r = 9.5; p.set(s.pos.x - Math.sin(a) * r, s.pos.y + 2.4, s.pos.z - Math.cos(a) * r); if (s.pos.y > -3 && !this.dv.ice.group.visible) p.y = waveH(p.x, p.z, U.uTime.value) + 2; look.copy(s.pos); fov = 52; const h = height(p.x, p.z) + .8; if (p.y < h) p.y = h; m4.lookAt(p, look, UPV); qa.setFromRotationMatrix(m4) }
    else if (this.mode === 'title' || this.mode === 'dock' || this.mode === 'end' || this.mode === 'load') { const e = this.mode === 'end', a = e ? s.yaw + 2.55 + this.endT * .035 : 2.4 + Math.sin(this.t * .07) * .32, r = e ? 9 : 7.4; p.set(s.pos.x + 5.2 + Math.sin(this.endT * .1) * .8, 0, s.pos.z + 7.2); void a; void r; const ti = this.mode === 'title'; if (!e) p.set(s.pos.x + (ti ? 2.1 : 3.2) + Math.sin(this.t * .09) * (ti ? .8 : 1.1), 0, s.pos.z - (ti ? 6.4 : 7.6)); p.y = waveH(p.x, p.z, U.uTime.value) + (ti ? .98 : 1.35); look.set(s.pos.x, ti ? .78 : .7, s.pos.z); if (!e) look.x += ti ? 2.3 : this.tab === 'gear' ? -2.6 : 0; else look.add(T3(-6.5, .3, -8)); fov = 48; m4.lookAt(p, look, UPV); qa.setFromRotationMatrix(m4) }
    else if (this.mode === 'dive' && this.dv.c2?.cine) { const C = this.dv.c2.cine; p.copy(C.p); look.copy(C.look); fov = C.fov; rig = true; m4.lookAt(p, look, UPV); qa.setFromRotationMatrix(m4) }
    else if (this.mode === 'dive' && this.dv.c2?.tow) { fov = this.dv.c2.cur!.cam(p, look); m4.lookAt(p, look, UPV); qa.setFromRotationMatrix(m4) }
    else if (this.mode==='dive' && this.helm) { /* 自動跟拍在下方統一構圖 */ }
    else if (this.arm) { p.copy(s.hull.localToWorld(T3(.02, .02, -1.02))); look.copy(s.hull.localToWorld(T3(.26, -.70, -2.3))).lerp(this.arm.t, .28); m4.lookAt(p, look, T3(0, 1, 0).applyQuaternion(s.o.quaternion)); qa.setFromRotationMatrix(m4); fov = 60; this.cockpit = true }
    else if (this.dv.film.on) { rig = true; p.copy(s.hull.localToWorld(T3(0, .42, -2.35))); qa.copy(s.o.quaternion).multiply(qb.setFromAxisAngle(XV, -.03)); fov = 44 }
    else if (!this.helm && this.view === 1) { this.cockpit = true; p.copy(s.hull.localToWorld(T3(0, .54, -.56))); qa.copy(s.o.quaternion).multiply(qb.setFromAxisAngle(XV, -.10)); fov = 72 }
    else { const q = qb.setFromEuler(eu.set(s.pitch * .72 - .06, s.yaw - s.yv * .10, 0, 'YXZ')), d = this.cl === 'fight' || this.cl === 'charge' || this.cl === 'grab' ? 11.5 : 8.6; const sd = snap ? this.side = 0 : this.shoulder(dt, q); p.set(sd * 3.5, 2.75 + Math.abs(sd) * .9, d + .7).applyQuaternion(q).add(s.pos); look.set(sd * 3.1, 2.2 + Math.abs(sd) * .5, -8).applyQuaternion(q).add(s.pos); const h = height(p.x, p.z) + .7; if (p.y < h) p.y = h; if (this.mode === 'dive') this.around(p, look, dt, snap); if (this.focus) look.lerp(this.focus, .45); { const T = this.shot?.T ?? (this.scanning ? this.scanT : null); if (T) { look.sub(p).setLength(20).add(p).lerp(T3().subVectors(T.pos, p).setLength(20).add(p), this.shot ? .8 : .6); fov = 62 - (this.shot ? 30 : 20) * smooth(5, 1.2, T.r * 40 / Math.max(6, T.pos.distanceTo(p))) } } m4.lookAt(p, look, UPV); qa.setFromRotationMatrix(m4) }
    if(this.mode==='dive' && this.helm?.camera(p,look)){
      rig=true;fov=56
      p.y=Math.max(p.y,height(p.x,p.z)+.7)
      if(!this.helm.opening&&!this.floe&&!this.salvage){
        const anchor=this.k3.copy(s.pos);anchor.y+=.4
        p.lerpVectors(anchor,p,this.arm1(anchor,p,.65))
      }
      m4.lookAt(p,look,UPV);qa.setFromRotationMatrix(m4)
    }
    { const D = this.dv; if (D.ice.group.visible && !this.cockpit && !rig) { p.y = Math.min(p.y, D.ice.roof(p.x, p.z) - .7, -.9); m4.lookAt(p, look, UPV); qa.setFromRotationMatrix(m4) } } const rigid = this.cockpit || rig; { const Q = this.dv.c2; if (Q && Q.wings.k > .01 && this.mode === 'dive' && !rig) fov += 15 * smooth(6, 13, s.vel.length()) * Q.wings.k /* 滑得越快視野越開 */ } if (this.mode === 'dive' && !rigid) qa.multiply(qb.setFromAxisAngle(XV, -.062)); /* 潛艇抬高一點，最下緣留給字幕 */ if (this.mode === 'dive' && rigid !== this.wasRigid) snap = true; this.wasRigid = rigid; const k = snap ? 1 : rigid ? 1 - Math.exp(-dt * 16) : 1 - Math.exp(-dt * (this.mode === 'dive' ? 5.5 : 1.6)); if (rigid && !snap && (this.camP.distanceTo(p) < .8 || this.helm && !this.helm.opening && !this.dv.c2?.cine)) { this.camP.copy(p); this.camQ.slerp(qa, 1 - Math.exp(-dt * 14)) } else { if (!rigid && this.mode === 'dive') this.camP.addScaledVector(s.vel, dt * (this.shot ? .06 : .82)); this.camP.lerp(p, k); this.camQ.slerp(qa, k) }
    if (!this.voyage && this.mode === 'dive') { const h = height(this.camP.x, this.camP.z) + (this.cockpit ? .3 : .6); if (this.camP.y < h) this.camP.y = h } /* 任何鏡頭都不鑽進海床 */
    c.position.copy(this.camP); c.quaternion.copy(this.camQ); if (this.mode === 'dive' && !rigid) { /* 最後一關：鏡頭和潛艇之間有東西，就沿著同一條線靠近潛艇，構圖不變、只是變大 */ const a = this.k3.set(0, .5, 0).add(s.pos), soft = this.arm1(a, this.camP, 1.3), hard = this.arm1(a, this.camP, .42); this.armK = snap ? soft : Math.min(damp(this.armK, soft, soft < this.armK ? 7 : 1.5, dt), hard); c.position.lerpVectors(a, this.camP, this.armK) } else this.armK = 1; if (this.shake > 0) { const a = this.shake * (rigid ? .05 : .18); c.position.add(this.k5.set(noise2(this.t * 19, 1) * a, noise2(this.t * 21, 5) * a, noise2(this.t * 17, 9) * a)); c.rotateZ(noise2(this.t * 13, 3) * this.shake * .02) } c.fov = snap ? fov : damp(c.fov, fov, 3, dt); c.updateProjectionMatrix(); c.updateMatrixWorld()
  }

  // ───────── 介面 ─────────
  private pv = V()
  /** 算出標記在畫面上的位置，寫進 o */
  private proj<T extends { x: number; y: number; edge: number | null }>(p: V3, o: T): T { const v = this.pv.copy(p).project(this.cam), W = VP.w, H = VP.h, bh = v.z > 1; let x = (v.x * .5 + .5) * W, y = (-v.y * .5 + .5) * H; if (bh) { x = W - x; y = H - y } const mx = 74, mt = 74, mb = 46, off = bh || x < mx || x > W - mx || y < mt || y > H - mb; let edge: number | null = null; if (off) { let dx = x - W / 2, dy = y - H / 2; if (bh && Math.abs(dy) < 40 && Math.abs(dx) < 40) dy = H; const k = Math.min((W / 2 - mx) / Math.max(1, Math.abs(dx)), (H / 2 - 74) / Math.max(1, Math.abs(dy))); x = W / 2 + dx * k; y = H / 2 + dy * k; edge = Math.atan2(dy, dx); /* 箭頭不壓在按鈕、搖桿、壓載桿、小地圖上 */ if (x > W - 222 && y < 134) y = 134; const R = W - 268, B = H - 196; if (x > R && y > B) { if (x - R < y - B) x = R; else y = B } if (x < 236 && y > H - 172) { if (236 - x < y - H + 172) x = 236; else y = H - 172 } if (x < 128) x = 128 } o.x = x; o.y = y; o.edge = edge; return o }
  /** 標記正好被自己的潛艇擋住時，移到船頂上方，字才看得到 */
  private clear<T extends { x: number; y: number; edge: number | null }>(q: T): T { if (this.view === 1 || this.arm || this.dv.film.on) return q; const p = this.pv.copy(this.sub.pos).project(this.cam); if (p.z > 1) return q; const W = VP.w, H = VP.h, x = (p.x * .5 + .5) * W, y = (-p.y * .5 + .5) * H, r = H * .15; if (Math.abs(q.x - x) < r * 1.25 && q.y > y - r * 1.05 && q.y < y + r * 1.7) { if (q.edge === null) q.y = y - r * 1.05 - 22; else q.x = x + (q.x < x ? -1 : 1) * r * 1.6 } return q }
  /** 現在要亮的唯一目標：自己插的標記 > 該回去了 > 最近的一個（換目標要明顯更近才換，不會跳來跳去） */
  private lit = V(0, 1e4, 0); private near: { p: V3; txt: string; k: 'o' | 's' | 'w' } | null = null
  private airO: { p: V3; txt: string; k: 'o' | 's' | 'w' } = { p: V(), txt: '', k: 'o' }
  private wayO: { p: V3; txt: string; k: 'o' | 's' | 'w' } = { p: V(), txt: '', k: 'w' }
  private pickGoal() {
    this.near = null; if (this.tut && !this.got.size) { this.tutO.p = this.life.turtle0.o.position; return this.tutO } /* 第一個目標就是眼前那隻海龜 */ const s = this.sub.pos, home = this.objs.find(isHome); let b = home ?? null, c: typeof b = null
    if (!b) { let bd = 1e9, cd = 9; for (const o of this.objs) { if (o.x && this.objs.length > 1) continue /* 稀客只是順便 */; const d = o.p.distanceTo(s), e = o.p.distanceTo(this.lit); if (d < bd) { bd = d; b = o } if (e < cd) { cd = e; c = o } } if (c && b && c !== b && bd > c.p.distanceTo(s) * .65 - 2) b = c }
    if (this.air && !home) { this.airO.p.set(s.x + this.sub.fwd.x * 3, -1, s.z + this.sub.fwd.z * 3); return this.airO } /* 沒氣了：往上 */ if (b) this.lit.copy(b.p); this.near = b; if (this.way) { this.wayO.p = this.way; if (!home && !this.cl) return this.wayO } return b
  }
  /** 碼頭與潛航控制 */
  /** 基地頁：外觀和展廳裡面輪流看，點畫面就換 */ private inHall = false; private hvT = 0; private gb = V(); private hallTick(dt: number) { if (this.mode !== 'dock' || this.tab !== 'base' || !this.dv.hall.lv) { this.hvT = 0; this.inHall = false; return } this.hvT += dt; if (this.hvT > (this.inHall ? 15 : 7)) this.hallTog() } private hallTog() { if (this.mode !== 'dock' || this.tab !== 'base' || !this.dv.hall.lv) return; this.inHall = !this.inHall; this.hvT = 0; this.snapCam = true }
  private sonarShown = false
  private askS = false
  private ventPick = V()
  /** 拍完四種後，一條大鯊魚的影子從前面慢慢游過去：下一潛就會遇到牠 */
  private tz = -1; private tzY = 0; private tzOn = false
  private tzH = 0; private ahead(p: THREE.Vector3) { const s = this.sub, v = T3().subVectors(p, s.pos), d = Math.hypot(v.x, v.z); return d < 34 && (v.x * -Math.sin(s.yaw) + v.z * -Math.cos(s.yaw)) / d > .55 }
  private teaseTick(dt: number) {
    if (this.tz < 0) return; const L = this.life, w = L.shark, o = w.o as THREE.Mesh, s = this.sub, T = 10, mat = o.material as THREE.MeshStandardMaterial; this.tz += dt; if (this.tz >= T || this.mode !== 'dive') { this.tz = -1; L.sharkT.on = true; mat.color.setScalar(1); o.scale.setScalar(1); o.position.set(WRECK.x - 26, WRECK.floor + 14, WRECK.z - 12); return }
    this.tzY += Math.atan2(Math.sin(s.yaw - this.tzY), Math.cos(s.yaw - this.tzY)) * Math.min(1, dt * 1.2); const k = this.tz / T, a = this.tzY, f = T3(-Math.sin(a), 0, -Math.cos(a)), r = T3(Math.cos(a), 0, -Math.sin(a)), d = 17 + Math.sin(k * Math.PI) * -4; o.position.copy(s.pos).addScaledVector(f, d).addScaledVector(r, lerp(-25, 27, k)); { /* 跟蝠魟疊在一起會像一隻怪東西：畫面上高度太接近就從牠上方過 */ const c = this.cam.position, M = L.mantaT.pos, p = o.position, ds = Math.hypot(p.x - c.x, p.z - c.z), dm = Math.hypot(M.x - c.x, M.z - c.z), y = s.pos.y + 3 - k * 1.2, l = c.y + (M.y - c.y) / Math.max(4, dm) * ds, up = dm < 70 && Math.abs(y - l) < ds * .3 ? l + ds * .3 - y : 0; this.tzH = k < .02 ? up : damp(this.tzH, up, 1.4, dt) } o.position.y = clamp(s.pos.y + 3 + this.tzH - k * 1.2, height(o.position.x, o.position.z) + 2.5, Math.max(-3.5, height(o.position.x, o.position.z) + 2.5)); L.sharkT.on = false; o.visible = true; mat.color.setScalar(.03); o.scale.setScalar(2.7); w.v.copy(r).addScaledVector(f, .25 - k * .5).normalize(); m4.lookAt(w.v, T3(), T3(0, 1, 0)); o.quaternion.setFromRotationMatrix(m4); w.phase += dt * 3; w.ph!.value = w.phase
  }
  private stage() { this.hud.chartHint(!this.s.chart && !this.tut, this.tut === 2) }
  private tutO: { p: V3; txt: string; k: 'o' | 's' | 'w' } = { p: V(), txt: '', k: 'o' }
  private mkp: Mk[] = []; private mkN = 0; private mdN = -1; private mdT = ''; private mdF: unknown = null; private one: { p: V3; txt: string; k: 'o' | 's' | 'w' }[] = []; private rq = { x: 0, y: 0, edge: null as number | null }
  private mkAt() { return (this.mkp[this.mkN] ??= { x: 0, y: 0, k: 'o', txt: '', a: 1, edge: null }) }
  private blip = (v: number, T: Target) => { if (this.mkN > 11 || T === this.scanT) return; for (const o of this.objs) if (o.p === T.pos) return; const q = this.proj(T.pos, this.mkAt()); if (q.edge !== null) return; q.k = 'c'; q.txt = ''; q.a = clamp(v / 3) * .9; this.mkN++ }
  private ui(dt: number, m: number) {
    const s = this.sub, H = this.hud; const all = this.stN++ % 3 === 0 /* 介面集中在同一格寫，一秒 20 次；其他格不碰，瀏覽器就不用重算樣式和重畫 */, num = this.stN % 9 === 1; H.near = !all; if (all) H.pulse(dt * 3); if (num) { /* 數字一秒換六七次就夠看，版面一秒最多重排這麼多次 */ this.stage(); H.gauges(m, this.rating, this.o2 / 100, this.pw / 100, this.hp / 100) } if (all) H.putStick(); if (all || this.inp.lh) H.setLever(this.inp.lever); if (this.way) { const w = this.way; if (Math.hypot(w.x - s.pos.x, w.z - s.pos.z) < 7) { this.way = null; this.snd.play('scanok', .7) } } const F = this.pickGoal(); this.tg = F ? F.p : null; if (this.stN % 6 === 1 || (all && this.sonarR >= 0)) { const V1 = this.mapView(); this.one.length = 0; if (F) this.one.push(F); V1.objs = this.one; this.map.drawMini(V1, dt * (this.sonarR >= 0 ? 3 : 6)) } this.mkN = 0
    const f = this.dv.film, u = this.pick || this.arm ? '' : this.dv.use
    H.useBtn(u, u === 'wing' && this.dv.c2!.wings.on)
    H.actions(!!(this.pick || this.arm), this.btnFilm, f.on)
    /* 一次只亮一個目標；其餘的用聲納問了才出現幾秒，而且只是沒有數字的小點 */ const on = !!this.scanT && !this.fall && !this.shot && this.proj(this.scanT.pos, this.rq).edge === null /* 取景框真的畫得出來 */; if (F && !(on && F.p === this.scanT!.pos)) { const q = this.clear(this.proj(F.p, this.mkAt())), d = Math.round(F.p.distanceTo(s.pos)); H.placeMarker(q); q.k = F.k; if (d !== this.mdN && (num || F !== this.mdF)) { this.mdN = d; this.mdF = F; this.mdT = `${d.toLocaleString('en')} m` } q.txt = this.mdT; q.a = 1; this.mkN++ } if (this.way && F !== this.wayO) { /* 自己插的標記：該回船的時候退成第二個，還是看得到方向 */ const q = this.clear(this.proj(this.way, this.mkAt())); H.placeMarker(q); q.k = 'w'; q.txt = ''; q.a = .8; this.mkN++ }
    const asked = !this.tut && this.sonarT < 9; for (const o of this.objs) { if (o === F || (!asked && !o.x && !(this.way && o === this.near)) || (this.scanT && o.p === this.scanT.pos)) continue; const q = this.proj(o.p, this.mkAt()); if (q.edge === null) { q.k = 'd'; q.txt = ''; q.a = asked ? clamp((9 - this.sonarT) / 2) * .8 : .6; this.mkN++ } }
    if (this.contacts.size && !(this.cl && this.cl !== 'rise')) this.contacts.forEach(this.blip); H.markers(this.mkp, this.mkN); H.finder(f.on, f.t, f.q, f.p, f.msg)
    const T = this.scanT, L2 = this.dv.c2?.cur; if (L2 && L2.settle >= 0 && !this.scanning && !this.shot) { /* 停著等：圈圈慢慢滿 */ const q = F?.p === L2.at && this.mkN ? this.mkp[0] : this.proj(L2.at, this.rq); if (q === this.rq) H.placeMarker(q); H.reticle(q.x, q.y, 92, '', L2.settle, true) } else if (T && !this.fall && !this.shot) { const q = this.rq, d = T.pos.distanceTo(this.cam.position), sz = clamp(T.r * 2.4 / d * VP.h / (2 * Math.tan(this.cam.fov * .00873)), 46, VP.h * .55), done = this.has(T.id); H.reticle(q.x, q.y, sz, (this.s.seen[T.id] ? SPECIES[T.id].zh : '？') + (done ? ' ✓' : ''), this.scanP, q.edge === null) } else if (this.arm) { const p = this.arm, q = this.proj(p.t, this.rq); H.reticle(q.x, q.y, 78, '', p.prog, true) } else H.reticle(0, 0, 0, '', 0, false)
    const cipher = this.dv.c2?.cipher
    if (cipher) { H.doing(false); H.hint(cipher.cue ?? '') }
    if (all || cipher) {
      H.controls(this.scanning, !!T && !this.got.has(T.id), !!T, !!this.arm, s.lamp, cipher ? !!cipher.cue : this.pw > 0, cipher ? !!cipher.cue : this.sonarT >= 2.2, (this.cl === 'grab' && this.pw > 0) || !!L2?.readyPing, this.view === 1)
      H.leverHidden(this.dropped)
    }
    if (all) { const q = !!F && !L2?.dark && !L2?.readyPing && (L2?.settle ?? -1) < 0 && !this.arm && !this.dv.film.on && !this.dv.c2?.tow && !this.dv.c2?.cine && !(T && on && !this.got.has(T.id)); H.aim(q && this.aimF && !this.aimV ? this.aimA : null, q ? this.aimV : 0) }
    this.scrT -= dt
    if (this.view === 1 && this.scrT < 0) {
      this.scrT = .2
      const panel = this.panel
      panel.blips.length = 0
      for (const k of this.contacts.keys()) {
        const x = k.pos.x - s.pos.x, z = k.pos.z - s.pos.z, a = Math.atan2(x, -z) + s.yaw, r = Math.min(1, Math.hypot(x, z) / 110)
        const b = this.radar[panel.blips.length] ??= { x: 0, y: 0, k: 1 }
        b.x = Math.sin(a) * r; b.y = -Math.cos(a) * r; panel.blips.push(b)
      }
      panel.o2 = this.o2 / 100; panel.pw = this.pw / 100; panel.hull = this.hp / 100; panel.rating = this.rating
      panel.warn = m > this.rating ? '超過耐壓' : this.o2 < 20 ? '氧氣不足' : this.pw < 15 ? '電力不足' : ''
      panel.head = ((-s.yaw * 57.2958) % 360 + 360) % 360
      s.draw(panel)
    }
    const z = m < 200 ? 0 : m < 1000 ? 1 : 2; if (z !== this.zone) { if (this.zone >= 0 && z > this.zone && !this.cl) H.toast(['', '中層帶', '深層帶'][z]); this.zone = z }
  }
  private scrT = 0
  private radar: { x: number; y: number; k: number }[] = []
  private panel = { o2: 0, pw: 0, hull: 0, rating: 0, warn: '', head: 0, blips: [] as typeof this.radar }
  render() { const r = this.r; r.info.reset(); { const sh = this.ocean.sun.shadow, ev = this.lod ? 3 : 2 /* 影子隔格更新 */; sh.autoUpdate = false; if (this.cam.position.y > -62 && this.shN++ % ev === 0) sh.needsUpdate = true } if (this.post) { const u = this.post.out.uniforms; u.ex.value = this.expo; u.bloom.value = this.ride ? .14 : this.floe ? .22 : this.salvage ? .085 : this.mission===7 ? .11 : .55; u.tm.value = this.t; u.wet.value = this.wet * this.wet; u.red.value = this.mode === 'fail' ? .5 : 0; u.blk.value = this.mode === 'fail' ? .35 : 0; u.fl.value = this.flash * this.flash; if (this.shot && !this.shot.done && this.shot.t > .3) this.snapshot(); this.post.render(this.scene, this.cam) } else { r.toneMappingExposure = this.expo * .9; if (this.shot && !this.shot.done && this.shot.t > .3) this.snapshot(); r.setRenderTarget(null); r.render(this.scene, this.cam) }

    this.stats.calls = r.info.render.calls; this.stats.tris = r.info.render.triangles }
}
type V3 = THREE.Vector3

const ALT = [[0, 0], [0, .42], [.6, .12], [-.6, .12], [0, .95], [1.25, .2], [-1.25, .2]], isHome = (o: { k: string }) => o.k === 's', BR3 = { fusilier: 4.5, angelfish: 6, turtle: 7, manta: 8 } as Partial<Record<SpeciesId, number>>, BR0 = { fusilier: 13, angelfish: 9, turtle: 9, manta: 13 } as typeof BR3
interface Job { o: THREE.Object3D; /** 哪幾關看得到；沒寫＝每一關 */ at?: number[]; /** 固定在哪裡 */ p?: THREE.Vector3 }
const NEAR = [2.5, 4, 6, 9, 13], THR = [1, 1.2, 1.4], XV = new THREE.Vector3(1, 0, 0), WRECKP = new THREE.Vector3(WRECK.x, WRECK.floor, WRECK.z), qb2 = new THREE.Quaternion(), UPV = new THREE.Vector3(0, 1, 0), m4 = new THREE.Matrix4(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), eu = new THREE.Euler()
const VENT_BASE = V(VENT.x, VENT.floor + 6, VENT.z), VENT_GOAL = V(VENT.x, VENT.floor + 14, VENT.z)
export { toUnits, SUN }
