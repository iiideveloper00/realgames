// 開發用：把遊戲裡的模型拍成去背小圖給介面用（node tools/bake.mjs）。正式版不會打包。
import * as THREE from 'three'
import { V } from '../core/math'
import { AntBody } from '../ants/rig'
import { AntRenderer } from '../ants/render'
import { foodMesh, readyFood, type FoodKind } from '../game/foodgeo'
import { PITS } from '../world/layout'
import { groundH } from '../world/sdf'
import { M } from '../world/materials'
import type { Game } from '../game/game'
import { SKIES, type SkyId } from '../world/skies'
import { later } from '../core/later'

/** 手動模式沒有主迴圈，排隊的準備工作不會自己前進：腳本要先叫 __later.hurry(true) */
Object.assign(window, { __later: later })
const W = 1280, H = 960
export function baker(g: Game) {
  const E = g.engine, S = E.scene, R = E.r, rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType }), cam = new THREE.PerspectiveCamera(22, W / H, 1, 6000), buf = new Uint16Array(W * H * 4), out: Record<string, string> = {}
  /** 只拍 list 裡的東西：c 是中心，r 是大小，yaw／pitch 是角度（度） */
  const shot = (id: string, list: THREE.Object3D[], c: THREE.Vector3, r: number, yaw: number, pitch: number, ex = 1) => {
    const on = (o: THREE.Object3D, v: boolean) => o.traverse((x) => { if (v) x.layers.enable(5); else x.layers.disable(5) }), fog = S.fog as THREE.FogExp2, d0 = fog.density, a = (yaw * Math.PI) / 180, p = (pitch * Math.PI) / 180, d = (r / Math.sin((11 * Math.PI) / 180)) * 1.08, sp = E.sun.position.clone(), st = E.sun.target.position.clone()
    list.forEach((o) => on(o, true)); E.sun.layers.enable(5); cam.layers.set(5); cam.position.set(c.x + Math.sin(a) * Math.cos(p) * d, c.y + Math.sin(p) * d, c.z + Math.cos(a) * Math.cos(p) * d); cam.near = d * 0.2; cam.far = d * 4; cam.updateProjectionMatrix(); cam.lookAt(c); cam.updateMatrixWorld(); E.sun.castShadow = false; E.sun.target.position.copy(c); E.sun.position.copy(c).add(V(Math.sin(a - 0.9), 1.1, Math.cos(a - 0.9)).multiplyScalar(200)); E.sun.updateMatrixWorld(); E.sun.target.updateMatrixWorld(); fog.density = 0
    const cc = R.getClearColor(new THREE.Color()), ca = R.getClearAlpha(); R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); R.render(S, cam); R.readRenderTargetPixels(rt, 0, 0, W, H, buf); R.setRenderTarget(null); R.setClearColor(cc, ca); list.forEach((o) => on(o, false)); E.sun.castShadow = true; fog.density = d0; E.sun.position.copy(sp); E.sun.target.position.copy(st)
    const im = new ImageData(W, H), f = THREE.DataUtils.fromHalfFloat, tm = (x: number) => { x *= ex * 0.95; return Math.pow(Math.min(1, (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)), 1 / 2.2) * 255 }; let x0 = W, x1 = 0, y0 = H, y1 = 0
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = ((H - 1 - y) * W + x) * 4, o = (y * W + x) * 4, al = Math.min(1, f(buf[i + 3])); if (al < 0.02) continue; for (let k = 0; k < 3; k++) im.data[o + k] = tm(f(buf[i + k]) / al); im.data[o + 3] = al * 255; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    const A = document.createElement('canvas'), B = document.createElement('canvas'); A.width = W; A.height = H; A.getContext('2d')!.putImageData(im, 0, 0); B.width = 320; B.height = 240; const q = B.getContext('2d')!, w = x1 - x0 + 1, h = y1 - y0 + 1, k = Math.min(312 / w, 232 / h); q.imageSmoothingQuality = 'high'; if (w > 0) q.drawImage(A, x0, y0, w, h, 160 - (w * k) / 2, 120 - (h * k) / 2, w * k, h * k); out[id] = B.toDataURL('image/webp', 0.86); return [id, w, h]
  }
  const near = (x: number, z: number) => { g.player.spawn(x, z, 0, 1); g.colony.reset(0, 0) }, mesh = (o: unknown) => [(o as { bt: { mesh: THREE.Mesh } }).bt.mesh]
  return async (run: (s: number) => void, pot = false) => {
    const log: unknown[] = [], O = V(0, 90, 0), food = (k: FoodKind, r: number, yaw: number, pitch: number, turn = 0, ex = 1) => { const o = foodMesh(k); o.position.copy(O); o.rotation.y = turn; S.add(o); o.updateMatrixWorld(true); log.push(shot(k, [o], O, r, yaw, pitch, ex)); S.remove(o) }
    if (pot) { // 陽台花盆的六樣
      later.hurry(true) /* 手動模式沒有主迴圈，排隊的準備工作不會自己前進 */; const by = (n: string) => S.getObjectByName(n)!, P = g.pot; await P.want(null, true); await readyFood(['petal'], true); (g as unknown as { clearField: () => void }).clearField(); g.colony.reset(0, 0); g.player.spawn(0, 30, 0, 1); food('petal', 15, 40, 38, 0.5)
      P.build(3); run(1); log.push(shot('raft', [by('raft')], V(146, 1.2, 34), 44, 24, 34, 1.05)); P.clear()
      P.herd.put(0, 1); P.herd.list[0].milk = 1; run(0.6); const a = P.herd.list[0]; log.push(shot('aphid', [by('aphids'), by('honey')], a.p.clone().addScaledVector(a.n, 1), 5, (Math.atan2(a.f.x, a.f.z) * 180) / Math.PI + 128, 20, 1.15)); P.clear()
      P.herd.put(0, 4); P.ladies.come(0); run(2.6); const l = P.ladies.list[0]; log.push(shot('lady', [P.ladies.bt.mesh], l.b.c, 13, (Math.atan2(l.b.f.x, l.b.f.z) * 180) / Math.PI + 42, 28, 1.2)); P.clear()
      const d = new THREE.InstancedMesh(new THREE.SphereGeometry(8, 48, 32).scale(0.9, 1.08, 0.9), M.dewTint, 1); d.setMatrixAt(0, new THREE.Matrix4()); d.setColorAt(0, new THREE.Color(0.75, 0.98, 1.25)); d.frustumCulled = false; d.position.copy(O); S.add(d); d.updateMatrixWorld(true); log.push(shot('bigdrop', [d], O, 9, 20, 14)); S.remove(d)
      P.flight.start(); run(0.4); const had = new Set(S.children), A = new AntRenderer(S, [2, 1, 1, 1]); await A.want(true); const L = S.children.filter((c) => !had.has(c)), b = g.player.b; A.begin(); A.push(b, 0); A.end(); log.push(shot('princess', [...L, by('queenWings')], b.c, 11, (Math.atan2(b.f.x, b.f.z) * 180) / Math.PI + 58, 26, 1.15)); P.clear(); return { out, log }
    }
    food('seed', 5, 60, 25, 0.4); food('dew', 2, 20, 12); food('crumb', 2.2, 30, 25); food('leg', 17, 90, 32, 0.5); food('cookie', 12, 30, 30, 0.6); food('berry', 9.5, 30, 28); food('cocoon', 3, 60, 25, 0.5);
    // 螞蟻們：工蟻、兵蟻、灰敵蟻、手勾手的一串
    const ants = async (id: string, n: number, set: (b: AntBody, i: number) => void, r: number, yaw: number, pitch: number, ex = 1) => { const had = new Set(S.children), A = new AntRenderer(S, [Math.max(1, n), 1, 1, 1]); await A.want(true); const L = S.children.filter((c) => !had.has(c)); A.begin(); for (let i = 0; i < n; i++) { const b = new AntBody(); b.flat = true; b.c.copy(O); set(b, i); b.basis(); b.legs.forEach((l, k) => b.home(k, l.foot)); A.push(b, 0) } A.end(); log.push(shot(id, L, O, r, yaw, pitch, ex)); L.forEach((c) => S.remove(c)) }
    later.hurry(true); await ants('worker', 1, (b) => { b.jaw = 0.35 }, 5, 52, 22); await ants('soldier', 1, (b) => { b.headS = 1.7; b.jaw = 1; b.tint.setRGB(0.7, 0.6, 0.6) }, 6, 24, 16); await ants('rival', 1, (b) => { b.tint.setRGB(0.4, 1.05, 2); b.headS = 1.12; b.jaw = 0.8 }, 5, -48, 20)
    await ants('bridge', 3, (b, i) => { const u = i - 1; b.c.set(O.x + u * 4.3, O.y - u * u * 1.7, O.z); b.f.set(1, -u * 0.75, 0).normalize(); b.n.set(u * 0.75, 1, 0).normalize() }, 9.5, 14, 24)
    near(60, 40); g.spider.spawn(); run(0.4); log.push(shot('spider', mesh(g.spider), g.spider.c, 17, (Math.atan2(g.spider.f.x, g.spider.f.z) * 180) / Math.PI + 34, 22, 1.25)); g.spider.gone()
    g.beetle.spawn(90, 60); run(0.3); log.push(shot('beetle', mesh(g.beetle), g.beetle.c, 26, (Math.atan2(g.beetle.body.f.x, g.beetle.body.f.z) * 180) / Math.PI + 48, 30, 1.3)); (g.beetle as unknown as { set: (s: string) => void }).set('flip'); run(1.1); log.push(shot('flip', mesh(g.beetle), g.beetle.c, 26, (Math.atan2(g.beetle.body.f.x, g.beetle.body.f.z) * 180) / Math.PI + 60, 24, 1.3)); g.beetle.gone()
    const q = PITS[0]; near(q.x + q.r + 8, q.z); run(0.6); const an = (g.antlion as unknown as { s: { up: number; snap: number }[] }).s; an.forEach((s) => { s.up = 1; s.snap = 0.6 }); run(0.05); log.push(shot('antlion', mesh(g.antlion), V(q.x, groundH(q.x, q.z) - 1, q.z), 17, 35, 40, 1.1))
    await E.setMap('kitchen'); E.setSky('kmorning'); g.player.spawn(0, 30, 0, 1); run(0.2); food('sugar', 12, 35, 28, 0, 0.8); food('cheese', 12, 210, 22); food('nut', 14, 62, 28, 0.4)
    g.robot.start(999); const G = g.robot.group; G.visible = true; G.position.set(0, 90, 0); G.rotation.y = 0; G.updateMatrixWorld(true); log.push(shot('robot', [G], V(0, 130, 0), 165, 28, 24)); g.robot.stop()
    const sh = (g.fx.giant as unknown as { group: THREE.Group }).group, v = sh.visible; sh.visible = true; sh.position.set(0, 90, 0); sh.rotation.set(0, 0, 0); sh.updateMatrixWorld(true); log.push(shot('giant', [sh], V(0, 175, 0), 175, 68, 8)); sh.visible = v
    return { out, log }
  }
}
/** 環境光烤成圖（node tools/bake_env.mjs）：每個天色一張 768×1024，開根號存成 8 位元，回傳最亮值與圖 */
export async function bakeEnv(g: Game, id: SkyId) {
  const E = g.engine; await E.setSky(id); const rt = E.bakeSky(), w = rt.width, h = rt.height, b = new Uint16Array(w * h * 4), f = THREE.DataUtils.fromHalfFloat; E.r.readRenderTargetPixels(rt, 0, 0, w, h, b); rt.dispose()
  let k = 0; const v = new Float32Array(w * h * 3); for (let i = 0; i < w * h; i++) for (let c = 0; c < 3; c++) k = Math.max(k, (v[i * 3 + c] = f(b[i * 4 + c]))); const im = new ImageData(w, h); for (let i = 0; i < w * h; i++) { for (let c = 0; c < 3; c++) im.data[i * 4 + c] = Math.round(Math.sqrt(v[i * 3 + c] / k) * 255); im.data[i * 4 + 3] = 255 }
  const A = document.createElement('canvas'); A.width = w; A.height = h; A.getContext('2d')!.putImageData(im, 0, 0); return { w, h, k, png: A.toDataURL('image/png') }
}
export const skies = Object.keys(SKIES)
