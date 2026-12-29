import * as THREE from 'three'
import { grab } from '../core/net'
import { ktx } from '../core/ktx'
import { fx } from '../core/g'
import type { Elephant } from './elephant'
/** tools/elephant.py（或 beasts.py）→ pack.mjs 產生的動物：量化頂點、三層細節共用頂點與貼圖。骨架靜止姿勢只有平移 */
export type Bone = { n: string; p: string | null; t: [number, number, number] }
export type Meta = { hip: number; shoulder: number; lidAxis: number[]; eye: number[]; eyeR: number; trunkLen: number; tip: number[]; mouth: number[]; [k: string]: unknown }
export type Skel = { names: string[]; idx: Record<string, number>; parent: Int16Array; rest: Float32Array; n: number; meta: Meta }
export type BeastAsset = { name: string; skel: Skel; at: Record<string, THREE.BufferAttribute>; index: THREE.BufferAttribute; ranges: [number, number][]; tris: number[]; map: THREE.Texture; nrm: THREE.Texture; min: number[]; scale: number; webp: boolean }
export function skelOf(h: { bones: Bone[]; meta: Meta }): Skel {
  const names = h.bones.map((b) => b.n), idx: Record<string, number> = {}; names.forEach((n, i) => { idx[n] = i })
  const parent = new Int16Array(names.length), rest = new Float32Array(names.length * 3); h.bones.forEach((b, i) => { parent[i] = b.p ? idx[b.p] : -1; rest.set(b.t, i * 3) })
  return { names, idx, parent, rest, n: names.length, meta: h.meta }
}
export async function loadBeast(name: string, maxTex = 2048, webp = false, dir = 'ele/'): Promise<BeastAsset> {
  const T = async (u: string, srgb: boolean) => { const b = await createImageBitmap(await (await fetch(u)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), t = new THREE.Texture(b as unknown as HTMLImageElement); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t }
  const [buf, map, nrm] = await Promise.all([grab(`ele/${name}.bin`), webp ? T(`/art/tex_src/ele/${name}_c.webp`, true) : ktx(`${dir}${name}_c.ktx2`, true, maxTex), webp ? T(`/art/tex_src/ele/${name}_n.webp`, false) : ktx(`${dir}${name}_n.ktx2`, false, maxTex)])
  const hl = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), v = h.verts as number
  let o = 4 + hl
  const P = new Uint16Array(buf, o, v * 4); o += v * 8; const N = new Int8Array(buf, o, v * 4); o += v * 4; const U = new Uint16Array(buf, o, v * 2); o += v * 4; const I = new Uint8Array(buf, o, v * 4); o += v * 4; const W = new Uint8Array(buf, o, v * 4); o += v * 4
  const at = { position: new THREE.BufferAttribute(P, 4, true), normal: new THREE.BufferAttribute(N, 4, true), uv: new THREE.BufferAttribute(U, 2, true), aBi: new THREE.BufferAttribute(I, 4), aBw: new THREE.BufferAttribute(W, 4, true) }
  /* 三層細節接成一條索引，用 drawRange 選：影子可以直接改用較粗的那一層 */
  const L = h.idx as number[], all = new Uint16Array(L.reduce((a, b) => a + b, 0)), ranges: [number, number][] = []; let q = 0; for (const n of L) { all.set(new Uint16Array(buf, o, n), q); ranges.push([q, n]); q += n; o += (n + (n % 2)) * 2 }
  return { name, skel: skelOf(h), at, index: new THREE.BufferAttribute(all, 1), ranges, tris: L.map((n) => n / 3), map, nrm, min: h.min, scale: h.scale, webp }
}
const SKIN = /* glsl */`
attribute vec4 aBi, aBw; attribute vec2 aRow; uniform highp sampler2D tBone; uniform vec4 uDq; varying vec3 vBd; varying float vKind;
mat4 bm_( float i ) { int r = int(aRow.x + 0.5), c = int(i + 0.5) * 3; vec4 a = texelFetch(tBone, ivec2(c, r), 0), b = texelFetch(tBone, ivec2(c + 1, r), 0), d = texelFetch(tBone, ivec2(c + 2, r), 0); return mat4(a.x, b.x, d.x, 0., a.y, b.y, d.y, 0., a.z, b.z, d.z, 0., a.w, b.w, d.w, 1.); }
mat4 sk_() {
  mat4 skin = bm_(aBi.x) * aBw.x;
  if (aBw.y > 0.0) skin += bm_(aBi.y) * aBw.y;
  if (aBw.z > 0.0) skin += bm_(aBi.z) * aBw.z;
  if (aBw.w > 0.0) skin += bm_(aBi.w) * aBw.w;
  return skin;
}`
const NRM = (webp: boolean) => webp ? 'vec4 gN0 = texture2D(normalMap, vNormalMapUv); vec3 gNt = vec3(gN0.rg, gN0.b);' : 'vec4 gN0 = texture2D(normalMap, vNormalMapUv); vec3 gNt = vec3(gN0.r, gN0.a, clamp(0.698 + gN0.b - gN0.r, 0.05, 1.0));'
/** 群體批次：同一種動物不論幾隻，每層細節一次繪製。骨架矩陣（世界座標）每隻一列放在貼圖裡。
 *  用法：begin() → 每隻 add(row 資料, 細節層) → end()。data 直接寫 3×4 列主矩陣。 */
export class Herd {
  group = new THREE.Group(); tex: THREE.DataTexture; data: Float32Array; stride: number; private rows: THREE.InstancedBufferAttribute[] = []; private geos: THREE.InstancedBufferGeometry[] = []; meshes: THREE.Mesh[] = []; count = 0
  mat: THREE.MeshStandardMaterial; /** 近看才加的細裂紋 */ uDet = { value: 1 };
  constructor(public a: BeastAsset, public cap: number, detail: THREE.Texture | null, shadowLod = 1) {
    const B = a.skel.n; this.stride = B * 12; this.data = new Float32Array(B * 3 * cap * 4); this.tex = new THREE.DataTexture(this.data, B * 3, cap, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true
    const u = { tBone: { value: this.tex }, uDq: { value: new THREE.Vector4(a.min[0], a.min[1], a.min[2], a.scale) }, uDet: this.uDet, tDet: { value: detail } }
    const m = this.mat = new THREE.MeshStandardMaterial({ map: a.map, normalMap: a.nrm, roughness: 1, metalness: 0, side: THREE.DoubleSide }); m.normalScale.set(1.25, 1.25)
    fx(m, {
      key: 'beast' + (a.webp ? 'w' : '') + (detail ? 'd' : ''), uniforms: u, vertPars: SKIN,
      vertNormal: 'mat4 S_ = sk_(); objectNormal = mat3(S_) * normal.xyz;',
      vert: 'vBd = position.xyz * uDq.w + uDq.xyz; vKind = aRow.y; transformed = (S_ * vec4(vBd, 1.0)).xyz;',
      fragPars: 'varying vec3 vBd; varying float vKind; uniform float uDet; uniform sampler2D tDet;',
      frag: [
        ['#include <map_fragment>', `#include <map_fragment>
          /* 擋在鏡頭前的家人整頭用網點淡掉（-4 一級，共 15 級）；主角（+2）不淡 */ float fd_ = floor((1.02 - vKind) * 0.25), vw_ = vKind + fd_ * 4.0; if (fd_ > 0.5) { float ig = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); if (1.0 - fd_ / 15.0 <= ig) discard; }
          float wet_ = max(uWet, vw_ > 1.5 ? vw_ - 2.0 : clamp(vw_, 0.0, 1.0)); diffuseColor.rgb *= 1.32 * mix(vec3(1.0), vec3(0.64, 0.62, 0.61), wet_);`],
        ['#include <roughnessmap_fragment>', NRM(a.webp) + ` float roughnessFactor = roughness * gNt.b * (1.0 - 0.34 * wet_);`],
        ['#include <normal_fragment_maps>', `{ vec2 nxy = (gNt.rg * 2.0 - 1.0) * normalScale;
          ${detail ? `float dk = uDet * smoothstep(7.0, 1.5, length(vViewPosition)) * step(0.45, gNt.b);
          // 分支前先算好紋理梯度，裂紋權重為零的像素不用讀貼圖。
          vec2 duv = vNormalMapUv * 9.0, dx_ = dFdx(duv), dy_ = dFdy(duv);
          if (dk > 0.0) {
            vec4 dd = textureGrad(tDet, duv, dx_, dy_);
            nxy += (dd.rg * 2.0 - 1.0) * 0.9 * dk;
            diffuseColor.rgb *= 1.0 + (dd.b - 0.5) * 0.7 * dk;
          }` : ''}
          vec3 mapN = vec3(nxy, sqrt(max(0.02, 1.0 - dot(nxy, nxy)))); normal = normalize(tbn * mapN); }`],
        /* 耳朵薄，背光會透出暖色；邊緣有一圈塵土的柔光 */
        ['#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec3 V_ = normalize(vViewPosition); float e_ = pow(1.0 - saturate(dot(V_, normal)), 3.0); vec3 L_ = (viewMatrix * vec4(uSunDir, 0.0)).xyz;
            totalEmissiveRadiance += diffuseColor.rgb * uFogSun * e_ * (0.25 + 0.75 * saturate(dot(L_, normal) + 0.35)) * 0.55; }`],
      ],
    })
    const dm = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); dm.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + SKIN).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = (sk_() * vec4(position.xyz * uDq.w + uDq.xyz, 1.0)).xyz;') }; dm.customProgramCacheKey = () => 'beastDepth'
    a.ranges.forEach(([s0, n], i) => {
      const q = new THREE.InstancedBufferGeometry(); for (const k in a.at) q.setAttribute(k, a.at[k]); q.setIndex(a.index); q.setDrawRange(s0, n); q.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); const r = new THREE.InstancedBufferAttribute(new Float32Array(cap * 2), 2); q.setAttribute('aRow', r); q.instanceCount = 0
      const M = new THREE.Mesh(q, m); M.frustumCulled = false; M.matrixAutoUpdate = false; M.receiveShadow = M.castShadow = true; M.customDepthMaterial = dm; M.visible = false; M.renderOrder = -3; const [s1, n1] = a.ranges[Math.min(a.ranges.length - 1, Math.max(i, i + (i < 2 ? shadowLod : 0)))]
      M.onBeforeShadow = () => q.setDrawRange(s1, n1); M.onAfterShadow = () => q.setDrawRange(s0, n); this.rows.push(r); this.geos.push(q); this.meshes.push(M); this.group.add(M)
    })
  }
  private nl = [0, 0, 0]
  private rowDirty = [false, false, false]
  private bonesDirty = false
  private cache: { el: Elephant; revision: number; x: number; y: number; z: number; yaw: number; S: number }[] = []
  begin() { this.count = 0; this.nl.fill(0); this.rowDirty.fill(false); this.bonesDirty = false }
  private row(lod: number, wet: number) {
    const r = this.count++, i = Math.min(lod, this.geos.length - 1), a = this.rows[i].array, k = this.nl[i]++ * 2
    wet = Math.fround(wet)
    if (a[k] !== r || a[k + 1] !== wet) { a[k] = r; a[k + 1] = wet; this.rowDirty[i] = true }
    return r
  }
  /** 拿下一列來寫骨架矩陣；回傳起點。wet：這一隻身上多濕（泡過水） */
  add(lod: number, wet = 0) {
    this.bonesDirty = true
    const r = this.row(lod, wet)
    if (this.cache[r]) this.cache[r].revision = -1
    return r * this.stride
  }
  // 不限格時一次模擬可能畫好幾次。換象、更新姿勢或只改世界座標都必須重寫該列。
  elephant(e: Elephant, lod: number, wet: number) {
    const r = this.row(lod, wet)
    const c = this.cache[r] ??= { el: e, revision: -1, x: 0, y: 0, z: 0, yaw: 0, S: 0 }
    if (c.el === e && c.revision === e.revision && c.x === e.x && c.y === e.y && c.z === e.z && c.yaw === e.yaw && c.S === e.S) return
    c.el = e; c.revision = e.revision; c.x = e.x; c.y = e.y; c.z = e.z; c.yaw = e.yaw; c.S = e.S
    e.write(this.data, r * this.stride)
    this.bonesDirty = true
  }
  end() {
    for (let i = 0; i < this.geos.length; i++) {
      this.geos[i].instanceCount = this.nl[i]; this.meshes[i].visible = this.nl[i] > 0
      if (this.rowDirty[i]) {
        this.rows[i].clearUpdateRanges(); this.rows[i].addUpdateRange(0, this.nl[i] * 2); this.rows[i].needsUpdate = true
      }
    }
    if (this.bonesDirty) this.tex.needsUpdate = true
  }
}
