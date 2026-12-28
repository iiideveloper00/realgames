/** 蒸汽、煤煙、火星、塵土：一次繪製的受光公告板 */
import * as THREE from 'three'
import { G, tex } from './mats.ts'
import { lerp } from './util.ts'
type P = { x: number, y: number, z: number, vx: number, vy: number, vz: number, t: number, life: number, s0: number, s1: number, r: number, vr: number, a: number, c0: number, c1: number, c2: number, f: number, add: number, drag: number, buoy: number, d: number }
const ONE = [1, 1, 1]
export class Puffs {
  mesh: THREE.InstancedMesh; list: P[] = []; private pool: P[] = []; wind = new THREE.Vector3(1.1, 0, .5); private A: THREE.InstancedBufferAttribute; private B: THREE.InstancedBufferAttribute; private C: THREE.InstancedBufferAttribute; private S: THREE.InstancedBufferAttribute[]; ceil = -1; u: Record<string, THREE.IUniform>
  constructor(public max: number) {
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv)
    const mk = () => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); a.setUsage(THREE.DynamicDrawUsage); return a }; g.setAttribute('ia', this.A = mk()); g.setAttribute('ib', this.B = mk()); g.setAttribute('ic', this.C = mk())
    this.u = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...G, map: { value: tex('smoke', false) }, uAmb: { value: new THREE.Color(.5, .55, .6) }, uSI: { value: 1 } }
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: this.u,
      vertexShader: `attribute vec4 ia,ib,ic; varying vec2 vU; varying vec4 vC; varying vec3 vR; varying vec3 vFogMv; varying float vA;
      void main(){ vec4 mvPosition=viewMatrix*vec4(ia.xyz,1.); float c=cos(ib.x),s=sin(ib.x); vec2 q=mat2(c,s,-s,c)*position.xy*ia.w; mvPosition.xy+=q; vFogMv=mvPosition.xyz; gl_Position=projectionMatrix*mvPosition; float f=ib.y; vU=(uv+vec2(mod(f,2.),floor(f*.5)))*.5; vC=ic; vR=vec3(c,s,ib.w); vA=ib.z*smoothstep(.6,3.2,-mvPosition.z); }`,
      fragmentShader: `uniform sampler2D map; uniform vec3 uAmb,uSunCol; uniform float uSI,uSunMul; varying vec2 vU; varying vec4 vC; varying vec3 vR; varying float vA;
      #include <fog_pars_fragment>
      void main(){ vec4 t=texture2D(map,vU); float a=t.a*vA; if(vR.z>.5){ vec2 e=fract(vU*2.)-.5; a=vA*exp(-dot(e,e)*24.); } /* 火星：圓亮點，不用煙的形狀 */ if(a<.004) discard; vec3 L=(viewMatrix*vec4(uSunDir,0.)).xyz; vec2 l=vec2(L.x*vR.x+L.y*vR.y, -L.x*vR.y+L.y*vR.x);
        float li=t.r*max(l.x,0.)+t.g*max(-l.x,0.)+t.b*max(l.y,0.)+(1.-t.b)*max(-l.y,0.)*.6+.5*max(L.z,0.)*(t.r+t.g)+max(-L.z,0.)*(.35+.65*(1.-t.a)); vec3 c=vC.rgb*(uSunCol*li*uSI*uSunMul*.55+uAmb*(.6+.4*t.b)); c=mix(c,vC.rgb*2.,vR.z); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-vR.z*.2)); }`,
    })
    this.S = [this.A, this.B, this.C]; this.mesh = new THREE.InstancedMesh(g, m, max); this.mesh.frustumCulled = false; this.mesh.renderOrder = 12; this.mesh.count = 0
  }
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, o: { life?: number, s0?: number, s1?: number, a?: number, col?: [number, number, number], add?: number, drag?: number, buoy?: number, spin?: number } = {}) {
    if (this.list.length >= this.max) { let k = 0, b = 0; for (let i = 0; i < 12; i++) { const j = Math.random() * this.list.length | 0, q = this.list[j]; if (q.t / q.life > b) { b = q.t / q.life; k = j } } this.pool.push(this.list[k]); this.list[k] = this.list[this.list.length - 1]; this.list.length-- }
    const c = o.col ?? ONE, p = this.pool.pop() ?? {} as P; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.t = 0; p.life = o.life ?? 2.5; p.s0 = o.s0 ?? .3; p.s1 = o.s1 ?? 2; p.r = Math.random() * 6.28; p.vr = (Math.random() - .5) * (o.spin ?? .8); p.a = o.a ?? .5; p.c0 = c[0]; p.c1 = c[1]; p.c2 = c[2]; p.f = Math.random() * 4 | 0; p.add = o.add ?? 0; p.drag = o.drag ?? 1.4; p.buoy = o.buoy ?? .9; p.d = -1e9; this.list.push(p)
  }
  update(dt: number, cam: THREE.Camera, amb: THREE.Color, si: number) {
    if (!this.list.length) { this.mesh.count = 0; this.mesh.visible = false; return }
    this.u.uAmb.value.copy(amb); this.u.uSI.value = si; const L = this.list, e = cam.matrixWorldInverse.elements, w = this.wind
    const normal = Math.exp(-1.4 * dt); let n = 0; for (let i = 0; i < L.length; i++) { const p = L[i]; p.t += dt; if (p.t > p.life) { this.pool.push(p); continue } L[n++] = p; const k = p.drag === 1.4 ? normal : Math.exp(-p.drag * dt), wx = p.add ? 0 : w.x, wz = p.add ? 0 : w.z; p.vx = wx + (p.vx - wx) * k; p.vz = wz + (p.vz - wz) * k; p.vy = p.vy * k + p.buoy * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (this.ceil > 0 && p.y > this.ceil) { p.y = this.ceil; p.vy = 0 } p.r += p.vr * dt; p.d = e[2] * p.x + e[6] * p.y + e[10] * p.z + e[14] }
    L.length = n; /* 由遠到近：每格順序幾乎一樣，插入排序最省，也不配置記憶體 */ for (let i = 1; i < n; i++) { const p = L[i], d = p.d; let j = i - 1; while (j >= 0 && L[j].d > d) { L[j + 1] = L[j]; j-- } L[j + 1] = p }
    const A = this.A.array as Float32Array, B = this.B.array as Float32Array, C = this.C.array as Float32Array
    // 煙仍隨風飄，鏡頭背面與著色器完全透明的粒子不用送。
    let count = 0
    for (let i = 0; i < n; i++) { const p = L[i]; if (p.d >= -.6) continue
      const t = p.t / p.life, o = count++ * 4; A[o] = p.x; A[o + 1] = p.y; A[o + 2] = p.z; A[o + 3] = lerp(p.s0, p.s1, 1 - (1 - t) * (1 - t)); B[o] = p.r; B[o + 1] = p.f; B[o + 2] = p.a * Math.min(1, t * 14) * (1 - t) * (1 - t * .4); B[o + 3] = p.add; C[o] = p.c0; C[o + 1] = p.c1; C[o + 2] = p.c2 }
    for (const a of this.S) { let q = a.updateRanges[0]; if (!q) a.updateRanges.push(q = { start: 0, count: 0 }); q.count = count * 4; a.needsUpdate = count > 0 } this.mesh.count = count; this.mesh.visible = count > 0
  }
}
