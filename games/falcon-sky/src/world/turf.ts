import * as THREE from 'three'
import { ATMOS_PARS, G } from './atmos'

/** 跟著鏡頭走的 n×n 格子裡，視野蓋得到的那一塊長方形 [起 x, 起 z, 寬, 深]；背後和兩側的格子連頂點都不必算 */
const RAY = [0, 0, -1, -1, 1, -1, -1, 1, 1, 1]
function ahead(cam: THREE.PerspectiveCamera, c: THREE.Vector4, out: THREE.Vector4, D: number) {
  const m = cam.matrixWorld.elements, th = Math.tan(cam.fov * .00873) * 1.08, tw = th * cam.aspect, p = cam.position; let ax = p.x, bx = p.x, az = p.z, bz = p.z
  for (let i = 0; i < 10; i += 2) { const u = RAY[i] * tw, v = RAY[i + 1] * th, x = m[0] * u + m[4] * v - m[8], z = m[2] * u + m[6] * v - m[10], l = D / (Math.hypot(x, z) || 1), X = p.x + x * l, Z = p.z + z * l; ax = Math.min(ax, X); bx = Math.max(bx, X); az = Math.min(az, Z); bz = Math.max(bz, Z) }
  const n = c.w, h = Math.floor(n / 2), ox = Math.floor(c.x / c.z) - h, oz = Math.floor(c.y / c.z) - h, lim = (v: number) => Math.max(0, Math.min(n, v)), i0 = lim(Math.floor(ax / c.z) - 2 - ox), i1 = lim(Math.floor(bx / c.z) + 3 - ox), j0 = lim(Math.floor(az / c.z) - 2 - oz), j1 = lim(Math.floor(bz / c.z) + 3 - oz)
  out.set(i0, j0, i1 - i0, j1 - j0); return out.z * out.w
}
/** 腳邊真的長出來的草：一格一叢跟著鏡頭走，高度、坡度、樹林都在顯示晶片上查，主執行緒不用搬任何資料。一次畫完 */
const V = /* glsl */`uniform highp usampler2D tH; uniform sampler2D tNrm; uniform vec4 uC, uP; uniform vec3 uAvoid; varying vec3 vC, vW; varying vec4 vF; varying vec3 vL;
${ATMOS_PARS}
int mir(int i){ i = i % 4096; if (i < 0) i += 4096; return i < 2048 ? i : 4095 - i; }
float th(ivec2 i){ return float(texelFetch(tH, ivec2(mir(i.x), mir(i.y)), 0).r) * .1 - 60.0; }
float hs(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  int n = int(uC.w); vec2 cell = floor(uC.xy / uC.z) + uP.xy + vec2(float(gl_InstanceID % int(uP.z)), float(gl_InstanceID / int(uP.z))) - float(n / 2); float a = hs(cell), b = hs(cell + 71.3), c = hs(cell + 19.7);
  vec2 xz = (cell + vec2(a, b)) * uC.z; vec2 u = xz / 4.0 + 1023.5; ivec2 i = ivec2(floor(u)); vec2 f = u - floor(u); float h = mix(mix(th(i), th(i + ivec2(1, 0)), f.x), mix(th(i + ivec2(0, 1)), th(i + ivec2(1, 1)), f.x), f.y);
  vec2 nuv = xz / 8192.0 + .5, gN = (textureLod(tNrm, nuv, 0.0).xy * 2.0 - 1.0) * (1.0 - 2.0 * mod(floor(nuv), 2.0)); vec4 ax = auxAt(xz);
  float R = uC.z * uC.w * .5, d = distance(xz, uC.xy), tall = smoothstep(R, R * .72, d) * smoothstep(.62, .50, length(gN)) * smoothstep(3.0, 6.0, h) * smoothstep(620.0, 540.0, h) * smoothstep(.5, .3, ax.a) * smoothstep(uAvoid.z, uAvoid.z + .7, distance(xz, uAvoid.xy)) * step(c, .82);
  if (tall < .05) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float k = position.z, r1 = hs(cell + k * 3.7 + 5.0), r2 = hs(cell + k * 9.1 + 2.0), ang = r1 * 6.283 + k * 2.4, fl = step(.955, hs(cell * .5 + 3.3)) * step(k, 2.5) * (1.0 - uSeason.z), t = position.y;
  float H = (.17 + .20 * r2 + .10 * a) * mix(.45, 1.0, tall) * (uC.z > .6 ? 1.5 : 1.0) * mix(1.0, 1.15, fl); t = fl > .5 && t > .4 && t < .9 ? .86 : t; vec2 D = vec2(cos(ang), sin(ang));
  float gust = textureLod(tNoise, xz * .006 - uTime * uWind * .05, 0.0).r, bend = (.35 + .5 * r1) * t * t, w = fl > .5 ? (t > .8 ? .016 : .0035) : mix(.0085, .0012, t * t); w *= uC.z > .6 ? 3.2 : 1.0;
  vec3 p = vec3(xz.x, h - .02, xz.y) + vec3(D.x, 0.0, D.y) * (.03 + .05 * r2 + bend * H * .8) + vec3(0.0, H * t * (1.0 - bend * .35), 0.0); p.xz += uWind * (.018 + .10 * gust + .012 * sin(uTime * 5.0 + xz.x * 3.0 + k)) * t * t * (1.0 + 1.5 * uStorm);
  vec3 to = normalize(cameraPosition - p), side = normalize(cross(vec3(0.0, 1.0, 0.0), to) + vec3(D.y, 0.0, -D.x) * .6); p += side * position.x * w;
  float yel = max(uSeason.y * .75, uSeason.z); vec3 g = mix(vec3(.050, .070, .012), mix(vec3(.17, .22, .045), vec3(.26, .24, .085), r1 * .6 + c * .3), t); g = mix(g, dot(g, vec3(.6, 1.0, .3)) * vec3(1.45, 1.08, .52), yel); if (fl > .5 && t > .8) g = mix(vec3(.78, .30, .46), vec3(.86, .82, .74), step(.5, a)); g = mix(g, vec3(.74, .79, .86), uSeason.x * smoothstep(.35, 1.0, t) * .8);
  vec3 N = normalize(vec3(gN.x + D.x * .5, 1.0, gN.y + D.y * .5)); float back = pow(max(dot(-to, uSunDir), 0.0), 3.0); vL = uSunCol * ax.r * cloudShade(xz) * (max(dot(N, uSunDir), 0.0) * .3183 + back * .22 * t);
  vC = g * mix(1.0, .72, uWet); vL += (mix(uAmbGround, uAmbSky, .9) + skyLit(N)) * mix(.45, 1.0, t); vW = p; vF = atmosOf(p - cameraPosition, cameraPosition); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`
export const turfMat = () => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...G, tH: { value: null }, tNrm: { value: null }, uC: { value: new THREE.Vector4(0, 0, 1, 38) }, uP: { value: new THREE.Vector4(0, 0, 38, 38) }, uAvoid: { value: new THREE.Vector3(1e6, 0, 1) } }, vertexShader: V, fragmentShader: 'varying vec3 vC, vW; varying vec4 vF; varying vec3 vL; void main(){ gl_FragColor = vec4(mix(vC * vL, vF.rgb, vF.a), 1.0); }' })
export class Turf {
  mesh: THREE.Mesh; private u: Record<string, THREE.IUniform>; private g = new THREE.InstancedBufferGeometry()
  constructor(tH: THREE.Texture, tN: THREE.Texture) {
    const P: number[] = [], I: number[] = [], g = this.g; for (let k = 0; k < 8; k++) { const o = k * 6; for (const t of [0, .5, 1]) P.push(-1, t, k, 1, t, k); I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4, o + 3, o + 5, o + 4) }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const m = turfMat(); this.u = m.uniforms; this.u.tH.value = tH; this.u.tNrm.value = tN; this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.visible = false
  }
  /** near：巢邊近看，密而細；平常飛得很低時疏而寬 */
  update(eye: THREE.PerspectiveCamera, agl: number, near: boolean, nest: THREE.Vector3, land: { topIn(x: number, z: number, r: number): number }) {
    const cam = eye.position; this.mesh.visible = near || agl < 11 && land.topIn(cam.x, cam.z, 23)  > 3; if (!this.mesh.visible) return; const n = near ? 30 : 38, c = this.u.uC.value as THREE.Vector4; if (near) c.set(nest.x + 2.6, nest.z, .46, n); else c.set(cam.x, cam.z, 1.15, n)
    this.g.instanceCount = ahead(eye, c, this.u.uP.value as THREE.Vector4, near ? 60 : 36); this.g.setDrawRange(0, near ? 72 : 36); (this.u.uAvoid.value as THREE.Vector3).set(nest.x, nest.z, near ? 1.7 : 3)
  }
}
/** 濕地的蘆葦：水邊和淺灘一叢一叢，逆光時穗子會亮。跟著鏡頭走，一次畫完 */
const RV = /* glsl */`uniform highp usampler2D tH; uniform vec4 uC, uP; uniform vec3 uAvoid; varying vec3 vC; varying vec4 vF;
${ATMOS_PARS}
float th(ivec2 i){ i = clamp(i, ivec2(0), ivec2(2047)); return float(texelFetch(tH, i, 0).r) * .1 - 60.0; }
float hs(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  int n=int(uC.w), id=gl_InstanceID-(n==36 ? 400 : 0);
  bool bank=id<0;
  vec2 cell=bank ? vec2((id+400)%20,(id+400)/20)-10. :
    floor(uC.xy/uC.z)+uP.xy+vec2(id%int(uP.z),id/int(uP.z))-float(n/2);
  float a=hs(cell), b=hs(cell+71.3), c=hs(cell+19.7);
  vec2 xz=(cell+vec2(a,b))*(bank ? 1.4 : uC.z);
  if(bank) xz+=uAvoid.xy;
  vec2 u = xz / 4.0 + 1023.5; ivec2 i = ivec2(floor(u)); vec2 f = u - floor(u); float h = mix(mix(th(i), th(i + ivec2(1, 0)), f.x), mix(th(i + ivec2(0, 1)), th(i + ivec2(1, 1)), f.x), f.y);
  float R = uC.z * uC.w * .5, d = distance(xz, uC.xy), tall = reedAt(xz, h) * smoothstep(R, R * .72, d) * smoothstep(uAvoid.z, uAvoid.z + 3.0, distance(xz, uAvoid.xy)) * step(c, .9);
  if(bank){
    float clump=textureLod(tNoise,xz*.024,0.).g;
    tall=smoothstep(-.42,.04,h)*smoothstep(.30,.58,clump)*smoothstep(3.,5.,distance(xz,uAvoid.xy))*(1.-smoothstep(70.,100.,d));
  }
  if (tall < .12) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float k = position.z, r1 = hs(cell + k * 3.7 + 5.0), r2 = hs(cell + k * 9.1 + 2.0), ang = r1 * 6.283 + k * 2.4, t = position.y, H = (1.5 + 1.3 * r2) * mix(.55, 1.0, tall); vec2 D = vec2(cos(ang), sin(ang));
  float gust = textureLod(tNoise, xz * .006 - uTime * uWind * .05, 0.0).r, w = (.016 + d * .0011) * (t > .7 ? 1.7 : t > .5 ? 1.0 : .8) * (t > .99 ? .25 : 1.0);
  if(bank) w*=1.65;
  vec3 p = vec3(xz.x, max(h, 0.0) - .05, xz.y) + vec3(D.x, 0.0, D.y) * (.25 + 1.15 * r2 + .30 * t * t) + vec3(0.0, H * t, 0.0); p.xz += uWind * (.13 + .82 * gust + .09 * sin(uTime * 2.4 + xz.x + k)) * t * t;
  vec3 to = normalize(cameraPosition - p); p += normalize(cross(vec3(0.0, 1.0, 0.0), to)) * position.x * w;
  float back = pow(max(dot(-to, uSunDir), 0.0), 4.0); vec3 g = mix(vec3(.028,.022,.006), mix(vec3(.117,.132,.032),vec3(.33,.205,.06),c), t); if (t > .7) g = mix(g, vec3(.48,.33,.17),.42+.38*r1);
  vec4 ax = auxAt(xz); vec3 L = uSunCol * ax.r * cloudShade(xz) * (.16 + back * .85 * t) + (uAmbSky + skyLit(vec3(0.0, 1.0, 0.0))) * mix(.35, .9, t); vC = g * L; vF = atmosOf(p - cameraPosition, cameraPosition); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`
export const reedMat = () => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...G, tH: { value: null }, uC: { value: new THREE.Vector4(0, 0, 5.6, 46) }, uP: { value: new THREE.Vector4(0, 0, 46, 46) }, uAvoid: { value: new THREE.Vector3(-420, 420, 3) } }, vertexShader: RV, fragmentShader: 'varying vec3 vC; varying vec4 vF; void main(){ gl_FragColor = vec4(mix(vC, vF.rgb, vF.a), 1.0); }' })
export class Reeds {
  mesh: THREE.Mesh; private u: Record<string, THREE.IUniform>
  constructor(tH: THREE.Texture) {
    const P: number[] = [], I: number[] = [], g = new THREE.InstancedBufferGeometry(); for (let k = 0; k < 6; k++) { const o = k * 6; for (const t of [0, .74, 1]) P.push(-1, t, k, 1, t, k); for (let r = 0; r < 2; r++) { const q = o + r * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2) } }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.instanceCount = 44 * 44; const m = reedMat(); this.u = m.uniforms; this.u.tH.value = tH; this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.visible = false
  }
  update(eye: THREE.PerspectiveCamera, on: boolean, marsh: boolean) {
    const cam = eye.position
    this.mesh.visible = on && cam.y < 130 && cam.z > -700 && cam.z < 1300 && cam.x > -1400 && cam.x < 860
    if (!this.mesh.visible) return
    // 靠近木樁時把遠處的配額分給腳下的蘆葦，仍然只畫一批。
    const bank = marsh && (cam.x+420)**2 + (cam.z-420)**2 < 125**2
    const grid = (this.u.uC.value as THREE.Vector4).set(cam.x, cam.z, 5.8, bank ? 36 : 44)
    const count = ahead(eye, grid, this.u.uP.value as THREE.Vector4, 206)
    const geometry = this.mesh.geometry as THREE.InstancedBufferGeometry
    geometry.instanceCount = count + (bank ? 400 : 0)
  }
}
