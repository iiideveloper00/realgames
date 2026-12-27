// 之後才會出現的東西（溫室、作物、沙塵暴、流星雨…）用到的著色器，趁首頁還在的時候一種一種先做好；遊玩中就不必現編。
import { Matrix, Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import type { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Geo } from '../geo'
import { mat, tex, type MarsMat } from './materials'
import type { World } from '../game/world'

/** inst：同一個網格畫很多份；cast：會投影子；dry：不收影子；tint：每一份顏色不同（果實） */
interface Job { m: () => MarsMat; inst?: boolean; tint?: boolean; cast?: boolean; dry?: boolean }
/** 自己寫的著色器和用它的網格；第三個：要不要畫很多份的那一種 */
export type Own = () => [ShaderMaterial, AbstractMesh, boolean?]
/** 場景裡已經有、只是還沒走近的東西：直接問它準備好了沒，每種材質問一個 */
export interface Ask { ask: () => AbstractMesh[] }
export class Primer {
  private jobs: (Job | Own | Ask)[]; private live: { o: Mesh; n: number }[] = []; private tries = 0; private keep: Mesh[] = []
  constructor(private w: World, extra: (Own | Ask)[] = []) {
    const s = w.scene, leaf = () => { const m = mat(s, 'pLeaf', { tex: tex(s, 'leaf.webp'), rough: .55, dust: 0 }); m.albedoTexture!.hasAlpha = true; m.transparencyMode = 1; m.alphaCutOff = .45; m.backFaceCulling = false; m.twoSidedLighting = true; m.albedoColor.set(1.15, 1.2, 1); return m }
    const foil = () => { const m = mat(s, 'pFoil', { color: [.95, .93, .9], nrm: tex(s, 'foil_n.webp', 1, true), rough: .34, metal: .55, dust: 0 }); m.backFaceCulling = false; return m }
    this.jobs = [
      { m: () => mat(s, 'pStem', { color: [.18, .32, .09], rough: .7, dust: 0 }), inst: true }, { m: () => mat(s, 'pFruit', { color: [1, 1, 1], rough: .32, dust: 0 }), inst: true, tint: true }, { m: leaf, inst: true, cast: true }, { m: () => mat(s, 'pSkin', { color: [.55, .62, .64], rough: .06, dust: .1, alpha: .16 }), dry: true }, { m: foil },
      { m: () => { const m = mat(s, 'pScr', { color: [.02, .03, .04], rough: .2, dust: 0 }); m.emissiveTexture = tex(s, 'leaf.webp'); m.emissiveColor = new Color3(1.1, 1.1, 1.1); m.backFaceCulling = false; return m }, dry: true }, { m: () => { const m = mat(s, 'pDial', { tex: tex(s, 'leaf.webp'), rough: .35, dust: .1 }); m.backFaceCulling = false; return m }, dry: true }, ...extra]
  }
  /** 每格叫一次；隔幾格做一種，全部做完就什麼都不做。idle＝首頁、過場、暫停、黑幕：遊玩中不做，免得搶到那一格 */
  tick(idle: boolean) {
    // 送出去的幾種在背景一起編，做好一種就收一種；不必等上一種（以前一種等一種，玩家太快按開始時會拖到遊玩中才做完）
    for (let i = 0; i < this.live.length; i++) { const c = this.live[i]; if (++c.n < 4 || (c.n < 90 && !c.o.isReady(true))) continue; c.o.setEnabled(false); this.w.casters.delete(c.o); this.w.scene.removeMesh(c.o); this.keep.push(c.o); this.live.splice(i, 1); break }   // 留著不丟：丟掉的話引擎會把沒人用的著色器一起收走
    if (!idle || !this.jobs.length || this.live.length > 5) return; const j = this.jobs.shift()!
    if (typeof j === 'function') { if (!this.now(j) && this.tries++ < 60) this.jobs.push(j) /* 還沒做好：排到後面再問一次，真的好了才算數 */; return }
    if ('ask' in j) { const L = j.ask().filter(m => m.material), one = L.length < 2 ? L : [...new Map(L.map(m => [m.name + m.material?.name, m])).values()]; if (one.length === 1) { if (!(one[0] as Mesh).isReady(true) && this.tries++ < 60) this.jobs.push(j) } else for (const m of one) this.jobs.push({ ask: () => [m] }); return }
    const g = new Geo(); g.box(.01, .01, .01, .001); const o = g.mesh('prime', this.w.scene, j.m(), !!j.cast), c = this.w.cam, f = c.getDirection(new Vector3(0, 0, 1)); o.position.copyFrom(c.position).addInPlace(f.scale(3)); o.alwaysSelectAsActiveMesh = true; o.receiveShadows = !j.dry; (o as any).noLamp = true; o.scaling.setAll(.02)
    if (j.inst) o.thinInstanceSetBuffer('matrix', new Float32Array(Matrix.Identity().asArray()), 16, true); if (j.tint) o.thinInstanceSetBuffer('color', new Float32Array([1, 1, 1, 1]), 4, true); if (j.cast) this.w.addCaster([o]); this.live.push({ o, n: 0 })
  }
  /** 載入時就先送出第 i 種自己寫的著色器：在背景編，之後輪到它時通常已經好了 */
  early(i: number) { const L = this.jobs.filter(j => typeof j === 'function') as Own[]; if (L[i]) this.now(L[i]) }
  /** 馬上做一種（自己寫的著色器） */
  now(j: Own) { const [m, o, i] = j(), q = o as Mesh, inst = i ?? !/^(front|stars|slSpare)$/.test(o.name), k = q.forcedInstanceCount; if (inst) q.forcedInstanceCount = 1 /* 畫的時候才有份數，先假裝有，著色器才會是同一種 */; const ok = m.isReady(o, inst); q.forcedInstanceCount = k; return ok }
  get left() { return this.jobs.length + this.live.length }
}
