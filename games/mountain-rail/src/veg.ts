/** 植被：檳榔、竹、香蕉、闊葉、柳杉、檜木巨木、筆筒樹、冷杉、白木；近處實體、遠處自製替身圖，抖動淡入淡出 */
import * as THREE from 'three'
import { fx, tex } from './mats.ts'
import { A, STATIONS, PATHS } from './route.ts'
import { NAMES, type Planted } from './plant.ts'
const BROAD = NAMES.indexOf('broad')
import { clamp, fbm, lerp, noise, rng, ss } from './util.ts'
type Cell = [number, number, number, number]
const CELL: Record<string, Cell> = { palm: [0, 0, 1, 2], fern: [1, 0, 1, 2], cedar: [2, 0, 1, 1], cypress: [2, 1, 1, 1], bamboo: [3, 0, 1, 1], broad: [3, 1, 1, 1], under: [0, 2, 2, 1], grass: [0, 3, 2, 1], tea: [2, 2, 1, 1], azalea: [2, 3, 1, 1], banana: [3, 2, 1, 2] }
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
class Geo {
  p: number[] = []; n: number[] = []; u: number[] = []; k: number[] = []; i: number[] = []
  vert(p: THREE.Vector3, n: THREE.Vector3, u: number, v: number, kind: number, ao: number, sway: number) { this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.u.push(u, v); this.k.push(kind, ao, sway); return this.p.length / 3 - 1 }
  /** 沿 dir 的葉片，seg 段彎曲；w 寬；center 用來產生蓬鬆法線 */
  leaf(cell: string, root: THREE.Vector3, dir: THREE.Vector3, up: THREE.Vector3, len: number, w: number, droop: number, seg: number, center: THREE.Vector3, ao = 1, fold = 0) {
    const [cx, cy, cw, ch] = CELL[cell], e = .003, U = (t: number) => (cx + e + t * (cw - 2 * e)) / 4, Vv = (t: number) => 1 - (cy + ch - e - t * (ch - 2 * e)) / 4
    const side = V().crossVectors(dir, up).normalize(), p = root.clone(), d = dir.clone().normalize(), cols = fold ? [-1, 0, 1] : [-1, 1], b0 = this.p.length / 3
    for (let s = 0; s <= seg; s++) {
      const t = s / seg
      for (const c of cols) { const q = p.clone().addScaledVector(side, c * w / 2); if (c && fold) q.y -= fold * w / 2; const nn = q.clone().sub(center).normalize().lerp(V(0, 1, 0), .35).normalize(); this.vert(q, nn, U((c + 1) / 2), Vv(t), 0, ao * (.62 + .38 * t), .3 + t) }
      p.addScaledVector(d, len / seg); d.y -= droop / seg; d.normalize()
    }
    const m = cols.length; for (let s = 0; s < seg; s++) for (let c = 0; c < m - 1; c++) { const a = b0 + s * m + c; this.i.push(a, a + 1, a + m, a + 1, a + m + 1, a + m) }
  }
  tube(pts: THREE.Vector3[], r: number[], sides: number, vs: number, ao0 = .55, us = 1, lobes?: (a: number, t: number) => number, kind = 1) {
    const b0 = this.p.length / 3, n = pts.length; let vv = 0
    for (let s = 0; s < n; s++) {
      const d = pts[Math.min(n - 1, s + 1)].clone().sub(pts[Math.max(0, s - 1)]).normalize(), x = Math.abs(d.y) > .9 ? V(1, 0, 0) : V(0, 1, 0), a = V().crossVectors(d, x).normalize(), b = V().crossVectors(d, a); if (s) vv += pts[s].distanceTo(pts[s - 1]) * vs
      for (let k = 0; k <= sides; k++) { const g = k / sides * Math.PI * 2, nn = a.clone().multiplyScalar(Math.cos(g)).addScaledVector(b, Math.sin(g)); const R = r[s] * (lobes ? lobes(g, s / (n - 1)) : 1); this.vert(pts[s].clone().addScaledVector(nn, R), nn, k / sides * us, vv, kind, lerp(ao0, 1, clamp(s / (n - 1) * 3)), s / (n - 1) * .3) }
    }
    for (let s = 0; s < n - 1; s++) for (let k = 0; k < sides; k++) { const a = b0 + s * (sides + 1) + k, c = a + sides + 1; this.i.push(a, c, a + 1, a + 1, c, c + 1) }
  }
  build(recalc = false) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('kind', new THREE.Float32BufferAttribute(this.k, 3)); g.setIndex(this.i)
    if (recalc) { const o = g.attributes.normal.array.slice(); g.computeVertexNormals(); const nn = g.attributes.normal.array; for (let i = 0; i < this.k.length / 3; i++) if (this.k[i * 3] < .5) { nn[i * 3] = o[i * 3]; nn[i * 3 + 1] = o[i * 3 + 1]; nn[i * 3 + 2] = o[i * 3 + 2] } }
    return g
  }
}
const dirA = (a: number, el: number) => V(Math.cos(a) * Math.cos(el), Math.sin(el), Math.sin(a) * Math.cos(el))
/** 各樹種：h＝基準高度，w＝替身圖寬 */
type Spec = { h: number, w: number, make: () => THREE.BufferGeometry }
const conifer = (cell: string, h: number, r: number, bare: number, lv: number, per: number, R: number, seed: number, taper = 1) => () => {
  const g = new Geo(), q = rng(seed); g.tube([V(0, -1, 0), V(0, .6, 0), V(0, h * .5, 0), V(0, h * .97, 0)], [r * 1.5, r, r * .62, .03], 8, .5, .5, 2)
  for (let l = 0; l < lv; l++) { const t = l / (lv - 1), y = h * lerp(bare, .97, t), len = R * Math.pow(1 - t, taper) * .9 + R * .16; for (let k = 0; k < per; k++) { const a = k / per * 6.283 + l * 2.4 + q() * .7, L = len * (.75 + q() * .5); g.leaf(cell, V(0, y + (q() - .5) * h / lv, 0), dirA(a, .22 + t * .6 - .2 * q()), V((q() - .5) * 1.5, 1, (q() - .5) * 1.5), L, L * .82, .95 - t * .5, 2, V(0, y - R * .7, 0), .5 + .5 * t, .35) } }
  return g.build()
}
const SPECS: Record<string, Spec> = {
  palm: { h: 10, w: 5.4, make: () => { const g = new Geo(), q = rng(1), pts: THREE.Vector3[] = []; for (let i = 0; i <= 6; i++) pts.push(V(.25 * Math.sin(i * .4), i / 6 * 8 - (i ? 0 : .5), .1 * i / 6)); g.tube(pts, [.17, .12, .1, .1, .095, .09, .1], 7, .35, .8, 1, undefined, 2); const top = pts[6]; g.tube([top, top.clone().add(V(0, 1, 0))], [.13, .06], 7, .3, 1, 1, undefined, 3); for (let k = 0; k < 10; k++) { const a = k * 2.4, el = 1.15 - k * .115; g.leaf('palm', top.clone().add(V(0, .8 - k * .03, 0)), dirA(a, el), V(0, 1, 0), 2.7 + q() * .4, 1.25, 1.5, 5, top.clone().add(V(0, -.6, 0)), 1, .45) } return g.build() } },
  bamboo: { h: 11, w: 9, make: () => { const g = new Geo(), q = rng(2); for (let c = 0; c < 13; c++) { const a = q() * 6.28, r0 = .3 + q() * .8, lean = .14 + q() * .26, H = 8 + q() * 4, pts: THREE.Vector3[] = []; for (let i = 0; i <= 5; i++) { const t = i / 5; pts.push(V(Math.cos(a) * (r0 + lean * H * t * t), H * t * (1 - .1 * t * t) - .2, Math.sin(a) * (r0 + lean * H * t * t))) } g.tube(pts, [.06, .055, .05, .04, .025, .01], 4, .6, .5, 1, undefined, 3); for (let k = 0; k < 6; k++) { const t = .42 + .56 * k / 5, i = Math.min(4, t * 5 | 0), p = pts[i].clone().lerp(pts[i + 1], t * 5 - i); g.leaf('bamboo', p, dirA(a + (q() - .5) * 4.5, .35), V(0, 1, 0), 1.7 + q() * .7, 1.8, 1.2, 2, V(0, H * .5, 0), .7 + .3 * t, .25) } } return g.build() } },
  banana: { h: 4.6, w: 5, make: () => { const g = new Geo(), q = rng(3); g.tube([V(0, -.3, 0), V(.05, 1.2, 0), V(0, 2.3, 0)], [.17, .14, .09], 7, .5, 1, 1, undefined, 3); for (let k = 0; k < 8; k++) g.leaf('banana', V(0, 2.2, 0), dirA(k * 2.4, 1.25 - k * .1), V(0, 1, 0), 2.4 + q() * .5, .85, 1.7, 5, V(0, 1, 0), 1, .3); return g.build() } },
  broad: { h: 10, w: 9.5, make: () => { const g = new Geo(), q = rng(4); g.tube([V(0, -.6, 0), V(.1, 1.4, 0), V(-.1, 3.4, .1), V(.2, 6.4, 0)], [.5, .3, .25, .1], 8, .5, .5, 2); for (let b = 0; b < 5; b++) { const a = b * 1.257 + q(); g.tube([V(0, 2.8 + b * .3, 0), V(Math.cos(a) * 1.4, 4.4 + q(), Math.sin(a) * 1.4), V(Math.cos(a) * 2.9, 5.7 + q(), Math.sin(a) * 2.9)], [.15, .09, .04], 5, .5) } const cl = [V(0, 7.6, 0)]; for (let b = 0; b < 5; b++) { const a = b * 1.257 + .5; cl.push(V(Math.cos(a) * (2.3 + (b % 2) * .7), 5.1 + (b * 1.7) % 1.9, Math.sin(a) * (2.3 + (b % 2) * .7))) } cl.forEach((c, ci) => { const R = 1.15 + .5 * q(); for (let k = 0; k < 11; k++) { const y = 1 - 2 * (k + .3) / 11, r = Math.sqrt(1 - y * y), a = k * 2.4 + ci, o = c.clone().add(V(Math.cos(a) * r * R, y * R * .72, Math.sin(a) * r * R)), d = dirA(q() * 6.28, .2 + q() * 1.1); g.leaf('broad', o.clone().addScaledVector(d, -.95), d, dirA(q() * 6.28, .3), 1.9, 1.9, .1, 1, c.clone().add(V(0, -.9, 0)), clamp(.42 + .3 * (y + 1) * .5 + .3 * (c.y - 4.5) / 3)) } }); return g.build() } },
  cedar: { h: 24, w: 8, make: conifer('cedar', 24, .34, .26, 21, 4, 3.2, 5) },
  cypY: { h: 20, w: 9.5, make: conifer('cypress', 20, .4, .2, 16, 4, 3.9, 6, .8) },
  giant: { h: 34, w: 19, make: () => { const g = new Geo(), q = rng(7), pts: THREE.Vector3[] = [], r: number[] = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(V(Math.sin(t * 2.3) * .9, t * 27 - 1.2, Math.sin(t * 3.4) * .6)); r.push(2.05 * Math.pow(1 - t, .62) + .28 + 1.3 * Math.exp(-t * 15)) }
    g.tube(pts, r, 18, .34, .42, 5, (a, t) => 1 + (.16 * Math.sin(a * 5 + t * 2.4) + .09 * Math.sin(a * 9 - t * 5)) * (1 - t * .55) + .22 * Math.max(0, Math.sin(a * 4 + 1)) * Math.exp(-t * 11))
    for (let b = 0; b < 13; b++) { const t = .42 + .58 * b / 12, a = b * 2.4, i = Math.min(11, t * 12 | 0), p = pts[i].clone().lerp(pts[i + 1], t * 12 - i), L = (4.6 - 2.2 * t) * (.8 + q() * .5), e = p.clone().add(dirA(a, .25 + q() * .3).multiplyScalar(L)); g.tube([p, p.clone().lerp(e, .5).add(V(0, -.3, 0)), e], [.42 * (1.3 - t), .26 * (1.3 - t), .08], 5, .4, .8)
      for (let k = 0; k < 8; k++) { const o = p.clone().lerp(e, .45 + .62 * q()).add(V((q() - .5) * 2, q() * 1.2 - .3, (q() - .5) * 2)); g.leaf('cypress', o, dirA(q() * 6.28, .15 + q() * .4), V(0, 1, 0), 3 + q(), 3.2, .8, 2, p.clone().add(V(0, -2, 0)), .55 + .45 * q(), .3) } }
    for (let k = 0; k < 9; k++) g.leaf('cypress', V(.6, 24 + k * .75, 0), dirA(k * 2.4, .4), V(0, 1, 0), 3.2 - k * .15, 3.2, .7, 2, V(0, 23, 0), 1, .3); return g.build(true) } },
  tfern: { h: 6.5, w: 6.8, make: () => { const g = new Geo(), q = rng(8); g.tube([V(0, -.4, 0), V(.1, 2, 0), V(0, 4.3, .1)], [.17, .11, .1], 7, .8, .5); for (let k = 0; k < 13; k++) g.leaf('fern', V(0, 4.25, .1), dirA(k * 2.4, 1.1 - k * .07), V(0, 1, 0), 2.9 + q() * .5, 1.35, 1.45, 5, V(0, 3, 0), .75 + .25 * q(), .2); return g.build() } },
  fir: { h: 13, w: 7, make: conifer('cedar', 13, .26, .1, 13, 4, 2.8, 9, .75) },
  snag: { h: 12, w: 5, make: () => { const g = new Geo(), q = rng(10); g.tube([V(0, -.5, 0), V(.1, 4, 0), V(-.15, 8, .1), V(.1, 12, 0)], [.36, .24, .15, .03], 7, .4, .8, 1.5); for (let b = 0; b < 9; b++) { const y = 3 + b * .95, a = b * 2.4, L = (2.4 - b * .16) * (.6 + q() * .7); g.tube([V(0, y, 0), V(Math.cos(a) * L * .6, y + .35, Math.sin(a) * L * .6), V(Math.cos(a) * L, y + .9 + q() * .6, Math.sin(a) * L)], [.08, .045, .012], 4, .5, 1) } return g.build() } },
}
const LOD = { snag: 1 } as Record<string, number>
const UNDER: Record<string, [string, number, number]> = { ufern: ['under', 2.3, 1.15], ugrass: ['grass', 2.6, 1.3], utea: ['tea', 1.25, 1], uaz: ['azalea', 1.15, .95] }
const UN = Object.keys(UNDER), UT = [[.95, 1.05, .62], [.8, .72, .42], [1, 1, 1], [1, 1, 1], [.3, .44, .15]]
export function leafMat(kind: 'near' | 'imp', imp?: THREE.Texture, under = false) {
  const m = new THREE.MeshStandardMaterial({ map: kind === 'near' ? tex('leaves') : imp!, roughness: .72, metalness: 0, side: THREE.DoubleSide, alphaTest: .4 }), bark = { value: tex('bark') }, uL = { value: new THREE.Vector2(44, 56) }
  m.userData.lod = uL
  fx(m, 'veg' + kind + under, s => {
    s.uniforms.tBark = bark; s.uniforms.uL = uL
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${kind === 'near' ? 'attribute vec3 kind;' : 'attribute vec4 cellv;'} uniform float uTime,uWind; uniform vec3 uCam; varying vec4 vK; varying vec3 vWp;`)
      .replace('#include <begin_vertex>', kind === 'near' ? `vec3 transformed=position; vec3 io=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vK=vec4(kind.xy,distance(io,uCam),fract(io.x*.37+io.z*.73));
        float wv=sin(uTime*1.3+io.x*.21+io.z*.17)*.6+sin(uTime*2.7+io.x*.5+position.y)*.3; transformed.xz+=wv*uWind*vec2(.022,.014)*position.y*.16*(.3+kind.z); if(kind.x<.5) transformed+=normal*sin(uTime*5.+position.x*3.+position.z*2.+io.x)*.018*uWind*kind.z;`
        : `vec3 io=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vec3 tc=uCam-io; vec2 fw=normalize(tc.xz+vec2(1e-4)); float sx=length(instanceMatrix[0].xyz), sy=length(instanceMatrix[1].xyz); vec3 rt=vec3(fw.y,0.,-fw.x);
        vec3 wp=rt*position.x*sx*cellv.z*(cellv.w)+vec3(0.,position.y*sy*abs(cellv.z)*0.+position.y*sy,0.); vec3 transformed=position; vK=vec4(0.,1.,length(tc),fract(io.x*.37+io.z*.73)); vWp=vec3(position.x*2.,position.y,0.);`)
    if (kind === 'imp') s.vertexShader = s.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>\nvMapUv=cellv.xy+vec2(uv.x*(1./5.),uv.y*.5);`)
      .replace('#include <beginnormal_vertex>', `vec3 io2=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vec2 fw2=normalize((uCam-io2).xz+vec2(1e-4)); vec3 objectNormal=normalize(vec3(fw2.y,0.,-fw2.x)*position.x*1.3+vec3(fw2.x,0.,fw2.y)*.6+vec3(0.,.25+position.y*.5,0.));`)
      .replace('#include <defaultnormal_vertex>', 'vec3 transformedNormal=(viewMatrix*vec4(objectNormal,0.)).xyz;')
      .replace('#include <project_vertex>', 'vec4 mvPosition=viewMatrix*vec4(io+wp,1.); gl_Position=projectionMatrix*mvPosition;')
      .replace('#include <worldpos_vertex>', 'vec4 worldPosition=vec4(io+wp,1.);')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D tBark; uniform vec2 uL; uniform vec3 uCam,uFocus; uniform vec4 uSe; uniform float uWet; varying vec4 vK; varying vec3 vWp; float ig(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`)
      .replace('#include <map_fragment>', `float dz=ig(gl_FragCoord.xy); float fd=smoothstep(uL.x,uL.y,vK.z+(vK.w-.5)*5.); ${kind === 'near' ? 'if(fd>dz) discard;' : 'if(1.-fd>dz) discard;'}
        ${kind === 'near' ? `vec3 wq=(vec4(vFogMv,0.)*viewMatrix).xyz; float cd=length(wq); if(cd<3.2&&smoothstep(1.,3.2,cd)<dz) discard; vec3 fv=uFocus-cameraPosition; float ft=clamp(dot(wq,fv)/dot(fv,fv),0.,.86); float fq=distance(wq,fv*ft); if(ft>.02&&ft<.85&&fq<2.6&&smoothstep(1.2,2.6,fq)<dz) discard;` : ''}
        vec4 tx=texture2D(map,vMapUv); vec2 dx=dFdx(vMapUv*2048.),dy=dFdy(vMapUv*2048.); float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); tx.a*=1.+lod*.22;
        ${kind === 'near' ? 'if(vK.x>.5) tx=vec4(vK.x<1.5?texture2D(tBark,vMapUv).rgb*1.5:(vK.x<2.5?vec3(.27,.27,.2):vec3(.16,.23,.07))*(.72+.4*smoothstep(0.,.12,abs(fract(vMapUv.y*2.)-.5))),1.);' : ''} /* 色差大於 5 是暗號：10 開頭開花、20 開頭紅葉 */ if(vColor.r>5.&&vK.x<.5){ float lu=dot(tx.rgb,vec3(.33)), hq=fract(vK.w*7.3); ${kind === 'imp' ? 'float brn=smoothstep(.02,.1,tx.g-tx.r*.86);' : 'float brn=1.;'} vec3 bl=vColor.r<15.?mix(vec3(.78,.27,.22),mix(vec3(1.,.62,.55),vec3(1.,.8,.7),hq),clamp(lu*5.5,0.,1.)):mix(vec3(.24,.05,.015),mix(vec3(.78,.13,.03),vec3(.95,.46,.05),hq),clamp(lu*5.5,0.,1.)); tx.rgb=mix(tx.rgb,bl,brn); } diffuseColor*=tx; diffuseColor.rgb*=mix(.4,1.,vK.y)*(1.-.25*uWet);`)
      .replace('#include <color_fragment>', `diffuseColor.rgb*=vColor.r>15.?vec3(vColor.r-20.):vColor.r>5.?vec3(vColor.r-10.):vColor.rgb; if(uSe.x>.001){ float up=dot(normalize(vNormal),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)); float sn=uSe.x*smoothstep(-.05,.62,up+(vK.w-.5)*.3)*mix(.25,1.,vK.y)*.9; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.77,.84),sn); }`)
      .replace('#include <normal_fragment_begin>', `float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 sv=normalize((viewMatrix*vec4(uSunDir,0.)).xyz); if(vK.x<.5) normal=normalize(mix(normal,sv,.28)); vec3 nonPerturbedNormal=normal;`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\nfloat bk=pow(max(dot(-normalize(vViewPosition),sv),0.),3.); reflectedLight.directDiffuse*=1.+(1.-step(.5,vK.x))*bk*${under ? '.35' : '1.5'}; reflectedLight.indirectDiffuse*=mix(.45,1.,vK.y);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness*(1.-.35*uWet);')
  })
  if (kind === 'near') { /* 陰影用同樣的鏤空 */ }
  return m
}
type Inst = { x: number, y: number, z: number, s: number, r: number, k: number, c: number }
export class Veg {
  group = new THREE.Group(); near: THREE.InstancedMesh[] = []; imp!: THREE.InstancedMesh; under: THREE.InstancedMesh[] = []
  private cells = new Map<number, Inst[]>(); private ucells = new Map<number, Inst[]>(); private lx = 1e9; private lz = 1e9; range = 460; undR = 46; density = 1; count = 0
  private mats: THREE.MeshStandardMaterial[] = []; private geos: THREE.BufferGeometry[] = []
  constructor(private gl: THREE.WebGLRenderer, private caps: { near: number, imp: number, under: number }) {
    const m = leafMat('near'); this.mats.push(m)
  }
  /** 樹種外形，一種一種做 */
  *init() {
    const caps = this.caps, m = this.mats[0]; yield
    const dep = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, alphaTest: .4, map: tex('leaves') })
    dep.onBeforeCompile = s => { s.vertexShader = 'attribute vec3 kind; varying float vKk;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvKk=kind.x;'); s.fragmentShader = 'varying float vKk;\n' + s.fragmentShader.replace('#include <map_fragment>', 'if(vKk<.5) diffuseColor.a=texture2D(map,vMapUv).a;') }
    for (const n of NAMES) { yield; const g = SPECS[n].make(); this.geos.push(g); const im = new THREE.InstancedMesh(g, m, n === 'giant' ? 40 : caps.near); im.customDepthMaterial = dep; im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.count = 0; im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(im.instanceMatrix.count * 3), 3); this.near.push(im); this.group.add(im) }
    const um = leafMat('near', undefined, true); um.userData.lod.value.set(this.undR - 12, this.undR - 2); this.mats.push(um)
    for (const n of UN) { yield; const [cell, w, h] = UNDER[n], g = new Geo(); for (let k = 0; k < 3; k++) { const a = k * 1.047 + .2, d = V(Math.cos(a), 0, Math.sin(a)); g.leaf(cell, V(-d.z * .08, -.08, d.x * .08), V(-d.z * .12, 1, d.x * .12), d.clone().cross(V(0, 1, 0)).normalize(), h, w, 0, 1, V(0, -1.2, 0), 1) } const im = new THREE.InstancedMesh(g.build(), um, caps.under); im.receiveShadow = true; im.frustumCulled = false; im.count = 0; im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(caps.under * 3), 3); this.under.push(im); this.group.add(im) }
  }
  /** 倒下的柳杉（除障任務） */
  fallen(s: number) { this.fm ??= (() => { const m = leafMat('near'); m.userData.lod.value.set(900, 905); return m })(); const i = NAMES.indexOf('cedar'), im = new THREE.InstancedMesh(this.geos[i], this.fm, 1); im.setMatrixAt(0, new THREE.Matrix4().makeScale(s, s, s)); im.setColorAt(0, new THREE.Color(1, .98, .85)); im.castShadow = im.receiveShadow = true; im.customDepthMaterial = this.near[i].customDepthMaterial; im.frustumCulled = false; return im } private fm?: THREE.MeshStandardMaterial
  /** 貼圖載入後烘替身圖 */
  bake() {
    const W = 192, H = 384, rt = new THREE.WebGLRenderTarget(W * 5, H * 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.NoColorSpace }); rt.texture.anisotropy = 2
    const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { map: { value: tex('leaves') }, bark: { value: tex('bark') } }, vertexShader: 'attribute vec3 kind; varying vec2 u; varying vec3 k; varying vec3 n; void main(){u=uv;k=kind;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform sampler2D map,bark; varying vec2 u; varying vec3 k; varying vec3 n; void main(){ vec4 c=k.x>.5?vec4(k.x<1.5?texture2D(bark,u).rgb*1.5:(k.x<2.5?vec3(.27,.27,.2):vec3(.16,.23,.07)),1.):texture2D(map,u); if(c.a<.35) discard; c.rgb*=mix(.35,1.,k.y)*(.72+.28*clamp(n.y*.5+n.z*.6+.4,0.,1.)); gl_FragColor=vec4(pow(c.rgb,vec3(1./2.2)),1.); }` })
    const sc = new THREE.Scene(), old = this.gl.getRenderTarget(), cc = new THREE.Color(); this.gl.getClearColor(cc); const ca = this.gl.getClearAlpha()
    this.gl.setClearColor(0x2c3a1c, 0); this.gl.setRenderTarget(rt); this.gl.clear(); const auto = this.gl.autoClear; this.gl.autoClear = false
    NAMES.forEach((n, i) => { const sp = SPECS[n], me = new THREE.Mesh(this.geos[i], mat); sc.add(me); const cam = new THREE.OrthographicCamera(-sp.w / 2, sp.w / 2, sp.h * 1.0, 0, -50, 50); cam.position.set(0, 0, 0); rt.viewport.set((i % 5) * W, (i / 5 | 0) * H, W, H); rt.scissor.copy(rt.viewport); rt.scissorTest = true; this.gl.setRenderTarget(rt); this.gl.render(sc, cam); sc.remove(me) })
    rt.scissorTest = false; rt.viewport.set(0, 0, W * 5, H * 2); this.gl.setRenderTarget(old); this.gl.autoClear = auto; this.gl.setClearColor(cc, ca)
    const im = leafMat('imp', rt.texture); this.mats.push(im); im.alphaTest = .3
    const own = im.onBeforeCompile; im.onBeforeCompile = (s, r) => { own.call(im, s, r); s.fragmentShader = s.fragmentShader.replace('vec4 tx=texture2D(map,vMapUv);', 'vec4 tx=texture2D(map,vMapUv); tx.rgb=pow(tx.rgb/max(tx.a,.35),vec3(2.2));') }
    const g = new THREE.PlaneGeometry(1, 1); g.translate(0, .5, 0); g.setAttribute('cellv', new THREE.InstancedBufferAttribute(new Float32Array(this.caps.imp * 4), 4))
    this.imp = new THREE.InstancedMesh(g, im, this.caps.imp); this.imp.frustumCulled = false; this.imp.count = 0; this.imp.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.caps.imp * 3), 3); this.group.add(this.imp); this.lx = 1e9
  }
  /** 背景種好的樹裝進來：[x,y,z,大小,方向,種類,色差]×n，照 64 公尺一格分好 */
  *fill(P: Planted) { for (const [k, m] of [['t', this.cells], ['u', this.ucells]] as const) { const { d, key, at } = P[k]; for (let i = 0; i < key.length; i++) { const a: Inst[] = []; for (let o = at[i] * 7, e = at[i + 1] * 7; o < e; o += 7) a.push({ x: d[o], y: d[o + 1], z: d[o + 2], s: d[o + 3], r: d[o + 4], k: d[o + 5], c: d[o + 6] }); m.set(key[i], a); this.count += a.length; if (!(i & 15)) yield } } }
  setRange(imp: number, under: number, near: number) { this.range = imp; this.undR = under; this.mats[0].userData.lod.value.set(near - 4, near); this.mats[2]?.userData.lod.value.set(near - 4, near); this.mats[1].userData.lod.value.set(under - 7, under - 2); this.lx = 1e9 }
  /** 景色：讓一部分的樹換成開花或紅葉的闊葉樹 */ private se = 0; season(se: [number, number, number]) { const q = se[1] ? 1 : se[2] ? 2 : 0; if (q !== this.se) { this.se = q; this.lx = 1e9 } }
  update(cam: THREE.Vector3, force = false) {
    if (!this.imp || (!force && Math.hypot(cam.x - this.lx, cam.z - this.lz) < 5)) return
    this.lx = cam.x; this.lz = cam.z; const L = this.mats[0].userData.lod.value.y + 6, R = this.range, cn = NAMES.map(() => 0), cc = (Math.ceil(R / 64)), ci = Math.floor(cam.x / 64), cj = Math.floor(cam.z / 64)
    const Q = this.se, sw = (t: Inst) => Q && t.k !== 9 && t.k !== BROAD && NAMES[t.k] !== 'giant' && (t.c * 57 % 1) < .56 ? BROAD : t.k; const cv = this.imp.geometry.attributes.cellv as THREE.InstancedBufferAttribute, im = this.imp.instanceMatrix.array as Float32Array, ic = this.imp.instanceColor!.array as Float32Array; let ni = 0
    const tint = (a: Float32Array, o: number, c: number, k: number) => { const w = k === 9 ? 1.5 : 1, v = (.78 + c * .42) * (k < 20 ? 1.18 : 1); a[o] = v * w * (1 + (c * 7 % 1 - .5) * .28); a[o + 1] = v * w; a[o + 2] = v * w * (1 - (c * 13 % 1 - .5) * .22); if (k >= 20) { const q = UT[k - 20]; a[o] *= q[0]; a[o + 1] *= q[1]; a[o + 2] *= q[2] } else if (Q && k === BROAD) a[o] = a[o + 1] = a[o + 2] = (Q === 1 ? 10 : 20) + .72 + c * .34 }
    for (let i = -cc; i <= cc; i++) for (let j = -cc; j <= cc; j++) {
      const a = this.cells.get((ci + i + 500) * 2000 + cj + j + 1000); if (!a) continue
      for (const t of a) {
        const dx = t.x - cam.x, dz = t.z - cam.z, d = Math.sqrt(dx * dx + dz * dz); if (d > R) continue; if (this.density < 1 && d > 60 && t.c > this.density) continue; const tk = sw(t)
        if (d < L) { const m = this.near[tk], n = cn[tk]; if (n < m.instanceMatrix.count) { cn[tk]++; const e = m.instanceMatrix.array as Float32Array, o = n * 16, c = Math.cos(t.r) * t.s, s = Math.sin(t.r) * t.s; e[o] = c; e[o + 1] = 0; e[o + 2] = -s; e[o + 3] = 0; e[o + 4] = 0; e[o + 5] = t.s; e[o + 6] = 0; e[o + 7] = 0; e[o + 8] = s; e[o + 9] = 0; e[o + 10] = c; e[o + 11] = 0; e[o + 12] = t.x; e[o + 13] = t.y; e[o + 14] = t.z; e[o + 15] = 1; tint(m.instanceColor!.array as Float32Array, n * 3, t.c, tk) } }
        if (d > L - 26 && ni < this.caps.imp) { const o = ni * 16, sp = SPECS[NAMES[tk]], wd = sp.w * t.s, sh = sp.h * t.s; im[o] = wd; im[o + 5] = sh; im[o + 10] = 1; im[o + 15] = 1; im[o + 12] = t.x; im[o + 13] = t.y; im[o + 14] = t.z; cv.setXYZW(ni, (tk % 5) / 5, (tk / 5 | 0) / 2, 1, t.c > .5 ? 1 : -1); tint(ic, ni * 3, t.c, tk); ni++ }
      }
    }
    this.near.forEach((m, k) => { m.count = cn[k]; m.visible = cn[k] > 0; m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, cn[k] * 16); m.instanceMatrix.needsUpdate = true; m.instanceColor!.clearUpdateRanges(); m.instanceColor!.addUpdateRange(0, cn[k] * 3); m.instanceColor!.needsUpdate = true })
    this.imp.count = ni; this.imp.instanceMatrix.clearUpdateRanges(); this.imp.instanceMatrix.addUpdateRange(0, ni * 16); this.imp.instanceMatrix.needsUpdate = true; cv.clearUpdateRanges(); cv.addUpdateRange(0, ni * 4); cv.needsUpdate = true; this.imp.instanceColor!.clearUpdateRanges(); this.imp.instanceColor!.addUpdateRange(0, ni * 3); this.imp.instanceColor!.needsUpdate = true
    const un = UN.map(() => 0), uR = this.undR
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const a = this.ucells.get((ci + i + 500) * 2000 + cj + j + 1000); if (!a) continue; for (const t of a) { const d = Math.hypot(t.x - cam.x, t.z - cam.z); if (d > uR || (this.density < 1 && t.c > this.density)) continue; const m = this.under[t.k], n = un[t.k]; if (n >= m.instanceMatrix.count) continue; un[t.k]++; const e = m.instanceMatrix.array as Float32Array, o = n * 16, c = Math.cos(t.r) * t.s, s = Math.sin(t.r) * t.s; e[o] = c; e[o + 2] = -s; e[o + 5] = t.s; e[o + 8] = s; e[o + 10] = c; e[o + 12] = t.x; e[o + 13] = t.y; e[o + 14] = t.z; e[o + 15] = 1; tint(m.instanceColor!.array as Float32Array, n * 3, t.c, t.k === 1 && t.y < 205 ? 24 : 20 + t.k) } }
    this.under.forEach((m, k) => { m.count = un[k]; m.visible = un[k] > 0; m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, un[k] * 16); m.instanceMatrix.needsUpdate = true; m.instanceColor!.clearUpdateRanges(); m.instanceColor!.addUpdateRange(0, un[k] * 3); m.instanceColor!.needsUpdate = true })
  }
}
void LOD
