import * as THREE from 'three'
import { GLSL_COMMON, U } from './shared'

const TAIL = `
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }`
const dyn = (n: number, k: number) => { const b = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); b.setUsage(THREE.DynamicDrawUsage); return b }

/** 渡鴉：一群共用一次繪製。身體是七圈的小管子，翅膀在頂點著色器裡收合、拍動。 */
export class RavenMesh {
  mesh: THREE.InstancedMesh; st: THREE.InstancedBufferAttribute
  constructor(scene: THREE.Scene, max: number) {
    const p: number[] = [], w: number[] = [], ix: number[] = []; const RING: [number, number, number, number][] = [[.34, .003, .004, .045], [.265, .017, .020, .055], [.215, .043, .046, .062], [.13, .046, .052, .035], [.03, .070, .074, .0], [-.09, .066, .066, -.004], [-.21, .034, .030, .004], [-.44, .072, .005, -.012]], N = 7
    for (const [z, rx, ry, y] of RING) for (let i = 0; i < N; i++) { const a = i / N * 6.2832; p.push(Math.cos(a) * rx, y + Math.sin(a) * ry, z); w.push(0) } for (let r = 0; r < RING.length - 1; r++) for (let i = 0; i < N; i++) { const a = r * N + i, b = r * N + (i + 1) % N; ix.push(a, b, a + N, b, b + N, a + N) }
    for (const d of [-1, 1]) { const o = p.length / 3, S = 6; for (let i = 0; i <= S; i++) { const s = i / S, c = 1 - s * s * .55; p.push(0, .035, .10 * c - s * .02, 0, .03, -.15 * c - s * .03 + (i % 2 ? .018 : -.012) * s); w.push(d * Math.max(s, .001), d * Math.max(s, .001)) } for (let i = 0; i < S; i++) { const a = o + i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('w', new THREE.Float32BufferAttribute(w, 1)); g.setIndex(ix); this.st = dyn(max, 3); g.setAttribute('st', this.st)
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...U } as any,
      vertexShader: `${GLSL_COMMON} attribute float w; attribute vec3 st; varying vec3 wp; void main(){ vec3 p = position; float s = abs(w), d = sign(w), op = st.x;
          if (s > 0.) { float f = sin(st.y) * st.z + .12, f2 = sin(st.y - .9) * st.z * 1.25 + .05, u = min(s / .45, 1.), v = max((s - .45) / .55, 0.); p.x = d * (.052 + op * (u * .24 * cos(f) + v * .34 * cos(f2))); p.y += op * (u * .24 * sin(f) + v * .34 * sin(f2)) - (1. - op) * s * .02; p.z -= op * v * .09 + (1. - op) * s * .20; }
          vec4 q = instanceMatrix * vec4(p, 1.); wp = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }`,
      fragmentShader: `${GLSL_COMMON} varying vec3 wp;
        #include <common>
        void main(){ vec3 V = normalize(cameraPosition - wp), N = normalize(cross(dFdx(wp), dFdy(wp))); N *= sign(dot(N, V) + 1e-4); float f = pow(1. - max(dot(N, V), 0.), 3.); vec3 R = reflect(-V, N);
          vec3 c = vec3(.012, .013, .019) * uSnowCol + mix(uHor, uZen, .4) * (.025 + f * .16) + uSunCol * (max(dot(N, uSunDir), 0.) * .02 + pow(max(dot(R, uSunDir), 0.), 18.) * .22); gl_FragColor = vec4(applyFog(c, wp, cameraPosition), 1.);${TAIL}` })
    this.mesh = new THREE.InstancedMesh(g, m, max); this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.visible = false; scene.add(this.mesh)
  }
  flush(n: number) { this.mesh.count = n; this.mesh.visible = n > 0; this.mesh.instanceMatrix.needsUpdate = true; this.st.needsUpdate = true }
}

/** 結冰的水窪：預先切好的放射狀碎片。踩上去先長裂紋，再整片碎開、翻起來，底下是黑水。 */
export class PuddleMesh {
  mesh: THREE.InstancedMesh; st: THREE.InstancedBufferAttribute
  constructor(scene: THREE.Scene, max: number) {
    let seed = 11; const r = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296); const p: number[] = [], c: number[] = [], e: number[] = [], ix: number[] = [], N = 9, R = [.30, .68, 1.18]
    const at = R.map((q, k) => Array.from({ length: N }, (_, i) => { const a = (i + (k % 2) * .5 + (r() - .5) * .5) / N * 6.2832, d = q * (k === 2 ? 1 : 1 + (r() - .5) * .34); return [Math.cos(a) * d, Math.sin(a) * d] }))
    const cell = (v: number[][], kind = 0) => { const cx = v.reduce((s, q) => s + q[0], 0) / v.length, cz = v.reduce((s, q) => s + q[1], 0) / v.length, s = r(), o = p.length / 3; p.push(cx, 0, cz); c.push(cx, cz, s, kind); e.push(0); for (const q of v) { p.push(q[0], 0, q[1]); c.push(cx, cz, s, kind); e.push(1) } for (let i = 0; i < v.length; i++) ix.push(o, o + 1 + (i + 1) % v.length, o + 1 + i) }
    cell(Array.from({ length: 20 }, (_, i) => [Math.cos(i / 20 * 6.2832) * 1.14, Math.sin(i / 20 * 6.2832) * 1.14]), 1); for (let i = 0; i < N; i++) { const j = (i + 1) % N; cell([[0, 0], at[0][i], at[0][j]]); for (let k = 0; k < 2; k++) cell([at[k][i], at[k + 1][i], at[k + 1][j], at[k][j]]) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('cell', new THREE.Float32BufferAttribute(c, 4)); g.setAttribute('e', new THREE.Float32BufferAttribute(e, 1)); g.setIndex(ix); this.st = dyn(max, 2); g.setAttribute('st', this.st)
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, uniforms: { ...U } as any,
      vertexShader: `${GLSL_COMMON} attribute vec4 cell; attribute float e; attribute vec2 st; varying vec3 wp, nn; varying vec2 lp; varying vec4 k; void main(){ vec3 p = position, n = vec3(0., 1., 0.); float s = cell.z, t = st.y; lp = p.xz; k = vec4(e, cell.w, st.x, t);
          if (cell.w < .5) { p.y = .012; if (t > 0.) { vec3 q = p - vec3(cell.x, .012, cell.y); float v = 1.2 + s * 2.1, T = v / 4.9, a = min(t / T, 1.), ph = s * 40.; float an = mix((s - .5) * 9., 0., a) * step(a, .999) + (fract(s * 7.3) - .5) * .5 * a; vec3 ax = vec3(cos(ph), 0., sin(ph)); q *= 1. - .16 * a; q = q * cos(an) + cross(ax, q) * sin(an) + ax * dot(ax, q) * (1. - cos(an)); n = n * cos(an) + cross(ax, n) * sin(an);
            p = vec3(cell.x, .012, cell.y) * vec3(1. + (.08 + .22 * s) * a, 1., 1. + (.08 + .22 * s) * a) + q; p.y += t < T ? v * t - 4.9 * t * t : sin(uTime * 1.4 + s * 30.) * .004; } }
          vec4 w = instanceMatrix * vec4(p, 1.); wp = w.xyz; nn = mat3(instanceMatrix) * n; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `${GLSL_COMMON} varying vec3 wp, nn; varying vec2 lp; varying vec4 k;
        #include <common>
        void main(){ float n = texture2D(uNoise, wp.xz * .21).r, n2 = texture2D(uNoise, wp.xz * .83).g, r = length(lp) + (n - .5) * .30 + .05; vec3 V = normalize(cameraPosition - wp), N = normalize(nn); N *= sign(dot(N, V) + 1e-4); N = normalize(N + vec3(n2 - .5, 0., n - .5) * .16);
          vec3 R = reflect(-V, N); R.y = abs(R.y); vec3 sky = mix(hazeCol(R), uZen, smoothstep(.0, .7, R.y)); float F = .05 + .95 * pow(1. - max(dot(N, V), 0.), 5.), sun = pow(max(dot(R, uSunDir), 0.), 160.); vec3 L = uSnowCol * .55 + uSunCol * .30 * max(uSunDir.y, .1); vec3 c; float a, v1 = texture2D(uNoise, wp.xz * .37 + .31).r, v2 = texture2D(uNoise, wp.xz * .55 + .7).g;
          if (k.y > .5) { if (k.w <= 0.) discard; c = vec3(.015, .045, .065) * L + sky * F * .8 + uSunCol * sun; a = smoothstep(1., .90, r); }
          else { c = mix(vec3(.035, .16, .24), vec3(.34, .60, .74), smoothstep(.10, .95, r + (n2 - .5) * .5)) * L; c += smoothstep(.62, .74, n2) * .10 * L;   // 深色的水透上來，中間暗、邊上白
            c = mix(c, vec3(.86, .94, 1.) * L * 1.1, (smoothstep(.022, .004, abs(v1 - .5)) * .42 + smoothstep(.018, .003, abs(v2 - .47)) * .30) * smoothstep(1.02, .7, r)); c = mix(c, vec3(.93, .97, 1.) * L * 1.35, smoothstep(.66, .92, r + (n2 - .5) * .3) * (k.w > 0. ? .28 : .62));   // 冰裡的白紋、結霜的邊
          c = mix(c, sky, F * .7 + .10) + uSunCol * sun * .8; float on = step(.01, k.z) * smoothstep(k.z * 1.5 + .02, k.z * 1.5 - .4, length(lp)), rim = smoothstep(.76 - k.z * .08, .92, k.x + (n2 - .5) * .10) * on, core = smoothstep(.915 - k.z * .035, .965, k.x + (n2 - .5) * .04) * on; c = mix(c, vec3(.95, .99, 1.) * (L + .14), rim * .85); c = mix(c, vec3(.006, .022, .036) * L, core * .94 * smoothstep(.10, 0., k.w));   // 裂縫：黑水透出來，兩邊是白的碎口；碎成一塊一塊後只留白邊
          a = smoothstep(1., .88, r) * .95; if (k.w > 0.) a = step(r, .97) * .96; }
          if (a < .01) discard; gl_FragColor = vec4(applyFog(c, wp, cameraPosition), a);${TAIL}` })
    this.mesh = new THREE.InstancedMesh(g, m, max); this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.renderOrder = 6; scene.add(this.mesh)
  }
  flush(n: number) { this.mesh.count = n; this.mesh.visible = n > 0; this.mesh.instanceMatrix.needsUpdate = true; this.st.needsUpdate = true }
}
