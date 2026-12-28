import { Vector4 } from '@babylonjs/core/Maths/math.vector'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
import { Constants } from '@babylonjs/core/Engines/constants'
import { ParticleSystem } from '@babylonjs/core/Particles/particleSystem'
import { Color4 } from '@babylonjs/core/Maths/math.color'
import type { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Scene } from '@babylonjs/core/scene'
import { clamp, damp, rng, V } from '../core/math'
import { TONE } from './glsl'
import type { Env } from './env'
import type { Texture } from '@babylonjs/core/Materials/Textures/texture'
import type { Fx } from './fx'
const HD = 'precision highp float;', K = 12, Q = 6, NP = 96, NS = 4
// 火焰：每處六片直立面片，一次繪製；形狀完全由雜訊往上捲
ShaderStore.ShadersStore['fireVertexShader'] = `${HD}attribute vec3 position;attribute vec2 uv;attribute vec2 uv2;attribute vec4 color;uniform mat4 viewProjection;uniform vec3 uCam;uniform vec4 uWind;varying vec2 vU;varying vec4 vC;varying float vD;
void main(){vec3 d=uCam-position;vec3 r=normalize(vec3(d.z,0.,-d.x)+vec3(.0001));float s=uv2.x;vec3 p=position+r*(uv.x-.5)*s*1.25+vec3(0.,uv.y*s*1.55-.12*s,0.)+vec3(uWind.x,0.,uWind.y)*uv.y*uv.y*s*.045;vU=uv;vC=color;vC.a=uv2.y;vD=length(d);gl_Position=viewProjection*vec4(p,1.);}`
ShaderStore.ShadersStore['fireFragmentShader'] = `${HD}varying vec2 vU;varying vec4 vC;varying float vD;uniform float uT,uFog;${TONE}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n2(p)*.5+n2(p*2.1+3.7)*.27+n2(p*4.3+8.1)*.15+n2(p*8.7+1.3)*.08;}
void main(){float sd=vC.r*57.,t=uT*(1.0+.35*vC.g);vec2 p=vec2((vU.x-.5)*2.,vU.y);float a=fb(vec2(p.x*1.5+sd,p.y*1.6-t*1.25)),b=fb(vec2(p.x*3.1-sd,p.y*2.7-t*2.1));p.x+=(a-.5)*1.15*p.y+(b-.5)*.35;
 float w=mix(.62,.10,pow(p.y,.8))*(.75+.6*a);float s=1.-smoothstep(w*.25,w,abs(p.x));float top=.45+.62*a;s*=1.-smoothstep(top*.55,top,p.y+(b-.5)*.5);s*=smoothstep(0.,.10,vU.y+.02);
 float f=clamp(s*(.65+.9*b),0.,1.)*vC.a;if(f<.012)discard;vec3 c=mix(vec3(.42,.030,.003),vec3(1.05,.20,.014),smoothstep(.05,.42,f));c=mix(c,vec3(1.9,.78,.12),smoothstep(.40,.78,f));c=mix(c,vec3(2.4,1.55,.52),smoothstep(.82,1.,f)*(1.-vU.y));float al=smoothstep(.02,.40,f);float fg=exp(-vD*uFog);c*=al*fg;if(uTone.w>.5)c=vec3(f*1.6);gl_FragColor=vec4(outC(c,1.).rgb*al,al*fg);}`
// 大煙柱：一團團的煙沿著風向往上長大，全在頂點著色器裡算，一次繪製；幾公里外就看得到
ShaderStore.ShadersStore['plumeVertexShader'] = `${HD}attribute vec3 position;attribute vec2 uv;uniform mat4 viewProjection;uniform vec3 uCam;uniform vec4 uWind,uS[${NS}];uniform float uT,uK,uFog;varying vec2 vU,vR;varying vec2 vA;
float h(float n){return fract(sin(n)*43758.5453);}
void main(){float id=position.x,r=h(id*12.9898+.3),q=h(id*78.233+.7),j=floor(id/${NS}.);int k=int(id-j*${NS}.+.5);vec4 s=uS[k];float a=fract(uT/26.+(j+float(k)*.27+r*.6)/${NP / NS}.);
 float z=(4.5+34.*pow(a,.8))*(.8+.45*r)*uK;vec3 p=s.xyz+vec3(uWind.x*12.*a*(.3+a),185.*uK*pow(a,1.2)+z*.3,uWind.y*12.*a*(.3+a))+(vec3(r,q,h(id*3.7))-.5)*z*.8;
 vec3 d=uCam-p;float D=length(d);d/=D;vec3 x=normalize(vec3(d.z,0.,-d.x)+vec3(.0001)),y=cross(d,x);vec2 c=uv*2.-1.;float g=r*6.283+(q-.5)*uT*.22,cs=cos(g),sn=sin(g);vU=c;vR=vec2(c.x*cs-c.y*sn,c.x*sn+c.y*cs)*.5+.5;
 vA=vec2(s.w*smoothstep(0.,.03,a)*(1.-smoothstep(.45,1.,a))*exp(-pow(D*uFog,2.))*smoothstep(z*.7,z*1.8+6.,D),exp(-a*11.)*s.w);gl_Position=viewProjection*vec4(p+(x*c.x+y*c.y)*z,1.);}`
ShaderStore.ShadersStore['plumeFragmentShader'] = `${HD}varying vec2 vU,vR;varying vec2 vA;uniform sampler2D uTex;uniform vec3 uLit;${TONE}
void main(){float n=texture2D(uTex,vR).a,al=smoothstep(.04,.62,n)*vA.x*.93;if(al<.012)discard;float m=texture2D(uTex,vR*.5+.22).a,l=clamp(.42+.48*vU.y+(n-m)*.55,0.,1.);
 vec3 c=uLit*(.05+.50*l*l)+vec3(1.25,.34,.045)*vA.y*(.35+.9*(1.-l))*n;if(uTone.w>.5)c=vec3(.42+.3*vA.y);gl_FragColor=vec4(outC(c,1.).rgb,al);}`
export interface Flame { /** 畫面上放大幾倍（遠遠就要看得到的大火） */ big: number; p: Vector3; /** 0＝熄滅，1＝旺 */ k: number; size: number; shown: number; halo: ReturnType<Fx['addHalo']>; smoke: boolean; /** 燒在船上：每幀跟著船 */ follow?: () => Vector3; site: number }
/** 火場：火焰、黑煙、白色水蒸氣與吊桶放水 */
export class FireSys {
  list: Flame[] = []; private mesh: Mesh; private mat: ShaderMaterial; private pos = new Float32Array(K * Q * 12); private u2 = new Float32Array(K * Q * 8); private smoke: ParticleSystem; private steam: ParticleSystem; private water: ParticleSystem; private R = Array.from({ length: K * Q }, ((r) => () => [r() - 0.5, r() - 0.5, r(), r()])(rng(17))); private t = 0; private src: Flame | null = null; private st: Vector3 = V(); private wp = V(); private wv = V(); pour = 0
  private pa = new Array<number>(NS * 4).fill(0); private plume: Mesh; private pm: ShaderMaterial; private ps = new Float32Array(NS * 4); private pk = 0; /** 整場火有多旺、火的中心：照在海面上 */ heat = 0; core = V()
  constructor(private scene: Scene, private fx: Fx, private env: Env, tier: number) {
    const uv: number[] = [], col: number[] = [], ix: number[] = []; for (let i = 0; i < K * Q; i++) { uv.push(0, 0, 1, 0, 1, 1, 0, 1); for (let k = 0; k < 4; k++) col.push(this.R[i][2], this.R[i][3], 0, 1); const o = i * 4; ix.push(o, o + 1, o + 2, o, o + 2, o + 3) }
    const m = (this.mesh = new Mesh('fire', scene)), v = new VertexData(); v.positions = this.pos; v.uvs = uv; v.uvs2 = this.u2; v.colors = col; v.indices = ix; v.applyToMesh(m, true); m.alwaysSelectAsActiveMesh = true; m.isPickable = false; m.alphaIndex = 30; m.setEnabled(false)
    this.mat = new ShaderMaterial('fire', scene, 'fire', { attributes: ['position', 'uv', 'uv2', 'color'], uniforms: ['viewProjection', 'uCam', 'uWind', 'uT', 'uFog', 'uTone'], needAlphaBlending: true }); this.mat.alphaMode = Constants.ALPHA_PREMULTIPLIED; this.mat.backFaceCulling = false; this.mat.disableDepthWrite = true; m.material = this.mat
    { const p: number[] = [], w: number[] = [], x: number[] = []; for (let i = 0; i < NP; i++) { for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push(i, 0, 0); w.push(a, b) } const o = i * 4; x.push(o, o + 1, o + 2, o, o + 2, o + 3) } const q = (this.plume = new Mesh('plume', scene)), d = new VertexData(); d.positions = p; d.uvs = w; d.indices = x; d.applyToMesh(q); q.alwaysSelectAsActiveMesh = true; q.isPickable = false; q.doNotSyncBoundingInfo = true; q.alphaIndex = 28; q.setEnabled(false)
      const t = (this.pm = new ShaderMaterial('plume', scene, 'plume', { attributes: ['position', 'uv'], uniforms: ['viewProjection', 'uCam', 'uWind', 'uS', 'uT', 'uK', 'uFog', 'uTone', 'uLit'], samplers: ['uTex'], needAlphaBlending: true })); t.backFaceCulling = false; t.disableDepthWrite = true; t.setTexture('uTex', fx.washPS.particleTexture as Texture); t.setArray4('uS', [...this.ps]); q.material = t }
    const ps = (n: string, cap: number, mode: number) => { const s = new ParticleSystem(n, cap, scene); s.particleTexture = fx.washPS.particleTexture; s.blendMode = mode; s.emitter = V(); s.minAngularSpeed = -0.5; s.maxAngularSpeed = 0.5; s.maxInitialRotation = 6.28; s.updateSpeed = 1 / 60; s.emitRate = 0; s.minEmitPower = s.maxEmitPower = 1; s.applyFog = true; return s }, B = ParticleSystem.BLENDMODE_STANDARD
    this.smoke = ps('bsmoke', [90, 150, 220][tier], B); this.smoke.minLifeTime = 3.5; this.smoke.maxLifeTime = 7; this.smoke.minSize = 2.4; this.smoke.maxSize = 4.4; this.smoke.addSizeGradient(0, 0.7); this.smoke.addSizeGradient(1, 4.6)
    this.smoke.startPositionFunction = (_w, q) => { const f = this.src ?? this.pick(), z = f.size * f.big; q.set(f.p.x + (Math.random() - 0.5) * z * 0.5, f.p.y + z * (0.55 + Math.random() * 0.5), f.p.z + (Math.random() - 0.5) * z * 0.5) }; this.smoke.startDirectionFunction = (_w, d) => d.set((env.wind.x+this.outflow) * 0.75 + Math.random() - 0.5, 4.5 + Math.random() * 3, (env.wind.z+this.outflowZ) * 0.75 + Math.random() - 0.5)
    this.steam = ps('steam', 80, B); this.steam.minLifeTime = 1; this.steam.maxLifeTime = 2.4; this.steam.minSize = 2; this.steam.maxSize = 4; this.steam.addSizeGradient(0, 0.6); this.steam.addSizeGradient(1, 3.2); this.steam.startPositionFunction = (_w, q) => q.set(this.st.x + (Math.random() - 0.5) * 4, this.st.y + 0.5, this.st.z + (Math.random() - 0.5) * 4); this.steam.startDirectionFunction = (_w, d) => d.set(env.wind.x * 0.5 + (Math.random() - 0.5) * 4, 3 + Math.random() * 5, env.wind.z * 0.5 + (Math.random() - 0.5) * 4)
    this.water = ps('water', [160, 260, 340][tier], B); this.water.gravity = V(0, -9.8, 0); this.water.minLifeTime = 1.3; this.water.maxLifeTime = 2.6; this.water.minSize = 0.5; this.water.maxSize = 1.5; this.water.addSizeGradient(0, 0.8); this.water.addSizeGradient(1, 2.4); this.water.startPositionFunction = (_w, q) => q.set(this.wp.x + (Math.random() - 0.5) * 1.2, this.wp.y - Math.random() * 1.4, this.wp.z + (Math.random() - 0.5) * 1.2); this.water.startDirectionFunction = (_w, d) => d.set(this.wv.x * 0.9 + (Math.random() - 0.5) * 3, this.wv.y - 1 - Math.random() * 3, this.wv.z * 0.9 + (Math.random() - 0.5) * 3)
  }
  outflow = 0; outflowZ = 0
  private sleeping = true
  private pick() { const L = this.list.filter((f) => f.shown > 0.05 && f.smoke); return L[Math.floor(Math.random() * L.length)] ?? this.list[0] }
  add(p: Vector3, size: number, k = 1, smoke = true, big = 1) { this.sleeping = false; const f: Flame = { big, p: p.clone(), k, size, shown: k, halo: this.fx.addHalo([1, 0.42, 0.10], 1, size * 1.3 * big, big > 1 ? 0.022 : 0.012), smoke, site: 0 }; f.halo.p.set(p.x, p.y + size * 0.6, p.z); this.list.push(f); this.mesh.setEnabled(true); return f }
  remove(f: Flame) { this.fx.removeHalo(f.halo); const i = this.list.indexOf(f); if (i >= 0) this.list.splice(i, 1) }
  clear() { this.sleeping = true; this.smoke.emitRate = this.water.emitRate = this.steam.manualEmitCount = 0; for (const f of this.list) this.fx.removeHalo(f.halo); this.list = []; this.pour = this.heat = 0; this.ps.fill(0); this.mesh.setEnabled(false); this.plume.setEnabled(false); for (const s of [this.smoke, this.steam, this.water]) { s.stop(); s.reset() } }
  puff(p: Vector3, n = 26) { this.sleeping = false; this.st.copyFrom(p); if (!this.steam.isStarted() || this.steam.isStopping()) this.steam.start(); this.steam.manualEmitCount = Math.max(0, this.steam.manualEmitCount) + n }
  /** 吊桶正在放水：k = 出水量 */
  dump(p: Vector3, v: Vector3, k: number) { if (k > 0) this.sleeping = false; this.wp.copyFrom(p); this.wv.copyFrom(v); this.pour = k; if (k > 0 && (!this.water.isStarted() || this.water.isStopping())) this.water.start() }
  /** 大煙柱：最多四處火各一柱；火滅了，煙慢慢散 */
  private column(dt: number, cam: Vector3) {
    const L = this.lit, S = this.ps; L.length = 0; for (const f of this.list) if (f.smoke && f.shown > 0.05) L.push(f); let on = 0, h = 0, big = 0; this.core.setAll(0); for (const f of L) { const q = f.shown * f.size * f.big; h += q; big = Math.max(big, q); this.core.addInPlaceFromFloats(f.p.x * q, f.p.y * q, f.p.z * q) } if (h > 0) this.core.scaleInPlace(1 / h); this.heat = h
    for (let k = 0; k < NS; k++) { const f = L.length ? L[k % L.length] : null, i = k * 4, t = f ? Math.min(1, f.shown * f.size * f.big / 7) : 0; if (f && (S[i + 3] < 0.04 || Math.hypot(f.p.x - S[i], f.p.z - S[i + 2]) < 3)) { S[i] = f.p.x; S[i + 1] = f.p.y + f.size * f.big * 0.5; S[i + 2] = f.p.z; S[i + 3] = S[i + 3] === 0 && f.shown > 0.9 ? t : damp(S[i + 3], t, 1.2, dt) } else S[i + 3] = S[i + 3] < 0.02 ? 0 : damp(S[i + 3], 0, 0.5, dt); on = Math.max(on, S[i + 3]) }
    if (this.plume.isEnabled() !== on > 0.01) this.plume.setEnabled(on > 0.01); if (on <= 0.01) { this.pk = 0; return } const k1 = clamp(big / 8, 0.4, 1.25); this.pk = this.pk ? damp(this.pk, Math.max(k1, big ? 0 : this.pk), 0.6, dt) : k1
    const m = this.pm, e = this.env, fl = e.flash.w * 0.5; for (let i = 0; i < S.length; i++) this.pa[i] = S[i]; m.setArray4('uS', this.pa); m.setVector3('uCam', cam); m.setVector4('uWind', this.wind4.set(e.wind.x+this.outflow, e.wind.z+this.outflowZ, 0, 0)); m.setFloat('uT', e.time); m.setFloat('uK', this.pk); m.setFloat('uFog', e.fog * 0.6); m.setVector4('uTone', e.tone); m.setVector3('uLit', this.lighting.set(e.amb.x * 0.62 + e.sunCol.x * 0.10 + fl, e.amb.y * 0.60 + e.sunCol.y * 0.09 + fl, e.amb.z * 0.60 + e.sunCol.z * 0.09 + fl))
  }
  private wind4 = new Vector4(); private lighting = V()
  private lit: Flame[] = []
  get alive() { let n = 0; for (const f of this.list) if (f.k > 0 && f.smoke) n++; return n }
  update(dt: number, cam: Vector3) {
    if (this.sleeping) return
    this.water.emitRate = this.pour * this.water.getCapacity() * 0.75; if (!this.list.length && !this.pour) { this.smoke.emitRate = 0; if (this.steam.manualEmitCount <= 0) { this.steam.manualEmitCount = 0; if (!this.heat && !this.plume.isEnabled() && !this.steam.getActiveCount() && !this.water.getActiveCount()) { this.sleeping = true; return } } }
    const e = this.env, L = clamp((e.amb.x + e.amb.y + e.amb.z) / 3 * 1.3 + e.sunCol.x * 0.06 + e.flash.w * 0.4), g = Math.pow(clamp(L * e.w.exposure), 1 / 2.2), ir = e.ir ? 0.3 : 1; for (let i = 0; i < 2; i++) { const s = i ? this.water : this.steam; s.color1.set(g * ir, g * ir, g * ir, s === this.water ? 0.55 : 0.4); s.color2.set(g * 0.9 * ir, g * 0.94 * ir, g * 0.96 * ir, s === this.water ? 0.35 : 0.25); s.colorDead.set(g * ir, g * ir, g * ir, 0) }
    this.column(dt, cam); if (!this.list.length) return; this.t += dt; const b = g * 0.24 * ir; this.smoke.color1.set(b * 1.1 + 0.05 * ir, b, b * 0.95, 0.62); this.smoke.color2.set(b * 0.7, b * 0.7, b * 0.72, 0.5); (this.smoke.colorDead as Color4).set(b * 1.6, b * 1.6, b * 1.7, 0); let tot = 0
    let o = 0, u = 0; for (let i = 0; i < K; i++) { const f = this.list[i]; if (f) { if (f.follow) f.p.copyFrom(f.follow()); f.halo.p.set(f.p.x, f.p.y + f.size * 0.6, f.p.z); f.shown = damp(f.shown, f.k, f.k < f.shown ? 1.6 : 0.8, dt); if (f.smoke) tot += f.shown * f.size; f.halo.i = f.shown * 1.5 * (0.85 + 0.15 * Math.sin(this.t * 13 + i * 5) + 0.1 * Math.sin(this.t * 29 + i)); f.halo.on = f.shown > 0.03 } for (let q = 0; q < Q; q++) { const r = this.R[i * Q + q], z = f ? f.size * f.big : 0, s = f ? z * (0.72 + 0.5 * r[2]) * Math.sqrt(f.shown) : 0; for (let k = 0; k < 4; k++) { this.pos[o++] = f ? f.p.x + r[0] * z * 0.85 : 0; this.pos[o++] = f ? f.p.y : -900; this.pos[o++] = f ? f.p.z + r[1] * z * 0.85 : 0; this.u2[u++] = s; this.u2[u++] = f ? clamp(f.shown * 1.3) : 0 } } }
    this.mesh.updateVerticesData('position', this.pos); this.mesh.updateVerticesData('uv2', this.u2); const m = this.mat; m.setVector3('uCam', cam); m.setVector4('uWind', this.wind4.set(e.wind.x+this.outflow, e.wind.z+this.outflowZ, 0, 0)); m.setFloat('uT', this.t); m.setFloat('uFog', e.fog * 0.5); m.setVector4('uTone', e.tone)
    this.smoke.emitRate = Math.min(1, tot / 26) * this.smoke.getCapacity() / 5.2; if (tot > 0.5 && (!this.smoke.isStarted() || this.smoke.isStopping())) this.smoke.start()
  }
}
