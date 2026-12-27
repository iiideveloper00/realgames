// 真實的星空：一百顆亮星用 J2000 座標放在真正的位置，天空繞著「火星的」北天極轉（赤經 317.68°、赤緯 52.89°）。連星座用的線、導引光也畫在這裡。
import type { Scene } from '@babylonjs/core/scene'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { VertexBuffer } from '@babylonjs/core/Buffers/buffer'
import { Matrix, Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Effect } from '@babylonjs/core/Materials/effect'
import { Constants } from '@babylonjs/core/Engines/constants'
import { TONE_GLSL, TONE_U, toned } from './tone'

const D = Math.PI / 180, LAT = 40 * D
/** 名字 赤經(時) 赤緯(度) 星等 色溫（-1 藍 … 1 橙） */
const CAT = `sirius 6.752 -16.72 -1.46 -.6|canopus 6.40 -52.70 -.72 -.1|arcturus 14.261 19.18 -.05 .8|vega 18.615 38.78 .03 -.5|capella 5.278 46.00 .08 .3|rigel 5.242 -8.20 .13 -.9|procyon 7.655 5.22 .34 0|betelgeuse 5.920 7.41 .5 1|achernar 1.629 -57.24 .46 -.9|altair 19.846 8.87 .77 -.3|aldebaran 4.599 16.51 .85 .9|antares 16.490 -26.43 .96 1|spica 13.420 -11.16 .98 -.9|pollux 7.755 28.03 1.14 .6|fomalhaut 22.961 -29.62 1.16 -.3|deneb 20.690 45.28 1.25 -.4|regulus 10.140 11.97 1.35 -.8|castor 7.577 31.89 1.58 -.4|adhara 6.977 -28.97 1.5 -.9|shaula 17.560 -37.10 1.62 -.9|bellatrix 5.418 6.35 1.64 -.9|elnath 5.438 28.61 1.65 -.7|alnilam 5.604 -1.20 1.69 -.9|alnitak 5.679 -1.94 1.77 -.9|mintaka 5.533 -.30 2.23 -.9|saiph 5.796 -9.67 2.06 -.9|alioth 12.900 55.96 1.77 -.4|dubhe 11.062 61.75 1.79 .6|merak 11.030 56.38 2.37 -.4|phecda 11.897 53.69 2.44 -.4|megrez 12.257 57.03 3.0 -.3|mizar 13.399 54.93 2.23 -.4|alkaid 13.792 49.31 1.86 -.8|polaris 2.530 89.26 1.98 .1|mirfak 3.405 49.86 1.8 .2|algol 3.136 40.96 2.1 -.6|wezen 7.140 -26.39 1.84 .2|alhena 6.629 16.40 1.93 -.4|hamal 2.120 23.46 2 .6|diphda .726 -17.99 2.04 .6|nunki 18.921 -26.30 2.05 -.8|alpheratz .140 29.09 2.06 -.7|mirach 1.162 35.62 2.05 .9|almach 2.065 42.33 2.1 .7|kochab 14.845 74.16 2.08 .8|rasalhague 17.582 12.56 2.08 -.3|denebola 11.818 14.57 2.14 -.3|algieba 10.333 19.84 2 .6|zosma 11.235 20.52 2.56 -.3|chertan 11.237 15.43 3.3 -.3|epsleo 9.764 23.77 2.98 .3|etaleo 10.122 16.76 3.5 -.2|schedar .675 56.54 2.24 .7|caph .153 59.15 2.28 .1|gamcas .945 60.72 2.47 -.9|ruchbah 1.430 60.24 2.68 -.2|segin 1.907 63.67 3.2 -.8|sadr 20.370 40.26 2.23 .2|gienah 20.770 33.97 2.48 .6|delcyg 19.750 45.13 2.87 -.6|albireo 19.512 27.96 3.05 .6|etacyg 19.938 35.08 3.6 .6|alderamin 21.310 62.59 2.45 -.2|errai 23.656 77.63 3.2 .5|alfirk 21.478 70.56 3.2 -.8|markab 23.079 15.21 2.49 -.6|scheat 23.063 28.08 2.44 .9|algenib .220 15.18 2.83 -.8|enif 21.736 9.88 2.38 .7|alphecca 15.578 26.71 2.22 -.4|izar 14.750 27.07 2.35 .4|sargas 17.622 -43.0 1.86 .2|kaus 18.403 -34.38 1.79 -.5|dschubba 16.005 -22.62 2.29 -.9|acrab 16.091 -19.81 2.56 -.9|pisco 15.981 -26.11 2.89 -.9|sigsco 16.353 -25.59 2.9 -.8|tausco 16.598 -28.22 2.82 -.9|epssco 16.836 -34.29 2.29 .6|musco 16.864 -38.05 3 -.8|kapsco 17.708 -39.03 2.41 -.9|hadar 14.063 -60.37 .61 -.9|rigil 14.660 -60.83 -.27 .3|acrux 12.443 -63.10 .76 -.9|mimosa 12.795 -59.69 1.25 -.9|gacrux 12.520 -57.11 1.63 1|menkalinan 5.992 44.95 1.9 -.3|alphard 9.460 -8.66 1.98 .8|eltanin 17.943 51.49 2.23 .8|rastaban 17.507 52.30 2.79 .4|alcyone 3.791 24.11 2.7 -.8|unuk 15.738 6.43 2.65 .6|ruticos 17.173 -15.72 2.43 -.3|zubenel 15.283 -9.38 2.61 -.7|sheliak 18.835 33.36 3.4 -.5|sulafat 18.982 32.69 3.24 -.7|tarazed 19.771 10.61 2.72 .7|sualocin 20.660 15.91 3.7 -.7|pherkad 15.345 71.83 3.0 -.2|thuban 14.073 64.38 3.6 -.3`
export interface Star { id: string; eq: Vector3; mag: number; hue: number }
const eq = (ra: number, dec: number) => new Vector3(Math.cos(dec * D) * Math.cos(ra * 15 * D), Math.cos(dec * D) * Math.sin(ra * 15 * D), Math.sin(dec * D))
export const STARS: Star[] = CAT.split('|').map(l => { const [id, ra, dec, m, h] = l.split(' '); return { id, eq: eq(+ra, +dec), mag: +m, hue: +h } })
const IDX = new Map(STARS.map((s, i) => [s.id, i])); export const star = (id: string) => STARS[IDX.get(id)!]
/** 火星自轉軸指的地方：那裡沒有亮星 */
const POLE = eq(317.68 / 15, 52.89), PX = Vector3.Cross(new Vector3(0, 0, 1), POLE).normalize(), PY = Vector3.Cross(POLE, PX), NGP = eq(12.857, 27.13)
/** J2000 → 火星時角座標（x＝參考經線、y＝往東 90 度、z＝天極） */
const mars = (e: Vector3) => new Vector3(Vector3.Dot(e, PX), Vector3.Dot(e, PY), Vector3.Dot(e, POLE)), ME = STARS.map(s => mars(s.eq)), MG = mars(NGP)
/** 恆星時 t 時，天上的方向（x 東、y 上、z 北） */
export function skyDir(m: Vector3, t: number, out: Vector3) { const c = Math.cos(t), s = Math.sin(t), a = m.x * c + m.y * s, e = m.y * c - m.x * s, cl = Math.cos(LAT), sl = Math.sin(LAT); return out.set(e, a * cl + m.z * sl, m.z * cl - a * sl) }
export const poleDir = new Vector3(0, Math.sin(LAT), Math.cos(LAT))

export interface Cg { id: string; name: string; /** 要連的線 */ e: [string, string][]; /** 順著哪兩顆延長出去 */ ptr: [string, string]; /** 指到誰；pole＝火星的北天極 */ to: string; /** 圖案：以 o 為原點、o→x 為單位長 */ o: string; x: string; art: number[][][] }
const mir = (p: number[][]) => [...p, ...p.slice().reverse().map(([a, b]) => [a, -b])]
export const CGS: Cg[] = [
  { id: 'cyg', name: '天鵝座', e: [['deneb', 'sadr'], ['sadr', 'delcyg'], ['sadr', 'gienah'], ['sadr', 'etacyg'], ['etacyg', 'albireo']], ptr: ['sadr', 'deneb'], to: 'pole', o: 'sadr', x: 'albireo', art: [mir([[1.13, 0], [1.02, .035], [.93, .03], [.62, .022], [.36, .06], [.24, .16], [.14, .40], [-.02, .70], [-.10, .74], [-.09, .56], [-.13, .34], [-.17, .16], [-.26, .08], [-.50, .11], [-.45, .0]])] },
  { id: 'uma', name: '北斗七星', e: [['alkaid', 'mizar'], ['mizar', 'alioth'], ['alioth', 'megrez'], ['megrez', 'phecda'], ['phecda', 'merak'], ['merak', 'dubhe'], ['dubhe', 'megrez']], ptr: ['merak', 'dubhe'], to: 'polaris', o: 'megrez', x: 'dubhe', art: [] },
  { id: 'cas', name: '仙后座', e: [['caph', 'schedar'], ['schedar', 'gamcas'], ['gamcas', 'ruchbah'], ['ruchbah', 'segin']], ptr: ['ruchbah', 'schedar'], to: 'almach', o: 'gamcas', x: 'segin', art: [] },
  { id: 'tri', name: '夏季大三角', e: [['vega', 'deneb'], ['deneb', 'altair'], ['altair', 'vega']], ptr: ['deneb', 'vega'], to: 'eltanin', o: 'vega', x: 'altair', art: [] },
  { id: 'cep', name: '仙王座', e: [['alderamin', 'alfirk'], ['alfirk', 'errai'], ['errai', 'polaris']], ptr: ['alderamin', 'alfirk'], to: 'polaris', o: 'alderamin', x: 'alfirk', art: [] },
]
export const cg = (id: string) => CGS.find(c => c.id === id)!

Effect.ShadersStore.starsVertexShader = `precision highp float;attribute vec3 position;attribute vec2 uv;attribute vec4 color;uniform mat4 viewProjection;uniform vec3 uEye;uniform mat4 uRot;uniform vec4 uP;varying vec2 vU;varying vec3 vC;
float h(vec3 p){return .5+.5*sin(p.x*2.7+sin(p.y*3.1+uP.z*.11)*1.7+uP.z*.07)*sin(p.z*2.9+p.x*1.7-uP.z*.05);}
void main(){vec3 d=(uRot*vec4(position,0.)).xyz;vec4 p=viewProjection*vec4(uEye+d*3000.,1.);float m=color.a;float s=(3.2+9.*m)*uP.y;p.xy+=uv*vec2(s*uP.w,s)*p.w;vU=uv;
float tw=.86+.14*sin(uP.z*(2.+fract(m*37.)*3.)+position.x*91.);float cl=mix(1.,smoothstep(.30,.62,h(d*2.2)),uP.x>1.?min(1.,uP.x-1.):0.);
vC=color.rgb*(.55+2.3*m)*tw*min(uP.x,1.)*smoothstep(-.02,.10,d.y)*cl;gl_Position=d.y<-.03?vec4(2.,2.,2.,1.):p.xyww;}`
Effect.ShadersStore.starsFragmentShader = `precision highp float;varying vec2 vU;varying vec3 vC;${TONE_GLSL}void main(){float r=length(vU);if(r>1.)discard;float a=exp(-r*r*26.)*1.5+exp(-r*5.2)*.34;a+=(exp(-abs(vU.x)*30.)*exp(-abs(vU.y)*4.5)+exp(-abs(vU.y)*30.)*exp(-abs(vU.x)*4.5))*.20;a*=smoothstep(1.,.7,r);gl_FragColor=vec4(tone(vC*a)-tone(vec3(0.)),1.);}`
// 線：每段四個點，在頂點著色器裡撐成螢幕上固定粗細
Effect.ShadersStore.slineVertexShader = `precision highp float;attribute vec3 position;attribute vec3 normal;attribute vec2 uv;attribute vec4 color;uniform mat4 viewProjection;uniform vec3 uEye;uniform mat4 uRot;uniform vec4 uP;varying vec4 vC;varying vec2 vU;varying float vK;
void main(){float R=uP.z>0.?uP.z:3000.;vec4 a=viewProjection*vec4(uEye+(uRot*vec4(position,0.)).xyz*R,1.),b=viewProjection*vec4(uEye+(uRot*vec4(normal,0.)).xyz*R,1.);vec2 d=(b.xy/b.w-a.xy/a.w)*vec2(1./uP.w,1.)*(uv.y>.5?-1.:1.);float l=length(d);vec2 n=l>1e-5?vec2(-d.y,d.x)/l:vec2(0.);
a.xy+=n*uv.x*vec2(uP.w,1.)*uP.y*a.w;vC=color;vU=uv;vK=uP.x;gl_Position=(a.w<=0.||b.w<=0.)?vec4(2.,2.,2.,1.):(uP.z>0.?a:a.xyww);}`
Effect.ShadersStore.slineFragmentShader = `precision highp float;varying vec4 vC;varying vec2 vU;varying float vK;uniform float uCut;${TONE_GLSL}void main(){if(vC.a>uCut)discard;float x=abs(vU.x);float a=exp(-x*x*22.)*1.1+exp(-x*4.)*.28*(1.-x);gl_FragColor=vec4(tone(vC.rgb*a*vK)-tone(vec3(0.)),1.);}`

const mk = (s: Scene, n: string, sh: string, un: string[]) => { const m = toned(new ShaderMaterial(n, s, sh, { attributes: ['position', 'normal', 'uv', 'color'], uniforms: ['viewProjection', 'uEye', 'uRot', 'uP', ...un, ...TONE_U], needAlphaBlending: true })); m.alphaMode = Constants.ALPHA_ONEONE; m.backFaceCulling = false; m.disableDepthWrite = true; return m }
const plain = (m: Mesh, k: ShaderMaterial, order: number) => { m.material = k; m.isPickable = false; m.receiveShadows = false; m.alwaysSelectAsActiveMesh = true; m.doNotSyncBoundingInfo = true; m.alphaIndex = order; m.applyFog = false; m.setEnabled(false) }
/** 一組線段；座標可以是星空座標（跟著天轉）或地面方向 */
export class Lines {
  m: Mesh; k: ShaderMaterial; n = 0; private params = new Vector4(); private P: Float32Array; private N: Float32Array; private C: Float32Array; private dirty = false; alpha = 1; width = 1; cut = 9; on = true; /** 幾公尺遠；0＝貼在天上 */ far = 0
  constructor(s: Scene, name: string, private max: number, public sky = false, order = 20) {
    this.m = new Mesh(name, s); this.k = mk(s, name, 'sline', ['uCut']); this.P = new Float32Array(max * 12); this.N = new Float32Array(max * 12); this.C = new Float32Array(max * 16); const U: number[] = [], I: number[] = []; for (let i = 0; i < max; i++) { U.push(-1, 0, 1, 0, 1, 1, -1, 1); const q = i * 4; I.push(q, q + 1, q + 2, q, q + 2, q + 3) }
    this.m.setVerticesData(VertexBuffer.PositionKind, this.P, true); this.m.setVerticesData(VertexBuffer.NormalKind, this.N, true); this.m.setVerticesData(VertexBuffer.ColorKind, this.C, true, 4); this.m.setVerticesData(VertexBuffer.UVKind, new Float32Array(U)); this.m.setIndices(I); plain(this.m, this.k, order)
  }
  clear() { if (this.n) { this.n = 0; this.dirty = true } }
  /** ca、cb：兩頭的亮度；o：畫到幾成時才出現（配合 cut） */
  add(a: Vector3, b: Vector3, r: number, g: number, bl: number, ca = 1, cb = ca, oa = 0, ob = oa) {
    if (this.n >= this.max) return; const i = this.n++, p = i * 12, c = i * 16; for (let k = 0; k < 4; k++) { const e = k > 1, u = e ? b : a, v = e ? a : b, f = e ? cb : ca, q = p + k * 3, w = c + k * 4; this.P[q] = u.x; this.P[q + 1] = u.y; this.P[q + 2] = u.z; this.N[q] = v.x; this.N[q + 1] = v.y; this.N[q + 2] = v.z; this.C[w] = r * f; this.C[w + 1] = g * f; this.C[w + 2] = bl * f; this.C[w + 3] = e ? ob : oa } this.dirty = true
  }
  /** 沿大圓彎過去的線 */
  arc(a: Vector3, b: Vector3, r: number, g: number, bl: number, ca = 1, cb = ca, steps = 10, o0 = 0, o1 = 0) { const p = new Vector3().copyFrom(a), q = new Vector3(); for (let i = 1; i <= steps; i++) { const t = i / steps; Vector3.LerpToRef(a, b, t, q); q.normalize(); const u = (i - 1) / steps; this.add(p, q, r, g, bl, ca + (cb - ca) * u, ca + (cb - ca) * t, o0 + (o1 - o0) * u, o0 + (o1 - o0) * t); p.copyFrom(q) } }
  sync(eye: Vector3, rot: Matrix, asp: number, k: number) {
    const v = this.on && this.n > 0 && this.alpha * k > .004; if (this.m.isEnabled(false) !== v) this.m.setEnabled(v); if (!v) return
    if (this.dirty) { this.dirty = false; this.m.updateVerticesData(VertexBuffer.PositionKind, this.P); this.m.updateVerticesData(VertexBuffer.NormalKind, this.N); this.m.updateVerticesData(VertexBuffer.ColorKind, this.C); this.m.subMeshes[0].indexCount = this.n * 6 }
    const m = this.k; m.setVector3('uEye', eye); m.setMatrix('uRot', this.sky ? rot : ID); m.setVector4('uP', this.params.set(this.alpha * k, this.width * .0125, this.far, asp)); m.setFloat('uCut', this.cut)
  }
  dispose() { this.m.dispose(); this.k.dispose() }
}
const V4 = { x: 0, y: 0, z: 0, w: 0 }, ID = Matrix.Identity(), T1 = new Vector3()
export class StarSky {
  /** 恆星時（弧度）；給天空著色器與星星共用 */
  t = 0; /** 季節差：同一個鐘點，不同季節看到不同的星 */ off = 1.2; rot = new Matrix(); /** 0 清楚、1 雲在飄 */ cloud = 0; gain = 1; private m: Mesh; private k: ShaderMaterial; private c = 0; lines: Lines[] = []; private last = 1e9; /** 反過來：天上的方向 → 星空座標（天空著色器用） */ inv = new Matrix(); private spare: Lines
  constructor(s: Scene) {
    const P: number[] = [], U: number[] = [], C: number[] = [], I: number[] = []; STARS.forEach((o, i) => { const b = Math.max(0, Math.min(1, (3.7 - o.mag) / 5.2)) ** 1.5, h = o.hue, col = h < 0 ? [1 + .22 * h, 1 + .10 * h, 1] : [1, 1 - .20 * h, 1 - .48 * h]; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(ME[i].x, ME[i].y, ME[i].z); U.push(x, y); C.push(col[0], col[1], col[2], b) } const q = i * 4; I.push(q, q + 1, q + 2, q, q + 2, q + 3) })
    this.m = new Mesh('stars', s); const v = new VertexData(); v.positions = P; v.normals = P.map(() => 0); v.uvs = U; v.colors = C; v.indices = I; v.applyToMesh(this.m); this.k = mk(s, 'stars', 'stars', []); plain(this.m, this.k, 10); this.spare = new Lines(s, 'slSpare', 1, true); this.set(0)
  }
  /** 先編好著色器用的兩組材質與網格 */
  primes(): [ShaderMaterial, Mesh][] { return [[this.k, this.m], [this.spare.k, this.spare.m]] }
  /** 銀河盤面的法線（火星時角座標） */
  static readonly band = MG
  /** 鐘點 → 恆星時 */
  set(hour: number, extra = 0) { const t = hour / 24 * Math.PI * 2 + this.off + extra; if (Math.abs(t - this.last) < 2e-5) return; this.last = this.t = t; const c = Math.cos(t), s = Math.sin(t), cl = Math.cos(LAT), sl = Math.sin(LAT); Matrix.FromValuesToRef(-s, c * cl, -c * sl, 0, c, s * cl, -s * sl, 0, 0, sl, cl, 0, 0, 0, 0, 1, this.rot); this.rot.transposeToRef(this.inv) }
  dir(id: string, out = new Vector3()) { return id === 'pole' ? out.copyFrom(poleDir) : Vector3.TransformNormalToRef(this.raw(id), this.rot, out) }
  /** 現在的天空是為哪個星座轉好的 */
  tag = ''
  /** 挑一個恆星時，讓這顆導引星正好在方位 az 上面、星座也看得清楚；回傳誤差（弧度） */
  fit(c: Cg, az: number): [number, number] {
    let best = 1e9, bt = 0, err = 0; for (let i = 0; i < 720; i++) { const t = i / 720 * Math.PI * 2, g = c.to === 'pole' ? poleDir : skyDir(ME[IDX.get(c.to)!], t, T1), a = Math.atan2(g.x, g.z), e = Math.abs(Math.atan2(Math.sin(a - az), Math.cos(a - az))), gy = g.y; let lo = 1, hi = 0; for (const [p, q] of c.e) for (const id of [p, q]) { const y = skyDir(ME[IDX.get(id)!], t, T1).y; lo = Math.min(lo, y); hi = Math.max(hi, y) } const s = e * 6 + Math.max(0, .42 - lo) * 9 + Math.max(0, hi - .97) * 8 + Math.max(0, .30 - gy) * 5; if (s < best) { best = s; bt = t; err = e } }
    return [bt, err]
  }
  /** 把天空轉到 fit 找到的那個樣子；回傳誤差 */
  aim(c: Cg, az: number, hour: number) { const [t, err] = this.fit(c, az); this.tag = c.id; this.off = t - hour / 24 * Math.PI * 2; this.last = 1e9; this.set(hour); return err }
  /** night：夜有多深；st：沙塵 */
  update(dt: number, eye: Vector3, asp: number, night: number, st: number) {
    this.c += dt; const k = Math.max(0, night - .15) / .85 * (1 - st) * this.gain, on = k > .01; if (this.m.isEnabled(false) !== on) this.m.setEnabled(on)
    if (on) { const m = this.k; m.setVector3('uEye', eye); m.setMatrix('uRot', this.rot); V4.x = Math.min(1, k) + (this.cloud > 0 ? this.cloud : 0) * (k >= .99 ? 1 : 0); V4.y = .0034; V4.z = this.c; V4.w = asp; m.setVector4('uP', V4 as never) } for (const l of this.lines) l.sync(eye, this.rot, asp, 1)
  }
  /** 星空座標（給跟著天轉的線用） */
  raw(id: string) { return ME[IDX.get(id)!] }
  /** 繞著天極的星軌：畫到幾成由 cut 控制 */
  trails(l: Lines, ang: number) { l.clear(); STARS.forEach((s, i) => { const m = ME[i]; if (m.z < -.2 || s.mag > 2.9) return; const r = Math.hypot(m.x, m.y), a0 = Math.atan2(m.y, m.x), n = Math.max(5, Math.round(ang * r * 18)), h = s.hue, b = .30 + .30 * Math.max(0, 2 - s.mag), A = new Vector3(), B = new Vector3(); for (let k = 0; k < n; k++) { const f = (j: number, o: Vector3) => o.set(Math.cos(a0 + ang * j / n) * r, Math.sin(a0 + ang * j / n) * r, m.z); f(k, A); f(k + 1, B); l.add(A, B, h > 0 ? 1 : .75, .85, h > 0 ? .6 : 1, b * k / n + .04, b * (k + 1) / n + .04, 1 - k / n, 1 - (k + 1) / n) } }) }
}
