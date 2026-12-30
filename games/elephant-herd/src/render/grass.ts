import * as THREE from 'three'
import { AMB6, G, fx, rng } from '../core/g'
import { LAND_GLSL, GRASS_TINT, U } from './gland'
/** 草：每片葉子是真的三角形，跟著鏡頭循環鋪滿；高度、裸露讀大地貼圖，所以踩過的地方草真的變矮。
 *  三圈：近的細而彎、遠的寬而簡單。擋在鏡頭與主角之間的草會自己壓低。 */
export const eye = { uEyeA: { value: new THREE.Vector3() }, uEyeB: { value: new THREE.Vector3() }, uPushN: { value: 0 } }
type Ring = { n: number; R: number; blades: number; seg: number; w: number; near: number; far: number; push: boolean; fwd: number }
const RINGS: Ring[] = [{ n: 2180, R: 17, blades: 9, seg: 2, w: 0.0055, near: 0, far: 8.5, push: true, fwd: 5.4 }, { n: 3480, R: 46, blades: 7, seg: 1, w: 0.012, near: 7, far: 23, push: true, fwd: 15 }, { n: 2520, R: 120, blades: 4, seg: 1, w: 0.046, near: 20, far: 60, push: false, fwd: 40 }]
// 草叢會在邊長 R 的方格裡循環。只要 d0 < R/2，著色器選中的必是離鏡頭最近的那一份。
// 保留邊縫和視野邊界的餘量，最後仍由原本的頂點測試決定。鏡頭小幅移動不需重傳。
class Candidates {
  push = { value: G.uPush.value.slice() }
  pushN = { value: 0 }
  private x = 0; private z = 0; private rx = 0; private rz = 0; private fx = 0; private fz = 0
  private span = 0; private count = -1
  private heads = new Int16Array(12)
  private next: Int16Array
  ids: THREE.InstancedBufferAttribute
  constructor(private q: Ring, private seeds: Float32Array) {
    this.next = new Int16Array(q.n)
    this.ids = new THREE.InstancedBufferAttribute(new Uint16Array(q.n), 1).setUsage(THREE.DynamicDrawUsage)
  }
  update(cam: THREE.PerspectiveCamera, count: number, geo: THREE.InstancedBufferGeometry) {
    const { R, far, near } = this.q, { x, z } = cam.position, m = cam.matrixWorldInverse.elements
    // 葉根偏移至多 0.34 × (1 + 1.8 / 2) 公尺。只讓碰得到這圈草的象參與推草，順序不變。
    if (this.q.push) {
      let n = 0
      for (let i = 0; i < eye.uPushN.value; i++) {
        const b = G.uPush.value[i], reach = b.w + 0.66, d2 = (b.x - x) ** 2 + (b.z - z) ** 2
        if (d2 <= (far + reach) ** 2 && d2 >= Math.max(0, near * 0.8 - reach) ** 2) this.push.value[n++] = b
      }
      this.pushN.value = n
    }
    const rx = m[0], rz = m[8], fx = -m[2], fz = -m[10], span = 1.15 / cam.projectionMatrix.elements[0]
    // 對距離小於 far 的點，平移量 + far × 基底變化量是左右、前後投影誤差的上界。
    const pad = far * 0.07
    if (count === this.count && span === this.span && Math.hypot(x - this.x, z - this.z) +
      far * Math.max(Math.hypot(rx - this.rx, rz - this.rz), Math.hypot(fx - this.fx, fz - this.fz)) < pad) return
    this.x = x; this.z = z; this.rx = rx; this.rz = rz; this.fx = fx; this.fz = fz; this.span = span; this.count = count
    const margin = pad + 0.01, seam = far - margin, outer = (far + margin) ** 2, inner = Math.max(0, near * 0.8 - margin) ** 2
    const ids = this.ids, a = this.seeds, heads = this.heads, next = this.next
    // 草是不透明的。由近到遠送出，讓前面的葉子先寫深度，減少被擋住的像素著色。
    // 同一距離區間保持舊順序，三圈仍各畫一次。
    heads.fill(-1)
    for (let i = count - 1; i >= 0; i--) {
      let u = a[4 * i] * R - x, v = a[4 * i + 1] * R - z
      u -= R * Math.round(u / R); v -= R * Math.round(v / R)
      const d2 = u * u + v * v
      if (d2 > outer || d2 < inner) continue
      if (Math.abs(u) < seam && Math.abs(v) < seam) {
        const front = u * fx + v * fz + margin
        if (front < -2.5 || Math.abs(u * rx + v * rz) > Math.max(0, front) * span + 2.5 + margin) continue
      }
      const bin = Math.min(heads.length - 1, Math.floor(Math.sqrt(d2) * heads.length / far))
      next[i] = heads[bin]; heads[bin] = i
    }
    let n = 0
    for (let b = 0; b < heads.length; b++) for (let i = heads[b]; i >= 0; i = next[i]) ids.array[n++] = i
    geo.instanceCount = n
    ids.clearUpdateRanges()
    if (n) { ids.addUpdateRange(0, n); ids.needsUpdate = true }
  }
}
export class Grass {
  scanned=false
  private candidates: Candidates[] = []
  group = new THREE.Group(); private cen: { value: THREE.Vector2 }[] = []; meshes: THREE.Mesh[] = []; private geo: THREE.InstancedBufferGeometry[] = []
  constructor() {
    RINGS.forEach((q, k) => {
      const r = rng(31 + k), P: number[] = [], B: number[] = [], I: number[] = []
      for (let b = 0; b < q.blades; b++) { const a = r() * 6.283, d = Math.sqrt(r()) * [0.16, 0.34, 0.95][k], da = a + (r() - 0.5) * 1.6, s0 = P.length / 3, hh = 0.4 + r() * 0.75, st = r() < 0.28 ? 1 : 0
        for (let s = 0; s <= q.seg; s++) { const t = s / q.seg, last = s === q.seg; for (const sd of last ? [0] : [-1, 1]) { P.push(sd * (1 - t * 0.86), t, st); B.push(Math.cos(a) * d, Math.sin(a) * d, da, hh) } if (s > 0) { const o = s0 + (s - 1) * 2; if (last) I.push(o, o + 1, o + 2); else I.push(o, o + 1, o + 2, o + 2, o + 1, o + 3) } } }
      // A slim panicle on one stem per near clump, bent by the same wind.
      if(k===0){
        const n=P.length/3
        for(const [width,t] of [[0,.78],[-1.8,.88],[1.8,.90],[0,1.035]]){
          P.push(width,t,2); B.push(B[0],B[1],B[2],B[3])
        }
        I.push(n,n+1,n+2,n+1,n+3,n+2)
      }
      const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 4)); g.setIndex(I)
      // The blade heading is fixed for the life of the mesh.
      const heading=new Float32Array(B.length/2)
      for(let j=0;j<B.length;j+=4){
        const angle=Math.fround(B[j+2])
        heading[j/2]=Math.cos(angle);heading[j/2+1]=Math.sin(angle)
      }
      g.setAttribute('aHeading',new THREE.BufferAttribute(heading,2))
      const rows = Math.ceil(q.n / 128), A = new Float32Array(128 * rows * 4), m = Math.ceil(Math.sqrt(q.n)); for (let i = 0; i < q.n; i++) { A[i * 4] = ((i % m) + 0.1 + r() * 0.8) / m; A[i * 4 + 1] = (Math.floor(i / m) + 0.1 + r() * 0.8) / Math.ceil(q.n / m); A[i * 4 + 2] = r(); A[i * 4 + 3] = r() }
      for (let i = q.n - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; for (let c = 0; c < 4; c++) { const t = A[i * 4 + c]; A[i * 4 + c] = A[j * 4 + c]; A[j * 4 + c] = t } }
      // 四個亂數維持原始 float32 精度和排列，只傳篩過的 16 位元編號。
      const seeds = new THREE.DataTexture(A, 128, rows, THREE.RGBAFormat, THREE.FloatType)
      seeds.needsUpdate = true
      const list = new Candidates(q, A); this.candidates.push(list)
      g.setAttribute('aSeed', list.ids); g.instanceCount = 0; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5)
      const cen = { value: new THREE.Vector2() }; this.cen.push(cen); const mt = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide })
      // Each blade shares one root, heading and seed. Only the tip, flower
      // and shade gradients need interpolation. Hoist tint on large near blades.
      const tint='grassTint(clamp(vG.y-(vG.z-.5)*.22*step(.02,vG.y),0.,1.),vG.z)'
      const vary=`flat varying vec4 vLight; flat varying vec3 vGN; varying vec4 vG; varying float vFl; ${k===0?'flat varying vec3 vTint;':''}`
      fx(mt, { key: 'grass' + k, field:'grass',noShadow:k!==0, uniforms: { ...U, ...eye, uCen: cen, tSeeds: { value: seeds }, uPush: list.push, uPushN: list.pushN },
        vertPars: `${LAND_GLSL} ${AMB6} ${vary} ${k===0?GRASS_TINT:''} uniform vec3 uSunDir; attribute vec4 aB; attribute vec2 aHeading; attribute float aSeed; uniform highp sampler2D tSeeds; uniform vec2 uCen; uniform vec4 uPush[17]; uniform vec3 uEyeA, uEyeB; uniform int uPushN;`,
        vertNormal: '', vert: `
          int seedId = int( aSeed ); vec4 aI = texelFetch( tSeeds, ivec2( seedId % 128, seedId / 128 ), 0 );
          const float R = ${q.R.toFixed(1)}; vec2 c0 = aI.xy * R; c0 += floor( ( uCen - c0 ) / R + 0.5 ) * R; float d0 = distance( c0, cameraPosition.xz );
          /* 看不到的草叢（鏡頭外、太遠、太近）整叢跳過，後面的計算都省下 */ vec3 vc = ( viewMatrix * vec4( c0.x, cameraPosition.y, c0.y, 1.0 ) ).xyz; bool on_ = -vc.z > -2.5 && abs( vc.x ) < max( 0.0, -vc.z ) / projectionMatrix[ 0 ][ 0 ] * 1.15 + 2.5 && d0 < ${q.far.toFixed(1)}${q.near > 0 ? ` && d0 > ${(q.near * 0.8).toFixed(1)}` : ''};
          vLight=vec4(0.); vG = vec4( 0.0 ); vFl = 0.0; vGN = vec3( 0.0, 1.0, 0.0 ); vNormal = vec3( 0.0, 1.0, 0.0 ); transformed = vec3( 0.0, -500.0, 0.0 ); if ( on_ ) {
          vec4 L = landAt( c0 ); float g_ = greenAt( c0 ); L.a = max( L.a, 0.26 * g_ * (1.0-smoothstep(.42,.60,L.b)) ); float gh = L.a * 1.8;
          float hh = gh * ( 0.55 + 0.75 * aI.z ) * aB.w * ( 1.0 + 0.45 * g_ ); hh *= smoothstep( 0.03, 0.12, L.a ) * ${q.near > 0 ? `smoothstep( ${(q.near * 0.8).toFixed(1)}, ${(q.near * 1.25).toFixed(1)}, d0 )` : '1.0'} * ( 1.0 - smoothstep( ${(q.far * 0.75).toFixed(1)}, ${q.far.toFixed(1)}, d0 ) );
          hh *= step( 0.35 - gh, aI.w );
          /* 視線和踩踏只會壓低葉片，已經過矮的不用再取樣地形、算風和推力 */
          if ( hh >= 0.0199 ) {
          float tall = smoothstep( 0.9, 1.5, gh ); vec2 p0 = c0 + aB.xy * ( 1.0 + gh * 0.5 ); vec2 hs = ${k===2?'texelFetch(tH,clamp(ivec2(p0+256.5),ivec2(0),ivec2(512)),0).rg':'hAt(p0)'};
          /* 視線：鏡頭到主角中間的草不高過那條線 */
          vec2 ab = uEyeB.xz - uEyeA.xz; float ta = clamp( dot( p0 - uEyeA.xz, ab ) / max( dot( ab, ab ), 1e-3 ), 0.0, 1.0 ), da = distance( p0, uEyeA.xz + ab * ta ), lim = max( 0.05, mix( uEyeA.y - 0.25, uEyeB.y, ta ) - hs.x ); hh = mix( min( hh, lim ), hh, smoothstep( 0.45, 1.25, da ) ); hh *= smoothstep( 0.25, 0.9, d0 );
          float t = position.y, wv = sin( dot( p0, uWind.xy ) * 0.42 - uTime * 1.7 + aI.z * 1.4 ) * 0.5 + 0.5, gst = sin( dot( p0, uWind.xy ) * 0.07 - uTime * 0.55 ) * 0.5 + 0.5; vec2 bend = uWind.xy * uWind.z * ( 0.18 + 0.75 * wv * gst ) + aHeading * ( 0.22 + 0.30 * aI.w );
          ${q.push ? `for ( int i = 0; i < uPushN; i ++ ) { vec4 b = uPush[ i ]; vec2 e = p0 - b.xz; float l2=dot(e,e); if(l2<b.w*b.w){ float f=1.-smoothstep(.26*b.w*b.w,b.w*b.w,l2); bend+=e*inversesqrt(max(l2,.0025))*f*2.6; hh *= 1.0 - 0.45 * f; } }` : ''}
          float cv = t * t; vec2 off = bend * cv * hh * 0.62; float yy = hh * t * ( 1.0 - 0.32 * cv * min( dot(bend,bend), 2.2 ) );
          float sw = ${q.w.toFixed(3)} * ( 0.75 + 0.5 * aI.z ) * ( 1.0 + gh * 0.35 ) * (1.0+.12*tall); vec2 toC = normalize( cameraPosition.xz - p0 ), sd = vec2( - toC.y, toC.x ); sd = normalize( mix( sd, vec2(-aHeading.y,aHeading.x), 0.45 ) );
          transformed = vec3( p0.x + off.x + sd.x * position.x * sw, hs.x + yy - 0.02, p0.y + off.y + sd.y * position.x * sw ); if ( hh < 0.02 ) transformed = vec3( 0.0, -500.0, 0.0 );
          vG = vec4( t, g_, fract( aI.z * 7.13 + aB.z ), hs.y * mix( 0.40 + 0.18 * float( ${k} ), 1.0, smoothstep( 0.0, 0.85, t ) ) ); vec2 nl = L.rg * 2.0 - 1.0; vFl = position.z>1.5 ? .43+.23*sin(89.*t) : step( 0.80, aI.w ) * position.z * smoothstep( 0.72, 0.95, g_ ) * step( 0.9, t ); vGN = normalize( vec3( nl.x, 1.0, nl.y ) + vec3( bend.x, 0.0, bend.y ) * 0.35 + vec3( sd.y, 0.0, - sd.x ) * ( aI.w - 0.5 ) * 0.9 ); vLight=vec4(amb6(vGN),saturate(dot(vGN,uSunDir)));
          } }
          ${k===0?'vTint='+tint+';':''}`,
        fragPars: `${k===0?'':GRASS_TINT} ${vary}`,
        frag: [['#include <map_fragment>', `vec3 gc = ${k===0?'vTint':tint}; gc = mix( gc, gc * vec3( 1.22, 1.08, 0.86 ) + 0.03, smoothstep( 0.55, 1.0, vG.x ) * ( 1.0 - vG.y * 0.7 ) ); gc = mix( gc, mix( vec3( 0.80, 0.78, 0.66 ), vec3( 0.80, 0.52, 0.10 ), step( 0.55, vG.z ) ), smoothstep( 0.25, 0.55, vFl ) ); diffuseColor.rgb = gc * vG.w * mix( 1.0, 0.72, uWet );`],
          ['#include <emissivemap_fragment>', `{ vec3 vd = normalize( vFogW - cameraPosition ); float b = pow( max( dot( vd, uSunDir ), 0.0 ), 4.0 ); float rough=mix(.76,.38,uWet)*(.86+.14*vG.z); totalEmissiveRadiance+=uFogSun*pow(saturate(dot(vGN,normalize(uSunDir-vd))),mix(36.,9.,rough))*.045*vG.x; totalEmissiveRadiance += diffuseColor.rgb * uFogSun * b * smoothstep( 0.1, 0.9, vG.x ) * 1.1; }`]] })
      const M = new THREE.Mesh(g, mt); M.frustumCulled = false; M.receiveShadow = k === 0; M.matrixAutoUpdate = false; M.renderOrder = -2 + k; /* 先畫草，被草擋住的地面就不用算 */ this.meshes.push(M); this.geo.push(g); this.group.add(M)
    })
  }
  update(cam: THREE.PerspectiveCamera, cx: number, cz: number, dx: number, dz: number, near: number) {
    for (let k = 0; k < RINGS.length; k++) {
      const density=this.scanned && k===0 ? .16 : 1
      const q = RINGS[k]
      this.cen[k].value.set(cx + dx * q.fwd, cz + dz * q.fwd)
      this.candidates[k].update(cam, Math.floor(q.n * density * this.k * (k ? 1 : near)), this.geo[k])
    }
  }
  /** 畫質：0 全部、1 少三成、2 少一半 */
  tier(t: number) { this.k = [1, 0.7, 0.45][t] ?? 0.45 }
  private k = 1
}
