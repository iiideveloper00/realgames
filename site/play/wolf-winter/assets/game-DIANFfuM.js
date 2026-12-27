const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./esm-CXyHzHTn.js","./dist-B1y5177v.js","./preload-helper-Tajvzt7p.js","./dist-D8rrw2Yi.js"])))=>i.map(i=>d[i]);
import{a as s,c as C,n as D,o as ee,r as i,u as a}from"./save-BfsSgpe4.js";import{$ as o,$n as e,$r as c,$t as l,A as u,An as d,Ar as f,At as p,B as m,Bn as h,Br as g,Bt as _,C as v,Cn as y,Cr as b,D as x,Dn as S,Dr as t,Dt as w,E as T,En as E,Er as n,Et as O,F as k,Fn as r,Fr as te,Ft as A,G as ne,Gr as re,Gt as ie,H as j,Hn as ae,Hr as oe,Ht as se,I as M,In as ce,Ir as N,It as le,J as ue,Jr as de,Jt as fe,K as pe,Kr as me,Kt as he,L as ge,Ln as _e,Lr as et,Lt as tt,M as nt,Mn as rt,Mr as it,Mt as at,N as ot,Nn as st,Nt as ct,O as P,On as lt,Or as ut,P as dt,Pn as F,Pr as ft,Pt as pt,Q as mt,Qr as ht,Qt as I,R as gt,Rn as L,Rr as R,Rt as _t,S as z,Sn as en,Sr as tn,St as B,T as V,Tn as nn,Tr as rn,Tt as an,U as on,Ur as ns,Ut as cn,V as ln,Vn as un,Vr as H,Vt as dn,W as U,Wr as fn,Wt as pn,X as W,Xr as G,Xt as mn,Y as K,Yn as hn,Yr as gn,Yt as _n,Z as er,Zr as tr,Zt as nr,_ as rr,_n as ir,_r as ar,_t as or,ai as sr,an as cr,ar as lr,at as ur,bn as dr,br as fr,bt as pr,ci as mr,ct as hr,di as gr,dn as _r,dt as as,ei,en as ga,et as mo,f as pi,fn as ai,fr as to,ft as q,gn as ts,gr as ci,gt as ca,hn as ui,ht as di,i as fi,ii,in as mi,ir as hi,it as gi,j as _i,jn as ea,jr as ta,jt as na,k as ra,kn as ia,kr as aa,kt as oa,l as sa,li,ln as la,lr as ua,lt as da,mn as fa,mr as pa,mt as ma,n as ha,ni,nn as _a,nt as eo,oi,on as no,or as ro,ot as io,p as ao,pn as oo,pr as so,pt as co,q as lo,qr as uo,qt as fo,r as po,ri,rn as ho,rr as go,rt as _o,s as es,si,sn,sr as rs,st as is,ti,tt as os,u as ss,ui as J,un as cs,ur as ls,ut as us,vn as ds,vr as fs,vt as ps,w as Y,wn as ms,wr as hs,wt as gs,x as _s,xn as ec,xr as tc,xt as nc,y as rc,yn as X,yr as ic,yt as ac,z as oc,zn as sc,zr as cc,zt as lc}from"./daily-DbNmyzMH.js";import{C as uc,S as dc,_ as fc,a as pc,b as mc,c as hc,d as gc,f as _c,g as el,h as tl,i as Z,l as nl,m as rl,n as il,o as al,p as ol,s as sl,t as cl,u as ll,v as ul,x as dl,y as fl}from"./den-_dbd4xLR.js";import{t as pl}from"./preload-helper-Tajvzt7p.js";function ml(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hl(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},$={common:{diffuse:{value:new p(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new gn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new p(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new p(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new p(0xffffff)},opacity:{value:1},center:{value:new gn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},gl={basic:{uniforms:mr([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:mr([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new p(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:mr([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new p(0)},specular:{value:new p(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:mr([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new p(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:mr([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new p(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:mr([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:mr([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:mr([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:mr([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:mr([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:mr([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:mr([$.common,$.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:mr([$.lights,$.fog,{color:{value:new p(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};gl.physical={uniforms:mr([gl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new gn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new p(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new gn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new p(0)},specularColor:{value:new p(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new gn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var _l={r:0,b:0,g:0},eu=new dr,tu=new X;tu.set(-1,0,0,0,1,0,0,0,1);function nu(e,t,n,r,i,a){let o=new p(0),s=i===!0?0:1,c,l,u=null,d=0,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function g(t,r){t.getRGB(_l,oi(e)),n.buffers.color.setClear(_l.r,_l.g,_l.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new ec(new an(1,1,1),new it({name:`BackgroundCubeMaterial`,uniforms:ti(gl.backgroundCube.uniforms),vertexShader:gl.backgroundCube.vertexShader,fragmentShader:gl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eu.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tu),l.material.toneMapped=na.getTransfer(i.colorSpace)!==f,(u!==i||d!==i.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,m=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ec(new st(2,2),new it({name:`BackgroundMaterial`,uniforms:ti(gl.background.uniforms),vertexShader:gl.background.vertexShader,fragmentShader:gl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=na.getTransfer(i.colorSpace)!==f,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,m=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function ru(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function iu(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function au(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(J(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&J(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ou(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rt,s=new X,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var su=4,cu=6,lu=20,uu=256,du=new d,fu=new p,pu=null,mu=0,hu=0,gu=!1,_u=new G,ed=new G,td=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_u}=i;pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(pu,mu,hu),this._renderer.xr.enabled=gu,e.scissorTest=!1,rd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:ho,format:un,colorSpace:ui,depthBuffer:!1},r=nd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-su+1+cu;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?ed.set(1,r,n):e===1?ed.set(-n,1,-r):e===2?ed.set(-n,r,1):e===3?ed.set(-1,r,-n):e===4?ed.set(-n,-1,r):ed.set(n,r,-1),ed.toArray(l,(e*6+t)*3)}}let u=new w;u.setAttribute(`position`,new O(c,3)),u.setAttribute(`outputDirection`,new O(l,3)),n.push(new ec(u,null)),r>su&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new it({name:`SphericalGaussianBlur`,defines:{SAMPLES:lu,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:od(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new it({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:uu,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:od(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new ec(new w,e);this._renderer.compile(t,du)}_sceneToCubeUV(e,t,n,r,i){let a=new ea(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(fu),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ec(new an,new en({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(fu),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;rd(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;rd(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,du)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-su?n-d+su:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,rd(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,du),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,rd(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,du)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];rd(t,3*l*(r>this._lodMax-su?r-this._lodMax+su:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,du)}};function nd(e,t,n){let r=new c(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function rd(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function id(){return new it({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:od(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ad(){return new it({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function od(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var sd=class extends c{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _t(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new an(5,5,5),i=new it({name:`CubemapFromEquirect`,uniforms:ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ec(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ai),new le(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function cd(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new td(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new td(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new sd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ld(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ud(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?cc:R)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function dd(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function fd(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ii(`WebGLInfo: Unknown draw mode:`,r)}}}}function pd(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new dn(g,m,h,d);_.type=l,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],l=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(l,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=l.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}f={count:d,texture:_,size:new gn(m,h)},r.set(o,f),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function md(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var hd={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function gd(e,t,n,r,i,a){let o=new c(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,u=new w;u.setAttribute(`position`,new I([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new I([0,2,0,0,2,0],2));let f=new fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ec(u,f),m=new d(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new c(t,n,{type:ho,depthBuffer:!1,stencilBuffer:!1}),l=new c(t,n,{type:ho,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<b.length;e++){let r=b[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?l:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},na.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=hd[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var _d=new N,ef=new ie(1,1),tf=new dn,nf=new _,rf=new _t,af=[],of=[],sf=new Float32Array(16),cf=new Float32Array(9),lf=new Float32Array(4);function uf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=af[i];if(a===void 0&&(a=new Float32Array(i),af[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function df(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ff(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pf(e,t){let n=of[t];n===void 0&&(n=new Int32Array(t),of[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(df(n,t))return;e.uniform2fv(this.addr,t),ff(n,t)}}function gf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(df(n,t))return;e.uniform3fv(this.addr,t),ff(n,t)}}function _f(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(df(n,t))return;e.uniform4fv(this.addr,t),ff(n,t)}}function ep(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(df(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ff(n,t)}else{if(df(n,r))return;lf.set(r),e.uniformMatrix2fv(this.addr,!1,lf),ff(n,r)}}function tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(df(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ff(n,t)}else{if(df(n,r))return;cf.set(r),e.uniformMatrix3fv(this.addr,!1,cf),ff(n,r)}}function np(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(df(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ff(n,t)}else{if(df(n,r))return;sf.set(r),e.uniformMatrix4fv(this.addr,!1,sf),ff(n,r)}}function rp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ip(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(df(n,t))return;e.uniform2iv(this.addr,t),ff(n,t)}}function ap(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(df(n,t))return;e.uniform3iv(this.addr,t),ff(n,t)}}function op(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(df(n,t))return;e.uniform4iv(this.addr,t),ff(n,t)}}function sp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(df(n,t))return;e.uniform2uiv(this.addr,t),ff(n,t)}}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(df(n,t))return;e.uniform3uiv(this.addr,t),ff(n,t)}}function up(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(df(n,t))return;e.uniform4uiv(this.addr,t),ff(n,t)}}function dp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(ef.compareFunction=n.isReversedDepthBuffer()?518:515,a=ef):a=_d,n.setTexture2D(t||a,i)}function fp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||nf,i)}function pp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||rf,i)}function mp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tf,i)}function hp(e,t){e.uniform1fv(this.addr,t)}function gp(e,t){let n=uf(t,this.size,2);e.uniform2fv(this.addr,n)}function _p(e,t){let n=uf(t,this.size,3);e.uniform3fv(this.addr,n)}function em(e,t){let n=uf(t,this.size,4);e.uniform4fv(this.addr,n)}function tm(e,t){let n=uf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nm(e,t){let n=uf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rm(e,t){let n=uf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function im(e,t){e.uniform1iv(this.addr,t)}function am(e,t){e.uniform2iv(this.addr,t)}function om(e,t){e.uniform3iv(this.addr,t)}function sm(e,t){e.uniform4iv(this.addr,t)}function cm(e,t){e.uniform1uiv(this.addr,t)}function lm(e,t){e.uniform2uiv(this.addr,t)}function um(e,t){e.uniform3uiv(this.addr,t)}function dm(e,t){e.uniform4uiv(this.addr,t)}function fm(e,t,n){let r=this.cache,i=t.length,a=pf(n,i),o;df(r,a)||(e.uniform1iv(this.addr,a),ff(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ef:_d;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pm(e,t,n){let r=this.cache,i=t.length,a=pf(n,i);df(r,a)||(e.uniform1iv(this.addr,a),ff(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||nf,a[e])}function mm(e,t,n){let r=this.cache,i=t.length,a=pf(n,i);df(r,a)||(e.uniform1iv(this.addr,a),ff(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||rf,a[e])}function hm(e,t,n){let r=this.cache,i=t.length,a=pf(n,i);df(r,a)||(e.uniform1iv(this.addr,a),ff(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tf,a[e])}var gm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return mf;case 35664:return hf;case 35665:return gf;case 35666:return _f;case 35674:return ep;case 35675:return tp;case 35676:return np;case 5124:case 35670:return rp;case 35667:case 35671:return ip;case 35668:case 35672:return ap;case 35669:case 35673:return op;case 5125:return sp;case 36294:return cp;case 36295:return lp;case 36296:return up;case 35678:case 36198:case 36298:case 36306:case 35682:return dp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return pp;case 36289:case 36303:case 36311:case 36292:return mp}}(t.type)}},_m=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return hp;case 35664:return gp;case 35665:return _p;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return rm;case 5124:case 35670:return im;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return sm;case 5125:return cm;case 36294:return lm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return hm}}(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function nh(e,t){e.seq.push(t),e.map[t.id]=t}function rh(e,t,n){let r=e.name,i=r.length;for(th.lastIndex=0;;){let a=th.exec(r),o=th.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nh(n,l===void 0?new gm(s,e,t):new _m(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new eh(s),nh(n,e)),n=e}}}var ih=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ah(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var oh=37297,sh=0,ch=new X;function lh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var uh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},dh=new G;function fh(e){return e!==``}function ph(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hh=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(e){return e.replace(hh,eg)}var _h=new Map;function eg(e,t){let n=Q[t];if(n===void 0){let e=_h.get(t);if(e!==void 0)n=Q[e],J(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return gh(n)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ng(e){return e.replace(tg,rg)}function rg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ig(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ag={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},og={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},sg={302:`ENVMAP_MODE_REFRACTION`},cg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function lg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ag[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:og[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:sg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:cg[n.combine]||`ENVMAP_BLENDING_NONE`,p=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fh).join(`
`),h=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(fh).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(fh).join(`
`)).length>0&&(v+=`
`)):(_=[ig(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fh).join(`
`),v=[ig(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=uh[t];return n===void 0?(J(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=function(e){na._getMatrix(ch,na.workingColorSpace,e);let t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(na.getTransfer(e)){case ts:return[t,`LinearTransferOETF`];case f:return[t,`sRGBTransferOETF`];default:return J(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(na.getLuminanceCoefficients(dh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dh.x.toFixed(4)}, ${dh.y.toFixed(4)}, ${dh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fh).join(`
`)),o=gh(o),o=ph(o,n),o=mh(o,n),s=gh(s),s=ph(s,n),s=mh(s,n),o=ng(o),s=ng(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=ah(i,i.VERTEX_SHADER,b),C=ah(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=lh(i,S,`vertex`),n=lh(i,C,`fragment`);ii(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):J(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new ih(i,g),E=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,oh)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sh++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var ug=0,dg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fg(e),t.set(e,n)),n}},fg=class{constructor(e){this.id=ug++,this.code=e,this.usedTimes=0}};function pg(e,t,n,r,i,a){let o=new _r,s=new dg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&J(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,ee,te;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=gl[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,te=t.id}let A=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=h.isInstancedMesh===!0,ie=h.isBatchedMesh===!0,j=!!i.map,ae=!!i.matcap,oe=!!S,se=!!i.aoMap,M=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,et=i.sheen>0,tt=i.transmission>0,nt=pe&&!!i.anisotropyMap,rt=me&&!!i.clearcoatMap,it=me&&!!i.clearcoatNormalMap,at=me&&!!i.clearcoatRoughnessMap,ot=_e&&!!i.iridescenceMap,st=_e&&!!i.iridescenceThicknessMap,ct=et&&!!i.sheenColorMap,P=et&&!!i.sheenRoughnessMap,lt=!!i.specularMap,ut=!!i.specularColorMap,dt=!!i.specularIntensityMap,F=tt&&!!i.transmissionMap,ft=tt&&!!i.thicknessMap,pt=!!i.gradientMap,mt=!!i.alphaMap,ht=i.alphaTest>0,I=!!i.alphaHash,gt=!!i.extensions,L=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(L=e.toneMapping);let R={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ie,batchingColor:ie&&h._colorsTexture!==null,instancing:re,instancingColor:re&&h.instanceColor!==null,instancingMorph:re&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:na.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:ae,envMap:oe,envMapMode:oe&&S.mapping,envMapCubeUVHeight:C,aoMap:se,lightMap:M,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:nt,clearcoat:me,clearcoatMap:rt,clearcoatNormalMap:it,clearcoatRoughnessMap:at,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:ot,iridescenceThicknessMap:st,sheen:et,sheenColorMap:ct,sheenRoughnessMap:P,specularMap:lt,specularColorMap:ut,specularIntensityMap:dt,transmission:tt,transmissionMap:F,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:mt,alphaTest:ht,alphaHash:I,combine:i.combine,mapUv:j&&m(i.map.channel),aoMapUv:se&&m(i.aoMap.channel),lightMapUv:M&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:N&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:ue&&m(i.emissiveMap.channel),metalnessMapUv:de&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:nt&&m(i.anisotropyMap.channel),clearcoatMapUv:rt&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:it&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:st&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&m(i.sheenRoughnessMap.channel),specularMapUv:lt&&m(i.specularMap.channel),specularColorMapUv:ut&&m(i.specularColorMap.channel),specularIntensityMapUv:dt&&m(i.specularIntensityMap.channel),transmissionMapUv:F&&m(i.transmissionMap.channel),thicknessMapUv:ft&&m(i.thicknessMap.channel),alphaMapUv:mt&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(N||pe),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(j||mt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&na.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&na.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:gt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(gt&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return R.vertexUv1s=c.has(1),R.vertexUv2s=c.has(2),R.vertexUv3s=c.has(3),c.clear(),R},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=gl[t];n=g.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new lg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function mg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _g(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hg),r.length>1&&r.sort(t||gg),i.length>1&&i.sort(t||gg)}}}function e_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _g,e.set(t,[i])):n>=r.length?(i=new _g,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new p};break;case`SpotLight`:n={position:new G,direction:new G,color:new p,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new p,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new p,groundColor:new p};break;case`RectAreaLight`:n={color:new p,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var n_=0;function r_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i_(e){let t=new t_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(r_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=n_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a_(e){let t=new i_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function o_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a_(e),t.set(n,[a])):r>=i.length?(a=new a_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,l_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],u_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],d_=new dr,f_=new G,p_=new G;function m_(e,t,n){let r=new ga,i=new gn,a=new gn,o=new tr,s=new y,u=new ms,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gn},radius:{value:4}},vertexShader:s_,fragmentShader:c_}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new w;g.setAttribute(`position`,new O(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ec(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(J(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=b!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){J(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){J(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new c(i.x,i.y,{format:fs,type:ho,minFilter:ai,magFilter:ai,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ie(i.x,i.y,l),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=cn,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=S,p.map.depthTexture.magFilter=S}else d.isPointLight?(p.map=new sd(i.x),p.map.depthTexture=new tt(i.x,re)):(p.map=new c(i.x,i.y),p.map.depthTexture=new ie(i.x,i.y,re)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=cn,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=ai,p.map.depthTexture.magFilter=ai):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=S,p.map.depthTexture.magFilter=S);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,s);for(let t=0;t<v;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f_.setFromMatrixPosition(d.matrixWorld),e.position.copy(f_),p_.copy(e.position),p_.add(l_[t]),e.up.copy(u_[t]),e.lookAt(p_),e.updateMatrixWorld(),n.makeTranslation(-f_.x,-f_.y,-f_.z),d_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(d_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,s,i,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&x(p,s),p.needsUpdate=!1}b=this.type,v.needsUpdate=!1,e.setRenderTarget(u,d,p)};function x(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new c(i.x,i.y,{format:fs,type:ho}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=C(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h_(e,t){let n=new function(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=hs[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new p(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,A=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=A>=1);let re=null,ie={},j=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new tr().fromArray(j),se=new tr().fromArray(ae);function M(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=M(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=M(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=M(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=M(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),N(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),N(e.CULL_FACE),fe(0);function N(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(le(e.BLEND),m=!1);else if(m===!1&&(N(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ii(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ii(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ii(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ii(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(ue[n],ue[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function pe(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function me(t){t===0?le(e.CULL_FACE):(N(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function he(t,n,i){t?(N(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:N,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):N(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==D&&(te&&e.lineWidth(t),D=t)},setPolygonOffset:he,setScissorTest:function(t){t?N(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ii(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ii(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ii(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ii(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ii(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ii(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ii(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ii(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ii(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ii(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,ie={},l={},u=new WeakMap,d=[],f=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new p(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gn,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):ri(`canvas`)}function g(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),J(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&J(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];J(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||J(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ts:na.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,J(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=e.target;t.removeEventListener(`dispose`,T),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&O(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function D(t){let n=t.target;n.removeEventListener(`dispose`,D),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function O(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let k=0;function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)J(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)J(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let te={[b]:e.REPEAT,[oa]:e.CLAMP_TO_EDGE,[E]:e.MIRRORED_REPEAT},A={[S]:e.NEAREST,[ia]:e.NEAREST_MIPMAP_NEAREST,[lt]:e.NEAREST_MIPMAP_LINEAR,[ai]:e.LINEAR,[fa]:e.LINEAR_MIPMAP_NEAREST,[oo]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&J(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,A[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,A[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,T));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&O(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function j(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=na.getPrimaries(na.workingColorSpace),r=o.colorSpace===``?null:na.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=fe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=x(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let h,y=o.mipmaps,b=o.isVideoTexture!==!0,S=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===pn,o.type),S&&(b?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){b&&S&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],b?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else b?(S&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=j(n.start,r.width,4),c=j(t.start,r.width,4);n.start<=i+1&&a===c&&j(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){b&&S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(b){if(T){if(o.layerUpdates.size>0){let t=sr(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{b&&S&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(b){if(S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=sr(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)b?(S&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(S){if(b)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(b&&S){let t=pe(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],b?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(b){if(S){let r=pe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=x(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=x(o.internalFormat,c,l,o.normalized,o.colorSpace);de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function M(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,T)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),re(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else ee(i.depthTexture,0);let u=l.__webglTexture,d=ue(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)M(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?M(i.__webglFramebuffer[0],t,0):M(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let N=[],le=[];function ue(e){return Math.min(i.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(na.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&J(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ii(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=k;return e>=i.maxTextures&&J(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),k+=1,e},this.resetTextureUnits=function(){k=0},this.getTextureUnits=function(){return k},this.setTextureUnits=function(e){k=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=na.getPrimaries(na.workingColorSpace),r=o.colorSpace===``?null:na.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),b=a.convert(o.type),S=x(o.internalFormat,y,b,o.normalized,o.colorSpace),C=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=w(o,h),O;if(re(e.TEXTURE_CUBE_MAP,o),f){C&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,S,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,b,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,y,b,i.data):y===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,C&&T){O.length>0&&D++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,S,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,b,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,m[t].width,m[t].height,0,y,b,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,b,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,i.width,i.height,0,y,b,i.data)}}else{C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,b,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,y,b,m[t]);for(let r=0;r<O.length;r++){let i=O[r];C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,b,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,y,b,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&oe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,D);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&de(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=x(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)oe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),oe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else oe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(N.length=0,le.length=0,N.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(N.push(l),le.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,le)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,N))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=de,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function __(e,t){return{convert:function(n,r=``){let i,a=na.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`,n1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:e1,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ec(new st(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r1=class extends _n{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new n1,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],C=new gn,w=null,T=null,E=new ea;E.viewport=new tr;let D=new ea;D.viewport=new tr;let O=[E,D],k=new gs,ee=null,te=null;function A(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,te=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,b=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new ei,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new ei,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new ei,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,j),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?pn:cn,a=v.stencil?ns:re);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new c(f.textureWidth,f.textureHeight,{format:un,type:H,depthTexture:new ie(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new c(p.framebufferWidth,p.framebufferHeight,{format:un,type:H,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),l=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let ae=new G,oe=new G;function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(ee!==k.near||te!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ee=k.near,te=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;se(k,i);for(let e=0;e<a.length;e++)se(a[e],i);a.length===2?function(e,t,n){ae.setFromMatrixPosition(t.matrixWorld),oe.setFromMatrixPosition(n.matrixWorld);let r=ae.distanceTo(oe),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(k,E,D):k.projectionMatrix.copy(E.projectionMatrix),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ce*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return _[e]};let M=null,N=new ml;N.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new ea,o.layers.enable(n),o.viewport=new tr,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new mn,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}M&&M(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){M=e},this.dispose=function(){}}},i1=new dr,a1=new X;a1.set(-1,0,0,0,1,0,0,0,1);function o1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(a1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,oi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function s1(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?J(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):J(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return ii(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),l1=null,u1=class{constructor(e={}){let{canvas:t=ni(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=H}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=m,_=new Set([ae,ic,tn]),v=new Set([H,re,de,ns,me,uo]),y=new Uint32Array(4),b=new Int32Array(4),x=new G,S=null,C=null,w=[],T=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,k=null,ee=null,te=null,A=null;this._outputColorSpace=aa;let ne=0,ie=0,j=null,oe=-1,M=null,ce=new tr,N=new tr,le=null,ue=new p(0),fe=0,pe=t.width,he=t.height,ge=1,_e=null,et=null,tt=new tr(0,0,pe,he),nt=new tr(0,0,pe,he),rt=!1,it=new ga,at=!1,ot=!1,st=new dr,ct=new G,P=new tr,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return j===null?ge:1}let F=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,I,gt,L,R,_t,z,en,B,V,nn,rn,an,on,cn,ln,un,dn,U,fn,pn,W;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,hn,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,_n,!1),F===null){let t=`webgl2`;if((F=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mn()}catch(e){throw t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),ii(`WebGLRenderer: `+e.message),e}function mn(){pt=new ld(F),pt.init(),fn=new __(F,pt),mt=new au(F,pt,e,fn),I=new h_(F,pt),mt.reversedDepthBuffer&&f&&I.buffers.depth.setReversed(!0),ee=F.createFramebuffer(),te=F.createFramebuffer(),A=F.createFramebuffer(),gt=new fd(F),L=new mg,R=new g_(F,pt,I,L,mt,fn,gt),_t=new cd(D),z=new hl(F),pn=new ru(F,z),en=new ud(F,z,gt,pn),B=new md(F,en,z,pn,gt),un=new pd(F,mt,R),on=new ou(L),V=new pg(D,_t,pt,mt,pn,on),nn=new o1(D,L),rn=new e_,an=new o_(pt),ln=new nu(D,_t,I,B,h,s),cn=new m_(D,B,mt),W=new s1(F,gt,mt,I),dn=new iu(F,pt,gt),U=new dd(F,pt,gt),gt.programs=V.programs,D.capabilities=mt,D.extensions=pt,D.properties=L,D.renderLists=rn,D.shadowMap=cn,D.state=I,D.info=gt}g!==1009&&(E=new gd(g,t.width,t.height,o,r,i));let K=new r1(D,F);function hn(e){e.preventDefault(),si(`WebGLRenderer: Context Lost.`),O=!0}function gn(){si(`WebGLRenderer: Context Restored.`),O=!1;let e=gt.autoReset,t=cn.enabled,n=cn.autoUpdate,r=cn.needsUpdate,i=cn.type;mn(),gt.autoReset=e,cn.enabled=t,cn.autoUpdate=n,cn.needsUpdate=r,cn.type=i}function _n(e){ii(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function er(e){let t=e.target;t.removeEventListener(`dispose`,er),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){V.releaseProgram(e)}),e.isShaderMaterial&&V.releaseShaderCache(e))})(e),L.remove(e)}(t)}function nr(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),at===!0&&on.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,pr(e,t,r),e.side=0,e.needsUpdate=!0,pr(e,t,r),e.side=2):pr(e,t,r)}this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(pe,he,!1))},this.getSize=function(e){return e.set(pe,he)},this.setSize=function(e,n,r=!0){K.isPresenting?J(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)ii(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){J(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),I.viewport(ce.copy(tt).multiplyScalar(ge).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),I.scissor(N.copy(nt).multiplyScalar(ge).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){I.setScissorTest(rt=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(ln.getClearColor())},this.setClearColor=function(){ln.setClearColor(...arguments)},this.getClearAlpha=function(){return ln.getClearAlpha()},this.setClearAlpha=function(){ln.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=_.has(t)}if(e){let e=j.texture.type,t=v.has(e),n=ln.getClearColor(),r=ln.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,F.clearBufferiv(F.COLOR,0,b))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),ln.dispose(),rn.dispose(),an.dispose(),L.dispose(),_t.dispose(),B.dispose(),pn.dispose(),W.dispose(),V.dispose(),K.dispose(),K.removeEventListener(`sessionstart`,ir),K.removeEventListener(`sessionend`,ar),or.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?D.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:na.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=C.state.lights;if(at===!0&&(ot===!0||e!==M)){let t=e===M&&r.id===oe;on.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==on.numPlanes||v.numIntersection!==on.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=C.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=pr(r,t,i),k&&r.isNodeMaterial&&k.onUpdateProgram(r,S,v));let w=!1,T=!1,E=!1,O=S.getUniforms(),ee=v.uniforms;if(I.useProgram(S.program)&&(E=T=w=!0),r.id!==oe&&(oe=r.id,T=!0),v.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];x.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(x))return n}return null}(C.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,T=!0)}if(w||M!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,ct.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),M!==e&&(M=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,R),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,R),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&un.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=(l1===null&&(l1=new se(c1,16,16,fs,ho),l1.name=`DFG_LUT`,l1.minFilter=ai,l1.magFilter=ai,l1.wrapS=oa,l1.wrapT=oa,l1.generateMipmaps=!1,l1.needsUpdate=!0),l1)),T){if(O.setValue(F,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(ee,E),a&&r.fog===!0&&nn.refreshFogUniforms(ee,a),nn.refreshMaterialUniforms(ee,r,ge,he,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;ee.probesSH.value=e.texture,ee.probesMin.value.copy(e.boundingBox.min),ee.probesMax.value.copy(e.boundingBox.max),ee.probesResolution.value.copy(e.resolution)}ih.upload(F,mr(v),ee,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ih.upload(F,mr(v),ee,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];W.update(n,S),W.bind(n,S)}}return S}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=en.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pn.setup(i,r,s,n,c);let h,g=dn;if(c!==null&&(h=z.get(c),(g=U).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*dt()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?z.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),C=an.get(n),C.init(t),T.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),k!==null&&k.updateLights(C.state.lightsArray),ot=this.localClippingEnabled,(at=on.init(this.clippingPlanes,ot))===!0&&on.setGlobalState(this.clippingPlanes,t),k!==null&&cn.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];nr(o,n,t,e),r.add(o)}else nr(i,n,t,e),r.add(i)}}),C=T.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let rr=null;function ir(){or.stop()}function ar(){or.start()}let or=new ml;function sr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)C.pushLightProbeGrid(e);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(it)){r&&P.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=B.update(e),a=e.material;a.visible&&S.push(e,i,a,n,P.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(it))){let i=B.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),P.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),P.copy(e.boundingSphere.center)),P.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,P.z,s,t)}}else a.visible&&S.push(e,i,a,n,P.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)sr(i[e],t,n,r)}function cr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),at===!0&&on.setGlobalState(D.clippingPlanes,n),r&&I.viewport(ce.copy(r)),i.length>0&&ur(i,t,n),a.length>0&&ur(a,t,n),o.length>0&&ur(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function lr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new c(1,1,{generateMipmaps:!0,type:e?ho:H,minFilter:oo,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:na.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),l=D.getActiveCubeFace(),u=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(ue),(fe=D.getClearAlpha())<1&&D.setClearColor(0xffffff,.5),D.clear(),ut&&ln.render(n);let d=D.toneMapping;D.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),at===!0&&on.setGlobalState(D.clippingPlanes,r),ur(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,fr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}D.setRenderTarget(s,l,u),D.setClearColor(ue,fe),f!==void 0&&(r.viewport=f),D.toneMapping=d}function ur(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&fr(o,t,n,s,l,c)}}function fr(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function pr(e,t,n){t.isScene!==!0&&(t=lt);let r=L.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=V.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=V.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,er),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return hr(e,s),d}else s.uniforms=V.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,D),d=V.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=on.uniform),hr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=C.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function mr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ih.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function hr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}or.setAnimationLoop(function(e){rr&&rr(e)}),typeof self<`u`&&or.setContext(self),this.setAnimationLoop=function(e){rr=e,K.setAnimationLoop(e),e===null?or.stop():or.start()},K.addEventListener(`sessionstart`,ir),K.addEventListener(`sessionend`,ar),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ii(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(O===!0)return;k!==null&&k.renderStart(e,t);let n=K.enabled===!0&&K.isPresenting===!0,r=E!==null&&(j===null||n)&&E.begin(D,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(t),t=K.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,j),C=an.get(e,T.length),C.init(t),C.state.textureUnits=R.getTextureUnits(),T.push(C),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),it.setFromProjectionMatrix(st,ht,t.reversedDepth),ot=this.localClippingEnabled,at=on.init(this.clippingPlanes,ot),S=rn.get(e,w.length),S.init(),w.push(S),K.enabled===!0&&K.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&sr(e,t,-1/0,D.sortObjects)}sr(e,t,0,D.sortObjects),S.finish(),k!==null&&k.updateLights(C.state.lightsArray),D.sortObjects===!0&&S.sort(_e,et),(ut=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1)&&ln.addToRenderList(S,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),at===!0&&on.beginShadows();let i=C.state.shadowsArray;if(cn.render(i,e,t),at===!0&&on.endShadows(),(r&&E.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)lr(n,r,e,i[t]);ut&&ln.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];cr(S,e,n,n.viewport)}}else r.length>0&&lr(n,r,e,t),ut&&ln.render(e),cr(S,e,t)}j!==null&&ie===0&&(R.updateMultisampleRenderTarget(j),R.updateRenderTargetMipmap(j)),r&&E.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),pn.resetDefaultState(),oe=-1,M=null,T.pop(),T.length>0?(C=T[T.length-1],R.setTextureUnits(C.state.textureUnits),at===!0&&on.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,w.pop(),S=w.length>0?w[w.length-1]:null,k!==null&&k.renderEnd()},this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,ne=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),N.copy(e.scissor),le=e.scissorTest,I.viewport(ce),I.scissor(N),I.setScissorTest(le),oe=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),N.copy(e.scissor),le=e.scissorTest}else ce.copy(tt).multiplyScalar(ge).floor(),N.copy(nt).multiplyScalar(ge).floor(),le=rt;if(n!==0&&(r=ee),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(ce),I.scissor(N),I.setScissorTest(le),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}oe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ii(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=gr(o);if(u.__formatReadable===!1){ii(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ii(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,fn.convert(c),fn.convert(l),a)}finally{let e=j===null?null:L.get(j).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=gr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,fn.convert(l),fn.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=j===null?null:L.get(j).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await li(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=fn.convert(t.format),_=fn.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,o,s,f,p,o,s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,te),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,o,s,f,p,o,s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ne=0,ie=0,j=null,I.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ht}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=na._getDrawingBufferColorSpace(e),t.unpackColorSpace=na._getUnpackColorSpace()}},d1=class{g;idle=0;t={};look0=0;step=``;last=``;grabs=0;miss=0;off=0;key=``;shown=``;due={};passed=new Set;lent=0;aided=new Set;constructor(e){this.g=e}tap(e){if(this.lent>0)return;let t=this.g.hud.asks||this.last,n=t!==e;this.miss=n?Math.min(4,this.miss+1):0,n&&t&&(this.wait(3),this.miss>2.5&&(this.g.hud.rehand(),this.miss=0,this.idle=6))}fresh(e){return!D.hands[e]}owes(e){return!D.hands[e]&&!this.passed.has(e)}did(e,t=!1){!t&&this.lent>0||(D.hands[e]=(D.hands[e]||0)+1,this.due[e]=0,e!==`stop`&&(this.idle=0))}keep(e){this.due=e.due,this.passed=e.passed}lend(e=1.2){this.lent=e}get lending(){return this.lent>0}wait(e,t=this.key){if(!t||!this.owes(t))return;let n=this.due[t]||0,r=this.due[t]=n+e;(n<20&&r>=20||n<45&&r>=45)&&(this.idle=Math.max(this.idle,6),this.g.hud.rehand(),this.g.sound.play(`chime`,.16,1.5)),r>=75&&this.passed.add(t)}hold(e,t,n,r){if(t&&this.lent>0&&this.aided.add(e),this.aided.has(e)){t||this.aided.delete(e),this.t[e]=0;return}let i=this.t[e]||0,a=t?i+n:Math.max(0,Math.min(i,r)-n*.5);t&&a>=r&&i<r&&this.did(e),this.t[e]=a}tick(e,t=this.g.mission.lead()){let n=this.g,r=n.input,i=n.mission,a=n.hud,o=n.player,s=!n.inCine&&o.stun<=0&&!o.airborne;this.lent=Math.max(0,this.lent-e);let c=!!t&&Math.hypot(t.x-o.pos.x,t.z-o.pos.z)>(i.approach?1:3),l=t?P(Math.atan2(t.x-o.pos.x,t.z-o.pos.z)-n.camYaw):0,u=!c||r.my*Math.cos(l)-r.mx*Math.sin(l)>.5;if(this.hold(`move`,s&&r.mag>.3&&u,e,.5),this.hold(`dash`,s&&r.mag>1.18&&u&&o.speed>6,e,.4),this.hold(`soft`,s&&r.mag>.1&&r.mag<.55&&u,e,1),this.hold(`stalk`,s&&n.stalk&&o.rig.want.crouch>.5,e,.3),this.hold(`scent`,s&&n.scentT>0&&!(i.T&&ao(i.T)),e,.4),n.looked-this.look0>=(a.lookDistance??90)&&(this.look0=n.looked,this.did(`look`)),this.idle=r.mag>.1||r.scent||n.looking?0:r.cmding?this.idle:this.idle+e,this.miss=Math.max(0,this.miss-e*.2),i.step!==this.step&&(this.miss=this.off=0,this.step=i.step,this.last=``,this.idle=Math.min(this.idle,3)),n.inCine)return a.live?`move`:``;let d=r.mag>.3&&!u&&!n.bear&&!n.rivals.length;this.off=d?this.off+e:r.mag>.1&&u?0:Math.max(0,this.off-e),this.off>=5&&this.off-e<5&&a.rehand();let f=this.off>4&&n.coax>=1,p=this.idle>5||this.miss>2.5||n.coax>=2,m=a.asks,h=this.fresh(`move`);if(m&&(this.last=m),n.duel)return m;let g=m||(c&&h?`move`:``);return g!==`move`||h||p||a.now||(g=``),!g&&f&&!i.rest&&(g=`move`),!g&&p&&!a.hushed&&!i.rest&&i.pounceHint()!==!1&&(g=i.ready()||i.prey().some(e=>Math.hypot(e.pos.x-o.pos.x,e.pos.z-o.pos.z)<5.4&&n.facing(e.pos,1.15))?`pounce`:c?this.last===`soft`||this.last===`dash`?this.last:`move`:(this.last===`stalk`&&n.stalk?``:this.last)||i.keys()[0]||``),!this.owes(g)&&(g===`move`?r.mag>.1&&(u||!h&&!a.now&&!f):g===`dash`?r.mag>1.18&&u:g===`soft`?r.mag>.1&&r.mag<.55&&u:g===`look`?n.looking:g===`scent`?n.scentT>0&&!a.now:g===`howl`&&o.howlT>0)?this.shown=``:((g===`move`||g===`soft`||g===`dash`)&&a.aim(l),r.grabs!==this.grabs&&/^(move|soft|dash|stop|left|right)$/.test(g)&&(this.grabs=r.grabs,a.rehand()),this.shown=g)}},f1=(e,t=!1)=>[`move`,...e.includes(`stalk`)?[`soft`]:[],`dash`,`look`,`pounce`,...e.includes(`scent`)?[`scent`]:[],...e.includes(`stalk`)?[`stalk`]:[],...e.includes(`howl`)?[`howl`]:[],...e.includes(`cmd`)?[`flank`,`drive`,`ambush`,`follow`]:[],...t?[`left`]:[]],p1=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener(`message`,this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:t,msg:n,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(n,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let r=this._getIdleWorker();r===-1?this.queue.push({resolve:n,msg:e,transfer:t}):(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=n,this.workers[r].postMessage(e,t))})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},m1=0x3b9b9cf1,h1=0x3b9b9cf4,g1=0x3b9b9cf5,_1=0x3b9bcbd4,e0=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var t0=[171,75,84,88,32,50,48,187,13,10,26,10];function n0(e){return new TextDecoder().decode(e)}var r0,i0,a0,o0={env:{emscripten_notify_memory_growth:function(e){a0=new Uint8Array(i0.exports.memory.buffer)}}},s0=class{init(){return r0||=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+c0).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,o0)).then(this._init):WebAssembly.instantiate(Buffer.from(c0,`base64`),o0).then(this._init)}_init(e){i0=e.instance,o0.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!i0)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=i0.exports.malloc(n);a0.set(e,r),t||=Number(i0.exports.ZSTD_findDecompressedSize(r,n));let i=i0.exports.malloc(t),a=i0.exports.ZSTD_decompress(i,t,r,n),o=a0.slice(i,i+a);return i0.exports.free(r),i0.exports.free(i),o}},c0=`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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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`,l0=`display-p3`,u0=`display-p3-linear`;({...na.spaces[aa]});var d0=new URL(new URL(`basis_transcoder-VXdx5NbI.wasm`,import.meta.url).href,``+import.meta.url).toString(),f0=new URL(new URL(`basis_transcoder-o4Hde_L7.js`,import.meta.url).href,``+import.meta.url).toString(),p0=new WeakMap,m0=0,h0,g0=class e extends ir{constructor(e){super(e),this.transcoderPath=``,this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new p1,this.workerSourceURL=``,this.workerConfig=null,typeof MSC_TRANSCODER<`u`&&console.warn(`THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`)}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn(`KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature(`texture-compression-astc`),astcHDRSupported:!1,etc1Supported:e.hasFeature(`texture-compression-etc1`),etc2Supported:e.hasFeature(`texture-compression-etc2`),dxtSupported:e.hasFeature(`texture-compression-s3tc`),bptcSupported:e.hasFeature(`texture-compression-bc`),pvrtcSupported:e.hasFeature(`texture-compression-pvrtc`)}:(this.workerConfig={astcSupported:e.extensions.has(`WEBGL_compressed_texture_astc`),astcHDRSupported:e.extensions.has(`WEBGL_compressed_texture_astc`)&&e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),etc1Supported:e.extensions.has(`WEBGL_compressed_texture_etc1`),etc2Supported:e.extensions.has(`WEBGL_compressed_texture_etc`),dxtSupported:e.extensions.has(`WEBGL_compressed_texture_s3tc`),bptcSupported:e.extensions.has(`EXT_texture_compression_bptc`),pvrtcSupported:e.extensions.has(`WEBGL_compressed_texture_pvrtc`)||e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`)},typeof navigator<`u`&&navigator.platform!==void 0&&navigator.userAgent!==void 0&&navigator.platform.indexOf(`Linux`)>=0&&navigator.userAgent.indexOf(`Android`)<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new nr(this.manager);t.setWithCredentials(this.withCredentials);let n=new nr(this.manager),r,i;n.setWithCredentials(this.withCredentials),n.setResponseType(`arraybuffer`),this.transcoderPath===``?(r=t.loadAsync(f0),i=n.loadAsync(d0)):(t.setPath(this.transcoderPath),r=t.loadAsync(`basis_transcoder.js`),n.setPath(this.transcoderPath),i=n.loadAsync(`basis_transcoder.wasm`)),this.transcoderPending=Promise.all([r,i]).then(([t,n])=>{let r=e.BasisWorker.toString(),i=[`/* constants */`,`let _EngineFormat = `+JSON.stringify(e.EngineFormat),`let _EngineType = `+JSON.stringify(e.EngineType),`let _TranscoderFormat = `+JSON.stringify(e.TranscoderFormat),`let _BasisFormat = `+JSON.stringify(e.BasisFormat),`/* basis_transcoder.js */`,t,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{let e=new Worker(this.workerSourceURL),t=this.transcoderBinary.slice(0);return e.postMessage({type:`init`,config:this.workerConfig,transcoderBinary:t},[t]),e})}),m0>0&&console.warn(`THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`),m0++}return this.transcoderPending}load(e,t,n,r){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new nr(this.manager);i.setPath(this.path),i.setCrossOrigin(this.crossOrigin),i.setWithCredentials(this.withCredentials),i.setRequestHeader(this.requestHeader),i.setResponseType(`arraybuffer`),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(p0.has(e))return p0.get(e).promise.then(t).catch(n);this._createTexture(e).then(e=>t?t(e):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:r,data:{faces:i,width:a,height:o,format:s,type:c,dfdFlags:l}}=e,u;if(n===`error`)return Promise.reject(r);if(t.faceCount===6)u=new ct(i,s,c);else{let e=i[0].mipmaps;u=t.layerCount>1?new at(e,a,o,t.layerCount,s,c):new pt(e,a,o,s,c)}return u.minFilter=i[0].mipmaps.length===1?ai:oo,u.magFilter=ai,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=iv(t),u.premultiplyAlpha=!!(l&1),u}async _createTexture(e,t={}){let n=function(e){let t=new Uint8Array(e.buffer,e.byteOffset,t0.length);if(t[0]!==t0[0]||t[1]!==t0[1]||t[2]!==t0[2]||t[3]!==t0[3]||t[4]!==t0[4]||t[5]!==t0[5]||t[6]!==t0[6]||t[7]!==t0[7]||t[8]!==t0[8]||t[9]!==t0[9]||t[10]!==t0[10]||t[11]!==t0[11])throw Error(`Missing KTX 2.0 identifier.`);let n={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},r=17*Uint32Array.BYTES_PER_ELEMENT,i=new e0(e,t0.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=3*Math.max(n.levelCount,1)*8,f=new e0(e,t0.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new e0(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&t.channelType?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new e0(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=n0(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=n0(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}b._skip(e%4?4-e%4:0)}if(u<=0)return n;let x=new e0(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,ee=k+w,te=ee+T,A=te+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+ee,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+te,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+A,D)},n}(new Uint8Array(e)),r=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return rv(n);let i=t,a=this.init().then(()=>this.workerPool.postMessage({type:`transcode`,buffer:e,taskConfig:i},[e])).then(e=>this._createTextureFrom(e.data,n));return p0.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),m0--}};g0.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},g0.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},g0.EngineFormat={RGBAFormat:un,RGBA_ASTC_4x4_Format:hn,RGB_BPTC_UNSIGNED_Format:to,RGBA_BPTC_Format:go,RGBA_ETC2_EAC_Format:hi,RGBA_PVRTC_4BPPV1_Format:ro,RGBA_S3TC_DXT5_Format:ua,RGB_ETC1_Format:so,RGB_ETC2_Format:pa,RGB_PVRTC_4BPPV1_Format:ci,RGBA_S3TC_DXT1_Format:rs},g0.EngineType={UnsignedByteType:H,HalfFloatType:ho,FloatType:l},g0.BasisWorker=function(){let e,t,n,r=_EngineFormat,i=_EngineType,a=_TranscoderFormat,o=_BasisFormat;self.addEventListener(`message`,function(n){let r=n.data;switch(r.type){case`init`:e=r.config,s(r.transcoderBinary);break;case`transcode`:t.then(()=>{try{let{faces:e,buffers:t,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}=c(r.buffer);self.postMessage({type:`transcode`,id:r.id,data:{faces:e,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}},t)}catch(e){console.error(e),self.postMessage({type:`error`,id:r.id,error:e.message})}})}});function s(e){t=new Promise(t=>{n={wasmBinary:e,onRuntimeInitialized:t},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`)})}function c(t){let r=new n.KTX2File(new Uint8Array(t)),a;function s(){r.close(),r.delete()}if(!r.isValid())throw s(),Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`);if(r.isUASTC())a=o.UASTC;else if(r.isETC1S())a=o.ETC1S;else if(r.isHDR())a=o.UASTC_HDR;else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);let c=r.getWidth(),l=r.getHeight(),p=r.getLayers()||1,m=r.getLevels(),h=r.getFaces(),g=r.getHasAlpha(),_=r.getDFDFlags(),{transcoderFormat:v,engineFormat:y,engineType:b}=function(t,n,r,i){let a=u[t];for(let o=0;o<a.length;o++){let s=a[o];if((!s.if||e[s.if])&&s.basisFormat.includes(t)&&!(i&&s.transcoderFormat.length<2)&&(!s.needsPowerOfTwo||d(n)&&d(r)))return{transcoderFormat:s.transcoderFormat[+!!i],engineFormat:s.engineFormat[+!!i],engineType:s.engineType[0]}}throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`)}(a,c,l,g);if(!c||!l||!m)throw s(),Error(`THREE.KTX2Loader:	Invalid texture`);if(!r.startTranscoding())throw s(),Error(`THREE.KTX2Loader: .startTranscoding failed`);let x=[],S=[];for(let e=0;e<h;e++){let t=[];for(let n=0;n<m;n++){let a=[],o,c;for(let t=0;t<p;t++){let l=r.getImageLevelInfo(n,t,e);e===0&&n===0&&t===0&&(l.origWidth%4!=0||l.origHeight%4!=0)&&console.warn(`THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`),m>1?(o=l.origWidth,c=l.origHeight):(o=l.width,c=l.height);let u=new Uint8Array(r.getImageTranscodedSizeInBytes(n,t,0,v)),d=r.transcodeImage(u,n,t,e,v,0,-1,-1);if(b===i.HalfFloatType&&(u=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!d)throw s(),Error(`THREE.KTX2Loader: .transcodeImage failed.`);a.push(u)}let l=f(a);t.push({data:l,width:o,height:c}),S.push(l.buffer)}x.push({mipmaps:t,width:c,height:l,format:y,type:b})}return s(),{faces:x,buffers:S,width:c,height:l,hasAlpha:g,dfdFlags:_,format:y,type:b}}let l=[{if:`astcSupported`,basisFormat:[o.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[r.RGBA_ASTC_4x4_Format,r.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:`bptcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[r.RGBA_BPTC_Format,r.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:`dxtSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[r.RGBA_S3TC_DXT1_Format,r.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:`etc2Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[r.RGB_ETC2_Format,r.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:`etc1Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1],engineFormat:[r.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:`pvrtcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[r.RGB_PVRTC_4BPPV1_Format,r.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:`bptcSupported`,basisFormat:[o.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[r.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[r.RGBAFormat,r.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[r.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:l.filter(e=>e.basisFormat.includes(o.ETC1S)).sort((e,t)=>e.priorityETC1S-t.priorityETC1S),[o.UASTC]:l.filter(e=>e.basisFormat.includes(o.UASTC)).sort((e,t)=>e.priorityUASTC-t.priorityUASTC),[o.UASTC_HDR]:l.filter(e=>e.basisFormat.includes(o.UASTC_HDR)).sort((e,t)=>e.priorityHDR-t.priorityHDR)};function d(e){return e<=2||!(e&e-1)&&e!==0}function f(e){if(e.length===1)return e[0];let t=0;for(let n=0;n<e.length;n++){let r=e[n];t+=r.byteLength}let n=new Uint8Array(t),r=0;for(let t=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.byteLength}return n}};var _0=new Set([un,ls,fs,tc]),ev=new Set([91]),tv={109:un,103:fs,100:tc,97:un,83:fs,76:tc,91:un,43:un,37:un,22:fs,16:fs,15:tc,9:tc,123:ls,122:ls,152:hi,148:pa,153:r,154:rn,155:sc,156:ut,1000066e3:hn,158:hn,157:hn,[_1]:e,166:e,165:e,134:rs,133:rs,132:ar,131:ar,138:ua,137:ua,140:t,139:L,142:n,141:_e,146:go,145:go,[g1]:ro,[m1]:ro,[h1]:lr,1000054e3:lr},nv={109:l,103:l,100:l,97:ho,83:ho,76:ho,91:de,43:H,37:H,22:H,16:H,15:H,9:H,123:fn,122:oe,152:H,148:H,153:H,154:H,155:H,156:H,1000066e3:ho,158:H,157:H,[_1]:ho,166:H,165:H,134:H,133:H,132:H,131:H,138:H,137:H,140:H,139:H,142:H,141:H,146:H,145:H,[g1]:H,[m1]:H,[h1]:H,1000054e3:H};async function rv(e){let{vkFormat:t}=e,n;if(tv[t]===void 0)throw Error(`THREE.KTX2Loader: Unsupported vkFormat: `+t);nv[t]===void 0&&console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: `+t),e.supercompressionScheme===2&&(h0||=new Promise(async e=>{let t=new s0;await t.init(),e(t)}),n=await h0);let r=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),o=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,c=e.levels[i],l,u;if(e.supercompressionScheme===0)l=c.levelData;else if(e.supercompressionScheme===2)l=n.decode(c.levelData,c.uncompressedByteLength);else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);u=nv[t]===1015?new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):nv[t]===1016||nv[t]===1012?new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):nv[t]===35902||nv[t]===35899?new Uint32Array(l.buffer,l.byteOffset,l.byteLength/Uint32Array.BYTES_PER_ELEMENT):l,r.push({data:u,width:a,height:o,depth:s})}let i=e.levelCount===0||r.length>1,a;if(_0.has(tv[t]))a=e.pixelDepth===0?new se(r[0].data,e.pixelWidth,e.pixelHeight):new _(r[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),a.minFilter=i?ia:S,a.magFilter=S,a.generateMipmaps=e.levelCount===0,a.normalized=ev.has(t);else{if(e.pixelDepth>0)throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);a=new pt(r,e.pixelWidth,e.pixelHeight),a.minFilter=i?oo:ai,a.magFilter=ai}return a.mipmaps=r,a.type=nv[t],a.format=tv[t],a.colorSpace=iv(e),a.needsUpdate=!0,Promise.resolve(a)}function iv(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?aa:ui:t.colorPrimaries===10?t.transferFunction===2?l0:u0:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),``)}var av={morning:{sun:[118,13],sunCol:[1,.8,.58],sunI:3.6,zen:[.13,.26,.52],hor:[.6,.68,.8],glow:[.98,.8,.64],envI:.85,fog:.0026,fogH:.05,storm:0,aurora:0,stars:0,cloud:.34,moon:0,exp:.96,snowCol:[.83,.87,.96]},noon:{sun:[168,21],sunCol:[1,.87,.69],sunI:3.8,zen:[.14,.3,.6],hor:[.62,.71,.84],glow:[.95,.86,.74],envI:.85,fog:.0024,fogH:.05,storm:0,aurora:0,stars:0,cloud:.3,moon:0,exp:.92,snowCol:[.84,.88,.96]},dusk:{sun:[236,5.5],sunCol:[1,.52,.27],sunI:3,zen:[.085,.125,.3],hor:[.36,.36,.53],glow:[1.15,.52,.27],envI:.85,fog:.0034,fogH:.06,storm:0,aurora:.12,stars:.25,cloud:.5,moon:0,exp:1.1,snowCol:[.62,.65,.85]},night:{sun:[205,34],sunCol:[.55,.7,1],sunI:1,zen:[.01,.02,.055],hor:[.045,.075,.14],glow:[.06,.1,.17],envI:.42,fog:.003,fogH:.06,storm:0,aurora:1,stars:1,cloud:.12,moon:1,exp:1.85,snowCol:[.1,.17,.27]},fog:{sun:[140,16],sunCol:[1,.9,.78],sunI:1.15,zen:[.42,.48,.57],hor:[.66,.7,.76],glow:[.86,.8,.74],envI:1,fog:.014,fogH:.012,storm:0,aurora:0,stars:0,cloud:.95,moon:0,exp:.9,snowCol:[.74,.79,.88]},storm:{sun:[215,30],sunCol:[.75,.82,1],sunI:.75,zen:[.13,.165,.235],hor:[.35,.41,.5],glow:[.42,.46,.52],envI:1,fog:.024,fogH:.02,storm:1,aurora:0,stars:0,cloud:1,moon:0,exp:1.08,snowCol:[.52,.6,.72]},spring:{sun:[138,33],sunCol:[1,.92,.76],sunI:3.9,zen:[.13,.32,.66],hor:[.6,.74,.88],glow:[.98,.92,.8],envI:.85,fog:.0021,fogH:.05,storm:0,aurora:0,stars:0,cloud:.42,moon:0,exp:.98,snowCol:[.42,.46,.36]},eve:{sun:[242,9],sunCol:[1,.66,.36],sunI:3.5,zen:[.11,.18,.42],hor:[.52,.5,.58],glow:[1.18,.7,.38],envI:.85,fog:.003,fogH:.06,storm:0,aurora:0,stars:.05,cloud:.46,moon:0,exp:1.02,snowCol:[.42,.38,.32]},dawn:{sun:[96,7],sunCol:[1,.66,.44],sunI:3.3,zen:[.12,.2,.42],hor:[.52,.55,.7],glow:[1.15,.7,.46],envI:.85,fog:.0042,fogH:.07,storm:0,aurora:0,stars:.05,cloud:.45,moon:0,exp:.98,snowCol:[.74,.76,.9]}},ov=(e,t,n)=>{let r={};for(let i in e){let a=e[i],o=t[i];r[i]=Array.isArray(a)?a.map((e,t)=>e+(o[t]-e)*n):a+(o-a)*n}return r},sv=Array.from({length:320},(e,t)=>{let n=1-(t+.5)/160,r=Math.sqrt(1-n*n),i=t*2.399963;return[Math.cos(i)*r,n,Math.sin(i)*r]}),cv=2/3*.488603,lv=.25,uv=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function dv(e){let t=new Float32Array(27),n=q.uNoise.value.image.data,r=(e,t,r)=>n[((t*256&255)*256+(e*256&255))*4+r]/255,i=e.sun[0]*Math.PI/180,a=e.sun[1]*Math.PI/180,o=Math.sin(i)*Math.cos(a),s=Math.sin(a),c=-Math.cos(i)*Math.cos(a),l=B(o,c),u=(1-e.moon)*(1-e.storm),d=[0,0,0],f=(e,n,r,i)=>{for(let a=0;a<3;a++){let o=d[a]*i,s=o*.315392*(3*r*r-1)*lv*.315392;t[a]+=o*.282095*.282095-s,t[3+a]+=o*.488603*n*cv,t[6+a]+=o*.488603*r*cv,t[9+a]+=o*.488603*e*cv;let c=lv*1.092548*1.092548*o;t[12+a]+=c*e*n,t[15+a]+=c*n*r,t[18+a]+=s*3,t[21+a]+=c*e*r,t[24+a]+=lv*.546274*.546274*o*(e*e-n*n)}};for(let[t,n,i]of sv){let a=B(t,i)||1,p=Math.min(1,Math.max(0,.5+.5*(t*o+i*c)/(a*l))),m=(p**5*.75+p**1.6*.25)*(1-e.storm),h=Math.max(n,0),g=Math.max(0,t*o+n*s+i*c),_=1-Math.exp(-h*4.2),v=Math.exp(-h*(16-11*e.storm)),y=0,b=0,x=0;if(n>0&&e.cloud>.01){let a=t/(n+.09),o=i/(n+.09),s=r(a*.085+5,o*.085+5,0)*.62+r(a*.31+9,o*.24+9,1)*.28+.05;y=uv(1.02-e.cloud*.78,1.28-e.cloud*.62,s+.22)*uv(0,.14,n)*(.88+.09*e.storm),b=.5}n>.03&&e.aurora>.01&&(x=.2*e.aurora*uv(.03,.28,n));for(let t=0;t<3;t++){let r=e.hor[t]+(e.glow[t]-e.hor[t])*m,i=r+(e.zen[t]-r)*_+e.glow[t]*g**6*.22*u;if(i+=[.3,1,.52][t]*x,y){let n=(e.zen[t]+(e.hor[t]-e.zen[t])*.62)*.92,r=(e.hor[t]+(e.glow[t]-e.hor[t])*(.4+.6*g*g))*1.25;i+=(n+(r-n)*b+e.sunCol[t]*g**10*.35*u*(1-y*.6)-i)*y}i+=(r-i)*v,n<0&&(i=r+(e.snowCol[t]-r)*uv(0,-.18,n)),d[t]=i}f(t,n,i,.03926990625)}for(let t=0;t<3;t++)d[t]=e.sunCol[t]*u*.048;f(o,s,c,1);for(let n=0;n<27;n++)t[n]*=e.envI;return t}var fv=`
varying vec3 vDir; uniform float uAurora, uStars, uCloud, uMoon;
${as}
#include <common>
// 取樣都自己指定細緻度：交給顯示卡自己算的話，驅動會把 if 攤平，白天沒有極光也照樣算完整份（內顯上天空佔滿畫面多 4 毫秒）
float curtain(vec2 p, float L){
  float a = textureLod(uNoise, vec2(p.x * .052 + uTime * .0022, p.y * .012), max(L - 4.27, 0.)).r;
  float r = 1. - abs(a * 2. - 1.); if (r < .52) return 0.; float s = textureLod(uNoise, vec2(p.x * .9 + uTime * .010, p.y * .06), max(L - .15, 0.)).g;
  return pow(r, 9.) * (.55 + .75 * s);
}
void main(){
  vec3 rd = normalize(vDir); vec3 col; float up = max(rd.y, 0.); vec2 bp = rd.xz / (up + .10); vec2 bx = dFdx(bp), by = dFdy(bp);   // 雲、極光共用的平面座標
  vec3 hz = hazeCol(rd);
  col = mix(hz, uZen, 1. - exp(-up * 4.2)); 
  float sd = max(dot(rd, uSunDir), 0.);
  float day = 1. - uMoon;
  col += uGlow * pow(sd, 6.) * .22 * day * (1. - uFog.z) + uSunCol * (pow(sd, 90.) * .45 + pow(sd, 900.) * 2.5) * day * (1. - uFog.z);
  // 星、月
  if (uStars > .01 && rd.y > 0.) {
    vec3 q = rd * 190.; vec3 id = floor(q); float h = fract(sin(dot(id, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    float st = step(.9915, h) * smoothstep(.42, .0, length(fract(q) - .5)); float mag = fract(h * 7919.); 
    col += vec3(.85, .92, 1.) * st * (.25 + 1.9 * mag * mag) * uStars * smoothstep(.02, .3, rd.y) * (.75 + .25 * sin(uTime * (1. + mag * 3.) + h * 900.));
    float mw = textureLod(uNoise, rd.xz / (rd.y + .35) * .22, 0.).r; col += vec3(.05, .065, .11) * smoothstep(.45, .95, mw) * uStars * .5;
  }
  if (uMoon > .01) {
    float m = acos(clamp(dot(rd, uSunDir), -1., 1.)); float disc = smoothstep(.0165, .0150, m);
    vec3 t = normalize(cross(uSunDir, vec3(0, 1, 0))), b = cross(t, uSunDir); vec2 mp = vec2(dot(rd, t), dot(rd, b)) / .0165;
    float mar = textureLod(uNoise, mp * .16 + .37, 0.).r; col = mix(col, vec3(1.25, 1.22, 1.12) * (.62 + .55 * mar), disc * uMoon);
    col += vec3(.30, .42, .62) * (exp(-m * 9.) * .16 + exp(-m * 55.) * .25) * uMoon;
  }
  // 極光：沿視線切多層簾幕
  if (uAurora > .01 && rd.y > .03) {
    vec3 au = vec3(0.); const float n = 14.; float dj = ign(gl_FragCoord.xy), L = log2(max(length(bx), length(by)) * 256. * 3.2 + 1e-5);
    vec2 p0 = rd.xz / (rd.y + .12) * 2.1, sh = vec2(uTime * .0016, 0.), w0 = textureLod(uNoise, (p0 + vec2(1.7, .4)) * .055 + sh, 0.).rg, w1 = textureLod(uNoise, (p0 * 1.575 + vec2(1.7, .4)) * .055 + sh, 0.).rg, w2 = textureLod(uNoise, (p0 * 2.15 + vec2(1.7, .4)) * .055 + sh, 0.).rg;   // 扭曲只取三層，中間用插的
    for (float i = 0.; i < n; i++) {
      float t = (i + dj) / n; vec2 w = t < .5 ? mix(w0, w1, t * 2.) : mix(w1, w2, t * 2. - 1.), p = p0 * (1. + t * 1.15) + vec2(1.7, .4) + (w - .5) * 5.5;
      float c = curtain(p, L); if (c < .003) continue; vec3 k = mix(vec3(.10, 1., .46), vec3(.42, .22, .95), smoothstep(.25, .95, t)); k = mix(k, vec3(.55, 1., .62), exp(-t * 9.) * .6);
      au += k * c * exp(-t * 2.1);
    }
    float reg = smoothstep(.25, .75, textureLod(uNoise, rd.xz / (rd.y + .3) * .10 + uTime * .0007, 0.).g + .18);
    col += au / n * 3.1 * uAurora * reg * smoothstep(.03, .28, rd.y);
  }
  // 雲：兩層，朝陽側亮
  if (uCloud > .01 && rd.y > .0) {
    vec2 p = rd.xz / (rd.y + .09); vec2 w = uWind.xz * uTime * .00035;
    float a = textureGrad(uNoise, p * .085 + w, bx * .085, by * .085).r * .62 + textureGrad(uNoise, p * vec2(.31, .24) + w * 2.1, bx * .3, by * .3).g * .28 + textureGrad(uNoise, p * .95 + w * 3., bx * .95, by * .95).r * .10;
    float c = smoothstep(1.02 - uCloud * .78, 1.28 - uCloud * .62, a + .22) * smoothstep(.0, .14, rd.y);
    float a2 = textureGrad(uNoise, (p + normalize(uSunDir.xz) * .22) * .085 + w, bx * .085, by * .085).r; float lit = clamp((a - a2) * 2.2 + .55, 0., 1.);
    vec3 cc = mix(mix(uZen, uHor, .62) * .92, mix(uHor, uGlow, .4 + .6 * pow(sd, 2.)) * 1.25, lit); cc += uSunCol * pow(sd, 10.) * .35 * day * (1. - c * .6);
    col = mix(col, cc, c * mix(.88, .97, uFog.z));
  }
  col = mix(col, hz, exp(-up * mix(16., 5., uFog.z)));       // 地平線霧
  if (rd.y < 0.) col = hz;
  gl_FragColor = vec4(col, 1.);
  gl_FragColor.rgb += (hash12(gl_FragCoord.xy + fract(uTime)) - .5) * .004;
  #include <tonemapping_fragment>
  gl_FragColor.rgb = scentGrade(gl_FragColor.rgb); 
  #include <colorspace_fragment>
}`,pv=class{r;scene;mesh;sun=new he(0xffffff,3);cur=av.morning;from=this.cur;to=this.cur;t=1;dur=1;A=[];B=[];name=`morning`;constructor(e,t){this.r=e,this.scene=t,this.mesh=new ec(new te(1,32,20),new it({uniforms:{...q},side:1,depthWrite:!1,vertexShader:`varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:fv})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=50,t.add(this.mesh),t.add(this.sun,this.sun.target),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.apply(this.cur),this.A=this.B=dv(this.cur),this.shine(1)}setShadow(e,t){let n=this.sun.shadow;if(this.sun.castShadow=e>0,!e)return;if(n.mapSize.x!==e||!n.map){n.mapSize.set(e,e),n.map?.depthTexture?.dispose(),n.map?.dispose();let t=new c(e,e,{format:tc,generateMipmaps:!1}),r=new ie(e,e,de);r.format=cn,r.compareFunction=515,r.minFilter=r.magFilter=ai,t.depthTexture=r,n.map=t}let r=n.camera;r.left=r.bottom=-t,r.right=r.top=t,r.near=1,r.far=260,r.updateProjectionMatrix()}set(e,t=0){this.name=e,this.from=this.cur,this.to=av[e],this.dur=Math.max(t,.001),this.t=0,this.A=this.now(),this.B=dv(this.to),t||(this.t=1,this.apply(this.to),this.shine(1))}now(){let e=q.uSH.value,t=new Float32Array(27);for(let n=0;n<9;n++)e[n].toArray(t,n*3);return t}shine(e){let{A:t,B:n}=this;q.uSH.value.forEach((r,i)=>r.set(t[i*3]+(n[i*3]-t[i*3])*e,t[i*3+1]+(n[i*3+1]-t[i*3+1])*e,t[i*3+2]+(n[i*3+2]-t[i*3+2])*e))}apply(e){this.cur=e;let t=e.sun[0]*Math.PI/180,n=e.sun[1]*Math.PI/180;q.uSunDir.value.set(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)),q.uSunCol.value.fromArray(e.sunCol),q.uZen.value.fromArray(e.zen),q.uHor.value.fromArray(e.hor),q.uGlow.value.fromArray(e.glow),q.uSnowCol.value.fromArray(e.snowCol),q.uFog.value.set(e.fog,e.fogH,e.storm,0),q.uAurora.value=e.aurora,q.uStars.value=e.stars,q.uCloud.value=e.cloud,q.uMoon.value=e.moon,this.sun.color.fromArray(e.sunCol),this.sun.intensity=e.sunI,q.uEnvI.value=e.envI,this.r.toneMappingExposure=e.exp}update(e,t){if(this.t<1){this.t=Math.min(1,this.t+e/this.dur);let t=this.t*this.t*(3-2*this.t);this.apply(this.t<1?ov(this.from,this.to,t):this.to),this.shine(t)}let n=this.sun.shadow.camera,r=(n.right-n.left)/this.sun.shadow.mapSize.x,i=q.uSunDir.value,a=mv.set(0,1,0).cross(i).normalize(),o=hv.copy(i).cross(a),s=Math.round(t.dot(a)/r)*r,c=Math.round(t.dot(o)/r)*r,l=t.dot(i),u=this.sun.target.position.copy(a).multiplyScalar(s).addScaledVector(o,c).addScaledVector(i,l);this.sun.position.copy(u).addScaledVector(i,130),this.sun.target.updateMatrixWorld()}},mv=new G,hv=new G,gv=64,_v=.15,ey=`
        vec3 hB(vec2 p){ vec2 u = clamp((p + 512.) / 2. - .5, 1., 512. - 2.01); vec2 i = floor(u + .5), a = u - i; vec3 wx = vec3(.5*(.5-a.x)*(.5-a.x), .75-a.x*a.x, .5*(.5+a.x)*(.5+a.x)), wz = vec3(.5*(.5-a.y)*(.5-a.y), .75-a.y*a.y, .5*(.5+a.y)*(.5+a.y));
          vec3 dx = vec3(a.x-.5, -2.*a.x, a.x+.5), dz = vec3(a.y-.5, -2.*a.y, a.y+.5); ivec2 c = ivec2(i); vec3 r = vec3(0.);
          for (int q = 0; q < 3; q++) { vec3 h = vec3(texelFetch(uH, c + ivec2(-1, q-1), 0).r, texelFetch(uH, c + ivec2(0, q-1), 0).r, texelFetch(uH, c + ivec2(1, q-1), 0).r); r += vec3(dot(h, wx) * wz[q], dot(h, dx) * wz[q] / 2., dot(h, wx) * dz[q] / 2.); } return r; }`,ty=class{mesh;mountains;uIce={uCrack:{value:new tr(0,0,0,0)},uHoles:{value:Array.from({length:6},()=>new tr(0,0,0,0))}};constructor(e,t,n=8){let r=[],i=[];for(let e=0;e<n;e++){let t=r.length/3;for(let t=0;t<=gv;t++)for(let n=0;n<=gv;n++)r.push(n-gv/2,e,t-gv/2);for(let n=0;n<gv;n++)for(let r=0;r<gv;r++){if(e>0&&r>=17&&r<47&&n>=17&&n<47)continue;let a=t+n*65+r,o=a+1,s=a+gv+1,c=s+1;r+n&1?i.push(a,s,o,o,s,c):i.push(a,s,c,a,c,o)}}let a=new w;a.setAttribute(`position`,new I(r,3)),a.setAttribute(`normal`,new I(new Float32Array(r.length).map((e,t)=>+(t%3==1)),3)),a.setIndex(i),a.boundingSphere=new ft(new G,1e6);let o=new nn;ca(o,{key:`snow`,uniforms:{...t.uni,...this.uIce,uH:{value:ge},uHN:{value:gt},uSplat:{value:ln}},vertHead:`uniform sampler2D uH, uTrail, uSplat; uniform vec4 uTrailC; varying vec3 vN; ${ey}`,vert:{beginnormal_vertex:`float cell = ${_v} * exp2(position.y); vec2 org = floor(uFocus.xz / (cell * 2.) + .5) * cell * 2.; vec2 gp = position.xz;
          { // 靠外緣漸變到下一圈的格點，接縫不裂
            vec2 e = abs(gp) / ${gv/2}.; float m = clamp((max(e.x, e.y) - .80) / .17, 0., 1.); vec2 odd = fract(gp * .5) * 2.; gp -= odd * m * sign(gp + .001) * 1.; }
          vec2 wxz = org + gp * cell; vec3 hh = hB(wxz); vec3 objectNormal = normalize(vec3(-hh.y, 1., -hh.z)); vN = objectNormal;`,begin_vertex:`vec3 transformed = vec3(wxz.x, hh.x, wxz.y);
          { vec2 tuv = (wxz - uTrailC.xy) * uTrailC.z + .5; vec2 b = abs(tuv - .5); if (position.y < 4. && max(b.x, b.y) < .49) { vec4 t = textureLod(uTrail, tuv, max(0., log2(cell * uTrailC.z / uTrailC.w) + .6)); transformed.y += -t.r * .5 + t.g * .05 * (1. - smoothstep(.05, .35, t.r)); } 
            float rv = textureLod(uSplat, wxz / 1024. + .5, 0.).a; if (rv > .50) { float wd = textureLod(uNoise, wxz * .021, 0.).r - .5, w2 = textureLod(uNoise, wxz * vec2(.11, .05), 0.).g - .5; transformed.y += (wd * .10 + w2 * .035) * smoothstep(.50, .62, rv); } else { transformed.y -= uThaw.y * .30 * smoothstep(.50, .44, rv); if (uWave.y > 0.) { float q = wxz.y - uWave.x + sin(wxz.x * .7) * .8; transformed.y += uWave.y * smoothstep(.50, .44, rv) * (exp(-q * q * .10) + .45 * smoothstep(0., 2., q) * exp(-max(q, 0.) * .06) * (.6 + .4 * sin(q * 1.7 + wxz.x))); } } }`},fragHead:`uniform sampler2D uTrail, uSplat, uHN; uniform vec4 uTrailC, uCrack; uniform vec4 uHoles[6]; varying vec3 vN; float gIce, gWater, gRock, gBare, gRough, gDip, gMelt, gFoam; vec2 gRip; vec3 gWN;
        vec4 nz(vec2 p, float l){ return textureLod(uNoise, p, l); }
        // 岩壁：水平岩層的窄台＋裂縫；兩個方向的投影用細抖動接起來，不會拉絲
        vec3 rockH(vec3 p, float w, float lod){ vec2 a = w > .5 ? vec2(p.x + p.z * .35, p.y) : vec2(p.z - p.x * .35, p.y); vec4 n1 = nz(a * .047, lod - 2.2), n2 = nz(a * vec2(.19, .31), lod); float s = p.y * .30 + n1.r * 2.3 + n2.g * .28, f = fract(s), id = hash12(vec2(floor(s), 3.)); float lg = smoothstep(0., .16, f) * (1. - smoothstep(.62 + id * .3, 1., f)); vec4 n3 = nz(a * vec2(.8, 1.25), lod + 2.); return vec3(lg * .52 + n2.r * .42 - pow(n1.b, 9.) * .9 + n1.g * .5 + n3.r * .13, f, n2.g); }
        // 冰上倒映的天空：和畫出來的天空同一套顏色，不必取樣環境貼圖
        vec3 skyRefl(vec3 r){ float up = max(r.y, 0.); vec3 c = mix(hazeCol(r), uZen, 1. - exp(-up * 4.2)); return c * uEnvI; }`,frag:{map_fragment:`
          vec2 W = vWP.xz; vec3 toC = vWP - cameraPosition; float dist = length(toC); vec3 dpx = dFdx(vWP), dpy = dFdy(vWP); float lw = .25 * log2((dot(dpx.xz, dpx.xz) + 1e-9) * (dot(dpy.xz, dpy.xz) + 1e-9)) + 8.;   // 一個像素蓋住幾公尺（log2），再乘上雜訊貼圖的 256 格
          vec4 sp = texture2D(uSplat, W / 1024. + .5); float n0 = texture2D(uNoise, W * .031).r, n1 = texture2D(uNoise, W * .21).g; gWN = normalize(vN);
          float edge = (sp.a - .5) * 24. + (n1 - .5) * 1.6 + (n0 - .5) * 1.2; gIce = 1. - smoothstep(-.6, .5, edge); gWater = 0.; gRough = .82; gBare = 0.; gFoam = 0.; gRip = vec2(0.); float blown = 0.; vec3 ice = vec3(0.);
          if (gIce > .003) { // 冰面：被風吹開的黑冰與雪斑
            float thin = sp.b; blown = smoothstep(.44, .60, nz(W * vec2(.052, .030), lw - 4.7).r * .72 + nz(W * vec2(.31, .19), lw - 2.1).g * .28 + smoothstep(-5., -.5, edge) * .35 - thin * .75);
            vec2 cw = W * .16 + (nz(W * .07, lw - 3.8).rg - .5) * .7; float cr = pow(nz(cw, lw - 2.6).b, 24.) + pow(nz(cw * 2.7 + .4, lw - 1.2).b, 30.) * .5, bub = smoothstep(.70, .82, nz(W * .9, lw - .2).r) * .10;
            ice = mix(vec3(.050, .105, .135), vec3(.012, .030, .045), smoothstep(.1, .8, thin)); ice = mix(ice, vec3(.42, .55, .62), clamp(cr * 1.5 + bub, 0., .75) * (1. - thin * .55)); ice += vec3(.03, .06, .07) * n0;
            if (uCrack.z > .01) { float d = length(W - uCrack.xy), a = atan(W.y - uCrack.y, W.x - uCrack.x), rr = uCrack.z * 2.6, sp1 = abs(fract(a * 1.432 + nz(W * .5, 0.).r * .5) - .5), ln = smoothstep(.055 / max(d, .25), .0, abs(sp1 - .25)) + smoothstep(.05, .0, abs(fract(d * 1.1 + n1 * .8) - .5)) * step(.3, nz(W * .3, 0.).r); ice = mix(ice, vec3(.85, .93, .97), clamp(ln, 0., 1.) * smoothstep(rr, rr * .4, d)); }
            for (int i = 0; i < 6; i++) { vec4 h = uHoles[i]; if (h.z <= 0.) continue; float d = length(W - h.xy) + (nz(W * .35 + h.xy, 0.).r - .5) * 1.1; float k = smoothstep(h.z + .06, h.z - .06, d); gWater = max(gWater, k); blown = max(blown, smoothstep(h.z + .5, h.z + .1, d) * .9 * (1. - k)); }
            float foam = 0.; vec2 rip = vec2(0.); if (uThaw.y > .001) { // 河開了：從河心往兩岸化開，水往下游（-z）流，急的地方起白沫
              float op = smoothstep(-.03, .05, uThaw.y * 1.12 - .06 - nz(W * .12, lw - 3.).r * .42 - smoothstep(-3.4, -.3, edge) * .45 * (1. - uThaw.y)); vec2 Q = vec2(W.x - (62. * sin(W.y / 168.) + 27. * sin(W.y / 73. + 1.)), W.y + uFlow.x);
              float sh0 = smoothstep(-2.6, -.2, edge); foam = smoothstep(.60 - uFlow.y * .16, .80, nz(vec2(Q.x * .23, Q.y * .052), lw - 2.4).r * .62 + nz(vec2(Q.x * .61, Q.y * .27), lw - .9).g * .42 + sh0 * .10) * (.35 + .65 * uFlow.y); if (uWave.y > 0.) { float q = W.y - uWave.x + sin(W.x * .7) * .8; foam = max(foam, uWave.y * (smoothstep(-3., 0., q) * exp(-max(q, 0.) * .22)) * smoothstep(.25, .6, n1 + .2)); } rip = (textureLod(uND, vec2(Q.x * .17, Q.y * .083), max(0., lw - 2.6)).rg - .5) * 1.1 + (textureLod(uND, Q * .47 + .3, max(0., lw - 1.1)).ba - .5) * .6;
              gWater = max(gWater, op); blown *= 1. - op; foam *= op; }
            ice = mix(ice, mix(vec3(.004, .012, .018), vec3(.016, .040, .040) + n0 * vec3(.010, .016, .012), min(1., uThaw.y * 3.)), gWater); ice = mix(ice, vec3(.60, .67, .70), foam * .85); gRip = rip; gFoam = foam; gRough = mix(mix(.16, .34, n1), .04, gWater); gBare = gIce * (1. - blown * (1. - gWater)); }
          float snowy = max(1. - gIce, blown * gIce * (1. - gWater));
          vec3 snow = vec3(.86, .885, .925) * (.94 + .08 * n0); snow = mix(snow, vec3(.70, .755, .84), sp.r * .55);     // 樹下較暗、帶藍
          float tr = 0.; vec2 tg = vec2(0.); { vec2 tuv = (W - uTrailC.xy) * uTrailC.z + .5, tb = abs(tuv - .5); float ti = 1. - smoothstep(.44, .49, max(tb.x, tb.y));
            if (ti > 0.) { float e = uTrailC.w * .75, l = max(0., lw - 8. + log2(uTrailC.z / uTrailC.w)); vec2 a = textureLod(uTrail, tuv + vec2(0., -e), l).rg, b = textureLod(uTrail, tuv + vec2(.866 * e, .5 * e), l).rg, c = textureLod(uTrail, tuv + vec2(-.866 * e, .5 * e), l).rg;   // 三個點就能定出這裡往哪邊斜
              vec3 h = vec3(a.x - a.y * .35, b.x - b.y * .35, c.x - c.y * .35); tr = (a.x + b.x + c.x) * .3333 * ti; tg = vec2((h.y - h.z) * 1.54, (h.y + h.z - 2. * h.x) * .889) * ti; } }
          gDip = tr; tg *= 1. - .62 * smoothstep(.25, .85, tr); snow = mix(snow, vec3(.52, .62, .78), clamp(tr * 1.05, 0., .55)); gMelt = 0.; vec2 gb = vec2(0.);
          if (uThaw.x > .001) { float left = snowLeft(W, sp.r, lw); gMelt = 1. - left; if (left < .995) { // 雪化開的地面：乾草、新草、濕泥、樹下的苔
              vec2 Wr = mat2(.82, .57, -.57, .82) * W; float g0 = nz(W * .047, max(0., lw - 4.4)).g, g1 = nz(W * .93, max(0., lw - .1)).r, g2 = nz(Wr * vec2(2.9, 1.15), max(0., lw + 1.5)).g, g3 = nz(Wr * .163, max(0., lw - 2.6)).r, wet = smoothstep(4.5, .5, edge) * .7 + left * .5; g1 = g1 * .5 + g2 * .5;
              vec3 gr = mix(mix(vec3(.175, .130, .066), vec3(.315, .245, .130), g1), mix(mix(vec3(.050, .088, .020), vec3(.078, .112, .022), g3), mix(vec3(.140, .205, .048), vec3(.225, .240, .070), g3), g1), smoothstep(.20, .80, uThaw.z * .95 + (g0 * .55 + g3 * .45) * .8 - .36)); gr = mix(gr, mix(vec3(.050, .045, .024), vec3(.085, .105, .040), g1), sp.r * .75);
              gr = mix(gr, mix(vec3(.052, .038, .026), vec3(.110, .082, .056), g1), smoothstep(.60, .78, g3 * .55 + g0 * .25 + g1 * .20 + wet * .26 - uThaw.z * .13)); gr *= (1. - wet * .28) * (1. - tr * .4); snow = mix(gr, snow, left); gb = (textureLod(uND, W * .93, max(0., lw - .1)).rg - .5) * 1.1 + (textureLod(uND, Wr * .163, max(0., lw - 2.6)).rg - .5) * .5; } }
          
          gRock = 0.; vec3 rN = gWN;
          if (gWN.y < .95) { // 陡坡露岩：山腰以上、或谷壁
            vec2 q = textureLod(uHN, W / 1024. + .5, 0.).rg * 2. - 1.; vec3 wn1 = max(abs(W.x), abs(W.y)) < 510. ? vec3(q.x, sqrt(max(.01, 1. - dot(q, q))), q.y) : gWN; float w = wn1.z * wn1.z / max(1e-4, wn1.x * wn1.x + wn1.z * wn1.z) + (ign(gl_FragCoord.xy) - .5) * .5, lod = log2(max(length(dpx), length(dpy)) * 256. * .31 + 1e-4); vec3 r0 = rockH(vWP, w, lod); 
              float st1 = nz(vec2(W.x + W.y * .4, vWP.y * 1.7) * .017, max(0., lod - 4.)).r, rk = smoothstep(.86, .66, wn1.y + (st1 - .5) * .40 + (r0.z - .5) * .20) * max(smoothstep(16., 34., vWP.y), smoothstep(.72, .56, wn1.y)); 
              float ledge = smoothstep(.80, .97, r0.y + (r0.z - .5) * .5) * smoothstep(.36, .60, nz((W + vWP.y * .7) * .043, max(0., lod - 2.)).g) * smoothstep(.10, .42, wn1.y + r0.z * .3); rk *= 1. - ledge * .92; gRock = rk;
              if (rk > .01) { rN = wn1; if (dist < 150.) { float hx = rockH(vWP + dpx, w, lod).x - r0.x, hy = rockH(vWP + dpy, w, lod).x - r0.x; vec3 R1 = cross(dpy, wn1), R2 = cross(wn1, dpx); float det = dot(dpx, R1); rN = normalize(abs(det) * wn1 - sign(det) * 1.15 * (hx * R1 + hy * R2)); }
                vec3 rc = mix(vec3(.105, .108, .122), vec3(.30, .285, .27), clamp(r0.x * .85 + (st1 - .5) * .8, 0., 1.)); rc = mix(rc, vec3(.23, .185, .15), smoothstep(.52, .70, st1) * .5); snow = mix(snow, rc, rk * .95); } }
          diffuseColor.rgb = mix(ice, snow, snowy); 
          { // 風吹出來的雪紋：直接拿斜率貼圖，越遠用越模糊的那一層
            float le = log2(.1 + dist * .012); vec2 g = vec2(0.); if (gMelt < .97) g = textureLod(uND, W * vec2(.105, .047), le + 4.3).ba * vec2(.055 * .105, .055 * .047) + textureLod(uND, W * vec2(.37, .22) + .3, le + 6.2).rg * vec2(.020 * .37, .020 * .22) + textureLod(uND, W * 1.7, le + 8.8).ba * (.0035 * 1.7) - vec2(.5) * vec2(.055 * .105 + .020 * .37 + .0035 * 1.7, .055 * .047 + .020 * .22 + .0035 * 1.7);
            g *= 48. * (snowy * (1. - gMelt * .8) * 1.25 + .06); g -= tg * (.5 / (2. * uTrailC.w / uTrailC.z)) * snowy * 1.1; g += gb * gMelt * snowy; gWN = normalize(gWN + vec3(-g.x, 0., -g.y));
            if (gWater > .1) { vec2 r = uThaw.y > .001 ? gRip * (1.4 + uFlow.y) : nz(W * .6 + uTime * .03, 0.).rg - .5; gWN = normalize(vec3(r.x * .15, 1., r.y * .15)); } if (gRock > .01) gWN = normalize(mix(gWN, rN, gRock)); }`,normal_fragment_begin:``,normal_fragment_maps:``,lights_fragment_begin:`
          { vec3 V = -toC / dist, L = uSunDir, sun = SUN, dif = diffuseColor.rgb; float sh = sunSh(), nl = dot(gWN, L), spark = snowy * (1. - gRock) * (1. - gMelt); if (uHawk.w > .01) { vec2 q = W - uHawk.xy; float cs = cos(uHawk.z), sn = sin(uHawk.z); q = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs); float wing = smoothstep(.22, -.05, abs(q.y + abs(q.x) * .22) - .30 * (1. - abs(q.x) * .55)) * smoothstep(1.75, 1.45, abs(q.x)), body = smoothstep(.25, -.05, length(q * vec2(4.2, 1.15) - vec2(0., .1)) - .95); sh *= 1. - max(wing, body) * uHawk.w * .85; } vec3 H = normalize(L + V); float nh = max(dot(gWN, H), 0.), nv = max(dot(gWN, V), .02);
            // 雪的次表面散射：逆光面不死黑，帶冷藍
            float wrap = max(0., (nl + .45) / 1.45) - max(0., nl); vec3 lit = sun * dif * (RECIPROCAL_PI * max(nl, 0.) * sh + vec3(.22, .34, .55) * (wrap * spark * .55 * (.35 + .65 * sh)));
            // 粗糙的雪面逆著光也有一層薄薄的亮
            float vh = 1. - max(dot(V, H), 0.), v2 = vh * vh, fr = .04 + .96 * v2 * v2 * vh; { float a = .67, q = nh * nh * (a * a - 1.) + 1.; lit += sun * (a * a * RECIPROCAL_PI / (q * q) * .25 / max(mix(nv * max(nl, 0.), 1., .28), .1) * fr * max(nl, 0.) * sh * spark); }
            vec3 amb = skyAmb(gWN) * (dif + .02) * (1. - clamp(gDip * .42 + sp.r * .22, 0., .7));
            if (gBare > .003) { // 裸冰與水：倒映天空，太陽拉出一道亮
              float a = max(gRough * gRough, .004), q = nh * nh * (a * a - 1.) + 1., F = .04 + .96 * pow(1. - nv, 5.) * (1. - gRough * .7); F *= 1. - gFoam * .9; amb += skyRefl(reflect(-V, gWN)) * F * gBare; lit += sun * min(a * a * RECIPROCAL_PI / (q * q) * .25 / max(nv * max(nl, .05), .05), 60.) * fr * max(nl, 0.) * sh * gBare; }
            if (dist < 26. && spark > .1) { vec2 sc = W * 58., id = floor(sc); float r = hash12(id); if (r > .88) { // 細碎冰晶閃點
              vec3 fn = normalize(vec3(hash12(id + 7.1) - .5, 1.05, hash12(id + 3.7) - .5)); lit += sun * (pow(max(dot(fn, H), 0.), 900.) * smoothstep(.5, .1, length(fract(sc) - .5)) * 9. * spark * sh * smoothstep(26., 8., dist)); } }
            reflectedLight.directDiffuse = lit; reflectedLight.indirectDiffuse = amb; }`}}),this.mesh=new ec(a,o),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,e.add(this.mesh),this.mountains=this.makeMountains(),e.add(this.mountains)}makeMountains(){let e=[],t=[],n=[];for(let n=0;n<13;n++)for(let r=0;r<220;r++){let i=n/12,a=560+i*2100,o=r/220*Math.PI*2,s=Math.cos(o)*a,c=Math.sin(o)*a,l=-30+Math.sin(Math.PI*Math.min(1,i*1.08+.04))**.9*(120+640*((e,t)=>{let n=0,r=.5,i=e;for(let e=0;e<5;e++)n+=(1-Math.abs(2*lo(s*i+t,c*i-t,1)-1))*r,r*=.5,i*=2.1;return n})(1/900,40)**2.1)*(.62+.5*lo(Math.cos(o)*2+5,Math.sin(o)*2+5,2));e.push(s,l,c),t.push(1,1,1)}for(let e=0;e<12;e++)for(let t=0;t<220;t++){let r=e*220+t,i=e*220+(t+1)%220;n.push(r,i,r+220,i,i+220,r+220)}let r=new w;r.setAttribute(`position`,new I(e,3)),r.setIndex(n),r.computeVertexNormals();let i=ca(new nn,{key:`mount`,noFog:!0,frag:{map_fragment:`float mt = texture2D(uNoise, vWP.xz * .0021 + vWP.y * .0013).r, m2 = texture2D(uNoise, vec2(vWP.x + vWP.z, vWP.y * 2.2) * .0065).g; vec3 fnv = normalize(cross(dFdx(vWP), dFdy(vWP))); float slope = abs(fnv.y); float rock = smoothstep(.86, .60, slope + (m2 - .5) * .55 + (mt - .5) * .25); float forest = smoothstep(150., 60., vWP.y + mt * 80.) * smoothstep(.35, .6, m2 + .15);
        diffuseColor.rgb = mix(vec3(.80, .85, .93), vec3(.17, .18, .22), rock * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.06, .09, .10), forest * .8); { float lo = smoothstep(230., 90., vWP.y + mt * 90. + m2 * 40.) * uThaw.x; diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.10, .125, .055), vec3(.055, .085, .045), forest), lo * (1. - rock * .7)); }`,tonemapping_fragment:`{ vec3 rd = normalize(vWP - cameraPosition); float L = length(vWP - cameraPosition); float f = 1. - exp(-L * .00042 * (1. + uFog.x * 120.)); f = max(f, exp(-max(vWP.y, 0.) * .012) * .75); f = mix(f, 1., uFog.z); gl_FragColor.rgb = mix(gl_FragColor.rgb, hazeCol(rd), f); }
#C
 gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);`}});i.side=2;let a=new ec(r,i);return a.frustumCulled=!1,a}},ny=(e=0,t=0,n=0)=>new G(e,t,n),ry=class{p=[];n=[];u=[];c=[];i=[];v(e,t,n,r,i=0,a=0){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.u.push(n,r),this.c.push(i,a),this.p.length/3-1}geo(){let e=new w;return e.setAttribute(`position`,new I(this.p,3)),e.setAttribute(`normal`,new I(this.n,3)),e.setAttribute(`uv`,new I(this.u,2)),e.setAttribute(`aS`,new I(this.c,2)),e.setIndex(this.i),e}tube(e,t,n,r,i,a=1,o=0,s=0){let c=t.clone().sub(e).normalize(),l=c.clone().cross(Math.abs(c.y)>.9?ny(1,0,0):ny(0,1,0)).normalize(),u=c.clone().cross(l),d=this.p.length/3,f=e.distanceTo(t);for(let[c,d,p,m]of[[e,n,0,o],[t,r,1,s]])for(let e=0;e<=i;e++){let t=e/i*Math.PI*2,n=l.clone().multiplyScalar(Math.cos(t)).addScaledVector(u,Math.sin(t));this.v(c.clone().addScaledVector(n,d),n,e/i*2,p*f*a,m,1)}for(let e=0;e<i;e++){let t=d+e,n=d+e+i+1;this.i.push(t,t+1,n,t+1,n+1,n)}}};function iy(e,t){let n=t,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=new ry,a=e?11:21,o=e?4:5;i.tube(ny(0,-.05,0),ny(0,.97,0),.0155,.002,e?4:7,6,0,.5);for(let t=0;t<a;t++){let n=(t/(a-1))**.92,s=.085+n*.875,c=(.215*(1-n)**.72+.018)*(t===0?.8:1)*(e?1.12:1);for(let a=0;a<o;a++){let l=(a+r()*.55+t*.618)/o*Math.PI*2,u=c*(.78+r()*.4),d=.1+(1-n)*.52+r()*.14-(n>.85?.7:0),f=Math.cos(l),p=Math.sin(l),m=u*(e?.52:.46),h=(e,t,n)=>{let r=e*u;return ny(f*r-p*t*m,s+.02-r*d*(.65+.5*e)-Math.abs(t)*m*.42-n,p*r+f*t*m)},g=(e,t)=>ny(f*(.55+e*.4)-p*t*.7,.62,p*(.55+e*.4)+f*t*.7).normalize(),_=e?1:2,v=[];for(let e=0;e<=_;e++){let t=e/_;v.push([-1,0,1].map(e=>i.v(h(t,e,0),g(t,e),Math.max(.02,t),.5+e*.5,.35*t*(1-n*.3)+n*.6,0)))}for(let e=0;e<_;e++)for(let t=0;t<2;t++){let n=v[e][t],r=v[e][t+1],a=v[e+1][t],o=v[e+1][t+1];i.i.push(n,a,r,r,a,o)}}}return i.geo()}function ay(e,t){let n=t,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=new ry,a=[],o=0,s=0;for(let e=0;e<=6;e++)a.push(ny(o,e/6*.95-(e?0:.03),s)),o+=(r()-.5)*.035,s+=(r()-.5)*.035;for(let t=0;t<6;t++)i.tube(a[t],a[t+1],.012*(1-t/7),.012*(1-(t+1)/7),e?4:6,5,t/6*.4,(t+1)/6*.4);let c=e?9:17;for(let t=0;t<c;t++){let n=.3+.66*t/c+r()*.03,o=Math.min(5,Math.floor(n*6)),s=a[o].clone().lerp(a[o+1],n*6-o),l=t*2.4+r(),u=.55+r()*.5,d=(.3-.16*n)*(.8+r()*.5),f=ny(Math.cos(l),u,Math.sin(l)).normalize();e||i.tube(s,s.clone().addScaledVector(f,d*.45),.0045*(1.2-n*.7),.0018,3,5,.3,.5);for(let t=0;t<(e?1:2);t++){let e=f.clone().cross(ny(Math.cos(l+1+t*1.5),.3,Math.sin(l+1+t*1.5))).normalize().multiplyScalar(d*.5),n=e.clone().cross(f).normalize();n.y<0&&n.negate(),n.y+=.5,n.normalize();let r=s.clone().addScaledVector(f,d*1.05),a=i.v(s.clone().sub(e),n,.02,0,.3,0),o=i.v(s.clone().add(e),n,.02,1,.3,0),c=i.v(r.clone().sub(e),n,1,0,.8,0),u=i.v(r.clone().add(e),n,1,1,.8,0);i.i.push(a,c,o,o,c,u)}}return i.geo()}function oy(e){let t=new mi(1,3),n=t.attributes.position,r=e*7.3;for(let e=0;e<n.count;e++){let t=ny(n.getX(e),n.getY(e),n.getZ(e)),i=.62+.62*lo(t.x*1.1+r+t.y,t.z*1.1+r-t.y*.7,3)+.1*us(t.x*5+r,t.z*5+t.y*4),a=Math.min(1,Math.abs(t.x*.6+t.z*.8)>.72?.86:1);t.multiplyScalar(i*a),t.y*=.72,n.setXYZ(e,t.x,t.y,t.z)}let i=new Map;t.computeVertexNormals();let a=t.attributes.normal,o=e=>`${n.getX(e).toFixed(3)},${n.getY(e).toFixed(3)},${n.getZ(e).toFixed(3)}`;for(let e=0;e<n.count;e++){let t=o(e),n=i.get(t)||ny();n.x+=a.getX(e),n.y+=a.getY(e),n.z+=a.getZ(e),i.set(t,n)}for(let e=0;e<n.count;e++){let t=i.get(o(e)).clone().normalize();a.setXYZ(e,t.x,t.y,t.z)}return t}var sy=48;function cy(e){let t=e.attributes.position,n=new Float32Array(sy);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e);if(i<-.3||i>.34)continue;let o=Math.round((Math.atan2(r,a)/6.28318+1)*sy)%sy,s=B(r,a);for(let e of[o,(o+1)%sy,(o+sy-1)%sy])n[e]=Math.max(n[e],s*(e===o?1:.97))}return n}var ly=(e,t,n)=>e.rim?e.rim[Math.round(((Math.atan2(t,n)-e.yaw)/6.28318+3)*sy)%sy]*e.s:e.r,uy=`{ vec4 rt = instanceMatrix * vec4(0., 0., 0., 1.); float w = length(uWind.xz); vec2 wd = uWind.xz / max(w, .01); float ph = dot(rt.xz, wd) * .11; float g = sin(uTime * 1.15 - ph) * .5 + sin(uTime * 2.7 - ph * 2.3 + rt.x) * .25 + .55; float a = aS.x * (min(w, 16.) * .0011 * g + uShake.z * smoothstep(uShake.w, uShake.w * .4, length(rt.xz - uShake.xy)) * .19 * sin(uTime * 13.)); float fl = aS.x * sin(uTime * 7. + position.x * 40. + position.z * 31. + rt.z) * min(w, 16.) * .00028; mat3 im = mat3(instanceMatrix); vec3 lw = vec3(wd.x, 0., wd.y) * im / dot(im[1], im[1]) * length(im[1]); transformed += lw * a + vec3(fl, fl * .6, fl); }`,dy=(e,t)=>{e.count=t,e.visible=t>0;let n=e.instanceMatrix;n.clearUpdateRanges(),t&&(n.addUpdateRange(0,t*16),n.needsUpdate=!0)},fy=new dr,py=new F,my=new G(0,1,0),hy=new G,gy=new G,_y=new ft,e2=new en({colorWrite:!1,depthWrite:!1}),t2=[],n2=class{scene;r;trees=[];grid=new Map;rocks=[];near=[];mid=[];far=[];rockM=[];rockL=[];grass;timer=0;sorted=[];dist={near:34,mid:95,far:420,shadow:40};density=1;last=ny(1e9,0,0);cast=[];castR=[];pool=[];seen=[];uLod={value:new tr};constructor(e,t){this.scene=e,this.r=t}async plant(e){let t=this.r,n=this.scene;await this.scatter(),await on(),await this.bakeShade();let r=!!t.getContextAttributes()?.antialias,i=(e,t,n,i)=>ca(new nn({map:e,side:2,alphaTest:n===`birch`?0:.42}),{key:n,uniforms:{uBark:{value:t}},vertHead:`attribute vec2 aS; varying float vK, vCut, vBare, vNr; uniform vec4 uBare[3];`,vert:{begin_vertex:`#C
 vK = aS.y; ${uy} vBare = 0.; for (int i = 0; i < 3; i++) vBare = max(vBare, uBare[i].z * step(length(instanceMatrix[3].xz - uBare[i].xy), .5));
        { vec2 q = instanceMatrix[3].xz - cameraPosition.xz; vNr = length(q) < max(length(uFocus.xz - cameraPosition.xz), length(uFocus2.xz - cameraPosition.xz)) + length(instanceMatrix[1].xyz) * .4 ? 1. : 0.; vCut = smoothstep(1.3, 2.3, length(q)); for (int i = 0; i < 2; i++) { vec2 ax = (i == 0 ? uFocus.xz : uFocus2.xz) - cameraPosition.xz; float L = max(length(ax), .01), al = dot(q, ax / L); if (al > -.6 && al < L - .3) vCut = min(vCut, smoothstep(.75, 1.35, length(q - ax / L * al))); } }   // 樹幹擋在視線上：整棵退掉，不留浮在空中的枝葉`},fragHead:`uniform sampler2D uBark; varying float vK, vCut, vBare, vNr;`,frag:{map_fragment:`if (vNr > .5) { vec3 q = vWP - cameraPosition; float cut = 1.; for (int i = 0; i < 2; i++) { vec3 ax = (i == 0 ? uFocus : uFocus2) + vec3(0., .7, 0.) - cameraPosition; float L = length(ax), al = dot(q, ax / L), pr = length(q - ax / L * al); if (al < L - .4 && al > -1.) cut = min(cut, smoothstep(1.2, 1.4, pr - al * .10)); } cut = min(min(cut, smoothstep(3.0, 3.35, length(q))), vCut); if (cut < .98 && (vK > .5 ? clamp((textureLod(uNoise, vWP.xy * .7 + vWP.z, 1.).r - .5) * 2. + .5, .02, .98) : max(.02, vMapUv.x * .7 + (textureLod(uNoise, vMapUv * vec2(3.1, 1.3), 1.).r - .5) * .7 + .15)) > cut * cut) discard; }   // 鏡頭到頭狼之間保持視線；遠處的樹整段跳過
        vec2 ux = dFdx(vMapUv), uy = dFdy(vMapUv); float px = log2(max(length(ux), length(uy)) * 512. + 1e-6);
        if (vK > .5) { vec4 b = textureGrad(uBark, vMapUv, ux, uy); vec3 wn0 = normalize((vec4(vNormal, 0.) * viewMatrix).xyz); float side = smoothstep(.35, .85, dot(wn0, normalize(vec3(-uWind.x, .35, -uWind.z))) + (textureLod(uNoise, vMapUv * vec2(.3, .12), 0.).r - .5) * 1.1); diffuseColor = vec4(mix(b.rgb * b.rgb * 1.3, vec3(.82, .87, .94), side * ${i.toFixed(2)} * max(0., 1. - uThaw.x * 2.1)), 1.); }
        else { vec2 nj = vec2(0.); if (px < -.6) nj = (textureLod(uNoise, vMapUv * vec2(26., 7.), 0.).rg - .5) * .016 * clamp(-.45 - px, 0., 1.); vec4 t = textureGrad(map, vMapUv + nj, ux, uy); diffuseColor.a = ${n===`birch`?`t.a; float lm = clamp(px * .5, 0., 1.); ${r?`if (t.a < .06) discard; diffuseColor.a = mix(smoothstep(.2, .6, t.a), t.a * 1.15, lm);`:`if (t.a < mix(.42, .06 + .5 * clamp((textureLod(uNoise, vMapUv * vec2(3., 19.) + vWP.xz * .05, 0.).r - .5) * 2.2 + .5, 0., 1.), lm)) discard; diffuseColor.a = 1.;`}`:`t.a * 1.25;`} diffuseColor.rgb = max(t.rgb, vec3(.030, .048, .040)) * (.62 + .38 * smoothstep(.0, .45, vMapUv.x)); diffuseColor.rgb = ${n===`birch`?`mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 1.25, .45) + vec3(.02, .05, .0), uThaw.z * .75)`:`thawed(diffuseColor.rgb, max(vBare * .9, min(1., uThaw.x * 2.1) * .94))`}; }`,normal_fragment_begin:`vec3 normal = normalize(vNormal);`,lights_fragment_end:`{ vec3 Vw = normalize(vWP - cameraPosition); float bk = max(dot(Vw, uSunDir), 0.); reflectedLight.directDiffuse += SUN * diffuseColor.rgb * (bk * bk * bk * .30 * (1. - vK)); }`}}),a=i(e.spruce,e.bark,`spruce`,.85),o=i(e.twigs,e.birch,`birch`,.55);o.alphaToCoverage=r;let s=[a,a,o],c=e=>this.trees.filter(t=>t.kind===e).length,l=e=>{let t=new y({depthPacking:h,map:e,alphaTest:.4,side:2});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aS; varying float vK;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vK = aS.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vK;`).replace(`#include <map_fragment>`,`if (vK < .5) diffuseColor.a = texture2D(map, vMapUv).a * 1.25;`)},t},u=l(e.spruce),d=l(e.twigs),f=e=>new en({map:e,alphaTest:.4,side:2,colorWrite:!1,depthWrite:!1}),p=f(e.spruce),m=f(e.twigs);for(let e=0;e<3;e++){let t=e<2?iy(0,11+e*37):ay(0,5),r=e<2?iy(1,11+e*37):ay(1,5),i=c(e),a=new sn(t,s[e],Math.min(i,120)),o=new sn(r,s[e],Math.min(i,500)),l=new sn(r,e<2?p:m,Math.min(i,160));l.castShadow=!0,l.customDepthMaterial=e<2?u:d,a.receiveShadow=!0,o.receiveShadow=!0,a.renderOrder=-8,o.renderOrder=-6;for(let e of[a,o,l])e.frustumCulled=!1,e.count=0,e.instanceMatrix.setUsage(fo);n.add(a,o),ma(n).add(l),this.near.push(a),this.mid.push(o),this.cast.push(l);let f=(await U(0),await this.impostor(t,s[e],e)),h=new sn(new st(1,1).translate(0,.5,0),f,i);h.frustumCulled=!1,h.renderOrder=-2;{let t=0;for(let n of this.trees)n.kind===e&&(fy.makeScale(n.yaw>3.14?-n.s:n.s,n.s,n.s),fy.setPosition(n.x,n.y,n.z),h.setMatrixAt(t++,fy))}n.add(h),this.far.push(h),await U()}return await U(0),this.makeRocks(),await U(0),this.makeGrass(e.grass),this}async impostor(e,t,n){let r=n<2?.27:.32,i=i=>{let a=new c(256,512,{type:i?H:me,format:i?fs:un,depthBuffer:!0,generateMipmaps:!0,minFilter:oo}),o=new ta,s=new d(-r,r,1,-0,-2,2),l=new it({side:2,uniforms:{map:{value:t.map},bk:{value:null}},vertexShader:`attribute vec2 aS; varying vec2 u; varying vec3 n; varying float k; void main(){ u = uv; n = normal; k = aS.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D map; varying vec2 u; varying vec3 n; varying float k; void main(){ vec4 t = k > .5 ? vec4(${n<2?`.10,.075,.06`:`.60,.58,.56`}, 1.) : texture2D(map, u); if (t.a < .35) discard; vec3 N = normalize(n); ${i?`gl_FragColor = vec4(N.xy * .5 + .5, 0., 1.);`:`gl_FragColor = vec4(t.rgb * (k > .5 ? 1. : .62 + .38 * smoothstep(0., .45, u.x)), 1.);`} }`});o.add(new ec(e,l));let u=this.r.getRenderTarget();return this.r.setRenderTarget(a),this.r.setClearColor(i?8421631:n<2?9083304:4998208,0),this.r.clear(),this.r.render(o,s),this.r.setRenderTarget(u),a.texture},a=i(0);await U(8);let o=i(1),s=!!this.r.getContextAttributes()?.antialias;return ca(new nn({side:2,alphaToCoverage:n===2&&s}),{key:`imp`+(n<2?0:1),uniforms:{uC:{value:a},uN:{value:o},uLod:this.uLod},vertHead:`varying vec2 vQ; varying mat3 vB; uniform vec4 uLod;`,fragHead:`uniform sampler2D uC, uN; varying vec2 vQ; varying mat3 vB;`,vert:{begin_vertex:`vec3 c0 = instanceMatrix[3].xyz; float S = length(instanceMatrix[1].xyz); vec3 vd = cameraPosition - c0; vd.y = 0.; vd = normalize(vd); vec3 rt = vec3(vd.z, 0., -vd.x); float fl = instanceMatrix[0].x < 0. ? -1. : 1.; vQ = uv; if (fl < 0.) vQ.x = 1. - vQ.x; vB = mat3(rt * fl, vec3(0., 1., 0.), vd); vec3 transformed = vec3(0.);`,project_vertex:`vec4 mvPosition = viewMatrix * vec4(c0 + rt * position.x * S * ${(r*2).toFixed(3)} + vec3(0., position.y * S, 0.), 1.); gl_Position = projectionMatrix * mvPosition; { float ld = length(c0.xz - uLod.xy); if (ld < uLod.z || ld > uLod.w) gl_Position = vec4(0., 0., 2., 1.); } vec4 worldPosition = vec4(c0 + vec3(0., position.y * S * .6, 0.), 1.); transformed = vec3(0.);`,worldpos_vertex:``},frag:{map_fragment:`vec4 t = texture2D(uC, vQ); float mip = clamp(length(fwidth(vQ)) * 90., 0., 1.); ${n<2?`if (t.a < mix(.42, .30, mip)) discard;`:s?`if (t.a < .06) discard; diffuseColor.a = t.a;`:`if (t.a < .08 + .5 * clamp((texture2D(uNoise, vQ * vec2(9., 7.) + vB[2].xz).r - .5) * 2.2 + .5, 0., 1.)) discard;`} diffuseColor.rgb = ${n<2?`thawed(t.rgb, min(1., uThaw.x * 2.1) * .94)`:`t.rgb / max(t.a, .4) * 2.1 * mix(vec3(1.), vec3(1.05, 1.3, .5), uThaw.z * .75)`};`,normal_fragment_begin:`vec3 tn = vec3(texture2D(uN, vQ).rg * 2. - 1., 0.); tn.z = sqrt(max(0., 1. - dot(tn.xy, tn.xy))); vec3 normal = normalize((viewMatrix * vec4(vB * normalize(tn + vec3(0., 0., .35)), 0.)).xyz); `}})}async scatter(){let e=(e,t)=>{for(let[n,r,i]of[[-208,-150,15],[-150,-66,9],[-262,22,12],[-128,104,17],[-108,236,66],[-66,338,13],[168,318,16],[186,176,25],[-150,275,48],[-50,205,44]])if(B(e-n,t-r)<i*(.8+.4*us(e/7,t/7)))return!1;for(let[n,r,i]of k)if(B(e-n,t-r)<i*.7)return!1;return!(Math.abs(t-326)<26&&os(e,t)<34)};for(let t=-492;t<492;t+=5.4,await U(12))for(let n=-492;n<492;n+=5.4){let r=n+(gi()-.5)*5.4*1.7,i=t+(gi()-.5)*5.4*1.7,a=os(r,i);if(a<5)continue;let o=lo(r/62+11,i/62+4,3),s=B(r*.95,i),c=ds.smoothstep(o,.47,.64)*.74+.025;if(s>330&&(c=Math.max(c,.5)*(1-ds.smoothstep(er(r,i),55,95))),!e(r,i)||gi()>c)continue;let l=lo(r/40+50,i/40,2)>.6&&a<90,u=gi()<.22,d=l?6+gi()*5:u?2+gi()*3.2:8.5+gi()*8.5,f={x:r,z:i,y:W(r,i)-.12,h:d,s:d,yaw:gi()*6.28,kind:l?2:gi()<.5?0:1,r:Math.max(.12,d*.017)};{let e=ue(r,i);if(e.D<e.w+13&&e.s<M-6||e.D<17)continue;let t=B(r-j.x,i-j.z)/j.r;if(t<1.22&&(t<.86||d>5)||B(r+150,i+282)<34*(.7+.6*us(r/9,i/9))||B(r+92,i-22)<30*(.7+.6*us(r/9,i/9)))continue}this.trees.push(f)}pe(),await U(0);for(let e of this.trees){let t=this.key(e.x,e.z);(this.grid.get(t)||this.grid.set(t,[]).get(t)).push(e)}}key(e,t){return Math.floor((e+512)/8)*1e3+Math.floor((t+512)/8)}treeAt(e,t,n){let r=Math.ceil((n+.9)/8);for(let i=-r;i<=r;i++)for(let a=-r;a<=r;a++){let r=this.grid.get(this.key(e+i*8,t+a*8));if(r)for(let i of r){let r=i.x-e,a=i.z-t,o=n+(i.kind<2?.9:.5);if(r*r+a*a<o*o)return!0}}return!1}collide(e,t){let n=!1;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=this.grid.get(this.key(e.x+r*8,e.z+i*8))||t2;for(let r=0;r<a.length;r++){let i=a[r],o=e.x-i.x,s=e.z-i.z,c=t+i.r,l=B(o,s);l<c&&l>1e-4&&(e.x=i.x+o/l*c,e.z=i.z+s/l*c,n=!0)}}let r=this.rocks;for(let i=0;i<r.length;i++){let a=r[i],o=e.x-a.x,s=e.z-a.z;if(Math.abs(o)>t+a.r*1.7||Math.abs(s)>t+a.r*1.7)continue;let c=t+(a.rim?ly(a,o,s)*.95:a.r*.82),l=B(o,s);l<c&&l>1e-4&&(e.x=a.x+o/l*c,e.z=a.z+s/l*c,n=!0)}return n}sight(e,t,n,r,i,a,o){let s=B(r,a),c=this.rocks,l=1;for(let u=0;u<c.length;u++){let d=c[u],f=d.x-e,p=d.z-n,m=s+d.r*1.7;if(f*f+p*p>m*m||f*r+p*a<0)continue;let h=d.s||d.r,g=W(d.x,d.z)+h*.12;for(let s=1;s<=12;s++){let c=s/12;if(c>=l)break;let u=e+r*c-d.x,f=n+a*c-d.z,p=(t+i*c-g)/(h*.95);if(p<1&&B(u,f)<ly(d,u,f)*Math.sqrt(1-Math.max(0,p)**2)+.22){l=Math.max(o,c-.09);break}}}return l}avoid(e,t,n,r,i){let a=0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=this.grid.get(this.key(e+n*i*.6+o*8,t+r*i*.6+s*8))||t2;for(let o=0;o<c.length;o++){let s=c[o],l=s.x-e,u=s.z-t,d=l*n+u*r;if(d<.3||d>i)continue;let f=l*r-u*n;Math.abs(f)<.75+s.r&&(a+=(f>0?-1:1)*(1-d/i)*(1-Math.abs(f)/(.76+s.r)*.5))}}let o=this.rocks;for(let s=0;s<o.length;s++){let c=o[s],l=c.x-e,u=c.z-t,d=l*n+u*r;if(d<.3||d>i+c.r)continue;let f=l*r-u*n;Math.abs(f)<.6+c.r&&(a+=(f>0?-1:1)*1.1*(1-d/(i+c.r)))}return a}between(e,t,n,r){let i=n-e,a=r-t,o=B(i,a)||1,s=i/o,c=a/o,l=0,u=this.trees,d=this.rocks;for(let n=0;n<u.length;n++){let r=u[n],i=r.x-e,a=r.z-t,d=i*s+a*c;d<-5||d>o+1||Math.abs(i*c-a*s)<(r.kind<2?.5+r.h*.16:.6)&&l++}for(let n=0;n<d.length;n++){let r=d[n],i=r.x-e,a=r.z-t,u=i*s+a*c;u>0&&u<o+1&&Math.abs(i*c-a*s)<r.r&&l++}return l}shelter(e,t){let n=q.uWind.value,r=B(n.x,n.z)||1,i=0;for(let a=1;a<=3;a++)for(let o of this.grid.get(this.key(e-n.x/r*a*5,t-n.z/r*a*5))||t2)o.kind<2&&(i+=o.h/45);let a=this.rocks;for(let o=0;o<a.length;o++){let s=a[o],c=s.x-e,l=s.z-t,u=-(c*n.x+l*n.z)/r,d=Math.abs(c*n.z-l*n.x)/r;u>0&&u<s.r*4+2&&d<s.r+.6&&(i+=Math.min(1,s.r*.55))}return Math.min(1,i)}async bakeShade(){let e=(e,t,n,r)=>{let i=(e+512)*.75,a=(t+512)*.75,o=n*.75;for(let e=Math.floor(a-o);e<=a+o;e++)for(let t=Math.floor(i-o);t<=i+o;t++){if(t<0||e<0||t>=768||e>=768)continue;let n=B(t+.5-i,e+.5-a)/o;if(n<1){let i=(e*768+t)*4;da[i]=Math.min(255,da[i]+(1-n*n)*r*255)}}},t=0;for(let n of this.trees)++t&15||await U(12),e(n.x,n.z,n.kind<2?n.h*.2+.8:1.3,n.kind<2?.62:.25);ln.needsUpdate=!0}makeRocks(){let e=[],t=(t,n,r)=>e.push({x:t,z:n,s:r,v:Math.floor(gi()*3)});t(190,190,4.6),t(182.5,192.5,3.4),t(197.5,187,3),t(-268,30,4.2),t(-258,34,2.4),t(-72,346,3.6),t(-62,347,2.9),t(162,326,3.8),t(172,328,3),t(-136,116,2.6);for(let n=0;n<520;n++){let n=(gi()-.5)*860,r=(gi()-.5)*860;os(n,r)<1.5||lo(n/30+70,r/30,2)<.55||e.some(e=>B(e.x-n,e.z-r)<7)||B(n+108,r-236)<62||t(n,r,.35+gi()**3*2.2)}{let t=77,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296,r=(t,r,i)=>e.push({x:t,z:r,s:i,v:Math.floor(n()*3)});for(let t=e.length-1;t>=0;t--){let n=ue(e[t].x,e[t].z);n.D<n.w+3&&e.splice(t,1)}{let e=K(M-26,-15),t=K(M-22,-18.5);r(e.x,e.z,5.2),r(t.x,t.z,3.8)}for(let e=58;e<M-50;e+=15+n()*13){let t=K(e,(n()-.5)*13);r(t.x,t.z,.7+n()*1.1)}for(let e=0;e<46;e++){let e=n()*6.28,t=Math.sqrt(n())*j.r*1.05;t>22&&r(j.x+Math.cos(e)*t,j.z+Math.sin(e)*t,.3+n()**3*2)}}let n=ca(new nn,{key:`rock`,fragHead:`const mat2 RT = mat2(.80, .60, -.60, .80); vec2 rkUV(vec3 p, vec3 n){ float w = smoothstep(.42, .58, abs(n.x) / max(abs(n.x) + abs(n.z), 1e-3)); return mix(vec2(p.x + p.z * .3, p.y * 1.15), vec2(p.z - p.x * .3 + 7.3, p.y * 1.15), step(.5, w)); }
        float rkH(vec2 u, float l){ vec2 a = RT * u, b = RT * a, c = RT * b; float s1 = textureLod(uNoise, a * vec2(.13, .19), l - 2.6).r, s2 = textureLod(uNoise, b * .31 + s1 * .22, l - 1.7).g, s3 = textureLod(uNoise, c * .83 + s2 * .12, l - .3).b, s4 = textureLod(uNoise, a.yx * 2.1, l + 1.).r; float cr = 1. - abs(2. * textureLod(uNoise, b * vec2(.11, .21) + s2 * .10, l - 2.7).b - 1.); return s1 * .42 + s2 * .30 + s3 * .19 + s4 * .09 - pow(cr, 22.) * .34; }`,frag:{map_fragment:`float kd = length(vWP - cameraPosition), kl = log2(kd * .0022 + 1e-3) + 8.; vec3 wn0 = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); vec2 ru = rkUV(vWP, wn0); float r1 = rkH(ru, kl), r2 = textureLod(uNoise, RT * ru * 5.7, kl + 2.5).g, h1 = clamp((r1 - .5) * 2.6 + .5, 0., 1.); vec3 rc = mix(vec3(.085, .085, .095), vec3(.33, .315, .30), h1) * (.80 + .40 * r2); rc = mix(rc, vec3(.36, .36, .27), smoothstep(.60, .74, textureLod(uNoise, ru * .43 + 3.1, kl - 1.2).r) * smoothstep(.42, .62, r2) * .55); float sn = smoothstep(.50, .66, wn0.y + (h1 - .5) * .42 + (r2 - .5) * .16) * (1. - uThaw.x); rc = mix(rc, mix(vec3(.075, .095, .028), vec3(.17, .19, .06), r2), smoothstep(.45, .85, wn0.y + (h1 - .5) * .7) * uThaw.x * .7); diffuseColor.rgb = mix(rc, vec3(.85, .885, .94), sn);`,normal_fragment_maps:`if (kd < 40. && sn < .98) { float e = .035; vec2 g = vec2(rkH(ru + vec2(e, 0.), kl) - r1, rkH(ru + vec2(0., e), kl) - r1) / e; vec3 tx = normalize(cross(vec3(0., 1., .01), wn0)); normal = normalize(normal - (viewMatrix * vec4(tx * g.x + cross(wn0, tx) * g.y, 0.)).xyz * .42 * (1. - sn)); }`}});for(let t=0;t<3;t++){let r=e.filter(e=>e.v===t),i=oy(t+1),a=cy(i),o=new sn(i,n,r.length),s=new dr,c=new F;r.forEach((e,t)=>{let n=(gi()-.5)*.3,r=gi()*6.28;c.setFromEuler(new fe(n,r,(gi()-.5)*.3)),s.compose(ny(e.x,W(e.x,e.z)+e.s*.12,e.z),c,ny(e.s,e.s,e.s)),o.setMatrixAt(t,s),e.s>.5&&this.rocks.push({x:e.x,z:e.z,r:e.s*.86,s:e.s,yaw:r,rim:a})}),o.receiveShadow=!0,o.frustumCulled=!1,o.renderOrder=-7,this.scene.add(o),this.rockM.push(o);let l=new sn(i,e2,40);l.castShadow=!0,l.frustumCulled=!1,l.count=0,ma(this.scene).add(l),this.castR.push(l),this.rockL.push(r.map((e,t)=>({x:e.x,y:W(e.x,e.z),z:e.z,s:e.s,d:0,m:o.instanceMatrix.array.slice(t*16,t*16+16)}))),o.count=0}}makeGrass(e){let t=new ry;for(let e=0;e<3;e++){let n=e/3*Math.PI,r=Math.cos(n)*.5,i=Math.sin(n)*.5,a=ny(0,1,0),o=t.v(ny(-r,-.05,-i),a,0,0,0),s=t.v(ny(r,-.05,i),a,1,0,0),c=t.v(ny(-r,.95,-i),a,0,1,1),l=t.v(ny(r,.95,i),a,1,1,1);t.i.push(o,s,c,s,l,c)}let n=ca(new nn({map:e,side:2,alphaTest:.35}),{key:`grass`,vertHead:`attribute vec2 aS;`,vert:{begin_vertex:`#C
 { vec4 rt = instanceMatrix * vec4(0., 0., 0., 1.); float w = length(uWind.xz); transformed.xz += (uWind.xz / max(w, .1)) * aS.x * min(w, 14.) * .022 * (.7 + .5 * sin(uTime * 3.4 + rt.x * .8 + rt.z) + .25 * sin(uTime * 9. + rt.x * 3.)); }`},frag:{normal_fragment_begin:`vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); `,map_fragment:`#C
 diffuseColor.a *= 1.3; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .86, .93), smoothstep(.35, .0, vMapUv.y) * .7 * (1. - uThaw.x));`}});this.grass=new sn(t.geo(),n,420),this.grass.frustumCulled=!1,this.grass.count=0,this.scene.add(this.grass)}fillGrass(e,t){let n=Math.round(17*this.density),r=i2,i=a2,a=0,o=Math.floor(e/1.9),s=Math.floor(t/1.9);for(let c=-n;c<=n&&a<420;c++)for(let l=-n;l<=n&&a<420;l++){let u=o+l,d=s+c,f=us(u*.73+.5,d*.73+.5),p=us(u*1.7+90.5,d*1.7+33.5),m=(u+f)*1.9,h=(d+p)*1.9;if(lo(m/17+200,h/17,2)<.62||p<.46||B(m-e,h-t)>n*1.9||os(m,h)<1.2)continue;let g=.2+f*.34;i.setFromAxisAngle(o2,f*40),r.compose(s2.set(m,W(m,h)-.04,h),i,c2.set(g,g*(.8+p*.5),g)),this.grass.setMatrixAt(a++,r)}dy(this.grass,a)}update(e,t,n){this.timer-=e;let r=t.position;if(this.timer>0&&r.distanceToSquared(this.last)<4)return;this.timer=.22,(B(r.x-this.last.x,r.z-this.last.z)>1.5||this.last.x>1e8)&&this.fillGrass(r.x,r.z),this.last.copy(r);let{near:i,mid:a,far:o,shadow:s}=this.dist,c=this.seen,l=Math.max(a,s);c.length=0,this.uLod.value.set(r.x,r.z,a,o);let u=r2.fill(0);for(let e of this.trees){let t=e.x-r.x,i=e.z-r.z,o=t*t+i*i;if(o>l*l)continue;let d=Math.sqrt(o);if(d<s&&this.put(this.cast[e.kind],u,e.kind,e),d>=a||(_y.center.set(e.x,e.y+e.h*.5,e.z),_y.radius=e.h*.62*1.12+d*.06,!n.intersectsSphere(_y)))continue;let f=this.pool[c.length]||={t:e,d};f.t=e,f.d=d,c.push(f)}c.sort((e,t)=>e.d-t.d);for(let{t:e,d:t}of c)t<i?this.put(this.near[e.kind],u,3+e.kind,e):this.put(this.mid[e.kind],u,6+e.kind,e);for(let e=0;e<3;e++){dy(this.cast[e],u[e]),dy(this.near[e],u[3+e]),dy(this.mid[e],u[6+e]);let t=this.rockM[e],i=this.castR[e],a=t.instanceMatrix.array,o=i.instanceMatrix.array,c=0,l=0;for(let t of this.rockL[e]){let e=t.d=B(t.x-r.x,t.z-r.z);e<s+t.s&&l<40&&o.set(t.m,l++*16),e>t.s*190+20||(_y.center.set(t.x,t.y,t.z),_y.radius=t.s*1.5+e*.06,n.intersectsSphere(_y)&&a.set(t.m,c++*16))}dy(t,c),dy(i,l)}}put(e,t,n,r){t[n]>=e.instanceMatrix.count||(py.setFromAxisAngle(my,r.yaw),e.setMatrixAt(t[n]++,fy.compose(hy.set(r.x,r.y,r.z),py,gy.set(r.s,r.s,r.s))))}},r2=new Uint16Array(9),i2=new dr,a2=new F,o2=new G(0,1,0),s2=new G,c2=new G,l2=class{max;mesh;amount={value:.35};g;off=new G;uOff={value:new G};constructor(e,t){this.max=t;let n=this.g=new no;n.setAttribute(`position`,new I([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(t*4);for(let e=0;e<r.length;e++)r[e]=Math.random();n.setAttribute(`s`,new cr(r,4));let i=new it({transparent:!0,depthWrite:!1,side:2,uniforms:{...q,uAmt:this.amount,uOff:this.uOff},vertexShader:`${as} attribute vec4 s; uniform float uAmt; uniform vec3 uOff; varying vec2 q; varying float a; varying vec3 lc;
        void main(){ vec3 B = vec3(26., 15., 26.); float w = length(uWind.xz); vec3 vel = vec3(uWind.x, -(.75 + s.w * .7) - uFog.z * 1.4, uWind.z); vec3 p = s.xyz * B + uOff * (.8 + .4 * s.w);
          p += vec3(sin(uTime * (1. + s.w) + s.x * 40.), 0., cos(uTime * (.8 + s.y) + s.z * 40.)) * .30; p = mod(p - cameraPosition, B) - B * .5; float d = length(p); vec3 wp = p + cameraPosition;
          vec3 vv = normalize(vel); vec4 c = viewMatrix * vec4(wp, 1.); vec2 dir = (viewMatrix * vec4(vv, 0.)).xy; float sl = min(length(vel) * .0105, .16); dir = normalize(dir + 1e-4); float sz = (.0075 + .011 * s.w) * (1. + uFog.z * .5) * (1. + d * .035);
          c.xy += dir * position.y * (sz + sl * .5) + vec2(-dir.y, dir.x) * position.x * sz; q = position.xy; a = smoothstep(.45, 1.4, d) * smoothstep(13., 8., d) * step(s.w * .999, 1.) * mix(.95, .62, clamp(sl * 9., 0., 1.)); lc = uHor * .9 + uSunCol * .5 * (1. - uFog.z * .8) + vec3(.10) + uSnowCol * (.35 + uFog.z * .9); gl_Position = projectionMatrix * c; }`,fragmentShader:`${as} varying vec2 q; varying float a; varying vec3 lc;
        #include <common>
        void main(){ float r = dot(q, q); if (r > 1.) discard; gl_FragColor = vec4(lc, a * (1. - r) * (1. - uScent * .6));
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }`});this.mesh=new ec(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=80,e.add(this.mesh)}cap=1e9;setMax(e){this.cap=e}update(e){let t=q.uWind.value,n=q.uFog.value.z;this.off.x+=t.x*e,this.off.z+=t.z*e,this.off.y-=(1.1+n*1.4)*e,this.uOff.value.copy(this.off),this.g.instanceCount=Math.floor(Math.min(this.max,this.cap)*this.amount.value),this.mesh.visible=this.g.instanceCount>0}},u2=class{max;mesh;n=0;p=[];A;B;g;constructor(e,t=260){this.max=t;for(let e=0;e<t;e++)this.p.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:0,life:1,r0:0,r1:0,a:0,g:0,c:0});let n=this.g=new no;n.setAttribute(`position`,new I([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(t*4),this.B=new Float32Array(t*4);let r=e=>{let t=new cr(e,4);return t.setUsage(fo),t};n.setAttribute(`pa`,r(this.A)),n.setAttribute(`pb`,r(this.B));let i=new it({transparent:!0,depthWrite:!1,uniforms:{...q},vertexShader:`${as} attribute vec4 pa, pb; varying vec2 q; varying vec4 k; varying vec3 wp; void main(){ q = position.xy; k = pb; vec4 c = viewMatrix * vec4(pa.xyz, 1.); float s = sin(pb.z), co = cos(pb.z); c.xy += mat2(co, s, -s, co) * position.xy * pa.w; wp = pa.xyz; gl_Position = projectionMatrix * c; }`,fragmentShader:`${as} varying vec2 q; varying vec4 k; varying vec3 wp;
        #include <common>
        void main(){ float r = length(q); float n = texture2D(uNoise, q * .16 + k.z * 3.1).r * .65 + texture2D(uNoise, q * .42 + k.z).g * .35; float a = smoothstep(1., .15, r + (n - .5) * .9) * k.x; if (k.y > 1.5) a = smoothstep(1., .62, r) * min(k.x * 1.6, 1.); if (a < .003) discard;
          vec3 V = normalize(cameraPosition - wp); float back = pow(max(dot(-V, uSunDir), 0.), 3.); vec3 c = mix(uSnowCol * .95 + uSunCol * .22, uHor * .9 + uSunCol * (.18 + back * 1.6), min(k.y, 1.)); if (k.y > 1.5) c = mix(vec3(.07, .24, .34), vec3(1.05, 1.1, 1.15), smoothstep(.30, .62, q.y * .5 + .5 - r * .12)) * (uSnowCol * .75 + uSunCol * .4) + uSunCol * back * .8; gl_FragColor = vec4(applyFog(c, wp, cameraPosition), a);
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }`});this.mesh=new ec(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=70,e.add(this.mesh)}emit(e,t,n,r,i,a,o,s,c,l,u=0,d=0){let f=this.p;if(this.n>=this.max){let e=f[0];f.copyWithin(0,1),f[this.max-1]=e,this.n--}let p=f[this.n++];p.x=e,p.y=t,p.z=n,p.vx=r,p.vy=i,p.vz=a,p.t=0,p.life=o,p.r0=s,p.r1=c,p.a=l,p.g=u,p.c=d}burst(e,t,n,r,i=.5){if(q.uThaw.value.x>0){let n=is(e.x,e.z);t=Math.ceil(t*(.2+.8*n)),i*=.3+.7*n}for(let a=0;a<t;a++){let t=Math.random()*6.28,a=n*(.4+Math.random());this.emit(e.x+Math.cos(t)*r*.3,e.y+.05,e.z+Math.sin(t)*r*.3,Math.cos(t)*a,.6+Math.random()*n*.7,Math.sin(t)*a,.7+Math.random()*.8,r*.25,r,i,3.2)}}splash(e,t,n,r){for(let i=0;i<t;i++){let t=Math.random()*6.28,a=i%6==0,o=n*(a?.25:.3+Math.random()*.7),s=r*Math.sqrt(Math.random());this.emit(e.x+Math.cos(t)*s,e.y+.04,e.z+Math.sin(t)*s,Math.cos(t)*o,n*(.55+Math.random()*.75),Math.sin(t)*o,.55+Math.random()*.45,a?.16:.02+Math.random()**2*.065,a?.62:.03,a?.9:1,9.8,a?0:2)}}update(e){if(!this.n&&!this.mesh.visible)return;let t=q.uWind.value,n=this.p,r=this.A,i=this.B,a=0;for(let o=0;o<this.n;o++){let s=n[o];if((s.t+=e)>=s.life)continue;o!==a&&(n[o]=n[a],n[a]=s);let c=s.t/s.life,l=1-Math.exp(-(s.c===2?.25:s.c?1.6:1.1)*e);s.vx+=(t.x*.55-s.vx)*l,s.vz+=(t.z*.55-s.vz)*l,s.vy-=s.g*e,s.c===1?s.vy+=(.18-s.vy)*l:s.vy*=1-l*.6,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let u=a++*4;r[u]=s.x,r[u+1]=s.y,r[u+2]=s.z,r[u+3]=s.r0+(s.r1-s.r0)*Math.sqrt(c),i[u]=s.a*Math.min(1,c*8)*(1-c)*(s.c===2?1.4:1-c),i[u+1]=s.c,i[u+2]=s.life*47+c*.5}this.n=this.g.instanceCount=a,this.mesh.visible=a>0,a&&(or(this.g.attributes.pa,a*4),or(this.g.attributes.pb,a*4))}},d2={deer:0xf0a94a,weak:0xffd76a,mate:8378111,rival:0xc06cff,bear:0xff5136,pup:0x9dffb0,kill:0xff8c5a,hare:0xfff0c8,musk:0xd98a4e,lone:7332032},f2={deer:260,weak:300,mate:420,rival:260,bear:90,pup:200,kill:400,hare:150,musk:320,lone:300},p2=72,m2=8,h2=Object.keys(d2),g2=8,_2=class{kind;phase;fixed=!1;pts=[];live=!0;seen=0;constructor(e,t=Math.random()*10){this.kind=e,this.phase=t}},e4=class{trails=[];mesh;g=new w;F;ib;maxR;slots=[];at=0;tick=0;done=0;range=95;time=0;constructor(e,t=26){this.maxR=t;let n=t*p2*2;this.F=new Float32Array(n*m2),this.ib=new la(this.F,m2),this.ib.setUsage(fo);for(let e=0;e<t;e++)this.slots.push({own:null,n:0,hot:!1});let r=new Uint16Array(t*71*6),i=0;for(let e=0;e<t;e++)for(let t=0;t<71;t++){let n=(e*p2+t)*2;r[i++]=n,r[i++]=n+2,r[i++]=n+1,r[i++]=n+1,r[i++]=n+2,r[i++]=n+3}this.g.setAttribute(`position`,new cs(this.ib,3,0)),this.g.setAttribute(`e`,new cs(this.ib,4,3)),this.g.setAttribute(`sl`,new cs(this.ib,1,7)),this.g.setIndex(new O(r,1)),this.g.boundingSphere=new ft(new G,1e6);let a=new it({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{...q,uCol:{value:h2.map(e=>new p().setHex(d2[e]))}},vertexShader:`${as} attribute vec4 e; attribute float sl; uniform vec3 uCol[${h2.length}]; varying vec4 k; varying vec3 c; varying float dist; void main(){ // d: 側 ±1、寬、年齡 0–1、沿帶距離
          float kd = floor(e.y * .5); vec4 d = vec4(sign(e.x), abs(e.x), e.y - kd * 2., e.z); vec3 tan = vec3(sin(e.w), sl, cos(e.w));
          vec3 p = position; float wob = d.z; p.y += sin(d.w * .55 + uTime * .8) * .10 + sin(d.w * 1.3 - uTime * 1.1) * .05 * (1. + wob * 2.); vec3 v = normalize(cameraPosition - p); vec3 cr = cross(normalize(tan), v); cr *= clamp(cr.y * 3., -1., 1.); vec3 up = normalize(mix(vec3(0., 1., 0.), cr, .45 + .3 * sin(d.w * .35 + uTime * .3))); float tw = .55 + .45 * sin(d.w * .42 + uTime * .55);
          p += up * d.x * d.y * (.45 + .75 * tw); dist = length(cameraPosition - p); k = d; c = uCol[int(kd + .5)]; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`${as} varying vec4 k; varying vec3 c; varying float dist;
        #include <common>
        void main(){ float e = 1. - abs(k.x); float n = texture2D(uNoise, vec2(k.w * .035 - uTime * .07, k.x * .11 + k.w * .004)).r; float f = texture2D(uNoise, vec2(k.w * .012 - uTime * .035, k.x * .42)).b; float th = pow(f, 5.) * 1.7; float a = smoothstep(0., .55, e) * (.16 + th + smoothstep(.45, .8, n) * .45); float age = k.z; a *= pow(1. - age, 1.5) * mix(1., smoothstep(age * .85, age * .85 + .35, n), .85) ; a *= smoothstep(2.2, 8., dist) * smoothstep(120., 60., dist) * uScent;
          gl_FragColor = vec4(c * (.42 + th * 1.2), min(1., a * 1.5));   // 不用疊加：大太陽的白雪上也要看得見
        #include <colorspace_fragment>
        }`});this.mesh=new ec(this.g,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=90,this.mesh.visible=!1,e.add(this.mesh)}add(e){let t=new _2(e);return this.trails.push(t),t}remove(e){e&&(this.trails=this.trails.filter(t=>t!==e))}drop(e,t,n,r=1.4){let i=e.pts[e.pts.length-1];i&&B(i.x-t,i.z-n)<r?i.t=this.time:(e.pts.push({x:t,y:W(t,n),z:n,t:this.time}),e.pts.length>400&&e.pts.shift())}lay(e,t,n,r,i=1.8){let a=0;for(let e=1;e<t.length;e++)a+=B(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]);let o=0;for(let s=1;s<t.length;s++){let[c,l]=t[s-1],[u,d]=t[s],f=B(u-c,d-l),p=Math.max(1,Math.round(f/i));for(let t=0;t<p;t++){let i=t/p,s=c+(u-c)*i+Math.sin((o+f*i)*.21)*1.2,m=l+(d-l)*i+Math.cos((o+f*i)*.17)*1.2;e.pts.push({x:s,y:W(s,m),z:m,t:this.time-(n+(r-n)*(o+f*i)/a)})}o+=f}}vis=new Float32Array(288);n=0;put(e,t,n,r){let i=this.vis,a=this.n++*4;i[a]=e,i[a+1]=t,i[a+2]=n,i[a+3]=r}slot(e){let t=this.slots,n=-1;for(let r=0;r<t.length;r++){if(t[r].own===e&&!t[r].hot)return r;n<0&&!t[r].own&&(n=r)}return n}wipe(e){let t=this.slots[e],n=e*p2*2*m2;t.own=null,t.hot=!1,t.n&&=(this.F.fill(0,n,n+t.n*2*m2),this.ib.addUpdateRange(n,t.n*2*m2),0)}flush(e){let t=this.vis,n=this.n;if(this.n=0,n<5)return;let r=this.slot(e);if(r<0)return;let i=this.F,a=this.slots[r],o=h2.indexOf(e.kind)*2;for(let e=0;e<3;e++)for(let e=0;e<2;e++)for(let r=1+e;r<n-1;r+=2){let e=r*4;t[e]=t[e]*.4+(t[e-4]+t[e+4])*.3,t[e+1]=t[e+1]*.4+(t[e-3]+t[e+5])*.3,t[e+2]=t[e+2]*.4+(t[e-2]+t[e+6])*.3}let s=e.phase*10,c=r*p2*2*m2,l=c,u=e.kind===`deer`||e.kind===`pup`?.3:e.kind===`hare`?.2:e.kind===`bear`?.75:.42;for(let e=0;e<n;e++){let r=e*4,a=Math.min(e+2,n-1)*4,l=Math.max(e-2,0)*4,d=t[a]-t[l],f=t[a+1]-t[l+1],p=t[a+2]-t[l+2];e&&(s+=B(t[r]-t[r-4],t[r+2]-t[r-2]));let m=Math.min(1,Math.min(e,n-1-e)/7+.02),h=t[r+3],g=u*(1+h*1.7),_=o+Math.min(1,h+(1-m)),v=Math.atan2(d,p),y=f/(B(d,p)||1);for(let e=-1;e<2;e+=2)i[c]=t[r],i[c+1]=t[r+1],i[c+2]=t[r+2],i[c+3]=e*g,i[c+4]=_,i[c+5]=s,i[c+6]=v,i[c+7]=y,c+=m2}let d=Math.max(a.n,Math.min(p2,n+1));for(let e=n;e<d;e++)for(let e=0;e<2;e++)i.copyWithin(c,c-16,c-m2),i[c+3]=0,c+=m2;a.own=e,a.hot=!0,a.n=n+1>p2?p2:n+1,this.ib.addUpdateRange(l,c-l),this.done++}update(e,t){if(this.time+=e,this.mesh.visible=q.uScent.value>.01,!this.mesh.visible)return;let n=this.trails,r=this.slots,i=++this.tick;for(let e=0;e<n.length;e++)n[e].seen=i;for(let e=0;e<r.length;e++)r[e].own&&r[e].own.seen!==i&&this.wipe(e);this.done=0;for(let e=0;e<n.length&&this.done<g2;e++)this.trace(n[this.at++%n.length],t);let a=0;for(let e=0;e<r.length;e++)r[e].own&&(a=e+1);this.g.setDrawRange(0,a*71*6),this.ib.updateRanges.length&&(this.ib.needsUpdate=!0)}trace(e,t){let n=q.uWind.value,r=1+q.uFog.value.z*2.2,i=this.vis,a=this.slots,o=f2[e.kind]/r;this.n=0;for(let t=0;t<a.length;t++)a[t].own===e&&(a[t].hot=!1);for(let r=e.pts.length-1;r>=0;r--){let a=e.pts[r],s=e.fixed?0:(this.time-a.t)/o;if(s>=1)continue;let c=s*o*.028,l=a.x+n.x*c*.35+Math.sin(a.z*.3+a.t)*s*1.1,u=a.z+n.z*c*.35+Math.cos(a.x*.3+a.t)*s*1.1;if(B(l-t.x,u-t.z)>this.range){this.flush(e);continue}let d=(this.n-1)*4,f=d>=0?B(i[d]-l,i[d+2]-u):0;if(f>14)this.flush(e);else if(d>=0&&f>3){let e=Math.floor(f/1.8),t=i[d],n=i[d+1],r=i[d+2],o=i[d+3],c=Math.max(a.y,W(l,u))+.62+s*.5;for(let i=1;i<=e&&this.n<71;i++){let a=i/(e+1),d=t+(l-t)*a,f=r+(u-r)*a;this.put(d,Math.max(n+(c-n)*a,W(d,f)+.5),f,o+(s-o)*a)}}if(this.put(l,Math.max(a.y,W(l,u))+.62+s*.5,u,s),this.n>=p2){let t=i[284],n=i[285],r=i[286],a=i[287];this.flush(e),this.put(t,n,r,a)}}this.flush(e);for(let t=0;t<a.length;t++)a[t].own===e&&!a[t].hot&&this.wipe(t)}},t4=(e,t)=>{let n=new cr(new Float32Array(e*t),t);return n.setUsage(fo),n},n4=class{max;mesh;constructor(e,t=48){this.max=t;let n=(e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296)(5),r=[],i=[],a=[],o=Array.from({length:13},()=>.84+n()*.2),s=[[.55,.06,0],[.9,.04,.55],[1,-.05,1],[1.01,-.34,1.4],[.9,-1,1.8],[.97,-.3,2],[1.17,-.3,3]];r.push(0,.08,0),i.push(0);for(let[e,t,a]of s)for(let s=0;s<13;s++){let c=(s+(n()-.5)*.15)/13*6.2832,l=o[s]*e;r.push(Math.cos(c)*l,t,Math.sin(c)*l),i.push(a)}let c=(e,t)=>1+e*13+t%13;for(let e=0;e<13;e++){a.push(0,c(0,e+1),c(0,e));for(let t of[0,1,2,3,5])a.push(c(t,e),c(t,e+1),c(t+1,e),c(t,e+1),c(t+1,e+1),c(t+1,e))}let l=new w;l.setAttribute(`position`,new I(r,3)),l.setAttribute(`k`,new I(i,1)),l.setIndex(a),l.computeVertexNormals();let u=ca(new nn,{key:`floe`,vertHead:`attribute float k; varying float vK; varying vec2 vL;`,vert:{begin_vertex:`#C
 vK = k; vL = position.xz * length(instanceMatrix[0].xyz) + instanceMatrix[0].xz * 3.; if (k > 1.9) transformed.y = (.016 - instanceMatrix[3].y) / instanceMatrix[1].y;`},fragHead:`varying float vK; varying vec2 vL;`,frag:{map_fragment:`float n = texture2D(uNoise, vL * .23).r, n2 = texture2D(uNoise, vL * 1.1 + .3).g; vec3 wn = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
        if (vK > 1.9) { float t = vK - 2.; if (n2 * .8 + texture2D(uNoise, vL * .9 + uTime * .05).r * .5 < .42 + t * .55) discard; diffuseColor.rgb = vec3(.62, .72, .76); }
        else { vec3 ice = mix(vec3(.10, .32, .40), vec3(.46, .70, .78), clamp(n2 * .7 + (vWP.y + .1) * 1.6, 0., 1.)), snow = mix(vec3(.80, .85, .91), vec3(.60, .71, .80), smoothstep(.52, .70, n) * .8); float s = smoothstep(.45, .80, wn.y + (n - .5) * .5) * smoothstep(1.15, .72, vK + (n2 - .5) * .7); diffuseColor.rgb = mix(ice, snow, s); }`,normal_fragment_maps:`if (vK < 1.5) { vec2 g = texture2D(uND, vL * .37).rg - .5; normal = normalize(normal + (viewMatrix * vec4(-g.x, 0., -g.y, 0.)).xyz * .55); } else normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);`}});this.mesh=new sn(l,u,t),this.mesh.instanceMatrix.setUsage(fo),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.visible=!1,this.mesh.count=0,this.mesh.renderOrder=-5,e.add(this.mesh)}flush(e){this.mesh.count=e,this.mesh.visible=e>0,e&&or(this.mesh.instanceMatrix,e*16)}},r4=`uniform sampler2D uH, uSplat; attribute vec2 off; ${ey}
  vec4 spot(float S, out vec2 h){ vec2 c = floor(uFocus.xz / S + .5) + off; h = vec2(hash12(c + 17.3), hash12(c * 1.37 + 91.1)); vec2 p = (c + (h - .5) * .95) * S; vec4 sp = textureLod(uSplat, p / 1024. + .5, 0.); float rd = (sp.a - .5) * 24.; return vec4(p.x, hB(p).x, p.y, smoothstep(1.2, 3.2, rd) * (1. - snowLeft(p, sp.r, 0.) * .85)); }`,i4={uH:{value:ge},uSplat:{value:ln}};function a4(e,t,n,r){let i=[];for(let e=-t;e<=t;e++)for(let n=-t;n<=t;n++)n*n+e*e<=t*t&&i.push([n,e]);i.sort((e,t)=>e[0]*e[0]+e[1]*e[1]-t[0]*t[0]-t[1]*t[1]);let a=Math.min(n,i.length),o=new no;o.index=e.index;for(let t in e.attributes)o.setAttribute(t,e.attributes[t]);o.setAttribute(`off`,new cr(new Float32Array(i.slice(0,a).flat()),2)),o.instanceCount=a;let s=new ec(o,r);return s.frustumCulled=!1,s.receiveShadow=!0,s.visible=!1,s}var o4=class{grass;bloom;constructor(e,t){let n=[],r=[],i=[];for(let e=0;e<3;e++){let t=e/3*Math.PI+.3,a=Math.cos(t)*.5,o=Math.sin(t)*.5,s=n.length/3;n.push(-a,-.05,-o,a,-.05,o,-a*1.1,.95,-o*1.1,a*1.1,.95,o*1.1),r.push(0,0,1,0,0,1,1,1),i.push(s,s+1,s+2,s+1,s+3,s+2)}let a=new w;a.setAttribute(`position`,new I(n,3)),a.setAttribute(`normal`,new I(n.map((e,t)=>+(t%3==1)),3)),a.setAttribute(`uv`,new I(r,2)),a.setIndex(i),this.grass=a4(a,24,1800,ca(new nn({map:t,side:2,alphaTest:.36}),{key:`meadow`,uniforms:i4,vertHead:`${r4} varying vec2 vG;`,vert:{begin_vertex:`vec2 h; vec4 p = spot(0.82, h); float far = 1. - smoothstep(${(19.68*.72).toFixed(1)}, ${19.2864.toFixed(1)}, length(p.xz - uFocus.xz)), lush = textureLod(uNoise, p.xz * .021 + .4, 0.).g, z = far * p.w * smoothstep(.30, .55, lush + h.x * .35) * uThaw.z * (.34 + h.y * .34), a = h.x * 6.2832; vG = vec2(lush, h.y);
        vec3 transformed = vec3(p.x, p.y - .02, p.z); { vec3 q = position; q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz; float w = length(uWind.xz), b = uv.y * uv.y; z *= smoothstep(1.1, 2.6, distance(cameraPosition, p.xyz)); transformed += q * vec3(z, z * (.8 + h.y * .5), z); transformed.xz += (uWind.xz / max(w, .1)) * b * z * (min(w, 12.) * .035 * (.7 + .5 * sin(uTime * 2.1 + p.x * .5 + p.z * .6)) + .06); vec2 d = transformed.xz - uFocus.xz; float l = length(d); transformed.xz += d / max(l, .05) * b * z * .8 * smoothstep(.85, .2, l); if (z < .02) transformed = vec3(p.x, p.y - 2., p.z); }`},fragHead:`varying vec2 vG;`,frag:{normal_fragment_begin:`vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);`,map_fragment:`#C
 { float l = dot(sampledDiffuseColor.rgb, vec3(.4, .45, .15)); vec3 dry = vec3(.62, .46, .22), green = mix(vec3(.20, .34, .07), vec3(.34, .46, .12), vG.y); diffuseColor.a = min(1., diffuseColor.a * 1.3); diffuseColor.rgb = mix(dry, green, smoothstep(.22, .75, uThaw.z * .8 + vG.x * .4 - vMapUv.y * .22)) * (.42 + l * 1.5) * (.50 + .62 * vMapUv.y); }`,lights_fragment_end:`{ vec3 Vw = normalize(vWP - cameraPosition); float bk = max(dot(Vw, uSunDir), 0.); reflectedLight.directDiffuse += SUN * diffuseColor.rgb * (bk * bk * .30 * vMapUv.y * gSh); }`}}));let o=new w;o.setAttribute(`position`,new I([-1,0,-1,1,0,-1,-1,0,1,1,0,1],3)),o.setAttribute(`normal`,new I([0,1,0,0,1,0,0,1,0,0,1,0],3)),o.setIndex([0,2,1,1,2,3]),this.bloom=a4(o,27,2200,ca(new nn({side:2}),{key:`bloom`,uniforms:i4,vertHead:`${r4} varying vec2 vQ; varying vec3 vC;`,vert:{begin_vertex:`vec2 h; vec4 p = spot(.46, h); float kind = textureLod(uNoise, p.xz * .013 + .7, 0.).r, patchy = textureLod(uNoise, p.xz * .047, 0.).g, far = 1. - smoothstep(9.5, 12.4, length(p.xz - uFocus.xz)), z = far * p.w * smoothstep(.50, .58, patchy + h.x * .16) * step(.35, h.y) * smoothstep(.35, .95, uThaw.z) * (.026 + h.x * .020) * smoothstep(.6, 1.6, distance(cameraPosition, p.xyz));
        vQ = position.xz; vC = kind < .44 ? vec3(.42, .26, .72) : kind < .56 ? vec3(.92, .90, .86) : vec3(.93, .70, .12); float a = h.y * 40.; vec3 transformed = vec3(p.x, p.y + .10 + h.y * .13, p.z); { vec3 q = position; q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz; q.y = q.x * (h.x - .5) * 1.5 + q.z * (h.y - .6) + .25 * dot(position.xz, position.xz) * .5; transformed += q * z; transformed.xz += uWind.xz * .008 * sin(uTime * 2.3 + p.x); if (z < .01) transformed = vec3(p.x, p.y - 2., p.z); }`},fragHead:`varying vec2 vQ; varying vec3 vC;`,frag:{normal_fragment_begin:`vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);`,map_fragment:`{ float r = length(vQ), a = atan(vQ.y, vQ.x), pt = .62 + .34 * abs(cos(a * 3.)); if (r > pt) discard; diffuseColor.rgb = r < .24 ? vec3(.95, .66, .08) : vC * (.62 + .5 * r); }`,lights_fragment_end:`reflectedLight.indirectDiffuse += diffuseColor.rgb * .05;`}})),e.add(this.grass,this.bloom)}show(e){this.grass.visible=e>.05,this.bloom.visible=e>.4}prime(e){this.grass.visible=this.bloom.visible=e}},s4=class{fly;vole;ph;M=new dr;Q=new F;E=new fe(0,0,0,`YXZ`);A=new G;B=new G;constructor(e,t=6){let n=new w;n.setAttribute(`position`,new I([0,0,.5,1,0,.9,.75,0,-.1,.6,0,-.8,0,0,-.35,-1,0,.9,-.75,0,-.1,-.6,0,-.8],3)),n.setAttribute(`normal`,new I(Array.from({length:24},(e,t)=>+(t%3==1)),3)),n.setIndex([0,1,2,0,2,4,4,2,3,0,6,5,0,4,6,4,7,6]),this.ph=t4(t,1),n.setAttribute(`ph`,this.ph);let r=ca(new nn({side:2}),{key:`butterfly`,vertHead:`attribute float ph; varying vec2 vQ; varying float vT;`,vert:{begin_vertex:`vec3 transformed = position; vQ = position.xz; vT = fract(ph * .37); { float f = sin(ph) * 1.15 + .25, x = abs(position.x); transformed.x = sign(position.x) * x * cos(f); transformed.y = x * sin(f); }`},fragHead:`varying vec2 vQ; varying float vT;`,frag:{normal_fragment_begin:`vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);`,map_fragment:`float e = max(abs(vQ.x), abs(vQ.y) * .9); diffuseColor.rgb = mix(vec3(.95, .55, .10), vec3(.05, .04, .04), smoothstep(.72, .80, e)); if (abs(vQ.x) < .07) diffuseColor.rgb = vec3(.05);`,lights_fragment_end:`reflectedLight.indirectDiffuse += diffuseColor.rgb * .12;`}});this.fly=new sn(n,r,t);let i=[],a=[],o=[],s=(e,t,n,r,s,c,l,u=7,d=5)=>{let f=i.length/3;for(let o=0;o<=d;o++)for(let f=0;f<u;f++){let p=o/d*Math.PI,m=f/u*6.2832;i.push(e+Math.sin(p)*Math.cos(m)*r,t+Math.sin(p)*Math.sin(m)*s,n+Math.cos(p)*c),a.push(...l)}for(let e=0;e<d;e++)for(let t=0;t<u;t++){let n=f+e*u+t,r=f+e*u+(t+1)%u;o.push(n,n+u,r,r,n+u,r+u)}};s(0,.055,0,.042,.046,.075,[.2,.125,.07]),s(0,.062,.072,.028,.03,.038,[.24,.15,.085]),s(.024,.092,.06,.012,.014,.006,[.3,.19,.13],5,3),s(-.024,.092,.06,.012,.014,.006,[.3,.19,.13],5,3),s(0,.035,-.105,.006,.006,.05,[.16,.1,.07],4,3),s(.015,.068,.102,.006,.006,.005,[.01,.01,.01],4,3),s(-.015,.068,.102,.006,.006,.005,[.01,.01,.01],4,3);let c=new w;c.setAttribute(`position`,new I(i,3)),c.setAttribute(`color`,new I(a,3)),c.setIndex(o),c.computeVertexNormals(),this.vole=new sn(c,ca(new nn({vertexColors:!0}),{key:`vole`}),t);for(let t of[this.fly,this.vole])t.instanceMatrix.setUsage(fo),t.frustumCulled=!1,t.visible=!1,t.count=0,e.add(t);this.vole.castShadow=!1}put(e,t,n,r,i,a,o,s,c=0){this.E.set(o,a,0),this.Q.setFromEuler(this.E),this[e].setMatrixAt(t,this.M.compose(this.A.set(n,r,i),this.Q,this.B.setScalar(s))),e===`fly`&&this.ph.setX(t,c)}flush(e,t){let n=this[e];n.count=t,n.visible=t>0,t&&(or(n.instanceMatrix,t*16),e===`fly`&&or(this.ph,t))}},c4=(e,t)=>{let n=new cr(new Float32Array(e*t),t);return n.setUsage(fo),n},l4=class{mesh;st;M=new dr;Q=new F;E=new fe(0,0,0,`YXZ`);S=new G;constructor(e,t=1){let n=[],r=[],i=[],a=[],o=[.085,.05,.026],s=[.4,.235,.085],c=[[.47,.006,.01,-.015,[.09,.08,.07]],[.43,.024,.03,.012,[.55,.4,.1]],[.37,.048,.052,.03,s],[.27,.058,.062,.022,s],[.12,.105,.105,0,o],[-.05,.11,.1,-.008,o],[-.22,.06,.055,0,o],[-.33,.058,.022,.004,[.42,.37,.3]],[-.46,.13,.008,.004,[.4,.36,.3]],[-.52,.15,.005,.002,[.05,.035,.022]]];for(let[e,t,a,o,s]of c)for(let c=0;c<8;c++){let l=c/8*6.2832;n.push(Math.cos(l)*t,o+Math.sin(l)*a,e),r.push(0),i.push(...s)}for(let e=0;e<c.length-1;e++)for(let t=0;t<8;t++){let n=e*8+t,r=e*8+(t+1)%8;a.push(n,r,n+8,r,r+8,n+8)}for(let e of[-1,1]){let t=n.length/3;for(let t=0;t<=7;t++){let a=t/7*.8,o=.15+.06*Math.sin(a*3.4),s=o-.43+a*a*.1+(t%2?.012:0);for(let[t,c]of[[o,[.13,.078,.038]],[o-.16,[.105,.062,.032]],[s,[.045,.03,.02]]])n.push(0,.045,t),r.push(e*Math.max(a,.001)),i.push(...c)}for(let e=0;e<7;e++)for(let n=0;n<2;n++){let r=t+e*3+n;a.push(r,r+1,r+3,r+1,r+4,r+3)}for(let t=0;t<6;t++){let o=n.length/3,s=.19-t*.066,c=.24-Math.abs(t-1.6)*.03,l=.16-t*.15;for(let[t,a]of[[0,.036],[0,-.036],[.62,.022],[.62,-.026],[1,0]])n.push(0,.045+t*.035,s+a+Math.sin(l)*t*c),r.push(e*(.795+Math.cos(l)*t*c)),i.push(.04,.028,.02);a.push(o,o+1,o+2,o+1,o+3,o+2,o+2,o+3,o+4)}}let l=new w;l.setAttribute(`position`,new I(n,3)),l.setAttribute(`normal`,new I(n.map((e,t)=>+(t%3==1)),3)),l.setAttribute(`w`,new I(r,1)),l.setAttribute(`color`,new I(i,3)),l.setIndex(a),this.st=c4(t,3),l.setAttribute(`st`,this.st);let u=ca(new nn({side:2,vertexColors:!0}),{key:`eagle`,vertHead:`attribute float w; attribute vec3 st;`,vert:{begin_vertex:`vec3 transformed = position; { float s = abs(w), d = sign(w), op = st.x; if (s > 0.) { float f = sin(st.y) * st.z + .10, f2 = sin(st.y - .8) * st.z * 1.2 + .06, u = min(s, .42), v = max(s - .42, 0.), sweep = (1. - op); transformed.x = d * (.07 + u * cos(f) * (.45 + .55 * op) + v * cos(f2) * (.25 + .75 * op)); transformed.y += u * sin(f) + v * sin(f2) - v * sweep * .1; transformed.z += u * sweep * .25 - v * (.10 + sweep * .85); } }`},frag:{normal_fragment_begin:`vec3 normal = normalize(cross(dFdx(vWP), dFdy(vWP))); normal *= sign(dot(normal, cameraPosition - vWP) + 1e-5); normal = normalize((viewMatrix * vec4(normal, 0.)).xyz);`}});this.mesh=new sn(l,u,t),this.mesh.instanceMatrix.setUsage(fo),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.count=0,e.add(this.mesh)}put(e,t,n,r,i,a,o,s,c){this.E.set(r,n,i),this.Q.setFromEuler(this.E),this.mesh.setMatrixAt(e,this.M.compose(t,this.Q,this.S.setScalar(a))),this.st.setXYZ(e,o,s,c)}flush(e){let t=this.mesh;t.count=e,t.visible=e>0,e&&(or(t.instanceMatrix,e*16),or(this.st,e*3))}},u4=class{max;mesh;list=[];constructor(e,t,n=8){this.max=n;let r=[],i=[],a=[],o=[],s=9,c=()=>(s=Math.imul(s,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<=8;e++)for(let t=0;t<=10;t++){let n=e/8,o=t/10*6.2832,s=(.31-n*.07)*(1+Math.sin(o*3+n*5)*.05),c=e===0||e===8?(Math.sin(o*5)*.5+Math.sin(o*3+1))*.07:0;r.push((n-.5)*5.4+c,Math.sin(o)*s+Math.sin(n*3.1)*.04,Math.cos(o)*s),i.push(t/10,n*2.6),a.push(0)}for(let e=0;e<8;e++)for(let t=0;t<10;t++){let n=e*11+t,r=n+1,i=n+10+1,a=i+1;o.push(n,i,r,r,i,a)}for(let[e,t]of[[0,-1],[8,1]]){let n=r.length/3;r.push((e/8-.5)*5.4-t*.02,Math.sin(e/8*3.1)*.04,0),i.push(.5,.5),a.push(1);for(let t=0;t<=10;t++){let n=e*11+t;r.push(r[n*3],r[n*3+1],r[n*3+2]),i.push(0,0),a.push(1.01)}for(let e=0;e<10;e++)t<0?o.push(n,n+1+e,n+2+e):o.push(n,n+2+e,n+1+e)}for(let e=0;e<4;e++){let t=-1.7+e*1.1+c()*.4,n=.5+c()*2.1+(e%2?2.6:0),s=.22+c()*.3,l=r.length/3;for(let[e,o]of[[0,.055],[1,.028]])for(let c=0;c<5;c++){let l=c/5*6.2832;r.push(t+Math.cos(l)*o+e*s*.35,Math.sin(n)*(.26+e*s)+Math.sin(l)*o*Math.cos(n),Math.cos(n)*(.26+e*s)-Math.sin(l)*o*Math.sin(n)),i.push(c/5*.3,e*.4),a.push(0)}for(let e=0;e<5;e++){let t=(e+1)%5;o.push(l+e,l+t,l+5+e,l+t,l+5+t,l+5+e)}}let l=new w;l.setAttribute(`position`,new I(r,3)),l.setAttribute(`uv`,new I(i,2)),l.setAttribute(`k`,new I(a,1)),l.setIndex(o),l.computeVertexNormals();let u=ca(new nn({map:t,side:2}),{key:`log`,vertHead:`attribute float k; varying float vK;`,vert:{begin_vertex:`#C
 vK = k;`},fragHead:`varying float vK;`,frag:{map_fragment:`vec4 b = texture2D(map, vMapUv); vec3 wn0 = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); float n = texture2D(uNoise, vWP.xz * .9).r, n2 = texture2D(uNoise, vWP.xz * 3.1 + vWP.y).g; diffuseColor.rgb = b.rgb * b.rgb * 1.5; if (vK > .5) diffuseColor.rgb = mix(vec3(.34, .22, .11), vec3(.20, .12, .06), step(.5, fract((vK - 1.) * 520. + n * .6)));
        float up = smoothstep(.15, .75, wn0.y + (n - .5) * .9) * step(vK, .5); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.055, .080, .018), vec3(.16, .20, .045), n2), up * .85 * uThaw.x); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84, .88, .94), up * up * smoothstep(.38, .52, n * .9 + n2 * .2 + up * .15 - uThaw.x * .75 + .16));`}});this.mesh=new sn(l,u,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.visible=!1,this.mesh.count=0,e.add(this.mesh)}lay(e){this.list=e.slice(0,this.max);let t=new fe(0,0,0,`YXZ`),n=new F,r=new dr,i=new G(1,1,1);this.list.forEach((e,a)=>{let o=Math.cos(e.yaw),s=Math.sin(e.yaw),c=W(e.x-o*2.3,e.z+s*2.3),l=W(e.x+o*2.3,e.z-s*2.3);t.set(0,e.yaw,Math.atan2(l-c,4.6)),this.mesh.setMatrixAt(a,r.compose(new G(e.x,(c+l)/2+.2,e.z),n.setFromEuler(t),i))}),this.mesh.count=this.list.length,this.mesh.visible=this.list.length>0,this.mesh.instanceMatrix.needsUpdate=!0}},d4=class{puffs;floe;meadow;bugs;hawk;logs;a=new G;b=new G;t=1;dur=1;v=0;vt=0;front=0;life=0;P=new G;constructor(e,t,n,r){this.puffs=r;let i=e.children.length;this.floe=new n4(e),this.meadow=new o4(e,t),this.bugs=new s4(e),this.hawk=new l4(e),this.logs=new u4(e,n);for(let t=i;t<e.children.length;t++)e.children[t].userData.late=!0}season(e,t,n,r=0){this.a.copy(q.uThaw.value),this.b.set(e,t,n),this.dur=Math.max(r,.001),this.t=+!r,r||q.uThaw.value.copy(this.b),this.meadow.show(Math.max(q.uThaw.value.z,r?n:0))}flow(e){this.vt=e}burst(e){this.front=e,this.life=7}prime(e){let{floe:t,bugs:n,hawk:r,logs:i}=this;for(let a of[t.mesh,n.fly,n.vole,r.mesh,i.mesh])a.visible=e,a.count=+!!e;e?this.meadow.prime(!0):this.meadow.show(q.uThaw.value.z)}update(e){this.t<1&&(this.t=Math.min(1,this.t+e/this.dur),q.uThaw.value.lerpVectors(this.a,this.b,this.t*this.t*(3-2*this.t)),this.t===1&&this.meadow.show(this.b.z)),this.v+=(this.vt-this.v)*(1-Math.exp(-e*1.2));let t=q.uFlow.value;t.x=(t.x+this.v*e)%4096,t.y=Math.min(1,this.v/5.5);let n=q.uWave.value;if(this.life>0){this.life-=e,this.front-=e*9.5,n.set(this.front,Math.min(1,this.life/1.5)*1.15);let t=eo(this.front),r=_o(this.front);for(let e=0;e<2;e++)this.puffs.splash(this.P.set(r+(Math.random()*2-1)*t*.9,.7,this.front-1),7,4.6,1.6)}else n.y=0}},f4={low:{pr:1,shadow:1024,half:22,trail:512,snow:1e3,near:13,mid:52,far:260,shells:[9,5,3],hero:3.1,aa:!1,grass:.6,cover:.6,tri:11e4},mid:{pr:1.35,shadow:1536,half:28,trail:1024,snow:1800,near:17,mid:60,far:360,shells:[12,7,4],hero:6,aa:!0,grass:.8,cover:1,tri:17e4},high:{pr:2,shadow:2048,half:34,trail:2048,snow:3e3,near:21,mid:68,far:430,shells:[14,7,3],hero:7,aa:!0,grass:1,cover:1.7,tri:196e3}},p4=class e{canvas;tier;r;scene=new ta;cam=new ea(52,1,.12,3600);sky;trail;terrain;forest;snow;puffs;scent;spring;frustum=new ga;prScale=1;pm=new dr;constructor(t,n){this.canvas=t,this.tier=n;let r=f4[n];e.fur(r),_i.a2c=r.aa,this.r=new u1({canvas:t,antialias:r.aa,powerPreference:`high-performance`}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.toneMapping=4,this.r.info.autoReset=!1,this.r.debug.checkShaderErrors=!1,di(this.r,this.scene),this.resize(),addEventListener(`resize`,()=>this.resize())}static fur(e){_i.shells=e.shells,_i.dist[0]=e.hero,_i.cover=e.cover,_i.tri=e.tri}async load(){let e=new et,t=new g0().setWorkerLimit(2).detectSupport(this.r),n=async n=>{let r=await pr(t.loadAsync(`tex/${n}.ktx2`),8e3).catch(()=>e.loadAsync(`tex/${n}.webp`));return r.colorSpace=aa,r.wrapS=r.wrapT=n===`bark`||n===`birch`?b:oa,r.anisotropy=4,r},r=f4[this.tier],i=Promise.all([`spruce`,`twigs`,`grass`,`bark`,`birch`].map(e=>n(e)));await U(0),nc.stock(this.r,20),this.sky=new pv(this.r,this.scene),this.sky.setShadow(r.shadow,r.half),this.trail=new u(r.trail,44),this.trail.prime(this.r),await U(0),this.terrain=new ty(this.scene,this.trail),await U(0),this.snow=new l2(this.scene,r.snow),this.puffs=new u2(this.scene),this.scent=new e4(this.scene),await U(0);let a=await i,[o,s,c,l,d]=a;for(let e of a)this.r.initTexture(e),await U(0);t.dispose(),this.spring=new d4(this.scene,c,l,this.puffs),await U(0),this.forest=await new n2(this.scene,this.r).plant({spruce:o,twigs:s,grass:c,bark:l,birch:d}),this.forest.dist={near:r.near,mid:r.mid,far:r.far,shadow:r.half+3},this.forest.density=r.grass}setTier(t){this.tier=t;let n=f4[t];e.fur(n),this.sky.setShadow(n.shadow,n.half),this.snow.setMax(n.snow),this.forest&&(this.forest.dist={near:n.near,mid:n.mid,far:n.far,shadow:n.half+3},this.forest.density=n.grass),this.resize()}resize(){let e=co.w=innerWidth,t=co.h=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio||1,f4[this.tier].pr)*this.prScale),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}prep(){_i.tanH=Math.tan(this.cam.fov*Math.PI/360),_i.asp=this.cam.aspect,_i.pxm=this.r.domElement.height/(2*_i.tanH),this.cam.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.pm.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse))}look2=null;render(e,t){this.tick(e,t),this.r.render(this.scene,this.cam)}async thaw(e){this.tick(0,e),await U(0);let t=this.scene.children.filter(e=>e.visible&&!e.isLight);for(let e of t)e.visible=!1;let n=this.r.shadowMap;try{this.r.render(this.scene,this.cam),n.autoUpdate=!1,await U(12);for(let e of t)e.visible=!0,this.r.render(this.scene,this.cam),e.visible=!1,await U(12)}finally{n.autoUpdate=!0;for(let e of t)e.visible=!0}}shade(){let e=this.scene,t=new c(4,4),n=[],r=this.r.getRenderTarget(),i={0:1,1:0,2:2};return e.traverse(r=>{let a=r.material;if(!r.isMesh||!r.castShadow||Array.isArray(a))return;let o=r.customDepthMaterial||new y;o.side=a.shadowSide??i[a.side],o.map=a.map??null,o.alphaMap=a.alphaMap??null,o.alphaTest=a.alphaToCoverage?.5:a.alphaTest,r.material=o,this.r.setRenderTarget(t),n.push(this.r.compileAsync(r,this.cam,e)),r.material=a}),this.r.setRenderTarget(r),t.dispose(),Promise.all(n)}tick(e,t){nt(),q.uTime.value+=e,this.spring.update(e),q.uFocus.value.copy(t),q.uFocus2.value.copy(this.look2||t),this.r.info.reset(),this.sky.update(e,t),this.trail.update(this.r,t.x,t.z,q.uFog.value.z),this.forest.update(e,this.cam,this.frustum),this.snow.update(e),this.puffs.update(e),this.scent.update(e,this.cam.position)}},m4=class{r;busy=!1;pads=[];out=null;pb=null;pixels=new Uint8ClampedArray(258048);constructor(e){this.r=e}pad(e,t,n,r){let i=e.createTexture(),a=e.createFramebuffer();return e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,r,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),{t:i,f:a,w:t,h:n}}ready(e,t,n){let r=this.pads[0];if(!(r&&r.w>=t&&r.h>=n)){for(let t of[...this.pads,...this.out?[this.out]:[]])e.deleteFramebuffer(t.f),e.deleteTexture(t.t);this.pads=[this.pad(e,t,n,e.RGB8)];for(let r=t>>1,i=n>>1;r>40;r>>=1,i>>=1)this.pads.push(this.pad(e,r,i,e.RGBA8));this.out=this.pad(e,336,192,e.RGBA8)}}take(e,t,n,r){if(this.busy)return!1;let i=this.r.getContext(),a=i.drawingBufferWidth,o=i.drawingBufferHeight,s=Math.floor(a/o>n?o*n:a),c=Math.floor(s/n);if(s<2||c<2)return!1;t=Math.floor(t),i.activeTexture(i.TEXTURE0),i.disable(i.SCISSOR_TEST),this.ready(i,s,c);let l=this.pads,u=this.out;i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindTexture(i.TEXTURE_2D,l[0].t),i.copyTexSubImage2D(i.TEXTURE_2D,0,0,0,a-s>>1,o-c>>1,s,c);let d=l[0].f;for(let n=1;;n++){let r=s<=e*2||!l[n],a=r?e:s>>1,o=r?t:c>>1,f=r?u.f:l[n].f;if(i.bindFramebuffer(i.READ_FRAMEBUFFER,d),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,f),r?i.blitFramebuffer(0,0,s,c,0,o,a,0,i.COLOR_BUFFER_BIT,i.LINEAR):i.blitFramebuffer(0,0,s,c,0,0,a,o,i.COLOR_BUFFER_BIT,i.LINEAR),d=f,s=a,c=o,r)break}i.bindFramebuffer(i.FRAMEBUFFER,d);let f=!this.pb;this.pb??=i.createBuffer(),i.bindBuffer(i.PIXEL_PACK_BUFFER,this.pb),f&&i.bufferData(i.PIXEL_PACK_BUFFER,this.pixels.byteLength,i.STREAM_READ),i.readPixels(0,0,e,t,i.RGBA,i.UNSIGNED_BYTE,0);let p=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);i.flush(),i.bindBuffer(i.PIXEL_PACK_BUFFER,null),i.bindFramebuffer(i.FRAMEBUFFER,null),this.r.resetState(),this.busy=!0;let m=0,h=()=>{i.deleteSync(p),this.busy=!1},g=()=>{let n=i.clientWaitSync(p,0,0);if(n===i.WAIT_FAILED||i.isContextLost()||++m>400)return h();if(n===i.TIMEOUT_EXPIRED){setTimeout(g,24);return}let a=this.pixels.subarray(0,e*t*4);i.bindBuffer(i.PIXEL_PACK_BUFFER,this.pb),i.getBufferSubData(i.PIXEL_PACK_BUFFER,0,a),i.bindBuffer(i.PIXEL_PACK_BUFFER,null),h();let o=document.createElement(`canvas`);o.width=e,o.height=t,o.getContext(`2d`,{willReadFrequently:!0}).putImageData(new ImageData(a,e,t),0,0),r(o)};return setTimeout(g,40),!0}},h4=class{canvas;mx=0;my=0;mag=0;lookX=0;lookY=0;pressed=new Set;order=null;enabled=!0;touched=!1;dragLook=0;keys=new Set;stick=null;look=null;cmd=null;scentIds=new Set;scentKey=!1;autoScent=!1;scentRelease=0;stickCancel=0;get manualScent(){return this.scentKey||this.scentIds.size>0}get scent(){return this.manualScent||this.autoScent}set scent(e){this.scentKey=e}clearScent(){this.scentIds.clear(),this.autoScent=this.scentKey=!1,this.scentRelease++,this.el.querySelector(`[data-act=scent]`)?.classList.remove(`hit`)}kept=null;cur={x:0,y:0};get cmding(){return!!this.cmd}grabs=0;option=null;el;knob;ring;sens=1;onAny=null;constructor(e,t){this.canvas=t,this.el=e,this.ring=e.querySelector(`.stick`),this.knob=e.querySelector(`.knob`),t.addEventListener(`pointerdown`,e=>{this.onAny?.(),this.enabled&&(e.pointerType===`touch`&&(this.touched=!0),e.clientX<co.w*.45&&e.pointerType!==`mouse`&&!this.stick?this.grab(e):this.look||={id:e.pointerId,x:e.clientX,y:e.clientY},this.canvas.setPointerCapture?.(e.pointerId))}),t.addEventListener(`pointermove`,e=>this.move(e));for(let e of[`pointerup`,`pointercancel`])t.addEventListener(e,e=>this.up(e));t.addEventListener(`contextmenu`,e=>e.preventDefault()),e.querySelectorAll(`[data-act]`).forEach(t=>{let n=t.dataset.act;t.addEventListener(`pointerdown`,r=>{r.preventDefault(),r.stopPropagation(),this.onAny?.(),this.enabled&&(t.classList.add(`hit`),t.setPointerCapture(r.pointerId),n===`scent`?this.scentIds.add(r.pointerId):n===`cmd`?(this.option=null,this.cmd={id:r.pointerId,x:r.clientX,y:r.clientY},e.classList.toggle(`picked`,e.classList.contains(`cmdopen`)),e.classList.add(`cmdopen`)):this.pressed.add(n))}),t.addEventListener(`pointermove`,e=>{n===`cmd`&&this.cmd?.id===e.pointerId&&this.hover(e.clientX-this.cmd.x,e.clientY-this.cmd.y)});let r=r=>{if(n===`scent`){if(!this.scentIds.delete(r.pointerId)||this.scentIds.size)return;this.manualScent||this.scentRelease++}if(t.classList.remove(`hit`),n===`cmd`&&this.cmd?.id===r.pointerId){let t=this.pick(r.clientX-this.cmd.x,r.clientY-this.cmd.y);t&&r.type!==`pointercancel`&&(this.order=t),this.cmd=null,e.classList.toggle(`cmdopen`,!t&&r.type===`pointerup`&&!e.classList.contains(`picked`)),e.classList.remove(`picked`),this.hover(0,0)}};t.addEventListener(`pointerup`,r),t.addEventListener(`pointercancel`,r),n===`scent`&&t.addEventListener(`lostpointercapture`,r)});for(let t of e.querySelectorAll(`[data-ord]`)){let n=()=>this.enabled&&!this.cmd&&(e.classList.contains(`cmdopen`)||e.classList.contains(`demo`));t.addEventListener(`pointerdown`,e=>{n()&&!this.option&&(e.preventDefault(),this.onAny?.(),t.setPointerCapture(e.pointerId),this.option={id:e.pointerId,item:t,x:e.clientX,y:e.clientY})});let r=e=>{this.option?.id===e.pointerId&&(this.option=null)};t.addEventListener(`pointercancel`,r),t.addEventListener(`lostpointercapture`,r),t.addEventListener(`pointerup`,r=>{let i=this.option;if(!i||i.id!==r.pointerId||i.item!==t||(this.option=null,!n()||B(r.clientX-i.x,r.clientY-i.y)>28))return;let a=t.getBoundingClientRect();r.clientX<a.x||r.clientX>a.x+a.width||r.clientY<a.y||r.clientY>a.y+a.height||(r.preventDefault(),this.order=t.dataset.ord,e.classList.remove(`cmdopen`))})}addEventListener(`keydown`,e=>{if(e.repeat)return;this.onAny?.();let t=e.key.toLowerCase();if(this.keys.add(t),!this.enabled)return;t===` `&&(this.pressed.add(`pounce`),e.preventDefault()),t===`c`&&this.pressed.add(`stalk`),t===`h`&&this.pressed.add(`howl`),(t===`escape`||t===`p`)&&this.pressed.add(`pause`),t===`m`&&this.pressed.add(`map`),t===`q`&&(this.scent=!0);let n={1:`drive`,2:`flank`,3:`ambush`,4:`follow`}[t];n&&(this.order=n)}),addEventListener(`keyup`,e=>{let t=e.key.toLowerCase();this.keys.delete(t),t===`q`&&(this.scent=!1,this.manualScent||this.scentRelease++)}),addEventListener(`blur`,()=>{this.reset(),this.forget()})}back(){let e=this.kept;this.kept=null,e&&!this.stick&&this.enabled&&(this.grabs++,this.stick={id:e.id,x:e.x,y:e.y},this.ring.style.left=e.x+`px`,this.ring.style.top=e.y+`px`,this.ring.classList.add(`on`),this.push(e.cx,e.cy))}forget(){this.kept=null}home(){this.grabs++,this.ring.classList.remove(`on`,`dash`),this.knob.style.transform=``,this.ring.style.left=this.ring.style.top=``}reset(){this.stickCancel++,this.option=null,this.stick&&(this.kept={...this.stick,cx:this.cur.x,cy:this.cur.y}),this.keys.clear(),this.stick=this.look=this.cmd=null,this.clearScent(),this.lookX=this.lookY=this.mx=this.my=this.mag=0,this.home(),this.el.classList.remove(`cmdopen`,`picked`),this.hover(0,0);for(let e of this.el.querySelectorAll(`.btns .hit`))e.classList.remove(`hit`);this.pressed.clear(),this.order=null}calm(){this.option=null,this.clearScent(),this.pressed.clear(),this.order=null,this.cmd=null,this.el.classList.remove(`cmdopen`,`picked`),this.hover(0,0),this.lookX=this.lookY=0}grab(e){this.kept=null,this.grabs++,this.cur={x:e.clientX,y:e.clientY},this.stick={id:e.pointerId,x:e.clientX,y:e.clientY},this.ring.style.left=e.clientX+`px`,this.ring.style.top=e.clientY+`px`,this.ring.classList.add(`on`)}pick(e,t){return B(e,t)<26?null:Math.abs(e)>Math.abs(t)?e<0?`flank`:`ambush`:t<0?`drive`:`follow`}hovered=null;hover(e,t){let n=this.pick(e,t);n!==this.hovered&&(this.hovered=n,this.el.querySelectorAll(`[data-ord]`).forEach(e=>e.classList.toggle(`sel`,e.dataset.ord===n)))}push(e,t){let n=this.stick;this.cur={x:e,y:t};let r=e=>52/Math.max(14,Math.min(52,(e-6)/1.25)),i=e-n.x,a=t-n.y,o=i<0?i*r(n.x):i,s=a>0?a*r(co.h-n.y):a,c=B(o,s),l=Math.min(1.32,c/52);this.mag=c<6?0:l,this.mx=c?o/c:0,this.my=c?-s/c:0;let u=Math.min(c,65);this.knob.style.transform=`translate(${c?o/c*u:0}px,${c?s/c*u:0}px)`,this.ring.classList.toggle(`dash`,l>1.18)}move(e){if(this.kept?.id===e.pointerId)this.kept.cx=e.clientX,this.kept.cy=e.clientY;else if(!this.stick&&this.enabled&&e.pointerType===`touch`&&e.buttons&&this.look?.id!==e.pointerId&&e.clientX<co.w*.45&&this.grab(e),this.stick?.id===e.pointerId)this.push(e.clientX,e.clientY);else if(this.look?.id===e.pointerId){let t=e.clientX-this.look.x,n=e.clientY-this.look.y;this.lookX+=t,this.lookY+=n,this.dragLook+=B(t,n),this.look.x=e.clientX,this.look.y=e.clientY}}up(e){this.kept?.id===e.pointerId&&(this.kept=null),this.stick?.id===e.pointerId&&(e.type===`pointercancel`&&this.stickCancel++,this.stick=null,this.mag=0,this.home()),this.look?.id===e.pointerId&&(this.look=null)}poll(){if(this.stick)return;let e=this.keys,t=(e.has(`d`)||e.has(`arrowright`)?1:0)-(e.has(`a`)||e.has(`arrowleft`)?1:0),n=(e.has(`w`)||e.has(`arrowup`)?1:0)-(e.has(`s`)||e.has(`arrowdown`)?1:0),r=B(t,n);!r||!this.enabled?this.fake||(this.mag=0):(this.mx=t/r,this.my=n/r,this.mag=e.has(`shift`)?1.3:e.has(`alt`)?.4:.95)}fake=!1;take(e){let t=this.pressed.has(e);return this.pressed.delete(e),t}takeOrder(){let e=this.order;return this.order=null,e}},g4={},_4={m_calm:80.9,m_storm:76.9,m_hunt:76.9,m_den:82.5,m_tundra:78.5,m_gorge:68.2,m_spring:82.1},e3={calm:[`m_calm`],tense:[`m_tundra`,`m_hunt`],hunt:[`m_hunt`],storm:[`m_storm`],den:[`m_den`,`m_calm`],tundra:[`m_tundra`],gorge:[`m_gorge`,`m_storm`],bear:[`m_storm`],chase:[`m_gorge`,`m_hunt`],spring:[`m_spring`,`m_calm`]},t3={wind:19.5,blizzard:19.5,forest:24,river:12.5,birds:21},n3=_4,r3=class e{ctx=null;buf=new Map;master;music;fx;loops=new Map;want=new Map;vol={music:.7,fx:.9,voice:.9};hasVoice=Object.keys(g4).length>0;voice;talk=null;vbuf=new Map;ear=new G;right=new G(1,0,0);lastStep=0;ready=!1;played={};raw=new Map;static NAMES=`step1.step2.step3.deep1.deep2.ice1.ice2.howl1.howl2.howl3.howl4.growl.roar.yelp.pupcry.snort.icecrack.icebreak.thump.whoosh.sniff.chime.bark.caw.flap.wind.blizzard.forest.river.pant.splash.birds`.split(`.`);preload(){for(let t of e.NAMES)this.bytes(t).catch(()=>0)}open(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;this.ctx=window.__ac||new e,this.master=this.ctx.createGain();let t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=3,this.master.connect(t),t.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.fx=this.ctx.createGain(),this.music.connect(this.master),this.fx.connect(this.master),this.voice=this.ctx.createGain(),this.voice.connect(this.master),this.setVol()}dec=null;decode(){return this.dec||=(async()=>{this.open();let t=e.NAMES.slice(),n=[],r=async()=>{for(let e=t.shift();e;e=t.shift()){try{await this.sfx(e)}catch(t){console.warn(`audio`,e,t),n.push(e)}await new Promise(e=>setTimeout(e,12))}};await Promise.all([r(),r()]),this.ready=!0;for(let[e,t]of this.want)this.loop(e,t,.1);n.length&&this.retry(n),this.swap(1.2),setTimeout(async()=>{for(let e in n3)await this.bytes(e).catch(()=>0),await new Promise(e=>setTimeout(e,900))},8e3)})()}async sfx(e){let t=await this.bytes(e);try{this.buf.set(e,await this.ctx.decodeAudioData(t.slice(0)))}catch(t){throw this.raw.delete(e),t}}async retry(e){for(let t of[5,15,45]){await new Promise(e=>setTimeout(e,t*1e3));let n=[];for(let t of e)try{await this.sfx(t),this.want.has(t)&&this.loop(t,this.want.get(t),1)}catch{n.push(t)}if(!(e=n).length)return}}async start(){this.open(),this.decode(),this.ctx.state!==`running`&&this.ctx.state!==`closed`&&await this.ctx.resume().catch(()=>0)}setVol(){this.ctx&&(this.music.gain.value=this.vol.music*.8,this.fx.gain.value=this.vol.fx,this.voice.gain.value=this.vol.voice*1.1)}async speak(e){let t=g4[e];if(!this.ctx||!t||this.vol.voice<=0)return;this.vbuf.has(t)||this.vbuf.set(t,fetch(`audio/v/${t}.mp3`).then(e=>e.arrayBuffer()).then(e=>this.ctx.decodeAudioData(e)).catch(()=>null));let n=performance.now(),r=await this.vbuf.get(t);if(!r||performance.now()-n>900||this.ctx.state!==`running`)return;try{this.talk?.stop()}catch{}let i=this.talk=this.ctx.createBufferSource();i.buffer=r,i.connect(this.voice),i.start(),this.played[`v:`+t]=1;let a=this.music.gain,o=this.ctx.currentTime,s=this.vol.music*.8;a.cancelScheduledValues(o),a.setTargetAtTime(s*.45,o,.15),a.setTargetAtTime(s,o+r.duration+.2,.5)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}live=0;play(e,t=1,n=1,r=0,i=0){this.played[e]=(this.played[e]||0)+1;let a=this.buf.get(e);if(!this.ctx||!a||this.ctx.state!==`running`||this.live>=(e===`chime`||e===`pupcry`||t>=.5?22:16))return;this.live++;let o=this.ctx.createBufferSource();o.buffer=a,o.playbackRate.value=n;let s=this.ctx.createGain();s.gain.value=t;let c=o;if(i){let e=this.ctx.createBiquadFilter();e.type=`lowpass`,e.frequency.value=i,c.connect(e),c=e}c.connect(s);let l=this.ctx.createStereoPanner?.();l?(l.pan.value=Math.max(-1,Math.min(1,r)),s.connect(l),l.connect(this.fx)):s.connect(this.fx),o.onended=()=>{this.live--},o.start()}at(e,t,n=1,r=1,i=26){let a=t.x-this.ear.x,o=t.z-this.ear.z,s=B(a,o),c=n/(1+(s/i)**1.6*3);c<.012||this.play(e,c,r,s>.5?(a*this.right.x+o*this.right.z)/s*Math.min(1,s/6)*.8:0,s>20?Math.max(900,9e3-s*70):0)}loop(e,t,n=1.5){if(this.want.set(e,t),!this.ctx||!this.ready)return;let r=this.loops.get(e);if(!r){if(t<=0)return;let n=this.buf.get(e);if(!n)return;let i=this.ctx.createBufferSource(),a=this.ctx.createGain();i.buffer=n,i.loop=!0,i.loopStart=.08,i.loopEnd=.08+t3[e],a.gain.value=0,i.connect(a),a.connect(this.fx),i.start(0,Math.random()*t3[e]),r={g:a,s:i,v:0},this.loops.set(e,r)}if(Math.abs(r.v-t)<.01)return;r.v=t;let i=this.ctx.currentTime;r.g.gain.cancelScheduledValues(i),r.g.gain.setValueAtTime(r.g.gain.value,i),r.g.gain.linearRampToValueAtTime(t,i+n)}mood(e){this.now=e;let t=e&&e3[e].find(e=>e in n3)||``;(t!==this.tune||this.cue?.n!==t&&this.ready)&&(this.tune=t,this.ready&&this.swap(e===`calm`||e===`den`?3.2:1.6))}now=``;tune=``;cue=null;bytes(e){let t=this.raw.get(e);return t||((t=pr(fetch(`audio/${e}.mp3`).then(t=>{if(!t.ok)throw Error(e);return t.arrayBuffer()}),15e3)).catch(()=>this.raw.delete(e)),this.raw.set(e,t)),t}async swap(e){let t=this.tune,n=this.ctx,r=this.cue;if(r?.n===t)return;let i=()=>{if(!r||this.cue===r)return;let t=n.currentTime;r.g.gain.cancelScheduledValues(t),r.g.gain.setValueAtTime(r.g.gain.value,t),r.g.gain.linearRampToValueAtTime(0,t+e),r.s.stop(t+e+.1),r.s.onended=()=>r.g.disconnect()},a;if(!t){this.cue=null,i();return}try{a=await new OfflineAudioContext(2,1,32e3).decodeAudioData((await this.bytes(t)).slice(0))}catch(e){console.warn(`music`,t,e),this.raw.delete(t);return}if(this.tune!==t||this.cue!==r)return;let o=n.createBufferSource(),s=n.createGain();o.buffer=a,o.loop=!0,o.loopStart=.15,o.loopEnd=.15+n3[t],s.gain.value=0,o.connect(s),s.connect(this.music),o.start(0,.15),s.gain.linearRampToValueAtTime(.82,n.currentTime+e),this.cue={n:t,g:s,s:o},this.played[t]=1,i()}step(e,t,n,r){let i=performance.now();if(i-this.lastStep<28)return;this.lastStep=i;let a=e.kind===`bear`?2:e.kind===`musk`?1.7:e.kind===`hare`?.22:e.kind===`pup`?.3:e.kind===`wolf`?.7:1.1;this.at(r===`ice`?`ice`+(1+(Math.random()*2|0)):r===`deep`?`deep`+(1+(Math.random()*2|0)):`step`+(1+(Math.random()*3|0)),t,(.16+Math.min(.3,n*.03))*a*(r===`grass`?.45:1),(.9+Math.random()*.25)/Math.sqrt(a)*(r===`grass`?.62:1),9)}howl(e,t=1){this.at(`howl`+(1+(Math.random()*4|0)),e.pos,t,e.voice*(.96+Math.random()*.08),70)}},i3=[1,.93,.86,.79,.72,.66,.6],a3=class{free=new URLSearchParams(location.search).has(`uncap`);eco=!1;lock=!1;floor=!1;calm=!1;at=0;last=0;lastRaf=0;due=0;gap=new Float32Array(24);gi=0;hz=16.7;n=0;late=0;sum=0;cpu=0;bad=0;good=0;wait=14;tried=!1;fps=60;get scale(){return this.free?1:i3[this.at]*(this.eco?.8:1)}get T(){return this.calm?50:this.eco||this.lock?1e3/30:1e3/60}tick(e){let t=e-this.lastRaf;if(this.lastRaf=e,t>0&&t<100&&(this.gap[this.gi++%24]=t,this.gi%24==0&&(this.hz=this.mid())),!this.free){let t=this.T;if(e<this.due-this.hz*.45)return-1;let n=e-this.due;this.due=Math.abs(n)<this.hz*.3||n>t?e+t:this.due+t}let n=this.last?e-this.last:1e3/60;return this.last=e,n/1e3}mid(){let e=this.gap;for(let t=0;t<24;t++){let n=0;for(let r=0;r<24;r++)(e[r]<e[t]||e[r]===e[t]&&r<t)&&n++;if(n===11)return e[t]}return this.hz}rest(){this.last=this.lastRaf=this.due=0,this.clear()}clear(){this.n=this.late=this.sum=this.cpu=0}watch(e,t){if(e>.5)return this.clear(),null;let n=this.T/1e3;if(this.n++,this.sum+=e,this.cpu+=t,e>n*1.45&&this.late++,this.sum<1)return null;this.fps=this.n/this.sum;let r=this.late/this.n,i=this.fps<.72/n,a=this.cpu/this.n>n*1e3*.75;if(this.clear(),this.free||this.calm)return null;if(r>.12||this.fps<.9/n)return this.good=0,++this.bad<2?null:(this.bad=0,this.tried&&=(this.wait=Math.min(600,this.wait*2),!1),!a&&this.at<i3.length-1?(this.at=Math.min(i3.length-1,this.at+(i?2:1)),`res`):!this.floor&&!this.eco?(this.at=Math.min(this.at,2),`down`):!this.lock&&!this.eco?(this.lock=!0,this.at=Math.min(this.at,2),this.wait=Math.max(this.wait,90),`res`):null);if(this.bad=0,r>.03)return this.good=0,null;if(++this.good>8&&(this.tried=!1),this.good<this.wait)return null;if(this.good=0,this.at>0)this.at--;else if(this.lock)this.lock=!1,this.at=3;else return null;return this.tried=!0,`res`}reset(){this.at=0,this.lock=this.tried=!1,this.bad=this.good=0,this.clear()}},o3=(e,t,n)=>`<g class="v-${e}"><g transform="translate(0 ${t})"><path d="M8 13C40 2 92 0 146 6 98 8 50 11 8 13z" fill="#0b131d" fill-opacity=".55" stroke="#fff" stroke-opacity=".22" stroke-width=".7"/><clipPath id="c-${e}"><rect class="cl-${e}" x="0" y="-4" width="146" height="24"/></clipPath><path class="f-${e}" d="M8 13C40 2 92 0 146 6 98 8 50 11 8 13z" clip-path="url(#c-${e})"/><svg x="-9" y="3" width="15" height="15" viewBox="0 0 48 48" class="ci">${n}</svg></g></g>`,s3=`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="trn"><rect x="16" y="6" width="16" height="30" rx="3"/><path d="M8 40c8 4 24 4 32 0m0 0l-5-1m5 1l-1 5"/></svg>`,c3=`<svg viewBox="0 0 64 78"><path id="hd" d="M24 4a7 7 0 0 1 7 7v18.6a6 6 0 0 1 10.6 2.4 5.8 5.8 0 0 1 10.2 3 5.4 5.4 0 0 1 9.2 4V52c0 15-9 23-21 23h-3c-8 0-13-3.6-17-10L7.4 50.4a6 6 0 0 1 9.2-7.6l.4.5V11a7 7 0 0 1 7-7z" fill="#fff" stroke="#0b131d" stroke-width="3.6" stroke-linejoin="round"/><path d="M31 34v9M41.6 36v8M51.8 39v7" stroke="#0b131d" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/></svg>`,l3=`<svg viewBox="0 0 40 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20 20 8l12 12M8 34l12-12 12 12" stroke="#0b131d" stroke-width="10"/><path d="M8 20 20 8l12 12M8 34l12-12 12 12" stroke="#ffc24e" stroke-width="5.4"/></svg>`,u3={scent:`b2`,howl:`b4`,stalk:`b3`,pounce:`b1`,flank:`b5`,drive:`b5`,follow:`b5`,ambush:`b5`},d3=Array.from({length:16},(e,t)=>({x:Math.cos(t*Math.PI/8),y:Math.sin(t*Math.PI/8)})),f3=class{root;q=e=>this.root.querySelector(e);subT=0;cache={};windA=0;mk;labels=[];constructor(e){this.root=e,e.innerHTML=`
    <div class="sniff"></div><div class="frost"></div><div class="hurt"></div><div class="bars"><i></i><i></i></div>
    <div class="hud">
      <div class="tl"><svg class="claws" viewBox="-14 -2 166 62">${o3(`warm`,0,Z.flame)}${o3(`food`,19,Z.meat)}${o3(`sta`,38,Z.bolt)}</svg><div class="pack"></div></div>
      <div class="top"><div class="obj"><i></i><b></b><u></u><span class="limits"></span></div><div class="alert"><svg viewBox="0 0 120 34"><path d="M10 26C34 4 86 4 110 26" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/><path class="al" d="M10 26C34 4 86 4 110 26" stroke-width="3.4" fill="none" pathLength="100" stroke-dasharray="0 100"/><path d="M52 27c2-6 14-6 16 0-2 5-14 5-16 0z" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="60" cy="27" r="2.2" fill="#fff"/></svg></div><div class="bear"><b></b><i><u></u></i><em>${Z.meat}</em><i class="k"><u></u></i></div></div>
      <div class="tr"><button data-act="pause" class="pz" aria-label="暫停">${Z.pause}</button><button data-act="map" class="mm" aria-label="地圖"><canvas width="184" height="184"></canvas><i class="wind">${Z.wind}</i><b data-n=""></b></button></div>
      <div class="mk"><div><i></i><b></b><u></u></div></div>
      <div class="stick"><div class="knob"></div></div>
      <div class="btns"><button data-act="pounce" class="b1" aria-label="撲">${Z.pounce}</button><button data-act="scent" class="b2" aria-label="嗅">${Z.scent}</button><button data-act="stalk" class="b3" aria-label="潛">${Z.stalk}</button><button data-act="howl" class="b4" aria-label="嚎">${Z.howl}</button><i class="ring"><u></u></i><button data-act="cmd" class="b5" aria-label="群">${Z.cmd}</button>
        <div class="wheel"><div data-ord="drive">${Z.drive}<b>驅趕</b></div><div data-ord="flank">${Z.flank}<b>包抄</b></div><div data-ord="ambush">${Z.ambush}<b>伏擊</b></div><div data-ord="follow">${Z.follow}<b>跟隨</b></div></div></div>
      <div class="hand"><u>${l3}</u><i><s></s>${c3}</i></div>
    </div>
    <div class="sub"></div><div class="cue"></div><div class="fam"></div><div class="pop"></div><div class="fade"></div><div class="tags"></div><div class="panel"></div><div class="toast"></div><div class="rot"><div>${s3}</div></div>`,this.mk=this.q(`.mk`),this.cold=[...this.q(`.hud`).children,...this.q(`.wheel`).children,...e.children].filter(e=>!e.matches(`.hud,.fade`));for(let e of this.cold)e.style.display=`none`;let t=function(e){let t=new Map,n=-1e9,r=null;addEventListener(`pointerdown`,e=>r=e.target,!0),e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`)return;let n=(e=>!e?.closest||e.closest(`input,[data-act],[data-hold]`)?null:e.closest(`button`)||(e.closest(`.panel.on`)?e:null))(e.target);n&&t.set(e.pointerId,{t:n,x:e.clientX,y:e.clientY})},!0),addEventListener(`pointercancel`,e=>t.delete(e.pointerId),!0),addEventListener(`pointerup`,e=>{let r=t.get(e.pointerId);r&&(t.delete(e.pointerId),B(e.clientX-r.x,e.clientY-r.y)>28||!r.t.isConnected||(n=performance.now(),r.t.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,clientX:e.clientX,clientY:e.clientY}))))},!0);let i=e=>{let t=e.target;return e.detail>0&&!!r&&!!t?.contains&&!t.contains(r)&&!r.contains(t)};return addEventListener(`click`,e=>{e.isTrusted&&(i(e)||performance.now()-n<600&&e.pointerType!==`mouse`&&!e.target?.closest?.(`input`))&&(e.stopImmediatePropagation(),e.preventDefault())},!0),()=>t.clear()}(e),n=function(e){let t=null,n=(e=!1)=>{if(!t)return;let{b:n,t:r}=t;clearTimeout(r),t=null,n.classList.remove(`on`),e||(n.classList.add(`no`),setTimeout(()=>n.classList.remove(`no`),450))};e.addEventListener(`pointerdown`,e=>{let r=e.target?.closest?.(`[data-hold]`);r&&!t&&(r.classList.remove(`no`),r.classList.add(`on`),t={id:e.pointerId,b:r,x:e.clientX,y:e.clientY,t:window.setTimeout(()=>{t?.b===r&&(n(!0),r.isConnected&&r.closest(`.panel.on`)&&r.dispatchEvent(new Event(`held`)))},600)})},!0);for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{t?.id===e.pointerId&&n()},!0);return addEventListener(`pointermove`,e=>{t?.id===e.pointerId&&B(e.clientX-t.x,e.clientY-t.y)>40&&n()},!0),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`blur`,()=>n()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&n()}),()=>n()}(e);this.letGo=()=>{t(),n()};let r=()=>{let e=getComputedStyle(document.documentElement);this.sl=parseFloat(e.getPropertyValue(`--sl`))||0,this.sr=parseFloat(e.getPropertyValue(`--sr`))||0,this.sb=parseFloat(e.getPropertyValue(`--sb`))||0,this.st=parseFloat(e.getPropertyValue(`--st`))||0,this.layoutControls(),this.controls=[]};r(),addEventListener(`resize`,()=>{r(),this.rehand()})}layoutControls(){let e=innerWidth*.55-this.sr,t=e<369||innerWidth-this.sl-this.sr<600,n=Math.max(0,Math.min(16,e-220));this.q(`.btns`).style.right=t?this.sr+n+`px`:``;let r=innerHeight-this.st-this.sb,i=this.q(`.mm`).style,a=t&&r<(innerHeight<=330?290:innerHeight<=380?322:334);this.q(`.tr`).style.top=a?this.st+`px`:``,this.q(`.btns`).style.bottom=a?this.sb+`px`:``,i.width=i.height=a?Math.max(56,Math.min(innerHeight<=330?64:80,r-214))+`px`:``;let o=(e,n,r)=>{let i=this.q(e).style;i.right=t?n+`px`:``,i.bottom=t?r+`px`:``},s=e<220,c=r<270,l=this.q(`.tr`).style;l.gap=s?`4px`:``,l.right=s?this.sr+`px`:``;let u=c&&t?Math.min(16,Math.max(0,204+parseInt(i.height)+2-r)):0,d=e<206,f=d?Math.max(88,Math.min(112,Math.floor(e)-88)):s?116:119,p=this.q(`.b1`).style,m=Math.min(88-u,f-24);p.width=p.height=m<88?m+`px`:``,this.root.style.setProperty(`--paw`,p.width||`88px`);let h=this.q(`.b2`).style;h.width=h.height=s||u>8?`56px`:``;let g=c?144-u:152,_=c?116-u:120;o(`.b2`,d?f+32:s?148:150,9),o(`.b3`,d?f+28:s?144:155,g);let v=Math.min(14,f-88);o(`.b4`,v,g),o(`.ring`,v,g);let y=this.q(`.b5`).style,b=d?28:31;y.width=y.height=d?`56px`:``,o(`.b5`,f-b,_-b),o(`.wheel`,f,_);for(let[e,n,r]of[[`flank`,d?-60:s?-62:-66,0],[`ambush`,Math.min(75,f-28),0],[`drive`,0,c?-60:-62],[`follow`,d?-4:0,Math.min(76,_-28)]]){let i=this.q(`[data-ord=`+e+`]`).style;i.left=(t?n:Math.sign(n)*70)+`px`,i.top=(t?r:Math.sign(r)*64)+`px`}}letGo=()=>{};cold;set(e,t,n){this.cache[e]!==t&&(this.cache[e]=t,n())}async prime(){let e=[`.obj b`,`.sub`,`.pop`,`.toast`].map(e=>this.q(e)),t=[`家人！呼喚找黑杉鐵尾`,`狼群走散了`,`細雪黑杉鐵尾`,`+2`],n=()=>new Promise(e=>{requestAnimationFrame(e),setTimeout(e,90)});for(let e of this.cold)e.style.display=``,await n();this.root.classList.add(`prime`),await n();for(let[r,i]of e.entries())i.textContent=t[r],await n();this.q(`.obj i`).innerHTML=this.q(`.cue`).innerHTML=this.q(`.bear b`).innerHTML=Z.scent,[`@pounce`,`@warn`,`@dig`].forEach((e,t)=>this.label(t,300+t*60,160,e,[``,`weak`,`go`][t])),this.duel(1),this.showHand(`howl`),await n(),this.root.classList.add(`chorus`,`jump`),this.showHand(`pounce`),await n(),this.root.classList.remove(`chorus`,`jump`),this.duel(null),this.showHand(`move`),this.mk.querySelector(`b`).innerHTML=Z.follow,this.marker(co.w/2,co.h/2,!0,null,.5,!0);let r=this.q(`.fam`);r.innerHTML=`<i class="new">${Z.head}</i><i></i><i></i>`,r.style.opacity=`1`;for(let e=0,t=performance.now();e<12&&performance.now()-t<600;e++)await n();r.style.opacity=``,r.replaceChildren(),this.showHand(``),this.marker(0,0,!1),this.mk.className=`mk`,this.root.classList.remove(`prime`);for(let t of e)t.textContent=``;this.q(`.obj i`).innerHTML=this.q(`.cue`).innerHTML=this.q(`.bear b`).innerHTML=``,this.cache={},this.nums={};for(let e of this.labels)e.remove();this.labels=[],this.labelStyle.length=this.labelText.length=this.labelOn.length=this.labelPos.length=0}show(e){this.root.classList.toggle(`play`,e),e&&(this.controls=[])}calm(){this.low={},this.was={},this.till={},this.sos={},this.pack([])}low={};was={};till={};sos={};vitals(e,t,n,r,i,a=!1){let o=performance.now(),s=this.gauge(`warm`,e,o,a),c=this.gauge(`food`,t,o,!1),l=this.gauge(`sta`,n,o,!1),u=!(s||c||l);this.num(`bare`,+u)&&this.q(`.tl`).classList.toggle(`bare`,u);let d=Math.round(r*50)/50,f=Math.round(i*50)/50;this.num(`cold`,d)&&this.veil(`.frost`,d),this.num(`hurt`,f)&&this.veil(`.hurt`,f)}nums={};num(e,t){return this.nums[e]!==t&&(this.nums[e]=t,!0)}veil(e,t){let n=this.q(e);n.style.opacity=String(t),n.style.visibility=t>0?`visible`:`hidden`}gauge(e,t,n,r){e!==`sta`&&t>(this.was[e]??t)+.03&&(this.till[e]=n+2600),this.was[e]=t;let i=(this.low[e]=t<(this.low[e]?.7:.42))||n<(this.till[e]||0)||r;this.num(`v`+e,+i)&&this.q(`.v-`+e).classList.toggle(`hid`,!i);let a=Math.round(t*60)/60;return i&&this.num(e,a)&&(this.root.querySelector(`.cl-${e}`).setAttribute(`width`,String(8+138*a)),this.root.querySelector(`.f-${e}`).classList.toggle(`low`,a<.25)),i}shownMates=[];pack(e){let t=performance.now(),n=this.shownMates,r=0,i=!1;for(let a of e){if(a.hurt&&(this.sos[a.name]=t+3e3),t>=(this.sos[a.name]||0))continue;let e=n[r];e&&e.name===a.name&&e.color===a.color&&e.hurt===a.hurt&&e.here===a.here&&Math.round(e.sta*12)===Math.round(a.sta*12)||(e?Object.assign(e,a):n.push({...a}),i=!0),r++}(i||n.length!==r)&&(n.length=r,this.q(`.pack`).innerHTML=n.map(e=>`<div class="m ${e.here?``:`away`} ${e.hurt?`hurtm`:``}"><svg viewBox="0 0 44 44" class="r"><circle cx="22" cy="22" r="20" pathLength="100" stroke-dasharray="${Math.round(e.sta*100)} 100"/></svg><span style="color:${e.color}">${Z.head}</span></div>`).join(``))}lock=null;objective(e,t=``,n=0,r=0){if(this.lock&&([e,t]=this.lock,n=r=0),this.cache.icon!==e||this.cache.word!==t){this.cache.icon=e,this.cache.word=t,this.cache.obj=e+t;let n=this.q(`.obj`);n.querySelector(`i`).innerHTML=e?Z[e]:``,this.mk.querySelector(`b`).innerHTML=Z[e||`follow`];let r=n.querySelector(`b`);r.textContent!==t&&(r.textContent=t,t&&this.again(n,`in`)),n.classList.toggle(`off`,!e)}this.num(`dots`,r?r*1024+n:0)&&(this.q(`.obj u`).innerHTML=Array.from({length:r},(e,t)=>`<s class="${t<n?`on`:``}"></s>`).join(``))}limits=!1;chorus(e,t,n){this.limits=!0,this.cache.relay=``;let r=this.q(`.obj .limits`);r.classList.remove(`late`),r.innerHTML=`${Z.clock}<span class="${t?`lost`:``}">${e}</span><span class="${n>2?`lost`:``}">✕ ${n}/2</span>`}relay(e=``,t=!1,n=!1,r=!1){this.limits=!!e,this.set(`relay`,e+t+n+r,()=>{let i=this.q(`.obj .limits`);i.classList.toggle(`late`,r),i.innerHTML=e?`${Z.clock}${e}${n?Z.safe:`<i class="nodrop${t?` lost`:``}" aria-label="途中不放下">${Z.drop}</i>`}`:``})}cueT=0;cue(e,t=!1){this.cueT=performance.now()+1500;let n=this.q(`.cue`);n.innerHTML=Z[e],n.className=`cue`+(t?` good`:``)+(e===`left`||e===`right`?` go `+e:``),this.q(`.pop`).classList.remove(`on`),this.again(n,`on`)}join(e,t,n,r){let i=this.q(`.fam`);i.innerHTML=e.map((e,n)=>`<i class="${n===t?`new`:``}" ${e?`style="color:${e}"`:``}>${e?Z.head:``}</i>`).join(``);let a=i.children[t];a.style.setProperty(`--x`,`calc(${Math.round(n-37-55*t)}px - var(--sl))`),a.style.setProperty(`--y`,`calc(${Math.round(r-37)}px - var(--st))`),this.again(i,`on`)}say(e,t=4.5){let n=this.q(`.sub`);n.textContent=e;let r=e=>{n.classList.toggle(`on`,e),this.root.classList.toggle(`saying`,e)};r(!!e&&t>0),e&&(this.busy=performance.now()+t*1e3+500,this.q(`.toast`).classList.remove(`on`)),this.drop(this.subT),this.subT=this.later(()=>r(!1),t*1e3)}jobs=new Map;jobN=0;heldAt=0;run(e){let t=this.jobs.get(e);t.at=performance.now(),t.id=window.setTimeout(()=>{this.jobs.delete(e),t.f()},t.left)}later(e,t){let n=++this.jobN;return this.jobs.set(n,{f:e,left:t,at:0,id:0}),this.heldAt||this.run(n),n}drop(e){let t=this.jobs.get(e);t&&(clearTimeout(t.id),this.jobs.delete(e))}hold(e){let t=performance.now();if(e!==!!this.heldAt){document.documentElement.classList.toggle(`held`,e);for(let t of this.q(`.fade`).getAnimations())e?t.pause():t.play();if(e){this.letGo(),this.heldAt=t;for(let e of this.jobs.values())e.at&&=(clearTimeout(e.id),e.left=Math.max(0,e.left-(t-e.at)),0)}else{let e=t-this.heldAt;this.heldAt=0,this.busy+=e,this.cueT+=e;for(let e of[...this.jobs.keys()])this.run(e)}}}busy=0;upwind(e){this.num(`upw`,+e)&&this.q(`.wind`).classList.toggle(`bad`,e)}wind(e){let t=e-this.windA;this.windA+=Math.atan2(Math.sin(t),Math.cos(t)),this.num(`wind`,Math.round(this.windA*25))&&((this.windE||=this.q(`.wind`)).style.transform=`rotate(${this.windA.toFixed(2)}rad)`)}windE=null;sl=0;sr=0;st=0;sb=0;place(e){this.set(`pl`,e,()=>{let t=this.q(`.mm b`);t.dataset.n=e,this.again(t,`in`)})}miniCanvas;get mini(){return this.miniCanvas||=this.root.querySelector(`.mm canvas`)}alert(e){let t=e===null?-1:Math.round(e*32);if(!this.num(`al`,t)||(this.num(`alo`,t<0?0:1)&&this.q(`.alert`).classList.toggle(`on`,t>=0),t<0))return;let n=this.root.querySelector(`.al`),r=t/32;n.setAttribute(`stroke-dasharray`,`${Math.round(r*100)} 100`),this.num(`alc`,r>.75?2:+(r>.4))&&n.setAttribute(`stroke`,r>.75?`#ff7b4a`:r>.4?`#ffd27a`:`#dfe9f3`)}bear(e,t=0,n=1){let r=Math.round(t*100),i=Math.round(n*100);if(this.cache.bear===(e||``)&&this.nums.level===r&&this.nums.meat===i)return;this.cache.bear=e||``,this.nums.level=r,this.nums.meat=i;let a=this.q(`.bear`);a.classList.toggle(`on`,!!e),e&&(this.set(`beari`,e,()=>a.querySelector(`b`).innerHTML=Z[e]),a.querySelector(`i u`).style.width=t*100+`%`,a.classList.toggle(`solo`,n<0),a.querySelector(`i.k u`).style.width=Math.max(0,n)*100+`%`)}sting(){this.again(this.q(`.bear`),`hit`)}controls=[];spots=[];used=0;measureControls(){if(!this.controls.length)for(let e of this.root.querySelectorAll(`.tr button,.btns button,[data-ord]`))this.controls.push(e.getBoundingClientRect());return this.controls.length-(this.root.classList.contains(`demo`)||this.root.classList.contains(`cmdopen`)?0:4)}locate(e,t,n){let r=this.measureControls(),i=this.sl+n,a=co.w-this.sr-n,o=this.st+(this.limits?78:48)+n,s=co.h-this.sb-n,c=this.q(`.stick`).style,l=parseFloat(c.left)||this.sl+(co.w<=620?76:104),u=parseFloat(c.top)||co.h-this.sb-100,d=Math.max(i,Math.min(a,e)),f=Math.max(o,Math.min(s,t)),p=this.spots[this.used]||={x:0,y:0,r:0};p.x=d,p.y=f,p.r=n;for(let e=0;e<Math.max(co.w,co.h);e+=12)for(let t=0;t<(e?d3.length:1);t++){let c=Math.max(i,Math.min(a,d+d3[t].x*e)),m=Math.max(o,Math.min(s,f+d3[t].y*e));if((c-l)**2+(m-u)**2<(58+n)**2)continue;let h=!0;for(let e=0;e<r;e++){let t=this.controls[e];if(c+n>t.left&&c-n<t.right&&m+n>t.top&&m-n<t.bottom){h=!1;break}}if(h){for(let e=0;e<this.used;e++){let t=this.spots[e];if((c-t.x)**2+(m-t.y)**2<(n+t.r)**2){h=!1;break}}if(h)return p.x=c,p.y=m,this.used++,p}}return n===54?this.locate(e,t,36):(this.used++,p)}marker(e,t,n,r=null,i=0,a=!1,o=t){let s=this.mk;if(this.used=0,performance.now()<this.cueT&&t>co.h*.6&&(n=!1),this.num(`mko`,+n)&&(s.style.opacity=n?`1`:`0`),!n)return;let c=this.locate(e,t,a?54:r===null?36:41);a=c.r===54;let l=Math.round(c.x*2),u=Math.round(c.y*2);this.num(`mkx`,l*8192+u)&&(s.style.transform=`translate(${l/2}px,${u/2}px)`),this.num(`mkc`,(r===null?0:2)+ +a)&&(s.className=`mk`+(r===null?``:` edge`)+(a?` big`:``)),this.num(`mkk`,Math.round(i*100))&&s.style.setProperty(`--k`,i.toFixed(2));let d=r??(c.x===e&&c.y===o?Math.PI:Math.atan2(e-c.x,c.y-o));this.num(`mka`,Math.round(d*100))&&s.style.setProperty(`--a`,d+`rad`)}labelAngle=[];labelOn=[];labelPos=[];labelStyle=[];labelText=[];label(e,t,n,r,i=``){let a=this.labels[e];if(a||(a=document.createElement(`div`),this.q(`.hud`).append(a),this.labels[e]=a),(this.labelStyle[e]!==i||this.labelText[e]!==r)&&(this.labelStyle[e]=i,this.labelAngle[e]=null,a.className=`lb `+i+(r[0]===`@`?` ic`:``)),this.labelText[e]!==r){this.labelText[e]=r,a.dataset.t=r;let[t,n]=r.split(` `);r[0]===`@`?a.innerHTML=pc(t)+(n?`<b>${n}</b>`:``):a.textContent=r}let o=t,s=n,c=this.nums.foe?130:88;if(n<c&&r[0]===`@`&&(t+=Math.min(1,(c-n)/16)*62,n=c),this.labelOn[e]!==!!r&&(this.labelOn[e]=!!r,a.style.display=r?``:`none`),!r)return;let l=this.locate(t,n-21,r.includes(` `)?39:24),u=r[0]===`@`&&(Math.abs(l.x-o)>1||Math.abs(l.y+21-s)>1),d=u?Math.round(Math.atan2(o-l.x,l.y-s)*100):null;this.labelAngle[e]!==d&&(this.labelAngle[e]=d,a.classList.toggle(`point`,u),d!==null&&a.style.setProperty(`--a`,d/100+`rad`));let f=Math.round(l.x*2),p=Math.round((l.y+21)*2),m=f*8192+p;this.labelPos[e]!==m&&(this.labelPos[e]=m,a.style.translate=`calc(${f/2}px - 50%) calc(${p/2}px - 100%)`)}labelsOff(e){for(let t=e;t<this.labels.length;t++)this.labelOn[t]&&(this.labels[t].style.display=`none`,this.labelOn[t]=!1)}hk=``;now=!1;hand(e,t=!1){this.hk=e,this.now=t}get asks(){return this.hk}coax(e){this.reeling||this.showHand(e)}auto(e){this.num(`aut`,+e)&&this.root.classList.toggle(`auto`,e)}press(e){let t=u3[e];if(!t)return;let n=this.q(`.`+t);this.root.classList.add(`auto`),n.classList.add(`hit`),this.later(()=>{n.classList.remove(`hit`),this.root.classList.toggle(`auto`,!!this.nums.aut)},420)}aim(e){let t=Math.round(e/(Math.PI/8));if(this.num(`aim`,t)){let e=this.q(`.hand`),n=-t*Math.PI/8;e.style.setProperty(`--an`,n.toFixed(2)+`rad`),e.style.setProperty(`--ux`,Math.sin(n).toFixed(2)),e.style.setProperty(`--uy`,(-Math.cos(n)).toFixed(2))}}rehand(){let e=this.cache.hand;if(e){this.cache.hand=`~`,this.showHand(e);for(let e of this.q(`.hand`).getAnimations({subtree:!0}))e.currentTime=0}}lookDistance=90;lookPath(e){let t=innerWidth,n=this.measureControls();for(let r of[1,.8,.65,.5,.4]){let i=Math.min(80,t*.1)*r;for(let a=Math.round(innerHeight*.33);a>=this.st+36*r;a-=2)for(let o=Math.round(t*.58);o>=t*.45+i;o-=2){let t=!0;for(let e=0;e<n;e++){let n=this.controls[e];if(o+i+55*r>=n.left&&o-i-36*r<=n.right&&a+88*r>=n.top&&a-36*r<=n.bottom){t=!1;break}}if(t){this.lookDistance=Math.min(90,Math.floor(2*i)),e.style.setProperty(`--look`,String(r)),e.style.left=o+`px`,e.style.top=a+`px`;return}}}this.lookDistance=Math.min(80,Math.floor(t*.1)),e.style.setProperty(`--look`,`.5`),e.style.left=t*.51+`px`,e.style.top=this.st+20+`px`}showHand(e){this.cache.hand!==e&&this.set(`hand`,e,()=>{let t=this.q(`.hand`),n=u3[e],r=n===`b5`;if(this.root.querySelectorAll(`.guide`).forEach(e=>e.classList.remove(`guide`)),this.root.querySelectorAll(`.wheel .want`).forEach(e=>e.classList.remove(`want`)),this.root.classList.toggle(`demo`,r),!e)t.className=`hand`;else{if(e===`look`)this.lookPath(t);else{let e=this.q(n?`.`+n:`.stick`).getBoundingClientRect();t.style.left=`${e.x+e.width/2}px`,t.style.top=`${e.y+e.height/2}px`}if(n&&this.q(`.`+n).classList.add(`guide`),t.style.removeProperty(`--gx`),t.style.removeProperty(`--gy`),r){let n=this.q(`[data-ord=`+e+`]`);n.classList.add(`want`),t.style.setProperty(`--gx`,n.style.left),t.style.setProperty(`--gy`,n.style.top)}t.className=`hand on h-`+e+(/^(move|soft|dash)$/.test(e)?` h-way`:``)}})}reeling=0;wasJump=!1;reel(e,t){let n=-1,r=this.panel(`<div class="rd">${e.map(()=>`<s></s>`).join(``)}</div>`,`reel`);this.aim(0),this.wasJump=this.root.classList.contains(`jump`),this.root.classList.add(`reeling`);let i=()=>{this.drop(this.reeling),++n>=e.length?(this.unreel(),t()):(this.root.querySelectorAll(`.btns button`).forEach(t=>t.classList.toggle(`lock`,!t.matches(`.b1,.`+(u3[e[n]]||`b1`)))),r.querySelectorAll(`.rd s`).forEach((e,t)=>e.classList.toggle(`on`,t<=n)),this.root.classList.contains(`chorus`)&&this.root.classList.toggle(`jump`,e[n]===`pounce`),this.cache.hand=`~`,this.showHand(e[n]),this.reeling=this.later(i,3300))};r.onpointerdown=e=>{e.preventDefault(),i()},i()}unreel(){this.reeling&&(this.drop(this.reeling),this.reeling=0,this.root.classList.remove(`reeling`),this.root.classList.toggle(`jump`,this.wasJump),this.showHand(``),this.cache.ul=``,this.need([`pause`,`pounce`]),this.q(`.panel`).onpointerdown=null)}get allowed(){return this.can}get hushed(){let e=this.cache.obj||``;return!e||e.startsWith(`hush`)||e.startsWith(`still`)}can=[];seen={};unlock(e){this.can=e,this.seen={},this.cache.ul=``,this.need([`pause`,`pounce`])}need(e){if(this.reeling)return;let t=performance.now();for(let n of e)this.seen[n]=t;let n=0;for(let e=0;e<this.can.length;e++)t-(this.seen[this.can[e]]??-1e9)<4e3&&(n|=1<<e);if(!this.cache.ul||this.num(`need`,n)){this.nums.need=n,this.cache.ul=`on`;for(let e of this.root.querySelectorAll(`.btns button`)){let t=this.can.indexOf(e.dataset.act);e.classList.toggle(`lock`,t<0),e.classList.toggle(`quiet`,t>=0&&!(n&1<<t))}}}sniff(e){this.num(`sn`,+e)&&this.q(`.sniff`).classList.toggle(`on`,e)}act(e,t=!0){e!==this.cache.act&&(this.cache.act=e,this.q(`.b1`).innerHTML=Z[e]);let n=t&&e!==`pounce`;this.num(`alt`,+n)&&this.q(`.b1`).classList.toggle(`alt`,n)}ready(e){if(this.num(`rdy`,e)){let t=this.q(`.b1`).classList;t.toggle(`dull`,e===0),t.toggle(`hot`,e===2)}}voice(e){this.num(`vc`,+e)&&this.q(`.b4`).classList.toggle(`dull`,!e)}known(e){this.set(`kn`,e.join(),()=>this.root.querySelectorAll(`.wheel [data-ord]`).forEach(t=>t.classList.toggle(`kn`,e.includes(t.dataset.ord))))}stalkOn(e){this.num(`st`,+e)&&this.q(`.b3`).classList.toggle(`active`,e)}side(e){this.num(`side`,+e)&&this.q(`.claws`).classList.toggle(`duo`,e)}duel(e,t=``){if(t&&this.root.classList.contains(`chorus`)){let e=this.q(this.root.classList.contains(`jump`)?`.b1`:`.b4`);e.classList.remove(`good`,`miss`),requestAnimationFrame(()=>{this.root.classList.contains(`chorus`)&&e.classList.add(t)}),this.duel(null);return}let n=this.q(`.ring`);t?(n.className=`ring `+t+` flash`,this.cache.du=t):this.set(`du`,e===null?`-`:e.toFixed(2),()=>{e===null?n.classList.contains(`flash`)||(n.className=`ring`):(n.className=`ring on`+(Math.abs(e-1)<.09?` hot`:``),n.querySelector(`u`).style.transform=`scale(${(this.root.classList.contains(`chorus`)?1-.36*e:Math.max(.6,1+(1-e)*2.1)).toFixed(3)})`)})}popT=0;again(e,t){e.classList.remove(t),requestAnimationFrame(()=>e.classList.add(t))}pop(e){this.busy=Math.max(this.busy,performance.now()+1300);let t=this.q(`.pop`);t.textContent=e,this.q(`.cue`).classList.remove(`on`),this.again(t,`on`)}toasts=[];duck(e){this.num(`duck`,+e)&&this.root.classList.toggle(`duck`,e)}toast(e){if(e===`@book`&&this.toasts.includes(e)||(this.toasts.push(e),this.popT))return;let t=()=>{if(this.toasts.length&&performance.now()<this.busy){this.popT=this.later(t,300);return}let e=this.toasts.shift(),n=this.q(`.toast`);if(!e){this.popT=0;return}let[r,i]=e.split(`|`);n.innerHTML=pc(r)+(i?`<b>${i}</b>`:``),n.classList.toggle(`solo`,!i),n.classList.add(`on`),this.popT=this.later(()=>{n.classList.remove(`on`),this.popT=this.later(t,450)},i?2600:1100)};t()}tags(e){let t=this.q(`.tags`);return t.innerHTML=e,t}foe(e){this.num(`foe`,+e)&&this.root.classList.toggle(`foe`,e)}cine(e){this.root.classList.toggle(`cinema`,e),!e&&this.live&&this.tease(!1)}live=!1;tease(e){this.live=e,this.root.classList.toggle(`live`,e),e&&this.aim(0)}fade(e,t=.8,n=`#05080d`){let r=this.q(`.fade`);return r.style.background=n,r.style.transition=`opacity ${t}s`,r.style.opacity=String(e),r.style.pointerEvents=`none`,new Promise(e=>this.later(e,t*1e3))}panel(e,t=``){this.letGo(),this.unreel();for(let e of[`.cue`,`.pop`])this.q(e).classList.remove(`on`);let n=this.q(`.panel`);return n.className=`panel on `+t,n.innerHTML=e,this.root.classList.toggle(`covered`,/^dim/.test(t)),n}closePanel(){this.letGo(),this.unreel(),this.root.classList.remove(`covered`);let e=this.q(`.panel`);e.className=`panel`,e.innerHTML=``}},p3=new G,m3=class extends _s{herd;mode=`graze`;atBay=!1;weak=!1;known=0;t=x(2,8);tgt={x:0,z:0};vigil=0;kick=0;kickCd=2;slipCd=0;hits=0;top=12.4;panicY=0;down=!1;constructor(e,t,n,r,i){super(e,n?`stag`:`deer`,`deer`,r),this.herd=t,this.weak=i,this.top=i?9.3:x(12,13),i&&(this.rig.limp=0),this.scent(i?`weak`:`deer`);let a=new p(`#9a7c5b`).offsetHSL(x(-.01,.01),x(-.05,.05),x(-.05,.04));this.a.fur.u.uBase.value.copy(a),this.voice=r}think(e,t){if(!this.alive){this.wantSpeed=0;return}let n=this.herd,r=this.rig;this.kickCd-=e,this.kick-=e,this.slipCd-=e,r.want.feed=0,r.headLow=0,this.look(null);let i=this.speed;if(this.fallen>0){r.want.side=.55;return}r.want.side=0,this.sta=z(this.sta+e*(i>6?-(this.weak?.03:.008)*(1+(1-this.slow)*4.2):i>1&&n.state===`flee`?-(this.weak?.03:.008)*(1+(1-this.slow)*5):.03),0,1),this.onIce&&i>4&&this.slipCd<0&&(this.slipCd=1.1,Math.random()<(this.weak?.72:.22)&&(this.fallen=this.weak?2.6:1.5,this.sta=Math.max(0,this.sta-.34),this.env.sound.at(`icecrack`,this.pos,.7)));let a=null,o=1e9;for(let e of t){let t=V(e.pos,this.pos);t<o&&(o=t,a=e)}if(this.atBay){if(a){let e=a,i=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);if(this.kick<=0&&(this.wantYaw=this.yaw+z(P(i-this.yaw),-.55,.55)*1),this.look(e.rig.headPos),r.headLow=this.kick>0?1:.3,this.kickCd<0&&o<4.4&&Math.abs(P(i-this.yaw))<.8&&(this.kickCd=x(2.4,3.6),this.kick=.62,r.want.brace=1),this.kick>0&&this.kick<.12){r.want.brace=0,this.kick=0,r.want.rear=.55,this.env.after(.26,()=>r.want.rear=0);for(let e of t){let t=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);V(e.pos,this.pos)<3.1&&Math.abs(P(t-this.yaw))<.75&&!e.airborne&&n.onKick?.(e,this)}}}this.wantSpeed=0,o>26&&(this.atBay=!1,this.sta=.35)}else if(n.state===`flee`){this.mode=`flee`;let e=0,r=0;for(let n of t){let t=this.pos.x-n.pos.x,i=this.pos.z-n.pos.z,a=B(t,i);if(a>58)continue;let o=(1-a/58)**1.5*2.6/a*(n.rig.want.crouch>.5&&a>14?.3:1);e+=t*o,r+=i*o}let i=n.center,a=V(i,this.pos);e+=(i.x-this.pos.x)/Math.max(6,a)*.55+n.vx*.75,r+=(i.z-this.pos.z)/Math.max(6,a)*.55+n.vz*.75;for(let t of n.members)if(t!==this&&t.alive){let n=V(t.pos,this.pos);n<3&&n>.01&&(e+=(this.pos.x-t.pos.x)/n*.8,r+=(this.pos.z-t.pos.z)/n*.8)}let s=V(this.pos,n.home);s>n.range&&(e+=(n.home.x-this.pos.x)/s*(s/n.range-.8)*2.6,r+=(n.home.z-this.pos.z)/s*(s/n.range-.8)*2.6),this.panicY=Math.atan2(e,r);let c=this.panicY,l=c,u=-9;for(let e=-2;e<=2;e++){let t=c+e*.42,n=this.pos.x+Math.sin(t)*9,r=this.pos.z+Math.cos(t)*9,i=-Math.abs(e)*.22-ne(n,r)*(o<13?.35:1.4)-(io(n,r)<.03?o<14?.1:.6:0);i>u&&(u=i,l=t)}this.wantYaw=l,this.wantSpeed=this.top*(this.weak?.55+.45*Math.min(1,this.sta*2.2):1)*(o>45?.6:1),this.sta<=.02&&o<16&&(this.atBay=!0,this.wantSpeed=0,n.onBay?.(this))}else if(n.alert>.38)this.mode=`watch`,this.wantSpeed=0,n.source&&(this.face(n.source),this.look(p3.set(n.source.x,this.pos.y+1,n.source.z))),this.vigil=1;else{if(this.vigil=Math.max(0,this.vigil-e*.4),(this.t-=e)<0){this.t=x(4,11);let e=Math.random();this.mode=e<.55?`graze`:e<.85?`walk`:`watch`;let t=x(6.28),r=x(5,n.spread)*(this.weak?1.35:1);this.tgt={x:n.graze.x+Math.sin(t)*r,z:n.graze.z+Math.cos(t)*r}}this.mode===`walk`?this.go(this.tgt,this.weak?.8:1.15,1.5)<2&&(this.mode=`graze`):(this.wantSpeed=0,r.want.feed=+(this.mode===`graze`),this.mode===`watch`&&(this.vigil=.6))}}},h3=class{env;home;members=[];state=`calm`;alert=0;center=new G;vx=0;vz=0;source=null;active=!0;spread=17;range=120;calmT=0;graze;onKick=null;onBay=null;onFlee=null;reason=`eye`;constructor(e,t,n,r=1){this.env=e,this.home=t,this.graze={...t};for(let i=0;i<n;i++){let a=i===0,o=!a&&i<=r,s=new m3(e,this,o,a?.95:o?1.08:i===n-1?.74:x(.9,1),a),c=i/n*6.28+x(.6),l=a?15:x(3,12);s.place(t.x+Math.sin(c)*l,t.z+Math.cos(c)*l,x(6.28)),this.members.push(s)}this.recenter()}get alive(){return this.members.filter(e=>e.alive)}recenter(){let e=0;this.center.set(0,0,0),this.vx=this.vz=0;for(let t of this.members)if(t.alive&&!t.atBay){let n=t.weak?.3:1;this.center.x+=t.pos.x*n,this.center.z+=t.pos.z*n,this.vx+=Math.sin(t.yaw)*t.speed*n,this.vz+=Math.cos(t.yaw)*t.speed*n,e+=n}if(e){this.center.multiplyScalar(1/e);let t=B(this.vx,this.vz)||1;this.vx/=t,this.vz/=t}this.center.y=this.members[0]?.pos.y||0}near=[];foes=[];why=`eye`;sense(e,t){let n=0,r=q.uWind.value,i=B(r.x,r.z);for(let r of this.members){if(!r.alive)continue;let i=e.pos.x-r.pos.x,a=e.pos.z-r.pos.z,o=B(i,a);if(o>75)continue;let s=Math.cos(P(Math.atan2(i,a)-r.yaw)),c=r.mode===`graze`?.35:1;n=Math.max(n,(1-o/75)**1.35*z(.35+s,.05,1.2)*c*(1-t*.78)*(.25+Math.min(1,e.speed/4)))}let a=this.center.x-e.pos.x,o=this.center.z-e.pos.z,s=B(a,o),c=i>.2?(a*r.x+o*r.z)/(s*i):0,l=s<95?z((c-.45)*2,0,1)*(1-s/95)*.9*Math.min(1,i/2):0,u=e.speed>4.5?Math.max(0,1-s/58)*.7:0,d=Math.max(n,l,u);return this.why=d===l&&d>.02?`gust`:d===u&&d>.02?`ear`:`eye`,d}update(e,t){if(this.recenter(),!this.active){for(let t of this.members)t.think(e,[]);return}let n=0,r=this.near;r.length=0;for(let e of t)V(e.w.pos,this.center)<130&&r.push(e);for(let e of r){let t=this.sense(e.w,e.stealth);if(t>n){n=t;let r=this.source||={x:0,z:0};r.x=e.w.pos.x,r.z=e.w.pos.z,this.reason=this.why}}if(this.state===`calm`){this.alert=z(this.alert+(n>.05?n*.62:-.1)*e,0,1);let t=99;for(let e of r)for(let n of this.members)if(n.alive){let r=V(n.pos,e.w.pos);r<t&&(t=r)}(this.alert>=1||t<7)&&(this.state=`flee`,this.alert=1,this.calmT=0,this.onFlee?.())}else{let t=200;for(let e of r){let n=V(e.w.pos,this.center);n<t&&(t=n)}let n=this.members.some(e=>e.atBay);this.calmT=t>62&&!n?this.calmT+e:0,this.calmT>6&&(this.state=`calm`,this.alert=.36,this.graze={x:this.center.x,z:this.center.z})}let i=this.foes;i.length=r.length;for(let e=0;e<r.length;e++)i[e]=r[e].w;for(let t of this.members)t.think(e,i)}remove(){for(let e of this.members)e.remove();this.members=[]}},g3=class extends _s{far=0;stuck=0;resolve=1;focus=null;state=`come`;t=0;hero=null;bluff=!1;stagger=0;cd=3;food;away=!0;eating=!1;charging=!1;onHit=null;onNip=null;onRoar=null;left=[.66,.33];onLeave=null;floor=0;constructor(e,t){super(e,`bear`,`bear`,1.24),this.food=t,this.scent(`bear`),this.gone=!1,this.a.fur.u.uFoe.value=1}riseT=0;rise(e){this.riseT=e}enter(e,t){this.place(e,t,Math.atan2(this.food.x-e,this.food.z-t)),this.away=!1,this.ghost=!1,this.state=this.hero?`press`:`come`,this.t=9,this.cd=0}nip(e,t){this.away||this.state===`leave`||(this.resolve=Math.max(Math.min(this.floor,this.resolve),this.resolve-t),this.onNip?.(),(this.state===`eat`||Math.random()<.5)&&(this.focus=e,this.state!==`charge`&&(this.state=`warn`,this.t=.55)),this.env.sound.at(`growl`,this.pos,.9))}daunt(e){this.away||(this.resolve=Math.max(Math.min(this.floor,this.resolve),this.resolve-e))}speedDown(){this.wantSpeed=0,this.rig.speed*=.25}think(e,t){let n=this.rig;if(this.t-=e,this.cd-=e,this.stagger-=e,this.eating=!1,this.charging=!1,this.away){this.wantSpeed=0;return}if(this.riseT>0){this.riseT-=e,this.wantSpeed=0,n.want.rear=this.riseT>.35?.95:0,n.jaw=.85;return}let r=t.filter(e=>e.alive),i=V(this.pos,this.food);if(n.want.feed=0,n.headLow=0,this.state!==`leave`&&(this.resolve<=0||this.left.length&&this.resolve<this.left[0])){let e=this.resolve<=0;e||this.left.shift(),this.state=`leave`,this.far=i,this.stuck=0,n.want.rear=0,this.t=14,this.onLeave?.(e)}(!this.focus||!this.focus.alive||V(this.focus.pos,this.pos)>16)&&(this.focus=r.slice().sort((e,t)=>V(e.pos,this.pos)-V(t.pos,this.pos))[0]||null);for(let t of r){let n=t.pos.x-this.pos.x,r=t.pos.z-this.pos.z,i=B(n,r);if(i<1.3&&i>.01&&!t.airborne){let a=Math.min(1.3-i,e*6)/i;t.pos.x+=n*a,t.pos.z+=r*a}}let a=this.focus,o=a?V(a.pos,this.pos):99,s=this.hero,c=s&&s.alive?V(s.pos,this.pos):99;switch((this.state===`come`||this.state===`eat`)&&this.cd<-1&&c<30&&s.stun<=0&&(this.state=`press`,this.t=6),this.state){case`press`:if(!s||c>64||this.t<=0){this.state=`come`,this.cd=2;break}this.focus=s,this.go(s.pos,c>12?7.4+z((c-14)*.4,0,5):5.6,5),this.look(s.rig.headPos),n.headLow=.4,c<7.6&&(this.state=`warn`,this.t=1.2,this.onRoar?.());break;case`come`:this.go(this.food,3.4,2.4),a&&this.look(a.rig.headPos),i<3&&(this.state=`eat`),o<7&&this.cd<0&&(this.state=`warn`,this.t=1.5,this.onRoar?.());break;case`eat`:this.go(this.food,2.6,2),i<3&&(this.face(this.food),n.want.feed=1,this.eating=!0),o<5.5&&this.cd<0&&(this.state=`warn`,this.t=1.25,this.onRoar?.());break;case`warn`:this.wantSpeed=0,a&&(this.face(a.pos),this.look(a.rig.headPos)),n.want.rear=this.t>.35?.9:0,n.jaw=.8,this.t<=0&&(n.want.rear=0,this.state=`charge`,this.t=1.55,a&&(this.wantYaw=Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)));break;case`charge`:if(this.charging=!0,this.bluff&&a&&o<3.9){this.bluff=!1,this.charging=!1,this.state=`recover`,this.t=3,this.cd=3.5,this.speedDown(),this.onRoar?.(),this.wantYaw=Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)+2.5;break}a&&this.t>.5&&(this.wantYaw=this.yaw+z(P(Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)-this.yaw),-1.5*e*2.2,1.5*e*2.2)*4),this.wantSpeed=9.4,n.jaw=.7;for(let e of r){let t=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);V(e.pos,this.pos)<2.15&&Math.abs(P(t-this.yaw))<.95&&!e.airborne&&e.stun<=0&&(this.onHit?.(e),this.t=Math.min(this.t,.1))}this.t<=0&&(this.state=`recover`,this.t=x(1.5,2.3),this.cd=x(3.2,5));break;case`recover`:this.wantSpeed=0,n.want.shake=this.t>.9&&this.t<1.3?.7:0,this.t<=0&&(n.want.shake=0,this.state=`come`);break;case`leave`:{let t=Math.atan2(this.pos.x-this.food.x,this.pos.z-this.food.z);this.wantYaw=t,this.wantSpeed=5.2,i>this.far+.6?(this.far=i,this.stuck=0):(this.stuck+=e)>3&&(this.ghost=!0),(i>44||this.t<0)&&(this.away=!0,this.state=`away`,this.wantSpeed=0)}}}},_3=[],e6=[],t6=e=>({x:oc[e][0],z:oc[e][1]}),n6=(e,t,n,r,i,a,o=40,s=.7)=>(c,l,u)=>{let d=l*l*(3-2*l),f=t+(n-t)*d,p=r+(i-r)*d,m=e();u.pos.set(m.x+Math.sin(f)*p,m.y+a,m.z+Math.cos(f)*p),u.look.set(m.x,m.y+s,m.z),u.fov=o},r6=(e,t)=>{let n=new G;return()=>n.set((e.pos.x+t.pos.x)/2,(e.pos.y+t.pos.y)/2,(e.pos.z+t.pos.z)/2)},i6=class{g;t=0;step=``;st=0;title=``;T=null;stat=rc();gT=x(8,14);gN=0;constructor(e){this.g=e}update(e){this.t+=e,this.st+=e,this.T&&this.outing(e),this.tick(e)}go(e){this.step=e,this.st=0,this.g.hud.hand(``)}onHowl(e){}onOrder(e){}onHit(e,t){}onGrab(e){}onPupFall(e){}end(){}takeHowl(){return!1}act(){return null}onAct(){}onLand(){}pounceHint(){return null}wantsOrder(e){return this.g.hud.asks===e}ready(){return!!(this.act()||this.canDig())}skill(){let e=this.g;return this.act()||(this.canDig()?`dig`:e.actKind===`carry`||e.pups.some(t=>t.inWater>0&&V(t.pos,e.player.pos)<3.6)?`carry`:`pounce`)}get halt(){return!1}get pace(){return 4.6}lying=!1;prey(){return _3}struck(e,t,n){}cozy(){return!0}lead(){return this.g.goal}get feat(){return 0}get escort(){return!0}get lean(){return!1}get shieldingPup(){return!1}get approach(){return!1}get nosy(){return!!this.T}get shove(){return!1}get rest(){return!1}keys(){return e6}get guide(){return!1}get gaze(){return this.escort}marks(){}get wary(){return null}outing(e){let t=this.g,n=this.T;if(t.inCine||/^(over|down|feast)$/.test(this.step))return;this.stat.t+=e,this.stat.cold=Math.min(this.stat.cold,t.warmth);let r=this.cache;if(r&&r.n<3&&(r.c.a.fur.u.uSnow.value=.9-r.n*.28),n.mods.includes(`gale`)){this.gT-=e;let n=this.gT<0;t.gust=z(t.gust+e*(n?.5:-.4),0,.85),n&&this.gT<-8&&(this.gT=x(16,24),this.gN++||t.note(`gale`)),n&&t.gust>.3&&t.once(`gale`,()=>t.hud.cue(`shelter`))}}cache=null;bury(){let e=this.g,t=e.player.pos,n=rr(this.T.seed+77),r=[...e.extra,...e.herd?.members||[]].map(e=>e.pos);for(let i=0;i<80;i++){let i=n()*6.28,a=48+n()*34,o={x:t.x+Math.sin(i)*a,z:t.z+Math.cos(i)*a};if(os(o.x,o.z)<8||B(o.x,o.z)>380||Math.abs(W(o.x,o.z)-t.y)>9||r.some(e=>V(e,o)<26)||e.stage.forest.shelter(o.x,o.z)>.9)continue;let s=new _s(e.env,`deer`,`deer`,.92);s.ghost=!0,s.place(o.x,o.z,n()*6.28),s.alive=!1,s.rig.want.side=1,s.a.fur.u.uSnow.value=.9,e.extra.push(s),this.cache={p:o,n:0,c:s};let c=e.stage.scent.add(`kill`);e.stage.scent.lay(c,[[t.x+Math.sin(i+.5)*9,t.z+Math.cos(i+.5)*9],[t.x+Math.sin(i+.16)*a*.5,t.z+Math.cos(i+.16)*a*.5],[o.x,o.z]],230,120);return}}canDig(){let e=this.cache;return e&&e.n<3&&V(e.p,this.g.player.pos)<2.8?`dig`:null}dig(){let e=this.g,t=this.cache,n=e.player;t.n++,n.face(t.p),n.rig.want.feed=1,n.rig.want.shake=.5,e.after(.35,()=>{n.rig.want.shake=0,n.rig.want.feed=0}),e.stage.puffs.burst(t.c.pos,12,2.4,.7,.75),e.sound.at(`deep`+(t.n%2+1),t.p,.8),e.buzz(14),t.n>=3&&(e.coach.did(`dig`),this.stat.extra=2,e.food=Math.min(1,e.food+.2),e.sound.play(`chime`,.5),e.hud.toast(`@meat|+2`),e.note(`cache`))}dress(e){let t=this.g;t.stage.sky.set(e.sky),t.snowAmt=e.sky===`fog`?.14:e.mods.includes(`deep`)?.55:.24,t.sound.mood(`calm`);let n=e.seed%628/100,r=e.mods.includes(`gale`)?3.4:2.4;t.wind.set(Math.sin(n)*r,0,Math.cos(n)*r),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`,`stalk`,`cmd`]);let i=ao(e)||pi(e)?ha[11]:e.story&&ha[e.story]||fi[e.type];i&&(t.snowAmt=0,t.stage.spring.season(...i),t.stage.spring.flow(.9),t.sound.mood(`spring`))}},a6={x:-208,z:-74},o6={x:-189,z:9},s6=class extends i6{title=`第一章　走散的同伴`;will=1;nosed=0;look0=0;how0=0;get lean(){return!0}lead(){return/^(move|come)$/.test(this.step)?this.mate(`frost`).pos:this.g.goal}get guide(){return!0}get firNear(){return this.step===`fir`&&!this.g.coach.owes(`scent`)&&V(this.mate(`fir`).pos,this.g.player.pos)<34}act(){return this.step===`howl`||this.g.howlCd<=0&&(this.firNear||this.step===`rivals`&&this.st>1)?`howl`:null}onAct(){this.g.howl()}start(e){let t=this.g;t.stage.sky.set(`morning`),t.wind.set(1.8,0,1),t.snowAmt=.28,t.sound.mood(`calm`);let n=t6(`start`),r=t.stage.scent,i=(e,n,r)=>{let i=t.join(e);return i.here=!1,i.place(n.x,n.z,r),i};e===0?(t.player.place(n.x,n.z,.62),i(`frost`,{x:n.x+12.4,z:n.z+17},3.7),i(`fir`,a6,1.4),i(`iron`,o6,3.2),r.lay(r.add(`deer`),[[n.x-26,n.z+14],[n.x+2,n.z+22],[n.x+44,n.z+20],[n.x+90,n.z+8]],190,120),t.hud.unlock([`pause`,`pounce`]),this.go(`intro`),this.intro()):(e>=2?t.team([`frost`,`fir`],a6.x+5,a6.z+4,.17):(t.team([`frost`],n.x+6,n.z+9,-.05),i(`fir`,a6,1.4)),i(`iron`,o6,3.2),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`]),this.go(e>=2?`iron`:`howl`),this.road(e>=2?`iron`:`fir`));for(let e of t.mates)e.here||(e.rig.want.lie=1,e.wantSpeed=0,e.p.id===`fir`&&(e.a.fur.u.uSnow.value=.85))}mate(e){return this.g.mates.find(t=>t.p.id===e)}road(e){let t=this.g,n=e===`fir`?a6:o6;t.wild.road(t.player.pos,n,e===`fir`?{ice:[13,41],birds:[25],hares:[33],over:n}:{ice:[14,50,82],birds:[27,66],hares:[38,60],over:n})}intro(){let e=this.g,t=e.player;e.camYaw=t.yaw,e.cine(6.4,(e,n,r)=>{let i=n*n*(3-2*n),a=t.yaw+.55+i*2.6,o=2.6+i*1.8;r.pos.set(t.pos.x+Math.sin(a)*o,t.pos.y+.5+i*.7,t.pos.z+Math.cos(a)*o),r.look.set(t.pos.x+Math.sin(t.yaw)*i*1.2,t.pos.y+.85,t.pos.z+Math.cos(t.yaw)*i*1.2),r.fov=44+i*8},()=>this.go(`move`)),e.say(`狼群走散了`,3.6),e.coach.fresh(`move`)&&e.tease()}meet(e,t){let n=this.g,r=this.mate(e),i=n.player.pos,a=Math.atan2(r.pos.x-i.x,r.pos.z-i.z);n.player.rig.speed=0,r.place(i.x+Math.sin(a)*2.75,i.z+Math.cos(a)*2.75,a+Math.PI),r.rig.want.lie=0,r.face(n.player.pos),n.player.face(r.pos),n.player.rig.tailUp=.6,r.rig.want.shake=1,n.sound.at(`bark`,r.pos,.4,1.1),r.look(n.player.rig.headPos),n.sound.play(`chime`,.5),n.buzz(24);let o=n.player,s=a+1.5,c=e===`frost`?.15:.8,l=n6(r6(r,o),s,s+.5,3.2,2.45,.72,40),u=0,d=0;n.cine(c+4.5,(e,t,i)=>{if(l(e,t,i),o.look(r.rig.headPos),u<3&&r.look(o.rig.headPos),u===0&&e>c&&(u=1,r.rig.want.shake=0,r.a.fur.u.uSnow.value=0,r.rig.wag=o.rig.wag=.8),u===1){let t=B(o.rig.mouth.x-r.rig.mouth.x,o.rig.mouth.z-r.rig.mouth.z),i=V(r.pos,o.pos);r.face(o.pos),r.wantSpeed=t<.1||i<1.15?0:z(t*3,.5,2.2),(t<.13||i<1.15||e>c+1.9)&&(u=2,d=e,r.wantSpeed=0,r.rig.wag=o.rig.wag=1,n.sound.at(`pant`,r.pos,.5,1.15),n.timed(`name`,()=>n.hud.pop(r.p.name)),n.buzz([18,60,18]))}u===2&&e>d+.8&&(u=3,r.rig.wag=o.rig.wag=.35,o.howl(1.9),n.sound.howl(o,.7),r.howl(1.95),n.sound.howl(r,.55))},()=>{r.here=!0,r.rig.wag=o.rig.wag=0,r.wantSpeed=0,r.howlT=o.howlT=0,r.a.fur.u.uSnow.value=0,r.rig.want.shake=0,o.look(null),o.rig.tailUp=0;let i=n.proj(r.pos.x,r.pos.y+1,r.pos.z),a=[`frost`,`fir`,`iron`],s=a.indexOf(e);n.timed(`join`,()=>n.hud.join(a.map((e,t)=>t<=s?this.mate(e).p.color:null),s,i.on?i.x:co.w/2,i.on?i.y:co.h*.45)),e===`iron`?n.after(1.5,t):t()})}tick(e){let t=this.g,n=t.hud,r=t.player;for(let e of t.mates)!e.here&&!t.inCine&&(e.wantSpeed=0);switch(this.step){case`move`:{let e=this.mate(`frost`);n.objective(``),n.hand(`move`),t.goal=e.pos,(this.st>1||V(e.pos,r.pos)<14)&&(this.go(`come`),e.rig.want.lie=0,e.a.fur.u.uSnow.value=0,e.hail(r.pos));break}case`come`:{let e=this.mate(`frost`),i=t.coach.owes(`move`);n.objective(`follow`),n.hand(`move`),t.goal=e.pos;let a=e.go(r.pos,10,i?8.5:1.5);i&&a<9.5&&(e.face(r.pos),e.rig.wag=.7),!i&&(a<4.6||this.st>6&&a<14)&&(this.go(`meet`),t.goal=null,t.timed(`checkpoint`,()=>t.checkpoint(1)),t.after(.15,()=>t.timed(`road`,()=>this.road(`fir`))),this.meet(`frost`,()=>{t.hud.unlock([`pause`,`scent`,`howl`,`pounce`]),this.go(`howl`)}));break}case`howl`:n.objective(`howl`),n.hand(`pounce`);break;case`fir`:{let i=this.mate(`fir`);t.goal=i.pos;let a=V(i.pos,r.pos);t.scentT>0&&(this.nosed+=e),n.objective(a<34?`howl`:`follow`,`找黑杉`),n.hand(this.act()?`pounce`:this.st>1&&(t.coach.owes(`scent`)||a>40&&this.nosed<.8&&this.st<9)?`scent`:``),a<8&&!t.inCine&&r.howlT<=0&&!t.coach.owes(`scent`)&&this.found(0);break}case`join`:{let e=this.mate(`fir`);n.objective(`follow`,`黑杉！`),n.hand(``),this.st>2.6&&(e.go(r.pos,11,1.5)<4.6||this.st>8)&&(this.go(`meet`),t.goal=null,t.after(.15,()=>this.road(`iron`)),this.meet(`fir`,()=>this.go(`iron`)));break}case`iron`:{let e=this.mate(`iron`);t.goal=e.pos;let i=V(e.pos,r.pos);this.st<.1&&(this.look0=t.looked),n.objective(`follow`,`找鐵尾`);let a=t.coach.owes(`look`),o=t.coach.owes(`dash`);n.hand(i<40&&!a&&!o?``:this.st>1&&(a||this.st<6&&t.looked-this.look0<n.lookDistance)?`look`:t.sta>.5&&(this.st>6&&this.st<11&&t.sta>.9||o)?`dash`:``),!t.rivals.length&&i<74&&this.spawnRivals(),i<34&&!a&&!o&&(this.go(`rivals`),t.sound.mood(`tense`));break}case`rivals`:{let i=this.mate(`iron`);this.st<.1&&(this.how0=t.howled),t.goal=V(i.pos,r.pos)>16?i.pos:null;let a=+(V(r.pos,i.pos)<24);for(let e of t.mates)e.here&&V(e.pos,i.pos)<24&&a++;this.will=z(this.will-e*(a>=3?.028:a>=2?.015:0),t.howled>this.how0||this.st>30&&!t.coach.owes(`howl`)?0:Math.min(this.will,.3),1),n.bear(`head`,this.will,-1),n.objective(`howl`),n.hand(this.act()?`pounce`:``),this.will<=0&&(n.bear(null),t.rivals.forEach(e=>e.leave=!0),t.sound.mood(`calm`),t.sound.howl(r,.6),t.sound.play(`chime`,.4,.9),this.go(`won`),t.after(9,()=>{t.rivals.forEach(e=>e.remove()),t.rivals=[]}));break}case`won`:n.objective(`follow`,`找鐵尾`),t.goal=this.mate(`iron`).pos,V(this.mate(`iron`).pos,r.pos)<6&&this.st>1.5&&(this.go(`meet`),t.goal=null,t.wonChapter(),this.meet(`iron`,()=>t.reward(0)))}for(let n of t.rivals)n.gone||n.think(e,{center:this.mate(`iron`).pos,player:r,will:this.will,onBite:()=>{r.stun=.5,t.hit(.13,`dodge`)}})}spawnRivals(){let e=this.g,t=o6;for(let n of[0,2.7]){let r=new uc(e.env,1+n*.02);r.place(t.x+Math.sin(n)*6,t.z+Math.cos(n)*6,n+1.5),e.stage.scent.lay(r.trail,[[t.x-60,t.z-40+n*9],[t.x-30,t.z-14],[t.x,t.z]],140,10),e.rivals.push(r)}let n=this.mate(`iron`);n.rig.want.lie=0,n.rig.want.crouch=.7}found(e){let t=this.g,n=this.mate(`fir`);this.go(`join`),t.goal=n.pos,t.checkpoint(2),t.after(e,()=>{n.rig.want.lie=0,n.a.fur.u.uSnow.value=.3,n.howl(1.6),t.sound.howl(n,.7)})}onHowl(e){let t=this.g;this.step===`howl`?(this.go(`answer`),t.hud.objective(`ear`),t.after(2.6,()=>{let e=this.mate(`fir`);t.sound.play(`howl3`,.42,.88,-.6,1500),t.goal=e.pos;let n=Math.atan2(e.pos.x-t.player.pos.x,e.pos.z-t.player.pos.z);t.stage.scent.lay(t.stage.scent.add(`mate`),[[t.player.pos.x+Math.sin(n)*5,t.player.pos.z+Math.cos(n)*5],[e.pos.x,e.pos.z]],120,10),this.go(`fir`)})):this.firNear?this.found(1.3):this.step===`rivals`&&(this.will=z(this.will-.1-e*.11,0,1),t.shake=.2,t.rivals.forEach(e=>{e.stun=.5,e.rig.earBack=1}))}onHit(e){e instanceof uc&&(this.will=z(this.will-.2,0,1))}},c6=class extends i6{title=`第二章　落後的那一隻`;from=t6(`mateIron`);obs=0;taught=0;lost=0;bayT=0;free=!1;home=t6(`meadow`);start(e){let t=this.g,n=this.from;this.T?(this.dress(this.T),t.team(t.crew(),n.x,n.z,Math.atan2(this.home.x-n.x,this.home.z-n.z))):(t.stage.sky.set(`noon`),t.snowAmt=.22,t.sound.mood(`calm`),t.team([`frost`,`fir`,`iron`],n.x+4,n.z+6,.1),t.wind.set(.7,0,2.7),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`,`stalk`,`cmd`]));let r=t.herd=new h3(t.env,this.home,8,2);r.onKick=(e,n)=>t.onKick(e,n),r.onFlee=()=>{t.sound.mood(`hunt`);for(let e of r.members.slice(0,4))t.sound.at(`snort`,e.pos,.8);(this.step===`near`||this.step===`observe`)&&t.hud.cue(r.reason)},r.onBay=e=>{e.weak&&(this.bayT=0,t.hud.cue(`round`))};for(let e of r.members.slice(0,5)){let r=x(-6,6);t.stage.scent.lay(e.trail,this.T?[[n.x+r,n.z+r],[(n.x+this.home.x)/2+r*2,(n.z+this.home.z)/2-r],[e.pos.x,e.pos.z]]:[[n.x+40+r,n.z+10],[n.x+34+r,n.z+60],[this.home.x+10+r,this.home.z-40],[e.pos.x,e.pos.z]],160,4)}this.go(`near`),this.free||(t.say(`草原上，有鹿。`,3),t.wild.road(t.player.pos,this.home,{ice:[15],birds:[29]}))}lead(){let e=this.g,t=e.herd&&this.weak();return this.step===`near`?e.herd.center:/^(observe|drive|bay)$/.test(this.step)?t.pos:null}get gaze(){return!0}get nosy(){return!!this.T||this.step===`observe`}get feat(){return this.baySolid+this.obs*.5|0}gone=!1;get escort(){return this.step!==`bay`&&(this.step!==`observe`||this.gone)}get pace(){return this.step===`observe`?1.7:4.6}wantsOrder(e){return this.step===`plan`?this.g.hud.asks?super.wantsOrder(e):e===`flank`||e===`drive`&&!this.g.coach.owes(`flank`):(this.step===`flank`||this.step===`drive`)&&this.step===e}weak(){return this.g.herd.members.find(e=>e.weak)}tick(e){let t=this.g,n=t.hud,r=t.player,i=t.herd;if(!i)return;let a=this.weak(),o=V(i.center,r.pos),s=i.state===`flee`,c=q.uWind.value,l=B(c.x,c.z),u=((i.center.x-r.pos.x)*c.x+(i.center.z-r.pos.z)*c.z)/(o*l)>.45,d=t.has(`nose`)||t.keen?95:72,f=Math.abs(P(Math.atan2(a.pos.x-r.pos.x,a.pos.z-r.pos.z)-t.camYaw))<.55;switch(this.gone=!s&&(o>=d||this.gone&&o>d-6),this.still=o<d&&f,!a.known&&o<d&&((t.has(`nose`)||t.keen)&&t.scentT>.3&&(this.obs=9),f&&(this.obs+=e*(t.scentT>0?2:r.speed<2?1:.4)),a.a.fur.u.uMark.value=z(this.obs/2.6,0,.8),this.obs>2.6&&(t.note(`old`),a.known=1,t.target=a,t.sound.play(`chime`,.5))),a.known&&(a.a.fur.u.uMark.value=.3+q.uScent.value*.8),n.upwind(u&&!s&&o<110&&(this.step===`near`||this.step===`observe`)),this.step){case`near`:t.goal=i.center,n.objective(`elk`),o<Math.min(74,d-3)&&(this.go(`observe`),t.note(`elk`));break;case`observe`:t.goal=this.st>14?a.pos:i.center,n.objective(`eye`,``,Math.min(5,Math.floor(this.obs/.52)),5),n.hand(!t.stalk&&t.coach.owes(`stalk`)&&o<d?`stalk`:s?``:o>=d?`soft`:t.stalk?f?``:`look`:`stalk`),a.known&&!t.coach.owes(`stalk`)&&this.go(this.free?`plan`:`flank`),o>95&&!s&&this.go(`near`);break;case`flank`:{let e=t.mates.filter(e=>e.ready).length;n.objective(`flank`,``,e,t.mates.length),n.hand(t.coach.owes(`flank`)||t.lastOrder!==`flank`?`flank`:``),!t.coach.owes(`flank`)&&(t.lastOrder===`flank`&&(e>=2||this.st>26)||s)&&this.go(`drive`);break}case`plan`:n.objective(`flank`,``,t.mates.filter(e=>e.ready).length,t.mates.length),n.hand(t.coach.owes(`flank`)||!t.lastOrder&&!s?`flank`:this.st>7?`drive`:``),!t.coach.owes(`flank`)&&(s||t.lastOrder===`drive`)&&this.go(`drive`);break;case`drive`:if(n.objective(`drive`),n.hand(t.coach.owes(`drive`)||!s&&t.lastOrder!==`drive`?`drive`:``),t.goal=a.pos,a.atBay&&!t.coach.owes(`drive`)){this.go(`bay`);break}this.lost=V(a.pos,r.pos)>95?this.lost+e:0,(this.lost>5||!s&&this.st>12&&t.lastOrder!==`drive`&&o>80)&&(this.lost=0,t.hud.cue(`scent`),a.sta=Math.min(1,a.sta+.4),this.go(`near`),t.mates.forEach(e=>e.command(`follow`)),t.lastOrder=null,t.sound.mood(`calm`));break;case`bay`:this.bayT+=e,t.goal=Math.abs(P(Math.atan2(r.pos.x-a.pos.x,r.pos.z-a.pos.z)-a.yaw))<1.2?{x:a.pos.x-Math.sin(a.yaw)*3,z:a.pos.z-Math.cos(a.yaw)*3}:a.pos,n.objective(`round`),n.hand(this.taught<2&&t.sweet(a)?`pounce`:``),!a.atBay&&a.alive&&a.sta>.3&&this.go(`drive`)}a.alive&&!t.coach.owes(`stalk`)&&!t.coach.owes(`flank`)&&!t.coach.owes(`drive`)&&(a.hits>=3||a.atBay&&this.baySolid>=2)&&this.down(a)}baySolid=0;still=!1;get rest(){return this.step===`observe`&&this.still&&this.g.stalk}onHit(e,t){let n=this.weak();e===n&&t&&(this.taught=2,n.atBay?(this.baySolid++,this.baySolid<2&&(n.rig.want.brace=1,this.g.after(.5,()=>n.rig.want.brace=0),this.g.mates.forEach(e=>e.tempo=0))):n.fallen=.7)}down(e){let t=this.g,n=t.herd;e.alive=!1,e.atBay=!1,e.known=0,e.a.fur.u.uMark.value=0,e.rig.want.side=1,n.active=!1,t.target=null,t.hud.objective(``),t.goal=null,this.go(`down`),t.ts=.45,t.sound.play(`thump`,.8,.7),t.stage.puffs.burst(e.pos,40,3,1.5,.85),t.sound.mood(`calm`),D.hunts++,this.T?t.clinch():(t.food=Math.min(1,t.food+.6),t.wonChapter());for(let e of n.members)e.alive&&(e.wantSpeed=9);let r=t.camYaw+Math.PI;t.cine(3.2,n6(()=>e.pos,r,r+.5,5,7.5,1.3,42),()=>{t.ts=1,t.hud.fade(1,.6).then(()=>this.feast(e))})}feast(e){let t=this.g;t.stage.sky.set(`dusk`),this.T&&(t.food=Math.min(1,t.food+.6)),t.warmth=1,t.hp=1;let n=[t.player,...t.mates];t.mates.forEach(e=>{e.order=`follow`,e.here=!1}),n.forEach((t,n)=>{let r=e.yaw+1.4+n*.95;t.place(e.pos.x+Math.sin(r)*1.75,e.pos.z+Math.cos(r)*1.75,r+Math.PI),t.pose({feed:n===2?0:.9,sit:+(n===2)})});for(let e of t.herd.members)e.alive&&(e.gone=!0,e.a.visible=!1,e.render(0));t.hud.fade(0,1.4),this.T||t.say(`一點也不浪費`,4);let r=e.yaw-.9;t.cine(7.5,n6(()=>e.pos,r,r+.7,4.6,6.2,1.15,38,.5),()=>{n.forEach(e=>e.pose({})),t.mates.forEach(e=>e.here=!0),this.T?(this.go(`over`),t.finish()):t.reward(1)})}},l6=class extends c6{title=`合力獵鹿`;free=!0;constructor(e,t){super(e),this.T=t,t.region===`east`?(this.home={x:152,z:112},this.from={x:206,z:232}):this.from={x:-70,z:120}}},u6=[s6,c6,class extends i6{chill=!1;bank={x:_o(326)-24,z:324};path={x:0,z:0};denPoint=t6(`newDen`);shieldFrom=null;get shieldingPup(){return this.chill&&(this.step===`walk`||this.step===`climb`)}title=`第三章　冰河`;lag=0;saver=null;gustT=9;fell=!1;first=!0;crossed=!1;aur=!1;start(e){let t=this.g,n=t6(`den`),r=t6(`newDen`);t.stage.sky.set(`dusk`),t.wind.set(2.6,0,-1.2),t.snowAmt=.32,t.sound.mood(`calm`);let i=e>=1,a=e>=2,o=a?_o(326)+28:i?_o(326)-27:n.x+3,s=i?324:n.z-3;t.team([`frost`,`fir`,`iron`],o,s,Math.PI/2+.1),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`,`stalk`,`cmd`]);for(let[e,[n,r,i]]of[[`小栗`,`pup`,.6],[`小霧`,`pup`,.55]].entries()){let a=new dc(t.env,n,r,i);a.place(o+1.4+e,s+1.6-e*2.6,1.2),e&&a.a.fur.u.uBase.value.lerp(new p(`#8b8d92`),.55),t.pups.push(a)}if(t.stage.scent.lay(t.stage.scent.add(`mate`),[[n.x+10,n.z],[0,332],[_o(326),326],[110,322],[r.x,r.z]],260,40),i)this.go(a?`climb`:`ice`),this.crossed=this.fell=a,t.stage.sky.set(`night`),this.aur=!0;else{this.go(`intro`);let e=t.pups[0];t.mates.forEach((e,t)=>e.place(o-[2.6,2.9,4.6][t],s+[2.3,-2.5,.2][t],Math.PI/2)),t.mates.forEach(e=>e.here=!1),t.cine(6,n6(()=>e.pos,2.2,1.2,2.7,3.6,.55,40,.3),()=>{t.mates.forEach(e=>e.here=!0),this.go(`walk`)}),t.wild.road({x:o,z:s},{x:_o(326)-24,z:324},{ice:[15,40],birds:[27]}),t.say(`舊巢塌了。`,2.6),t.after(3,()=>t.say(`新家在冰河對岸。`,3))}}tick(e){let t=this.g,n=t.hud,r=t.player,i=_o(326),a=this.denPoint,o=0;for(let e of t.pups)o=Math.max(o,V(e.pos,r.pos));if(this.lag=o,this.step!==`intro`&&this.step!==`home`&&!t.inCine){this.gustT-=e;let n=this.gustT<0,a=r.pos.x>i-19&&r.pos.x<i+19;t.gust=z(t.gust+e*(n&&!a?.6:-.45),0,1),n&&t.gust>.3&&this.first&&(this.first=!1,t.hud.cue(`gust`)),this.gustT<-7&&(this.gustT=x(17,24))}let s=t.gust>.3,c=null;if(s&&!t.carrying)for(let e of t.pups)!e.safe&&!e.carried&&!e.saved&&e.inWater<=0&&(!c||V(e.pos,r.pos)<V(c.pos,r.pos))&&(c=e);let l=this.saver,u=this.shieldFrom;if(s&&this.chill&&l&&!t.guiding&&(t.carrying===l||u&&l.safe&&V(r.pos,l.pos)<2.6&&V(u,l.pos)>=2.6)&&t.coach.did(`shield`),(!c||c!==l||t.guiding)&&(this.shieldFrom=null),c&&!this.shieldFrom&&!t.guiding&&t.input.mag>.1&&r.stun<=0&&!r.airborne){let e=Math.atan2(c.pos.x-r.pos.x,c.pos.z-r.pos.z)-t.camYaw;t.input.my*Math.cos(e)-t.input.mx*Math.sin(e)>.5&&(this.shieldFrom={x:r.pos.x,z:r.pos.z})}switch(this.chill=!!c,this.saver=c,this.step){case`walk`:t.goal=c?c.pos:this.bank,n.objective(c?`gust`:`home`,c?``:`搬家`),n.hand(this.act()?`pounce`:c?`move`:``,t.coach.fresh(`shield`)),!c&&r.pos.x>i-27&&o<14&&(this.go(`ice`),t.checkpoint(1),t.stage.sky.set(`night`,14));break;case`ice`:t.goal=this.path,this.path.x=Math.min(r.pos.x+12,i+26),this.path.z=os(r.pos.x+9,326)<0?ur(r.pos.x+9):324;{let e=t.stress>.3||t.brittle>.18;n.objective(e?`crack`:`ice`),n.hand(e||this.st<5||t.coach.owes(`soft`)?`soft`:``)}if(!this.fell&&r.pos.x>i+3){let e=t.pups[0];for(let n of t.pups)n.pos.x<e.pos.x&&(e=n);os(e.pos.x,e.pos.z)<-3&&(this.fell=!0,t.pupFall(e))}r.pos.x>i+24&&!t.coach.owes(`soft`)&&t.pups.every(e=>os(e.pos.x,e.pos.z)>.5||e.carried)&&!t.pups.some(e=>e.inWater>0)&&(this.go(`climb`),t.checkpoint(2),t.gust=0,this.gustT=14,this.crossed=!0,t.say(`一隻都沒少。`,3));break;case`climb`:t.goal=c?c.pos:a,n.objective(c?`gust`:`home`,c?``:`回新家`),n.hand(this.act()?`pounce`:c?`move`:``,t.coach.fresh(`shield`)),this.aur||(this.aur=!0,t.stage.sky.set(`night`,8)),!c&&V(r.pos,a)<11&&o<13&&this.home()}this.step===`ice`&&t.stage.sky.name===`night`&&(this.aur=!0)}get pace(){return this.step===`ice`?1.7:4.6}act(){let e=this.g;return/^(walk|climb)$/.test(this.step)&&this.lag>12&&e.gust<.3&&e.howlCd<=0&&!e.carrying&&!e.pups.some(e=>e.inWater>0)?`howl`:null}onAct(){this.g.howl()}onHowl(){for(let e of this.g.pups)e.play=0,V(e.pos,this.g.player.pos)>6&&this.g.after(.6,()=>this.g.sound.at(`pupcry`,e.pos,.5,1.2))}onPupFall(e){this.fell=!0,this.g.sound.mood(`tense`)}marks(){let e=this.g;if(e.gust>.3)for(let t of e.pups)!t.safe&&!t.carried&&!t.saved&&t.inWater<=0&&e.mark(t.pos,.95,`@cold`,`cold`)}onGrab(e){this.g.stage.sky.name!==``&&this.step===`ice`&&this.g.sound.mood(`calm`),e.cold=Math.max(e.cold,.25)}home(){let e=this.g,t=t6(`newDen`);this.go(`home`),e.wonChapter(),e.gust=0,e.carrying&&e.drop(),e.goal=null,e.hud.objective(``),e.wind.set(1,0,.4),e.snowAmt=.12,e.hud.fade(1,.6).then(()=>{e.player.place(t.x,t.z,-1.25),e.mates.forEach((e,n)=>{e.here=!1,e.place(t.x+2.2-n*2.5+(n?-.6:0),t.z-1.3-n%2*1.2,-1.5+n*.22)}),e.pups.forEach((e,n)=>{e.saved=!0,e.place(t.x+.25+n*.95,t.z+1.15+n*.1,-1.05-n*.3),e.wantSpeed=0,e.rig.want.sit=1,e.play=0}),e.hud.fade(0,1.2),e.after(2.6,()=>{e.player.howl(4.6),e.sound.howl(e.player,.9),e.mates.forEach((t,n)=>e.after(1+n*.6,()=>{t.howl(3),e.sound.howl(t,.6)})),e.pups.forEach((t,n)=>e.after(2.3+n*.7,()=>{t.rig.want.sit=0,t.howl(1.8),e.sound.play(`howl4`,.35,1.9+n*.15)}))}),e.cine(11.5,(e,n,r)=>{let i=n*n*(3-2*n),a=.85-i*.5,o=3.7+i*3;r.pos.set(t.x+Math.sin(a)*o,W(t.x,t.z)+.55+i*.5,t.z+Math.cos(a)*o),r.look.set(t.x-.4,W(t.x,t.z)+.95+i*1.55,t.z),r.fov=46+i*12},()=>e.reward(2))})}},class extends i6{title=`第四章　白色之夜`;left=1;away=0;round=0;from=0;beat=0;omen=[];side=`right`;rush=!1;mark=null;helped=!1;kill;dodging=!1;start(e){let t=this.g,n=t6(`kill`);t.stage.sky.set(`storm`),t.wind.set(11,0,5),t.snowAmt=1,t.sound.mood(`storm`),this.from=this.open();let r=Math.sin(this.from),i=Math.cos(this.from);t.team([`frost`,`fir`,`iron`],n.x-r*5+i*1.3,n.z-i*5-r*1.3,this.from),t.hud.unlock([`pause`,`scent`,`howl`,`pounce`,`stalk`,`cmd`]),t.food=Math.min(t.food,.5),this.kill=new _s(t.env,`deer`,`deer`),this.kill.place(n.x,n.z,1.2),this.kill.alive=!1,this.kill.rig.want.side=1,this.kill.ghost=!0,t.extra.push(this.kill),this.round=e;let a=t.bear=new g3(t.env,n);a.hero=t.player,a.bluff=e===0,a.place(n.x+60,n.z+40,0),a.resolve=[1,.66,.33][e]??1,a.left=[.66,.33].slice(e),a.a.visible=!1,a.onHit=e=>{let n=a.yaw;e.shoveX=Math.sin(n)*11,e.shoveZ=Math.cos(n)*11,e.stun=e===t.player?1.1:2.4,t.sound.at(`thump`,e.pos,1,.8),t.stage.puffs.burst(e.pos,14,2.6,.8,.7),e===t.player?t.hit(this.round?.3:.2,`dodge`):(t.sound.at(`yelp`,e.pos,.7),e.sta=Math.max(0,e.sta-.3))},a.onRoar=()=>{t.sound.at(`roar`,a.pos,1,x(.92,1.05),50),t.shake=Math.max(t.shake,.4)},a.onNip=()=>{t.stage.puffs.burst(a.pos,5,1.6,.7,.4)},a.onLeave=e=>this.leave(e),e>2?(this.go(`won`),t.after(1.5,()=>this.dawn())):e===0?(this.go(`intro`),t.cine(4.6,n6(()=>this.kill.pos,this.from+Math.PI+1,this.from+Math.PI+.42,7.5,5.4,1.5,42),()=>this.wait(4.4,!0)),t.say(`守到天亮`,4)):this.wait(4.4,!0)}end(){q.uShake.value.z=0;for(let e of q.uBare.value)e.z=0;this.g.still=!1}wait(e,t=!1){this.go(`wait`),this.away=e,this.beat=0;for(let e of q.uBare.value)e.z=0;let n=this.g,r=n.bear,i=t6(`kill`);if(t||(this.from=this.open()),this.omens(),t){n.camYaw=this.from;for(let e=0;e<44;e++){let t=-9+e*.82,r=2.7-z((t+2)/11,0,1)*2.4+Math.sin(t*.24)*.3+(e%2?.4:-.4),a=Math.sin(this.from),o=Math.cos(this.from);n.stage.trail.stamp(i.x+a*t+o*r,i.z+o*t-a*r,this.from-(t>-2&&t<9?.21:0)+(e%2?.15:-.15),.42,ra.Bear,1)}}let a=i.x+Math.sin(this.from)*46,o=i.z+Math.cos(this.from)*46;r.trail.pts.length=0,r.place(a,o,0),r.a.visible=!1,r.away=!0,n.stage.scent.lay(r.trail,[[i.x+Math.sin(this.from+.5)*72,i.z+Math.cos(this.from+.5)*72],[a,o],[i.x+Math.sin(this.from)*24,i.z+Math.cos(this.from)*24]],30,1),n.checkpoint(this.round)}omens(){let e=this.g.stage.forest,t=t6(`kill`),n=Math.sin(this.from),r=Math.cos(this.from);this.omen=[];for(let i of[40,33,27]){let a=null,o=15;for(let s of e.trees){if(s.kind>1||s.h<5||this.omen.includes(s))continue;let e=s.x-t.x,c=s.z-t.z,l=e*n+c*r,u=Math.abs(e*r-c*n),d=Math.abs(l-i)+u*.5+(l<19||u>l*.5?12:0);d<o&&(o=d,a=s)}a&&this.omen.push(a)}}stir(e){if(!e)return;let t=this.g,n=this.beat;q.uShake.value.set(e.x,e.z,1,3.2),q.uBare.value[n-1].set(e.x,e.z,.01,0);for(let n=0;n<30;n++){let n=x(.12,.9),r=x(6.28),i=e.h*.2*(1-n)+.3;t.stage.puffs.emit(e.x+Math.sin(r)*i,e.y+e.h*n,e.z+Math.cos(r)*i,x(-.8,.8),x(-1.2,-.2),x(-.8,.8),x(1.3,2.4),.5,x(1.3,2.4),.95,2.6)}if(n===2&&t.wild.startle(e.x,e.y+e.h*.7,e.z),t.sound.at(`thump`,e,.8+n*.1,.55,46),t.sound.at(`deep`+(n%2+1),e,.8,.6,40),n===2){let e=t.pals[0];e&&t.sound.at(`growl`,e.pos,.55,1.25)}n>2&&t.sound.at(`snort`,e,.8,.6,40),t.shake=Math.max(t.shake,.16+n*.1),t.buzz(12+n*9)}open(){let e=this.g.stage.forest,t=t6(`kill`),n=0,r=1e9,i=x(6.28);for(let a=0;a<40;a++){let o=i+a*.157,s=Math.sin(o),c=Math.cos(o),l=t.x+s*27,u=t.z+c*27,d=l-s*6.5+c*1.6,f=u-c*6.5-s*1.6,p=e.between(t.x,t.z,l,u)*.5+x(.6),m=0;for(let n of e.trees){if(n.kind<2&&n.h>5){let e=(n.x-t.x)*s+(n.z-t.z)*c,r=Math.abs((n.x-t.x)*c-(n.z-t.z)*s);e>21&&e<43&&r>2.5&&r<e*.42&&m++}let e=B(n.x-d,n.z-f),r=B(n.x-l,n.z-u),i=n.kind<2?n.h*.17:.5;e<i+1.2&&(p+=6),r<i+1.6&&(p+=4),B(n.x-(d+l)/2,n.z-(f+u)/2)<i+1.4&&(p+=3),Math.min(B(n.x-t.x+s*5,n.z-t.z+c*5),B(n.x-t.x+s*9,n.z-t.z+c*9))<i+1.5&&(p+=4)}for(let n of e.rocks)(B(n.x-d,n.z-f)<n.r+1||B(n.x-l,n.z-u)<n.r+1.5||B(n.x-t.x+s*5,n.z-t.z+c*5)<n.r+2||B(n.x-t.x+s*9,n.z-t.z+c*9)<n.r+1)&&(p+=5);(p-=Math.min(m,5)*1.6)<r&&(r=p,n=o)}return n}leave(e){let t=this.g;t.sound.at(`roar`,t.bear.pos,.7,.85,50),t.checkpoint(e?3:this.round+1),e?(this.go(`won`),t.hud.bear(null),t.say(`牠走了。`,3),t.after(6.5,()=>this.dawn())):(this.round++,this.helped=!1,this.go(`retreat`))}rescue(){let e=this.g,t=e.bear,n=e.mates.filter(e=>e.alive).sort((e,n)=>V(e.pos,t.pos)-V(n.pos,t.pos));n.length&&(this.helped=!0,e.hp=Math.max(e.hp,.6),e.mates.forEach(e=>e.command(`drive`)),t.focus=n[0],t.state=`warn`,Object.assign(t,{t:1.6,cd:4}),t.charging=!1,t.daunt(.03),n.slice(0,3).forEach((t,n)=>e.after(n*.22,()=>{e.sound.at(`growl`,t.pos,1,1.15+n*.1),e.stage.puffs.burst(t.pos,8,1.8,.6,.6)})),e.hud.cue(`drive`,!0),e.hud.sting(),e.buzz([20,30,40]))}tick(e){let t=this.g,n=t.hud,r=t.bear,i=t6(`kill`),a=t.player;if(!r)return;let o=V(a.pos,i);for(let t of q.uBare.value)t.z>0&&(t.z=Math.min(1,t.z+e*1.6));switch(r.eating&&this.step===`fight`&&(this.left=z(this.left-e*.024,0,1),this.left<=0&&t.fail(`獵物被搶走了`)),this.step){case`wait`:if(this.away-=e,this.away>9)n.objective(`flame`),t.warmth<.8&&!t.huddle&&!t.stalk?n.hand(`stalk`):n.hand(``);else{n.hand(``),n.objective(`bear`);let e=this.away<1?3:this.away<2.3?2:+(this.away<3.6),t=this.omen[Math.max(0,this.beat-1)];e>this.beat&&(this.beat=e,this.stir(this.omen[e-1])),this.beat&&t&&a.look(new G(t.x,t.y+2.2,t.z))}if(t.still=this.away<6,n.bear(null),t.goal=o>22?i:null,this.away<=0){a.look(null),t.still=!1;let{a:e,R:n}=this.gate();r.enter(i.x+Math.sin(e)*n,i.z+Math.cos(e)*n),r.a.visible=!0,this.go(`fight`),r.rise(2.2),r.onRoar?.(),t.stage.puffs.burst(r.pos,26,3,1.2,.8),t.cine(this.round?2.4:3.6,(t,n,i)=>{i.pos.set(r.pos.x-Math.sin(e)*(7-n*1.5)+Math.cos(e)*1.6,r.pos.y+.7,r.pos.z-Math.cos(e)*(7-n*1.5)-Math.sin(e)*1.6),i.look.copy(r.pos),i.look.y+=1.25,i.fov=42})}break;case`fight`:{let e=r.focus===a&&a.stun<=0&&(r.charging||r.state===`warn`&&r.t<.5);e&&!this.rush&&(this.side=t.evade(r.pos)),this.rush=e,r.charging&&r.focus===a?(t.input.mag>.3&&(this.dodging=!0),this.mark||={x:a.pos.x,z:a.pos.z}):this.mark&&=(this.dodging&&a.stun<=0&&V(a.pos,this.mark)>1.6&&(t.coach.did(`dodge`),t.hud.cue(`dodge`,!0),t.hud.sting(),r.daunt(.02)),this.dodging=!1,null),r.floor=this.round===0&&t.coach.owes(`dodge`)?.68:0,!this.helped&&t.hp>0&&t.hp<.34&&this.rescue(),n.bear(`bear`,r.resolve,this.left),t.goal=e?null:o>26?i:r.pos,n.objective(o>26?`meat`:`bear`,o>26?`守住獵物`:`趕走牠`),n.hand(e?this.side:this.st>9&&(this.st<16||t.coach.fresh(`drive`))&&this.round===0&&(!t.lastOrder||t.lastOrder===`follow`)?`drive`:``);break}case`retreat`:t.goal=o>10?i:null,n.bear(`bear`,r.resolve,this.left),n.objective(`meat`,`守住獵物`),r.away&&(r.a.visible=!1,t.mates.forEach(e=>{e.command(`follow`)}),this.wait(21));break;case`won`:n.objective(``)}}get guide(){return this.step===`fight`||this.step===`wait`}get rest(){return this.step===`retreat`&&!this.g.goal}lead(){let e=t6(`kill`);return this.step===`wait`&&this.away<5?{x:e.x+Math.sin(this.from)*27,z:e.z+Math.cos(this.from)*27}:this.g.goal}gate(){let e=this.g,t=e.stage.forest,n=t6(`kill`),r=e.player.pos,i=(e,n,r)=>t.trees.some(t=>B(t.x-e,t.z-n)<(t.kind<2?t.h*.13:.5)+r)||t.rocks.some(t=>B(t.x-e,t.z-n)<t.r+r),a={a:this.from,R:27},o=0;for(let e=27;e<47;e+=2)for(let t of[0,.14,-.14,.28,-.28,.42,-.42]){let s=this.from+t,c=Math.sin(s),l=Math.cos(s),u=n.x+c*e,d=n.z+l*e,f=B(u-r.x,d-r.z);if(f>o&&(e===27&&!t||!i(u,d,1.1)&&!i(u-c*6.5+l*1.6,d-l*6.5-c*1.6,.8))&&(o=f,a={a:s,R:e},f>24))return a}return a}act(){let e=this.g.bear,t=this.g.player;return this.step===`wait`?this.away<6&&this.g.howlCd<=0?`howl`:null:this.step===`fight`&&e&&!e.away&&!e.charging&&this.g.howlCd<=0&&V(e.pos,t.pos)>10?`howl`:null}onAct(){this.g.howl()}marks(){let e=this.g,t=e.bear,n=e.player;if(!t||t.away||this.step!==`fight`)return;let r=V(t.pos,n.pos),i=Math.abs(P(Math.atan2(n.pos.x-t.pos.x,n.pos.z-t.pos.z)-t.yaw))>1.4;t.state===`warn`&&t.focus===n?e.mark(t.pos,3,`@warn`,`hot`):e.sweet(t)?e.mark(t.pos,3,`@pounce`,`go`):t.charging&&r<16?e.mark(t.pos,3,`@warn`,`hot`):r<11&&!i?e.mark(t.pos,3,`@round`,`weak`):r>14&&e.mark(t.pos,3,`@bear`,`foe`)}onHowl(e){let t=this.g,n=t.bear;if(this.step===`wait`&&this.away<6){n.resolve=Math.min(n.resolve,Math.max(n.resolve-.04,[.8,.45,.12][this.round]??.12)),t.hud.cue(`howl`,!0);let e=this.omen[Math.max(0,this.beat-1)];e&&t.after(.8,()=>{this.step===`wait`&&(q.uShake.value.set(e.x,e.z,1,3.2),t.sound.at(`growl`,e,.9,.55,46))})}else this.step===`fight`&&!n.away&&(n.daunt(.03+e*.02),t.hud.cue(`howl`,!0),t.hud.sting(),n.state===`eat`&&(n.state=`warn`,n.t=1,n.focus=t.player),t.shake=.15)}dawn(){let e=this.g,t=t6(`kill`);e.goal=null,e.hud.fade(1,1.2,`#e9eff6`).then(()=>{e.stage.sky.set(`dawn`),e.wind.set(1.4,0,.6),e.snowAmt=.1,q.uFog.value.z=0,e.sound.mood(`calm`),e.warmth=1,e.hp=1,e.food=1,D.done=D.den=!0,e.note(`dawn`),e.checkpoint(0,4),e.bear?.remove(),e.bear=null,e.hud.show(!1);let n=new G(t.x-6,0,t.z-6);e.player.place(n.x,n.z,1.35),e.player.a.fur.u.uSnow.value=.5,e.mates.forEach((e,t)=>{e.here=!1,e.place(n.x-1.8-t*.6,n.z-2.4+t*2.3,1.35+.1*t),e.pose({sit:+(t===1),lie:+(t===2)})});for(let[t,r]of[`小栗`,`小霧`].entries()){let i=new dc(e.env,r,`pup`,.6-t*.05);i.saved=!0,t&&i.a.fur.u.uBase.value.lerp(new p(`#8b8d92`),.55),i.place(n.x+1.1+t*.7,n.z+.9-t*1.7,1.05),i.rig.want.sit=+!!t,e.pups.push(i)}e.hud.fade(0,2.2,`#e9eff6`),e.say(`天亮了。`,3),e.after(3.4,()=>e.say(`我們還在一起`,4)),e.after(5,()=>{e.player.howl(5),e.sound.howl(e.player,.9),e.mates.forEach((t,n)=>e.after(1.2+n*.5,()=>{t.pose({sit:t.rig.want.sit}),t.howl(3.4),e.sound.howl(t,.6)}))}),e.cine(12.5,(e,t,r)=>{let i=t*t*(3-2*t),a=2.1-i*.9,o=4.2+i*6;n.y=W(n.x,n.z),r.pos.set(n.x+Math.sin(a)*o,n.y+.6+i*1.1,n.z+Math.cos(a)*o),r.look.set(n.x,n.y+.85+i*.5,n.z),r.fov=40+i*8},()=>this.credits())})}credits(){let e=this.g;e.state=`end`,e.hud.panel(`<h2>活過了白色之夜</h2><button class="btn main rb" data-k="r" aria-label="回家">${Z.home}</button>`,`dim`).querySelector(`[data-k=r]`).addEventListener(`click`,()=>void e.enterDen(`night`))}}],d6=class{g;good;ok;judge;rt=-3;T1=1.7;misses=0;hang=0;shows=0;constructor(e,t,n,r){this.g=e,this.good=t,this.ok=n,this.judge=r}get learn(){return this.g.coach.fresh(`duel`)||this.misses>=3}tick(e){let t=this.g,n=t.hud,r=this.learn;this.rt=r?Math.min(this.T1,this.rt+e):this.rt+e;let i=r&&this.rt>=this.T1-.06;if(n.hand(i?`howl`:``),this.rt<0){n.duel(null);return}let a=this.rt/this.T1;n.duel(z(a,0,1.25)),a>1.25?this.judge(9):i&&(this.hang+=e,this.hang<(this.shows<3?20:6)||(this.hang=0,this.shows<3?(this.shows++,this.rt=-1):(t.coach.lend(),n.press(`howl`),this.judge(this.good+.01))))}get off(){return Math.abs(this.rt-this.T1)}hit(e,t){let n=e<this.good?2:e<this.ok?1:this.learn?-1:0;return n>=0&&(this.hang=0),this.g.hud.duel(null,n===2?`good`:n===1?`ok`:`miss`),n>0?(this.g.coach.did(`duel`),this.misses=0):this.misses++,n>=0?this.rt=-t:this.misses<=3&&(this.rt=-1),n}},f6=class extends _s{state=`sit`;wind=0;sharp=0;jink=0;side=1;runT=0;heading=0;seen=!1;home;hopT=x(2,7);earT=0;runs=0;tire=0;slack=0;onFlush=null;constructor(e,t,n){super(e,`hare`,`hare`,x(.95,1.1)),this.home={x:t,z:n},this.place(t,n,x(6.28)),this.scent(`hare`),this.voice=1.6}get open(){return this.wind>0||this.sharp>0}think(e,t,n){let r=this.rig;if(this.state===`caught`){this.wantSpeed=0;return}let i=null,a=1e9,o=0;for(let{w:e,stealth:n}of t){let t=V(e.pos,this.pos);t<a&&(a=t,i=e);let r=(e.speed>6?15:e.speed>2.4?9:5.2)*(1-n*.5);o=Math.max(o,1-t/r)}let s=q.uWind.value;if(i&&a<26){let e=B(s.x,s.z)||1;((this.pos.x-i.pos.x)*s.x+(this.pos.z-i.pos.z)*s.z)/(a*e)>.75&&a<13&&(o+=.12)}if(this.state===`sit`){r.want.crouch=a<24?1:.55,this.wantSpeed=0,a>34&&(this.hopT-=e)<0?(this.hopT=x(4,11),this.wantYaw=x(6.28),this.wantSpeed=2.2):a>34&&this.hopT>3.4&&this.hopT<4.2&&(this.wantSpeed=1.8),i&&a<24&&this.look(i.rig.headPos),o>.02&&(this.state=`freeze`);return}if(this.state===`freeze`){r.want.crouch=1,this.wantSpeed=0,i&&this.look(i.rig.headPos),this.earT+=e*(o>.02?1:-.5),r.earBack=z(this.earT*2,0,1),this.earT<0&&(this.earT=0,this.state=`sit`),(o>.35||this.earT>.8)&&this.flush(i);return}if(this.runT+=e,this.wind-=e,this.sharp-=e,this.jink-=e,r.want.crouch=0,this.look(null),!i)return;let c=z((this.runT-8)/14,0,1);this.tire=Math.min(.24+Math.min(.16,(this.runs-1)*.04),this.tire+e*(a<18?.008:0));let l=(this.sta>.25?11.9:9)*(1-n*.1)*(1-this.tire-this.slack*.2)*(1-c*.3);this.sta=z(this.sta-e*(a<16?.055:-.015),0,1);let u=0,d=0;for(let{w:e}of t){let t=this.pos.x-e.pos.x,n=this.pos.z-e.pos.z,r=B(t,n)||1;if(r<22){let e=(1-r/22)**1.2/r;u+=t*e,d+=n*e}}let f=V(this.pos,this.home);f>46&&(u+=(this.home.x-this.pos.x)/f*(f/46-.7)*.5,d+=(this.home.z-this.pos.z)/f*(f/46-.7)*.5),os(this.pos.x,this.pos.z)<9&&(u+=(this.home.x-this.pos.x)/f*.8,d+=(this.home.z-this.pos.z)/f*.8);let p=Math.atan2(u,d);this.jink<0&&a<11?(this.side=-this.side,Math.random()<.25&&(this.side=-this.side),this.wind=.24+this.slack*.12,this.jink=x(1,1.6)+(1-this.sta)*.4,this.heading=p+this.side*x(.75,1.25)):this.jink<-.2&&(this.heading=p,this.jink=.3),this.wind>0?(this.wantSpeed=5.2,r.earBack=1,r.want.crouch=.5,this.sharp=.34,this.wantYaw=this.yaw+z(P(this.heading-this.yaw),-2,2)*.35):(this.wantYaw=this.heading,this.wantSpeed=l,r.earBack=.6),Math.abs(P(this.heading-p))>1.5&&(this.heading=p),(a>27&&this.runT>3||a>13&&this.runT>12)&&(this.state=`sit`,this.earT=0,this.hopT=6,this.sta=Math.min(1,this.sta+.12),this.runT=0,this.home={x:this.pos.x*.5+this.home.x*.5,z:this.pos.z*.5+this.home.z*.5})}flush(e){if(this.state===`run`)return;this.state=`run`,this.runs++,this.runT=0,this.jink=x(.7,1.2),this.seen=!0;let t=e?Math.atan2(this.pos.x-e.pos.x,this.pos.z-e.pos.z):this.yaw;this.heading=t+x(-.5,.5),this.wantYaw=this.heading,this.rig.yaw=this.heading,this.rig.speed=7,this.env.stage.puffs.burst(this.pos,16,2.4,.5,.75),this.env.sound.at(`whoosh`,this.pos,.5,1.7),this.onFlush?.(this)}dodge(e){this.state!==`run`&&this.flush(e),this.heading=Math.atan2(this.pos.x-e.pos.x,this.pos.z-e.pos.z)+(Math.random()<.5?1.2:-1.2),this.rig.yaw=this.heading,this.wantYaw=this.heading,this.rig.speed=Math.max(this.rig.speed,9),this.jink=x(.8,1.4),this.wind=this.sharp=0,this.env.stage.puffs.burst(this.pos,8,2,.4,.6)}hold(e,t,n){this.state=`caught`,this.alive=!0,this.ghost=!0,this.rig.want.crouch=0,this.rig.want.air=.6,this.rig.yaw=t+1.5,this.rig.speed=0,this.pos.x=e.x,this.pos.z=e.z,this.rig.airY=Math.max(.02,e.y-.24-n)}},p6=class extends _s{ring;weak=!1;calf=!1;role=`wall`;seat=0;act=`graze`;t=x(2,7);hits=0;atBay=!1;known=0;top=9.4;away=0;aim=0;constructor(e,t,n){super(e,`musk`,`musk`,n),this.ring=t,this.scent(`musk`),this.voice=1/n}think(e,t){let n=this.ring,r=this.rig;if(r.headLow=0,r.want.feed=0,this.t-=e,!this.alive||this.stun>0){this.wantSpeed=0;return}let i=null,a=1e9;for(let e of t){let t=V(e.pos,this.pos);t<a&&(a=t,i=e)}switch(i?this.look(i.rig.headPos):this.look(null),this.act){case`graze`:this.look(null),this.wantSpeed=0,this.t<0&&(this.t=x(4,10),this.wantYaw=x(6.28),this.aim=+(Math.random()<.3)),this.aim?this.wantSpeed=.8:r.want.feed=.9;break;case`ring`:{let e=n.spot(this);this.go(e,m6(V(e,this.pos)),.35)<1&&(this.wantYaw=this.role===`core`?Math.atan2(this.pos.x-n.c.x,this.pos.z-n.c.z):n.face(this),r.headLow=.35+.25*Math.sin(this.env.t*1.7+this.seat));break}case`warn`:this.wantSpeed=0,i&&this.t>.3&&this.face(n.focus.pos),r.headLow=1,r.want.brace=Math.sin(this.env.t*17)>0?1:.2,Math.random()<e*9&&this.env.stage.puffs.emit(r.mouth.x,r.mouth.y,r.mouth.z,Math.sin(this.yaw)*2,.2,Math.cos(this.yaw)*2,.8,.05,.5,.5,0,1),this.t<=0&&(r.want.brace=0,this.act=`charge`,this.t=1.9,this.wantYaw=Math.atan2(n.focus.pos.x-this.pos.x,n.focus.pos.z-this.pos.z),this.env.sound.at(`snort`,this.pos,1,.7));break;case`charge`:r.headLow=1,this.wantSpeed=10,n.focus&&this.t>1.2&&(this.wantYaw=this.yaw+z(P(Math.atan2(n.focus.pos.x-this.pos.x,n.focus.pos.z-this.pos.z)-this.yaw),-1.6*e,1.6*e)*5);for(let e of t){let t=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);V(e.pos,this.pos)<2&&Math.abs(P(t-this.yaw))<.9&&!e.airborne&&e.stun<=0&&(n.onHit?.(e,this),this.t=Math.min(this.t,.3))}this.t<=0&&(this.act=`back`,this.t=1.7);break;case`back`:if(this.away+=e,this.t>0){this.wantSpeed=0,r.want.shake=this.t>.7?.6:0;break}r.want.shake=0;{let e=n.spot(this);this.go(e,3,.5)<1.4&&(this.act=`ring`,this.away=0,n.gap=null)}break;case`flee`:{let r=0,i=0;for(let e of t){let t=this.pos.x-e.pos.x,n=this.pos.z-e.pos.z,a=B(t,n)||1;if(a<40){let e=(1-a/40)**1.4*2.2/a;r+=t*e,i+=n*e}}let o=n.home,s=V(this.pos,o);s>n.range&&(r+=(o.x-this.pos.x)/s*(s/n.range-.7)*3,i+=(o.z-this.pos.z)/s*(s/n.range-.7)*3);let c=n.c,l=V(this.pos,c);this.weak?(r+=n.vx*.35,i+=n.vz*.35):(r+=(c.x-this.pos.x)/Math.max(5,l)*.5+n.vx*.8,i+=(c.z-this.pos.z)/Math.max(5,l)*.5+n.vz*.8),this.wantYaw=Math.atan2(r,i),W(this.pos.x+Math.sin(this.wantYaw)*6,this.pos.z+Math.cos(this.wantYaw)*6)-this.pos.y>3.2&&(this.wantYaw=Math.atan2(o.x-this.pos.x,o.z-this.pos.z)),this.sta=z(this.sta-e*(this.weak?.03:.004)*(a<14?1.3:.6),0,1),this.wantSpeed=this.top*(this.weak?.74+.26*Math.min(1,this.sta*2):1.06),this.weak&&this.sta<=.02&&a<14&&(this.act=`bay`,this.atBay=!0,this.t=2,n.onBay?.());break}case`bay`:{this.wantSpeed=0;let e=t.slice().sort((e,t)=>V(e.pos,this.pos)-V(t.pos,this.pos))[0];if(!e)break;let i=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);this.wantYaw=this.yaw+z(P(i-this.yaw),-.5,.5),r.headLow=.9,this.t<0&&a<3.6&&Math.abs(P(i-this.yaw))<.7&&(this.t=x(2.2,3.4),r.want.brace=1,this.env.after(.48,()=>{r.want.brace=0;let t=e;this.atBay&&V(t.pos,this.pos)<3&&Math.abs(P(Math.atan2(t.pos.x-this.pos.x,t.pos.z-this.pos.z)-this.yaw))<.8&&!t.airborne&&n.onHit?.(t,this)}))}}}},m6=e=>e>4?6:1.8,h6=class{fierce;all=[];c;home;integrity=1;state=`graze`;focus=null;gap=null;cd=5;turn=0;range=62;vx=0;vz=0;onHit=null;onBay=null;onForm=null;onCharge=null;n;press=0;constructor(e,t,n=5,r=1){this.fierce=r,this.c={...t},this.home={...t},this.n=n;for(let r=0;r<n;r++){let i=new p6(e,this,x(.98,1.1));i.seat=r;let a=r/n*6.28+x(.5);i.place(t.x+Math.sin(a)*x(6,13),t.z+Math.cos(a)*x(6,13),x(6.28)),this.all.push(i)}let i=new p6(e,this,.93);i.weak=!0,i.role=`core`,i.seat=0,i.place(t.x+2,t.z-1,1),i.top=8.9;let a=new p6(e,this,.56);a.calf=!0,a.role=`core`,a.seat=1,a.place(t.x-2,t.z+1,4),a.top=9.6,this.all.push(i,a),e.stage.scent.remove(i.trail),i.scent(`weak`)}get old(){return this.all.find(e=>e.weak)}get walls(){return this.all.filter(e=>e.role===`wall`)}spot(e){if(e.role===`core`)return{x:this.c.x+(e.seat?-.9:.9),z:this.c.z+(e.seat?.7:-.7)};let t=this.turn+e.seat/this.n*6.283;return{x:this.c.x+Math.sin(t)*3.3,z:this.c.z+Math.cos(t)*3.3}}face(e){return Math.atan2(e.pos.x-this.c.x,e.pos.z-this.c.z)}gapAt(){return this.gap&&(this.gap.act===`charge`||this.gap.act===`back`)?this.spot(this.gap):null}break(){this.state=`flee`,this.gap=null;for(let e of this.all)e.act=`flee`,e.rig.want.brace=0,e.sta=e.weak?.62:1}alarm(){if(this.state===`graze`){this.state=`ring`,this.cd=5.5;for(let e of this.all)e.act=`ring`;this.onForm?.()}}think(e,t,n){if(this.state===`graze`)(t.reduce((e,t)=>Math.min(e,V(t.pos,this.c)),99)<34||t.some(e=>V(e.pos,this.c)<46&&e.speed>6))&&this.alarm();else if(this.state===`ring`){let r=Math.atan2(n.pos.x-this.c.x,n.pos.z-this.c.z);this.turn+=z(P(r-this.turn-Math.round(P(r-this.turn)/(6.283/this.n))*(6.283/this.n)),-.12*e,.12*e);let i=t.filter(e=>V(e.pos,this.c)<15);if(this.press=i.length,this.cd-=e*(V(n.pos,this.c)<11?1.5:1)*this.fierce,i.length||(this.integrity=z(this.integrity+e*.012,0,1)),this.cd<0&&!this.gap&&i.length){let e=i.includes(n)&&Math.random()<.72?n:i[Math.floor(x(i.length))],t=this.walls.filter(e=>e.act===`ring`&&e.stun<=0).sort((t,n)=>Math.abs(P(this.face(t)-Math.atan2(e.pos.x-this.c.x,e.pos.z-this.c.z)))-Math.abs(P(this.face(n)-Math.atan2(e.pos.x-this.c.x,e.pos.z-this.c.z))))[0];t&&(this.focus=e,this.gap=t,t.act=`warn`,t.t=1.05,this.cd=x(6.5,9),this.onCharge?.(t,e))}this.integrity<=0&&this.break()}else{let e=0;this.c={x:0,z:0},this.vx=this.vz=0;for(let t of this.all)!t.weak&&t.alive&&(this.c.x+=t.pos.x,this.c.z+=t.pos.z,this.vx+=Math.sin(t.yaw)*t.speed,this.vz+=Math.cos(t.yaw)*t.speed,e++);this.c.x/=e,this.c.z/=e;let t=B(this.vx,this.vz)||1;this.vx/=t,this.vz/=t}for(let n of this.all)n.think(e,t)}remove(){for(let e of this.all)e.remove();this.all=[]}},g6=(e,t,n)=>e<t?t:e>n?n:e;function _6(e){e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=new G,i=new G;for(let e=0;e<t.count;e++)r.fromBufferAttribute(t,e).normalize(),i.fromBufferAttribute(n,e),r.multiplyScalar(.8).addScaledVector(i,.2).normalize(),n.setXYZ(e,r.x,r.y,r.z)}var eb=30,tb=13,nb=class{st;s=-30;speed=0;on=!1;power=1;logs=[];front;P;grp=new _a;snow;lumps=[];rocks=[];pt=0;logMat;uN={value:0};crackG=null;bits;B=[];mt=new dr;qt=new F;eu=new fe;constructor(e){this.st=e;let t=new w;this.P=new Float32Array(1170),t.setAttribute(`position`,new O(this.P,3).setUsage(fo));let n=[],r=[];for(let e=0;e<tb;e++)for(let t=0;t<eb;t++)if(n.push(t/29,e/12),t<29&&e<12){let n=e*eb+t;r.push(n,n+eb,n+1,n+1,n+eb,n+eb+1)}t.setAttribute(`uv`,new I(n,2)),t.setIndex(r),t.boundingSphere=new ft(new G,1e6),this.front=new ec(t,new it({side:2,uniforms:{...q,uPow:{value:1}},vertexShader:`${as} uniform float uPow; varying vec3 wp; varying vec2 q; varying float h; void main(){ q = uv; vec3 p = position; float t = uTime; vec2 a = p.xz * .055, b = p.xz * .16; float n = texture2D(uNoise, a + vec2(t * .10, p.y * .03 - t * .12)).r, m = texture2D(uNoise, b + vec2(p.y * .07 - t * .35, t * .16)).g; h = n * .6 + m * .4; float k = smoothstep(0., .12, uv.y) * smoothstep(1., .55, uv.y); float e = smoothstep(0., .1, uv.x) * smoothstep(1., .9, uv.x); p.y += ((n - .5) * 5.6 + (m - .5) * 2.6) * k * uPow; p.xz += (vec2(texture2D(uNoise, b + t * .2).b, texture2D(uNoise, b.yx - t * .17).r) - .5) * 3.4 * k * e; wp = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`${as} varying vec3 wp; varying vec2 q; varying float h;
        #include <common>
        void main(){ vec3 n = normalize(cross(dFdx(wp), dFdy(wp))); vec3 V = normalize(cameraPosition - wp); if (dot(n, V) < 0.) n = -n; float d = texture2D(uNoise, wp.xz * .12 + vec2(wp.y * .16, uTime * .25)).r, d2 = texture2D(uNoise, vec2(wp.x + wp.z, wp.y) * .33 + uTime * .3).g; n = normalize(n + vec3(d - .5, .35 * d2, d2 - .5) * .9);
          float l = clamp(dot(n, uSunDir) * .55 + .45, 0., 1.); vec3 c = uSnowCol * (.42 + .30 * d + .18 * d2) + uSunCol * l * .34 * (1. - uFog.z * .6); c *= mix(.46, 1.10, smoothstep(.32, .66, h)) * mix(.58, 1.04, smoothstep(.02, .46, q.y));   // 浪腳在陰影裡、浪頭亮，才看得出有多高
          if (q.y > .86 && d > 1.9 - q.y * 1.4) discard; gl_FragColor = vec4(applyFog(c, wp, cameraPosition), 1.);
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }`})),this.front.frustumCulled=!1,this.front.visible=!1,this.grp.add(this.front),this.snow=ca(new nn({color:0xdfe6ef}),{key:`lump`,frag:{map_fragment:`float ln = texture2D(uNoise, vWP.xz * .5 + vWP.y * .3).r; diffuseColor.rgb *= .82 + ln * .3;`}}),this.logMat=ca(new nn({color:4864043}),{key:`log`,frag:{map_fragment:`float b1 = texture2D(uNoise, vec2(vWP.x + vWP.z, vWP.y * 3.) * vec2(.35, 1.4)).b; vec3 lw = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); diffuseColor.rgb *= .55 + b1 * .9; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .89, .94), smoothstep(.45, .75, lw.y + (b1 - .5) * .6));`}});{let e=new ec(new w,this.snow);e.visible=!1,e.receiveShadow=!0,this.grp.add(e)}{let e=new mi(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+Math.sin(n*3.1+i*2)*Math.cos(r*2.7)*.2;t.setXYZ(e,n*a,r*a*.8,i*a)}_6(e),this.bits=new sn(e,this.snow,44),this.bits.count=0,this.bits.frustumCulled=!1,this.bits.receiveShadow=!0,this.bits.instanceMatrix.setUsage(fo),this.grp.add(this.bits)}e.scene.add(this.grp)}cracks(e,t){let n=5,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=[],a=[],o=[],s=(e,t,n,r,s)=>{let c=e.length-1;e.forEach(([l,u],d)=>{let f=e[Math.max(0,d-1)],p=e[Math.min(c,d+1)],m=B(p[0]-f[0],p[1]-f[1])||1,h=(p[1]-f[1])/m,g=-(p[0]-f[0])/m,_=d/c,v=r*(1-_*.72);for(let e of[-1,1]){let r=l+h*e*v,o=u+g*e*v;i.push(r,W(r,o)+.14,o),a.push(t+(n-t)*_,e,s)}if(d<c){let e=i.length/3-2;o.push(e,e+2,e+1,e+1,e+2,e+3)}})};for(let n of[-1,1])for(let i=e+r()*5;i<t;i+=8+r()*5){let e=K(i),t=ue(e.x,e.z).w-.6+r()*2.2,a=.1+r()*.46,o=[];for(let e of[-1,1]){let c=[],l=0,u=0;for(let a=0;a<=7;a++){let a=K(i+e*l,n*(t+u));c.push([a.x,a.z]),l+=.7+r()*.7,u=Math.min(2.4,u+(r()-.55)*1.3)}s(c,0,1,.42,a),o.push(c[2],c[4])}for(let e of o)if(r()<.75){let t=ue(e[0],e[1]),i=[e],o=t.s,c=Math.abs(t.d);for(let e=0;e<4;e++){o+=(r()-.5)*1.5,c-=.5+r()*.7;let e=K(o,n*c);i.push([e.x,e.z])}s(i,.4,1.05,.2,a)}}let c=new w;c.setAttribute(`position`,new I(i,3)),c.setAttribute(`k`,new I(a,3)),c.setIndex(o),this.crackG=new ec(c,new it({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{...q,uN:this.uN},vertexShader:`${as} attribute vec3 k; varying vec3 wp, q; void main(){ wp = position; q = k; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`${as} uniform float uN; varying vec3 wp, q;
        #include <common>
        void main(){ float g = clamp((uN - q.z) / .30, 0., 1.) * 1.1, o = clamp((g - q.x) * 2.6, 0., 1.); if (o <= 0.) discard; float n = texture2D(uNoise, wp.xz * .9).r - .5, e = abs(q.y + n * .7), w = .22 + .46 * o; float core = smoothstep(w, w - .16, e), lip = smoothstep(w + .34, w + .06, e); if (lip < .02) discard;
          vec3 L = uSnowCol * .75 + uSunCol * .3; vec3 c = mix(vec3(.98, 1., 1.04) * L, mix(vec3(.30, .35, .45), vec3(.085, .10, .14), smoothstep(w, w - .34, e)) * L, core); gl_FragColor = vec4(applyFog(c, wp, cameraPosition), max(core, lip * .55) * min(o * 4., 1.));   // 裂口：邊上是陰影裡的雪，中間才暗下去
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }`})),this.crackG.frustumCulled=!1,this.crackG.renderOrder=5,this.grp.add(this.crackG)}strain(e,t){this.uN.value+=(e-this.uN.value)*(1-Math.exp(-t*(e>this.uN.value?5:.8)))}crumb(e,t,n=.16){this.B.length>=44&&this.B.shift();let r=ue(K(e).x,K(e).z).w,i=K(e,t*(r+1.5+Math.random()*4)),a=2.4+Math.random()*2.2,o=-t*Math.cos(i.yaw),s=t*Math.sin(i.yaw),c=(Math.random()-.5)*1.6;this.B.push({x:i.x,z:i.z,y:0,vx:o*a+Math.sin(i.yaw)*c,vz:s*a+Math.cos(i.yaw)*c,vy:1+Math.random(),h:.2,r:n*(.6+Math.random()*.9),a:Math.random()*6,t:0})}roll(e){if(this.B.length||this.bits.count){for(let t=this.B.length-1;t>=0;t--){let n=this.B[t],r=B(n.vx,n.vz);if(n.t+=e,r>.25){let t=g6((W(n.x,n.z)-W(n.x+n.vx/r*.5,n.z+n.vz/r*.5))*14,-5,9)-2.6,i=Math.max(0,Math.min(9,r+t*e))/r;n.vx*=i,n.vz*=i,n.x+=n.vx*e,n.z+=n.vz*e,n.vy-=9.8*e,n.h+=n.vy*e,n.h<0&&(n.h=0,n.vy=Math.min(2.2,r*.28)*(.5+Math.random()*.6),Math.random()<.5&&this.st.puffs.emit(n.x,W(n.x,n.z)+.1,n.z,n.vx*.3,.5,n.vz*.3,.7,.12,.3+n.r*1.6,.5,2)),n.a+=r*e/n.r*.7,n.t>6&&(n.vx=n.vz=0)}else if(n.vx=n.vz=0,n.h=Math.max(-n.r*1.6,Math.min(n.h,0)-e*.1),n.h<=-n.r*1.5){this.B.splice(t,1);continue}n.y=W(n.x,n.z)+n.r*.55+n.h}this.B.forEach((e,t)=>{this.eu.set(e.a,Math.atan2(e.vx,e.vz)||0,0,`YXZ`),this.mt.compose(this.tv.set(e.x,e.y,e.z),this.qt.setFromEuler(this.eu),this.ts.setScalar(e.r)),this.bits.setMatrixAt(t,this.mt)}),this.bits.count=this.B.length,this.bits.instanceMatrix.needsUpdate=!0}}tv=new G;ts=new G;addLog(e,t,n){let r=K(e,t),i=r.yaw+Math.PI/2+Math.sin(e*7)*.2,a=new lc(.27,.36,n,9,6),o=a.attributes.position;for(let t=0;t<o.count;t++){let n=o.getY(t);o.setX(t,o.getX(t)+Math.sin(n*.7+e)*.14)}a.rotateX(Math.PI/2),a.computeVertexNormals();let s=new ec(a,this.logMat);s.position.set(r.x,W(r.x,r.z)+.34,r.z),s.rotation.y=i,s.castShadow=s.receiveShadow=!0,this.grp.add(s);for(let e=0;e<5;e++){let t=new ec(new A(.05,.8+e%3*.3,5),this.logMat),a=(e/5-.4)*n;t.position.set(r.x+Math.sin(i)*a,s.position.y+.35,r.z+Math.cos(i)*a),t.rotation.set(Math.sin(e*5)*.9,e,Math.cos(e*3)*.9),this.grp.add(t)}this.logs.push({s:e,x:r.x,z:r.z,yaw:i,half:n/2})}slab(e,t,n=2.4){let r=K(e,t*7.2),i=K(e,t*13),a=W(r.x,r.z),o=W(i.x,i.z)+6;for(let t=0;t<4;t++){let i=new mi(n*(t?.42:1),2),s=i.attributes.position;for(let n=0;n<s.count;n++){let r=1+Math.sin(s.getX(n)*2.1+e)*Math.cos(s.getZ(n)*1.7+t)*.16;s.setXYZ(n,s.getX(n)*r,s.getY(n)*r*.72,s.getZ(n)*r)}_6(i);let c=new ec(i,this.snow),l=t*2.1+e;c.position.set(r.x+(t?Math.cos(l)*n*1.2:0),o+t*1.3,r.z+(t?Math.sin(l)*n*1.2:0)),c.castShadow=c.receiveShadow=!0,this.grp.add(c),this.lumps.push({m:c,y:a+(t?n*.16:n*.28),vy:0,g:t})}return{x:r.x,z:r.z,r:n}}settle(e,t,n){let r={x:e,z:t,r:n*.95};this.rocks.push(r),this.st.forest.rocks.push(r)}start(e=-26){this.s=e,this.on=!0,this.front.visible=!0,this.power=1,this.shape()}shape(){let e=this.P,t=0;for(let n=0;n<tb;n++){let r=n/12,i=r<.5?-Math.sin(r*Math.PI)*3.2+r*9:4.5-3.2+(r-.5)*62,a=Math.sin(Math.min(1,r*1.75)*Math.PI/2)**.8*(r>.6?1-(r-.6)*1.3:1),o=this.s-i,s=K(Math.max(0,Math.min(M,o))),c=o<0?o:o>M?o-M:0,l=s.x+Math.sin(s.yaw)*c,u=s.z+Math.cos(s.yaw)*c,d=Math.max(0,(this.s-M+40)/40),f=17+d*10,p=W(l,u)+2.4;for(let n=0;n<eb;n++){let r=(n/29-.5)*2,i=r*f,o=r*r*5.5,c=l+Math.cos(s.yaw)*i-Math.sin(s.yaw)*o,m=u-Math.sin(s.yaw)*i-Math.cos(s.yaw)*o;e[t++]=c,e[t++]=Math.min(W(c,m),p)-.8+a*(9.5-d*2.5)*(1-r*r*.45)*this.power,e[t++]=m}}this.front.geometry.attributes.position.needsUpdate=!0,this.front.material.uniforms.uPow.value=this.power}update(e){this.roll(e);for(let t of this.lumps)t.m.position.y>t.y&&(t.vy-=15*e,t.m.position.y=Math.max(t.y,t.m.position.y+t.vy*e),t.m.rotation.x+=e*1.4,t.m.position.y<=t.y&&this.st.puffs.burst(t.m.position,t.g?5:16,3.4,t.g?1:2.2,.8));if(!this.on)return;this.s+=this.speed*e,this.s>M+6&&(this.power=Math.max(0,this.power-e*.34),this.speed*=1-e*.5),this.power<=0&&(this.on=!1,this.front.visible=!1),this.shape(),this.pt+=e*46*this.power;let t=this.st.cam.position;for(;this.pt>1;){this.pt--;let e=(Math.random()-.5)*26,n=K(Math.min(M,Math.max(0,this.s+1)),e),r=Math.max(0,this.s-M),i=n.x+Math.sin(n.yaw)*r,a=n.z+Math.cos(n.yaw)*r,o=W(i,a)+Math.random()*7;if(B(i-t.x,a-t.z)>95)continue;let s=this.speed*(.75+Math.random()*.6);this.st.puffs.emit(i,o,a,Math.sin(n.yaw)*s,1+Math.random()*3.5,Math.cos(n.yaw)*s,.8+Math.random()*1.1,1.4,3.6+Math.random()*3,.75,1.5)}}static at(e,t){return ue(e,t)}remove(){this.st.scene.remove(this.grp),this.grp.traverse(e=>{e.geometry?.dispose()}),this.front.material.dispose(),(this.crackG?.material)?.dispose(),this.bits.dispose(),this.snow.dispose(),this.logMat.dispose();let e=this.st.forest.rocks;for(let t of this.rocks){let n=e.indexOf(t);n>=0&&e.splice(n,1)}}},rb=[-.8,-.48,-.16,.16,.48,.8],ib=118,ab=.3,ob=new G(0,1,0),sb=class{g;list=[];flow=1.9;mid=0;M=new dr;Q=new F;Y=new F;N=new G;A=new G;B=new G;constructor(e){this.g=e}open(e,t,n=0){let r=rr(t);this.mid=e,this.list=[];for(let[t,i]of rb.entries()){let a=r()*9;for(;a<113;){let o=(r()<.34?2.5+r()*.55:1.75+r()*.55)*(1-n*.22);this.list.push(this.make(e-ib/2+a,i+(r()-.5)*.05,o,r()*6.28)),a+=o*2+1.5+r()*(t===0||t===5?2.2:3.4)}}for(;this.list.length>47;)this.list.splice(Math.floor(r()*this.list.length),1);this.update(0),this.draw()}make(e,t,n,r){return{z:e,u:t,r:n,k:1,x:0,y:0,yaw:r,w:Math.sin(r*7)*.5*.14,dip:0,load:0,vx:0,vz:0,tx:0,tz:0,ph:r}}close(){this.list=[],this.g.stage.spring.floe.flush(0)}speed(e){return this.flow*(1.12-.42*e*e)}update(e){let t=this.g.env.t;for(let n of this.list){let r=n.x,i=eo(n.z),a=n.own?-n.vz:this.speed(n.u);if(n.z-=a*e,n.own||(n.z<this.mid-ib/2?n.z+=ib:n.z>this.mid+ib/2&&(n.z-=ib)),n.pull){let t=n.pull.x-n.x,r=n.pull.z-n.z,a=B(t,r)||1;a>n.r+3.4&&(n.z+=r/a*1.6*e,n.u=z(n.u+t/a*1.6*e/(i*.88),-.85,.85)),n.pull=null}let o=n.own?1:z((ib/2-Math.abs(n.z-this.mid))/5,0,1);n.k=z(i/16.5,.74,1.12),n.x=_o(n.z)+n.u*i*.88,n.own||(n.vz=-a),n.vx=e>0&&Math.abs(n.x-r)<2?(n.x-r)/e:0,n.yaw+=n.w*e;let s=n.r*n.k,c=(n.own||s>2.35?.1:.62+(2.35-s)*.5)*(1-el(`bend`)*.4);n.dip=Y(n.dip,n.load>0?Math.min(n.hold?.74:1,n.load*c):0,n.load>0?.8:1.6,e),n.load=Math.max(0,n.load-e*3),n.y=ab*(.55+o*.45)-(1-o)*.5-n.dip*.46+Math.sin(t*1.3+n.ph)*.035,n.tx=Y(n.tx,Math.sin(t*.9+n.ph*2)*.022,2.6,e),n.tz=Y(n.tz,Math.cos(t*.8+n.ph*3)*.022,2.6,e)}}at(e,t,n=0){for(let r of this.list){let i=r.x-e,a=r.z-t,o=r.r*r.k*.93+n;if(i*i+a*a<o*o&&r.y>-.12)return r}return null}ground(e,t){let n=this.at(e,t,.12);return n?n.y+(e-n.x)*n.tx+(t-n.z)*n.tz:W(e,t)}ride(e,t){let n=e.airborne?null:this.at(e.pos.x,e.pos.z),r=e.floe;if(e.floe=n,!n)return;e.pos.x+=n.vx*t,e.pos.z+=n.vz*t;let i=e.spec.mass,a=n.r*n.k;n.load=Math.min(3,n.load+t*3+t*i),n.tx=Y(n.tx,(e.pos.x-n.x)/a*-.1*Math.min(1.6,i),5,t),n.tz=Y(n.tz,(e.pos.z-n.z)/a*-.1*Math.min(1.6,i),5,t),r!==n&&(n.dip=Math.min(1,n.dip+.22*Math.min(1.5,i)),e===this.g.player||V(e.pos,this.g.player.pos)<20)&&(this.g.sound.at(`ice`+(Math.random()<.5?1:2),e.pos,e===this.g.player?.8:.4,x(.8,1)),this.g.stage.puffs.splash(this.A.set(e.pos.x,.1,e.pos.z),10,2.2,a*.7))}aim(e,t,n=5.5,r=.8){let i=null,a=1e9,o=this.at(e.x,e.z);for(let s of this.list){if(s===o||s.y<-.05)continue;let c=s.x+s.vx*.52,l=s.z+s.vz*.52,u=c-e.x,d=l-e.z,f=B(u,d),p=s.r*s.k,m=Math.atan2(u,d),h=Math.abs(P(m-t)),g=Math.max(1.6,Math.min(f,n));if(h>r||f-p*.72>n)continue;let _=f+h*4.2+(f<2.2?3:0);_<a&&(a=_,i={f:s,yaw:m,d:z(g,1.6,n)})}for(let r of[0,.3,-.3,.6,-.6])for(let o of[3,4.2,n+.2]){let s=e.x+Math.sin(t+r)*o,c=e.z+Math.cos(t+r)*o;if(os(s,c)>.4){let e=o+Math.abs(r)*4+.5;e<a&&(a=e,i={f:null,yaw:t+r,d:Math.min(n+.6,o+.5)});break}}return i}toward(e,t,n){let r=null,i=n,a=this.at(e.x,e.z);for(let n of this.list){if(n===a||n.own)continue;let o=V(n,e);o<i&&Math.abs(P(Math.atan2(n.x-e.x,n.z-e.z)-t))<.8&&(i=o,r=n)}return r}draw(){let e=this.g.stage.spring.floe,t=0;for(let n of this.list){if(n.hide||t>=e.max)continue;let r=n.r*n.k;this.N.set(-n.tx,1,-n.tz).normalize(),this.Q.setFromUnitVectors(ob,this.N).multiply(this.Y.setFromAxisAngle(ob,n.yaw)),e.mesh.setMatrixAt(t++,this.M.compose(this.A.set(n.x,n.y-.05,n.z),this.Q,this.B.set(r*(1+Math.sin(n.ph*3)*.09),.95,r*(1-Math.sin(n.ph*3)*.09))))}e.flush(t)}};function cb(e,t,n,r=5){let i=e.stage.forest,a=W(t.x,t.z);if(os(t.x,t.z)<n+r||B(t.x,t.z)>366)return!1;for(let e of i.trees)if(Math.abs(e.x-t.x)<n+2&&B(e.x-t.x,e.z-t.z)<n+(e.kind<2?1:.5))return!1;for(let e of i.rocks)if(B(e.x-t.x,e.z-t.z)<n+e.r+.4)return!1;for(let e=0;e<6;e++)if(Math.abs(W(t.x+Math.sin(e*1.047)*n,t.z+Math.cos(e*1.047)*n)-a)>n*.34)return!1;return!0}function lb(e,t,n,r,i,a){for(let o=0;o<3;o++)for(let s=0;s<40;s++){let c=n+(a()-.5)*(.5+s*.06),l=r*(.8+a()*.5),u={x:t.x+Math.sin(c)*l,z:t.z+Math.cos(c)*l};if(cb(e,u,i*(1-o*.3)))return u}for(let n=0;n<60;n++){let n=a()*6.28,o=r*(.5+a()),s={x:t.x+Math.sin(n)*o,z:t.z+Math.cos(n)*o};if(cb(e,s,i*.5,3))return s}return{x:t.x+Math.sin(n)*r,z:t.z+Math.cos(n)*r}}var ub=class{g;p=new G(0,40,0);v=new G;st=`off`;t=0;prey=null;c={x:0,z:0};a=0;ph=0;onHit=null;yaw=0;bank=0;over=!1;constructor(e){this.g=e}circle(e){this.c=e,this.st===`off`&&(this.a=x(6.28),this.p.set(e.x+Math.sin(this.a)*60,W(e.x,e.z)+30,e.z+Math.cos(this.a)*60),this.v.set(0,0,0)),this.st=`circle`}enter(e){let t=this.g.stage.forest,n=0,r=1e9;for(let i=0;i<24;i++){let a=i*.262,o=t.between(e.x,e.z,e.x+Math.sin(a)*44,e.z+Math.cos(a)*44);o<r&&(r=o,n=a)}return this.c=e,this.a=n,this.st=`enter`,this.p.set(e.x+Math.sin(n)*48,W(e.x,e.z)+15,e.z+Math.cos(n)*48),this.v.set(-Math.sin(n)*11,0,-Math.cos(n)*11),n}pass(e){this.c=e,this.st=`pass`,this.t=0,this.over=!1,this.a=Math.atan2(e.x-this.p.x,e.z-this.p.z),this.g.sound.at(`caw`,this.p,1,.62,80)}dive(e){this.st!==`dive`&&(this.prey=e,this.st=`dive`,this.t=0,this.g.sound.at(`caw`,e.pos,1,.7,60))}scare(){if(this.st!==`dive`)return;let e=this.g;this.st=`flare`,this.t=0,this.prey=null,this.v.y=7,e.sound.at(`flap`,this.p,1,.7,40),e.sound.at(`caw`,this.p,.9,.8,60),e.stage.puffs.burst(this.p,10,2,.4,.5)}off(){this.st=`off`,q.uHawk.value.w=0,this.g.stage.spring.hawk.flush(0)}update(e){if(this.st===`off`)return;let t=this.g,n=this.p,r=W(n.x,n.z);this.t+=e;let i=0,a=0,o=0,s=11;if(this.st===`enter`)i=this.c.x,o=this.c.z,a=W(i,o)+10,B(i-n.x,o-n.z)<5&&(this.st=`circle`);else if(this.st===`circle`)this.a+=e*.34,i=this.c.x+Math.sin(this.a)*24,o=this.c.z+Math.cos(this.a)*24,a=W(this.c.x,this.c.z)+17;else if(this.st===`pass`){let e=Math.sin(this.a),t=Math.cos(this.a),r=(n.x-this.c.x)*e+(n.z-this.c.z)*t;r>0&&(this.over=!0),i=this.c.x+e*40,o=this.c.z+t*40,a=W(this.c.x,this.c.z)+9,s=13,r>26&&(this.st=`circle`)}else if(this.st===`dive`){let e=this.prey;i=e.pos.x,o=e.pos.z,a=e.pos.y+.5;let t=B(i-n.x,o-n.z);t>12&&(a+=5),s=12+this.t*1.5,B(t,a-n.y)<1.1&&(this.onHit?.(e),this.st=`flare`,this.t=0,this.prey=null,this.v.y=6)}else i=n.x+this.v.x*3,o=n.z+this.v.z*3,a=r+22,this.t>2.4&&(this.st=`circle`);let c=i-n.x,l=o-n.z,u=B(c,l)||1,d=1-Math.exp(-e*(this.st===`dive`?4:1.8)),f=Math.atan2(this.v.x,this.v.z);this.v.x+=(c/u*s-this.v.x)*d,this.v.z+=(l/u*s-this.v.z)*d,this.v.y+=(z((a-n.y)*1.2,-11,6)-this.v.y)*(1-Math.exp(-e*3.2)),n.addScaledVector(this.v,e),n.y=Math.max(n.y,r+.6),this.yaw=Math.atan2(this.v.x,this.v.z),this.bank=Y(this.bank,z(-P(this.yaw-f)/Math.max(e,.001)*.5,-.8,.8),3,e);let p=this.st===`flare`?1.1:this.st===`dive`?.06:this.v.y>.8?.7:.1;this.ph+=e*(this.st===`flare`?17:5+p*6),t.stage.spring.hawk.put(0,n,this.yaw,z(-this.v.y*.07,-.5,.8),this.bank,1.35,this.st===`dive`?.62:1,this.ph,p),t.stage.spring.hawk.flush(1);let m=n.y-r;q.uHawk.value.set(n.x+2,n.z+1,this.yaw,z(1.15-m/26,0,1))}},db=class extends i6{kids=[];hawk=new ub(this.g);all=0;bring(e,t,n,r,i){let a=this.g;ol(e,a.mates.map(e=>e.p.id),i).forEach((e,i)=>{let o=new dc(a.env,e.name,e.coat===`sand`?`pup`:e.coat,.56+z(e.grow/24,0,1)*.12);o.place(t-Math.sin(r)*(1.5+i*.8)+Math.cos(r)*(i-1)*.9,n-Math.cos(r)*(1.5+i*.8)-Math.sin(r)*(i-1)*.9,r),a.pups.push(o);let s={p:o,slot:i,eye:0,bore:x(5,9),fly:0,st:`follow`,t:0,at:{x:t,z:n},n:0,mark:{x:t,z:n}};o.mind=e=>this.kid(s,e),this.kids.push(s)}),this.all=this.kids.length}end(){this.hawk.off(),this.g.stage.spring.bugs.flush(`fly`,0),this.g.stage.spring.bugs.flush(`vole`,0)}follow(e){let t=this.g,n=t.player,r=t.crumbs,i=r.length,a=i?r[Math.max(0,i-1-Math.round((1.2+e.slot*1)/.7))]:n.pos,o=V(e.p.pos,a);o>.7||n.speed>.5?e.p.go(a,z((n.speed||.6)+(o-.5)*1.3,.6,7),.3):(e.p.wantSpeed=0,e.p.rig.want.sit=1,e.p.look(n.rig.headPos))}watch(e,t,n=!0){let r=this.g,i=r.player,a=e.p,o=V(i.pos,a.pos);if(e.fly>0){e.fly-=t,e.eye=Math.max(0,e.eye-t*3);let n=r.env.t*1.7+e.slot*2,i={x:e.at.x+Math.sin(n)*1.3,z:e.at.z+Math.cos(n)*1.3};a.go(i,2.4,.2),Math.random()<t*1.3&&a.leap(a.yaw+x(-.5,.5),1)}else a.go(e.at,3.4,.35)<.7&&(a.wantSpeed=0,a.rig.want.sit=1,a.face(i.pos)),a.look(i.rig.headPos),e.eye=z(e.eye+t*(o<11?i.speed<4?.85+el(`slope`)*.5:.2:-.5),0,1),n&&e.eye>.9&&(e.bore-=t)<0&&(e.bore=x(8,13),this.kids.some(e=>e.fly>0)||(e.fly=x(2.4,3.4)))}onHowl(e){for(let e of this.kids)V(e.p.pos,this.g.player.pos)<30&&(e.fly=0,e.eye=1,e.bore=x(8,12))}bugs(){let e=this.g,t=e.stage.spring.bugs,n=e.env.t,r=0;for(let e of this.kids){if(e.fly<=0&&e.st!==`stray`)continue;let i=e.p,a=n*2.1+e.slot*2,o=i.pos.x+Math.sin(i.yaw)*.7+Math.sin(a)*.3,s=i.pos.z+Math.cos(i.yaw)*.7+Math.cos(a*1.3)*.3;t.put(`fly`,r++,o,i.pos.y+.55+Math.sin(n*5.3+e.slot)*.16,s,a,.3,.075,n*26+e.slot)}for(let i=r;i<5;i++){let r=i*17.3,a=e.player.pos,o=a.x+Math.sin(n*.13+r)*(5+i*1.7),s=a.z+Math.cos(n*.11+r*1.7)*(5+i*1.3);t.put(`fly`,i,o,W(o,s)+.7+Math.sin(n*1.9+r)*.3,s,n*.5+r,.2,.06,n*21+r)}t.flush(`fly`,5)}lick(e){let t=this.g;t.sound.play(`chime`,.45,1.25),t.sound.at(`pant`,e.p.pos,.5,1.3),e.p.rig.wag=1,t.after(1.5,()=>e.p.rig.wag=0)}},fb=class extends db{title=`第十二章　星夜合唱`;beats=[`howl`,`pounce`,`howl`,`howl`,`pounce`,`pounce`];n=0;phase=0;waiting=0;misses=0;shownSecond=-1;shownMiss=-1;get action(){return this.beats[this.n]}progress(){D.run?.T===this.T&&(D.run.beat={waiting:this.waiting,misses:this.misses})}constructor(e,t){super(e),this.T=t}get feat(){return this.n}get singer(){return this.kids[this.n%3].p}kid(e){e.p.wantSpeed=0,e.p.face(this.g.player.pos)}start(e){let t=this.g,n=t6(`newDen`);this.dress(this.T),t.hud.unlock([`pause`,`howl`,`pounce`]),t.hud.root.classList.add(`chorus`),this.n=Math.min(e,this.beats.length-1),this.waiting=D.run?.beat?.waiting??0,this.misses=D.run?.beat?.misses??0,t.team(t.crew(),n.x,n.z,Math.PI),D.run&&(D.run.pups??=ol(3,D.run.party).map(e=>e.id)),this.bring(3,n.x,n.z,Math.PI,D.run?.pups);for(let e of this.kids)e.p.place(n.x+(e.slot-1)*2.4,n.z-(e.slot===1?6:4.5),0);this.go(`chorus`)}end(){let e=this.g.hud;e.relay(),e.root.classList.remove(`chorus`,`jump`);for(let t of e.root.querySelectorAll(`.btns button`))t.classList.remove(`good`,`miss`);super.end()}marks(){this.step===`chorus`&&this.g.mark(this.singer.pos,1.25,`@`+this.beats[this.n],this.g.hud.asks?`go`:`weak`)}echo(e,t){t?(e.leap(e.yaw,1.6),e.steer(e.pos.x,e.pos.z)):(e.howl(1.1),this.g.sound.howl(e,.55))}tick(e){if(this.step!==`chorus`)return;let t=this.g,n=t.hud,r=this.beats[this.n],i=r===`pounce`,a=i?`echoJump`:`echoHowl`,o=1.6-this.n%3*.2,s=t.input.take(`howl`),c=t.input.take(`pounce`),l=this.phase>=o;this.waiting+=e,this.phase||(n.root.classList.toggle(`jump`,i),this.echo(this.singer,i),t.goal=this.singer.pos);let u=l&&this.waiting>=75&&!s&&!c;if(l&&(u||(i?c&&!s:s&&!c))){if(u?(n.press(r),this.stat.miss++):(t.coach.did(a),this.phase-o<.8&&this.stat.nice++),this.echo(t.player,i),this.lick(this.kids[this.n%3]),n.duel(null,`good`),n.hand(``),this.waiting=this.phase=this.misses=0,++this.n<this.beats.length){t.track(this.n);return}this.go(`over`),t.goal=null,n.objective(``),t.clinch(),t.cine(2.8,n6(()=>this.kids[1].p.pos,.1,.8,8,10,2.6),()=>void t.finish());return}let d=l&&!t.coach.fresh(a)&&this.misses<3&&this.phase>o+(this.T.hard?1.8:2.5);if((s||c||d)&&(this.stat.miss++,this.misses++,t.sound.play(`thump`,.4),n.rehand(),n.duel(null,`miss`),l)){this.phase=0,n.hand(``),t.track(this.n);return}let f=this.stat.t>this.T.par,p=f?Math.ceil(this.stat.t):Math.floor(this.stat.t);(p!==this.shownSecond||this.shownMiss!==this.stat.miss)&&(this.shownSecond=p,this.shownMiss=this.stat.miss,n.chorus(sa(p)+` / `+sa(this.T.par),f,this.stat.miss)),this.phase+=e;let m=this.phase>=o;m&&!l&&t.sound.play(`chime`,.45),(this.waiting>=20&&this.waiting-e<20||this.waiting>=45&&this.waiting-e<45)&&n.rehand(),n.duel(m?1:Math.min(.9,this.phase/o)),n.objective(m?r:`clock`,``,this.n,this.beats.length),n.hand(m?r:``,!0)}},pb=class extends db{title=`第十一章　春日尋蹤`;home=t6(`newDen`);routeFrom=this.home;trailSniff=0;release=0;shownSecond=-1;manual=!1;end(){this.clearTrail(),this.g.hud.relay(),super.end()}trail=null;n=0;constructor(e,t){super(e),this.T=t}get feat(){return this.n}get guide(){return!0}get nosy(){return this.step===`trail`}kid(e){e.p.wantSpeed=0,e.p.rig.want.sit=+!e.p.carried,e.p.carried||e.p.face(this.g.player.pos)}start(e){let t=this.g,n=this.home;this.dress(this.T),this.n=Math.min(2,e),t.team(t.crew(),n.x,n.z,Math.PI),this.bring(3,n.x,n.z,Math.PI,D.run?.pups);let r=[[136,160],[279,198],[211,147]];for(let e of this.kids){if(t.stage.scent.remove(e.p.trail),e.p.trail=null,e.slot<this.n){e.p.saved=!0;continue}let[i,a]=r[e.slot];for(let n=0;n<64;n++){let r={x:i+Math.sin(n*2.4)*n*.22,z:a+Math.cos(n*2.4)*n*.22};if(cb(t,r,1.4,12)){e.p.place(r.x,r.z,0);break}n===63&&e.p.place(i,a,0)}e.at.x=(n.x+e.p.pos.x)/2,e.at.z=(n.z+e.p.pos.z)/2}this.go(`call`)}clearTrail(){this.g.stage.scent.remove(this.trail),this.g.stage.trail.clearRoute(),this.trail=null,this.trailSniff=0}route(e,t){this.routeFrom=e;let{scent:n,trail:r}=this.g.stage,i=this.trail=n.add(`pup`);i.fixed=!0;let a=Math.max(8,Math.ceil(V(e,t)/2.4)),o=Math.atan2(t.x-e.x,t.z-e.z);for(let s=0;s<=a;s++){let c=e.x+(t.x-e.x)*(s/a),l=e.z+(t.z-e.z)*(s/a);n.drop(i,c,l,0),s&&(r.stamp(c,l,o,.14,ra.Paw,.65,1,!0),r.stamp(c-.7*Math.sin(o)+.15*Math.cos(o),l-.7*Math.cos(o)-.15*Math.sin(o),o,.14,ra.Paw,.65,1,!0))}}onHowl(){if(this.step!==`call`&&this.step!==`trail`&&this.step!==`find`)return;let e=this.kids[this.n],t=e.p.pos,n=this.trail?this.routeFrom:this.home;this.trail&&this.g.stage.trail.routeExpired&&this.clearTrail(),this.trail||this.route(n,this.step===`find`?t:e.at),this.g.sound.at(`pupcry`,t,1,1,250),this.step===`call`&&this.go(`trail`)}act(){let e=this.g;return e.player.airborne||e.player.stun>0?null:this.step===`find`&&!e.carrying&&V(e.player.pos,this.kids[this.n].p.pos)<2?`carry`:this.step===`return`&&e.carrying&&V(e.player.pos,this.home)<4?`drop`:null}skill(){return this.act()===`drop`?`deliver`:super.skill()}onAct(){let e=this.g,t=this.kids[this.n],n=this.act();if(n===`carry`)this.clearTrail(),e.grab(t.p),this.go(`return`);else if(n===`drop`){if(e.drop(),e.coach.did(`deliver`),t.p.saved=!0,this.lick(t),e.hud.cue(`safe`,!0),e.goal=null,++this.n<this.all){this.go(`call`),e.track(this.n);return}this.go(`over`),e.clinch(),e.hud.objective(``),e.cine(3.5,n6(()=>e.player.pos,.3,1.7,4,6,2),()=>void e.finish())}}marks(){let e=this.g.goal;e&&V(e,this.g.player.pos)<14&&this.g.mark(e,1,this.step===`trail`?`@scent`:this.step===`return`?`@home`:`@carry`,`go`)}tick(e){if(this.step===`over`)return;let t=this.g,n=t.hud,r=this.kids[this.n];this.step===`return`&&!t.carrying&&(this.stat.miss++,D.run&&(D.run.stat.miss=this.stat.miss,t.save()),this.shownSecond=-1,this.go(`find`));let i=this.stat.t>this.T.par,a=this.act()===`drop`,o=i?Math.ceil(this.stat.t):Math.floor(this.stat.t),s=o*4+ +a+i*2;if(this.shownSecond!==s&&(this.shownSecond=s,n.relay(sa(o)+` / `+ss(this.T,`fast`),!!this.stat.miss,a,i)),this.step===`call`){t.goal=null,n.objective(`howl`,``,this.n,3),n.hand(`howl`);return}if(this.step===`trail`){let i=V(t.player.pos,r.at)<8;t.goal=r.at,n.objective(`scent`,``,this.n,3),n.hand(i?`scent`:`move`,!0);let a=t.input;(this.release!==a.scentRelease||this.manual!==a.manualScent)&&(this.release=a.scentRelease,this.manual=a.manualScent,this.trailSniff=0),this.trailSniff=i&&this.trail&&a.scent&&t.scentT>0&&!t.player.airborne&&t.player.stun<=0?this.trailSniff+e:0,this.trailSniff>=.4-1e-8&&(this.manual&&t.coach.did(`trailSniff`,!0),this.clearTrail(),this.route(r.at,r.p.pos),this.go(`find`));return}let c=this.step===`return`;t.goal=c?this.home:r.p.pos,n.objective(c?`home`:`carry`,``,this.n,3),n.hand(this.act()?`pounce`:V(t.player.pos,t.goal)<10?`soft`:`move`,!0)}get approach(){let e=this.g;return(this.step===`find`||this.step===`return`)&&!!e.goal&&V(e.player.pos,e.goal)<8}},mb=class extends db{title=`帶幼狼出門`;plan=[];i=0;voles=[];side0=0;leapSide=0;passes=0;lone=null;danger=0;base={x:0,z:0};hinted=0;constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第七章　第一次出門`)}get feat(){return this.i*10+this.kids.filter(e=>e.n>0).length+this.passes}get L(){return this.plan[this.i]}start(e){let t=this.g,n=this.T,r=rr(n.seed+21),i=n.story?t6(`newDen`):{x:m[n.region].x,z:m[n.region].z};this.dress(n),t.snowAmt=0;let a=n.story?{x:i.x-4,z:i.z-12}:lb(t,i,r()*6.28,12,4,r),o=n.story?[`leap`,`hide`,`stray`,`vole`]:r()<.5?[`leap`,`stray`,`vole`]:[`vole`,`hide`,`leap`],s=a,c=n.story?3.5:r()*6.28;for(let e of o){let i=lb(t,s,c,n.story?34:30,e===`leap`?4.4:6,r);this.plan.push({k:e,p:i,yaw:Math.atan2(i.x-s.x,i.z-s.z)}),c=Math.atan2(i.x-s.x,i.z-s.z)+(r()-.5)*1.4,s=i}this.i=Math.min(e,o.length-1);let l=this.i?this.plan[this.i-1].p:a,u=Math.atan2(this.L.p.x-l.x,this.L.p.z-l.z);if(t.team(t.crew(1).slice(0,1),l.x,l.z,u),this.bring(3,l.x,l.z,u),this.hawk.onHit=e=>{this.stat.mate++,e.stun=1,e.shoveX=Math.sin(this.g.env.t)*5,t.sound.at(`pupcry`,e.pos,1),t.sound.at(`thump`,e.pos,.6,1.3),t.shake=.4,t.stage.puffs.burst(e.pos,12,2,.4,.5)},t.stage.spring.logs.lay(this.plan.filter(e=>e.k===`leap`).map(e=>({...e.p,yaw:e.yaw}))),this.go(`walk`),n.story&&!e){let e=t.player,n=u+2.6;t.cine(6.4,(t,r,i)=>{let a=r*r*(3-2*r),o=n-a*1.5,s=2.5+a*1.6;i.pos.set(e.pos.x+Math.sin(o)*s,e.pos.y+.42+a*.9,e.pos.z+Math.cos(o)*s),i.look.set(e.pos.x-Math.sin(u)*(1.4-a),e.pos.y+.45+a*.4,e.pos.z-Math.cos(u)*(1.4-a)),i.fov=42+a*8}),t.say(`雪開始化了。`,2.8),t.after(3.1,()=>t.say(`帶牠們出門看看。`,2.8))}}end(){super.end(),this.g.stage.spring.logs.lay([])}lead(){return this.step===`hide`?this.g.goal??this.L.p:this.step===`vole`?this.near()??this.nigh()??this.L.p:this.step===`walk`?this.L.p:this.step===`stray`?this.g.carrying?this.base:this.lone?.p.pos||null:this.step===`leap`?this.L.p:null}skill(){return this.step===`leap`?`leap`:this.step===`vole`?`vole`:super.skill()}get pace(){return this.step===`vole`?2.4:4.6}nigh(){let e=this.g.player.pos,t=null,n=1e9;for(let r of this.voles)if(!r.got&&!r.who){let i=V(r,e);i<n&&(n=i,t=r)}return t}get guide(){return this.step===`walk`||this.step===`stray`}get nosy(){return!1}cozy(){return!1}rel(e){let t=this.L,n=e.x-t.p.x,r=e.z-t.p.z;return{f:n*Math.sin(t.yaw)+r*Math.cos(t.yaw),s:n*Math.cos(t.yaw)-r*Math.sin(t.yaw)}}seat(e,t){let n=this.L,r=(e-(this.all-1)/2)*1.15;return{x:n.p.x+Math.sin(n.yaw)*t+Math.cos(n.yaw)*r,z:n.p.z+Math.cos(n.yaw)*t-Math.sin(n.yaw)*r}}open(){let e=this.g,t=this.L;e.track(this.i),this.hinted=0;for(let e of this.kids)e.n=0,e.eye=0,e.fly=0,e.bore=x(9,14),e.st=`watch`;if(this.go(t.k),t.k===`leap`)this.side0=-1,this.kids.forEach((e,t)=>e.at=this.seat(t,-2.7));else if(t.k===`vole`){this.kids.forEach((e,t)=>e.at=this.seat(t,-1.2)),this.voles=[];for(let e=0;e<5;e++)this.pop(e<2)}else if(t.k===`hide`){this.passes=0,this.kids.forEach((e,t)=>e.at=this.seat(t,.8));let n=this.T.story?this.hawk.enter(t.p):(this.hawk.circle(t.p),0);if(this.danger=3.4,e.sound.at(`caw`,this.hawk.p,1,.62,80),e.note(`eagle`),this.T.story){let r=this.hawk,i=Math.sin(n),a=Math.cos(n),o=t.p.x-i*6.5,s=t.p.z-a*6.5,c=Math.max(W(o,s),W(t.p.x,t.p.z))+.75;this.danger=5.2,e.cine(3.5,(e,t,n)=>{let l=B(r.p.x-o,r.p.z-s),u=Math.min((r.p.y-c)/Math.max(l,1),.62)*.62;n.pos.set(o-i*t*.5,c,s-a*t*.5),n.look.set(o+i*10,c+u*10,s+a*10),n.fov=44})}}else{this.base={x:t.p.x,z:t.p.z},this.kids.forEach((e,t)=>e.at=this.seat(t,0)),this.lone=this.kids[Math.floor(x(this.all-.01))];let n=this.lone,r=Math.random;n.mark=lb(e,t.p,t.yaw+1.5,34,3,r),e.after(1.4,()=>{n.st=`stray`,n.t=0,e.sound.at(`pupcry`,n.p.pos,.6,1.25)})}}pop(e=!1){let t=this.L,n=x(6.28),r=e?x(3,4.8):x(4.2,8.5);this.voles.push({x:t.p.x+Math.sin(n)*r,z:t.p.z+Math.cos(n)*r,t:x(.2,2),up:0,got:!1,who:null})}nl=0;ne=0;count(){this.nl=this.ne=0;for(let e of this.kids)e.n<1&&(this.nl++,e.eye>.7&&e.st===`watch`&&this.ne++);return this.nl}get taught(){for(let e of this.kids)if(e.n<1||e.st!==`ok`)return!1;return!0}get eyes(){return this.kids.filter(e=>e.n<1&&e.eye>.7&&e.st===`watch`)}tick(e){let t=this.g,n=t.hud,r=t.player;switch(this.hawk.update(e),this.bugs(),this.step!==`walk`&&this.step!==`over`&&this.step!==`rest`&&(t.goal=null),this.step){case`walk`:t.goal=this.L.p,n.objective(`follow`,`帶路`);for(let e of this.kids)e.st!==`follow`&&(e.st=`follow`);V(r.pos,this.L.p)<(this.L.k===`leap`?5.5:6)&&this.open();break;case`leap`:{let e=this.rel(r.pos),n=this.side0,i=e.f>.1?1:e.f<-.1?-1:n;if(Math.abs(e.s)<2.7&&Math.abs(e.f)<.5&&!r.airborne){let t=e.f>0?1:-1,n=this.L;r.pos.x+=Math.sin(n.yaw)*t*(.5-Math.abs(e.f)),r.pos.z+=Math.cos(n.yaw)*t*(.5-Math.abs(e.f))}i!==n&&(this.side0=i,this.leapSide===-i&&Math.abs(e.s)<3.2&&(this.leapSide=0,this.shown())),r.airborne||(this.leapSide=0),this.teach(`撲過木頭`,this.facing?`pounce`:`move`),(Math.abs(e.s)>2.6||Math.abs(e.f)>4.6)&&(t.goal=this.L.p),this.taught&&this.done();break}case`vole`:for(let n of this.voles)n.got||(n.t-=e,n.t<0&&(n.up=n.up>0?0:1,n.t=n.up?x(1.8,2.8):x(.5,1.1),n.up&&V(n,r.pos)<16&&t.sound.at(`pupcry`,n,.12,2.4)));this.drawVoles();{let e=this.near(),n=e?null:this.nigh(),i=!!n&&V(n,r.pos)>5;i&&(t.goal=n),this.teach(`抓田鼠`,e?`pounce`:i?`move`:``)}this.taught&&this.done();break;case`hide`:this.watchSky(e);break;case`stray`:{let i=this.lone;if(i.st!==`stray`&&!i.p.carried&&!t.carrying&&i.n<1){n.objective(`eye`,``);break}if(i.n>=1){this.st>1.2&&this.done();break}if(t.carrying){let e=V(r.pos,this.base);n.objective(`home`),t.goal=this.base,n.hand(`move`),e<1.5&&(t.drop(),this.home(i))}else{n.objective(`carry`,`叼回${i.p.name}`),t.goal=i.p.pos;let a=V(r.pos,i.p.pos);n.hand(a<2?`pounce`:``),this.danger-=e,this.danger<0&&this.hawk.st===`circle`&&(this.danger=12,this.hawk.dive(i.p))}this.hawk.st===`dive`&&(V(r.pos,this.hawk.p)<3.4||t.carrying===i.p)&&(this.hawk.scare(),this.stat.nice+=.5,t.hud.cue(`safe`,!0))}}}shown(){let e=this.g,t=this.eyes;if(!t.length)e.hud.cue(`eye`);else if(t.length===this.count()&&(this.stat.nice++,e.hud.cue(`eye`,!0)),e.sound.play(`chime`,.4,1+t.length*.1),t.forEach((e,t)=>{e.n=1,e.st=`try`,e.t=.5+t*.75,e.mark={x:0,z:0}}),e.buzz(14*t.length),e.coach.did(this.step),this.step===`leap`&&t.length===this.all){let t=this.L,n=this.side0,r=W(t.p.x,t.p.z);e.after(.55,()=>{if(this.step===`leap`){let i=this.rel(e.player.pos).s>0?-1:1,a=Math.sin(t.yaw)*n,o=Math.cos(t.yaw)*n,s=Math.cos(t.yaw)*i,c=-Math.sin(t.yaw)*i;e.cine(5,(e,n,i)=>{let l=3.5-n*.3,u=2.9+n*.5;i.pos.set(t.p.x+s*l+a*u,0,t.p.z+c*l+o*u),i.pos.y=Math.max(r,W(i.pos.x,i.pos.z))+.95,i.look.set(t.p.x+a*.5-s*.3,r+.62,t.p.z+o*.5-c*.3),i.fov=46})}})}}teach(e,t){let n=this.g,r=this.count(),i=this.ne;n.hud.objective(`eye`,e,this.all-r,this.all);let a=r>0&&i===r;n.hud.hand(a?t:r&&this.kids.some(e=>e.fly>0&&e.n<1)&&this.st>7&&n.howlCd<0?`howl`:``),a&&!this.hinted&&(this.hinted=1,n.sound.play(`chime`,.22,1.5))}done(){let e=this.g;if(e.sound.play(`chime`,.6),this.i+1>=this.plan.length)this.finale();else{this.i++,e.track(this.i);for(let e of this.kids)e.st=`follow`,e.n=0;this.voles=[],e.stage.spring.bugs.flush(`vole`,0),this.go(`walk`)}}near(){let e=this.g.player.pos,t=null,n=5.4;for(let r of this.voles)if(!r.got&&r.up&&!r.who){let i=V(r,e);i<n&&(n=i,t=r)}return t}drawVoles(){let e=this.g.stage.spring.bugs,t=this.g.env.t,n=0;for(let r of this.voles)r.got||e.put(`vole`,n++,r.x,W(r.x,r.z)+(r.up?.02:-.05),r.z,r.x*7+Math.sin(t*1.5+r.z)*.5,r.up?-.75:0,r.up?1.5:.01);e.flush(`vole`,n)}snatch(e,t){let n=this.g;e.got=!0,n.stage.puffs.burst(t.rig.mouth,8,1.6,.35,.5),n.sound.at(`thump`,e,.4,1.6),t.rig.want.feed=.8,n.after(.6,()=>t.rig.want.feed=0),this.voles.filter(e=>!e.got).length<4&&this.pop()}get facing(){let e=this.rel(this.g.player.pos),t=this.g.input;return this.step===`leap`&&Math.abs(e.f)<4.3&&Math.abs(e.s)<3&&(t.mag<.15||Math.abs(P(this.g.player.wantYaw-this.L.yaw-(e.f>0?Math.PI:0)))<1.3)}act(){return this.facing||this.step===`vole`&&this.near()?`pounce`:this.step===`stray`&&!this.g.carrying&&this.lone?.st===`stray`&&V(this.lone.p.pos,this.g.player.pos)<2.4?`carry`:null}onAct(){let e=this.g,t=e.player;if(this.step===`leap`){if(t.airborne||t.stun>0)return;let n=this.rel(t.pos).f,r=this.L.yaw+(n>0?Math.PI:0);this.side0=this.leapSide=n>0?1:-1,t.rig.yaw=t.wantYaw=r,t.leap(r,z(Math.abs(n)+1.7,3.2,6)),e.sound.play(`whoosh`,.45);return}if(this.step===`stray`){this.danger=14,this.hawk.st===`dive`&&this.hawk.scare(),e.grab(this.lone.p),e.note(`mouth`);return}let n=this.near();if(!n||t.airborne||e.sta<.06)return;n.who=this.kids[0];let r=V(n,t.pos),i=Math.atan2(n.x-t.pos.x,n.z-t.pos.z);t.wantYaw=i,t.leap(i,z(r-.3,1,5.2)),e.sound.play(`whoosh`,.45),e.sta=Math.max(0,e.sta-.08),e.after(.46,()=>{this.snatch(n,t),e.food=Math.min(1,e.food+.05),this.shown()})}autoHide=!1;watchSky(e){let t=this.g,n=t.hud,r=t.player,i=this.hawk,a=r.rig.want.crouch>.5||r.rig.want.lie>.5,o=this.T.story?2:3;if(this.danger-=e,t.stalk&&t.coach.lending?this.autoHide=!0:t.stalk||(this.autoHide=!1),n.objective(`stalk`,``,this.passes,o),n.hand(!t.stalk&&(i.st===`pass`||this.danger<2.2)?`stalk`:``),i.st===`circle`&&this.danger<0){if(this.passes>=o){i.off(),this.done();return}this.danger=9,i.pass(this.L.p)}if(i.st===`pass`&&!i.over){if(V(i.p,this.L.p)<15){let e=this.kids.find(e=>e.p.rig.want.crouch<.5);(e||!a)&&(i.dive((e||this.kids[0]).p),t.hud.cue(`warn`))}}else i.st===`pass`&&i.over&&this.danger>4&&(a&&t.stalk&&!this.autoHide&&t.coach.did(`hide`),this.passes++,this.danger=3.6,t.track(this.i),t.sound.play(`chime`,.4,1.1),n.cue(`safe`,!0),this.passes===o&&this.stat.nice++);if(i.st===`dive`){let e=V(r.pos,i.prey.pos);t.goal=i.prey.pos,n.hand(e<2.6?`pounce`:`move`,!0),e<2.6&&V(r.pos,i.p)<5&&(r.airborne||r.howlT>0||e<1.6)&&(i.scare(),this.danger=5,n.cue(`safe`,!0),t.shake=.3)}else V(r.pos,this.L.p)>7&&(t.goal=this.L.p,n.hand(`move`,!0))}get rest(){return this.step===`hide`&&this.g.stalk&&this.hawk.st!==`dive`&&V(this.g.player.pos,this.L.p)<7}keys(){return this.step===`hide`?[`stalk`]:this.kids.some(e=>e.fly>0)?[`howl`]:[]}home(e){e.n=1,e.st=`watch`,e.eye=1,this.lick(e),this.st=0,this.hawk.off()}kid(e,t){let n=this.g,r=n.player,i=e.p,a=i.rig.want;if(a.crouch=a.sit=a.lie=a.feed=0,i.look(null),i.carried||i.stun>0)i.wantSpeed=0;else if(e.t-=t,this.step===`rest`)i.wantSpeed=0,a.lie=1;else switch(e.st){case`follow`:this.follow(e);break;case`watch`:this.step===`hide`&&r.rig.want.crouch>.5&&e.eye>.35&&V(r.pos,i.pos)<11?(i.wantSpeed=0,a.crouch=1,a.lie=.5,e.eye=Math.max(e.eye,.5),e.fly=0):this.watch(e,t,this.step!==`stray`);break;case`try`:if(e.t>0){i.wantSpeed=0,i.look(r.rig.headPos);break}this.step===`vole`?this.catch(e):this.over(e);break;case`ok`:this.step===`leap`?i.go(e.at,3,.3):i.wantSpeed=0,a.sit=+(i.speed<.3),i.look(r.rig.headPos);break;case`stray`:i.go(e.mark,3.4,.6)<1.2&&(i.wantSpeed=0,Math.random()<t*1.2&&i.leap(i.yaw+x(-1,1),.8)),Math.random()<t*.3&&n.sound.at(`pupcry`,i.pos,.5,1.2)}}over(e){let t=this.g,n=e.p,r=this.L,i=this.rel(n.pos),a=this.side0,o=r.yaw+(a>0?0:Math.PI);if(i.f*a>.9&&!n.airborne){e.st=`ok`,e.at=this.seat(e.slot,2.6*a),this.lick(e);return}if(n.airborne)return;let s={x:r.p.x-Math.sin(r.yaw)*a*1.5+Math.cos(r.yaw)*z(i.s,-2,2),z:r.p.z-Math.cos(r.yaw)*a*1.5-Math.sin(r.yaw)*z(i.s,-2,2)};if(n.go(s,5,.25)<.6){let r=!e.mark.x&&e.slot===this.i%this.all;if(e.mark.x=1,n.wantYaw=o,Math.abs(P(n.yaw-o))>.5){n.wantSpeed=.4;return}r?(n.leap(o,.9),e.t=1.9,t.after(.4,()=>{n.stun=.8,n.shoveX=-Math.sin(o)*2.4,n.shoveZ=-Math.cos(o)*2.4,t.sound.at(`thump`,n.pos,.35,1.7),t.sound.at(`pupcry`,n.pos,.6,1.2),n.rig.want.shake=1,t.after(.9,()=>n.rig.want.shake=0)})):(n.leap(o,3.1),t.sound.at(`whoosh`,n.pos,.25,1.6))}}catch(e){let t=this.g,n=e.p,r=this.voles.find(t=>t.who===e&&!t.got);if(!r){if(!(r=this.voles.filter(e=>!e.got&&!e.who).sort((e,t)=>V(e,n.pos)-V(t,n.pos))[0])){this.pop();return}r.who=e}if(!n.airborne&&n.go(r,4.6,.3)<1.9){r.up=1,r.t=2;let i=Math.atan2(r.x-n.pos.x,r.z-n.pos.z),a=r;n.leap(i,z(V(r,n.pos),.8,2)),e.t=.7,t.after(.5,()=>{this.snatch(a,n),e.st=`ok`,this.lick(e),t.food=Math.min(1,t.food+.02)})}}marks(){let e=this.g;if(this.step===`leap`||this.step===`vole`||this.step===`hide`)for(let t of this.kids)t.st===`watch`&&t.n<1&&e.mark(t.p.pos,.85,`@eye`,t.eye>.7?`go`:`dim`);if(this.step===`vole`){let t=this.near();t&&e.mark(t,.5,`@pounce`,`go`)}this.step===`leap`&&(this.count(),this.nl&&this.ne===this.nl&&e.mark(this.L.p,1,`@pounce`,`go`)),this.hawk.st===`pass`&&!this.hawk.over&&e.mark(this.hawk.p,this.hawk.p.y-W(this.hawk.p.x,this.hawk.p.z)+.8,`@eye`,`hot`),this.hawk.st===`dive`&&this.hawk.prey&&e.mark(this.hawk.prey.pos,1.1,`@warn`,`hot`)}finale(){let e=this.g,t=e.player;e.clinch(),this.go(`rest`),e.goal=null,e.hud.objective(``),e.note(`outing`),e.sound.mood(`den`),e.hud.fade(1,.5).then(()=>{e.stage.sky.set(`dusk`);let n=this.L.p,r=this.L.yaw;t.place(n.x,n.z,r),this.lying=!0,t.pose({lie:1}),this.kids.forEach((e,t)=>{e.p.place(n.x+Math.cos(r)*(.62+t*.05)+Math.sin(r)*(.55-t*.5),n.z-Math.sin(r)*(.62+t*.05)+Math.cos(r)*(.55-t*.5),r-.5+t*.5),e.p.pose({lie:1})});for(let t of e.mates)t.here=!1,t.place(n.x-Math.cos(r)*1.6,n.z+Math.sin(r)*1.6,r+.4),t.pose({sit:1});e.hud.fade(0,.9),this.T.story&&e.after(1,()=>e.say(`都學會了。`,3));let i=r+1.2;e.cine(7,n6(()=>t.pos,i,i+.7,2.6,3.9,.75,40,.35),()=>{this.go(`over`),this.lying=!1,e.finish()})})}},hb=class extends db{title=`浮冰`;F=new sb(this.g);z0=0;raft;lost;n=0;need=1;wet=0;moose=[];side=1;from=-1;hop=0;inW=!1;peek=0;lack=0;aimed=0;way=null;spot=null;wayT=0;tgt=null;tx=0;tz=0;constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第八章　浮冰`)}get feat(){return this.n*5+(this.g.carrying?3:0)+Math.floor(this.hop/4)}get escort(){let e=this.g.player.pos;return this.step===`chase`&&!this.onRiver&&os(e.x,e.z)<12}get nosy(){return!1}cozy(){return!1}start(e){let t=this.g,n=this.T,r=rr(n.seed+33);this.dress(n),t.snowAmt=.05,t.wind.set(.4,0,-2),this.need=n.hard?3:2,this.n=Math.min(e,this.need-1);let i=this.n>0;this.from=i?1:-1,this.z0=n.story?-62:-40-r()*60,this.side=1;let a=this.z0,o=_o(a)+this.from*(eo(a)*1.15+7),s=-this.from*Math.PI*.82;t.team(t.crew(1).slice(0,2),o,a+6,s);for(let[e,n]of t.mates.entries())if(e===0){n.here=!1;let e=this.bank(a-40,1,5);n.place(e.x,e.z,-1.6)}if(this.bring(3,o,a+6,s),i){for(let e=0;e<this.n;e++)this.kids[(e+1)%this.all].n=1;for(let e of this.kids)if(e.n<1){let t=this.bank(a-2+e.slot*1.6,-1,4+e.slot*.7);e.p.place(t.x,t.z,1.6)}}if(this.F.open(a-24,n.seed+9,n.hard?1:n.story?0:.4),t.float(this.F),t.stage.spring.flow(1.9),this.go(`shore`),n.story&&!e){let e=t.player;t.cine(5.6,(t,n,r)=>{let i=n*n*(3-2*n),o=_o(a-6);r.pos.set(e.pos.x-3.4+i*1.2,e.pos.y+3.2-i*1.6,e.pos.z+5.2-i*1.4),r.look.set(o-12*(1-i)-8*i,.4,a-26+i*17),r.fov=46+i*5}),t.say(`河醒了。`,3)}}end(){super.end(),this.F.close(),this.g.float(null);for(let e of this.moose)e.c.remove();this.moose=[],this.g.stage.spring.flow(0)}bank(e,t,n){let r=(_o(e+1.5)-_o(e-1.5))/3,i=B(1,r);return{x:_o(e)+t*(eo(e)+n)*i,z:e}}lead(){let e=this.g,t=e.player.pos;return this.onRiver&&!this.over&&this.way?{x:t.x+Math.sin(this.way.yaw)*6,z:t.z+Math.cos(this.way.yaw)*6}:this.step===`chase`?this.lost.p.pos:this.step===`back`?this.shore:this.step===`shore`?this.bank(this.z0-4,this.from,1.5):e.goal}get shore(){let e=this.g.player.pos;return this.bank(e.z-5,this.side,3)}calve(){let e=this.g,t=e.player.pos.z-9,n=this.kids[(this.n+1)%this.all];this.lost=n,this.go(`calve`);let r=this.F.make(t,-this.side*.62,1.8,1);r.own=!0,r.vz=0,this.raft=r;let i=this.F.list;for(let e=i.length-1;e>=0;e--)B(i[e].x-(_o(t)-this.side*eo(t)*.55),i[e].z-t)<5&&i.splice(e,1);i.unshift(r),this.F.update(0),n.st=`hide`,n.p.place(r.x,r.z,1.2),n.p.floe=r,e.sound.play(`icebreak`,.9,.9),e.shake=.5;let a=e.player;a.face(r),e.cine(3.6,(t,i,o)=>{o.pos.set(a.pos.x-1.5,a.pos.y+1.7,a.pos.z+3.4),o.look.set(r.x,r.y+.4,r.z),o.fov=48-Math.min(1,t/1.4)*12,r.vz=-Math.min(1.15,t*.5),t>.9&&e.once(`cry`+this.n,()=>e.sound.at(`pupcry`,n.p.pos,1,1.1))},()=>{r.z=Math.min(r.z,a.pos.z-30),r.u=-this.side*.1,r.vz=-1.9,this.go(`chase`),e.sound.mood(`chase`)})}herd(){let e=this.g,t=e.player.pos.z-26,n=Object.create(e.env,{ground:{value:W}});for(let r=0;r<5;r++){let i=new _s(n,r?`deer`:`stag`,`moose`,r===4?.95:r?1.42:1.5),a=this.bank(t-r*1.2,-1,9+r*5.2);i.ghost=!0,i.place(a.x,a.z,1.5),e.extra.push(i),this.moose.push({c:i,t:r})}e.note(`moose`)}swim(e){let t=this.g,n=t.player;for(let{c:r}of this.moose){let i=r.swim;r.wantYaw=Math.PI/2+.12,r.wantSpeed=i?2.5:4,i&&(r.pos.z-=e*.7);for(let t of this.F.list){let n=t.x-r.pos.x,i=t.z-r.pos.z,a=B(n,i),o=t.r*t.k+.7;a<o&&!t.own&&(t.z+=i/(a||1)*(o-a)*Math.min(1,e*7),t.u=z(t.u+n/(a||1)*(o-a)*Math.min(.06,e*1.2),-.95,.95),t.tx=Y(t.tx,n/o*.12,6,e))}let a=V(r.pos,n.pos);a<1.5&&!n.airborne&&i&&t.once(`mo`+this.moose.length,()=>{t.after(2,()=>t.free(`mo`+this.moose.length)),n.shoveX=(n.pos.x-r.pos.x)/a*4,n.shoveZ=(n.pos.z-r.pos.z)/a*4,t.sound.at(`snort`,r.pos,1,.7),t.shake=.3}),i&&Math.random()<e*5&&t.stage.puffs.splash(r.pos,4,1.5,.8)}}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.F;i.mid=Y(i.mid,r.pos.z-14,1.2,e),i.update(e),this.bugs(),this.swim(e);for(let t of this.kids)if(!t.p.carried){let n=t.p.floe;i.ride(t.p,e),n&&t.st===`hide`&&(t.p.pos.x=n.x,t.p.pos.z=n.z,t.p.floe=n)}if(this.dry+=e,i.ride(r,e),this.tgt&&r.airborne){let e=this.tgt,t=r.flight;r.steer(e.x+e.vx*t+this.tx,e.z+e.vz*t+this.tz)}else this.tgt=null;this.water(e),this.scan(e),t.goal=null;let a=t.mates[0];if(a&&!a.here){let e=this.bank(r.pos.z-7,this.side,3.2);a.go(e,7,1),a.look(r.rig.headPos),a.speed<.5&&a.face(r.pos)}switch(this.step){case`shore`:t.goal=this.bank(this.z0-4,this.from,1.5),n.objective(`follow`,`到河邊`),(os(r.pos.x,r.pos.z)<5.5||this.st>14&&os(r.pos.x,r.pos.z)<14)&&this.calve();break;case`chase`:{let a=this.lost,o=V(a.p.pos,r.pos);t.goal=o>3?a.p.pos:null,n.objective(`carry`),this.ask(this.hop<3||this.dry>4),Math.random()<e*.4&&t.sound.at(`pupcry`,a.p.pos,.8,x(1,1.2));{let t=this.raft,n=r.pos.z-t.z;t.vz=-i.speed(t.u)*z(1-(n-2)*.045,.4,1.4),t.u=r.floe&&o<15?Y(t.u,z((r.pos.x-_o(r.pos.z))/eo(r.pos.z)/.88,-.8,.8),.22,e):Y(t.u,this.from<0?.22:-.15,.14,e)}break}case`back`:if(t.carrying!==this.lost.p){this.go(`chase`);break}t.goal=this.shore,n.objective(`home`),this.ask(this.st<4||this.dry>4),!this.moose.length&&this.st>.6&&this.herd(),os(r.pos.x,r.pos.z)>1.2&&(r.pos.x-_o(r.pos.z))*this.side>0&&!r.airborne&&r.swim!==!0&&this.landed()}i.draw()}water(e){let t=this.g,n=t.player,r=this.lack>1.2&&n.floe?this.F.toward(n.pos,this.aimed,14):null;if(r)r.pull=n.pos;else if(this.lack>1.2&&n.floe){let t=n.floe;t.u=z(t.u+Math.sin(this.aimed)*1.3*e/eo(t.z),-.94,.94)}let i=this.inW;if(this.inW=n.swim,n.swim?(i||(this.stat.hurt++,t.stage.puffs.splash(n.pos,26,4.5,.8),t.buzz(50),this.wet=0,t.warmth=Math.max(.12,t.warmth-.1)),this.wet+=e,n.pos.z-=this.F.speed(0)*.8*e,Math.random()<e*5&&t.stage.puffs.splash(n.pos,3,1.4,.5)):i&&!n.airborne&&(n.rig.want.shake=1,t.after(.8,()=>n.rig.want.shake=0)),!n.floe||n.airborne)return;let a=n.floe;if((this.peek-=e)<0){this.peek=.3;let e=this.step===`chase`?this.lost.p.pos:this.shore,r=t.carrying?5:5.4;this.aimed=Math.atan2(e.x-n.pos.x,e.z-n.pos.z),a.hold=!this.F.aim(n.pos,n.yaw,r,3.2),this.lack=this.F.aim(n.pos,this.aimed,r,.95)?0:this.lack+.3}let o=n.pos.x-a.x,s=n.pos.z-a.z,c=B(o,s),l=a.r*a.k-.28;c>l&&(n.pos.x=a.x+o/c*l,n.pos.z=a.z+s/c*l)}act(){let e=this.g;return this.step===`chase`&&this.can?`carry`:/^(chase|back)$/.test(this.step)&&os(e.player.pos.x,e.player.pos.z)<1.4?`pounce`:null}ready(){return this.over||this.step===`chase`&&this.can}skill(){return this.step===`chase`&&this.can?`carry`:`floe`}get onRiver(){let e=this.g.player.pos;return/^(chase|back)$/.test(this.step)&&os(e.x,e.z)<1.4}get rest(){return this.onRiver&&!this.over&&!(this.step===`chase`&&this.can)&&(this.g.player.airborne||!this.way)}scan(e){let t=this.g,n=t.player;if(n.airborne){this.spot=null,this.over=!1;return}if(!this.onRiver||this.step===`chase`&&this.can){this.spot=null,this.over=!1,this.way=null;return}let r=t.carrying?5:5.4,i=t.input;if(this.spot=this.reach(i.mag>.15?n.wantYaw:n.yaw,r,i.mag>.15?.95:1.3),this.over=!!this.spot,(this.wayT-=e)<0){this.wayT=.25;let e=this.step===`chase`?this.lost.p.pos:this.shore,t=Math.atan2(e.x-n.pos.x,e.z-n.pos.z);this.way=this.F.aim(n.pos,t,r,.95)||this.F.aim(n.pos,t,r,2.2)}!this.over&&this.way&&i.mag<.1&&t.coax>=3&&!t.coach.owes(`move`)&&(n.wantYaw=this.way.yaw)}ask(e){let t=this.g;t.hud.hand(this.step===`chase`&&this.can||this.over&&(e||t.coach.owes(`floe`))?`pounce`:this.onRiver&&!this.over&&this.way&&!t.player.airborne?`move`:``)}over=!1;dry=0;manualHop=!1;onLand(){let{x:e,z:t}=this.g.player.pos;this.manualHop&&(this.F.at(e,t)||os(e,t)>=-.35)&&this.g.coach.did(`floe`),this.manualHop=!1}get can(){let e=this.g.player,t=V(this.lost.p.pos,e.pos);return!e.airborne&&(t<1.7||t<2.5&&e.floe===this.raft)}onAct(){let e=this.g,t=e.player;if(t.airborne)return;if(this.step===`chase`&&this.can){let t=this.lost;t.st=`follow`,t.p.floe=null,e.grab(t.p),e.note(`mouth`),this.raft.own=!1,this.raft.u=z(this.raft.u,-.8,.8),this.go(`back`);return}let n=e.input.mag>.15,r=n?t.wantYaw:e.coach.lending&&this.way?this.way.yaw:t.yaw,i=n?.95:1.3,a=e.carrying?5:5.4,o=this.reach(r,a,i);if(!o){e.hud.cue(`eye`);return}this.manualHop=!e.coach.lending,this.hop++,this.dry=0;let s=o.yaw,c=o.d;if(t.rig.yaw=s,t.wantYaw=s,t.leap(s,c),this.tgt=o.f,o.f){let e=o.f,t=e.r*e.k*.34;this.tx=-Math.sin(s)*t,this.tz=-Math.cos(s)*t}e.sound.play(`whoosh`,.5,x(.95,1.1)),e.stage.puffs.splash(t.pos,6,1.8,.4),e.sta=Math.max(.1,e.sta-.035)}reach(e,t,n){let r=this.g.player,i=this.F;return i.aim(r.pos,e,t,n)||i.aim(r.pos,e,t+.5,1.7)||(r.swim?i.aim(r.pos,e,t+.5,3.2):null)}marks(){this.step===`chase`&&this.can?this.g.mark(this.lost.p.pos,.95,`@carry`,`hot`):this.spot?.f&&this.g.mark(this.spot.f,.35,`@pounce`,`go`)}landed(){let e=this.g,t=this.lost,n=e.player;if(e.drop(),this.n++,this.lick(t),t.n=1,t.eye=1,this.n<this.need?e.track(this.n):e.clinch(),e.sound.mood(`calm`),e.hud.cue(`safe`,!0),this.n<this.need){this.go(`safe`),e.after(2.4,()=>{this.from=this.side,this.z0=n.pos.z-10,this.go(`shore`)});return}this.go(`over`),e.goal=null,e.hud.objective(``);let r={x:n.pos.x,z:n.pos.z},i=e.mates[0];e.after(.9,()=>{e.sound.play(`icebreak`,1,.5),e.shake=.8,e.stage.spring.burst(r.z+40)}),e.cine(this.T.story?7.4:4.6,(t,a,o)=>{let s=z(t/1.2,0,1),c=_o(r.z+6);o.pos.set(r.x+3.4,n.pos.y+2.3+s*1.3,r.z-6.4),o.look.set(r.x+(c-r.x)*s*.6,.4,r.z+4+s*11),o.fov=46+s*8,this.F.flow=1.9+z((t-1.1)*3,0,5.4),e.shake=Math.max(e.shake,t>1&&t<5?.22:0),n.face({x:c,z:r.z+14}),i?.face({x:c,z:r.z+14})},()=>void e.finish()),this.T.story&&e.after(3.6,()=>e.say(`冬天漂遠了`,3.2))}kid(e,t){let n=e.p,r=n.rig.want;if(r.crouch=r.sit=r.lie=0,n.look(null),n.carried){n.wantSpeed=0;return}if(e.st===`hide`){n.wantSpeed=0,r.crouch=Math.sin(this.g.env.t*2)>.2?.8:.2,n.look(this.g.player.rig.headPos),n.face(this.g.player.pos);return}if(this.step===`shore`){this.follow(e),os(n.pos.x,n.pos.z)<2.4&&(n.wantSpeed=0,r.sit=1);return}let i=this.g.player,a=e.n>0?this.side:-1,o=i.pos.z-2+e.slot*1.6,s=this.bank(n.pos.z+z(o-n.pos.z,-5,5),a,4+e.slot*.7);n.go(s,6,.8),n.speed<.4&&(r.sit=1,n.look(i.rig.headPos))}},gb=class extends db{title=`兩家人`;sow;cub;c={x:0,z:0};q;mood=`feed`;mt=3;from={x:0,z:0};sus=0;B=null;swat=0;constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第九章　兩家人`)}get feat(){return(this.g.carrying?4:0)+Math.round(40-V(this.g.player.pos,this.c))/8+(this.B?Math.round((1-this.B.resolve)*10)+10:0)}get escort(){return!this.red&&/^(sneak|back)$/.test(this.step)}get halt(){return this.red}get rest(){return this.red&&this.g.input.mag<=.1}get pace(){return 1.3}get nosy(){return!1}cozy(){return!1}keys(){return[`stalk`]}get red(){return this.mood===`rise`||this.mood===`look`}went=!1;cancel=0;helped=!1;get canStop(){return this.went&&this.g.input.stickCancel===this.cancel}onOrder(e){this.step===`fight`&&e===`drive`&&(this.helped=!0)}onHit(e,t){this.step===`fight`&&e===this.B&&t&&(this.helped=!0)}get wary(){return this.step===`sneak`||this.step===`back`?this.sus:null}lead(){return this.step===`sneak`?this.q.p.pos:this.step===`back`?this.from:this.step===`fight`&&this.B&&!this.B.away?this.B.pos:null}start(e){let t=this.g,n=this.T,r=rr(n.seed+41);this.dress(n),t.snowAmt=0;let i=m[n.region],a=r()*6.28;this.c=lb(t,{x:i.x,z:i.z},a,14,7,r);let o=Math.atan2(this.c.x-i.x,this.c.z-i.z)+Math.PI+(r()-.5);this.from=lb(t,this.c,o,34,4,r);let s=Math.atan2(this.c.x-this.from.x,this.c.z-this.from.z);if(t.team(t.crew(),this.from.x,this.from.z,s),this.bring(3,this.from.x,this.from.z,s),this.sow=new _s(t.env,`bear`,`sow`,1.12),this.sow.ghost=!0,this.sow.place(this.c.x+Math.sin(s)*5,this.c.z+Math.cos(s)*5,s+1.4),this.cub=new _s(t.env,`bear`,`cub`,.4),this.cub.ghost=!0,this.cub.place(this.c.x+1,this.c.z,0),t.extra.push(this.sow,this.cub),this.q=this.kids[this.all-1],this.q.st=`stray`,this.q.p.place(this.c.x-1,this.c.z,1.5),t.note(`sow`),e)this.home(!0);else if(this.go(`sneak`),this.mt=4,n.story){let e=t.stage.forest,n={x:t.player.pos.x,z:t.player.pos.z},r=this.c.x+Math.sin(s)*3,i=this.c.z+Math.cos(s)*3,a=.3,o=1e9;for(let t=0;t<25;t++){let c=(t&1?-1:1)*(t+2>>1)*.1,l=n.x-Math.sin(s+c)*4,u=n.z-Math.cos(s+c)*4,d=r-l,f=i-u,p=B(d,f),m=Math.abs(c);for(let t of e.trees){let e=t.x-l,n=t.z-u,r=(e*d+n*f)/p;r>0&&r<p+1&&Math.abs(e*f-n*d)/p<(t.kind<2?.8+t.h*.16:2.3)&&(m+=5)}m<o&&(o=m,a=c)}t.cine(6,(e,r,i)=>{let o=z(r*1.5,0,1),c=o*o*(3-2*o),l=t.player.pos;i.pos.set(n.x-Math.sin(s+a)*4,l.y+1.5,n.z-Math.cos(s+a)*4),i.look.set(this.c.x+Math.sin(s)*3*c,W(this.c.x,this.c.z)+.8,this.c.z+Math.cos(s)*3*c),i.fov=48-c*30}),t.say(`牠交了新朋友。`,2.6),t.after(3.1,()=>t.say(`熊媽媽好大`,2.8))}}play(e,t,n,r){let i=this.g.env.t*1.1,a=this.c.x+Math.sin(i+n)*1.5,o=this.c.z+Math.cos(i*1.13+n)*1.5;e.go({x:a,z:o},3,.2),Math.random()<r*.8&&!e.airborne&&e.leap(Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),.9)}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.sow,a=i.rig.want;switch(this.bugs(),this.step!==`over`&&(this.step===`fight`?this.cub.go({x:i.pos.x-Math.sin(i.yaw)*2,z:i.pos.z-Math.cos(i.yaw)*2},4,.8):this.play(this.cub,this.q.p,0,e)),(this.step===`sneak`||this.step===`back`)&&this.watchMe(e),this.step){case`sneak`:{let e=V(r.pos,this.q.p.pos);t.goal=this.q.p.pos;let i=this.red;n.objective(i?`still`:`stalk`),n.hand(i?t.input.mag>.1?`stop`:``:this.act()?`pounce`:!t.stalk&&this.st>1?`stalk`:t.stalk&&(this.st<16||e<6)?`soft`:`move`);break}case`back`:{if(t.carrying!==this.q.p){this.q.st=`stray`,this.go(`sneak`);break}let i=V(r.pos,this.from);t.goal=this.from;let a=this.red;n.objective(a?`still`:`home`);let o=t.coach.owes(`stop`);i<6&&o&&this.mood===`feed`&&t.input.mag<=.1&&t.coach.wait(e,`stop`),i<6&&o&&this.mood===`feed`&&t.input.mag>.1&&(this.mt=Math.min(this.mt,.45)),n.hand(a?t.input.mag>.1?`stop`:``:`move`,o),i<6&&!o&&this.home(!1);break}case`fight`:{let o=this.B;if(a.feed=0,!o.away){let n=V(i.pos,o.pos);i.look(o.rig.headPos),this.swat-=e,n>3.4?(i.go(o.pos,6,2.6),a.rear=0):(i.wantSpeed=0,i.face(o.pos),a.rear=this.swat<.7?.9:0,this.swat<0&&(this.swat=2.6,o.nip(i,.035),o.shoveX=Math.sin(i.yaw)*4,o.shoveZ=Math.cos(i.yaw)*4,t.sound.at(`thump`,o.pos,1,.7),t.sound.at(`roar`,i.pos,.8,1.15),t.shake=.4))}let s=this.helped;o.floor=!s&&this.T.story&&(this.st<25||t.coach.owes(`drive`)&&t.coach.owes(`pounce`))?.7:0,t.goal=V(o.pos,r.pos)>9?o.pos:null,n.bear(`bear`,o.resolve,-1),n.objective(`claw`,`一起趕走牠`),n.hand(t.sweet(o)?`pounce`:!s&&this.st>1.5?`drive`:``),o.away&&this.peace()}}}watchMe(e){let t=this.g,n=this.sow,r=n.rig.want,i=t.player,a=V(i.pos,n.pos);if(this.mt-=e,r.feed=+(this.mood===`feed`),r.rear=this.mood===`rush`?0:this.mood===`rise`||this.mood===`look`?.55:0,n.look(this.mood===`look`?i.rig.headPos:null),this.mood!==`rush`){n.wantSpeed=0;let r=i.speed>.7&&!i.airborne,o=this.mood===`look`&&r&&a<40,s=this.mood===`feed`&&i.speed>4.4&&a<22;this.sus=z(this.sus+e*(o?1.5:s?.8:-.35),0,1),this.sus>=1&&(this.went=!1,this.mood=`rush`,this.mt=2.4,t.sound.at(`roar`,n.pos,1),t.shake=.4,t.hud.cue(`warn`))}if(this.mood===`feed`)this.mt<0&&(this.cancel=t.input.stickCancel,this.went=t.input.mag>.1&&i.speed>.1&&!i.airborne&&i.stun<=0,this.mood=`rise`,this.mt=.75,t.sound.at(`snort`,n.pos,.9,.7),n.wantYaw=Math.atan2(i.pos.x-n.pos.x,i.pos.z-n.pos.z));else if(this.mood===`rise`)this.mt<0&&(this.mood=`look`,this.mt=x(1.7,2.6));else if(this.mood===`look`)this.mt<0&&(this.sus<.3&&this.canStop&&t.input.mag<.1&&i.speed<.7&&!i.airborne&&i.stun<=0&&t.coach.did(`stop`),this.went=!1,this.mood=`feed`,this.mt=x(3,4.6));else if(this.mood===`rush`){if(n.go(i.pos,10,2.2),a<3){let e=Math.atan2(i.pos.x-this.c.x,i.pos.z-this.c.z);if(this.stat.hurt++,t.carrying){let e=this.q;t.drop(),e.st=`stray`,this.go(`sneak`)}i.shoveX=Math.sin(e)*14,i.shoveZ=Math.cos(e)*14,i.stun=.8,t.shake=.7,t.sound.at(`thump`,i.pos,.8),t.buzz(50)}(a<3||this.mt<0)&&(this.mood=`calm`,this.mt=2.4,this.sus=0)}else n.go({x:this.c.x+Math.sin(n.yaw)*.1+4,z:this.c.z},3.4,1),this.mt<0&&(this.mood=`feed`,this.mt=3.4)}act(){return this.step===`sneak`&&!this.g.carrying&&V(this.q.p.pos,this.g.player.pos)<2.3?`carry`:null}onAct(){let e=this.g;this.q.st=`follow`,e.grab(this.q.p),e.note(`mouth`),this.go(`back`)}home(e){let t=this.g;e?(this.q.st=`follow`,this.q.n=1,this.q.p.place(this.from.x+1,this.from.z,0)):(t.drop(),this.q.n=1,this.lick(this.q),t.track(1)),this.go(`gap`),t.goal=null,t.after(1.6,()=>this.male())}male(){let e=this.g,t=this.sow,n=Math.atan2(this.c.x-this.from.x,this.c.z-this.from.z),r=e.bear=new g3(e.env,{x:this.cub.pos.x,z:this.cub.pos.z});this.B=r,t.rig.want.feed=0,r.enter(this.c.x+Math.sin(n+.7)*26,this.c.z+Math.cos(n+.7)*26),r.hero=null,r.resolve=this.T.hard?1:.85,r.onRoar=()=>e.sound.at(`roar`,r.pos,1,.85),r.onHit=t=>{t.shoveX=Math.sin(r.yaw)*9,t.shoveZ=Math.cos(r.yaw)*9,t.stun=t===e.player?.9:1.8,t===e.player?e.hit(.18,`dodge`):this.stat.mate++},r.onNip=()=>e.hud.sting(),e.sound.mood(`bear`),this.go(`fight`),this.helped=!1,e.lastOrder=null,e.cine(3.6,(t,i,a)=>{let o=z(t/1.1,0,1),s=e.player.pos;a.pos.set(s.x-Math.sin(n)*3.4+1,s.y+1.7,s.z-Math.cos(n)*3.4),a.look.set(this.c.x+(r.pos.x-this.c.x)*o,W(this.c.x,this.c.z)+1.2,this.c.z+(r.pos.z-this.c.z)*o),a.fov=48-o*16,t>.8&&e.once(`mroar`,()=>{r.rise(1.6),e.sound.at(`roar`,r.pos,1,.8),e.shake=.5})})}peace(){let e=this.g,t=this.sow,n=e.player;e.clinch(),this.go(`over`),e.hud.bear(null),e.sound.mood(`calm`),e.goal=null,t.rig.want.rear=0;let r=Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z),i={x:n.pos.x+Math.sin(r)*5.4,z:n.pos.z+Math.cos(r)*5.4};t.place(i.x,i.z,r+Math.PI),this.cub.place(i.x+Math.cos(r)*1.2,i.z-Math.sin(r)*1.2,r+Math.PI),t.look(n.rig.headPos),n.look(t.rig.headPos),e.cine(6.4,(e,i,a)=>{let o=r+1.35,s={x:(n.pos.x+t.pos.x)/2,z:(n.pos.z+t.pos.z)/2};a.pos.set(s.x+Math.sin(o)*(4.4+e*.35),n.pos.y+.95,s.z+Math.cos(o)*(4.4+e*.35)),a.look.set(s.x,n.pos.y+.8,s.z),a.fov=48,e>2.6&&(t.look(null),t.wantYaw=r,t.wantSpeed=1.7,this.cub.wantYaw=r,this.cub.wantSpeed=2)},()=>{n.look(null),e.finish()}),this.T.story&&e.after(1.2,()=>e.say(`各有各的孩子。`,3))}kid(e,t){let n=e.p,r=n.rig.want;if(r.crouch=r.sit=r.lie=0,n.look(null),n.carried||n.stun>0){n.wantSpeed=0;return}if(e.st===`stray`){this.play(n,this.cub,3,t);return}if(this.step===`fight`){let t={x:this.from.x+e.slot,z:this.from.z};n.go(t,5,.8),r.crouch=n.speed<.3?.8:0;return}let i={x:this.from.x+e.slot*.9-.9,z:this.from.z};n.go(i,4,.5)<1&&(n.wantSpeed=0,r.sit=1,n.face(this.c))}},_b=()=>{},e8=class extends db{title=`第十章　守住新領地`;home=t6(`newDen`);wave=0;out=0;thief=null;q;will=1;round=0;beat=new d6(this.g,.16,.36,e=>this.judge(e));get rt(){return this.beat.rt}get T1(){return this.beat.T1}grow=0;t0=ha[10][0];b0=ha[10][2];chief=null;hits=new Map;bitT=0;constructor(e,t){super(e),this.T=t}get feat(){return this.wave*10+this.out+this.round+(this.g.carrying?4:0)}get escort(){return this.step===`thief`||this.step===`waves`}get pace(){return 9}get nosy(){return!1}cozy(){return!1}skill(){return this.step===`thief`&&this.thief?`snatch`:super.skill()}lead(){return this.step===`waves`?this.near()?.pos||null:this.step===`thief`?this.g.carrying?this.home:this.thief?.pos||this.q.p.pos:null}preyList=[];prey(){let e=this.preyList;if(e.length=0,this.step===`waves`||this.step===`thief`&&!this.g.carrying)for(let t of this.g.rivals)!t.leave&&!t.gone&&e.push(t);return e}near(){let e=this.g.player.pos,t=null,n=1e9;for(let r of this.g.rivals)if(!r.leave&&!r.gone){let i=V(r.pos,e);i<n&&(n=i,t=r)}return t}start(e){let t=this.g,n=this.T,r=this.home;this.dress(n),t.stage.sky.set(`dawn`);let i=Math.atan2(oc.gate[0]-r.x,oc.gate[1]-r.z);t.team(t.crew(2),r.x+Math.sin(i)*5,r.z+Math.cos(i)*5,i),this.bring(3,r.x+Math.sin(i)*1.5,r.z+Math.cos(i)*1.5,i),this.q=this.kids[1]||this.kids[0],t.sound.mood(`tense`),this.wave=e,e>=2?this.call():(this.go(`wait`),e===1?t.after(1,()=>this.steal()):(t.cine(6,(e,n,r)=>{let a=n*n*(3-2*n),o=t.player.pos;r.pos.set(o.x-Math.sin(i-.5)*(3+a),o.y+1+a*.8,o.z-Math.cos(i-.5)*(3+a)),r.look.set(o.x+Math.sin(i)*10,o.y+1,o.z+Math.cos(i)*10),r.fov=44+a*6,e>1.6&&t.once(`far`,()=>{t.sound.play(`howl3`,.5,.8,.4,1200);for(let e of t.pals)e.look(null)})},()=>this.spawn(2,i)),t.say(`外來狼來了`,3)))}spawn(e,t){let n=this.g;for(let r=0;r<e;r++){let i=new uc(n.env,1+r*.03),a=t+(r-(e-1)/2)*.5,o={x:this.home.x+Math.sin(a)*32,z:this.home.z+Math.cos(a)*32};i.place(o.x,o.z,a+Math.PI),i.ghost=!1,this.hits.set(i,0),n.rivals.push(i)}n.note(`rival`),n.sound.mood(`hunt`),this.go(`waves`),this.will=1}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.home;this.bitT-=e;for(let n=t.rivals.length-1;n>=0;n--){let a=t.rivals[n];if(a.leave&&V(a.pos,i)>58){a.remove(),t.rivals.splice(n,1);continue}if(a===this.thief||this.step===`duel`||this.step===`bloom`)continue;let o=a.lungeCd;a.think(e,{center:i,player:r,will:this.will,onBite:()=>{this.bitT>0||(this.bitT=1.2,r.stun=.4,t.hit(.1,`dodge`))}}),o<a.lungeCd&&t.evade(a.pos)}let a=this.prey();for(let[e,n]of t.mates.entries()){let t=this.step===`waves`&&n.stun<=0?a[e]:null;if(n.mind=t||/^(duel|bloom|call)$/.test(this.step)?_b:null,t){let e=Math.atan2(n.pos.x-t.pos.x,n.pos.z-t.pos.z)+.5;n.go({x:t.pos.x+Math.sin(e)*2.6,z:t.pos.z+Math.cos(e)*2.6},9,.6),n.look(t.rig.headPos)}}switch(this.step){case`waves`:{let e=this.near(),i=a.length;t.goal=e?.pos||null,n.objective(`claw`,``,this.out,this.out+i),n.hand(e&&this.out<1?V(e.pos,r.pos)<5&&t.facing(e.pos,1.15)?`pounce`:`move`:``),!i&&this.st>1&&(this.wave++,t.track(this.wave),t.sound.play(`chime`,.5),this.steal());break}case`thief`:this.chase(e);break;case`duel`:this.duel(e);break;case`bloom`:{this.grow+=e;let n=z(this.grow/5.5,0,1);t.stage.spring.season(this.t0+(1-this.t0)*n,1,this.b0+(1-this.b0)*n)}}}struck(e){let t=this.g,n=t.player;t.coach.did(`pounce`),e.stun=.8,e.shoveX=Math.sin(n.yaw)*6,e.shoveZ=Math.cos(n.yaw)*6,t.sound.at(`yelp`,e.pos,.6),t.impact(e.pos,.9,!0),this.onHit(e)}onHit(e){let t=(this.hits.get(e)||0)+1;this.hits.set(e,t),e===this.thief?(this.g.coach.did(`snatch`),this.spill()):t>=2&&!e.leave&&(e.leave=!0,this.out++,this.g.sound.at(`yelp`,e.pos,.8),this.stat.nice+=.3)}onHowl(e){if(this.step===`waves`)for(let t of this.g.rivals)V(t.pos,this.g.player.pos)<16&&e>=1&&(t.stun=.6,t.rig.earBack=1)}steal(){let e=this.g,t=Math.atan2(oc.gate[0]-this.home.x,oc.gate[1]-this.home.z)+1.2,n=this.q,r=new uc(e.env,1.1);this.wave=Math.max(1,this.wave),r.place(this.home.x+Math.sin(t)*9,this.home.z+Math.cos(t)*9,t),e.rivals.push(r),this.hits.set(r,0),this.thief=r,n.p.carried=!0,this.go(`snatch`),e.goal=null,e.sound.at(`pupcry`,r.pos,1),e.sound.mood(`chase`),e.shake=.4,e.cine(2.4,(i,a,o)=>{let s=e.player.pos,c=Math.atan2(r.pos.x-s.x,r.pos.z-s.z);o.pos.set(s.x-Math.sin(c)*3.6,s.y+1.6,s.z-Math.cos(c)*3.6),o.look.set(r.pos.x,r.pos.y+.7,r.pos.z),o.fov=50-Math.min(1,i/.8)*18,this.bear(r,n.p),r.wantYaw=t,r.wantSpeed=i>.9?7:0},()=>{this.go(`thief`),e.player.face(r.pos),e.camYaw=Math.atan2(r.pos.x-e.player.pos.x,r.pos.z-e.player.pos.z)}),this.T.story&&e.say(`把孩子搶回來！`,2)}bear(e,t){let n=e.rig.mouth,r=e.yaw;B(n.x-e.pos.x,n.z-e.pos.z)>3||(t.rig.yaw=r+1.35,t.pos.x=n.x,t.pos.z=n.z,t.rig.airY=Math.max(.02,n.y-.72*t.rig.scale+.16-W(n.x,n.z)),t.rig.want.air=.55,t.rig.speed=0)}chase(e){let t=this.g,n=t.hud,r=t.player,i=this.q,a=this.thief;if(a){let o=V(a.pos,r.pos),s=V(a.pos,this.home),c=z(this.st/16,0,1);this.bear(a,i.p);let l=Math.atan2(a.pos.x-r.pos.x,a.pos.z-r.pos.z),u=Math.atan2(this.home.x-a.pos.x,this.home.z-a.pos.z);a.wantYaw=l+Math.sin(t.env.t*.8)*.5+(s>60?P(u-l)*z((s-60)/30,0,1):0),a.wantSpeed=(o<16?10.2:o<28?7.6:4.5)*(1-c*.32),a.look(null),t.goal=a.pos,n.objective(`aim`),n.hand(o<5&&t.facing(a.pos,1.15)?`pounce`:o>6?`dash`:`move`),Math.random()<e*.5&&t.sound.at(`pupcry`,a.pos,.8,1.1);return}let o=V(r.pos,this.home);t.carrying?(t.goal=this.home,n.objective(`home`),n.hand(``),o<5.5&&(t.drop(),i.st=`watch`,this.lick(i),this.wave=2,t.track(2),this.call())):(t.goal=i.p.pos,n.objective(`carry`,`叼起${i.p.name}`),n.hand(V(i.p.pos,r.pos)<2.4?`pounce`:``))}spill(){let e=this.g,t=this.thief,n=this.q;this.thief=null,t.leave=!0,t.stun=.8,n.p.carried=!1,n.p.place(t.pos.x+Math.sin(t.yaw)*1.2,t.pos.z+Math.cos(t.yaw)*1.2,t.yaw+2),n.p.rig.want.air=0,n.p.rig.airY=0,n.p.rig.want.shake=1,e.after(.8,()=>n.p.rig.want.shake=0),n.st=`hide`,e.impact(t.pos,1,!0),this.stat.nice++,e.sound.at(`pupcry`,n.p.pos,.7,1.2)}act(){return this.step===`thief`&&!this.thief&&!this.g.carrying&&V(this.q.p.pos,this.g.player.pos)<2.4?`carry`:null}onAct(){let e=this.g;this.q.st=`follow`,e.grab(this.q.p)}marks(){let e=this.g,t=e.player.pos;if(this.step===`waves`){let n=this.near(),r=n?V(n.pos,t):99;n&&r<14&&e.mark(n.pos,1.25,r<5.2?`@pounce`:`@aim`,r<5.2?`go`:`weak`)}this.step===`thief`&&(this.thief?V(this.thief.pos,t)<5.6&&e.mark(this.thief.pos,1.35,`@pounce`,`go`):e.carrying||e.mark(this.q.p.pos,.9,`@carry`,`hot`))}call(){let e=this.g,t=this.home,n=e.player,r=Math.atan2(oc.gate[0]-t.x,oc.gate[1]-t.z);this.go(`call`),e.goal=null,e.hud.objective(``),e.sound.mood(``),e.hud.fade(1,.4).then(()=>{for(let t of e.rivals)t.remove();e.rivals=[],e.stalk=!1,n.place(t.x+Math.sin(r)*6,t.z+Math.cos(r)*6,r),e.mates.forEach((e,t)=>e.place(n.pos.x+Math.cos(r)*(t%2?1:-1)*(1.8+(t>>1)*1.7)-Math.sin(r)*.8,n.pos.z-Math.sin(r)*(t%2?1:-1)*(1.8+(t>>1)*1.7)-Math.cos(r)*.8,r)),this.kids.forEach((e,t)=>{e.st=`ok`,e.p.carried=!1,e.p.rig.airY=0,e.p.place(n.pos.x+Math.cos(r)*(t-1)*1.1-Math.sin(r)*1.7,n.pos.z-Math.sin(r)*(t-1)*1.1-Math.cos(r)*1.7,r)});for(let t=0;t<5;t++){let i=[0,-2.6,2.6,-5.2,5.2][t],a=13+Math.abs(i)*.35,o=new uc(e.env,t?.98+t*.02:1.2);o.place(n.pos.x+Math.sin(r)*a+Math.cos(r)*i,n.pos.z+Math.cos(r)*a-Math.sin(r)*i,r+Math.PI),e.rivals.push(o),t||(this.chief=o)}this.will=1,this.round=0,this.beat.rt=-3,this.wave>=3?(this.will=0,e.camYaw=r,e.hud.fade(0,.6),this.bloom()):(this.go(`duel`),e.camYaw=r,e.sound.mood(`tense`),e.hud.fade(0,.6),e.after(1.6,()=>{let t=this.chief;t&&(t.howl(2),e.sound.howl(t,.9))}))})}duel(e){let t=this.g,n=t.hud;for(let e of t.rivals)e.wantSpeed=0,e.face(t.player.pos),e.look(t.player.rig.headPos),e.rig.headLow=.6,e.rig.tailUp=.5;n.bear(`head`,this.will,-1),n.objective(this.rt<-1.2?`ear`:`howl`),this.beat.tick(e)}takeHowl(){return this.step===`duel`&&(this.rt>=0&&this.judge(this.beat.off),!0)}judge(e){let t=this.g,n=this.beat.hit(e,2.6),r=n===2,i=n>0;if(!(n<0)){if(this.round++,this.beat.T1=Math.max(1.1,1.7-this.round*.08),!i)this.stat.miss+=.5;else{this.will=z(this.will-(r?.3:.2),0,1),r&&(this.stat.nice+=.5),t.player.howl(2.2),t.sound.howl(t.player,1),t.buzz(r?30:14);{let e=ha[10],n=1-this.will;t.stage.spring.season(this.t0=e[0]+n*.07,1,this.b0=e[2]+n*.1)}t.pals.forEach((e,n)=>t.after(.15+n*.14,()=>{e.howl(1.8),t.sound.howl(e,.75)})),this.kids.forEach((e,n)=>t.after(.5+n*.16,()=>{e.p.howl(1.4),t.sound.howl(e.p,.4)}));for(let e of t.rivals){e.rig.earBack=1;let t=e.yaw+Math.PI;e.shoveX=Math.sin(t)*4,e.shoveZ=Math.cos(t)*4}this.will<=0&&this.bloom()}}}bloom(){let e=this.g,t=e.player;this.wave<3&&(this.wave=3,e.track(3)),this.go(`bloom`),this.grow=0,e.hud.duel(null),e.hud.bear(null),e.hud.objective(``),e.note(`spring`);for(let t of e.rivals)t.leave=!0;e.after(1.2,()=>{e.sound.mood(`spring`),e.stage.sky.set(`spring`,5)});let n=t.yaw;e.cine(12.5,(r,i,a)=>{let o=i*i*(3-2*i),s=n+Math.PI*.5+o*1.15,c=4.6+o*4.6,l=t.pos.x+Math.sin(s)*c,u=t.pos.z+Math.cos(s)*c;if(a.pos.set(l,Math.max(W(l,u)+.7,t.pos.y+.9+o*1.5),u),a.look.set(t.pos.x+Math.sin(n)*o*9,t.pos.y+.9+o*1.7,t.pos.z+Math.cos(n)*o*9),a.fov=44+o*12,r>5.4)for(let[r,i]of this.kids.entries()){let a=e.env.t*1.3+r*2.1;i.p.go({x:t.pos.x+Math.sin(n)*5+Math.sin(a)*3,z:t.pos.z+Math.cos(n)*5+Math.cos(a)*3},4.4,.2),Math.random()<.02&&i.p.leap(i.p.yaw,1.1)}r>4&&e.once(`sp1`,()=>e.say(`冬天過完了。`,2.8)),r>7.6&&e.once(`sp2`,()=>e.say(`我們還在。`,3))},()=>{this.go(`over`),e.finish()})}kid(e,t){let n=this.g,r=e.p,i=r.rig.want;if(i.crouch=i.sit=i.lie=0,r.look(null),r.carried||r.stun>0||this.step===`bloom`){this.step!==`bloom`&&(r.wantSpeed=0);return}if(e.st===`hide`){r.wantSpeed=0,i.crouch=1;return}if(this.step===`duel`||this.step===`call`){r.wantSpeed=0,r.howlT<=0&&(i.sit=1);return}let a=this.home,o=e.slot*2.1,s={x:a.x+Math.sin(o)*1.2,z:a.z+Math.cos(o)*1.2};r.go(s,4,.5),r.speed<.4&&(i.crouch=+!!n.rivals.some(e=>!e.leave&&V(e.pos,r.pos)<12),i.sit=+!i.crouch)}},t8={pine:t6(`start`),home:t6(`newDen`),east:t6(`kill`),north:t6(`north`),meadow:{x:-92,z:176},ford:{x:-58,z:332}};function n8(e,t,n,r,i=[],a=18){for(let o=0;o<60;o++){let o=t()*6.28,s=n+t()*(r-n),c={x:e.x+Math.sin(o)*s,z:e.z+Math.cos(o)*s};if(!(os(c.x,c.z)<9||B(c.x,c.z)>362||Math.abs(W(c.x,c.z)-W(e.x,e.z))>s*.24+2||i.some(e=>V(e,c)<a)))return c}return{x:e.x+24,z:e.z+12*i.length}}var r8=class extends i6{title=`雪兔追獵`;hares=[];got=0;held=null;heldT=0;idle=0;need=3;since=0;lured=!1;constructor(e,t){super(e),this.T=t}start(e){let t=this.g,n=this.T,r=t8[n.region],i=rr(n.seed+5);this.dress(n),this.got=e,t.team(t.crew(),r.x,r.z,i()*6.28);let a=this.need+2-e;for(let e=0;e<a;e++){let e=n8(r,i,20,58,this.hares.map(e=>e.pos)),n=new f6(t.env,e.x,e.z);n.onFlush=()=>{t.sound.mood(`hunt`),t.note(`hare`)},this.hares.push(n),t.extra.push(n),this.lay(n)}this.go(e>=this.need?`end`:`track`)}lay(e){let t=this.g,n=t.player.pos,r=x(6.28),i={x:e.pos.x+Math.sin(r)*16,z:e.pos.z+Math.cos(r)*16};t.stage.scent.lay(e.trail,[[n.x+(e.pos.x-n.x)*.2,n.z+(e.pos.z-n.z)*.2],[(n.x+e.pos.x)/2+x(-8,8),(n.z+e.pos.z)/2+x(-8,8)],[i.x,i.z],[e.pos.x,e.pos.z]],95,8)}nearest(e=!1){let t=this.g.player.pos,n,r=1/0;for(let i of this.hares)if(!i.gone&&i.state!==`caught`&&(!e||i.state===`run`)){let e=V(i.pos,t);e<r&&(n=i,r=e)}return n}watchers=[];lead(){return this.step===`chase`?this.g.goal:this.nearest()?.pos||null}get guide(){return this.step===`track`&&this.idle>6}get feat(){return this.got}skill(){return this.step===`chase`?`hare`:super.skill()}get escort(){return this.step===`chase`?!this.g.coach.owes(`hare`):this.step===`track`&&V(this.lead()||this.g.player.pos,this.g.player.pos)>20}get pace(){return this.step===`chase`?9:4.6}cozy(){return this.step===`track`&&!this.hares.some(e=>!e.gone&&e.state!==`caught`&&V(e.pos,this.g.player.pos)<22)}preyList=[];prey(){let e=this.preyList;e.length=0;for(let t of this.hares)t.state!==`caught`&&!t.gone&&(t.state===`run`||V(t.pos,this.g.player.pos)<6)&&e.push(t);return e}marks(){let e=this.g;for(let t of this.hares)if(t.state===`run`){let n=V(t.pos,e.player.pos);n<14&&e.mark(t.pos,.75,t.open&&n<6.5?`@pounce`:`@aim`,t.open?`go`:`weak`)}}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.watchers,a=1-r.slow;for(let e=0;e<=t.mates.length;e++){let n=e?t.mates[e-1]:r,a=i[e]||={w:n,stealth:0};a.w=n,a.stealth=e?t.mates[e-1].hidden:r.rig.want.crouch}i.length=t.mates.length+1;let o=z((this.since+=e,(this.since-75)/110),0,1);for(let t of this.hares)t.gone||(t.slack=o,t.think(e,i,a));this.held&&(this.heldT-=e,this.held.hold(r.rig.mouth,r.yaw,W(r.rig.mouth.x,r.rig.mouth.z)),this.heldT<0&&(this.held.gone=!0,this.held.a.visible=!1,this.held=null));let s=this.nearest(!0),c=this.nearest();if(t.coax>=2&&!this.lured&&this.step===`track`&&c&&V(c.pos,r.pos)>30){this.lured=!0;let e=Math.atan2(c.pos.x-r.pos.x,c.pos.z-r.pos.z);c.place(r.pos.x+Math.sin(e)*22,r.pos.z+Math.cos(e)*22,e),c.home={x:c.pos.x,z:c.pos.z},this.lay(c)}switch(this.step){case`track`:{let i=c?V(c.pos,r.pos):99;this.idle+=e,t.goal=this.idle>3.5&&c&&i>14?c.pos:null,n.objective(i<15?`stalk`:`scent`,`找雪兔`,this.got,this.need),n.hand(i<15&&!t.stalk?`stalk`:this.idle>5&&i>22&&!t.scentT?`scent`:``),s&&(this.go(`chase`),this.idle=0);break}case`chase`:{if(t.goal=s?s.pos:null,!s){this.go(this.got>=this.need?`end`:`track`),t.sound.mood(`calm`);break}n.objective(`hare`,``,this.got,this.need);let i=V(s.pos,r.pos);t.coach.key!==`hare`&&!t.inCine&&t.coach.wait(e,`hare`),n.hand(t.stalk?`dash`:i<5.4&&s.open&&t.facing(s.pos,1.15)?`pounce`:i>20&&this.st>3&&this.st<7&&t.lastOrder!==`flank`?`flank`:`move`),(t.lastOrder===`flank`||t.lastOrder===`ambush`)&&this.cut(s);break}case`end`:if(this.st>.6){this.go(`over`),t.sound.mood(`calm`);let e=r.yaw+2.4;t.cine(4.2,n6(()=>r.pos,e,e+.8,3.6,4.6,.8,40),()=>void t.finish())}}}cut(e){for(let[t,n]of this.g.mates.entries())if(!n.tired){let r=e.yaw+(t-(this.g.mates.length-1)/2)*.9;n.go({x:e.pos.x+Math.sin(r)*11,z:e.pos.z+Math.cos(r)*11},11.5,.5),n.state=`攔截`}}struck(e,t,n){let r=this.g;V(e.pos,r.player.pos)<2.1&&(n||e.sta<.3||e.state!==`run`||Math.random()<.34+e.slack*.4)?(r.coach.did(`hare`),r.coach.did(`pounce`),this.got++,this.since=0,this.held=e,this.heldT=3.2,e.state=`caught`,r.food=Math.min(1,r.food+.14),r.impact(e.pos,n?1.15:.8,n),n&&this.stat.nice++,r.sound.play(`chime`,.4,1.2),r.track(this.got),this.go(this.got>=this.need?`end`:`track`),this.idle=0,this.got<this.need&&r.sound.mood(`calm`)):(r.coach.wait(5,`hare`),e.dodge(r.player),this.stat.miss++)}},i8=class extends i6{title=`打破方陣`;ring;solid=0;rushed=!1;side=`left`;warned=!1;told=0;far=0;wolves=[];constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第五章　凍原的老牆`)}get old(){return this.ring.old}pounceHint(){let e=this.g,t=e.player,n=this.ring;if(n.state!==`ring`)return null;let r=n.gapAt(),i=n.gap;return r&&i?.act===`back`&&i.t<.52&&V(i.pos,r)<=1.4+.4*.52+Math.max(3,i.speed)*(.52-Math.max(0,i.t))?!1:!!r&&n.gap?.act!==`warn`&&V(t.pos,r)<5&&e.facing(r,1.15)&&!t.airborne&&t.stun<=0&&e.sta>=.08}landing=null;act(){return this.pounceHint()?`pounce`:null}onAct(){let e=this.g,t=e.player,n=this.ring.gapAt();n&&this.pounceHint()&&(this.landing={...n,bull:this.ring.gap},e.pounced++,e.stalk=!1,e.sta=Math.max(0,e.sta-.13),e.sound.play(`whoosh`,.45,x(.95,1.1)),t.leap(Math.atan2(n.x-t.pos.x,n.z-t.pos.z),V(t.pos,n)))}onLand(){let e=this.g,t=this.ring,n=e.player,r=this.landing;if(this.landing=null,r&&t.state===`ring`){if(t.gap!==r.bull||!t.gapAt()||V(n.pos,r)>1.8)this.stat.miss++,e.coach.wait(6,`gap`);else{e.coach.did(`gap`),e.coach.did(`pounce`),t.integrity=z(t.integrity-.23,0,1),this.stat.nice++,e.impact(r,1.2,!0),n.shoveX=Math.sin(n.yaw+2.7)*7,n.shoveZ=Math.cos(n.yaw+2.7)*7;for(let n of t.walls)n!==t.gap&&(n.stun=.5,n.rig.want.shake=.4,e.after(.5,()=>n.rig.want.shake=0))}}}lead(){return this.step===`near`?this.ring.c:this.step===`ring`?this.g.goal:this.step===`chase`?this.old.pos:null}get escort(){return this.step!==`ring`||!this.g.coach.owes(`gap`)}get shove(){return!0}get feat(){return Math.round((1-this.ring.integrity)*8)+this.solid}skill(){return this.step===`ring`?`gap`:super.skill()}start(e){let t=this.g,n=this.T;this.dress(n);let r={x:j.x,z:j.z};t.team(t.crew(),r.x-18,r.z+18,2.36),this.ring=new h6(t.env,r,n.hard?6:5,n.hard?1.25:n.story?.85:1),t.extra.push(...this.ring.all),t.stage.scent.lay(this.ring.all[0].trail,[[r.x-60,r.z+66],[r.x-30,r.z+24],[r.x-6,r.z+5]],190,20);let i=this.ring;i.onForm=()=>{t.sound.mood(`tundra`),t.sound.at(`snort`,r,1,.75),t.note(`musk`)},i.onCharge=(e,n)=>{t.sound.at(`growl`,e.pos,.8,.6),n===t.player&&(this.side=t.evade(e.pos))},i.onHit=(e,n)=>{let r=n.yaw;e.shoveX=Math.sin(r)*10,e.shoveZ=Math.cos(r)*10,e.stun=e===t.player?1:2,t.sound.at(`thump`,e.pos,1,.8),t.stage.puffs.burst(e.pos,14,2.6,.8,.7),e===t.player?t.hit(.26,`dodge`):(this.stat.mate++,t.sound.at(`yelp`,e.pos,.7))},i.onBay=()=>t.hud.cue(`round`),e&&(this.told=e,i.integrity=[1,.66,.33][e]??1),this.go(`near`),n.story&&!e&&(t.after(.7,()=>i.alarm()),t.cine(5.4,(e,n,i)=>{let a=t.player.pos,o=z((e-.4)/1.5,0,1),s=z((e-3.9)/1.4,0,1),c=o*o*(3-2*o)*(1-s*s*(3-2*s));i.pos.set(a.x-Math.sin(2.6999999999999997)*4.6,a.y+1.5+c*1.1,a.z-Math.cos(2.6999999999999997)*4.6),i.look.set(r.x,W(r.x,r.z)+1+(1-c)*.6,r.z),i.fov=50-c*33.5}),t.say(`沒有樹，只有風。`,3.4))}cozy(){return this.step===`near`&&V(this.ring.c,this.g.player.pos)>44}preyList=[];prey(){let e=this.ring,t=this.preyList;if(t.length=0,e.state===`flee`&&this.old.alive)t.push(this.old);else if(e.state===`ring`)for(let n of e.all)n.alive&&t.push(n);return t}marks(){let e=this.g,t=this.ring,n=t.gapAt();if(t.state===`ring`&&t.focus===e.player&&t.gap?.act===`warn`&&e.mark(t.gap.pos,2.1,`@warn`,`hot`),n){let t=this.pounceHint();e.mark(n,1.7,t?`@pounce`:`@aim`,t?`go`:`weak`)}if(t.state===`flee`&&this.old.alive){let t=V(this.old.pos,e.player.pos)<6;e.mark(this.old.pos,2,t?`@pounce`:this.old.atBay?`@round`:`@aim`,t?`go`:`weak`)}}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.ring,a=V(i.c,r.pos),o=this.wolves;o.length=0,o.push(r);for(let e of t.mates)e.here&&o.push(e);if(this.step===`down`||this.step===`over`){for(let t of i.all)t.alive&&t.think(e,o);return}this.step===`ring`&&t.coach.owes(`gap`)&&(i.integrity=Math.max(.01,i.integrity),i.gap&&i.gap.act!==`warn`&&t.coach.key!==`gap`&&t.coach.wait(e,`gap`)),i.think(e,o,r);let s=i.gapAt(),c=!!s&&i.gap.act!==`warn`;if(i.state===`ring`)for(let[e,n]of t.mates.entries())this.circle(n,e,c?s:null);let l=i.integrity<=.34?2:+(i.integrity<=.67);switch(this.step===`ring`&&l>this.told&&(this.told=l,t.track(l)),this.step){case`near`:t.goal=i.c,n.objective(`musk`,`靠近麝牛`),i.state===`ring`&&this.go(`ring`);break;case`ring`:{let e=i.gap?.act===`warn`&&i.focus===r;e&&!this.warned&&(this.side=t.evade(i.gap.pos)),this.warned=e,t.goal=e?null:c?s:a>13?i.c:null,n.bear(`musk`,i.integrity,-1),c?n.objective(this.pounceHint()?`pounce`:`aim`):i.gap?.act===`warn`&&i.focus===r?n.objective(`dodge`):n.objective(`musk`),n.hand(e?this.side:c?this.pounceHint()?`pounce`:`move`:a>13?`move`:i.press>2&&t.howlCd<0?`howl`:``,c),i.state===`flee`&&(n.bear(null),this.go(`chase`),t.sound.mood(`hunt`),t.note(`ring`),t.impact(r.pos,1,!1),t.shake=.6);break}case`chase`:{let i=this.old,a=V(i.pos,r.pos);t.goal=a>9?i.pos:null,n.objective(i.atBay?`round`:`aim`),t.target=null,n.hand(a<5.4&&t.sweet(i)?`pounce`:a>9?`dash`:``),t.lastOrder!==`drive`&&t.mates.forEach(e=>e.command(`drive`));for(let[e,n]of t.mates.entries())this.press(n,e,i);this.far=a>70?this.far+e:0,this.far>5&&(this.far=0,i.sta=Math.min(i.sta,.15))}}}circle(e,t,n){let r=this.g,i=this.ring;if(e.stun>0)return;if(i.focus===e&&(i.gap?.act===`warn`||i.gap?.act===`charge`)){let n=Math.atan2(e.pos.x-i.gap.pos.x,e.pos.z-i.gap.pos.z)+(t%2?1.1:-1.1);e.go({x:e.pos.x+Math.sin(n)*7,z:e.pos.z+Math.cos(n)*7},11,.2),e.state=`閃開`;return}if(n&&r.lastOrder===`drive`&&!this.rushed){e.go(n,11,.4),e.state=`衝進去`,V(e.pos,n)<2.6&&(this.rushed=!0,i.integrity=z(i.integrity-.12,0,1),r.impact(n,.7,!1),r.sound.at(`bark`,e.pos,.8),e.leap(e.yaw+2.6,2.6),r.after(5,()=>this.rushed=!1));return}if(r.lastOrder===`follow`&&r.mates.length)return;let a=Math.atan2(r.player.pos.x-i.c.x,r.player.pos.z-i.c.z),o=r.mates.length,s=a+Math.PI+(t-(o-1)/2)*1.2,c=Math.atan2(e.pos.x-i.c.x,e.pos.z-i.c.z),l=c+z(P(s-c),-.6,.6),u=9.5+Math.sin(r.env.t*.8+t*2)*1.4;e.go({x:i.c.x+Math.sin(l)*u,z:i.c.z+Math.cos(l)*u},6,.8)<1.6&&e.face(i.c),e.rig.headLow=.6,e.state=`繞圈`}press(e,t,n){if(e.stun>0)return;let r=t%2?1:-1,i=n.atBay?this.g.env.t*.4+t*2.1:n.yaw+Math.PI+r*(.7+t*.2),a=n.atBay?3.6:3;e.go({x:n.pos.x+Math.sin(i)*a,z:n.pos.z+Math.cos(i)*a},11,.5),n.atBay&&e.face(n.pos),e.state=e.tired?`喘息`:`追趕`}onHowl(e){let t=this.g,n=this.ring;if(this.step===`ring`){n.integrity=z(n.integrity-.015-e*.014,0,1),t.shake=.2;for(let e of n.walls)Math.random()<.5&&(e.rig.want.shake=.5);t.after(.6,()=>n.walls.forEach(e=>e.rig.want.shake=0))}}struck(e,t,n){let r=this.g,i=this.ring,a=r.player;i.state===`ring`?(r.coach.wait(6,`gap`),this.stat.miss++,a.stun=.7,a.shoveX=Math.sin(a.yaw+3.1)*9,a.shoveZ=Math.cos(a.yaw+3.1)*9,r.hit(.14,`round`)):t<.8?(a.stun=.8,a.shoveX=Math.sin(e.yaw)*8,a.shoveZ=Math.cos(e.yaw)*8,r.hit(.2,`round`)):(r.coach.did(`pounce`),e.hits++,e.sta=Math.max(0,e.sta-.24),r.impact(e.pos,1.1,t>1.9),t>1.9&&this.stat.nice++,e.atBay?++this.solid>=2&&this.down(e):e.hits>=4&&(e.sta=0))}down(e){let t=this.g;this.go(`down`),e.alive=!1,e.atBay=!1,e.rig.want.brace=0,e.rig.want.side=1,t.target=null,t.goal=null,t.hud.objective(``),t.ts=.45,t.sound.play(`thump`,.9,.6),t.stage.puffs.burst(e.pos,40,3.2,1.7,.9),t.sound.mood(`calm`),D.hunts++,t.food=Math.min(1,t.food+.7),t.warmth=1,t.clinch();let n=t.camYaw+Math.PI;t.cine(3.4,n6(()=>e.pos,n,n+.5,6,8.5,1.6,42),()=>{t.ts=1,t.hud.fade(1,.6).then(()=>{let n=[t.player,...t.mates];t.stage.sky.set(`dusk`);for(let t of this.ring.all)t!==e&&(t.gone=!0,t.a.visible=!1);t.mates.forEach(e=>e.here=!1),n.forEach((t,n)=>{let r=e.yaw+1.4+n*1.05;t.place(e.pos.x+Math.sin(r)*2.3,e.pos.z+Math.cos(r)*2.3,r+Math.PI),t.pose({feed:n===2?0:.9,sit:+(n===2)})}),t.hud.fade(0,1.2),this.T.story&&t.say(`老牆，倒了。`,3.5);let r=e.yaw-.9;t.cine(6,n6(()=>e.pos,r,r+.6,6,7.6,1.5,38,.7),()=>{n.forEach(e=>e.pose({})),t.mates.forEach(e=>e.here=!0),this.go(`over`),t.finish()})})})}},a8=class extends i6{title=`雪崩谷`;ava;noise=0;lost;dug=0;zones=[];slabs=[];caught=0;gap=40;lastJump=0;fell=0;gone=!1;bar=!1;lv=0;helped=!1;constructor(e,t){super(e),this.T=t,t.story&&(this.title=`第六章　雪崩谷`)}start(e){let t=this.g,n=this.T,r=rr(n.seed+9);this.dress(n),t.snowAmt=.2;let i=t.crew(2),a=i[i.length-1],o=e===1,s=e===2||!e&&this.stat.t>0;this.ava=new nb(t.stage);let c=K(o||s?52:M-4);t.team(i.filter(e=>e!==a),c.x,c.z,o?c.yaw:c.yaw+Math.PI),this.lost=t.join(a);let l=K(44,1.5);for(let e of[118,176,236,292,344]){let t=e+r()*22-11,n=(r()-.5)*5;this.ava.addLog(t,n,11+r()*5)}for(let e=92;e<M-60;e+=30+r()*22)this.slabs.push({s:e,side:r()<.5?-1:1,done:!1});for(let e=M-95;e>90;e-=62+r()*26)this.zones.push([e-20,e]);if(o)this.lost.place(c.x+1.5,c.z+1,c.yaw),this.go(`ready`),this.noise=0,t.after(1.2,()=>this.crack());else{this.lost.here=!1,this.lost.place(l.x,l.z,1),this.lost.rig.want.lie=1,this.lost.a.fur.u.uSnow.value=.85;let e=[];for(let t=M;t>44;t-=24){let n=K(t,Math.sin(t*.05)*3);e.push([n.x,n.z])}if(e.push([l.x,l.z]),t.stage.scent.lay(this.lost.trail,e,280,40),this.ava.cracks(56,M-6),s){this.go(`dig`);return}this.go(`climb`),n.story&&t.say(`${this.lost.p.name}昨晚沒回來。`,3.6),t.after(n.story?4:1.2,()=>t.hud.cue(`hush`))}}end(){this.ava?.remove()}get pace(){return this.step===`climb`?2.2:this.step===`run`?9:4.6}sides=new Map;skill(){return this.step===`run`&&this.ava.logs.some(e=>!e.jumped&&Math.abs(e.s-this.at().s)<6)?`hop`:super.skill()}ready(){return this.step===`run`?this.skill()===`hop`:super.ready()}lead(){return this.step===`dig`?this.lost.pos:this.g.goal}at(){return ue(this.g.player.pos.x,this.g.player.pos.z)}act(){return this.step===`dig`&&V(this.g.player.pos,this.lost.pos)<2.6?`dig`:null}onAct(){this.dug+=.22;let e=this.g,t=this.lost.pos;e.player.face(t),e.player.rig.want.feed=1,e.player.rig.want.shake=.5,e.after(.35,()=>{e.player.rig.want.shake=0,e.player.rig.want.feed=0}),e.stage.puffs.burst(t,9,2.4,.6,.75),e.sound.at(`deep`+(Math.random()<.5?1:2),t,.8),e.buzz(12)}marks(){let e=this.g;if(this.step===`dig`)e.mark(this.lost.pos,.9,`@dig`,`go`);else if(this.step===`run`){let t=this.at().s;for(let n of this.ava.logs)if(n.s>t&&n.s-t<15){e.mark(n,1.2,`@pounce`,`go`);break}}}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.at();switch(this.ava.update(e),this.step){case`climb`:{let a=this.zones.some(([e,t])=>i.s>e&&i.s<t),o=r.speed;this.noise=z(this.noise+e*(o>7.4?.2:o>4.6?.075:o>2.3?.012:-.07)*(a?2.1:1)*(this.T.hard?1.3:1)-(o<4.6?e*.018:0),0,1),this.bar=this.noise>(this.bar?.015:.07),n.bear(this.bar?`gorge`:null,this.noise,-1),this.ava.strain(this.noise,e);let s=K(i.s-24);t.goal=i.s>60?s:this.lost.pos;{let e=a||this.noise>.55;n.objective(e?`hush`:`follow`,e?``:`找${this.lost.p.name}`),n.hand(e||this.st<6||t.coach.owes(`soft`)?`soft`:``)}a&&Math.random()<e*5&&this.dust(i.s-x(2,16)),this.noise>.5&&t.once(`n5`,()=>{t.sound.play(`icecrack`,.4,.5),t.hud.cue(`hush`),t.after(12,()=>t.free(`n5`))}),this.noise>.14&&Math.random()<e*(1.5+this.noise*this.noise*16)&&this.ava.crumb(i.s-x(4,20),Math.random()<.5?-1:1,.13+this.noise*.13);{let e=this.noise>.74?3:this.noise>.48?2:+(this.noise>.22);e>this.lv&&(t.sound.at(`icecrack`,K(i.s-9,(Math.random()<.5?-1:1)*9),.45+e*.15,1-e*.14,40),t.shake=Math.max(t.shake,e*.12),t.buzz(8+e*8)),this.lv=e}if(this.noise>=1){this.noise=.45,this.fell++;let e=i.s-9,n=i.d>0?1:-1,a=this.ava.slab(e,n,2.2);for(let r=0;r<16;r++)t.after(r*.06,()=>this.ava.crumb(e+x(-5,5),n,.3));for(let t=0;t<5;t++)this.dust(e+x(-4,4),n);t.sound.play(`icebreak`,.7,.6),t.hud.cue(`hush`),t.shake=.8,t.buzz([30,40,60]),t.after(.95,()=>{V(a,r.pos)<3.6&&(r.stun=.8,t.hit(.18,`hush`)),this.ava.settle(a.x,a.z,a.r)})}V(r.pos,this.lost.pos)<9&&!t.coach.owes(`soft`)&&(this.go(`dig`),t.track(2),n.bear(null));break}case`dig`:t.goal=this.lost.pos,n.objective(`dig`,``,Math.min(5,Math.round(this.dug/.22)),5),this.lost.a.fur.u.uSnow.value=.85*(1-this.dug),n.hand(V(r.pos,this.lost.pos)<2.6?`pounce`:`move`,!0),this.dug>=1&&(t.coach.did(`dig`),this.free());break;case`ready`:n.objective(``);break;case`run`:{t.coach.owes(`dash`)?this.ava.s=Math.min(this.ava.s,i.s-16):t.coach.owes(`hop`)&&this.ava.logs.some(e=>!e.jumped&&Math.abs(e.s-i.s)<3)&&(this.ava.s=Math.min(this.ava.s,i.s-9)),this.gap=i.s-this.ava.s;let a=this.T.hard?.7:0;this.ava.speed=Y(this.ava.speed,z(8.6+a+(this.gap-20)*.24,6.2,14.5),2.2,e),n.bear(`gorge`,z(1-(this.gap-3)/38,0,1),-1),t.goal=K(Math.min(M-20,i.s+26),i.s>M-62?-12:0),n.objective(i.s>M-90?`shelter`:`dash`);{let e=!r.airborne&&this.ava.logs.some(e=>!e.jumped&&e.s>i.s&&e.s-i.s<5.5);n.hand(e?`pounce`:this.st<5||this.gap<14||t.coach.owes(`dash`)?`dash`:``)}let o=z(1-(this.gap-4)/24,0,1);t.shake=Math.max(t.shake,.22+o*.42),Math.random()<e*(3+o*26)&&this.spray(o),t.adrenaline=1;for(let e of this.slabs)if(!e.done&&e.s-i.s<30&&e.s>i.s+6){e.done=!0;for(let t=0;t<5;t++)this.dust(e.s+x(-2,2),e.side);t.sound.at(`icecrack`,K(e.s),1,.5,40),t.after(.55,()=>{let n=this.ava.slab(e.s,e.side);t.after(.85,()=>{this.ava.settle(n.x,n.z,n.r),t.sound.at(`icebreak`,n,1,.7,30),V(n,r.pos)<3.2&&(r.stun=.5,t.hit(.14,`dodge`))})})}for(let e of this.ava.logs)for(let n=-1;n<t.mates.length;n++){let i=n<0?r:t.mates[n],a=i.pos.x-e.x,o=i.pos.z-e.z,s=a*Math.sin(e.yaw)+o*Math.cos(e.yaw),c=a*Math.cos(e.yaw)-o*Math.sin(e.yaw);if(Math.abs(s)>e.half)continue;if(i!==r){Math.abs(c)<3&&!i.airborne&&i.speed>5&&i.leap(i.yaw,5.2);continue}let l=c>0?1:-1,u=this.sides.get(e)||l;if(this.sides.set(e,l),u!==l&&i.airborne&&!e.jumped&&(e.jumped=!0,this.helped||t.coach.did(`hop`),this.helped=!1,t.sta=Math.min(1,t.sta+.24),this.stat.nice+=.34,t.kick(5),t.sound.play(`whoosh`,.5,1.3)),Math.abs(c)<.55&&!i.airborne){let n=c>0?1:-1;i.pos.x+=Math.cos(e.yaw)*n*(.6-Math.abs(c)),i.pos.z-=Math.sin(e.yaw)*n*(.6-Math.abs(c)),i.speed>5&&t.env.t-this.lastJump>1&&(this.lastJump=t.env.t,i.rig.speed=2,i.stun=.3,t.shake=.6,t.buzz(30),t.coach.owes(`hop`)?t.sta=Math.max(t.sta,.3):t.after(.42,()=>{this.step===`run`&&!i.airborne&&(this.helped=!0,t.hud.press(`pounce`),i.leap(K(this.at().s).yaw,3.6))}),t.sound.play(`thump`,.6),t.hud.cue(`pounce`))}}for(let[e,n]of t.mates.entries()){let r=K(Math.min(M-8,i.s+5-e*1.5+Math.sin(t.env.t*.7+e)*2),(e-(t.mates.length-1)/2)*2.6);n.go(r,12.5,.3),n.state=`快跑`}this.gap<1.5&&(this.caught++,this.ava.s=i.s-16,this.ava.speed=6,r.shoveX=Math.sin(K(i.s).yaw)*9,r.shoveZ=Math.cos(K(i.s).yaw)*9,t.hit(.34,`dash`),t.stage.puffs.burst(r.pos,26,5,1.8,.9)),(i.s>M-18||i.s>M-40&&i.d<-9)&&this.safe()}}}dust(e,t=Math.random()<.5?-1:1){let n=K(e,t*x(9,13));for(let e=0;e<3;e++)this.g.stage.puffs.emit(n.x,W(n.x,n.z)+x(4,9),n.z,x(-.5,.5),-1,x(-.5,.5),x(1.2,2),.2,x(.7,1.2),.5,5)}spray(e){let t=this.g,n=t.stage.cam.position,r=K(this.at().s).yaw,i=(Math.random()<.5?-1:1)*x(2.4,6.5);t.stage.puffs.emit(n.x+Math.cos(r)*i-Math.sin(r)*2,n.y-x(.2,1.3),n.z-Math.sin(r)*i-Math.cos(r)*2,Math.sin(r)*x(13,20),x(.4,2.4),Math.cos(r)*x(13,20),x(.7,1.3),.5,x(1.2,2.6),.22+e*.42,2)}free(){let e=this.g,t=this.lost;this.go(`meet`),t.rig.want.lie=0,t.rig.want.shake=1,e.sound.at(`bark`,t.pos,.5,1.1),e.after(1,()=>{t.rig.want.shake=0,t.a.fur.u.uSnow.value=0}),t.face(e.player.pos),e.player.face(t.pos);let n=Math.atan2(t.pos.x-e.player.pos.x,t.pos.z-e.player.pos.z)+1.5;e.after(.8,()=>e.hud.pop(t.p.name)),e.track(1),e.cine(4.4,n6(r6(t,e.player),n,n+.5,3.6,3,.75,40),()=>{t.here=!0,this.crack()})}crack(){let e=this.g;this.go(`ready`),e.sound.mood(`gorge`),e.sound.play(`icebreak`,1,.5),e.shake=1,e.note(`r-gorge`),this.ava.start(2),this.ava.speed=8.6;let t=K(16),n=t.yaw,r=(t,n)=>{let r=K(t,n);return Math.min(9,...e.stage.forest.rocks.map(e=>B(e.x-r.x,e.z-r.z)-e.r))},i=58,a=0,o=-1;for(let e=52;e<=64;e+=2)for(let t of[-3,0,3]){let n=Math.min(r(e,t),r(e+4,t+1.5),r(e+7,t+2.4));n>o+.2&&(o=n,i=e,a=t)}let s=K(i,a);e.player.place(s.x,s.z,s.yaw),e.mates.forEach((e,t)=>{let n=K(i+1.6-t*1.5,a+(t-1)*2.3+(t===1?-1.4:0));e.place(n.x,n.z,n.yaw)}),e.after(2,()=>e.hud.pop(`跑！`)),e.cine(3.6,(r,i,a)=>{let o=i*i*(3-2*i);a.pos.set(s.x+Math.sin(s.yaw)*(4+o*3)+Math.cos(s.yaw)*2.4,s.y+1.1+o*.5,s.z+Math.cos(s.yaw)*(4+o*3)-Math.sin(s.yaw)*2.4),a.look.set(t.x+Math.sin(n)*10*o,t.y+5-o*2,t.z+Math.cos(n)*10*o),a.fov=40+o*6,e.shake=.4+o*.5},()=>{this.ava.s=34,this.ava.speed=8,this.go(`run`),e.camYaw=e.player.yaw,e.shake=.6})}safe(){let e=this.g;if(this.gone)return;this.gone=!0,e.clinch(),this.go(`safe`),e.adrenaline=0,e.goal=null,e.hud.bear(null),e.hud.objective(``),e.note(`ava`);let t=K(M-25,-16.6),n=t.yaw;this.ava.s=M-62,this.ava.speed=21,e.player.place(t.x+Math.sin(n)*4.4,t.z+Math.cos(n)*4.4,n+2.5),e.player.rig.want.crouch=1,e.mates.forEach((e,r)=>{e.here=!1,e.place(t.x+Math.sin(n)*(5.4+r*.5)+Math.cos(n)*(r-1)*1.15,t.z+Math.cos(n)*(5.4+r*.5)-Math.sin(n)*(r-1)*1.15,n+2.3+r*.3),e.rig.want.crouch=1}),e.sound.play(`icebreak`,1,.4);let r=(e,t)=>K(M-e,t),i=r(9,-11.5),a=r(13,-13.5),o=r(48,-5),s=W(i.x,i.z),c=W(t.x+Math.sin(n)*5,t.z+Math.cos(n)*5);e.cine(6.6,(r,l,u)=>{let d=l*l*(3-2*l),f=z((r-1.5)/.8,0,1)*z((4.6-r)/1.5,0,1),p=z((r-2)/1.6,0,1);u.pos.set(i.x+(a.x-i.x)*d,s+1.9-d*.4,i.z+(a.z-i.z)*d),u.look.set(o.x+(t.x+Math.sin(n)*5-o.x)*p,o.y+3.5+(c+.5-o.y-3.5)*p,o.z+(t.z+Math.cos(n)*5-o.z)*p),u.fov=52-d*12,e.shake=r<3.4?.8:0,e.white=f*f*.55,f>.1&&Math.random()<.8&&this.spray(1)},()=>{e.white=0,this.go(`calm`),[e.player,...e.mates].forEach((t,n)=>{t.rig.want.crouch=0,e.after(n*.2,()=>{t.rig.want.shake=1,e.after(1.1,()=>t.rig.want.shake=0)})}),e.mates.forEach(e=>e.here=!0),e.sound.mood(`calm`),this.T.story&&e.say(`全都出來了。`,3.4);let t=e.player,n=t.yaw+2.5;e.cine(4.6,n6(()=>t.pos,n,n+.7,4.4,5.6,1,40),()=>{this.go(`over`),e.finish()})})}},o8=class extends i6{title=`領地巡守`;posts=[];n=0;read=0;mark=0;manualMark=!1;will=1;round=0;beat=new d6(this.g,.14,.32,e=>this.judge(e));get rt(){return this.beat.rt}get T1(){return this.beat.T1}lone=null;trust=0;loneAt=-1;rp=[];cool=0;constructor(e,t){super(e),this.T=t}start(e){let t=this.g,n=this.T,r=m[n.region],i=t8[n.region]||r,a=rr(n.seed+3);this.dress(n);let o=a()*6.28,s=a()<.5?1:-1;for(let e=0;e<4;e++){let n=null,r=1e9;for(let a of t.stage.forest.trees){if(a.kind>1||a.h<8.5)continue;let t=V(a,i);if(t>78||t<24||os(a.x,a.z)<7||B(a.x,a.z)>376)continue;let c=o+s*e*1.45,l={x:i.x+Math.sin(c)*50,z:i.z+Math.cos(c)*50},u=V(a,l)+Math.abs(W(a.x,a.z)-W(i.x,i.z))*1.6+(this.posts.some(e=>V(e,a)<30)?200:0);u<r&&(r=u,n={x:a.x,z:a.z})}this.posts.push(n||n8(i,a,30,50,this.posts,30))}this.n=Math.min(e,3);let c=e>=4,l=c?this.posts[3]:this.n?this.posts[this.n-1]:i;t.team(t.crew(),l.x+2.4,l.z+2.4,Math.atan2(this.posts[this.n].x-l.x,this.posts[this.n].z-l.z)),this.trails(),fl()&&(n.seed%3!=0||D.pack.length<6)&&(this.loneAt=1),c?(this.go(`wait`),t.after(.9,()=>this.spawnRivals())):this.go(`walk`)}trails(){let e=this.g.stage.scent;for(let t=Math.max(1,this.n);t<4;t++){let n=this.posts[t-1],r=this.posts[t];e.lay(e.add(`rival`),[[n.x,n.z],[(n.x+r.x)/2+x(-9,9),(n.z+r.z)/2+x(-9,9)],[r.x,r.z]],200-t*40,160-t*40)}}cozy(){return this.step===`walk`}get pace(){return this.step===`lone`?1.3:4.6}near(){return V(this.g.player.pos,this.posts[this.n])<2.9}lead(){return this.step===`walk`?this.posts[this.n]:this.step===`lone`?this.lone?.pos||null:this.step===`fight`?this.g.goal:null}get rest(){return this.mark>0||this.step===`lone`&&this.g.stalk&&!!this.lone&&V(this.lone.pos,this.g.player.pos)<13}get feat(){return this.n*2+ +(this.read>=1)+this.round}act(){return this.step===`walk`&&(this.mark>0||this.read>=1&&this.near())?`claw`:null}onAct(){let e=this.g,t=this.posts[this.n],n=e.player;if(!(this.mark>0)){this.manualMark=!e.coach.lending,this.mark=1.5,n.face(t),n.rig.want.rear=.8,e.sound.at(`growl`,t,.3,1.5);for(let n=0;n<4;n++)e.after(.35+n*.25,()=>{e.sound.at(`ice1`,t,.5,.7),e.buzz(10);for(let n=0;n<3;n++)e.stage.puffs.emit(t.x+x(-.4,.4),W(t.x,t.z)+x(2.4,4.2),t.z+x(-.4,.4),x(-.4,.4),-.4,x(-.4,.4),1.3,.15,.55,.6,5)})}}marks(){let e=this.g,t=this.posts[this.n];this.step===`walk`&&V(t,e.player.pos)<22?e.mark(t,2,this.read>=1?`@claw`:`@scent`,`go`):this.step===`lone`&&this.lone&&this.trust>.4&&e.mark(this.lone.pos,1.35,`@heart`,`weak`)}preyList=[];prey(){let e=this.preyList;if(e.length=0,this.step===`fight`)for(let t of this.g.rivals)t.leave||e.push(t);return e}tick(e){let t=this.g,n=t.hud,r=t.player,i=this.posts[this.n];switch(this.cool-=e,this.step){case`walk`:{let a=V(r.pos,i);if(t.goal=a>6?i:null,this.mark>0){if(n.hand(``),this.mark-=e,r.wantSpeed=0,n.objective(`claw`,``,this.n,4),this.mark<=0){if(r.rig.want.rear=0,!this.near())break;this.manualMark&&t.coach.did(`claw`),t.sound.play(`chime`,.45),t.stage.scent.lay(t.stage.scent.add(`mate`),[[i.x-2,i.z-2],[i.x,i.z+1.5],[i.x+2,i.z-1],[i.x+1,i.z-3]],3,1),this.next()}break}this.read<1&&a<2.9&&t.scentT>0&&(this.read+=e/1.1,this.read>=1&&t.buzz(14)),n.objective(a>2.9?`patrol`:this.read<1?`scent`:`claw`,a>2.9?`巡守`:``,this.n,4),n.hand(a<2.9?this.read<1?`scent`:`pounce`:`move`,a>=2.9&&a<6);break}case`lone`:this.meet(e);break;case`duel`:this.duel(e);break;case`fight`:{n.bear(`head`,this.will,-1),n.objective(`pounce`);let e,i=1/0;for(let n of t.rivals)if(!n.leave&&!n.gone){let t=V(r.pos,n.pos);t<i&&(i=t,e=n)}t.goal=e?.pos||null,n.hand(e?i<5.4&&t.facing(e.pos,1.15)?`pounce`:`move`:``,!0),this.will<=0&&this.won();break}case`won`:if(n.objective(``),this.st>2.4){this.go(`over`);let e=r.yaw+2.4;r.howl(3.4),t.sound.howl(r,.9),t.pals.forEach((e,n)=>t.after(.8+n*.5,()=>{e.howl(2.4),t.sound.howl(e,.6)})),t.cine(5,n6(()=>r.pos,e,e+.8,4,6,1,42),()=>void t.finish())}}for(let n of t.rivals)n.gone||(this.step===`fight`||n.leave)&&n.think(e,{center:n.leave?r.pos:i,player:r,will:this.will,onBite:()=>{r.stun=.5,t.hit(.13,`dodge`)}})}next(){let e=this.g;this.read=0,this.n++,this.n===2&&this.loneAt===1?(this.loneAt=-1,this.spawnLone(),e.track(this.n)):this.n>=4?(this.n=3,e.track(4),this.spawnRivals()):e.track(this.n)}spawnLone(){let e=this.g,t=e.player,n=D.pack.filter(e=>e.from===`lone`).length;x(6.28);let r=n8(t.pos,Math.random,17,22),i=fc({id:`l`+n,name:`孤狼`,coat:[`ash`,`mist`,`white`][n%3],stage:2,grow:60,gift:null,from:`lone`,trips:0}),a=e.stranger(i);a.place(r.x,r.z,0),a.face(t.pos),this.lone=a,e.stage.scent.remove(a.trail),a.scent(`lone`),e.note(`lone`),this.go(`lone`),e.mates.forEach(e=>e.command(`follow`))}meet(e){let t=this.g,n=t.hud,r=t.player,i=this.lone,a=V(r.pos,i.pos),o=r.rig.want.crouch>.5||r.rig.want.lie>.5,s=r.speed,c=0;a<15&&s<2.6&&(c=a<4?s<.4?.05:-.2:o&&s<.4?.16:s<.4?.09:.035),s>4.4&&a<22&&(c=-.32),t.player.howlT>0&&a<20&&(c=-.4);let l=o&&t.stalk&&s<.4&&t.input.mag<.1&&a<13;if(this.trust=z(this.trust+c*e,0,l||!t.coach.owes(`stalk`)?1:.95),i.look(r.rig.headPos),i.rig.earBack=c<0?1:.3,i.rig.tailUp=c<0?0:this.trust*.5,c<-.1){let e=Math.atan2(i.pos.x-r.pos.x,i.pos.z-r.pos.z);i.go({x:i.pos.x+Math.sin(e)*6,z:i.pos.z+Math.cos(e)*6},5.5,.3)}else this.trust>.45&&a>4.2?i.go(r.pos,.9+this.trust,3.6):(i.wantSpeed=0,i.face(r.pos));if(t.goal=a>4?i.pos:null,n.bear(`heart`,this.trust,-1),n.objective(c<0?`hush`:`heart`),n.hand(a>=13?`soft`:t.stalk?t.input.mag>.1?`stop`:``:`stalk`),this.trust>=1){n.bear(null),this.go(`join`),t.stalk=!1;let e=Math.atan2(i.pos.x-r.pos.x,i.pos.z-r.pos.z)+1.5;i.go(r.pos,1.2,1.2);let a=gc();i.p=fc(tl(a.id)),i.here=!0,t.sound.play(`chime`,.6),t.after(1.4,()=>t.hud.pop(a.name)),t.cine(5.4,n6(r6(i,r),e,e+.5,3.4,3,.75,40),()=>{this.go(`walk`),t.track(this.n)})}else if(this.st>75||a>60){n.bear(null),i.here=!1,this.go(`walk`);let e={x:i.pos.x*2-r.pos.x,z:i.pos.z*2-r.pos.z};i.go(e,7,.2),t.after(8,()=>{i.gone=!0})}}spawnRivals(){let e=this.g,t=e.player.pos,n=0,r=1e9,i=Math.atan2(this.posts[3].x-t.x,this.posts[3].z-t.z);for(let a=0;a<28;a++){let o=i+(a%2?1:-1)*a*.112,s=t.x+Math.sin(o)*13,c=t.z+Math.cos(o)*13,l=e.stage.forest.between(t.x,t.z,s,c)+Math.abs(W(s,c)-t.y)*.3+a*.02+(os(s,c)<5?5:0);l<r&&(r=l,n=o)}for(let r=0;r<3;r++){let i=new uc(e.env,1+r*.03),a=[0,-2.4,2.4][r],o={x:t.x+Math.sin(n)*(12.5+Math.abs(a)*.4)+Math.cos(n)*a,z:t.z+Math.cos(n)*(12.5+Math.abs(a)*.4)-Math.sin(n)*a};i.place(o.x,o.z,n+Math.PI),this.rp.push(o),e.rivals.push(i)}e.sound.mood(`tense`),e.note(`rival`),this.go(`duel`),this.round=0,this.beat.rt=-3.2;let a=e.rivals[0];e.camYaw=Math.atan2(a.pos.x-e.player.pos.x,a.pos.z-e.player.pos.z),e.after(2,()=>{a.howl(2),e.sound.howl(a,.9)})}duel(e){let t=this.g,n=t.hud,r=t.player,i=t.rivals[0];t.goal=null,n.bear(`head`,this.will,-1),n.objective(this.rt<-1.2?`ear`:`howl`);for(let[e,n]of t.rivals.entries())n.leave||(n.wantSpeed=0,n.face(r.pos),n.look(r.rig.headPos),n.rig.headLow=.3,n.rig.tailUp=this.will);t.stage.look2=i.pos,this.beat.tick(e),this.step===`duel`&&(this.will<=0?this.won():this.round>=7&&this.rt<0&&(n.duel(null),this.go(`fight`),t.mates.forEach(e=>e.command(`drive`))))}takeHowl(){return this.step===`duel`&&(this.rt>=0&&this.judge(this.beat.off),!0)}judge(e){let t=this.g,n=this.beat.hit(e,2.9),r=n===2,i=n>0;if(!(n<0)){if(this.round++,this.beat.T1=Math.max(1.05,1.7-this.round*.1),i){t.player.howl(2.2),t.sound.howl(t.player,1);let e=t.pals.length;this.will=z(this.will-(r?.25:.13)-e*.012,0,1),r&&(this.stat.nice+=.5),t.buzz(r?30:14),t.pals.forEach((e,n)=>t.after((r?.15:.35)+n*(r?.12:.4),()=>{e.howl(1.8),t.sound.howl(e,.75)})),t.rivals.forEach(e=>{e.rig.earBack=1,r&&(e.shoveX=Math.sin(e.yaw+Math.PI)*3,e.shoveZ=Math.cos(e.yaw+Math.PI)*3)})}else this.stat.miss+=.5,this.will=z(this.will+.05,0,1);this.will>0&&t.after(1.6,()=>{let e=t.rivals[this.round%3];e&&!e.leave&&this.step===`duel`&&(e.howl(1.4),t.sound.howl(e,.7))})}}won(){let e=this.g;e.clinch(),e.hud.duel(null),e.hud.bear(null),e.rivals.forEach(e=>e.leave=!0),e.sound.mood(`calm`),e.note(`duel`),this.go(`won`)}onHowl(e){this.step===`fight`&&(this.will=z(this.will-.08-e*.08,0,1),this.g.rivals.forEach(e=>e.stun=.5))}struck(e){let t=this.g,n=t.player;t.coach.did(`pounce`),e.stun=.7,e.shoveX=Math.sin(n.yaw)*6,e.shoveZ=Math.cos(n.yaw)*6,t.sound.at(`yelp`,e.pos,.6),t.impact(e.pos,.9,!1),this.will=z(this.will-.2,0,1)}},s8=`
        #include <tonemapping_fragment>
        gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);
        #include <colorspace_fragment>
        }`,c8=(e,t)=>{let n=new cr(new Float32Array(e*t),t);return n.setUsage(fo),n},l8=class{mesh;st;constructor(e,t){let n=[],r=[],i=[],a=[[.34,.003,.004,.045],[.265,.017,.02,.055],[.215,.043,.046,.062],[.13,.046,.052,.035],[.03,.07,.074,0],[-.09,.066,.066,-.004],[-.21,.034,.03,.004],[-.44,.072,.005,-.012]];for(let[e,t,i,o]of a)for(let a=0;a<7;a++){let s=a/7*6.2832;n.push(Math.cos(s)*t,o+Math.sin(s)*i,e),r.push(0)}for(let e=0;e<a.length-1;e++)for(let t=0;t<7;t++){let n=e*7+t,r=e*7+(t+1)%7;i.push(n,r,n+7,r,r+7,n+7)}for(let e of[-1,1]){let t=n.length/3;for(let t=0;t<=6;t++){let i=t/6,a=1-i*i*.55;n.push(0,.035,.1*a-i*.02,0,.03,-.15*a-i*.03+(t%2?.018:-.012)*i),r.push(e*Math.max(i,.001),e*Math.max(i,.001))}for(let e=0;e<6;e++){let n=t+e*2;i.push(n,n+1,n+2,n+1,n+3,n+2)}}let o=new w;o.setAttribute(`position`,new I(n,3)),o.setAttribute(`w`,new I(r,1)),o.setIndex(i),this.st=c8(t,3),o.setAttribute(`st`,this.st);let s=new it({side:2,uniforms:{...q},vertexShader:`${as} attribute float w; attribute vec3 st; varying vec3 wp; void main(){ vec3 p = position; float s = abs(w), d = sign(w), op = st.x;
          if (s > 0.) { float f = sin(st.y) * st.z + .12, f2 = sin(st.y - .9) * st.z * 1.25 + .05, u = min(s / .45, 1.), v = max((s - .45) / .55, 0.); p.x = d * (.052 + op * (u * .24 * cos(f) + v * .34 * cos(f2))); p.y += op * (u * .24 * sin(f) + v * .34 * sin(f2)) - (1. - op) * s * .02; p.z -= op * v * .09 + (1. - op) * s * .20; }
          vec4 q = instanceMatrix * vec4(p, 1.); wp = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }`,fragmentShader:`${as} varying vec3 wp;
        #include <common>
        void main(){ vec3 V = normalize(cameraPosition - wp), N = normalize(cross(dFdx(wp), dFdy(wp))); N *= sign(dot(N, V) + 1e-4); float f = pow(1. - max(dot(N, V), 0.), 3.); vec3 R = reflect(-V, N);
          vec3 c = vec3(.012, .013, .019) * uSnowCol + mix(uHor, uZen, .4) * (.025 + f * .16) + uSunCol * (max(dot(N, uSunDir), 0.) * .02 + pow(max(dot(R, uSunDir), 0.), 18.) * .22); gl_FragColor = vec4(applyFog(c, wp, cameraPosition), 1.);${s8}`});this.mesh=new sn(o,s,t),this.mesh.instanceMatrix.setUsage(fo),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}flush(e){this.mesh.count=e,this.mesh.visible=e>0,this.mesh.instanceMatrix.needsUpdate=!0,this.st.needsUpdate=!0}},u8=class{mesh;st;constructor(e,t){let n=11,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296,i=[],a=[],o=[],s=[],c=[.3,.68,1.18].map((e,t)=>Array.from({length:9},(n,i)=>{let a=(i+t%2*.5+(r()-.5)*.5)/9*6.2832,o=e*(t===2?1:1+(r()-.5)*.34);return[Math.cos(a)*o,Math.sin(a)*o]})),l=(e,t=0)=>{let n=e.reduce((e,t)=>e+t[0],0)/e.length,c=e.reduce((e,t)=>e+t[1],0)/e.length,l=r(),u=i.length/3;i.push(n,0,c),a.push(n,c,l,t),o.push(0);for(let r of e)i.push(r[0],0,r[1]),a.push(n,c,l,t),o.push(1);for(let t=0;t<e.length;t++)s.push(u,u+1+(t+1)%e.length,u+1+t)};l(Array.from({length:20},(e,t)=>[Math.cos(t/20*6.2832)*1.14,Math.sin(t/20*6.2832)*1.14]),1);for(let e=0;e<9;e++){let t=(e+1)%9;l([[0,0],c[0][e],c[0][t]]);for(let n=0;n<2;n++)l([c[n][e],c[n+1][e],c[n+1][t],c[n][t]])}let u=new w;u.setAttribute(`position`,new I(i,3)),u.setAttribute(`cell`,new I(a,4)),u.setAttribute(`e`,new I(o,1)),u.setIndex(s),this.st=c8(t,2),u.setAttribute(`st`,this.st);let d=new it({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...q},vertexShader:`${as} attribute vec4 cell; attribute float e; attribute vec2 st; varying vec3 wp, nn; varying vec2 lp; varying vec4 k; void main(){ vec3 p = position, n = vec3(0., 1., 0.); float s = cell.z, t = st.y; lp = p.xz; k = vec4(e, cell.w, st.x, t);
          if (cell.w < .5) { p.y = .012; if (t > 0.) { vec3 q = p - vec3(cell.x, .012, cell.y); float v = 1.2 + s * 2.1, T = v / 4.9, a = min(t / T, 1.), ph = s * 40.; float an = mix((s - .5) * 9., 0., a) * step(a, .999) + (fract(s * 7.3) - .5) * .5 * a; vec3 ax = vec3(cos(ph), 0., sin(ph)); q *= 1. - .16 * a; q = q * cos(an) + cross(ax, q) * sin(an) + ax * dot(ax, q) * (1. - cos(an)); n = n * cos(an) + cross(ax, n) * sin(an);
            p = vec3(cell.x, .012, cell.y) * vec3(1. + (.08 + .22 * s) * a, 1., 1. + (.08 + .22 * s) * a) + q; p.y += t < T ? v * t - 4.9 * t * t : sin(uTime * 1.4 + s * 30.) * .004; } }
          vec4 w = instanceMatrix * vec4(p, 1.); wp = w.xyz; nn = mat3(instanceMatrix) * n; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${as} varying vec3 wp, nn; varying vec2 lp; varying vec4 k;
        #include <common>
        void main(){ float n = texture2D(uNoise, wp.xz * .21).r, n2 = texture2D(uNoise, wp.xz * .83).g, r = length(lp) + (n - .5) * .30 + .05; vec3 V = normalize(cameraPosition - wp), N = normalize(nn); N *= sign(dot(N, V) + 1e-4); N = normalize(N + vec3(n2 - .5, 0., n - .5) * .16);
          vec3 R = reflect(-V, N); R.y = abs(R.y); vec3 sky = mix(hazeCol(R), uZen, smoothstep(.0, .7, R.y)); float F = .05 + .95 * pow(1. - max(dot(N, V), 0.), 5.), sun = pow(max(dot(R, uSunDir), 0.), 160.); vec3 L = uSnowCol * .55 + uSunCol * .30 * max(uSunDir.y, .1); vec3 c; float a, v1 = texture2D(uNoise, wp.xz * .37 + .31).r, v2 = texture2D(uNoise, wp.xz * .55 + .7).g;
          if (k.y > .5) { if (k.w <= 0.) discard; c = vec3(.015, .045, .065) * L + sky * F * .8 + uSunCol * sun; a = smoothstep(1., .90, r); }
          else { c = mix(vec3(.035, .16, .24), vec3(.34, .60, .74), smoothstep(.10, .95, r + (n2 - .5) * .5)) * L; c += smoothstep(.62, .74, n2) * .10 * L;   // 深色的水透上來，中間暗、邊上白
            c = mix(c, vec3(.86, .94, 1.) * L * 1.1, (smoothstep(.022, .004, abs(v1 - .5)) * .42 + smoothstep(.018, .003, abs(v2 - .47)) * .30) * smoothstep(1.02, .7, r)); c = mix(c, vec3(.93, .97, 1.) * L * 1.35, smoothstep(.66, .92, r + (n2 - .5) * .3) * (k.w > 0. ? .28 : .62));   // 冰裡的白紋、結霜的邊
          c = mix(c, sky, F * .7 + .10) + uSunCol * sun * .8; float on = step(.01, k.z) * smoothstep(k.z * 1.5 + .02, k.z * 1.5 - .4, length(lp)), rim = smoothstep(.76 - k.z * .08, .92, k.x + (n2 - .5) * .10) * on, core = smoothstep(.915 - k.z * .035, .965, k.x + (n2 - .5) * .04) * on; c = mix(c, vec3(.95, .99, 1.) * (L + .14), rim * .85); c = mix(c, vec3(.006, .022, .036) * L, core * .94 * smoothstep(.10, 0., k.w));   // 裂縫：黑水透出來，兩邊是白的碎口；碎成一塊一塊後只留白邊
          a = smoothstep(1., .88, r) * .95; if (k.w > 0.) a = step(r, .97) * .96; }
          if (a < .01) discard; gl_FragColor = vec4(applyFog(c, wp, cameraPosition), a);${s8}`});this.mesh=new sn(u,d,t),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=6,e.add(this.mesh)}flush(e){this.mesh.count=e,this.mesh.visible=e>0,this.mesh.instanceMatrix.needsUpdate=!0,this.st.needsUpdate=!0}},d8=(e,t)=>{for(let n=0;n<e.length;n++)if(!e[n].gone&&V(e[n].pos,t)<t.r*.8)return!0;return!1},f8=8,p8=10,m8=new G(0,1,0),h8=class{g;rm;pm;birds=[];perch=[];at=0;over=null;gone=0;puddles=[];hares=[];held=null;heldT=0;leg=0;M=new dr;Q=new F;E=new fe(0,0,0,`YXZ`);N=new G;S=new G;V=new G;count=0;constructor(e){this.g=e;let t=e.stage.scene;this.rm=new l8(t,f8),this.pm=new u8(t,p8)}prime(){this.M.makeScale(0,0,0),this.birds.length||(this.rm.mesh.setMatrixAt(0,this.M),this.rm.flush(1)),this.puddles.length||(this.pm.mesh.setMatrixAt(0,this.M),this.pm.flush(1))}sleep(){this.birds.length||this.rm.flush(0),this.puddles.length||this.pm.flush(0)}clear(){this.leg++,this.birds=[],this.puddles=[],this.hares=[],this.held=null,this.over=null,this.count=0,dt.length=0,this.perch=[],this.at=0,this.rm.flush(0),this.pm.flush(0)}road(e,t,n){let r=++this.leg,i=this.g,a=V(e,t)||1,o=(t.x-e.x)/a,s=(t.z-e.z)/a,c=(t,n)=>({x:e.x+o*t+s*n,z:e.z+s*t-o*n}),l=(e,t,n,r=9)=>{for(let i=0;i<40;i++){let a=c(e+(i?x(-3,3):0),t+(i?x(-1,1)*Math.min(6,.8+i*.2):0));if(this.free(a,n,r))return a}return null};this.puddles=this.puddles.filter(e=>V(e,i.player.pos)<14).slice(-1);for(let e of n.ice||[])for(let[t,n,r]of[[x(-.5,.5),x(1.7,2.1),0],[x(3.6,4.1),x(1.2,1.7),x(-1.5,2)],[x(-4.1,-3.6),x(1.1,1.6),x(-1.5,2)]]){if(this.puddles.length>=p8)break;let i=l(e+r,t,n,.24);i&&!this.puddles.some(e=>V(e,i)<e.r+n+.3)&&this.puddles.push({...i,r:n,k:0,t:0,tick:0})}dt.length=0;for(let e of this.puddles)dt.push({x:e.x,z:e.z,r:e.r*.92});this.ground(),this.over=n.over||null,this.gone=0;let u=(n.birds||[]).map(e=>l(e,x(-1.4,1.4),1.6)).filter(e=>!!e);if(u.length||this.birds.length){if(this.perch=u,this.at=0,!this.birds.length)for(let e=0;e<f8;e++){let t=e/f8*6.28+x(.5),n=x(.5,2.3),r={x:Math.sin(t)*n,z:Math.cos(t)*n},i=u[0].x+r.x,a=u[0].z+r.z;this.birds.push({p:new G(i,W(i,a),a),v:new G,yaw:x(6.28),bank:0,open:0,ph:x(6),o:r,s:x(1.15,1.4),up:!1,wait:0,hop:x(.3,2.5),peck:0,a:t})}else if(u.length)for(let e of this.birds)e.up||(e.up=!0,e.wait=x(.3))}n.hares?.length&&ac(`hare`).then(()=>{if(this.leg===r){for(let e of this.hares)e!==this.held&&V(e.pos,i.player.pos)>26&&(e.remove(),i.extra=i.extra.filter(t=>t!==e));this.hares=this.hares.filter(e=>!e.gone),n.hares.forEach((e,t)=>i.after(.12*(t+1),()=>{this.leg!==r||this.hares.length>3||i.timed(`hare`,()=>{let t=l(e,x(1.6,3.4)*(Math.random()<.5?1:-1),.8);if(!t)return;let n=new f6(i.env,t.x,t.z);n.slack=.45,n.onFlush=()=>{this.count++,i.note(`hare`)},this.hares.push(n),i.extra.push(n)})}))}}).catch(()=>0)}free(e,t,n){let r=this.g.stage.forest,i=W(e.x,e.z);if(os(e.x,e.z)<t+4||B(e.x,e.z)>372||r.treeAt(e.x,e.z,t))return!1;let a=r.rocks;for(let n=0;n<a.length;n++){let r=a[n],i=r.x-e.x,o=r.z-e.z,s=t+r.r+.3;if(i*i+o*o<s*s)return!1}for(let r=0;r<6;r++){let a=r*1.047;if(Math.abs(W(e.x+Math.sin(a)*t,e.z+Math.cos(a)*t)-i)>t*n)return!1}return!0}ground(){let e=this.pm.mesh;this.puddles.forEach((t,n)=>{o(t.x,t.z,this.N);let r=-1e9;for(let e=0;e<9;e++){let n=e*.785,i=e<8?t.r*.8:0,a=Math.sin(n)*i,o=Math.cos(n)*i;r=Math.max(r,W(t.x+a,t.z+o)+(this.N.x*a+this.N.z*o)/this.N.y)}this.Q.setFromUnitVectors(m8,this.N),this.M.compose(this.S.set(t.x,r+.012,t.z),this.Q,this.V.setScalar(t.r)),e.setMatrixAt(n,this.M)}),this.paint()}paint(){this.puddles.forEach((e,t)=>this.pm.st.setXY(t,e.k,e.t)),this.pm.flush(this.puddles.length)}update(e){this.birds.length&&this.fly(e),this.puddles.length&&this.tread(e),(this.hares.length||this.held)&&this.run(e)}tread(e){let t=this.g,n=t.player,r=!1;for(let i of this.puddles){if(i.t>0){i.t<60&&(i.t+=e,r=!0),i.t>.9&&V(i,n.pos)<i.r&&n.speed>2&&(i.tick-=e)<0&&(i.tick=.32,t.sound.at(`ice`+(1+(Math.random()*2|0)),i,.5,x(1.1,1.5)),t.stage.puffs.burst(n.pos,2,1.3,.3,.35));continue}let a=!n.airborne&&V(i,n.pos)<i.r*.95,o=!a&&i.k<.45&&(d8(t.mates,i)||d8(t.pups,i));if(!a&&!o)continue;let s=i.k;i.k=Math.min(a?1:.45,i.k+e*(a?1.5+n.speed*.55:1.2)),r=!0;for(let e of[.02,.3,.6])s<e&&i.k>=e&&(t.sound.at(`ice`+(1+(Math.random()*2|0)),i,a?.75:.3,x(.8,1.1)),a&&t.buzz(9));i.k>=1&&this.smash(i)}r&&this.paint()}smash(e){let t=this.g,n=t.player;if(e.t=.001,this.count++,t.sound.at(`icebreak`,e,.62,x(1.5,1.8)),t.sound.play(`chime`,.22,x(1.5,1.7)),t.shake=Math.max(t.shake,.26),this.V.set(e.x,W(e.x,e.z)+.1,e.z),t.stage.puffs.splash(this.V,84,3.4,e.r*.75),t.stage.puffs.splash(n.pos,34,4.4,.35),t.sound.at(`whoosh`,e,.3,1.7),t.buzz([45,40,25,50,18]),n.speed>1.5&&!n.airborne){let e=Math.random()<.5?-1:1;t.kick(-3),n.skid=.75,n.shoveX+=Math.cos(n.yaw)*e*3.2,n.shoveZ-=Math.sin(n.yaw)*e*3.2,n.rig.yawRate+=e*4.2,n.rig.want.brace=1,t.after(.6,()=>n.rig.want.brace=0)}}foes=[];run(e){let t=this.g,n=t.player,r=this.foes,i=0,a=(e,t)=>{let n=r[i]||={w:e,stealth:t};n.w=e,n.stealth=t,i++};a(n,n.rig.want.crouch);for(let e of t.mates)e.here&&V(e.pos,n.pos)<14&&a(e,.6);r.length=i;for(let t of this.hares)!t.gone&&t!==this.held&&t.think(e,r,0);if(this.held){this.heldT-=e;let r=n.rig.mouth;if(this.held.hold(r,n.yaw,W(r.x,r.z)),this.heldT<0){let e=this.held;this.held=null,e.remove();for(let n of[this.hares,t.extra]){let t=n.indexOf(e);t>=0&&n.splice(t,1)}}}}targets=[];prey(){let e=this.g.player.pos,t=this.targets;t.length=0;for(let n of this.hares)!n.gone&&n.state!==`caught`&&V(n.pos,e)<(n.state===`run`?14:6)&&t.push(n);return t}marks(){let e=this.g;for(let t of this.hares)t.state===`run`&&V(t.pos,e.player.pos)<8&&e.mark(t.pos,.8,`@pounce`,t.open?`go`:`weak`)}struck(e,t){if(!this.hares.includes(e))return!1;let n=this.g;return V(e.pos,n.player.pos)<2.2&&(t||e.state!==`run`||e.sta<.4||Math.random()<.5)?(n.coach.did(`pounce`),this.count++,this.held=e,this.heldT=2.6,e.state=`caught`,n.food=Math.min(1,n.food+.1),n.impact(e.pos,.8,t),n.sound.play(`chime`,.4,1.2),n.hud.cue(`meat`,!0)):e.dodge(n.player),!0}startle(e,t,n){let r=this.g.player.pos,i=Math.atan2(r.x-e,r.z-n);this.perch=[],this.at=0,this.over=null,this.gone=0,this.birds=[];for(let r=0;r<f8;r++){let r=i+x(-.8,.8),a=x(3,6.5);this.birds.push({p:new G(e+x(-1.4,1.4),t+x(-2,1.5),n+x(-1.4,1.4)),v:new G(Math.sin(r)*a,x(1.4,3.6),Math.cos(r)*a),yaw:r,bank:0,open:1,ph:x(6),o:{x:x(-2,2),z:x(-2,2)},s:x(1.3,1.6),up:!0,wait:0,hop:1,peck:0,a:r})}this.g.sound.at(`flap`,{x:e,z:n},1,1,50),this.g.sound.at(`caw`,{x:e,z:n},.9,.95,60)}fly(e){let t=this.g,n=t.player,r=this.birds,i=this.perch[this.at];if(i&&r.some(e=>!e.up)){let e=!1;for(let r=-1;r<t.mates.length;r++){let a=r<0?n:t.mates[r];(r<0||t.mates[r].here)&&V(a.pos,i)<(a.speed>5?8.5:5.5)*(r<0?1-n.rig.want.crouch*.4:.7)&&(e=!0)}e&&this.scare()}let a=this.perch[this.at],o=this.over;!a&&!o&&(this.gone+=e);let s=this.rm.mesh,c=0;if(this.gone>14)this.birds=[],this.rm.flush(0);else{for(let n of r){if(!n.up){n.open=Y(n.open,0,9,e),n.bank=0,n.peck=Math.max(0,n.peck-e),(n.hop-=e)<0&&(n.hop=x(.5,2.6),Math.random()<.45?n.peck=.5:(n.yaw+=x(-1.2,1.2),n.v.set(Math.sin(n.yaw)*1.1,1.5,Math.cos(n.yaw)*1.1))),n.v.y!==0&&(n.v.y-=9.8*e,n.p.addScaledVector(n.v,e));let t=W(n.p.x,n.p.z)+.03;n.p.y<=t&&(n.p.y=t,n.v.set(0,0,0))}else if((n.wait-=e)>0)n.open=Y(n.open,.5,12,e);else{let r,i,s,c=8.4,l=W(n.p.x,n.p.z);if(a){r=a.x+n.o.x,i=a.z+n.o.z;let e=B(r-n.p.x,i-n.p.z);if(s=W(r,i)+z(e*.32-.5,0,7),e<6&&(c=3+e*.8),e<.7&&n.p.y-l<.5){n.up=!1,n.v.set(0,0,0),n.hop=x(.4,2);continue}}else if(o){let e=n.s>1.27?1:1.3,a=t.env.t*.62*e+n.a;r=o.x+Math.sin(a)*(4.5+n.s*2.6),i=o.z+Math.cos(a)*(4.5+n.s*2.6),s=W(o.x,o.z)+6.5+n.a%1.7*2,c=7.4}else r=n.p.x+Math.sin(n.a)*60,i=n.p.z+Math.cos(n.a)*60,s=l+26;let u=r-n.p.x,d=i-n.p.z,f=B(u,d)||1,p=Math.atan2(u,d),m=Math.atan2(n.v.x,n.v.z),h=z(P(p-m),-1,1);n.bank=Y(n.bank,-h*.8,4,e);let g=1-Math.exp(-e*2.6);n.v.x+=(u/f*c-n.v.x)*g,n.v.z+=(d/f*c-n.v.z)*g,n.v.y+=(z((s-n.p.y)*1.1,-3.4,4.2)-n.v.y)*(1-Math.exp(-e*3.4)),n.p.addScaledVector(n.v,e),n.p.y<l+.12&&(n.p.y=l+.12,n.v.y=Math.max(n.v.y,.4)),n.yaw=Math.atan2(n.v.x,n.v.z),n.open=Y(n.open,1,14,e)}let r=n.up?z(.35+n.v.y*.3,.12,1.1):0;n.ph+=e*(n.up?15+r*11:0),this.E.set(n.up?z(-n.v.y*.09,-.6,.4):n.peck>0?.75*Math.abs(Math.sin(n.peck*12.6)):-.18,n.yaw,n.bank),this.Q.setFromEuler(this.E),this.V.copy(n.p),this.V.y+=.1,this.M.compose(this.V,this.Q,this.S.setScalar(n.s)),s.setMatrixAt(c,this.M),this.rm.st.setXYZ(c,n.open,n.ph,.25+r*.75),c++}this.rm.flush(c)}}scare(){let e=this.g,t=e.player,n=this.perch[this.at];this.at++,this.count++;for(let n of this.birds){n.up=!0,n.wait=x(.28);let r=Math.atan2(n.p.x-t.pos.x,n.p.z-t.pos.z)+x(-.7,.7);n.v.set(Math.sin(r)*x(2,4),x(3.6,5.4),Math.cos(r)*x(2,4)),n.yaw=r,e.stage.puffs.emit(n.p.x,n.p.y+.05,n.p.z,x(-.6,.6),x(.6,1.4),x(-.6,.6),x(.5,.9),.05,.34,.4,3)}e.sound.at(`flap`,n,.9,x(.95,1.08)),e.sound.at(`caw`,n,.8,x(.92,1.08)),e.after(x(1.1,1.7),()=>e.sound.at(`caw`,this.birds[0]?.p||n,.55,x(1.02,1.15))),e.buzz(12)}},g8=(e=0,t=0,n=0)=>new G(e,t,n),_8={coat:{name:`厚毛`,text:`更耐寒`,icon:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M8 34c2-14 10-22 18-22s13 6 14 14M10 38l3-8M17 39l2-10M24 39l1-11M31 39l0-11M38 37l-2-9"/></svg>`},legs:{name:`長途腿`,text:`更能跑`,icon:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8c1 9 7 11 6 18l-7 6 5 7h6M27 9c3 8 8 10 7 17l-4 8 4 6h6"/></svg>`},nose:{name:`敏鼻`,text:`聞得更遠`,icon:Z.scent}},ex=[.3,.6,.85],tx=99,nx=/^(howl|pounce|stalk|scent|flank|drive|follow|ambush|look)$/,rx=[`hare`,`pup`,`deer`,`stag`,`bear`,`musk`],ix=e=>e.inWater>0,ax=e=>e.here&&!e.gone,ox=class e{stage;hud;input;sound=new r3;env;player;mates=[];pups=[];rivals=[];herd=null;target=null;bear=null;extra=[];state=`boot`;mission=null;goal=null;warmth=1;food=.55;sta=1;hp=1;hurtT=0;stalk=!1;huddle=!1;crumbs=[];scentT=0;sniffT=0;howlCd=0;moved=0;looked=0;howled=0;pounced=0;lastOrder=null;orders=0;carrying=null;safeSpot={x:0,z:0};stress=0;sunk=0;ts=1;camYaw=0;camPitch=.11;camDist=4.4;camPos=g8();camLook=g8();fov=52;lookIdle=9;shake=0;cineFn=null;cineT=0;cineDur=0;cineEnd=null;cineSkip=0;lead=!1;wind=g8(1.6,0,.8);windNow=g8(1.6,0,.8);gust=0;snowAmt=.3;holes=[];timers=[];pace=new a3;tp=g8();last=0;hidden=!1;labels=0;warned=new Set;idleT=0;noRender=!1;onDebug=null;den;floes=null;wild;adrenaline=0;white=0;stopT=0;punch=0;side=0;sideT=0;mapT=0;shutMap=null;snap=null;tried=new Set;seeT=0;actKind=`pounce`;hint=``;async boot(e,t){i(),this.food=D.food,this.hud=new f3(t);let n=document.querySelector(`.boot`),r=this.hud.prime(),a=matchMedia(`(pointer: coarse)`).matches,o=D.tier===`auto`?D.autoTier||(a?`mid`:`high`):D.tier;this.sound.vol={music:D.music,fx:D.fx,voice:D.voice},this.sound.preload(),await U(0),this.sound.open(),window.__ac=this.sound.ctx,this.sound.decode(),await U(0),this.stage=new p4(e,o),await Promise.all([this.stage.load(),ac(`wolf`)]);for(let e of rx)ac(e).catch(()=>0);this.pace.eco=D.eco,this.pace.floor=D.tier!==`auto`||o===`low`,this.fit(),this.env={stage:this.stage,sound:this.sound,dt:0,t:0,iceAt:(e,t)=>!this.holes.some(n=>B(n.x-e,n.z-t)<n.r),ground:W,raft:()=>!1,after:(e,t)=>this.after(e,t)},this.input=new h4(t,e),this.input.sens=D.sens,this.input.onAny=()=>{this.hidden||this.switching||(this.sound.start(),this.cineFn&&!this.cineSkip&&this.cineT>(this.lead?.4:.9)&&(this.cineSkip=this.lead?Math.max(6,(this.cineDur-this.cineT)/.35):6))},await ot(),await U(0),this.player=new _s(this.env,`wolf`,`alpha`,1.06),this.player.a.hero=!0,this.den=new cl(this),this.wild=new h8(this),this.shots=new m4(this.stage.r),await U(0),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0,this.background(!0),setTimeout(()=>{document.hidden||location.reload()},5e3)}),e.addEventListener(`webglcontextrestored`,()=>location.reload()),addEventListener(`resize`,()=>this.held=4),this.tall.addEventListener(`change`,()=>{this.input.reset(),this.input.forget(),this.last=0}),addEventListener(`visibilitychange`,()=>this.seen()),addEventListener(`pageshow`,()=>this.seen()),this.listenPortal(),addEventListener(`pagehide`,()=>this.background(!0)),this.native(),document.hidden&&this.seen(),s(()=>this.newer());let c=()=>!!window.__go,l=()=>{n?.classList.add(`out`),setTimeout(()=>n?.remove(),1100)};await nl(this.stage.forest),await U(0);let u=!c();u?(this.title(),await this.ready(),await U(0),await this.primePlay()):await this.prepareOpening(),await r,await this.visible(),c()?(this.covered=!0,this.hidden||this.sound.start(),await this.play(),u||(this.state===`den`&&await this.ready(),await this.primePlay()),this.covered=!1):(this.titlePanel(),this.rest()),await this.visible(),this.stage.r.setAnimationLoop(e=>this.frame(e)),l()}shots;async prepareOpening(){if(!(D.den||D.m||D.cp||D.done))for(let e of[`frost`,`fir`,`iron`])await this.gap(!0),this.opening.set(e,new dl(this.env,mc[e]))}async primePlay(){let{stage:e,player:t}=this;await Promise.race([Promise.allSettled([`hare`,`pup`].map(ac)),new Promise(e=>setTimeout(e,350))]);let n=[`hare`,`pup`].filter(e=>ps[e]&&!this.hot.has(e));hc(this.hud.mini,e.forest,t.pos.x,t.pos.z,this.camYaw,this.pins());let r=e.cam.getWorldDirection(this.tp),i=t.pos.x+r.x,a=t.pos.z+r.z;e.trail.stamp(i,a,0,.16,ra.Paw,.55,1,!0),e.puffs.emit(i,t.pos.y+.7,a,0,0,0,.05,.18,.22,.7);let o=q.uAurora.value;q.uAurora.value=1,this.state===`title`&&await this.prepareOpening();for(let e of this.opening.values())e.place(i,a,0),e.render(.016),e.a.all();let s=e.scent.add(`mate`),{x:c,z:l}=t.pos;e.scent.lay(s,[[c,l],[c+12,l]],4,1,1);try{await this.warm(n,!0,po&&D.m>=6&&!this.hot.has(`spring`),!0)}finally{e.scent.remove(s),q.uAurora.value=o;for(let t of this.opening.values())t.a.visible=!1,t.render(.016),e.scent.remove(t.trail);e.trail.clearRoute()}await this.gap(!0),this.draw(0)}async warm(e,t=!1,n=!1,r=!1){n&&(this.hot.add(`spring`),this.stage.spring.prime(!0));let i=this.stage.cam,a=i.getWorldDirection(this.tp),o=i.position.x+a.x*5,s=i.position.z+a.z*5,c=[];for(let[n,r]of e.entries()){t&&await this.gap(!0),this.hot.add(r);let e=new _s(this.env,r,r===`stag`?`deer`:r);e.place(o+n*.3,s,0),e.update(.016),e.render(.016),e.a.all(),c.push(e)}let l=q.uScent.value,u=this.player;r&&(this.wild.prime(),q.uScent.value=1,u.a.fade=.5,u.render(.016),u.a.soften()),t&&await this.cook(),this.stage.render(0,u.pos),r&&await new Promise(e=>{let t=setTimeout(e,350),n=()=>{clearTimeout(t),e()};this.shots.take(336,192,1.75,n)||n()}),this.wild.sleep(),n&&this.stage.spring.prime(!1),q.uScent.value=l,u.a.fade=1,c.forEach(e=>e.remove())}opening=new Map;hot=new Set;pre=null;covered=!1;play(){let e=D.m>0||D.cp>0||D.done||D.den;return D.den?this.enterDen():this.begin(D.m,D.cp,!e)}async rest(){await new Promise(e=>setTimeout(e,200)),this.sound.decode();for(let e of rx){try{await ac(e)}catch{continue}if(await new Promise(e=>setTimeout(e,240)),this.state!==`title`)return;this.hot.has(e)||(this.pre=()=>void this.warm([e]))}}async need(){for(let e=0;;e++)try{await Promise.all(rx.map(ac));break}catch{e<2?await new Promise(t=>setTimeout(t,500+e*900)):await this.again()}let e=rx.filter(e=>!this.hot.has(e)),t=po&&D.m>=6&&!this.hot.has(`spring`);(e.length||t)&&!this.noRender&&await this.warm(e,!0,t)}again(){return new Promise(e=>{let t=document.querySelector(`.boot`);t&&(t.style.display=`none`),this.hud.panel(`<button class="btn main rb xl" aria-label="再試一次">${Z.retry}</button>`,`dim`).querySelector(`button`).addEventListener(`click`,()=>{this.hud.closePanel(),t&&(t.style.display=``),e()})})}async cook(){let e=this.stage;try{let t=[];for(let n of[...e.scene.children])n.isLight||n.userData.late&&!this.hot.has(`spring`)||(t.push(e.r.compileAsync(n,e.cam,e.scene)),await U(6));this.raw&&t.push(e.shade()),await Promise.race([Promise.all(t),new Promise(e=>setTimeout(e,2500))])}catch{}}dark(e){return this.covered?Promise.resolve():this.hud.fade(1,e)}light(e){return this.hud.fade(0,this.covered?0:e)}async native(){try{let{App:e}=await pl(async()=>{let{App:e}=await import(`./esm-CXyHzHTn.js`);return{App:e}},__vite__mapDeps([0,1,2]),import.meta.url),{Capacitor:t}=await pl(async()=>{let{Capacitor:e}=await import(`./dist-D8rrw2Yi.js`);return{Capacitor:e}},__vite__mapDeps([3,1]),import.meta.url);if(!t.isNativePlatform())return;e.addListener(`backButton`,()=>{this.switching||this.hidden||(this.shutMap?this.shutMap():this.state===`play`?this.pause():this.state===`pause`?this.resume():this.state===`fail`||this.state===`end`?(this.hud.closePanel(),this.leave()):this.state===`den`?this.den.back():this.state===`title`&&(document.querySelector(`#ui .panel.title`)?e.exitApp():(this.save(),this.titlePanel())))}),e.addListener(`pause`,()=>{this.away=!0,this.seen()}),e.addListener(`resume`,()=>{this.away=!1,this.seen()})}catch{}}lost=!1;away=!1;listenPortal(){window.top!==window&&addEventListener(`message`,e=>{e.source===parent&&e.origin===location.origin&&e.data?.type===`portal-pause`&&(this.byPortal=!!e.data.paused,this.seen())})}seen(){let e=this.away||this.byPortal||document.hidden;e!==this.hidden&&this.background(e,this.byPortal)}newer(){if(this.hidden)return;this.background(!0,!0);let e=document.createElement(`button`);e.className=`newer`,e.innerHTML=`<i class="btn main rb xl">${Z.retry}</i><b>別頁有新進度</b>`,e.addEventListener(`click`,()=>location.reload()),document.body.append(e)}byPortal=!1;background(e,t=!1){if(!e&&a())return location.reload();this.lost&&(e||location.reload(),e=!0),this.hidden=e,this.hud.hold(e),this.sound.suspend(e),this.input.reset(),this.input.forget(),e&&(this.chorusProgress(),C(),t||this.switching||this.state!==`play`||this.cineFn||this.pause()),this.last=0}clear(){this.looked=this.howlCd=this.peekT=0,this.lastOrder=null,this.helped=!1;{let e=this.coach;this.coach=new d1(this),this.redo&&this.coach.keep(e),this.redo=!1}this.mission?.end(),this.mission=null,this.wild?.clear(),this.hud.calm();for(let e of[...this.mates,...this.pups,...this.rivals,...this.extra])e.remove();this.mates=[],this.pups=[],this.rivals=[],this.extra=[],this.herd?.remove(),this.herd=null,this.bear?.remove(),this.bear=null,this.target=null,this.stage.scent.trails=[],this.holes=[],this.syncHoles(),this.carrying=null,this.goal=null,this.timers=[],this.gust=0,this.crumbs=[],this.cineFn=null,this.hud.cine(!1),this.hud.say(``,0),this.hud.lock=null,this.hud.labelsOff(0),this.labels=0,this.hud.bear(null),this.hud.alert(null),this.hud.hand(``),this.hud.objective(``),this.hint=``,this.still=!1,this.grip=0,this.warned.clear(),this.stress=0,this.sunk=0,this.huddle=this.stalk=!1,hr.deep=0,this.adrenaline=this.stopT=this.punch=this.side=0,this.hud.duel(null),this.hud.upwind(!1),this.den.close(),this.player.pose({}),this.player.stun=0,this.player.howlT=0,this.ts=1,this.white=0,this.stage.terrain.uIce.uCrack.value.set(0,0,0,0),q.uScent.value=this.player.rig.headLow=this.sniffT=this.scentT=this.brittle=0,this.hud.sniff(!1),this.coax=this.stall=this.helpT=this.voleN=this.voleT=0,this.near=1e9,this.stallStep=``,this.stallFeat=-1,this.hud.coax(``),this.float(null);let e=this.stage.spring;e.season(0,0,0),e.flow(0)}float(e){this.floes=e,this.env.ground=e?(t,n)=>e.ground(t,n):W,this.env.raft=e?(t,n)=>!!e.at(t,n):()=>!1}static found(){return D.m>0||D.done||D.den?[`frost`,`fir`,`iron`]:[`frost`,`fir`].slice(0,D.cp)}title(){this.clear(),this.state=`title`;let[t,n]=oc.start,r=il();this.stage.sky.set(r?`eve`:`dusk`),r?(this.stage.spring.season(...r),this.stage.spring.flow(.9)):(q.uAurora.value=.8,q.uStars.value=.8),this.wind.set(2.4,0,1),this.snowAmt=r?0:.45;let i=t+2,a=n-3;this.player.place(i,a,-2.3),this.stage.trail.clear(),v();let o=e.found();o.forEach((e,t)=>{let n=this.join(e),r=o.length-t;r===1?(n.place(i+1.55,a+1.25,-2.72),n.rig.want.sit=1):(n.place(i+(r===2?1.95:-4.3),a+(r===2?5.2:5.6),r===2?-2.5:2.6),n.rig.want.sit=+(r===2))}),this.hud.show(!1),this.sound.mood(`calm`),this.sound.loop(`wind`,.35),this.sound.loop(`forest`,.3),this.sound.loop(`blizzard`,0),this.idleT=5}titlePanel(){let e=D.m>0||D.cp>0||D.done||D.den,t=e?D.last||Object.values(D.book).reverse().find(e=>e.img)?.img:``,n=this.hud.panel(`<h1>狼群之冬</h1><div class="row"><button class="${t?`again`:`btn main rb xl`}${po&&D.m>=6&&D.m<12?` bud`:``}" data-k="go" aria-label="${e?`接著玩`:`開始`}" ${t?`style="background-image:url(${t})"`:``}>${Z.play}</button><button class="btn rb" data-k="set" aria-label="設定">${Z.gear}</button></div>`,`title`);n.querySelectorAll(`[data-k]`).forEach(t=>t.addEventListener(`click`,()=>{n.classList.contains(`starting`)||(t.dataset.k===`set`?(this.sound.start(),this.settings(()=>this.titlePanel(),e)):(n.classList.add(`starting`),this.pre=null,this.sound.start(),requestAnimationFrame(()=>this.hud.later(()=>{this.state===`title`&&n.classList.contains(`starting`)&&this.play()},0))))}))}confirmNew(){let e=this.hud.panel(`<h2>清空進度？</h2><div class="row"><button class="btn main" data-k="no">不要</button><button class="btn" data-k="yes">清空</button></div>`,`dim`);e.querySelector(`[data-k=no]`).addEventListener(`click`,()=>this.titlePanel()),e.querySelector(`[data-k=yes]`).addEventListener(`click`,()=>{ee(),this.begin(0,0,!0)})}toTitle(){this.save(),this.state=`title`,this.hud.fade(1,.4).then(()=>{this.title(),this.titlePanel(),this.hud.fade(0,.8)})}leave(){this.mission?.T&&D.den?this.enterDen():this.toTitle()}async enterDen(e){this.save(),this.hud.closePanel(),await this.dark(.4),await this.need(),await this.visible(),this.den.enter(e),await this.light(.7)}async trip(e,t=0,n=rc()){let r=D.run;if(this.hud.closePanel(),await this.dark(.35),await this.need(),await this.visible(),D.run!==r||t>=tx&&r?.T!==e)return void this.light(.7);if(t>=tx&&ao(e)&&D.run?.T===e&&(D.run.party=this.crew().slice(0,1)),t>=tx||e.type===`floe`&&t>=(e.hard?3:2)){this.den.enter(),this.den.results(e,n),this.light(.7);return}if(this.switching=!0,this.input.enabled=!1,this.clear(),this.warmth=this.sta=this.hp=1,this.food=Math.max(.6,D.food),this.state=`play`,this.stage.trail.clear(),v(),hr.deep=e.mods.includes(`deep`)?.26:0,D.run?.T!==e&&(D.run={T:e,cp:t,stat:{...n},prep:D.prep,party:D.party.slice()}),ao(e)){let n=D.run,r=this.crew().slice(0,1),i=t>0&&e.story===11&&!n.pups&&n.party.length>1?ol(3).map(e=>e.id):n.pups;n.party=r,n.pups=ol(3,r,i).map(e=>e.id)}let i=this.mission=((e,t)=>pi(t)?new fb(e,t):ao(t)?new pb(e,t):t.type===`cub`?new mb(e,t):t.type===`floe`?new hb(e,t):t.type===`sow`?new gb(e,t):t.type===`stand`?new e8(e,t):t.type===`hare`?new r8(e,t):t.type===`elk`?new l6(e,t):t.type===`musk`?new i8(e,t):t.type===`gorge`?new a8(e,t):new o8(e,t))(this,e);this.lead=!0,i.stat={...n},i.start(t),t||e.story||fi[e.type]||i.bury(),this.camYaw=this.player.yaw,this.camPitch=.11,this.camPos.set(0,0,0),this.learned(),this.hud.show(!0),this.stage.trail.update(this.stage.r,this.player.pos.x,this.player.pos.z,0),await this.ready(),await this.visible();let a=this.light(.7);i.step===`chorus`&&await a,this.startPlaying()}async ready(){if(!this.noRender){if(await U(8),await this.cook(),await this.visible(),this.last=0,this.raw){this.raw=!1,this.camera(1/60),this.clearView(1/60),this.stage.prep();for(let e of this.all())e.render(1/60);await U(0),this.ui(),await U(0),await this.stage.thaw(this.player.pos)}await this.visible(),this.draw(1/60)}}raw=!0;switching=!1;visible(){if(this.hidden)return new Promise(e=>this.hud.later(e,0))}async gap(e){e&&!this.noRender&&await new Promise(e=>{requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,90)}),await this.visible()}startPlaying(){this.switching=!1,this.input.enabled=!0,this.input.reset(),this.input.back(),this.last=0,this.save()}redo=!1;retry(){this.chorusProgress();let e=this.mission;this.cineEnd=null,this.redo=!0,e?.T?this.trip(e.T,D.run?.cp||0,D.run?{...rc(),...D.run.stat}:rc()):this.begin(D.m,D.cp)}track(e){let t=this.mission;t?.T&&D.run&&(D.run.cp=e,D.run.stat={...t.stat},this.save())}clinch(){this.mission?.T&&this.track(tx)}crew(e=1){let t=this.mission?.T,n=(D.run?.party||D.party).filter(e=>(tl(e)?.stage||0)>0);for(let t of _c())n.length<e&&!n.includes(t.id)&&n.push(t.id);return n.slice(0,t?.mods.includes(`duo`)?Math.max(1,e):3)}async finish(){let e=this.mission;this.state=`end`,this.hud.show(!1),this.input.reset(),this.den.results(e.T,e.stat)}get keen(){return rl(`keen`,D.run?.party)||D.run?.prep===`nose`}get pals(){return this.mates.filter(e=>e.here&&!e.gone)}note(e){let t=D.book[e];t?t.img||this.snap||this.tried.has(e)||this.state!==`play`||this.cineFn||(this.tried.add(e),this.snap={id:e,t:.5}):ll.find(t=>t.id===e)&&(D.book[e]={d:es()},this.hud.toast(`@book`),this.snap||={id:e,t:.5})}photo(e){e===`@last`&&(this.lastShot=this.env.t);let t=e===`@last`?336:168;return this.shots.take(t,t*4/7,1.75,t=>t.toBlob(t=>{if(!t)return;let n=new FileReader;n.onload=()=>{e===`@last`?(D.last=n.result,C()):D.book[e]&&(D.book[e].img=n.result,C())},n.readAsDataURL(t)},`image/jpeg`,.72))}witness(){let e=this.player.pos,t=this.stage.sky,n=mo(e.x,e.z);n&&ul(n)&&this.note(`r-`+n),t.cur.storm>.6&&this.note(`storm`),t.name===`fog`&&this.note(`fog`),this.mission?.T?.mods.includes(`moon`)&&this.note(`moon`),q.uAurora.value>.5&&t.cur.storm<.2&&this.note(`aurora`),this.rivals.some(t=>!t.gone&&V(t.pos,e)<40)&&this.note(`rival`),this.bear&&!this.bear.away&&this.note(`bear`)}impact(e,t=1,n=!1){this.stopT=n?.1:.06,this.shake=Math.max(this.shake,.3+t*.25),this.kick(n?-7:-4),this.sound.play(`thump`,Math.min(1,.6+t*.3),n?.92:1);let r=`y`in e?e.y:W(e.x,e.z);this.stage.puffs.burst(this.tp.set(e.x,r+.4,e.z),Math.round(12+t*14),2.4+t,.7+t*.35,.7),this.buzz(n?34:18),n&&(this.sta=Math.min(1,this.sta+.16),this.hud.cue(`pounce`,!0),this.note(`nice`))}kick(e){this.punch+=e}buzz(e){if(D.buzz&&!this.noRender&&navigator.userActivation?.hasBeenActive!==!1)try{navigator.vibrate?.(e)}catch{}}free(e){this.warned.delete(e)}stranger(e){let t=new dl(this.env,e);return t.here=!1,t.slot=this.mates.length,this.mates.push(t),t}wonChapter(){this.checkpoint(tx)}reward(e){this.choose([`狼群重聚`,`第一次狩獵`,`到家了`][e],()=>{this.state=`choose`,e===2&&(D.den=!0),this.checkpoint(0,e+1),e===2?this.enterDen(`home`):this.begin(e+1,0)})}async begin(e,t,n=!1){t===tx&&e<3?(this.hud.closePanel(),this.raw&&(this.title(),await this.ready()),await this.visible(),this.reward(e)):(this.hud.closePanel(),n||await this.dark(.35),e>0&&await this.need(),await this.gap(n),this.switching=!0,this.input.enabled=!1,this.timed(`start-clear`,()=>this.clear()),await this.gap(n),D.m=e,D.cp=t,this.warmth=1,this.sta=1,this.hp=1,this.food=Math.max(.5,D.food),this.state=`play`,n||(this.stage.trail.clear(),v()),this.mission=new u6[Math.min(e,u6.length-1)](this),this.lead=!0,this.timed(`start-scene`,()=>this.mission.start(t)),this.camYaw=this.player.yaw,this.camPitch=.11,this.camPos.set(0,0,0),await this.gap(n),this.timed(`start-controls`,()=>{this.learned(),this.hud.show(!0)}),await this.gap(n),this.timed(`start-trail`,()=>this.stage.trail.update(this.stage.r,this.player.pos.x,this.player.pos.z,0)),(!n||this.raw)&&await this.ready(),await this.visible(),this.light(n?.1:.7),this.startPlaying())}measured=new Set;timed(e,t){if(this.measured.has(e))return t();this.measured.add(e);let n=performance.now();t(),performance.measure?.(`wolf:`+e,{start:n})}checkpoint(e,t=D.m){D.m=t,D.cp=e,D.food=this.food,this.save()}chorusProgress(){let e=this.mission;e instanceof fb&&e.step===`chorus`&&D.run&&D.run.T===e.T&&(e.progress(),D.run.stat={...e.stat})}save(){this.chorusProgress(),D.food=this.food,C(),(this.state===`play`||this.state===`den`)&&!this.snap&&!this.noRender&&this.env.t-this.lastShot>20&&(this.snap={id:`@last`,t:this.cineFn?9:2})}lastShot=-99;join(e){let t=this.opening.get(e);return t?(this.opening.delete(e),t.a.visible=!0,t.scent(`mate`)):t=new dl(this.env,mc[e]||fc(tl(e))),t.slot=this.mates.length,this.mates.push(t),t}team(e,t,n,r){this.player.place(t,n,r),e.forEach((e,i)=>{let a=this.join(e),o=r+(i%2?1:-1)*(1.15-(i>>1)*.55),s=2.5+i*.5;a.place(t+Math.sin(o)*s,n+Math.cos(o)*s,r)})}after(e,t){this.timers.push({t:e,f:t})}say(e,t=4.6){this.hud.say(e,t),this.sound.hasVoice&&!this.noRender&&this.sound.speak(e)}use(e){D.used[e]=(D.used[e]||0)+1,D.hands[e]===3&&this.learned()}learned(){this.hud.known(Object.keys(D.hands).filter(e=>D.hands[e]>=3))}once(e,t){this.warned.has(e)||(this.warned.add(e),t())}has(e){return D.traits.includes(e)}cine(e,t,n){this.cineFn=t,this.cineT=0,this.cineDur=e,this.cineEnd=n||null,this.cineSkip=0,this.hud.cine(!0),this.input.calm(),this.player.wantSpeed=0,this.stalk=!1}get inCine(){return!!this.cineFn}tease(){this.after(.5,()=>{this.cineFn&&this.hud.tease(!0)})}pause(){if(this.state!==`play`)return;this.state=`pause`,this.save();let e=(e,t,n)=>`<button class="btn rb hold" data-hold="${e}" aria-label="${t}">${n}<svg class="hr" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" pathLength="100"/></svg></button>`,t=this.hud.panel(`<div class="po">${e(`out`,this.mission?.T?`回巢穴`:`離開`,Z.home)}${e(`re`,`重來`,Z.retry)}<button class="btn rb how" data-k="how" aria-label="操作">${Z.help}</button></div><div class="pv">${this.vols()}</div><button class="pg" data-k="go" aria-label="繼續"><i class="btn main rb xl">${Z.play}</i></button>`,`dim ps`);this.volBind(t),t.querySelector(`[data-k=how]`).addEventListener(`click`,()=>this.hud.reel(this.moves(),()=>{this.state===`pause`&&(this.state=`play`,this.pause())})),t.querySelector(`.pg`).addEventListener(`click`,()=>this.resume()),t.querySelector(`[data-hold=re]`).addEventListener(`held`,()=>{this.buzz(30),this.retry()}),t.querySelector(`[data-hold=out]`).addEventListener(`held`,()=>{this.buzz(30),this.hud.closePanel(),this.leave()})}mapPins=[];homePin=al();putPin(e,t,n,r,i){let a=this.mapPins[e]||={k:t,x:0,z:0};a.k=t,a.x=n.x,a.z=n.z,a.c=r,a.yaw=i}pins(){let e=0;D.den&&this.putPin(e++,`den`,this.homePin);for(let t of this.mates)t.here&&this.putPin(e++,`mate`,t.pos,t.p.color);for(let t of this.pups)t.saved||this.putPin(e++,`mate`,t.pos,`#d9b98a`);for(let t of this.rivals)t.gone||this.putPin(e++,`foe`,t.pos);return this.goal&&this.putPin(e++,`goal`,this.goal),this.putPin(e++,`me`,this.player.pos,void 0,this.player.yaw),this.mapPins.length=e,this.mapPins}openMap(){if(this.state!==`play`)return;this.state=`pause`;let e=this.hud.panel(`<div class="atlas"><button class="x" data-k="go" aria-label="回到雪地"></button></div>`,`dim`),t=mo(this.player.pos.x,this.player.pos.z);e.firstElementChild.prepend(sl(this.stage.forest,null,e=>e===t||ul(e),2.4,this.pins())),e.querySelector(`.x`).innerHTML=Z.close;let n=!1,r=()=>{n=!0},i=()=>{n&&o()},a=e=>{[`m`,`p`,`escape`].includes(e.key.toLowerCase())&&o()},o=()=>{u.abort(),this.shutMap=null,clearInterval(l),this.state===`pause`&&this.resume()},s=0,c=0,l=setInterval(()=>{c>0||this.hidden?s=0:++s>20&&o()},250),u=new AbortController,d={signal:u.signal};e.addEventListener(`pointerdown`,()=>{c++,s=0},d);for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,()=>c=Math.max(0,c-1),d);e.addEventListener(`pointerdown`,r,d),e.addEventListener(`click`,i,d),addEventListener(`keydown`,a,d),this.shutMap=o}resume(){this.hud.closePanel(),this.state=`play`,this.input.reset(),this.input.back(),this.last=0,this.sound.start()}bar(e,t,n,r,i=0,a=1,o=.05){return`<label class="set">${Z[e]}<input type="range" aria-label="${n}" min="${i}" max="${a}" step="${o}" value="${r}" data-r="${t}"></label>`}vols(){return this.bar(`music`,`music`,`配樂`,D.music)+this.bar(`sound`,`fx`,`音效`,D.fx)+(this.sound.hasVoice?this.bar(`talk`,`voice`,`語音`,D.voice):``)}volBind(e){e.querySelectorAll(`[data-r]`).forEach(e=>e.addEventListener(`input`,()=>{D[e.dataset.r]=+e.value,this.sound.vol={music:D.music,fx:D.fx,voice:D.voice},this.sound.setVol(),this.input.sens=D.sens})),e.querySelectorAll(`[data-r]`).forEach(e=>e.addEventListener(`change`,()=>C()))}settings(e,t=!1){let n=this.hud.panel(this.vols()+this.bar(`look`,`sens`,`視角靈敏`,D.sens,.4,2,.1)+`<div class="set">${Z.gem}<div class="seg">${[[`auto`,`自動`],[`low`,`低`],[`mid`,`中`],[`high`,`高`]].map(([e,t])=>`<button data-t="${e}" class="${D.tier===e?`on`:``}">${t}</button>`).join(``)}</div></div><div class="set">${Z.buzz}<div class="seg"><button data-b="1" class="${D.buzz?`on`:``}">開</button><button data-b="" class="${D.buzz?``:`on`}">關</button></div></div><div class="row"><button class="btn rb eco ${D.eco?`on`:``}" data-k="eco" aria-label="省電">${Z.eco}</button><button class="btn main rb" data-k="ok" aria-label="完成">${Z.play}</button>${t?`<button class="btn small" data-k="new">從頭開始</button>`:``}</div>`,`dim sets`);this.volBind(n),n.querySelectorAll(`[data-b]`).forEach(e=>e.addEventListener(`click`,()=>{D.buzz=!!e.dataset.b,this.buzz(25),n.querySelectorAll(`[data-b]`).forEach(t=>t.classList.toggle(`on`,t===e))})),n.querySelectorAll(`[data-t]`).forEach(e=>e.addEventListener(`click`,()=>{D.tier=e.dataset.t,D.autoTier=null,this.pace.reset(),this.setTier(D.tier===`auto`?matchMedia(`(pointer: coarse)`).matches?`mid`:`high`:D.tier),n.querySelectorAll(`[data-t]`).forEach(t=>t.classList.toggle(`on`,t===e)),C()})),n.querySelector(`[data-k=eco]`).addEventListener(`click`,e=>{D.eco=this.pace.eco=!D.eco,this.pace.reset(),this.fit(),e.currentTarget.classList.toggle(`on`,D.eco),C()}),n.querySelector(`[data-k=ok]`).addEventListener(`click`,()=>{C(),e()}),n.querySelector(`[data-k=new]`)?.addEventListener(`click`,()=>{C(),this.confirmNew()})}setTier(e){this.pace.floor=D.tier!==`auto`||e===`low`,this.pace.eco=D.eco,this.stage.prScale=this.pace.scale,this.stage.setTier(e)}choose(e,t){let n=Object.keys(_8).filter(e=>!this.has(e));if(!n.length)return t();this.state=`choose`,this.input.reset(),this.hud.objective(``),this.hud.panel(`<h2>${e}</h2><div class="cards">${n.map(e=>`<button class="card" data-t="${e}">${_8[e].icon}<b>${_8[e].text}</b></button>`).join(``)}</div>`,`dim`).querySelectorAll(`[data-t]`).forEach(e=>e.addEventListener(`click`,()=>{D.traits.push(e.dataset.t),this.sound.play(`chime`,.7),this.hud.closePanel(),this.state=`play`,t(),this.save()}))}fail(e){this.state===`play`&&D.run?.cp!==tx&&(this.coach.wait(15),this.state=`fail`,this.sound.play(`howl2`,.35,.85),this.sound.mood(``),this.player.rig.want.lie=1,this.input.reset(),this.failed(e))}failed(e){let t=this.hud.panel(`<h2>${e}</h2><div class="row"><button class="btn main rb xl" aria-label="重來">${Z.retry}</button><button class="btn rb how" aria-label="操作">${Z.help}</button></div>`,`dim`);t.querySelector(`.main`).addEventListener(`click`,()=>this.retry()),t.querySelector(`.how`).addEventListener(`click`,()=>this.hud.reel(this.moves(),()=>{this.state===`fail`&&this.failed(e)}))}moves(){return this.mission instanceof fb&&this.mission.step===`chorus`?this.mission.action===`pounce`?[`pounce`,`howl`]:[`howl`,`pounce`]:[...new Set([this.hud.asks||this.coach.last,...f1(this.hud.allowed,!!this.bear||!!this.mission?.shove)])].filter(e=>e)}pool=[];all(){return this.gather(this.pool)}gather(e=this.cast){let t=0;e[t++]=this.player;let n=this.put;return t=n(e,t,this.mates),t=n(e,t,this.pups),t=n(e,t,this.rivals),t=n(e,t,this.extra),this.herd&&(t=n(e,t,this.herd.members)),this.bear&&(e[t++]=this.bear),e.length=t,e}put(e,t,n){for(let r=0;r<n.length;r++)e[t++]=n[r];return t}work=0;cast=[];spareTimers=[];tickTimers(e){let t=this.timers;if(t.length){this.timers=this.spareTimers;for(let n of t)n.t-=e,n.t<=0?n.f():this.timers.push(n);t.length=0,this.spareTimers=t}}frame(e){if(this.hidden||this.switching||this.tall.matches)return;let t=this.pace;this.last||=(t.rest(),1),t.calm=this.state===`pause`;let n=t.tick(e);if(n<0)return;if(this.state!==`pause`)this.held=2;else if(this.held--<=0)return;let r=performance.now();if(this.state===`play`||this.state===`den`){let e=t.watch(n,this.work);e&&this.adapt(e===`down`)}let i=Math.min(n,.1);if(i>.05?(this.step(i/2),this.step(i/2)):this.step(i),!this.noRender){let e=this.pre;e&&this.state===`title`&&(this.pre=null,e()),this.draw(i)}this.work=performance.now()-r}held=0;tall=matchMedia(`(orientation:portrait) and (max-width:900px)`);step(e){if(this.switching||this.hidden||this.state!==`play`&&this.state!==`title`&&this.state!==`choose`&&this.state!==`fail`&&this.state!==`end`&&this.state!==`den`)return;this.stopT>0&&(this.stopT-=e);let t=e*this.ts*(this.stopT>0?.07:1);if(this.env.dt=t,this.env.t+=t,this.input.poll(),this.onDebug?.(t),this.state===`play`){if(D.time+=t,this.tickTimers(t),this.input.take(`pause`)&&!this.cineFn){this.pause();return}if(this.input.take(`map`)&&!this.cineFn){this.openMap();return}(this.seeT-=t)<0&&(this.seeT=1,!this.cineFn&&this.mission&&this.mission.t>4&&this.witness())}if(this.weather(t),this.state===`play`){this.control(t),this.survive(t),this.mission?.update(t),this.wild.update(t);{let e=this.state===`play`&&!this.inCine?this.pups.find(ix):null;e?this.hud.lock||=[`carry`,``]:this.hud.lock=null,e&&(this.goal=e.pos,this.hud.objective(``),this.hud.hand(V(e.pos,this.player.pos)<3.6?`pounce`:`soft`))}this.stuck(t)}else this.player.wantSpeed=0,this.state===`title`?this.idle(t):this.state===`den`&&this.den.tick(t);this.think(t);for(let e of this.gather())e.update(t)&&e===this.player&&this.mission?.onLand();this.ice(t),this.carrying&&this.hold(this.carrying)}idle(e){let t=this.mates[this.mates.length-1];if(t&&t.look(this.stage.cam.position),this.idleT-=e,this.idleT<0){this.idleT=x(15,22),this.player.howl(4.2),this.sound.howl(this.player,.55),this.after(0,()=>0);let e=this.mates[this.mates.length>1?0:9];e&&this.hud.later(()=>{this.state===`title`&&(e.howl(3),this.sound.howl(e,.35))},1700)}}lull=0;still=!1;weather(e){let t=this.gust,n=this.stage.sky.cur,r=q.uWind.value,i=this.env.t;this.windNow.x=Y(this.windNow.x,this.wind.x,.7,e),this.windNow.z=Y(this.windNow.z,this.wind.z,.7,e);let a=1+Math.sin(i*.37)*.18+Math.sin(i*.91+1)*.12+t*4.2;r.set(this.windNow.x*a,0,this.windNow.z*a),this.stage.snow.amount.value=Y(this.stage.snow.amount.value,z(this.snowAmt*(1-this.lull*.45)+t*.7*(1-q.uThaw.value.x),0,1),.8,e),q.uShake.value.z=Math.max(0,q.uShake.value.z-e*.8);let o=this.still||this.bear&&!this.bear.away?1:0;this.lull=Y(this.lull,o,1.6,e),q.uFog.value.x=n.fog*(1-this.lull*.58)+t*.02+this.white,q.uFog.value.z=Math.max(n.storm,t*.8);let s=Math.max(n.storm,t);this.sound.loop(`blizzard`,s*.75,.8),this.sound.loop(`wind`,.28+Math.min(.4,a*.1),1.5),this.sound.loop(`forest`,n.storm?0:.35,2);let c=os(this.player.pos.x,this.player.pos.z),l=q.uThaw.value.x;this.sound.loop(`river`,z(1-c/(28+l*22),0,1)*(.5+l*.5)*(1-s),1),this.sound.loop(`birds`,l>.3&&!n.moon&&s<.2?.34*l:0,2.5)}control(e){if(this.mission?.step===`chorus`){this.input.lookX=this.input.lookY=0;return}let t=this.input,n=this.player,r=n.rig,i=!this.cineFn;this.howlCd-=e;let a=i?t.mag:0;this.camYaw=P(this.camYaw-t.lookX*.0042*t.sens),this.camPitch=z(this.camPitch+t.lookY*.0034*t.sens,-.18,.95),Math.abs(t.lookX)+Math.abs(t.lookY)>.5?(this.lookIdle=0,i&&n.stun<=0&&!n.airborne&&(this.looked+=Math.abs(t.lookX)+Math.abs(t.lookY))):this.lookIdle+=e,t.lookX=t.lookY=0,t.take(`stalk`)&&i&&(this.coach.tap(`stalk`),this.stalk=!this.stalk),a>1.18&&(this.stalk=!1),this.sniffT=i&&t.scent?1.7:i?this.sniffT-e:0;let o=this.sniffT>0,s=this.scentT;this.hud.sniff(o&&this.scentT<1.1),this.scentT=o?this.scentT+e:0,o&&!s&&this.sound.play(`sniff`,.5),q.uScent.value=Y(q.uScent.value,+!!o,o?5:3,e),this.stage.scent.range=(this.has(`nose`)?140:95)+el(`east`)*35+(this.keen&&this.mission?.T?25:0)+(this.stage.sky.name===`fog`?30:0);let c=((this.has(`legs`)?11.9:11.1)+el(`gorge`)*.6+this.adrenaline*.7)*(this.food<.08?.8:1),l=a<=0?0:a<.5?.5+a*1.9:a<=1.18?T(1.45,6.6,z((a-.5)/.42,0,1)):c,u=a>1.18&&this.sta>.03&&!this.tired;a>1.18&&!u&&(l=5.2),this.stalk&&(l=Math.min(l,1.75)),o&&t.scent&&(l=Math.min(l,4.4)),this.carrying&&(l=Math.min(l,3.4)),this.mission?.approach&&(l=Math.min(l,1.45)),this.huddle&&a>.2&&(this.stalk=!1),(n.stun>0||this.sunk>0)&&(l=0),n.howlT>0&&(l=0);let d=this.mission?.pace??4.6;if(this.helpT>0&&i&&a<.05&&this.mission?.T&&(ao(this.mission.T)||this.mission.T.type===`hare`&&this.mission.step===`chase`)&&(this.stalk=!1),this.peekT>0&&i){this.peekT-=e;let t=this.toward();t!==null&&(this.camYaw=P(this.camYaw+P(t-this.camYaw)*(1-Math.exp(-e*1.8))))}if(this.helpT>0&&a<.05&&i&&!this.mission?.halt&&(!this.stalk||d<2)&&!o&&n.howlT<=0&&n.stun<=0&&this.sunk<=0){let t=this.toward();t!==null&&(n.wantYaw=t,l=this.carrying?Math.min(d,3.4):d,this.moved+=n.speed*e,this.lookIdle=9,this.camYaw=P(this.camYaw+P(t-this.camYaw)*(1-Math.exp(-e*1.2))))}a>.05&&(n.wantYaw=this.camYaw-Math.atan2(t.mx,t.my),this.moved+=n.speed*e),i&&(n.wantSpeed=l);let f=!1;if(u&&n.speed>7){for(let e of this.mates)if(e.here&&e.speed>6&&V(e.pos,n.pos)<3.1){f=!0;break}}this.side=Y(this.side,+!!f,3,e),this.side>.8?(this.sideT+=e,this.sideT>1.6&&this.note(`side`)):this.sideT=0;let p=this.mission?.T?D.run?.prep:``,m=(this.has(`legs`)?.6:1)*(1-el(`tundra`)*.2)*(1-this.side*.35)*(1-this.adrenaline*.62)*(p===`full`?.8:1);this.sta=z(this.sta+e*(u&&n.speed>6?-.078*m*(1+(1-n.slow)*1.4):(n.speed>4?.045:.13)*(1+el(`pine`)*.35)),0,.45+.55*z(this.food*3,0,1)),this.sta<=.03&&(this.tired=!0),this.sta>.28&&(this.tired=!1),n.sta=this.sta,i&&(r.want.crouch=Y(r.want.crouch,this.stalk&&!this.huddle?1:0,9,e),r.headLow=Y(r.headLow,o?1:this.stalk?.5:0,5,e),r.want.feed=Y(r.want.feed,o&&n.speed<.6?.55:0,5,e)),this.hud.stalkOn(this.stalk),t.take(`howl`)&&i&&(this.coach.tap(`howl`),this.mission?.takeHowl()||this.howl());let h=t.takeOrder();if(h&&i&&(this.coach.tap(h),this.command(h)),t.take(`pounce`)&&i){let e=this.mission;this.coach.tap(`pounce`),e?.act()?e.onAct():e?.canDig()?e.dig():this.pounce()}let g=this.crumbs[this.crumbs.length-1];(!g||V(g,n.pos)>.7)&&(this.crumbs.push({x:n.pos.x,z:n.pos.z}),this.crumbs.length>60&&this.crumbs.shift())}tired=!1;howl(){if(this.howlCd>0||this.player.howlT>0||this.player.airborne)return;this.coach.did(`howl`),this.howlCd=5.5,this.howled++,this.mission&&this.mission.stat.howl++,this.stalk=!1,this.player.howl(3.3),this.sound.howl(this.player,.95);let e=this.mates.filter(e=>e.here&&V(e.pos,this.player.pos)<90);e.forEach((e,t)=>this.after(.9+t*.55+x(.3),()=>{e.howl(2.4),this.sound.howl(e,.7),!this.bear&&!this.mission?.prey().length&&e.command(`follow`)})),this.mission?.onHowl(e.filter(e=>V(e.pos,this.player.pos)<26).length),this.herd&&this.herd.state===`calm`&&this.herd.active&&V(this.herd.center,this.player.pos)<110&&(this.herd.alert=Math.min(1,this.herd.alert+.75),this.herd.source={x:this.player.pos.x,z:this.player.pos.z})}command(e,t=!1){this.mates.length&&(!t&&this.mission?.wantsOrder(e)&&(this.coach.did(e),this.use(e)),this.lastOrder=e,this.orders++,this.mates.forEach(t=>t.command(e)),this.sound.play(`bark`,.55,x(.95,1.05)),this.player.rig.jaw=.8,this.hud.label(9,co.w/2,co.h*.74,`@`+e,`go`),this.after(.9,()=>this.hud.label(9,0,0,``)),this.mission?.onOrder(e))}sweet(e){let t=this.player.pos;return V(e.pos,t)<5.4&&this.facing(e.pos,1.15)&&Math.abs(P(Math.atan2(t.x-e.pos.x,t.z-e.pos.z)-e.yaw))>(e.kind===`bear`?1.15:.85)}ripe(){let e=this.mission?.pounceHint();if(e!=null)return e;let t=this.player.pos,n=this.bear,r=this.target;return!!this.mission?.prey().some(e=>V(e.pos,t)<4.5)||!!(r&&r.alive&&r.known&&this.sweet(r))||!!(n&&!n.away&&this.sweet(n))||this.wild.prey().some(e=>V(e.pos,t)<4.5)}facing(e,t){let n=Math.atan2(e.x-this.player.pos.x,e.z-this.player.pos.z);return Math.abs(P(n-this.player.yaw))<t}pounce(){let e=this.player;if(e.airborne||e.stun>0||this.sunk>0)return;if(this.carrying)return this.drop();let t=this.pups.find(t=>t.inWater>0&&V(t.pos,e.pos)<3.6)||(this.actKind===`carry`?this.pups.find(t=>!t.carried&&!t.saved&&V(t.pos,e.pos)<1.9):null);if(t)return this.grab(t);if(this.sta<.08)return;this.pounced++,this.stalk=!1,this.sta=Math.max(0,this.sta-.13),this.sound.play(`whoosh`,.45,x(.95,1.1));let n=this.input.mag>.1||this.stall<4?null:this.toward(),r=this.input.mag>.1?e.wantYaw:n??e.yaw,i=z(3+e.speed*.24,3.4,5.6),a=this.bear,o=[...this.herd?.members.filter(e=>e.alive)||[],...a&&!a.away?[a]:[],...this.rivals.filter(e=>!e.leave),...this.mission?.prey()||[],...this.wild.prey()],s=null,c=5.4+e.speed*.22;for(let t of o){let n=V(t.pos,e.pos);n<c&&this.facing(t.pos,1.15)&&(c=n,s=t)}if(s){let t=Math.abs(P(Math.atan2(e.pos.x-s.pos.x,e.pos.z-s.pos.z)-s.yaw)),n=s.kind===`hare`?!!s.open:e.speed>5.5&&c>2.6&&c<5.2&&t>1.7,a=s.pos.x+Math.sin(s.yaw)*s.speed*.35,o=s.pos.z+Math.cos(s.yaw)*s.speed*.35;r=Math.atan2(a-e.pos.x,o-e.pos.z),i=z(B(a-e.pos.x,o-e.pos.z)-.7,1.2,5.4),this.after(.4,()=>this.land(s,n))}else this.after(.56,()=>this.vole());e.leap(r,i)}land(e,t=!1){let n=this.player,r=e.kind===`bear`||e.kind===`musk`?3:2.3,i=!!this.mission?.prey().includes(e);if(!e.alive||V(e.pos,n.pos)>r+.6&&e.kind!==`hare`)return;let a=Math.abs(P(Math.atan2(n.pos.x-e.pos.x,n.pos.z-e.pos.z)-e.yaw)),o=()=>this.coach.did(`pounce`);if(i){this.mission.struck(e,a,t);return}if(this.wild.struck(e,t))return;let s=e.kind===`deer`||e.kind===`stag`?e.weak&&a>=.85:a>1.15;this.impact(e.pos,e.kind===`bear`?1.2:.8,t&&s),t&&s&&this.mission&&this.mission.stat.nice++,e.kind===`bear`?a>1.15?(o(),e.nip(n,.062),n.shoveX=Math.sin(n.yaw+2.6)*5,n.shoveZ=Math.cos(n.yaw+2.6)*5,this.mission?.onHit(e,!0)):this.hit(.22,`round`):e instanceof uc?(o(),e.stun=.7,e.shoveX=Math.sin(n.yaw)*6,e.shoveZ=Math.cos(n.yaw)*6,this.sound.at(`yelp`,e.pos,.6),this.mission?.onHit(e,!0)):a<.85?this.onKick(n,e):e.weak?(o(),e.hits++,e.sta=Math.max(0,e.sta-.3),this.sound.at(`snort`,e.pos,.8,.9),this.mission?.onHit(e,!0)):(n.stun=.8,n.shoveX=Math.sin(n.yaw+2.6)*6,n.shoveZ=Math.cos(n.yaw+2.6)*6,this.hud.cue(`eye`),this.mission?.onHit(e,!1))}hit(e,t=``){this.hurtT>5.2&&e<.5||(this.mission&&this.mission.stat.hurt++,this.buzz(60),this.stopT=.05,this.hp=Math.max(0,this.hp-e),this.hurtT=6,this.shake=.7,this.sound.play(`yelp`,.55,.85),t&&this.hud.cue(t),t===`dodge`&&this.coach.wait(12,`dodge`),this.hp<=0&&this.fail(`頭狼倒下了`))}onKick(e,t){let n=Math.atan2(e.pos.x-t.pos.x,e.pos.z-t.pos.z);e.stun=1.1,e.shoveX=Math.sin(n)*8,e.shoveZ=Math.cos(n)*8,this.sound.at(`thump`,e.pos,.9),e===this.player?this.hit(.2,`round`):(this.mission&&this.mission.stat.mate++,this.sound.at(`yelp`,e.pos,.6),e.sta=Math.max(0,e.sta-.2))}grab(e){this.coach.did(`carry`),this.carrying=e,e.carried=!0,e.inWater=0,e.rig.sink=0,this.sound.play(`pupcry`,.5),this.stage.puffs.burst(e.pos,8,1.6,.5,.5),this.mission?.onGrab(e)}drop(){let e=this.carrying;if(!e)return;let t=this.player;this.carrying=null,e.carried=!1,e.place(t.pos.x+Math.sin(t.yaw)*.9,t.pos.z+Math.cos(t.yaw)*.9,t.yaw),e.stress=0,e.rig.want.air=0,e.rig.airY=0,e.rig.want.shake=1,this.after(.8,()=>e.rig.want.shake=0)}hold(e){let t=this.player.rig.mouth,n=this.player.pos,r=this.player.yaw;B(t.x-n.x,t.z-n.z)>3&&t.set(n.x+Math.sin(r)*.9,n.y+.7,n.z+Math.cos(r)*.9),e.rig.yaw=r+1.35,e.pos.x=t.x+Math.sin(r)*.04,e.pos.z=t.z+Math.cos(r)*.04,e.rig.airY=Math.max(.02,t.y-.72*e.rig.scale+.16-this.env.ground(e.pos.x,e.pos.z)),e.rig.want.air=.55,e.rig.speed=0}survive(e){if(D.run?.cp===tx)return;let t=this.stage.sky.cur,n=this.player,r=Math.max(t.storm,this.gust*.8),i=t.moon,a=z(this.stage.forest.shelter(n.pos.x,n.pos.z),0,1);this.sheltered=a;let o=this.mission?.T,s=+!!o?.mods.includes(`cold`),c=o?D.run?.prep:``,l=(this.has(`coat`)?.6:1)*(1-el(`home`)*.25)*(c===`warm`?.7:1),u=0,d=!1;for(let e of this.mates)V(e.pos,n.pos)<2.4&&u++,e.here&&!e.gone&&(d=!0);this.huddle=this.stalk&&n.speed<.3&&r+i+s>.3&&d&&!!this.mission?.cozy()&&!(this.bear&&!this.bear.away)&&!this.herd?.active,n.rig.want.lie=Y(n.rig.want.lie,this.huddle||this.mission?.lying?1:0,4,e);let f=s?-.004*l*(1-a*.5):r<.2&&!i?.012:-.0022*i*l;f-=r*.0135*(1-a*.8)*l,n.speed>4&&(f+=.0025),this.huddle&&(f+=(.03+u*.022+a*.02)*(o&&rl(`warm`,D.run?.party)?1.5:1)),this.warmth=z(this.warmth+f*e,0,1),n.swim&&(this.warmth=Math.max(Math.min(this.warmth,.08),this.warmth-e*.03)),this.food=z(this.food-e*(8e-4+(n.speed>8?.0012:0)+(this.warmth<.3?8e-4:0)),0,1),this.hurtT=Math.max(0,this.hurtT-e),this.hurtT<=0&&(this.hp=Math.min(1,this.hp+e*.03)),this.food<=0&&(this.hp=Math.max(.15,this.hp-e*.04)),this.warmth<.3&&this.once(`cold`,()=>{this.hud.cue(`shelter`),this.after(25,()=>this.warned.delete(`cold`))}),this.food<.15&&this.once(`hungry`,()=>this.hud.cue(`meat`)),this.warmth<=0&&this.fail(`頭狼失溫了`)}sheltered=0;ice(e){let t=this.stage.terrain.uIce.uCrack.value;if(q.uThaw.value.y>.5){t.z=this.stress=this.brittle=0;return}let n=0,r=0,i=0;for(let t of this.holes)t.t+=e;if(this.state===`play`)for(let t=-1;t<this.pups.length;t++){let a=t<0?this.player:this.pups[t],o=a===this.player;if(!o&&(a.carried||a.inWater>0))continue;let s=mt(a.pos.x,a.pos.z),c=o?this.stress:a.stress,l=o?this.carrying?1.3:1:.3;c=z(c+e*(s<.8?(1-s)*l*(1-el(`ford`)*.3)*(.07+(a.speed/5)**1.5*.5):-.28),0,1.05);let u=o?this.stress:a.stress;for(let e of ex)u<e&&c>=e&&this.sound.at(`icecrack`,a.pos,.5+e*.5,x(.9,1.1));o?this.stress=c:a.stress=c,c>n&&(n=c,r=a.pos.x,i=a.pos.z),c<.05&&s>.8&&o&&os(a.pos.x,a.pos.z)>-20&&(this.safeSpot.x=a.pos.x,this.safeSpot.z=a.pos.z),c>=1&&(o?this.sink():this.pupFall(a)),o&&c>.45&&this.once(`thin`,()=>{this.hud.cue(`crack`),this.after(20,()=>this.warned.delete(`thin`))})}if(this.state===`play`){let t=this.player,a=os(t.pos.x,t.pos.z)<-.5&&!t.airborne&&t.speed>3.2;this.brittle=z(this.brittle+e*(a?.9:-.55),0,.6),this.snapT-=e,a&&this.brittle>.15&&this.snapT<0&&(this.snapT=x(.5,.8),this.sound.at(`icecrack`,t.pos,.45+this.brittle*.6,x(.95,1.2)),this.buzz(12),this.stage.puffs.burst(t.pos,3,1.2,.35,.4)),this.brittle>n&&(n=this.brittle,r=t.pos.x,i=t.pos.z)}if(n>.08?(B(t.x-r,t.y-i)>2.2&&n>.1&&(t.x=r,t.y=i),t.z=Y(t.z,n,6,e)):t.z=Y(t.z,0,.5,e),this.sunk>0){this.sunk-=e;let t=this.player;t.rig.sink=.42,t.rig.want.brace=1,Math.random()<e*6&&this.stage.puffs.burst(t.pos,2,1.4,.5,.4),this.sunk<=0&&(t.rig.want.brace=0,t.place(this.safeSpot.x,this.safeSpot.z,t.yaw),t.rig.want.shake=1,this.after(1,()=>t.rig.want.shake=0),this.stress=0)}for(let t of this.pups)t.inWater>0&&(t.inWater-=e,t.rig.sink=.16+Math.sin(this.env.t*5)*.03,t.rig.want.air=.5,Math.random()<e*1.4&&this.sound.at(`pupcry`,t.pos,.9,x(.95,1.15)),Math.random()<e*4&&this.stage.puffs.burst(t.pos,2,1.1,.35,.4),t.inWater<=0&&this.fail(`沒拉住${t.name}`));for(let e of this.pups)e.cold>=1&&this.fail(`${e.name}凍僵了`)}brittle=0;snapT=0;hole(e,t,n){this.holes.push({x:e,z:t,r:n,t:0}),this.holes.length>6&&this.holes.shift(),this.syncHoles(),this.sound.at(`icebreak`,{x:e,z:t},1),this.shake=.5}syncHoles(){let e=this.stage?.terrain.uIce.uHoles.value;if(e)for(let t=0;t<6;t++){let n=this.holes[t];e[t].set(n?.x||0,n?.z||0,n?.r||0,0)}}sink(){let e=this.player;this.hole(e.pos.x,e.pos.z,1.25),this.sunk=1.7,this.stress=0,e.speed&&(e.rig.speed=0),this.warmth=Math.max(.02,this.warmth-(this.has(`coat`)?.2:.32)),this.hit(.12,`crack`),this.carrying&&this.drop()}pupFall(e){e.stress=0,e.inWater=this.coach.fresh(`carry`)?15:9,e.speed&&(e.rig.speed=0),e.play=0,this.hole(e.pos.x,e.pos.z,.85),e.wantSpeed=0,this.mission?.onPupFall(e)}near4=[];adults=[];eyes=[];mind=null;pupMind=null;think(e){let t=this.bear;if(this.state!==`play`&&this.state!==`choose`){for(let e of this.mates)e.wantSpeed=0;return}let n=this.near4,r=this.adults;n.length=r.length=0,r.push(this.player);for(let e of this.mates)r.push(e),e.here&&n.push(e);let i=this.mission?.T?.type===`musk`&&this.mission.step===`ring`&&this.lastOrder===`drive`;if(this.mates.length){let r=this.mind||={leader:this.player,mates:n,herd:null,target:null,bear:null,crumbs:[],stalk:!1,huddle:!1,hold:!1};r.leader=this.player,r.herd=this.herd,r.target=this.target,r.bear=t,r.crumbs=this.crumbs,r.stalk=this.stalk,r.huddle=this.huddle;for(let t of this.mates)t.here&&!t.gone&&t.think(e,r,i)}if(this.pups.length){let t=this.pupMind||={leader:this.player,adults:r,crumbs:[],slot:0,gust:0,calm:!0};t.leader=this.player,t.crumbs=this.crumbs,t.gust=this.gust,t.calm=this.stage.sky.cur.storm<.3;for(let n=0;n<this.pups.length;n++)this.pups[n].saved||(t.slot=n,this.pups[n].think(e,t))}if(this.herd){let t=this.eyes;for(let e=0;e<=n.length;e++){let r=e?n[e-1]:this.player,i=t[e]||={w:r,stealth:0};i.w=r,i.stealth=e?n[e-1].hidden*.95:Math.min(1,this.player.rig.want.crouch*.92+(this.sheltered>.5?.1:0)+el(`meadow`)*.12)}t.length=n.length+1,this.herd.update(e,t)}t&&t.think(e,r)}coax=0;coach=new d1(this);get looking(){return this.lookIdle<.3}stall=0;near=1e9;helpT=0;stallStep=``;stallFeat=-1;peekT=0;helped=!1;goalKey=``;goalFar=0;goalAt={x:0,z:0};get guiding(){return this.helpT>0}stuck(e){let t=this.mission,n=this.hud,r=this.coach;if(!t||this.state!==`play`)return;if(t.step===`chorus`){n.coax(n.asks);return}if(this.duel){this.helpT=this.stall=0,n.auto(!1),n.coax(r.tick(e));return}let i=this.player,a=t.lead(),o=t.feat;if((this.cineFn||t.step!==this.stallStep||o!==this.stallFeat||this.hurtT>5)&&(this.stallStep=t.step,this.stallFeat=o,this.stall=0,this.near=1e9),a){let e=V(a,i.pos);e<this.near-3?(this.near=e,this.helpT<=0&&(this.stall=Math.max(0,this.stall-6))):e>this.near+14&&(this.near=e)}this.stall+=e;let s=this.stall>16?3:this.stall>10?2:+(this.stall>5);if(this.coax=s,t.rest&&!n.asks){r.tick(e,a),r.key=r.shown=``,this.helpT=0,n.auto(!1),n.coax(``);return}let c=r.tick(e,a),l=n.asks||c,u=a&&V(a,i.pos)>(l===`move`||l===`soft`||!l?1.25:9),d=r.key=l===`move`&&t.shieldingPup?`shield`:l===`scent`&&t.T&&ao(t.T)?`trailSniff`:l===`pounce`?t.skill():l===`stalk`&&t.step===`hide`?`hide`:/^(left|right)$/.test(l)?`dodge`:l,f=r.owes(`move`)||r.owes(d)&&!!d;if(l&&!this.cineFn&&!t.rest&&(r.wait(e),d!==`move`&&r.wait(e,`move`)),n.coax(c),this.cineFn||i.stun>0||i.airborne){this.helpT=0,n.auto(!1);return}let p=this.input.mag<.1;(f||!p)&&(this.helpT=0);let m=!!d&&r.fresh(d)&&!r.owes(d);f||s<3&&this.helpT<=0&&!m?this.helpT=0:this.helpT>0&&t.halt||(u&&t.escort&&p&&(this.helpT>0||this.helped||!nx.test(n.asks))?(this.helpT=this.helpT<=0?4.5:this.helpT-e,this.helpT<=.05&&(this.helpT=0,this.stall=9,this.helped=!1)):(this.helpT=0,this.stall>(m?6:18)&&!(l===`stalk`&&this.stalk)&&this.act1(l)&&(this.stall=m?3:8,this.helped=!0))),n.auto(this.helpT>0&&i.wantSpeed>0)}act1(e){let t=this.input;if(e===`howl`||e===`pounce`||e===`stalk`)t.pressed.add(e);else if(e===`scent`){if(t.manualScent)return!1;t.autoScent=!0,this.after(1.5,()=>t.autoScent=!1)}else if(e===`flank`||e===`drive`||e===`follow`||e===`ambush`)return this.hud.press(e),this.command(e,!0),!0;else if(e===`look`)this.peekT=2.4;else return!1;return this.hud.press(e),this.coach.lend(e===`scent`?3.4:1.2),!0}toward(){let e=this.mission?.lead();return e?Math.atan2(e.x-this.player.pos.x,e.z-this.player.pos.z):null}voleT=0;voleN=0;vole(){let e=this.player;this.state!==`play`||this.env.t<this.voleT||q.uThaw.value.x>.1||os(e.pos.x,e.pos.z)<3||this.bear||this.duel||++this.voleN<2||(this.voleN=0,this.voleT=this.env.t+18,this.food=Math.min(1,this.food+.04),this.sta=Math.min(1,this.sta+.12),this.stage.puffs.burst(e.rig.mouth,14,2,.5,.6),this.sound.play(`chime`,.4,1.35),this.buzz(20),e.rig.want.feed=.8,this.after(.55,()=>e.rig.want.feed=0),this.hud.cue(`meat`,!0))}cut=!1;clearView(e){let t=this.stage.cam.position,n=this.player.pos,r=this.state===`play`&&!this.cineFn||this.state===`pause`,i=n.x-t.x,a=n.z-t.z,o=B(i,a)||1;for(let n=this.mates.length+this.pups.length-1;n>=0;n--){let s=this.mates[n]||this.pups[n-this.mates.length],c=1,l=s.a.veil;if(r&&s!==this.carrying){let e=s.pos.x-t.x,n=s.pos.z-t.z,r=(e*i+n*a)/o,l=Math.abs(e*a-n*i)/o,u=B(e,n);c=z((u-1.9)/1.1,0,1),r>-.4&&r<o-.7&&(c=Math.min(c,z((l-.45)/.7,0,1)))}(l?c>.75:c<.4)&&(s.a.veil=!l),s.a.fade=this.cut===r?z(s.a.fade+(s.a.veil?-e:e)*7,0,1):+!s.a.veil}this.cut=r}draw(e){this.state===`pause`&&(e=0),this.camera(e),this.clearView(e),this.stage.prep();for(let t of this.gather())t.render(e);this.ui(),this.stage.render(this.state===`pause`?0:e*this.ts*(this.stopT>0?.2:1),this.player.pos),this.snap&&(this.snap.t-=e)<0&&(this.photo(this.snap.id)?this.snap=null:this.snap.t=.3)}tags=[];tn=0;mark(e,t,n,r){let i=this.tags[this.tn]||={p:e,y:t,t:n,c:r};i.p=e,i.y=t,i.t=n,i.c=r,this.tn++}tagged(e){for(let t=0;t<this.tn;t++){let n=this.tags[t];if(V(n.p,e)<4&&this.proj(n.p.x,W(n.p.x,n.p.z)+n.y,n.p.z,this.screen).on)return!0}return!1}lift=0;evade(e){let t=P(Math.atan2(e.x-this.player.pos.x,e.z-this.player.pos.z)-this.camYaw)>0?`right`:`left`;return this.hud.cue(t),this.coach.wait(6,`dodge`),t}flank=1;grip=0;shotCamera={pos:this.camPos,look:this.camLook,fov:52};camera(e){let t=this.player,n=t.rig,r=this.stage.cam,i=this.shotCamera;if(i.fov=52,this.state===`title`){let e=this.env.t,n=3.02+Math.sin(e*.07)*.1,r=2.75+Math.sin(e*.05)*.15;i.pos.set(t.pos.x+Math.sin(n)*r,0,t.pos.z+Math.cos(n)*r),i.pos.y=Math.max(W(i.pos.x,i.pos.z)+.3,t.pos.y+.42);let a=n+Math.PI/2;i.look.set(t.pos.x-Math.sin(a)*.72,t.pos.y+.92,t.pos.z-Math.cos(a)*.72),i.fov=44}else if(this.state===`den`)this.den.camera(i);else if(this.cineFn){this.cineT+=e*(this.cineSkip||1);let t=z(this.cineT/this.cineDur,0,1);if(this.cineFn(this.cineT,t,i),i.pos.y=Math.max(i.pos.y,W(i.pos.x,i.pos.z)+.25),t>=1){let e=this.cineEnd;this.lead=!1,this.cineFn=null,this.cineEnd=null,this.hud.cine(!1),this.camYaw=Math.atan2(i.look.x-i.pos.x,i.look.z-i.pos.z),this.camPitch=.11,e?.()}}else{let n=z((t.speed-4)/7,0,1),r=this.bear&&!this.bear.away?this.bear:null,a=!!r&&V(r.pos,t.pos)<17&&(r.state===`warn`||r.charging&&Math.abs(P(Math.atan2(t.pos.x-r.pos.x,t.pos.z-r.pos.z)-r.yaw))<1.5);this.grip=Y(this.grip,+!!a,a?6:1.4,e),this.hud.duck(a);let o=this.bear&&!this.bear.away&&V(this.bear.pos,t.pos)<46?this.bear.pos:this.stage.look2,s=o&&(this.bear||this.target?.atBay||this.duel)?P(Math.atan2(o.x-t.pos.x,o.z-t.pos.z)-this.camYaw):0;if(s&&this.lookIdle>(a?.12:r?.4:.9)){s*this.flank<-.3&&(this.flank=-this.flank);let n=.23+z(1.1-V(o,t.pos)/10,0,.8)*.16,r=s*this.flank,i=(r>n+.17?r-n-.17:r<n?r-n:0)*this.flank;i&&(this.camYaw=P(this.camYaw+Math.sign(i)*Math.min(Math.abs(i)*(1-Math.exp(-e*(3+this.grip*4))),e*(2.4+this.grip*2)))),this.camPitch=Y(this.camPitch,.1+this.grip*.07,.6+this.grip*3,e)}else if(this.lookIdle>1.1&&t.speed>.7&&this.input.mag>.1){let r=P(t.yaw-this.camYaw),i=this.mission,a=i&&(i.guide||this.coax)&&i.gaze&&!this.stalk?i.lead():null,o=a&&V(a,t.pos)>6?P(Math.atan2(a.x-t.pos.x,a.z-t.pos.z)-this.camYaw):0,s=Math.abs(o)>.22;Math.abs(r)<2.6&&(this.camYaw=P(this.camYaw+r*(s?.4:1)*(1-Math.exp(-e*(.55+n*.9))))),s&&(this.camYaw=P(this.camYaw+Math.sign(o)*Math.min(Math.abs(o)-.22,e*(this.coax?1.25:.7)))),this.camPitch=Y(this.camPitch,.1+(this.stalk?.04:0),.5,e)}let c=this.bear&&!this.bear.away?.9:this.target?.atBay?.5:0,l=Y(this.camDist,(this.stalk?3.2:3.75)+n*.9+c+this.grip*1.5,3,e);this.camDist=l;let u=Math.cos(this.camPitch),d=Math.sin(this.camYaw),f=Math.cos(this.camYaw),p=t.pos.x-f*.28,m=t.pos.z+d*.28,h=t.pos.y+(this.huddle?.55:this.stalk?.72:.92)+t.rig.airY*.5,g=e=>this.stage.forest.sight(p,h,m,-Math.sin(e)*u*l,Math.sin(this.camPitch)*l,-Math.cos(e)*u*l,.36),_=g(this.camYaw);if(_<.7&&this.lookIdle>.35)for(let t of[.5,1.1]){let n=g(this.camYaw+t),r=g(this.camYaw-t);if(!(Math.max(n,r)<_+.12)){this.camYaw=P(this.camYaw+(n>=r?1:-1)*e*1.7);break}}for(let e=0;e<5&&_>.42;e++){let e=l*_*u;if(W(p-d*e,m-f*e)+.34<=h+Math.sin(Math.max(this.camPitch,.42))*l*_+.22)break;_*=.84}let v=this.tp.set(p-d*u*l*_,h+Math.sin(this.camPitch)*l*_+.22,m-f*u*l*_),y=W(v.x,v.z)+.34;v.y<y&&(v.y=y);let b=this.camPos.distanceToSquared(v)>400;if(b)this.camPos.copy(v);else{let t=1-Math.exp(-e*13);this.camPos.x+=(v.x-this.camPos.x)*t,this.camPos.z+=(v.z-this.camPos.z)*t,this.camPos.y+=(v.y-this.camPos.y)*(1-Math.exp(-e*8))}let x=z((W(p+d*9,m+f*9)-t.pos.y)/9,0,.5)*2.1,S=this.tp.set(p+d*.9,h+(this.lift=Y(this.lift,x,3,e)),m+f*.9);b?this.camLook.copy(S):this.camLook.lerp(S,1-Math.exp(-e*16)),i.fov=54+n*9-(this.stalk?4:0)-q.uScent.value*3}this.punch=Y(this.punch,0,7,e),this.fov=this.cineFn||this.state===`title`||this.state===`den`?i.fov:Y(this.fov,i.fov+this.side*3+this.adrenaline*4,4,e),r.position.copy(this.camPos);let a=this.shake=Math.max(0,this.shake-e*1.7);if(a>0){let e=a*a*.09,t=this.env.t;r.position.x+=Math.sin(t*61)*e,r.position.y+=Math.sin(t*53+1)*e}r.lookAt(this.camLook);let o=co.w/co.h,s=this.fov+this.punch;r.fov=o<1.5?s*Math.min(1.35,1.5/o):s,r.updateProjectionMatrix(),n.lookW=n.lookW,this.sound.ear.copy(r.position),this.sound.right.set(1,0,0).applyQuaternion(r.quaternion)}get duel(){return this.mission?.step===`duel`}screen={x:0,y:0,on:!1,behind:!1};headScreen={...this.screen};proj(e,t,n,r={...this.screen}){let i=this.tp.set(e,t,n).project(this.stage.cam);return r.x=(i.x*.5+.5)*co.w,r.y=(-i.y*.5+.5)*co.h,r.behind=i.z>1,r.on=!r.behind&&Math.abs(i.x)<.94&&Math.abs(i.y)<.9,r}trouble=0;alerts=[];alertAt(e,t,n,r,i){let a=this.alerts[e]||={name:t,color:n,sta:r,here:!0,hurt:i};a.name=t,a.color=n,a.sta=r,a.hurt=i}sos(e){let t=!1;for(let e of this.mates)e.here&&e.stun>0&&(t=!0);for(let e of this.pups)!e.saved&&(e.inWater>0||e.cold>.5)&&(t=!0);if(t)this.trouble=3.2;else if(this.trouble<=0)return;this.trouble-=this.env.dt;let n=0;for(let e of this.mates)e.here&&this.alertAt(n++,e.p.name,e.p.color,e.sta,e.stun>0);for(let e of this.pups)e.saved||this.alertAt(n++,e.name,`#a58b6d`,1-e.cold,e.inWater>0||e.cold>.5);this.alerts.length=n,e.pack(this.alerts)}ui(){let e=this.hud,t=this.player;if(this.state===`den`&&this.den.draw(),this.state!==`play`)return;e.vitals(this.warmth,this.food,this.sta,z(1-this.warmth*2.2,0,1)*.9,z((1-this.hp)*1.1,0,.95),this.huddle);let n=q.uWind.value,r=this.camYaw;if(e.wind(Math.atan2(-n.x*Math.cos(r)+n.z*Math.sin(r),n.x*Math.sin(r)+n.z*Math.cos(r))),this.sos(e),e.foe(!(!this.bear||this.bear.away)||this.duel||!!this.target?.atBay),!this.cineFn&&--this.mapT<0){this.mapT=5;let n=mo(t.pos.x,t.pos.z);hc(e.mini,this.stage.forest,t.pos.x,t.pos.z,this.camYaw,this.pins()),e.place(n?m[n].name:``)}let i=this.bear,a=i&&!i.away&&this.goal&&V(this.goal,i.pos)<1&&this.proj(i.pos.x,i.pos.y+1,i.pos.z,this.screen).on?null:this.goal||(this.coax>=1||this.coach.idle>5?this.mission?.lead():null);this.tn=0,this.cineFn||(this.mission?.marks(),this.wild.marks());let o=a?V(a,t.pos):0,s=a&&!this.cineFn&&(o>2.5||e.lock)&&!this.tagged(a)?this.proj(a.x,(a.y??this.env.ground(a.x,a.z))+1.7,a.z,this.screen):null;if(a&&s&&(o>(this.bear?3:7)||e.lock||!s.on)){let{x:n,y:r}=s;if(!s.on){let e=co.w/2,i=co.h/2,o=Math.atan2(a.x-t.pos.x,a.z-t.pos.z),s=P(o-this.camYaw);n=e-Math.sin(s)*(e-52),r=z(i-Math.cos(s)*(i-96)*.6,96,co.h-64)}(this.goalKey!==this.mission?.step||B(a.x-this.goalAt.x,a.z-this.goalAt.z)>14)&&(this.goalKey=this.mission?.step||``,this.goalFar=0),this.goalAt.x=a.x,this.goalAt.z=a.z,this.goalFar=Math.max(this.goalFar,o,16);let i=this.proj(t.pos.x,t.pos.y+1.2,t.pos.z,this.headScreen);s.on&&Math.abs(n-i.x)<78&&r>i.y-44&&(r=i.y-44),e.marker(n,r,!0,s.on?null:P(this.camYaw-Math.atan2(a.x-t.pos.x,a.z-t.pos.z)),z(1-(o-6)/(this.goalFar-6),0,1),this.coax>=2,s.y)}else e.marker(0,0,!1);let c=0,l=this.target,u=this.bear&&!this.bear.away?this.bear:this.duel?this.rivals[0]:l;if(this.stage.look2=u&&(this.cineFn||V(u.pos,t.pos)<(this.duel?60:20))?u.pos:null,l&&l.alive&&l.known&&!this.cineFn){let n=this.proj(l.pos.x,l.pos.y+1.65,l.pos.z,this.screen);if(n.on){let r=this.sweet(l);e.label(c++,n.x,n.y,r?`@pounce`:l.atBay?`@round`:V(l.pos,t.pos)>13?`@aim`:``,r?`go`:`weak`)}}let d=this.carrying?`drop`:`pounce`;for(let n of this.pups)if(n.inWater>0){let r=this.proj(n.pos.x,n.pos.y+.8,n.pos.z,this.screen);r.on&&e.label(c++,r.x,r.y,`@carry ${Math.ceil(n.inWater)}`,`hot`),V(n.pos,t.pos)<3.6&&(d=`carry`)}else!this.carrying&&!n.saved&&this.gust>.3&&V(n.pos,t.pos)<1.8&&(d=`carry`);let f=this.mission?.cache;if(!this.cineFn){f&&f.n<3&&V(f.p,t.pos)<18&&this.mark(f.p,1.1,`@dig`,`weak`);for(let t=0;t<this.tn;t++){let n=this.tags[t],r=this.proj(n.p.x,this.env.ground(n.p.x,n.p.z)+n.y,n.p.z,this.screen);r.on&&e.label(c++,r.x,r.y,n.t,n.c)}}if(e.side(this.side>.6),this.actKind=d,this.cineFn)return;let p=this.mission?.act(),h=p||this.mission?.canDig()||d;e.act(h,h!==`drop`||!!p||this.mission?.step!==`return`),(h!==this.lastBig||e.asks!==this.lastAsk||this.mapT%3==0)&&(this.lastBig=h,this.lastAsk=e.asks,e.need(this.needs(h)),e.ready(this.mission?.step===`chorus`?e.asks===`pounce`?2:0:h===`pounce`?this.sta<.08||t.stun>0?0:this.ripe()?2:1:1),e.voice(this.mission?.step===`chorus`?e.asks===`howl`:this.duel||this.howlCd<=0&&t.howlT<=0));for(let t=c;t<this.labels;t++)e.label(t,0,0,``);this.labels=c,e.alert(this.cineFn?null:this.mission?.wary??(this.herd&&this.herd.active&&this.herd.state===`calm`&&V(this.herd.center,t.pos)<98?this.herd.alert:null))}lastBig=``;lastAsk=``;litKeys=[];needs(e){let t=this.litKeys;t.length=0,t.push(`pause`,`pounce`);let n=this.hud.asks,r=this.mission,i=this.player,a=this.stage.sky.cur,o=this.herd?.active?this.herd:null,s=!!this.bear&&!this.bear.away,c=this.mates.some(ax),l=o?.state===`flee`,u=99;for(let e of r.prey())u=Math.min(u,V(e.pos,i.pos));if(r.lean)return(n===`scent`||this.scentT>0)&&t.push(`scent`),n===`howl`&&t.push(`howl`),t;(n===`scent`||this.scentT>0||r.nosy&&!s||this.coax>1)&&t.push(`scent`),(n===`stalk`||this.stalk||o&&!l&&V(o.center,i.pos)<74||u<26||c&&!s&&this.warmth<.75&&a.storm+a.moon>.3&&r.cozy())&&t.push(`stalk`);for(let e of r.keys())t.push(e);return e!==`howl`&&(n===`howl`||s||this.duel||this.rivals.some(e=>!e.leave&&!e.gone))&&t.push(`howl`),(/^(flank|drive|follow)$/.test(n)||c&&(s||l||this.target?.known||this.lastOrder&&this.lastOrder!==`follow`||u<60))&&t.push(`cmd`),t}adapt(e){let t=this.stage;if(e){let e=t.tier===`high`?`mid`:`low`;D.autoTier=e,C(),this.setTier(e)}else this.fit()}fit(){let e=this.pace.scale;Math.abs(e-this.stage.prScale)>.001&&(this.stage.prScale=e,this.stage.resize())}stats(){let e=this.stage.r.info;return{fps:Math.round(this.pace.fps),tier:this.stage.tier,prScale:this.stage.prScale,cap:this.pace.eco||this.pace.lock?30:60,calls:e.render.calls,tris:e.render.triangles,textures:e.memory.textures,geos:e.memory.geometries,programs:e.programs?.length,texMB:+this.texMB().toFixed(1),animals:this.all().filter(e=>!e.gone).length}}texMB(){let e=0,t=new Set,n=n=>{if(!n?.isTexture||t.has(n))return;t.add(n);let r=n.image;if(!r?.width)return;let i=n.type===1015?n.format===1028?4:16:n.type===1016?8:4;e+=r.width*r.height*i*(n.generateMipmaps?1.33:1)};this.stage.scene.traverse(e=>{let t=e.material;for(let e of Array.isArray(t)?t:t?[t]:[]){for(let t in e)n(e[t]);for(let t in e.uniforms||{})n(e.uniforms[t]?.value);for(let t in e.userData?.uniforms||{})n(e.userData.uniforms[t]?.value)}}),n(this.stage.scene.environment),n(this.stage.trail.rt.texture);let r=this.stage.sky.sun.shadow.mapSize;return(e+=r.x*r.y*4)/1048576}};export{ox as Game};