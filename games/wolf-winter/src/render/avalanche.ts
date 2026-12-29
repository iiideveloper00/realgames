import * as THREE from 'three'
import { GLSL_COMMON, U, patch } from './shared'
import { GORGE_LEN, gorgeAt, gorgePt, height } from './field'
import type { Stage } from './stage'
import { hyp } from '../core/num'
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)

/** 雪塊的法線：大部分照圓球，留一點稜角，才像雪不像水晶 */
function soft(g: THREE.BufferGeometry) { g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, a = new THREE.Vector3(), b = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i).normalize(); b.fromBufferAttribute(n, i); a.multiplyScalar(.8).addScaledVector(b, .2).normalize(); n.setXYZ(i, a.x, a.y, a.z) } }
/** 雪崩：沿著峽谷滾下來的雪浪（一片會翻騰的網格＋雪塵），加上路上的倒木與兩側塌下來的雪塊。 */
const NU = 30, NV = 13
export type Log = { s: number; x: number; z: number; yaw: number; half: number; jumped?: boolean }
export class Avalanche {
  s = -30; speed = 0; on = false; power = 1; logs: Log[] = []; private front: THREE.Mesh; private P: Float32Array; private grp = new THREE.Group(); private snow: THREE.Material; private lumps: { m: THREE.Mesh; y: number; vy: number; g: number }[] = []; private rocks: { x: number; z: number; r: number }[] = []; private pt = 0; private logMat: THREE.Material; private uN = { value: 0 }; private crackG: THREE.Mesh | null = null; private bits: THREE.InstancedMesh; private B: { x: number; z: number; y: number; vx: number; vz: number; vy: number; h: number; r: number; a: number; t: number }[] = []; private mt = new THREE.Matrix4(); private qt = new THREE.Quaternion(); private eu = new THREE.Euler()
  constructor(private st: Stage) {
    const g = new THREE.BufferGeometry(); this.P = new Float32Array(NU * NV * 3); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3).setUsage(THREE.DynamicDrawUsage)); const uv: number[] = [], I: number[] = []; for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { uv.push(i / (NU - 1), j / (NV - 1)); if (i < NU - 1 && j < NV - 1) { const a = j * NU + i; I.push(a, a + NU, a + 1, a + 1, a + NU, a + NU + 1) } } g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6)
    this.front = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U, uPow: { value: 1 } } as any,
      vertexShader: `${GLSL_COMMON} uniform float uPow; varying vec3 wp; varying vec2 q; varying float h; void main(){ q = uv; vec3 p = position; float t = uTime; vec2 a = p.xz * .055, b = p.xz * .16; float n = texture2D(uNoise, a + vec2(t * .10, p.y * .03 - t * .12)).r, m = texture2D(uNoise, b + vec2(p.y * .07 - t * .35, t * .16)).g; h = n * .6 + m * .4; float k = smoothstep(0., .12, uv.y) * smoothstep(1., .55, uv.y); float e = smoothstep(0., .1, uv.x) * smoothstep(1., .9, uv.x); p.y += ((n - .5) * 5.6 + (m - .5) * 2.6) * k * uPow; p.xz += (vec2(texture2D(uNoise, b + t * .2).b, texture2D(uNoise, b.yx - t * .17).r) - .5) * 3.4 * k * e; wp = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
      fragmentShader: `${GLSL_COMMON} varying vec3 wp; varying vec2 q; varying float h;
        #include <common>
        void main(){ vec3 n = normalize(cross(dFdx(wp), dFdy(wp))); vec3 V = normalize(cameraPosition - wp); if (dot(n, V) < 0.) n = -n; float d = texture2D(uNoise, wp.xz * .12 + vec2(wp.y * .16, uTime * .25)).r, d2 = texture2D(uNoise, vec2(wp.x + wp.z, wp.y) * .33 + uTime * .3).g; n = normalize(n + vec3(d - .5, .35 * d2, d2 - .5) * .9);
          float l = clamp(dot(n, uSunDir) * .55 + .45, 0., 1.); vec3 c = uSnowCol * (.42 + .30 * d + .18 * d2) + uSunCol * l * .34 * (1. - uFog.z * .6); c *= mix(.46, 1.10, smoothstep(.32, .66, h)) * mix(.58, 1.04, smoothstep(.02, .46, q.y));   // 浪腳在陰影裡、浪頭亮，才看得出有多高
          if (q.y > .86 && d > 1.9 - q.y * 1.4) discard; gl_FragColor = vec4(applyFog(c, wp, cameraPosition), 1.);
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }` })); this.front.frustumCulled = false; this.front.visible = false; this.grp.add(this.front)
    this.snow = patch(new THREE.MeshLambertMaterial({ color: 0xdfe6ef }), { key: 'lump', frag: { map_fragment: `float ln = texture2D(uNoise, vWP.xz * .5 + vWP.y * .3).r; diffuseColor.rgb *= .82 + ln * .3;` } })
    this.logMat = patch(new THREE.MeshLambertMaterial({ color: 0x4a382b }), { key: 'log', frag: { map_fragment: `float b1 = texture2D(uNoise, vec2(vWP.x + vWP.z, vWP.y * 3.) * vec2(.35, 1.4)).b; vec3 lw = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); diffuseColor.rgb *= .55 + b1 * .9; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .89, .94), smoothstep(.45, .75, lw.y + (b1 - .5) * .6));` } }); { const m = new THREE.Mesh(new THREE.BufferGeometry(), this.snow); m.visible = false; m.receiveShadow = true; this.grp.add(m) } { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + Math.sin(x * 3.1 + z * 2) * Math.cos(y * 2.7) * .2; p.setXYZ(i, x * f, y * f * .8, z * f) } soft(g); this.bits = new THREE.InstancedMesh(g, this.snow, 44); this.bits.count = 0; this.bits.frustumCulled = false; this.bits.receiveShadow = true; this.bits.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.grp.add(this.bits) } st.scene.add(this.grp)   // 先掛著，開場就編好
  }
  /** 谷壁的雪上預先畫好裂縫：平常看不到，聲音越大裂得越長越開（strain） */
  cracks(s0: number, s1: number) {
    let seed = 5; const R = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296); const P: number[] = [], K: number[] = [], I: number[] = []
    const strip = (v: [number, number][], t0: number, t1: number, w: number, thr: number) => { const n = v.length - 1; v.forEach(([x, z], i) => { const a = v[Math.max(0, i - 1)], b = v[Math.min(n, i + 1)], L = hyp(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / L, nz = -(b[0] - a[0]) / L, q = i / n, ww = w * (1 - q * .72); for (const e of [-1, 1]) { const X = x + nx * e * ww, Z = z + nz * e * ww; P.push(X, height(X, Z) + .14, Z); K.push(t0 + (t1 - t0) * q, e, thr) } if (i < n) { const o = P.length / 3 - 2; I.push(o, o + 2, o + 1, o + 1, o + 2, o + 3) } }) }
    for (const side of [-1, 1]) for (let s = s0 + R() * 5; s < s1; s += 8 + R() * 5) { const c = gorgePt(s), w = gorgeAt(c.x, c.z).w, d0 = w - .6 + R() * 2.2, thr = .10 + R() * .46, main: [number, number][] = []; for (const dir of [-1, 1]) { const v: [number, number][] = []; let ds = 0, dd = 0; const n = 7; for (let i = 0; i <= n; i++) { const q = gorgePt(s + dir * ds, side * (d0 + dd)); v.push([q.x, q.z]); ds += .7 + R() * .7; dd = Math.min(2.4, dd + (R() - .55) * 1.3) } strip(v, 0, 1, .42, thr); main.push(v[2], v[4]) }
      for (const m of main) if (R() < .75) { const A = gorgeAt(m[0], m[1]), v: [number, number][] = [m]; let ds = A.s, d = Math.abs(A.d); for (let i = 0; i < 4; i++) { ds += (R() - .5) * 1.5; d -= .5 + R() * .7; const q = gorgePt(ds, side * d); v.push([q.x, q.z]) } strip(v, .4, 1.05, .2, thr) } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I)
    this.crackG = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, uniforms: { ...U, uN: this.uN } as any,
      vertexShader: `${GLSL_COMMON} attribute vec3 k; varying vec3 wp, q; void main(){ wp = position; q = k; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
      fragmentShader: `${GLSL_COMMON} uniform float uN; varying vec3 wp, q;
        #include <common>
        void main(){ float g = clamp((uN - q.z) / .30, 0., 1.) * 1.1, o = clamp((g - q.x) * 2.6, 0., 1.); if (o <= 0.) discard; float n = texture2D(uNoise, wp.xz * .9).r - .5, e = abs(q.y + n * .7), w = .22 + .46 * o; float core = smoothstep(w, w - .16, e), lip = smoothstep(w + .34, w + .06, e); if (lip < .02) discard;
          vec3 L = uSnowCol * .75 + uSunCol * .3; vec3 c = mix(vec3(.98, 1., 1.04) * L, mix(vec3(.30, .35, .45), vec3(.085, .10, .14), smoothstep(w, w - .34, e)) * L, core); gl_FragColor = vec4(applyFog(c, wp, cameraPosition), max(core, lip * .55) * min(o * 4., 1.));   // 裂口：邊上是陰影裡的雪，中間才暗下去
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }` })); this.crackG.frustumCulled = false; this.crackG.renderOrder = 5; this.grp.add(this.crackG)
  }
  /** 雪繃得多緊（0–1） */ strain(v: number, dt: number) { this.uN.value += (v - this.uN.value) * (1 - Math.exp(-dt * (v > this.uN.value ? 5 : .8))) }
  /** 小雪塊從谷壁上滾下來，到谷底停住，過一會兒陷進雪裡 */
  crumb(s: number, side: number, r = .16) { if (this.B.length >= 44) this.B.shift(); const w = gorgeAt(gorgePt(s).x, gorgePt(s).z).w, q = gorgePt(s, side * (w + 1.5 + Math.random() * 4)), v = 2.4 + Math.random() * 2.2, ax = -side * Math.cos(q.yaw), az = side * Math.sin(q.yaw), j = (Math.random() - .5) * 1.6; this.B.push({ x: q.x, z: q.z, y: 0, vx: ax * v + Math.sin(q.yaw) * j, vz: az * v + Math.cos(q.yaw) * j, vy: 1 + Math.random(), h: .2, r: r * (.6 + Math.random() * .9), a: Math.random() * 6, t: 0 }) }
  private roll(dt: number) {
    if (!this.B.length && !this.bits.count) return; for (let i = this.B.length - 1; i >= 0; i--) { const b = this.B[i], v = hyp(b.vx, b.vz); b.t += dt; if (v > .25) { const h0 = height(b.x, b.z), h1 = height(b.x + b.vx / v * .5, b.z + b.vz / v * .5), acc = clamp((h0 - h1) * 14, -5, 9) - 2.6, n = Math.max(0, Math.min(9, v + acc * dt)) / v; b.vx *= n; b.vz *= n; b.x += b.vx * dt; b.z += b.vz * dt; b.vy -= 9.8 * dt; b.h += b.vy * dt; if (b.h < 0) { b.h = 0; b.vy = Math.min(2.2, v * .28) * (.5 + Math.random() * .6); if (Math.random() < .5) this.st.puffs.emit(b.x, height(b.x, b.z) + .1, b.z, b.vx * .3, .5, b.vz * .3, .7, .12, .3 + b.r * 1.6, .5, 2) } b.a += v * dt / b.r * .7; if (b.t > 6) b.vx = b.vz = 0 } else { b.vx = b.vz = 0; b.h = Math.max(-b.r * 1.6, Math.min(b.h, 0) - dt * .10); if (b.h <= -b.r * 1.5) { this.B.splice(i, 1); continue } } b.y = height(b.x, b.z) + b.r * .55 + b.h }
    this.B.forEach((b, i) => { this.eu.set(b.a, Math.atan2(b.vx, b.vz) || 0, 0, 'YXZ'); this.mt.compose(this.tv.set(b.x, b.y, b.z), this.qt.setFromEuler(this.eu), this.ts.setScalar(b.r)); this.bits.setMatrixAt(i, this.mt) }); this.bits.count = this.B.length; this.bits.instanceMatrix.needsUpdate = true
  }
  private tv = new THREE.Vector3(); private ts = new THREE.Vector3()
  /** 倒木橫在路上，要跳過去 */
  addLog(s: number, side: number, len: number) { const c = gorgePt(s, side), yaw = c.yaw + Math.PI / 2 + Math.sin(s * 7) * .2, g = new THREE.CylinderGeometry(.27, .36, len, 9, 6); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) + Math.sin(y * .7 + s) * .14) } g.rotateX(Math.PI / 2); g.computeVertexNormals(); const m = new THREE.Mesh(g, this.logMat); m.position.set(c.x, height(c.x, c.z) + .34, c.z); m.rotation.y = yaw; m.castShadow = m.receiveShadow = true; this.grp.add(m)
    for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.ConeGeometry(.05, .8 + (k % 3) * .3, 5), this.logMat); const u = (k / 5 - .4) * len; b.position.set(c.x + Math.sin(yaw) * u, m.position.y + .35, c.z + Math.cos(yaw) * u); b.rotation.set(Math.sin(k * 5) * .9, k, Math.cos(k * 3) * .9); this.grp.add(b) } this.logs.push({ s, x: c.x, z: c.z, yaw, half: len / 2 }) }
  /** 一塊雪從谷壁上塌下來。回傳落點 */
  slab(s: number, side: number, r = 2.4) {
    // 反覆驚動積雪也只留下最近八次落石。
    if (this.lumps.length >= 32) for (const {m} of this.lumps.splice(0,4)) {
      this.grp.remove(m); m.geometry.dispose()
    }
    const w = gorgePt(s, side * 7.2), top = gorgePt(s, side * 13); const y1 = height(w.x, w.z), y0 = height(top.x, top.z) + 6; for (let k = 0; k < 4; k++) { const g = new THREE.IcosahedronGeometry(r * (k ? .42 : 1), 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const f = 1 + (Math.sin(p.getX(i) * 2.1 + s) * Math.cos(p.getZ(i) * 1.7 + k) * .16); p.setXYZ(i, p.getX(i) * f, p.getY(i) * f * .72, p.getZ(i) * f) } soft(g); const m = new THREE.Mesh(g, this.snow); const a = k * 2.1 + s; m.position.set(w.x + (k ? Math.cos(a) * r * 1.2 : 0), y0 + k * 1.3, w.z + (k ? Math.sin(a) * r * 1.2 : 0)); m.castShadow = m.receiveShadow = true; this.grp.add(m); this.lumps.push({ m, y: y1 + (k ? r * .16 : r * .28), vy: 0, g: k }) } return { x: w.x, z: w.z, r } }
  settle(x: number, z: number, r: number) {
    if (this.rocks.length >= 8) {
      const all=this.st.forest.rocks, i=all.indexOf(this.rocks.shift()!)
      if (i>=0) all.splice(i,1)
    }
    const q = { x, z, r: r * .95 }; this.rocks.push(q); this.st.forest.rocks.push(q) }
  start(s = -26) { this.s = s; this.on = true; this.front.visible = true; this.power = 1; this.shape() }
  private shape() {
    const P = this.P; let o = 0; for (let j = 0; j < NV; j++) { const v = j / (NV - 1); const back = v < .5 ? -Math.sin(v * Math.PI) * 3.2 + v * 9 : 4.5 - 3.2 + (v - .5) * 62, hh = Math.pow(Math.sin(Math.min(1, v * 1.75) * Math.PI / 2), .8) * (v > .6 ? 1 - (v - .6) * 1.3 : 1); const s = this.s - back; const c = gorgePt(Math.max(0, Math.min(GORGE_LEN, s))), ex = s < 0 ? s : s > GORGE_LEN ? s - GORGE_LEN : 0; const cx = c.x + Math.sin(c.yaw) * ex, cz = c.z + Math.cos(c.yaw) * ex, over = Math.max(0, (this.s - GORGE_LEN + 40) / 40); const W = 17 + over * 10, hc = height(cx, cz) + 2.4   // 谷壁太陡，雪浪不跟著爬上去
      for (let i = 0; i < NU; i++) { const u = (i / (NU - 1) - .5) * 2, d = u * W, bow = u * u * 5.5; const x = cx + Math.cos(c.yaw) * d - Math.sin(c.yaw) * bow, z = cz - Math.sin(c.yaw) * d - Math.cos(c.yaw) * bow; P[o++] = x; P[o++] = Math.min(height(x, z), hc) - .8 + hh * (9.5 - over * 2.5) * (1 - u * u * .45) * this.power; P[o++] = z } }
    this.front.geometry.attributes.position.needsUpdate = true; (this.front.material as THREE.ShaderMaterial).uniforms.uPow.value = this.power
  }
  update(dt: number) {
    this.roll(dt)
    for (const l of this.lumps) if (l.m.position.y > l.y) { l.vy -= 15 * dt; l.m.position.y = Math.max(l.y, l.m.position.y + l.vy * dt); l.m.rotation.x += dt * 1.4; if (l.m.position.y <= l.y) { this.st.puffs.burst(l.m.position, l.g ? 5 : 16, 3.4, l.g ? 1 : 2.2, .8) } }
    if (!this.on) return; this.s += this.speed * dt; if (this.s > GORGE_LEN + 6) { this.power = Math.max(0, this.power - dt * .34); this.speed *= 1 - dt * .5 } if (this.power <= 0) { this.on = false; this.front.visible = false } this.shape(); this.pt += dt * 46 * this.power
    const c = this.st.cam.position; while (this.pt > 1) { this.pt--; const d = (Math.random() - .5) * 26, p = gorgePt(Math.min(GORGE_LEN, Math.max(0, this.s + 1)), d); const ov = Math.max(0, this.s - GORGE_LEN); const x = p.x + Math.sin(p.yaw) * ov, z = p.z + Math.cos(p.yaw) * ov, y = height(x, z) + Math.random() * 7; if (hyp(x - c.x, z - c.z) > 95) continue; const v = this.speed * (.75 + Math.random() * .6); this.st.puffs.emit(x, y, z, Math.sin(p.yaw) * v, 1 + Math.random() * 3.5, Math.cos(p.yaw) * v, .8 + Math.random() * 1.1, 1.4, 3.6 + Math.random() * 3, .75, 1.5) }
  }
  /** 沿線位置 */
  static at(x: number, z: number) { return gorgeAt(x, z) }
  remove() { this.st.scene.remove(this.grp); this.grp.traverse((o: any) => { o.geometry?.dispose() }); (this.front.material as THREE.Material).dispose(); (this.crackG?.material as THREE.Material)?.dispose(); this.bits.dispose(); this.snow.dispose(); this.logMat.dispose(); const R = this.st.forest.rocks; for (const q of this.rocks) { const i = R.indexOf(q); if (i >= 0) R.splice(i, 1) } }
}
