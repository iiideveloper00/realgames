const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./esm-CXyHzHTn.js","./dist-B1y5177v.js","./preload-helper-Tajvzt7p.js","./dist-D8rrw2Yi.js"])))=>i.map(i=>d[i]);
import{$ as f,$r as D,$t as te,A as N,An as i,Ar as a,At as o,B as s,Bn as c,Br as l,Bt as u,Cn as d,Cr as e,Ct as p,D as m,Dn as h,Dr as g,Dt as _,E as v,En as y,Er as b,Et as x,F as S,Fn as C,Fr as w,Ft as T,G as E,Gn as t,Gr as O,Gt as k,H as A,Hn as ee,Hr as n,Ht as ne,I as re,In as ie,Ir as j,It as ae,J as M,Jn as oe,Jr as r,Jt as se,K as ce,Kn as P,Kr as le,Kt as ue,L as de,Ln as fe,Lr as pe,Lt as me,M as he,Mn as ge,Mr as _e,Mt as et,N as tt,Nn as nt,Nr as rt,O as F,On as it,Or as at,P as ot,Pn as st,Pr as ct,Pt as lt,Q as ut,Qr as dt,Qt as I,R as ft,Rn as pt,Rr as L,Rt as R,S as mt,Sn as z,Sr as B,St as ht,T as V,Tn as gt,Tr as _t,Tt as en,U as tn,Un as nn,Ur as rn,Ut as an,V as on,Vn as sn,Vr as cn,Vt as ln,W as un,Wn as dn,Wr as fn,Wt as pn,X as mn,Xr as hn,Xt as gn,Y as _n,Yr as er,Yt as tr,Z as nr,Zr as rr,Zt as ir,_i as ar,_n as or,_t as H,a as sr,ai as cr,an as _a,ar as ur,at as dr,b as fr,bn as pr,br as mr,bt as hr,ci,cn as _r,ct as ei,d as ti,di as ni,dn as ri,dr as ii,dt as ai,ei as so,en as ns,et as U,f as to,fi,fn as ls,fr as di,ft as ha,g as lo,gi,gn as ea,gr,gt as W,h as _i,hi,hn as ta,hr as na,ht as ra,i as ia,ii as aa,in as oa,it as sa,j as G,jn as ca,jr as la,jt as ua,k as da,kn as fa,kr as pa,kt as ma,li,ln as ga,lr,lt as eo,mi,mn as no,mt as ro,n as io,ni as K,nn as ao,nt as oo,oi,ot as co,pi,pr as uo,pt as fo,q as po,qn as mo,qr as q,qt as ho,r as go,ri as _o,rn as J,rt as es,s as ts,si,sn as rs,st as is,ti as as,tn as os,tr as ss,tt as cs,ui,un as us,ur as ds,ut as fs,vn as ps,vr as ms,vt as hs,w as gs,wn as Y,wr as _s,wt as ec,xn as tc,xt as nc,yn as rc,yr as ic,yt as ac,z as oc,zn as sc,zt as cc}from"./daily-CBWbVl_Q.js";import{a as lc,d as uc,l as dc,n as X,o as fc,r as pc,s as mc}from"./save-DKDa93Cl.js";import{C as hc,S as gc,_ as _c,a as el,b as tl,c as nl,d as rl,f as il,g as al,h as ol,i as Z,l as sl,m as cl,n as ll,o as ul,p as dl,s as fl,t as pl,u as ml,v as hl,w as gl,x as _l,y as eu}from"./den-T4jBUQTw.js";import{t as tu}from"./preload-helper-Tajvzt7p.js";function nu(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ru(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
const float ALPHA_HASH_SCALE = 0.05;
float hash2D( vec2 value ) {
return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
}
float hash3D( vec3 value ) {
return hash2D( vec2( hash2D( value.xy ), value.z ) );
}
float getAlphaHashThreshold( vec3 position ) {
float maxDeriv = max(
length( dFdx( position.xyz ) ),
length( dFdy( position.xyz ) )
);
float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
vec2 pixScales = vec2(
exp2( floor( log2( pixScale ) ) ),
exp2( ceil( log2( pixScale ) ) )
);
vec2 alpha = vec2(
hash3D( floor( pixScales.x * position.xyz ) ),
hash3D( floor( pixScales.y * position.xyz ) )
);
float lerpFactor = fract( log2( pixScale ) );
float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
float a = min( lerpFactor, 1.0 - lerpFactor );
vec3 cases = vec3(
x * x / ( 2.0 * a * ( 1.0 - a ) ),
( x - 0.5 * a ) / ( 1.0 - a ),
1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
);
float threshold = ( x < ( 1.0 - a ) )
? ( ( x < a ) ? cases.x : cases.y )
: cases.z;
return clamp( threshold , 1.0e-6, 1.0 );
}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
#ifdef ALPHA_TO_COVERAGE
diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
if ( diffuseColor.a == 0.0 ) discard;
#else
if ( diffuseColor.a < alphaTest ) discard;
#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
reflectedLight.indirectDiffuse *= ambientOcclusion;
#if defined( USE_CLEARCOAT ) 
clearcoatSpecularIndirect *= ambientOcclusion;
#endif
#if defined( USE_SHEEN ) 
sheenSpecularIndirect *= ambientOcclusion;
#endif
#if defined( USE_ENVMAP ) && defined( STANDARD )
float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
uniform sampler2D aoMap;
uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
#if ! defined( GL_ANGLE_multi_draw )
#define gl_DrawID _gl_DrawID
uniform int _gl_DrawID;
#endif
uniform highp sampler2D batchingTexture;
uniform highp usampler2D batchingIdTexture;
mat4 getBatchingMatrix( const in float i ) {
int size = textureSize( batchingTexture, 0 ).x;
int j = int( i ) * 4;
int x = j % size;
int y = j / size;
vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
return mat4( v1, v2, v3, v4 );
}
float getIndirectIndex( const in int i ) {
int size = textureSize( batchingIdTexture, 0 ).x;
int x = i % size;
int y = i / size;
return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
}
#endif
#ifdef USE_BATCHING_COLOR
uniform sampler2D batchingColorTexture;
vec4 getBatchingColor( const in float i ) {
int size = textureSize( batchingColorTexture, 0 ).x;
int j = int( i );
int x = j % size;
int y = j / size;
return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
}
#endif`,batching_vertex:`#ifdef USE_BATCHING
mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
vec3 halfDir = normalize( lightDir + viewDir );
float dotNH = saturate( dot( normal, halfDir ) );
float dotVH = saturate( dot( viewDir, halfDir ) );
vec3 F = F_Schlick( specularColor, 1.0, dotVH );
float G = G_BlinnPhong_Implicit( );
float D = D_BlinnPhong( shininess, dotNH );
return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
const mat3 XYZ_TO_REC709 = mat3(
 3.2404542, -0.9692660,  0.0556434,
-1.5371385,  1.8760108, -0.2040259,
-0.4985314,  0.0415560,  1.0572252
);
vec3 Fresnel0ToIor( vec3 fresnel0 ) {
vec3 sqrtF0 = sqrt( fresnel0 );
return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
}
vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
}
float IorToFresnel0( float transmittedIor, float incidentIor ) {
return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
}
vec3 evalSensitivity( float OPD, vec3 shift ) {
float phase = 2.0 * PI * OPD * 1.0e-9;
vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
xyz /= 1.0685e-7;
vec3 rgb = XYZ_TO_REC709 * xyz;
return rgb;
}
vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
vec3 I;
float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
float cosTheta2Sq = 1.0 - sinTheta2Sq;
if ( cosTheta2Sq < 0.0 ) {
return vec3( 1.0 );
}
float cosTheta2 = sqrt( cosTheta2Sq );
float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
float R12 = F_Schlick( R0, 1.0, cosTheta1 );
float T121 = 1.0 - R12;
float phi12 = 0.0;
if ( iridescenceIOR < outsideIOR ) phi12 = PI;
float phi21 = PI - phi12;
vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
vec3 phi23 = vec3( 0.0 );
if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
vec3 phi = vec3( phi21 ) + phi23;
vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
vec3 r123 = sqrt( R123 );
vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
vec3 C0 = R12 + Rs;
I = C0;
vec3 Cm = Rs - T121;
for ( int m = 1; m <= 2; ++ m ) {
Cm *= r123;
vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
I += Cm * Sm;
}
return max( I, vec3( 0.0 ) );
}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
uniform sampler2D bumpMap;
uniform float bumpScale;
vec2 dHdxy_fwd() {
vec2 dSTdx = dFdx( vBumpMapUv );
vec2 dSTdy = dFdy( vBumpMapUv );
float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
return vec2( dBx, dBy );
}
vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
vec3 vN = surf_norm;
vec3 R1 = cross( vSigmaY, vN );
vec3 R2 = cross( vN, vSigmaX );
float fDet = dot( vSigmaX, R1 ) * faceDirection;
vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
return normalize( abs( fDet ) * surf_norm - vGrad );
}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
vec4 plane;
#ifdef ALPHA_TO_COVERAGE
float distanceToPlane, distanceGradient;
float clipOpacity = 1.0;
#pragma unroll_loop_start
for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
plane = clippingPlanes[ i ];
distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
distanceGradient = fwidth( distanceToPlane ) / 2.0;
clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
if ( clipOpacity == 0.0 ) discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
float unionClipOpacity = 1.0;
#pragma unroll_loop_start
for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
plane = clippingPlanes[ i ];
distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
distanceGradient = fwidth( distanceToPlane ) / 2.0;
unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
}
#pragma unroll_loop_end
clipOpacity *= 1.0 - unionClipOpacity;
#endif
diffuseColor.a *= clipOpacity;
if ( diffuseColor.a == 0.0 ) discard;
#else
#pragma unroll_loop_start
for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
plane = clippingPlanes[ i ];
if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
bool clipped = true;
#pragma unroll_loop_start
for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
plane = clippingPlanes[ i ];
clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
}
#pragma unroll_loop_end
if ( clipped ) discard;
#endif
#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
vColor *= color;
#elif defined( USE_COLOR )
vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
const highp float a = 12.9898, b = 78.233, c = 43758.5453;
highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
float precisionSafeLength( vec3 v ) { return length( v ); }
#else
float precisionSafeLength( vec3 v ) {
float maxComponent = max3( abs( v ) );
return length( v / maxComponent ) * maxComponent;
}
#endif
struct IncidentLight {
vec3 color;
vec3 direction;
bool visible;
};
struct ReflectedLight {
vec3 directDiffuse;
vec3 directSpecular;
vec3 indirectDiffuse;
vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
#define cubeUV_minMipLevel 4.0
#define cubeUV_minTileSize 16.0
float getFace( vec3 direction ) {
vec3 absDirection = abs( direction );
float face = - 1.0;
if ( absDirection.x > absDirection.z ) {
if ( absDirection.x > absDirection.y )
face = direction.x > 0.0 ? 0.0 : 3.0;
else
face = direction.y > 0.0 ? 1.0 : 4.0;
} else {
if ( absDirection.z > absDirection.y )
face = direction.z > 0.0 ? 2.0 : 5.0;
else
face = direction.y > 0.0 ? 1.0 : 4.0;
}
return face;
}
vec2 getUV( vec3 direction, float face ) {
vec2 uv;
if ( face == 0.0 ) {
uv = vec2( direction.z, direction.y ) / abs( direction.x );
} else if ( face == 1.0 ) {
uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
} else if ( face == 2.0 ) {
uv = vec2( - direction.x, direction.y ) / abs( direction.z );
} else if ( face == 3.0 ) {
uv = vec2( - direction.z, direction.y ) / abs( direction.x );
} else if ( face == 4.0 ) {
uv = vec2( - direction.x, direction.z ) / abs( direction.y );
} else {
uv = vec2( direction.x, direction.y ) / abs( direction.z );
}
return 0.5 * ( uv + 1.0 );
}
vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
float face = getFace( direction );
float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
mipInt = max( mipInt, cubeUV_minMipLevel );
float faceSize = exp2( mipInt );
highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
if ( face > 2.0 ) {
uv.y += faceSize;
face -= 3.0;
}
uv.x += face * faceSize;
uv.x += filterInt * 3.0 * cubeUV_minTileSize;
uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
uv.x *= CUBEUV_TEXEL_WIDTH;
uv.y *= CUBEUV_TEXEL_HEIGHT;
#ifdef texture2DGradEXT
return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
#else
return texture2D( envMap, uv ).rgb;
#endif
}
#define cubeUV_r0 1.0
#define cubeUV_m0 - 2.0
#define cubeUV_r1 0.8
#define cubeUV_m1 - 1.0
#define cubeUV_r4 0.4
#define cubeUV_m4 2.0
#define cubeUV_r5 0.305
#define cubeUV_m5 3.0
#define cubeUV_r6 0.21
#define cubeUV_m6 4.0
float roughnessToMip( float roughness ) {
float mip = 0.0;
if ( roughness >= cubeUV_r1 ) {
mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
} else if ( roughness >= cubeUV_r4 ) {
mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
} else if ( roughness >= cubeUV_r5 ) {
mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
} else if ( roughness >= cubeUV_r6 ) {
mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
} else {
mip = - 2.0 * log2( 1.16 * roughness );		}
return mip;
}
vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
float mipF = fract( mip );
float mipInt = floor( mip );
vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
if ( mipF == 0.0 ) {
return vec4( color0, 1.0 );
} else {
vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
return vec4( mix( color0, color1, mipF ), 1.0 );
}
}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
mat3 bm = mat3( batchingMatrix );
transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
transformedNormal = bm * transformedNormal;
#ifdef USE_TANGENT
transformedTangent = bm * transformedTangent;
#endif
#endif
#ifdef USE_INSTANCING
mat3 im = mat3( instanceMatrix );
transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
transformedNormal = im * transformedNormal;
#ifdef USE_TANGENT
transformedTangent = im * transformedTangent;
#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
uniform sampler2D displacementMap;
uniform float displacementScale;
uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
emissiveColor = sRGBTransferEOTF( emissiveColor );
#endif
totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vec3 cameraToFrag;
if ( isOrthographic ) {
cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
} else {
cameraToFrag = normalize( vWorldPosition - cameraPosition );
}
vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
#ifdef ENVMAP_MODE_REFLECTION
vec3 reflectVec = reflect( cameraToFrag, worldNormal );
#else
vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
#endif
#else
vec3 reflectVec = vReflect;
#endif
#ifdef ENVMAP_TYPE_CUBE
vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
#ifdef ENVMAP_BLENDING_MULTIPLY
outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
#elif defined( ENVMAP_BLENDING_MIX )
outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
#elif defined( ENVMAP_BLENDING_ADD )
outgoingLight += envColor.xyz * specularStrength * reflectivity;
#endif
#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
uniform float envMapIntensity;
uniform mat3 envMapRotation;
#ifdef ENVMAP_TYPE_CUBE
uniform samplerCube envMap;
#else
uniform sampler2D envMap;
#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
uniform float reflectivity;
#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS
varying vec3 vWorldPosition;
uniform float refractionRatio;
#else
varying vec3 vReflect;
#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS

varying vec3 vWorldPosition;
#else
varying vec3 vReflect;
uniform float refractionRatio;
#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
vec3 getIBLIrradiance( const in vec3 normal ) {
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
return PI * envMapColor.rgb * envMapIntensity;
#else
return vec3( 0.0 );
#endif
}
vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 reflectVec = reflect( - viewDir, normal );
reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
return envMapColor.rgb * envMapIntensity;
#else
return vec3( 0.0 );
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
return envMapColor.rgb * envMapIntensity;
#else
return vec3( 0.0 );
#endif
}
#endif
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 bentNormal = cross( bitangent, viewDir );
bentNormal = normalize( cross( bentNormal, bitangent ) );
bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
return getIBLRadiance( viewDir, bentNormal, roughness );
#else
return vec3( 0.0 );
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
#ifdef ENVMAP_TYPE_CUBE_UV
vec3 bentNormal = cross( bitangent, viewDir );
bentNormal = normalize( cross( bentNormal, bitangent ) );
bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
return getIBLRetroRadiance( viewDir, bentNormal, roughness );
#else
return vec3( 0.0 );
#endif
}
#endif
#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vWorldPosition = worldPosition.xyz;
#else
vec3 cameraToVertex;
if ( isOrthographic ) {
cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
} else {
cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
}
vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
#ifdef ENVMAP_MODE_REFLECTION
vReflect = reflect( cameraToVertex, worldNormal );
#else
vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
#endif
#endif
#endif`,fog_vertex:`#ifdef USE_FOG
vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
#else
float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
#endif
gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
uniform vec3 fogColor;
varying float vFogDepth;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear;
uniform float fogFar;
#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
float dotNL = dot( normal, lightDirection );
vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
#ifdef USE_GRADIENTMAP
return vec3( texture2D( gradientMap, coord ).r );
#else
vec2 fw = fwidth( coord ) * 0.5;
return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
uniform sampler2D lightMap;
uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
vec3 diffuseColor;
float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
vec3 irradiance = dotNL * directLight.color;
reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
float x = normal.x, y = normal.y, z = normal.z;
vec3 result = shCoefficients[ 0 ] * 0.886227;
result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
vec3 irradiance = ambientLightColor;
return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
if ( cutoffDistance > 0.0 ) {
distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
}
return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
struct SunLight {
vec3 direction;
vec3 color;
};
uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
light.color = sunLight.color;
light.direction = sunLight.direction;
light.visible = true;
}
#endif
#if NUM_DIR_LIGHTS > 0
struct DirectionalLight {
vec3 direction;
vec3 color;
};
uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
light.color = directionalLight.color;
light.direction = directionalLight.direction;
light.visible = true;
}
#endif
#if NUM_POINT_LIGHTS > 0
struct PointLight {
vec3 position;
vec3 color;
float distance;
float decay;
};
uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
vec3 lVector = pointLight.position - geometryPosition;
light.direction = normalize( lVector );
float lightDistance = length( lVector );
light.color = pointLight.color;
light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
light.visible = ( light.color != vec3( 0.0 ) );
}
#endif
#if NUM_SPOT_LIGHTS > 0
struct SpotLight {
vec3 position;
vec3 direction;
vec3 color;
float distance;
float decay;
float coneCos;
float penumbraCos;
};
uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
vec3 lVector = spotLight.position - geometryPosition;
light.direction = normalize( lVector );
float angleCos = dot( light.direction, spotLight.direction );
float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
if ( spotAttenuation > 0.0 ) {
float lightDistance = length( lVector );
light.color = spotLight.color * spotAttenuation;
light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
light.visible = ( light.color != vec3( 0.0 ) );
} else {
light.color = vec3( 0.0 );
light.visible = false;
}
}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
struct RectAreaLight {
vec3 color;
vec3 position;
vec3 halfWidth;
vec3 halfHeight;
};
uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
struct HemisphereLight {
vec3 direction;
vec3 skyColor;
vec3 groundColor;
};
uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
float dotNL = dot( normal, hemiLight.direction );
float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
return irradiance;
}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
vec3 diffuseColor;
vec3 specularColor;
float specularShininess;
float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
vec3 irradiance = dotNL * directLight.color;
reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
material.ior = ior;
#ifdef USE_SPECULAR
float specularIntensityFactor = specularIntensity;
vec3 specularColorFactor = specularColor;
#ifdef USE_SPECULAR_COLORMAP
specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
#endif
material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
#else
float specularIntensityFactor = 1.0;
vec3 specularColorFactor = vec3( 1.0 );
material.specularF90 = 1.0;
#endif
material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
material.specularColor = vec3( 0.04 );
material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
material.clearcoat = clearcoat;
material.clearcoatRoughness = clearcoatRoughness;
material.clearcoatF0 = vec3( 0.04 );
material.clearcoatF90 = 1.0;
#ifdef USE_CLEARCOATMAP
material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
#endif
material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
material.clearcoatRoughness += geometryRoughness;
material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
material.iridescence = iridescence;
material.iridescenceIOR = iridescenceIOR;
#ifdef USE_IRIDESCENCEMAP
material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
#else
material.iridescenceThickness = iridescenceThicknessMaximum;
#endif
#endif
#ifdef USE_SHEEN
material.sheenColor = sheenColor;
#ifdef USE_SHEEN_COLORMAP
material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
#endif
material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
#ifdef USE_SHEEN_ROUGHNESSMAP
material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
#endif
#endif
#ifdef USE_ANISOTROPY
#ifdef USE_ANISOTROPYMAP
mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
#else
vec2 anisotropyV = anisotropyVector;
#endif
material.anisotropy = length( anisotropyV );
if( material.anisotropy == 0.0 ) {
anisotropyV = vec2( 1.0, 0.0 );
} else {
anisotropyV /= material.anisotropy;
material.anisotropy = saturate( material.anisotropy );
}
material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
vec3 diffuseColor;
vec3 diffuseContribution;
vec3 specularColor;
vec3 specularColorBlended;
float roughness;
float metalness;
float specularF90;
float dispersion;
vec2 dfg;
vec3 multiScatteringCompensation;
#ifdef USE_RETROREFLECTION
float retroreflectivity;
#endif
#ifdef USE_CLEARCOAT
float clearcoat;
float clearcoatRoughness;
vec3 clearcoatF0;
float clearcoatF90;
#endif
#ifdef USE_IRIDESCENCE
float iridescence;
float iridescenceIOR;
float iridescenceThickness;
vec3 iridescenceFresnel;
vec3 iridescenceF0Dielectric;
vec3 iridescenceF0Metallic;
#endif
#ifdef USE_SHEEN
vec3 sheenColor;
float sheenRoughness;
#endif
#ifdef IOR
float ior;
#endif
#ifdef USE_TRANSMISSION
float transmission;
float transmissionAlpha;
float thickness;
float attenuationDistance;
vec3 attenuationColor;
#endif
#ifdef USE_ANISOTROPY
float anisotropy;
float alphaT;
vec3 anisotropyT;
vec3 anisotropyB;
#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
float a2 = pow2( alpha );
float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
float a2 = pow2( alpha );
float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
float a2 = alphaT * alphaB;
highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
highp float v2 = dot( v, v );
float w2 = a2 / v2;
return RECIPROCAL_PI * a2 * pow2 ( w2 );
}
#endif
#ifdef USE_CLEARCOAT
vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
vec3 f0 = material.clearcoatF0;
float f90 = material.clearcoatF90;
float roughness = material.clearcoatRoughness;
float alpha = pow2( roughness );
vec3 halfDir = normalize( lightDir + viewDir );
float dotNL = saturate( dot( normal, lightDir ) );
float dotNV = saturate( dot( normal, viewDir ) );
float dotNH = saturate( dot( normal, halfDir ) );
float dotVH = saturate( dot( viewDir, halfDir ) );
vec3 F = F_Schlick( f0, f90, dotVH );
float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
float D = D_GGX( alpha, dotNH );
return F * ( V * D );
}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
vec3 f0 = material.specularColorBlended;
float f90 = material.specularF90;
float roughness = material.roughness;
float alpha = pow2( roughness );
vec3 halfDir = normalize( lightDir + viewDir );
float dotNL = saturate( dot( normal, lightDir ) );
float dotNV = saturate( dot( normal, viewDir ) );
float dotNH = saturate( dot( normal, halfDir ) );
float dotVH = saturate( dot( viewDir, halfDir ) );
vec3 F = F_Schlick( f0, f90, dotVH );
#ifdef USE_IRIDESCENCE
F = mix( F, material.iridescenceFresnel, material.iridescence );
#endif
#ifdef USE_ANISOTROPY
float dotTL = dot( material.anisotropyT, lightDir );
float dotTV = dot( material.anisotropyT, viewDir );
float dotTH = dot( material.anisotropyT, halfDir );
float dotBL = dot( material.anisotropyB, lightDir );
float dotBV = dot( material.anisotropyB, viewDir );
float dotBH = dot( material.anisotropyB, halfDir );
float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
#else
float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
float D = D_GGX( alpha, dotNH );
#endif
return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
const float LUT_SIZE = 64.0;
const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
const float LUT_BIAS = 0.5 / LUT_SIZE;
float dotNV = saturate( dot( N, V ) );
vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
uv = uv * LUT_SCALE + LUT_BIAS;
return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
float l = length( f );
return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
float x = dot( v1, v2 );
float y = abs( x );
float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
float b = 3.4175940 + ( 4.1616724 + y ) * y;
float v = a / b;
float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
vec3 lightNormal = cross( v1, v2 );
if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
vec3 T1, T2;
T1 = normalize( V - N * dot( V, N ) );
T2 = - cross( N, T1 );
mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
vec3 coords[ 4 ];
coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
coords[ 0 ] = normalize( coords[ 0 ] );
coords[ 1 ] = normalize( coords[ 1 ] );
coords[ 2 ] = normalize( coords[ 2 ] );
coords[ 3 ] = normalize( coords[ 3 ] );
vec3 vectorFormFactor = vec3( 0.0 );
vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
float alpha = pow2( roughness );
float invAlpha = 1.0 / alpha;
float cos2h = dotNH * dotNH;
float sin2h = max( 1.0 - cos2h, 0.0078125 );
return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
vec3 halfDir = normalize( lightDir + viewDir );
float dotNL = saturate( dot( normal, lightDir ) );
float dotNV = saturate( dot( normal, viewDir ) );
float dotNH = saturate( dot( normal, halfDir ) );
float D = D_Charlie( sheenRoughness, dotNH );
float V = V_Neubelt( dotNV, dotNL );
return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
float dotNV = saturate( dot( normal, viewDir ) );
float r2 = roughness * roughness;
float rInv = 1.0 / ( roughness + 0.1 );
float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
float DG = exp( a * dotNV + b );
return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
float dotNV = saturate( dot( normal, viewDir ) );
vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
#ifdef USE_IRIDESCENCE
vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
#else
vec3 Fr = specularColor;
#endif
vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
float Ess = fab.x + fab.y;
float Ems = 1.0 - Ess;
vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
singleScatter += FssEss;
multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
vec3 normal = geometryNormal;
vec3 viewDir = geometryViewDir;
vec3 position = geometryPosition;
vec3 lightPos = rectAreaLight.position;
vec3 halfWidth = rectAreaLight.halfWidth;
vec3 halfHeight = rectAreaLight.halfHeight;
vec3 lightColor = rectAreaLight.color;
float roughness = material.roughness;
vec3 rectCoords[ 4 ];
rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
vec2 uv = LTC_Uv( normal, viewDir, roughness );
vec4 t1 = texture2D( ltc_1, uv );
vec4 t2 = texture2D( ltc_2, uv );
mat3 mInv = mat3(
vec3( t1.x, 0, t1.y ),
vec3(    0, 1,    0 ),
vec3( t1.z, 0, t1.w )
);
vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
#ifdef USE_CLEARCOAT
vec3 Ncc = geometryClearcoatNormal;
vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
mat3 mInvClearcoat = mat3(
vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
vec3(             0, 1,             0 ),
vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
);
vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
#endif
}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
vec3 irradiance = dotNL * directLight.color;
#ifdef USE_CLEARCOAT
float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
vec3 ccIrradiance = dotNLcc * directLight.color;
clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
#endif
#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
#ifdef USE_RETROREFLECTION
vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
#endif
reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
vec3 halfDir = normalize( directLight.direction + geometryViewDir );
float dotVH = saturate( dot( geometryViewDir, halfDir ) );
vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
#ifdef USE_RETROREFLECTION
vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
F = mix( F, retroF, saturate( material.retroreflectivity ) );
#endif
reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
vec3 singleScattering = vec3( 0.0 );
vec3 multiScattering = vec3( 0.0 );
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
#else
computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
#endif
vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
#ifdef USE_SHEEN
float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
diffuse *= sheenEnergyComp;
#endif
reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
#endif
#ifdef USE_SHEEN
sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
vec3 singleScatteringDielectric = vec3( 0.0 );
vec3 multiScatteringDielectric = vec3( 0.0 );
vec3 singleScatteringMetallic = vec3( 0.0 );
vec3 multiScatteringMetallic = vec3( 0.0 );
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
#else
computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
#endif
vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
vec3 indirectSpecular = radiance * singleScattering;
indirectSpecular += multiScattering * cosineWeightedIrradiance;
vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
#ifdef USE_SHEEN
float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
indirectSpecular *= sheenEnergyComp;
indirectDiffuse *= sheenEnergyComp;
#endif
reflectedLight.indirectSpecular += indirectSpecular;
reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
float dotNVi = saturate( dot( normal, geometryViewDir ) );
if ( material.iridescenceThickness == 0.0 ) {
material.iridescence = 0.0;
} else {
material.iridescence = saturate( material.iridescence );
}
if ( material.iridescence > 0.0 ) {
vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
}
#endif
#ifdef STANDARD
float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
float EssMs = material.dfg.x + material.dfg.y;
material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
PointLight pointLight;
#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
PointLightShadow pointLightShadow;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
pointLight = pointLights[ i ];
getPointLightInfo( pointLight, geometryPosition, directLight );
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
pointLightShadow = pointLightShadows[ i ];
directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
#endif
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
SpotLight spotLight;
vec4 spotColor;
vec3 spotLightCoord;
bool inSpotLightMap;
#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
SpotLightShadow spotLightShadow;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
spotLight = spotLights[ i ];
getSpotLightInfo( spotLight, geometryPosition, directLight );
#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
#else
#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#endif
#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
#endif
#undef SPOT_LIGHT_MAP_INDEX
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
spotLightShadow = spotLightShadows[ i ];
directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
#endif
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
SunLight sunLight;
#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLightShadow;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
sunLight = sunLights[ i ];
getSunLightInfo( sunLight, directLight );
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
sunLightShadow = sunLightShadows[ i ];
directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
#endif
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
DirectionalLight directionalLight;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLightShadow;
#endif
#pragma unroll_loop_start
for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
directionalLight = directionalLights[ i ];
getDirectionalLightInfo( directionalLight, directLight );
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
directionalLightShadow = directionalLightShadows[ i ];
directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
#endif
RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
RectAreaLight rectAreaLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
rectAreaLight = rectAreaLights[ i ];
RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
}
#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
vec3 iblIrradiance = vec3( 0.0 );
vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
#if defined( USE_LIGHT_PROBES )
irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
#endif
#if ( NUM_HEMI_LIGHTS > 0 )
#pragma unroll_loop_start
for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
}
#pragma unroll_loop_end
#endif
#ifdef USE_LIGHT_PROBES_GRID
vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
#endif
#endif
#if defined( RE_IndirectSpecular )
vec3 radiance = vec3( 0.0 );
vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
#ifdef USE_LIGHTMAP
vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
irradiance += lightMapIrradiance;
#endif
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
iblIrradiance += getIBLIrradiance( geometryNormal );
#endif
#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
#else
vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
#ifdef USE_RETROREFLECTION
#ifdef USE_ANISOTROPY
vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
#else
vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
#endif
radiance += iblRadiance;
#ifdef USE_CLEARCOAT
clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
#if defined( LAMBERT ) || defined( PHONG )
irradiance += iblIrradiance;
#endif
RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
vec3 res = probesResolution;
vec3 gridRange = probesMax - probesMin;
vec3 resMinusOne = res - 1.0;
vec3 probeSpacing = gridRange / resMinusOne;
vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
uvw = uvw * resMinusOne / res + 0.5 / res;
float nz          = res.z;
float paddedSlices = nz + 2.0;
float atlasDepth  = 7.0 * paddedSlices;
float uvZBase     = uvw.z * nz + 1.0;
vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
vec3 c0 = s0.xyz;
vec3 c1 = vec3( s0.w, s1.xy );
vec3 c2 = vec3( s1.zw, s2.x );
vec3 c3 = s2.yzw;
vec3 c4 = s3.xyz;
vec3 c5 = vec3( s3.w, s4.xy );
vec3 c6 = vec3( s4.zw, s5.x );
vec3 c7 = s5.yzw;
vec3 c8 = s6.xyz;
float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
vec3 result = c0 * 0.886227;
result += c1 * 2.0 * 0.511664 * y;
result += c2 * 2.0 * 0.511664 * z;
result += c3 * 2.0 * 0.511664 * x;
result += c4 * 2.0 * 0.429043 * x * y;
result += c5 * 2.0 * 0.429043 * y * z;
result += c6 * ( 0.743125 * z * z - 0.247708 );
result += c7 * 2.0 * 0.429043 * x * z;
result += c8 * 0.429043 * ( x * x - y * y );
return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
uniform float logDepthBufFC;
varying float vFragDepth;
varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
varying float vFragDepth;
varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
vFragDepth = 1.0 + gl_Position.w;
vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
vec4 sampledDiffuseColor = texture2D( map, vMapUv );
#ifdef DECODE_VIDEO_TEXTURE
sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
#endif
diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
#if defined( USE_POINTS_UV )
vec2 uv = vUv;
#else
vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#endif
#ifdef USE_MAP
diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
varying vec2 vUv;
#else
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
uniform mat3 uvTransform;
#endif
#endif
#ifdef USE_MAP
uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
float morphTargetInfluences[ MORPHTARGETS_COUNT ];
float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
vColor *= morphTargetBaseInfluence;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
#if defined( USE_COLOR_ALPHA )
if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
#elif defined( USE_COLOR )
if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
#endif
}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
objectNormal *= morphTargetBaseInfluence;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
#ifndef USE_INSTANCING_MORPH
uniform float morphTargetBaseInfluence;
uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
#endif
uniform sampler2DArray morphTargetsTexture;
uniform ivec2 morphTargetsTextureSize;
vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
int y = texelIndex / morphTargetsTextureSize.x;
int x = texelIndex - y * morphTargetsTextureSize.x;
ivec3 morphUV = ivec3( x, y, morphTargetIndex );
return texelFetch( morphTargetsTexture, morphUV, 0 );
}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
transformed *= morphTargetBaseInfluence;
for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
vec3 fdx = dFdx( vViewPosition );
vec3 fdy = dFdy( vViewPosition );
vec3 normal = normalize( cross( fdx, fdy ) );
#else
vec3 normal = normalize( vNormal );
#ifdef DOUBLE_SIDED
normal *= faceDirection;
#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
#ifdef USE_TANGENT
mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
#else
mat3 tbn = getTangentFrame( - vViewPosition, normal,
#if defined( USE_NORMALMAP )
vNormalMapUv
#elif defined( USE_CLEARCOAT_NORMALMAP )
vClearcoatNormalMapUv
#else
vUv
#endif
);
#endif
#ifdef DOUBLE_SIDED
tbn[0] *= faceDirection;
tbn[1] *= faceDirection;
#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
#ifdef USE_TANGENT
mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
#else
mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
#endif
#ifdef DOUBLE_SIDED
tbn2[0] *= faceDirection;
tbn2[1] *= faceDirection;
#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
#ifdef FLIP_SIDED
normal = - normal;
#endif
#ifdef DOUBLE_SIDED
normal = normal * faceDirection;
#endif
normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
#if defined( USE_PACKED_NORMALMAP )
mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
#endif
mapN.xy *= normalScale;
normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
vNormal = normalize( transformedNormal );
#ifdef USE_TANGENT
vTangent = normalize( transformedTangent );
vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
#ifdef FLIP_SIDED
vBitangent = - vBitangent;
#endif
#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
uniform sampler2D normalMap;
uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
vec3 q0 = dFdx( eye_pos.xyz );
vec3 q1 = dFdy( eye_pos.xyz );
vec2 st0 = dFdx( uv.st );
vec2 st1 = dFdy( uv.st );
vec3 N = surf_norm;
vec3 q1perp = cross( q1, N );
vec3 q0perp = cross( N, q0 );
vec3 T = q1perp * st0.x + q0perp * st1.x;
vec3 B = q1perp * st0.y + q0perp * st1.y;
float det = max( dot( T, T ), dot( B, B ) );
float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
return mat3( T * scale, B * scale, N );
}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
clearcoatMapN.xy *= clearcoatNormalScale;
clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
uniform sampler2D clearcoatNormalMap;
uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
if( v <= 0.0 )
return vec4( 0., 0., 0., 0. );
if( v >= 1.0 )
return vec4( 1., 1., 1., 1. );
float vuf;
float af = modf( v * PackFactors.a, vuf );
float bf = modf( vuf * ShiftRight8, vuf );
float gf = modf( vuf * ShiftRight8, vuf );
return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
if( v <= 0.0 )
return vec3( 0., 0., 0. );
if( v >= 1.0 )
return vec3( 1., 1., 1. );
float vuf;
float bf = modf( v * PackFactors.b, vuf );
float gf = modf( vuf * ShiftRight8, vuf );
return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
if( v <= 0.0 )
return vec2( 0., 0. );
if( v >= 1.0 )
return vec2( 1., 1. );
float vuf;
float gf = modf( v * 256., vuf );
return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
#ifdef USE_REVERSED_DEPTH_BUFFER

return depth * ( far - near ) - far;
#else
return depth * ( near - far ) - near;
#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {

#ifdef USE_REVERSED_DEPTH_BUFFER
return ( near * far ) / ( ( near - far ) * depth - near );
#else
return ( near * far ) / ( ( far - near ) * depth - far );
#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
vec3 dithering( vec3 color ) {
float grid_position = rand( gl_FragCoord.xy );
vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
return color + dither_shift_RGB;
}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
#define SUN_LIGHT_CASCADES 2
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
#else
uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
#endif
uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
struct SunLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
#else
uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
#endif
varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
struct DirectionalLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
#else
uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
#endif
struct SpotLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
#elif defined( SHADOWMAP_TYPE_BASIC )
uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
#endif
varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
struct PointLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
float shadowCameraNear;
float shadowCameraFar;
};
uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
#endif
#if defined( SHADOWMAP_TYPE_PCF )
float interleavedGradientNoise( vec2 position ) {
return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
}
vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
const float goldenAngle = 2.399963229728653;
float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
float theta = float( sampleIndex ) * goldenAngle + phi;
return vec2( cos( theta ), sin( theta ) ) * r;
}
#endif
#if defined( SHADOWMAP_TYPE_PCF )
float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
float shadow = 1.0;
shadowCoord.xyz /= shadowCoord.w;
shadowCoord.z += shadowBias;
bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
if ( frustumTest ) {
vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
float radius = shadowRadius * texelSize.x;
float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
shadow = (
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
) * 0.2;
}
return mix( 1.0, shadow, shadowIntensity );
}
#elif defined( SHADOWMAP_TYPE_VSM )
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
float shadow = 1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
if ( frustumTest ) {
vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
float mean = distribution.x;
float variance = distribution.y * distribution.y;
#ifdef USE_REVERSED_DEPTH_BUFFER
float hard_shadow = step( mean, shadowCoord.z );
#else
float hard_shadow = step( shadowCoord.z, mean );
#endif

if ( hard_shadow == 1.0 ) {
shadow = 1.0;
} else {
variance = max( variance, 0.0000001 );
float d = shadowCoord.z - mean;
float p_max = variance / ( variance + d * d );
p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
shadow = max( hard_shadow, p_max );
}
}
return mix( 1.0, shadow, shadowIntensity );
}
#else
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
float shadow = 1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
if ( frustumTest ) {
float depth = texture2D( shadowMap, shadowCoord.xy ).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadow = step( depth, shadowCoord.z );
#else
shadow = step( shadowCoord.z, depth );
#endif
}
return mix( 1.0, shadow, shadowIntensity );
}
#endif
#if NUM_SUN_LIGHT_SHADOWS > 0
float getSunShadow(
#if defined( SHADOWMAP_TYPE_PCF )
sampler2DShadow shadowMap,
#else
sampler2D shadowMap,
#endif
SunLightShadow sunLightShadow,
int shadowIndex
) {
vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
float viewDepth = vSunShadowWorldPosition.w;
int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
float shadow = 1.0;
for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
float cascadeShadow = getShadow(
shadowMap,
sunLightShadow.shadowMapSize,
sunLightShadow.shadowIntensity,
sunLightShadow.shadowBias,
sunLightShadow.shadowRadius,
sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
);
shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
}
}
return shadow;
}
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
float shadow = 1.0;
vec3 lightToPosition = shadowCoord.xyz;
vec3 bd3D = normalize( lightToPosition );
vec3 absVec = abs( lightToPosition );
float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
#ifdef USE_REVERSED_DEPTH_BUFFER
float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
dp -= shadowBias;
#else
float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
dp += shadowBias;
#endif
float texelSize = shadowRadius / shadowMapSize.x;
vec3 absDir = abs( bd3D );
vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
tangent = normalize( cross( bd3D, tangent ) );
vec3 bitangent = cross( bd3D, tangent );
float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
vec2 sample0 = vogelDiskSample( 0, 5, phi );
vec2 sample1 = vogelDiskSample( 1, 5, phi );
vec2 sample2 = vogelDiskSample( 2, 5, phi );
vec2 sample3 = vogelDiskSample( 3, 5, phi );
vec2 sample4 = vogelDiskSample( 4, 5, phi );
shadow = (
texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
) * 0.2;
}
return mix( 1.0, shadow, shadowIntensity );
}
#elif defined( SHADOWMAP_TYPE_BASIC )
float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
float shadow = 1.0;
vec3 lightToPosition = shadowCoord.xyz;
vec3 absVec = abs( lightToPosition );
float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
dp += shadowBias;
vec3 bd3D = normalize( lightToPosition );
float depth = textureCube( shadowMap, bd3D ).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
depth = 1.0 - depth;
#endif
shadow = step( dp, depth );
}
return mix( 1.0, shadow, shadowIntensity );
}
#endif
#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
struct DirectionalLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
struct SpotLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
struct PointLightShadow {
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
float shadowCameraNear;
float shadowCameraFar;
};
uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
#ifdef HAS_NORMAL
vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
#else
vec3 shadowWorldNormal = vec3( 0.0 );
#endif
vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
#if NUM_SUN_LIGHT_SHADOWS > 0
vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
vSunShadowWorldNormal = shadowWorldNormal;
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
shadowWorldPosition = worldPosition;
#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
#endif
vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
}
#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
float shadow = 1.0;
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
sunLight = sunLightShadows[ i ];
shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
directionalLight = directionalLightShadows[ i ];
shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
SpotLightShadow spotLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
spotLight = spotLightShadows[ i ];
shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
PointLightShadow pointLight;
#pragma unroll_loop_start
for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
pointLight = pointLightShadows[ i ];
shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
}
#pragma unroll_loop_end
#endif
#endif
return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
mat4 boneMatX = getBoneMatrix( skinIndex.x );
mat4 boneMatY = getBoneMatrix( skinIndex.y );
mat4 boneMatZ = getBoneMatrix( skinIndex.z );
mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
uniform mat4 bindMatrix;
uniform mat4 bindMatrixInverse;
uniform highp sampler2D boneTexture;
mat4 getBoneMatrix( const in float i ) {
int size = textureSize( boneTexture, 0 ).x;
int j = int( i ) * 4;
int x = j % size;
int y = j / size;
vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
return mat4( v1, v2, v3, v4 );
}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
vec4 skinned = vec4( 0.0 );
skinned += boneMatX * skinVertex * skinWeight.x;
skinned += boneMatY * skinVertex * skinWeight.y;
skinned += boneMatZ * skinVertex * skinWeight.z;
skinned += boneMatW * skinVertex * skinWeight.w;
transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
mat4 skinMatrix = mat4( 0.0 );
skinMatrix += skinWeight.x * boneMatX;
skinMatrix += skinWeight.y * boneMatY;
skinMatrix += skinWeight.z * boneMatZ;
skinMatrix += skinWeight.w * boneMatW;
skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
#ifdef USE_TANGENT
objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
specularStrength = texelSpecular.r;
#else
specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
color *= toneMappingExposure;
return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
color *= toneMappingExposure;
color = max( vec3( 0.0 ), color - 0.004 );
return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
const mat3 ACESInputMat = mat3(
vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
vec3( 0.04823, 0.01566, 0.83777 )
);
const mat3 ACESOutputMat = mat3(
vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
vec3( -0.07367, -0.00605,  1.07602 )
);
color *= toneMappingExposure / 0.6;
color = ACESInputMat * color;
color = RRTAndODTFit( color );
color = ACESOutputMat * color;
return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
vec3( 1.6605, - 0.1246, - 0.0182 ),
vec3( - 0.5876, 1.1329, - 0.1006 ),
vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
vec3( 0.6274, 0.0691, 0.0164 ),
vec3( 0.3293, 0.9195, 0.0880 ),
vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
vec3 x2 = x * x;
vec3 x4 = x2 * x2;
return + 15.5 * x4 * x2
- 40.14 * x4 * x
+ 31.96 * x4
- 6.868 * x2 * x
+ 0.4298 * x2
+ 0.1191 * x
- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
const mat3 AgXInsetMatrix = mat3(
vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
);
const mat3 AgXOutsetMatrix = mat3(
vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
);
const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
color *= toneMappingExposure;
color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
color = AgXInsetMatrix * color;
color = max( color, 1e-10 );	color = log2( color );
color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
color = clamp( color, 0.0, 1.0 );
color = agxDefaultContrastApprox( color );
color = AgXOutsetMatrix * color;
color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
color = clamp( color, 0.0, 1.0 );
return color;
}
vec3 NeutralToneMapping( vec3 color ) {
const float StartCompression = 0.8 - 0.04;
const float Desaturation = 0.15;
color *= toneMappingExposure;
float x = min( color.r, min( color.g, color.b ) );
float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
color -= offset;
float peak = max( color.r, max( color.g, color.b ) );
if ( peak < StartCompression ) return color;
float d = 1. - StartCompression;
float newPeak = 1. - d * d / ( peak + d - StartCompression );
color *= newPeak / peak;
float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
material.transmission = transmission;
material.transmissionAlpha = 1.0;
material.thickness = thickness;
material.attenuationDistance = attenuationDistance;
material.attenuationColor = attenuationColor;
#ifdef USE_TRANSMISSIONMAP
material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
#endif
#ifdef USE_THICKNESSMAP
material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
#endif
vec3 pos = vWorldPosition;
vec3 v = normalize( cameraPosition - pos );
vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
vec4 transmitted = getIBLVolumeRefraction(
n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
material.attenuationColor, material.attenuationDistance );
material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
uniform float transmission;
uniform float thickness;
uniform float attenuationDistance;
uniform vec3 attenuationColor;
#ifdef USE_TRANSMISSIONMAP
uniform sampler2D transmissionMap;
#endif
#ifdef USE_THICKNESSMAP
uniform sampler2D thicknessMap;
#endif
uniform vec2 transmissionSamplerSize;
uniform sampler2D transmissionSamplerMap;
uniform mat4 modelMatrix;
uniform mat4 projectionMatrix;
varying vec3 vWorldPosition;
float w0( float a ) {
return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
}
float w1( float a ) {
return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
}
float w2( float a ){
return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
}
float w3( float a ) {
return ( 1.0 / 6.0 ) * ( a * a * a );
}
float g0( float a ) {
return w0( a ) + w1( a );
}
float g1( float a ) {
return w2( a ) + w3( a );
}
float h0( float a ) {
return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
}
float h1( float a ) {
return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
}
vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
uv = uv * texelSize.zw + 0.5;
vec2 iuv = floor( uv );
vec2 fuv = fract( uv );
float g0x = g0( fuv.x );
float g1x = g1( fuv.x );
float h0x = h0( fuv.x );
float h1x = h1( fuv.x );
float h0y = h0( fuv.y );
float h1y = h1( fuv.y );
vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
}
vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
vec2 fLodSizeInv = 1.0 / fLodSize;
vec2 cLodSizeInv = 1.0 / cLodSize;
vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
return mix( fSample, cSample, fract( lod ) );
}
vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
vec3 modelScale;
modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
return normalize( refractionVector ) * thickness * modelScale;
}
float applyIorToRoughness( const in float roughness, const in float ior ) {
return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
}
vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
}
vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
if ( isinf( attenuationDistance ) ) {
return vec3( 1.0 );
} else {
vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
}
}
vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
const in vec3 attenuationColor, const in float attenuationDistance ) {
vec4 transmittedLight;
vec3 transmittance;
#ifdef USE_DISPERSION
float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
for ( int i = 0; i < 3; i ++ ) {
vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
vec3 refractedRayExit = position + transmissionRay;
vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
vec2 refractionCoords = ndcPos.xy / ndcPos.w;
refractionCoords += 1.0;
refractionCoords /= 2.0;
vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
transmittedLight[ i ] = transmissionSample[ i ];
transmittedLight.a += transmissionSample.a;
transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
}
transmittedLight.a /= 3.0;
#else
vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
vec3 refractedRayExit = position + transmissionRay;
vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
vec2 refractionCoords = ndcPos.xy / ndcPos.w;
refractionCoords += 1.0;
refractionCoords /= 2.0;
transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
#endif
vec3 attenuatedColor = transmittance * transmittedLight.rgb;
vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
varying vec2 vUv;
#endif
#ifdef USE_MAP
varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
uniform mat3 transmissionMapTransform;
varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
uniform mat3 thicknessMapTransform;
varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
varying vec2 vUv;
#endif
#ifdef USE_MAP
uniform mat3 mapTransform;
varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
uniform mat3 alphaMapTransform;
varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
uniform mat3 lightMapTransform;
varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
uniform mat3 aoMapTransform;
varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
uniform mat3 bumpMapTransform;
varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
uniform mat3 normalMapTransform;
varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
uniform mat3 displacementMapTransform;
varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
uniform mat3 emissiveMapTransform;
varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
uniform mat3 metalnessMapTransform;
varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
uniform mat3 roughnessMapTransform;
varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
uniform mat3 anisotropyMapTransform;
varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
uniform mat3 clearcoatMapTransform;
varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
uniform mat3 clearcoatNormalMapTransform;
varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
uniform mat3 clearcoatRoughnessMapTransform;
varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
uniform mat3 sheenColorMapTransform;
varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
uniform mat3 sheenRoughnessMapTransform;
varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
uniform mat3 iridescenceMapTransform;
varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
uniform mat3 iridescenceThicknessMapTransform;
varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
uniform mat3 specularMapTransform;
varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
uniform mat3 specularColorMapTransform;
varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
uniform mat3 specularIntensityMapTransform;
varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
uniform mat3 transmissionMapTransform;
varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
uniform mat3 thicknessMapTransform;
varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
worldPosition = batchingMatrix * worldPosition;
#endif
#ifdef USE_INSTANCING
worldPosition = instanceMatrix * worldPosition;
#endif
worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
vec4 texColor = texture2D( t2D, vUv );
#ifdef DECODE_VIDEO_TEXTURE
texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
#endif
texColor.rgb *= backgroundIntensity;
gl_FragColor = texColor;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
vWorldDirection = transformDirection( position, modelMatrix );
#include <begin_vertex>
#include <project_vertex>
gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
#ifdef ENVMAP_TYPE_CUBE
vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
#elif defined( ENVMAP_TYPE_CUBE_UV )
vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
#else
vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
#endif
texColor.rgb *= backgroundIntensity;
gl_FragColor = texColor;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
vWorldDirection = transformDirection( position, modelMatrix );
#include <begin_vertex>
#include <project_vertex>
gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
gl_FragColor = texColor;
gl_FragColor.a *= opacity;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
#include <uv_vertex>
#include <batching_vertex>
#include <skinbase_vertex>
#include <morphinstance_vertex>
#ifdef USE_DISPLACEMENTMAP
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinnormal_vertex>
#endif
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
vec4 diffuseColor = vec4( 1.0 );
#include <clipping_planes_fragment>
#if DEPTH_PACKING == 3200
diffuseColor.a = opacity;
#endif
#include <map_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <logdepthbuf_fragment>
#ifdef USE_REVERSED_DEPTH_BUFFER
float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
#else
float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
#endif
#if DEPTH_PACKING == 3200
gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
#elif DEPTH_PACKING == 3201
gl_FragColor = packDepthToRGBA( fragCoordZ );
#elif DEPTH_PACKING == 3202
gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
#elif DEPTH_PACKING == 3203
gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <batching_vertex>
#include <skinbase_vertex>
#include <morphinstance_vertex>
#ifdef USE_DISPLACEMENTMAP
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinnormal_vertex>
#endif
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <worldpos_vertex>
#include <clipping_planes_vertex>
vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( 1.0 );
#include <clipping_planes_fragment>
#include <map_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
float dist = length( vWorldPosition - referencePosition );
dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
dist = saturate( dist );
gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
vWorldDirection = transformDirection( position, modelMatrix );
#include <begin_vertex>
#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
vec3 direction = normalize( vWorldDirection );
vec2 sampleUV = equirectUv( direction );
gl_FragColor = texture2D( tEquirect, sampleUV );
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
vLineDistance = scale * lineDistance;
#include <uv_vertex>
#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
if ( mod( vLineDistance, totalSize ) > dashSize ) {
discard;
}
vec3 outgoingLight = vec3( 0.0 );
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
outgoingLight = diffuseColor.rgb;
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>
#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#endif
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
#include <worldpos_vertex>
#include <envmap_vertex>
#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <specularmap_fragment>
ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
#ifdef USE_LIGHTMAP
vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
#else
reflectedLight.indirectDiffuse += vec3( 1.0 );
#endif
#include <aomap_fragment>
reflectedLight.indirectDiffuse *= diffuseColor.rgb;
vec3 outgoingLight = reflectedLight.indirectDiffuse;
#include <envmap_fragment>
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <normal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
vViewPosition = - mvPosition.xyz;
#include <worldpos_vertex>
#include <envmap_vertex>
#include <shadowmap_vertex>
#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
vec3 totalEmissiveRadiance = emissive;
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <specularmap_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <emissivemap_fragment>
#include <lights_lambert_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>
#include <aomap_fragment>
vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
#include <envmap_fragment>
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <normal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
#include <fog_vertex>
vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
vec3 viewDir = normalize( vViewPosition );
vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
vec3 y = cross( viewDir, x );
vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
#ifdef USE_MATCAP
vec4 matcapColor = texture2D( matcap, uv );
#else
vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
#endif
vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <batching_vertex>
#include <beginnormal_vertex>
#include <morphinstance_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <normal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
#include <clipping_planes_fragment>
#include <logdepthbuf_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
#ifdef OPAQUE
gl_FragColor.a = 1.0;
#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <color_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>
#include <beginnormal_vertex>
#include <morphinstance_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <normal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
vViewPosition = - mvPosition.xyz;
#include <worldpos_vertex>
#include <envmap_vertex>
#include <shadowmap_vertex>
#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
vec3 totalEmissiveRadiance = emissive;
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <specularmap_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <emissivemap_fragment>
#include <lights_phong_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>
#include <aomap_fragment>
vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
#include <envmap_fragment>
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <normal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
vViewPosition = - mvPosition.xyz;
#include <worldpos_vertex>
#include <shadowmap_vertex>
#include <fog_vertex>
#ifdef USE_TRANSMISSION
vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
#define IOR
#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
uniform float ior;
#endif
#ifdef USE_SPECULAR
uniform float specularIntensity;
uniform vec3 specularColor;
#ifdef USE_SPECULAR_COLORMAP
uniform sampler2D specularColorMap;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
uniform sampler2D specularIntensityMap;
#endif
#endif
#ifdef USE_CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
uniform float iridescence;
uniform float iridescenceIOR;
uniform float iridescenceThicknessMinimum;
uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
uniform vec3 sheenColor;
uniform float sheenRoughness;
#ifdef USE_SHEEN_COLORMAP
uniform sampler2D sheenColorMap;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
uniform sampler2D sheenRoughnessMap;
#endif
#endif
#ifdef USE_ANISOTROPY
uniform vec2 anisotropyVector;
#ifdef USE_ANISOTROPYMAP
uniform sampler2D anisotropyMap;
#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
vec3 totalEmissiveRadiance = emissive;
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <roughnessmap_fragment>
#include <metalnessmap_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <clearcoat_normal_fragment_begin>
#include <clearcoat_normal_fragment_maps>
#include <emissivemap_fragment>
#include <lights_physical_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>
#include <aomap_fragment>
vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
#include <transmission_fragment>
vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
#ifdef USE_SHEEN
 
outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
#ifdef USE_CLEARCOAT
float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
#endif
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <normal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <displacementmap_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
vViewPosition = - mvPosition.xyz;
#include <worldpos_vertex>
#include <shadowmap_vertex>
#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
vec3 totalEmissiveRadiance = emissive;
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <emissivemap_fragment>
#include <lights_toon_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>
#include <aomap_fragment>
vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
varying vec2 vUv;
uniform mat3 uvTransform;
#endif
void main() {
#ifdef USE_POINTS_UV
vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif
#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <project_vertex>
gl_PointSize = size;
#ifdef USE_SIZEATTENUATION
bool isPerspective = isPerspectiveMatrix( projectionMatrix );
if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
#endif
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
#include <worldpos_vertex>
#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
vec3 outgoingLight = vec3( 0.0 );
#include <logdepthbuf_fragment>
#include <map_particle_fragment>
#include <color_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
outgoingLight = diffuseColor.rgb;
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
#include <batching_vertex>
#include <beginnormal_vertex>
#include <morphinstance_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
#include <project_vertex>
#include <logdepthbuf_vertex>
#include <worldpos_vertex>
#include <shadowmap_vertex>
#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
#include <logdepthbuf_fragment>
gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
#include <uv_vertex>
vec4 mvPosition = modelViewMatrix[ 3 ];
vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
#ifndef USE_SIZEATTENUATION
bool isPerspective = isPerspectiveMatrix( projectionMatrix );
if ( isPerspective ) scale *= - mvPosition.z;
#endif
vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
vec2 rotatedPosition;
rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
mvPosition.xy += rotatedPosition;
gl_Position = projectionMatrix * mvPosition;
#include <logdepthbuf_vertex>
#include <clipping_planes_vertex>
#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>
vec3 outgoingLight = vec3( 0.0 );
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
outgoingLight = diffuseColor.rgb;
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`},$={common:{diffuse:{value:new T(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new as(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new T(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new T(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new T(0xffffff)},opacity:{value:1},center:{value:new as(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},iu={basic:{uniforms:mi([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:mi([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new T(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:mi([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new T(0)},specular:{value:new T(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:mi([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new T(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:mi([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new T(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:mi([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:mi([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:mi([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:mi([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:mi([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:mi([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:mi([$.common,$.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:mi([$.lights,$.fog,{color:{value:new T(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};iu.physical={uniforms:mi([iu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new as(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new T(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new as},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new T(0)},specularColor:{value:new T(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new as},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var au={r:0,b:0,g:0},ou=new gt,su=new Y;su.set(-1,0,0,0,1,0,0,0,1);function cu(e,t,n,r,i,a){let s=new T(0),c=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t,r){t.getRGB(au,fi(e)),n.buffers.color.setClear(au.r,au.g,au.b,r,a)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let r=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),r=!0);let o=e.xr.getEnvironmentBlendMode();o===`additive`?n.buffers.color.setClear(0,0,0,1,a):o===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=m(n);i&&(i.isCubeTexture||i.mapping===306)?(u===void 0&&(u=new y(new o(1,1,1),new L({name:`BackgroundCubeMaterial`,uniforms:si(iu.backgroundCube.uniforms),vertexShader:iu.backgroundCube.vertexShader,fragmentShader:iu.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ou.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(su),u.material.toneMapped=ae.getTransfer(i.colorSpace)!==j,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new y(new sc(2,2),new L({name:`BackgroundMaterial`,uniforms:si(iu.background.uniforms),vertexShader:iu.background.vertexShader,fragmentShader:iu.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=ae.getTransfer(i.colorSpace)!==j,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function lu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function uu(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function du(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(gi(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&gi(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function fu(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pt,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var pu=4,mu=6,hu=20,gu=256,_u=new ie,ed=new T,td=null,nd=0,rd=0,id=!1,ad=new K,od=new K,sd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ad}=i;td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(td,nd,rd),this._renderer.xr.enabled=id,e.scissorTest=!1,ld(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:or,minFilter:or,generateMipmaps:!1,type:_r,format:mo,colorSpace:pr,depthBuffer:!1},r=cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-pu+1+mu;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?od.set(1,r,n):e===1?od.set(-n,1,-r):e===2?od.set(-n,r,1):e===3?od.set(-1,r,-n):e===4?od.set(-n,-1,r):od.set(n,r,-1),od.toArray(l,(e*6+t)*3)}}let u=new et;u.setAttribute(`position`,new ua(c,3)),u.setAttribute(`outputDirection`,new ua(l,3)),n.push(new y(u,null)),r>pu&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new L({name:`SphericalGaussianBlur`,defines:{SAMPLES:hu,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:fd(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new L({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:gu,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fd(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new y(new et,e);this._renderer.compile(t,_u)}_sceneToCubeUV(e,t,n,r,i){let a=new fe(90,1,t,n),s=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,d=l.toneMapping;l.getClearColor(ed),l.toneMapping=0,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new y(new o,new h({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let f=this._backgroundBox,p=f.material,m=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,m=!0):(p.color.copy(ed),m=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,s[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+c[t],i.y,i.z)):n===1?(a.up.set(0,0,s[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+c[t],i.z)):(a.up.set(0,s[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+c[t]));let o=this._cubeSize;ld(r,n*o,t>2?o:0,o,o),l.setRenderTarget(r),m&&l.render(f,a),l.render(e,a)}l.toneMapping=d,l.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;ld(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,_u)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-pu?n-d+pu:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,ld(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,_u),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,ld(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,_u)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];ld(t,3*l*(r>this._lodMax-pu?r-this._lodMax+pu:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,_u)}};function cd(e,t,n){let r=new cr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function ld(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ud(){return new L({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function dd(){return new L({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fd(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var pd=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new an(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new o(5,5,5),i=new L({name:`CubemapFromEquirect`,uniforms:si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new y(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=or),new ln(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function md(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new sd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new sd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new pd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ar(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gd(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?O:fn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function _d(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ef(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ui(`WebGLInfo: Unknown draw mode:`,r)}}}}function tf(e,t,n){let r=new WeakMap,i=new _o;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ue(h,p,m,u);g.type=oa,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new as(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function nf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function af(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new et;l.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let u=new b({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new y(l,u),f=new ie(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,x=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new cr(t,n,{type:_r,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:_r,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},ae.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=rf[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var of=new n,sf=new gn(1,1),cf=new ue,lf=new k,uf=new an,df=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),hf=new Float32Array(4);function gf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=df[i];if(a===void 0&&(a=new Float32Array(i),df[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _f(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ep(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tp(e,t){let n=ff[t];n===void 0&&(n=new Int32Array(t),ff[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function np(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_f(n,t))return;e.uniform2fv(this.addr,t),ep(n,t)}}function ip(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_f(n,t))return;e.uniform3fv(this.addr,t),ep(n,t)}}function ap(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_f(n,t))return;e.uniform4fv(this.addr,t),ep(n,t)}}function op(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_f(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ep(n,t)}else{if(_f(n,r))return;hf.set(r),e.uniformMatrix2fv(this.addr,!1,hf),ep(n,r)}}function sp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_f(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ep(n,t)}else{if(_f(n,r))return;mf.set(r),e.uniformMatrix3fv(this.addr,!1,mf),ep(n,r)}}function cp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_f(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ep(n,t)}else{if(_f(n,r))return;pf.set(r),e.uniformMatrix4fv(this.addr,!1,pf),ep(n,r)}}function lp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function up(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_f(n,t))return;e.uniform2iv(this.addr,t),ep(n,t)}}function dp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_f(n,t))return;e.uniform3iv(this.addr,t),ep(n,t)}}function fp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_f(n,t))return;e.uniform4iv(this.addr,t),ep(n,t)}}function pp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_f(n,t))return;e.uniform2uiv(this.addr,t),ep(n,t)}}function hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_f(n,t))return;e.uniform3uiv(this.addr,t),ep(n,t)}}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_f(n,t))return;e.uniform4uiv(this.addr,t),ep(n,t)}}function _p(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(sf.compareFunction=n.isReversedDepthBuffer()?518:515,a=sf):a=of,n.setTexture2D(t||a,i)}function em(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lf,i)}function tm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||uf,i)}function nm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cf,i)}function rm(e,t){e.uniform1fv(this.addr,t)}function im(e,t){let n=gf(t,this.size,2);e.uniform2fv(this.addr,n)}function am(e,t){let n=gf(t,this.size,3);e.uniform3fv(this.addr,n)}function om(e,t){let n=gf(t,this.size,4);e.uniform4fv(this.addr,n)}function sm(e,t){let n=gf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cm(e,t){let n=gf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function lm(e,t){let n=gf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function um(e,t){e.uniform1iv(this.addr,t)}function dm(e,t){e.uniform2iv(this.addr,t)}function fm(e,t){e.uniform3iv(this.addr,t)}function pm(e,t){e.uniform4iv(this.addr,t)}function mm(e,t){e.uniform1uiv(this.addr,t)}function hm(e,t){e.uniform2uiv(this.addr,t)}function gm(e,t){e.uniform3uiv(this.addr,t)}function _m(e,t){e.uniform4uiv(this.addr,t)}function eh(e,t,n){let r=this.cache,i=t.length,a=tp(n,i),o;_f(r,a)||(e.uniform1iv(this.addr,a),ep(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sf:of;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function th(e,t,n){let r=this.cache,i=t.length,a=tp(n,i);_f(r,a)||(e.uniform1iv(this.addr,a),ep(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lf,a[e])}function nh(e,t,n){let r=this.cache,i=t.length,a=tp(n,i);_f(r,a)||(e.uniform1iv(this.addr,a),ep(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||uf,a[e])}function rh(e,t,n){let r=this.cache,i=t.length,a=tp(n,i);_f(r,a)||(e.uniform1iv(this.addr,a),ep(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cf,a[e])}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return np;case 35664:return rp;case 35665:return ip;case 35666:return ap;case 35674:return op;case 35675:return sp;case 35676:return cp;case 5124:case 35670:return lp;case 35667:case 35671:return up;case 35668:case 35672:return dp;case 35669:case 35673:return fp;case 5125:return pp;case 36294:return mp;case 36295:return hp;case 36296:return gp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return nm}}(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return rm;case 35664:return im;case 35665:return am;case 35666:return om;case 35674:return sm;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return hm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return eh;case 35679:case 36299:case 36307:return th;case 35680:case 36300:case 36308:case 36293:return nh;case 36289:case 36303:case 36311:case 36292:return rh}}(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function ch(e,t){e.seq.push(t),e.map[t.id]=t}function lh(e,t,n){let r=e.name,i=r.length;for(sh.lastIndex=0;;){let a=sh.exec(r),o=sh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ch(n,l===void 0?new ih(s,e,t):new ah(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new oh(s),ch(n,e)),n=e}}}var uh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fh=37297,ph=0,mh=new Y;function hh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var gh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_h=new K;function eg(e){return e!==``}function tg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ng(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ig(e){return e.replace(rg,og)}var ag=new Map;function og(e,t){let n=Q[t];if(n===void 0){let e=ag.get(t);if(e!==void 0)n=Q[e],gi(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return ig(n)}var sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cg(e){return e.replace(sg,lg)}function lg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ug(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var dg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},fg={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},pg={302:`ENVMAP_MODE_REFRACTION`},mg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return dg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:fg[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:pg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:mg[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(eg).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(eg).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(eg).join(`
`)).length>0&&(_+=`
`)):(g=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(eg).join(`
`),_=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=gh[t];return n===void 0?(gi(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=function(e){ae._getMatrix(mh,ae.workingColorSpace,e);let t=`mat3( ${mh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(e)){case tc:return[t,`LinearTransferOETF`];case j:return[t,`sRGBTransferOETF`];default:return gi(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ae.getLuminanceCoefficients(_h),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_h.x.toFixed(4)}, ${_h.y.toFixed(4)}, ${_h.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(eg).join(`
`)),o=ig(o),o=tg(o,n),o=ng(o,n),s=ig(s),s=tg(s,n),s=ng(s,n),o=cg(o),s=cg(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=dh(i,i.VERTEX_SHADER,y),S=dh(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=hh(i,x,`vertex`),n=hh(i,S,`fragment`);ui(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):gi(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new uh(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,fh)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ph++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var gg=0,_g=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e_(e),t.set(e,n)),n}},e_=class{constructor(e){this.id=gg++,this.code=e,this.usedTimes=0}};function t_(e,t,n,r,i,a){let o=new ea,s=new _g,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&gi(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,ee;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=iu[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,ee=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=h.isInstancedMesh===!0,ie=h.isBatchedMesh===!0,j=!!i.map,M=!!i.matcap,oe=!!S,N=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,et=i.sheen>0,tt=i.transmission>0,nt=pe&&!!i.anisotropyMap,rt=me&&!!i.clearcoatMap,F=me&&!!i.clearcoatNormalMap,it=me&&!!i.clearcoatRoughnessMap,at=_e&&!!i.iridescenceMap,ot=_e&&!!i.iridescenceThicknessMap,st=et&&!!i.sheenColorMap,ct=et&&!!i.sheenRoughnessMap,lt=!!i.specularMap,ut=!!i.specularColorMap,dt=!!i.specularIntensityMap,I=tt&&!!i.transmissionMap,ft=tt&&!!i.thicknessMap,pt=!!i.gradientMap,L=!!i.alphaMap,R=i.alphaTest>0,mt=!!i.alphaHash,z=!!i.extensions,B=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(B=e.toneMapping);let ht={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ie,batchingColor:ie&&h._colorsTexture!==null,instancing:re,instancingColor:re&&h.instanceColor!==null,instancingMorph:re&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:M,envMap:oe,envMapMode:oe&&S.mapping,envMapCubeUVHeight:C,aoMap:N,lightMap:se,bumpMap:ce,normalMap:P,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:nt,clearcoat:me,clearcoatMap:rt,clearcoatNormalMap:F,clearcoatRoughnessMap:it,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:at,iridescenceThicknessMap:ot,sheen:et,sheenColorMap:st,sheenRoughnessMap:ct,specularMap:lt,specularColorMap:ut,specularIntensityMap:dt,transmission:tt,transmissionMap:I,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:R,alphaHash:mt,combine:i.combine,mapUv:j&&m(i.map.channel),aoMapUv:N&&m(i.aoMap.channel),lightMapUv:se&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:P&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:ue&&m(i.emissiveMap.channel),metalnessMapUv:de&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:nt&&m(i.anisotropyMap.channel),clearcoatMapUv:rt&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:F&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:st&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ct&&m(i.sheenRoughnessMap.channel),specularMapUv:lt&&m(i.specularMap.channel),specularColorMapUv:ut&&m(i.specularColorMap.channel),specularIntensityMapUv:dt&&m(i.specularIntensityMap.channel),transmissionMapUv:I&&m(i.transmissionMap.channel),thicknessMapUv:ft&&m(i.thicknessMap.channel),alphaMapUv:L&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(P||pe),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(j||L),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:B,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&ae.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&ae.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:z&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(z&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=iu[t];n=le.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new hg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function n_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function r_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||r_),r.length>1&&r.sort(t||i_),i.length>1&&i.sort(t||i_)}}}function o_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new a_,e.set(t,[i])):n>=r.length?(i=new a_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function s_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new T};break;case`SpotLight`:n={position:new K,direction:new K,color:new T,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new T,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new T,groundColor:new T};break;case`RectAreaLight`:n={color:new T,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var c_=0;function l_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u_(e){let t=new s_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new as};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new as,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new gt,o=new gt;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(l_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=c_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function d_(e){let t=new u_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function f_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d_(e),t.set(n,[a])):r>=i.length?(a=new d_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p_=`void main() {
gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
const float samples = float( VSM_SAMPLES );
float mean = 0.0;
float squared_mean = 0.0;
float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
for ( float i = 0.0; i < samples; i ++ ) {
float uvOffset = uvStart + i * uvStride;
#ifdef HORIZONTAL_PASS
vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
mean += distribution.x;
squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
#else
float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
mean += depth;
squared_mean += depth * depth;
#endif
}
mean = mean / samples;
squared_mean = squared_mean / samples;
float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h_=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],g_=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],__=new gt,e1=new K,t1=new K;function n1(e,t,n){let r=new _a,i=new as,a=new as,o=new _o,s=new it,c=new fa,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new L({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new as},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new et;m.setAttribute(`position`,new ua(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(gi(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){gi(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){gi(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new cr(i.x,i.y,{format:_s,type:_r,minFilter:or,magFilter:or,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new gn(i.x,i.y,oa),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=se,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ge,d.map.depthTexture.magFilter=ge}else l.isPointLight?(d.map=new pd(i.x),d.map.depthTexture=new ne(i.x,rr)):(d.map=new cr(i.x,i.y),d.map.depthTexture=new gn(i.x,i.y,rr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=se,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=or,d.map.depthTexture.magFilter=or):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ge,d.map.depthTexture.magFilter=ge);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),e1.setFromMatrixPosition(l.matrixWorld),e.position.copy(e1),t1.copy(e.position),t1.add(h_[t]),e.up.copy(g_[t]),e.lookAt(t1),e.updateMatrixWorld(),n.makeTranslation(-e1.x,-e1.y,-e1.z),__.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(__,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(i.x,i.y,{format:_s,type:_r}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function r1(e,t){let n=new function(){let t=!1,n=new _o,r=null,i=new _o(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,o=null,s=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=s;s=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=a[t]),o!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}o=t}},setLocked:function(e){n=e},setClear:function(t){s!==t&&(s=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,o=null,s=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},o=new WeakMap,s=new WeakMap,c={},l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new T(0,0,0),C=0,w=!1,E=null,D=null,O=null,k=null,A=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),te=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),te=ne>=1);let ie=null,j={},ae=e.getParameter(e.SCISSOR_BOX),M=e.getParameter(e.VIEWPORT),oe=new _o().fromArray(ae),N=new _o().fromArray(M);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),P(e.CULL_FACE),fe(0);function P(t){c[t]!==!0&&(e.enable(t),c[t]=!0)}function le(t){c[t]!==!1&&(e.disable(t),c[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(le(e.BLEND),m=!1);else if(m===!1&&(P(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ui(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ui(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ui(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ui(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(ue[n],ue[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function pe(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function me(t){t===0?le(e.CULL_FACE):(P(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function he(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(k!==n||A!==i)&&(k=n,A=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:le,bindFramebuffer:function(t,n){return u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,t===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==O&&(te&&e.lineWidth(t),O=t)},setPolygonOffset:he,setScissorTest:function(t){t?P(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),ie!==t&&(e.activeTexture(t),ie=t)},bindTexture:function(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ee-1:ie);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ui(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ui(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ui(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ui(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){let r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=s.get(n).get(t);o.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),o.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ui(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ui(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ui(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ui(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ui(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ui(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},l={},ie=null,j={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new T(0,0,0),C=0,w=!1,E=null,D=null,O=null,k=null,A=null,oe.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function i1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new as,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):li(`canvas`)}function g(e,t,n){let r=1,i=ue(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),gi(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&gi(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];gi(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||gi(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tc:ae.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,gi(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(t){let n=t.target;n.removeEventListener(`dispose`,w),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let E=0;function D(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)gi(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)gi(`WebGLRenderer: Texture marked for update but image is incomplete`);else{re(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let O={[pa]:e.REPEAT,[lt]:e.CLAMP_TO_EDGE,[ca]:e.MIRRORED_REPEAT},k={[ge]:e.NEAREST,[st]:e.NEAREST_MIPMAP_NEAREST,[nt]:e.NEAREST_MIPMAP_LINEAR,[or]:e.LINEAR,[rc]:e.LINEAR_MIPMAP_NEAREST,[ps]:e.LINEAR_MIPMAP_LINEAR},A={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ee(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&gi(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,O[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,O[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,O[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,k[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,k[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,A[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function te(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ne(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=te(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ae.getPrimaries(ae.workingColorSpace),r=o.colorSpace===``?null:ae.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=le(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ee(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===tr,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ne(n.start,r.width,4),c=ne(t.start,r.width,4);n.start<=i+1&&a===c&&ne(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=ni(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else gi(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?gi(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=ni(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=ue(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=ue(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ie(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function j(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function M(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ee(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else D(i.depthTexture,0);let u=l.__webglTexture,d=ce(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)M(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?M(i.__webglFramebuffer[0],t,0):M(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),j(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),j(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let N=[],se=[];function ce(e){return Math.min(i.maxSamples,e.samples)}function P(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ae.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&gi(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ui(`WebGLTextures: Unsupported texture color space:`,n)),t}function ue(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=E;return e>=i.maxTextures&&gi(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),E+=1,e},this.resetTextureUnits=function(){E=0},this.getTextureUnits=function(){return E},this.setTextureUnits=function(e){E=e},this.setTexture2D=D,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=te(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ae.getPrimaries(ae.workingColorSpace),r=o.colorSpace===``?null:ae.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=le(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h),O;if(ee(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?gi(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ue(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ie(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&oe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&P(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),j(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ee(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ie(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ie(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ee(c,a),ie(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ee(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ie(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ie(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&oe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(P(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(N.length=0,se.length=0,N.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(N.push(l),se.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,se)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,N))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=P,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function a1(e,t){return{convert:function(n,r=``){let i,a=ae.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,c1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new L({vertexShader:o1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new y(new sc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l1=class extends ns{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new c1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new as,C=null,w=null,T=new fe;T.viewport=new _o;let E=new fe;E.viewport=new _o;let D=[T,E],O=new ma,k=null,A=null;function te(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new oi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new oi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new oi,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&gi(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&gi(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?tr:se,a=_.stencil?er:rr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new cr(d.textureWidth,d.textureHeight,{format:mo,type:q,depthTexture:new gn(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new cr(f.framebufferWidth,f.framebufferHeight,{format:mo,type:q,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let ie=new K,j=new K;function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ae(O,i);for(let e=0;e<a.length;e++)ae(a[e],i);a.length===2?function(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),j.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(j),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ee*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let M=null,oe=new nu;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new fe,o.layers.enable(n),o.viewport=new _o,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new os,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}M&&M(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){M=e},this.dispose=function(){}}},u1=new gt,d1=new Y;d1.set(-1,0,0,0,1,0,0,0,1);function f1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(d1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function p1(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?gi(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):gi(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return ui(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var m1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),h1=null,g1=class{constructor(e={}){let{canvas:t=ci(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=q}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([oe,_t,at]),g=new Set([q,rr,so,er,dt,D]),_=new Uint32Array(4),v=new Int32Array(4),y=new K,b=null,x=null,S=[],C=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null,ee=null,te=null,ne=null;this._outputColorSpace=w;let re=0,ie=0,j=null,M=-1,N=null,se=new _o,ce=new _o,P=null,le=new T(0),ue=0,de=t.width,fe=t.height,pe=1,me=null,he=null,ge=new _o(0,0,de,fe),_e=new _o(0,0,de,fe),et=!1,tt=new _a,nt=!1,rt=!1,F=new gt,it=new K,ot=new _o,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function ut(){return j===null?pe:1}let I=n;function ft(e,n){return t.getContext(e,n)}let pt,L,R,mt,z,B,ht,V,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,tr,!1),t.addEventListener(`webglcontextrestored`,nr,!1),t.addEventListener(`webglcontextcreationerror`,ir,!1),I===null){let t=`webgl2`;if((I=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gn()}catch(e){throw t.removeEventListener(`webglcontextlost`,tr,!1),t.removeEventListener(`webglcontextrestored`,nr,!1),t.removeEventListener(`webglcontextcreationerror`,ir,!1),ui(`WebGLRenderer: `+e.message),e}function gn(){pt=new hd(I),pt.init(),pn=new a1(I,pt),L=new du(I,pt,e,pn),R=new r1(I,pt),L.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),ee=I.createFramebuffer(),te=I.createFramebuffer(),ne=I.createFramebuffer(),mt=new ef(I),z=new n_,B=new i1(I,pt,R,z,L,pn,mt),ht=new md(O),V=new ru(I),mn=new lu(I,V),en=new gd(I,V,mt,mn),tn=new nf(I,en,V,mn,mt),un=new tf(I,L,B),sn=new fu(z),nn=new t_(O,ht,pt,L,mn,sn),rn=new f1(O,z),an=new o_,on=new f_(pt),ln=new cu(O,ht,R,tn,p,s),cn=new n1(O,tn,L),hn=new p1(I,mt,L,R),dn=new uu(I,pt,mt),fn=new _d(I,pt,mt),mt.programs=nn.programs,O.capabilities=L,O.extensions=pt,O.properties=z,O.renderLists=an,O.shadowMap=cn,O.state=R,O.info=mt}m!==1009&&(E=new af(m,t.width,t.height,o,r,i));let _n=new l1(O,I);function tr(e){e.preventDefault(),pi(`WebGLRenderer: Context Lost.`),k=!0}function nr(){pi(`WebGLRenderer: Context Restored.`),k=!1;let e=mt.autoReset,t=cn.enabled,n=cn.autoUpdate,r=cn.needsUpdate,i=cn.type;gn(),mt.autoReset=e,cn.enabled=t,cn.autoUpdate=n,cn.needsUpdate=r,cn.type=i}function ir(e){ui(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ar(e){let t=e.target;t.removeEventListener(`dispose`,ar),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){nn.releaseProgram(e)}),e.isShaderMaterial&&nn.releaseShaderCache(e))})(e),z.remove(e)}(t)}function H(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),nt===!0&&sn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ni(e,t,r),e.side=0,e.needsUpdate=!0,ni(e,t,r),e.side=2):ni(e,t,r)}this.xr=_n,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){_n.isPresenting?gi(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)ui(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){gi(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),R.viewport(se.copy(ge).multiplyScalar(pe).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),R.scissor(ce.copy(_e).multiplyScalar(pe).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){R.setScissorTest(et=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(ln.getClearColor())},this.setClearColor=function(){ln.setClearColor(...arguments)},this.getClearAlpha=function(){return ln.getClearAlpha()},this.setClearAlpha=function(){ln.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=h.has(t)}if(e){let e=j.texture.type,t=g.has(e),n=ln.getClearColor(),r=ln.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tr,!1),t.removeEventListener(`webglcontextrestored`,nr,!1),t.removeEventListener(`webglcontextcreationerror`,ir,!1),ln.dispose(),an.dispose(),on.dispose(),z.dispose(),ht.dispose(),tn.dispose(),mn.dispose(),hn.dispose(),nn.dispose(),_n.dispose(),_n.removeEventListener(`sessionstart`,ur),_n.removeEventListener(`sessionend`,dr),fr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=st),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?O.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ae.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(nt===!0&&(rt===!0||e!==N)){let t=e===N&&r.id===M;sn.setState(r,e,t)}let S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?S=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==sn.numPlanes||v.numIntersection!==sn.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,v.__version=r.version);let C=v.currentProgram;S===!0&&(C=ni(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),k=v.uniforms;if(R.useProgram(C.program)&&(E=T=w=!0),r.id!==M&&(M=r.id,T=!0),v.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,T=!0)}if(w||N!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(I,`projectionMatrix`,e.projectionMatrix),D.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(I,it.setFromMatrixPosition(e.matrixWorld)),L.logarithmicDepthBuffer&&D.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,E=T=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&D.setValue(I,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&D.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&D.setValue(I,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&D.setValue(I,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){D.setOptional(I,i,`bindMatrix`),D.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(I,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(D.setOptional(I,i,`batchingTexture`),D.setValue(I,`batchingTexture`,i._matricesTexture,B),D.setOptional(I,i,`batchingIdTexture`),D.setValue(I,`batchingIdTexture`,i._indirectTexture,B),D.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(I,`batchingColorTexture`,i._colorsTexture,B));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&un.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(h1===null&&(h1=new ho(m1,16,16,_s,_r),h1.name=`DFG_LUT`,h1.minFilter=or,h1.magFilter=or,h1.wrapS=lt,h1.wrapT=lt,h1.generateMipmaps=!1,h1.needsUpdate=!0),h1)),T){if(D.setValue(I,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,E),a&&r.fog===!0&&rn.refreshFogUniforms(k,a),rn.refreshMaterialUniforms(k,r,pe,fe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}uh.upload(I,ri(v),k,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(uh.upload(I,ri(v),k,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(I,`center`,i.center),D.setValue(I,`modelViewMatrix`,i.modelViewMatrix),D.setValue(I,`normalMatrix`,i.normalMatrix),D.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];hn.update(n,C),hn.bind(n,C)}}return C}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=en.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mn.setup(i,r,s,n,c);let h,g=dn;if(c!==null&&(h=V.get(c),(g=fn).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ut()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?V.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),x=on.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),A!==null&&A.updateLights(x.state.lightsArray),rt=this.localClippingEnabled,(nt=sn.init(this.clippingPlanes,rt))===!0&&sn.setGlobalState(this.clippingPlanes,t),A!==null&&cn.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),x=C.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let sr=null;function ur(){fr.stop()}function dr(){fr.start()}let fr=new nu;function pr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(tt)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(F);let i=tn.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ot.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(tt))){let i=tn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(F)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ot.z,s,t)}}else a.visible&&b.push(e,i,a,n,ot.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pr(i[e],t,n,r)}function mr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),nt===!0&&sn.setGlobalState(O.clippingPlanes,n),r&&R.viewport(se.copy(r)),i.length>0&&ei(i,t,n),a.length>0&&ei(a,t,n),o.length>0&&ei(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function hr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?_r:q,minFilter:ps,samples:Math.max(4,L.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(le),(ue=O.getClearAlpha())<1&&O.setClearColor(0xffffff,.5),O.clear(),ct&&ln.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),nt===!0&&sn.setGlobalState(O.clippingPlanes,r),ei(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ti(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}O.setRenderTarget(s,c,l),O.setClearColor(le,ue),d!==void 0&&(r.viewport=d),O.toneMapping=u}function ei(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ti(o,t,n,s,l,c)}}function ti(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function ni(e,t,n){t.isScene!==!0&&(t=st);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=nn.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=nn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ar),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ii(e,s),d}else s.uniforms=nn.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,O),d=nn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=sn.uniform),ii(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function ri(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=uh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ii(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ai(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=L.textureFormatReadable(e.format),t.__typeReadable=L.textureTypeReadable(e.type)),t}fr.setAnimationLoop(function(e){sr&&sr(e)}),typeof self<`u`&&fr.setContext(self),this.setAnimationLoop=function(e){sr=e,_n.setAnimationLoop(e),e===null?fr.stop():fr.start()},_n.addEventListener(`sessionstart`,ur),_n.addEventListener(`sessionend`,dr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ui(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;A!==null&&A.renderStart(e,t);let n=_n.enabled===!0&&_n.isPresenting===!0,r=E!==null&&(j===null||n)&&E.begin(O,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_n.enabled===!0&&_n.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(_n.cameraAutoUpdate===!0&&_n.updateCamera(t),t=_n.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,j),x=on.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),F.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),tt.setFromProjectionMatrix(F,aa,t.reversedDepth),rt=this.localClippingEnabled,nt=sn.init(this.clippingPlanes,rt),b=an.get(e,S.length),b.init(),S.push(b),_n.enabled===!0&&_n.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&pr(e,t,-1/0,O.sortObjects)}pr(e,t,0,O.sortObjects),b.finish(),A!==null&&A.updateLights(x.state.lightsArray),O.sortObjects===!0&&b.sort(me,he),(ct=_n.enabled===!1||_n.isPresenting===!1||_n.hasDepthSensing()===!1)&&ln.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),nt===!0&&sn.beginShadows();let i=x.state.shadowsArray;if(cn.render(i,e,t),nt===!0&&sn.endShadows(),(r&&E.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hr(n,r,e,i[t]);ct&&ln.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mr(b,e,n,n.viewport)}}else r.length>0&&hr(n,r,e,t),ct&&ln.render(e),mr(b,e,t)}j!==null&&ie===0&&(B.updateMultisampleRenderTarget(j),B.updateRenderTargetMipmap(j)),r&&E.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),mn.resetDefaultState(),M=-1,N=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),nt===!0&&sn.setGlobalState(O.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,A!==null&&A.renderEnd()},this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),P=e.scissorTest,R.viewport(se),R.scissor(ce),R.setScissorTest(P),M=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),P=e.scissorTest}else se.copy(ge).multiplyScalar(pe).floor(),ce.copy(_e).multiplyScalar(pe).floor(),P=et;if(n!==0&&(r=ee),R.bindFramebuffer(I.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(se),R.scissor(ce),R.setScissorTest(P),i){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}M=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ui(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){R.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ai(o);if(u.__formatReadable===!1){ui(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ui(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,pn.convert(c),pn.convert(l),a)}finally{let e=j===null?null:z.get(j).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=ai(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,pn.convert(l),pn.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=j===null?null:z.get(j).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hi(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pn.convert(t.format),_=pn.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=I.TEXTURE_2D),R.activeTexture(I.TEXTURE0),R.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(I.UNPACK_ROW_LENGTH),b=R.getParameter(I.UNPACK_IMAGE_HEIGHT),x=R.getParameter(I.UNPACK_SKIP_PIXELS),S=R.getParameter(I.UNPACK_SKIP_ROWS),C=R.getParameter(I.UNPACK_SKIP_IMAGES);R.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(I.UNPACK_SKIP_PIXELS,l),R.pixelStorei(I.UNPACK_SKIP_ROWS,u),R.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,o,s,f,p,o,s,I.DEPTH_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(I.READ_FRAMEBUFFER,te),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,o,s,f,p,o,s,I.COLOR_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(I.UNPACK_ROW_LENGTH,y),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(I.UNPACK_SKIP_PIXELS,x),R.pixelStorei(I.UNPACK_SKIP_ROWS,S),R.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&I.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){re=0,ie=0,j=null,R.reset(),mn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(e),t.unpackColorSpace=ae._getUnpackColorSpace()}},_1=new K,e0=class extends gs{herd;mode=`graze`;atBay=!1;weak=!1;known=0;t=N(2,8);tgt={x:0,z:0};vigil=0;kick=0;kickCd=2;slipCd=0;hits=0;top=12.4;panicY=0;down=!1;constructor(e,t,n,r,i){super(e,n?`stag`:`deer`,`deer`,r),this.herd=t,this.weak=i,this.top=i?9.3:N(12,13),i&&(this.rig.limp=0),this.scent(i?`weak`:`deer`);let a=new T(`#9a7c5b`).offsetHSL(N(-.01,.01),N(-.05,.05),N(-.05,.04));this.a.fur.u.uBase.value.copy(a),this.voice=r}think(e,t){if(!this.alive){this.wantSpeed=0;return}let n=this.herd,r=this.rig;this.kickCd-=e,this.kick-=e,this.slipCd-=e,r.want.feed=0,r.headLow=0,this.look(null);let i=this.speed;if(this.fallen>0){r.want.side=.55;return}r.want.side=0,this.sta=V(this.sta+e*(i>6?-(this.weak?.03:.008)*(1+(1-this.slow)*4.2):i>1&&n.state===`flee`?-(this.weak?.03:.008)*(1+(1-this.slow)*5):.03),0,1),this.onIce&&i>4&&this.slipCd<0&&(this.slipCd=1.1,Math.random()<(this.weak?.72:.22)&&(this.fallen=this.weak?2.6:1.5,this.sta=Math.max(0,this.sta-.34),this.env.sound.at(`icecrack`,this.pos,.7)));let a=null,o=1e9;for(let e of t){let t=F(e.pos,this.pos);t<o&&(o=t,a=e)}if(this.atBay){if(a){let e=a,i=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);if(this.kick<=0&&(this.wantYaw=this.yaw+V(G(i-this.yaw),-.55,.55)*1),this.look(e.rig.headPos),r.headLow=this.kick>0?1:.3,this.kickCd<0&&o<4.4&&Math.abs(G(i-this.yaw))<.8&&(this.kickCd=N(2.4,3.6),this.kick=.62,r.want.brace=1),this.kick>0&&this.kick<.12){r.want.brace=0,this.kick=0,r.want.rear=.55,this.env.after(.26,()=>r.want.rear=0);for(let e of t){let t=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);F(e.pos,this.pos)<3.1&&Math.abs(G(t-this.yaw))<.75&&!e.airborne&&n.onKick?.(e,this)}}}this.wantSpeed=0,o>26&&(this.atBay=!1,this.sta=.35)}else if(n.state===`flee`){this.mode=`flee`;let e=0,r=0;for(let n of t){let t=this.pos.x-n.pos.x,i=this.pos.z-n.pos.z,a=_(t,i);if(a>58)continue;let o=(1-a/58)**1.5*2.6/a*(n.rig.want.crouch>.5&&a>14?.3:1);e+=t*o,r+=i*o}let i=n.center,a=F(i,this.pos);e+=(i.x-this.pos.x)/Math.max(6,a)*.55+n.vx*.75,r+=(i.z-this.pos.z)/Math.max(6,a)*.55+n.vz*.75;for(let t of n.members)if(t!==this&&t.alive){let n=F(t.pos,this.pos);n<3&&n>.01&&(e+=(this.pos.x-t.pos.x)/n*.8,r+=(this.pos.z-t.pos.z)/n*.8)}let s=F(this.pos,n.home);s>n.range&&(e+=(n.home.x-this.pos.x)/s*(s/n.range-.8)*2.6,r+=(n.home.z-this.pos.z)/s*(s/n.range-.8)*2.6),this.panicY=Math.atan2(e,r);let c=this.panicY,l=c,u=-9;for(let e=-2;e<=2;e++){let t=c+e*.42,n=this.pos.x+Math.sin(t)*9,r=this.pos.z+Math.cos(t)*9,i=-Math.abs(e)*.22-_n(n,r)*(o<13?.35:1.4)-(fs(n,r)<.03?o<14?.1:.6:0);i>u&&(u=i,l=t)}this.wantYaw=l,this.wantSpeed=this.top*(this.weak?.55+.45*Math.min(1,this.sta*2.2):1)*(o>45?.6:1),this.sta<=.02&&o<16&&(this.atBay=!0,this.wantSpeed=0,n.onBay?.(this))}else if(n.alert>.38)this.mode=`watch`,this.wantSpeed=0,n.source&&(this.face(n.source),this.look(_1.set(n.source.x,this.pos.y+1,n.source.z))),this.vigil=1;else{if(this.vigil=Math.max(0,this.vigil-e*.4),(this.t-=e)<0){this.t=N(4,11);let e=Math.random();this.mode=e<.55?`graze`:e<.85?`walk`:`watch`;let t=N(6.28),r=N(5,n.spread)*(this.weak?1.35:1);this.tgt={x:n.graze.x+Math.sin(t)*r,z:n.graze.z+Math.cos(t)*r}}this.mode===`walk`?this.go(this.tgt,this.weak?.8:1.15,1.5)<2&&(this.mode=`graze`):(this.wantSpeed=0,r.want.feed=+(this.mode===`graze`),this.mode===`watch`&&(this.vigil=.6))}}},t0=class{env;home;members=[];state=`calm`;alert=0;center=new K;vx=0;vz=0;source=null;active=!0;spread=17;range=120;calmT=0;graze;onKick=null;onBay=null;onFlee=null;reason=`eye`;constructor(e,t,n,r=1){this.env=e,this.home=t,this.graze={...t};for(let i=0;i<n;i++){let a=i===0,o=!a&&i<=r,s=new e0(e,this,o,a?.95:o?1.08:i===n-1?.74:N(.9,1),a),c=i/n*6.28+N(.6),l=a?15:N(3,12);s.place(t.x+Math.sin(c)*l,t.z+Math.cos(c)*l,N(6.28)),this.members.push(s)}this.recenter()}get alive(){return this.members.filter(e=>e.alive)}recenter(){let e=0;this.center.set(0,0,0),this.vx=this.vz=0;for(let t of this.members)if(t.alive&&!t.atBay){let n=t.weak?.3:1;this.center.x+=t.pos.x*n,this.center.z+=t.pos.z*n,this.vx+=Math.sin(t.yaw)*t.speed*n,this.vz+=Math.cos(t.yaw)*t.speed*n,e+=n}if(e){this.center.multiplyScalar(1/e);let t=_(this.vx,this.vz)||1;this.vx/=t,this.vz/=t}this.center.y=this.members[0]?.pos.y||0}near=[];foes=[];why=`eye`;sense(e,t){let n=0,r=W.uWind.value,i=_(r.x,r.z);for(let r of this.members){if(!r.alive)continue;let i=e.pos.x-r.pos.x,a=e.pos.z-r.pos.z,o=_(i,a);if(o>75)continue;let s=Math.cos(G(Math.atan2(i,a)-r.yaw)),c=r.mode===`graze`?.35:1;n=Math.max(n,(1-o/75)**1.35*V(.35+s,.05,1.2)*c*(1-t*.78)*(.25+Math.min(1,e.speed/4)))}let a=this.center.x-e.pos.x,o=this.center.z-e.pos.z,s=_(a,o),c=i>.2?(a*r.x+o*r.z)/(s*i):0,l=s<95?V((c-.45)*2,0,1)*(1-s/95)*.9*Math.min(1,i/2):0,u=e.speed>4.5?Math.max(0,1-s/58)*.7:0,d=Math.max(n,l,u);return this.why=d===l&&d>.02?`gust`:d===u&&d>.02?`ear`:`eye`,d}update(e,t){if(this.recenter(),!this.active){for(let t of this.members)t.think(e,[]);return}let n=0,r=this.near;r.length=0;for(let e of t)F(e.w.pos,this.center)<130&&r.push(e);for(let e of r){let t=this.sense(e.w,e.stealth);if(t>n){n=t;let r=this.source||={x:0,z:0};r.x=e.w.pos.x,r.z=e.w.pos.z,this.reason=this.why}}if(this.state===`calm`){this.alert=V(this.alert+(n>.05?n*.62:-.1)*e,0,1);let t=99;for(let e of r)for(let n of this.members)if(n.alive){let r=F(n.pos,e.w.pos);r<t&&(t=r)}(this.alert>=1||t<7)&&(this.state=`flee`,this.alert=1,this.calmT=0,this.onFlee?.())}else{let t=200;for(let e of r){let n=F(e.w.pos,this.center);n<t&&(t=n)}let n=this.members.some(e=>e.atBay);this.calmT=t>62&&!n?this.calmT+e:0,this.calmT>6&&(this.state=`calm`,this.alert=.36,this.graze={x:this.center.x,z:this.center.z})}let i=this.foes;i.length=r.length;for(let e=0;e<r.length;e++)i[e]=r[e].w;for(let t of this.members)t.think(e,i)}remove(){for(let e of this.members)e.remove();this.members=[]}},n0=class extends gs{far=0;stuck=0;resolve=1;focus=null;state=`come`;t=0;hero=null;bluff=!1;stagger=0;cd=3;food;away=!0;eating=!1;charging=!1;onHit=null;onNip=null;onRoar=null;left=[.66,.33];onLeave=null;floor=0;constructor(e,t){super(e,`bear`,`bear`,1.24),this.food=t,this.scent(`bear`),this.gone=!1,this.a.fur.u.uFoe.value=1}riseT=0;rise(e){this.riseT=e}enter(e,t){this.place(e,t,Math.atan2(this.food.x-e,this.food.z-t)),this.away=!1,this.ghost=!1,this.state=this.hero?`press`:`come`,this.t=9,this.cd=0}nip(e,t){this.away||this.state===`leave`||(this.resolve=Math.max(Math.min(this.floor,this.resolve),this.resolve-t),this.onNip?.(),(this.state===`eat`||Math.random()<.5)&&(this.focus=e,this.state!==`charge`&&(this.state=`warn`,this.t=.55)),this.env.sound.at(`growl`,this.pos,.9))}daunt(e){this.away||(this.resolve=Math.max(Math.min(this.floor,this.resolve),this.resolve-e))}speedDown(){this.wantSpeed=0,this.rig.speed*=.25}think(e,t){let n=this.rig;if(this.t-=e,this.cd-=e,this.stagger-=e,this.eating=!1,this.charging=!1,this.away){this.wantSpeed=0;return}if(this.riseT>0){this.riseT-=e,this.wantSpeed=0,n.want.rear=this.riseT>.35?.95:0,n.jaw=.85;return}let r=t.filter(e=>e.alive),i=F(this.pos,this.food);if(n.want.feed=0,n.headLow=0,this.state!==`leave`&&(this.resolve<=0||this.left.length&&this.resolve<this.left[0])){let e=this.resolve<=0;e||this.left.shift(),this.state=`leave`,this.far=i,this.stuck=0,n.want.rear=0,this.t=14,this.onLeave?.(e)}(!this.focus||!this.focus.alive||F(this.focus.pos,this.pos)>16)&&(this.focus=r.slice().sort((e,t)=>F(e.pos,this.pos)-F(t.pos,this.pos))[0]||null);for(let t of r){let n=t.pos.x-this.pos.x,r=t.pos.z-this.pos.z,i=_(n,r);if(i<1.3&&i>.01&&!t.airborne){let a=Math.min(1.3-i,e*6)/i;t.pos.x+=n*a,t.pos.z+=r*a}}let a=this.focus,o=a?F(a.pos,this.pos):99,s=this.hero,c=s&&s.alive?F(s.pos,this.pos):99;switch((this.state===`come`||this.state===`eat`)&&this.cd<-1&&c<30&&s.stun<=0&&(this.state=`press`,this.t=6),this.state){case`press`:if(!s||c>64||this.t<=0){this.state=`come`,this.cd=2;break}this.focus=s,this.go(s.pos,c>12?7.4+V((c-14)*.4,0,5):5.6,5),this.look(s.rig.headPos),n.headLow=.4,c<7.6&&(this.state=`warn`,this.t=1.2,this.onRoar?.());break;case`come`:this.go(this.food,3.4,2.4),a&&this.look(a.rig.headPos),i<3&&(this.state=`eat`),o<7&&this.cd<0&&(this.state=`warn`,this.t=1.5,this.onRoar?.());break;case`eat`:this.go(this.food,2.6,2),i<3&&(this.face(this.food),n.want.feed=1,this.eating=!0),o<5.5&&this.cd<0&&(this.state=`warn`,this.t=1.25,this.onRoar?.());break;case`warn`:this.wantSpeed=0,a&&(this.face(a.pos),this.look(a.rig.headPos)),n.want.rear=this.t>.35?.9:0,n.jaw=.8,this.t<=0&&(n.want.rear=0,this.state=`charge`,this.t=1.55,a&&(this.wantYaw=Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)));break;case`charge`:if(this.charging=!0,this.bluff&&a&&o<3.9){this.bluff=!1,this.charging=!1,this.state=`recover`,this.t=3,this.cd=3.5,this.speedDown(),this.onRoar?.(),this.wantYaw=Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)+2.5;break}a&&this.t>.5&&(this.wantYaw=this.yaw+V(G(Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)-this.yaw),-1.5*e*2.2,1.5*e*2.2)*4),this.wantSpeed=9.4,n.jaw=.7;for(let e of r){let t=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);F(e.pos,this.pos)<2.15&&Math.abs(G(t-this.yaw))<.95&&!e.airborne&&e.stun<=0&&(this.onHit?.(e),this.t=Math.min(this.t,.1))}this.t<=0&&(this.state=`recover`,this.t=N(1.5,2.3),this.cd=N(3.2,5));break;case`recover`:this.wantSpeed=0,n.want.shake=this.t>.9&&this.t<1.3?.7:0,this.t<=0&&(n.want.shake=0,this.state=`come`);break;case`leave`:{let t=Math.atan2(this.pos.x-this.food.x,this.pos.z-this.food.z);this.wantYaw=t,this.wantSpeed=5.2,i>this.far+.6?(this.far=i,this.stuck=0):(this.stuck+=e)>3&&(this.ghost=!0),(i>44||this.t<0)&&(this.away=!0,this.state=`away`,this.wantSpeed=0)}}}},r0=[],i0=[],a0=e=>({x:tn[e][0],z:tn[e][1]}),o0=(e,t,n,r,i,a,o=40,s=.7)=>(c,l,u)=>{let d=l*l*(3-2*l),f=t+(n-t)*d,p=r+(i-r)*d,m=e();u.pos.set(m.x+Math.sin(f)*p,m.y+a,m.z+Math.cos(f)*p),u.look.set(m.x,m.y+s,m.z),u.fov=o},s0=(e,t)=>{let n=new K;return()=>n.set((e.pos.x+t.pos.x)/2,(e.pos.y+t.pos.y)/2,(e.pos.z+t.pos.z)/2)},c0=class{g;t=0;step=``;st=0;title=``;T=null;stat=mt();gT=N(8,14);gN=0;constructor(e){this.g=e}update(e){this.t+=e,this.st+=e,this.T&&this.outing(e),this.tick(e)}go(e){this.step=e,this.st=0,this.g.hud.hand(``)}onHowl(e){}onOrder(e,t=!1){}onHit(e,t){}onGrab(e){}onPupFall(e){}end(){}takeHowl(){return!1}act(){return null}onAct(){}onLand(){}pounceHint(){return null}wantsOrder(e){return this.g.hud.asks===e}ready(){return!!(this.act()||this.canDig())}skill(){let e=this.g;return this.act()||(this.canDig()?`dig`:e.actKind===`carry`||e.pups.some(t=>t.inWater>0&&F(t.pos,e.player.pos)<3.6)?`carry`:`pounce`)}get halt(){return!1}get pace(){return 4.6}lying=!1;prey(){return r0}struck(e,t,n){}cozy(){return!0}lead(){return this.g.goal}get feat(){return 0}get escort(){return!0}get lean(){return!1}get shieldingPup(){return!1}get approach(){return!1}get nosy(){return!!this.T}get shove(){return!1}get rest(){return!1}keys(){return i0}get guide(){return!1}get gaze(){return this.escort}marks(){}get wary(){return null}outing(e){let t=this.g,n=this.T;if(t.inCine||/^(over|down|feast)$/.test(this.step))return;this.stat.t+=e,this.stat.cold=Math.min(this.stat.cold,t.warmth);let r=this.cache;if(r&&r.n<3&&(r.c.a.fur.u.uSnow.value=.9-r.n*.28),n.mods.includes(`gale`)){this.gT-=e;let n=this.gT<0;t.gust=V(t.gust+e*(n?.5:-.4),0,.85),n&&this.gT<-8&&(this.gT=N(16,24),this.gN++||t.note(`gale`)),n&&t.gust>.3&&t.once(`gale`,()=>t.hud.cue(`shelter`))}}cache=null;bury(){if(this.stat.extra)return;let e=this.g,t=e.player.pos,n=fr(this.T.seed+77),r=[...e.extra,...e.herd?.members||[]].map(e=>e.pos);for(let i=0;i<80;i++){let i=n()*6.28,a=48+n()*34,o={x:t.x+Math.sin(i)*a,z:t.z+Math.cos(i)*a};if(dr(o.x,o.z)<8||_(o.x,o.z)>380||Math.abs(U(o.x,o.z)-t.y)>9||r.some(e=>F(e,o)<26)||e.stage.forest.shelter(o.x,o.z,e.wind)>.9)continue;let s=new gs(e.env,`deer`,`deer`,.92);s.ghost=!0,s.place(o.x,o.z,n()*6.28),s.alive=!1,s.rig.want.side=1,s.a.fur.u.uSnow.value=.9,e.extra.push(s),this.cache={p:o,n:0,c:s};let c=e.stage.scent.add(`kill`);e.stage.scent.lay(c,[[t.x+Math.sin(i+.5)*9,t.z+Math.cos(i+.5)*9],[t.x+Math.sin(i+.16)*a*.5,t.z+Math.cos(i+.16)*a*.5],[o.x,o.z]],230,120);return}}canDig(){let e=this.cache;return e&&e.n<3&&F(e.p,this.g.player.pos)<2.8?`dig`:null}dig(){let e=this.g,t=this.cache,n=e.player;t.n=e.guide?3:t.n+1,n.face(t.p),n.rig.want.feed=1,n.rig.want.shake=.5,e.after(.35,()=>{n.rig.want.shake=0,n.rig.want.feed=0}),e.stage.puffs.burst(t.c.pos,12,2.4,.7,.75),e.sound.at(`deep`+(t.n%2+1),t.p,.8),e.buzz(14),t.n>=3&&(e.coach.did(`dig`),this.stat.extra=2,e.food=Math.min(1,e.food+.2),e.track(X.run?.cp||0),e.sound.play(`chime`,.5),e.hud.toast(`@meat|+2`),e.note(`cache`))}dress(e){let t=this.g;t.stage.sky.set(e.sky),t.snowAmt=e.sky===`fog`?.14:e.mods.includes(`deep`)?.55:.24,t.sound.mood(`calm`);let n=e.seed%628/100,r=e.mods.includes(`gale`)?3.4:2.4;t.wind.set(Math.sin(n)*r,0,Math.cos(n)*r),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`,`stalk`,`cmd`]);let i=lo(e)||_i(e)?io[11]:e.story&&io[e.story]||ia[e.type];i&&(t.snowAmt=0,t.stage.spring.season(...i),t.stage.spring.flow(.9),t.sound.mood(`spring`))}},l0={x:-208,z:-74},u0={x:-189,z:9},d0=class extends c0{title=`第一章　走散的同伴`;will=1;nosed=0;look0=0;how0=0;get lean(){return!0}lead(){return/^(intro|move|come)$/.test(this.step)?this.mate(`frost`).pos:/^(howl|answer|fir|join)$/.test(this.step)?this.mate(`fir`).pos:/^(iron|rivals|won)$/.test(this.step)?this.mate(`iron`).pos:this.g.goal}get guide(){return!0}get firNear(){return this.step===`fir`&&!this.g.coach.owes(`scent`)&&F(this.mate(`fir`).pos,this.g.player.pos)<34}act(){return this.step===`howl`||this.g.howlCd<=0&&(this.firNear||this.step===`rivals`&&this.st>1&&(!this.g.guide||F(this.g.player.pos,this.mate(`iron`).pos)<23))?`howl`:null}onAct(){this.g.howl()}start(e){let t=this.g;t.stage.sky.set(`morning`),t.wind.set(1.8,0,1),t.snowAmt=.28,t.sound.mood(`calm`);let n=a0(`start`),r=t.stage.scent,i=(e,n,r)=>{let i=t.join(e);return i.here=!1,i.place(n.x,n.z,r),i};e===0?(t.player.place(n.x,n.z,.62),i(`frost`,{x:n.x+12.4,z:n.z+17},3.7),i(`fir`,l0,1.4),i(`iron`,u0,3.2),r.lay(r.add(`deer`),[[n.x-26,n.z+14],[n.x+2,n.z+22],[n.x+44,n.z+20],[n.x+90,n.z+8]],190,120),t.hud.unlock([`pause`,`pounce`]),t.hud.root.classList.contains(`simple`)?this.go(`move`):(this.go(`intro`),this.intro())):(e>=2?t.team([`frost`,`fir`],l0.x+5,l0.z+4,.17):(t.team([`frost`],n.x+6,n.z+9,-.05),i(`fir`,l0,1.4)),i(`iron`,u0,3.2),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`]),this.go(e>=2?`iron`:`howl`),this.road(e>=2?`iron`:`fir`));for(let e of t.mates)e.here||(e.rig.want.lie=1,e.wantSpeed=0,e.p.id===`fir`&&(e.a.fur.u.uSnow.value=.85))}mate(e){return this.g.mates.find(t=>t.p.id===e)}road(e){let t=this.g,n=e===`fir`?l0:u0;t.wild.road(t.player.pos,n,e===`fir`?{ice:[13,41],birds:[25],hares:[33],over:n}:{ice:[14,50,82],birds:[27,66],hares:[38,60],over:n})}intro(){let e=this.g,t=e.player;e.camYaw=t.yaw,e.cine(6.4,(e,n,r)=>{let i=n*n*(3-2*n),a=t.yaw+.55+i*2.6,o=2.6+i*1.8;r.pos.set(t.pos.x+Math.sin(a)*o,t.pos.y+.5+i*.7,t.pos.z+Math.cos(a)*o),r.look.set(t.pos.x+Math.sin(t.yaw)*i*1.2,t.pos.y+.85,t.pos.z+Math.cos(t.yaw)*i*1.2),r.fov=44+i*8},()=>this.go(`move`)),e.say(`狼群走散了`,3.6),e.coach.fresh(`move`)&&!e.hud.root.classList.contains(`simple`)&&e.tease()}meet(e,t){let n=this.g,r=this.mate(e),i=n.player.pos,a=Math.atan2(r.pos.x-i.x,r.pos.z-i.z);n.player.rig.speed=0,r.place(i.x+Math.sin(a)*2.75,i.z+Math.cos(a)*2.75,a+Math.PI),r.rig.want.lie=0,r.face(n.player.pos),n.player.face(r.pos),n.player.rig.tailUp=.6,r.rig.want.shake=1,n.sound.at(`bark`,r.pos,.4,1.1),r.look(n.player.rig.headPos),n.sound.play(`chime`,.5),n.buzz(24);let o=n.player,s=a+1.5,c=e===`frost`?.15:.8,l=o0(s0(r,o),s,s+.5,3.2,2.45,.72,40),u=0,d=0;n.cine(e===`frost`?1.65:c+4.5,(e,t,i)=>{if(l(e,t,i),o.look(r.rig.headPos),u<3&&r.look(o.rig.headPos),u===0&&e>c&&(u=1,r.rig.want.shake=0,r.a.fur.u.uSnow.value=0,r.rig.wag=o.rig.wag=.8),u===1){let t=_(o.rig.mouth.x-r.rig.mouth.x,o.rig.mouth.z-r.rig.mouth.z),i=F(r.pos,o.pos);r.face(o.pos),r.wantSpeed=t<.1||i<1.15?0:V(t*3,.5,2.2),(t<.13||i<1.15||e>c+1.9)&&(u=2,d=e,r.wantSpeed=0,r.rig.wag=o.rig.wag=1,n.sound.at(`pant`,r.pos,.5,1.15),n.timed(`name`,()=>n.hud.pop(r.p.name)),n.buzz([18,60,18]))}u===2&&e>d+.8&&(u=3,r.rig.wag=o.rig.wag=.35,o.howl(1.9),n.sound.howl(o,.7),r.howl(1.95),n.sound.howl(r,.55))},()=>{r.here=!0,r.rig.wag=o.rig.wag=0,r.wantSpeed=0,r.howlT=o.howlT=0,r.a.fur.u.uSnow.value=0,r.rig.want.shake=0,o.look(null),o.rig.tailUp=0;let i=n.proj(r.pos.x,r.pos.y+1,r.pos.z),a=[`frost`,`fir`,`iron`],s=a.indexOf(e);n.timed(`join`,()=>n.hud.join(a.map((e,t)=>t<=s?this.mate(e).p.color:null),s,i.on?i.x:H.w/2,i.on?i.y:H.h*.45)),e===`iron`?n.after(1.5,t):t()})}tick(e){let t=this.g,n=t.hud,r=t.player;for(let e of t.mates)!e.here&&!t.inCine&&(e.wantSpeed=0);switch(this.step){case`move`:{let e=this.mate(`frost`);n.objective(``),n.hand(`move`),t.goal=e.pos,(this.st>1||F(e.pos,r.pos)<14)&&(this.go(`come`),e.rig.want.lie=0,e.a.fur.u.uSnow.value=0,e.hail(r.pos));break}case`come`:{let e=this.mate(`frost`),i=t.guide?.waitingForMove??t.coach.owes(`move`);n.objective(`follow`),n.hand(`move`),t.goal=e.pos;let a=e.go(r.pos,10,i?8.5:1.5);i&&a<9.5&&(e.face(r.pos),e.rig.wag=.7),!i&&(a<4.6||this.st>6&&a<14)&&(this.go(`meet`),t.goal=null,t.timed(`checkpoint`,()=>t.checkpoint(1)),t.after(.15,()=>t.timed(`road`,()=>this.road(`fir`))),this.meet(`frost`,()=>{t.hud.unlock([`pause`,`scent`,`howl`,`pounce`]),this.go(`howl`)}));break}case`howl`:n.objective(`howl`),n.hand(`pounce`);break;case`fir`:{let i=this.mate(`fir`);t.goal=i.pos;let a=F(i.pos,r.pos);t.scentT>0&&(this.nosed+=e),n.objective(a<34?`howl`:`follow`,`找黑杉`),n.hand(this.act()?`pounce`:this.st>1&&(t.coach.owes(`scent`)||a>40&&this.nosed<.8&&this.st<9)?`scent`:``),a<8&&!t.inCine&&r.howlT<=0&&!t.coach.owes(`scent`)&&this.found(0);break}case`join`:{let e=this.mate(`fir`);n.objective(`follow`,`黑杉！`),n.hand(``),this.st>2.6&&(e.go(r.pos,11,1.5)<4.6||this.st>8)&&(this.go(`meet`),t.goal=null,t.after(.15,()=>this.road(`iron`)),this.meet(`fir`,()=>this.go(`iron`)));break}case`iron`:{let e=this.mate(`iron`);t.goal=e.pos;let i=F(e.pos,r.pos);this.st<.1&&(this.look0=t.looked),n.objective(`follow`,`找鐵尾`);let a=t.coach.owes(`look`),o=t.coach.owes(`dash`);n.hand(i<40&&!a&&!o?``:this.st>1&&(a||this.st<6&&t.looked-this.look0<n.lookDistance)?`look`:t.sta>.5&&(this.st>6&&this.st<11&&t.sta>.9||o)?`dash`:``),!t.rivals.length&&i<74&&this.spawnRivals(),i<34&&!a&&!o&&(this.go(`rivals`),t.sound.mood(`tense`));break}case`rivals`:{let i=this.mate(`iron`);this.st<.1&&(this.how0=t.howled),t.goal=F(i.pos,r.pos)>16?i.pos:null;let a=+(F(r.pos,i.pos)<24);for(let e of t.mates)e.here&&F(e.pos,i.pos)<24&&a++;this.will=V(this.will-e*(a>=3?.028:a>=2?.015:0),t.howled>this.how0||this.st>30&&!t.coach.owes(`howl`)?0:Math.min(this.will,.3),1),n.bear(`head`,this.will,-1),n.objective(`howl`),n.hand(this.act()?`pounce`:``),this.will<=0&&(n.bear(null),t.rivals.forEach(e=>e.leave=!0),t.sound.mood(`calm`),t.sound.howl(r,.6),t.sound.play(`chime`,.4,.9),this.go(`won`),t.after(9,()=>{t.rivals.forEach(e=>e.remove()),t.rivals=[]}));break}case`won`:n.objective(`follow`,`找鐵尾`),t.goal=this.mate(`iron`).pos,F(this.mate(`iron`).pos,r.pos)<6&&this.st>1.5&&(this.go(`meet`),t.goal=null,t.wonChapter(),this.meet(`iron`,()=>t.reward(0)))}for(let n of t.rivals)n.gone||n.think(e,{center:this.mate(`iron`).pos,player:r,will:this.will,onBite:()=>{r.stun=.5,t.hit(.13,`dodge`)}})}spawnRivals(){let e=this.g,t=u0;for(let n of[0,2.7]){let r=new gl(e.env,1+n*.02);r.place(t.x+Math.sin(n)*6,t.z+Math.cos(n)*6,n+1.5),e.stage.scent.lay(r.trail,[[t.x-60,t.z-40+n*9],[t.x-30,t.z-14],[t.x,t.z]],140,10),e.rivals.push(r)}let n=this.mate(`iron`);n.rig.want.lie=0,n.rig.want.crouch=.7}found(e){let t=this.g,n=this.mate(`fir`);this.go(`join`),t.goal=n.pos,t.checkpoint(2),t.after(e,()=>{n.rig.want.lie=0,n.a.fur.u.uSnow.value=.3,n.howl(1.6),t.sound.howl(n,.7)})}onHowl(e){let t=this.g;this.step===`howl`?(this.go(`answer`),t.hud.objective(`ear`),t.after(2.6,()=>{let e=this.mate(`fir`);t.sound.play(`howl3`,.42,.88,-.6,1500),t.goal=e.pos;let n=Math.atan2(e.pos.x-t.player.pos.x,e.pos.z-t.player.pos.z);t.stage.scent.lay(t.stage.scent.add(`mate`),[[t.player.pos.x+Math.sin(n)*5,t.player.pos.z+Math.cos(n)*5],[e.pos.x,e.pos.z]],120,10),this.go(`fir`)})):this.firNear?this.found(1.3):this.step===`rivals`&&(this.will=V(this.will-(t.guide?.easy?.55:.1)-e*.11,0,1),t.shake=.2,t.rivals.forEach(e=>{e.stun=.5,e.rig.earBack=1}))}onHit(e){e instanceof gl&&(this.will=V(this.will-.2,0,1))}},f0=class extends c0{title=`第二章　落後的那一隻`;from=a0(`mateIron`);obs=0;taught=0;lost=0;bayT=0;free=!1;home=a0(`meadow`);start(e){let t=this.g,n=this.from;this.T?(this.dress(this.T),t.team(t.crew(),n.x,n.z,Math.atan2(this.home.x-n.x,this.home.z-n.z))):(t.stage.sky.set(`noon`),t.snowAmt=.22,t.sound.mood(`calm`),t.team([`frost`,`fir`,`iron`],n.x+4,n.z+6,.1),t.wind.set(.7,0,2.7),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`,`stalk`,`cmd`])),this.free||t.stage.understory?.place(`drift`,t.player.pos,t.player.yaw,157);let r=t.herd=new t0(t.env,this.home,8,2);r.onKick=(e,n)=>t.onKick(e,n),r.onFlee=()=>{t.sound.mood(`hunt`);for(let e of r.members.slice(0,4))t.sound.at(`snort`,e.pos,.8);(this.step===`near`||this.step===`observe`)&&t.hud.cue(r.reason)},r.onBay=e=>{e.weak&&(this.bayT=0,t.hud.cue(`round`))};for(let e of r.members.slice(0,5)){let r=N(-6,6);t.stage.scent.lay(e.trail,this.T?[[n.x+r,n.z+r],[(n.x+this.home.x)/2+r*2,(n.z+this.home.z)/2-r],[e.pos.x,e.pos.z]]:[[n.x+40+r,n.z+10],[n.x+34+r,n.z+60],[this.home.x+10+r,this.home.z-40],[e.pos.x,e.pos.z]],160,4)}this.go(`near`),this.free||(t.say(`草原上，有鹿。`,3),t.wild.road(t.player.pos,this.home,{ice:[15],birds:[29]}))}lead(){let e=this.g,t=e.herd&&this.weak();return this.step===`near`?e.herd.center:/^(observe|flank|plan|drive|bay)$/.test(this.step)?t.pos:null}get gaze(){return!0}get nosy(){return!!this.T||this.step===`observe`}get feat(){return this.baySolid+this.obs*.5|0}gone=!1;get escort(){return this.step!==`bay`&&(this.step!==`observe`||this.gone)}get pace(){return this.step===`observe`?1.7:4.6}wantsOrder(e){return this.step===`plan`?this.g.guide?e===`flank`||e===`drive`&&!this.g.coach.owes(`flank`):this.g.hud.asks?super.wantsOrder(e):e===`flank`||e===`drive`&&!this.g.coach.owes(`flank`):(this.step===`flank`||this.step===`drive`)&&this.step===e}weak(){return this.g.herd.members.find(e=>e.weak)}tick(e){let t=this.g,n=t.hud,r=t.player,i=t.herd;if(!i)return;let a=this.weak(),o=F(i.center,r.pos),s=i.state===`flee`,c=W.uWind.value,l=_(c.x,c.z),u=((i.center.x-r.pos.x)*c.x+(i.center.z-r.pos.z)*c.z)/(o*l)>.45,d=t.has(`nose`)||t.keen?95:72,f=Math.abs(G(Math.atan2(a.pos.x-r.pos.x,a.pos.z-r.pos.z)-t.camYaw))<.55;switch(this.gone=!s&&(o>=d||this.gone&&o>d-6),this.still=o<d&&f,!a.known&&o<d&&((t.has(`nose`)||t.keen)&&t.scentT>.3&&(this.obs=9),f&&(this.obs+=e*(t.scentT>0?2:r.speed<2?1:.4)),a.a.fur.u.uMark.value=V(this.obs/2.6,0,.8),this.obs>2.6&&(t.note(`old`),a.known=1,t.target=a,t.sound.play(`chime`,.5))),a.known&&(a.a.fur.u.uMark.value=.3+W.uScent.value*.8),n.upwind(u&&!s&&o<110&&(this.step===`near`||this.step===`observe`)),this.step){case`near`:t.goal=i.center,n.objective(`elk`),o<Math.min(74,d-3)&&(this.go(`observe`),t.note(`elk`));break;case`observe`:t.goal=this.st>14?a.pos:i.center,n.objective(`eye`,``,Math.min(5,Math.floor(this.obs/.52)),5),n.hand(!t.stalk&&t.coach.owes(`stalk`)&&o<d?`stalk`:s?``:o>=d?`soft`:t.stalk?f?``:`look`:`stalk`),a.known&&!t.coach.owes(`stalk`)&&this.go(this.free?`plan`:`flank`),o>95&&!s&&this.go(`near`);break;case`flank`:{let e=t.mates.filter(e=>e.ready).length;n.objective(`flank`,``,e,t.mates.length),n.hand(t.coach.owes(`flank`)||t.lastOrder!==`flank`?`flank`:``),!t.coach.owes(`flank`)&&(t.lastOrder===`flank`&&(e>=2||this.st>(t.guide?1.1:26))||s)&&this.go(`drive`);break}case`plan`:n.objective(`flank`,``,t.mates.filter(e=>e.ready).length,t.mates.length),n.hand(t.coach.owes(`flank`)||!t.lastOrder&&!s?`flank`:this.st>7?`drive`:``),!t.coach.owes(`flank`)&&(s||t.lastOrder===`drive`)&&this.go(`drive`);break;case`drive`:if(n.objective(`drive`),n.hand(t.coach.owes(`drive`)||!s&&t.lastOrder!==`drive`?`drive`:``),t.goal=a.pos,a.atBay&&!t.coach.owes(`drive`)){this.go(`bay`);break}this.lost=F(a.pos,r.pos)>95?this.lost+e:0,(this.lost>5||!s&&this.st>12&&t.lastOrder!==`drive`&&o>80)&&(this.lost=0,t.hud.cue(`scent`),a.sta=Math.min(1,a.sta+.4),this.go(`near`),t.mates.forEach(e=>e.command(`follow`)),t.lastOrder=null,t.sound.mood(`calm`));break;case`bay`:this.bayT+=e,t.goal=Math.abs(G(Math.atan2(r.pos.x-a.pos.x,r.pos.z-a.pos.z)-a.yaw))<1.2?{x:a.pos.x-Math.sin(a.yaw)*3,z:a.pos.z-Math.cos(a.yaw)*3}:a.pos,n.objective(`round`),n.hand(this.taught<2&&t.sweet(a)?`pounce`:``),!a.atBay&&a.alive&&a.sta>.3&&this.go(`drive`)}a.alive&&!t.coach.owes(`stalk`)&&!t.coach.owes(`flank`)&&!t.coach.owes(`drive`)&&(a.hits>=3||a.atBay&&this.baySolid>=2)&&this.down(a)}baySolid=0;still=!1;get rest(){return this.step===`observe`&&this.still&&this.g.stalk}onHit(e,t){let n=this.weak();e===n&&t&&(this.taught=2,n.atBay?(this.baySolid++,this.baySolid<2&&(n.rig.want.brace=1,this.g.after(.5,()=>n.rig.want.brace=0),this.g.mates.forEach(e=>e.tempo=0))):n.fallen=.7)}down(e){let t=this.g,n=t.herd;e.alive=!1,e.atBay=!1,e.known=0,e.a.fur.u.uMark.value=0,e.rig.want.side=1,n.active=!1,t.target=null,t.hud.objective(``),t.goal=null,this.go(`down`),t.ts=.45,t.sound.play(`thump`,.8,.7),t.stage.puffs.burst(e.pos,40,3,1.5,.85),t.sound.mood(`calm`),X.hunts++,this.T?t.clinch():(t.food=Math.min(1,t.food+.6),t.wonChapter());for(let e of n.members)e.alive&&(e.wantSpeed=9);let r=t.camYaw+Math.PI;t.cine(3.2,o0(()=>e.pos,r,r+.5,5,7.5,1.3,42),()=>{t.ts=1,t.hud.fade(1,.6).then(()=>this.feast(e))})}feast(e){let t=this.g;t.stage.sky.set(`dusk`),this.T&&(t.food=Math.min(1,t.food+.6)),t.warmth=1,t.hp=1;let n=[t.player,...t.mates];t.mates.forEach(e=>{e.order=`follow`,e.here=!1}),n.forEach((t,n)=>{let r=e.yaw+1.4+n*.95;t.place(e.pos.x+Math.sin(r)*1.75,e.pos.z+Math.cos(r)*1.75,r+Math.PI),t.pose({feed:n===2?0:.9,sit:+(n===2)})});for(let e of t.herd.members)e.alive&&(e.gone=!0,e.a.visible=!1,e.render(0));t.hud.fade(0,1.4),this.T||t.say(`一點也不浪費`,4);let r=e.yaw-.9;t.cine(7.5,o0(()=>e.pos,r,r+.7,4.6,6.2,1.15,38,.5),()=>{n.forEach(e=>e.pose({})),t.mates.forEach(e=>e.here=!0),this.T?(this.go(`over`),t.finish()):t.reward(1)})}},p0=class extends f0{title=`合力獵鹿`;free=!0;constructor(e,t){super(e),this.T=t,t.region===`east`?(this.home={x:152,z:112},this.from={x:206,z:232}):this.from={x:-70,z:120}}},m0=[d0,f0,class extends c0{lead(){return this.shieldingPup&&this.saver?this.saver.pos:this.step===`ice`?this.g.goal===this.path?this.path:this.bank:this.step===`climb`||this.step===`home`?this.denPoint:this.bank}get feat(){return this.step===`ice`?Math.floor((this.g.player.pos.x-this.bank.x)/5):0}chill=!1;bank={x:is(326)-24,z:324};path={x:0,z:0};denPoint=a0(`newDen`);shieldFrom=null;get shieldingPup(){return this.chill&&(this.step===`walk`||this.step===`climb`)}title=`第三章　冰河`;lag=0;saver=null;gustT=9;fell=!1;first=!0;crossed=!1;aur=!1;start(e){let t=this.g,n=a0(`den`),r=a0(`newDen`);t.stage.sky.set(`dusk`),t.wind.set(2.6,0,-1.2),t.snowAmt=.32,t.sound.mood(`calm`);let i=e>=1,a=e>=2,o=a?is(326)+28:i?is(326)-27:n.x+3,s=i?324:n.z-3;t.team([`frost`,`fir`,`iron`],o,s,Math.PI/2+.1),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`,`stalk`,`cmd`]);for(let[e,[n,r,i]]of[[`小栗`,`pup`,.6],[`小霧`,`pup`,.55]].entries()){let a=new hc(t.env,n,r,i);a.place(o+1.4+e,s+1.6-e*2.6,1.2),e&&a.a.fur.u.uBase.value.lerp(new T(`#8b8d92`),.55),t.pups.push(a)}if(t.stage.scent.lay(t.stage.scent.add(`mate`),[[n.x+10,n.z],[0,332],[is(326),326],[110,322],[r.x,r.z]],260,40),i)this.go(a?`climb`:`ice`),this.crossed=this.fell=a,t.stage.sky.set(`night`),this.aur=!0;else{this.go(`intro`);let e=t.pups[0];t.mates.forEach((e,t)=>e.place(o-[2.6,2.9,4.6][t],s+[2.3,-2.5,.2][t],Math.PI/2)),t.mates.forEach(e=>e.here=!1),t.cine(6,o0(()=>e.pos,2.2,1.2,2.7,3.6,.55,40,.3),()=>{t.mates.forEach(e=>e.here=!0),this.go(`walk`)}),t.wild.road({x:o,z:s},{x:is(326)-24,z:324},{ice:[15,40],birds:[27]}),t.say(`舊巢塌了。`,2.6),t.after(3,()=>t.say(`新家在冰河對岸。`,3))}}tick(e){let t=this.g,n=t.hud,r=t.player,i=is(326),a=this.denPoint,o=0;for(let e of t.pups)o=Math.max(o,F(e.pos,r.pos));if(this.lag=o,this.step!==`intro`&&this.step!==`home`&&!t.inCine){this.gustT-=e;let n=this.gustT<0,a=r.pos.x>i-19&&r.pos.x<i+19;t.gust=V(t.gust+e*(n&&!a?.6:-.45),0,1),n&&t.gust>.3&&this.first&&(this.first=!1,t.hud.cue(`gust`)),this.gustT<-7&&(this.gustT=N(17,24))}let s=t.gust>.3,c=null;if(s&&!t.carrying)for(let e of t.pups)!e.safe&&!e.carried&&!e.saved&&e.inWater<=0&&(!c||F(e.pos,r.pos)<F(c.pos,r.pos))&&(c=e);let l=this.saver,u=this.shieldFrom;if(s&&this.chill&&l&&!t.guiding&&(t.carrying===l||u&&l.safe&&F(r.pos,l.pos)<2.6&&F(u,l.pos)>=2.6)&&t.coach.did(`shield`),(!c||c!==l||t.guiding)&&(this.shieldFrom=null),c&&!this.shieldFrom&&!t.guiding&&t.input.mag>.1&&r.stun<=0&&!r.airborne){let e=Math.atan2(c.pos.x-r.pos.x,c.pos.z-r.pos.z)-t.camYaw;t.input.my*Math.cos(e)-t.input.mx*Math.sin(e)>.5&&(this.shieldFrom={x:r.pos.x,z:r.pos.z})}switch(this.chill=!!c,this.saver=c,this.step){case`walk`:t.goal=c?c.pos:this.bank,n.objective(c?`gust`:`home`,c?``:`搬家`),n.hand(this.act()?`pounce`:c?`move`:``,t.coach.fresh(`shield`)),!c&&r.pos.x>i-27&&o<14&&(this.go(`ice`),t.checkpoint(1),t.stage.sky.set(`night`,14));break;case`ice`:t.goal=this.path,this.path.x=Math.min(r.pos.x+12,i+26),this.path.z=dr(r.pos.x+9,326)<0?eo(r.pos.x+9):324;{let e=t.stress>.3||t.brittle>.18;n.objective(e?`crack`:`ice`),n.hand(e||this.st<5||t.coach.owes(`soft`)?`soft`:``)}if(!this.fell&&r.pos.x>i+3){let e=t.pups[0];for(let n of t.pups)n.pos.x<e.pos.x&&(e=n);dr(e.pos.x,e.pos.z)<-3&&(this.fell=!0,t.pupFall(e))}r.pos.x>i+24&&!t.coach.owes(`soft`)&&t.pups.every(e=>dr(e.pos.x,e.pos.z)>.5||e.carried)&&!t.pups.some(e=>e.inWater>0)&&(this.go(`climb`),t.checkpoint(2),t.gust=0,this.gustT=14,this.crossed=!0,t.say(`一隻都沒少。`,3));break;case`climb`:t.goal=c?c.pos:a,n.objective(c?`gust`:`home`,c?``:`回新家`),n.hand(this.act()?`pounce`:c?`move`:``,t.coach.fresh(`shield`)),this.aur||(this.aur=!0,t.stage.sky.set(`night`,8)),!c&&F(r.pos,a)<11&&o<13&&this.home()}this.step===`ice`&&t.stage.sky.name===`night`&&(this.aur=!0)}get pace(){return this.step===`ice`?1.7:4.6}act(){let e=this.g;return/^(walk|climb)$/.test(this.step)&&this.lag>12&&e.gust<.3&&e.howlCd<=0&&!e.carrying&&!e.pups.some(e=>e.inWater>0)?`howl`:null}onAct(){this.g.howl()}onHowl(){for(let e of this.g.pups)e.play=0,F(e.pos,this.g.player.pos)>6&&this.g.after(.6,()=>this.g.sound.at(`pupcry`,e.pos,.5,1.2))}onPupFall(e){this.fell=!0,this.g.sound.mood(`tense`)}marks(){let e=this.g;if(e.gust>.3)for(let t of e.pups)!t.safe&&!t.carried&&!t.saved&&t.inWater<=0&&e.mark(t.pos,.95,`@cold`,`cold`)}onGrab(e){this.g.stage.sky.name!==``&&this.step===`ice`&&this.g.sound.mood(`calm`),e.cold=Math.max(e.cold,.25)}home(){let e=this.g,t=a0(`newDen`);this.go(`home`),e.wonChapter(),e.gust=0,e.carrying&&e.drop(),e.goal=null,e.hud.objective(``),e.wind.set(1,0,.4),e.snowAmt=.12,e.hud.fade(1,.6).then(()=>{e.player.place(t.x,t.z,-1.25),e.mates.forEach((e,n)=>{e.here=!1,e.place(t.x+2.2-n*2.5+(n?-.6:0),t.z-1.3-n%2*1.2,-1.5+n*.22)}),e.pups.forEach((e,n)=>{e.saved=!0,e.place(t.x+.25+n*.95,t.z+1.15+n*.1,-1.05-n*.3),e.wantSpeed=0,e.rig.want.sit=1,e.play=0}),e.hud.fade(0,1.2),e.after(2.6,()=>{e.player.howl(4.6),e.sound.howl(e.player,.9),e.mates.forEach((t,n)=>e.after(1+n*.6,()=>{t.howl(3),e.sound.howl(t,.6)})),e.pups.forEach((t,n)=>e.after(2.3+n*.7,()=>{t.rig.want.sit=0,t.howl(1.8),e.sound.play(`howl4`,.35,1.9+n*.15)}))}),e.cine(11.5,(e,n,r)=>{let i=n*n*(3-2*n),a=.85-i*.5,o=3.7+i*3;r.pos.set(t.x+Math.sin(a)*o,U(t.x,t.z)+.55+i*.5,t.z+Math.cos(a)*o),r.look.set(t.x-.4,U(t.x,t.z)+.95+i*1.55,t.z),r.fov=46+i*12},()=>e.reward(2))})}},class extends c0{title=`第四章　白色之夜`;left=1;away=0;round=0;from=0;beat=0;omen=[];side=`right`;rush=!1;mark=null;helped=!1;kill;dodging=!1;start(e){let t=this.g,n=a0(`kill`);t.stage.sky.set(`storm`),t.wind.set(11,0,5),t.snowAmt=1,t.sound.mood(`storm`),this.from=this.open();let r=Math.sin(this.from),i=Math.cos(this.from);t.team([`frost`,`fir`,`iron`],n.x-r*5+i*1.3,n.z-i*5-r*1.3,this.from),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`,`stalk`,`cmd`]),t.food=Math.min(t.food,.5),this.kill=new gs(t.env,`deer`,`deer`),this.kill.place(n.x,n.z,1.2),this.kill.alive=!1,this.kill.rig.want.side=1,this.kill.ghost=!0,t.extra.push(this.kill),this.round=e;let a=t.bear=new n0(t.env,n);a.hero=t.player,a.bluff=e===0,a.place(n.x+60,n.z+40,0),a.resolve=[1,.66,.33][e]??1,a.left=[.66,.33].slice(e),a.a.visible=!1,a.onHit=e=>{let n=a.yaw;e.shoveX=Math.sin(n)*11,e.shoveZ=Math.cos(n)*11,e.stun=e===t.player?1.1:2.4,t.sound.at(`thump`,e.pos,1,.8),t.stage.puffs.burst(e.pos,14,2.6,.8,.7),e===t.player?t.hit(this.round?.3:.2,`dodge`):(t.sound.at(`yelp`,e.pos,.7),e.sta=Math.max(0,e.sta-.3))},a.onRoar=()=>{t.sound.at(`roar`,a.pos,1,N(.92,1.05),50),t.shake=Math.max(t.shake,.4)},a.onNip=()=>{t.stage.puffs.burst(a.pos,5,1.6,.7,.4)},a.onLeave=e=>this.leave(e),e>2?(this.go(`won`),t.after(1.5,()=>this.dawn())):e===0?(this.go(`intro`),t.cine(4.6,o0(()=>this.kill.pos,this.from+Math.PI+1,this.from+Math.PI+.42,7.5,5.4,1.5,42),()=>this.wait(4.4,!0)),t.say(`守到天亮`,4)):this.wait(4.4,!0)}end(){W.uShake.value.z=0;for(let e of W.uBare.value)e.z=0;this.g.still=!1}wait(e,t=!1){this.go(`wait`),this.away=this.g.guide?.easy?Math.min(7,e):e,this.beat=0;for(let e of W.uBare.value)e.z=0;let n=this.g,r=n.bear,i=a0(`kill`);if(t||(this.from=this.open()),this.omens(),t){n.camYaw=this.from;for(let e=0;e<44;e++){let t=-9+e*.82,r=2.7-V((t+2)/11,0,1)*2.4+Math.sin(t*.24)*.3+(e%2?.4:-.4),a=Math.sin(this.from),o=Math.cos(this.from);n.stage.trail.stamp(i.x+a*t+o*r,i.z+o*t-a*r,this.from-(t>-2&&t<9?.21:0)+(e%2?.15:-.15),.42,he.Bear,1)}}let a=i.x+Math.sin(this.from)*46,o=i.z+Math.cos(this.from)*46;r.trail.pts.length=0,r.place(a,o,0),r.a.visible=!1,r.away=!0,n.stage.scent.lay(r.trail,[[i.x+Math.sin(this.from+.5)*72,i.z+Math.cos(this.from+.5)*72],[a,o],[i.x+Math.sin(this.from)*24,i.z+Math.cos(this.from)*24]],30,1),n.checkpoint(this.round)}omens(){let e=this.g.stage.forest,t=a0(`kill`),n=Math.sin(this.from),r=Math.cos(this.from);this.omen=[];for(let i of[40,33,27]){let a=null,o=15;for(let s of e.trees){if(s.kind>1||s.h<5||this.omen.includes(s))continue;let e=s.x-t.x,c=s.z-t.z,l=e*n+c*r,u=Math.abs(e*r-c*n),d=Math.abs(l-i)+u*.5+(l<19||u>l*.5?12:0);d<o&&(o=d,a=s)}a&&this.omen.push(a)}}stir(e){if(!e)return;let t=this.g,n=this.beat;W.uShake.value.set(e.x,e.z,1,3.2),W.uBare.value[n-1].set(e.x,e.z,.01,0);for(let n=0;n<30;n++){let n=N(.12,.9),r=N(6.28),i=e.h*.2*(1-n)+.3;t.stage.puffs.emit(e.x+Math.sin(r)*i,e.y+e.h*n,e.z+Math.cos(r)*i,N(-.8,.8),N(-1.2,-.2),N(-.8,.8),N(1.3,2.4),.5,N(1.3,2.4),.95,2.6)}if(n===2&&t.wild.startle(e.x,e.y+e.h*.7,e.z),t.sound.at(`thump`,e,.8+n*.1,.55,46),t.sound.at(`deep`+(n%2+1),e,.8,.6,40),n===2){let e=t.pals[0];e&&t.sound.at(`growl`,e.pos,.55,1.25)}n>2&&t.sound.at(`snort`,e,.8,.6,40),t.shake=Math.max(t.shake,.16+n*.1),t.buzz(12+n*9)}open(){let e=this.g.stage.forest,t=a0(`kill`),n=0,r=1e9,i=N(6.28);for(let a=0;a<40;a++){let o=i+a*.157,s=Math.sin(o),c=Math.cos(o),l=t.x+s*27,u=t.z+c*27,d=l-s*6.5+c*1.6,f=u-c*6.5-s*1.6,p=e.between(t.x,t.z,l,u)*.5+N(.6),m=0;for(let n of e.trees){if(n.kind<2&&n.h>5){let e=(n.x-t.x)*s+(n.z-t.z)*c,r=Math.abs((n.x-t.x)*c-(n.z-t.z)*s);e>21&&e<43&&r>2.5&&r<e*.42&&m++}let e=_(n.x-d,n.z-f),r=_(n.x-l,n.z-u),i=n.kind<2?n.h*.17:.5;e<i+1.2&&(p+=6),r<i+1.6&&(p+=4),_(n.x-(d+l)/2,n.z-(f+u)/2)<i+1.4&&(p+=3),Math.min(_(n.x-t.x+s*5,n.z-t.z+c*5),_(n.x-t.x+s*9,n.z-t.z+c*9))<i+1.5&&(p+=4)}for(let n of e.rocks)(_(n.x-d,n.z-f)<n.r+1||_(n.x-l,n.z-u)<n.r+1.5||_(n.x-t.x+s*5,n.z-t.z+c*5)<n.r+2||_(n.x-t.x+s*9,n.z-t.z+c*9)<n.r+1)&&(p+=5);(p-=Math.min(m,5)*1.6)<r&&(r=p,n=o)}return n}leave(e){let t=this.g;t.sound.at(`roar`,t.bear.pos,.7,.85,50),t.checkpoint(e?3:this.round+1),e?(this.go(`won`),t.hud.bear(null),t.say(`牠走了。`,3),t.after(6.5,()=>this.dawn())):(this.round++,this.helped=!1,this.go(`retreat`))}rescue(){let e=this.g,t=e.bear,n=e.mates.filter(e=>e.alive).sort((e,n)=>F(e.pos,t.pos)-F(n.pos,t.pos));n.length&&(this.helped=!0,e.hp=Math.max(e.hp,.6),e.mates.forEach(e=>e.command(`drive`)),t.focus=n[0],t.state=`warn`,Object.assign(t,{t:1.6,cd:4}),t.charging=!1,t.daunt(.03),n.slice(0,3).forEach((t,n)=>e.after(n*.22,()=>{e.sound.at(`growl`,t.pos,1,1.15+n*.1),e.stage.puffs.burst(t.pos,8,1.8,.6,.6)})),e.hud.cue(`drive`,!0),e.hud.sting(),e.buzz([20,30,40]))}tick(e){let t=this.g,n=t.hud,r=t.bear,i=a0(`kill`),a=t.player;if(!r)return;let o=F(a.pos,i);for(let t of W.uBare.value)t.z>0&&(t.z=Math.min(1,t.z+e*1.6));switch(r.eating&&this.step===`fight`&&(this.left=V(this.left-e*.024,t.guide?.easy?.12:0,1),this.left<=0&&t.fail(`獵物被搶走了`)),this.step){case`wait`:if(this.away-=e,this.away>9)n.objective(`flame`),t.warmth<.8&&!t.huddle&&!t.stalk?n.hand(`stalk`):n.hand(``);else{n.hand(``),n.objective(`bear`);let e=this.away<1?3:this.away<2.3?2:+(this.away<3.6),t=this.omen[Math.max(0,this.beat-1)];e>this.beat&&(this.beat=e,this.stir(this.omen[e-1])),this.beat&&t&&a.look(new K(t.x,t.y+2.2,t.z))}if(t.still=this.away<6,n.bear(null),t.goal=o>22?i:null,this.away<=0){a.look(null),t.still=!1;let{a:e,R:n}=this.gate();r.enter(i.x+Math.sin(e)*n,i.z+Math.cos(e)*n),r.a.visible=!0,this.go(`fight`),r.rise(2.2),r.onRoar?.(),t.stage.puffs.burst(r.pos,26,3,1.2,.8),t.cine(this.round?2.4:3.6,(t,n,i)=>{i.pos.set(r.pos.x-Math.sin(e)*(7-n*1.5)+Math.cos(e)*1.6,r.pos.y+.7,r.pos.z-Math.cos(e)*(7-n*1.5)-Math.sin(e)*1.6),i.look.copy(r.pos),i.look.y+=1.25,i.fov=42})}break;case`fight`:{t.guide&&r.bluff&&r.state===`warn`&&F(r.pos,a.pos)<12&&t.coach.owes(`dodge`)&&(r.focus=a);let s=r.focus===a&&a.stun<=0&&(r.charging||r.state===`warn`&&r.t<.5);s&&!this.rush&&(this.side=t.evade(r.pos)),this.rush=s,s?(!t.guiding&&(t.input.mag>.3||t.guide?.walk)&&(this.dodging=!0),this.mark||={x:a.pos.x,z:a.pos.z}):this.mark&&=(this.dodging&&!t.guiding&&a.stun<=0&&F(a.pos,this.mark)>1.6&&(t.coach.did(`dodge`),t.hud.cue(`dodge`,!0),t.hud.sting(),r.daunt(.02)),this.dodging=!1,null),t.guide&&this.round===0&&t.coach.owes(`dodge`)&&(this.st>=20&&this.st-e<20&&n.rehand(),this.st>=23&&t.coach.pass(`dodge`)),r.floor=this.round===0&&t.coach.owes(`dodge`)?.68:0,!this.helped&&t.hp>0&&t.hp<.34&&this.rescue(),n.bear(`bear`,r.resolve,this.left),t.goal=s?null:o>26?i:r.pos,n.objective(o>26?`meat`:`bear`,o>26?`守住獵物`:`趕走牠`),n.hand(s?this.side:this.st>9&&(this.st<16||t.coach.fresh(`drive`))&&this.round===0&&(!t.lastOrder||t.lastOrder===`follow`)?`drive`:``);break}case`retreat`:t.goal=o>10?i:null,n.bear(`bear`,r.resolve,this.left),n.objective(`meat`,`守住獵物`),r.away&&(r.a.visible=!1,t.mates.forEach(e=>{e.command(`follow`)}),this.wait(t.guide?9:21));break;case`won`:n.objective(``)}}get guide(){return this.step===`fight`||this.step===`wait`}get rest(){return this.step===`retreat`&&!this.g.goal}lead(){let e=a0(`kill`);return this.g.guide&&this.step===`fight`&&this.g.bear&&!this.g.bear.away?this.g.bear.pos:this.step===`wait`&&this.away<5?{x:e.x+Math.sin(this.from)*27,z:e.z+Math.cos(this.from)*27}:this.g.goal||e}gate(){let e=this.g,t=e.stage.forest,n=a0(`kill`),r=e.player.pos,i=(e,n,r)=>t.trees.some(t=>_(t.x-e,t.z-n)<(t.kind<2?t.h*.13:.5)+r)||t.rocks.some(t=>_(t.x-e,t.z-n)<t.r+r),a={a:this.from,R:27},o=0;for(let e=27;e<47;e+=2)for(let t of[0,.14,-.14,.28,-.28,.42,-.42]){let s=this.from+t,c=Math.sin(s),l=Math.cos(s),u=n.x+c*e,d=n.z+l*e,f=_(u-r.x,d-r.z);if(f>o&&(e===27&&!t||!i(u,d,1.1)&&!i(u-c*6.5+l*1.6,d-l*6.5-c*1.6,.8))&&(o=f,a={a:s,R:e},f>24))return a}return a}act(){let e=this.g.bear,t=this.g.player;return this.step===`wait`?this.away<6&&this.g.howlCd<=0?`howl`:null:this.step===`fight`&&e&&!e.away&&!e.charging&&this.g.howlCd<=0&&F(e.pos,t.pos)>10?`howl`:null}onAct(){this.g.howl()}marks(){let e=this.g,t=e.bear,n=e.player;if(!t||t.away||this.step!==`fight`)return;let r=F(t.pos,n.pos),i=Math.abs(G(Math.atan2(n.pos.x-t.pos.x,n.pos.z-t.pos.z)-t.yaw))>1.4;t.state===`warn`&&t.focus===n?e.mark(t.pos,3,`@warn`,`hot`):e.sweet(t)?e.mark(t.pos,3,`@pounce`,`go`):t.charging&&r<16?e.mark(t.pos,3,`@warn`,`hot`):r<11&&!i?e.mark(t.pos,3,`@round`,`weak`):r>14&&e.mark(t.pos,3,`@bear`,`foe`)}onHowl(e){let t=this.g,n=t.bear;if(this.step===`wait`&&this.away<6){n.resolve=Math.min(n.resolve,Math.max(n.resolve-.04,[.8,.45,.12][this.round]??.12)),t.hud.cue(`howl`,!0);let e=this.omen[Math.max(0,this.beat-1)];e&&t.after(.8,()=>{this.step===`wait`&&(W.uShake.value.set(e.x,e.z,1,3.2),t.sound.at(`growl`,e,.9,.55,46))})}else this.step===`fight`&&!n.away&&(n.daunt(.03+e*.02),t.hud.cue(`howl`,!0),t.hud.sting(),n.state===`eat`&&(n.state=`warn`,n.t=1,n.focus=t.player),t.shake=.15)}dawn(){let e=this.g,t=a0(`kill`);e.goal=null,e.hud.fade(1,1.2,`#e9eff6`).then(()=>{e.stage.sky.set(`dawn`),e.wind.set(1.4,0,.6),e.snowAmt=.1,W.uFog.value.z=0,e.sound.mood(`calm`),e.warmth=1,e.hp=1,e.food=1,X.done=X.den=!0,e.note(`dawn`),e.checkpoint(0,4),e.bear?.remove(),e.bear=null,e.guide||e.hud.show(!1);let n=new K(t.x-6,0,t.z-6);e.player.place(n.x,n.z,1.35),e.player.a.fur.u.uSnow.value=.5,e.mates.forEach((e,t)=>{e.here=!1,e.place(n.x-1.8-t*.6,n.z-2.4+t*2.3,1.35+.1*t),e.pose({sit:+(t===1),lie:+(t===2)})});for(let[t,r]of[`小栗`,`小霧`].entries()){let i=new hc(e.env,r,`pup`,.6-t*.05);i.saved=!0,t&&i.a.fur.u.uBase.value.lerp(new T(`#8b8d92`),.55),i.place(n.x+1.1+t*.7,n.z+.9-t*1.7,1.05),i.rig.want.sit=+!!t,e.pups.push(i)}e.hud.fade(0,2.2,`#e9eff6`),e.say(`天亮了。`,3),e.after(3.4,()=>e.say(`我們還在一起`,4)),e.after(5,()=>{e.player.howl(5),e.sound.howl(e.player,.9),e.mates.forEach((t,n)=>e.after(1.2+n*.5,()=>{t.pose({sit:t.rig.want.sit}),t.howl(3.4),e.sound.howl(t,.6)}))}),e.cine(e.guide?7.5:12.5,(e,t,r)=>{let i=t*t*(3-2*t),a=2.1-i*.9,o=4.2+i*6;n.y=U(n.x,n.z),r.pos.set(n.x+Math.sin(a)*o,n.y+.6+i*1.1,n.z+Math.cos(a)*o),r.look.set(n.x,n.y+.85+i*.5,n.z),r.fov=40+i*8},()=>this.credits())})}credits(){let e=this.g;e.state=`end`,e.den.awards([!0],()=>void e.begin(3,0),!0)}}],h0=64,g0=.15,_0=`
vec3 hB(vec2 p){vec2 u=clamp((p+512.)/2. - .5,1.,512. - 2.01);vec2 i=floor(u+.5),a=u - i;vec3 wx=vec3(.5*(.5-a.x)*(.5-a.x),.75-a.x*a.x,.5*(.5+a.x)*(.5+a.x)),wz=vec3(.5*(.5-a.y)*(.5-a.y),.75-a.y*a.y,.5*(.5+a.y)*(.5+a.y));
vec3 dx=vec3(a.x-.5,-2.*a.x,a.x+.5),dz=vec3(a.y-.5,-2.*a.y,a.y+.5);ivec2 c=ivec2(i);vec3 r=vec3(0.);
for(int q=0;q < 3;q++){vec3 h=vec3(texelFetch(uH,c+ivec2(-1,q-1),0).r,texelFetch(uH,c+ivec2(0,q-1),0).r,texelFetch(uH,c+ivec2(1,q-1),0).r);r+=vec3(dot(h,wx)*wz[q],dot(h,dx)*wz[q]/2.,dot(h,wx)*dz[q]/2.);}return r;}`,ev=`vec3 rockH(vec3 p,float w,float lod){vec2 a=w > .5 ? vec2(p.x+p.z*.35,p.y): vec2(p.z - p.x*.35,p.y);vec4 n1=nz(a*.047,lod - 2.2),n2=nz(a*vec2(.19,.31),lod);float s=p.y*.30+n1.r*2.3+n2.g*.28,f=fract(s),id=hash12(vec2(floor(s),3.));float lg=smoothstep(0.,.16,f)*(1. - smoothstep(.62+id*.3,1.,f));vec4 n3=nz(a*vec2(.8,1.25),lod+2.);return vec3(lg*.52+n2.r*.42 - pow(n1.b,9.)*.9+n1.g*.5+n3.r*.13,f,n2.g);}`,tv=`vec3 skyRefl(vec3 r){float up=max(r.y,0.);vec3 c=mix(hazeCol(r),uZen,1. - exp(-up*4.2));return c*uEnvI;}`,nv=`rip=(textureLod(uND,vec2(Q.x*.17,Q.y*.083),max(0.,lw - 2.6)).rg - .5)*1.1+(textureLod(uND,Q*.47+.3,max(0.,lw - 1.1)).ba - .5)*.6`,rv=`g=textureLod(uND,W*vec2(.105,.047),le+4.3).ba*vec2(.055*.105,.055*.047)+textureLod(uND,W*vec2(.37,.22)+.3,le+6.2).rg*vec2(.020*.37,.020*.22)+textureLod(uND,W*1.7,le+8.8).ba*(.0035*1.7)- vec2(.5)*vec2(.055*.105+.020*.37+.0035*1.7,.055*.047+.020*.22+.0035*1.7)`,iv=class{mesh;mountains;uIce={uCrack:{value:new _o(0,0,0,0)},uHoles:{value:Array.from({length:6},()=>new _o(0,0,0,0))}};constructor(e,t,n=8){let r=[],a=[];for(let e=0;e<n;e++){let t=r.length/3;for(let t=0;t<=h0;t++)for(let n=0;n<=h0;n++)r.push(n-h0/2,e,t-h0/2);for(let n=0;n<h0;n++)for(let r=0;r<h0;r++){if(e>0&&r>=17&&r<47&&n>=17&&n<47)continue;let i=t+n*65+r,o=i+1,s=i+h0+1,c=s+1;r+n&1?a.push(i,s,o,o,s,c):a.push(i,s,c,i,c,o)}}let o=new et;o.setAttribute(`position`,new J(r,3)),o.setAttribute(`normal`,new J(new Float32Array(r.length).map((e,t)=>+(t%3==1)),3)),o.setIndex(a),o.boundingSphere=new l(new K,1e6);let s=new i;hr(s,{key:`snow`,uniforms:{...t.uni,...this.uIce,uH:{value:on},uHN:{value:A},uSplat:{value:E}},vertHead:`uniform sampler2D uH,uTrail,uSplat;uniform vec4 uTrailC;varying vec3 vN;${_0}`,vert:{beginnormal_vertex:`float cell=${g0}*exp2(position.y);vec2 org=floor(uFocus.xz/(cell*2.)+.5)*cell*2.;vec2 gp=position.xz;
{
vec2 e=abs(gp)/${h0/2}.;float m=clamp((max(e.x,e.y)- .80)/.17,0.,1.);vec2 odd=fract(gp*.5)*2.;gp -=odd*m*sign(gp+.001)*1.;}
vec2 wxz=org+gp*cell;vec3 hh=hB(wxz);vec3 objectNormal=normalize(vec3(-hh.y,1.,-hh.z));vN=objectNormal;`,begin_vertex:`vec3 transformed=vec3(wxz.x,hh.x,wxz.y);
{vec2 tuv=(wxz - uTrailC.xy)*uTrailC.z+.5;vec2 b=abs(tuv - .5);if(position.y < 4. && max(b.x,b.y)< .49){vec4 t=textureLod(uTrail,tuv,max(0.,log2(cell*uTrailC.z/uTrailC.w)+.6));transformed.y+=-t.r*(uSite.x==2. ? .11 : .5)+t.g*.05*(1. - smoothstep(.05,.35,t.r));}
if(uSite.x==3.){
vec2 wind=wxz*vec2(.017,.079)+wxz.yx*vec2(.004,-.021);
float bank=textureLod(uNoise,wind,0.).r;
transformed.y+=.22*smoothstep(.39,.84,bank)*smoothstep(1.5,6.,length(wxz-uFocus.xz));
}
float rv=textureLod(uSplat,wxz/1024.+.5,0.).a;if(rv > .50){float wd=textureLod(uNoise,wxz*.021,0.).r - .5,w2=textureLod(uNoise,wxz*vec2(.11,.05),0.).g - .5;transformed.y+=(wd*.10+w2*.035)*smoothstep(.50,.62,rv);}else{transformed.y -=uThaw.y*.30*smoothstep(.50,.44,rv);if(uWave.y > 0.){float q=wxz.y - uWave.x+sin(wxz.x*.7)*.8;transformed.y+=uWave.y*smoothstep(.50,.44,rv)*(exp(-q*q*.10)+.45*smoothstep(0.,2.,q)*exp(-max(q,0.)*.06)*(.6+.4*sin(q*1.7+wxz.x)));}}}`},fragHead:`uniform sampler2D uTrail,uSplat,uHN;uniform vec4 uTrailC,uCrack;uniform vec4 uHoles[6];varying vec3 vN;float gIce,gWater,gRock,gBare,gRough,gDip,gMelt,gFoam;vec2 gRip;vec3 gWN;
vec4 nz(vec2 p,float l){return textureLod(uNoise,p,l);}

${ev}

${tv}`,frag:{map_fragment:`
vec2 W=vWP.xz;vec3 toC=vWP - cameraPosition;float dist=length(toC);vec3 dpx=dFdx(vWP),dpy=dFdy(vWP);float lw=.25*log2((dot(dpx.xz,dpx.xz)+1e-9)*(dot(dpy.xz,dpy.xz)+1e-9))+8.;
vec4 sp=texture2D(uSplat,W/1024.+.5);float n0=texture2D(uNoise,W*.031).r,n1=texture2D(uNoise,W*.21).g;gWN=normalize(vN);
float edge=(sp.a - .5)*24.+(n1 - .5)*1.6+(n0 - .5)*1.2;gIce=1. - smoothstep(-.6,.5,edge);gWater=0.;gRough=.82;gBare=0.;gFoam=0.;gRip=vec2(0.);float blown=0.;vec3 ice=vec3(0.);
if(gIce > .003){
float thin=sp.b;blown=smoothstep(.44,.60,nz(W*vec2(.052,.030),lw - 4.7).r*.72+nz(W*vec2(.31,.19),lw - 2.1).g*.28+smoothstep(-5.,-.5,edge)*.35 - thin*.75);
vec2 cw=W*.16+(nz(W*.07,lw - 3.8).rg - .5)*.7;float cr=pow(nz(cw,lw - 2.6).b,24.)+pow(nz(cw*2.7+.4,lw - 1.2).b,30.)*.5,bub=smoothstep(.70,.82,nz(W*.9,lw - .2).r)*.10;
ice=mix(vec3(.050,.105,.135),vec3(.012,.030,.045),smoothstep(.1,.8,thin));ice=mix(ice,vec3(.42,.55,.62),clamp(cr*1.5+bub,0.,.75)*(1. - thin*.55));ice+=vec3(.03,.06,.07)*n0;
if(uCrack.z > .01){float d=length(W - uCrack.xy),a=atan(W.y - uCrack.y,W.x - uCrack.x),rr=uCrack.z*2.6,sp1=abs(fract(a*1.432+nz(W*.5,0.).r*.5)- .5),ln=smoothstep(.055/max(d,.25),.0,abs(sp1 - .25))+smoothstep(.05,.0,abs(fract(d*1.1+n1*.8)- .5))*step(.3,nz(W*.3,0.).r);ice=mix(ice,vec3(.85,.93,.97),clamp(ln,0.,1.)*smoothstep(rr,rr*.4,d));}
for(int i=0;i < 6;i++){vec4 h=uHoles[i];if(h.z <=0.)continue;float d=length(W - h.xy)+(nz(W*.35+h.xy,0.).r - .5)*1.1;float k=smoothstep(h.z+.06,h.z - .06,d);gWater=max(gWater,k);blown=max(blown,smoothstep(h.z+.5,h.z+.1,d)*.9*(1. - k));}
float foam=0.;vec2 rip=vec2(0.);if(uThaw.y > .001){
float op=smoothstep(-.03,.05,uThaw.y*1.12 - .06 - nz(W*.12,lw - 3.).r*.42 - smoothstep(-3.4,-.3,edge)*.45*(1. - uThaw.y));vec2 Q=vec2(W.x -(62.*sin(W.y/168.)+27.*sin(W.y/73.+1.)),W.y+uFlow.x);
float sh0=smoothstep(-2.6,-.2,edge);foam=smoothstep(.60 - uFlow.y*.16,.80,nz(vec2(Q.x*.23,Q.y*.052),lw - 2.4).r*.62+nz(vec2(Q.x*.61,Q.y*.27),lw - .9).g*.42+sh0*.10)*(.35+.65*uFlow.y);if(uWave.y > 0.){float q=W.y - uWave.x+sin(W.x*.7)*.8;foam=max(foam,uWave.y*(smoothstep(-3.,0.,q)*exp(-max(q,0.)*.22))*smoothstep(.25,.6,n1+.2));}${nv};
gWater=max(gWater,op);blown*=1. - op;foam*=op;}
ice=mix(ice,mix(vec3(.004,.012,.018),vec3(.016,.040,.040)+n0*vec3(.010,.016,.012),min(1.,uThaw.y*3.)),gWater);ice=mix(ice,vec3(.60,.67,.70),foam*.85);gRip=rip;gFoam=foam;gRough=mix(mix(.16,.34,n1),.04,gWater);gBare=gIce*(1. - blown*(1. - gWater));}
float snowy=max(1. - gIce,blown*gIce*(1. - gWater));
vec3 snow=vec3(.86,.885,.925)*(.94+.08*n0);snow=mix(snow,vec3(.70,.755,.84),sp.r*.55);
float tr=0.;vec2 tg=vec2(0.);{vec2 tuv=(W - uTrailC.xy)*uTrailC.z+.5,tb=abs(tuv - .5);float ti=1. - smoothstep(.44,.49,max(tb.x,tb.y));
if(ti > 0.){float e=uTrailC.w*.75,l=max(0.,lw - 8.+log2(uTrailC.z/uTrailC.w));vec2 a=textureLod(uTrail,tuv+vec2(0.,-e),l).rg,b=textureLod(uTrail,tuv+vec2(.866*e,.5*e),l).rg,c=textureLod(uTrail,tuv+vec2(-.866*e,.5*e),l).rg;
vec3 h=vec3(a.x - a.y*.35,b.x - b.y*.35,c.x - c.y*.35);tr=(a.x+b.x+c.x)*.3333*ti;tg=vec2((h.y - h.z)*1.54,(h.y+h.z - 2.*h.x)*.889)*ti;}}
gDip=tr;tg*=1. - .62*smoothstep(.25,.85,tr);snow=mix(snow,vec3(.52,.62,.78),clamp(tr*1.05,0.,.55));gMelt=0.;vec2 gb=vec2(0.);
if(uThaw.x > .001){float left=snowLeft(W,sp.r,lw);if(uSite.x==2.){
float thaw=smoothstep(.83,1.,uThaw.x);
left=max(left,(1.-thaw)*smoothstep(.57,.69,n0*.62+n1*.29+sp.r*.26));
}
gMelt=1. - left;if(left < .995){
vec2 Wr=mat2(.82,.57,-.57,.82)*W,F=W*.93+vec2(n0,n1)*.42;
float m=nz(W*.047,lw-4.4).g,j=nz(Wr*.163,lw-2.6).r;
float blade=.58*nz(F,lw-.1).r+.42*nz(Wr*vec2(2.9,1.15)+m,lw+1.5).g;
float wet=(1.-smoothstep(.5,4.5,edge))*.7+left*.5;
vec3 gr=mix(vec3(.24,.158,.071),vec3(.101,.176,.043),
smoothstep(.15,.85,uThaw.z*.78+m*.66+j*.24-.4));
gr=mix(gr,vec3(.058,.046,.027),smoothstep(.52,.84,j*.52+m*.22+wet*.39));
gr=mix(gr,vec3(.064,.089,.039),sp.r*.73)*(.55+.91*blade)*(1.-wet*.28-tr*.32);
if(uSite.x==2.){
gr=mix(gr*vec3(1.38,1.19,1.09),vec3(.48,.286,.105),smoothstep(.53,.82,m*.62+j*.5)*blade);
gr=mix(gr,vec3(.043,.026,.017),smoothstep(.03,.27,tr)*.91);
}
snow=mix(gr,snow,left);
gb=(textureLod(uND,F,lw-.1).rg-.5)*.64+(textureLod(uND,Wr*.163,lw-2.6).rg-.5)*.66;
}}

if(uSite.x==3.){
vec2 wind=W*vec2(.017,.079)+W.yx*vec2(.004,-.021);
float bank=nz(wind,lw-3.7).r;
vec2 dn=textureLod(uND,wind,lw-3.7).rg-.5;
gWN=normalize(gWN-vec3(.16*dn.x-.19*dn.y,0.,dn.y*.72));
snow*=.83+.26*bank+.06*n1;
}
if(uSite.x==1.){
vec2 D=W-vec2(168.,318.);
float b=-dot(D,uSite.yz),x=dot(D,vec2(uSite.z,-uSite.y))+.36;
float nest=length(vec2(x*.6,(b-.42)*.87))+.26*(n1-.5);
snow=mix(snow,vec3(.24,.132,.046)*(.49+n1),1.-smoothstep(.7,1.11,nest));
snow*=1.-.93*smoothstep(2.5,5.35,b)*(1.-smoothstep(3.,5.,abs(x)));
}
gRock=0.;vec3 rN=gWN;
if(gWN.y < .95){
vec2 q=textureLod(uHN,W/1024.+.5,0.).rg*2. - 1.;vec3 wn1=max(abs(W.x),abs(W.y))< 510. ? vec3(q.x,sqrt(max(.01,1. - dot(q,q))),q.y): gWN;float w=wn1.z*wn1.z/max(1e-4,wn1.x*wn1.x+wn1.z*wn1.z)+(ign(gl_FragCoord.xy)- .5)*.5,lod=log2(max(length(dpx),length(dpy))*256.*.31+1e-4);vec3 r0=rockH(vWP,w,lod);
float st1=nz(vec2(W.x+W.y*.4,vWP.y*1.7)*.017,max(0.,lod - 4.)).r,rk=smoothstep(.86,.66,wn1.y+(st1 - .5)*.40+(r0.z - .5)*.20)*max(smoothstep(16.,34.,vWP.y),smoothstep(.72,.56,wn1.y));
float ledge=smoothstep(.80,.97,r0.y+(r0.z - .5)*.5)*smoothstep(.36,.60,nz((W+vWP.y*.7)*.043,max(0.,lod - 2.)).g)*smoothstep(.10,.42,wn1.y+r0.z*.3);rk*=1. - ledge*.92;gRock=rk;
if(rk > .01){rN=wn1;if(dist < 150.){float hx=rockH(vWP+dpx,w,lod).x - r0.x,hy=rockH(vWP+dpy,w,lod).x - r0.x;vec3 R1=cross(dpy,wn1),R2=cross(wn1,dpx);float det=dot(dpx,R1);rN=normalize(abs(det)*wn1 - sign(det)*1.15*(hx*R1+hy*R2));}
vec3 rc=mix(vec3(.105,.108,.122),vec3(.30,.285,.27),clamp(r0.x*.85+(st1 - .5)*.8,0.,1.));rc=mix(rc,vec3(.23,.185,.15),smoothstep(.52,.70,st1)*.5);snow=mix(snow,rc,rk*.95);}}
diffuseColor.rgb=mix(ice,snow,snowy);
{
float le=log2(.1+dist*.012);vec2 g=vec2(0.);if(gMelt < .97)${rv};
g*=48.*(snowy*(1. - gMelt*.8)*1.25+.06);g -=tg*(.5/(2.*uTrailC.w/uTrailC.z))*snowy*1.1;g+=gb*gMelt*snowy;gWN=normalize(gWN+vec3(-g.x,0.,-g.y));
if(gWater > .1){vec2 r=uThaw.y > .001 ? gRip*(1.4+uFlow.y): nz(W*.6+uTime*.03,0.).rg - .5;gWN=normalize(vec3(r.x*.15,1.,r.y*.15));}if(gRock > .01)gWN=normalize(mix(gWN,rN,gRock));}`,normal_fragment_begin:``,normal_fragment_maps:``,lights_fragment_begin:`
{vec3 V=-toC/dist,L=uSunDir,sun=SUN,dif=diffuseColor.rgb;float sh=sunSh(),nl=dot(gWN,L),spark=snowy*(1. - gRock)*(1. - gMelt);if(uHawk.w > .01){vec2 q=W - uHawk.xy;float cs=cos(uHawk.z),sn=sin(uHawk.z);q=vec2(q.x*cs - q.y*sn,q.x*sn+q.y*cs);float wing=smoothstep(.22,-.05,abs(q.y+abs(q.x)*.22)- .30*(1. - abs(q.x)*.55))*smoothstep(1.75,1.45,abs(q.x)),body=smoothstep(.25,-.05,length(q*vec2(4.2,1.15)- vec2(0.,.1))- .95);sh*=1. - max(wing,body)*uHawk.w*.85;}vec3 H=normalize(L+V);float nh=max(dot(gWN,H),0.),nv=max(dot(gWN,V),.02);

float wrap=max(0.,(nl+.45)/1.45)- max(0.,nl);vec3 lit=sun*dif*(RECIPROCAL_PI*max(nl,0.)*sh+vec3(.22,.34,.55)*(wrap*spark*.55*(.35+.65*sh)));

float vh=1. - max(dot(V,H),0.),v2=vh*vh,fr=.04+.96*v2*v2*vh;{float a=.67,q=nh*nh*(a*a - 1.)+1.;lit+=sun*(a*a*RECIPROCAL_PI/(q*q)*.25/max(mix(nv*max(nl,0.),1.,.28),.1)*fr*max(nl,0.)*sh*spark);}
vec3 amb=skyAmb(gWN)*(dif+.02)*(1. - clamp(gDip*.42+sp.r*.22,0.,.7));
if(gBare > .003){
float a=max(gRough*gRough,.004),q=nh*nh*(a*a - 1.)+1.,F=.04+.96*pow(1. - nv,5.)*(1. - gRough*.7);F*=1. - gFoam*.9;amb+=skyRefl(reflect(-V,gWN))*F*gBare;lit+=sun*min(a*a*RECIPROCAL_PI/(q*q)*.25/max(nv*max(nl,.05),.05),60.)*fr*max(nl,0.)*sh*gBare;}
if(dist < 26. && spark > .1){vec2 sc=W*58.,id=floor(sc);float r=hash12(id);if(r > .88){
vec3 fn=normalize(vec3(hash12(id+7.1)- .5,1.05,hash12(id+3.7)- .5));lit+=sun*(pow(max(dot(fn,H),0.),900.)*smoothstep(.5,.1,length(fract(sc)- .5))*9.*spark*sh*smoothstep(26.,8.,dist));}}
reflectedLight.directDiffuse=lit;reflectedLight.indirectDiffuse=amb;}`}}),this.mesh=new y(o,s),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,e.add(this.mesh),this.mountains=this.makeMountains(),e.add(this.mountains)}makeMountains(){let e=[],t=[],n=[];for(let n=0;n<13;n++)for(let r=0;r<220;r++){let i=n/12,a=560+i*2100,o=r/220*Math.PI*2,s=Math.cos(o)*a,c=Math.sin(o)*a,l=-30+Math.sin(Math.PI*Math.min(1,i*1.08+.04))**.9*(120+640*((e,t)=>{let n=0,r=.5,i=e;for(let e=0;e<5;e++)n+=(1-Math.abs(2*nr(s*i+t,c*i-t,1)-1))*r,r*=.5,i*=2.1;return n})(1/900,40)**2.1)*(.62+.5*nr(Math.cos(o)*2+5,Math.sin(o)*2+5,2));e.push(s,l,c),t.push(1,1,1)}for(let e=0;e<12;e++)for(let t=0;t<220;t++){let r=e*220+t,i=e*220+(t+1)%220;n.push(r,i,r+220,i,i+220,r+220)}let r=new et;r.setAttribute(`position`,new J(e,3)),r.setIndex(n),r.computeVertexNormals();let a=hr(new i,{key:`mount`,noFog:!0,frag:{map_fragment:`float mt=texture2D(uNoise,vWP.xz*.0021+vWP.y*.0013).r,m2=texture2D(uNoise,vec2(vWP.x+vWP.z,vWP.y*2.2)*.0065).g;vec3 fnv=normalize(cross(dFdx(vWP),dFdy(vWP)));float slope=abs(fnv.y);float rock=smoothstep(.86,.60,slope+(m2 - .5)*.55+(mt - .5)*.25);float forest=smoothstep(150.,60.,vWP.y+mt*80.)*smoothstep(.35,.6,m2+.15);
diffuseColor.rgb=mix(vec3(.80,.85,.93),vec3(.17,.18,.22),rock*.85);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.09,.10),forest*.8);{float lo=smoothstep(230.,90.,vWP.y+mt*90.+m2*40.)*uThaw.x;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.10,.125,.055),vec3(.055,.085,.045),forest),lo*(1. - rock*.7));}`,tonemapping_fragment:`{vec3 rd=normalize(vWP - cameraPosition);float L=length(vWP - cameraPosition);float f=1. - exp(-L*.00042*(1.+uFog.x*120.));f=max(f,exp(-max(vWP.y,0.)*.012)*.75);f=mix(f,1.,uFog.z);gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeCol(rd),f);}
#C
 gl_FragColor.rgb=scentGrade(gl_FragColor.rgb);`}});a.side=2;let o=new y(r,a);return o.frustumCulled=!1,o}},av=(e,t)=>{let n=new us(new Float32Array(e*t),t);return n.setUsage(I),n},ov=class{max;mesh;constructor(e,t=48){this.max=t;let n=(e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296)(5),r=[],a=[],o=[],s=Array.from({length:13},()=>.84+n()*.2),c=[[.55,.06,0],[.9,.04,.55],[1,-.05,1],[1.01,-.34,1.4],[.9,-1,1.8],[.97,-.3,2],[1.17,-.3,3]];r.push(0,.08,0),a.push(0);for(let[e,t,i]of c)for(let o=0;o<13;o++){let c=(o+(n()-.5)*.15)/13*6.2832,l=s[o]*e;r.push(Math.cos(c)*l,t,Math.sin(c)*l),a.push(i)}let l=(e,t)=>1+e*13+t%13;for(let e=0;e<13;e++){o.push(0,l(0,e+1),l(0,e));for(let t of[0,1,2,3,5])o.push(l(t,e),l(t,e+1),l(t+1,e),l(t,e+1),l(t+1,e+1),l(t+1,e))}let u=new et;u.setAttribute(`position`,new J(r,3)),u.setAttribute(`k`,new J(a,1)),u.setIndex(o),u.computeVertexNormals();let d=hr(new i,{key:`floe`,vertHead:`attribute float k; varying float vK; varying vec2 vL;`,vert:{begin_vertex:`#C
 vK = k; vL = position.xz * length(instanceMatrix[0].xyz) + instanceMatrix[0].xz * 3.; if (k > 1.9) transformed.y = (.016 - instanceMatrix[3].y) / instanceMatrix[1].y;`},fragHead:`varying float vK; varying vec2 vL;`,frag:{map_fragment:`float n=texture2D(uNoise,vL*.23).r,n2=texture2D(uNoise,vL*1.1+.3).g;vec3 wn=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz);
if(vK > 1.9){float t=vK - 2.;if(n2*.8+texture2D(uNoise,vL*.9+vec2(0.,uTime*.53)).r*.5 < .42+t*.55)discard;diffuseColor.rgb=vec3(.54,.67,.74)*(.67+n*.71);}
else{vec3 ice=mix(vec3(.034,.14,.22),vec3(.38,.64,.76),clamp(n2*.7+(vWP.y+.1)*1.6,0.,1.)),snow=mix(vec3(.80,.85,.91),vec3(.60,.71,.80),smoothstep(.52,.70,n)*.8);float s=smoothstep(.45,.80,wn.y+(n - .5)*.5)*(1.-smoothstep(.72,1.15,vK+(n2-.5)*.7));diffuseColor.rgb=mix(ice,snow,s);}`,normal_fragment_maps:`if(vK < 1.5){vec2 g=texture2D(uND,vL*.37).rg - .5;normal=normalize(normal+(viewMatrix*vec4(-g.x,0.,-g.y,0.)).xyz*.55);}else normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`}});this.mesh=new ls(u,d,t),this.mesh.instanceMatrix.setUsage(I),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.visible=!1,this.mesh.count=0,this.mesh.renderOrder=-5,e.add(this.mesh)}flush(e){this.mesh.count=e,this.mesh.visible=e>0,e&&nc(this.mesh.instanceMatrix,e*16)}},sv=`uniform sampler2D uH,uSplat;attribute vec2 off;${_0}
vec4 spot(float S,out vec2 h){vec2 c=floor(uFocus.xz/S+.5)+off;h=vec2(hash12(c+17.3),hash12(c*1.37+91.1));vec2 p=(c+(h - .5)*.95)*S;vec4 sp=textureLod(uSplat,p/1024.+.5,0.);float rd=(sp.a - .5)*24.;return vec4(p.x,hB(p).x,p.y,smoothstep(1.2,3.2,rd)*(1. - snowLeft(p,sp.r,0.)*.85));}`,cv={uH:{value:on},uSplat:{value:E}};function lv(e,t,n,r){let i=[];for(let e=-t;e<=t;e++)for(let n=-t;n<=t;n++)n*n+e*e<=t*t&&i.push([n,e]);i.sort((e,t)=>e[0]*e[0]+e[1]*e[1]-t[0]*t[0]-t[1]*t[1]);let a=Math.min(n,i.length),o=new ri;o.index=e.index;for(let t in e.attributes)o.setAttribute(t,e.attributes[t]);o.setAttribute(`off`,new us(new Float32Array(i.slice(0,a).flat()),2)),o.instanceCount=a;let s=new y(o,r);return s.frustumCulled=!1,s.receiveShadow=!0,s.visible=!1,s}var uv=class{grass;bloom;constructor(e,t){let n=[],r=[],a=[];for(let e=0;e<3;e++){let t=e/3*Math.PI+.3,i=Math.cos(t)*.5,o=Math.sin(t)*.5,s=n.length/3;n.push(-i,-.05,-o,i,-.05,o,-i*1.1,.95,-o*1.1,i*1.1,.95,o*1.1),r.push(0,0,1,0,0,1,1,1),a.push(s,s+1,s+2,s+1,s+3,s+2)}let o=new et;o.setAttribute(`position`,new J(n,3)),o.setAttribute(`normal`,new J(n.map((e,t)=>+(t%3==1)),3)),o.setAttribute(`uv`,new J(r,2)),o.setIndex(a),this.grass=lv(o,24,1800,hr(new i({map:t,side:2,alphaTest:.36}),{key:`meadow`,uniforms:cv,vertHead:`${sv}varying vec2 vG;`,vert:{begin_vertex:`vec2 h;vec4 p=spot(0.82,h);float far=1. - smoothstep(${(19.68*.72).toFixed(1)},${19.2864.toFixed(1)},length(p.xz - uFocus.xz)),lush=textureLod(uNoise,p.xz*.021+.4,0.).g,z=far*p.w*smoothstep(.30,.55,lush+h.x*.35)*sqrt(uThaw.z)*(.31+h.y*.43),a=h.x*6.2832;vG=vec2(lush,h.y);
vec3 transformed=vec3(p.x,p.y - .02,p.z);{vec3 q=position;q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;float w=length(uWind.xz),b=uv.y*uv.y;z*=smoothstep(1.1,2.6,distance(cameraPosition,p.xyz));transformed+=q*vec3(z,z*(.8+h.y*.5),z);transformed.xz+=(uWind.xz/max(w,.1))*b*z*(min(w,12.)*.035*(.7+.5*sin(uTime*2.1+p.x*.5+p.z*.6))+.06);vec2 d=transformed.xz - uFocus.xz;float l=length(d);transformed.xz+=d/max(l,.05)*b*z*.8*smoothstep(.85,.2,l);if(z < .02)transformed=vec3(p.x,p.y - 2.,p.z);}`},fragHead:`varying vec2 vG;`,frag:{normal_fragment_begin:`vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);`,map_fragment:`#C
{float l=dot(sampledDiffuseColor.rgb,vec3(.4,.45,.15));vec3 dry=vec3(.48,.34,.16),green=mix(vec3(.12,.24,.05),vec3(.34,.42,.12),vG.y);diffuseColor.a=min(1.,diffuseColor.a*1.3);diffuseColor.rgb=mix(dry,green,smoothstep(.22,.75,uThaw.z*.8+vG.x*.4 - vMapUv.y*.22))*(.42+l*1.5)*(.36+.84*vMapUv.y);}`,lights_fragment_end:`{vec3 Vw=normalize(vWP - cameraPosition);float bk=max(dot(Vw,uSunDir),0.);reflectedLight.directDiffuse+=SUN*diffuseColor.rgb*(bk*bk*.30*vMapUv.y*gSh);}`}}));let s=new et;s.setAttribute(`position`,new J([-1,0,-1,1,0,-1,-1,0,1,1,0,1],3)),s.setAttribute(`normal`,new J([0,1,0,0,1,0,0,1,0,0,1,0],3)),s.setIndex([0,2,1,1,2,3]),this.bloom=lv(s,27,2200,hr(new i({side:2}),{key:`bloom`,uniforms:cv,vertHead:`${sv}varying vec2 vQ;varying vec3 vC;`,vert:{begin_vertex:`vec2 h;vec4 p=spot(.46,h);float kind=textureLod(uNoise,p.xz*.013+.7,0.).r,patchy=textureLod(uNoise,p.xz*.047,0.).g,far=1. - smoothstep(9.5,12.4,length(p.xz - uFocus.xz)),z=far*p.w*smoothstep(.50,.58,patchy+h.x*.16)*step(.35,h.y)*smoothstep(.35,.95,uThaw.z)*(.026+h.x*.020)*smoothstep(.6,1.6,distance(cameraPosition,p.xyz));
vQ=position.xz;vC=kind < .44 ? vec3(.42,.26,.72): kind < .56 ? vec3(.92,.90,.86): vec3(.93,.70,.12);float a=h.y*40.;vec3 transformed=vec3(p.x,p.y+.10+h.y*.13,p.z);{vec3 q=position;q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;q.y=q.x*(h.x - .5)*1.5+q.z*(h.y - .6)+.25*dot(position.xz,position.xz)*.5;transformed+=q*z;transformed.xz+=uWind.xz*.008*sin(uTime*2.3+p.x);if(z < .01)transformed=vec3(p.x,p.y - 2.,p.z);}`},fragHead:`varying vec2 vQ; varying vec3 vC;`,frag:{normal_fragment_begin:`vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);`,map_fragment:`{float r=length(vQ),a=atan(vQ.y,vQ.x),pt=.62+.34*abs(cos(a*3.));if(r > pt)discard;diffuseColor.rgb=r < .24 ? vec3(.95,.66,.08): vC*(.62+.5*r);}`,lights_fragment_end:`reflectedLight.indirectDiffuse += diffuseColor.rgb * .05;`}})),e.add(this.grass,this.bloom)}show(e){this.grass.visible=e>.05,this.bloom.visible=e>.4}prime(e){this.grass.visible=this.bloom.visible=e}},dv=class{fly;vole;ph;M=new gt;Q=new c;E=new te(0,0,0,`YXZ`);A=new K;B=new K;constructor(e,t=6){let n=new et;n.setAttribute(`position`,new J([0,0,.5,1,0,.9,.75,0,-.1,.6,0,-.8,0,0,-.35,-1,0,.9,-.75,0,-.1,-.6,0,-.8],3)),n.setAttribute(`normal`,new J(Array.from({length:24},(e,t)=>+(t%3==1)),3)),n.setIndex([0,1,2,0,2,4,4,2,3,0,6,5,0,4,6,4,7,6]),this.ph=av(t,1),n.setAttribute(`ph`,this.ph);let r=hr(new i({side:2}),{key:`butterfly`,vertHead:`attribute float ph; varying vec2 vQ; varying float vT;`,vert:{begin_vertex:`vec3 transformed=position;vQ=position.xz;vT=fract(ph*.37);{float f=sin(ph)*1.15+.25,x=abs(position.x);transformed.x=sign(position.x)*x*cos(f);transformed.y=x*sin(f);}`},fragHead:`varying vec2 vQ; varying float vT;`,frag:{normal_fragment_begin:`vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);`,map_fragment:`float e=max(abs(vQ.x),abs(vQ.y)*.9);diffuseColor.rgb=mix(vec3(.95,.55,.10),vec3(.05,.04,.04),smoothstep(.72,.80,e));if(abs(vQ.x)< .07)diffuseColor.rgb=vec3(.05);`,lights_fragment_end:`reflectedLight.indirectDiffuse += diffuseColor.rgb * .12;`}});this.fly=new ls(n,r,t);let a=[],o=[],s=[],c=(e,t,n,r,i,c,l,u=7,d=5)=>{let f=a.length/3;for(let s=0;s<=d;s++)for(let f=0;f<u;f++){let p=s/d*Math.PI,m=f/u*6.2832;a.push(e+Math.sin(p)*Math.cos(m)*r,t+Math.sin(p)*Math.sin(m)*i,n+Math.cos(p)*c),o.push(...l)}for(let e=0;e<d;e++)for(let t=0;t<u;t++){let n=f+e*u+t,r=f+e*u+(t+1)%u;s.push(n,n+u,r,r,n+u,r+u)}};c(0,.055,0,.042,.046,.075,[.2,.125,.07]),c(0,.062,.072,.028,.03,.038,[.24,.15,.085]),c(.024,.092,.06,.012,.014,.006,[.3,.19,.13],5,3),c(-.024,.092,.06,.012,.014,.006,[.3,.19,.13],5,3),c(0,.035,-.105,.006,.006,.05,[.16,.1,.07],4,3),c(.015,.068,.102,.006,.006,.005,[.01,.01,.01],4,3),c(-.015,.068,.102,.006,.006,.005,[.01,.01,.01],4,3);let l=new et;l.setAttribute(`position`,new J(a,3)),l.setAttribute(`color`,new J(o,3)),l.setIndex(s),l.computeVertexNormals(),this.vole=new ls(l,hr(new i({vertexColors:!0}),{key:`vole`}),t);for(let t of[this.fly,this.vole])t.instanceMatrix.setUsage(I),t.frustumCulled=!1,t.visible=!1,t.count=0,e.add(t);this.vole.castShadow=!1}put(e,t,n,r,i,a,o,s,c=0){this.E.set(o,a,0),this.Q.setFromEuler(this.E),this[e].setMatrixAt(t,this.M.compose(this.A.set(n,r,i),this.Q,this.B.setScalar(s))),e===`fly`&&this.ph.setX(t,c)}flush(e,t){let n=this[e];n.count=t,n.visible=t>0,t&&(nc(n.instanceMatrix,t*16),e===`fly`&&nc(this.ph,t))}},fv=(e,t)=>{let n=new us(new Float32Array(e*t),t);return n.setUsage(I),n},pv=class{mesh;st;M=new gt;Q=new c;E=new te(0,0,0,`YXZ`);S=new K;constructor(e,t=1){let n=[],r=[],a=[],o=[],s=[.085,.05,.026],c=[.4,.235,.085],l=[[.47,.006,.01,-.015,[.09,.08,.07]],[.43,.024,.03,.012,[.55,.4,.1]],[.37,.048,.052,.03,c],[.27,.058,.062,.022,c],[.12,.105,.105,0,s],[-.05,.11,.1,-.008,s],[-.22,.06,.055,0,s],[-.33,.058,.022,.004,[.42,.37,.3]],[-.46,.13,.008,.004,[.4,.36,.3]],[-.52,.15,.005,.002,[.05,.035,.022]]];for(let[e,t,i,o,s]of l)for(let c=0;c<8;c++){let l=c/8*6.2832;n.push(Math.cos(l)*t,o+Math.sin(l)*i,e),r.push(0),a.push(...s)}for(let e=0;e<l.length-1;e++)for(let t=0;t<8;t++){let n=e*8+t,r=e*8+(t+1)%8;o.push(n,r,n+8,r,r+8,n+8)}for(let e of[-1,1]){let t=n.length/3;for(let t=0;t<=7;t++){let i=t/7*.8,o=.15+.06*Math.sin(i*3.4),s=o-.43+i*i*.1+(t%2?.012:0);for(let[t,c]of[[o,[.13,.078,.038]],[o-.16,[.105,.062,.032]],[s,[.045,.03,.02]]])n.push(0,.045,t),r.push(e*Math.max(i,.001)),a.push(...c)}for(let e=0;e<7;e++)for(let n=0;n<2;n++){let r=t+e*3+n;o.push(r,r+1,r+3,r+1,r+4,r+3)}for(let t=0;t<6;t++){let i=n.length/3,s=.19-t*.066,c=.24-Math.abs(t-1.6)*.03,l=.16-t*.15;for(let[t,i]of[[0,.036],[0,-.036],[.62,.022],[.62,-.026],[1,0]])n.push(0,.045+t*.035,s+i+Math.sin(l)*t*c),r.push(e*(.795+Math.cos(l)*t*c)),a.push(.04,.028,.02);o.push(i,i+1,i+2,i+1,i+3,i+2,i+2,i+3,i+4)}}let u=new et;u.setAttribute(`position`,new J(n,3)),u.setAttribute(`normal`,new J(n.map((e,t)=>+(t%3==1)),3)),u.setAttribute(`w`,new J(r,1)),u.setAttribute(`color`,new J(a,3)),u.setIndex(o),this.st=fv(t,3),u.setAttribute(`st`,this.st);let d=hr(new i({side:2,vertexColors:!0}),{key:`eagle`,vertHead:`attribute float w; attribute vec3 st;`,vert:{begin_vertex:`vec3 transformed=position;{float s=abs(w),d=sign(w),op=st.x;if(s > 0.){float f=sin(st.y)*st.z+.10,f2=sin(st.y - .8)*st.z*1.2+.06,u=min(s,.42),v=max(s - .42,0.),sweep=(1. - op);transformed.x=d*(.07+u*cos(f)*(.45+.55*op)+v*cos(f2)*(.25+.75*op));transformed.y+=u*sin(f)+v*sin(f2)- v*sweep*.1;transformed.z+=u*sweep*.25 - v*(.10+sweep*.85);}}`},frag:{normal_fragment_begin:`vec3 normal = normalize(cross(dFdx(vWP), dFdy(vWP))); normal *= sign(dot(normal, cameraPosition - vWP) + 1e-5); normal = normalize((viewMatrix * vec4(normal, 0.)).xyz);`}});this.mesh=new ls(u,d,t),this.mesh.instanceMatrix.setUsage(I),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.count=0,e.add(this.mesh)}put(e,t,n,r,i,a,o,s,c){this.E.set(r,n,i),this.Q.setFromEuler(this.E),this.mesh.setMatrixAt(e,this.M.compose(t,this.Q,this.S.setScalar(a))),this.st.setXYZ(e,o,s,c)}flush(e){let t=this.mesh;t.count=e,t.visible=e>0,e&&(nc(t.instanceMatrix,e*16),nc(this.st,e*3))}},mv=class{max;mesh;list=[];constructor(e,t,n=8,r=!1){this.max=n;let a=[],o=[],s=[],c=[],l=r?16:10,u=r?24:8,d=9,f=()=>(d=Math.imul(d,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<=u;e++)for(let t=0;t<=l;t++){let n=e/u,r=t/l*6.2832,i=(.31-n*.07)*(1+Math.sin(r*3+n*5)*.05),c=e===0||e===u?(Math.sin(r*5)*.5+Math.sin(r*3+1))*.07:0;a.push((n-.5)*5.4+c,Math.sin(r)*i+Math.sin(n*3.1)*.04,Math.cos(r)*i),o.push(t/l*1,n*2.6),s.push(0)}for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=e*(l+1)+t,r=n+1,i=n+l+1,a=i+1;c.push(n,i,r,r,i,a)}for(let[e,t]of[[0,-1],[u,1]]){let n=a.length/3;a.push((e/u-.5)*5.4-t*.02,Math.sin(e/u*3.1)*.04,0),o.push(.5,.5),s.push(1);for(let t=0;t<=l;t++){let n=e*(l+1)+t;a.push(a[n*3],a[n*3+1],a[n*3+2]),o.push(0,0),s.push(1.01)}for(let e=0;e<l;e++)t<0?c.push(n,n+1+e,n+2+e):c.push(n,n+2+e,n+1+e)}for(let e=0;e<4;e++){let t=r?[-2.16,-.87,.03,1.91][e]:-1.7+e*1.1+f()*.4,n=r?[.37,2.94,.65,.12][e]:.5+f()*2.1+(e%2?2.6:0),i=r?[.52,.34,.41,.27][e]:.22+f()*.3,l=r?[.057,.039,.048,.03][e]:.055,u=r?2:1;for(let d=0;d<=u;d++){let f=d/u,p=a.length/3,m=d===0?l:r?l*(1-.66*f):.028,h=(r?.18:.26)+f*i;for(let l=0;l<5;l++){let g=l/5*6.2832,_=Math.sin(g)*m;a.push(t+Math.cos(g)*m+f*i*(r&&e%2?-.53:.35),Math.sin(n)*h+_*Math.cos(n)-(r?i*f*f*.86:0),Math.cos(n)*h-_*Math.sin(n)),o.push(l/5*.3,f*.4),s.push(0);let v=(l+1)%5;d<u&&c.push(p+l,p+v,p+5+l,p+v,p+5+v,p+5+l)}r&&d===u&&c.push(p,p+1,p+2,p,p+2,p+3,p,p+3,p+4)}}if(r){let e=(u+1)*(l+1);for(let t=0;t<s.length;t++){let n=a[3*t]*=3.35,r=a[3*t+1]*=1.85;a[3*t+2]*=1.85,t<e&&(o[2*t]*=1.85,o[2*t+1]*=3.35),(t<e||s[t])&&(a[3*t+1]+=Math.max(0,r-.22)*(.43+.13*Math.sin(n*2.3)+.07*Math.sin(n*4.1)))}}let p=new et;p.setAttribute(`position`,new J(a,3)),p.setAttribute(`uv`,new J(o,2)),p.setAttribute(`k`,new J(s,1)),p.setIndex(c),p.computeVertexNormals();let m=hr(new i({map:t,side:2}),{key:r?`fallen-spruce`:`log`,vertHead:`attribute float k; varying float vK;`,vert:{begin_vertex:`#C
 vK = k;`},fragHead:`varying float vK;`,frag:{map_fragment:`vec4 b=texture2D(map,vMapUv);vec3 wn0=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz);float n=texture2D(uNoise,vWP.xz*.9).r,n2=texture2D(uNoise,vWP.xz*3.1+vWP.y).g;diffuseColor.rgb=b.rgb*b.rgb*1.5;if(vK > .5)diffuseColor.rgb=mix(vec3(.34,.22,.11),vec3(.20,.12,.06),step(.5,fract((vK - 1.)*520.+n*.6)));
float up=smoothstep(.15,.75,wn0.y+(n - .5)*.9)*step(vK,.5);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.055,.080,.018),vec3(.16,.20,.045),n2),up*.85*uThaw.x);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.88,.94),up*up*smoothstep(.38,.52,n*.9+n2*.2+up*.15 - uThaw.x*.75+.16));`,normal_fragment_maps:r?`vec2 grain=texture2D(uND,vMapUv).rg - .5;
vec3 slope=vec3(grain.y,grain.x*wn0.z,-grain.x*wn0.y);
diffuseColor.rgb+=b.rgb*.84*(1.-up)*step(vK,.5);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.96),smoothstep(.36,.68,wn0.y+.27*(n-.5))*step(vK,.5));
normal=normalize(normal - mat3(viewMatrix)*slope*(.44-.3*up)*step(vK,.5));`:`#C`}});this.mesh=new ls(p,m,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.visible=!1,this.mesh.count=0,e.add(this.mesh)}lay(e){this.list=e.slice(0,this.max);let t=new te(0,0,0,`YXZ`),n=new c,r=new gt,i=new K(1,1,1);this.list.forEach((e,a)=>{let o=Math.cos(e.yaw),s=Math.sin(e.yaw),c=U(e.x-o*2.3,e.z+s*2.3),l=U(e.x+o*2.3,e.z-s*2.3);t.set(0,e.yaw,Math.atan2(l-c,4.6)),this.mesh.setMatrixAt(a,r.compose(new K(e.x,(c+l)/2+.2,e.z),n.setFromEuler(t),i))}),this.mesh.count=this.list.length,this.mesh.visible=this.list.length>0,this.mesh.instanceMatrix.needsUpdate=!0}},hv=class{puffs;floe;meadow;bugs;hawk;logs;a=new K;b=new K;t=1;dur=1;v=0;vt=0;front=0;life=0;P=new K;constructor(e,t,n,r){this.puffs=r;let i=e.children.length;this.floe=new ov(e),this.meadow=new uv(e,t),this.bugs=new dv(e),this.hawk=new pv(e),this.logs=new mv(e,n);for(let t=i;t<e.children.length;t++)e.children[t].userData.late=!0}season(e,t,n,r=0){this.a.copy(W.uThaw.value),this.b.set(e,t,n),this.dur=Math.max(r,.001),this.t=+!r,r||W.uThaw.value.copy(this.b),this.meadow.show(Math.max(W.uThaw.value.z,r?n:0))}flow(e){this.vt=e}burst(e){this.front=e,this.life=7}prime(e){let{floe:t,bugs:n,hawk:r,logs:i}=this;for(let a of[t.mesh,n.fly,n.vole,r.mesh,i.mesh])a.visible=e,a.count=+!!e;e?this.meadow.prime(!0):this.meadow.show(W.uThaw.value.z)}update(e){this.t<1&&(this.t=Math.min(1,this.t+e/this.dur),W.uThaw.value.lerpVectors(this.a,this.b,this.t*this.t*(3-2*this.t)),this.t===1&&this.meadow.show(this.b.z)),this.v+=(this.vt-this.v)*(1-Math.exp(-e*1.2));let t=W.uFlow.value;t.x=(t.x+this.v*e)%4096,t.y=Math.min(1,this.v/5.5);let n=W.uWave.value;if(this.life>0){this.life-=e,this.front-=e*9.5,n.set(this.front,Math.min(1,this.life/1.5)*1.15);let t=co(this.front),r=is(this.front);for(let e=0;e<2;e++)this.puffs.splash(this.P.set(r+(Math.random()*2-1)*t*.9,.7,this.front-1),7,4.6,1.6)}else n.y=0}};function gv(e,t){let n=[],r=fr(t),i=e?`tltrlttrctlrttlrtrltlrttlv`:`tltrtltrltr`,a=0,o=1;for(let t of i){a+=a?(e?103:109)+Math.floor(r()*24):46;let i=t===`t`?`turn`:t===`l`?`log`:t===`c`?`cub`:t===`v`?`river`:`rift`,s=i===`turn`||i===`cub`?o*(3.6+r()*1.1):0;s&&(o*=-1),n.push({at:a,kind:i,x:s,width:i===`river`?20:i===`rift`?5:0})}return n}var _v=e=>7*Math.sin(e*.021)+4*Math.sin(e*.039),ey=e=>860-e*.245+1.6*Math.sin(e*.03),ty=(e,t)=>ey(-t);function ny(e){return hr(new i,{key:e?`herd-banks`:`valley-banks`,uniforms:e?.uniforms,vertHead:`attribute float shade; varying float vShade;`,vert:{begin_vertex:`#C
 vShade = shade;`,fog_vertex:`#C
 vFog.a = max(vFog.a, smoothstep(85., 290., length(vWP-cameraPosition)));`},fragHead:`varying float vShade;${e?.head||``}
vec4 nz(vec2 p,float l){return textureLod(uNoise,p,l);}
${ev}`,frag:{map_fragment:`vec2 W=vWP.xz;
float dist=length(vWP-cameraPosition),le=log2(.1+dist*.012);
vec3 wn=normalize(vec3(vec4(vNormal,0.)*viewMatrix));
vec3 dx=dFdx(vWP),dy=dFdy(vWP);
vec2 g;${rv};
vec3 N=normalize(wn - vec3(g.x,0.,g.y)*48.*1.31);
float n=texture2D(uNoise,W*.031).r;
diffuseColor.rgb=mix(vec3(.86,.885,.925)*(.94+.08*n),${e?`vec3(.63,.675,.735)`:`vec3(.52,.62,.76)`},vShade);
if(wn.y < .95){
float lod=log2(max(length(dx),length(dy))*256.*.31+.0001);
float w=wn.z*wn.z/max(.0001,dot(wn.xz,wn.xz))+(ign(gl_FragCoord.xy)-.5)*.5;
vec3 r=rockH(vWP,w,lod);
float vein=nz(vec2(W.x+W.y*.4,vWP.y*1.7)*.017,lod-4.).r;
float rock=1.-smoothstep(.65,.88,wn.y+(vein-.5)*.4+(r.z-.5)*.20);
${e?`// 陡壁露岩，坡肩和凹處積雪。避免用整層岩石的等高線當雪邊。
          float shelf=nz(vWP.zy*vec2(.063,.095)+vWP.x*.041,lod-2.).g;
          rock=1.-smoothstep(.46,.84,wn.y+(shelf-.5)*.72+(vein-.5)*.34+(r.z-.5)*.21);`:`rock*=1.-.9*smoothstep(.80,.97,r.y+(r.z-.5)*.5)*smoothstep(.1,.42,wn.y+r.z*.3);`}
vec3 nr=wn;
if(rock>.01 && dist<110.){
vec3 rx=cross(dy,wn),ry=cross(wn,dx);
float det=dot(dx,rx);
nr=normalize(max(abs(det),1.e-9)*wn - sign(det)*${e?`.38`:`1.15`}*
((rockH(vWP+dx,w,lod).x-r.x)*rx+(rockH(vWP+dy,w,lod).x-r.x)*ry));
}
N=normalize(mix(N,nr,rock));
diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.105,.108,.122),vec3(.30,.285,.27),
clamp(${e?`r.x*.42+.18+(vein-.5)*.61+(shelf-.5)*.48`:`r.x*.85+(vein-.5)*.8`},0.,1.)),rock*.95);
}
${e?.fragment||``}`,normal_fragment_begin:`vec3 normal = mat3(viewMatrix)*N;`,lights_fragment_end:`${e?`
        // 衝刺時在陰影貼圖邊界之前漸退，依雪紋打破規整的投影邊緣。
        if(sprint>0.){
          float fade=smoothstep(11.,20.,length(W-uFocus.xz)+4.*(n-.5))*sprint;
          reflectedLight.directDiffuse+=gDif*RECIPROCAL_PI*SUN*gNL*(1.-gSh)*fade;
        }`:``}
reflectedLight.indirectDiffuse*=1.-vShade*.22;
reflectedLight.indirectDiffuse+=vec3(.015,.026,.05)*max(0.,1.-gNL*3.)*max(0.,wn.y);`}})}var ry=(e,t)=>{let n=Math.abs(e),r=Math.sign(e),i=Math.sin(t*.074+r*2+n*.06)+.52*Math.sin(t*.187+r*n*.21),a=d.smoothstep(n,18,21)*(1-d.smoothstep(n,21,26));return Math.max(0,n-8)*(.24+.08*i)+a*(2.7+1.4*Math.sin(t*.115+r*1.8))+Math.max(0,Math.min(10,n-15))*(1.1+.45*i)+Math.max(0,n-29)*(.46+.18*Math.cos(t*.039+r))+Math.max(0,Math.min(5,n-10))*.32*(1+Math.sin(t*.32+n))},iy=class{stage;group=new rs;hidden=[];wall;strip;shared=new Map;lastCell=-1/0;mist=0;constructor(e,t,n,r){this.stage=e;let a=fr(n),o=t[t.length-1].at+202,s=new Set([e.sky.mesh,e.sky.sun,e.sky.sun.target,e.puffs.mesh,e.snow.mesh]);for(let t of e.scene.children)t.visible&&t.isMesh&&!s.has(t)&&(this.hidden.push(t),t.visible=!1);e.valley=!0,e.scene.add(this.group);let c=t.find(e=>e.kind===`cub`)?.at??-500,l=e=>r?d.smoothstep(Math.min(Math.abs(e-c-24),Math.abs(e-o+196)),49,96):1,f=(e,t)=>ry(e,t)*(.045+.955*Math.max(l(t),d.smoothstep(Math.abs(e),56,104)));this.strip=function(e,t,n){let r=[-185,-88,-48,-33,-27,-24,-21,-20,-19,-18,-16,-14,-12,-10,-9,-8,-6,-4,-2,0,2,4,6,8,9,10,12,14,16,18,19,20,21,24,27,33,48,88,185],a=[],o=[],s=[],c=[],l=[],u=[],d=[],f=(e,t)=>{for(let n=t+1;n<t+r.length;n++){let t=n-r.length;e.push(t-1,t,n,t-1,n,n-1)}},p={value:0},m=e=>.54*Math.sin(e*2.2)+.46*Math.cos(e*1.31),h=!1,g=(e,i=!1)=>{let c=a.length/3,l=Math.max(0,-40-e,e-t+88);for(let t of r){let r=n(t,e)+l*(1.04+.23*Math.sin(t*.11+e*.04)+.13*Math.sin(t*.31)),s=i?m(t):0;a.push(_v(e)+t,ey(e)+r+s*.42,-e+s),o.push(Math.min(.76,Math.max(0,Math.abs(t)-8)*.13)*(.72+.26*Math.cos(t+e*.48)))}h&&(f(s,c),d.push(e)),h=!0},_=-132;for(let t of e)if(t.width){let e=t.at,i=e+t.width,a=ey(i)-(t.width>5?7:4);for(;_<e-.5;_+=3)g(_);let o=t.kind===`river`;g(e,o),h=!1,g(i,o),_=i+3;let s=e=>a+Math.max(0,Math.abs(e)-48)*.38,d=(t,i,a,d)=>{let p=c.length/3,h=t===e?-1:1;for(let e of r){let r=ey(t)+n(e,t),u=.5+.28*Math.sin(e*2.3+t)+.18*Math.cos(e*4.7),d=i===0?0:i===1?.58:i<.1?.08+u*.04:.16+u*.77*i,f=o?m(e)*(1-i):0;c.push(_v(t)+e,r+(s(e)-r)*i+f*.42,-t+h*d+f),l.push(a&&Math.abs(e)<=48?0:o&&!a?2:1,a?1:1-i)}d&&f(u,p)};if(o)for(let t=-12;t<=12;t++){let r=t*1.14,i=ey(e)+n(r,e)+m(r)*.42,a=-e+m(r),o=c.length/3;for(let[n,o,s]of[[-.74,-.26,0],[.76,-.17,0],[.17,-2.34,-.63],[0,-.72,-1.15]])c.push(_v(e)+r+n,i+o,a+s),l.push(3.44+.41*Math.sin(t*57),1+o*.2);for(let e of[0,1,2,0,3,1,1,3,2,2,3,0])u.push(o+e)}for(let t of[0,.055,.13,.44,.78,1])d(e,t,!1,t>0);d(e,1,!0,!1);for(let t of[.17,.5,.83]){let n=c.length/3;for(let n of r)c.push(_v(e)+(_v(i)-_v(e))*t+n,s(n),-e-(i-e)*t),l.push(Math.abs(n)<=48?0:1,0);f(u,n)}d(i,1,!0,!0);for(let e of[1,.78,.44,.13,.055,0])d(i,e,!1,e<1)}for(;_<=t;_+=3)g(_);let v=(e,t,n,r,i)=>{let a=new et;return a.setAttribute(`position`,new J(e,3)),a.setAttribute(n,new J(r,i)),a.setIndex(t),a.computeVertexNormals(),a},b=new y(v(a,s,`shade`,o,1),ny()),x=new y(v(c,u,`uv`,l,2),function(e){return hr(new i,{key:`valley-ice`,uniforms:{uCrash:e},vertHead:`varying vec2 vShelf; uniform float uCrash;`,fragHead:`varying vec2 vShelf;uniform float uCrash;${tv}`,vert:{begin_vertex:`#C
vShelf=uv;
if(uv.x>2.5){
float t=clamp(uCrash-.22*fract(uv.x),0.,1.);
transformed+=vec3(sin(uv.x*51.)*t,1.5*t-13.*t*t,-(2.+fract(uv.x)*4.)*t);
}`,fog_vertex:`#C
 vFog.a = max(vFog.a, smoothstep(85., 290., length(vWP-cameraPosition)));`},frag:{map_fragment:`vec3 wn=normalize(vec3(vec4(vNormal,0.)*viewMatrix));
vec2 Q=vWP.zx - vec2(0.,uTime*2.6);
float lw=log2(max(.001,length(fwidth(Q))*256.));
vec2 uvIce=vec2(vWP.x+vWP.z*.35,vWP.y)*vec2(.16,.095);
vec3 frost=texture2D(uNoise,uvIce).rgb;
vec2 grad=texture2D(uND,uvIce).rg-.5;
float ice=vShelf.x;
if(ice > .5){
float vein=pow(frost.b,18.);
float cap=smoothstep(.88,1.,vShelf.y+(frost.r-.5)*.18);
diffuseColor.rgb=mix(vec3(.026,.09,.16),vec3(.28,.61,.72),vShelf.y)
*(.58+.74*frost.g)+vec3(.26,.34,.37)*vein;
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.87,.94),cap);
if(ice>1.5){
float split=abs(fract(vWP.x*.29+.32*frost.r+.14*grad.y)-.5);
float opened=smoothstep(0.,.26,uCrash);
float seam=1.-smoothstep(.006,.025+.045*opened,split);
diffuseColor.rgb*=1.-.79*seam;
diffuseColor.rgb+=vec3(.47,.73,.82)*(1.-smoothstep(.01,.13,split))*(1.-seam)*(.3+opened);
diffuseColor.rgb*=.59+.49*vShelf.y;
}
wn=normalize(wn-vec3(grad,grad.x*.35)*.56);
}else{
vec2 rip;${nv};
float foam=smoothstep(.58,.82,textureLod(uNoise,Q*vec2(.23,.052),lw-2.4).r*.62
+textureLod(uNoise,Q*vec2(.61,.27),lw-.9).g*.42+vShelf.y*.24);
wn=normalize(wn-vec3(rip.y,0.,rip.x)*.36);
vec3 eye=normalize(cameraPosition-vWP);
float glint=.10+.65*pow(1.-max(.0,dot(eye,wn)),5.);
diffuseColor.rgb=mix(vec3(.013,.075,.112),vec3(.6,.67,.70),foam*.8);
totalEmissiveRadiance+=skyRefl(reflect(-eye,wn))*glint*(1.-.8*foam);
}`,normal_fragment_begin:`vec3 normal = mat3(viewMatrix)*wn;`}})}(p)),S=x.geometry.attributes.normal;for(let e=0;e<S.count;e++)l[e*2]||S.setXYZ(e,0,1,0);return b.receiveShadow=x.receiveShadow=!0,{surface:b,river:x,crash:p,rows:d,stride:(r.length-1)*6}}(t,o,f),this.group.add(this.strip.surface,this.strip.river);let p=new C,m=(e,t,n,r,i,a,o,s=0)=>{p.position.set(_v(t)+n,ey(t)+r,-t),p.rotation.set(0,s,0),p.scale.set(i,a,o),p.updateMatrix(),e.setMatrixAt(e.count++,p.matrix)};for(let n=-96;n<o;n+=96){let r=e.forest.spruces(32),i=e.forest.outcrops(64,1+n/96);r.count=i.count=0;for(let e=n;e<n+96;e+=6)if(!t.some(t=>t.width&&e>t.at-3&&e<t.at+t.width+3))for(let t of[-1,1]){let n=1.4+a()*3.2,o=t*(12+n+a()*5+14*(1-l(e)));m(i,e,o,f(o,e)-n*.28,n,n*(1.45+a()),n*1.2,a()*6.28);let s=t*(9.3+a()*2),c=.22+a()*.9;if(m(i,e,s,f(s,e)-c*.24,c,c*.94,c*1.35,a()*6.28),a()<.66){let n=5.8+a()*7.7,i=t*(10.6+a()*2.5+a()*15*(1-l(e)));m(r,e,i,f(i,e)-.18,n,n,n,a()*6.28)}}i.castShadow=!0;for(let e of[r,i])e.receiveShadow=!0,e.computeBoundingSphere(),this.shared.set(e,n+48),this.group.add(e)}let g=e.spring.logs.mesh.material.map,_=new mv(this.group,g,t.filter(e=>e.kind===`log`).length,!0).mesh;_.visible=!0;let v=new ls(new pn(.065,.1,2.6,7),hr(new i({map:g}),{key:`valley-post`}),t.length*2),b=new ls(new u(.35,.85,14),hr(new i({color:0xff952d}),{key:`valley-marker`,frag:{map_fragment:`diffuseColor.rgb *= .88+.23*texture2D(uNoise,vWP.xy*1.2).r;`}}),t.length*2);v.count=b.count=0,this.group.add(v,b);for(let e of t){e.kind===`log`&&m(_,e.at,0,.37,1,1,1);for(let t of[-1,1]){let n=e.x+t*(e.x?2.1:7);m(v,e.at,n,1.15,1,1,1),m(b,e.at,n,2.15,1,1,1)}}r&&(this.wall=function(){let e=[],t=[],n=[],r=[],i=fr(1414);for(let[a,o,s,c,l]of[[9,15,21,23,6],[11,11,15,12,1],[16,4,.32,.28,-1.5],[15,8,10,4,-.65],[11,6,6,1.2,-3.84]])for(let u=0;u<a;u++){let d=c>1?0:u%5?1:2,f=(u-(a-1)/2)*o,p=c*(.35+i()*.31),m=d===2?.85:s*(.87+i()*.3),h=d===2?.26:c*(.8+i()*.4),g=e.length/3,_=l<-3;for(let r of[-1,1])for(let i of[-1,1])e.push(f+r*m,_&&i<0?.1:p+i*h,_&&i>0?-2:l),t.push(r,i),n.push(f,p,d);r.push(g,g+1,g+2,g+2,g+1,g+3)}let a=new et;a.setAttribute(`core`,new J(n,3)),a.setAttribute(`position`,new J(e,3)),a.setAttribute(`uv`,new J(t,2)),a.setIndex(r);let o={value:1},s=hr(new h({transparent:!0,depthWrite:!1,side:2}),{key:`valley-surge`,uniforms:{uPower:o},vertHead:`uniform float uPower; attribute vec3 core; varying vec4 roll; varying vec3 edge;`,vert:{begin_vertex:`#C
float s=core.x*.73+core.y,t=uTime,k=1.-uPower;
float a=s+t*(core.z>0.?5.:.48+.23*sin(s));
mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
vec2 d=position.xy-core.xy;
edge.xy=uv;
roll=vec4(r*uv+s,core.z,1.);
if(core.z>0.){
float f=fract(t*.78+s);
roll.w=4.*f*(1.-f)*uPower;
transformed.xy=core.xy+r*d+vec2(f*sin(s)*3.,roll.w*(3.+sin(s)));
transformed.z-=f*6.*smoothstep(7.,19.,modelMatrix[3].z-uFocus.z);
}else{
transformed.xy=core.xy+d*(1.+.1*sin(a*2.)+.32*k);
transformed.x+=sin(a)*1.7+k*core.x*.16;
transformed.y+=cos(a)*.18*core.y;
transformed.z+=max(0.,position.z+3.8)*.18*cos(a*2.);
}
edge.z=transformed.y;
transformed.y+=.245*transformed.z;`},fragHead:`varying vec4 roll; varying vec3 edge;`,frag:{map_fragment:`
vec2 q=roll.xy*.31;
float n=texture2D(uNoise,q).r,d=dot(edge.xy,edge.xy);
if(roll.z>0.){
if(roll.z>1.)d=min(abs(edge.y+.12*edge.x)*3.,abs(edge.y-2.*edge.x)*5.+step(edge.x,0.));
diffuseColor.rgb=roll.z>1.?vec3(.11,.07,.05):uSnowCol*(.84+.5*edge.y);
diffuseColor.a*=roll.w*(1.-smoothstep(.5,1.,d+n*.36));
}else{

vec2 g=texture2D(uND,q+.08*n).ba-.5;
vec2 m=texture2D(uNoise,q*3.4+g*.11-uTime*.09).gb;
float f=.52*n+.32*m.x+.16*m.y;
float h=edge.z,b=1.-smoothstep(1.,23.,h);
float a=1.-smoothstep(.03,1.,d+(.5-f)*.9*(1.-d));
diffuseColor.a*=a*smoothstep(0.,1.6,h)*(.34+.66*b)*(.36+.64*f);
diffuseColor.rgb=uSnowCol*(.46+.52*b+.62*f+.16*g.y)+uSunCol*(.06+.13*f);
}`}});s.forceSinglePass=!0;let c=new y(a,s);return c.frustumCulled=!1,{mesh:c,power:o}}(),this.group.add(this.wall.mesh)),this.focus(0)}focus(e){let t=Math.floor(e/24)*24;if(t===this.lastCell)return;this.lastCell=t;for(let[e,n]of this.shared)e.visible=Math.abs(n-t)<(e.castShadow?155:230);let{rows:n,surface:r,stride:i}=this.strip,a=n.findIndex(e=>e>=t-320),o=n.findIndex(e=>e>t+344);r.geometry.setDrawRange(a*i,((o<0?n.length:o)-a)*i)}fracture(e){this.strip.crash.value=Math.max(0,e-1.15)}avalanche(e,t,n,r=0,i=0){if(!this.wall)return;let{mesh:a,power:o}=this.wall;if(a.visible=n>.01,a.visible)for(o.value=n,a.material.opacity=n*n,a.position.set(_v(e),ey(e),-e),this.mist+=r*32*n;this.mist>=1;){this.mist--;let r=(Math.random()-.5)*64,o=Math.random()<.25;if(this.stage.puffs.emit(a.position.x+r,ey(e+4)+(o?7+Math.random()*12:.35),a.position.z-4,Math.sin(t+r)*4,o?6:1+Math.random()*3,-27,1,o?3:.6,o?8:4.6,(o?.36:.72)*n,6),i>0&&Math.random()<.42){let e=this.stage.cam.position,t=this.stage.cam.matrixWorld.elements,n=Math.random()<.5?-1:1;this.stage.puffs.emit(e.x+n*2.8*t[0]-2*t[8],e.y-.65-2*t[9],e.z+n*2.8*t[2]-2*t[10],-n*6*t[0]-8*t[8],1.2,-n*6*t[2]-8*t[10],.56,.62,2.8,.45*i)}}}dispose(){this.stage.valley=!1;for(let e of this.hidden)e.visible=!0;this.group.removeFromParent();for(let e of this.group.children){let t=e;t.isInstancedMesh&&t.dispose(),this.shared.has(t)||(t.geometry.dispose(),t.material.dispose())}}},ay=class extends c0{rush;gates;world;family=[];index=0;at=0;x=0;bank=0;speed=0;gap=36;held=0;pawCancel=0;stuck=0;helped=!1;tumble=0;takeoff=0;landing=0;air=0;good=!1;steered=!1;rescued=!1;rescue=-1;hop=0;pan=0;runout=22;spray=0;grabs=0;lastMap=-1;mappedAt=-1;mappedGap=-1;mappedX=-10;mappedGate=-1;lastAsk=``;focus={x:0,y:0,z:0,on:!1,behind:!1};controls=[`pause`,`pounce`];constructor(e,t){super(e),this.T=t,this.rush=t.type===`rush`,this.title=sr[t.type].name,this.gates=gv(this.rush,t.seed),this.rescue=this.gates.findIndex(e=>e.kind===`cub`)}sliding=!1;nav={x:0,z:0};get fraction(){return this.index/this.gates.length}get destination(){return this.gate.kind===`cub`?`carry`:this.turn?`ski`:`pounce`}lead(){let e=this.landing||this.gate.at;return this.nav.x=_v(e)+(this.turn?this.gate.x:this.x),this.nav.z=-e,this.nav}get button(){return this.landing||this.tumble>0||this.step===`over`?``:this.picking?`carry`:this.jump?`pounce`:this.sliding?``:`ski`}glide(e=!1){(this.picking||this.jump)&&this.g.input.pressed.add(`pounce`),this.sliding=!0,e&&(this.helped=!0)}get feat(){return this.index}get gate(){return this.gates[this.index]}get distance(){return this.gate.at-this.at}get picking(){return this.gate.kind===`cub`&&this.distance<=1.6&&Math.abs(this.x-this.gate.x)<1.65}get turn(){return this.gate.kind===`turn`||this.gate.kind===`cub`}get jump(){return!this.turn&&this.distance<=16&&this.held>=.42}start(e){let t=this.g,n=this.T,r=X.run,i=r.descent;if(this.index=Math.min(e,this.gates.length-1),this.go(`descent`),this.at=i?.at??(e?this.gates[e-1].at+this.gates[e-1].width+8:0),this.x=i?.x??0,this.gap=i?.gap??36,this.stuck=i?.stuck??0,this.helped=!!i?.assisted,this.steered=!!i?.steered,i?.flight){let e=i.flight;this.speed=e.speed,this.good=e.good,this.arc(e.takeoff),this.fly(0)}this.rescued=this.rush&&e>this.rescue,this.dress(n),t.sound.mood(this.rush?`chase`:`calm`),t.env.ground=ty,t.stage.look2=null,t.noRender||(this.world=new iy(t.stage,this.gates,n.seed,this.rush)),this.world?.focus(this.at),this.world&&this.rush&&this.world.avalanche(this.at-this.gap,0,1),r.party=this.rush?t.crew(2):[],t.team(r.party,_v(this.at)+this.x,-this.at,Math.PI);let a=cl(this.rush?2:1,r.party,r.pups);r.pups=a.map(e=>e.id);for(let e of a){let n=new hc(t.env,e.name,e.coat===`sand`?`pup`:e.coat,.67);n.place(t.player.pos.x,-this.at,Math.PI),t.pups.push(n)}if(this.family=[t.player,...t.mates,...t.pups],this.rescued)this.pickup(!1);else if(this.rush){let e=this.gates[this.rescue];t.pups[t.pups.length-1].place(_v(e.at)+e.x,-e.at,0)}t.hud.root.classList.add(`descent`),t.hud.unlock(this.controls),t.hud.place(`雪崩谷`),t.hud.vitals(1,1,1,0,0,!1),t.hud.duck(!1),t.hud.foe(!1),this.position(),this.instruct()}end(){this.world?.dispose(),this.world=void 0;let e=this.g;e.hud.root.classList.remove(`descent`),e.hud.auto(!1),e.hud.marker(0,0,!1),e.hud.cine(!1);let t=e.player.rig;t.glide=t.want.air=t.airY=t.airPitch=t.yawRate=t.speed=t.earBack=0,e.player.a.fur.u.uSnow.value=0,fl()}moves(){return this.rush?[`slide`,`move`,`lift`,`pounce`]:[`slide`,`move`,`lift`]}progress(){let e=X.run;e&&e.T===this.T&&e.cp!==99&&(e.cp=this.index,e.stat={...this.stat},e.descent={at:this.at,x:this.x,gap:this.gap,stuck:this.stuck,assisted:this.helped,steered:this.steered},this.landing&&(e.descent.flight={takeoff:this.takeoff,speed:this.speed,good:this.good}))}pickup(e){let t=this.g,n=t.pups[t.pups.length-1];this.rescued=!0,n.rig.glide=1,e?(t.grab(n),t.coach.did(`slopeCarry`)):(t.carrying=n,n.carried=!0)}advance(e){let t=this.g;if(e&&!this.helped&&(this.stat.nice++,t.sound.play(`chime`,.58,1.18),t.buzz(16),this.gap=Math.min(40,this.gap+5)),this.index===this.gates.length-1)return this.finale();this.helped&&(this.held=0),this.index++,this.stuck=0,this.helped=this.steered=!1,t.track(this.index)}arc(e){this.takeoff=e,this.landing=this.gate.at+this.gate.width+7,this.gate.kind===`river`&&(this.runout=(this.gate.at-e+this.gap-4)*.36)}fly(e){let t=this.gate.kind===`river`;this.at=Math.min(this.landing,this.at+e*this.speed*(t?.76:1));let n=(this.at-this.takeoff)/(this.landing-this.takeoff);this.air=(t?4.5:2.05)*4*n*(1-n)}launch(){let e=this.g;this.good=this.distance>=6&&this.distance<=12&&this.speed>=11,this.arc(this.at),this.speed=Math.max(14,this.speed),e.kick(5),e.buzz(22),e.sound.play(`whoosh`,.85,this.good?1.22:.94),e.stage.puffs.burst(e.player.pos,15,3,.8)}blocked(e){let t=this.stuck;this.stuck+=e,Math.floor(t/3)!==Math.floor(this.stuck/3)&&this.g.hud.rehand();let n=this.picking?`slopeCarry`:this.jump?`slopeJump`:this.sliding?`slopeTurn`:`slopeSlide`;!this.helped&&(this.g.guide?this.g.guide.canHelp(n,this.stuck):this.stuck>=60)&&(this.helped=!0,this.stat.miss+=3,this.g.hud.auto(!0),this.g.hud.press(`slide`))}tick(e){if(this.step===`over`)return this.celebrate(e);let t=this.g,n=t.input,r=this.gate,i=this.distance;this.pawCancel!==n.pawCancel&&(this.pawCancel=n.pawCancel,this.held=0);let a=n.take(`pounce`),o=n.take(`lift`);t.guide&&a&&(this.sliding=!0);let s=this.sliding||n.pawDown||this.helped,c=!t.guide&&this.helped||t.guide?.easy&&!n.busy&&!n.mag?V(r.x-this.x,-1,1):n.mx*Math.min(1,n.mag);if(n.lookX=n.lookY=0,this.pan=Math.max(0,this.pan-e),this.hop>0&&(this.hop=Math.max(0,this.hop-e),this.hop||(this.air=0)),this.tumble>0)this.tumble-=e,this.held=0;else if(this.hop>0)this.at+=Math.min(Math.max(0,i-3),this.speed*e*.65),this.air=Math.sin(Math.PI*this.hop/.48)*.75,this.hop<=e&&(this.air=this.hop=0,t.stage.puffs.burst(t.player.pos,8,2,.5));else if(this.landing)this.fly(e),this.at===this.landing&&(this.landing=this.air=this.held=0,this.helped||t.coach.did(`slopeJump`),t.impact(t.player.pos,.6),this.advance(this.good));else if(this.picking)this.speed=this.held=0,this.helped||a&&(this.lastAsk!==`lift`||o)?(this.pickup(!this.helped),this.pan=3.6,this.advance(!0)):this.blocked(e);else if((o||this.helped||t.guide&&a)&&this.jump)this.launch();else if(s){this.held||t.sound.play(`whoosh`,.42,.86),this.held+=e,this.held>=.42&&this.held-e<.42&&!this.helped&&t.coach.did(`slopeSlide`),this.bank=m(this.bank,c,10,e);let a=this.x;this.x=V(this.x+this.bank*8.5*e,-6.3,6.3),this.turn&&Math.abs(c)>.2&&(r.x-a)*c>0&&Math.abs(this.x-r.x)<Math.abs(a-r.x)&&(this.steered=!t.guide||n.mag>.15&&n.mx*(r.x-a)>0);let o=Math.abs(r.x-this.x)<1.65&&(!!t.guide||this.helped||(this.steered||!!X.hands.slopeTurn)&&!!X.hands.slopeSlide),s=this.turn?r.kind===`cub`?1.45:o?0:3:3;this.speed=Math.min(this.rush?21:17,this.speed+e*11);let l=Math.max(0,Math.min(i-s,this.speed*e));this.at+=l,i-s<.001&&(this.speed=0,this.blocked(e),this.turn&&!o&&c*(r.x-this.x)<-.2&&this.stuck>20&&this.blocked(e)),this.turn&&o&&this.distance<.01&&r.kind!==`cub`&&(!this.helped&&this.steered&&t.coach.did(`slopeTurn`),this.advance(Math.abs(r.x-this.x)<1.1&&this.speed>10))}else o&&(this.held>=.42&&(this.stat.miss++,this.hop=.48,t.sound.play(`whoosh`,.55),t.buzz(9)),t.hud.rehand()),this.held=0,this.speed=Math.max(0,this.speed-e*30),this.bank=m(this.bank,0,9,e),this.blocked(e);if(this.step!==`over`){if(this.rush){if(this.index===this.rescue&&i>32&&this.distance<=32&&(t.sound.play(`pupcry`,.85),t.stage.puffs.burst(t.pups[t.pups.length-1].pos,8,2,.7)),this.at>0&&!this.landing&&this.tumble<=0){let n=this.speed>12&&s?this.T.hard?.32:.2:3.8;this.gap-=e*n,t.guide?.easy&&(this.gap=Math.max(5,this.gap)),this.gap<=4&&(this.gap=32,this.tumble=1.1,this.stat.miss++,this.speed=0,t.impact(t.player.pos,1.2),t.stage.puffs.burst(t.player.pos,32,6,2.5))}t.gust=V(.68-this.gap*.014,.12,.72);let n=V((17-this.gap)/12,0,1);n&&(t.shake=Math.max(t.shake,.74*n));let a=this.at-this.gap;if(this.landing&&r.kind===`river`){let e=(this.at-this.takeoff)/(this.landing-this.takeoff);a=r.at-4-this.runout*(1-.64*e)/.36}this.world?.avalanche(a,this.t,this.pan||this.gap<18||this.landing&&r.kind===`river`?1:0,e,n)}if(this.world?.focus(this.at),this.position(),this.instruct(),this.speed&&this.held&&!this.air&&(this.spray-=e)<=0){this.spray=.028;let e=t.player.pos,n=t.player.rig.yaw,r=Math.sin(n),i=Math.cos(n);for(let n=-1;n<=1;n+=2){let a=e.x+n*.29*i-.61*r,o=e.z-n*.29*r-.61*i,s=2.2+Math.random()+Math.max(0,n*this.bank)*2.6;t.stage.puffs.emit(a,ey(-o)+.09,o,i*n*s-r*2,2.4+Math.random(),-r*n*s-i*2,.48,.13,.68,.83,6),t.stage.puffs.emit(a+.85*r,ey(-o)-.08,o+.85*i,i*n*s,1.9,-r*n*s,.32,.065,.32,.78,7)}}}}position(){let e=this.g,t=this.at,n=_v(t),r=(_v(t+2)-n)/2;for(let i=0;i<this.family.length;i++){let a=this.family[i],o=a.rig;if(a===e.carrying)continue;let s=a instanceof hc;if(this.rush&&!this.rescued&&i===this.family.length-1){o.want.crouch=.32,o.earBack=.8,a.a.fur.u.uSnow.value=.4;continue}let c=i%2?1:-1,l=n+(i?this.x*.55+c*(1.45+Math.floor((i-1)/2)*1.25):this.x),u=-t+(i?(s?-1.5:.7)+Math.sin(this.t*3+i)*.32:0);a.pos.set(l,ey(-u),u),o.yaw=Math.PI-Math.atan(r+(i?0:this.bank*.58)),o.glide=1,o.speed=0,o.yawRate=this.held&&!this.air?this.bank*(i?.62:1.35):0,o.want.crouch=this.held>0&&!this.air?1:.06,o.want.air=+!!this.air,o.airY=this.air,o.airPitch=this.landing?V((this.landing+this.takeoff-2*t)*.04,-.32,.32):0,o.want.shake=+(this.tumble>0),o.earBack=this.speed*.04,a.a.fur.u.uSnow.value=this.rush?.34:.12}}instruct(){let e=this.g,t=e.hud,n=this.gate,r=``;if(!this.landing&&!this.hop&&this.tumble<=0&&(e.guide?r=this.button?`pounce`:``:this.picking?r=e.input.pawDown?`lift`:`pounce`:this.held<.42?r=`slide`:this.jump?r=`lift`:this.turn&&(Math.abs(this.x-n.x)>=1.65||!this.steered&&!X.hands.slopeTurn)&&(r=`move`)),r===`move`&&(t.aim(this.x<n.x?-Math.PI/2:Math.PI/2),this.grabs!==e.input.grabs&&(this.grabs=e.input.grabs,t.rehand())),r!==this.lastAsk&&(this.lastAsk=r,r===`lift`&&(e.sound.play(this.picking?`pupcry`:`icecrack`,.55),e.buzz(12))),t.hand(r),t.coax(r),t.auto(this.helped),e.guide)return;let i=this.picking?`carry`:r===`lift`?`pounce`:`ski`;t.act(i,!!r&&r!==`move`),t.ready(this.tumble>0||this.landing?0:r?2:1),t.objective(n.kind===`cub`?`carry`:this.turn?`ski`:`pounce`,r===`lift`?`放開`:this.picking?`叼起`:r===`slide`?`按住`:r===`move`?`傾身`:``),this.rush&&t.alert(1-this.gap/40)}ui(){let e=this.g,t=e.hud;if(this.step===`over`||e.guide)return;let n=this.gate,r=this.landing||Math.min(n.at,this.at+24),i=_v(r)+(this.turn?n.x:this.x),a=e.proj(i,ey(r)+1.45,-r,this.focus);a.behind&&(a.x=H.w/2,a.y=H.h*.49),t.marker(a.x,Math.min(a.y,H.h*.54),!0,null,V(1-this.distance/80,0,1)),!e.noRender&&this.t-this.lastMap>=.1&&(this.mappedAt!==this.at||this.mappedX!==this.x||this.mappedGate!==this.index||this.mappedGap!==Math.round(this.gap))&&(this.lastMap=this.t,this.mappedAt=this.at,this.mappedX=this.x,this.mappedGate=this.index,this.mappedGap=Math.round(this.gap),this.map(t.mini,!1))}atlas(){let e=document.createElement(`canvas`);return e.width=e.height=560,this.map(e,!0),e}map(e,t){let n=e.getContext(`2d`),r=this.gates[this.gates.length-1].at+28,i=e=>t?178-e/r*160:131-(e-this.at)*.93,a=e=>92+_v(e)*3;n.setTransform(e.width/184,0,0,e.width/184,0,0),n.fillStyle=`#203e56`,n.fillRect(0,0,184,184),n.beginPath();for(let e=0;e<=100;e++){let o=t?r*e/100:this.at-70+e*2.3;n.lineTo(a(o),i(o))}n.lineWidth=t?7:48,n.strokeStyle=`#b2d5e4`,n.stroke();for(let e of this.gates){let r=i(e.at);r<0||r>184||(n.fillStyle=e===this.gate?`#ffb031`:e.at<this.at?`#78bd8c`:`#493c37`,n.beginPath(),n.arc(a(e.at)+e.x*3,r,t?3:7,0,7),n.fill())}this.rush&&(n.fillStyle=`#f7fbffba`,n.fillRect(0,i(this.at-this.gap),184,80)),n.translate(a(this.at)+this.x*3,i(this.at)),n.beginPath(),n.moveTo(0,-11),n.lineTo(8,8),n.lineTo(-8,8),n.closePath(),n.lineWidth=3,n.strokeStyle=`#182536`,n.stroke(),n.fillStyle=`#ff9343`,n.fill()}finale(){let e=this.g,t=this.gates[this.gates.length-1];this.index=this.gates.length-1,this.at=t.at+t.width+9,this.air=this.landing=this.speed=this.held=0,this.go(`over`),e.clinch(),e.hud.coax(``),e.hud.cine(!0),e.sound.mood(`calm`),e.carrying&&e.drop(),this.position(),e.sound.play(`icebreak`,.85),e.buzz([45,50,80])}celebrate(e){let t=this.st,n=this.g,r=this.gate;if(this.rush){let i=V(1-(t-1.8)/2.9,0,1);this.world?.fracture(t);let a=V(1-Math.abs(t-1.35)/.65,0,1);if(this.world?.avalanche(r.at-4-this.runout*Math.max(0,1-t/1.35),this.t,i,e,a),n.shake=Math.max(n.shake,.84*a),t>=1.35&&t-e<1.35){n.sound.play(`icebreak`,.8,.74);for(let e=-6;e<=6;e++)n.stage.puffs.emit(_v(r.at)+e*1.8,ey(r.at)+.3,-r.at,0,5+Math.random()*6,-11,1.65,1,5,.86,8)}n.gust=i*.46}for(let r=0;r<this.family.length;r++){let i=this.family[r],a=i.rig,o=t-r*.12;a.yaw=Math.PI*(1-V(o/1.7,0,1)-V((o-2.7)/1.5,0,1)),a.want.shake=+(o>=1.8&&o<2.9),i.a.fur.u.uSnow.value=.38*V((2.65-o)*2,0,1),o>=1.8&&o-e<1.8&&n.stage.puffs.burst(i.pos,13,3,.85),o>=4&&o-e<4&&(a.want.howl=1,n.sound.howl(i,.62))}t>=(this.rush?8:6)&&n.finish()}camera(e){let t=this.at,n=this.g.player.pos;if(this.step===`over`){if(this.rush){let r=V((this.st-1.85)/2.55,0,1),i=r*r*(3-2*r);e.pos.set(n.x*.72+_v(t)*.28+2.1*(1-i),n.y+1.15-.05*i,n.z-5.56-1.64*i),e.look.set(n.x*.72+_v(t)*.28,n.y+2.41-1.54*i,n.z),e.fov=54+i;return}let r=V(this.st/4,0,1),i=Math.PI*r*r*(3-2*r),a=7.2+Math.sin(i)*1.8;e.pos.set(n.x+Math.sin(i)*a,n.y+2.2+Math.cos(i)*1.45,n.z+Math.cos(i)*a),e.look.set(n.x*.36+_v(t)*.64,n.y+.87,n.z-.2),e.fov=58;return}let r=this.speed/21,i=this.air/4.5,a=this.rush?V((13-this.gap)/8,0,1):0;if(e.pos.set(n.x-(_v(t+4)-_v(t))*.65+this.bank*.42,n.y+2.88+this.air*.7+2.8*a,n.z+4.5+r*.52-2.05*a),e.look.set(n.x+(_v(t+7)-_v(t))*.53,n.y+.32+this.air*.64,n.z-4.1+3.25*a),e.fov=56+r*9+i*6+a*7,this.g.guide){let t=1-V(a*1.5,0,1);e.pos.y+=(n.y+2.18+this.air*.82-e.pos.y)*t,e.pos.z+=(n.z+3.4+r*.2-e.pos.z)*t,e.look.y+=(n.y+.12+this.air*.75-e.look.y)*t,e.look.z+=(n.z-2.65-e.look.z)*t,e.fov+=(51+r*3+i*4-e.fov)*t}if(this.landing&&this.gate.kind===`river`){let r=(t-this.takeoff)/(this.landing-this.takeoff),i=V(r*4,0,1),a=i*i*(3-2*i),o=this.x>0?-1:1;e.pos.x+=(n.x+o*4.9-e.pos.x)*a,e.pos.y+=(n.y+2.4+this.air-e.pos.y)*a,e.pos.z+=(n.z+3.1-e.pos.z)*a,e.look.x+=(n.x-e.look.x)*a,e.look.y+=(n.y+this.air-.95-e.look.y)*a,e.look.z+=(n.z-1.25-e.look.z)*a,e.fov+=(60-e.fov)*a}if(this.pan>0){let r=V(Math.min(this.pan,3.6-this.pan)/1.04,0,1),i=r*r*(3-2*r),a=Math.PI*i,o=this.gates[this.rescue].x>0?-1:1;e.pos.x+=(n.x-e.pos.x)*i+o*Math.sin(a)*5.6,e.pos.y+=(n.y+2.95-e.pos.y)*i,e.pos.z=n.z+Math.cos(a)*(e.pos.z-n.z+(9.35-(e.pos.z-n.z))*i),e.look.x+=(n.x+(_v(t-this.gap)-n.x)*.15-e.look.x)*i,e.look.y+=(n.y+4.35-e.look.y)*i,e.look.z+=(n.z-e.look.z)*i,e.fov+=(61-e.fov)*i}}},oy=class{st;end;storm;root=new rs;hidden=[];bank;shade;obj=new C;batches=[];sprint={value:0};rowSize=0;constructor(e,t,n,r,i){this.st=e,this.end=t,this.storm=n;let a=fr(r),o=[e.sky.mesh,e.snow.mesh,e.puffs.mesh];for(let t of[...e.scene.children,...e.scene.userData.cast?.children||[]])t.visible&&t.isMesh&&!t.isSkinnedMesh&&!o.includes(t)&&(t.visible=!1,this.hidden.push(t));e.valley=e.valleyTracks=!0,e.scene.add(this.root);let s=ny({uniforms:{...e.trail.uni,sprint:this.sprint,lakeSide:{value:n?0:r%2?1:-1}},head:`uniform sampler2D uTrail; uniform vec4 uTrailC; uniform float lakeSide,sprint;`,fragment:`vec2 uvTrack=(W-uTrailC.xy)*uTrailC.z;
float bankDist=max(abs(uvTrack.x),abs(uvTrack.y));
if(bankDist<.49){
vec2 printDepth=texture2D(uTrail,uvTrack+.5).rg;
float cut=printDepth.r*(1.-smoothstep(.40,.49,bankDist));
diffuseColor.rgb*=1.-vec3(.54,.45,.29)*min(1.,cut*3.5);
N=normalize(N+vec3(dFdx(cut),0.,dFdy(cut))*1.4);
}

if(lakeSide==0. && wn.y>.92 && dist<42. && uFog.z>.01){
vec2 windUV=vec2(W.x,W.y-W.x*.184);
float gust=texture2D(uNoise,windUV*vec2(.035,.17)-vec2(uTime*.13,0.)).g;
float streak=texture2D(uNoise,windUV*vec2(.09,.84)-vec2(uTime*.43,n*.32)).r;
float drift=smoothstep(.53,.76,streak*.56+gust*.44)*uFog.z*(1.-smoothstep(19.,42.,dist));
diffuseColor.rgb=mix(diffuseColor.rgb*.96,vec3(1.06,1.085,1.11),drift*.72);
}
if(lakeSide!=0. && W.y > -76. && wn.y>.95){
vec3 frost=texture2D(uNoise,W*.052).rgb;
float edge=W.x*lakeSide+2.6*sin(W.y*.17)+6.*n+frost.g*1.8-.75+min(0.,W.y+50.)*.86;
float ice=smoothstep(-.75,1.6,edge);
vec2 sheet=W+vec2(frost.r,n)*1.3;
float fissure=abs(sin(dot(sheet,vec2(.41,.66))+.48*sin(sheet.y*1.4)));
float vein=(1.-smoothstep(.009,.035+fwidth(fissure),fissure))*smoothstep(.22,.58,frost.g);
vec3 blue=mix(vec3(.026,.14,.23),vec3(.24,.50,.58),frost.r)+.20*pow(frost.b,7.)+.43*vein;
float rim=pow(1.-clamp(dot(N,normalize(cameraPosition-vWP)),0.,1.),3.);
diffuseColor.rgb=mix(diffuseColor.rgb,blue+rim*vec3(.48,.62,.82),ice);
N=normalize(mix(N,wn,ice*.61));
}`}),c=[-190,-112,-74,-53,-43,-36,-32,-29,-26,-23,-21,-19,-17,-15,-13,-11,-9,-7,-5,-3,-1,1,3,5,7,9,11,13,15,17,19,21,23,26,29,32,36,43,53,74,112,190],l=[],u=[],d=[];for(let e=-138;e<=t+260;e+=2)for(let t of c){let n=l.length/3,r=n-c.length,o=i(t,-e);l.push(t,o,-e),u.push(Math.min(.68,Math.max(0,Math.abs(t)-10)*.031)*(.8+a()*.2)),r>=0&&t!==c[0]&&d.push(r-1,r,n,r-1,n,n-1)}let f=new et;f.setAttribute(`position`,new J(l,3)),f.setAttribute(`shade`,new J(u,1)),f.setIndex(d),f.computeVertexNormals(),this.rowSize=(c.length-1)*6,this.bank=new y(f,s),this.bank.receiveShadow=!0,this.root.add(this.bank);let p=this.obj;for(let r=-48;r<t+145;r+=48){let o=e.forest.spruces(28),s=e.forest.outcrops(32,1+r/48,n);o.count=s.count=0;for(let e=0;e<28;e++){let n=e%2?1:-1,c=-r-a()*48,l=n*((-c>t-8?27:17)+a()*13),u=.68+a()**2*4.7;if(p.position.set(l,i(l,c)-u*.26,c),p.rotation.set(.09*a(),a()*6,.18*a()),p.scale.set(u*.86,u*(.68+a()*1.9),u*1.15),p.updateMatrix(),s.setMatrixAt(s.count++,p.matrix),a()>.53)continue;let d=4+a()*10,f=l+n*a()*6;p.position.set(f,i(f,c)-.58,c),p.scale.setScalar(d),p.rotation.set(0,a()*6.28,.06*(a()-.5)),p.updateMatrix(),o.setMatrixAt(o.count++,p.matrix)}s.castShadow=!0;for(let e of[s,o])e.receiveShadow=!0,e.computeBoundingSphere(),this.batches.push({mesh:e,s:r+24}),this.root.add(e)}this.shade=new ls(new sc(1,1).rotateX(-Math.PI/2),new L({transparent:!0,depthWrite:!1,uniforms:{uNoise:W.uNoise},vertexShader:`varying vec2 p;varying vec2 w;
void main(){p=uv*2.-1.;vec4 v=instanceMatrix*vec4(position,1.);w=v.xz;
gl_Position=projectionMatrix*viewMatrix*v;}`,fragmentShader:`uniform sampler2D uNoise;varying vec2 p;varying vec2 w;
void main(){float edge=dot(p,p)+.14*(texture2D(uNoise,w*.48).g-.5);
gl_FragColor=vec4(.035,.063,.105,.36*pow(max(0.,1.-edge),2.));}`}),20),this.shade.frustumCulled=!1,this.root.add(this.shade)}draw(e,t,n){let r=this.obj;this.sprint.value=this.storm?d.smoothstep(t,this.end,this.end+8):0,this.storm&&W.uFog.value.z>.8?this.bank.geometry.setDrawRange(Math.floor((t+138-64)/2)*this.rowSize,124*this.rowSize):this.bank.geometry.setDrawRange(0,1/0);for(let e of this.batches)e.mesh.visible=Math.abs(t-e.s)<(e.mesh.castShadow?96:142);for(let t=0;t<e.length;t++){let i=e[t],{x:a,y:o,z:s}=i.pos,c=(i.kind===`musk`?1.72:1)*i.rig.scale;r.position.set(a,o+.045,s),r.rotation.set(n(a,s-.5)-n(a,s+.5),0,n(a+.5,s)-n(a-.5,s)),r.rotateY(i.yaw),r.scale.set(c,1,c*1.94),r.updateMatrix(),this.shade.setMatrixAt(t,r.matrix)}this.shade.count=e.length,this.shade.instanceMatrix.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.st.valley=this.st.valleyTracks=!1;for(let e of this.hidden)e.visible=!0;for(let e of this.batches)e.mesh.dispose();this.shade.dispose();for(let e of[this.bank,this.shade])e.geometry.dispose(),e.material.dispose()}},sy=(e,t,n)=>`<g class="v-${e}"><g transform="translate(0 ${t})"><path d="M8 13C40 2 92 0 146 6 98 8 50 11 8 13z" fill="#0b131d" fill-opacity=".55" stroke="#fff" stroke-opacity=".22" stroke-width=".7"/><clipPath id="c-${e}"><rect class="cl-${e}" x="0" y="-4" width="146" height="24"/></clipPath><path class="f-${e}" d="M8 13C40 2 92 0 146 6 98 8 50 11 8 13z" clip-path="url(#c-${e})"/><svg x="-9" y="3" width="15" height="15" viewBox="0 0 48 48" class="ci">${n}</svg></g></g>`,cy=`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="trn"><rect x="16" y="6" width="16" height="30" rx="3"/><path d="M8 40c8 4 24 4 32 0m0 0l-5-1m5 1l-1 5"/></svg>`,ly=`<svg viewBox="0 0 64 78"><path id="hd" d="M24 4a7 7 0 0 1 7 7v18.6a6 6 0 0 1 10.6 2.4 5.8 5.8 0 0 1 10.2 3 5.4 5.4 0 0 1 9.2 4V52c0 15-9 23-21 23h-3c-8 0-13-3.6-17-10L7.4 50.4a6 6 0 0 1 9.2-7.6l.4.5V11a7 7 0 0 1 7-7z" fill="#fff" stroke="#0b131d" stroke-width="3.6" stroke-linejoin="round"/><path d="M31 34v9M41.6 36v8M51.8 39v7" stroke="#0b131d" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/></svg>`,uy=`<svg viewBox="0 0 40 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20 20 8l12 12M8 34l12-12 12 12" stroke="#0b131d" stroke-width="10"/><path d="M8 20 20 8l12 12M8 34l12-12 12 12" stroke="#ffc24e" stroke-width="5.4"/></svg>`,dy={slide:`b1`,lift:`b1`,scent:`b2`,howl:`b4`,stalk:`b3`,pounce:`b1`,flank:`b5`,drive:`b5`,follow:`b5`,ambush:`b5`},fy=Array.from({length:16},(e,t)=>({x:Math.cos(t*Math.PI/8),y:Math.sin(t*Math.PI/8)})),py=class{root;q=e=>this.root.querySelector(e);subT=0;cache={};windA=0;mk;labels=[];constructor(e){this.root=e,e.innerHTML=`
    <div class="sniff"></div><div class="frost"></div><div class="hurt"></div><div class="bars"><i></i><i></i></div>
    <div class="hud">
      <div class="tl"><svg class="claws" viewBox="-14 -2 166 62">${sy(`warm`,0,Z.flame)}${sy(`food`,19,Z.meat)}${sy(`sta`,38,Z.bolt)}</svg><div class="pack"></div></div>
      <div class="top"><div class="obj"><i></i><b></b><u></u><span class="limits"></span></div><div class="alert"><svg viewBox="0 0 120 34"><path d="M10 26C34 4 86 4 110 26" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/><path class="al" d="M10 26C34 4 86 4 110 26" stroke-width="3.4" fill="none" pathLength="100" stroke-dasharray="0 100"/><path d="M52 27c2-6 14-6 16 0-2 5-14 5-16 0z" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="60" cy="27" r="2.2" fill="#fff"/></svg></div><div class="bear"><b></b><i><u></u></i><em>${Z.meat}</em><i class="k"><u></u></i></div></div>
      <div class="tr"><button data-act="pause" class="pz" aria-label="暫停">${Z.pause}</button><button data-act="map" class="mm" aria-label="地圖"><canvas width="184" height="184"></canvas><i class="wind">${Z.wind}</i><b data-n=""></b></button></div>
      <div class="snowline">${`<i></i>`.repeat(64)}</div><i class="arrival"></i>
      <div class="steps"></div>
      <div class="mk"><div><i></i><b></b><u></u></div><small class="meters"></small></div>
      <div class="stick"><div class="knob"></div></div>
      <div class="btns"><button data-act="pounce" class="b1" aria-label="撲">${Z.pounce}</button><button data-act="scent" class="b2" aria-label="嗅">${Z.scent}</button><button data-act="stalk" class="b3" aria-label="潛">${Z.stalk}</button><button data-act="howl" class="b4" aria-label="嚎">${Z.howl}</button><i class="ring"><u></u></i><button data-act="cmd" class="b5" aria-label="群">${Z.cmd}</button>
        <div class="wheel"><div data-ord="drive">${Z.drive}<b>驅趕</b></div><div data-ord="flank">${Z.flank}<b>包抄</b></div><div data-ord="ambush">${Z.ambush}<b>伏擊</b></div><div data-ord="follow">${Z.follow}<b>跟隨</b></div></div></div>
      <div class="hand"><u>${uy}</u><i><s></s>${ly}</i></div>
    </div>
    <div class="sub"></div><div class="cue"></div><div class="fam"></div><div class="pop"></div><div class="fade"></div><div class="tags"></div><div class="panel"></div><div class="toast"></div><div class="rot"><div>${cy}</div></div>`,this.mk=this.q(`.mk`),this.cold=[...this.q(`.hud`).children,...this.q(`.wheel`).children,...e.children].filter(e=>!e.matches(`.hud,.fade`));for(let e of this.cold)e.style.display=`none`;let t=function(e){let t=new Map,n=-1e9,r=null;addEventListener(`pointerdown`,e=>r=e.target,!0),e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`)return;let n=(e=>!e?.closest||e.closest(`input,[data-act],[data-hold]`)?null:e.closest(`button`)||(e.closest(`.panel.on`)?e:null))(e.target);n&&t.set(e.pointerId,{t:n,x:e.clientX,y:e.clientY})},!0),addEventListener(`pointercancel`,e=>t.delete(e.pointerId),!0),addEventListener(`pointerup`,e=>{let r=t.get(e.pointerId);r&&(t.delete(e.pointerId),_(e.clientX-r.x,e.clientY-r.y)>28||!r.t.isConnected||(n=performance.now(),r.t.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,clientX:e.clientX,clientY:e.clientY}))))},!0);let i=e=>{let t=e.target;return e.detail>0&&!!r&&!!t?.contains&&!t.contains(r)&&!r.contains(t)};return addEventListener(`click`,e=>{e.isTrusted&&(i(e)||performance.now()-n<600&&e.pointerType!==`mouse`&&!e.target?.closest?.(`input`))&&(e.stopImmediatePropagation(),e.preventDefault())},!0),()=>t.clear()}(e),n=function(e){let t=null,n=(e=!1)=>{if(!t)return;let{b:n,t:r}=t;clearTimeout(r),t=null,n.classList.remove(`on`),e||(n.classList.add(`no`),setTimeout(()=>n.classList.remove(`no`),450))};e.addEventListener(`pointerdown`,e=>{let r=e.target?.closest?.(`[data-hold]`);r&&!t&&(r.classList.remove(`no`),r.classList.add(`on`),t={id:e.pointerId,b:r,x:e.clientX,y:e.clientY,t:window.setTimeout(()=>{t?.b===r&&(n(!0),r.isConnected&&r.closest(`.panel.on`)&&r.dispatchEvent(new Event(`held`)))},600)})},!0);for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{t?.id===e.pointerId&&n()},!0);return addEventListener(`pointermove`,e=>{t?.id===e.pointerId&&_(e.clientX-t.x,e.clientY-t.y)>40&&n()},!0),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`blur`,()=>n()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&n()}),()=>n()}(e);this.letGo=()=>{t(),n()};let r=()=>{let e=getComputedStyle(document.documentElement);this.sl=parseFloat(e.getPropertyValue(`--sl`))||0,this.sr=parseFloat(e.getPropertyValue(`--sr`))||0,this.sb=parseFloat(e.getPropertyValue(`--sb`))||0,this.st=parseFloat(e.getPropertyValue(`--st`))||0,this.root.classList.contains(`simple`)||this.layoutControls(),this.controls=[]};r(),addEventListener(`resize`,()=>{r(),this.rehand()})}layoutControls(){let e=innerWidth*.55-this.sr,t=e<369||innerWidth-this.sl-this.sr<600,n=Math.max(0,Math.min(16,e-220));this.q(`.btns`).style.right=t?this.sr+n+`px`:``;let r=innerHeight-this.st-this.sb,i=this.q(`.mm`).style,a=t&&r<(innerHeight<=330?290:innerHeight<=380?322:334);this.q(`.tr`).style.top=a?this.st+`px`:``,this.q(`.btns`).style.bottom=a?this.sb+`px`:``,i.width=i.height=a?Math.max(56,Math.min(innerHeight<=330?64:80,r-214))+`px`:``;let o=(e,n,r)=>{let i=this.q(e).style;i.right=t?n+`px`:``,i.bottom=t?r+`px`:``},s=e<220,c=r<270,l=this.q(`.tr`).style;l.gap=s?`4px`:``,l.right=s?this.sr+`px`:``;let u=c&&t?Math.min(16,Math.max(0,204+parseInt(i.height)+2-r)):0,d=e<206,f=d?Math.max(88,Math.min(112,Math.floor(e)-88)):s?116:119,p=this.q(`.b1`).style,m=Math.min(88-u,f-24);p.width=p.height=m<88?m+`px`:``,this.root.style.setProperty(`--paw`,p.width||`88px`);let h=this.q(`.b2`).style;h.width=h.height=s||u>8?`56px`:``;let g=c?144-u:152,_=c?116-u:120;o(`.b2`,d?f+32:s?148:150,9),o(`.b3`,d?f+28:s?144:155,g);let v=Math.min(14,f-88);o(`.b4`,v,g),o(`.ring`,v,g);let y=this.q(`.b5`).style,b=d?28:31;y.width=y.height=d?`56px`:``,o(`.b5`,f-b,_-b),o(`.wheel`,f,_);for(let[e,n,r]of[[`flank`,d?-60:s?-62:-66,0],[`ambush`,Math.min(75,f-28),0],[`drive`,0,c?-60:-62],[`follow`,d?-4:0,Math.min(76,_-28)]]){let i=this.q(`[data-ord=`+e+`]`).style;i.left=(t?n:Math.sign(n)*70)+`px`,i.top=(t?r:Math.sign(r)*64)+`px`}}letGo=()=>{};cold;set(e,t,n){this.cache[e]!==t&&(this.cache[e]=t,n())}async prime(){let e=[`.obj b`,`.sub`,`.pop`,`.toast`].map(e=>this.q(e)),t=[`家人！呼喚找黑杉鐵尾`,`狼群走散了`,`細雪黑杉鐵尾`,`+2`],n=()=>new Promise(e=>{requestAnimationFrame(e),setTimeout(e,90)});for(let e of this.cold)e.style.display=``,await n();this.root.classList.add(`prime`),await n();for(let[r,i]of e.entries())i.textContent=t[r],await n();this.q(`.obj i`).innerHTML=this.q(`.cue`).innerHTML=this.q(`.bear b`).innerHTML=Z.scent,[`@pounce`,`@warn`,`@dig`].forEach((e,t)=>this.label(t,300+t*60,160,e,[``,`weak`,`go`][t])),this.duel(1),this.showHand(`howl`),await n(),this.root.classList.add(`chorus`,`jump`),this.showHand(`pounce`),await n(),this.root.classList.remove(`chorus`,`jump`),this.duel(null),this.showHand(`move`),this.mk.querySelector(`b`).innerHTML=Z.follow,this.marker(H.w/2,H.h/2,!0,null,.5,!0);let r=this.q(`.fam`);r.innerHTML=`<i class="new">${Z.head}</i><i></i><i></i>`,r.style.opacity=`1`;for(let e=0,t=performance.now();e<12&&performance.now()-t<600;e++)await n();r.style.opacity=``,r.replaceChildren(),this.showHand(``),this.marker(0,0,!1),this.mk.className=`mk`,this.root.classList.remove(`prime`);for(let t of e)t.textContent=``;this.q(`.obj i`).innerHTML=this.q(`.cue`).innerHTML=this.q(`.bear b`).innerHTML=``,this.cache={},this.nums={};for(let e of this.labels)e.remove();this.labels=[],this.labelStyle.length=this.labelText.length=this.labelOn.length=this.labelPos.length=0}show(e){this.root.classList.toggle(`play`,e),e&&(this.controls=[])}calm(){this.low={},this.was={},this.till={},this.sos={},this.pack([])}low={};was={};till={};sos={};vitals(e,t,n,r,i,a=!1){let o=performance.now(),s=this.gauge(`warm`,e,o,a),c=this.gauge(`food`,t,o,!1),l=this.gauge(`sta`,n,o,!1),u=!(s||c||l);this.num(`bare`,+u)&&this.q(`.tl`).classList.toggle(`bare`,u);let d=Math.round(r*50)/50,f=Math.round(i*50)/50;this.num(`cold`,d)&&this.veil(`.frost`,d),this.num(`hurt`,f)&&this.veil(`.hurt`,f)}nums={};num(e,t){return this.nums[e]!==t&&(this.nums[e]=t,!0)}veil(e,t){let n=this.q(e);n.style.opacity=String(t),n.style.visibility=t>0?`visible`:`hidden`}gauge(e,t,n,r){e!==`sta`&&t>(this.was[e]??t)+.03&&(this.till[e]=n+2600),this.was[e]=t;let i=(this.low[e]=t<(this.low[e]?.7:.42))||n<(this.till[e]||0)||r;this.num(`v`+e,+i)&&this.q(`.v-`+e).classList.toggle(`hid`,!i);let a=Math.round(t*60)/60;return i&&this.num(e,a)&&(this.root.querySelector(`.cl-${e}`).setAttribute(`width`,String(8+138*a)),this.root.querySelector(`.f-${e}`).classList.toggle(`low`,a<.25)),i}shownMates=[];pack(e){let t=performance.now(),n=this.shownMates,r=0,i=!1;for(let a of e){if(a.hurt&&(this.sos[a.name]=t+3e3),t>=(this.sos[a.name]||0))continue;let e=n[r];e&&e.name===a.name&&e.color===a.color&&e.hurt===a.hurt&&e.here===a.here&&Math.round(e.sta*12)===Math.round(a.sta*12)||(e?Object.assign(e,a):n.push({...a}),i=!0),r++}(i||n.length!==r)&&(n.length=r,this.q(`.pack`).innerHTML=n.map(e=>`<div class="m ${e.here?``:`away`} ${e.hurt?`hurtm`:``}"><svg viewBox="0 0 44 44" class="r"><circle cx="22" cy="22" r="20" pathLength="100" stroke-dasharray="${Math.round(e.sta*100)} 100"/></svg><span style="color:${e.color}">${Z.head}</span></div>`).join(``))}lock=null;get symbol(){return this.cache.icon}objective(e,t=``,n=0,r=0){if(this.lock&&([e,t]=this.lock,n=r=0),this.cache.icon!==e||this.cache.word!==t){this.cache.icon=e,this.cache.word=t,this.cache.obj=e+t;let n=this.q(`.obj`);n.querySelector(`i`).innerHTML=e?Z[e]:``,this.root.classList.contains(`simple`)||(this.mk.querySelector(`b`).innerHTML=Z[e||`follow`]);let r=n.querySelector(`b`);r.textContent!==t&&(r.textContent=t,t&&this.again(n,`in`)),n.classList.toggle(`off`,!e)}this.num(`dots`,r?r*1024+n:0)&&(this.q(`.obj u`).innerHTML=Array.from({length:r},(e,t)=>`<s class="${t<n?`on`:``}"></s>`).join(``))}limits=!1;chorus(e,t,n){this.limits=!0,this.cache.relay=``;let r=this.q(`.obj .limits`);r.classList.remove(`late`),r.innerHTML=`${Z.clock}<span class="${t?`lost`:``}">${e}</span><span class="${n>2?`lost`:``}">✕ ${n}/2</span>`}relay(e=``,t=!1,n=!1,r=!1){this.limits=!!e,this.set(`relay`,e+t+n+r,()=>{let i=this.q(`.obj .limits`);i.classList.toggle(`late`,r),i.innerHTML=e?`${Z.clock}${e}${n?Z.safe:`<i class="nodrop${t?` lost`:``}" aria-label="途中不放下">${Z.drop}</i>`}`:``})}cueT=0;cue(e,t=!1){this.cueT=performance.now()+1500;let n=this.q(`.cue`);n.innerHTML=Z[e],n.className=`cue`+(t?` good`:``)+(e===`left`||e===`right`?` go `+e:``),this.q(`.pop`).classList.remove(`on`),this.again(n,`on`)}join(e,t,n,r){let i=this.q(`.fam`);i.innerHTML=e.map((e,n)=>`<i class="${n===t?`new`:``}" ${e?`style="color:${e}"`:``}>${e?Z.head:``}</i>`).join(``);let a=i.children[t];a.style.setProperty(`--x`,`calc(${Math.round(n-37-55*t)}px - var(--sl))`),a.style.setProperty(`--y`,`calc(${Math.round(r-37)}px - var(--st))`),this.again(i,`on`)}say(e,t=4.5){let n=this.q(`.sub`);n.textContent=e;let r=e=>{n.classList.toggle(`on`,e),this.root.classList.toggle(`saying`,e)};r(!!e&&t>0),e&&(this.busy=performance.now()+t*1e3+500,this.q(`.toast`).classList.remove(`on`)),this.drop(this.subT),this.subT=this.later(()=>r(!1),t*1e3)}jobs=new Map;jobN=0;heldAt=0;run(e){let t=this.jobs.get(e);t.at=performance.now(),t.id=window.setTimeout(()=>{this.jobs.delete(e),t.f()},t.left)}later(e,t){let n=++this.jobN;return this.jobs.set(n,{f:e,left:t,at:0,id:0}),this.heldAt||this.run(n),n}drop(e){let t=this.jobs.get(e);t&&(clearTimeout(t.id),this.jobs.delete(e))}hold(e){let t=performance.now();if(e!==!!this.heldAt){document.documentElement.classList.toggle(`held`,e);for(let t of this.q(`.fade`).getAnimations())e?t.pause():t.play();if(e){this.letGo(),this.heldAt=t;for(let e of this.jobs.values())e.at&&=(clearTimeout(e.id),e.left=Math.max(0,e.left-(t-e.at)),0)}else{let e=t-this.heldAt;this.heldAt=0,this.busy+=e,this.cueT+=e;for(let e of[...this.jobs.keys()])this.run(e)}}}busy=0;upwind(e){this.num(`upw`,+e)&&this.q(`.wind`).classList.toggle(`bad`,e)}wind(e){let t=e-this.windA;this.windA+=Math.atan2(Math.sin(t),Math.cos(t)),this.num(`wind`,Math.round(this.windA*25))&&((this.windE||=this.q(`.wind`)).style.transform=`rotate(${this.windA.toFixed(2)}rad)`)}windE=null;sl=0;sr=0;st=0;sb=0;place(e){this.set(`pl`,e,()=>{let t=this.q(`.mm b`);t.dataset.n=e,this.again(t,`in`)})}miniCanvas;get mini(){return this.miniCanvas||=this.root.querySelector(`.mm canvas`)}alert(e){let t=e===null?-1:Math.round(e*32);if(!this.num(`al`,t)||(this.num(`alo`,t<0?0:1)&&this.q(`.alert`).classList.toggle(`on`,t>=0),t<0))return;let n=this.root.querySelector(`.al`),r=t/32;n.setAttribute(`stroke-dasharray`,`${Math.round(r*100)} 100`),this.num(`alc`,r>.75?2:+(r>.4))&&n.setAttribute(`stroke`,r>.75?`#ff7b4a`:r>.4?`#ffd27a`:`#dfe9f3`)}bear(e,t=0,n=1){let r=Math.round(t*100),i=Math.round(n*100);if(this.cache.bear===(e||``)&&this.nums.level===r&&this.nums.meat===i)return;this.cache.bear=e||``,this.nums.level=r,this.nums.meat=i;let a=this.q(`.bear`);a.classList.toggle(`on`,!!e),e&&(this.set(`beari`,e,()=>a.querySelector(`b`).innerHTML=Z[e]),a.querySelector(`i u`).style.width=t*100+`%`,a.classList.toggle(`solo`,n<0),a.querySelector(`i.k u`).style.width=Math.max(0,n)*100+`%`)}sting(){this.again(this.q(`.bear`),`hit`)}stickStyle;controls=[];spots=[];used=0;measureControls(){if(!this.controls.length)for(let e of this.root.querySelectorAll(`.tr button,.btns button,[data-ord]`)){let{left:t,right:n,top:r,bottom:i}=e.getBoundingClientRect();this.controls.push({left:t,right:n,top:r,bottom:i})}return this.controls.length-(this.root.classList.contains(`demo`)||this.root.classList.contains(`cmdopen`)?0:4)}locate(e,t,n){let r=this.measureControls(),i=this.sl+n,a=H.w-this.sr-n,o=this.st+(this.limits?78:48)+n,s=H.h-this.sb-n,c=this.stickStyle||=this.q(`.stick`).style,l=parseFloat(c.left)||this.sl+(H.w<=620?76:104),u=parseFloat(c.top)||H.h-this.sb-100,d=Math.max(i,Math.min(a,e)),f=Math.max(o,Math.min(s,t)),p=this.spots[this.used]||={x:0,y:0,r:0};p.x=d,p.y=f,p.r=n;for(let e=0;e<Math.max(H.w,H.h);e+=12)for(let t=0;t<(e?fy.length:1);t++){let c=Math.max(i,Math.min(a,d+fy[t].x*e)),m=Math.max(o,Math.min(s,f+fy[t].y*e));if((c-l)**2+(m-u)**2<(58+n)**2)continue;let h=!0;for(let e=0;e<r;e++){let t=this.controls[e];if(c+n>t.left&&c-n<t.right&&m+n>t.top&&m-n<t.bottom){h=!1;break}}if(h){for(let e=0;e<this.used;e++){let t=this.spots[e];if((c-t.x)**2+(m-t.y)**2<(n+t.r)**2){h=!1;break}}if(h)return p.x=c,p.y=m,this.used++,p}}return n===54?this.locate(e,t,36):(this.used++,p)}marker(e,t,n,r=null,i=0,a=!1,o=t){let s=this.mk;if(this.used=0,performance.now()<this.cueT&&t>H.h*.6&&(n=!1),this.num(`mko`,+n)&&(s.style.opacity=n?`1`:`0`),!n)return;let c=this.locate(e,t,a?54:r===null?36:41);a=c.r===54;let l=Math.round(c.x*2),u=Math.round(c.y*2);this.num(`mkx`,l*8192+u)&&(s.style.transform=`translate(${l/2}px,${u/2}px)`),this.num(`mkc`,(r===null?0:2)+ +a)&&(s.className=`mk`+(r===null?``:` edge`)+(a?` big`:``)),this.num(`mkk`,Math.round(i*100))&&s.style.setProperty(`--k`,i.toFixed(2));let d=r??(c.x===e&&c.y===o?Math.PI:Math.atan2(e-c.x,c.y-o));this.num(`mka`,Math.round(d*100))&&s.style.setProperty(`--a`,d+`rad`)}labelAngle=[];labelOn=[];labelPos=[];labelStyle=[];labelText=[];label(e,t,n,r,i=``){let a=this.labels[e];if(a||(a=document.createElement(`div`),this.q(`.hud`).append(a),this.labels[e]=a),(this.labelStyle[e]!==i||this.labelText[e]!==r)&&(this.labelStyle[e]=i,this.labelAngle[e]=null,a.className=`lb `+i+(r[0]===`@`?` ic`:``)),this.labelText[e]!==r){this.labelText[e]=r,a.dataset.t=r;let[t,n]=r.split(` `);r[0]===`@`?a.innerHTML=el(t)+(n?`<b>${n}</b>`:``):a.textContent=r}let o=t,s=n,c=this.nums.foe?130:88;if(n<c&&r[0]===`@`&&(t+=Math.min(1,(c-n)/16)*62,n=c),this.labelOn[e]!==!!r&&(this.labelOn[e]=!!r,a.style.display=r?``:`none`),!r)return;let l=this.locate(t,n-21,r.includes(` `)?39:24),u=r[0]===`@`&&(Math.abs(l.x-o)>1||Math.abs(l.y+21-s)>1),d=u?Math.round(Math.atan2(o-l.x,l.y-s)*100):null;this.labelAngle[e]!==d&&(this.labelAngle[e]=d,a.classList.toggle(`point`,u),d!==null&&a.style.setProperty(`--a`,d/100+`rad`));let f=Math.round(l.x*2),p=Math.round((l.y+21)*2),m=f*8192+p;this.labelPos[e]!==m&&(this.labelPos[e]=m,a.style.translate=`calc(${f/2}px - 50%) calc(${p/2}px - 100%)`)}labelsOff(e){for(let t=e;t<this.labels.length;t++)this.labelOn[t]&&(this.labels[t].style.display=`none`,this.labelOn[t]=!1)}hk=``;now=!1;hand(e,t=!1){this.hk=e,this.now=t}get asks(){return this.hk}coax(e){this.reeling||this.showHand(e)}auto(e){this.num(`aut`,+e)&&this.root.classList.toggle(`auto`,e)}press(e){let t=dy[e];if(!t)return;let n=this.q(this.root.classList.contains(`simple`)?`.b1`:`.`+t);this.root.classList.add(`auto`),n.classList.add(`hit`),this.later(()=>{n.classList.remove(`hit`),this.root.classList.toggle(`auto`,!!this.nums.aut)},420)}aim(e){let t=Math.round(e/(Math.PI/8));if(this.num(`aim`,t)){let e=this.q(`.hand`),n=-t*Math.PI/8;e.style.setProperty(`--an`,n.toFixed(2)+`rad`),e.style.setProperty(`--ux`,Math.sin(n).toFixed(2)),e.style.setProperty(`--uy`,(-Math.cos(n)).toFixed(2))}}rehand(){let e=this.cache.hand;if(e){this.cache.hand=`~`,this.showHand(e);for(let e of this.q(`.hand`).getAnimations({subtree:!0}))e.currentTime=0}}lookDistance=90;lookPath(e){let t=innerWidth,n=this.measureControls();for(let r of[1,.8,.65,.5,.4]){let i=Math.min(80,t*.1)*r;for(let a=Math.round(innerHeight*.33);a>=this.st+36*r;a-=2)for(let o=Math.round(t*.58);o>=t*.45+i;o-=2){let t=!0;for(let e=0;e<n;e++){let n=this.controls[e];if(o+i+55*r>=n.left&&o-i-36*r<=n.right&&a+88*r>=n.top&&a-36*r<=n.bottom){t=!1;break}}if(t){this.lookDistance=Math.min(90,Math.floor(2*i)),e.style.setProperty(`--look`,String(r)),e.style.left=o+`px`,e.style.top=a+`px`;return}}}this.lookDistance=Math.min(80,Math.floor(t*.1)),e.style.setProperty(`--look`,`.5`),e.style.left=t*.51+`px`,e.style.top=this.st+20+`px`}showHand(e){this.cache.hand!==e&&this.set(`hand`,e,()=>{let t=this.q(`.hand`),n=dy[e]&&this.root.classList.contains(`simple`)?`b1`:dy[e],r=n===`b5`;if(this.root.querySelectorAll(`.guide`).forEach(e=>e.classList.remove(`guide`)),this.root.querySelectorAll(`.wheel .want`).forEach(e=>e.classList.remove(`want`)),this.root.classList.toggle(`demo`,r),!e)t.className=`hand`;else{if(e===`look`)this.lookPath(t);else{let e=this.q(n?`.`+n:`.stick`).getBoundingClientRect();t.style.left=`${e.x+e.width/2}px`,t.style.top=`${e.y+e.height/2}px`}if(n&&this.q(`.`+n).classList.add(`guide`),t.style.removeProperty(`--gx`),t.style.removeProperty(`--gy`),r){let n=this.q(`[data-ord=`+e+`]`);n.classList.add(`want`),t.style.setProperty(`--gx`,n.style.left),t.style.setProperty(`--gy`,n.style.top)}t.className=`hand on h-`+e+(/^(move|soft|dash)$/.test(e)?` h-way`:``)}})}reeling=0;wasJump=!1;reel(e,t){let n=-1,r=this.panel(`<div class="rd">${e.map(()=>`<s></s>`).join(``)}</div>`,`reel`);this.aim(0),this.wasJump=this.root.classList.contains(`jump`),this.root.classList.add(`reeling`);let i=()=>{this.drop(this.reeling),++n>=e.length?(this.unreel(),t()):(this.root.querySelectorAll(`.btns button`).forEach(t=>t.classList.toggle(`lock`,!t.matches(`.b1,.`+(dy[e[n]]||`b1`)))),r.querySelectorAll(`.rd s`).forEach((e,t)=>e.classList.toggle(`on`,t<=n)),this.root.classList.contains(`chorus`)&&this.root.classList.toggle(`jump`,e[n]===`pounce`),this.root.classList.contains(`descent`)&&(this.act(e[n]===`lift`?`pounce`:e[n]===`pounce`?`carry`:`ski`),this.aim(-Math.PI/2)),this.cache.hand=`~`,this.showHand(e[n]===`post`?``:e[n]),this.reeling=this.later(i,3300))};r.onpointerdown=e=>{e.preventDefault(),i()},i()}unreel(){this.reeling&&(this.drop(this.reeling),this.reeling=0,this.root.classList.remove(`reeling`),this.root.classList.toggle(`jump`,this.wasJump),this.showHand(``),this.cache.ul=``,this.need([`pause`,`pounce`]),this.q(`.panel`).onpointerdown=null)}get allowed(){return this.can}get hushed(){let e=this.cache.obj||``;return!e||e.startsWith(`hush`)||e.startsWith(`still`)}can=[];seen={};unlock(e){this.can=e,this.seen={},this.cache.ul=``,this.need([`pause`,`pounce`])}need(e){if(this.reeling)return;let t=performance.now();for(let n of e)this.seen[n]=t;let n=0;for(let e=0;e<this.can.length;e++)t-(this.seen[this.can[e]]??-1e9)<4e3&&(n|=1<<e);if(!this.cache.ul||this.num(`need`,n)){this.nums.need=n,this.cache.ul=`on`;for(let e of this.root.querySelectorAll(`.btns button`)){let t=this.can.indexOf(e.dataset.act);e.classList.toggle(`lock`,t<0),e.classList.toggle(`quiet`,t>=0&&!(n&1<<t))}}}sniff(e){this.num(`sn`,+e)&&this.q(`.sniff`).classList.toggle(`on`,e)}act(e,t=!0){e!==this.cache.act&&(this.cache.act=e,this.q(`.b1`).innerHTML=Z[e]);let n=t&&e!==`pounce`;this.num(`alt`,+n)&&this.q(`.b1`).classList.toggle(`alt`,n)}ready(e){if(this.num(`rdy`,e)){let t=this.q(`.b1`).classList;t.toggle(`dull`,e===0),t.toggle(`hot`,e===2)}}voice(e){this.num(`vc`,+e)&&this.q(`.b4`)?.classList.toggle(`dull`,!e)}known(e){this.set(`kn`,e.join(),()=>this.root.querySelectorAll(`.wheel [data-ord]`).forEach(t=>t.classList.toggle(`kn`,e.includes(t.dataset.ord))))}stalkOn(e){this.num(`st`,+e)&&this.q(`.b3`)?.classList.toggle(`active`,e)}side(e){this.num(`side`,+e)&&this.q(`.claws`).classList.toggle(`duo`,e)}duel(e,t=``){if(t&&this.root.classList.contains(`chorus`)){let e=this.q(this.root.classList.contains(`simple`)||this.root.classList.contains(`jump`)?`.b1`:`.b4`);e.classList.remove(`good`,`miss`),requestAnimationFrame(()=>{this.root.classList.contains(`chorus`)&&e.classList.add(t)}),this.duel(null);return}let n=this.q(`.ring`);t?(n.className=`ring `+t+` flash`,this.cache.du=t):this.set(`du`,e===null?`-`:e.toFixed(2),()=>{e===null?n.classList.contains(`flash`)||(n.className=`ring`):(n.className=`ring on`+(Math.abs(e-1)<.09?` hot`:``),n.querySelector(`u`).style.transform=`scale(${(this.root.classList.contains(`chorus`)?1-.36*e:Math.max(.6,1+(1-e)*2.1)).toFixed(3)})`)})}popT=0;again(e,t){e.classList.remove(t),requestAnimationFrame(()=>e.classList.add(t))}pop(e){this.busy=Math.max(this.busy,performance.now()+1300);let t=this.q(`.pop`);t.textContent=e,this.q(`.cue`).classList.remove(`on`),this.again(t,`on`)}toasts=[];duck(e){this.num(`duck`,+e)&&this.root.classList.toggle(`duck`,e)}toast(e){if(e===`@book`&&this.toasts.includes(e)||(this.toasts.push(e),this.popT))return;let t=()=>{if(this.toasts.length&&performance.now()<this.busy){this.popT=this.later(t,300);return}let e=this.toasts.shift(),n=this.q(`.toast`);if(!e){this.popT=0;return}let[r,i]=e.split(`|`);n.innerHTML=el(r)+(i?`<b>${i}</b>`:``),n.classList.toggle(`solo`,!i),n.classList.add(`on`),this.popT=this.later(()=>{n.classList.remove(`on`),this.popT=this.later(t,450)},i?2600:1100)};t()}tags(e){let t=this.q(`.tags`);return t.innerHTML=e,t}foe(e){this.num(`foe`,+e)&&this.root.classList.toggle(`foe`,e)}cine(e){this.root.classList.toggle(`cinema`,e),!e&&this.live&&this.tease(!1)}live=!1;tease(e){this.live=e,this.root.classList.toggle(`live`,e),e&&this.aim(0)}fade(e,t=.8,n=`#05080d`){let r=this.q(`.fade`);return r.style.background=n,r.style.transition=`opacity ${t}s`,r.style.opacity=String(e),r.style.pointerEvents=`none`,new Promise(e=>this.later(e,t*1e3))}panel(e,t=``){this.letGo(),this.unreel();for(let e of[`.cue`,`.pop`])this.q(e).classList.remove(`on`);let n=this.q(`.panel`);return n.className=`panel on `+t,n.innerHTML=e,this.root.classList.toggle(`covered`,/^dim/.test(t)),n}closePanel(){this.letGo(),this.unreel(),this.root.classList.remove(`covered`);let e=this.q(`.panel`);e.className=`panel`,e.innerHTML=``}},my=[-1.38,-.47,.47,1.38],hy=[[2,3],[0,3],[0,1]],gy=8,_y=24,e2=class extends c0{world;storm;at=0;x=0;gates=[];index=0;posts=[0,3];angles=[my[0],my[3]];wait=0;errors=0;late=!1;helped=!1;manual=!1;blew=!1;pulse=0;herd=[];cast=[];originalFoot=null;board;buttons=[];arrow;hand;drag;lastUI=-1;layout={w:0,h:0,sl:0,sr:0,sb:0};coords=my.map(()=>({x:0,y:0}));lastMap=-1;lastSave=0;goal={x:0,z:0};view={x:0,y:0,on:!1,behind:!1};hoof=0;constructor(e,t){super(e),this.T=t,this.storm=t.type===`pass`,this.title=sr[t.type].name;let n=t.seed%2?1:-1,r=this.storm?[-6,-6,0,0,6,6,0,6,0,0,-6,-6,0,-6,0,0,6,0]:[-6,-6,0,0,6,6,0,0];this.gates=r.map(e=>e*n)}boardTap;get fraction(){return this.at/this.endAt}get station(){return this.step===`roundup`?this.coords[this.missing]:void 0}gapGoal={x:0,z:0};lead(){let e=this.missing;return this.step===`over`?this.herd[0].c.pos:e<0?this.goal:(this.gapGoal.x=this.x+Math.sin(my[e])*gy,this.gapGoal.z=-this.at+Math.cos(my[e])*gy,this.gapGoal)}get feat(){return this.index}get endAt(){return _y*this.gates.length}get dir(){return Math.sign(this.gates[this.index]-(this.gates[this.index-1]||0))}get wanted(){return hy[1+this.dir]}get missing(){return this.wanted.find(e=>!this.posts.includes(e))??-1}get mover(){let e=this.posts.indexOf(-1);return e>=0?e:this.posts.findIndex(e=>!this.wanted.includes(e))}start(e){let t=this.g,n=this.T,r=X.run,i=r.herd,a=fr(n.seed);this.dress(n),this.go(`roundup`),this.index=Math.min(e,this.gates.length-1),this.at=i?.at??this.index*_y,this.x=i?.x??(this.gates[this.index-1]||0),i&&(this.posts=i.posts.slice(),this.angles=i.angles.slice(),this.wait=i.wait,this.helped=i.helped,this.manual=i.manual,this.blew=i.gust,this.errors=i.errors,this.late=i.late),t.stage.look2=null,t.env.ground=function(e,t){return(n,r)=>{let i=-r,a=Math.sign(n),o=Math.abs(n),s=t?d.smoothstep(e-i,6,35):.2,c=Math.max(0,o-18-4*Math.sin(i*.042+a)-12*(1-s)),l=1+.28*Math.sin(i*.087+a*2)+.19*Math.cos(i*.23+n*.51),u=.36*Math.sin(i*.08)+.18*Math.sin(n*.23+i*.1)+.1*Math.cos(n*.36-i*.16),f=Math.max(0,-i-45,i-e-140);return 18+u+c*l*(.14+1.08*d.smoothstep(c,1,13))+f*(.78+.25*Math.sin(n*.053+i*.016)+.09*Math.cos(n*.23))}}(this.endAt,this.storm),t.noRender||(this.world=new oy(t.stage,this.endAt,this.storm,n.seed,t.env.ground)),t.snowAmt=this.storm?.88:.19,t.wind.set(this.storm?3.8:1.1,0,.7),t.sound.mood(this.storm?`chase`:`calm`),r.party=t.crew(2).slice(0,2),t.team(r.party,this.x,8-this.at,Math.PI);let o=ht(),s=this.storm?[[-1,-7.7],[1.2,-6.1],[-3.3,-5.1],[-.9,-4],[3.4,-4.4],[-4.8,-1.9],[-2.5,-1.35],[.2,-.9],[2.25,-2],[4.5,-.65],[-3.7,1.94],[-1.45,2.48],[1.15,2.15],[3.47,2.82],[-.42,5.52],[1.96,5.85]]:[[-.6,-3.7],[1.8,-2.1],[-2.25,-.6],[.14,.23],[1.56,2.85]];for(let e=0;e<s.length;e++){let n=e===3||e===10,r={...re.musk,base:n?`#885536`:e%3?`#483224`:`#593f2e`,light:n?`#cf9e6d`:`#997555`},i=new gs(t.env,`musk`,r,n?.77:1.02+.15*a(),o);t.extra.push(i);let[c,l]=s[e];this.herd.push({c:i,x:c+(a()-.5)*.32,z:l+(a()-.5)*.47,phase:a()*6.28}),i.rig.phase=a(),i.rig.headLow=.26}this.cast=[t.player,...t.mates,...t.extra],this.originalFoot=t.player.rig.onFoot;for(let e of this.cast)e.a.fur.u.uSnow.value=this.storm?.14:.06,e.a.fur.u.uPass.value=+!!this.storm,e.rig.onFoot=(n,r,i,a)=>{if(a<.35)return;let o=e.kind===`musk`;t.stage.trail.stamp(r.x,r.z,i,o?.19:.125,o?he.Hoof:he.Paw,.47),(n===0||n===3)&&t.sound.step(e,r,a,`snow`),n%2==0&&t.stage.puffs.emit(r.x,r.y+.03,r.z,-.7,.48+a*.16,a*.33,.55,.045,.24+a*.06,.52,3.2)};this.position(0,0),t.goal=this.goal;let c=t.hud;c.root.classList.add(`roundup`),c.unlock([`pause`]),c.coax(``),c.vitals(1,1,1,0,0),c.foe(!1),this.mount(),this.refresh(),!e&&!i&&t.sound.play(this.storm?`snort`:`icecrack`,.75)}end(){let e=this.g;this.cancel(),this.board.remove(),e.hud.root.classList.remove(`roundup`),e.hud.auto(!1),e.hud.cine(!1),e.hud.hand(``),e.player.rig.onFoot=this.originalFoot,e.player.rig.speed=e.player.rig.yawRate=0,e.player.a.fur.u.uSnow.value=e.player.a.fur.u.uPass.value=0,this.world?.dispose(),ec(),fl()}progress(){let e=X.run;e&&e.T===this.T&&e.cp!==99&&(e.cp=this.index,e.stat={...this.stat},e.herd={at:this.at,x:this.x,posts:this.posts.slice(),angles:this.angles.slice(),wait:this.wait,helped:this.helped,manual:this.manual,gust:this.blew,errors:this.errors,late:this.late})}mount(){let e=this.g.hud,t=this.board=document.createElement(`div`);t.className=`stations`,t.innerHTML=my.map((e,t)=>`<button data-post="${t}" aria-label="${[`左翼`,`左後`,`右後`,`右翼`][t]}">${Z.follow}</button>`).join(``)+`<i class="trailhead">${Z.drive}</i><i class="postHand">${ly}</i>`,e.root.querySelector(`.hud`).append(t),this.arrow=t.querySelector(`.trailhead`),this.hand=t.querySelector(`.postHand`),this.buttons=[...t.querySelectorAll(`[data-post]`)];let n=(e,t)=>{if(this.drag||!this.live())return;let n=this.buttons[t];e.preventDefault(),n.setPointerCapture(e.pointerId),this.g.guide?.touch(),this.drag={id:e.pointerId,from:t},n.classList.add(`picked`)};t.addEventListener(`pointerdown`,e=>{if(e.target!==t||this.drag||!this.live())return;let r=-1,i=1156;for(let t=0;t<2;t++){if(this.posts[t]<0)continue;let n=this.g.mates[t].pos,a=this.g.proj(n.x,n.y+.5,n.z,this.view),o=(a.x-e.clientX)**2+(a.y-e.clientY)**2;a.on&&o<i&&(i=o,r=this.posts[t])}r>=0?n(e,r):this.boardTap?.(e.clientX,e.clientY)}),this.buttons.forEach((e,t)=>{e.addEventListener(`pointerdown`,e=>n(e,t)),e.addEventListener(`pointermove`,n=>{if(this.drag?.id!==n.pointerId)return;let r=this.coords[t];e.style.setProperty(`--dx`,n.clientX-r.x+`px`),e.style.setProperty(`--dy`,n.clientY-r.y+`px`)}),e.addEventListener(`pointerup`,e=>{if(this.drag?.id!==e.pointerId)return;let n=this.coords.findIndex(t=>Math.abs(t.x-e.clientX)<=30&&Math.abs(t.y-e.clientY)<=30),r=this.station;r&&this.g.guide?.easy&&Math.hypot(r.x-e.clientX,r.y-e.clientY)<49&&(n=this.missing),this.cancel(),n>=0&&this.assign(n,t===n?-1:this.posts.indexOf(t))});for(let t of[`lostpointercapture`,`pointercancel`])e.addEventListener(t,e=>{this.drag?.id===e.pointerId&&this.cancel()})})}live(){return this.g.state===`play`&&!this.g.hidden&&this.g.input.enabled&&this.step===`roundup`}cancel(){if(!this.drag)return;let e=this.buttons[this.drag.from];e.classList.remove(`picked`),e.style.removeProperty(`--dx`),e.style.removeProperty(`--dy`),this.drag=void 0}assign(e,t=-1){if(!this.live()||!Number.isInteger(e)||e<0||e>=4)return;if(this.posts.includes(e)){this.mistake();return}let n=t<0?this.mover:t,r=n<0?e<2?0:1:n;if(r>1)return;let i=this.wanted.includes(e)&&!this.wanted.includes(this.posts[r]);this.posts[r]=e,i&&(this.wait=0),this.manual=i&&this.missing<0,i||this.mistake(),this.signal(r,i),this.refresh()}mistake(){this.errors++,this.errors===2&&this.g.guide&&(this.g.guide.slow=1.4),this.stat.miss++,this.refresh(),this.g.sound.play(`ice1`,.36,.78),this.g.buzz(12)}signal(e,t){let n=this.g,r=n.mates[e];this.pulse=1,n.buzz(t?24:10),n.sound.at(`bark`,r.pos,.74,t?1.15:.85),n.stage.puffs.burst(r.pos,7,1.7,.46),n.shake=.21}arrange(e){let t=this.g,n=this.missing;if(n>=0){let r=this.wait;if(this.wait+=e,(r<3&&this.wait>=3||r<6&&this.wait>=6)&&(this.hand.getAnimations({subtree:!0}).forEach(e=>e.currentTime=0),t.sound.play(`chime`,.32)),!this.late&&this.wait>(this.storm?4.5:7)&&(this.late=!0,this.stat.miss++,t.sound.play(this.storm?`snort`:`icecrack`,.54)),!this.drag&&(t.guide?t.guide.canHelp(`post`,this.wait):this.wait>=75)){this.cancel();let e=this.mover;this.posts[e]=n,this.helped=!0,this.manual=!1,this.wait=0,this.stat.miss+=3,this.signal(e,!1)}}let r=!0;for(let t=0;t<2;t++){let n=this.angles[t],i=this.posts[t],a=(i<0?Math.sign(n)*1.85:my[i])-n,o=V(a,-e*1.32,e*1.32);this.angles[t]+=o,(Math.abs(a)>.015||i<0)&&(r=!1)}return!r||this.missing>=0?!1:(this.manual&&(this.manual=!1,t.coach.did(`post`,!0),t.sound.play(`chime`,.54,1.24),t.buzz([12,30,16]),this.wait=0,t.save()),!0)}tick(e){let t=this.g;if(this.pulse=Math.max(0,this.pulse-e*1.6),this.step===`over`)return this.runout(e);let n=(this.index+1)*_y,r=n-this.at;this.storm&&this.index%3==1&&!this.blew&&r<_y*.57&&(this.blew=!0,this.cancel(),this.posts[this.index%2]=-1,this.manual=!1,this.wait=0,t.shake=.42,t.sound.play(`whoosh`,.85,.8),t.buzz([28,45,28])),t.gust=this.storm?m(t.gust,this.posts.includes(-1)?.76:.12+.1*Math.sin(this.t),3,e):0;let i=this.arrange(e),a=-(Math.sin(this.angles[0])+Math.sin(this.angles[1]))/1.434,o=i&&Math.abs(a-this.dir)<.08,s=o?this.storm?3.4:3.05:0;this.at=Math.min(n,this.at+s*e);let c=this.gates[this.index],l=c-this.dir*(n-this.at)*.25,u=this.posts.includes(-1)?(this.index%2?1:-1)*.83:0,d=o?a*s*.25+V((l-this.x)*1.9,-2,2):a*1.9+u;if(this.x=V(this.x+e*d,Math.max(-8,l-3.5),Math.min(8,l+3.5)),this.position(e,s),this.at>=n&&o&&Math.abs(this.x-c)<.6){if(this.helped||this.late||this.errors||(this.stat.nice++,t.sound.play(`chime`,.36,1.45)),++this.index>=this.gates.length)return this.finale();this.cancel(),this.blew=this.helped=this.late=this.manual=!1,this.wait=this.errors=0,t.track(this.index)}this.t-this.lastSave>5&&(this.lastSave=this.t,t.save()),this.refresh()}move(e,t,n,r){if(!r){e.place(t,n,Math.PI);return}let i=t-e.pos.x,a=n-e.pos.z,o=e.rig;o.speed=m(o.speed,Math.min(12,Math.hypot(i,a)/r),12,r);let s=Math.abs(i)+Math.abs(a)>r*.42?Math.atan2(i,a):Math.PI,c=G(s-o.yaw);o.yawRate=V(c*7,-4.8,4.8),o.yaw+=o.yawRate*r,e.pos.set(t,this.g.env.ground(t,n),n)}position(e,t){let n=this.g,r=-this.at,i=this.step===`over`?V(this.st/3,0,1):0;this.move(n.player,this.x+Math.sin(this.at*.35)*.16,r+9.48-i*.85,e);for(let t=0;t<2;t++){let a=this.angles[t],o=Math.sign(a)||1;this.move(n.mates[t],this.x+Math.sin(a)*gy*(1-i)+o*(t?9.2:8.1)*i,r+Math.cos(a)*gy*(1-i)+i*(t?3:-1),e),n.mates[t].look(this.herd[0].c.pos)}let a=1+i*.52+(this.posts.includes(-1)?.13:0);for(let o of this.herd){let s=this.t+o.phase,c=o.c,l=this.x+o.x*a+Math.sin(s*.84)*.23,u=e?m(c.pos.x,l,4.2-o.z*.24,e):l;this.move(c,u,r+o.z*(1+i*.36)+Math.sin(s*.64)*.26-i*(2.6+Math.cos(o.phase)),e),c.rig.want.feed=t===0&&Math.sin(s*.88)>.55?.31:0,c.rig.earBack=t*.08,c.rig.headLow=.24+.14*Math.sin(s*1.36),e&&Math.random()<e*(t>0?.35:.12)&&n.stage.puffs.emit(c.pos.x,c.pos.y+1,c.pos.z-1,-1,.46,-.3,1.05,.05,.52,.39,0,1)}t>0&&(this.hoof-=e)<=0&&(this.hoof=t>5?.16:.33,n.sound.play(`thump`,t>5?.52:.21,.72+Math.random()*.19))}finale(){let e=this.g,t=this.at<this.endAt;this.cancel(),this.index=this.gates.length-1,this.at=this.endAt,this.x=0,this.go(`over`),e.clinch(),e.hud.hand(``),e.hud.cine(!0),e.stage.sky.set(this.storm?`morning`:`dawn`,4),e.sound.mood(`calm`),e.sound.play(`snort`,.9,.84),e.buzz([38,54,70]),t&&this.position(0,0)}runout(e){let t=this.g,n=this.st,r=(this.storm?9.5:6.7)*V(n*.85,.44,1);if(this.at+=r*e,this.position(e,r),t.gust=Math.max(0,.5-n*.15),t.snowAmt=Math.max(.12,.8-n*.18),t.shake=(.31+.12*Math.sin(n*22))*V(1-n/10,0,1),this.storm&&Math.floor(n*18)!==Math.floor((n-e)*18)){let e=this.herd[Math.floor(n*18)%this.herd.length].c.pos;t.stage.puffs.emit(e.x,e.y+.38,e.z+.8,2.8,1.22,1.5,2.05,.51,2.56,.47,.76)}for(let{c:n}of this.herd)Math.random()<e*5&&t.stage.puffs.emit(n.pos.x,n.pos.y+.11,n.pos.z+.77,-1,1.6+Math.random(),2.6,1.28,.16,1.26,.68,2.35);n>(this.storm?12:7)&&t.finish()}camera(e){let t=this.x,n=-this.at,r=this.g.env.ground(t,n);if(this.step===`over`){if(this.storm){let t=this.g.player.pos,n=V(this.st/7,0,1),r=n*n*(3-2*n);e.pos.set(t.x+4.25*r,t.y+2.18-.96*r,t.z+4.32-1.27*r),e.look.set(t.x,t.y+.73,t.z-2.52),e.fov=50-7*r;return}let i=V(this.st/7,0,1),a=i*i*(3-2*i),o=1.33*a;e.pos.set(t+Math.sin(o)*18,r+10.5-8.05*a+Math.sin(this.st*.7)*.28,n+Math.cos(o)*19+3*a),e.look.set(t,r+.48+a*.53,n+1.7-1.2*a),e.fov=55+5*a}else this.g.guide?(e.pos.set(t,r+3.2,n+12.8),e.look.set(t,r+.65,n+7.25),e.fov=52-1.35*this.pulse):(e.pos.set(t,r+10.5,n+19),e.look.set(t,r+.48,n+1.7),e.fov=54-1.35*this.pulse)}refresh(){let e=this.g,t=e.hud,n=this.missing;this.goal.x=this.gates[this.index],this.goal.z=-(this.index+1)*_y;let r=this.layout;if(r.w!==H.w||r.h!==H.h||r.sl!==t.sl||r.sr!==t.sr||r.sb!==t.sb){this.layout={w:H.w,h:H.h,sl:t.sl,sr:t.sr,sb:t.sb},this.cancel(),this.lastUI=-1;let e=H.w-t.sl-t.sr,n=H.h-t.sb,r=t.sl+e/2,i=Math.min(n*.495,e*.5-36);this.coords.forEach((e,t)=>{let a=t===0||t===3;e.x=Math.round(r+Math.sign(my[t])*i*(a?1:.51)),e.y=Math.round(Math.min(n-49,n*(a?.615:.842)));let o=this.buttons[t];o.style.left=e.x+`px`,o.style.top=e.y+`px`})}let i=n>=0&&(!X.hands.post||this.wait>=3||this.errors>0),a=((this.index*5+this.posts[0]+1)*5+this.posts[1]+1)*16+ +i+2*this.helped+4*this.late+8*this.manual;if(a===this.lastUI)return;this.lastUI=a,t.hand(i?`post`:``),t.auto(this.helped),t.objective(this.storm?`pass`:`herding`,``,Math.floor(this.index/(this.storm?3:1)),this.storm?6:8);let o=this.posts.includes(-1)||this.late;this.board.classList.toggle(`gap`,o&&n>=0),this.buttons.forEach((t,r)=>{let i=this.posts.indexOf(r);t.classList.toggle(`filled`,i>=0),t.classList.toggle(`want`,r===n),i>=0&&t.style.setProperty(`--coat`,e.mates[i].p.color)}),this.arrow.style.setProperty(`--turn`,this.dir*.73+`rad`),this.arrow.classList.toggle(`clear`,n<0&&!this.manual);let s=n>=0?n:my.findIndex((e,t)=>!this.posts.includes(t)),c=this.coords[s];this.hand.style.left=c.x+`px`,this.hand.style.top=c.y+`px`;let l=e.guide?void 0:this.coords[this.posts[this.mover]];this.hand.style.setProperty(`--arc`,l?Math.min(-18,(l.y-c.y)*.5-52)+`px`:`0px`),this.hand.style.setProperty(`--hx`,(l?.x??c.x)-c.x+`px`),this.hand.style.setProperty(`--hy`,(l?.y??c.y)-c.y+`px`),this.hand.classList.toggle(`dragGuide`,!!l),this.hand.classList.toggle(`show`,i)}ui(){if(this.world?.draw(this.cast,this.at,this.g.env.ground),this.step===`over`)return;let e=this.goal,t=this.g.proj(e.x,this.g.env.ground(e.x,e.z)+.8,e.z,this.view),n=this.g.hud,r=Math.round(V(t.x,Math.max(n.sl+28,H.w*.28),Math.min(H.w*.72,H.w-n.sr-(H.h<=330?180:210)))),i=Math.round(V(t.y-24,Math.max(n.st+82,H.h*.26),Math.max(n.st+82,H.h*.34)));(this.ax!==r||this.ay!==i)&&(this.arrow.style.transform=`translate(`+r+`px,`+i+`px)`,this.ax=r,this.ay=i),!this.g.guide&&!this.g.noRender&&this.t-this.lastMap>.12&&(this.map(this.g.hud.mini,!1),this.lastMap=this.t)}ax=0;ay=0;atlas(){let e=document.createElement(`canvas`);return e.width=e.height=552,this.map(e,!0),e}map(e,t){let n=e.getContext(`2d`),r=e=>t?174-e/this.endAt*164:117-(e-this.at)*1.76,i=e=>92+e*5;n.setTransform(e.width/184,0,0,e.height/184,0,0),n.fillStyle=`#324858`,n.fillRect(0,0,184,184),n.beginPath(),n.moveTo(92,r(0)),this.gates.forEach((e,t)=>n.lineTo(i(e),r((t+1)*_y))),n.lineJoin=`round`,n.lineWidth=t?10:42,n.strokeStyle=`#b6cfd8`,n.stroke(),this.gates.forEach((e,t)=>{n.fillStyle=t===this.index?`#ffc053`:t<this.index?`#439874`:`#536675`;let a=t===this.index?7:3;n.fillRect(i(e)-a,r((t+1)*_y)-a,a*2,a*2)});let a=this.g.player.pos;n.beginPath(),n.moveTo(i(a.x),r(-a.z)-10),n.lineTo(i(a.x)-8,r(-a.z)+8),n.lineTo(i(a.x)+8,r(-a.z)+8),n.closePath(),n.fillStyle=`#ff8d30`,n.fill(),n.lineWidth=2,n.strokeStyle=`#201a19`,n.stroke()}},t2={x:90,z:226},n2=class{tree;rocks;trunk;pool;pose=new C;constructor(e,t,n,r){this.tree=t;let i=e.scene,a=e.spring.logs.mesh.material.map;this.trunk=new mv(i,a,1,!0).mesh,this.trunk.visible=!0,this.trunk.count=1,this.rocks=[0,1,2].map(t=>{let n=e.forest.outcrops(19,t,t===2);return n.count=0,n.receiveShadow=n.castShadow=!0,i.add(n),n});let o=(e,t,n,r,i,a,o,s)=>{let c=this.pose,l=this.rocks[e];c.position.set(t,n,r),c.rotation.set(.06*Math.sin(t),s,.11*Math.cos(r)),c.scale.set(i,a,o),c.updateMatrix(),l.setMatrixAt(l.count++,c.matrix)};for(let e=0;e<6;e++){let n=t.x+18.2+2.42*e,r=t.z+.29*Math.cos(e*2.4);o(e%2,n,-.11,r,1.68+.22*Math.sin(e*7),.99,1.25+.23*Math.cos(e),e*1.81)}for(let[e,t,r,i]of[[n.x+2.4,n.z,1,1],[38.5,185.5,.84,-1]]){let n=U(e,t);o(1,e+i*1.4,n+.52,t,1.6*r,2.44*r,2.9*r,.08),o(0,e,n+1.94*r,t,1.63*r,1.12*r,3.14*r,.17);for(let n=0;n<10;n++){let a=n%2?1:-1,s=n/10,c=r*(1.46-s*.95),l=e-i*(.28+s*2.6),u=t+a*r*(2.6+s*1.45+.24*Math.sin(n*5));o(n%3,l,U(l,u)+c*.18,u,c,c*(1.43+.35*Math.sin(n)),c*.94,n*2.44)}}if(r)for(let e=0;e<13;e++){let t=e*2.4,n=.51+.35*Math.cos(e*1.7),r=t2.x+5.4*Math.sin(t),i=t2.z+3.86*Math.cos(t);o(2,r,U(r,i),i,n*1.33,n,n*.9,t)}let s=new sc(2,2,24,18),c=s.getAttribute(`position`),l=r?t2.x:47,u=r?t2.z:186;for(let e=0;e<c.count;e++){let t=l+c.getX(e)*(r?7:10),n=u-c.getY(e)*(r?5.4:7.3);c.setXYZ(e,t,U(t,n),n)}let d=new L({uniforms:{...W,tide:{value:0},hot:{value:+r}},transparent:!0,depthWrite:!1,vertexShader:`uniform float tide,hot,uTime;varying vec3 wp;varying vec2 bank;varying float depth;
void main(){
bank=uv*2.-1.;wp=position;
float level=mix(tide,min(tide,.54),smoothstep(.01,.34,bank.x));
wp.y=mix(level,position.y+.086,hot)+.023*sin(wp.x*2.3+uTime*2.+wp.z);
depth=wp.y-position.y;
gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,fragmentShader:`${ra}
#include <common>
uniform float hot;varying vec3 wp;varying vec2 bank;varying float depth;
void main(){
vec2 q=wp.xz*.19;
vec2 n=texture2D(uND,q+vec2(.02,.07)*uTime).rg+texture2D(uND,q.yx*1.9-uTime*.04).gr-1.;
float r=length(bank)+.27*(texture2D(uNoise,q*.64).g-.5)+.06*n.x;
float a=(1.-smoothstep(.69,.95,r))*smoothstep(0.,.12,depth+.045);
vec3 N=normalize(vec3(n.x,.94,n.y)),V=normalize(cameraPosition-wp),R=reflect(-V,N);
float F=pow(1.-max(0.,dot(V,N)),4.);
vec3 c=mix(vec3(.026,.116,.131),vec3(.021,.21,.183),hot)*(.86+.32*n.x);
c+=mix(hazeCol(R),uZen,smoothstep(.0,.7,R.y))*(.27+.79*F);
c+=uSunCol*pow(max(0.,dot(R,uSunDir)),92.);
c+=vec3(.4,.54,.56)*smoothstep(.59,.82,r+n.y*.27)*.49;
gl_FragColor=vec4(applyFog(c,wp,cameraPosition),a*.89);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.pool=new y(s,d),i.add(this.pool)}rise(e){this.pool.material.uniforms.tide.value=.39+1.01*e}fall(e){let t=this.pose,n=1.23*(1-e)-.009;t.position.set(this.tree.x+9*Math.cos(n),.15+9*Math.sin(n),this.tree.z),t.rotation.set(0,0,n),t.scale.set(1,1,1.25),t.updateMatrix(),this.trunk.setMatrixAt(0,t.matrix),this.trunk.instanceMatrix.needsUpdate=!0}dispose(){for(let e of this.rocks)e.removeFromParent(),e.dispose();this.trunk.dispose();for(let e of[this.trunk,this.pool])e.removeFromParent(),e.geometry.dispose(),Array.isArray(e.material)||e.material.dispose()}},r2={x:137,z:185},i2=[`pup`,`white`,`iron`,`rust`,`black`],a2=[`栗子`,`霜花`,`灰耳`,`赤豆`,`小夜`],o2=[[.26,-1.12],[-.36,-.46],[.45,.05],[-.42,.54],[.2,1.08]],s2=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),c2=e=>{let t=V(e,0,1);return t*t*(3-2*t)},l2=class extends c0{night;path;camp;familyBar=document.createElement(`div`);clock=-1;counter=-1;mate;bear;heading=0;sway=0;cry=0;wet=!1;safe=new K;lure=0;steam=0;at=new K;beside=new K;resting=!1;nod=0;n=0;index=0;constructor(e,t){super(e),this.T=t,this.title=sr[t.type].name,this.night=t.type===`haven`,this.path=(this.night?[[46.6,198],[47,211],[65,211],[78,211],[84,229],[96,232],[98,202],[124,202],[130,191]]:[[50,185],[68,185],[81,185],[109,181]]).map(([e,t])=>({x:e,z:t})),this.path.push(r2)}get tree(){return this.path[+this.night]}get last(){return this.path.length-1}get cinematic(){return this.step===`falling`||this.step===`over`}get feat(){return this.n*30+this.index}get onSpan(){return this.index>=+this.night&&this.index<=+this.night+2}get kid(){return this.g.pups[this.n]}lead(){return this.step===`timber`||this.step===`falling`?this.tree:this.step===`fetch`&&(this.index<0||this.resting)?this.kid.pos:this.path[this.index]||r2}act(){if(this.cinematic)return null;let e=F(this.g.player.pos,this.lead());return this.step===`timber`&&e<2.6?`bridge`:this.step===`fetch`&&(this.index<0||this.resting)&&e<2.15?`carry`:this.step===`cross`&&this.index===this.last&&e<2.45?`drop`:null}start(e){let t=this.g,n=X.run,r=n.crossing,i=this.night;this.dress(this.T),t.hud.unlock([`pause`,`pounce`]),t.hud.foe(!1),t.hud.vitals(1,1,1,0,0),this.familyBar.className=`riverFamily`,t.hud.root.querySelector(`.hud`).append(this.familyBar),this.n=r?e:e===4?i?4:2:i?3:0,this.index=r?.index??(e===4?this.last:e===3?6:e===2?+i+1:e===1?-1:+i),this.lure=r?.lure||0,this.resting=!!r&&r.phase===`rest`,this.go(r?this.resting?`fetch`:r.phase:e===0?`timber`:e===1?`fetch`:`cross`);let a=this.tree;t.noRender||(this.camp=new n2(t.stage,a,r2,i)),t.env.ground=(e,t)=>this.floor(e,t),t.env.raft=(e,t)=>this.deck(e,t);for(let e=0;e<5;e++){let n=new hc(t.env,a2[e],i2[e],.45+.016*(3*e%5));t.pups.push(n),n.a.lit=.68,e<this.n?this.nest(e):n.place(42.8+e%2*.94,185.65+(e-2)*.91,1.15+e*.21)}let o=r||(e===4?{x:135,z:185}:e===3?{x:97,z:223}:e===2?{x:a.x+3,z:a.z}:e===1?{x:this.kid.pos.x+1.72,z:this.kid.pos.z+.43}:{x:a.x-2.12,z:a.z+.44});this.resting&&r&&(this.kid.place(r.px,r.pz,1.1),this.deck(r.px,r.pz)&&(this.kid.floe=this)),this.heading=s2(o,this.lead()),n.party=t.crew().slice(0,1),t.team(n.party,o.x,o.z,this.heading),this.mate=t.mates[0]||t.join(`frost`),this.mate.place(i?95:44,i?205:187,-1.4),i&&(this.bear=new gs(t.env,`bear`,{...re.bear,base:`#292120`,light:`#67574b`,dark:`#100f12`},1.14),this.bear.place(101+Math.min(this.lure,9),211,2.6),t.extra.push(this.bear)),this.step===`cross`&&this.lift(),this.camp?.fall(this.step===`timber`?0:1),this.camp?.rise(this.flood),this.status(),this.safe.copy(t.player.pos),this.footing(),t.sound.play(`pupcry`,.72,1.16)}status(){let e=this.familyBar,t=Math.floor(this.stat.t);this.counter!==this.n&&(this.counter=this.n,e.innerHTML=(this.night?Z.moon:Z.ford)+i2.map((e,t)=>`<i style="color:`+(t<this.n?`#ffdb90`:re[e].light)+`" class="`+(t<this.n?`safe`:t===this.n?`next`:``)+`">`+Z.head+`</i>`).join(``)),this.clock!==t&&(this.clock=t,e.style.setProperty(`--water`,String(V(t/this.T.par,0,1))),e.classList.toggle(`late`,t>this.T.par*.8))}get flood(){return this.night?1:V(this.stat.t/this.T.par,0,1)}deck(e,t){return this.step!==`timber`&&this.step!==`falling`&&e>=this.tree.x-1&&e<=this.tree.x+32&&Math.abs(t-this.tree.z)<(e<this.tree.x+18?1.04:1.43)}floor(e,t){let n=U(e,t);if(!this.deck(e,t))return n;let r=e-this.tree.x;return Math.max(n,r<18?.81-.009*r+.05*Math.sin(r*.21):.61+.055*Math.cos((r-18)*2.38))}footing(){let e=this.g.player;e.floe=this.deck(e.pos.x,e.pos.z)?this:null}progress(){let e=X.run;if(!e||e.T!==this.T||e.cp===99||this.step===`over`)return;let{x:t,z:n}=this.g.player.pos;e.cp=this.n,e.stat={...this.stat};let r=this.step===`falling`;e.crossing={x:t,z:n,index:r?this.night-1:this.index,phase:r?`fetch`:this.resting?`rest`:this.step,waiting:!!this.g.guide?.awaitInput,lure:this.lure,px:this.kid.pos.x,pz:this.kid.pos.z}}lift(){let e=this.g,t=this.kid;e.carrying=t,t.carried=t.rig.dangling=!0,t.look(null),t.pose({}),t.rig.sink=0,t.rig.wag=.51,t.wantSpeed=0,t.a.fade=1,t.a.veil=!1,t.pos.copy(e.player.pos),this.cry=2.6}restPup(){let e=this.g,t=this.kid;if(!t.carried)return;this.nod=0,t.rig.dangling=!1,e.drop();let n=e.player.pos;this.deck(n.x,n.z)?(t.place(n.x+(n.x>this.tree.x+31?-.8:.8),this.tree.z,e.player.yaw),t.floe=this):dr(t.pos.x,t.pos.z)<1&&t.place(n.x-.8*Math.sin(e.player.yaw),n.z-.8*Math.cos(e.player.yaw),e.player.yaw),this.resting=!0,this.go(`fetch`),e.sound.play(`pupcry`,.45,1.24),e.save()}nest(e){let t=this.g.pups[e],[n,r]=o2[e];t.place(r2.x+n,r2.z+r,-1.5+r*.36),t.saved=!0,t.pose({sit:1})}onAct(){let e=this.g,t=e.player,n=this.act();if(n){if(e.coach.lending||e.coach.did(n,!0),t.face(this.lead()),t.wantSpeed=0,n===`bridge`)this.go(`falling`),e.input.calm(),e.hud.cine(!0),t.rig.want.brace=1,e.buzz([24,70,36]),e.sound.play(`icecrack`,.74,.63);else if(n===`carry`)this.lift(),this.go(`cross`),this.nod=.52,this.resting||(this.index=0),this.resting=!1,e.sound.play(`pupcry`,.64,1+.06*this.n),e.buzz(16),e.stage.puffs.burst(t.pos,7,1,.32,.45);else{if(this.kid.rig.dangling=!1,e.drop(),this.kid.saved=!0,this.n++,this.nod=.55,e.sound.play(`chime`,.63,1+this.n*.1),e.sound.play(`pupcry`,.63,1.26),e.stage.puffs.burst(t.pos,12,1.6,.46,.55),e.buzz([12,55,17]),this.n===(this.night?5:3)){this.go(`over`),e.clinch(),e.input.calm(),e.hud.cine(!0),e.stage.sky.set(this.night?`night`:`dusk`,4);return}this.index=this.last-1,this.go(`fetch`)}e.save()}}tick(e){let t=this.g,n=t.player,r=n.pos,i=this.st;if(this.nod=Math.max(0,this.nod-e),t.gust=.15+.09*Math.sin(.65*this.t),t.snowAmt=this.night?.12:.18*(1-this.flood),t.wind.set(.8+3*t.gust,0,-1.6),this.camp?.rise(this.flood),this.step===`over`){this.reunion(e);return}if(this.status(),this.family(),this.step===`falling`){let a=c2((i-.35)/1.72);if(n.wantSpeed=i<.43?Math.min(3,Math.max(0,F(r,this.tree)-1)*7):0,this.camp?.fall(a),n.rig.headLow=1-a,i>=1.96&&i-e<1.96){t.impact(this.tree,.88),t.sound.play(`splash`,.9,.78);for(let e=3;e<19;e+=3)t.stage.puffs.splash(this.at.set(this.tree.x+e,.35,this.tree.z),12,3.6,.74)}i>=2.54&&(this.index=this.night-1,this.go(`fetch`),n.rig.want.brace=0,t.hud.cine(!1),t.sound.play(`pupcry`,.65,1.28));return}if(!this.night&&(this.stat.t>=this.T.par&&this.stat.t-e<this.T.par&&(t.sound.play(`icebreak`,.67,.84),t.stage.spring.burst(this.tree.z+13)),this.flood===1))for(let e=this.n;e<5;e++){let n=t.pups[e];!n.carried&&!this.resting&&n.pos.x>41.85?n.go(this.beside.set(41.6,0,n.pos.z),1.1,.12):n.wantSpeed=0}this.bear&&this.patrol(e,this.bear),(this.cry-=e)<=0&&(this.cry=4.8+Math.random()*3,t.sound.at(`pupcry`,t.carrying?r:this.kid.pos,.42,1+.08*this.n));let a=this.step===`cross`;this.nod&&(n.rig.headLow=Math.sin(this.nod*5.7)*.8),n.wantSpeed=Math.min(n.wantSpeed,this.nod?0:a?this.night?2.05:3.04:6.55),this.act()&&(n.wantSpeed=0,n.face(this.lead())),!this.resting&&(a?this.index<this.last:this.step===`fetch`&&this.index>=0)&&F(r,this.lead())<(this.onSpan?.96:2.15)&&(this.index+=a?1:-1,this.index===+this.night+1&&t.sound.play(`chime`,.31,1.33)),this.footing()}settle(e){let t=this.g,n=t.player,r=n.pos;if(t.carrying){this.sway+=e*(3.4+n.speed);let r=t.carrying.rig,i=n.rig.mouth,a=t.carrying.pos;r.yaw=n.yaw+1.08+.16*Math.sin(this.sway),r.airPitch=.31+.13*Math.cos(this.sway),a.x=i.x-.28*r.scale*Math.sin(r.yaw),a.z=i.z-.28*r.scale*Math.cos(r.yaw),r.airY=i.y-1.02*r.scale-t.env.ground(a.x,a.z)+.019*Math.sin(this.sway*2)}let i=r.x-this.tree.x,a=+this.night,o=!this.resting&&(this.step===`cross`&&(this.index===a+1||this.index===a+2)||this.step===`fetch`&&(this.index===a||this.index===a+1)),s=i<18?.48:.87,c=dr(r.x,r.z)<-.45&&!this.deck(r.x,r.z)||o&&Math.abs(r.z-this.tree.z)>s+.5;c?(r.copy(this.safe),n.rig.speed=0):(o&&(r.z=da(r.z,this.tree.z,Math.min(1,e*5))),this.safe.copy(r)),c&&!this.wet&&(this.stat.hurt++,t.sound.play(`splash`,.72),t.stage.puffs.splash(r,13,2.6,.7)),this.wet=c}family(){let e=this.g;for(let t=0;t<5;t++){let n=e.pups[t];if(n.carried)continue;let[r,i]=o2[t],a=t<this.n,o=F(n.pos,e.player.pos)<9;n.look(o?e.player.rig.headPos:null),n.rig.wag=o?.76:.18,a&&n.go(this.beside.set(r2.x+r,0,r2.z+i),2.7,.2)<.27&&(n.wantSpeed=0,n.wantYaw=-1.6+.31*i);let s=n.wantSpeed===0&&t!==this.n;n.rig.want.sit=s&&(t%2==0||o)?1:0,n.rig.want.lie=s&&!o&&t%2?1:0,n.rig.headLow=.15+.12*Math.sin(this.t*3+t)}}patrol(e,t){let n=this.g,r=n.player.pos,i=this.mate,a=F(t.pos,r),o=this.T.hard?7:5;if(this.lure<=0&&a<24&&(this.lure=17,n.sound.play(`bark`,.84),n.sound.at(`growl`,t.pos,.79,.8,38),i.howl(1.1)),this.lure>0?(this.lure=Math.max(0,this.lure-e),i.go(this.at.set(111,0,184),6.7,.8),t.go(i.pos,3.6,3.6),t.look(i.rig.headPos),t.rig.want.rear=+(this.lure>15.7),t.rig.want.rear&&(t.wantSpeed=0)):(i.go(this.at.set(102,0,200),5,.8),t.go(this.at.set(101+Math.sin(this.t*.51)*3,0,209+7*Math.cos(this.t*.34)),2.6,1),t.look(null)),a<o&&(this.alarm||(this.stat.miss++,this.alarm=3,n.shake=.46,n.buzz(45),n.sound.play(`roar`,.7,.82)),t.face(r),t.rig.want.rear=1,t.wantSpeed=0,n.player.wantSpeed=Math.min(1.2,n.player.wantSpeed),a<3)){let e=s2(t.pos,r);n.player.shoveX=Math.sin(e)*5,n.player.shoveZ=Math.cos(e)*5}if(this.alarm=Math.max(0,this.alarm-e),(this.steam-=e)<=0&&F(r,t2)<37){this.steam=.085;let e=t2.x+Math.sin(this.t*11)*3.5,t=t2.z+Math.sin(this.t*7.6)*2.6;n.stage.puffs.emit(e,U(e,t)+.16,t,.38,.46+Math.random()*.54,-.32,2.4,.24,1.7,.28,0,1)}}alarm=0;reunion(e){let t=this.g,n=this.st,r=t.player;if(this.bear&&(this.bear.wantSpeed=0),n<=e){r.place(133.08,184.37,1.05),this.mate.place(133.08,185.63,2.09),r.pose({sit:1}),this.mate.pose({sit:1});for(let e=0;e<this.n;e++){let n=t.pups[e],r=e-(this.n-1)/2;n.place(133.79-.045*r*r,185+.32*r,Math.PI/2+r*.2),n.pose({sit:1}),n.look(null),n.rig.wag=.1}}n>6.45&&this.mate.pose({lie:1}),r.look(t.pups[this.n-1].rig.headPos),this.mate.look(t.pups[0].rig.headPos),n>=2.1&&n-e<2.1&&(r.look(null),r.howl(3.6),t.sound.howl(r,.79)),n>2.1&&n<6&&r.look(null),n>=3.2&&n-e<3.2&&(this.mate.howl(2.9),t.sound.howl(this.mate,.54));for(let r=0;r<this.n;r++){let i=n-3.6-r*.43,a=t.pups[r];i>=0&&i<e&&(a.howl(1.65),t.sound.play(`howl4`,.24,1.79+r*.12)),i>2&&(a.rig.headLow=.32+.11*Math.sin(n*1.8+r)),i>2&&r%2&&(a.rig.want.sit=0,a.rig.want.lie=1)}n>(this.night?13:8)&&t.finish()}camera(e,t){let n=this.g,r=n.player.pos,i=this.lead(),a=n.env.ground(r.x,r.z);if(this.step===`over`){let t=c2((this.st-.5)/(this.night?11.8:7)),n=4.5-1.73*t;e.pos.set(133.4+n,0,185.58-.54*t),e.pos.y=U(e.pos.x,e.pos.z)+.31,e.look.set(133.4,U(133.4,185)+1.45-.55*t,185),e.fov=53-11*t;return}if(this.step===`falling`){let t=c2(this.st/2.3),n=this.tree;e.pos.set(n.x-3.8+5*t,2.7+1.4*t,n.z+6.1+6*t),e.look.set(n.x+2+5*t,3.2-2.4*t,n.z),e.fov=65;return}let o=n.guide?.angle??s2(r,i);this.heading=G(this.heading+G(o-this.heading)*(1-Math.exp(-t*4.6))),n.camYaw=this.heading;let s=Math.sin(this.heading),c=Math.cos(this.heading),l=n.carrying?3.05:1.05,u=this.step===`fetch`&&r.x>131,d=n.carrying?3.25:u?3.2:4.85-.64*this.nod;e.pos.set(r.x-s*d+c*l,a+(n.carrying?1.44:2.12),r.z-c*d-s*l),e.pos.y=Math.max(e.pos.y,U(e.pos.x,e.pos.z)+.6);let f=(n.env.ground(i.x,i.z)-a)/Math.max(8,F(r,i));e.look.set(r.x+s*2,a+(n.carrying?.98:1.35)+V(f*5,-.35,.48),r.z+c*2),e.fov=52-6*this.nod}end(){this.familyBar.remove(),this.camp?.dispose(),this.g.player.floe=null,this.g.player.look(null),this.g.player.rig.want.brace=0,this.g.hud.auto(!1)}},u2=class{g;points=[];direct=!0;destination;origin={x:0,z:0};sample=new K;refresh=0;end={x:1/0,z:1/0};constructor(e){this.g=e}blocked(e,t,n=.68){let r=this.g,i=Math.ceil(F(e,t)/.65),a=this.sample,o=r.pups.some(e=>e.inWater>0&&t===e.pos)?3.4:t===r.bear?.pos?4.9:t===this.destination?.8:0,s=F(e,t),c=r.env.ground(e.x,e.z);for(let l=1;l<i;l++){let u=l/i,d=e.x+(t.x-e.x)*u,f=e.z+(t.z-e.z)*u;if(s*(1-u)<o)break;a.set(d,0,f);let p=r.env.ground(d,f);if(r.stage.forest.collide(a,n)||!r.env.iceAt(d,f)||p-c>.56||W.uThaw.value.y>.5&&dr(d,f)<-1&&!r.env.raft(d,f))return l/i;c=p}return 0}detour(e,t){let n={x:e.x,z:e.z,cost:0,score:0},r=n,i=[n],a=new Set;for(let n=0;n<110&&i.length;n++){let o=0;for(let e=1;e<i.length;e++)i[e].score<i[o].score&&(o=e);let s=i[o];if(i[o]=i[i.length-1],i.pop(),F(s,t)<F(r,t)&&(r=s),!this.blocked(s,t,n<8?.55:.39)){let e=t;for(let t=s;t?.parent;t=t.parent)this.blocked(t.parent,e,.44)&&(this.points.unshift(t),e=t);this.points.push(t);return}for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){if(!n&&!r)continue;let o=s.x-e.x+n*1.5,c=s.z-e.z+r*1.5,l=o*1024+c;if(a.has(l))continue;let u={x:e.x+o,z:e.z+c};if(!this.g.env.iceAt(u.x,u.z)||this.g.stage.forest.collide(this.sample.set(u.x,0,u.z),.43)||this.blocked(s,u,.38))continue;a.add(l);let d=s.cost+(n&&r?2.12:1.5);i.push({...u,cost:d,score:d+F(u,t)*1.25,parent:s})}}for(let e=r;e?.parent;e=e.parent)this.points.unshift(e);this.points.length||this.points.push(n)}update(e,t,n){let r=this.g.player.pos,i=this.points;this.destination=t;let a=F(this.origin,r)>.2||F(this.end,t)>.2,o=i.length>1&&(t.x!==this.end.x||t.z!==this.end.z),s=n||!i.length||(this.refresh-=e)<=0||F(this.end,t)>.55||a&&this.blocked(r,i[0],.42)||o&&this.blocked(i[i.length-2],t,.42);for(s&&(i.length=0,n||!this.blocked(r,t)?i.push(t):this.detour(r,t),this.direct=i[i.length-1]===t,this.end.x=t.x,this.end.z=t.z,this.refresh=.38),(a||s)&&(this.origin.x=r.x,this.origin.z=r.z),this.direct&&(i[i.length-1]=t);i.length>1&&F(r,i[0])<.85&&!this.blocked(r,i[1],.44);)i.shift();return i[0]}},d2={family:[`head howl scent`,`intro move come`,`howl answer`],elk:[`elk flank pounce`,`near observe`,`plan flank`],ice:[`follow ice home`,`intro walk`,`ice`],night:[`meat bear howl`,`intro wait`,`fight retreat`],musk:[`musk pounce dash`,`near`,`ring`],gorge:[`scent dig dash`,`climb`,`dig meet`],cub:[`pounce stalk carry`,`walk leap`,`vole hide`],floe:[`floe carry home`,`shore calve`,`chase`],sow:[`stalk carry bear`,`sneak`,`back`],stand:[`claw carry howl`,`wait waves`,`snatch thief`],relay:[`howl scent carry`,`call`,`trail find`],chorus:[`head howl pounce`,``,``],ski:[`ski dash pounce`,``,``],rush:[`ski carry pounce`,``,``],ford:[`bridge carry home`,`timber falling`,`fetch lift`],haven:[`bridge carry home`,`timber falling`,`fetch lift`],raven:[`raven follow dig`,`seekBird sky`,`followBird`],herding:[`flank herding safe`,``,``],pass:[`flank herding pass`,``,``],hare:[`scent dash pounce`,`track`,`chase`],patrol:[`scent claw howl`,`walk`,`lone join`]},f2=class{g;route;goal;distance=0;angle=0;action=``;mark=`follow`;walk=!1;auto=!1;idle=0;away=0;slow=0;intro=3;peek=0;mistakes=0;shielding=!1;dodge={x:0,z:0};dodgeTime=0;hide=``;evade(e,t){let n=this.g,r=n.player.pos,i=Math.atan2(e.x-r.x,e.z-r.z),a=t===`right`?-1:1;for(let e of[4,-4,2.5,-2.5]){let t=this.dodge;if(t.x=r.x+Math.cos(i)*a*e,t.z=r.z-Math.sin(i)*a*e,!this.route.blocked(r,t)&&!n.stage.forest.collide(this.pos.set(t.x,0,t.z),.45)){this.dodgeTime=1.25;return}}this.dodgeTime=0}lastStep=``;lastFeat=-1;best=1/0;previous=1/0;grab=-1;reclaim=0;engaged=!1;moveHelped=!1;get waitingForMove(){return!this.moveHelped&&(!this.engaged||this.g.coach.owes(`move`))}waiting=!1;get awaitInput(){return this.waiting||this.auto&&this.g.mission?.step!==`followBird`}actionTime=0;success=0;pulse=0;sniff=0;chime=0;lastIcon=``;lastCell=-1;role=`goal`;currentIcon=``;time=0;previousGoal;glow;pos=new K;look=new K;screen={x:0,y:0,on:!1,behind:!1};body={...this.screen};top={...this.screen};heroTop={...this.screen};height=1.25;marker={x:0,y:0,edge:!1};drawing=0;plan;key;badge;text;pointer;dots;dotCount=0;lastDraw=-1;lift=0;raised=!1;liftTime=0;anchor={yaw:0,px:0,pz:0,x:0,z:0,w:0,h:0,spot:null};circle;steps;button;hud;alternatives=[];constructor(e){this.g=e;let t=e.mission,n=t.T,r=e.hud.root;this.key=n?lo(n)?`relay`:_i(n)?`chorus`:n.type:[`family`,`elk`,`ice`,`night`][Math.min(X.m,3)],this.plan=d2[this.key].map(e=>e.split(` `)),this.route=new u2(e),this.goal=t.lead()||e.goal||e.player.pos,this.hud=r,this.badge=r.querySelector(`.mk`),this.text=r.querySelector(`.meters`),this.steps=r.querySelector(`.steps`),this.button=r.querySelector(`.b1`),this.pointer=this.badge.querySelector(`i`),this.dots=Array.from(r.querySelectorAll(`.snowline i`));for(let e of this.dots)e.style.opacity=`0`;this.circle=r.querySelector(`.arrival`),r.classList.add(`simple`,`preview`),t instanceof l2&&(this.skipIntro(),this.waiting=!!X.run?.crossing?.waiting,r.classList.add(`crossing`)),this.key===`family`&&this.skipIntro(),this.key===`raven`&&(this.skipIntro(),this.waiting=!!X.run?.raven?.waiting),this.layout(),t instanceof e2&&(t.boardTap=(e,t)=>this.tap(e,t)),e.input.onGrab=()=>{this.touch(),this.walk=!1,this.away=0},e.input.onTarget=(e,t)=>this.tap(e,t),e.input.onAction=()=>this.press(!1),e.player.screenMove=!0,this.button.classList.remove(`quiet`,`dull`,`hot`),this.button.classList.add(`lock`),this.update(0)}layout(){this.hud.classList.toggle(`swap`,this.g.input.swapped=!!X.swapped),this.g.hud.rehand()}get easy(){return X.assist!==!1}touch(){this.waiting&&(this.idle=this.actionTime=0),this.engaged=!0,this.waiting=this.auto=!1,this.reclaim=.6}canHelp(e,t){if(this.g.mission instanceof l2)return!this.easy||this.waiting||this.g.input.busy||t<(X.hands[e]?10:23)?!1:(this.waiting=!0,!0);let n=this.key===`raven`;return!this.easy||this.waiting||this.g.input.busy||!n&&this.reclaim||t<(X.hands[e]&&this.key!==`family`?10:23)?!1:(this.waiting=this.key===`raven`||!this.engaged,!0)}celebrate(){this.success>0||(this.success=.35,this.g.sound.play(`chime`,.65,1.45),this.g.buzz(28),this.hud.classList.remove(`spark`),requestAnimationFrame(()=>this.hud.classList.add(`spark`)))}freeze(e){let t=this.success>.18;return this.success=Math.max(0,this.success-e),t}skipIntro(){this.intro=0,this.hud.classList.remove(`preview`),this.g.stage.forest.maskOpening?.()}get opening(){return this.intro>0}miss(){++this.mistakes>=2&&(this.slow=1.4,this.mistakes=0,this.g.hud.rehand())}tap(e,t){let n=this.g,r=n.mission;if(!(n.state!==`play`||n.hidden||n.inCine||this.opening||this.finished)){if(this.touch(),Math.hypot(e-this.marker.x,t-this.marker.y)>54&&(!this.body.on||Math.hypot(e-this.body.x,t-this.body.y)>65))return this.miss();r instanceof e2?r.missing>=0&&r.assign(r.missing):this.action?this.press(!1):r instanceof ay?r.glide():(this.walk=!0,this.auto=!1,n.sound.play(`chime`,.18,1.3),n.buzz(9))}}press(e){let t=this.g,n=t.input,r=t.mission,i=this.action;!i&&!e&&r instanceof l2&&t.carrying&&!t.inCine&&!t.hidden&&t.state===`play`&&n.enabled?(this.touch(),r.restPup(),this.update(0)):!i||t.inCine||t.hidden||this.opening||t.state!==`play`||!n.enabled||e&&n.busy||(e||this.touch(),e?(t.coach.lend(i===`scent`?3.2:1.2),t.hud.press(`pounce`)):(t.coach.takeOver(),t.buzz(14),t.sound.play(`chime`,.17,1.4)),r instanceof l2||r.T?.type===`raven`?(this.action=``,r.onAct(),this.update(0)):r instanceof e2?r.assign(r.missing):r instanceof ay?r.glide(e):(i===`flank`||i===`drive`?t.command(i,e):i===`stalk`?(this.hide=e?`help`:`manual`,t.stalk=!0):i===`scent`?(this.sniff=1.2,e?n.autoScent=!0:n.scent=!0):(this.easy&&this.distance>.1&&!t.duel&&r.step!==`chorus`&&(t.player.rig.yaw=t.player.wantYaw=Math.atan2(this.goal.x-t.player.pos.x,this.goal.z-t.player.pos.z)),n.pressed.add(i===`howl`?`howl`:`pounce`)),this.pulse=.55,this.mistakes=0))}before(e){let t=this.g,n=t.mission,r=t.input;if(this.dodgeTime=Math.max(0,this.dodgeTime-e),r.busy&&!(this.auto&&this.away>=6&&r.mag>.2)&&this.key!==`raven`&&!(n instanceof l2)&&this.touch(),this.reclaim=Math.max(0,this.reclaim-e),this.peek=Math.max(0,this.peek-e),this.slow=Math.max(0,this.slow-e),this.pulse=Math.max(0,this.pulse-e),this.sniff>0&&(this.sniff-=e)<=0&&(r.scent=r.autoScent=!1,r.scentRelease++),this.opening){r.mag>.3&&r.my*Math.cos(this.angle-t.camYaw)-r.mx*Math.sin(this.angle-t.camYaw)<-.5&&(this.away+=e),this.intro=Math.max(0,this.intro-e),this.intro||this.skipIntro();return}if(t.inCine||n instanceof e2||n instanceof ay||n.step===`chorus`)return;r.mag>.05&&(this.walk=!1),this.action&&(this.actionTime+=e),this.action&&!this.pulse&&!t.duel&&this.canHelp(this.skill(),this.actionTime)&&(t.coach.pass(this.skill()),this.press(!0)),this.key===`family`&&n.step===`come`&&this.waitingForMove&&this.canHelp(`move`,this.idle)&&(this.moveHelped=!0,t.coach.pass(`move`)),n.step===`ring`&&t.coach.owes(`gap`)&&this.canHelp(`gap`,this.idle)&&t.coach.pass(`gap`);let i=n.step===`sneak`||this.key===`sow`&&n.step===`back`||n.step===`lone`||n.step===`hide`&&!!this.hide||this.key===`gorge`&&n.step===`climb`||n.step===`observe`&&(!t.coach.owes(`stalk`)||!!this.hide)||n.step===`wait`&&!!t.bear;n.step===`observe`&&this.hide===`manual`&&t.coach.owes(`stalk`)&&t.player.rig.want.crouch>.5&&t.coach.did(`stalk`),t.stalk=i||r.mag>.05&&r.mag<.53||r.mag<=1.18&&!!t.herd&&!t.target&&this.distance<32}move(e){let t=this.g,n=t.player,r=t.input,i=t.mission,a=i.step;if(t.inCine||n.airborne||n.stun>0||n.howlT>0||t.sunk>0)return e;let o=this.angle,s=Math.atan2(this.goal.x-n.pos.x,this.goal.z-n.pos.z),c=this.marker.x-H.w/2,l=H.h*.74-this.marker.y,u=r.mag>.05&&(Math.cos(n.wantYaw-s)>.42||r.mx*c+r.my*l>.92*Math.hypot(c,l)),d=i.halt||i.rest&&a!==`observe`||a===`lone`&&this.distance<8,f=this.action||this.sniff>0||this.pulse>0||i.step===`duel`;if(this.auto&&a===`come`&&this.waitingForMove&&this.distance<4)return 0;if(this.auto||this.walk||this.easy&&u){if(this.easy&&d||f||this.distance<.7)return n.face(this.goal),0;n.wantYaw=o,(this.auto||this.walk)&&(e=this.auto&&this.idle<10?3.5:10.8),this.easy&&a===`chase`&&(this.key===`musk`||this.key===`hare`)&&e>1&&(e=10.8),this.key===`ice`&&a!==`ice`&&(e=Math.min(5.5,e)),t.stalk&&(e=Math.min(e,1.75)),t.carrying&&(e=Math.min(e,3.4)),this.walk&&(t.moved+=n.speed*t.env.dt)}return this.easy&&a===`climb`&&this.key===`gorge`&&e>0&&(e=3.9),this.easy&&(a===`ice`||i.approach)&&(e=Math.min(e,1.7)),this.easy&&a===`run`&&e>1&&(e=11.5),this.easy&&!this.auto&&!this.walk&&this.away>2&&Math.cos(n.wantYaw-o)<-.45&&(e=Math.min(e,2.2)),this.easy&&f&&!e&&n.face(this.goal),e}get finished(){let e=this.g.mission.step;return e===`over`||e===`down`||e===`bloom`||e===`end`||this.key===`family`&&e===`meet`||(this.key===`night`||this.key===`patrol`)&&e===`won`||this.key===`cub`&&e===`rest`||this.key===`ice`&&e===`home`}decide(){let e=this.g,t=e.mission,n=e.player,r=t.step,i=e.hud.asks;if(this.opening||e.inCine||this.finished||this.pulse>0||n.stun>0||n.airborne||e.sunk>0||this.dodgeTime||t.halt||this.key===`night`&&r===`retreat`)return``;if(r===`observe`&&e.coach.owes(`stalk`)&&!this.hide||r===`hide`&&!this.hide&&this.distance<7&&i!==`move`&&i!==`pounce`)return`stalk`;if((r===`flank`||r===`plan`)&&(!e.lastOrder||e.coach.owes(`flank`)))return`flank`;if((r===`drive`||r===`plan`||r===`fight`&&e.bear)&&e.lastOrder!==`drive`&&e.mates.length)return`drive`;if(t.cache?.p===this.goal)return t.canDig()||``;if(t instanceof l2||this.key===`raven`)return t.act()||``;if(t instanceof e2)return t.missing>=0?`flank`:``;if(t instanceof ay)return t.button;if(r===`chorus`||e.duel)return i===`howl`||i===`pounce`?i:``;if(n.howlT>0||this.sniff>0)return``;if(e.pups.some(e=>e.inWater>0&&F(e.pos,n.pos)<3.6))return`carry`;let a=t.act();return a&&(a!==`pounce`||t.ready())&&(a!==`howl`||e.howlCd<=0)?a:i===`howl`&&e.howlCd<=0?`howl`:i===`scent`&&(r!==`fir`||e.coach.owes(`scent`))?`scent`:(r===`run`||r===`ring`)&&i===`pounce`?`pounce`:e.carrying||r===`ring`||e.sta<.08?``:r===`thief`&&this.easy&&t.prey().some(e=>F(e.pos,n.pos)<6.6)||e.target?.alive&&e.target.known&&F(e.target.pos,n.pos)<5.35||e.bear&&!e.bear.away&&F(e.bear.pos,n.pos)<5.35||t.prey().some(e=>F(e.pos,n.pos)<5.25)?`pounce`:t.canDig()?`dig`:``}skill(){return this.action===`stalk`?this.g.mission?.step===`hide`?`hide`:`stalk`:this.action===`flank`||this.action===`drive`?this.action:this.action===`scent`?this.key===`relay`?`trailSniff`:`scent`:this.action===`howl`?`howl`:this.g.mission.skill()}cell(){let e=this.g.mission,t=e.step;if(this.key===`family`)return t===`meet`?V(this.lastCell,0,2):this.action===`howl`||t===`answer`||t===`howl`||t===`rivals`&&this.g.player.howlT>0?1:this.action===`scent`||this.sniff>0?2:0;if(t===`over`||t===`won`||t===`home`||t===`down`)return 2;if(e instanceof e2)return e.missing>=0?0:e.fraction>.9?2:1;if(e instanceof ay)return!this.action&&this.key===`ski`&&e.destination===`ski`?1:Math.max(0,this.plan[0].indexOf(this.action||e.destination));let n=this.plan[0].indexOf(this.action);return n>=0?n:t===`chorus`?0:this.key===`patrol`&&t===`walk`?+(this.g.hud.asks===`pounce`):this.plan[1].includes(t)?0:this.plan[2].includes(t)?1:2}update(e){let t=this.g,n=t.hud,r=t.mission,i=t.player,a=r.step,o=t.input,s=r instanceof ay||r instanceof e2,c=r.lead(),l=r.cache,u=l&&l.n<3&&F(l.p,i.pos)<12&&/^(near|track|climb|walk)$/.test(a)&&!r.act()&&(!c||F(c,i.pos)>10)&&!t.duel&&!t.carrying,d=this.dodgeTime?this.dodge:t.pups.find(e=>e.inWater>0)?.pos||(u?l.p:c)||t.goal||(t.bear&&!t.bear.away?t.bear.pos:null)||t.rivals.find(e=>!e.leave)?.pos||t.mates.find(e=>!e.here&&!e.gone)?.pos||t.pups[0]?.pos||t.mates[0]?.pos||this.goal,f=this.previousGoal!==d;if(f){this.previousGoal=d,this.glow&&(this.glow.value=0);let e=t.all().find(e=>e.pos===d&&e!==i);this.height=e?(e.kind===`musk`||e.kind===`deer`||e.kind===`stag`||e.kind===`bear`?2.1:1.18)*e.rig.scale:1.15,this.glow=e?.a.fur.u.uMark,this.role=e?.kind===`bear`?`bear`:t.rivals.some(e=>e.pos===d)?`rival`:e&&[`hare`,`deer`,`stag`,`musk`].includes(e.kind)?`prey`:e&&(e.kind===`wolf`||e.kind===`pup`)?`pack`:`goal`}this.glow&&(this.glow.value=this.opening||t.inCine||this.finished?0:.9),this.goal=d;let p=this.lastStep!==a||this.lastFeat!==r.feat||this.shielding!==r.shieldingPup;this.shielding=r.shieldingPup;let m=this.distance=F(d,i.pos),h=this.route.update(e,d,s||!!t.floes),g=!this.route.direct&&F(h,i.pos)<.1?d:h;if(this.angle=Math.atan2(g.x-i.pos.x,g.z-i.pos.z),p&&(this.hud.classList.toggle(`meeting`,a===`meet`),this.hud.classList.toggle(`finale`,this.finished),r instanceof l2?(this.auto&&(this.waiting=!0),this.auto=!1,this.away=0):this.key===`raven`?(this.auto&&(this.waiting=!0),this.auto=!1,this.away=0,a!==`followBird`&&(this.walk=!1)):this.lastStep&&(a!==this.lastStep||a===`chorus`||s)&&!this.opening&&!t.inCine&&this.lastStep!==`intro`&&f&&(this.peek=1),(this.lastStep!==a||s||r.step===`chorus`)&&(this.walk=this.auto=!1,this.lastStep!==`intro`&&a!==`come`&&(this.away=0)),a!==`hide`&&a!==`observe`&&(this.hide=``),this.lastStep=a,this.lastFeat=r.feat,this.best=1/0,this.idle=this.mistakes=this.actionTime=0),this.action=this.decide(),this.action!==this.lastIcon&&(this.actionTime=0),r instanceof l2){let e=this.action||(t.carrying?`drop`:r.step===`timber`?`bridge`:`carry`),i=!!this.action||!!t.carrying;this.lastIcon=this.action,this.button.classList.toggle(`lock`,!i),this.button.dataset.kind!==e&&(this.button.dataset.kind=e,n.act(e),n.rehand(),this.button.setAttribute(`aria-label`,e===`bridge`?`推木架橋`:e===`carry`?`叼起`:`放下`))}else(this.lastIcon!==this.action||this.button.classList.contains(`lock`)===!!this.action)&&(this.lastIcon=this.action,this.button.classList.toggle(`lock`,!this.action),this.button.dataset.kind=this.action,this.action&&(n.act(this.action),s&&n.rehand(),this.button.setAttribute(`aria-label`,{raven:`抬頭找渡鴉`,scent:`嗅`,howl:`嚎`,carry:`叼起`,drop:`放下`,dig:`挖`,claw:`抓痕`,ski:`滑行`,flank:s?`補位`:`包抄`,drive:`驅趕`,stalk:`趴下`}[this.action]||`撲`)));let _=!this.opening&&!t.inCine&&!this.finished;if(_){this.time+=e,this.idle+=e,m<this.best-1&&(this.best=m,!this.auto&&(this.walk||o.mag>.05)&&(this.idle=0),m<24&&this.chime<this.time&&(t.sound.play(`chime`,.11,1.1+(24-m)/28),this.chime=this.time+.32+m*.07));let i=o.mag>.2&&Math.cos(Math.atan2(-o.mx,o.my)+t.camYaw-this.angle)<-.45;this.away=i||m>this.previous+.002?this.away+e:m<this.previous-.002?0:this.away,i&&this.away>=2&&this.away-e<2&&(this.slow=1.25),(this.idle>=5&&this.idle-e<5||this.idle>=20&&this.idle-e<20)&&n.rehand(),r instanceof l2?(this.action&&this.auto&&(this.auto=!1,this.waiting=!0),this.easy&&!this.waiting&&!this.walk&&!this.action&&(this.away>=6||this.idle>=(X.hands.move?10:23)&&(!o.busy||o.mag>.05))&&(this.auto=!0)):this.key===`raven`?this.easy&&!this.waiting&&a===`followBird`&&!this.walk&&(this.away>=6||this.idle>=22&&(!o.busy||o.mag>.05))&&(this.auto=!0):this.easy&&!this.waiting&&!s&&!t.duel&&a!==`chorus`&&(this.away>=6&&X.hands.move&&o.mag>.2||!o.busy&&!this.reclaim&&this.idle>=(X.hands.move&&this.key!==`family`?10:22))&&!this.walk&&(this.auto=!0),this.auto&&this.action&&(this.walk=!1),o.grabs!==this.grab&&(this.grab=o.grabs,n.rehand()),this.auto&&m<1&&!(r instanceof l2)&&(this.auto=!1)}if(this.previous=m,t.coax=this.idle>=10?3:this.idle>=6?2:+(this.idle>=3||this.away>=3),this.action&&!s&&(this.walk=!1),t.actKind=this.action===`carry`?`carry`:this.action===`drop`?`drop`:`pounce`,this.auto&&o.mag>.1&&Math.cos(Math.atan2(-o.mx,o.my)+t.camYaw-this.angle)>.6&&!this.away&&(this.auto=!1),!s){let e=G(this.angle-t.camYaw),i=this.dodgeTime>0||this.auto||this.slow>0||t.coax>0,s=this.action?`pounce`:r.halt||r.rest||t.duel||a===`chorus`||m<.8||this.sniff>0||this.pulse>0?``:a===`ice`?`soft`:`move`,c=this.action?this.skill():s,l=_&&(r instanceof l2||i||u||a===`ring`||a===`chase`||!!t.floes||this.key===`hare`||a===`stray`||t.coach.fresh(c)||o.holding&&t.coach.shown===s)&&(!this.walk||!!this.action);s!==`pounce`&&n.aim(e),t.coach.key=c,n.coax(t.coach.shown=l?s:``),n.auto(this.auto||t.coach.lending)}let v=this.plan[0],y=this.cell();this.mark=this.dodgeTime?`dodge`:r.halt?`still`:this.action||(r instanceof l2?v[y]:u?`dig`:this.key===`family`?`head`:r instanceof e2?`drive`:r instanceof ay?r.destination:t.carrying?`home`:a===`trail`?`scent`:a===`find`||a===`sneak`?`carry`:a===`drive`||a===`chase`?`pounce`:n.symbol||v[y]);let b=v.indexOf(this.mark),x=a===`over`||a===`down`||a===`bloom`?3:b<0?y:b;(x!==this.lastCell||this.currentIcon!==this.mark)&&(this.lastCell=x,this.currentIcon=this.mark,this.steps.innerHTML=v.map((e,t)=>{let n=t===x?this.mark:e;return`<i data-icon="`+n+`" class="`+(t===x?`current`:t<x&&t<y&&!s&&!u&&!this.dodgeTime&&!r.halt&&this.key!==`family`&&a!==`chorus`?`done`:``)+`">`+Z[n]+`</i>`}).join(``))}camera(e,t,n){if(!this.opening&&this.peek<=0)return!1;let r=this.g,i=this.goal,a=this.angle,o=r.env.ground(i.x,i.z),s=V((this.intro-.1)/2.35,0,1),c=this.opening?s*s*(3-2*s):Math.sin(this.peek*Math.PI)*.2;if(!this.opening)return this.look.set(i.x,o+.66,i.z).sub(t.position).setLength(n.distanceTo(t.position)).add(t.position),t.lookAt(this.look.lerp(n,1-c)),!0;this.pos.set(i.x-Math.sin(a)*4,o+1.85,i.z-Math.cos(a)*4),this.look.set(i.x,o+.66,i.z),r.stage.valley||r.stage.forest.maskOpening?.(t.position,this.pos),t.position.lerp(this.pos,c),this.look.lerp(n,1-c);let l=r.player.pos,u=V(1-F(t.position,l)/3.5,0,1);return t.position.y=Math.max(t.position.y,r.env.ground(t.position.x,t.position.z)+.45,l.y+u*3.9),t.lookAt(this.look),!0}draw(){let e=this.g,t=e.mission,n=e.hud,r=this.goal,i=H.w,a=H.h;if(this.opening||e.inCine||this.finished){this.lastDraw=-1;return}let o=this.key===`raven`&&t.step===`seekBird`&&r instanceof K?r.y-.65:0,s=o||e.env.ground(r.x,r.z),c=e.proj(r.x,s+.65,r.z,this.body),l=e.player.pos,u=l.y+e.player.rig.airY,d=e.proj(r.x,s+this.height,r.z,this.top),f=e.proj(l.x,u+1.3,l.z,this.heroTop),p=e.proj(l.x,u,l.z,this.screen),m=V(1-this.distance/35,0,1),h=t instanceof e2?t.station??null:null,g=!c.on&&!h,_=a<=330,v=this.badge,y=this.marker,b=this.anchor,x=this.time-this.lastDraw,S=this.lastDraw>=0&&b.w===i&&b.h===a&&y.edge===g&&b.spot===h;this.lastDraw=this.time;let C=h?.x??c.x,w=h?.y??d.y,T=0;if(g){let t=G(e.camYaw-Math.atan2(r.x-l.x,r.z-l.z)),n=c.behind?Math.sin(t):c.x-i/2,o=c.behind?-Math.cos(t):c.y-a/2,s=Math.min((i/2-54)/Math.max(.001,Math.abs(n)),(a/2-55)/Math.max(.001,Math.abs(o)));C=i/2+s*n,w=a/2+s*o,T=Math.atan2(n,-o)}let E=g?48:14;C=V(C,n.sl+E,i-n.sr-E);let D=_?17:23,O=_?46:56,k=n.st+(C<n.sl+191||C>i-n.sr-112?88:70),A=C<n.sl+178||C>i-n.sr-178,ee=k+(g?14:D),te=a-n.sb-(A?Math.min(174,a*.55):g?55:O+8),ne=h?h.y-25:g?1/0:d.y,re=V(g?w:ne-O-10,ee,te),ie=V(Math.abs(p.y-f.y)*.48,26,i*.55),j=!f.behind&&!p.behind&&Math.abs(C-(p.x+f.x)*.5)<ie+28&&(p.y>re-this.lift-D-8||g&&this.distance<1.5),ae=j?Math.min(ne,f.y):ne,M=g?34:O,oe=Math.max(0,re-Math.max(ee,ae-M-5));if((!S||g)&&(this.lift=oe),oe>0!==this.raised&&(this.raised=oe>0,this.liftTime=.24),this.lift+=(oe-this.lift)*(this.liftTime>x?x/this.liftTime:1),this.liftTime=Math.max(0,this.liftTime-x),(w=Math.max(ee,re-this.lift))+M+2>ae&&(w=Math.max(k+(g?14:7),Math.min(w,ae-(g?16:10)))),S&&y.y+9<=ae&&Math.abs(C-y.x)<11&&Math.abs(w-y.y)<11&&l.x===b.px&&l.z===b.pz&&r.x===b.x&&r.z===b.z&&!e.looking&&Math.abs(G(e.camYaw-b.yaw))<=x*.01){let e=C-y.x,t=w-y.y,n=Math.hypot(e,t),r=n<1?0:Math.min(1,3.95*x/n);C=y.x+r*e,w=y.y+r*t}g&&j&&f.y<k+30&&(C=V(f.x+(C<f.x?-1:1)*(ie+32),n.sl+48,i-n.sr-48),w=k+15);let N=C<n.sl+28||C>i-n.sr-28||w+M+(S&&v.classList.contains(`tiny`)?5:2)>ae||w<ee;b.yaw=e.camYaw,b.px=l.x,b.pz=l.z,b.x=r.x,b.z=r.z,b.w=i,b.h=a,b.spot=h,(C!==y.x||w!==y.y)&&(v.style.transform=`translate(`+C+`px,`+w+`px)`),y.x=C,y.y=w,y.edge=g;let se=`mk`+(g?` edge`:``)+(N?` tiny`:``);v.className!==se&&(v.className=se),v.style.opacity!==`1`&&(v.style.opacity=`1`),g?this.pointer.style.transform=`rotate(`+T+`rad)`:this.pointer.style.transform&&(this.pointer.style.transform=``);let ce=this.role===`goal`&&(this.key===`hare`||this.key===`elk`||this.key===`musk`)?`prey`:this.role;v.dataset.role!==ce&&(v.dataset.role=ce),v.dataset.icon!==this.mark&&(v.dataset.icon=this.mark,v.querySelector(`b`).innerHTML=Z[this.mark]);let P=Math.round(this.distance)+` m`;if(this.text.textContent!==P&&(this.text.textContent=P,v.style.setProperty(`--k`,m.toFixed(2))),S&&this.time<this.drawing)return;this.drawing=this.time+.045;let le=this.screen,ue=e.player.pos,de=0;if(e.bear||e.rivals.length||this.key===`sow`||this.key===`raven`||this.key===`hare`)for(let n of e.all()){let o=n.kind===`bear`&&n.a.visible?`bear`:n.kind===`wolf`&&e.rivals.some(e=>e===n&&!e.leave)?`rival`:``;if(!o&&!(this.key===`hare`&&n.kind===`hare`&&t.prey().includes(n))||n.pos===r||!e.proj(n.pos.x,n.pos.y+1.15,n.pos.z,le).on||Math.hypot(le.x-C,le.y-w)<65||le.x<145||le.x>i-145||le.y<80||le.y>a-60)continue;if(!this.alternatives[de]){let e=document.createElement(`i`);e.className=`otherPrey`,this.hud.querySelector(`.hud`).append(e),this.alternatives.push(e)}let s=this.alternatives[de++];if(s.dataset.role!==o&&(s.dataset.role=o),s.style.opacity=`1`,s.style.transform=`translate(`+Math.round(le.x)+`px,`+Math.round(le.y)+`px)`,de===3)break}for(let e=de;e<this.alternatives.length;e++)this.alternatives[e].style.opacity=`0`;let fe=0,pe=this.time*(e.coax?66:38)%16,me=0,he=0,ge=!1,_e=ue;for(let t of this.route.points){let n=h?1:Math.min(30,Math.max(1,Math.ceil(F(_e,t)/2)));for(let r=+!!ge;r<=n;r++){let s=r/n,c=_e.x+(t.x-_e.x)*s,l=_e.z+(t.z-_e.z)*s,u=r===0&&_e===ue?ue.y:e.env.ground(c,l);if(e.proj(c,o?u+.08+(o+.57-u)*s:u+.08,l,le),!h&&(le.behind||!Number.isFinite(le.x+le.y)))continue;let d=h?r?h.x:i/2:V(le.x,-i,i*2),f=h?r?h.y:a*.8:V(le.y,-a,a*2);if(ge){let e=d-me,t=f-he,n=Math.hypot(e,t);for(!fe&&n>0&&n<pe&&(pe=n/2);pe<n&&fe<this.dots.length;pe+=16){let r=pe/n,o=Math.round(me+e*r),s=Math.round(he+t*r);if(o<0||o>i||s<0||s>a)continue;let c=this.dots[fe++];c.style.transform=`translate(`+o+`px,`+s+`px)`,c.style.opacity!==`1`&&(c.style.opacity=`1`)}pe-=n}me=d,he=f,ge=!0}_e=t}if(!fe&&this.route.direct&&c.on&&f.on&&this.distance>2)for(let e=1;e<=3;e++){let t=this.dots[fe++],n=e/4;t.style.transform=`translate(`+Math.round(f.x+(c.x-f.x)*n)+`px,`+Math.round(f.y+(c.y-f.y)*n)+`px)`,t.style.opacity=`1`}for(let e=fe;e<this.dotCount;e++)this.dots[e].style.opacity=`0`;this.dotCount=fe,this.hud.classList.toggle(`lost`,e.coax>0),this.circle.style.opacity=c.on&&!h&&this.route.direct?`1`:`0`,c.on&&!h&&(this.circle.style.transform=`translate(`+Math.round(me)+`px,`+Math.round(he)+`px) scale(`+(.5+m*1.2)+`)`)}},p2=class{g;idle=0;t={};look0=0;step=``;last=``;grabs=0;miss=0;off=0;key=``;shown=``;due={};passed=new Set;lent=0;aided=new Set;constructor(e){this.g=e}pass(e){this.passed.add(e)}takeOver(){this.lent=0}tap(e){if(this.lent>0)return;let t=this.g.hud.asks||this.last,n=t!==e;this.miss=n?Math.min(4,this.miss+1):0,n&&t&&(this.wait(3),this.miss>2.5&&(this.g.hud.rehand(),this.miss=0,this.idle=6))}fresh(e){return!X.hands[e]}owes(e){return this.g.guide&&/^(look|soft|dash|stop)$/.test(e)||this.g.guide&&/^(stalk|flank|drive)$/.test(e)&&!this.g.herd?!1:!X.hands[e]&&!this.passed.has(e)}did(e,t=!1){!t&&(this.lent>0||this.g.guiding&&/^(move|shield|dash|soft)$/.test(e))||(this.fresh(e)&&this.g.guide?.celebrate(),X.hands[e]=(X.hands[e]||0)+1,this.due[e]=0,e!==`stop`&&(this.idle=0))}keep(e){this.due=e.due,this.passed=e.passed}lend(e=1.2){this.lent=e}get lending(){return this.lent>0}wait(e,t=this.key){if(this.g.guide){if(!t||!this.owes(t))return;this.g.guide.canHelp(t,this.g.guide.idle)&&this.pass(t);return}if(!t||!this.owes(t))return;let n=this.due[t]||0,r=this.due[t]=n+e;(n<20&&r>=20||n<45&&r>=45)&&(this.idle=Math.max(this.idle,6),this.g.hud.rehand(),this.g.sound.play(`chime`,.16,1.5)),r>=75&&this.passed.add(t)}hold(e,t,n,r){if(t&&this.lent>0&&this.aided.add(e),this.aided.has(e)){t||this.aided.delete(e),this.t[e]=0;return}let i=this.t[e]||0,a=t?i+n:Math.max(0,Math.min(i,r)-n*.5);t&&a>=r&&i<r&&this.did(e),this.t[e]=a}tick(e,t=this.g.mission.lead()){let n=this.g,r=n.input,i=n.mission,a=n.hud,o=n.player,s=!n.inCine&&o.stun<=0&&!o.airborne;this.lent=Math.max(0,this.lent-e);let c=!!t&&Math.hypot(t.x-o.pos.x,t.z-o.pos.z)>(i.approach?1:3),l=t?G(Math.atan2(t.x-o.pos.x,t.z-o.pos.z)-n.camYaw):0,u=!c||r.my*Math.cos(l)-r.mx*Math.sin(l)>.5;if(n.guide)return this.hold(`move`,s&&!n.guiding&&o.speed>.25&&(n.guide.walk||r.mag>.15&&u),e,.3),this.hold(`scent`,s&&r.manualScent&&n.scentT>0&&!(i.T&&lo(i.T)),e,.35),this.hold(`soft`,s&&r.mag>.1&&r.mag<.55&&u&&!n.guiding,e,.6),this.hold(`dash`,s&&r.mag>1.18&&u&&o.speed>6&&!n.guiding,e,.4),this.shown;if(this.hold(`move`,s&&r.mag>.3&&u,e,.5),this.hold(`dash`,s&&r.mag>1.18&&u&&o.speed>6,e,.4),this.hold(`soft`,s&&r.mag>.1&&r.mag<.55&&u,e,1),this.hold(`stalk`,s&&n.stalk&&o.rig.want.crouch>.5,e,.3),this.hold(`scent`,s&&n.scentT>0&&!(i.T&&lo(i.T)),e,.4),n.looked-this.look0>=(a.lookDistance??90)&&(this.look0=n.looked,this.did(`look`)),this.idle=r.mag>.1||r.scent||n.looking?0:r.cmding?this.idle:this.idle+e,this.miss=Math.max(0,this.miss-e*.2),i.step!==this.step&&(this.miss=this.off=0,this.step=i.step,this.last=``,this.idle=Math.min(this.idle,3)),n.inCine)return a.live?`move`:``;let d=r.mag>.3&&!u&&!n.bear&&!n.rivals.length;this.off=d?this.off+e:r.mag>.1&&u?0:Math.max(0,this.off-e),this.off>=5&&this.off-e<5&&a.rehand();let f=this.off>4&&n.coax>=1,p=this.idle>5||this.miss>2.5||n.coax>=2,m=a.asks,h=this.fresh(`move`);if(m&&(this.last=m),n.duel)return m;let g=m||(c&&h?`move`:``);return g!==`move`||h||p||a.now||(g=``),!g&&f&&!i.rest&&(g=`move`),!g&&p&&!a.hushed&&!i.rest&&i.pounceHint()!==!1&&(g=i.ready()||i.prey().some(e=>Math.hypot(e.pos.x-o.pos.x,e.pos.z-o.pos.z)<5.4&&n.facing(e.pos,1.15))?`pounce`:c?this.last===`soft`||this.last===`dash`?this.last:`move`:(this.last===`stalk`&&n.stalk?``:this.last)||i.keys()[0]||``),!this.owes(g)&&(g===`move`?r.mag>.1&&(u||!h&&!a.now&&!f):g===`dash`?r.mag>1.18&&u:g===`soft`?r.mag>.1&&r.mag<.55&&u:g===`look`?n.looking:g===`scent`?n.scentT>0&&!a.now:g===`howl`&&o.howlT>0)?this.shown=``:((g===`move`||g===`soft`||g===`dash`)&&a.aim(l),r.grabs!==this.grabs&&/^(move|soft|dash|stop|left|right)$/.test(g)&&(this.grabs=r.grabs,a.rehand()),this.shown=g)}},m2=(e,t=!1)=>[`move`,...e.includes(`stalk`)?[`soft`]:[],`dash`,`look`,`pounce`,...e.includes(`scent`)?[`scent`]:[],...e.includes(`stalk`)?[`stalk`]:[],...e.includes(`howl`)?[`howl`]:[],...e.includes(`cmd`)?[`flank`,`drive`,`ambush`,`follow`]:[],...t?[`left`]:[]],h2=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener(`message`,this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:t,msg:n,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(n,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let r=this._getIdleWorker();r===-1?this.queue.push({resolve:n,msg:e,transfer:t}):(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=n,this.workers[r].postMessage(e,t))})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},g2=0x3b9b9cf1,_2=0x3b9b9cf4,e4=0x3b9b9cf5,t4=0x3b9bcbd4,n4=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var r4=[171,75,84,88,32,50,48,187,13,10,26,10];function i4(e){return new TextDecoder().decode(e)}var a4,o4,s4,c4={env:{emscripten_notify_memory_growth:function(e){s4=new Uint8Array(o4.exports.memory.buffer)}}},l4=class{init(){return a4||=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+u4).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,c4)).then(this._init):WebAssembly.instantiate(Buffer.from(u4,`base64`),c4).then(this._init)}_init(e){o4=e.instance,c4.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!o4)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=o4.exports.malloc(n);s4.set(e,r),t||=Number(o4.exports.ZSTD_findDecompressedSize(r,n));let i=o4.exports.malloc(t),a=o4.exports.ZSTD_decompress(i,t,r,n),o=s4.slice(i,i+a);return o4.exports.free(r),o4.exports.free(i),o}},u4=`AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ`,d4=`display-p3`,f4=`display-p3-linear`;({...ae.spaces[w]});var p4=new URL(new URL(`basis_transcoder-VXdx5NbI.wasm`,import.meta.url).href,``+import.meta.url).toString(),m4=new URL(new URL(`basis_transcoder-o4Hde_L7.js`,import.meta.url).href,``+import.meta.url).toString(),h4=new WeakMap,g4=0,_4,e3=class e extends z{constructor(e){super(e),this.transcoderPath=``,this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new h2,this.workerSourceURL=``,this.workerConfig=null,typeof MSC_TRANSCODER<`u`&&console.warn(`THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`)}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn(`KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature(`texture-compression-astc`),astcHDRSupported:!1,etc1Supported:e.hasFeature(`texture-compression-etc1`),etc2Supported:e.hasFeature(`texture-compression-etc2`),dxtSupported:e.hasFeature(`texture-compression-s3tc`),bptcSupported:e.hasFeature(`texture-compression-bc`),pvrtcSupported:e.hasFeature(`texture-compression-pvrtc`)}:(this.workerConfig={astcSupported:e.extensions.has(`WEBGL_compressed_texture_astc`),astcHDRSupported:e.extensions.has(`WEBGL_compressed_texture_astc`)&&e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),etc1Supported:e.extensions.has(`WEBGL_compressed_texture_etc1`),etc2Supported:e.extensions.has(`WEBGL_compressed_texture_etc`),dxtSupported:e.extensions.has(`WEBGL_compressed_texture_s3tc`),bptcSupported:e.extensions.has(`EXT_texture_compression_bptc`),pvrtcSupported:e.extensions.has(`WEBGL_compressed_texture_pvrtc`)||e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`)},typeof navigator<`u`&&navigator.platform!==void 0&&navigator.userAgent!==void 0&&navigator.platform.indexOf(`Linux`)>=0&&navigator.userAgent.indexOf(`Android`)<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new ao(this.manager);t.setWithCredentials(this.withCredentials);let n=new ao(this.manager),r,i;n.setWithCredentials(this.withCredentials),n.setResponseType(`arraybuffer`),this.transcoderPath===``?(r=t.loadAsync(m4),i=n.loadAsync(p4)):(t.setPath(this.transcoderPath),r=t.loadAsync(`basis_transcoder.js`),n.setPath(this.transcoderPath),i=n.loadAsync(`basis_transcoder.wasm`)),this.transcoderPending=Promise.all([r,i]).then(([t,n])=>{let r=e.BasisWorker.toString(),i=[`/* constants */`,`let _EngineFormat = `+JSON.stringify(e.EngineFormat),`let _EngineType = `+JSON.stringify(e.EngineType),`let _TranscoderFormat = `+JSON.stringify(e.TranscoderFormat),`let _BasisFormat = `+JSON.stringify(e.BasisFormat),`/* basis_transcoder.js */`,t,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{let e=new Worker(this.workerSourceURL),t=this.transcoderBinary.slice(0);return e.postMessage({type:`init`,config:this.workerConfig,transcoderBinary:t},[t]),e})}),g4>0&&console.warn(`THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`),g4++}return this.transcoderPending}load(e,t,n,r){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new ao(this.manager);i.setPath(this.path),i.setCrossOrigin(this.crossOrigin),i.setWithCredentials(this.withCredentials),i.setRequestHeader(this.requestHeader),i.setResponseType(`arraybuffer`),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(h4.has(e))return h4.get(e).promise.then(t).catch(n);this._createTexture(e).then(e=>t?t(e):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:r,data:{faces:i,width:a,height:o,format:s,type:c,dfdFlags:l}}=e,u;if(n===`error`)return Promise.reject(r);if(t.faceCount===6)u=new R(i,s,c);else{let e=i[0].mipmaps;u=t.layerCount>1?new me(e,a,o,t.layerCount,s,c):new cc(e,a,o,s,c)}return u.minFilter=i[0].mipmaps.length===1?or:ps,u.magFilter=or,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=o3(t),u.premultiplyAlpha=!!(l&1),u}async _createTexture(e,t={}){let n=function(e){let t=new Uint8Array(e.buffer,e.byteOffset,r4.length);if(t[0]!==r4[0]||t[1]!==r4[1]||t[2]!==r4[2]||t[3]!==r4[3]||t[4]!==r4[4]||t[5]!==r4[5]||t[6]!==r4[6]||t[7]!==r4[7]||t[8]!==r4[8]||t[9]!==r4[9]||t[10]!==r4[10]||t[11]!==r4[11])throw Error(`Missing KTX 2.0 identifier.`);let n={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},r=17*Uint32Array.BYTES_PER_ELEMENT,i=new n4(e,r4.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=3*Math.max(n.levelCount,1)*8,f=new n4(e,r4.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new n4(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&t.channelType?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new n4(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=i4(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=i4(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}b._skip(e%4?4-e%4:0)}if(u<=0)return n;let x=new n4(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,ee=A+T,te=ee+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+ee,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+te,D)},n}(new Uint8Array(e)),r=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return a3(n);let i=t,a=this.init().then(()=>this.workerPool.postMessage({type:`transcode`,buffer:e,taskConfig:i},[e])).then(e=>this._createTextureFrom(e.data,n));return h4.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),g4--}};e3.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},e3.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},e3.EngineFormat={RGBAFormat:mo,RGBA_ASTC_4x4_Format:ss,RGB_BPTC_UNSIGNED_Format:ms,RGBA_BPTC_Format:lr,RGBA_ETC2_EAC_Format:ds,RGBA_PVRTC_4BPPV1_Format:di,RGBA_S3TC_DXT5_Format:na,RGB_ETC1_Format:ic,RGB_ETC2_Format:mr,RGB_PVRTC_4BPPV1_Format:B,RGBA_S3TC_DXT1_Format:uo},e3.EngineType={UnsignedByteType:q,HalfFloatType:_r,FloatType:oa},e3.BasisWorker=function(){let e,t,n,r=_EngineFormat,i=_EngineType,a=_TranscoderFormat,o=_BasisFormat;self.addEventListener(`message`,function(n){let r=n.data;switch(r.type){case`init`:e=r.config,s(r.transcoderBinary);break;case`transcode`:t.then(()=>{try{let{faces:e,buffers:t,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}=c(r.buffer);self.postMessage({type:`transcode`,id:r.id,data:{faces:e,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}},t)}catch(e){console.error(e),self.postMessage({type:`error`,id:r.id,error:e.message})}})}});function s(e){t=new Promise(t=>{n={wasmBinary:e,onRuntimeInitialized:t},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`)})}function c(t){let r=new n.KTX2File(new Uint8Array(t)),a;function s(){r.close(),r.delete()}if(!r.isValid())throw s(),Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`);if(r.isUASTC())a=o.UASTC;else if(r.isETC1S())a=o.ETC1S;else if(r.isHDR())a=o.UASTC_HDR;else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);let c=r.getWidth(),l=r.getHeight(),p=r.getLayers()||1,m=r.getLevels(),h=r.getFaces(),g=r.getHasAlpha(),_=r.getDFDFlags(),{transcoderFormat:v,engineFormat:y,engineType:b}=function(t,n,r,i){let a=u[t];for(let o=0;o<a.length;o++){let s=a[o];if((!s.if||e[s.if])&&s.basisFormat.includes(t)&&!(i&&s.transcoderFormat.length<2)&&(!s.needsPowerOfTwo||d(n)&&d(r)))return{transcoderFormat:s.transcoderFormat[+!!i],engineFormat:s.engineFormat[+!!i],engineType:s.engineType[0]}}throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`)}(a,c,l,g);if(!c||!l||!m)throw s(),Error(`THREE.KTX2Loader:	Invalid texture`);if(!r.startTranscoding())throw s(),Error(`THREE.KTX2Loader: .startTranscoding failed`);let x=[],S=[];for(let e=0;e<h;e++){let t=[];for(let n=0;n<m;n++){let a=[],o,c;for(let t=0;t<p;t++){let l=r.getImageLevelInfo(n,t,e);e===0&&n===0&&t===0&&(l.origWidth%4!=0||l.origHeight%4!=0)&&console.warn(`THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`),m>1?(o=l.origWidth,c=l.origHeight):(o=l.width,c=l.height);let u=new Uint8Array(r.getImageTranscodedSizeInBytes(n,t,0,v)),d=r.transcodeImage(u,n,t,e,v,0,-1,-1);if(b===i.HalfFloatType&&(u=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!d)throw s(),Error(`THREE.KTX2Loader: .transcodeImage failed.`);a.push(u)}let l=f(a);t.push({data:l,width:o,height:c}),S.push(l.buffer)}x.push({mipmaps:t,width:c,height:l,format:y,type:b})}return s(),{faces:x,buffers:S,width:c,height:l,hasAlpha:g,dfdFlags:_,format:y,type:b}}let l=[{if:`astcSupported`,basisFormat:[o.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[r.RGBA_ASTC_4x4_Format,r.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:`bptcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[r.RGBA_BPTC_Format,r.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:`dxtSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[r.RGBA_S3TC_DXT1_Format,r.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:`etc2Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[r.RGB_ETC2_Format,r.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:`etc1Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1],engineFormat:[r.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:`pvrtcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[r.RGB_PVRTC_4BPPV1_Format,r.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:`bptcSupported`,basisFormat:[o.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[r.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[r.RGBAFormat,r.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[r.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:l.filter(e=>e.basisFormat.includes(o.ETC1S)).sort((e,t)=>e.priorityETC1S-t.priorityETC1S),[o.UASTC]:l.filter(e=>e.basisFormat.includes(o.UASTC)).sort((e,t)=>e.priorityUASTC-t.priorityUASTC),[o.UASTC_HDR]:l.filter(e=>e.basisFormat.includes(o.UASTC_HDR)).sort((e,t)=>e.priorityHDR-t.priorityHDR)};function d(e){return e<=2||!(e&e-1)&&e!==0}function f(e){if(e.length===1)return e[0];let t=0;for(let n=0;n<e.length;n++){let r=e[n];t+=r.byteLength}let n=new Uint8Array(t),r=0;for(let t=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.byteLength}return n}};var t3=new Set([mo,gr,_s,g]),n3=new Set([91]),r3={109:mo,103:_s,100:g,97:mo,83:_s,76:g,91:mo,43:mo,37:mo,22:_s,16:_s,15:g,9:g,123:gr,122:gr,152:ds,148:mr,153:sn,154:la,155:t,156:ct,1000066e3:ss,158:ss,157:ss,[t4]:ur,166:ur,165:ur,134:uo,133:uo,132:e,131:e,138:na,137:na,140:rt,139:dn,142:_e,141:nn,146:lr,145:lr,[e4]:di,[g2]:di,[_2]:ii,1000054e3:ii},i3={109:oa,103:oa,100:oa,97:_r,83:_r,76:_r,91:so,43:q,37:q,22:q,16:q,15:q,9:q,123:hn,122:r,152:q,148:q,153:q,154:q,155:q,156:q,1000066e3:_r,158:q,157:q,[t4]:_r,166:q,165:q,134:q,133:q,132:q,131:q,138:q,137:q,140:q,139:q,142:q,141:q,146:q,145:q,[e4]:q,[g2]:q,[_2]:q,1000054e3:q};async function a3(e){let{vkFormat:t}=e,n;if(r3[t]===void 0)throw Error(`THREE.KTX2Loader: Unsupported vkFormat: `+t);i3[t]===void 0&&console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: `+t),e.supercompressionScheme===2&&(_4||=new Promise(async e=>{let t=new l4;await t.init(),e(t)}),n=await _4);let r=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),o=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,c=e.levels[i],l,u;if(e.supercompressionScheme===0)l=c.levelData;else if(e.supercompressionScheme===2)l=n.decode(c.levelData,c.uncompressedByteLength);else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);u=i3[t]===1015?new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):i3[t]===1016||i3[t]===1012?new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):i3[t]===35902||i3[t]===35899?new Uint32Array(l.buffer,l.byteOffset,l.byteLength/Uint32Array.BYTES_PER_ELEMENT):l,r.push({data:u,width:a,height:o,depth:s})}let i=e.levelCount===0||r.length>1,a;if(t3.has(r3[t]))a=e.pixelDepth===0?new ho(r[0].data,e.pixelWidth,e.pixelHeight):new k(r[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),a.minFilter=i?st:ge,a.magFilter=ge,a.generateMipmaps=e.levelCount===0,a.normalized=n3.has(t);else{if(e.pixelDepth>0)throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);a=new cc(r,e.pixelWidth,e.pixelHeight),a.minFilter=i?ps:or,a.magFilter=or}return a.mipmaps=r,a.type=i3[t],a.format=r3[t],a.colorSpace=o3(e),a.needsUpdate=!0,Promise.resolve(a)}function o3(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?w:pr:t.colorPrimaries===10?t.transferFunction===2?d4:f4:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),``)}var s3=class{scene;forest;litter=new y(new et,hr(new i({vertexColors:!0,side:2}),{key:`litter`,frag:{map_fragment:`diffuseColor.rgb *= .74+.56*texture2D(uNoise,vWP.xz*1.7).r;`}}));stone;constructor(e,t){this.scene=e,this.forest=t,this.litter.receiveShadow=!0,this.litter.visible=!1,e.add(this.litter)}clear(){W.uSite.value.set(0,0,0,0),this.litter.visible&&(this.litter.geometry.dispose(),this.litter.geometry=new et,this.litter.visible=!1),this.stone?.removeFromParent(),this.stone?.dispose(),this.stone=void 0}place(e,t,n,r=61){this.clear();let i=e===`den`,a=e===`drift`,o=Math.sin(n),s=Math.cos(n);W.uSite.value.set(i?1:a?3:2,o,s,0);let c=fr(732),l=new C,u=[],d=[],f=this.stone=this.forest.outcrops(48,1,!i);f.count=0;let p=(e,t,n,r,i,a,o)=>{l.position.set(e,U(e,t)+n,t),l.rotation.set(.13*c(),o,(c()-.5)*.34),l.scale.set(r,i,a),l.updateMatrix(),f.setMatrixAt(f.count++,l.matrix)},m=(e,t,n,r,i,a,o,s,c)=>{let l=Math.cos(r),f=Math.sin(r),p=e+i*l,m=t+i*f;u.push(e-f*o,n,t+l*o,e+f*o,n,t-l*o,p,U(p,m)+a,m);for(let e of[.43,.68,1.22])d.push(e*s,e*s*c,e*s*.37)};if(i){let e=(e,r,i,a,c,l,u)=>p(t.x+s*e-o*r,t.z-o*e-s*r,i,a,c,l,n+u);e(-.7,8,.72,3.4,2.35,1.6,.12);for(let t of[-1,1]){e(-.7+t*2.68,5.55,.66,1.44,2.43,2.14,t*.26),e(-.7+t*3.85,5.82,.32,1.84,1.85,1.63,-t*.37),e(-.7+t*2.14,5.19,1.54,1.2,1.26,1.52,t*.42);for(let n=0;n<7;n++){let n=.13+c()**2*.74;e(-.7+t*(1.7+c()*2.85),3.55+c()*1.3,-n*.1,n,n*1.12,n*.85,c()*6)}}e(-.72,5.45,2.09,2.62,.93,1.84,.08),e(-1.18,6.35,2.54,2.18,.74,1.62,-.16);for(let e=0;e<1500;e++){let e=c()*6.28,r=.95*Math.sqrt(c()),i=r*Math.cos(e)*1.64-.36,a=r*Math.sin(e)*1.11+.42,l=t.x+s*i-o*a,u=t.z-o*i-s*a;m(l,u,U(l,u)+.028,e-n+1.25+c()*.7,.18+c()*.55,.045+r*r*c()*.15,.009+c()*.023,.24+c()*.48,.64)}}else for(let e=0;e<88;e++){let n=(e%2?1:-1)*(1.8+c()**2*(a?21:12)),i=-4+c()*(a?r:46),l=t.x+s*n+o*i,u=t.z-o*n+s*i;if(dr(l,u)<1)continue;let d=.16+c()**2*(a?.57:.23);a&&e%3==0&&p(l,u,-d*.17,d*1.42,d,d*.92,c()*6);for(let e=0;e<16;e++){let e=l+c()*.48,t=u+c()*.48,n=d*(.4+.62*c()),r=c()*6.28;if(m(e,t,U(e,t)-.05,r,n*.76,n,a?.022:.014,a?.13:.48+c()*.25,.71),a)m(e+n*.33*Math.cos(r),t+n*.33*Math.sin(r),U(e,t)+n*.39,r+1,n*.43,n*.77,.013,.21,.73);else{let n=e+c()*2-1,i=t+c()*2-1;m(n,i,U(n,i)+.026,r,.09+c()*.13,.035,.055,.26+c()*.31,.39+c()*.21)}}}f.count&&(f.castShadow=f.receiveShadow=!0,this.scene.add(f));let h=this.litter.geometry;h.setAttribute(`position`,new J(u,3)),h.setAttribute(`color`,new J(d,3)),h.computeVertexNormals(),this.litter.visible=!0}},c3={morning:{sun:[118,13],sunCol:[1,.8,.58],sunI:3.6,zen:[.13,.26,.52],hor:[.6,.68,.8],glow:[.98,.8,.64],envI:.85,fog:.0026,fogH:.05,storm:0,aurora:0,stars:0,cloud:.34,moon:0,exp:.96,snowCol:[.83,.87,.96]},noon:{sun:[168,21],sunCol:[1,.87,.69],sunI:3.8,zen:[.14,.3,.6],hor:[.62,.71,.84],glow:[.95,.86,.74],envI:.85,fog:.0024,fogH:.05,storm:0,aurora:0,stars:0,cloud:.3,moon:0,exp:.92,snowCol:[.84,.88,.96]},dusk:{sun:[236,5.5],sunCol:[1,.52,.27],sunI:3,zen:[.085,.125,.3],hor:[.36,.36,.53],glow:[1.15,.52,.27],envI:.85,fog:.0034,fogH:.06,storm:0,aurora:.12,stars:.25,cloud:.5,moon:0,exp:1.1,snowCol:[.62,.65,.85]},night:{sun:[205,34],sunCol:[.55,.7,1],sunI:1,zen:[.01,.02,.055],hor:[.045,.075,.14],glow:[.06,.1,.17],envI:.42,fog:.003,fogH:.06,storm:0,aurora:1,stars:1,cloud:.12,moon:1,exp:1.85,snowCol:[.1,.17,.27]},fog:{sun:[140,16],sunCol:[1,.9,.78],sunI:1.15,zen:[.42,.48,.57],hor:[.66,.7,.76],glow:[.86,.8,.74],envI:1,fog:.014,fogH:.012,storm:0,aurora:0,stars:0,cloud:.95,moon:0,exp:.9,snowCol:[.74,.79,.88]},storm:{sun:[215,30],sunCol:[.75,.82,1],sunI:.75,zen:[.13,.165,.235],hor:[.35,.41,.5],glow:[.42,.46,.52],envI:1,fog:.024,fogH:.02,storm:1,aurora:0,stars:0,cloud:1,moon:0,exp:1.08,snowCol:[.52,.6,.72]},spring:{sun:[138,33],sunCol:[1,.92,.76],sunI:3.9,zen:[.13,.32,.66],hor:[.6,.74,.88],glow:[.98,.92,.8],envI:.85,fog:.0021,fogH:.05,storm:0,aurora:0,stars:0,cloud:.42,moon:0,exp:.98,snowCol:[.42,.46,.36]},eve:{sun:[242,9],sunCol:[1,.66,.36],sunI:3.5,zen:[.11,.18,.42],hor:[.52,.5,.58],glow:[1.18,.7,.38],envI:.85,fog:.003,fogH:.06,storm:0,aurora:0,stars:.05,cloud:.46,moon:0,exp:1.02,snowCol:[.42,.38,.32]},dawn:{sun:[96,7],sunCol:[1,.66,.44],sunI:3.3,zen:[.12,.2,.42],hor:[.52,.55,.7],glow:[1.15,.7,.46],envI:.85,fog:.0042,fogH:.07,storm:0,aurora:0,stars:.05,cloud:.45,moon:0,exp:.98,snowCol:[.74,.76,.9]}},l3=(e,t,n)=>{let r={};for(let i in e){let a=e[i],o=t[i];r[i]=Array.isArray(a)?a.map((e,t)=>e+(o[t]-e)*n):a+(o-a)*n}return r},u3=Array.from({length:320},(e,t)=>{let n=1-(t+.5)/160,r=Math.sqrt(1-n*n),i=t*2.399963;return[Math.cos(i)*r,n,Math.sin(i)*r]}),d3=2/3*.488603,f3=.25,p3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function m3(e){let t=new Float32Array(27),n=W.uNoise.value.image.data,r=(e,t,r)=>n[((t*256&255)*256+(e*256&255))*4+r]/255,i=e.sun[0]*Math.PI/180,a=e.sun[1]*Math.PI/180,o=Math.sin(i)*Math.cos(a),s=Math.sin(a),c=-Math.cos(i)*Math.cos(a),l=_(o,c),u=(1-e.moon)*(1-e.storm),d=[0,0,0],f=(e,n,r,i)=>{for(let a=0;a<3;a++){let o=d[a]*i,s=o*.315392*(3*r*r-1)*f3*.315392;t[a]+=o*.282095*.282095-s,t[3+a]+=o*.488603*n*d3,t[6+a]+=o*.488603*r*d3,t[9+a]+=o*.488603*e*d3;let c=f3*1.092548*1.092548*o;t[12+a]+=c*e*n,t[15+a]+=c*n*r,t[18+a]+=s*3,t[21+a]+=c*e*r,t[24+a]+=f3*.546274*.546274*o*(e*e-n*n)}};for(let[t,n,i]of u3){let a=_(t,i)||1,p=Math.min(1,Math.max(0,.5+.5*(t*o+i*c)/(a*l))),m=(p**5*.75+p**1.6*.25)*(1-e.storm),h=Math.max(n,0),g=Math.max(0,t*o+n*s+i*c),v=1-Math.exp(-h*4.2),y=Math.exp(-h*(16-11*e.storm)),b=0,x=0,S=0;if(n>0&&e.cloud>.01){let a=t/(n+.09),o=i/(n+.09),s=r(a*.085+5,o*.085+5,0)*.62+r(a*.31+9,o*.24+9,1)*.28+.05;b=p3(1.02-e.cloud*.78,1.28-e.cloud*.62,s+.22)*p3(0,.14,n)*(.88+.09*e.storm),x=.5}n>.03&&e.aurora>.01&&(S=.2*e.aurora*p3(.03,.28,n));for(let t=0;t<3;t++){let r=e.hor[t]+(e.glow[t]-e.hor[t])*m,i=r+(e.zen[t]-r)*v+e.glow[t]*g**6*.22*u;if(i+=[.3,1,.52][t]*S,b){let n=(e.zen[t]+(e.hor[t]-e.zen[t])*.62)*.92,r=(e.hor[t]+(e.glow[t]-e.hor[t])*(.4+.6*g*g))*1.25;i+=(n+(r-n)*x+e.sunCol[t]*g**10*.35*u*(1-b*.6)-i)*b}i+=(r-i)*y,n<0&&(i=r+(e.snowCol[t]-r)*p3(0,-.18,n)),d[t]=i}f(t,n,i,.03926990625)}for(let t=0;t<3;t++)d[t]=e.sunCol[t]*u*.048;f(o,s,c,1);for(let n=0;n<27;n++)t[n]*=e.envI;return t}var h3=`
varying vec3 vDir;uniform float uAurora,uStars,uCloud,uMoon;
${ra}
#include <common>

float curtain(vec2 p,float L){
float a=textureLod(uNoise,vec2(p.x*.052+uTime*.0022,p.y*.012),max(L - 4.27,0.)).r;
float r=1. - abs(a*2. - 1.);if(r < .52)return 0.;float s=textureLod(uNoise,vec2(p.x*.9+uTime*.010,p.y*.06),max(L - .15,0.)).g;
return pow(r,9.)*(.55+.75*s);
}
void main(){
vec3 rd=normalize(vDir);vec3 col;float up=max(rd.y,0.);vec2 bp=rd.xz/(up+.10);vec2 bx=dFdx(bp),by=dFdy(bp);
vec3 hz=hazeCol(rd);
col=mix(hz,uZen,1. - exp(-up*4.2));
float sd=max(dot(rd,uSunDir),0.);
float day=1. - uMoon;
col+=uGlow*pow(sd,6.)*.22*day*(1. - uFog.z)+uSunCol*(pow(sd,90.)*.45+pow(sd,900.)*2.5)*day*(1. - uFog.z);

if(uStars > .01 && rd.y > 0.){
vec3 q=rd*190.;vec3 id=floor(q);float h=fract(sin(dot(id,vec3(12.9898,78.233,37.719)))*43758.5453);
float st=step(.986,h)*(1. - smoothstep(.0,.49,length(fract(q)- .5)));float mag=fract(h*7919.);
col+=vec3(.85,.92,1.)*st*(.25+1.9*mag*mag)*uStars*smoothstep(.02,.18,rd.y)*(.75+.25*sin(uTime*(1.+mag*3.)+h*900.));
float mw=textureLod(uNoise,rd.xz/(rd.y+.35)*.22,0.).r;col+=vec3(.05,.065,.11)*smoothstep(.45,.95,mw)*uStars*.5;
}
if(uMoon > .01){
float m=acos(clamp(dot(rd,uSunDir),-1.,1.));float disc=1. - smoothstep(.0150,.0165,m);
vec3 t=normalize(cross(uSunDir,vec3(0,1,0))),b=cross(t,uSunDir);vec2 mp=vec2(dot(rd,t),dot(rd,b))/.0165;
float mar=textureLod(uNoise,mp*.16+.37,0.).r;col=mix(col,vec3(1.25,1.22,1.12)*(.62+.55*mar),disc*uMoon);
col+=vec3(.30,.42,.62)*(exp(-m*9.)*.16+exp(-m*55.)*.25)*uMoon;
}

if(uAurora > .01 && rd.y > .03){
vec3 au=vec3(0.);const float n=14.;float dj=ign(gl_FragCoord.xy),L=log2(max(length(bx),length(by))*256.*3.2+1e-5);
vec2 p0=rd.xz/(rd.y+.12)*2.1,sh=vec2(uTime*.0016,0.),w0=textureLod(uNoise,(p0+vec2(1.7,.4))*.055+sh,0.).rg,w1=textureLod(uNoise,(p0*1.575+vec2(1.7,.4))*.055+sh,0.).rg,w2=textureLod(uNoise,(p0*2.15+vec2(1.7,.4))*.055+sh,0.).rg;
for(float i=0.;i < n;i++){
float t=(i+dj)/n;vec2 w=t < .5 ? mix(w0,w1,t*2.): mix(w1,w2,t*2. - 1.),p=p0*(1.+t*1.15)+vec2(1.7,.4)+(w - .5)*5.5;
float c=curtain(p,L);if(c < .003)continue;vec3 k=mix(vec3(.10,1.,.46),vec3(.42,.22,.95),smoothstep(.25,.95,t));k=mix(k,vec3(.55,1.,.62),exp(-t*9.)*.6);
au+=k*c*exp(-t*2.1);
}
float reg=smoothstep(.25,.75,textureLod(uNoise,rd.xz/(rd.y+.3)*.10+uTime*.0007,0.).g+.18);
col+=au/n*3.1*uAurora*(.35+.65*reg)*smoothstep(.03,.21,rd.y);
}

if(uCloud > .01 && rd.y > .0){
vec2 p=rd.xz/(rd.y+.09);vec2 w=uWind.xz*uTime*.00035;
float a=textureGrad(uNoise,p*.085+w,bx*.085,by*.085).r*.62+textureGrad(uNoise,p*vec2(.31,.24)+w*2.1,bx*.3,by*.3).g*.28+textureGrad(uNoise,p*.95+w*3.,bx*.95,by*.95).r*.10;
float c=smoothstep(1.02 - uCloud*.78,1.28 - uCloud*.62,a+.22)*smoothstep(.0,.14,rd.y);
float a2=textureGrad(uNoise,(p+normalize(uSunDir.xz)*.22)*.085+w,bx*.085,by*.085).r;float lit=clamp((a - a2)*2.2+.55,0.,1.);
vec3 cc=mix(mix(uZen,uHor,.62)*.92,mix(uHor,uGlow,.4+.6*pow(sd,2.))*1.25,lit);cc+=uSunCol*pow(sd,10.)*.35*day*(1. - c*.6);
col=mix(col,cc,c*mix(.88,.97,uFog.z));
}
col=mix(col,hz,exp(-up*mix(16.,5.,uFog.z)));
if(rd.y < 0.)col=hz;
gl_FragColor=vec4(col,1.);
gl_FragColor.rgb+=(hash12(gl_FragCoord.xy+fract(uTime))- .5)*.004;
#include <tonemapping_fragment>
gl_FragColor.rgb=scentGrade(gl_FragColor.rgb);
#include <colorspace_fragment>
}`,g3=class{r;scene;mesh;sun=new ir(0xffffff,3);cur=c3.morning;from=this.cur;to=this.cur;t=1;dur=1;A=[];B=[];name=`morning`;constructor(e,t){this.r=e,this.scene=t,this.mesh=new y(new cn(1,32,20),new L({uniforms:{...W},side:1,depthWrite:!1,vertexShader:`varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:h3})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=50,t.add(this.mesh),t.add(this.sun,this.sun.target),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.apply(this.cur),this.A=this.B=m3(this.cur),this.shine(1)}setShadow(e,t){let n=this.sun.shadow;if(this.sun.castShadow=e>0,!e)return;if(n.mapSize.x!==e||!n.map){n.mapSize.set(e,e),n.map?.depthTexture?.dispose(),n.map?.dispose();let t=new cr(e,e,{format:g,generateMipmaps:!1}),r=new gn(e,e,so);r.format=se,r.compareFunction=515,r.minFilter=r.magFilter=or,t.depthTexture=r,n.map=t}let r=n.camera;r.left=r.bottom=-t,r.right=r.top=t,r.near=1,r.far=260,r.updateProjectionMatrix()}set(e,t=0){this.name=e,this.from=this.cur,this.to=c3[e],this.dur=Math.max(t,.001),this.t=0,this.A=this.now(),this.B=m3(this.to),t||(this.t=1,this.apply(this.to),this.shine(1))}now(){let e=W.uSH.value,t=new Float32Array(27);for(let n=0;n<9;n++)e[n].toArray(t,n*3);return t}shine(e){let{A:t,B:n}=this;W.uSH.value.forEach((r,i)=>r.set(t[i*3]+(n[i*3]-t[i*3])*e,t[i*3+1]+(n[i*3+1]-t[i*3+1])*e,t[i*3+2]+(n[i*3+2]-t[i*3+2])*e))}apply(e){this.cur=e;let t=e.sun[0]*Math.PI/180,n=e.sun[1]*Math.PI/180;W.uSunDir.value.set(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)),W.uSunCol.value.fromArray(e.sunCol),W.uZen.value.fromArray(e.zen),W.uHor.value.fromArray(e.hor),W.uGlow.value.fromArray(e.glow),W.uSnowCol.value.fromArray(e.snowCol),W.uFog.value.set(e.fog,e.fogH,e.storm,0),W.uAurora.value=e.aurora,W.uStars.value=e.stars,W.uCloud.value=e.cloud,W.uMoon.value=e.moon,this.sun.color.fromArray(e.sunCol),this.sun.intensity=e.sunI,W.uEnvI.value=e.envI,this.r.toneMappingExposure=e.exp}update(e,t){if(this.t<1){this.t=Math.min(1,this.t+e/this.dur);let t=this.t*this.t*(3-2*this.t);this.apply(this.t<1?l3(this.from,this.to,t):this.to),this.shine(t)}let n=this.sun.shadow.camera,r=(n.right-n.left)/this.sun.shadow.mapSize.x,i=W.uSunDir.value,a=_3.set(0,1,0).cross(i).normalize(),o=e6.copy(i).cross(a),s=Math.round(t.dot(a)/r)*r,c=Math.round(t.dot(o)/r)*r,l=t.dot(i),u=this.sun.target.position.copy(a).multiplyScalar(s).addScaledVector(o,c).addScaledVector(i,l);this.sun.position.copy(u).addScaledVector(i,130),this.sun.target.updateMatrixWorld()}},_3=new K,e6=new K,t6=(e=0,t=0,n=0)=>new K(e,t,n),n6=class{p=[];n=[];u=[];c=[];i=[];v(e,t,n,r,i=0,a=0){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.u.push(n,r),this.c.push(i,a),this.p.length/3-1}geo(){let e=new et;return e.setAttribute(`position`,new J(this.p,3)),e.setAttribute(`normal`,new J(this.n,3)),e.setAttribute(`uv`,new J(this.u,2)),e.setAttribute(`aS`,new J(this.c,2)),e.setIndex(this.i),e}tube(e,t,n,r,i,a=1,o=0,s=0){let c=t.clone().sub(e).normalize(),l=c.clone().cross(Math.abs(c.y)>.9?t6(1,0,0):t6(0,1,0)).normalize(),u=c.clone().cross(l),d=this.p.length/3,f=e.distanceTo(t);for(let[c,d,p,m]of[[e,n,0,o],[t,r,1,s]])for(let e=0;e<=i;e++){let t=e/i*Math.PI*2,n=l.clone().multiplyScalar(Math.cos(t)).addScaledVector(u,Math.sin(t));this.v(c.clone().addScaledVector(n,d),n,e/i*2,p*f*a,m,1)}for(let e=0;e<i;e++){let t=d+e,n=d+e+i+1;this.i.push(t,t+1,n,t+1,n+1,n)}}};function r6(e,t){let n=t,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=new n6,a=e?11:21,o=e?4:5;i.tube(t6(0,-.05,0),t6(0,.97,0),.0155,.002,e?4:7,6,0,.5);for(let t=0;t<a;t++){let n=(t/(a-1))**.92,s=.085+n*.875,c=(.215*(1-n)**.72+.018)*(t===0?.8:1)*(e?1.12:1);for(let a=0;a<o;a++){let l=(a+r()*.55+t*.618)/o*Math.PI*2,u=c*(.78+r()*.4),d=.1+(1-n)*.52+r()*.14-(n>.85?.7:0),f=Math.cos(l),p=Math.sin(l),m=u*(e?.52:.46),h=(e,t,n)=>{let r=e*u;return t6(f*r-p*t*m,s+.02-r*d*(.65+.5*e)-Math.abs(t)*m*.42-n,p*r+f*t*m)},g=(e,t)=>t6(f*(.55+e*.4)-p*t*.7,.62,p*(.55+e*.4)+f*t*.7).normalize(),_=e?1:2,v=[];for(let e=0;e<=_;e++){let t=e/_;v.push([-1,0,1].map(e=>i.v(h(t,e,0),g(t,e),Math.max(.02,t),.5+e*.5,.35*t*(1-n*.3)+n*.6,0)))}for(let e=0;e<_;e++)for(let t=0;t<2;t++){let n=v[e][t],r=v[e][t+1],a=v[e+1][t],o=v[e+1][t+1];i.i.push(n,a,r,r,a,o)}}}return i.geo()}function i6(e,t){let n=t,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=new n6,a=[],o=0,s=0;for(let e=0;e<=6;e++)a.push(t6(o,e/6*.95-(e?0:.03),s)),o+=(r()-.5)*.035,s+=(r()-.5)*.035;for(let t=0;t<6;t++)i.tube(a[t],a[t+1],.012*(1-t/7),.012*(1-(t+1)/7),e?4:6,5,t/6*.4,(t+1)/6*.4);let c=e?9:17;for(let t=0;t<c;t++){let n=.3+.66*t/c+r()*.03,o=Math.min(5,Math.floor(n*6)),s=a[o].clone().lerp(a[o+1],n*6-o),l=t*2.4+r(),u=.55+r()*.5,d=(.3-.16*n)*(.8+r()*.5),f=t6(Math.cos(l),u,Math.sin(l)).normalize();e||i.tube(s,s.clone().addScaledVector(f,d*.45),.0045*(1.2-n*.7),.0018,3,5,.3,.5);for(let t=0;t<(e?1:2);t++){let e=f.clone().cross(t6(Math.cos(l+1+t*1.5),.3,Math.sin(l+1+t*1.5))).normalize().multiplyScalar(d*.5),n=e.clone().cross(f).normalize();n.y<0&&n.negate(),n.y+=.5,n.normalize();let r=s.clone().addScaledVector(f,d*1.05),a=i.v(s.clone().sub(e),n,.02,0,.3,0),o=i.v(s.clone().add(e),n,.02,1,.3,0),c=i.v(r.clone().sub(e),n,1,0,.8,0),u=i.v(r.clone().add(e),n,1,1,.8,0);i.i.push(a,c,o,o,c,u)}}return i.geo()}function a6(e,t=3){let n=new ga(1,t),r=n.attributes.position,i=e*7.3;for(let e=0;e<r.count;e++){let t=t6(r.getX(e),r.getY(e),r.getZ(e)),n=.62+.62*nr(t.x*1.1+i+t.y,t.z*1.1+i-t.y*.7,3)+.1*ro(t.x*5+i,t.z*5+t.y*4),a=Math.min(1,Math.abs(t.x*.6+t.z*.8)>.72?.86:1);t.multiplyScalar(n*a),t.y*=.72,r.setXYZ(e,t.x,t.y,t.z)}let a=new Map;n.computeVertexNormals();let o=n.attributes.normal,s=e=>`${r.getX(e).toFixed(3)},${r.getY(e).toFixed(3)},${r.getZ(e).toFixed(3)}`;for(let e=0;e<r.count;e++){let t=s(e),n=a.get(t)||t6();n.x+=o.getX(e),n.y+=o.getY(e),n.z+=o.getZ(e),a.set(t,n)}for(let e=0;e<r.count;e++){let t=a.get(s(e)).clone().normalize();o.setXYZ(e,t.x,t.y,t.z)}return n}var o6=48;function s6(e){let t=e.attributes.position,n=new Float32Array(o6);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e);if(i<-.3||i>.34)continue;let o=Math.round((Math.atan2(r,a)/6.28318+1)*o6)%o6,s=_(r,a);for(let e of[o,(o+1)%o6,(o+o6-1)%o6])n[e]=Math.max(n[e],s*(e===o?1:.97))}return n}var c6=(e,t,n)=>e.rim?e.rim[Math.round(((Math.atan2(t,n)-e.yaw)/6.28318+3)*o6)%o6]*e.s:e.r,l6=`{vec4 rt=instanceMatrix*vec4(0.,0.,0.,1.);float w=length(uWind.xz);vec2 wd=uWind.xz/max(w,.01);float ph=dot(rt.xz,wd)*.11;float g=sin(uTime*1.15 - ph)*.5+sin(uTime*2.7 - ph*2.3+rt.x)*.25+.55;float a=aS.x*(min(w,16.)*.0011*g+uShake.z*smoothstep(uShake.w,uShake.w*.4,length(rt.xz - uShake.xy))*.19*sin(uTime*13.));float fl=aS.x*sin(uTime*7.+position.x*40.+position.z*31.+rt.z)*min(w,16.)*.00028;mat3 im=mat3(instanceMatrix);vec3 lw=vec3(wd.x,0.,wd.y)*im/dot(im[1],im[1])*length(im[1]);transformed+=lw*a+vec3(fl,fl*.6,fl);}`,u6=(e,t)=>{e.count=t,e.visible=t>0;let n=e.instanceMatrix;n.clearUpdateRanges(),t&&(n.addUpdateRange(0,t*16),n.needsUpdate=!0)},d6=new gt,f6=new c,p6=new K(0,1,0),m6=new K,h6=new K,g6=new l,_6=new h({colorWrite:!1,depthWrite:!1}),eb=[],tb=class{scene;r;trees=[];grid=new Map;rocks=[];near=[];mid=[];far=[];rockM=[];rockL=[];grass;timer=0;sorted=[];dist={near:34,mid:95,far:420,shadow:40};density=1;last=t6(1e9,0,0);cast=[];castR=[];pool=[];seen=[];uLod={value:new _o};constructor(e,t){this.scene=e,this.r=t}barkMaps=[];posters=[];async replaceTexture(e,t,n){for(let n of this.barkMaps)n.value===e&&(n.value=t);for(let r of this.posters)r.map===e&&(await n(),r.draw(t));this.posters=this.posters.filter(t=>t.map!==e)}async plant(e){let t=this.r,n=this.scene;await this.scatter(),await po(),await this.bakeShade();let r=e=>{let t={value:e};return this.barkMaps.push(t),t},a=!!t.getContextAttributes()?.antialias,o=(e,t,n,o)=>hr(new i({map:e,side:2,alphaTest:n===`birch`?0:.42}),{key:n,uniforms:{uBark:r(t)},vertHead:`attribute vec2 aS; varying float vK, vCut, vBare, vNr; uniform vec4 uBare[3];`,vert:{begin_vertex:`#C
 vK=aS.y;${l6}vBare=0.;for(int i=0;i < 3;i++)vBare=max(vBare,uBare[i].z*step(length(instanceMatrix[3].xz - uBare[i].xy),.5));
{vec2 q=instanceMatrix[3].xz - cameraPosition.xz;vNr=length(q)< max(length(uFocus.xz - cameraPosition.xz),length(uFocus2.xz - cameraPosition.xz))+length(instanceMatrix[1].xyz)*.4 ? 1. : 0.;vCut=smoothstep(1.3,2.3,length(q));for(int i=0;i < 2;i++){vec2 ax=(i==0 ? uFocus.xz : uFocus2.xz)- cameraPosition.xz;float L=max(length(ax),.01),al=dot(q,ax/L);if(al > -.6 && al < L - .3)vCut=min(vCut,smoothstep(.75,1.35,length(q - ax/L*al)));}}`},fragHead:`uniform sampler2D uBark; varying float vK, vCut, vBare, vNr;`,frag:{map_fragment:`if(vCut<.5)discard;if(vNr > .5 && vK < .5){vec3 q=vWP - cameraPosition;float cut=1.;for(int i=0;i < 2;i++){vec3 ax=(i==0 ? uFocus : uFocus2)+vec3(0.,.7,0.)- cameraPosition;float L=length(ax),al=dot(q,ax/L),pr=length(q - ax/L*al);if(al < L - .4 && al > -1.)cut=min(cut,smoothstep(1.2,1.4,pr - al*.10));}cut=min(min(cut,smoothstep(3.0,3.35,length(q))),vCut);if(cut < .98 && max(.02,vMapUv.x*.7+(textureLod(uNoise,vMapUv*vec2(3.1,1.3),1.).r - .5)*.7+.15)> cut*cut)discard;}
vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv);float px=log2(max(length(ux),length(uy))*512.+1e-6);
if(vK > .5){vec4 b=textureGrad(uBark,vMapUv,ux,uy);vec3 wn0=normalize((vec4(vNormal,0.)*viewMatrix).xyz);float side=smoothstep(.35,.85,dot(wn0,normalize(vec3(-uWind.x,.35,-uWind.z)))+(textureLod(uNoise,vMapUv*vec2(.3,.12),0.).r - .5)*1.1);diffuseColor=vec4(mix(b.rgb*.9+.012,vec3(.82,.87,.94),side*${o.toFixed(2)}*max(0.,1. - uThaw.x*2.1)),1.);}
else{vec2 nj=vec2(0.);if(px < -.6)nj=(textureLod(uNoise,vMapUv*vec2(26.,7.),0.).rg - .5)*.016*clamp(-.45 - px,0.,1.);vec4 t=textureGrad(map,vMapUv+nj,ux,uy);diffuseColor.a=${n===`birch`?`t.a; float lm = clamp(px * .5, 0., 1.); ${a?`if (t.a < .06) discard; diffuseColor.a = mix(smoothstep(.2, .6, t.a), t.a * 1.15, lm);`:`if (t.a < mix(.42, .06 + .5 * clamp((textureLod(uNoise, vMapUv * vec2(3., 19.) + vWP.xz * .05, 0.).r - .5) * 2.2 + .5, 0., 1.), lm)) discard; diffuseColor.a = 1.;`}`:`t.a*1.25;`}diffuseColor.rgb=max(t.rgb,vec3(.030,.048,.040))*(.62+.38*smoothstep(.0,.45,vMapUv.x));diffuseColor.rgb=${n===`birch`?`mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.05,1.25,.45)+vec3(.02,.05,.0),uThaw.z*.75)`:`thawed(diffuseColor.rgb,max(vBare*.9,min(1.,uThaw.x*2.1)*.94))`};}`,normal_fragment_begin:`vec3 normal=normalize(vNormal);`,lights_fragment_end:`{vec3 Vw=normalize(vWP - cameraPosition);float bk=max(dot(Vw,uSunDir),0.);reflectedLight.directDiffuse+=SUN*diffuseColor.rgb*(bk*bk*bk*.30*(1. - vK));}`}}),s=o(e.spruce,e.bark,`spruce`,.85),c=o(e.twigs,e.birch,`birch`,.55);c.alphaToCoverage=a;let l=[s,s,c],u=e=>this.trees.filter(t=>t.kind===e).length,d=e=>{let t=new it({depthPacking:P,map:e,alphaTest:.4,side:2});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aS; varying float vK;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vK = aS.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vK;`).replace(`#include <map_fragment>`,`if (vK < .5) diffuseColor.a = texture2D(map, vMapUv).a * 1.25;`)},t},f=d(e.spruce),p=d(e.twigs),m=e=>new h({map:e,alphaTest:.4,side:2,colorWrite:!1,depthWrite:!1}),g=m(e.spruce),_=m(e.twigs);for(let e=0;e<3;e++){let t=e<2?r6(0,11+e*37):i6(0,5),r=e<2?r6(1,11+e*37):i6(1,5),i=u(e),a=new ls(t,l[e],Math.min(i,120)),o=new ls(r,l[e],Math.min(i,500)),s=new ls(r,e<2?g:_,Math.min(i,160));s.castShadow=!0,s.customDepthMaterial=e<2?f:p,a.receiveShadow=!0,o.receiveShadow=!0,a.renderOrder=-8,o.renderOrder=-6;for(let e of[a,o,s])e.frustumCulled=!1,e.count=0,e.instanceMatrix.setUsage(I);n.add(a,o),hs(n).add(s),this.near.push(a),this.mid.push(o),this.cast.push(s);let c=(await M(0),await this.impostor(t,l[e],e)),d=new ls(new sc(1,1).translate(0,.5,0),c,i);d.frustumCulled=!1,d.renderOrder=-2;{let t=0;for(let n of this.trees)n.kind===e&&(d6.makeScale(n.yaw>3.14?-n.s:n.s,n.s,n.s),d6.setPosition(n.x,n.y,n.z),d.setMatrixAt(t++,d6))}n.add(d),this.far.push(d),await M()}return await M(0),this.makeRocks(),this.indexRocks(),await M(0),this.makeGrass(e.grass),this}distantRocks=[];outcrops(e,t,n=!1){let r=t%this.rockM.length,i=this.rockM[r],a=n?this.distantRocks[r]??=a6(r+1,1):i.geometry;return new ls(a,i.material,e)}spruces(e){let t=this.mid[0],n=new ls(t.geometry,t.material,e);return n.receiveShadow=!0,n}async impostor(e,t,n){let r=n<2?.27:.32,a=i=>{let a=new cr(256,512,{type:i?q:dt,format:i?_s:mo,depthBuffer:!0,generateMipmaps:!0,minFilter:ps}),o=new pe,s=new ie(-r,r,1,-0,-2,2),c=new L({side:2,uniforms:{map:{value:t.map},bk:{value:null}},vertexShader:`attribute vec2 aS; varying vec2 u; varying vec3 n; varying float k; void main(){ u = uv; n = normal; k = aS.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D map;varying vec2 u;varying vec3 n;varying float k;void main(){vec4 t=k > .5 ? vec4(${n<2?`.10,.075,.06`:`.60,.58,.56`},1.): texture2D(map,u);if(t.a < .35)discard;vec3 N=normalize(n);${i?`gl_FragColor=vec4(N.xy*.5+.5,0.,1.);`:`gl_FragColor=vec4(t.rgb*(k > .5 ? 1. : .62+.38*smoothstep(0.,.45,u.x)),1.);`}}`});o.add(new y(e,c));let l=e=>{c.uniforms.map.value=e;let t=this.r.getRenderTarget(),r=this.r.getClearColor(new T),l=this.r.getClearAlpha();this.r.setRenderTarget(a),this.r.setClearColor(i?8421631:n<2?9083304:4998208,0),this.r.clear(),this.r.render(o,s),this.r.setRenderTarget(t),this.r.setClearColor(r,l)};return l(t.map),this.posters.push({map:t.map,draw:l}),a.texture},o=a(0);await M(8);let s=a(1),c=!!this.r.getContextAttributes()?.antialias;return hr(new i({side:2,alphaToCoverage:n===2&&c}),{key:`imp`+(n<2?0:1),uniforms:{uC:{value:o},uN:{value:s},uLod:this.uLod},vertHead:`varying vec2 vQ; varying mat3 vB; uniform vec4 uLod;`,fragHead:`uniform sampler2D uC, uN; varying vec2 vQ; varying mat3 vB;`,vert:{begin_vertex:`vec3 c0=instanceMatrix[3].xyz;float S=length(instanceMatrix[1].xyz);vec3 vd=cameraPosition - c0;vd.y=0.;vd=normalize(vd);vec3 rt=vec3(vd.z,0.,-vd.x);float fl=instanceMatrix[0].x < 0. ? -1. : 1.;vQ=uv;if(fl < 0.)vQ.x=1. - vQ.x;vB=mat3(rt*fl,vec3(0.,1.,0.),vd);vec3 transformed=vec3(0.);`,project_vertex:`vec4 mvPosition=viewMatrix*vec4(c0+rt*position.x*S*${(r*2).toFixed(3)}+vec3(0.,position.y*S,0.),1.);gl_Position=projectionMatrix*mvPosition;{float ld=length(c0.xz - uLod.xy);if(ld < uLod.z || ld > uLod.w)gl_Position=vec4(0.,0.,2.,1.);}vec4 worldPosition=vec4(c0+vec3(0.,position.y*S*.6,0.),1.);transformed=vec3(0.);`,worldpos_vertex:``},frag:{map_fragment:`vec4 t=texture2D(uC,vQ);float mip=clamp(length(fwidth(vQ))*90.,0.,1.);${n<2?`if(t.a < mix(.42,.30,mip))discard;`:c?`if(t.a < .06)discard;diffuseColor.a=t.a;`:`if(t.a < .08+.5*clamp((texture2D(uNoise,vQ*vec2(9.,7.)+vB[2].xz).r - .5)*2.2+.5,0.,1.))discard;`}diffuseColor.rgb=${n<2?`thawed(t.rgb,min(1.,uThaw.x*2.1)*.94)`:`t.rgb/max(t.a,.4)*2.1*mix(vec3(1.),vec3(1.05,1.3,.5),uThaw.z*.75)`};`,normal_fragment_begin:`vec3 tn=vec3(texture2D(uN,vQ).rg*2. - 1.,0.);tn.z=sqrt(max(0.,1. - dot(tn.xy,tn.xy)));vec3 normal=normalize((viewMatrix*vec4(vB*normalize(tn+vec3(0.,0.,.35)),0.)).xyz);`}})}async scatter(){let e=(e,t)=>{for(let[n,r,i]of[[-208,-150,15],[-150,-66,9],[-262,22,12],[-128,104,17],[-108,236,66],[-66,338,13],[168,318,16],[186,176,25],[-150,275,48],[-50,205,44]])if(_(e-n,t-r)<i*(.8+.4*ro(e/7,t/7)))return!1;for(let[n,r,i]of oc)if(_(e-n,t-r)<i*.7)return!1;return!(Math.abs(t-326)<26&&dr(e,t)<34)};for(let t=-492;t<492;t+=5.4,await M(12))for(let n=-492;n<492;n+=5.4){let r=n+(ei()-.5)*5.4*1.7,i=t+(ei()-.5)*5.4*1.7,a=dr(r,i);if(a<5)continue;let o=nr(r/62+11,i/62+4,3),c=_(r*.95,i),l=d.smoothstep(o,.47,.64)*.74+.025;if(c>330&&(l=Math.max(l,.5)*(1-d.smoothstep(cs(r,i),55,95))),!e(r,i)||ei()>l)continue;let u=nr(r/40+50,i/40,2)>.6&&a<90,f=ei()<.22,p=u?6+ei()*5:f?2+ei()*3.2:8.5+ei()*8.5,m={x:r,z:i,y:U(r,i)-.12,h:p,s:p,yaw:ei()*6.28,kind:u?2:ei()<.5?0:1,r:Math.max(.12,p*.017)};{let e=ut(r,i);if(e.D<e.w+13&&e.s<s-6||e.D<17)continue;let t=_(r-ce.x,i-ce.z)/ce.r;if(t<1.22&&(t<.86||p>5)||_(r+150,i+282)<34*(.7+.6*ro(r/9,i/9))||_(r+92,i-22)<30*(.7+.6*ro(r/9,i/9)))continue}this.trees.push(m)}mn(),await M(0);for(let e of this.trees){let t=this.key(e.x,e.z);(this.grid.get(t)||this.grid.set(t,[]).get(t)).push(e)}}key(e,t){return Math.floor((e+512)/8)*1e3+Math.floor((t+512)/8)}masked=new Set;maskOpening(e,t=e){let n=this.masked.size;if(!e||!t)this.masked.clear();else{let n=e.x-t.x,r=e.z-t.z,i=n*n+r*r,a=Math.max(1,Math.ceil(Math.sqrt(i)/7));for(let e=0;e<=a;e++){let o=t.x+n*e/a,s=t.z+r*e/a;for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++){let c=this.grid.get(this.key(o+8*e,s+8*a));if(c)for(let e of c){let a=e.x-t.x,o=e.z-t.z,s=d.clamp((a*n+o*r)/(i||1),0,1);(a-n*s)**2+(o-r*s)**2<=16&&this.masked.add(e)}}}}n!==this.masked.size&&(this.timer=0)}treeAt(e,t,n){let r=Math.ceil((n+.9)/8);for(let i=-r;i<=r;i++)for(let a=-r;a<=r;a++){let r=this.grid.get(this.key(e+i*8,t+a*8));if(r)for(let i of r){let r=i.x-e,a=i.z-t,o=n+(i.kind<2?.9:.5);if(r*r+a*a<o*o)return!0}}return!1}stoneCells=new Map;indexed=-1;empty=[];indexRocks(){this.indexed=this.rocks.length;for(let e of this.rocks){let t=12+5*e.r;for(let n=e.x-t;n<=e.x+t+8;n+=8)for(let r=e.z-t;r<=e.z+t+8;r+=8){let t=this.key(n,r),i=this.stoneCells.get(t);i||this.stoneCells.set(t,i=[]),i.push(e)}}}nearby(e,t,n=0){return n>11||this.indexed!==this.rocks.length?this.rocks:this.stoneCells.get(this.key(e,t))||this.empty}collide(e,t){let n=!1;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=this.grid.get(this.key(e.x+r*8,e.z+i*8))||eb;for(let r=0;r<a.length;r++){let i=a[r],o=e.x-i.x,s=e.z-i.z,c=t+i.r,l=_(o,s);l<c&&l>1e-4&&(e.x=i.x+o/l*c,e.z=i.z+s/l*c,n=!0)}}let r=this.nearby(e.x,e.z,t);for(let i=0;i<r.length;i++){let a=r[i],o=e.x-a.x,s=e.z-a.z;if(Math.abs(o)>t+a.r*1.7||Math.abs(s)>t+a.r*1.7)continue;let c=t+(a.rim?c6(a,o,s)*.95:a.r*.82),l=_(o,s);l<c&&l>1e-4&&(e.x=a.x+o/l*c,e.z=a.z+s/l*c,n=!0)}return n}sight(e,t,n,r,i,a,o){let s=_(r,a),c=this.nearby(e,n,s),l=1;for(let u=0;u<c.length;u++){let d=c[u],f=d.x-e,p=d.z-n,m=s+d.r*1.7;if(f*f+p*p>m*m||f*r+p*a<0)continue;let h=d.s||d.r,g=U(d.x,d.z)+h*.12;for(let s=1;s<=12;s++){let c=s/12;if(c>=l)break;let u=e+r*c-d.x,f=n+a*c-d.z,p=(t+i*c-g)/(h*.95);if(p<1&&_(u,f)<c6(d,u,f)*Math.sqrt(1-Math.max(0,p)**2)+.22){l=Math.max(o,c-.09);break}}}return l}avoid(e,t,n,r,i){let a=0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=this.grid.get(this.key(e+n*i*.6+o*8,t+r*i*.6+s*8))||eb;for(let o=0;o<c.length;o++){let s=c[o],l=s.x-e,u=s.z-t,d=l*n+u*r;if(d<.3||d>i)continue;let f=l*r-u*n;Math.abs(f)<.75+s.r&&(a+=(f>0?-1:1)*(1-d/i)*(1-Math.abs(f)/(.76+s.r)*.5))}}let o=this.nearby(e,t,i);for(let s=0;s<o.length;s++){let c=o[s],l=c.x-e,u=c.z-t,d=l*n+u*r;if(d<.3||d>i+c.r)continue;let f=l*r-u*n;Math.abs(f)<.6+c.r&&(a+=(f>0?-1:1)*1.1*(1-d/(i+c.r)))}return a}between(e,t,n,r){let i=n-e,a=r-t,o=_(i,a)||1,s=i/o,c=a/o,l=0,u=this.trees,d=this.rocks;for(let n=0;n<u.length;n++){let r=u[n],i=r.x-e,a=r.z-t,d=i*s+a*c;d<-5||d>o+1||Math.abs(i*c-a*s)<(r.kind<2?.5+r.h*.16:.6)&&l++}for(let n=0;n<d.length;n++){let r=d[n],i=r.x-e,a=r.z-t,u=i*s+a*c;u>0&&u<o+1&&Math.abs(i*c-a*s)<r.r&&l++}return l}shelter(e,t,n=W.uWind.value){let r=_(n.x,n.z)||1,i=0;for(let a=1;a<=3;a++)for(let o of this.grid.get(this.key(e-n.x/r*a*5,t-n.z/r*a*5))||eb)o.kind<2&&(i+=o.h/45);let a=this.nearby(e,t);for(let o=0;o<a.length;o++){let s=a[o],c=s.x-e,l=s.z-t,u=-(c*n.x+l*n.z)/r,d=Math.abs(c*n.z-l*n.x)/r;u>0&&u<s.r*4+2&&d<s.r+.6&&(i+=Math.min(1,s.r*.55))}return Math.min(1,i)}async bakeShade(){let e=(e,t,n,r)=>{let i=(e+512)*.75,a=(t+512)*.75,o=n*.75;for(let e=Math.floor(a-o);e<=a+o;e++)for(let t=Math.floor(i-o);t<=i+o;t++){if(t<0||e<0||t>=768||e>=768)continue;let n=_(t+.5-i,e+.5-a)/o;if(n<1){let i=(e*768+t)*4;fo[i]=Math.min(255,fo[i]+(1-n*n)*r*255)}}},t=0;for(let n of this.trees)++t&15||await M(12),e(n.x,n.z,n.kind<2?n.h*.2+.8:1.3,n.kind<2?.62:.25);E.needsUpdate=!0}makeRocks(){let e=[],t=(t,n,r)=>e.push({x:t,z:n,s:r,v:Math.floor(ei()*3)});t(190,190,4.6),t(182.5,192.5,3.4),t(197.5,187,3),t(-268,30,4.2),t(-258,34,2.4),t(-72,346,3.6),t(-62,347,2.9),t(162,326,3.8),t(172,328,3),t(-136,116,2.6);for(let n=0;n<520;n++){let n=(ei()-.5)*860,r=(ei()-.5)*860;dr(n,r)<1.5||nr(n/30+70,r/30,2)<.55||e.some(e=>_(e.x-n,e.z-r)<7)||_(n+108,r-236)<62||t(n,r,.35+ei()**3*2.2)}{let t=77,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296,r=(t,r,i)=>e.push({x:t,z:r,s:i,v:Math.floor(n()*3)});for(let t=e.length-1;t>=0;t--){let n=ut(e[t].x,e[t].z);n.D<n.w+3&&e.splice(t,1)}{let e=f(s-26,-15),t=f(s-22,-18.5);r(e.x,e.z,5.2),r(t.x,t.z,3.8)}for(let e=58;e<s-50;e+=15+n()*13){let t=f(e,(n()-.5)*13);r(t.x,t.z,.7+n()*1.1)}for(let e=0;e<46;e++){let e=n()*6.28,t=Math.sqrt(n())*ce.r*1.05;t>22&&r(ce.x+Math.cos(e)*t,ce.z+Math.sin(e)*t,.3+n()**3*2)}}let n=hr(new i,{key:`rock`,fragHead:`const mat2 RT=mat2(.80,.60,-.60,.80);vec2 rkUV(vec3 p,vec3 n){float w=smoothstep(.42,.58,abs(n.x)/max(abs(n.x)+abs(n.z),1e-3));return mix(vec2(p.x+p.z*.3,p.y*1.15),vec2(p.z - p.x*.3+7.3,p.y*1.15),step(.5,w));}
float rkH(vec2 u,float l){vec2 a=RT*u,b=RT*a,c=RT*b;float s1=textureLod(uNoise,a*vec2(.13,.19),l - 2.6).r,s2=textureLod(uNoise,b*.31+s1*.22,l - 1.7).g,s3=textureLod(uNoise,c*.83+s2*.12,l - .3).b,s4=textureLod(uNoise,a.yx*2.1,l+1.).r;float cr=1. - abs(2.*textureLod(uNoise,b*vec2(.11,.21)+s2*.10,l - 2.7).b - 1.);return s1*.42+s2*.30+s3*.19+s4*.09 - pow(cr,22.)*.34;}`,frag:{map_fragment:`float kd=length(vWP - cameraPosition),kl=log2(kd*.0022+1e-3)+8.;vec3 wn0=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz);vec2 ru=rkUV(vWP,wn0);float r1=rkH(ru,kl),r2=textureLod(uNoise,RT*ru*5.7,kl+2.5).g,h1=clamp((r1 - .5)*2.6+.5,0.,1.);vec3 rc=mix(vec3(.085,.085,.095),vec3(.33,.315,.30),h1)*(.80+.40*r2);rc=mix(rc,vec3(.36,.36,.27),smoothstep(.60,.74,textureLod(uNoise,ru*.43+3.1,kl - 1.2).r)*smoothstep(.42,.62,r2)*.55);float sn=smoothstep(.50,.66,wn0.y+(h1 - .5)*.42+(r2 - .5)*.16)*(1. - uThaw.x);rc=mix(rc,mix(vec3(.075,.095,.028),vec3(.17,.19,.06),r2),smoothstep(.45,.85,wn0.y+(h1 - .5)*.7)*uThaw.x*.7);if(uSite.x==1.){
float depth=dot(vec2(168.,318.)-vWP.xz,uSite.yz);
float fissure=1.-smoothstep(.14,.24,r1);
rc=mix(rc,vec3(.105,.141,.038)*(.5+r2),smoothstep(.34,.72,r2+.29*wn0.y)*.83);
rc*=1.-.84*fissure;
sn=smoothstep(.26,.61,wn0.y+(h1-.5)*.63)*(1.-uThaw.x*.55);
float cavity=smoothstep(4.5,6.65,depth)*(1.-smoothstep(13.,14.,vWP.y));
rc*=1.-.97*cavity;sn*=1.-cavity;
}
diffuseColor.rgb=mix(rc,vec3(.85,.885,.94),sn);`,normal_fragment_maps:`if(kd < 40. && sn < .98){float e=.035;vec2 g=vec2(rkH(ru+vec2(e,0.),kl)- r1,rkH(ru+vec2(0.,e),kl)- r1)/e;vec3 tx=normalize(cross(vec3(0.,1.,.01),wn0));normal=normalize(normal -(viewMatrix*vec4(tx*g.x+cross(wn0,tx)*g.y,0.)).xyz*.42*(1. - sn));}`}});for(let t=0;t<3;t++){let r=e.filter(e=>e.v===t),i=a6(t+1),a=s6(i),o=new ls(i,n,r.length),s=new gt,l=new c;r.forEach((e,t)=>{let n=(ei()-.5)*.3,r=ei()*6.28;l.setFromEuler(new te(n,r,(ei()-.5)*.3)),s.compose(t6(e.x,U(e.x,e.z)+e.s*.12,e.z),l,t6(e.s,e.s,e.s)),o.setMatrixAt(t,s),e.s>.5&&this.rocks.push({x:e.x,z:e.z,r:e.s*.86,s:e.s,yaw:r,rim:a})}),o.receiveShadow=!0,o.frustumCulled=!1,o.renderOrder=-7,this.scene.add(o),this.rockM.push(o);let u=new ls(i,_6,40);u.castShadow=!0,u.frustumCulled=!1,u.count=0,hs(this.scene).add(u),this.castR.push(u),this.rockL.push(r.map((e,t)=>({x:e.x,y:U(e.x,e.z),z:e.z,s:e.s,d:0,m:o.instanceMatrix.array.slice(t*16,t*16+16)}))),o.count=0}}makeGrass(e){let t=new n6;for(let e=0;e<3;e++){let n=e/3*Math.PI,r=Math.cos(n)*.5,i=Math.sin(n)*.5,a=t6(0,1,0),o=t.v(t6(-r,-.05,-i),a,0,0,0),s=t.v(t6(r,-.05,i),a,1,0,0),c=t.v(t6(-r,.95,-i),a,0,1,1),l=t.v(t6(r,.95,i),a,1,1,1);t.i.push(o,s,c,s,l,c)}let n=hr(new i({map:e,side:2,alphaTest:.35}),{key:`grass`,vertHead:`attribute vec2 aS;`,vert:{begin_vertex:`#C
{vec4 rt=instanceMatrix*vec4(0.,0.,0.,1.);float w=length(uWind.xz);transformed.xz+=(uWind.xz/max(w,.1))*aS.x*min(w,14.)*.022*(.7+.5*sin(uTime*3.4+rt.x*.8+rt.z)+.25*sin(uTime*9.+rt.x*3.));}`},frag:{normal_fragment_begin:`vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); `,map_fragment:`#C
 diffuseColor.a *= 1.3; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .86, .93), smoothstep(.35, .0, vMapUv.y) * .7 * (1. - uThaw.x));`}});this.grass=new ls(t.geo(),n,420),this.grass.frustumCulled=!1,this.grass.count=0,this.scene.add(this.grass)}grassCells=new Float64Array(20480).fill(NaN);fillGrass(e,t){let n=Math.round(17*this.density),r=rb,i=ib,a=0,o=Math.floor(e/1.9),s=Math.floor(t/1.9),c=this.grassCells;for(let l=-n;l<=n&&a<420;l++)for(let u=-n;u<=n&&a<420;u++){let d=o+u,f=s+l,p=((d&63)+(f&63)*64)*5,m=d*65536+f;if(c[p]!==m){c[p]=m,c[p+3]=-1;let e=ro(d*1.7+90.5,f*1.7+33.5);if(e<.46)continue;let t=ro(d*.73+.5,f*.73+.5),n=(d+t)*1.9,r=(f+e)*1.9;if(nr(n/17+200,r/17,2)<.62||dr(n,r)<1.2)continue;c[p+1]=n,c[p+2]=r,c[p+3]=t,c[p+4]=e}let h=c[p+3];if(h<0)continue;let g=c[p+1],v=c[p+2],y=.2+h*.34;_(g-e,v-t)>n*1.9||(i.setFromAxisAngle(ab,h*40),r.compose(ob.set(g,U(g,v)-.04,v),i,sb.set(y,y*(.8+c[p+4]*.5),y)),this.grass.setMatrixAt(a++,r))}u6(this.grass,a)}update(e,t,n){this.timer-=e;let r=t.position;if(this.timer>0&&r.distanceToSquared(this.last)<4)return;this.timer=.22,(_(r.x-this.last.x,r.z-this.last.z)>1.5||this.last.x>1e8)&&this.fillGrass(r.x,r.z),this.last.copy(r);let{near:i,mid:a,far:o,shadow:s}=this.dist,c=this.seen,l=Math.max(a,s);c.length=0,this.uLod.value.set(r.x,r.z,a,o);let u=nb.fill(0);for(let e of this.trees){let t=e.x-r.x,i=e.z-r.z,o=t*t+i*i;if(o>l*l||this.masked.has(e))continue;let d=Math.sqrt(o);if(d<s&&this.put(this.cast[e.kind],u,e.kind,e),d>=a||(g6.center.set(e.x,e.y+e.h*.5,e.z),g6.radius=e.h*.62*1.12+d*.06,!n.intersectsSphere(g6)))continue;let f=this.pool[c.length]||={t:e,d};f.t=e,f.d=d,c.push(f)}c.sort((e,t)=>e.d-t.d);for(let{t:e,d:t}of c)t<i?this.put(this.near[e.kind],u,3+e.kind,e):this.put(this.mid[e.kind],u,6+e.kind,e);for(let e=0;e<3;e++){u6(this.cast[e],u[e]),u6(this.near[e],u[3+e]),u6(this.mid[e],u[6+e]);let t=this.rockM[e],i=this.castR[e],a=t.instanceMatrix.array,o=i.instanceMatrix.array,c=0,l=0;for(let t of this.rockL[e]){let e=t.d=_(t.x-r.x,t.z-r.z);e<s+t.s&&l<40&&o.set(t.m,l++*16),e>t.s*190+20||(g6.center.set(t.x,t.y,t.z),g6.radius=t.s*1.5+e*.06,n.intersectsSphere(g6)&&a.set(t.m,c++*16))}u6(t,c),u6(i,l)}}put(e,t,n,r){t[n]>=e.instanceMatrix.count||(f6.setFromAxisAngle(p6,r.yaw),e.setMatrixAt(t[n]++,d6.compose(m6.set(r.x,r.y,r.z),f6,h6.set(r.s,r.s,r.s))))}},nb=new Uint16Array(9),rb=new gt,ib=new c,ab=new K(0,1,0),ob=new K,sb=new K,cb=class{max;mesh;amount={value:.35};g;off=new K;uOff={value:new K};constructor(e,t){this.max=t;let n=this.g=new ri;n.setAttribute(`position`,new J([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(t*4);for(let e=0;e<r.length;e++)r[e]=Math.random();n.setAttribute(`s`,new us(r,4));let i=new L({transparent:!0,depthWrite:!1,side:2,uniforms:{...W,uAmt:this.amount,uOff:this.uOff},vertexShader:`${ra}attribute vec4 s;uniform float uAmt;uniform vec3 uOff;varying vec2 q;varying float a;varying vec3 lc;
void main(){vec3 B=vec3(26.,15.,26.);float w=length(uWind.xz);vec3 vel=vec3(uWind.x,-(.75+s.w*.7)- uFog.z*1.4,uWind.z);vec3 p=s.xyz*B+uOff*(.8+.4*s.w);
p+=vec3(sin(uTime*(1.+s.w)+s.x*40.),0.,cos(uTime*(.8+s.y)+s.z*40.))*.30;p=mod(p - cameraPosition,B)- B*.5;float d=length(p);vec3 wp=p+cameraPosition;
vec3 vv=normalize(vel);vec4 c=viewMatrix*vec4(wp,1.);vec2 dir=(viewMatrix*vec4(vv,0.)).xy;float sl=min(length(vel)*.0105,.16);dir=normalize(dir+1e-4);float sz=(.0075+.011*s.w)*mix(1.+d*.035,1.1+1.15*(1. - smoothstep(1.5,9.,d)),uFog.z);
sz*=1.+uFog.z*(1. - smoothstep(2.,7.,d))*(.65+.85*s.w);
c.xy+=dir*position.y*(sz+sl*.5)+vec2(-dir.y,dir.x)*position.x*sz;q=position.xy;a=smoothstep(.45,1.4,d)*(1. - smoothstep(8.,13.,d))*step(s.w*.999,1.)*mix(.95,.62,clamp(sl*9.,0.,1.));lc=uHor*.9+uSunCol*.5*(1. - uFog.z*.8)+vec3(.10)+uSnowCol*(.35+uFog.z*.9);gl_Position=projectionMatrix*c;}`,fragmentShader:`${ra}varying vec2 q;varying float a;varying vec3 lc;
#include <common>
void main(){float r=dot(q,q);if(r > 1.)discard;gl_FragColor=vec4(lc,a*(1. - r)*(1. - uScent*.6));
#include <tonemapping_fragment>
gl_FragColor.rgb=scentGrade(gl_FragColor.rgb);
#include <colorspace_fragment>
}`});this.mesh=new y(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=80,e.add(this.mesh)}cap=1e9;setMax(e){this.cap=e}update(e){let t=W.uWind.value,n=W.uFog.value.z;this.off.x+=t.x*e,this.off.z+=t.z*e,this.off.y-=(1.1+n*1.4)*e,this.uOff.value.copy(this.off),this.g.instanceCount=Math.floor(Math.min(this.max,this.cap)*this.amount.value),this.mesh.visible=this.g.instanceCount>0}},lb=class{max;mesh;n=0;p=[];A;B;g;constructor(e,t=260){this.max=t;for(let e=0;e<t;e++)this.p.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:0,life:1,r0:0,r1:0,a:0,g:0,c:0});let n=this.g=new ri;n.setAttribute(`position`,new J([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(t*4),this.B=new Float32Array(t*4);let r=e=>{let t=new us(e,4);return t.setUsage(I),t};n.setAttribute(`pa`,r(this.A)),n.setAttribute(`pb`,r(this.B));let i=new L({transparent:!0,depthWrite:!1,uniforms:{...W},vertexShader:`${ra}attribute vec4 pa,pb;varying vec2 q;varying vec4 k;varying vec3 wp;void main(){q=position.xy;k=pb;vec4 c=viewMatrix*vec4(pa.xyz,1.);float s=sin(pb.z),co=cos(pb.z);c.xy+=mat2(co,s,-s,co)*position.xy*pa.w;wp=pa.xyz;gl_Position=projectionMatrix*c;}`,fragmentShader:`${ra}varying vec2 q;varying vec4 k;varying vec3 wp;
#include <common>
void main(){float r=length(q);float n=texture2D(uNoise,q*.16+k.z*3.1).r*.65+texture2D(uNoise,q*.42+k.z).g*.35;float a=smoothstep(1.,.15,r+(n - .5)*.9)*k.x;if(k.y > 1.5)a=smoothstep(1.,.62,r)*min(k.x*1.6,1.);if(a < .003)discard;
vec3 V=normalize(cameraPosition - wp);float back=pow(max(dot(-V,uSunDir),0.),3.);vec3 c=mix(uSnowCol*.95+uSunCol*.22,uHor*.9+uSunCol*(.18+back*1.6),min(k.y,1.));if(k.y > 1.5)c=mix(vec3(.07,.24,.34),vec3(1.05,1.1,1.15),smoothstep(.30,.62,q.y*.5+.5 - r*.12))*(uSnowCol*.75+uSunCol*.4)+uSunCol*back*.8;gl_FragColor=vec4(applyFog(c,wp,cameraPosition),a);
#include <tonemapping_fragment>
gl_FragColor.rgb=scentGrade(gl_FragColor.rgb);
#include <colorspace_fragment>
}`});this.mesh=new y(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=70,e.add(this.mesh)}emit(e,t,n,r,i,a,o,s,c,l,u=0,d=0){let f=this.p;if(this.n>=this.max){let e=f[0];f.copyWithin(0,1),f[this.max-1]=e,this.n--}let p=f[this.n++];p.x=e,p.y=t,p.z=n,p.vx=r,p.vy=i,p.vz=a,p.t=0,p.life=o,p.r0=s,p.r1=c,p.a=l,p.g=u,p.c=d}burst(e,t,n,r,i=.5){if(W.uThaw.value.x>0){let n=ai(e.x,e.z);t=Math.ceil(t*(.2+.8*n)),i*=.3+.7*n}for(let a=0;a<t;a++){let t=Math.random()*6.28,a=n*(.4+Math.random());this.emit(e.x+Math.cos(t)*r*.3,e.y+.05,e.z+Math.sin(t)*r*.3,Math.cos(t)*a,.6+Math.random()*n*.7,Math.sin(t)*a,.7+Math.random()*.8,r*.25,r,i,3.2)}}splash(e,t,n,r){for(let i=0;i<t;i++){let t=Math.random()*6.28,a=i%6==0,o=n*(a?.25:.3+Math.random()*.7),s=r*Math.sqrt(Math.random());this.emit(e.x+Math.cos(t)*s,e.y+.04,e.z+Math.sin(t)*s,Math.cos(t)*o,n*(.55+Math.random()*.75),Math.sin(t)*o,.55+Math.random()*.45,a?.16:.02+Math.random()**2*.065,a?.62:.03,a?.9:1,9.8,a?0:2)}}update(e){if(!this.n&&!this.mesh.visible)return;let t=W.uWind.value,n=this.p,r=this.A,i=this.B,a=0,o=1-Math.exp(-1.1*e),s=1-Math.exp(-1.6*e),c=1-Math.exp(-.25*e);for(let l=0;l<this.n;l++){let u=n[l];if((u.t+=e)>=u.life)continue;l!==a&&(n[l]=n[a],n[a]=u);let d=u.t/u.life,f=u.c===2?c:u.c?s:o;u.vx+=(t.x*.55-u.vx)*f,u.vz+=(t.z*.55-u.vz)*f,u.vy-=u.g*e,u.c===1?u.vy+=(.18-u.vy)*f:u.vy*=1-f*.6,u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e;let p=a++*4;r[p]=u.x,r[p+1]=u.y,r[p+2]=u.z,r[p+3]=u.r0+(u.r1-u.r0)*Math.sqrt(d),i[p]=u.a*Math.min(1,d*8)*(1-d)*(u.c===2?1.4:1-d),i[p+1]=u.c,i[p+2]=u.life*47+d*.5}this.n=this.g.instanceCount=a,this.mesh.visible=a>0,a&&(nc(this.g.attributes.pa,a*4),nc(this.g.attributes.pb,a*4))}},ub={deer:0xf0a94a,weak:0xffd76a,mate:8378111,rival:0xc06cff,bear:0xff5136,pup:0x9dffb0,kill:0xff8c5a,hare:0xfff0c8,musk:0xd98a4e,lone:7332032},db={deer:260,weak:300,mate:420,rival:260,bear:90,pup:200,kill:400,hare:150,musk:320,lone:300},fb=72,pb=8,mb=Object.keys(ub),hb=8,gb=class{kind;phase;fixed=!1;pts=[];live=!0;seen=0;constructor(e,t=Math.random()*10){this.kind=e,this.phase=t}},_b=class{trails=[];mesh;g=new et;F;ib;maxR;slots=[];at=0;tick=0;done=0;range=95;time=0;constructor(e,t=26){this.maxR=t;let n=t*fb*2;this.F=new Float32Array(n*pb),this.ib=new no(this.F,pb),this.ib.setUsage(I);for(let e=0;e<t;e++)this.slots.push({own:null,n:0,hot:!1});let r=new Uint16Array(t*71*6),i=0;for(let e=0;e<t;e++)for(let t=0;t<71;t++){let n=(e*fb+t)*2;r[i++]=n,r[i++]=n+2,r[i++]=n+1,r[i++]=n+1,r[i++]=n+2,r[i++]=n+3}this.g.setAttribute(`position`,new ta(this.ib,3,0)),this.g.setAttribute(`e`,new ta(this.ib,4,3)),this.g.setAttribute(`sl`,new ta(this.ib,1,7)),this.g.setIndex(new ua(r,1)),this.g.boundingSphere=new l(new K,1e6);let a=new L({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{...W,uCol:{value:mb.map(e=>new T().setHex(ub[e]))}},vertexShader:`${ra}attribute vec4 e;attribute float sl;uniform vec3 uCol[${mb.length}];varying vec4 k;varying vec3 c;varying float dist;void main(){
float kd=floor(e.y*.5);vec4 d=vec4(sign(e.x),abs(e.x),e.y - kd*2.,e.z);vec3 tan=vec3(sin(e.w),sl,cos(e.w));
vec3 p=position;float wob=d.z;p.y+=sin(d.w*.55+uTime*.8)*.10+sin(d.w*1.3 - uTime*1.1)*.05*(1.+wob*2.);vec3 v=normalize(cameraPosition - p);vec3 cr=cross(normalize(tan),v);cr*=clamp(cr.y*3.,-1.,1.);vec3 up=normalize(mix(vec3(0.,1.,0.),cr,.45+.3*sin(d.w*.35+uTime*.3)));float tw=.55+.45*sin(d.w*.42+uTime*.55);
p+=up*d.x*d.y*(.45+.75*tw);dist=length(cameraPosition - p);k=d;c=uCol[int(kd+.5)];gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`${ra}varying vec4 k;varying vec3 c;varying float dist;
#include <common>
void main(){float e=1. - abs(k.x);float n=texture2D(uNoise,vec2(k.w*.035 - uTime*.07,k.x*.11+k.w*.004)).r;float f=texture2D(uNoise,vec2(k.w*.012 - uTime*.035,k.x*.42)).b;float th=pow(f,5.)*1.7;float a=smoothstep(0.,.55,e)*(.16+th+smoothstep(.45,.8,n)*.45);float age=k.z;a*=pow(1. - age,1.5)*mix(1.,smoothstep(age*.85,age*.85+.35,n),.85);a*=smoothstep(2.2,8.,dist)*smoothstep(120.,60.,dist)*uScent;
gl_FragColor=vec4(c*(.42+th*1.2),min(1.,a*1.5));
#include <colorspace_fragment>
}`});this.mesh=new y(this.g,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=90,this.mesh.visible=!1,e.add(this.mesh)}add(e){let t=new gb(e);return this.trails.push(t),t}remove(e){e&&(this.trails=this.trails.filter(t=>t!==e))}drop(e,t,n,r=1.4){let i=e.pts[e.pts.length-1];i&&_(i.x-t,i.z-n)<r?i.t=this.time:(e.pts.push({x:t,y:U(t,n),z:n,t:this.time}),e.pts.length>400&&e.pts.shift())}lay(e,t,n,r,i=1.8){let a=0;for(let e=1;e<t.length;e++)a+=_(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]);let o=0;for(let s=1;s<t.length;s++){let[c,l]=t[s-1],[u,d]=t[s],f=_(u-c,d-l),p=Math.max(1,Math.round(f/i));for(let t=0;t<p;t++){let i=t/p,s=c+(u-c)*i+Math.sin((o+f*i)*.21)*1.2,m=l+(d-l)*i+Math.cos((o+f*i)*.17)*1.2;e.pts.push({x:s,y:U(s,m),z:m,t:this.time-(n+(r-n)*(o+f*i)/a)})}o+=f}}vis=new Float32Array(288);n=0;put(e,t,n,r){let i=this.vis,a=this.n++*4;i[a]=e,i[a+1]=t,i[a+2]=n,i[a+3]=r}slot(e){let t=this.slots,n=-1;for(let r=0;r<t.length;r++){if(t[r].own===e&&!t[r].hot)return r;n<0&&!t[r].own&&(n=r)}return n}wipe(e){let t=this.slots[e],n=e*fb*2*pb;t.own=null,t.hot=!1,t.n&&=(this.F.fill(0,n,n+t.n*2*pb),this.ib.addUpdateRange(n,t.n*2*pb),0)}flush(e){let t=this.vis,n=this.n;if(this.n=0,n<5)return;let r=this.slot(e);if(r<0)return;let i=this.F,a=this.slots[r],o=mb.indexOf(e.kind)*2;for(let e=0;e<3;e++)for(let e=0;e<2;e++)for(let r=1+e;r<n-1;r+=2){let e=r*4;t[e]=t[e]*.4+(t[e-4]+t[e+4])*.3,t[e+1]=t[e+1]*.4+(t[e-3]+t[e+5])*.3,t[e+2]=t[e+2]*.4+(t[e-2]+t[e+6])*.3}let s=e.phase*10,c=r*fb*2*pb,l=c,u=e.kind===`deer`||e.kind===`pup`?.3:e.kind===`hare`?.2:e.kind===`bear`?.75:.42;for(let e=0;e<n;e++){let r=e*4,a=Math.min(e+2,n-1)*4,l=Math.max(e-2,0)*4,d=t[a]-t[l],f=t[a+1]-t[l+1],p=t[a+2]-t[l+2];e&&(s+=_(t[r]-t[r-4],t[r+2]-t[r-2]));let m=Math.min(1,Math.min(e,n-1-e)/7+.02),h=t[r+3],g=u*(1+h*1.7),v=o+Math.min(1,h+(1-m)),y=Math.atan2(d,p),b=f/(_(d,p)||1);for(let e=-1;e<2;e+=2)i[c]=t[r],i[c+1]=t[r+1],i[c+2]=t[r+2],i[c+3]=e*g,i[c+4]=v,i[c+5]=s,i[c+6]=y,i[c+7]=b,c+=pb}let d=Math.max(a.n,Math.min(fb,n+1));for(let e=n;e<d;e++)for(let e=0;e<2;e++)i.copyWithin(c,c-16,c-pb),i[c+3]=0,c+=pb;a.own=e,a.hot=!0,a.n=n+1>fb?fb:n+1,this.ib.addUpdateRange(l,c-l),this.done++}update(e,t){if(this.time+=e,this.mesh.visible=W.uScent.value>.01,!this.mesh.visible)return;let n=this.trails,r=this.slots,i=++this.tick;for(let e=0;e<n.length;e++)n[e].seen=i;for(let e=0;e<r.length;e++)r[e].own&&r[e].own.seen!==i&&this.wipe(e);this.done=0;for(let e=0;e<n.length&&this.done<hb;e++)this.trace(n[this.at++%n.length],t);let a=0;for(let e=0;e<r.length;e++)r[e].own&&(a=e+1);this.g.setDrawRange(0,a*71*6),this.ib.updateRanges.length&&(this.ib.needsUpdate=!0)}trace(e,t){let n=W.uWind.value,r=1+W.uFog.value.z*2.2,i=this.vis,a=this.slots,o=db[e.kind]/r;this.n=0;for(let t=0;t<a.length;t++)a[t].own===e&&(a[t].hot=!1);for(let r=e.pts.length-1;r>=0;r--){let a=e.pts[r],s=e.fixed?0:(this.time-a.t)/o;if(s>=1)continue;let c=s*o*.028,l=a.x+n.x*c*.35+Math.sin(a.z*.3+a.t)*s*1.1,u=a.z+n.z*c*.35+Math.cos(a.x*.3+a.t)*s*1.1;if(_(l-t.x,u-t.z)>this.range){this.flush(e);continue}let d=(this.n-1)*4,f=d>=0?_(i[d]-l,i[d+2]-u):0;if(f>14)this.flush(e);else if(d>=0&&f>3){let e=Math.floor(f/1.8),t=i[d],n=i[d+1],r=i[d+2],o=i[d+3],c=Math.max(a.y,U(l,u))+.62+s*.5;for(let i=1;i<=e&&this.n<71;i++){let a=i/(e+1),d=t+(l-t)*a,f=r+(u-r)*a;this.put(d,Math.max(n+(c-n)*a,U(d,f)+.5),f,o+(s-o)*a)}}if(this.put(l,Math.max(a.y,U(l,u))+.62+s*.5,u,s),this.n>=fb){let t=i[284],n=i[285],r=i[286],a=i[287];this.flush(e),this.put(t,n,r,a)}}this.flush(e);for(let t=0;t<a.length;t++)a[t].own===e&&!a[t].hot&&this.wipe(t)}},e8={low:{pr:1,shadow:1024,half:22,trail:512,snow:1e3,near:13,mid:52,far:260,shells:[9,5,3],hero:3.1,aa:!1,grass:.6,cover:.6,tri:11e4},mid:{pr:1.35,shadow:1536,half:28,trail:1024,snow:1800,near:17,mid:60,far:360,shells:[12,7,4],hero:6,aa:!0,grass:.8,cover:1,tri:17e4},high:{pr:2,shadow:2048,half:34,trail:2048,snow:3e3,near:21,mid:68,far:430,shells:[14,7,3],hero:7,aa:!0,grass:1,cover:1.7,tri:196e3}},t8=class e{canvas;tier;r;scene=new pe;cam=new fe(52,1,.12,3600);sky;trail;terrain;forest;snow;puffs;scent;spring;frustum=new _a;prScale=1;pm=new gt;constructor(t,n){this.canvas=t,this.tier=n;let r=e8[n];e.fur(r),ot.a2c=r.aa,this.r=new g1({canvas:t,antialias:r.aa,powerPreference:`high-performance`}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.toneMapping=4,this.r.info.autoReset=!1,this.r.debug.checkShaderErrors=!1,ac(this.r,this.scene),this.resize(),addEventListener(`resize`,()=>this.resize())}static fur(e){ot.shells=e.shells,ot.dist[0]=e.hero,ot.cover=e.cover,ot.tri=e.tri}understory;names=[`spruce`,`twigs`,`grass`,`bark`,`birch`];previews=[];setup(e,t){return e.colorSpace=w,e.wrapS=e.wrapT=t===`bark`||t===`birch`?pa:lt,e.anisotropy=4,e}async load(e=e=>{}){let t=new rn,n=e8[this.tier],r=0,i=Promise.all(this.names.map(async n=>{for(let i=0;i<2;i++)try{let i=await en(t.loadAsync(`tex/`+n+`.webp`),4500);return e(20+ ++r*5),this.setup(i,n)}catch{}let i=new ho(new Uint8Array([95,102,104,255]),1,1);return i.needsUpdate=!0,this.setup(i,n)}));await M(0),x.stock(this.r,20),this.sky=new g3(this.r,this.scene),this.sky.setShadow(n.shadow,n.half),this.trail=new tt(n.trail,44),this.trail.prime(this.r),await M(0),this.terrain=new iv(this.scene,this.trail),await M(0),this.snow=new cb(this.scene,n.snow),this.puffs=new lb(this.scene),this.scent=new _b(this.scene),await M(0),this.r.compileAsync(this.scene,this.cam).catch(()=>{});let a=this.previews=await i,[o,s,c,l,u]=a;for(let e of a)this.r.initTexture(e),await M(0);e(50),this.spring=new hv(this.scene,c,l,this.puffs),await M(0),this.forest=await new tb(this.scene,this.r).plant({spruce:o,twigs:s,grass:c,bark:l,birch:u}),this.forest.dist={near:n.near,mid:n.mid,far:n.far,shadow:n.half+3},this.forest.density=n.grass,this.understory=new s3(this.scene,this.forest)}async upgrade(){let e=new e3().setWorkerLimit(2).detectSupport(this.r),t=()=>new Promise(e=>requestAnimationFrame(()=>e()));try{let n=this.names.map(async t=>{for(let n=0;n<2;n++)try{return this.setup(await en(e.loadAsync(`tex/`+t+`.ktx2`),12e3),t)}catch{}});for(let[e,r]of n.entries()){let n=await r;if(!n)continue;await t();let i=this.previews[e];this.r.initTexture(n),this.scene.traverse(e=>{for(let t of[e.material,e.customDepthMaterial])t&&!Array.isArray(t)&&`map`in t&&t.map===i&&(t.map=n)}),await this.forest.replaceTexture(i,n,t),i.dispose()}}finally{e.dispose(),this.previews=[]}}setTier(t){this.tier=t;let n=e8[t];e.fur(n),this.sky.setShadow(n.shadow,n.half),this.snow.setMax(n.snow),this.forest&&(this.forest.dist={near:n.near,mid:n.mid,far:n.far,shadow:n.half+3},this.forest.density=n.grass),this.resize()}resize(){let e=H.w=innerWidth,t=H.h=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio||1,e8[this.tier].pr)*this.prScale),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}prep(){ot.tanH=Math.tan(this.cam.fov*Math.PI/360),ot.asp=this.cam.aspect,ot.pxm=this.r.domElement.height/(2*ot.tanH),this.cam.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.pm.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse))}look2=null;shadowAt=new K(1/0,0,0);shadowSun=new K;shadowAge=0;render(e,t){this.tick(e,t);let n=this.r.shadowMap;this.shadowAge+=e;let r=!e||this.shadowAge>=.032||t.distanceToSquared(this.shadowAt)>.04||this.shadowSun.distanceToSquared(W.uSunDir.value)>4e-6;r&&(this.shadowAge=0,this.shadowAt.copy(t),this.shadowSun.copy(W.uSunDir.value)),n.autoUpdate=r;try{this.r.render(this.scene,this.cam)}finally{n.autoUpdate=!0}}async thaw(e){this.tick(0,e),await M(0);let t=this.scene.children.filter(e=>e.visible&&!e.isLight);for(let e of t)e.visible=!1;let n=this.r.shadowMap;try{this.r.render(this.scene,this.cam),n.autoUpdate=!1,await M(12);for(let e of t)e.visible=!0,this.r.render(this.scene,this.cam),e.visible=!1,await M(12)}finally{n.autoUpdate=!0;for(let e of t)e.visible=!0}}shade(){let e=this.scene,t=new cr(4,4),n=[],r=this.r.getRenderTarget(),i={0:1,1:0,2:2};return e.traverse(r=>{let a=r.material;if(!r.isMesh||!r.castShadow||Array.isArray(a))return;let o=r.customDepthMaterial||new it;o.side=a.shadowSide??i[a.side],o.map=a.map??null,o.alphaMap=a.alphaMap??null,o.alphaTest=a.alphaToCoverage?.5:a.alphaTest,r.material=o,this.r.setRenderTarget(t),n.push(this.r.compileAsync(r,this.cam,e)),r.material=a}),this.r.setRenderTarget(r),t.dispose(),Promise.all(n)}drift=new K;valley=!1;valleyTracks=!1;tick(e,t){if(W.uSite.value.x===3&&e>0){let n=W.uTime.value;if(Math.floor(n*3)!==Math.floor((n+e)*3)){let e=28+15*Math.cos(n*5.6),r=24*Math.sin(n*3.3);this.cam.getWorldDirection(this.drift);let i=t.x+e*this.drift.x+r*this.drift.z,a=t.z+e*this.drift.z-r*this.drift.x;this.puffs.emit(i,U(i,a)+.48,a,3.7,.4,-.55,3.75,2.3,8.7,.31)}}S(),W.uTime.value+=e,this.valley||this.spring.update(e),W.uFocus.value.copy(t),W.uFocus2.value.copy(this.look2||t),this.r.info.reset(),this.sky.update(e,t),(!this.valley||this.valleyTracks)&&this.trail.update(this.r,t.x,t.z,W.uFog.value.z),this.valley||this.forest.update(e,this.cam,this.frustum),this.snow.update(e),this.puffs.update(e),this.scent.update(e,this.cam.position)}},n8=class{r;busy=!1;pads=[];out=null;pb=null;pixels=new Uint8ClampedArray(258048);constructor(e){this.r=e}pad(e,t,n,r){let i=e.createTexture(),a=e.createFramebuffer();return e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,r,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),{t:i,f:a,w:t,h:n}}ready(e,t,n){let r=this.pads[0];if(!(r&&r.w>=t&&r.h>=n)){for(let t of[...this.pads,...this.out?[this.out]:[]])e.deleteFramebuffer(t.f),e.deleteTexture(t.t);this.pads=[this.pad(e,t,n,e.RGB8)];for(let r=t>>1,i=n>>1;r>40;r>>=1,i>>=1)this.pads.push(this.pad(e,r,i,e.RGBA8));this.out=this.pad(e,336,192,e.RGBA8)}}take(e,t,n,r){if(this.busy)return!1;let i=this.r.getContext(),a=i.drawingBufferWidth,o=i.drawingBufferHeight,s=Math.floor(a/o>n?o*n:a),c=Math.floor(s/n);if(s<2||c<2)return!1;t=Math.floor(t),i.activeTexture(i.TEXTURE0),i.disable(i.SCISSOR_TEST),this.ready(i,s,c);let l=this.pads,u=this.out;i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindTexture(i.TEXTURE_2D,l[0].t),i.copyTexSubImage2D(i.TEXTURE_2D,0,0,0,a-s>>1,o-c>>1,s,c);let d=l[0].f;for(let n=1;;n++){let r=s<=e*2||!l[n],a=r?e:s>>1,o=r?t:c>>1,f=r?u.f:l[n].f;if(i.bindFramebuffer(i.READ_FRAMEBUFFER,d),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,f),r?i.blitFramebuffer(0,0,s,c,0,o,a,0,i.COLOR_BUFFER_BIT,i.LINEAR):i.blitFramebuffer(0,0,s,c,0,0,a,o,i.COLOR_BUFFER_BIT,i.LINEAR),d=f,s=a,c=o,r)break}i.bindFramebuffer(i.FRAMEBUFFER,d);let f=!this.pb;this.pb??=i.createBuffer(),i.bindBuffer(i.PIXEL_PACK_BUFFER,this.pb),f&&i.bufferData(i.PIXEL_PACK_BUFFER,this.pixels.byteLength,i.STREAM_READ),i.readPixels(0,0,e,t,i.RGBA,i.UNSIGNED_BYTE,0);let p=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);i.flush(),i.bindBuffer(i.PIXEL_PACK_BUFFER,null),i.bindFramebuffer(i.FRAMEBUFFER,null),this.r.resetState(),this.busy=!0;let m=0,h=()=>{i.deleteSync(p),this.busy=!1},g=()=>{let n=i.clientWaitSync(p,0,0);if(n===i.WAIT_FAILED||i.isContextLost()||++m>400)return h();if(n===i.TIMEOUT_EXPIRED){setTimeout(g,24);return}let a=this.pixels.subarray(0,e*t*4);i.bindBuffer(i.PIXEL_PACK_BUFFER,this.pb),i.getBufferSubData(i.PIXEL_PACK_BUFFER,0,a),i.bindBuffer(i.PIXEL_PACK_BUFFER,null),h();let o=document.createElement(`canvas`);o.width=e,o.height=t,o.getContext(`2d`,{willReadFrequently:!0}).putImageData(new ImageData(a,e,t),0,0),r(o)};return setTimeout(g,40),!0}},r8=class{canvas;swapped=!1;onAction;onTarget;onGrab;taps=new Map;stickSide(e){return e<H.w/2!==this.swapped}get holding(){return!!this.stick}contacts=new Set;get busy(){return!!(this.contacts.size||this.stick||this.look||this.keys.size)}mx=0;my=0;mag=0;lookX=0;lookY=0;pressed=new Set;order=null;enabled=!0;touched=!1;dragLook=0;keys=new Set;stick=null;look=null;cmd=null;scentIds=new Set;paws=new Set;pawCancel=0;get pawDown(){return this.paws.size>0||this.keys.has(` `)}scentKey=!1;autoScent=!1;scentRelease=0;stickCancel=0;get manualScent(){return this.scentKey||this.scentIds.size>0}get scent(){return this.manualScent||this.autoScent}set scent(e){this.scentKey=e}clearScent(){this.scentIds.clear(),this.autoScent=this.scentKey=!1,this.scentRelease++,this.el.querySelector(`[data-act=scent]`)?.classList.remove(`hit`)}kept=null;cur={x:0,y:0};get cmding(){return!!this.cmd}grabs=0;option=null;el;knob;ring;sens=1;onAny=null;constructor(e,t){this.canvas=t,this.el=e,this.ring=e.querySelector(`.stick`),this.knob=e.querySelector(`.knob`);let n=e=>!this.enabled||this.contacts.size>=2&&!this.contacts.has(e.pointerId)?!1:(this.contacts.add(e.pointerId),!0),r=e=>this.contacts.delete(e.pointerId);addEventListener(`pointerdown`,n,!0),addEventListener(`pointerup`,r,!0),addEventListener(`pointercancel`,r,!0),addEventListener(`blur`,()=>this.contacts.clear()),t.addEventListener(`pointerdown`,e=>{n(e)&&(this.onAny?.(),e.pointerType===`touch`&&(this.touched=!0),window.parent&&window.parent!==window&&e.clientX<=28&&Math.abs(e.clientY-H.h/2)<=29||(this.taps.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.stickSide(e.clientX)&&!this.stick?this.grab(e):this.look||={id:e.pointerId,x:e.clientX,y:e.clientY},this.canvas.setPointerCapture?.(e.pointerId)))}),t.addEventListener(`pointermove`,e=>this.move(e));for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,e=>this.up(e));t.addEventListener(`contextmenu`,e=>e.preventDefault()),e.querySelectorAll(`[data-act]`).forEach(t=>{let i=t.dataset.act;t.addEventListener(`pointerdown`,r=>{r.preventDefault(),r.stopPropagation(),n(r)&&(this.onAny?.(),t.classList.add(`hit`),t.setPointerCapture(r.pointerId),i===`pounce`&&this.onAction?this.onAction():(i===`pounce`&&this.paws.add(r.pointerId),i===`scent`?this.scentIds.add(r.pointerId):i===`cmd`?(this.option=null,this.cmd={id:r.pointerId,x:r.clientX,y:r.clientY},e.classList.toggle(`picked`,e.classList.contains(`cmdopen`)),e.classList.add(`cmdopen`)):this.pressed.add(i)))}),t.addEventListener(`pointermove`,e=>{i===`cmd`&&this.cmd?.id===e.pointerId&&this.hover(e.clientX-this.cmd.x,e.clientY-this.cmd.y)});let a=n=>{if(r(n),i===`pounce`&&this.onAction)t.classList.remove(`hit`);else{if(i===`pounce`){if(!this.paws.delete(n.pointerId)||this.pawDown)return;n.type===`pointerup`?this.pressed.add(`lift`):this.pawCancel++}if(i===`scent`){if(!this.scentIds.delete(n.pointerId)||this.scentIds.size)return;this.manualScent||this.scentRelease++}if(t.classList.remove(`hit`),i===`cmd`&&this.cmd?.id===n.pointerId){let t=this.pick(n.clientX-this.cmd.x,n.clientY-this.cmd.y);t&&n.type===`pointerup`&&(this.order=t),this.cmd=null,e.classList.toggle(`cmdopen`,!t&&n.type===`pointerup`&&!e.classList.contains(`picked`)),e.classList.remove(`picked`),this.hover(0,0)}}};t.addEventListener(`pointerup`,a),t.addEventListener(`pointercancel`,a),t.addEventListener(`lostpointercapture`,a)});for(let t of e.querySelectorAll(`[data-ord]`)){let i=()=>this.enabled&&!this.cmd&&(e.classList.contains(`cmdopen`)||e.classList.contains(`demo`));t.addEventListener(`pointerdown`,e=>{i()&&!this.option&&n(e)&&(e.preventDefault(),this.onAny?.(),t.setPointerCapture(e.pointerId),this.option={id:e.pointerId,item:t,x:e.clientX,y:e.clientY})});let a=e=>{r(e),this.option?.id===e.pointerId&&(this.option=null)};t.addEventListener(`pointercancel`,a),t.addEventListener(`lostpointercapture`,a),t.addEventListener(`pointerup`,n=>{r(n);let a=this.option;if(!a||a.id!==n.pointerId||a.item!==t||(this.option=null,!i()||_(n.clientX-a.x,n.clientY-a.y)>28))return;let o=t.getBoundingClientRect();n.clientX<o.x||n.clientX>o.x+o.width||n.clientY<o.y||n.clientY>o.y+o.height||(n.preventDefault(),this.order=t.dataset.ord,e.classList.remove(`cmdopen`))})}addEventListener(`keydown`,e=>{if(e.repeat)return;this.onAny?.();let t=e.key.toLowerCase();if(this.keys.add(t),!this.enabled)return;t===` `&&(this.onAction?this.onAction():this.pressed.add(`pounce`),e.preventDefault()),t===`c`&&this.pressed.add(`stalk`),t===`h`&&this.pressed.add(`howl`),(t===`escape`||t===`p`)&&this.pressed.add(`pause`),t===`m`&&this.pressed.add(`map`),t===`q`&&(this.scent=!0);let n={1:`drive`,2:`flank`,3:`ambush`,4:`follow`}[t];n&&(this.order=n)}),addEventListener(`keyup`,e=>{let t=e.key.toLowerCase();this.keys.delete(t)&&t===` `&&!this.pawDown&&!this.onAction&&this.pressed.add(`lift`),t===`q`&&(this.scent=!1,this.manualScent||this.scentRelease++)}),addEventListener(`blur`,()=>{this.reset(),this.forget()})}back(){let e=this.kept;this.kept=null,e&&!this.stick&&this.enabled&&(this.grabs++,this.stick={id:e.id,x:e.x,y:e.y},this.ring.style.left=e.x+`px`,this.ring.style.top=e.y+`px`,this.ring.classList.add(`on`),this.push(e.cx,e.cy))}forget(){this.kept=null,this.contacts.clear()}home(){this.grabs++,this.ring.classList.remove(`on`,`dash`),this.knob.style.transform=``,this.ring.style.left=this.ring.style.top=``}reset(){this.taps.clear(),this.stickCancel++,this.pawCancel++,this.option=null,this.stick&&(this.kept={...this.stick,cx:this.cur.x,cy:this.cur.y}),this.keys.clear(),this.paws.clear(),this.stick=this.look=this.cmd=null,this.clearScent(),this.lookX=this.lookY=this.mx=this.my=this.mag=0,this.home(),this.el.classList.remove(`cmdopen`,`picked`),this.hover(0,0);for(let e of this.el.querySelectorAll(`.btns .hit`))e.classList.remove(`hit`);this.pressed.clear(),this.order=null}calm(){this.taps.clear(),this.option=null,this.clearScent(),this.pressed.clear(),this.order=null,this.cmd=null,this.el.classList.remove(`cmdopen`,`picked`),this.hover(0,0),this.lookX=this.lookY=0}grab(e){this.onGrab?.(),this.kept=null,this.grabs++,this.cur={x:e.clientX,y:e.clientY},this.stick={id:e.pointerId,x:e.clientX,y:e.clientY},this.ring.style.left=e.clientX+`px`,this.ring.style.top=e.clientY+`px`,this.ring.classList.add(`on`)}pick(e,t){return _(e,t)<26?null:Math.abs(e)>Math.abs(t)?e<0?`flank`:`ambush`:t<0?`drive`:`follow`}hovered=null;hover(e,t){let n=this.pick(e,t);n!==this.hovered&&(this.hovered=n,this.el.querySelectorAll(`[data-ord]`).forEach(e=>e.classList.toggle(`sel`,e.dataset.ord===n)))}push(e,t){let n=this.stick;this.cur={x:e,y:t};let r=e=>44/Math.max(14,Math.min(44,(e-6)/1.25)),i=e-n.x,a=t-n.y,o=i*r(i<0?n.x:H.w-n.x),s=a*r(a<0?n.y:H.h-n.y),c=_(o,s),l=Math.min(1.32,c/44);this.mag=c<4?0:l,this.mx=c?o/c:0,this.my=c?-s/c:0;let u=Math.min(c,55);this.knob.style.transform=`translate(${c?o/c*u:0}px,${c?s/c*u:0}px)`,this.ring.classList.toggle(`dash`,l>1.18)}move(e){let t=this.taps.get(e.pointerId);if(t&&_(t.x-e.clientX,t.y-e.clientY)>12&&this.taps.delete(e.pointerId),this.kept?.id===e.pointerId)this.kept.cx=e.clientX,this.kept.cy=e.clientY;else if(!this.stick&&this.enabled&&e.pointerType===`touch`&&e.buttons&&this.look?.id!==e.pointerId&&this.taps.has(e.pointerId)&&this.stickSide(e.clientX)&&this.grab(e),this.stick?.id===e.pointerId)this.push(e.clientX,e.clientY);else if(!this.onTarget&&this.look?.id===e.pointerId){let t=e.clientX-this.look.x,n=e.clientY-this.look.y;this.lookX+=t,this.lookY+=n,this.dragLook+=_(t,n),this.look.x=e.clientX,this.look.y=e.clientY}}up(e){let t=this.taps.get(e.pointerId);this.contacts.delete(e.pointerId),this.taps.delete(e.pointerId),this.enabled&&t&&e.type===`pointerup`&&_(t.x-e.clientX,t.y-e.clientY)<14&&this.onTarget?.(t.x,t.y),this.kept?.id===e.pointerId&&(this.kept=null),this.stick?.id===e.pointerId&&(e.type!==`pointerup`&&this.stickCancel++,this.stick=null,this.mx=this.my=this.mag=0,this.home()),this.look?.id===e.pointerId&&(this.look=null)}poll(){if(this.stick)return;let e=this.keys,t=(e.has(`d`)||e.has(`arrowright`)?1:0)-(e.has(`a`)||e.has(`arrowleft`)?1:0),n=(e.has(`w`)||e.has(`arrowup`)?1:0)-(e.has(`s`)||e.has(`arrowdown`)?1:0),r=_(t,n);!r||!this.enabled?this.fake||(this.mag=0):(this.mx=t/r,this.my=n/r,this.mag=e.has(`shift`)?1.3:e.has(`alt`)?.4:.95)}fake=!1;take(e){let t=this.pressed.has(e);return this.pressed.delete(e),t}takeOrder(){let e=this.order;return this.order=null,e}},i8={},a8={m_calm:80.9,m_storm:76.9,m_hunt:76.9,m_den:82.5,m_tundra:78.5,m_gorge:68.2,m_spring:82.1},o8={calm:[`m_calm`],tense:[`m_tundra`,`m_hunt`],hunt:[`m_hunt`],storm:[`m_storm`],den:[`m_den`,`m_calm`],tundra:[`m_tundra`],gorge:[`m_gorge`,`m_storm`],bear:[`m_storm`],chase:[`m_gorge`,`m_hunt`],spring:[`m_spring`,`m_calm`]},s8={wind:19.5,blizzard:19.5,forest:24,river:12.5,birds:21},c8=a8,l8=class e{ctx=null;buf=new Map;master;music;fx;loops=new Map;want=new Map;vol={music:.7,fx:.9,voice:.9};hasVoice=Object.keys(i8).length>0;voice;talk=null;vbuf=new Map;ear=new K;right=new K(1,0,0);lastStep=0;ready=!1;played={};raw=new Map;static NAMES=`step1.step2.step3.deep1.deep2.ice1.ice2.howl1.howl2.howl3.howl4.growl.roar.yelp.pupcry.snort.icecrack.icebreak.thump.whoosh.sniff.chime.bark.caw.flap.wind.blizzard.forest.river.pant.splash.birds`.split(`.`);open(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;this.ctx=window.__ac||new e,this.master=this.ctx.createGain();let t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=3,this.master.connect(t),t.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.fx=this.ctx.createGain(),this.music.connect(this.master),this.fx.connect(this.master),this.voice=this.ctx.createGain(),this.voice.connect(this.master),this.setVol()}dec=null;decode(){return this.dec||=(async()=>{this.open();let t=[`step1`,`step2`,`step3`,`chime`,`bark`,...e.NAMES.slice(3).filter(e=>e!==`chime`&&e!==`bark`)],n=[],r=async()=>{for(let e=t.shift();e;e=t.shift()){try{await this.sfx(e)}catch(t){console.warn(`audio`,e,t),n.push(e)}await new Promise(e=>setTimeout(e,12))}};await Promise.all([r(),r()]),this.ready=!0;for(let[e,t]of this.want)this.loop(e,t,.1);n.length&&this.retry(n),this.swap(1.2)})()}async sfx(e){let t=await this.bytes(e);try{this.buf.set(e,await this.ctx.decodeAudioData(t.slice(0)))}catch(t){throw this.raw.delete(e),t}}async retry(e){for(let t of[5,15,45]){await new Promise(e=>setTimeout(e,t*1e3));let n=[];for(let t of e)try{await this.sfx(t),this.want.has(t)&&this.loop(t,this.want.get(t),1)}catch{n.push(t)}if(!(e=n).length)return}}async start(){this.open(),this.ctx.state!==`running`&&this.ctx.state!==`closed`&&await this.ctx.resume().catch(()=>0)}setVol(){this.ctx&&(this.music.gain.value=this.vol.music*.8,this.fx.gain.value=this.vol.fx,this.voice.gain.value=this.vol.voice*1.1)}async speak(e){let t=i8[e];if(!this.ctx||!t||this.vol.voice<=0)return;this.vbuf.has(t)||this.vbuf.set(t,fetch(`audio/v/${t}.mp3`).then(e=>e.arrayBuffer()).then(e=>this.ctx.decodeAudioData(e)).catch(()=>null));let n=performance.now(),r=await this.vbuf.get(t);if(!r||performance.now()-n>900||this.ctx.state!==`running`)return;try{this.talk?.stop()}catch{}let i=this.talk=this.ctx.createBufferSource();i.buffer=r,i.connect(this.voice),i.start(),this.played[`v:`+t]=1;let a=this.music.gain,o=this.ctx.currentTime,s=this.vol.music*.8;a.cancelScheduledValues(o),a.setTargetAtTime(s*.45,o,.15),a.setTargetAtTime(s,o+r.duration+.2,.5)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}live=0;play(e,t=1,n=1,r=0,i=0){this.played[e]=(this.played[e]||0)+1;let a=this.buf.get(e);if(!this.ctx||!a||this.ctx.state!==`running`||this.live>=(e===`chime`||e===`pupcry`||t>=.5?22:16))return;this.live++;let o=this.ctx.createBufferSource();o.buffer=a,o.playbackRate.value=n;let s=this.ctx.createGain();s.gain.value=t;let c=o;if(i){let e=this.ctx.createBiquadFilter();e.type=`lowpass`,e.frequency.value=i,c.connect(e),c=e}c.connect(s);let l=this.ctx.createStereoPanner?.();l?(l.pan.value=Math.max(-1,Math.min(1,r)),s.connect(l),l.connect(this.fx)):s.connect(this.fx),o.onended=()=>{this.live--},o.start()}at(e,t,n=1,r=1,i=26){let a=t.x-this.ear.x,o=t.z-this.ear.z,s=_(a,o),c=n/(1+(s/i)**1.6*3);c<.012||this.play(e,c,r,s>.5?(a*this.right.x+o*this.right.z)/s*Math.min(1,s/6)*.8:0,s>20?Math.max(900,9e3-s*70):0)}loop(e,t,n=1.5){if(this.want.set(e,t),!this.ctx||!this.ready)return;let r=this.loops.get(e);if(!r){if(t<=0)return;let n=this.buf.get(e);if(!n)return;let i=this.ctx.createBufferSource(),a=this.ctx.createGain();i.buffer=n,i.loop=!0,i.loopStart=.08,i.loopEnd=.08+s8[e],a.gain.value=0,i.connect(a),a.connect(this.fx),i.start(0,Math.random()*s8[e]),r={g:a,s:i,v:0},this.loops.set(e,r)}if(Math.abs(r.v-t)<.01)return;r.v=t;let i=this.ctx.currentTime;r.g.gain.cancelScheduledValues(i),r.g.gain.setValueAtTime(r.g.gain.value,i),r.g.gain.linearRampToValueAtTime(t,i+n)}mood(e){this.now=e;let t=e&&o8[e].find(e=>e in c8)||``;(t!==this.tune||this.cue?.n!==t&&this.ready)&&(this.tune=t,this.ready&&this.swap(e===`calm`||e===`den`?3.2:1.6))}now=``;tune=``;cue=null;bytes(e){let t=this.raw.get(e);return t||((t=en(fetch(`audio/${e}.mp3`).then(t=>{if(!t.ok)throw Error(e);return t.arrayBuffer()}),15e3)).catch(()=>this.raw.delete(e)),this.raw.set(e,t)),t}async swap(e,t=!0){let n=this.tune,r=this.ctx,i=this.cue;if(i?.n===n)return;let a=()=>{if(!i||this.cue===i)return;let t=r.currentTime;i.g.gain.cancelScheduledValues(t),i.g.gain.setValueAtTime(i.g.gain.value,t),i.g.gain.linearRampToValueAtTime(0,t+e),i.s.stop(t+e+.1),i.s.onended=()=>i.g.disconnect()},o;if(!n){this.cue=null,a();return}try{o=await new OfflineAudioContext(2,1,32e3).decodeAudioData((await this.bytes(n)).slice(0))}catch(r){console.warn(`music`,n,r),this.raw.delete(n),t&&setTimeout(()=>{this.tune===n&&this.swap(e,!1)},3e3);return}if(this.tune!==n||this.cue!==i)return;let s=r.createBufferSource(),c=r.createGain();s.buffer=o,s.loop=!0,s.loopStart=.15,s.loopEnd=.15+c8[n],c.gain.value=0,s.connect(c),c.connect(this.music),s.start(0,.15),c.gain.linearRampToValueAtTime(.82,r.currentTime+e),this.cue={n,g:c,s},this.played[n]=1,a()}step(e,t,n,r){let i=performance.now();if(i-this.lastStep<28)return;this.lastStep=i;let a=e.kind===`bear`?2:e.kind===`musk`?1.7:e.kind===`hare`?.22:e.kind===`pup`?.3:e.kind===`wolf`?.7:1.1;this.at(r===`ice`?`ice`+(1+(Math.random()*2|0)):r===`deep`?`deep`+(1+(Math.random()*2|0)):`step`+(1+(Math.random()*3|0)),t,(.16+Math.min(.3,n*.03))*a*(r===`grass`?.45:1),(.9+Math.random()*.25)/Math.sqrt(a)*(r===`grass`?.62:1),9)}howl(e,t=1){this.at(`howl`+(1+(Math.random()*4|0)),e.pos,t,e.voice*(.96+Math.random()*.08),70)}},u8=[1,.93,.86,.79,.72,.66,.6],d8=class{free=new URLSearchParams(location.search).has(`uncap`);eco=!1;lock=!1;floor=!1;calm=!1;at=0;last=0;lastRaf=0;due=0;gap=new Float32Array(24);gi=0;hz=16.7;n=0;late=0;sum=0;cpu=0;bad=0;good=0;wait=14;tried=!1;fps=60;get scale(){return this.free?1:u8[this.at]*(this.eco?.8:1)}get T(){return this.calm?50:this.eco||this.lock?1e3/30:1e3/60}tick(e){let t=e-this.lastRaf;if(this.lastRaf=e,t>0&&t<100&&(this.gap[this.gi++%24]=t,this.gi%24==0&&(this.hz=this.mid())),!this.free){let t=this.T;if(e<this.due-this.hz*.45)return-1;let n=e-this.due;this.due=Math.abs(n)<this.hz*.3||n>t?e+t:this.due+t}let n=this.last?e-this.last:1e3/60;return this.last=e,n/1e3}mid(){let e=this.gap;for(let t=0;t<24;t++){let n=0;for(let r=0;r<24;r++)(e[r]<e[t]||e[r]===e[t]&&r<t)&&n++;if(n===11)return e[t]}return this.hz}rest(){this.last=this.lastRaf=this.due=0,this.clear()}clear(){this.n=this.late=this.sum=this.cpu=0}watch(e,t){if(e>.5)return this.clear(),null;let n=this.T/1e3;if(this.n++,this.sum+=e,this.cpu+=t,e>n*1.45&&this.late++,this.sum<1)return null;this.fps=this.n/this.sum;let r=this.late/this.n,i=this.fps<.72/n,a=this.cpu/this.n>n*1e3*.75;if(this.clear(),this.free||this.calm)return null;if(r>.12||this.fps<.9/n)return this.good=0,++this.bad<2?null:(this.bad=0,this.tried&&=(this.wait=Math.min(600,this.wait*2),!1),!a&&this.at<u8.length-1?(this.at=Math.min(u8.length-1,this.at+(i?2:1)),`res`):!this.floor&&!this.eco?(this.at=Math.min(this.at,2),`down`):!this.lock&&!this.eco?(this.lock=!0,this.at=Math.min(this.at,2),this.wait=Math.max(this.wait,90),`res`):null);if(this.bad=0,r>.03)return this.good=0,null;if(++this.good>8&&(this.tried=!1),this.good<this.wait)return null;if(this.good=0,this.at>0)this.at--;else if(this.lock)this.lock=!1,this.at=3;else return null;return this.tried=!0,`res`}reset(){this.at=0,this.lock=this.tried=!1,this.bad=this.good=0,this.clear()}},f8=`
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }`,p8=(e,t)=>{let n=new us(new Float32Array(e*t),t);return n.setUsage(I),n},m8=class{mesh;st;constructor(e,t){let n=[],r=[],i=[],a=[[.34,.003,.004,.045],[.265,.017,.02,.055],[.215,.043,.046,.062],[.13,.046,.052,.035],[.03,.07,.074,0],[-.09,.066,.066,-.004],[-.21,.034,.03,.004],[-.44,.072,.005,-.012]];for(let[e,t,i,o]of a)for(let a=0;a<7;a++){let s=a/7*6.2832;n.push(Math.cos(s)*t,o+Math.sin(s)*i,e),r.push(0)}for(let e=0;e<a.length-1;e++)for(let t=0;t<7;t++){let n=e*7+t,r=e*7+(t+1)%7;i.push(n,r,n+7,r,r+7,n+7)}for(let e of[-1,1]){let t=n.length/3;for(let t=0;t<=6;t++){let i=t/6,a=1-i*i*.55;n.push(0,.035,.1*a-i*.02,0,.03,-.15*a-i*.03+(t%2?.018:-.012)*i),r.push(e*Math.max(i,.001),e*Math.max(i,.001))}for(let e=0;e<6;e++){let n=t+e*2;i.push(n,n+1,n+2,n+1,n+3,n+2)}}let o=new et;o.setAttribute(`position`,new J(n,3)),o.setAttribute(`w`,new J(r,1)),o.setIndex(i),this.st=p8(t,3),o.setAttribute(`st`,this.st);let s=new L({side:2,uniforms:{...W},vertexShader:`${ra}attribute float w;attribute vec3 st;varying vec3 wp;void main(){vec3 p=position;float s=abs(w),d=sign(w),op=st.x;
if(s > 0.){float f=sin(st.y)*st.z+.12,f2=sin(st.y - .9)*st.z*1.25+.05,u=min(s/.45,1.),v=max((s - .45)/.55,0.);p.x=d*(.052+op*(u*.24*cos(f)+v*.34*cos(f2)));p.y+=op*(u*.24*sin(f)+v*.34*sin(f2))-(1. - op)*s*.02;p.z -=op*v*.09+(1. - op)*s*.20;}
vec4 q=instanceMatrix*vec4(p,1.);wp=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`${ra}varying vec3 wp;
#include <common>
void main(){vec3 V=normalize(cameraPosition - wp),N=normalize(cross(dFdx(wp),dFdy(wp)));N*=sign(dot(N,V)+1e-4);float f=pow(1. - max(dot(N,V),0.),3.);vec3 R=reflect(-V,N);
vec3 c=vec3(.012,.013,.019)*uSnowCol+mix(uHor,uZen,.4)*(.025+f*.16)+uSunCol*(max(dot(N,uSunDir),0.)*.02+pow(max(dot(R,uSunDir),0.),18.)*.22);gl_FragColor=vec4(applyFog(c,wp,cameraPosition),1.);${f8}`});this.mesh=new ls(o,s,t),this.mesh.instanceMatrix.setUsage(I),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}flush(e){this.mesh.count=e,this.mesh.visible=e>0,this.mesh.instanceMatrix.needsUpdate=!0,this.st.needsUpdate=!0}},h8=class{mesh;st;constructor(e,t){let n=11,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296,i=[],a=[],o=[],s=[],c=[.3,.68,1.18].map((e,t)=>Array.from({length:9},(n,i)=>{let a=(i+t%2*.5+(r()-.5)*.5)/9*6.2832,o=e*(t===2?1:1+(r()-.5)*.34);return[Math.cos(a)*o,Math.sin(a)*o]})),l=(e,t=0)=>{let n=e.reduce((e,t)=>e+t[0],0)/e.length,c=e.reduce((e,t)=>e+t[1],0)/e.length,l=r(),u=i.length/3;i.push(n,0,c),a.push(n,c,l,t),o.push(0);for(let r of e)i.push(r[0],0,r[1]),a.push(n,c,l,t),o.push(1);for(let t=0;t<e.length;t++)s.push(u,u+1+(t+1)%e.length,u+1+t)};l(Array.from({length:20},(e,t)=>[Math.cos(t/20*6.2832)*1.14,Math.sin(t/20*6.2832)*1.14]),1);for(let e=0;e<9;e++){let t=(e+1)%9;l([[0,0],c[0][e],c[0][t]]);for(let n=0;n<2;n++)l([c[n][e],c[n+1][e],c[n+1][t],c[n][t]])}let u=new et;u.setAttribute(`position`,new J(i,3)),u.setAttribute(`cell`,new J(a,4)),u.setAttribute(`e`,new J(o,1)),u.setIndex(s),this.st=p8(t,2),u.setAttribute(`st`,this.st);let d=new L({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...W},vertexShader:`${ra}attribute vec4 cell;attribute float e;attribute vec2 st;varying vec3 wp,nn;varying vec2 lp;varying vec4 k;void main(){vec3 p=position,n=vec3(0.,1.,0.);float s=cell.z,t=st.y;lp=p.xz;k=vec4(e,cell.w,st.x,t);
if(cell.w < .5){p.y=.012;if(t > 0.){vec3 q=p - vec3(cell.x,.012,cell.y);float v=1.2+s*2.1,T=v/4.9,a=min(t/T,1.),ph=s*40.;float an=mix((s - .5)*9.,0.,a)*step(a,.999)+(fract(s*7.3)- .5)*.5*a;vec3 ax=vec3(cos(ph),0.,sin(ph));q*=1. - .16*a;q=q*cos(an)+cross(ax,q)*sin(an)+ax*dot(ax,q)*(1. - cos(an));n=n*cos(an)+cross(ax,n)*sin(an);
p=vec3(cell.x,.012,cell.y)*vec3(1.+(.08+.22*s)*a,1.,1.+(.08+.22*s)*a)+q;p.y+=t < T ? v*t - 4.9*t*t : sin(uTime*1.4+s*30.)*.004;}}
vec4 w=instanceMatrix*vec4(p,1.);wp=w.xyz;nn=mat3(instanceMatrix)*n;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`${ra}varying vec3 wp,nn;varying vec2 lp;varying vec4 k;
#include <common>
void main(){float n=texture2D(uNoise,wp.xz*.21).r,n2=texture2D(uNoise,wp.xz*.83).g,r=length(lp)+(n - .5)*.30+.05;vec3 V=normalize(cameraPosition - wp),N=normalize(nn);N*=sign(dot(N,V)+1e-4);N=normalize(N+vec3(n2 - .5,0.,n - .5)*.16);
vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 sky=mix(hazeCol(R),uZen,smoothstep(.0,.7,R.y));float F=.05+.95*pow(1. - max(dot(N,V),0.),5.),sun=pow(max(dot(R,uSunDir),0.),160.);vec3 L=uSnowCol*.55+uSunCol*.30*max(uSunDir.y,.1);vec3 c;float a,v1=texture2D(uNoise,wp.xz*.37+.31).r,v2=texture2D(uNoise,wp.xz*.55+.7).g;
if(k.y > .5){if(k.w <=0.)discard;c=vec3(.015,.045,.065)*L+sky*F*.8+uSunCol*sun;a=smoothstep(1.,.90,r);}
else{c=mix(vec3(.035,.16,.24),vec3(.34,.60,.74),smoothstep(.10,.95,r+(n2 - .5)*.5))*L;c+=smoothstep(.62,.74,n2)*.10*L;
c=mix(c,vec3(.86,.94,1.)*L*1.1,(smoothstep(.022,.004,abs(v1 - .5))*.42+smoothstep(.018,.003,abs(v2 - .47))*.30)*smoothstep(1.02,.7,r));c=mix(c,vec3(.93,.97,1.)*L*1.35,smoothstep(.66,.92,r+(n2 - .5)*.3)*(k.w > 0. ? .28 : .62));
c=mix(c,sky,F*.7+.10)+uSunCol*sun*.8;float on=step(.01,k.z)*smoothstep(k.z*1.5+.02,k.z*1.5 - .4,length(lp)),rim=smoothstep(.76 - k.z*.08,.92,k.x+(n2 - .5)*.10)*on,core=smoothstep(.915 - k.z*.035,.965,k.x+(n2 - .5)*.04)*on;c=mix(c,vec3(.95,.99,1.)*(L+.14),rim*.85);c=mix(c,vec3(.006,.022,.036)*L,core*.94*smoothstep(.10,0.,k.w));
a=smoothstep(1.,.88,r)*.95;if(k.w > 0.)a=step(r,.97)*.96;}
if(a < .01)discard;gl_FragColor=vec4(applyFog(c,wp,cameraPosition),a);${f8}`});this.mesh=new ls(u,d,t),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=6,e.add(this.mesh)}flush(e){this.mesh.count=e,this.mesh.visible=e>0,this.mesh.instanceMatrix.needsUpdate=!0,this.st.needsUpdate=!0}},g8=[[-145,-278],[-175,-257],[-197,-220],[-185,-186],[-198,-147],[-177,-114],[-208,-78],[-220,-47],[-254,-12],[-261,21],[-241,37],[-196,37],[-164,79],[-124,99],[-111,139],[-130,180],[-107,216]].map(([e,t])=>({x:e,z:t})),_8=g8.length-1,ex=[0,2,5,7,9,13,15],tx=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),nx=e=>{let t=V(e,0,1);return t*t*(3-2*t)},rx=[[1.78,.42],[.16,1.35],[-1.63,.74],[-1.36,-.55],[1.16,-.69]],ix=class extends c0{title=sr.raven.name;index=0;flock;wing=new C;distant=new C;bird=this.wing.position;center=new K;target=new K;bear;deer;family=[];warning=0;cry=0;heading=0;from=0;rise=0;dust=0;descentStart=new K;constructor(e,t){super(e),this.T=t,this.flock=new m8(e.stage.scene,6)}get feat(){return this.index}get searching(){return this.step===`seekBird`}lead(){return this.searching?this.center:g8[Math.min(_8,this.index+1)]}act(){return this.searching?`raven`:this.step===`uncover`?`dig`:null}start(e){let t=this.g,n=X.run,r=n.raven;this.dress(this.T),t.hud.unlock([`pause`,`pounce`]),t.hud.vitals(1,1,1,0,0),t.hud.foe(!1),this.index=V(e,0,_8);let i=g8[this.index],a=g8[Math.min(_8,this.index+1)];this.heading=this.index===_8?tx(g8[_8-1],i):tx(i,a),this.index===7&&!r?.following&&(this.heading=tx(g8[6],i));let o=r?.x??(this.index===_8?i.x-1.1:i.x),s=r?.z??(this.index===_8?i.z-1.65:i.z);n.party=t.crew(),t.team(n.party,o,s,this.heading),this.family.push(...t.mates);let c=X.pack.filter(e=>e.stage===0);for(let e=0;e<2;e++){let n=new gs(t.env,`pup`,c[e]?.coat||(e?`pup`:`iron`),e?.61:.57),r=this.heading+(e?1:-1)*1.16;n.place(o+Math.sin(r)*1.33,s+Math.cos(r)*1.33,r+Math.PI),n.a.lit=.46,this.family.push(n),t.extra.push(n)}this.bear=new gs(t.env,`bear`,`bear`,1.12),this.bear.place(-226,-30,2.6),this.deer=new gs(t.env,`deer`,`deer`,.92),this.deer.place(g8[_8].x,g8[_8].z,1.36),this.deer.alive=!1,this.deer.pose({side:1}),t.extra.push(this.bear,this.deer),e>=9&&t.stage.sky.set(`morning`),this.arrive(!!r?.following),this.weather(),this.fly(0),this.snowCover(),!e&&!r&&t.sound.play(`pupcry`,.6,1.09)}arrive(e=!1){let t=this.g,n=t.player;if(this.index===7&&t.stage.understory?.place(`drift`,g8[7],tx(g8[7],g8[8])),this.index===8&&t.stage.understory?.clear(),this.index===_8){this.go(`uncover`),n.wantSpeed=0,n.face(this.deer.pos);return}if(e||!ex.includes(this.index)){this.go(`followBird`);return}this.go(`seekBird`),n.wantSpeed=0;let r=this.from=this.index===7?tx(n.pos,this.bear.pos):tx(n.pos,g8[this.index+1]);this.center.set(n.pos.x+Math.sin(r)*10,n.pos.y+3.15,n.pos.z+Math.cos(r)*10),n.face(this.center),t.sound.play(`caw`,.66,1.04),this.cry=5,this.index===7&&t.sound.at(`growl`,this.bear.pos,.82,.82,48)}progress(){let e=X.run;if(!e||e.T!==this.T||e.cp===99)return;let{x:t,z:n}=this.g.player.pos;e.cp=this.index,e.stat={...this.stat},e.raven={x:t,z:n,following:this.step===`followBird`||this.step===`sky`,waiting:!!this.g.guide?.awaitInput}}onAct(){let e=this.g,t=this.act();t&&(e.coach.lending||e.coach.did(t,!0),t===`dig`?this.finale():(this.go(`sky`),e.hud.cine(!0),e.input.calm(),e.sound.play(`flap`,.82,.87),e.buzz([14,38,20]),e.stage.puffs.burst(e.player.pos,10,1.4,.45,.6),e.save()))}weather(){let e=this.g,t=this.index<3?.46:this.index<9?.25:.08;e.gust=this.step===`over`?0:t*(.66+.33*Math.sin(this.t*.85)),e.snowAmt=this.index<3?.53:this.index<9?.29:.12,e.wind.set(2.2+e.gust*2,0,-.64)}tick(e){let t=this.g,n=t.player,r=n.pos;if(this.weather(),this.step===`over`){this.feast(e);return}if(t.gust>.12&&(this.dust-=e)<=0){this.dust=.18;let e=n.yaw+(Math.random()-.5)*1.8,i=5+Math.random()*13,a=r.x+Math.sin(e)*i-3,o=r.z+Math.cos(e)*i;t.stage.puffs.emit(a,t.env.ground(a,o)+.15,o,3+t.gust*6,.26,-.9,1.8,.24,2.4,.32,0)}this.searching?(this.cry-=e)<0&&(this.cry=6,t.sound.play(`caw`,.54,.93)):this.step===`sky`?(this.rise=nx(this.st/.82)*(1-nx((this.st-1.32)/.98)),this.st>=2.3&&(this.go(`followBird`),t.hud.cine(!1),t.sound.play(`caw`,.66,1.16))):this.step===`followBird`&&(n.wantSpeed=Math.min(n.wantSpeed,this.index===7?3.2:4.45),F(r,g8[this.index+1])<(this.index===_8-1?2.05:2.6)&&(this.index++,this.index===9&&t.stage.sky.set(`morning`,10),this.arrive(),this.searching||this.index===_8)&&t.save());let i=F(this.bear.pos,r);if(i<38){if(i<(this.T.hard?8:7)&&!this.warning&&(this.stat.miss++,this.warning=3,t.sound.play(`roar`,.68,.91),t.shake=.48,t.buzz(58)),this.warning=Math.max(0,this.warning-e),i<3.8){let e=tx(this.bear.pos,r);n.shoveX=Math.sin(e)*5,n.shoveZ=Math.cos(e)*5}this.bear.face(r),this.bear.pose({rear:+(this.warning>1),feed:this.index>7&&!this.warning?.86:0}),this.bear.look(this.index<=7?r:null)}this.fly(e);let a=this.searching||this.step===`sky`;n.look(a?this.bird:null);for(let e=0;e<this.family.length;e++){let t=this.family[e],i=t.kind===`pup`,o=e%2?1:-1,s=n.yaw+o*(a?1.18:i?1.66:2.08)+e*.08,c=i?1.67:3+e*.39;this.target.set(r.x+Math.sin(s)*c,r.y,r.z+Math.cos(s)*c),t.go(this.target,Math.min(8,n.speed+2.8),.55),t.look(a?this.bird:null),t.rig.want.sit=a&&t.speed<.2?1:0,t.rig.headLow=i&&!this.index&&this.searching?.82:0}}snowCover(){let e=this.step===`over`?nx(this.st/1.8):0;this.deer.rig.airY=da(-.39,-.055,e),this.deer.a.fur.u.uSnow.value=.95-.83*e}fly(e){let t=this.g,n=t.player.pos,r=this.t,i=this.st,a=this.lead(),o=this.step===`over`,s=this.searching||this.step===`sky`,c=s?this.from:tx(n,a),l=Math.min(11,F(n,a)),u=this.step===`sky`?nx((i-.55)/1.6):0,d=c+G(tx(n,g8[Math.min(_8,this.index+1)])-c)*u,f=r*1.45,p=s?.48:.24,m=1,h=0,g=p*Math.sin(f),_=d+.36*Math.cos(f);if(o){let e=nx(i/3.7),t=nx((i-3.7)*3),n=this.deer.pos;this.bird.copy(this.descentStart).lerp(this.target.set(n.x+.22,n.y+.15,n.z-.76),e),this.bird.x-=Math.sin(e*Math.PI)*2.2,this.bird.y+=Math.sin(e*Math.PI)*.9,m=1-nx((i-3.3)/.65),g*=m,_=da(2.8,.27,e),h=.16*m+t*(.18+.43*Math.sin(r*6))}else{let r=s?0:Math.min(1,l/10)*(3.05+.64*Math.sin(.6*f)),i=n.x+Math.sin(d)*l-Math.cos(d)*r,a=n.z+Math.cos(d)*l+Math.sin(d)*r,o=s?this.center.y+this.rise*4.1:t.env.ground(i,a)+1.9+.6*nx(l/10);this.target.set(i+Math.sin(f)*(s?1.45:.45),o+.22*Math.cos(2*f),a+.95*Math.cos(f)),s&&(_=Math.atan2(1.45*Math.cos(f),-.95*Math.sin(f))),e?this.bird.lerp(this.target,1-Math.exp(-e*(s?7:3.4))):this.bird.copy(this.target)}if(t.stage.look2=this.bird,this.wing.rotation.set(h,_,g,`YXZ`),this.wing.scale.setScalar(1.52),this.wing.updateMatrix(),this.flock.mesh.setMatrixAt(0,this.wing.matrix),this.flock.st.setXYZ(0,m,r*16,.22+.52*this.rise),o){let e=this.distant,t=this.deer.pos;for(let n=1;n<6;n++){let a=i-n*.73;e.position.set(t.x-8-a*2.35-n*2,t.y+5+n*.68+Math.sin(a),t.z+31-a*1.86+n*1.4),e.rotation.set(.06,-2.24,.19*Math.cos(a),`YXZ`),e.scale.setScalar(1.18+n*.062),e.updateMatrix(),this.flock.mesh.setMatrixAt(n,e.matrix),this.flock.st.setXYZ(n,1,r*13+n*2,.27+.23*Math.cos(a))}}this.flock.flush(o?6:1)}finale(){let e=this.g;e.stage.understory?.place(`drift`,this.deer.pos,-2.35),this.descentStart.copy(this.bird),this.go(`over`),e.clinch(),e.hud.cine(!0),e.input.calm(),e.stalk=!1,e.player.rig.headLow=e.player.rig.want.crouch=0,e.sound.play(`deep1`,.9,.8),e.stage.sky.set(`dusk`,8),e.buzz([30,65,42])}feast(e){let t=this.g,n=t.player,r=this.st,i=this.deer.pos,a=nx(r/1.8);n.go(i,1.2,1.22),n.rig.want.feed=1-.78*nx((r-5)/1.25)*(1-nx((r-9)/1.6)),n.rig.want.shake=(1-a)*.72,r<1.9&&(this.dust-=e)<=0&&(this.dust=.23,t.stage.puffs.burst(i,9,2.6,.8,.74),t.stage.trail.stamp(i.x,i.z,1.36,.83,he.Pit,.88,1.7)),r>=1.7&&r-e<1.7&&(t.sound.play(`pupcry`,.6,1.34),t.sound.play(`flap`,.8)),r>=3.7&&r-e<3.7&&(t.sound.play(`caw`,.44,1.2),t.stage.puffs.burst(this.bird,6,1,.3,.4)),this.fly(e);for(let e=0;e<this.family.length;e++){let t=this.family[e],[n,a]=rx[t.kind===`pup`?5-this.family.length+e:e];t.rig.want.sit=t.rig.headLow=0,t.look(null),t.go(this.target.set(i.x+n,i.y,i.z+a),4.8,.27)<.45&&(t.face(i),t.rig.want.feed=.86+.14*Math.sin(4*r+e),t.rig.wag=.9)}r>=12&&t.finish()}camera(e,t){let n=this.g,r=n.player.pos;if(this.step===`over`){let t=this.deer.pos,n=nx((this.st-1)/9),r=.49+n*.55,i=4.72-1.02*n;e.pos.set(t.x+Math.sin(r)*i,t.y+1.94-.78*n,t.z+Math.cos(r)*i);let a=V((this.bird.y-t.y-.8)*.48,0,1);e.look.set(t.x-.45*n,t.y+.52+.12*n+a,t.z-.41*n),e.fov=43-4*n+a*6;return}let i=this.step===`sky`,a=this.lead(),o=i?tx(r,this.bird):n.guide?.angle??tx(r,a);this.heading=G(this.heading+G(o-this.heading)*(1-Math.exp(-t*4))),n.camYaw=this.heading;let s=Math.sin(this.heading),c=Math.cos(this.heading),l=n.env.ground(r.x,r.z),u=this.rise,d=this.searching?this.index?nx(this.st/.35):1:i?1-nx((this.st-1.6)/.7):0,f=da(1.96,1.28,d),p=this.index===7?4.25:5.4;e.pos.set(r.x-s*p,l+da(f,.64,u),r.z-c*p),e.pos.y=Math.max(e.pos.y,n.env.ground(e.pos.x,e.pos.z)+.45);let m=(n.env.ground(a.x,a.z)-l)/Math.max(6,F(a,r));e.look.set(r.x+s*2,l+1.94+V(m*6,-.32,.56),r.z+c*2),e.look.y=da(e.look.y,l+2.6,d),this.index===7&&(e.look.y-=.58),e.look.lerp(this.bird,u),e.look.y-=u*2.66,e.fov=54+u*3}end(){let e=this.flock.mesh;e.removeFromParent(),e.dispose(),e.geometry.dispose(),Array.isArray(e.material)||e.material.dispose(),this.g.stage.look2=null,this.g.player.look(null),this.g.hud.auto(!1)}},ax=class{g;good;ok;judge;rt=-3;T1=1.7;misses=0;hang=0;shows=0;constructor(e,t,n,r){this.g=e,this.good=t,this.ok=n,this.judge=r}get learn(){return!!this.g.guide||this.g.coach.fresh(`duel`)||this.misses>=3}tick(e){let t=this.g,n=t.hud,r=this.learn;this.rt=r?Math.min(this.T1,this.rt+e):this.rt+e;let i=r&&this.rt>=this.T1-.06;if(n.hand(i?`howl`:``),this.rt<0){n.duel(null);return}let a=this.rt/this.T1;n.duel(V(a,0,1.25)),a>1.25?this.judge(9):i&&(this.hang+=e,t.guide?t.guide.canHelp(`duel`,this.hang)&&(this.hang=0,t.coach.lend(),n.press(`pounce`),this.judge(this.good+.01)):this.hang<(this.shows<3?20:6)||(this.hang=0,this.shows<3?(this.shows++,this.rt=-1):(t.coach.lend(),n.press(`howl`),this.judge(this.good+.01))))}get off(){return Math.abs(this.rt-this.T1)}hit(e,t){let n=e<this.good?2:e<this.ok?1:this.learn?-1:0;return n>=0&&(this.hang=0),this.g.hud.duel(null,n===2?`good`:n===1?`ok`:`miss`),n>0?(this.g.coach.did(`duel`),this.misses=0):this.misses++,n>=0?this.rt=-t:this.misses<=3&&(this.rt=-1),n}},ox=class extends gs{state=`sit`;wind=0;sharp=0;jink=0;side=1;runT=0;heading=0;seen=!1;home;hopT=N(2,7);earT=0;runs=0;tire=0;slack=0;onFlush=null;constructor(e,t,n){super(e,`hare`,`hare`,N(.95,1.1)),this.home={x:t,z:n},this.place(t,n,N(6.28)),this.scent(`hare`),this.voice=1.6}get open(){return this.wind>0||this.sharp>0}think(e,t,n){let r=this.rig;if(this.state===`caught`){this.wantSpeed=0;return}let i=null,a=1e9,o=0;for(let{w:e,stealth:n}of t){let t=F(e.pos,this.pos);t<a&&(a=t,i=e);let r=(e.speed>6?15:e.speed>2.4?9:5.2)*(1-n*.5);o=Math.max(o,1-t/r)}let s=W.uWind.value;if(i&&a<26){let e=_(s.x,s.z)||1;((this.pos.x-i.pos.x)*s.x+(this.pos.z-i.pos.z)*s.z)/(a*e)>.75&&a<13&&(o+=.12)}if(this.state===`sit`){r.want.crouch=a<24?1:.55,this.wantSpeed=0,a>34&&(this.hopT-=e)<0?(this.hopT=N(4,11),this.wantYaw=N(6.28),this.wantSpeed=2.2):a>34&&this.hopT>3.4&&this.hopT<4.2&&(this.wantSpeed=1.8),i&&a<24&&this.look(i.rig.headPos),o>.02&&(this.state=`freeze`);return}if(this.state===`freeze`){r.want.crouch=1,this.wantSpeed=0,i&&this.look(i.rig.headPos),this.earT+=e*(o>.02?1:-.5),r.earBack=V(this.earT*2,0,1),this.earT<0&&(this.earT=0,this.state=`sit`),(o>.35||this.earT>.8)&&this.flush(i);return}if(this.runT+=e,this.wind-=e,this.sharp-=e,this.jink-=e,r.want.crouch=0,this.look(null),!i)return;let c=V((this.runT-8)/14,0,1);this.tire=Math.min(.24+Math.min(.16,(this.runs-1)*.04),this.tire+e*(a<18?.008:0));let l=(this.sta>.25?11.9:9)*(1-n*.1)*(1-this.tire-this.slack*.2)*(1-c*.3);this.sta=V(this.sta-e*(a<16?.055:-.015),0,1);let u=0,d=0;for(let{w:e}of t){let t=this.pos.x-e.pos.x,n=this.pos.z-e.pos.z,r=_(t,n)||1;if(r<22){let e=(1-r/22)**1.2/r;u+=t*e,d+=n*e}}let f=F(this.pos,this.home);f>46&&(u+=(this.home.x-this.pos.x)/f*(f/46-.7)*.5,d+=(this.home.z-this.pos.z)/f*(f/46-.7)*.5),dr(this.pos.x,this.pos.z)<9&&(u+=(this.home.x-this.pos.x)/f*.8,d+=(this.home.z-this.pos.z)/f*.8);let p=Math.atan2(u,d);this.jink<0&&a<11?(this.side=-this.side,Math.random()<.25&&(this.side=-this.side),this.wind=.24+this.slack*.12,this.jink=N(1,1.6)+(1-this.sta)*.4,this.heading=p+this.side*N(.75,1.25)):this.jink<-.2&&(this.heading=p,this.jink=.3),this.wind>0?(this.wantSpeed=5.2,r.earBack=1,r.want.crouch=.5,this.sharp=.34,this.wantYaw=this.yaw+V(G(this.heading-this.yaw),-2,2)*.35):(this.wantYaw=this.heading,this.wantSpeed=l,r.earBack=.6),Math.abs(G(this.heading-p))>1.5&&(this.heading=p),(a>27&&this.runT>3||a>13&&this.runT>12)&&(this.state=`sit`,this.earT=0,this.hopT=6,this.sta=Math.min(1,this.sta+.12),this.runT=0,this.home={x:this.pos.x*.5+this.home.x*.5,z:this.pos.z*.5+this.home.z*.5})}flush(e){if(this.state===`run`)return;this.state=`run`,this.runs++,this.runT=0,this.jink=N(.7,1.2),this.seen=!0;let t=e?Math.atan2(this.pos.x-e.pos.x,this.pos.z-e.pos.z):this.yaw;this.heading=t+N(-.5,.5),this.wantYaw=this.heading,this.rig.yaw=this.heading,this.rig.speed=7,this.env.stage.puffs.burst(this.pos,16,2.4,.5,.75),this.env.sound.at(`whoosh`,this.pos,.5,1.7),this.onFlush?.(this)}dodge(e){this.state!==`run`&&this.flush(e),this.heading=Math.atan2(this.pos.x-e.pos.x,this.pos.z-e.pos.z)+(Math.random()<.5?1.2:-1.2),this.rig.yaw=this.heading,this.wantYaw=this.heading,this.rig.speed=Math.max(this.rig.speed,9),this.jink=N(.8,1.4),this.wind=this.sharp=0,this.env.stage.puffs.burst(this.pos,8,2,.4,.6)}hold(e,t,n){this.state=`caught`,this.alive=!0,this.ghost=!0,this.rig.want.crouch=0,this.rig.want.air=.6,this.rig.yaw=t+1.5,this.rig.speed=0,this.pos.x=e.x,this.pos.z=e.z,this.rig.airY=Math.max(.02,e.y-.24-n)}},sx=class extends gs{ring;weak=!1;calf=!1;role=`wall`;seat=0;act=`graze`;t=N(2,7);hits=0;atBay=!1;known=0;top=9.4;away=0;aim=0;constructor(e,t,n){super(e,`musk`,`musk`,n),this.ring=t,this.scent(`musk`),this.voice=1/n}think(e,t){let n=this.ring,r=this.rig;if(r.headLow=0,r.want.feed=0,this.t-=e,!this.alive||this.stun>0){this.wantSpeed=0;return}let i=null,a=1e9;for(let e of t){let t=F(e.pos,this.pos);t<a&&(a=t,i=e)}switch(i?this.look(i.rig.headPos):this.look(null),this.act){case`graze`:this.look(null),this.wantSpeed=0,this.t<0&&(this.t=N(4,10),this.wantYaw=N(6.28),this.aim=+(Math.random()<.3)),this.aim?this.wantSpeed=.8:r.want.feed=.9;break;case`ring`:{let e=n.spot(this);this.go(e,cx(F(e,this.pos)),.35)<1&&(this.wantYaw=this.role===`core`?Math.atan2(this.pos.x-n.c.x,this.pos.z-n.c.z):n.face(this),r.headLow=.35+.25*Math.sin(this.env.t*1.7+this.seat));break}case`warn`:this.wantSpeed=0,i&&this.t>.3&&this.face(n.focus.pos),r.headLow=1,r.want.brace=Math.sin(this.env.t*17)>0?1:.2,Math.random()<e*9&&this.env.stage.puffs.emit(r.mouth.x,r.mouth.y,r.mouth.z,Math.sin(this.yaw)*2,.2,Math.cos(this.yaw)*2,.8,.05,.5,.5,0,1),this.t<=0&&(r.want.brace=0,this.act=`charge`,this.t=1.9,this.wantYaw=Math.atan2(n.focus.pos.x-this.pos.x,n.focus.pos.z-this.pos.z),this.env.sound.at(`snort`,this.pos,1,.7));break;case`charge`:r.headLow=1,this.wantSpeed=10,n.focus&&this.t>1.2&&(this.wantYaw=this.yaw+V(G(Math.atan2(n.focus.pos.x-this.pos.x,n.focus.pos.z-this.pos.z)-this.yaw),-1.6*e,1.6*e)*5);for(let e of t){let t=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);F(e.pos,this.pos)<2&&Math.abs(G(t-this.yaw))<.9&&!e.airborne&&e.stun<=0&&(n.onHit?.(e,this),this.t=Math.min(this.t,.3))}this.t<=0&&(this.act=`back`,this.t=1.7);break;case`back`:if(this.away+=e,this.t>0){this.wantSpeed=0,r.want.shake=this.t>.7?.6:0;break}r.want.shake=0;{let e=n.spot(this);this.go(e,3,.5)<1.4&&(this.act=`ring`,this.away=0,n.gap=null)}break;case`flee`:{let r=0,i=0;for(let e of t){let t=this.pos.x-e.pos.x,n=this.pos.z-e.pos.z,a=_(t,n)||1;if(a<40){let e=(1-a/40)**1.4*2.2/a;r+=t*e,i+=n*e}}let o=n.home,s=F(this.pos,o);s>n.range&&(r+=(o.x-this.pos.x)/s*(s/n.range-.7)*3,i+=(o.z-this.pos.z)/s*(s/n.range-.7)*3);let c=n.c,l=F(this.pos,c);this.weak?(r+=n.vx*.35,i+=n.vz*.35):(r+=(c.x-this.pos.x)/Math.max(5,l)*.5+n.vx*.8,i+=(c.z-this.pos.z)/Math.max(5,l)*.5+n.vz*.8),this.wantYaw=Math.atan2(r,i),U(this.pos.x+Math.sin(this.wantYaw)*6,this.pos.z+Math.cos(this.wantYaw)*6)-this.pos.y>3.2&&(this.wantYaw=Math.atan2(o.x-this.pos.x,o.z-this.pos.z)),this.sta=V(this.sta-e*(this.weak?.03:.004)*(a<14?1.3:.6),0,1),this.wantSpeed=this.top*(this.weak?.74+.26*Math.min(1,this.sta*2):1.06),this.weak&&this.sta<=.02&&a<14&&(this.act=`bay`,this.atBay=!0,this.t=2,n.onBay?.());break}case`bay`:{this.wantSpeed=0;let e=t.slice().sort((e,t)=>F(e.pos,this.pos)-F(t.pos,this.pos))[0];if(!e)break;let i=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);this.wantYaw=this.yaw+V(G(i-this.yaw),-.5,.5),r.headLow=.9,this.t<0&&a<3.6&&Math.abs(G(i-this.yaw))<.7&&(this.t=N(2.2,3.4),r.want.brace=1,this.env.after(.48,()=>{r.want.brace=0;let t=e;this.atBay&&F(t.pos,this.pos)<3&&Math.abs(G(Math.atan2(t.pos.x-this.pos.x,t.pos.z-this.pos.z)-this.yaw))<.8&&!t.airborne&&n.onHit?.(t,this)}))}}}},cx=e=>e>4?6:1.8,lx=class{fierce;all=[];c;home;integrity=1;state=`graze`;focus=null;gap=null;cd=5;turn=0;range=62;vx=0;vz=0;onHit=null;onBay=null;onForm=null;onCharge=null;n;press=0;constructor(e,t,n=5,r=1){this.fierce=r,this.c={...t},this.home={...t},this.n=n;for(let r=0;r<n;r++){let i=new sx(e,this,N(.98,1.1));i.seat=r;let a=r/n*6.28+N(.5);i.place(t.x+Math.sin(a)*N(6,13),t.z+Math.cos(a)*N(6,13),N(6.28)),this.all.push(i)}let i=new sx(e,this,.93);i.weak=!0,i.role=`core`,i.seat=0,i.place(t.x+2,t.z-1,1),i.top=8.9;let a=new sx(e,this,.56);a.calf=!0,a.role=`core`,a.seat=1,a.place(t.x-2,t.z+1,4),a.top=9.6,this.all.push(i,a),e.stage.scent.remove(i.trail),i.scent(`weak`)}get old(){return this.all.find(e=>e.weak)}get walls(){return this.all.filter(e=>e.role===`wall`)}spot(e){if(e.role===`core`)return{x:this.c.x+(e.seat?-.9:.9),z:this.c.z+(e.seat?.7:-.7)};let t=this.turn+e.seat/this.n*6.283;return{x:this.c.x+Math.sin(t)*3.3,z:this.c.z+Math.cos(t)*3.3}}face(e){return Math.atan2(e.pos.x-this.c.x,e.pos.z-this.c.z)}gapAt(){return this.gap&&(this.gap.act===`charge`||this.gap.act===`back`)?this.spot(this.gap):null}break(){this.state=`flee`,this.gap=null;for(let e of this.all)e.act=`flee`,e.rig.want.brace=0,e.sta=e.weak?.62:1}alarm(){if(this.state===`graze`){this.state=`ring`,this.cd=5.5;for(let e of this.all)e.act=`ring`;this.onForm?.()}}think(e,t,n){if(this.state===`graze`)(t.reduce((e,t)=>Math.min(e,F(t.pos,this.c)),99)<34||t.some(e=>F(e.pos,this.c)<46&&e.speed>6))&&this.alarm();else if(this.state===`ring`){let r=Math.atan2(n.pos.x-this.c.x,n.pos.z-this.c.z);this.turn+=V(G(r-this.turn-Math.round(G(r-this.turn)/(6.283/this.n))*(6.283/this.n)),-.12*e,.12*e);let i=t.filter(e=>F(e.pos,this.c)<15);if(this.press=i.length,this.cd-=e*(F(n.pos,this.c)<11?1.5:1)*this.fierce,i.length||(this.integrity=V(this.integrity+e*.012,0,1)),this.cd<0&&!this.gap&&i.length){let e=i.includes(n)&&Math.random()<.72?n:i[Math.floor(N(i.length))],t=this.walls.filter(e=>e.act===`ring`&&e.stun<=0).sort((t,n)=>Math.abs(G(this.face(t)-Math.atan2(e.pos.x-this.c.x,e.pos.z-this.c.z)))-Math.abs(G(this.face(n)-Math.atan2(e.pos.x-this.c.x,e.pos.z-this.c.z))))[0];t&&(this.focus=e,this.gap=t,t.act=`warn`,t.t=1.05,this.cd=N(6.5,9),this.onCharge?.(t,e))}this.integrity<=0&&this.break()}else{let e=0;this.c={x:0,z:0},this.vx=this.vz=0;for(let t of this.all)!t.weak&&t.alive&&(this.c.x+=t.pos.x,this.c.z+=t.pos.z,this.vx+=Math.sin(t.yaw)*t.speed,this.vz+=Math.cos(t.yaw)*t.speed,e++);this.c.x/=e,this.c.z/=e;let t=_(this.vx,this.vz)||1;this.vx/=t,this.vz/=t}for(let n of this.all)n.think(e,t)}remove(){for(let e of this.all)e.remove();this.all=[]}},ux=(e,t,n)=>e<t?t:e>n?n:e;function dx(e){e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=new K,i=new K;for(let e=0;e<t.count;e++)r.fromBufferAttribute(t,e).normalize(),i.fromBufferAttribute(n,e),r.multiplyScalar(.8).addScaledVector(i,.2).normalize(),n.setXYZ(e,r.x,r.y,r.z)}var fx=30,px=13,mx=class{st;s=-30;speed=0;on=!1;power=1;logs=[];front;P;grp=new rs;snow;lumps=[];rocks=[];pt=0;logMat;uN={value:0};crackG=null;bits;B=[];mt=new gt;qt=new c;eu=new te;constructor(e){this.st=e;let t=new et;this.P=new Float32Array(1170),t.setAttribute(`position`,new ua(this.P,3).setUsage(I));let n=[],r=[];for(let e=0;e<px;e++)for(let t=0;t<fx;t++)if(n.push(t/29,e/12),t<29&&e<12){let n=e*fx+t;r.push(n,n+fx,n+1,n+1,n+fx,n+fx+1)}t.setAttribute(`uv`,new J(n,2)),t.setIndex(r),t.boundingSphere=new l(new K,1e6),this.front=new y(t,new L({side:2,uniforms:{...W,uPow:{value:1}},vertexShader:`${ra}uniform float uPow;varying vec3 wp;varying vec2 q;varying float h;void main(){q=uv;vec3 p=position;float t=uTime;vec2 a=p.xz*.055,b=p.xz*.16;float n=texture2D(uNoise,a+vec2(t*.10,p.y*.03 - t*.12)).r,m=texture2D(uNoise,b+vec2(p.y*.07 - t*.35,t*.16)).g;h=n*.6+m*.4;float k=smoothstep(0.,.12,uv.y)*smoothstep(1.,.55,uv.y);float e=smoothstep(0.,.1,uv.x)*smoothstep(1.,.9,uv.x);p.y+=((n - .5)*5.6+(m - .5)*2.6)*k*uPow;p.xz+=(vec2(texture2D(uNoise,b+t*.2).b,texture2D(uNoise,b.yx - t*.17).r)- .5)*3.4*k*e;wp=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`${ra}varying vec3 wp;varying vec2 q;varying float h;
#include <common>
void main(){vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));vec3 V=normalize(cameraPosition - wp);if(dot(n,V)< 0.)n=-n;float d=texture2D(uNoise,wp.xz*.12+vec2(wp.y*.16,uTime*.25)).r,d2=texture2D(uNoise,vec2(wp.x+wp.z,wp.y)*.33+uTime*.3).g;n=normalize(n+vec3(d - .5,.35*d2,d2 - .5)*.9);
float l=clamp(dot(n,uSunDir)*.55+.45,0.,1.);vec3 c=uSnowCol*(.42+.30*d+.18*d2)+uSunCol*l*.34*(1. - uFog.z*.6);c*=mix(.46,1.10,smoothstep(.32,.66,h))*mix(.58,1.04,smoothstep(.02,.46,q.y));
if(q.y > .86 && d > 1.9 - q.y*1.4)discard;gl_FragColor=vec4(applyFog(c,wp,cameraPosition),1.);
#include <tonemapping_fragment>
gl_FragColor.rgb=scentGrade(gl_FragColor.rgb);
#include <colorspace_fragment>
}`})),this.front.frustumCulled=!1,this.front.visible=!1,this.grp.add(this.front),this.snow=hr(new i({color:0xdfe6ef}),{key:`lump`,frag:{map_fragment:`float ln=texture2D(uNoise,vWP.xz*.5+vWP.y*.3).r;diffuseColor.rgb*=.82+ln*.3;`}}),this.logMat=hr(new i({color:4864043}),{key:`log`,frag:{map_fragment:`float b1=texture2D(uNoise,vec2(vWP.x+vWP.z,vWP.y*3.)*vec2(.35,1.4)).b;vec3 lw=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz);diffuseColor.rgb*=.55+b1*.9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.94),smoothstep(.45,.75,lw.y+(b1 - .5)*.6));`}});{let e=new y(new et,this.snow);e.visible=!1,e.receiveShadow=!0,this.grp.add(e)}{let e=new ga(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+Math.sin(n*3.1+i*2)*Math.cos(r*2.7)*.2;t.setXYZ(e,n*a,r*a*.8,i*a)}dx(e),this.bits=new ls(e,this.snow,44),this.bits.count=0,this.bits.frustumCulled=!1,this.bits.receiveShadow=!0,this.bits.instanceMatrix.setUsage(I),this.grp.add(this.bits)}e.scene.add(this.grp)}cracks(e,t){let n=5,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=[],a=[],o=[],s=(e,t,n,r,s)=>{let c=e.length-1;e.forEach(([l,u],d)=>{let f=e[Math.max(0,d-1)],p=e[Math.min(c,d+1)],m=_(p[0]-f[0],p[1]-f[1])||1,h=(p[1]-f[1])/m,g=-(p[0]-f[0])/m,v=d/c,y=r*(1-v*.72);for(let e of[-1,1]){let r=l+h*e*y,o=u+g*e*y;i.push(r,U(r,o)+.14,o),a.push(t+(n-t)*v,e,s)}if(d<c){let e=i.length/3-2;o.push(e,e+2,e+1,e+1,e+2,e+3)}})};for(let n of[-1,1])for(let i=e+r()*5;i<t;i+=8+r()*5){let e=f(i),t=ut(e.x,e.z).w-.6+r()*2.2,a=.1+r()*.46,o=[];for(let e of[-1,1]){let c=[],l=0,u=0;for(let a=0;a<=7;a++){let a=f(i+e*l,n*(t+u));c.push([a.x,a.z]),l+=.7+r()*.7,u=Math.min(2.4,u+(r()-.55)*1.3)}s(c,0,1,.42,a),o.push(c[2],c[4])}for(let e of o)if(r()<.75){let t=ut(e[0],e[1]),i=[e],o=t.s,c=Math.abs(t.d);for(let e=0;e<4;e++){o+=(r()-.5)*1.5,c-=.5+r()*.7;let e=f(o,n*c);i.push([e.x,e.z])}s(i,.4,1.05,.2,a)}}let c=new et;c.setAttribute(`position`,new J(i,3)),c.setAttribute(`k`,new J(a,3)),c.setIndex(o),this.crackG=new y(c,new L({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{...W,uN:this.uN},vertexShader:`${ra}attribute vec3 k;varying vec3 wp,q;void main(){wp=position;q=k;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`${ra}uniform float uN;varying vec3 wp,q;
#include <common>
void main(){float g=clamp((uN - q.z)/.30,0.,1.)*1.1,o=clamp((g - q.x)*2.6,0.,1.);if(o <=0.)discard;float n=texture2D(uNoise,wp.xz*.9).r - .5,e=abs(q.y+n*.7),w=.22+.46*o;float core=smoothstep(w,w - .16,e),lip=smoothstep(w+.34,w+.06,e);if(lip < .02)discard;
vec3 L=uSnowCol*.75+uSunCol*.3;vec3 c=mix(vec3(.98,1.,1.04)*L,mix(vec3(.30,.35,.45),vec3(.085,.10,.14),smoothstep(w,w - .34,e))*L,core);gl_FragColor=vec4(applyFog(c,wp,cameraPosition),max(core,lip*.55)*min(o*4.,1.));
#include <tonemapping_fragment>
gl_FragColor.rgb=scentGrade(gl_FragColor.rgb);
#include <colorspace_fragment>
}`})),this.crackG.frustumCulled=!1,this.crackG.renderOrder=5,this.grp.add(this.crackG)}strain(e,t){this.uN.value+=(e-this.uN.value)*(1-Math.exp(-t*(e>this.uN.value?5:.8)))}crumb(e,t,n=.16){this.B.length>=44&&this.B.shift();let r=ut(f(e).x,f(e).z).w,i=f(e,t*(r+1.5+Math.random()*4)),a=2.4+Math.random()*2.2,o=-t*Math.cos(i.yaw),s=t*Math.sin(i.yaw),c=(Math.random()-.5)*1.6;this.B.push({x:i.x,z:i.z,y:0,vx:o*a+Math.sin(i.yaw)*c,vz:s*a+Math.cos(i.yaw)*c,vy:1+Math.random(),h:.2,r:n*(.6+Math.random()*.9),a:Math.random()*6,t:0})}roll(e){if(this.B.length||this.bits.count){for(let t=this.B.length-1;t>=0;t--){let n=this.B[t],r=_(n.vx,n.vz);if(n.t+=e,r>.25){let t=ux((U(n.x,n.z)-U(n.x+n.vx/r*.5,n.z+n.vz/r*.5))*14,-5,9)-2.6,i=Math.max(0,Math.min(9,r+t*e))/r;n.vx*=i,n.vz*=i,n.x+=n.vx*e,n.z+=n.vz*e,n.vy-=9.8*e,n.h+=n.vy*e,n.h<0&&(n.h=0,n.vy=Math.min(2.2,r*.28)*(.5+Math.random()*.6),Math.random()<.5&&this.st.puffs.emit(n.x,U(n.x,n.z)+.1,n.z,n.vx*.3,.5,n.vz*.3,.7,.12,.3+n.r*1.6,.5,2)),n.a+=r*e/n.r*.7,n.t>6&&(n.vx=n.vz=0)}else if(n.vx=n.vz=0,n.h=Math.max(-n.r*1.6,Math.min(n.h,0)-e*.1),n.h<=-n.r*1.5){this.B.splice(t,1);continue}n.y=U(n.x,n.z)+n.r*.55+n.h}this.B.forEach((e,t)=>{this.eu.set(e.a,Math.atan2(e.vx,e.vz)||0,0,`YXZ`),this.mt.compose(this.tv.set(e.x,e.y,e.z),this.qt.setFromEuler(this.eu),this.ts.setScalar(e.r)),this.bits.setMatrixAt(t,this.mt)}),this.bits.count=this.B.length,this.bits.instanceMatrix.needsUpdate=!0}}tv=new K;ts=new K;addLog(e,t,n){let r=f(e,t),i=r.yaw+Math.PI/2+Math.sin(e*7)*.2,a=new pn(.27,.36,n,9,6),o=a.attributes.position;for(let t=0;t<o.count;t++){let n=o.getY(t);o.setX(t,o.getX(t)+Math.sin(n*.7+e)*.14)}a.rotateX(Math.PI/2),a.computeVertexNormals();let s=new y(a,this.logMat);s.position.set(r.x,U(r.x,r.z)+.34,r.z),s.rotation.y=i,s.castShadow=s.receiveShadow=!0,this.grp.add(s);for(let e=0;e<5;e++){let t=new y(new u(.05,.8+e%3*.3,5),this.logMat),a=(e/5-.4)*n;t.position.set(r.x+Math.sin(i)*a,s.position.y+.35,r.z+Math.cos(i)*a),t.rotation.set(Math.sin(e*5)*.9,e,Math.cos(e*3)*.9),this.grp.add(t)}this.logs.push({s:e,x:r.x,z:r.z,yaw:i,half:n/2})}slab(e,t,n=2.4){if(this.lumps.length>=32)for(let{m:e}of this.lumps.splice(0,4))this.grp.remove(e),e.geometry.dispose();let r=f(e,t*7.2),i=f(e,t*13),a=U(r.x,r.z),o=U(i.x,i.z)+6;for(let t=0;t<4;t++){let i=new ga(n*(t?.42:1),2),s=i.attributes.position;for(let n=0;n<s.count;n++){let r=1+Math.sin(s.getX(n)*2.1+e)*Math.cos(s.getZ(n)*1.7+t)*.16;s.setXYZ(n,s.getX(n)*r,s.getY(n)*r*.72,s.getZ(n)*r)}dx(i);let c=new y(i,this.snow),l=t*2.1+e;c.position.set(r.x+(t?Math.cos(l)*n*1.2:0),o+t*1.3,r.z+(t?Math.sin(l)*n*1.2:0)),c.castShadow=c.receiveShadow=!0,this.grp.add(c),this.lumps.push({m:c,y:a+(t?n*.16:n*.28),vy:0,g:t})}return{x:r.x,z:r.z,r:n}}settle(e,t,n){if(this.rocks.length>=8){let e=this.st.forest.rocks,t=e.indexOf(this.rocks.shift());t>=0&&e.splice(t,1)}let r={x:e,z:t,r:n*.95};this.rocks.push(r),this.st.forest.rocks.push(r)}start(e=-26){this.s=e,this.on=!0,this.front.visible=!0,this.power=1,this.shape()}shape(){let e=this.P,t=0;for(let n=0;n<px;n++){let r=n/12,i=r<.5?-Math.sin(r*Math.PI)*3.2+r*9:4.5-3.2+(r-.5)*62,a=Math.sin(Math.min(1,r*1.75)*Math.PI/2)**.8*(r>.6?1-(r-.6)*1.3:1),o=this.s-i,c=f(Math.max(0,Math.min(s,o))),l=o<0?o:o>s?o-s:0,u=c.x+Math.sin(c.yaw)*l,d=c.z+Math.cos(c.yaw)*l,p=Math.max(0,(this.s-s+40)/40),m=17+p*10,h=U(u,d)+2.4;for(let n=0;n<fx;n++){let r=(n/29-.5)*2,i=r*m,o=r*r*5.5,s=u+Math.cos(c.yaw)*i-Math.sin(c.yaw)*o,l=d-Math.sin(c.yaw)*i-Math.cos(c.yaw)*o;e[t++]=s,e[t++]=Math.min(U(s,l),h)-.8+a*(9.5-p*2.5)*(1-r*r*.45)*this.power,e[t++]=l}}this.front.geometry.attributes.position.needsUpdate=!0,this.front.material.uniforms.uPow.value=this.power}update(e){this.roll(e);for(let t of this.lumps)t.m.position.y>t.y&&(t.vy-=15*e,t.m.position.y=Math.max(t.y,t.m.position.y+t.vy*e),t.m.rotation.x+=e*1.4,t.m.position.y<=t.y&&this.st.puffs.burst(t.m.position,t.g?5:16,3.4,t.g?1:2.2,.8));if(!this.on)return;this.s+=this.speed*e,this.s>s+6&&(this.power=Math.max(0,this.power-e*.34),this.speed*=1-e*.5),this.power<=0&&(this.on=!1,this.front.visible=!1),this.shape(),this.pt+=e*46*this.power;let t=this.st.cam.position;for(;this.pt>1;){this.pt--;let e=(Math.random()-.5)*26,n=f(Math.min(s,Math.max(0,this.s+1)),e),r=Math.max(0,this.s-s),i=n.x+Math.sin(n.yaw)*r,a=n.z+Math.cos(n.yaw)*r,o=U(i,a)+Math.random()*7;if(_(i-t.x,a-t.z)>95)continue;let c=this.speed*(.75+Math.random()*.6);this.st.puffs.emit(i,o,a,Math.sin(n.yaw)*c,1+Math.random()*3.5,Math.cos(n.yaw)*c,.8+Math.random()*1.1,1.4,3.6+Math.random()*3,.75,1.5)}}static at(e,t){return ut(e,t)}remove(){this.st.scene.remove(this.grp),this.grp.traverse(e=>{e.geometry?.dispose()}),this.front.material.dispose(),(this.crackG?.material)?.dispose(),this.bits.dispose(),this.snow.dispose(),this.logMat.dispose();let e=this.st.forest.rocks;for(let t of this.rocks){let n=e.indexOf(t);n>=0&&e.splice(n,1)}}},hx=[-.8,-.48,-.16,.16,.48,.8],gx=118,_x=.3,e5=new K(0,1,0),t5=class{g;list=[];flow=1.9;mid=0;M=new gt;Q=new c;Y=new c;N=new K;A=new K;B=new K;constructor(e){this.g=e}open(e,t,n=0){let r=fr(t);this.mid=e,this.list=[];for(let[t,i]of hx.entries()){let a=r()*9;for(;a<113;){let o=(r()<.34?2.5+r()*.55:1.75+r()*.55)*(1-n*.22);this.list.push(this.make(e-gx/2+a,i+(r()-.5)*.05,o,r()*6.28)),a+=o*2+1.5+r()*(t===0||t===5?2.2:3.4)}}for(;this.list.length>47;)this.list.splice(Math.floor(r()*this.list.length),1);this.update(0),this.draw()}make(e,t,n,r){return{z:e,u:t,r:n,k:1,x:0,y:0,yaw:r,w:Math.sin(r*7)*.5*.14,dip:0,load:0,vx:0,vz:0,tx:0,tz:0,ph:r}}close(){this.list=[],this.indexed=void 0,this.strips.clear(),this.g.stage.spring.floe.flush(0)}speed(e){return this.flow*(1.12-.42*e*e)}strips=new Map;indexed;count=0;update(e){this.indexed=this.list,this.count=this.list.length;for(let e of this.strips.values())e.length=0;let t=1-_c(`bend`)*.4,n=this.g.env.t;for(let r of this.list){let i=r.x,a=co(r.z),o=r.own?-r.vz:this.speed(r.u);if(r.z-=o*e,r.own||(r.z<this.mid-gx/2?r.z+=gx:r.z>this.mid+gx/2&&(r.z-=gx)),r.pull){let t=r.pull.x-r.x,n=r.pull.z-r.z,i=_(t,n)||1;i>r.r+3.4&&(r.z+=n/i*1.6*e,r.u=V(r.u+t/i*1.6*e/(a*.88),-.85,.85)),r.pull=null}let s=r.own?1:V((gx/2-Math.abs(r.z-this.mid))/5,0,1);r.k=V(a/16.5,.74,1.12),r.x=is(r.z)+r.u*a*.88,r.own||(r.vz=-o),r.vx=e>0&&Math.abs(r.x-i)<2?(r.x-i)/e:0,r.yaw+=r.w*e;let c=r.r*r.k,l=(r.own||c>2.35?.1:.62+(2.35-c)*.5)*t;r.dip=m(r.dip,r.load>0?Math.min(r.hold?.74:1,r.load*l):0,r.load>0?.8:1.6,e),r.load=Math.max(0,r.load-e*3);for(let e=Math.floor((r.x-c-.12)/5);e<=Math.floor((r.x+c+.12)/5);e++){let t=this.strips.get(e);t||this.strips.set(e,t=[]),t.push(r)}r.y=_x*(.55+s*.45)-(1-s)*.5-r.dip*.46+Math.sin(n*1.3+r.ph)*.035,r.tx=m(r.tx,Math.sin(n*.9+r.ph*2)*.022,2.6,e),r.tz=m(r.tz,Math.cos(n*.8+r.ph*3)*.022,2.6,e)}}at(e,t,n=0){let r=this.list===this.indexed&&this.list.length===this.count&&n>=0&&n<=.12?this.strips.get(Math.floor(e/5)):this.list;if(!r)return null;for(let i of r){let r=i.x-e,a=i.z-t,o=i.r*i.k*.93+n;if(r*r+a*a<o*o&&i.y>-.12)return i}return null}ground(e,t){let n=this.at(e,t,.12);return n?n.y+(e-n.x)*n.tx+(t-n.z)*n.tz:U(e,t)}ride(e,t){let n=e.airborne?null:this.at(e.pos.x,e.pos.z),r=e.floe;if(e.floe=n,!n)return;e.pos.x+=n.vx*t,e.pos.z+=n.vz*t;let i=e.spec.mass,a=n.r*n.k;n.load=Math.min(3,n.load+t*3+t*i),n.tx=m(n.tx,(e.pos.x-n.x)/a*-.1*Math.min(1.6,i),5,t),n.tz=m(n.tz,(e.pos.z-n.z)/a*-.1*Math.min(1.6,i),5,t),r!==n&&(n.dip=Math.min(1,n.dip+.22*Math.min(1.5,i)),e===this.g.player||F(e.pos,this.g.player.pos)<20)&&(this.g.sound.at(`ice`+(Math.random()<.5?1:2),e.pos,e===this.g.player?.8:.4,N(.8,1)),this.g.stage.puffs.splash(this.A.set(e.pos.x,.1,e.pos.z),10,2.2,a*.7))}aim(e,t,n=5.5,r=.8){let i=null,a=1e9,o=this.at(e.x,e.z);for(let s of this.list){if(s===o||s.y<-.05)continue;let c=s.x+s.vx*.52,l=s.z+s.vz*.52,u=c-e.x,d=l-e.z,f=_(u,d),p=s.r*s.k,m=Math.atan2(u,d),h=Math.abs(G(m-t)),g=Math.max(1.6,Math.min(f,n));if(h>r||f-p*.72>n)continue;let v=f+h*4.2+(f<2.2?3:0);v<a&&(a=v,i={f:s,yaw:m,d:V(g,1.6,n)})}for(let r of[0,.3,-.3,.6,-.6])for(let o of[3,4.2,n+.2]){let s=e.x+Math.sin(t+r)*o,c=e.z+Math.cos(t+r)*o;if(dr(s,c)>.4){let e=o+Math.abs(r)*4+.5;e<a&&(a=e,i={f:null,yaw:t+r,d:Math.min(n+.6,o+.5)});break}}return i}toward(e,t,n){let r=null,i=n,a=this.at(e.x,e.z);for(let n of this.list){if(n===a||n.own)continue;let o=F(n,e);o<i&&Math.abs(G(Math.atan2(n.x-e.x,n.z-e.z)-t))<.8&&(i=o,r=n)}return r}draw(){let e=this.g.stage.spring.floe,t=0;for(let n of this.list){if(n.hide||t>=e.max)continue;let r=n.r*n.k;this.N.set(-n.tx,1,-n.tz).normalize(),this.Q.setFromUnitVectors(e5,this.N).multiply(this.Y.setFromAxisAngle(e5,n.yaw)),e.mesh.setMatrixAt(t++,this.M.compose(this.A.set(n.x,n.y-.05,n.z),this.Q,this.B.set(r*(1+Math.sin(n.ph*3)*.09),.95,r*(1-Math.sin(n.ph*3)*.09))))}e.flush(t)}};function n5(e,t,n,r=5){let i=e.stage.forest,a=U(t.x,t.z);if(dr(t.x,t.z)<n+r||_(t.x,t.z)>366)return!1;for(let e of i.trees)if(Math.abs(e.x-t.x)<n+2&&_(e.x-t.x,e.z-t.z)<n+(e.kind<2?1:.5))return!1;for(let e of i.rocks)if(_(e.x-t.x,e.z-t.z)<n+e.r+.4)return!1;for(let e=0;e<6;e++)if(Math.abs(U(t.x+Math.sin(e*1.047)*n,t.z+Math.cos(e*1.047)*n)-a)>n*.34)return!1;return!0}function r5(e,t,n,r,i,a){for(let o=0;o<3;o++)for(let s=0;s<40;s++){let c=n+(a()-.5)*(.5+s*.06),l=r*(.8+a()*.5),u={x:t.x+Math.sin(c)*l,z:t.z+Math.cos(c)*l};if(n5(e,u,i*(1-o*.3)))return u}for(let n=0;n<60;n++){let n=a()*6.28,o=r*(.5+a()),s={x:t.x+Math.sin(n)*o,z:t.z+Math.cos(n)*o};if(n5(e,s,i*.5,3))return s}return{x:t.x+Math.sin(n)*r,z:t.z+Math.cos(n)*r}}var i5=class{g;p=new K(0,40,0);v=new K;st=`off`;t=0;prey=null;c={x:0,z:0};a=0;ph=0;onHit=null;yaw=0;bank=0;over=!1;constructor(e){this.g=e}circle(e){this.c=e,this.st===`off`&&(this.a=N(6.28),this.p.set(e.x+Math.sin(this.a)*60,U(e.x,e.z)+30,e.z+Math.cos(this.a)*60),this.v.set(0,0,0)),this.st=`circle`}enter(e){let t=this.g.stage.forest,n=0,r=1e9;for(let i=0;i<24;i++){let a=i*.262,o=t.between(e.x,e.z,e.x+Math.sin(a)*44,e.z+Math.cos(a)*44);o<r&&(r=o,n=a)}return this.c=e,this.a=n,this.st=`enter`,this.p.set(e.x+Math.sin(n)*48,U(e.x,e.z)+15,e.z+Math.cos(n)*48),this.v.set(-Math.sin(n)*11,0,-Math.cos(n)*11),n}pass(e){this.c=e,this.st=`pass`,this.t=0,this.over=!1,this.a=Math.atan2(e.x-this.p.x,e.z-this.p.z),this.g.sound.at(`caw`,this.p,1,.62,80)}dive(e){this.st!==`dive`&&(this.prey=e,this.st=`dive`,this.t=0,this.g.sound.at(`caw`,e.pos,1,.7,60))}scare(){if(this.st!==`dive`)return;let e=this.g;this.st=`flare`,this.t=0,this.prey=null,this.v.y=7,e.sound.at(`flap`,this.p,1,.7,40),e.sound.at(`caw`,this.p,.9,.8,60),e.stage.puffs.burst(this.p,10,2,.4,.5)}off(){this.st=`off`,W.uHawk.value.w=0,this.g.stage.spring.hawk.flush(0)}update(e){if(this.st===`off`)return;let t=this.g,n=this.p,r=U(n.x,n.z);this.t+=e;let i=0,a=0,o=0,s=11;if(this.st===`enter`)i=this.c.x,o=this.c.z,a=U(i,o)+10,_(i-n.x,o-n.z)<5&&(this.st=`circle`);else if(this.st===`circle`)this.a+=e*.34,i=this.c.x+Math.sin(this.a)*24,o=this.c.z+Math.cos(this.a)*24,a=U(this.c.x,this.c.z)+17;else if(this.st===`pass`){let e=Math.sin(this.a),t=Math.cos(this.a),r=(n.x-this.c.x)*e+(n.z-this.c.z)*t;r>0&&(this.over=!0),i=this.c.x+e*40,o=this.c.z+t*40,a=U(this.c.x,this.c.z)+9,s=13,r>26&&(this.st=`circle`)}else if(this.st===`dive`){let e=this.prey;i=e.pos.x,o=e.pos.z,a=e.pos.y+.5;let t=_(i-n.x,o-n.z);t>12&&(a+=5),s=12+this.t*1.5,_(t,a-n.y)<1.1&&(this.onHit?.(e),this.st=`flare`,this.t=0,this.prey=null,this.v.y=6)}else i=n.x+this.v.x*3,o=n.z+this.v.z*3,a=r+22,this.t>2.4&&(this.st=`circle`);let c=i-n.x,l=o-n.z,u=_(c,l)||1,d=1-Math.exp(-e*(this.st===`dive`?4:1.8)),f=Math.atan2(this.v.x,this.v.z);this.v.x+=(c/u*s-this.v.x)*d,this.v.z+=(l/u*s-this.v.z)*d,this.v.y+=(V((a-n.y)*1.2,-11,6)-this.v.y)*(1-Math.exp(-e*3.2)),n.addScaledVector(this.v,e),n.y=Math.max(n.y,r+.6),this.yaw=Math.atan2(this.v.x,this.v.z),this.bank=m(this.bank,V(-G(this.yaw-f)/Math.max(e,.001)*.5,-.8,.8),3,e);let p=this.st===`flare`?1.1:this.st===`dive`?.06:this.v.y>.8?.7:.1;this.ph+=e*(this.st===`flare`?17:5+p*6),t.stage.spring.hawk.put(0,n,this.yaw,V(-this.v.y*.07,-.5,.8),this.bank,1.35,this.st===`dive`?.62:1,this.ph,p),t.stage.spring.hawk.flush(1);let h=n.y-r;W.uHawk.value.set(n.x+2,n.z+1,this.yaw,V(1.15-h/26,0,1))}},a5=class extends c0{kids=[];hawk=new i5(this.g);all=0;bring(e,t,n,r,i){let a=this.g;cl(e,a.mates.map(e=>e.p.id),i).forEach((e,i)=>{let o=new hc(a.env,e.name,e.coat===`sand`?`pup`:e.coat,.56+V(e.grow/24,0,1)*.12);o.place(t-Math.sin(r)*(1.5+i*.8)+Math.cos(r)*(i-1)*.9,n-Math.cos(r)*(1.5+i*.8)-Math.sin(r)*(i-1)*.9,r),a.pups.push(o);let s={p:o,slot:i,eye:0,bore:N(5,9),fly:0,st:`follow`,t:0,at:{x:t,z:n},n:0,mark:{x:t,z:n}};o.mind=e=>this.kid(s,e),this.kids.push(s)}),this.all=this.kids.length}end(){this.hawk.off(),this.g.stage.spring.bugs.flush(`fly`,0),this.g.stage.spring.bugs.flush(`vole`,0)}follow(e){let t=this.g,n=t.player,r=t.crumbs,i=r.length,a=i?r[Math.max(0,i-1-Math.round((1.2+e.slot*1)/.7))]:n.pos,o=F(e.p.pos,a);o>.7||n.speed>.5?e.p.go(a,V((n.speed||.6)+(o-.5)*1.3,.6,7),.3):(e.p.wantSpeed=0,e.p.rig.want.sit=1,e.p.look(n.rig.headPos))}watch(e,t,n=!0){let r=this.g,i=r.player,a=e.p,o=F(i.pos,a.pos);if(e.fly>0){e.fly-=t,e.eye=Math.max(0,e.eye-t*3);let n=r.env.t*1.7+e.slot*2,i={x:e.at.x+Math.sin(n)*1.3,z:e.at.z+Math.cos(n)*1.3};a.go(i,2.4,.2),Math.random()<t*1.3&&a.leap(a.yaw+N(-.5,.5),1)}else a.go(e.at,3.4,.35)<.7&&(a.wantSpeed=0,a.rig.want.sit=1,a.face(i.pos)),a.look(i.rig.headPos),e.eye=V(e.eye+t*(o<11?i.speed<4?.85+_c(`slope`)*.5:.2:-.5),0,1),n&&e.eye>.9&&(e.bore-=t)<0&&(e.bore=N(8,13),this.kids.some(e=>e.fly>0)||(e.fly=N(2.4,3.4)))}onHowl(e){for(let e of this.kids)F(e.p.pos,this.g.player.pos)<30&&(e.fly=0,e.eye=1,e.bore=N(8,12))}bugs(){let e=this.g,t=e.stage.spring.bugs,n=e.env.t,r=0;for(let e of this.kids){if(e.fly<=0&&e.st!==`stray`)continue;let i=e.p,a=n*2.1+e.slot*2,o=i.pos.x+Math.sin(i.yaw)*.7+Math.sin(a)*.3,s=i.pos.z+Math.cos(i.yaw)*.7+Math.cos(a*1.3)*.3;t.put(`fly`,r++,o,i.pos.y+.55+Math.sin(n*5.3+e.slot)*.16,s,a,.3,.075,n*26+e.slot)}for(let i=r;i<5;i++){let r=i*17.3,a=e.player.pos,o=a.x+Math.sin(n*.13+r)*(5+i*1.7),s=a.z+Math.cos(n*.11+r*1.7)*(5+i*1.3);t.put(`fly`,i,o,U(o,s)+.7+Math.sin(n*1.9+r)*.3,s,n*.5+r,.2,.06,n*21+r)}t.flush(`fly`,5)}lick(e){let t=this.g;t.sound.play(`chime`,.45,1.25),t.sound.at(`pant`,e.p.pos,.5,1.3),e.p.rig.wag=1,t.after(1.5,()=>e.p.rig.wag=0)}},o5=class extends a5{title=`第十二章　星夜合唱`;beats=[`howl`,`pounce`,`howl`,`howl`,`pounce`,`pounce`];n=0;phase=0;waiting=0;misses=0;shownSecond=-1;shownMiss=-1;get action(){return this.beats[this.n]}progress(){X.run?.T===this.T&&(X.run.beat={waiting:this.waiting,misses:this.misses})}constructor(e,t){super(e),this.T=t}get feat(){return this.n}lead(){return this.singer.pos}get singer(){return this.kids[this.n%3].p}kid(e){e.p.wantSpeed=0,e.p.face(this.g.player.pos)}start(e){let t=this.g,n=a0(`newDen`);this.dress(this.T),t.hud.unlock([`pause`,`howl`,`pounce`]),t.hud.root.classList.add(`chorus`),this.n=Math.min(e,this.beats.length-1),this.waiting=X.run?.beat?.waiting??0,this.misses=X.run?.beat?.misses??0,t.team(t.crew(),n.x,n.z,Math.PI),X.run&&(X.run.pups??=cl(3,X.run.party).map(e=>e.id)),this.bring(3,n.x,n.z,Math.PI,X.run?.pups);for(let e of this.kids)e.p.place(n.x+(e.slot-1)*2.4,n.z-(e.slot===1?6:4.5),0);this.go(`chorus`)}end(){let e=this.g.hud;e.relay(),e.root.classList.remove(`chorus`,`jump`);for(let t of e.root.querySelectorAll(`.btns button`))t.classList.remove(`good`,`miss`);super.end()}marks(){this.step===`chorus`&&this.g.mark(this.singer.pos,1.25,`@`+this.beats[this.n],this.g.hud.asks?`go`:`weak`)}echo(e,t){t?(e.leap(e.yaw,1.6),e.steer(e.pos.x,e.pos.z)):(e.howl(1.1),this.g.sound.howl(e,.55))}tick(e){if(this.step!==`chorus`)return;let t=this.g,n=t.hud,r=this.beats[this.n],i=r===`pounce`,a=i?`echoJump`:`echoHowl`,o=1.6-this.n%3*.2,s=t.input.take(`howl`),c=t.input.take(`pounce`),l=this.phase>=o;this.waiting+=e,this.phase||(n.root.classList.toggle(`jump`,i),this.echo(this.singer,i),t.goal=this.singer.pos);let u=i?c&&!s:s&&!c,d=l&&!u&&(t.guide?t.guide.canHelp(a,this.waiting):this.waiting>=75);if(l&&(d||u)){if(d?(n.press(r),this.stat.miss++):(t.coach.did(a),this.phase-o<.8&&this.stat.nice++),this.echo(t.player,i),this.lick(this.kids[this.n%3]),n.duel(null,`good`),n.hand(``),this.waiting=this.phase=this.misses=0,++this.n<this.beats.length){t.track(this.n);return}this.go(`over`),t.goal=null,n.objective(``),t.clinch(),t.cine(2.8,o0(()=>this.kids[1].p.pos,.1,.8,8,10,2.6),()=>void t.finish());return}let f=l&&!t.coach.fresh(a)&&this.misses<3&&this.phase>o+(this.T.hard?1.8:2.5);if((s||c||f)&&(this.stat.miss++,this.misses++,t.sound.play(`thump`,.4),n.rehand(),n.duel(null,`miss`),l)){this.phase=0,n.hand(``),t.track(this.n);return}let p=this.stat.t>this.T.par,m=p?Math.ceil(this.stat.t):Math.floor(this.stat.t);(m!==this.shownSecond||this.shownMiss!==this.stat.miss)&&(this.shownSecond=m,this.shownMiss=this.stat.miss,n.chorus(ti(m)+` / `+ti(this.T.par),p,this.stat.miss)),this.phase+=e;let h=this.phase>=o;h&&!l&&t.sound.play(`chime`,.45),(this.waiting>=3&&this.waiting-e<3||this.waiting>=6&&this.waiting-e<6)&&n.rehand(),n.duel(h?1:Math.min(.9,this.phase/o)),n.objective(h?r:`clock`,``,this.n,this.beats.length),n.hand(h?r:``,!0)}},s5=class extends a5{title=`第十一章　春日尋蹤`;home=a0(`newDen`);routeFrom=this.home;trailSniff=0;release=0;shownSecond=-1;manual=!1;end(){this.clearTrail(),this.g.hud.relay(),super.end()}trail=null;n=0;constructor(e,t){super(e),this.T=t}get feat(){return this.n}get guide(){return!0}get nosy(){return this.step===`trail`}kid(e){e.p.wantSpeed=0,e.p.rig.want.sit=+!e.p.carried,e.p.carried||e.p.face(this.g.player.pos)}start(e){let t=this.g,n=this.home;this.dress(this.T),this.n=Math.min(2,e),t.team(t.crew(),n.x,n.z,Math.PI),this.bring(3,n.x,n.z,Math.PI,X.run?.pups);let r=[[136,160],[279,198],[211,147]];for(let e of this.kids){if(t.stage.scent.remove(e.p.trail),e.p.trail=null,e.slot<this.n){e.p.saved=!0;continue}let[i,a]=r[e.slot];for(let n=0;n<64;n++){let r={x:i+Math.sin(n*2.4)*n*.22,z:a+Math.cos(n*2.4)*n*.22};if(n5(t,r,1.4,12)){e.p.place(r.x,r.z,0);break}n===63&&e.p.place(i,a,0)}e.at.x=(n.x+e.p.pos.x)/2,e.at.z=(n.z+e.p.pos.z)/2}this.go(`call`)}lead(){let e=this.kids[this.n];return this.step===`return`||!e?this.home:this.step===`find`?e.p.pos:e.at}clearTrail(){this.g.stage.scent.remove(this.trail),this.g.stage.trail.clearRoute(),this.trail=null,this.trailSniff=0}route(e,t){this.routeFrom=e;let{scent:n,trail:r}=this.g.stage,i=this.trail=n.add(`pup`);i.fixed=!0;let a=Math.max(8,Math.ceil(F(e,t)/2.4)),o=Math.atan2(t.x-e.x,t.z-e.z);for(let s=0;s<=a;s++){let c=e.x+(t.x-e.x)*(s/a),l=e.z+(t.z-e.z)*(s/a);n.drop(i,c,l,0),s&&(r.stamp(c,l,o,.14,he.Paw,.65,1,!0),r.stamp(c-.7*Math.sin(o)+.15*Math.cos(o),l-.7*Math.cos(o)-.15*Math.sin(o),o,.14,he.Paw,.65,1,!0))}}onHowl(){if(this.step!==`call`&&this.step!==`trail`&&this.step!==`find`)return;let e=this.kids[this.n],t=e.p.pos,n=this.trail?this.routeFrom:this.home;this.trail&&this.g.stage.trail.routeExpired&&this.clearTrail(),this.trail||this.route(n,this.step===`find`?t:e.at),this.g.sound.at(`pupcry`,t,1,1,250),this.step===`call`&&this.go(`trail`)}act(){let e=this.g;return e.player.airborne||e.player.stun>0?null:this.step===`find`&&!e.carrying&&F(e.player.pos,this.kids[this.n].p.pos)<2?`carry`:this.step===`return`&&e.carrying&&F(e.player.pos,this.home)<4?`drop`:null}skill(){return this.act()===`drop`?`deliver`:super.skill()}onAct(){let e=this.g,t=this.kids[this.n],n=this.act();if(n===`carry`)this.clearTrail(),e.grab(t.p),this.go(`return`);else if(n===`drop`){if(e.drop(),e.coach.did(`deliver`),t.p.saved=!0,this.lick(t),e.hud.cue(`safe`,!0),e.goal=null,++this.n<this.all){this.go(`call`),e.track(this.n);return}this.go(`over`),e.clinch(),e.hud.objective(``),e.cine(3.5,o0(()=>e.player.pos,.3,1.7,4,6,2),()=>void e.finish())}}marks(){let e=this.g.goal;e&&F(e,this.g.player.pos)<14&&this.g.mark(e,1,this.step===`trail`?`@scent`:this.step===`return`?`@home`:`@carry`,`go`)}tick(e){if(this.step===`over`)return;let t=this.g,n=t.hud,r=this.kids[this.n];this.step===`return`&&!t.carrying&&(this.stat.miss++,X.run&&(X.run.stat.miss=this.stat.miss,t.save()),this.shownSecond=-1,this.go(`find`));let i=this.stat.t>this.T.par,a=this.act()===`drop`,o=i?Math.ceil(this.stat.t):Math.floor(this.stat.t),s=o*4+ +a+i*2;if(this.shownSecond!==s&&(this.shownSecond=s,n.relay(ti(o)+` / `+to(this.T,`fast`),!!this.stat.miss,a,i)),this.step===`call`){t.goal=null,n.objective(`howl`,``,this.n,3),n.hand(`howl`);return}if(this.step===`trail`){let i=F(t.player.pos,r.at)<8;t.goal=r.at,n.objective(`scent`,``,this.n,3),n.hand(i?`scent`:`move`,!0);let a=t.input;(this.release!==a.scentRelease||this.manual!==a.manualScent)&&(this.release=a.scentRelease,this.manual=a.manualScent,this.trailSniff=0),this.trailSniff=i&&this.trail&&a.scent&&t.scentT>0&&!t.player.airborne&&t.player.stun<=0?this.trailSniff+e:0,this.trailSniff>=.4-1e-8&&(this.manual&&t.coach.did(`trailSniff`,!0),this.clearTrail(),this.route(r.at,r.p.pos),this.go(`find`));return}let c=this.step===`return`;t.goal=c?this.home:r.p.pos,n.objective(c?`home`:`carry`,``,this.n,3),n.hand(this.act()?`pounce`:F(t.player.pos,t.goal)<10?`soft`:`move`,!0)}get approach(){let e=this.g;return(this.step===`find`||this.step===`return`)&&!!e.goal&&F(e.player.pos,e.goal)<8}},c5=class extends a5{title=`帶幼狼出門`;plan=[];i=0;voles=[];side0=0;leapSide=0;passes=0;lone=null;danger=0;base={x:0,z:0};hinted=0;constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第七章　第一次出門`)}get feat(){return this.i*10+this.kids.filter(e=>e.n>0).length+this.passes}get L(){return this.plan[this.i]}start(e){let t=this.g,n=this.T,r=fr(n.seed+21),i=n.story?a0(`newDen`):{x:un[n.region].x,z:un[n.region].z};this.dress(n),t.snowAmt=0;let a=n.story?{x:i.x-4,z:i.z-12}:r5(t,i,r()*6.28,12,4,r),o=n.story?[`leap`,`hide`,`stray`,`vole`]:r()<.5?[`leap`,`stray`,`vole`]:[`vole`,`hide`,`leap`],s=a,c=n.story?3.5:r()*6.28;for(let e of o){let i=r5(t,s,c,n.story?34:30,e===`leap`?4.4:6,r);this.plan.push({k:e,p:i,yaw:Math.atan2(i.x-s.x,i.z-s.z)}),c=Math.atan2(i.x-s.x,i.z-s.z)+(r()-.5)*1.4,s=i}this.i=Math.min(e,o.length-1);let l=this.i?this.plan[this.i-1].p:a,u=Math.atan2(this.L.p.x-l.x,this.L.p.z-l.z);if(t.team(t.crew(1).slice(0,1),l.x,l.z,u),this.bring(3,l.x,l.z,u),this.hawk.onHit=e=>{this.stat.mate++,e.stun=1,e.shoveX=Math.sin(this.g.env.t)*5,t.sound.at(`pupcry`,e.pos,1),t.sound.at(`thump`,e.pos,.6,1.3),t.shake=.4,t.stage.puffs.burst(e.pos,12,2,.4,.5)},t.stage.spring.logs.lay(this.plan.filter(e=>e.k===`leap`).map(e=>({...e.p,yaw:e.yaw}))),this.go(`walk`),n.story&&!e){let e=t.player,n=u+2.6;t.cine(6.4,(t,r,i)=>{let a=r*r*(3-2*r),o=n-a*1.5,s=2.5+a*1.6;i.pos.set(e.pos.x+Math.sin(o)*s,e.pos.y+.42+a*.9,e.pos.z+Math.cos(o)*s),i.look.set(e.pos.x-Math.sin(u)*(1.4-a),e.pos.y+.45+a*.4,e.pos.z-Math.cos(u)*(1.4-a)),i.fov=42+a*8}),t.say(`雪開始化了。`,2.8),t.after(3.1,()=>t.say(`帶牠們出門看看。`,2.8))}}end(){super.end(),this.g.stage.spring.logs.lay([])}lead(){return this.step===`hide`?this.g.goal??this.L.p:this.step===`vole`?this.near()??this.nigh()??this.L.p:this.step===`walk`?this.L.p:this.step===`stray`?this.g.carrying?this.base:this.lone?.p.pos||null:this.step===`leap`?this.L.p:null}skill(){return this.step===`leap`?`leap`:this.step===`vole`?`vole`:super.skill()}get pace(){return this.step===`vole`?2.4:4.6}nigh(){let e=this.g.player.pos,t=null,n=1e9;for(let r of this.voles)if(!r.got&&!r.who){let i=F(r,e);i<n&&(n=i,t=r)}return t}get guide(){return this.step===`walk`||this.step===`stray`}get nosy(){return!1}cozy(){return!1}rel(e){let t=this.L,n=e.x-t.p.x,r=e.z-t.p.z;return{f:n*Math.sin(t.yaw)+r*Math.cos(t.yaw),s:n*Math.cos(t.yaw)-r*Math.sin(t.yaw)}}seat(e,t){let n=this.L,r=(e-(this.all-1)/2)*1.15;return{x:n.p.x+Math.sin(n.yaw)*t+Math.cos(n.yaw)*r,z:n.p.z+Math.cos(n.yaw)*t-Math.sin(n.yaw)*r}}open(){let e=this.g,t=this.L;e.track(this.i),this.hinted=0;for(let e of this.kids)e.n=0,e.eye=0,e.fly=0,e.bore=N(9,14),e.st=`watch`;if(this.go(t.k),t.k===`leap`)this.side0=-1,this.kids.forEach((e,t)=>e.at=this.seat(t,-2.7));else if(t.k===`vole`){this.kids.forEach((e,t)=>e.at=this.seat(t,-1.2)),this.voles=[];for(let e=0;e<5;e++)this.pop(e<2)}else if(t.k===`hide`){this.passes=X.run?.hidePasses||0,this.kids.forEach((e,t)=>e.at=this.seat(t,.8));let n=this.T.story?this.hawk.enter(t.p):(this.hawk.circle(t.p),0);if(this.danger=3.4,e.sound.at(`caw`,this.hawk.p,1,.62,80),e.note(`eagle`),this.T.story){let r=this.hawk,i=Math.sin(n),a=Math.cos(n),o=t.p.x-i*6.5,s=t.p.z-a*6.5,c=Math.max(U(o,s),U(t.p.x,t.p.z))+.75;this.danger=5.2,e.cine(3.5,(e,t,n)=>{let l=_(r.p.x-o,r.p.z-s),u=Math.min((r.p.y-c)/Math.max(l,1),.62)*.62;n.pos.set(o-i*t*.5,c,s-a*t*.5),n.look.set(o+i*10,c+u*10,s+a*10),n.fov=44})}}else{this.base={x:t.p.x,z:t.p.z},this.kids.forEach((e,t)=>e.at=this.seat(t,0)),this.lone=this.kids[Math.floor(N(this.all-.01))];let n=this.lone,r=Math.random;n.mark=r5(e,t.p,t.yaw+1.5,34,3,r),e.after(1.4,()=>{n.st=`stray`,n.t=0,e.sound.at(`pupcry`,n.p.pos,.6,1.25)})}}pop(e=!1){let t=this.L,n=N(6.28),r=e?N(3,4.8):N(4.2,8.5);this.voles.push({x:t.p.x+Math.sin(n)*r,z:t.p.z+Math.cos(n)*r,t:N(.2,2),up:0,got:!1,who:null})}nl=0;ne=0;count(){this.nl=this.ne=0;for(let e of this.kids)e.n<1&&(this.nl++,e.eye>.7&&e.st===`watch`&&this.ne++);return this.nl}get taught(){for(let e of this.kids)if(e.n<1||e.st!==`ok`)return!1;return!0}get eyes(){return this.kids.filter(e=>e.n<1&&e.eye>.7&&e.st===`watch`)}tick(e){let t=this.g,n=t.hud,r=t.player;switch(this.hawk.update(e),this.bugs(),this.step!==`walk`&&this.step!==`over`&&this.step!==`rest`&&(t.goal=null),this.step){case`walk`:t.goal=this.L.p,n.objective(`follow`,`帶路`);for(let e of this.kids)e.st!==`follow`&&(e.st=`follow`);F(r.pos,this.L.p)<(this.L.k===`leap`?5.5:6)&&this.open();break;case`leap`:{let e=this.rel(r.pos),n=this.side0,i=e.f>.1?1:e.f<-.1?-1:n;if(Math.abs(e.s)<2.7&&Math.abs(e.f)<.5&&!r.airborne){let t=e.f>0?1:-1,n=this.L;r.pos.x+=Math.sin(n.yaw)*t*(.5-Math.abs(e.f)),r.pos.z+=Math.cos(n.yaw)*t*(.5-Math.abs(e.f))}i!==n&&(this.side0=i,this.leapSide===-i&&Math.abs(e.s)<3.2&&(this.leapSide=0,this.shown())),r.airborne||(this.leapSide=0),this.teach(`撲過木頭`,this.facing?`pounce`:`move`),(Math.abs(e.s)>2.6||Math.abs(e.f)>4.6)&&(t.goal=this.L.p),this.taught&&this.done();break}case`vole`:for(let n of this.voles)n.got||(n.t-=e,n.t<0&&(n.up=n.up>0?0:1,n.t=n.up?N(1.8,2.8):N(.5,1.1),n.up&&F(n,r.pos)<16&&t.sound.at(`pupcry`,n,.12,2.4)));this.drawVoles();{let e=this.near(),n=e?null:this.nigh(),i=!!n&&F(n,r.pos)>5;i&&(t.goal=n),this.teach(`抓田鼠`,e?`pounce`:i?`move`:``)}this.taught&&this.done();break;case`hide`:this.watchSky(e);break;case`stray`:{let i=this.lone;if(i.st!==`stray`&&!i.p.carried&&!t.carrying&&i.n<1){n.objective(`eye`,``);break}if(i.n>=1){this.st>1.2&&this.done();break}if(t.carrying){let e=F(r.pos,this.base);n.objective(`home`),t.goal=this.base,n.hand(`move`),e<1.5&&(t.drop(),this.home(i))}else{n.objective(`carry`,`叼回${i.p.name}`),t.goal=i.p.pos;let a=F(r.pos,i.p.pos);n.hand(a<2?`pounce`:``),this.danger-=e,this.danger<0&&this.hawk.st===`circle`&&(this.danger=12,this.hawk.dive(i.p))}this.hawk.st===`dive`&&(F(r.pos,this.hawk.p)<3.4||t.carrying===i.p)&&(this.hawk.scare(),this.stat.nice+=.5,t.hud.cue(`safe`,!0))}}}shown(){let e=this.g,t=this.eyes;if(!t.length)e.hud.cue(`eye`);else if(t.length===this.count()&&(this.stat.nice++,e.hud.cue(`eye`,!0)),e.sound.play(`chime`,.4,1+t.length*.1),t.forEach((e,t)=>{e.n=1,e.st=`try`,e.t=.5+t*.75,e.mark={x:0,z:0}}),e.buzz(14*t.length),e.coach.did(this.step),this.step===`leap`&&t.length===this.all){let t=this.L,n=this.side0,r=U(t.p.x,t.p.z);e.after(.55,()=>{if(this.step===`leap`){let i=this.rel(e.player.pos).s>0?-1:1,a=Math.sin(t.yaw)*n,o=Math.cos(t.yaw)*n,s=Math.cos(t.yaw)*i,c=-Math.sin(t.yaw)*i;e.cine(5,(e,n,i)=>{let l=3.5-n*.3,u=2.9+n*.5;i.pos.set(t.p.x+s*l+a*u,0,t.p.z+c*l+o*u),i.pos.y=Math.max(r,U(i.pos.x,i.pos.z))+.95,i.look.set(t.p.x+a*.5-s*.3,r+.62,t.p.z+o*.5-c*.3),i.fov=46})}})}}teach(e,t){let n=this.g,r=this.count(),i=this.ne;n.hud.objective(`eye`,e,this.all-r,this.all);let a=r>0&&i===r;n.hud.hand(a?t:r&&this.kids.some(e=>e.fly>0&&e.n<1)&&this.st>7&&n.howlCd<0?`howl`:``),a&&!this.hinted&&(this.hinted=1,n.sound.play(`chime`,.22,1.5))}done(){let e=this.g;if(e.sound.play(`chime`,.6),this.i+1>=this.plan.length)this.finale();else{this.i++,e.track(this.i);for(let e of this.kids)e.st=`follow`,e.n=0;this.voles=[],e.stage.spring.bugs.flush(`vole`,0),this.go(`walk`)}}near(){let e=this.g.player.pos,t=null,n=5.4;for(let r of this.voles)if(!r.got&&r.up&&!r.who){let i=F(r,e);i<n&&(n=i,t=r)}return t}drawVoles(){let e=this.g.stage.spring.bugs,t=this.g.env.t,n=0;for(let r of this.voles)r.got||e.put(`vole`,n++,r.x,U(r.x,r.z)+(r.up?.02:-.05),r.z,r.x*7+Math.sin(t*1.5+r.z)*.5,r.up?-.75:0,r.up?1.5:.01);e.flush(`vole`,n)}snatch(e,t){let n=this.g;e.got=!0,n.stage.puffs.burst(t.rig.mouth,8,1.6,.35,.5),n.sound.at(`thump`,e,.4,1.6),t.rig.want.feed=.8,n.after(.6,()=>t.rig.want.feed=0),this.voles.filter(e=>!e.got).length<4&&this.pop()}get facing(){let e=this.rel(this.g.player.pos),t=this.g.input;return this.step===`leap`&&Math.abs(e.f)<4.3&&Math.abs(e.s)<3&&(t.mag<.15||Math.abs(G(this.g.player.wantYaw-this.L.yaw-(e.f>0?Math.PI:0)))<1.3)}act(){return(this.facing||this.step===`vole`&&this.g.sta>=.06&&this.near())&&this.count()>0&&this.ne===this.nl?`pounce`:this.step===`stray`&&!this.g.carrying&&this.lone?.st===`stray`&&F(this.lone.p.pos,this.g.player.pos)<2.4?`carry`:null}onAct(){let e=this.g,t=e.player;if(this.step===`leap`){if(t.airborne||t.stun>0)return;let n=this.rel(t.pos).f,r=this.L.yaw+(n>0?Math.PI:0);this.side0=this.leapSide=n>0?1:-1,t.rig.yaw=t.wantYaw=r,t.leap(r,V(Math.abs(n)+1.7,3.2,6)),e.sound.play(`whoosh`,.45);return}if(this.step===`stray`){this.danger=14,this.hawk.st===`dive`&&this.hawk.scare(),e.grab(this.lone.p),e.note(`mouth`);return}let n=this.near();if(!n||t.airborne||e.sta<.06)return;n.who=this.kids[0];let r=F(n,t.pos),i=Math.atan2(n.x-t.pos.x,n.z-t.pos.z);t.wantYaw=i,t.leap(i,V(r-.3,1,5.2)),e.sound.play(`whoosh`,.45),e.sta=Math.max(0,e.sta-.08),e.after(.46,()=>{this.snatch(n,t),e.food=Math.min(1,e.food+.05),this.shown()})}autoHide=!1;watchSky(e){let t=this.g,n=t.hud,r=t.player,i=this.hawk,a=r.rig.want.crouch>.5||r.rig.want.lie>.5,o=this.T.story?2:3;if(this.danger-=e,t.stalk&&(t.guide?t.guide.hide!==`manual`:t.coach.lending)?this.autoHide=!0:t.stalk||(this.autoHide=!1),n.objective(`stalk`,``,this.passes,o),n.hand(!t.stalk&&(i.st===`pass`||this.danger<2.2)?`stalk`:``),i.st===`circle`&&this.danger<0){if(this.passes>=o){i.off(),this.done();return}this.danger=9,i.pass(this.L.p)}if(i.st===`pass`&&!i.over){if(F(i.p,this.L.p)<15){let e=this.kids.find(e=>e.p.rig.want.crouch<.5);(e||!a)&&(i.dive((e||this.kids[0]).p),t.hud.cue(`warn`))}}else i.st===`pass`&&i.over&&this.danger>4&&(a&&t.stalk&&!this.autoHide&&t.coach.did(`hide`),this.passes++,X.run&&(X.run.hidePasses=this.passes),this.danger=3.6,t.track(this.i),t.sound.play(`chime`,.4,1.1),n.cue(`safe`,!0),this.passes===o&&this.stat.nice++);if(i.st===`dive`){let e=F(r.pos,i.prey.pos);t.goal=i.prey.pos,n.hand(e<2.6?`pounce`:`move`,!0),e<2.6&&F(r.pos,i.p)<5&&(r.airborne||r.howlT>0||e<1.6)&&(i.scare(),this.danger=5,n.cue(`safe`,!0),t.shake=.3)}else F(r.pos,this.L.p)>7&&(t.goal=this.L.p,n.hand(`move`,!0))}get rest(){return this.step===`hide`&&this.g.stalk&&this.hawk.st!==`dive`&&F(this.g.player.pos,this.L.p)<7}keys(){return this.step===`hide`?[`stalk`]:this.kids.some(e=>e.fly>0)?[`howl`]:[]}home(e){e.n=1,e.st=`watch`,e.eye=1,this.lick(e),this.st=0,this.hawk.off()}kid(e,t){let n=this.g,r=n.player,i=e.p,a=i.rig.want;if(a.crouch=a.sit=a.lie=a.feed=0,i.look(null),i.carried||i.stun>0)i.wantSpeed=0;else if(e.t-=t,this.step===`rest`)i.wantSpeed=0,a.lie=1;else switch(e.st){case`follow`:this.follow(e);break;case`watch`:this.step===`hide`&&r.rig.want.crouch>.5&&e.eye>.35&&F(r.pos,i.pos)<11?(i.wantSpeed=0,a.crouch=1,a.lie=.5,e.eye=Math.max(e.eye,.5),e.fly=0):this.watch(e,t,this.step!==`stray`);break;case`try`:if(e.t>0){i.wantSpeed=0,i.look(r.rig.headPos);break}this.step===`vole`?this.catch(e):this.over(e);break;case`ok`:this.step===`leap`?i.go(e.at,3,.3):i.wantSpeed=0,a.sit=+(i.speed<.3),i.look(r.rig.headPos);break;case`stray`:i.go(e.mark,n.guide?.easy&&F(r.pos,i.pos)<8?1.5:3.4,.6)<1.2&&(i.wantSpeed=0,Math.random()<t*1.2&&i.leap(i.yaw+N(-1,1),.8)),Math.random()<t*.3&&n.sound.at(`pupcry`,i.pos,.5,1.2)}}over(e){let t=this.g,n=e.p,r=this.L,i=this.rel(n.pos),a=this.side0,o=r.yaw+(a>0?0:Math.PI);if(i.f*a>.9&&!n.airborne){e.st=`ok`,e.at=this.seat(e.slot,2.6*a),this.lick(e);return}if(n.airborne)return;let s={x:r.p.x-Math.sin(r.yaw)*a*1.5+Math.cos(r.yaw)*V(i.s,-2,2),z:r.p.z-Math.cos(r.yaw)*a*1.5-Math.sin(r.yaw)*V(i.s,-2,2)};if(n.go(s,5,.25)<.6){let r=!e.mark.x&&e.slot===this.i%this.all;if(e.mark.x=1,n.wantYaw=o,Math.abs(G(n.yaw-o))>.5){n.wantSpeed=.4;return}r?(n.leap(o,.9),e.t=1.9,t.after(.4,()=>{n.stun=.8,n.shoveX=-Math.sin(o)*2.4,n.shoveZ=-Math.cos(o)*2.4,t.sound.at(`thump`,n.pos,.35,1.7),t.sound.at(`pupcry`,n.pos,.6,1.2),n.rig.want.shake=1,t.after(.9,()=>n.rig.want.shake=0)})):(n.leap(o,3.1),t.sound.at(`whoosh`,n.pos,.25,1.6))}}catch(e){let t=this.g,n=e.p,r=this.voles.find(t=>t.who===e&&!t.got);if(!r){if(!(r=this.voles.filter(e=>!e.got&&!e.who).sort((e,t)=>F(e,n.pos)-F(t,n.pos))[0])){this.pop();return}r.who=e}if(!n.airborne&&n.go(r,4.6,.3)<1.9){r.up=1,r.t=2;let i=Math.atan2(r.x-n.pos.x,r.z-n.pos.z),a=r;n.leap(i,V(F(r,n.pos),.8,2)),e.t=.7,t.after(.5,()=>{this.snatch(a,n),e.st=`ok`,this.lick(e),t.food=Math.min(1,t.food+.02)})}}marks(){let e=this.g;if(this.step===`leap`||this.step===`vole`||this.step===`hide`)for(let t of this.kids)t.st===`watch`&&t.n<1&&e.mark(t.p.pos,.85,`@eye`,t.eye>.7?`go`:`dim`);if(this.step===`vole`){let t=this.near();t&&e.mark(t,.5,`@pounce`,`go`)}this.step===`leap`&&(this.count(),this.nl&&this.ne===this.nl&&e.mark(this.L.p,1,`@pounce`,`go`)),this.hawk.st===`pass`&&!this.hawk.over&&e.mark(this.hawk.p,this.hawk.p.y-U(this.hawk.p.x,this.hawk.p.z)+.8,`@eye`,`hot`),this.hawk.st===`dive`&&this.hawk.prey&&e.mark(this.hawk.prey.pos,1.1,`@warn`,`hot`)}finale(){let e=this.g,t=e.player;e.clinch(),this.go(`rest`),e.goal=null,e.hud.objective(``),e.note(`outing`),e.sound.mood(`den`),e.hud.fade(1,.5).then(()=>{e.stage.sky.set(`dusk`);let n=this.L.p,r=this.L.yaw;t.place(n.x,n.z,r),this.lying=!0,t.pose({lie:1}),this.kids.forEach((e,t)=>{e.p.place(n.x+Math.cos(r)*(.62+t*.05)+Math.sin(r)*(.55-t*.5),n.z-Math.sin(r)*(.62+t*.05)+Math.cos(r)*(.55-t*.5),r-.5+t*.5),e.p.pose({lie:1})});for(let t of e.mates)t.here=!1,t.place(n.x-Math.cos(r)*1.6,n.z+Math.sin(r)*1.6,r+.4),t.pose({sit:1});e.hud.fade(0,.9),this.T.story&&e.after(1,()=>e.say(`都學會了。`,3));let i=r+1.2;e.cine(7,o0(()=>t.pos,i,i+.7,2.6,3.9,.75,40,.35),()=>{this.go(`over`),this.lying=!1,e.finish()})})}},l5=class extends a5{title=`浮冰`;F=new t5(this.g);z0=0;raft;lost;n=0;need=1;wet=0;moose=[];side=1;from=-1;hop=0;inW=!1;peek=0;lack=0;aimed=0;way=null;spot=null;wayT=0;tgt=null;tx=0;tz=0;constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第八章　浮冰`)}get feat(){return this.n*5+(this.g.carrying?3:0)+Math.floor(this.hop/4)}get escort(){let e=this.g.player.pos;return this.step===`chase`&&!this.onRiver&&dr(e.x,e.z)<12}get nosy(){return!1}cozy(){return!1}start(e){let t=this.g,n=this.T,r=fr(n.seed+33);this.dress(n),t.snowAmt=.05,t.wind.set(.4,0,-2),this.need=n.hard?3:2,this.n=Math.min(e,this.need-1);let i=this.n>0;this.from=i?1:-1,this.z0=n.story?-62:-40-r()*60,this.side=1;let a=this.z0,o=is(a)+this.from*(co(a)*1.15+7),s=-this.from*Math.PI*.82;t.team(t.crew(1).slice(0,2),o,a+6,s);for(let[e,n]of t.mates.entries())if(e===0){n.here=!1;let e=this.bank(a-40,1,5);n.place(e.x,e.z,-1.6)}if(this.bring(3,o,a+6,s),i){for(let e=0;e<this.n;e++)this.kids[(e+1)%this.all].n=1;for(let e of this.kids)if(e.n<1){let t=this.bank(a-2+e.slot*1.6,-1,4+e.slot*.7);e.p.place(t.x,t.z,1.6)}}if(this.F.open(a-24,n.seed+9,n.hard?1:n.story?0:.4),t.float(this.F),t.stage.spring.flow(1.9),this.go(`shore`),n.story&&!e){let e=t.player;t.cine(5.6,(t,n,r)=>{let i=n*n*(3-2*n),o=is(a-6);r.pos.set(e.pos.x-3.4+i*1.2,e.pos.y+3.2-i*1.6,e.pos.z+5.2-i*1.4),r.look.set(o-12*(1-i)-8*i,.4,a-26+i*17),r.fov=46+i*5}),t.say(`河醒了。`,3)}}end(){super.end(),this.F.close(),this.g.float(null);for(let e of this.moose)e.c.remove();this.moose=[],this.g.stage.spring.flow(0)}bank(e,t,n){let r=(is(e+1.5)-is(e-1.5))/3,i=_(1,r);return{x:is(e)+t*(co(e)+n)*i,z:e}}lead(){let e=this.g,t=e.player.pos;return this.onRiver&&this.spot&&e.guide?{x:t.x+Math.sin(this.spot.yaw)*this.spot.d,z:t.z+Math.cos(this.spot.yaw)*this.spot.d}:this.onRiver&&!this.over&&this.way?{x:t.x+Math.sin(this.way.yaw)*6,z:t.z+Math.cos(this.way.yaw)*6}:this.step===`chase`||this.step===`calve`?this.lost.p.pos:this.step===`back`?this.shore:this.step===`shore`?this.bank(this.z0-4,this.from,1.5):e.goal}get shore(){let e=this.g.player.pos;return this.bank(e.z-5,this.side,3)}calve(){let e=this.g,t=e.player.pos.z-9,n=this.kids[(this.n+1)%this.all];this.lost=n,this.go(`calve`);let r=this.F.make(t,-this.side*.62,1.8,1);r.own=!0,r.vz=0,this.raft=r;let i=this.F.list;for(let e=i.length-1;e>=0;e--)_(i[e].x-(is(t)-this.side*co(t)*.55),i[e].z-t)<5&&i.splice(e,1);i.unshift(r),this.F.update(0),n.st=`hide`,n.p.place(r.x,r.z,1.2),n.p.floe=r,e.sound.play(`icebreak`,.9,.9),e.shake=.5;let a=e.player;a.face(r),e.cine(3.6,(t,i,o)=>{o.pos.set(a.pos.x-1.5,a.pos.y+1.7,a.pos.z+3.4),o.look.set(r.x,r.y+.4,r.z),o.fov=48-Math.min(1,t/1.4)*12,r.vz=-Math.min(1.15,t*.5),t>.9&&e.once(`cry`+this.n,()=>e.sound.at(`pupcry`,n.p.pos,1,1.1))},()=>{r.z=Math.min(r.z,a.pos.z-30),r.u=-this.side*.1,r.vz=-1.9,this.go(`chase`),e.sound.mood(`chase`)})}herd(){let e=this.g,t=e.player.pos.z-26,n=Object.create(e.env,{ground:{value:U}});for(let r=0;r<5;r++){let i=new gs(n,r?`deer`:`stag`,`moose`,r===4?.95:r?1.42:1.5),a=this.bank(t-r*1.2,-1,9+r*5.2);i.ghost=!0,i.place(a.x,a.z,1.5),e.extra.push(i),this.moose.push({c:i,t:r})}e.note(`moose`)}swim(e){let t=this.g,n=t.player;for(let{c:r}of this.moose){let i=r.swim;r.wantYaw=Math.PI/2+.12,r.wantSpeed=i?2.5:4,i&&(r.pos.z-=e*.7);for(let t of this.F.list){let n=t.x-r.pos.x,i=t.z-r.pos.z,a=_(n,i),o=t.r*t.k+.7;a<o&&!t.own&&(t.z+=i/(a||1)*(o-a)*Math.min(1,e*7),t.u=V(t.u+n/(a||1)*(o-a)*Math.min(.06,e*1.2),-.95,.95),t.tx=m(t.tx,n/o*.12,6,e))}let a=F(r.pos,n.pos);a<1.5&&!n.airborne&&i&&t.once(`mo`+this.moose.length,()=>{t.after(2,()=>t.free(`mo`+this.moose.length)),n.shoveX=(n.pos.x-r.pos.x)/a*4,n.shoveZ=(n.pos.z-r.pos.z)/a*4,t.sound.at(`snort`,r.pos,1,.7),t.shake=.3}),i&&Math.random()<e*5&&t.stage.puffs.splash(r.pos,4,1.5,.8)}}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.F;i.mid=m(i.mid,r.pos.z-14,1.2,e),i.update(e),this.bugs(),this.swim(e);for(let t of this.kids)if(!t.p.carried){let n=t.p.floe;i.ride(t.p,e),n&&t.st===`hide`&&(t.p.pos.x=n.x,t.p.pos.z=n.z,t.p.floe=n)}if(this.dry+=e,i.ride(r,e),this.tgt&&r.airborne){let e=this.tgt,t=r.flight;r.steer(e.x+e.vx*t+this.tx,e.z+e.vz*t+this.tz)}else this.tgt=null;this.water(e),this.scan(e),t.goal=null;let a=t.mates[0];if(a&&!a.here){let e=this.bank(r.pos.z-7,this.side,3.2);a.go(e,7,1),a.look(r.rig.headPos),a.speed<.5&&a.face(r.pos)}switch(this.step){case`shore`:t.goal=this.bank(this.z0-4,this.from,1.5),n.objective(`follow`,`到河邊`),(dr(r.pos.x,r.pos.z)<5.5||this.st>14&&dr(r.pos.x,r.pos.z)<14)&&this.calve();break;case`chase`:{let a=this.lost,o=F(a.p.pos,r.pos);t.goal=o>3?a.p.pos:null,n.objective(`carry`),this.ask(this.hop<3||this.dry>4),Math.random()<e*.4&&t.sound.at(`pupcry`,a.p.pos,.8,N(1,1.2));{let n=this.raft,a=r.pos.z-n.z;if(n.vz=-i.speed(n.u)*V(1-(a-2)*.045,.4,1.4),t.guide?.easy&&this.dry>3&&(r.floe||r.swim)&&r.floe!==n){n.vz=V((r.pos.z-n.z)*.45,-4,2),n.u=m(n.u,V((r.pos.x-is(n.z))/(co(n.z)*.88),-.9,.9),.8,e);break}n.u=r.floe&&o<15?m(n.u,V((r.pos.x-is(r.pos.z))/co(r.pos.z)/.88,-.8,.8),.22,e):m(n.u,this.from<0?.22:-.15,.14,e)}break}case`back`:if(t.carrying!==this.lost.p){this.go(`chase`);break}t.goal=this.shore,n.objective(`home`),this.ask(this.st<4||this.dry>4),!this.moose.length&&this.st>.6&&this.herd(),dr(r.pos.x,r.pos.z)>1.2&&(r.pos.x-is(r.pos.z))*this.side>0&&!r.airborne&&r.swim!==!0&&this.landed()}i.draw()}water(e){let t=this.g,n=t.player,r=this.lack>1.2&&n.floe?this.F.toward(n.pos,this.aimed,14):null;if(r)r.pull=n.pos;else if(this.lack>1.2&&n.floe){let t=n.floe;t.u=V(t.u+Math.sin(this.aimed)*1.3*e/co(t.z),-.94,.94)}let i=this.inW;if(this.inW=n.swim,n.swim?(i||(this.stat.hurt++,t.stage.puffs.splash(n.pos,26,4.5,.8),t.buzz(50),this.wet=0,t.warmth=Math.max(.12,t.warmth-.1)),this.wet+=e,n.pos.z-=this.F.speed(0)*.8*e,Math.random()<e*5&&t.stage.puffs.splash(n.pos,3,1.4,.5)):i&&!n.airborne&&(n.rig.want.shake=1,t.after(.8,()=>n.rig.want.shake=0)),!n.floe||n.airborne)return;let a=n.floe;if(t.guide?.easy&&this.step===`back`&&this.dry>2.5&&!this.over&&(a.u=V(a.u+this.side*2.6*e/co(a.z),-.95,.95)),(this.peek-=e)<0){this.peek=.3;let e=this.step===`chase`?this.lost.p.pos:this.shore,r=t.carrying?5:5.4;this.aimed=Math.atan2(e.x-n.pos.x,e.z-n.pos.z),a.hold=!this.F.aim(n.pos,n.yaw,r,3.2),this.lack=this.F.aim(n.pos,this.aimed,r,.95)?0:this.lack+.3}let o=n.pos.x-a.x,s=n.pos.z-a.z,c=_(o,s),l=a.r*a.k-.28;c>l&&(n.pos.x=a.x+o/c*l,n.pos.z=a.z+s/c*l)}act(){let e=this.g;return this.step===`chase`&&this.can?`carry`:/^(chase|back)$/.test(this.step)&&dr(e.player.pos.x,e.player.pos.z)<1.4?`pounce`:null}ready(){return this.over||this.step===`chase`&&this.can}skill(){return this.step===`chase`&&this.can?`carry`:`floe`}get onRiver(){let e=this.g.player.pos;return/^(chase|back)$/.test(this.step)&&dr(e.x,e.z)<1.4}get rest(){return this.onRiver&&!this.over&&!(this.step===`chase`&&this.can)&&(this.g.player.airborne||!this.way&&(!this.g.guide||!!this.g.player.floe))}scan(e){let t=this.g,n=t.player;if(n.airborne){this.spot=null,this.over=!1;return}if(!this.onRiver||this.step===`chase`&&this.can){this.spot=null,this.over=!1,this.way=null;return}let r=t.carrying?5:5.4,i=t.input;if(this.spot=this.reach(i.mag>.15?n.wantYaw:n.yaw,r,i.mag>.15?.95:1.3),this.over=!!this.spot,(this.wayT-=e)<0){this.wayT=.25;let e=this.step===`chase`?this.lost.p.pos:this.shore,t=Math.atan2(e.x-n.pos.x,e.z-n.pos.z);this.way=this.F.aim(n.pos,t,r,.95)||this.F.aim(n.pos,t,r,2.2)}t.guide?.easy&&this.way&&(this.spot=this.reach(this.way.yaw,r,1),this.over=!!this.spot),!this.over&&this.way&&i.mag<.1&&t.coax>=3&&!t.coach.owes(`move`)&&(n.wantYaw=this.way.yaw)}ask(e){let t=this.g;t.hud.hand(this.step===`chase`&&this.can||this.over&&(e||t.coach.owes(`floe`))?`pounce`:this.onRiver&&!this.over&&this.way&&!t.player.airborne?`move`:``)}over=!1;dry=0;manualHop=!1;onLand(){let{x:e,z:t}=this.g.player.pos;this.manualHop&&(this.F.at(e,t)||dr(e,t)>=-.35)&&this.g.coach.did(`floe`),this.manualHop=!1}get can(){let e=this.g.player,t=F(this.lost.p.pos,e.pos);return!e.airborne&&(t<(this.g.guide?.easy?3.2:1.7)||t<2.5&&e.floe===this.raft)}onAct(){let e=this.g,t=e.player;if(t.airborne)return;if(this.step===`chase`&&this.can){let t=this.lost;t.st=`follow`,t.p.floe=null,e.grab(t.p),e.note(`mouth`),this.raft.own=!1,this.raft.u=V(this.raft.u,-.8,.8),this.go(`back`);return}let n=e.input.mag>.15,r=e.guide?.easy&&this.spot?this.spot.yaw:n?t.wantYaw:e.coach.lending&&this.way?this.way.yaw:t.yaw,i=n?.95:1.3,a=e.carrying?5:5.4,o=this.reach(r,a,i);if(!o){e.hud.cue(`eye`);return}this.manualHop=!e.coach.lending,this.hop++,this.dry=0;let s=o.yaw,c=o.d;if(t.rig.yaw=s,t.wantYaw=s,t.leap(s,c),this.tgt=o.f,o.f){let e=o.f,t=e.r*e.k*.34;this.tx=-Math.sin(s)*t,this.tz=-Math.cos(s)*t}e.sound.play(`whoosh`,.5,N(.95,1.1)),e.stage.puffs.splash(t.pos,6,1.8,.4),e.sta=Math.max(.1,e.sta-.035)}reach(e,t,n){let r=this.g.player,i=this.F;return i.aim(r.pos,e,t,n)||i.aim(r.pos,e,t+.5,1.7)||(r.swim?i.aim(r.pos,e,t+.5,3.2):null)}marks(){this.step===`chase`&&this.can?this.g.mark(this.lost.p.pos,.95,`@carry`,`hot`):this.spot?.f&&this.g.mark(this.spot.f,.35,`@pounce`,`go`)}landed(){let e=this.g,t=this.lost,n=e.player;if(e.drop(),this.n++,this.lick(t),t.n=1,t.eye=1,this.n<this.need?e.track(this.n):e.clinch(),e.sound.mood(`calm`),e.hud.cue(`safe`,!0),this.n<this.need){this.from=this.side,this.z0=n.pos.z-10,this.go(`shore`);return}this.go(`over`),e.goal=null,e.hud.objective(``);let r={x:n.pos.x,z:n.pos.z},i=e.mates[0];e.after(.9,()=>{e.sound.play(`icebreak`,1,.5),e.shake=.8,e.stage.spring.burst(r.z+40)}),e.cine(this.T.story?7.4:4.6,(t,a,o)=>{let s=V(t/1.2,0,1),c=is(r.z+6);o.pos.set(r.x+3.4,n.pos.y+2.3+s*1.3,r.z-6.4),o.look.set(r.x+(c-r.x)*s*.6,.4,r.z+4+s*11),o.fov=46+s*8,this.F.flow=1.9+V((t-1.1)*3,0,5.4),e.shake=Math.max(e.shake,t>1&&t<5?.22:0),n.face({x:c,z:r.z+14}),i?.face({x:c,z:r.z+14})},()=>void e.finish()),this.T.story&&e.after(3.6,()=>e.say(`冬天漂遠了`,3.2))}kid(e,t){let n=e.p,r=n.rig.want;if(r.crouch=r.sit=r.lie=0,n.look(null),n.carried){n.wantSpeed=0;return}if(e.st===`hide`){n.wantSpeed=0,r.crouch=Math.sin(this.g.env.t*2)>.2?.8:.2,n.look(this.g.player.rig.headPos),n.face(this.g.player.pos);return}if(this.step===`shore`){this.follow(e),dr(n.pos.x,n.pos.z)<2.4&&(n.wantSpeed=0,r.sit=1);return}let i=this.g.player,a=e.n>0?this.side:-1,o=i.pos.z-2+e.slot*1.6,s=this.bank(n.pos.z+V(o-n.pos.z,-5,5),a,4+e.slot*.7);n.go(s,6,.8),n.speed<.4&&(r.sit=1,n.look(i.rig.headPos))}},u5=class extends a5{title=`兩家人`;sow;cub;c={x:0,z:0};q;mood=`feed`;mt=3;from={x:0,z:0};sus=0;B=null;swat=0;constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第九章　兩家人`)}get feat(){return(this.g.carrying?4:0)+Math.round(40-F(this.g.player.pos,this.c))/8+(this.B?Math.round((1-this.B.resolve)*10)+10:0)}get escort(){return!this.red&&/^(sneak|back)$/.test(this.step)}get halt(){return this.red&&(this.step===`sneak`||this.step===`back`)}get rest(){return this.halt&&this.g.input.mag<=.1}get pace(){return 1.3}get nosy(){return!1}cozy(){return!1}keys(){return[`stalk`]}get red(){return this.mood===`rise`||this.mood===`look`}went=!1;cancel=0;helped=!1;get canStop(){return this.went&&this.g.input.stickCancel===this.cancel}onOrder(e,t=!1){!t&&this.step===`fight`&&e===`drive`&&(this.helped=!0)}onHit(e,t){this.step===`fight`&&e===this.B&&t&&!this.g.coach.lending&&(this.helped=!0)}get wary(){return this.step===`sneak`||this.step===`back`?this.sus:null}lead(){return this.step===`sneak`?this.q.p.pos:this.step===`back`?this.from:this.step===`fight`&&this.B&&!this.B.away?this.B.pos:null}start(e){let t=this.g,n=this.T,r=fr(n.seed+41);this.dress(n),t.snowAmt=0;let i=un[n.region],a=r()*6.28;this.c=r5(t,{x:i.x,z:i.z},a,14,7,r);let o=Math.atan2(this.c.x-i.x,this.c.z-i.z)+Math.PI+(r()-.5);this.from=r5(t,this.c,o,34,4,r);let s=Math.atan2(this.c.x-this.from.x,this.c.z-this.from.z);if(t.team(t.crew(),this.from.x,this.from.z,s),this.bring(3,this.from.x,this.from.z,s),t.stage.sky.set(`morning`),t.stage.understory?.place(`thaw`,this.from,s),this.sow=new gs(t.env,`bear`,`sow`,1.12),this.sow.ghost=!0,this.sow.place(this.c.x+Math.sin(s)*5,this.c.z+Math.cos(s)*5,s+1.4),this.cub=new gs(t.env,`bear`,`cub`,.4),this.cub.ghost=!0,this.cub.place(this.c.x+1,this.c.z,0),t.extra.push(this.sow,this.cub),this.q=this.kids[this.all-1],this.q.st=`stray`,this.q.p.place(this.c.x-1,this.c.z,1.5),t.note(`sow`),e)this.home(!0);else if(this.go(`sneak`),this.mt=4,n.story){let e=t.stage.forest,n={x:t.player.pos.x,z:t.player.pos.z},r=this.c.x+Math.sin(s)*3,i=this.c.z+Math.cos(s)*3,a=.3,o=1e9;for(let t=0;t<25;t++){let c=(t&1?-1:1)*(t+2>>1)*.1,l=n.x-Math.sin(s+c)*4,u=n.z-Math.cos(s+c)*4,d=r-l,f=i-u,p=_(d,f),m=Math.abs(c);for(let t of e.trees){let e=t.x-l,n=t.z-u,r=(e*d+n*f)/p;r>0&&r<p+1&&Math.abs(e*f-n*d)/p<(t.kind<2?.8+t.h*.16:2.3)&&(m+=5)}m<o&&(o=m,a=c)}t.cine(6,(e,r,i)=>{let o=V(r*1.5,0,1),c=o*o*(3-2*o),l=t.player.pos;i.pos.set(n.x-Math.sin(s+a)*4,l.y+1.5,n.z-Math.cos(s+a)*4),i.look.set(this.c.x+Math.sin(s)*3*c,U(this.c.x,this.c.z)+.8,this.c.z+Math.cos(s)*3*c),i.fov=48-c*30}),t.say(`牠交了新朋友。`,2.6),t.after(3.1,()=>t.say(`熊媽媽好大`,2.8))}}play(e,t,n,r){let i=this.g.env.t*1.1,a=this.c.x+Math.sin(i+n)*1.5,o=this.c.z+Math.cos(i*1.13+n)*1.5;e.go({x:a,z:o},3,.2),Math.random()<r*.8&&!e.airborne&&e.leap(Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),.9)}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.sow,a=i.rig.want;switch(this.bugs(),this.step!==`over`&&(this.step===`fight`?this.cub.go({x:i.pos.x-Math.sin(i.yaw)*2,z:i.pos.z-Math.cos(i.yaw)*2},4,.8):this.play(this.cub,this.q.p,0,e)),(this.step===`sneak`||this.step===`back`)&&this.watchMe(e),this.step){case`sneak`:{let e=F(r.pos,this.q.p.pos);t.goal=this.q.p.pos;let i=this.red;n.objective(i?`still`:`stalk`),n.hand(i?t.input.mag>.1?`stop`:``:this.act()?`pounce`:!t.stalk&&this.st>1?`stalk`:t.stalk&&(this.st<16||e<6)?`soft`:`move`);break}case`back`:{if(t.carrying!==this.q.p){this.q.st=`stray`,this.go(`sneak`);break}let i=F(r.pos,this.from);t.goal=this.from;let a=this.red;n.objective(a?`still`:`home`);let o=t.coach.owes(`stop`);i<6&&o&&this.mood===`feed`&&t.input.mag<=.1&&t.coach.wait(e,`stop`),i<6&&o&&this.mood===`feed`&&t.input.mag>.1&&(this.mt=Math.min(this.mt,.45)),n.hand(a?t.input.mag>.1?`stop`:``:`move`,o),i<6&&!o&&this.home(!1);break}case`fight`:{let o=this.B;if(a.feed=0,!o.away){let n=F(i.pos,o.pos);i.look(o.rig.headPos),this.swat-=e,n>3.4?(i.go(o.pos,6,2.6),a.rear=0):(i.wantSpeed=0,i.face(o.pos),a.rear=this.swat<.7?.9:0,this.swat<0&&(this.swat=2.6,o.nip(i,.035),o.shoveX=Math.sin(i.yaw)*4,o.shoveZ=Math.cos(i.yaw)*4,t.sound.at(`thump`,o.pos,1,.7),t.sound.at(`roar`,i.pos,.8,1.15),t.shake=.4))}let s=this.helped;o.floor=!s&&this.T.story&&(this.st<25||t.coach.owes(`drive`)&&t.coach.owes(`pounce`))?.7:0,t.goal=F(o.pos,r.pos)>9?o.pos:null,n.bear(`bear`,o.resolve,-1),n.objective(`claw`,`一起趕走牠`),n.hand(t.sweet(o)?`pounce`:!s&&this.st>1.5?`drive`:``),o.away&&this.peace()}}}watchMe(e){let t=this.g,n=this.sow,r=n.rig.want,i=t.player,a=F(i.pos,n.pos);if(this.mt-=e,r.feed=+(this.mood===`feed`),r.rear=this.mood===`rush`?0:this.mood===`rise`||this.mood===`look`?.55:0,n.look(this.mood===`look`?i.rig.headPos:null),this.mood!==`rush`){n.wantSpeed=0;let r=i.speed>.7&&!i.airborne,o=this.mood===`look`&&r&&a<40,s=this.mood===`feed`&&i.speed>4.4&&a<22;this.sus=V(this.sus+e*(o?1.5:s?.8:-.35),0,1),this.sus>=1&&(this.went=!1,this.mood=`rush`,this.mt=2.4,t.sound.at(`roar`,n.pos,1),t.shake=.4,t.hud.cue(`warn`))}if(this.mood===`feed`)this.mt<0&&(this.cancel=t.input.stickCancel,this.went=!t.guiding&&t.input.mag>.1&&i.speed>.1&&!i.airborne&&i.stun<=0,this.mood=`rise`,this.mt=.75,t.sound.at(`snort`,n.pos,.9,.7),n.wantYaw=Math.atan2(i.pos.x-n.pos.x,i.pos.z-n.pos.z));else if(this.mood===`rise`)this.mt<0&&(this.mood=`look`,this.mt=N(1.7,2.6));else if(this.mood===`look`)this.mt<0&&(this.sus<.3&&this.canStop&&t.input.mag<.1&&i.speed<.7&&!i.airborne&&i.stun<=0&&t.coach.did(`stop`),this.went=!1,this.mood=`feed`,this.mt=N(3,4.6));else if(this.mood===`rush`){if(n.go(i.pos,10,2.2),a<3){let e=Math.atan2(i.pos.x-this.c.x,i.pos.z-this.c.z);if(this.stat.hurt++,t.carrying){let e=this.q;t.drop(),e.st=`stray`,this.go(`sneak`)}i.shoveX=Math.sin(e)*14,i.shoveZ=Math.cos(e)*14,i.stun=.8,t.shake=.7,t.sound.at(`thump`,i.pos,.8),t.buzz(50)}(a<3||this.mt<0)&&(this.mood=`calm`,this.mt=2.4,this.sus=0)}else n.go({x:this.c.x+Math.sin(n.yaw)*.1+4,z:this.c.z},3.4,1),this.mt<0&&(this.mood=`feed`,this.mt=3.4)}act(){return this.step===`sneak`&&!this.red&&!this.g.carrying&&F(this.q.p.pos,this.g.player.pos)<2.3?`carry`:null}onAct(){let e=this.g;this.q.st=`follow`,e.grab(this.q.p),e.note(`mouth`),this.go(`back`)}home(e){let t=this.g;e?(this.q.st=`follow`,this.q.n=1,this.q.p.place(this.from.x+1,this.from.z,0)):(t.drop(),this.q.n=1,this.lick(this.q),t.track(1)),this.go(`gap`),t.goal=null,t.after(1.6,()=>this.male())}male(){let e=this.g,t=this.sow,n=Math.atan2(this.c.x-this.from.x,this.c.z-this.from.z),r=e.bear=new n0(e.env,{x:this.cub.pos.x,z:this.cub.pos.z});this.B=r,t.rig.want.feed=0,r.enter(this.c.x+Math.sin(n+.7)*26,this.c.z+Math.cos(n+.7)*26),r.hero=null,r.resolve=this.T.hard?1:.85,r.onRoar=()=>e.sound.at(`roar`,r.pos,1,.85),r.onHit=t=>{t.shoveX=Math.sin(r.yaw)*9,t.shoveZ=Math.cos(r.yaw)*9,t.stun=t===e.player?.9:1.8,t===e.player?e.hit(.18,`dodge`):this.stat.mate++},r.onNip=()=>e.hud.sting(),e.sound.mood(`bear`),this.go(`fight`),this.helped=!1,e.lastOrder=null,e.cine(3.6,(t,i,a)=>{let o=V(t/1.1,0,1),s=e.player.pos;a.pos.set(s.x-Math.sin(n)*3.4+1,s.y+1.7,s.z-Math.cos(n)*3.4),a.look.set(this.c.x+(r.pos.x-this.c.x)*o,U(this.c.x,this.c.z)+1.2,this.c.z+(r.pos.z-this.c.z)*o),a.fov=48-o*16,t>.8&&e.once(`mroar`,()=>{r.rise(1.6),e.sound.at(`roar`,r.pos,1,.8),e.shake=.5})})}peace(){let e=this.g,t=this.sow,n=e.player;e.clinch(),this.go(`over`),e.hud.bear(null),e.sound.mood(`calm`),e.goal=null,t.rig.want.rear=0;let r=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z),i={x:n.pos.x+Math.sin(r)*5.4,z:n.pos.z+Math.cos(r)*5.4};t.place(i.x,i.z,r+Math.PI),this.cub.place(i.x+Math.cos(r)*1.2,i.z-Math.sin(r)*1.2,r+Math.PI),t.look(n.rig.headPos),n.look(t.rig.headPos),e.cine(6.4,(e,i,a)=>{let o=r+1.35,s={x:(n.pos.x+t.pos.x)/2,z:(n.pos.z+t.pos.z)/2};a.pos.set(s.x+Math.sin(o)*(4.4+e*.35),n.pos.y+.95,s.z+Math.cos(o)*(4.4+e*.35)),a.look.set(s.x,n.pos.y+.8,s.z),a.fov=48,e>2.6&&(t.look(null),t.wantYaw=r,t.wantSpeed=1.7,this.cub.wantYaw=r,this.cub.wantSpeed=2)},()=>{n.look(null),e.finish()}),this.T.story&&e.after(1.2,()=>e.say(`各有各的孩子。`,3))}kid(e,t){let n=e.p,r=n.rig.want;if(r.crouch=r.sit=r.lie=0,n.look(null),n.carried||n.stun>0){n.wantSpeed=0;return}if(e.st===`stray`){this.play(n,this.cub,3,t);return}if(this.step===`fight`){let t={x:this.from.x+e.slot,z:this.from.z};n.go(t,5,.8),r.crouch=n.speed<.3?.8:0;return}let i={x:this.from.x+e.slot*.9-.9,z:this.from.z};n.go(i,4,.5)<1&&(n.wantSpeed=0,r.sit=1,n.face(this.c))}},d5=()=>{},f5=class extends a5{title=`第十章　守住新領地`;home=a0(`newDen`);wave=0;out=0;thief=null;q;will=1;round=0;beat=new ax(this.g,.16,.36,e=>this.judge(e));get rt(){return this.beat.rt}get T1(){return this.beat.T1}grow=0;t0=io[10][0];b0=io[10][2];chief=null;hits=new Map;bitT=0;constructor(e,t){super(e),this.T=t}get feat(){return this.wave*10+this.out+this.round+(this.g.carrying?4:0)}get escort(){return this.step===`thief`||this.step===`waves`}get pace(){return 9}get nosy(){return!1}cozy(){return!1}skill(){return this.step===`thief`&&this.thief?`snatch`:super.skill()}entry={x:0,z:0};lead(){return this.step===`wait`?this.entry:this.step===`snatch`?this.thief?.pos||null:this.step===`waves`?this.near()?.pos||null:this.step===`thief`?this.g.carrying?this.home:this.thief?.pos||this.q.p.pos:null}preyList=[];prey(){let e=this.preyList;if(e.length=0,this.step===`waves`||this.step===`thief`&&!this.g.carrying)for(let t of this.g.rivals)!t.leave&&!t.gone&&e.push(t);return e}near(){let e=this.g.player.pos,t=null,n=1e9;for(let r of this.g.rivals)if(!r.leave&&!r.gone){let i=F(r.pos,e);i<n&&(n=i,t=r)}return t}start(e){let t=this.g,n=this.T,r=this.home;this.dress(n);let i=Math.atan2(tn.gate[0]-r.x,tn.gate[1]-r.z);this.entry={x:r.x+Math.sin(i-.25)*32,z:r.z+Math.cos(i-.25)*32},t.team(t.crew(2),r.x+Math.sin(i)*5,r.z+Math.cos(i)*5,i),this.bring(3,r.x+Math.sin(i)*1.5,r.z+Math.cos(i)*1.5,i),this.q=this.kids[1]||this.kids[0],t.sound.mood(`tense`),this.wave=e,t.stage.sky.set(`morning`),t.stage.understory?.place(`thaw`,t.player.pos,i),e>=2?this.call():(this.go(`wait`),e===1?t.after(1,()=>this.steal()):(t.cine(6,(e,n,r)=>{let a=n*n*(3-2*n),o=t.player.pos;r.pos.set(o.x-Math.sin(i-.5)*(3+a),o.y+1+a*.8,o.z-Math.cos(i-.5)*(3+a)),r.look.set(o.x+Math.sin(i)*10,o.y+1,o.z+Math.cos(i)*10),r.fov=44+a*6,e>1.6&&t.once(`far`,()=>{t.sound.play(`howl3`,.5,.8,.4,1200);for(let e of t.pals)e.look(null)})},()=>this.spawn(2,i)),t.say(`外來狼來了`,3)))}spawn(e,t){let n=this.g;for(let r=0;r<e;r++){let i=new gl(n.env,1+r*.03),a=t+(r-(e-1)/2)*.5,o={x:this.home.x+Math.sin(a)*32,z:this.home.z+Math.cos(a)*32};i.place(o.x,o.z,a+Math.PI),i.ghost=!1,this.hits.set(i,0),n.rivals.push(i)}n.note(`rival`),n.sound.mood(`hunt`),this.go(`waves`),this.will=1}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.home;this.bitT-=e;for(let n=t.rivals.length-1;n>=0;n--){let a=t.rivals[n];if(a.leave&&F(a.pos,i)>58){a.remove(),t.rivals.splice(n,1);continue}if(a===this.thief||this.step===`duel`||this.step===`bloom`)continue;let o=a.lungeCd;a.think(e,{center:i,player:r,will:this.will,onBite:()=>{this.bitT>0||(this.bitT=1.2,r.stun=.4,t.hit(.1,`dodge`))}}),o<a.lungeCd&&t.evade(a.pos)}let a=this.prey();for(let[e,n]of t.mates.entries()){let t=this.step===`waves`&&n.stun<=0?a[e]:null;if(n.mind=t||/^(duel|bloom|call)$/.test(this.step)?d5:null,t){let e=Math.atan2(n.pos.x-t.pos.x,n.pos.z-t.pos.z)+.5;n.go({x:t.pos.x+Math.sin(e)*2.6,z:t.pos.z+Math.cos(e)*2.6},9,.6),n.look(t.rig.headPos)}}switch(this.step){case`waves`:{let e=this.near(),i=a.length;t.goal=e?.pos||null,n.objective(`claw`,``,this.out,this.out+i),n.hand(e&&this.out<1?F(e.pos,r.pos)<5&&t.facing(e.pos,1.15)?`pounce`:`move`:``),!i&&this.st>1&&(this.wave++,t.track(this.wave),t.sound.play(`chime`,.5),this.steal());break}case`thief`:this.chase(e);break;case`duel`:this.duel(e);break;case`bloom`:{this.grow+=e;let n=V(this.grow/5.5,0,1);t.stage.spring.season(this.t0+(1-this.t0)*n,1,this.b0+(1-this.b0)*n)}}}struck(e){let t=this.g,n=t.player;t.coach.did(`pounce`),e.stun=.8,e.shoveX=Math.sin(n.yaw)*6,e.shoveZ=Math.cos(n.yaw)*6,t.sound.at(`yelp`,e.pos,.6),t.impact(e.pos,.9,!0),this.onHit(e)}onHit(e){let t=(this.hits.get(e)||0)+1;this.hits.set(e,t),e===this.thief?(this.g.coach.did(`snatch`),this.spill()):t>=2&&!e.leave&&(e.leave=!0,this.out++,this.g.sound.at(`yelp`,e.pos,.8),this.stat.nice+=.3)}onHowl(e){if(this.step===`waves`)for(let t of this.g.rivals)F(t.pos,this.g.player.pos)<16&&e>=1&&(t.stun=.6,t.rig.earBack=1)}steal(){let e=this.g,t=Math.atan2(tn.gate[0]-this.home.x,tn.gate[1]-this.home.z)+1.2,n=this.q,r=new gl(e.env,1.1);this.wave=Math.max(1,this.wave),r.place(this.home.x+Math.sin(t)*9,this.home.z+Math.cos(t)*9,t),e.rivals.push(r),this.hits.set(r,0),this.thief=r,n.p.carried=!0,this.go(`snatch`),e.goal=null,e.sound.at(`pupcry`,r.pos,1),e.sound.mood(`chase`),e.shake=.4,e.cine(2.4,(i,a,o)=>{let s=e.player.pos,c=Math.atan2(r.pos.x-s.x,r.pos.z-s.z);o.pos.set(s.x-Math.sin(c)*3.6,s.y+1.6,s.z-Math.cos(c)*3.6),o.look.set(r.pos.x,r.pos.y+.7,r.pos.z),o.fov=50-Math.min(1,i/.8)*18,this.bear(r,n.p),r.wantYaw=t,r.wantSpeed=i>.9?7:0},()=>{this.go(`thief`),e.player.face(r.pos),e.camYaw=Math.atan2(r.pos.x-e.player.pos.x,r.pos.z-e.player.pos.z)}),this.T.story&&e.say(`把孩子搶回來！`,2)}bear(e,t){let n=e.rig.mouth,r=e.yaw;_(n.x-e.pos.x,n.z-e.pos.z)>3||(t.rig.yaw=r+1.35,t.pos.x=n.x,t.pos.z=n.z,t.rig.airY=Math.max(.02,n.y-.72*t.rig.scale+.16-U(n.x,n.z)),t.rig.want.air=.55,t.rig.speed=0)}chase(e){let t=this.g,n=t.hud,r=t.player,i=this.q,a=this.thief;if(a){let o=F(a.pos,r.pos),s=F(a.pos,this.home),c=V(this.st/16,0,1);this.bear(a,i.p);let l=Math.atan2(a.pos.x-r.pos.x,a.pos.z-r.pos.z),u=Math.atan2(this.home.x-a.pos.x,this.home.z-a.pos.z);a.wantYaw=l+Math.sin(t.env.t*.8)*.5+(s>60?G(u-l)*V((s-60)/30,0,1):0),a.wantSpeed=(o<16?10.2:o<28?7.6:4.5)*(1-c*.32),t.guide?.easy&&(a.wantSpeed=Math.min(a.wantSpeed,Math.max(0,8.4-this.st*.62))),a.look(null),t.goal=a.pos,n.objective(`aim`),n.hand(o<5&&t.facing(a.pos,1.15)?`pounce`:o>6?`dash`:`move`),Math.random()<e*.5&&t.sound.at(`pupcry`,a.pos,.8,1.1);return}let o=F(r.pos,this.home);t.carrying?(t.goal=this.home,n.objective(`home`),n.hand(``),o<5.5&&(t.drop(),i.st=`watch`,this.lick(i),this.wave=2,t.track(2),this.call())):(t.goal=i.p.pos,n.objective(`carry`,`叼起${i.p.name}`),n.hand(F(i.p.pos,r.pos)<2.4?`pounce`:``))}spill(){let e=this.g,t=this.thief,n=this.q;this.thief=null,t.leave=!0,t.stun=.8,n.p.carried=!1,n.p.place(t.pos.x+Math.sin(t.yaw)*1.2,t.pos.z+Math.cos(t.yaw)*1.2,t.yaw+2),n.p.rig.want.air=0,n.p.rig.airY=0,n.p.rig.want.shake=1,e.after(.8,()=>n.p.rig.want.shake=0),n.st=`hide`,e.impact(t.pos,1,!0),this.stat.nice++,e.sound.at(`pupcry`,n.p.pos,.7,1.2)}act(){return this.step===`thief`&&!this.thief&&!this.g.carrying&&F(this.q.p.pos,this.g.player.pos)<2.4?`carry`:null}onAct(){let e=this.g;this.q.st=`follow`,e.grab(this.q.p)}marks(){let e=this.g,t=e.player.pos;if(this.step===`waves`){let n=this.near(),r=n?F(n.pos,t):99;n&&r<14&&e.mark(n.pos,1.25,r<5.2?`@pounce`:`@aim`,r<5.2?`go`:`weak`)}this.step===`thief`&&(this.thief?F(this.thief.pos,t)<5.6&&e.mark(this.thief.pos,1.35,`@pounce`,`go`):e.carrying||e.mark(this.q.p.pos,.9,`@carry`,`hot`))}call(){let e=this.g,t=this.home,n=e.player,r=Math.atan2(tn.gate[0]-t.x,tn.gate[1]-t.z);this.go(`call`),e.goal=null,e.hud.objective(``),e.sound.mood(``),e.hud.fade(1,.4).then(()=>{for(let t of e.rivals)t.remove();e.rivals=[],e.stalk=!1,n.place(t.x+Math.sin(r)*6,t.z+Math.cos(r)*6,r),e.mates.forEach((e,t)=>e.place(n.pos.x+Math.cos(r)*(t%2?1:-1)*(1.8+(t>>1)*1.7)-Math.sin(r)*.8,n.pos.z-Math.sin(r)*(t%2?1:-1)*(1.8+(t>>1)*1.7)-Math.cos(r)*.8,r)),this.kids.forEach((e,t)=>{e.st=`ok`,e.p.carried=!1,e.p.rig.airY=0,e.p.place(n.pos.x+Math.cos(r)*(t-1)*1.1-Math.sin(r)*1.7,n.pos.z-Math.sin(r)*(t-1)*1.1-Math.cos(r)*1.7,r)});for(let t=0;t<5;t++){let i=[0,-2.6,2.6,-5.2,5.2][t],a=13+Math.abs(i)*.35,o=new gl(e.env,t?.98+t*.02:1.2);o.place(n.pos.x+Math.sin(r)*a+Math.cos(r)*i,n.pos.z+Math.cos(r)*a-Math.sin(r)*i,r+Math.PI),e.rivals.push(o),t||(this.chief=o)}this.will=1,this.round=0,this.beat.rt=-3,this.wave>=3?(this.will=0,e.camYaw=r,e.hud.fade(0,.6),this.bloom()):(this.go(`duel`),e.camYaw=r,e.sound.mood(`tense`),e.hud.fade(0,.6),e.after(1.6,()=>{let t=this.chief;t&&(t.howl(2),e.sound.howl(t,.9))}))})}duel(e){let t=this.g,n=t.hud;for(let e of t.rivals)e.wantSpeed=0,e.face(t.player.pos),e.look(t.player.rig.headPos),e.rig.headLow=.6,e.rig.tailUp=.5;n.bear(`head`,this.will,-1),n.objective(this.rt<-1.2?`ear`:`howl`),this.beat.tick(e)}takeHowl(){return this.step===`duel`&&(this.rt>=0&&this.judge(this.beat.off),!0)}judge(e){let t=this.g,n=this.beat.hit(e,2.6),r=n===2,i=n>0;if(!(n<0)){if(this.round++,this.beat.T1=Math.max(1.1,1.7-this.round*.08),!i)this.stat.miss+=.5;else{this.will=V(this.will-(r?.3:.2),0,1),r&&(this.stat.nice+=.5),t.player.howl(2.2),t.sound.howl(t.player,1),t.buzz(r?30:14);{let e=io[10],n=1-this.will;t.stage.spring.season(this.t0=e[0]+n*.07,1,this.b0=e[2]+n*.1)}t.pals.forEach((e,n)=>t.after(.15+n*.14,()=>{e.howl(1.8),t.sound.howl(e,.75)})),this.kids.forEach((e,n)=>t.after(.5+n*.16,()=>{e.p.howl(1.4),t.sound.howl(e.p,.4)}));for(let e of t.rivals){e.rig.earBack=1;let t=e.yaw+Math.PI;e.shoveX=Math.sin(t)*4,e.shoveZ=Math.cos(t)*4}this.will<=0&&this.bloom()}}}bloom(){let e=this.g,t=e.player;this.wave<3&&(this.wave=3,e.track(3)),this.go(`bloom`),this.grow=0,e.hud.duel(null),e.hud.bear(null),e.hud.objective(``),e.note(`spring`);for(let t of e.rivals)t.leave=!0;e.after(1.2,()=>{e.sound.mood(`spring`),e.stage.sky.set(`spring`,5)});let n=t.yaw;e.cine(12.5,(r,i,a)=>{let o=i*i*(3-2*i),s=n+Math.PI*.5+o*1.15,c=4.6+o*4.6,l=t.pos.x+Math.sin(s)*c,u=t.pos.z+Math.cos(s)*c;if(a.pos.set(l,Math.max(U(l,u)+.7,t.pos.y+.9+o*1.5),u),a.look.set(t.pos.x+Math.sin(n)*o*9,t.pos.y+.9+o*1.7,t.pos.z+Math.cos(n)*o*9),a.fov=44+o*12,r>5.4)for(let[r,i]of this.kids.entries()){let a=e.env.t*1.3+r*2.1;i.p.go({x:t.pos.x+Math.sin(n)*5+Math.sin(a)*3,z:t.pos.z+Math.cos(n)*5+Math.cos(a)*3},4.4,.2),Math.random()<.02&&i.p.leap(i.p.yaw,1.1)}r>4&&e.once(`sp1`,()=>e.say(`冬天過完了。`,2.8)),r>7.6&&e.once(`sp2`,()=>e.say(`我們還在。`,3))},()=>{this.go(`over`),e.finish()})}kid(e,t){let n=this.g,r=e.p,i=r.rig.want;if(i.crouch=i.sit=i.lie=0,r.look(null),r.carried||r.stun>0||this.step===`bloom`){this.step!==`bloom`&&(r.wantSpeed=0);return}if(e.st===`hide`){r.wantSpeed=0,i.crouch=1;return}if(this.step===`duel`||this.step===`call`){r.wantSpeed=0,r.howlT<=0&&(i.sit=1);return}let a=this.home,o=e.slot*2.1,s={x:a.x+Math.sin(o)*1.2,z:a.z+Math.cos(o)*1.2};r.go(s,4,.5),r.speed<.4&&(i.crouch=+!!n.rivals.some(e=>!e.leave&&F(e.pos,r.pos)<12),i.sit=+!i.crouch)}},p5={pine:a0(`start`),home:a0(`newDen`),east:a0(`kill`),north:a0(`north`),meadow:{x:-92,z:176},ford:{x:-58,z:332}};function m5(e,t,n,r,i=[],a=18){for(let o=0;o<60;o++){let o=t()*6.28,s=n+t()*(r-n),c={x:e.x+Math.sin(o)*s,z:e.z+Math.cos(o)*s};if(!(dr(c.x,c.z)<9||_(c.x,c.z)>362||Math.abs(U(c.x,c.z)-U(e.x,e.z))>s*.24+2||i.some(e=>F(e,c)<a)))return c}return{x:e.x+24,z:e.z+12*i.length}}var h5=class extends c0{title=`雪兔追獵`;hares=[];got=0;held=null;heldT=0;idle=0;need=3;since=0;lured=!1;constructor(e,t){super(e),this.T=t}start(e){let t=this.g,n=this.T,r=p5[n.region],i=fr(n.seed+5);this.dress(n),this.got=e,t.team(t.crew(),r.x,r.z,i()*6.28);let a=this.need+2-e;for(let e=0;e<a;e++){let e=m5(r,i,20,58,this.hares.map(e=>e.pos)),n=new ox(t.env,e.x,e.z);n.onFlush=()=>{t.sound.mood(`hunt`),t.note(`hare`)},this.hares.push(n),t.extra.push(n),this.lay(n)}this.go(e>=this.need?`end`:`track`)}lay(e){let t=this.g,n=t.player.pos,r=N(6.28),i={x:e.pos.x+Math.sin(r)*16,z:e.pos.z+Math.cos(r)*16};t.stage.scent.lay(e.trail,[[n.x+(e.pos.x-n.x)*.2,n.z+(e.pos.z-n.z)*.2],[(n.x+e.pos.x)/2+N(-8,8),(n.z+e.pos.z)/2+N(-8,8)],[i.x,i.z],[e.pos.x,e.pos.z]],95,8)}nearest(e=!1){let t=this.g.player.pos,n,r=1/0;for(let i of this.hares)if(!i.gone&&i.state!==`caught`&&(!e||i.state===`run`)){let e=F(i.pos,t);e<r&&(n=i,r=e)}return n}watchers=[];lead(){return this.step===`chase`?this.g.goal:this.nearest()?.pos||null}get guide(){return this.step===`track`&&this.idle>6}get feat(){return this.got}skill(){return this.step===`chase`?`hare`:super.skill()}get escort(){return this.step===`chase`?!this.g.coach.owes(`hare`):this.step===`track`&&F(this.lead()||this.g.player.pos,this.g.player.pos)>20}get pace(){return this.step===`chase`?9:4.6}cozy(){return this.step===`track`&&!this.hares.some(e=>!e.gone&&e.state!==`caught`&&F(e.pos,this.g.player.pos)<22)}preyList=[];prey(){let e=this.preyList;e.length=0;for(let t of this.hares)t.state!==`caught`&&!t.gone&&(t.state===`run`||F(t.pos,this.g.player.pos)<6)&&e.push(t);return e}marks(){let e=this.g;for(let t of this.hares)if(t.state===`run`){let n=F(t.pos,e.player.pos);n<14&&e.mark(t.pos,.75,t.open&&n<6.5?`@pounce`:`@aim`,t.open?`go`:`weak`)}}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.watchers,a=1-r.slow;for(let e=0;e<=t.mates.length;e++){let n=e?t.mates[e-1]:r,a=i[e]||={w:n,stealth:0};a.w=n,a.stealth=e?t.mates[e-1].hidden:r.rig.want.crouch}i.length=t.mates.length+1,this.since+=e;let o=t.guide?.easy?V((this.since-3)/7,0,1):V((this.since-75)/110,0,1);for(let t of this.hares)t.gone||(t.slack=o,t.think(e,i,a));this.held&&(this.heldT-=e,this.held.hold(r.rig.mouth,r.yaw,U(r.rig.mouth.x,r.rig.mouth.z)),this.heldT<0&&(this.held.gone=!0,this.held.a.visible=!1,this.held=null));let s=this.nearest(!0),c=this.nearest();if(s&&t.guide?.easy&&this.step===`chase`&&(F(s.pos,r.pos)<5||this.st>8?s.wantSpeed=0:this.st>3&&(s.wantSpeed=Math.min(s.wantSpeed,4))),t.coax>=2&&!this.lured&&this.step===`track`&&c&&F(c.pos,r.pos)>30){this.lured=!0;let e=Math.atan2(c.pos.x-r.pos.x,c.pos.z-r.pos.z);c.place(r.pos.x+Math.sin(e)*22,r.pos.z+Math.cos(e)*22,e),c.home={x:c.pos.x,z:c.pos.z},this.lay(c)}switch(this.step){case`track`:{let i=c?F(c.pos,r.pos):99;this.idle+=e,t.goal=this.idle>3.5&&c&&i>14?c.pos:null,n.objective(i<15?`stalk`:`scent`,`找雪兔`,this.got,this.need),n.hand(i<15&&!t.stalk?`stalk`:this.idle>5&&i>22&&!t.scentT&&(!t.guide||t.coach.owes(`scent`))?`scent`:``),s&&(this.go(`chase`),this.idle=0);break}case`chase`:{if(t.goal=s?s.pos:null,!s){this.go(this.got>=this.need?`end`:`track`),t.sound.mood(`calm`);break}n.objective(`hare`,``,this.got,this.need);let i=F(s.pos,r.pos);t.coach.key!==`hare`&&!t.inCine&&t.coach.wait(e,`hare`),n.hand(t.stalk?`dash`:i<5.4&&s.open&&t.facing(s.pos,1.15)?`pounce`:i>20&&this.st>3&&this.st<7&&t.lastOrder!==`flank`?`flank`:`move`),(t.guide||t.lastOrder===`flank`||t.lastOrder===`ambush`)&&this.cut(s);break}case`end`:if(this.st>.6){this.go(`over`),t.sound.mood(`calm`);let e=r.yaw+2.4;t.cine(4.2,o0(()=>r.pos,e,e+.8,3.6,4.6,.8,40),()=>void t.finish())}}}cut(e){for(let[t,n]of this.g.mates.entries())if(!n.tired){let r=e.yaw+(t-(this.g.mates.length-1)/2)*.9;n.go({x:e.pos.x+Math.sin(r)*11,z:e.pos.z+Math.cos(r)*11},11.5,.5),n.state=`攔截`}}struck(e,t,n){let r=this.g,i=F(e.pos,r.player.pos);r.guide?.easy&&i<4.5||i<2.1&&(n||e.sta<.3||e.state!==`run`||Math.random()<.34+e.slack*.4)?(r.coach.did(`hare`),r.coach.did(`pounce`),this.got++,this.since=0,this.held=e,this.heldT=3.2,e.state=`caught`,r.food=Math.min(1,r.food+.14),r.impact(e.pos,n?1.15:.8,n),n&&this.stat.nice++,r.sound.play(`chime`,.4,1.2),r.track(this.got),this.go(this.got>=this.need?`end`:`track`),this.idle=0,this.got<this.need&&r.sound.mood(`calm`)):(r.coach.wait(5,`hare`),e.dodge(r.player),this.stat.miss++)}},g5=class extends c0{title=`打破方陣`;ring;solid=0;rushed=!1;side=`left`;warned=!1;told=0;far=0;wolves=[];constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第五章　凍原的老牆`)}get old(){return this.ring.old}pounceHint(){let e=this.g,t=e.player,n=this.ring;if(n.state!==`ring`)return null;let r=n.gapAt(),i=n.gap;return r&&i?.act===`back`&&i.t<.52&&F(i.pos,r)<=1.4+.4*.52+Math.max(3,i.speed)*(.52-Math.max(0,i.t))?!1:!!r&&n.gap?.act!==`warn`&&F(t.pos,r)<5&&(e.guide?.easy||e.facing(r,1.15))&&!t.airborne&&t.stun<=0&&e.sta>=.08}landing=null;act(){return this.pounceHint()?`pounce`:null}onAct(){let e=this.g,t=e.player,n=this.ring.gapAt();n&&this.pounceHint()&&(this.landing={...n,bull:this.ring.gap},e.pounced++,e.stalk=!1,e.sta=Math.max(0,e.sta-.13),e.sound.play(`whoosh`,.45,N(.95,1.1)),t.leap(Math.atan2(n.x-t.pos.x,n.z-t.pos.z),F(t.pos,n)))}onLand(){let e=this.g,t=this.ring,n=e.player,r=this.landing;if(this.landing=null,r&&t.state===`ring`){if(t.gap!==r.bull||!t.gapAt()||F(n.pos,r)>1.8)this.stat.miss++,e.coach.wait(6,`gap`);else{e.coach.did(`gap`),e.coach.did(`pounce`),t.integrity=V(t.integrity-.23,0,1),this.stat.nice++,e.impact(r,1.2,!0),n.shoveX=Math.sin(n.yaw+2.7)*7,n.shoveZ=Math.cos(n.yaw+2.7)*7;for(let n of t.walls)n!==t.gap&&(n.stun=.5,n.rig.want.shake=.4,e.after(.5,()=>n.rig.want.shake=0))}}}lead(){return this.step===`near`?this.ring.c:this.step===`ring`?this.g.goal||this.ring.gap?.pos||this.ring.c:this.step===`chase`?this.old.pos:null}get escort(){return this.step!==`ring`||!this.g.coach.owes(`gap`)}get shove(){return!0}get feat(){return Math.round((1-this.ring.integrity)*8)+this.solid}skill(){return this.step===`ring`?`gap`:super.skill()}start(e){let t=this.g,n=this.T;this.dress(n);let r={x:ce.x,z:ce.z};t.team(t.crew(),r.x-18,r.z+18,2.36),this.ring=new lx(t.env,r,n.hard?6:5,n.hard?1.25:n.story?.85:1),t.extra.push(...this.ring.all),t.stage.scent.lay(this.ring.all[0].trail,[[r.x-60,r.z+66],[r.x-30,r.z+24],[r.x-6,r.z+5]],190,20);let i=this.ring;i.onForm=()=>{t.sound.mood(`tundra`),t.sound.at(`snort`,r,1,.75),t.note(`musk`)},i.onCharge=(e,n)=>{t.sound.at(`growl`,e.pos,.8,.6),n===t.player&&(this.side=t.evade(e.pos))},i.onHit=(e,n)=>{let r=n.yaw;e.shoveX=Math.sin(r)*10,e.shoveZ=Math.cos(r)*10,e.stun=e===t.player?1:2,t.sound.at(`thump`,e.pos,1,.8),t.stage.puffs.burst(e.pos,14,2.6,.8,.7),e===t.player?t.hit(.26,`dodge`):(this.stat.mate++,t.sound.at(`yelp`,e.pos,.7))},i.onBay=()=>t.hud.cue(`round`),e&&(this.told=e,i.integrity=[1,.66,.33][e]??1),this.go(`near`),n.story&&!e&&(t.after(.7,()=>i.alarm()),t.cine(5.4,(e,n,i)=>{let a=t.player.pos,o=V((e-.4)/1.5,0,1),s=V((e-3.9)/1.4,0,1),c=o*o*(3-2*o)*(1-s*s*(3-2*s));i.pos.set(a.x-Math.sin(2.6999999999999997)*4.6,a.y+1.5+c*1.1,a.z-Math.cos(2.6999999999999997)*4.6),i.look.set(r.x,U(r.x,r.z)+1+(1-c)*.6,r.z),i.fov=50-c*33.5}),t.say(`沒有樹，只有風。`,3.4))}cozy(){return this.step===`near`&&F(this.ring.c,this.g.player.pos)>44}preyList=[];prey(){let e=this.ring,t=this.preyList;if(t.length=0,e.state===`flee`&&this.old.alive)t.push(this.old);else if(e.state===`ring`)for(let n of e.all)n.alive&&t.push(n);return t}marks(){let e=this.g,t=this.ring,n=t.gapAt();if(t.state===`ring`&&t.focus===e.player&&t.gap?.act===`warn`&&e.mark(t.gap.pos,2.1,`@warn`,`hot`),n){let t=this.pounceHint();e.mark(n,1.7,t?`@pounce`:`@aim`,t?`go`:`weak`)}if(t.state===`flee`&&this.old.alive){let t=F(this.old.pos,e.player.pos)<6;e.mark(this.old.pos,2,t?`@pounce`:this.old.atBay?`@round`:`@aim`,t?`go`:`weak`)}}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.ring,a=F(i.c,r.pos),o=this.wolves;o.length=0,o.push(r);for(let e of t.mates)e.here&&o.push(e);if(this.step===`down`||this.step===`over`){for(let t of i.all)t.alive&&t.think(e,o);return}this.step===`ring`&&t.coach.owes(`gap`)&&(i.integrity=Math.max(.01,i.integrity),i.gap&&i.gap.act!==`warn`&&t.coach.key!==`gap`&&t.coach.wait(e,`gap`)),t.guide?.easy&&i.gap?.act===`back`&&i.gap.away<2.8&&(i.gap.t=Math.max(.7,i.gap.t)),i.think(e,o,r);let s=i.gapAt(),c=!!s&&i.gap.act!==`warn`;if(i.state===`ring`)for(let[e,n]of t.mates.entries())this.circle(n,e,c?s:null);let l=i.integrity<=.34?2:+(i.integrity<=.67);switch(this.step===`ring`&&l>this.told&&(this.told=l,t.track(l)),this.step){case`near`:t.goal=i.c,n.objective(`musk`,`靠近麝牛`),i.state===`ring`&&this.go(`ring`);break;case`ring`:{let e=i.gap?.act===`warn`&&i.focus===r;e&&!this.warned&&(this.side=t.evade(i.gap.pos)),this.warned=e,t.goal=e?null:c?s:a>13?i.c:null,n.bear(`musk`,i.integrity,-1),c?n.objective(this.pounceHint()?`pounce`:`aim`):i.gap?.act===`warn`&&i.focus===r?n.objective(`dodge`):n.objective(`musk`),n.hand(e?this.side:c?this.pounceHint()?`pounce`:`move`:a>13?`move`:i.press>2&&t.howlCd<0?`howl`:``,c),i.state===`flee`&&(n.bear(null),this.go(`chase`),t.sound.mood(`hunt`),t.note(`ring`),t.impact(r.pos,1,!1),t.shake=.6);break}case`chase`:{let i=this.old,a=F(i.pos,r.pos);t.guide?.easy&&!i.atBay&&(a<5||this.st>9?i.wantSpeed=0:this.st>3&&(i.wantSpeed=Math.min(i.wantSpeed,4))),t.goal=a>9?i.pos:null,n.objective(i.atBay?`round`:`aim`),t.target=null,n.hand(a<5.4&&t.sweet(i)?`pounce`:a>9?`dash`:``),t.lastOrder!==`drive`&&t.mates.forEach(e=>e.command(`drive`));for(let[e,n]of t.mates.entries())this.press(n,e,i);this.far=a>70?this.far+e:0,this.far>5&&(this.far=0,i.sta=Math.min(i.sta,.15))}}}circle(e,t,n){let r=this.g,i=this.ring;if(e.stun>0)return;if(i.focus===e&&(i.gap?.act===`warn`||i.gap?.act===`charge`)){let n=Math.atan2(e.pos.x-i.gap.pos.x,e.pos.z-i.gap.pos.z)+(t%2?1.1:-1.1);e.go({x:e.pos.x+Math.sin(n)*7,z:e.pos.z+Math.cos(n)*7},11,.2),e.state=`閃開`;return}if(n&&r.lastOrder===`drive`&&!this.rushed){e.go(n,11,.4),e.state=`衝進去`,F(e.pos,n)<2.6&&(this.rushed=!0,i.integrity=V(i.integrity-.12,0,1),r.impact(n,.7,!1),r.sound.at(`bark`,e.pos,.8),e.leap(e.yaw+2.6,2.6),r.after(5,()=>this.rushed=!1));return}if(r.lastOrder===`follow`&&r.mates.length)return;let a=Math.atan2(r.player.pos.x-i.c.x,r.player.pos.z-i.c.z),o=r.mates.length,s=a+Math.PI+(t-(o-1)/2)*1.2,c=Math.atan2(e.pos.x-i.c.x,e.pos.z-i.c.z),l=c+V(G(s-c),-.6,.6),u=9.5+Math.sin(r.env.t*.8+t*2)*1.4;e.go({x:i.c.x+Math.sin(l)*u,z:i.c.z+Math.cos(l)*u},6,.8)<1.6&&e.face(i.c),e.rig.headLow=.6,e.state=`繞圈`}press(e,t,n){if(e.stun>0)return;let r=t%2?1:-1,i=n.atBay?this.g.env.t*.4+t*2.1:n.yaw+Math.PI+r*(.7+t*.2),a=n.atBay?3.6:3;e.go({x:n.pos.x+Math.sin(i)*a,z:n.pos.z+Math.cos(i)*a},11,.5),n.atBay&&e.face(n.pos),e.state=e.tired?`喘息`:`追趕`}onHowl(e){let t=this.g,n=this.ring;if(this.step===`ring`){n.integrity=V(n.integrity-.015-e*.014,0,1),t.shake=.2;for(let e of n.walls)Math.random()<.5&&(e.rig.want.shake=.5);t.after(.6,()=>n.walls.forEach(e=>e.rig.want.shake=0))}}struck(e,t,n){let r=this.g,i=this.ring,a=r.player;i.state===`ring`?(r.coach.wait(6,`gap`),this.stat.miss++,a.stun=.7,a.shoveX=Math.sin(a.yaw+3.1)*9,a.shoveZ=Math.cos(a.yaw+3.1)*9,r.hit(.14,`round`)):t<.8?(a.stun=.8,a.shoveX=Math.sin(e.yaw)*8,a.shoveZ=Math.cos(e.yaw)*8,r.hit(.2,`round`)):(r.coach.did(`pounce`),e.hits++,e.sta=Math.max(0,e.sta-.24),r.impact(e.pos,1.1,t>1.9),t>1.9&&this.stat.nice++,e.atBay?++this.solid>=2&&this.down(e):e.hits>=4&&(e.sta=0))}down(e){let t=this.g;this.go(`down`),e.alive=!1,e.atBay=!1,e.rig.want.brace=0,e.rig.want.side=1,t.target=null,t.goal=null,t.hud.objective(``),t.ts=.45,t.sound.play(`thump`,.9,.6),t.stage.puffs.burst(e.pos,40,3.2,1.7,.9),t.sound.mood(`calm`),X.hunts++,t.food=Math.min(1,t.food+.7),t.warmth=1,t.clinch();let n=t.camYaw+Math.PI;t.cine(3.4,o0(()=>e.pos,n,n+.5,6,8.5,1.6,42),()=>{t.ts=1,t.hud.fade(1,.6).then(()=>{let n=[t.player,...t.mates];t.stage.sky.set(`dusk`);for(let t of this.ring.all)t!==e&&(t.gone=!0,t.a.visible=!1);t.mates.forEach(e=>e.here=!1),n.forEach((t,n)=>{let r=e.yaw+1.4+n*1.05;t.place(e.pos.x+Math.sin(r)*2.3,e.pos.z+Math.cos(r)*2.3,r+Math.PI),t.pose({feed:n===2?0:.9,sit:+(n===2)})}),t.hud.fade(0,1.2),this.T.story&&t.say(`老牆，倒了。`,3.5);let r=e.yaw-.9;t.cine(6,o0(()=>e.pos,r,r+.6,6,7.6,1.5,38,.7),()=>{n.forEach(e=>e.pose({})),t.mates.forEach(e=>e.here=!0),this.go(`over`),t.finish()})})})}},_5=class extends c0{title=`雪崩谷`;ava;noise=0;lost;dug=0;zones=[];slabs=[];caught=0;gap=40;lastJump=0;fell=0;gone=!1;bar=!1;lv=0;helped=!1;constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第六章　雪崩谷`)}start(e){let t=this.g,n=this.T,r=fr(n.seed+9);this.dress(n),t.snowAmt=.2;let i=t.crew(2),a=i[i.length-1],o=e===1,c=e===2||!e&&!X.run?.climbing&&this.stat.t>0&&!this.stat.extra;this.ava=new mx(t.stage);let l=f(o||c?52:s-4);t.team(i.filter(e=>e!==a),l.x,l.z,o?l.yaw:l.yaw+Math.PI),this.lost=t.join(a);let u=f(44,1.5);for(let e of[118,176,236,292,344]){let t=e+r()*22-11,n=(r()-.5)*5;this.ava.addLog(t,n,11+r()*5)}for(let e=92;e<s-60;e+=30+r()*22)this.slabs.push({s:e,side:r()<.5?-1:1,done:!1});for(let e=s-95;e>90;e-=62+r()*26)this.zones.push([e-20,e]);if(o)this.lost.place(l.x+1.5,l.z+1,l.yaw),this.go(`ready`),this.noise=0,t.after(1.2,()=>this.crack());else{this.lost.here=!1,this.lost.place(u.x,u.z,1),this.lost.rig.want.lie=1,this.lost.a.fur.u.uSnow.value=.85;let e=[];for(let t=s;t>44;t-=24){let n=f(t,Math.sin(t*.05)*3);e.push([n.x,n.z])}if(e.push([u.x,u.z]),t.stage.scent.lay(this.lost.trail,e,280,40),this.ava.cracks(56,s-6),c){this.go(`dig`);return}this.go(`climb`),n.story&&t.say(`${this.lost.p.name}昨晚沒回來。`,3.6),t.after(n.story?4:1.2,()=>t.hud.cue(`hush`))}}end(){this.ava?.remove()}waypoint=new K;get pace(){return this.step===`climb`?2.2:this.step===`run`?9:4.6}sides=new Map;skill(){return this.step===`run`&&this.ava.logs.some(e=>!e.jumped&&Math.abs(e.s-this.at().s)<6)?`hop`:super.skill()}ready(){return this.step===`run`?this.skill()===`hop`:super.ready()}lead(){if(this.step===`dig`)return this.lost.pos;let e=this.g.goal||(this.step===`climb`?f(this.at().s-24):null);return e&&this.g.guide&&e!==this.lost.pos&&(this.step===`climb`||this.step===`run`)?(this.waypoint.set(e.x,0,e.z),this.g.stage.forest.collide(this.waypoint,1.4),this.waypoint):e}get feat(){return this.step===`climb`||this.step===`run`?Math.floor(this.at().s/6):Math.floor(this.dug*5)}at(){return ut(this.g.player.pos.x,this.g.player.pos.z)}act(){return this.step===`dig`&&F(this.g.player.pos,this.lost.pos)<2.6?`dig`:null}onAct(){this.dug+=.22;let e=this.g,t=this.lost.pos;e.player.face(t),e.player.rig.want.feed=1,e.player.rig.want.shake=.5,e.after(.35,()=>{e.player.rig.want.shake=0,e.player.rig.want.feed=0}),e.stage.puffs.burst(t,9,2.4,.6,.75),e.sound.at(`deep`+(Math.random()<.5?1:2),t,.8),e.buzz(12)}marks(){let e=this.g;if(this.step===`dig`)e.mark(this.lost.pos,.9,`@dig`,`go`);else if(this.step===`run`){let t=this.at().s;for(let n of this.ava.logs)if(n.s>t&&n.s-t<15){e.mark(n,1.2,`@pounce`,`go`);break}}}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.at();switch(this.ava.update(e),this.step){case`climb`:{let a=this.zones.some(([e,t])=>i.s>e&&i.s<t),o=r.speed;this.noise=V(this.noise+e*(o>7.4?.2:o>4.6?.075:o>2.3?.012:-.07)*(a?2.1:1)*(this.T.hard?1.3:1)-(o<4.6?e*.018:0),0,1),this.bar=this.noise>(this.bar?.015:.07),n.bear(this.bar?`gorge`:null,this.noise,-1),this.ava.strain(this.noise,e);let s=f(i.s-24);t.goal=i.s>60?s:this.lost.pos;{let e=a||this.noise>.55;n.objective(e?`hush`:`follow`,e?``:`找${this.lost.p.name}`),n.hand(e||this.st<6||t.coach.owes(`soft`)?`soft`:``)}a&&Math.random()<e*5&&this.dust(i.s-N(2,16)),this.noise>.5&&t.once(`n5`,()=>{t.sound.play(`icecrack`,.4,.5),t.hud.cue(`hush`),t.after(12,()=>t.free(`n5`))}),this.noise>.14&&Math.random()<e*(1.5+this.noise*this.noise*16)&&this.ava.crumb(i.s-N(4,20),Math.random()<.5?-1:1,.13+this.noise*.13);{let e=this.noise>.74?3:this.noise>.48?2:+(this.noise>.22);e>this.lv&&(t.sound.at(`icecrack`,f(i.s-9,(Math.random()<.5?-1:1)*9),.45+e*.15,1-e*.14,40),t.shake=Math.max(t.shake,e*.12),t.buzz(8+e*8)),this.lv=e}if(this.noise>=1){this.noise=.45,this.fell++;let e=i.s-9,n=i.d>0?1:-1,a=this.ava.slab(e,n,2.2);for(let r=0;r<16;r++)t.after(r*.06,()=>this.ava.crumb(e+N(-5,5),n,.3));for(let t=0;t<5;t++)this.dust(e+N(-4,4),n);t.sound.play(`icebreak`,.7,.6),t.hud.cue(`hush`),t.shake=.8,t.buzz([30,40,60]),t.after(.95,()=>{F(a,r.pos)<3.6&&(r.stun=.8,t.hit(.18,`hush`)),this.ava.settle(a.x,a.z,a.r)})}F(r.pos,this.lost.pos)<9&&!t.coach.owes(`soft`)&&(this.go(`dig`),t.track(2),n.bear(null));break}case`dig`:t.goal=this.lost.pos,n.objective(`dig`,``,Math.min(5,Math.round(this.dug/.22)),5),this.lost.a.fur.u.uSnow.value=.85*(1-this.dug),n.hand(F(r.pos,this.lost.pos)<2.6?`pounce`:`move`,!0),this.dug>=1&&(t.coach.did(`dig`),this.free());break;case`ready`:n.objective(``);break;case`run`:{t.coach.owes(`dash`)?this.ava.s=Math.min(this.ava.s,i.s-16):t.coach.owes(`hop`)&&this.ava.logs.some(e=>!e.jumped&&Math.abs(e.s-i.s)<3)&&(this.ava.s=Math.min(this.ava.s,i.s-9)),this.gap=i.s-this.ava.s;let a=this.T.hard?.7:0;this.ava.speed=m(this.ava.speed,V(8.6+a+(this.gap-20)*.24,6.2,14.5),2.2,e),n.bear(`gorge`,V(1-(this.gap-3)/38,0,1),-1),t.goal=t.guide?f(Math.min(s-12,i.s+22)):f(Math.min(s-20,i.s+26),i.s>s-62?-12:0),n.objective(i.s>s-90?`shelter`:`dash`);{let e=!r.airborne&&this.ava.logs.some(e=>!e.jumped&&e.s>i.s&&e.s-i.s<5.5);n.hand(e?`pounce`:this.st<5||this.gap<14||t.coach.owes(`dash`)?`dash`:``)}let o=V(1-(this.gap-4)/24,0,1);t.shake=Math.max(t.shake,.22+o*.42),Math.random()<e*(3+o*26)&&this.spray(o),t.adrenaline=1;for(let e of this.slabs)if(!e.done&&e.s-i.s<30&&e.s>i.s+6){e.done=!0;for(let t=0;t<5;t++)this.dust(e.s+N(-2,2),e.side);t.sound.at(`icecrack`,f(e.s),1,.5,40),t.after(.55,()=>{let n=this.ava.slab(e.s,e.side);t.after(.85,()=>{this.ava.settle(n.x,n.z,n.r),t.sound.at(`icebreak`,n,1,.7,30),F(n,r.pos)<3.2&&(r.stun=.5,t.hit(.14,`dodge`))})})}for(let e of this.ava.logs)for(let n=-1;n<t.mates.length;n++){let i=n<0?r:t.mates[n],a=i.pos.x-e.x,o=i.pos.z-e.z,s=a*Math.sin(e.yaw)+o*Math.cos(e.yaw),c=a*Math.cos(e.yaw)-o*Math.sin(e.yaw);if(Math.abs(s)>e.half)continue;if(i!==r){Math.abs(c)<3&&!i.airborne&&i.speed>5&&i.leap(i.yaw,5.2);continue}let l=c>0?1:-1,u=this.sides.get(e)||l;if(this.sides.set(e,l),u!==l&&i.airborne&&!e.jumped&&(e.jumped=!0,this.helped||t.coach.did(`hop`),this.helped=!1,t.sta=Math.min(1,t.sta+.24),this.stat.nice+=.34,t.kick(5),t.sound.play(`whoosh`,.5,1.3)),Math.abs(c)<.55&&!i.airborne){let n=c>0?1:-1;i.pos.x+=Math.cos(e.yaw)*n*(.6-Math.abs(c)),i.pos.z-=Math.sin(e.yaw)*n*(.6-Math.abs(c)),i.speed>5&&t.env.t-this.lastJump>1&&(this.lastJump=t.env.t,i.rig.speed=2,i.stun=.3,t.shake=.6,t.buzz(30),t.coach.owes(`hop`)?t.sta=Math.max(t.sta,.3):t.after(.42,()=>{this.step===`run`&&!i.airborne&&(this.helped=!0,t.hud.press(`pounce`),i.leap(f(this.at().s).yaw,3.6))}),t.sound.play(`thump`,.6),t.hud.cue(`pounce`))}}for(let[e,n]of t.mates.entries()){let r=f(Math.min(s-8,i.s+5-e*1.5+Math.sin(t.env.t*.7+e)*2),(e-(t.mates.length-1)/2)*2.6);n.go(r,12.5,.3),n.state=`快跑`}this.gap<1.5&&(this.caught++,this.ava.s=i.s-16,this.ava.speed=6,r.shoveX=Math.sin(f(i.s).yaw)*9,r.shoveZ=Math.cos(f(i.s).yaw)*9,t.hit(.34,`dash`),t.stage.puffs.burst(r.pos,26,5,1.8,.9)),(i.s>s-18||i.s>s-40&&i.d<-9)&&this.safe()}}}dust(e,t=Math.random()<.5?-1:1){let n=f(e,t*N(9,13));for(let e=0;e<3;e++)this.g.stage.puffs.emit(n.x,U(n.x,n.z)+N(4,9),n.z,N(-.5,.5),-1,N(-.5,.5),N(1.2,2),.2,N(.7,1.2),.5,5)}spray(e){let t=this.g,n=t.stage.cam.position,r=f(this.at().s).yaw,i=(Math.random()<.5?-1:1)*N(2.4,6.5);t.stage.puffs.emit(n.x+Math.cos(r)*i-Math.sin(r)*2,n.y-N(.2,1.3),n.z-Math.sin(r)*i-Math.cos(r)*2,Math.sin(r)*N(13,20),N(.4,2.4),Math.cos(r)*N(13,20),N(.7,1.3),.5,N(1.2,2.6),.22+e*.42,2)}free(){let e=this.g,t=this.lost;this.go(`meet`),t.rig.want.lie=0,t.rig.want.shake=1,e.sound.at(`bark`,t.pos,.5,1.1),e.after(1,()=>{t.rig.want.shake=0,t.a.fur.u.uSnow.value=0}),t.face(e.player.pos),e.player.face(t.pos);let n=Math.atan2(t.pos.x-e.player.pos.x,t.pos.z-e.player.pos.z)+1.5;e.after(.8,()=>e.hud.pop(t.p.name)),e.track(1),e.cine(4.4,o0(s0(t,e.player),n,n+.5,3.6,3,.75,40),()=>{t.here=!0,this.crack()})}crack(){let e=this.g;this.go(`ready`),e.sound.mood(`gorge`),e.sound.play(`icebreak`,1,.5),e.shake=1,e.note(`r-gorge`),this.ava.start(2),this.ava.speed=8.6;let t=f(16),n=t.yaw,r=(t,n)=>{let r=f(t,n);return Math.min(9,...e.stage.forest.rocks.map(e=>_(e.x-r.x,e.z-r.z)-e.r))},i=58,a=0,o=-1;for(let e=52;e<=64;e+=2)for(let t of[-3,0,3]){let n=Math.min(r(e,t),r(e+4,t+1.5),r(e+7,t+2.4));n>o+.2&&(o=n,i=e,a=t)}let s=f(i,a);e.player.place(s.x,s.z,s.yaw),e.mates.forEach((e,t)=>{let n=f(i+1.6-t*1.5,a+(t-1)*2.3+(t===1?-1.4:0));e.place(n.x,n.z,n.yaw)}),e.after(2,()=>e.hud.pop(`跑！`)),e.cine(3.6,(r,i,a)=>{let o=i*i*(3-2*i);a.pos.set(s.x+Math.sin(s.yaw)*(4+o*3)+Math.cos(s.yaw)*2.4,s.y+1.1+o*.5,s.z+Math.cos(s.yaw)*(4+o*3)-Math.sin(s.yaw)*2.4),a.look.set(t.x+Math.sin(n)*10*o,t.y+5-o*2,t.z+Math.cos(n)*10*o),a.fov=40+o*6,e.shake=.4+o*.5},()=>{this.ava.s=34,this.ava.speed=8,this.go(`run`),e.camYaw=e.player.yaw,e.shake=.6})}safe(){let e=this.g;if(this.gone)return;this.gone=!0,e.clinch(),this.go(`safe`),e.adrenaline=0,e.goal=null,e.hud.bear(null),e.hud.objective(``),e.note(`ava`);let t=f(s-25,-16.6),n=t.yaw;this.ava.s=s-62,this.ava.speed=21,e.player.place(t.x+Math.sin(n)*4.4,t.z+Math.cos(n)*4.4,n+2.5),e.player.rig.want.crouch=1,e.mates.forEach((e,r)=>{e.here=!1,e.place(t.x+Math.sin(n)*(5.4+r*.5)+Math.cos(n)*(r-1)*1.15,t.z+Math.cos(n)*(5.4+r*.5)-Math.sin(n)*(r-1)*1.15,n+2.3+r*.3),e.rig.want.crouch=1}),e.sound.play(`icebreak`,1,.4);let r=(e,t)=>f(s-e,t),i=r(9,-11.5),a=r(13,-13.5),o=r(48,-5),c=U(i.x,i.z),l=U(t.x+Math.sin(n)*5,t.z+Math.cos(n)*5);e.cine(6.6,(r,s,u)=>{let d=s*s*(3-2*s),f=V((r-1.5)/.8,0,1)*V((4.6-r)/1.5,0,1),p=V((r-2)/1.6,0,1);u.pos.set(i.x+(a.x-i.x)*d,c+1.9-d*.4,i.z+(a.z-i.z)*d),u.look.set(o.x+(t.x+Math.sin(n)*5-o.x)*p,o.y+3.5+(l+.5-o.y-3.5)*p,o.z+(t.z+Math.cos(n)*5-o.z)*p),u.fov=52-d*12,e.shake=r<3.4?.8:0,e.white=f*f*.55,f>.1&&Math.random()<.8&&this.spray(1)},()=>{e.white=0,this.go(`calm`),[e.player,...e.mates].forEach((t,n)=>{t.rig.want.crouch=0,e.after(n*.2,()=>{t.rig.want.shake=1,e.after(1.1,()=>t.rig.want.shake=0)})}),e.mates.forEach(e=>e.here=!0),e.sound.mood(`calm`),this.T.story&&e.say(`全都出來了。`,3.4);let t=e.player,n=t.yaw+2.5;e.cine(4.6,o0(()=>t.pos,n,n+.7,4.4,5.6,1,40),()=>{this.go(`over`),e.finish()})})}},e7=class extends c0{progress(){let e=X.run;if(!e||e.T!==this.T||e.cp!==2)return;if(this.step!==`lone`||!this.lone){delete e.lone;return}let t=this.g.player.pos,n=this.lone.pos;e.lone={trust:this.trust,t:this.st,x:n.x,z:n.z,px:t.x,pz:t.z},e.stat={...this.stat}}title=`領地巡守`;posts=[];n=0;read=0;mark=0;manualMark=!1;will=1;round=0;beat=new ax(this.g,.14,.32,e=>this.judge(e));get rt(){return this.beat.rt}get T1(){return this.beat.T1}lone=null;trust=0;loneAt=-1;rp=[];cool=0;constructor(e,t){super(e),this.T=t}start(e){let t=this.g,n=this.T,r=un[n.region],i=p5[n.region]||r,a=fr(n.seed+3);this.dress(n);let o=a()*6.28,s=a()<.5?1:-1;for(let e=0;e<4;e++){let n=null,r=1e9;for(let a of t.stage.forest.trees){if(a.kind>1||a.h<8.5)continue;let t=F(a,i);if(t>78||t<24||dr(a.x,a.z)<7||_(a.x,a.z)>376)continue;let c=o+s*e*1.45,l={x:i.x+Math.sin(c)*50,z:i.z+Math.cos(c)*50},u=F(a,l)+Math.abs(U(a.x,a.z)-U(i.x,i.z))*1.6+(this.posts.some(e=>F(e,a)<30)?200:0);u<r&&(r=u,n={x:a.x,z:a.z})}this.posts.push(n||m5(i,a,30,50,this.posts,30))}this.n=Math.min(e,3);let c=e>=4,l=c?this.posts[3]:this.n?this.posts[this.n-1]:i;t.team(t.crew(),l.x+2.4,l.z+2.4,Math.atan2(this.posts[this.n].x-l.x,this.posts[this.n].z-l.z)),this.trails(),tl()&&(n.seed%3!=0||X.pack.length<6)&&(this.loneAt=1);let u=X.run?.lone;e===2&&u&&X.run?.T===n?(t.player.place(u.px,u.pz,Math.atan2(u.x-u.px,u.z-u.pz)),this.loneAt=-1,this.spawnLone(),this.lone.place(u.x,u.z,t.player.yaw+Math.PI),this.trust=u.trust,this.st=u.t):c?(this.go(`wait`),t.after(.9,()=>this.spawnRivals())):this.go(`walk`)}trails(){let e=this.g.stage.scent;for(let t=Math.max(1,this.n);t<4;t++){let n=this.posts[t-1],r=this.posts[t];e.lay(e.add(`rival`),[[n.x,n.z],[(n.x+r.x)/2+N(-9,9),(n.z+r.z)/2+N(-9,9)],[r.x,r.z]],200-t*40,160-t*40)}}cozy(){return this.step===`walk`}get pace(){return this.step===`lone`?1.3:4.6}near(){return F(this.g.player.pos,this.posts[this.n])<2.9}lead(){return this.step===`walk`?this.posts[this.n]:this.step===`lone`?this.lone?.pos||null:this.step===`fight`?this.g.goal:null}get rest(){return this.mark>0||this.step===`lone`&&this.g.stalk&&!!this.lone&&F(this.lone.pos,this.g.player.pos)<13}get feat(){return this.n*2+ +(this.read>=1)+this.round}act(){return this.step===`walk`&&(this.mark>0||this.read>=1&&this.near())?`claw`:null}onAct(){let e=this.g,t=this.posts[this.n],n=e.player;if(!(this.mark>0)){this.manualMark=!e.coach.lending,this.mark=1.5,n.face(t),n.rig.want.rear=.8,e.sound.at(`growl`,t,.3,1.5);for(let n=0;n<4;n++)e.after(.35+n*.25,()=>{e.sound.at(`ice1`,t,.5,.7),e.buzz(10);for(let n=0;n<3;n++)e.stage.puffs.emit(t.x+N(-.4,.4),U(t.x,t.z)+N(2.4,4.2),t.z+N(-.4,.4),N(-.4,.4),-.4,N(-.4,.4),1.3,.15,.55,.6,5)})}}marks(){let e=this.g,t=this.posts[this.n];this.step===`walk`&&F(t,e.player.pos)<22?e.mark(t,2,this.read>=1?`@claw`:`@scent`,`go`):this.step===`lone`&&this.lone&&this.trust>.4&&e.mark(this.lone.pos,1.35,`@heart`,`weak`)}preyList=[];prey(){let e=this.preyList;if(e.length=0,this.step===`fight`)for(let t of this.g.rivals)t.leave||e.push(t);return e}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.posts[this.n];switch(this.cool-=e,this.step){case`walk`:{let a=F(r.pos,i);if(t.goal=a>6?i:null,this.mark>0){if(n.hand(``),this.mark-=e,r.wantSpeed=0,n.objective(`claw`,``,this.n,4),this.mark<=0){if(r.rig.want.rear=0,!this.near())break;this.manualMark&&t.coach.did(`claw`),t.sound.play(`chime`,.45),t.stage.scent.lay(t.stage.scent.add(`mate`),[[i.x-2,i.z-2],[i.x,i.z+1.5],[i.x+2,i.z-1],[i.x+1,i.z-3]],3,1),this.next()}break}this.read<1&&a<2.9&&t.scentT>0&&(this.read+=e/1.1,this.read>=1&&t.buzz(14)),n.objective(a>2.9?`patrol`:this.read<1?`scent`:`claw`,a>2.9?`巡守`:``,this.n,4),n.hand(a<2.9?this.read<1?`scent`:`pounce`:`move`,a>=2.9&&a<6);break}case`lone`:this.meet(e);break;case`duel`:this.duel(e);break;case`fight`:{n.bear(`head`,this.will,-1),n.objective(`pounce`);let e,i=1/0;for(let n of t.rivals)if(!n.leave&&!n.gone){let t=F(r.pos,n.pos);t<i&&(i=t,e=n)}t.goal=e?.pos||null,n.hand(e?i<5.4&&t.facing(e.pos,1.15)?`pounce`:`move`:``,!0),this.will<=0&&this.won();break}case`won`:if(n.objective(``),this.st>2.4){this.go(`over`);let e=r.yaw+2.4;r.howl(3.4),t.sound.howl(r,.9),t.pals.forEach((e,n)=>t.after(.8+n*.5,()=>{e.howl(2.4),t.sound.howl(e,.6)})),t.cine(5,o0(()=>r.pos,e,e+.8,4,6,1,42),()=>void t.finish())}}for(let n of t.rivals)n.gone||(this.step===`fight`||n.leave)&&n.think(e,{center:n.leave?r.pos:i,player:r,will:this.will,onBite:()=>{r.stun=.5,t.hit(.13,`dodge`)}})}next(){let e=this.g;this.read=0,this.n++,this.n===2&&this.loneAt===1?(this.loneAt=-1,this.spawnLone(),e.track(this.n)):this.n>=4?(this.n=3,e.track(4),this.spawnRivals()):e.track(this.n)}spawnLone(){let e=this.g,t=e.player,n=X.pack.filter(e=>e.from===`lone`).length;N(6.28);let r=m5(t.pos,Math.random,17,22),i=hl({id:`l`+n,name:`孤狼`,coat:[`ash`,`mist`,`white`][n%3],stage:2,grow:60,gift:null,from:`lone`,trips:0}),a=e.stranger(i);a.place(r.x,r.z,0),a.face(t.pos),this.lone=a,e.stage.scent.remove(a.trail),a.scent(`lone`),e.note(`lone`),this.go(`lone`),e.mates.forEach(e=>e.command(`follow`))}meet(e){let t=this.g,n=t.hud,r=t.player,i=this.lone,a=F(r.pos,i.pos),o=r.rig.want.crouch>.5||r.rig.want.lie>.5,s=r.speed,c=0;a<15&&s<2.6&&(c=a<4?s<.4?.05:-.2:o&&s<.4?.16:s<.4?.09:.035),s>4.4&&a<22&&(c=-.32),t.player.howlT>0&&a<20&&(c=-.4);let l=o&&t.stalk&&s<.4&&t.input.mag<.1&&a<13;if(this.trust=V(this.trust+c*e,0,l||!t.coach.owes(`stalk`)?1:.95),i.look(r.rig.headPos),i.rig.earBack=c<0?1:.3,i.rig.tailUp=c<0?0:this.trust*.5,c<-.1){let e=Math.atan2(i.pos.x-r.pos.x,i.pos.z-r.pos.z);i.go({x:i.pos.x+Math.sin(e)*6,z:i.pos.z+Math.cos(e)*6},5.5,.3)}else this.trust>.45&&a>4.2?i.go(r.pos,.9+this.trust,3.6):(i.wantSpeed=0,i.face(r.pos));if(t.goal=a>4?i.pos:null,n.bear(`heart`,this.trust,-1),n.objective(c<0?`hush`:`heart`),n.hand(a>=13?`soft`:t.stalk?t.input.mag>.1?`stop`:``:`stalk`),this.trust>=1){n.bear(null),this.go(`join`),t.stalk=!1;let e=Math.atan2(i.pos.x-r.pos.x,i.pos.z-r.pos.z)+1.5;i.go(r.pos,1.2,1.2);let a=il();i.p=hl(al(a.id)),i.here=!0,t.track(this.n),t.sound.play(`chime`,.6),t.after(1.4,()=>t.hud.pop(a.name)),t.cine(5.4,o0(s0(i,r),e,e+.5,3.4,3,.75,40),()=>{this.go(`walk`),t.track(this.n)})}else if(this.st>75||a>60){n.bear(null),i.here=!1,this.go(`walk`),t.track(this.n);let e={x:i.pos.x*2-r.pos.x,z:i.pos.z*2-r.pos.z};i.go(e,7,.2),t.after(8,()=>{i.gone=!0})}}spawnRivals(){let e=this.g,t=e.player.pos,n=0,r=1e9,i=Math.atan2(this.posts[3].x-t.x,this.posts[3].z-t.z);for(let a=0;a<28;a++){let o=i+(a%2?1:-1)*a*.112,s=t.x+Math.sin(o)*13,c=t.z+Math.cos(o)*13,l=e.stage.forest.between(t.x,t.z,s,c)+Math.abs(U(s,c)-t.y)*.3+a*.02+(dr(s,c)<5?5:0);l<r&&(r=l,n=o)}for(let r=0;r<3;r++){let i=new gl(e.env,1+r*.03),a=[0,-2.4,2.4][r],o={x:t.x+Math.sin(n)*(12.5+Math.abs(a)*.4)+Math.cos(n)*a,z:t.z+Math.cos(n)*(12.5+Math.abs(a)*.4)-Math.sin(n)*a};i.place(o.x,o.z,n+Math.PI),this.rp.push(o),e.rivals.push(i)}e.sound.mood(`tense`),e.note(`rival`),this.go(`duel`),this.round=0,this.beat.rt=-3.2;let a=e.rivals[0];e.camYaw=Math.atan2(a.pos.x-e.player.pos.x,a.pos.z-e.player.pos.z),e.after(2,()=>{a.howl(2),e.sound.howl(a,.9)})}duel(e){let t=this.g,n=t.hud,r=t.player,i=t.rivals[0];t.goal=null,n.bear(`head`,this.will,-1),n.objective(this.rt<-1.2?`ear`:`howl`);for(let[e,n]of t.rivals.entries())n.leave||(n.wantSpeed=0,n.face(r.pos),n.look(r.rig.headPos),n.rig.headLow=.3,n.rig.tailUp=this.will);t.stage.look2=i.pos,this.beat.tick(e),this.step===`duel`&&(this.will<=0?this.won():this.round>=7&&this.rt<0&&(n.duel(null),this.go(`fight`),t.mates.forEach(e=>e.command(`drive`))))}takeHowl(){return this.step===`duel`&&(this.rt>=0&&this.judge(this.beat.off),!0)}judge(e){let t=this.g,n=this.beat.hit(e,2.9),r=n===2,i=n>0;if(!(n<0)){if(this.round++,this.beat.T1=Math.max(1.05,1.7-this.round*.1),i){t.player.howl(2.2),t.sound.howl(t.player,1);let e=t.pals.length;this.will=V(this.will-(r?.25:.13)-e*.012,0,1),r&&(this.stat.nice+=.5),t.buzz(r?30:14),t.pals.forEach((e,n)=>t.after((r?.15:.35)+n*(r?.12:.4),()=>{e.howl(1.8),t.sound.howl(e,.75)})),t.rivals.forEach(e=>{e.rig.earBack=1,r&&(e.shoveX=Math.sin(e.yaw+Math.PI)*3,e.shoveZ=Math.cos(e.yaw+Math.PI)*3)})}else this.stat.miss+=.5,this.will=V(this.will+.05,0,1);this.will>0&&t.after(1.6,()=>{let e=t.rivals[this.round%3];e&&!e.leave&&this.step===`duel`&&(e.howl(1.4),t.sound.howl(e,.7))})}}won(){let e=this.g;e.clinch(),e.hud.duel(null),e.hud.bear(null),e.rivals.forEach(e=>e.leave=!0),e.sound.mood(`calm`),e.note(`duel`),this.go(`won`)}onHowl(e){this.step===`fight`&&(this.will=V(this.will-.08-e*.08,0,1),this.g.rivals.forEach(e=>e.stun=.5))}struck(e){let t=this.g,n=t.player;t.coach.did(`pounce`),e.stun=.7,e.shoveX=Math.sin(n.yaw)*6,e.shoveZ=Math.cos(n.yaw)*6,t.sound.at(`yelp`,e.pos,.6),t.impact(e.pos,.9,!1),this.will=V(this.will-.2,0,1)}},t7=(e,t)=>{for(let n=0;n<e.length;n++)if(!e[n].gone&&F(e[n].pos,t)<t.r*.8)return!0;return!1},n7=8,r7=10,i7=new K(0,1,0),a7=class{g;rm;pm;birds=[];perch=[];at=0;over=null;gone=0;puddles=[];hares=[];held=null;heldT=0;leg=0;M=new gt;Q=new c;E=new te(0,0,0,`YXZ`);N=new K;S=new K;V=new K;count=0;constructor(e){this.g=e;let t=e.stage.scene;this.rm=new m8(t,n7),this.pm=new h8(t,r7)}prime(){this.M.makeScale(0,0,0),this.birds.length||(this.rm.mesh.setMatrixAt(0,this.M),this.rm.flush(1)),this.puddles.length||(this.pm.mesh.setMatrixAt(0,this.M),this.pm.flush(1))}sleep(){this.birds.length||this.rm.flush(0),this.puddles.length||this.pm.flush(0)}clear(){this.leg++,this.birds=[],this.puddles=[],this.hares=[],this.held=null,this.over=null,this.count=0,ft.length=0,this.perch=[],this.at=0,this.rm.flush(0),this.pm.flush(0)}road(e,t,n){let r=++this.leg,i=this.g,a=F(e,t)||1,o=(t.x-e.x)/a,s=(t.z-e.z)/a,c=(t,n)=>({x:e.x+o*t+s*n,z:e.z+s*t-o*n}),l=(e,t,n,r=9)=>{for(let i=0;i<40;i++){let a=c(e+(i?N(-3,3):0),t+(i?N(-1,1)*Math.min(6,.8+i*.2):0));if(this.free(a,n,r))return a}return null};this.puddles=this.puddles.filter(e=>F(e,i.player.pos)<14).slice(-1);for(let e of n.ice||[])for(let[t,n,r]of[[N(-.5,.5),N(1.7,2.1),0],[N(3.6,4.1),N(1.2,1.7),N(-1.5,2)],[N(-4.1,-3.6),N(1.1,1.6),N(-1.5,2)]]){if(this.puddles.length>=r7)break;let i=l(e+r,t,n,.24);i&&!this.puddles.some(e=>F(e,i)<e.r+n+.3)&&this.puddles.push({...i,r:n,k:0,t:0,tick:0})}ft.length=0;for(let e of this.puddles)ft.push({x:e.x,z:e.z,r:e.r*.92});this.ground(),this.over=n.over||null,this.gone=0;let u=(n.birds||[]).map(e=>l(e,N(-1.4,1.4),1.6)).filter(e=>!!e);if(u.length||this.birds.length){if(this.perch=u,this.at=0,!this.birds.length)for(let e=0;e<n7;e++){let t=e/n7*6.28+N(.5),n=N(.5,2.3),r={x:Math.sin(t)*n,z:Math.cos(t)*n},i=u[0].x+r.x,a=u[0].z+r.z;this.birds.push({p:new K(i,U(i,a),a),v:new K,yaw:N(6.28),bank:0,open:0,ph:N(6),o:r,s:N(1.15,1.4),up:!1,wait:0,hop:N(.3,2.5),peck:0,a:t})}else if(u.length)for(let e of this.birds)e.up||(e.up=!0,e.wait=N(.3))}n.hares?.length&&p(`hare`).then(()=>{if(this.leg===r){for(let e of this.hares)e!==this.held&&F(e.pos,i.player.pos)>26&&(e.remove(),i.extra=i.extra.filter(t=>t!==e));this.hares=this.hares.filter(e=>!e.gone),n.hares.forEach((e,t)=>i.after(.12*(t+1),()=>{this.leg!==r||this.hares.length>3||i.timed(`hare`,()=>{let t=l(e,N(1.6,3.4)*(Math.random()<.5?1:-1),.8);if(!t)return;let n=new ox(i.env,t.x,t.z);n.slack=.45,n.onFlush=()=>{this.count++,i.note(`hare`)},this.hares.push(n),i.extra.push(n)})}))}}).catch(()=>0)}free(e,t,n){let r=this.g.stage.forest,i=U(e.x,e.z);if(dr(e.x,e.z)<t+4||_(e.x,e.z)>372||r.treeAt(e.x,e.z,t))return!1;let a=r.rocks;for(let n=0;n<a.length;n++){let r=a[n],i=r.x-e.x,o=r.z-e.z,s=t+r.r+.3;if(i*i+o*o<s*s)return!1}for(let r=0;r<6;r++){let a=r*1.047;if(Math.abs(U(e.x+Math.sin(a)*t,e.z+Math.cos(a)*t)-i)>t*n)return!1}return!0}ground(){let e=this.pm.mesh;this.puddles.forEach((t,n)=>{es(t.x,t.z,this.N);let r=-1e9;for(let e=0;e<9;e++){let n=e*.785,i=e<8?t.r*.8:0,a=Math.sin(n)*i,o=Math.cos(n)*i;r=Math.max(r,U(t.x+a,t.z+o)+(this.N.x*a+this.N.z*o)/this.N.y)}this.Q.setFromUnitVectors(i7,this.N),this.M.compose(this.S.set(t.x,r+.012,t.z),this.Q,this.V.setScalar(t.r)),e.setMatrixAt(n,this.M)}),this.paint()}paint(){this.puddles.forEach((e,t)=>this.pm.st.setXY(t,e.k,e.t)),this.pm.flush(this.puddles.length)}update(e){this.birds.length&&this.fly(e),this.puddles.length&&this.tread(e),(this.hares.length||this.held)&&this.run(e)}tread(e){let t=this.g,n=t.player,r=!1;for(let i of this.puddles){if(i.t>0){i.t<60&&(i.t+=e,r=!0),i.t>.9&&F(i,n.pos)<i.r&&n.speed>2&&(i.tick-=e)<0&&(i.tick=.32,t.sound.at(`ice`+(1+(Math.random()*2|0)),i,.5,N(1.1,1.5)),t.stage.puffs.burst(n.pos,2,1.3,.3,.35));continue}let a=!n.airborne&&F(i,n.pos)<i.r*.95,o=!a&&i.k<.45&&(t7(t.mates,i)||t7(t.pups,i));if(!a&&!o)continue;let s=i.k;i.k=Math.min(a?1:.45,i.k+e*(a?1.5+n.speed*.55:1.2)),r=!0;for(let e of[.02,.3,.6])s<e&&i.k>=e&&(t.sound.at(`ice`+(1+(Math.random()*2|0)),i,a?.75:.3,N(.8,1.1)),a&&t.buzz(9));i.k>=1&&this.smash(i)}r&&this.paint()}smash(e){let t=this.g,n=t.player;if(e.t=.001,this.count++,t.sound.at(`icebreak`,e,.62,N(1.5,1.8)),t.sound.play(`chime`,.22,N(1.5,1.7)),t.shake=Math.max(t.shake,.26),this.V.set(e.x,U(e.x,e.z)+.1,e.z),t.stage.puffs.splash(this.V,84,3.4,e.r*.75),t.stage.puffs.splash(n.pos,34,4.4,.35),t.sound.at(`whoosh`,e,.3,1.7),t.buzz([45,40,25,50,18]),n.speed>1.5&&!n.airborne){let e=Math.random()<.5?-1:1;t.kick(-3),n.skid=.75,n.shoveX+=Math.cos(n.yaw)*e*3.2,n.shoveZ-=Math.sin(n.yaw)*e*3.2,n.rig.yawRate+=e*4.2,n.rig.want.brace=1,t.after(.6,()=>n.rig.want.brace=0)}}foes=[];run(e){let t=this.g,n=t.player,r=this.foes,i=0,a=(e,t)=>{let n=r[i]||={w:e,stealth:t};n.w=e,n.stealth=t,i++};a(n,n.rig.want.crouch);for(let e of t.mates)e.here&&F(e.pos,n.pos)<14&&a(e,.6);r.length=i;for(let t of this.hares)!t.gone&&t!==this.held&&t.think(e,r,0);if(this.held){this.heldT-=e;let r=n.rig.mouth;if(this.held.hold(r,n.yaw,U(r.x,r.z)),this.heldT<0){let e=this.held;this.held=null,e.remove();for(let n of[this.hares,t.extra]){let t=n.indexOf(e);t>=0&&n.splice(t,1)}}}}targets=[];prey(){let e=this.g.player.pos,t=this.targets;t.length=0;for(let n of this.hares)!n.gone&&n.state!==`caught`&&F(n.pos,e)<(n.state===`run`?14:6)&&t.push(n);return t}marks(){let e=this.g;for(let t of this.hares)t.state===`run`&&F(t.pos,e.player.pos)<8&&e.mark(t.pos,.8,`@pounce`,t.open?`go`:`weak`)}struck(e,t){if(!this.hares.includes(e))return!1;let n=this.g;return F(e.pos,n.player.pos)<2.2&&(t||e.state!==`run`||e.sta<.4||Math.random()<.5)?(n.coach.did(`pounce`),this.count++,this.held=e,this.heldT=2.6,e.state=`caught`,n.food=Math.min(1,n.food+.1),n.impact(e.pos,.8,t),n.sound.play(`chime`,.4,1.2),n.hud.cue(`meat`,!0)):e.dodge(n.player),!0}startle(e,t,n){let r=this.g.player.pos,i=Math.atan2(r.x-e,r.z-n);this.perch=[],this.at=0,this.over=null,this.gone=0,this.birds=[];for(let r=0;r<n7;r++){let r=i+N(-.8,.8),a=N(3,6.5);this.birds.push({p:new K(e+N(-1.4,1.4),t+N(-2,1.5),n+N(-1.4,1.4)),v:new K(Math.sin(r)*a,N(1.4,3.6),Math.cos(r)*a),yaw:r,bank:0,open:1,ph:N(6),o:{x:N(-2,2),z:N(-2,2)},s:N(1.3,1.6),up:!0,wait:0,hop:1,peck:0,a:r})}this.g.sound.at(`flap`,{x:e,z:n},1,1,50),this.g.sound.at(`caw`,{x:e,z:n},.9,.95,60)}fly(e){let t=this.g,n=t.player,r=this.birds,i=this.perch[this.at];if(i&&r.some(e=>!e.up)){let e=!1;for(let r=-1;r<t.mates.length;r++){let a=r<0?n:t.mates[r];(r<0||t.mates[r].here)&&F(a.pos,i)<(a.speed>5?8.5:5.5)*(r<0?1-n.rig.want.crouch*.4:.7)&&(e=!0)}e&&this.scare()}let a=this.perch[this.at],o=this.over;!a&&!o&&(this.gone+=e);let s=this.rm.mesh,c=0;if(this.gone>14)this.birds=[],this.rm.flush(0);else{for(let n of r){if(!n.up){n.open=m(n.open,0,9,e),n.bank=0,n.peck=Math.max(0,n.peck-e),(n.hop-=e)<0&&(n.hop=N(.5,2.6),Math.random()<.45?n.peck=.5:(n.yaw+=N(-1.2,1.2),n.v.set(Math.sin(n.yaw)*1.1,1.5,Math.cos(n.yaw)*1.1))),n.v.y!==0&&(n.v.y-=9.8*e,n.p.addScaledVector(n.v,e));let t=U(n.p.x,n.p.z)+.03;n.p.y<=t&&(n.p.y=t,n.v.set(0,0,0))}else if((n.wait-=e)>0)n.open=m(n.open,.5,12,e);else{let r,i,s,c=8.4,l=U(n.p.x,n.p.z);if(a){r=a.x+n.o.x,i=a.z+n.o.z;let e=_(r-n.p.x,i-n.p.z);if(s=U(r,i)+V(e*.32-.5,0,7),e<6&&(c=3+e*.8),e<.7&&n.p.y-l<.5){n.up=!1,n.v.set(0,0,0),n.hop=N(.4,2);continue}}else if(o){let e=n.s>1.27?1:1.3,a=t.env.t*.62*e+n.a;r=o.x+Math.sin(a)*(4.5+n.s*2.6),i=o.z+Math.cos(a)*(4.5+n.s*2.6),s=U(o.x,o.z)+6.5+n.a%1.7*2,c=7.4}else r=n.p.x+Math.sin(n.a)*60,i=n.p.z+Math.cos(n.a)*60,s=l+26;let u=r-n.p.x,d=i-n.p.z,f=_(u,d)||1,p=Math.atan2(u,d),h=Math.atan2(n.v.x,n.v.z),g=V(G(p-h),-1,1);n.bank=m(n.bank,-g*.8,4,e);let v=1-Math.exp(-e*2.6);n.v.x+=(u/f*c-n.v.x)*v,n.v.z+=(d/f*c-n.v.z)*v,n.v.y+=(V((s-n.p.y)*1.1,-3.4,4.2)-n.v.y)*(1-Math.exp(-e*3.4)),n.p.addScaledVector(n.v,e),n.p.y<l+.12&&(n.p.y=l+.12,n.v.y=Math.max(n.v.y,.4)),n.yaw=Math.atan2(n.v.x,n.v.z),n.open=m(n.open,1,14,e)}let r=n.up?V(.35+n.v.y*.3,.12,1.1):0;n.ph+=e*(n.up?15+r*11:0),this.E.set(n.up?V(-n.v.y*.09,-.6,.4):n.peck>0?.75*Math.abs(Math.sin(n.peck*12.6)):-.18,n.yaw,n.bank),this.Q.setFromEuler(this.E),this.V.copy(n.p),this.V.y+=.1,this.M.compose(this.V,this.Q,this.S.setScalar(n.s)),s.setMatrixAt(c,this.M),this.rm.st.setXYZ(c,n.open,n.ph,.25+r*.75),c++}this.rm.flush(c)}}scare(){let e=this.g,t=e.player,n=this.perch[this.at];this.at++,this.count++;for(let n of this.birds){n.up=!0,n.wait=N(.28);let r=Math.atan2(n.p.x-t.pos.x,n.p.z-t.pos.z)+N(-.7,.7);n.v.set(Math.sin(r)*N(2,4),N(3.6,5.4),Math.cos(r)*N(2,4)),n.yaw=r,e.stage.puffs.emit(n.p.x,n.p.y+.05,n.p.z,N(-.6,.6),N(.6,1.4),N(-.6,.6),N(.5,.9),.05,.34,.4,3)}e.sound.at(`flap`,n,.9,N(.95,1.08)),e.sound.at(`caw`,n,.8,N(.92,1.08)),e.after(N(1.1,1.7),()=>e.sound.at(`caw`,this.birds[0]?.p||n,.55,N(1.02,1.15))),e.buzz(12)}},o7=(e=0,t=0,n=0)=>new K(e,t,n),s7={coat:{name:`厚毛`,text:`更耐寒`,icon:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M8 34c2-14 10-22 18-22s13 6 14 14M10 38l3-8M17 39l2-10M24 39l1-11M31 39l0-11M38 37l-2-9"/></svg>`},legs:{name:`長途腿`,text:`更能跑`,icon:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8c1 9 7 11 6 18l-7 6 5 7h6M27 9c3 8 8 10 7 17l-4 8 4 6h6"/></svg>`},nose:{name:`敏鼻`,text:`聞得更遠`,icon:Z.scent}},c7=[.3,.6,.85],l7=99,u7=/^(howl|pounce|stalk|scent|flank|drive|follow|ambush|look)$/,d7=e=>e.inWater>0,f7=e=>e.here&&!e.gone,p7=class e{stage;hud;input;sound=new l8;env;player;mates=[];pups=[];rivals=[];herd=null;target=null;bear=null;extra=[];state=`boot`;mission=null;goal=null;warmth=1;food=.55;sta=1;hp=1;hurtT=0;stalk=!1;huddle=!1;crumbs=[];scentT=0;sniffT=0;howlCd=0;moved=0;looked=0;howled=0;pounced=0;lastOrder=null;orders=0;carrying=null;safeSpot={x:0,z:0};stress=0;sunk=0;ts=1;camYaw=0;camPitch=.11;camDist=4.4;camPos=o7();camLook=o7();fov=52;lookIdle=9;shake=0;cineFn=null;cineT=0;cineDur=0;cineEnd=null;cineSkip=0;lead=!1;wind=o7(1.6,0,.8);windNow=o7(1.6,0,.8);gust=0;snowAmt=.3;holes=[];timers=[];pace=new d8;tp=o7();last=0;hidden=!1;labels=0;warned=new Set;idleT=0;noRender=!1;onDebug=null;den;floes=null;wild;adrenaline=0;white=0;stopT=0;punch=0;side=0;sideT=0;mapT=0;shutMap=null;snap=null;tried=new Set;seeT=0;actKind=`pounce`;hint=``;guide;connect(){this.hud.root.classList.add(`simple`);for(let e of this.hud.root.querySelectorAll(`.b2,.b3,.b4,.b5,.wheel`))e.remove();this.input.swapped=!!X.swapped,this.input.onAny=()=>{this.hidden||this.switching||(this.sound.start(),this.skipScene())}}async boot(e,t){pc(),this.food=X.food,this.hud=new py(t);let n=document.querySelector(`.boot`),r=this.hud.prime(),i=matchMedia(`(pointer: coarse)`).matches;try{this.safeGraphics=sessionStorage.getItem(`wolf-winter.safe`)===`1`}catch{}let a=this.safeGraphics?`low`:X.tier===`auto`?X.autoTier||(i?`mid`:`high`):X.tier;this.sound.vol={music:X.music,fx:X.fx,voice:X.voice},await M(0),this.sound.open(),window.__ac=this.sound.ctx;let o=e=>n?.style.setProperty(`--loaded`,e+`%`);o(20);let s=de();await M(0);let c=()=>{try{sessionStorage.setItem(`wolf-winter.safe`,`1`)}catch{}};e.addEventListener(`webglcontextlost`,c);try{this.stage=new t8(e,a)}catch(e){throw c(),e}let l=this.stage.load(o);await Promise.all([l,s,this.modelsReady([`wolf`])]),o(65),this.pace.eco=X.eco,this.pace.floor=X.tier!==`auto`||a===`low`,this.fit(),this.env={stage:this.stage,sound:this.sound,dt:0,t:0,iceAt:(e,t)=>!this.holes.some(n=>_(n.x-e,n.z-t)<n.r),ground:U,raft:()=>!1,after:(e,t)=>this.after(e,t)},this.input=new r8(t,e),this.connect(),this.input.sens=X.sens,await M(0),this.player=new gs(this.env,`wolf`,`alpha`,1.06),this.player.a.hero=!0,this.den=new pl(this),this.wild=new a7(this),this.shots=new n8(this.stage.r),await M(0),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0,this.background(!0),setTimeout(()=>this.restoreGraphics(),5e3)}),e.addEventListener(`webglcontextrestored`,()=>this.restoreGraphics()),addEventListener(`resize`,()=>this.held=4),this.tall.addEventListener(`change`,()=>this.seen()),addEventListener(`visibilitychange`,()=>this.seen()),addEventListener(`pageshow`,()=>this.seen()),this.listenPortal(),addEventListener(`pagehide`,()=>this.background(!0)),this.native();let u=window.__portalBoot;u&&removeEventListener(`message`,u),this.byPortal=!!window.__paused,lc(()=>this.hud.toast(`@warn|無法暫存，請檢查剩餘空間`)),this.seen(),fc(()=>this.newer());let d=()=>!!window.__go,f=()=>{n?.classList.add(`out`),setTimeout(()=>n?.remove(),350)};await M(0),o(72);let p=!d();p?(this.title(),await this.ready(),await M(0),await this.primePlay()):await this.prepareOpening(),await r,o(85),await this.visible(),d()?(this.covered=!0,this.hidden||this.sound.start(),await this.play(),p||(this.state===`den`&&await this.ready(),await this.primePlay()),this.covered=!1):this.titlePanel(),await this.visible(),o(100),this.stage.r.setAnimationLoop(e=>this.frame(e)),f(),this.state!==`title`&&this.afterStart()}streaming=!1;afterStart(){this.streaming||this.noRender||(this.streaming=!0,requestAnimationFrame(()=>{this.sound.decode(),this.safeGraphics||this.stage.upgrade().catch(()=>{}),ml(this.stage.forest).catch(()=>{}),X.m||p(`hare`).catch(()=>{})}))}skipScene(){this.guide?.opening&&this.guide.skipIntro(),this.cineFn&&(this.lead||this.mission?.step===`meet`?this.cineT=this.cineDur:this.cineT>.9&&(this.cineSkip=6))}shots;async prepareOpening(){if(!(X.den||X.m||X.cp||X.done))for(let e of[`frost`,`fir`,`iron`])await this.gap(!0),this.opening.set(e,new gc(this.env,_l[e]))}async primePlay(){let{stage:e,player:t}=this,n=e.cam.getWorldDirection(this.tp),r=t.pos.x+n.x,i=t.pos.z+n.z;e.trail.stamp(r,i,0,.16,he.Paw,.55,1,!0),e.puffs.emit(r,t.pos.y+.7,i,0,0,0,.05,.18,.22,.7);let a=W.uAurora.value;W.uAurora.value=1,this.state===`title`&&await this.prepareOpening();for(let e of this.opening.values())e.place(r,i,0),e.render(.016),e.a.all();let o=e.scent.add(`mate`),{x:s,z:c}=t.pos;e.scent.lay(o,[[s,c],[s+12,c]],4,1,1);try{await this.warm([],!0,go&&X.m>=6&&!this.hot.has(`spring`),!0)}finally{e.scent.remove(o),W.uAurora.value=a;for(let t of this.opening.values())t.a.visible=!1,t.render(.016),e.scent.remove(t.trail);e.trail.clearRoute()}await this.gap(!0),this.draw(0)}async warm(e,t=!1,n=!1,r=!1){n&&(this.hot.add(`spring`),this.stage.spring.prime(!0));let i=this.stage.cam,a=i.getWorldDirection(this.tp),o=i.position.x+a.x*5,s=i.position.z+a.z*5,c=[];for(let[n,r]of e.entries()){t&&await this.gap(!0),this.hot.add(r);let e=new gs(this.env,r,r===`stag`?`deer`:r);e.place(o+n*.3,s,0),e.update(.016),e.render(.016),e.a.all(),c.push(e)}let l=W.uScent.value,u=this.player;r&&(this.wild.prime(),W.uScent.value=1,u.a.fade=.5,u.render(.016),u.a.soften()),t&&await this.cook(),this.stage.render(0,u.pos),r&&await new Promise(e=>{let t=setTimeout(e,350),n=()=>{clearTimeout(t),e()};this.shots.take(336,192,1.75,n)||n()}),this.wild.sleep(),n&&this.stage.spring.prime(!1),W.uScent.value=l,u.a.fade=1,c.forEach(e=>e.remove())}opening=new Map;hot=new Set;covered=!1;play(){let e=X.m>0||X.cp>0||X.done||X.den;return X.den?X.run?this.den.resume(X.run):X.m>=3&&X.m<19?this.den.story():this.enterDen():this.begin(X.m,X.cp,!e)}async modelsReady(e){for(let t=0;;t++)try{await Promise.all(e.map(p));return}catch{t<2?await new Promise(e=>setTimeout(e,500+t*900)):(await this.again(),t=-1)}}async need(e=[`pup`]){await this.modelsReady(e);let t=e.filter(e=>!this.hot.has(e)),n=go&&X.m>=6&&!this.hot.has(`spring`);(t.length||n)&&!this.noRender&&await this.warm(t,!0,n)}again(){return new Promise(e=>{let t=document.querySelector(`.boot`);t&&(clearTimeout(window.__watch),t.style.display=`none`,this.hud.root.classList.add(`loading`)),this.hud.panel(`<button class="btn main rb xl" aria-label="再試一次">${Z.retry}</button>`,`dim`).querySelector(`button`).addEventListener(`click`,()=>{this.hud.closePanel(),t&&(t.style.display=``,this.hud.root.classList.remove(`loading`)),e()})})}async cook(){let e=this.stage;try{let t=[];for(let n of[...e.scene.children])n.isLight||n.userData.late&&!this.hot.has(`spring`)||(t.push(e.r.compileAsync(n,e.cam,e.scene)),await M(6));(this.raw||this.mission?.T)&&t.push(e.shade()),await Promise.race([Promise.all(t),new Promise(e=>setTimeout(e,2500))])}catch{}}dark(e){return this.covered?Promise.resolve():(this.hud.root.classList.add(`loading`),this.hud.fade(1,Math.min(e,.2)))}async light(e){await this.hud.fade(0,this.covered?0:Math.min(e,.25)),this.hud.root.classList.remove(`loading`)}async native(){try{let{App:e}=await tu(async()=>{let{App:e}=await import(`./esm-CXyHzHTn.js`);return{App:e}},__vite__mapDeps([0,1,2]),import.meta.url),{Capacitor:t}=await tu(async()=>{let{Capacitor:e}=await import(`./dist-D8rrw2Yi.js`);return{Capacitor:e}},__vite__mapDeps([3,1]),import.meta.url);if(!t.isNativePlatform())return;e.addListener(`backButton`,()=>{this.switching||this.hidden||(this.shutMap?this.shutMap():this.state===`play`?this.pause():this.state===`pause`?this.resume():this.state===`fail`||this.state===`end`?(this.hud.closePanel(),this.leave()):this.state===`den`?this.den.back():this.state===`title`&&(document.querySelector(`#ui .panel.title`)?e.exitApp():(this.save(),this.titlePanel())))}),e.addListener(`pause`,()=>{this.away=!0,this.seen()}),e.addListener(`resume`,()=>{this.away=!1,this.seen()})}catch{}}safeGraphics=!1;lost=!1;restoreGraphics(){if(document.hidden||!this.lost)return;if(!this.safeGraphics)return location.reload();if(document.querySelector(`.newer`))return;let e=document.createElement(`button`);e.className=`newer`,e.setAttribute(`aria-label`,`再試一次`),e.innerHTML=`<i class="btn main rb xl">`+Z.retry+`</i>`,e.addEventListener(`click`,()=>location.reload()),document.body.append(e)}away=!1;listenPortal(){window.top!==window&&addEventListener(`message`,e=>{e.source===parent&&e.origin===location.origin&&e.data?.type===`portal-pause`&&(this.byPortal=!!e.data.paused,window.__paused=this.byPortal,this.seen())})}seen(){let e=this.away||this.byPortal||document.hidden||this.tall.matches;e!==this.hidden&&this.background(e,this.byPortal||this.tall.matches)}newer(){if(this.hidden)return;this.background(!0,!0);let e=document.createElement(`button`);e.className=`newer`,e.innerHTML=`<i class="btn main rb xl">${Z.retry}</i><b>別頁有新進度</b>`,e.addEventListener(`click`,()=>location.reload()),document.body.append(e)}byPortal=!1;background(e,t=!1){if(!e&&uc())return location.reload();this.lost&&(e||this.restoreGraphics(),e=!0),this.hidden=e,this.hud.hold(e),this.sound.suspend(e),this.input.reset(),this.input.forget(),e&&(this.mission instanceof e2&&this.mission.cancel(),this.tripProgress(),dc(),t||this.switching||this.state!==`play`||this.cineFn||this.pause()),this.last=0}clear(){this.snap=this.stage.look2=this.cineEnd=null,this.shake=this.lull=this.mixIn=0,this.stage.understory?.clear();for(let e of this.hud.root.querySelectorAll(`.otherPrey`))e.remove();this.guide?.opening&&this.guide.skipIntro(),this.guide=void 0,this.input.onGrab=this.input.onTarget=this.input.onAction=void 0,this.player.screenMove=!1,this.hud.root.classList.remove(`lost`,`spark`,`meeting`,`finale`,`crossing`),this.hud.root.classList.toggle(`preview`,this.switching&&this.hud.root.classList.contains(`simple`)),this.looked=this.howlCd=this.peekT=0,this.lastOrder=null,this.helped=!1;{let e=this.coach;this.coach=new p2(this),this.redo&&this.coach.keep(e),this.redo=!1}this.mission?.end(),this.mission=null,this.wild?.clear(),this.hud.calm();for(let e of[...this.mates,...this.pups,...this.rivals,...this.extra])e.remove();this.mates=[],this.pups=[],this.rivals=[],this.extra=[],this.herd?.remove(),this.herd=null,this.bear?.remove(),this.bear=null,this.target=null,this.stage.scent.trails=[],this.holes=[],this.syncHoles(),this.carrying=null,this.goal=null,this.timers=[],this.gust=0,this.crumbs=[],this.cineFn=null,this.hud.cine(!1),this.hud.say(``,0),this.hud.lock=null,this.hud.labelsOff(0),this.labels=0,this.hud.bear(null),this.hud.alert(null),this.hud.hand(``),this.hud.objective(``),this.hint=``,this.still=!1,this.grip=0,this.warned.clear(),this.stress=0,this.sunk=0,this.huddle=this.stalk=!1,ha.deep=0,this.adrenaline=this.stopT=this.punch=this.side=0,this.hud.duel(null),this.hud.upwind(!1),this.den.close(),this.player.pose({}),this.player.stun=0,this.player.howlT=0,this.ts=1,this.white=0,this.stage.terrain.uIce.uCrack.value.set(0,0,0,0),W.uScent.value=this.player.rig.headLow=this.sniffT=this.scentT=this.brittle=0,this.hud.sniff(!1),this.coax=this.stall=this.helpT=this.voleN=this.voleT=0,this.near=1e9,this.stallStep=``,this.stallFeat=-1,this.hud.coax(``),this.float(null);let e=this.stage.spring;e.season(0,0,0),e.flow(0)}float(e){this.floes=e,this.env.ground=e?(t,n)=>e.ground(t,n):U,this.env.raft=e?(t,n)=>!!e.at(t,n):()=>!1}static found(){return X.m>0||X.done||X.den?[`frost`,`fir`,`iron`]:[`frost`,`fir`].slice(0,X.cp)}title(){this.clear(),this.state=`title`;let[t,n]=tn.start,r=ll();this.stage.sky.set(r?`eve`:`dusk`),r?(this.stage.spring.season(...r),this.stage.spring.flow(.9)):(W.uAurora.value=.8,W.uStars.value=.8),this.wind.set(2.4,0,1),this.snowAmt=r?0:.45;let i=t+2,a=n-3;this.player.place(i,a,-2.3),this.stage.trail.clear(),v();let o=e.found();o.forEach((e,t)=>{let n=this.join(e),r=o.length-t;r===1?(n.place(i+1.55,a+1.25,-2.72),n.rig.want.sit=1):(n.place(i+(r===2?1.95:-4.3),a+(r===2?5.2:5.6),r===2?-2.5:2.6),n.rig.want.sit=+(r===2))}),this.hud.show(!1),this.sound.mood(`calm`),this.sound.loop(`wind`,.35),this.sound.loop(`forest`,.3),this.sound.loop(`blizzard`,0),this.idleT=5}portal(){return window.parent&&window.parent!==window?`<button class="btn rb" data-k="portal" aria-label="主頁">`+Z.home+`</button>`:``}portalHome(){this.save(),window.parent!==window&&window.parent.postMessage({type:`portal-home`},location.origin)}titlePanel(){let e=X.m>0||X.cp>0||X.done||X.den,t=e?X.last||Object.values(X.book).reverse().find(e=>e.img)?.img:``,n=this.hud.panel(`<h1>狼群之冬</h1>${X.rescued?`<div class="brood" aria-label="新家 ${X.rescued}/5">${Z.haven}${Z.head.repeat(X.rescued)}</div>`:``}<div class="row"><button class="${t?`again`:`btn main rb xl`}${go&&X.m>=6&&X.m<19?` bud`:``}" data-k="go" aria-label="${e?`接著玩`:`開始`}" ${t?`style="background-image:url(${t})"`:``}>${Z.play}<b class="peakTitle">${this.den.nextName()}</b></button><button class="btn rb" data-k="set" aria-label="設定">${Z.gear}</button>${this.portal()}</div>`,`title`);n.querySelectorAll(`[data-k]`).forEach(t=>t.addEventListener(`click`,()=>{if(!n.classList.contains(`starting`)){if(t.dataset.k===`portal`)return this.portalHome();t.dataset.k===`set`?(this.sound.start(),this.settings(()=>this.titlePanel(),e)):(n.classList.add(`starting`),this.sound.start(),requestAnimationFrame(()=>this.hud.later(()=>{this.state===`title`&&n.classList.contains(`starting`)&&this.play()},0)))}}))}confirmNew(){let e=this.hud.panel(`<h2>清空進度？</h2><div class="row"><button class="btn main" data-k="no">不要</button><button class="btn" data-k="yes">清空</button></div>`,`dim`);e.querySelector(`[data-k=no]`).addEventListener(`click`,()=>this.titlePanel()),e.querySelector(`[data-k=yes]`).addEventListener(`click`,()=>{mc(),this.begin(0,0,!0)})}toTitle(){this.save(),this.state=`title`,this.hud.fade(1,.4).then(()=>{this.title(),this.titlePanel(),this.hud.fade(0,.8)})}leave(){this.mission?.T&&X.den?this.enterDen():this.toTitle()}async enterDen(e){this.save(),this.hud.closePanel(),await this.dark(.4),await this.need(),await this.visible(),this.den.enter(e),await this.light(.7)}async crossingScene(e,t=`start`){return this.onDebug=null,this.input.fake=!1,X.den=X.done=!0,X.m=e-1,X.run=null,await this.trip(this.den.tale(),t===`start`?0:t===`pup`?1:t===`bridge`?2:t===`spring`&&e===19?3:4),t===`final`&&this.mission instanceof l2&&this.guide?.press(!1),this.mission?.title}async ravenScene(e){return this.onDebug=null,this.input.fake=!1,X.den=X.done=!0,X.m=16,X.run=null,await this.trip(this.den.tale(),e===`start`?0:e===`bear`?7:16),e===`final`&&this.mission instanceof ix&&this.mission.finale(),this.mission?.title}async roundupScene(e,t){return this.onDebug=null,this.input.fake=!1,X.den=X.done=!0,X.m=e-1,X.run=null,await this.trip(this.den.tale(),t===`gust`?4:0),t===`final`&&this.mission instanceof e2&&(this.guide?.skipIntro(),this.mission.finale()),this.mission?.title}async slopeScene(e,t){this.onDebug=null,this.input.fake=!1,X.den=X.done=!0,X.m=e-1,X.run=null;let n=this.den.tale(),r=gv(e===14,n.seed),i=t===`rescue`?Math.max(0,r.findIndex(e=>e.kind===`cub`)):t===`start`?0:r.length-1;return await this.trip(n,i),t===`howl`&&this.mission instanceof ay&&this.mission.finale(),this.mission?.title}async trip(e,t=0,n=mt()){var r;let i=X.run;if(this.hud.closePanel(),await this.dark(.35),await this.need(t>=l7?[`pup`]:(r={hare:[`hare`],elk:[`deer`,`stag`],patrol:[],musk:[`musk`],gorge:[],cub:[`pup`],floe:[`pup`,`deer`,`stag`],sow:[`pup`,`bear`],stand:[`pup`],ski:[`pup`],rush:[`pup`],herding:[`musk`],pass:[`musk`],raven:[`pup`,`bear`,`deer`],ford:[`pup`],haven:[`pup`,`bear`]}[e.type],!e.story&&[`hare`,`patrol`,`musk`,`gorge`].includes(e.type)&&r.push(`deer`),r)),await this.visible(),X.run!==i||t>=l7&&i?.T!==e)return void this.light(.7);if(t>=l7&&lo(e)&&X.run?.T===e&&(X.run.party=this.crew().slice(0,1)),t>=l7||e.type===`floe`&&t>=(e.hard?3:2)){this.den.enter(),this.den.results(e,n),this.light(.7);return}if(this.switching=!0,this.input.enabled=!1,this.clear(),this.warmth=this.sta=this.hp=1,this.food=Math.max(.6,X.food),this.state=`play`,this.stage.trail.clear(),v(),ha.deep=e.mods.includes(`deep`)?.26:0,X.run?.T!==e&&(X.run={T:e,cp:t,stat:{...n},prep:X.prep,party:X.party.slice()}),lo(e)){let n=X.run,r=this.crew().slice(0,1),i=t>0&&e.story===11&&!n.pups&&n.party.length>1?cl(3).map(e=>e.id):n.pups;n.party=r,n.pups=cl(3,r,i).map(e=>e.id)}let a=this.mission=((e,t)=>t.type===`ford`||t.type===`haven`?new l2(e,t):t.type===`raven`?new ix(e,t):t.type===`herding`||t.type===`pass`?new e2(e,t):t.type===`ski`||t.type===`rush`?new ay(e,t):_i(t)?new o5(e,t):lo(t)?new s5(e,t):t.type===`cub`?new c5(e,t):t.type===`floe`?new l5(e,t):t.type===`sow`?new u5(e,t):t.type===`stand`?new f5(e,t):t.type===`hare`?new h5(e,t):t.type===`elk`?new p0(e,t):t.type===`musk`?new g5(e,t):t.type===`gorge`?new _5(e,t):new e7(e,t))(this,e);this.lead=!0,a.stat={...n},a.start(t),a instanceof ay||a instanceof e2||a instanceof ix||a instanceof l2||t||e.story||ia[e.type]||a.bury(),this.camYaw=this.player.yaw,this.camPitch=.11,this.camPos.set(0,0,0),this.learned(),this.hud.show(!0),this.stage.trail.update(this.stage.r,this.player.pos.x,this.player.pos.z,0),await this.ready(),await this.visible();let o=this.light(.7);(a.step===`chorus`||a instanceof ay||a instanceof e2||a instanceof ix||a instanceof l2)&&await o,this.startPlaying()}async ready(){if(!this.noRender){if(await M(8),await this.cook(),await this.visible(),this.last=0,this.raw){this.raw=!1,this.camera(1/60),this.clearView(1/60),this.stage.prep();for(let e of this.all())e.render(1/60);await M(0),this.ui(),await M(0),await this.stage.thaw(this.player.pos)}await this.visible(),this.draw(1/60)}}raw=!0;switching=!1;visible(){if(this.hidden)return new Promise(e=>this.hud.later(e,0))}async gap(e){e&&!this.noRender&&await new Promise(e=>{requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,90)}),await this.visible()}startPlaying(){this.switching=!1,this.input.enabled=!0,this.covered||this.afterStart(),this.hud.root.classList.contains(`simple`)&&this.mission&&(this.guide=new f2(this),this.cineFn?this.cineSkip=Math.max(1,this.cineDur/2.8):this.lead=!1),this.input.reset(),this.input.forget(),this.last=0,this.guide&&this.mission?.step===`move`&&(this.camYaw=this.guide.angle,this.camDist=3.55,this.fov=51,this.camPos.set(0,0,0),this.camera(0),this.stage.cam.updateMatrixWorld(),this.ui()),this.save()}redo=!1;retry(){this.tripProgress();let e=this.mission;this.cineEnd=null,this.redo=!0,e?.T?this.trip(e.T,X.run?.cp||0,X.run?{...mt(),...X.run.stat}:mt()):this.begin(Math.min(X.m,3),X.cp)}track(e){let t=this.mission;t?.T&&X.run&&(X.run.cp=e,X.run.stat={...t.stat},this.save())}clinch(){this.mission?.T&&this.track(l7)}crew(e=1){let t=this.mission?.T,n=(X.run?.party||X.party).filter(e=>(al(e)?.stage||0)>0);for(let t of dl())n.length<e&&!n.includes(t.id)&&n.push(t.id);return n.slice(0,t?.mods.includes(`duo`)?Math.max(1,e):3)}async finish(){let e=this.mission;this.state=`end`,this.hud.show(!1),this.input.reset(),this.den.results(e.T,e.stat)}get keen(){return ol(`keen`,X.run?.party)||X.run?.prep===`nose`}get pals(){return this.mates.filter(e=>e.here&&!e.gone)}note(e){let t=X.book[e];t?t.img||this.snap||this.tried.has(e)||this.state!==`play`||this.cineFn||(this.tried.add(e),this.snap={id:e,t:.5}):rl.find(t=>t.id===e)&&(X.book[e]={d:ts()},this.hud.toast(`@book`),this.snap||={id:e,t:.5})}photo(e){e===`@last`&&(this.lastShot=this.env.t);let t=this.mission,n=X.book,r=e===`@last`?336:168;return this.shots.take(r,r*4/7,1.75,r=>r.toBlob(r=>{if(!r)return;let i=new FileReader;i.onload=()=>{t===this.mission&&n===X.book&&(e===`@last`?(X.last=i.result,dc()):X.book[e]&&(X.book[e].img=i.result,dc()))},i.readAsDataURL(r)},`image/jpeg`,.72))}witness(){let e=this.player.pos,t=this.stage.sky,n=sa(e.x,e.z);n&&eu(n)&&this.note(`r-`+n),t.cur.storm>.6&&this.note(`storm`),t.name===`fog`&&this.note(`fog`),this.mission?.T?.mods.includes(`moon`)&&this.note(`moon`),W.uAurora.value>.5&&t.cur.storm<.2&&this.note(`aurora`),this.rivals.some(t=>!t.gone&&F(t.pos,e)<40)&&this.note(`rival`),this.bear&&!this.bear.away&&this.note(`bear`)}impact(e,t=1,n=!1){this.stopT=n?.1:.06,this.shake=Math.max(this.shake,.3+t*.25),this.kick(n?-7:-4),this.sound.play(`thump`,Math.min(1,.6+t*.3),n?.92:1);let r=`y`in e?e.y:U(e.x,e.z);this.stage.puffs.burst(this.tp.set(e.x,r+.4,e.z),Math.round(12+t*14),2.4+t,.7+t*.35,.7),this.buzz(n?34:18),n&&(this.sta=Math.min(1,this.sta+.16),this.hud.cue(`pounce`,!0),this.note(`nice`))}kick(e){this.punch+=e}buzz(e){if(X.buzz&&!this.noRender&&navigator.userActivation?.hasBeenActive!==!1)try{navigator.vibrate?.(e)}catch{}}free(e){this.warned.delete(e)}stranger(e){let t=new gc(this.env,e);return t.here=!1,t.slot=this.mates.length,this.mates.push(t),t}wonChapter(){this.checkpoint(l7)}reward(e){this.choose([`狼群重聚`,`第一次狩獵`,`到家了`][e]+(this.guide?` → `+[`落後的那一隻`,`冰河`,`白色之夜`][e]:``),()=>{this.state=`choose`,e===2&&(X.den=!0),this.checkpoint(0,e+1),this.begin(e+1,0)})}async begin(e,t,n=!1){t===l7&&e<3?(this.hud.closePanel(),this.raw&&(this.title(),await this.ready()),await this.visible(),this.reward(e)):(this.hud.closePanel(),n||await this.dark(.35),e>0&&await this.need(e===1?[`deer`,`stag`]:e===2?[`pup`]:[`bear`,`deer`,`pup`]),await this.gap(n),this.switching=!0,this.input.enabled=!1,this.timed(`start-clear`,()=>this.clear()),await this.gap(n),e===3&&X.done&&X.m===4||(X.m=e,X.cp=t),this.warmth=1,this.sta=1,this.hp=1,this.food=Math.max(.5,X.food),this.state=`play`,n||(this.stage.trail.clear(),v()),this.mission=new m0[Math.min(e,m0.length-1)](this),this.lead=!0,this.timed(`start-scene`,()=>this.mission.start(t)),this.camYaw=this.player.yaw,this.camPitch=.11,this.camPos.set(0,0,0),await this.gap(n),this.timed(`start-controls`,()=>{this.learned(),this.hud.show(!0)}),await this.gap(n),this.timed(`start-trail`,()=>this.stage.trail.update(this.stage.r,this.player.pos.x,this.player.pos.z,0)),(!n||this.raw)&&await this.ready(),await this.visible(),this.light(n?.1:.7),this.startPlaying())}measured=new Set;timed(e,t){if(this.measured.has(e))return t();this.measured.add(e);let n=performance.now();t(),performance.measure?.(`wolf:`+e,{start:n})}checkpoint(e,t=X.m){X.done&&X.m===4&&t===4&&e||(X.m=t,X.cp=e,X.food=this.food,this.save())}tripProgress(){let e=this.mission;(e instanceof ay||e instanceof e2||e instanceof ix||e instanceof l2||e instanceof e7)&&e.progress(),e?.T&&X.run?.T===e.T&&X.run.cp!==l7&&(e.T.type===`gorge`&&!X.run.cp&&(X.run.climbing=e.step===`climb`),X.run.stat={...e.stat}),e instanceof o5&&e.step===`chorus`&&X.run&&X.run.T===e.T&&(e.progress(),X.run.stat={...e.stat})}save(){this.tripProgress(),X.food=this.food,dc(),(this.state===`play`||this.state===`den`)&&!this.snap&&!this.noRender&&this.env.t-this.lastShot>20&&(this.snap={id:`@last`,t:this.cineFn?9:2})}lastShot=-99;join(e){let t=this.opening.get(e);return t?(this.opening.delete(e),t.a.visible=!0,t.scent(`mate`)):t=new gc(this.env,_l[e]||hl(al(e))),t.slot=this.mates.length,this.mates.push(t),t}team(e,t,n,r){this.player.place(t,n,r),e.forEach((e,i)=>{let a=this.join(e),o=r+(i%2?1:-1)*(1.15-(i>>1)*.55),s=2.5+i*.5;a.place(t+Math.sin(o)*s,n+Math.cos(o)*s,r)})}after(e,t){this.timers.push({t:e,f:t})}say(e,t=4.6){this.hud.say(e,t),this.sound.hasVoice&&!this.noRender&&this.sound.speak(e)}use(e){X.used[e]=(X.used[e]||0)+1,X.hands[e]===3&&this.learned()}learned(){this.hud.known(Object.keys(X.hands).filter(e=>X.hands[e]>=3))}once(e,t){this.warned.has(e)||(this.warned.add(e),t())}has(e){return X.traits.includes(e)}cine(e,t,n){this.cineFn=t,this.cineT=0,this.cineDur=e,this.cineEnd=n||null,this.cineSkip=0,this.hud.cine(!0),this.input.calm(),this.player.wantSpeed=0,this.stalk=!1}get inCine(){return!!this.cineFn||this.mission instanceof l2&&this.mission.cinematic||this.mission instanceof ix&&(this.mission.step===`sky`||this.mission.step===`over`)}tease(){this.after(.5,()=>{this.cineFn&&this.hud.tease(!0)})}pause(){this.state===`play`&&(this.state=`pause`,this.mission instanceof e2&&this.mission.cancel(),this.input.reset(),this.save(),this.pausePanel())}pausePanel(){let e=(e,t,n,r=!1)=>`<button class="btn rb ${e===`assist`?`pref`:``} ${r?`on`:``}" data-k="${e}" aria-label="${t}">${n}</button>`;this.hud.panel(`<div class="po">
      ${e(`out`,`回首頁`,Z.back)}${e(`re`,`重來`,Z.retry)}${e(`how`,`操作`,Z.help)}${this.portal()}
      ${X.den?e(`den`,`巢穴`,Z.head):``}${e(`map`,`地圖`,Z.map)}${e(`set`,`設定`,Z.gear)}
      ${e(`swap`,`左右手互換`,`<span>⇄</span>`,!!X.swapped)}${e(`assist`,`幫忙`,`<span>幫忙</span>`,X.assist!==!1)}
      </div><button class="pg" data-k="go" aria-label="繼續"><i class="btn main rb xl">${Z.play}</i></button>`,`dim ps`).querySelectorAll(`[data-k]`).forEach(t=>t.addEventListener(`click`,()=>{if(!(this.hidden||this.state!==`pause`)){switch(t.dataset.k){case`go`:return this.resume();case`map`:return this.state=`play`,this.openMap();case`how`:this.resume(),this.hud.rehand(),this.guide&&(this.guide.idle=3);return;case`set`:return this.settings(()=>this.pausePanel());case`swap`:X.swapped=!X.swapped,this.guide?.layout();break;case`assist`:X.assist=X.assist===!1,this.guide&&(this.guide.auto=!1);break;default:{let n=t.dataset.k,r=this.hud.panel(`${t.innerHTML}<div class="row">${e(`no`,`否`,Z.close)}${e(`yes`,`是`,`✓`,!0)}</div>`,`dim confirm`);r.querySelector(`[data-k=no]`).addEventListener(`click`,()=>this.pausePanel()),r.querySelector(`[data-k=yes]`).addEventListener(`click`,()=>{this.hidden||this.state!==`pause`||(this.hud.closePanel(),n===`portal`?this.portalHome():n===`re`?this.retry():n===`den`?(this.save(),this.enterDen()):this.toTitle())});return}}dc(),this.pausePanel()}}))}mapPins=[];homePin=ul();putPin(e,t,n,r,i){let a=this.mapPins[e]||={k:t,x:0,z:0};a.k=t,a.x=n.x,a.z=n.z,a.c=r,a.yaw=i}pins(){let e=0;X.den&&this.putPin(e++,`den`,this.homePin);for(let t of this.mates)t.here&&this.putPin(e++,`mate`,t.pos,t.p.color);for(let t of this.pups)t.saved||this.putPin(e++,`mate`,t.pos,`#d9b98a`);for(let t of this.rivals)t.gone||this.putPin(e++,`foe`,t.pos);let t=this.guide?.goal||this.goal;return t&&this.putPin(e++,`goal`,t),this.putPin(e++,`me`,this.player.pos,void 0,this.player.yaw),this.mapPins.length=e,this.mapPins}openMap(){if(this.state!==`play`)return;this.state=`pause`,this.mission instanceof e2&&this.mission.cancel();let e=this.hud.panel(`<div class="atlas"><button class="x" data-k="go" aria-label="回到雪地"></button></div>`,`dim`),t=sa(this.player.pos.x,this.player.pos.z);e.firstElementChild.prepend(this.mission instanceof ay||this.mission instanceof e2?this.mission.atlas():nl(this.stage.forest,null,e=>e===t||eu(e),2.4,this.pins())),e.querySelector(`.x`).innerHTML=Z.close;let n=!1,r=()=>{n=!0},i=()=>{n&&o()},a=e=>{[`m`,`p`,`escape`].includes(e.key.toLowerCase())&&o()},o=()=>{u.abort(),this.shutMap=null,clearInterval(l),this.state===`pause`&&this.resume()},s=0,c=0,l=setInterval(()=>{c>0||this.hidden?s=0:++s>20&&o()},250),u=new AbortController,d={signal:u.signal};e.addEventListener(`pointerdown`,()=>{c++,s=0},d);for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,()=>c=Math.max(0,c-1),d);e.addEventListener(`pointerdown`,r,d),e.addEventListener(`click`,i,d),addEventListener(`keydown`,a,d),this.shutMap=o}resume(){this.hud.closePanel(),this.state=`play`,this.input.reset(),this.input.back(),this.last=0,this.sound.start()}bar(e,t,n,r,i=0,a=1,o=.05){return`<label class="set">${Z[e]}<input type="range" aria-label="${n}" min="${i}" max="${a}" step="${o}" value="${r}" data-r="${t}"></label>`}vols(){return this.bar(`music`,`music`,`配樂`,X.music)+this.bar(`sound`,`fx`,`音效`,X.fx)+(this.sound.hasVoice?this.bar(`talk`,`voice`,`語音`,X.voice):``)}volBind(e){e.querySelectorAll(`[data-r]`).forEach(e=>e.addEventListener(`input`,()=>{X[e.dataset.r]=+e.value,this.sound.vol={music:X.music,fx:X.fx,voice:X.voice},this.sound.setVol(),this.input.sens=X.sens})),e.querySelectorAll(`[data-r]`).forEach(e=>e.addEventListener(`change`,()=>dc()))}settings(e,t=!1){let n=this.hud.panel(this.vols()+`<div class="set">${Z.gem}<div class="seg">${[[`auto`,`自動`],[`low`,`低`],[`mid`,`中`],[`high`,`高`]].map(([e,t])=>`<button data-t="${e}" class="${X.tier===e?`on`:``}">${t}</button>`).join(``)}</div></div><div class="set">${Z.buzz}<div class="seg"><button data-b="1" class="${X.buzz?`on`:``}">開</button><button data-b="" class="${X.buzz?``:`on`}">關</button></div></div><div class="row"><button class="btn rb eco ${X.eco?`on`:``}" data-k="eco" aria-label="省電">${Z.eco}</button><button class="btn main rb" data-k="ok" aria-label="完成">${Z.play}</button>${t?`<button class="btn small" data-k="new">從頭開始</button>`:``}</div>`,`dim sets`);this.volBind(n),n.querySelectorAll(`[data-b]`).forEach(e=>e.addEventListener(`click`,()=>{X.buzz=!!e.dataset.b,this.buzz(25),n.querySelectorAll(`[data-b]`).forEach(t=>t.classList.toggle(`on`,t===e))})),n.querySelectorAll(`[data-t]`).forEach(e=>e.addEventListener(`click`,()=>{X.tier=e.dataset.t,X.autoTier=null,this.pace.reset(),this.setTier(X.tier===`auto`?matchMedia(`(pointer: coarse)`).matches?`mid`:`high`:X.tier),n.querySelectorAll(`[data-t]`).forEach(t=>t.classList.toggle(`on`,t===e)),dc()})),n.querySelector(`[data-k=eco]`).addEventListener(`click`,e=>{X.eco=this.pace.eco=!X.eco,this.pace.reset(),this.fit(),e.currentTarget.classList.toggle(`on`,X.eco),dc()}),n.querySelector(`[data-k=ok]`).addEventListener(`click`,()=>{dc(),e()}),n.querySelector(`[data-k=new]`)?.addEventListener(`click`,()=>{dc(),this.confirmNew()})}setTier(e){this.pace.floor=X.tier!==`auto`||e===`low`,this.pace.eco=X.eco,this.stage.prScale=this.pace.scale,this.stage.setTier(e)}choose(e,t){let n=Object.keys(s7).filter(e=>!this.has(e));if(!n.length)return t();this.state=`choose`,this.input.reset(),this.hud.objective(``),this.hud.panel(`<div class="cards" aria-label="${e}">${n.map(e=>`<button class="card" data-t="${e}">${s7[e].icon}<b>${s7[e].text}</b></button>`).join(``)}</div>`,`traits`).querySelectorAll(`[data-t]`).forEach(e=>e.addEventListener(`click`,()=>{X.traits.push(e.dataset.t),this.sound.play(`chime`,.7),this.hud.closePanel(),this.state=`play`,t(),this.save()}))}fail(e){if(this.guide?.easy&&this.state===`play`){this.hp=Math.max(this.hp,.6),this.warmth=Math.max(.55,this.warmth);for(let e of this.pups)e.cold=Math.min(.35,e.cold),e.inWater>0&&(e.inWater=Math.max(e.inWater,12));this.hud.rehand()}else this.state===`play`&&X.run?.cp!==l7&&(this.coach.wait(15),this.state=`fail`,this.sound.play(`howl2`,.35,.85),this.sound.mood(``),this.player.rig.want.lie=1,this.input.reset(),this.failed(e))}failed(e){let t=this.hud.panel(`<h2>${e}</h2><div class="row"><button class="btn main rb xl" aria-label="重來">${Z.retry}</button><button class="btn rb how" aria-label="操作">${Z.help}</button></div>`,`dim`);t.querySelector(`.main`).addEventListener(`click`,()=>this.retry()),t.querySelector(`.how`).addEventListener(`click`,()=>this.hud.reel(this.moves(),()=>{this.state===`fail`&&this.failed(e)}))}moves(){return this.mission instanceof e2?[`post`]:this.mission instanceof ay?this.mission.moves():this.mission instanceof o5&&this.mission.step===`chorus`?this.mission.action===`pounce`?[`pounce`,`howl`]:[`howl`,`pounce`]:[...new Set([this.hud.asks||this.coach.last,...m2(this.hud.allowed,!!this.bear||!!this.mission?.shove)])].filter(e=>e)}pool=[];all(){return this.gather(this.pool)}gather(e=this.cast){let t=0;e[t++]=this.player;let n=this.put;return t=n(e,t,this.mates),t=n(e,t,this.pups),t=n(e,t,this.rivals),t=n(e,t,this.extra),this.herd&&(t=n(e,t,this.herd.members)),this.bear&&(e[t++]=this.bear),e.length=t,e}put(e,t,n){for(let r=0;r<n.length;r++)e[t++]=n[r];return t}work=0;cast=[];spareTimers=[];tickTimers(e){let t=this.timers;if(t.length){this.timers=this.spareTimers;for(let n of t)n.t-=e,n.t<=0?n.f():this.timers.push(n);t.length=0,this.spareTimers=t}}frame(e){if(this.hidden||this.switching||this.tall.matches)return;let t=this.pace;this.last||=(t.rest(),1),t.calm=this.state===`pause`||this.state===`title`||this.state===`end`||this.state===`choose`;let n=t.tick(e);if(n<0)return;if(this.state!==`pause`)this.held=2;else if(this.held--<=0)return;let r=performance.now();if(this.state===`play`||this.state===`den`){let e=t.watch(n,this.work);e&&this.adapt(e===`down`)}let i=Math.min(n,.1);i>.05?(this.step(i/2),this.step(i/2)):this.step(i),this.noRender||this.draw(i),this.work=performance.now()-r}held=0;tall=matchMedia(`(orientation:portrait) and (max-width:900px)`);step(e){if(this.switching||this.hidden||this.state===`play`&&this.guide?.freeze(e)||this.state!==`play`&&this.state!==`title`&&this.state!==`choose`&&this.state!==`fail`&&this.state!==`end`&&this.state!==`den`)return;this.stopT>0&&(this.stopT-=e);let t=e*(this.guide?.slow?.48:1)*this.ts*(this.stopT>0?.07:1);if(this.env.dt=t,this.env.t+=t,this.input.poll(),this.onDebug?.(t),this.state===`play`){if(this.input.take(`pause`)){this.pause();return}let n=this.guide?.opening;if(this.guide?.before(e),n&&!this.cineFn){this.guide?.update(0);return}if(X.time+=t,this.tickTimers(t),this.input.take(`map`)&&!this.cineFn){this.openMap();return}(this.seeT-=t)<0&&(this.seeT=1,!this.cineFn&&this.mission&&!(this.mission instanceof ay||this.mission instanceof e2)&&!(this.mission instanceof ix||this.mission instanceof l2)&&this.mission.t>4&&this.witness())}if(this.weather(t),this.mission instanceof l2){if(this.state===`play`){let n=this.mission;n.cinematic||this.control(t),n.update(t),this.coach.tick(t);for(let e of this.gather())e.carried||e.update(t);this.carrying&&this.hold(this.carrying),n.settle(t),this.guide?.update(e)}}else if(this.mission instanceof ix){if(this.state===`play`){this.mission.step===`followBird`&&this.control(t),this.mission.update(t),this.coach.tick(t);for(let e of this.gather())e.update(t);this.mission.snowCover(),this.guide?.update(e)}}else if((this.mission instanceof ay||this.mission instanceof e2)&&this.state!==`title`)this.state===`play`&&(this.mission.update(t),this.guide?.update(e),this.carrying&&this.hold(this.carrying));else{if(this.state===`play`){this.control(t),this.survive(t),this.mission?.update(t),this.wild.update(t);{let e=this.state===`play`&&!this.inCine?this.pups.find(d7):null;e?this.hud.lock||=[`carry`,``]:this.hud.lock=null,e&&(this.goal=e.pos,this.hud.objective(``),this.hud.hand(F(e.pos,this.player.pos)<3.6?`pounce`:`soft`))}this.guide?this.coach.tick(t):this.stuck(t)}else this.player.wantSpeed=0,this.state===`title`?this.idle(t):this.state===`den`&&this.den.tick(t);this.think(t);for(let e of this.gather())e.update(t)&&e===this.player&&this.mission?.onLand();this.ice(t),this.carrying&&this.hold(this.carrying),this.state===`play`&&this.guide?.update(e)}}idle(e){let t=this.mates[this.mates.length-1];if(t&&t.look(this.stage.cam.position),this.idleT-=e,this.idleT<0){this.idleT=N(15,22),this.player.howl(4.2),this.sound.howl(this.player,.55);let e=this.mates[this.mates.length>1?0:9];e&&this.hud.later(()=>{this.state===`title`&&(e.howl(3),this.sound.howl(e,.35))},1700)}}lull=0;still=!1;mixIn=0;weather(e){let t=this.gust,n=this.stage.sky.cur,r=W.uWind.value,i=this.env.t;this.windNow.x=m(this.windNow.x,this.wind.x,.7,e),this.windNow.z=m(this.windNow.z,this.wind.z,.7,e);let a=1+Math.sin(i*.37)*.18+Math.sin(i*.91+1)*.12+t*4.2;r.set(this.windNow.x*a,0,this.windNow.z*a),this.stage.snow.amount.value=m(this.stage.snow.amount.value,V(this.snowAmt*(1-this.lull*.45)+t*.7*(1-W.uThaw.value.x),0,1),.8,e),W.uShake.value.z=Math.max(0,W.uShake.value.z-e*.8);let o=this.still||this.bear&&!this.bear.away?1:0;if(this.lull=m(this.lull,o,1.6,e),W.uFog.value.x=n.fog*(1-this.lull*.58)+t*.02+this.white,W.uFog.value.z=Math.max(n.storm,t*.8),(this.mixIn-=e)>0)return;this.mixIn=.1;let s=Math.max(n.storm,t);this.sound.loop(`blizzard`,s*.75,.8),this.sound.loop(`wind`,.28+Math.min(.4,a*.1),1.5),this.sound.loop(`forest`,n.storm?0:.35,2);let c=dr(this.player.pos.x,this.player.pos.z),l=W.uThaw.value.x;this.sound.loop(`river`,V(1-c/(28+l*22),0,1)*(.5+l*.5)*(1-s),1),this.sound.loop(`birds`,l>.3&&!n.moon&&s<.2?.34*l:0,2.5)}control(e){if(this.mission?.step===`chorus`){this.input.lookX=this.input.lookY=0;return}let t=this.input,n=this.player,r=n.rig,i=!this.cineFn;this.howlCd-=e;let a=i?t.mag:0;this.camYaw=G(this.camYaw-t.lookX*.0042*t.sens),this.camPitch=V(this.camPitch+t.lookY*.0034*t.sens,-.18,.95),Math.abs(t.lookX)+Math.abs(t.lookY)>.5?(this.lookIdle=0,i&&n.stun<=0&&!n.airborne&&(this.looked+=Math.abs(t.lookX)+Math.abs(t.lookY))):this.lookIdle+=e,t.lookX=t.lookY=0,t.take(`stalk`)&&i&&(this.coach.tap(`stalk`),this.stalk=!this.stalk),a>1.18&&!this.guide&&(this.stalk=!1),this.sniffT=i&&t.scent?1.7:i?this.sniffT-e:0;let o=this.sniffT>0,s=this.scentT;this.hud.sniff(o&&this.scentT<1.1),this.scentT=o?this.scentT+e:0,o&&!s&&this.sound.play(`sniff`,.5),W.uScent.value=m(W.uScent.value,+!!o,o?5:3,e),this.stage.scent.range=(this.has(`nose`)?140:95)+_c(`east`)*35+(this.keen&&this.mission?.T?25:0)+(this.stage.sky.name===`fog`?30:0);let c=((this.has(`legs`)?11.9:11.1)+_c(`gorge`)*.6+this.adrenaline*.7)*(this.food<.08?.8:1),l=a<=0?0:a<.5?.5+a*1.9:a<=1.18?da(1.45,6.6,V((a-.5)/.42,0,1)):c,u=a>1.18&&this.sta>.03&&!this.tired;a>1.18&&!u&&(l=5.2),this.stalk&&(l=Math.min(l,1.75)),o&&t.scent&&(l=Math.min(l,4.4)),this.carrying&&(l=Math.min(l,3.4)),this.mission?.approach&&(l=Math.min(l,1.45)),this.huddle&&a>.2&&(this.stalk=!1),(n.stun>0||this.sunk>0)&&(l=0),n.howlT>0&&(l=0);let d=this.mission?.pace??4.6;if(this.helpT>0&&i&&a<.05&&this.mission?.T&&(lo(this.mission.T)||this.mission.T.type===`hare`&&this.mission.step===`chase`)&&(this.stalk=!1),this.peekT>0&&i){this.peekT-=e;let t=this.toward();t!==null&&(this.camYaw=G(this.camYaw+G(t-this.camYaw)*(1-Math.exp(-e*1.8))))}if(this.helpT>0&&a<.05&&i&&!this.mission?.halt&&(!this.stalk||d<2)&&!o&&n.howlT<=0&&n.stun<=0&&this.sunk<=0){let t=this.toward();t!==null&&(n.wantYaw=t,l=this.carrying?Math.min(d,3.4):d,this.moved+=n.speed*e,this.lookIdle=9,this.camYaw=G(this.camYaw+G(t-this.camYaw)*(1-Math.exp(-e*1.2))))}a>.05&&(n.wantYaw=this.camYaw-Math.atan2(t.mx,t.my),this.moved+=n.speed*e),i&&(n.wantSpeed=this.guide?.move(l)??l);let f=!1;if(u&&n.speed>7){for(let e of this.mates)if(e.here&&e.speed>6&&F(e.pos,n.pos)<3.1){f=!0;break}}this.side=m(this.side,+!!f,3,e),this.side>.8?(this.sideT+=e,this.sideT>1.6&&this.note(`side`)):this.sideT=0;let p=this.mission?.T?X.run?.prep:``,h=(this.has(`legs`)?.6:1)*(1-_c(`tundra`)*.2)*(1-this.side*.35)*(1-this.adrenaline*.62)*(p===`full`?.8:1);this.sta=V(this.sta+e*(u&&n.speed>6?-.078*h*(1+(1-n.slow)*1.4):(n.speed>4?.045:.13)*(1+_c(`pine`)*.35)),0,.45+.55*V(this.food*3,0,1)),this.sta<=.03&&(this.tired=!0),this.sta>.28&&(this.tired=!1),n.sta=this.sta,i&&(r.want.crouch=m(r.want.crouch,this.stalk&&!this.huddle?1:0,9,e),r.headLow=m(r.headLow,o?1:this.stalk?.5:0,5,e),r.want.feed=m(r.want.feed,o&&n.speed<.6?.55:0,5,e)),this.hud.stalkOn(this.stalk),t.take(`howl`)&&i&&(this.coach.tap(`howl`),this.mission?.takeHowl()||this.howl());let g=t.takeOrder();if(g&&i&&(this.coach.tap(g),this.command(g)),t.take(`pounce`)&&i){let e=this.mission;this.coach.tap(`pounce`),e?.act()?e.onAct():e?.canDig()?e.dig():this.pounce()}let _=this.crumbs[this.crumbs.length-1];(!_||F(_,n.pos)>.7)&&(this.crumbs.push({x:n.pos.x,z:n.pos.z}),this.crumbs.length>60&&this.crumbs.shift())}tired=!1;howl(){if(this.howlCd>0||this.player.howlT>0||this.player.airborne)return;this.coach.did(`howl`),this.howlCd=5.5,this.howled++,this.mission&&this.mission.stat.howl++,this.stalk=!1,this.player.howl(3.3),this.sound.howl(this.player,.95);let e=this.mates.filter(e=>e.here&&F(e.pos,this.player.pos)<90);e.forEach((e,t)=>this.after(.9+t*.55+N(.3),()=>{e.howl(2.4),this.sound.howl(e,.7),!this.bear&&!this.mission?.prey().length&&e.command(`follow`)})),this.mission?.onHowl(e.filter(e=>F(e.pos,this.player.pos)<26).length),this.herd&&this.herd.state===`calm`&&this.herd.active&&F(this.herd.center,this.player.pos)<110&&(this.herd.alert=Math.min(1,this.herd.alert+.75),this.herd.source={x:this.player.pos.x,z:this.player.pos.z})}command(e,t=!1){this.mates.length&&(!t&&this.mission?.wantsOrder(e)&&(this.coach.did(e),this.use(e)),this.lastOrder=e,this.orders++,this.mates.forEach(t=>t.command(e)),this.sound.play(`bark`,.55,N(.95,1.05)),this.player.rig.jaw=.8,this.hud.label(9,H.w/2,H.h*.74,`@`+e,`go`),this.after(.9,()=>this.hud.label(9,0,0,``)),this.mission?.onOrder(e,t))}sweet(e){let t=this.player.pos;return F(e.pos,t)<5.4&&this.facing(e.pos,1.15)&&Math.abs(G(Math.atan2(t.x-e.pos.x,t.z-e.pos.z)-e.yaw))>(e.kind===`bear`?1.15:.85)}ripe(){let e=this.mission?.pounceHint();if(e!=null)return e;let t=this.player.pos,n=this.bear,r=this.target;return!!this.mission?.prey().some(e=>F(e.pos,t)<4.5)||!!(r&&r.alive&&r.known&&this.sweet(r))||!!(n&&!n.away&&this.sweet(n))||this.wild.prey().some(e=>F(e.pos,t)<4.5)}facing(e,t){let n=Math.atan2(e.x-this.player.pos.x,e.z-this.player.pos.z);return Math.abs(G(n-this.player.yaw))<t}pounce(){let e=this.player;if(e.airborne||e.stun>0||this.sunk>0)return;if(this.carrying)return this.drop();let t=this.pups.find(t=>t.inWater>0&&F(t.pos,e.pos)<3.6)||(this.actKind===`carry`?this.pups.find(t=>!t.carried&&!t.saved&&F(t.pos,e.pos)<1.9):null);if(t)return this.grab(t);if(this.sta<.08)return;this.pounced++,this.stalk=!1,this.sta=Math.max(0,this.sta-.13),this.sound.play(`whoosh`,.45,N(.95,1.1));let n=this.input.mag>.1||this.stall<4?null:this.toward(),r=this.input.mag>.1?e.wantYaw:n??e.yaw,i=V(3+e.speed*.24,3.4,5.6),a=this.bear,o=[...this.herd?.members.filter(e=>e.alive)||[],...a&&!a.away?[a]:[],...this.rivals.filter(e=>!e.leave),...this.mission?.prey()||[],...this.wild.prey()],s=null,c=(this.guide?.easy&&this.mission?.step===`thief`?6.7:5.4)+e.speed*.22;for(let t of o){let n=F(t.pos,e.pos);n<c&&(this.guide?.easy||this.facing(t.pos,1.15))&&(c=n,s=t)}if(this.guide?.easy&&this.target?.known&&this.target.alive&&F(this.target.pos,e.pos)<5.5&&(s=this.target),s){let t=Math.abs(G(Math.atan2(e.pos.x-s.pos.x,e.pos.z-s.pos.z)-s.yaw)),n=s.kind===`hare`?!!s.open:e.speed>5.5&&c>2.6&&c<5.2&&t>1.7,a=s.pos.x+Math.sin(s.yaw)*s.speed*.35,o=s.pos.z+Math.cos(s.yaw)*s.speed*.35;r=Math.atan2(a-e.pos.x,o-e.pos.z),i=V(_(a-e.pos.x,o-e.pos.z)-.7,1.2,5.4),this.after(.4,()=>this.land(s,n))}else this.after(.56,()=>this.vole());e.leap(r,i)}land(e,t=!1){let n=this.player,r=e.kind===`bear`||e.kind===`musk`?3:2.3,i=!!this.mission?.prey().includes(e);if(!e.alive||F(e.pos,n.pos)>r+(this.guide?.easy?2.7:.6)&&e.kind!==`hare`)return;let a=Math.max(this.guide?.easy?1.2:0,Math.abs(G(Math.atan2(n.pos.x-e.pos.x,n.pos.z-e.pos.z)-e.yaw))),o=()=>this.coach.did(`pounce`);if(i){this.mission.struck(e,a,t);return}if(this.wild.struck(e,t))return;let s=e.kind===`deer`||e.kind===`stag`?e.weak&&a>=.85:a>1.15;this.impact(e.pos,e.kind===`bear`?1.2:.8,t&&s),t&&s&&this.mission&&this.mission.stat.nice++,e.kind===`bear`?a>1.15?(o(),e.nip(n,.062),n.shoveX=Math.sin(n.yaw+2.6)*5,n.shoveZ=Math.cos(n.yaw+2.6)*5,this.mission?.onHit(e,!0)):this.hit(.22,`round`):e instanceof gl?(o(),e.stun=.7,e.shoveX=Math.sin(n.yaw)*6,e.shoveZ=Math.cos(n.yaw)*6,this.sound.at(`yelp`,e.pos,.6),this.mission?.onHit(e,!0)):a<.85?this.onKick(n,e):e.weak?(o(),e.hits++,e.sta=Math.max(0,e.sta-.3),this.sound.at(`snort`,e.pos,.8,.9),this.mission?.onHit(e,!0)):(n.stun=.8,n.shoveX=Math.sin(n.yaw+2.6)*6,n.shoveZ=Math.cos(n.yaw+2.6)*6,this.hud.cue(`eye`),this.mission?.onHit(e,!1))}hit(e,t=``){this.hurtT>5.2&&e<.5||(this.mission&&this.mission.stat.hurt++,this.buzz(60),this.stopT=.05,this.hp=Math.max(0,this.hp-e),this.hurtT=6,this.shake=.7,this.sound.play(`yelp`,.55,.85),t&&this.hud.cue(t),t===`dodge`&&this.coach.wait(12,`dodge`),this.hp<=0&&this.fail(`頭狼倒下了`))}onKick(e,t){let n=Math.atan2(e.pos.x-t.pos.x,e.pos.z-t.pos.z);e.stun=1.1,e.shoveX=Math.sin(n)*8,e.shoveZ=Math.cos(n)*8,this.sound.at(`thump`,e.pos,.9),e===this.player?this.hit(.2,`round`):(this.mission&&this.mission.stat.mate++,this.sound.at(`yelp`,e.pos,.6),e.sta=Math.max(0,e.sta-.2))}grab(e){this.coach.did(`carry`),this.carrying=e,e.carried=!0,e.inWater=0,e.rig.sink=0,this.sound.play(`pupcry`,.5),this.stage.puffs.burst(e.pos,8,1.6,.5,.5),this.mission?.onGrab(e)}drop(){let e=this.carrying;if(!e)return;let t=this.player;this.carrying=null,e.carried=!1,e.place(t.pos.x+Math.sin(t.yaw)*.9,t.pos.z+Math.cos(t.yaw)*.9,t.yaw),e.stress=0,e.rig.want.air=0,e.rig.airY=0,e.rig.want.shake=1,this.after(.8,()=>e.rig.want.shake=0)}hold(e){let t=this.player.rig.mouth,n=this.player.pos,r=this.player.yaw;_(t.x-n.x,t.z-n.z)>3&&t.set(n.x+Math.sin(r)*.9,n.y+.7,n.z+Math.cos(r)*.9),e.rig.yaw=r+1.35,e.pos.x=t.x+Math.sin(r)*.04,e.pos.z=t.z+Math.cos(r)*.04,e.rig.airY=Math.max(.02,t.y-.72*e.rig.scale+.16-this.env.ground(e.pos.x,e.pos.z)),e.rig.want.air=.55,e.rig.speed=0}survive(e){if(X.run?.cp===l7)return;let t=this.stage.sky.cur,n=this.player,r=Math.max(t.storm,this.gust*.8),i=t.moon,a=V(this.stage.forest.shelter(n.pos.x,n.pos.z),0,1);this.sheltered=a;let o=this.mission?.T,s=+!!o?.mods.includes(`cold`),c=o?X.run?.prep:``,l=(this.has(`coat`)?.6:1)*(1-_c(`home`)*.25)*(c===`warm`?.7:1),u=0,d=!1;for(let e of this.mates)F(e.pos,n.pos)<2.4&&u++,e.here&&!e.gone&&(d=!0);this.huddle=this.stalk&&n.speed<.3&&r+i+s>.3&&d&&!!this.mission?.cozy()&&!(this.bear&&!this.bear.away)&&!this.herd?.active,n.rig.want.lie=m(n.rig.want.lie,this.huddle||this.mission?.lying?1:0,4,e);let f=s?-.004*l*(1-a*.5):r<.2&&!i?.012:-.0022*i*l;f-=r*.0135*(1-a*.8)*l,n.speed>4&&(f+=.0025),this.huddle&&(f+=(.03+u*.022+a*.02)*(o&&ol(`warm`,X.run?.party)?1.5:1)),this.warmth=V(this.warmth+f*e,0,1),n.swim&&(this.warmth=Math.max(Math.min(this.warmth,.08),this.warmth-e*.03)),this.food=V(this.food-e*(8e-4+(n.speed>8?.0012:0)+(this.warmth<.3?8e-4:0)),0,1),this.hurtT=Math.max(0,this.hurtT-e),this.hurtT<=0&&(this.hp=Math.min(1,this.hp+e*.03)),this.food<=0&&(this.hp=Math.max(.15,this.hp-e*.04)),this.warmth<.3&&this.once(`cold`,()=>{this.hud.cue(`shelter`),this.after(25,()=>this.warned.delete(`cold`))}),this.food<.15&&this.once(`hungry`,()=>this.hud.cue(`meat`)),this.warmth<=0&&this.fail(`頭狼失溫了`)}sheltered=0;ice(e){let t=this.stage.terrain.uIce.uCrack.value;if(W.uThaw.value.y>.5){t.z=this.stress=this.brittle=0;return}let n=0,r=0,i=0;for(let t of this.holes)t.t+=e;if(this.state===`play`)for(let t=-1;t<this.pups.length;t++){let a=t<0?this.player:this.pups[t],o=a===this.player;if(!o&&(a.carried||a.inWater>0))continue;let s=oo(a.pos.x,a.pos.z),c=o?this.stress:a.stress,l=o?this.carrying?1.3:1:.3;c=V(c+e*(s<.8?(1-s)*l*(1-_c(`ford`)*.3)*(.07+(a.speed/5)**1.5*.5):-.28),0,1.05);let u=o?this.stress:a.stress;for(let e of c7)u<e&&c>=e&&this.sound.at(`icecrack`,a.pos,.5+e*.5,N(.9,1.1));o?this.stress=c:a.stress=c,c>n&&(n=c,r=a.pos.x,i=a.pos.z),c<.05&&s>.8&&o&&dr(a.pos.x,a.pos.z)>-20&&(this.safeSpot.x=a.pos.x,this.safeSpot.z=a.pos.z),c>=1&&!this.guide?.easy&&(o?this.sink():this.pupFall(a)),o&&c>.45&&this.once(`thin`,()=>{this.hud.cue(`crack`),this.after(20,()=>this.warned.delete(`thin`))})}if(this.state===`play`){let t=this.player,a=dr(t.pos.x,t.pos.z)<-.5&&!t.airborne&&t.speed>3.2;this.brittle=V(this.brittle+e*(a?.9:-.55),0,.6),this.snapT-=e,a&&this.brittle>.15&&this.snapT<0&&(this.snapT=N(.5,.8),this.sound.at(`icecrack`,t.pos,.45+this.brittle*.6,N(.95,1.2)),this.buzz(12),this.stage.puffs.burst(t.pos,3,1.2,.35,.4)),this.brittle>n&&(n=this.brittle,r=t.pos.x,i=t.pos.z)}if(n>.08?(_(t.x-r,t.y-i)>2.2&&n>.1&&(t.x=r,t.y=i),t.z=m(t.z,n,6,e)):t.z=m(t.z,0,.5,e),this.sunk>0){this.sunk-=e;let t=this.player;t.rig.sink=.42,t.rig.want.brace=1,Math.random()<e*6&&this.stage.puffs.burst(t.pos,2,1.4,.5,.4),this.sunk<=0&&(t.rig.want.brace=0,t.place(this.safeSpot.x,this.safeSpot.z,t.yaw),t.rig.want.shake=1,this.after(1,()=>t.rig.want.shake=0),this.stress=0)}for(let t of this.pups)t.inWater>0&&(t.inWater-=e,t.rig.sink=.16+Math.sin(this.env.t*5)*.03,t.rig.want.air=.5,Math.random()<e*1.4&&this.sound.at(`pupcry`,t.pos,.9,N(.95,1.15)),Math.random()<e*4&&this.stage.puffs.burst(t.pos,2,1.1,.35,.4),this.guide?.easy&&(t.inWater=Math.max(t.inWater,2)),t.inWater<=0&&this.fail(`沒拉住${t.name}`));for(let e of this.pups)e.cold>=1&&this.fail(`${e.name}凍僵了`)}brittle=0;snapT=0;hole(e,t,n){this.holes.push({x:e,z:t,r:n,t:0}),this.holes.length>6&&this.holes.shift(),this.syncHoles(),this.sound.at(`icebreak`,{x:e,z:t},1),this.shake=.5}syncHoles(){let e=this.stage?.terrain.uIce.uHoles.value;if(e)for(let t=0;t<6;t++){let n=this.holes[t];e[t].set(n?.x||0,n?.z||0,n?.r||0,0)}}sink(){let e=this.player;this.hole(e.pos.x,e.pos.z,1.25),this.sunk=1.7,this.stress=0,e.speed&&(e.rig.speed=0),this.warmth=Math.max(.02,this.warmth-(this.has(`coat`)?.2:.32)),this.hit(.12,`crack`),this.carrying&&this.drop()}pupFall(e){e.stress=0,e.inWater=this.coach.fresh(`carry`)?15:9,e.speed&&(e.rig.speed=0),e.play=0,this.hole(e.pos.x,e.pos.z,.85),e.wantSpeed=0,this.mission?.onPupFall(e)}near4=[];adults=[];eyes=[];mind=null;pupMind=null;think(e){let t=this.bear;if(this.state!==`play`&&this.state!==`choose`){for(let e of this.mates)e.wantSpeed=0;return}let n=this.near4,r=this.adults;n.length=r.length=0,r.push(this.player);for(let e of this.mates)r.push(e),e.here&&n.push(e);let i=this.mission?.T?.type===`musk`&&this.mission.step===`ring`&&this.lastOrder===`drive`;if(this.mates.length){let r=this.mind||={leader:this.player,mates:n,herd:null,target:null,bear:null,crumbs:[],stalk:!1,huddle:!1,hold:!1};r.leader=this.player,r.herd=this.herd,r.target=this.target,r.bear=t,r.crumbs=this.crumbs,r.stalk=this.stalk,r.huddle=this.huddle;for(let t of this.mates)t.here&&!t.gone&&t.think(e,r,i)}if(this.pups.length){let t=this.pupMind||={leader:this.player,adults:r,crumbs:[],slot:0,gust:0,calm:!0};t.leader=this.player,t.crumbs=this.crumbs,t.gust=this.gust,t.calm=this.stage.sky.cur.storm<.3;for(let n=0;n<this.pups.length;n++)this.pups[n].saved||(t.slot=n,this.pups[n].think(e,t))}if(this.herd){let t=this.eyes;for(let e=0;e<=n.length;e++){let r=e?n[e-1]:this.player,i=t[e]||={w:r,stealth:0};i.w=r,i.stealth=e?n[e-1].hidden*.95:Math.min(1,this.player.rig.want.crouch*.92+(this.sheltered>.5?.1:0)+_c(`meadow`)*.12)}t.length=n.length+1,this.herd.update(e,t)}t&&t.think(e,r)}coax=0;coach=new p2(this);get looking(){return this.lookIdle<.3}stall=0;near=1e9;helpT=0;stallStep=``;stallFeat=-1;peekT=0;helped=!1;goalKey=``;goalFar=0;goalAt={x:0,z:0};get guiding(){return this.guide?.auto||this.helpT>0}stuck(e){let t=this.mission,n=this.hud,r=this.coach;if(!t||this.state!==`play`)return;if(t.step===`chorus`){n.coax(n.asks);return}if(this.duel){this.helpT=this.stall=0,n.auto(!1),n.coax(r.tick(e));return}let i=this.player,a=t.lead(),o=t.feat;if((this.cineFn||t.step!==this.stallStep||o!==this.stallFeat||this.hurtT>5)&&(this.stallStep=t.step,this.stallFeat=o,this.stall=0,this.near=1e9),a){let e=F(a,i.pos);e<this.near-3?(this.near=e,this.helpT<=0&&(this.stall=Math.max(0,this.stall-6))):e>this.near+14&&(this.near=e)}this.stall+=e;let s=this.stall>16?3:this.stall>10?2:+(this.stall>5);if(this.coax=s,t.rest&&!n.asks){r.tick(e,a),r.key=r.shown=``,this.helpT=0,n.auto(!1),n.coax(``);return}let c=r.tick(e,a),l=n.asks||c,u=a&&F(a,i.pos)>(l===`move`||l===`soft`||!l?1.25:9),d=r.key=l===`move`&&t.shieldingPup?`shield`:l===`scent`&&t.T&&lo(t.T)?`trailSniff`:l===`pounce`?t.skill():l===`stalk`&&t.step===`hide`?`hide`:/^(left|right)$/.test(l)?`dodge`:l,f=r.owes(`move`)||r.owes(d)&&!!d;if(l&&!this.cineFn&&!t.rest&&(r.wait(e),d!==`move`&&r.wait(e,`move`)),n.coax(c),this.cineFn||i.stun>0||i.airborne){this.helpT=0,n.auto(!1);return}let p=this.input.mag<.1;(f||!p)&&(this.helpT=0);let m=!!d&&r.fresh(d)&&!r.owes(d);f||s<3&&this.helpT<=0&&!m?this.helpT=0:this.helpT>0&&t.halt||(u&&t.escort&&p&&(this.helpT>0||this.helped||!u7.test(n.asks))?(this.helpT=this.helpT<=0?4.5:this.helpT-e,this.helpT<=.05&&(this.helpT=0,this.stall=9,this.helped=!1)):(this.helpT=0,this.stall>(m?6:18)&&!(l===`stalk`&&this.stalk)&&this.act1(l)&&(this.stall=m?3:8,this.helped=!0))),n.auto(this.helpT>0&&i.wantSpeed>0)}act1(e){let t=this.input;if(e===`howl`||e===`pounce`||e===`stalk`)t.pressed.add(e);else if(e===`scent`){if(t.manualScent)return!1;t.autoScent=!0,this.after(1.5,()=>t.autoScent=!1)}else if(e===`flank`||e===`drive`||e===`follow`||e===`ambush`)return this.hud.press(e),this.command(e,!0),!0;else if(e===`look`)this.peekT=2.4;else return!1;return this.hud.press(e),this.coach.lend(e===`scent`?3.4:1.2),!0}toward(){let e=this.mission?.lead();return e?Math.atan2(e.x-this.player.pos.x,e.z-this.player.pos.z):null}voleT=0;voleN=0;vole(){let e=this.player;this.state!==`play`||this.env.t<this.voleT||W.uThaw.value.x>.1||dr(e.pos.x,e.pos.z)<3||this.bear||this.duel||++this.voleN<2||(this.voleN=0,this.voleT=this.env.t+18,this.food=Math.min(1,this.food+.04),this.sta=Math.min(1,this.sta+.12),this.stage.puffs.burst(e.rig.mouth,14,2,.5,.6),this.sound.play(`chime`,.4,1.35),this.buzz(20),e.rig.want.feed=.8,this.after(.55,()=>e.rig.want.feed=0),this.hud.cue(`meat`,!0))}cut=!1;clearView(e){let t=this.stage.cam.position,n=this.player.pos,r=(this.state===`play`&&!this.cineFn||this.state===`pause`)&&!(this.mission instanceof l2&&this.mission.cinematic),i=n.x-t.x,a=n.z-t.z,o=_(i,a)||1;for(let n=this.mates.length+this.pups.length-1;n>=0;n--){let s=this.mates[n]||this.pups[n-this.mates.length],c=1,l=s.a.veil;if(r&&s!==this.carrying){let e=s.pos.x-t.x,n=s.pos.z-t.z,r=(e*i+n*a)/o,l=Math.abs(e*a-n*i)/o,u=_(e,n);c=V((u-1.9)/1.1,0,1),r>-.4&&r<o-.7&&(c=Math.min(c,V((l-.45)/.7,0,1)))}(l?c>.75:c<.4)&&(s.a.veil=!l),s.a.fade=this.cut===r?V(s.a.fade+(s.a.veil?-e:e)*7,0,1):+!s.a.veil}this.cut=r}draw(e){this.state===`pause`&&(e=0),this.camera(e),this.clearView(e),this.stage.prep();for(let t of this.gather())t.render(e);this.ui(),this.stage.render(this.state===`pause`?0:e*this.ts*(this.stopT>0?.2:1),this.player.pos),this.snap&&(this.snap.t-=e)<0&&(this.photo(this.snap.id)?this.snap=null:this.snap.t=.3)}tags=[];tn=0;mark(e,t,n,r){let i=this.tags[this.tn]||={p:e,y:t,t:n,c:r};i.p=e,i.y=t,i.t=n,i.c=r,this.tn++}tagged(e){for(let t=0;t<this.tn;t++){let n=this.tags[t];if(F(n.p,e)<4&&this.proj(n.p.x,U(n.p.x,n.p.z)+n.y,n.p.z,this.screen).on)return!0}return!1}lift=0;evade(e){let t=G(Math.atan2(e.x-this.player.pos.x,e.z-this.player.pos.z)-this.camYaw)>0?`right`:`left`;return this.hud.cue(t),this.guide?.evade(e,t),this.guide||this.coach.wait(6,`dodge`),t}flank=1;grip=0;shotCamera={pos:this.camPos,look:this.camLook,fov:52};camera(e){if(this.state===`end`&&!this.cineFn)return;let t=this.player;t.rig;let n=this.stage.cam,r=this.shotCamera;if(r.fov=52,this.state===`title`){let e=this.env.t,n=3.02+Math.sin(e*.07)*.1,i=2.75+Math.sin(e*.05)*.15;r.pos.set(t.pos.x+Math.sin(n)*i,0,t.pos.z+Math.cos(n)*i),r.pos.y=Math.max(U(r.pos.x,r.pos.z)+.3,t.pos.y+.42);let a=n+Math.PI/2;r.look.set(t.pos.x-Math.sin(a)*.72,t.pos.y+.92,t.pos.z-Math.cos(a)*.72),r.fov=44}else if(this.state===`den`)this.den.camera(r);else if(this.mission instanceof ix||this.mission instanceof l2)this.mission.camera(r,e);else if(this.mission instanceof ay||this.mission instanceof e2)this.mission.camera(r);else if(this.cineFn){this.cineT+=e*(this.cineSkip||1);let t=V(this.cineT/this.cineDur,0,1);if(this.cineFn(this.cineT,t,r),r.pos.y=Math.max(r.pos.y,U(r.pos.x,r.pos.z)+.25),t>=1){let e=this.cineEnd;this.lead=!1,this.cineFn=null,this.cineEnd=null,this.hud.cine(!1),this.camYaw=Math.atan2(r.look.x-r.pos.x,r.look.z-r.pos.z),this.camPitch=.11,e?.()}}else{let n=V((t.speed-4)/7,0,1),i=this.bear&&!this.bear.away?this.bear:null,a=!!i&&F(i.pos,t.pos)<17&&(i.state===`warn`||i.charging&&Math.abs(G(Math.atan2(t.pos.x-i.pos.x,t.pos.z-i.pos.z)-i.yaw))<1.5);this.grip=m(this.grip,+!!a,a?6:1.4,e),this.hud.duck(a);let o=this.bear&&!this.bear.away&&F(this.bear.pos,t.pos)<46?this.bear.pos:this.stage.look2,s=o&&(this.bear||this.target?.atBay||this.duel)?G(Math.atan2(o.x-t.pos.x,o.z-t.pos.z)-this.camYaw):0;if(this.guide&&this.guide.distance>1){let t=G(this.guide.angle-this.camYaw);this.camYaw=G(this.camYaw+V(t*(1-Math.exp(-e*(this.coax?4:2))),-e*2,e*2))}else if(s&&this.lookIdle>(a?.12:i?.4:.9)){s*this.flank<-.3&&(this.flank=-this.flank);let n=.23+V(1.1-F(o,t.pos)/10,0,.8)*.16,r=s*this.flank,i=(r>n+.17?r-n-.17:r<n?r-n:0)*this.flank;i&&(this.camYaw=G(this.camYaw+Math.sign(i)*Math.min(Math.abs(i)*(1-Math.exp(-e*(3+this.grip*4))),e*(2.4+this.grip*2)))),this.camPitch=m(this.camPitch,.1+this.grip*.07,.6+this.grip*3,e)}else if(this.lookIdle>1.1&&t.speed>.7&&this.input.mag>.1){let r=G(t.yaw-this.camYaw),i=this.mission,a=i&&(i.guide||this.coax)&&i.gaze&&!this.stalk?i.lead():null,o=a&&F(a,t.pos)>6?G(Math.atan2(a.x-t.pos.x,a.z-t.pos.z)-this.camYaw):0,s=Math.abs(o)>.22;Math.abs(r)<2.6&&(this.camYaw=G(this.camYaw+r*(s?.4:1)*(1-Math.exp(-e*(.55+n*.9))))),s&&(this.camYaw=G(this.camYaw+Math.sign(o)*Math.min(Math.abs(o)-.22,e*(this.coax?1.25:.7)))),this.camPitch=m(this.camPitch,.1+(this.stalk?.04:0),.5,e)}let c=this.guide&&i?V((H.h-412)/128,0,1)*V((9-F(i.pos,t.pos))*.25,0,1)*1.45:0,l=this.bear&&!this.bear.away?.9:this.target?.atBay?.5:0,u=m(this.camDist,this.guide?(this.stalk?3:3.55)+c:(this.stalk?3.2:3.75)+n*.9+l+this.grip*1.5,3,e);this.camDist=u;let d=Math.cos(this.camPitch),f=Math.sin(this.camYaw),p=Math.cos(this.camYaw),h=t.pos.x-p*.28,g=t.pos.z+f*.28,_=t.pos.y+(this.huddle?.55:this.stalk?.72:.92)+t.rig.airY*.5,v=e=>this.stage.forest.sight(h,_,g,-Math.sin(e)*d*u,Math.sin(this.camPitch)*u,-Math.cos(e)*d*u,.36),y=v(this.camYaw);if(y<.7&&this.lookIdle>.35)for(let t of[.5,1.1]){let n=v(this.camYaw+t),r=v(this.camYaw-t);if(!(Math.max(n,r)<y+.12)){this.camYaw=G(this.camYaw+(n>=r?1:-1)*e*1.7);break}}for(let e=0;e<5&&y>.42;e++){let e=u*y*d;if(U(h-f*e,g-p*e)+.34<=_+Math.sin(Math.max(this.camPitch,.42))*u*y+.22)break;y*=.84}let b=this.tp.set(h-f*d*u*y,_+Math.sin(this.camPitch)*u*y+.22,g-p*d*u*y),x=U(b.x,b.z)+.34;b.y<x&&(b.y=x);let S=this.camPos.distanceToSquared(b)>400;if(S)this.camPos.copy(b);else{let t=1-Math.exp(-e*13);this.camPos.x+=(b.x-this.camPos.x)*t,this.camPos.z+=(b.z-this.camPos.z)*t,this.camPos.y+=(b.y-this.camPos.y)*(1-Math.exp(-e*8))}let C=V((U(h+f*9,g+p*9)-t.pos.y)/9,0,.5)*2.1,w=this.tp.set(h+f*.9,_+(this.lift=m(this.lift,C,3,e)),g+p*.9);S?this.camLook.copy(w):this.camLook.lerp(w,1-Math.exp(-e*16)),r.fov=this.guide?51:54+n*9-(this.stalk?4:0)-W.uScent.value*3}this.punch=m(this.punch,0,7,e),this.fov=this.cineFn||this.mission instanceof ay||this.mission instanceof e2||this.mission instanceof ix||this.mission instanceof l2||this.state===`title`||this.state===`den`?r.fov:m(this.fov,r.fov+this.side*3+this.adrenaline*4,4,e),n.position.copy(this.camPos);let i=this.shake=Math.max(0,this.shake-e*1.7);if(i>0){let e=i*i*.09,t=this.env.t;n.position.x+=Math.sin(t*61)*e,n.position.y+=Math.sin(t*53+1)*e}this.guide?.camera(e,n,this.camLook)||n.lookAt(this.camLook);let a=H.w/H.h,o=this.fov+this.punch,s=a<1.5?o*Math.min(1.35,1.5/a):o;Math.abs(n.fov-s)>1e-4&&(n.fov=s,n.updateProjectionMatrix()),this.sound.ear.copy(n.position),this.sound.right.set(1,0,0).applyQuaternion(n.quaternion)}get duel(){return this.mission?.step===`duel`}screen={x:0,y:0,on:!1,behind:!1};headScreen={...this.screen};proj(e,t,n,r={...this.screen}){let i=this.tp.set(e,t,n).project(this.stage.cam);return r.x=(i.x*.5+.5)*H.w,r.y=(-i.y*.5+.5)*H.h,r.behind=i.z>1,r.on=!r.behind&&Math.abs(i.x)<.94&&Math.abs(i.y)<.9,r}trouble=0;alerts=[];alertAt(e,t,n,r,i){let a=this.alerts[e]||={name:t,color:n,sta:r,here:!0,hurt:i};a.name=t,a.color=n,a.sta=r,a.hurt=i}sos(e){let t=!1;for(let e of this.mates)e.here&&e.stun>0&&(t=!0);for(let e of this.pups)!e.saved&&(e.inWater>0||e.cold>.5)&&(t=!0);if(t)this.trouble=3.2;else if(this.trouble<=0)return;this.trouble-=this.env.dt;let n=0;for(let e of this.mates)e.here&&this.alertAt(n++,e.p.name,e.p.color,e.sta,e.stun>0);for(let e of this.pups)e.saved||this.alertAt(n++,e.name,`#a58b6d`,1-e.cold,e.inWater>0||e.cold>.5);this.alerts.length=n,e.pack(this.alerts)}ui(){let e=this.hud,t=this.player;if(this.state===`den`&&this.den.draw(),this.state!==`play`)return;if(this.mission instanceof ix||this.mission instanceof l2){this.guide?.draw();return}if(this.mission instanceof ay||this.mission instanceof e2){this.mission.ui(),this.guide?.draw();return}e.vitals(this.warmth,this.food,this.sta,V(1-this.warmth*2.2,0,1)*.9,V((1-this.hp)*1.1,0,.95),this.huddle);let n=W.uWind.value,r=this.camYaw;if(e.wind(Math.atan2(-n.x*Math.cos(r)+n.z*Math.sin(r),n.x*Math.sin(r)+n.z*Math.cos(r))),this.sos(e),e.foe(!(!this.bear||this.bear.away)||this.duel||!!this.target?.atBay),this.guide){this.stage.look2=(this.guide.opening||this.mission?.step===`move`||this.mission?.step===`come`)&&this.guide.goal instanceof K?this.guide.goal:this.bear&&!this.bear.away?this.bear.pos:this.target?.pos??null,e.alert(this.mission?.wary??null),this.guide.draw();return}if(!e.root.classList.contains(`simple`)&&!this.cineFn&&--this.mapT<0){this.mapT=5;let n=sa(t.pos.x,t.pos.z);sl(e.mini,this.stage.forest,t.pos.x,t.pos.z,this.camYaw,this.pins()),e.place(n?un[n].name:``)}let i=this.bear,a=i&&!i.away&&this.goal&&F(this.goal,i.pos)<1&&this.proj(i.pos.x,i.pos.y+1,i.pos.z,this.screen).on?null:this.goal||(this.coax>=1||this.coach.idle>5?this.mission?.lead():null);this.tn=0,this.cineFn||(this.mission?.marks(),this.wild.marks());let o=a?F(a,t.pos):0,s=a&&!this.cineFn&&(o>2.5||e.lock)&&!this.tagged(a)?this.proj(a.x,(a.y??this.env.ground(a.x,a.z))+1.7,a.z,this.screen):null;if(a&&s&&(o>(this.bear?3:7)||e.lock||!s.on)){let{x:n,y:r}=s;if(!s.on){let e=H.w/2,i=H.h/2,o=Math.atan2(a.x-t.pos.x,a.z-t.pos.z),s=G(o-this.camYaw);n=e-Math.sin(s)*(e-52),r=V(i-Math.cos(s)*(i-96)*.6,96,H.h-64)}(this.goalKey!==this.mission?.step||_(a.x-this.goalAt.x,a.z-this.goalAt.z)>14)&&(this.goalKey=this.mission?.step||``,this.goalFar=0),this.goalAt.x=a.x,this.goalAt.z=a.z,this.goalFar=Math.max(this.goalFar,o,16);let i=this.proj(t.pos.x,t.pos.y+1.2,t.pos.z,this.headScreen);s.on&&Math.abs(n-i.x)<78&&r>i.y-44&&(r=i.y-44),e.marker(n,r,!0,s.on?null:G(this.camYaw-Math.atan2(a.x-t.pos.x,a.z-t.pos.z)),V(1-(o-6)/(this.goalFar-6),0,1),this.coax>=2,s.y)}else e.marker(0,0,!1);let c=0,l=this.target,u=this.bear&&!this.bear.away?this.bear:this.duel?this.rivals[0]:l;if(this.stage.look2=u&&(this.cineFn||F(u.pos,t.pos)<(this.duel?60:20))?u.pos:null,l&&l.alive&&l.known&&!this.cineFn){let n=this.proj(l.pos.x,l.pos.y+1.65,l.pos.z,this.screen);if(n.on){let r=this.sweet(l);e.label(c++,n.x,n.y,r?`@pounce`:l.atBay?`@round`:F(l.pos,t.pos)>13?`@aim`:``,r?`go`:`weak`)}}let d=this.carrying?`drop`:`pounce`;for(let n of this.pups)if(n.inWater>0){let r=this.proj(n.pos.x,n.pos.y+.8,n.pos.z,this.screen);r.on&&e.label(c++,r.x,r.y,`@carry ${Math.ceil(n.inWater)}`,`hot`),F(n.pos,t.pos)<3.6&&(d=`carry`)}else!this.carrying&&!n.saved&&this.gust>.3&&F(n.pos,t.pos)<1.8&&(d=`carry`);let f=this.mission?.cache;if(!this.cineFn){f&&f.n<3&&F(f.p,t.pos)<18&&this.mark(f.p,1.1,`@dig`,`weak`);for(let t=0;t<this.tn;t++){let n=this.tags[t],r=this.proj(n.p.x,this.env.ground(n.p.x,n.p.z)+n.y,n.p.z,this.screen);r.on&&e.label(c++,r.x,r.y,n.t,n.c)}}if(e.side(this.side>.6),this.actKind=d,this.cineFn)return;let p=this.mission?.act(),m=p||this.mission?.canDig()||d;e.act(m,m!==`drop`||!!p||this.mission?.step!==`return`),(m!==this.lastBig||e.asks!==this.lastAsk||this.mapT%3==0)&&(this.lastBig=m,this.lastAsk=e.asks,e.need(this.needs(m)),e.ready(this.mission?.step===`chorus`?e.asks===`pounce`?2:0:m===`pounce`?this.sta<.08||t.stun>0?0:this.ripe()?2:1:1),e.voice(this.mission?.step===`chorus`?e.asks===`howl`:this.duel||this.howlCd<=0&&t.howlT<=0));for(let t=c;t<this.labels;t++)e.label(t,0,0,``);this.labels=c,e.alert(this.cineFn?null:this.mission?.wary??(this.herd&&this.herd.active&&this.herd.state===`calm`&&F(this.herd.center,t.pos)<98?this.herd.alert:null))}lastBig=``;lastAsk=``;litKeys=[];needs(e){let t=this.litKeys;t.length=0,t.push(`pause`,`pounce`);let n=this.hud.asks,r=this.mission,i=this.player,a=this.stage.sky.cur,o=this.herd?.active?this.herd:null,s=!!this.bear&&!this.bear.away,c=this.mates.some(f7),l=o?.state===`flee`,u=99;for(let e of r.prey())u=Math.min(u,F(e.pos,i.pos));if(r.lean)return(n===`scent`||this.scentT>0)&&t.push(`scent`),n===`howl`&&t.push(`howl`),t;(n===`scent`||this.scentT>0||r.nosy&&!s||this.coax>1)&&t.push(`scent`),(n===`stalk`||this.stalk||o&&!l&&F(o.center,i.pos)<74||u<26||c&&!s&&this.warmth<.75&&a.storm+a.moon>.3&&r.cozy())&&t.push(`stalk`);for(let e of r.keys())t.push(e);return e!==`howl`&&(n===`howl`||s||this.duel||this.rivals.some(e=>!e.leave&&!e.gone))&&t.push(`howl`),(/^(flank|drive|follow)$/.test(n)||c&&(s||l||this.target?.known||this.lastOrder&&this.lastOrder!==`follow`||u<60))&&t.push(`cmd`),t}adapt(e){let t=this.stage;if(e){let e=t.tier===`high`?`mid`:`low`;X.autoTier=e,dc(),this.setTier(e)}else this.fit()}fit(){let e=this.pace.scale;Math.abs(e-this.stage.prScale)>.001&&(this.stage.prScale=e,this.stage.resize())}stats(){let e=this.stage.r.info;return{fps:Math.round(this.pace.fps),tier:this.stage.tier,prScale:this.stage.prScale,cap:this.pace.eco||this.pace.lock?30:60,calls:e.render.calls,tris:e.render.triangles,textures:e.memory.textures,geos:e.memory.geometries,programs:e.programs?.length,texMB:+this.texMB().toFixed(1),animals:this.all().filter(e=>!e.gone).length}}texMB(){let e=0,t=new Set,n=n=>{if(!n?.isTexture||t.has(n))return;t.add(n);let r=n.image;if(!r?.width)return;let i=n.type===1015?n.format===1028?4:16:n.type===1016?8:4;e+=r.width*r.height*i*(n.generateMipmaps?1.33:1)};this.stage.scene.traverse(e=>{let t=e.material;for(let e of Array.isArray(t)?t:t?[t]:[]){for(let t in e)n(e[t]);for(let t in e.uniforms||{})n(e.uniforms[t]?.value);for(let t in e.userData?.uniforms||{})n(e.userData.uniforms[t]?.value)}}),n(this.stage.scene.environment),n(this.stage.trail.rt.texture);let r=this.stage.sky.sun.shadow.mapSize;return(e+=r.x*r.y*4)/1048576}};export{p7 as Game};