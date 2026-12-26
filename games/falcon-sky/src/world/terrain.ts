import * as THREE from 'three'
import { ATMOS_PARS, G, inject } from './atmos'
import { clamp } from '../core/math'
import { CELL, M, N, plant, ranges, SIZE, unpack, type World } from './height'
import Decoder from './height.worker?worker&inline'

export { CELL, N, SIZE }
let lo: Float32Array, hi: Float32Array
let H: Uint16Array            // 高度 = H*0.1-60
export let forest: Uint8Array // 1024 格森林密度
export let world: World

const mirror = (i: number) => { i = ((i % (2 * N)) + 2 * N) % (2 * N); return i < N ? i : 2 * N - 1 - i }
/** 地面高度（公尺）；世界外以鏡射延伸 */
export function heightAt(x: number, z: number) {
  const u = (x + SIZE / 2) / CELL - .5, v = (z + SIZE / 2) / CELL - .5
  const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j
  const i0 = mirror(i), i1 = mirror(i + 1), j0 = mirror(j) * N, j1 = mirror(j + 1) * N
  return ((H[j0 + i0] * (1 - a) + H[j0 + i1] * a) * (1 - b) + (H[j1 + i0] * (1 - a) + H[j1 + i1] * a) * b) * .1 - 60
}
export function normalAt(x: number, z: number, e = 4, out = new THREE.Vector3()) {
  return out.set(heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)).normalize()
}
/** 地面或海面，取較高者 */
export const surfaceAt = (x: number, z: number) => Math.max(heightAt(x, z), 0)
export function forestAt(x: number, z: number) {
  const i = clamp(Math.floor((x + SIZE / 2) / 8), 0, 1023), j = clamp(Math.floor((z + SIZE / 2) / 8), 0, 1023)
  return forest[j * 1024 + i] / 255
}

export async function loadTerrain(onStep: (t: string) => void) {
  onStep('展開地形')
  const [buf, w] = await Promise.all([fetch('./data/height.bin').then(r => r.arrayBuffer()), fetch('./data/world.json').then(r => r.json())])
  world = w; [H, forest, lo, hi] = await decode(buf, w); onStep('種植森林')
}
type Decoded = [Uint16Array, Uint8Array, Float32Array, Float32Array]
/** 解高度圖、種森林：丟給背景執行緒，主執行緒同時去解貼圖；背景跑不起來就自己算 */
async function decode(buf: ArrayBuffer, w: World): Promise<Decoded> {
  const r = typeof Worker === 'undefined' ? null : await new Promise<Decoded | null>(ok => {
    let k: Worker | null = null; const end = (v: Decoded | null) => { k?.terminate(); clearTimeout(t); ok(v) }, t = setTimeout(end, 15000, null)
    try { k = new Decoder(); k.onerror = () => end(null); k.onmessage = e => end(e.data); k.postMessage([buf, w]) } catch { end(null) }
  })
  if (r) return r; const h = await unpack(buf); await tick(); return [h, plant(h, w), ...ranges(h)]
}
export const tick = () => new Promise<void>(r => setTimeout(r, 0))

let hTex: THREE.DataTexture | null = null
function heightTex() {
  if (hTex) return hTex; hTex = new THREE.DataTexture(H as any, N, N, THREE.RedIntegerFormat, THREE.UnsignedShortType)
  hTex.internalFormat = 'R16UI'; hTex.minFilter = hTex.magFilter = THREE.NearestFilter; hTex.needsUpdate = true; return hTex
}
const VS = 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }'
let full: THREE.Mesh | null = null, fullSc: THREE.Scene, fullCam: THREE.Camera
/** 用一片蓋滿畫面的三角形，把結果畫進貼圖 */
function pass(r: THREE.WebGLRenderer, m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget) {
  if (!full) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); full = new THREE.Mesh(g, m); full.frustumCulled = false; fullSc = new THREE.Scene(); fullSc.add(full); fullCam = new THREE.Camera() }
  full.material = m; const o = r.getRenderTarget(); r.setRenderTarget(to); r.render(fullSc, fullCam); r.setRenderTarget(o)
}
const WRAP = { depthBuffer: false, wrapS: THREE.MirroredRepeatWrapping, wrapT: THREE.MirroredRepeatWrapping } as const, MIP = { ...WRAP, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: 4 } as const
let nrmTex: THREE.Texture, auxTex: THREE.Texture
/** 法線、森林、坡度，以及環境遮蔽、近海高度、曲率：載入時由顯示晶片算一次（以前逐格算，慢手機要一秒半） */
export function bakeMaps(r: THREE.WebGLRenderer) {
  const tF = new THREE.DataTexture(forest as any, M, M, THREE.RedFormat); tF.needsUpdate = true
  const go = (n: number, o: THREE.RenderTargetOptions, body: string) => {
    const rt = new THREE.WebGLRenderTarget(n, n, o), m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tH: { value: heightTex() }, tF: { value: tF } }, vertexShader: VS, fragmentShader: `uniform highp usampler2D tH; uniform sampler2D tF;\n${body}` })
    pass(r, m, rt); m.dispose(); return rt.texture
  }
  nrmTex = go(N, MIP, `float hh(ivec2 p){ return float(texelFetch(tH, clamp(p, ivec2(0), ivec2(${N - 1})), 0).r); }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float nx = (hh(p - ivec2(1, 0)) - hh(p + ivec2(1, 0))) * .1, nz = (hh(p - ivec2(0, 1)) - hh(p + ivec2(0, 1))) * .1, il = 1.0 / sqrt(nx * nx + nz * nz + 64.0);
  gl_FragColor = vec4(nx * il * .5 + .5, nz * il * .5 + .5, texelFetch(tF, p >> 1, 0).r, min(8.0 * il, 1.0)); }`)
  auxTex = go(M, { ...WRAP, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }, `float hh(ivec2 p){ return float(texelFetch(tH, clamp(p, ivec2(0), ivec2(${M - 1})) * 2, 0).r) * .1 - 60.0; }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float h = hh(p), occ = 0.0;
  if (h > -5.0) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { if (i == 0 && j == 0) continue; ivec2 d = ivec2(i, j); float l = length(vec2(d));
    occ += max(0.0, atan(max((hh(p + d * 3) - h) / (24.0 * l), (hh(p + d * 12) - h) / (96.0 * l)))); }
  float curv = (hh(p + ivec2(2, 0)) + hh(p - ivec2(2, 0)) + hh(p + ivec2(0, 2)) + hh(p - ivec2(0, 2))) / 4.0 - h;
  gl_FragColor = vec4(1.0, 1.0 - occ / 9.2, (h + 32.0) / 64.0, .5 + curv * .05); }`)
  tF.dispose()
}
let sunRT: THREE.WebGLRenderTarget | null = null, sunMat: THREE.ShaderMaterial
/** 太陽換位置時重烘山影：交給顯示晶片沿太陽方向步進，處理器不停頓（以前逐格算，手機會卡一秒） */
export function bakeSun(r: THREE.WebGLRenderer, dir: THREE.Vector3) {
  if (!sunRT) {
    sunRT = new THREE.WebGLRenderTarget(M, M, MIP)
    sunMat = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false, uniforms: { tH: { value: heightTex() }, tA: { value: auxTex }, uD: { value: new THREE.Vector3() } }, vertexShader: VS,
      fragmentShader: `uniform highp usampler2D tH; uniform sampler2D tA; uniform vec3 uD;
float hh(ivec2 p){ return float(texelFetch(tH, p * 2, 0).r) * .1 - 60.0; }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float h0 = max(hh(p), 0.0) + 2.0, lit = 1.0, s = 1.5, st = 1.5;
  for (int i = 0; i < 34; i++) { ivec2 q = ivec2(vec2(p) + uD.xy * s); float h = h0 + uD.z * s;
    if (q.x < 0 || q.y < 0 || q.x >= ${M} || q.y >= ${M} || h > 1060.0) break;
    lit = min(lit, (h - hh(q)) / (s * .55 + 2.0)); if (lit <= -1.0) break; s += st; st *= 1.09; }
  gl_FragColor = vec4(clamp(lit * .5 + .5, 0.0, 1.0), texelFetch(tA, p, 0).gba); }` })
  }
  const L = Math.hypot(dir.x, dir.z); sunMat.uniforms.uD.value.set(dir.x / L, dir.z / L, dir.y / L * 8)
  pass(r, sunMat, sunRT); G.tAux.value = sunRT.texture
}

// ---------- 連續 LOD 地形：一個 32×32 的格片，四元樹選塊、實例化一次畫完 ----------
const GRID = 32, LEAF = 128, LEVELS = 7
export class TerrainMesh {
  mesh: THREE.Mesh
  private inst: THREE.InstancedBufferAttribute
  private geo: THREE.InstancedBufferGeometry
  private mm: { min: Float32Array; max: Float32Array; n: number }[] = []
  private fr = new THREE.Frustum(); private pm = new THREE.Matrix4(); private box = new THREE.Box3()
  count = 0; rangeK = 1
  constructor(tex: Record<string, THREE.Texture>) {
    // 各層塊的高度範圍，做視錐剔除用
    for (let l = 0; l < LEVELS; l++) {
      const n = SIZE / LEAF >> l, min = l ? new Float32Array(n * n).fill(1e9) : lo, max = l ? new Float32Array(n * n).fill(-1e9) : hi
      if (l) { const p = this.mm[l - 1]; for (let j = 0; j < p.n; j++) for (let i = 0; i < p.n; i++) { const k = (j >> 1) * n + (i >> 1), q = j * p.n + i; min[k] = Math.min(min[k], p.min[q]); max[k] = Math.max(max[k], p.max[q]) } }
      this.mm.push({ min, max, n })
    }
    const pos: number[] = [], idx: number[] = [], W = GRID + 1
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) pos.push(i / GRID, 0, j / GRID)
    for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) { const a = j * W + i, b = a + 1, c = a + W, d = c + 1; if ((i + j) & 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b) }
    const g = this.geo = new THREE.InstancedBufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3))
    g.setIndex(idx)
    this.inst = new THREE.InstancedBufferAttribute(new Float32Array(400 * 4), 4); this.inst.setUsage(THREE.DynamicDrawUsage)
    g.setAttribute('aTile', this.inst)
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff })
    const U = { tH: { value: heightTex() }, tNrm: { value: nrmTex }, uLodK: { value: 1 }, tAlb: { value: tex.albedo }, tDet: { value: tex.detail } }
    this.uni = U
    mat.onBeforeCompile = s => {
      inject(s); Object.assign(s.uniforms, U)
      s.vertexShader = s.vertexShader
        .replace('#include <common>', `#include <common>
attribute vec4 aTile; uniform highp usampler2D tH; uniform float uLodK; varying vec3 vW;
int mir(int i){ i = i % 4096; if(i < 0) i += 4096; return i < 2048 ? i : 4095 - i; }
float hf(ivec2 p){ return float(texelFetch(tH, ivec2(mir(p.x), mir(p.y)), 0).r) * .1 - 60.0; }
float hAt(vec2 xz){ vec2 u = xz / 4.0 + 1023.5; ivec2 i = ivec2(floor(u)); vec2 f = u - floor(u);
  return mix(mix(hf(i), hf(i+ivec2(1,0)), f.x), mix(hf(i+ivec2(0,1)), hf(i+ivec2(1,1)), f.x), f.y); }`)
        .replace('#include <begin_vertex>', `
vec2 gp = position.xz; vec2 wp = aTile.xy + gp * aTile.z;
float hd = distance(vec3(wp.x, hAt(wp), wp.y), cameraPosition);
float morph = clamp((hd / (aTile.w * uLodK) - .72) / .24, 0.0, 1.0);
vec2 fr = fract(gp * 16.0) * 2.0 / 32.0; gp -= fr * morph; wp = aTile.xy + gp * aTile.z;
vec3 transformed = vec3(wp.x, hAt(wp), wp.y); vW = transformed;`)
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>
varying vec3 vW; uniform sampler2D tNrm; uniform mediump sampler2DArray tAlb, tDet;
vec4 sA(vec2 u, float l){ return texture(tAlb, vec3(u, l)); }
vec3 sD(vec2 u, float l){ return texture(tDet, vec3(u, l)).rgb; }
vec3 sq(vec3 c){ return c * c; }   // sRGB 近似轉線性`)
        .replace('#include <map_fragment>', `
vec2 nuv = vW.xz / 8192.0 + .5; vec4 nm = texture2D(tNrm, nuv);
vec2 flip = sign(cos(nuv * 3.14159265)) ; // 鏡射區塊法線反向
vec3 gN; gN.xz = (nm.xy * 2.0 - 1.0) * vec2(mod(floor(nuv.x),2.0) == 0.0 ? 1.0 : -1.0, mod(floor(nuv.y),2.0) == 0.0 ? 1.0 : -1.0);
gN.y = sqrt(max(.02, 1.0 - dot(gN.xz, gN.xz))); gN = normalize(gN);
vec4 ax = auxAt(vW.xz);
float dist = distance(vW, cameraPosition);
float n1 = texture2D(tNoise, vW.xz * .0021).r, n2 = texture2D(tNoise, vW.xz * .017 + .3).g;
float slope = 1.0 - gN.y; float n3 = texture2D(tNoise, vW.xz * .083 + .7).b;
float detail = smoothstep(900.0, 60.0, dist);
// 岩：三向投影；近看疊第二種比例避免重複
vec3 bw = pow(abs(gN), vec3(4.0)); bw /= bw.x + bw.y + bw.z;
float rk = 1.0/26.0;
vec4 rA = sA(vW.zy * rk, 0.0) * bw.x + sA(vW.xz * rk, 5.0) * bw.y + sA(vW.xy * rk, 0.0) * bw.z;
vec3 rD = sD(vW.zy * rk, 0.0) * bw.x + sD(vW.xz * rk, 5.0) * bw.y + sD(vW.xy * rk, 0.0) * bw.z;
#ifdef LOW
vec4 rB = vec4(.53), rC = vec4(.54);
#else
vec4 rB = sA(vW.zy * .0083 + .37, 5.0) * bw.x + sA(vW.xz * .0083, 5.0) * bw.y + sA(vW.xy * .0083 + .61, 5.0) * bw.z;
vec4 rC = sA(vW.zy * .17, 5.0) * bw.x + sA(vW.xz * .17, 5.0) * bw.y + sA(vW.xy * .17, 5.0) * bw.z;
#endif
vec3 rock = sq(rA.rgb) * mix(vec3(1.0), rB.rgb * 1.9, .75) * mix(vec3(1.0), rC.rgb * 1.85, detail * .6);
rock *= mix(vec3(1.0), vec3(1.10, 1.0, .86), n1);
// 草、碎石、礫灘、樹冠
vec4 gA = sA(vW.xz * .115, 1.0); vec3 gD = sD(vW.xz * .115, 1.0);
vec4 gB = sA(vW.xz * .013, 1.0);
vec3 grass = sq(mix(gA.rgb, gB.rgb, mix(.65, .25, detail))) * mix(vec3(.50, .62, .50), vec3(.92, .80, .68), smoothstep(.3, .7, n1 * .6 + n2 * .25 + n3 * .15)) * mix(1.0, .8, smoothstep(.45, .7, n2));
#ifndef LOW
grass *= mix(vec3(1.0), sA(vW.zx * .67, 1.0).rgb * 2.1, smoothstep(38.0, 3.0, dist) * .7);   // 貼近時的草葉
#endif
vec4 sAA = sA(vW.xz * .09, 3.0); vec3 sDD = sD(vW.xz * .09, 3.0); vec3 scree = sq(sAA.rgb) * mix(vec3(1.0), sA(vW.xz * .011, 3.0).rgb * 1.8, .6);
vec4 bA = sA(vW.xz * .16, 4.0); vec3 bD = sD(vW.xz * .16, 4.0); vec3 beach = sq(bA.rgb) * 1.1;
vec4 cA = sA(vW.xz / 92.0, 2.0); vec3 cD = sD(vW.xz / 92.0, 2.0);
vec4 cB = sA(vW.xz / 410.0 + .2, 2.0);
grass *= mix(vec3(1.0), vec3(1.32, 1.02, .60), max(uSeason.y * .75, uSeason.z));   // 秋冬的枯草
vec3 canopy = sq(cA.rgb) * mix(.7, 1.5, n1) * mix(vec3(1.0), cB.rgb * 3.4, .35);
float fNear = smoothstep(260.0, 900.0, dist);
vec3 floor_ = sq(mix(gA.rgb, sAA.rgb, .35 + .5 * n3)) * mix(vec3(.62, .50, .30), vec3(.40, .46, .22), n3) * mix(.55, 1.25, n2);
canopy = mix(mix(floor_, canopy * vec3(.75, .62, .5) + vec3(.012, .009, .005), smoothstep(40.0, 240.0, dist)), canopy * 1.35, fNear);   // 近處看到的是林下地面
{ float pt = smoothstep(.35, .62, n3 * .6 + n2 * .4); vec3 fc = canopy * mix(vec3(2.0, 1.02, .42), vec3(2.6, .86, .30), pt); canopy = mix(canopy, fc, uSeason.y * smoothstep(.30, .55, n2 * .5 + n3 * .5) * .85); canopy = mix(canopy, dot(canopy, vec3(.4)) * vec3(1.15, 1.0, .86), uSeason.z * .55 * pt); }
// 權重
float wR = smoothstep(.205, .275, slope + (rA.a - .5) * .15 + (n2 - .5) * .10 + (n3 - .5) * .13 - (gA.a - .5) * .06);
float wS = smoothstep(470.0, 700.0, vW.y + (n1 - .5) * 260.0 + (sAA.a - .5) * 60.0) * .9 + smoothstep(.10, .2, slope + (n2 - .5) * .1) * .55;
float shore = smoothstep(5.0, 1.6, vW.y + (bA.a - .5) * 1.5 + (n2 - .5) * 3.0);
float wF = smoothstep(.25, .6, nm.b + (cA.a - .5) * .35 * (1.0 - fNear)) * (1.0 - wR);
vec3 col = mix(grass, scree, clamp(wS, 0.0, 1.0));
vec3 dn = mix(gD, sDD, clamp(wS, 0.0, 1.0));
col = mix(col, canopy, wF); dn = mix(dn, mix(gD, cD, fNear), wF);
col = mix(col, rock, wR); dn = mix(dn, rD, wR);
col = mix(col, beach, shore); dn = mix(dn, bD, shore * (1.0 - wR * .7));
// 浪打濕的岩腳：變深、帶海藻綠
float wetb = smoothstep(9.0, 1.0, vW.y + (n2 - .5) * 7.0);
col *= mix(1.0, .42, wetb); col = mix(col, col * vec3(.8, 1.0, .72), wetb * .6);
col *= mix(1.0, .62, uWet * .8);
col *= mix(.62, 1.12, smoothstep(.2, .8, 1.0 - ax.a) );
if (uSeason.x > .001) {   // 積雪：平緩處厚、陡壁與海邊薄、樹林裡是斑駁的
  float sn = smoothstep(.62, .84, gN.y + (n2 - .5) * .22 + (n3 - .5) * .26 + (dn.b - .5) * .30 * detail) * smoothstep(3.0, 22.0, vW.y + n2 * 14.0); sn *= mix(1.0, mix(.62, .42, fNear), wF) * uSeason.x;
  col = mix(col, vec3(.74, .79, .86) * mix(.86, 1.06, n3), sn); dn.rg = mix(dn.rg, vec2(.5), sn * .7); wR *= 1.0 - sn; }
diffuseColor.rgb = col;
float aoT = ax.g * mix(1.0, .55 + .45 * dn.b * 1.3, detail);
float sunT = ax.r * cloudShade(vW.xz);`)
        .replace('#include <normal_fragment_maps>', `
{ vec2 d2 = (dn.rg * 2.0 - 1.0); float ds = mix(.35, 1.25, detail) * mix(1.0, 1.5, wR);
  vec3 T, B;
  if (wR > .5 && bw.y < .5) { T = normalize(cross(vec3(0.0, 1.0, 0.0), gN)); B = cross(gN, T); }
  else { T = normalize(vec3(gN.y, -gN.x, 0.0)); B = cross(T, gN); }
  vec3 wn = normalize(gN + (T * d2.x + B * d2.y) * ds);
  normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
  float amb = wn.y * .5 + .5; ambT = mix(uAmbGround, uAmbSky, amb) * aoT; }`)
        .replace('void main() {', 'vec3 ambT = vec3(0.0);\nvoid main() {')
        .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
reflectedLight.directDiffuse *= sunT; reflectedLight.indirectDiffuse += ambT * diffuseColor.rgb;`)
        .replace('#include <opaque_fragment>', `
if (uWet > .01) { vec3 V = normalize(cameraPosition - vW); float fz = pow(1.0 - max(dot(V, gN), 0.0), 4.0); outgoingLight += uHorizon * fz * .10 * uWet; }
#include <opaque_fragment>`)
    }
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true
  }
  uni: any
  update(cam: THREE.PerspectiveCamera) {
    this.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.fr.setFromProjectionMatrix(this.pm)
    this.count = 0
    const a = this.inst.array as Float32Array, top = LEVELS - 1, c = cam.position, fr = this.fr, box = this.box, K = this.rangeK
    this.uni.uLodK.value = K
    const rec = (l: number, i: number, j: number) => {
      const s = LEAF << l, x = i * s - SIZE / 2, z = j * s - SIZE / 2, m = this.mm[l], n = m.n
      const mi = i < 0 ? -1 - i : i >= n ? 2 * n - 1 - i : i, mj = j < 0 ? -1 - j : j >= n ? 2 * n - 1 - j : j, k = mj * n + mi
      if (m.max[k] < -8 && x < -2600) return
      box.min.set(x, m.min[k], z); box.max.set(x + s, m.max[k], z + s)
      if (!fr.intersectsBox(box)) return
      const d = box.distanceToPoint(c), split = 210 * (1 << l) * K
      if (l > 0 && d < split) { for (let q = 0; q < 4; q++) rec(l - 1, i * 2 + (q & 1), j * 2 + (q >> 1)) }
      else if (this.count < 400) { a.set([x, z, s, 420 * (1 << l)], this.count++ * 4) }
    }
    for (let j = -1; j < 2; j++) for (let i = 0; i < 2; i++) rec(top, i, j)
    this.geo.instanceCount = this.count; this.inst.clearUpdateRanges(); this.inst.addUpdateRange(0, this.count * 4); this.inst.needsUpdate = true
  }
}

/** 把同尺寸圖片疊成陣列貼圖 */
export async function loadArray(urls: string[], size: number, renderer: THREE.WebGLRenderer) {
  const data = new Uint8Array(size * size * 4 * urls.length)
  await Promise.all(urls.map(async (u, k) => {
    const b = await createImageBitmap(await (await fetch(u)).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
    const c = new OffscreenCanvas(size, size), x = c.getContext('2d', { willReadFrequently: true })!
    x.drawImage(b, 0, 0, size, size); data.set(x.getImageData(0, 0, size, size).data, k * size * size * 4); b.close()
  }))
  const t = new THREE.DataArrayTexture(data, size, size, urls.length)
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true
  t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy()); t.needsUpdate = true
  return t
}
void ATMOS_PARS
