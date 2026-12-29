import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Skeleton } from '@babylonjs/core/Bones/skeleton'
import { Bone } from '@babylonjs/core/Bones/bone'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import type { Scene } from '@babylonjs/core/scene'
import { damp, slice, whole } from '../core/math'
import { mats } from '../core/mats'
import { grow, J, NAMES, PAR, type Body, type Outfit } from './grow'
export type { Outfit } from './grow'
const cache = new Map<Outfit, VertexData>(), jobs = new Map<Outfit, { p: Promise<void>; ok: () => void }>(); let wk: Worker | null = null, noWk = false
const keep = (o: Outfit, b: Body) => { let vd = cache.get(o); if (!vd) { vd = new VertexData(); vd.positions = b.pos; vd.normals = b.nor; vd.colors = b.col; vd.uvs = b.uv; vd.matricesIndices = b.mi; vd.matricesWeights = b.mw; vd.indices = b.idx; cache.set(o, vd) } return vd }
const buildVD = (o: Outfit) => cache.get(o) ?? keep(o, whole(grow(o)))
const quit = () => { noWk = true; wk?.terminate(); wk = null; for (const j of jobs.values()) j.ok(); jobs.clear() }
/** 交給背景執行緒長；瀏覽器不支援就算了，要用時主執行緒自己分段長 */
export const prepBody = (o: Outfit) => {
  if (cache.has(o)) return Promise.resolve(); const old = jobs.get(o); if (old) return old.p; if (noWk) return Promise.resolve()
  try { if (!wk) { wk = new Worker(new URL('./grow.worker.ts', import.meta.url), { type: 'module' }); const worker = wk
    setTimeout(() => { if (wk === worker && jobs.size) quit() }, 8000)
    wk.onerror = e => { e.preventDefault(); quit() }; wk.onmessage = (e: MessageEvent<[Outfit, Body]>) => { keep(...e.data); jobs.get(e.data[0])?.ok(); jobs.delete(e.data[0]); if (!jobs.size) { wk?.terminate(); wk = null } } } } catch { quit(); return Promise.resolve() }
  let ok!: () => void; const p = new Promise<void>((f) => (ok = f)); jobs.set(o, { p, ok }); wk.postMessage(o); return p
}
/** 先把這種衣服的人長好，之後要用就不必等 */
export const prepHuman = async (o: Outfit) => { await prepBody(o); if (!cache.has(o)) keep(o, await slice(grow(o))) }
export type Pose = 'stand' | 'wave' | 'water' | 'swim' | 'hang' | 'sling' | 'cling' | 'sit' | 'run' | 'reach' | 'lie' | 'kneel' | 'step' | 'climb' | 'pull' | 'signal'
/** 這一格的目標姿勢：每根骨頭三個角度，全部的人共用這一塊，不每格配置。右邊骨頭編號加 3 就是左邊 */
const NB = NAMES.length, R = new Float32Array(NB * 3)
const put = (i: number, x: number, y = 0, z = 0) => { R[i * 3] = x; R[i * 3 + 1] = y; R[i * 3 + 2] = z }, both = (i: number, x: number, y: number, z: number) => { put(i, x, y, z); put(i + 3, x, -y, -z) }
/** 由有號距離場長出來的平滑人體，加上骨架與程序化動作 */
export class Human {
  root: TransformNode; mesh: Mesh; pose: Pose = 'stand'; phase = Math.random() * 9
  private bones: Bone[] = []; private rot: Vector3[] = NAMES.map(() => new Vector3()); private mat: PBRMaterial; private tq = new Quaternion(); private lift = 0
  constructor(private scene: Scene, public outfit: Outfit) {
    this.root = new TransformNode('person', scene); this.mesh = new Mesh('human', scene); buildVD(outfit).applyToMesh(this.mesh); this.mesh.parent = this.root; this.mesh.isPickable = false; this.mesh.alwaysSelectAsActiveMesh = false
    const sk = new Skeleton('sk', 'sk' + Math.random(), scene); for (const n of NAMES) { const p = PAR[n], a = J[n], b = p ? J[p] : [0, 0, 0]; this.bones.push(new Bone(n, sk, p ? this.bones[NAMES.indexOf(p)] : null, Matrix.Translation(a[0] - b[0], a[1] - b[1], a[2] - b[2]))) } sk.useTextureToStoreBoneMatrices = false /* 骨頭只有 16 根，直接當參數送；用貼圖存的話每個人每格都要重傳一張 */; this.mesh.skeleton = sk; this.mesh.numBoneInfluencers = 3
    this.mat = new PBRMaterial('human', scene); this.mat.metallic = 0; this.mat.roughness = outfit === 'oilskin' ? 0.42 : 0.62; this.mat.bumpTexture = mats.t('cloth_n', 1); this.mat.bumpTexture.level = 0.5; mats.fin(this.mat); this.mesh.material = this.mat
  }
  /** 熱像模式：體溫發亮 */
  heat(on: boolean, k = 1) { this.mat.emissiveColor = on ? new Color3(0.9 * k, 0.9 * k, 0.9 * k) : Color3.Black() }
  /** 太遠的人隔幾格才動一次 */ private wait = 0; private acc = 0; every = 0
  update(dt: number, t0: number) {
    if (this.every && dt < 0.5) { this.acc += dt; if (++this.wait <= this.every) return; dt = this.acc } this.wait = 0; this.acc = 0
    const t = t0 + this.phase, s = Math.sin; let lift = 0; R.fill(0)
    switch (this.pose) {
      case 'stand': both(4, 0.05, 0, -0.12); both(5, -0.25, 0, 0); put(1, 0.03 * s(t * 1.3)); break
      case 'wave': { const w = s(t * 5.2); put(4, 0.1, 0, 2.25 + 0.28 * w); put(5, 0, 0, 0.25 + 0.35 * w); put(7, 0.1, 0, -2.25 + 0.28 * w); put(8, 0, 0, -0.25 + 0.35 * w); both(10, -0.12, 0, 0.05); both(11, 0.2, 0, 0); put(1, 0.05, 0.1 * s(t * 1.7), 0.05 * w); break }
      case 'water': { const w = s(t * 4.4), up = 0.5 + 0.5 * s(t * 0.7); put(4, -0.35 - 0.2 * w, 0, 0.9 + 1.5 * up + 0.3 * w * up); put(5, -0.5, 0, 0.35 * up * w + 0.2); put(7, -0.7 + 0.25 * s(t * 2.1), 0, -0.95); put(8, -0.7, 0, -0.2); put(10, -0.35 + 0.35 * s(t * 3.1)); put(13, -0.35 - 0.35 * s(t * 3.1)); both(11, 0.75, 0, 0); put(1, 0.12); put(3, -0.28); break }
      case 'swim': { const p = t * 4; put(4, -1.5 + 1.2 * s(p), 0, 0.5); put(7, -1.5 - 1.2 * s(p), 0, -0.5); both(5, -0.5, 0, 0); put(10, -0.2 + 0.4 * s(p * 1.4)); put(13, -0.2 - 0.4 * s(p * 1.4)); both(11, 0.45, 0, 0); put(3, -0.5); break }
      case 'hang': both(4, -2.05, 0, -0.10); both(5, -0.75, 0, -0.25); both(10, -0.85 + 0.05 * s(t * 1.1), 0, 0.12); both(11, 0.95 + 0.06 * s(t * 1.4), 0, 0); both(12, 0.25, 0, 0); put(1, 0.12); put(3, 0.25); break
      case 'sling': both(4, -1.15, 0, 0.12); both(5, -1.15, 0, -0.5); both(10, -0.28 + 0.06 * s(t * 1.2), 0, 0.03); both(11, 0.42 + 0.08 * s(t * 1.6), 0, 0); both(12, 0.5, 0, 0); put(3, 0.3); break
      case 'cling': { const w = s(t * 4.8); lift = -0.42; put(4, 0, 0, 2.2 + 0.4 * w); put(5, 0, 0, 0.3 * w); put(7, -0.9, 0, -0.2); put(8, -0.8); put(10, -1.55); put(11, 1.6); put(13, -0.15); put(14, 1.7); put(1, 0.25); put(3, -0.35); break }
      case 'run': { const p = t * 9.5, a = s(p), b = s(p + 3.1416); put(10, -0.35 - 0.75 * a); put(13, -0.35 - 0.75 * b); put(11, 0.75 + 0.65 * Math.cos(p)); put(14, 0.75 - 0.65 * Math.cos(p)); put(4, 0.55 * a, 0, -0.1); put(7, 0.55 * b, 0, 0.1); both(5, -1.35, 0, 0); put(1, 0.28, 0.12 * a); put(3, 0.12); lift = 0.02 + 0.04 * Math.abs(a); break } // 旋翼下面都要彎腰跑
      case 'reach': { const w = s(t * 3.4); put(4, -1.75 + 0.12 * w, 0.15, 0.12); put(7, -1.65 - 0.12 * w, -0.15, -0.12); both(5, -0.25, 0, 0); put(1, 0.22); put(3, -0.3); put(10, -0.3 + 0.25 * s(t * 3.1)); put(13, -0.3 - 0.25 * s(t * 3.1)); both(11, 0.6, 0, 0); break }
      case 'lie': both(4, 0, 0, -0.12); both(5, -0.35, 0, 0); break
      case 'kneel': lift = -0.44; put(10, -1.5); put(11, 1.55); put(13, -0.1); put(14, 1.65); both(4, -0.9, 0, 0.05); both(5, -0.5, 0, -0.2); put(1, 0.4 + 0.04 * s(t * 3)); put(3, 0.2); break
      case 'signal': { const w = s(t * 7); put(4, -0.2, 0, 2.5 + 0.22 * w); put(5, 0, 0, 0.25 * w); put(7, -2.05, 0, 0.10); put(8, -0.75, 0, 0.25); both(10, -0.85, 0, 0.12); both(11, 0.95, 0, 0); both(12, 0.25, 0, 0); put(1, 0.1); put(3, -0.35); break } // 一手抓索、一手往上揮：可以收了
      case 'step': lift = 0.05; put(4, -2.2, 0.1, 0.25); put(7, -1.7, -0.1, -0.25); both(5, -0.35, 0, 0); put(10, -1.55); put(11, 1.35); put(13, 0.12); put(14, 0.15); put(1, 0.35); put(3, -0.25); break // 兩手抓門框、一腳踩上來
      case 'climb': { const w = s(t * 6); put(4, -2.75 + 0.12 * w, 0, 0.12); put(7, -2.75 - 0.12 * w, 0, -0.12); both(5, -0.2, 0, 0); put(10, -1.1 + 0.25 * w); put(11, 1.3); put(13, -0.5 - 0.25 * w); put(14, 0.9); put(3, -0.45); break } // 手往上抓吊帶、腳往上縮
      case 'pull': { const w = s(t * 2.6); put(4, -1.15 + 0.35 * w, 0, 0.1); put(5, -0.7 - 0.45 * w, 0, 0); put(7, -1.0 - 0.3 * w, 0, -0.1); put(8, -0.8 + 0.4 * w, 0, 0); both(10, -1.45, 0, 0.12); both(11, 1.25, 0, 0); put(1, 0.42); put(3, 0.45); lift = -0.45; break } // 坐在艙門邊，兩手輪流理吊索
      case 'sit': lift = -0.45; both(10, -1.45, 0, 0.1); both(11, 1.4, 0, 0); both(4, -0.5, 0, 0); both(5, -0.9, 0, -0.3); put(1, 0.15); break
    }
    this.lift = damp(this.lift, lift, 6, dt); const k = 1 - Math.exp(-9 * dt)
    for (let i = 0; i < NB; i++) { const r = this.rot[i], o = i * 3; r.x += (R[o] - r.x) * k; r.y += (R[o + 1] - r.y) * k; r.z += (R[o + 2] - r.z) * k; Quaternion.RotationYawPitchRollToRef(r.y, r.x, r.z, this.tq); this.bones[i].setRotationQuaternion(this.tq) }
    this.mesh.position.y = this.lift
  }
  dispose() { this.mesh.skeleton?.dispose(); this.mesh.dispose(); this.mat.dispose(); this.root.dispose() }
}
