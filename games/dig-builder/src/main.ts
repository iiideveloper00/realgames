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
import { load, outdated, sandbox, slotKey, store } from './core/save';
import { sick } from './core/ktx';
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
import { tuneShadow } from './core/shadow';
import { Game } from './game/game';

const canvas = document.getElementById('c') as HTMLCanvasElement, boot = document.getElementById('boot')!, bar = boot.querySelector('s')! as HTMLElement; const marks: [number, number][] = (window as any).__boot = []; const step = (p: number) => { bar.style.width = p + '%'; marks.push([p, performance.now()]); };
type Tier = 'low' | 'mid' | 'high';
/** 讓瀏覽器喘口氣：載入中按下去也要馬上有反應 */
const nap = (t = 0) => new Promise(r => setTimeout(r, t));
/** 放在入口網站的框裡：外層打開選單時整個停格，關上就從原地接著玩。一載入就開始聽，載入中送來的先記著 */
let outer = false, live: Game | null = null; window.addEventListener('message', e => { if (window.parent === window || e.source !== window.parent || e.origin !== location.origin || e.data?.type !== 'portal-pause') return; outer = !!e.data.paused; live?.freeze(outer); });
async function main() {
  const sv0 = load(), q0 = sv0.q, touch = matchMedia('(pointer:coarse)').matches, mem = (navigator as any).deviceMemory ?? 8; const kept = sv0.tier && today() - sv0.tier.d < 14 ? sv0.tier.t : null; let tier: Tier = q0 === 'auto' ? kept ?? (touch ? (mem <= 4 ? 'low' : 'mid') : 'high') : q0;
  const engine = new Engine(canvas, true, { powerPreference: 'high-performance', stencil: false, antialias: true, audioEngine: false } as any, false); engine.enableOfflineSupport = false; if (/Chrome\//.test(navigator.userAgent)) (engine as any)._features.forceBitmapOverHTMLImageElement = true; const scene = new Scene(engine); scene.skipPointerMovePicking = true; scene.skipPointerDownPicking = true; scene.skipPointerUpPicking = true; scene.autoClear = true; scene.useRightHandedSystem = false;
  step(12); const sky = new Sky(scene); const noise = new Texture('tex/noise.webp', scene, false, true, Texture.TRILINEAR_SAMPLINGMODE); const [arr, , dirt] = await Promise.all([loadArrays(scene, tier === 'low', tier === 'low' ? 2 : 6), initPhysics(scene), makeDirtMat(scene), sky.preload('clear')]); if (sick()) throw new Error('貼圖大半讀不到'); step(48);
  let ter: Terrain; const { mat, plugin } = makeTerrainMat(scene, arr[0], arr[1], noise, () => ter.stateTex); ter = new Terrain(scene, mat); await nap();
  const sg = new ShadowGenerator(tier === 'high' ? 2048 : 1024, sky.sun); sg.usePercentageCloserFiltering = true; sg.filteringQuality = tier === 'high' ? ShadowGenerator.QUALITY_HIGH : ShadowGenerator.QUALITY_MEDIUM; sg.bias = .0022; sg.normalBias = .018; sg.transparencyShadow = false; ter.sun = sky.sunDir; const slim = tuneShadow(sg, () => { let y = 0; for (const c of ter.chunks) if (c.y0 < y) y = c.y0; return y - 6; }); engine.onContextRestoredObservable.add(() => setTimeout(slim, 500)); const cast = (m: Mesh) => { sg.addShadowCaster(m, false); }; for (const c of ter.chunks) cast(c.lo);
  const fx = new SoilFX(scene, ter, dirt); cast(fx.mesh); const glass = new PBRMaterial('glass', scene); glass.albedoColor = new Color3(.05, .08, .09); glass.metallic = 0; glass.roughness = .06; glass.alpha = .32; glass.backFaceCulling = false; glass.maxSimultaneousLights = 1; const ghost = new PBRMaterial('ghost', scene); ghost.albedoColor = new Color3(0, 0, 0); ghost.emissiveColor = new Color3(.05, .32, .9); ghost.alpha = .38; ghost.metallic = 0; ghost.roughness = 1;
  const stat = makePaint(scene, noise, .35), bridge = makePaint(scene, noise, .12), people = makePaint(scene, noise, 0); step(60); await nap(); const scn = new Scenery(scene, ter, stat.mat, cast); step(66); await nap(); const str = new Structures(scene, bridge.mat, cast), water = new Water(scene, ter); step(74); await nap(); const crowd = new Crowd(scene, people.mat, (x, z, b) => (b ? deckY(x, z) : ter.groundAt(x, z)), cast);
  const hud = new Hud(), inp = new Input(canvas), snd = new Sound(); const ctx = { scene, ter, fx, paint: () => makePaint(scene, noise, 1), glass, dirt, cast, sfx: (n: string, v?: number, p?: number) => snd.play(n, v, p) }; const game = new Game(scene, ter, fx, sky, water, scn, str, crowd, plugin, ctx, hud, inp, snd, ghost); step(80); await nap(); void game.m.excavator; await nap(); void game.m.truck; step(84); await nap();
  const rain = new Rain(scene), samples = snd.prep();
  // 畫質
  let dpr = 1; const pace = new Pace({ scale: k => engine.setHardwareScalingLevel(1 / (dpr * k)), lower: () => { if (!auto || tier === 'low') return false; apply(tier === 'high' ? 'mid' : 'low'); game.save.tier = { t: tier, d: today() }; store(game.save); return true; } }); const apply = (t: Tier) => { tier = t; const R = { low: 1.0, mid: 1.35, high: 1.75 }[t]; dpr = Math.min(devicePixelRatio || 1, R); engine.setHardwareScalingLevel(1 / (dpr * pace.scale)); game.shadowR = { low: 18, mid: 22, high: 23 }[t]; const wide = (k: number) => { const r = game.shadowR * k; sky.sun.orthoLeft = -r; sky.sun.orthoRight = r; sky.sun.orthoTop = r; sky.sun.orthoBottom = -r; }; wide(shK); game.onShadowR = k => { shK = k; wide(k); }; sky.sun.shadowMinZ = 1; sky.sun.shadowMaxZ = 150; game.shadowEvery = { low: 3, mid: 2, high: 1 }[t]; sg.getShadowMap()!.refreshRate = 0; game.onShadow = () => sg.getShadowMap()!.resetRefreshCounter(); scn.tuftDensity({ low: .35, mid: .7, high: .75 }[t]); rain.amount({ low: .4, mid: .7, high: 1 }[t]); fx.limit = { low: 180, mid: 300, high: 420 }[t]; fx.puffs.scale = { low: .45, mid: .75, high: 1 }[t]; lod = { low: 20, mid: 30, high: 30 }[t]; engine.resize(); }; let lod = 40, shK = 1; apply(tier); game.onQuality = q => { apply(q === 'auto' ? (touch ? 'mid' : 'high') : q); auto = q === 'auto'; }; let auto = q0 === 'auto';
  await game.setup(1); step(94); game.state = 'title'; const inst = new SceneInstrumentation(scene); inst.captureFrameTime = true; inst.captureRenderTime = true; let manual = false, simMs = 0; if (sv0.eco) pace.setEco(true); game.onEco = v => pace.setEco(v);
  scene.physicsEnabled = false; const phys = (dt: number) => (scene.getPhysicsEngine() as any)._step(dt);   // 物理自己推進，和吊索力同步
  /** 材質凍結：不會變的參數不要每格重傳，處理器少一成多。換天氣、換場景時先解凍幾格 */
  let hot = 0; const thaw = () => { for (const m of scene.materials) if (m.isFrozen) m.unfreeze(); hot = 14; };
  const chill = () => { const no = new Set(scene.meshes.filter(m => m.isVerticesDataPresent('instanceColor')).map(m => m.material)); no.add(ghost); for (const m of scene.materials) if (m instanceof PBRMaterial && !no.has(m)) m.freeze(); };
  sky.onSet = thaw; game.onSetup = () => { thaw(); pace.wait(); };
  /** 吊東西要每格算；只剩三角錐會動時，兩格算一次就夠 */
  let open = false, pAcc = 0, pOdd = false; const move = (dt: number) => { if (game.active === 'port' && !scn.props.length) { pAcc = 0; return; } pAcc += dt; pOdd = !pOdd; if (game.active !== 'crane' && pOdd && dt < .025) return; phys(Math.min(.07, pAcc)); pAcc = 0; };
  const frame = (dt: number) => { if (hot > 0 && --hot === 0) chill(); const t = performance.now(); game.update(dt); ter.update(dt, game.cam.position, lod); if (game.state !== 'pause') move(dt); rain.update(game.cam.position); simMs = simMs * .95 + (performance.now() - t) * .05; scene.render(); };
  engine.runRenderLoop(() => { if (manual || !open) return; runFrame(game, pace, frame); });
  window.addEventListener('resize', () => engine.resize()); canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  /* 顯示晶片重來一次之後，不會每格更新的東西（草叢、停著的履帶、路燈）位置要補送，不然會消失 */ engine.onContextRestoredObservable.add(() => { for (const m of scene.meshes as Mesh[]) { if ((m as any)._thinInstanceDataStorage?.matrixData) m.thinInstanceBufferUpdated('matrix'); for (const k in (m as any)._userThinInstanceBuffersStorage?.data ?? {}) m.thinInstanceBufferUpdated(k); } thaw(); void sky.restore(); });
  /** 還沒出現過的東西（土塊、灰塵、雨、水花、車……）先畫一次，著色器在載入畫面後面編好，玩的時候才不會頓一下 */
  const draw = async () => {
    manual = true; const undo: (() => void)[] = [], rt = sg.getShadowMap() as any; rt.all = true; undo.push(() => { rt.all = false; });
    for (const m of scene.meshes as Mesh[]) { if (!m.getTotalVertices?.() || !m.material) continue; const thin = (m as any)._thinInstanceDataStorage?.matrixData as Float32Array | null, off = !m.isEnabled(); if (!off && !(thin && m.thinInstanceCount === 0)) continue; if (off) for (let q: any = m; q; q = q.parent) if (!q.isEnabled(false)) { const k = q; k.setEnabled(true); undo.push(() => k.setEnabled(false)); } if (thin && m.thinInstanceCount === 0) { m.thinInstanceCount = 1; (m as any)._markSubMeshesAsAttributesDirty(); undo.push(() => { m.thinInstanceCount = 0; }); } const a = m.alwaysSelectAsActiveMesh; m.alwaysSelectAsActiveMesh = true; undo.push(() => { m.alwaysSelectAsActiveMesh = a; }); }
    for (let i = 0; i < 60; i++) { sg.getShadowMap()!.resetRefreshCounter(); scene.render(); if (i > 1 && scene.isReady()) break; await new Promise(r => setTimeout(r, 25)); }
    for (const f of undo.reverse()) f(); slim(); pace.wait(); manual = false;
  };
  // 預熱全部留在載入畫面內，避免快速開工時和第一關搶主執行緒。
  const solid = () => (scene.meshes as Mesh[]).filter(m => m.material && m.getTotalVertices?.() > 0), check = (m: Mesh) => { const none = !!(m as any)._thinInstanceDataStorage?.matrixData && m.thinInstanceCount === 0; /* 沒實例的時候算過的條件不能沿用，不然第一個人走進畫面才補編 */ if (none) { m.thinInstanceCount = 1; (m as any)._markSubMeshesAsAttributesDirty(); } const r = m.isReady(true); if (none) m.thinInstanceCount = 0; return r; };
  const warmed = new WeakMap<Mesh, string>();
  const signature = (m: Mesh) => [m.material?.uniqueId, m.hasThinInstances, ...m.getVerticesDataKinds()].join('|');
  const ready = async (f: (m: Mesh) => boolean, ms = 7500) => {
    const until = performance.now() + ms, pending = solid().filter(f);
    do {
      for (let i = pending.length - 1; i >= 0; i--) if (check(pending[i])) {
        warmed.set(pending[i], signature(pending[i]));
        pending[i] = pending[pending.length - 1]; pending.pop();
      }
      if (!pending.length) return;
      await nap(15);
    } while (performance.now() < until);
  };
  await nap();
  for (const k of ['dozer', 'crane', 'piler', 'pump'] as const) {
    if (!game.has(k)) { void game.m[k]; await nap(); }
  }
  if (game.save.done >= 8) for (const _ of game.harbor.brew()) await nap();
  step(96); await game.title(-1, true); await samples;
  const visible = (m: Mesh) => m.name !== 'pdome';
  await ready(visible); step(98); await draw();
  game.warm = () => ready(m => visible(m) && warmed.get(m) !== signature(m), 1200);
  frame(.016); slim(); open = true; live = game; if (outer) game.freeze(true); step(100); if ((window as any).__tap) { await game.thawed(); const id = (document.querySelector('.menu .go') as HTMLElement | null)?.dataset.a; if (id) { hud.on(id, true); for (let i = 0; i < 300 && (game.state === 'title' || game.loading); i++) await nap(20); } } boot.classList.add('off'); setTimeout(() => boot.remove(), 900);
  const away = () => { game.flush(); game.pause(); snd.suspend(); }; window.addEventListener('pagehide', away); /* 別的分頁剛存過新進度：回到這一頁就重新載入，不拿舊的蓋掉新的 */ const again = () => { if (!document.hidden && outdated()) location.reload(); }; document.addEventListener('visibilitychange', again); window.addEventListener('focus', again); window.addEventListener('pageshow', () => { if (!document.hidden && !game.frozen) snd.resume(); });
  /* 有些瀏覽器要真的放開手指才肯出聲 */ window.addEventListener('pointerup', () => { if (snd.ctx && snd.ctx.state !== 'running' && !document.hidden && !game.frozen) snd.resume(); }, true);
  /* 手機直拿：遮住整個畫面並暫停，不會在看不到的地方計時 */ const up = matchMedia('(orientation:portrait) and (pointer:coarse)'); up.addEventListener('change', () => { if (up.matches && window.top === window) game.pause(); /* 在入口網站裡由外層管 */ });
  /* 只有 APK 裡才接：這個套件在網頁上也會聽「切到背景」，入口網站的假事件會被它當真，多跳一頁暫停 */ if ((window as any).Capacitor?.isNativePlatform?.()) import('@capacitor/app').then(({ App }) => { App.addListener('backButton', () => { if (!game.back()) App.exitApp(); }); App.addListener('appStateChange', s => { s.isActive ? snd.resume() : away(); }); App.addListener('pause', away); /* 來電、半遮住的視窗 */ App.addListener('resume', () => { if (!document.hidden) snd.resume(); }); }).catch(() => { });
  window.addEventListener('keydown', e => { if (e.code === 'Escape') game.back(); if (e.code === 'KeyC') hud.on('cam', true); });
  const texMB = () => { let b = 0; for (const t of engine.getLoadedTexturesCache()) { if ((t as any)._bytes) { b += (t as any)._bytes; continue; } const bpp = (t.type === 2 ? 2 : t.type === 1 ? 4 : 1) * (t.format === 6 ? 1 : 4); b += (t.width || 0) * (t.height || 0) * (t.depth || 1) * (t.isCube ? 6 : 1) * bpp * (t.generateMipMaps ? 1.33 : 1); } return b / 1048576; };
  /* 量測和測試用。外面的程式一碰到遊戲（跳關、機器人、改小鎮、直接拿 game），這個分頁就換到測試存檔，碰不到玩家的進度 */ (window as any).__game = { get key() { return slotKey(); }, get game() { sandbox(); return game; }, scene, engine, world, ter, apply, sky, snd, get tier() { return tier; }, pace, manual(v: boolean) { sandbox(); manual = v; pace.wait(); }, step(n = 1, dt = 1 / 30, render = false) { sandbox(); for (let i = 0; i < n; i++) { game.update(dt); ter.update(dt, game.cam.position, lod); phys(dt); rain.update(game.cam.position); if (render) scene.render(); } if (!render) scene.render(); }, town(k: string, seed = 1, wx = 'clear', find = -1, p?: string) { sandbox(); game.save.job = { day: 0, daily: false, k, seed, wx: wx as any, goal: 'safe', pay: 90000, par: 300, find, p }; }, build(ks: string[]) { sandbox(); game.save.town = ks.map((k, i) => ({ k, s: i + 1 })); }, goto: async (m: number, s = 0) => { sandbox(); hud.screen(null); await game.begin(m); if (s) await game.setup(m, s); }, stats() { const e = engine as any; return { tier, fps: +(1000 / pace.ft).toFixed(1), cap: pace.cap, scale: pace.scale, draws: inst.drawCallsCounter.lastSecAverage || inst.drawCallsCounter.current, tris: Math.round(scene.getActiveIndices() / 3), frameMs: +inst.frameTimeCounter.lastSecAverage.toFixed(2), simMs: +simMs.toFixed(2), soilMs: +ter.soil.lastMs.toFixed(2), tiles: ter.soil.activeTiles, meshMs: +ter.meshMs.toFixed(2), texMB: +texMB().toFixed(1), verts: scene.getTotalVertices(), w: e.getRenderWidth(), h: e.getRenderHeight(), clods: fx.count }; } };
}
main().catch(e => { console.error(String(e?.stack ?? e)); (window as any).__bootErr = 1; (window as any).__fail?.(); });
