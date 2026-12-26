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
import { load, store } from './core/save';
import { today } from './game/jobs';
import { Terrain } from './world/terrain';
import { bg, dropImages, loadArrays, makeTerrainMat, world } from './world/terrainMat';
import { makeDirtMat, SoilFX } from './world/soilfx';
import { Sky } from './world/sky';
import { Water } from './world/water';
import { Scenery } from './world/scenery';
import { deckY, Structures } from './world/structures';
import { Rain } from './world/rain';
import { Crowd } from './world/crowd';
import { initPhysics } from './world/physics';
import { makePaint } from './geo/machineMat';
import { Game } from './game/game';

const canvas = document.getElementById('c') as HTMLCanvasElement, boot = document.getElementById('boot')!, bar = boot.querySelector('s')! as HTMLElement; const marks: [number, number][] = (window as any).__boot = []; const step = (p: number) => { bar.style.width = p + '%'; marks.push([p, performance.now()]); };
type Tier = 'low' | 'mid' | 'high';
/** 讓瀏覽器喘口氣：載入中按下去也要馬上有反應 */
const nap = (t = 0) => new Promise(r => setTimeout(r, t));
async function main() {
  const sv0 = load(), q0 = sv0.q, touch = matchMedia('(pointer:coarse)').matches, mem = (navigator as any).deviceMemory ?? 8; const kept = sv0.tier && today() - sv0.tier.d < 14 ? sv0.tier.t : null; let tier: Tier = q0 === 'auto' ? kept ?? (touch ? (mem <= 4 ? 'low' : 'mid') : 'high') : q0;
  const engine = new Engine(canvas, true, { powerPreference: 'high-performance', stencil: false, antialias: true, audioEngine: false } as any, false); engine.enableOfflineSupport = false; if (bg) (engine as any)._features.forceBitmapOverHTMLImageElement = true; const scene = new Scene(engine); scene.skipPointerMovePicking = true; scene.skipPointerDownPicking = true; scene.skipPointerUpPicking = true; scene.autoClear = true; scene.useRightHandedSystem = false;
  step(12); const sky = new Sky(scene); const noise = new Texture('tex/noise.webp', scene, false, true, Texture.TRILINEAR_SAMPLINGMODE); const [arr, , dirt] = await Promise.all([loadArrays(scene, tier === 'low' ? 512 : 1024, tier === 'low' ? 2 : 6), initPhysics(scene), makeDirtMat(scene), sky.preload('clear')]); dropImages(); step(48);
  let ter: Terrain; const { mat, plugin } = makeTerrainMat(scene, arr[0], arr[1], noise, () => ter.stateTex); ter = new Terrain(scene, mat); await nap();
  const sg = new ShadowGenerator(tier === 'high' ? 2048 : 1024, sky.sun); sg.usePercentageCloserFiltering = true; sg.filteringQuality = tier === 'high' ? ShadowGenerator.QUALITY_HIGH : ShadowGenerator.QUALITY_MEDIUM; sg.bias = .0022; sg.normalBias = .018; sg.transparencyShadow = false; const cast = (m: Mesh) => { sg.addShadowCaster(m, false); }; for (const c of ter.chunks) { cast(c.hi); cast(c.lo); }
  const fx = new SoilFX(scene, ter, dirt); cast(fx.mesh); const glass = new PBRMaterial('glass', scene); glass.albedoColor = new Color3(.05, .08, .09); glass.metallic = 0; glass.roughness = .06; glass.alpha = .32; glass.backFaceCulling = false; glass.maxSimultaneousLights = 1; const ghost = new PBRMaterial('ghost', scene); ghost.albedoColor = new Color3(0, 0, 0); ghost.emissiveColor = new Color3(.05, .32, .9); ghost.alpha = .38; ghost.metallic = 0; ghost.roughness = 1;
  const stat = makePaint(scene, noise, .35), bridge = makePaint(scene, noise, .12), people = makePaint(scene, noise, 0); step(60); await nap(); const scn = new Scenery(scene, ter, stat.mat, cast); step(66); await nap(); const str = new Structures(scene, bridge.mat, cast), water = new Water(scene, ter); step(74); await nap(); const crowd = new Crowd(scene, people.mat, (x, z, b) => (b ? deckY(x, z) : ter.groundAt(x, z)), cast);
  const hud = new Hud(), inp = new Input(canvas), snd = new Sound(); const ctx = { scene, ter, fx, paint: () => makePaint(scene, noise, 1), glass, dirt, cast, sfx: (n: string, v?: number, p?: number) => snd.play(n, v, p) }; const game = new Game(scene, ter, fx, sky, water, scn, str, crowd, plugin, ctx, hud, inp, snd, ghost); step(80); await nap(); void game.m.excavator; await nap(); void game.m.truck; step(84); await nap();
  const rain = new Rain(scene);
  // 畫質
  let dpr = 1; const apply = (t: Tier) => { tier = t; const R = { low: 1.0, mid: 1.35, high: 1.75 }[t]; dpr = Math.min(devicePixelRatio || 1, R); engine.setHardwareScalingLevel(1 / dpr); game.shadowR = { low: 18, mid: 22, high: 23 }[t]; const r = game.shadowR; sky.sun.orthoLeft = -r; sky.sun.orthoRight = r; sky.sun.orthoTop = r; sky.sun.orthoBottom = -r; sky.sun.shadowMinZ = 1; sky.sun.shadowMaxZ = 130; game.shadowEvery = { low: 3, mid: 2, high: 1 }[t]; sg.getShadowMap()!.refreshRate = 0; game.onShadow = () => sg.getShadowMap()!.resetRefreshCounter(); scn.tuftDensity({ low: .35, mid: .7, high: .75 }[t]); rain.amount({ low: .4, mid: .7, high: 1 }[t]); fx.limit = { low: 180, mid: 300, high: 420 }[t]; fx.puffs.scale = { low: .45, mid: .75, high: 1 }[t]; lod = { low: 20, mid: 30, high: 30 }[t]; engine.resize(); }; let lod = 40; apply(tier); game.onQuality = q => { apply(q === 'auto' ? (touch ? 'mid' : 'high') : q); auto = q === 'auto'; }; let auto = q0 === 'auto';
  await game.setup(1); step(94); game.state = 'title'; const inst = new SceneInstrumentation(scene); inst.captureFrameTime = true; inst.captureRenderTime = true; let slow = 0, ft = 16, last = performance.now(), warm = 0, manual = false, simMs = 0;
  scene.physicsEnabled = false; const phys = (dt: number) => (scene.getPhysicsEngine() as any)._step(dt);   // 物理自己推進，和吊索力同步
  /** 材質凍結：不會變的參數不要每格重傳，處理器少一成多。換天氣、換場景時先解凍幾格 */
  let hot = 0; const thaw = () => { for (const m of scene.materials) if (m.isFrozen) m.unfreeze(); hot = 14; };
  const chill = () => { const no = new Set(scene.meshes.filter(m => m.isVerticesDataPresent('instanceColor')).map(m => m.material)); no.add(ghost); for (const m of scene.materials) if (m instanceof PBRMaterial && !no.has(m)) m.freeze(); };
  sky.onSet = thaw; game.onSetup = thaw;
  /** 吊東西要每格算；只剩三角錐會動時，兩格算一次就夠 */
  let open = false, pAcc = 0, pOdd = false; const move = (dt: number) => { pAcc += dt; pOdd = !pOdd; if (game.active !== 'crane' && pOdd) return; phys(Math.min(.07, pAcc)); pAcc = 0; };
  const frame = (dt: number) => { if (hot > 0 && --hot === 0) chill(); const t = performance.now(); game.update(dt); ter.update(dt, game.cam.position, lod); if (game.state !== 'pause') move(dt); rain.update(game.cam.position); simMs = simMs * .95 + (performance.now() - t) * .05; scene.render(); };
  engine.runRenderLoop(() => { if (manual || !open) return; const n = performance.now(), raw = n - last; if (raw < 10) return; /* 120Hz 螢幕也只跑 60，省電不發燙 */ last = n; if (document.hidden || game.loading) return; frame(Math.min(.05, raw / 1000)); if (raw < 200) ft = ft * .96 + raw * .04; warm += raw; if (auto && warm > 6000 && (game.state === 'play' || game.state === 'free')) { if (ft > 36) slow += raw; else slow = Math.max(0, slow - raw); if (slow > 3500) { slow = 0; warm = 0; if (tier !== 'low') { apply(tier === 'high' ? 'mid' : 'low'); game.save.tier = { t: tier, d: today() }; store(game.save); } else if (dpr > .8) { dpr = .75; engine.setHardwareScalingLevel(1 / dpr); } } } });
  window.addEventListener('resize', () => engine.resize()); canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  /** 還沒出現過的東西（土塊、灰塵、雨、水花、車……）先畫一次，著色器在載入畫面後面編好，玩的時候才不會頓一下 */
  const draw = async () => {
    manual = true; const undo: (() => void)[] = [];
    for (const m of scene.meshes as Mesh[]) { if (!m.getTotalVertices?.() || !m.material) continue; const thin = (m as any)._thinInstanceDataStorage?.matrixData as Float32Array | null, off = !m.isEnabled(); if (!off && !(thin && m.thinInstanceCount === 0)) continue; if (off) for (let q: any = m; q; q = q.parent) if (!q.isEnabled(false)) { const k = q; k.setEnabled(true); undo.push(() => k.setEnabled(false)); } if (thin && m.thinInstanceCount === 0) { m.thinInstanceCount = 1; undo.push(() => { m.thinInstanceCount = 0; }); } const a = m.alwaysSelectAsActiveMesh; m.alwaysSelectAsActiveMesh = true; undo.push(() => { m.alwaysSelectAsActiveMesh = a; }); }
    for (let i = 0; i < 60; i++) { sg.getShadowMap()!.resetRefreshCounter(); scene.render(); if (i > 1 && scene.isReady()) break; await new Promise(r => setTimeout(r, 25)); }
    for (const f of undo.reverse()) f(); last = performance.now(); manual = false;
  };
  /** 首頁看得到的先編好就開門；其他機具、雨、水花在首頁背後一件一件編，按下開工時黑幕後面收尾 */
  const solid = () => (scene.meshes as Mesh[]).filter(m => m.material && m.getTotalVertices?.() > 0), check = (m: Mesh) => { const none = !!(m as any)._thinInstanceDataStorage?.matrixData && m.thinInstanceCount === 0; if (none) m.thinInstanceCount = 1; const r = m.isReady(true); if (none) m.thinInstanceCount = 0; return r; }; let rush = false;
  const ready = async (f: (m: Mesh) => boolean) => { for (let i = 0; i < 500; i++) { let ok = true; for (const m of solid()) if (f(m) && !check(m)) ok = false; if (ok) return; await nap(15); } };
  const brew = async () => { await nap(300); for (const k of ['dozer', 'crane', 'piler', 'pump'] as const) if (!game.has(k)) { void game.m[k]; await nap(rush ? 0 : 120); } for (const m of solid()) { const t = performance.now(); check(m); if (!rush && performance.now() - t > 1.5) await nap(90); } await ready(() => true); };
  await nap(); await ready(m => m.isEnabled()); step(98); await nap(); await game.title(-1, true); await nap(); frame(.016); last = performance.now(); open = true; const warming = snd.prep().then(brew); let drawn = false; game.ready = async () => { if (drawn) return; drawn = true; rush = true; await Promise.race([warming, nap(6000)]); await draw(); }; step(100); if ((window as any).__tap) { const id = (document.querySelector('.menu .go') as HTMLElement | null)?.dataset.a; if (id) { hud.on(id, true); for (let i = 0; i < 300 && (game.state === 'title' || game.loading); i++) await nap(20); } } boot.classList.add('off'); setTimeout(() => boot.remove(), 900);
  import('@capacitor/app').then(({ App }) => { App.addListener('backButton', () => { if (!game.back()) App.exitApp(); }); App.addListener('appStateChange', s => { if (!s.isActive) { game.flush(); game.pause(); snd.suspend(); } else snd.resume(); }); }).catch(() => { });
  window.addEventListener('keydown', e => { if (e.code === 'Escape') game.back(); if (e.code === 'KeyC') hud.on('cam', true); });
  const texMB = () => { let b = 0; for (const t of engine.getLoadedTexturesCache()) { const bpp = (t.type === 2 ? 2 : t.type === 1 ? 4 : 1) * (t.format === 6 ? 1 : 4); b += (t.width || 0) * (t.height || 0) * (t.depth || 1) * (t.isCube ? 6 : 1) * bpp * (t.generateMipMaps ? 1.33 : 1); } return b / 1048576; };
  (window as any).__game = { game, scene, engine, world, ter, apply, sky, snd, get tier() { return tier; }, manual(v: boolean) { manual = v; last = performance.now(); }, step(n = 1, dt = 1 / 30, render = false) { for (let i = 0; i < n; i++) { game.update(dt); ter.update(dt, game.cam.position, lod); phys(dt); rain.update(game.cam.position); if (render) scene.render(); } if (!render) scene.render(); }, town(k: string, seed = 1, wx = 'clear', find = -1, p?: string) { game.save.job = { day: 0, daily: false, k, seed, wx: wx as any, goal: 'safe', pay: 90000, par: 300, find, p }; }, build(ks: string[]) { game.save.town = ks.map((k, i) => ({ k, s: i + 1 })); }, goto: async (m: number, s = 0) => { hud.screen(null); await game.begin(m); if (s) await game.setup(m, s); }, stats() { const e = engine as any; return { tier, fps: +(1000 / ft).toFixed(1), draws: inst.drawCallsCounter.lastSecAverage || inst.drawCallsCounter.current, tris: Math.round(scene.getActiveIndices() / 3), frameMs: +inst.frameTimeCounter.lastSecAverage.toFixed(2), simMs: +simMs.toFixed(2), soilMs: +ter.soil.lastMs.toFixed(2), tiles: ter.soil.activeTiles, meshMs: +ter.meshMs.toFixed(2), texMB: +texMB().toFixed(1), verts: scene.getTotalVertices(), w: e.getRenderWidth(), h: e.getRenderHeight(), clods: fx.count }; } };
}
main().catch(e => { console.error(String(e?.stack ?? e)); (window as any).__bootErr = 1; boot.innerHTML = '<div style="padding:24px;text-align:center;font-size:18px;line-height:1.7">開不起來，請重新整理。<br>這支手機的瀏覽器可能不支援 WebGL2。</div>'; });
