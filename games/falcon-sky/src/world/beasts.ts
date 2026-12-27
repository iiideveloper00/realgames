import { hyp } from '../core/math'
import * as THREE from 'three'
import { ATMOS_PARS, G } from './atmos'
import { heightAt } from './terrain'
import type { Beast, Meadow } from '../game/meadow'
import type { Falcon } from '../game/flight'

type P = { p: number[]; n: number[]; c: number[]; i: number[] }
/** 橢球：中心、半徑、顏色；bump 讓羊毛有起伏 */
function ball(b: P, [x, y, z]: number[], [rx, ry, rz]: number[], col: number[], nu: number, nv: number, bump = 0) {
  const o = b.p.length / 3
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const t = j / nv * Math.PI, a = i / nu * 6.28318, s = Math.sin(t), X = s * Math.cos(a), Y = Math.cos(t), Z = s * Math.sin(a), k = 1 + bump * Math.sin(i * 2.51 + j * 1.9) * s, l = hyp(X / rx, Y / ry, Z / rz), g = .72 + .28 * (Y * .5 + .5) + bump * .8 * Math.sin(i * 2.51 + j * 1.9); b.p.push(x + X * rx * k, y + Y * ry * k, z + Z * rz * k); b.n.push(X / rx / l, Y / ry / l, Z / rz / l); b.c.push(col[0] * g, col[1] * g, col[2] * g) }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = o + j * (nu + 1) + i; if (j) b.i.push(q, q + 1, q + nu + 1); if (j < nv - 1) b.i.push(q + 1, q + nu + 2, q + nu + 1) }
}
function leg(b: P, x: number, z: number, h: number, r: number, col: number[]) { const o = b.p.length / 3; for (let k = 0; k < 3; k++) { const a = k * 2.094, X = Math.cos(a), Z = Math.sin(a); b.p.push(x + X * r, h, z + Z * r, x + X * r * .7, 0, z + Z * r * .7); b.n.push(X, 0, Z, X, 0, Z); b.c.push(...col, ...col) } for (let k = 0; k < 3; k++) { const q = o + k * 2, w = o + (k + 1) % 3 * 2; b.i.push(q, w, q + 1, w, w + 1, q + 1) } }
function sheep() { const b: P = { p: [], n: [], c: [], i: [] }, W = [.80, .75, .65], D = [.085, .075, .07]; ball(b, [0, .62, -.05], [.31, .30, .52], W, 10, 7, .06); ball(b, [0, .80, .48], [.12, .13, .20], D, 7, 5); ball(b, [0, .90, .38], [.13, .10, .12], W, 6, 4); ball(b, [0, .60, -.56], [.07, .13, .06], W, 5, 3); for (const x of [-.15, .15]) { leg(b, x, .28, .42, .045, D); leg(b, x, -.34, .42, .045, D); ball(b, [x * 1.05, .86, .40], [.09, .025, .045], D, 4, 3) } return b }
function hare() { const b: P = { p: [], n: [], c: [], i: [] }, W = [.42, .29, .17], D = [.24, .16, .10], T = [.9, .88, .84]; ball(b, [0, .17, -.02], [.10, .105, .27], W, 9, 6); ball(b, [0, .185, -.19], [.12, .125, .15], W, 7, 5); ball(b, [0, .27, .25], [.06, .065, .105], W, 7, 5); ball(b, [0, .24, -.35], [.045, .055, .04], T, 5, 3); for (const x of [-1, 1]) { ball(b, [x * .032, .37, .13], [.02, .035, .115], D, 5, 4); leg(b, x * .055, .20, .13, .02, W); leg(b, x * .08, -.24, .13, .03, W); ball(b, [x * .08, .03, -.17], [.025, .025, .09], W, 4, 3) } return b }

/** 草地上的羊、野兔和影子：三次畫完。影子裡也有獵隼自己的，貼地飛時一路跟著你跑 */
export class Beasts {
  group = new THREE.Group(); private a: Float32Array[] = []; private b: THREE.InstancedInterleavedBuffer[] = []; private g: THREE.InstancedBufferGeometry[] = []
  constructor() {
    const cap = [36, 9, 72], geo = [sheep(), hare(), null]
    for (let k = 0; k < 3; k++) {
      const g = new THREE.InstancedBufferGeometry(), S = geo[k]
      if (S) { g.setAttribute('position', new THREE.Float32BufferAttribute(S.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(S.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(S.c, 3)); g.setIndex(S.i) } else { g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 2, 1, 0, 3, 2]) }
      const a = new Float32Array(cap[k] * 8), b = new THREE.InstancedInterleavedBuffer(a, 8); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iP', new THREE.InterleavedBufferAttribute(b, 4, 0)); g.setAttribute('iQ', new THREE.InterleavedBufferAttribute(b, 4, 4)); g.instanceCount = 0; this.a.push(a); this.b.push(b); this.g.push(g)
      const m = new THREE.Mesh(g, S ? new THREE.ShaderMaterial({ uniforms: { ...G },
        vertexShader: `attribute vec3 color; attribute vec4 iP, iQ; varying vec3 vC, vN, vW;
void main(){ float c = cos(iP.w), s = sin(iP.w), d = distance(cameraPosition, iP.xyz), k = iQ.y * mix(${k ? '1.35, 5.0' : '1.0, 2.8'}, smoothstep(18.0, 170.0, d)), pc = cos(iQ.w), ps = sin(iQ.w);
  vec3 p = position * k, n = normal; p.yz = vec2(p.y * pc - p.z * ps, p.y * ps + p.z * pc); n.yz = vec2(n.y * pc - n.z * ps, n.y * ps + n.z * pc); p.y += iQ.x * k;
  p = vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); vN = vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s); vC = color * iQ.z; vW = iP.xyz + p; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
        fragmentShader: `varying vec3 vC, vN, vW; ${ATMOS_PARS}
void main(){ vec3 n = normalize(vN); float sh = auxAt(vW.xz).r * cloudShade(vW.xz), l = max(dot(n, uSunDir) * .8 + .2, 0.0); vec3 V = normalize(cameraPosition - vW); float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0) * max(dot(-V, uSunDir) * .5 + .5, 0.0);
  vec3 c = vC * (uSunCol * (l + rim * .5) * sh * .34 + mix(uAmbGround, uAmbSky, n.y * .5 + .5) * .95); gl_FragColor = vec4(applyAtmos(c, vW - cameraPosition, cameraPosition), 1.0); }` }) : new THREE.ShaderMaterial({ uniforms: { ...G }, transparent: true, depthWrite: false,
        vertexShader: `attribute vec4 iP, iQ; varying vec2 vU; varying vec2 vK; varying vec3 vW;
void main(){ vU = position.xz; vK = iQ.zw; float c = cos(iP.w), s = sin(iP.w); vec2 q = vec2(position.x * iQ.x, position.z * iQ.y); vW = iP.xyz + vec3(q.x * c + q.y * s, .05, q.y * c - q.x * s); vec4 v = viewMatrix * vec4(vW, 1.0); v.xyz *= 1.0 - min(1.4 / length(v.xyz), .5); gl_Position = projectionMatrix * v; }`,
        fragmentShader: `varying vec2 vU; varying vec2 vK; varying vec3 vW; ${ATMOS_PARS}
void main(){ float a; if (vK.y < .5) a = smoothstep(1.0, .35, length(vU)); else { vec2 q = vU; float w = smoothstep(1.0, .72, abs(q.x)) * smoothstep(.30, .10, abs(q.y - .16 + abs(q.x) * .42)), b = smoothstep(1.0, .4, length(vec2(q.x * 7.0, q.y * 1.25))); a = max(w, b); }
  a *= vK.x * auxAt(vW.xz).r * cloudShade(vW.xz) * (1.0 - uStorm); if (a < .01) discard; gl_FragColor = vec4(applyAtmos(vec3(.012, .016, .012), vW - cameraPosition, cameraPosition), a); }` }))
      m.frustumCulled = false; m.visible = false; if (k === 2) m.renderOrder = 1; this.group.add(m)
    }
  }
  /** 載入時各畫一隻，第一次遇到才不會卡 */
  prime(p: THREE.Vector3) { for (let k = 0; k < 3; k++) { this.a[k].set([p.x, p.y, p.z, 0, k < 2 ? 0 : 1, 1, 1, 0]); this.b[k].clearUpdateRanges(); this.b[k].needsUpdate = true; this.g[k].instanceCount = 1 } }
  off() { for (const m of this.group.children) m.visible = false }
  update(M: Meadow, f: Falcon, seen: (p: THREE.Vector3) => boolean) {
    const n = [0, 0, 0], L = G.uSunDir.value, sl = Math.min(1 / Math.max(L.y, .2), 3.2), sa = Math.atan2(-L.x, -L.z)
    const put = (k: number, v: number[]) => { const o = n[k] * 8; if (o + 8 > this.a[k].length) return; this.a[k].set(v, o); n[k]++ }
    const pack = (k: number, B: Beast[]) => { for (const b of B) { if (b.y < -50 || !seen(at.set(b.x, b.y, b.z))) continue; const t = b.v > 2 ? Math.cos(M.beat * (k ? 13 : 11) + b.ph) * (k ? .32 : .14) : 0; put(k, [b.x, b.y - .02, b.z, b.a, b.h, b.size, b.tone, t]); const w = k ? .30 : .52, e = w * sl * .8; put(2, [b.x - L.x * e * .6, b.y, b.z - L.z * e * .6, sa, w, e + w * .4, .62, 0]) } }
    if (M.herdOn) pack(0, M.sheep); if (M.hareOn) pack(1, M.hares)
    // 獵隼的影子：順著陽光落在地上，越高越大越淡
    let t = f.agl / Math.max(L.y, .2), y = 0; for (let k = 0; k < 3; k++) { y = heightAt(f.pos.x - L.x * t, f.pos.z - L.z * t); t = (f.pos.y - y) / Math.max(L.y, .2) } if (y > 1 && t > 0 && t < 260) { const s = .62 + t * .012, k = Math.max(.12, .8 * (1 - t / 240)); put(2, [f.pos.x - L.x * t, y, f.pos.z - L.z * t, Math.atan2(f.vel.x, f.vel.z), s * (1.15 - .75 * f.tuck), s, k, 1]) }
    for (let k = 0; k < 3; k++) { this.g[k].instanceCount = n[k]; this.group.children[k].visible = n[k] > 0; if (n[k]) { this.b[k].clearUpdateRanges(); this.b[k].addUpdateRange(0, n[k] * 8); this.b[k].needsUpdate = true } }
  }
}
const at = new THREE.Vector3()
