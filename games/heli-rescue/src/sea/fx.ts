import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
import { Constants } from '@babylonjs/core/Engines/constants'
import { ParticleSystem } from '@babylonjs/core/Particles/particleSystem'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { Color4 } from '@babylonjs/core/Maths/math.color'
import { SpotLight } from '@babylonjs/core/Lights/spotLight'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Matrix, Quaternion, Vector2, Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import type { Scene } from '@babylonjs/core/scene'
import type { Camera } from '@babylonjs/core/Cameras/camera'
import { mats } from '../core/mats'
import { clamp, damp, fbm3, rng, V } from '../core/math'
import { Geo } from '../core/geo'
import { TONE } from './glsl'
import type { Env } from './env'
import type { Ocean } from './ocean'
const S = ShaderStore.ShadersStore, HD = 'precision highp float;'
// ---- 雨 ----
S['rainVertexShader'] = `${HD}attribute vec3 position;attribute vec2 uv;uniform mat4 viewProjection;uniform vec3 uCam,uVel,uRel;uniform float uT;varying vec2 vU;varying float vA;varying vec3 vW;
void main(){vec3 B=vec3(34.,24.,34.);vec3 p=position*B+uVel*uT;p=mod(p-uCam,B)-B*.5;float L=length(uRel);vec3 d=uRel/max(L,.1);vec3 s=normalize(cross(d,normalize(p+vec3(.001))));float ds=length(p);p+=d*(uv.y-.5)*min(L*.030,1.5)+s*(uv.x-.5)*(.006+ds*.0011);vU=uv;vA=smoothstep(.6,2.5,ds)*(1.-smoothstep(9.,17.,ds));vW=p+uCam;gl_Position=viewProjection*vec4(vW,1.);}`
S['rainFragmentShader'] = `${HD}varying vec2 vU;varying float vA;varying vec3 vW;uniform vec3 uAmb;uniform vec4 uSpotP,uSpotD;uniform vec3 uSpotC;uniform vec4 uFlash;uniform float uK;${TONE}
void main(){float a=(1.-abs(vU.x*2.-1.))*sin(vU.y*3.1416)*vA;vec3 c=uAmb*1.5+uFlash.w*vec3(.72,.82,1.);if(uSpotP.w>.5){vec3 L=uSpotP.xyz-vW;float d=length(L);float k=smoothstep(uSpotD.w-.01,1.,dot(-L/d,uSpotD.xyz));c+=uSpotC*k/(d*d+30.)*.5;}if(uTone.w>.5)c=vec3(.05);gl_FragColor=outC(c,a*uK);}`
// ---- 光暈（燈、信號彈） ----
S['haloVertexShader'] = `${HD}attribute vec3 position;attribute vec2 uv;attribute vec4 color;attribute vec2 uv2;uniform mat4 view,projection;varying vec2 vU;varying vec4 vC;void main(){vec4 p=view*vec4(position,1.);float s=max(uv2.x,p.z*uv2.y);p.xy+=(uv-.5)*2.*s;p.z-=min(s,.8);vU=uv*2.-1.;vC=color;gl_Position=projection*p;}`
S['haloFragmentShader'] = `${HD}varying vec2 vU;varying vec4 vC;void main(){float r=length(vU);if(r>1.)discard;float a=exp(-r*r*26.)*1.6+pow(1.-r,3.)*.34+.06*pow(1.-r,1.5)*(1.-smoothstep(.0,.10,abs(vU.y)));gl_FragColor=vec4(vC.rgb*vC.a*a,1.);}`
// ---- 光柱 ----
S['beamVertexShader'] = `${HD}attribute vec3 position;attribute vec3 normal;uniform mat4 world,viewProjection;varying vec3 vW,vN;varying float vL;void main(){vec4 w=world*vec4(position,1.);vW=w.xyz;vN=mat3(world)*normal;vL=position.y;gl_Position=viewProjection*w;}`
S['beamFragmentShader'] = `${HD}varying vec3 vW,vN;varying float vL;uniform vec3 uCam,uCol;uniform float uT,uK;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 V=normalize(uCam-vW);float f=abs(dot(normalize(vN),V));float r=.95;gl_FragColor=vec4(uCol*pow(f,1.7)*exp(-vL*3.6)*(1.-vL)*uK*r,1.);}`
// ---- 夜裡目標旁的光柱：永遠朝著鏡頭的一片，遠了也不會細到看不見 ----
S['pillarVertexShader'] = `${HD}attribute vec3 position;uniform mat4 viewProjection;uniform vec4 uP;uniform vec3 uCam;varying vec2 vU;void main(){vec2 d=uCam.xz-uP.xz;float l=max(length(d),1.);vec3 r=vec3(d.y,0.,-d.x)/l;float w=max(2.4,l*.012);vU=position.xy;gl_Position=viewProjection*vec4(uP.xyz+r*position.x*w+vec3(0.,position.y*uP.w,0.),1.);}`
S['pillarFragmentShader'] = `${HD}varying vec2 vU;uniform vec3 uCol;uniform float uT,uK;void main(){float x=abs(vU.x),y=vU.y;float a=(exp(-x*x*26.)*.9+exp(-x*x*5.)*.35*(1.-x))*pow(1.-y,1.5)*(.86+.14*sin(y*26.-uT*4.));gl_FragColor=vec4(uCol*a*uK,1.);}`
// ---- 擋風玻璃／鏡頭上的水珠：直接折射環境貼圖，不必複製畫面 ----
S['dropsVertexShader'] = `${HD}attribute vec3 position;varying vec2 vU;void main(){vU=position.xy;gl_Position=vec4(position.xy,0.,1.);}`
// 靜止水珠慢慢乾掉，氣流推動水痕，雨刷掃過後短暫清除。
S['dropsFragmentShader'] = `${HD}varying vec2 vU;uniform samplerCube uEnv;uniform mat4 uInv;uniform float uT,uAsp;uniform vec4 uP;uniform vec4 uFlash;${TONE}
vec3 h3(vec2 p){vec3 q=vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9)));return fract(sin(q)*43758.5453);}
vec3 stat(vec2 u,float s,float t,float dens){vec2 g=u*s,c=floor(g),f=fract(g)-.5;vec3 h=h3(c);float life=fract(t*(.10+.12*h.z)+h.x);vec3 k=h3(c+floor(t*(.10+.12*h.z)+h.x)*7.3);if(k.z>dens)return vec3(0.);vec2 o=(k.xy-.5)*.62;float r=(.10+.20*k.x)*smoothstep(0.,.03,life)*(1.-smoothstep(.55,1.,life));vec2 d=(f-o)*vec2(1.,.86);float l=length(d);float m=smoothstep(r,r*.72,l);return vec3(d/max(r,.01)*m,m);}
vec3 run(vec2 u,float s,float t,float sp){u.y-=t*sp;vec2 g=u*vec2(s,s*.28),c=floor(g);float cx=h3(vec2(c.x,3.)).x;g.y+=cx*9.;c=floor(g);vec2 f=fract(g)-.5;vec3 h=h3(c+1.7);if(h.z>.5)return vec3(0.);float wob=sin(g.y*9.+h.x*20.)*.09;vec2 d=vec2(f.x-(h.x-.5)*.6-wob,(f.y-.32)/.28*1.0);float l=length(d*vec2(1.,.9));float r=.10+.07*h.y;float m=smoothstep(r,r*.6,l);float tr=smoothstep(.055,.0,abs(d.x))*smoothstep(-.45,.25,f.y)*step(f.y,.32)*.7;return vec3((m>0.?d/r*m:vec2(d.x*14.*tr,0.)),max(m,tr*.75));}
void main(){vec2 u=vU*vec2(uAsp,1.);float amt=uP.x;vec3 a=stat(u,7.,uT,.55*amt)+stat(u+3.7,13.,uT*1.2,.7*amt)*.9+stat(u+9.1,25.,uT*1.4,.8*amt)*.7;vec3 b=run(u,5.,uT,uP.y)+run(u*1.4+2.3,6.,uT*1.1,uP.y*1.2);vec3 d=a+b*step(.05,uP.y);
 if(uP.z>.5){
  float w=1.;for(int i=0;i<2;i++){vec2 c=vec2(i==0?-.62*uAsp*.0-1.05:.72,-1.35);vec2 q=u-c;float an=atan(q.x,q.y),r=length(q);float ph=uT*5.2;float cur=sin(ph)*.62;if(r<1.95&&r>.35&&abs(an)<.70){float back=abs(an-cur);float dir=cos(ph)>0.?1.:-1.;float since=(an-cur)*dir<0.?back:1.9-back;w=min(w,smoothstep(.05,1.5,since)*.55);}}d*=w;d.z*=.4+.6*w;}
 if(d.z<.02)discard;vec2 n=clamp(d.xy,-1.,1.);vec4 wd=uInv*vec4(-vU+n*-1.15,1.,1.);vec3 dir=normalize(wd.xyz/wd.w);vec3 c=textureLod(uEnv,dir,1.6).rgb*(1.05-.5*dot(n,n))+vec3(.55)*pow(max(0.,1.-length(n-vec2(-.35,.45))*2.2),3.)*textureLod(uEnv,vec3(0.,1.,0.),4.).rgb*3.;c+=uFlash.w*vec3(.5,.58,.7)*max(n.y+.4,0.);
 if(uTone.w>.5)c=vec3(.04);gl_FragColor=outC(c,clamp(d.z,0.,1.)*uP.w*(.35+.55*dot(n,n)));}`
interface Halo { p: Vector3; c: [number, number, number]; i: number; size: number; px: number; on: boolean }
const BEAM = V(0.11, 0.118, 0.12)
export class Fx {
  halos: Halo[] = []
  powder = 0
  spot: SpotLight; spotOn = false; /** 自動降級時雨和水霧減半 */ thin = 1; spotDir = V(0, -1, 0); spotLevel = 0; /** 燈到照射目標的距離：近距離自動收光，人不會死白 */ spotDist = 40; /** 照著遠處的海面掃：光開大，水面和雨絲才看得到 */ spotFar = 0; private farK = 0; washPS: ParticleSystem; splashPS: ParticleSystem; smokePS: ParticleSystem; smokeAt: Vector3 | null = null
  private rain: Mesh; private rainN = 0; private rm: ShaderMaterial; private halo: Mesh; private beam: Mesh; private bm: ShaderMaterial; private drops: Mesh; private dm: ShaderMaterial; private boltT = 9; private bolt: Mesh | null = null; private hp: Float32Array; private hc: Float32Array; private h2: Float32Array; private wash = new Vector4(); private rainT = 0; private relV = V(); private dropT = 0
  constructor(private scene: Scene, private env: Env, private ocean: Ocean, tier: number) {
    const N = [700, 1300, 2200][tier], r = rng(3), p: number[] = [], uv: number[] = [], ix: number[] = []; for (let i = 0; i < N; i++) { const a = r(), b = r(), c = r(); for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push(a, b, c); uv.push(u, v) } const o = i * 4; ix.push(o, o + 1, o + 2, o, o + 2, o + 3) }
    this.rain = this.raw('rain', p, uv, ix); this.rainN = N; this.rm = new ShaderMaterial('rain', scene, 'rain', { attributes: ['position', 'uv'], uniforms: ['viewProjection', 'uCam', 'uVel', 'uRel', 'uT', 'uAmb', 'uSpotP', 'uSpotD', 'uSpotC', 'uFlash', 'uTone', 'uK'], needAlphaBlending: true }); this.rm.backFaceCulling = false; this.rm.disableDepthWrite = true; this.rain.material = this.rm; this.rain.alphaIndex = 50
    const M = 96; this.hp = new Float32Array(M * 12); this.hc = new Float32Array(M * 16); this.h2 = new Float32Array(M * 8); const hu: number[] = [], hi: number[] = []; for (let i = 0; i < M; i++) { hu.push(0, 0, 1, 0, 1, 1, 0, 1); const o = i * 4; hi.push(o, o + 1, o + 2, o, o + 2, o + 3) }
    const hm = (this.halo = new Mesh('halo', scene)), vd = new VertexData(); vd.positions = this.hp; vd.uvs = hu; vd.uvs2 = this.h2; vd.colors = this.hc; vd.indices = hi; vd.applyToMesh(hm, true); hm.alwaysSelectAsActiveMesh = true; hm.isPickable = false; const sm = new ShaderMaterial('halo', scene, 'halo', { attributes: ['position', 'uv', 'uv2', 'color'], uniforms: ['view', 'projection'], needAlphaBlending: true }); sm.alphaMode = Constants.ALPHA_ONEONE; sm.backFaceCulling = false; sm.disableDepthWrite = true; hm.material = sm; hm.alphaIndex = 60
    this.beam = new Geo().surf((u, v) => { const a = u * 6.283185, s = Math.sin(a), c = Math.cos(a); return [c * v, v, s * v, c, 0, s, u, v] }, 28, 8).build('beam', scene, null); this.bm = new ShaderMaterial('beam', scene, 'beam', { attributes: ['position', 'normal'], uniforms: ['world', 'viewProjection', 'uCam', 'uCol', 'uT', 'uK'], needAlphaBlending: true }); this.bm.alphaMode = Constants.ALPHA_ONEONE; this.bm.backFaceCulling = false; this.bm.disableDepthWrite = true; this.beam.material = this.bm; this.beam.alphaIndex = 40; this.beam.rotationQuaternion = new Quaternion(); this.beam.alwaysSelectAsActiveMesh = true
    this.drops = this.raw('drops', [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], [0, 0, 1, 0, 1, 1, 0, 1], [0, 1, 2, 0, 2, 3]); this.dm = new ShaderMaterial('drops', scene, 'drops', { attributes: ['position'], uniforms: ['uInv', 'uT', 'uAsp', 'uP', 'uFlash', 'uTone'], samplers: ['uEnv'], needAlphaBlending: true }); this.dm.backFaceCulling = false; this.dm.disableDepthWrite = true; this.dm.depthFunction = Constants.ALWAYS; this.drops.material = this.dm; this.drops.renderingGroupId = 1
    // 這些向量都在原物件上更新。只綁一次，雨或光束沒畫到時也不必重設。
    this.rm.setVector3('uVel', this.rainV).setVector3('uRel', this.relV).setVector3('uAmb', env.amb)
      .setVector4('uSpotP', ocean.spotP).setVector4('uSpotD', ocean.spotD).setVector3('uSpotC', ocean.spotC)
      .setVector4('uFlash', env.flash).setVector4('uTone', env.tone)
    this.dm.setVector4('uFlash', env.flash).setVector4('uTone', env.tone)
    this.bm.setVector3('uCol', BEAM)
    this.makePillar(); this.spot = new SpotLight('spot', V(), V(0, -1, 0), 0.4, 6, scene); this.spot.diffuse = new Color3(1, 0.97, 0.9); this.spot.intensity = 0
    const puff = mats.canvas('puff', 128, 128, (x) => { const im = x.createImageData(128, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const a = (i - 63.5) / 64, b = (j - 63.5) / 64, l = Math.hypot(a, b), n = fbm3(a * 2.4 + 5, b * 2.4, 1, 5), q = (j * 128 + i) * 4; im.data[q] = im.data[q + 1] = im.data[q + 2] = 255; im.data[q + 3] = 255 * clamp(1 - l - 0.1 + n * 0.9) * clamp((1 - l) * 3) } x.putImageData(im, 0, 0) }, true)
    const ps = (n: string, cap: number) => { const s = new ParticleSystem(n, cap, scene); s.particleTexture = puff as unknown as Texture; s.blendMode = ParticleSystem.BLENDMODE_STANDARD; s.emitter = V(); s.minAngularSpeed = -0.6; s.maxAngularSpeed = 0.6; s.minInitialRotation = 0; s.maxInitialRotation = 6.28; s.updateSpeed = 1 / 60; s.emitRate = 0; s.applyFog = true; s.addSizeGradient(0, 0.5); s.start(); return s }
    this.washPS = ps('wash', [110, 180, 260][tier]); this.washPS.minLifeTime = 0.8; this.washPS.maxLifeTime = 1.9; this.washPS.addSizeGradient(1, 3.1); this.washPS.minSize = 1.6; this.washPS.maxSize = 4.6; this.washPS.minEmitPower = 1; this.washPS.maxEmitPower = 1
    this.washPS.startPositionFunction = (_w, pos) => { const a = Math.random() * 6.283, k = this.wash.w * (0.55 + Math.random() * 0.75), x = this.wash.x + Math.cos(a) * k, z = this.wash.y + Math.sin(a) * k; pos.set(x, this.powder ? this.powder+.55+Math.random()*.95 : env.waves.height(x, z)+.2, z) }
    this.washPS.startDirectionFunction = (_w, d, q) => { const x = q.position.x - this.wash.x, z = q.position.z - this.wash.y, l = Math.hypot(x, z) || 1, s = 9 + Math.random() * 11, r = Math.random(), sw = 2.5; d.set(x / l * s - z / l * sw + env.wind.x * 0.3, this.powder?1.4+r*4.6:r < 0.7 ? 0.5 + r * 2.4 : 3 + r * 3.5 * this.wash.z, z / l * s + x / l * sw + env.wind.z * 0.3) }
    this.splashPS = ps('splash', [120, 200, 300][tier]); this.splashPS.gravity = V(0, -8, 0); this.splashPS.minLifeTime = 0.7; this.splashPS.maxLifeTime = 1.8; this.splashPS.minSize = 1.5; this.splashPS.maxSize = 4; this.splashPS.addSizeGradient(1, 2); this.splashPS.manualEmitCount = 0
    this.smokePS = ps('smoke', 120); this.smokePS.minLifeTime = 3; this.smokePS.maxLifeTime = 6; this.smokePS.minSize = 1; this.smokePS.maxSize = 1.8; this.smokePS.addSizeGradient(1, 6); this.smokePS.color1 = new Color4(0.95, 0.35, 0.05, 0.75); this.smokePS.color2 = new Color4(0.85, 0.28, 0.04, 0.6); this.smokePS.colorDead = new Color4(0.7, 0.35, 0.2, 0)
    this.smokePS.startPositionFunction = (_w, pos) => { const a = this.smokeAt; if (a) pos.set(a.x, a.y + 0.4, a.z) }; this.smokePS.startDirectionFunction = (_w, d) => { d.set(env.wind.x * 0.65 + Math.random() - 0.5, 1 + Math.random(), env.wind.z * 0.65 + Math.random() - 0.5) }
  }
  private pillar!: Mesh; private pm!: ShaderMaterial; /** 光柱：底端位置、高度、亮度（0 就不畫） */ pillarAt = new Vector4(); pillarK = 0
  private makePillar() { this.pillar = this.raw('pillar', [-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], [0, 0, 1, 0, 1, 1, 0, 1], [0, 1, 2, 0, 2, 3]); const m = (this.pm = new ShaderMaterial('pillar', this.scene, 'pillar', { attributes: ['position'], uniforms: ['viewProjection', 'uP', 'uCam', 'uCol', 'uT', 'uK'], needAlphaBlending: true })); m.alphaMode = Constants.ALPHA_ONEONE; m.backFaceCulling = false; m.disableDepthWrite = true; m.setVector4('uP', this.pillarAt); m.setVector3('uCam', V()); m.setVector3('uCol', V(1, 0.62, 0.30)); m.setFloat('uT', 0); m.setFloat('uK', 0); this.pillar.material = m; this.pillar.alphaIndex = 45; this.pillar.setEnabled(false) }
  private raw(n: string, p: number[], uv: number[], ix: number[]) { const m = new Mesh(n, this.scene), v = new VertexData(); v.positions = p; v.uvs = uv; v.indices = ix; v.applyToMesh(m); m.alwaysSelectAsActiveMesh = true; m.isPickable = false; m.doNotSyncBoundingInfo = true; return m }
  addHalo(c: [number, number, number], i: number, size: number, px = 0.004): Halo { const h = { p: V(), c, i, size, px, on: true }; this.halos.push(h); return h }
  removeHalo(h: Halo) { const i = this.halos.indexOf(h); if (i >= 0) this.halos.splice(i, 1) }
  /** dx、dz：浪頭帶著水花往哪邊甩 */
  /** 沒有水花也沒有要噴的：整個粒子系統休息 */ private nap(p: ParticleSystem) { p.paused = p.particles.length === 0 && p.manualEmitCount <= 0 && p.emitRate <= 0 }
  splash(p: Vector3, n: number, power: number, up = 1, dx = 0, dz = 0) { const s = this.splashPS; s.startPositionFunction = (_w, q) => q.set(p.x + (Math.random() - 0.5) * power * 0.6, p.y, p.z + (Math.random() - 0.5) * power * 0.6); s.startDirectionFunction = (_w, d) => d.set((Math.random() - 0.5) * power + dx * (0.5 + Math.random()), (0.4 + Math.random() * 0.8) * power * up, (Math.random() - 0.5) * power + dz * (0.5 + Math.random())); s.minEmitPower = s.maxEmitPower = 1; s.manualEmitCount = Math.max(0, s.manualEmitCount) + n }
  private haloN = 96; private rainV = V(); private im = new Matrix(); private dropP = new Vector4(); private bolts: Mesh[] = []
  /** 四道閃電先做好，打雷時只是搬位置，不會在那一刻卡一下 */
  private makeBolt(k: number) { const g = new Geo(), top = V(0, 700, 0), R = rng(700 + k * 17), W = 1.6
    const br = (p: Vector3, y1: number, w: number, dep: number) => { const pts: [number, number, number][] = [[p.x, p.y, p.z]]; let q = p.clone(), dx = (R() - 0.5) * 1.2, dz = (R() - 0.5) * 1.2; while (q.y > y1 && pts.length < 60) { const s = 14 + R() * 26; dx = dx * 0.7 + (R() - 0.5) * 1.1; dz = dz * 0.7 + (R() - 0.5) * 1.1; q = V(q.x + dx * s, q.y - s, q.z + dz * s); pts.push([q.x, Math.max(q.y, y1), q.z]); if (dep < 2 && R() < 0.10) br(q, q.y - 60 - R() * 200, w * 0.4, dep + 1) } g.tube(pts, w, 4) }
    br(top, 0, W, 0); const m = g.build('bolt', this.scene, mats.glow('bolt', [0.75, 0.85, 1], 40)); m.applyFog = false; m.alwaysSelectAsActiveMesh = true; m.scaling.set(1.3, 1, 1.3) /* 一開始就是不等比縮放，打雷時才不會重編 */; m.setEnabled(false); return m }
  strike(dist: number, dir: Vector3, cam: Vector3) {
    this.bolt?.setEnabled(false); this.bolt = null; if (dist > 3300) return; if (!this.bolts.length) for (let k = 0; k < 4; k++) this.bolts.push(this.makeBolt(k))
    const m = (this.bolt = this.bolts[Math.floor(Math.random() * 4)]), k = Math.max(0.5, dist / 1150); m.position.set(cam.x + dir.x * dist, 0, cam.z + dir.z * dist); m.rotation.y = Math.random() * 6.28; m.scaling.set(k, 1, k); this.boltT = 0
  }
  /** 開場預熱要畫到水珠：先給它一張天空 */
  /** 預演別的天候時用 */ sunFor: number | null = null
  arm() { if (this.env.cube) this.dm.setTexture('uEnv', this.env.cube); this.dm.setVector4('uP', new Vector4(0, 0, 0, 0)) }
  /** 有雷的天氣：黑幕裡先做好閃電 */
  prime(lightning: boolean) { if (lightning && !this.bolts.length) for (let k = 0; k < 4; k++) this.bolts.push(this.makeBolt(k)) }
  update(dt: number, cam: Camera, o: { heli: Vector3; heliVel: Vector3; agl: number; up: Vector3; lens: number; cockpit: boolean; spotPos: Vector3; spotAng: number; spotPow: number; rpm: number }) {
    const e = this.env, t = e.time, c = cam.globalPosition, oc = this.ocean, w = e.w, eng = this.scene.getEngine()
    // 下洗：越低越強，範圍約一個旋翼直徑
    const gx = o.heli.x - o.up.x * o.agl, gz = o.heli.z - o.up.z * o.agl, str = clamp(1.25 - o.agl / 30) * o.rpm * clamp(1.3 - Math.hypot(o.heliVel.x, o.heliVel.z) / 22), R = 6.5 + clamp(o.agl / 30) * 4; this.wash.set(gx, gz, clamp(str), R); oc.wash.copyFrom(this.wash); this.washPS.emitRate = str > 0.12 ? Math.min(1, str) ** 1.5 * this.washPS.getCapacity() * 0.9 * this.thin : 0
    const L = 0.5 * (e.amb.x + e.amb.y + e.amb.z) / 1.5 + (e.sunCol.x + e.sunCol.y) * 0.10 + e.flash.w * 0.5 + this.spotLevel * 0.05 * (o.agl < 25 ? 1 : 0), g = Math.pow(clamp(L * w.exposure * 0.9), 1 / 2.2) * (e.ir ? 0.3 : 1); for (let q = 0; q < 2; q++) { const p = q ? this.splashPS : this.washPS, a = q ? 1 : this.powder?1.94:1.5; p.color1.set(g, g, g, 0.34 * a); p.color2.set(g * 0.92, g * 0.95, g * 0.96, 0.20 * a); p.colorDead.set(g, g, g, 0) }
    this.smokePS.emitRate = this.smokeAt ? 16 : 0; this.nap(this.washPS); this.nap(this.splashPS); this.nap(this.smokePS)
    // 探照燈
    const target = this.spotOn && !e.ir ? 1 : 0; this.spotLevel = dt ? damp(this.spotLevel, target, 8, dt) : target; const cone = Math.cos(o.spotAng), I = 5200 * o.spotPow * this.spotLevel * (1 + 3.8 * (this.farK = damp(this.farK, this.spotFar, 3, dt))); oc.spotP.set(o.spotPos.x, o.spotPos.y, o.spotPos.z, this.spotLevel > 0.01 ? 1 : 0); oc.spotD.set(this.spotDir.x, this.spotDir.y, this.spotDir.z, cone); oc.spotC.set(I, I * 0.97, I * 0.9)
    this.spot.position.copyFrom(o.spotPos); this.spot.direction.copyFrom(this.spotDir); if (this.spot.angle !== o.spotAng * 2) this.spot.angle = o.spotAng * 2; const nearK = clamp((this.spotDist / 34) ** 2, 0.03, 1); this.spot.intensity = I * 2.2 * nearK / (1 + 3 * this.farK); { const on = (this.sunFor ?? w.sunI) < 1.3; if (this.spot.isEnabled(false) !== on) this.spot.setEnabled(on) } /* 燈的 setEnabled 就算沒變也會把每個網格重綁一次 */ // 要不要算這盞燈只看天候：飛行中開關燈不會換著色器（換了會有一瞬間缺島、缺機身）
    const beam = this.spotLevel > 0.02 && w.sunI < 1.2
    if (this.beam.isEnabled(false) !== beam) this.beam.setEnabled(beam)
    if (beam) { const len = 90, rr = Math.tan(o.spotAng) * len; this.beam.position.copyFrom(o.spotPos); this.beam.scaling.set(rr, len, rr); Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly, this.spotDir, this.beam.rotationQuaternion!); this.bm.setVector3('uCam', c); this.bm.setFloat('uT', t); this.bm.setFloat('uK', this.spotLevel * (0.35 + 0.65 * w.rain) * (1 + 1.1 * this.farK)) }
    const lit = this.pillarK > 0.01 && !e.ir; if (this.pillar.isEnabled(false) !== lit) this.pillar.setEnabled(lit); if (this.pillar.isEnabled()) { this.pm.setVector3('uCam', c); this.pm.setFloat('uT', t); this.pm.setFloat('uK', this.pillarK) }
    // 雨
    const rk = w.rain; { const on = rk > 0.02 && !e.ir; if (this.rain.isEnabled(false) !== on) this.rain.setEnabled(on) } if (rk > 0.02) this.rainT += dt; if (rk > 0.02 && !e.ir) { const v = this.rainV.set(e.wind.x * 0.9, -9.5, e.wind.z * 0.9), hk = o.cockpit || o.lens ? 1 : 0.8; this.relV.set(v.x - o.heliVel.x * hk, v.y - o.heliVel.y * hk, v.z - o.heliVel.z * hk); this.rm.setVector3('uCam', c); this.rm.setFloat('uT', this.rainT); this.rm.setFloat('uK', 0.42 * rk); const sm = this.rain.subMeshes[0], ic = Math.round(this.rainN * this.thin) * 6; if (sm.indexCount !== ic) sm.indexCount = ic }
    // 水珠
    const spray = o.agl < 9 && str > 0.3 ? 0.5 : 0, amt = clamp((o.cockpit ? rk : rk * 0.35) + spray * (o.cockpit ? 1 : 0.4)) * o.lens; { const on = amt > 0.03 && !e.ir; if (this.drops.isEnabled(false) !== on) this.drops.setEnabled(on) } if (amt > 0.03 && e.cube) this.dropT += dt; if (amt > 0.03 && e.cube && !e.ir) { const m = this.dm; m.setTexture('uEnv', e.cube); cam.getViewMatrix().getRotationMatrixToRef(this.im); this.im.multiplyToRef(cam.getProjectionMatrix(), this.im); this.im.invertToRef(this.im); m.setMatrix('uInv', this.im); m.setFloat('uT', this.dropT); m.setFloat('uAsp', eng.getAspectRatio(cam)); m.setVector4('uP', this.dropP.set(amt, o.cockpit ? 0.10 + clamp(Math.hypot(o.heliVel.x, o.heliVel.z) / 45) * 0.9 : 0, o.cockpit && rk > 0.1 ? 1 : 0, o.cockpit ? 1 : 0.55)) }
    // 閃電
    this.boltT += dt; if (this.bolt) { this.bolt.setEnabled(e.flash.w > 0.12 && !e.ir); if (this.boltT > 1) { this.bolt.setEnabled(false); this.bolt = null } }
    // 光暈
    // 機身帶著燈移動，但燈色、強度、光圈尺寸多半不變。沿用上一次的頂點資料。
    const A = this.hp, B = this.hc, C = this.h2
    let i = 0, color = 0, size = 0, moved = 0
    for (const h of this.halos) {
      if (i >= 96) break
      if (!h.on || !h.i) continue
      const b = i * 16, c = i * 8, j = i * 12
      const changed = A[j] !== Math.fround(h.p.x) || A[j + 1] !== Math.fround(h.p.y) || A[j + 2] !== Math.fround(h.p.z)
      if (changed) moved = j + 12
      const repaint = B[b] !== Math.fround(h.c[0]) || B[b + 1] !== Math.fround(h.c[1]) || B[b + 2] !== Math.fround(h.c[2]) || B[b + 3] !== Math.fround(h.i)
      const resize = C[c] !== Math.fround(h.size) || C[c + 1] !== Math.fround(h.px)
      if (repaint) color = b + 16
      if (resize) size = c + 8
      if (changed || repaint || resize) for (let k = i * 4; k < i * 4 + 4; k++) {
        const a = k * 3, b = k * 4, c = k * 2
        if (changed) { A[a] = h.p.x; A[a + 1] = h.p.y; A[a + 2] = h.p.z }
        if (repaint) { B[b] = h.c[0]; B[b + 1] = h.c[1]; B[b + 2] = h.c[2]; B[b + 3] = h.i }
        if (resize) { C[c] = h.size; C[c + 1] = h.px }
      }
      i++
    }
    if (i !== this.haloN) { this.haloN = i; this.halo.subMeshes[0].indexCount = i * 6; this.halo.setEnabled(i > 0) }
    // 只傳到最後一盞變動的燈。保留完整的 CPU 陣列供 WebGL 恢復時重建。
    if (moved) this.upload('position', A, moved)
    if (color) this.upload('color', B, color)
    if (size) this.upload('uv2', C, size)
  }
  private views: Record<string, Float32Array> = {}
  private upload(kind: string, data: Float32Array, end: number) {
    if (this.views[kind]?.length !== end) this.views[kind] = data.subarray(0, end)
    this.scene.getEngine().updateDynamicVertexBuffer(this.halo.getVertexBuffer(kind)!.getBuffer()!, this.views[kind])
  }
}
