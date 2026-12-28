import * as THREE from 'three'
import { ATMOS_PARS, G } from './atmos'
import { BEAM, CITY, boxes, roofOf } from './towers'
import { hyp } from '../core/math'

/** 樓影圖：每一點「多高以下照不到太陽」，太陽換位置時重算一次（一次掃描，幾毫秒） */
const SW = 664, SH = 496, CELL = 4, X0 = CITY.x0, Z0 = CITY.z0
const roofs = () => { const a = new Float32Array(SW * SH); for (let j = 0; j < SH; j++) for (let i = 0; i < SW; i++) a[j * SW + i] = roofOf(X0 + (i + .5) * CELL, Z0 + (j + .5) * CELL); return a }
let H: Float32Array | null = null
function cast(D: THREE.Vector3, out: Uint8Array) {
  H ??= roofs(); const S = new Float32Array(SW * SH), l = Math.max(Math.abs(D.x), Math.abs(D.z)) || 1, ux = D.x / l, uz = D.z / l, drop = D.y / l * CELL, alongX = Math.abs(D.x) >= Math.abs(D.z)
  const at = (i: number, j: number) => i < 0 || j < 0 || i >= SW || j >= SH ? CITY.y : Math.max(S[j * SW + i], H![j * SW + i])
  const A = alongX ? SW : SH, B = alongX ? SH : SW, up = (alongX ? ux : uz) > 0
  for (let p = 0; p < A; p++) { const a = up ? A - 1 - p : p, t = alongX ? uz : ux, f = Math.floor(t), w = t - f, n = a + (up ? 1 : -1)
    for (let b = 0; b < B; b++) { const u = alongX ? at(n, b + f) : at(b + f, n), v = alongX ? at(n, b + f + 1) : at(b + f + 1, n), i = alongX ? b * SW + a : a * SW + b; S[i] = Math.max(CITY.y, u + (v - u) * w - drop) } }
  for (let i = 0; i < S.length; i++) out[i] = Math.min(255, (S[i] - CITY.y) * .9)
}
const PARS = /* glsl */`uniform float uLit; uniform sampler2D tCast; ${ATMOS_PARS}
float hs(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
/** 太陽照不照得到：比這一點的影子高就是亮的 */
float sunAt(vec3 p){ float s = textureLod(tCast, (p.xz - vec2(${X0}.0, ${Z0}.0)) / vec2(${SW * CELL}.0, ${SH * CELL}.0), 0.0).r * 283.3 + ${CITY.y}.0; return smoothstep(-1.5, 3.0, p.y - s) * cloudShade(p.xz); }
float band(float x, float a, float b, float w){ w = max(w, 1e-3); return clamp((min(x + w * .5, b) - max(x - w * .5, a)) / w, 0.0, 1.0); }   // 方波的面積平均：遠看不閃
`
const WALL_V = /* glsl */`attribute vec4 iA, iB; varying vec3 vW; varying vec2 vU; flat varying float vK, vR, vT; flat varying vec3 vN; varying vec4 vF; flat varying vec4 vG;
${ATMOS_PARS}
void main(){ vec3 p = position; vW = vec3(iA.x + p.x * iB.x, iA.z + p.y * iA.w, iA.y + p.z * iB.y); vN = normal; vK = floor(iB.z); vR = fract(iB.z);
  float w = abs(vN.x) > .5 ? iB.y : iB.x; vU = vec2(((abs(vN.x) > .5 ? p.z : p.x) + .5) * w, p.y * iA.w); vT = iA.z + iA.w; vG = vec4(w, abs(vN.y) > .5 ? iB.y : iA.w, iA.xy); vF = atmosOf(vW - cameraPosition, cameraPosition); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`
const WALL_F = /* glsl */`varying vec3 vW; varying vec2 vU; flat varying float vK, vR, vT; flat varying vec3 vN; varying vec4 vF; flat varying vec4 vG; ${PARS}
void main(){
  vec3 V = normalize(vW - cameraPosition), N = vN; float dist = length(vW - cameraPosition), up = step(.5, N.y), h1 = hs(vG.zw * .13), h2 = hs(vG.zw * .29 + 7.0), night = uLit;
  vec3 wall = mix(vec3(.42, .39, .35), vec3(.60, .57, .52), h1), glass = mix(vec3(.035, .052, .066), vec3(.05, .055, .058), h2), emit = vec3(0.0); float win = 0.0, shine = 0.0;
  float bw = vK < .5 ? 1.6 : vK < 1.5 ? 3.3 : vK < 2.5 ? 6.5 : 3.7, fh = vK < .5 ? 3.9 : 3.3; bw = vG.x / max(1.0, floor(vG.x / bw + .5)); vec2 g = vU / vec2(bw, fh), id = floor(g), f = fract(g), w = fwidth(g); float far = smoothstep(.25, .75, max(w.x, w.y));
  if (up < .5) {
    vec4 R = vK < .5 ? vec4(.05, .97, .06, .95) : vK < 1.5 ? vec4(.20, .80, .30, .82) : vK < 2.5 ? vec4(.0, 1.0, .34, .80) : vec4(.14, .74, .26, .84);   // 帷幕、方窗、橫帶窗、公寓
    win = band(f.x, R.x, R.y, w.x) * band(f.y, R.z, R.w, w.y); win = mix(win, (R.y - R.x) * (R.w - R.z), far);
    if (vK > .5 && vK < 1.5) wall = mix(vec3(.50, .46, .40), vec3(.36, .37, .38), h1); else if (vK > 1.5 && vK < 2.5) wall = mix(vec3(.62, .61, .58), vec3(.46, .42, .37), h1); else if (vK > 2.5 && vK < 3.5) wall = mix(vec3(.40, .22, .15), vec3(.50, .33, .22), h1); else if (vK > 3.5 && vK < 4.5) wall = mix(vec3(.66, .64, .58), vec3(.52, .55, .54), h1); else if (vK > 4.5) { wall = vec3(.34, .34, .33); win = 0.0; } else wall = mix(vec3(.22, .24, .26), vec3(.34, .35, .35), h1);
    if (vK > 5.5) wall = vec3(.50, .48, .44);
    if (vK > 2.5 && vK < 4.5) {   // 陽台：每兩格凸出一條，底下有影子
      float b = step(.5, fract(id.x * .5 + h2)) * (1.0 - far); wall *= 1.0 - .45 * b * band(f.y, .0, .16, w.y); wall += .10 * b * band(f.y, .16, .24, w.y); }
    float hg = vK < 4.5 ? vU.y : 9.0; if (hg < 5.0 && vG.w > .0 && vT - vG.y < ${CITY.y + 1}.0) { win = max(win * .4, band(fract(vU.x / 5.5), .08, .92, w.x * bw / 5.5) * step(.6, hg) * step(hg, 4.2)); glass = vec3(.05); emit += mix(vec3(1.0, .62, .30), vec3(.75, .9, 1.0), step(.7, hs(vec2(floor(vU.x / 5.5), h1 * 99.0)))) * .75 * night * win; }   // 一樓店面
    // 雨蝕沿板縫、窗台下緣積灰，複用噪聲取樣擾動牆面法線。
    vec3 grain = textureLod(tNoise,vU*vec2(.047,.019)+h1,0.).rgb;
    wall *= .73 + .42*grain.g;
    if (dist < 118.) {
      float joint = band(f.y,.02,.05,w.y)+band(f.x,.0,.014,w.x);
      wall *= 1.-.25*joint-.18*band(f.y,R.z-.08,R.z,w.y)*band(f.x,R.x,R.y,w.x);
      N = normalize(N+vec3(grain.r-.5,grain.b-.5,grain.g-.5)*.14);
    }
    wall *= 1.-.22*(1.-smoothstep(.0,3.,vG.y-vU.y))*step(vK,4.5);
    float a = hs(id + floor(vG.zw) + vN.xz * 17.0), dens = vK < .5 ? .34 : vK < 2.5 ? .26 : .52, row = hs(vec2(id.y, vG.z)); dens *= .35 + 1.3 * step(.45, row) * (vK < 2.5 ? 1.0 : .5) + (vK > 2.5 ? .45 : 0.0); float on = step(a, dens * .62), avg = dens * .62;
    vec3 tint = mix(vec3(1.0, .58, .25), vK < 2.5 ? vec3(.72, .86, 1.0) : vec3(1.0, .78, .50), step(.45, hs(id * 1.7 + vG.z)));
    tint *= mix(vec3(.32,.47,.66),vec3(1.3,1.,.72),h2)*(.52+.70*h1);
    emit += win * night * mix(tint * on * (.45 + .75 * hs(id + 3.1)), vec3(1.0, .70, .42) * avg * .62, far) * .92; shine = win * (vK < .5 ? .62 : .42);
    if (dist < 65. && win > .5) {
      vec2 q = (f-R.xz)/(R.yw-R.xz);
      float fr = max(step(min(q.x,1.-q.x),.046),max(step(min(q.y,1.-q.y),.042),step(abs(q.x-.5),.015)));
      float recess = smoothstep(.0,.14,min(1.-q.y,min(q.x,1.-q.x)));
      wall = mix(wall,vec3(.075+.23*step(q.y,.05)),fr);
      win *= 1.-fr; emit *= (1.-fr)*recess;
      shine *= (.48+.64*a)*recess;
      glass *= (.4+.9*recess)*mix(.34,1.,step(a*.7,q.y));
    }
  } else {   // 屋頂：女兒牆、空調和天窗
    wall = vK > 5.5 ? vec3(.40, .37, .33) * (.7 + .5 * textureLod(tNoise, vW.xz * .9, 0.0).g) : mix(vec3(.23, .23, .225), vec3(.40, .37, .33), h1); wall *= .72 + .5 * textureLod(tNoise, vW.xz * .06, 0.0).b;
    if (vK < 4.5) { vec2 lp = vW.xz - vG.zw, hf = vG.xy * .5 - abs(lp), c = lp / 3.4, cf = abs(fract(c) - .5); float ed = min(hf.x, hf.y), q = hs(floor(c) + h1 * 91.0), nr = smoothstep(460.0, 200.0, dist); vec3 U = q < .06 ? vec3(.10, .14, .17) : vec3(.50, .50, .49) * (.55 + .9 * step(.5, fract(c.x * 6.0)));
      wall = mix(wall, U, step(q, .15) * step(2.6, ed) * step(cf.x, .36) * step(cf.y, .27) * nr); wall *= mix(1.0, mix(.52, 1.0, smoothstep(.4, 1.7, ed)), nr); wall = mix(wall, vec3(.52, .50, .46), step(ed, .4) * nr); } }
  float s = sunAt(vW + N * 3.0), nl = max(dot(N, uSunDir), 0.0), ao = mix(.42, 1.0, smoothstep(0.0, 52.0, vW.y - ${CITY.y}.0)); if (up > .5) ao = 1.0;
  vec3 c = wall * (uSunCol * nl * s * .3183 + (mix(uAmbGround, uAmbSky, N.y * .5 + .5) + skyLit(N)) * ao);
  if (up < .5) { vec3 r = reflect(V, N); r.y = abs(r.y) + .02; float fz = shine + (1.0 - shine) * pow(1.0 - max(dot(-V, N), 0.0), 5.0); vec3 sk = skyBase(normalize(r)) * mix(.55, 1.0, ao) + uSunCol * .05 * nl * s; c = mix(c, glass * (.5 + ao) + sk * clamp(fz, 0.0, 1.0) * .8, win); }
  c += emit + vec3(1.0, .56, .25) * night * .10 * exp(-(vW.y - ${CITY.y}.0) / 9.0) * (1.0 - up);   // 街燈往上暈
  if (vT > 250.0) c += vec3(.75, .9, 1.0) * night * .5 * smoothstep(222.0, 262.0, vW.y);
  gl_FragColor = vec4(mix(c, vF.rgb, vF.a), 1.0); }`
const GROUND_F = /* glsl */`varying vec3 vW; varying vec4 vF; ${PARS}
void main(){ vec2 q = vW.xz - vec2(${CITY.ox}.0, ${CITY.oz}.0); vec2 B = vec2(${CITY.bx}.0, ${CITY.bz}.0), id = floor(q / B + .5), d = q - id * B; float dist = length(vW - cameraPosition), w = fwidth(d.x) + fwidth(d.y);
  float rx = band(abs(d.x), -99.0, 5.6, w), rz = band(abs(d.y), -99.0, 5.6, w), road = max(rx, rz), walk = max(band(abs(d.x), -99.0, 9.0, w), band(abs(d.y), -99.0, 9.0, w)); float n = textureLod(tNoise, vW.xz * .02, 0.0).g, n2 = textureLod(tNoise, vW.xz * .11, 0.0).b;
  vec2 bl = floor(q / B); float park = step(abs(vW.x + 420.0), 146.0) * step(abs(vW.z - 2320.0), 106.0), green = max(park * (1.0 - .8 * walk), step(.84, hs(bl)) * .7 * (1.0 - walk));
  vec3 c = mix(vec3(.23, .225, .215), vec3(.33, .32, .30), n); c = mix(c, vec3(.075, .11, .035) * (.6 + n2), green); c = mix(c, vec3(.36, .35, .33), walk); c = mix(c, vec3(.070, .072, .076) * (.75 + .5 * n2), road);
  bool ns = abs(d.x) < abs(d.y); vec2 L = abs(d.x) < 5.6 ? vec2(d.x, vW.z) : vec2(d.y, vW.x); float cross2 = rx * rz, one = road * (1.0 - cross2);   // 車道：橫向位置、沿路位置
  if (abs(d.x) < 5.6 && abs(d.y) < 5.6) one = 0.0;
  float lw = fwidth(L.x), ln = band(abs(L.x), .0, .09, lw) * step(.5, fract(L.y / 9.0)); c = mix(c, vec3(.60, .58, .50), ln * one * .8 * smoothstep(260.0, 90.0, dist));
  float cw = one * step(8.2, abs(abs(d.x) < 5.6 ? d.y : d.x)) * step(abs(abs(d.x) < 5.6 ? d.y : d.x), 11.4) * step(.5, fract(L.x / 1.1)); c = mix(c, vec3(.62), cw * .75 * smoothstep(300.0, 120.0, dist));
  // 車流：每條路兩個方向，晚上看得到車燈
  float dir = L.x > 0.0 ? 1.0 : -1.0, st = hs(id * 3.7 + dir), v = 9.0 + 5.0 * st, sp = 34.0, u = (L.y * dir - uTime * v) / sp + st * 9.0, k = floor(u), a = hs(vec2(k, id.x * 7.0 + id.y * 13.0 + dir)), x = (fract(u) - .5) * sp, y = abs(L.x) - 2.7; float car = step(a, .55) * one, body = car * step(abs(x), 2.2) * step(abs(y), .95);
  c = mix(c, mix(vec3(.55, .54, .52), mix(vec3(.05, .055, .07), vec3(.42, .05, .04), step(.8, a * 1.8)), step(.35, a * 1.8)), body * smoothstep(420.0, 160.0, dist));
  float s = sunAt(vW + vec3(0.0, .4, 0.0)), ao = mix(.62, 1.0, walk * .5 + .5 * road); c *= uSunCol * max(uSunDir.y, 0.0) * s * .3183 + (uAmbSky + skyLit(vec3(0.0, 1.0, 0.0))) * ao * .72;
  if (uLit > .01) { float gl = exp(-((abs(x) - 2.4) * (abs(x) - 2.4) * .5 + y * y * 1.6)), bm = smoothstep(2.0, 5.0, x) * exp(-max(x - 2.0, 0.0) * .11 - y * y * .5);
    vec3 e = car * (gl * mix(vec3(1.3, .10, .05), vec3(1.4, 1.25, .95), step(0.0, x)) * 1.5 + bm * vec3(.55, .48, .34)); vec2 lp = vec2(abs(L.x) - 6.6, (fract(L.y / 30.0) - .5) * 30.0); e += vec3(1.0, .58, .24) * (.55 * exp(-dot(lp, lp) * .018) * max(walk, road) + .035); float avenue = step(.67,hs(floor(vec2(ns?id.x:id.y,dir)*.5)));
    c += e*uLit*mix(vec3(.45,.52,.79),vec3(1.45,1.1,.8),avenue); }
  gl_FragColor = vec4(mix(c, vF.rgb, vF.a), 1.0); }`
export class City {
  group = new THREE.Group(); private data = new Uint8Array(SW * SH); private tex: THREE.DataTexture; private uni: Record<string, THREE.IUniform>; private order: THREE.InstancedBufferGeometry[] = []; private walls: THREE.Mesh; beam: THREE.Mesh; private bu = { uA: { value: 0 } }; private key = ''; private o = -1; private next = { data: new Uint8Array(SW * SH), tex: null as unknown as THREE.DataTexture, key: '' }
  constructor() {
    const T = (d: Uint8Array) => { const t = new THREE.DataTexture(d as any, SW, SH, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; return t }; this.tex = T(this.data); this.next.tex = T(this.next.data); const U = this.uni = { ...G, uLit: { value: 0 }, tCast: { value: this.tex } }
    // 五個面的方塊；四種排法各照一個方向由近到遠，選和鏡頭同向的那份，擋住的樓就不用算
    const b = new THREE.BoxGeometry(1, 1, 1); b.translate(0, .5, 0); const ix = [...b.index!.array].filter((_, i) => Math.floor(i / 6) !== 3), L = boxes()
    for (const f of [(q: typeof L[0]) => q.x, (q: typeof L[0]) => -q.x, (q: typeof L[0]) => q.z, (q: typeof L[0]) => -q.z]) {
      const S = [...L].sort((p, q) => f(p) - f(q)), A = new Float32Array(L.length * 4), B = new Float32Array(L.length * 4); S.forEach((q, i) => { A.set([q.x, q.z, q.y, q.h], i * 4); B.set([q.w, q.d, q.k + Math.min(q.r, .99), 0], i * 4) })
      const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', b.attributes.position); g.setAttribute('normal', b.attributes.normal); g.setIndex(ix); g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(B, 4)); g.instanceCount = L.length; this.order.push(g)
    }
    this.walls = new THREE.Mesh(this.order[0], new THREE.ShaderMaterial({ uniforms: U, vertexShader: WALL_V, fragmentShader: WALL_F })); this.walls.frustumCulled = false
    const W = CITY.x1 - CITY.x0, D = CITY.z1 - CITY.z0, p = new THREE.PlaneGeometry(W, D, 20, 16); p.rotateX(-Math.PI / 2); p.translate((CITY.x0 + CITY.x1) / 2, CITY.y, (CITY.z0 + CITY.z1) / 2)
    const ground = new THREE.Mesh(p, new THREE.ShaderMaterial({ uniforms: U, vertexShader: `varying vec3 vW; varying vec4 vF; ${ATMOS_PARS} void main(){ vW = position; vF = atmosOf(vW - cameraPosition, cameraPosition); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`, fragmentShader: GROUND_F })); ground.renderOrder = .5
    const c = new THREE.CylinderGeometry(34, 9, 760, 28, 1, true); c.translate(BEAM.x, BEAM.top + 378, BEAM.z)
    this.beam = new THREE.Mesh(c, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...G, ...this.bu }, vertexShader: `varying vec3 vW; varying float vH; void main(){ vW = position; vH = uv.y; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float uA; varying vec3 vW; varying float vH; ${ATMOS_PARS} void main(){ vec3 n = normalize(vec3(vW.x - ${BEAM.x}.0, 0.0, vW.z - ${BEAM.z}.0)), d = normalize(cameraPosition - vW); float e = pow(abs(dot(n, normalize(vec3(d.x, 0.0, d.z)))), 2.2), m = textureLod(tNoise, vec2(vW.x * .01 + uTime * .01, vW.y * .004 - uTime * .02), 0.0).g; float hy = clamp((cameraPosition.y - ${BEAM.top}.0) / 760.0, 0.0, 1.0), q = length(cameraPosition.xz - vec2(${BEAM.x}.0, ${BEAM.z}.0)) / mix(9.0, 34.0, hy); gl_FragColor = vec4(vec3(.62, .80, 1.0) * uA * e * mix(1.0, .15, smoothstep(1.7, .7, q)) * (.25 + .5 * m) * (1.0 - .85 * vH) * smoothstep(0.0, .02, vH), 1.0); }` }))
    this.beam.frustumCulled = false; this.beam.renderOrder = 6; this.beam.visible = false; this.group.add(this.walls, ground, this.beam)
  }
  /** 太陽、天色換了：重算樓影和燈光 */
  mood(lit: number, beam: number, still = false) { const D = G.uSunDir.value, k = D.x.toFixed(3) + D.z.toFixed(3); this.uni.uLit.value = lit; this.bu.uA.value = beam; this.beam.visible = beam > 0; if (still) return; if (k !== this.key && k === this.next.key) this.swap(); if (k !== this.key) { this.key = k; cast(D, this.data); this.tex.needsUpdate = true } }
  /** 另一個時刻的樓影先算好送上晶片；swap 換過去，不在飛行中重算 */
  prime(D: THREE.Vector3, r: THREE.WebGLRenderer) { const k = D.x.toFixed(3) + D.z.toFixed(3), t = this.next; if (k === t.key || k === this.key) return; t.key = k; cast(D, t.data); t.tex.needsUpdate = true; r.initTexture(t.tex) }
  swap() { const t = this.next, o = { data: this.data, tex: this.tex, key: this.key }; if (!t.key) return; this.data = t.data; this.tex = t.tex; this.key = t.key; this.next = o; this.uni.tCast.value = this.tex }
  /** 轉向會換一組樓房排序。載入時一起畫過，避免首次轉向才上傳其餘三組。 */
  async warmOrders(draw: () => Promise<void>) {
    const extra = this.order.slice(1).map(g => new THREE.Mesh(g, this.walls.material))
    this.group.add(...extra)
    try { await draw() } finally { this.group.remove(...extra) }
  }
  frame(cam: THREE.Camera) { const e = cam.matrixWorld.elements, x = -e[8], z = -e[10], o = Math.abs(x) > Math.abs(z) ? x > 0 ? 0 : 1 : z > 0 ? 2 : 3; if (o !== this.o) { this.o = o; this.walls.geometry = this.order[o] } }
}
void hyp
