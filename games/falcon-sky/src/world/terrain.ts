import { asset } from '../core/asset'
import * as THREE from 'three'
import { clamp } from '../core/math'
import { ATMOS_PARS, G } from './atmos'
import { CITY, inCity, roofOf } from './towers'
import { CELL, H, M, N, SIZE, forest, forestAt, heightAt, setField, surfaceAt, type World } from './height'
import { adopt, survey, type Survey } from './trees'
import Decoder from './height.worker?worker&inline'

export { CELL, N, SIZE }
let lo: Float32Array, hi: Float32Array
export { forest, forestAt, heightAt, surfaceAt }
export let world: World
/** 雜訊貼圖的內容：和高度圖一起在背景算 */ export let noiseData: Uint8Array

export function normalAt(x: number, z: number, e = 4, out = new THREE.Vector3()) {
  return out.set(heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)).normalize()
}
export async function loadTerrain(onStep: (t: string) => void, first = 0) {
  onStep('展開地形')
  await fetchPlace(first); noiseData = lands[first]!.v.noise; setPlace(first); onStep('種植森林')
}
/** 兩個世界：0 北方的家、1 遷徙的南方。解好的資料都留著，來回切換不用再等 */
const FILES = [['./data/height.bin', './data/world.json'], ['./data/south.bin', './data/south.json']], lands: ({ w: World; v: Survey } | null)[] = [null, null], jobs: (Promise<void> | null)[] = [null, null]
export let place = 0
export const landed = (k: number) => !!lands[k]
/** 先在背景把那個世界準備好（只做一次） */
export const fetchPlace = (k: number) => jobs[k] ??= (async () => { const [buf, w] = await Promise.all([asset(FILES[k][0]), asset(FILES[k][1]).then(b => JSON.parse(new TextDecoder().decode(b)))]); const v = await decode(buf, w); lands[k] = { w, v }; if (k !== place && lands[place]) setPlace(place) /* 沒有背景執行緒時，解碼會動到正在用的那一份 */ })().catch(e => { jobs[k] = null; throw e })
/** 換上那個世界的高度、樹和石頭（畫面上的貼圖另外重烘） */
export function setPlace(k: number) { const { w, v } = lands[k]!; place = k; if (k) G.uTown.value.set(CITY.x0, CITY.z0, CITY.x1, CITY.z1); else G.uTown.value.set(0, 0, 0, 0); world = w; setField(v.H, v.forest); lo = v.lo; hi = v.hi; adopt(v) }
/** 給沒有畫面的試玩用 */ export function givePlace(k: number, w: World, v: Survey) { lands[k] = { w, v }; jobs[k] = Promise.resolve() }
/** 會撞到的最高點：地面、海面，在城市裡再加上樓房 */
export const topAt = (x: number, z: number) => place && inCity(x, z) ? Math.max(roofOf(x, z), surfaceAt(x, z)) : surfaceAt(x, z)
/** 解高度圖、種森林、排碎石：丟給背景執行緒，主執行緒同時去準備著色器和模型；背景跑不起來就自己算 */
async function decode(buf: ArrayBuffer, w: World): Promise<Survey> {
  const r = typeof Worker === 'undefined' ? null : await new Promise<Survey | null>(ok => {
    let k: Worker | null = null; const end = (v: Survey | null) => { k?.terminate(); clearTimeout(t); ok(v) }, t = setTimeout(end, 15000, null)
    try { k = new Decoder(); k.onerror = () => end(null); k.onmessage = e => end(e.data); k.postMessage([buf, w]) } catch { end(null) }
  })
  return r ?? await survey(buf, w)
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
/** 高度、法線貼圖：草也要用 */ export const fieldTex = () => [heightTex(), nrmTex]
let nrmTex: THREE.Texture, forestTex: THREE.DataTexture, nrmRT: THREE.WebGLRenderTarget
/** 法線：載入時由顯示晶片算一次（只存兩個分量，省一半顯示記憶體） */
export function bakeMaps(r: THREE.WebGLRenderer) {
  forestTex = new THREE.DataTexture(forest as any, M, M, THREE.RedFormat); forestTex.needsUpdate = true
  nrmRT = new THREE.WebGLRenderTarget(N, N, { ...MIP, format: THREE.RGFormat }); const m = nrmMat(); m.uniforms.tH.value = heightTex(); pass(r, m, nrmRT); m.dispose(); nrmTex = nrmRT.texture
}
/** 換了世界：同一組貼圖換內容，不多佔顯示記憶體 */
export function rebakeMaps(r: THREE.WebGLRenderer) {
  const t = heightTex(); (t.image as any).data = H; t.needsUpdate = true; (forestTex.image as any).data = forest; forestTex.needsUpdate = true
  const m = nrmMat(); m.uniforms.tH.value = t; pass(r, m, nrmRT); m.dispose()
}
const nrmMat = () => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tH: { value: null } }, vertexShader: VS, fragmentShader: `uniform highp usampler2D tH;
float hh(ivec2 p){ return float(texelFetch(tH, clamp(p, ivec2(0), ivec2(${N - 1})), 0).r); }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float nx = (hh(p - ivec2(1, 0)) - hh(p + ivec2(1, 0))) * .1, nz = (hh(p - ivec2(0, 1)) - hh(p + ivec2(0, 1))) * .1, il = 1.0 / sqrt(nx * nx + nz * nz + 64.0);
  gl_FragColor = vec4(nx * il * .5 + .5, nz * il * .5 + .5, 0.0, 1.0); }` })
/** 兩支烘圖著色器先交給背景編譯，資料到了就能直接烘 */
export function prebake(r: THREE.WebGLRenderer) { const s = new THREE.Scene(), g = new THREE.PlaneGeometry(2, 2), a = new THREE.Mesh(g, nrmMat()), b = new THREE.Mesh(g, sunMat = makeSun()); s.add(a, b); return r.compileAsync(s, new THREE.Camera()).then(() => a.material) }
let sunRT: THREE.WebGLRenderTarget | null = null, sunMat: THREE.ShaderMaterial
/** 太陽換位置時重烘山影：交給顯示晶片沿太陽方向步進，處理器不停頓。R 日照、G 遮蔽與凹凸、B 近海高度、A 森林 */
export function bakeSun(r: THREE.WebGLRenderer, dir: THREE.Vector3) {
  if (!sunRT) {
    sunRT = new THREE.WebGLRenderTarget(M, M, MIP); sunMat ??= makeSun(); sunMat.uniforms.tH.value = heightTex(); sunMat.uniforms.tF.value = forestTex
  }
  const L = Math.hypot(dir.x, dir.z); sunMat.uniforms.uD.value.set(dir.x / L, dir.z / L, dir.y / L * 8)
  pass(r, sunMat, sunRT); G.tAux.value = sunRT.texture
}
const makeSun = () => new THREE.ShaderMaterial({
  depthTest: false, depthWrite: false, uniforms: { tH: { value: null }, tF: { value: null }, uD: { value: new THREE.Vector3() } }, vertexShader: VS,
  fragmentShader: `uniform highp usampler2D tH; uniform sampler2D tF; uniform vec3 uD;
float hh(ivec2 p){ return float(texelFetch(tH, clamp(p, ivec2(0), ivec2(${M - 1})) * 2, 0).r) * .1 - 60.0; }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float h = hh(p), h0 = max(h, 0.0) + 2.0, lit = 1.0, s = 1.5, st = 1.5, occ = 0.0;
  for (int i = 0; i < 34; i++) { ivec2 q = ivec2(vec2(p) + uD.xy * s); float y = h0 + uD.z * s;
    if (q.x < 0 || q.y < 0 || q.x >= ${M} || q.y >= ${M} || y > 1060.0) break;
    lit = min(lit, (y - hh(q)) / (s * .55 + 2.0)); if (lit <= -1.0) break; s += st; st *= 1.09; }
  if (h > -5.0) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { if (i == 0 && j == 0) continue; ivec2 d = ivec2(i, j); float l = length(vec2(d));
    occ += max(0.0, atan(max((hh(p + d * 3) - h) / (24.0 * l), (hh(p + d * 12) - h) / (96.0 * l)))); }
  float curv = .5 + ((hh(p + ivec2(2, 0)) + hh(p - ivec2(2, 0)) + hh(p + ivec2(0, 2)) + hh(p - ivec2(0, 2))) / 4.0 - h) * .05;
  gl_FragColor = vec4(clamp(lit * .5 + .5, 0.0, 1.0), (1.0 - occ / 9.2) * mix(.62, 1.12, smoothstep(.2, .8, 1.0 - clamp(curv, 0.0, 1.0))) / 1.12, (h + 32.0) / 64.0, texelFetch(tF, p, 0).r); }` })

// ---------- 連續 LOD 地形：一個 32×32 的格片，四元樹選塊、實例化一次畫完 ----------
const GRID = 32, LEAF = 128, LEVELS = 7, NEAR4 = [0, 1, 2, 3]
/** 岩、草、碎石…共用的取樣：先算好整個像素的變化量，只讀真的看得到的那幾層 */
export const LAYERS = /* glsl */`
uniform mediump sampler2DArray tAlb, tDet; vec3 gx, gy;
#define ALB(S, K, L) textureGrad(tAlb, vec3(vW.S * (K), L), gx.S * (K), gy.S * (K)).rgb
#define DET(S, K, L) textureGrad(tDet, vec3(vW.S * (K), L), gx.S * (K), gy.S * (K)).rgb
vec3 sq(vec3 c){ return c * c; }   // sRGB 近似轉線性`
const GROUND_V = /* glsl */`attribute vec4 aTile; uniform highp usampler2D tH; uniform float uLodK; varying vec3 vW; varying vec4 vF; varying vec2 vN;
${ATMOS_PARS}
int mir(int i){ i = i % 4096; if (i < 0) i += 4096; return i < 2048 ? i : 4095 - i; }
float hf(vec2 p){ ivec2 i = ivec2(floor(p / 4.0 + 1024.0)); return float(texelFetch(tH, ivec2(mir(i.x), mir(i.y)), 0).r) * .1 - 60.0; }   // 格點正好落在高度圖的格心上，一次就讀到
void main(){
  vec2 gp = position.xz, wp = aTile.xy + gp * aTile.z; float h = hf(wp), m = clamp((distance(vec3(wp.x, h, wp.y), cameraPosition) / (aTile.w * uLodK) - .72) / .24, 0.0, 1.0);
  if (m > 0.0) { vec2 wq = wp - fract(gp * 16.0) * .0625 * aTile.z; h = mix(h, hf(wq), m); wp = mix(wp, wq, m); }
  { vec2 q = min(wp - uTown.xy, uTown.zw - wp); h -= 12.0 * step(1.0, uTown.z) * smoothstep(-6.0, 26.0, min(q.x, q.y)); }
  vW = vec3(wp.x, h, wp.y); vF = atmosOf(vW - cameraPosition, cameraPosition);
  vN = vec2(textureLod(tNoise, vW.xz * .0021, 0.0).r, cloudShade(vW.xz)); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`
export const groundMat = () => new THREE.ShaderMaterial({ uniforms: { ...G, tH: { value: null }, tNrm: { value: null }, uLodK: { value: 1 }, /** 近看的細節開不開 */ uHi: { value: 1 }, uMarsh: { value: 0 }, tAlb: { value: null }, tDet: { value: null }, uB: { value: new THREE.Vector4(0, 0, 0, 0) }, uBf: { value: new THREE.Vector3(0, 0, 1) }, uBr: { value: new THREE.Vector3(1, 0, 0) } }, vertexShader: GROUND_V, fragmentShader: GROUND_F })
const GROUND_F = /* glsl */`varying vec3 vW; varying vec4 vF; varying vec2 vN; uniform sampler2D tNrm; uniform float uHi, uMarsh; uniform vec4 uB; uniform vec3 uBf, uBr;
${ATMOS_PARS}
${LAYERS}
void main(){
  gx = dFdx(vW); gy = dFdy(vW); vec3 ray = vW - cameraPosition; float dist = length(ray), n1 = vN.x;
  vec2 nuv = vW.xz / 8192.0 + .5; vec3 gN; gN.xz = (texture2D(tNrm, nuv).xy * 2.0 - 1.0) * (1.0 - 2.0 * mod(floor(nuv), 2.0));   // 鏡射區塊法線反向
  gN.y = sqrt(max(.02, 1.0 - dot(gN.xz, gN.xz))); gN = normalize(gN);
  vec4 ax = auxAt(vW.xz); float n2 = texture2D(tNoise, vW.xz * .017 + .3).g, n3 = texture2D(tNoise, vW.xz * .083 + .7).b;
  float detail = smoothstep(900.0, 60.0, dist), fNear = smoothstep(260.0, 900.0, dist), slope = 1.0 - gN.y;
  // 每一層的份量先用雜訊決定，讀了貼圖再用它的高低修邊
  float wR = smoothstep(.195, .285, slope + (n2 - .5) * .11 + (n3 - .5) * .17), wS = clamp(smoothstep(470.0, 700.0, vW.y + (n1 - .5) * 260.0 + (n3 - .5) * 50.0) * .9 + smoothstep(.10, .2, slope + (n2 - .5) * .1) * .55, 0.0, 1.0);
  float ms = uTown.z > 1.0 ? marshAt(vW.xz) * smoothstep(5.0, 2.6, vW.y + (n2 - .5) * 2.0) : 0.0;
  float shore = (1.0 - ms) * smoothstep(5.0, 1.6, vW.y + (n2 - .5) * 3.0 + (n3 - .5) * 1.4), wF = smoothstep(.25, .6, ax.a + (n3 - .5) * .35 * (1.0 - fNear));
  vec3 col = vec3(0.0), dn = vec3(.5, .5, .57); float season = max(uSeason.y * .75, uSeason.z), wG = 1.0 - wR;
  if (wG > .004) {
    vec3 A = vec3(0.0), D = vec3(0.0); float g = (1.0 - wS) * (1.0 - wF), k = wS * (1.0 - wF); g = max(g, wF * (1.0 - fNear) * .6);
    vec3 cG = vec3(.12, .12, .03), dG = vec3(.5, .5, .62), cS = vec3(.18), dS = vec3(.5, .5, .57);
    if (g > .004) {   // 草
      cG = ALB(xz, .115, 1.0); if (dist < 900.0) { dG = DET(xz, .115, 1.0); dG = mix(vec3(.5, .5, .62), dG, smoothstep(900.0, 700.0, dist)); } vec3 q = mix(cG, ALB(xz, .013, 1.0), mix(.65, .25, detail));
      cG = sq(q) * mix(vec3(.50, .62, .50), vec3(.92, .80, .68), smoothstep(.3, .7, n1 * .6 + n2 * .25 + n3 * .15)) * mix(1.0, .8, smoothstep(.45, .7, n2));
      if (uHi > .5 && dist < 38.0) { float t = smoothstep(38.0, 3.0, dist); vec3 b = ALB(zx, .67, 1.0), e = DET(zx, .67, 1.0); cG *= mix(vec3(1.0), b * 2.1, t * .7) * mix(1.0, .45 + e.b * .95, t); dG = mix(dG, vec3(.5 + (e.yx - .5) * 1.5, dG.b * .4 + e.b * .6), t * .65); }   // 貼近時的草葉：有明暗、有方向
      cG *= mix(vec3(1.0), vec3(1.32, 1.02, .60), season);
    }
    if (max(k, wF * (1.0 - fNear)) > .004) { cS = ALB(xz, .09, 3.0); if (dist < 900.0) dS = mix(dS, DET(xz, .09, 3.0), smoothstep(900.0, 700.0, dist)); cS = sq(cS) * mix(vec3(1.0), ALB(xz, .011, 3.0) * 1.8, .6); }
    float bs = clamp(wS + (dS.b - dG.b) * wS * (1.0 - wS) * 2.2 * detail, 0.0, 1.0); A = mix(cG, cS, bs); D = mix(dG, dS, bs);
    if (wF > .004) {   // 森林：近處看到的是林下地面，遠處是整片樹冠
      vec3 cF = vec3(0.0), dF = dG; float fl = smoothstep(240.0, 40.0, dist);
      if (fl < 1.0) { vec3 q = ALB(xz, .01087, 2.0); cF = sq(q) * mix(.7, 1.5, n1) * mix(vec3(1.0), ALB(xz, .00244, 2.0) * 3.4, .35); if (fNear > .0) dF = mix(dG, DET(xz, .01087, 2.0), fNear); cF = mix(cF * vec3(.75, .62, .5) + vec3(.012, .009, .005), cF * 1.35, fNear); }
      if (fl > 0.0) cF = mix(cF, mix(cG, cS, .35 + .5 * n3) * mix(vec3(.92, .72, .55), vec3(.60, .66, .42), n3) * mix(.55, 1.25, n2), fl);
      float pt = smoothstep(.35, .62, n3 * .6 + n2 * .4); cF = mix(cF, cF * mix(vec3(2.0, 1.02, .42), vec3(2.6, .86, .30), pt), uSeason.y * smoothstep(.30, .55, n2 * .5 + n3 * .5) * .85); cF = mix(cF, dot(cF, vec3(.4)) * vec3(1.15, 1.0, .86), uSeason.z * .55 * pt);
      A = mix(A, cF, wF); D = mix(D, dF, wF); }
    if (shore > .004) { vec3 cB = sq(ALB(xz, .16, 4.0)) * 1.1, dB = DET(xz, .16, 4.0); float s = clamp(shore + (dB.b - .56) * shore * (1.0 - shore) * 2.0, 0.0, 1.0); A = mix(A, cB, s); D = mix(D, dB, s); }
    if (ms > .004) { float r = clamp(reedAt(vW.xz, vW.y) + .25, 0.0, 1.0), m = smoothstep(.35, -.15, vW.y + (n3 - .5) * .5); vec3 g = mix(vec3(.070, .062, .022), mix(vec3(.165, .112, .040), vec3(.27, .19, .078), n3), r) * mix(.62, 1.25, n2) * mix(vec3(1.0), A * 5.0, .35); A = mix(A, mix(g, vec3(.045, .036, .024), m * .8), ms); }
    col = A; dn = D;
  }
  if (wR > .004) {   // 岩：依面向選投影，只在交界處混兩面
    vec3 bw = pow(abs(gN), vec3(7.0)); bw /= bw.x + bw.y + bw.z; bw = max(bw - .06, 0.0); bw /= bw.x + bw.y + bw.z; vec3 a = vec3(0.0), d = vec3(0.0), b = vec3(0.0);
#define RB(S, O, W) b += textureGrad(tAlb, vec3(vW.S * .0083 + O, 5.0), gx.S * .0083, gy.S * .0083).rgb * W;
    if (bw.x > 0.0) { a += ALB(zy, .03846, 0.0) * bw.x; d += DET(zy, .03846, 0.0) * bw.x; RB(zy, .37, bw.x) }
    if (bw.y > 0.0) { a += ALB(xz, .03846, 5.0) * bw.y; d += DET(xz, .03846, 5.0) * bw.y; RB(xz, 0.0, bw.y) }
    if (bw.z > 0.0) { a += ALB(xy, .03846, 0.0) * bw.z; d += DET(xy, .03846, 0.0) * bw.z; RB(xy, .61, bw.z) }
    vec3 r = sq(a) * mix(vec3(1.0), b * 1.9, .75) * mix(vec3(1.0), vec3(1.10, 1.0, .86), n1);
    if (uHi > .5 && dist < 420.0) { vec3 c = bw.y > .5 ? ALB(xz, .17, 5.0) : bw.x > bw.z ? ALB(zy, .17, 5.0) : ALB(xy, .17, 5.0); r *= mix(vec3(1.0), c * 1.85, detail * .6 * smoothstep(420.0, 240.0, dist)); }
    float w = clamp(wR + (d.b - dn.b) * wR * (1.0 - wR) * 2.6 * detail, 0.0, 1.0); col = mix(col, r, w); dn = mix(dn, d, w); wR = w;
    vec3 N = abs(gN); if (wR > .5 && N.y < max(N.x, N.z)) wG = -1.0;
  }
  // 浪打濕的岩腳：變深、帶海藻綠
  float wetb = (1.0 - ms) * smoothstep(9.0, 1.0, vW.y + (n2 - .5) * 7.0); col *= mix(1.0, .42, wetb); col = mix(col, col * vec3(.8, 1.0, .72), wetb * .6); col *= mix(1.0, .62, uWet * .8);
  if (uSeason.x > .001) {   // 積雪：平緩處厚、陡壁與海邊薄、樹林裡是斑駁的
    float sn = smoothstep(.62, .84, gN.y + (n2 - .5) * .22 + (n3 - .5) * .26 + (dn.b - .5) * .30 * detail) * smoothstep(3.0, 22.0, vW.y + n2 * 14.0); sn *= mix(1.0, mix(.62, .42, fNear), wF) * uSeason.x;
    col = mix(col, vec3(.74, .79, .86) * mix(.86, 1.06, n3), sn); dn.rg = mix(dn.rg, vec2(.5), sn * .7); wR *= 1.0 - sn; }
  float ao = ax.g * 1.12 * mix(1.0, .55 + .585 * dn.b, detail), ds = mix(.35, 1.25, detail) * mix(1.0, 1.5, wR);
  vec3 T, B; if (wG < 0.0) { T = normalize(vec3(gN.z, 0.0, -gN.x)); B = cross(gN, T); } else { T = normalize(vec3(gN.y, -gN.x, 0.0)); B = cross(T, gN); }
  vec3 N = normalize(gN + (T * (dn.r * 2.0 - 1.0) + B * (dn.g * 2.0 - 1.0)) * ds);
  float sun = ax.r * vN.y * mix(1.0, ax.g * 1.12, .7);
  if (uB.w > .01) {   // 獵隼貼著地面飛時，影子跟在底下
    vec3 q = uB.xyz - vW; float t = dot(q, uSunDir); q -= uSunDir * t; float w = .10 + t * .012, x = dot(q, uBr), z = dot(q, uBf); if (t > 0.0) sun *= 1.0 - uB.w * max(smoothstep(1.0 + w, 1.0 - w * 2.0, length(vec2(x / .52, (z + abs(x) * .28) / .10))), smoothstep(1.0 + w, 1.0 - w * 2.0, length(vec2(x / .07, z / .24)))); }
  col *= uSunCol * max(dot(N, uSunDir), 0.0) * sun * .3183 + mix(uAmbGround, uAmbSky, N.y * .5 + .5) * ao + skyLit(N);
  if(uMarsh>.5 && ms>.1 && dist<170.){
    // 低窪處透出天光，泥邊用碎石高度切開。水紋隨風移動，岸線留在世界座標。
    vec3 bed=DET(xz,.24,4.);
    float basin=.52*n2+.29*n3+.19*bed.b+.18*(vW.y-.4);
    float mud=ms*(1.-smoothstep(.51,.67,basin))*(1.-smoothstep(105.,170.,dist));
    float pool=1.-smoothstep(.31,.36,basin);
    vec2 ripple=textureLod(tNoise,vW.xz*.14-uWind*uTime*.034,0.).gb-.5;
    vec3 R=reflect(ray/dist,normalize(vec3(ripple.x,3.2,ripple.y)));
    vec3 water=skyBase(R)*(.17+.37*pow(1.-abs(R.y),3.)) + uSunCol*pow(max(dot(R,uSunDir),0.),86.)*.65;
    vec3 soil=vec3(.115,.068,.036)*(.42+bed.b)*(.5+.7*n3)*(.42+.65*max(dot(N,uSunDir),0.));
    col=mix(col,mix(soil,water,pool),mud);
    vec2 post=vW.xz-vec2(-420.,420.);
    col*=1.-.48*exp(-dot(post,post)*.44);
  }
  if (uWet > .01) { float fz = pow(1.0 - max(dot(-ray / dist, gN), 0.0), 4.0); col += uHorizon * fz * .10 * uWet; }
  gl_FragColor = vec4(mix(col, vF.rgb, vF.a), 1.0); }`
const tileAt = (x: number, n: number) => clamp(Math.floor((x + SIZE / 2) / LEAF), 0, n - 1)
export class TerrainMesh {
  mesh: THREE.Mesh
  private inst: THREE.InstancedBufferAttribute
  private geo: THREE.InstancedBufferGeometry
  private mm: { min: Float32Array; max: Float32Array; n: number }[] = []
  private fr = new THREE.Frustum(); private pm = new THREE.Matrix4(); private box = new THREE.Box3()
  count = 0; rangeK = 1; /** 三角形超出預算時再往內縮一點（.78～1） */ trim = 1
  constructor(tex: Record<string, THREE.Texture>) {
    this.ranges()
    const pos: number[] = [], idx: number[] = [], W = GRID + 1
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) pos.push(i / GRID, 0, j / GRID)
    for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) { const a = j * W + i, b = a + 1, c = a + W, d = c + 1; if ((i + j) & 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b) }
    const g = this.geo = new THREE.InstancedBufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3))
    g.setIndex(idx)
    this.inst = new THREE.InstancedBufferAttribute(new Float32Array(400 * 4), 4); this.inst.setUsage(THREE.DynamicDrawUsage)
    g.setAttribute('aTile', this.inst)
    const mat = groundMat(), U = this.uni = mat.uniforms; U.tH.value = heightTex(); U.tNrm.value = nrmTex; U.tAlb.value = tex.albedo; U.tDet.value = tex.detail
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1   // 樹和鳥先畫，擋住的地面就不必算
  }
  uni: any
  /** 各層塊的高度範圍，做視錐剔除用；換世界時重算 */
  ranges() {
    this.mm.length = 0
    for (let l = 0; l < LEVELS; l++) {
      const n = SIZE / LEAF >> l, min = l ? new Float32Array(n * n).fill(1e9) : lo, max = l ? new Float32Array(n * n).fill(-1e9) : hi
      if (l) { const p = this.mm[l - 1]; for (let j = 0; j < p.n; j++) for (let i = 0; i < p.n; i++) { const k = (j >> 1) * n + (i >> 1), q = j * p.n + i; min[k] = Math.min(min[k], p.min[q]); max[k] = Math.max(max[k], p.max[q]) } }
      this.mm.push({ min, max, n })
    }
  }
  /** 這一塊範圍裡最高的地方（以 128 公尺的塊來看，只會高估） */
  topIn(x: number, z: number, r: number) {
    const { max, n } = this.mm[0], x0 = tileAt(x - r, n), x1 = tileAt(x + r, n), z1 = tileAt(z + r, n)
    let h = -1e9
    for (let j = tileAt(z - r, n); j <= z1; j++) for (let i = x0; i <= x1; i++) h = Math.max(h, max[j * n + i])
    return h
  }
  private changed = false
  private tile(c: THREE.Vector3, K: number, l: number, i: number, j: number) {
    const a = this.inst.array, box = this.box, fr = this.fr
    const s = LEAF << l, x = i * s - SIZE / 2, z = j * s - SIZE / 2, m = this.mm[l], n = m.n
    const mi = i < 0 ? -1 - i : i >= n ? 2 * n - 1 - i : i, mj = j < 0 ? -1 - j : j >= n ? 2 * n - 1 - j : j, k = mj * n + mi
    if (m.max[k] < -8 || place && x > CITY.x0 && x + s + 4 < CITY.x1 && z > CITY.z0 && z + s + 4 < CITY.z1) return   // 海底、整塊壓在街道底下的不畫
    box.min.set(x, m.min[k] - 6, z); box.max.set(x + s + 4, m.max[k] + 6, z + s + 4)
    if (!fr.intersectsBox(box)) return
    // 葉節點不再分裂。其他層只需比較距離平方，保留原來的分裂半徑和繪製順序。
    const split = 210 * (1 << l) * K
    if (l > 0 && this.nearTile.copy(c).clamp(box.min, box.max).distanceToSquared(c) < split * split) { const near = (c.x > x + s / 2 ? 1 : 0) | (c.z > z + s / 2 ? 2 : 0); for (const e of NEAR4) { const q = near ^ e; this.tile(c, K, l - 1, i * 2 + (q & 1), j * 2 + (q >> 1)) } }   // 近的先畫，後面的山被擋住就不用算
    else if (this.count < 400) { const o = this.count++ * 4; if (a[o] === x + 2 && a[o + 1] === z + 2 && a[o + 2] === s) return; this.changed = true; a[o] = x + 2; a[o + 1] = z + 2; a[o + 2] = s; a[o + 3] = 420 * (1 << l) }
  }
  private readonly nearTile = new THREE.Vector3()
  update(cam: THREE.PerspectiveCamera) {
    this.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.fr.setFromProjectionMatrix(this.pm)
    this.count = 0; this.changed = false
    const top = LEVELS - 1, c = cam.position, K = this.rangeK * this.trim * (place ? .84 : 1)
    this.uni.uLodK.value = K
    const j0 = c.z > SIZE / 2 ? 1 : c.z < -SIZE / 2 ? -1 : 0, i0 = c.x > SIZE / 2 ? 1 : 0; this.tile(c, K, top, i0, j0); for (let j = -1; j < 2; j++) for (let i = 0; i < 2; i++) if (i !== i0 || j !== j0) this.tile(c, K, top, i, j)
    const grew = this.count > this.geo.instanceCount; this.geo.instanceCount = this.count
    if (!this.changed && !grew) return
    this.inst.clearUpdateRanges(); this.inst.addUpdateRange(0, this.count * 4); this.inst.needsUpdate = true
  }
}

