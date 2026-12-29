import * as THREE from 'three'
import { G, fx, rng } from '../core/g'
import { LAND_GLSL, U } from './gland'
/** 草：每片葉子是真的三角形，跟著鏡頭循環鋪滿；高度、裸露讀大地貼圖，所以踩過的地方草真的變矮。
 *  三圈：近的細而彎、遠的寬而簡單。擋在鏡頭與主角之間的草會自己壓低。 */
export const eye = { uEyeA: { value: new THREE.Vector3() }, uEyeB: { value: new THREE.Vector3() }, uPushN: { value: 0 } }
type Ring = { n: number; R: number; blades: number; seg: number; w: number; near: number; far: number; push: boolean; fwd: number }
const RINGS: Ring[] = [{ n: 2300, R: 17, blades: 10, seg: 2, w: 0.0062, near: 0, far: 8.5, push: true, fwd: 5.4 }, { n: 4300, R: 46, blades: 9, seg: 1, w: 0.017, near: 7, far: 23, push: true, fwd: 15 }, { n: 4200, R: 120, blades: 6, seg: 1, w: 0.05, near: 20, far: 60, push: false, fwd: 40 }]
export class Grass {
  group = new THREE.Group(); private cen: { value: THREE.Vector2 }[] = []; meshes: THREE.Mesh[] = []; private geo: THREE.InstancedBufferGeometry[] = []
  constructor() {
    RINGS.forEach((q, k) => {
      const r = rng(31 + k), P: number[] = [], B: number[] = [], I: number[] = []
      for (let b = 0; b < q.blades; b++) { const a = r() * 6.283, d = Math.sqrt(r()) * [0.16, 0.34, 0.95][k], da = a + (r() - 0.5) * 1.6, s0 = P.length / 3, hh = 0.4 + r() * 0.75, st = r() < 0.28 ? 1 : 0
        for (let s = 0; s <= q.seg; s++) { const t = s / q.seg, last = s === q.seg; for (const sd of last ? [0] : [-1, 1]) { P.push(sd * (1 - t * 0.55), t, st); B.push(Math.cos(a) * d, Math.sin(a) * d, da, hh) } if (s > 0) { const o = s0 + (s - 1) * 2; if (last) I.push(o, o + 1, o + 2); else I.push(o, o + 1, o + 2, o + 2, o + 1, o + 3) } } }
      const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 4)); g.setIndex(I)
      const A = new Float32Array(q.n * 4), m = Math.ceil(Math.sqrt(q.n)); for (let i = 0; i < q.n; i++) { A[i * 4] = ((i % m) + 0.1 + r() * 0.8) / m; A[i * 4 + 1] = (Math.floor(i / m) + 0.1 + r() * 0.8) / Math.ceil(q.n / m); A[i * 4 + 2] = r(); A[i * 4 + 3] = r() }
      for (let i = q.n - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; for (let c = 0; c < 4; c++) { const t = A[i * 4 + c]; A[i * 4 + c] = A[j * 4 + c]; A[j * 4 + c] = t } }
      g.setAttribute('aI', new THREE.InstancedBufferAttribute(A, 4)); g.instanceCount = q.n; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5)
      const cen = { value: new THREE.Vector2() }; this.cen.push(cen); const mt = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide })
      fx(mt, { key: 'grass' + k, uniforms: { ...U, ...eye, uCen: cen },
        vertPars: `${LAND_GLSL} attribute vec4 aB, aI; uniform vec2 uCen; uniform vec4 uPush[16]; uniform vec3 uEyeA, uEyeB; uniform int uPushN; varying vec4 vG; varying vec3 vGN; varying float vFl;`,
        vertNormal: '', vert: `
          const float R = ${q.R.toFixed(1)}; vec2 c0 = aI.xy * R; c0 += floor( ( uCen - c0 ) / R + 0.5 ) * R; float d0 = distance( c0, cameraPosition.xz );
          /* 看不到的草叢（鏡頭外、太遠、太近）整叢跳過，後面的計算都省下 */ vec3 vc = ( viewMatrix * vec4( c0.x, cameraPosition.y, c0.y, 1.0 ) ).xyz; bool on_ = -vc.z > -2.5 && abs( vc.x ) < max( 0.0, -vc.z ) / projectionMatrix[ 0 ][ 0 ] * 1.15 + 2.5 && d0 < ${q.far.toFixed(1)}${q.near > 0 ? ` && d0 > ${(q.near * 0.8).toFixed(1)}` : ''};
          vG = vec4( 0.0 ); vFl = 0.0; vGN = vec3( 0.0, 1.0, 0.0 ); vNormal = vec3( 0.0, 1.0, 0.0 ); transformed = vec3( 0.0, -500.0, 0.0 ); if ( on_ ) {
          vec4 L = landAt( c0 ); float g_ = greenAt( c0 ); L.a = max( L.a, 0.26 * g_ * smoothstep( 0.60, 0.42, L.b ) ); float gh = L.a * 1.8; float tall = smoothstep( 0.9, 1.5, gh ); vec2 p0 = c0 + aB.xy * ( 1.0 + gh * 0.5 ); vec2 hs = hAt( p0 );
          float hh = gh * ( 0.55 + 0.75 * aI.z ) * aB.w * ( 1.0 + 0.45 * g_ ); hh *= smoothstep( 0.03, 0.12, L.a ) * ${q.near > 0 ? `smoothstep( ${(q.near * 0.8).toFixed(1)}, ${(q.near * 1.25).toFixed(1)}, d0 )` : '1.0'} * ( 1.0 - smoothstep( ${(q.far * 0.75).toFixed(1)}, ${q.far.toFixed(1)}, d0 ) );
          hh *= step( 0.35 - gh, aI.w ) ;
          /* 視線：鏡頭到主角中間的草不高過那條線 */
          vec2 ab = uEyeB.xz - uEyeA.xz; float ta = clamp( dot( p0 - uEyeA.xz, ab ) / max( dot( ab, ab ), 1e-3 ), 0.0, 1.0 ), da = distance( p0, uEyeA.xz + ab * ta ), lim = max( 0.05, mix( uEyeA.y - 0.25, uEyeB.y, ta ) - hs.x ); hh = mix( min( hh, lim ), hh, smoothstep( 0.45, 1.25, da ) ); hh *= smoothstep( 0.25, 0.9, d0 );
          float t = position.y, wv = sin( dot( p0, uWind.xy ) * 0.42 - uTime * 1.7 + aI.z * 1.4 ) * 0.5 + 0.5, gst = sin( dot( p0, uWind.xy ) * 0.07 - uTime * 0.55 ) * 0.5 + 0.5; vec2 bend = uWind.xy * uWind.z * ( 0.18 + 0.75 * wv * gst ) + vec2( cos( aB.z ), sin( aB.z ) ) * ( 0.22 + 0.30 * aI.w );
          ${q.push ? `for ( int i = 0; i < uPushN; i ++ ) { vec4 b = uPush[ i ]; vec2 e = p0 - b.xz; float l = length( e ), f = 1.0 - smoothstep( b.w * 0.55, b.w, l ); if ( f > 0.0 ) { bend += e / max( l, 0.05 ) * f * 2.6; hh *= 1.0 - 0.45 * f; } }` : ''}
          float bl = length( bend ), cv = t * t; vec2 off = bend * cv * hh * 0.62; float yy = hh * t * ( 1.0 - 0.32 * cv * min( bl * bl, 2.2 ) );
          float sw = ${q.w.toFixed(3)} * ( 0.75 + 0.5 * aI.z ) * ( 1.0 + gh * 0.35 ) * ( 1.0 + position.z * tall * 1.6 * smoothstep( 0.55, 0.8, t ) ); vec2 toC = normalize( cameraPosition.xz - p0 ), sd = vec2( - toC.y, toC.x ); sd = normalize( mix( sd, vec2( - sin( aB.z ), cos( aB.z ) ), 0.45 ) );
          transformed = vec3( p0.x + off.x + sd.x * position.x * sw, hs.x + yy - 0.02, p0.y + off.y + sd.y * position.x * sw ); if ( hh < 0.02 ) transformed = vec3( 0.0, -500.0, 0.0 );
          vG = vec4( t, g_, fract( aI.z * 7.13 + aB.z ), hs.y * mix( 0.40 + 0.18 * float( ${k} ), 1.0, smoothstep( 0.0, 0.85, t ) ) ); vec2 nl = L.rg * 2.0 - 1.0; vFl = step( 0.80, aI.w ) * position.z * smoothstep( 0.72, 0.95, g_ ) * step( 0.9, t ); vGN = normalize( vec3( nl.x, 1.0, nl.y ) + vec3( bend.x, 0.0, bend.y ) * 0.35 + vec3( sd.y, 0.0, - sd.x ) * ( aI.w - 0.5 ) * 0.9 ); vNormal = normalize( ( viewMatrix * vec4( vGN, 0.0 ) ).xyz ); }`,
        fragPars: `${LAND_GLSL} varying vec4 vG; varying vec3 vGN; varying float vFl;`,
        frag: [['#include <map_fragment>', `vec3 gc = grassTint( clamp( vG.y - ( vG.z - 0.5 ) * 0.22 * step( 0.02, vG.y ), 0.0, 1.0 ), vG.z ); gc = mix( gc, gc * vec3( 1.22, 1.08, 0.86 ) + 0.03, smoothstep( 0.55, 1.0, vG.x ) * ( 1.0 - vG.y * 0.7 ) ); gc = mix( gc, mix( vec3( 0.80, 0.78, 0.66 ), vec3( 0.80, 0.52, 0.10 ), step( 0.55, vG.z ) ), smoothstep( 0.25, 0.55, vFl ) ); diffuseColor.rgb = gc * vG.w * mix( 1.0, 0.72, uWet );`],
          ['#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;'],
          ['#include <emissivemap_fragment>', `{ vec3 vd = normalize( vFogW - cameraPosition ); float b = pow( max( dot( vd, uSunDir ), 0.0 ), 4.0 ); totalEmissiveRadiance += diffuseColor.rgb * uFogSun * b * smoothstep( 0.1, 0.9, vG.x ) * 1.1; }`]] })
      const M = new THREE.Mesh(g, mt); M.frustumCulled = false; M.receiveShadow = k < 2; M.matrixAutoUpdate = false; M.renderOrder = -2; /* 先畫草，被草擋住的地面就不用算 */ this.meshes.push(M); this.geo.push(g); this.group.add(M)
    })
  }
  update(cx: number, cz: number, dx: number, dz: number) { RINGS.forEach((q, k) => this.cen[k].value.set(cx + dx * q.fwd, cz + dz * q.fwd)) }
  /** 畫質：0 全部、1 少三成、2 少一半 */
  tier(t: number) { this.k = [1, 0.7, 0.45][t] ?? 0.45; this.dens(this.near) }
  private k = 1; private near = 1
  /** 長大以後視線高，腳邊的細草可以少一點，把三角形留給象群 */
  dens(near: number) { this.near = near; RINGS.forEach((q, i) => { this.geo[i].instanceCount = Math.floor(q.n * this.k * (i ? 1 : near)) }) }
}
void G
