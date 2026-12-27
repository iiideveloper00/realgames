// 標題畫面的空檔，先把之後會用到的著色器編好、貼圖一張張送進顯示卡、人物網格抓下來，第一次進火場才不會卡。
// 每幀最多做一件小事；編譯交給瀏覽器平行處理。這裡建的材質一直留著，程式才不會因為換場被丟掉重編。
import * as THREE from 'three'
import { blend, FAMS, mat, NAMES, tex, texes, texReady } from './mats.ts'
import { Person, WHO } from './people.ts'
import { nightSky } from './street.ts'
import { Fleet } from './road.ts'
import { hoseMat } from '../game/hose.ts'
import { groundMat } from '../game/crash.ts'
import { wmat } from './wreck.ts'
import { bootMat } from './trail.ts'
import { glassMat, skyMat } from './build.ts'
import type { Pipeline } from './pipeline.ts'
/** 送編好的著色器要再「收尾」一次才真的能用；趁空檔做掉，不然會卡在第一次畫到的那一格。回傳還沒收尾的數量 */
const settled = new WeakSet<object>()
export function settle(r: THREE.WebGLRenderer, ms: number): number { const t = performance.now(); let left = 0; for (const p of (r.info.programs ?? []) as unknown as { isReady(): boolean; getUniforms(): unknown }[]) { if (settled.has(p)) continue; if (performance.now() - t > ms || !p.isReady()) { left++; continue } p.getUniforms(); settled.add(p) } return left }
/** 玩到一半自動降畫質：影子會關、煙會少取樣，都是另一份著色器。黑幕裡先送編（不等它編完），降的那一格才不會更卡 */
export function* spare(pl: Pipeline, S: THREE.Scene, cam: THREE.Camera): Generator<void> {
  pl.spare(); const r = pl.r, sh: THREE.Light[] = []; S.traverse((l) => { const L = l as THREE.Light; if (L.isLight && L.castShadow) sh.push(L) }); if (!sh.length) return; let t = performance.now()
  for (const o of parts(S)) { const old = r.getRenderTarget(); r.setRenderTarget(pl.rt); for (const l of sh) l.castShadow = false; try { r.compile(o, cam, S) } catch { /* 編不了就等畫的時候再編 */ } for (const l of sh) l.castShadow = true; r.setRenderTarget(old); if (performance.now() - t > 8) { yield; t = performance.now() } } }
/** 黑幕下偷畫：每種材質挑一個代表硬是畫出來（藏著的、鏡頭外的、數量是零的也算），一格只畫幾種，畫完馬上還原。
    用圖層挑：其他東西那一格都不畫，燈照常，著色器才會是真正要用的那一份。藏起來的燈不能碰，會讓整場重編 */
export function* reveal(S: THREE.Scene, draw: () => void, ok: (m: THREE.Mesh) => boolean, n = 4): Generator<void> {
  const B = 30, L: THREE.InstancedMesh[] = [], lights: THREE.Object3D[] = [], seen = new Set<string>(), undo: (() => void)[] = [], lit = new Map<THREE.Object3D, boolean>(), dark = (o: THREE.Object3D) => { let v = lit.get(o); if (v === undefined) { v = false; o.traverse((c) => { if ((c as THREE.Light).isLight) v = true }); lit.set(o, v) } return v }, back = () => { while (undo.length) undo.pop()!() }
  const shut = (m: THREE.Object3D) => { const up: THREE.Object3D[] = []; for (let p: THREE.Object3D | null = m; p; p = p.parent) if (!p.visible) { if (dark(p)) return null; up.push(p) } return up }
  S.traverse((c) => { if ((c as THREE.Light).isLight) { lights.push(c); return } const m = c as THREE.InstancedMesh; if (!m.isMesh || seen.has(key(m)) || !shut(m) || !ok(m)) return; seen.add(key(m)); L.push(m) })
  let i = 0; const b = S.onBeforeRender, a = S.onAfterRender; S.onAfterRender = back
  S.onBeforeRender = (_r, _s, cam) => { back(); const k = cam.layers.mask; cam.layers.set(B); undo.push(() => (cam.layers.mask = k)); for (const l of lights) { l.layers.enable(B); undo.push(() => l.layers.disable(B)) }
    for (const m of L.slice(i, i + n)) { const up = shut(m); if (!up) continue; for (const p of up) { p.visible = true; undo.push(() => (p.visible = false)) } m.layers.enable(B); undo.push(() => m.layers.disable(B)); if (m.frustumCulled) { m.frustumCulled = false; undo.push(() => (m.frustumCulled = true)) } if (m.isInstancedMesh && !m.count) { m.count = 1; undo.push(() => (m.count = 0)) } } }
  /* 畫得快就一次多畫幾種，慢就少一點 */ try { while (i < L.length) { const t = performance.now(); draw(); i += n; const ms = performance.now() - t; n = ms < 8 ? Math.min(24, n * 2) : ms > 22 ? Math.max(2, n >> 1) : n; yield } } finally { back(); S.onBeforeRender = b; S.onAfterRender = a } }
/** 火焰、水花、蒸氣：這一格沒有也先畫一個 */
export function wake(S: THREE.Scene): () => void { const undo: (() => void)[] = [], b = S.onBeforeRender, a = S.onAfterRender, back = () => { while (undo.length) undo.pop()!() }; S.onBeforeRender = () => { back(); for (const c of S.children) { const m = c as THREE.Mesh, g = m.geometry as THREE.InstancedBufferGeometry; if (!m.isMesh) continue; if (!m.visible) { m.visible = true; undo.push(() => (m.visible = false)) } if (g.isInstancedBufferGeometry && !g.instanceCount) { g.instanceCount = 1; undo.push(() => (g.instanceCount = 0)) } } }; S.onAfterRender = back; return () => { back(); S.onBeforeRender = b; S.onAfterRender = a } }
const key = (m: THREE.InstancedMesh) => [...(Array.isArray(m.material) ? m.material : [m.material]).map((x) => x.uuid), !!m.isInstancedMesh, !!m.instanceColor, ...Object.keys(m.geometry.attributes)].join()
/** 把一棵物件拆成一份份材質，可以分好幾格慢慢編 */
export function parts(o: THREE.Object3D): THREE.Object3D[] { const L: THREE.Object3D[] = [], seen = new Set<string>(); o.traverse((c) => { const m = c as THREE.InstancedMesh; if (!m.isMesh) return; const k = key(m); if (seen.has(k)) return; seen.add(k); L.push(m.children.length ? m.clone(false) : m) }); return L }
export class Warm {
  private q: (() => unknown)[] = []; private sub: (() => void)[] = []; private wait = 0.6; private g = new THREE.Group(); private out: THREE.Scene; private sent = new Set<THREE.Texture>(); private asked = new Set<THREE.Texture>(); private ok: THREE.Texture[] = []; private pl: Pipeline; private cam = new THREE.PerspectiveCamera(); done = false
  constructor(pl: Pipeline, more: Promise<THREE.Object3D[]>) {
    this.pl = pl; const q = this.q, geo = new THREE.PlaneGeometry(0.01, 0.01), add = (m: THREE.Material) => { const o = new THREE.Mesh(geo, m); this.g.add(o); return o }
    // 開車與雲梯的燈光組合：一盞聚光燈加霧
    const O = (this.out = new THREE.Scene()); O.fog = new THREE.Fog(0x120f10, 60, 205); O.add(new THREE.SpotLight(0xffffff, 1))
    for (const f of FAMS) q.push(() => this.go(add(blend(f)))); for (const n of NAMES) q.push(() => this.go(add(mat(n)))); q.push(() => this.go(add(glassMat())), () => this.go(add(skyMat())), () => { const s = nightSky(); this.g.add(s); this.go(s) }, () => { const f = new Fleet(1); this.g.add(f.g); this.go(f.g) })
    for (const w of WHO) q.push(() => { const p = new Person(w); this.g.add(p.g); return p.ready.then(() => this.go(p.g), () => {}) }); q.push(() => void more.then((L) => { for (const o of L) this.go(o) })); q.push(() => this.go(add(hoseMat())))
    // 雲梯的窗戶（實例化的發光面）與開車的天空
    const im = (m: THREE.Material, col: boolean) => { const o = new THREE.InstancedMesh(geo, m, 1); if (col) o.setColorAt(0, new THREE.Color(1, 1, 1)); this.g.add(o); return o }, map = tex('quilt.webp'); q.push(() => this.go(im(bootMat(), true))); q.push(() => { for (const o of [im(mat('glassB'), false), im(new THREE.MeshBasicMaterial({ map, fog: false }), true), im(new THREE.MeshBasicMaterial({ map }), true), im(new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), false), add(new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false })), add(new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }))]) this.sub.push(() => this.compile(o, this.out)) })
    // 車禍：地上的油與泡沫、裂掉的玻璃、煞車痕
    q.push(() => { for (const m of [groundMat(map), wmat('crack'), wmat('skid')]) { const o = add(m); this.sub.push(() => this.compile(o, this.out)) } })
    // 水花與蒸氣：第一次噴水才會畫到，先編好
    q.push(() => this.compile(pl.fxScene, pl.fxScene))
    // 自動降級會換煙的取樣步數：三檔都先編好
    q.push(() => pl.spare()) }
  private world: THREE.Scene | null = null
  private compile(o: THREE.Object3D, target: THREE.Scene) { const r = this.pl.r, old = r.getRenderTarget(); r.setRenderTarget(this.pl.rt); try { r.compile(o, this.cam, target) } catch (e) { console.warn('warm', e) } r.setRenderTarget(old) }
  /** 室內燈光組（含降級後沒有影子的那組）＋戶外燈光組 */
  private go(o: THREE.Object3D) { for (const p of parts(o)) this.sub.push(() => { if (this.world) this.compile(p, this.world) }, () => this.bare(p), () => this.compile(p, this.out)) }
  private bare(o: THREE.Object3D) { const w = this.world, sh: THREE.Light[] = []; w?.traverse((l) => { const L = l as THREE.Light; if (L.isLight && L.castShadow) sh.push(L) }); if (!w || !sh.length) return; for (const l of sh) l.castShadow = false; this.compile(o, w); for (const l of sh) l.castShadow = true }
  /** 標題畫面每幀呼叫一次 */
  step(dt: number, world: THREE.Scene) {
    settle(this.pl.r, 3); if (this.done || (this.wait -= dt) > 0) return; this.world = world; if (this.sub.length) { const t = performance.now(); do this.sub.shift()!(); while (this.sub.length && performance.now() - t < 5); return } const f = this.q.shift(); if (f) { f(); return }
    for (const t of texes()) { if (this.sent.has(t)) continue; if (!this.asked.has(t)) { this.asked.add(t); void texReady.get(t)?.then(() => this.ok.push(t)) } } const t1 = this.ok.shift(); if (t1) { this.sent.add(t1); if (t1.image && !(this.pl.r.properties.get(t1) as { __webglTexture?: unknown }).__webglTexture) { this.pl.r.initTexture(t1); this.wait = 0.03 } return }
    if ([...texes()].every((t) => this.sent.has(t))) this.done = true; else this.wait = 0.2 }
}
