// 沙塵暴的威力：一陣一陣的強風、橫著打過來的沙、人要彎腰頂風走、遠處的東西被吹著滾過去、沙塵裡的靜電閃光。
import { Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { VertexBuffer } from '@babylonjs/core/Buffers/buffer'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Effect } from '@babylonjs/core/Materials/effect'
import type { Game } from './game'
import { Geo } from '../geo'
import { M } from '../mats'
import { mat, tex } from '../world/materials'
import { TONE_GLSL, TONE_U, toned } from '../world/tone'
import { INFO } from '../base/modules'

Effect.ShadersStore.galeVertexShader = `precision highp float;attribute vec3 position;attribute vec4 iS;uniform mat4 viewProjection;uniform vec4 uE;uniform vec4 uK;varying vec2 vU;varying float vA;
void main(){vec3 L=vec3(30.,8.,30.);vec3 q=iS.xyz*L;float sp=17.+iS.w*13.;q.x+=uE.w*sp;q.y+=sin(uE.w*(1.3+iS.w)+iS.x*40.)*.35;q.z+=sin(uE.w*.7+iS.w*30.)*.8;vec3 p=mod(q-uE.xyz+L*.5,L)-L*.5;p.y+=.6;
float d=length(p);vec3 f=normalize(vec3(1.,-.05+.10*sin(iS.w*50.),.10*sin(iS.x*70.)));vec3 s=normalize(cross(f,p+vec3(.0001)));float len=(.55+iS.w*1.5)*uK.y;p+=f*position.x*len+s*position.y*(.012+.028*iS.y)*max(1.,d*.16);
vU=position.xy;vA=smoothstep(.9,2.6,d)*smoothstep(15.,8.,d)*uK.x*(.35+.65*fract(iS.w*7.3));gl_Position=viewProjection*vec4(p+uE.xyz,1.);}`
Effect.ShadersStore.galeFragmentShader = `precision highp float;varying vec2 vU;varying float vA;uniform vec3 uC;${TONE_GLSL}void main(){float a=(1.-4.*vU.y*vU.y)*smoothstep(0.,.35,vU.x)*smoothstep(1.,.8,vU.x);gl_FragColor=vec4(tone(uC),a*vA);}`

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v)), N = 280
interface Bit { root: TransformNode; m: Mesh[]; v: Vector3; w: Vector3; r: number; t: number }
export class Gale {
  /** 現在的風力 0–1、這一陣風的強弱 0–1 */
  k = 0; gust = 0; bits: Bit[] = []; blown = 0; bolts = 0
  private sand!: Mesh; private mat!: ShaderMaterial; private t = Math.random() * 9; private gt = 1; private ga = 9; private bt = 1; private lt = 5; private pt = 0; private flash = 0; private made = false
  constructor(private g: Game) {}
  get force() { return this.k * (.42 + .58 * this.gust) }
  /** 給暖機用 */
  parts(): [ShaderMaterial, Mesh] { this.make(); return [this.mat, this.sand] }
  /** 風暴快來時（過場中）先把東西做好，真的颳起來才不會頓 */
  make() {
    if (this.made) return; this.made = true; const s = this.g.w.scene, m = this.sand = new Mesh('gale', s), vd = new VertexData(); vd.positions = [0, -.5, 0, 1, -.5, 0, 1, .5, 0, 0, .5, 0]; vd.indices = [0, 1, 2, 0, 2, 3]; vd.applyToMesh(m)
    m.setVerticesBuffer(new VertexBuffer(s.getEngine(), Float32Array.from({ length: N * 4 }, () => Math.random()), 'iS', false, false, 4, true)); m.forcedInstanceCount = N; m.alwaysSelectAsActiveMesh = true; m.isPickable = false; m.alphaIndex = 60; (m as any).noShadow = true
    const a = this.mat = toned(new ShaderMaterial('gale', s, 'gale', { attributes: ['position', 'iS'], uniforms: ['viewProjection', 'uE', 'uK', 'uC', ...TONE_U], needAlphaBlending: true })); a.backFaceCulling = false; a.disableDepthWrite = true; m.material = a; m.setEnabled(false)
    // 被吹走的：皺掉的隔熱金箔、空桶子、箱蓋、碎板
    const fn = tex(s, 'foil_n.webp', 1, true); fn.level = 1.4; const my = mat(s, 'mylar', { color: [.95, .93, .90], nrm: fn, rough: .34, metal: .55, dust: 0, low: 0 }), tp = mat(s, 'tarp', { color: [.80, .78, .72], nrm: fn, rough: .85, metal: 0, dust: .1, low: 0 }); my.backFaceCulling = tp.backFaceCulling = false
    const add = (r: number, f: (o: Geo, p: Geo) => void, top = my) => { const root = new TransformNode('bit', s), A = new Geo(), B = new Geo(); f(A, B); const L = ([[A, top], [B, M.white]] as const).filter(([o]) => o.p.length).map(([o, t]) => o.mesh('bit', s, t, false)); for (const x of L) { x.parent = root; x.isPickable = false } root.rotation.set(1, 2, 0); root.setEnabled(false); this.bits.push({ root, m: L, v: new Vector3(), w: new Vector3(), r, t: -1 }) }
    // 布和隔熱箔：捲起來、皺掉、邊緣不整齊
    const foil = (o: Geo, w: number, sd: number) => { const P = (i: number, j: number) => { const u = i / 9 - .5, v = j / 7 - .5, e = 1 + .16 * Math.sin(i * 2.1 + j * 1.3 + sd), a = u * 2.5 + v * .7, R = .40 + .10 * Math.sin(v * 5 + sd), k = .055 * Math.sin(i * 2.7 + sd) * Math.cos(j * 2.3); return new Vector3(Math.sin(a) * (R + k) * w * e, (Math.cos(a) * (R + k) - .30) * w, v * .82 * w * e) }
      o.grid(9, 7, (i, j) => { const n = Vector3.Cross(P(i, j + .05).subtract(P(i, j)), P(i + .05, j).subtract(P(i, j))).normalize(); return o.v(P(i, j), n, i * .16, j * .16) }) }
    add(.45, o => foil(o, 1.15, 0)); add(.32, (_, p) => { p.cyl(.29, .82, 18, .03) }); add(.4, (_, p) => { p.box(1.1, .07, .8, .03); p.at(0, .05, 0).box(.9, .05, .6, .02).end() }); add(.35, o => foil(o, 1.35, 3), tp); add(.2, (_, p) => { p.box(.55, .03, .38, .01) })
  }
  /** 頂風走得慢、順風快一點，側風會被推歪一點 */
  walk(w: Vector3) { const f = this.force, m = Math.hypot(w.x, w.z); if (f < .02 || m < .01) return; const a = w.x / m; w.scaleInPlace(1 - .44 * f * Math.max(0, -a) + .10 * f * Math.max(0, a)); if (m > .3) w.x += .13 * f * (1 - Math.abs(a)) }
  update(dt: number, live: boolean) {
    const g = this.g, w = g.w, A = w.atmo, h = g.hero, on = live && !g.cave.on && g.mode !== 'title', s = on ? clamp((A.storm - .26) / .42, 0, 1) : 0; this.k += (s - this.k) * Math.min(1, dt * 2); this.t += dt * (1 + .35 * this.gust)
    if (this.k < .01) { this.gust = 0; h.windF = h.windR = 0; w.bolt = 0; if (this.made) { this.sand.setEnabled(false); for (const b of this.bits) if (b.t >= 0) { b.t = -1; b.root.setEnabled(false) } } return }
    this.make()
    // 一陣一陣：先聽到聲音，再整個人被推歪
    this.gt -= dt; if (this.gt < 0) { this.gt = 4.2 + Math.random() * 3.6; this.ga = 0; g.snd.gust(this.k * (g.inHab ? .3 : 1)) } this.ga += dt; const u = this.ga; this.gust = u < .7 ? u / .7 : u < 1.9 ? 1 : Math.max(0, 1 - (u - 1.9) / 1.5); const f = this.force; if (u < 1.9) g.jolt(.10 + .22 * f * this.gust)
    const c = Math.cos(h.yaw), n = Math.sin(h.yaw), e = Math.min(1, dt * 4); h.windF += (-n * f - h.windF) * e; h.windR += (c * f - h.windR) * e
    const p = w.cam.position, day = .10 + .95 * A.k[1] + .22 * A.k[2]; this.sand.setEnabled(true); this.mat.setVector4('uE', new Vector4(p.x, p.y, p.z, this.t)); this.mat.setVector4('uK', new Vector4(.88 * this.k * (.5 + .5 * this.gust), .7 + .8 * this.gust, 0, 0)); this.mat.setVector3('uC', new Vector3(1.05 * day, .66 * day, .40 * day))
    // 陣風帶著一堵一堵的沙塵從旁邊掃過去
    this.pt -= dt * this.gust * this.k; if (this.pt < 0) { this.pt = .085; const d = 4 + Math.random() * 17, x = p.x + Math.sin(g.yaw) * d - 13 - Math.random() * 6, z = p.z + Math.cos(g.yaw) * d + (Math.random() - .5) * 9; w.dust.puff(x, w.terrain.surface(x, z) + .3 + Math.random() * .9, z, 12 + Math.random() * 6, .25, (Math.random() - .5) * 1.2, { s: 1.1, gs: 1.5, a: .20, life: 2.3, drag: .12, g: .1 }) }
    // 遠處有東西被吹走
    this.bt -= dt * f; if (this.bt < 0 && this.k > .3) { this.bt = .55 + Math.random() * .6; const b = this.bits.filter(b => b.t < 0)[Math.floor(Math.random() * this.bits.filter(b => b.t < 0).length)]; if (b) { const d = 7 + Math.random() * 13, x = p.x + Math.sin(g.yaw) * d - 15 - Math.random() * 8, cz = Math.cos(g.yaw) * d + (Math.random() - .5) * 5, z = p.z + (Math.abs(cz) < 6 ? (Math.random() < .5 ? -1 : 1) * (6 + Math.random() * 5) : cz);   /* 一定從旁邊過，不會撲到鏡頭上 */ b.t = 0; b.root.position.set(x, w.terrain.surface(x, z) + 1 + Math.random() * 2, z); b.v.set(8 + Math.random() * 5, 1.5 + Math.random() * 2, (Math.random() - .5) * 1.6); b.w.set(3 + Math.random() * 5, Math.random() * 3, -4 - Math.random() * 5); b.root.setEnabled(true); this.blown++ } }
    for (const b of this.bits) {
      if (b.t < 0) continue; b.t += dt; const q = b.root.position, foil = b.r > .34; b.v.x += ((9 + 6 * f) - b.v.x) * dt * .9; b.v.y -= (foil ? 2.3 : 3.7) * dt; q.addInPlace(b.v.scale(dt)); b.root.rotation.addInPlace(b.w.scale(dt)); const y = w.terrain.surface(q.x, q.z) + b.r; let hop = q.y < y ? 1.6 + Math.random() * 2.4 : 0
      for (const m of g.S.sim.mods) if (q.y < y + 2.2 && Math.hypot(m.x - q.x, m.z - q.z) < INFO[m.kind].r + .5) hop = 4.5   // 撞到房子就彈過去
      if (hop) { q.y = Math.max(q.y, y); b.v.y = hop; b.w.scaleInPlace(.8 + Math.random() * .5); if (Math.random() < .7) w.dust.puff(q.x, y, q.z, 3, .8, 0, { s: .5, gs: 1.6, a: .26, life: 1.3 }) }
      if (b.t > 6 || q.x > p.x + 46) { b.t = -1; b.root.setEnabled(false) }
    }
    // 沙粒摩擦的靜電：沙塵深處亮一下，過一會才聽到悶響
    if (A.storm > .6) { this.lt -= dt; if (this.lt < 0) { this.lt = 6 + Math.random() * 7; this.flash = .55; this.bolts++; g.snd.boom(120 + Math.random() * 160) } } this.flash = Math.max(0, this.flash - dt); const q = .55 - this.flash; w.bolt = this.flash > 0 ? (q < .09 ? q / .09 : q < .2 ? 1 - (q - .09) / .11 * .75 : q < .26 ? .25 + (q - .2) / .06 * .5 : .75 * (1 - (q - .26) / .29)) * .42 : 0
  }
}
