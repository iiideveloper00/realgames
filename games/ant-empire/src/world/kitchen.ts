// 第二張地圖：深夜的廚房。磨石子地磚、椅腳、流理台踢腳板、漏水、方糖與各種掉在地上的東西。
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { V, rng, smooth, noise2, lerp } from '../core/math'
import { bakeHeights, groundH, addBox, addCyl, addSeg, addBlob, water, wet } from './sdf'
import { L, MAP, NEST, PITS, mask, nextGroup, resetLayout } from './layout'
import { M, patch, U, SKY_GLSL, TEX, SUN_DIR } from './materials'
import type { World } from './meshes'

export const TILE = 118
/** 廚房裡的定點 */
export const K = {
  legs: [V(-238, 0, -146), V(-238, 0, 208), V(122, 0, 208), V(122, 0, -146)], sugar: V(312, 0, 18), sugar2: V(330, 0, 62), cap: V(-96, 0, 122), jam: V(-60, 0, -262), nut: V(-318, 0, 60), cheese: V(48, 0, 262), beetle: V(-120, 0, -210), marble: V(66, 0, -84), lane: [-58, 31] as const, edge: -322,
  narrow: [V(214, 0, -44), V(214, 0, 176)],
}
const cxf = (z: number) => 214 + 20 * Math.sin(z * 0.0125 + 0.4) + 6 * Math.sin(z * 0.041), hwf = (z: number) => lerp(lerp(28 + 8 * Math.sin(z * 0.021 + 2), 9.4, Math.exp(-(((z + 44) / 30) ** 2))), 11.5, Math.exp(-(((z - 176) / 24) ** 2)))
const grout = (x: number, z: number) => { const f = (v: number) => { const a = Math.abs(((v / TILE) % 1 + 1) % 1 - 0.5); return (0.5 - a) * TILE }; return Math.min(f(x), f(z)) }
const flatH = (x: number, z: number) => { const d = Math.hypot(x, z); return 7.5 * (1 + 0.08 * MAP.mound) * Math.exp(-((d / (21 + MAP.mound * 1.1)) ** 2)) * (1 + 0.25 * noise2(x * 0.2, z * 0.2)) - 14 * smooth(7.5, 2.5, d) }
type Bit = { g: THREE.BufferGeometry; m: string }
const bits: Bit[] = []; let lights: { pos: number[]; col: number[] } = { pos: [], col: [] }
const Q = (x = 0, y = 0, z = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z))
const paint = (g0: THREE.BufferGeometry, m: string, c: [number, number, number], p: THREE.Vector3, q = Q()) => { const g = g0.index ? g0.toNonIndexed() : g0; const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c[0]; a[i * 3 + 1] = c[1]; a[i * 3 + 2] = c[2] } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); const lo = g.attributes.position.clone(); g.setAttribute('aO', lo); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q).setPosition(p)); bits.push({ g, m }) }
const box = (m: string, c: [number, number, number], p: THREE.Vector3, h: THREE.Vector3, r: number, q = Q(), solid = true, seg = 3) => { paint(new RoundedBoxGeometry(h.x * 2, h.y * 2, h.z * 2, seg, r), m, c, p, q); if (solid) addBox(p, q, h, r, nextGroup()) }
const lathe = (pts: [number, number][], seg = 40) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg)
const ao = (x: number, z: number, r: number, k = 0.55) => L.ao.push({ x, z, r, k })

export function buildKitchen() {
  resetLayout('kitchen'); PITS.length = 0; bits.length = 0; lights = { pos: [], col: [] }
  Object.assign(mask, { sand: (x: number, z: number) => smooth(44, 14, Math.hypot(x, z) + noise2(x * 0.13, z * 0.13) * 9), moss: () => 0, lod: flatH })
  water.on = true; water.cx = cxf; water.hw = hwf
  bakeHeights((x, z) => { const g = grout(x, z), d = Math.hypot(x, z); return flatH(x, z) - 0.9 * (1 - smooth(0.5, 2.3, g)) * smooth(8, 24, d) })
  for (const v of Object.values(K)) for (const p of Array.isArray(v) ? v : [v]) if (p instanceof THREE.Vector3) p.y = groundH(p.x, p.z)
  NEST.y = groundH(0, 0); const r = rng(20261226)
  // 椅腳：木頭車製、下端銅套與毛氈墊
  for (const [i, p] of K.legs.entries()) {
    const R = 17, q = Q((i === 1 || i === 2 ? 1 : -1) * 0.035, i, (i > 1 ? -1 : 1) * 0.035)
    paint(lathe([[0.01, 0], [R - 1.5, 0], [R - 0.4, 1.4], [R - 0.4, 4.4], [R - 2.2, 5]], 44), 'felt', [0.09, 0.085, 0.08], p, q); paint(lathe([[R - 3, 4.6], [R + 0.7, 4.8], [R + 1, 6.4], [R + 1, 27], [R + 0.3, 29.6], [R - 1.4, 30.4]], 44), 'metal', [0.86, 0.62, 0.3], p, q)
    paint(lathe([[R - 1.6, 29], [R - 1.2, 40], [R + 1.5, 90], [R + 6, 220], [R + 9, 470]], 36), 'wood', [1, 1, 1], p, q); const u = V(0, 1, 0).applyQuaternion(q); addCyl(p.clone().addScaledVector(u, 235), q, R + 0.6, 235, 2, nextGroup()); ao(p.x, p.z, R * 1.5, 0.75)
  }
  // 流理台：踢腳板內縮、門板懸空；最裡面的暗處有灰塵團
  box('paint', [0.13, 0.12, 0.115], V(0, 52, -392), V(620, 60, 26), 2); for (let i = -3; i <= 3; i++) box('paint', [0.36, 0.44, 0.42], V(i * 172, 470, -352), V(84.5, 350, 10), 3, Q(), i > -3 && i < 3, 2)
  box('paint', [0.24, 0.23, 0.21], V(0, 113, -372), V(620, 6, 30), 1.5, Q(), true, 2); for (let i = -9; i <= 9; i++) ao(i * 48, -376, 46, 0.62)
  // 冰箱腳與門檻：漏水的源頭在東南
  for (const p of [V(352, 0, -196), V(404, 0, 150)]) { paint(lathe([[0.01, 0], [21, 0], [23, 2], [23, 9], [16, 12], [11, 13], [11, 60]], 36), 'paint', [0.1, 0.1, 0.105], p); addCyl(p.clone().setY(6), Q(), 23, 6, 2, nextGroup()); addCyl(p.clone().setY(40), Q(), 11, 40, 1, nextGroup()); ao(p.x, p.z, 34, 0.7) }
  box('paint', [0.5, 0.52, 0.53], V(520, 330, -20), V(150, 268, 330), 6, Q(), true, 2); ao(470, -20, 150, 0.5)
  // 汽水瓶蓋：倒扣著，鋸齒邊
  { const p = K.cap.clone(), R = 15, prof: [number, number][] = [[0.01, 6.6], [10.5, 6.5], [13, 5.6], [14.2, 3.6], [15, 1.4], [15.6, 0.3]], g = lathe(prof, 84), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), y = a.getY(i), an = Math.atan2(z, x), k = 1 + 0.05 * Math.sin(an * 21) * smooth(5.6, 0.6, y); a.setX(i, x * k); a.setZ(i, z * k) } g.computeVertexNormals(); const q = Q(0.05, 0.4, -0.04); p.y += 0.3; paint(g, 'cap', [0.8, 0.09, 0.05], p, q); addCyl(p.clone().add(V(0, 3.4, 0)), q, R, 3.4, 2.2, nextGroup()); ao(p.x, p.z, 20, 0.6) }
  // 叉子：從流理台掉下來，叉齒朝巢
  { const o = V(-150, 0, -60), a = 1.9, d = V(Math.cos(a), 0, Math.sin(a)), s = V(-d.z, 0, d.x), at = (l: number, w: number, y: number) => o.clone().addScaledVector(d, l).addScaledVector(s, w).setY(y), g = nextGroup()
    const seg = (A: THREE.Vector3, B: THREE.Vector3, w0: number, w1: number, t: number) => { const c = A.clone().add(B).multiplyScalar(0.5), l = A.distanceTo(B), f = B.clone().sub(A).normalize(), m = new THREE.Matrix4().makeBasis(s, V().crossVectors(f, s).normalize(), f), bg = new RoundedBoxGeometry(2, t * 2, l + 1.2, 3, Math.min(0.9, t * 0.9)), P = bg.attributes.position; for (let i = 0; i < P.count; i++) { const k = P.getZ(i) / l + 0.5; P.setX(i, P.getX(i) * (w0 + (w1 - w0) * k)) } bg.computeVertexNormals(); paint(bg, 'metal', [0.86, 0.87, 0.88], c, new THREE.Quaternion().setFromRotationMatrix(m)); addSeg(A, B, s, w0 * 0.92, w1 * 0.92, t, t, g, false) }
    for (const w of [-7.8, -2.6, 2.6, 7.8]) { seg(at(4, w, 1), at(22, w, 3.4), 0.8, 1.4, 0.9); seg(at(22, w, 3.4), at(44, w, 7.6), 1.4, 1.7, 1) } seg(at(44, 0, 7.6), at(58, 0, 7.4), 9.8, 9, 1.1); seg(at(58, 0, 7.4), at(74, 0, 4.4), 9, 3, 1.3); seg(at(74, 0, 4.4), at(150, 0, 3.6), 3, 3.6, 1.5); seg(at(150, 0, 3.6), at(196, 0, 1.6), 3.6, 6.4, 1.3); for (let i = 0; i < 9; i++) { const p = at(10 + i * 22, 0, 0); ao(p.x, p.z, 10, 0.42) } }
  // 彈珠、乾義大利麵、早餐圈、花生殼、玉米片
  { const p = K.marble, R = 8; addBlob(V(p.x, R - 0.2, p.z), Q(), V(R, R, R), () => 1, nextGroup()); ao(p.x, p.z, 11, 0.5) }
  const noodle = (x: number, z: number, a: number, l: number) => { const g = new THREE.CylinderGeometry(0.95, 0.95, l, 10, 1), p = V(x, 1.05, z), q = Q(Math.PI / 2, 0, 0).premultiply(Q(0, a, 0)), d = V(Math.sin(a), 0, Math.cos(a)); paint(g, 'food', [0.86, 0.62, 0.26], p, q); addSeg(p.clone().addScaledVector(d, -l / 2), p.clone().addScaledVector(d, l / 2), null, 0, 0, 0.95, 0.95, nextGroup(), false) }
  noodle(-34, 86, 0.5, 74); noodle(8, 128, 1.35, 96); noodle(-176, 128, 2.4, 60); noodle(-288, -40, 0.9, 88); noodle(66, -190, 1.9, 70); noodle(-20, 292, 2.8, 84); noodle(300, -96, 0.4, 58)
  const loop = (x: number, z: number, s: number, tilt = 0, y = 0) => { const R = 5.4 * s, t = 2.3 * s, g = new THREE.TorusGeometry(R, t, 14, 34), P = g.attributes.position, n = V(); for (let i = 0; i < P.count; i++) { n.set(P.getX(i), P.getY(i), P.getZ(i)); const k = 1 + 0.045 * noise2(n.x * 1.3 + x, n.y * 1.3 + n.z) + 0.02 * noise2(n.x * 4, n.y * 4 + n.z * 3); P.setXYZ(i, n.x * k, n.y * k, n.z * k) } g.computeVertexNormals(); const p = V(x, t * 0.94 + y, z), q = Q(Math.PI / 2 + tilt, 0, 0).premultiply(Q(0, r() * 6, 0)); paint(g, 'food', [0.82, 0.5, 0.2], p, q); const id = nextGroup(), N = 10; for (let i = 0; i < N; i++) { const a = (i / N) * 6.2832, b = ((i + 1) / N) * 6.2832, A = V(Math.cos(a) * R, Math.sin(a) * R, 0).applyQuaternion(q).add(p), B = V(Math.cos(b) * R, Math.sin(b) * R, 0).applyQuaternion(q).add(p); addSeg(A, B, null, 0, 0, t * 0.95, t * 0.95, id, false) } ao(x, z, 9 * s, 0.5) }
  loop(44, 62, 1); loop(58, 74, 1.02, 0.42, 2.6); loop(-196, 24, 1); loop(-26, -148, 0.95); loop(276, 84, 1); loop(-310, 150, 1); loop(150, 300, 1.05)
  // 方糖：打翻的一疊，靠近的那顆是任務目標（由食物系統放）
  const cube = (x: number, z: number, a: number, y = 7.2, q = Q(0, a, 0)) => { box('sugar', [0.93, 0.92, 0.88], V(x, y, z), V(7.4, 7.1, 7.4), 1.1, q); if (y < 8) ao(x, z, 11, 0.5) }
  cube(344, 34, 0.3); cube(352, 52, 1.1); cube(346, 42, 0.7, 21.2); cube(322, 92, 0.2); cube(362, 12, 0.9)
  // 灰塵團與麵包屑堆在踢腳板下（只有模型，不擋路）
  for (let i = 0; i < 9; i++) { const x = -330 + i * 78 + r() * 30, z = -352 + r() * 10; dust(r, V(x, 3, z), 5 + r() * 6) }
  dust(r, V(-262, 3, -120), 7); dust(r, V(146, 3, 232), 6)
  // 大片麵包屑
  for (let i = 0, n = 0; i < 200 && n < 26; i++) { const x = (r() - 0.5) * 760, z = -330 + r() * 700, s = 1.6 + r() ** 2 * 4.6; if (Math.hypot(x, z) < 46 || Math.hypot(x, z) > 385 || wet(x, z) < s + 4 || L.ao.some((o) => Math.hypot(o.x - x, o.z - z) < o.r * 0.7 + s)) continue; const o1 = r() * 9, R = (a: number, b: number, c: number) => 1 + 0.2 * Math.sin(a * 3 + o1) * Math.sin(b * 3.4 + o1 * 2) * Math.sin(c * 3.1) + 0.06 * Math.sin(a * 11 + b * 9 + c * 7), q = Q(r() * 6, r() * 6, 0), sc = V(s, s * (0.6 + r() * 0.3), s * (0.8 + r() * 0.4)), c = V(x, s * 0.45, z); const g = new THREE.IcosahedronGeometry(1, s > 3 ? 5 : 3), P = g.attributes.position, v = V(); for (let k = 0; k < P.count; k++) { v.fromBufferAttribute(P, k).normalize(); v.multiplyScalar(R(v.x, v.y, v.z)).multiply(sc); P.setXYZ(k, v.x, v.y, v.z) } g.computeVertexNormals(); const w = r(); paint(g, 'food', w < 0.6 ? [0.86, 0.6, 0.3] : w < 0.85 ? [0.95, 0.84, 0.62] : [0.3, 0.15, 0.07], c, q); addBlob(c, q, sc, R, nextGroup()); ao(x, z, s * 1.3, 0.4); n++ }
}
function dust(r: () => number, p: THREE.Vector3, R: number) { for (let i = 0; i < R * 9; i++) { const a = r() * 6.28, b = (r() - 0.35) * 1.4, k = R * (0.4 + r() * 0.7); let q = V(p.x + (r() - 0.5) * R, p.y + r() * R * 0.4, p.z + (r() - 0.5) * R); let d = V(Math.cos(a), b * 0.6, Math.sin(a)); for (let j = 0; j < 7; j++) { const n = q.clone().addScaledVector(d, k / 5); if (n.y < 0.2) n.y = 0.2; const c = 0.22 + r() * 0.12; lights.pos.push(q.x, q.y, q.z, n.x, n.y, n.z); lights.col.push(c, c, c * 1.02, c, c, c * 1.02); q = n; d.applyAxisAngle(V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), 0.7).normalize() } } }

let madeMats = false
function mats() {
  if (madeMats) return; madeMats = true; const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ vertexColors: true, ...p }), O = { vPars: 'attribute vec3 aO; varying vec3 vO;', vMain: 'vO=aO;', fPars: 'varying vec3 vO;' }
  const bump = (f: string, e: number, k: number) => `{ float n0=${f.replace(/P/g, 'vO')}; vec3 g=vec3(${f.replace(/P/g, `(vO+vec3(${e},0.,0.))`)},${f.replace(/P/g, `(vO+vec3(0.,${e},0.))`)},${f.replace(/P/g, `(vO+vec3(0.,0.,${e}))`)})-n0; vec3 sx=dFdx(vO), sy=dFdy(vO); vec3 vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); float hx=dot(g,sx)/${e}, hy=dot(g,sy)/${e}; vec3 r1=cross(vy,normal), r2=cross(normal,vx); float dt=dot(vx,r1); normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*${k}); }`
  M.wood = patch(std({ roughness: 0.34 }), { ...O, fMap: '{ float a=atan(vO.x,vO.z); vec3 p=vec3(vO.x*.22,vO.y*.012,vO.z*.22); float n=vn(p*3.)+.5*vn(vec3(p.x*14.,p.y*6.,p.z*14.)); float g=.5+.5*sin(n*17.+vO.y*.02); float f=vn(vec3(vO.x*4.,vO.y*.13,vO.z*4.)); diffuseColor.rgb=mix(vec3(.23,.105,.045),vec3(.46,.24,.1),g*.65+f*.35)*mix(.75,1.1,f); diffuseColor.rgb*=mix(1.,.6,step(.93,f)); }', fRough: 'roughnessFactor=.3+.25*vn(vO*vec3(1.6,.2,1.6));', fNormal: bump('vn(P*vec3(4.,.13,4.))', 0.12, 0.05) })
  M.felt = patch(std({ roughness: 1 }), O); M.metal = patch(std({ roughness: 0.28, metalness: 1 }), { ...O, fMap: 'diffuseColor.rgb*=mix(.72,1.05,vn(vO*.7));', fRough: 'roughnessFactor=.2+.3*vn(vO*vec3(.9,3.,.9))*vn(vO*.4);' })
  M.paint = patch(std({ roughness: 0.42 }), { fMap: 'diffuseColor.rgb*=mix(.82,1.08,vn(vW*.05))*mix(.55,1.,smoothstep(0.,26.,vW.y+vn(vW*.3)*12.));', fRough: 'roughnessFactor=.32+.25*vn(vW*.6);' })
  M.capk = patch(std({ roughness: 0.3, metalness: 0.55 }), { ...O, fMap: '{ float d=length(vO.xz); float s=smoothstep(.55,.6,vn(vec3(vO.xz*1.4,3.))*.6+vn(vec3(vO.xz*.35,7.))*.5); vec3 c=mix(vec3(.72,.05,.03),vec3(.95,.9,.8),smoothstep(8.4,8.6,d)*(1.-smoothstep(9.8,10.,d))); float st=step(d,8.4)*step(.5,fract(atan(vO.x,vO.z)*.955+.1)); c=mix(c,vec3(.95,.82,.4),st*step(3.4,d)*.9); diffuseColor.rgb=mix(c,vec3(.62,.6,.56),max(s*.8,smoothstep(1.6,.6,vO.y))); }', fRough: 'roughnessFactor=.22+.3*vn(vO*2.4);' })
  M.sugar = patch(std({ roughness: 0.55 }), { ...O, trans: 'gTrans=.45; gTransCol=vec3(1.1,1.08,1.);', fMap: '{ float c=vn(vO*5.2), e=vn(vO*11.); diffuseColor.rgb*=mix(.78,1.08,c)*mix(.9,1.06,e); }', fRough: 'roughnessFactor=mix(.16,.85,vn(vO*8.));', fNormal: bump('(vn(P*3.6)*.55+vn(P*8.)*.3)', 0.07, 0.34) })
  M.food = patch(std({ roughness: 0.82 }), { ...O, trans: 'gTrans=.16; gTransCol=vec3(1.5,1.,.5);', fMap: 'diffuseColor.rgb*=mix(.66,1.16,vn(vO*1.7))*mix(.86,1.1,vn(vO*6.));', fNormal: bump('(vn(P*2.2)*.6+vn(P*6.)*.25)', 0.1, 0.3) })
  M.hair = patch(new THREE.MeshBasicMaterial({ vertexColors: true }) as unknown as THREE.MeshStandardMaterial, {})
  M.water = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { ...U, tP: { value: TEX.pano }, uSun: { value: SUN_DIR }, uRip: ripple },
    vertexShader: 'attribute float aD; varying float vD; varying vec3 vP; void main(){ vD=aD; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: SKY_GLSL + `uniform float uTime; uniform vec4 uRip[4]; varying float vD; varying vec3 vP;
      void main(){ vec2 g=vec2(sin(vP.x*.21+uTime*.7)+sin(vP.z*.33-uTime*.9+vP.x*.1),cos(vP.z*.24+uTime*.8)+cos(vP.x*.31+vP.z*.12-uTime*.6))*.006;
        for(int i=0;i<4;i++){ vec4 q=uRip[i]; vec2 d=vP.xz-q.xy; float l=length(d)+.01, w=(l-q.z*34.); g+=d/l*sin(w*.9)*exp(-w*w*.02)*q.w*exp(-q.z*1.6)*.16; }
        float e=smoothstep(3.4,0.,vD); vec3 N=normalize(vec3(-g.x,1.,-g.y)); N=normalize(N); vec3 V=normalize(vP-cameraPosition), R=reflect(V,N); R.y=abs(R.y);
        float F=.03+.97*pow(1.-saturate(-dot(V,N)),5.); vec3 c=skyCol(R); float s=pow(saturate(dot(R,uSun)),900.)*30.+pow(saturate(dot(R,uSun)),60.)*.5;
        float rim=smoothstep(0.,.45,vD)*(1.-smoothstep(.45,1.9,vD)), in1=smoothstep(1.4,3.4,vD); vec3 up=skyCol(vec3(0.,1.,0.)), win=skyCol(normalize(vec3(.3,.5,.8))); vec2 cq=vP.xz*.16+N.xz*9.; float ca=pow(.5+.25*(sin(cq.x+uTime*.5+sin(cq.y*1.3))+sin(cq.y*1.2-uTime*.4+sin(cq.x*.9))),7.);
        vec3 body=(up*vec3(.1,.2,.24)+win*vec3(.02,.05,.07))*in1; gl_FragColor=vec4(c*F*1.15+uGlow*s+(uGlow*.16+win*.1+up*.12)*rim+body+(uGlow*.1+win*.05)*ca*in1, clamp(F+.34*in1+rim*.32+s+.1,0.,1.)*smoothstep(0.,.3,vD)); }`,
  })
}
/** 水面漣漪：xz、經過時間、強度 */
export const ripple = { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 9, 0)) }; let ri = 0
export const splash = (x: number, z: number, k = 1) => { ripple.value[(ri = (ri + 1) % 4)].set(x, z, 0, k) }
export function kitchenMeshes(): World {
  mats(); const group = new THREE.Group(), by = new Map<string, THREE.BufferGeometry[]>(); for (const b of bits) { const c = b.g.boundingSphere ?? (b.g.computeBoundingSphere(), b.g.boundingSphere!), k = b.m + (c.center.z < -300 ? 'n' : c.center.x > 200 ? 'e' : 'w'); (by.get(k) ?? by.set(k, []).get(k)!).push(b.g) }
  for (const [k, l] of by) { for (const g of l) for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color', 'aO'].includes(a)) g.deleteAttribute(a); const m = k.slice(0, -1), o = new THREE.Mesh(mergeGeometries(l)!, M[m === 'cap' ? 'capk' : m]); o.name = 'k_' + k; o.castShadow = o.receiveShadow = true; o.matrixAutoUpdate = false; group.add(o); l.forEach((g) => g.dispose()) }
  bits.length = 0; const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(lights.pos, 3)); h.setAttribute('color', new THREE.Float32BufferAttribute(lights.col, 3)); const hair = new THREE.LineSegments(h, new THREE.LineBasicMaterial({ vertexColors: true })); hair.name = 'dust'; group.add(hair)
  const ball = new THREE.InstancedMesh(new THREE.SphereGeometry(8, 40, 28), M.dew, 1); ball.setMatrixAt(0, new THREE.Matrix4().makeTranslation(K.marble.x, 7.8, K.marble.z)); ball.setColorAt(0, new THREE.Color(0.5, 0.95, 0.85)); ball.frustumCulled = false; ball.name = 'marble'; group.add(ball)
  // 水面：沿 z 的帶子，邊緣有表面張力鼓起
  const p: number[] = [], d: number[] = [], idx: number[] = [], NZ = 150, us = [-1, -0.965, -0.9, -0.8, -0.5, 0, 0.5, 0.8, 0.9, 0.965, 1], W = us.length
  for (let j = 0; j <= NZ; j++) { const z = -366 + (j / NZ) * 860, c = cxf(z), w = Math.max(2, hwf(z) + noise2(z * 0.07, 3) * 2.2); for (const u of us) { const e = (1 - Math.abs(u)) * w; p.push(c + u * w, groundHmax(c + u * w, z) + 0.12 + 1.15 * (1 - Math.exp(-e * 0.7)), z); d.push(e) } }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i; idx.push(a, a + W, a + 1, a + 1, a + W, a + W + 1) }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); wg.setAttribute('aD', new THREE.Float32BufferAttribute(d, 1)); wg.setIndex(idx); const wm = new THREE.Mesh(wg, M.water); wm.name = 'water'; wm.frustumCulled = false; wm.renderOrder = 12; group.add(wm)
  return { group, far: [], dew: () => {}, lod: () => {}, update: (dt) => { for (const v of ripple.value) v.z += dt } }
}
const groundHmax = (x: number, z: number) => Math.max(0, flatH(x, z))
