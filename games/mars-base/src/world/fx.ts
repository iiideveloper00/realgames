// 塵土特效：輪胎揚塵、腳步塵、塵捲風、腳印與輪痕。火星空氣稀薄，粗顆粒走拋物線落下，細塵才會飄。
import { Scene } from '@babylonjs/core/scene'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { VertexBuffer } from '@babylonjs/core/Buffers/buffer'
import { Matrix, Quaternion, Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Effect } from '@babylonjs/core/Materials/effect'
import { Constants } from '@babylonjs/core/Engines/constants'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { SKY_GLSL } from './atmo'
import { G } from './materials'
import type { Terrain } from './terrain'

Effect.ShadersStore.dustVertexShader = `precision highp float;attribute vec3 position;attribute vec4 iPos;attribute vec4 iCol;uniform mat4 viewProjection;uniform mat4 view;uniform vec3 eye;varying vec2 vU;varying vec4 vC;varying vec3 vP;varying float vS;
void main(){vec3 r=vec3(view[0][0],view[1][0],view[2][0]),u=vec3(view[0][1],view[1][1],view[2][1]);float a=iCol.w*6.28;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;
 vec3 p=iPos.xyz+(r*q.x+u*q.y)*iPos.w;vU=position.xy;vC=iCol;vP=p;vS=iCol.w*17.;gl_Position=viewProjection*vec4(p,1.);vec3 E=eye-p;float el=length(E);vec4 b=viewProjection*vec4(p+E/el*min(iPos.w*.42,el*.5),1.);gl_Position.z=b.z/b.w*gl_Position.w;}`
Effect.ShadersStore.dustFragmentShader = `precision highp float;varying vec2 vU;varying vec4 vC;varying vec3 vP;varying float vS;uniform vec3 eye;uniform vec3 uSun;uniform vec4 uSky;uniform vec4 uFog;uniform vec4 uLamp;uniform vec3 uLampC;uniform vec3 uLampD;
${SKY_GLSL}
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){float r=length(vU)*2.;float w=n(vU*3.2+vS)*.65+n(vU*7.+vS*2.)*.35;float a=smoothstep(1.,.15,r+(w-.5)*.9)*vC.a_;
 vec3 V=vP-eye;float d=length(V);V/=d;a*=smoothstep(.7,3.2,d);if(a<.004)discard;float mu=max(dot(V,uSun),0.);vec3 amb=skyCol(vec3(0.,1.,0.),uSun,uSky,1.);
 vec3 c=vC.rgb*(amb*1.35+vec3(1.,.86,.7)*uSky.y*(1.-uSky.x)*(.55+1.1*pow(mu,5.))*(.75+.5*(w-.5)+vU.y*.5));
 float ld=length(uLamp.xyz-vP);float lx=uLamp.w/(1.+ld*ld*.12)*(.05+.95*smoothstep(.35,.9,dot((vP-uLamp.xyz)/max(ld,.01),uLampD)));c+=vC.rgb*uLampC*lx/(1.+lx*.32);
 float f=1.-exp(-d*uFog.x);c=mix(c,skyCol(normalize(vec3(V.x,max(V.y,.012),V.z)),uSun,uSky,.6),f);gl_FragColor=vec4(c,a*(1.-f*.7));}`.replace('vC.a_', 'vA')
  .replace('varying vec4 vC;', 'varying vec4 vC;varying float vA;')
Effect.ShadersStore.dustVertexShader = Effect.ShadersStore.dustVertexShader.replace('attribute vec4 iCol;', 'attribute vec4 iCol;attribute float iA;varying float vA;').replace('vS=iCol.w*17.;', 'vS=iCol.w*17.;vA=iA;')

interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; gs: number; a: number; t: number; life: number; g: number; drag: number; seed: number; c: number }
export class Dust {
  private max = 520; private ps: P[] = []; private pos: Float32Array; private col: Float32Array; private al: Float32Array; private m: Mesh; mat: ShaderMaterial
  private bp: VertexBuffer; private bc: VertexBuffer; private ba: VertexBuffer; count = 0; wind = new Vector3(1.4, 0, .5); scale = 1
  devils: Devil[] = []
  constructor(private scene: Scene, private terrain: Terrain) {
    const m = this.m = new Mesh('dust', scene), vd = new VertexData(); vd.positions = [-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0]; vd.indices = [0, 1, 2, 0, 2, 3]; vd.applyToMesh(m)
    const e = scene.getEngine(), M = this.max; this.pos = new Float32Array(M * 4); this.col = new Float32Array(M * 4); this.al = new Float32Array(M)
    this.bp = new VertexBuffer(e, this.pos, 'iPos', true, false, 4, true); this.bc = new VertexBuffer(e, this.col, 'iCol', true, false, 4, true); this.ba = new VertexBuffer(e, this.al, 'iA', true, false, 1, true)
    m.setVerticesBuffer(this.bp); m.setVerticesBuffer(this.bc); m.setVerticesBuffer(this.ba); m.alwaysSelectAsActiveMesh = true; m.isPickable = false
    this.mat = new ShaderMaterial('dust', scene, 'dust', { attributes: ['position', 'iPos', 'iCol', 'iA'], uniforms: ['viewProjection', 'view', 'eye', 'uSun', 'uSky', 'uFog', 'uLamp', 'uLampC', 'uLampD'], needAlphaBlending: true })
    this.mat.backFaceCulling = false; this.mat.disableDepthWrite = true; this.mat.alphaMode = Constants.ALPHA_COMBINE; m.material = this.mat; m.alphaIndex = 50
  }
  puff(x: number, y: number, z: number, vx: number, vy: number, vz: number, o: Partial<P> = {}) { if (this.ps.length >= this.max - 240) this.ps.shift(); this.ps.push({ x, y, z, vx, vy, vz, s: .5, gs: .8, a: .3, t: 0, life: 2, g: 1.2, drag: .9, seed: Math.random(), c: 1, ...o }) }
  clear() { this.ps = [] }
  /** 腳步或落地：低矮、往外擴的一圈 */
  step(p: Vector3, k: number) { const n = Math.round(3 + k * 9); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (.25 + Math.random() * .7) * (.5 + k); this.puff(p.x + Math.cos(a) * .12, p.y + .05, p.z + Math.sin(a) * .12, Math.cos(a) * v, .25 + Math.random() * .5 * k, Math.sin(a) * v, { s: .16 + .2 * k, gs: .55, a: .16 + .12 * k, life: 1 + Math.random() * 1.1, g: .8 }) } }
  update(dt: number, eye: Vector3, storm: number, lamp: Vector4 | null, dir?: Vector3) {
    const ps = this.ps; let n = 0
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i]; p.t += dt; if (p.t > p.life) { ps.splice(i, 1); continue }
      p.vy -= p.g * dt; const d = Math.exp(-p.drag * dt); p.vx = this.wind.x * .25 + (p.vx - this.wind.x * .25) * d; p.vz = this.wind.z * .25 + (p.vz - this.wind.z * .25) * d; p.vy *= d
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const gy = this.terrain.height(p.x, p.z) + p.s * .12; if (p.y < gy) { p.y = gy; p.vy = Math.abs(p.vy) * .15 } p.s += p.gs * dt * (1 - p.t / p.life)
    }
    const put = (x: number, y: number, z: number, s: number, r: number, g: number, b: number, rot: number, a: number) => { if (n >= this.max) return; this.pos.set([x, y, z, s], n * 4); this.col.set([r, g, b, rot], n * 4); this.al[n++] = a }
    for (const d of this.devils) d.draw(put, dt, this.terrain, eye)
    // 沙塵暴：鏡頭附近一陣一陣低飛的沙幕
    if (storm > .15) { const N = Math.round(46 * storm); for (let i = 0; i < N; i++) { const sp = 9 + (i % 5) * 2.2, L = 46, t = G.atmo!.fog[3] * sp + i * 17.31; const ox = ((t + eye.x * -1) % L + L) % L - L / 2, oz = (((i * 7.77 + t * .22 - eye.z) % L) + L) % L - L / 2, x = eye.x + ox, z = eye.z + oz, d = Math.hypot(ox, oz); put(x, this.terrain.height(x, z) + .7 + (i % 7) * .55, z, 4 + (i % 4) * 1.6, .46, .22, .105, i * .13, .17 * storm * Math.min(1, Math.max(0, (d - 2.5) / 5)) * Math.min(1, (L / 2 - d) / 7 + .001)) } }
    for (const p of ps) { const k = p.t / p.life; put(p.x, p.y, p.z, p.s, .47 * p.c, .285 * p.c, .175 * p.c, p.seed, p.a * Math.min(1, p.t * 9) * (1 - k) ** 1.4 * this.scale) }
    this.count = n; this.m.setEnabled(n > 0); if (!n) return
    // 由遠到近排序，半透明才正確
    const o = Array.from({ length: n }, (_, i) => i), P = this.pos, dd = o.map(i => (P[i * 4] - eye.x) ** 2 + (P[i * 4 + 1] - eye.y) ** 2 + (P[i * 4 + 2] - eye.z) ** 2); o.sort((a, b) => dd[b] - dd[a])
    const a = new Float32Array(n * 4), b = new Float32Array(n * 4), c = new Float32Array(n); o.forEach((i, j) => { a.set(P.subarray(i * 4, i * 4 + 4), j * 4); b.set(this.col.subarray(i * 4, i * 4 + 4), j * 4); c[j] = this.al[i] })
    this.bp.update(a); this.bc.update(b); this.ba.update(c); this.m.forcedInstanceCount = n
    const m = this.mat, A = G.atmo!; m.setVector3('eye', eye); m.setVector3('uSun', A.sun); m.setVector4('uSky', new Vector4(...A.kg as [number, number, number, number])); m.setVector4('uFog', new Vector4(...A.fog as [number, number, number, number])); m.setVector4('uLamp', lamp ?? new Vector4(0, 0, 0, 0)); m.setVector3('uLampC', LC); m.setVector3('uLampD', dir ?? LC)
  }
}
const LC = new Vector3(1, .93, .8)
/** 塵捲風：白天地面受熱產生，會四處遊走；經過太陽能板時能把灰塵吹掉（機會號、精神號真的遇過） */
export class Devil {
  t = Math.random() * 100; life = 0; k = 0
  constructor(public x: number, public z: number, public h: number, public r: number, public vx: number, public vz: number, public ttl = 70) {}
  draw(put: (x: number, y: number, z: number, s: number, r: number, g: number, b: number, rot: number, a: number) => void, dt: number, T: Terrain, eye: Vector3) {
    this.t += dt; this.life += dt; this.x += (this.vx + Math.sin(this.t * .31) * 1.2) * dt; this.z += (this.vz + Math.cos(this.t * .23) * 1.2) * dt; this.k = Math.min(1, this.life / 5, (this.ttl - this.life) / 6)
    if (this.k <= 0) return; const y0 = T.height(this.x, this.z), near = Math.hypot(this.x - eye.x, this.z - eye.z), N = near < 260 ? 86 : 46
    for (let i = 0; i < N; i++) {
      const u = i / N, y = u ** 1.35, w = this.t * (2.6 - y * 1.5) + i * 2.399, rad = this.r * (.28 + y * 1.5 + .28 * Math.sin(i * 3.7 + this.t * .7)), bend = Math.sin(y * 3 + this.t * .35) * this.r * 1.3 * y + this.vx * y * 1.6
      put(this.x + Math.cos(w) * rad + bend, y0 + y * this.h + .3, this.z + Math.sin(w) * rad + this.vz * y * 1.6, this.r * (.9 + y * 2.3), .56, .30, .165, i * .37 + this.t * .12, this.k * (.24 * (1 - y) ** .8 + .035) * (near < 6 ? .5 : 1))
    }
    if (u01() < .5) { const a = u01() * 6.28; put(this.x + Math.cos(a) * this.r * 1.6, y0 + .3, this.z + Math.sin(a) * this.r * 1.6, this.r * 1.6, .52, .27, .145, a, .12 * this.k) }
  }
}
const u01 = Math.random

// ── 地面痕跡 ────────────────────────────────
Effect.ShadersStore.trackVertexShader = `precision highp float;attribute vec3 position;attribute vec2 uv;attribute float iA;uniform mat4 viewProjection;varying vec2 vU;varying vec3 vP;varying float vA;
#ifdef INST
attribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;
#endif
void main(){vec4 p=vec4(position,1.);
#ifdef INST
p=mat4(world0,world1,world2,world3)*p;vA=1.;
#else
vA=iA;
#endif
vU=uv;vP=p.xyz;gl_Position=viewProjection*p;gl_Position.z-=.00035*gl_Position.w;}`
Effect.ShadersStore.trackFragmentShader = `precision highp float;varying vec2 vU;varying vec3 vP;varying float vA;uniform vec3 eye;uniform vec3 uSun;uniform vec4 uSky;uniform vec4 uFog;uniform float foot;
${SKY_GLSL}
float hh(vec2 p){float x=abs(p.x);
 if(foot>.5){vec2 q=p;float w=.62-.16*smoothstep(-.2,.5,q.y)*0.+.12*smoothstep(.0,.6,q.y)-.10*exp(-pow((q.y+.12)*4.,2.));float e=length(vec2(q.x/w,max(abs(q.y)-.38,0.)/.55));float in_=smoothstep(1.05,.86,e);float tr=smoothstep(.35,.6,abs(sin(q.y*21.)));return -in_*(.65+.35*tr)+.55*smoothstep(.8,1.05,e)*smoothstep(1.45,1.1,e);}
 float in_=smoothstep(.86,.76,x);float tr=smoothstep(.25,.6,abs(sin((p.y+x*.35)*19.)))*in_;return -in_*(.55+.45*tr)+.6*smoothstep(.72,.90,x)*smoothstep(1.,.92,x);}
void main(){vec2 p=vU;float e=.02;float h0=hh(p),hx=hh(p+vec2(e,0.)),hy=hh(p+vec2(0.,e));vec2 g=vec2(hx-h0,hy-h0)/e;
 // 由畫面導數求出世界中的切線方向，再算受光
 vec3 dpx=dFdx(vP),dpy=dFdy(vP);vec2 dux=dFdx(vU),duy=dFdy(vU);float det=dux.x*duy.y-duy.x*dux.y;vec3 T=normalize((dpx*duy.y-dpy*dux.y)*sign(det)+1e-6),B=normalize((dpy*dux.x-dpx*duy.x)*sign(det)+1e-6);
 vec3 L=uSun;float s=-(g.x*dot(T,L)+g.y*dot(B,L))*.20*uSky.y*(1.-uSky.x);float edge=smoothstep(1.,.93,abs(p.x));if(foot>.5)edge=smoothstep(1.5,1.1,length(p*vec2(1.2,1.)));
 float d=length(vP-eye);float f=exp(-d*uFog.x)*smoothstep(70.,30.,d);float sh=clamp(s,-.55,.4)+h0*.20;
 vec3 c=sh<0.?vec3(.05,.027,.017):vec3(.60,.37,.235)*(uSky.y+.05);gl_FragColor=vec4(c,clamp(abs(sh)*1.25,0.,.72)*edge*f*vA);}`
export class Tracks {
  private foot: Mesh; private fm: Float32Array; private fi = 0; private strips: { m: Mesh; p: Float32Array; u: Float32Array; a: Float32Array; i: number; d: number; last: Vector3; on: boolean }[] = []; private mats: ShaderMaterial[] = []
  private FN = 260; private SN = 420
  constructor(private scene: Scene, private T: Terrain) {
    const mk = (n: string, inst: boolean) => { const m = new ShaderMaterial(n, scene, 'track', { attributes: ['position', 'uv', 'iA', ...(inst ? ['world0', 'world1', 'world2', 'world3'] : [])], uniforms: ['viewProjection', 'eye', 'uSun', 'uSky', 'uFog', 'foot'], defines: inst ? ['#define INST'] : [], needAlphaBlending: true }); m.backFaceCulling = false; m.disableDepthWrite = true; m.setFloat('foot', inst ? 1 : 0); this.mats.push(m); return m }
    this.foot = new Mesh('foot', scene); const vd = new VertexData(); const P: number[] = [], U: number[] = [], I: number[] = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { P.push((i - 1) * .13, 0, (j - 1) * .23); U.push((i - 1) * 1.2, (j - 1) * 1.35) } for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const a = j * 3 + i; I.push(a, a + 1, a + 4, a, a + 4, a + 3) } vd.positions = P; vd.uvs = U; vd.indices = I; vd.applyToMesh(this.foot)
    this.fm = new Float32Array(this.FN * 16); this.foot.material = mk('footM', true); this.foot.thinInstanceSetBuffer('matrix', this.fm, 16, false); this.foot.alwaysSelectAsActiveMesh = true; this.foot.isPickable = false; this.foot.alphaIndex = 2
    const sm = mk('trackM', false)
    for (let k = 0; k < 2; k++) {
      const N = this.SN, m = new Mesh('track' + k, scene), p = new Float32Array(N * 6), u = new Float32Array(N * 4), a = new Float32Array(N * 2), I: number[] = []; for (let i = 0; i < N; i++) { const q = (i + 1) % N; I.push(i * 2, i * 2 + 1, q * 2 + 1, i * 2, q * 2 + 1, q * 2) }
      const v = new VertexData(); v.positions = p; v.uvs = u; v.indices = I; v.applyToMesh(m, true); m.setVerticesBuffer(new VertexBuffer(scene.getEngine(), a, 'iA', true, false, 1)); m.material = sm; m.alwaysSelectAsActiveMesh = true; m.isPickable = false; m.alphaIndex = 1; this.strips.push({ m, p, u, a, i: 0, d: 0, last: new Vector3(1e9, 0, 0), on: false })
    }
  }
  step(x: number, z: number, yaw: number, left: boolean) {
    const n = this.T.normal(x, z), q = Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly as Vector3, n, new Quaternion()).multiply(Quaternion.RotationYawPitchRoll(yaw, 0, 0)); Matrix.Compose(new Vector3(left ? -1 : 1, 1, 1), q, new Vector3(x, this.T.height(x, z) + .012, z)).copyToArray(this.fm, this.fi * 16); this.fi = (this.fi + 1) % this.FN; this.foot.thinInstanceBufferUpdated('matrix')
  }
  /** 輪痕：side 0 左 1 右；on=false 表示離地，痕跡中斷 */
  roll(side: number, pos: Vector3, right: Vector3, on: boolean, w = .19) {
    const s = this.strips[side], d = Vector3.Distance(pos, s.last); if (d < .22 && on === s.on) return; if (!on && !s.on) { s.last.copyFrom(pos); return }
    const N = this.SN, i = s.i; if (d < 3) s.d += d
    for (const [k, e] of [[0, -1], [1, 1]] as const) { const x = pos.x + right.x * w * e, z = pos.z + right.z * w * e; s.p.set([x, Math.max(this.T.surface(x, z), pos.y - .10) + .025, z], (i * 2 + k) * 3); s.u.set([e, s.d], (i * 2 + k) * 2); s.a[i * 2 + k] = on && s.on && d < 3 ? 1 : 0 }
    const q = (i + 1) % N; for (const k of [0, 1]) { s.a[q * 2 + k] = 0; s.p.set(s.p.subarray((i * 2 + k) * 3, (i * 2 + k) * 3 + 3), (q * 2 + k) * 3) }
    s.i = q; s.last.copyFrom(pos); s.on = on; s.m.updateVerticesData('position', s.p); s.m.updateVerticesData('uv', s.u); s.m.updateVerticesData('iA', s.a)
  }
  update(eye: Vector3) { const A = G.atmo!; for (const m of this.mats) { m.setVector3('eye', eye); m.setVector3('uSun', A.sun); m.setVector4('uSky', new Vector4(...A.kg as [number, number, number, number])); m.setVector4('uFog', new Vector4(...A.fog as [number, number, number, number])) } }
}
