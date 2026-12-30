import * as THREE from 'three'
import { G, fx, rng, TAU } from '../core/g'
import { maps, type Model } from './scan'
import { BIG, FLORA, type Flora } from '../world/trees'
/** 金合歡、灌木、枯樹、石頭、白蟻丘：幾何自己長，樹皮與枝葉是照片貼圖。樹幹和枝葉放同一個網格，一種樹一次繪製 */
type Buf = { P: number[]; N: number[]; U: number[]; K: number[]; I: number[] }
const buf = (): Buf => ({ P: [], N: [], U: [], K: [], I: [] }), v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
/** 沿著點串的樹枝管子；K.x＝0 樹皮；K.y＝搖晃程度 */
function tube(b: Buf, pts: THREE.Vector3[], r0: number, r1: number, seg: number, sway0 = 0, sway1 = 0, rough = 0, r = Math.random) {
  const n = pts.length, base = b.P.length / 3, up = v3(), s = v3(), t = v3(), len = [0]; for (let i = 1; i < n; i++) len.push(len[i - 1] + pts[i].distanceTo(pts[i - 1])); let px = v3(1, 0, 0)
  for (let i = 0; i < n; i++) { t.copy(pts[Math.min(n - 1, i + 1)]).sub(pts[Math.max(0, i - 1)]).normalize(); s.copy(px).addScaledVector(t, -px.dot(t)).normalize(); px = s.clone(); up.crossVectors(t, s); const f = i / (n - 1), R = r0 + (r1 - r0) * Math.pow(f, 0.8); for (let k = 0; k <= seg; k++) { const a = (k / seg) * TAU, c = Math.cos(a), q = Math.sin(a), nx = s.x * c + up.x * q, ny = s.y * c + up.y * q, nz = s.z * c + up.z * q, w = k === seg ? 0 : (r() - 0.5) * rough * R; if (k === seg) { const o = base + i * (seg + 1); b.P.push(b.P[o * 3], b.P[o * 3 + 1], b.P[o * 3 + 2]) } else b.P.push(pts[i].x + nx * (R + w), pts[i].y + ny * (R + w), pts[i].z + nz * (R + w)); b.N.push(nx, ny, nz); b.U.push((k / seg) * Math.max(1, Math.round(r0 * 6)), len[i] * 0.9); b.K.push(0, sway0 + (sway1 - sway0) * f) } }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < seg; k++) { const a = base + i * (seg + 1) + k, c = a + seg + 1; b.I.push(a, a + 1, c, c, a + 1, c + 1) }
}
/** 一張枝葉：貼圖是 2×2 四種 */
function card(b: Buf, c: THREE.Vector3, ax: THREE.Vector3, ay: THREE.Vector3, n: THREE.Vector3, which: number, sway: number) {
  const o = b.P.length / 3, u = (which & 1) * 0.5, v = (which >> 1) * 0.5; for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { b.P.push(c.x + ax.x * x + ay.x * y, c.y + ax.y * x + ay.y * y, c.z + ax.z * x + ay.z * y); const m = n.clone().addScaledVector(ax, x * 0.35).addScaledVector(ay, y * 0.35).normalize(); b.N.push(m.x, m.y, m.z); b.U.push(u + 0.006 + (x + 1) * 0.247, v + 0.006 + (y + 1) * 0.247); b.K.push(1, sway) } b.I.push(o, o + 1, o + 2, o + 2, o + 1, o + 3)
}
function clump(b: Buf, c: THREE.Vector3, sz: number, n: number, ctr: THREE.Vector3, r: () => number, flat: number) {
  for (let i = 0; i < n; i++) { const yaw = r() * TAU, tilt = i % 3 === 2 ? 0.25 + r() * 0.3 : 0.85 + r() * 0.5, ax = v3(Math.cos(yaw), 0, Math.sin(yaw)), ay = v3(-Math.sin(yaw) * Math.cos(tilt), Math.sin(tilt), Math.cos(yaw) * Math.cos(tilt)), p = c.clone().add(v3((r() - 0.5) * sz * 1.1, (r() - 0.5) * sz * flat, (r() - 0.5) * sz * 1.1)), nn = p.clone().sub(ctr); nn.y = Math.abs(nn.y) * 1.5 + 1.2; nn.normalize(); const s = sz * (0.75 + r() * 0.5); card(b, p, ax.multiplyScalar(s), ay.multiplyScalar(s * (flat<.3?.52:.9)), nn, (r() * 4) | 0, 1) }
}
const curve = (a: THREE.Vector3, d: THREE.Vector3, len: number, bendUp: number, n: number, r: () => number, wob = 0.12) => { const o = [a.clone()], p = a.clone(), q = d.clone().normalize(); for (let i = 1; i <= n; i++) { q.add(v3((r() - 0.5) * wob, bendUp / n + (r() - 0.5) * wob * 0.6, (r() - 0.5) * wob)).normalize(); p.addScaledVector(q, len / n); o.push(p.clone()) } return o }
/** 傘形金合歡。detail 0 近、1 中、2 遠；dead＝枯樹 */
function acacia(v: number, detail: number, dead = false) {
  const r = rng(500 + v * 17), b = buf(), H = [2.3, 1.7, 2.9][v], R = [4.6, 4.1, 4.4][v], top = [5.9, 5.0, 6.8][v], sg = detail === 0 ? 8 : detail === 1 ? 5 : 3, lean = v3((r() - 0.5) * 0.3, 1, (r() - 0.5) * 0.3), tr = curve(v3(0, -0.35, 0), lean, H + 0.35, 0.05, detail ? 2 : 5, r, 0.16), rr = rng(9 + v), fine = rng(138 + v)
  tube(b, tr, 0.33, 0.19, sg, 0, 0.02, detail ? 0 : 0.22, rr); if (detail === 0) for (let k = 0; k < 5; k++) { const a = r() * TAU; tube(b, [v3(Math.cos(a) * 0.12, 0.5, Math.sin(a) * 0.12), v3(Math.cos(a) * 0.36, 0.08, Math.sin(a) * 0.36), v3(Math.cos(a) * 0.75, -0.16, Math.sin(a) * 0.75)], 0.17, 0.05, 5, 0, 0, 0.1, rr) }
  const fork = tr[tr.length - 1].clone().lerp(tr[tr.length - 2], detail ? 0.16 : 0.75), ctr = v3(0, top - 1.6, 0), L = 4 + (v === 2 ? 1 : 0), tips: THREE.Vector3[] = []
  for (let i = 0; i < L; i++) { const a = (i / L) * TAU + r() * 0.7, out = R * (0.42 + r() * 0.2), d = v3(Math.cos(a) * 0.95, 1.15 + r() * 0.35, Math.sin(a) * 0.95), l = Math.hypot(out, top - H - 0.9), m = curve(fork, d, l + 0.25, -0.18, detail ? 2 : 4, r, 0.22); tube(b, m, 0.185, 0.075, detail === 2 ? 3 : detail ? 4 : 6, 0.02, 0.25, detail ? 0 : 0.15, rr)
    const e = m[m.length - 1], nb = 3; for (let j = 0; j < nb; j++) { const a2 = a + (j - 1) * 0.75 + (r() - 0.5) * 0.4, q = curve(e, v3(Math.cos(a2), 0.42 + r() * 0.3, Math.sin(a2)), R * (0.36 + r() * 0.20), 0.05, detail ? 1 : 3, r, 0.25);
      if(!dead){
        // Shape the twigs before emitting their vertices so the upper leaf fans stay attached.
        const end=q[q.length-1],rise=top-.28+.17*Math.sin(end.x*1.7+end.z)-.2*Math.hypot(end.x,end.z)/R-end.y
        for(let k=1;k<q.length;k++)q[k].y+=rise*k/(q.length-1)
      }
      if (detail < 2 || dead) tube(b, q, 0.07, 0.02, detail ? 3 : 4, 0.25, 0.6, 0, rr); tips.push(q[q.length - 1], q[Math.floor(q.length / 2)]); if (detail === 0) for (let k = 0; k < 2; k++) tube(b, curve(q[2], v3(fine() - 0.5, 0.2 + fine() * 0.5, fine() - 0.5), 0.7 + fine() * 0.6, 0.1, 2, fine, 0.5), 0.025, 0.006, 3, 0.5, 0.8, 0, rr) } }
  if(!dead){
    const r2=rng(70+v),size=[.72,1.04,1.49][detail]
    // Keep gaps between the branch fans. Inner forks sit below the sunlit table.
    for(let i=0;i<tips.length;i++){
      const t=tips[i],inner=i%2
      if(inner&&i%6===3)continue
      if(inner)t.y=Math.min(top-.72,t.y+.13)
      clump(b,t,size*(inner?.81:1),[6,3,1][detail],ctr,r2,.24)
    }
    for(let i=0;i<[12,8,5][detail];i++){
      const a=r2()*TAU,d=Math.sqrt(r2())*R*.74
      clump(b,v3(Math.cos(a)*d,top+.11+.13*Math.cos(3*a),Math.sin(a)*d),size,[5,3,1][detail],ctr,r2,.19)
    }
  }
  return geo(b)
}
/** 第六關的大樹：脹起的貯水樹幹、根脊、分岔粗枝。 */
function baobab(){
  const b=buf(),r=rng(124),ctr=v3(0,5,0)
  const stem=[v3(0,-.3,0),v3(0,.32,0),v3(.08,1.4,.06),v3(.06,2.9,.09),v3(-.07,3.65,.15),v3(0,4,.08)]
  tube(b,stem,.71,.4,20,0,0,.16,r)
  for(let i=0;i<12;i++){
    const a=i*2.4,x=Math.sin(a),z=Math.cos(a)
    tube(b,[v3(x*.94,-.14,z*.94),v3(x*.58,.32,z*.58),v3(x*.49,1.3,z*.49),v3(x*.32,2.9,z*.32)],.215,.055,5,0,0,.26,r)
  }
  for(let i=0;i<7;i++){
    const a=i*2.4,x=Math.sin(a),z=Math.cos(a)
    const arm=curve(stem[4],v3(x,.68+r(),z),2.5+r(),.38,4,r,.46)
    tube(b,arm,.27,.095,6,.01,.12,.17,r)
    for(let j=-1;j<=1;j++){
      const twig=curve(arm[4],v3(x+z*j,.6+r(),z-x*j),.95+r()*.7,.5,3,r,.54)
      tube(b,twig,.10,.014,4,.12,.62,.16,r)
      clump(b,twig[3],.68,7,ctr,r,.68)
    }
  }
  return geo(b)
}
function bush(v: number, detail: number) { const r = rng(900 + v), b = buf(), c = v3(0, 0.3, 0); if (!detail) for (let i = 0; i < 6; i++) { const a = r() * TAU; tube(b, curve(v3(0, -0.1, 0), v3(Math.cos(a) * 0.8, 1, Math.sin(a) * 0.8), 0.9 + r() * 0.5, 0, 2, r, 0.4), 0.03, 0.008, 3, 0, 0.6) } const n = detail ? 5 : 13; for (let i = 0; i < n; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 0.8; clump(b, v3(Math.cos(a) * d, 0.35 + (1 - d) * 0.75 * r() + 0.15, Math.sin(a) * d), detail ? 0.6 : 0.42, detail ? 2 : 4, c, r, 0.7) } return geo(b) }
/** 石頭與白蟻丘：揉過的球；K.x＝2 用泥土色 */
function lump(v: number, mound: boolean) {
  const r = rng(300 + v), g = new THREE.IcosahedronGeometry(1, mound ? 4 : 2), p = g.attributes.position as THREE.BufferAttribute, b = buf(), id = new Map<string, number>(), pl = Array.from({ length: 11 }, () => ({ n: v3(r() - 0.5, (r() - 0.35), r() - 0.5).normalize(), d: 0.62 + r() * 0.3 })), a = v3(), sp = Array.from({ length: 5 }, () => ({ x: (r() - 0.5) * 0.75, z: (r() - 0.5) * 0.75, h: 0.9 + r() * 1.5, w: 0.20 + r() * 0.12 })); sp[0].x = sp[0].z = 0; sp[0].h = 2.9; sp[0].w = 0.34
  for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i).normalize(); const k = a.toArray().map((x) => x.toFixed(4)).join(); let j = id.get(k); if (j === undefined) { j = b.P.length / 3; id.set(k, j); const q = a.clone(); if (mound) { const yy = a.y, w = 0.85; q.set(a.x * w, 0, a.z * w); let h = 0; for (const s of sp) h = Math.max(h, s.h * Math.exp(-((q.x - s.x) ** 2 + (q.z - s.z) ** 2) / (s.w * s.w))); const n = Math.sin(a.x * 13 + v) * Math.sin(a.z * 11) * 0.06; q.y = yy > 0 ? 0.25 * yy + h * (0.9 + n * 2) : yy * 0.4; q.x += n * 0.6 } else { let m = 1; for (const s of pl) { const t = a.dot(s.n); if (t > 0) m = Math.min(m, s.d / t) } q.multiplyScalar(m * (1 + Math.sin(a.x * 9 + v) * Math.sin(a.y * 8) * Math.sin(a.z * 10) * 0.05)); q.y = q.y * 0.72 + 0.12 } b.P.push(q.x, q.y, q.z); b.N.push(0, 0, 0); b.U.push(q.x * 0.6 + q.z * 0.35, q.y * 0.6 + q.z * 0.3); b.K.push(mound ? 2 : 3, 0) } b.I.push(j) }
  const o = geo(b); o.computeVertexNormals(); return o
}
const geo = (b: Buf) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.U, 2)); g.setAttribute('aK', new THREE.Float32BufferAttribute(b.K, 2)); g.setIndex(b.I); return g }
const INST = (g: THREE.BufferGeometry, cap: number) => { const q = new THREE.InstancedBufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(g.index); q.setAttribute('aT', new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4)); q.setAttribute('aR', new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4)); q.instanceCount = 0; q.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); return q }
type Lot = { key: string; g: THREE.InstancedBufferGeometry; m: THREE.Mesh; n: number; cap: number; firstChange?:number;endChange?:number }
export class FloraView {
  scanned=false
  group = new THREE.Group(); private lots = new Map<string, Lot>(); mat: THREE.MeshLambertMaterial; private dm: THREE.MeshDepthMaterial; tris: Record<string, number> = {}
  constructor(leaf: THREE.Texture) {
    const VP = `attribute vec2 aK; attribute vec4 aT, aR; varying vec4 vK; uniform vec4 uBloom; uniform float uGreen;
      vec3 plc_( vec3 p ) { /* aR：轉向、倒下角度、倒下方向、亂數 */ float s = sin( aR.x ), c = cos( aR.x ); p *= aT.w; p = vec3( p.x * c + p.z * s, p.y, p.z * c - p.x * s ); if ( aR.y > 0.0 ) { vec2 d = vec2( sin( aR.z ), cos( aR.z ) ); float h = dot( p.xz, d ), a = sin( aR.y ), b = cos( aR.y ); float h2 = h * b + p.y * a, y2 = p.y * b - h * a; p.xz += d * ( h2 - h ); p.y = y2; } return p; }`
    const sway = `vec3 q_ = plc_( position ); q_.xz += uWind.xy * uWind.z * aK.y * ( 0.10 + 0.10 * sin( uTime * 1.3 + aT.x + q_.y * 0.7 ) ) + vec2( sin( uTime * 3.1 + q_.x * 2.0 + aT.z ), cos( uTime * 2.7 + q_.z * 2.0 ) ) * aK.y * 0.018; transformed = q_ + aT.xyz;`
    const m = this.mat = new THREE.MeshLambertMaterial({ map: leaf, side: THREE.DoubleSide, alphaTest: .45, alphaToCoverage:true }), un = maps
    fx(m, { key: 'flora', field:'flora', uniforms: un, vertPars: VP, vertNormal: 'objectNormal = normalize( plc_( normal ) );', vert: sway + ' vK = vec4( aK.x, max( uGreen, uBloom.z < 0.0 ? 0.0 : 1.0 - smoothstep( uBloom.z - uBloom.w, uBloom.z, distance( aT.xz, uBloom.xy ) ) ), aR.w, position.y );',
      fragPars: 'varying vec4 vK; uniform sampler2D tBark,tBarkN,tStone,tStoneN;',
      frag: [['#include <map_fragment>', `vec2 st=vMapUv,dx=dFdx(st),dy=dFdy(st);
          vec4 nr=vec4(.5,.5,.64,1.);
          if(vK.x>1.5){
            vec3 so=textureGrad(tStone,st,dx,dy).rgb;
            nr=textureGrad(tStoneN,st,dx,dy);
            diffuseColor.rgb=so*(vK.x>2.5?vec3(.85,.87,.92):vec3(1.27,.79,.55))*(.89+.26*vK.z);
          }
          else if ( vK.x > 0.5 ) {
            vec4 lf=textureGrad(map,st,dx,dy);
            // Same alpha-to-coverage curve, before tint, lighting and fog.
            float alpha=lf.a*1.04;
            float coverage=smoothstep(alphaTest,alphaTest+max(1e-6,fwidth(alpha)),alpha);
            if(coverage==0.)discard;
            nr.xy+=.25*(lf.rg-.17);nr.b=.51+.18*lf.g;
            float lum = dot( lf.rgb, vec3( 0.3, 0.6, 0.1 ) ); vec3 dry = mix( lf.rgb, lum * vec3( 1.28, 1.05, 0.52 ), 0.62 ) * 1.18; vec3 c = mix( dry, lf.rgb * vec3( 0.95, 1.25, 0.75 ) * 1.2, vK.y ); diffuseColor = vec4( c * ( 0.68 + 0.52 * vK.z + .12*sin(vFogW.x*2.+vFogW.z) ) * ( vK.w > 3.0 ? mix( 0.42, 0.92, smoothstep( 4.0, 6.2, vK.w ) ) : 0.7 ), coverage ); }
          else {
            vec2 uvB=st*vec2(.62,.42);
            vec3 bk=textureGrad(tBark,uvB,dx*vec2(.62,.42),dy*vec2(.62,.42)).rgb;
            nr=textureGrad(tBarkN,uvB,dx*vec2(.62,.42),dy*vec2(.62,.42));
            float rub=(1.-smoothstep(.28,.62,abs(vK.w-1.46+.22*sin(st.x*8.+vK.z*27.)+.22*nr.a)))
              *smoothstep(.34,.68,sin(st.x*6.28+vK.z*17.)+.34*nr.a);
            bk=mix(bk,vec3(.34,.192,.091)*(.78+.35*nr.a),rub*.68);
            nr.xy=mix(nr.xy,vec2(.5),rub*.65);
            diffuseColor.rgb=bk*(.79+.34*nr.a)*(.93+.17*sin(vK.w*3.+vK.z*17.));
          } diffuseColor.rgb *= mix( 1.0, 0.6, uWet * ( vK.x > 0.5 && vK.x < 1.5 ? 0.35 : 1.0 ) );
          float faceDirection = gl_FrontFacing || ( vK.x > 0.5 && vK.x < 1.5 ) ? 1.0 : -1.0; vec3 normal = normalize( vNormal ) * faceDirection; normal=normalize(normal+vec3(nr.xy-.5,0.)*.78);`],
        ['#include <emissivemap_fragment>', `vec3 Hf=normalize(uSunDir+normalize(cameraPosition-vFogW));float spec=pow(saturate(dot(normal,mat3(viewMatrix)*Hf)),mix(38.,9.,nr.b));totalEmissiveRadiance+=uFogSun*spec*(.024+.09*uWet);if ( vK.x > 0.5 && vK.x < 1.5 ) { vec3 vd = normalize( vFogW - cameraPosition ); totalEmissiveRadiance += diffuseColor.rgb * uFogSun * pow( max( dot( vd, uSunDir ), 0.0 ), 3.0 ) * 0.9; totalEmissiveRadiance+=diffuseColor.rgb*vec3(.72,.89,.29)*saturate(dot(-normal,mat3(viewMatrix)*uSunDir)); }`]] })
    const dm = this.dm = new THREE.MeshDepthMaterial({ map: leaf, alphaTest: 0.4, side: THREE.DoubleSide }); dm.onBeforeCompile = (s) => { Object.assign(s.uniforms, G, un); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec3 uWind; ' + VP).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + sway + ' vK = vec4( aK.x );'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vK;').replace('#include <map_fragment>', 'diffuseColor.a = vK.x > 0.5 && vK.x < 1.5 ? texture2D( map, vMapUv ).a : 1.0;') }; dm.customProgramCacheKey = () => 'floraDepth'
    for (let v = 0; v < 3; v++) { for (let d = 0; d < 3; d++) this.lot(`tree${v}_${d}`, acacia(v, d), [8, 16, 60][d], d === 0); for (let d = 0; d < 2; d++) this.lot(`bush${v}_${d}`, bush(v, d), [14, 70][d], d === 0); this.lot('rock' + v, lump(v, false), 24, true) }
    this.lot('baobab',baobab(),1,true)
    this.lot('mound0', lump(7, true), 16, true); this.lot('snag', acacia(1, 0, true), 4, true); this.lot('twig', this.twig(), 6, true)
    { const b = buf(), r = rng(3); tube(b, curve(v3(-1.1, 0.16, 0), v3(1, 0.05, 0.1), 2.2, 0, 4, r, 0.15), 0.19, 0.13, 7, 0, 0, 0.2, r); this.lot('log', geo(b), 6, true) }
  }
  leaf(t:THREE.Texture){ this.mat.map=this.dm.map=t }
  replace(models:Partial<Record<Model,THREE.BufferGeometry>>){
    for(const L of this.lots.values()){
      const name=L.key==='baobab'?'baobab':/^tree\d_0$/.test(L.key)?'acacia':/^rock/.test(L.key)?'boulder':L.key==='mound0'?'mound':/^bush\d_0$/.test(L.key)?'bush':null
      if(!name||!models[name])continue
      const old=L.g
      L.g=INST(models[name],L.cap);L.m.geometry=L.g;old.dispose()
      this.tris[L.key]=L.g.index!.count/3;this.fr=0
    }
  }
  private twig() { const b = buf(), r = rng(12); const m = curve(v3(-0.45, 0.03, 0), v3(1, 0.06, 0), 0.95, 0, 4, r, 0.2); tube(b, m, 0.022, 0.008, 5, 0, 0, 0, r); for (let i = 1; i < 5; i++) for (const s of [-1, 1]) { const c = m[i].clone().add(v3(0.05, 0.03, s * 0.12)); card(b, c, v3(0.16, 0.02, 0.05 * s), v3(-0.03, 0.05, 0.16), v3(0, 1, 0), (i + s + 4) % 4, 0) } return geo(b) }
  private lot(key: string, g: THREE.BufferGeometry, cap: number, shadow: boolean) { const q = INST(g, cap), m = new THREE.Mesh(q, this.mat); m.frustumCulled = false; m.matrixAutoUpdate = false; m.castShadow = shadow; m.receiveShadow = shadow; m.customDepthMaterial = this.dm; m.visible = false; m.renderOrder = shadow ? 0 : 3; this.tris[key] = g.index!.count / 3; this.lots.set(key, { key, g: q, m, n: 0, cap }); this.group.add(m) }
  private put(L: Lot, x: number, y: number, z: number, S: number, yaw: number, lean: number, dir: number, r: number) { if (L.n >= L.cap) return; const o = L.n++ * 4, a = L.g.attributes.aT.array as Float32Array, b = L.g.attributes.aR.array as Float32Array
    if(a[o]===Math.fround(x)&&a[o+1]===Math.fround(y)&&a[o+2]===Math.fround(z)&&a[o+3]===Math.fround(S)&&
        b[o]===Math.fround(yaw)&&b[o+1]===Math.fround(lean)&&b[o+2]===Math.fround(dir)&&b[o+3]===Math.fround(r))return
    L.firstChange??=o;L.endChange=o+4
    a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = S; b[o] = yaw; b[o + 1] = lean; b[o + 2] = dir; b[o + 3] = r }
  private fr = 0; /** 每格把會動的（樹枝、倒下的枯樹）放進來 */ dyn: { kind: string; x: number; y: number; z: number; S: number; yaw: number; lean: number; dir: number }[] = []
  /** 依距離與視野分配細節；每 6 格重排一次，會動的每格 */
  update(cx: number, cz: number, dx: number, dz: number, force = false) {
    if (force || this.fr++ % 6 === 0) { for (const L of this.lots.values()) if (L.key !== 'snag' && L.key !== 'twig' && L.key !== 'log') L.n = 0
      for (const f of FLORA) { if(this.scanned && (f.k==='rock'||f.k==='mound'))continue; const x = f.x - cx, z = f.z - cz, d = Math.hypot(x, z), rad = f.k === 'tree' ? 7 * f.S : 2; if (d > rad + 26 && x * dx + z * dz < d * 0.52 - rad) continue; if (d>235 || f.k === 'bush' && d > 93 || f.k === 'rock' && d > 110) continue; this.put(this.pick(f, d), f.x, f.y - 0.05, f.z, f.S, f.yaw, 0, 0, Math.abs(f.x * 0.37 + f.z * 0.71) % 1) }
      for (const L of this.lots.values()) this.flush(L) }
    if (this.dyn.length || this.had) { for (const k of ['snag', 'twig', 'log']) { const L = this.lots.get(k)!; L.n = 0; for (const p of this.dyn) if (p.kind === k && !(this.scanned&&k==='snag')) this.put(L, p.x, p.y, p.z, p.S, p.yaw, p.lean, p.dir, 0.4); this.flush(L) } this.had = this.dyn.length > 0 }
  }
  private had = false
  private pick(f: Flora, d: number) { const G_ = (k: string) => this.lots.get(k)!; if(f.x===BIG[0]&&f.z===BIG[1]&&d<160)return G_('baobab'); if (f.k === 'tree') { const L = G_(`tree${f.v}_${d < 21 ? 0 : d < 55 ? 1 : 2}`); return L.n < L.cap ? L : G_(`tree${f.v}_2`) } if (f.k === 'bush') { const L = G_(`bush${f.v}_${d < 16 ? 0 : 1}`); return L.n < L.cap ? L : G_(`bush${f.v}_1`) } return G_(f.k === 'mound' ? 'mound0' : 'rock' + f.v) }
  private flush(L: Lot) {
    L.g.instanceCount=L.n;L.m.visible=L.n>0
    if(L.firstChange===undefined||L.endChange===undefined)return
    for(const k of ['aT','aR'] as const){
      const a=L.g.attributes[k] as THREE.InstancedBufferAttribute
      a.clearUpdateRanges();a.addUpdateRange(L.firstChange,L.endChange-L.firstChange)
      a.needsUpdate=true
    }
    L.firstChange=L.endChange=undefined
  }
}
