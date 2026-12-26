// 洋流：看得見的流帶（一條一個網格、一次繪製）、背流的岩石、潛艇的滑翔翼、乘流的鷂鱝
import * as THREE from 'three'
import { U, WATER_GLSL, sea } from './ocean'
import { clamp, damp, lerp, smooth } from './config'
import { height, rockGeo } from './world'
import { Ctx, Target, fin, loft, mirror } from './creatures'
import type { Ball } from './zones'
import { V, merge, mulberry, paint, tube, xf } from './util'

type V3 = THREE.Vector3
const UP = V(0, 1, 0), a1 = V(), a2 = V(), a3 = V(), m1 = new THREE.Matrix4(), q1 = new THREE.Quaternion(), s1 = V(1, 1, 1)
export interface StreamOpt { /** 半徑 */ R: number; /** 流速 */ S: number; /** 流絲數量 */ n: number; seed: number; /** 深處的流：帶一點生物光 */ deep?: boolean; /** 一陣一陣的 */ gust?: boolean; /** 這裡不畫流絲（背流處） */ skip?: (p: V3) => boolean }
export class Stream {
  P: V3[]; T: V3[]; L: number; R: number; S: number; mesh: THREE.Mesh; on = false; /** 潛艇在流帶的哪一格、離中心多遠 */ i = 0; d = 99; /** 陣流：0.3（弱）到 1.1（強） */ g = 1; private u = { uF: { value: 0 }, uG: { value: 1 }, uDeep: { value: 0 } }; private gust: boolean
  constructor(pts: number[][], o: StreamOpt) {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => V(p[0], p[1], p[2])), false, 'centripetal'), n = Math.max(8, Math.round(c.getLength() / 2)); this.P = c.getSpacedPoints(n); this.L = c.getLength(); this.T = this.P.map((_, i) => c.getTangentAt(i / n).normalize()); this.R = o.R; this.S = o.S; this.gust = !!o.gust; this.u.uDeep.value = o.deep ? 1 : 0
    // 流絲：細長的帶子，在著色器裡永遠轉向鏡頭；亮的一小段沿著流向跑
    const r = mulberry(o.seed), pos: number[] = [], tan: number[] = [], uv: number[] = [], aux: number[] = [], id: number[] = [], p = V(), q = V(), s = V(), b = V()
    for (let k = 0; k < o.n; k++) {
      const len = 9 + r() * 20, a0 = r() * (this.L - len * .6) - len * .2, an = r() * 6.283, tw = (r() - .5) * .05, rr = Math.sqrt(.05 + r() * .95) * o.R, soft = k % 6 === 0, w = soft ? .16 + r() * .22 : .010 + r() * r() * .022, ph = r(), N = Math.max(10, Math.min(24, Math.round(len / 1.35))); let bad = false; const base = pos.length / 3
      for (let i = 0; i <= N; i++) { const a = clamp((a0 + len * i / N) / this.L); c.getPointAt(a, p); c.getTangentAt(a, q); s.crossVectors(q, UP).normalize(); b.crossVectors(s, q); const e = an + tw * (len * i / N), f = rr * (1 + .10 * Math.sin(i * .35 + k)); p.addScaledVector(s, Math.cos(e) * f).addScaledVector(b, Math.sin(e) * f); if (o.skip?.(p) || p.y > -.6 || p.y < height(p.x, p.z) + .4) bad = true
        for (const v of [-1, 1]) { pos.push(p.x, p.y, p.z); tan.push(q.x, q.y, q.z); uv.push(i / N, v); aux.push(ph, w, len * (soft ? -1 : 1)) } }
      if (bad) { pos.length = tan.length = aux.length = base * 3; uv.length = base * 2; continue } for (let i = 0; i < N; i++) { const j = base + i * 2; id.push(j, j + 2, j + 1, j + 1, j + 2, j + 3) }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('tan', new THREE.Float32BufferAttribute(tan, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aux', new THREE.Float32BufferAttribute(aux, 3)); g.setIndex(id); g.computeBoundingSphere()
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...this.u } as any, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `attribute vec3 tan,aux; varying vec2 vU; varying vec3 vA; varying vec3 vP; void main(){ vec3 v=position-cameraPosition; float d=length(v); vec3 s=normalize(cross(tan,v)+1e-5); vP=position+s*uv.y*aux.y*(1.+d*(aux.z<0.?.01:.055)); vU=uv; vA=aux; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `varying vec2 vU; varying vec3 vA,vP; uniform float uF,uG,uDeep; ${WATER_GLSL} void main(){ float d=distance(vP,cameraPosition), sf=step(vA.z,0.), m=fract(vU.x-uF/abs(vA.z)+vA.x), h=smoothstep(.0,.72,m)*smoothstep(1.,.80,m), e=1.-vU.y*vU.y; float a=mix((.10+h*1.0)*e,(.35+h)*e*e*.11,sf)*smoothstep(0.,.22,vU.x)*smoothstep(1.,.78,vU.x)*smoothstep(1.5,mix(7.,10.,sf),d)*(1.-smoothstep(58.,98.,d))*(.30+.80*uG); float am=dot(uAmb,vec3(.33)); vec3 c=(uAmb*.9+vec3(am)*1.3+.03)*.85+mix(vec3(0.),vec3(.05,.42,.62)*(.35+h*.9),uDeep); gl_FragColor=vec4(c*a*exp(-uAbs*d*.8),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); this.mesh.renderOrder = 5; this.mesh.visible = false
  }
  /** 找出離 p 最近的一格（每格一次） */
  find(p: V3) { let b = 1e9, k = 0; const P = this.P; for (let i = 0; i < P.length; i++) { const x = P[i].x - p.x, y = P[i].y - p.y, z = P[i].z - p.z, d = x * x + y * y + z * z; if (d < b) { b = d; k = i } } this.i = k; a1.subVectors(p, P[k]); const f = a1.dot(this.T[k]); this.d = k === 0 && f < -2 ? 99 : k === P.length - 1 && f > 2 ? 99 : Math.sqrt(Math.max(0, b - f * f)); return this.d }
  /** 沿著流帶第 s 公尺的位置 */
  at(s: number, o: V3) { const n = this.P.length - 1, f = clamp(s / this.L) * n, i = Math.min(n - 1, Math.floor(f)); return o.lerpVectors(this.P[i], this.P[i + 1], f - i) }
  dir(s: number, o: V3) { const n = this.P.length - 1, f = clamp(s / this.L) * n, i = Math.min(n - 1, Math.floor(f)); return o.lerpVectors(this.T[i], this.T[i + 1], f - i).normalize() }
  get s() { return this.i / (this.P.length - 1) * this.L }
  /** ride：正搭著這條流時，亮絲跑慢一點，從旁邊掠過去才有速度感 */
  tick(dt: number, t: number, ride: boolean, cam: V3) { if (this.gust) { const p = (t / 7.6) % 1; this.g = lerp(.28, 1.1, smooth(.44, .56, p) * (1 - smooth(.94, 1, p))) } this.u.uG.value = this.gust ? this.g : 1; this.u.uF.value += dt * this.S * this.g * (ride ? .3 : 1); const s = this.mesh.geometry.boundingSphere!; this.mesh.visible = this.on && s.center.distanceTo(cam) < s.radius + 98 }
}

/** 流裡的大石頭：背流那一側水是靜的 */
export class Rocks {
  mesh: THREE.Mesh; balls: Ball[] = []
  constructor(list: [number, number, number, number][], mat: THREE.Material, seed: number) { const gs: THREE.BufferGeometry[] = []; list.forEach(([x, z, r, h], i) => { const y0 = height(x, z), g = rockGeo(seed + i, 4), y = y0 + h * .42; gs.push(xf(g, [x, y, z], [0, i * 2.1, 0], [r, h * .92, r])); this.balls.push({ p: V(x, y, z), r: V(r * .92, h * .62, r * .92) }) }); const g = merge(gs); g.computeVertexNormals(); g.deleteAttribute('uv'); this.mesh = new THREE.Mesh(g, mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.visible = false }
}

// ───────── 滑翔翼：平常收在艇身兩側，打開後靠自己的重量往前滑，也接得住洋流 ─────────
export class Wings {
  o = new THREE.Group(); on = false; /** 張開的程度 0–1 */ k = 0; private w: THREE.Group[] = []; private led: THREE.MeshBasicMaterial; private tip: THREE.Mesh[] = []; private big = -1
  constructor() {
    const m = sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .34, metalness: .15, side: THREE.DoubleSide }), { key: 'wing' }), Y = new THREE.Color(0xe9a21c), W = new THREE.Color(0xd9e0df), D = new THREE.Color(0x1b262b); this.led = sea(new THREE.MeshBasicMaterial({ color: 0x5dffd0 }), { key: 'glow', add: true })
    for (const s of [-1, 1]) { // 翼根在艇身旁，翼面往外、微微後掠，翼尖上翹
      const g = new THREE.Group(), pos: number[] = [], id: number[] = [], nu = 12, nv = 10, S = 2.75; for (const f of [1, -1]) { const b = pos.length / 3; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const v = j / nv, u = i / nu, ch = lerp(1.15, .42, Math.pow(v, 1.2)), th = .16 * (1 - v * .75) * Math.pow(Math.sin(Math.PI * Math.pow(u, .62)), .8); pos.push(s * v * S, f * th * .5 + Math.pow(v, 4) * .34, -.42 + v * .62 + u * ch) } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b + j * (nu + 1) + i; if (f * s > 0) id.push(a, a + nu + 1, a + 1, a + 1, a + nu + 1, a + nu + 2); else id.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1) } }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(id); G.computeVertexNormals(); paint(G, (p) => { const v = Math.abs(p.x) / S; return v > .90 ? Y : v > .80 && v < .84 ? D : v < .10 ? D : W })
      const hub = paint(xf(new THREE.CylinderGeometry(.17, .17, .5, 18), [s * .02, 0, .05], [Math.PI / 2, 0, 0]), D), M = new THREE.Mesh(merge([G, hub]), m); M.castShadow = true; const L = new THREE.Mesh(tube([V(s * .35, .03, -.30), V(s * 1.5, .05, -.05), V(s * S * .97, .32, .22)], .017, .012, 10, 5), this.led); g.add(M, L); g.position.set(s * .92, .30, .15); this.o.add(g); this.w.push(g); this.tip.push(L) }
    this.o.visible = false; this.set(0)
  }
  /** 升級越多翼展越長 */
  size(lv: number) { if (lv === this.big) return; this.big = lv; for (const g of this.w) g.scale.set(1 + lv * .16, 1, 1 + lv * .07) }
  private set(k: number) { const e = k * k * (3 - 2 * k); this.w.forEach((g, i) => { const s = i ? 1 : -1; g.rotation.set(0, -s * (1 - e) * 1.42, s * lerp(-.55, .07, e)) }); this.o.visible = k > .01 }
  update(dt: number, charge: number, t: number) { const k = clamp(this.k + (this.on ? dt / .55 : -dt / .45)); if (k !== this.k) { this.k = k; this.set(k) } if (this.o.visible) this.led.color.setRGB(.36, 1, .82).multiplyScalar(charge > 0 ? 2.2 + 2.4 * (.5 + .5 * Math.sin(t * 9)) : 1.1) }
}

// ───────── 斑點鷂鱝：一小隊，像鳥一樣拍翼，跟著洋流 ─────────
export class Rays {
  mesh: THREE.InstancedMesh; n = 5; p: V3[]; v: V3[]; t: Target; private ph: THREE.InstancedBufferAttribute; private to = V()
  constructor() {
    const S = 1.15, pos: number[] = [], id: number[] = [], nu = 12, nv = 16; for (const f of [1, -1]) { const b = pos.length / 3; for (let j = -nv; j <= nv; j++) for (let i = 0; i <= nu; i++) { const v = Math.abs(j) / nv, u = i / nu, ch = 1.02 * Math.pow(1 - v, .62) + .05, le = .52 - v * .62 + v * v * .06, th = (.17 * Math.pow(1 - v, 2) + .012) * Math.pow(Math.sin(Math.PI * Math.pow(u, .7)), .75); pos.push(j / nv * S, f * th - (f < 0 ? 0 : 0), le - u * ch) } const w = nu + 1; for (let j = 0; j < nv * 2; j++) for (let i = 0; i < nu; i++) { const a = b + j * w + i; if (f > 0) id.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); else id.push(a, a + 1, a + w, a + 1, a + w + 1, a + w) } }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(id); G.computeVertexNormals(); const D = new THREE.Color(.018, .026, .042), B = new THREE.Color(.78, .82, .82); paint(G, (_, n) => (n.y > -.05 ? D : B))
    const head = paint(loft(.62, [[0, .05, .02, .05], [.10, .11, .05, .10], [.3, .17, .09, .14], [.7, .19, .12, .17], [1, .10, .08, .14]], 9, 7), (p, n) => (n.y < .25 && p.y > -.04 ? D : B)) /* 放樣的面朝內，法線是反的 */; head.translate(0, .03, .48); const eyes = mirror((s) => paint(xf(new THREE.SphereGeometry(.028, 8, 6), [s * .098, .055, .52]), 0x050607))
    const tail = paint(tube([V(0, .03, -.46), V(.02, .05, -1.4), V(-.03, .02, -2.7)], .026, .006, 12, 5), D), dor = paint(fin([0, .05, -.42], [0, .04, -.55], [0, .15, -.62], [0, .17, -.52], .01, 2, 2), D), g = merge([G, head, ...eyes, tail, dor]); this.ph = new THREE.InstancedBufferAttribute(new Float32Array(this.n), 1); g.setAttribute('ph', this.ph)
    const m = sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42, side: THREE.DoubleSide }), { key: 'eray', vertPars: 'attribute float ph; varying vec3 vO,vON;', vert: 'vO=position; vON=objectNormal; { float w=clamp(abs(position.x)/1.15,0.,1.); transformed.y+=(sin(ph-w*1.15)*.46*w*w+sin(ph)*-.05); transformed.x*=1.-.10*w*max(0.,sin(ph-w)); float tl=smoothstep(-.5,-2.7,position.z); transformed.x+=tl*.22*sin(ph*.6-tl*3.); }',
      fragPars: 'varying vec3 vO,vON; float hsh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); }', mapCode: '#include <map_fragment>\n if(vON.y>.0&&vO.z>-.62){ vec2 q=vO.xz*9.5, c=floor(q); float sp=0.; for(int i=0;i<4;i++){ vec2 e=c+vec2(float(i-(i/2)*2),float(i/2))-vec2(fract(q.x)<.5?1.:0.,fract(q.y)<.5?1.:0.); vec2 o=e+.5+.32*(vec2(hsh(e),hsh(e+7.7))-.5); sp=max(sp,1.-smoothstep(.06+.20*hsh(e+3.),.20+.20*hsh(e+3.),length(q-o))); } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.55,.55)/max(vColor.rgb,vec3(.004)),sp*smoothstep(.62,.30,vO.z)); }' })
    this.mesh = new THREE.InstancedMesh(g, m, this.n); this.mesh.frustumCulled = false; this.mesh.castShadow = false; this.p = Array.from({ length: this.n }, () => V(0, -500, 0)); this.v = this.p.map(() => V(0, 0, 1)); this.t = { id: 'eagleray', pos: this.p[0], r: 1.3, on: false }; this.mesh.visible = false
  }
  show(v: boolean) { this.t.on = v; this.mesh.visible = v }
  put(p: V3, d: V3) { this.p.forEach((q, i) => { q.copy(p); q.x += (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 2.2; q.y += (i % 3) * .7; this.v[i].copy(d) }) }
  /** 陪著潛艇飛：st 是正在搭的流；沒有就在 home 附近繞 */
  update(dt: number, x: Ctx, st: Stream | null, home: V3) {
    if (!this.t.on) return; const A = this.ph.array as Float32Array, w = this.to, sp0 = x.subV.length()
    for (let i = 0; i < this.n; i++) { const p = this.p[i], v = this.v[i]; let sp = 3.4; if (st && st.d < st.R + 5) { const s = Math.min(st.L, st.s + 9 + (i % 3) * 4.5), sd = (i % 2 ? 1 : -1) * (2.6 + Math.ceil(i / 2) * 1.5); st.at(s, w); st.dir(s, a2); a3.crossVectors(a2, UP).normalize(); w.addScaledVector(a3, sd + Math.sin(x.t * .5 + i) * .8); w.y += 1.4 + Math.sin(x.t * .7 + i * 2) * .9; const l = p.distanceTo(w); sp = clamp(l * 1.1, 2.5, sp0 + 9) } else { const a = x.t * .16 + i * .28; w.set(home.x + Math.cos(a) * (9 + i), home.y + Math.sin(a * 1.7 + i) * 2, home.z + Math.sin(a) * (9 + i)) }
      a1.subVectors(w, p); const l = a1.length() || 1; a1.multiplyScalar(1 / l); v.lerp(a1, 1 - Math.exp(-dt * 2.2)); if (v.lengthSq() < .01) v.set(0, 0, 1); v.normalize(); a2.subVectors(p, x.sub); const e = a2.length(); if (e < 3.4) p.addScaledVector(a2, (3.4 - e) / e * Math.min(1, dt * 3)); p.addScaledVector(v, sp * dt); const h = height(p.x, p.z) + 1.4; if (p.y < h) p.y = h; if (p.y > -1.2) p.y = -1.2
      A[i] += dt * (1.6 + sp * .28); m1.lookAt(v, a3.set(0, 0, 0), UP); q1.setFromRotationMatrix(m1); m1.compose(p, q1, s1); this.mesh.setMatrixAt(i, m1) }
    this.mesh.instanceMatrix.needsUpdate = true; this.ph.needsUpdate = true; this.mesh.visible = this.p[0].distanceTo(x.cam) < 95
  }
}
