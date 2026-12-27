// 「城外」的線與水：絞盤鋼索（拉緊會直、會抖、會發紅）、鉤子、會動的水面。
import * as THREE from 'three'
import { Builder } from './geo.ts'
import { patch, tex, W } from './mats.ts'
let cm: THREE.MeshStandardMaterial | null = null, hm: THREE.MeshStandardMaterial | null = null
/** 拖在地上的鋼索 */
export const steelMat = () => (cm ??= patch(new THREE.MeshStandardMaterial({ color: 0x9aa0a4, roughness: 0.42, metalness: 0.7 }), { burnable: 0, key: 'cable' }))
/** 吸水管：黑色粗管 */
export const suckMat = () => (hm ??= patch(new THREE.MeshStandardMaterial({ color: 0x1d2022, roughness: 0.7, normalMap: tex('fabric_n.webp', false) }), { burnable: 0, key: 'suck' }))
const N = 18, R = 5
/** 兩端都固定的鋼索。ten 0→1：從垂著到繃直，再到發紅顫抖 */
export class Cable {
  mesh: THREE.Mesh; private p: THREE.BufferAttribute; private n: THREE.BufferAttribute; private m: THREE.MeshStandardMaterial
  constructor(r = 0.017) {
    const g = new THREE.BufferGeometry(), ix: number[] = []; this.r = r; this.p = new THREE.BufferAttribute(new Float32Array(N * R * 3), 3); this.n = new THREE.BufferAttribute(new Float32Array(N * R * 3), 3); this.p.setUsage(THREE.DynamicDrawUsage)
    for (let i = 0; i < N - 1; i++) for (let j = 0; j < R; j++) { const a = i * R + j, b = i * R + ((j + 1) % R); ix.push(a, b, a + R, b, b + R, a + R) } g.setAttribute('position', this.p); g.setAttribute('normal', this.n); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(N * R * 2), 2)); g.setIndex(ix)
    this.m = patch(new THREE.MeshStandardMaterial({ color: 0xb4babd, roughness: 0.35, metalness: 0.7, emissive: 0xff3a08, emissiveIntensity: 0 }), { burnable: 0, key: 'cable' }); this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; this.mesh.visible = false }
  private r: number
  set(a: THREE.Vector3, b: THREE.Vector3, ten: number, t: number) {
    this.mesh.visible = true; const P = this.p.array as Float32Array, Q = this.n.array as Float32Array, dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1, sx = -dz / l, sz = dx / l, sag = Math.max(0, 0.55 * (1 - ten * 5)), q = Math.max(0, ten - 0.35), sh = q * q * 0.09, r = this.r * (1 + q * 0.35)
    for (let i = 0; i < N; i++) { const u = i / (N - 1), w = Math.sin(u * Math.PI), k = Math.sin(t * 71 + u * 21) * sh * w, y = Math.max(0.03, a.y + dy * u - sag * 4 * u * (1 - u)) + Math.sin(t * 83 + u * 17) * sh * w; for (let j = 0; j < R; j++) { const o = (i * R + j) * 3, c = Math.cos((j / R) * 6.283), s = Math.sin((j / R) * 6.283); P[o] = a.x + dx * u + sx * (c * r + k); P[o + 1] = y + s * r; P[o + 2] = a.z + dz * u + sz * (c * r + k); Q[o] = sx * c; Q[o + 1] = s; Q[o + 2] = sz * c } }
    this.p.needsUpdate = this.n.needsUpdate = true; this.m.emissiveIntensity = Math.max(0, ten - 0.45) ** 1.5 * 9 * (0.8 + 0.2 * Math.sin(t * 40)) }
  off() { this.mesh.visible = false }
  dispose() { this.mesh.geometry.dispose(); this.m.dispose() }
}
/** 吊鉤：手上拿的、扣在車上的同一個 */
export function hook() { const b = new Builder(); b.geo('yellow', new THREE.TorusGeometry(0.062, 0.017, 8, 18, 4.5), 0, -0.05, 0, 0, 0, -2.3); b.cyl('yellow', 0, 0.0, 0, 0.022, 0.018, 0.1, 10); b.geo('alu', new THREE.TorusGeometry(0.03, 0.01, 6, 14), 0, 0.12, 0); b.box('red', 0.045, -0.02, 0, 0.012, 0.08, 0.016, 0.004); return b.build() }
let wm: THREE.ShaderMaterial | null = null
/** 夜裡的水面：兩層波紋、天光、燈的倒影；uFl 是水流方向（公尺／秒） */
export const waterMat = () => (wm ??= new THREE.ShaderMaterial({ uniforms: { uTime: W.uTime, uN: { value: tex('noise.png', false) }, uFl: { value: new THREE.Vector2(0.1, 0.9) }, uLp: { value: new THREE.Vector4(0, 6, 0, 0) }, uLc: { value: new THREE.Color(1, 0.8, 0.5) }, uFi: { value: 0 } },
  vertexShader: 'varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
  fragmentShader: `varying vec3 vP; uniform sampler2D uN; uniform float uTime,uFi; uniform vec2 uFl; uniform vec4 uLp; uniform vec3 uLc;
  void main(){ vec2 q=vP.xz; vec2 a=texture2D(uN,q*.16-uFl*uTime*.16).rg-.5, b=texture2D(uN,q.yx*.37+uFl.yx*uTime*.21).rg-.5; vec3 n=normalize(vec3((a.x+b.x*.7)*.75,1.,(a.y+b.y*.7)*.75)); vec3 v=normalize(cameraPosition-vP), r=reflect(-v,n); float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);
    vec3 c=vec3(.010,.022,.026)+vec3(.05,.065,.09)*f; vec3 L=uLp.xyz-vP; float l=length(L); float s=pow(max(dot(r,L/l),0.),90.); c+=uLc*s*uLp.w; c+=vec3(1.,.33,.06)*uFi*(.05+pow(max(dot(r,normalize(vec3(-.6,.25,-.5))),0.),10.)*.9); float w=smoothstep(.36,.62,texture2D(uN,vec2(q.x*.5,q.y*.13)-uFl*uTime*.3).b*texture2D(uN,q*.31-uFl*uTime*.22).r*1.55); c+=vec3(.20,.24,.27)*w*.35; gl_FragColor=vec4(c,.02); }` }))
