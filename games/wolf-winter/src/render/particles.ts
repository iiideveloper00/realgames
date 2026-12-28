import * as THREE from 'three'
import { snowLeft } from './field'
import { GLSL_COMMON, U, send } from './shared'

/** 飄雪：盒子跟著鏡頭走並循環，暴風雪時拉成橫飛的雪線 */
export class Snowfall {
  mesh: THREE.Mesh; amount = { value: 0.35 }; private g: THREE.InstancedBufferGeometry; private off = new THREE.Vector3(); private uOff = { value: new THREE.Vector3() }
  constructor(scene: THREE.Scene, private max: number) {
    const g = (this.g = new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3])
    const a = new Float32Array(max * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); g.setAttribute('s', new THREE.InstancedBufferAttribute(a, 4))
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U, uAmt: this.amount, uOff: this.uOff } as any,
      vertexShader: `${GLSL_COMMON} attribute vec4 s; uniform float uAmt; uniform vec3 uOff; varying vec2 q; varying float a; varying vec3 lc;
        void main(){ vec3 B = vec3(26., 15., 26.); float w = length(uWind.xz); vec3 vel = vec3(uWind.x, -(.75 + s.w * .7) - uFog.z * 1.4, uWind.z); vec3 p = s.xyz * B + uOff * (.8 + .4 * s.w);
          p += vec3(sin(uTime * (1. + s.w) + s.x * 40.), 0., cos(uTime * (.8 + s.y) + s.z * 40.)) * .30; p = mod(p - cameraPosition, B) - B * .5; float d = length(p); vec3 wp = p + cameraPosition;
          vec3 vv = normalize(vel); vec4 c = viewMatrix * vec4(wp, 1.); vec2 dir = (viewMatrix * vec4(vv, 0.)).xy; float sl = min(length(vel) * .0105, .16); dir = normalize(dir + 1e-4); float sz = (.0075 + .011 * s.w) * mix(1. + d * .035, 1.1 + 1.15 * (1. - smoothstep(1.5, 9., d)), uFog.z);
          sz *= 1. + uFog.z * (1. - smoothstep(2., 7., d)) * (.65 + .85 * s.w);
          c.xy += dir * position.y * (sz + sl * .5) + vec2(-dir.y, dir.x) * position.x * sz; q = position.xy; a = smoothstep(.45, 1.4, d) * (1. - smoothstep(8., 13., d)) * step(s.w * .999, 1.) * mix(.95, .62, clamp(sl * 9., 0., 1.)); lc = uHor * .9 + uSunCol * .5 * (1. - uFog.z * .8) + vec3(.10) + uSnowCol * (.35 + uFog.z * .9); gl_Position = projectionMatrix * c; }`,
      fragmentShader: `${GLSL_COMMON} varying vec2 q; varying float a; varying vec3 lc;
        #include <common>
        void main(){ float r = dot(q, q); if (r > 1.) discard; gl_FragColor = vec4(lc, a * (1. - r) * (1. - uScent * .6));
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }` })
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 80; scene.add(this.mesh)
  }
  private cap = 1e9
  setMax(n: number) { this.cap = n }
  update(dt: number) { const w = U.uWind.value, st = U.uFog.value.z; this.off.x += w.x * dt; this.off.z += w.z * dt; this.off.y -= (1.1 + st * 1.4) * dt; this.uOff.value.copy(this.off); this.g.instanceCount = Math.floor(Math.min(this.max, this.cap) * this.amount.value); this.mesh.visible = this.g.instanceCount > 0 }
}

/** 柔邊煙霧粒子：呼氣、踢起的雪、撲擊雪塵、水花 */
export class Puffs {
  mesh: THREE.Mesh; private n = 0; /** 前 n 個是活的；物件一直重複用，不每格配置 */ private p: { x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number; life: number; r0: number; r1: number; a: number; g: number; c: number }[] = []; private A: Float32Array; private B: Float32Array; private g: THREE.InstancedBufferGeometry
  constructor(scene: THREE.Scene, private max = 260) {
    for (let i = 0; i < max; i++) this.p.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0, life: 1, r0: 0, r1: 0, a: 0, g: 0, c: 0 }); const g = (this.g = new THREE.InstancedBufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3])
    this.A = new Float32Array(max * 4); this.B = new Float32Array(max * 4); const at = (q: Float32Array) => { const b = new THREE.InstancedBufferAttribute(q, 4); b.setUsage(THREE.DynamicDrawUsage); return b }; g.setAttribute('pa', at(this.A)); g.setAttribute('pb', at(this.B))
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U } as any,
      vertexShader: `${GLSL_COMMON} attribute vec4 pa, pb; varying vec2 q; varying vec4 k; varying vec3 wp; void main(){ q = position.xy; k = pb; vec4 c = viewMatrix * vec4(pa.xyz, 1.); float s = sin(pb.z), co = cos(pb.z); c.xy += mat2(co, s, -s, co) * position.xy * pa.w; wp = pa.xyz; gl_Position = projectionMatrix * c; }`,
      fragmentShader: `${GLSL_COMMON} varying vec2 q; varying vec4 k; varying vec3 wp;
        #include <common>
        void main(){ float r = length(q); float n = texture2D(uNoise, q * .16 + k.z * 3.1).r * .65 + texture2D(uNoise, q * .42 + k.z).g * .35; float a = smoothstep(1., .15, r + (n - .5) * .9) * k.x; if (k.y > 1.5) a = smoothstep(1., .62, r) * min(k.x * 1.6, 1.); if (a < .003) discard;
          vec3 V = normalize(cameraPosition - wp); float back = pow(max(dot(-V, uSunDir), 0.), 3.); vec3 c = mix(uSnowCol * .95 + uSunCol * .22, uHor * .9 + uSunCol * (.18 + back * 1.6), min(k.y, 1.)); if (k.y > 1.5) c = mix(vec3(.07, .24, .34), vec3(1.05, 1.1, 1.15), smoothstep(.30, .62, q.y * .5 + .5 - r * .12)) * (uSnowCol * .75 + uSunCol * .4) + uSunCol * back * .8; gl_FragColor = vec4(applyFog(c, wp, cameraPosition), a);
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }` })
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 70; scene.add(this.mesh)
  }
  /** c：0 雪塵、1 呼氣霧、2 水珠 */
  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, r0: number, r1: number, a: number, g = 0, c = 0) { const P = this.p; if (this.n >= this.max) { const q = P[0]; P.copyWithin(0, 1); P[this.max - 1] = q; this.n-- } const q = P[this.n++]; q.x = x; q.y = y; q.z = z; q.vx = vx; q.vy = vy; q.vz = vz; q.t = 0; q.life = life; q.r0 = r0; q.r1 = r1; q.a = a; q.g = g; q.c = c }
  burst(p: THREE.Vector3, n: number, sp: number, r: number, a = .5) { if (U.uThaw.value.x > 0) { const k = snowLeft(p.x, p.z); n = Math.ceil(n * (.2 + .8 * k)); a *= .3 + .7 * k } for (let i = 0; i < n; i++) { const t = Math.random() * 6.28, s = sp * (.4 + Math.random()); this.emit(p.x + Math.cos(t) * r * .3, p.y + .05, p.z + Math.sin(t) * r * .3, Math.cos(t) * s, .6 + Math.random() * sp * .7, Math.sin(t) * s, .7 + Math.random() * .8, r * .25, r, a, 3.2) } }
  /** 水花：一圈往外噴的水珠，加幾團往上的水 */
  splash(p: THREE.Vector3, n: number, sp: number, r: number) { for (let i = 0; i < n; i++) { const t = Math.random() * 6.28, big = i % 6 === 0, s = sp * (big ? .25 : .3 + Math.random() * .7), d = r * Math.sqrt(Math.random()); this.emit(p.x + Math.cos(t) * d, p.y + .04, p.z + Math.sin(t) * d, Math.cos(t) * s, sp * (.55 + Math.random() * .75), Math.sin(t) * s, .55 + Math.random() * .45, big ? .16 : .02 + Math.random() ** 2 * .065, big ? .62 : .03, big ? .9 : 1, 9.8, big ? 0 : 2) } }
  update(dt: number) {
    if (!this.n && !this.mesh.visible) return
    const w = U.uWind.value, P = this.p, A = this.A, B = this.B; let n = 0
    const air = 1 - Math.exp(-1.1 * dt), mist = 1 - Math.exp(-1.6 * dt), water = 1 - Math.exp(-.25 * dt)
    for (let i = 0; i < this.n; i++) { const q = P[i]; if ((q.t += dt) >= q.life) continue; if (i !== n) { P[i] = P[n]; P[n] = q } const k = q.t / q.life, dr = q.c === 2 ? water : q.c ? mist : air; q.vx += (w.x * .55 - q.vx) * dr; q.vz += (w.z * .55 - q.vz) * dr; q.vy -= q.g * dt; if (q.c === 1) q.vy += (.18 - q.vy) * dr; else q.vy *= 1 - dr * .6; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt
      const o = n++ * 4; A[o] = q.x; A[o + 1] = q.y; A[o + 2] = q.z; A[o + 3] = q.r0 + (q.r1 - q.r0) * Math.sqrt(k); B[o] = q.a * Math.min(1, k * 8) * (1 - k) * (q.c === 2 ? 1.4 : 1 - k); B[o + 1] = q.c; B[o + 2] = q.life * 47 + k * .5 }
    this.n = this.g.instanceCount = n; this.mesh.visible = n > 0; if (n) { send(this.g.attributes.pa as THREE.BufferAttribute, n * 4); send(this.g.attributes.pb as THREE.BufferAttribute, n * 4) }
  }
}
