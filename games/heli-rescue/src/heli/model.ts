import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
import type { Material } from '@babylonjs/core/Materials/material'
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial'
import type { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Scene } from '@babylonjs/core/scene'
import { Geo } from '../core/geo'
import { mats } from '../core/mats'
import { bodyP, bodyU, bodyCY, cowlP, doorD, DOOR, finP, foil, glassD, type P3 } from './loft'

export const HOIST = new Vector3(1.86, 1.62, 0.75) // 絞車吊點（機身座標）
export const HUB = new Vector3(0, 2.62, 0.1)
export const ROTOR_R = 7.1
export const EYE = new Vector3(0.52, 0.58, 3.12)
export const SPOT = new Vector3(-0.42, -1.36, 4.35)
const AT: [number, number][] = [[2048, 1536]]
const rect = (x: number, y: number, w: number, h: number) => (u: number, v: number): [number, number] => [(x + u * w) / AT[0][0], 1 - (y + (1 - v) * h) / AT[0][1]]

ShaderStore.ShadersStore['xrayVertexShader'] = 'precision highp float;attribute vec3 position,normal;uniform mat4 world,viewProjection;uniform vec3 uCam;varying vec3 vN,vE;void main(){vec4 p=world*vec4(position,1.);vN=mat3(world)*normal;vE=uCam-p.xyz;gl_Position=viewProjection*p;}'
ShaderStore.ShadersStore['xrayFragmentShader'] = 'precision highp float;varying vec3 vN,vE;void main(){float k=1.-abs(dot(normalize(vN),normalize(vE)));gl_FragColor=vec4(vec3(.62),.05+.40*k*k*k);}'
/** 直升機模型：放樣機身＋烘焙圖集，窗戶真的透空，看得到駕駛艙與兩位機組員。 */
export class HeliModel {
  root!: TransformNode
  rotor!: TransformNode
  tail!: TransformNode
  casters: Mesh[] = []
  panel!: DynamicTexture
  wipers: TransformNode[] = []
  strobe!: Mesh
  nav!: Mesh
  doorCrew!: TransformNode
  private blades!: Mesh
  private disc!: Mesh
  private discMat!: StandardMaterial
  private bladeMat!: PBRMaterial
  private spin = 0
  rpm = 1

  /** 分段做：載入時按起飛才有反應 */
  ;*build(scene: Scene): Generator<undefined, void> {
    const root = (this.root = new TransformNode('heli', scene)), M = mats
    const paint = new PBRMaterial('heliPaint', scene)
    paint.albedoTexture = M.t('heli_c' + M.half); paint.bumpTexture = M.t('heli_n' + M.half); paint.bumpTexture.level = 0.7; paint.metallicTexture = M.t('heli_r')
    paint.useRoughnessFromMetallicTextureGreen = true; paint.useRoughnessFromMetallicTextureAlpha = false; paint.useMetallnessFromMetallicTextureBlue = true; paint.useAmbientOcclusionFromMetallicTextureRed = true; paint.metallic = 1; paint.roughness = 1
    paint.clearCoat.isEnabled = true; paint.clearCoat.intensity = 0.55; paint.clearCoat.roughness = 0.12
    M.fin(paint)
    const cut = paint.clone('heliBody'); const mask = M.t('heli_m'); mask.getAlphaFromRGB = true; cut.opacityTexture = mask; cut.transparencyMode = PBRMaterial.PBRMATERIAL_ALPHATEST; cut.alphaCutOff = 0.5; M.fin(cut)
    const liner = cut.clone('heliLiner'); liner.clearCoat.isEnabled = false; liner.albedoColor = new Color3(0.16, 0.17, 0.18); liner.bumpTexture = null; liner.metallicTexture = null; liner.metallic = 0; liner.roughness = 0.95; liner.environmentIntensity = 0.45
    const outB = (p: P3): P3 => [p[0], p[1] - bodyCY(p[2]), p[2] > 5.5 ? (p[2] - 5.5) * 2 : p[2] < -9 ? -1 : 0]
    const bodyUV = rect(0, 0, 2048, 1024)
    const body = new Geo().loft(bodyP, 132, 64, outB, undefined, 0, bodyUV).build('hb', scene, cut, root)
    yield
    const inOut = (p: P3): P3 => { const o = outB(p); return [-o[0], -o[1], -o[2]] }
    const uTail = bodyU(-3.6)
    new Geo().loft(bodyP, 100, 48, inOut, (u) => u > uTail, 0.045, bodyUV).build('hl', scene, liner, root)
    this.casters.push(body)

    yield
    // 引擎罩、垂直尾翼、水平安定面、艙門（滑到後面）
    const g = new Geo()
    g.loft(cowlP, 60, 40, (p) => [p[0], p[1] - 1.3, p[2] > 2.7 ? 1 : p[2] < -4 ? -1 : 0], (_u, v) => v > 0.17 && v < 0.83, 0, rect(0, 1024, 1024, 512))
    g.loft(finP, 14, 26, (p) => [p[0], 0, p[2] + 8.6 + 0.58 * (p[1] - 0.85)], undefined, 0, rect(1024, 1024, 1024, 512))
    const shell = g.build('hs', scene, paint, root); this.casters.push(shell)
    const u0 = bodyU(DOOR.z - DOOR.hz), u1 = bodyU(DOOR.z + DOOR.hz)
    const door = new Geo().loft((u, v) => bodyP(u0 + (u1 - u0) * u, 0.10 + 0.31 * v), 14, 22, outB, (u, v) => doorD(bodyP(u0 + (u1 - u0) * u, 0.10 + 0.31 * v)) < 0.02, 0.075, (u, v) => bodyUV(u0 + (u1 - u0) * u, 0.10 + 0.31 * v)).build('hd', scene, paint, root)
    door.position.z = -2.22; door.position.x = 0.02

    yield
    // 玻璃
    const glass = new PBRMaterial('heliGlass', scene); glass.albedoColor = new Color3(0.015, 0.03, 0.032); glass.metallic = 0; glass.roughness = 0.04; glass.alpha = 0.30; glass.backFaceCulling = false; glass.indexOfRefraction = 1.5; glass.useRadianceOverAlpha = true; M.fin(glass)
    const near = (u: number, v: number) => { const e = 0.004, p = bodyP(u, v), a = bodyP(u - e, v), b = bodyP(Math.min(1, u + e), v), c = bodyP(u, v - e), d = bodyP(u, v + e), A = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], B = [d[0] - c[0], d[1] - c[1], d[2] - c[2]]; let n: P3 = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]; const l = Math.hypot(...n) || 1, o = outB(p), s = (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0 ? -1 : 1) / l; n = [n[0] * s, n[1] * s, n[2] * s]; return glassD(p, n) < 0.10 && doorD(p) > 0 }
    const gl = new Geo().loft(bodyP, 132, 64, outB, near, -0.014).build('hg', scene, glass, root); gl.alphaIndex = 10

    yield
    // 金屬零件（一個網格）
    const k = new Geo(); const dark: P3 = [0.045, 0.047, 0.05], steel: P3 = [0.42, 0.43, 0.44], white: P3 = [0.72, 0.73, 0.72], org: P3 = [0.72, 0.14, 0.03]
    k.col(...dark)
    for (const s of [-1, 1]) {
      k.at([s * 0.60, 1.66, 2.42], [82, 0, 0], (q) => { q.col(...steel).torus(0.215, 0.035, 22, 8); q.col(0.015, 0.015, 0.016).cyl(0.19, 0.12, 0.10, 18) }) // 進氣口
      k.at([s * 0.84, 1.62, -2.35], [-68, s * 32, 0], (q) => { q.col(0.20, 0.17, 0.145).cyl(0.20, 0.225, 0.75, 20, false); q.at([0, 0.1, 0], null, (r) => r.col(0.012, 0.011, 0.01).cyl(0.19, 0.19, 0.02, 18)) }) // 排氣管
      // 起落架短艙、輪子
      k.at([s * 1.30, -0.98, -1.35], [90, 0, 0], (q) => q.col(...org).sphere(0.30, 1.02, 0.27, 20))
      k.at([s * 1.36, -1.62, -1.40], [0, 0, 90], (q) => { q.col(0.02, 0.02, 0.021).torus(0.245, 0.095, 24, 10); q.col(...steel).cyl(0.17, 0.17, 0.12, 16) }); k.at([s * 1.33, -1.34, -1.38], [4, 0, 0], (q) => q.col(...steel).cyl(0.05, 0.05, 0.62, 10))
      k.at([s * 0.13, -1.70, 3.85], [0, 0, 90], (q) => { q.col(0.02, 0.02, 0.021).torus(0.17, 0.065, 20, 8); q.col(...steel).cyl(0.115, 0.115, 0.06, 14) })
      // 水平安定面
      k.at([0, 0.93, -7.55], [0, 0, s * -90], (q) => q.col(...org).surf((u, v) => { const c = 1.05 - 0.35 * u, f = foil(v, c, 0.12), a = foil((v + 0.01) % 1, c, 0.12), b = foil((v + 0.99) % 1, c, 0.12), dx = a[0] - b[0], dy = a[1] - b[1]; const l = Math.hypot(dx, dy) || 1; return [f[1], 0.15 + 1.75 * u, f[0] - 0.18 * u, dx / l * -1, 0, dy / l, u, v] }, 4, 20)); k.at([s * 1.92, 0.93, -7.75], null, (q) => q.col(...org).box(0.05, 0.62, 0.72, 0.02))
      k.at([s * 0.30, 0.05, 5.72], [68, 0, 0], (q) => q.col(...steel).cyl(0.018, 0.012, 0.42, 8)) // 皮托管
    }
    k.at([0, -1.48, 3.85], [6, 0, 0], (q) => q.col(...steel).cyl(0.055, 0.055, 0.5, 12))
    // 主旋翼桅與轂
    k.at([0, 2.28, 0.1], null, (q) => q.col(0.09, 0.092, 0.095).cyl(0.36, 0.20, 0.28, 24)); k.at([0, 2.48, 0.1], null, (q) => q.col(...steel).cyl(0.10, 0.10, 0.4, 16))
    // 絞車：吊臂、馬達鼓、滑輪
    k.at([1.10, 1.70, 0.75], [0, 0, -84], (q) => q.col(...white).cyl(0.09, 0.075, 1.5, 14)); k.at([1.02, 1.62, 0.36], [0, 0, -84], (q) => q.col(...dark).cyl(0.035, 0.035, 1.3, 8))
    k.at([1.50, 1.90, 0.75], [90, 0, 0], (q) => { q.col(...org).cyl(0.19, 0.19, 0.46, 20); q.col(...dark).cyl(0.205, 0.205, 0.08, 20) }); k.at([1.86, 1.70, 0.75], [0, 0, 90], (q) => q.col(...steel).cyl(0.09, 0.09, 0.05, 16))
    // 門邊把手、踏板、天線、燈具外殼
    k.tube([[1.18, 0.95, 1.80], [1.27, 0.90, 1.82], [1.29, 0.2, 1.82], [1.20, 0.12, 1.80]], 0.018); k.at([1.26, -1.16, 0.55], null, (q) => q.col(0.10, 0.10, 0.105).box(0.30, 0.045, 1.9, 0.015))
    k.at([0, -1.20, -3.4], [-20, 0, 0], (q) => q.col(...dark).box(0.02, 0.34, 0.16, 0.008)); k.at([0, 1.62, -4.0], [-28, 0, 0], (q) => q.col(...white).box(0.02, 0.42, 0.17, 0.008)); k.at([-0.35, 1.95, -3.0], [-15, 0, 0], (q) => q.col(...dark).cyl(0.01, 0.005, 1.0, 6))
    k.tube([[0, 1.42, -4.6], [0, 1.75, -5.6], [0, 2.4, -8.0]], 0.006, 5)
    k.at([SPOT.x, SPOT.y, SPOT.z], [115, 0, 0], (q) => { q.col(...dark).cyl(0.13, 0.20, 0.26, 20); q.at([0, 0.135, 0], null, (r) => r.col(0.9, 0.92, 0.95).cyl(0.18, 0.18, 0.01, 20)) }) // 探照燈
    k.at([0.36, -1.36, 4.75], null, (q) => { q.col(0.10, 0.105, 0.11).sphere(0.21, 0.23, 0.21, 20); q.at([0.02, -0.03, 0.17], [90, 0, 0], (r) => r.col(0.01, 0.012, 0.02).cyl(0.085, 0.085, 0.09, 16)); q.at([0, 0.2, 0], null, (r) => r.col(...dark).cyl(0.13, 0.17, 0.16, 16)) }) // 熱像儀球
    const metal = M.plain('heliMetal', 0.42, 0.35); this.casters.push(k.build('hm', scene, metal, root))

    yield
    // 艙內
    const f = new Geo()
    f.at([0, -0.92, 0.9], null, (q) => q.col(0.10, 0.105, 0.11).box(2.0, 0.06, 7.0, 0.01))
    f.at([0, 0.02, -2.5], null, (q) => q.col(0.09, 0.09, 0.095).box(1.9, 2.0, 0.05, 0.01))
    f.at([-0.75, -0.45, 0.4], null, (q) => { q.col(0.14, 0.15, 0.13).box(0.5, 0.08, 2.4); q.at([-0.24, 0.42, 0], null, (r) => r.box(0.06, 0.8, 2.4)) })
    f.at([0, -0.24, 4.62], [-18, 0, 0], (q) => { q.col(0.030, 0.031, 0.033).box(1.72, 0.66, 0.34, 0.05); q.at([0, 0.35, -0.16], null, (r) => r.box(1.80, 0.05, 0.52, 0.02)) }) // 儀表台
    f.at([0, -0.60, 3.75], [-14, 0, 0], (q) => q.col(0.035, 0.036, 0.038).box(0.36, 0.42, 1.3, 0.03))
    for (const s of [-1, 1]) {
      f.at([s * 0.52, 0, 3.02], null, (q) => {
        q.at([0, -0.52, 0], null, (r) => r.col(0.07, 0.072, 0.075).box(0.50, 0.16, 0.50, 0.04)); q.at([0, 0.02, -0.27], [-8, 0, 0], (r) => r.box(0.48, 0.98, 0.12, 0.05))
        q.at([0, -0.60, 0.62], [-14, 0, 0], (r) => r.col(0.03, 0.03, 0.032).cyl(0.018, 0.018, 0.62, 8)); q.at([0, -0.28, 0.54], null, (r) => r.box(0.05, 0.14, 0.05, 0.02)); q.at([s * -0.32, -0.55, 0.15], [55, 0, 0], (r) => r.cyl(0.02, 0.02, 0.55, 8))
      })
    }
    const inner = M.plain('heliInner', 0.85, 0, { environmentIntensity: 0.6 }); f.build('hi', scene, inner, root); this.cockpit(scene, M.plain('heliPit', 0.8, 0, { backFaceCulling: false, twoSidedLighting: true, environmentIntensity: 0.55 }), root); this.outer.push(...scene.meshes.filter((m) => ['hb', 'hl', 'hg', 'hs', 'hd'].includes(m.name)) as Mesh[])
    yield
    // 兩位機組員（右座在座艙視角時隱藏）
    for (const s of [-1, 1]) { const c = new Geo(); c.at([s * 0.52, 0, 3.02], null, (q) => this.pilot(q, s)); const m = c.build('crew' + s, scene, M.plain('crew', 0.6, 0), root); if (s > 0) this.pilotR = m }
    this.doorCrew = new TransformNode('doorCrew', scene); this.doorCrew.parent = root

    yield
    // 發光儀表
    this.panel = M.canvas('panel', 1024, 384, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 384) })
    const pm = new StandardMaterial('panel', scene); pm.disableLighting = true; pm.emissiveTexture = this.panel; pm.diffuseColor = Color3.Black(); pm.specularColor = Color3.Black()
    const pg = new Geo(); pg.at([0, -0.24, 4.62], [-18, 0, 0], (q) => { const a = q.v(-0.82, -0.28, -0.176, 0, 0, -1, 0, 0), b = q.v(0.82, -0.28, -0.176, 0, 0, -1, 1, 0), c = q.v(0.82, 0.29, -0.176, 0, 0, -1, 1, 1), d = q.v(-0.82, 0.29, -0.176, 0, 0, -1, 0, 1); q.quad(a, b, c, d) }); pg.build('hp', scene, pm, root)

    // 雨刷
    for (const s of [-1, 1]) { const n = new TransformNode('wiper' + s, scene); n.parent = root; n.position.set(s * 0.50, 0.03, 5.03); n.rotation.x = -0.70; const w = new Geo().col(0.02, 0.02, 0.021); w.at([0, 0.36, 0.03], null, (q) => q.box(0.018, 0.74, 0.018, 0.004)); w.at([0, 0.46, 0.012], null, (q) => q.box(0.035, 0.58, 0.012, 0.003)); w.build('wm', scene, metal, n); this.wipers.push(n) }

    yield
    // 旋翼：五片槳葉（帶扭轉）與高速模糊盤
    this.rotor = new TransformNode('rotor', scene); this.rotor.parent = root; this.rotor.position.copyFrom(HUB); this.rotor.rotation.x = 0.045
    const hub = new Geo().col(0.10, 0.10, 0.105); hub.cyl(0.24, 0.20, 0.17, 20); hub.at([0, 0.13, 0], null, (q) => q.col(...steel).sphere(0.17, 0.10, 0.17, 16)); const bl = new Geo()
    for (let i = 0; i < 5; i++) {
      hub.at([0, 0, 0], [0, i * 72, 0], (q) => { q.at([0, 0, 0.42], [90, 0, 0], (r) => r.col(0.12, 0.12, 0.125).cyl(0.075, 0.06, 0.5, 12)); q.at([0.09, -0.12, 0.36], [80, 0, 0], (r) => r.col(...steel).cyl(0.014, 0.014, 0.4, 6)) })
      bl.at([0, 0, 0], [0, i * 72, 0], (q) => q.surf((u, v) => { const r0 = 0.65 + (ROTOR_R - 0.65) * u, ch = u < 0.06 ? 0.16 + u * 5 : u > 0.94 ? 0.46 * (1 - (u - 0.94) * 6) : 0.46, tw = (11 - 10 * u) * Math.PI / 180, F = foil(v, ch, 0.11), a = foil((v + 0.01) % 1, ch, 0.11), b = foil((v + 0.99) % 1, ch, 0.11), dx = a[0] - b[0], dy = a[1] - b[1], c = Math.cos(tw), s = Math.sin(tw), l = Math.hypot(dx, dy) || 1, sag = 0.05 * u + 0.16 * u * u; const tip = u > 0.965; q.color = tip ? [0.72, 0.55, 0.05] : u > 0.9 ? [0.7, 0.71, 0.7] : [0.045, 0.047, 0.05]; return [F[0] * c + F[1] * s, F[1] * c - F[0] * s + sag, r0, -dy / l * c + dx / l * s, dx / l * c + dy / l * s, 0, u, v] }, 24, 14))
    }
    hub.build('hub', scene, metal, this.rotor)
    this.bladeMat = new PBRMaterial('blade', scene); this.bladeMat.metallic = 0; this.bladeMat.roughness = 0.5; M.fin(this.bladeMat)
    this.blades = bl.build('blades', scene, this.bladeMat, this.rotor); this.blades.alphaIndex = 12; this.casters.push(this.blades)
    const dt = M.canvas('disc', 512, 512, (x) => { // 模糊盤：五個由濃到淡的扇形＋葉尖黃圈
      const im = x.createImageData(512, 512); for (let j = 0; j < 512; j++) for (let i = 0; i < 512; i++) { const a = (i - 255.5) / 255, b = (j - 255.5) / 255, r = Math.hypot(a, b), t = ((Math.atan2(b, a) / 6.283185 + 1) * 5) % 1, q = (j * 512 + i) * 4; if (r > 1 || r < 0.06) continue; const sect = Math.pow(1 - t, 2.2) * 0.8 + 0.20, e = Math.min(1, (1 - r) * 40) * Math.min(1, (r - 0.06) * 12), al = sect * e * (0.55 / (0.5 + r * 0.8)), tip = r > 0.965; im.data[q] = tip ? 205 : r > 0.9 ? 150 : 34; im.data[q + 1] = tip ? 165 : r > 0.9 ? 152 : 36; im.data[q + 2] = tip ? 45 : r > 0.9 ? 152 : 40; im.data[q + 3] = al * 150 } x.putImageData(im, 0, 0)
    }, true)
    this.discMat = new StandardMaterial('disc', scene); this.discMat.diffuseTexture = dt; this.discMat.useAlphaFromDiffuseTexture = true; this.discMat.specularColor = Color3.Black(); this.discMat.backFaceCulling = false; this.discMat.ambientColor = Color3.White(); this.discMat.disableDepthWrite = true
    const dg = new Geo().surf((u, v) => { const a = u * 6.283185, r = 0.02 + v * ROTOR_R; return [Math.cos(a) * r, 0.05 * v + 0.16 * v * v, Math.sin(a) * r, 0, 1, 0, 0.5 + Math.cos(a) * r / ROTOR_R * 0.498, 0.5 + Math.sin(a) * r / ROTOR_R * 0.498] }, 48, 6)
    this.disc = dg.build('disc', scene, this.discMat, this.rotor); this.disc.alphaIndex = 13
    yield
    // 尾旋翼
    this.tail = new TransformNode('tail', scene); this.tail.parent = root; this.tail.position.set(0.34, 3.28, -9.35)
    const tg = new Geo().col(0.08, 0.08, 0.085); tg.at([0, 0, 0], [0, 0, 90], (q) => q.cyl(0.10, 0.08, 0.26, 14)); for (let i = 0; i < 4; i++) tg.at([0.06, 0, 0], [i * 90, 0, 0], (q) => { q.at([0, 0.72, 0], [0, 12, 0], (r) => r.col(0.06, 0.062, 0.065).box(0.022, 1.2, 0.19, 0.008)); q.at([0, 1.28, 0], [0, 12, 0], (r) => r.col(0.72, 0.1, 0.05).box(0.023, 0.13, 0.19, 0.008)) }); tg.build('tr', scene, metal, this.tail)
    const td = new Geo().at([0.06, 0, 0], [0, 0, 90], (q) => q.surf((u, v) => { const a = u * 6.283185, r = v * 1.36; return [Math.cos(a) * r, 0, Math.sin(a) * r, 0, 1, 0, 0.5 + Math.cos(a) * v * 0.498, 0.5 + Math.sin(a) * v * 0.498] }, 32, 2)).build('td', scene, this.discMat, this.tail); td.alphaIndex = 11

    // 航行燈
    const lamp = (n: string, c: [number, number, number], at: P3, r = 0.045) => { const m = new Geo().at(at, null, (q) => q.sphere(r, r, r, 10)).build(n, scene, M.glow('gl' + n, c, 6), root); return m }
    this.nav = lamp('navR', [0, 1, 0.25], [1.92, 1.27, -7.72]); lamp('navL', [1, 0.05, 0.03], [-1.92, 1.27, -7.72]); this.strobe = lamp('strobe', [1, 1, 1], [0, 3.56, -9.5], 0.06); lamp('beacon', [1, 0.06, 0.03], [0, -1.30, -2.4], 0.06)
  }
  pilotR!: Mesh; private outer: Mesh[] = []; private frame!: Mesh
  /** 座艙視角專用的內裝：窗框、門框、頂板、艙壁，沿著同一個機身曲面長出來 */
  private cockpit(scene: Scene, mat: PBRMaterial, root: TransformNode) {
    const g = new Geo(), P = (z: number, v: number, off = 0.05): P3 => { const p = bodyP(bodyU(z), v), c: P3 = [0, -0.1, z], l = Math.hypot(p[0], p[1] - c[1]) || 1; return [p[0] - p[0] / l * off, p[1] - (p[1] - c[1]) / l * off, z > 4.6 ? z - off * 0.6 : z] }
    const line = (z0: number, v0: number, z1: number, v1: number, r: number, n = 16) => g.tube(Array.from({ length: n + 1 }, (_, i) => P(z0 + (z1 - z0) * i / n, v0 + (v1 - v0) * i / n)), r, 10)
    const wall = (z0: number, z1: number, v0: number, v1: number, off = 0.06) => g.surf((u, v) => { const z = z0 + (z1 - z0) * u, w = v0 + (v1 - v0) * v, p = P(z, w, off), l = Math.hypot(p[0], p[1] + 0.1) || 1; return [p[0], p[1], p[2], -p[0] / l, -(p[1] + 0.1) / l, -0.15, u * 3, v * 6] }, 20, 20)
    g.col(0.20, 0.205, 0.21); wall(-1.0, 3.62, 0.375, 0.625); g.col(0.115, 0.12, 0.125)
    for (const s of [0, 1]) { const m = (v: number) => (s ? 1 - v : v); wall(-1.0, 5.6, m(0), m(0.262)); line(5.05, m(0.262), 2.35, m(0.262), 0.030); line(3.62, m(0.385), 4.95, m(0.262), 0.042); line(3.62, m(0.385), 1.2, m(0.385), 0.034); line(2.42, m(0.25), 2.42, m(0.40), 0.060); wall(-1.0, 2.40, m(0.25), m(0.40)) }
    line(3.62, 0.375, 3.62, 0.625, 0.045); line(3.62, 0.5, 5.30, 0.5, 0.030); g.tube(Array.from({ length: 21 }, (_, i) => P(5.05 + 0.32 * Math.sin(i / 20 * Math.PI), 0.262 + 0.476 * i / 20)), 0.036, 10)
    // 頂板開關面板
    g.at([0, 1.27, 3.05], [4, 0, 0], (q) => { q.col(0.05, 0.052, 0.055).box(0.42, 0.05, 0.85, 0.015); for (let i = 0; i < 24; i++) { q.col(...((i * 7) % 5 === 0 ? [0.5, 0.33, 0.05] : [0.32, 0.33, 0.33]) as P3); q.at([-0.15 + (i % 4) * 0.10, -0.035, -0.34 + Math.floor(i / 4) * 0.13], null, (r) => r.box(0.02, 0.03, 0.035, 0.005)) } })
    this.frame = g.build('pit', scene, mat, root); this.frame.setEnabled(false)
  }
  private pilot(q: Geo, s: number) {
    const suit: P3 = [0.55, 0.115, 0.03], hel: P3 = [0.72, 0.73, 0.72], dark: P3 = [0.03, 0.032, 0.035]
    q.at([0, -0.08, -0.08], [-6, 0, 0], (r) => { r.col(...suit).sphere(0.215, 0.36, 0.15, 18); r.at([0, 0.02, 0.10], null, (t) => t.col(0.05, 0.055, 0.05).box(0.32, 0.42, 0.10, 0.05)) })
    q.at([0, 0.36, -0.06], null, (r) => { r.col(0.42, 0.27, 0.20).sphere(0.085, 0.12, 0.09, 12) })
    q.at([0, 0.52, -0.05], null, (r) => { r.col(...hel).sphere(0.145, 0.155, 0.165, 22); r.at([0, -0.015, 0.055], null, (t) => t.col(...dark).sphere(0.122, 0.082, 0.125, 18)); r.at([0, -0.10, 0.10], null, (t) => t.col(0.46, 0.30, 0.22).sphere(0.075, 0.065, 0.07, 12)); r.tube([[0.13 * s, -0.05, 0.02], [0.12 * s, -0.12, 0.12], [0.03 * s, -0.135, 0.175]], 0.008, 6); for (const e of [-1, 1]) r.at([e * 0.135, -0.03, 0], [0, 0, 90], (t) => t.col(...dark).cyl(0.06, 0.05, 0.05, 14)) })
    for (const e of [-1, 1]) { r3(q.col(...suit), [[e * 0.21, 0.13, -0.06], [e * 0.28, -0.12, 0.05], [e * 0.13, -0.24, 0.42]], 0.062); q.at([e * 0.10, -0.25, 0.49], null, (t) => t.col(...dark).sphere(0.05, 0.05, 0.065, 10)); r3(q.col(...suit), [[e * 0.10, -0.40, -0.05], [e * 0.14, -0.34, 0.42], [e * 0.13, -0.72, 0.72]], 0.085); q.at([e * 0.13, -0.80, 0.80], null, (t) => t.col(...dark).box(0.10, 0.10, 0.26, 0.03)) }
  }
  /** 熱像：機身只剩半透明的輪廓，看得到後面的海和人 */
  private xray: ShaderMaterial | null = null; private worn = new Map<Mesh, Material | null>(); private hid: Mesh[] = []
  ghost(on: boolean, cam?: Vector3) {
    const L = this.root.getChildMeshes() as Mesh[]; if (!this.xray) { const x = (this.xray = new ShaderMaterial('xray', this.root.getScene(), 'xray', { attributes: ['position', 'normal'], uniforms: ['world', 'viewProjection', 'uCam'], needAlphaBlending: true })); x.disableDepthWrite = true; const b = L.find((m) => m.name === 'hb'); x.setVector3('uCam', Vector3.Zero()); if (b) x.forceCompilation(b) }
    if (cam) { this.xray.setVector3('uCam', cam); return } if (on === this.worn.size > 0) return
    if (on) for (const m of L) { if (/^(hb|hs|hd|hub|tr)$/.test(m.name)) { this.worn.set(m, m.material); m.material = this.xray } else if (m.isVisible && m !== this.frame) { m.isVisible = false; this.hid.push(m) } } else { for (const [m, q] of this.worn) m.material = q; for (const m of this.hid) m.isVisible = true; this.worn.clear(); this.hid = [] }
  }
  setInside(inside: boolean) { this.pilotR.setEnabled(!inside); this.frame.setEnabled(inside); for (const m of this.outer) m.setEnabled(!inside) }
  update(dt: number, t: number, wiping: boolean) {
    // 真實轉速會和更新率混疊；高速時用模糊盤加低速可辨的葉影
    const r = this.rpm; this.spin += dt * (r > 0.5 ? 19.7 : r * 30); this.rotor.rotation.y = -this.spin; this.tail.rotation.x = this.spin * 2.7
    const k = Math.min(1, Math.max(0, (r - 0.35) / 0.4)); this.disc.visibility = k; this.bladeMat.alpha = 1 - 0.72 * k
    this.strobe.setEnabled(t % 1.1 < 0.06); for (let i = 0; i < 2; i++) this.wipers[i].rotation.z = wiping ? Math.sin(t * 5.2) * 0.62 + 0.05 : 0.70
  }
}
const r3 = (q: Geo, p: P3[], r: number) => { q.tube(p, r, 10); for (const a of p) q.at(a, null, (t) => t.sphere(r, r, r, 10)) }
