import * as THREE from 'three'
import { G, damp } from '../core/g'
import { VOLC, volcH, ASH } from './terrain'
/** 火山灰原正前方的活火山：山體、岩漿流、煙柱、噴泉。只有人在灰原時才畫（多四次繪製），其他地方用天空裡的遠景就夠 */
const TAIL = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
const HAZE = 'uniform vec3 uFogCol, uFogSun, uSunDir; uniform vec4 uFogP; vec3 haze(vec3 c, vec3 w, float k){ vec3 d = normalize(w - cameraPosition); float sg = pow(max(dot(d, uSunDir), 0.0), 6.0); return mix(c, mix(uFogCol, uFogSun, sg * 0.85), k); }'
export class Volcano {
  group = new THREE.Group(); /** 噴發強度：平常 0.35，噴一下衝到 1 */ heat = 0.35; private hot = 0.35; private u = { uTime: G.uTime, uFogCol: G.uFogCol, uFogSun: G.uFogSun, uSunDir: G.uSunDir, uFogP: G.uFogP, uHot: { value: 0.35 }, uDim: { value: 1 } }
  constructor(puff: THREE.Texture) {
    // 山體：從灰原看得到的那一面細分多一點
    const A = 96, B = 34, P: number[] = [], Q: number[] = [], I: number[] = [], f = Math.atan2(ASH.x - VOLC.x, ASH.z - VOLC.z)
    for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const t = (i / A - 0.5) * 2, a = f + Math.PI * Math.sign(t) * Math.pow(Math.abs(t), 1.35), r = j < 5 ? 3 + j * 3.6 : 17 + (VOLC.r - 17) * Math.pow((j - 4) / (B - 4), 1.12), x = VOLC.x + Math.sin(a) * r, z = VOLC.z + Math.cos(a) * r; P.push(x, volcH(x, z) - 1.2 - (j === B ? 14 : 0), z); Q.push((a - f), r) }
    for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i, b = a + A + 1; I.push(a, b, a + 1, b, b + 1, a + 1) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('ar', new THREE.Float32BufferAttribute(Q, 2)); g.setIndex(I); g.computeVertexNormals()
    const N = 'float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }'
    const cone = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: this.u, vertexShader: 'attribute vec2 ar; varying vec2 vA; varying vec3 vW, vN; void main(){ vA = ar; vW = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vA; varying vec3 vW, vN; uniform float uTime, uHot; ${HAZE} ${N}
        /* 一條岩漿：從缺口往下蜿蜒，越往下越細越暗 */
        float vein(float a0, float len, float s){ float q = (vA.y - 14.0) / len; float w = a0 + (n(vec2(vA.y * 0.035 + s, s)) - 0.5) * 0.26 * smoothstep(0.0, 0.25, q) * mix(1.0, 0.30, clamp(q, 0.0, 1.0)) + (n(vec2(vA.y * 0.12, s + 4.0)) - 0.5) * 0.05; float d = abs(vA.x - w) * vA.y, W = mix(4.6, 1.1, clamp(q, 0.0, 1.0)); return smoothstep(W, W * 0.25, d) * smoothstep(1.0, 0.72, q) * 1.6 + exp(-d * 0.16) * 0.30 * smoothstep(1.0, 0.3, q); }
        void main(){ vec3 N_ = normalize(vN); if (N_.y < 0.0) N_ = -N_; float up = clamp(vW.y / ${VOLC.h.toFixed(1)}, 0.0, 1.0), rk = n(vec2(vA.x * 46.0, vA.y * 0.10)) * 0.6 + n(vec2(vA.x * 120.0, vA.y * 0.24)) * 0.4;
          vec3 c = mix(vec3(0.050, 0.044, 0.043), vec3(0.150, 0.135, 0.130), rk) * (0.42 + 1.7 * max(dot(N_, uSunDir), 0.0)) * (0.6 + 0.8 * N_.y); c += uFogCol * 0.12 * N_.y;
          float v = vein(-0.05, 205.0, 1.0) + vein(0.34, 150.0, 7.0) + vein(-0.42, 128.0, 13.0) + vein(0.15, 92.0, 19.0) * 0.8 + vein(-0.22, 74.0, 23.0) * 0.8; float fl = 0.55 + 0.9 * n(vec2(vA.x * 30.0, vA.y * 0.16 - uTime * 0.55)); vec3 lv = mix(vec3(1.5, 0.10, 0.008), vec3(5.2, 1.35, 0.16), clamp(v * 0.62 * fl, 0.0, 1.0)) * v * fl * (0.55 + 0.65 * uHot);
          float rim = smoothstep(30.0, 9.0, vA.y); lv += vec3(3.4, 0.62, 0.06) * rim * (0.35 + uHot * 1.1);
          c = haze(c, vW, mix(0.86, 0.34, smoothstep(0.02, 0.52, up)) * clamp(0.35 + uFogP.x * 90.0, 0.45, 1.0)); c += lv * mix(0.30, 1.0, smoothstep(0.0, 0.30, up)); gl_FragColor = vec4(c, 1.0);${TAIL}` }))
    // 煙柱：一疊慢慢往上滾的煙
    const n = 20, sd = new Float32Array(n * 4), pg = new THREE.InstancedBufferGeometry(); pg.index = new THREE.PlaneGeometry(1, 1).index; pg.attributes = new THREE.PlaneGeometry(1, 1).attributes; for (let i = 0; i < n; i++) sd.set([i / n, (i * 0.618) % 1, (i * 0.377) % 1, (i * 0.713) % 1], i * 4); pg.setAttribute('sd', new THREE.InstancedBufferAttribute(sd, 4)); pg.instanceCount = n
    const smoke = new THREE.Mesh(pg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...this.u, map: { value: puff } }, vertexShader: `attribute vec4 sd; varying vec2 vU; varying float vA, vL, vK; varying vec3 vW; uniform float uTime, uHot; void main(){ vU = uv; float u = fract(sd.x + uTime * 0.021), e = pow(u, 0.72); vec3 c = vec3(${VOLC.x.toFixed(1)}, ${(VOLC.h - 12).toFixed(1)}, ${VOLC.z.toFixed(1)}) + vec3((sd.y - 0.5) * (14.0 + 70.0 * e) + e * e * 120.0, e * 250.0, (sd.z - 0.5) * (14.0 + 70.0 * e) - e * e * 90.0);
        float s = mix(38.0, 175.0, e) * (0.8 + 0.5 * sd.w), r = sd.w * 6.28 + uTime * 0.05 * (sd.y - 0.5) + e * 1.5; vA = smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.55, u); vL = exp(-u * 9.0); vK = sd.z; vec4 v = viewMatrix * vec4(c, 1.0); vec2 p = position.xy * s; vec2 q = vec2(p.x * cos(r) - p.y * sin(r), p.x * sin(r) + p.y * cos(r)); v.xy += q; vW = c + vec3(0.0, q.y, 0.0); gl_Position = projectionMatrix * v; }`,
      fragmentShader: `varying vec2 vU; varying float vA, vL, vK; varying vec3 vW; uniform sampler2D map; uniform float uHot; ${HAZE} void main(){ vec4 t = texture2D(map, vU); float l = 0.55 + 0.75 * t.r * (0.6 + 0.4 * vK); vec3 c = mix(vec3(0.060, 0.052, 0.050), vec3(0.135, 0.120, 0.115), vK) * l + uFogCol * 0.16 * l; c += vec3(2.2, 0.42, 0.05) * vL * (0.25 + uHot * 0.9) * t.r; c = haze(c, vW, 0.24); gl_FragColor = vec4(c, t.a * vA * 0.86);${TAIL}` }))
    // 岩漿噴泉
    const m = 90, pp = new Float32Array(m * 3); for (let i = 0; i < m * 3; i++) pp[i] = (Math.sin(i * 91.7) * 43758.5) % 1; const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(pp.map(Math.abs), 3)); const px = { value: 800 }; this.px = px
    const jet = new THREE.Points(fg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...this.u, uPx: px }, vertexShader: `uniform float uTime, uHot, uPx; varying float vT; void main(){ float t = fract(position.x + uTime * (0.20 + position.y * 0.09)) * 5.6, a = position.z * 6.2832, v = (20.0 + 26.0 * position.y) * (0.45 + 0.75 * uHot), o = 3.0 + 9.0 * fract(position.y * 7.3); vec3 p = vec3(${VOLC.x.toFixed(1)}, ${(VOLC.h - 14).toFixed(1)}, ${VOLC.z.toFixed(1)}) + vec3(sin(a) * o * t, v * t - 7.6 * t * t, cos(a) * o * t); vT = t / 5.6; vec4 c = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * c; gl_PointSize = clamp(uPx * (1.9 + 2.2 * position.z) * (1.0 - vT * 0.6) / max(-c.z, 1.0), 1.5, 26.0); }`,
      fragmentShader: `varying float vT; uniform float uHot; void main(){ float a = smoothstep(0.5, 0.05, length(gl_PointCoord - 0.5)); gl_FragColor = vec4(mix(vec3(5.0, 1.7, 0.35), vec3(1.6, 0.16, 0.01), vT) * a * smoothstep(1.0, 0.7, vT) * (0.35 + uHot), 1.0);${TAIL}` }))
    cone.renderOrder = 2; smoke.renderOrder = 3; jet.renderOrder = 4; for (const o of [cone, smoke, jet]) { o.frustumCulled = false; o.matrixAutoUpdate = false } this.group.add(cone, smoke, jet); this.group.visible = false
  }
  private px: { value: number }
  /** 噴一下：山口更亮、噴泉更高，幾秒後慢慢退下來 */
  burst(k = 1) { this.hot = Math.max(this.hot, 0.35 + 0.65 * k) }
  update(dt: number, on: boolean, h: number) { this.group.visible = on; if (!on) return; this.hot = damp(this.hot, this.heat, 0.55, dt); this.u.uHot.value = damp(this.u.uHot.value, this.hot, 6, dt); this.px.value = h }
}
