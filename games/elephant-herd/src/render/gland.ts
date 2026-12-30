import * as THREE from 'three'
import { G, fx } from '../core/g'
import { H, LAND, N, HALF, WATER } from '../world/land'
import { maps } from './scan'
import { skyU, SKY_GLSL } from './sky'
import { FLORA } from '../world/trees'
/** 大地的貼圖與網格。高度、草高、裸露都從同一份格子貼圖讀，踩出路或挖井時只重傳那一塊 */
const HS = new Float32Array(N * N * 2)
export const tH = new THREE.DataTexture(HS, N, N, THREE.RGFormat, THREE.FloatType)
export const tLand = new THREE.DataTexture(LAND, N, N, THREE.RGBAFormat, THREE.UnsignedByteType); tLand.minFilter = tLand.magFilter = THREE.LinearFilter
export const U = { uScanned:{value:0}, tH: { value: tH }, tLand: { value: tLand }, /** 身體壓在地上的暗影：xz、半徑、濃度 */ uBodyN:{value:0}, uBody: { value: Array.from({ length: 17 }, () => new THREE.Vector4(0, 0, 1, 0)) }, /** 低頻呼喚的波紋：xz、半徑、亮度 */ uRing: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, 0)) }, uHush: { value: 0 },
  /** 井：xz、半徑、水位 */ uWell: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, -99)) } }
const LAND_SURFACE=`uniform sampler2D tLand; uniform float uGreen; uniform vec4 uBloom;
vec4 landAt( vec2 p ) { return texture( tLand, ( p + ${HALF}.5 ) / ${N}.0 ); }
float h21( vec2 p ) { p = fract( p * vec2( 123.34, 345.45 ) ); p += dot( p, p + 34.345 ); return fract( p.x * p.y ); }
/** 這裡多綠：全域季節、從某處擴散的雨後新綠 */
float greenAt( vec2 p ) { if(uBloom.z<0. && (uGreen==0. || uGreen==1.))return uGreen; float n = sin( p.x * 0.21 + sin( p.y * 0.17 ) * 2.0 ) * sin( p.y * 0.19 + sin( p.x * 0.13 ) * 2.0 ); float b = uBloom.z < 0.0 ? 0.0 : 1.0 - smoothstep( uBloom.z - uBloom.w, uBloom.z, distance( p, uBloom.xy ) + n * 4.0 ); return clamp( max( uGreen + n * 0.16 * uGreen * ( 1.0 - uGreen ) * 4.0, b ), 0.0, 1.0 ); }`
export const LAND_GLSL = /* glsl */`
uniform highp sampler2D tH;
${LAND_SURFACE}
vec2 hAt( vec2 p ) { vec2 q = clamp( p + ${HALF}.0, 0.0, ${N - 1}.0 - 0.01 ); ivec2 i = ivec2( q ); vec2 f = q - vec2( i ); vec2 b = texelFetch( tH, i + ivec2( 1, 0 ), 0 ).xy, c = texelFetch( tH, i + ivec2( 0, 1 ), 0 ).xy;
  bool high=f.x+f.y>=1.;
  vec2 corner=texelFetch(tH,i+(high?ivec2(1):ivec2(0)),0).xy;
  if(high)f=1.-f.yx;
  return corner+(b-corner)*f.x+(c-corner)*f.y; }
`
export const GRASS_TINT=`vec3 grassTint( float g, float v ) { return mix( mix( vec3( 0.52, 0.355, 0.130 ), vec3( 0.66, 0.50, 0.235 ), v ), mix( vec3( 0.118, 0.168, 0.034 ), vec3( 0.250, 0.300, 0.078 ), v ), g ); }`
/** 樹冠底下比較暗：烘進高度貼圖的第二格 */
function bakeShade() {
  for (let i = 0; i < N * N; i++) { HS[i * 2] = H[i]; HS[i * 2 + 1] = 1 }
  for (const f of FLORA) { const R = f.k === 'tree' ? 4.6 * f.S : f.k === 'bush' ? 1.5 * f.S : 1.5 * f.S + 0.5, d = f.k === 'tree' ? 0.42 : 0.5, x = f.x + HALF, z = f.z + HALF; for (let j = Math.max(0, Math.floor(z - R)); j <= Math.min(N - 1, z + R); j++) for (let i = Math.max(0, Math.floor(x - R)); i <= Math.min(N - 1, x + R); i++) { const q = Math.hypot(i - x, j - z) / R; if (q < 1) { const o = (j * N + i) * 2 + 1; HS[o] *= 1 - d * (1 - q * q) } } }
}
const previous=LAND.slice()
export function initLand() { bakeShade();previous.set(LAND); tH.needsUpdate = true; tLand.needsUpdate = true }
let R: THREE.WebGLRenderer; const box = new THREE.Box2(), at = new THREE.Vector2(); void box; void at
export const setRenderer = (r: THREE.WebGLRenderer) => { R = r }
/** 只重傳改到的方塊 */
export function patchLand(x0: number, z0: number, x1: number, z1: number) {
  const i0 = Math.max(0, Math.floor(x0 + HALF) - 1), j0 = Math.max(0, Math.floor(z0 + HALF) - 1), i1 = Math.min(N - 1, Math.ceil(x1 + HALF) + 1), j1 = Math.min(N - 1, Math.ceil(z1 + HALF) + 1), w = i1 - i0 + 1, h = j1 - j0 + 1; if (w < 1 || h < 1) return
  // Two distant footfalls must never upload the whole rectangle between them.
  if(w*h>256 && (R.properties.get(tLand) as {__webglTexture?:unknown}).__webglTexture){
    for(let j=j0;j<=j1;j+=12)for(let i=i0;i<=i1;i+=12)
      patchLand(i-HALF+1,j-HALF+1,Math.min(i+11,i1)-HALF-1,Math.min(j+11,j1)-HALF-1)
    return
  }
  let height=false,changed=false
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
    const a=j*N+i,o=a*4
    if(previous[o+2]!==LAND[o+2]||previous[o+3]!==LAND[o+3]){
      previous[o+2]=LAND[o+2];previous[o+3]=LAND[o+3];changed=true
    }
    if(HS[a*2]!==H[a]){ height=true; HS[a * 2] = H[a]; const l = H[a - 1] ?? 0, r = H[a + 1] ?? 0, u = H[a - N] ?? 0, d = H[a + N] ?? 0, hx = r - l, hz = d - u, q = 1 / Math.hypot(hx, 2, hz); LAND[a * 4] = Math.round((-hx * q * 0.5 + 0.5) * 255); LAND[a * 4 + 1] = Math.round((-hz * q * 0.5 + 0.5) * 255) } }
  if(!height&&!changed)return
  const g = R.getContext() as WebGL2RenderingContext
  for (const [t, d, f, ty] of [[tH, HS, g.RG, g.FLOAT], [tLand, LAND, g.RGBA, g.UNSIGNED_BYTE]] as const) { if(t===tH&&!height)continue;const T = (R.properties.get(t) as { __webglTexture?: WebGLTexture }).__webglTexture; if (!T) { t.needsUpdate = true; continue }
    R.state.activeTexture(g.TEXTURE0); R.state.bindTexture(g.TEXTURE_2D, T); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.pixelStorei(g.UNPACK_ALIGNMENT, 4); g.pixelStorei(g.UNPACK_ROW_LENGTH, N); g.pixelStorei(g.UNPACK_SKIP_PIXELS, i0); g.pixelStorei(g.UNPACK_SKIP_ROWS, j0); g.texSubImage2D(g.TEXTURE_2D, 0, i0, j0, w, h, f, ty, d); g.pixelStorei(g.UNPACK_ROW_LENGTH, 0); g.pixelStorei(g.UNPACK_SKIP_PIXELS, 0); g.pixelStorei(g.UNPACK_SKIP_ROWS, 0) }
}
/** 巢狀網格：近 1 公尺一格，往外 2、4、8、16；跟著鏡頭每 16 公尺移一次，外圈的奇數點取兩邊平均所以沒有裂縫 */
const RINGS: [number, number, number][] = [[1, 32, 0], [2, 64, 32], [4, 128, 64], [8, 192, 128], [16, 448, 192]]
export class Terrain {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial
  constructor() {
    const P: number[] = [], D: number[] = [], I: number[] = []
    for (const [s, hi, lo] of RINGS) { const n = (hi * 2) / s, id = new Map<number, number>(), v = (i: number, j: number) => { const k = j * (n + 1) + i; let a = id.get(k); if (a === undefined) { a = P.length / 3; id.set(k, a); P.push(-hi + i * s, 0, -hi + j * s); const edge = (i === 0 || i === n) && j % 2 ? [0, s] : (j === 0 || j === n) && i % 2 ? [s, 0] : [0, 0]; D.push(edge[0], edge[1]) } return a }
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = -hi + (i + 0.5) * s, z = -hi + (j + 0.5) * s; if (Math.max(Math.abs(x), Math.abs(z)) < lo) continue; const a = v(i, j), b = v(i + 1, j), c = v(i, j + 1), d = v(i + 1, j + 1); I.push(a, c, b, b, c, d) } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aD', new THREE.Float32BufferAttribute(D, 2)); g.setIndex(I); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length), 3)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5)
    const m = this.mat = new THREE.MeshLambertMaterial({ color: 0xffffff })
    fx(m, { key: 'terrain', field:'ground', uniforms: { ...U, ...maps, ...skyU, uOrg: this.org },
      vertPars: `${LAND_GLSL} attribute vec2 aD; uniform vec2 uOrg; uniform vec4 uBody[17]; uniform int uBodyN; varying float vSh;`,
      vertNormal: 'objectNormal = vec3(0.0, 1.0, 0.0);',
      vert: `vec2 w = position.xz + uOrg; ivec2 cell=ivec2(w)+ivec2(256), ofs=ivec2(aD); vec2 hh=texelFetch(tH,clamp(cell+ofs,ivec2(0),ivec2(512)),0).xy; if(aD.x+aD.y>0.)hh=.5*(hh+texelFetch(tH,clamp(cell-ofs,ivec2(0),ivec2(512)),0).xy); transformed = vec3( w.x, hh.x, w.y ); vSh = hh.y;
        for ( int i = 0; i < uBodyN; i ++ ) { vec4 b = uBody[ i ]; vec2 d = w - b.xy; float q = dot( d, d ) / ( b.z * b.z ); vSh *= 1.0 - b.w * max( 0.0, 1.0 - q ); }`,
      fragPars: `${LAND_SURFACE} ${GRASS_TINT} ${SKY_GLSL} uniform mediump sampler2DArray tCol, tNrm; uniform vec4 uRing[4]; uniform float uHush,uScanned; uniform vec4 uWell[4]; varying float vSh; vec3 gN;`,
      frag: [['#include <map_fragment>', `
        vec2 p = vFogW.xz; vec4 L = landAt( p ); float dist = length( vFogW - cameraPosition ); vec2 warp=vec2(sin(p.y*.87+p.x*.17),cos(p.x*.7-p.y*.33));
        vec2 u1=(p+.19*warp)/2.9, u2=mat2(.8,.6,-.6,.8)*p/11.7;
        vec2 dx=dFdx(u1),dy=dFdy(u1);
        vec3 macro=texture(tCol,vec3(u2,0.)).rgb;
        float big=clamp(dot(macro,vec3(.68,1.4,.6)),.18,1.4);
        float bz=L.b*1.7+(big-.53)*.27;
        float gr=greenAt(p)*(1.-.32*smoothstep(.25,.7,bz));
        // A clearing with short grass is still turf. Only worn trails and banks expose mud.
        float bare=smoothstep(.34,.70,bz+.055*warp.x);
        float wl = p.y < -60.0 ? ${WATER.river} : p.x < 0.0 ? ${WATER.pond} : -9.0;
        float wetB=1.-smoothstep(.02,.72,vFogW.y-wl);
        for(int i=0;i<4;i++)if(uWell[i].z>0.){
          float q=distance(p,uWell[i].xy)/uWell[i].z;
          wetB=max(wetB,(1.-smoothstep(.74,1.19,q+.035*warp.x))*.98);
        }
        float mud=max(wetB*smoothstep(.44,.73,bz),smoothstep(1.02,1.44,bz)*(.17+.83*uWet));
        bare=max(bare,smoothstep(.0,.32,mud));
        // A single C + NR pair on uninterrupted plains. Only transition bands read a second pair.
        float layer=mud>.001?2.:1.;
        float base=layer==1.?bare:1.-mud;
        float hS=.5,hC=.5;vec3 soil=macro,cover=macro; vec4 nS=vec4(.5,.5,.8,.5),nC=nS;
        if(base>.005){
          vec4 dry=textureGrad(tCol,vec3(u1,0.),dx,dy);soil=dry.rgb;hS=dry.a;
          nS=textureGrad(tNrm,vec3(u1,0.),dx,dy);
        }
        if(base<.995){
          float sc=layer==1.?1.38:.94;
          vec4 top=textureGrad(tCol,vec3(u1*sc,layer),dx*sc,dy*sc);cover=top.rgb;hC=top.a;
          nC=textureGrad(tNrm,vec3(u1*sc,layer),dx*sc,dy*sc);
        }
        base=clamp(base+mix(nS.a-nC.a,hS-hC,uScanned)*base*(1.-base)*1.2,0.,1.);
        vec4 ns=mix(nC,nS,base);
        gr = max( gr, ( 1.0 - smoothstep( 0.4, 2.4, vFogW.y - wl ) ) * 0.55 );
        float tl=dot(cover,vec3(.92,1.66,.42));
        vec3 turf=grassTint(gr,clamp(tl*.58,0.,1.))*(.33+.58*tl);
        turf=mix(turf,cover*mix(vec3(1.12,1.02,.91),vec3(.61,1.06,.44),gr),uScanned*.78);
        vec3 c=mix(layer==1.?turf:cover*vec3(.86,.77,.68),soil*vec3(.97,.88,.78),base);
        c*=(.76+.39*big)*mix(.82+.32*ns.a,.44+.56*ns.a,uScanned);
        float w_ = max( wetB, uWet * 0.75 ); c *= mix( vec3( 1.0 ), vec3( 0.42, 0.36, 0.32 ), w_ * ( 0.4 + 0.6 * max( bare, mud ) ) );
        vec2 nd = ns.rg * 2.0 - 1.0; float nk = 1.0 - smoothstep( 6.0, 60.0, dist ); vec2 nl = L.rg * 2.0 - 1.0; gN = normalize( vec3( nl.x + nd.x * 0.75 * nk, sqrt( max( 0.05, 1.0 - dot( nl, nl ) ) ), nl.y + nd.y * 0.75 * nk ) );
        float pool=0.;
        if(uWet>.01 && dist<48.)pool=uWet*smoothstep(.24,.54,bare*.25+(1.-big)*.58+.14*warp.x+.08*warp.y-.09*ns.a)
          *(1.-smoothstep(.06,.18,length(nl)))*(1.-smoothstep(22.,48.,dist));
        if(pool>.01){
          vec2 cell=p*1.36;
          float seed=h21(floor(cell)),age=fract(uTime*1.23+seed*19.);
          vec2 r=fract(cell)-.5+.13*vec2(sin(seed*41.),cos(seed*62.));
          float radius=length(r),band=(radius-age*.34)*66.;
          float ripple=sin(band)*(1.-smoothstep(.0,6.,abs(band)))*(1.-age);
          vec2 tilt=r*(ripple*.19/max(radius,.035))+.018*nd;
          gN=normalize(mix(gN,vec3(tilt.x,1.,tilt.y),pool*.98));
          c+=vec3(.11,.12,.13)*max(0.,ripple)*pool;
          c*=1.-.5*pool;
        }
        diffuseColor.rgb = c * vSh;`],
        ['#include <emissivemap_fragment>', `{ vec3 V_ = normalize( cameraPosition - vFogW ), H_ = normalize( V_ + uSunDir ); if(w_>0.){float sp = pow( max( dot( gN, H_ ), 0.0 ), mix(150.,24.,ns.b) ) * w_ * ( 0.4 + bare ) * 0.35; totalEmissiveRadiance += uFogSun * sp; totalEmissiveRadiance += uFogCol * w_ * max( bare, mud ) * 0.10 * pow( 1.0 - max( dot( V_, gN ), 0.0 ), 4.0 );}
          if(pool>.01){
            vec3 ref=reflect(-V_,gN);ref.y=abs(ref.y);
            vec3 env=mix(uFogCol,skyCol(ref,2.),smoothstep(.02,.27,ref.y));
            totalEmissiveRadiance+=env*pool*(.21+.56*pow(1.-saturate(dot(V_,gN)),3.))*vSh;
          }
          for ( int i = 0; i < 4; i ++ ) if ( uRing[ i ].w > 0.0 ) { float q = distance( p, uRing[ i ].xy ) - uRing[ i ].z; totalEmissiveRadiance += vec3( 1.0, 0.72, 0.36 ) * uRing[ i ].w * ( exp( - q * q * 9.0 ) + 0.35 * exp( - ( q + 0.9 ) * ( q + 0.9 ) * 9.0 ) ) * ( 0.65 + 0.7 * ns.a ); } }`]] })
    const M = this.mesh = new THREE.Mesh(g, m); M.frustumCulled = false; M.receiveShadow = true; M.matrixAutoUpdate = false; M.renderOrder = 2
  }
  org = { value: new THREE.Vector2() }
  update(x: number, z: number) { this.org.value.set(Math.round(x / 16) * 16, Math.round(z / 16) * 16) }
}
void G
