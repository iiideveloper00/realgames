import * as THREE from 'three'
import { sea } from './ocean'
import { ARCH, BASE, FALL, ICE, LAND, MISSIONS, RELIC, STERN, VENT, WRECK, clamp, lerp, smooth } from './config'
import { D, GRID, N, S, height, normalAt } from './height'
import { V, fbm2, merge, mergeVertices, mulberry, noise2, noise3, paint, tube, xf } from './util'

export type { Tex } from './tex'
import type { Tex } from './tex'
export { height, normalAt }

// 亮度當高度的凹凸：每個像素各自往右、往下多取一次樣（不用 2×2 導數，才不會出現方塊雜訊）
export const BUMP = `vec2 gH; vec3 lumBump(vec3 N,vec3 vp,vec2 dh,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 r1=cross(sy,N),r2=cross(N,sx); float d=dot(sx,r1); vec3 g=sign(d)*(dh.x*r1+dh.y*r2); return normalize(abs(d)*N-g*k/(1.+dot(vp,vp)*.004)); }
float lm(vec3 c){ return dot(c,vec3(.33)); }`
export function rockMaterial(t: Tex, lite: boolean) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0, vertexColors: false })
  return sea(m, {
    key: 'rock' + lite, line: 1, matte: true, uniforms: { tSand: { value: t.sand }, tReef: { value: t.reef }, tBas: { value: t.basalt } },
    fragPars: `uniform sampler2D tSand,tReef,tBas; ${BUMP}
      float hT(vec3 p,vec3 a,vec3 b,int ax,int k){ vec2 u=ax==0?p.zy:ax==1?p.xz:p.xy,ga=ax==0?a.zy:ax==1?a.xz:a.xy,gb=ax==0?b.zy:ax==1?b.xz:b.xy; return lm(k==0?textureGrad(tSand,p.xz*.14,a.xz*.14,b.xz*.14).rgb:k==1?textureGrad(tReef,u*.16,ga*.16,gb*.16).rgb:textureGrad(tBas,u*.11,ga*.11,gb*.11).rgb); }
      vec3 tri(sampler2D s,vec3 p,vec3 w){ vec3 c=texture2D(s,p.xz).rgb*w.y; if(w.x>.012) c+=texture2D(s,p.zy).rgb*w.x; if(w.z>.012) c+=texture2D(s,p.xy).rgb*w.z; return c/max(.9,w.y+(w.x>.012?w.x:0.)+(w.z>.012?w.z:0.)); }`,
    mapCode: `vec3 wn=normalize(vSeaN); vec3 tw=pow(abs(wn),vec3(4.)); tw/=tw.x+tw.y+tw.z; float dp=-vSeaP.y; float dk=smoothstep(55.,120.,dp+sin(vSeaP.x*.13)*8.);
      float fs=smoothstep(.925,.965,wn.y); /* 平坦的地方就是純沙：不用算三個方向的岩石 */ vec3 al=vec3(.5); float fl=1.; gH=vec2(0.);
      if(fs<1.){ vec3 rk=vec3(0.); if(dk<1.) rk+=(1.-dk)*tri(tReef,vSeaP*.16,tw)*(.55+1.5*dot(texture2D(tReef,vSeaP.xz*.021).rgb,vec3(.33))); if(dk>0.) rk+=dk*tri(tBas,vSeaP*.11,tw)*(.55+1.5*dot(texture2D(tBas,(vSeaP.xz+vSeaP.y)*.017).rgb,vec3(.33)));
        fl=max(fs,smoothstep(.74,.93,wn.y+(.5-dot(rk,vec3(.33)))*.38)); al=rk; }
      if(fl>0.){ vec3 sd=texture2D(tSand,vSeaP.xz*.14).rgb; sd*=.8+.5*texture2D(tSand,vSeaP.xz*.023).g; sd*=mix(vec3(.50,.43,.35),vec3(1.),smoothstep(22.,58.,dp)); /* 淺水陽光強：沙地壓暗、偏暖，珊瑚和魚的顏色才跳得出來 */ sd=mix(sd,vec3(dot(sd,vec3(.4)))*vec3(.74,.72,.68),dk); al=mix(al,sd,fl); }
      diffuseColor.rgb*=al;
      ${lite ? '' : `{ float cd=distance(vSeaP,cameraPosition); if(cd<48.){ vec3 a=dFdx(vSeaP),b=dFdy(vSeaP); float e=max(1.,.03/max(1e-5,max(length(a),length(b)))); int ax=tw.x>tw.y&&tw.x>tw.z?0:tw.y>tw.z?1:2,k=fl>.5?0:dk<.5?1:2; float h=hT(vSeaP,a,b,ax,k); gH=vec2(hT(vSeaP+a*e,a,b,ax,k)-h,hT(vSeaP+b*e,a,b,ax,k)-h)/e*(k==0?.7:1.)*abs(fl*2.-1.)*mix(.22,1.,smoothstep(.5,6.,cd))*smoothstep(48.,38.,cd); } }`}`,
  })
}
export function patchBump(m: THREE.Material, k: number) { // 在 normal_fragment_maps 之後加凹凸
  const prev = m.onBeforeCompile
  m.onBeforeCompile = (s, r) => { prev.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n normal=lumBump(normal,-vViewPosition,gH,${k.toFixed(2)});`) }
  const pk = m.customProgramCacheKey; m.customProgramCacheKey = () => pk.call(m) + 'b' + k; return m
}

export interface Chunk { m: THREE.Mesh | null; g: 0 | 1; i0: number; j0: number; x: number; z: number; lod: number; r: number; cy: number; /** 在遠處合併網格裡的第幾格，-1＝不在 */ s: number }
/** 遠景網格最多幾塊、每塊幾個頂點 */ const FM = 128, FV = 96
export class Terrain {
  chunks: Chunk[] = []; group = new THREE.Group(); idx: THREE.BufferAttribute[] = []; /** 這次最多再做幾塊網格；做不完的下一格再做（近的先做） */ private want: Chunk[] = []
  constructor(private mat: THREE.Material) {
    for (const st of [1, 2]) { const n = N / st, a: number[] = [], id = (i: number, j: number) => j * st * (N + 1) + i * st
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) a.push(id(i, j), id(i, j + 1), id(i + 1, j), id(i + 1, j), id(i, j + 1), id(i + 1, j + 1))
      // 裙邊遮接縫
      const B = (N + 1) * (N + 1), sk = (e: number, k: number) => B + e * (N + 1) + k * st
      for (let k = 0; k < n; k++) { const q = (a0: number, b0: number, c0: number, d0: number) => a.push(a0, b0, c0, b0, d0, c0, a0, c0, b0, b0, c0, d0)
        q(id(k, 0), id(k + 1, 0), sk(0, k), sk(0, k + 1)); q(id(k, n), id(k + 1, n), sk(1, k), sk(1, k + 1)); q(id(0, k), id(0, k + 1), sk(2, k), sk(2, k + 1)); q(id(n, k), id(n, k + 1), sk(3, k), sk(3, k + 1)) }
      this.idx.push(new THREE.BufferAttribute(new Uint16Array(a), 1)) }
    for (const g of [0, 1] as const) { const G = GRID[g]; for (let cj = 0; cj < (G.nz - 1) / N; cj++) for (let ci = 0; ci < (G.nx - 1) / N; ci++) { let lo = 1e9, hi = -1e9; const i0 = ci * N, j0 = cj * N; for (let j = 0; j <= N; j += 2) for (let i = 0; i <= N; i += 2) { const h = G.h[(j0 + j) * G.nx + i0 + i]; if (h < lo) lo = h; if (h > hi) hi = h } this.chunks.push({ m: null, g, i0, j0, x: G.x0 + ci * S + S / 2, z: G.z0 + cj * S + S / 2, lod: -1, s: -1, r: Math.hypot(S * .72, (hi - lo) / 2 + 5), cy: (lo + hi) / 2 }) } }
    /* 遠處的小塊每塊只有 210 個三角形，一塊畫一次太浪費：全部併成一個網格，整片遠景只畫一次 */
    const n = 7, w = n + 1, a: number[] = [], sk = (e: number, k: number) => w * w + e * w + k; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) a.push(j * w + i, (j + 1) * w + i, j * w + i + 1, j * w + i + 1, (j + 1) * w + i, (j + 1) * w + i + 1)
    for (let k = 0; k < n; k++) { const q = (a0: number, b0: number, c0: number, d0: number) => a.push(a0, b0, c0, b0, d0, c0, a0, c0, b0, b0, c0, d0); q(k, k + 1, sk(0, k), sk(0, k + 1)); q(n * w + k, n * w + k + 1, sk(1, k), sk(1, k + 1)); q(k * w, (k + 1) * w, sk(2, k), sk(2, k + 1)); q(k * w + n, (k + 1) * w + n, sk(3, k), sk(3, k + 1)) }
    const I = new Uint16Array(a.length * FM); for (let s = 0; s < FM; s++) for (let i = 0; i < a.length; i++) I[s * a.length + i] = a[i] + s * FV
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.fp, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.fn, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.setDrawRange(0, 0); this.fi = a.length
    const m = (this.fm = new THREE.Mesh(g, mat)); m.receiveShadow = true; m.frustumCulled = false; m.visible = false; m.renderOrder = .5 /* 最遠的最後畫，被擋住的就省下來 */; this.group.add(m)
  }
  private fm: THREE.Mesh; private fp = new Float32Array(FM * FV * 3); private fn = new Int8Array(FM * FV * 4); private fi: number; private used: Chunk[] = []
  private dirty(s: number) { const A = this.fm.geometry.attributes as Record<string, THREE.BufferAttribute>; A.position.addUpdateRange(s * FV * 3, FV * 3); A.normal.addUpdateRange(s * FV * 4, FV * 4); A.position.needsUpdate = A.normal.needsUpdate = true }
  private count() { const n = this.used.length; this.fm.geometry.setDrawRange(0, n * this.fi); this.fm.visible = n > 0 }
  /** 放進遠景網格 */
  private put(c: Chunk) {
    if (this.used.length >= FM) return; const s = (c.s = this.used.length), G = GRID[c.g], P = this.fp, Q = this.fn, H = (i: number, j: number) => G.h[clamp(c.j0 + j, 0, G.nz - 1) * G.nx + clamp(c.i0 + i, 0, G.nx - 1)], x0 = c.x - S / 2, z0 = c.z - S / 2; this.used.push(c); let k = s * FV
    for (let v = 0; v < 8; v++) for (let u = 0; u < 8; u++, k++) { const i = u * 4, j = v * 4; P[k * 3] = x0 + i * D; P[k * 3 + 1] = H(i, j); P[k * 3 + 2] = z0 + j * D; const nx = H(i - 1, j) - H(i + 1, j), ny = 2 * D, nz = H(i, j - 1) - H(i, j + 1), l = 127 / Math.hypot(nx, ny, nz); Q[k * 4] = nx * l; Q[k * 4 + 1] = ny * l; Q[k * 4 + 2] = nz * l }
    for (let e = 0; e < 4; e++) for (let q = 0; q < 8; q++, k++) { const f = s * FV + (e === 0 ? q : e === 1 ? 56 + q : e === 2 ? q * 8 : q * 8 + 7); P[k * 3] = P[f * 3]; P[k * 3 + 1] = P[f * 3 + 1] - 4; P[k * 3 + 2] = P[f * 3 + 2]; Q[k * 4] = Q[f * 4]; Q[k * 4 + 1] = Q[f * 4 + 1]; Q[k * 4 + 2] = Q[f * 4 + 2] } this.dirty(s)
  }
  /** 拿掉一塊，最後一塊補上它的位置 */
  private drop(c: Chunk) { const s = c.s, l = this.used.pop()!; c.s = -1; if (l === c) return; const t = l.s; this.fp.copyWithin(s * FV * 3, t * FV * 3, (t + 1) * FV * 3); this.fn.copyWithin(s * FV * 4, t * FV * 4, (t + 1) * FV * 4); l.s = s; this.used[s] = l; this.dirty(s) }
  /** 一小片同材質、同格式的樣本，只用來先編好著色器 */ chip() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, .01, 0, 0, 0, 0, .01]), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array([0, 127, 0, 0, 0, 127, 0, 0, 0, 127, 0, 0]), 4, true)); const m = new THREE.Mesh(g, this.mat); m.receiveShadow = true; return m }
  /** 看得到的那一塊才做網格：高度查表、法線由相鄰高度算 */
  private make(c: Chunk) {
    const G = GRID[c.g], W = N + 1, n = W * W + W * 4, pos = new Float32Array(n * 3), nor = new Int8Array(n * 4), H = (i: number, j: number) => G.h[clamp(c.j0 + j, 0, G.nz - 1) * G.nx + clamp(c.i0 + i, 0, G.nx - 1)]; let k = 0
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++, k++) { pos[k * 3] = i * D; pos[k * 3 + 1] = H(i, j); pos[k * 3 + 2] = j * D; const nx = H(i - 1, j) - H(i + 1, j), ny = 2 * D, nz = H(i, j - 1) - H(i, j + 1), l = 127 / Math.hypot(nx, ny, nz); nor[k * 4] = nx * l; nor[k * 4 + 1] = ny * l; nor[k * 4 + 2] = nz * l }
    for (let e = 0; e < 4; e++) for (let q = 0; q < W; q++, k++) { const f = (e === 0 ? q : e === 1 ? N * W + q : e === 2 ? q * W : q * W + N); pos[k * 3] = pos[f * 3]; pos[k * 3 + 1] = pos[f * 3 + 1] - 4; pos[k * 3 + 2] = pos[f * 3 + 2]; nor[k * 4] = nor[f * 4]; nor[k * 4 + 1] = nor[f * 4 + 1]; nor[k * 4 + 2] = nor[f * 4 + 2] }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setIndex(this.idx[1]); g.boundingSphere = new THREE.Sphere(V(S / 2, c.cy, S / 2), c.r)
    const m = new THREE.Mesh(g, this.mat); m.position.set(c.x - S / 2, 0, c.z - S / 2); m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); m.updateMatrixWorld(true); c.m = m; c.lod = 1; this.group.add(m)
  }
  private lastCamera = V()
  private lastFar = -1
  /** all：換地方時一次做好；平常一格最多做兩塊 */
  update(c: THREE.Vector3, far: number, all = false) {
    // 轉頭不影響地形 LOD。補網格後還要再走一輪，才能把遠景換成細網格。
    if (!all && far === this.lastFar && this.lastCamera.distanceToSquared(c) < .35 ** 2) return
    this.lastCamera.copy(c)
    const W = this.want; W.length = 0
    for (const k of this.chunks) { const hx = k.x - c.x, hy = k.cy - c.y, hz = k.z - c.z, d = Math.sqrt(hx * hx + hy * hy + hz * hz) - k.r, hd = Math.sqrt(hx * hx + hz * hz) - 28, l = d < 16 && hd < 16 ? 0 : d < 46 ? 1 : 2; if (d >= far) { if (k.m) k.m.visible = false; if (k.s >= 0) this.drop(k); continue }
      if (l < 2 && !k.m) if (all) this.make(k); else W.push(k) /* 細的還沒做好，先用遠景那份撐著 */; const m = k.m; if (l < 2 && m) { m.visible = true; if (k.s >= 0) this.drop(k); if (l !== k.lod) { k.lod = l; m.geometry.setIndex(this.idx[l]) } } else { if (m) m.visible = false; if (k.s < 0) this.put(k) } }
    this.lastFar = W.length ? -1 : far
    for (let n = 0; n < 2 && W.length; n++) { let b = 0, bd = 1e9; for (let i = 0; i < W.length; i++) { const d = Math.hypot(W[i].x - c.x, W[i].z - c.z); if (d < bd) { bd = d; b = i } } this.make(W[b]); W[b].m!.visible = false; W[b] = W[W.length - 1]; W.pop() } this.count()
  }
}

// ───────── 大量實例：每種一個 draw call，只放相機附近的 ─────────
export class Scatter {
  mesh: THREE.InstancedMesh; /** 十三公尺外用的簡化模型 */ low: THREE.InstancedMesh | null = null; n = 0; static k = 1; /** 近處的實例排在前面，只有它們投影 */ near = 0; private last = V(1e9); private ld = V()
  constructor(g: THREE.BufferGeometry, m: THREE.Material, private list: Inst, public far: number, private cap: number, shadow = true, lo?: THREE.BufferGeometry) {
    this.n = list.n; this.cap = cap = Math.round(Math.min(cap, Math.max(1, list.n))); const mk = (g: THREE.BufferGeometry) => { const me = new THREE.InstancedMesh(g, m, cap); me.frustumCulled = false; me.castShadow = shadow; me.receiveShadow = true; me.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3); me.count = 0; me.layers.mask = 0; return me }
    const me = (this.mesh = mk(g)); let full = 0; me.onBeforeShadow = () => { full = me.count; me.count = Math.min(full, this.near) }; me.onAfterShadow = () => { me.count = full }; if (lo) { this.low = mk(lo); this.low.castShadow = false; me.add(this.low) }
  }
  /** 要不要重排：移動三公尺或轉了十度 */
  stale(c: THREE.Vector3, dir: THREE.Vector3) { return !(this.last.distanceToSquared(c) < 9 && this.ld.dot(dir) > 0.985) }
  update(c: THREE.Vector3, dir: THREE.Vector3) {
    this.last.copy(c); this.ld.copy(dir); const S = this.list.mats, K = this.list.cols, cap = Math.max(1, Math.round(this.cap * Scatter.k)), cx = c.x, cy = c.y, cz = c.z, dx = dir.x, dy = dir.y, dz = dir.z, n = this.n, D = D2; let k = 0, l = 0, f2 = this.far ** 2
    for (let i = 0; i < n; i++) { const j = i * 16, x = S[j + 12] - cx, y = S[j + 13] - cy, z = S[j + 14] - cz, d2 = x * x + y * y + z * z; D[i] = d2 > f2 || (d2 > 400 && x * dx + y * dy + z * dz < Math.sqrt(d2) * .35) ? 1e9 : d2 }
    for (let t = 0; t < 4; t++) { let c2 = 0; for (let i = 0; i < n; i++) if (D[i] <= f2) c2++; if (c2 <= cap) break; f2 *= Math.max(.5, cap / c2) }
    const me = this.mesh, lo = this.low, A = me.instanceMatrix.array, B = me.instanceColor!.array, E = lo?.instanceMatrix.array, F = lo?.instanceColor!.array
    for (let ps = 0; ps < 2; ps++) { if (ps) this.near = k; for (let i = 0; i < n && k + l < cap; i++) { const d2 = D[i]; if (d2 > f2 || (d2 < 484) !== (ps === 0)) continue; const far = lo && d2 > 169, o = far ? l++ : k++, X = far ? E! : A, Y = far ? F! : B, j = i * 16; for (let q = 0; q < 16; q++) X[o * 16 + q] = S[j + q]; for (let q = 0; q < 3; q++) Y[o * 3 + q] = K[i * 3 + q] } }
    send(me, k); if (lo) send(lo, l); me.visible = k + l > 0
  }
  reset() { this.last.set(1e9, 0, 0) }
}
const D2 = new Float32Array(4096)
/** 只上傳用到的那一段 */
export const send = (m: THREE.InstancedMesh, n: number) => { m.count = n; m.layers.mask = n && !m.userData.lock ? 1 : 0 /* 一個都沒有就整個不畫；子物件照常 */; if (!n) return; const a = m.instanceMatrix, b = m.instanceColor; a.clearUpdateRanges(); a.addUpdateRange(0, n * 16); a.needsUpdate = true; if (b) { b.clearUpdateRanges(); b.addUpdateRange(0, n * 3); b.needsUpdate = true } }

/** 擋在鏡頭和潛艇之間、或貼到鏡頭前的植物縮下去（只在頂點算，不用 discard） */
const YP = 'uniform vec3 uSubP;', YV = `
#ifdef USE_INSTANCING
{ vec3 ip=instanceMatrix[3].xyz; float hs=length(instanceMatrix[1].xyz); ip.y+=hs*.5; vec3 cs=uSubP-cameraPosition; float h=clamp(dot(ip-cameraPosition,cs)/max(dot(cs,cs),.01),0.,.86); transformed*=smoothstep(hs*.6+.5,hs*.9+2.4,length(ip-cameraPosition-cs*h)); }
#endif`
// ── 珊瑚與岩石幾何 ──
/** 岩塊在單位方向 v 上的半徑；造型和碰撞用同一條公式 */
export const rockR = (seed: number, v: THREE.Vector3) => 1 + noise3(v.x * 1.1 + seed, v.y * 1.1, v.z * 1.1) * 0.42 + noise3(v.x * 2.7, v.y * 2.7 + seed, v.z * 2.7) * 0.2 + noise3(v.x * 6, v.y * 6, v.z * 6 + seed) * 0.07
export function rockGeo(seed: number, det = 3) { const g = mergeVertices(new THREE.IcosahedronGeometry(1, det).deleteAttribute('uv').deleteAttribute('normal')), p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(rockR(seed, v)); v.y *= 0.72; p.setXYZ(i, v.x, v.y, v.z) } g.computeVertexNormals(); return g }
function brainCoral(nu = 20, nv = 9) { const g = new THREE.SphereGeometry(1, nu, nv, 0, Math.PI * 2, 0, Math.PI * 0.62), p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const r = 1 + noise3(v.x * 1.6 + 5, v.y * 1.6, v.z * 1.6) * 0.16 + 0.018 * Math.sin(v.x * 26 + 5 * noise3(v.x * 3, v.y * 3, v.z * 3)); p.setXYZ(i, v.x * r, v.y * r * 0.78, v.z * r) } const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 5, uv.getY(i) * 2.2); g.computeVertexNormals(); return g }
export function staghorn(seed: number, lo = false) { const r = mulberry(seed), gs: THREE.BufferGeometry[] = []
  const br = (p: THREE.Vector3, d: THREE.Vector3, l: number, w: number, k: number) => { const m = p.clone().addScaledVector(d, l * 0.5).add(V((r() - .5) * l * .2, 0, (r() - .5) * l * .2)), e = p.clone().addScaledVector(d, l).add(V(0, l * .12, 0)); const g = tube([p, m, e], w, w * (k ? .78 : .42), lo ? 1 : 2, lo ? 3 : 5), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * l * 3 + p.x * 4, uv.getY(i) * w * 14); paint(g, (q) => new THREE.Color(.82, .82, .82).lerp(new THREE.Color(1.5, 1.42, 1.3), k ? 0 : clamp(q.distanceTo(p) / l * 1.5 - .5))); gs.push(g)
    if (k) for (let i = 0; i < (k === 3 ? 4 : 3); i++) br(e.clone().lerp(m, r() * .5), d.clone().add(V((r() - .5) * 1.5, r() * .7, (r() - .5) * 1.5)).normalize(), l * (.6 + r() * .3), w * .7, k - 1) }
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + r(); br(V(Math.cos(a) * .12, -.1, Math.sin(a) * .12), V(Math.cos(a) * .6, 1, Math.sin(a) * .6).normalize(), .40, .044, 2) } return merge(gs) }
function tableCoral() { const g = new THREE.CylinderGeometry(1, .16, .3, 30, 3, false), p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x), r = Math.hypot(v.x, v.z), e = 1 + .13 * Math.sin(a * 3 + 1) + .07 * Math.sin(a * 11) + .05 * Math.sin(a * 23); const top = v.y > .14; p.setXYZ(i, v.x * e, v.y * .55 + (top ? noise2(v.x * 9, v.z * 9) * .035 + r * r * .06 : r * r * .08), v.z * e) } const s = new THREE.CylinderGeometry(.13, .24, .7, 9, 2); s.translate(0, -.36, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) * 3, p.getZ(i) * 3); g.computeVertexNormals(); return merge([g, s]) }
export function tubeSponge(rad = 7) { const r = mulberry(9), gs: THREE.BufferGeometry[] = []; for (let i = 0; i < 6; i++) { const h = .6 + r() * .8, w = .11 + r() * .06, pts = [[w * .6, 0], [w * .95, h * .25], [w, h * .7], [w * 1.16, h * .97], [w * 1.08, h], [w * .8, h * .97], [w * .7, h * .6], [0, h * .5]].map((q) => new THREE.Vector2(...(q as [number, number]))); const g = new THREE.LatheGeometry(rad < 7 ? pts.filter((_, i) => i !== 1 && i !== 5) : pts, rad), a = r() * 6.3; paint(g, (q) => new THREE.Color().setScalar(Math.hypot(q.x, q.z) < w * .85 && q.y > h * .3 ? .22 : 1)); gs.push(xf(g, [Math.cos(a) * .2 * (i ? 1 : 0), 0, Math.sin(a) * .2], [(r() - .5) * .5, 0, (r() - .5) * .5])) } return merge(gs) }

export const bumped = (m: THREE.MeshStandardMaterial, key: string, k: number, o: any = {}) => patchBump(sea(m, { key, line: .5, matte: m.metalness < .1, fragPars: BUMP + (o.fragPars ?? ''), mapCode: '#include <map_fragment>\n gH=vec2(0.);\n#ifdef USE_MAP\n { vec2 a=dFdx(vMapUv),b=dFdy(vMapUv); float e=max(1.,.0016/max(1e-6,max(length(a),length(b)))),h=lm(diffuseColor.rgb); gH=vec2(lm(diffuse*texture2D(map,vMapUv+a*e).rgb)-h,lm(diffuse*texture2D(map,vMapUv+b*e).rgb)-h)/e*mix(.12,1.,smoothstep(.6,7.,distance(vSeaP,cameraPosition))); }\n#endif', ...o.x }), k)

/** 珊瑚、海綿、岩塊種在哪裡。算一次要 0.2 秒（慢手機更久），所以先烘成檔案（tools/bake.mjs），每個畫質檔一份 */
let PACK: Float32Array | null = null
export const loadFlora = (b: ArrayBuffer) => { PACK = new Float32Array(b) }
const LISTS = ['table', 'stag', 'brain', 'sponge', 'fan', 'rock', 'rock2', 'whip'] as const
interface Inst { n: number; mats: Float32Array; cols: Float32Array }
/** 每株 13 個數：位置 3、轉向 4、大小 3、顏色 3 */
export function packFlora(q: number) {
    const clear = (x: number, z: number) => Math.hypot(x - BASE.x, z - BASE.z) < 14 || Math.hypot(x - RELIC.x, z - RELIC.z) < 14; let calls = 0; const r0 = mulberry(77), r = () => (calls++, r0()), up = V(0, 1, 0), n = V(), L = () => [] as { p: THREE.Vector3; q: THREE.Quaternion; s: THREE.Vector3; c?: THREE.Color }[]
    const lists = { table: L(), stag: L(), brain: L(), sponge: L(), fan: L(), rock: L(), rock2: L(), whip: L() }
    const put = (l: ReturnType<typeof L>, x: number, z: number, s: number, c: THREE.Color | undefined, align: number, sink: number, sy = 1) => { const y = height(x, z); normalAt(x, z, n); const u = up.clone().lerp(n, align).normalize(), qt = new THREE.Quaternion().setFromUnitVectors(up, u).multiply(new THREE.Quaternion().setFromAxisAngle(up, r() * 6.28)); l.push({ p: V(x, y - sink * s, z), q: qt, s: V(s * (.85 + r() * .3), s * sy, s * (.85 + r() * .3)), c }) }
    const hsl = (h: number, s: number, l: number) => new THREE.Color().setHSL(h, s, l)
    const N = Math.round(8200 * q)
    for (let i = 0; i < N; i++) { const x = (r() - .5) * 240, z = 34 - r() * 160, y = height(x, z); if (y < -75) continue; normalAt(x, z, n); const patch = fbm2(x * .055 + 40, z * .055, 3), cl = noise2(x * .09 + 9, z * .09), dens = smooth(-.02, .18, patch) * (.45 + .55 * smooth(-.4, .5, cl)); if (r() > dens || clear(x, z)) continue
      const k = r(), sh = 1 - smooth(-24, -48, y) * .75, zone = noise2(x * .05 - 7, z * .05 + 3)
      if (y > -34 && zone > .05 && k < .38 && n.y > .7) put(lists.table, x, z, (.7 + r() * r() * 1.9) * sh, hsl(.09 + r() * .05, .28, .38 + r() * .16), .25, -.42)
      else if (y > -36 && k < .62) put(lists.stag, x, z, (1 + r() * 1.5) * sh, [hsl(.09, .62, .56), hsl(.05, .50, .62), hsl(.13, .66, .58), hsl(.76, .34, .64)][Math.floor((zone * .5 + .5) * 3.99)], .4, .05)
      else if (k < .8) put(lists.brain, x, z, .35 + r() * r() * 1.5, hsl(.1 + r() * .12, .25 + r() * .2, .4 + r() * .15), .6, .25)
      else if (k < .9 || n.y > .8) put(lists.sponge, x, z, .7 + r() * .9, [hsl(.08, .75, .5), hsl(.8, .35, .42), hsl(.15, .7, .5)][i % 3], .3, .05)
      else put(lists.fan, x, z, 1.2 + r() * 1.8, hsl([.02, .95, .1][i % 3], .6, .6), .3, .03) }
    // 第一次落地的珊瑚花園：玩家看到的第一片海底，種得特別密、顏色特別多
    { const g = mulberry(5); for (let i = 0; i < 190; i++) { const a = (g() - .5) * 1.9, d = 5 + Math.sqrt(g()) * 21, x = LAND[0] - Math.sin(a + LAND[3]) * d, z = LAND[2] - Math.cos(a + LAND[3]) * d, k = g(), near = d < 9 ? .6 : 1; if (Math.abs(a) < .16 && d < 12) continue
      if (k < .13) put(lists.table, x, z, (.5 + g() * .9) * near, [hsl(.05, .42, .36), hsl(.78, .26, .40), hsl(.11, .40, .36), hsl(.42, .22, .34)][i % 4], .25, -.42); else if (k < .52) put(lists.stag, x, z, (.8 + g() * 1.3) * near, [hsl(.09, .75, .62), hsl(.95, .6, .66), hsl(.14, .8, .60), hsl(.76, .5, .68), hsl(.04, .75, .62)][i % 5], .4, .05); else if (k < .70) put(lists.brain, x, z, (.35 + g() * .9) * near, [hsl(.12, .5, .5), hsl(.28, .4, .46), hsl(.05, .5, .5)][i % 3], .6, .25); else if (k < .84) put(lists.sponge, x, z, (.7 + g() * .7) * near, [hsl(.08, .85, .54), hsl(.8, .5, .52), hsl(.15, .8, .54)][i % 3], .3, .05); else put(lists.fan, x, z, (1 + g() * 1.2) * near, hsl([.99, .92, .06, .13][i % 4], .75, .60), .3, .03) } }
    // 礁緣的珊瑚牆：海扇、海鞭、桶狀海綿沿著陡坡往下長
    for (let i = 0; i < 1700 * q; i++) { const x = ARCH.x + (r() - .5) * 104, z = -84 - r() * 66, y = height(x, z); if (y > -30 || y < -104) continue; normalAt(x, z, n); if (r() > .25 + .75 * smooth(-.25, .35, noise2(x * .11, z * .11 + 4))) continue; const k = r(); if (k < .46) put(lists.fan, x, z, 1.6 + r() * 2.6, hsl([.98, .06, .82, .12][i % 4], .62, .56), .35, .03); else if (k < .74) put(lists.sponge, x, z, 1.1 + r() * 1.5, [hsl(.09, .8, .5), hsl(.78, .4, .46), hsl(.99, .5, .46)][i % 3], .4, .05); else put(lists.whip, x, z, 1.4 + r() * 1.9, [hsl(.04, .7, .5), hsl(.12, .7, .55), hsl(.95, .5, .5)][i % 3], .5, .05) }
    // 冰下：玻璃海綿、軟珊瑚與落石
    for (let i = 0; i < 900 * q; i++) { const x = 806 + r() * 188, z = 44 - r() * 236, k = r(); if (noise2(x * .06, z * .06) < -.1 + k * .3) continue; if (k < .42) put(lists.sponge, x, z, 1 + r() * r() * 2.6, [hsl(.12, .25, .74), hsl(.55, .1, .78), hsl(.1, .5, .62)][i % 3], .2, .05); else if (k < .58) put(lists.fan, x, z, .9 + r() * 1.3, hsl([.05, .98, .12][i % 3], .45, .66), .2, .03); else if (k < .74) put(lists.whip, x, z, .8 + r() * 1, hsl(.09, .5, .62), .2, .05); else put(i % 2 ? lists.rock : lists.rock2, x, z, .3 + Math.pow(r(), 3) * 3, undefined, .4, .3, .7 + r() * .6) }
    // 岩塊：陡坡下方和岩壁比較多
    for (let i = 0; i < 3600 * q; i++) { const x = (r() - .5) * 250, z = 40 - r() * 640; normalAt(x, z, n); const y = height(x, z); if (Math.hypot(x - WRECK.x, z - WRECK.z) < 26 || clear(x, z)) continue; if (r() > .12 + .75 * smooth(.95, .6, n.y) + .5 * smooth(.1, .4, noise2(x * .06, z * .06))) continue; put(i % 2 ? lists.rock : lists.rock2, x, z, .3 + Math.pow(r(), 3.2) * (y < -80 ? 6 : 2.6), undefined, .5, .35, .7 + r() * .7) }
    // 每個任務的下水點都留一片沙地，別一下水就卡在珊瑚叢裡
    for (const k in lists) { const l = lists[k as keyof typeof lists]; lists[k as keyof typeof lists] = l.filter((e) => MISSIONS.every((m) => Math.hypot(e.p.x - m.ship.x - 9.5, e.p.z - m.ship.z + 5) > 8) && Math.hypot(e.p.x - FALL.x, e.p.z - FALL.z) > 23 && Math.hypot(e.p.x - STERN.x, e.p.z - STERN.z) > 11) }
    const out: number[] = [calls, ...LISTS.map((k) => lists[k].length)]; for (const k of LISTS) for (const e of lists[k]) out.push(e.p.x, e.p.y, e.p.z, e.q.x, e.q.y, e.q.z, e.q.w, e.s.x, e.s.y, e.s.z, e.c?.r ?? 1, e.c?.g ?? 1, e.c?.b ?? 1); return new Float32Array(out)
}
function unpackFlora(a: Float32Array) {
  const lists = {} as Record<(typeof LISTS)[number], Inst>, M = new THREE.Matrix4(), p = V(), q = new THREE.Quaternion(), s = V(); let o = 1 + LISTS.length
  LISTS.forEach((k, i) => { const n = a[1 + i], mats = new Float32Array(n * 16), cols = new Float32Array(n * 3); for (let j = 0; j < n; j++, o += 13) { M.compose(p.set(a[o], a[o + 1], a[o + 2]), q.set(a[o + 3], a[o + 4], a[o + 5], a[o + 6]), s.set(a[o + 7], a[o + 8], a[o + 9])).toArray(mats, j * 16); cols[j * 3] = a[o + 10]; cols[j * 3 + 1] = a[o + 11]; cols[j * 3 + 2] = a[o + 12] } lists[k] = { n, mats, cols } })
  return { lists, r: mulberry((77 + Math.imul(a[0], 0x6D2B79F5)) | 0) }
}

export class Flora {
  group = new THREE.Group(); sets: Scatter[] = []; worms!: THREE.InstancedMesh; wormP: THREE.Vector3[] = []; ret!: THREE.InstancedBufferAttribute; crabP: THREE.Vector3[] = []; chimneys: { p: THREE.Vector3; h: number; r: number }[] = []; smoke!: THREE.InstancedMesh; ventU = { uPow: { value: 1 } }
  near = V(1e9) // 避開基地與遺址
  constructor(t: Tex, rockMat: THREE.Material, q: number) {
    const { lists, r } = unpackFlora(PACK ?? packFlora(q)); PACK = null
    const cm = (o: THREE.MeshStandardMaterialParameters, k: string, b = 1.2) => bumped(new THREE.MeshStandardMaterial({ roughness: .8, map: t.coral, ...o }), k, b, { x: { vertPars: YP, vert: YV } })
    const add = (l: Inst, g: THREE.BufferGeometry, m: THREE.Material, far: number, cap: number, sh = true, lo?: THREE.BufferGeometry) => { const s = new Scatter(g, m, l, far, cap, sh, lo); this.sets.push(s); this.group.add(s.mesh) }
    add(lists.table, tableCoral(), cm({}, 'ct'), 62, 150 * q); add(lists.stag, staghorn(3), cm({ vertexColors: true }, 'cs', .8), 50, 120 * q, false, staghorn(3, true)); add(lists.brain, brainCoral(), cm({}, 'cb', 1.6), 55, 130 * q, true, brainCoral(11, 5))
    add(lists.sponge, tubeSponge(), cm({ vertexColors: true }, 'cp'), 44, 60 * q, false, tubeSponge(5))
    const fg = new THREE.PlaneGeometry(1, 1, 8, 6); fg.translate(0, .5, 0); { const p = fg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.pow(p.getX(i), 2) * .5) } fg.computeVertexNormals()
    add(lists.fan, fg, sea(new THREE.MeshStandardMaterial({ map: t.seafan, alphaTest: .45, side: THREE.DoubleSide, roughness: .9 }), { key: 'fan', matte: true, vertPars: YP, vert: 'float sw=position.y*position.y*.12*sin(uTime*.9+instanceMatrix[3].x); transformed.z+=sw;' + YV }), 44, 60, false)
    { const wr = mulberry(12), gs: THREE.BufferGeometry[] = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + wr(), d = .05 + wr() * .1, h = .7 + wr() * .5, b = .22 + wr() * .3; const g = tube([V(Math.cos(a) * d, 0, Math.sin(a) * d), V(Math.cos(a) * (d + b * .5), h * .5, Math.sin(a) * (d + b * .5)), V(Math.cos(a + .5) * (d + b * .7), h, Math.sin(a + .5) * (d + b * .7))], .024, .010, 7, 4); gs.push(paint(g, (p) => new THREE.Color().setScalar(.7 + .5 * p.y))) }
      add(lists.whip, merge(gs), sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), { key: 'whip', matte: true, line: .4, vertPars: YP, vert: 'float sw=position.y*position.y*.16*sin(uTime*.8+instanceMatrix[3].x+position.x*3.); transformed.x+=sw; transformed.z+=sw*.6;' + YV }), 40, 70 * q, false) }
    add(lists.rock, rockGeo(1, 2), rockMat, 70, 110 * q); add(lists.rock2, rockGeo(8, 2), rockMat, 70, 110 * q)
    this.vents(t, r)
  }
  vents(t: Tex, r: () => number) {
    // 硫化物煙囪：多層結瘤的柱體
    const gs: THREE.BufferGeometry[] = []; const spots = [[0, 0, 9.5, 1.25], [4.2, 2.6, 6.2, .95], [-4.6, 1.4, 5.2, .9], [1.8, -5, 7.2, 1], [-2.4, 5.4, 3.6, .75], [12, -9, 6, 1], [-14, -6, 7.6, 1.15], [-11.5, -9.5, 4, .7]]
    for (const [dx, dz, h, w] of spots) { const x = VENT.x + dx, z = VENT.z + dz, y = height(x, z) - .8; const g = new THREE.CylinderGeometry(w * .34, w * 1.35, h, 18, 34, false); g.translate(0, h / 2, 0); const p = g.attributes.position, v = V()
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x), rr = Math.hypot(v.x, v.z), k = 1 + .34 * noise3(Math.cos(a) * 1.5 + dx, v.y * .8, Math.sin(a) * 1.5) + .24 * noise3(Math.cos(a) * 3, v.y * 2.4 + dz, Math.sin(a) * 3) + .1 * noise3(Math.cos(a) * 7, v.y * 6, Math.sin(a) * 7); const bx = Math.sin(v.y * .35 + dx) * .35 * v.y / h; p.setXYZ(i, Math.cos(a) * rr * k + bx, v.y, Math.sin(a) * rr * k + Math.cos(v.y * .3 + dz) * .3 * v.y / h) }
      g.computeVertexNormals(); paint(g, (q, n) => { const f = q.y / h, c = new THREE.Color(.62, .56, .5).lerp(new THREE.Color(1.5, .82, .34), clamp(noise3(q.x * 1.4, q.y * .9, q.z * 1.4) * 1.3 + .2)); c.lerp(new THREE.Color(1.8, 1.75, 1.55), smooth(.62, 1, f + noise3(q.x * 3, q.y * 2, q.z * 3) * .22) * .75); return c.multiplyScalar(.8 + n.y * .2) }); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * h * .22)
      gs.push(g.translate(x, y, z)); this.chimneys.push({ p: V(x, y, z), h, r: w }) }
    const ch = new THREE.Mesh(merge(gs), bumped(new THREE.MeshStandardMaterial({ map: t.chimney, vertexColors: true, roughness: .85 }), 'chim', 2.2, { x: { emis: 'totalEmissiveRadiance+=vec3(.0);' } })); ch.castShadow = true; this.group.add(ch)
    // 黑煙：不用貼圖的雜訊粒子，隨高度擴散
    const n = 150, sg = new THREE.InstancedBufferGeometry(); const pl = new THREE.PlaneGeometry(1, 1); sg.index = pl.index; sg.setAttribute('position', pl.attributes.position); sg.setAttribute('uv', pl.attributes.uv); sg.setAttribute('normal', pl.attributes.normal); const o = new Float32Array(n * 4), o2 = new Float32Array(n * 2)
    for (let i = 0; i < n; i++) { const c = this.chimneys[i % 7]; o.set([c.p.x + Math.sin(c.h * .35 + spots[i % 7][0]) * .35, c.p.y + c.h - .15, c.p.z + Math.cos(c.h * .3 + spots[i % 7][1]) * .3, r()], i * 4); o2.set([r(), c.r], i * 2) }
    sg.setAttribute('o', new THREE.InstancedBufferAttribute(o, 4)); sg.setAttribute('o2', new THREE.InstancedBufferAttribute(o2, 2)); sg.instanceCount = n
    const sm = sea(new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: 1, color: 0x5a5650 }), { key: 'smoke', caustic: false, uniforms: this.ventU, vertPars: 'attribute vec4 o; attribute vec2 o2; varying vec3 vK; uniform float uPow;', fragPars: 'varying vec3 vK;',
      vert: `float l=fract(o.w+uTime*(.085+.05*o2.x)); float s=(.45+l*5.4)*o2.y*(.7+uPow*.3); vec3 c=o.xyz+vec3(sin(l*7.+o.w*20.)*l*1.1+l*l*3.2,l*15.*uPow,cos(l*6.+o2.x*20.)*l*1.1); vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),Up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float a=o2.x*6.+l*1.5; vec2 pq=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy; transformed=c+(R*pq.x+Up*pq.y)*s; vK=vec3(position.xy*2.,(1.-l)*smoothstep(0.,.04,l)); vNormal=normalize(vec3(position.xy*.8,1.));`,
      mapCode: `float rr=length(vK.xy); float nz=texture2D(uCaus,vK.xy*.21+vK.z).g*.9; float al=smoothstep(1.,.15,rr+nz*.45)*vK.z*.62; if(al<.01)discard; diffuseColor.a=al; diffuseColor.rgb*=.55+nz;` })
    this.smoke = new THREE.Mesh(sg, sm) as any; this.smoke.frustumCulled = false; this.smoke.renderOrder = 3; this.group.add(this.smoke)
    // 管蟲：白色蟲管＋紅色羽狀鰓冠，光照或手臂靠近時會縮回
    const wt = tube([V(0, 0, 0), V(.05, .5, .02), V(-.03, 1, .05)], .045, .055, 6, 7); paint(wt, (q) => new THREE.Color(.86, .82, .72).multiplyScalar(.45 + q.y * .55)); wt.setAttribute('aux', new THREE.BufferAttribute(new Float32Array(wt.attributes.position.count), 1))
    const pl2: THREE.BufferGeometry[] = [wt.toNonIndexed()]; for (let i = 0; i < 9; i++) { const g = new THREE.PlaneGeometry(.075, .36, 1, 4).translate(0, .18, 0); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k) / .36; p.setXYZ(k, p.getX(k) * (1 - y * .55), p.getY(k), .035 + Math.sin(y * 2.6) * .07) } g.rotateY(i / 9 * 6.28); g.translate(-.03, .97, .05); g.computeVertexNormals(); paint(g, (q) => new THREE.Color(.85, .05, .035).lerp(new THREE.Color(1, .22, .16), clamp((q.y - 1) * 2.4))); g.setAttribute('aux', new THREE.BufferAttribute(new Float32Array(p.count).fill(1), 1)); pl2.push(g.toNonIndexed()) }
    const wg = merge(pl2); const L: THREE.Matrix4[] = []; const col: number[] = []
    for (let c = 0; c < 17; c++) { const a = r() * 6.28, d = 3.4 + r() * 8, cx = VENT.x + Math.cos(a) * d, cz = VENT.z + Math.sin(a) * d; const m = 14 + Math.floor(r() * 16); this.wormP.push(V(cx, height(cx, cz) + 1, cz)); for (let i = 0; i < m; i++) { const b = r() * 6.28, e = Math.sqrt(r()) * .95, x = cx + Math.cos(b) * e, z = cz + Math.sin(b) * e, s = .8 + r() * 1; L.push(new THREE.Matrix4().compose(V(x, height(x, z) - .1, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(b) * e * .5 + (r() - .5) * .25, r() * 6.28, -Math.cos(b) * e * .5, 'YXZ')), V(1.25, s, 1.25))); col.push(c) } }
    this.ret = new THREE.InstancedBufferAttribute(new Float32Array(L.length), 1); wg.setAttribute('ret', this.ret); this.wormCluster = col
    this.worms = new THREE.InstancedMesh(wg, sea(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .6 }), { key: 'worm', line: .3, fragPars: 'varying float vWy;', mapCode: '#include <map_fragment>\n if(vWy<1.02){ float w=vWy*17.+sin(vWy*5.)*1.2, rg=abs(fract(w)-.5)*2.; diffuseColor.rgb*=mix(.62,1.08,smoothstep(.0,.35,rg))*(.86+.14*sin(vWy*61.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.20,.09),.45*smoothstep(.5,.0,vWy)); }', vertPars: 'attribute float aux; attribute float ret; varying float vWy;', vert: 'vWy=position.y; transformed.y-=aux*ret*.42; transformed.xz*=1.-aux*ret*.55; transformed.x+=aux*(1.-ret)*sin(uTime*1.3+instanceMatrix[3].x*7.+position.y*4.)*.025;' }), L.length); L.forEach((m, i) => this.worms.setMatrixAt(i, m)); this.worms.frustumCulled = false; this.group.add(this.worms)
    // 潛鎧蝦
    const crab = (lo: boolean) => { const cg: THREE.BufferGeometry[] = [xf(new THREE.SphereGeometry(.1, lo ? 6 : 10, lo ? 4 : 7), [0, .07, 0], [0, 0, 0], [1, .55, 1.35]), xf(new THREE.SphereGeometry(.07, lo ? 5 : 8, lo ? 3 : 6), [0, .05, .14], [.3, 0, 0], [1.1, .5, 1])]; for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) cg.push(tube([V(s * .07, .06, -.05 + i * .06), V(s * .2, .13, -.08 + i * .09), V(s * .27, 0, -.1 + i * .12)], .014, .006, lo ? 2 : 4, lo ? 3 : 4)); cg.push(tube([V(s * .06, .06, -.1), V(s * .17, .1, -.2), V(s * .1, .05, -.36)], .022, .018, lo ? 2 : 5, lo ? 3 : 5), xf(new THREE.ConeGeometry(.034, .14, lo ? 3 : 6), [s * .085, .05, -.42], [-1.6, 0, 0])) } return merge(cg) }
    const N = 210, cl: Inst = { n: N, mats: new Float32Array(N * 16), cols: new Float32Array(N * 3).fill(1) }
    for (let i = 0; i < N; i++) { const c = this.chimneys[i % 5], a = r() * 6.28, onG = i % 3 === 0, e = c.r * 1.3 + r() * 2.1, f = r() * .55; const x = c.p.x + Math.cos(a) * (onG ? e : c.r * (1.32 - f)), z = c.p.z + Math.sin(a) * (onG ? e : c.r * (1.32 - f)); const y = onG ? height(x, z) : c.p.y + c.h * f; const u = onG ? normalAt(x, z) : V(Math.cos(a), .25, Math.sin(a)).normalize(); new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), u).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), r() * 6.28)), V(1, 1, 1).multiplyScalar(.8 + r() * .7)).toArray(cl.mats, i * 16); if (i % 24 === 0) this.crabP.push(V(x, y, z)) }
    const cr = this.crabs = new Scatter(crab(false), sea(new THREE.MeshStandardMaterial({ color: 0xe9e2d6, roughness: .6 }), { key: 'crab', line: .2, vert: 'transformed.xz+=vec2(sin(uTime*.7+instanceMatrix[3].x*31.),cos(uTime*.5+instanceMatrix[3].z*27.))*.035;' }), cl, 42, N, false, crab(true)); this.group.add(cr.mesh); this.ventMeshes = [ch, this.smoke, this.worms, cr.mesh]
  }
  wormCluster: number[] = []; crabs!: Scatter; ventMeshes: THREE.Object3D[] = []; private cr: number[] = []
  private si = 0
  /** all＝換地點那一格全部重排；平常每格最多排兩種，不會擠在同一格 */
  update(dt: number, c: THREE.Vector3, dir: THREE.Vector3, sub: THREE.Vector3, lampOn: boolean, all = false) {
    const S = this.sets; for (let i = 0, m = 0; i < S.length && (all || m < 2); i++) { const s = S[this.si = (this.si + 1) % S.length]; if (s.stale(c, dir)) { s.update(c, dir); m++ } }
    const near = c.y < -440 && Math.hypot(c.x - VENT.x, c.z - VENT.z) < 110; for (const m of this.ventMeshes) m.visible = near; if (!near) return; if (all || this.crabs.stale(c, dir)) this.crabs.update(c, dir)
    let dirty = false; for (let i = 0; i < this.wormP.length; i++) { const p = this.wormP[i], d = p.distanceTo(sub), w = d < 3 || (lampOn && d < 4.6) ? 1 : 0; const prev = this.cr[i]; this.cr[i] = (this.cr[i] ?? 0) + (w - (this.cr[i] ?? 0)) * Math.min(1, dt * (w ? 9 : .5)); if (prev !== this.cr[i]) dirty = true } if (!dirty) return
    const a = this.ret.array as Float32Array; for (let i = 0; i < a.length; i++) a[i] = this.cr[this.wormCluster[i]]; this.ret.needsUpdate = true
  }
}

// ───────── 沉船「永海號」：斷成兩截的散裝貨輪 ─────────
export interface Box { radius: number; inv: THREE.Matrix4; m: THREE.Matrix4; h: THREE.Vector3 }
/** 沉船專用的光：海床上三盞打撈隊留下的工作燈、遠遠掃過來的探照燈、輪廓的水光。用算的，不增加真的燈（燈的數量一變，所有著色器都要重編） */
export const WLIT = { uWp: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] }, uWc: { value: [new THREE.Vector3(2.7, 2.8, 2.6), new THREE.Vector3(2.7, 2.8, 2.7), new THREE.Vector3(1.5, .85, .4)] }, uWk: { value: 1 } }
const WLIT_P = 'uniform vec3 uWp[3],uWc[3]; uniform float uWk;', WLIT_F = `{ vec3 wn=normalize(vSeaN), wv=normalize(cameraPosition-vSeaP); if(dot(wn,wv)<0.) wn=-wn; vec3 wl=vec3(0.);
  for(int i=0;i<3;i++){ vec3 l=uWp[i]-vSeaP; float d=length(l); wl+=uWc[i]*(.12+.88*max(dot(wn,l/d),0.))*exp(-d*.045)/(1.+d*d*.012); }
  { vec3 l=uLampP-vSeaP; float d=length(l); wl+=vec3(1.25,1.35,1.4)*uLampK*smoothstep(.86,.985,dot(-l/d,uLampD))*max(dot(wn,l/d),0.)*smoothstep(20.,44.,d)*exp(-d*.010); }
  gl_FragColor.rgb+=(diffuseColor.rgb*wl+vec3(.05,.26,.34)*pow(1.-max(dot(wn,wv),0.),3.5)*(.25+.75*smoothstep(-.3,.7,wn.y)))*uWk*(1.+2.4*smoothstep(16.,52.,distance(cameraPosition,vSeaP))); }`
export class Wreck {
  name = new THREE.Vector3(); group = new THREE.Group(); boxes: Box[] = []; vdr = new THREE.Group(); vdrPos = V(); strobe: THREE.Mesh; entrance = V()
  constructor(t: Tex) {
    const R = t.rust, mat = bumped(new THREE.MeshStandardMaterial({ map: R, roughness: .78, metalness: .25, side: THREE.DoubleSide, vertexColors: true }), 'rust', 1.1, { fragPars: WLIT_P, x: { frag: WLIT_F, uniforms: WLIT } }) as THREE.MeshStandardMaterial
    const W = 5.6, H = 8.6
    // 船殼截面：k 0(中段)→1(船艏尖)
    const hull = (z0: number, z1: number, bow: number, holes: number) => { const nz = 40, ny = 14, pos: number[] = [], uv: number[] = [], id: number[] = []; for (let j = 0; j <= nz; j++) { const tt = j / nz, z = lerp(z0, z1, tt), nar = bow ? Math.pow(clamp(1 - Math.pow(tt, bow)), .6) : 1; for (let i = 0; i <= ny * 2; i++) { const a = i / (ny * 2) * 2 - 1, s = Math.sign(a), q = Math.abs(a); let x, y; if (q < .4) { x = q / .4 * W * .82; y = Math.pow(q / .4, 6) * .9 } else { const k = (q - .4) / .6; x = W * (.82 + .18 * smooth(0, .3, k)); y = .9 + k * (H - .9) } const fl = bow ? lerp(nar, Math.min(1, nar + .32 * (y / H)), tt) : 1; const jag = j === 0 ? noise2(i * .9, 3 + z0) * 2.6 : 0, dn = noise3(x * .3, y * .35, z * .16) * .32; pos.push(s * x * fl + s * dn, y + (bow ? tt * tt * 1.8 : 0), z + jag); uv.push(z * .12, (q * 13 - 6) * .12) } }
      const w = ny * 2 + 1; for (let j = 0; j < nz; j++) for (let i = 0; i < ny * 2; i++) { const h = noise2(j * .33 + holes, i * .4); if (h > .62 && j > 1 && j < nz - 3) continue; const a = j * w + i; id.push(a, a + 1, a + w, a + 1, a + w + 1, a + w) }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals(); return paint(g, (p) => new THREE.Color().setScalar(.62 + .38 * smooth(0, 3, p.y))) }
    const bx = (w: number, h: number, d: number, p: [number, number, number], r: [number, number, number] = [0, 0, 0], c = 1) => { const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, n = g.attributes.normal; for (let i = 0; i < uv.count; i++) { const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)); uv.setXY(i, uv.getX(i) * (nx > .5 ? d : w) * .12, uv.getY(i) * (ny > .5 ? d : h) * .12) } paint(g, new THREE.Color(c, c, c)); return xf(g, p, r) }
    const rail = (x0: number, z0: number, x1: number, z1: number, y: number) => { const o: THREE.BufferGeometry[] = [], n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 1.5); for (let i = 0; i <= n; i++) { if (noise2(i * 1.7 + x0, z0) > .45) continue; const f = i / n; o.push(bx(.06, 1, .06, [lerp(x0, x1, f), y + .5, lerp(z0, z1, f)], [noise2(i, x0) * .3, 0, noise2(i, z0) * .2])) } for (const yy of [.5, 1]) o.push(bx(x1 === x0 ? .05 : Math.abs(x1 - x0), .05, x1 === x0 ? Math.abs(z1 - z0) : .05, [(x0 + x1) / 2, y + yy, (z0 + z1) / 2])); return o }
    /** 船名漆在船艏兩側：沿著船殼的弧面貼上去 */
    const nameplate = () => { const cv = document.createElement('canvas'); cv.width = 768; cv.height = 256; const c = cv.getContext('2d')!; c.fillStyle = '#e9ece8'; c.font = '900 232px "Noto Sans TC","Microsoft JhengHei",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 0; i < 3; i++) c.fillText('永海號'[i], 128 + i * 256, 136); c.globalCompositeOperation = 'destination-out'; /* 剝落的漆 */ const r = mulberry(9); for (let i = 0; i < 260; i++) { c.globalAlpha = .25 + r() * .6; c.beginPath(); c.ellipse(r() * 768, r() * 256, 2 + r() * r() * 26, 1 + r() * 9, r() * 3, 0, 7); c.fill() } const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
      const gs = [1, -1].map((s) => { const nx = 18, ny = 6, p: number[] = [], uv: number[] = [], id: number[] = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny, tt = s > 0 ? lerp(.80, .50, u) : lerp(.50, .80, u), k = lerp(.60, .87, v), y = .9 + k * (H - .9), z = tt * 24, nar = Math.pow(clamp(1 - Math.pow(tt, 2.4)), .6), fl = lerp(nar, Math.min(1, nar + .32 * (y / H)), tt), x = W * (.82 + .18 * smooth(0, .3, k)); p.push(s * (x * fl + .38), y + tt * tt * 1.8, z); uv.push(u, v) } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; id.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals(); return g })
      return new THREE.Mesh(merge(gs), sea(new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: .85, side: THREE.DoubleSide }), { key: 'wname', fragPars: WLIT_P, frag: WLIT_F, uniforms: WLIT })) }
    const mk = (gs: THREE.BufferGeometry[], pos: THREE.Vector3, rot: [number, number, number], cols: [number, number, number, number, number, number][]) => { const m = new THREE.Mesh(merge(gs), mat); m.position.copy(pos); m.rotation.set(...rot); m.castShadow = m.receiveShadow = true; m.updateMatrixWorld(); this.group.add(m); for (const [x, y, z, a, b, c] of cols) { const M = m.matrixWorld.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z)); this.boxes.push({ radius: Math.hypot(a,b,c), m: M, inv: M.clone().invert(), h: V(a, b, c) }) } return m }
    // 船尾段：駕駛台、煙囪、開口的貨艙
    const st: THREE.BufferGeometry[] = [hull(0, 26, 4, 5)]
    st.push(bx(W * 2, .16, 11, [0, H, 20.5]), bx(W * 2, .16, 1.3, [0, H, .8]), bx(1.4, .16, 14, [-W + .7, H, 8]), bx(1.4, .16, 14, [W - .7, H, 8]), bx(.2, 1.1, 13, [-W + 1.5, H + .5, 8]), bx(.2, 1.1, 13, [W - 1.5, H + .5, 8]), bx(W * 1.9, H, .18, [0, H / 2, 15.2], [0, 0, 0], .7))
    st.push(bx(9.4, 2.7, 6.4, [0, H + 1.4, 19.4]), bx(8.2, 2.6, 5, [0, H + 4, 19.8]), bx(9.8, .15, 5.8, [0, H + 5.4, 19.6]), bx(6.4, 2.3, 3.6, [0, H + 6.6, 19.4]), bx(7, .14, 4.2, [0, H + 7.8, 19.4]))
    for (const [y, w, z] of [[H + 1.6, 9.4, 16.17], [H + 4.2, 8.2, 17.27], [H + 6.8, 6.4, 17.57]] as const) for (let i = 0; i < 6; i++) st.push(bx(w / 6 - .35, .85, .08, [(i - 2.5) * w / 6, y, z], [0, 0, 0], .06))
    { const f = new THREE.CylinderGeometry(.95, 1.15, 4, 16, 1, true); st.push(xf(f, [0, H + 6, 23.6], [.1, 0, 0])); st.push(tube([V(0, H + 7.8, 19), V(.1, H + 11, 19), V(1.2, H + 13.6, 18.6)], .12, .06, 6, 6), bx(3, .1, .1, [.2, H + 11, 19], [0, .2, .15])) }
    st.push(...rail(-W, 15.5, -W, 25, H), ...rail(W, 15.5, W, 25, H))
    for (let i = 0; i < 7; i++) st.push(bx(.16, H - 1, .3, [-W + .35, H / 2 + .4, 1.5 + i * 2], [0, 0, 0], .6), bx(.16, H - 1, .3, [W - .35, H / 2 + .4, 1.5 + i * 2], [0, 0, 0], .6))
    // 貨艙內的貨物與倒塌鋼樑
    const r = mulberry(5); for (let i = 0; i < 9; i++) st.push(bx(1.4 + r(), 1.2 + r() * .7, 1.6 + r(), [(r() - .5) * 7, 1.6 + r() * .5, 5 + r() * 9], [r() * .4, r() * 3, r() * .5], .75)); st.push(bx(.28, .28, 11, [-1.5, 5.2, 7], [.42, .5, .1]), bx(.28, .28, 9, [2.6, 3.4, 10], [-.3, -.4, .3]))
    st.push(bx(1.3, .95, 1.3, [0, 1.25, 3.6], [0, .5, 0], .7)); const p1 = V(WRECK.x, WRECK.floor - 1.0, WRECK.z + 2), y1 = .42
    const stern = mk(st, p1, [0.03, y1, .16], [[-W, H / 2, 13, .35, H / 2, 13], [W, H / 2, 13, .35, H / 2, 13], [0, H, 20.5, W, .3, 5.6], [0, H / 2, 15.2, W, H / 2, .3], [0, .3, 13, W, .5, 13], [0, H + 2.7, 19.5, 4.7, 2.8, 3.2], [0, H + 6.6, 19.4, 3.3, 1.4, 2], [-W + .7, H, 8, .8, .3, 7], [W - .7, H, 8, .8, .3, 7]])
    // 船艏段：斷開後倒向右舷
    const bo: THREE.BufferGeometry[] = [hull(0, 24, 2.4, 11), bx(W * 1.9, .16, 7, [0, H + .4, 12]), bx(W * 2, .16, 2, [0, H, .9], [.2, 0, 0])]; bo.push(tube([V(0, H, 9.5), V(.2, H + 5, 9.4), V(.8, H + 8.5, 8.6)], .28, .14, 6, 8), tube([V(.2, H + 1, 9.5), V(2.5, H + 3.6, 5), V(5.4, H + 3, 1.6)], .16, .1, 8, 6), bx(1.6, 1, 1.4, [-1.6, H + .9, 13]), bx(1.6, 1, 1.4, [1.6, H + .9, 13]), ...rail(-W * .95, 9, -W * .5, 18, H + .7), ...rail(W * .95, 9, W * .5, 18, H + .7))
    const bow = mk(bo, V(WRECK.x + 6, WRECK.floor - 2.3, WRECK.z - 10), [.05, Math.PI + .95, .24], [[-W * .9, H / 2, 10, .4, H / 2, 10], [W * .9, H / 2, 10, .4, H / 2, 10], [0, .4, 11, W, .6, 11], [0, H + .3, 12, W * .8, .4, 4]])
    { const n = nameplate(); n.position.copy(bow.position); n.rotation.copy(bow.rotation); this.group.add(n); const at = (m: THREE.Mesh, p: THREE.Vector3, up: number) => { p.applyMatrix4(m.matrixWorld); p.y = height(p.x, p.z) + up; return p }
      this.name.set(5.2, 7.2, 15.5).applyMatrix4(bow.matrixWorld); WLIT.uWp.value[0].copy(at(bow, V(15, 3, 13), 1.3)); WLIT.uWp.value[1].copy(at(stern, V(-15, 3, 15), 1.3)); WLIT.uWp.value[2].copy(this.vdrPos.set(0, 5.5, 1).applyMatrix4(stern.matrixWorld)) }
    // 散落殘骸
    const db: THREE.BufferGeometry[] = []; for (const p of WLIT.uWp.value.slice(0, 2)) db.push(bx(.55, .4, .3, [p.x, p.y, p.z], [-.5, .4, 0]), ...[0, 2.1, 4.2].map((a) => bx(.05, 1.5, .05, [p.x + Math.cos(a) * .35, p.y - .75, p.z + Math.sin(a) * .35], [Math.sin(a) * .5, 0, -Math.cos(a) * .5]))) /* 工作燈的三腳架 */; for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = 8 + r() * 17, x = WRECK.x + Math.cos(a) * d, z = WRECK.z + Math.sin(a) * d - 3; db.push(bx(.3 + r() * 2.2, .08 + r() * .3, .5 + r() * 2.4, [x, height(x, z) + .1, z], [r() * .5, r() * 6, r() * .5], .8)) } const dm = new THREE.Mesh(merge(db), mat); dm.receiveShadow = true; this.group.add(dm)
    // 航行紀錄器（真的 VDR 是亮橘色膠囊）
    const org = sea(new THREE.MeshStandardMaterial({ color: 0xff4a08, roughness: .5 }), { key: 'org' }), wh = sea(new THREE.MeshStandardMaterial({ color: 0xe8ecef, roughness: .25, metalness: .1 }), { key: 'org' })
    const cap = new THREE.Mesh(new THREE.CapsuleGeometry(.26, .5, 8, 20), org), b1 = new THREE.Mesh(new THREE.CylinderGeometry(.268, .268, .1, 24), wh), b2 = b1.clone(); b1.position.y = .13; b2.position.y = -.13; const hd = new THREE.Mesh(new THREE.TorusGeometry(.14, .025, 8, 18, Math.PI), org); hd.position.y = .5
    this.strobe = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), sea(new THREE.MeshBasicMaterial({ color: 0xffffff }), { key: 'glow', add: true })); this.strobe.position.set(.2, .36, 0)
    this.vdr.add(cap, b1, b2, hd, this.strobe); this.vdrPos.set(0, 2.05, 3.6).applyMatrix4(stern.matrixWorld); this.vdr.position.copy(this.vdrPos); this.vdr.rotation.set(1.2, .4, .3); this.group.add(this.vdr)
    this.entrance.set(0, 4.6, -5).applyMatrix4(stern.matrixWorld)
  }
}

// ───────── 補給船「磐石號」：從水下看得到船底，水面上看得到甲板 ─────────
export function supportShip(t: Tex) {
  const g = new THREE.Group(), W = 5, pos: number[] = [], id: number[] = [], nz = 26, ny = 9
  for (let j = 0; j <= nz; j++) { const q = j / nz, z = lerp(-19, 19, q), b = Math.pow(clamp(1 - Math.pow(clamp((.28 - q) / .28), 2.1)), .7) * (q > .93 ? .97 : 1); for (let i = 0; i <= ny * 2; i++) { const a = i / ny - 1, s = Math.sign(a), k = Math.abs(a); const x = k < .45 ? k / .45 * .86 : .86 + .14 * smooth(.45, .8, k), y = k < .45 ? -2.6 + Math.pow(k / .45, 5) * .7 : lerp(-1.9, 2.4, (k - .45) / .55); const fl = Math.min(1, b + .28 * smooth(-1, 2.4, y) * (q < .28 ? 1 : 0)); pos.push(s * x * W * fl, y + (q < .3 ? Math.pow((.3 - q) / .3, 2) * 1.5 * smooth(-1, 2.4, y) : 0) + (q > .85 && y < -1 ? (q - .85) * 9 : 0), z) } }
  const w = ny * 2 + 1; for (let j = 0; j < nz; j++) for (let i = 0; i < ny * 2; i++) { const a = j * w + i; id.push(a, a + 1, a + w, a + 1, a + w + 1, a + w) }
  const c0 = nz * w; for (let i = 0; i < ny; i++) id.push(c0 + i, c0 + i + 1, c0 + ny * 2 - i, c0 + i + 1, c0 + ny * 2 - i - 1, c0 + ny * 2 - i)
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hg.setIndex(id); hg.computeVertexNormals(); paint(hg, (p) => p.y < -.15 ? new THREE.Color(.34, .05, .04) : p.y < .12 ? new THREE.Color(.85, .85, .85) : new THREE.Color(.03, .10, .17))
  const gs: THREE.BufferGeometry[] = [hg], bx = (a: number, b: number, c: number, p: [number, number, number], col: number, r: [number, number, number] = [0, 0, 0]) => gs.push(xf(paint(new THREE.BoxGeometry(a, b, c), col), p, r))
  bx(9.4, .2, 32, [0, 1.9, 2.4], 0x4d5a55); bx(7.6, 2.6, 9, [0, 3.2, -5], 0xe6e8e6); bx(6.6, 2.4, 6, [0, 5.7, -5.6], 0xe6e8e6); bx(7.4, .2, 7, [0, 7, -5.4], 0xd8dcda); bx(6.7, .95, 5.2, [0, 6, -5.7], 0x0b1418); bx(7.7, .7, 7.6, [0, 3.6, -5], 0x10191d); bx(.3, 4, .3, [0, 9, -4.6], 0xe6e8e6); bx(2.6, .16, .5, [0, 9.6, -4.6], 0xf2f2f2); bx(1.4, 2.4, 1.6, [-2, 8, -3], 0xd96a1e)
  // A 型吊架與絞車
  for (const s of [-1, 1]) gs.push(paint(tube([V(s * 3.4, 1.9, 15), V(s * 3.2, 5.5, 17), V(s * 2.4, 8, 19.4)], .32, .24, 8, 8), 0xe88a1c)); bx(5.4, .5, .5, [0, 8.05, 19.5], 0xe88a1c); gs.push(paint(xf(new THREE.CylinderGeometry(.9, .9, 1.8, 20), [0, 3, 11], [0, 0, Math.PI / 2]), 0x2c3236)); bx(2.6, 1, 2, [0, 2.4, 11], 0x59646a)
  for (const s of [-1, 1]) { gs.push(paint(tube([V(s * 4.6, 3, -10), V(s * 4.85, 2.95, 4), V(s * 4.8, 2.95, 18)], .04, .04, 10, 5), 0xf0f0f0)); for (let i = 0; i < 14; i++) bx(.05, 1.1, .05, [s * 4.75, 2.45, -9 + i * 2.05], 0xf0f0f0); gs.push(paint(xf(new THREE.TorusGeometry(.42, .14, 8, 18), [s * 3.84, 3.2, -3], [0, Math.PI / 2, 0]), 0xf05a1e)) }
  for (const s of [-1, 1]) { gs.push(paint(xf(new THREE.TorusGeometry(.85, .1, 8, 24), [s * 1.7, -2, 17.6]), 0x8a6a3a)); for (let i = 0; i < 4; i++) bx(.28, 1.5, .05, [s * 1.7, -2, 17.6], 0xa8823e, [0, .5, i * .785]) }
  const m = new THREE.Mesh(merge(gs), sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .48, metalness: .15, side: THREE.DoubleSide }), { key: 'ship' })); m.castShadow = m.receiveShadow = true; g.add(m); return g
}
