import { Engine } from '@babylonjs/core/Engines/engine';
import { Scene } from '@babylonjs/core/scene';
import '@babylonjs/core/Materials/Textures/Loaders/envTextureLoader';
import '@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent';
import '@babylonjs/core/Culling/ray';
import { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { SceneInstrumentation } from '@babylonjs/core/Instrumentation/sceneInstrumentation';
import { Hud } from './ui/hud';
import { Input } from './core/input';
import { Sound } from './core/audio';
import { fresh, load, outdated, recover, sandbox, slotKey, store } from './core/save';
import { sick, startDetail } from './core/ktx';
import { today } from './game/jobs';
import { Terrain } from './world/terrain';
import { loadArrays, makeTerrainMat, world } from './world/terrainMat';
import { makeDirtMat, SoilFX } from './world/soilfx';
import { Sky } from './world/sky';
import { Water } from './world/water';
import { Scenery } from './world/scenery';
import { deckY, Structures } from './world/structures';
import { Rain } from './world/rain';
import { Crowd } from './world/crowd';
import { initPhysics } from './world/physics';
import { makePaint } from './geo/machineMat';
import { Pace, runFrame } from './core/pace';
import { bootBudget, entry, inFrames, slow, timed } from './core/util';
import { tuneShadow } from './core/shadow';
import { Game } from './game/game';

const canvas = document.getElementById('c') as HTMLCanvasElement, boot = document.getElementById('boot')!, bar = boot.querySelector('s')! as HTMLElement; const marks: [number, number][] = (window as any).__boot = []; const step = (p: number) => { bar.style.width = p + '%'; marks.push([p, performance.now()]); /* 開好（100）之後不能再上鬧鐘，不然玩滿 60 秒會自己重新載入 */ if (p < 100) (window as any).__watchBoot?.(); };
type Tier = 'low' | 'mid' | 'high';
/** 讓瀏覽器喘口氣：載入中按下去也要馬上有反應 */
const nap = (t = 0) => new Promise(r => setTimeout(r, t));
/** 放在入口網站的框裡：外層打開選單時整個停格，關上就從原地接著玩。一載入就開始聽，載入中送來的先記著 */
let outer=false, nativeAway=false, lost=false, portrait=false, hidden=false, live:Game|null=null;
function syncPause() { live?.freeze(outer||nativeAway||lost||portrait||hidden); }
window.addEventListener('message', e => { if (window.parent === window || e.source !== window.parent || e.origin !== location.origin || e.data?.type !== 'portal-pause') return; outer = !!e.data.paused; syncPause(); });
async function main() {
  bootBudget(true);
  const ground = new Promise<Awaited<ReturnType<typeof import('./world/initial').initialGround>> | undefined>(resolve => {
    try {
      const worker = new Worker(new URL('./world/ground.worker.ts', import.meta.url), { type: 'module' });
      const timer = setTimeout(() => { worker.terminate(); resolve(undefined); }, 4000);
      worker.onmessage = e => { clearTimeout(timer); worker.terminate(); resolve(e.data); };
      worker.onerror = () => { clearTimeout(timer); worker.terminate(); resolve(undefined); };
    } catch { resolve(undefined); }
  });
  await recover();
  const sv0 = load(), q0 = sv0.q, touch = matchMedia('(pointer:coarse)').matches, mem = (navigator as any).deviceMemory ?? 8; const kept = sv0.tier && today() - sv0.tier.d < 14 ? sv0.tier.t : null; let tier: Tier = q0 === 'auto' ? kept ?? (touch ? (mem <= 4 ? 'low' : 'mid') : 'high') : q0;
  const engine = new Engine(canvas, true, { powerPreference: 'high-performance', stencil: false, antialias: true, audioEngine: false } as any, false); engine.enableOfflineSupport = false; if (/Chrome\//.test(navigator.userAgent)) (engine as any)._features.forceBitmapOverHTMLImageElement = true; const scene = new Scene(engine); scene.skipPointerMovePicking = true; scene.skipPointerDownPicking = true; scene.skipPointerUpPicking = true; scene.autoClear = true; scene.useRightHandedSystem = false;
  // Babylon 在 isEnabled 前仍會逐件查 LOD、頂點數及就緒狀態。陰影另有自己的 renderList。
  const visibleMeshes = { data: [] as Scene['meshes'], length: 0 };
  scene.getActiveMeshCandidates = () => {
    const meshes = scene.meshes, mask = scene.activeCamera?.layerMask ?? -1, out = visibleMeshes.data;
    let n = 0;
    for (let i = 0; i < meshes.length; i++) {
      const m = meshes[i];
      if ((m.layerMask & mask) && m.isEnabled()) out[n++] = m;
    }
    if (out.length > n) out.length = n;
    visibleMeshes.length = n;
    return visibleMeshes;
  };
  step(12); const sky = new Sky(scene); const noise = new Texture('tex/noise.webp', scene, false, true, Texture.TRILINEAR_SAMPLINGMODE); const snd = new Sound(), samples = snd.prep();
  await nap();
  const physics = initPhysics(scene), clear = sky.preload('clear');
  const [arr, dirt] = await Promise.all([loadArrays(scene, tier === 'low', tier === 'low' ? 2 : 6), makeDirtMat(scene)]); if (sick()) throw new Error('貼圖大半讀不到'); step(48);
  let ter: Terrain; const { mat, plugin } = makeTerrainMat(scene, arr[0], arr[1], noise, () => ter.stateTex); ter = new Terrain(scene, mat); await nap();
  const sg = new ShadowGenerator(tier === 'high' ? 2048 : 1024, sky.sun); sg.usePercentageCloserFiltering = true; sg.filteringQuality = tier === 'high' ? ShadowGenerator.QUALITY_HIGH : ShadowGenerator.QUALITY_MEDIUM; sg.bias = .0022; sg.normalBias = .018; sg.transparencyShadow = false; ter.sun = sky.sunDir; const slim = tuneShadow(sg, () => { let y = 0; for (const c of ter.chunks) if (c.y0 < y) y = c.y0; return y - 6; }); engine.onContextRestoredObservable.add(() => setTimeout(slim, 500)); const cast = (m: Mesh) => { sg.addShadowCaster(m, false); }; for (const c of ter.chunks) cast(c.lo);
  await nap();
  const fx = new SoilFX(scene, ter, dirt); cast(fx.mesh); const glass = new PBRMaterial('glass', scene); glass.albedoColor = new Color3(.05, .08, .09); glass.metallic = 0; glass.roughness = .06; glass.alpha = .32; glass.backFaceCulling = false; glass.maxSimultaneousLights = 1; const ghost = new PBRMaterial('ghost', scene); ghost.albedoColor = new Color3(0, 0, 0); ghost.emissiveColor = new Color3(.05, .32, .9); ghost.alpha = .38; ghost.metallic = 0; ghost.roughness = 1;
  const stat = makePaint(scene, noise, .35), bridge = makePaint(scene, noise, .12), people = makePaint(scene, noise, 0); step(60); await nap(); const scn = new Scenery(scene, ter, stat.mat, cast); await scn.build(ground.then(q=>q?.plants)); step(66); await nap(); const str = new Structures(scene, bridge.mat, cast), water = new Water(scene, ter); step(74); await nap(); const crowd = new Crowd(scene, people.mat, (x, z, b) => (b ? deckY(x, z) : ter.groundAt(x, z)), cast);
  const [initial] = await Promise.all([ground, physics, clear]);
  if (initial) ter.seed(initial);
  await nap();
  const hud = new Hud(), inp = new Input(canvas); const ctx = { scene, ter, fx, paint: () => makePaint(scene, noise, 1), glass, dirt, cast, sfx: (n: string, v?: number, p?: number) => snd.play(n, v, p) }; await nap();
  const game = new Game(scene, ter, fx, sky, water, scn, str, crowd, plugin, ctx, hud, inp, snd, ghost); step(80); await nap(); void game.m.truck; step(84); await nap();
  const rain = new Rain(scene);
  // 畫質
  let warmVersion = 0, dpr = 1; const pace = new Pace({ scale: k => engine.setHardwareScalingLevel(1 / (dpr * k)), lower: () => { if (!auto || tier === 'low') return false; apply(tier === 'high' ? 'mid' : 'low'); game.save.tier = { t: tier, d: today() }; store(game.save); return true; } }); const apply = (t: Tier) => { if (t !== tier) warmVersion++; tier = t; const R = { low: 1.0, mid: 1.35, high: 1.75 }[t]; dpr = Math.min(devicePixelRatio || 1, R); engine.setHardwareScalingLevel(1 / (dpr * pace.scale)); game.shadowR = { low: 18, mid: 22, high: 23 }[t]; const wide = (k: number) => { const r = game.shadowR * k; sky.sun.orthoLeft = -r; sky.sun.orthoRight = r; sky.sun.orthoTop = r; sky.sun.orthoBottom = -r; }; wide(shK); game.onShadowR = k => { shK = k; wide(k); }; sky.sun.shadowMinZ = 1; sky.sun.shadowMaxZ = 150; game.shadowEvery = { low: 3, mid: 2, high: 1 }[t]; sg.getShadowMap()!.refreshRate = 0; game.onShadow = () => sg.getShadowMap()!.resetRefreshCounter(); scn.tuftDensity({ low: .35, mid: .7, high: .75 }[t]); rain.amount({ low: .4, mid: .7, high: 1 }[t]); fx.limit = { low: 180, mid: 300, high: 420 }[t]; fx.puffs.scale = { low: .45, mid: .75, high: 1 }[t]; lod = { low: 20, mid: 30, high: 30 }[t]; engine.resize(); if (!game.loading) void game.warm?.(); }; let lod = 40, shK = 1; apply(tier); game.onQuality = q => { apply(q === 'auto' ? (touch ? 'mid' : 'high') : q); auto = q === 'auto'; }; let auto = q0 === 'auto';
  const inst = new SceneInstrumentation(scene); inst.captureFrameTime = true; let manual = false, simMs = 0; if (sv0.eco) pace.setEco(true); game.onEco = v => pace.setEco(v);
  scene.physicsEnabled = false; const phys = (dt: number) => (scene.getPhysicsEngine() as any)._step(dt);   // 物理自己推進，和吊索力同步
  /** 材質凍結：不會變的參數不要每格重傳，處理器少一成多。換天氣、換場景時先解凍幾格 */
  let hot = 0; const thaw = () => { for (const m of scene.materials) if (m.isFrozen) m.unfreeze(); hot = 14; };
  const chill = () => { const no = new Set(scene.meshes.filter(m => m.isVerticesDataPresent('instanceColor')).map(m => m.material)); no.add(ghost); for (const m of scene.materials) if (m instanceof PBRMaterial && !no.has(m)) m.freeze(); };
  sky.onSet = () => { thaw(); if (!game.loading) void game.warm?.(); }; game.onSetup = () => { warmRun++; thaw(); pace.wait(); };
  /** 吊東西要每格算；只剩三角錐會動時，兩格算一次就夠 */
  let open = false, pAcc = 0, pOdd = false; const move = (dt: number) => { if ((game.active === 'port' || game.park) && !scn.props.length) { pAcc = 0; return; } pAcc += dt; pOdd = !pOdd; if (game.active !== 'crane' && pOdd && dt < .025) return; phys(Math.min(.07, pAcc)); pAcc = 0; };
  let streaming = false;
  const frame = (dt: number) => {
    if (!streaming && !game.loading && (game.state === 'play' || game.state === 'free')) {
      streaming = true; const compact=touch && mem<=2 && tier==='low';
      void startDetail(compact).then(() => compact ? undefined : sky.detailReady()).catch(err => console.warn('環境光',err));
    }
    if (hot > 0 && --hot === 0) chill(); const t = performance.now();
    game.update(dt); let end = timed('update', t);
    if (game.state !== 'pause') {
      ter.update(dt, game.cam.position, lod); end = timed('terrain', end);
      const physicsAt = end; move(dt);
      // 點選吊掛後只加速這趟空檔。鋼索與物理同步走，掛上或放下就停。
      if (game.longLift) { game.update(dt); move(dt); }
      end = timed('physics', end); rain.update(game.cam.position); end = timed('rain', end); timed('physicsRain', physicsAt);
    }
    redraw=false; simMs = simMs * .95 + (end - t) * .05; scene.render(); timed('render', end);
  };
  let redraw=true;
  engine.runRenderLoop(() => { if (manual || !open) return;
    if(game.state==='pause' && !redraw) { pace.wait(1); return; }
    runFrame(game, pace, frame); });
  window.addEventListener('resize', () => { engine.resize(); redraw=true; });
  let recovery=0;
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault(); recovery++; lost=true; syncPause(); pace.wait();
  });
  /* 顯示晶片重來一次之後，不會每格更新的東西（草叢、停著的履帶、路燈）位置要補送，不然會消失 */ engine.onContextRestoredObservable.add(() => { for (const m of scene.meshes as Mesh[]) { if ((m as any)._thinInstanceDataStorage?.matrixData) m.thinInstanceBufferUpdated('matrix'); for (const k in (m as any)._userThinInstanceBuffersStorage?.data ?? {}) m.thinInstanceBufferUpdated(k); } warmVersion++; thaw();
    const epoch=recovery;
    void (async()=>{
      try {
        await Promise.resolve(); // 等各貼圖的 context restored 回呼更新 done
        await Promise.all(scene.textures.map(t=>(t as any).done));
        await sky.restore();
        await game.warm?.();
      } catch(err) { console.warn('恢復畫面',err); }
      finally { if(epoch===recovery){ lost=false; redraw=true; pace.wait(); syncPause(); } }
    })(); });
  /** 還沒出現過的東西（土塊、灰塵、雨、水花、車……）先畫一次，著色器在載入畫面後面編好，玩的時候才不會頓一下 */
  const draw = async () => {
    const undo: (() => void)[] = [], rt = sg.getShadowMap() as any;
    rt.all = true;
    try {
      const meshes = (scene.meshes as Mesh[]).filter(visible);
      await inFrames('prepareDraw', meshes.length, i => {
        const m = meshes[i];
        for (let q: any = m; q; q = q.parent) if (!q.isEnabled(false)) {
          const k = q; k.setEnabled(true); undo.push(() => k.setEnabled(false));
        }
        if (primeInstance(m)) undo.push(() => { m.thinInstanceCount = 0; });
        // 已啟用但在首頁鏡頭外的物件也要畫，包含同一個剛被打開的父節點下的其他零件。
        const a = m.alwaysSelectAsActiveMesh;
        m.alwaysSelectAsActiveMesh = true; undo.push(() => { m.alwaysSelectAsActiveMesh = a; });
      });
      const render = async () => {
        for (let i = 0; i < 60; i++) {
          await new Promise<void>(r => requestAnimationFrame(() => r()));
          const at = performance.now(); rt.resetRefreshCounter(); scene.render(); timed('warmRender', at);
          if (scene.isReady()) break;
        }
      };
      await render();
      // 第一斗土的長寬高各自改變，PBR 此時會多出 NONUNIFORMSCALING。
      const heap = game.m.excavator.soilMesh, scale = heap.scaling.clone();
      undo.push(() => { heap.scaling.copyFrom(scale); heap.computeWorldMatrix(true); });
      heap.scaling.set(.95, .4, .85); heap.computeWorldMatrix(true);
      await ready(m => m === heap);
      await render();
    } finally {
      for (const f of undo.reverse()) f();
      rt.all = false; slim(); pace.wait();
    }
  };
  // 預熱全部留在載入畫面內，避免快速開工時和第一關搶主執行緒。
  // 空批次也用實際網格的 THIN_INSTANCES 編譯，檢查或試畫後還原數量。
  const primeInstance = (m: Mesh) => {
    if (!(m as any)._thinInstanceDataStorage?.matrixData || m.thinInstanceCount !== 0) return;
    m.thinInstanceCount = 1; (m as any)._markSubMeshesAsAttributesDirty(); return true;
  };
  const warmed = new WeakMap<Mesh, string>();
  const signature = (m: Mesh) => [warmVersion, scene.environmentTexture?.uniqueId, m.material!.uniqueId, m.material!.transparencyMode, m.nonUniformScaling, m.hasThinInstances, ...m.getVerticesDataKinds()].join('|');
  let warmRun = 0, warmBudget = 7500;
  const ready = async (f: (m: Mesh) => boolean, ms = 7500) => {
    const run = ++warmRun;
    const until = performance.now() + ms, pending: Mesh[] = [], meshes = scene.meshes.slice() as Mesh[];
    await inFrames('filterWarm', meshes.length, i => {
      const m = meshes[i];
      if (run !== warmRun || m.isDisposed() || !f(m)) return;
      // 拆除場共用 puff 材質但改了透明模式。避免同幀快取或熱替換拿舊 effect 回報就緒。
      if (game.loading && m === fx.puffs.mesh) m.subMeshes[0].setEffect(null);
      pending.push(m);
    });
    do {
      const count = pending.length;
      await inFrames('ready', count, j => {
        const i = count - j - 1, mesh = pending[i];
        if (run === warmRun && !mesh.isDisposed()) {
          const empty = primeInstance(mesh);
          try { if (!mesh.isReady(true)) return; } finally { if (empty) mesh.thinInstanceCount = 0; }
          warmed.set(mesh, signature(mesh));
        }
        pending[i] = pending[pending.length - 1]; pending.pop();
      });
      if (run !== warmRun || !pending.length) return;
      await nap(15);
    } while (performance.now() < until);
  };
  await nap();
  // 網格備妥後，碰撞體和材質可以同時準備。
  const visible = (m: Mesh) => m.name !== 'pdome' && !!m.material && m.getTotalVertices?.() > 0;
  game.warm = () => ready(m => visible(m) && warmed.get(m) !== signature(m), warmBudget);
  step(94); game.state = 'title';
  step(96); await game.title(-1, true); await samples;
  // 在首頁建好音效節點，第一次觸控只喚醒已準備的音訊。
  try { snd.start(true); } catch { /* 只允許手勢建立音訊的裝置稍後重試 */ }
  await nap();
  step(98); await draw(); step(99); bootBudget(false); warmBudget = 1200;

  if ((window as any).__bootFailed) return;
  clearTimeout((window as any).__bootWatch);
  frame(.016); slim(); open = true; live = game;
  const up = matchMedia('(orientation:portrait) and (pointer:coarse)');
  const orient=()=>{ portrait=up.matches && window.top===window; syncPause(); };
  up.addEventListener('change',orient);
  const visibility=()=>{ hidden=document.hidden; syncPause(); };
  document.addEventListener('visibilitychange',e=>{if(e.isTrusted) visibility();});
  orient(); visibility(); step(100); try { sessionStorage.removeItem('dig:bootRetry'); } catch {} if ((window as any).__tap) { await game.thawed(); const id = game.bootAction(); if (id) { hud.on(id, true); for (let i = 0; i < 300 && (game.state === 'title' || game.loading); i++) await nap(20); } } boot.classList.add('off'); setTimeout(() => boot.remove(), 900);
  window.addEventListener('blur', () => { hud.drop(); inp.onCancelPoint?.(); });
  const away = () => { hidden=true; syncPause(); hud.drop(); if (game.state === 'play' || game.state === 'free') game.pause(); else game.flush(); snd.suspend(); }; window.addEventListener('pagehide', away); /* 別的分頁剛存過新進度：提醒玩家重新載入，不拿舊的蓋掉新的 */ const again = () => { if (!document.hidden && outdated()) { game.pause(); game.saveProblem(false); } }; document.addEventListener('visibilitychange', again); window.addEventListener('focus', again); window.addEventListener('pageshow', () => { visibility(); if (!document.hidden && !game.frozen) snd.resume(); });
  /* 有些瀏覽器要真的放開手指才肯出聲 */ window.addEventListener('pointerup', () => { if (snd.ctx && snd.ctx.state !== 'running' && !document.hidden && !game.frozen) snd.resume(); }, true);
  window.addEventListener('storage',again);
  /* 只有 APK 裡才接：這個套件在網頁上也會聽「切到背景」，入口網站的假事件會被它當真，多跳一頁暫停 */ if ((window as any).Capacitor?.isNativePlatform?.()) import('@capacitor/app').then(({ App }) => { App.addListener('backButton', () => { void game.nativeBack(() => void App.exitApp()); }); App.addListener('appStateChange', s => { nativeAway=!s.isActive; syncPause(); }); App.addListener('pause', ()=>{ nativeAway=true; syncPause(); }); /* 來電、半遮住的視窗 */ App.addListener('resume', () => { nativeAway=false; syncPause(); }); }).catch(() => { });
  window.addEventListener('keydown', e => { if (e.code === 'Escape') game.back(); });
  const texMB = () => { let b = 0; for (const t of engine.getLoadedTexturesCache()) { if ((t as any)._bytes) { b += (t as any)._bytes; continue; } const bpp = (t.type === 2 ? 2 : t.type === 1 ? 4 : 1) * (t.format === 6 ? 1 : 4); b += (t.width || 0) * (t.height || 0) * (t.depth || 1) * (t.isCube ? 6 : 1) * bpp * (t.generateMipMaps ? 1.33 : 1); } return b / 1048576; };
  const unlockTestLevel = (m: number) => {
    if(m===33 || m===34) {
      game.save.rescue.best ||= 1;
      if(m===34) game.save.park.junior ||= 1;
      m=32;
    }
    if (m === 32) game.save.tunnel.crossing ||= 1;
    if (m === 30 || m === 31 || m === 32) {
      game.save.done = Math.max(24,game.save.done);
      game.save.demolition.park ||= 1;
      if (m >= 31) game.save.tunnel.short ||= 1;
    }
    if (m === 28 || m === 29) {
      game.save.done = Math.max(24,game.save.done);
      if (m === 29) game.save.demolition.mural ||= 1;
    }
  };
  /* 量測和測試用。外面的程式一碰到遊戲（跳關、機器人、改小鎮、直接拿 game），這個分頁就換到測試存檔，碰不到玩家的進度 */ (window as any).__game = { get key() { return slotKey(); }, get game() { sandbox(); return game; }, slow, entry,
    fresh() { sandbox(); return fresh(); },
    async park(m=33,stage='') {
      sandbox();
      if(m!==33 && m!==34) throw Error('33 / 34');
      unlockTestLevel(m); hud.screen(null); await game.begin(m);
      if(game.mission!==m || !game.park) throw Error('未進樂園');
      if(stage) game.park.preview(stage);
      return game.state;
    },
    async rescue(stage='') {
      sandbox(); unlockTestLevel(32); hud.screen(null); await game.begin(32);
      if(game.mission!==32 || !game.rescue) throw Error('未進山路');
      if(stage) game.rescue.preview(stage);
      return game.state;
    },
    async tunnel(m: number, stage = '') {
      sandbox();
      if (m !== 30 && m !== 31) throw Error('30 / 31');
      unlockTestLevel(m); hud.screen(null); await game.begin(m);
      if (game.mission !== m || !game.tunnel) throw Error('未進隧道');
      if (stage) game.tunnel.preview(stage);
      return game.state;
    },
    async demolition(m: number, keep?: number) {
      sandbox(); unlockTestLevel(m);
      if (m !== 28 && m !== 29) throw Error('28 / 29');
      hud.screen(null); await game.begin(m);
      if (game.mission !== m || !game.demolition) throw Error('未進入拆除工地');
      if (keep !== undefined) game.demolition.preview(Math.max(0, Math.floor(keep)));
      return game.state;
    },
    get scene() { sandbox(); return scene; }, get engine() { sandbox(); return engine; },
    get world() { sandbox(); return world; }, get ter() { sandbox(); return ter; },
    get apply() { sandbox(); return apply; }, get sky() { sandbox(); return sky; },
    get snd() { sandbox(); return snd; }, get tier() { return tier; }, get pace() { sandbox(); return pace; }, manual(v: boolean) { sandbox(); manual = v; pace.wait(); }, step(n = 1, dt = 1 / 30, render = false) { sandbox(); for (let i = 0; i < n; i++) { game.update(dt); if (game.state !== 'pause') { ter.update(dt, game.cam.position, lod); phys(dt); rain.update(game.cam.position); } if (render) scene.render(); } if (!render) scene.render(); }, town(k: string, seed = 1, wx = 'clear', find = -1, p?: string) { sandbox(); game.save.job = { day: 0, daily: false, k, seed, wx: wx as any, goal: 'safe', pay: 90000, par: 300, find, p }; }, build(ks: string[]) { sandbox(); game.save.town = ks.map((k, i) => ({ k, s: i + 1 })); }, goto: async (m: number, s = 0) => { sandbox(); unlockTestLevel(m); hud.screen(null); await game.begin(m); if (s) await game.setup(m, s); }, stats() { const e = engine as any; return { tier, fps: +(1000 / pace.ft).toFixed(1), cap: pace.cap, scale: pace.scale, draws: inst.drawCallsCounter.lastSecAverage || inst.drawCallsCounter.current, tris: Math.round(scene.getActiveIndices() / 3), frameMs: +inst.frameTimeCounter.lastSecAverage.toFixed(2), simMs: +simMs.toFixed(2), soilMs: +ter.soil.lastMs.toFixed(2), tiles: ter.soil.activeTiles, meshMs: +ter.meshMs.toFixed(2), texMB: +texMB().toFixed(1), verts: scene.getTotalVertices(), w: e.getRenderWidth(), h: e.getRenderHeight(), clods: fx.count }; } };
}
main().catch(e => { console.error(String(e?.stack ?? e)); (window as any).__bootErr = 1; (window as any).__fail?.(); });
