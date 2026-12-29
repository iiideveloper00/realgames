// 塵土特效：輪胎揚塵、腳步塵、塵捲風、腳印與輪痕。火星空氣稀薄，粗顆粒走拋物線落下，細塵才會飄。
import { Scene } from '@babylonjs/core/scene'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Buffer, VertexBuffer } from '@babylonjs/core/Buffers/buffer'
import { Matrix, Quaternion, Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Effect } from '@babylonjs/core/Materials/effect'
import { Constants } from '@babylonjs/core/Engines/constants'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { SKY_GLSL } from './atmo'
import { TONE_GLSL, TONE_U, toned } from './tone'
import { G } from './materials'
import { Geo, rngOf, type V3 } from '../geo'
import { M } from '../mats'
import { PORT } from '../base/extras'
import type { Terrain } from './terrain'

Effect.ShadersStore.dustVertexShader = `precision highp float;attribute vec3 position;attribute vec4 iPos;attribute vec4 iCol;uniform mat4 viewProjection;uniform mat4 view;uniform vec3 eye;varying vec2 vU;varying vec4 vC;varying vec3 vP;varying float vS;
void main(){vec3 r=vec3(view[0][0],view[1][0],view[2][0]),u=vec3(view[0][1],view[1][1],view[2][1]);float a=iCol.w*6.28;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;
 vec3 p=iPos.xyz+(r*q.x+u*q.y)*iPos.w;vU=position.xy;vC=iCol;vP=p;vS=iCol.w*17.;gl_Position=viewProjection*vec4(p,1.);vec3 E=eye-p;float el=length(E);vec4 b=viewProjection*vec4(p+E/el*min(iPos.w*.42,el*.5),1.);gl_Position.z=b.z/b.w*gl_Position.w;}`
Effect.ShadersStore.dustFragmentShader = `precision highp float;varying vec2 vU;varying vec4 vC;varying vec3 vP;varying float vS;uniform vec3 eye;uniform vec3 uSun;uniform vec4 uSky;uniform vec4 uFog;uniform vec4 uLamp;uniform vec3 uLampC;uniform vec3 uLampD;
${SKY_GLSL}${TONE_GLSL}
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec3 V=vP-eye;float d=length(V);float fade=vA*smoothstep(.7,3.2,d);if(fade<.004)discard;
 float r=length(vU)*2.;float w=n(vU*3.2+vS)*.65+n(vU*7.+vS*2.)*.35;float a=smoothstep(1.,.15,r+(w-.5)*.9)*fade;
 if(a<.004)discard;V/=d;float mu=max(dot(V,uSun),0.);vec3 amb=skyCol(vec3(0.,1.,0.),uSun,uSky,1.);
 vec3 c=vC.rgb*(amb*1.35+vec3(1.,.86,.7)*uSky.y*(1.-uSky.x)*(.55+1.1*pow(mu,5.))*(.75+.5*(w-.5)+vU.y*.5));
 if(uLamp.w>0.){float ld=length(uLamp.xyz-vP);float lx=uLamp.w/(1.+ld*ld*.12)*(.05+.95*smoothstep(.35,.9,dot((vP-uLamp.xyz)/max(ld,.01),uLampD)));c+=vC.rgb*uLampC*lx/(1.+lx*.32);}
 float f=1.-exp(-d*uFog.x);c=mix(c,skyCol(normalize(vec3(V.x,max(V.y,.012),V.z)),uSun,uSky,.6),f);gl_FragColor=vec4(tone(c),a*(1.-f*.7));}`
  .replace('varying vec4 vC;', 'varying vec4 vC;varying float vA;')
Effect.ShadersStore.dustVertexShader = Effect.ShadersStore.dustVertexShader.replace('attribute vec4 iCol;', 'attribute vec4 iCol;attribute float iA;varying float vA;').replace('vS=iCol.w*17.;', 'vS=iCol.w*17.;vA=iA;')

interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; gs: number; a: number; t: number; life: number; g: number; drag: number; seed: number; c: number }
export class Dust {
  private max = 520; private ps: P[] = []; private pos: Float32Array; private col: Float32Array; private al: Float32Array; private m: Mesh; mat: ShaderMaterial
  private buf: Buffer; count = 0; wind = new Vector3(1.4, 0, .5); scale = 1
  devils: Devil[] = []; private pool: P[] = []; private oi: Uint16Array; private cnt = new Uint16Array(257); private bk: Uint8Array; private op: Float32Array; private n = 0
  constructor(private scene: Scene, private terrain: Terrain) {
    const m = this.m = new Mesh('dust', scene), vd = new VertexData(); vd.positions = [-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0]; vd.indices = [0, 1, 2, 0, 2, 3]; vd.applyToMesh(m)
    const e = scene.getEngine(), M = this.max; this.pos = new Float32Array(M * 4); this.col = new Float32Array(M * 4); this.al = new Float32Array(M); this.op = new Float32Array(M * 9); this.oi = new Uint16Array(M); this.bk = new Uint8Array(M)
    this.buf = new Buffer(e, this.op, true, 9, false, true)   // 位置、顏色、濃淡排在同一塊，每格只上傳一次
    for (const [k, o, z] of [['iPos', 0, 4], ['iCol', 4, 4], ['iA', 8, 1]] as [string, number, number][]) m.setVerticesBuffer(this.buf.createVertexBuffer(k, o, z, 9, true)); m.alwaysSelectAsActiveMesh = true; m.isPickable = false
    this.mat = toned(new ShaderMaterial('dust', scene, 'dust', { attributes: ['position', 'iPos', 'iCol', 'iA'], uniforms: ['viewProjection', 'view', 'eye', 'uSun', 'uSky', 'uFog', 'uLamp', 'uLampC', 'uLampD', ...TONE_U], needAlphaBlending: true }))
    this.mat.backFaceCulling = false; this.mat.disableDepthWrite = true; this.mat.alphaMode = Constants.ALPHA_COMBINE; m.material = this.mat; m.alphaIndex = 50
  }
  puff(x: number, y: number, z: number, vx: number, vy: number, vz: number, o: Partial<P> = {}) { if (this.ps.length >= this.max - 240) this.pool.push(this.ps.shift()!); const p = this.pool.pop() ?? {} as P; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.s = o.s ?? .5; p.gs = o.gs ?? .8; p.a = o.a ?? .3; p.t = 0; p.life = o.life ?? 2; p.g = o.g ?? 1.2; p.drag = o.drag ?? .9; p.seed = Math.random(); p.c = o.c ?? 1; this.ps.push(p) }
  parts(): [ShaderMaterial, Mesh] { return [this.mat, this.m] }
  clear() { this.ps.length = 0 }
  /** 腳步或落地：低矮、往外擴的一圈 */
  step(p: Vector3, k: number) { const n = Math.round(3 + k * 9); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (.25 + Math.random() * .7) * (.5 + k); this.puff(p.x + Math.cos(a) * .12, p.y + .05, p.z + Math.sin(a) * .12, Math.cos(a) * v, .25 + Math.random() * .5 * k, Math.sin(a) * v, { s: .16 + .2 * k, gs: .55, a: .16 + .12 * k, life: 1 + Math.random() * 1.1, g: .8 }) } }
  update(dt: number, eye: Vector3, storm: number, lamp: Vector4 | null, dir?: Vector3) {
    if (!this.ps.length && !this.devils.length && storm <= .15 && !this.count && !this.m.isEnabled()) return
    const ps = this.ps, max = this.max; this.n = 0; let w = 0; const L0 = ps.length
    for (let i = 0; i < L0; i++) {
      const p = ps[i]; p.t += dt; if (p.t > p.life) { this.pool.push(p); continue } ps[w++] = p
      p.vy -= p.g * dt; const d = Math.exp(-p.drag * dt); p.vx = this.wind.x * .25 + (p.vx - this.wind.x * .25) * d; p.vz = this.wind.z * .25 + (p.vz - this.wind.z * .25) * d; p.vy *= d
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const gy = this.terrain.height(p.x, p.z) + p.s * .12; if (p.y < gy) { p.y = gy; p.vy = Math.abs(p.vy) * .15 } p.s += p.gs * dt * (1 - p.t / p.life)
    } ps.length = w
    // 直接寫進陣列，不經過「一次傳十個小數」的函式：那樣每一粒塵都會生出十個暫存物件
    for (const d of this.devils) this.n = d.draw(this.pos, this.col, this.al, this.n, max, dt, this.terrain, eye)
    const P = this.pos, C = this.col, al = this.al, a = this.op, o = this.oi, K = this.cnt, B = this.bk, ex = eye.x, ey = eye.y, ez = eye.z; let n = this.n
    // 沙塵暴：鏡頭附近一陣一陣低飛的沙幕
    if (storm > .15) { const N = Math.min(Math.round(46 * storm), max - n), ft = G.atmo!.fog[3]; for (let i = 0; i < N; i++, n++) { const sp = 9 + (i % 5) * 2.2, L = 46, t = ft * sp + i * 17.31; const ox = ((t + eye.x * -1) % L + L) % L - L / 2, oz = (((i * 7.77 + t * .22 - eye.z) % L) + L) % L - L / 2, x = eye.x + ox, z = eye.z + oz, d = Math.sqrt(ox * ox + oz * oz), q = n * 4; P[q] = x; P[q + 1] = this.terrain.height(x, z) + .7 + (i % 7) * .55; P[q + 2] = z; P[q + 3] = 4 + (i % 4) * 1.6; C[q] = .46; C[q + 1] = .22; C[q + 2] = .105; C[q + 3] = i * .13; al[n] = .17 * storm * Math.min(1, Math.max(0, (d - 2.5) / 5)) * Math.min(1, (L / 2 - d) / 7 + .001) } }
    for (let i = 0; i < ps.length && n < max; i++, n++) { const p = ps[i], k = p.t / p.life, q = n * 4; P[q] = p.x; P[q + 1] = p.y; P[q + 2] = p.z; P[q + 3] = p.s; C[q] = .47 * p.c; C[q + 1] = .285 * p.c; C[q + 2] = .175 * p.c; C[q + 3] = p.seed; al[n] = p.a * Math.min(1, p.t * 9) * Math.pow(1 - k, 1.4) * this.scale }
    // 分桶時直接跳過整張都會被捨棄的粒子，不先搬移兩份四元向量。
    let visible = 0
    K.fill(0)
    for (let i = 0; i < n; i++) if (al[i] >= .004) {
      const q = i * 4, d = Math.sqrt((P[q] - ex) ** 2 + (P[q + 1] - ey) ** 2 + (P[q + 2] - ez) ** 2)
      const k = 255 - Math.min(255, Math.log2(1 + d) * 28 | 0)
      B[i] = k; K[k + 1]++; visible++
    }
    this.n = this.count = visible
    if (this.m.isEnabled() !== (visible > 0)) this.m.setEnabled(visible > 0)
    if (!visible) return
    for (let k = 0; k < 256; k++) K[k + 1] += K[k]
    for (let i = 0; i < n; i++) if (al[i] >= .004) o[K[B[i]]++] = i
    n = visible
    for (let j = 0; j < n; j++) { const q = o[j] * 4, r = j * 9; for (let k = 0; k < 4; k++) { a[r + k] = P[q + k]; a[r + 4 + k] = C[q + k] } a[r + 8] = al[o[j]] }
    // 只送真的用到的那一段
    this.buf.updateDirectly(a, 0, n); this.m.forcedInstanceCount = n
    const m = this.mat, A = G.atmo!; m.setVector3('eye', eye); m.setVector3('uSun', A.sun); m.setVector4('uSky', A.vk); m.setVector4('uFog', A.vf); m.setVector4('uLamp', lamp ?? L0V); m.setVector3('uLampC', LC); m.setVector3('uLampD', dir ?? LC)
  }
}
/** 只更新緩衝區裡的一小段：off 是第幾個浮點數，n 是幾個頂點 */
const send = (b: VertexBuffer, d: Float32Array, off: number, n?: number) => (b as any)._buffer.updateDirectly(d, off, n)
const LC = new Vector3(1, .93, .8), L0V = new Vector4(0, 0, 0, 0)
/** 塵捲風：白天地面受熱產生，會四處遊走；經過太陽能板時能把灰塵吹掉（機會號、精神號真的遇過） */
export class Devil {
  t = Math.random() * 100; life = 0; k = 0
  constructor(public x: number, public z: number, public h: number, public r: number, public vx: number, public vz: number, public ttl = 70) {}
  draw(P: Float32Array, C: Float32Array, al: Float32Array, n: number, max: number, dt: number, T: Terrain, eye: Vector3) {
    this.t += dt; this.life += dt; this.x += (this.vx + Math.sin(this.t * .31) * 1.2) * dt; this.z += (this.vz + Math.cos(this.t * .23) * 1.2) * dt; this.k = Math.min(1, this.life / 5, (this.ttl - this.life) / 6)
    if (this.k <= 0) return n; const { x: X, z: Z, r: R, h: H, t: tt, vx, vz, k } = this, y0 = T.height(X, Z), near = Math.sqrt((X - eye.x) ** 2 + (Z - eye.z) ** 2), N = near < 260 ? 86 : 46, dim = near < 6 ? .5 : 1
    for (let i = 0; i < N && n < max; i++, n++) {
      const u = i / N, y = Math.pow(u, 1.35), w = tt * (2.6 - y * 1.5) + i * 2.399, rad = R * (.28 + y * 1.5 + .28 * Math.sin(i * 3.7 + tt * .7)), bend = Math.sin(y * 3 + tt * .35) * R * 1.3 * y + vx * y * 1.6, q = n * 4
      P[q] = X + Math.cos(w) * rad + bend; P[q + 1] = y0 + y * H + .3; P[q + 2] = Z + Math.sin(w) * rad + vz * y * 1.6; P[q + 3] = R * (.9 + y * 2.3); C[q] = .56; C[q + 1] = .30; C[q + 2] = .165; C[q + 3] = i * .37 + tt * .12; al[n] = k * (.24 * Math.pow(1 - y, .8) + .035) * dim
    }
    if (n < max && u01() < .5) { const a = u01() * 6.28, q = n * 4; P[q] = X + Math.cos(a) * R * 1.6; P[q + 1] = y0 + .3; P[q + 2] = Z + Math.sin(a) * R * 1.6; P[q + 3] = R * 1.6; C[q] = .52; C[q + 1] = .27; C[q + 2] = .145; C[q + 3] = a; al[n++] = .12 * k } return n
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
${TONE_GLSL}
float fine=1.;
float hh(vec2 p){float x=abs(p.x);
 if(foot>.5){vec2 q=p;float w=.62-.16*smoothstep(-.2,.5,q.y)*0.+.12*smoothstep(.0,.6,q.y)-.10*exp(-pow((q.y+.12)*4.,2.));float e=length(vec2(q.x/w,max(abs(q.y)-.38,0.)/.55));float in_=smoothstep(1.05,.86,e);float tr=smoothstep(.35,.6,abs(sin(q.y*21.)));return -in_*(.65+.35*tr)+.55*smoothstep(.8,1.05,e)*smoothstep(1.45,1.1,e);}
 float in_=smoothstep(.86,.76,x);float tr=mix(.62,smoothstep(.25,.6,abs(sin((p.y+x*.35)*19.))),fine)*in_;return -in_*(.55+.45*tr)+.6*smoothstep(.72,.90,x)*smoothstep(1.,.92,x);}
void main(){vec2 p=vU;fine=1.-smoothstep(.02,.075,length(vec2(dFdx(p.y),dFdy(p.y))));/* 遠處一個畫素就跨過半道胎紋：改用平均深淺，才不會閃成鋸齒 */float e=.02;float h0=hh(p),hx=hh(p+vec2(e,0.)),hy=hh(p+vec2(0.,e));vec2 g=vec2(hx-h0,hy-h0)/e;
 // 由畫面導數求出世界中的切線方向，再算受光
 vec3 dpx=dFdx(vP),dpy=dFdy(vP);vec2 dux=dFdx(vU),duy=dFdy(vU);float det=dux.x*duy.y-duy.x*dux.y;vec3 T=normalize((dpx*duy.y-dpy*dux.y)*sign(det)+1e-6),B=normalize((dpy*dux.x-dpx*duy.x)*sign(det)+1e-6);
 vec3 L=uSun;float s=-(g.x*dot(T,L)+g.y*dot(B,L))*.20*uSky.y*(1.-uSky.x);float edge=smoothstep(1.,.93,abs(p.x));if(foot>.5)edge=smoothstep(1.5,1.1,length(p*vec2(1.2,1.)));
 float d=length(vP-eye);float f=exp(-d*uFog.x)*smoothstep(70.,30.,d);float sh=clamp(s,-.55,.4)+h0*.20;
 vec3 c=sh<0.?vec3(.05,.027,.017):vec3(.60,.37,.235)*(uSky.y+.05);gl_FragColor=vec4(tone(c),clamp(abs(sh)*1.25,0.,.72)*edge*f*vA);}`
export class Tracks {
  private foot: Mesh; private fm: Float32Array; private fi = 0; private strips: { m: Mesh; p: Float32Array; u: Float32Array; a: Float32Array; i: number; d: number; last: Vector3; on: boolean; vb: VertexBuffer[] }[] = []; private mats: ShaderMaterial[] = []
  private feet = 0; private rolling = false
  private FN = 260; private SN = 420
  constructor(private scene: Scene, private T: Terrain) {
    const mk = (n: string, inst: boolean) => { const m = toned(new ShaderMaterial(n, scene, 'track', { attributes: ['position', 'uv', 'iA', ...(inst ? ['world0', 'world1', 'world2', 'world3'] : [])], uniforms: ['viewProjection', 'eye', 'uSun', 'uSky', 'uFog', 'foot', ...TONE_U], defines: inst ? ['#define INST'] : [], needAlphaBlending: true })); m.backFaceCulling = false; m.disableDepthWrite = true; m.setFloat('foot', inst ? 1 : 0); this.mats.push(m); return m }
    this.foot = new Mesh('foot', scene); const vd = new VertexData(); const P: number[] = [], U: number[] = [], I: number[] = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { P.push((i - 1) * .13, 0, (j - 1) * .23); U.push((i - 1) * 1.2, (j - 1) * 1.35) } for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const a = j * 3 + i; I.push(a, a + 1, a + 4, a, a + 4, a + 3) } vd.positions = P; vd.uvs = U; vd.indices = I; vd.applyToMesh(this.foot)
    this.fm = new Float32Array(this.FN * 16); this.foot.material = mk('footM', true); this.foot.thinInstanceSetBuffer('matrix', this.fm, 16, false); this.foot.alwaysSelectAsActiveMesh = true; this.foot.isPickable = false; this.foot.alphaIndex = 2
    const sm = mk('trackM', false)
    for (let k = 0; k < 2; k++) {
      const N = this.SN, m = new Mesh('track' + k, scene), p = new Float32Array(N * 6), u = new Float32Array(N * 4), a = new Float32Array(N * 2), I: number[] = []; for (let i = 0; i < N; i++) { const q = (i + 1) % N; I.push(i * 2, i * 2 + 1, q * 2 + 1, i * 2, q * 2 + 1, q * 2) }
      const v = new VertexData(); v.positions = p; v.uvs = u; v.indices = I; v.applyToMesh(m, true); m.setVerticesBuffer(new VertexBuffer(scene.getEngine(), a, 'iA', true, false, 1)); m.material = sm; m.alwaysSelectAsActiveMesh = true; m.isPickable = false; m.alphaIndex = 1; this.strips.push({ m, p, u, a, i: 0, d: 0, last: new Vector3(1e9, 0, 0), on: false, vb: ['position', 'uv', 'iA'].map(k => m.getVertexBuffer(k)!) })
    }
  }
  step(x: number, z: number, yaw: number, left: boolean) {
    if (this.feet < this.FN) this.foot.thinInstanceCount = ++this.feet
    const n = this.T.normal(x, z), q = Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly as Vector3, n, new Quaternion()).multiply(Quaternion.RotationYawPitchRoll(yaw, 0, 0)); Matrix.Compose(new Vector3(left ? -1 : 1, 1, 1), q, new Vector3(x, this.T.height(x, z) + .012, z)).copyToArray(this.fm, this.fi * 16); const o = this.fi * 16; (this.foot as any)._thinInstanceDataStorage.matrixBuffer.updateDirectly(this.fm.subarray(o, o + 16), o); this.fi = (this.fi + 1) % this.FN
  }
  /** 輪痕：side 0 左 1 右；on=false 表示離地，痕跡中斷 */
  roll(side: number, pos: Vector3, right: Vector3, on: boolean, w = .19) {
    const s = this.strips[side], d = Vector3.Distance(pos, s.last); if (d < .22 && on === s.on) return; if (!on && !s.on) { s.last.copyFrom(pos); return }
    if (on && s.on && d < 3) this.rolling = true
    const N = this.SN, i = s.i; if (d < 3) s.d += d
    for (const [k, e] of [[0, -1], [1, 1]] as const) { const x = pos.x + right.x * w * e, z = pos.z + right.z * w * e; s.p.set([x, Math.max(this.T.surface(x, z), pos.y - .10) + .025, z], (i * 2 + k) * 3); s.u.set([e, s.d], (i * 2 + k) * 2); s.a[i * 2 + k] = on && s.on && d < 3 ? 1 : 0 }
    const q = (i + 1) % N; for (const k of [0, 1]) { s.a[q * 2 + k] = 0; s.p.set(s.p.subarray((i * 2 + k) * 3, (i * 2 + k) * 3 + 3), (q * 2 + k) * 3) }
    s.i = q; s.last.copyFrom(pos); s.on = on; const [a, b, c] = s.vb, e = q > i ? i + 2 : i + 1, put = (j: number, e: number) => { send(a, s.p.subarray(j * 6, e * 6), j * 6); send(b, s.u.subarray(j * 4, e * 4), j * 4); send(c, s.a.subarray(j * 2, e * 2), j * 2) }; put(i, e); if (q < i) put(q, q + 1)   // 相鄰兩段一次送
  }
  /** 換到另一片地：舊的腳印和輪痕全部擦掉 */
  clear() { this.feet = this.fi = 0; this.rolling = false; this.fm.fill(0); (this.foot as any)._thinInstanceDataStorage.matrixBuffer.updateDirectly(this.fm, 0); for (const s of this.strips) { s.a.fill(0); send(s.vb[2], s.a, 0); s.on = false; s.last.set(1e9, 0, 0) } }
  private yards: Mesh[][] = []
  private site = 0
  // 舊車道、補給員腳印和纜線只在對應場地建立一次。與動態痕跡共用原有的兩套著色器。
  private yard(port: boolean) {
    const T=this.T, random=rngOf(port?731:439)
    const [x,z]=port?[PORT[0]+11,PORT[1]+12]:[-26,-34]
    const yaw=port?-2.38:.6, s=Math.sin(yaw), c=Math.cos(yaw)
    const place=(u:number,v:number,h:number):V3=>{
      const X=x+u*c+v*s,Z=z-u*s+v*c
      return [X,T.surface(X,Z)+h,Z]
    }
    const foot=new Mesh('yardPrints',this.scene), matrices=new Float32Array(32*16)
    this.foot.geometry!.applyToMesh(foot)
    for(let i=0;i<32;i++){
      const v=i*.59-3,u=.54*Math.sin(v*.38)+(i%2?-.16:.16)-.67
      const p=new Vector3(...place(u,v,.019))
      const q=Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly as Vector3,T.normal(p.x,p.z),new Quaternion())
      q.multiplyInPlace(Quaternion.RotationYawPitchRoll(yaw+.2*Math.cos(v*.38)+random()*.14,0,0))
      Matrix.Compose(new Vector3(i%2?1:-1,1,1),q,p).copyToArray(matrices,i*16)
    }
    foot.thinInstanceSetBuffer('matrix',matrices,16,true)
    foot.material=this.mats[0];foot.alphaIndex=2
    const rut=new Mesh('yardRuts',this.scene), vd=new VertexData()
    const P:number[]=[], U:number[]=[], I:number[]=[], A:number[]=[]
    for(const side of [-1,1])for(let j=0;j<=52;j++){
      const v=j*.48-5,center=1.25+side*1.07+.85*Math.sin(v*.24)
      const i=P.length/3
      for(const k of [-1,1]){
        P.push(...place(center+k*.215,v,.021));U.push(k,v)
        A.push(Math.min(1,j*.18,(52-j)*.16)*(.61+random()*.32))
      }
      if(j)I.push(i-2,i-1,i+1,i-2,i+1,i)
    }
    vd.positions=P;vd.uvs=U;vd.indices=I;vd.applyToMesh(rut)
    rut.setVerticesBuffer(new VertexBuffer(this.scene.getEngine(),new Float32Array(A),'iA',false,false,1))
    rut.material=this.mats[1];rut.alphaIndex=1
    const details=new Geo()
    for(const k of [0,1]){
      const wire:V3[]=[]
      for(let i=0;i<=42;i++){
        const v=.43*i-3
        wire.push(place(-3.2+.8*Math.sin(v*.51)+.18*k+.15*Math.sin(v*1.7+k),v,.035))
      }
      details.col(k?.44:.047,k?.115:.033,.022).tube(wire,k?.029:.05,6)
    }
    for(let i=0;i<76;i++){
      const v=random()*18-3,u=(random()<.5?1:-1)*(2.8+random()*4)
      const r=.03+.2*random()**3,l=.12+random()*.17
      details.col(l,l*.66,l*.48).at(...place(u,v,.003),random()*.3,random()*5).slab(r*1.6,r*.69,r).end()
    }
    const pile=details.mesh('yard',this.scene,M.paint,false)
    for(const m of [pile,rut,foot]){m.isPickable=false;m.freezeWorldMatrix()}
    return [pile,rut,foot]
  }
  update(eye: Vector3, warm = false, site=0) {
    if(this.site!==site){
      for(const m of this.yards[this.site]??[])m.setEnabled(false)
      if(site)for(const m of this.yards[site]??=this.yard(site===2))m.setEnabled(true)
      this.site=site
    }
    const foot = warm || this.feet > 0, roll = warm || this.rolling
    if (this.foot.isEnabled() !== foot) this.foot.setEnabled(foot)
    if (this.strips[0].m.isEnabled() !== roll) for (const s of this.strips) s.m.setEnabled(roll)
    if (!foot && !roll && !site) return
    const A = G.atmo!; for (const m of this.mats) { m.setVector3('eye', eye); m.setVector3('uSun', A.sun); m.setVector4('uSky', A.vk); m.setVector4('uFog', A.vf) } }
}
