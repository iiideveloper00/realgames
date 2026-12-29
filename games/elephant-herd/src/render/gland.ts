import * as THREE from 'three'
import { G, fx } from '../core/g'
import { H, LAND, N, HALF, WATER } from '../world/land'
import { FLORA } from '../world/trees'
/** 大地的貼圖與網格。高度、草高、裸露都從同一份格子貼圖讀，踩出路或挖井時只重傳那一塊 */
const HS = new Float32Array(N * N * 2)
export const tH = new THREE.DataTexture(HS, N, N, THREE.RGFormat, THREE.FloatType)
export const tLand = new THREE.DataTexture(LAND, N, N, THREE.RGBAFormat, THREE.UnsignedByteType); tLand.minFilter = tLand.magFilter = THREE.LinearFilter
export const U = { tH: { value: tH }, tLand: { value: tLand }, /** 身體壓在地上的暗影：xz、半徑、濃度 */ uBody: { value: Array.from({ length: 16 }, () => new THREE.Vector4(0, 0, 1, 0)) }, /** 低頻呼喚的波紋：xz、半徑、亮度 */ uRing: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, 0)) }, uHush: { value: 0 },
  /** 井：xz、半徑、水位 */ uWell: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, -99)) } }
export const LAND_GLSL = /* glsl */`
uniform highp sampler2D tH; uniform sampler2D tLand; uniform float uGreen; uniform vec4 uBloom;
vec2 hAt( vec2 p ) { vec2 q = clamp( p + ${HALF}.0, 0.0, ${N - 1}.0 - 0.01 ); ivec2 i = ivec2( q ); vec2 f = q - vec2( i ); vec2 b = texelFetch( tH, i + ivec2( 1, 0 ), 0 ).xy, c = texelFetch( tH, i + ivec2( 0, 1 ), 0 ).xy;
  if ( f.x + f.y <= 1.0 ) { vec2 a = texelFetch( tH, i, 0 ).xy; return a + ( b - a ) * f.x + ( c - a ) * f.y; } vec2 d = texelFetch( tH, i + ivec2( 1 ), 0 ).xy; return d + ( c - d ) * ( 1.0 - f.x ) + ( b - d ) * ( 1.0 - f.y ); }
vec4 landAt( vec2 p ) { return texture( tLand, ( p + ${HALF}.5 ) / ${N}.0 ); }
float h21( vec2 p ) { p = fract( p * vec2( 123.34, 345.45 ) ); p += dot( p, p + 34.345 ); return fract( p.x * p.y ); }
/** 這裡多綠：全域季節、從某處擴散的雨後新綠 */
float greenAt( vec2 p ) { float n = sin( p.x * 0.21 + sin( p.y * 0.17 ) * 2.0 ) * sin( p.y * 0.19 + sin( p.x * 0.13 ) * 2.0 ); float b = uBloom.z < 0.0 ? 0.0 : 1.0 - smoothstep( uBloom.z - uBloom.w, uBloom.z, distance( p, uBloom.xy ) + n * 4.0 ); return clamp( max( uGreen + n * 0.16 * uGreen * ( 1.0 - uGreen ) * 4.0, b ), 0.0, 1.0 ); }
vec3 grassTint( float g, float v ) { return mix( mix( vec3( 0.52, 0.355, 0.130 ), vec3( 0.66, 0.50, 0.235 ), v ), mix( vec3( 0.118, 0.168, 0.034 ), vec3( 0.250, 0.300, 0.078 ), v ), g ); }`
/** 樹冠底下比較暗：烘進高度貼圖的第二格 */
function bakeShade() {
  for (let i = 0; i < N * N; i++) { HS[i * 2] = H[i]; HS[i * 2 + 1] = 1 }
  for (const f of FLORA) { const R = f.k === 'tree' ? 4.6 * f.S : f.k === 'bush' ? 1.5 * f.S : 1.5 * f.S + 0.5, d = f.k === 'tree' ? 0.42 : 0.5, x = f.x + HALF, z = f.z + HALF; for (let j = Math.max(0, Math.floor(z - R)); j <= Math.min(N - 1, z + R); j++) for (let i = Math.max(0, Math.floor(x - R)); i <= Math.min(N - 1, x + R); i++) { const q = Math.hypot(i - x, j - z) / R; if (q < 1) { const o = (j * N + i) * 2 + 1; HS[o] *= 1 - d * (1 - q * q) } } }
}
export function initLand() { bakeShade(); tH.needsUpdate = true; tLand.needsUpdate = true }
let R: THREE.WebGLRenderer; const box = new THREE.Box2(), at = new THREE.Vector2(); void box; void at
export const setRenderer = (r: THREE.WebGLRenderer) => { R = r }
/** 只重傳改到的方塊 */
export function patchLand(x0: number, z0: number, x1: number, z1: number) {
  const i0 = Math.max(0, Math.floor(x0 + HALF) - 1), j0 = Math.max(0, Math.floor(z0 + HALF) - 1), i1 = Math.min(N - 1, Math.ceil(x1 + HALF) + 1), j1 = Math.min(N - 1, Math.ceil(z1 + HALF) + 1), w = i1 - i0 + 1, h = j1 - j0 + 1; if (w < 1 || h < 1) return
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const a = j * N + i; if (HS[a * 2] !== H[a]) { HS[a * 2] = H[a]; const l = H[a - 1] ?? 0, r = H[a + 1] ?? 0, u = H[a - N] ?? 0, d = H[a + N] ?? 0, hx = r - l, hz = d - u, q = 1 / Math.hypot(hx, 2, hz); LAND[a * 4] = Math.round((-hx * q * 0.5 + 0.5) * 255); LAND[a * 4 + 1] = Math.round((-hz * q * 0.5 + 0.5) * 255) } }
  const g = R.getContext() as WebGL2RenderingContext
  for (const [t, d, f, ty] of [[tH, HS, g.RG, g.FLOAT], [tLand, LAND, g.RGBA, g.UNSIGNED_BYTE]] as const) { const T = (R.properties.get(t) as { __webglTexture?: WebGLTexture }).__webglTexture; if (!T) { t.needsUpdate = true; continue }
    R.state.activeTexture(g.TEXTURE0); R.state.bindTexture(g.TEXTURE_2D, T); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.pixelStorei(g.UNPACK_ALIGNMENT, 4); g.pixelStorei(g.UNPACK_ROW_LENGTH, N); g.pixelStorei(g.UNPACK_SKIP_PIXELS, i0); g.pixelStorei(g.UNPACK_SKIP_ROWS, j0); g.texSubImage2D(g.TEXTURE_2D, 0, i0, j0, w, h, f, ty, d); g.pixelStorei(g.UNPACK_ROW_LENGTH, 0); g.pixelStorei(g.UNPACK_SKIP_PIXELS, 0); g.pixelStorei(g.UNPACK_SKIP_ROWS, 0) }
}
/** 巢狀網格：近 1 公尺一格，往外 2、4、8、16；跟著鏡頭每 16 公尺移一次，外圈的奇數點取兩邊平均所以沒有裂縫 */
const RINGS: [number, number, number][] = [[1, 32, 0], [2, 64, 32], [4, 128, 64], [8, 192, 128], [16, 448, 192]]
export class Terrain {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial
  constructor(col: THREE.Texture, nrm: THREE.Texture) {
    const P: number[] = [], D: number[] = [], I: number[] = []
    for (const [s, hi, lo] of RINGS) { const n = (hi * 2) / s, id = new Map<number, number>(), v = (i: number, j: number) => { const k = j * (n + 1) + i; let a = id.get(k); if (a === undefined) { a = P.length / 3; id.set(k, a); P.push(-hi + i * s, 0, -hi + j * s); const edge = (i === 0 || i === n) && j % 2 ? [0, s] : (j === 0 || j === n) && i % 2 ? [s, 0] : [0, 0]; D.push(edge[0], edge[1]) } return a }
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = -hi + (i + 0.5) * s, z = -hi + (j + 0.5) * s; if (Math.max(Math.abs(x), Math.abs(z)) < lo) continue; const a = v(i, j), b = v(i + 1, j), c = v(i, j + 1), d = v(i + 1, j + 1); I.push(a, c, b, b, c, d) } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aD', new THREE.Float32BufferAttribute(D, 2)); g.setIndex(I); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length), 3)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5)
    const m = this.mat = new THREE.MeshLambertMaterial({ color: 0xffffff })
    fx(m, { key: 'terrain', uniforms: { ...U, tCol: { value: col }, tNrm: { value: nrm }, uOrg: this.org },
      vertPars: `${LAND_GLSL} attribute vec2 aD; uniform vec2 uOrg; uniform vec4 uBody[16]; varying float vSh;`,
      vertNormal: 'objectNormal = vec3(0.0, 1.0, 0.0);',
      vert: `vec2 w = position.xz + uOrg; vec2 hh = aD.x + aD.y > 0.0 ? 0.5 * ( hAt( w + aD ) + hAt( w - aD ) ) : hAt( w ); transformed = vec3( w.x, hh.x, w.y ); vSh = hh.y;
        for ( int i = 0; i < 16; i ++ ) { vec4 b = uBody[ i ]; vec2 d = w - b.xy; float q = dot( d, d ) / ( b.z * b.z ); vSh *= 1.0 - b.w * max( 0.0, 1.0 - q ); }`,
      fragPars: `${LAND_GLSL} uniform mediump sampler2DArray tCol, tNrm; uniform vec4 uRing[4]; uniform float uHush; uniform vec4 uWell[4]; varying float vSh; vec3 gN;`,
      frag: [['#include <map_fragment>', `
        vec2 p = vFogW.xz; vec4 L = landAt( p ); float dist = length( vFogW - cameraPosition ); vec2 u1 = p / 2.9, u2 = mat2( 0.8, 0.6, -0.6, 0.8 ) * p / 9.7;
        vec3 s1 = texture( tCol, vec3( u1, 0.0 ) ).rgb, s2 = texture( tCol, vec3( u2, 0.0 ) ).rgb, t1 = texture( tCol, vec3( u1 * 1.3, 1.0 ) ).rgb, t2 = texture( tCol, vec3( u2, 1.0 ) ).rgb, m1 = texture( tCol, vec3( u1 * 0.9, 2.0 ) ).rgb;
        vec4 nS = texture( tNrm, vec3( u1, 0.0 ) ), nT = texture( tNrm, vec3( u1 * 1.3, 1.0 ) ), nM = texture( tNrm, vec3( u1 * 0.9, 2.0 ) );
        float bz = L.b * 1.7, mud = smoothstep( 1.02, 1.42, bz + ( nM.b - 0.5 ) * 0.25 ), bare = clamp( smoothstep( 0.22, 0.62, bz + ( nS.b - nT.b ) * 0.32 ), 0.0, 1.0 ), big = t2.g * 2.2;
        float gr = greenAt( p ); bare *= 1.0 - 0.62 * gr; float wl = max( ${WATER.pond} * step( 0.0, p.y ), ${WATER.river} ); wl = p.y < -60.0 ? ${WATER.river} : p.x < 0.0 ? ${WATER.pond} : -9.0; float wetB = 1.0 - smoothstep( 0.02, 0.62, vFogW.y - wl );
        for ( int i = 0; i < 4; i ++ ) if ( uWell[ i ].z > 0.0 ) { float q = distance( p, uWell[ i ].xy ) / uWell[ i ].z; wetB = max( wetB, ( 1.0 - smoothstep( 0.55, 1.5, q ) ) * 0.9 ); }
        gr = max( gr, ( 1.0 - smoothstep( 0.4, 2.4, vFogW.y - wl ) ) * 0.55 );
        vec3 soil = mix( s1, s2, 0.45 ); soil = mix( soil, vec3( dot( soil, vec3( 0.33 ) ) ) * vec3( 1.10, 0.97, 0.80 ), 0.42 ) * vec3( 0.98, 0.93, 0.86 );
        float tl = dot( mix( t1, t2, 0.4 ), vec3( 0.30, 0.55, 0.15 ) ) * 2.9; vec3 turf = grassTint( gr, clamp( tl * 0.55, 0.0, 1.0 ) ) * ( 0.38 + 0.52 * tl );
        turf = mix( turf, soil * 0.9, 0.30 * ( 1.0 - gr ) );
        vec3 c = mix( turf, soil, bare ); c = mix( c, m1 * vec3( 0.86, 0.76, 0.62 ), mud ); c *= 0.72 + 0.36 * big;
        float w_ = max( wetB, uWet * 0.75 ); c *= mix( vec3( 1.0 ), vec3( 0.42, 0.36, 0.32 ), w_ * ( 0.4 + 0.6 * max( bare, mud ) ) );
        vec2 nd = mix( mix( nT.rg, nS.rg, bare ), nM.rg, mud ) * 2.0 - 1.0; float nk = 1.0 - smoothstep( 6.0, 60.0, dist ); vec2 nl = L.rg * 2.0 - 1.0; gN = normalize( vec3( nl.x + nd.x * 0.75 * nk, sqrt( max( 0.05, 1.0 - dot( nl, nl ) ) ), nl.y + nd.y * 0.75 * nk ) );
        diffuseColor.rgb = c * vSh;`],
        ['#include <normal_fragment_maps>', 'normal = normalize( ( viewMatrix * vec4( gN, 0.0 ) ).xyz );'],
        ['#include <emissivemap_fragment>', `{ vec3 V_ = normalize( cameraPosition - vFogW ), H_ = normalize( V_ + uSunDir ); float sp = pow( max( dot( gN, H_ ), 0.0 ), 60.0 ) * w_ * ( 0.4 + bare ) * 0.35; totalEmissiveRadiance += uFogSun * sp; totalEmissiveRadiance += uFogCol * w_ * max( bare, mud ) * 0.10 * pow( 1.0 - max( dot( V_, gN ), 0.0 ), 4.0 );
          for ( int i = 0; i < 4; i ++ ) if ( uRing[ i ].w > 0.0 ) { float q = distance( p, uRing[ i ].xy ) - uRing[ i ].z; totalEmissiveRadiance += vec3( 1.0, 0.72, 0.36 ) * uRing[ i ].w * ( exp( - q * q * 9.0 ) + 0.35 * exp( - ( q + 0.9 ) * ( q + 0.9 ) * 9.0 ) ) * ( 0.65 + 0.7 * nS.b ); } }`]] })
    const M = this.mesh = new THREE.Mesh(g, m); M.frustumCulled = false; M.receiveShadow = true; M.matrixAutoUpdate = false; M.renderOrder = 2
  }
  org = { value: new THREE.Vector2() }
  update(x: number, z: number) { this.org.value.set(Math.round(x / 16) * 16, Math.round(z / 16) * 16) }
}
void G
