import * as THREE from 'three'
import { Rig, type Ground } from './rig'
import { SPECIES, furGeometry, type Species } from './species'
import { furMaterial, COATS, type FurMat, type Coat } from './fur'
import { casters } from '../render/shared'

/** 毛皮預算：cover＝所有殼層加起來最多蓋幾個螢幕、tri＝毛皮三角形上限；pxm＝一公尺外一公尺有幾個像素（Stage 每幀更新） */
export const FUR_Q = { shells: [20, 10, 5], dist: [7, 20], a2c: true, cover: 1.8, tri: 230000, pxm: 900, asp: 2.2, tanH: .5 }
const LIVE = new Set<Animal>()
/** 每隻先依「毛長在畫面上有幾個像素」要層數，再一起按預算打折 */
export function balanceFur() {
  let c = 0, t = 0; for (const a of LIVE) if (a.shown) { c += a.cover * a.want; t += a.tris * a.want }
  const k = Math.min(1, FUR_Q.cover / Math.max(c, .01), FUR_Q.tri / Math.max(t, 1)); for (const a of LIVE) if (a.shown) a.shells(a.want * k)
}

/** 一隻會動的動物：骨架＋毛皮網格＋投影網格。只負責外觀與步態，行為在 game/ 裡。 */
export class Animal {
  rig: Rig; sp: Species; group = new THREE.Group(); fur: FurMat; private lods: THREE.SkinnedMesh[] = []; private caster: THREE.SkinnedMesh; lod = -1; visible = true; radius: number; hero = false; /** 擋到鏡頭時變淡：1＝正常 */ fade = 1; veil = false; private soft = false; /** 主角與家人多一點補光，不會糊成黑影 */ lit = 0; shown = false; want = 3; cover = 0; tris = 0; private n = 0; private thin: boolean
  constructor(scene: THREE.Scene, species: string, coat: string | Coat, scale = 1, shape?: Species) {
    this.sp = shape || SPECIES[species]; this.rig = new Rig(this.sp, scale); this.radius = this.sp.height * 1.5 * scale
    this.fur = furMaterial(typeof coat === 'string' ? COATS[coat] || COATS.iron : coat, FUR_Q.a2c, this.sp.fur)
    const m4 = new THREE.Matrix4()
    // 自己給外接球（圓心就是動物的位置）：不給的話，第一次畫到時 three 會在 CPU 上把每個頂點蒙皮一遍，卡一下
    const mk = (g: THREE.BufferGeometry, m: THREE.Material) => { const s = new THREE.SkinnedMesh(g, m); s.bindMode = 'detached'; s.bind(this.rig.skel, m4); s.frustumCulled = false; s.matrixAutoUpdate = false; s.updateMatrixWorld = fixedWorld; s.boundingSphere = new THREE.Sphere(this.rig.pos, this.radius); return s }
    const thin = (this.thin = species === 'deer' || species === 'stag')
    for (let i = 0; i < 3; i++) { const s = mk(furGeometry(this.sp, i, 3), this.fur.mat); s.receiveShadow = true; s.visible = false; s.renderOrder = -10; this.group.add(s); this.lods.push(s) }
    this.caster = mk(furGeometry(this.sp, this.sp.lods[2].tris > 700 ? 2 : 1, 0), CAST); this.caster.castShadow = true; this.caster.customDepthMaterial = DEEP; casters(scene).add(this.caster)
    scene.add(this.group); LIVE.add(this)
  }
  update(dt: number, ground: Ground, cam: THREE.Camera, frustum: THREE.Frustum, shadowR = 45) {
    // 足跡、踩雪和地面高度仍更新。只省下遠處視錐外、不投影的關節運算。
    const pos = this.rig.pos, range = shadowR * Math.max(.5, this.sp.height * this.rig.scale / .8)
    // 敵狼叼著幼狼時仍以嘴部定位，保留原來的骨架更新距離。
    const poseR = this.sp.name === 'wolf' ? range + 40 : Math.max(36, range + 3)
    const pose = this.hero || cam.position.distanceToSquared(pos) < poseR * poseR ||
      frustum.intersectsSphere(SPH.set(C.copy(pos), this.radius + 6))
    this.rig.update(dt, ground, pose); const u = this.fur.u; u.uNear.value = this.fade; u.uAmt.value.w = this.hero ? 1 : this.lit; if (this.hero || this.lit) u.uSnow.value = Math.min(u.uSnow.value, this.rig.want.lie > .5 ? .85 : .42)   // 身上的雪別多到和雪地分不開（趴在雪裡的除外）
    const distance = cam.position.distanceTo(this.rig.pos), d = distance / Math.max(.5, this.sp.height * this.rig.scale / .8); const near = d < (this.hero ? FUR_Q.dist[0] : 1.7) ? 0 : d < FUR_Q.dist[1] ? 1 : 2
    const vis = this.visible && this.fade > .02 && frustum.intersectsSphere(SPH.set(C.copy(this.rig.pos).setY(this.rig.pos.y + this.sp.height * .5), this.radius))
    if (near !== this.lod) this.lod = near
    for (let i = 0; i < 3; i++) this.lods[i].visible = vis && i === near; this.caster.visible = this.visible && d < shadowR; this.shown = vis
    const soft = vis && (this.fade < .985 || distance < 1.4 + this.radius); if (soft !== this.soft) { this.soft = soft; for (const m of this.lods) { m.material = soft ? this.fur.soft() : this.fur.mat; m.renderOrder = soft ? 60 : -10 } }   // 半透明的要等地形、樹、天空都畫完才畫
    if (!vis) return; const D = Math.max(.7, distance), h = this.sp.height * this.rig.scale, px = this.sp.fur * this.rig.scale * FUR_Q.pxm / D; const max = FUR_Q.shells[near] * (this.thin ? .5 : 1)
    this.want = Math.max(this.hero || px > 5 ? 3 : 1, Math.min(max, px / 1.5)); this.tris = this.sp.lods[near].tris; const v = D * FUR_Q.tanH * 2; this.cover = Math.min(1, h * 1.1 / v) * Math.min(1, h * 1.5 / (v * FUR_Q.asp)) * .62
  }
  /** 換殼層數；差不到 0.7 層就不動，避免來回跳。遠到毛不到兩個像素長就只剩一層實心的 */
  shells(x: number) { if (Math.abs(x - this.n) < .7) return; this.n = Math.max(1, Math.round(x)); this.lods.forEach((m, i) => (m.geometry = furGeometry(this.sp, i, this.n))) }
  /** 暖機：不管看不看得到，用「變淡」的材質畫一次 */
  soften() { this.soft = true; for (const m of this.lods) { m.material = this.fur.soft(); m.renderOrder = 60 } this.all() }
  /** 三級網格和影子都畫一次，讓頂點先送進顯卡 */
  all() { for (const m of this.lods) m.visible = true; this.caster.visible = true }
  get layers() { return this.n }
  dispose(scene: THREE.Scene) { LIVE.delete(this); scene.remove(this.group); this.caster.removeFromParent(); this.fur.dispose(); this.rig.skel.dispose() }
}
// detached 骨架已輸出世界座標，四個網格的世界與反綁定矩陣恆為單位矩陣。
function fixedWorld() {}
const SPH = new THREE.Sphere(), C = new THREE.Vector3(), CAST = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), DEEP = new THREE.MeshDepthMaterial()   // 動物自己一份影子材質：跟石頭共用的話，three 每格都要在「有骨架／沒骨架」之間重找兩次著色器

