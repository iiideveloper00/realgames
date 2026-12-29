import * as THREE from 'three'
import { G, fx, clamp, lerp, rng, smooth, TAU } from '../core/g'
import { inSouth } from './south'
import { readBaked, ground, ground0, slope0, beach, ashy, fbm2, noise2, riverZ, LM, HALF } from './terrain'
/** 植被：程序化葉叢幾何＋圖集，分格索引、距離 LOD、GPU instancing；會被身體推開、會被成體撞倒 */
const CELLS = { fern: [0, 0, 0.3125, 1], cycad: [0.3125, 0, 0.53125, 1], conifer: [0.53125, 0, 1, 0.5], broad: [0.53125, 0.5, 0.6875, 1], tuft: [0.6875, 0.5, 0.84375, 1], horse: [0.84375, 0.5, 1, 1] } as const
type Cell = keyof typeof CELLS
/** 每格葉片從基部到尖端的左右寬度（佔半寬的百分比）：葉卡照這個輪廓裁，不去畫透明的空白 */
const EXT: Record<Cell, [number[], number[]]> = {
  fern: [[3, 3, 8, 27, 39, 52, 65, 72, 75, 79, 82, 82, 82, 79, 73, 64, 44], [4, 4, 9, 27, 39, 52, 65, 72, 75, 79, 82, 83, 82, 79, 73, 64, 44]], cycad: [[5, 5, 35, 66, 68, 70, 70, 70, 69, 67, 65, 60, 55, 48, 41, 33, 23], [6, 5, 35, 66, 68, 70, 71, 71, 70, 67, 65, 61, 55, 49, 42, 33, 24]],
  conifer: [[8, 41, 45, 47, 69, 82, 94, 97, 93, 68, 66, 53, 67, 67, 52, 58, 58], [3, 39, 78, 78, 58, 59, 70, 75, 72, 63, 57, 58, 56, 42, 42, 39, 6]], broad: [[4, 4, 27, 47, 49, 73, 77, 65, 65, 47, 49, 50, 54, 54, 57, 57, 44], [6, 7, 7, 33, 45, 47, 62, 63, 57, 48, 49, 58, 61, 47, 47, 47, 47]],
  tuft: [[53, 97, 100, 100, 100, 100, 100, 100, 100, 100, 100, 73, 0, 0, 0, 0, 0], [50, 86, 100, 100, 100, 100, 100, 100, 100, 100, 100, 0, 0, 0, 0, 0, 0]], horse: [[47, 49, 53, 56, 57, 59, 72, 72, 73, 73, 74, 75, 75, 42, 0, 0, 0], [73, 77, 82, 84, 88, 92, 100, 100, 100, 100, 100, 100, 23, 0, 0, 0, 0]],
}
/** 給定幾個切點，算出每個切點要多寬，連起來的折線才剛好包住葉形 */
function hull(e: number[], at: number[]) { const n = e.length - 1, w = at.map((t) => Math.max(e[Math.round(t * n)], 5) / 100); for (let i = 0; i <= n * 4; i++) { const t = i / (n * 4), a = Math.min(n - 1, Math.floor(t * n)), v = lerp(e[a], e[a + 1], t * n - a) / 100; for (let k = 0; k < at.length - 1; k++) if (t >= at[k] && t <= at[k + 1]) { const u = (t - at[k]) / (at[k + 1] - at[k]), d = v - lerp(w[k], w[k + 1], u); if (d > 0) { const q = d / (u * u + (1 - u) * (1 - u)); w[k] += q * (1 - u); w[k + 1] += q * u } } } return w.map((v) => Math.min(1, v + 0.025)) }
/** 葉形最高到哪裡（上方全透明的部分不畫） */ const TOP: Partial<Record<Cell, number>> = { tuft: 0.72, horse: 0.83 }
class GB { p: number[] = []; n: number[] = []; u: number[] = []; c: number[] = []; w: number[] = []; i: number[] = []
  v(x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number, c: number, w: number) { this.p.push(x, y, z); const l = Math.hypot(nx, ny, nz) || 1; this.n.push(nx / l, ny / l, nz / l); this.u.push(u, v); this.c.push(c, c, c); this.w.push(w); return this.p.length / 3 - 1 }
  /** 一片沿弧線生長的葉：az 方位、el 起始仰角、droop 下垂量 */
  frond(cell: Cell, o: number[], az: number, el: number, len: number, wid: number, droop: number, seg: number, fold = 0.25, c0 = 0.45, c1 = 1, sway = 1, roll = 0) {
    const [u0, v0, u1, v1] = CELLS[cell], s = Math.sin(az), c = Math.cos(az); let x = o[0], y = o[1], z = o[2], a = el; const st = len / seg, cols = fold > 0 ? 3 : 2; let prev: number[] = []; const at = Array.from({ length: seg + 1 }, (_, k) => k / seg), wl = hull(EXT[cell][0], at), wr = hull(EXT[cell][1], at)
    for (let k = 0; k <= seg; k++) {
      const t = k / seg, row: number[] = []; const hw = wid / 2, nx = -Math.sin(a) * s, ny = Math.cos(a), nz = -Math.sin(a) * c
      const cr = Math.cos(roll), sr = Math.sin(roll), Lx = c * cr + nx * sr, Ly = ny * sr, Lz = -s * cr + nz * sr, Nx = nx * cr - c * sr, Ny = ny * cr, Nz = nz * cr + s * sr
      for (let j = 0; j < cols; j++) { const q0 = cols === 3 ? j - 1 : j * 2 - 1, q = q0 < 0 ? -wl[k] : q0 * wr[k], up = Math.abs(q) * hw * fold * 0.5; row.push(this.v(x + Lx * q * hw + Nx * up, y + Ly * q * hw + Ny * up, z + Lz * q * hw + Nz * up, Nx + c * q * 0.35 + s * 0.35, Math.abs(Ny) + 0.6, Nz - s * q * 0.35 + c * 0.35, lerp(u0, u1, (q + 1) / 2), lerp(v1, v0, t), lerp(c0, c1, Math.min(1, t * 1.4)), t * t * sway)) }
      if (k) for (let j = 0; j < cols - 1; j++) this.i.push(prev[j], prev[j + 1], row[j + 1], prev[j], row[j + 1], row[j])
      prev = row; const l = Math.cos(a) * st; x += s * l; z += c * l; y += Math.sin(a) * st; a -= droop / seg
    } }
  /** 直立交叉片：上方空白不畫，左右照輪廓收 */
  cross(cell: Cell, n: number, wid: number, h: number, y0 = 0, c0 = 0.5, sway = 1, rot = 0, off = 0, seg = 2) { const [u0, v0, u1, v1] = CELLS[cell], top = TOP[cell] ?? 1, at = Array.from({ length: seg + 1 }, (_, i) => i / seg * top), wl = hull(EXT[cell][0], at), wr = hull(EXT[cell][1], at); for (let k = 0; k < n; k++) { const a = rot + (k * Math.PI) / n, s = Math.sin(a) * wid / 2, c = Math.cos(a) * wid / 2, ox = Math.cos(a) * off, oz = -Math.sin(a) * off; let p: number[] = []; at.forEach((t, i) => { const m = lerp(0.4, 0.6, t), l = wl[i], r = wr[i], q = [this.v(-c * l + ox, y0 + h * t, s * l + oz, -c * m, 1, s * m, lerp(u0, u1, 0.5 - l / 2), lerp(v1, v0, t), lerp(c0, 1, t), sway * t), this.v(c * r + ox, y0 + h * t, -s * r + oz, c * m, 1, -s * m, lerp(u0, u1, 0.5 + r / 2), lerp(v1, v0, t), lerp(c0, 1, t), sway * t)]; if (i) this.i.push(p[0], p[1], q[1], p[0], q[1], q[0]); p = q }) } }
  tube(pts: number[][], nu: number, vRep: number, uRep = 1, cap = false) { let pr: number[] = []; let vv = 0; pts.forEach((q, k) => { const [x, y, z, r] = q, row: number[] = []; if (k) { const o = pts[k - 1]; vv += Math.hypot(x - o[0], y - o[1], z - o[2]) * vRep } const flare = q[4] ?? 0; for (let i = 0; i <= nu; i++) { const a = (i / nu) * TAU, rr = r * (1 + flare * (0.5 + 0.5 * Math.sin(a * 5 + 1)) + flare * 0.3 * Math.sin(a * 3)); row.push(this.v(x + Math.cos(a) * rr, y, z + Math.sin(a) * rr, Math.cos(a), 0.05, Math.sin(a), (i / nu) * uRep, vv, 1, 0)) } if (k) for (let i = 0; i < nu; i++) this.i.push(pr[i], row[i], row[i + 1], pr[i], row[i + 1], pr[i + 1]); pr = row }); void cap }
  /** 緊湊版（畫幾千株用的）：頂點從 48 位元組縮成 24 */
  pack() { const n = this.p.length / 3, P = new Float32Array(n * 4), N = new Int8Array(n * 4), U = new Uint16Array(n * 2); for (let i = 0; i < n; i++) { P.set([this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2], this.w[i]], i * 4); for (let k = 0; k < 3; k++) N[i * 4 + k] = Math.round(this.n[i * 3 + k] * 127); N[i * 4 + 3] = Math.round(Math.min(1, this.c[i * 3] / 1.1) * 127); U[i * 2] = Math.round(clamp(this.u[i * 2]) * 65535); U[i * 2 + 1] = Math.round(clamp(this.u[i * 2 + 1]) * 65535) } return { aP: new THREE.BufferAttribute(P, 4), aN: new THREE.BufferAttribute(N, 4, true), uv: new THREE.BufferAttribute(U, 2, true), index: new THREE.BufferAttribute(new Uint16Array(this.i), 1) } }
  /** 樹皮的貼圖座標會超過 1，要保留小數 */
  packUv() { return new THREE.BufferAttribute(new Float32Array(this.u), 2) }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aw', new THREE.Float32BufferAttribute(this.w, 1)); g.setIndex(this.i); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); return g } }
export const uCut = { value: new THREE.Vector4(0, 0, 0, 0) }, /** 主角身形：從身體中心到吻端的半長向量，w 是半徑 */ uBody = { value: new THREE.Vector4(0, 0, 0, 0) }, uTint = { value: new THREE.Color(1, 1, 1) }, /** 1＝正躲在草叢裡：葉子不讓開，才看得出躲好了 */ uHide = { value: 0 }
const uFocus = { value: new THREE.Vector3() }
/** 讓開：每種植物的（低處半徑、枝葉半徑、枝葉從多高開始、高度），都以株高為單位；樹收攏成一根再消失，矮的往兩旁倒下 */
const YIELD: Record<string, [number, number, number, number]> = { fern: [0.95, 0.95, 0, 0.95], cover: [0.4, 0.4, 0, 0.62], grass: [0.35, 0.35, 0, 0.62], cycad: [1.1, 1.1, 0, 1.5], shrub: [0.75, 0.75, 0, 1.0], horse: [0.4, 0.4, 0, 1.0], conifer: [0.035, 0.20, 0.15, 1], sapling: [0.035, 0.30, 0.07, 1], snag: [0.045, 0.20, 0.36, 1] }
/** 每株只傳 4 個數：位置，加上「大小（整數部分）＋轉向（小數部分）」。矩陣在著色器裡組，上傳量是原本的四分之一 */
const foreground = `#if defined(YIELD) && YIELD == 2 && !defined(DEPTH)
varying float vCut;
#ifdef FERN
varying vec3 vFernRay;
#endif
#endif
`
const VERT = /* glsl */foreground + `attribute vec4 aI, aP, aN; uniform vec3 uFocus, uWind, uSunDir; uniform vec2 uFade; uniform vec4 uCut, uYd, uPush[4]; uniform float uGrove, uHide, uBend, uTime, uXZ;
#ifndef DEPTH
uniform vec3 uFogSun, uFogCol, uTint, uSunC, uAmb[6]; uniform vec4 uFogP, uGlow; varying vec3 vA, vD; varying vec4 vS, vFog;
#endif
#ifdef RECV
uniform mat4 directionalShadowMatrix[1]; uniform float uNB; varying vec3 vSh;
#endif
#ifdef BUMP
varying vec3 vN, vW; varying float vT;
#endif
varying vec2 vUv2;
void main() {
  vec3 b_ = aI.xyz; float s_ = floor(aI.w) / 256.0, ya = fract(aI.w) * 6.2831853, cy = cos(ya), sy = sin(ya), aw = aP.w; vec3 wp = aP.xyz * s_; wp.xz = vec2(cy * wp.x + sy * wp.z, cy * wp.z - sy * wp.x) * uXZ; vUv2 = uv;
#if defined(YIELD) && YIELD == 2
  // 用株心決定疏密。深度與顏色共用同一形狀，風吹或切換細節時不換色。
  float grove = 0.0;
  if (uGrove > 0.0 && uYd.w < 1.4) {
    grove = sin(dot(b_.xz,vec2(.35,.18))) * .26 + sin(dot(b_.xz,vec2(-.19,.53))) * .22;
    float clump = smoothstep(-.36,.32,grove + (fract(aI.w)-.5)*.58);
    wp *= mix(.18,1.22,clump);
    if (uGrove > 1.5) wp.y *= .52;
  }
#elif defined(YIELD) && YIELD == 1
  if (uGrove > 0.0 && !LEAF && uYd.z < .3) {
    // 重新展開樹皮，原先一整棵樹只用了不到三分之一張。底圈向外延伸成根。
    if (aP.y < 0.0) {
      wp.y = -.033*s_;
      wp.xz *= 1.53 + .72*sin(uv.x*31.416+1.0);
    }
    vUv2 = vec2(uv.x*2.0 + .039*sin(aP.y*49.0+ya+uv.x*12.566),wp.y*.31+ya);
  }
#endif
#if defined(YIELD) && !defined(DEPTH)
  /* 擋在鏡頭和主角之間的整株一起讓開 */
  { vec3 a = uCut.xyz - cameraPosition; vec2 q = b_.xz - cameraPosition.xz; float L = max(length(a.xz), 0.01), t = dot(q, a.xz) / (L * L), tc = clamp(t, 0.0, 1.0), sy = cameraPosition.y + a.y * tc; vec2 pv = q - a.xz * tc; float pr = length(pv), hb = (sy - b_.y) / s_;
    float rr = s_ * mix(uYd.x, uYd.y, smoothstep(uYd.z * 0.6, uYd.z * 1.25 + 0.001, hb)); float yd = smoothstep(rr + uCut.w * 1.15, rr * 0.62 + uCut.w * 0.5, pr);
    #if YIELD == 1
      // 躲藏時，連貼著視線兩側的樹幹也要避開低鏡頭。
      if (uHide > 0.0 && pr < rr + uCut.w + uHide && t < 1.0 && hb <= uYd.w) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return;
      }
      yd *= smoothstep(1.0 + rr * 0.6 / L, 1.0 + rr * 0.2 / L, t) * step(hb, uYd.w); /* 整棵等比例縮：半途看起來是小樹苗，不會收成一根細柱；再小就整棵不畫 */ yd = smoothstep(0.32, 0.72, yd); if (yd > 0.8) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } wp *= 1.0 - yd;
    #else
      // 以葉尖到視線的距離淡出前景，躲藏時仍保留兩側的掩體。
      vec3 ray = b_ + wp - cameraPosition;
      float f = clamp(dot(ray,a)/max(dot(a,a),0.001),0.0,1.0);
      float fade = (1.0-smoothstep(0.54,1.24,length(ray-a*f)/max(uCut.w,0.01))) * (1.0-smoothstep(0.86,1.0,f));
      vCut = fade;
      yd *= smoothstep(1.0 + rr * 0.55 / L, 1.0 - 0.1 * rr / L, t) * smoothstep(0.0, uCut.w * 0.5, s_ * uYd.w - (sy - b_.y) + uCut.w * 0.6) * (1.0 - uHide); float hw = max(wp.y, 0.0); vec2 n = pr > 0.02 ? pv / pr : normalize(vec2(-a.z, a.x)); wp.y *= 1.0 - 0.86 * yd; wp.xz += n * yd * (hw * 0.75 + rr * 0.25);
    #endif
  }
#endif
  vec3 W = b_ + wp;
  float ph = dot(b_.xz, vec2(0.11, 0.07)); float gust = sin(uTime * 0.9 + ph) * 0.6 + sin(uTime * 2.3 + ph * 3.1 + W.y * 0.6) * 0.4; vec3 off = vec3(uWind.x, 0.0, uWind.y) * gust * uWind.z * aw * min(s_ * 0.22, 0.5); off.y -= abs(gust) * aw * uWind.z * 0.05 * s_;
#ifdef PUSH
  for (int i = 0; i < 4; i++) { vec3 dv = W - uPush[i].xyz; float r = uPush[i].w, d = length(dv.xz); float k = clamp(1.0 - d / r, 0.0, 1.0) * smoothstep(r * 2.2, r * 0.6, W.y - uPush[i].y); k *= smoothstep(0.0, 0.25, aw) * step(s_ * uBend, r * 4.5); off.xz += dv.xz / max(d, 0.02) * k * r * 0.75; off.y -= k * min(wp.y, r) * 0.7; }
#endif
  W = b_ + (wp + off) * (1.0 - smoothstep(uFade.x, uFade.y, distance(b_.xz, uFocus.xz))); gl_Position = projectionMatrix * viewMatrix * vec4(W, 1.0);
#ifndef DEPTH
#ifdef FERN
  vFernRay = W - cameraPosition;
#endif
  /* 光照、逆光透亮、霧都在頂點算好；像素只剩一次取色、一次陰影 */
  vec3 N = vec3(cy * aN.x + sy * aN.z, aN.y, cy * aN.z - sy * aN.x); float tn = fract(sin(dot(b_.xz, vec2(12.9, 78.2))) * 437.5);
  vec3 T = uTint * (aN.w * 1.1); T *= LEAF ? mix(vec3(0.74, 0.82, 0.72), vec3(1.08, 1.0, 0.80), tn) : vec3(1.0);
#if defined(YIELD) && YIELD == 2
  if (uGrove > 0.0 && LEAF) {
    float dry = smoothstep(.52,.91,tn - grove*.7);
    T *= mix(vec3(.64,.69,.73),vec3(1.64,.39,.19),dry);
    T *= .62 + .48*smoothstep(.04,.72,aP.y) + .22*grove;
  }
#endif
  vec3 fv = W - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-4); float mu = max(dot(fdir, uSunDir), 0.0);
  vD = T * uSunC * (max(dot(N, uSunDir), 0.0) * 0.34); vec3 n2 = N * N; vec3 am = n2.x * uAmb[N.x > 0.0 ? 0 : 1] + n2.y * uAmb[N.y > 0.0 ? 2 : 3] + n2.z * uAmb[N.z > 0.0 ? 4 : 5];
  vA = T * am;
  /* 太陽在葉子後方時的低角度反光（粗糙度 0.9 的 GGX），少了它逆光會變得又暗又豔 */
  float nl = max(dot(N, uSunDir), 0.0), nv = max(abs(dot(N, fdir)), 0.02), vh = max(dot(-fdir, normalize(uSunDir - fdir)), 0.0), nh = max(dot(N, normalize(uSunDir - fdir)), 0.0), dd = nh * nh * -0.344 + 1.0;
  vS = vec4(am * (0.022 + 0.10 * pow(1.0 - nv, 4.0)), nl * (0.656 / (3.1416 * dd * dd)) * 0.5 / max(nl * sqrt(nv * nv * 0.344 + 0.656) + nv * sqrt(nl * nl * 0.344 + 0.656), 1e-3) * (0.04 + 0.96 * exp2((-5.55473 * vh - 6.98316) * vh)));
  if (LEAF) { vA += T * vec3(1.15, 1.2, 0.55) * uFogSun * (mu * mu * mu * BACK + 0.05);
    if (uGlow.w > 0.0) { float gd = smoothstep(uGlow.z, uGlow.z * 0.45, distance(W.xz, uGlow.xy)) * uGlow.w * (0.62 + 0.38 * sin(uTime * 4.2)); vA += T * vec3(2.2, 2.4, 0.9) * gd; vS.rgb += vec3(0.10, 0.12, 0.02) * gd; } }
  { float b = uFogP.y, h0 = max(cameraPosition.y - uFogP.z, -20.0), dy = fv.y, k = abs(dy * b) < 1e-3 ? 1.0 : (1.0 - exp(-dy * b)) / (dy * b), m2 = mu * mu, sg = m2 * m2 * m2; vFog = vec4(mix(uFogCol, uFogSun, sg * 0.85), clamp(uFogP.w * (1.0 - exp(-uFogP.x * fd * exp(-h0 * b) * k)), 0.0, 1.0)); }
#endif
#ifdef RECV
  vSh = (directionalShadowMatrix[0] * vec4(W + N * uNB, 1.0)).xyz;
#endif
#ifdef BUMP
  vN = N; vW = W; vT = aN.w * 1.1;
  if (uGrove > 0.0 && uYd.z < .3) vT *= (.48 + .47*smoothstep(0.0,.09,aP.y)) * (.82+.27*tn);
#endif
}`
const FRAG = /* glsl */foreground + `uniform sampler2D map; uniform vec3 uSunC; varying vec2 vUv2;
#ifdef DEPTH
void main() { if (LEAF && texture2D(map, vUv2).a < 0.40) discard; gl_FragColor = vec4(1.0); }
#else
varying vec3 vA, vD; varying vec4 vS, vFog;
#ifdef RECV
uniform highp sampler2DShadow directionalShadowMap[1]; varying vec3 vSh; uniform float uSB;
#endif
#ifdef BUMP
uniform sampler2D nrm; uniform vec3 uSunDir, uAmb[6]; varying vec3 vN, vW; varying float vT;
#endif
void main() { vec4 t = texture2D(map, vUv2); if (LEAF && t.a < 0.42) discard; float sh = 1.0;
#if defined(YIELD) && YIELD == 2
#ifdef FERN
  // 用風吹、推開後的葉片位置判定，根在圈外的長葉也不會穿進鏡頭。
  if (dot(vFernRay, vFernRay) < 2.5 * 2.5) discard;
#endif
  if (vCut > 0.0 && fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))) < vCut) discard;
#endif
#ifdef RECV
  if (vSh.x > 0.0 && vSh.x < 1.0 && vSh.y > 0.0 && vSh.y < 1.0 && vSh.z < 1.0) sh = texture(directionalShadowMap[0], vec3(vSh.xy, vSh.z + uSB));
#endif
#ifdef BUMP
  /* 近處的樹幹：樹皮的凹凸逐像素算 */
  vec3 N = normalize(vN), q0 = dFdx(vW), q1 = dFdy(vW); vec2 s0 = dFdx(vUv2), s1 = dFdy(vUv2); vec3 q1p = cross(q1, N), q0p = cross(N, q0), Tg = q1p * s0.x + q0p * s1.x, Bg = q1p * s0.y + q0p * s1.y; float det = max(dot(Tg, Tg), dot(Bg, Bg)), sc = det == 0.0 ? 0.0 : inversesqrt(det); vec3 mn = texture2D(nrm, vUv2).xyz * 2.0 - 1.0; N = normalize(Tg * (mn.x * sc) + Bg * (mn.y * sc) + N * max(mn.z, 0.2));
  vec3 n2 = N * N, am = n2.x * uAmb[N.x > 0.0 ? 0 : 1] + n2.y * uAmb[N.y > 0.0 ? 2 : 3] + n2.z * uAmb[N.z > 0.0 ? 4 : 5]; vec3 c = t.rgb * vT * (am + uSunC * (max(dot(N, uSunDir), 0.0) * 0.34 * sh)) + vS.rgb + uSunC * (vS.w * sh);
#else
  vec3 c = t.rgb * (vA + vD * sh) + vS.rgb + uSunC * (vS.w * sh);
#endif
  gl_FragColor = vec4(mix(c, vFog.rgb, vFog.a), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
#endif`
/** 鏡頭到主角之間鏤空：抖動剔除 */
const CUT = (w: string) => /* glsl */`{ vec3 a = uCut.xyz - cameraPosition, q = vFogW - cameraPosition; float L = length(a), cw = uCut.w * ${w}; float t = dot(q, a) / (L * L); float pr = length(q - a * clamp(t, 0.0, 1.0)); float k = smoothstep(0.96, 0.84, t) * smoothstep(cw * 1.22, cw * 1.0, pr); float nr = smoothstep(cw * 0.95, cw * 0.75, length(q)); k = max(k, nr);
    /* 身形外緣：把視線延伸到主角的深度，離頭到尾那條線夠近的葉子都讓開，頭和尾巴才不會被葉片切成一條條 */ if (uBody.w > 0.0 && t > 0.02) { float bb = dot(uBody.xyz, uBody.xyz), ab = dot(uBody.xyz, a) / (L * L), lim = 1.0, s = 0.0; vec3 e; for (int i = 0; i < 2; i++) { e = q * (lim / max(t, 0.02)) - a; s = clamp(dot(e, uBody.xyz) / bb, -1.0, 1.0); lim = max(0.1, 1.0 + s * ab); } e = q * (lim / max(t, 0.02)) - a; k = max(k, smoothstep(lim, lim * 0.93, t) * smoothstep(uBody.w * 1.25, uBody.w, length(e - uBody.xyz * s))); }
    if (k > 0.0) { vec2 g = floor(gl_FragCoord.xy); float th = fract(52.9829189 * fract(dot(g, vec2(0.06711056, 0.00583715)))); if (k * 1.02 > th) discard; } }`
/** 給倒木用：主角鑽進去時看得到裡面 */
export const cutHook = { uniforms: { uCut, uBody }, fragPars: 'uniform vec4 uCut, uBody;', frag: [['#include <map_fragment>', `${CUT('2.6')}\n#include <map_fragment>`]] as [string, string][] }
const segD = (x: number, z: number, a: readonly number[], b: readonly number[]) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) }
type PM = { map: THREE.Texture; nrm?: THREE.Texture; fade: { value: THREE.Vector2 }; bend: number; kind: string; mat: 'leaf' | 'bark' | 'imp'; lod: number; recv: boolean }
/** 陰影查表用的偏移，跟著每關的陰影範圍改 */
export const uShadow = { uNB: { value: 0.05 }, uSB: { value: -0.0004 } }
function plantMat(o: PM) {
  const tall = o.kind === 'conifer' || o.kind === 'sapling' || o.kind === 'snag', imp = o.mat === 'imp', yv = imp ? null : YIELD[o.kind] ?? YIELD.fern, leaf = o.mat !== 'bark', bump = o.mat === 'bark' && !!o.nrm && o.lod === 0 && o.kind !== 'cycad'
  const defines: Record<string, unknown> = { LEAF: String(leaf), BACK: imp ? '0.10' : '0.42' }; if (yv) defines.YIELD = tall ? 1 : 2; if (!imp && !(o.kind === 'fern' && o.lod > 1)) defines.PUSH = 1
  if (o.kind === 'fern' && defines.YIELD === 2) defines.FERN = 1
  const own = { map: { value: o.map }, uFade: o.fade, uYd: { value: new THREE.Vector4(...(yv ?? [0, 0, 0, 0])) }, uBend: { value: o.bend }, uXZ: { value: o.kind === 'fern' && o.lod > 1 ? 1.25 : 1 } }
  const all = { uGrove: G.uGrove, uFocus, uCut, uHide, uTint, uWind: G.uWind, uSunDir: G.uSunDir, uTime: G.uTime, uPush: G.uPush, uFogSun: G.uFogSun, uFogCol: G.uFogCol, uFogP: G.uFogP, uGlow: G.uGlow, uSunC: G.uSunC, uAmb: G.uAmb, ...uShadow }
  const m = new THREE.ShaderMaterial({ defines: { ...defines, ...(o.recv ? { RECV: 1 } : {}), ...(bump ? { BUMP: 1 } : {}) }, uniforms: o.recv ? THREE.UniformsUtils.clone(THREE.UniformsLib.lights) : {}, vertexShader: VERT, fragmentShader: FRAG, side: leaf ? THREE.DoubleSide : THREE.FrontSide, lights: o.recv }); Object.assign(m.uniforms, own, all, bump ? { nrm: { value: o.nrm } } : {})
  const dm = new THREE.ShaderMaterial({ defines: { ...defines, DEPTH: 1 }, uniforms: { ...own, ...all }, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide }); return { m, dm }
}
// ---- 幾何
const R = rng(99), rr = (a: number, b: number) => a + (b - a) * R()
function fern(n: number, seg: number, fold: number) { const g = new GB(); for (let i = 0; i < n; i++) { const a = (i / n) * TAU + rr(-0.25, 0.25), inner = i % 3 === 0; g.frond('fern', [Math.sin(a) * 0.03, 0, Math.cos(a) * 0.03], a, inner ? rr(1.15, 1.35) : rr(0.75, 1.1), rr(0.9, 1.12), 0.34 * (n < 8 ? 1.35 : 1), inner ? rr(1.0, 1.4) : rr(1.1, 1.7), seg, fold, 0.32) } return g }
function cycad(n: number, seg: number, h: number) { const g = new GB(); for (let i = 0; i < n; i++) { const a = i * 2.39996 + rr(-0.1, 0.1), t = i / n; g.frond('cycad', [Math.sin(a) * 0.09, h, Math.cos(a) * 0.09], a, lerp(1.35, 0.15, t), rr(1.15, 1.35), 0.36 * (n < 12 ? 1.5 : 1), lerp(0.7, 1.15, t), seg, n < 12 ? 0 : 0.35, 0.4, 1, 0.5) } return g }
/** 針葉樹：枝條沿樹幹螺旋生長（不分層，才不會像一疊盤子） */
function conifer(H_: number, n: number, base: number, seg: number, wide = 1) { const g = new GB(); for (let i = 0; i < n; i++) { const t = Math.pow((i + rr(0, 0.9)) / n, 1.15), y = lerp(base, 0.955, t) * H_, L = lerp(0.225, 0.045, Math.pow(t, 0.8)) * H_ * wide * (0.55 + 0.45 * Math.min(1, t * 7 + 0.3)) * rr(0.72, 1.18), a = i * 2.39996 + rr(-0.4, 0.4); const el = lerp(0.12, 0.95, t) + rr(-0.2, 0.2), dr = lerp(0.75, 0.25, t) + rr(-0.1, 0.25), ro = rr(-0.55, 0.55); g.frond('conifer', [0, y, 0], a, el, L, L * rr(0.85, 1.05), dr, seg, seg > 1 ? 0.3 : 0, 0.5, 1.05, 0.35, ro); /* 近處每枝再補一片轉了角度的小枝，側看才有厚度 */ if (seg > 1) g.frond('conifer', [0, y - L * 0.02, 0], a + rr(-0.18, 0.18), el - 0.16, L * rr(0.72, 0.9), L * 0.62, dr * 1.25, seg, 0, 0.34, 0.86, 0.4, ro + (i % 2 ? 1.15 : -1.15)) } g.cross('conifer', 2, 0.075 * H_, 0.10 * H_, 0.915 * H_, 0.95, 0.3); return g }
function trunk(H_: number, r: number, nu: number, ns: number, flare: number) { const g = new GB(), p: number[][] = []; for (let k = 0; k <= ns; k++) { const t = Math.pow(k / ns, 1.5); p.push([Math.sin(t * 5) * 0.004 * H_, t * H_ * 0.97 - (k ? 0 : 0.6), Math.cos(t * 4) * 0.004 * H_, r * (1 - t * 0.93) * (1 + flare * 0.55 * Math.exp(-t * 26)), flare * Math.exp(-t * 22)]) } g.tube(p, nu, 0.28, Math.max(1, Math.round(r * 3))); return g }
/** 焦黑的枯木：斷頂的樹幹加幾根禿枝 */
function snag(nu: number, nb: number) { const g = new GB(), p: number[][] = []; for (let k = 0; k <= 5; k++) { const t = k / 5; p.push([Math.sin(t * 4) * 0.018, t * 0.92 - (k ? 0 : 0.05), Math.cos(t * 3) * 0.015, 0.030 * (1 - t * 0.72) * (1 + 0.5 * Math.exp(-t * 20)), Math.exp(-t * 18) * 0.7]) } g.tube(p, nu, 6, 1); for (let i = 0; i < nb; i++) { const t = 0.34 + 0.56 * (i / nb), a = i * 2.4 + 0.7, L = 0.26 * (1 - t * 0.62) * (0.7 + 0.5 * ((i * 7) % 5) / 5), s = Math.sin(a), c = Math.cos(a), q: number[][] = []; for (let k = 0; k <= 3; k++) { const u = k / 3; q.push([s * L * u + Math.sin(t * 4) * 0.018, t * 0.92 + L * (0.30 * u + 0.42 * u * u), c * L * u, 0.010 * (1 - u * 0.85) * (1.25 - t)]) } g.tube(q, 4, 6, 1) } g.c = g.c.map(() => 0.20); return g }
function shrub(n: number, one = false) { const g = new GB(); for (let i = 0; i < n; i++) { const a = i * 2.4, t = i / n; if (one) g.cross('broad', 1, 0.6, 1, 0, 0.4, 0.5, a); else g.frond('broad', [Math.sin(a) * 0.08 * t, 0, Math.cos(a) * 0.08 * t], a, lerp(1.4, 0.65, t), rr(0.75, 1.1), 0.34, rr(0.4, 0.9), 2, 0.2, 0.4, 1, 0.7) } return g }
function horse(n: number) { const g = new GB(); for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.28 * Math.sqrt(i / n); g.cross('horse', 1, 0.42, rr(0.75, 1.1), 0, 0.5, 0.35, a, r) } return g }
function tuft(n: number) { const g = new GB(); g.cross('tuft', n, 0.5, 0.62, 0, 0.45, 0.6); return g }
/** 遠樹：三片交叉面，貼上由近樹烘出來的整棵影像；外框照樹形收，天空那一側不畫空白 */
function impostor(leaf: GB, w = 0.62) { const e = Array(17).fill(6), at = [0, 0.14, 0.42, 1], g = new GB(); for (let i = 0; i < leaf.p.length; i += 3) { const y = leaf.p[i + 1] * 16, x = Math.min(100, Math.abs(leaf.p[i]) / 0.31 * 100 + 4); for (const k of [Math.floor(y), Math.ceil(y)]) if (k >= 0 && k < 17) e[k] = Math.max(e[k], x) } const wd = hull(e, at)
  for (let k = 0; k < 3; k++) { const a = (k * Math.PI) / 3 + 0.2, s = Math.sin(a) * w / 2, c = Math.cos(a) * w / 2; let p: number[] = []; at.forEach((t, i) => { const m = lerp(1, 0.8, t), r = wd[i], q = [-1, 1].map((d) => g.v(d * c * r, t, -d * s * r, d * c * m, lerp(0.55, 1.1, t), -d * s * m, 0.5 + d * r / 2, t, lerp(0.36, 0.80, t), 0.12 * t)); if (i) g.i.push(p[0], p[1], q[1], p[0], q[1], q[0]); p = q }) } return g }
function bakeTree(r: THREE.WebGLRenderer, leaf: THREE.BufferGeometry, bark: THREE.BufferGeometry, atlas: THREE.Texture, barkC: THREE.Texture) {
  const rt = new THREE.WebGLRenderTarget(384, 640, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.SRGBColorSpace, samples: 4 }), sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-0.31, 0.31, 1, 0, -2, 2); cam.position.z = 1
  sc.add(new THREE.Mesh(leaf, new THREE.MeshBasicMaterial({ map: atlas, alphaTest: 0.4, vertexColors: true, side: THREE.DoubleSide, toneMapped: false })), new THREE.Mesh(bark, new THREE.MeshBasicMaterial({ map: barkC, toneMapped: false }))); sc.traverse((o) => { o.frustumCulled = false })
  rt.texture.anisotropy = 4; return { t: rt.texture, draw: () => { const c = r.getClearColor(new THREE.Color()).clone(), a = r.getClearAlpha(), o = r.getRenderTarget(); r.setClearColor(new THREE.Color(0.03, 0.055, 0.02), 0); r.setRenderTarget(rt); r.clear(); r.render(sc, cam); r.setRenderTarget(o); r.setClearColor(c, a) } }
}
type Lod = { g: GB; r: number; cast?: boolean; mat: 'leaf' | 'bark' | 'imp' }
type Kind = { name: string; cell: number; lods: Lod[][]; bend: number; max: number; x: Float32Array; z: Float32Array; y: Float32Array; s: Float32Array; a: Float32Array; n: number; start: Int32Array; dim: number; alive: Uint8Array; meshes: { m: THREE.Mesh; g: THREE.InstancedBufferGeometry }[][]; inst: THREE.InstancedBufferAttribute[]; fade: { value: THREE.Vector2 }[]; /** 由近到遠的格子順序：先畫近的，被擋住的像素就不用算 */ ring: Int8Array; rs: number[]; cnt: number[] }
export type Tree = { kind: Kind; i: number; x: number; z: number; y: number; r: number; s: number; big: boolean }
/** 哪裡該長什麼 */
const CLEAR = [[LM.meadow, 78], [LM.arena, 62], [LM.ankyFlat, 44], [LM.nest, 13], [LM.mother, 20], [LM.eggs, 9]] as [readonly number[], number][]
export function forest(x: number, z: number) { const c = fbm2(x * 0.011 + 20, z * 0.011 - 6, 4), e = Math.hypot(x, z); let f = smooth(-0.18, 0.22, c) + smooth(190, 260, e) * 0.8; for (const [p, r] of CLEAR) f *= smooth(r * 0.6, r * 1.15, Math.hypot(x - p[0], z - p[1])); return clamp(f) }
/** 南方的河谷：河裡不長樹，南原是開闊的草地，只在邊上留林子 */
function southCut(name: string, x: number, z: number) { const h = ground(x, z); if (h < (name === 'horse' ? -0.45 : 0.75)) return true; if (!inSouth(x, z)) return false; const e = Math.max(smooth(62, 104, Math.abs(x)), smooth(292, 304, z), 1 - smooth(158, 176, z)), q = ((x * 5.7 + z * 9.1) % 1 + 1) % 1; return name === 'conifer' ? q > e * 0.8 : name === 'sapling' ? q > 0.15 + e * 0.6 : name === 'shrub' || name === 'cycad' ? q > 0.35 + e * 0.5 : false }
/** 以自己為中心、由近到遠的格子位移 */
function ringOf(r: number) { const o: [number, number][] = []; r = Math.min(r, 120); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= (r + 1) * (r + 1)) o.push([i, j]); o.sort((a, b) => a[0] * a[0] + a[1] * a[1] - b[0] * b[0] - b[1] * b[1]); return new Int8Array(o.flat()) }
const COVER = [['fern', 0.85], ['shrub', 0.7], ['cycad', 0.8], ['horse', 0.5]] as const
/** 位置與大小壓成 0..65535：約一公分 */
const SK = 1900, qX = (v: number) => clamp(Math.round((v + HALF) / (HALF * 2) * 65535), 0, 65535), unX = (q: number) => q / 65535 * (HALF * 2) - HALF, qS = (s: number) => Math.round(s * SK)
const nap = () => new Promise<void>((r) => setTimeout(r))
export class Plants {
  private all: Kind[] = []
  group = new THREE.Group(); kinds: Record<string, Kind> = {}; trees: Tree[] = []; private tg = new Map<number, Tree[]>(); q = 1; private last = new THREE.Vector3(1e9, 0, 0); private lastA = 9; private lastR = 0; view = 1; private falling: { g: THREE.Group; t: number; ax: THREE.Vector3; v: number; a: number; s: number }[] = []; private fg: Record<string, [THREE.BufferGeometry, THREE.BufferGeometry]> = {}; private fm!: { leaf: THREE.Material; bark: THREE.Material }; /** 倒下的樹幹自己的陰影材質：共用的那一份會依畫的順序臨時多編一個版本 */ private fd = new THREE.MeshDepthMaterial()
  onFall?: (x: number, z: number, big: number) => void
  constructor(private atlas: THREE.Texture, private barkC: THREE.Texture, private barkN: THREE.Texture, private r: THREE.WebGLRenderer) { for (const t of [barkC, barkN]) t.wrapS = t.wrapT = THREE.RepeatWrapping }
  private imp: Record<string, THREE.Texture> = {}
  private baking: (() => void)[] = []; /** 貼圖到齊以後：把遠樹的整棵影像烘出來 */ bake() { for (const f of this.baking) f() }
  /** 分段算，每種植物之間讓一下路：下載好的檔案才有機會同時送去轉檔 */
  async refreshTrees() {
    for (const draw of this.baking) { await new Promise(requestAnimationFrame); draw() }
    this.baking = []
  }
  async build(dens: number) {
    /* 事先算好的位置（tools/bake.mjs）：每種先記株數，再排 x、z、大小、角度，都壓成兩個位元組；後面是蕨叢中心 */
    const B = await readBaked(`world/plants${dens < 1 ? 0 : 1}.bin`), D = B && B.byteLength % 2 === 0 ? new Uint16Array(B) : null; let at0 = 9 * 2, kd = 0; const take = (n: number) => D!.subarray(at0, at0 += n)
    let extra = 0, cut = 0; const r2 = rng(77), r = rng(4242), put = (name: string, cell: number, bend: number, lods: Lod[][], gen: (add: (x: number, z: number, s: number) => void) => void) => {
      // 依格子做計數排序：順序和一般排序一樣，但不必替幾萬株各配一個小陣列
      const px: number[] = [], pz: number[] = [], ps: number[] = [], pk: number[] = [], dim = Math.ceil((HALF * 2) / cell), start = new Int32Array(dim * dim + 1), key = (x: number, z: number) => Math.floor((z + HALF) / cell) * dim + Math.floor((x + HALF) / cell)
      cut = 0; if (!D) gen((x, z, s) => {  /* 火山灰原只留焦木；抽掉的株數記下來，後面的亂數才不會錯位 */ if (name !== 'snag' && x < -40) { const q = ashy(x, z); if (q > 0.22 + ((x * 5.3 + z * 8.7) % 1 + 1) % 1 * 0.5) { cut++; return } } if (z > 156 && southCut(name, x, z)) { cut++; return } if (Math.abs(x) < HALF - 3 && Math.abs(z) < HALF - 3 && !(beach(x, z) > 0.3 + ((x * 7.3 + z * 3.1) % 1 + 1) % 1 * 0.4) && !(x > 150 && ground(x, z) < 0.35)) { /* 該不該長用原來的座標判斷，存的才是壓過的 */ x = unX(qX(x)); z = unX(qX(z)); const k = key(x, z); px.push(x); pz.push(z); ps.push(qS(s) / SK); pk.push(k); start[k + 1]++ } }); const n = D ? D[kd * 2] + D[kd * 2 + 1] * 65536 : px.length; kd++
      const k: Kind = { name, cell, lods, bend, max: 0, n, dim, x: new Float32Array(n), z: new Float32Array(n), y: new Float32Array(n), s: new Float32Array(n), a: new Float32Array(n), start, alive: new Uint8Array(n).fill(1), meshes: [], inst: [], fade: [], ring: ringOf(Math.min(dim, Math.ceil(lods[lods.length - 1][0].r * 1.5 / cell) + 2)), rs: lods.map(() => 0), cnt: lods.map(() => 0) }
      if (D) { const X = take(n), Z = take(n), S = take(n), A = take(n); for (let i = 0; i < n; i++) { const x = k.x[i] = unX(X[i]), z = k.z[i] = unX(Z[i]); k.s[i] = S[i] / SK; k.a[i] = A[i] / 65536 * TAU; k.y[i] = ground(x, z); start[key(x, z) + 1]++ } }
      for (let i = 0; i < dim * dim; i++) start[i + 1] += start[i]
      if (!D) { const at = start.slice(); for (let i = 0; i < n; i++) { const j = at[pk[i]]++; k.x[j] = px[i]; k.z[j] = pz[i]; k.y[j] = ground(px[i], pz[i]); k.s[j] = ps[i] } for (let i = 0; i < n; i++) k.a[i] = Math.floor((i < n - extra ? r() : r2()) * 65536) / 65536 * TAU; if (name !== 'grass' && name !== 'snag') for (let i = 0; i < cut; i++) r(); extra = 0 }
      const caps = name === 'fern' ? [420, 900, 3600] : name === 'cover' || name === 'grass' ? [1500] : name === 'conifer' ? [90, 160, 1400] : name === 'sapling' ? [120, 700] : [260, 500, 900]
      if (lods.some((l) => l[0].mat === 'imp')) { const b = bakeTree(this.r, lods[0][0].g.build(), lods[0][1].g.build(), this.atlas, this.barkC); this.imp[name] = b.t; this.baking.push(b.draw) }
      lods.forEach((parts, li) => { const fade = { value: new THREE.Vector2(1e6, 1e6 + 1) }, at = new THREE.InstancedBufferAttribute(new Float32Array((Math.min(n, caps[li] ?? 800) || 1) * 4), 4); at.setUsage(THREE.DynamicDrawUsage); k.fade.push(fade); k.inst.push(at)
        k.meshes.push(parts.map((p) => { const recv = p.mat !== 'imp' && !(li > 1) && !(li === 1 && name !== 'fern'), { m, dm } = plantMat({ map: p.mat === 'bark' ? this.barkC : p.mat === 'imp' ? this.imp[name] : this.atlas, nrm: this.barkN, fade, bend, kind: name, mat: p.mat, lod: li, recv }), q = p.g.pack(), g = new THREE.InstancedBufferGeometry(); g.setAttribute('aP', q.aP); g.setAttribute('aN', q.aN); g.setAttribute('uv', p.mat === 'bark' ? p.g.packUv() : q.uv); g.setAttribute('aI', at); g.setIndex(q.index); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); g.instanceCount = 0
          const me = new THREE.Mesh(g, m); me.name = name + li + p.mat[0]; me.customDepthMaterial = dm; me.castShadow = !!p.cast; me.receiveShadow = recv; me.frustumCulled = false; me.matrixAutoUpdate = false; /* 先畫近的植物，再畫地面，最後才是遠樹：地面大半被葉子蓋住，就不必算 */ me.renderOrder = p.mat === 'imp' ? 0.5 : -3 + li * 0.5 + (p.mat === 'leaf' ? 0.1 : 0); this.group.add(me); return { m: me, g } })) })
      this.kinds[name] = k; return k }
    const scatter = (step: number, f: (x: number, z: number, add: (s: number) => void) => void) => (add: (x: number, z: number, s: number) => void) => { for (let z = -HALF; z < HALF; z += step) for (let x = -HALF; x < HALF; x += step) { const px = x + r() * step, pz = z + r() * step; f(px, pz, (s) => add(px, pz, s)) } }
    const leaf = (g: GB, rad: number, cast = false): Lod => ({ g, r: rad, cast, mat: 'leaf' }), bark = (g: GB, rad: number, cast = false): Lod => ({ g, r: rad, cast, mat: 'bark' })
    const imp = (leaf: GB, rad: number, w = 0.62): Lod => ({ g: impostor(leaf, w), r: rad, mat: 'imp' })
    const dry = (x: number, z: number, m = 0.35) => ground0(x, z) > m, nestD = (x: number, z: number) => Math.hypot(x - LM.nest[0], z - LM.nest[1])
    const o1 = (x: number, z: number, p: readonly number[], q: number) => smooth(q * 0.55, q * 1.1, Math.hypot(x - p[0], z - p[1])), open = (x: number, z: number) => Math.min(1, o1(x, z, LM.meadow, 80), o1(x, z, LM.arena, 66), o1(x, z, LM.ankyFlat, 46))
    /* 幼龍走的路兩旁再補一排貼身的蕨，低鏡頭才不會只看到空地。用自己的亂數，森林其他植物的位置不受影響 */
    const trail = (gen: (add: (x: number, z: number, s: number) => void) => void) => (add: (x: number, z: number, s: number) => void) => { gen(add); for (const [p, q] of [[LM.nest, LM.eggs], [LM.eggs, LM.mother]]) { const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz); for (let t = 2; t < L - 2; t += 0.8) for (const sd of [-1, 1]) { const o = sd * (0.85 + r2() * r2() * 2.6), u = t + (r2() - 0.5) * 0.8, x = p[0] + (dx * u - dz * o) / L, z = p[1] + (dz * u + dx * o) / L, sz = lerp(0.42, 1.0, r2()), go = r2() < 0.78; if (!go || ground0(x, z) < 0.3 || nestD(x, z) < 2.6 || Math.hypot(x - LM.eggs[0], z - LM.eggs[1]) < 2.8) continue; add(x, z, sz); extra++ } }
      for (let gz = -8; gz < 100; gz += 8.2) for (let gx = -96; gx < 98; gx += 8.2) { const x = gx + (r2() - 0.5) * 4.6, z = gz + (r2() - 0.5) * 4.6, d = Math.min(segD(x, z, LM.nest, LM.eggs), segD(x, z, LM.eggs, LM.mother)), sk = r2(); if (d > 34 || sk > 1.25 - d / 60 || ground0(x, z) < 0.45 || slope0(x, z) > 0.5 || nestD(x, z) < 7 || Math.hypot(x - LM.eggs[0], z - LM.eggs[1]) < 9 || Math.hypot(x - LM.mother[0], z - LM.mother[1]) < 7) continue; this.hides.push({ x, z }); for (let i = 0; i < 7; i++) { const a = i * 2.4 + r2(), q = i ? 0.42 + 0.34 * r2() : 0; add(x + Math.cos(a) * q, z + Math.sin(a) * q, lerp(0.72, 1.05, r2())); extra++ } } }
    await nap(); put('fern', 6, 1.0, [[leaf(fern(12, 4, 0.3), 9, true)], [leaf(fern(7, 2, 0), 26)], [leaf(fern(4, 1, 0), 110)]], trail(scatter(1.75 / Math.sqrt(dens), (x, z, add) => {
      const h = ground0(x, z); if (h < 0.3 || nestD(x, z) < 3.2 || Math.hypot(x - LM.eggs[0], z - LM.eggs[1]) < 3.4) return; const p = smooth(-0.12, 0.26, fbm2(x * 0.055, z * 0.055 + 33, 3)); const dp = Math.exp(-(((x - LM.fernDeep[0]) ** 2 + (z - LM.fernDeep[1]) ** 2) / 700)); /* 幼龍走的那條路：巢 → 蛋 → 媽媽，兩旁長得比牠高 */ const by = x < -100 || x > 102 || z < -4 || z > 100 ? 0 : Math.exp(-(segD(x, z, LM.nest, LM.eggs) ** 2) / 260) + Math.exp(-(segD(x, z, LM.eggs, LM.mother) ** 2) / 260); if (r() > ((p * 0.85 + dp * 0.6 + 0.05) * (0.12 + 0.88 * open(x, z))) + by * 0.34 || slope0(x, z) > 0.75) return; add(lerp(0.42 + Math.min(1, by) * 0.28, 1.25, Math.pow(r(), 1.3)) * (0.8 + p * 0.45)) })))
    await nap(); put('cover', 8, 0.5, [[leaf(tuft(2), 34)]], scatter(2.1 / Math.sqrt(dens), (x, z, add) => { if (!dry(x, z, 0.2) || nestD(x, z) < 2.4 || r() > smooth(-0.3, 0.3, noise2(x * 0.13, z * 0.13 + 5)) * (1.0 - 0.25 * open(x, z))) return; add(lerp(0.22, 0.62, r())) }))
    await nap(); put('cycad', 20, 1.4, [[leaf(cycad(26, 4, 0.55), 26, true), bark(trunk(0.62, 0.15, 8, 3, 0.2), 26, true)], [leaf(cycad(9, 2, 0.5), 170)]], scatter(11, (x, z, add) => { if (!dry(x, z, 0.8) || nestD(x, z) < 7 || r() > 0.42 * smooth(-0.2, 0.2, noise2(x * 0.02 + 8, z * 0.02)) * (0.3 + 0.7 * open(x, z))) return; add(lerp(1.0, 2.3, r())) }))
    await nap(); put('shrub', 16, 1.2, [[leaf(shrub(16), 24, true)], [leaf(shrub(5, true), 130)]], scatter(7, (x, z, add) => { if (!dry(x, z, 0.5) || nestD(x, z) < 6 || r() > 0.5 * smooth(-0.1, 0.3, noise2(x * 0.03, z * 0.03 + 60)) * (0.35 + 0.65 * open(x, z))) return; add(lerp(0.9, 2.6, r() * r())) }))
    await nap(); put('horse', 10, 1.0, [[leaf(horse(9), 26, true)], [leaf(horse(4), 90)]], scatter(1.9, (x, z, add) => { const h = ground0(x, z); if (h < -0.45 || h > 0.55 || r() > 0.62 * smooth(-0.05, 0.25, noise2(x * 0.06 + 5, z * 0.06))) return; add(lerp(0.7, 1.7, r())) }))
    const LMK = [LM.nest, LM.eggs, LM.mother]
    const c0 = conifer(1, 60, 0.2, 2); await nap(); put('conifer', 40, 6, [[leaf(c0, 48, true), bark(trunk(1, 0.024, 10, 8, 0.8), 48, true)], [leaf(conifer(1, 40, 0.2, 1, 1.1), 88), bark(trunk(1, 0.023, 5, 3, 0.3), 88)], [imp(c0, 900)]], scatter(8.6, (x, z, add) => { if (!dry(x, z, 1.1) || LMK.some((p) => Math.hypot(x - p[0], z - p[1]) < 9) || r() > forest(x, z) * 0.62 || slope0(x, z) > 1.3) return; add(lerp(17, 33, Math.pow(r(), 0.8))) }))
    const s0 = conifer(1, 34, 0.12, 2, 1.45); await nap(); put('sapling', 24, 3, [[leaf(s0, 34, true), bark(trunk(1, 0.022, 7, 4, 0.4), 34, true)], [imp(s0, 260, 0.78)]], scatter(9.5, (x, z, add) => { if (!dry(x, z, 0.9) || nestD(x, z) < 8 || r() > 0.10 + forest(x, z) * 0.36) return; add(lerp(3.2, 8.5, r())) }))
    /* 獵場的高草：追獵時從腳邊掠過，才感覺得到速度。自己的亂數，其他植物不變 */
    const r3 = rng(515); await nap(); put('grass', 8, 0.9, [[leaf(tuft(3), 44)]], (add) => { for (const [p, q, hi] of [[LM.meadow, 84, 3.0], [LM.arena, 70, 2.0], [LM.ankyFlat, 50, 2.0]] as const) for (let gz = -q; gz < q; gz += 1.2) for (let gx = -q; gx < q; gx += 1.2) { const x = p[0] + gx + r3() * 1.2, z = p[1] + gz + r3() * 1.2, e = Math.hypot(x - p[0], z - p[1]) / q, k = r3(), s = r3(); if (e > 1 || k > 0.05 + 0.85 * smooth(-0.10, 0.34, noise2(x * 0.085 + 11, z * 0.085)) * (1 - smooth(0.75, 1, e)) || !dry(x, z, 0.35) || slope0(x, z) > 0.7) continue; extra++; add(x, z, lerp(1.2, hi, s * s)) }
      /* 南原：一大片高草 */ for (let z = 236; z < 292; z += 1.25) for (let x = -96; x < 104; x += 1.25) { const px = x + r3() * 1.25, pz = z + r3() * 1.25, k = r3(), s = r3(); if (k > (0.10 + 0.95 * smooth(-0.16, 0.30, noise2(px * 0.07 + 3, pz * 0.07))) * (1 - smooth(82, 104, Math.abs(px))) || ground(px, pz) < 0.9) continue; extra++; add(px, pz, lerp(1.2, 3.2, s * s)) } })
    /* 燒過的枯木：只長在火山灰原 */
    const r4 = rng(616); await nap(); put('snag', 30, 4, [[bark(snag(9, 7), 60, true)], [bark(snag(5, 4), 130)], [bark(snag(3, 3), 420)]], (add) => { for (let z = -HALF; z < 90; z += 13) for (let x = -HALF; x < -40; x += 13) { const px = x + r4() * 13, pz = z + r4() * 13, k = r4(), s = r4(), q = ashy(px, pz), m = 1 - smooth(18, 46, Math.hypot(px - LM.arena[0], pz - LM.arena[1])); extra++; if (q < 0.45 || k > 0.62 - m * 0.44 || ground(px, pz) < 0.9 || ground(px, pz) > 60) { extra--; continue } add(px, pz, lerp(6, 15, s * s)) } })
    if (D) for (; at0 < D.length; at0 += 2) this.hides.push({ x: unX(D[at0]), z: unX(D[at0 + 1]) })
    for (const [n, br, big] of [['conifer', 0.026, true], ['sapling', 0.024, false], ['snag', 0.030, false]] as const) { const k = this.kinds[n]; for (let i = 0; i < k.n; i++) { const t: Tree = { kind: k, i, x: k.x[i], z: k.z[i], y: k.y[i], r: k.s[i] * br, s: k.s[i], big }; this.trees.push(t); const key = (Math.floor(t.z / 10) + 64) * 128 + Math.floor(t.x / 10) + 64; const l = this.tg.get(key); if (l) l.push(t); else this.tg.set(key, [t]) } }
    for (const n of ['conifer', 'sapling']) this.fg[n] = [this.kinds[n].lods[0][0].g.build(), this.kinds[n].lods[0][1].g.build()]; this.fg.snag = [new THREE.BufferGeometry(), this.kinds.snag.lods[0][0].g.build()]; this.all = Object.values(this.kinds)
    const lm = new THREE.MeshStandardMaterial({ map: this.atlas, alphaTest: 0.45, side: THREE.DoubleSide, vertexColors: true, roughness: 0.7 }), bm = new THREE.MeshStandardMaterial({ map: this.barkC, normalMap: this.barkN, roughness: 0.9, vertexColors: true }); this.fm = { leaf: fx(lm, { key: 'fl' }), bark: fx(bm, { key: 'fb' }) }
  }
  /** 給 tools/bake.mjs：把算好的位置排成一個檔 */
  pack() { const ks = Object.values(this.kinds), o: number[] = []; for (const k of ks) o.push(k.n % 65536, Math.floor(k.n / 65536)); for (const k of ks) { for (const v of k.x) o.push(qX(v)); for (const v of k.z) o.push(qX(v)); for (const v of k.s) o.push(qS(v)); for (const v of k.a) o.push(Math.round(v / TAU * 65536)) } for (const h of this.hides) o.push(qX(h.x), qX(h.z)); return new Uint16Array(o) }
  near(x: number, z: number, r: number, f: (t: Tree) => void) { const a = Math.floor((x - r) / 10), b = Math.floor((x + r) / 10), c = Math.floor((z - r) / 10), d = Math.floor((z + r) / 10); for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const l = this.tg.get((j + 64) * 128 + i + 64); if (l) for (const t of l) if (t.kind.alive[t.i]) f(t) } }
  clearPass(points: readonly (readonly number[])[]) {
    const hidden: Tree[] = []
    for (let i = 1; i < points.length; i++) {
      const [x,z] = points[i-1], dx = points[i][0]-x, dz = points[i][1]-z
      const d = Math.hypot(dx,dz)
      this.near(x+dx/2,z+dz/2,d/2+10,t => {
        const f = clamp(((t.x-x)*dx+(t.z-z)*dz)/(d*d))
        if (Math.hypot(t.x-x-dx*f,t.z-z-dz*f) > t.r + (i === points.length-1 ? 9 : 5.5)) return
        hidden.push(t); t.kind.alive[t.i] = 0
      })
    }
    this.last.x = 1e9
    return () => { for (const t of hidden) t.kind.alive[t.i] = 1; this.last.x = 1e9 }
  }
  /** 只暫藏角力路徑和側拍鏡頭之間的樹。離場不復活先前已折斷的樹。 */
  clearClash(x: number, z: number) {
    const hidden: Tree[] = []
    this.near(x + 8, z - 10, 24, t => {
      if (t.x < x - 3 || t.x > x + 23 || t.z < z - 32 || t.z > z + 10) return
      hidden.push(t); t.kind.alive[t.i] = 0
    })
    this.last.x = 1e9
    return () => { for (const t of hidden) t.kind.alive[t.i] = 1; this.last.x = 1e9 }
  }
  /** 幼龍活動範圍裡的高蕨叢中心：隨時都有一叢在附近可以躲 */
  hides: { x: number; z: number }[] = []
  /** 是否在蕨叢裡（0..1），幼龍躲藏用 */
  coverAt(x: number, z: number) { let c = 0; for (const [n, rad] of COVER) { const k = this.kinds[n], cx = Math.floor((x + HALF) / k.cell), cz = Math.floor((z + HALF) / k.cell); for (let j = cz - 1; j <= cz + 1; j++) for (let i = cx - 1; i <= cx + 1; i++) { if (i < 0 || j < 0 || i >= k.dim || j >= k.dim) continue; const q = j * k.dim + i; for (let t = k.start[q]; t < k.start[q + 1]; t++) { const s = k.s[t] * rad, d = Math.hypot(k.x[t] - x, k.z[t] - z); if (d < s) c += (1 - (d / s) * 0.5) * smooth(0.35, 0.8, k.s[t]) } } } return Math.min(1, c * 0.85) }
  break(t: Tree, dx: number, dz: number, speed: number) { if (!t.kind.alive[t.i]) return; t.kind.alive[t.i] = 0; this.last.x = 1e9; const g = new THREE.Group(), [l, b] = this.fg[t.kind.name], a = new THREE.Mesh(l, this.fm.leaf), c = new THREE.Mesh(b, this.fm.bark); c.customDepthMaterial = this.fd; a.castShadow = c.castShadow = true; a.frustumCulled = c.frustumCulled = false; g.add(a, c); g.position.set(t.x, t.y, t.z); g.scale.setScalar(t.s); const q = 1 / (Math.hypot(dx, dz) || 1); g.userData.r = t.kind.a[t.i]; this.group.add(g); this.falling.push({ g, t: 0, ax: new THREE.Vector3(dz * q, 0, -dx * q), v: 0.35 + speed * 0.12, a: 0, s: t.s }); if (this.falling.length > 5) { const o = this.falling.shift()!; o.g.removeFromParent() } }
  /** 預編譯用：目前沒畫到的細節層也各擺一棵，倒下的樹也放一次 */
  warm(x: number, y: number, z: number, box?: THREE.Group) { for (const k of this.all) k.meshes.forEach((ms, l) => { if (k.cnt[l]) return; const at = k.inst[l]; at.array.set([x, y, z, 128], 0); at.clearUpdateRanges(); at.needsUpdate = true; for (const { m, g } of ms) { g.instanceCount = 1; m.visible = true } }); this.last.x = 1e9
    if (box) for (const [l, b] of Object.values(this.fg)) for (const [g, m] of [[l, this.fm.leaf], [b, this.fm.bark]] as const) { const o = new THREE.Mesh(g, m); if (m === this.fm.bark) o.customDepthMaterial = this.fd; o.castShadow = true; o.frustumCulled = false; o.scale.setScalar(0.3); box.add(o) } }
  update(cam: THREE.Camera, focus: THREE.Vector3, dt: number, fov: number, aspect: number) {
    for (let i = this.falling.length - 1; i >= 0; i--) { const f = this.falling[i]; f.t += dt; if (f.a < 1.5) { f.v += Math.sin(f.a + 0.06) * 9.8 * 1.4 / f.s * dt * 1.6; f.a = Math.min(1.5, f.a + f.v * dt); if (f.a >= 1.5) this.onFall?.(f.g.position.x - f.ax.z * f.s * 0.5, f.g.position.z + f.ax.x * f.s * 0.5, f.s) } f.g.quaternion.setFromAxisAngle(f.ax, f.a); if (f.t > 9) { f.g.position.y -= dt * 0.5; if (f.t > 13) { f.g.removeFromParent(); this.falling.splice(i, 1) } } }
    const p = cam.position, e = cam.matrixWorld.elements, fx_ = -e[8], fz = -e[10], ang = Math.atan2(fx_, fz), pitchDown = -(-e[9]); void pitchDown
    uFocus.value.copy(focus)
    if (Math.hypot(p.x - this.last.x, p.z - this.last.z) < 0.35 * this.view && Math.abs(Math.atan2(Math.sin(ang - this.lastA), Math.cos(ang - this.lastA))) < 0.05 && this.lastR === this.view * this.q) return
    this.last.copy(p); this.lastA = ang; this.lastR = this.view * this.q
    const half = Math.atan(Math.tan((fov * Math.PI) / 360) * aspect) + 0.12, cosH = Math.cos(Math.min(Math.PI, half)), L = Math.hypot(fx_, fz) || 1, dx = fx_ / L, dz = fz / L
    for (const k of this.all) {
      const nl = k.lods.length, V = k.name === 'conifer' || k.name === 'sapling' ? 1 : this.view, rs = k.rs, cnt = k.cnt; for (let i = 0; i < nl; i++) { rs[i] = k.lods[i][0].r * (i === nl - 1 ? Math.max(1, V) : V) * (k.name === 'conifer' && i > 1 ? 1 : this.q); cnt[i] = 0 }
      const rm = Math.min(rs[nl - 1], 900); k.fade[nl - 1].value.set(rm * 0.78, rm)
      const thin = k.name === 'fern', pad = k.cell * 0.75 + 4 * Math.min(1, this.view), ox = Math.floor((p.x + HALF) / k.cell), oz = Math.floor((p.z + HALF) / k.cell), R_ = k.ring, dim = k.dim, stop = rm + pad + k.cell
      for (let e = 0; e < R_.length; e += 2) {
        const a = R_[e], b = R_[e + 1]; if ((a * a + b * b) * k.cell * k.cell > stop * stop) break; const i = ox + a, j = oz + b; if (i < 0 || j < 0 || i >= dim || j >= dim) continue
        const cx = (i + 0.5) * k.cell - HALF - p.x, cz = (j + 0.5) * k.cell - HALF - p.z, cd = Math.sqrt(cx * cx + cz * cz); if (cd > rm + pad) continue; if (cd > pad + 3 && (cx * dx + cz * dz) < cosH * cd - pad) continue
        const q = j * dim + i; for (let t = k.start[q], T = k.start[q + 1]; t < T; t++) {
          if (!k.alive[t]) continue; const x = k.x[t] - p.x, z = k.z[t] - p.z, d = Math.sqrt(x * x + z * z); if (d > rm) continue; const s = k.s[t]
          if (d > s * 1.2 + 2 && x * dx + z * dz < cosH * d - s) continue; if (thin && d > rs[1] && (t % 7) / 7 < smooth(rs[1], rm, d) * 0.72) continue
          let l = 0; while (l < nl - 1 && d > rs[l] * (0.9 + 0.2 * ((t % 5) / 5))) l++; while (l < nl - 1 && cnt[l] >= k.inst[l].count) l++; if (cnt[l] >= k.inst[l].count) continue
          const o = cnt[l]++ * 4, A = k.inst[l].array; A[o] = k.x[t]; A[o + 1] = k.y[t] - 0.02 * s; A[o + 2] = k.z[t]; A[o + 3] = Math.floor(s * 256) + Math.min(0.998, k.a[t] / TAU) } }
      for (let l = 0; l < nl; l++) { const at = k.inst[l], n = cnt[l], ms = k.meshes[l]; for (let i = 0; i < ms.length; i++) { ms[i].g.instanceCount = n; ms[i].m.visible = n > 0 } if (n) { at.clearUpdateRanges(); at.addUpdateRange(0, n * 4); at.needsUpdate = true } }
    }
  }
}
void G
