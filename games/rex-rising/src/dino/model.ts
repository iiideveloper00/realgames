import * as THREE from 'three'
import { ktx } from '../core/ktx'
import { grab } from '../core/net'
import { fx, G } from '../core/g'
/** 由 tools/sculpt.py + pack.mjs 產生的恐龍：量化頂點、三層 LOD 共用頂點與貼圖 */
export type BoneDef = { n: string; p: string | null; t: [number, number, number] }
export type DinoMeta = { hip: number; len: number; jawOpen?: number; lidAxis?: number[]; mouth?: number[]; eyeR?: number; fur?: { len: number; dens: number; layers: number }; [k: string]: unknown }
export type DinoAsset = { name: string; geos: THREE.BufferGeometry[]; bones: BoneDef[]; meta: DinoMeta; map: THREE.Texture; nrm: THREE.Texture; dequant: THREE.Matrix4; tris: number[] }
const V = (import.meta.env.DEV ? '?t=' + Date.now() : '')
export async function loadDino(name: string, maxTex = 2048, onBytes?: (n: number) => void): Promise<DinoAsset> {
  const [buf, map, nrm] = await Promise.all([
    grab(`dino/${name}.bin${V}`), tex(`dino/${name}_c.ktx2${V}`, true, maxTex), tex(`dino/${name}_n.ktx2${V}`, false, maxTex)])
  onBytes?.(buf.byteLength)
  const hl = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), v = h.verts as number
  let o = 4 + hl
  const P = new Uint16Array(buf, o, v * 4); o += v * 8
  const N = new Int8Array(buf, o, v * 4); o += v * 4
  const U = new Uint16Array(buf, o, v * 2); o += v * 4
  const I = new Uint8Array(buf, o, v * 4); o += v * 4
  const W = new Uint8Array(buf, o, v * 4); o += v * 4
  const at = { position: new THREE.BufferAttribute(P, 4, true), normal: new THREE.BufferAttribute(N, 4, true), uv: new THREE.BufferAttribute(U, 2, true), skinIndex: new THREE.BufferAttribute(I, 4), skinWeight: new THREE.BufferAttribute(W, 4, true) }
  const geos = (h.idx as number[]).map((n) => { const g = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(at)) g.setAttribute(k, a); g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, o, n), 1)); o += (n + (n % 2)) * 2; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 99); return g })
  const dequant = new THREE.Matrix4().compose(new THREE.Vector3(...(h.min as [number, number, number])), new THREE.Quaternion(), new THREE.Vector3(h.scale, h.scale, h.scale))
  return { name, geos, bones: h.bones, meta: h.meta, map, nrm, dequant, tris: (h.idx as number[]).map((n) => n / 3) }
}
export async function tex(url: string, srgb: boolean, max = 4096, repeat = false): Promise<THREE.Texture> {
  if (url.includes('.ktx2')) { const t = await ktx(url, srgb, max); if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t }
  const b = new Blob([await grab(url)]); let bmp = await createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })
  if (bmp.width > max) { const k = max / bmp.width; const small = await createImageBitmap(bmp, { resizeWidth: max, resizeHeight: Math.round(bmp.height * k), resizeQuality: 'medium' }); bmp.close(); bmp = small }
  const t = new THREE.Texture(bmp as unknown as HTMLImageElement); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.needsUpdate = true; return t
}
export type Skin = { tint?: [number, number, number]; /** 對手花紋：灰白身體、黑橫紋、臉上一塊血色、肩上三道舊爪痕。值是臉的顏色 */ mark?: [number, number, number]; dark?: number; detail?: boolean }
const MARK = /* glsl */`
  if (uMark.w > 0.0) { vec3 q = vBd; float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)), spine = 3.15 + 0.95 * smoothstep(1.6, 4.4, q.z);
    float wob = sin(q.y * 2.3 + q.z * 0.7) * 0.55 + sin(q.y * 5.1 - q.z * 1.9) * 0.22, band = smoothstep(0.10, 0.55, sin(q.z * 3.5 + wob)) * smoothstep(-1.15, 0.05, q.y - spine) * (1.0 - smoothstep(2.6, 3.7, q.z));
    vec3 pale = lm * vec3(2.75, 2.60, 2.35) + vec3(0.035, 0.032, 0.028); vec3 c = mix(pale, pale * 0.13, max(band, smoothstep(0.05, 0.5, q.y - spine - 0.35) * 0.8));
    float face = smoothstep(3.55, 4.25, q.z + (q.y - 4.0) * 0.35 + sin(q.y * 9.0) * 0.06); float mot = 0.5 + 0.5 * sin(q.x * 17.0 + sin(q.z * 11.0) * 1.7) * sin(q.y * 15.0 + q.z * 7.0), top = smoothstep(3.98, 4.30, q.y + mot * 0.10); c = mix(c, c * vec3(0.55, 0.50, 0.48), face * 0.55); c = mix(c, uMark.rgb * (0.20 + lm * 2.9) * (0.62 + 0.55 * mot), face * mix(0.12, 0.88, top));
    float u = q.z * 0.62 - q.y * 0.78 + 1.05, w = q.z * 0.78 + q.y * 0.62; float line = 1.0 - smoothstep(0.022, 0.05, abs(mod(u + 0.13, 0.26) - 0.13 + sin(w * 6.0) * 0.012)); float scar = line * step(abs(u), 0.39) * smoothstep(2.0, 2.35, w) * (1.0 - smoothstep(3.6, 4.0, w)) * step(0.35, abs(q.x));
    diffuseColor.rgb = mix(c, mix(vec3(0.30, 0.10, 0.08), c * 1.35, 0.35), scar * (0.55 + 0.35 * mot));
    if (uMark.w > 1.5) {
      // Raised, pale edges on three old shoulder scars, in bind space.
      float along = q.y - 3.12, across = q.z - 1.56 - along * 0.64 + 0.025 * sin(q.y * 12.0 + q.z * 4.0);
      float d = abs(mod(across + 0.175, 0.35) - 0.175);
      float taper = 1.0 - smoothstep(0.36, 0.78, abs(along + 0.32 * across));
      float mask = step(0.36, abs(q.x)) * step(abs(across), 0.52) * taper;
      vec3 healed = mix(c * 0.18, vec3(0.65, 0.42, 0.26) * (0.66 + lm), smoothstep(0.012, 0.054, d));
      diffuseColor.rgb = mix(c, healed, mask * (1.0 - smoothstep(0.055, 0.105, d)));
    } }`
const NRM = /* glsl */`
 { vec2 nxy = (gNt.ra * 2.0 - 1.0) * normalScale; vec3 mapN = vec3(nxy, sqrt(max(0.02, 1.0 - dot(nxy, nxy))));
   normal = normalize(tbn * mapN); }`
export function skinMaterial(a: DinoAsset, s: Skin = {}) {
  const uTint = { value: new THREE.Color(...(s.tint ?? [1, 1, 1])) }, uHit = { value: 0 }, uMark = { value: new THREE.Vector4(...(s.mark ?? [0, 0, 0]), s.mark ? s.detail ? 2 : 1 : 0) }, /** 主角：輪廓比別的恐龍亮一點，深色背景裡也找得到 */ uHero = { value: 0 }
  const m = new THREE.MeshStandardMaterial({ map: a.map, normalMap: a.nrm, roughness: 1, metalness: 0 }); m.normalScale.set(1.15, 1.15)
  fx(m, {
    key: 'dino', ibl: 0.62, uniforms: { uTint, uHit, uMark, uHero, uWet: G.uWet, uRim: G.uRim }, vertPars: 'varying vec3 vBd;', vert: 'vBd = (bindMatrix * vec4(position, 1.0)).xyz;', fragPars: 'uniform vec3 uTint; uniform vec4 uRim, uMark; uniform float uHit, uWet, uHero; varying vec3 vBd;',
    frag: [['#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb *= uTint * 1.32;' + MARK],
      ['#include <roughnessmap_fragment>', 'vec4 gNt = texture2D(normalMap, vNormalMapUv); /* 壓縮格式：r＝nx、a＝ny、b-r＝粗糙度（見 tools/make_ktx2.mjs） */ float roughnessFactor = roughness * clamp(0.698 + gNt.b - gNt.r, 0.05, 1.0) * (1.0 - 0.42 * uWet); diffuseColor.rgb *= 1.0 - 0.22 * uWet;'],
      ['#include <normal_fragment_maps>', NRM],
      // 皮膚薄處的柔光邊緣，讓輪廓從暗背景浮出
      ['#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { float rim = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 3.5); totalEmissiveRadiance += diffuseColor.rgb * uFogCol * rim * 0.55 + vec3(0.9,0.35,0.12) * uHit * (0.25 + rim);
          float e = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 2.6), up = dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), su = dot(normal, (viewMatrix * vec4(uSunDir, 0.0)).xyz);
          totalEmissiveRadiance += uRim.rgb * e * saturate(0.25 + 0.45 * up + 0.55 * su) * (0.10 + diffuseColor.rgb * 1.6) + diffuseColor.rgb * uRim.w * (0.75 + 0.25 * up) + uHero * uFogCol * (mix(vec3(1.0), diffuseColor.rgb / (max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) + 0.02), 0.75) * e * (0.35 + 0.65 * saturate(up + 0.35)) * 0.17 + diffuseColor.rgb * 0.38); }`]],
  })
  m.userData = { uTint, uHit, uMark, uHero }; return m
}
/** 殼層絨毛：沿法線外推數層，用細胞雜訊鏤空 */
export function furMaterial(a: DinoAsset, i: number, n: number, len: number, dens: number, uHero = { value: 0 }) {
  const eye = a.bones.find((b) => b.n === 'eye.L')!.t, er = a.meta.eyeR ?? 0.1, t = (i + 1) / n, v3 = (v: number[]) => ({ value: new THREE.Vector3(v[0], v[1], v[2]) })
  const m = new THREE.MeshLambertMaterial({ map: a.map, side: THREE.FrontSide })
  // 物種與層數都走 uniform：所有絨毛共用同一支著色器，換關、新對手出現時不必再編譯
  return fx(m, {
    key: 'fur', uniforms: { uHero, uMA: v3(a.meta.corner as number[]), uMB: v3(a.meta.mouth!), uEy: v3(eye), uFu: { value: new THREE.Vector4(t, len, dens, er) }, uFy: { value: (a.meta.furY as number) ?? 0.5 } }, vertPars: 'uniform vec3 uMA, uMB, uEy; uniform vec4 uFu; uniform float uFy; varying vec3 vBind; varying float vFl;',
    vert: `vBind = (bindMatrix * vec4(position, 1.0)).xyz; { vec3 bs = vec3(abs(vBind.x), vBind.yz); vec3 pa = vBind - uMA, ba = uMB - uMA; float hh = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      float face = smoothstep(0.17, 0.62, length(pa - ba * hh)) * smoothstep(uFu.w * 1.25, uFu.w * 3.2, distance(bs, uEy));
      vFl = smoothstep(uFy, uFy + 0.7, vBind.y) * face; float L = uFu.y * vFl; L /= bindMatrix[0][0]; transformed += normal * L * uFu.x + vec3(0.0, -0.35, -0.75) * L * uFu.x * uFu.x; }`,
    fragPars: `uniform vec4 uFu; uniform float uHero; varying vec3 vBind; varying float vFl;
      float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }`,
    frag: [['#include <map_fragment>', `#include <map_fragment>
      { vec3 q = vBind * vec3(uFu.z, uFu.z, uFu.z * 0.45); vec3 c = floor(q); vec3 f = fract(q) - 0.5; float r = h31(c);
        float keep = r * (1.0 - dot(f, f) * 1.6) * smoothstep(0.02, 0.3, vFl); if (vFl < 0.02 || keep < 0.16 + uFu.x * 0.62) discard;
        diffuseColor.rgb *= (0.62 + uFu.x * 0.75) * (0.8 + 0.4 * r); }`], ['#include <emissivemap_fragment>', `/* 羽絨表面的一層天光，省掉整套高光計算 */ totalEmissiveRadiance += uFogCol * (0.030 + 0.030 * uFu.x + diffuseColor.rgb * (0.22 + 0.30 * uHero));`]],
  })
}
export class DinoMesh extends THREE.Group {
  mesh: THREE.SkinnedMesh; fur: THREE.SkinnedMesh[] = []; bones: Record<string, THREE.Bone> = {}; rest: Record<string, THREE.Vector3> = {}; skeleton: THREE.Skeleton; mat: THREE.MeshStandardMaterial; lod = 0
  asset: DinoAsset; /** 這一格不用更新骨架（看不到，或遠到隔格更新就夠） */ still = false
  constructor(asset: DinoAsset, skin: Skin = {}) {
    super(); this.asset = asset
    const list: THREE.Bone[] = [], inv: THREE.Matrix4[] = []
    for (const b of asset.bones) {
      const o = new THREE.Bone(); o.name = b.n; const w = new THREE.Vector3(...b.t); this.rest[b.n] = w
      if (b.p) { o.position.copy(w).sub(this.rest[b.p]); this.bones[b.p].add(o) } else {
        // 骨頭底下只有骨頭，皮膚與絨毛是同層網格。保留世界矩陣更新，
        // 讓主畫面與陰影的繪製清單在根骨就停止搜尋可畫的物件。
        o.position.copy(w); o.visible = false; this.add(o)
      }
      this.bones[b.n] = o; list.push(o); inv.push(new THREE.Matrix4().makeTranslation(-w.x, -w.y, -w.z))
    }
    this.skeleton = new THREE.Skeleton(list, inv); { const S = this.skeleton, up = S.update.bind(S); S.update = () => { if (!this.still) up() } } this.mat = skinMaterial(asset, skin)
    this.mesh = this.mk(asset.geos[0], this.mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.add(this.mesh)
    const f = asset.meta.fur; if (f) for (let i = 0; i < f.layers; i++) { const m = this.mk(asset.geos[0], furMaterial(asset, i, f.layers, f.len, f.dens, this.mat.userData.uHero as { value: number })); m.receiveShadow = true; m.renderOrder = -3.6; this.fur.push(m); this.add(m) }
  }
  private mk(g: THREE.BufferGeometry, m: THREE.Material) { const s = new THREE.SkinnedMesh(g, m); s.skeleton = this.skeleton; s.bindMatrix.copy(this.asset.dequant); s.frustumCulled = false; s.renderOrder = -3.7; /* 只拿來排先後：不給的話，three 會在第一次畫時把每個頂點跑一遍骨架來算 */ s.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1); return s }
  updateMatrixWorld(force?: boolean) { if (!this.still || force) super.updateMatrixWorld(force) }
  setLod(i: number) { if (i === this.lod) return; this.lod = i; this.mesh.geometry = this.asset.geos[Math.min(i, 2)]; this.fur.forEach((f, k) => { f.geometry = this.mesh.geometry; f.visible = i === 0 || i === 1 && (this.fur.length - k) % 2 === 1 }) }
  /** 退場的恐龍收進池子重複用：骨架、材質、著色器都留著。新的一隻出場時不必再建一次，慢手機才不會頓一下 */
  private static pool = new WeakMap<DinoAsset, DinoMesh[]>(); private out = true
  static take(asset: DinoAsset, skin: Skin = {}) { const d = DinoMesh.pool.get(asset)?.pop(); if (!d) return new DinoMesh(asset, skin); d.out = true; d.renew(skin); return d }
  /** 回到剛建好的樣子 */
  private renew(s: Skin) {
    for (const b of this.asset.bones) { const o = this.bones[b.n], w = this.rest[b.n]; o.position.copy(w); if (b.p) o.position.sub(this.rest[b.p]); o.quaternion.identity(); o.scale.setScalar(1) }
    this.position.set(0, 0, 0); this.quaternion.identity(); this.scale.setScalar(1); this.visible = true; this.lod = -1; this.still = false; this.setLod(0); const m = this.mat, u = m.userData; m.roughness = 1; m.envMapIntensity = 1; (u.uTint.value as THREE.Color).setRGB(...(s.tint ?? [1, 1, 1])); u.uHit.value = 0; (u.uMark.value as THREE.Vector4).set(...(s.mark ?? [0, 0, 0]), s.mark ? s.detail ? 2 : 1 : 0)
  }
  retire() { this.removeFromParent(); if (!this.out) return; this.out = false; const L = DinoMesh.pool.get(this.asset) ?? []; DinoMesh.pool.set(this.asset, L); if (L.length < 10) L.push(this); else { this.skeleton.dispose(); this.mat.dispose(); for (const f of this.fur) (f.material as THREE.Material).dispose() } }
}
