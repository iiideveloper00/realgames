// 節肢動物的零件工具：放樣、變形球、剛毛，以及幾丁質外殼材質
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { V, rng, lerp, clamp } from '../core/math'
import { patch } from '../world/materials'

export type Ring = [z: number, y: number, rx: number, ry: number]
export type Col = (x: number, y: number, z: number, t: number) => [number, number, number]
export const rgb = (r: number, g: number, b: number): Col => () => [r, g, b]
function finish(p: number[], idx: number[], col: number[], gloss: number[]) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aG', new THREE.Float32BufferAttribute(gloss, 1)); g.setIndex(idx); g.computeVertexNormals(); return g
}
const cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t)
/** 沿 z 的橢圓截面放樣，截面用 Catmull 插值；mod 可再調半徑（體節、凹溝） */
export function loft(R: Ring[], seg: number, sub: number, col: Col, gloss = 0.3, mod?: (t: number, a: number, z: number) => number) {
  const p: number[] = [], c: number[] = [], gl: number[] = [], idx: number[] = [], rows = (R.length - 1) * sub
  for (let i = 0; i <= rows; i++) {
    const u = i / sub, k = Math.min(R.length - 2, Math.floor(u)), t = u - k, A = R[Math.max(0, k - 1)], B = R[k], C = R[k + 1], D = R[Math.min(R.length - 1, k + 2)]
    const z = cr(A[0], B[0], C[0], D[0], t), y = cr(A[1], B[1], C[1], D[1], t), rx = Math.max(0.002, cr(A[2], B[2], C[2], D[2], t)), ry = Math.max(0.002, cr(A[3], B[3], C[3], D[3], t))
    for (let j = 0; j < seg; j++) { const a = (j / seg) * 6.28318, m = mod ? mod(i / rows, a, z) : 1, x = Math.cos(a) * rx * m, yy = y + Math.sin(a) * ry * m; p.push(x, yy, z); c.push(...col(x, yy, z, i / rows)); gl.push(gloss) }
  }
  const dir = R[R.length - 1][0] > R[0][0]
  for (let i = 0; i < rows; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + ((j + 1) % seg), d = a + seg, e = b + seg; if (dir) idx.push(a, b, d, b, e, d); else idx.push(a, d, b, b, d, e) }
  return finish(p, idx, c, gl)
}
export function blob(f: (d: THREE.Vector3) => THREE.Vector3, w: number, h: number, col: Col, gloss = 0.3) {
  const s = new THREE.SphereGeometry(1, w, h), p = s.attributes.position, P: number[] = [], c: number[] = [], gl: number[] = [], v = V(), idx: number[] = []
  // 併掉經線接縫，法線才平滑
  for (let i = 0; i <= h; i++) for (let j = 0; j < w; j++) { v.fromBufferAttribute(p, i * (w + 1) + j); const q = f(v.normalize()); P.push(q.x, q.y, q.z); c.push(...col(q.x, q.y, q.z, i / h)); gl.push(gloss) }
  for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) { const a = i * w + j, b = i * w + ((j + 1) % w), d = a + w, e = b + w; idx.push(a, d, b, b, d, e) }
  return finish(P, idx, c, gl)
}
export const ball = (x: number, y: number, z: number, rx: number, ry: number, rz: number, w: number, h: number, col: Col, gloss = 0.3) => blob((d) => V(x + d.x * rx, y + d.y * ry, z + d.z * rz), w, h, col, gloss)
/** 折線管：腿的小零件、觸角、毛刺 */
export function pipe(pts: THREE.Vector3[], r: number[], seg: number, col: Col, gloss = 0.4) {
  const P: number[] = [], c: number[] = [], gl: number[] = [], idx: number[] = [], t = V(), x = V(), y = V()
  pts.forEach((p, i) => { t.copy(pts[Math.min(pts.length - 1, i + 1)]).sub(pts[Math.max(0, i - 1)]).normalize(); if (!i) x.set(0.3, 1, 0.2); x.addScaledVector(t, -x.dot(t)).normalize(); y.crossVectors(t, x); for (let j = 0; j < seg; j++) { const a = (j / seg) * 6.28318, q = p.clone().addScaledVector(x, Math.cos(a) * r[i]).addScaledVector(y, Math.sin(a) * r[i]); P.push(q.x, q.y, q.z); c.push(...col(q.x, q.y, q.z, i / (pts.length - 1))); gl.push(gloss) } })
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + ((j + 1) % seg), d = a + seg, e = b + seg; idx.push(a, b, d, b, e, d) }
  return finish(P, idx, c, gl)
}
/** 在表面上長毛：依面積取樣，朝後傾倒的細三稜錐 */
export function hairs(g: THREE.BufferGeometry, n: number, len: number, wid: number, lean: THREE.Vector3, col: Col, seed: number, keep?: (p: THREE.Vector3, nn: THREE.Vector3) => boolean) {
  const P = g.attributes.position, N = g.attributes.normal, I = g.index!, r = rng(seed), A = V(), B = V(), C = V(), cum: number[] = []; let tot = 0
  for (let k = 0; k < I.count; k += 3) { A.fromBufferAttribute(P, I.getX(k)); B.fromBufferAttribute(P, I.getX(k + 1)).sub(A); C.fromBufferAttribute(P, I.getX(k + 2)).sub(A); tot += B.cross(C).length(); cum.push(tot) }
  const p: number[] = [], nm: number[] = [], c: number[] = [], gl: number[] = [], idx: number[] = [], o = V(), nn = V(), d = V(), s = V(), w = V()
  for (let h = 0; h < n; h++) {
    const x = r() * tot; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < x) lo = m + 1; else hi = m }
    let a = r(), b = r(); if (a + b > 1) { a = 1 - a; b = 1 - b } const q = 1 - a - b; o.set(0, 0, 0); nn.set(0, 0, 0)
    ;[q, a, b].forEach((k, i) => { const v = I.getX(lo * 3 + i); o.addScaledVector(A.fromBufferAttribute(P, v), k); nn.addScaledVector(B.fromBufferAttribute(N, v), k) }); nn.normalize(); if (keep && !keep(o, nn)) continue
    d.copy(nn).addScaledVector(lean, 0.6 + r() * 0.7).add(V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.5)).normalize(); s.set(d.y, -d.x, 0.2).cross(d).normalize(); w.crossVectors(d, s)
    const L = len * (0.55 + r() * 0.75), k = p.length / 3, cc = col(o.x, o.y, o.z, r())
    for (let i = 0; i < 3; i++) { const an = i * 2.094, e = V().copy(s).multiplyScalar(Math.cos(an)).addScaledVector(w, Math.sin(an)); p.push(o.x + e.x * wid, o.y + e.y * wid, o.z + e.z * wid); e.addScaledVector(nn, 0.8).normalize(); nm.push(e.x, e.y, e.z); c.push(...cc); gl.push(0.86) }
    const tip = o.clone().addScaledVector(d, L).addScaledVector(nn, -L * 0.16); p.push(tip.x, tip.y, tip.z); nm.push(nn.x, nn.y, nn.z); c.push(cc[0] * 1.5, cc[1] * 1.5, cc[2] * 1.5); gl.push(0.86)
    idx.push(k, k + 1, k + 3, k + 1, k + 2, k + 3, k + 2, k, k + 3)
  }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nm, 3)); out.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); out.setAttribute('aG', new THREE.Float32BufferAttribute(gl, 1)); out.setIndex(idx); return out
}
export const join = (...g: (THREE.BufferGeometry | null)[]) => mergeGeometries(g.filter(Boolean) as THREE.BufferGeometry[])!
export const mirror = (f: (s: number) => THREE.BufferGeometry) => [f(-1), f(1)]
/** 幾丁質：低粗糙度＋細網紋凹凸；fine=0 給遠處用 */
export function chitin(fine: number, bumpFreq = 13, bumpAmt = 0.16, uniforms?: Record<string, { value: unknown }>, ghost = false, extra: { fPars?: string; fMap?: string; fEmis?: string } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0, transparent: ghost })
  return patch(m, {
    part: !!uniforms, uniforms,
    vPars: 'attribute float aG; varying float vG; varying vec3 vO;' + (uniforms ? ' varying float vH;' : ''), vMain: 'vG=aG; vO=position;' + (uniforms ? ' vH=partRim();' : ''),
    fPars: 'varying float vG; varying vec3 vO;' + (uniforms ? ' varying float vH;' : '') + (extra.fPars ?? ''),
    /* 主角的輪廓：越側面、越朝上越亮，像背後有光 */ fEmis: ghost ? '' : uniforms ? 'if(vH>.01){ float fr=1.-saturate(dot(nonPerturbedNormal,normalize(vViewPosition))); totalEmissiveRadiance+=vH*vec3(1.,.62,.26)*(fr*fr*fr*(.25+.75*saturate(inverseTransformDirection(nonPerturbedNormal,viewMatrix).y+.35))); }' + (extra.fEmis ?? '') : '', trans: 'gTrans=.16; gTransCol=vec3(1.7,.8,.35);',
    fMap: ghost ? 'diffuseColor.a*=vH;' : (fine ? 'diffuseColor.rgb*=mix(.72,1.2,vn(vO*5.));' : '') + (extra.fMap ?? ''),
    fRough: fine ? `roughnessFactor=clamp(vG+.16*(vn(vO*${(bumpFreq * 1.7).toFixed(1)})-.5),.08,1.);` : 'roughnessFactor=vG+.05;',
    fNormal: fine ? `if(vG>.12 && vG<.5){ float F=${bumpFreq.toFixed(1)}; vec3 q=vO*F; float e=.35, n0=vn(q); vec3 g=vec3(vn(q+vec3(e,0,0)),vn(q+vec3(0,e,0)),vn(q+vec3(0,0,e)))-n0; vec3 sx=dFdx(vO), sy=dFdy(vO); vec3 vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); float hx=dot(g,sx)*F/e, hy=dot(g,sy)*F/e; vec3 r1=cross(vy,normal), r2=cross(normal,vx); float dt=dot(vx,r1); normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*${bumpAmt.toFixed(2)}); }` : '',
  })
}
export { lerp, clamp }
