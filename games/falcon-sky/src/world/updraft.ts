import * as THREE from 'three'
import { ATMOS_PARS, G } from './atmos'

/** 看得見的上升氣流：一道往上飄的金色草屑和微光，中心就是升得最快的地方；再加一圈細線，標出你現在轉的圈子 */
export class Updraft {
  group = new THREE.Group(); private col: THREE.Mesh; private ring: THREE.Mesh
  private u = { uP: { value: new THREE.Vector3() }, uK: { value: 0 }, uS: { value: 0 }, uV: { value: 6 }, uC: { value: new THREE.Color(1, .80, .46) } }
  private v = { uP: { value: new THREE.Vector4() }, uA: { value: new THREE.Vector2() }, uK: { value: 0 }, uS: { value: 0 } }
  constructor(n = 190, big = 9) {
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry(), a = new Float32Array((n + big) * 4); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv)
    for (let i = 0; i < n + big; i++) a.set([(i * .618034) % 1, (i * .754877) % 1, (i * .569840 + .3) % 1, i < n ? 0 : 1], i * 4); g.setAttribute('iS', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n + big
    const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide } as const
    this.col = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...add, uniforms: { ...G, ...this.u }, vertexShader: `attribute vec4 iS; uniform vec3 uP; uniform float uK, uV, uTime; varying vec2 vU; varying float vA, vB; void main(){
  float big = iS.w, span = mix(74.0, 60.0, big), h = fract(iS.x + uTime * uV * mix(1.0, .5, big) / span), y = (h - .42) * span, r = mix(.6 + 6.2 * iS.y * iS.y, 1.8 * iS.y, big), an = iS.z * 6.283 + uTime * (1.5 - .1 * r) + y * .06;
  vec3 c = uP + vec3(y * .1 + cos(an) * r, y, y * .016 + sin(an) * r); float d = distance(cameraPosition, c); vec3 f = normalize(cameraPosition - c), rt = normalize(cross(vec3(0.0, 1.0, 0.0), f)); float s = mix(.055 + .05 * iS.z, 5.2, big) * (1.0 + d * mix(.014, .004, big));
  vA = uK * smoothstep(0.0, .16, h) * smoothstep(1.0, .72, h) * mix(smoothstep(.8, 2.6, d), smoothstep(3.0, 9.0, d), big); vB = big; vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * viewMatrix * vec4(c + (rt * position.x + vec3(0.0, 1.0, 0.0) * position.y * mix(3.4, 2.2, big)) * s, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uS; varying vec2 vU; varying float vA, vB; void main(){ float d = dot(vU, vU), a = mix(exp(-d * 3.6), exp(-d * 3.0) * .055, vB) * step(d, 1.0) * vA; if (a < .004) discard; gl_FragColor = vec4(uC * a * (.55 + .75 * uS), 1.0); }` }))
    // 圈子：環帶，寬度跟著距離，亮的那一段在你身後
    const N = 72, P: number[] = [], I: number[] = []; for (let i = 0; i <= N; i++) { P.push(i / N, 0, -1, i / N, 0, 1); if (i) { const k = i * 2; I.push(k - 2, k - 1, k, k - 1, k + 1, k) } } const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); rg.setIndex(I)
    this.ring = new THREE.Mesh(rg, new THREE.ShaderMaterial({ ...add, uniforms: { ...G, ...this.v }, vertexShader: `uniform vec4 uP; uniform vec2 uA; varying float vT, vW; ${ATMOS_PARS} void main(){ float a = uA.x + uA.y * position.x * 6.2832; vec3 c = uP.xyz + vec3(sin(a) * uP.w, 0.0, cos(a) * uP.w); float w = .010 + distance(cameraPosition, c) * .0019;   // 永遠朝著鏡頭，遠的那一半才不會斷成虛線
  vT = position.x; vW = position.z; gl_Position = projectionMatrix * viewMatrix * vec4(c + normalize(cross(vec3(cos(a), 0.0, -sin(a)), c - cameraPosition)) * position.z * w, 1.0); }`,
      fragmentShader: `uniform float uK, uS; varying float vT, vW; void main(){ float a = uK * (1.0 - vW * vW) * mix(.62, .10, smoothstep(0.0, .85, vT)); gl_FragColor = vec4(mix(vec3(.75, .88, 1.0), vec3(1.0, .80, .42), uS) * a, 1.0); }` }))
    this.col.frustumCulled = this.ring.frustumCulled = false; this.col.renderOrder = 8; this.ring.renderOrder = 7; this.group.add(this.col, this.ring); this.off()
  }
  /** p：光柱中心；k：看得見的程度；str：你蓋住它的程度 */
  column(p: THREE.Vector3, k: number, str: number, up: number) { this.u.uP.value.copy(p); this.u.uK.value = k; this.u.uS.value = str; this.u.uV.value = up; this.col.visible = k > .01 }
  circle(c: THREE.Vector3, y: number, r: number, a: number, side: number, k: number, str: number) { this.v.uP.value.set(c.x, y, c.z, r); this.v.uA.value.set(a, side); this.v.uK.value = k; this.v.uS.value = str; this.ring.visible = k > .01 }
  off() { this.col.visible = this.ring.visible = false }
}
