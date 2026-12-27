const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./core-Dgj8tVu_.js","./growth-CeViDwzj.js","./esm-KFAlHXFR.js","./dist-p3LnZbVm.js","./preload-helper-Tajvzt7p.js"])))=>i.map(i=>d[i]);
import{$ as o,$n as e,$r as p,$t as v,A as i,An as a,Ar as t,At as s,B as c,Bn as l,Br as u,Bt as d,Ci as f,Cr as n,Ct as m,D as h,Di as g,Dn as _,Dr as r,Ei as y,En as b,Er as x,Et as S,Fn as C,Fr as w,Ft as T,G as E,Gn as D,Gr as O,H as k,Hn as ee,Hr as te,Ht as A,In as j,Ir as ne,It as re,J as ie,Jn as ae,Jr as M,Jt as oe,K as N,Kn as se,Kr as ce,Kt as le,L as ue,Ln as de,Lr as fe,Lt as P,M as F,Mn as pe,Mt as I,N as me,Nn as he,Nr as ge,Nt as L,On as _e,Ot as ve,P as ye,Pn as R,Pr as be,Pt as xe,Qn as Se,Qr as Ce,Qt as we,Rn as Te,Rr as Ee,Si as et,Sn as z,Sr as tt,St as nt,Ti as rt,Tn as it,Tt as B,U as at,Un as V,Ur as H,Vn as ot,Vr as st,Vt as ct,W as lt,Wn as ut,Wr as dt,Wt as ft,X as pt,Xn as mt,Xt as ht,Y as gt,Yn as _t,Yr as vt,Yt as yt,Zn as bt,Zr as xt,Zt as St,_ as Ct,_i as wt,_t as Tt,a as Et,ai,an as tn,ar,at as rn,b as an,bi,bn as sn,br as cn,c as ln,ci,cn as dn,ct as fn,di as pn,dn as mn,dt as hn,ei as gn,en as _n,er as vn,et as U,f as yn,fi,fn as ua,fr,ft as W,g as Cn,gi,gn as Tn,gr,gt as er,h as Si,hi,hn as en,ht as cr,i as oa,ii,in as sr,ir,it as lr,j as ur,jn as dr,jr as Sn,jt as G,kn as pr,kr as mr,kt as K,l as hr,li,ln as _r,lt as vr,mi,mn as br,mt as da,n as Sr,ni,nn,nr,nt as Er,o as ei,oi,on,ot as di,p as or,pi,pn as Cr,pt as aa,qn as Ti,qr as En,qt as q,r as ia,ri,rn as bn,rr,rt as yr,s as Tr,si,sn as _i,st as ta,t as ma,ti,tn as la,tr,tt as J,u as Ci,ui,un,ut as Ei,v as ea,vi,vn as na,vt as ra,wi,wn,wr,wt as sa,x as ca,xi,xn,xr,xt as fa,y as pa,yi,yn as ha,yt as ga,z as _a,zn as va,zr as ya,zt as ba}from"./growth-CeViDwzj.js";import{n as xa,t as Sa}from"./preload-helper-Tajvzt7p.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var Ca=new Map,wa=0,Ta=!1,Ea=0,eo=0,to=()=>(Ta?Ea:performance.now())-eo;function no(e,t){t.handle=window.setTimeout(()=>{!Ta&&Ca.delete(e)&&t.run()},Math.max(0,t.due-to()))}function ro(e,t=0){let n=++wa,r={run:e,due:to()+t};return Ca.set(n,r),Ta||no(n,r),n}function io(e){let t=Ca.get(e);t&&(window.clearTimeout(t.handle),Ca.delete(e))}var ao=()=>Ta?new Promise(e=>ro(e)):Promise.resolve();function oo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function so(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new pn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new fi},probesMax:{value:new fi},probesResolution:{value:new fi}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new pn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},co={basic:{uniforms:wi([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:wi([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:wi([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:wi([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:wi([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new q(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:wi([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:wi([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:wi([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:wi([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:wi([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:wi([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:wi([X.common,X.displacementmap,{referencePosition:{value:new fi},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:wi([X.lights,X.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};co.physical={uniforms:wi([co.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new pn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new pn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new pn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var lo={r:0,b:0,g:0},uo=new C,fo=new R;fo.set(-1,0,0,0,1,0,0,0,1);function po(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t,r){t.getRGB(lo,et(e)),n.buffers.color.setClear(lo.r,lo.g,lo.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,h(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,h(o,s)},render:function(t){let r=!1,i=m(t);i===null?h(o,s):i&&i.isColor&&(h(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=m(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new j(new d(1,1,1),new vt({name:`BackgroundCubeMaterial`,uniforms:wt(co.backgroundCube.uniforms),vertexShader:co.backgroundCube.vertexShader,fragmentShader:co.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(uo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fo),l.material.toneMapped=oe.getTransfer(i.colorSpace)!==En,(u!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new j(new _t(2,2),new vt({name:`BackgroundMaterial`,uniforms:wt(co.background.uniforms),vertexShader:co.background.vertexShader,fragmentShader:co.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=oe.getTransfer(i.colorSpace)!==En,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||f!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,f=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function mo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ho(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function go(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(y(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&y(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:b}}function _o(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ae,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var vo=4,yo=6,bo=20,xo=256,So=new se,Co=new q,wo=null,To=0,Eo=0,es=!1,ts=new fi,ns=new fi,rs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ts}=i;wo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ss(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=os(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(wo,To,Eo),this._renderer.xr.enabled=es,e.scissorTest=!1,as(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_e,minFilter:_e,generateMipmaps:!1,type:ha,format:ir,colorSpace:dr,depthBuffer:!1},r=is(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=is(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-vo+1+yo;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?ns.set(1,r,n):e===1?ns.set(-n,1,-r):e===2?ns.set(-n,r,1):e===3?ns.set(-1,r,-n):e===4?ns.set(-n,-1,r):ns.set(n,r,-1),ns.toArray(l,(e*6+t)*3)}}let u=new A;u.setAttribute(`position`,new ct(c,3)),u.setAttribute(`outputDirection`,new ct(l,3)),n.push(new j(u,null)),r>vo&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new vt({name:`SphericalGaussianBlur`,defines:{SAMPLES:bo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:cs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new vt({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:xo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:cs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new j(new A,e);this._renderer.compile(t,So)}_sceneToCubeUV(e,t,n,r,i){let a=new Ti(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Co),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new j(new d,new de({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let f=this._backgroundBox,p=f.material,m=!1,h=e.background;h?h.isColor&&(p.color.copy(h),e.background=null,m=!0):(p.color.copy(Co),m=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;as(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),m&&c.render(f,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ss()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=os());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;as(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,So)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-vo?n-d+vo:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,as(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,So),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,as(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,So)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];as(t,3*l*(r>this._lodMax-vo?r-this._lodMax+vo:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,So)}};function is(e,t,n){let r=new hi(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function as(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function os(){return new vt({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:cs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ss(){return new vt({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cs(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ls=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _n(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new d(5,5,5),i=new vt({name:`CubemapFromEquirect`,uniforms:wt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new j(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_e),new we(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function us(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new rs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new rs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ls(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ds(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&g(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fs(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?ti:gn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function ps(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ms(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:bi(`WebGLInfo: Unknown draw mode:`,r)}}}}function hs(e,t,n){let r=new WeakMap,i=new pi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new bn(h,p,m,u);g.type=br,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new pn(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function gs(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _s={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vs(e,t,n,r,i,a){let o=new hi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new A;l.setAttribute(`position`,new Cr([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new Cr([0,2,0,0,2,0],2));let u=new fe({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new j(l,u),f=new se(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new hi(t,n,{type:ha,depthBuffer:!1,stencilBuffer:!1}),c=new hi(t,n,{type:ha,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},oe.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=_s[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var ys=new Ce,bs=new _i(1,1),xs=new bn,Ss=new nn,Cs=new _n,ws=[],Ts=[],Es=new Float32Array(16),ec=new Float32Array(9),tc=new Float32Array(4);function nc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ws[i];if(a===void 0&&(a=new Float32Array(i),ws[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ic(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ac(e,t){let n=Ts[t];n===void 0&&(n=new Int32Array(t),Ts[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function oc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rc(n,t))return;e.uniform2fv(this.addr,t),ic(n,t)}}function cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rc(n,t))return;e.uniform3fv(this.addr,t),ic(n,t)}}function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rc(n,t))return;e.uniform4fv(this.addr,t),ic(n,t)}}function uc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ic(n,t)}else{if(rc(n,r))return;tc.set(r),e.uniformMatrix2fv(this.addr,!1,tc),ic(n,r)}}function dc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ic(n,t)}else{if(rc(n,r))return;ec.set(r),e.uniformMatrix3fv(this.addr,!1,ec),ic(n,r)}}function fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ic(n,t)}else{if(rc(n,r))return;Es.set(r),e.uniformMatrix4fv(this.addr,!1,Es),ic(n,r)}}function pc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rc(n,t))return;e.uniform2iv(this.addr,t),ic(n,t)}}function hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rc(n,t))return;e.uniform3iv(this.addr,t),ic(n,t)}}function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rc(n,t))return;e.uniform4iv(this.addr,t),ic(n,t)}}function _c(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rc(n,t))return;e.uniform2uiv(this.addr,t),ic(n,t)}}function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rc(n,t))return;e.uniform3uiv(this.addr,t),ic(n,t)}}function bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rc(n,t))return;e.uniform4uiv(this.addr,t),ic(n,t)}}function xc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(bs.compareFunction=n.isReversedDepthBuffer()?518:515,a=bs):a=ys,n.setTexture2D(t||a,i)}function Sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ss,i)}function Cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Cs,i)}function wc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xs,i)}function Tc(e,t){e.uniform1fv(this.addr,t)}function Ec(e,t){let n=nc(t,this.size,2);e.uniform2fv(this.addr,n)}function el(e,t){let n=nc(t,this.size,3);e.uniform3fv(this.addr,n)}function tl(e,t){let n=nc(t,this.size,4);e.uniform4fv(this.addr,n)}function nl(e,t){let n=nc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rl(e,t){let n=nc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function il(e,t){let n=nc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function al(e,t){e.uniform1iv(this.addr,t)}function ol(e,t){e.uniform2iv(this.addr,t)}function sl(e,t){e.uniform3iv(this.addr,t)}function cl(e,t){e.uniform4iv(this.addr,t)}function ll(e,t){e.uniform1uiv(this.addr,t)}function ul(e,t){e.uniform2uiv(this.addr,t)}function dl(e,t){e.uniform3uiv(this.addr,t)}function fl(e,t){e.uniform4uiv(this.addr,t)}function pl(e,t,n){let r=this.cache,i=t.length,a=ac(n,i),o;rc(r,a)||(e.uniform1iv(this.addr,a),ic(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?bs:ys;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ml(e,t,n){let r=this.cache,i=t.length,a=ac(n,i);rc(r,a)||(e.uniform1iv(this.addr,a),ic(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ss,a[e])}function hl(e,t,n){let r=this.cache,i=t.length,a=ac(n,i);rc(r,a)||(e.uniform1iv(this.addr,a),ic(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Cs,a[e])}function gl(e,t,n){let r=this.cache,i=t.length,a=ac(n,i);rc(r,a)||(e.uniform1iv(this.addr,a),ic(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xs,a[e])}var _l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return oc;case 35664:return sc;case 35665:return cc;case 35666:return lc;case 35674:return uc;case 35675:return dc;case 35676:return fc;case 5124:case 35670:return pc;case 35667:case 35671:return mc;case 35668:case 35672:return hc;case 35669:case 35673:return gc;case 5125:return _c;case 36294:return vc;case 36295:return yc;case 36296:return bc;case 35678:case 36198:case 36298:case 36306:case 35682:return xc;case 35679:case 36299:case 36307:return Sc;case 35680:case 36300:case 36308:case 36293:return Cc;case 36289:case 36303:case 36311:case 36292:return wc}}(t.type)}},vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Tc;case 35664:return Ec;case 35665:return el;case 35666:return tl;case 35674:return nl;case 35675:return rl;case 35676:return il;case 5124:case 35670:return al;case 35667:case 35671:return ol;case 35668:case 35672:return sl;case 35669:case 35673:return cl;case 5125:return ll;case 36294:return ul;case 36295:return dl;case 36296:return fl;case 35678:case 36198:case 36298:case 36306:case 35682:return pl;case 35679:case 36299:case 36307:return ml;case 35680:case 36300:case 36308:case 36293:return hl;case 36289:case 36303:case 36311:case 36292:return gl}}(t.type)}},yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function xl(e,t){e.seq.push(t),e.map[t.id]=t}function Sl(e,t,n){let r=e.name,i=r.length;for(bl.lastIndex=0;;){let a=bl.exec(r),o=bl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xl(n,l===void 0?new _l(s,e,t):new vl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yl(s),xl(n,e)),n=e}}}var Cl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Tl=37297,El=0,eu=new R;function tu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var nu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ru=new fi;function iu(e){return e!==``}function au(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ou(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var su=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(e){return e.replace(su,uu)}var lu=new Map;function uu(e,t){let n=Y[t];if(n===void 0){let e=lu.get(t);if(e!==void 0)n=Y[e],y(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return cu(n)}var du=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(e){return e.replace(du,pu)}function pu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var hu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gu={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},_u={302:`ENVMAP_MODE_REFRACTION`},vu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function yu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:gu[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_u[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:vu[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(iu).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(iu).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(iu).join(`
`)).length>0&&(_+=`
`)):(g=[mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(iu).join(`
`),_=[mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=nu[t];return n===void 0?(y(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){oe._getMatrix(eu,oe.workingColorSpace,e);let t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(e)){case pe:return[t,`LinearTransferOETF`];case En:return[t,`sRGBTransferOETF`];default:return y(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(oe.getLuminanceCoefficients(ru),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ru.x.toFixed(4)}, ${ru.y.toFixed(4)}, ${ru.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(iu).join(`
`)),o=cu(o),o=au(o,n),o=ou(o,n),s=cu(s),s=au(s,n),s=ou(s,n),o=fu(o),s=fu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let b=v+g+o,x=v+_+s,S=wl(i,i.VERTEX_SHADER,b),C=wl(i,i.FRAGMENT_SHADER,x);i.attachShader(h,S),i.attachShader(h,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,S,C);else{let e=tu(i,S,`vertex`),n=tu(i,C,`fragment`);bi(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):y(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(S),i.deleteShader(C),T=new Cl(i,h),E=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(h,Tl)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=El++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=S,this.fragmentShader=C,this}var bu=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=bu++,this.code=e,this.usedTimes=0}};function Cu(e,t,n,r,i,a){let o=new it,s=new xu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,b=h.geometry,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,S=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,C=t.get(i.envMap||x,S),w=C&&C.mapping===306?C.image.height:null,T=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&y(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let E=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,D=E===void 0?0:E.length,O=0,k,ee,te,A;if(b.morphAttributes.position!==void 0&&(O=1),b.morphAttributes.normal!==void 0&&(O=2),b.morphAttributes.color!==void 0&&(O=3),T){let e=co[T];k=e.vertexShader,ee=e.fragmentShader}else{k=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,A=t.id}let j=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=h.isInstancedMesh===!0,ie=h.isBatchedMesh===!0,ae=!!i.map,M=!!i.matcap,N=!!C,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,P=!!i.metalnessMap,F=!!i.roughnessMap,pe=i.anisotropy>0,I=i.clearcoat>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,L=i.sheen>0,_e=i.transmission>0,ve=pe&&!!i.anisotropyMap,ye=I&&!!i.clearcoatMap,R=I&&!!i.clearcoatNormalMap,be=I&&!!i.clearcoatRoughnessMap,xe=ge&&!!i.iridescenceMap,Se=ge&&!!i.iridescenceThicknessMap,Ce=L&&!!i.sheenColorMap,we=L&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,z=_e&&!!i.transmissionMap,tt=_e&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,B=!!i.alphaHash,at=!!i.extensions,V=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(V=e.toneMapping);let H={shaderID:T,shaderType:i.type,shaderName:i.name,vertexShader:k,fragmentShader:ee,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ie,batchingColor:ie&&h._colorsTexture!==null,instancing:re,instancingColor:re&&h.instanceColor!==null,instancingMorph:re&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:M,envMap:N,envMapMode:N&&C.mapping,envMapCubeUVHeight:w,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:P,roughnessMap:F,anisotropy:pe,anisotropyMap:ve,clearcoat:I,clearcoatMap:ye,clearcoatNormalMap:R,clearcoatRoughnessMap:be,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:L,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:et,transmission:_e,transmissionMap:z,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:B,combine:i.combine,mapUv:ae&&m(i.map.channel),aoMapUv:se&&m(i.aoMap.channel),lightMapUv:ce&&m(i.lightMap.channel),bumpMapUv:le&&m(i.bumpMap.channel),normalMapUv:ue&&m(i.normalMap.channel),displacementMapUv:de&&m(i.displacementMap.channel),emissiveMapUv:fe&&m(i.emissiveMap.channel),metalnessMapUv:P&&m(i.metalnessMap.channel),roughnessMapUv:F&&m(i.roughnessMap.channel),anisotropyMapUv:ve&&m(i.anisotropyMap.channel),clearcoatMapUv:ye&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:R&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&m(i.sheenRoughnessMap.channel),specularMapUv:Te&&m(i.specularMap.channel),specularColorMapUv:Ee&&m(i.specularColorMap.channel),specularIntensityMapUv:et&&m(i.specularIntensityMap.channel),transmissionMapUv:z&&m(i.transmissionMap.channel),thicknessMapUv:tt&&m(i.thicknessMap.channel),alphaMapUv:rt&&m(i.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(ue||pe),vertexNormals:!!b.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!b.attributes.uv&&(ae||rt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||b.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:O,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&oe.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&oe.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=co[t];n=ni.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new yu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function wu(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Tu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Eu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ed(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Tu),r.length>1&&r.sort(t||Eu),i.length>1&&i.sort(t||Eu)}}}function td(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ed,e.set(t,[i])):n>=r.length?(i=new ed,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function nd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new fi,color:new q};break;case`SpotLight`:n={position:new fi,direction:new fi,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new fi,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new fi,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new fi,halfWidth:new fi,halfHeight:new fi}}return e[t.id]=n,n}}}var rd=0;function id(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ad(e){let t=new nd,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new fi);let i=new fi,a=new C,o=new C;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(id);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=rd++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function od(e){let t=new ad(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function sd(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new od(e),t.set(n,[a])):r>=i.length?(a=new od(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var cd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ld=`uniform sampler2D shadow_pass;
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
}`,ud=[new fi(1,0,0),new fi(-1,0,0),new fi(0,1,0),new fi(0,-1,0),new fi(0,0,1),new fi(0,0,-1)],dd=[new fi(0,-1,0),new fi(0,-1,0),new fi(0,0,1),new fi(0,0,-1),new fi(0,-1,0),new fi(0,-1,0)],fd=new C,pd=new fi,md=new fi;function hd(e,t,n){let r=new Tn,i=new pn,a=new pn,o=new pi,s=new Te,c=new va,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pn},radius:{value:4}},vertexShader:cd,fragmentShader:ld}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new A;m.setAttribute(`position`,new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new j(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(y(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){y(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){y(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hi(i.x,i.y,{format:w,type:ha,minFilter:_e,magFilter:_e,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new _i(i.x,i.y,br),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=tn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ee,d.map.depthTexture.magFilter=ee}else l.isPointLight?(d.map=new ls(i.x),d.map.depthTexture=new v(i.x,si)):(d.map=new hi(i.x,i.y),d.map.depthTexture=new _i(i.x,i.y,si)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=tn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=_e,d.map.depthTexture.magFilter=_e):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ee,d.map.depthTexture.magFilter=ee);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),pd.setFromMatrixPosition(l.matrixWorld),e.position.copy(pd),md.copy(e.position),md.add(ud[t]),e.up.copy(dd[t]),e.lookAt(md),e.updateMatrixWorld(),n.makeTranslation(-pd.x,-pd.y,-pd.z),fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(fd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new hi(i.x,i.y,{format:w,type:ha}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gd(e,t){let n=new function(){let t=!1,n=new pi,r=null,i=new pi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=st[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(A)[1]),ee=te>=1);let j=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new pi().fromArray(re),M=new pi().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let N={};N[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),P(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:bi(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:bi(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:bi(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:bi(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function P(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function F(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),F(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:P,setLineWidth:function(t){t!==E&&(ee&&e.lineWidth(t),E=t)},setPolygonOffset:F,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||N[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){bi(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){bi(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){bi(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){bi(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){bi(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){bi(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){bi(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){bi(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){bi(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){bi(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,ne={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _d(e,t,n,r,i,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new pn,f=new WeakMap,p=new Set,m,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):yi(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=_(n,a));let o=t?_(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),y(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&y(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];y(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||y(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pe:oe.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,y(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&O(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}(t),t.isVideoTexture&&f.delete(t),t.isHTMLTexture&&p.delete(t)}function D(t){let n=t.target;n.removeEventListener(`dispose`,D),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function O(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],s.memory.textures--}let k=0;function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)y(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)y(`WebGLRenderer: Texture marked for update but image is incomplete`);else{M(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let A={[u]:e.REPEAT,[le]:e.CLAMP_TO_EDGE,[ot]:e.MIRRORED_REPEAT},j={[ee]:e.NEAREST,[ut]:e.NEAREST_MIPMAP_NEAREST,[V]:e.NEAREST_MIPMAP_LINEAR,[_e]:e.LINEAR,[a]:e.LINEAR_MIPMAP_NEAREST,[pr]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&y(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,A[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,A[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,A[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,j[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,j[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,E));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&O(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function M(t,a,s){let c=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,a),u=a.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=oe.getPrimaries(oe.workingColorSpace),r=a.colorSpace===``?null:oe.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let t=v(a.image,!1,i.maxTextureSize);t=I(a,t);let r=o.convert(a.format,a.colorSpace),f=o.convert(a.type),m=C(a.internalFormat,r,f,a.normalized,a.colorSpace,a.isVideoTexture);re(c,a);let h,g=a.mipmaps,_=a.isVideoTexture!==!0,S=d.__version===void 0||l===!0,E=u.dataReady,D=T(a,t);if(a.isDepthTexture)m=w(a.format===on,a.type),S&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,f,null));else if(a.isDataTexture){if(g.length>0){_&&S&&n.texStorage2D(e.TEXTURE_2D,D,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,f,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,f,h.data);a.generateMipmaps=!1}else _?(S&&n.texStorage2D(e.TEXTURE_2D,D,m,t.width,t.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(a,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,f,t.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){_&&S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,m,g[0].width,g[0].height,t.depth);for(let i=0,o=g.length;i<o;i++)if(h=g[i],a.format!==1023){if(r!==null){if(_){if(E){if(a.layerUpdates.size>0){let t=xi(h.width,h.height,a.format,a.type);for(let o of a.layerUpdates){let a=h.data.subarray(o*t/h.data.BYTES_PER_ELEMENT,(o+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,o,h.width,h.height,1,r,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,f,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,f,h.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{_&&S&&n.texStorage2D(e.TEXTURE_2D,D,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],a.format===1023?_?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,f,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,f,h.data):r===null?y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(a.isDataArrayTexture){if(_){if(S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,m,t.width,t.height,t.depth),E){if(a.layerUpdates.size>0){let i=xi(t.width,t.height,a.format,a.type);for(let o of a.layerUpdates){let a=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,f,t.data)}else if(a.isData3DTexture)_?(S&&n.texStorage3D(e.TEXTURE_3D,D,m,t.width,t.height,t.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,f,t.data);else if(a.isFramebufferTexture){if(S){if(_)n.texStorage2D(e.TEXTURE_2D,D,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<D;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(a.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(a),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&S){let t=me(g[0]);n.texStorage2D(e.TEXTURE_2D,D,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,h):n.texImage2D(e.TEXTURE_2D,t,m,r,f,h);a.generateMipmaps=!1}else if(_){if(S){let r=me(t);n.texStorage2D(e.TEXTURE_2D,D,m,r.width,r.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,f,t);b(a)&&x(c),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function N(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=C(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),F(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,P(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;F(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,P(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,P(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=C(a.internalFormat,s,l,a.normalized,a.colorSpace);F(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,P(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,P(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let s=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),s){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,E)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),re(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=o.convert(i.depthTexture.format),r=o.convert(i.depthTexture.type),a;i.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,a,i.width,i.height,0,t,r,null)}}else te(i.depthTexture,0);let u=l.__webglTexture,d=P(i),f=s?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)F(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)F(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[],fe=[];function P(e){return Math.min(i.maxSamples,e.samples)}function F(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function I(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(oe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&y(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):bi(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=k;return e>=i.maxTextures&&y(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),k+=1,e},this.resetTextureUnits=function(){k=0},this.getTextureUnits=function(){return k},this.setTextureUnits=function(e){k=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?M(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?M(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,a){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,a,s){if(a.image.length!==6)return;let c=ie(t,a),l=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=oe.getPrimaries(oe.workingColorSpace),r=a.colorSpace===``?null:oe.getPrimaries(a.colorSpace),d=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=a.isCompressedTexture||a.image[0].isCompressedTexture,p=a.image[0]&&a.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(a.image[e],!0,i.maxCubemapSize):m[e]=p?a.image[e].image:a.image[e],m[e]=I(a,m[e]);let h=m[0],g=o.convert(a.format,a.colorSpace),_=o.convert(a.type),S=C(a.internalFormat,g,_,a.normalized,a.colorSpace),w=a.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=T(a,h),k;if(re(e.TEXTURE_CUBE_MAP,a),f){w&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,S,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];a.format===1023?w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,g,_,i.data):g===null?y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,i.data)}}}else{if(k=a.mipmaps,w&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,S,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,i.width,i.height,0,g,_,i.data)}}else{w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,g,_,i.image[t])}}}b(a)&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}(s,t,a):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+a)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,D);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&F(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=C(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=P(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),se(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)N(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);b(i)&&x(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),re(c,o),N(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),b(o)&&x(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)N(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else N(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)&&x(r),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),x(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(F(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(de.length=0,fe.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(de.push(c),fe.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=N,this.useMultisampledRTT=F,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function vd(e,t){return{convert:function(n,r=``){let i,a=oe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var yd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bd=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:yd,fragmentShader:bd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new j(new _t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new xd,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new pn,w=null,T=null,E=new Ti;E.viewport=new pi;let D=new Ti;D.viewport=new pi;let O=[E,D],k=new ba,ee=null,te=null;function A(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,te=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new gi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new gi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new gi,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&y(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&y(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?on:tn,a=_.stencil?ai:si);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new hi(d.textureWidth,d.textureHeight,{format:ir,type:ri,depthTexture:new _i(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new hi(f.framebufferWidth,f.framebufferHeight,{format:ir,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let re=new fi,ie=new fi;function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(ee!==k.near||te!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ee=k.near,te=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ae(k,i);for(let e=0;e<a.length;e++)ae(a[e],i);a.length===2?function(e,t,n){re.setFromMatrixPosition(t.matrixWorld),ie.setFromMatrixPosition(n.matrixWorld);let r=re.distanceTo(ie),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(k,E,D):k.projectionMatrix.copy(E.projectionMatrix),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let M=null,oe=new oo;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new Ti,o.layers.enable(n),o.viewport=new pi,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new mn,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}M&&M(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){M=e},this.dispose=function(){}}},Cd=new C,wd=new R;wd.set(-1,0,0,0,1,0,0,0,1);function Td(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Cd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,et(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Ed(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?y(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):y(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return bi(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var ef=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tf=null,nf=class{constructor(e={}){let{canvas:t=vi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ri}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,g=new Set([ar,ne,ya]),_=new Set([ri,si,ui,ai,ci,li]),v=new Uint32Array(4),b=new Int32Array(4),x=new fi,S=null,T=null,E=[],D=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,ee=!1,te=null,A=null,j=null,re=null;this._outputColorSpace=ce;let ie=0,ae=0,M=null,N=-1,se=null,ue=new pi,de=new pi,fe=null,P=new q(0),F=0,pe=t.width,I=t.height,me=1,he=null,ge=null,L=new pi(0,0,pe,I),ve=new pi(0,0,pe,I),ye=!1,R=new Tn,be=!1,xe=!1,Se=new C,Ce=new fi,we=new pi,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function et(){return M===null?me:1}let z=n;function tt(e,n){return t.getContext(e,n)}let nt,it,B,at,V,H,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,Tt,!1),t.addEventListener(`webglcontextrestored`,Et,!1),t.addEventListener(`webglcontextcreationerror`,tn,!1),z===null){let t=`webgl2`;if((z=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),bi(`WebGLRenderer: `+e.message),e}function Ct(){nt=new ds(z),nt.init(),bt=new vd(z,nt),it=new go(z,nt,e,bt),B=new gd(z,nt),it.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),A=z.createFramebuffer(),j=z.createFramebuffer(),re=z.createFramebuffer(),at=new ms(z),V=new wu,H=new _d(z,nt,B,V,it,bt,at),ot=new us(k),st=new so(z),xt=new mo(z,st),ct=new fs(z,st,at,xt),lt=new gs(z,ct,st,xt,at),_t=new hs(z,it,H),mt=new _o(V),ut=new Cu(k,ot,nt,it,xt,mt),dt=new Td(k,V),ft=new td,pt=new sd(nt),gt=new po(k,ot,B,lt,m,s),ht=new hd(k,lt,it),St=new Ed(z,at,it,B),vt=new ho(z,nt,at),yt=new ps(z,nt,at),at.programs=ut.programs,k.capabilities=it,k.extensions=nt,k.properties=V,k.renderLists=ft,k.shadowMap=ht,k.state=B,k.info=at}h!==1009&&(O=new vs(h,t.width,t.height,o,r,i));let wt=new Sd(k,z);function Tt(e){e.preventDefault(),f(`WebGLRenderer: Context Lost.`),ee=!0}function Et(){f(`WebGLRenderer: Context Restored.`),ee=!1;let e=at.autoReset,t=ht.enabled,n=ht.autoUpdate,r=ht.needsUpdate,i=ht.type;Ct(),at.autoReset=e,ht.enabled=t,ht.autoUpdate=n,ht.needsUpdate=r,ht.type=i}function tn(e){bi(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function rn(e){let t=e.target;t.removeEventListener(`dispose`,rn),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){ut.releaseProgram(e)}),e.isShaderMaterial&&ut.releaseShaderCache(e))})(e),V.remove(e)}(t)}function an(e,t,n,r){te!==null&&e.isNodeMaterial&&te.setObject(r,e),be===!0&&mt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_n(e,t,r),e.side=0,e.needsUpdate=!0,_n(e,t,r),e.side=2):_n(e,t,r)}this.xr=wt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(pe,I,!1))},this.getSize=function(e){return e.set(pe,I)},this.setSize=function(e,n,r=!0){wt.isPresenting?y(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,I=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*me,I*me).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,I=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)bi(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){y(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(L)},this.setViewport=function(e,t,n,r){e.isVector4?L.set(e.x,e.y,e.z,e.w):L.set(e,t,n,r),B.viewport(ue.copy(L).multiplyScalar(me).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.scissor(de.copy(ve).multiplyScalar(me).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){B.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=g.has(t)}if(e){let e=M.texture.type,t=_.has(e),n=gt.getClearColor(),r=gt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferuiv(z.COLOR,0,v)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,z.clearBufferiv(z.COLOR,0,b))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),te=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),gt.dispose(),ft.dispose(),pt.dispose(),V.dispose(),ot.dispose(),lt.dispose(),xt.dispose(),St.dispose(),ut.dispose(),wt.dispose(),wt.removeEventListener(`sessionstart`,cn),wt.removeEventListener(`sessionend`,ln),dn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Te),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?k.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:oe.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ot.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=T.state.lights;if(be===!0&&(xe===!0||e!==se)){let t=e===se&&r.id===N;mt.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==mt.numPlanes||v.numIntersection!==mt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=T.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=_n(r,t,i),te&&r.isNodeMaterial&&te.onUpdateProgram(r,S,v));let C=!1,E=!1,D=!1,O=S.getUniforms(),ee=v.uniforms;if(B.useProgram(S.program)&&(D=E=C=!0),r.id!==N&&(N=r.id,E=!0),v.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];x.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(x))return n}return null}(T.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,E=!0)}if(C||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(z,`projectionMatrix`,e.projectionMatrix),O.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(z,Ce.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&O.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(z,`sunShadowMap`,y.state.sunShadowMap,H),y.state.directionalShadowMap.length>0&&O.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,H),y.state.spotShadowMap.length>0&&O.setValue(z,`spotShadowMap`,y.state.spotShadowMap,H),y.state.pointShadowMap.length>0&&O.setValue(z,`pointShadowMap`,y.state.pointShadowMap,H)),i.isSkinnedMesh){O.setOptional(z,i,`bindMatrix`),O.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(O.setOptional(z,i,`batchingTexture`),O.setValue(z,`batchingTexture`,i._matricesTexture,H),O.setOptional(z,i,`batchingIdTexture`),O.setValue(z,`batchingIdTexture`,i._indirectTexture,H),O.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&_t.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=(tf===null&&(tf=new sr(ef,16,16,w,ha),tf.name=`DFG_LUT`,tf.minFilter=_e,tf.magFilter=_e,tf.wrapS=le,tf.wrapT=le,tf.generateMipmaps=!1,tf.needsUpdate=!0),tf)),E){if(O.setValue(z,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(ee,D),a&&r.fog===!0&&dt.refreshFogUniforms(ee,a),dt.refreshMaterialUniforms(ee,r,me,I,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;ee.probesSH.value=e.texture,ee.probesMin.value.copy(e.boundingBox.min),ee.probesMax.value.copy(e.boundingBox.max),ee.probesResolution.value.copy(e.resolution)}Cl.upload(z,vn(v),ee,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Cl.upload(z,vn(v),ee,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(z,`center`,i.center),O.setValue(z,`modelViewMatrix`,i.modelViewMatrix),O.setValue(z,`normalMatrix`,i.normalMatrix),O.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];St.update(n,S),St.bind(n,S)}}return S}(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ct.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;xt.setup(i,r,s,n,c);let h,g=vt;if(c!==null&&(h=st.get(c),(g=yt).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*et()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*et()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(nt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?st.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),te!==null&&te.renderStart(e,t,n),T=pt.get(n),T.init(t),D.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),te!==null&&te.updateLights(T.state.lightsArray),xe=this.localClippingEnabled,(be=mt.init(this.clippingPlanes,xe))===!0&&mt.setGlobalState(this.clippingPlanes,t),te!==null&&ht.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];an(o,n,t,e),r.add(o)}else an(i,n,t,e),r.add(i)}}),T=D.pop(),te!==null&&te.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let sn=null;function cn(){dn.stop()}function ln(){dn.start()}let dn=new oo;function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)T.pushLightProbeGrid(e);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(R)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=lt.update(e),a=e.material;a.visible&&S.push(e,i,a,n,we.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(R))){let i=lt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,we.z,s,t)}}else a.visible&&S.push(e,i,a,n,we.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),be===!0&&mt.setGlobalState(k.clippingPlanes,n),r&&B.viewport(ue.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=nt.has(`EXT_color_buffer_half_float`)||nt.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new hi(1,1,{generateMipmaps:!0,type:e?ha:ri,minFilter:pr,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(P),(F=k.getClearAlpha())<1&&k.setClearColor(0xffffff,.5),k.clear(),Ee&&gt.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),be===!0&&mt.setGlobalState(k.clippingPlanes,r),hn(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),nt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}k.setRenderTarget(s,c,l),k.setClearColor(P,F),d!==void 0&&(r.viewport=d),k.toneMapping=u}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gn(o,t,n,s,l,c)}}function gn(e,t,n,r,i,a){te!==null&&i.isNodeMaterial&&te.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function _n(e,t,n){t.isScene!==!0&&(t=Te);let r=V.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=ut.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=ut.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ot.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,rn),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return U(e,s),d}else s.uniforms=ut.getUniforms(e),te!==null&&e.isNodeMaterial&&te.build(e,n,s),e.onBeforeCompile(s,k),d=ut.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mt.uniform),U(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=T.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function vn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Cl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function U(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function yn(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}dn.setAnimationLoop(function(e){sn&&sn(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){sn=e,wt.setAnimationLoop(e),e===null?dn.stop():dn.start()},wt.addEventListener(`sessionstart`,cn),wt.addEventListener(`sessionend`,ln),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){bi(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;te!==null&&te.renderStart(e,t);let n=wt.enabled===!0&&wt.isPresenting===!0,r=O!==null&&(M===null||n)&&O.begin(k,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(t),t=wt.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,M),T=pt.get(e,D.length),T.init(t),T.state.textureUnits=H.getTextureUnits(),D.push(T),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),R.setFromProjectionMatrix(Se,mi,t.reversedDepth),xe=this.localClippingEnabled,be=mt.init(this.clippingPlanes,xe),S=ft.get(e,E.length),S.init(),E.push(S),wt.enabled===!0&&wt.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,k.sortObjects)}fn(e,t,0,k.sortObjects),S.finish(),te!==null&&te.updateLights(T.state.lightsArray),k.sortObjects===!0&&S.sort(he,ge),(Ee=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1)&&gt.addToRenderList(S,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),be===!0&&mt.beginShadows();let i=T.state.shadowsArray;if(ht.render(i,e,t),be===!0&&mt.endShadows(),(r&&O.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);Ee&&gt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(S,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),Ee&&gt.render(e),pn(S,e,t)}M!==null&&ae===0&&(H.updateMultisampleRenderTarget(M),H.updateRenderTargetMipmap(M)),r&&O.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),xt.resetDefaultState(),N=-1,se=null,D.pop(),D.length>0?(T=D[D.length-1],H.setTextureUnits(T.state.textureUnits),be===!0&&mt.setGlobalState(k.clippingPlanes,T.state.camera)):T=null,E.pop(),S=E.length>0?E[E.length-1]:null,te!==null&&te.renderEnd()},this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,B.viewport(ue),B.scissor(de),B.setScissorTest(fe),N=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(L).multiplyScalar(me).floor(),de.copy(ve).multiplyScalar(me).floor(),fe=ye;if(n!==0&&(r=A),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ue),B.scissor(de),B.setScissorTest(fe),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=V.get(e.textures[r]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}N=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){bi(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=yn(o);if(u.__formatReadable===!1){bi(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){bi(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,bt.convert(c),bt.convert(l),a)}finally{let e=M===null?null:V.get(M).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=yn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,bt.convert(l),bt.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=M===null?null:V.get(M).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rt(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=bt.convert(t.format),_=bt.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,o,s,f,p,o,s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,j),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,o,s,f,p,o,s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ie=0,ae=0,M=null,B.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(e),t.unpackColorSpace=oe._getUnpackColorSpace()}},rf={low:{name:`low`,pr:1.1,cv:1.5,shadow:1024,samples:2,dof:0,bloom:!1,litter:.35,ground:14,footRange:60},mid:{name:`mid`,pr:1.55,cv:2,shadow:1024,samples:2,dof:16,bloom:!0,litter:.5,ground:20,footRange:100},high:{name:`high`,pr:2,cv:2,shadow:2048,samples:4,dof:34,bloom:!0,litter:.76,ground:38,footRange:150}},af=`uniform vec2 uS; varying vec2 vUv; void main(){ vUv=(position.xy*.5+.5)*uS; gl_Position=vec4(position.xy,0.,1.); }`,of=`uniform float uNear,uFar; float lin(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); }`,sf=`uniform vec2 uM; vec4 at(sampler2D t,vec2 u){ return texture2D(t,clamp(u,vec2(0.),uM)); }`,cf=class{r;rt;a;b;c;d;cam=new se(-1,1,1,-1,0,1);quad;sc=new M;focus=16;aperture=1;hurt=0;storm=0;fade=0;q=rf.high;stats={calls:0,tris:0};scale=1;at=0;pre;blurs=new Map;blur;bright;gauss;out;constructor(e){this.r=e;let t=new A;t.setAttribute(`position`,new Cr([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new j(t),this.quad.frustumCulled=!1,this.sc.add(this.quad);let n=[`uPx`,`uM`,`uS`,`uD`],r=(e,t)=>new vt({vertexShader:af,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:Object.fromEntries(t.map(e=>[e,{value:n.includes(e)?new pn(1,1):null}]))});this.pre=r(of+sf+`uniform sampler2D tC,tD; uniform float uF,uA; uniform vec2 uPx; varying vec2 vUv;
      float coc(float z){ float c=(z-uF)/z; return c>0.? clamp((c-.16)*1.15,0.,1.) : -clamp((-c-.12)*.8,0.,1.); }
      void main(){ vec3 c=vec3(0.); float m=0.; for(int i=0;i<4;i++){ vec2 u=vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx; c+=min(at(tC,u).rgb,vec3(9.)); float k=coc(lin(at(tD,u).r)); m = i==0? k : (abs(k)<abs(m)? k : m); }
      gl_FragColor=vec4(c*.25,m*uA); }`,[`tC`,`tD`,`uF`,`uA`,`uPx`,`uNear`,`uFar`,`uS`,`uM`]),this.bright=r(sf+`uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++) c+=at(tC,vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx*2.).rgb; c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.9,2.6,l),1.); }`,[`tC`,`uPx`,`uS`,`uM`]),this.gauss=r(sf+`uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=at(tC,vUv).rgb*.227; c+=(at(tC,vUv+uPx*1.385).rgb+at(tC,vUv-uPx*1.385).rgb)*.316; c+=(at(tC,vUv+uPx*3.23).rgb+at(tC,vUv-uPx*3.23).rgb)*.0703; gl_FragColor=vec4(c,1.); }`,[`tC`,`uPx`,`uS`,`uM`]),this.out=r(sf+`uniform sampler2D tC,tB,tG; uniform vec2 uPx,uS; uniform float uDof,uBloom,uHurt,uStorm,uFade,uT,uAsp,uK; varying vec2 vUv;
      vec3 aces(vec3 v){ v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.); }
      vec3 tn(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); }
      void main(){ vec3 c=at(tC,vUv).rgb; float dz=0.; vec4 b=vec4(0.); if(uDof>0.){ b=at(tB,vUv); dz=smoothstep(.06,.3,b.a); }
      /* 對到焦的地方：和上下左右比一比，把邊緣拉利，放大之後觸角與細毛才不糊。先壓亮部再比，亮點旁邊才不會出現黑邊 */
      if(uK>0. && dz<1.){ vec3 m=tn(c), n=tn(at(tC,vUv+vec2(0.,uPx.y)).rgb), s=tn(at(tC,vUv-vec2(0.,uPx.y)).rgb), e=tn(at(tC,vUv+vec2(uPx.x,0.)).rgb), w=tn(at(tC,vUv-vec2(uPx.x,0.)).rgb); vec3 lo=min(m,min(min(n,s),min(e,w))), hi=max(m,max(max(n,s),max(e,w))); vec3 t=(hi-lo)*.12, q=clamp(clamp(m+(m*4.-n-s-e-w)*uK*(1.-dz),lo-t,hi+t),0.,.985); c=q/(1.-max(q.r,max(q.g,q.b))); }
      if(uDof>0.) c=mix(c,b.rgb,dz); if(uBloom>0.) c+=at(tG,vUv).rgb*.42;
      vec2 z=vUv/uS; c*=mix(vec3(1.),vec3(.78,.9,1.06),uStorm); c=aces(c*1.18); vec2 p=(z-.5)*vec2(min(uAsp,1.9)/1.6,1.); float r=dot(p,p); c*=1.-r*.62; 
      c=mix(c,c*c*(3.-2.*c),.16); c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.08); c=mix(c,vec3(.32,.02,.01)*(.4+c),uHurt*smoothstep(.08,.5,r)); c=pow(max(c,0.),vec3(1./2.2));
      c+=(fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.016; gl_FragColor=vec4(c*(1.-uFade),1.); }`,[`tC`,`tB`,`tG`,`uDof`,`uBloom`,`uHurt`,`uStorm`,`uFade`,`uT`,`uAsp`,`uPx`,`uS`,`uM`,`uK`])}blurOf(e){let t=this.blurs.get(e);return t||this.blurs.set(e,t=new vt({vertexShader:af,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tC:{value:null},uPx:{value:new pn},uM:{value:new pn(1,1)},uS:{value:new pn(1,1)},uR:{value:12}},fragmentShader:`uniform vec2 uM; vec4 at(sampler2D t,vec2 u){ return texture2D(t,clamp(u,vec2(0.),uM)); }uniform sampler2D tC; uniform vec2 uPx; uniform float uR; varying vec2 vUv;
      void main(){ vec4 c0=at(tC,vUv); float s0=abs(c0.a)*uR; vec3 c=c0.rgb; float tot=1.,cov=0.,ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
      const int N=${e}; for(int i=0;i<N;i++){ float r=sqrt((float(i)+.7)/float(N))*uR; ang+=2.39996; vec4 s=at(tC,vUv+vec2(cos(ang),sin(ang))*r*uPx); float z=abs(s.a)*uR; if(s.a>=c0.a) z=min(z,s0*1.6); float m=smoothstep(r-1.2,r+.8,z); c+=mix(c/tot,s.rgb,m); if(s.a<0.) cov+=m; tot+=1.; }
      gl_FragColor=vec4(c/tot,max(abs(c0.a),min(1.,cov/float(N)*1.6))); }`})),t}shaders(e){return[e.dof||e.bloom?this.pre:null,e.dof?this.blurOf(e.dof):null,e.bloom?this.bright:null,e.bloom?this.gauss:null].filter(e=>e)}get last(){return this.out}setQuality(e){this.q=e,e.dof&&(this.blur=this.blurOf(e.dof)),this.resize()}resize(){let e=innerWidth,t=innerHeight,n=devicePixelRatio||1,r=Math.min(this.q.pr,n),i=Math.max(16,Math.round(e*r)),a=Math.max(16,Math.round(t*r));this.r.setPixelRatio(Math.min(this.q.cv,n)),this.r.setSize(e,t,!0),this.at=0;let o={type:ha,depthBuffer:!1};if(this.rt&&this.rt.samples===this.q.samples)this.rt.setSize(i,a),this.a.setSize(i>>1,a>>1),this.b.setSize(i>>1,a>>1),this.c.setSize(i>>3,a>>3),this.d.setSize(i>>3,a>>3);else{for(let e of[this.rt,this.a,this.b,this.c,this.d])e?.dispose();this.rt=new hi(i,a,{type:ha,samples:this.q.samples}),this.rt.depthTexture=new _i(i,a,si),this.a=new hi(i>>1,a>>1,o),this.b=new hi(i>>1,a>>1,o),this.c=new hi(i>>3,a>>3,o),this.d=new hi(i>>3,a>>3,o)}}fit(){if(this.at!==this.scale){this.at=this.scale;for(let e of[this.rt,this.a,this.b,this.c,this.d]){let t=Math.max(2,Math.round(e.width*this.scale)),n=Math.max(2,Math.round(e.height*this.scale));e.viewport.set(0,0,t,n),e.scissor.set(0,0,t,n),e.scissorTest=this.scale<1}}}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}from(e,t,n=1,r=1){e.tC.value=t.texture,e.uPx.value.set(n/t.width,r/t.height),e.uS.value.set(t.viewport.z/t.width,t.viewport.w/t.height),e.uM.value.set((t.viewport.z-.5)/t.width,(t.viewport.w-.5)/t.height)}render(e,t,n=!0){this.fit();let r=this.r,i=this.q;r.info.autoReset=!1,r.info.reset(),r.setRenderTarget(this.rt),r.render(e,t),this.stats.calls=r.info.render.calls,this.stats.tris=r.info.render.triangles;let a=n&&i.dof>0,o=this.pre.uniforms;if((a||i.bloom)&&(this.from(o,this.rt),o.tD.value=this.rt.depthTexture,o.uF.value=this.focus,o.uA.value=this.aperture,o.uNear.value=t.near,o.uFar.value=t.far,this.pass(this.pre,this.a)),a){let e=this.blur.uniforms;this.from(e,this.a),e.uR.value=Math.max(5,this.a.viewport.w*.026),this.pass(this.blur,this.b)}if(i.bloom){this.from(this.bright.uniforms,a?this.b:this.a),this.pass(this.bright,this.c);let e=this.gauss.uniforms;for(let t=0;t<2;t++)this.from(e,this.c,1+t,0),this.pass(this.gauss,this.d),this.from(e,this.d,0,1+t),this.pass(this.gauss,this.c)}let s=this.out.uniforms;this.from(s,this.rt),s.tB.value=this.b.texture,s.tG.value=this.c.texture,s.uDof.value=+!!a,s.uBloom.value=+!!i.bloom,s.uHurt.value=this.hurt,s.uStorm.value=this.storm,s.uFade.value=this.fade,s.uT.value=performance.now()/1e3%10,s.uAsp.value=t.aspect,s.uK.value=i.name===`low`?0:.22,this.pass(this.out,null)}},lf=new Tn,uf=new C,df=null,ff=0,pf=-1,mf=()=>{ff++},hf=class{seg;lv;mesh;w;n;pick;cnt;off;key;k=0;constructor(e,t,n,r,i,a,o){this.seg=r,this.lv=i,this.w=4+i*2,this.n=r.length/this.w,this.pick=new Uint8Array(this.n).fill(i-1),this.cnt=new Int32Array(this.n),this.off=new Int32Array(this.n),this.key=new Float32Array(this.n);let s=this.mesh=new j(t,n);s.name=e,s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.castShadow=a,s.receiveShadow=!0,o&&(s.customDepthMaterial=o),s.onBeforeRender=(e,t,n)=>this.gather(n,!0),s.onAfterRender=e=>this.rest(e),a&&(s.onBeforeShadow=(e,t,n,r)=>this.gather(r,!1),s.onAfterShadow=e=>this.rest(e))}lod(e){let t=this.seg,n=this.w;for(let r=0;r<this.n;r++)this.pick[r]=Math.min(this.lv-1,e(t[r*n],t[r*n+2],t[r*n+3]))}gather(e,t){if(this.mesh.layers.isEnabled(31)){this.k=0,this.mesh.geometry.setDrawRange(0,3);return}(e!==df||ff!==pf)&&(df=e,pf=ff,lf.setFromProjectionMatrix(uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem));let n=this.seg,r=this.w,i=lf.planes,a=e.matrixWorld.elements,o=this.key,s=0;for(let e=0;e<this.n;e++){let c=e*r,l=n[c],u=n[c+1],d=n[c+2],f=n[c+3],p=!0;for(let e=0;e<6;e++){let t=i[e],n=t.normal;if(n.x*l+n.y*u+n.z*d+t.constant<-f){p=!1;break}}if(!p)continue;let m=c+4+this.pick[e]*2,h=n[m+1],g=n[m]*4;if(!h)continue;if(!t){this.cnt[s]=h,this.off[s++]=g;continue}let _=l-a[12],v=u-a[13],y=d-a[14],b=Math.max(0,Math.sqrt(_*_+v*v+y*y)-f),x=s++;for(;x>0&&o[x-1]>b;)o[x]=o[x-1],this.cnt[x]=this.cnt[x-1],this.off[x]=this.off[x-1],x--;o[x]=b,this.cnt[x]=h,this.off[x]=g}this.k=s,s?this.mesh.geometry.setDrawRange(this.off[0]/4,this.cnt[0]):this.mesh.geometry.setDrawRange(0,0)}rest(e){let t=this.k-1;if(t<1)return;let n=e.getContext(),r=e.extensions.has(`WEBGL_multi_draw`)?e.extensions.get(`WEBGL_multi_draw`):null,i=e.info.render;if(r)r.multiDrawElementsWEBGL(n.TRIANGLES,this.cnt,1,n.UNSIGNED_INT,this.off,1,t),i.calls++;else{for(let e=1;e<=t;e++)n.drawElements(n.TRIANGLES,this.cnt[e],n.UNSIGNED_INT,this.off[e]);i.calls+=t}for(let e=1;e<=t;e++)i.triangles+=this.cnt[e]/3}},gf=new Map,_f=0,vf,yf=new Promise((e,t)=>vf=t);yf.catch(()=>{});var bf=class{w=null;left=new Map;dead=!1;make(){try{let e=this.w=new Worker(new URL(new URL(`worker-BhWkhaof.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=e=>{let{id:t,part:n,data:r}=e.data;gf.get(t)?.(n,r)},e.onerror=()=>this.fail()}catch{this.fail()}}fail(){if(this.dead)return;this.dead=!0,this.w=null;let e=[...this.left];this.left.clear();for(let[t,n]of e)this.own(t,n)}own(e,t){xa(()=>import(`./core-Dgj8tVu_.js`).then(n=>()=>n.run(t,(t,n)=>gf.get(e)?.(t,n))),__vite__mapDeps([0,1]),import.meta.url).catch(vf)}send(e,t){let n=++_f;gf.set(n,(r,i)=>{(e.op!==`world`||r===`flow`)&&(this.left.delete(n),gf.delete(n)),t(r,i)}),!this.w&&!this.dead&&this.make(),this.dead?this.own(n,e):(this.left.set(n,e),this.w.postMessage({id:n,job:e}))}open(){!this.w&&!this.dead&&this.make()}},xf=new bf,Sf=new bf,Cf=(e,t)=>Promise.race([new Promise(n=>e.send(t,(e,t)=>n(t))),yf]),wf=null,Tf=new Map,Ef={open(){xf.open(),Sf.open()},ahead(e,t,n){wf={k:e+t+`+`+n,w:Ef.world(e,t,n)}},world(e,t,n){if(wf){let r=wf;if(wf=null,r.k===e+t+`+`+n)return r.w}let r={},i=e=>{let t=Promise.race([new Promise(t=>r[e]=t),yf]);return t.catch(()=>{}),t},a={heights:i(`heights`),ground:i(`ground`),parts:i(`parts`),flow:i(`flow`)};return xf.send({op:`world`,map:e,mound:t,mound2:n},(e,t)=>r[e](t)),a},flow(e,t,n){xf.send({op:`flow`,R:e,bridges:t},(e,t)=>n(t))},body(e){let t=Tf.get(e);return t||Tf.set(e,t=Cf(Sf,{op:`model`,key:e})),t},food(e){return Cf(Sf,{op:`model`,key:e})},nest(e){return Cf(Sf,{op:`nest`,open:e.slice()})}},ep=`
attribute float aPart; uniform highp sampler2D tPart;
mat4 partM(){ int r=gl_InstanceID, c=int(aPart+.5)*4; vec4 a=texelFetch(tPart,ivec2(c,r),0), b=texelFetch(tPart,ivec2(c+1,r),0), d=texelFetch(tPart,ivec2(c+2,r),0); return mat4(a.x,b.x,d.x,0.,a.y,b.y,d.y,0.,a.z,b.z,d.z,0.,a.w,b.w,d.w,1.); }
float partRim(){ return texelFetch(tPart,ivec2(int(aPart+.5)*4+3,gl_InstanceID),0).a; }
vec3 partTint(){ return texelFetch(tPart,ivec2(int(aPart+.5)*4+3,gl_InstanceID),0).rgb; }
`,tp={adopt:async(e,t)=>{},put:(e,t)=>{e.needsUpdate=!0}},np=new ct(new Float32Array,3),rp=class{src;cap;mesh;n=0;shadowN=-1;parts=0;first=[];tex;data;ready=!1;geo=new xn;job=null;solid=0;hair=!1;constructor(e,t,n,r,i,a=!0){this.src=t,this.cap=i;for(let e of n)this.first.push(this.parts),this.parts+=e;this.geo.instanceCount=0;for(let e of[`position`,`normal`,`color`])this.geo.setAttribute(e,np);this.data=new Float32Array(this.parts*4*i*4),this.tex=new sr(this.data,this.parts*4,i,ir,br),this.tex.needsUpdate=!0;let o={tPart:{value:this.tex}},s=this.mesh=new j(this.geo,r(o));if(s.name=t,s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.castShadow=a,s.receiveShadow=!0,s.visible=!1,a){let e=0;s.customDepthMaterial=function(e){let t=new Te({side:2});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+ep).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed=(partM()*vec4(transformed,1.)).xyz;`)},t.customProgramCacheKey=()=>`partDepth`,t}(o),s.onBeforeShadow=()=>{e=this.geo.instanceCount,this.shadowN>=0&&!s.layers.isEnabled(31)&&(this.geo.instanceCount=this.shadowN),this.hair&&this.geo.setDrawRange(0,this.solid)},s.onAfterShadow=()=>{this.geo.instanceCount=e,this.hair&&this.geo.setDrawRange(0,1/0)}}e.add(s)}want(e=!1,t=tp.adopt){return this.job??=Ef.body(this.src).then(async n=>{ve(n.geo,this.geo),this.solid=n.solid,this.hair=n.solid<n.geo.i.length,await t(this.mesh,e),this.ready=!0,this.show()})}set(e,t,n,r=1,i=r,a=r,o=0){let s=n.elements,c=this.data,l=(e*this.parts+t)*16;c[l++]=s[0],c[l++]=s[4],c[l++]=s[8],c[l++]=s[12],c[l++]=s[1],c[l++]=s[5],c[l++]=s[9],c[l++]=s[13],c[l++]=s[2],c[l++]=s[6],c[l++]=s[10],c[l++]=s[14],c[l++]=r,c[l++]=i,c[l++]=a,c[l]=o}row(e,t,n){this.at=e*this.parts;let r=this.ink;r[0]=t.r,r[1]=t.g,r[2]=t.b,r[3]=n}at=0;ink=new Float32Array(4);part(e,t){let n=t.elements,r=this.data,i=this.ink,a=(this.at+e)*16;r[a++]=n[0],r[a++]=n[4],r[a++]=n[8],r[a++]=n[12],r[a++]=n[1],r[a++]=n[5],r[a++]=n[9],r[a++]=n[13],r[a++]=n[2],r[a++]=n[6],r[a++]=n[10],r[a++]=n[14],r[a++]=i[0],r[a++]=i[1],r[a++]=i[2],r[a]=i[3]}copy(e,t,n){let r=this.parts*16,i=this.data,a=t.data;for(let t=0,o=e*r,s=n*r;t<r;t++)i[o+t]=a[s+t]}show(){this.geo.instanceCount=this.n,this.mesh.visible=this.ready&&(this.n>0||this.shadowN>0)}flush(e=this.n){this.n=e,this.show();let t=Math.max(e,this.shadowN);t>0&&this.ready&&tp.put(this.tex,t)}};function ip(e,t){if(!t&&!e.was||(e.was=t,!t))return;let n=e.range??={start:0,count:0};n.count=t*e.itemSize,e.clearUpdateRanges(),e.updateRanges.push(n),e.needsUpdate=!0}var ap=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener(`message`,this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:t,msg:n,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(n,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let r=this._getIdleWorker();r===-1?this.queue.push({resolve:n,msg:e,transfer:t}):(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=n,this.workers[r].postMessage(e,t))})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},op=0x3b9b9cf1,sp=0x3b9b9cf4,cp=0x3b9b9cf5,lp=0x3b9bcbd4,up=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var dp=[171,75,84,88,32,50,48,187,13,10,26,10];function fp(e){return new TextDecoder().decode(e)}var pp,mp,hp,gp={env:{emscripten_notify_memory_growth:function(e){hp=new Uint8Array(mp.exports.memory.buffer)}}},_p=class{init(){return pp||=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+vp).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,gp)).then(this._init):WebAssembly.instantiate(Buffer.from(vp,`base64`),gp).then(this._init)}_init(e){mp=e.instance,gp.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!mp)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=mp.exports.malloc(n);hp.set(e,r),t||=Number(mp.exports.ZSTD_findDecompressedSize(r,n));let i=mp.exports.malloc(t),a=mp.exports.ZSTD_decompress(i,t,r,n),o=hp.slice(i,i+a);return mp.exports.free(r),mp.exports.free(i),o}},vp=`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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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`,yp=`display-p3`,bp=`display-p3-linear`;({...oe.spaces[ce]});var xp=``,Sp=``,Cp=new WeakMap,wp=0,Tp,Ep=class e extends he{constructor(e){super(e),this.transcoderPath=``,this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new ap,this.workerSourceURL=``,this.workerConfig=null,typeof MSC_TRANSCODER<`u`&&console.warn(`THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`)}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn(`KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature(`texture-compression-astc`),astcHDRSupported:!1,etc1Supported:e.hasFeature(`texture-compression-etc1`),etc2Supported:e.hasFeature(`texture-compression-etc2`),dxtSupported:e.hasFeature(`texture-compression-s3tc`),bptcSupported:e.hasFeature(`texture-compression-bc`),pvrtcSupported:e.hasFeature(`texture-compression-pvrtc`)}:(this.workerConfig={astcSupported:e.extensions.has(`WEBGL_compressed_texture_astc`),astcHDRSupported:e.extensions.has(`WEBGL_compressed_texture_astc`)&&e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),etc1Supported:e.extensions.has(`WEBGL_compressed_texture_etc1`),etc2Supported:e.extensions.has(`WEBGL_compressed_texture_etc`),dxtSupported:e.extensions.has(`WEBGL_compressed_texture_s3tc`),bptcSupported:e.extensions.has(`EXT_texture_compression_bptc`),pvrtcSupported:e.extensions.has(`WEBGL_compressed_texture_pvrtc`)||e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`)},typeof navigator<`u`&&navigator.platform!==void 0&&navigator.userAgent!==void 0&&navigator.platform.indexOf(`Linux`)>=0&&navigator.userAgent.indexOf(`Android`)<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new ua(this.manager);t.setWithCredentials(this.withCredentials);let n=new ua(this.manager),r,i;n.setWithCredentials(this.withCredentials),n.setResponseType(`arraybuffer`),this.transcoderPath===``?(r=t.loadAsync(Sp),i=n.loadAsync(xp)):(t.setPath(this.transcoderPath),r=t.loadAsync(`basis_transcoder.js`),n.setPath(this.transcoderPath),i=n.loadAsync(`basis_transcoder.wasm`)),this.transcoderPending=Promise.all([r,i]).then(([t,n])=>{let r=e.BasisWorker.toString(),i=[`/* constants */`,`let _EngineFormat = `+JSON.stringify(e.EngineFormat),`let _EngineType = `+JSON.stringify(e.EngineType),`let _TranscoderFormat = `+JSON.stringify(e.TranscoderFormat),`let _BasisFormat = `+JSON.stringify(e.BasisFormat),`/* basis_transcoder.js */`,t,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{let e=new Worker(this.workerSourceURL),t=this.transcoderBinary.slice(0);return e.postMessage({type:`init`,config:this.workerConfig,transcoderBinary:t},[t]),e})}),wp>0&&console.warn(`THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`),wp++}return this.transcoderPending}load(e,t,n,r){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new ua(this.manager);i.setPath(this.path),i.setCrossOrigin(this.crossOrigin),i.setWithCredentials(this.withCredentials),i.setRequestHeader(this.requestHeader),i.setResponseType(`arraybuffer`),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Cp.has(e))return Cp.get(e).promise.then(t).catch(n);this._createTexture(e).then(e=>t?t(e):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:r,data:{faces:i,width:a,height:o,format:s,type:c,dfdFlags:l}}=e,u;if(n===`error`)return Promise.reject(r);if(t.faceCount===6)u=new ht(i,s,c);else{let e=i[0].mipmaps;u=t.layerCount>1?new yt(e,a,o,t.layerCount,s,c):new St(e,a,o,s,c)}return u.minFilter=i[0].mipmaps.length===1?_e:pr,u.magFilter=_e,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=am(t),u.premultiplyAlpha=!!(l&1),u}async _createTexture(e,t={}){let n=function(e){let t=new Uint8Array(e.buffer,e.byteOffset,dp.length);if(t[0]!==dp[0]||t[1]!==dp[1]||t[2]!==dp[2]||t[3]!==dp[3]||t[4]!==dp[4]||t[5]!==dp[5]||t[6]!==dp[6]||t[7]!==dp[7]||t[8]!==dp[8]||t[9]!==dp[9]||t[10]!==dp[10]||t[11]!==dp[11])throw Error(`Missing KTX 2.0 identifier.`);let n={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},r=17*Uint32Array.BYTES_PER_ELEMENT,i=new up(e,dp.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=3*Math.max(n.levelCount,1)*8,f=new up(e,dp.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new up(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&t.channelType?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new up(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=fp(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=fp(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}b._skip(e%4?4-e%4:0)}if(u<=0)return n;let x=new up(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,ee=k+w,te=ee+T,A=te+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+ee,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+te,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+A,D)},n}(new Uint8Array(e)),r=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return im(n);let i=t,a=this.init().then(()=>this.workerPool.postMessage({type:`transcode`,buffer:e,taskConfig:i},[e])).then(e=>this._createTextureFrom(e.data,n));return Cp.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),wp--}};Ep.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},Ep.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},Ep.EngineFormat={RGBAFormat:ir,RGBA_ASTC_4x4_Format:fr,RGB_BPTC_UNSIGNED_Format:mr,RGBA_BPTC_Format:cn,RGBA_ETC2_EAC_Format:xr,RGBA_PVRTC_4BPPV1_Format:n,RGBA_S3TC_DXT5_Format:x,RGB_ETC1_Format:t,RGB_ETC2_Format:Sn,RGB_PVRTC_4BPPV1_Format:ge,RGBA_S3TC_DXT1_Format:wr},Ep.EngineType={UnsignedByteType:ri,HalfFloatType:ha,FloatType:br},Ep.BasisWorker=function(){let e,t,n,r=_EngineFormat,i=_EngineType,a=_TranscoderFormat,o=_BasisFormat;self.addEventListener(`message`,function(n){let r=n.data;switch(r.type){case`init`:e=r.config,s(r.transcoderBinary);break;case`transcode`:t.then(()=>{try{let{faces:e,buffers:t,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}=c(r.buffer);self.postMessage({type:`transcode`,id:r.id,data:{faces:e,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}},t)}catch(e){console.error(e),self.postMessage({type:`error`,id:r.id,error:e.message})}})}});function s(e){t=new Promise(t=>{n={wasmBinary:e,onRuntimeInitialized:t},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`)})}function c(t){let r=new n.KTX2File(new Uint8Array(t)),a;function s(){r.close(),r.delete()}if(!r.isValid())throw s(),Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`);if(r.isUASTC())a=o.UASTC;else if(r.isETC1S())a=o.ETC1S;else if(r.isHDR())a=o.UASTC_HDR;else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);let c=r.getWidth(),l=r.getHeight(),p=r.getLayers()||1,m=r.getLevels(),h=r.getFaces(),g=r.getHasAlpha(),_=r.getDFDFlags(),{transcoderFormat:v,engineFormat:y,engineType:b}=function(t,n,r,i){let a=u[t];for(let o=0;o<a.length;o++){let s=a[o];if((!s.if||e[s.if])&&s.basisFormat.includes(t)&&!(i&&s.transcoderFormat.length<2)&&(!s.needsPowerOfTwo||d(n)&&d(r)))return{transcoderFormat:s.transcoderFormat[+!!i],engineFormat:s.engineFormat[+!!i],engineType:s.engineType[0]}}throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`)}(a,c,l,g);if(!c||!l||!m)throw s(),Error(`THREE.KTX2Loader:	Invalid texture`);if(!r.startTranscoding())throw s(),Error(`THREE.KTX2Loader: .startTranscoding failed`);let x=[],S=[];for(let e=0;e<h;e++){let t=[];for(let n=0;n<m;n++){let a=[],o,c;for(let t=0;t<p;t++){let l=r.getImageLevelInfo(n,t,e);e===0&&n===0&&t===0&&(l.origWidth%4!=0||l.origHeight%4!=0)&&console.warn(`THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`),m>1?(o=l.origWidth,c=l.origHeight):(o=l.width,c=l.height);let u=new Uint8Array(r.getImageTranscodedSizeInBytes(n,t,0,v)),d=r.transcodeImage(u,n,t,e,v,0,-1,-1);if(b===i.HalfFloatType&&(u=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!d)throw s(),Error(`THREE.KTX2Loader: .transcodeImage failed.`);a.push(u)}let l=f(a);t.push({data:l,width:o,height:c}),S.push(l.buffer)}x.push({mipmaps:t,width:c,height:l,format:y,type:b})}return s(),{faces:x,buffers:S,width:c,height:l,hasAlpha:g,dfdFlags:_,format:y,type:b}}let l=[{if:`astcSupported`,basisFormat:[o.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[r.RGBA_ASTC_4x4_Format,r.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:`bptcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[r.RGBA_BPTC_Format,r.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:`dxtSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[r.RGBA_S3TC_DXT1_Format,r.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:`etc2Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[r.RGB_ETC2_Format,r.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:`etc1Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1],engineFormat:[r.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:`pvrtcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[r.RGB_PVRTC_4BPPV1_Format,r.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:`bptcSupported`,basisFormat:[o.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[r.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[r.RGBAFormat,r.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[r.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:l.filter(e=>e.basisFormat.includes(o.ETC1S)).sort((e,t)=>e.priorityETC1S-t.priorityETC1S),[o.UASTC]:l.filter(e=>e.basisFormat.includes(o.UASTC)).sort((e,t)=>e.priorityUASTC-t.priorityUASTC),[o.UASTC_HDR]:l.filter(e=>e.basisFormat.includes(o.UASTC_HDR)).sort((e,t)=>e.priorityHDR-t.priorityHDR)};function d(e){return e<=2||!(e&e-1)&&e!==0}function f(e){if(e.length===1)return e[0];let t=0;for(let n=0;n<e.length;n++){let r=e[n];t+=r.byteLength}let n=new Uint8Array(t),r=0;for(let t=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.byteLength}return n}};var em=new Set([ir,r,w,Ee]),tm=new Set([91]),nm={109:ir,103:w,100:Ee,97:ir,83:w,76:Ee,91:ir,43:ir,37:ir,22:w,16:w,15:Ee,9:Ee,123:r,122:r,152:xr,148:Sn,153:e,154:te,155:rr,156:O,1000066e3:fr,158:fr,157:fr,[lp]:gr,166:gr,165:gr,134:wr,133:wr,132:be,131:be,138:x,137:x,140:dt,139:nr,142:H,141:tr,146:cn,145:cn,[cp]:n,[op]:n,[sp]:tt,1000054e3:tt},rm={109:br,103:br,100:br,97:ha,83:ha,76:ha,91:ui,43:ri,37:ri,22:ri,16:ri,15:ri,9:ri,123:oi,122:ii,152:ri,148:ri,153:ri,154:ri,155:ri,156:ri,1000066e3:ha,158:ri,157:ri,[lp]:ha,166:ri,165:ri,134:ri,133:ri,132:ri,131:ri,138:ri,137:ri,140:ri,139:ri,142:ri,141:ri,146:ri,145:ri,[cp]:ri,[op]:ri,[sp]:ri,1000054e3:ri};async function im(e){let{vkFormat:t}=e,n;if(nm[t]===void 0)throw Error(`THREE.KTX2Loader: Unsupported vkFormat: `+t);rm[t]===void 0&&console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: `+t),e.supercompressionScheme===2&&(Tp||=new Promise(async e=>{let t=new _p;await t.init(),e(t)}),n=await Tp);let r=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),o=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,c=e.levels[i],l,u;if(e.supercompressionScheme===0)l=c.levelData;else if(e.supercompressionScheme===2)l=n.decode(c.levelData,c.uncompressedByteLength);else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);u=rm[t]===1015?new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):rm[t]===1016||rm[t]===1012?new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):rm[t]===35902||rm[t]===35899?new Uint32Array(l.buffer,l.byteOffset,l.byteLength/Uint32Array.BYTES_PER_ELEMENT):l,r.push({data:u,width:a,height:o,depth:s})}let i=e.levelCount===0||r.length>1,a;if(em.has(nm[t]))a=e.pixelDepth===0?new sr(r[0].data,e.pixelWidth,e.pixelHeight):new nn(r[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),a.minFilter=i?ut:ee,a.magFilter=ee,a.generateMipmaps=e.levelCount===0,a.normalized=tm.has(t);else{if(e.pixelDepth>0)throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);a=new St(r,e.pixelWidth,e.pixelHeight),a.minFilter=i?pr:_e,a.magFilter=_e}return a.mipmaps=r,a.type=rm[t],a.format=nm[t],a.colorSpace=am(e),a.needsUpdate=!0,Promise.resolve(a)}function am(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?ce:dr:t.colorPrimaries===10?t.transferFunction===2?yp:bp:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),``)}var om={clear:{name:`晴朗`,dir:[-.52,.5,-.69],sun:[1,.86,.66],si:4.8,ei:.7,fog:[.5,.52,.3],fd:.00235,tint:[1,1,1],glow:[1,.8,.5]},dusk:{name:`夕陽`,dir:[-.72,.24,-.62],sun:[1,.55,.26],si:5.2,ei:.55,fog:[.6,.34,.17],fd:.0029,tint:[1.12,.7,.46],glow:[1.5,.62,.2]},mist:{name:`晨霧`,dir:[.42,.46,-.78],sun:[1,.94,.82],si:2.2,ei:1.05,fog:[.6,.65,.58],fd:.0078,tint:[.92,1,.97],glow:[.7,.68,.58]},cloudy:{name:`陰天`,dir:[-.3,.8,-.5],sun:[.92,.96,1],si:1.7,ei:1.2,fog:[.4,.45,.4],fd:.003,tint:[.82,.88,.95],glow:[.2,.2,.2],storm:.3},rain:{name:`細雨`,dir:[-.4,.7,-.6],sun:[.8,.9,1],si:1.5,ei:1.15,fog:[.28,.33,.33],fd:.0034,tint:[.85,.92,1],glow:[.15,.17,.2],storm:.6,rain:.55,wind:1.6},windy:{name:`強風`,dir:[.55,.52,-.65],sun:[1,.92,.76],si:4.4,ei:.8,fog:[.46,.54,.4],fd:.0022,tint:[.96,1.02,1.08],glow:[.9,.8,.6],wind:3.4},moon:{name:`月夜`,dir:[.4,.66,-.64],sun:[.62,.78,1],si:6.4,ei:1.75,fog:[.085,.13,.18],fd:.0028,tint:[.36,.5,.74],glow:[.75,.95,1.3],fly:!0},kmorning:{name:`清晨`,dir:[.14,.42,.9],sun:[1,.8,.54],si:6,ei:.62,fog:[.42,.36,.29],fd:7e-4,tint:[1,.96,.88],glow:[1,.86,.62]},knight:{name:`深夜`,dir:[.12,.52,.85],sun:[.62,.78,1],si:7.4,ei:1.35,fog:[.05,.078,.13],fd:9e-4,tint:[.18,.29,.52],glow:[.55,.8,1.3],lamp:[1.5,.75,.28]},kevening:{name:`開燈的晚上`,dir:[.18,.95,.24],sun:[1,.86,.66],si:3.6,ei:.72,fog:[.36,.3,.23],fd:8e-4,tint:[.8,.72,.6],glow:[.1,.12,.2],lamp:[.7,.5,.3]},bmorning:{name:`陽台的早晨`,dir:[-.44,.5,-.72],sun:[1,.88,.7],si:4.9,ei:.8,fog:[.56,.57,.5],fd:.0011,tint:[1,1,1],glow:[1,.82,.55]},brain:{name:`陽台的雨`,dir:[-.35,.72,-.6],sun:[.8,.9,1],si:1.7,ei:1.15,fog:[.31,.36,.39],fd:.0021,tint:[.62,.7,.8],glow:[.14,.16,.2],storm:.5,rain:.5,wind:1.5},bnoon:{name:`陽台的午後`,dir:[.3,.78,-.54],sun:[1,.94,.82],si:5,ei:.85,fog:[.6,.64,.6],fd:9e-4,tint:[1.04,1.06,1.08],glow:[.8,.75,.6],wind:1.3},bsunset:{name:`陽台的黃昏`,dir:[-.5,.27,-.82],sun:[1,.58,.3],si:5.4,ei:.66,fog:[.62,.38,.27],fd:.0013,tint:[1.12,.72,.55],glow:[1.6,.68,.26],lamp:[.9,.5,.2]}},sm=`
#ifndef saturate
#define saturate(a) clamp(a,0.,1.)
#endif
uniform sampler2D tP; uniform float uStorm,uRoom; uniform vec3 uSun,uSkyT,uGlow,uLamp;
float bx(vec2 p,vec2 c,vec2 h,float s){ vec2 q=abs(p-c)-h; return smoothstep(s,-s,max(q.x,q.y)); }
// 失焦的廚房：把方向投到房間的六面牆上
vec3 roomCol(vec3 d){
  d+=vec3(1e-4,1e-4,1e-4); vec3 c=vec3(0.); vec3 o=vec3(0.,14.,0.), lo=vec3(-1500.,0.,-700.), hi=vec3(2300.,2500.,3300.); vec3 t=max((lo-o)/d,(hi-o)/d); float k=min(t.x,min(t.y,t.z)); vec3 p=o+d*k;
  vec3 wall=vec3(.62,.56,.47)*uSkyT*.8;
  if(k==t.y) { c=wall*.55; if(d.y>0.) c=wall*1.05+uLamp*.05+vec3(7.,5.6,4.)*smoothstep(.3,.12,uGlow.r)*bx(p.xz,vec2(420.,560.),vec2(300.,300.),60.); }
  else if(k==t.z){ if(d.z>0.){ c=wall*.75; float w=bx(p.xy,vec2(1300.,1550.),vec2(760.,620.),45.); float bar=1.-.75*max(bx(p.xy,vec2(1300.,1550.),vec2(24.,640.),18.),bx(p.xy,vec2(1300.,1720.),vec2(780.,20.),18.)); vec3 sky=mix(vec3(1.1,1.02,.86),vec3(.75,.95,1.25),smoothstep(1000.,2150.,p.y))*3.2*uSkyT; c=mix(c,sky*bar+uGlow*bar*.9,w); c=mix(c,vec3(.2,.13,.08)*uSkyT,bx(p.xy,vec2(-300.,420.),vec2(560.,430.),30.)*.85); }
    else { c=mix(vec3(.3,.34,.33),vec3(.38,.42,.4),step(.5,fract(p.x/520.)))*uSkyT; c=mix(vec3(.05,.045,.04)*uSkyT,c,smoothstep(90.,150.,p.y)); c=mix(c,vec3(.72,.68,.6)*uSkyT,smoothstep(820.,860.,p.y)); } }
  else if(d.x<0.){ c=wall*.7; c=mix(c,vec3(.55,.58,.6)*uSkyT,bx(p.zy,vec2(350.,850.),vec2(330.,850.),25.)); float dr=bx(p.zy,vec2(1900.,950.),vec2(420.,960.),40.); c=mix(c,vec3(.32,.26,.2)*uSkyT+uLamp*1.7,dr); }
  else { c=wall*.85; c+=uLamp*(1.5*bx(p.zy,vec2(500.,1010.),vec2(900.,16.),14.)+.55*bx(p.zy,vec2(500.,760.),vec2(880.,230.),120.)*smoothstep(500.,1000.,p.y)); c+=vec3(.05,.9,.7)*bx(p.zy,vec2(-120.,640.),vec2(46.,13.),7.)*(1.-smoothstep(.2,.7,uSkyT.g))*2.2; c=mix(c,vec3(.25,.16,.09)*uSkyT,bx(p.zy,vec2(1500.,700.),vec2(700.,60.),25.)+bx(p.zy,vec2(900.,350.),vec2(40.,340.),20.)+bx(p.zy,vec2(2100.,350.),vec2(40.,340.),20.)); }
  return c+uLamp*.018;
}
vec3 yardCol(vec3 d){
  float az=atan(d.x,d.z)/3.14159265+1.; float el=asin(clamp(d.y,-1.,1.));
  float v=smoothstep(-.32,.78,el); vec3 p=pow(texture2D(tP,vec2(az,clamp(v,.015,.985))).rgb,vec3(2.2));
  vec3 zen=mix(vec3(.62,.78,.95),vec3(1.,.93,.76),saturate(dot(d,uSun)*.6+.3)); vec3 c=mix(p*1.25,zen*1.25,smoothstep(.45,1.05,el))*uSkyT;
  c=mix(c,vec3(.05,.055,.03)*uSkyT,smoothstep(-.2,-.6,el));
  float s=saturate(dot(d,uSun)); c+=uGlow*(pow(s,6.)*.55+pow(s,60.)*1.2)*(1.-uStorm);
  vec3 g=vec3(dot(c,vec3(.3,.5,.2))); return mix(c,g*vec3(.42,.5,.58),uStorm*.82);
}
// 失焦的陽台：前面是欄杆、對面的樓與天空，背後是牆與落地窗，頭上是樓上的陽台
float hs(float n){ return fract(sin(n*127.1)*43758.5453); }
vec3 openCol(vec3 d){
  float s=saturate(dot(d,uSun)), el=d.y, az=atan(d.x,-d.z); vec3 hor=mix(vec3(.86,.9,.93),vec3(1.05,.9,.7),saturate(uGlow.r-.4)*saturate(dot(normalize(d.xz+1e-4),normalize(uSun.xz))*.5+.5)), c=mix(hor,vec3(.36,.58,.9),smoothstep(-.02,.75,el))*1.35;
  float cl=sin(az*3.1+el*5.)*.5+sin(az*7.3-el*11.+1.7)*.3+sin(az*13.+el*23.)*.2; c=mix(c,vec3(1.15,1.12,1.06),smoothstep(.1,.9,cl)*.55*smoothstep(.02,.3,el)*(1.-smoothstep(.7,1.,el)));
  c=c*uSkyT+uGlow*(pow(s,5.)*.5+pow(s,70.)*1.5)*(1.-uStorm);
  for(int i=0;i<2;i++){ float f=float(i), w=f<.5?7.:4.3, x=az*w+f*3.3, id=floor(x), u=fract(x), h=f<.5?.09+.17*hs(id+3.):.03+.13*hs(id+41.); float b=smoothstep(h+.018,h-.018,el)*smoothstep(0.,.07,u)*smoothstep(1.,.93,u);
    vec3 q=mix(vec3(.62,.6,.58),vec3(.5,.56,.62),hs(id+9.+f*7.))*(f<.5?.62:.5)*uSkyT; float win=smoothstep(.3,.45,abs(fract(u*5.)-.5))*smoothstep(.3,.45,abs(fract(el*46.)-.5)); q=mix(q*1.06,q*.72,win); q+=uLamp*win*step(.62,hs(id*7.+floor(u*5.)+floor(el*46.)*3.))*1.6; c=mix(c,mix(q,hor*uSkyT*.8,f<.5?.34:.16),b); }
  c=mix(c,vec3(.2,.25,.14)*uSkyT*1.1,smoothstep(.02,-.05,el+.025*sin(az*17.)+.02*sin(az*41.))); return c;
}
vec3 balCol(vec3 d){
  d+=vec3(1e-4); vec3 o=vec3(0.,14.,0.), lo=vec3(-1500.,-300.,-640.), hi=vec3(1700.,2300.,1050.), t=max((lo-o)/d,(hi-o)/d); float k=min(t.x,min(t.y,t.z)); vec3 p=o+d*k, c; vec3 wall=vec3(.72,.69,.63)*uSkyT*.62;
  if(k==t.y){ if(d.y<0.){ vec2 g=abs(fract(p.xz/260.)-.5); c=mix(vec3(.42,.36,.3),vec3(.5,.44,.37),step(.5,fract(dot(floor(p.xz/260.),vec2(.5)))))*uSkyT*.55; c*=mix(.6,1.,smoothstep(.5,.47,max(g.x,g.y))); } else { c=wall*.8+vec3(.2,.2,.19)*uSkyT*smoothstep(300.,-640.,p.z); c+=(vec3(3.,2.3,1.5)*uLamp*1.4)*bx(p.xz,vec2(300.,420.),vec2(150.,150.),50.); } }
  else if(k==t.z&&d.z>0.){ c=wall; float dr=bx(p.xy,vec2(-150.,900.),vec2(700.,1130.),16.), fr=1.-smoothstep(10.,24.,abs(abs(p.x+150.)-350.)); vec3 gl=mix(vec3(.26,.32,.36)*uSkyT,openCol(reflect(d,vec3(0.,0.,1.)))*.5,.6)+uLamp*.85*smoothstep(1700.,300.,p.y); c=mix(c,mix(gl,vec3(.5,.5,.5)*uSkyT,fr*.8),dr); }
  else { vec2 q=k==t.z?p.xy:p.zy; c=openCol(d); float bar=smoothstep(13.,5.,abs(fract(q.x/122.)-.5)*122.)*smoothstep(760.,740.,q.y), rail=bx(q,vec2(0.,775.),vec2(4000.,26.),7.)+bx(q,vec2(0.,-170.),vec2(4000.,130.),10.); vec3 m=vec3(.13,.14,.15)*uSkyT+uGlow*.05; if(k==t.x&&d.x>0.){ c=mix(wall*.9,c,step(p.z,-60.)); bar*=step(p.z,-60.); rail*=step(p.z,-60.); } c=mix(c,m,saturate(bar+rail)); }
  vec3 g=vec3(dot(c,vec3(.3,.5,.2))); return mix(c,g*vec3(.62,.72,.82),uStorm*.5);
}
vec3 skyCol(vec3 d){ vec3 c=vec3(0.); if(uRoom>1.5) c=balCol(d); else if(uRoom>.5) c=roomCol(d); else c=yardCol(d); return c; }`,cm={uTime:{value:0},uWind:{value:1},uPlayer:{value:new fi},uWet:{value:0},uStorm:{value:0},uHero:{value:0},uPad:{value:[0,1,2].map(()=>new pi(0,0,1,0))},uJolt:{value:new pi(0,0,0,0)},uRoom:{value:0},uSkyT:{value:new q(1,1,1)},uGlow:{value:new q(1,.8,.5)},uLamp:{value:new q(0,0,0)}},lm=new fi(-.52,.5,-.69).normalize(),um={},dm={},fm=[],pm=e=>(um[e]??=new Ce,dm[e]??={value:um[e]}),mm=(e,t)=>{for(let[n,r]of Object.entries(t))pm(r),e[n]=um[r],fm.push({m:e,p:n,k:r});return e},hm=(e,t)=>{let n=um[e];um[e]=t,dm[e].value=t;for(let n of fm)n.k===e&&(n.m[n.p]=t);n?.dispose()},gm=[`blade`,`pano`],_m=e=>e.endsWith(`_n`),vm={yard:[`soil`,`moss`,`sand`,`rock`,`bark`,`blade`,`leaf`,`cookie`,`soil_n`,`moss_n`,`sand_n`,`rock_n`,`bark_n`,`cookie_n`,`pano`],kitchen:[`tile`,`sand`,`cookie`,`sand_n`,`cookie_n`,`pano`],nest:[`soil`,`rock`,`soil_n`],pot:[`soil`,`moss`,`sand`,`rock`,`blade`,`soil_n`,`moss_n`,`sand_n`,`rock_n`,`pano`]},ym=8,bm=new Map,xm=new Map,Sm=(e,t)=>(e.wrapS=e.wrapT=t===`pano`?ot:u,t===`pano`&&(e.wrapT=le),e.colorSpace=_m(t)?``:ce,e.anisotropy=ym,e),Cm=async e=>createImageBitmap(await(await fetch(e)).blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`}),wm=e=>{let t=Sm(new sr(new Uint8Array(_m(e)?[128,128,255,255]:[120,104,84,255]),1,1),e);return t.needsUpdate=!0,t},Tm=e=>{let t=bm.get(e);return t||(pm(e),bm.set(e,t=Cm(`./tex/s/${e}.webp`).then(t=>{let n=Sm(new Ce(t),e);n.flipY=!1,n.needsUpdate=!0,(!xm.has(e)||gm.includes(e))&&hm(e,n)}).catch(()=>{bm.delete(e),um[e].image||hm(e,wm(e))}))),t},Em=(e,t=ym)=>(ym=t,Promise.all(e.map(Tm)).then(()=>{})),eh=null,th=0;async function nh(e,t,n){th++;try{for(let r of t){if(gm.includes(r))continue;let t=xm.get(r);t||xm.set(r,t=(async()=>{await Tm(r),eh??=new Ep().setTranscoderPath(`./basis/`).setWorkerLimit(1).detectSupport(e);let t=Sm(await eh.loadAsync(`./tex/${r}.ktx2`),r);await n(),e.initTexture(t),await n(),hm(r,t)})().catch(()=>{xm.delete(r)})),await t}}finally{--th||(eh?.dispose(),eh=null)}}var rh=`
uniform float uTime, uWind; varying vec3 vW;
float swayX(vec3 p){ float h=clamp(p.y/100.,0.,2.); return uWind*2.6*h*h*(sin(uTime*1.3+p.x*.011+p.z*.017)+.35*sin(uTime*3.1+p.x*.05)); }
`,ih=`
uniform float uTime, uWet, uStorm, uHero; uniform vec3 uPlayer; varying vec3 vW;
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
// 擋在鏡頭與主角之間的落葉：像被蟲咬出一個洞，邊緣乾淨，不用網點
void nearFade(){ vec3 r=uPlayer-cameraPosition; float L=length(r); vec3 d=r/L, q=vW-cameraPosition; float t=dot(q,d), o=length(q-d*t), n=(vn(vW*.8)-.5)*2.4+(vn(vW*2.6)-.5);
 if(length(q)<4.+n || (t<L-2. && t>0. && o<5.2+n)) discard; }
`,ah=`
uniform vec3 uPlayer; attribute vec3 aA; attribute vec4 aB;
float thinK(vec3 A, vec3 B, float rad){
  vec3 P=uPlayer, C=cameraPosition, d=P-C; float L=length(d); d/=L; float T=max(L-3.,.1); vec3 u=B-A, r=A-C; float a=max(dot(u,u),1e-4), f=dot(d,r), c=dot(u,r), b=dot(u,d), den=a-b*b;
  float s=den>1e-3*a?clamp((b*f-c)/den,0.,1.):0., t=clamp(b*s+f,0.,T); s=clamp((b*t-c)/a,0.,1.); float o=length(A+u*s-C-d*t)-rad, hi=mix(9.,6.,t/T);
  float on=length(A+u*clamp(dot(P-A,u)/a,0.,1.)-P)-rad; return max(smoothstep(hi*.35,hi,o),1.-smoothstep(1.8,4.2,on)); }
`;function oh(e,t){e.onBeforeCompile=e=>{Object.assign(e.uniforms,cm,t.uniforms??{}),t.part&&(e.vertexShader=e.vertexShader.replace(`#include <color_vertex>`,`#include <color_vertex>
vColor.rgb*=partTint();`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
mat4 PM=partM(); { mat3 bm=mat3(PM); objectNormal/=vec3(dot(bm[0],bm[0]),dot(bm[1],bm[1]),dot(bm[2],bm[2])); objectNormal=bm*objectNormal; }`)),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+rh+(t.thin?ah:``)+(t.part?ep:``)+(t.vPars??``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.part?`transformed=(PM*vec4(transformed,1.)).xyz;`:``}${t.vMain??``}
      ${t.thin?`{ mat4 TM=modelMatrix;
      #ifdef USE_INSTANCING
      TM=modelMatrix*instanceMatrix;
      #endif
      float tk=thinK((TM*vec4(aA,1.)).xyz,(TM*vec4(aB.xyz,1.)).xyz,aB.w); if(tk<.999){ vec3 tu=aB.xyz-aA; transformed=mix(aA+tu*clamp(dot(transformed-aA,tu)/max(dot(tu,tu),1e-4),0.,1.),transformed,tk); } }`:``}
      vec4 wP=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wP=instanceMatrix*wP;
      #endif
      wP=modelMatrix*wP; ${t.sway?`{ float sw=swayX(wP.xyz); transformed.x+=sw; wP.x+=sw; }`:``} vW=wP.xyz;`);let n=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+ih+(t.fPars??``));t.fade&&(n=n.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
nearFade();`)),(t.fMap||!t.part)&&(n=n.replace(`#include <color_fragment>`,`#include <color_fragment>
`+(t.fMap??``)+(t.part?``:`
{ vec3 hp=vW-uPlayer; diffuseColor.rgb*=1.+uHero*exp(-dot(hp,hp)*.011); }`))),t.fRough&&(n=n.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+t.fRough)),t.fMetal&&(n=n.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
`+t.fMetal)),t.fNormal&&(n=n.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+t.fNormal)),t.fEmis&&(n=n.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+t.fEmis)),t.trans&&(n=n.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
      float gTrans=0.; vec3 gTransCol=vec3(1.);
      void RE_DirectT(const in IncidentLight directLight,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 gc,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
        RE_Direct_Physical(directLight,gp,gn,gv,gc,material,reflectedLight);
        float back=saturate(dot(-gn,directLight.direction)*.8+.2); float halo=pow(saturate(dot(-gv,directLight.direction)),5.);
        reflectedLight.directDiffuse+=directLight.color*RECIPROCAL_PI*material.diffuseColor*gTransCol*gTrans*(back+halo*1.3);
      }
      #undef RE_Direct
      #define RE_Direct RE_DirectT`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
`+t.trans)),e.fragmentShader=n};let n=JSON.stringify([t.vPars,t.vMain,t.fPars,t.fMap,t.fRough,t.fMetal,t.fNormal,t.fEmis,t.trans,t.sway,t.fade,t.thin,t.part]);return e.customProgramCacheKey=()=>n,e}var sh=`normal=normalize((viewMatrix*vec4(gN,0.)).xyz);`,ch=pm(`pano`),Z={},lh=new Te({side:2}),uh=new Te({side:2});function dh(){let e=new vt({side:1,depthWrite:!1,fog:!1,uniforms:{...cm,tP:ch,uSun:{value:lm}},vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:sm+`varying vec3 vD; void main(){ gl_FragColor=vec4(skyCol(normalize(vD)),1.); }`}),t=new j(new xt(900,48,32),e);return t.frustumCulled=!1,t.renderOrder=10,t}function fh(e,t){let n=new Te({side:2});return t&&(mm(n,{map:t}),n.alphaTest=.5),e&&(n.onBeforeCompile=e=>{Object.assign(e.uniforms,cm),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+rh).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=transformed; transformed.x+=swayX(transformed);`)},n.customProgramCacheKey=()=>`sway`+!!t),n}var ph=!1;function mh(){if(ph)return;ph=!0;let e=e=>new l({vertexColors:!0,...e}),t={vPars:`attribute vec3 aO; varying vec3 vO;`,vMain:`vO=aO;`,fPars:`varying vec3 vO;`},n=(e,t,n)=>`{ float n0=${e.replace(/P/g,`vO`)}; vec3 g=vec3(${e.replace(/P/g,`(vO+vec3(${t},0.,0.))`)},${e.replace(/P/g,`(vO+vec3(0.,${t},0.))`)},${e.replace(/P/g,`(vO+vec3(0.,0.,${t}))`)})-n0; vec3 sx=dFdx(vO), sy=dFdy(vO); vec3 vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); float hx=dot(g,sx)/${t}, hy=dot(g,sy)/${t}; vec3 r1=cross(vy,normal), r2=cross(normal,vx); float dt=dot(vx,r1); normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*${n}); }`;Z.wood=oh(e({roughness:.34}),{...t,fMap:`{ float a=atan(vO.x,vO.z); vec3 p=vec3(vO.x*.22,vO.y*.012,vO.z*.22); float n=vn(p*3.)+.5*vn(vec3(p.x*14.,p.y*6.,p.z*14.)); float g=.5+.5*sin(n*17.+vO.y*.02); float f=vn(vec3(vO.x*4.,vO.y*.13,vO.z*4.)); diffuseColor.rgb=mix(vec3(.23,.105,.045),vec3(.46,.24,.1),g*.65+f*.35)*mix(.75,1.1,f); diffuseColor.rgb*=mix(1.,.6,step(.93,f))*vColor.rgb; }`,fRough:`roughnessFactor=.3+.25*vn(vO*vec3(1.6,.2,1.6));`,fNormal:n(`vn(P*vec3(4.,.13,4.))`,.12,.05)}),Z.felt=oh(e({roughness:1}),t),Z.metal=oh(e({roughness:.28,metalness:1}),{...t,fMap:`diffuseColor.rgb*=mix(.72,1.05,vn(vO*.7));`,fRough:`roughnessFactor=.2+.3*vn(vO*vec3(.9,3.,.9))*vn(vO*.4);`}),Z.paint=oh(e({roughness:.42}),{fMap:`diffuseColor.rgb*=mix(.82,1.08,vn(vW*.05))*mix(.55,1.,smoothstep(0.,26.,vW.y+vn(vW*.3)*12.));`,fRough:`roughnessFactor=.32+.25*vn(vW*.6);`}),Z.capk=oh(e({roughness:.3,metalness:.55}),{...t,fMap:`{ float d=length(vO.xz); float s=smoothstep(.55,.6,vn(vec3(vO.xz*1.4,3.))*.6+vn(vec3(vO.xz*.35,7.))*.5); vec3 c=mix(vec3(.72,.05,.03),vec3(.95,.9,.8),smoothstep(8.4,8.6,d)*(1.-smoothstep(9.8,10.,d))); float st=step(d,8.4)*step(.5,fract(atan(vO.x,vO.z)*.955+.1)); c=mix(c,vec3(.95,.82,.4),st*step(3.4,d)*.9); diffuseColor.rgb=mix(c,vec3(.62,.6,.56),max(s*.8,smoothstep(1.6,.6,vO.y))); }`,fRough:`roughnessFactor=.22+.3*vn(vO*2.4);`}),Z.sugar=oh(e({roughness:.55}),{...t,trans:`gTrans=.45; gTransCol=vec3(1.1,1.08,1.);`,fMap:`{ float c=vn(vO*5.2), e=vn(vO*11.); diffuseColor.rgb*=mix(.78,1.08,c)*mix(.9,1.06,e); }`,fRough:`roughnessFactor=mix(.16,.85,vn(vO*8.));`,fNormal:n(`(vn(P*3.6)*.55+vn(P*8.)*.3)`,.07,.34)}),Z.food=oh(e({roughness:.82}),{...t,trans:`gTrans=.16; gTransCol=vec3(1.5,1.,.5);`,fMap:`diffuseColor.rgb*=mix(.66,1.16,vn(vO*1.7))*mix(.86,1.1,vn(vO*6.));`,fNormal:n(`(vn(P*2.2)*.6+vn(P*6.)*.25)`,.1,.3)}),Z.clay=oh(e({roughness:.94,side:2}),{fMap:`{ float a=vn(vW*.035), b=vn(vW*vec3(.12,.5,.12)), g=vn(vW*2.2); vec3 c=mix(vec3(.5,.2,.1),vec3(.64,.3,.17),a)*mix(.82,1.1,g); float salt=smoothstep(.5,.85,b*.7+a*.5)*smoothstep(8.,30.,vW.y); c=mix(c,vec3(.74,.63,.54),salt*.55); float damp=smoothstep(26.+a*22.,4.,vW.y); c=mix(c,vec3(.17,.08,.045),damp*.75); c=mix(c,vec3(.1,.17,.045),damp*smoothstep(.45,.75,vn(vW*.11+3.))*.9); diffuseColor.rgb=c; }`,fNormal:`{ float n0=vn(vW*1.1); vec3 g=vec3(vn(vW*1.1+vec3(.2,0.,0.)),vn(vW*1.1+vec3(0.,.2,0.)),vn(vW*1.1+vec3(0.,0.,.2)))-n0; normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*.9); }`});let r=(t=!1)=>oh(e({roughness:.62,side:2,transparent:t,forceSinglePass:!0}),{fMap:t?`{ vec3 sr=uPlayer-cameraPosition; float sL=length(sr); vec3 sd=sr/sL, sq=vW-cameraPosition; float st=dot(sq,sd), so=length(sq-sd*st)*sL/max(st,.5); diffuseColor.a*=mix(1.,mix(.12,1.,smoothstep(3.5,11.,so)),step(0.,st)*(1.-smoothstep(sL-2.,sL+1.,st))); }`:void 0,trans:`gTrans=.75; gTransCol=vec3(1.5,.7,.9);`,fRough:`roughnessFactor=.5+.3*vn(vW*1.6);`});Z.petal=r(!0),Z.petalI=r(),Z.aphid=oh(e({roughness:.36}),{trans:`gTrans=.8; gTransCol=vec3(1.25,1.5,.35);`,fRough:`roughnessFactor=.3+.3*vn(vW*4.);`}),Z.wing=oh(new l({color:0xd8c9a6,roughness:.24,transparent:!0,side:2,depthWrite:!1,forceSinglePass:!0}),{vPars:`attribute vec2 aUv; varying vec2 vU;`,vMain:`vU=aUv;`,fPars:`varying vec2 vU;`,fMap:`{ float t=vU.y, v=vU.x; float ve=0.; for(int i=0;i<4;i++){ float f=float(i); ve=max(ve,1.-smoothstep(.0,.028,abs(v-(.04+f*.27*smoothstep(0.,.5,t)+.05*sin(t*5.+f))))); } ve=max(ve,(1.-smoothstep(0.,.02,abs(t-.45-.1*v)))*step(.25,v)*step(v,.75)); ve=max(ve,1.-smoothstep(0.,.05,v)); float cs=1.-saturate(abs(dot(normalize(vViewPosition),normalize(vNormal)))); vec3 ir=.5+.5*cos(6.28*(cs*1.3+t*.4+vec3(0.,.33,.67))); diffuseColor.rgb=mix(mix(diffuseColor.rgb,ir,.35*cs),vec3(.2,.1,.04),ve*.85); diffuseColor.a=mix(.3+.25*cs,.92,ve); }`}),Z.dust=new b({vertexColors:!0}),Z.water=new vt({transparent:!0,depthWrite:!1,uniforms:{...cm,tP:ch,uSun:{value:lm},uRip:hh},vertexShader:`attribute float aD; varying float vD; varying vec3 vP; void main(){ vD=aD; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:sm+`uniform float uTime; uniform vec4 uRip[4]; varying float vD; varying vec3 vP;
      void main(){ vec2 g=vec2(sin(vP.x*.21+uTime*.7)+sin(vP.z*.33-uTime*.9+vP.x*.1),cos(vP.z*.24+uTime*.8)+cos(vP.x*.31+vP.z*.12-uTime*.6))*.006;
        for(int i=0;i<4;i++){ vec4 q=uRip[i]; vec2 d=vP.xz-q.xy; float l=length(d)+.01, w=(l-q.z*34.); g+=d/l*sin(w*.9)*exp(-w*w*.02)*q.w*exp(-q.z*1.6)*.16; }
        float e=smoothstep(3.4,0.,vD); vec3 N=normalize(vec3(-g.x,1.,-g.y)); N=normalize(N); vec3 V=normalize(vP-cameraPosition), R=reflect(V,N); R.y=abs(R.y);
        float F=.03+.97*pow(1.-saturate(-dot(V,N)),5.); vec3 c=skyCol(R); float s=pow(saturate(dot(R,uSun)),900.)*30.+pow(saturate(dot(R,uSun)),60.)*.5;
        float rim=smoothstep(0.,.45,vD)*(1.-smoothstep(.45,1.9,vD)), in1=smoothstep(1.4,3.4,vD); vec3 up=skyCol(vec3(0.,1.,0.)), win=skyCol(normalize(vec3(.3,.5,.8))); vec2 cq=vP.xz*.16+N.xz*9.; float ca=pow(.5+.25*(sin(cq.x+uTime*.5+sin(cq.y*1.3))+sin(cq.y*1.2-uTime*.4+sin(cq.x*.9))),7.);
        vec3 body=(up*vec3(.1,.2,.24)+win*vec3(.02,.05,.07))*in1; gl_FragColor=vec4(c*F*1.15+uGlow*s+(uGlow*.16+win*.1+up*.12)*rim+body+(uGlow*.1+win*.05)*ca*in1, clamp(F+.34*in1+rim*.32+s+.1,0.,1.)*smoothstep(0.,.3,vD)); }`})}var hh={value:[0,1,2,3].map(()=>new pi(0,0,9,0))},gh=0,_h=(e,t,n=1)=>{hh.value[gh=(gh+1)%4].set(e,t,0,n)},vh={clear:1.8516,dusk:2.6348,mist:1.2754,cloudy:1.3037,rain:1.1475,windy:1.7109,moon:2.5566,kmorning:4.3438,knight:3.1406,kevening:7.4609,bmorning:2.5938,brain:1.2832,bnoon:2.4883,bsunset:4.2891},yh=class{group=new na;outer;tiles;constructor(e){let t=U.id===`kitchen`,n=t?Z.tile:Z.ground;this.tiles=new hf(`ground`,ve(e.geo),n,e.seg,e.lv,!1),this.group.add(this.tiles.mesh),this.outer=new j(ve(e.outer),n),this.outer.receiveShadow=t,this.group.add(this.outer)}dispose(){this.outer.geometry.dispose(),this.tiles.mesh.geometry.dispose()}lod(e,t,n){this.tiles.lod((r,i)=>{let a=Math.max(Math.abs(r-e),Math.abs(i-t))-ye/2;return a<n?0:a<n+130?1:2})}},bh={"":`depth`,sway:`depthSway`,leaf:`depthLeaf`},xh=new C,Sh=new Se,Ch=new _r,wh=K(),Th=K(),Eh=new q,eg=class{grains;tiny;big;shoots;cx=1e9;cz=1e9;max=1e3;maxS=520;maxB=150;dens=1;rad=92;constructor(e){let t=(e,t)=>{let n=ue(e).clone(),r=n.attributes.position,i=K();for(let t=0;t<r.count;t++)i.fromBufferAttribute(r,t),i.multiplyScalar(1+.24*xe(i.x*2.1+5,i.y*2.1+i.z*1.7)+(e>1?.07*xe(i.x*6+i.y*3,i.z*6-i.y*4):0)),r.setXYZ(t,i.x,i.y*.8,i.z);n.computeVertexNormals();let a=new z(n,Z.grain,t);return a.setColorAt(0,new q),a};this.grains=t(1,400),this.tiny=t(0,this.max),this.big=t(2,150),this.big.customDepthMaterial=uh;let n=new me;T(5);for(let e=0;e<24;e++){let t=e/24,r=e*2.4,i=.25+t*2.7,a=L(1,.55,t),o=L(.35,1.1,t),s=Math.cos(r),c=Math.sin(r),l=n.p.length/3;for(let[e,r,l]of[[.04,1,0],[.55,.85,.62],[1,0,.85]])for(let u of r?[-1,1]:[0]){n.p.push(s*a*e-c*.085*r*u,i+l*a*o,c*a*e+s*.085*r*u),n.n.push(s*-.35-c*u*.3,.88,c*-.35+s*u*.3);let d=L(.45,1.25,e)*L(.7,1.1,t);n.c.push(.2*d,.36*d,.06*d)}n.i.push(l,l+1,l+2,l+1,l+3,l+2,l+2,l+3,l+4)}this.shoots=new z(n.geo(),Z.shoot,this.maxS),this.grains.name=`grains`,this.tiny.name=`tinyGrains`,this.big.name=`bigGrains`,this.shoots.name=`shoots`;for(let t of[this.grains,this.tiny,this.big,this.shoots])t.frustumCulled=!1,t.receiveShadow=!0,t.count=0,e.add(t)}due=4;num=[0,0,0,0];all=[];push(e){let t=this.all[e],n=this.num[e];t.count=n,ip(t.instanceMatrix,n),t.instanceColor&&ip(t.instanceColor,n)}update(e,t){let n=Math.floor(e/14),r=Math.floor(t/14);if(this.due<4){this.push(this.due++);return}if(n===this.cx&&r===this.cz)return;let i=this.cx===1e9;this.cx=n,this.cz=r;let a=xh,o=Sh,s=Ch,c=wh,l=Th,u=Eh,d=Math.ceil(this.rad/14),f=0,p=0,m=0,h=0;for(let e=0;e<=d;e++)for(let t=-e;t<=e;t++)for(let i=-e;i<=e;i++){if(Math.max(Math.abs(i),Math.abs(t))!==e||I(i,t)>d)continue;let g=n+i,_=r+t,v=T((Math.imul(g,73856093)^Math.imul(_,19349663))>>>0),y=(g+.5)*14,b=(_+.5)*14,x=fn.sand(y,b),S=fn.moss(y,b),C=U.id===`kitchen`,w=+!C,D=I(y,b),O=C?re(.1,.5,xe(y*.02+9,b*.02))*1.6+re(64,20,D)*5+.5:0,k=Math.round(C?O*(.5+.5*this.dens):(x>.4?9:5)*this.dens*(e<4?1.5:1));for(let t=0;t<k&&f+h<this.max;t++){l.set((g+v())*14,0,(_+v())*14);let t=.25+v()**3*(x>.4?.9:1.5),n=v();if(l.y=W(l.x,l.z)+t*.25,U.id!==`yard`&&(B(l.x,l.z)<2||w&&E(l.x,l.z)))continue;s.set(v()*6,v()*6,v()*6),c.set(t,t*(.7+v()*.4),t*(.8+v()*.5));let r=(e<3||t>.7&&e<5)&&m<this.maxB,i=e<(this.dens>.7?4:3)&&f<400,d=r?this.big:i?this.grains:this.tiny,p=r?m++:i?f++:h++;d.setMatrixAt(p,a.compose(l,o.setFromEuler(s),c)),w?n<(x>.4?.55:.2)?u.setRGB(.72,.64,.5):n<.7?u.setRGB(.42,.27,.14):x>.4?u.setRGB(.3,.27,.25):u.setRGB(.1,.065,.04):D<40&&n<.8?u.setRGB(.4+n*.2,.33+n*.15,.26+n*.1):n<.5?u.setRGB(.86,.52,.2):n<.78?u.setRGB(.95,.85,.66):n<.9?u.setRGB(1.1,1.08,1.04):u.setRGB(.16,.08,.04),d.setColorAt(p,u)}if(S>.45)for(let e=0;e<12*this.dens&&p<this.maxS*this.dens;e++){if(l.set((g+v())*14,0,(_+v())*14),U.id===`pot`&&E(l.x,l.z))continue;l.y=W(l.x,l.z)-.3;let e=.55+v()*.85;s.set((v()-.5)*.5,v()*6,(v()-.5)*.5),this.shoots.setMatrixAt(p++,a.compose(l,o.setFromEuler(s),c.set(e,e,e)))}}this.all.length||(this.all=[this.big,this.grains,this.tiny,this.shoots]);let g=this.num;if(g[0]=m,g[1]=f,g[2]=h,g[3]=p,this.due=0,i)for(;this.due<4;)this.push(this.due++)}force(){this.cx=1e9}},tg=()=>new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(0)}),ng={rush:!0,first:[],line:[],slot(e=!1){return this.rush?tg():new Promise(t=>(e?this.first:this.line).push(t))},tick(){(this.first.shift()??this.line.shift())?.()},hurry(e){if(this.rush=e,e)for(let e of[...this.first.splice(0),...this.line.splice(0)])e()},get left(){return this.first.length+this.line.length}},rg={yard:[[`ground`],[`blade`],[`farBlade`,!0],[`bark`],[`barkThin`],[`stem`],[`rock`],[`cap`],[`leafDry`],[`leafGreen`],[`dew`,!0]],kitchen:[[`tile`],[`wood`],[`felt`],[`metal`],[`paint`],[`capk`],[`sugar`],[`food`],[`cookie`],[`water`],[`dewTint`,!0,!0]],pot:[[`ground`],[`clay`],[`water`],[`leafGreen`],[`stem`],[`rock`],[`wood`],[`sugar`],[`blade`],[`dew`,!0],[`dewTint`,!0,!0],[`petalI`,!0],[`petal`]]},ig={blade:`depthSway`,stem:`depthSway`,leafGreen:`depthSway`,leafDry:`depthLeaf`},ag=new Set([`ground`,`tile`,`water`,`farBlade`,`dew`,`dewTint`,`petalI`,`petal`]),og=new Te,sg=new M,cg=new A().setAttribute(`position`,new ct(new Float32Array(9),3)),lg=e=>[e.material.uuid,!!e.isInstancedMesh,!!e.instanceColor,e.castShadow,e.customDepthMaterial?.uuid].join(),ug=K(),dg=K(),fg=new pn,pg=class{r;scene=new M;cam=new Ti(52,1,.4,1500);post;sun=new dn(0xffe2b8,4.6);ground;litter;q=rf.high;time=0;storm=0;shake=0;fogB=new q(.2,.24,.25);world;dewAt=K();sky;mood=om.clear;moodId=``;env=new hi(768,1024,{type:ha,minFilter:_e,magFilter:_e,generateMipmaps:!1,depthBuffer:!1,colorSpace:dr});tiny;eye=new Ti(52,1,.4,1500);bare=new M;seen=new Set;frame=0;every=2;live=!1;constructor(e){this.r=new nf({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1,alpha:!1}),this.r.debug.checkShaderErrors=!1,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.shadowMap.autoUpdate=!1,this.r.toneMapping=0;let t=this.sun;t.castShadow=!0,t.shadow.bias=-6e-4,t.shadow.normalBias=.09,t.shadow.radius=2.2,t.layers.enable(31),this.scene.add(t,t.target),this.eye.layers.set(31),this.scene.fog=new en(8422733,.00235),this.env.texture.mapping=306,this.scene.environment=this.env.texture;let n=t.clone();this.bare.add(n,n.target),tp.adopt=(e,t)=>this.adopt(e,t),tp.put=(e,t)=>this.put(e,t)}async begin(e,t,n){this.q=e,this.early={id:n,p:this.envPic(n)},Em(vm[t],e.name===`low`?2:8),function(){let e=e=>new l(e),t=pm;Z.ground=oh(e({vertexColors:!1,roughness:.95}),{vPars:`attribute vec3 aMask; varying vec3 vMask; varying vec3 vNW;`,vMain:`vMask=aMask; vNW=normal;`,uniforms:{tSoil:t(`soil`),tSoilN:t(`soil_n`),tSand:t(`sand`),tSandN:t(`sand_n`),tMoss:t(`moss`),tMossN:t(`moss_n`)},fPars:`varying vec3 vMask, vNW; uniform sampler2D tSoil,tSoilN,tSand,tSandN,tMoss,tMossN; vec3 gN; float gR;`,fMap:`{
      vec2 p=vW.xz; vec2 dx=dFdx(p), dy=dFdy(p); mat2 R=mat2(.8,-.6,.6,.8);
      float n1=vn(vec3(p*.045,1.)), n2=vn(vec3(p*.011,4.));
      vec2 u=p/52.; vec3 a=textureGrad(tSoil,u,dx/52.,dy/52.).rgb, b=textureGrad(tSoil,R*p/19.,R*dx/19.,R*dy/19.).rgb;
      vec3 c=mix(a,b,.35+.3*n1); c*=mix(.72,1.35,n2); c=mix(c,c*vec3(1.16,1.02,.84),n1);
      vec3 nm=textureGrad(tSoilN,u,dx/52.,dy/52.).rgb*2.-1., nd=textureGrad(tSoilN,R*p/19.,R*dx/19.,R*dy/19.).rgb*2.-1.; vec2 nn=nm.xy*1.0+nd.xy*.7; gR=.96;
      float s=vMask.x; if(s>.01){ vec2 v=p/30.; vec3 sc=textureGrad(tSand,v,dx/30.,dy/30.).rgb*mix(.86,1.1,n1); vec2 sn=(textureGrad(tSandN,v,dx/30.,dy/30.).rgb*2.-1.).xy*.9; float k=smoothstep(.25,.75,s+(dot(sc,vec3(.33))-.5)*.5); c=mix(c,sc,k); nn=mix(nn,sn,k); gR=mix(gR,.82,k); }
      float m=vMask.y; if(m>.01){ vec2 v=p/44.; vec3 mc=textureGrad(tMoss,v,dx/44.,dy/44.).rgb; float h=dot(mc,vec3(.4)); float k=smoothstep(.3,.62,m+(h-.35)*.5); c=mix(c,mc*mix(.75,1.15,n1),k); nn=mix(nn,(textureGrad(tMossN,v,dx/44.,dy/44.).rgb*2.-1.).xy*1.2,k); gR=mix(gR,.9,k); }
      float wet=max(uWet,smoothstep(.62,.8,n2)*.45*(1.-s)); c*=mix(1.,.55,wet); gR=mix(gR,.42,wet);
      c*=mix(.34,1.,vMask.z);
      diffuseColor.rgb=c; vec3 N=normalize(vNW); gN=normalize(N+vec3(nn.x,0.,-nn.y)*1.0);
    }`,fRough:`roughnessFactor=gR;`,fNormal:sh}),Z.tile=oh(e({vertexColors:!1,roughness:.2}),{vPars:`attribute vec3 aMask; varying vec3 vMask; varying vec3 vNW;`,vMain:`vMask=aMask; vNW=normal;`,uniforms:{tTile:t(`tile`),tSand:t(`sand`),tSandN:t(`sand_n`)},fPars:`varying vec3 vMask, vNW; uniform sampler2D tTile,tSand,tSandN; vec3 gN; float gR;`,fMap:`{
      vec2 p=vW.xz, dx=dFdx(p), dy=dFdy(p), id=floor(p/118.), f=(fract(p/118.)-.5)*118.; float e=59.-max(abs(f.x),abs(f.y));
      float h=fract(sin(dot(id,vec2(41.3,289.1)))*4375.5); vec2 q=(h<.5?p:p.yx)+floor(h*7.)*37.; vec2 u=q/92.; vec3 c=textureGrad(tTile,u,(h<.5?dx:dx.yx)/92.,(h<.5?dy:dy.yx)/92.).rgb*mix(.9,1.06,h);
      float n1=vn(vec3(p*.06,2.)), n2=vn(vec3(p*.016,5.)), n3=vn(vec3(p*1.7,1.)); float fp=length(dx)+length(dy);
      // 踩久的霧面、刮痕與油漬
      float sc=smoothstep(.985,1.,sin(p.x*.9+p.y*2.3+n1*9.))*.5+smoothstep(.985,1.,sin(p.x*2.1-p.y*.7+n2*14.))*.5; float dirt=smoothstep(.48,.86,n1*.6+n2*.6)*.8+smoothstep(9.,0.,e)*.55;
      gR=mix(.13,.36,n1)+sc*.16*(1.-smoothstep(.05,.5,fp))+dirt*.22; c*=mix(1.,.62,dirt*.7); c*=1.+(n3-.5)*.08;
      float g=1.-smoothstep(1.1,2.1,e+(n3-.5)*.8); vec3 gc=vec3(.15,.13,.11)*mix(.7,1.4,n3); c=mix(c,gc,g); gR=mix(gR,.94,g); vec2 nn=vec2(0.);
      float s=vMask.x; if(s>.02){ vec2 v=p/30.; vec3 sd=textureGrad(tSand,v,dx/30.,dy/30.).rgb*vec3(.62,.52,.42); float k=smoothstep(.3,.7,s+(dot(sd,vec3(.33))-.4)*.9); c=mix(c,sd,k); nn=(textureGrad(tSandN,v,dx/30.,dy/30.).rgb*2.-1.).xy*k; gR=mix(gR,.92,k); }
      c*=mix(.3,1.,vMask.z); diffuseColor.rgb=c; vec3 N=normalize(vNW); gN=normalize(N+vec3(nn.x,0.,-nn.y)+vec3(vn(vec3(p*.5,8.))-.5,0.,vn(vec3(p*.5,11.))-.5)*.012); }`,fRough:`roughnessFactor=gR;`,fNormal:sh}),Z.rock=oh(e({vertexColors:!0,roughness:.8}),{vPars:`attribute float aMoss; varying float vMoss; varying vec3 vNW;`,vMain:`vMoss=aMoss; vNW=normal;`,uniforms:{tA:t(`rock`),tN:t(`rock_n`),tMoss:t(`moss`)},fPars:`varying float vMoss; varying vec3 vNW; uniform sampler2D tA,tN,tMoss; vec3 gN; float gR;`,fMap:`{
      vec3 N=normalize(vNW), w=pow(abs(N),vec3(4.)); w/=w.x+w.y+w.z; float S=34.;
      vec3 c=vec3(0.), nn=vec3(0.); vec2 q;
      #define TAP(W,UVV,EXP) if(W>.04){ q=UVV; c+=W*texture2D(tA,q).rgb; vec3 t=texture2D(tN,q).rgb*2.-1.; nn+=W*EXP; }
      TAP(w.x,vW.zy/S,vec3(0.,t.y,t.x)) TAP(w.y,vW.xz/S,vec3(t.x,0.,-t.y)) TAP(w.z,vW.xy/S,vec3(t.x,t.y,0.))
      c/=max(.01,dot(step(.04,w),w));
      c*=diffuse*vColor.rgb*1.12; float n=vn(vW*.09); c*=mix(.75,1.12,n); gR=.74;
      float m=vMoss*smoothstep(.25,.85,N.y+(vn(vW*.35)-.5)*.9); if(m>.02){ c=mix(c,texture2D(tMoss,vW.xz/30.).rgb*.95,smoothstep(.25,.6,m)); gR=mix(gR,.95,m); }
      c*=mix(1.,.62,uWet); gR=mix(gR,.3,uWet*.8); diffuseColor.rgb=c; gN=normalize(N+nn*.85); }`,fRough:`roughnessFactor=gR;`,fNormal:sh}),Z.bark=oh(mm(e({roughness:.92}),{map:`bark`,normalMap:`bark_n`}),{fMap:`diffuseColor.rgb*=mix(.7,1.15,vn(vW*.12))*mix(1.,.6,uWet);`}),Z.barkThin=oh(mm(e({roughness:.92,color:0xd8c3a0}),{map:`bark`,normalMap:`bark_n`}),{sway:!0,thin:!0}),Z.stem=oh(e({color:0xffffff,vertexColors:!0,roughness:.52}),{sway:!0,thin:!0,trans:`gTrans=.25; gTransCol=vec3(1.1,1.3,.5);`,fMap:`diffuseColor.rgb*=.82+.3*vn(vec3(vW.xz*3.,vW.y*.35));`});let n=()=>oh(mm(e({vertexColors:!0,roughness:.46,side:2}),{map:`blade`}),{sway:!0,thin:!0,trans:`gTrans=.62; gTransCol=vec3(1.25,1.4,.45);`,fMap:`diffuseColor.rgb*=mix(.8,1.15,vn(vW*.16));`,fRough:`roughnessFactor=mix(.42,.7,vn(vW*1.3));`});Z.blade=n(),Z.farBlade=n(),Z.leafDry=oh(mm(e({roughness:.7,side:2,alphaTest:.5,vertexColors:!0}),{map:`leaf`}),{fade:!0,trans:`gTrans=.4; gTransCol=vec3(1.5,.95,.45);`,fRough:`roughnessFactor=.55+.35*vn(vW*.8);`,fNormal:`{ float h=dot(diffuseColor.rgb,vec3(.6)); vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2); normal=normalize(abs(dt)*normal-g*.9); }`}),Z.leafGreen=oh(e({vertexColors:!0,roughness:.42,side:2}),{sway:!0,fade:!0,vPars:`attribute vec2 aUv; varying vec2 vU; varying float vWilt; uniform vec4 uPad[3]; uniform vec4 uJolt;`,vMain:`vU=aUv; vWilt=0.; if(position.y<30.){ for(int i=0;i<3;i++) vWilt=max(vWilt,uPad[i].w*step(distance(position.xz,uPad[i].xy),uPad[i].z)); transformed.y-=vWilt*abs(aUv.x)*2.6; float jd=distance(position.xz,uJolt.xy); transformed.y+=uJolt.z*smoothstep(60.,0.,jd)*sin(uJolt.w-jd*.05); }`,trans:`gTrans=.7; gTransCol=mix(vec3(1.2,1.4,.4),vec3(1.5,1.1,.25),vWilt)*gV;`,fPars:`varying vec2 vU; varying float vWilt; float gV;`,fMap:`float u=abs(vU.x); float mid=smoothstep(.0,.05,u); float sv=abs(fract(vU.y*8.-u*2.6)-.5)*2.; float v=min(mid,smoothstep(.0,.16,sv+u*.1)); float cell=vn(vec3(vU*vec2(26.,60.),2.)); gV=mix(.62,1.,v)*mix(.86,1.08,cell); diffuseColor.rgb*=mix(1.3,1.,v)*mix(.88,1.08,cell); if(vWilt>.01){ float wn=vn(vec3(vU*vec2(5.,9.),7.)); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.5,.36,.045),vec3(.2,.09,.025),smoothstep(.55,.85,wn+u*.25))*mix(1.2,.9,v),smoothstep(0.,.55,vWilt*1.3-wn*.3+u*.1)); }`}),Z.cap=oh(e({vertexColors:!0,roughness:.5}),{vPars:`attribute vec2 aUv; varying vec2 vU;`,vMain:`vU=aUv;`,fPars:`varying vec2 vU;`,trans:`gTrans=.18; gTransCol=vec3(1.4,.8,.4);`,fMap:`if(vU.y<0.){ float g=abs(fract(vU.x*46.)-.5)*2.; diffuseColor.rgb=mix(vec3(.24,.14,.08),vec3(.72,.55,.4),g); } else { float n=vn(vec3(vU.x*90.,vU.y*5.,1.)); diffuseColor.rgb*=mix(.72,1.18,n)*mix(1.25,.72,smoothstep(.2,1.,vU.y))*mix(.85,1.1,vn(vW*.4)); }`}),Z.grain=oh(e({vertexColors:!1,roughness:.42}),{fMap:`diffuseColor.rgb*=mix(.62,1.25,vn(vW*2.6))*mix(.85,1.12,vn(vW*9.));`,fNormal:`vec3 gq=vW*3.4; float g0=vn(gq); vec3 gg=vec3(vn(gq+vec3(.3,0.,0.)),vn(gq+vec3(0.,.3,0.)),vn(gq+vec3(0.,0.,.3)))-g0; normal=normalize(normal-(viewMatrix*vec4(gg,0.)).xyz*1.5);`,trans:`gTrans=.3;`}),Z.shoot=oh(e({vertexColors:!0,roughness:.6,side:2}),{trans:`gTrans=.6; gTransCol=vec3(1.2,1.4,.4);`});let r=()=>oh(mm(e({roughness:.88,vertexColors:!0}),{map:`cookie`,normalMap:`cookie_n`}),{trans:`gTrans=.12; gTransCol=vec3(1.5,1.,.5);`});Z.cookie=r(),Z.cookieI=r();let i=()=>new vt({uniforms:{...cm,tP:ch,uSun:{value:lm},uTint:{value:new q(1,1,1)}},vertexShader:rh+`varying vec3 vN; varying vec3 vT; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.x+=swayX(w.xyz); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); vT=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vT=instanceColor;
#endif
 gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:sm+`uniform vec3 uTint; varying vec3 vN,vW,vT; void main(){ vec3 V=normalize(vW-cameraPosition), N=normalize(vN); float ndv=saturate(-dot(V,N)); vec3 r=refract(V,N,.75); r=normalize(refract(r,-reflect(-N,r),1.33)+r*.4); vec3 c=skyCol(r)*vT*mix(.35,1.05,ndv); float F=.02+.98*pow(1.-ndv,5.); vec3 R=reflect(V,N); c=mix(c,skyCol(R),F); c+=(uGlow*.55+vec3(.45,.45,.42)*uSkyT)*(pow(saturate(dot(R,uSun)),420.)*22.+pow(saturate(dot(-N,uSun)),7.)*.9*ndv*vT)*(1.-uStorm*.85); gl_FragColor=vec4(c,1.); }`});Z.dew=i(),Z.dewTint=i(),Z.depth=new Te,Z.depthSway=fh(!0),Z.depthLeaf=fh(!1,`leaf`)}(),t!==`yard`&&mh(),await tg(),this.post=new cf(this.r),this.tier(e),this.post.setQuality(e),this.tiny=new hi(4,4,{type:ha,samples:e.samples}),this.tiny.depthTexture=new _i(4,4,si),await tg(),this.litter=new eg(this.scene),this.sky=dh(),this.scene.add(this.sky),await tg()}early=null;async revive(){this.viewId++,this.moodId&&await this.setSky(this.moodId),this.frame=0}async compileMap(e,t=!0){let n=hg(),r=hg().clone().deleteAttribute(`normal`),i=new C,a=rg[e].map(([e,t,a])=>{if(!t)return new j(e===`water`?r:n,Z[e]);let o=new z(n,Z[e],1);return o.setMatrixAt(0,i),a&&o.setColorAt(0,new q),o});e===`kitchen`&&a.push(new _(r,Z.dust));let o=[],s=async e=>{await ng.slot(t);let n=e();t?o.push(n):await n};for(let e of a)await s(()=>this.compile(e));let c=new Set;for(let[t]of rg[e]){let e=Z[ig[t]??`depth`],r=Z[t],i=e.uuid+r.side;ag.has(t)||c.has(i)||(c.add(i),await s(()=>this.shade(new j(n,r),e,this.bare)))}await Promise.all(o)}async ahead(e){e!==`yard`&&mh(),await Em(vm[e]),await this.compileMap(e,!1)}async compileRest(){hg();let e=[],t=new Set;this.scene.traverse(n=>{let r=n.material?lg(n):``;r&&!t.has(r)&&(t.add(r),e.push(Promise.resolve(n)))});let n=await Promise.all(e);e.length=0;for(let t of n)e.push(this.compile(t)),await tg();for(let t of this.post.shaders(this.q))e.push(this.compile(new j(cg,t),sg)),await tg();e.push(this.compile(new j(cg,this.post.last),sg,null)),await Promise.all(e)}bares=new Map;lamps(e){if(e===this.scene)return this.bare;let t=this.bares.get(e);return t||(t=new M,e.traverse(e=>{e.isLight&&t.add(e.clone())}),this.bares.set(e,t)),t}compile(e,t=this.scene,n=this.tiny){let r=this.r,i=e.children;r.setRenderTarget(n);let a=e.visible;e.visible=!0,e.children=i.filter(e=>!e.isLight);let o=[this.done(r.compile(e,this.cam,t))];return e.children=i,e.visible=a,r.setRenderTarget(null),e.castShadow&&t!==this.bare&&o.push(this.shade(e,e.customDepthMaterial??og,this.lamps(t))),Promise.all(o)}done(e){let t=[...e].map(e=>this.r.properties.get(e).currentProgram),n=performance.now()+(ng.rush?6e3:3e4);return new Promise(e=>{let r=()=>{performance.now()>n||t.every(e=>!e||e.isReady())?e():setTimeout(r,12)};r()})}shade(e,t,n){let r=e.material,i=this.r;t.side=r.shadowSide??(r.side===0?1:r.side===1?0:2),t.map=r.map??null,t.alphaMap=r.alphaMap??null,t.alphaTest=r.alphaTest;let a=new j(e.geometry,t);if(e.isInstancedMesh){let n=new z(e.geometry,t,1);e.instanceColor&&n.setColorAt(0,new q),a=n}i.setRenderTarget(this.tiny);let o=this.done(i.compile(a,this.cam,n));return i.setRenderTarget(null),o}async adopt(e,t=!1,n=this.scene){let r=[],i=new Map,a=!e.parent;e.traverse(e=>{e.geometry&&(r.push(e),i.set(lg(e),e))});for(let e of i.values())await ng.slot(t),await this.compile(e,n);await ng.slot(t),a&&n.add(e),this.draw(r,n),a&&n.remove(e)}draw(e,t=this.scene){let n=this.r,r=[];for(let t of e){let e=t,n=t.visible,i=t.frustumCulled,a=t.layers.mask,o=e.geometry;r.push(()=>{t.visible=n,t.frustumCulled=i,t.layers.mask=a}),t.visible=!0,t.frustumCulled=!1,t.layers.set(31);for(let e=t.parent;e;e=e.parent)if(!e.visible){let t=e;t.visible=!0,r.push(()=>t.visible=!1)}e.isInstancedMesh&&!e.count&&(e.count=1,r.push(()=>e.count=0)),o.isInstancedBufferGeometry&&!o.instanceCount&&(o.instanceCount=1,r.push(()=>o.instanceCount=0))}n.shadowMap.needsUpdate=!0,mf(),n.setRenderTarget(this.tiny),n.render(t,this.eye),n.setRenderTarget(null),this.frame=0,r.forEach(e=>e())}async warm(e,t=this.scene){let n=[],r=[];for(let t of e)t.traverse(e=>{if(!e.geometry)return;let t=lg(e);this.seen.has(t)?r.push(e):(this.seen.add(t),n.push(e))});for(let e of n)this.draw([e],t),await tg();for(let e=0;e<r.length;e+=12)this.draw(r.slice(e,e+12),t),await tg()}put(e,t){let n=this.r.properties.get(e).__webglTexture;if(!n){e.needsUpdate=!0;return}let r=this.r.getContext(),i=this.r.state,a=e.image;i.bindTexture(r.TEXTURE_2D,n);let o=i.pixelStorei?i:r;o.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(r.UNPACK_ALIGNMENT,4),r.texSubImage2D(r.TEXTURE_2D,0,0,0,a.width,t,r.RGBA,r.FLOAT,a.data)}async setMap(e,t=()=>{},n=!1){if(this.world&&U.id===e&&!n)return null;let r=Ef.world(e,U.mound,U.mound2),i=!this.world;e!==`yard`&&mh();let a=Promise.all([Em(vm[e]),this.compileMap(e)]),s=await r.heights;t(.2),this.world&&(this.scene.remove(this.ground.group,this.world.group),this.ground.dispose(),this.world.dispose()),e===`yard`?rn(s):e===`pot`?lt(s,!1):c(s,!1),this.onLand?.(),await tg();let l=await r.ground;this.ground=new yh(l),this.scene.add(this.ground.group),t(.5),await tg();let u=await r.parts;return this.world=function(e){let t=new na,n=[],r=[],i=[];for(let a of e){let e=ve(a.geo),o=Z[a.mat];if(i.push(e),a.line){let n=new _(e,o);n.name=a.name,t.add(n);continue}if(a.inst){let r=new z(e,o,a.inst.length/16);r.instanceMatrix=new sn(a.inst,16),r.name=a.name,r.frustumCulled=!1,r.castShadow=a.cast,t.add(r),n.push(r);continue}if(a.seg){let n=new hf(a.name,e,o,a.seg,a.lv,a.cast,a.cast?Z[bh[a.dm]]:void 0);t.add(n.mesh),a.lv>1&&r.push(n);continue}let s=new j(e,o);s.name=a.name,s.castShadow=a.cast,s.receiveShadow=!a.water,s.matrixAutoUpdate=!1,a.cast&&(s.customDepthMaterial=Z[bh[a.dm]]),a.water&&(s.frustumCulled=!1,s.renderOrder=12),t.add(s)}let a=(e,t,n)=>{for(let i of r)i.lod((r,i,a)=>I(r-e,i-t)-a*.7<n?0:1)},s=o.dew,c=new C,l=new Float32Array(s.length),u=s.map((e,t)=>t),d=s.length?[[24,16,40],[9,7,s.length]].map(([e,n,r])=>{let a=new xt(1,e,n),o=new z(a,Z.dew,r);return i.push(a),o.name=`dew`,o.frustumCulled=!1,t.add(o),o}):[],f=(e,t)=>{if(!s.length)return;for(let n=0;n<s.length;n++)l[n]=(s[n].p.x-e)**2+(s[n].p.z-t)**2;u.sort((e,t)=>l[e]-l[t]);let n=0,r=0;for(let e of u){let t=s[e];if(l[e]>108900)break;c.makeScale(t.r,t.r*.9,t.r).setPosition(t.p),n<26&&l[e]<2500?d[0].setMatrixAt(n++,c):d[1].setMatrixAt(r++,c)}d[0].count=n,d[1].count=r;for(let e of d)e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0};return f(0,0),{group:t,far:n,dew:f,lod:a,dispose:()=>{i.forEach(e=>e.dispose()),t.traverse(e=>{e.isInstancedMesh&&e.dispose()})}}}(u),e===`kitchen`?function(e,t){if(t){let n=new xt(8,40,28),r=new z(n,Z.dewTint,1),i=e.dispose;r.setMatrixAt(0,new C().makeTranslation(t.x,7.8,t.z)),r.setColorAt(0,new q(.5,.95,.85)),r.frustumCulled=!1,r.name=`marble`,e.group.add(r),e.dispose=()=>{i(),n.dispose()}}return e.update=e=>{for(let t of hh.value)t.z+=e},e}(this.world,_a.marble):e===`pot`&&function(e){let{beads:t,petals:n}=gt(),r=new C,i=new Se,a=new _r,o=new fi,s=new q,c=e.dispose,l=new xt(1,13,8),u=pt(12,8),d=new z(l,Z.dewTint,t.length),f=new z(u,Z.petalI,n.length);d.name=`beads`,f.name=`petals`,t.forEach((e,t)=>{d.setMatrixAt(t,r.compose(e.p,i.identity(),o.setScalar(e.r))),d.setColorAt(t,e.k<.6?s.setRGB(1.25,.95,.32):e.k<.85?s.setRGB(.55,.95,.6):s.setRGB(.5,.75,1.15))}),n.forEach((e,t)=>{f.setMatrixAt(t,r.compose(e.p,i.setFromEuler(a.set(e.t,e.a,e.t*.7)),o.setScalar(e.s)))}),f.castShadow=f.receiveShadow=!0,f.customDepthMaterial=lh;for(let t of[d,f])t.frustumCulled=!1,e.group.add(t);return e.dispose=()=>{c(),l.dispose(),u.dispose()},e.update=e=>{for(let t of hh.value)t.z+=e},e}(this.world),this.scene.add(this.world.group),this.dewAt.set(1e6,0,0),this.setQuality(this.q),t(.7),await a,i||await this.warm([this.ground.group,this.world.group]),r.flow}onLand;envPic(e){return fetch(`./env/${e}.webp`).then(e=>{if(!e.ok)throw 0;return e.blob()}).then(e=>createImageBitmap(e,{premultiplyAlpha:`none`,colorSpaceConversion:`none`})).catch(()=>null)}async setSky(e){let t=this.early,n=await(t?.id===e?t.p:this.envPic(e));this.early=null;let r=this.mood=om[e];this.moodId=e,lm.set(...r.dir).normalize(),cm.uSkyT.value.setRGB(...r.tint),cm.uGlow.value.setRGB(...r.glow),r.lamp?cm.uLamp.value.setRGB(...r.lamp):cm.uLamp.value.setRGB(0,0,0),cm.uRoom.value=e[0]===`k`?1:e[0]===`b`?2:0;let i=this.r;if(n&&vh[e]&&!this.live){let t=new Ce(n);t.flipY=!1,t.generateMipmaps=!1,t.minFilter=t.magFilter=ee,t.needsUpdate=!0,yg.uniforms.t.value=t,yg.uniforms.k.value=vh[e],i.setRenderTarget(this.env),i.render(Sg,gg),i.setRenderTarget(null),t.dispose(),n.close();return}let a=this.bakeSky();bg.uniforms.t.value=a.texture,xg.material=bg,i.setRenderTarget(this.env),i.render(Sg,gg),i.setRenderTarget(null),xg.material=yg,a.dispose()}bakeSky(){let e=cm.uStorm.value;cm.uStorm.value=0;let t=new rs(this.r),n=new M;n.add(dh());let r=t.fromScene(n,.02,1,1e3);return t.dispose(),cm.uStorm.value=e,r}tier(e){this.q=e;let t=this.sun.shadow;t.mapSize.x!==e.shadow&&(t.mapSize.set(e.shadow,e.shadow),t.map?.dispose(),t.map=null),this.frame=0;let n=e.name===`high`?95:72,r=t.camera;r.left=r.bottom=-n,r.right=r.top=n,r.near=10,r.far=620,r.updateProjectionMatrix()}setQuality(e){this.tier(e);let t=this.litter;t.dens=e.litter,t.maxB=e.name===`high`?70:e.name===`mid`?38:22,this.world.far.forEach(t=>t.count=e.name===`low`?40:54),t.force(),t.maxS=e.name===`high`?340:520,t.big.castShadow=!0,this.post.q===e&&this.post.rt||this.post.setQuality(e),this.resize()}viewId=0;resize(){let e=fg.set(innerWidth,innerHeight);this.at.equals(e)&&this.atQ===this.q||(this.viewId++,this.at.copy(e),this.atQ=this.q,this.cam.aspect=e.x/e.y,this.cam.updateProjectionMatrix(),this.post?.resize())}at=new pn;atQ=null;sharpen(e){return nh(this.r,vm[e],()=>ng.slot())}update(e,t){this.time+=e,S.t=this.time;let n=this.mood,r=Math.max(this.storm,n.storm??0),i=this.storm,a=cm.uRoom.value===1;S.amp=a?0:L(.8*(n.wind??1),2.6,i),cm.uTime.value=this.time,cm.uWind.value=S.amp,cm.uPlayer.value.copy(t),cm.uHero.value=n.hero??.9,cm.uStorm.value=a?0:r,this.sun.intensity=L(n.si,1.1,i),this.sun.color.setRGB(n.sun[0],L(n.sun[1],.95,i),L(n.sun[2],1,i)),this.scene.environmentIntensity=L(n.ei,1.35,i);let o=this.scene.fog;if(o.color.setRGB(n.fog[0],n.fog[1],n.fog[2]).lerp(this.fogB,i),o.density=L(n.fd,.0036,i),this.post.storm=Math.max(i,(n.storm??0)*.7),this.frame++%this.every===0){let e=this.sun.shadow.camera.right,n=this.cam.getWorldDirection(ug).setY(0).normalize(),r=dg.copy(t).addScaledVector(n,e*.45),i=e*2/this.q.shadow*4;r.set(Math.round(r.x/i)*i,Math.round(r.y/4)*4,Math.round(r.z/i)*i),this.sun.target.position.copy(r),this.sun.position.copy(r).addScaledVector(lm,300),this.r.shadowMap.needsUpdate=!0}this.ground.lod(t.x,t.z,this.q.ground),this.world.lod(t.x,t.z,this.q.name===`high`?10:-35),this.world.update?.(e,this.time),this.litter.update(t.x,t.z),this.dewAt.distanceToSquared(t)>196&&(this.dewAt.copy(t),this.world.dew(t.x,t.z))}render(){mf(),this.post.render(this.scene,this.cam)}stats(){let e=0;for(let t of Object.values(um)){let n=t?.image,r=t?.isCompressedTexture?t.mipmaps:null;r?e+=r.reduce((e,t)=>e+t.data.byteLength,0):n?.width&&(e+=n.width*n.height*4*1.33)}let t=this.post,n=t.rt.width*t.rt.height,r=n*12*Math.max(1,this.q.samples)+n*12+(t.a.width*t.a.height+t.b.width*t.b.height)*8+this.q.shadow**2*4+6291456;return{calls:t.stats.calls,tris:t.stats.tris,texMB:Math.round(e/1048576),bufMB:Math.round(r/1048576),textures:this.r.info.memory.textures,geometries:this.r.info.memory.geometries,programs:this.r.info.programs?.length??0,quality:this.q.name,q:this.q.name,scale:+t.scale.toFixed(2),px:`${t.rt.viewport.z}x${t.rt.viewport.w}`}}},mg=null,hg=()=>{if(!mg){mg=new A;for(let e of[`position`,`normal`,`color`])mg.setAttribute(e,new ct(new Float32Array(9),3));mg.setAttribute(`uv`,new ct(new Float32Array(6),2))}return mg},gg=new ft,_g=`varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`,vg=e=>new vt({vertexShader:_g,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},k:{value:1}}}),yg=vg(`uniform sampler2D t; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb; gl_FragColor=vec4(c*c*k,1.); }`),bg=vg(`uniform sampler2D t; varying vec2 u; void main(){ gl_FragColor=texture2D(t,u); }`),xg=new j(new A().setAttribute(`position`,new ct(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),yg),Sg=new M;xg.frustumCulled=!1,Sg.add(xg);var Cg=class{root;el;mx=0;my=0;dx=0;dy=0;phero=!1;hold=!1;touched=!1;n=0;hx=104;hy=200;faint=!1;live=new Map;was=null;open=!1;get enabled(){return this.open}set enabled(e){if(e&&!this.open&&this.stick.id<0){let e=this.was,t=e&&this.live.has(e.id)?e.id:-1;if(t<0){for(let[e,n]of this.live)if(n.free&&n.x<innerWidth*.45){t=e;break}}if(t>=0){let n=this.live.get(t);this.stick=e&&e.id===t?e:{id:t,x:n.x,y:n.y},this.push(n.x,n.y)}this.was=null}this.open=e}lastX=0;lastY=0;owners=new Map;onButtonEnd;q=new Set;keys=new Set;stick={id:-1,x:0,y:0};look={id:-1,x:0,y:0};constructor(e,t){this.root=e,this.el=t,e.addEventListener(`pointerdown`,e=>{this.enabled&&!e.target.closest(`.btn,.panel,.rot`)&&(this.n++,e.pointerType===`touch`&&(this.touched=!0),e.clientX<innerWidth*.45&&this.stick.id<0&&(e.pointerType!==`mouse`||I(e.clientX-this.hx,e.clientY-this.hy)<90)?(this.stick={id:e.pointerId,x:e.clientX,y:e.clientY},this.lastX=e.clientX,this.lastY=e.clientY,this.show(e.clientX,e.clientY,0,0)):this.look.id<0&&(this.look={id:e.pointerId,x:e.clientX,y:e.clientY}))}),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&this.live.set(e.pointerId,{x:e.clientX,y:e.clientY,free:!e.target.closest?.(`.btn,.panel`)})},!0),addEventListener(`pointermove`,e=>{let t=this.live.get(e.pointerId);if(t&&(t.x=e.clientX,t.y=e.clientY),e.pointerId===this.stick.id)I(e.clientX-this.lastX,e.clientY-this.lastY)>=5&&(this.lastX=e.clientX,this.lastY=e.clientY,this.n++),this.push(e.clientX,e.clientY);else if(e.pointerId===this.look.id){this.n++;let t=e.pointerType===`mouse`?.0045:.0062;this.dx+=(e.clientX-this.look.x)*t,this.dy+=(e.clientY-this.look.y)*t,this.look.x=e.clientX,this.look.y=e.clientY}});let n=e=>{this.live.delete(e.pointerId),e.pointerId===this.stick.id&&(this.stick.id=-1,this.mx=this.my=0,this.home()),e.pointerId===this.look.id&&(this.look.id=-1)};addEventListener(`pointerup`,n),addEventListener(`pointercancel`,n),addEventListener(`keydown`,e=>{if(e.repeat)return;this.n++,this.keys.add(e.code);let t={Space:`bite`,KeyE:`bite`,KeyR:`rally`,KeyQ:`drop`,Escape:`pause`};t[e.code]&&(this.q.add(t[e.code]),e.preventDefault()),e.code===`KeyF`&&(this.phero=!0),t[e.code]===`bite`&&(this.hold=this.enabled)}),addEventListener(`keyup`,e=>{this.keys.delete(e.code),e.code===`KeyF`&&!this.owners.has(`phero`)&&(this.phero=!1),this.hold&&!this.owners.has(`bite`)&&(e.code===`Space`||e.code===`KeyE`)&&this.endButton(`bite`,!1)}),addEventListener(`resize`,()=>this.resize()),this.resize(),addEventListener(`blur`,()=>{this.onButtonEnd?.(`bite`,!0,!1),this.onButtonEnd?.(`phero`,!0,!1),this.interrupt()})}push(e,t){let n=e-this.stick.x,r=t-this.stick.y,i=I(n,r);i>87&&(this.stick.x+=n*(1-87/i),this.stick.y+=r*(1-87/i)),i>58&&(n*=58/i,r*=58/i),this.mx=n/58,this.my=-r/58,this.show(this.stick.x,this.stick.y,n,r)}get thumb(){return this.stick.id>=0?this.stick:null}show(e,t,n,r){e=this.stickX(e),t=this.stickY(t);let i=this.el.base;i.classList.add(`on`),i.style.transform=`translate(${e}px,${t}px)`,this.el.knob.style.transform=`translate(${n}px,${r}px)`}idle(e){this.faint=e,this.home()}assistX=0;left=18;right=18;top=12;bottom=16;resize(){if(typeof getComputedStyle<`u`){let e=getComputedStyle(document.getElementById(`ui`));this.left=parseFloat(e.paddingLeft),this.right=parseFloat(e.paddingRight),this.top=parseFloat(e.paddingTop),this.bottom=parseFloat(e.paddingBottom)}let e=innerWidth*.45+6,t=innerWidth-this.right,n=t-180-e<24,r=t-(n?68:180),i=Math.max(0,Math.min(74,(r-e)/2)),a=document.querySelector(`.gk`);a.style.top=n?innerHeight-this.bottom-169+`px`:``,a.style.left=Math.max(e+i,Math.min(innerWidth*.64,r-i))+`px`,a.style.setProperty(`--reach`,i+`px`),this.assistX=Math.min(innerWidth*.5,t-208),document.querySelector(`.assist`).style.left=this.assistX-30+`px`,this.home()}stickX(e){return Math.max(this.left+66,Math.min(innerWidth-this.right-66,e))}stickY(e){return Math.max(this.top+66,Math.min(innerHeight-this.bottom-66,e))}home(){this.hx=Math.max(innerWidth*.17,this.left+86),this.hy=this.stickY(innerHeight-this.bottom-110);let e=this.el.base;this.stick.id>=0?e.classList.toggle(`rest`,this.faint):(e.classList.remove(`on`),e.classList.toggle(`rest`,this.faint),e.style.transform=`translate(${this.hx}px,${this.hy}px)`,this.el.knob.style.transform=`none`)}endButton(e,t){e!==`pause`&&this.q.has(`pause`)&&(t=!0),e===`phero`&&(this.phero=!1),e===`bite`&&(this.hold=!1);let n=this.onButtonEnd?.(e,t,this.q.has(e));(t||n)&&this.q.delete(e)}bind(e,t){e.addEventListener(`pointerdown`,n=>{if(n.preventDefault(),n.stopPropagation(),this.enabled&&!this.owners.has(t)){this.owners.set(t,n.pointerId),this.n++,e.classList.add(`down`);try{e.setPointerCapture(n.pointerId)}catch{}t===`phero`?this.phero=!0:this.q.add(t),t===`bite`&&(this.hold=!0)}});let n=n=>{this.owners.get(t)===n.pointerId&&(this.owners.delete(t),e.classList.remove(`down`),this.endButton(t,n.type!==`pointerup`))};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`lostpointercapture`,n)}helpMove=!1;helpX=0;helpY=0;helpHold=!1;helpTrail=!1;helpPress=``;clearHelp(){this.helpMove=!1,this.helpX=this.helpY=0,this.helpHold=this.helpTrail=!1,this.helpPress=``}movement=[0,0];delta=[0,0];move(){let e=this.movement;if(this.enabled&&this.helpMove)return e[0]=this.helpX,e[1]=this.helpY,e;if(e[0]=this.enabled?this.mx:0,e[1]=this.enabled?this.my:0,!this.enabled||this.stick.id>=0||!this.keys.size)return e;let t=(e,t)=>this.keys.has(e)||this.keys.has(t)?1:0,n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),r=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`),i=I(n,r)||1,a=this.keys.has(`ShiftLeft`)?1:.8;return(n||r)&&(e[0]=n/i*a,e[1]=r/i*a),e}take(e){return(this.q.delete(e)||this.helpPress===e)&&(this.enabled||e===`pause`)}lookDelta(){let e=this.delta;return e[0]=this.enabled?this.dx:0,e[1]=this.enabled?this.dy:0,this.dx=this.dy=0,e}interrupt(){this.reset(),this.live.clear(),this.was=null}reset(){if(this.clearHelp(),this.stick.id>=0&&(this.was={...this.stick}),this.owners.size){this.owners.clear();for(let e of this.root.querySelectorAll(`.btn.down`))e.classList.remove(`down`)}this.keys.clear(),this.q.clear(),this.phero=this.hold=!1,this.mx=this.my=this.dx=this.dy=0,this.stick.id=this.look.id=-1,this.home()}},wg=innerWidth,Tg=innerHeight;addEventListener(`resize`,()=>{wg=innerWidth,Tg=innerHeight});var Eg=class{root=document.getElementById(`ui`);input;b={};toastT=0;noteT=0;subT=0;notes=[];beatEl;comboEl;comboT=0;v=new fi;hintKey=``;loadEl;markEl;hp;last=``;value=``;hot=!1;constructor(){this.root.innerHTML=`
    <div class="stick"><i></i><b></b></div>
    <div class="hud">
      <div class="goal"><b></b><em></em></div>
      <div class="colony"><span data-s="food">${i.food}<em>0</em></span><span data-s="worker">${i.ant}<em>0</em></span><span data-s="soldier">${i.soldier}<em>0</em></span></div>
      <button class="btn small pause" aria-label="暫停">${i.pause}</button>
      <button class="btn assist" aria-label="幫我一次">${i.hand}</button>
      <div class="acts">
        <button class="btn drop" aria-label="鬆手">${i.drop}</button>
        <button class="btn rally" aria-label="召集"><em class="n"></em>${i.rally}</button>
        <button class="btn phero" aria-label="費洛蒙">${i.phero}</button>
        <button class="btn bite" aria-label="咬"><i class="beat"></i><b class="combo"></b><svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/><circle class="v" cx="50" cy="50" r="47" pathLength="100"/></svg>${i.jaw}</button>
        <div class="gest gr"><i class="gp"></i><div class="gh">${i.hand}</div><i class="gok">${i.ok}</i></div>
      </div>
      <button class="btn enter" aria-label="進巢">${i.nest}</button>
      <div class="mark"><i></i><span></span></div>
      <div class="load"><div class="pips"></div><span></span></div>
      <div class="gest gk"><i class="gt"></i><div class="gh">${i.hand}</div><i class="gok">${i.ok}</i></div>
      <div class="gest gl"><i class="gs"><u></u></i><i class="ga"></i><div class="gh">${i.hand}</div><i class="gok">${i.ok}</i></div>
      <div class="tipc"></div>
      <div class="struggle"><i><u></u></i></div>
    </div>
    <div class="toast"><b></b><em></em></div><div class="note"><b></b><span></span></div><div class="sub"><b></b><span></span></div><div class="banner"><b></b><h2></h2></div><div class="gest uih"><i class="gp"></i><div class="gh">${i.hand}</div></div>`;let e=e=>this.root.querySelector(e);this.input=new Cg(document.body,{base:e(`.stick`),knob:e(`.stick i`)});for(let t of[`drop`,`rally`,`phero`,`bite`,`assist`])this.b[t]=e(`.`+t),this.input.bind(this.b[t],t);this.input.bind(e(`.pause`),`pause`),this.b.enter=e(`.enter`),this.b.hud=e(`.hud`),this.b.goal=e(`.goal`),this.b.toast=e(`.toast`),this.b.banner=e(`.banner`),this.gl=e(`.gl`),this.gr=e(`.gr`),this.gk=e(`.gk`),this.uih=e(`.uih`),this.cardEl=e(`.tipc`),this.b.struggle=e(`.struggle`),this.markEl=this.b.mark=e(`.mark`),this.loadEl=e(`.load`),this.hp=this.root.querySelector(`.ring .v`),this.b.pause=e(`.pause`),this.b.note=e(`.note`),this.b.sub=e(`.sub`),this.beatEl=e(`.beat`),this.comboEl=e(`.combo`),this.nEl=e(`.n`),this.num={food:e(`[data-s=food] em`),worker:e(`[data-s=worker] em`),soldier:e(`[data-s=soldier] em`)},this.pull=e(`.struggle u`),this.prepareIcons()}icons={};current={};prepareIcons(){let e={put:i.drop,leap:i.down,open:i.open,bridge:i.bridge,unbridge:i.bridge+i.no,jaw:i.jaw,heave:i.heave,rally:i.rally,nest:i.nest,done:i.nest+i.ok,wing:i.wing,stroke:i.stroke,dig:i.dig};for(let[t,n]of Object.entries({bite:[`jaw`,`put`,`leap`,`open`,`bridge`,`heave`,`rally`,`nest`,`wing`,`stroke`,`dig`],rally:[`rally`,`heave`,`unbridge`],enter:[`nest`,`done`]})){let r=this.b[t],i={};r.querySelectorAll(`svg:not(.ring)`).forEach(e=>e.remove());for(let t of n){let n=document.createElement(`span`);n.style.display=`none`,n.innerHTML=e[t],r.append(n),i[t]=n}this.icons[t]=i,this.icon(t,n[0])}}icon(e,t){let n=this.current[e];if(n===t)return;let r=this.icons[e],i=this.b[e];n&&(r[n].style.display=`none`),r[t].style.display=`contents`,this.current[e]=t,i.dataset.i=t,i.classList.toggle(`duo`,t===`unbridge`||t===`done`)}count(e){e!==this.cn&&(this.cn=e,this.nEl.textContent=e?String(e):``)}cn=0;nEl;note(e,t){this.notes.push([e,t])}clearNotes(){this.calm=!0,this.b.note.querySelector(`span`).textContent=``,this.notes=[],this.shown=null,this.noteT=0,this.card(!1),this.b.toast.className=`toast`,this.toastT=0}quiet=!1;calm=!0;shown=null;say(e,t){let n=this.b.sub;n.classList.toggle(`on`,!!t),t?(n.querySelector(`b`).textContent=e,n.querySelector(`span`).textContent=t,this.subT=2.2+t.length*.16):this.subT=0}beatOn(e){this.b.bite.classList.toggle(`beating`,e),this.comboEl.classList.remove(`on`)}beatAt(e){if(this.onBeat){let t=e>.68;t!==this.gd&&(this.gd=t,this.gr.classList.toggle(`dn`,t))}this.beatEl.style.transform=`scale(${(1+(!this.flags.phero||!this.flags.rally||this.flags.drop?.16:.9)*(1-e)).toFixed(3)})`,this.beatEl.style.opacity=(.2+.8*e).toFixed(2);let t=e>.62;t!==this.bh&&(this.bh=t,this.beatEl.classList.toggle(`hot`,t))}bh=!1;gd=!1;onBeat=!1;beat(e,t){let n=this.comboEl;n.textContent=t?`×${e}`:`×0`,n.className=`combo`,n.offsetWidth,n.className=`combo on`+(t?``:` miss`),this.comboT=.9}warm(e){e||(this.root.classList.add(`cold`),requestAnimationFrame(()=>requestAnimationFrame(()=>this.root.classList.remove(`cold`)))),this.root.classList.toggle(`warm`,e);let t=e=>`<img class="pic" src="pic/${e}.webp" alt="">`;e?(this.goal(t(`seed`)+i.to+i.nest,`12`),this.toast(t(`crumb`)+`<img class="pic" style="filter:brightness(0)" src="pic/dew.webp" alt="">`+i.ant,`+2`,`good`,9),this.banner(i.star.repeat(3),`螞蟻`,9),this.b.note.querySelector(`b`).innerHTML=t(`crumb`),this.b.note.querySelector(`span`).textContent=`螞蟻`,this.count(12),this.icon(`bite`,`nest`),this.gesture(`phero`),this.gk.classList.add(`on`),this.uih.classList.add(`on`),this.markEl.querySelector(`span`).innerHTML=t(`seed`),this.loadEl.querySelector(`.pips`).innerHTML=`<i class="f"></i><i></i><b>+1</b>`,this.comboEl.textContent=`×2`):(this.goal(``,``),this.clearNotes(),this.bt=0,this.b.banner.classList.remove(`on`),this.count(0),this.icon(`bite`,`jaw`),this.gesture(``),this.gk.classList.remove(`on`),this.uih.classList.remove(`on`),this.markI=`?`,this.put(this.markEl,`0`),this.put(this.loadEl,`0`),this.ln=-1,this.comboEl.textContent=``)}show(e){this.b.hud.classList.toggle(`on`,e),this.end(!1),this.input.idle(e)}end(e){this.b.hud.classList.toggle(`fin`,e),e&&this.input.idle(!1),this.glow(``),this.point(null)}goal(e,t=``,n=!1){let r=this.b.goal;this.hot!==n&&(this.hot=n,r.classList.toggle(`hot`,n)),t!==this.value&&(this.value=t,r.querySelector(`em`).innerHTML=t),e!==this.last&&(this.last=e,r.querySelector(`b`).innerHTML=e,r.classList.toggle(`none`,!e),r.classList.remove(`pop`),r.offsetWidth,r.classList.add(`pop`))}toast(e,t=``,n=``,r=1.8){let i=this.b.toast;i.querySelector(`b`).innerHTML=e,i.querySelector(`em`).textContent=t,i.className=`toast `+n,i.offsetWidth,i.className=`toast on `+n,this.toastT=r}banner(e,t=``,n=2){let r=this.b.banner;r.querySelector(`b`).innerHTML=e,r.querySelector(`h2`).textContent=t,r.classList.toggle(`on`,n>0),this.bt=n}bt=0;hurt(){this.b.hud.classList.remove(`hit`),this.b.hud.offsetWidth,this.b.hud.classList.add(`hit`)}replay(){this.hintKey=`~`;for(let e of[this.gl,this.gr,this.gk])for(let t of e.getAnimations({subtree:!0}))t.currentTime=0}gesture(e,t=0,n=-1,r=!1){if(this.yayT>0&&e!==`tap`&&e!==`dodge`)return;let i=e===`stick`||e===`dodge`||e===`phero`,a=!!e&&!i&&e!==`look`||e===`phero`,o=this.input.thumb,s=o?this.input.stickX(o.x):this.input.hx,c=o?this.input.stickY(o.y):this.input.hy,l=`${e}|${i||e===`look`?t+`,`+n:``}|${i?Math.round(s)+`,`+Math.round(c):``}|${r}`;if(l!==this.hintKey){if(this.hintKey=l,i?(this.gl.className=`gest gl on g-${e===`phero`?`stick`:e}${r?` auto`:``}`,this.gl.style.transform=`translate(${s}px,${c}px)`,this.gl.style.setProperty(`--x`,String(t)),this.gl.style.setProperty(`--y`,String(n)),this.gl.style.setProperty(`--a`,`${Math.round(Math.atan2(t,-n)*180/Math.PI)}deg`)):this.gl.classList.remove(`on`),a){let t=e===`phero`||e===`rally`||e===`drop`?e:`bite`,n=e===`phero`?`hold`:e===`rally`||e===`drop`?`bite`:e;this.gr.className=`gest gr on r-${t} g-${n}`}else this.gr.classList.remove(`on`);this.onBeat=e===`beat`,e===`look`?(this.gk.style.setProperty(`--x`,String(t||1)),this.gk.className=`gest gk on`):this.gk.classList.remove(`on`)}}way(e,t=0,n=0){let r=e&&(t||n)?Math.round(Math.atan2(t,-n)*180/Math.PI):999;if(r===this.wayA)return;this.wayA=r;let i=this.wayEl??=document.querySelector(`.stick b`);i.classList.toggle(`on`,r!==999),r!==999&&(i.style.transform=`rotate(${r}deg)`)}wayA=999;wayEl;glow(e){if(e!==this.lit){this.lit=e;for(let t of[`bite`,`phero`,`rally`,`drop`])this.b[t].classList.toggle(`glow`,t===e)}}lit=``;flags={};get entering(){return this.flags.enter}flag(e,t,n){this.flags[e]!==n&&(this.flags[e]=n,this.b[e].classList.toggle(t,n))}dim(e,t){this.dims[e]!==t&&(this.dims[e]=t,this.b[e].classList.toggle(`dim`,t))}dims={};praise(e){let t=e===`stick`||e===`dodge`||!e?this.gl:e===`look`?this.gk:this.gr;if(t===this.gl){let e=this.input.thumb;t.style.transform=`translate(${e?e.x:this.input.hx}px,${e?e.y:this.input.hy}px)`}else t===this.gr&&(t.className=`gest gr r-${e===`phero`||e===`rally`||e===`drop`?e:`bite`}`);for(let e of[this.gl,this.gr,this.gk])e.classList.remove(`yay`,`on`);t.offsetWidth,t.classList.add(`yay`),this.yayT=.85,this.hintKey=`~`}yayT=0;gl;gr;gk;uih;cardEl;uiKey=``;doorW=-1;doorH=-1;point(e,t=`tap`){if(e===this.b.enter&&this.doorW===wg&&this.doorH===Tg)return;this.doorW=e===this.b.enter?wg:-1,this.doorH=Tg;let n=``;if(e){let r=e.getBoundingClientRect();r.width&&(n=`${Math.round(r.x+r.width/2)},${Math.round(r.y+r.height/2)},${t}`)}if(n===this.uiKey)return;if(this.uiKey=n,!n){this.uih.classList.remove(`on`);return}let[r,i]=n.split(`,`);this.uih.className=`gest uih on g-${t===`tap`?`bite`:t}`,this.uih.style.transform=`translate(${r}px,${i}px)`}demo(e,t=``,n=``){this.way(!1);let r=this.b.hud;r.classList.toggle(`demo`,e),this.input.idle(e||r.classList.contains(`on`)),e&&(n&&this.icon(`bite`,n),this.cardEl.innerHTML!==t&&(this.cardEl.innerHTML=t)),this.yayT=0,this.hintKey=`~`}struggle(e){e!==this.sv&&(this.sv=e,this.b.struggle.classList.toggle(`on`,e>=0),e>=0&&(this.pull.style.transform=`scaleX(${(1-e).toFixed(3)})`))}sv=-1;pull;num;had={food:-1,worker:-1,soldier:-1,hp:-1};set(e,t,n){if(this.had[e]===t)return;this.had[e]=t;let r=this.num[e],i=r.parentElement;e===`soldier`&&(i.style.display=t?``:`none`),r.textContent!==n&&(r.textContent=n,i.classList.remove(`pop`),this.calm||(i.offsetWidth,i.classList.add(`pop`)))}stats(e,t,n,r,i){e!==this.had.food&&this.set(`food`,e,String(e)),t*1e3+n!==this.had.worker&&this.set(`worker`,t*1e3+n,n?`${t}/${n}`:String(t)),r!==this.had.soldier&&this.set(`soldier`,r,String(r));let a=Math.round(i);a!==this.had.hp&&(this.had.hp=a,this.hp.style.strokeDashoffset=String(100-a),this.hp.style.stroke=a<35?`#ff6a45`:`#ffcf7a`),this.calm=!1}card(e){e!==this.cardOn&&(this.cardOn=e,this.b.note.classList.toggle(`on`,e))}cardOn=!1;update(e){if(this.bt>0&&(this.bt-=e)<=0&&this.b.banner.classList.remove(`on`),this.yayT>0&&(this.yayT-=e)<=0)for(let e of[this.gl,this.gr,this.gk])e.classList.remove(`yay`);this.toastT>0&&(this.toastT-=e,this.toastT<=0&&(this.b.toast.className=`toast`)),this.subT>0&&(this.subT-=e)<=0&&this.b.sub.classList.remove(`on`),this.comboT>0&&(this.comboT-=e)<=0&&this.comboEl.classList.remove(`on`);let t=this.quiet||this.hot;if(t&&(this.shown&&this.noteT>1.4&&this.notes.unshift(this.shown),this.shown=null,this.card(!1),this.noteT=.4),this.noteT-=e,this.noteT<0&&this.noteT>-1e8&&(this.card(!1),this.noteT<-.5&&this.notes.length&&!t)){let[e,t]=this.shown=this.notes.shift();this.b.note.querySelector(`b`).innerHTML=e,this.b.note.querySelector(`span`).textContent=t,this.card(!0),this.noteT=3.6}}at={x:0,y:0,back:!1};project(e,t,n){let r=this.v.set(e.x,e.y+t,e.z).project(n),i=this.at;return i.back=r.z>1,i.x=(r.x*.5+.5)*wg,i.y=(-r.y*.5+.5)*Tg,i.back&&(i.x=wg-i.x,i.y=Tg-70),i}clear(e,t,n,r,i){let a=this.input.thumb,o=a?this.input.stickX(a.x):this.input.hx,s=a?this.input.stickY(a.y):this.input.hy,c=0,l=0;Math.abs(e-o)<=74+n&&t>=s-116&&(s-118>=r||!a?l=Math.max(r,s-118)-t:c=o+78+n-e),i[0]+=(c-i[0])*.25,i[1]+=(l-i[1])*.25}mv=[0,0];lv=[0,0];seen=new WeakMap;put(e,t,n=1e9,r=0,i=1e9){let a=this.seen.get(e);a||this.seen.set(e,a={o:``,x:1e9,y:0,a:1e9}),a.o!==t&&(e.style.opacity=a.o=t),n<1e9&&(n=Math.round(n*4)/4,r=Math.round(r*4)/4,a.x!==n||a.y!==r)&&(a.x=n,a.y=r,e.style.transform=`translate(${n}px,${r}px)`),i<1e9&&a.a!==i&&(a.a=i,e.firstElementChild.style.transform=`rotate(${i}deg)`)}markI=`?`;mp=null;md=0;mo=!1;lp=null;ln=-1;marker(e,t=0,n=``){this.mp=e,this.md=t,e&&n!==this.markI&&(this.markI=n,this.markEl.querySelector(`span`).innerHTML=n||i.mark)}load(e,t=0,n=0,r=``){if(this.lp=e,!e)return;let i=t*100+n;if(i!==this.ln){this.ln=i;let e=``;for(let r=0;r<n;r++)e+=`<i class="${r<t?`f`:``}"></i>`;this.loadEl.querySelector(`.pips`).innerHTML=e+(t>n?`<b>+${t-n}</b>`:``)}this.loadI!==r&&(this.loadI=r,this.loadEl.querySelector(`span`).innerHTML=r)}loadI=``;side=0;track(e){let t=this.mp&&this.project(this.mp,7,e);if(!t||this.md<9&&!t.back&&t.x>0&&t.x<wg&&t.y>0&&t.y<Tg)this.put(this.markEl,`0`);else{let e=Math.max(this.input.left,this.input.right)+90,n=wg,r=Tg,i=t.back?(this.side?this.side<0:t.x<n/2)?e:n-e:Math.min(n-e,Math.max(e,t.x)),a=i>n-250?r*.29:i>n-390?r*.4:r-96,o=i<250?Math.min(190,r*.5):92,s=Math.min(a,Math.max(o,t.back?r*.4:t.y)),c=this.mv;this.clear(i,s,36,o,c);let l=s+c[1],u=n-this.input.right,d=r-this.input.bottom,f=this.flags.mark?54:38,p=i+c[0];l-f<=this.input.top+56&&(p=Math.min(p,u-56-f)),this.entering&&l+f>=d-240&&l-44-f<=d-172&&(p=Math.min(p,u-152-f)),l+f>=d-(this.flags.drop?180:166)&&(p=Math.min(p,u-174-f));let m=this.input,h=m.thumb,g=h?m.stickX(h.x):m.hx,_=h?m.stickY(h.y):m.hy,v=this.flags.mark?38:27,y=m.top+46+v,b=d-v,x=(e,t)=>h&&Math.hypot(e-g,t-_)<62+v||this.flags.assist&&t+v>d-60&&Math.abs(e-m.assistX)<30+v;if(l=Math.min(b,Math.max(y,l)),x(p,l)||p<m.left+v||l+v>=d-180&&p+v>u-174){let e=m.left+v,t=u-174-v,n=1/0;for(let r=0;r<6;r++){let a=r%2?t:e,o=r<2?y:r<4?b:d-60-v;if(o<y||x(a,o))continue;let c=Math.hypot(a-i,o-s);c<n&&(n=c,p=a,l=o)}}let S=this.mo?.55:1,C=t.back||l<y+44||Math.abs(p-t.x)>34*S||t.y-l>34*S||l-t.y>90*S;this.put(this.markEl,`1`,p,l,Math.round(C?t.back?i<n/2?180:0:Math.atan2(t.y-l,t.x-p)*180/Math.PI:90)),C!==this.mo&&(this.mo=C,this.markEl.classList.toggle(`off`,C))}if(!this.lp){this.put(this.loadEl,`0`);return}let n=this.project(this.lp,0,e);if(n.back){this.put(this.loadEl,`0`);return}let r=Tg,i=Math.min(wg-this.input.right-242,Math.max(this.input.left+70,n.x)),a=Math.min(r-110,Math.max(r*.3+14,n.y)),o=this.lv;this.clear(i,a+46,60,r*.3+60,o),this.put(this.loadEl,`1`,i+o[0],a+o[1])}},e_={m1:[`蟻后`,`巢裡快沒吃的了，去外面找找看喔。`],m2:[`老工蟻`,`一隻搬不動啦，叫大家一起來。`],m3:[`老工蟻`,`沙子會動的地方，不要踩喔。`],m4:[`蟻后`,`快下雨了，把大家都帶回來喔。`],k1:[`小工蟻`,`哇，你看，好大一顆方糖喔！`],k2:[`老工蟻`,`地板在抖，快躲到椅腳旁邊！`],k3:[`老工蟻`,`咬不動啦，讓牠自己去撞。`],shake:[`老工蟻`,`牠要甩人了，趕快回來！`],hey:[`老工蟻`,`來，大家一起拉，嘿咻，嘿咻！`],water:[`小工蟻`,`水好寬喔，我們手牽手過去。`],bridge:[`小工蟻`,`牽好了，快點過去！`],day:[`蟻后`,`今天的風，有新的味道喔。`],end:[`蟻后`,`今天辛苦大家了，早點休息喔。`],raid:[`老工蟻`,`灰螞蟻來了，守住洞口！`]},t_=new Set([]),n_=`step.bite.grab.deliver.hurt.land.rally.sandthrow.snap.spider.aim.leap.thump.rattle.shake.spiderdie.escape.giant.drop.ui.win.hatch.dig.thunder.hook.splash.clunk.flip.tink.scrape.charge.hey.drum.star`.split(`.`),r_=[`amb`,`rain`,`phero`,`sand`,`haul`,`vac`,`night`],i_=[`win`,`giant`,`thunder`,`ui`,`star`,`drum`,`clunk`],a_=class{ctx=null;buf=new Map;master;mg;sg;vg;loops=new Map;lv=new Map;cur=``;want=``;tracks=new Map;last=new Map;music=.7;sfx=.9;speech=.9;sandV=0;haulV=0;played=[];getting=new Set;bad=new Map;live=0;mute=!1;gone=!1;voice=null;async start(e=!1){if(this.ctx){this.sync();return}let t=window.AudioContext??window.webkitAudioContext;if(!t)return;let n=this.ctx=new t;e||this.sync(),this.master=n.createGain();let r=n.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=5,this.master.connect(r).connect(n.destination),this.mg=n.createGain(),this.sg=n.createGain(),this.vg=n.createGain();for(let e of[this.mg,this.sg,this.vg])e.connect(this.master);this.volume(this.music,this.sfx,this.speech);let i=[...new Set([`ui`,`bite`,`step`,`grab`,`deliver`,...r_,...n_])],a=async()=>{for(let e=i.shift();e;e=i.shift())await this.get(e)};await Promise.all([a(),a(),a()]);for(let e of r_){let t=this.buf.get(e);if(!t)continue;let r=n.createBufferSource(),i=n.createGain();r.buffer=t,r.loop=!0,r.loopStart=.06,r.loopEnd=t.duration-.06,i.gain.value=0,r.connect(i).connect(this.sg),r.start(),this.loops.set(e,{g:i,v:0})}let o=[...this.lv];for(let[e,t]of o)this.level(e,t);for(let e of[`danger`,`nest`])await this.get(e),this.want===e&&this.buf.has(e)&&this.playMusic(e)}async get(e){let t=this.ctx;if(!(!t||this.buf.has(e)||this.getting.has(e)||(this.bad.get(e)??0)>2)){this.getting.add(e);try{let n=await fetch(`./audio/${e}.mp3`);if(!n.ok)throw Error(String(n.status));this.buf.set(e,await t.decodeAudioData(await n.arrayBuffer()))}catch(t){this.bad.set(e,(this.bad.get(e)??0)+1),console.warn(`audio`,e,String(t))}this.getting.delete(e)}}volume(e,t,n=this.speech){this.music=e,this.sfx=t,this.speech=n,this.ctx&&(this.mg.gain.value=e*.55,this.sg.gain.value=t,this.vg.gain.value=n)}play(e,t=1,n=0){let r=this.ctx,i=this.buf.get(e);if(this.played.push(e),this.played.length>60&&this.played.shift(),!r||!i||this.live>15)return;let a=r.currentTime;if(a-(this.last.get(e)??-9)<(e===`step`?.05:.045))return;this.last.set(e,a);let o=r.createBufferSource(),s=r.createGain();o.buffer=i,o.playbackRate.value=n||(i_.includes(e)?1:.9+Math.random()*.2),s.gain.value=t,o.connect(s).connect(this.sg),this.live++,o.onended=()=>this.live--,o.start()}level(e,t){this.lv.set(e,t);let n=this.loops.get(e);n&&this.ctx&&Math.abs(n.v-t)>.01&&(n.v=t,n.g.gain.setTargetAtTime(t,this.ctx.currentTime,.18))}loop(e,t){this.level(e,t?.5:0)}sand(e){this.sandV=Math.max(this.sandV,e)}haul(e){this.haulV=Math.max(this.haulV,Math.min(1,e))}update(e){this.level(`sand`,Math.round(this.sandV*8)/12),this.level(`haul`,Math.round(this.haulV*8)/18),this.sandV=Math.max(0,this.sandV-e*2),this.haulV=Math.max(0,this.haulV-e*2)}playMusic(e){this.want=e;let t=this.ctx;if(!t||this.cur===e||this.getting.has(e)||(this.bad.get(e)??0)>2)return;let n=this.buf.get(e);if(!n){this.get(e).then(()=>{this.want===e&&this.buf.has(e)&&this.playMusic(e)});return}this.cur=e;let r=t.currentTime;for(let[t,n]of this.tracks)t!==e&&(n.g.gain.setTargetAtTime(0,r,.8),n.s.stop(r+5),this.tracks.delete(t));let i=t.createBufferSource(),a=t.createGain();i.buffer=n,i.loop=!0,i.loopStart=.05,i.loopEnd=n.duration-.05,a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(1,r+2.2),i.connect(a).connect(this.mg),i.start(),this.tracks.set(e,{g:a,s:i})}async say(e){let t=this.ctx;if(!t||!t_.has(e))return;let n=`v_`+e;await this.get(n);let r=this.buf.get(n);if(!r)return;try{this.voice?.stop()}catch{}let i=t.createBufferSource();i.buffer=r,i.connect(this.vg),i.start(),this.voice=i;let a=t.currentTime;this.mg.gain.setTargetAtTime(this.music*.26,a,.15),this.mg.gain.setTargetAtTime(this.music*.55,a+r.duration,.5)}hidden(e){this.mute=e,this.sync()}away(e){this.gone=e,this.sync()}sync(){let e=this.ctx;if(!e)return;let t=this.mute||this.gone;(t?e.state===`running`:e.state!==`running`)&&(t?e.suspend():e.resume()).catch(()=>{})}},o_=1.62,s_=[[1.85,2.35],[2.75,.05],[2.25,-2.5]],c_=[[1.75,1.6,1.25],[1.85,1.75,1.35],[2.25,2.15,1.6]],l_=K(),u_=K();K();var d_=K();K();var f_=K();K();var p_=K(),m_=K(),h_=class{c=K();n=K(0,1,0);f=K(0,0,1);q=new Se;vel=K();s=1;turn=0;legs=Array.from({length:6},()=>({foot:K(),from:K(),to:K(),n:K(0,1,0),swing:-1}));phase=Math.random();t=Math.random()*99;hero=0;tint=new q(1,1,1);headS=1;gasterS=1;jaw=.2;headP=0;headY=0;gasterP=0;curl=0;lift=0;reach=0;feel=.4;fly=!1;paddle=!1;sdfMode=-2;lite=!1;visible=!0;flat=!1;m=new C;pc=K();x=K();z=K();basis(){this.x.crossVectors(this.n,this.f).normalize(),this.z.crossVectors(this.x,this.n),this.m.makeBasis(this.x,this.n,this.z),this.q.setFromRotationMatrix(this.m)}home(e,t){let n=e%3,r=e<3?1:-1;return t.set(s_[n][0]*r*this.s,-1.62*this.s,s_[n][1]*this.s).applyQuaternion(this.q).add(this.c)}plant(e,t){if(this.flat){let n=f_.copy(e).sub(this.c).dot(this.n)+o_*this.s;e.addScaledVector(this.n,-n),t.copy(this.n)}else if(this.lite)e.y=W(e.x,e.z),t.set(0,1,0);else{let n=this.s;e.addScaledVector(this.n,.5*n),nt(e,.03,this.sdfMode,t,3,2*n)}}snap(){this.basis();for(let e=0;e<6;e++){let t=this.legs[e];this.home(e,t.foot),this.plant(t.foot,t.n),t.swing=-1}}gait(e){this.t+=e;let t=this.s,n=this.vel.length(),r=n+Math.abs(this.turn)*2.2*t,i=(4.3+n*.045)*t,a=u_.copy(this.c).sub(this.pc);if(this.pc.copy(this.c),this.fly||this.paddle){let e=this.fly?24:9,n=a.lengthSq()<(14*t)**2;for(let r=0;r<6;r++){let i=this.legs[r];n&&i.foot.add(a),this.home(r,l_),l_.addScaledVector(this.n,(.9+.7*Math.sin(this.t*e+r*2))*t),i.foot.lerp(l_,.35),i.swing=-1}return}let o=0;for(let e=0;e<6;e++){let t=this.legs[e];t.swing<0&&(o=Math.max(o,t.foot.distanceToSquared(this.home(e,l_))))}if(o>(6*t)**2)return this.snap();let s=r>.6*t?r/i:o>(1.1*t)**2?2.2:0;this.phase=(this.phase+s*e)%1;for(let n=0;n<6;n++){let r=this.legs[n],i=n===0||n===2||n===4?0:.5,a=(this.phase+i)%1;if(r.swing<0&&a<.42&&s>0&&(r.swing=0,r.from.copy(r.foot),this.home(n,r.to).addScaledVector(this.vel,Math.min(.5,.71/s)),this.plant(r.to,r.n)),r.swing>=0){r.swing=Math.max(r.swing+Math.max(s,2)*e/.42,s>0&&a<.42?a/.42:0);let n=Math.min(1,r.swing),i=n*n*(3-2*n);r.foot.lerpVectors(r.from,r.to,i).addScaledVector(this.n,Math.sin(n*3.1416)*.75*t),n>=1&&(r.foot.copy(r.to),r.swing=-1)}}}leg(e,t){let n=e%3,r=e<3?1:-1,i=this.s,a=c_[n],o=t[0].set(Cn[n][0]*r,-.4,Cn[n][1]).multiplyScalar(i).applyQuaternion(this.q).add(this.c);o.addScaledVector(this.n,this.lift*i).addScaledVector(this.f,this.reach*i);let c=t[3].copy(this.legs[e].foot);this.curl>0&&(l_.set(.9*r,-.55-.2*n,(n-1)*-.5).multiplyScalar(i).applyQuaternion(this.q).add(this.c),c.lerp(l_,this.curl)),m_.copy(o).sub(c),m_.addScaledVector(this.n,-m_.dot(this.n));let l=m_.length()||1;m_.divideScalar(l);let u=a[2]*i,d=t[2].copy(c).addScaledVector(m_,u*.8).addScaledVector(this.n,u*.6),f=a[0]*i,p=a[1]*i;d_.copy(d).sub(o);let m=d_.length(),h=(f+p)*.985;m>h&&(d.copy(o).addScaledVector(d_,h/m),m=h,d_.copy(d).sub(o)),d_.divideScalar(m||1);let g=s((f*f-p*p+m*m)/(2*m),-f,f),_=Math.sqrt(Math.max(0,f*f-g*g));p_.copy(this.n).addScaledVector(m_,-.35),p_.addScaledVector(d_,-p_.dot(d_)).normalize(),t[1].copy(o).addScaledVector(d_,g).addScaledVector(p_,_)}},g_={x:0,z:0,r:3},__=[[0,.4],[0,.8],[.55,.3],[-.55,.3],[0,1.15],[1.1,.3],[-1.1,.3]],v_=[0,0],y_=K(),b_=new Se,x_=K(),S_=K(),C_=K(),w_=K(0,1,0),T_=class{g;load=!1;b=new h_;hp=100;camF=K(0,0,1);pitch=.3;mode=-2;carry=null;grip=null;air=K();push=K();inv=0;held=0;struggle=0;pull=K();running=!1;climbT=0;lookT=0;gaze=0;offT=0;nT=K(0,1,0);camUp=K(0,1,0);camP=K();dist=13;sway=0;step=0;bite=0;dead=!1;alt=0;look=K();wantDist=13;swim=!1;seek=null;seekT=0;seekNo=0;side=0;pitS=0;kick=0;ripT=0;constructor(e){this.g=e,this.b.sdfMode=-2,this.b.hero=1}spawn(e,t,n=0,r=1){this.seek=null;let i=this.b;i.c.set(e,W(e,t)+4,t),i.n.set(0,1,0),this.mode=i.sdfMode=-2,nt(i.c,o_*i.s,-2,i.n,8),this.nT.copy(i.n),i.f.set(n,0,r),P(i.f,i.n),this.camF.copy(i.f),i.fly=!1,i.curl=0,i.vel.set(0,0,0),i.snap(),this.air.set(0,0,0),this.hp=100,this.dead=!1,this.held=0,this.pitch=.3,this.push.set(0,0,0),this.grip=null,this.carry=null,this.swim=!1,this.camP.set(0,0,0)}slide(e,t){let n=this.b,r=e.distanceTo(n.c);if(r<this.near-1.5?(this.near=r,this.jam=0):this.jam+=t,this.jam>.8&&(this.jam=0,this.near=r,this.slipT=.55),this.slipT<=0)return!1;this.slipT-=t;let i=di.pts,a=n.c.y+s(e.y-n.c.y,-26*t,26*t),o=0;for(;o<i.length-2&&i[o+1].y<a;)o++;let c=s((a-i[o].y)/(i[o+1].y-i[o].y),0,1),l=L(i[o].x,i[o+1].x,c)+m(n.c.x,a,n.c.z),u=L(i[o].z,i[o+1].z,c),d=Math.atan2(n.c.z-u,n.c.x-l),f=Math.atan2(e.z-u,e.x-l),p=d+(Math.abs(e.y-a)<12?s(Math.atan2(Math.sin(f-d),Math.cos(f-d)),-4*t,4*t):2.4*t),h=L(I(n.c.x-l,n.c.z-u),di.rs[o]+o_,G(12,t)),g=y_.copy(this.nT);return n.c.set(l+Math.cos(p)*h,a,u+Math.sin(p)*h),this.nT.lerp(x_.set(Math.cos(p),0,Math.sin(p)),G(14,t)).normalize(),this.transport(g,this.nT),n.f.lerp(w_,G(10,t)),P(n.f,this.nT),n.n.copy(this.nT),n.vel.set(0,26,0),n.basis(),n.gait(t),this.alt=n.c.y-W(n.c.x,n.c.z),!0}under=0;near=1e9;jam=0;slipT=0;get on(){return this.mode}get climbing(){return this.mode!==-2||this.b.n.y<.5}fling(e){this.air.copy(e),this.b.fly=!0,this.b.paddle=!1,this.mode=this.b.sdfMode=-2,this.grip&&this.g.food.release(this.grip,this)}hurt(e,t){this.inv>0||this.dead||this.g.mode!==`play`||(this.hp-=e,this.g.hurts++,this.g.buzz(40),this.inv=.7,this.g.hud.hurt(),this.g.audio.play(`hurt`),this.g.engine.post.hurt=1,this.g.shake(.5),t&&(x_.copy(this.b.c).sub(t).setY(0).normalize().multiplyScalar(26).setY(24),this.fling(x_)),this.hp<=0&&(this.dead=!0,this.g.playerDown()))}update(e){let t=this.b,n=this.g,r=n.input;this.inv=Math.max(0,this.inv-e),this.bite=Math.max(0,this.bite-e*3.4),t.jaw=L(t.jaw,this.carry||this.grip||this.load?.35:this.bite>0?this.bite>.5?.95:.02:.18+.08*Math.sin(t.t*2),G(26,e)),t.headP=L(t.headP,this.carry||this.load?-.16:this.grip?.24:0,G(8,e)),t.reach=L(t.reach,this.bite>.45?1.15:this.bite>0?-.25:0,G(28,e)),this.kick*=1-G(9,e),!this.dead&&this.hp<100&&(this.hp=Math.min(100,this.hp+e*(I(t.c.x,t.c.z)<45?14:2.2)));let[i,a]=r.lookDelta(),[o,c]=this.dead||this.held>0?[0,0]:r.move();if(this.camF.applyAxisAngle(this.nT,-i-o*e*1.55*(.4+.6*Math.abs(o))),this.pitch=s(this.pitch+a,-.12,1.25),n.bridge.st===`build`&&this.lookT<=0){this.pitch=L(this.pitch,.62,G(2.5,e));let r=x_.copy(n.bridge.b).sub(t.c);P(r,this.nT);let i=Math.atan2(t1(this.camF,r,this.nT),this.camF.dot(r));this.camF.applyAxisAngle(this.nT,s(i,-1,1)*e*2.4)}this.lookT=i||a?1.6:this.lookT-e;let l=n.boss;if(l.active&&l.st!==`hide`&&this.lookT<=0&&!this.climbing){let n=x_.copy(l.c).sub(t.c);if(n.length()<95){P(n,this.nT);let t=Math.atan2(t1(this.camF,n,this.nT),this.camF.dot(n));Math.abs(t)>.22&&this.camF.applyAxisAngle(this.nT,s(t,-1,1)*e*1.9)}}if(n.camAt&&!l.active&&this.lookT<-1&&!this.climbing){let r=x_.copy(n.camAt).sub(t.c);if(r.length()>14){P(r,this.nT);let t=Math.atan2(t1(this.camF,r,this.nT),this.camF.dot(r));Math.abs(t)>.5&&this.camF.applyAxisAngle(this.nT,s(t,-1,1)*e*1.5)}}if(this.held>0){t.curl=L(t.curl,.5+.3*Math.sin(t.t*20),.2),this.moveCam(e);return}if(t.curl=L(t.curl,+!!this.dead,G(6,e)),t.fly){this.air.y-=190*e,t.c.addScaledVector(this.air,e),t.vel.copy(this.air),t.f.applyAxisAngle(x_.set(this.air.z,0,-this.air.x).normalize(),e*7),t.n.applyAxisAngle(x_,e*7),fa(t.c.x,t.c.y,t.c.z,-2)<1.62*.9*t.s&&this.air.y<30&&(t.fly=!1,nt(t.c,o_*t.s,-2,t.n,6),this.nT.copy(t.n),P(t.f,t.n),P(this.camF,t.n),t.snap(),n.audio.play(`land`),n.fx.dust(t.c,5)),t.basis(),t.gait(e),this.moveCam(e);return}if(this.mode!==-2&&t.c.y>8){let e=m(t.c.x,t.c.y,t.c.z);this.sway&&(t.c.x+=e-this.sway),this.sway=e}else this.sway=0;let u=Math.min(1,I(o,c));this.running=u>.86;let d=u<.08?0:this.running?43:14+16*u;d*=n.speedMul,this.swim=sa.on&&t.c.y<6&&B(t.c.x,t.c.z)<0,this.swim&&(d=Math.min(d,30)*.42,this.ripT-=e*(1+u),this.ripT<0&&(this.ripT=.75,_h(t.c.x,t.c.z,.5+u*.5),n.audio.play(`splash`,.3+u*.3)),n.onSwim()),(this.carry||this.load)&&(d*=.78),this.climbing&&(d*=.8);let f=x_.crossVectors(this.camF,this.nT).normalize(),p=S_.copy(this.camF).multiplyScalar(c).addScaledVector(f,o);if(p.lengthSq()>1e-4&&p.normalize(),this.seek){let n=(this.seekT-=e)>0&&(!this.carry||this.seek.home)&&!this.grip&&!this.dead?this.seek.at():null,r=n?C_.copy(n).sub(t.c):null,i=r?this.mode===-2?I(r.x,r.z)>4?0:r.y:r.dot(this.nT):0;if(!r||this.seek.act())(this.carry||this.grip)&&(this.bite=1),this.seek=null;else{let a=!1;if(this.mode===-2)for(let e=0,i=Er.length+(I(n.x,n.z)<12?0:1);e<i;e++){let n=Er[e]??g_,i=t.c.x-n.x,o=t.c.z-n.z,s=I(i,o);if(s<n.r+13){a=!0;let e=r.length()||1,t=this.pitS||=Math.sign(i*r.z-o*r.x)||1;r.x+=(i-o*t)/s*e*1.3,r.z+=(o+i*t)/s*e*1.3}}if(this.mode===-2&&this.nT.y<.5&&(r.y+=(r.x*this.nT.x+r.z*this.nT.z<0?1.4:-.7)*I(r.x,r.z)),this.mode===this.seek.up&&this.slide(this.seek.goal,e)){this.moveCam(e);return}a||(this.pitS=0),P(r,this.nT),this.seekNo=!this.seek.hold&&u>.6&&p.dot(r)<(this.seek.far?.4:-.3)?this.seekNo+e:0,this.seekNo>(this.seek.far?.15:.5)?(this.seek=null,this.seekNo=0):(Math.abs(i)<12||this.mode===this.seek.up)&&(p.copy(r),d=Math.max(d,34)*(this.climbing?.8:1))}}if(this.seek&&this.mode===this.seek.up||(this.near=1e9,this.jam=this.slipT=0),this.pull.copy(p).multiplyScalar(u),this.grip){n.food.holdPlayer(this.grip,this,e),this.moveCam(e);return}let h=C_.copy(p).multiplyScalar(d);if(t.vel.lerp(h,G(11,e)),d>0){let n=t.f,r=Math.atan2(t1(n,p,this.nT),n.dot(p)),i=s(r,-e*9,e*9);t.f.applyAxisAngle(this.nT,i),t.turn=i/Math.max(e,.001)}else t.turn*=.8;if(t.c.addScaledVector(t.vel,e).addScaledVector(this.push,e),this.push.multiplyScalar(1-G(3,e)),this.mode===-2&&!this.carry&&!this.grip){let n=I(t.c.x,t.c.z);if(n<7.8){if(t.c.y<6){let r=n>.5?Math.atan2(t.c.z,t.c.x):Math.atan2(t.f.z,t.f.x);this.fling(x_.set(Math.cos(r)*26,78,Math.sin(r)*26)),this.moveCam(e);return}let r=7.8/Math.max(n,.5);t.c.x*=r,t.c.z*=r}}let g=I(t.c.x,t.c.z);if(g>392){let e=(g-392)*.12;t.c.x-=t.c.x/g*e,t.c.z-=t.c.z/g*e}let _=cr(t.c,o_+1.1,this.mode);if(_){let r=_.prim,i=t.c.x-(t.c.y>8?m(t.c.x,t.c.y,t.c.z):0),a=_.d;x_.set(ra(r,i+.3,t.c.y,t.c.z)-a,ra(r,i,t.c.y+.3,t.c.z)-a,ra(r,i,t.c.y,t.c.z+.3)-a).normalize(),P(x_,this.nT);let o=-x_.dot(p)*+(d>0),s=!!this.seek&&this.seek.up!==r.group&&!this.climbing;if(s&&o>.2){let n=C_.crossVectors(this.nT,x_),r=this.side||=n.dot(p)<0?-1:1;t.c.addScaledVector(n,r*d*.8*e)}else s||(this.side=0);if(this.climbT=o>.72&&!s?this.climbT+e:Math.max(0,this.climbT-e*2),this.climbT>(l.active&&l.st!==`hide`&&l.c.distanceTo(t.c)<110&&!this.seek?.7:.2))this.mode=t.sdfMode=r.group,this.climbT=0,this.offT=0,n.audio.play(`grab`,.4);else if(a<1.377){t.c.addScaledVector(x_,(o_*.85-a)*.6);let e=t.vel.dot(x_);e<0&&t.vel.addScaledVector(x_,-e)}}else this.climbT=0,this.seek||(this.side=0);let v=C_.copy(this.nT),y=t.c.x,b=t.c.z;if(nt(t.c,o_*t.s,this.mode,S_,3),t.paddle=!1,this.mode===-2){let e=vr(t.c,y,b);t.paddle=e>.6,e>0&&(t.c.y+=e*.14*Math.sin(n.engine.time*2.3),S_.lerp(w_,e))}this.nT.lerp(S_,G(16,e)).normalize(),this.transport(v,this.nT),this.mode!==-2&&(fa(t.c.x,t.c.y,t.c.z,-2)<1.62*t.s+.5&&this.nT.y>.55?this.offT+=e:this.offT=0,this.offT>.35&&(this.mode=t.sdfMode=-2)),this.under=this.mode===-2&&this.nT.y<-.25&&this.alt<7&&d>0?this.under+e:0,this.under>.3?(this.under=0,this.letGo()):(t.n.lerp(this.nT,G(18,e)).normalize(),P(t.f,t.n),t.basis(),t.gait(e),this.alt=t.c.y-W(t.c.x,t.c.z),this.step+=t.vel.length()*e,this.step>5&&(this.step=0,n.audio.play(`step`,this.running?.5:.3))),this.moveCam(e)}settle(){let e=this.g;this.held=0,this.seek=null,(this.carry||this.grip)&&e.food.drop(this),this.push.set(0,0,0),this.b.vel.set(0,0,0),this.dead=!1}low=0;pose(e){let t=this.b,n=this.g,r=n.engine.cam.position;if(t.fly){this.update(e);return}t.vel.multiplyScalar(1-G(9,e)),x_.set(r.x-t.c.x,0,r.z-t.c.z),P(x_,t.n),x_.applyAxisAngle(t.n,.62);let i=Math.atan2(t1(t.f,x_,t.n),t.f.dot(x_)),a=s(i,-e*2.6,e*2.6);t.f.applyAxisAngle(t.n,a),t.turn=a/Math.max(e,.001),P(t.f,t.n),t.headP=.1*Math.sin(t.t*5),t.basis(),t.gait(e),this.wantDist=17,this.pitch=L(this.pitch,.42,G(1.6,e)),this.camF.applyAxisAngle(this.nT,e*.15*Math.cos(n.party*.36)),this.low=L(this.low,3.4,G(1.8,e)),this.moveCam(e)}level(e){this.nT.lerp(w_,G(5,e)).normalize()}punch(e=1){this.kick=e}letGo(){this.mode===-2&&this.b.n.y>.5||(x_.copy(this.b.n).multiplyScalar(16),this.fling(x_))}transport(e,t){b_.setFromUnitVectors(e,t),this.b.f.applyQuaternion(b_),P(this.b.f,t),this.camF.applyQuaternion(b_),P(this.camF,t)}avoid=[0,0];av=[0,0];avT=0;clear(e,t,n,r){if((this.avT-=r)<0){this.avT=.1;let r=t*.72,i=e1(e,n(0,0),t),a=v_;if(i<r)for(let o of __){let s=e1(e,n(o[0],o[1]),t);if(s>i+.6&&(i=s,a=o),i>=r)break}this.avoid=a}let i=G(this.avoid[0]||this.avoid[1]?7:2.2,r);return this.av[0]=L(this.av[0],this.avoid[0],i),this.av[1]=L(this.av[1],this.avoid[1],i),n(this.av[0],this.av[1])}aim=(e,t)=>{let n=Math.min(1.45,this.pitch+t);return C_.copy(S_).applyAxisAngle(this.camUp,e).multiplyScalar(-Math.cos(n)).addScaledVector(this.camUp,Math.sin(n)).normalize()};moveCam(e){let t=this.b,n=this.g.engine.cam,r=x_.copy(this.nT).lerp(w_,t.fly?1:this.mode===-2?.3+.7*re(.4,.68,this.nT.y):.3);r.lengthSq()<.05&&r.copy(this.nT),r.normalize(),this.camUp.lerp(r,G(5,e)).normalize(),this.dist=L(this.dist,this.wantDist,G(2.5,e));let i=this.camUp,a=S_.copy(this.camF);P(a,i);let o=this.dist,s=this.look.copy(t.c).addScaledVector(i,1.6+o*.05),c=this.clear(s,o,this.aim,e),l=Math.max(3.6,e1(s,c,o)),u=x_.copy(s).addScaledVector(c,l),d=W(u.x,u.z)+1.1;u.y<d&&(u.y=d),this.camP.lengthSq()===0||this.camP.distanceTo(u)>80?this.camP.copy(u):this.camP.lerp(u,G(12,e)),n.position.copy(this.camP);let f=this.g.shakeV;f>.01&&n.position.add(x_.set((Math.random()-.5)*f,(Math.random()-.5)*f,(Math.random()-.5)*f)),n.up.copy(i);let p=this.g.fx?.giant,m=p&&p.step>=0&&this.g.clock>4.5&&!t.fly&&!this.g.boss.active&&x_.copy(p.group.position).sub(t.c).setY(0).normalize().dot(a)>.6;this.gaze=L(this.gaze,m?3:0,G(1.1,e)),n.lookAt(s.addScaledVector(a,2.5+o*.12).addScaledVector(i,this.gaze-this.low));let h=this.g.engine,g=this.camP.distanceTo(t.c);h.post.focus=L(h.post.focus,g,G(8,e));let _=52+(this.running&&!this.grip?5:0)-this.kick*7;Math.abs(n.fov-_)>.05&&(n.fov=L(n.fov,_,G(4,e)),n.updateProjectionMatrix())}nearNest(e=14){return I(this.b.c.x-J.x,this.b.c.z-J.z)<e}},E_=K(),e1=(e,t,n)=>{let r=0;for(let i=0;i<28&&r<n;i++){let n=Math.min(.9,.1+r*.2),i=fa(e.x+t.x*r,e.y+t.y*r,e.z+t.z*r,-2)-n;if(i<.04)return Math.max(r-.2,0);r+=Math.max(i*.8,.12)}return Math.min(r,n)},t1=(e,t,n)=>E_.crossVectors(e,t).dot(n),n1=520,r1=46,i1=class{g;list=[];cur=null;id=1;life=95;mist;disc;aP;aN;constructor(e){this.g=e;let t=t=>{let n=new _t(1,1),r=new vt({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uTime:cm.uTime},vertexShader:`attribute vec4 aP; attribute vec3 aN; varying vec2 vU; varying float vS; varying float vR; uniform float uTime; void main(){ vU=position.xy*2.; vS=aP.w; float sd=fract(sin(dot(aP.xz,vec2(12.98,78.2)))*43758.5); vR=sd; vec3 p;
          ${t?`vec3 t=normalize(cross(aN,vec3(.3,.1,.9))), b=cross(aN,t); float r=2.9+sd*1.2; p=aP.xyz+(t*position.x+b*position.y)*2.*r+aN*(.22+sd*.1);`:`float k=fract(uTime*.22+sd); float r=(1.2+k*3.2); vec3 c=aP.xyz+aN*(1.+k*7.)+vec3(sin(uTime+sd*40.),0.,cos(uTime*.8+sd*30.))*k*1.8; vS*=sin(k*3.14)*.55; vec4 v=viewMatrix*vec4(c,1.); v.xy+=position.xy*2.*r; gl_Position=projectionMatrix*v; return;`}
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec2 vU; varying float vS; varying float vR; uniform float uTime; void main(){ float d=dot(vU,vU); if(d>1.||vS<=0.) discard; float a=pow(1.-d,1.7)*clamp(vS,0.,1.6); a*=.82+.18*sin(uTime*2.4+vR*30.); vec3 c=mix(vec3(1.,.55,.16),vec3(1.,.86,.42),clamp(vS*.6,0.,1.)); gl_FragColor=vec4(c*a*${t?`.62`:`.4`},a*.16); }`}),i=new z(n,r,n1);return i.frustumCulled=!1,i.count=0,i.renderOrder=20,n.setAttribute(`aP`,this.aP),n.setAttribute(`aN`,this.aN),e.engine.scene.add(i),i};this.aP=new sn(new Float32Array(n1*4),4),this.aN=new sn(new Float32Array(n1*3),3),this.disc=t(!0),this.mist=t(!1)}sent=0;home=!1;cancelStroke(){this.cur&&(this.list=this.list.filter(e=>e!==this.cur),this.cur=null,this.g.audio.loop(`phero`,!1))}clear(){this.cur&&this.g.audio.loop(`phero`,!1),this.list=[],this.cur=null}update(e){let t=this.g.player,n=t.b,r=(this.g.input.phero||this.g.input.helpTrail)&&this.g.input.enabled&&!t.dead,i=n.fly||t.held>0,a=r&&!i;if(r||(this.home=!1),a&&!this.home){this.cur||(this.cur={id:this.id++,nodes:[],rec:!0,linked:!1,used:0},this.list.push(this.cur),this.list.length>4&&this.list.shift(),this.g.audio.loop(`phero`,!0));let e=this.cur,r=e.nodes[e.nodes.length-1];!t.swim&&(!r||r.p.distanceTo(n.c)>5.6)&&e.nodes.length<170&&e.nodes.push({p:n.c.clone().addScaledVector(n.n,-1.4),n:n.n.clone(),s:.15,mode:t.mode}),e.nodes.length>8&&I(n.c.x-J.x,n.c.z-J.z)<24&&I(e.nodes[0].p.x-J.x,e.nodes[0].p.z-J.z)>60&&(this.home=!0,this.finish(e),this.cur=null,this.g.audio.loop(`phero`,!1))}else this.cur&&!(r&&i)&&(this.finish(this.cur),this.cur=null,this.g.audio.loop(`phero`,!1));if(!this.list.length&&!this.sent)return;let o=0,s=this.aP.array,c=this.aN.array;for(let t of this.list){let n=0;for(let r of t.nodes)t.rec&&r.s<1.1&&(r.s+=e*1.5),r.s-=t.rec?0:e/this.life,r.s<=.02?n++:o<n1&&(s[o*4]=r.p.x,s[o*4+1]=r.p.y,s[o*4+2]=r.p.z,s[o*4+3]=r.s,c[o*3]=r.n.x,c[o*3+1]=r.n.y,c[o*3+2]=r.n.z,o++);!t.rec&&n>1&&(t.linked=!1),t.used=n}for(let e=this.list.length-1;e>=0;e--){let t=this.list[e];!t.rec&&!(t.nodes.length>1&&t.used<t.nodes.length*.5)&&this.list.splice(e,1)}this.mist.count=this.disc.count=o,this.mist.visible=this.disc.visible=o>0,ip(this.aP,o),(o!==this.sent||this.cur||o<this.sent)&&ip(this.aN,o),this.sent=o}finish(e){if(e.rec=!1,e.nodes.length<3){this.g.coach.miss(),this.list=this.list.filter(t=>t!==e);return}for(let t of this.list)if(t!==e&&!t.rec&&!t.linked){let n=t.nodes[t.nodes.length-1].p,r=e.nodes[0].p,i=t.nodes[0].p,a=e.nodes[e.nodes.length-1].p,o=[n.distanceTo(r),i.distanceTo(r),n.distanceTo(a),i.distanceTo(a)],s=Math.min(...o);if(s>=55)continue;let c=o.indexOf(s);e.nodes=[...c&1?t.nodes.slice().reverse():t.nodes,...c&2?e.nodes.reverse():e.nodes],this.list=this.list.filter(e=>e!==t);break}let t=e=>I(e.p.x-J.x,e.p.z-J.z),n=t(e.nodes[0]),r=t(e.nodes[e.nodes.length-1]);r<n&&e.nodes.reverse(),e.linked=Math.min(n,r)<r1,this.g.onTrail(e)}loose(e,t=60){for(let n of this.list)if(!n.rec&&!n.linked&&n.nodes.length>2&&this.nearest(n,e).d<t){let e=n.nodes[0].p,t=n.nodes[n.nodes.length-1].p;return I(e.x-J.x,e.z-J.z)<I(t.x-J.x,t.z-J.z)?e:t}return null}nearest(e,t,n={i:0,d:0}){let r=0,i=1e9,a=e.nodes;for(let e=0;e<a.length;e++){let n=a[e].p.distanceToSquared(t);n<i&&(i=n,r=e)}return n.i=r,n.d=Math.sqrt(i),n}tread(e){e.s=s(e.s+.035,0,1.7)}pick(){let e=0;for(let t of this.list)t.linked&&!t.rec&&e++;if(e){let t=Math.floor(Math.random()*e);for(let e of this.list)if(e.linked&&!e.rec&&!t--)return e}return null}};function a1(e,t=13,n=.16,r,i=!1,a={}){return oh(new l({vertexColors:!0,roughness:.4,metalness:0,transparent:i}),{part:!!r,uniforms:r,vPars:`attribute float aG; varying float vG; varying vec3 vO;`+(r?` varying float vH;`:``),vMain:`vG=aG; vO=position;`+(r?` vH=partRim();`:``),fPars:`varying float vG; varying vec3 vO;`+(r?` varying float vH;`:``)+(a.fPars??``),fEmis:i?``:r?`if(vH>.01){ float fr=1.-saturate(dot(nonPerturbedNormal,normalize(vViewPosition))); totalEmissiveRadiance+=vH*vec3(1.,.62,.26)*(fr*fr*fr*(.25+.75*saturate(inverseTransformDirection(nonPerturbedNormal,viewMatrix).y+.35))); }`+(a.fEmis??``):``,trans:`gTrans=.16; gTransCol=vec3(1.7,.8,.35);`,fMap:i?`diffuseColor.a*=vH;`:(e?`diffuseColor.rgb*=mix(.72,1.2,vn(vO*5.));`:``)+(a.fMap??``),fRough:e?`roughnessFactor=clamp(vG+.16*(vn(vO*${(t*1.7).toFixed(1)})-.5),.08,1.);`:`roughnessFactor=vG+.05;`,fNormal:e?`if(vG>.12 && vG<.5){ float F=${t.toFixed(1)}; vec3 q=vO*F; float e=.35, n0=vn(q); vec3 g=vec3(vn(q+vec3(e,0,0)),vn(q+vec3(0,e,0)),vn(q+vec3(0,0,e)))-n0; vec3 sx=dFdx(vO), sy=dFdy(vO); vec3 vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); float hx=dot(g,sx)*F/e, hy=dot(g,sy)*F/e; vec3 r1=cross(vy,normal), r2=cross(normal,vx); float dt=dot(vx,r1); normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*${n.toFixed(2)}); }`:``})}var o1={seed:{name:`草籽`,big:!1,need:1,slots:0,value:4,r:1.4,rx:0,rz:0,h:1},dew:{name:`蜜露`,big:!1,need:1,slots:0,value:5,r:1.4,rx:0,rz:0,h:1.2},crumb:{name:`碎屑`,big:!1,need:1,slots:0,value:2,r:1.2,rx:0,rz:0,h:1},leg:{name:`蚱蜢腿`,big:!0,need:6,slots:11,value:20,r:7,rx:5.5,rz:15,h:3.4},cookie:{name:`餅乾角`,big:!0,need:9,slots:14,value:30,r:9.5,rx:10.5,rz:9.5,h:5},berry:{name:`野莓果肉`,big:!0,need:9,slots:14,value:34,r:9,rx:9.5,rz:9.5,h:6},spider:{name:`跳蛛`,big:!0,need:12,slots:16,value:60,r:11,rx:13,rz:16,h:7},sugar:{name:`方糖`,big:!0,need:6,slots:12,value:36,r:8.5,rx:8,rz:8,h:6.4},cheese:{name:`起司`,big:!0,need:8,slots:14,value:38,r:9,rx:10,rz:9,h:6},nut:{name:`花生`,big:!0,need:7,slots:12,value:30,r:8,rx:6.5,rz:13,h:5.4},cocoon:{name:`蟻繭`,big:!1,need:1,slots:0,value:6,r:1.9,rx:0,rz:0,h:1.3},petal:{name:`花瓣`,big:!0,need:5,slots:10,value:0,r:8,rx:10.5,rz:15,h:1.6},beetle:{name:`步行蟲`,big:!0,need:11,slots:16,value:60,r:9,rx:8,rz:14,h:5}},s1=new Map,c1=new Map,l1=null,u1=e=>(l1??={ch:a1(1,5,.05),berry:oh(new l({vertexColors:!0,roughness:.16}),{trans:`gTrans=.85; gTransCol=vec3(1.9,.35,.3);`,fRough:`roughnessFactor=.12+.2*vn(vW*3.);`}),silk:oh(new l({vertexColors:!0,roughness:.6}),{trans:`gTrans=.6; gTransCol=vec3(1.3,1.1,.85);`})})[e]??Z[e],d1={adopt:async(e,t)=>{}};function f1(e,t=!1){return Promise.all(e.filter(e=>e!==`dew`&&e!==`spider`&&e!==`beetle`).map(e=>{let n=c1.get(e);return n||c1.set(e,n=Ef.food(`food:`+e).then(async n=>{let r=new j(ve(n.geo),u1(n.m));if(r.castShadow=r.receiveShadow=!0,r.customDepthMaterial=Z.depth,r.name=`food_`+e,p1.has(e)){let n=new z(r.geometry,r.material===Z.cookie?Z.cookieI:r.material,48);n.name=`bits_`+e,n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n.customDepthMaterial=lh,n.setMatrixAt(0,new C),await d1.adopt(n,t),n.count=0,n.visible=!1,m1.set(e,n)}else await d1.adopt(r,t);s1.set(e,r);for(let t of h1.get(e)??[])t.add(r.clone());h1.delete(e)})),n})).then(()=>{})}var p1=new Set([`crumb`,`seed`]),m1=new Map,h1=new Map,g1=null;function _1(e){if(e===`dew`){let e=new z(g1??=new xt(1.45,32,24).scale(1,.94,1),Z.dewTint,1);return e.setMatrixAt(0,new C),e.setColorAt(0,new q(1.5,.78,.16)),e.frustumCulled=!1,e}let t=s1.get(e);if(t)return t.clone();let n=new na;return h1.has(e)?h1.get(e).push(n):h1.set(e,[n]),f1([e],!0),n}var v1=new Map,y1=1,b1=1;function x1(e){let t=v1.get(e);if(t||v1.set(e,t={D:null,v:0,ask:0}),t.ask!==y1){let n=t,r=t.ask=y1,i=b1;Ef.flow(e,sa.bridges.map(e=>({...e})),e=>{i===b1&&r>=n.v&&(n.D=e,n.v=r)})}return t}function S1(e,t,n,r){let i=x1(n).D;if(!i){let n=I(e,t)||1;return r.x=-e/n,r.z=-t/n,n/5}let a=yn(e),o=yn(t),s=1e9,c=a,l=o,u=i[o*Ci+a]<1e8?1:3;for(let n=-u;n<=u;n++)for(let r=-u;r<=u;r++){let d=a+r,f=o+n;if(d<0||f<0||d>=Ci||f>=Ci||u>1&&Er.some(n=>{let r=e-n.x,i=t-n.z;return I(r,i)<n.r+9&&(or(d)-e)*r+(or(f)-t)*i<0}))continue;let p=i[f*Ci+d]+I(or(d)-e,or(f)-t)/5;p<s&&(s=p,c=d,l=f)}if(s>1e8)return-1;r.x=or(c)-e,r.z=or(l)-t;let d=I(r.x,r.z)||1;return r.x/=d,r.z/=d,s}function C1(e=!1,t=null){y1++,e&&(b1++,v1.clear(),t&&v1.set(6,{D:t,v:y1,ask:y1}))}var w1=K(),T1=K(),E1=K(),e0=K(0,1,0),t0=new Se,n0=new Se,r0=class{g;items=[];mul=1;extra=0;rich=1;stray=!0;id=1;r=T(777);spawnT=4;constructor(e){this.g=e}add(e,t,n,r=``,i,a){let o=o1[e],s=this.extra&&o.big?{...o,need:o.need+this.extra}:o,c=a??(p1.has(e)?new D:_1(e));!a&&p1.has(e)?m1.has(e)||f1([e],!0):a||this.g.engine.scene.add(c);let l={id:this.id++,kind:e,def:s,o:c,c:K(t,i??W(t,n)+s.h*.8,n),yaw:this.r()*6.28,vel:K(),ants:Array(s.slots).fill(null),player:-1,holder:null,lift:0,stuck:0,trail:null,eat:0,done:!1,tag:r,perched:i!==void 0,spin:0,blockN:K(),moved:0,locked:!1,det:0,best:1e9,pt:0,d0:0,dry:!1,goal:e===`petal`?k.dock:null};return this.items.push(l),this.pose(l,1),l}remove(e){e.done=!0;for(let t of e.ants)t&&t.unhaul();this.g.engine.scene.remove(e.o),e.o.isInstancedMesh&&e.o.dispose(),this.items=this.items.filter(t=>t!==e),this.g.player.grip===e&&(this.g.player.grip=null),this.g.player.carry===e&&(this.g.player.carry=null)}clear(){for(let e of[...this.items])this.remove(e);this.lay()}lay(){for(let[e,t]of m1){t.parent||this.g.engine.scene.add(t);let n=t.instanceMatrix.array,r=0,i=!1;for(let t of this.items)if(t.kind===e&&r<48){t.o.updateMatrix();let e=t.o.matrix.elements,a=r++*16;for(let t=0;t<16;t++)if(Math.abs(n[a+t]-e[t])>.001)for(i=!0;t<16;t++)n[a+t]=e[t]}r!==t.count&&(t.count=r,t.visible=r>0,i=!0),i&&r&&ip(t.instanceMatrix,r)}}atPoint(e){if(e){for(let t of this.items)if(t.c===e)return t}return null}byTag(e){for(let t of this.items)if(t.tag===e)return t;return null}crew=0;aidT=0;need(e){return e.def.need<=4?e.def.need:(this.crew||=this.g.colony.ownCount,Math.min(e.def.need,Math.max(4,Math.round(this.crew*.7))))}power(e){let t=0;for(let n of e.ants)n?.set&&(t+=n.soldier?1.8:1);return t+(e.player>=0?1.6:0)}count(e){let t=+(e.player>=0);for(let n of e.ants)n?.set&&t++;return t}slot(e,t,n){let r=e.def,i=t/r.slots*6.2832+.2,a=e.kind===`leg`?2.1:2.3;return n.set(Math.sin(i)*(r.rx*.8+a),0,Math.cos(i)*(r.rz*.8+a)),n.applyAxisAngle(e0,e.yaw).add(e.c)}freeSlot(e,t){let n=-1,r=1e9;for(let i=0;i<e.def.slots;i++)if(!e.ants[i]&&e.player!==i){let a=this.slot(e,i,w1).distanceToSquared(t);a<r&&(r=a,n=i)}return n}close(e,t,n=t){let r=null,i=t;for(let t of this.items){if(t.holder||t.done||t.eat>0||t.locked||!t.tag&&!t.def.big&&t.c.distanceTo(e.b.c)>n)continue;let a=(t.perched?I(e.b.c.x-t.c.x,e.b.c.z-t.c.z):e.b.c.distanceTo(t.c))-(t.def.big?Math.max(t.def.rx,t.def.rz)*.85:t.def.r);a<i&&(t.perched||Math.abs(w1.copy(t.c).sub(e.b.c).dot(e.b.n))<12+(t.def.big?t.def.h:0))&&!(t.def.big&&this.freeSlot(t,e.b.c)<0)&&(i=a,r=t)}return r}tryGrab(e,t=!0){let n=null,r=1e9;for(let i of this.items){if(i.holder||i.done||i.eat>0||i.locked||!t&&!i.tag&&!i.def.big)continue;let a=w1.copy(e.b.c).addScaledVector(e.b.f,2*e.b.s).distanceTo(i.c)-(i.def.big?Math.max(i.def.rx,i.def.rz)*.85:i.def.r);a<4.4&&a-(i.def.big?4:0)<r&&(r=a-(i.def.big?4:0),n=i)}if(!n)return!1;if(n.def.big){let t=this.freeSlot(n,e.b.c);if(t<0)return!1;n.player=t,e.grip=n,this.g.audio.play(`grab`),this.g.onGrip(n)}else n.holder=e.b,n.perched=!1,e.carry=n,this.g.audio.play(`grab`),this.g.onPick(n);return!0}release(e,t){e.player=-1,t.grip=null,t.b.snap(),this.g.audio.play(`grab`,.4)}drop(e){if(e.carry){let t=e.carry;t.holder=null,e.carry=null,t.perched=!1,t.c.y=W(t.c.x,t.c.z)+t.def.h*.8}else e.grip&&this.release(e.grip,e)}holdPlayer(e,t,n){let r=t.b;this.slot(e,e.player,w1),this.seat(r,w1,e,n)}seat(e,t,n,r){let i=Math.max(W(t.x,t.z),sa.on&&B(t.x,t.z)<1?1.3:-99)+o_*e.s;T1.set(t.x,i,t.z),e.c.lerp(T1,G(22,r)),nt(e.c,o_*e.s,-2,E1,2,1),e.n.lerp(E1,G(14,r)).normalize(),T1.copy(n.c).sub(e.c),T1.addScaledVector(e.n,-T1.dot(e.n)).normalize(),e.f.lerp(T1,G(14,r)).normalize(),e.f.addScaledVector(e.n,-e.f.dot(e.n)).normalize(),e.vel.copy(n.vel),e.turn=0,e.headP=L(e.headP,.2-n.lift*(n.kind===`petal`?.62:.3),G(8,r)),e.jaw=.3,e.basis(),e.gait(r)}pose(e,t){let n=e.o;if(e.holder){let r=e.holder;w1.copy(r.c).addScaledVector(r.f,(2.75+e.def.r*.5)*r.s).addScaledVector(r.n,.75*r.s),e.c.copy(w1),n.position.copy(w1),n.quaternion.slerp(t0.copy(r.q),t>.9?1:.4)}else n.position.copy(e.c),aa(e.c.x,e.c.z,E1,e.def.big?6:2),e.perched&&E1.set(0,1,0),t0.setFromUnitVectors(e0,E1),n0.setFromAxisAngle(e0,e.yaw),t0.multiply(n0),n.quaternion.slerp(t0,t)}update(e){this.crew=0;let t=this.g.player?.grip;t&&(this.aidT-=e)<0&&(this.aidT=.7,this.count(t)<this.need(t)*1.4&&this.g.colony.followers&&this.g.colony.assign(t));let n=this.g,r=this.items,i=r.length;for(let t=0;t<i;t++){let i=r[t];if(i.eat>0){i.eat-=e;let t=s(i.eat/2.6,0,1);i.o.scale.setScalar(.15+.85*t),i.c.y-=e*1.4,i.o.position.copy(i.c),Math.random()<e*9&&n.fx.crumbs(i.c,2),i.eat<=0&&(this.remove(i),n.deliver(i))}else if(i.holder){if(this.pose(i,.5),I(i.c.x,i.c.z)<11&&(i.holder!==n.player.b||!n.player.b.fly)){let e=i.holder;i.holder=null,n.player.carry===i&&(n.player.carry=null);for(let t of n.colony.ants)t.b===e&&(t.item=null);this.remove(i),n.deliver(i)}}else{if(i.def.big&&!i.locked&&this.haul(i,e),!i.perched){let t=W(i.c.x,i.c.z)+i.def.h*.8+i.lift*(i.kind===`petal`?3:1.5);i.c.y=L(i.c.y,t,G(9,e))}this.pose(i,G(7,e))}}if(this.lay(),this.spawnT-=e,this.stray&&this.spawnT<=0&&(this.spawnT=13,this.items.filter(e=>!e.def.big&&!e.tag).length<7))for(let e=0;e<12;e++){let e=this.r()*6.28,t=70+this.r()*230,n=Math.cos(e)*t,r=Math.sin(e)*t;if(!((sa.on?Ei(n,r)>0||B(n,r)<14||(U.id===`kitchen`?r<-290:I(n,r)>380):I(n-yr.x,r-yr.z)<yr.r+8)||er(n,W(n,r)+1,r)<4)){this.add(this.r()<.5?`seed`:`crumb`,n,r);break}}}nearNode={i:0,d:0};haul(e,t){let n=this.g,r=this.power(e),i=this.need(e),a=r>=i,o=e.ants.some(e=>e&&e.side===0)||e.player>=0;if(e.lift=L(e.lift,a?1:s(r/i,0,1)*.35,G(3,t)),r<=0){e.vel.multiplyScalar(1-G(8,t)),e.stuck=0,e.dry&&=sa.on&&!e.goal&&S1(e.c.x,e.c.z,e.def.r,T1)<0;return}if(e.tag===`leg`&&n.mission?.id===`m2`&&(n.step<2||!n.coach.passed(`grip`)||!n.coach.passed(`beat`))){e.vel.set(0,0,0);return}let c=(e.goal?.x??0)-e.c.x,l=(e.goal?.z??0)-e.c.z;if(e.goal)e.trail=null;else if(!e.trail||!e.trail.linked){e.trail=null;let t=34;for(let r of n.trails.list)if(r.linked&&!r.rec){let i=n.trails.nearest(r,e.c).d;i<t&&(t=i,e.trail=r)}}let u=e.trail?n.trails.nearest(e.trail,e.c,this.nearNode):null;if(e.trail&&u){let t=Math.max(0,u.i-(u.d>9?1:3)),n=e.trail.nodes[t];u.i>2&&(c=n.p.x-e.c.x,l=n.p.z-e.c.z)}let d=I(c,l)||1,f=e.det>0;if(f){e.det+=t;let n=S1(e.c.x,e.c.z,e.def.r,T1);e.d0<0&&(e.d0=u?u.i:1),n<0||u&&u.d<10&&u.i<=e.d0-7?(e.det=0,e.best=1e9,e.pt=0):(c=T1.x,l=T1.z,d=1)}sa.on&&!f&&!e.goal?(e.dry=S1(e.c.x,e.c.z,e.def.r,T1)<0,c=e.dry?0:T1.x,l=e.dry?0:T1.z,d=1):e.dry=!1,w1.set(c/d,0,l/d),f&&(d=99);let p=r-(e.player>=0?1.6:0);if(w1.multiplyScalar(+(p>0)),e.player>=0){let e=n.player.pull;f||w1.addScaledVector(T1.set(e.x,0,e.z),p>0?1.7:1)}let m=w1.length();m>1&&w1.divideScalar(m);let h=a?9.5*this.mul*(n.player.grip===e?n.rhythm.k:1)*Math.min(1.75,(r/i)**.75):r/i>.55?1.2:0;w1.multiplyScalar(h),a||(w1.x+=Math.sin(n.engine.time*9+e.id)*.5*(r/i),w1.z+=Math.cos(n.engine.time*7.3)*.5*(r/i)),e.vel.lerp(w1,G(4,t));let g=W(e.c.x,e.c.z)+3.6,_=e.def.r*(e.det>25?.05:e.det>0?.45:1),v=er(e.c.x,g,e.c.z),y=!1;if(v<_+.6&&(E1.set(er(e.c.x+.8,g,e.c.z)-v,0,er(e.c.x,g,e.c.z+.8)-v),E1.lengthSq()>1e-6)){E1.normalize();let n=e.vel.dot(E1);n<0&&(e.vel.addScaledVector(E1,-n),y=n<-1.5),e.c.addScaledVector(E1,s(_-v,0,1)*t*8),e.blockN.copy(E1)}for(let n of Er){let r=I(e.c.x-n.x,e.c.z-n.z);if(r<n.r+4){E1.set((e.c.x-n.x)/r,0,(e.c.z-n.z)/r);let i=e.vel.dot(E1);i<0&&(e.vel.addScaledVector(E1,-i),y=!0),e.c.addScaledVector(E1,t*6),e.blockN.copy(E1)}}let b=e.vel.length(),x=e.goal?40+I(e.goal.x-e.c.x,e.goal.z-e.c.z):I(e.c.x,e.c.z),S=u?u.i*4.2+x*.3:x;S<e.best-5?(e.best=S,e.pt=0):a&&!e.dry&&(e.pt+=t),e.stuck>1.2&&e.player>=0&&!y&&b>2.4&&e.det<=0&&n.player.pull.lengthSq()>.16&&e.vel.dot(n.player.pull)>1&&Math.abs(n.player.pull.x*l-n.player.pull.z*c)>d*.35&&n.coach.learn(`side`),e.stuck=a&&!e.dry&&e.det<=0&&(y||b<2.4||e.pt>2.2)&&x>32?e.stuck+t:Math.max(0,e.stuck-t*1.5),e.det<=0&&e.stuck>4.2&&o&&!e.goal&&(e.det=.01,e.d0=-1,e.stuck=0);{let n=e.c.x,r=e.c.z,i=sa.on?B(n,r):99;if(e.c.x+=e.vel.x*t,e.c.z+=e.vel.z*t,i>=1&&i<40&&B(e.c.x,e.c.z)<3){let i=B(n+1.5,r)-B(n-1.5,r),a=B(n,r+1.5)-B(n,r-1.5),o=I(i,a)||1,s=(e.vel.x*i+e.vel.z*a)/o;s<0&&(e.vel.x-=s*i/o,e.vel.z-=s*a/o),e.c.x=n+e.vel.x*t,e.c.z=r+e.vel.z*t,B(e.c.x,e.c.z)<3&&(e.c.x+=i/o*t*5,e.c.z+=a/o*t*5)}}e.moved+=b*t;let C=Math.atan2(e.vel.x,e.vel.z),w=Math.atan2(Math.sin((C-e.yaw)*2),Math.cos((C-e.yaw)*2))/2;if(b>3&&e.kind!==`berry`&&(e.yaw+=s(w,-1,1)*t*.7),e.yaw+=Math.sin(n.engine.time*2.3+e.id)*.02*t*b,b>3&&Math.random()<t*5&&n.fx.dust(T1.set(e.c.x+(Math.random()-.5)*12,W(e.c.x,e.c.z)+.5,e.c.z+(Math.random()-.5)*12),1),n.audio.haul(b/12),e.goal){if(I(e.goal.x-e.c.x,e.goal.z-e.c.z)<9){for(let t of e.ants)t?.unhaul();e.player>=0&&this.release(e,n.player),n.pot.dock(e)}}else if(I(e.c.x,e.c.z)<27&&e.eat<=0){e.eat=2.6;for(let t of e.ants)t?.unhaul();e.player>=0&&this.release(e,n.player),n.audio.play(`deliver`),n.fx.crumbs(e.c,24)}}},i0=K(),a0=K(),o0=K(),s0={x:0,z:0},c0=T(4242),l0=0,u0=class{id=l0++;b=new h_;st=`nest`;hp=40;max=40;side=0;soldier=!1;item=null;slot=-1;set=!1;trail=null;ti=0;dir=1;t=0;foe=null;leg=-1;air=K();goal=K();speed=27+c0()*7;bob=c0()*6;home=K();atk=0;stall=0;md=1e9;mt=K();bk=-1;dry=!0;wade=!1;raid=!1;stole=!1;eager=!1;far=!1;far2=0;hi=0;pal=null;hiT=c0()*4;grow=1;size=1;dim=1;constructor(e,t=!1){this.side=e,this.soldier=t;let n=this.b;if(n.s=t?1.32:.86+c0()*.16,n.headS=t?1.34:1,t&&(this.hp=this.max=130,this.speed*=.9),e===1)n.tint.setRGB(.4,1.05,2),n.s=1.02+c0()*.14,n.headS=1.12,this.hp=this.max=60;else{let e=.85+c0()*.3;n.tint.setRGB(e,e,e)}this.size=n.s}get busy(){return this.st===`haul`||this.st===`approach`||this.st===`carry`}get alive(){return this.st!==`dead`}unhaul(){this.item&&(this.slot>=0&&(this.item.ants[this.slot]=null),this.item.holder===this.b&&(this.item.holder=null)),this.item=null,this.slot=-1,this.set=!1,(this.st===`haul`||this.st===`approach`||this.st===`carry`)&&(this.st=this.side?this.rest:`wander`),this.t=0}get rest(){return this.side?this.raid?`raid`:`guard`:`follow`}},d0=class{g;ants=[];workers=0;soldiers=0;outT=0;lost=0;out=7;mul=1;call=130;tough=1;march=0;head=K(0,0,1);still=0;visit=null;visitT=3;lookT=0;constructor(e){this.g=e}manyWandering(){let e=0;for(let t of this.ants)if(t.st===`wander`&&++e>5)return!0;return!1}get ownCount(){let e=0;for(let t of this.ants)t.side===0&&t.alive&&e++;return e}get own(){return this.ants.filter(e=>e.side===0&&e.alive)}get followers(){let e=0;for(let t of this.ants)t.side===0&&(t.st===`follow`||t.st===`attack`||t.st===`latch`)&&e++;return e}reset(e,t){this.ants=[],this.workers=0,this.soldiers=0;for(let t=0;t<e;t++)this.birth(!1);for(let e=0;e<t;e++)this.birth(!0);let n=0;for(let e of this.ants)n++<this.out&&this.emerge(e,14+c0()*26)}birth(e){let t=new u0(0,e);return e&&(t.hp=t.max=130*this.tough),e?this.soldiers++:this.workers++,this.ants.push(t),t}emerge(e,t=5){let n=c0()*6.28;e.b.c.set(Math.cos(n)*t,0,Math.sin(n)*t),e.b.c.y=W(e.b.c.x,e.b.c.z)+o_,e.b.f.set(Math.cos(n),0,Math.sin(n)),e.b.n.set(0,1,0),e.b.curl=0,e.b.fly=!1,e.b.snap(),e.st=`wander`,e.t=c0()*3,e.goal.set(Math.cos(n)*30,0,Math.sin(n)*30)}rivals(e,t,n,r){for(let r=0;r<n;r++){let i=new u0(1),a=r/n*6.28;i.home.set(e,0,t),i.b.c.set(e+Math.cos(a)*20,0,t+Math.sin(a)*20),i.b.c.y=W(i.b.c.x,i.b.c.z)+2,i.b.f.set(-Math.sin(a),0,Math.cos(a)),i.b.snap(),i.st=`guard`,i.goal.copy(i.b.c),this.ants.push(i)}}raid(e,t,n){let r=this.ants.length;this.rivals(e,t,n,null);for(let e of this.ants.slice(r))e.raid=!0,e.st=`raid`,e.t=0,e.speed*=.92,e.hp=e.max=48}removeRivals(){this.ants=this.ants.filter(e=>e.side===0)}rally(e){let t=this.g.player.b.c,n=0;for(let r of this.ants)if(r.side===0&&r.alive&&r.st!==`fly`&&r.st!==`held`&&r.st!==`pit`&&r.st!==`bridge`&&(r.st!==`nest`||r.t>-5&&I(t.x,t.z)<50)){if(r.st===`nest`){if(n>40)continue;this.emerge(r)}if(r.b.c.distanceTo(t)>this.call||r.busy&&!e)continue;r.busy&&r.unhaul(),r.st=`follow`,r.foe=null,r.leg=-1,r.hi=0,r.t=0,n++}return n}charge(){let e=0,t=this.g.player.b.c,n=this.g.boss;for(let r of this.ants)if(r.side===0&&r.st===`follow`){if(n?.active&&n.st!==`hide`&&n.c.distanceTo(t)<95)r.st=`attack`,r.leg=n.pickLeg(r.b.c),r.foe=null,e++;else{let t=this.nearestFoe(r,70);t&&(r.st=`attack`,r.foe=t,e++)}}return e}nearestFoe(e,t,n=!1){let r=null,i=t;for(let t of this.ants)if(t.side!==e.side&&t.alive&&t.st!==`nest`&&t.st!==`bridge`&&(!n||t.raid)){let n=t.b.c.distanceTo(e.b.c);n<i&&(i=n,r=t)}return r}assign(e,t){for(let n of t??this.ants)n.side===0&&n.st===`follow`&&n.b.c.distanceTo(e.c)<70&&this.attach(n,e)}attach(e,t){if(t.tag===`leg`&&this.g.mission?.id===`m2`&&t.player<0&&(!this.g.coach.knows(`grip`)||!this.g.coach.knows(`beat`))&&t.ants.filter(Boolean).length>=t.def.slots-1)return!1;let n=this.g.food.freeSlot(t,e.b.c);return n<0?!1:(t.ants[n]=e,e.item=t,e.slot=n,e.set=!1,e.st=`approach`,e.t=0,!0)}damage(e,t,n){e.alive&&(e.hp-=t,e.hp<=0&&this.kill(e,n))}kill(e,t){e.alive&&(e.side===0&&this.g.losses>=8&&this.g.boss.active?(e.hp=e.max*.7,e.b.fly=!1,this.g.onSwept(e)):(e.unhaul(),e.st=`dead`,e.t=0,e.side===0&&(this.lost++,e.soldier?this.soldiers--:this.workers--,this.g.onLoss(e))))}toss(e,t){e.unhaul(),e.st=`fly`,e.air.copy(t),e.b.fly=!0,e.leg=-1}bit(e,t){let n=null;for(let r of this.g.food.items){if(r.def.big||r.tag||r.holder||r.done||r.eat>0||r.perched||r.locked)continue;let i=r.c.distanceTo(e);i<t&&!this.ants.some(e=>e.st===`pick`&&e.item===r)&&(t=i,n=r)}return n}fetch(e,t){e.eager=e.st===`follow`,e.item=t,e.slot=-1,e.st=`pick`,e.t=0,e.hi=0}relay(e){let t=null,n=70;for(let r of this.ants)if(r.side===0&&r.st===`follow`){let i=r.b.c.distanceTo(e.c);i<n&&(n=i,t=r)}return t&&this.fetch(t,e),!!t}life(e,t,n){let r=this.g.player,i=r.b,a=I(i.vel.x,i.vel.z),o=a>9&&!r.climbing&&!r.grip&&!i.fly&&t;this.still=a<2?this.still+e:0,this.march=L(this.march,+!!o,G(o?2.6:this.still>.4?1.2:.3,e)),o&&(this.head.lerp(i0.set(i.vel.x/a,0,i.vel.z/a),G(3,e)).setY(0),this.head.lengthSq()<.05&&this.head.copy(i0),this.head.normalize()),this.visitT-=e,this.visit&&(this.visit.st!==`follow`||this.still<.3||!t)&&(this.visit=null);let s=!1;for(let e of this.ants)if(e.hi>0&&e.pal===i){s=!0;break}if(i.feel=L(i.feel,s?1.5:.4,G(6,e)),t&&this.still>1.1&&this.visitT<0&&!this.visit&&!r.carry&&!r.grip&&!r.climbing){let e=40;for(let t of this.ants)if(t.side===0&&t.hi<=0&&(t.st===`follow`||t.st===`wander`&&!n)){let n=t.b.c.distanceTo(i.c);n<e&&(e=n,this.visit=t)}this.visit&&(this.visit.st===`wander`&&(this.visit.eager=!1),this.visitT=6)}if((this.lookT-=e)>0)return;this.lookT=.3;let c=this.ants.filter(e=>e.side===0&&(e.st===`follow`||e.st===`wander`||e.st===`trail`)),l=this.ants.filter(e=>e.eager&&(e.st===`pick`||e.st===`carry`)).length;if(t&&!this.g.daily){let e=l;for(let t of c)if(t.st===`follow`?e<3&&n-(e-l)>8:t.st===`wander`&&t.t>.5){let n=this.bit(t.b.c,t.st===`follow`?26:40);n&&(t.st===`follow`&&e++,this.fetch(t,n))}}for(let e of c){if(e.hi>0||e.hiT>0||e.st===`follow`&&this.march>.25)continue;let t=c.find(t=>t!==e&&t.hi<=0&&t.hiT<=0&&!(t.st===`follow`&&this.march>.25)&&t.b.c.distanceTo(e.b.c)<6.4*e.b.s&&e.b.f.dot(t.b.f)<.1);t&&(e.hi=t.hi=.7+c0()*.8,e.hiT=5+c0()*6,t.hiT=5+c0()*6,e.pal=t.b,t.pal=e.b)}}ring=[];cheer(e){let t=this.g,n=t.player.b.c,r=t.engine.cam.position,i=Math.atan2(r.x-n.x,r.z-n.z),a=(e,t)=>I(e,t)>11&&er(e,W(e,t)+1.5,t)>3&&(!sa.on||B(e,t)>3);this.ring=[],this.visit=null,this.march=0;for(let[e,t]of[[7.4,7],[13.6,10],[20,12]])for(let r=0;r<t;r++){let o=i+.86+(r+.5)/t*(6.283-1.72),s=n.x+Math.sin(o)*e,c=n.z+Math.cos(o)*e;a(s,c)&&this.ring.push({x:s,z:c,r:e})}let o=this.ants.filter(e=>e.side===0&&e.alive&&e.st!==`nest`&&e.st!==`fly`),s=this.ants.filter(e=>e.side===0&&e.st===`nest`).length-(t.result?.gift.ants??0);for(let e of this.ants)o.length<14&&e.side===0&&e.st===`nest`&&s-->0&&(this.emerge(e),o.push(e));for(let t of o){t.unhaul(),t.leg=-1,t.foe=null,t.hi=0,t.b.curl=0,t.b.fly=!1;let r=t.b.c.distanceTo(n);if(e||r>150){let e=c0()*6.28,r=26+c0()*16;t.b.c.set(n.x+Math.sin(e)*r,0,n.z+Math.cos(e)*r),t.b.c.y=W(t.b.c.x,t.b.c.z)+o_,t.b.n.set(0,1,0),t.b.snap()}}o.sort((e,t)=>e.b.c.distanceTo(n)-t.b.c.distanceTo(n));let c=o.filter(e=>I(e.b.c.x,e.b.c.z)>16).slice(-Math.min(4,Math.floor(o.length/3)));for(let e of c){let n=t.food.add(`crumb`,e.b.c.x,e.b.c.z,`treat`);n.holder=e.b,e.item=n,e.slot=-1,e.trail=null,e.eager=!1,e.st=`carry`,e.t=0}let l=[...this.ring];for(let e of o)c.includes(e)||this.seat(e,l)}seat(e,t){let n=-1,r=1e9;if(t.forEach((t,i)=>{let a=I(t.x-e.b.c.x,t.z-e.b.c.z)+t.r*2.2;a<r&&(r=a,n=i)}),e.st=`cheer`,e.t=0,e.leg=-1,n<0){e.st=`wander`;return}let i=t.splice(n,1)[0];e.goal.set(i.x,i.r,i.z),this.ring=t}join(e){let t=this.ants.find(e=>e.side===0&&e.st===`nest`);if(!t)return;this.emerge(t),t.b.c.set(e.x,W(e.x,e.z)+o_,e.z);let n=this.g.player.b.c;t.b.f.set(n.x-e.x,0,n.z-e.z).normalize(),t.b.snap(),t.st=`cheer`,t.t=0,t.goal.set(e.x,7.4,e.z),t.grow=0}greet(e,t){let n=e.b,r=e.pal.c;e.hi-=t,n.vel.multiplyScalar(1-G(12,t)),i0.set(r.x-n.c.x,0,r.z-n.c.z),P(i0,n.n);let i=Math.atan2(o0.crossVectors(n.f,i0).dot(n.n),n.f.dot(i0)),a=s(i,-t*7,t*7);n.f.applyAxisAngle(n.n,a),n.turn=a/Math.max(t,.001),n.t+=t*1.6,n.headP=L(n.headP,.12*Math.sin(n.t*5),.2),this.stand(e,t)}steer(e,t,n,r,i,a=0){let o=e.b,s=0,c=sa.on&&e.side===0&&!(e.wade&&e.st===`approach`);if(c){let a=B(o.c.x,o.c.z);e.dry=!0,a>1.5&&(e.bk=Ei(o.c.x,o.c.z)),e.st===`wander`?a<0&&(r=Math.min(r,24)*.55,c0()<i*1.5&&_h(o.c.x,o.c.z,.4)):(s=I(t-o.c.x,n-o.c.z),e.dry=hn(o.c.x,o.c.z,t,n,s0),s0.x===t&&s0.z===n&&(s=0),t=s0.x,n=s0.z)}let l=this.walk(e,t,n,r,i,a);if(c&&e.st!==`wander`){let t=B(o.c.x,o.c.z);t<1.2&&(o.c.x+=e.bk*Math.min(1.2-t,70*i))}return s||l}aisle={x:0,z:0,fx:0,fz:1,len:0,on:!1};part(e,t,n){let r=this.aisle,i=e-r.x,a=t-r.z,o=I(i,a);if(!r.on||o<4)return n.set(e,0,t);let s=Math.atan2(r.fx,r.fz),c=Math.atan2(i,a)-s;return c=Math.atan2(Math.sin(c),Math.cos(c)),c=Math.sign(c||1)*(.95+Math.abs(c)*(Math.PI-.95)/Math.PI),n.set(r.x+Math.sin(s+c)*o,0,r.z+Math.cos(s+c)*o)}walk(e,t,n,r,i,a=0){let o=e.b;r*=e.side?1:this.mul,i0.set(t-o.c.x,0,n-o.c.z);let c=i0.length();if(I(t-e.mt.x,n-e.mt.z)>6?(e.mt.set(t,0,n),e.md=c,e.stall*=.5):c<e.md-1.2?(e.md=c,e.stall=0):e.stall+=i,c<.4)return o.vel.multiplyScalar(1-G(10,i)),this.stand(e,i),c;i0.divideScalar(c),a&&c<a&&(r*=s(c/a,.12,1));let l=this.near(e);for(let e=0;e<this.nn;e++){let t=l[e],n=o.c.x-t.x,r=o.c.z-t.z,i=I(n,r)||1,a=4.4*o.s;if(i<a){let e=(a-i)/a*1.3;i0.x+=n/i*e,i0.z+=r/i*e}}let u=e.stall>1.1&&e.stall%3>1.1?null:cr(o.c,4.5,-9);if(u){let t=ra(u.prim,o.c.x+.4,o.c.y,o.c.z)-u.d,n=ra(u.prim,o.c.x,o.c.y,o.c.z+.4)-u.d,r=I(t,n)||1,i=(4.5-u.d)/4.5,a=t/r,s=n/r,c=Math.sign(a*i0.z-s*i0.x+(e.id%2?.3:-.3))||1;i0.x+=a*i*.7-s*i*c*.9,i0.z+=s*i*.7+a*i*c*.9}if(this.g.antlion&&this.g.antlion.avoid(e,i0),!e.side&&!e.item&&this.aisle.on){let e=this.aisle,t=o.c.x-e.x,n=o.c.z-e.z,r=t*e.fx+n*e.fz,i=t*e.fz-n*e.fx;if(r>5&&r<e.len&&Math.abs(i)<8){let t=(8-Math.abs(i))/8*1.5*(i<0?-1:1);i0.x+=e.fz*t,i0.z-=e.fx*t}}i0.y=0,P(i0,o.n);let d=o.f,f=Math.atan2(o0.crossVectors(d,i0).dot(o.n),d.dot(i0)),p=s(f,-i*8,i*8);o.f.applyAxisAngle(o.n,p),o.turn=p/Math.max(i,.001);let m=r*s(1.25-Math.abs(f)*.6,.25,1);return o.vel.lerp(a0.copy(o.f).multiplyScalar(m),G(9,i)),o.c.addScaledVector(o.vel,i),this.stand(e,i),c}file(e,t,n,r){let i=e.b,a=this.g.player.b,o=this.head,c=n>12?2:1,l=Math.floor(t/(2*c)),u=Math.ceil(n/(2*c)),d=t%2?1:-1,f=s(30/Math.max(u,1),4.8,7),p=Math.min(27,5+u*3.8)-l*f+(t%2?0:f*.5),m=6.4+(c>1&&t&2?6:0)+Math.sin(e.bob*7)*.9+(l===0?-2.5:0),h=a.c.x+o.x*p+o.z*d*m,g=a.c.z+o.z*p-o.x*d*m,_=this.g.robot;_.on&&_.danger(h,g,6)&&(_.exit(h,g,a0),h=a0.x,g=a0.z);let v=(h-i.c.x)*o.x+(g-i.c.z)*o.z,y=I(a.vel.x,a.vel.z);this.steer(e,h+o.x*9,g+o.z*9,s(y+v*2.4,y*.25,60),r)}call4(e,t){let n=this.g.player.b,r=n.c.x+n.f.x*6.6,i=n.c.z+n.f.z*6.6,a=I(r-e.b.c.x,i-e.b.c.z),o=e.b.c.distanceTo(n.c)<7.6;if(a<2.4||o&&n.f.dot(i0.copy(e.b.c).sub(n.c))>3)return e.hi=1.7,e.pal=n,e.hiT=9,this.visit=null,this.g.audio.play(`ui`,.18,1.5),!0;let s=I(e.b.c.x-n.c.x,e.b.c.z-n.c.z);if(n.f.x*(e.b.c.x-n.c.x)+n.f.z*(e.b.c.z-n.c.z)<2&&s<14){let r=Math.sign(n.f.z*(e.b.c.x-n.c.x)-n.f.x*(e.b.c.z-n.c.z))||1;this.steer(e,n.c.x+n.f.x*5+n.f.z*r*9,n.c.z+n.f.z*5-n.f.x*r*9,30,t)}else this.steer(e,r,i,30,t,6);return!0}cells=Array.from({length:1024},()=>[]);used=[];nb=[];cell(e,t){return(Math.imul(e,73856093)^Math.imul(t,19349663))&1023}put(e){let t=this.cell(Math.floor(e.x/8),Math.floor(e.z/8)),n=this.cells[t];n.length||this.used.push(t),n.push(e)}near(e){let t=e.b.c,n=Math.floor(t.x/8),r=Math.floor(t.z/8),i=this.nb,a=0;for(let e=-1;e<=1;e++)for(let o=-1;o<=1;o++){let s=this.cells[this.cell(n+e,r+o)];for(let e=0;e<s.length;e++)s[e]!==t&&(i[a++]=s[e])}return this.nn=a,i}nn=0;stand(e,t){let n=e.b;if(n.lite)n.c.y=W(n.c.x,n.c.z)+o_*n.s,o0.set(0,1,0);else{let t=n.c.x,r=n.c.z;nt(n.c,o_*n.s,-2,o0,2,2),n.paddle=!e.side&&n.c.y<1.9&&sa.on&&vr(n.c,t,r)>.6}n.n.lerp(o0,G(13,t)).normalize(),P(n.f,n.n),n.basis(),n.gait(t)}update(e){let t=this.g,n=t.player,r=t.engine.cam.position,i=t.engine.q.footRange;for(let e of this.used)this.cells[e].length=0;this.used.length=0;for(let e of this.ants)e.st!==`nest`&&e.st!==`dead`&&this.put(e.b.c);this.put(n.b.c);{let e=this.aisle,i=r.x-n.b.c.x,a=r.z-n.b.c.z,o=I(i,a);e.on=o>4&&o<60&&!t.boss.active,e.x=n.b.c.x,e.z=n.b.c.z,e.fx=i/(o||1),e.fz=a/(o||1),e.len=o+5}if(this.outT-=e,this.outT<=0){this.outT=.42;let e=t.trails.pick();if(e){let n=this.ants.find(e=>e.side===0&&e.st===`wander`&&I(e.b.c.x,e.b.c.z)<60)??this.ants.find(e=>e.st===`nest`&&e.side===0&&e.t>=0);n&&(n.st===`nest`&&this.emerge(n),n.st=`trail`,n.trail=e,n.dir=1,n.ti=t.trails.nearest(e,n.b.c).i,n.t=0)}}let a=0,o=this.followers,c=!t.boss.active&&!(t.robot.on&&t.robot.st!==`idle`)&&!n.dead&&n.held<=0&&!this.foes(n.b.c,110);this.life(e,c,o);for(let l of this.ants){let u=l.b;if(l.t+=e,l.atk=Math.max(0,l.atk-e),l.st===`nest`)l.t>0&&l.hp<l.max&&(l.hp+=e*6),l.hiT-=e;else{if(u.lite=u.c.distanceToSquared(r)>i*i,u.jaw=L(u.jaw,l.st===`latch`||l.st===`attack`&&l.atk>0?.05+.5*Math.abs(Math.sin(l.t*14)):l.item?.32:.18,.3),u.headP=L(u.headP,l.st===`carry`?-.15:0,.1),l.grow<1){l.grow=Math.min(1,l.grow+e*2.4);let t=1-l.grow;u.s=l.size*Math.max(.12,1-t*t*t+.25*Math.sin(l.grow*3.14))}if(l.hiT-=e,u.feel=L(u.feel,l.hi>0?1.5:.4,.15),l.hi>0&&l.pal&&c&&(l.st===`follow`||l.st===`wander`||l.st===`trail`))this.greet(l,e);else switch(l.st){case`dead`:u.curl=Math.min(1,u.curl+e*2.4),u.vel.set(0,0,0),u.lift=L(u.lift,-.75,G(4,e)),l.t>9&&(u.c.y-=e*.5);break;case`fly`:l.air.y-=170*e,u.vel.copy(l.air),u.c.addScaledVector(l.air,e),i0.set(l.air.z,0,-l.air.x).normalize(),u.f.applyAxisAngle(i0,e*8),u.n.applyAxisAngle(i0,e*8),u.basis(),u.gait(e),fa(u.c.x,u.c.y,u.c.z,-2)<1.62*u.s&&l.air.y<20&&(u.fly=!1,u.n.set(0,1,0),nt(u.c,o_*u.s,-2,u.n,5),P(u.f,u.n),u.snap(),l.st=l.rest,l.t=-.8,t.fx.dust(u.c,3));break;case`cheer`:this.steer(l,l.goal.x,l.goal.z,s(I(l.goal.x-u.c.x,l.goal.z-u.c.z)*3.2,14,58),e,6)<1.6||l.stall>.5?(l.hi=1,(!l.pal||l.goal.y<10)&&(l.pal=n.b),this.greet(l,e),u.feel=L(u.feel,1.5,.2),u.lift=.16*Math.max(0,Math.sin(l.t*7+l.bob*3))):u.lift=0;break;case`bridge`:t.bridge.drive(l,e);break;case`tend`:t.pot.herd.tend(l,e);break;case`wander`:if(l===this.visit&&this.call4(l,e))break;if(t.robot.on&&t.robot.danger(u.c.x,u.c.z,6)){let n=I(u.c.x,u.c.z),r=t.robot.exit(u.c.x,u.c.z,a0);if(n<130&&n<r+90&&(a0.set(0,0,0),n<8)){l.st=`nest`,l.t=-9;break}this.steer(l,a0.x,a0.z,l.speed*1.6,e),l.t=0,l.goal.set(u.c.x,0,u.c.z);break}if(t.raids&&c0()<e*5){let e=this.nearestFoe(l,15,!0);if(e){l.st=`attack`,l.foe=e,l.t=0;break}}if(this.steer(l,l.goal.x,l.goal.z,l.t<0?0:l.speed*.55,e)<4||l.t>7){l.t=-c0()*1.4;let e=c0()*6.28,t=14+c0()*40;c0()<.18&&this.manyWandering()?(l.goal.copy(J),l.goal.x+=.1):l.goal.set(Math.cos(e)*t,0,Math.sin(e)*t)}l.goal.lengthSq()<9&&I(u.c.x,u.c.z)<5&&(l.st=`nest`,l.t=-4-c0()*6);break;case`trail`:{let n=l.trail;if(!n||!t.trails.list.includes(n)||!n.linked){l.st=`wander`,l.t=0,l.goal.set((c0()-.5)*60,0,(c0()-.5)*60);break}let r=n.nodes,i=r[s(l.ti,0,r.length-1)],a=Math.sin(l.t*1.7+l.bob)*1.5,o=this.steer(l,i.p.x+a,i.p.z-a,l.speed*(.9+.35*i.s),e);if((o<7||l.stall>1.6&&o<26)&&(t.trails.tread(i),l.ti+=l.dir,o>=7&&(l.stall=0)),!l.dry&&l.stall>2.5){l.st=`wander`,l.t=0,l.goal.set(u.c.x+l.bk*30,0,u.c.z);break}if(l.dir>0){let e=t.food.items.find(e=>e.def.big&&!e.done&&e.eat<=0&&!e.locked&&e.c.distanceTo(u.c)<26&&t.food.power(e)<e.def.need*1.35);if(e&&this.attach(l,e))break}let c=l.soldier||l.dir>0?this.nearestFoe(l,l.soldier?45:17):null;if(c){l.st=`attack`,l.foe=c,l.t=0;break}l.dir>0&&l.ti>=r.length?(l.st=`search`,l.t=0,l.goal.copy(r[r.length-1].p)):l.dir<0&&l.ti<0&&(l.st=`nest`,l.t=-2-c0()*3);break}case`search`:{let n=l.trail,r=n?.nodes[n.nodes.length-1];if(!r){l.st=`wander`;break}let i=null,a=58;for(let e of t.food.items){if(e.done||e.holder||e.eat>0||e.perched||e.locked||(e.def.big?t.food.freeSlot(e,u.c)<0:e.tag===`keep`))continue;let n=e.c.distanceTo(r.p);n<a&&(a=n,i=e)}if(i){if(i.def.big){this.attach(l,i);break}this.steer(l,i.c.x,i.c.z,l.speed,e)<3.4&&(i.holder=u,l.item=i,l.st=`carry`,l.dir=-1,l.ti=n.nodes.length-1);break}(this.steer(l,l.goal.x,l.goal.z,l.speed*.6,e)<3||l.t%3<e)&&l.goal.set(r.p.x+(c0()-.5)*50,0,r.p.z+(c0()-.5)*50),l.t>7&&(l.st=`trail`,l.dir=-1,l.ti=n.nodes.length-1);break}case`pick`:{let r=l.item;if(!r||r.done||r.holder||l.t>7){l.item=null,l.st=l.eager?`follow`:`wander`,l.t=0,l.goal.set(u.c.x,0,u.c.z);break}this.steer(l,r.c.x,r.c.z,l.speed*1.25,e)<3.4&&(r.holder=u,l.st=`carry`,l.trail=null,l.t=0,u.c.distanceTo(n.b.c)<90&&t.audio.play(`grab`,.3));break}case`carry`:{let n=l.trail;if(!l.item){if(l.eager){l.eager=!1,l.st=`follow`,l.t=0,l.b.snap(),l.far=!0;break}l.st=`trail`,l.dir=1,l.ti=0;break}let r=0,i=0;if(n&&n.linked&&l.ti>0){let e=n.nodes[Math.min(l.ti,n.nodes.length-1)];r=e.p.x,i=e.p.z,(I(r-u.c.x,i-u.c.z)<7||l.stall>1.6)&&(t.trails.tread(e),l.ti--,l.stall=0)}this.steer(l,r,i,l.speed*(l.eager?1.15:.8),e),!l.dry&&l.stall>7&&(l.unhaul(),l.goal.set(0,0,0));break}case`approach`:{let n=l.item;if(!n||n.done){l.unhaul();break}t.food.slot(n,l.slot,a0);let r=a0.x,i=a0.z;l.wade=sa.on&&B(r,i)<2.5&&I(r-u.c.x,i-u.c.z)<44;let a=n.c,o=r-u.c.x,s=i-u.c.z,c=r,d=i;if((u.c.x-a.x)*(r-a.x)+(u.c.z-a.z)*(i-a.z)<0&&I(o,s)>8){let e=-(i-a.z),t=r-a.x,o=Math.sign(e*(u.c.x-a.x)+t*(u.c.z-a.z))||1,s=I(e,t)||1,l=Math.max(n.def.rx,n.def.rz)+7;c=a.x+e/s*o*l,d=a.z+t/s*o*l}this.steer(l,c,d,l.speed*1.15,e)<2.4&&I(o,s)<2.6&&(l.st=`haul`,l.set=!0,l.t=0,t.audio.play(`grab`,.25)),l.t>14&&l.unhaul();break}case`haul`:{let n=l.item;if(!n||n.done){l.unhaul();break}t.food.slot(n,l.slot,a0),a0.x+=Math.sin(l.t*11+l.bob)*.12,a0.z+=Math.cos(l.t*9+l.bob)*.12,t.food.seat(u,a0,n,e);break}case`follow`:{if(l===this.visit&&this.call4(l,e))break;let r=a++,i=9+Math.floor(r/7)*7,d=r*2.4%6.283,f=n.climbing&&n.alt>8?a0.set(n.b.c.x,0,n.b.c.z):a0.copy(n.b.c).addScaledVector(n.b.f,c&&!n.grip?4:-7-Math.min(16,o*.6)),p=f.x+Math.cos(d)*i,m=f.z+Math.sin(d)*i;c&&!n.grip&&!n.climbing&&(this.part(p,m,a0),p=a0.x,m=a0.z),t.robot.on&&t.robot.danger(p,m,6)&&!t.robot.danger(n.b.c.x,n.b.c.z)&&(t.robot.exit(p,m,a0),p=a0.x,m=a0.z);let h=n.grip;if(h){let e=p-h.c.x,t=m-h.c.z,n=I(e,t)||1,r=Math.max(h.def.rx,h.def.rz)+8;n<r&&(p=h.c.x+e/n*r,m=h.c.z+t/n*r)}let g=I(p-u.c.x,m-u.c.z);if(g<40&&(l.far=!1),this.march>.35&&l.t>0&&g<90){this.file(l,r,o,e);break}this.steer(l,p,m,l.t<0?0:g>30?52:s(g*2.4,0,48),e),g>(t.boss.active||l.far?520:210)&&(l.st=`wander`,l.t=0,l.goal.set(0,0,0));break}case`attack`:{let r=t.boss;if(l.leg>=0&&r?.active){r.legFoot(l.leg,a0),this.steer(l,a0.x,a0.z,l.speed*1.5,e)<3.4&&r.canLatch&&(l.st=`latch`,l.t=0,r.latch(l));break}let i=l.foe;if(!i||!i.alive||l.t>25){l.foe=this.nearestFoe(l,46),l.t=0,l.foe||(l.st=l.rest,l.leg=-1);break}let a=l.bob+t.engine.time*.6,o=I(i.b.c.x-u.c.x,i.b.c.z-u.c.z);if(this.steer(l,i.b.c.x+Math.cos(a)*3.4,i.b.c.z+Math.sin(a)*3.4,l.speed*(o>9?1.45:.8),e),o<6.6&&l.atk<=0){l.atk=.55+c0()*.3;let e=0;for(let t of this.ants)t.side===l.side&&t.foe===i&&t.b.c.distanceToSquared(i.b.c)<64&&e++;u.c.addScaledVector(u.f,.8),this.damage(i,(l.soldier?20:7)*(1+.28*(e-1))),i.alive&&!i.foe&&i.st!==`held`&&(i.foe=l,i.st!==`fly`&&(i.unhaul(),i.st=`attack`,i.t=0)),u.c.distanceTo(n.b.c)<70&&t.audio.play(`bite`,.22)}break}case`latch`:{let n=t.boss;if(!n?.active||l.leg<0){l.st=`follow`;break}n.holdAt(l,e);break}case`flee`:a0.copy(u.c).sub(l.goal).setY(0).normalize(),this.steer(l,u.c.x+a0.x*30,u.c.z+a0.z*30,l.speed*1.8,e),l.t>2.4&&(l.st=`wander`,l.goal.set(0,0,0));break;case`raid`:{let n=this.nearestFoe(l,9);if(n&&c0()<e*1.6){l.st=`attack`,l.foe=n,l.t=0;break}this.steer(l,0,0,l.speed,e)<12&&(l.st=`loot`,l.stole=!0,l.t=0,t.onStolen(1));break}case`loot`:{let n=this.steer(l,l.home.x,l.home.z,l.speed*.95,e);if(!l.item&&I(u.c.x,u.c.z)>18){let e=t.food.add(`crumb`,u.c.x,u.c.z,`loot`);e.holder=u,l.item=e}(n<10||l.t>26)&&(l.item&&t.food.remove(l.item),l.item=null,l.stole=!1,l.st=`dead`,l.t=99);break}case`guard`:{let t=this.nearestFoe(l,46),r=n.b.c.distanceTo(u.c);if(t){l.st=`attack`,l.foe=t,l.t=0;break}if(r<44&&!n.dead){this.steer(l,n.b.c.x,n.b.c.z,l.speed*1.15,e)<5.4&&l.atk<=0&&n.b.n.y>.2&&Math.abs(n.b.c.y-u.c.y)<5&&(l.atk=1.1+c0()*.5,n.hurt(11,u.c));break}if(this.steer(l,l.goal.x,l.goal.z,l.speed*.5,e)<4||l.t>6){l.t=0;let e=c0()*6.28;l.goal.set(l.home.x+Math.cos(e)*22,0,l.home.z+Math.sin(e)*22)}}}}}for(let e of this.ants)e.stole&&e.st!==`loot`&&(e.stole=!1,t.onStolen(-1));for(let e=this.ants.length-1;e>=0;e--)this.ants[e].st===`dead`&&this.ants[e].t>14&&this.ants.splice(e,1)}foes(e,t){for(let n of this.ants)if(n.side===1&&n.alive&&n.b.c.distanceTo(e)<t)return!0;return!1}foeNear(e){let t=this.g.player.b.c,n=null;for(let r of this.ants)r.side===1&&r.alive&&r.b.c.distanceTo(t)<e&&(e=r.b.c.distanceTo(t),n=r);return n}playerBite(){let e=this.g.player.b,t=null,n=8.4;for(let r of this.ants)if(r.side===1&&r.alive){let i=r.b.c.distanceTo(e.c);i<n&&(n=i,t=r)}return t?(this.damage(t,17,e.c),i0.copy(t.b.c).sub(e.c).setY(0).normalize(),t.b.c.addScaledVector(i0,1.2),this.g.fx.crumbs(t.b.c,3),!0):!1}},f0=pa.map(e=>Si[e]),p0={};{let e=0;for(let t of pa)p0[t]=e,e+=Si[t]}var m0=new C,h0=new C,g0=new C,_0=new C,v0=new _r,y0=K(),b0=K(),x0=K(),S0=K(),C0=[K(),K(),K(),K()],w0=class{sets=[];ghosts;constructor(e,t=[2,8,40,110]){this.sets=t.map((t,n)=>{let r=3-n;return new rp(e,`ant`+r,f0,e=>a1(+(r>1),24,.035,e),t,r===0)}),this.ghosts=new rp(e,`ant1`,f0,e=>a1(0,24,.035,e,!0),3,!1),this.ghosts.mesh.name=`antGhost`,this.ghosts.mesh.renderOrder=5}want(e=!1,t){return Promise.all([...this.sets,this.ghosts].map(n=>n.want(e,t)))}begin(){for(let e of this.sets)e.n=0;this.ghosts.n=0}fade(e,t){let n=this.ghosts;n.n<n.cap&&this.draw(e,n,n.n++,t)}push(e,t){for(;t<3&&this.sets[t].n>=this.sets[t].cap;)t++;let n=this.sets[t];n.n<n.cap&&this.draw(e,n,n.n++)}end(){let e=this.sets[3],t=e.n;for(let n=0;n<3;n++)for(let r=0;r<this.sets[n].n&&t<e.cap;r++)e.copy(t++,this.sets[n],r);for(let n=0;n<this.ghosts.n&&t<e.cap;n++)e.copy(t++,this.ghosts,n);e.shadowN=t;for(let e of this.sets)e.flush();this.ghosts.flush()}draw(e,t,n,r=e.hero){t.row(n,e.tint,r);let i=e.s,a=.04*Math.sin(e.phase*12.566)*Math.min(1,e.vel.length()/10);h0.makeRotationFromQuaternion(e.q),h0.scale(y0.set(i,i,i)),h0.setPosition(S0.copy(e.c).addScaledVector(e.n,(e.lift+a)*i).addScaledVector(e.f,e.reach*i)),t.part(p0.thorax,h0);let o=e.t;g0.makeRotationFromEuler(v0.set(e.gasterP+.03*Math.sin(o*2.1),.05*Math.sin(o*1.3)-e.turn*.05,0)),g0.scale(y0.setScalar(e.gasterS)),g0.setPosition(ca),t.part(p0.gaster,m0.multiplyMatrices(h0,g0)),g0.makeRotationFromEuler(v0.set(e.headP+.03*Math.sin(o*3.3),e.headY+.06*Math.sin(o*1.7),.03*Math.sin(o*2.3))),g0.scale(y0.setScalar(e.headS)),g0.setPosition(ea);let s=_0.multiplyMatrices(h0,g0);t.part(p0.head,s);for(let n=0;n<2;n++){let r=n?-1:1;g0.makeRotationFromEuler(v0.set(0,r>0?e.jaw*.9:-e.jaw*.9,r>0?0:Math.PI)),g0.setPosition(Ct.x*r,Ct.y,Ct.z),t.part(p0.mand+n,m0.multiplyMatrices(s,g0));let i=e.feel,a=r*(.72+.26*Math.sin(o*3.1+r)*i),c=-.42+.22*Math.sin(o*4.3+r*1.7)*i;x0.set(Math.sin(a)*Math.cos(c),-Math.sin(c),Math.cos(a)*Math.cos(c)),S0.set(an.x*r,an.y,an.z);let l=C0[0].copy(S0).addScaledVector(x0,1.28);t.part(p0.scape+n,m0.multiplyMatrices(s,nv(S0,l,b0.set(0,1,0))));let u=r*(.16-.32*Math.sin(o*3.7+r*2.2)*i),d=.5+.38*Math.sin(o*6.1+r*2.6)*i;C0[1].set(Math.sin(u)*Math.cos(d),-Math.sin(d),Math.cos(u)*Math.cos(d)).multiplyScalar(1.72).add(l),t.part(p0.funi+n,m0.multiplyMatrices(s,nv(l,C0[1],b0.set(0,1,0))))}for(let n=0;n<6;n++)e.leg(n,C0),t.part(p0.femur+n,nv(C0[0],C0[1],e.n,i)),t.part(p0.tibia+n,nv(C0[1],C0[2],e.n,i)),t.part(p0.tarsus+n,nv(C0[2],C0[3],e.n,i))}},T0=new C,E0=K(),ev=K(),tv=K();function nv(e,t,n,r=1){tv.copy(t).sub(e);let i=tv.length()||1e-4;return tv.divideScalar(i),E0.crossVectors(n,tv),E0.lengthSq()<1e-6&&E0.set(1,0,0),E0.normalize(),ev.crossVectors(tv,E0),T0.makeBasis(E0.multiplyScalar(r),ev.multiplyScalar(r),tv.multiplyScalar(i)).setPosition(e)}var rv=1.5,iv=[2.3,1,-.4,-1.7],av=[.5,1.15,1.95,2.6],ov=[9.4,8.6,8.6,10.2].map(e=>e*rv),sv=[[4.6,4.2,3.9],[4.2,3.9,3.7],[4.2,3.9,3.8],[4.8,4.5,4.4]].map(e=>e.map(e=>e*rv)),cv=K(),lv=K(),uv=K(),dv=new C,fv=K(),pv=class{g;c=K();n=K(0,1,0);f=K(0,0,1);q=new Se;vel=K();st=`hide`;t=0;hp=100;active=!1;h=4.4;legs=[];grabbed=null;item=null;bt;phase=0;air=K();aimAt=K();target=null;raise=0;shakeT=0;shook=0;latT=0;time=0;x=K();z=K();prey=0;pw=-1;hop=null;hops=0;air2=!1;kind=0;odd=1;nextG=6.5;via=[];constructor(e){this.g=e,this.bt=new rp(e.engine.scene,`spider`,[1,1,2,8,8,8],e=>a1(1,4,.04,e),1);for(let e=0;e<8;e++)this.legs.push({foot:K(),from:K(),to:K(),sw:-1,hp:100,pts:[K(),K(),K(),K()],k:e%4,sd:e<4?1:-1});this.show(!1)}show(e){this.bt.n=+!!e,this.bt.flush()}body(e,t,n,r,i=!1){hv.compose(this.c,this.q,vv.setScalar(e)),this.bt.set(0,0,gv.makeRotationX(t).premultiply(hv)),this.bt.set(0,1,gv.makeRotationFromEuler(_v.set(n,r,0)).setPosition(0,.15,-3).premultiply(hv));for(let e=0;e<2;e++){let t=i?.5:.25*Math.sin(this.time*6.5+e*2.4)-this.raise*.4,n=i?0:(e?1:-1)*.16;this.bt.set(0,2+e,gv.makeRotationFromEuler(_v.set(t,n,0)).setPosition((e?1:-1)*1.75,-1,2.7).premultiply(hv))}}spawn(){this.pw=-1,this.air2=!1,this.item=null,this.th=rv,this.active=!0,this.st=`hide`,this.t=0,this.hp=100,this.h=3.2,this.legs.forEach(e=>e.hp=100),this.c.set(lr.lair.x-44,0,lr.lair.z+36),this.c.y=W(this.c.x,this.c.z)+4,this.f.set(lr.berry.x-this.c.x,0,lr.berry.z-this.c.z).normalize(),this.n.set(0,1,0),this.basis(),this.legs.forEach((e,t)=>this.home(t,this.legs[t].foot)),this.show(!0),this.prey=0,this.shakeT=0}get prowling(){return this.pw<0?0:this.kind?1.5:this.t<0&&!this.hop?1:2}prowl(e=1.5){this.active&&(this.kind=0,this.odd=1,this.nextG=5,this.pw=0,this.hops=0,this.hop=null,this.t=-e,this.show(!1))}leapTo(e,t,n){this.hop={a:this.c.clone(),b:e,t:0,T:t,up:n},this.air2=!0,this.g.audio.play(`leap`,.7)}flat(e,t){return K(e,W(e,t)+4.4*rv,t)}glimpse(e){let t=this.g,n=t.player.b.c,r=K().copy(t.player.camF).setY(0).normalize(),i=K(r.z,0,-r.x),a=Math.random()<.5?1:-1,o=(e,t)=>this.flat(n.x+r.x*e+i.x*t,n.z+r.z*e+i.z*t);if(this.nextG=3.4+3.6*s((e-110)/220,0,1),this.via=[],this.odd++%2)for(let[e,t]of[[62,12],[62,-12],[72,24],[72,-24],[80,4],[86,34],[86,-34]]){let n=o(e,t*a);if(er(n.x,n.y,n.z)>10&&I(n.x,n.z)>30){this.via=[n,o(e+70,t*a+30*a)],this.c.copy(o(e+62,t*a-26*a));break}}this.kind=this.via.length?2:1,this.kind===1&&(this.via=[o(68,6*a),o(76,104*a)],this.c.copy(o(74,-96*a))),this.pw=0,this.hop=null,this.t=9,this.f.copy(this.via[0]).sub(this.c).setY(0).normalize(),this.n.set(0,1,0),this.basis(),this.legs.forEach((e,t)=>this.home(t,this.legs[t].foot)),t.audio.play(`spider`,.35)}flit(e){let t=this.g;if(this.t+=e,this.fly(e))this.kind===2&&this.via.length===1&&(t.audio.play(`thump`,.5),t.buzz(12),t.fx.dust(this.c,9));else if(!this.hop){if(this.kind===2&&this.via.length===1&&this.t<1.1)this.glare(e);else{let e=this.via.shift();if(!e){let e=this.nextG;this.spawn(),this.nextG=e;return}this.f.copy(e).sub(this.c).setY(0).normalize(),this.leapTo(e,.46,15)}}this.stand(e,this.kind===2?4.6:4)}fly(e){let t=this.hop;if(!t)return!1;t.t+=e;let n=Math.min(1,t.t/t.T);return this.c.lerpVectors(t.a,t.b,n),this.c.y+=4*t.up*n*(1-n),this.raise=L(this.raise,.7,G(8,e)),this.vel.set(0,0,0),n<1?!1:(this.hop=null,this.air2=!1,this.t=0,this.h=2.6*rv,this.legs.forEach((e,t)=>this.home(t,this.legs[t].foot)),!0)}glare(e){cv.copy(this.g.player.b.c).sub(this.c),P(cv,this.n),this.f.applyAxisAngle(this.n,s(Math.atan2(lv.crossVectors(this.f,cv).dot(this.n),this.f.dot(cv)),-e*9,e*9)),this.raise=L(this.raise,.95,G(9,e)),this.vel.set(0,0,0)}stand(e,t){this.hop||(this.h=L(this.h,t*rv,G(8,e)),this.c.y=L(this.c.y,W(this.c.x,this.c.z)+this.h,G(14,e))),P(this.f,this.n),this.basis(),this.gait(e),this.pose()}stalkBy(e){if(this.kind){this.flit(e);return}let t=this.g,n=t.player.b.c;if(this.t+=e,this.t<0)return;let r=(e,t)=>this.flat(e,t);if(!this.hop&&this.hops===0){let e=K().copy(t.player.camF).setY(0).normalize(),i=K(e.z,0,-e.x),a=null,o=1;for(let[t,s]of[[40,9],[40,-9],[46,18],[46,-18],[52,0],[62,26],[62,-26]]){let c=n.x+e.x*t+i.x*s,l=n.z+e.z*t+i.z*s;if(er(c,W(c,l)+4,l)>9&&I(c,l)>30){a=r(c,l),o=Math.sign(s)||1;break}}if(!a){this.pw=-1,this.spawn();return}this.c.copy(r(n.x-e.x*34-i.x*o*40,n.z-e.z*34-i.z*o*40)),this.f.copy(a).sub(this.c).setY(0).normalize(),this.n.set(0,1,0),this.basis(),this.show(!0),this.hops=1,this.leapTo(a,.62,30)}if(this.hop)this.fly(e)&&this.hops===1&&(t.shake(.7),t.buzz(35),t.audio.play(`thump`),t.audio.play(`spider`,.8),t.fx.dust(this.c,20),t.seen(`spider`));else if(this.hops===1&&this.t<1.5)this.glare(e);else{let e=lr.lair.x-44,t=lr.lair.z+36,n=I(e-this.c.x,t-this.c.z);if(n<26||this.hops>9){this.pw=-1,this.spawn();return}if(this.hops===1||this.t>.1){let i=Math.min(1,74/n),a=r(this.c.x+(e-this.c.x)*i,this.c.z+(t-this.c.z)*i);this.f.copy(a).sub(this.c).setY(0).normalize(),this.hops++,this.leapTo(a,.36,15)}}this.stand(e,this.hops===1?5:4)}gone(){this.pw=-1,this.air2=!1,this.active=!1,this.item=null,this.st=`hide`,this.show(!1)}riders=[];get latched(){this.riders.length=0;for(let e of this.g.colony.ants)e.st===`latch`&&this.riders.push(e);return this.riders}get lame(){let e=0;for(let t of this.legs)t.hp<=0&&e++;return e}get canLatch(){return this.st!==`leap`&&this.st!==`shake`&&this.st!==`dying`&&this.st!==`dead`}load=new Uint16Array(8);pickLeg(e){this.load.fill(0);for(let e of this.g.colony.ants)e.leg>=0&&(e.st===`latch`||e.st===`attack`)&&this.load[e.leg]++;let t=0,n=1/0;for(let r=0;r<this.legs.length;r++){let i=this.legs[r],a=i.foot.distanceTo(e)*.3+this.load[r]*9+(i.hp<=0?6:0);a<n&&(n=a,t=r)}return t}legFoot(e,t){return t.copy(this.legs[e].foot)}latch(e){e.bob=.25+Math.random()*.55,e.b.c.distanceTo(this.g.player.b.c)<90&&this.g.audio.play(`bite`,.3)}holdAt(e,t){let n=this.legs[e.leg],r=e.bob,i=r<.5?cv.lerpVectors(n.pts[3],n.pts[2],r*2):cv.lerpVectors(n.pts[2],n.pts[1],(r-.5)*2),a=lv.copy(n.pts[1]).sub(n.pts[3]).normalize();uv.copy(i).sub(this.c).setY(.4).normalize(),e.b.n.lerp(uv,.3).normalize(),e.b.f.copy(a),P(e.b.f,e.b.n),e.b.c.copy(i).addScaledVector(e.b.n,1.25*e.b.s),e.b.vel.set(0,0,0),e.b.basis(),e.b.t+=t,e.b.legs.forEach((t,n)=>{e.b.home(n,t.foot).lerp(i,.45),t.swing=-1});let o=(e.soldier?2.6:1)*(this.st===`tired`?3:1);n.hp-=o*.9*t,this.hp-=o*.055*t}basis(){this.x.crossVectors(this.n,this.f).normalize(),this.z.crossVectors(this.x,this.n),this.q.setFromRotationMatrix(dv.makeBasis(this.x,this.n,this.z))}home(e,t){let n=this.legs[e],r=av[n.k],i=ov[n.k]*(this.h<3*rv?.86:1);return t.set(Math.sin(r)*i*n.sd,0,Math.cos(r)*i).applyQuaternion(this.q).add(this.c),t.y=W(t.x,t.z)+.1,er(t.x,t.y+2,t.z)<3&&nt(t.setY(t.y+5),.1,-2,uv,3,5),t}bitten(e){if(!this.active||this.pw>=0||this.st===`dying`||this.st===`dead`)return!1;let t=null,n=7.5;for(let r of this.legs)for(let i of[r.pts[3],r.pts[2]]){let a=i.distanceTo(e);a<n&&(n=a,t=r)}let r=e.distanceTo(cv.copy(this.c).addScaledVector(this.f,-6*rv))<13;if(!t&&!r)return!1;let i=this.st===`tired`||this.st===`recover`?2:1;return t&&(t.hp-=9*i),this.hp-=(r?1.1:.6)*i,this.g.fx.crumbs(e,4),!0}struggle(){this.st===`grab`&&this.target===`player`&&(this.prey-=.145,this.g.shake(.25),this.prey<=0&&(this.g.coach.learn(`tap`),this.release()))}release(){let e=this.g.player;e.held=0,this.g.hud.struggle(-1),e.b.curl=0,cv.copy(this.f).multiplyScalar(48).setY(46),e.inv=1.6,e.fling(cv),this.set(`recover`),this.g.audio.play(`escape`)}set(e){this.st=e,this.t=0}update(e){if(this.time+=e,!this.active){this.item&&this.corpse();return}if(this.pw>=0){this.stalkBy(e);return}this.t+=e;let t=this.g,n=t.player,r=n.b.c,i=r.distanceTo(this.c),a=this.latched,o=this.lame,c=s(1-a.length*.055-o*.09,.2,1),l=0,u=null,d=4.4,f=0,p=()=>this.target===`player`?n.dead?null:r:this.target&&this.target.alive&&this.target.st!==`nest`?this.target.b.c:null,m=()=>{let e=!n.dead&&i<130?`player`:null,r=e?i*(this.prey>.5?1.7:.85):150;for(let n of t.colony.ants)if(n.side===0&&n.alive&&n.st!==`nest`&&n.st!==`latch`&&n.st!==`held`){let t=n.b.c.distanceTo(this.c)*(.9+Math.random()*.5);t<r&&I(n.b.c.x,n.b.c.z)>40&&(r=t,e=n)}this.target=e};switch(this.hp<=0&&this.st!==`dying`&&(this.set(`dying`),this.grabbed&&=(this.grabbed.st=`follow`,null),n.held>0&&this.release(),this.st=`dying`,t.audio.play(`spiderdie`),t.shake(.8)),this.st){case`hide`:d=2.6,u=r,i<74||a.length||this.hp<100?(this.set(`stalk`),t.onSpider(),t.audio.play(`spider`)):t.mode===`play`&&!n.dead&&!n.grip&&i>112&&(this.nextG-=e)<=0&&this.glimpse(i);break;case`stalk`:{(this.t<.1||this.t%2.2<e)&&m();let n=p();if(!n){let t=lr.berry.x+20,n=lr.berry.z-18;u=fv.set(t,0,n),l=I(t-this.c.x,n-this.c.z)>8?16:0,this.hp=Math.min(100,this.hp+e*.8);break}u=n;let r=n.distanceTo(this.c);if(l=r>48?30:r>34?13:r<20?-14:0,f=.15,a.length>=3&&(this.shakeT+=e,this.shakeT>3.4)){this.shakeT=0,this.set(`warn`),t.audio.play(`rattle`),t.onWarn(`shake`);break}r<52&&this.t>1.3&&a.length<6&&o<7&&(this.set(`aim`),t.audio.play(`aim`),this.target===`player`&&t.onWarn(`leap`));break}case`aim`:{let e=p();if(d=2.1,f=.55,!e){this.set(`stalk`);break}let r=this.target===`player`&&!t.coach.knows(`dodge`)?2.3:1;if(this.t<.72*r&&(u=e,this.aimAt.copy(e),this.target===`player`&&this.aimAt.addScaledVector(n.b.vel,.1)),this.t>1.02*r){let e=cv.copy(this.aimAt).sub(this.c).setY(0),n=Math.min(e.length(),62);e.setLength(n/.42),this.air.set(e.x,44.1+(W(this.aimAt.x,this.aimAt.z)-W(this.c.x,this.c.z))/.42,e.z),this.set(`leap`),t.audio.play(`leap`);for(let e of a)t.colony.toss(e,K((Math.random()-.5)*60,30,(Math.random()-.5)*60))}break}case`leap`:if(this.air.y-=210*e,this.c.addScaledVector(this.air,e),d=4,f=.8,this.air.y<0&&this.c.y<W(this.c.x,this.c.z)+4.2*rv){this.c.y=W(this.c.x,this.c.z)+3.6*rv,t.audio.play(`thump`),t.shake(s(1.6-i/60,0,1.2)),t.fx.dust(this.c,26);let e=cv.copy(this.c).addScaledVector(this.f,6);if(!n.dead&&n.inv<=0&&I(r.x-e.x,r.z-e.z)<10.5&&r.y<this.c.y+8)this.target=`player`,n.grip&&t.food.release(n.grip,n),n.held=1,this.prey=1,this.set(`grab`),t.onGrabbed(),t.audio.play(`hurt`);else{let n=null,r=12;for(let i of t.colony.ants)if(i.side===0&&i.alive&&i.st!==`nest`&&i.st!==`latch`){let a=i.b.c.distanceTo(e);a<r?(r=a,n=i):a<19&&t.colony.toss(i,i.b.c.clone().sub(this.c).setY(0).normalize().multiplyScalar(40).setY(26))}n?(n.unhaul(),n.st=`held`,this.grabbed=n,this.target=n,this.set(`grab`)):this.set(`recover`)}}break;case`grab`:{d=3.4,f=.35;let r=cv.copy(this.c).addScaledVector(this.f,5.4*rv).addScaledVector(this.n,-2.4*rv+Math.sin(this.t*17)*.3);if(this.target===`player`){n.b.c.copy(r),n.b.vel.set(0,0,0),n.b.basis();for(let e=0;e<n.b.legs.length;e++)n.b.home(e,n.b.legs[e].foot).addScaledVector(n.b.n,.6);n.hp-=e*13,this.prey=Math.min(1,this.prey+e*.05),a.length>=4&&(this.prey-=e*.35),t.hud.struggle(this.prey),n.hp<=0?(n.held=0,n.dead=!0,n.hp=0,t.playerDown(),this.set(`recover`),t.hud.struggle(-1)):this.prey<=0&&(this.release(),t.hud.struggle(-1))}else if(this.grabbed){let e=this.grabbed;e.b.c.copy(r),e.b.f.crossVectors(this.f,this.n),e.b.n.copy(this.n),e.b.basis(),e.b.curl=.4+.3*Math.sin(this.t*25);for(let t=0;t<e.b.legs.length;t++)e.b.home(t,e.b.legs[t].foot);this.t>1.5&&(--e.b.c.y,t.colony.kill(e),this.grabbed=null,this.set(`recover`))}else this.set(`recover`);break}case`recover`:d=3.3,u=p(),this.t>1.9&&(this.prey=Math.random(),this.set(`stalk`));break;case`warn`:d=2.2+Math.sin(this.t*60)*.35,f=.2,this.t>1.25&&(this.shook=0,this.set(`shake`),t.audio.play(`shake`));break;case`shake`:if(d=5.2,this.f.applyAxisAngle(this.n,Math.sin(this.t*26)*e*14),this.t>.12)for(let e of a){this.shook++;let n=e.b.c.clone().sub(this.c).setY(0).normalize().multiplyScalar(46+Math.random()*20).setY(34);t.colony.toss(e,n),t.colony.damage(e,e.soldier?24:18)}!n.dead&&i<17&&this.t>.12&&n.hurt(20,this.c),this.t>.6&&this.set(this.shook>2?`recover`:`tired`);break;case`tired`:d=2.4+Math.sin(this.t*7)*.3,this.t<e*1.5&&t.onWarn(`tired`),this.t>5&&(!n.dead&&i<90?this.target=`player`:m(),this.set(`aim`),t.audio.play(`aim`),this.target===`player`&&t.onWarn(`leap`));break;case`dying`:if(d=1.6,this.t>1.9){for(let e of a)e.st=`follow`,e.leg=-1;for(let e of t.colony.ants)e.leg>=0&&(e.leg=-1,e.st===`attack`&&(e.st=`follow`));this.active=!1,this.st=`dead`,this.item=t.food.add(`spider`,this.c.x,this.c.z,`spider`,void 0,new D),this.item.yaw=Math.atan2(this.f.x,this.f.z),t.onSpiderDead()}}if(u&&this.st!==`leap`){cv.copy(u).sub(this.c),P(cv,this.n);let t=Math.atan2(lv.crossVectors(this.f,cv).dot(this.n),this.f.dot(cv));this.f.applyAxisAngle(this.n,s(t,-e*4.2*c,e*4.2*c))}if(this.h=L(this.h,d*rv*(1-o*.05),G(9,e)),this.raise=L(this.raise,f,G(8,e)),this.vel.copy(this.f).multiplyScalar(l*c),this.st!==`leap`){this.c.addScaledVector(this.vel,e);let n=er(this.c.x,this.c.y,this.c.z);n<7&&(cv.set(er(this.c.x+1,this.c.y,this.c.z)-n,0,er(this.c.x,this.c.y,this.c.z+1)-n),cv.lengthSq()>1e-6&&this.c.addScaledVector(cv.normalize(),(7-n)*.2));for(let n of t.food.items)if(n.def.big&&n.tag!==`spider`){cv.set(this.c.x-n.c.x,0,this.c.z-n.c.z);let t=cv.length()||1,i=n.def.r+20;if(t<i){cv.divideScalar(t),this.c.addScaledVector(cv,Math.min(1,(i-t)*.12));let a=p()??r,o=Math.sign(cv.x*(a.z-n.c.z)-cv.z*(a.x-n.c.x))||1;l>=0&&this.c.addScaledVector(lv.set(-cv.z*o,0,cv.x*o),e*24*c)}}let i=W(this.c.x,this.c.z)+this.h;this.c.y=L(this.c.y,i,G(12,e)),uv.set(W(this.c.x-6,this.c.z)-W(this.c.x+6,this.c.z),12,W(this.c.x,this.c.z-6)-W(this.c.x,this.c.z+6)).normalize(),this.n.lerp(uv,G(6,e)).normalize()}P(this.f,this.n),this.basis(),this.gait(e),this.pose()}gait(e){let t=this.vel.length(),n=0;if(this.st===`leap`||this.air2){for(let e=0;e<this.legs.length;e++){let t=this.legs[e];this.home(e,cv),cv.sub(this.c).multiplyScalar(t.k===0?.95:.8).add(this.c).addScaledVector(this.f,t.k>1?-5:3).addScaledVector(this.n,t.k===0?3:-1),t.foot.lerp(cv,.35),t.sw=-1}return}for(let e=0;e<this.legs.length;e++){let t=this.legs[e];t.sw<0&&(n=Math.max(n,t.foot.distanceTo(this.home(e,cv))))}let r=t>1?t/9+.6:n>2.6?2.4:0;this.phase=(this.phase+r*e)%1;for(let t=0;t<this.legs.length;t++){let n=this.legs[t],i=(this.phase+(n.k+(n.sd>0?0:1))%2*.5)%1;if(n.sw<0&&r>0&&i<.4&&(n.sw=0,n.from.copy(n.foot),this.home(t,n.to).addScaledVector(this.vel,.3/Math.max(r,1)),n.to.y=W(n.to.x,n.to.z)+.1),n.sw>=0){n.sw+=Math.max(r,2)*e/.4;let t=Math.min(1,n.sw);n.foot.lerpVectors(n.from,n.to,t*t*(3-2*t)),n.foot.y+=Math.sin(t*3.14)*(n.hp>0?2.6*rv:.4),t>=1&&(n.sw=-1)}}}pose(){let e=this.time;this.body(rv,-this.raise*.32+(this.st===`aim`?.1:0),(this.st===`aim`?.18*Math.sin(e*21):.05*Math.sin(e*2.2))+.08,.06*Math.sin(e*1.7));for(let t=0;t<this.legs.length;t++){let n=this.legs[t],r=sv[n.k],i=n.pts[0].set(2.1*n.sd*rv,-.7*rv,iv[n.k]*rv).applyQuaternion(this.q).add(this.c),a=n.pts[3].copy(n.foot);n.k===0&&this.raise>.02&&this.st!==`leap`&&!this.air2&&a.lerp(cv.set(5.4*n.sd,3+Math.sin(e*9+t)*.4,9.5).multiplyScalar(rv).applyQuaternion(this.q).add(this.c),this.raise),n.hp<=0&&n.sw<0&&(a.y+=.2*Math.sin(e*13+t)),this.solve(n,i,a,r,this.n),this.put(t,n,n.hp<=0?.55:1)}this.bt.flush(1)}solve(e,t,n,r,i){let a=cv.copy(t).sub(n);a.addScaledVector(i,-a.dot(i)).normalize();let o=e.pts[2].copy(n).addScaledVector(a,r[2]*.52).addScaledVector(i,r[2]*.84),c=lv.copy(o).sub(t),l=c.length(),u=(r[0]+r[1])*.985;l>u&&(o.copy(t).addScaledVector(c,u/l),l=u,c.copy(o).sub(t)),c.divideScalar(l||1);let d=s((r[0]**2-r[1]**2+l*l)/(2*l),-r[0],r[0]),f=Math.sqrt(Math.max(0,r[0]**2-d*d));uv.copy(i).addScaledVector(a,-.3),uv.addScaledVector(c,-uv.dot(c)).normalize(),e.pts[1].copy(t).addScaledVector(c,d).addScaledVector(uv,f)}th=rv;put(e,t,n){for(let r=0;r<3;r++)this.bt.set(0,4+r*8+e,nv(t.pts[r],t.pts[r+1],this.n,(t.k===0?1.22:1)*this.th),n)}corpse(){let e=this.item;if(e.done){this.show(!1),this.item=null;return}let t=e.o.scale.x*rv;this.th=t,this.c.copy(e.o.position).addScaledVector(this.n,0),this.q.copy(e.o.quaternion).multiply(mv.setFromAxisAngle(cv.set(0,0,1),2.7)),this.n.set(0,1,0).applyQuaternion(this.q),this.f.set(0,0,1).applyQuaternion(this.q),this.body(t,0,.08,0,!0);for(let e=0;e<this.legs.length;e++){let n=this.legs[e],r=iv[n.k];n.pts[0].set(2.1*n.sd,-.7,r),n.pts[1].set(4.6*n.sd,-3.6,r*1.4),n.pts[2].set(2.6*n.sd,-7,r*1.1),n.pts[3].set(.6*n.sd,-4.6,r*.8);for(let e of n.pts)e.multiplyScalar(t).applyQuaternion(this.q).add(this.c);this.put(e,n,.8)}this.bt.flush(1)}clearCorpse(){this.th=rv,this.gone()}},mv=new Se,hv=new C,gv=new C,_v=new _r,vv=K(),yv=3.7,bv=K(),xv=K(),Sv=K(),Cv=new C,wv=new C,Tv=new C,Ev=new _r,ey=new Se,ty=K(),ny=T(515),ry={fPars:`uniform float uCrack; float gCr=0.; vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
  float shell(vec3 p){ vec3 i=floor(p), f=fract(p); float a=9., b=9.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z), r=g+h33(i+g+17.)-f; float d=dot(r,r); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return sqrt(b)-sqrt(a); }`,fMap:`if(uCrack>.01 && vO.z<-.5 && vO.y>-.3){ vec3 q=vO*vec3(1.5,1.2,1.25)+.22*vec3(vn(vO*4.),vn(vO*4.+9.),vn(vO*4.+21.)); float e=shell(q), on=smoothstep(0.,.1,uCrack*1.15-.92*vn(vO*1.7+3.)), w=(.035+.1*uCrack)*(.55+.9*vn(vO*6.)); gCr=on*(1.-smoothstep(w*.45,w,e)); float ed=on*(1.-smoothstep(w,w*2.6,e)); diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.75*ed),vec3(.86,.5,.22),gCr); }`,fEmis:`totalEmissiveRadiance+=vec3(.55,.26,.08)*gCr;`},iy=class{g;body=new h_;st=`roam`;t=0;hp=100;active=!1;item=null;home=K();bt;goal=K();roll=0;dir=K();run=0;target=null;snapT=0;open=.2;flips=0;pts=[K(),K(),K(),K()];wander=0;close=0;jam=0;side=0;scale=1;uCrack={value:0};coming=!1;get c(){return this.body.c}get canLatch(){return this.st===`flip`}constructor(e){this.g=e,this.body.s=yv,this.bt=new rp(e.engine.scene,`beetle`,[1,1,2,6,6,6],e=>a1(1,9,.05,Object.assign(e,{uCrack:this.uCrack}),!1,ry),1),this.show(!1)}show(e){this.bt.n=+!!e,this.bt.flush()}spawn(e,t,n=1){this.scale=n,this.body.s=yv*n,this.active=!0,this.item=null,this.st=`roam`,this.t=0,this.hp=100,this.uCrack.value=0,this.coming=!1,this.flips=0,this.close=0,this.roll=0,this.home.set(e,0,t),this.goal.copy(this.home);let r=this.body;r.c.set(e,W(e,t)+o_*r.s,t),r.n.set(0,1,0),r.f.set(-e,0,-t).normalize(),r.snap(),this.show(!0)}enter(e){let t=this.body;e?(this.set(`enter`),t.c.set(this.home.x-8,0,-352),t.c.y=W(t.c.x,t.c.z)+o_*t.s,t.f.set(.12,0,1).normalize(),t.vel.set(0,0,0),t.snap()):(this.set(`roam`),this.coming=!0,this.home.set(this.c.x,0,this.c.z+30),this.goal.copy(this.home),this.wander=2)}gone(){this.active=!1,this.item=null,this.show(!1)}set(e){this.st=e,this.t=0}get onBelly(){return this.g.colony.ants.filter(e=>e.st===`latch`)}pickLeg(e){return Math.floor(ny()*6)}legFoot(e,t){let n=e/6*6.283+this.g.engine.time*.25,r=this.st===`flip`?5.5:this.st===`wind`||this.st===`charge`?40:25;return t.set(this.c.x+Math.cos(n)*r,0,this.c.z+Math.sin(n)*r)}latch(e){e.bob=ny()*6.28,e.slot=Math.floor(ny()*3),this.g.audio.play(`bite`,.3)}holdAt(e,t){if(this.st!==`flip`){e.st=`attack`,e.t=0,(this.st===`rise`||this.st===`dying`)&&this.g.colony.toss(e,K(Math.cos(e.bob)*34,34,Math.sin(e.bob)*34));return}let n=e.b,r=this.body.s,i=e.slot-1;bv.set(+Math.cos(e.bob)*r,0,0).add(xv.set(0,0,(-1.9+Math.sin(e.bob)*1.5+i*.2)*r)),bv.applyQuaternion(ey.setFromUnitVectors(Sv.set(0,0,1),xv.copy(this.body.f).setY(0).normalize()));let a=this.c.x+bv.x,o=this.c.z+bv.z,s=.82*r*Math.sqrt(Math.max(.05,1-Math.min(1,Math.cos(e.bob)**2*.72)));xv.set(a,W(a,o)+s*1.5+.9,o),n.c.lerp(xv,G(10,t)),n.n.lerp(Sv.set(Math.cos(e.bob)*.5,1,0).normalize(),.2).normalize(),n.f.lerp(xv.copy(this.c).sub(n.c).setY(0).normalize(),.2),P(n.f,n.n),n.vel.set(0,0,0),n.basis(),n.t+=t,n.legs.forEach((e,t)=>{n.home(t,bv),e.foot.lerp(bv,.4),e.swing=-1}),this.hp-=(e.soldier?.6:.24)*t,ny()<t*.7&&this.g.fx.crumbs(n.c,1)}bitten(e){return!this.active||this.st===`dying`||e.distanceTo(this.c)>11+this.body.s*2.2?!1:(this.st===`flip`?(this.hp-=2.6,this.g.fx.crumbs(e,6)):(this.g.audio.play(`tink`),this.g.fx.crumbs(e,1),this.g.onWarn(`armor`)),!0)}struggle(){}swept(e){this.c.x+=e.x*34*.12,this.c.z+=e.z*34*.12,this.st!==`flip`&&this.st!==`dying`&&this.tip()}miss=0;tip(){this.miss=0,this.set(`flip`),this.flips++,this.hp-=5,this.g.audio.play(`flip`),this.g.shake(.8),this.g.fx.dust(this.c,22),this.g.onWarn(`flip`),this.g.seen(`flip`)}update(e){if(!this.active){this.item&&this.corpse();return}let t=this.g,n=this.body,r=t.player,i=r.b.c;this.t+=e,this.snapT-=e;let a=0,o=null,c=.25,l=()=>this.target===`player`?r.dead?null:i:this.target&&this.target.alive&&this.target.st!==`nest`?this.target.b.c:null,u=()=>{let e=null,n=150;if(!r.dead){let t=i.distanceTo(this.c)*.6;t<n&&(n=t,e=`player`)}for(let r of t.colony.ants)if(r.side===0&&r.alive&&r.st!==`nest`&&r.st!==`latch`&&I(r.b.c.x,r.b.c.z)>34){let t=r.b.c.distanceTo(this.c)*(.8+ny()*.6);t<n&&(n=t,e=r)}this.target=e};switch(this.hp<=0&&this.st!==`dying`&&(this.set(`dying`),t.audio.play(`spiderdie`),t.shake(.8)),this.uCrack.value=L(this.uCrack.value,s(1-this.hp/100,0,1),G(5,e)),this.st){case`enter`:o=ty.set(this.home.x+3,0,-262),a=this.t<1.75?34:0,c=this.t>1.8?.95+.1*Math.sin(this.t*22):.25,this.t>1.8&&this.t-e<=1.8&&(t.audio.play(`spider`),t.shake(.5),t.seen(`beetle`)),ny()<e*14&&t.fx.dust(bv.copy(this.c).addScaledVector(n.f,-8),1);break;case`roam`:{if(this.coming){let t=I(i.x-this.home.x,i.z-this.home.z),n=Math.min(26*e,Math.max(0,t-96)),r=this.home.x+(i.x-this.home.x)/(t||1)*n,a=this.home.z+(i.z-this.home.z)/(t||1)*n;I(r,a)>96&&(this.home.x=r,this.home.z=a)}if(this.wander-=e,this.wander<0){this.wander=3+ny()*3;let e=ny()*6.28;this.goal.set(this.home.x+Math.cos(e)*46,0,this.home.z+Math.sin(e)*46)}o=this.goal,this.coming&&i.distanceTo(this.c)>130&&this.goal.copy(this.home),a=this.c.distanceTo(this.goal)>12+n.s*1.6?this.coming&&i.distanceTo(this.c)>130?38:15:0,u();let r=l();r&&r.distanceTo(this.c)<86&&(this.set(`hunt`),t.onBeetle(),t.audio.play(`spider`));break}case`hunt`:{(this.t<e*2||this.t%1.8<e)&&u();let r=l();if(!r){this.set(`roam`);break}o=r;let i=I(r.x-this.c.x,r.z-this.c.z);a=i>64?30:i<26?-24:i<34?6:17,this.close=i<22?this.close+e:Math.max(0,this.close-e*2),this.close>1.4&&(this.close=-1.6,this.buck()),c=.45+.2*Math.sin(this.t*9),this.bite(e),this.t>1.7&&i<92&&i>18&&(bv.set(r.x-this.c.x,0,r.z-this.c.z).normalize(),bv.dot(n.f)>.86&&(this.set(`wind`),t.audio.play(`scrape`),this.target===`player`&&t.onWarn(`charge`)));break}case`wind`:{let r=l(),i=this.target===`player`&&!t.coach.knows(`dodge`)?2:1;r&&this.t<.75*i?(o=r,this.dir.set(r.x-this.c.x,0,r.z-this.c.z).normalize()):o=xv.copy(this.c).addScaledVector(this.dir,50),c=.75,ny()<e*22&&t.fx.dust(bv.copy(this.c).addScaledVector(n.f,-6*this.scale),2),this.t>1.1*i&&(this.set(`charge`),this.run=0,t.audio.play(`charge`));break}case`charge`:{this.run+=132*e,n.f.lerp(this.dir,.4).normalize(),n.vel.copy(this.dir).multiplyScalar(132),this.c.addScaledVector(n.vel,e),c=.8,ny()<e*30&&t.fx.dust(this.c,1);let a=this.c.x+this.dir.x*1.8*n.s,o=this.c.z+this.dir.z*1.8*n.s,l=er(a,W(a,o)+5,o);t.shake(s(.5-i.distanceTo(this.c)/150,0,.4));for(let e of t.colony.ants)if(e.side===0&&e.alive&&e.st!==`nest`&&e.st!==`fly`&&e.st!==`bridge`&&I(e.b.c.x-this.c.x,e.b.c.z-this.c.z)<1.5*n.s){let n=e.b.c.clone().sub(this.c).setY(0).normalize().multiplyScalar(48).setY(42);t.colony.toss(e,n),t.colony.damage(e,e.soldier?26:17)}if(!r.dead&&r.inv<=0&&I(i.x-this.c.x,i.z-this.c.z)<1.6*n.s&&i.y<this.c.y+6&&r.hurt(30,this.c),l<1.6&&this.run>10){this.c.addScaledVector(this.dir,-5),this.tip();break}(this.run>150||I(this.c.x,this.c.z)>380)&&(++this.miss>=3?this.tip():this.set(`rest`));break}case`flip`:this.roll=L(this.roll,Math.PI,G(9,e)),c=.5+.4*Math.sin(this.t*13),n.vel.set(0,0,0),this.t>6.2&&(this.set(`rise`),t.audio.play(`escape`));break;case`rise`:this.roll=L(this.roll,0,G(8,e)),this.t>.9&&(this.roll=0,n.snap(),this.set(`hunt`));break;case`rest`:n.vel.multiplyScalar(1-G(6,e)),this.t>1.3&&this.set(`hunt`);break;case`dying`:if(this.roll=L(this.roll,Math.PI,G(5,e)),this.t>1.7){for(let e of this.onBelly)e.st=`follow`,e.leg=-1;for(let e of t.colony.ants)e.leg>=0&&(e.leg=-1,e.st===`attack`&&(e.st=`follow`));this.active=!1,this.st=`dead`,this.item=t.food.add(`beetle`,this.c.x,this.c.z,`beetle`,void 0,new D),this.item.yaw=Math.atan2(n.f.x,n.f.z),t.onBeetleDead()}}if(this.st!==`charge`&&this.st!==`flip`&&this.st!==`dying`&&this.st!==`rise`){if(o){bv.copy(o).sub(this.c).setY(0).normalize(),this.side&&(bv.applyAxisAngle(xv.set(0,1,0),1.35*Math.sign(this.side)),this.side-=Math.sign(this.side)*Math.min(e,Math.abs(this.side))),P(bv,n.n);let t=Math.atan2(xv.crossVectors(n.f,bv).dot(n.n),n.f.dot(bv));n.f.applyAxisAngle(n.n,s(t,-e*2.7,e*2.7)),n.turn=s(t,-1,1)*1.6,Math.abs(t)>1&&(a*=.3)}else n.turn=0;n.vel.lerp(xv.copy(n.f).multiplyScalar(a),G(7,e));let t=this.c.x,r=this.c.z;this.c.addScaledVector(n.vel,e);let i=er(this.c.x,W(this.c.x,this.c.z)+4,this.c.z),c=1.35*n.s;i<c&&(bv.set(er(this.c.x+1.2,this.c.y,this.c.z)-i,0,er(this.c.x,this.c.y,this.c.z+1.2)-i),bv.lengthSq()>1e-6&&this.c.addScaledVector(bv.normalize(),(c-i)*.2)),a>10&&!this.side&&(this.jam=I(this.c.x-t,this.c.z-r)<a*e*.3?this.jam+e:Math.max(0,this.jam-e*.6),this.jam>.9&&(this.jam=0,this.side=(ny()<.5?-1:1)*(1.2+ny())));let l=I(this.c.x,this.c.z);l<58&&(this.c.x*=1+(58-l)*.004,this.c.z*=1+(58-l)*.004)}let d=o_*n.s*(this.st===`wind`?.8:1)*L(1,.52,re(0,Math.PI,this.roll))+Math.sin(Math.min(1,this.t/.35)*3.14)*(this.st===`flip`?14:0);this.c.y=L(this.c.y,W(this.c.x,this.c.z)+d,G(this.st===`flip`?20:12,e)),Sv.set(W(this.c.x-7,this.c.z)-W(this.c.x+7,this.c.z),14,W(this.c.x,this.c.z-7)-W(this.c.x,this.c.z+7)).normalize(),n.n.lerp(Sv,G(7,e)).normalize(),P(n.f,n.n),n.basis(),this.open=L(this.open,c,G(14,e)),this.roll<.4?n.gait(e):n.t+=e,this.pose()}bite(e){if(this.snapT>0)return;let t=this.body,n=this.g;bv.copy(this.c).addScaledVector(t.f,2*t.s);let r=!1,i=n.player;if(!i.dead&&I(i.b.c.x-bv.x,i.b.c.z-bv.z)<5.5)i.hurt(18,this.c),r=!0;else for(let e of n.colony.ants)if(e.side===0&&e.alive&&e.st!==`nest`&&I(e.b.c.x-bv.x,e.b.c.z-bv.z)<5){n.colony.damage(e,e.soldier?22:24),r=!0;break}r&&(this.snapT=1.1,n.audio.play(`snap`,.7))}buck(){let e=this.g,t=this.body,n=e.player;e.audio.play(`shake`,.8),e.shake(.4),e.fx.dust(this.c,12);for(let n of e.colony.ants)n.side===0&&n.alive&&n.st!==`nest`&&n.st!==`fly`&&n.st!==`bridge`&&I(n.b.c.x-this.c.x,n.b.c.z-this.c.z)<3.6*t.s&&(e.colony.toss(n,n.b.c.clone().sub(this.c).setY(0).normalize().multiplyScalar(46).setY(38)),e.colony.damage(n,6));if(!n.dead&&I(n.b.c.x-this.c.x,n.b.c.z-this.c.z)<3.4*t.s){let e=n.b.c.clone().sub(this.c).setY(0);e.lengthSq()<.5&&e.copy(t.f),n.hurt(10,this.c),n.dead||n.fling(e.normalize().multiplyScalar(62).setY(40))}}pose(){let e=this.body,t=e.s,n=e.t;ey.setFromAxisAngle(Sv.set(0,0,1),this.roll),Cv.compose(e.c,e.q,ty.setScalar(t)),wv.makeRotationFromQuaternion(ey),Cv.multiply(wv);let r=+(this.st===`wind`||this.st===`enter`&&this.t>1.8);this.bt.set(0,0,wv.makeRotationX(.03*Math.sin(n*2)-r*.1).premultiply(Cv)),this.bt.set(0,1,wv.makeRotationFromEuler(Ev.set(r*.16+.04*Math.sin(n*3.1),.06*Math.sin(n*1.7),0)).premultiply(Cv));let i=Tv.copy(wv);for(let e of[0,1])this.bt.set(0,2+e,wv.makeRotationFromEuler(Ev.set(0,e?-this.open*.8:this.open*.8,e?Math.PI:0)).setPosition((e?-1:1)*.22,-.05,1.52).premultiply(i));for(let r=0;r<6;r++){if(e.leg(r,this.pts),this.roll>.4){let e=r%3,t=r<3?1:-1,i=Math.sin(n*9+r*1.9)*(this.st===`dying`?.2:1),a=(e,n,r,i)=>i.set(e*t,n,r).applyMatrix4(Cv),o=[.45,-.2,-.75][e];a(.5,-.35,o,this.pts[0]),a(1.5,-.9+i*.1,o*1.5,this.pts[1]),a(1.9+i*.2,-2.1,o*2.1+i*.25,this.pts[2]),a(1.5+i*.4,-2.9,o*2.4+i*.5,this.pts[3])}for(let n=0;n<3;n++)this.bt.set(0,4+n*6+r,nv(this.pts[n],this.pts[n+1],e.n,t*.9))}this.bt.flush(1)}corpse(){let e=this.item;if(e.done){this.show(!1),this.item=null;return}let t=this.body;t.s=yv*this.scale*e.o.scale.x,t.c.copy(e.o.position).y+=t.s*.2,t.q.copy(e.o.quaternion),t.n.set(0,1,0).applyQuaternion(t.q),t.f.set(0,0,1).applyQuaternion(t.q),this.st=`dying`,this.roll=Math.PI,t.t=3,this.pose(),this.st=`dead`}clear(){this.gone()}},ay=[{ax:`z`,at:_a.lane[0],from:760,to:-205},{ax:`x`,at:_a.lane[1],from:-820,to:6},{ax:`z`,at:-400,from:760,to:-205},{ax:`x`,at:368,from:-820,to:40}],oy=class{g;on=!1;st=`idle`;t=20;c=K(0,0,900);lane=ay[0];order=[0,1];k=0;group=new na;brush=[];roll;beam;yaw=0;every=34;sweeps=0;caught=0;made=!1;hit=new Set;puff=0;saved=0;constructor(e){this.g=e}build(){this.made=!0;let e=this.group,t=(e,t,n=0,r=0)=>new l({color:e,roughness:t,metalness:n,emissive:r,emissiveIntensity:r?2.6:0}),n=(t,n,r=0,i=0,a=0)=>{let o=new j(t,n);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,e.add(o),o},r=e=>e.map(([e,t])=>new pn(e,t)),i=t(0xe9e6df,.24),a=t(1513498,.45),o=t(789517,.85),s=t(5593180,.5);n(new wn(r([[147,60],[146,68],[140,75],[128,78],[60,79],[.1,79]]),72),i),n(new wn(r([[.1,9.4],[138,9.4],[146,12],[148.5,18],[149,38],[149,58],[147,61]]),72),a),n(new wn(r([[149,14],[151,16],[151,54],[149,56]]),48,-1.25+Math.PI*0,2.5),t(2829616,.3)),n(new p(36,3,10,48).rotateX(Math.PI/2),t(857362,.4,0,8378623),0,79,30),n(new la(42,44,12,40),a,0,84,-38),n(new p(150.4,2.6,8,40,1.5).rotateX(Math.PI/2).rotateY(-.82-Math.PI/2+Math.PI),t(1709842,.3,0,0xffe2b0),0,40,0).castShadow=!1;let c=new la(15,15,172,20).rotateZ(Math.PI/2),u=c.attributes.position;for(let e=0;e<u.count;e++){let t=Math.atan2(u.getZ(e),u.getY(e)),n=1+.13*Math.max(0,Math.sin(t*5+u.getX(e)*.05));u.setY(e,u.getY(e)*n),u.setZ(e,u.getZ(e)*n)}c.computeVertexNormals(),this.roll=n(c,o,0,15,22);for(let e of[-1,1])n(new la(34,34,20,28).rotateZ(Math.PI/2),o,e*112,34,-6);n(new xt(12,20,14),s,0,12,112);for(let t of[-1,1]){let n=new na;n.position.set(t*96,9,92);for(let e=0;e<3;e++)for(let t=0;t<9;t++){let r=e/3*6.283+(t-4)*.035,i=new la(.5,.3,66,4).translate(0,33,0).rotateZ(-1.66),a=new j(i,s);a.rotation.y=r,a.castShadow=t===4,n.add(a)}n.add(new j(new la(9,9,6,16),a)),e.add(n),this.brush.push(n)}e.traverse(e=>e.name||=`robot`),e.visible=!1,this.g.engine.scene.add(e),this.beam=new j(new _t(1,1,1,1).rotateX(-Math.PI/2),new vt({transparent:!0,depthWrite:!1,uniforms:{uTime:cm.uTime,uA:{value:0},uL:{value:1},uNight:{value:0}},vertexShader:`varying vec2 vU; void main(){ vU=vec2(position.x*2.,.5-position.z); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; uniform float uTime,uA,uL,uNight; void main(){ float x=abs(vU.x), px=x*150., d=vU.y*uL; float rail=smoothstep(135.,137.5,px)*(1.-smoothstep(146.,149.,px)); float ch=fract((d+px*.55)/74.-uTime*1.25); float arrow=smoothstep(0.,.06,ch)*(1.-smoothstep(.2,.34,ch))*(1.-smoothstep(126.,133.,px)); float glow=exp(-d*.0016); float a=rail*.9+arrow*.34*(.4+.6*glow)+.1*(1.-smoothstep(140.,150.,px)); vec3 c=mix(vec3(1.,.45,.06),vec3(1.,.78,.36),glow)*mix(1.25,.85,uNight); gl_FragColor=vec4(c,a*uA); }`})),this.beam.renderOrder=11,this.beam.visible=!1,this.beam.frustumCulled=!1,this.beam.name=`beam`,this.g.engine.scene.add(this.beam)}make(){this.made||this.build()}start(e=26,t=34,n=[0,1]){this.made||this.build(),this.on=!0,this.st=`idle`,this.t=e,this.every=t,this.order=n,this.k=0,this.sweeps=0,this.caught=0,this.saved=0}stop(){this.on=!1,this.st=`idle`,this.made&&(this.group.visible=this.beam.visible=!1),this.g.audio.level(`vac`,0)}danger(e,t,n=0){if(!this.on||this.st===`idle`)return!1;let r=this.lane;return Math.abs((r.ax===`z`?e:t)-r.at)<150+n&&(r.ax===`z`?t>r.to-150-n:e<r.to+150+n)}haven(e,t){let n=this.lane,r=1e9;for(let i of _a.legs){let a=Math.sign((n.ax===`z`?i.x:i.z)-n.at)||1,o=i.x+(n.ax===`z`?a*24:0),s=i.z+(n.ax===`x`?a*24:0),c=I(o-e.x,s-e.z);c<r&&I(o,s)<385&&(r=c,t.set(o,3,s))}return t}exit(e,t,n){let r=this.lane,i=(r.ax===`z`?e:t)-r.at,a=164-Math.abs(i),o=Math.sign(i)||1;return n.set(r.ax===`z`?r.at+o*168:e,0,r.ax===`x`?r.at+o*168:t),a}update(e){if(!this.on)return;let t=this.g,n=this.lane,r=t.player.b.c;this.t-=e;let i=this.c.distanceTo(r),a=n.from>n.to?-1:1;if(this.st===`idle`){if(this.t<=0){this.lane=ay[this.order[this.k++%this.order.length]];let e=this.lane;this.st=`warn`,this.t=7.5,this.hit.clear(),this.c.set(e.ax===`z`?e.at:e.from,0,e.ax===`z`?e.from:e.at),this.yaw=e.ax===`z`?Math.PI:Math.PI/2,this.group.visible=this.beam.visible=!0,t.onRobot(`warn`)}}else this.st===`warn`?this.t<=0&&(this.st=`go`,t.audio.play(`clunk`)):this.st===`go`?(n.ax===`z`?this.c.z+=a*175*e:this.c.x+=a*175*e,(n.ax===`z`?this.c.z-n.to:this.c.x-n.to)*a>=0&&(this.st=`turn`,this.t=2.1,t.audio.play(`clunk`),t.shake(.5))):this.st===`turn`?(this.yaw+=Math.PI/2.1*e,this.t<=0&&(this.st=`back`,this.hit.clear())):(n.ax===`z`?this.c.z-=a*210*e:this.c.x-=a*210*e,(n.ax===`z`?this.c.z-n.from:this.c.x-n.from)*a<=0&&(this.st=`idle`,this.t=this.every,this.group.visible=this.beam.visible=!1,this.sweeps++,t.onRobot(`gone`)));let o=this.group,c=t.engine.time,l=this.st!==`idle`;o.position.set(this.c.x,Math.sin(c*31)*.12,this.c.z),o.rotation.y=this.yaw,this.roll.rotation.x+=e*34,this.brush.forEach((t,n)=>t.rotation.y+=e*(n?-13:13));let u=l?s(1.25-i/900,.1,1):0;t.audio.level(`vac`,u*.9),l&&t.shake(s(.34-i/1500,0,.3));let d=this.beam,f=Math.abs((n.ax===`z`?this.c.z:this.c.x)-n.to)+150;if(l){let r=a*f/2;d.position.set(n.ax===`z`?n.at:this.c.x+r,.55,n.ax===`z`?this.c.z+r:n.at),d.rotation.y=n.ax===`z`?a<0?0:Math.PI:a>0?-Math.PI/2:Math.PI/2,d.scale.set(300,1,f);let i=d.material;i.uniforms.uL.value=f,i.uniforms.uNight.value=+(t.engine.moodId===`knight`),i.uniforms.uA.value=L(i.uniforms.uA.value,this.st===`warn`?.62+.3*Math.sin(c*6):this.st===`go`?.75:.1,G(6,e))}else d.material.uniforms.uA.value=0;if(this.st===`idle`||this.st===`warn`)return;if(this.puff-=e,this.puff<0){this.puff=.05;let e=(Math.random()-.5)*2.4+this.yaw;t.fx.dust(K(this.c.x+Math.sin(e)*150,1,this.c.z+Math.cos(e)*150),2)}let p=(e,t,n=0)=>I(e-this.c.x,t-this.c.z)<147+n,m=(e,t)=>n.ax===`z`?K(Math.sign(e-n.at)||1,0,0):K(0,0,Math.sign(t-n.at)||1);for(let e of t.colony.ants)e.alive&&e.st!==`nest`&&e.st!==`fly`&&e.st!==`bridge`&&e.b.c.y<62&&p(e.b.c.x,e.b.c.z)&&(e.side===0?(this.caught++,t.onSwept(e)):t.colony.kill(e));let h=t.player;if(!h.dead&&r.y<62&&p(r.x,r.z)&&!this.hit.has(h)&&I(r.x,r.z)>9&&(this.hit.add(h),h.inv=0,h.hurt(58),!h.dead)){let e=m(r.x,r.z),t=172-Math.abs((n.ax===`z`?r.x:r.z)-n.at);h.fling(e.multiplyScalar(t*1.7).setY(58))}for(let n of t.food.items)!n.holder&&!n.perched&&n.eat<=0&&p(n.c.x,n.c.z,n.def.r)&&this.shove(n,m(n.c.x,n.c.z),e);let g=t.beetle;g.active&&p(g.c.x,g.c.z)&&g.swept(m(g.c.x,g.c.z))}shove(e,t,n){let r=this.lane,i=Math.abs((r.ax===`z`?e.c.x:e.c.z)-r.at),a=s((150+e.def.r+4-i)*5,0,260)*n;e.c.addScaledVector(t,a),e.yaw+=n*5,e.c.y=W(e.c.x,e.c.z)+e.def.h,e.det=0,e.stuck=0,e.trail=null,e.best=1e9}},sy=K(),cy=class{g;st=`none`;ants=[];a=K();b=K();len=0;built=0;undo=null;t=0;near=-1;idle=0;constructor(e){this.g=e}site(){let e=this.g.player.b.c;if(!sa.on||U.id===`pot`||this.st!==`none`||this.g.player.dead||this.g.player.grip||this.g.player.carry||e.y>6)return null;let t=B(e.x,e.z);if(t>18||t<-3)return null;let n=e.z,r=Ei(e.x,n),i=(sa.cx(n+2)-sa.cx(n-2))/4,a=1/I(1,i),o=-i*a,s=sa.hw(n),c=2*s+9;return{need:Math.ceil(c/3.5),wide:2*s,side:r,nx:a,nz:o,L:c,mx:sa.cx(n),mz:n}}need(e){return Math.ceil((2*sa.hw(e)+9)/3.5)}get ready(){let e=this.site();if(!e)return!1;let t=0;for(let n of this.g.colony.ants)if(n.side===0&&n.st===`follow`&&++t>=e.need)return!0;return!1}get spare(){if(this.st!==`on`||this.busy)return!1;let e=this.g.player.b.c;return Ei(e.x,e.z)<0&&!this.g.colony.ants.some(e=>e.side===0&&e.alive&&e.st!==`nest`&&e.st!==`bridge`&&Ei(e.b.c.x,e.b.c.z)>0)&&!this.g.food.items.some(e=>e.def.big&&!e.done&&Ei(e.c.x,e.c.z)>0&&this.g.food.count(e)>0)}start(){let e=this.site();if(!e)return!1;let t=this.g.colony.ants.filter(e=>e.side===0&&e.st===`follow`).sort((e,t)=>e.b.c.distanceTo(this.g.player.b.c)-t.b.c.distanceTo(this.g.player.b.c));return t.length<e.need?!1:(this.a.set(e.mx+e.side*e.nx*e.L*.5,0,e.mz+e.side*e.nz*e.L*.5),this.b.set(e.mx-e.side*e.nx*e.L*.5,0,e.mz-e.side*e.nz*e.L*.5),this.len=e.L,this.near=e.side,this.ants=t.slice(0,e.need),this.ants.forEach((e,t)=>{e.st=`bridge`,e.slot=t,e.set=!1,e.t=0,e.item=null,e.leg=-1,e.foe=null}),this.st=`build`,this.built=0,this.t=0,!0)}drive(e,t){let n=e.b,r=this.ants.length,i=(e.slot+.5)/r,a=e.slot%2?1:-1,o=(this.b.x-this.a.x)/this.len,s=(this.b.z-this.a.z)/this.len;if(sy.set(this.a.x+o*this.len*i-s*a*1.7,0,this.a.z+s*this.len*i+o*a*1.7),e.set){let r=this.g.engine.time,i=Math.sin(r*1.9+e.slot*.7)*.22,c=this.g.colony.ants.some(t=>t!==e&&t.st!==`bridge`&&Math.abs(t.b.c.x-n.c.x)<4&&Math.abs(t.b.c.z-n.c.z)<4)?-.35:0;n.c.x+=(sy.x-n.c.x)*G(8,t),n.c.z+=(sy.z-n.c.z)*G(8,t),n.c.y+=(.95+i+c-n.c.y)*G(8,t),n.vel.set(0,0,0),n.f.lerp(sy.set(o*a+s*.25,.02*i,s*a-o*.25),G(6,t)).normalize(),n.n.set(a*s*.25,1,-a*o*.25).normalize(),n.basis(),n.t+=t,n.legs.forEach((i,a)=>{n.home(a,sy);let o=a%3==1?.7:1.25;sy.sub(n.c),sy.multiplyScalar(o),sy.y=.15-n.c.y+Math.sin(r*5+a+e.slot)*.12,i.foot.lerp(sy.add(n.c),G(8,t)),i.swing=-1})}else{let a=e.slot<=this.built+1,c=sy.x,l=sy.z,u=(n.c.x-this.a.x)*o+(n.c.z-this.a.z)*s,d=I(n.c.x-this.a.x-o*u,n.c.z-this.a.z-s*u);(!a||d>4&&u<2)&&(c=this.a.x-o*5+(a?0:(e.slot%5-2)*3*s),l=this.a.z-s*5-(a?0:(e.slot%5-2)*3*o),a||(c-=o*(2+(e.slot-this.built)*.9),l-=s*(2+(e.slot-this.built)*.9)));let f=c-n.c.x,p=l-n.c.z,m=I(f,p),h=Math.min(m/Math.max(t,.001),62);m>.05&&(n.vel.set(f/m*h,0,p/m*h),n.c.addScaledVector(n.vel,t),n.f.lerp(sy.clone().set(f/m,0,p/m),G(12,t)).normalize());let g=B(n.c.x,n.c.z)<1;n.c.y+=((g?2.3:W(n.c.x,n.c.z))+o_*n.s-n.c.y)*G(14,t),n.n.set(0,1,0),n.basis(),n.gait(t),a&&I(sy.x-n.c.x,sy.z-n.c.z)<1&&this.built>=e.slot&&(e.set=!0,this.built=e.slot+1,_h(n.c.x,n.c.z,.8),this.g.audio.play(`hook`,.8,.8+.6*i),this.g.buzz(8),this.built===r&&this.finish())}}finish(){this.st=`on`,this.undo=ga(this.a.x,this.a.z,this.b.x,this.b.z),C1(),this.g.onBridge()}get busy(){let e=(e,t)=>{let n=this.b.x-this.a.x,r=this.b.z-this.a.z,i=s(((e-this.a.x)*n+(t-this.a.z)*r)/(n*n+r*r),0,1);return i>.02&&i<.98&&I(e-this.a.x-n*i,t-this.a.z-r*i)<12};return this.g.food.items.some(t=>t.def.big&&e(t.c.x,t.c.z))||this.g.colony.ants.some(t=>t.st!==`bridge`&&t.st!==`nest`&&e(t.b.c.x,t.b.c.z))||e(this.g.player.b.c.x,this.g.player.b.c.z)}release(){if(this.st===`none`)return;this.undo?.(),this.undo=null;let e=this.g.player.b.c,t=Ei(e.x,e.z);this.ants.forEach((e,n)=>{if(e.st!==`bridge`)return;let r=t===this.near?this.a:this.b,i=n%3;e.b.c.lerp(sy.set(r.x+t*(4+i*3),0,r.z+(n%5-2)*4),B(e.b.c.x,e.b.c.z)<1?.85:0),e.b.c.y=W(e.b.c.x,e.b.c.z)+o_*e.b.s,e.b.n.set(0,1,0),e.b.snap(),e.st=`follow`,e.set=!1,e.slot=-1,e.t=0}),this.ants=[],this.st=`none`,C1()}update(e){this.t+=e,this.st!==`none`&&(this.ants=this.ants.filter(e=>e.st===`bridge`),this.st===`build`&&this.t>14&&this.release(),this.idle=this.st===`on`&&this.t>20&&this.spare?this.idle+e:0,this.idle>4&&this.release())}},ly=class{g;on=!1;t=0;combo=0;k=1;len=.94;streak=0;hit=!1;idle=0;best=0;shown=0;constructor(e){this.g=e}get off(){let e=this.t/this.len;return Math.min(e,1-e)*2}press(){if(!this.on)return!1;if(this.off*this.len*.5<(this.g.coach.knows(`beat`)?.17:.24)&&!this.hit){this.hit=!0,this.idle=0,this.combo=Math.min(8,this.combo+1),this.best=Math.max(this.best,this.combo),this.g.audio.play(`hey`,.5+this.combo*.06,.92+this.combo*.035),this.g.buzz(14),this.g.hud.beat(this.combo,!0),this.streak=this.g.coach.helping?0:this.streak+1,(this.streak>1||this.g.coach.helping&&this.combo>1)&&this.g.coach.learn(`beat`);let e=this.g.player.grip;if(e||this.g.pot.stomp(this.combo),e){this.g.fx.dust(e.c,3+this.combo);for(let t of e.ants)t&&(t.b.lift=.5)}}else this.streak=0,this.combo=Math.floor(this.combo/2),this.g.hud.beat(this.combo,!1),this.g.coach.miss();return!0}update(e){let t=this.g.player,n=t.grip,r=!!n&&n.lift>.7&&!t.dead||this.g.pot.dance;if(r!==this.on&&(this.on=r,this.streak=0,this.t=0,this.combo=0,this.hit=!1,this.idle=0,this.g.hud.beatOn(r)),r){let t=this.t;if(this.t+=e,t<this.len*.5&&this.t>=this.len*.5&&(this.hit||(this.streak=0,++this.idle>1&&(this.combo=Math.max(0,this.combo-1))),this.hit=!1),this.t>=this.len&&(this.t-=this.len,this.g.audio.play(`drum`,this.combo?.34:.2)),this.g.hud.beatAt(1-this.off),n)for(let t of n.ants)t?.set&&(t.b.lift=L(t.b.lift,0,G(8,e)))}this.k=L(this.k,r?1+.085*this.combo:1,G(4,e)),this.k=s(this.k,1,1.7)}},uy=new C,dy=new C,fy=new _r,py=class{g;bt;s=Array.from({length:6},()=>({up:0,snap:0,throwT:.6,yaw:Math.random()*6}));on=!0;warnT=0;near=-1;constructor(e){this.g=e,this.bt=new rp(e.engine.scene,`antlion`,[1,2],e=>a1(1,5,.06,e),4)}inPit(e,t,n=0){for(let r=0;r<Er.length;r++)if(I(e-Er[r].x,t-Er[r].z)<Er[r].r+n)return r;return-1}avoid(e,t){if(e.st!==`trail`&&e.st!==`carry`&&e.st!==`pit`)for(let n of Er){let r=e.b.c.x-n.x,i=e.b.c.z-n.z,a=I(r,i);if(a<n.r+9){let e=s((n.r+9-a)/7,0,2.2),o=Math.sign(r*t.z-i*t.x)||1;t.x+=r/a*e-i/a*e*o*.8,t.z+=i/a*e+r/a*e*o*.8}}}update(e){let t=this.g,n=t.player,r=n.b.c;this.warnT-=e,this.near=this.inPit(r.x,r.z,11);let i=!1;for(let e of Er)if((e.x-r.x)**2+(e.z-r.z)**2<16900){i=!0;break}let a=0;for(let o=0;o<Er.length;o++){let c=Er[o],l=this.s[o],u=W(c.x,c.z);l.snap=Math.max(0,l.snap-e*2.2);let d=null,f=I(r.x-c.x,r.z-c.z);if(f<c.r&&!n.dead&&!n.b.fly&&r.y<W(r.x,r.z)+4&&n.mode===-2){d=r;let i=s((c.r-f)/c.r,0,1),a=(c.x-r.x)/(f||1),o=(c.z-r.z)/(f||1);if(n.push.x+=a*e*(74+60*i),n.push.z+=o*e*(74+60*i),Math.random()<e*24&&t.fx.sand(r,a,o),t.audio.sand(1),this.warnT<=0&&(this.warnT=6,t.onWarn(`pit`)),f<5.2){if(l.snap=1,n.hurt(36),!n.dead){let e=Math.random()*6.28;n.fling(K(Math.cos(e)*62,74,Math.sin(e)*62))}t.audio.play(`snap`)}}let p=0;for(let e of t.colony.ants)e.st===`pit`&&e.goal.x===c.x&&e.goal.z===c.z&&p++;for(let n of t.colony.ants){if(!n.alive||n.st===`nest`||n.st===`fly`||n.st===`held`)continue;let r=c.x-n.b.c.x,i=c.z-n.b.c.z;if(n.st!==`pit`&&r*r+i*i>=(c.r+2)**2)continue;let a=I(r,i);if(n.st===`pit`&&n.goal.x===c.x&&n.goal.z===c.z){d??=n.b.c;let o=8+6*Math.sin(n.t*5);n.b.c.x+=r/(a||1)*o*e,n.b.c.z+=i/(a||1)*o*e,n.b.f.set(-r/(a||1),.3,-i/(a||1)).normalize(),n.b.c.y=W(n.b.c.x,n.b.c.z)+1.5,n.b.vel.copy(n.b.f).multiplyScalar(26),n.b.basis(),n.b.gait(e),Math.random()<e*14&&t.fx.sand(n.b.c,r/a,i/a),a<4.6&&(l.snap=1,n.b.lift=-1,t.colony.kill(n),t.audio.play(`snap`,.6),this.warnT<=0&&(this.warnT=5,t.onWarn(`antpit`)))}else if(a<c.r+2&&(f>c.r-6||p>2)&&n.side===0&&(n.st===`follow`||n.st===`attack`||n.st===`wander`||n.st===`search`)){let t=(c.r+2-a)*Math.min(1,e*18)/(a||1);n.b.c.x-=r*t,n.b.c.z-=i*t}else a<c.r-2.5&&n.st!==`pit`&&!n.busy?(n.st=`pit`,p++,n.t=0,n.goal.set(c.x,0,c.z)):a<c.r-2.5&&n.st===`carry`&&(n.unhaul(),n.st=`pit`,p++,n.t=0,n.goal.set(c.x,0,c.z))}if(l.up=L(l.up,+!!d,G(d?7:1.2,e)),d&&(l.yaw=L(l.yaw,Math.atan2(d.x-c.x,d.z-c.z),G(9,e)),l.throwT-=e,l.throwT<=0)){l.throwT=.95+Math.random()*.5,l.snap=.6;let e=K(d.x-c.x,0,d.z-c.z),i=e.length();e.normalize(),t.fx.sandThrow(K(c.x,u+2,c.z),e,i),t.audio.play(`sandthrow`,.7),d===r&&(n.push.x-=e.x*17,n.push.z-=e.z*17)}if(!i||f>150)continue;let m=t.engine.time,h=u-3.4+l.up*3.2;uy.makeRotationFromEuler(fy.set(-.25-l.up*.2,l.yaw,0,`YXZ`)).setPosition(c.x,h,c.z),this.bt.set(a,0,uy);for(let e=0;e<2;e++){let t=L(.5+.1*Math.sin(m*2+o),-.1,l.snap>.5?(1-l.snap)*2:0)+l.up*.25;dy.makeRotationFromEuler(fy.set(0,e?-t:t,e?Math.PI:0,`XYZ`)).setPosition(e?-.55:.55,.1,1.7),this.bt.set(a,1+e,dy.premultiply(uy))}a++}this.bt.flush(a)}},my=new C,hy=new Se,gy=K(),_y=new _r,vy=new q(.8,.9,1),yy=()=>{let e=ue(1).clone(),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=.72+.4*Math.abs(Math.sin(e*12.9898));t.setXYZ(e,t.getX(e)*n,t.getY(e)*n*.8,t.getZ(e)*n)}return e.computeVertexNormals(),e},by=14,xy=class{g;im;ps=[];drops=[];rain;water;wp=[];raining=0;giant;scent=null;way;wayK=0;wayT=0;wayTo=K();fly;fb=Array.from({length:26},()=>({x:0,y:0,z:0,a:Math.random()*6.28,s:Math.random()*6.28,on:!1}));constructor(e){this.g=e;let t=e.engine.scene;this.im=new z(yy(),Z.grain,260),this.im.setColorAt(0,vy),this.rain=new z(new xt(1,16,12),Z.dew,46),this.water=new z(new xt(1,8,6),Z.dew,160);for(let e of[this.im,this.rain,this.water])e.frustumCulled=!1,e.count=0,t.add(e);this.im.castShadow=!0,this.im.customDepthMaterial=uh,this.giant=new Sy(e);let n=new A;n.setAttribute(`position`,new ct(new Float32Array(42),3)),n.setAttribute(`aB`,new ct(new Float32Array(by),1)),this.way=new bt(n,new vt({transparent:!0,depthWrite:!1,blending:2,uniforms:{},vertexShader:`attribute float aB; varying float vB; void main(){ vB=aB; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(2100./-m.z,5.,64.)*(.5+.5*aB); }`,fragmentShader:`varying float vB; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=pow(max(0.,1.-d),2.2)+.9*smoothstep(.34,.1,d); gl_FragColor=vec4(vec3(1.,.74,.3)*a*vB*.8,1.); }`})),this.way.frustumCulled=!1,this.way.visible=!1,t.add(this.way);let r=new A;r.setAttribute(`position`,new ct(new Float32Array(78),3)),r.setAttribute(`aB`,new ct(new Float32Array(26),1)),this.fly=new bt(r,new vt({transparent:!0,depthWrite:!1,blending:2,uniforms:{},vertexShader:`attribute float aB; varying float vB; void main(){ vB=aB; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(5200./-m.z,3.,90.)*(.6+.4*aB); }`,fragmentShader:`varying float vB; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; float c=exp(-d*d*22.), h=pow(1.-d,3.)*.3; gl_FragColor=vec4((vec3(1.5,2.2,.55)*c*3.+vec3(.55,.95,.16)*h)*vB,1.); }`})),this.fly.frustumCulled=!1,this.fly.visible=!1,this.fly.renderOrder=15,this.fly.name=`fireflies`,t.add(this.fly)}drift(e){let t=this.way,n=this.g.player.b.c;if(this.scent&&this.wayTo.copy(this.scent),this.wayK=L(this.wayK,+!!this.scent,1-Math.exp(-e*3)),t.visible=this.wayK>.02,!t.visible)return;this.wayT+=e;let r=t.geometry.attributes.position,i=t.geometry.attributes.aB,a=this.wayTo.x-n.x,o=this.wayTo.z-n.z,s=Math.max(1,I(a,o)),c=Math.min(78,s-4);for(let e=0;e<by;e++){let t=(e/by+this.wayT*.2)%1,l=6+t*c,u=Math.sin(this.wayT*1.7+e*2.4)*1.6,d=n.x+a/s*l-o/s*u,f=n.z+o/s*l+a/s*u;if(U.id===`yard`)for(let e of Er){let t=I(d-e.x,f-e.z),n=e.r+9;t<n&&(d=e.x+(d-e.x)/(t||1)*n,f=e.z+(f-e.z)/(t||1)*n)}r.setXYZ(e,d,W(d,f)+1.7+.6*Math.sin(this.wayT*2+e),f),i.setX(e,Math.sin(t*Math.PI)*this.wayK)}r.needsUpdate=i.needsUpdate=!0}add(e,t,n,r,i=150,a=1.1){this.ps.length<260&&this.ps.push({p:e.clone(),v:t,r:n,t:a,g:i,c:r})}crumbs(e,t){for(let n=0;n<t;n++)this.add(e,K((Math.random()-.5)*34,14+Math.random()*30,(Math.random()-.5)*34),.12+Math.random()*.34,new q(.7,.46,.22))}joy(e,t){let n=[[1.6,1.05,.25],[1.5,.55,.5],[1.5,1.4,1.1],[.9,1.3,.35]];for(let r=0;r<t;r++){let t=Math.random()*6.28,i=3+Math.random()*13,a=e.x+Math.cos(t)*i,o=e.z+Math.sin(t)*i;this.add(K(a,W(a,o)+.5,o),K((Math.random()-.5)*9,15+Math.random()*15,(Math.random()-.5)*9),.1+Math.random()*.2,new q(...n[r%4]),15,1.9+Math.random()*1.4)}}burst(e,t,n,r=!1){for(let i=0;i<t;i++){let t=Math.random()*6.28,i=(14+Math.random()*26)*n,a=(24+Math.random()*34)*n;r?this.wp.length<160&&this.wp.push({p:e.clone(),v:K(Math.cos(t)*i,a,Math.sin(t)*i),r:(.2+Math.random()*.5)*Math.min(1.3,.5+n*.5),t:.95,g:170,c:vy}):this.add(e,K(Math.cos(t)*i,a,Math.sin(t)*i),.12+Math.random()*.3,new q(.7,.46,.22))}}spark(e,t){for(let n=0;n<t;n++)this.add(e,K((Math.random()-.5)*40,(Math.random()-.3)*34,(Math.random()-.5)*40),.16+Math.random()*.3,new q(1.8,1.25,.35),22,.8+Math.random()*.7)}dust(e,t){for(let n=0;n<t;n++)this.add(K(e.x,W(e.x,e.z)+.4,e.z),K((Math.random()-.5)*60,8+Math.random()*26,(Math.random()-.5)*60),.08+Math.random()*.24,fn.sand(e.x,e.z)>.4?new q(.8,.7,.52):new q(.42,.29,.18))}sand(e,t,n){this.add(K(e.x+(Math.random()-.5)*7,W(e.x,e.z)+.6,e.z+(Math.random()-.5)*7),K(t*22+(Math.random()-.5)*9,3,n*22+(Math.random()-.5)*9),.1+Math.random()**2*.3,new q(.75,.64,.46),60,.8)}sandThrow(e,t,n){for(let r=0;r<26;r++){let r=.45+Math.random()*.15;this.add(e,K(t.x*n/r+(Math.random()-.5)*20,75*r+16+Math.random()*16,t.z*n/r+(Math.random()-.5)*20),.12+Math.random()**2*.42,new q(.78,.67,.48))}}step(e,t,n,r){let i=0;for(let a=0;a<e.length;a++){let o=e[a];o.t-=r,o.v.y-=o.g*r,o.p.addScaledVector(o.v,r);let c=W(o.p.x,o.p.z)+o.r*.5;o.p.y<c&&(o.p.y=c,o.v.multiplyScalar(.2),o.v.y=Math.abs(o.v.y)*.3,n||(o.t=Math.min(o.t,.08))),o.t<=0||(my.compose(o.p,hy.setFromEuler(_y.set(o.t*9,o.r*60,0)),gy.setScalar(Math.max(o.r*s(o.t*5,0,1),.001))),t.setMatrixAt(i,my),n&&t.setColorAt(i,o.c),e[i++]=o)}e.length=i,t.count=i,t.visible=i>0,ip(t.instanceMatrix,i),n&&t.instanceColor&&ip(t.instanceColor,i)}update(e){if(this.drift(e),(this.ps.length||this.im.visible)&&this.step(this.ps,this.im,!0,e),(this.wp.length||this.water.visible)&&this.step(this.wp,this.water,!1,e),this.fly.visible=!!this.g.engine.mood.fly,this.fly.visible){let t=this.g.player.b.c,n=this.fly.geometry.attributes.position,r=this.fly.geometry.attributes.aB;for(let i=0;i<26;i++){let a=this.fb[i];if(!a.on||I(a.x-t.x,a.z-t.z)>190){let e=Math.random()*6.28,n=a.on?175:30+Math.random()*140;a.x=t.x+Math.cos(e)*n,a.z=t.z+Math.sin(e)*n,a.y=14+Math.random()*50,a.on=!0}a.a+=(Math.random()-.5)*e*5,a.x+=Math.cos(a.a)*13*e,a.z+=Math.sin(a.a)*13*e,a.y+=Math.sin(a.s+a.a*2)*5*e,a.y=s(a.y,8,74),a.s+=e*1.15,n.setXYZ(i,a.x,W(a.x,a.z)+a.y,a.z),r.setX(i,Math.max(0,Math.sin(a.s))**2.4)}n.needsUpdate=r.needsUpdate=!0}let t=this.g.player.b.c;if(this.raining>0&&this.drops.length<40&&Math.random()<this.raining*e*34){let e=Math.random()*6.28,n=12+Math.sqrt(Math.random())*150,r=t.x+Math.cos(e)*n,i=t.z+Math.sin(e)*n;this.drops.push({p:K(r,W(r,i)+210,i),v:420,r:1.3+Math.random()*1.5})}if(!this.drops.length&&!this.rain.visible){this.giant.update(e);return}let n=0;for(let r of this.drops){r.p.y-=r.v*e;let i=W(r.p.x,r.p.z);if(r.p.y<i+.5||r.p.y<i+40&&er(r.p.x,r.p.y,r.p.z)<0){let e=1-s(r.p.distanceTo(t)/130,0,1);e>0&&this.g.audio.play(`drop`,.15+e*.7);for(let e=0;e<11;e++)if(this.wp.length<160){let e=Math.random()*6.28,t=20+Math.random()*38;this.wp.push({p:K(r.p.x,Math.max(r.p.y,i+.5),r.p.z),v:K(Math.cos(e)*t,32+Math.random()*42,Math.sin(e)*t),r:.25+Math.random()*.6,t:.9,g:170,c:vy})}r.p.distanceTo(t)<6&&!this.g.player.b.fly&&this.g.player.push.add(t.clone().sub(r.p).setY(0).normalize().multiplyScalar(40)),r.v=-1}else my.makeScale(r.r*.86,r.r*1.35,r.r*.86).setPosition(r.p),this.rain.setMatrixAt(n++,my)}this.rain.count=n,this.rain.visible=n>0,ip(this.rain.instanceMatrix,n);{let e=this.drops,t=0;for(let n=0;n<e.length;n++)e[n].v>0&&(e[t++]=e[n]);e.length=t}this.giant.update(e)}},Sy=class{g;group=new na;t=26;step=-1;st=0;from=K();to=K();dir=K(1,0,0);hit=!1;made=!1;constructor(e){this.g=e,this.group.visible=!1,e.engine.scene.add(this.group)}async make(){if(this.made)return;this.made=!0,await ng.slot();let e=oh(new l({vertexColors:!0,roughness:.85,fog:!1}),{fMap:`diffuseColor.rgb*=mix(.75,1.15,vn(vW*.6))*mix(.9,1.06,vn(vW*3.));`}),t=h([[150,22,4,16],[140,24,30,24],[110,29,46,29],[60,38,50,38],[10,50,42,50],[-40,58,38,58],[-90,60,41,60],[-125,48,36,46],[-138,34,6,20]],32,6,(e,t)=>(t<13?[.82,.78,.7]:t<17?[.2,.17,.15]:[.27+.03*xe(e*.1,t*.1),.33,.42]).map((e,t)=>e*.8+[.05,.055,.035][t]),.8),n=h([[-30,0,47,52],[60,4,52,56],[260,10,64,66],[620,20,84,84]],26,5,()=>[.13,.17,.26],.9,(e,t)=>1+.06*Math.sin(t*3+e*14));n.rotateX(-Math.PI/2).translate(0,105,-70);let r=t.attributes.position;for(let e=0;e<r.count;e++)r.setY(e,Math.max(0,r.getY(e)));t.computeVertexNormals();let i=new j(t,e),a=new j(n,e);this.group.add(i,a),await this.g.engine.adopt(this.group,!0)}walk(){this.t=0}rest(){this.step=-1,this.t=16+Math.random()*14,this.group.visible=!1}update(e){if(!this.group.children.length)return;if(this.g.engine.mood.fly===void 0&&this.step<0&&this.g.engine.moodId[0]!==void 0&&`kb`.includes(this.g.engine.moodId[0])&&U.id!==`yard`){this.group.visible=!1;return}if(this.step<0){if(this.t-=e,this.t<=0){Math.random()*6.28;let e=this.g.player.b.c,t=this.g.engine.cam.getWorldDirection(K()).setY(0).normalize(),n=K(e.x,0,e.z).addScaledVector(t,330);I(n.x,n.z)<500&&n.setLength(Math.max(520,n.length())),this.dir.set(-n.z,0,n.x).normalize(),this.to.copy(n).addScaledVector(this.dir,-380),this.step=0,this.st=0,this.place()}return}this.st+=e;let t=this.group,n=this.to.y;if(t.rotation.y=Math.atan2(this.dir.x,this.dir.z),this.st<.75){let e=this.st/.75,r=e*e;t.position.lerpVectors(this.from,this.to,1-(1-e)*(1-e)),t.position.y=L(330,n,r),t.rotation.x=0,this.hit=!1}else if(this.st<1.55){if(t.position.copy(this.to),!this.hit){this.hit=!0;let e=this.to.distanceTo(this.g.player.b.c),t=s(1.25-e/700,.15,1);this.g.shake(1.7*t),this.g.audio.play(`giant`,t),this.g.onGiant()}}else if(this.st<2.1){let e=(this.st-1.55)/.55;t.position.y=n+e*e*330,t.position.x=this.to.x+this.dir.x*e*130,t.position.z=this.to.z+this.dir.z*e*130}else this.step++,this.st=0,this.to.addScaledVector(this.dir,300),this.step>3?(this.step=-1,this.t=70+Math.random()*50,t.visible=!1):this.place()}place(){this.to.y=W(this.to.x,this.to.z)*.6-3,this.from.copy(this.to).addScaledVector(this.dir,-280),this.group.visible=!0,this.hit=!1}},Cy=[[.34,.42],[.5,-.4],[.66,.36],[.42,-.05],[.58,.62],[.28,-.4],[.72,-.3],[.5,.2],[.62,-.68],[.36,.8],[.44,-.75],[.78,.12],[.24,.1],[.55,-.12]],wy=new C,Ty=new Se,Ey=K(),e2=K(),t2=K(),n2=K(),r2=new q,i2=new C,a2=[.66,1],o2=class{g;list=[];wilt=[0,0,0];honey=0;best=0;combo=0;cur=null;fill=0;carrying=!1;ready=!1;thirst=1;goal=-1;im;drop;ring;r=T(91);job=null;held=!1;chainT=0;chain=[];pickT=0;coolT=0;slowRelease=!1;constructor(e){this.g=e}want(e=!1){return this.job??=(async()=>{let t=this.g.engine.scene,n=await Ef.food(`food:aphid`);this.im=new z(ve(n.geo),Z.aphid,14),this.im.setColorAt(0,r2.setRGB(1,1,1)),this.im.castShadow=this.im.receiveShadow=!0,this.im.name=`aphids`,this.drop=new z(new xt(1,20,14),Z.dewTint,14),this.drop.setColorAt(0,r2.setRGB(1.6,.85,.16)),this.drop.name=`honey`,this.ring=new j(new _t(1,1),new vt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uF:{value:0},uA:{value:0}},vertexShader:`varying vec2 vU; void main(){ vU=position.xy*2.; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float k=length(modelMatrix[0].xyz); c.xy+=position.xy*k; gl_Position=projectionMatrix*c; }`,fragmentShader:`varying vec2 vU; uniform float uF, uA; float band(float r,float a,float b){ return smoothstep(a-.03,a+.01,r)*smoothstep(b+.03,b-.01,r); } void main(){ float r=length(vU), lo=.9*${a2[0].toFixed(2)}, hi=.9; float good=step(${a2[0].toFixed(2)},uF)*step(uF,1.); float z=band(r,lo,hi), e=band(r,.9*uF-.035,.9*uF+.02); vec3 c=mix(vec3(1.,.78,.3),vec3(1.,.95,.6),good); float a=z*(.34+.4*good)+e; if(uF>1.) c=vec3(1.,.3,.15); gl_FragColor=vec4(mix(c,vec3(1.),e*.7),min(1.,a)*uA); if(gl_FragColor.a<.01) discard; }`})),this.ring.renderOrder=30,this.ring.name=`gauge`,this.ring.visible=!1;for(let n of[this.im,this.drop])n.frustumCulled=!1,n.count=1,n.visible=!1,t.add(n),await d1.adopt(n,e),n.count=0;this.ring.frustumCulled=!1,t.add(this.ring),await d1.adopt(this.ring,e),this.ring.visible=!1,this.ready=!0})()}get needsRelease(){return this.held&&!this.cur}releaseStroke(){this.held&&this.stroke(0,!1)}cancelStroke(){this.cur=null,this.held=!1,this.fill=0}clear(){this.slowRelease=!1,this.wilt.fill(0),this.held=!1,this.coolT=this.chainT=this.pickT=0,this.list=[],this.cur=null,this.fill=0,this.carrying=!1,this.honey=this.best=this.combo=0,this.chain=[],this.thirst=1,this.goal=-1,this.g.player.load=!1}put(e,t,n){for(let r=0;r<t&&this.list.length<14;r++){let t={p:K(),n:K(0,1,0),f:K(),pad:e,slot:n??this.slot(e),ant:null,hero:!1,milk:.55+this.r()*.6,pop:0,hop:1,from:K(),to:K(),t:this.r()*9,size:.92+this.r()*.3,gone:0,fear:0};this.spot(e,t.slot,t.p,t.n);let r=this.r()*6.28;t.f.set(Math.cos(r),0,Math.sin(r)),P(t.f,t.n),this.list.push(t)}}positions(){return this.list.filter(e=>!e.gone).map(({pad:e,source:t,slot:n,milk:r})=>({pad:e<0?t??0:e,slot:n,milk:r}))}restore(e){for(let t of e)t.pad>=0&&(this.put(t.pad,1,t.slot),this.list[this.list.length-1].milk=t.milk);for(let t of e)t.pad<0&&(this.put(0,1),this.list[this.list.length-1].milk=t.milk)}slot(e){for(let t=0;t<Cy.length;t++)if(!this.list.some(n=>(n.pad<0?n.source:n.pad)===e&&n.slot===t&&!n.gone))return t;return Math.floor(this.r()*Cy.length)}spot(e,t,n,r){let i=N[e].leaf,[a,o]=Cy[t%Cy.length],s=a*(i.pts.length-1),c=Math.floor(s),l=s-c;n.copy(i.pts[c]).lerp(i.pts[Math.min(c+1,i.pts.length-1)],l);let u=o*ta(a)*i.hw*.74;return n.addScaledVector(i.side[c],u),n.y+=Math.abs(u)*Math.sin(i.tilt)+2,nt(n,.05,-2,r,6),n}get alive(){let e=0;for(let t of this.list)t.gone||e++;return e}on(e){let t=0;for(let n of this.list)n.pad===e&&!n.gone&&n.hop>=1&&!n.hero&&!n.ant&&t++;return t}under(e,t=0){for(let n=0;n<N.length;n++)if(I(e.x-N[n].c.x,e.z-N[n].c.z)<N[n].r+t)return n;return-1}near(e,t,n){let r=null;for(let i of this.list){if(i.gone||i.ant||i.hero||i.hop<1||!n(i))continue;let a=i.p.distanceTo(e);a<t&&(t=a,r=i)}return r}ripe(e=10){let t=this.g.player;return t.carry||t.grip||this.carrying||this.goal>=0?null:this.near(t.b.c,e,e=>e.milk>=1&&e.pad>=0&&e.fear<=0&&(this.g.run.kind!==`free`&&this.g.daily?.day.goal!==`honey`||!this.stale(e)))}move(e=11){let t=this.g.player;return t.carry||t.grip||this.carrying?null:this.near(t.b.c,e,e=>this.stale(e))}stale(e){return e.pad<0||(this.goal>=0?e.pad!==this.goal:this.wilt[e.pad]>.62)}fits(e){return this.goal>=0?e===this.goal:this.wilt[e]<.6}dropPad(){let e=this.under(this.g.player.b.c,4);return e>=0&&this.fits(e)?e:-1}at(e){return N[e].c}press(){let e=this.g,t=e.player;if(this.carrying){let t=this.dropPad();return t>=0?(this.release(t),e.coach.learn(`move`)):e.coach.knows(`stick`)?e.dashTo(N[this.fresh()].c,6):e.coach.miss(),!0}if(this.ripe())return!e.input.hold&&!e.input.helpHold&&e.coach.miss(),!0;let n=this.move();return n?(n.hero=!0,n.pad>=0&&(n.source=n.pad),n.pad=-1,n.hop=1,n.pop=1,this.carrying=t.load=!0,e.audio.play(`grab`),e.buzz(14),e.seen(`aphid`),this.call(),!0):!1}call(){let e=this.g.colony.ants.filter(e=>e.side===0&&e.st===`follow`&&!e.item&&!this.list.some(t=>t.ant===e));for(let t of this.list){if(!e.length)break;if(t.gone||t.ant||t.hero||t.hop<1||!this.stale(t))continue;let n=0;e.forEach((r,i)=>{r.b.c.distanceToSquared(t.p)<e[n].b.c.distanceToSquared(t.p)&&(n=i)});let r=e.splice(n,1)[0];r.b.c.distanceTo(t.p)>90||(t.ant=r,r.st=`tend`,r.t=0)}}tend(e,t){let n;for(let t of this.list)if(t.ant===e){n=t;break}!n||n.gone||e.t>9?(n&&(n.ant=null),e.st=`follow`,e.t=0):this.g.colony.steer(e,n.p.x,n.p.z,e.speed*1.4,t)<4.2&&(n.pad>=0&&(n.source=n.pad),n.pad=-1,n.pop=1,e.st=`follow`,e.t=0,this.g.audio.play(`grab`,.25))}release(e){let t=this.list.find(e=>e.hero);t&&(t.hero=!1,this.hopTo(t,e)),this.carrying=this.g.player.load=!1,this.g.audio.play(`deliver`,.7),this.g.buzz(14)}hopTo(e,t){e.slot=this.slot(t),e.pad=t,e.from.copy(e.p),this.spot(t,e.slot,e.to,t2),e.hop=0,e.ant=null,e.milk=Math.max(e.milk,.5)}drop_(){let e=this.list.find(e=>e.hero);e&&(e.hero=!1,e.p.y=W(e.p.x,e.p.z)),this.carrying=this.g.player.load=!1}stroke(e,t){let n=this.g,r=n.player;if(this.coolT>0&&(this.coolT-=e),!this.cur){if(t&&!this.held&&this.coolT<=0&&!r.dead&&!r.b.fly){let e=this.ripe();e&&(this.cur=e,this.fill=0,e.pop=.6,this.held=!0,n.audio.play(`ui`,.4,1.3))}t||(this.held=!1);return}let i=this.cur;if(t||(this.held=!1),r.dead||i.gone||i.fear>0||i.p.distanceTo(r.b.c)>16)this.end(0);else if(t){let t=this.fill;this.fill+=e*(this.slowRelease&&t>=a2[0]&&t<=1?.25:.62+.22*this.fill),t<a2[0]&&this.fill>=a2[0]&&(n.audio.play(`star`,.35,1.2),n.buzz(8)),this.fill>1.16&&this.end(-1)}else this.fill<.12?(n.coach.miss(),this.end(0),this.coolT=0):this.end(this.fill>=a2[0]&&this.fill<=1?1:this.fill>1?-1:.4)}end(e){let t=this.g,n=this.cur;if(this.cur=null,this.coolT=.12,n.pop=1,e<0)this.slowRelease=!0,t.coach.miss(),this.combo=0,n.milk=.35,n.fear=1.2,t.audio.play(`splash`,.7),t.fx.burst(n.p,9,.6,!0),t.hud.toast(s2(),`×`,`warn`,1.1);else if(e===0)n.milk=Math.max(n.milk,.9);else{let r=e===1;if(!r&&!t.coach.passed(`milk`)){t.coach.miss(),this.combo=0,n.milk=1;return}n.milk=0,this.combo=r?this.combo+1:0,this.best=Math.max(this.best,this.combo),this.give(n,r?2:1),t.audio.play(r?`star`:`drop`,r?.75:.6,r?1+Math.min(8,this.combo)*.06:0),t.buzz(r?22:10),r?(t.fx.joy(n.p,8),t.hud.beat(this.combo,!0),t.coach.learn(`milk`)):t.coach.miss(),r&&this.combo>=2&&(this.chain=this.list.filter(e=>e!==n&&!e.gone&&!e.ant&&e.pad===n.pad&&e.milk>=1&&e.p.distanceTo(n.p)<34).slice(0,Math.min(3,this.combo-1)),this.chainT=.28)}}give(e,t){this.honey+=t;let n=this.g;t2.copy(e.p).addScaledVector(e.f,-2.4).addScaledVector(e.n,1.4);let r=n.food.add(`dew`,t2.x,t2.z,`honey`,t2.y);r.def={...o1.dew,value:t>1?7:4},r.o.scale.setScalar(t>1?1:.72),n.colony.relay(r)||(r.tag=``),n.onHoney(t)}eat(e){e.gone=.01,e.ant&&=null,this.cur===e&&(this.cur=null)}scare(e,t){for(let n of this.list)!n.gone&&n.p.distanceTo(e)<t&&(n.fear=1)}fresh(){let e=this.carrying?this.dropPad():-1;if(e>=0)return e;if(this.goal>=0)return this.goal;let t=0,n=this.g.player.b.c,r=1e9;for(let e=0;e<N.length;e++){let i=(this.fits(e)?0:1e4)+this.wilt[e]*900+I(N[e].c.x-n.x,N[e].c.z-n.z)*.4+(this.on(e)?60:0);i<r&&(r=i,t=e)}return t}update(e,t){if(!this.ready||!N.length)return;let n=this.g,r=n.player.b;if(this.stroke(e,t),this.chain.length&&(this.chainT-=e)<=0){this.chainT=.16;let e=this.chain.shift();e.milk=0,e.pop=1,this.give(e,1),n.audio.play(`drop`,.5,1.2)}this.carrying&&this.goal<0&&this.wilt.every(e=>e>=.6)&&(this.wilt[this.wilt.indexOf(Math.min(...this.wilt))]=.45),this.carrying&&n.player.dead&&this.drop_(),this.carrying&&(this.pickT-=e)<0&&(this.pickT=.8,this.under(r.c,-6)<0||!this.fits(Math.max(0,this.under(r.c,-6))))&&this.call();for(let t=0;t<N.length;t++){let n=this.on(t);this.wilt[t]=s(this.wilt[t]+(n?n*e*this.thirst/1700:-e/170),0,1);let r=cm.uPad.value[t];r.set(N[t].c.x,N[t].c.z,N[t].r+8,L(r.w,this.wilt[t],G(1.5,e)))}let i=0,a=0,o=n.engine.time;for(let e=this.list.length-1;e>=0;e--)this.list[e].gone>1&&this.list.splice(e,1);for(let t of this.list){t.t+=e,t.pop=Math.max(0,t.pop-e*2.6),t.fear=Math.max(0,t.fear-e);let s=t.size*1.5;t.gone&&(t.gone+=e*3,s*=Math.max(0,1-t.gone));let c=t.hero?r:t.ant&&t.pad<0?t.ant.b:null;if(t.ant&&!c&&t.ant.st!==`tend`&&(t.ant=null),c){if(t.ant&&(!t.ant.alive||t.ant.st!==`follow`))t.ant=null,t.p.y=W(t.p.x,t.p.z),t.n.set(0,1,0);else if(t.p.copy(c.c).addScaledVector(c.f,3.5*c.s).addScaledVector(c.n,-.2*c.s),t.n.copy(c.n),t.f.crossVectors(c.n,c.f).normalize(),t.ant){let e=this.under(c.c,-7);e>=0&&this.fits(e)&&(this.hopTo(t,e),n.audio.play(`deliver`,.3))}}else if(t.hop<1)t.hop=Math.min(1,t.hop+e*2.3),t.p.lerpVectors(t.from,t.to,t.hop),t.p.y+=Math.sin(t.hop*3.14)*9,t.hop>=1&&(this.spot(t.pad,t.slot,t.p,t.n),t.pop=1,P(t.f,t.n));else if(t.pad>=0&&!t.ant){let n=1-re(.5,.85,this.wilt[t.pad]);t.fear<=0&&this.cur!==t&&(t.milk=Math.min(1.02,t.milk+e/6.5*n))}else t.p.y=L(t.p.y,W(t.p.x,t.p.z),G(9,e));let l=this.cur===t,u=t.fear>0?Math.sin(o*60+t.t)*.1:0,d=1+.03*Math.sin(t.t*2.4)+(l?.07*Math.sin(o*17):0)+.22*t.pop*Math.sin(t.pop*9);Ey.crossVectors(t.n,t.f).normalize(),n2.copy(t.f).addScaledVector(Ey,u+.1*Math.sin(t.t*.7)).normalize(),Ey.crossVectors(t.n,n2),i2.makeBasis(Ey,t.n,n2),Ty.setFromRotationMatrix(i2);let f=.9+.12*t.milk;wy.compose(t.p,Ty,e2.set(s*f*d,s*f/d,s)),this.im.setMatrixAt(i,wy);let p=t.pad>=0?this.wilt[t.pad]:.3;this.im.setColorAt(i,r2.setRGB(L(.95,1.3,p),L(1.08,.95,p),L(.9,.55,p))),i++;let m=l?.25+this.fill*1.5:t.pad>=0&&!t.gone&&t.milk>=1?.34+.05*Math.sin(t.t*3):0;if(m>0&&(t2.copy(t.p).addScaledVector(n2,-2.05*s).addScaledVector(t.n,1.25*s+m*.35),this.drop.setMatrixAt(a++,wy.makeScale(m,m*(l?1.06:1),m).setPosition(t2)),l)){let e=this.ring.material;this.ring.position.copy(t2),this.ring.scale.setScalar(4.4),e.uniforms.uF.value=this.fill}}let c=this.ring.material;c.uniforms.uA.value=+!!this.cur,this.ring.visible=!!this.cur,this.im.count=i,this.im.visible=i>0,this.drop.count=a,this.drop.visible=a>0,ip(this.im.instanceMatrix,i),this.im.instanceColor&&ip(this.im.instanceColor,i),ip(this.drop.instanceMatrix,a)}hide(){this.ready&&(this.im.visible=this.drop.visible=this.ring.visible=!1,this.im.count=this.drop.count=0)}},s2=()=>F(`dew`),c2=2.15,l2=3,u2=.22,d2=1.2,f2=.72,p2=K(),m2=K(),h2=K(),g2=new C,_2=new C,v2=new _r,y2=new Se,b2=K(),x2=T(717),S2=class{returning=!1;b=new h_;st=`in`;t=0;pad=0;grip=1;from=K();to=K();vel=K();food=null;ate=0;meal=8;open=0;roll=0;tilt=0;stun=0;turn=1;constructor(){this.b.s=c2,this.b.feel=0}},C2=class{g;list=[];out=0;eaten=0;bt;wings;pts=[K(),K(),K(),K()];job=null;ready=!1;constructor(e){this.g=e,this.bt=new rp(e.engine.scene,`lady`,[1,1,1,6,6,6],e=>a1(1,11,.03,e),l2),this.bt.n=0,this.bt.flush()}want(e=!1){return this.job??=(async()=>{await this.bt.want(e);let t=await Ef.food(`food:wing`);this.wings=new z(ve(t.geo),Z.wing,10),this.wings.frustumCulled=!1,this.wings.count=1,this.wings.setMatrixAt(0,g2.identity()),this.wings.renderOrder=6,this.wings.name=`wings`,this.wings.visible=!1,this.g.engine.scene.add(this.wings),await d1.adopt(this.wings,e),this.wings.count=0,this.ready=!0})()}get active(){return this.list.length>0}landed(e){return e.st===`walk`||e.st===`eat`}on(e=-1){let t=0;for(let n of this.list)this.landed(n)&&(e<0||n.pad===e)&&t++;return t}first(){return this.list.find(e=>this.landed(e))??this.list.find(e=>e.st===`in`)??null}come(e){if(this.list.length>=l2)return;let t=new S2,n=this.g.herd;t.pad=e,n.spot(e,[12,11,4][this.list.length%3],t.to,h2);let r=x2()*6.28;t.from.set(t.to.x+Math.cos(r)*190,t.to.y+150,t.to.z+Math.sin(r)*190),t.b.c.copy(t.from),t.b.f.set(-Math.cos(r),0,-Math.sin(r)),t.b.fly=!0,t.b.snap(),this.list.push(t),this.g.audio.play(`rattle`,.6),this.g.seen(`lady`)}snap(){return this.list.map(e=>({pad:e.pad,st:e.st,t:e.t,grip:e.grip,ate:e.ate,meal:e.meal,stun:e.stun,c:e.b.c.toArray(),f:e.b.f.toArray(),from:e.from.toArray(),to:e.to.toArray(),vel:e.vel.toArray(),roll:e.roll,open:e.open,slot:e.food?.pad===e.pad&&!e.food.gone?e.food.slot:-1}))}restore(e){for(let{c:t,f:n,from:r,to:i,slot:a,vel:o,target:s,...c}of e){let e=Object.assign(new S2,c);e.b.c.fromArray(t),e.b.f.fromArray(n),e.from.fromArray(r),e.to.fromArray(i),o&&e.vel.fromArray(o),e.b.fly=!this.landed(e),e.b.snap();let l=this.g.herd.list.filter(t=>t.pad===e.pad);e.food=(a===void 0?l[s??-1]:l.find(e=>e.slot===a))??null,e.st===`eat`&&(!e.food||e.food.p.distanceTo(e.b.c)>5.6*c2*.72)&&this.set(e,`walk`),e.returning=this.landed(e)||e.st===`in`,this.list.push(e)}}clear(){this.list=[],this.out=this.eaten=0,this.bt.n=0,this.bt.flush(),this.ready&&(this.wings.count=0,this.wings.visible=!1)}set(e,t){e.st=t,e.t=0}jolt(e,t,n){let r=0;for(let i of this.list)i.pad===e&&this.landed(i)&&(i.grip-=.15+.012*Math.min(n,12)+.02*t,i.stun=.55,i.tilt=(x2()<.5?-1:1)*.5,i.food&&(i.food.fear=.6),r++,i.grip<=0&&this.slip(i));return r}slip(e){let t=N[e.pad].c;this.set(e,`fall`),e.b.fly=!0,p2.set(e.b.c.x-t.x,0,e.b.c.z-t.z),p2.lengthSq()<4&&p2.set(x2()-.5,0,x2()-.5),e.vel.copy(p2.normalize()).multiplyScalar(52).setY(58),e.food=null,this.g.audio.play(`flip`),this.g.shake(.35),this.g.buzz(30)}bitten(e){return this.list.some(t=>(t.st===`walk`||t.st===`eat`)&&t.b.c.distanceTo(e)<13)}update(e){if(!this.ready)return;let t=this.g,n=t.herd,r=0;for(let e=this.list.length-1;e>=0;e--)this.list[e].st===`out`&&this.list[e].t>2.6&&this.list.splice(e,1);this.list.forEach((i,a)=>{if(i.returning&&this.landed(i)){if(!t.pot.dance||n.under(t.player.b.c,-4)!==i.pad){this.pose(i,a,0);return}i.returning=!1,i.stun=Math.max(i.stun,t.rhythm.len)}let o=i.b;i.t+=e,i.stun=Math.max(0,i.stun-e),i.tilt=L(i.tilt,0,G(6,e));let c=0,l=0;switch(i.st){case`in`:{let e=Math.min(1,i.t/1.9),r=1-(1-e)*(1-e);p2.copy(o.c),o.c.lerpVectors(i.from,i.to,r),o.c.y=L(i.from.y,i.to.y+o_*c2*.72,e*e*(3-2*e)),o.c.x+=Math.sin(i.t*7+a)*6*(1-e),o.n.set(0,1,0).lerp(m2.copy(o.f).multiplyScalar(-.5),.3*(1-e)).normalize(),c=+(e<.94),e>=1&&(o.fly=!1,this.settle(i,1),o.snap(),this.set(i,`walk`),t.audio.play(`land`,.8),n.scare(o.c,30),t.pot.bounce(i.pad,.9));break}case`walk`:if(!i.food||i.food.gone||i.food.pad!==i.pad||i.food.ant||i.food.hero){i.food=null;let e=1e9;for(let t of n.list)if(!t.gone&&t.pad===i.pad&&t.hop>=1&&!t.ant&&!t.hero&&!this.list.some(e=>e!==i&&e.food===t)){let n=t.p.distanceTo(o.c);n<e&&(e=n,i.food=t)}if(!i.food&&i.t>1.5){this.away(i);break}}if(i.food&&i.stun<=0){p2.copy(i.food.p).sub(o.c);let n=p2.length();P(p2,o.n);let r=Math.atan2(m2.crossVectors(o.f,p2).dot(o.n),o.f.dot(p2));o.f.applyAxisAngle(o.n,s(r,-e*2.4,e*2.4)),o.turn=s(r,-1,1);let a=Math.abs(r)>1?2:10.5;o.vel.lerp(m2.copy(o.f).multiplyScalar(a),G(6,e)),o.c.addScaledVector(o.vel,e),n<30&&(i.food.fear=Math.max(i.food.fear,.3)),n<5.6*c2*.72&&(i.meal=t.coach.knows(`beat`)?3.4:8,this.set(i,`eat`),t.audio.play(`snap`,.5))}else o.vel.multiplyScalar(1-G(9,e));this.settle(i,G(14,e));break;case`eat`:{o.vel.multiplyScalar(1-G(9,e)),l=.14*Math.sin(i.t*9),i.stun>0&&(i.t=Math.max(0,i.t-e*2));let r=i.food;if(!r||r.gone||r.pad!==i.pad||r.hero||r.ant){i.food=null,this.set(i,`walk`);break}r.fear=.5,i.stun<=0&&i.t>i.meal&&(n.eat(r),i.food=null,i.ate++,this.eaten++,t.audio.play(`bite`,.8),t.fx.burst(r.p,5,.35,!0),t.onEaten(),this.set(i,`walk`),i.ate>=4&&this.away(i)),this.settle(i,G(14,e));break}case`fall`:i.vel.y-=190*e,o.c.addScaledVector(i.vel,e),i.roll=Math.min(Math.PI,i.roll+e*6.5),o.c.y<W(o.c.x,o.c.z)+.62*c2*1.6&&i.vel.y<0&&(o.c.y=W(o.c.x,o.c.z)+.62*c2*1.6,o.n.set(0,1,0),P(o.f,o.n),i.roll=Math.PI,this.set(i,`back`),this.out++,t.audio.play(`thump`,.8),t.fx.dust(o.c,14),t.onLadyOut());break;case`back`:i.t>2.1&&(i.roll=L(i.roll,0,G(9,e))),i.t>2.9&&(i.roll=0,this.away(i));break;case`out`:if(c=+(i.t>.35),o.fly=i.t>.35,i.t>.5){let t=i.t-.5;i.vel.lerp(p2.set(o.f.x*90,70,o.f.z*90),G(1.6,e)),o.c.addScaledVector(i.vel,e),o.c.x+=Math.sin(i.t*9)*e*20*Math.min(1,t)}}if((i.st===`walk`||i.st===`eat`)&&(i.grip=Math.min(1,i.grip+e*.055)),o.basis(),i.st===`walk`||i.st===`eat`||i.st===`in`?o.gait(e):o.t+=e,(i.st===`fall`||i.st===`out`)&&o.legs.forEach((e,t)=>{o.home(t,p2),e.foot.lerp(p2.addScaledVector(o.n,1.4*c2),.4),e.swing=-1}),i.open=L(i.open,i.st===`in`||i.st===`out`&&i.t>.05?1:i.st===`back`&&i.t<2?.12:0,G(i.st===`in`&&i.t>1.75?14:9,e)),this.pose(i,a,l),c)for(let e of[1,-1]){let t=Math.sin(o.t*118+e)*.75;y2.setFromEuler(v2.set(0,e>0?.28:Math.PI-.28,e*t)),_2.compose(p2.set(e*u2*1.5,1.15,.37),y2,b2.set(4.3,1,e*3.8)),this.wings.setMatrixAt(r++,_2.premultiply(g2))}}),this.bt.flush(this.list.length),this.wings.count=r,this.wings.visible=r>0,r&&ip(this.wings.instanceMatrix,r)}away(e){this.set(e,`out`),e.vel.set(0,0,0),e.food=null,e.b.fly=!0,this.g.audio.play(`escape`,.5)}settle(e,t){let n=e.b;p2.copy(n.c),nt(p2,o_*c2*.72,-2,h2,3,3),n.c.lerp(p2,t),n.n.lerp(h2,t).normalize(),P(n.f,n.n)}pose(e,t,n){let r=e.b,i=r.t,a=this.bt;y2.setFromEuler(v2.set(n,0,e.roll+e.tilt*Math.sin(i*30)*.4)),g2.compose(r.c,r.q,b2.setScalar(c2)).multiply(_2.makeRotationFromQuaternion(y2)),e.roll>1.5&&g2.multiply(_2.makeTranslation(0,-.55,0)),a.set(t,0,g2);for(let n of[1,-1]){let r=e.open;y2.setFromEuler(v2.set(-r*.35,n*r*1.15,-n*r*.9)),_2.compose(p2.set(n*u2,d2+r*.1,f2),y2,b2.setScalar(1)),a.set(t,n>0?1:2,_2.premultiply(g2))}for(let n=0;n<6;n++){if(r.leg(n,this.pts),e.roll>.6){let e=n%3,t=n<3?1:-1,r=Math.sin(i*13+n*1.9),a=[.6,-.2,-.9][e],o=this.pts,s=(e,n,r,i)=>i.set(e*t,n,r).applyMatrix4(g2);s(.7,-.2,a,o[0]),s(1.25,-.95+r*.1,a*1.3,o[1]),s(1+r*.2,-1.7,a*1.5+r*.2,o[2]),s(.7+r*.3,-2.1,a*1.6+r*.35,o[3])}for(let e=0;e<3;e++)a.set(t,3+e*6+n,nv(this.pts[e],this.pts[e+1],r.n,c2*.95))}}},w2=10,T2=1.15,E2=430,e4=13.5,t4=4,n4=20,r4=81,i4=K(0,1,0),a4=new C,o4=K(),s4=K(),c4=class{g;on=0;hits=0;wave=-2;L=Array.from({length:w2},()=>({x:0,y:0,z:0,t:9,r:1,hit:!0,on:!1}));im;disc;k=new Float32Array(w2).fill(2);gap=0;ready=!1;job=null;aim=0;constructor(e){this.g=e}want(e=!1){return this.job??=(async()=>{let t=this.g.engine.scene;this.im=new z(new xt(1,28,20),Z.dew,w2),this.im.name=`bigDrops`,this.im.setMatrixAt(0,a4.identity());let n=new A,r=[],i=new Float32Array(1620),a=new Float32Array(810),o=new ct(new Float32Array(2430),3);for(let e=0;e<w2;e++){let t=e*r4;a.fill(e,t,t+r4);for(let e=0;e<t4;e++)for(let n=0;n<n4;n++){let a=t+1+e*n4+n,o=n/n4*6.28318,s=(e+1)/t4,c=t+1+e*n4+(n+1)%n4;i[a*2]=Math.cos(o)*s,i[a*2+1]=Math.sin(o)*s,e?r.push(a-n4,c-n4,a,c-n4,c,a):r.push(t,c,a)}}n.setAttribute(`position`,o),n.setAttribute(`aUv`,new ct(i,2)),n.setAttribute(`aI`,new ct(a,1)),n.setIndex(r),this.disc=new j(n,new vt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:{uK:{value:this.k}},vertexShader:`attribute vec2 aUv; attribute float aI; varying vec2 vU; varying float vK; uniform float uK[${w2}]; void main(){ vU=aUv; vK=uK[int(aI+.5)]; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; varying float vK; void main(){ if(vK>=1.6) discard; float r=length(vU); if(r>1.) discard; if(vK<1.){ float sh=smoothstep(.85,.1,r)*vK*vK*.62, R=mix(.95,.42,vK), w=smoothstep(.075,.02,abs(r-R))*smoothstep(0.,.18,vK); vec3 c=mix(vec3(.75,.9,1.),vec3(1.,.86,.55),vK)*w*mix(.34,.6,vK); gl_FragColor=vec4(c,clamp(sh+w*.5,0.,1.)); } else { float k=(vK-1.)/.6, w=smoothstep(.16,.02,abs(r-mix(.25,1.,sqrt(k))))*(1.-k); gl_FragColor=vec4(vec3(.8,.92,1.)*w*.5,w*.25+.4*(1.-k)*smoothstep(1.,.2,r)); } }`})),this.disc.name=`dropShadow`,this.disc.renderOrder=8;for(let n of[this.im,this.disc])n.frustumCulled=!1,n.visible=!1,t.add(n),await d1.adopt(n,e);this.ready=!0})()}clear(){this.on=0,this.hits=0,this.wave=-2,this.gap=0;for(let e of this.L)e.on=!1,e.t=9;this.k.fill(2),this.ready&&(this.im.visible=this.disc.visible=!1,this.im.count=0)}cover(e,t){return da(o4.set(e,W(e,t)+7,t),i4,90,.4)<88}over(e,t,n=.4){return this.L.find(r=>r.on&&!r.hit&&r.t>n&&I(r.x-e,r.z-t)<15)??null}fall(e,t){let n=this.g.player,r=n.grip;if(r&&r.lift<.6&&I(n.b.c.x-e,n.b.c.z-t)<17.5||I(e,t)>396||I(e,t)<48||this.L.some(n=>n.on&&I(n.x-e,n.z-t)<15)||this.cover(e,t))return;let i=this.L.findIndex(e=>!e.on);if(i<0)return;let a=this.L[i];a.x=e,a.z=t,a.y=Math.max(W(e,t),B(e,t)<0?0:-99),a.t=0,a.r=4.6+Math.random()*1.6,a.hit=!1,a.on=!0;let o=this.disc.geometry.attributes.position,s=this.disc.geometry.attributes.aUv.array,c=i*r4;for(let n=c;n<c+r4;n++){let r=e+s[n*2]*e4,i=t+s[n*2+1]*e4;o.setXYZ(n,r,Math.max(W(r,i),B(r,i)<0?.1:-99)+.35,i)}o.clearUpdateRanges(),o.addUpdateRange(c*3,243),o.needsUpdate=!0}land(e){let t=this.g,n=t.player,r=n.b.c,i=I(r.x-e.x,r.z-e.z),a=1-s(i/130,0,1);B(e.x,e.z)<0&&_h(e.x,e.z,1.6),t.fx.burst(o4.set(e.x,e.y+1,e.z),16,1.5,!0),a>0&&(t.audio.play(`splash`,.3+a*.9,.8+Math.random()*.3),t.shake(.3*a)),i<e4&&r.y<e.y+14&&!n.dead&&!n.b.fly&&n.inv<=0&&!t.pot.flight.busy&&(this.hits++,t.seen(`bigdrop`),n.inv=2.6,(n.carry||n.grip)&&t.food.drop(n),s4.set(r.x-e.x,0,r.z-e.z),s4.lengthSq()<.5&&s4.set(n.b.f.x,0,n.b.f.z),n.fling(s4.normalize().multiplyScalar(44).setY(66)),t.shake(.8),t.buzz(45),t.audio.play(`leap`,.6),t.hud.hurt());for(let n of t.colony.ants){if(n.side!==0||!n.alive||n.st===`nest`||n.st===`fly`||n.st===`bridge`)continue;let r=n.b.c,i=I(r.x-e.x,r.z-e.z);i<e4*.92&&r.y<e.y+14&&t.colony.toss(n,K((r.x-e.x)/(i||1)*(30+Math.random()*22),46+Math.random()*26,(r.z-e.z)/(i||1)*(30+Math.random()*22)))}for(let n of t.food.items)if(n.def.big&&!n.done){let t=I(n.c.x-e.x,n.c.z-e.z);t<18.5&&(n.vel.x+=(n.c.x-e.x)/(t||1)*14,n.vel.z+=(n.c.z-e.z)/(t||1)*14,n.yaw+=(Math.random()-.5)*.7)}}update(e){if(!this.ready)return;let t=this.g,n=t.player.b;if(this.on>0){let r=this.wave;if(this.wave>0?(this.wave-=e,this.wave<=0&&(this.wave=-(3.6+Math.random()*1.2))):(this.wave+=e,this.wave>=0&&(this.wave=6.5)),r<=0&&this.wave>0&&t.audio.play(`thunder`,.35),this.wave>0&&(this.gap-=e)<0){this.gap=.54/this.on;let e=this.aim++,r=t.player.grip||t.pot.dance?e%8?e%3?2:1:0:e%5,i=n.vel,a=t.food.items.find(e=>e.goal&&t.food.count(e)>0);if(r===0)this.fall(n.c.x+i.x*T2*.85+(Math.random()-.5)*16,n.c.z+i.z*T2*.85+(Math.random()-.5)*16);else if(r===1&&a){let e=Math.random()*6.28,t=15+Math.random()*16;this.fall(a.c.x+Math.cos(e)*t,a.c.z+Math.sin(e)*t)}else{let e=Math.random()*6.28,t=22+Math.random()*62;this.fall(n.c.x+Math.cos(e)*t,n.c.z+Math.sin(e)*t)}}}let r=0,i=!1;for(let t=0;t<w2;t++){let n=this.L[t];if(!n.on)this.k[t]=2;else if(i=!0,n.t+=e,!n.hit&&n.t>=T2&&(n.hit=!0,this.land(n)),this.k[t]=n.hit?1+(n.t-T2)*1.5:n.t/T2,this.k[t]>=1.6&&(n.on=!1),!n.hit&&n.t>.6499999999999999){let e=n.y+n.r+(T2-n.t)*E2;this.im.setMatrixAt(r++,a4.makeScale(n.r*.88,n.r*1.2,n.r*.88).setPosition(n.x,e,n.z))}}this.im.count=r,this.im.visible=r>0,ip(this.im.instanceMatrix,r),this.disc.visible=i}},l4=K(),u4=new C,d4=new C,f4=new Se,p4=new _r,m4=K(),h4=130,g4=1.42,_4=[[-150,118,128],[-96,150,34],[-10,172,-66],[84,176,-150],[196,168,-206],[306,150,-170],[346,134,-50],[318,128,82],[232,118,150],[178,100,60],[206,76,-48],[262,46,-104]],v4=_4.length,y4=class{g;st=`off`;got=0;next=0;left=4;dug=0;v=K();yaw=0;t=0;beat=0;spread=0;roll=0;wings;swarm;motes;uT={value:0};uC={value:K(-150,130,170)};uK={value:0};loose=[];ready=!1;job=null;dustT=0;flap=0;constructor(e){this.g=e}get busy(){return this.st===`fly`||this.st===`shed`||this.st===`dig`||this.st===`sink`}want(e=!1){return this.job??=(async()=>{let t=this.g.engine.scene,n=await Ef.food(`food:wing`),r=await Ef.food(`food:alate`);this.wings=new z(ve(n.geo),Z.wing,8),this.wings.setMatrixAt(0,u4.identity()),this.wings.name=`queenWings`,this.wings.renderOrder=6;let i=oh(new l({vertexColors:!0,roughness:.4,side:2}),{uniforms:{uT:this.uT,uC:this.uC,uK:this.uK},vPars:`attribute float aF; attribute vec4 aS; uniform float uT, uK; uniform vec3 uC;`,vMain:`{ float a=aS.w+uT*aS.z*(aS.w>3.14?1.:.7), sg=1.; transformed.y+=aF*sin(uT*70.+aS.w*50.)*.75; vec3 q=transformed*(1.25+.3*sin(aS.w*9.)); float c=cos(a), s=sin(a); q=vec3(q.x*c-q.z*s, q.y+q.z*.25, q.x*s+q.z*c); float R=aS.x*(1.+.12*sin(uT*.6+aS.w*4.)); transformed=q+vec3(uC.x+c*R, uC.y+aS.y+7.*sin(uT*1.1+aS.w*7.), uC.z+s*R); transformed.y-=(1.-uK)*220.; }`}),a=ve(r.geo),o=T(31),s=new Float32Array(520);for(let e=0;e<h4;e++)s.set([26+o()**.7*150,(o()-.45)*120,(.5+o()*.5)*(o()<.5?1:.8),o()*6.28],e*4);a.setAttribute(`aS`,new sn(s,4)),this.swarm=new z(a,i,h4);for(let e=0;e<h4;e++)this.swarm.setMatrixAt(e,u4.identity());this.swarm.name=`swarm`;let c=new A;c.setAttribute(`position`,new Cr(_4.flat(),3)),c.setAttribute(`aB`,new ct(new Float32Array(v4),1)),this.motes=new bt(c,new vt({transparent:!0,depthWrite:!1,blending:2,uniforms:{uT:this.uT},vertexShader:`attribute float aB; varying float vB; uniform float uT; void main(){ vB=aB*(.85+.15*sin(uT*5.+position.x)); vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(17000./-m.z*(.45+.55*aB),8.,300.); }`,fragmentShader:`varying float vB; void main(){ vec2 u=gl_PointCoord*2.-1.; float d=length(u); if(d>1.||vB<=0.) discard; float c=exp(-d*d*30.), h=pow(1.-d,2.6)*.42, r=smoothstep(.07,.0,abs(d-.52))*.5, ray=exp(-abs(u.x)*16.)*exp(-abs(u.y)*3.)+exp(-abs(u.y)*16.)*exp(-abs(u.x)*3.); gl_FragColor=vec4((vec3(1.8,1.4,.7)*c*2.+vec3(1.,.66,.26)*(h+r+ray*.5))*vB,1.); }`})),this.motes.name=`motes`,this.motes.renderOrder=16;for(let n of[this.wings,this.swarm,this.motes])n.frustumCulled=!1,n.visible=!1,t.add(n),await d1.adopt(n,e);this.ready=!0})()}start(){let e=this.g.player.b;e.s=g4,e.gasterS=1.34,e.headS=.96,e.tint.setRGB(1.12,.86,.72),this.st=`walk`,this.got=this.next=0,this.left=4,this.dug=0,this.spread=0,this.loose=[],this.v.set(0,0,0),this.uC.value.set(at.b.x+30,128,at.b.z-20),this.uK.value=0}stop(){if(this.st===`off`)return;let e=this.g.player.b;this.st=`off`,e.s=e.gasterS=e.headS=1,e.gasterP=0,e.tint.setRGB(1,1,1),e.fly=!1,this.ready&&(this.wings.visible=this.swarm.visible=this.motes.visible=!1),this.loose=[]}get top(){return this.st===`walk`&&this.g.player.b.c.distanceTo(at.b)<11}target(e){if(this.next<v4){let t=_4[this.next];return e.set(t[0],t[1],t[2])}return e.copy(k.nest2)}press(){if(this.st!==`shed`)return!0;let e=this.g,t=e.player.b,n=this.left>2?1:2;for(let e=0;e<n&&this.left>0;e++){this.left--;let e=this.left%2?1:-1;this.loose.push({p:t.c.clone().addScaledVector(t.n,1),t:0,a:Math.random()*6,w:e*(2+Math.random()*2),h:this.left<2?5:7.4,m:e})}return e.audio.play(`snap`,.7,1.2),e.buzz(18),t.lift=.5,this.left||(this.st=`dig`,this.t=0,e.coach.learn(`shed`)),!0}lost=0;get err(){let e=this.target(l4),t=this.g.player.b.c,n=Math.atan2(e.x-t.x,e.z-t.z)-this.yaw;return Math.atan2(Math.sin(n),Math.cos(n))}get assisted(){return this.st===`fly`&&(this.g.coach.helping||this.t>=90&&(!this.g.coach.knows(`turn`)||!this.g.coach.knows(`fly`)))}personal=0;collected=0;rose=!1;fell=!1;releasing=!1;cancelHold(){this.releasing=!1}takeoff(){this.collected=this.personal=0,this.rose=this.fell=this.releasing=!1,this.lost=0;let e=this.g.player.b;this.st=`fly`,this.t=0,this.yaw=Math.atan2(_4[0][0]+40-e.c.x,_4[0][2]-60-e.c.z),this.v.set(0,46,0),e.fly=!0,this.g.audio.play(`leap`),this.g.buzz(30),this.g.shake(.3)}fly(e,t){let n=!this.assisted&&!this.g.coach.knows(`fly`)&&this.t<90?v4-Math.max(0,3-this.personal):v4;this.next>n&&(this.next=n);let r=this.g,i=r.player,a=i.b,[o,c]=i.dead?[0,0]:r.input.move(),[l]=r.input.lookDelta(),u=this.target(l4),d=Math.atan2(u.x-a.c.x,u.z-a.c.z),f=Math.atan2(Math.sin(d-this.yaw),Math.cos(d-this.yaw)),p=-o*2-l*14,m=Math.abs(o)<.15&&(r.coach.knows(`turn`)||this.assisted);this.lost+=e,this.yaw+=p*e+(m?s(f*1.5,-1,1)*e*(.75+Math.min(1,this.lost*.22)):0),this.assisted&&(this.personal=0,this.rose=this.fell=this.releasing=!1,t=a.c.y+this.v.y*.35<u.y),this.beat=L(this.beat,+!!t,G(9,e)),this.v.y=s(this.v.y+(t?150:-74)*e,-38,46);let h=60*(1+.22*c)*(1-.12*this.beat)*Math.min(1,.35+this.t)*(m?1-.4*Math.min(1,Math.abs(f))*Math.min(1,this.lost*.2):1);this.v.x=L(this.v.x,Math.sin(this.yaw)*h,G(4,e)),this.v.z=L(this.v.z,Math.cos(this.yaw)*h,G(4,e)),a.c.y>300&&(this.v.y=Math.min(this.v.y,(330-a.c.y)*1.2)),this.next>=v4&&this.lost>4&&(r.coach.knows(`fly`)||this.t>=90)&&(this.v.y=Math.min(this.v.y,-18));let g=I(a.c.x,a.c.z);if(g>410){let e=(g-424+14)*1.6;this.v.x-=a.c.x/g*e,this.v.z-=a.c.z/g*e}a.c.addScaledVector(this.v,e),a.vel.copy(this.v),this.roll=L(this.roll,s(p*.32,-.75,.75),G(5,e));let _=s(this.v.y*.011,-.42,.5),v=Math.sin(this.yaw),y=Math.cos(this.yaw);a.f.set(v*Math.cos(_),Math.sin(_),y*Math.cos(_)),a.n.set(y*this.roll-v*Math.sin(_),Math.cos(_),-v*this.roll-y*Math.sin(_)).normalize(),a.f.addScaledVector(a.n,-a.f.dot(a.n)).normalize(),a.basis(),a.gait(e),a.gasterP=L(a.gasterP,.28+.1*Math.sin(this.t*3),G(4,e)),!this.assisted&&t?(this.releasing=!0,this.v.y>8&&(this.rose=!0)):this.releasing&&this.v.y<-8&&(this.fell=!0);for(let e=this.next;e<Math.min(v4,n+1,this.next+3);e++){let t=_4[e];if(I(a.c.x-t[0],a.c.y-t[1],a.c.z-t[2])<19){this.next=e+1,this.collected&1<<e||(this.got++,this.collected|=1<<e),this.assisted||this.personal++,this.lost=0,r.audio.play(`star`,.75,1+this.got*.05),r.buzz(16),r.fx.spark(l4.set(t[0],t[1],t[2]),14),r.hud.beat(this.got,!0);break}}if(this.next<v4){let e=_4[this.next],t=e[0]-a.c.x,r=e[2]-a.c.z;this.next<n&&I(t,r)<24&&t*this.v.x+r*this.v.z<0&&(this.next++,this.lost=0)}this.rose&&this.fell&&this.personal>=3&&!r.coach.knows(`fly`)&&r.coach.learn(`fly`);let b=this.assisted||this.t>=90||r.coach.knows(`fly`)&&r.coach.knows(`turn`),x=W(a.c.x,a.c.z)+o_*g4;if(a.c.y<x){a.c.y=x;let e=I(a.c.x-k.nest2.x,a.c.z-k.nest2.z);b&&this.next>=v4-2&&e<58?this.land():(this.v.y=52,r.audio.play(`land`,.6),r.fx.dust(a.c,6))}else this.next>=v4&&I(a.c.x-k.nest2.x,a.c.z-k.nest2.z)<40&&a.c.y<x+34&&(this.v.x*=1-G(3,e),this.v.z*=1-G(3,e),!t||a.c.y<x+10)&&(this.v.y=-20);i.camF.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),i.pitch=L(i.pitch,.2-this.v.y*.0035,G(2.5,e)),i.wantDist=27,i.level(e),i.moveCam(e)}from=K();land(){let e=this.g,t=e.player.b;this.st=`shed`,this.t=0,this.from.copy(t.c),t.fly=!1,t.vel.set(0,0,0),e.audio.play(`land`),e.fx.dust(t.c,16),e.shake(.4),e.buzz(30)}settle(e,t){let n=this.g,r=n.player,i=r.b,a=k.nest2;this.t+=e;let o=re(0,.8,this.t);if(this.t<.8&&this.st===`shed`?(i.c.x=L(this.from.x,a.x,o),i.c.z=L(this.from.z,a.z,o),i.vel.set((a.x-this.from.x)*1.2,0,(a.z-this.from.z)*1.2)):i.vel.multiplyScalar(1-G(10,e)),i.n.lerp(l4.set(0,1,0),G(8,e)).normalize(),i.f.y=0,i.f.lengthSq()<.01&&i.f.set(0,0,1),i.f.normalize(),i.lift=L(i.lift,0,G(7,e)),i.gasterP=L(i.gasterP,this.st===`dig`?-.12:0,G(4,e)),this.st===`dig`){if(t){if(this.dug=Math.min(1,this.dug+e/3.4),i.headP=L(i.headP,.55+.25*Math.sin(this.t*22),.4),i.f.applyAxisAngle(i.n,e*1.1),(this.dustT-=e)<0){this.dustT=.09;let e=Math.random()*6.28;n.fx.crumbs(l4.set(a.x+Math.cos(e)*5,i.c.y+1,a.z+Math.sin(e)*5),2),Math.random()<.35&&(n.audio.play(`dig`,.5),n.buzz(8))}}else i.headP=L(i.headP,.1,G(5,e));n.pot.setHeap(this.dug),this.dug>=1&&(this.st=`sink`,this.t=0,n.audio.play(`win`,.8),n.fx.joy(a,30),n.coach.learn(`dig`))}i.c.y=L(i.c.y,W(i.c.x,i.c.z)+o_*g4-(this.st===`sink`?this.t*7:0),G(this.st===`dig`?5:14,e)),this.st===`sink`&&this.t>1.5?(n.onFounded(),n.persist()):(i.basis(),i.gait(e),r.pitch=L(r.pitch,.42,G(2,e)),r.camF.applyAxisAngle(l4.set(0,1,0),e*.16),r.wantDist=24,r.level(e),r.moveCam(e))}update(e,t){if(!this.ready||this.st===`off`)return;let n=this.g.player.b;if(this.uT.value+=e,this.uK.value=L(this.uK.value,1,G(.8,e)),this.st===`fly`&&(this.t+=e),this.st===`walk`?(this.uC.value.lerp(l4.set(at.b.x+30,128,at.b.z-20),G(1,e)),t&&this.top&&!n.fly&&this.takeoff()):this.st===`fly`?(this.fly(e,t),this.uC.value.lerp(l4.copy(n.c).addScaledVector(this.v,.7).setY(n.c.y+14),G(.9,e))):(this.settle(e,t),this.uC.value.y+=e*16),this.st===`off`)return;let r=this.motes.geometry.attributes.aB;this.motes.visible=this.st===`fly`||this.st===`walk`;let i=!1;if(this.motes.visible)for(let t=0;t<v4;t++){let n=this.st===`walk`?t<3?.55:0:t<this.next?0:t===this.next?1:t<this.next+3?.42:.12,a=L(r.getX(t),n,G(6,e));Math.abs(a-r.getX(t))>.002&&(r.setX(t,a),i=!0)}i&&(r.needsUpdate=!0),this.swarm.visible=this.st!==`dig`&&this.st!==`sink`,this.spread=L(this.spread,this.st===`fly`||this.st===`walk`&&this.top?1:this.st===`shed`?.35+.2*Math.sin(this.t*9):0,G(7,e)),this.flap+=e*L(13,92,this.beat);let a=0,o=this.spread;u4.compose(n.c,n.q,m4.setScalar(n.s)),n.lift&&u4.multiply(d4.makeTranslation(0,n.lift,0));for(let e=0;e<this.left;e++){let t=e%2?1:-1,n=e<2,r=Math.sin(this.flap-(n?.5:0))*L(.2,.95,this.beat)*o+.12,i=L(1.42-(n?.1:0),n?.55:.12,o),s=n?5:7.4;f4.setFromEuler(p4.set(0,t>0?i:Math.PI-i,t*(r*o+.06),`YXZ`)),d4.compose(l4.set(t*L(.2,.36,o),.46+(n?0:.05)+(1-o)*.28,n?-.25:.3),f4,m4.set(s,1,s*.92*t)),this.wings.setMatrixAt(a++,d4.premultiply(u4))}for(let t=this.loose.length-1;t>=0;t--){let n=this.loose[t];if(n.t+=e,n.t>6){this.loose.splice(t,1);continue}let r=W(n.p.x,n.p.z)+.4,i=n.p.y>r||n.t<.5;i&&(n.p.y+=(n.t<.35?20:-7)*e,n.p.x+=(Math.sin(n.t*3+n.a)*9+n.w*3)*e,n.p.z+=Math.cos(n.t*2.6+n.a)*9*e,n.a+=n.w*e),f4.setFromEuler(p4.set(i?Math.sin(n.t*5)*.6:.05,n.a,i?Math.cos(n.t*4)*.4:.04,`YXZ`)),this.wings.setMatrixAt(a++,d4.compose(n.p,f4,m4.set(n.h*g4*Math.min(1,6-n.t),g4,n.h*g4*.92*Math.min(1,6-n.t))))}this.wings.count=a,this.wings.visible=a>0,ip(this.wings.instanceMatrix,a)}},b4=new C,x4=new Se,S4=new _r,C4=K(1,1,1),w4=K(),T4=[120,146,172],E4=34,e3=22,t3=class{g;herd;ladies;rain;flight;raft=0;wave=0;founded=!1;dirty=!1;mark=0;seat=[];im;heap;hk=-1;undo=null;waves=[];waveT=0;pad=1;joltT=9;tradeT=6;ladyT=120;wetT=90;job=null;free=!1;beatT=0;beatHeld=!1;constructor(e){this.g=e,this.herd=new o2(e),this.ladies=new C2(e),this.rain=new c4(e),this.flight=new y4(e)}get on(){return U.id===`pot`}want(e,t=!1){let n=!e||e.kind!==`story`,r=e?.kind===`story`?e.i:-1,i=[this.base(t)];return(n||r===0)&&i.push(this.rain.want(t)),(n||r<3||r===4)&&i.push(this.herd.want(t)),(n||r===2||r===4)&&i.push(this.ladies.want(t)),(n||r===3)&&i.push(this.flight.want(t)),Promise.all(i)}base(e){return this.job??=(async()=>{let t=this.g.engine.scene;this.im=new z(pt(18,12),Z.petalI,3),this.im.name=`raft`,this.im.castShadow=this.im.receiveShadow=!0,this.im.customDepthMaterial=lh;for(let e=0;e<3;e++)this.im.setMatrixAt(e,b4.identity());let n=new A,r=[];n.setAttribute(`position`,new ct(new Float32Array(1587),3)),n.setAttribute(`normal`,new ct(new Float32Array(1587),3)),n.setAttribute(`aMask`,new ct(new Float32Array(1587),3));for(let e=0;e<e3;e++)for(let t=0;t<e3;t++){let n=e*23+t;r.push(n,n+23,n+1,n+1,n+23,n+23+1)}n.setIndex(r),this.heap=new j(n,Z.ground),this.heap.name=`heap`,this.heap.receiveShadow=!0;for(let n of[this.im,this.heap])n.frustumCulled=!1,n.visible=!1,t.add(n),await d1.adopt(n,e)})()}clear(){this.retryWave=!1,this.beatHeld=!1,this.undo?.(),this.undo=null,this.raft=0,this.seat=[],this.waves=[],this.wave=0,this.mark=0,this.free=this.founded=!1,this.herd.clear(),this.ladies.clear(),this.rain.clear(),this.flight.stop(),this.herd.hide(),this.im&&(this.im.visible=this.heap.visible=!1),this.hk=-1,cm.uJolt.value.set(0,0,0,0)}build(e=3){for(let t=this.raft;t<e;t++)this.seat.push({t:1,x:T4[t],z:k.dock.z,a:0});this.raft=e,e>=3&&this.join()}join(){this.undo||(this.undo=ga(k.dock.x,k.dock.z,k.far.x,k.far.z,1.5),C1(),x1(6))}launchPetal(){this.raft>=T4.length||(this.seat.push({t:0,x:k.dock.x,z:k.dock.z,a:0}),this.raft++,this.g.audio.play(`deliver`))}get joined(){return!!this.undo}dock(e){let t=this.g;this.raft>=3?t.food.remove(e):(this.seat.push({t:0,x:e.c.x,z:e.c.z,a:e.yaw}),this.raft++,t.food.remove(e),_h(k.dock.x+14,k.dock.z,1.5),t.fx.burst(w4.set(k.dock.x+12,1,k.dock.z),14,.8,!0),t.audio.play(`splash`,.9),t.audio.play(`deliver`,.8),t.buzz(30),t.fx.joy(w4,14))}open(e,t){this.free=t,this.build(3),this.herd.put(this.herd.fresh(),e>=2?9:7),this.ladyT=70+Math.random()*60,this.wetT=60+Math.random()*60,this.tradeT=3}retryWave=!1;raid(e,t,n=5){this.retryWave=!1,this.pad=e,this.waves=[...t],this.wave=0,this.waveT=n}get raidPad(){let e=this.ladies.first();if(e)return e.pad;let t=this.pad;if(!this.herd.on(t))for(let e=0;e<N.length;e++)this.herd.on(e)>this.herd.on(t)&&(t=e);return t}get left(){let e=this.waves.length;for(let t of this.ladies.list)t.st!==`out`&&t.st!==`back`&&e++;return e}get soon(){return this.waves.length&&!this.ladies.active?Math.ceil(this.waveT):0}get dance(){let e=this.g.player;if(!this.on||e.dead||e.carry||e.grip||e.b.fly||!this.ladies.active)return!1;let t=this.herd.under(e.b.c,-4);return t>=0&&this.ladies.on(t)>0&&e.b.c.y>1}stomp(e){let t=this.g,n=t.player,r=Math.max(0,this.herd.under(n.b.c,-4)),i=0;for(let e of t.colony.ants)e.side===0&&e.st===`follow`&&I(e.b.c.x-N[r].c.x,e.b.c.z-N[r].c.z)<N[r].r&&(i++,e.b.lift=.9);n.b.lift=.9,this.bounce(r,1.1+e*.16),this.ladies.jolt(r,e,i),t.shake(.12+e*.03),t.audio.play(`thump`,.35+e*.05,1.3),t.fx.dust(n.b.c,3)}bounce(e,t){this.joltT=0,cm.uJolt.value.set(N[e].c.x,N[e].c.z,t,0)}setHeap(e){if(!this.heap||Math.abs(e-this.hk)<.03&&e<1||e===this.hk)return;this.hk=e;let t=this.heap.geometry.attributes.position,n=this.heap.geometry.attributes.normal,r=this.heap.geometry.attributes.aMask,i=k.nest2,a=(t,n)=>{let r=I(t-i.x,n-i.z);return W(t,n)+(r>33?-.4:Math.max(.12,ie(r,e))*re(E4,28,r)+.05)};for(let o=0;o<23;o++)for(let s=0;s<23;s++){let c=s/e3*2-1,l=o/e3*2-1,u=i.x+c*E4*(.35+.65*Math.abs(c)),d=i.z+l*E4*(.35+.65*Math.abs(l)),f=o*23+s,p=I(u-i.x,d-i.z);t.setXYZ(f,u,a(u,d),d),w4.set(a(u-1.2,d)-a(u+1.2,d),2.4,a(u,d-1.2)-a(u,d+1.2)).normalize(),n.setXYZ(f,w4.x,w4.y,w4.z),r.setXYZ(f,.12,0,1-.85*e*re(8,3,p))}t.needsUpdate=n.needsUpdate=r.needsUpdate=!0,this.heap.visible=e>0}found(){let e=k.nest2;this.setHeap(1),this.founded=this.dirty=!0,Tt(e.x-32,e.z-32,e.x+32,e.z+32,(t,n,r)=>r+Math.max(0,ie(I(t-e.x,n-e.z),1)))}get road(){let e=this.g.trails;return e.list.some(t=>t.linked&&!t.rec&&e.nearest(t,k.nest2).d<46)}trade(e){if((this.tradeT-=e)>0)return;this.tradeT=this.road?6:16;let t=this.g.food,n=0;for(let e of t.items)!e.def.big&&!e.holder&&I(e.c.x-k.nest2.x,e.c.z-k.nest2.z)<46&&n++;if(n>4)return;let r=Math.random()*6.28,i=15+Math.random()*14;t.add(Math.random()<.55?`seed`:`crumb`,k.nest2.x+Math.cos(r)*i,k.nest2.z+Math.sin(r)*i)}endPress(e,t){let n=this.beatHeld;if(this.beatHeld=!1,e)this.herd.cancelStroke();else if(this.on&&!n&&!this.dance&&this.flight.st===`off`){if(t&&this.herd.ripe())return this.g.coach.miss(),!0;this.herd.releaseStroke()}return!1}press(){return this.on?this.flight.st===`off`?this.dance?(this.beatHeld=this.g.input.hold||this.g.input.helpHold,this.g.rhythm.press(),!0):this.g.player.grip||this.g.player.carry?!1:this.herd.press():(this.flight.press(),!0):!1}icon(){if(!this.on)return``;let e=this.flight.st;return e===`walk`?this.flight.top?`wing`:`jaw`:e===`fly`||e===`shed`?`wing`:e===`off`?this.dance?`heave`:this.herd.carrying?this.herd.dropPad()>=0?`put`:`jaw`:this.herd.cur||this.herd.ripe()?`stroke`:``:`dig`}update(e,t){if(!this.on||!this.im)return;let n=this.g,r=!t&&(n.input.hold||n.input.helpHold)&&n.input.enabled,i=n.engine.time;this.ladies.update(e);let a=this.dance;(a||this.beatHeld)&&this.herd.cancelStroke(),this.beatHeld=r&&(this.beatHeld||a),this.herd.update(e,r&&!this.beatHeld),this.rain.update(e),this.flight.update(e,r),this.joltT+=e;let o=cm.uJolt.value;if(o.z>0&&(o.w=this.joltT*21,o.z=Math.max(0,o.z-e*o.z*4.2),o.z<.02&&(o.z=0)),n.player.b.lift&&!n.player.grip&&!this.flight.busy&&(n.player.b.lift=L(n.player.b.lift,0,1-Math.exp(-8*e)),n.player.b.lift<.01&&(n.player.b.lift=0)),this.beatT>0||this.dance){this.beatT=this.dance?1:this.beatT-e;for(let t of n.colony.ants)t.b.lift&&t.st===`follow`&&(t.b.lift=L(t.b.lift,0,1-Math.exp(-8*e)),t.b.lift<.01&&(t.b.lift=0))}if(this.waves.length&&!t&&(this.free||n.step>0||n.coach.passed(`rally`))&&(!this.ladies.active||this.waveT<-60)&&(this.waveT-=e,this.waveT<=0)){let e=this.waves.shift();this.wave++;let t=this.raidPad;for(let n=0;n<e;n++)this.ladies.come(t);n.onLadies(e),this.waveT=6}this.free&&!t&&this.life(e);let c=0,l=!1;for(let t=0;t<this.seat.length;t++){let r=this.seat[t],a=r.t;r.t=Math.min(1,r.t+e/1.5),a<1&&r.t>=1&&(_h(T4[t],k.dock.z,.8),n.audio.play(`hook`,.6,.8+t*.15),t===2&&(this.join(),n.onRaft()));let o=r.t*r.t*(3-2*r.t),u=L(r.x,T4[t],o),d=L(r.z,k.dock.z+(t-1)*.8,o),f=n.player.b.c,p=+(I(f.x-u,f.z-d)<13&&f.y<9),m=(r.t>=.5?1.15:L(W(r.x,r.z)+3.9,1.15,re(0,.5,r.t)))+Math.sin(i*1.7+t*1.9)*.18-p*.22;x4.setFromEuler(S4.set(Math.sin(i*1.3+t*2.1)*.022,L(r.a,Math.PI/2+(t%2?.07:-.05),o),Math.sin(i*1.1+t)*.03+p*s((f.z-d)*.006,-.05,.05),`YXZ`)),this.im.setMatrixAt(c++,b4.compose(w4.set(u,m,d),x4,C4.set(1,1,1))),l=!0}this.im.count=c,this.im.visible=c>0,l&&ip(this.im.instanceMatrix,c)}life(e){let t=this.g,n=t.save.ch3;if(n>3&&this.trade(e),n>2&&(this.ladyT-=e,this.ladyT<0&&(this.ladyT=130+Math.random()*70,this.herd.alive>3&&!this.rain.on))){let e=0;for(let t=1;t<3;t++)this.herd.on(t)>this.herd.on(e)&&(e=t);this.raid(e,[t.rank>6?2:1],.1)}if(this.herd.alive<9&&Math.random()<e/26){let e=-1;for(let t=0;t<3;t++)this.herd.on(t)&&(e<0||this.herd.on(t)>this.herd.on(e))&&(e=t);this.herd.put(e<0?this.herd.fresh():e,1)}this.wetT-=e,this.wetT<0&&(this.rain.on?(this.rain.on=0,this.wetT=110+Math.random()*90):this.ladies.active||(this.rain.on=.7,this.wetT=24))}snap(){let e=this.herd,t=e.positions();return{raft:this.raft,honey:e.honey,positions:t,slowRelease:e.slowRelease,best:e.best,hits:this.rain.hits,herd:[0,1,2].map(e=>t.filter(t=>t.pad===e).length),wilt:e.wilt.map(e=>Math.round(e*100)/100),out:this.ladies.out,eaten:this.ladies.eaten,wave:this.wave,retryWave:this.retryWave,active:this.ladies.snap(),pending:[...this.waves],wait:Math.max(0,this.waveT),pad:this.pad,mark:this.mark,nest2:this.founded,motes:this.flight.got}}restore(e){let t=this.herd;for(let t=this.raft;t<e.raft;t++)this.seat.push({t:1,x:T4[t],z:k.dock.z,a:0});this.raft=e.raft,e.raft>=3&&this.join(),t.list=[],t.slowRelease=e.slowRelease??!1,e.positions?t.restore(e.positions):e.herd.forEach((e,n)=>t.put(n,e)),t.wilt=[0,1,2].map(t=>e.wilt?.[t]??0),t.honey=e.honey,this.mark=e.mark??0,t.best=e.best,this.rain.hits=e.hits,this.ladies.out=e.out,this.ladies.eaten=e.eaten,this.ladies.restore(e.active??[]);let n=this.waves.length;this.waves=e.pending?.slice()??this.waves.slice(e.wave),this.waveT=e.wait??this.waveT,this.pad=e.pad??this.pad,this.wave=e.wave,this.retryWave=e.retryWave??(n>0&&!e.out&&e.wave>=n&&(e.wave>n||!!e.pending?.length)),e.nest2&&(this.g.onFounded(),this.flight.got=e.motes??0)}},n3=new Se,r3=K(0,0,1),i3=K(),a3=K(),o3=K(),s3=K(),c3=new C,l3=class{g;scene=new M;cam=new Ti(38,1,1,300);on=!1;open=Et.map(()=>0);mesh;r;ants=[];queen=new h_;eggs;seeds;t=0;ui;dirty=!0;ready=!1;job=null;digging=!1;layT=2;laid=0;sel=-1;moving=-1;side;glow=Et.map(e=>new pi(e.x,e.y,e.rx,0));loads=[];props;ghost=null;gt=0;constructor(e){this.g=e,this.ui=document.createElement(`div`),this.ui.className=`panel nestui`,this.ui.innerHTML=`<h3><b></b><small></small></h3><button class="go rnd" aria-label="回到地面">${i.up}</button><div class="pairs"></div><div class="side"></div><div class="row dock"><button data-a="daily" aria-label="日曆與隊伍">${i.day}</button><button data-a="album" aria-label="標本冊">${i.book}</button><button data-a="set" aria-label="設定">${i.gear}</button></div>`,e.hud.root.appendChild(this.ui),this.side=this.ui.querySelector(`.side`),this.ui.querySelector(`.go`).addEventListener(`click`,()=>e.leaveNest()),this.ui.addEventListener(`click`,t=>{if(this.slid){this.slid=!1;return}let n=t.target.closest(`[data-a]`);if(n){e.onOpen?.(n.dataset.a);return}let r=t.target.closest(`[data-s],[data-do]`);r?r.dataset.do?this.act(r.dataset.do,r.dataset.r):this.tap(+r.dataset.s):t.target===this.ui&&(this.sel=this.moving=-1,this.labels())}),this.ui.addEventListener(`pointerdown`,e=>{this.hold||e.target.closest(`.side,.go,.dock`)||(this.hold={id:e.pointerId,x:e.clientX,far:0},this.slid=!1,this.vp=0,this.to=null)}),addEventListener(`pointermove`,e=>{let t=this.hold;if(!t||!this.on||e.pointerId!==t.id)return;let n=e.clientX-t.x;t.x=e.clientX,t.far+=Math.abs(n),t.far>9&&(this.slid=!0,this.sel>=0&&this.moving<0&&(this.sel=-1,this.labels()),this.pan-=n*this.unit,this.vp=L(this.vp,-n*this.unit*60,.35))});let t=e=>{this.hold?.id===e.pointerId&&(this.hold=null,this.slid&&window.setTimeout(()=>this.slid=!1,60))};addEventListener(`pointerup`,t),addEventListener(`pointercancel`,t)}prepare(e=!1){return this.job??=this.make(e)}async make(e){let t=()=>ng.slot(e),n=new Set(this.g.save.rooms.map(e=>e.slot));this.open=Et.map((e,t)=>+!!n.has(t)),this.cut=this.open.join();let r=this.scene;r.background=new q(788227),r.environment=this.g.engine.scene.environment,r.environmentIntensity=.5;let i=oh(new l({roughness:.95,side:2}),{vPars:`attribute float aD; varying float vD;`,vMain:`vD=aD;`,uniforms:{tA:pm(`soil`),tN:pm(`soil_n`),tR:pm(`rock`),uR:{value:this.glow}},fPars:`varying float vD; uniform sampler2D tA,tN,tR; uniform vec4 uR[${Et.length}]; vec3 gT;`,fEmis:`{ vec3 L=vec3(.95,.6,.34)*(.16+.75*smoothstep(.1,.6,vD)); for(int i=0;i<${Et.length};i++){ vec2 d=(vW.xy-uR[i].xy)/vec2(uR[i].z,uR[i].z*.56); float w=uR[i].w; L+=abs(w)*exp(-dot(d,d)*1.25)*(w<0.?vec3(.4,.72,1.):vec3(1.,.6,.27)); } totalEmissiveRadiance+=diffuseColor.rgb*L; }`,fMap:`vec2 q=vec2(vW.x,vW.y+vW.z*.8)/26.; vec3 c=texture2D(tA,q).rgb*.8+texture2D(tA,q*2.7).rgb*.55; float lay=vn(vec3(vW.x*.05,vW.y*.33,3.)); c*=mix(vec3(.95,.78,.62),vec3(1.7,1.25,.86),lay); /* 土裡的小石頭：一格最多一顆，大小、位置、歪的方向都不同 */ vec2 pg=vW.xy*.19, ic=floor(pg); vec3 ph=fract(sin(vec3(dot(ic,vec2(127.1,311.7)),dot(ic,vec2(269.5,183.3)),dot(ic,vec2(419.2,371.9))))*43758.5453); float pr=mix(.08,.3,ph.z*ph.z)*step(.42,ph.x), wall=1.-smoothstep(.02,.2,vD); vec2 pd=pg-ic-.5-(ph.yz-.5)*(1.-2.6*pr); float an=ph.y*6.28; pd=mat2(cos(an),-sin(an),sin(an),cos(an))*pd; pd.y*=1.4; float pe=length(pd)/max(pr,.001)+.3*(vn(vec3(vW.xy*.45,4.))-.5), st=smoothstep(1.,.94,pe)*wall; c*=1.-.4*smoothstep(1.4,1.,pe)*(1.-st)*wall*step(.01,pr); c=mix(c,texture2D(tR,vW.xy/9.).rgb*vec3(.66,.5,.37)*(.35+.75*sqrt(max(0.,1.-pe*pe))),st*.9); c*=mix(1.,.72,smoothstep(.45,1.,vD)); c*=mix(1.,1.5,smoothstep(.02,.18,vD)*(1.-smoothstep(.18,.5,vD))); diffuseColor.rgb=c; gT=texture2D(tN,q).rgb*2.-1.;`,fNormal:`normal=normalize(normal+gT.x*vec3(.9,0.,0.)+gT.y*vec3(0.,.9,0.));`}),a=ve(await Ef.nest(this.open));await t(),this.mesh=new j(a,i),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,r.add(this.mesh);let o=new dn(0xffdfb0,3.5);o.position.set(-20,42,60),o.castShadow=!0,o.shadow.mapSize.set(1024,1024);let s=o.shadow.camera;s.left=-56,s.right=56,s.top=36,s.bottom=-36,s.far=160,o.shadow.bias=-.002,o.shadow.normalBias=.12;let c=new mt(0xffc080,260,44,1.7);c.position.set(0,-10,6);let u=new mt(0xcfe6ff,500,40,1.8);u.position.set(0,29,9),r.add(o,c,u);for(let e of[o,c,u])e.layers.enable(31);await t();let d=oh(new l({color:0xfff1d8,roughness:.3}),{trans:`gTrans=.6; gTransCol=vec3(1.3,1.05,.8);`,vMain:`{ float L=length(instanceMatrix[2].xyz); if(L>.95){ float ph=instanceMatrix[3].x*2.7+instanceMatrix[3].z, z=position.z; transformed.xy*=1.-.1*cos(z*17.); float w=sin(uTime*2.9+ph)*.6+sin(uTime*1.3+ph*2.1)*.4; transformed.x+=w*.75*(z*z-.35); transformed.y+=(.25+.35*abs(w))*z*z; } }`});this.eggs=new z(new xt(1,14,10),d,90),this.eggs.castShadow=this.eggs.receiveShadow=!0;let f=new xt(1,12,9).rotateX(Math.PI/2),p=f.attributes.position,m=[];for(let e=0;e<p.count;e++){let t=p.getX(e),n=p.getY(e),r=p.getZ(e),i=1-.35*r;p.setXYZ(e,t*.95*i,n*.7*i,r*1.95);let a=.75+.35*Math.abs(Math.sin(Math.atan2(n,t)*4));m.push(.72*a,.5*a,.24*a)}f.setAttribute(`color`,new Cr(m,3)),f.computeVertexNormals(),this.seeds=new z(f,new l({vertexColors:!0,roughness:.42}),70),this.seeds.castShadow=this.seeds.receiveShadow=!0,this.loads=[new z(f,this.seeds.material,32),new z(this.eggs.geometry,new l({color:0xfff1d8,roughness:.3}),32)],await t(),this.props=new z(this.eggs.geometry,new l({roughness:.38}),130),this.props.setColorAt(0,new q(1,1,1)),this.props.castShadow=this.props.receiveShadow=!0,this.props.count=0;for(let e of[this.eggs,this.seeds,this.props,...this.loads])e.frustumCulled=!1,r.add(e);await t(),this.r=new w0(r,[1,6,40,48]);let h=this.queen;h.flat=!0,h.s=1.75,h.gasterS=2.05,h.headS=.92,h.c.set(1,-17.092+o_*1.75+.3,-3.5),h.f.set(-.97,0,.26).normalize(),h.snap();let g=this.g.engine,_=t=>g.adopt(t,e,r);for(let e of[this.mesh,this.eggs,this.seeds,this.props,...this.loads])await _(e);await this.r.want(e,_),this.ready=!0}get rooms(){return this.g.save.rooms.map(e=>({...Et[e.slot],...e}))}at(e){return this.rooms.find(t=>t.id===e)}carve(){let e=this.open.join();e===this.cut||this.digging||(this.digging=!0,Ef.nest(this.open).then(t=>{this.digging=!1,this.cut=e;let n=this.mesh.geometry.attributes;for(let e of[`position`,`normal`,`aD`])n[e].array.set(t.a[e][0]),n[e].needsUpdate=!0;this.carve()}))}floor(e,t){let n=e.x+t*e.rx*.72;return K(n,e.y-e.ry*.62*Math.sqrt(1-t*t*.4),-3.6+Math.sin(t*9)*1.2)}cut=``;pan=0;vp=0;to=null;hold=null;slid=!1;look(e){let t=this.cam,n=innerWidth/innerHeight,r=48*Math.max(1,1.5/n),i=Math.tan(19*Math.PI/180)*(r+3)*n,a=Math.max(0,53-i);if(t.aspect=n,this.unit=i*2/innerWidth,!this.hold){if(this.sel>=0){let e=Et[this.sel];this.to=e.x+(e.x>0?-.34:.34)*i}this.to===null?(this.pan+=this.vp*e,this.vp*=1-G(3.2,e)):(this.pan=L(this.pan,this.to,G(3.4,e)),Math.abs(this.pan-this.to)<.1&&(this.to=null))}let o=a+3;this.pan=s(this.pan,-o,o),!this.hold&&Math.abs(this.pan)>a&&(this.pan=L(this.pan,Math.sign(this.pan)*a,G(9,e))),t.position.set(this.pan,-1.6,r),t.lookAt(this.pan,-2.2,-2),t.updateProjectionMatrix(),t.updateMatrixWorld()}unit=.1;enter(e=!0){this.fill(),this.vp=0,this.hold=null,this.slid=!1,this.pan=14,this.to=-3,this.look(0),this.ui.classList.toggle(`nodock`,!e),this.ui.classList.add(`on`),this.labels()}fill(){this.on=!0,this.sel=this.moving=-1,this.ghost=null;let e=new Set(this.g.save.rooms.map(e=>e.slot));Et.forEach((t,n)=>{this.open[n]=+!!e.has(n),this.glow[n].w=e.has(n)?1.7:0}),this.carve(),this.dirty=!1;let t=T(this.g.colony.workers*7+3),n=s(this.g.colony.workers,4,30);this.ants=[];for(let e=0;e<n+this.g.colony.soldiers;e++){let r=new h_,i=e>=n;r.flat=!0,r.s=i?1.65:1.2,r.headS=i?1.34:1,r.hero=.45,r.tint.setScalar(1.35);let a=i?`roam`:e%10<5?`haul`:e%10<8&&this.at(`nursery`)?`nurse`:e%10<7?`haul`:`roam`,o={b:r,path:[],i:0,sp:a===`roam`?6+t()*5:11+t()*5,wait:a===`roam`?t()*3:t()*.5,job:a,load:0},s=this.pickRoom();if(r.c.copy(this.floor(s,(t()-.5)*1.6)),r.c.y+=o_*r.s,r.f.set(t()<.5?1:-1,0,.2).normalize(),r.snap(),this.ants.push(o),a!==`roam`&&e%4){let n=Et[4];o.load=a===`nurse`?2:e%2?1:0,o.load&&r.c.set(o.load===1?0:n.x,o.load===1?33:n.y,-3.5),this.route(o),o.i=Math.floor(t()*Math.max(1,o.path.length-1)),r.c.copy(o.path[o.i]),r.c.y+=o_*r.s,r.snap(),o.wait=0}}this.piles()}get shifting(){return this.moving>=0}leave(){this.on=!1,this.ui.classList.remove(`on`)}pickRoom(){let e=this.rooms;return e[Math.floor(Math.random()*e.length)]}route(e){let t=[[0,13],[.6,22],[0,34]],n=e.b.c.y>24,r=this.rooms,i=-3.4-Math.random(),a=t=>{for(let[n,r]of t)e.path.push(K(n,r-.9,i))};e.path=[],e.i=0;let o=r.reduce((t,n)=>I(n.x-e.b.c.x,n.y-e.b.c.y)<I(t.x-e.b.c.x,t.y-e.b.c.y)?n:t),s=r.find(t=>t.slot===e.rush);e.rush=void 0;let c=!s&&e.job===`haul`&&!e.load,l=s??(e.job===`haul`?this.at(`granary`):e.job===`nurse`?this.at(e.load?`nursery`:`queen`):null)??this.pickRoom();c?n||(a([...o.path].reverse()),a(t)):(n?(a([...t].reverse()),a(l.path)):o.slot!==l.slot&&(a([...o.path].reverse()),a(l.path)),e.path.push(this.floor(l,e.job===`nurse`&&!e.load?.62:(Math.random()-.5)*1.7)))}arrive(e){if(e.wait=e.job===`roam`?1+Math.random()*4:.25+Math.random()*.5,e.job===`haul`)e.load=+(e.b.c.y>24);else if(e.job===`nurse`){let t=Et[(this.at(`queen`)??this.rooms[0]).slot];e.load=!e.load&&I(e.b.c.x-t.x,e.b.c.y-t.y)<16?2:0}}was={};fresh(e,t){return this.was[e]!==t&&(this.was[e]=t,!0)}labels(){let e=this.g,t=e.save,n=e.rank,r=[];if(Et.forEach((e,a)=>{let o=t.rooms.find(e=>e.slot===a),s=!o&&e.need>n,c=!o&&!s&&ei(t).some(e=>t.food>=oa[e].cost[0]);this.moving>=0&&(s||a===4||a===this.moving)||r.push([a,`tag `+(o?`own`:s?`shut`:`slot`)+(c||this.moving>=0&&!o?` can`:``)+(a===this.sel?` sel`:``),o?oa[o.id].name:s?`還沒開放`:`空位`,o?oa[o.id].icon+(oa[o.id].cost.length?ur(o.lv,3):``):s?i.lock:this.moving>=0?i.move:i.plus])}),this.fresh(`tags`,JSON.stringify(r))){this.ui.querySelectorAll(`.tag`).forEach(e=>e.remove());for(let[e,t,n,i]of r){let r=document.createElement(`button`);r.className=t,r.dataset.s=String(e),r.setAttribute(`aria-label`,n),r.innerHTML=i,this.ui.appendChild(r)}this.tags=[]}let a=(e,t)=>{this.fresh(e,t)&&(this.ui.querySelector(e).innerHTML=t)};a(`h3 b`,ia[n].name),a(`small`,`${i.food}${Math.floor(t.food)}${i.ant}${e.colony.workers}／${e.cap}`+(e.colony.soldiers||e.soldierCap?`${i.soldier}${e.colony.soldiers}／${e.soldierCap}`:``)),a(`.pairs`,this.moving>=0?``:Sr.filter(e=>ln(t,e.id)).map(e=>`<span>${oa[e.a].icon}${oa[e.b].icon}<em>${e.gain}</em></span>`).join(``));let o=this.sheet();o!==null&&a(`.side`,o),this.place()}sheet(){let e=this.side,t=this.g.save,n=this.sel;if(e.classList.toggle(`on`,n>=0&&this.moving<0),e.classList.toggle(`left`,n>=0&&Et[n].x>0),n<0||this.moving>=0)return null;let r=t.rooms.find(e=>e.slot===n),a=(e,n,r,a,o)=>`<button data-do="${e}" data-r="${n}" class="${o>t.food?`no`:`ok`}" aria-label="${oa[n].name}">${e===`dig`?oa[n].icon:i.up}<span>${r}<small>${a}</small></span>${o?`<em>${i.food}${o}</em>`:``}</button>`;if(!r)return ei(t).map(e=>a(`dig`,e,oa[e].name,oa[e].gain[0],oa[e].cost[0])).join(``)||i.ok;let o=oa[r.id],s=o.cost[r.lv],c=Sr.filter(e=>e.a===r.id||e.b===r.id);return`<h4>${o.icon}${o.name}<small>${o.gain[r.lv-1]??``}</small></h4>`+(s?a(`up`,r.id,ur(r.lv+1,3),o.gain[r.lv],s):``)+c.map(e=>`<p class="${ln(t,e.id)?`on`:``}">${oa[e.a].icon}${oa[e.b].icon}${i.to}${e.gain}</p>`).join(``)+(r.id===`queen`?``:`<button data-do="move" data-r="${r.id}" aria-label="搬到別的位置">${i.move}</button>`)}tap(e){let t=this.g.save;if(this.g.audio.play(`ui`),this.moving>=0){let n=t.rooms.find(e=>e.slot===this.moving),r=t.rooms.find(t=>t.slot===e);n.slot=e,r?r.slot=this.moving:(this.open[this.moving]=0,this.open[e]=.02),this.moving=-1,this.sel=e,this.dirty=!0,this.g.audio.play(`dig`),this.g.onDig(n.id,!1),this.piles(),this.labels()}else Et[e].need>this.g.rank&&!t.rooms.some(t=>t.slot===e)?this.g.hud.toast(i.lock+i.food,`${Math.floor(t.total)}／${ia[Et[e].need].at}`,``,2):(this.sel=this.sel===e?-1:e,this.labels())}act(e,t){let n=this.g.save,r=n.rooms.find(e=>e.id===t);if(e===`move`){this.moving=this.sel,this.labels();return}let a=oa[t].cost[r?.lv??0];if(n.food<a){this.g.hud.toast(i.food,`−${Math.ceil(a-n.food)}`,`warn`,1.6);return}if(n.food-=a,r)r.lv++;else{n.rooms.push({id:t,slot:this.sel,lv:1}),this.open[this.sel]=Math.max(.02,this.open[this.sel]*.98),this.dirty=!0;let e=this.sel;this.ants.slice(0,7).forEach(t=>{t.rush=e,t.load=0,t.wait=0,t.path=[]})}this.glow[r?r.slot:this.sel].w=r?5:6.5;let o=Sr.filter(e=>(e.a===t||e.b===t)&&ln(n,e.id));this.g.audio.play(`dig`),this.g.buzz(20),this.g.hud.toast(oa[t].icon+(r?``:o.length?i.plus+o[0].gain:``),r?`${r.lv}`:``,`good`,2),this.g.onDig(t,!r),this.labels()}head=60;tags=[];at0=NaN;viewW=0;viewH=0;ghostSlot=-1;place(){let e=Math.round(this.pan*100),t=this.ghost?.slot??-1,n=this.viewW!==innerWidth||this.viewH!==innerHeight;if(!n&&this.tags.length&&e===this.at0&&this.ghostSlot===t)return;(!this.tags.length||n)&&(this.head=this.ui.querySelector(`h3`).getBoundingClientRect().bottom,this.tags=[...this.ui.querySelectorAll(`.tag`)].map(e=>({e,slot:+e.dataset.s,R:Et[+e.dataset.s],own:e.classList.contains(`own`),w:e.offsetWidth/2,h:e.offsetHeight/2,x:NaN,y:NaN,off:e.classList.contains(`off`)}))),this.at0=e,this.viewW=innerWidth,this.viewH=innerHeight,this.ghostSlot=t;let r=this.g.input;for(let e of this.tags){let t=e.R,n=e.own||this.ghost?.slot===e.slot;i3.set(t.x,n?t.y+t.ry+1.8:t.y,0).project(this.cam);let i=(i3.x*.5+.5)*innerWidth,a=Math.max(this.head,i+e.w>innerWidth-r.right-62?r.top+60:0)+e.h+4,o=(-i3.y*.5+.5)*innerHeight;o<a&&(o=Math.max(a,n?(-i3.set(t.x,t.y-t.ry-1.8,0).project(this.cam).y*.5+.5)*innerHeight:o));let s=innerHeight-r.bottom-e.h-(i+e.w>innerWidth-r.right-182?62:0);o=Math.min(s,o);let c=1/0,l=o;for(let t=a;t<=s;t+=2){if(Math.abs(t-o)>=c)continue;let n=!0;for(let r of this.tags){if(r===e)break;if(!r.off&&Math.abs(r.x-i)<e.w+r.w+2&&Math.abs(r.y-t)<e.h+r.h+2){n=!1;break}}n&&(c=Math.abs(t-o),l=t)}let u=i<r.left+e.w||i>innerWidth-r.right-e.w||!Number.isFinite(c);u!==e.off&&(e.off=u,e.e.classList.toggle(`off`,u)),!u&&(Math.abs(e.x-i)>=.1||e.y!==l)&&(e.x=i,e.y=l,e.e.style.transform=`translate(-50%,-50%) translate(${i.toFixed(1)}px,${l}px)`)}}furnish(e){let t=new C,n=new Se,r=new _r,i=K(),a=new q,o=T(21),s=0;for(let{id:c,slot:l,lv:u}of e){let e=Et[l],d=(c,l,u,d,f,p,m)=>{if(s>=130)return;let h=e.y-e.ry*.62*Math.sqrt(1-c*c*.4)+l;this.props.setMatrixAt(s,t.compose(K(e.x+c*e.rx*.74,h,u),n.setFromEuler(r.set(o()*.5,o()*6,o()*.5-.25)),i.set(d,f,p))),this.props.setColorAt(s++,a.setRGB(...m))};if(c===`garden`)for(let e=0;e<20+u*6;e++){let e=o()*1.7-.85,t=.45+o()*.5,n=o();d(e,.35+o()*1.7*(1-e*e),-5+o()*3,t,t*.85,t,n<.3?[.3,.42,.12]:[.92,.9,.74])}if(c===`scent`)for(let e=0;e<8+u*3;e++){let e=o()*1.6-.8,t=.5+o()*.55;d(e,t*.75,-4.8+o()*2.8,t,t*.9,t,[2.4,1.05,.18])}if(c===`barracks`)for(let e=0;e<6+u*2;e++)d((e%6/5-.5)*1.6,.75+Math.floor(e/6)*1.15,-4.6+o()*1.2,.72,.72,1.55,[.86,.62,.36]);if(c===`honey`)for(let t=0;t<5+u*3;t++){let n=(t+.5)/(5+u*3)*1.7-.85,r=.62+o()*.3,i=-4.6+o()*2.4,a=e.ry*1.2*Math.sqrt(1-n*n*.6)-.5;d(n,a,i,.24,.5,.24,[.3,.14,.06]),d(n,a-.45-r*.8,i,r,r*1.05,r,[2.7,1.3,.2])}if(c===`track`)for(let e=0;e<16+u*4;e++){let e=o()*1.8-.9,t=.45+o()*.5,n=.5+o()*.4;d(e,t*.3,-5+o()*3.6,t,t*.55,t*1.2,[n,n*.97,n*.9])}}this.props.count=s,this.props.instanceMatrix.needsUpdate=!0,this.props.instanceColor.needsUpdate=!0}preview(e){let t=this.g.save,n=this.sel,r=n>=0&&this.moving<0&&!t.rooms.some(e=>e.slot===n),i=r?ei(t).sort((e,n)=>+(oa[e].cost[0]>t.food)-(oa[n].cost[0]>t.food)):[];this.gt=r&&this.ghost?.slot===n?this.gt+e:0;let a=i.length?i[Math.floor(this.gt/3)%i.length]:null;(a!==(this.ghost?.id??null)||a&&this.ghost.slot!==n)&&(this.ghost=a?{slot:n,id:a}:null,this.side.querySelectorAll(`[data-r]`).forEach(e=>e.classList.toggle(`show`,!!a&&e.dataset.r===a)),this.piles())}piles(){this.furnish([...this.g.save.rooms,...this.ghost?[{...this.ghost,lv:1}]:[]]);let e=this.ghost?.id===`nursery`?{...Et[this.ghost.slot],lv:1}:null,t=new C,n=new Se,r=new _r,i=K(),a=T(9),o=Math.min(70,Math.floor(this.g.save.food)),s=this.at(`granary`)??Et[0];for(let e=0;e<o;e++){let o=Math.floor(e/14),c=s.x+(e%14/13-.5)*(s.rx*1.5-o*2.4)+a()-.5,l=-4.5+e*7%5*.8;this.seeds.setMatrixAt(e,t.compose(K(c,s.y-s.ry*.62+.4+o*1+a()*.3,l),n.setFromEuler(r.set(a()-.5,a()*6,a()-.5)),i.setScalar(.62)))}this.seeds.count=o,this.seeds.instanceMatrix.needsUpdate=!0;let c=0,l=(e,o,s,l,u)=>{c<90&&this.eggs.setMatrixAt(c++,t.compose(K(e,o,s),n.setFromEuler(r.set(a()*3,a()*3,.4)),i.set(l,l,u)))},u=Math.min(30,5+Math.floor(this.g.eggs)*3+this.laid);for(let e=0;e<u;e++){let t=Math.sqrt(e)*.62,n=e*2.4;l(8.6+Math.cos(n)*t,-16.6+Math.max(0,1.5-t*.6)*(.4+a()*.6),-3+Math.sin(n)*t,.32,.55)}let d=this.at(`nursery`)??e;if(d)for(let e=0;e<16+d.lv*6;e++)l(d.x+(a()-.5)*d.rx*1.24,d.y-d.ry*.56+a()*.6,-4+a()*2.6,.48+a()*.2,1.1+a()*.4);this.eggs.count=c,this.eggs.instanceMatrix.needsUpdate=!0}update(e){this.t+=e,cm.uHero.value=0,cm.uTime.value+=e,this.preview(e),Et.forEach((t,n)=>{let r=this.g.save.rooms.some(e=>e.slot===n),i=this.ghost?.slot===n,a=this.glow[n],o=this.open[n];r?o<1&&(this.open[n]=Math.min(1,o+e/1.8),this.dirty=!0):o!==(i?.97:0)&&(this.open[n]=i?.97:0,this.dirty=!0),a.w<0&&!i&&(a.w=0),a.w=L(a.w,r?1.7:i?-2.6-.8*Math.sin(this.t*3.4):0,G(r?1.1:6,e))}),this.dirty&&(this.carve(),this.dirty=!1,this.piles()),this.layT-=e,this.layT<0&&(this.layT=3.4,this.g.eggs>0&&this.laid<12&&(this.laid++,this.piles(),this.g.audio.play(`hatch`,.4)));for(let e of this.loads)e.count=0;this.r.begin();let t=this.queen;t.t+=e,t.gasterP=.08*Math.sin(this.t*1.6)-.05,t.lift=.05*Math.sin(this.t*1.6),t.basis(),this.r.push(t,0),this.ants.forEach((t,n)=>{let r=t.b;t.wait-=e;let i=t.path[t.i];if(t.wait>0||!i)r.vel.multiplyScalar(.8),r.turn=0,!i&&t.wait<=0&&this.route(t);else{let n=o3.set(i.x-r.c.x,i.y+o_*r.s*.9-r.c.y,i.z-r.c.z),a=n.length();if(a<.7)t.i++,t.i>=t.path.length&&this.arrive(t);else{n.divideScalar(a);let i=s3.set(-n.y,n.x,0).multiplyScalar(n.x<0?-1:1);i.lengthSq()<.02&&i.set(0,1,0),Math.abs(n.x)<.35&&i.set(n.y>0?-.9:.9,.25,.4),r.n.lerp(i.normalize(),G(6,e)).normalize(),r.f.lerp(n,G(8,e)),r.f.addScaledVector(r.n,-r.f.dot(r.n)).normalize(),r.vel.copy(n).multiplyScalar(t.sp),r.c.addScaledVector(r.vel,e)}}if(r.basis(),r.gait(e),this.r.push(r,n<5?1:2),t.load){let e=this.loads[t.load-1],n=e.count++;n3.setFromUnitVectors(r3,i3.crossVectors(r.n,r.f).normalize()),e.setMatrixAt(n,c3.compose(i3.copy(r.c).addScaledVector(r.f,3.5*r.s).addScaledVector(r.n,.1),n3,t.load===1?a3.set(.72,.72,.72):a3.set(.42,.42,.75)))}});for(let e of this.loads)e.instanceMatrix.needsUpdate=!0;this.r.end(),this.look(e),this.place()}},u3=(e,t)=>e.food.byTag(t),d3=e=>t=>u3(t,e)?.c??null,f3=()=>J,p3=e=>e.player.carry,Q=e=>e.player.b.c,m3=(e,t,n)=>{let r=u3(e,t);return!!r&&r.c.distanceTo(Q(e))<n},h3=(e,t,n=60)=>e.trails.list.some(r=>r.linked&&!r.rec&&e.trails.nearest(r,t).d<n),g3=e=>e.nodes.some(e=>Er.some(t=>I(e.p.x-t.x,e.p.z-t.z)<t.r-2)),_3=(e,t)=>{let n=u3(e,t);return!!n&&e.trails.list.some(t=>t.linked&&!t.rec&&!g3(t)&&e.trails.nearest(t,n.c).d<60)},v3=(e,t,n,r=60)=>{if(e.input.phero||e.input.helpTrail)return e.coach.close=!0,J;let i=e.trails.loose(t,r),a=i??t,o=a.distanceTo(Q(e)),s=i?26:n;return e.coach.close=o<(e.coach.close?s+(i?20:34):s),e.coach.close?J:a},y3=e=>{let t=t=>{let n=u3(t,e);return n?v3(t,n.c,n.def.r+22):J};return{at:t,hint:e=>e.input.phero||t(e)===J?`phero`:null}},b3=(e,t)=>{let n=u3(e,t);if(!n)return[i.nest];let r=e.food.count(n),a=F(n.kind);return n.dry?[a+i.to+i.bridge]:n.stuck>1.2?[a+i.sides,``,!0]:r<e.food.need(n)?[a,`${r}／${e.food.need(n)}`]:[a+i.to+i.nest]},x3=e=>[F(e)+i.to+i.nest],S3=e=>`${Math.floor(Math.max(0,e)/60)}:${String(Math.floor(Math.max(0,e)%60)).padStart(2,`0`)}`,C3=e=>[i.clock+S3(e),t=>t.clock<=e],w3=e=>[i.ant+(e?`≤${e}`:i.heart),t=>t.losses<=e],T3=[i.ok,()=>!0],E3=e=>e.colony.followers<3&&!e.colony.ants.some(e=>e.side===0&&(e.st===`latch`||e.st===`attack`||e.st===`fall`))&&e.colony.ownCount>5,e6=e=>({show:e=>[F(`spider`),(e=>e>=99?``:`<i class="hb"><u style="width:${Math.max(4,Math.ceil(e/5)*5)}%"></u></i>`)(e.spider.hp),[`warn`,`aim`].includes(e.spider.st)],at:e=>e.spider.active?e.spider.c:null,hint:e=>e.spider.st===`warn`?`rally`:e.spider.st===`aim`?`dodge`:e.spider.st===`hide`||e.spider.c.distanceTo(Q(e))>95?null:E3(e)&&e.spider.st===`stalk`?`rally`:e.colony.followers&&!e.colony.ants.some(e=>e.st===`latch`||e.st===`attack`&&e.side===0)&&e.spider.st!==`grab`?`bite`:null,done:e=>!e.spider.active,leave:e}),t6=()=>({show:e=>{let t=e.beetle;return t.st===`flip`?[F(`flip`)+i.jaw]:t.st===`wind`||t.st===`charge`?[F(`beetle`)+i.sides,``,!0]:t.st===`roam`?[F(`beetle`)]:[F(`beetle`)+i.to+i.wall]},at:e=>{let t=e.beetle;return t.active?t.st===`flip`||t.st===`roam`?t.c:e.wallNear(Q(e)):null},hint:e=>e.beetle.st===`flip`&&!e.colony.ants.some(e=>e.st===`latch`)?`bite`:e.beetle.st===`wind`?`dodge`:E3(e)&&e.beetle.st!==`charge`?`rally`:null,done:e=>!e.beetle.active}),n6=e=>{let t=K(),n=e=>_a.narrow.reduce((t,n)=>I(t.x-Q(e).x,t.z-Q(e).z)<I(n.x-Q(e).x,n.z-Q(e).z)?t:n),r=e=>Ei(Q(e).x,Q(e).z)>0&&B(Q(e).x,Q(e).z)>2,a=t=>{let n=u3(t,e);return!!n&&Ei(n.c.x,n.c.z)>0},o=e=>Math.max(0,e.bridge.need(n(e).z)-e.colony.followers),s=e=>{let r=n(e),i=Ei(Q(e).x,Q(e).z);return t.set(sa.cx(r.z)+i*(sa.hw(r.z)+5),1,r.z)},c=e=>e.bridge.st===`none`&&!r(e)&&a(e);return[{show:e=>o(e)?[i.ant,`${e.colony.followers}／${e.bridge.need(n(e).z)}`]:[i.bridge],at:e=>o(e)?J:s(e),hint:e=>o(e)&&I(Q(e).x,Q(e).z)<70?`rally`:e.bridge.ready?`bite`:null,done:t=>t.bridge.st!==`none`||!u3(t,e)},{redo:()=>!0,show:e=>e.bridge.st===`build`?[F(`bridge`),`…`]:[F(`bridge`)+i.to],at:e=>e.bridge.st===`on`?e.bridge.b:e.bridge.a,rest:e=>e.bridge.st===`build`,back:c,done:t=>r(t)||!u3(t,e)},{redo:a,back:c,show:t=>b3(t,e),at:t=>{let n=u3(t,e);return n?.dry&&t.bridge.st===`none`?o(t)&&!t.bridge.ready?n.c:s(t):n?.c??null},hint:t=>{let n=u3(t,e);return n?.dry&&t.bridge.st===`none`?t.bridge.ready?`bite`:o(t)?`rally`:null:n&&!t.player.grip&&n.c.distanceTo(Q(t))<n.def.r+14?`bite`:null},done:t=>!u3(t,e)}]},r6=[{id:`m1`,name:`第一口食物`,pic:`seed`,map:`yard`,sky:`clear`,par:120,stars:[T3,C3(120),[i.heart,e=>e.hurts===0]],setup:e=>{e.food.add(`seed`,lr.seed.x,lr.seed.z,`seed`);let t=di.pts[6],n=di.rs[6];e.food.add(`dew`,t.x+(n+1.1),t.z,`dew`,t.y)},steps:[{show:[F(`seed`)],at:d3(`seed`),done:e=>!u3(e,`seed`)||m3(e,`seed`,13)},{show:[F(`seed`)],at:d3(`seed`),hint:()=>`bite`,done:e=>p3(e)?.tag===`seed`||!u3(e,`seed`)},{show:x3(`seed`),at:e=>p3(e)?f3():d3(`seed`)(e),done:e=>!u3(e,`seed`)},{show:[F(`dew`)+i.up],at:d3(`dew`),hint:e=>!e.player.climbing&&u3(e,`dew`)&&I(u3(e,`dew`).c.x-Q(e).x,u3(e,`dew`).c.z-Q(e).z)<30||m3(e,`dew`,9)?`bite`:null,done:e=>p3(e)?.tag===`dew`||!u3(e,`dew`)},{show:x3(`dew`),at:e=>p3(e)?f3():d3(`dew`)(e),hint:e=>e.player.alt>14&&p3(e)?`bite`:null,done:e=>!u3(e,`dew`)}]},{id:`m2`,name:`一起扛回家`,pic:`leg`,map:`yard`,sky:`clear`,par:130,stars:[T3,C3(130),[i.heave+`×4`,e=>e.rhythm.best>=4]],setup:e=>{let t=e.food.add(`leg`,lr.leg.x,lr.leg.z,`leg`);t.yaw=.6},steps:[{show:[F(`leg`)],at:d3(`leg`),done:e=>!u3(e,`leg`)||m3(e,`leg`,26)},{show:[i.phero+i.to+i.nest],...y3(`leg`),done:e=>!u3(e,`leg`)||h3(e,u3(e,`leg`).c)},{redo:()=>!0,show:e=>b3(e,`leg`),at:d3(`leg`),done:e=>!u3(e,`leg`)}]},{id:`m3`,name:`繞開流沙`,pic:`cookie`,map:`yard`,sky:`clear`,par:210,stars:[T3,C3(210),w3(1)],setup:e=>{let t=e.food.add(`cookie`,lr.cookie.x,lr.cookie.z,`cookie`);t.locked=!0,e.colony.rivals(lr.cookie.x,lr.cookie.z,4,t)},steps:[{show:e=>[i.ant,`${e.colony.followers}／${Math.min(6,e.colony.ownCount)}`],at:f3,hint:()=>`rally`,done:e=>e.colony.followers>=Math.min(6,e.colony.ownCount)},{show:[F(`cookie`)],at:d3(`cookie`),done:e=>m3(e,`cookie`,62)},{show:e=>[F(`rival`),`${e.colony.ants.filter(e=>e.side===1&&e.alive).length}`],at:e=>e.colony.ants.find(e=>e.side===1&&e.alive)?.b.c??null,hint:e=>e.colony.ants.some(e=>e.side===0&&e.st===`attack`)?null:e.colony.followers?`bite`:`rally`,done:e=>!e.colony.ants.some(e=>e.side===1&&e.alive),leave:e=>{let t=u3(e,`cookie`);t&&(t.locked=!1)}},{show:e=>e.trails.list.some(e=>e.linked&&!e.rec&&g3(e))&&!_3(e,`cookie`)?[F(`antlion`)+i.no,``,!0]:[i.phero+i.to+i.nest],...y3(`cookie`),done:e=>!u3(e,`cookie`)||_3(e,`cookie`),leave:e=>{e.trails.list=e.trails.list.filter(e=>e.rec||!g3(e))}},{redo:()=>!0,show:e=>b3(e,`cookie`),at:d3(`cookie`),done:e=>!u3(e,`cookie`)}]},{id:`m4`,name:`雨前決戰`,pic:`spider`,map:`yard`,sky:`clear`,par:270,stars:[T3,C3(270),w3(4)],setup:e=>{e.stormTo=.55;let t=e.food.add(`berry`,lr.berry.x,lr.berry.z,`berry`);t.locked=!0,e.spider.spawn()},steps:[{show:e=>[i.ant,`${e.colony.followers}／${Math.min(10,e.colony.ownCount)}`],at:f3,hint:()=>`rally`,done:e=>e.colony.followers>=Math.min(10,e.colony.ownCount)},{show:[F(`berry`)],at:d3(`berry`),done:e=>e.spider.st!==`hide`||!e.spider.active},e6(e=>{let t=u3(e,`berry`);t&&(t.locked=!1),e.startRain()}),{show:e=>[b3(e,`berry`)[0]+i.rain,S3(e.rainT),e.rainT<30],at:d3(`berry`),hint:e=>{let t=u3(e,`berry`);return t&&e.food.count(t)<4&&!e.player.grip&&t.c.distanceTo(Q(e))<24?`bite`:null},done:e=>!u3(e,`berry`)}]}],i6=[{id:`k1`,name:`牆縫後面`,pic:`sugar`,map:`kitchen`,sky:`knight`,par:200,stars:[T3,C3(200),[i.bridge+`×1`,e=>e.bridges<=1]],setup:e=>{e.food.add(`sugar`,_a.sugar.x,_a.sugar.z,`sugar`)},steps:[{show:[F(`sugar`)],at:d3(`sugar`),done:e=>B(Q(e).x,Q(e).z)<16||m3(e,`sugar`,40)},...n6(`sugar`)]},{id:`k2`,name:`會走路的房子`,pic:`robot`,map:`kitchen`,sky:`kmorning`,par:190,stars:[T3,C3(190),[F(`robot`)+`≤2`,e=>e.robot.caught<=2]],setup:e=>{e.food.add(`cheese`,_a.cheese.x,_a.cheese.z,`cheese`),e.robot.start(9,24,[0,1])},steps:[{show:[F(`cheese`)],at:d3(`cheese`),done:e=>e.robot.st!==`idle`||m3(e,`cheese`,24)},{show:e=>e.robot.danger(Q(e).x,Q(e).z,6)?[F(`robot`)+i.to+i.wall,``,!0]:[F(`robot`)],at:e=>e.robot.danger(Q(e).x,Q(e).z,6)?e.robot.haven(Q(e),y6):e.robot.c,rest:e=>!e.robot.danger(Q(e).x,Q(e).z,6),done:e=>e.robot.sweeps>=1},{show:e=>e.robot.danger(Q(e).x,Q(e).z,6)?[F(`robot`)+i.to+i.wall,``,!0]:b3(e,`cheese`),at:e=>e.robot.danger(Q(e).x,Q(e).z,6)?e.robot.haven(Q(e),y6):d3(`cheese`)(e),hint:e=>e.robot.st===`warn`&&e.colony.followers<3&&e.colony.ants.some(e=>e.busy)||e.colony.followers<5&&I(Q(e).x,Q(e).z)<60&&!e.food.count(u3(e,`cheese`))?`rally`:null,done:e=>!u3(e,`cheese`)}]},{id:`k3`,name:`咬不動的背甲`,pic:`beetle`,map:`kitchen`,sky:`knight`,par:240,stars:[T3,C3(240),w3(4)],setup:e=>{e.beetle.spawn(_a.beetle.x,_a.beetle.z)},steps:[{show:e=>[i.ant,`${e.colony.followers}／${Math.min(10,e.colony.ownCount)}`],at:f3,hint:()=>`rally`,done:e=>e.colony.followers>=Math.min(10,e.colony.ownCount)||!e.beetle.active},t6(),{show:e=>b3(e,`beetle`),at:d3(`beetle`),hint:e=>{let t=u3(e,`beetle`);return t&&e.food.count(t)<4&&!e.player.grip&&t.c.distanceTo(Q(e))<30?`bite`:null},done:e=>!u3(e,`beetle`)}]}],a6=e=>e.food.items.filter(e=>e.kind===`petal`&&!e.done),o6=()=>({show:e=>{let t=e.player.grip,n=t?e.food.count(t):0;return t&&n<e.food.need(t)?[F(`petal`)+i.ant,`${n}／${e.food.need(t)}`]:[F(`petal`)+i.to+i.bridge,ur(e.pot.raft,3)]},at:e=>{if(e.player.grip)return k.dock;let t=Q(e);return a6(e).filter(t=>e.food.count(t)<e.food.need(t)).sort((e,n)=>e.c.distanceTo(t)-n.c.distanceTo(t))[0]?.c??(e.pot.raft<3?a6(e)[0]?.c??k.dock:null)},hint:e=>{if(e.player.grip)return null;let t=Q(e);return a6(e).some(n=>n.c.distanceTo(t)<n.def.r+14&&e.food.count(n)<e.food.need(n))?`bite`:e.colony.followers<5&&I(t.x,t.z)<60?`rally`:null},done:e=>e.pot.raft>=3&&!!sa.bridges.length}),s6=e=>({show:t=>{let n=t.pot,r=n.ladies;if(n.retryWave)return[i.heave+(t.coach.passed(`beat`)?``:`×2`)+i.to+F(`lady`)+`×1`,n.soon?i.clock+n.soon:``,!0];let a=Math.min(e,n.wave)+`／`+e+` 波`;return[F(`lady`)+(r.out?i.ok:`×1`),(n.soon?i.clock+n.soon+`　`:``)+a,r.list.some(e=>e.st===`eat`)]},at:e=>e.pot.dance?e.pot.ladies.first().b.c:N[e.pot.raidPad].c,rest:e=>!e.pot.dance&&e.herd.under(Q(e),-8)===e.pot.raidPad,done:t=>t.pot.left?!1:t.pot.ladies.out&&t.coach.passed(`beat`)?!0:(t.herd.alive||t.herd.put(1,5),t.pot.raid(1,[1],2),t.pot.wave=e,t.pot.retryWave=!0,!1)}),c6=e=>e.herd.near(Q(e),1/0,e=>e.milk>=1&&e.pad>=0&&e.fear<=0),l6=(e,t=`dew`)=>({show:n=>[n.herd.carrying?F(`aphid`)+i.to+i.leaf:F(t)+(n.herd.cur||c6(n)?``:i.clock),`${Math.min(e,n.herd.honey-n.pot.mark)}／${e}`],at:e=>(e.herd.goal=-1,e.herd.carrying?N[e.herd.fresh()].c:e.herd.cur?e.herd.cur.p:c6(e)?.p??e.herd.near(Q(e),1/0,e=>e.pad>=0)?.p??N[e.herd.fresh()].c),hint:e=>e.herd.carrying?e.pot.icon()===`put`?`bite`:null:e.herd.cur||e.herd.ripe()?`hold`:null,done:t=>t.herd.honey-t.pot.mark>=e&&t.coach.passed(`milk`)}),u6=()=>({show:e=>[F(`aphid`)+i.to+i.leaf,ur(e.herd.on(1),6),e.herd.on(0)>0&&!e.herd.carrying&&e.herd.under(Q(e))===0],at:e=>(e.herd.goal=1,e.herd.carrying?N[1].c:e.herd.near(Q(e),500,e=>e.pad!==1)?.p??N[1].c),hint:e=>e.herd.carrying?e.herd.dropPad()===1?`bite`:null:e.herd.move()?`bite`:null,done:e=>e.herd.on(1)>=6&&!e.herd.carrying&&(e.coach.passed(`move`)||e.herd.on(1)===e.herd.alive),leave:e=>{e.pot.mark=e.herd.honey}}),d6=[`rally`,`bite`,`bite`,`bite`,`rally`,`bite`,`rally`,`bite`,`rally`,`rally`,`bite`,`rally`,`bite`,`bite`,`bite`],f6=[120,146,172].map(e=>K(e,1,k.dock.z)),p6=d6.map((e,t)=>{let n=t<3?0:t<8?1:2,r=[3,8,15][n];return{show:[d6.slice(t,Math.min(t+2,r)).map(e=>e===`rally`?i.rally:i.bridge).join(i.to),ur(n,3)],at:()=>f6[n],hint:()=>e,done:e=>e.wave>t&&(t<d6.length-1||e.pot.joined)}}),m6=[{id:`b1`,name:`花瓣浮橋`,pic:`petal`,map:`pot`,sky:`brain`,par:240,stars:[T3,C3(240),[i.rain+`≤6`,e=>e.pot.rain.hits<=6]],setup:e=>{k.petals.forEach((t,n)=>{e.food.add(`petal`,t.x,t.z,`petal`+n)}),e.pot.rain.on=1,e.food.add(`dew`,k.far.x+13,k.far.z+3,`dew`),e.herd.put(0,5)},steps:[o6(),{show:[F(`raft`)+i.to],at:()=>k.far,done:e=>Ei(Q(e).x,Q(e).z)>0&&B(Q(e).x,Q(e).z)>4||!u3(e,`dew`),leave:e=>{e.pot.rain.on=.6}},{show:[F(`dew`)],at:d3(`dew`),hint:e=>m3(e,`dew`,14)?`bite`:null,done:e=>p3(e)?.tag===`dew`||!u3(e,`dew`)},{show:x3(`dew`),at:e=>p3(e)?f3():d3(`dew`)(e),done:e=>!u3(e,`dew`)}]},{id:`b2`,name:`蜜露牧場`,pic:`aphid`,map:`pot`,sky:`bmorning`,par:200,stars:[T3,C3(180),[F(`dew`)+`×4`,e=>e.herd.best>=4]],setup:e=>{e.pot.build(3),e.herd.put(0,8),e.herd.wilt[0]=.4,e.herd.thirst=.4},steps:[{show:[F(`aphid`)],at:()=>N[0].c,done:e=>e.herd.under(Q(e),-4)===0},{...l6(8),leave:e=>{e.herd.wilt[0]=.78,e.pot.mark=e.herd.honey}},u6(),{redo:e=>e.herd.on(1)<6,...l6(16)}]},{id:`b3`,name:`踩翻瓢蟲`,pic:`lady`,map:`pot`,sky:`bnoon`,par:170,stars:[T3,[F(`aphid`)+`≥7`,e=>e.herd.alive>=7],[i.heave+`×4`,e=>e.rhythm.best>=4]],setup:e=>{e.pot.build(3),e.herd.put(1,10),e.herd.thirst=.2,e.pot.raid(1,[1,1,2],13)},steps:[{show:e=>[i.ant,`${e.colony.followers}／${Math.min(8,e.colony.ownCount)}`],at:f3,hint:()=>`rally`,done:e=>e.colony.followers>=Math.min(8,e.colony.ownCount)||e.pot.ladies.active},s6(3)]},{id:`b4`,name:`婚飛`,pic:`princess`,map:`pot`,sky:`bsunset`,par:170,stars:[T3,C3(170),[i.mote+`≥9`,e=>e.pot.flight.got>=9]],setup:e=>{e.pot.build(3),e.herd.put(1,8),e.pot.flight.start()},steps:[{show:[F(`princess`)+i.up],at:function(e){let t=Q(e),n=at.a,r=at.dir,i=I(r.x,r.z),a=t.x-n.x,o=t.y-n.y,s=t.z-n.z,c=a*r.x+o*r.y+s*r.z,l=(a*r.z-s*r.x)/i,u=Math.abs(l),d=(a*r.x+s*r.z)/i,f=Math.sign(l)||1,p=(e,t)=>y6.set(n.x+(r.x*e+r.z*t)/i,n.y,n.z+(r.z*e-r.x*t)/i);return u<14&&c>-4&&o>r.y*c-3||u<10&&d<2?at.b:d<-4?p(-12,0):u<20?p(d,f*28):p(-14,f*22)},hint:e=>e.pot.flight.top?`hold`:null,done:e=>e.pot.flight.st!==`walk`},{show:e=>[i.mote,`${e.pot.flight.got}／${v4}`],at:e=>e.pot.flight.target(y6),done:e=>e.pot.flight.st!==`fly`},{show:e=>e.pot.flight.st===`shed`?[i.wing,ur(4-e.pot.flight.left,4)]:[i.dig,`${Math.round(e.pot.flight.dug*100)}%`],at:()=>k.nest2,done:e=>e.pot.founded},{show:[i.nest+i.phero+i.nest],at:e=>h6(e),hint:e=>e.input.phero||h6(e)===J?`phero`:null,done:e=>e.pot.road}]},{id:`b5`,name:`守護蜜田`,pic:`lady`,map:`pot`,sky:`bsunset`,par:260,stars:[T3,C3(260),[F(`lady`)+i.jaw+`×0`,e=>!e.pot.ladies.eaten]],setup:e=>{e.pot.build(3),e.herd.put(0,10),e.herd.thirst=0},steps:[{show:[i.rally+i.ant],at:f3,hint:()=>`rally`,done:e=>e.colony.followers>0},{show:[F(`raft`)+i.to+F(`aphid`)],at:()=>N[0].c,done:e=>e.herd.under(Q(e),-4)===0},{...l6(24),leave:e=>{e.herd.wilt[0]=.78}},{...u6(),leave:e=>{e.herd.goal=-1,e.pot.raid(1,[1,1,2,1,2,2,1,2],8)}},{...s6(8),leave:e=>{e.herd.on(1)||e.herd.put(1,5),e.pot.mark=e.herd.honey}},l6(28)]},{id:`b6`,name:`花瓣拼橋`,pic:`raft`,map:`pot`,sky:`bsunset`,par:60,stars:[T3,C3(60),[i.no+` 0`,e=>!e.hurts]],setup:e=>e.player.spawn(k.dock.x-8,k.dock.z,1,0),steps:p6}],h6=e=>v3(e,k.nest2,26,46),g6=[r6,i6,m6],_6=[`yard`,`kitchen`,`pot`],v6=[`mission`,`ch2`,`ch3`],y6=K(),b6=[lr.leg,lr.cookie,lr.berry,K(-90,0,210),K(235,0,120),K(-60,0,-230)].map(e=>({x:e.x,z:e.z})),x6=[_a.sugar,_a.cheese,_a.nut,_a.jam,K(-150,0,300),K(330,0,170)].map(e=>({x:e.x,z:e.z})),S6={weave:[`bite`,`bridge`,()=>i.rally+i.to+i.bridge],turn:[`stick`,`wing`,()=>i.wing+i.sides],shed:[`tap`,`wing`,()=>i.wing],leap:[`bite`,`leap`,()=>i.up],call:[`bite`,`rally`,()=>i.rally+i.ant],side:[`dodge`,``,()=>i.sides],room:[`bite`,`dig`,()=>i.dig+i.nest],stick:[`stick`,``,()=>i.ant+i.to],look:[`look`,``,()=>i.eye+i.sides],bite:[`bite`,`jaw`,()=>i.jaw+F(`seed`)],home:[`bite`,`nest`,()=>F(`seed`)+i.to+i.nest],grip:[`bite`,`jaw`,()=>i.jaw+F(`leg`)],beat:[`beat`,`heave`,()=>i.heave+i.ant],rally:[`rally`,``,()=>i.rally+i.ant],phero:[`phero`,``,()=>i.phero+i.to+i.nest],fight:[`bite`,`jaw`,()=>i.jaw+F(`rival`)],dodge:[`dodge`,``,()=>F(`spider`)+i.sides],tap:[`tap`,`jaw`,()=>F(`spider`)+i.jaw],bridge:[`bite`,`bridge`,()=>i.bridge],milk:[`hold`,`stroke`,()=>F(`aphid`)+i.to+F(`dew`)],move:[`bite`,`jaw`,()=>F(`aphid`)+i.to+i.leaf],fly:[`hold`,`wing`,()=>F(`princess`)+i.up],dig:[`hold`,`dig`,()=>i.dig+i.nest],drop:[`drop`,``,()=>i.drop]},C6=Object.fromEntries(Object.keys(S6).map(e=>[e,`k:`+e])),w6=K(),T6=K(),E6=K(),eb=K(),tb=[`weave`,`call`,`tap`,`milk`,`shed`,`dig`,`drop`,`dodge`,`fly`,`turn`,`side`],nb=[`call`,`bite`,`grip`,`milk`,`move`,`fight`,`bridge`],rb=class{g;idle=0;wrong=0;op=``;gest=``;way=!1;lit=``;dx=0;dy=-1;auto=!1;rest=!1;n=0;since=0;gain=0;turned=0;turnT=9;away=0;d0=-1;at=K();to=K();has=!1;err=0;homed=0;dodgeAt=null;hurts=0;wet=!1;rainHits=0;rainStart=K();rainMoved=!1;dodged=!1;spun=0;was=``;okT=0;constructor(e){this.g=e}wait=0;replayed=!1;retry=0;assistT=0;weaveStep=-1;assistedOp=``;assistStep=-1;pressT=0;close=!1;assistN=0;helped=new Set;passed(e){return this.knows(e)||this.helped.has(e)}get helping(){return this.assistT>0}get offered(){return this.replayed&&this.wait>=20&&!!this.op&&!this.helping}restartWait(){this.wait=this.retry=0,this.replayed=!1}stopHelp(){if(!this.helping)return;let e=this.g;this.assistedOp===`phero`&&e.trails.cancelStroke(),this.assistedOp===`milk`&&e.herd.cancelStroke(),e.player.seek&&(e.player.seek=null),e.input.clearHelp(),this.assistT=0,this.assistedOp=``,this.restartWait()}assist(e){let t=this.g,n=t.input;if(n.take(`assist`)&&this.offered&&!t.player.dead&&(this.assistedOp=this.op,this.assistStep=t.step,this.assistN=n.n,this.assistT=this.op===`phero`?32:this.op===`fly`||this.op===`turn`?60:this.op===`stick`?12:5,this.pressT=0,this.g.hud.toast(i.hand+i.ant,``,`good`,1.4)),!this.helping)return;let r=this.assistedOp;r===`fly`&&this.assistStep===0&&t.step===1&&t.pot.flight.st===`fly`&&(this.assistStep=1),this.assistT<=e||t.step!==this.assistStep||n.n!==this.assistN||t.player.dead||this.op!==r&&(r!==`fly`&&r!==`turn`||t.pot.flight.st!==`fly`)&&!t.player.seek?this.stopHelp():(this.assistT-=e,this.pressT-=e,t.pot.flight.st===`fly`?n.helpMove=!0:r===`stick`||r===`phero`||r===`dodge`||r===`side`?(n.helpMove=!0,n.helpX=r===`side`||this.gest===`dodge`?1:this.dx,n.helpY=r===`side`||this.gest===`dodge`?0:-this.dy,n.helpTrail=r===`phero`&&I(t.player.b.c.x-J.x,t.player.b.c.z-J.z)>16):r===`look`?t.camAt=this.to:r===`milk`?n.helpHold=!t.herd.cur||t.herd.fill<a2[0]+.03:r===`dig`||r===`fly`?n.helpHold=!0:this.pressT<=0&&(r!==`beat`||t.rhythm.off<.18)&&(n.helpPress=r===`weave`?this.lit:r===`rally`||r===`drop`?r:`bite`,this.pressT=r===`tap`?.16:r===`beat`?.6:.45))}knows(e){return this.g.save.tips.includes(C6[e])}learn(e){this.helping?this.helped.add(e):(this.op===e&&(this.wrong=0,this.restartWait()),this.knows(e)||(this.g.save.tips.push(C6[e]),this.g.praise(this.op===e?this.shown:S6[e]?.[0]??``)))}shown=``;drum=!1;miss(e=1){this.wrong+=e,this.retry+=e}reset(){this.stopHelp(),this.weaveStep=-1,this.close=!1,this.helped.clear(),this.g.hud.flag(`assist`,`on`,!1),this.restartWait(),this.drum=!1,this.shown=``,this.turnT=9,this.spun=this.turned=this.okT=0,this.idle=this.wrong=this.since=this.gain=this.away=this.homed=0,this.op=this.gest=``,this.lit=``,this.d0=-1,this.has=this.auto=this.wet=this.way=!1,this.dodgeAt=null,this.was=``}get behind(){let[e,t]=this.g.input.move();return this.has&&this.knows(`look`)&&Math.abs(this.err)>.9&&I(e,t)>.35?this.to:null}aimOut={x:0,y:0};aim(e,t){let n=this.g.player,r=n.camF,i=n.b.n;return T6.crossVectors(r,i).normalize(),w6.copy(e).sub(n.b.c),n.climbing&&!n.b.fly&&!t&&(w6.y+=(n.on===-2&&w6.x*i.x+w6.z*i.z<0?1.4:-.9)*I(w6.x,w6.z)),P(w6,i),this.aimOut.x=w6.dot(T6),this.aimOut.y=w6.dot(r),this.aimOut}tick(e){let t=this.g,n=t.input,r=t.player,i=r.b.c,[a,o]=n.move(),s=I(a,o),c=t.pot.flight;if(this.idle=s>.25||n.n!==this.n||n.hold&&(this.op===`milk`||this.op===`fly`||this.op===`dig`)?0:this.idle+e,this.n=n.n,this.since+=e,this.turnT+=e,this.has&&!r.b.fly&&!r.dead&&!this.helping){let t=this.to.distanceTo(i),n=this.d0<0||this.at.distanceTo(this.to)>6?0:this.d0-t;this.d0=t,this.at.copy(this.to),s>.35&&!r.seek&&Math.abs(n)<4&&(n>0?(n>e&&this.op===`stick`&&this.restartWait(),this.gain+=n,this.away=Math.max(0,this.away-e*2)):this.op===`stick`&&s>.5&&!this.g.boss.active&&(this.away+=e,this.away>1.6&&(this.away=0,this.miss(2))),this.gain>18&&!this.knows(`stick`)&&this.learn(`stick`)),r.carry&&(r.seek?.home||s>.35&&!r.seek&&this.to.distanceToSquared(J)<4)?(this.homed+=Math.max(0,n),this.homed>8&&this.learn(`home`)):r.carry||(this.homed=0)}else this.d0=-1;if(n.dx&&this.has&&!this.helping){let e=n.dx*Math.sign(this.err);this.turned=Math.max(0,this.turned+Math.min(e,Math.abs(this.err))),e>0?this.turnT=0:this.op===`look`&&(this.away-=e)>.32&&(this.away=0,this.miss())}let l=t.boss.active?t.boss.st:``;if(l!==this.was&&(l===`aim`||l===`wind`?(this.dodged=!1,this.dodgeAt=i.clone(),this.hurts=t.hurts):this.dodgeAt&&l!==`leap`&&l!==`charge`&&(r.held>0||t.hurts>this.hurts||r.dead?this.miss():this.dodged&&this.dodgeAt.distanceTo(i)>10&&this.dodgeAt.distanceTo(t.boss.c)<95&&this.learn(`dodge`),this.dodgeAt=null),this.was=l),this.dodgeAt&&!this.helping&&s>.35&&!r.seek&&!r.b.fly&&(this.dodged=!0),c.st===`fly`){let t=c.err;!c.assisted&&!this.helping&&Math.abs(a)>.35&&Math.sign(a)===-Math.sign(t)&&(this.spun+=Math.abs(a)*2*e,this.spun>.5&&this.learn(`turn`))}else this.spun=0}guide(e,t,n,r){let i=this.g,a=i.player,o=a.b.c,s=i.input,c=i.pot,l=c.flight,u=i.herd,[d,f]=s.move(),p=I(d,f),m=``,h=``,g=!1,_=t,v=null,y=t?i.food.atPoint(t):null,b=t?t.distanceTo(o):0,x=!a.dead&&!a.b.fly,S=c.on&&!l.busy?c.rain.over(o.x,o.z,.1):null;if(a.held>0)m=h=`tap`,g=!0;else if(!a.dead){if(i.mission?.id===`b6`)i.wave===i.step&&(m=`weave`,h=e===`rally`?`rally`:`bite`,g=!0);else if(i.robot.on&&i.robot.danger(o.x,o.z,6))m=h=`stick`,g=!0,_=i.robot.haven(o,eb);else if(S)this.wet||(this.rainHits=c.rain.hits,this.rainStart.copy(o),this.rainMoved=!1),!this.helping&&p>.35&&!a.seek&&!a.b.fly&&(this.rainMoved=!0),m=`dodge`,h=`stick`,g=this.wet=!0,_=eb.set(o.x+(o.x-S.x||.1)*9,o.y,o.z+(o.z-S.z||.1)*9);else if(e===`dodge`)m=h=`dodge`,g=!0;else if(l.st===`fly`){let e=l.target(E6).y-o.y,t=l.err;g=!0,m=`fly`,Math.abs(t)>.6&&!this.knows(`turn`)?(m=`turn`,h=`stick`,v=[t>0?-1:1,0],Math.abs(d)>.35&&Math.sign(d)===v[0]&&(h=``)):e>6&&!s.hold?h=`hold`:e<-14&&s.hold?h=`release`:Math.abs(t)>.9&&(h=`stick`,v=[t>0?-1:1,0],Math.abs(d)>.35&&Math.sign(d)===v[0]&&(h=``)),this.knows(`fly`)&&this.knows(`turn`)&&this.idle<3&&l.lost<5&&(h=``)}else if(l.st===`walk`&&l.top)m=`fly`,h=`hold`;else if(l.st===`shed`)m=`shed`,h=`tap`;else if(l.st===`dig`)m=`dig`,h=s.hold?``:`hold`,g=!0;else if(c.dance)m=h=`beat`;else if(u.needsRelease&&s.hold)m=`milk`,h=`release`,g=!0;else if(u.cur)m=`milk`,h=u.fill<a2[0]?s.hold?``:`hold`:s.hold?`release`:``,g=!this.knows(`milk`)||s.hold&&u.fill>=a2[0]||this.shown===`hold`||this.shown===`release`&&this.gest===`release`;else if(u.carrying)u.dropPad()>=0?(m=`move`,h=`bite`):m=h=`stick`;else if(a.grip){let e=a.grip;e.dry||i.mission?.id===`m2`&&i.step<2?(m=h=`drop`,g=!0):e.stuck>1.2?(m=`side`,h=`dodge`,g=!0):i.rhythm.on?m=h=`beat`:i.food.count(e)<i.food.need(e)&&this.since>1.2?(m=`call`,h=`bite`):i.food.count(e)<i.food.need(e)&&(m=this.op===`call`?`call`:`side`)}else e===`phero`||(s.phero||s.helpTrail)&&!l.busy&&i.trails.cur?m=h=`phero`:a.carry?(m=a.climbing&&a.alt>8?`leap`:`home`,h=`bite`):e===`rally`?m=h=`rally`:e===`hold`?(m=`milk`,h=s.hold?``:`hold`):e===`bite`?(m=i.bridge.ready?`bridge`:c.on&&u.move()?`move`:i.colony.foeNear(60)||i.boss.active&&i.boss.st!==`hide`&&i.boss.c.distanceTo(o)<95?`fight`:y?.def.big?`grip`:`bite`,h=`bite`):this.rest||!x||(a.climbing&&a.alt>7&&l.st!==`walk`&&!y?.perched&&(!t||t.y<o.y-6)?m=h=`drop`:i.boss.active&&i.boss.st!==`hide`&&i.boss.c.distanceTo(o)<34&&(i.boss===i.spider||i.boss.st===`flip`)||i.colony.foeNear(24)?(m=`fight`,h=`bite`):y&&!y.locked&&!y.def.big&&b<26?h=m=`bite`:y&&!y.locked&&y.def.big&&!y.dry&&y.eat<=0&&b<y.def.r+15?i.food.count(y)<y.def.slots&&(m=`grip`,h=`bite`):c.on&&c.left&&t&&b>12?m=h=`stick`:c.on&&u.ripe()?(m=`milk`,h=s.hold?`release`:`hold`):c.on&&u.move()?(m=`move`,h=`bite`):t&&b>(c.on&&u.list.some(e=>e.p===t)?9:12)&&(m=h=`stick`))}let C=m===`weave`?null:_?l.busy?_:i.route(_):null;this.has=!!C,C&&this.to.copy(C);let w=C?this.aim(C,!!y?.perched):null;if(this.err=w?Math.atan2(w.x,w.y):0,w&&this.op===`look`&&this.turned>.35&&this.turnT<.7&&Math.abs(this.err)<.7&&!this.helping&&this.learn(`look`),w&&!v&&(v=[w.x,-w.y]),(m===`stick`||m===`home`)&&!g&&this.knows(`stick`)&&!this.knows(`look`)&&(Math.abs(this.err)>1.2||this.op===`look`&&this.turned>0&&Math.abs(this.err)>.05)&&!a.climbing&&!a.seek&&(m=h=`look`,v=[Math.sign(this.err),0]),this.auto=i.autoT>0&&!!a.seek,this.auto&&(h=m=`stick`,g=!0),(l.assisted||this.helping)&&(this.auto=!0),m===`weave`&&this.weaveStep!==i.step&&(this.restartWait(),this.wrong=0,this.weaveStep=i.step),m!==this.op&&((l.st!==`fly`||this.op!==`fly`&&this.op!==`turn`)&&this.restartWait(),this.op=m,this.since=0,this.wrong=0,this.away=0,m!==`look`&&(this.turned=0)),this.way=!this.rest&&m!==`beat`&&!!v&&this.has&&!this.auto&&this.to.distanceToSquared(o)>100&&!tb.includes(m),v){let e=Math.round(Math.atan2(v[1],v[0])/.262)*.262;this.dx=Math.round(Math.cos(e)*100)/100,this.dy=Math.round(Math.sin(e)*100)/100}let T=!!w&&p>.35&&(d*w.x+f*w.y)/p>.3,E=!this.auto&&(h===`stick`&&m!==`turn`&&l.st!==`fly`&&T||m===`home`&&(T||!!a.seek)||h===`look`&&this.turnT<.7||h===`phero`&&s.phero&&T||(h===`bite`||h===`stick`)&&!!a.seek||h===`hold`&&s.hold||h===`rally`&&i.calledT<1.2||m===`beat`&&this.knows(`beat`)&&i.rhythm.combo>2);(m!==`beat`||E)&&(this.drum=!1),this.okT=E?this.okT+n:0,h===`phero`&&s.phero&&!E&&(h=`stick`),E&&(this.since=0,h===`stick`||h===`phero`)&&(this.wrong=0),!this.helping&&m&&(this.wait+=n,!this.replayed&&(this.wait>=20||this.retry>=2)&&(this.replayed=!0,this.wait=this.retry=0,i.hud.replay()),this.replayed&&this.retry>=2&&(this.wait=20)),i.hud.flag(`assist`,`on`,this.offered);let D=this.replayed||this.idle>5||this.wrong>1||r>0,O=!m||this.knows(m),k=h===`stick`&&E&&this.shown===`stick`&&this.gest===`stick`&&this.okT<.7||!!h&&!E&&(g||(O?D||this.drum||m===`phero`&&s.phero&&this.idle>1||(!!e||nb.includes(m))&&this.since>(m===`phero`||m===`fight`||m===`call`?1:3):this.since>.35));k&&m===`beat`&&(this.drum=!0),this.gest=k||this.replayed&&h&&!E?h:``,k&&(this.shown=h),this.lit=!E&&(k||e)?h===`phero`||h===`rally`||h===`drop`?h:h===``||h===`stick`||h===`look`||h===`dodge`?``:`bite`:``,this.wet&&!S&&(this.wet=!1,this.rainMoved&&this.rainHits===c.rain.hits&&this.rainStart.distanceTo(o)>3&&a.inv<=0&&!a.b.fly&&!a.dead?this.learn(`dodge`):this.miss())}list(){let e=[`stick`,`look`,`bite`,`home`],t=Object.keys(S6),n=e=>U.id===`pot`?e!==`bridge`:![`milk`,`move`,`fly`,`dig`,`turn`,`shed`].includes(e),r=[...this.op&&S6[this.op]?[this.op]:[],...e,...t.filter(e=>n(e)&&(this.knows(e)||this.g.pot.flight.st!==`off`&&[`turn`,`fly`,`shed`,`dig`].includes(e)))],i=[];for(let e of r){let[t,n,r]=S6[e];e===`weave`&&this.op!==e||i.some(t=>t.op===e)||i.push({op:e,gest:e===`weave`?this.gest:t,icon:n,card:r()})}return i}forage(){let e=this.g,t=e.player.b.c,n=e.food;if(e.player.carry)return J;if(e.player.grip)return e.player.grip.goal??J;let r=null,i=1e9;for(let e of n.items){if(e.done||e.holder||e.eat>0||e.locked||e.dry||e.perched&&U.id===`pot`||e.def.big&&n.count(e)>=n.need(e))continue;let a=e.c.distanceTo(t)+(e.def.big?0:60)+(I(e.c.x,e.c.z)<24?400:0);a<i&&(i=a,r=e.c)}if(e.pot.on){let n=e.herd,r=n.carrying?null:n.near(t,500,e=>e.pad<0||n.wilt[e.pad]>.62)??n.near(t,500,e=>e.milk>=1&&e.pad>=0);if(n.carrying){let e=n.fresh();return n.at(e)}if(r&&r.p.distanceTo(t)<i+80)return r.p}return r}};function ib(e){let t=[];return e.mission>=1&&t.push(`stick`,`bite`),e.stars?.[1]===3&&t.push(`beat`),e.ch2>=1&&t.push(`bridge`),t.map(e=>`k:`+e)}var ab={harvest:{name:`限時搶收`,pic:`cookie`,lower:!1},heavy:{name:`大搬運`,pic:`cheese`,lower:!0},defend:{name:`守住蟻巢`,pic:`rival`,lower:!0},spider:{name:`獵跳蛛`,pic:`spider`,lower:!0},beetle:{name:`獵步行蟲`,pic:`beetle`,lower:!0},rescue:{name:`搶救蟻繭`,pic:`cocoon`,lower:!0},honey:{name:`採蜜日`,pic:`aphid`,lower:!0},lady:{name:`保衛牧場`,pic:`lady`,lower:!0},petal:{name:`花瓣渡河`,pic:`petal`,lower:!0}},ob={plain:{name:`風平浪靜`,tag:``},lean:{name:`精簡小隊`,tag:i.ant+`10`},fade:{name:`氣味散得快`,tag:i.phero+`½`},bulky:{name:`特大份`,tag:i.food+`×1.5`+i.ant+`+2`},brisk:{name:`大家精神好`,tag:i.speed+`+20%`},sweep:{name:`打掃日`,tag:F(`robot`)},rich:{name:`豐收日`,tag:i.food+`×1.5`},rivals:{name:`冤家路窄`,tag:F(`rival`)},drizzle:{name:`太陽雨`,tag:i.rain}},sb=[{id:`worker`,name:`搬運隊`,pic:`worker`,tag:`+4`},{id:`soldier`,name:`兵蟻隊`,pic:`soldier`,tag:`+3`},{id:`scout`,name:`斥候隊`,pic:``,tag:i.speed+`+12%`}],cb=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,lb=(e,t)=>{let[n,r,i]=e.split(`-`).map(Number);return cb(new Date(n,r-1,i+t))},ub=[`clear`,`dusk`,`mist`,`cloudy`,`rain`,`windy`,`moon`],db=[`knight`,`kmorning`,`kevening`],fb=[`bmorning`,`bnoon`,`bsunset`],pb=Math.round(Date.UTC(2026,11,28)/864e5);function mb(e,t=!1){let n=Math.round(Date.UTC(+e.slice(0,4),e.slice(5,7)-1,+e.slice(8,10))/864e5),r=t?1e9:pb,i=Math.floor(n/6),a=T((Math.imul(n,0x9e3779b1)^334515)>>>0),o=e=>{let t=T((Math.imul(e,40503)^77123)>>>0),i=e=>{for(let n=2;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}return e};return[...n>=r?i([`honey`,`lady`,`petal`]):[],...i([`harvest`,`spider`,`defend`]),...i([`heavy`,`beetle`,`rescue`])]},s=n>=r?o(1e4+Math.floor((n-pb)/9))[(n-pb)%9]:o(i)[(n%6+6)%6],c=s===`honey`||s===`lady`||s===`petal`,l=c?`pot`:s===`spider`||s===`rescue`?`yard`:s===`beetle`?n%2?`kitchen`:`yard`:a()<.5?`kitchen`:`yard`,u=s===`petal`?`brain`:c?fb[(n+i)%fb.length]:l===`yard`?ub[(n*3+i)%ub.length]:db[(n+i)%db.length],d=[`plain`,`lean`,`fade`,`brisk`,`rich`];return(s===`harvest`||s===`heavy`)&&d.push(`bulky`),l===`kitchen`&&s!==`beetle`&&d.push(`sweep`,`sweep`),l===`yard`&&(s===`harvest`||s===`heavy`)&&d.push(`rivals`,`rivals`),(s===`honey`||s===`lady`)&&d.push(`drizzle`,`drizzle`),s===`heavy`&&d.splice(d.indexOf(`lean`),1),{key:e,map:l,sky:u,...t?{old:!0}:{},goal:s,cond:d[Math.floor(a()*d.length)],seed:Math.floor(a()*1e9)}}function hb(e,t,n,r,i,a=!1){for(let o=0;o<400;o++){let o=e()*6.2832,s=t+e()*(n-t),c=Math.cos(o)*s,l=Math.sin(o)*s;if(l<-300||Er.some(e=>I(e.x-c,e.z-l)<e.r+20)||er(c,W(c,l)+4,l)<r||B(c,l)<r+6||a&&Ei(c,l)>0||i.some(e=>I(e.x-c,e.z-l)<90))continue;let u={x:c,z:l};return i.push(u),u}return{x:90,z:40}}function gb(e){let t=T(e.seed),n=[],r=e.map===`kitchen`,a=ab[e.goal],o=t=>{e.cond===`sweep`&&t.robot.start(38,44,[0,1,2,3])},s={id:`day-`+e.goal,name:a.name,pic:a.pic,map:e.map,sky:e.sky},c=r?[`cheese`,`nut`,`sugar`]:[`leg`,`cookie`,`berry`],l=e=>e.food.items.filter(e=>e.tag.startsWith(`big`)&&!e.done),u=e=>l(e).sort((t,n)=>t.c.distanceTo(e.player.b.c)-n.c.distanceTo(e.player.b.c))[0];if(e.goal===`harvest`){let a=e.cond===`lean`?300:270,l=(e.cond===`rich`||e.cond===`bulky`?1.5:1)*(r?.95:1),u=[30,60,95].map(e=>Math.round(e*l/5)*5);return{...s,par:a,limit:a,stars:u.map(e=>[i.food+e,t=>t.got>=e]),setup:i=>{o(i);for(let e=0;e<2;e++){let a=hb(t,110,230,16,n,r);i.food.add(c[e],a.x,a.z,`big`+e)}for(let e=0;e<22;e++){let e=hb(t,48,300,5,[]);i.food.add(t()<.45?`seed`:`crumb`,e.x,e.z,`bit`)}if(e.cond===`rivals`){let e=hb(t,150,220,14,n);i.colony.rivals(e.x,e.z,5,null)}},steps:[{show:e=>[i.food,`${Math.floor(e.got)}／${u[Math.min(2,u.filter(t=>e.got>=t).length)]}　${S3(a-e.clock)}`,a-e.clock<20],at:e=>e.coach.forage(),done:e=>e.clock>=a||e.got>=u[2]}]}}if(e.goal===`heavy`){let a=[];return r?a.push({show:e=>{let t=l(e).filter(e=>e.kind!==`sugar`);return t[0]?b3(e,t[0].tag):[i.ok]},at:e=>u(e)?.c??null,done:e=>!l(e).some(e=>e.kind!==`sugar`)},...n6(`big2`)):a.push({show:e=>{let t=u(e);if(!t)return[i.ok];let n=b3(e,t.tag);return[n[0],(n[1]?n[1]+`　`:``)+ur(3-l(e).length,3),n[2]]},at:e=>u(e)?.c??null,hint:e=>e.clock<9&&!e.colony.followers?`rally`:null,done:e=>!l(e).length}),{...s,par:300,stars:[[i.ok,()=>!0],C3(r?420:360),C3(r?320:260)],setup:i=>{o(i),c.forEach((e,a)=>{let o=e===`sugar`?_a.sugar:hb(t,130,260,18,n,r);i.food.add(e,o.x,o.z,`big`+a)}),e.cond===`rivals`&&i.colony.rivals(n[1].x,n[1].z,6,null)},steps:a}}if(e.goal===`defend`){let n=[14,66,122,180,240],a=[5,7,10,11,15].map(t=>e.cond===`lean`?Math.round(t*.7):t),c=t()*6.28,l=e=>e.colony.ants.filter(e=>e.side===1&&e.alive);return{...s,par:260,stars:[[i.ok,()=>!0],[i.food+`−4`,e=>e.stolen<=4],[i.food+i.heart,e=>e.stolen===0]],setup:e=>{e.wave=0,o(e);for(let n=0;n<6;n++){let n=hb(t,40,120,4,[]);e.food.add(`crumb`,n.x,n.z,`bit`)}},steps:[{show:e=>{let t=e.wave;for(;t<5&&(e.clock>=n[t]||t>0&&!l(e).length&&e.clock>n[t-1]+20&&e.clock<n[t]-12&&(n[t]=e.clock+12)>1e9);){let n=c+t*2.2,i=r?150:210,o=Math.cos(n)*i,s=Math.sin(n)*i;if(r&&o>120&&(o=120),r&&s<-200&&(s=-200),t===2||t===4){e.colony.raid(o,s,a[t]>>1);let n=-o,i=-s;r&&n>120&&(n=120),r&&i<-200&&(i=-200),e.colony.raid(n,i,a[t]-(a[t]>>1))}else e.colony.raid(o,s,a[t]);e.wave=++t,e.hud.banner(t===3||t===5?F(`rival`)+F(`rival`):F(`rival`),`${t}／5`,1.6),e.audio.play(`rattle`)}let o=l(e).length;return o?[F(`rival`),`${o}　${ur(t,5)}`]:t<5?[i.clock,`${Math.max(0,Math.ceil(n[t]-e.clock))}　${ur(t,5)}`]:[i.ok]},at:e=>l(e).sort((e,t)=>I(e.b.c.x,e.b.c.z)-I(t.b.c.x,t.b.c.z))[0]?.b.c??null,hint:e=>e.colony.followers?l(e).some(t=>t.b.c.distanceTo(e.player.b.c)<55)&&!e.colony.ants.some(e=>e.side===0&&e.st===`attack`)?`bite`:null:`rally`,done:e=>e.wave>=5&&!l(e).length}]}}if(e.goal===`rescue`){let r=e=>e.food.items.filter(e=>e.kind===`cocoon`&&!e.done);return{...s,par:240,stars:[[i.ok,()=>!0],C3(270),w3(e.cond===`lean`?2:3)],setup:e=>{for(let r=0;r<3;r++){let i=hb(t,120+r*30,170+r*45,14,n);e.food.add(`cocoon`,i.x,i.z,`cocoon`+r),e.colony.rivals(i.x,i.z,r+2,null)}},steps:[{show:e=>[F(`cocoon`)+(e.player.carry?.kind===`cocoon`?i.to+i.nest:``),ur(3-r(e).length,3)],at:e=>e.player.carry?.kind===`cocoon`?f3():r(e).filter(e=>!e.holder).sort((t,n)=>t.c.distanceTo(e.player.b.c)-n.c.distanceTo(e.player.b.c))[0]?.c??f3(),hint:e=>e.clock<9&&!e.colony.followers?`rally`:null,done:e=>!r(e).length}]}}let d=t=>{e.cond===`drizzle`&&(t.pot.rain.on=.55)};if(e.goal===`honey`){let t=e.seed%3,n=e.cond===`lean`?48:60;return{...s,par:240,stars:[[i.ok,()=>!0],C3(180),[i.honey+`×6`,e=>e.herd.best>=6]],setup:e=>{e.pot.build(3),e.herd.put(t,10),e.herd.wilt[t]=.3,e.herd.thirst=2.6,d(e)},steps:[{...l6(n),show:e=>e.herd.carrying||!e.herd.ripe()&&e.herd.move(20)?[F(`aphid`)+i.to+i.leaf,`${e.herd.honey}／${n}`,!0]:[F(`dew`),`${Math.min(n,e.herd.honey)}／${n}`],at:e=>e.herd.carrying?N[e.herd.fresh()].c:e.herd.cur?null:(e.herd.ripe()??e.herd.move(500)??e.herd.ripe(500)??e.herd.near(e.player.b.c,500,()=>!0))?.p??null,hint:e=>e.herd.cur||e.herd.ripe()?`hold`:e.herd.carrying?e.herd.dropPad()>=0?`bite`:null:e.herd.move()?`bite`:null}]}}if(e.goal===`lady`){let t=e.seed%2,n=e.cond===`lean`?[1,1,2,2]:[1,2,2,3];return{...s,par:220,stars:[[i.ok,()=>!0],[F(`aphid`)+`≥8`,e=>e.herd.alive>=8],[i.heave+`×4`,e=>e.rhythm.best>=4]],setup:e=>{e.pot.build(3),e.herd.put(t,12),e.herd.thirst=.2,e.pot.raid(t,n,14),d(e)},steps:[{show:e=>[i.ant,`${e.colony.followers}／${Math.min(8,e.colony.ownCount)}`],at:f3,hint:()=>`rally`,done:e=>e.colony.followers>=Math.min(8,e.colony.ownCount)||e.pot.ladies.active},s6(n.length)]}}if(e.goal===`petal`){let r=[`cookie`,`nut`,`cheese`][e.seed%3];return{...s,par:280,stars:[[i.ok,()=>!0],C3(300),[i.rain+`≤7`,e=>e.pot.rain.hits<=7]],setup:e=>{for(let r=0;r<3;r++){let i=hb(t,130,250,17,n,!0);e.food.add(`petal`,i.x,i.z,`petal`+r)}e.pot.rain.on=.85,e.food.add(r,k.far.x+44,k.far.z+34,`big0`),e.herd.put(1,6)},steps:[o6(),{show:e=>b3(e,`big0`),at:d3(`big0`),hint:e=>{let t=e.food.byTag(`big0`);return t&&e.food.count(t)<3&&!e.player.grip&&t.c.distanceTo(e.player.b.c)<30?`bite`:null},done:e=>!e.food.byTag(`big0`)}]}}let f=e.goal===`beetle`,p=f?`beetle`:`spider`;return{...s,par:240,stars:[[i.ok,()=>!0],C3(f?420:360),w3(e.cond===`lean`?3:5)],setup:e=>{if(f){let i=r?_a.beetle:hb(t,150,210,26,n);e.beetle.spawn(i.x,i.z)}else e.spider.spawn(),e.food.add(`berry`,lr.berry.x,lr.berry.z,`bonus`)},steps:[{show:e=>[i.ant,`${e.colony.followers}／${Math.min(10,e.colony.ownCount)}`],at:f3,hint:()=>`rally`,done:e=>e.colony.followers>=Math.min(10,e.colony.ownCount)||!e[p].active},f?t6():{...e6(),show:e=>e.spider.st===`hide`?[F(`berry`)]:e6().show(e)},{show:e=>b3(e,p),at:d3(p),hint:e=>{let t=e.food.byTag(p);return t&&e.food.count(t)<4&&!e.player.grip&&t.c.distanceTo(e.player.b.c)<30?`bite`:null},done:e=>!e.food.byTag(p),leave:f?e=>{let i=hb(t,150,230,24,n,r);e.beetle.spawn(i.x,i.z,1.22),e.hud.banner(F(`beetle`),`2／2`,1.6)}:void 0},...f?[t6(),{show:e=>b3(e,p),at:d3(p),done:e=>!e.food.byTag(p)}]:[{show:e=>b3(e,`bonus`),at:d3(`bonus`),done:e=>!e.food.byTag(`bonus`)}]]}}var _b=new class{free=!1;eco=!1;slow=!1;period=1e3/60;scale=1;log=[];last=0;drawn=0;next=0;lo=1e9;seen=0;n=0;late=0;js=0;sum=0;age=0;calm=0;hits=0;wall=9;wait=90;held=0;was=0;back=1;deaf=0;rest=12;get cap(){return this.eco||this.slow?30:60}get top(){return this.eco?.72:1}due(e){let t=e-this.last;if(this.last=e,t>1.5&&t<60&&(t<this.lo&&(this.lo=t),++this.seen>=40&&(this.lo<18&&(this.period=this.lo<this.period*.9||this.lo>this.period*1.1?this.lo:this.period+(this.lo-this.period)*.2),this.lo=1e9,this.seen=0)),this.free)return this.drawn=e,!0;let n=1e3/this.cap,r=this.period,i=n/r,a=Math.round(i);return i<1.12?(this.drawn=e,!0):Math.abs(i-a)<a*.12?e-this.drawn<(a-.5)*r?!1:(this.drawn=e,!0):e<this.next-r*.5?!1:(this.next=Math.max(this.next+n,e),this.drawn=e,!0)}smooth(e){let t=this.period,n=Math.round(e/t);return n>0&&Math.abs(e-n*t)<t*.3?n*t:e}did(e,t,n){this.log.push(`${Math.round(this.age)}s ${e} 慢${Math.round(t*100)}% 程式${n.toFixed(1)}`),this.log.length>24&&this.log.shift(),this.hits=0,this.calm=this.held=0,this.mute=Math.max(this.mute,1.4)}suspend(){this.n=this.late=this.js=this.sum=this.calm=this.hits=0}note(e,t,n){if(this.free||e>250)return;if(this.age+=e/1e3,this.scale>this.top&&(this.scale=this.top),this.mute>0){this.mute-=e/1e3;return}let r=Math.max(1e3/this.cap,this.period);if(this.n++,this.sum+=e,this.js+=t,e>r*1.45&&this.late++,this.sum<1e3)return;let i=1e3*this.n/this.sum/(1e3/r),a=Math.max(this.late/this.n,i<.92?(1-i)*1.5:0),o=this.js/this.n,s=this.sum/1e3,c=this.scale;if(this.n=this.late=this.js=this.sum=0,this.deaf>0&&(this.deaf-=s),a>.2){if(this.calm=0,++this.hits<(a>.5?2:3))return;let e=a>.85;if(this.was>0&&!e&&a>this.was*.7){this.scale=Math.min(this.top,this.back),this.was=0,this.deaf=45,this.did(`降了沒用，調回 ${this.scale.toFixed(2)}`,a,o);return}if(o<r*.7&&c>.62&&this.deaf<=0){this.was||(this.back=c),this.was=a,this.wall=c,this.scale=Math.max(.6,c*(e?.8:.86)),this.did(`解析度 ${this.scale.toFixed(2)}`,a,o);return}if((o>r*.6||a>.4)&&n()){this.was=0,this.wall=9,this.scale=this.top,this.did(`降一檔`,a,o);return}a>.4&&!this.slow&&!this.eco&&(this.slow=!0,this.was=0,this.wall=9,this.scale=this.top,this.did(`鎖 30`,a,o),this.rest=Math.min(240,this.rest*2));return}if(this.hits=0,this.was&&(this.held+=s)>4?this.was=0:this.was||(this.held+=s),this.held>this.wait&&(this.wall=9,this.wait=Math.min(900,this.wait*2),this.held=0),this.calm=a<.05?this.calm+s:0,this.slow&&!this.eco&&this.calm>this.rest&&o<11){this.slow=!1,this.did(`再試 60`,a,o);return}let l=Math.min(this.top,this.wall-.05);this.calm>8&&c<l-.005&&(this.calm=0,this.scale=Math.min(l,c+.07))}mute=0;ignore(e){this.mute=e,this.n=this.late=this.js=this.sum=0}fresh(){return this.mute=Math.max(this.mute,2.5),this.hits=this.was=0,this.n=this.late=this.js=this.sum=0,this.slow?(this.rest<100&&(this.slow=!1),!1):this.scale>=this.top&&this.held>40&&this.ups++<2}ups=0},vb=`ant-empire-save`,yb=`ant-empire-save-v3`,bb=()=>({v:2,mission:0,ch2:0,ch3:0,chap:0,food:4,total:0,workers:9,soldiers:0,rooms:[{id:`queen`,slot:4,lv:1},{id:`granary`,slot:0,lv:1}],delivered:0,lost:0,quality:`auto`,music:.7,sfx:.9,voice:.9,buzz:!0,eco:!1,time:0,stars:Array(14).fill(0),best:Array(14).fill(0),days:{},dbest:{},seen:[],team:`worker`,tips:[],eggs:0,snap:null}),xb={granary:0,queen:4,nursery:1,barracks:2,scent:3},Sb=[9,20,30,94];function Cb(e){let t=bb();if(!e||typeof e!=`object`)return t;if(e.v===1){let n=Math.max(0,Math.min(4,e.mission??0)),r=(Array.isArray(e.rooms)?e.rooms:[`queen`,`granary`]).filter(e=>e in xb).map(e=>({id:e,slot:xb[e],lv:1}));for(let e of[`queen`,`granary`])r.some(t=>t.id===e)||r.push({id:e,slot:xb[e],lv:1});return{...t,...e,v:2,rooms:r,total:Math.max(e.food??0,Sb.slice(0,n).reduce((e,t)=>e+t,0),(e.delivered??0)*5),stars:t.stars.map((e,t)=>+(t<n)),best:t.best,days:{},dbest:{},tips:ib({mission:n,ch2:0,ch3:0,delivered:e.delivered??0}),snap:null,seen:[`seed`,`dew`,`leg`,`cookie`,`antlion`,`rival`,`spider`,`berry`].slice(0,[0,2,3,6,8][n])}}if(e.v!==2)return t;let n={...t,...e,v:2};for(let e of[`stars`,`best`]){let r=Array.isArray(n[e])?n[e]:[];n[e]=t[e].map((e,t)=>+(r[t]??0)||0)}if(!(`ch3`in e)&&n.days)for(let[e,t]of Object.entries(n.days))e>=`2026-12-28`&&(t.old=!0);n.eggs=Math.max(0,Math.min(3,+n.eggs||0)),n.ch3=Math.max(0,Math.min(6,+n.ch3||0)),n.rooms=(Array.isArray(n.rooms)?n.rooms:t.rooms).filter(e=>e&&typeof e.slot==`number`),n.rooms.some(e=>e.id===`queen`)||(n.rooms=t.rooms),n.snap?.run&&Array.isArray(n.snap.items)||(n.snap=null),Array.isArray(n.tips)||(n.tips=[]);let r=n.snap?.run;if(n.snap&&r){let e=r.kind===`story`&&Number.isInteger(r.ch)&&Number.isInteger(r.i)?g6[r.ch]?.[r.i]:r.kind===`day`&&r.day&&Object.hasOwn(ab,r.day.goal)?gb(r.day):null,t=n.snap.pot;if(t&&typeof t!=`object`&&(n.snap=null),n.snap&&t){let i=Array.isArray(t.herd)&&t.herd.length===3&&t.herd.every(e=>Number.isInteger(e)&&e>=0)&&t.herd.reduce((e,t)=>e+t,0)<=14,a=new Set,o=[0,0,0];(!Array.isArray(t.positions)||t.positions.length>14||!t.positions.every(e=>{if(!e||!Number.isInteger(e.pad)||e.pad<-1||e.pad>2||!Number.isInteger(e.slot)||e.slot<0||e.slot>=14||!Number.isFinite(e.milk)||e.milk<0||e.milk>1.15)return!1;if(o[Math.max(0,e.pad)]++,e.pad<0)return!0;let t=e.pad*14+e.slot;return!a.has(t)&&(a.add(t),!0)})||i&&o.some((e,n)=>e!==t.herd[n]))&&delete t.positions,i||(t.herd=t.positions?o:[0,0,0]);let s=n.snap.step;((e?.id===`b5`&&s<4||e?.id===`b2`)&&t.herd.reduce((e,t)=>e+t,0)<6||(e?.id===`b5`&&s===5||r.kind===`day`&&r.day?.goal===`honey`)&&!t.herd.some(Boolean))&&(n.snap=null)}if(n.snap&&e?.id===`b6`){let e=n.snap.step;n.snap.wave=e===14&&n.snap.wave===15?15:e,t?t.raft=n.snap.wave===15?3:e>=8?2:+(e>=3):n.snap=null}!n.snap||e&&Number.isInteger(n.snap.step)&&e.steps[n.snap.step]||(n.snap=null)}return!(`ch3`in e)&&r?.kind===`day`&&r.day?.key>=`2026-12-28`&&(r.day.old=!0),!(`ch3`in e)&&!n.tips.some(e=>typeof e==`string`&&e.startsWith(`k:`))&&(n.tips=[...n.tips,...ib(n)]),n}var wb=[`quality`,`music`,`sfx`,`voice`,`buzz`,`eco`],Tb=yb+`:pending:`,Eb=null,e8=null,t8=!1,n8=!1,r8=``,i8=0,a8=e=>JSON.stringify(Cb(e&&JSON.parse(e)),(e,t)=>wb.includes(e)?void 0:t),o8=(e,t)=>e===t||a8(e)===a8(t),s8=()=>(globalThis.document?.body.classList.add(`nosave`),!1),c8=()=>(t8=!0,globalThis.document?.body.classList.add(`conflicted`),s8());function l8(){if(!n8){n8=!0;try{r8&&localStorage.removeItem(r8)}catch{}}}globalThis.addEventListener?.(`storage`,e=>{if(!n8&&e.key===yb&&e.newValue!==Eb)try{let e=localStorage.getItem(yb);if(o8(e,Eb??e8))return;let t=r8&&localStorage.getItem(r8);if(t&&o8(e,JSON.stringify(JSON.parse(t).save)))return;c8()}catch{c8()}});function u8(e,t){if(n8)return!0;if(t8&&!t)return!1;try{let n=JSON.stringify(e),r=globalThis.navigator?.locks,i=t?0:++i8;if(r&&!t){r8||=Tb+Date.now()+`-`+Math.random();try{localStorage.setItem(r8,JSON.stringify({base:Eb??e8,at:Date.now(),save:e}))}catch{s8()}}let a=()=>{if(n8)return!1;try{let e=localStorage.getItem(yb)??localStorage.getItem(vb),r=o8(e,Eb??e8)||!t&&o8(e,n);if(!t&&(t8||!r))return r8&&localStorage.removeItem(r8),c8();let a=JSON.parse(n);if(t||e!==null){let n=e===null?bb():Cb(JSON.parse(e));if(t)a={...n,[t]:a[t]};else for(let e of wb)a[e]=n[e]}let o=JSON.stringify(a);if(localStorage.setItem(yb,o),r?Eb=o:c8(),!t&&r8){if(i===i8)localStorage.removeItem(r8);else{let e=JSON.parse(localStorage.getItem(r8));e&&localStorage.setItem(r8,JSON.stringify({...e,base:o}))}}return t8||globalThis.document?.body.classList.remove(`nosave`),!0}catch{return s8()}};return r?r.request(yb,a).catch(s8):a()}catch{return s8()}}var d8=30,f8=K(),p8=K(),m8=K(),h8=e=>!!e?.perched&&U.id===`yard`,g8=()=>U.id===`yard`?`explore`:U.id===`pot`?`pot`:`kitchen`,_8=2.9,v8=()=>new Promise(e=>requestAnimationFrame(()=>ro(e))),y8=class{save=function(){try{Eb=localStorage.getItem(yb),e8=Eb===null?localStorage.getItem(vb):null;let e=Eb??e8,t=e===null?bb():Cb(JSON.parse(e));if(!n8&&globalThis.navigator?.locks){let n=0,r=t,i=``;for(let t=0;t<localStorage.length;t++){let a=localStorage.key(t);if(a?.startsWith(Tb))try{let t=JSON.parse(localStorage.getItem(a));t.at>n&&t.save?.v===2&&o8(t.base,e)&&(r=Cb(t.save),n=t.at,i=a)}catch{}}if(i){Object.assign(r,Object.fromEntries(wb.map(e=>[e,t[e]])));let e=localStorage.getItem(i);return Promise.resolve(u8(r)).then(t=>{t&&!n8&&localStorage.getItem(i)===e&&localStorage.removeItem(i)}).catch(s8),r}}return t}catch{return bb()}}();mode=`title`;engine;hud;audio=new a_;player;trails;food;colony;spider;beetle;robot;bridge;rhythm;antlion;pot;fx;nest;ants;coach=new rb(this);autoT=0;calledT=9;bound=!1;run={kind:`free`,map:`yard`};mission=null;result=null;shakeV=0;stormTo=0;rainT=0;walked=0;looked=0;step=0;eggs=0;clock=0;got=0;stolen=0;hurts=0;losses=0;bridges=0;raids=!1;speedMul=1;encore=-1;wave=0;doneT=-1;snap=null;snapT=0;got0=0;party=-1;eggAt=[];shot=0;hatchT=6;fadeTo=0;downT=-1;lackT=0;met=null;roundT=0;aidT=0;road=[];fetch=null;snack=null;hintNow=``;nudgeT=0;along=0;nBest=0;nStep=-1;nAt=K();goalAt=null;camAt=null;calmT=0;freeT=0;spT=160;wallT=0;biteT=0;last=K();hitT=0;stash=null;from=`play`;said=new Set;helpT=0;constructor(e){this.engine=new pg(e),this.hud=new Eg,this.input.onButtonEnd=(e,t,n)=>(e===`phero`&&t&&this.trails?.cancelStroke(),e!==`bite`||!this.pot?!1:(t&&this.pot.flight.cancelHold(),this.pot.endPress(t,n)))}ready=!1;get input(){return this.hud.input}get herd(){return this.pot.herd}get rank(){return hr(this.save.total)}get cap(){return Math.min(46,20+[0,12,16,20][Tr(this.save,`nursery`)]+this.rank+this.save.stars.reduce((e,t)=>e+(t??0),0))}get soldierCap(){return[0,6,8,10][Tr(this.save,`barracks`)]}get boss(){return this.beetle.active?this.beetle:this.spider}get floor(){return this.run.kind===`story`?this.run.ch?14:[8,10,13,14][this.run.i]:this.run.kind===`day`?11:14}get daily(){return this.run.kind===`day`?this.run:null}quality(){return this.save.quality===`auto`?rf[this.guess()]:rf[this.save.quality]}guess(){let e=matchMedia(`(pointer: coarse)`).matches,t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory??6;return e?t>=8&&n>=6?`mid`:`low`:`high`}async init(e){let t=this.engine,n=this.entry,r=n.kind===`story`?g6[n.ch][n.i]:n.kind===`day`?gb(n.day):null,i=r?.map??n.map,a=r?.sky??this.localSky(i);U.mound=this.rank,U.mound2=this.second(n),d1.adopt=(e,n)=>t.adopt(e,n),Ef.ahead(i,U.mound,U.mound2);for(let e=0;e<4;e++)Ef.body(`ant`+e);let o=new Promise(e=>t.onLand=e),s=t.begin(this.quality(),i,a).then(()=>tg()).then(()=>t.setMap(i));await Promise.race([o,s]),t.onLand=void 0,e(.3,`高度圖`),this.player=new T_(this),this.trails=new i1(this),this.ants=new w0(t.scene);let c=this.ants.want(!0);await tg(),this.food=new r0(this),this.colony=new d0(this),this.colony.lost=this.save.lost||0,this.eggs=this.save.eggs,this.spider=new pv(this),await tg(),this.beetle=new iy(this),this.robot=new oy(this),this.bridge=new cy(this),this.rhythm=new ly(this),this.antlion=new py(this),this.pot=new t3(this),await tg(),this.fx=new xy(this),this.nest=new l3(this),await tg(),_b.eco=this.save.eco,this.audio.volume(this.save.music,this.save.sfx,this.save.voice),this.applyRooms(),this.colony.reset(this.save.workers,this.save.soldiers),this.player.spawn(18,24,.75,.66),await tg();let l=t.compileRest(),u=f1(this.fare(n,i),!0),d=this.foes(n),f=t.setSky(a);C1(!0,await s),e(.6,`地圖`),await Promise.all([c,l,u,f,...d.map(e=>e.bt.want(!0))]),e(.8,`模型與著色器`),i===`kitchen`&&(this.robot.make(),await t.adopt(this.robot.group,!0)),i===`pot`&&await this.pot.want(n,!0),await Promise.all([this.prepareMap(i),this.nest.prepare(!0)]),this.fx.crumbs(this.player.b.c,3),this.titleCam(.01),this.world(.016,!0,!1),await t.warm(t.scene.children.filter(e=>!e.isLight)),this.food.clear(),this.engine.setQuality(this.quality()),this.ready=!0,e(1,`好了`)}fare(e,t){let n=this.save.snap,r={m2:`leg`,m3:`cookie`,m4:`berry`,k1:`sugar`,k2:`cheese`,b1:`petal`}[e.kind===`story`?g6[e.ch][e.i].id:``];return n?[...new Set([`crumb`,...n.items.map(e=>e.k)])]:e.kind===`story`?[`crumb`,`seed`,...r?[r]:[]]:this.larder(t).slice(0,4)}larder(e){return e===`pot`?[`crumb`,`seed`,`petal`,`cookie`,`nut`,`cheese`,`leg`]:e===`yard`?[`crumb`,`seed`,`leg`,`cookie`,`berry`,`cocoon`]:[`crumb`,`sugar`,`nut`,`cheese`,`cookie`,`seed`,`cocoon`]}foes(e){let t=[];return e.kind===`story`&&e.ch===0&&e.i>1&&t.push(this.spider),e.kind===`story`&&e.ch===0&&e.i===2&&t.push(this.antlion),(e.kind===`story`&&e.ch===1&&e.i===2||e.kind===`day`&&(e.day.goal===`beetle`||e.day.map===`kitchen`))&&t.push(this.beetle),e.kind===`day`&&e.day.map===`yard`&&t.push(this.spider),t}async prepareMap(e){let t=this.engine,n=e===`yard`?Promise.all([this.fx.giant.make(),this.spider.bt.want(!0),this.antlion.bt.want(!0)]):e===`kitchen`?this.beetle.bt.want(!0):this.pot.want(null,!0);if(await Promise.all([n,f1(this.larder(e),!0),t.sharpen(e),t.sharpen(`nest`)]),e!==`kitchen`){let e=_1(`dew`);try{await t.adopt(e,!0)}finally{e.dispose()}}}applyRooms(){let e=this.save,t=this.daily;this.trails.life=95*[1,2,3,4][Tr(e,`scent`)]*(t?.day.cond===`fade`?.5:1)*(t?.team===`scout`?1.3:1),this.speedMul=[1,1.06,1.1,1.14][Tr(e,`track`)]*(t?.team===`scout`?1.12:1),this.colony.call=ln(e,`call`)?190:130,this.colony.tough=ln(e,`guard`)?1.4:1,this.colony.mul=t?.day.cond===`brisk`?1.2:1,this.food.mul=t?.team===`worker`?1.15:1,this.food.extra=t?.day.cond===`bulky`?2:0,this.food.rich=t&&(t.day.cond===`bulky`||t.day.cond===`rich`)?1.5:1,this.colony.out=7+this.rank*2}get next(){return function(e){for(let t of[e.chap,0,1,2])if(e[v6[t]]<g6[t].length)return{kind:`story`,ch:t,i:e[v6[t]]};return{kind:`free`,map:_6[e.chap]}}(this.save)}second(e){return(e.kind!==`story`||e.ch===2&&e.i>=4)&&this.save.ch3>3?1+Math.max(0,this.rank-5)*.14:0}get entry(){return this.save.snap?.run??this.next}begin(){this.start(this.next)}startMission(e){this.start(e<4?{kind:`story`,ch:0,i:e}:{kind:`free`,map:`yard`})}resumeRun(){let e=this.save.snap;e&&this.start(e.run,e)}start(e,t=null){if(this.mode===`load`)return Promise.resolve();this.snap=t,this.chap0=this.save.chap,this.restore(),this.run=e;let n=this.mission=e.kind===`story`?g6[e.ch][e.i]:e.kind===`day`?gb(e.day):null,r=n?.map??e.map,i=n?.sky??this.localSky(r);return e.kind!==`day`&&(this.save.chap=_6.indexOf(r)),r===U.id&&i===this.engine.moodId&&!this.stale(r)&&this.foes(e).every(e=>e.bt.ready)?this.setup():this.travel(r,i)}chap0=0;stale(e){return e===`pot`&&(this.pot.dirty||Math.abs(U.mound2-this.second(this.run))>.01)}onLoad;async travel(e,t){let n=e!==U.id||this.stale(e);this.mode=`load`,this.input.reset(),this.input.enabled=!1,this.hud.show(!1),this.clearField(),this.onLoad?.(!0,this.mission?.pic??`worker`,t),n&&(Ef.ahead(e,this.rank,this.second(this.run)),Em(vm[e])),await new Promise(e=>ro(e,380)),ng.hurry(!0);try{let r=this.engine,i=this.foes(this.run).map(e=>e.bt.want(!0));if(n){U.mound=this.rank,U.mound2=this.second(this.run),this.pot.dirty=!1;let t=f1(this.larder(e),!0);C1(!0,await r.setMap(e,void 0,!0)),await t,e===`kitchen`&&!this.robot.made&&(this.robot.make(),await r.adopt(this.robot.group,!0))}n&&await this.prepareMap(e),await Promise.all(i),await r.setSky(t),await ao(),await this.setup(),await f1([...new Set(this.food.items.map(e=>e.kind))],!0),await ao(),this.frame(.016,.016),ng.hurry(!1),this.onLoad?.(!1,``,t)}catch(e){console.error(e),await ao(),ng.hurry(!1),this.onLoad?.(!1,``,t),this.save.chap=this.chap0,this.toTitle()}}localSky(e){let t=new Date().getHours();return e===`pot`?t>=5&&t<11?`bmorning`:t>=11&&t<16?`bnoon`:`bsunset`:e===`yard`?t<5||t>=19?`moon`:t<9?`mist`:t<16?`clear`:`dusk`:t>=6&&t<15?`kmorning`:t>=15&&t<22?`kevening`:`knight`}restore(){if(!this.stash)return;let e=this.stash;this.stash=null,this.run={kind:`free`,map:U.id},this.applyRooms(),this.colony.reset(e.w,e.s)}clearField(){this.party=-1,this.player.low=0,this.shot=0,this.bridge.release(),this.pot.clear(),this.food.clear(),this.trails.clear(),this.colony.removeRivals(),this.spider.gone(),this.beetle.gone(),this.robot.stop(),this.stormTo=0,this.rainT=0,this.raids=!1,this.fx.raining=this.engine.mood.rain??0,this.hud.struggle(-1),this.downT=-1,this.fadeTo=0,this.hitT=0}async setup(){let e=typeof requestAnimationFrame==`function`&&(this.mode===`title`||this.mode===`load`||this.mission?.id===`b6`);e&&(this.mode=`load`,this.input.enabled=!1),_b.fresh()&&this.save.quality===`auto`&&this.engine.q.name===`low`&&this.engine.setQuality(rf.mid);let t=this.run,n=this.mission,r=this.daily;if(this.clearField(),this.fetch=this.met=this.snack=null,this.hud.clearNotes(),this.fx.giant.rest(),this.lackT=0,this.hud.say(``,``),this.step=0,this.doneT=-1,this.encore=-1,this.clock=this.got=this.stolen=this.hurts=this.losses=this.bridges=0,this.walked=this.looked=0,this.helpT=0,this.rhythm.best=0,this.said.clear(),this.coach.reset(),this.nudgeT=this.along=this.biteT=this.guideT=0,this.nStep=-1,this.goalAt=null,this.autoT=0,this.bound=!1,this.applyRooms(),this.food.stray=t.kind!==`day`||t.day.goal===`harvest`,e&&await v8(),r){this.stash={w:this.colony.workers,s:this.colony.soldiers};let e=r.day.cond===`lean`,t=e?7:s(this.save.workers,14,22)+(r.team===`worker`?4:0),n=e?r.team===`soldier`?5:3:s(this.save.soldiers,2,5)+(r.team===`soldier`?3:0);this.colony.out=t+n,this.colony.reset(t,n),this.raids=r.day.goal===`defend`}else{for(let e of this.colony.ants)e.side===0&&e.alive&&(e.leg=-1,e.foe=null,e.item=null,e.b.fly=!1,e.bk=-1,e.hp=e.max,e.st!==`nest`&&this.colony.emerge(e,14+Math.random()*26));let e=t.kind===`story`?t.ch?14:[9,9,12,14][t.i]:9;for(;this.colony.workers<e;)this.colony.birth(!1)}if(this.player.spawn(7,-13,.55,-.83),this.last.copy(this.player.b.c),this.engine.post.fade=1,this.input.reset(),this.audio.hidden(!1),this.audio.level(`amb`,U.id===`kitchen`?0:.55),this.audio.level(`night`,U.id===`kitchen`?.7:0),e&&await v8(),this.wave=0,n?.id===`b6`&&(this.calledT=9),n){n.setup(this);let r=this.snap;if(this.snap=null,r&&(e&&await v8(),function(e,t){let n=e.mission.steps,r=e.food,i=Math.min(t.step,n.length-1);for(let t=0;t<i;t++)n[t].leave?.(e);t.pot&&e.pot.on&&e.pot.restore(t.pot),r.clear();for(let e of t.items){let n=r.add(e.k,e.x,e.z,e.t,e.p?e.y:void 0);if(n.locked=e.l,n.eat=e.e??0,e.k===`dew`){let r=e.t===`honey`||!e.t&&t.pot&&t.pot.honey>0;n.def={...n.def,value:e.value??(r?7:n.def.value)},n.o.scale.setScalar(e.scale??1)}}e.daily?e.colony.reset(t.w,t.s):e.colony.removeRivals();for(let n of t.foes)n.r?e.colony.raid(n.x,n.z,1):e.colony.rivals(n.x,n.z,1,null);t.boss?.k===`spider`?e.spider.hp=t.boss.hp:e.spider.gone(),t.boss?.k===`beetle`?(e.beetle.spawn(t.boss.x,t.boss.z,t.boss.sc),e.beetle.hp=t.boss.hp):e.beetle.gone(),Object.assign(e,{clock:t.clock,got:t.got,stolen:t.stolen,hurts:t.hurts,losses:t.losses,bridges:t.bridges,wave:t.wave}),t.rain>0&&(e.rainT=t.rain),e.robot.caught=t.caught,e.rhythm.best=t.best;let a=i;for(;i>0&&n[i].redo?.(e);)i--;e.step=i,i<a&&e.bridges>0&&e.bridges--}(this,r)),this.hud.banner(``,n.name,1.7),!r){this.spider.prowl(),this.later(t.kind===`day`?`day`:n.id);let e=n.steps.map(e=>e.at?.(this)).find(e=>e&&I(e.x,e.z)>40),r=e?I(e.x,e.z):0,i=U.id===`yard`;e&&n.id!==`b6`&&(this.player.spawn(i?e.x/r*15:7,i?e.z/r*15:-13,e.x/r,e.z/r),this.last.copy(this.player.b.c)),this.coach.knows(`rally`)&&(t.kind===`day`?t.day.goal!==`harvest`:[`m3`,`m4`,`k3`,`b1`,`b2`,`b4`].includes(n.id))&&this.colony.rally(!0),e&&t.kind===`story`&&n.id!==`m1`&&t.ch<2&&this.scatter(e),this.beetle.active&&i===!1&&(this.snack=null,this.beetle.enter(!0),this.shot=_8,this.hud.show(!1),this.hud.banner(``,``,0))}}else this.free();e&&await v8(),this.mode=`play`,this.input.enabled=!0,this.hud.show(!this.shot),x1(6);for(let e of this.food.items)e.def.big&&x1(e.def.r);this.engine.litter.force(),this.persist()}scatter(e){let t=this.player.b.c,n=I(e.x-t.x,e.z-t.z)||1,r=(e.x-t.x)/n,i=(e.z-t.z)/n,a=U.id===`yard`,o=(e,t)=>I(e,t)>20&&er(e,W(e,t)+1,t)>4&&(a?Er.every(n=>I(e-n.x,t-n.z)>n.r+14):Ei(e,t)<=0&&B(e,t)>14),s=(e,n,a)=>{for(let s of[n,-n,n*2,-n*2,0]){let n=t.x+r*e+i*s,c=t.z+i*e-r*s;if(o(n,c))return this.food.add(`crumb`,n,c,a)}return null};this.snack=s(17,4,`snack`)??s(22,7,`snack`);for(let e=1;e<5&&26+e*34<n-20;e++)s(26+e*34,e%2?12:-15,``)}first(){let e=this.snack,t=this.player;return e?e.done||this.clock>30||I(t.b.c.x,t.b.c.z)>95||this.robot.on&&this.robot.st!==`idle`||this.boss.active&&this.boss.st!==`hide`&&this.boss.c.distanceTo(t.b.c)<95?(e.tag=``,this.snack=null,null):t.carry===e?{hint:`bite`,at:J,show:[F(e.kind)+i.to+i.nest]}:{hint:`bite`,at:e.c,show:[F(e.kind)]}:null}lineT=0;lineId=``;later(e){this.lineId=e,this.lineT=4}say(e){!this.said.has(e)&&t_.has(e)&&(this.said.add(e),this.hud.say(...e_[e]),this.audio.say(e))}restart(){this.audio.hidden(!1),this.onPause?.(!1),this.mode=`result`,this.start(this.run)}newGame(){this.restore();let e=bb();for(let t of[`quality`,`eco`,`music`,`sfx`,`voice`,`buzz`])e[t]=this.save[t];this.save=e,this.eggs=this.colony.lost=0,this.applyRooms(),this.colony.reset(e.workers,0),u8(e)}cancelInput(){this.coach.stopHelp(),this.input.interrupt(),this.pot?.endPress(!0,!1),this.trails?.cancelStroke(),this.pot?.flight.cancelHold()}pause(){this.mode===`play`&&(this.doneT>0?this.doneT=.001:(this.mode=`pause`,this.pauseDraw=-1,this.cancelInput(),this.input.enabled=!1,this.audio.hidden(!0),this.persist(),this.onPause?.(!0)))}resume(){this.mode===`pause`&&(this.mode=`play`,this.input.enabled=!0,this.audio.hidden(!1),this.onPause?.(!1))}onPause;onResult;onTitle;onOpen;toTitle(){this.keep(),this.restore(),this.clearField(),this.mission=null,this.persist();for(let e of this.colony.ants)e.side===0&&(e.b.c.distanceTo(this.player.b.c)<22?e.st=`nest`:e.st===`cheer`&&(e.st=`wander`));this.mode=`title`,this.hud.show(!1),this.hud.point(null),this.input.reset(),this.input.enabled=!1,this.hud.gesture(``),this.audio.hidden(!1),this.player.spawn(18,24,.75,.66),this.audio.playMusic(g8()),this.onTitle?.()}enterNest(){this.nest.ready?this.mode===`play`&&this.encore>=0?this.doneT===-1&&this.finish():![`play`,`title`,`result`].includes(this.mode)||this.mode===`play`&&this.player.dead||(this.from=this.mode,this.from!==`play`&&this.restore(),this.cancelInput(),this.mode=`nest`,this.input.enabled=!1,this.hud.show(!1),this.hud.gesture(``),this.nest.enter(this.from!==`play`),this.audio.playMusic(`nest`),this.audio.level(`amb`,.12),this.audio.level(`night`,0),this.audio.play(`ui`)):this.nest.prepare(!0).then(ao).then(()=>this.enterNest())}leaveNest(){this.mode===`nest`&&(this.hud.point(null),this.nest.leave(),this.audio.play(`ui`),this.persist(),this.from===`title`?(this.mode=`title`,this.toTitle()):this.from===`result`?(this.mode=`result`,this.result?.next?this.start(this.result.next):this.toTitle()):(this.mode=`play`,this.input.enabled=!0,this.hud.show(!0),this.audio.level(`amb`,U.id===`kitchen`?0:.55),this.audio.level(`night`,U.id===`kitchen`?.7:0),this.player.spawn(5,-12,.4,-.9)))}keep(){if(!this.mission||this.mode!==`play`&&this.mode!==`pause`)return;let e=function(e){if(!e.mission||e.run.kind===`free`||e.encore>=0||e.doneT!==-1||e.mission.id===`b4`&&!e.pot.founded)return null;if(e.spider.item||e.beetle.item||e.boss.active&&e.boss.hp<=0)return;let t=e.spider.active?e.spider:e.beetle.active?e.beetle:null,n=e=>Math.round(e*10)/10;return{run:e.run,step:e.step,clock:n(e.clock),got:e.got,stolen:e.stolen,hurts:e.hurts,losses:e.losses,bridges:e.bridges,caught:e.robot.caught,best:e.rhythm.best,wave:e.wave,rain:n(e.rainT),w:e.colony.workers,s:e.colony.soldiers,items:e.food.items.filter(e=>!e.done&&e.tag!==`loot`).map(e=>({k:e.kind,x:n(e.c.x),y:n(e.c.y),z:n(e.c.z),t:e.tag===`snack`?``:e.tag,l:e.locked,p:e.perched,...e.kind===`dew`?{value:e.def.value,scale:e.o.scale.x}:{},...e.eat>0?{e:n(e.eat)}:{}})),foes:e.colony.ants.filter(e=>e.side===1&&e.alive&&e.st!==`loot`).map(e=>({x:n(e.raid?e.b.c.x:e.home.x),z:n(e.raid?e.b.c.z:e.home.z),r:e.raid})),boss:t?{k:t===e.spider?`spider`:`beetle`,hp:n(t.hp),x:n(t.c.x),z:n(t.c.z),sc:e.beetle.scale}:null,...e.pot.on?{pot:e.pot.snap()}:{}}}(this);e!==void 0&&(e||this.run.kind!==`free`)&&(this.save.snap=e)}saving;persist(){this.keep();let e=this.save,t=this.stash;e.workers=Math.max(6,t?t.w:this.colony.workers),e.soldiers=t?t.s:this.colony.soldiers,t||(e.lost=this.colony.lost,e.eggs=this.eggs);let n=u8(e);return typeof n!=`boolean`&&(this.saving=n,n.then(()=>{this.saving===n&&(this.saving=void 0)})),n}free(){if(this.freeT=30,this.spT=150,U.id===`yard`)for(let e of b6.slice(0,3))this.addFree(e);else if(U.id===`kitchen`){for(let e of x6.slice(0,4))this.addFree(e);this.robot.start(70,80,[0,1,2,3])}else this.pot.open(this.save.ch3,!0)}addFree(e){let t=U.id===`yard`?[`leg`,`cookie`,`berry`][Math.floor(Math.random()*3)]:Ei(e.x,e.z)>0?`sugar`:[`cheese`,`nut`,`cookie`][Math.floor(Math.random()*3)];this.food.add(t,e.x,e.z,`free`)}startRain(){this.stormTo=1,this.rainT=150,this.fx.raining=.25,this.audio.play(`thunder`),this.audio.level(`rain`,.25),this.hud.banner(i.rain,S3(this.rainT),1.8)}finish(){if(this.encore>=0){let e=this.result;e.got=this.got,e.extra=Math.floor(this.got-this.got0),e.lost=this.losses,this.encore=Math.max(0,this.encore),this.doneT=2.8,this.hud.end(!0),this.hud.gesture(``),this.hud.marker(null),this.audio.play(`win`),this.persist(),this.cheer();return}this.tally();let e=this.daily;!e||e.day.goal===`harvest`?this.cheer():(this.hud.end(!1),this.doneT=-1,this.encore=s(300-this.clock,90,210),this.got0=this.got,this.raids=!1,function(e,t){let n=T(t.seed^247535),r=t.map!==`yard`,i=e.food.items.filter(e=>e.def.big&&!e.done).map(e=>({x:e.c.x,z:e.c.z})),a=t.map===`pot`?[`cookie`,`leg`]:r?[`nut`,`cheese`]:[`leg`,`cookie`];for(let t of a){let a=hb(n,110,220,16,i,r);e.food.add(t,a.x,a.z,`big-`+t)}for(let t=0;t<12;t++){let t=hb(n,45,200,5,[],r);e.food.add(n()<.45?`seed`:`crumb`,t.x,t.z,`bit`)}}(this,e.day),this.hud.banner(i.star.repeat(this.result.stars.filter(Boolean).length),`+${S3(this.encore)}`,2.6))}tally(){this.save.snap=null;let e=this.mission,t=this.run,n=this.save,r=e.stars.map(([,e])=>e(this)),a=r.filter(Boolean).length;this.doneT=2.8,this.hud.end(!0),this.hud.gesture(``),this.hud.marker(null);let o=0,s=!1,c=null,l=Math.min(a,t.kind===`story`?n.stars[t.ch*4+t.i]??0:t.kind===`day`?n.days[t.day.key]?.stars??0:a),u=this.reward(a-l,l);if(t.kind===`story`){let r=t.ch*4+t.i;if(o=n.best[r],s=o>0&&this.clock<o,n.best[r]=o?Math.min(o,this.clock):this.clock,n.stars[r]=Math.max(n.stars[r]??0,a),n[v6[t.ch]]=Math.max(n[v6[t.ch]],t.i+1),t.i+1<g6[t.ch].length)c={kind:`story`,ch:t.ch,i:t.i+1};else{for(let e of[1,2,0])!c&&e!==t.ch&&n[v6[e]]<g6[e].length&&(c={kind:`story`,ch:e,i:n[v6[e]]});c??={kind:`free`,map:e.map}}}else if(t.kind===`day`){let e=t.day.goal,i=e!==`harvest`,c=i?this.clock:this.got;o=n.dbest[e]??0,s=a>0&&o>0&&(i?c<o:c>o),a>0&&(n.dbest[e]=o?i?Math.min(o,c):Math.max(o,c):c);let l=n.days[t.day.key];(!l||a>l.stars||a===l.stars&&(i?c<l.score:c>l.score))&&(n.days[t.day.key]={stars:a,score:c,time:this.clock,team:t.team,met:r,...l?.old||t.day.old?{old:!0}:{}});let u=Object.keys(n.days).sort();for(;u.length>400;)delete n.days[u.shift()]}a?this.audio.play(`win`):this.hud.banner(i.clock,`0:00`,1.6),this.result={run:t,name:e.name,pic:e.pic,stars:r,tags:e.stars.map(([e])=>e),time:this.clock,best:n.best[t.kind===`story`?t.ch*4+t.i:0]??0,record:s,got:this.got,extra:0,lost:this.losses,next:c,gift:u},t.kind===`day`&&(this.result.best=n.dbest[t.day.goal]??0,this.said.delete(`end`)),this.persist()}cheer(){let e=this.player,t=I(e.b.c.x,e.b.c.z)<46&&!this.boss.active&&!(this.robot.on&&this.robot.st!==`idle`)&&!e.b.fly&&!e.climbing;this.party=0,this.doneT=2.3,this.hud.show(!1),this.hud.say(``,``),this.input.reset(),this.input.enabled=!1,this.hitT=0,this.stormTo=0,this.rainT=0,e.settle(),t||(this.engine.post.fade=1,this.fadeTo=0,this.spider.gone(),this.beetle.gone(),this.robot.stop(),this.colony.removeRivals(),e.spawn(9,-17,.47,-.88),this.last.copy(e.b.c),e.moveCam(9)),this.colony.cheer(!t);let n=e.b.c,r=this.engine.cam.position,i=Math.atan2(r.x-n.x,r.z-n.z);this.eggAt=[.95,-.95,1.35].map(e=>{let t=n.x+Math.sin(i+e)*9.5,r=n.z+Math.cos(i+e)*9.5;return K(t,W(t,r)+1.6,r)}),this.fx.joy(n,46)}celebrate(e){this.hud.quiet=!0,this.party+=e,this.doneT>0&&(this.doneT-=e,this.doneT<=0&&this.saving&&(this.doneT=.001),this.doneT<=0&&(this.doneT=-2,this.mode=`result`,this.fx.joy(this.player.b.c,40),this.onResult?.(this.result))),this.engine.post.aperture=L(this.engine.post.aperture,.45,G(3,e)),this.world(e,!0),this.player.pose(e)}entrance(e){let t=this.beetle,n=this.engine,r=n.cam,i=(_8-this.shot)/_8;if(this.shot-=e,this.shot<.16&&this.fadeTo===0&&(this.fadeTo=1),this.shot<=0){this.shot=0,this.fadeTo=0,n.post.fade=1,t.enter(!1),this.hud.show(!0),r.fov=52,r.updateProjectionMatrix(),this.player.moveCam(9);return}t.update(e),this.colony.update(e),this.fx.update(e),this.audio.update(e);let a=re(0,1,i),o=t.c,s=_a.beetle.x+L(34,22,a),c=_a.edge+L(92,74,a);r.up.set(0,1,0),r.position.set(s,W(s,c)+L(5,9,a),c),this.shakeV>.01&&(r.position.y+=(Math.random()-.5)*this.shakeV),r.lookAt(o.x,o.y+3,o.z),r.fov!==40&&(r.fov=40,r.updateProjectionMatrix()),n.post.focus=r.position.distanceTo(o)-6,n.post.aperture=.9,this.ants.begin(),this.ants.end(),n.update(e,o),n.render()}egg(e){let t=this.eggAt[e%3].clone().project(this.engine.cam);return{x:(t.x*.5+.5)*innerWidth,y:(.5-t.y*.5)*innerHeight}}born(e,t){this.fx.joy(this.eggAt[e%3],14),t&&this.colony.join(this.eggAt[e%3])}reward(e,t){let n=this.save,r=this.stash,i=r?r.w:this.colony.workers,a=s(Math.min(46,this.cap+(r?0:e))-i,0,e),o=(e-a)*3;if(r)r.w+=a;else for(let e=0;e<a;e++)this.colony.birth(!1);return n.food+=o,n.total+=o,{ants:a,food:a?0:o,from:t}}shake(e){this.shakeV=Math.max(this.shakeV,e)}buzz(e){if(this.save.buzz&&this.mode===`play`)try{navigator.vibrate?.(e)}catch{}}impact(e){this.hitT=.055*e,this.player.punch(e),this.shake(.22*e),this.buzz(18);let t=this.player.b;this.fx.crumbs(K().copy(t.c).addScaledVector(t.f,3),Math.round(4*e))}seen(e){let t=this.save;if(t.seen.includes(e))return;let n=ma.find(t=>t.id===e);n&&(t.seen.push(e),this.hud.note(F(e),n.name),this.audio.play(`star`,.5))}wallNear(e){let t=null,n=1e9,r=U.id===`kitchen`?_a.legs:o.rocks.filter(e=>e.kind===`rock`&&Math.min(e.sc.x,e.sc.z)>8&&I(e.c.x,e.c.z)>45).map(e=>e.c);for(let i of r){let r=I(i.x-e.x,i.z-e.z);r<n&&(n=r,t=i)}return t?K(t.x,14,t.z):null}onPick(e){this.seen(e.kind),this.buzz(10),this.coach.learn(`bite`)}onGrip(e){this.seen(e.kind),this.buzz(14),this.coach.learn(`grip`),this.colony.assign(e)}praise(e){this.mode===`play`&&(this.hud.praise(e),this.audio.play(`star`,.45,1.25),this.buzz(14))}onTrail(e){let t=this.mission?.id,n=this.food.byTag(t===`m2`?`leg`:`cookie`),r=e.linked&&(t===`b4`?this.pot.road:t!==`m2`&&t!==`m3`&&e.nodes.some(e=>e.p.distanceToSquared(J)>2116)||!!n&&this.trails.nearest(e,n.c).d<60&&(t!==`m3`||!g3(e)));if(r||this.coach.miss(),r){this.coach.learn(`phero`);for(let t of this.colony.ants)t.side===0&&t.st===`follow`&&(t.st=`trail`,t.trail=e,t.dir=1,t.ti=this.trails.nearest(e,t.b.c).i,t.t=0);this.hud.toast(i.phero+i.to+i.nest+i.ok,``,`good`,1.6),this.audio.play(`rally`)}else this.hud.toast(i.phero+i.to+i.nest+i.no,``,`warn`,2)}onLoss(e){this.losses++,this.player&&e.b.c.distanceTo(this.player.b.c)<220&&this.hud.toast(e.soldier?i.soldier:i.ant,`−1`,`warn`,1.4)}onGiant(){this.seen(`giant`)}onSpider(){this.seen(`spider`),this.hud.toast(F(`spider`),`!`,`warn`,1.6),this.shake(.4),this.say(`shake`)}onBeetle(){this.seen(`beetle`),this.hud.toast(F(`beetle`),`!`,`warn`,1.6),this.shake(.3)}armorT=0;onWarn(e){if((e===`pit`||e===`antpit`)&&this.seen(`antlion`),e===`armor`){if(this.engine.time-this.armorT<4)return;this.armorT=this.engine.time}this.hud.toast({leap:i.sides,shake:i.rally,pit:i.sides,antpit:F(`antlion`)+i.ant,tired:i.jaw,armor:F(`beetle`)+i.to+i.wall,charge:i.sides,flip:F(`flip`)+i.jaw}[e],``,e===`tired`||e===`flip`?`good`:`warn`,1.6)}onGrabbed(){this.input.take(`bite`),this.hud.struggle(0)}onSpiderDead(){this.audio.play(`win`)}onBeetleDead(){this.audio.play(`win`)}onBridge(){this.bridges++,this.seen(`bridge`),this.hud.toast(i.bridge+i.ok,``,`good`,1.6),this.audio.play(`rally`),this.say(`bridge`)}onHoney(e){this.seen(`aphid`),this.seen(`dew`)}onRaft(){this.seen(`raft`),this.hud.toast(F(`raft`)+i.ok,``,`good`,1.8),this.audio.play(`rally`),this.shake(.3)}onLadies(e){this.hud.toast(F(`lady`),e>1?`×${e}`:`!`,`warn`,1.8),this.buzz(40)}onEaten(){this.hud.toast(F(`aphid`),`−1`,`warn`,1.4),this.buzz(20)}onLadyOut(){this.seen(`lady`),this.hud.toast(F(`lady`)+i.ok,``,`good`,1.4),this.audio.play(`star`,.7)}onFounded(){let e=this.player,t=k.nest2;this.pot.found(),this.pot.flight.stop(),this.seen(`princess`),this.engine.post.fade=1;let n=I(k.far.x-t.x,k.far.z-t.z),r=(k.far.x-t.x)/n,a=(k.far.z-t.z)/n;e.spawn(t.x+r*15,t.z+a*15,r,a),this.last.copy(e.b.c),e.moveCam(9);let o=0;for(let e of this.colony.ants)if(e.side===0&&e.alive&&!e.soldier&&!e.busy&&o<9){let n=o++/9*6.28;e.st===`nest`&&this.colony.emerge(e),e.unhaul(),e.st=`follow`,e.t=0,e.b.fly=!1,e.b.c.set(t.x+Math.cos(n)*13,0,t.z+Math.sin(n)*13),e.b.c.y=W(e.b.c.x,e.b.c.z)+3,e.b.f.set(Math.cos(n),0,Math.sin(n)),e.b.snap()}this.hud.banner(i.nest+i.nest,``,2),this.audio.play(`star`)}swimT=0;onSwim(){this.say(`water`),this.engine.time-this.swimT>20&&(this.swimT=this.engine.time,this.hud.toast(i.ant+i.to+i.bridge,``,``,2))}onRobot(e){if(e===`warn`){this.seen(`robot`),this.shake(.5),this.audio.play(`clunk`),this.buzz(120),this.run.kind===`story`&&this.say(`k2`);for(let e of this.colony.ants)e.side===0&&e.st===`wander`&&(e.goal.set(.1,0,0),e.t=0)}else{let e=this.robot.caught;this.hud.toast(e?F(`robot`):F(`robot`)+i.ok,e?`${e}`:``,e?``:`good`,1.6)}}onSwept(e){e.unhaul(),e.st=`nest`,e.t=-14,e.leg=-1,e.foe=null,this.audio.play(`drop`,.4)}onStolen(e){this.stolen=Math.max(0,this.stolen+e),this.hud.toast(i.food,e>0?`−${e}`:`+${-e}`,e>0?`warn`:`good`,1.4),e>0&&this.audio.play(`hurt`,.5)}onDig(e,t){if(t&&this.coach.learn(`room`),this.applyRooms(),this.hatchT=1,e===`barracks`&&t){this.eggs+=1;for(let e=0;e<3;e++)this.colony.birth(!0)}this.persist()}deliver(e){if(e.tag===`treat`){this.fx.crumbs(K(J.x,J.y+6,J.z),6),this.audio.play(`ui`,.4);return}let t=this.save,n=this.rank,r=Tr(t,`garden`),a=Math.round((e.def.value+(e.def.big?0:Math.max(0,Tr(t,`granary`)-1)))*this.food.rich*(1+[0,.15,.25,.35][r]+(ln(t,`save`)?.1:0))*(e.kind===`dew`?[1,1.5,2,2.5][Tr(t,`honey`)]:1));t.food+=a,t.total+=a,this.got+=a,t.delivered++,this.audio.play(`deliver`),this.buzz(30),this.fx.crumbs(K(J.x,J.y+8,J.z),14),this.party<0&&this.hud.toast(F(e.kind),`+${a}`,`good`,1.8),e.tag===`spider`&&this.spider.gone(),e.kind===`beetle`&&this.beetle.gone(),this.rank>n&&(this.hud.note(i.nest,ia[this.rank].name),this.audio.play(`star`)),this.persist()}playerDown(){this.downT=0,this.player.held=0,this.hud.struggle(-1),this.food.drop(this.player),this.colony.lost++,this.losses++,this.audio.play(`hurt`),this.spider.active&&(this.spider.hp=Math.min(100,this.spider.hp+12)),this.beetle.active&&(this.beetle.hp=Math.min(100,this.beetle.hp+12))}pauseDraw=-1;frame(e,t){let n=this.engine;n.post.scale=_b.scale,n.every=_b.cap<60?1:2,this.shakeV*=1-G(4.5,e),n.post.hurt=L(n.post.hurt,this.player.hp<35&&this.mode===`play`?.45:0,G(3,e)),n.post.fade=L(n.post.fade,this.fadeTo,G(7,e)),this.mode!==`load`&&(this.mode!==`pause`&&this.hud.update(e),this.mode===`nest`?(this.nest.update(e),this.hatch(e),this.inNest(e),this.wallT-=e,this.wallT<0&&(this.wallT=1,this.nest.labels()),n.post.storm=0,n.r.shadowMap.needsUpdate=!0,n.post.render(this.nest.scene,this.nest.cam,!1)):this.mode===`pause`?(this.pauseDraw!==n.viewId||Math.abs(n.post.fade-this.fadeTo)>.001||n.post.hurt>.001)&&(n.render(),this.pauseDraw=n.viewId):this.party>=0&&(this.mode===`play`||this.mode===`result`)?this.celebrate(e):this.mode===`title`||this.mode===`result`?(this.titleCam(e),this.world(e,!0)):this.shot>0?this.entrance(e):(this.hitT>0&&(this.hitT-=e,e*=.06),this.play(e),this.mode===`play`&&this.world(e,!1),this.input.clearHelp()))}nestT=0;inNest(e){let t=this.input,n=this.coach;if(n.idle=t.n===this.nestN?n.idle+e:0,this.nestN=t.n,(this.nestT-=e)>0)return;this.nestT=.2;let r=e=>this.hud.root.querySelector(e),i=!!r(`.sheet.on,.menu.on`),a=!n.knows(`room`);this.hud.point(i||!a&&!this.nest.shifting&&n.idle<5?null:this.nest.shifting?r(`.nestui .tag.can:not(.off)`)??r(`.nestui .tag.own:not(.off)`):this.canDig?r(`.nestui .side.on button.ok`)??r(`.nestui .tag.slot.can:not(.off)`):a?null:r(`.nestui .go`))}nestN=0;lunge(){let e=this.player,t=this.colony.foeNear(d8),n=this.boss,r=n.active&&n.st!==`hide`&&n.c.distanceTo(e.b.c)<90,i=t||r||this.fetch?null:this.food.close(e,d8,this.goalAt?7:d8);if(!t&&!i){let e=this.coach.op;if(!this.coach.knows(`stick`)||(e===`rally`||e===`phero`||e===`drop`||e===`look`)&&!this.coach.knows(e)){this.coach.miss();return}}if(U.id===`pot`&&this.goalAt&&!t&&!i)this.dashTo(this.goalAt,7);else if(!t&&!i){if(this.spider.active&&![`hide`,`dying`].includes(this.spider.st)){let t=I(e.b.c.x,e.b.c.z)<40,i=this.colony.followers<3;if(i&&this.coach.knows(`rally`)&&this.callAll()>2)return;if(i&&!t){e.seekT=1.5,e.seek={far:!0,home:!0,at:()=>this.way(this.homeAt.set(J.x,e.b.c.y,J.z),6),act:()=>I(e.b.c.x,e.b.c.z)<30};return}r||(e.seekT=1.5,e.seek={far:!0,at:()=>this.way(n.c,6),act:()=>n.c.distanceTo(e.b.c)<70});return}if(r){!this.colony.followers&&this.coach.knows(`rally`)&&this.callAll();return}if(this.hintNow===`rally`&&!this.coach.knows(`rally`))return;if(this.hintNow===`rally`&&!this.colony.followers){this.callAll();return}if(!this.goalAt){this.hintNow===`rally`&&this.callAll();return}let t=this.food.atPoint(this.goalAt);if(e.on>=0&&(!h8(t)||e.on!==di.group)){e.letGo();return}e.seekT=1.5,e.seek={far:!0,hold:this.nudgeT>5,up:h8(t)?di.group:void 0,goal:t?.c,at:()=>this.goalAt?h8(t)?this.stemAim(t.c):this.way(this.goalAt,t?.def.big?t.def.r:6):null,act:()=>!this.fetch&&this.food.tryGrab(e,!1)||!!this.goalAt&&this.goalAt.distanceTo(e.b.c)<7}}else i&&e.on>=0&&!(h8(i)&&e.on===di.group)?e.letGo():(e.seekT=h8(i)?9:1.7,e.seek=t?{at:()=>t.alive?t.b.c:null,act:()=>{let n=t.b.c.distanceTo(e.b.c)<8&&this.colony.playerBite();return n&&(e.bite=1,this.audio.play(`bite`,1.1),this.impact(1)),n}}:{up:h8(i)?di.group:void 0,goal:i.c,at:()=>i.holder||i.done||i.eat>0?null:h8(i)?this.stemAim(i.c):i.c,act:()=>this.food.tryGrab(e)})}route(e){let t=this.food.atPoint(e);return h8(t)?this.stemAim(e):this.way(e,t?.def.big?t.def.r:6)}way(e,t){let n=this.player.b.c,r=e.x-n.x,i=e.z-n.z,a=r*r+i*i||1;if(U.id===`pot`){if(!sa.bridges.length)return e;let t={x:0,z:0};return hn(n.x,n.z,e.x,e.z,t),t.x===e.x&&t.z===e.z?e:p8.set(t.x,n.y,t.z)}if(U.id!==`yard`||!Er.some(e=>{let t=s(((e.x-n.x)*r+(e.z-n.z)*i)/a,0,1);return I(n.x+r*t-e.x,n.z+i*t-e.z)<e.r+9})||!(e=>!!x1(e).D)(t))return e;let o={x:0,z:0};if(I(e.x,e.z)<20)return S1(n.x,n.z,t,o)<0?e:K(n.x+o.x*20,n.y,n.z+o.z*20);if(!this.road.length||I(this.road[0].x-e.x,this.road[0].z-e.z)>12){this.road=[{x:e.x,z:e.z}];let{x:n,z:r}=e;for(let e=0;e<160&&I(n,r)>30&&S1(n,r,t,o)>=0;e++)this.road.push({x:n+=o.x*7,z:r+=o.z*7})}let c=0,l=1e9;return this.road.forEach((e,t)=>{let r=I(e.x-n.x,e.z-n.z);r<l&&(l=r,c=t)}),c<4?e:K(this.road[c-3].x,n.y,this.road[c-3].z)}stemAim(e){let t=di.pts,n=this.player.b.c;if(this.player.on!==di.group)return K(t[1].x,n.y,t[1].z);if(e.y-n.y<11)return e;let r=n.y+10,i=0;for(;i<t.length-2&&t[i+1].y<r;)i++;let a=t[i].clone().lerp(t[i+1],s((r-t[i].y)/(t[i+1].y-t[i].y),0,1)),o=this.engine.time;if(this.player.b.n.y<-.35&&(this.roundT=o+.7),o<this.roundT){let e=n.x-a.x,t=n.z-a.z,r=I(e,t)||1;return K(n.x+(-t*12-e*5)/r,n.y-3,n.z+(e*12-t*5)/r)}return a}callAll(){let e=this.player;this.calledT=0,this.audio.play(`rally`),this.buzz(12);let t=this.colony.rally(this.boss.active&&this.boss.c.distanceTo(e.b.c)<130||this.robot.on&&this.robot.st!==`idle`);return!t&&!this.colony.followers&&this.hud.toast(i.ant,`0`,``,1.2),this.fx.dust(e.b.c,4),t}dashTo(e,t){let n=this.player;if(n.on>=0&&n.climbing){n.letGo();return}let r=e.clone();n.seekT=1.6,n.seek={home:!0,far:!0,hold:this.nudgeT>5,at:()=>this.way(r,6),act:()=>I(n.b.c.x-r.x,n.b.c.z-r.z)<t}}homeAt=K();dash(){let e=this.player;e.on>=0?e.letGo():(e.seekT=1.6,e.seek={home:!0,far:!0,hold:this.nudgeT>5,at:()=>e.carry?this.way(this.homeAt.set(J.x,e.b.c.y,J.z),6):null,act:()=>!e.carry})}nudge(e,t){let n=this.player,r=this.input,i=e?e.distanceTo(n.b.c):0,a=this.coach;if(!e||n.grip||n.held>0||n.dead||r.phero||this.pot.flight.busy||this.pot.dance||this.herd.cur||this.boss.active&&this.boss.st!==`hide`&&this.boss.c.distanceTo(n.b.c)<95||this.step!==this.nStep||this.nAt.distanceTo(e)>12||i<this.nBest-5||i<9){if(e&&this.step===this.nStep&&this.nAt.distanceTo(e)<=12&&i<this.nBest&&i>20&&(this.along+=this.nBest-i)>45){this.along=0,this.audio.play(`ui`,.28,1.25),this.buzz(6);let e=this.hud.b.mark;e.classList.remove(`hit`),e.offsetWidth,e.classList.add(`hit`)}return this.nStep=this.step,this.nBest=i,this.nudgeT=0,e&&this.nAt.copy(e),0}return this.nAt.copy(e),this.nudgeT+=t,this.nudgeT>40&&(this.nudgeT=21,!a.helping&&(!a.op||a.knows(a.op))&&a.knows(`stick`)&&a.knows(n.carry?`home`:`bite`)&&a.idle<45&&!n.seek&&!this.colony.foeNear(60)&&!(this.robot.on&&this.robot.st!==`idle`)&&(n.climbing||(this.autoT=1.7,n.carry?this.dash():this.dashTo(e,7)))),this.nudgeT>10?2:+(this.nudgeT>5)}full=null;short(e,t){if(this.mission?.id===`m2`&&this.step===0)return null;if(this.fetch){let e=this.fetch,t=this.player,n=t.b.c,r=this.food.need(e),a=this.food.count(e)+this.colony.followers,o=e.c.distanceTo(n)<e.def.r+42;return e.done||e.dry||e.eat>0||t.grip===e||this.boss.active||a>=r&&e.c.distanceTo(n)<e.def.r+24||this.trails.list.some(t=>t.linked&&!t.rec&&this.trails.nearest(t,e.c).d<60)?(this.fetch=null,this.lackT=0,null):(a>=r?this.full=e:a<r-2&&(this.full=null),this.full===e?{hint:null,at:e.c,show:[F(e.kind)]}:{hint:I(n.x,n.z)>46?o||this.input.phero&&this.trails.cur?`phero`:null:`rally`,at:J,show:[i.ant,`${a}／${r}`]})}let n=e?this.food.items.find(t=>t.c===e&&t.def.big&&!t.dry&&t.eat<=0):null,r=this.player.b.c,a=n?this.food.need(n):0,o=n?this.food.count(n)+this.colony.followers:0;return n&&n.c.distanceTo(r)<n.def.r+26&&(this.met=n),!n||this.met!==n||o>=a||this.boss.active||this.trails.list.some(e=>e.linked&&!e.rec&&this.trails.nearest(e,n.c).d<60)?(this.lackT=0,null):(this.lackT+=t)<4||this.player.grip===n?null:(this.fetch=n,this.short(e,t))}markerSource=``;markerIcon=``;lead(e,t=``){if(e&&U.id===`pot`&&!this.pot.flight.busy&&sa.bridges.length&&Ei(e.x,e.z)!==Ei(this.player.b.c.x,this.player.b.c.z)){let t=Ei(this.player.b.c.x,this.player.b.c.z)<0?k.dock:k.far;I(t.x-this.player.b.c.x,t.z-this.player.b.c.z)>16&&(e=t)}let n=this.player.b.c,r=e?e.distanceTo(n):0,a=!!e&&I(e.x-J.x,e.z-J.z)<2;!a&&this.markerSource!==t&&(this.markerSource=t,this.markerIcon=t.match(/<img[^>]*>|<svg[\s\S]*?<\/svg>/)?.[0]??``),this.hud.marker(e,r,a?i.nest:this.markerIcon),this.fx.scent=e&&r>20&&!this.pot.flight.busy?e:null,this.goalAt=e&&r>7?e:null}get canDig(){let e=this.save;return Et.some((t,n)=>t.need<=this.rank&&!e.rooms.some(e=>e.slot===n))&&ei(e).some(t=>e.food>=oa[t].cost[0])}act(){let e=this.player,t=this.hud,n=e.b.c,r=this.hintNow,i=!e.carry&&r!==`phero`&&!this.input.phero&&this.food.items.some(e=>e.def.big&&!e.locked&&!e.done&&!e.dry&&e.eat<=0&&I(e.c.x-n.x,e.c.z-n.z)<e.def.r+60),a=this.pot.flight.st!==`off`,o=this.colony.followers,s=this.bridge.spare;t.flag(`rally`,`gone`,a),t.dim(`rally`,!(r===`rally`||!e.grip&&!e.carry&&(o>0||s||this.callable)||this.boss.active)),t.flag(`phero`,`gone`,a),t.dim(`phero`,!(r===`phero`||this.input.phero||!e.carry&&(i||this.pot.founded||U.id===`pot`&&!this.mission&&this.save.ch3>3&&I(n.x-k.nest2.x,n.z-k.nest2.z)<60))),t.icon(`bite`,this.pot.icon()||(e.carry?e.climbing&&e.alt>8?`leap`:`nest`:e.grip?this.rhythm.on?`heave`:`rally`:this.bridge.ready?`bridge`:`jaw`)),t.icon(`rally`,this.rhythm.on?`heave`:s&&I(e.b.c.x-this.bridge.a.x,e.b.c.z-this.bridge.a.z)<45?`unbridge`:`rally`),t.count(o)}play(e){let t=this.input,n=this.player;if(t.take(`pause`)){this.pause();return}if(this.save.time+=e,(this.snapT+=e)>5&&(this.snapT=0,this.persist()),this.doneT===-1&&(this.encore<0?this.clock+=e:this.encore=Math.max(0,this.encore-e)),this.lineT>0&&(this.lineT-=e)<=0&&this.say(this.lineId),this.downT>=0&&(this.downT+=e,this.downT>.9&&(this.fadeTo=1),this.downT>1.7)){if(this.downT=-1,this.fadeTo=0,this.colony.workers>6){let e=this.colony.ants.find(e=>e.side===0&&!e.soldier&&(e.st===`nest`||e.st===`wander`));e&&(this.colony.ants=this.colony.ants.filter(t=>t!==e),this.colony.workers--)}n.spawn(7,-13,.55,-.83),this.hud.toast(i.ant,`−1`,`warn`,1.6)}t.clearHelp(),this.coach.assist(e);let r=this.coach.lit,a=t.take(`bite`),o=t.take(`rally`),s=t.take(`drop`);if(this.mission?.id===`b6`){this.coach.tick(e),function(e,t,n){let r=e.step;e.wave===r&&d6[r]&&(t||n)&&(t===n||d6[r]!==(t?`bite`:`rally`)?(e.hurts++,e.coach.miss(),e.hud.toast(i.bridge,`×`,`warn`,.5),e.audio.play(`splash`,.4)):(e.wave++,e.coach.helping&&(e.pot.mark=1),e.audio.play(n?`rally`:`hook`),e.buzz(12),[3,8,15].includes(e.wave)&&(e.pot.mark||e.coach.learn(`weave`),e.pot.mark=0,e.pot.launchPetal())))}(this,a,o),this.guideT+=e,(this.guideT>.055||a||o)&&(this.guide(this.guideT),this.guideT=0),this.hud.track(this.engine.cam);return}let c=this.coach.wrong,l=r&&(a&&r!==`bite`||o&&r!==`rally`&&!this.rhythm.on||s&&r!==`drop`);this.calledT+=e,this.autoT=n.seek?this.autoT-e:0,this.coach.tick(e);let u=o,d=!1;if(this.biteT-=e,a&&(this.biteT<=0||n.held>0||this.pot.dance)){if(n.bite=1,this.biteT=.3,n.held>0)this.spider.struggle(),this.audio.play(`bite`,.6),this.buzz(12);else if(!n.dead&&!n.b.fly&&!this.pot.press()){if(n.grip)u=d=!0;else if(n.carry&&n.climbing&&n.alt>8)n.letGo(),this.coach.learn(`leap`);else if(n.carry&&!this.colony.foeNear(16)){let e=n.carry;e!==this.snack&&!e.tag&&I(n.b.c.x,n.b.c.z)>60&&this.colony.followers?(this.food.drop(n),this.colony.relay(e),this.audio.play(`ui`,.5)):this.dash()}else if(this.bridge.ready&&this.bridge.start())this.audio.play(`rally`),this.coach.learn(`bridge`);else{n.carry&&this.food.drop(n);let e=this.colony.charge(),t=this.colony.playerBite(),r=t||this.boss.bitten(n.b.c);if((r||e)&&this.coach.learn(`fight`),r)this.audio.play(`bite`,1.1),this.impact(t?1:1.2);else if(this.fetch||!this.food.tryGrab(n)){this.audio.play(`bite`,.35);let e=this.bridge.site();e?this.hud.toast(i.bridge,`${this.colony.followers}／${e.need}`,`warn`,1.8):this.lunge()}e&&this.hud.toast(i.ant+i.jaw,`×${e}`,`good`,1.2)}}}if(u&&!this.rhythm.press()){let e=this.bridge.a,t=n.grip;!t&&this.bridge.spare&&I(n.b.c.x-e.x,n.b.c.z-e.z)<45&&this.bridge.release();let r=this.callAll();d&&r>0?this.coach.learn(`call`):r?this.coach.learn(`rally`):this.colony.followers||this.coach.miss(),t&&d&&!r&&!t.dry&&this.food.count(t)+this.colony.followers<this.food.need(t)&&!this.trails.list.some(e=>e.linked&&!e.rec&&this.trails.nearest(e,t.c).d<60)&&(this.food.drop(n),this.fetch=t)}s&&(n.grip?(this.food.drop(n),this.coach.learn(`drop`)):n.climbing&&!n.carry?(n.letGo(),n.b.fly&&this.coach.learn(`drop`)):n.carry&&(this.food.drop(n),this.coach.learn(`drop`))),l&&this.coach.wrong===c&&this.coach.miss(),this.hud.flag(`drop`,`on`,!n.b.fly&&(n.climbing||!!n.grip||!!n.carry)),this.hud.flag(`hud`,`lean`,this.save.mission===0&&this.run.kind===`story`&&this.run.ch===0&&this.run.i===0);let f=this.pot.flight.st===`off`&&!n.load&&(!this.daily||this.encore>=0&&this.doneT===-1)&&n.nearNest(17)&&!n.carry&&!n.grip&&!n.dead&&(this.encore>=0||!this.mission||this.got>0&&this.canDig);this.hud.flag(`enter`,`on`,f),this.hud.icon(`enter`,this.encore>=0?`done`:`nest`);let p=n.b.c.distanceTo(this.last);if(p<20&&(this.walked+=p),this.last.copy(n.b.c),this.looked+=Math.abs(t.dx)+Math.abs(t.dy),this.boss.active){let t=0,n=0,r;for(let e of this.colony.ants)if(e.side===0&&e.alive){if(t++,e.st!==`nest`){if(++n>=8)break}else!r&&e.t>0&&(r=e)}if(this.aidT+=e,n>=8)this.aidT=0;else if(r&&this.aidT>4)this.aidT=0,this.colony.emerge(r),r.st=`follow`,r.hp=r.max,r.t=0;else if(t<8&&this.aidT>12){this.aidT=0;let e=this.colony.birth(!1);this.colony.emerge(e),e.st=`follow`,e.t=0,this.hud.toast(i.ant,`+1`,`good`,1.4)}}else this.aidT=0;if(this.engine.post.aperture=L(this.engine.post.aperture,this.lensTo,G(2,e)),this.guideT+=e,this.guideT>.055){let e=this.guideT;this.guideT=0,this.guide(e)}this.mode===`play`&&this.hud.track(this.engine.cam)}guideT=0;lensTo=1;bigAt=K();guide(e){let t=this.mission,n=this.player;if(t&&this.encore>=0){if(this.doneT===-1){if(this.hud.goal(i.food,`+${Math.floor(this.got-this.got0)}　${S3(this.encore)}`,this.encore<15),this.coach.idle>7&&(this.bound=!0),(n.carry||n.grip)&&(this.bound=!1),this.bound)this.teach(null,J,i.nest,e,0);else{let t=this.roam(e);this.teach(t.h,t.a,t.show,e,this.nudge(t.a,e))}this.encore<=0&&this.finish()}}else if(t&&this.doneT===-1){let n=t.steps[this.step],r=this.first();if(!r&&n?.done(this)?(n.leave?.(this),this.step++,this.audio.play(`ui`,.6),(n=t.steps[this.step])||this.finish()):!r&&n?.back?.(this)&&(n=t.steps[--this.step]),n){let i=typeof n.show==`function`?n.show(this):n.show,a=n.hint?.(this)??null,o=n.at?.(this)??null;this.coach.rest=!!n.rest?.(this);let s=r??this.short(o,e);r?(i=r.show,a=r.hint,o=r.at):s&&(this.fetch||!a||a===`bite`)&&(i=s.show,a=s.hint,o=s.at),this.hud.goal(...i);let c=t.id===`b6`?0:this.nudge(o,e);this.spider.prowling===2&&(o=null,a=null),this.teach(a,o,i[0],e,c)}}if(t||this.freePlay(e),t?.id===`b6`){let e=this.hud;e.flag(`enter`,`on`,!1),e.flag(`drop`,`on`,!1),e.flag(`phero`,`gone`,!0),e.flag(`rally`,`gone`,!1),e.icon(`bite`,`bridge`),e.icon(`rally`,`rally`),e.count(0),e.dim(`bite`,this.coach.lit!==`bite`),e.dim(`rally`,this.coach.lit!==`rally`)}else this.act(),this.usable();if(this.rainT>0){this.rainT-=e;let t=1-this.rainT/150;if(this.fx.raining=.25+t*.9,this.rainT<=0){let e=this.food.byTag(`berry`);e&&(this.food.remove(e),this.save.food+=12,this.save.total+=12,this.hud.toast(F(`berry`)+i.rain,`½`,`warn`,2.4))}}else{let t=this.engine.mood.rain??0;this.fx.raining+=s(t-this.fx.raining,-e*.1,e*.1)}this.audio.level(`rain`,Math.min(.85,this.fx.raining*.75));let r=n.grip;if(!r){let e=1e9;for(let t of this.food.items)if(t.def.big&&!t.locked&&t.eat<=0){let i=t.c.distanceTo(n.b.c);i<e&&(i<40||this.food.count(t)>0)&&(e=i,r=t)}}r&&r.c.distanceTo(n.b.c)<150?(this.mark===r.c&&this.hud.marker(this.markAt.set(r.c.x,r.c.y+r.def.h-1,r.c.z),r.c.distanceTo(n.b.c)+9,F(r.kind)),this.hud.load(this.bigAt.set(r.c.x,r.c.y+r.def.h+6,r.c.z),this.food.count(r),this.food.need(r),r.dry?i.bridge:r.stuck>1.2?i.sides:``)):this.hud.load(null),n.grip&&n.grip.lift>.8&&this.run.kind===`story`&&(this.helpT+=e)>1.5&&this.say(`hey`);let a=this.boss,o=a.active?a.c.distanceTo(n.b.c):999,c=a.active&&a.st!==`hide`&&a.st!==`roam`,l=this.robot.on&&this.robot.st!==`idle`;n.wantDist=n.grip?27:o<90&&c?31:l&&this.robot.danger(n.b.c.x,n.b.c.z,40)?26:this.bridge.st===`build`?24:this.colony.followers>6?19:13;let u=this.pot,d=u.flight.st;u.on&&(t?.id===`b6`?n.wantDist=32:u.dance?n.wantDist=29:d===`walk`?n.wantDist=23:u.flight.busy?n.wantDist=d===`fly`?27:24:this.herd.cur&&(n.wantDist=11)),this.lensTo=a===this.spider&&this.spider.prowling>1?.3:o<100&&c?.4:this.fx.giant.step>=0||l?.3:n.grip?.6:u.dance?.45:d===`fly`?.35:d===`off`?1:.6;let f=this.colony.foes(n.b.c,80),p=this.daily?`daily`:g8();c&&o<200||this.rainT>0?(this.audio.playMusic(`storm`),this.calmT=5):d===`off`?l?(this.audio.playMusic(`machine`),this.calmT=3):f||this.antlion.near>=0||u.on&&u.ladies.active?(this.audio.playMusic(`danger`),this.calmT=5):(this.calmT-=e,this.calmT<=0&&this.audio.playMusic(p)):(this.audio.playMusic(`flight`),this.calmT=6),this.hud.quiet=l||f||d!==`off`||u.dance||c&&o<200,f&&!this.save.seen.includes(`rival`)&&this.seen(`rival`),this.raids&&f&&this.say(`raid`),this.hatch(e),this.hud.stats(Math.floor(this.daily?this.got:this.save.food),this.colony.workers,this.daily?0:this.cap,this.colony.soldiers,Math.max(0,n.hp))}get callable(){let e=this.player.b.c;return I(e.x,e.z)<50||this.colony.ants.some(t=>t.side===0&&t.st===`wander`&&t.b.c.distanceTo(e)<this.colony.call)}mark=null;markAt=K();teach(e,t,n,r,i){let a=this.player,o=this.coach,s=a.grip;if(this.mission?.id===`b6`){this.hud.flag(`mark`,`big`,!1),o.guide(e,t,r,i),this.hud.gesture(o.gest,0,0,o.auto),this.hud.glow(o.lit),this.hud.way(!1,0,0),this.hud.marker(t,50,F(`petal`)),this.camAt=null;return}a.carry&&this.pot.on&&(t=J,e=null),s&&(t===s.c||!t)&&(t=s.goal??J),e===`rally`&&(t&&this.boss.active&&this.boss.st!==`hide`||(t=J),this.callable||(t=J,e=null)),e===`bite`&&!s&&t&&!a.carry&&!this.boss.active&&I(t.x-a.b.c.x,t.z-a.b.c.z)>34&&(e=null),this.hud.flag(`mark`,`big`,i>1),o.guide(e,t,r,i),this.camAt=o.helping&&o.op===`look`||o.knows(`look`)&&(i||this.save.mission<2&&!this.daily)?t:o.behind,this.lead(t,n),this.mark=t,this.hintNow=o.op===`rally`||o.op===`phero`?o.op:e??``;let c=this.hud.entering&&t===J&&!a.carry&&!s&&o.op!==`rally`&&o.op!==`phero`;this.hud.gesture(c?``:o.gest,o.dx,o.dy,o.auto),this.hud.side=o.has?o.dx:0,this.hud.way(!c&&o.way&&![`stick`,`dodge`,`phero`].includes(o.gest),o.dx,o.dy),this.hud.glow(c?``:o.lit),this.hud.point(c?this.hud.b.enter:null)}roamSpider=e6();roamBeetle=t6();roamBridge=n6(`free`)[0];roam(e){let t=this.boss,n=this.pot,r=this.player.b.c;if(this.coach.rest=!1,t.active&&t.st!==`hide`&&t.c.distanceTo(r)<150){let e=t===this.beetle?this.roamBeetle:this.roamSpider;return{h:e.hint(this),a:e.at(this),show:F(t===this.beetle?`beetle`:`spider`)}}if(n.on&&n.ladies.active){let e=n.ladies.first();if(e)return{h:null,a:e.b.c,show:F(`lady`)}}if(U.id===`kitchen`&&!this.player.grip&&!this.player.carry&&!this.coach.passed(`bridge`)&&this.bridge.st===`none`&&(this.bridge.site()||this.food.items.some(e=>e.dry))){let e=this.roamBridge,t=e.at(this);return{h:e.hint(this),a:t,show:t===J?i.ant+i.to+i.bridge:i.bridge}}let a=this.coach.forage(),o=this.short(a,e);if(o)return{h:o.hint,a:o.at??a,show:o.show[0]};let s=this.food.atPoint(a);return{h:null,a,show:s?F(s.kind):a===J?i.nest:n.on?this.herd.carrying?i.leaf:F(`aphid`):``}}usable(){let e=this.player,t=this.pot,n=t.flight,r=this.boss;this.hud.dim(`bite`,!(e.held>0||e.carry||e.grip||(n.st===`off`?t.on&&(t.dance||this.herd.cur||this.herd.carrying||this.herd.ripe()||this.herd.move())||this.bridge.ready||r.active&&r.st!==`hide`&&r.c.distanceTo(e.b.c)<95||this.colony.foeNear(d8)||this.food.close(e,d8)||this.goalAt&&this.coach.knows(`stick`):n.busy||n.top)))}freePlay(e){let t=this.save,n=this.rank,r=ia[n+1],a=this.robot,o=this.player.b.c,s=a.on&&a.danger(o.x,o.z,6);if(s?this.hud.goal(F(`robot`)+i.to+i.wall,``,!0):r?this.hud.goal(i.nest,`${Math.floor(t.total)}／${r.at}`):this.hud.goal(``,``),s)this.teach(null,a.haven(o,this.refuge),i.wall,e,0);else{let t=this.roam(e);this.pot.on&&this.pot.ladies.active&&this.hud.goal(F(`lady`),`!`,!0),this.teach(t.h,t.a,t.show,e,this.nudge(t.a,e))}if(this.freeT-=e,this.freeT<0&&U.id!==`pot`){this.freeT=30;let e=this.food.items.filter(e=>e.tag===`free`),t=U.id===`yard`?b6:x6;if(e.length<3){let n=t.filter(t=>!e.some(e=>I(e.c.x-t.x,e.c.z-t.z)<60));n.length&&this.addFree(n[Math.floor(Math.random()*n.length)])}}this.spT-=e,this.spT<0&&!this.boss.active&&!this.spider.item&&!this.beetle.item&&(this.spT=260,U.id===`yard`?this.spider.spawn():U.id===`kitchen`&&this.beetle.spawn(_a.beetle.x,_a.beetle.z))}refuge=K();hatch(e){if(this.stash){if(this.mode!==`play`||this.colony.workers>=this.floor-(this.daily?.day.cond===`lean`?5:0))return;this.hatchT-=e,this.hatchT<0&&(this.hatchT=9,this.colony.emerge(this.colony.birth(!1)));return}let t=this.save,n=this.colony.workers<this.floor;if(!(t.mission===0&&!t.ch2&&!t.ch3&&t.delivered<2)&&(this.eggs<2&&this.colony.workers+this.eggs<this.cap&&(t.food>=2||n)&&(this.eggs++,n||(t.food-=1.5)),!(this.eggs<=0)&&(this.hatchT-=e*[1,1.8,2.1,2.4][Tr(t,`nursery`)]*(ln(t,`feed`)?1.5:1)*(n?2.4:1),this.hatchT<=0))){this.hatchT=13,this.eggs--;let e=this.colony.soldiers<this.soldierCap&&Math.random()<.3,t=this.colony.birth(e);this.mode===`play`&&this.colony.emerge(t),this.audio.play(`hatch`,.5),this.persist()}}world(e,t,n=!0){let r=this.engine;this.engine.storm=L(r.storm,this.stormTo,G(.35,e)),t||(this.pot.flight.busy||this.player.update(e),this.bridge.update(e)),this.food.update(e),this.trails.update(e),this.colony.update(e),this.pot.update(e,t),t||this.rhythm.update(e),this.antlion.update(e),(!t||this.spider.item)&&this.spider.update(e),(!t||this.beetle.item)&&this.beetle.update(e),t||this.robot.update(e),this.fx.update(e),this.audio.update(e),cm.uWet.value=L(cm.uWet.value,this.fx.raining>.3?.85:0,G(.12,e));let i=r.cam.position,a=r.cam.getWorldDirection(m8),o=this.ants,c=this.seenAnts,l=this.player.b.c.distanceTo(i),u=0,d=0;for(let e of this.colony.ants){if(e.st===`nest`)continue;d++;let t=e.far2=e.b.c.distanceTo(i);if(t<420&&(t<40||f8.copy(e.b.c).sub(i).dot(a)>-10)){let n=u++;for(;n>0&&c[n-1].far2>t;)c[n]=c[n-1],n--;c[n]=e}}o.begin(),o.push(this.player.b,+(r.q.name===`low`));let f=r.q.name===`high`,p=f?40:r.q.name===`mid`?26:15,m=d>30,h=r.q.name===`low`?1:f?m?2:4:2,g=f?m?5:10:7,_=f?75:55,v=0,y=0,b=f8;for(let t=0;t<u;t++){let n=c[t],r=n.far2,u=n.b,d=u.s,f=r<30?Math.min(b.copy(u.c).addScaledVector(u.f,3*d).distanceTo(i),b.copy(u.c).addScaledVector(u.f,-3.4*d).distanceTo(i)):99,m=n.dim<1?1.12:1,x=r<l*.74*m&&b.copy(u.c).sub(i).dot(a)>r*.6||f<10.5*m;n.dim=s(n.dim+(x?-e*6:e*3.5),0,1),n.dim<.02||(n.dim<.98?o.fade(u,n.dim):o.push(u,r<p&&v++<h?1:r<_&&y++<g?2:3))}o.end(),r.update(e,this.player.b.c),n&&r.render()}seenAnts=[];titleT=0;right=K();focusAt=K();titleCam(e){this.titleT+=e;let t=this.player.b,n=this.titleT*.045+.5;t.vel.multiplyScalar(.9),t.gait(e),t.basis();let r=this.engine.cam,i=t.f,a=this.right.crossVectors(t.n,i);r.up.set(0,1,0),r.position.copy(t.c).addScaledVector(i,6.8+Math.sin(n)*1.2).addScaledVector(a,5.6+Math.cos(n*1.3)*1.2).addScaledVector(t.n,1.1+.5*Math.sin(n*2)),r.lookAt(this.focusAt.copy(t.c).addScaledVector(a,-2.9).addScaledVector(i,.8).addScaledVector(t.n,.5)),r.fov!==44&&(r.fov=44,r.updateProjectionMatrix()),this.engine.post.focus=r.position.distanceTo(t.c)-.9,this.engine.post.aperture=1}lower(){return this.save.quality!==`auto`||this.engine.q.name===`low`?!1:(this.engine.setQuality(rf[this.engine.q.name===`high`?`mid`:`low`]),!0)}setEco(e){this.save.eco=_b.eco=e,u8(this.save,`eco`)}setQuality(e){this.save.quality=e,this.player&&this.engine.setQuality(this.quality()),u8(this.save,`quality`)}spots=lr;clamp=s},b8=[{img:`map_yard`,nest:[54,61],free:[40,50],at:[[60,48],[79.5,76.5],[19.5,74],[73,21]]},{img:`map_kitchen`,nest:[35.3,46],at:[[80,48.5],[42,82.5],[19,17]]},{img:`map_pot`,nest:[42.7,49.9],free:[41,25],at:[[54.7,54],[77,60],[33.4,63.7],[76,30],[14,40],[14,77]]}],x8={clear:i.sun,dusk:i.dusk,mist:i.mist,cloudy:i.cloud,rain:i.rain,windy:i.wind,moon:i.moon,kmorning:i.sun,knight:i.moon,kevening:i.lamp,bmorning:i.sun,brain:i.rain,bnoon:i.cloud,bsunset:i.dusk},S8=`<header><button class="bk" data-a="back" aria-label="返回">${i.back}</button></header>`,C8=(e,t=!1)=>`<i class="stars${t?` big`:``}">${[0,1,2].map(t=>`<u class="${t<e?`on`:``}">${i.star}</u>`).join(``)}</i>`,w8=class{g;root;p={};stack=[];day=cb();pick=0;sure=0;paused=!1;constructor(e,t){this.g=e,this.root=t;let n=(e,n=``)=>{let r=document.createElement(`div`);return r.className=`panel ${e} ${n}`,t.appendChild(r),r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`);t&&!t.classList.contains(`lock`)&&this.act(t.dataset.a,t)}),this.p[e]=r,r};n(`title`),n(`chap`,`sheet`),n(`daily`,`sheet`),n(`album`,`sheet`),n(`result`,`sheet`),n(`menu`),n(`trip`);let r=null,i=t=>{if(!r||t.pointerId!==r.id)return;let n=r.b;io(r.t),r=null,n.classList.remove(`holding`),n.classList.add(`short`),ro(()=>n.classList.remove(`short`),260),n.isConnected&&this.p.menu.classList.contains(`on`)&&(e.hud.point(n,`hold`),this.shown=to()+2600)};this.unhold=()=>r&&i({pointerId:r.id}),this.p.menu.addEventListener(`pointerdown`,t=>{let n=t.target.closest(`[data-h]`);n&&!r&&(n.classList.remove(`short`),n.classList.add(`holding`),e.audio.play(`ui`,.6),r={id:t.pointerId,b:n,t:ro(()=>{r=null,n.classList.remove(`holding`),e.buzz(25),this.act(n.dataset.h,n)},600)})}),addEventListener(`pointerup`,i),addEventListener(`pointercancel`,i),addEventListener(`blur`,()=>this.unhold()),addEventListener(`pointermove`,e=>{if(!r||e.pointerId!==r.id)return;let t=r.b.getBoundingClientRect();(e.clientX<t.left-14||e.clientX>t.right+14||e.clientY<t.top-14||e.clientY>t.bottom+14)&&i(e)});for(let t of[`pointerdown`,`keydown`])addEventListener(t,()=>{this.still=to(),this.shown&&(this.shown=0,e.hud.point(null))},!0);let a=()=>{this.nag(),ro(a,400)};ro(a,400),this.p.chap.addEventListener(`pointerdown`,()=>{this.from=this.p.chap.scrollLeft}),this.p.chap.addEventListener(`scroll`,()=>{Math.abs(this.p.chap.scrollLeft-this.from)>44&&this.p.chap.classList.contains(`on`)&&(this.still=to(),e.save.tips.includes(`u:swipe`)||e.save.tips.push(`u:swipe`))},{passive:!0}),this.p.chap.addEventListener(`wheel`,e=>{this.p.chap.scrollLeft+=e.deltaY},{passive:!0}),this.p.menu.addEventListener(`input`,t=>{let n=t.target,r=e.save;n.dataset.v&&(r[n.dataset.v]=+n.value,e.audio.volume(r.music,r.sfx,r.voice),u8(r,n.dataset.v))}),e.onPause=e=>{this.paused=e,e?(this.menu(),this.show(`menu`)):this.hide()},e.onResult=e=>this.result(e),e.onTitle=()=>this.home(),e.onOpen=e=>this.act(e,this.p.title),e.onLoad=(e,t,n)=>{e?(this.p.trip.innerHTML=`<div class="bg" style="background-image:url(pic/bl_${n}.webp)"></div>${F(t)}<i><u></u></i>`,this.show(`trip`)):this.hide()}}unhold=()=>{};shown=0;still=to();from=NaN;nag(){let e=this.g,t=to(),n=e=>this.p[e].classList.contains(`on`),r=t-this.still;if(this.shown){if(t>this.shown)this.shown=0,e.hud.point(null);else return}if(e.mode===`play`||e.mode===`nest`||e.mode===`load`||this.helpOff)return;let i=n(`title`)&&r>5e3&&!document.body.classList.contains(`queued`)?this.p.title.querySelector(`.go`):n(`result`)&&r>6e3?this.p.result.querySelector(`.foot .go`):n(`chap`)?e.save.tips.includes(`u:swipe`)?null:this.p.chap:this.paused&&n(`menu`)&&r>8e3?this.p.menu.querySelector(`[data-a=resume]`):null;if(i===this.p.chap){let t=i.scrollLeft,n=i.scrollWidth-i.clientWidth-t;e.hud.point(Math.max(t,n)>44?i:null,n>44?`swipe`:`swipeRight`)}else e.hud.point(i)}show(e){this.unhold(),this.still=to(),this.shown=0,this.g.hud.point(null);for(let[t,n]of Object.entries(this.p))n.classList.toggle(`on`,t===e);this.stack=e===`title`?[`title`]:[...this.stack.filter(t=>t!==e),e]}wait=null;ready(){document.body.classList.remove(`queued`);let e=this.wait;this.wait=null,e?.()}tap(e){let t=this.p.title.querySelector(`[data-a=${e}]`);t&&this.act(e,t)}hide(){this.helpOff?.(),this.unhold(),this.shown=0,this.g.hud.point(null);for(let e of Object.values(this.p))e.classList.remove(`on`);this.stack=[]}back(){let e=this.stack[this.stack.length-1];return!e||e===`title`||e===`trip`?!1:(this.helpOff?this.helpOff(!0):e===`menu`&&this.paused?this.g.resume():e===`result`?this.g.toTitle():(this.stack.pop(),this.stack.length?this.show(this.stack[this.stack.length-1]):this.g.mode===`nest`?this.hide():this.home()),!0)}same(e){let t=this.g.save.snap?.run;return!!t&&t.kind===e.kind&&(t.kind===`story`?e.kind===`story`&&t.ch===e.ch&&t.i===e.i:t.kind===`day`&&e.kind===`day`&&t.day.key===e.day.key&&t.team===e.team)}go(e){let t=this.same(e);this.g.mode===`nest`&&this.g.nest.leave(),this.hide(),this.full(),this.soon(()=>t?this.g.resumeRun():void this.g.start(e))}soon(e){requestAnimationFrame(()=>ro(e))}dateFor(e){let t=this.g.save,n=t.snap?.run;return n?.kind===`day`&&n.day.key===e?n.day:mb(e,t.days[e]?.old)}sail(e){let t=this.g;u8(t.save),this.go({kind:`day`,day:this.dateFor(e),team:t.save.team})}full(){window.top===window&&navigator.userActivation?.isActive!==!1&&matchMedia(`(pointer: coarse)`).matches&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation.lock?.(`landscape`)).catch(()=>{})}act(e,t){let n=this.g;if((e===`restart`||e===`title`)&&n.saving)n.saving.then(()=>ro(()=>{t.isConnected&&(n.mode===`pause`||n.mode===`result`)&&this.act(e,t)}));else if(e===`go`?(t.classList.add(`starting`),n.audio.sync()):n.audio.start().catch(()=>{}),n.audio.play(`ui`),!n.ready&&[`go`,`today`,`sail`,`play`,`nest`,`new`].includes(e))e!==`nest`&&e!==`new`&&this.full(),this.wait=()=>this.act(e,t),document.body.classList.add(`queued`);else if(e===`go`)this.full(),this.hide(),this.soon(()=>{n.audio.start().catch(()=>{}),n.save.snap?n.resumeRun():n.begin()});else if(e===`chap`){this.chap(),this.show(`chap`);let e=n.entry,t=e.kind===`story`?e.ch:n.save.chap;this.from=NaN,this.p.chap.scrollLeft=this.p.chap.querySelectorAll(`.land`)[t]?.offsetLeft??0}else if(e===`today`)this.sail(cb());else if(e===`daily`)this.day=cb(),this.daily(),this.show(`daily`);else if(e===`album`)this.album(),this.show(`album`);else if(e===`set`)this.paused=!1,this.menu(),this.show(`menu`);else if(e===`nest`)this.hide(),n.enterNest();else if(e===`back`)this.back();else if(e===`play`)this.go(t.dataset.m===`free`?{kind:`free`,map:_6[+t.dataset.c]}:{kind:`story`,ch:+t.dataset.c,i:+t.dataset.m});else if(e===`sail`)this.sail(this.day);else if(e===`team`)n.save.team=t.dataset.t,this.daily();else if(e===`pickday`)this.day=t.dataset.d,this.daily();else if(e===`spec`)this.pick=+t.dataset.i,this.album();else if(e===`next`)this.go(n.result.next);else if(e===`again`)this.go(n.result.run);else if(e===`more`)this.p.result.classList.toggle(`open`);else if(e===`title`)this.hide(),n.toTitle();else if(e===`resume`)n.resume();else if(e===`help`)this.help();else if(e===`restart`)this.hide(),n.restart();else if(e===`q`)n.setQuality(t.dataset.k),this.menu();else if(e===`eco`)n.setEco(!n.save.eco),this.menu();else if(e===`buzz`)n.save.buzz=!n.save.buzz,n.buzz(20),u8(n.save,`buzz`),this.menu();else if(e===`new`){let e=to()-this.sure;if(!t.classList.contains(`sure`)){this.sure=to(),t.classList.add(`sure`),t.innerHTML=`${i.trash}清除？`,ro(()=>{t.isConnected&&t.classList.contains(`sure`)&&(t.classList.remove(`sure`),t.innerHTML=i.trash)},3500);return}if(e<600)return;this.sure=0,n.mode===`nest`&&(n.nest.leave(),n.toTitle()),n.newGame(),this.home()}}rank(){let e=this.g.save,t=this.g.rank,n=ia[t+1];return`<div class="rank">${i.nest}<span><b>${ia[t].name}</b><i><u style="width:${n?Math.min(100,(e.total-ia[t].at)/(n.at-ia[t].at)*100):100}%"></u></i></span></div>`}look(e){return`${F(ab[e.goal].pic)}<span class="chips">${x8[e.sky]}${ob[e.cond].tag?`<em>${ob[e.cond].tag}</em>`:``}</span>`}scene(e,t){return`<span class="scene" style="background-image:url(pic/at_${e.sky}.webp)">${F(ab[e.goal].pic)}<i class="chk${t===void 0?``:` ok`}">${t===void 0?``:i.ok}</i>${t?C8(t):``}</span>`}home(){let e=this.g,t=e.save,n=t.mission>0||t.delivered>0||t.ch2>0||t.ch3>0,r=n&&!t.ch3&&(t.mission>1||t.ch2>0),a=t.snap,o=a?.run??e.next,s=o.kind===`story`?g6[o.ch][o.i].name:o.kind===`day`?ab[o.day.goal].name:`自由覓食`,c=a?(o.kind===`story`?g6[o.ch][o.i]:o.kind===`day`?gb(o.day):null)?.steps.length:0,l=this.dateFor(cb()),u=t.days[l.key];this.p.title.innerHTML=`<div class="topbar">${n?this.rank():``}</div><i class="ns" aria-label="進度存不進去">${i.nosave}</i><h1>螞蟻帝國</h1>
      <div class="row">${r&&!a?`<button class="scene lit" data-a="play" data-c="2" data-m="0" style="background-image:url(pic/at_bmorning.webp)" aria-label="新地方：陽台花盆">${F(`petal`)}</button>`:``}<button class="go" data-a="go" aria-label="${n||a?`繼續`:`開始`}">${i.play}<span>${s}${c?`<small>${a.step+1}／${c}</small>`:``}</span></button>${n||a?`<div class="card"><button data-a="today" aria-label="今天的每日遠征：${ab[l.goal].name}">${this.scene(l,u?.stars)}</button></div>`:``}</div>
      <div class="row dock"${n||a?``:` hidden`}><button data-a="chap"${r?` class="new"`:``} aria-label="選關卡">${i.map}</button><button data-a="nest"${e.canDig?` class="new"`:``} aria-label="蟻巢">${i.nest}</button></div>`,this.show(`title`)}chap(){let e=this.g,t=e.save,n=e.entry,r=e=>{let r=b8[e],a=t[v6[e]],o=n.kind===`story`&&n.ch===e?n.i:-1,s=[r.nest,...r.at],c=Math.min(a,r.at.length-1)+1,l=e=>e.map(([e,t])=>`${e},${t}`).join(` `),u=s.slice(0,c+1).map(([e,t],n)=>`radial-gradient(ellipse ${n?19:15}% ${n?31:25}% at ${e}% ${t}%,#000 38%,transparent)`).join();return`<section class="land"><div class="in" style="background-image:url(pic/${r.img}.webp)"><div class="lit" style="background-image:url(pic/${r.img}.webp);-webkit-mask-image:${u};mask-image:${u}"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline class="un" points="${l(s.slice(c))}"/><polyline points="${l(s.slice(0,c+1))}"/></svg>
        <button class="lv free" style="left:${(r.free??r.nest)[0]}%;top:${(r.free??r.nest)[1]}%" data-a="play" data-c="${e}" data-m="free" aria-label="自由覓食">${i.nest}</button>${g6[e].map((n,i)=>{let s=i<=a,[c,l]=r.at[i];return`<button class="lv${s?``:` lock`}${i===o?` now`:``}" style="left:${c}%;top:${l}%" data-a="play" data-c="${e}" data-m="${i}" ${i===o?`aria-current="step"`:``} aria-label="${s?n.name:`還沒開放`}">${F(n.pic)}${s?C8(t.stars[e*4+i]??0):``}</button>`}).join(``)}</div></section>`};this.p.chap.innerHTML=`${S8}${r(0)}${r(1)}${r(2)}`}daily(){let e=this.g.save,t=cb(),n=this.dateFor(this.day),r=gb(n),a=ab[n.goal],o=e.days[n.key],s=e.dbest[n.goal],c=mb(lb(t,1)),l=Array.from({length:7},(e,n)=>lb(t,n-6));this.p.daily.innerHTML=`${S8}<div class="body two"><section class="ticket">${this.scene(n,o?.stars)}${ob[n.cond].tag?`<span class="chips"><em>${ob[n.cond].tag}</em></span>`:``}<h2>${a.name}</h2><ol>${r.stars.map(([e],t)=>`<li class="${o&&(o.met?o.met[t]:t<o.stars)?`on`:``}">${i.star}${e}</li>`).join(``)}${s?`<li class="best">${i.crown}${a.lower?S3(s):Math.floor(s)}</li>`:``}</ol></section>
      <section><div class="teams">${sb.map(t=>`<button data-a="team" data-t="${t.id}" class="${e.team===t.id?`on`:``}" aria-label="${t.name}">${t.pic?F(t.pic):``}<em>${t.tag}</em></button>`).join(``)}</div>
        <button class="go wide" data-a="sail" aria-label="出發">${i.play}</button><div class="week">${l.map(t=>`<button data-a="pickday" data-d="${t}" class="${t===this.day?`on`:``}" aria-label="${t}"><small>${+t.slice(8)}</small>${C8(e.days[t]?.stars??0)}</button>`).join(``)}<div class="tmr"><small>${+c.key.slice(8)}</small>${F(ab[c.goal].pic)}</div></div></section></div>`}place(e){let t=this.g.save,[n,r]=e.at,i=typeof r==`number`?r:0;return{bg:`style="background-image:url(pic/pl_${g6[n][r===`day`?2:i].id}.webp)"`,open:typeof r!=`number`||r<=t[v6[n]],to:r===`day`?`data-a="daily"`:`data-a="play" data-c="${n}" data-m="${r}"`}}album(){let e=this.g.save,t=ma[this.pick],n=e.seen.includes(t.id),r=this.place(t);this.p.album.innerHTML=`${S8}<div class="body alb"><div class="grid">${ma.map((t,n)=>`<button data-a="spec" data-i="${n}" class="${e.seen.includes(t.id)?`has`:``}${n===this.pick?` on`:``}" ${e.seen.includes(t.id)?``:this.place(t).bg} aria-label="${e.seen.includes(t.id)?t.name:`還沒見過`}">${F(t.id)}</button>`).join(``)}</div><section class="fact${n?` has`:``}">${n?`${F(t.id)}<h2>${t.name}</h2><p>${t.fact}</p>`:`<button class="place${r.open?``:` lock`}" ${r.to} ${r.bg} aria-label="${r.open?`去找牠`:`還沒開放`}">${F(t.id)}<i>${r.open?i.play:i.lock}</i></button>`}</section></div>`}result(e){let t=this.g,n=e.run.kind===`day`?e.run.day:null,r=e.stars.filter(Boolean).length,a=!n||ab[n.goal].lower,o=e.next,s=o?o.kind===`story`?g6[o.ch][o.i].pic:`worker`:``;this.p.result.innerHTML=`<button class="rnd hm" data-a="title" aria-label="回開頭">${i.home}</button><button class="won" data-a="more" aria-label="這一局的紀錄">${C8(r,!0)}</button>
      <div class="more"><ol>${e.tags.map((t,n)=>`<li class="${e.stars[n]?`on`:``}">${i.star}${t}</li>`).join(``)}</ol><div class="nums"><span class="${e.record?`rec`:``}">${a?i.clock+S3(e.time):i.food+e.got}${e.record?i.crown:``}</span>${a&&e.got?`<span>${i.food}+${e.got}</span>`:``}${e.lost?`<span>${i.ant}−${e.lost}</span>`:``}</div>${this.rank()}<div class="row dock"><button data-a="again" aria-label="再玩一次">${i.again}</button><button data-a="nest" aria-label="蟻巢">${i.nest}</button></div></div>
      <div class="row foot">${o?`<button class="go" data-a="next" aria-label="${o.kind===`story`?g6[o.ch][o.i].name:`自由覓食`}">${i.play}${F(s)}</button>`:r?`<button class="go" data-a="nest" aria-label="回蟻巢">${i.nest}</button><div class="tmr">${i.day}${this.scene(mb(lb(cb(),1)))}</div>`:`<button class="go" data-a="again" aria-label="再玩一次">${i.again}${F(e.pic)}</button>`}</div>`,this.show(`result`),r&&t.audio.play(`star`),this.fly(e),n&&ro(()=>{t.mode===`result`&&t.say(`end`)},900)}fly(e){let t=this.g,n=e.gift.ants||e.gift.food/3,r=this.p.result,a=[...r.querySelectorAll(`.stars.big u`)];if(n)for(let o=0;o<n;o++)ro(()=>{let n=a[e.gift.from+o];if(t.result!==e||t.mode!==`result`||!n)return;let s=n.getBoundingClientRect(),c=t.egg(o),l=s.x+s.width/2,u=s.y+s.height/2,d=document.createElement(`i`),f=(e,t,n,r=1)=>({transform:`translate(${e}px,${t}px) translate(-50%,-50%) scale(${n})`,opacity:r});d.className=`fly`,d.innerHTML=i.star,r.appendChild(d),d.animate([{...f(l,u,1),easing:`cubic-bezier(.2,.7,.5,1)`},{...f(l+(c.x-l)*.42,Math.min(u,c.y)-innerHeight*.2,1.35),offset:.42,easing:`cubic-bezier(.5,0,.8,.4)`},f(c.x,c.y,.5)],{duration:820,fill:`forwards`}).onfinish=()=>{ro(()=>{d.classList.add(`hit`),ro(()=>d.remove(),500),t.result===e&&t.mode===`result`&&(t.born(o,e.gift.ants>0),t.audio.play(`hatch`,.8))})}},1e3+o*420)}help(){let e=this.g,t=e.hud,n=e.coach.list().flatMap(e=>e.op===`fly`||e.op===`milk`?[e,{...e,gest:`release`}]:[e]),r=-1,i=0,a=0,o=()=>{t.beatAt(1),a=ro(()=>{t.beatAt(0),a=ro(o,700)},240)},s=()=>{r=(r+1)%n.length;let e=n[r];t.demo(!0,e.card+ur(r+1,n.length),e.icon),t.gesture(e.gest,+(e.op===`turn`||e.gest===`look`),e.op===`turn`?0:-1),io(a),t.beatOn(e.gest===`beat`),e.gest===`beat`&&o(),t.glow(e.gest===`phero`||e.gest===`rally`||e.gest===`drop`?e.gest:[`stick`,`look`,`dodge`].includes(e.gest)?``:`bite`),i=ro(s,e.gest===`hold`||e.gest===`phero`?3900:2700)},c=e=>{e.preventDefault(),e.stopPropagation(),this.helpOff?.(!0)};for(let e of Object.values(this.p))e.classList.remove(`on`);s();let l=ro(()=>addEventListener(`pointerdown`,c,!0),250);this.helpOff=(n=!1)=>{this.helpOff=null,io(a),io(i),io(l),removeEventListener(`pointerdown`,c,!0),t.gesture(``),t.glow(``),t.demo(!1),t.beatOn(e.rhythm.on),n&&e.mode===`pause`&&(this.menu(),this.show(`menu`))}}helpOff=null;menu(){let e=this.g.save,t=this.paused,n=(e,t,n)=>`<button class="rnd" data-h="${e}" aria-label="按住：${n}">${t}<svg class="hr" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" pathLength="100"/></svg></button>`,r=(t,n,r)=>`<label class="opt">${n}<input type="range" min="0" max="1" step=".05" data-v="${t}" value="${e[t]}" aria-label="${r}"></label>`,a=r(`music`,i.note,`音樂`)+r(`sfx`,i.sound,`音效`)+(t_.size?r(`voice`,i.voice,`語音`):``);this.p.menu.classList.toggle(`paused`,t),t?this.p.menu.innerHTML=`<div class="holds">${n(`title`,i.home,`存檔，回到開頭`)}${n(`restart`,i.again,`重新開始這一局`)}<button class="rnd" data-a="help" aria-label="再看一次怎麼操作">${i.help}</button></div><div class="vols">${a}</div><button class="rnd big" data-a="resume" aria-label="繼續">${i.play}</button>`:this.p.menu.innerHTML=`<div class="row"><button class="rnd" data-a="back" aria-label="返回">${i.back}</button></div><div class="cols"><div><div class="opt">${i.eye}<div class="seg">${[[`auto`,`自動`],[`low`,`低`],[`mid`,`中`],[`high`,`高`]].map(([t,n])=>`<button data-a="q" data-k="${t}" class="${e.quality===t?`on`:``}">${n}</button>`).join(``)}</div></div><div class="opt">${i.buzz}<button class="sw${e.buzz?` on`:``}" data-a="buzz" aria-label="震動"><u></u></button></div><div class="opt">${i.batt}<button class="sw${e.eco?` on`:``}" data-a="eco" aria-label="省電：30 格、低解析度"><u></u></button></div></div><div>${a}</div></div><button class="lnk" data-a="new" aria-label="清除進度">${i.trash}</button>`}};Ef.open();var T8=window,E8=document.getElementById(`ui`),ex=document.getElementById(`cover`),tx=[[Math.round(performance.now()),`程式碼`]];_b.free=new URLSearchParams(location.search).get(`uncap`)===`1`,_b.free&&l8();var $=new y8(document.getElementById(`view`)),nx=new w8($,E8);nx.home(),T8.__tap&&nx.tap(`go`),T8.__tap=0,E8.insertAdjacentHTML(`beforeend`,`<div class="rot" aria-label="把手機橫過來">${i.phone}</div>`),E8.querySelector(`.enter`).addEventListener(`click`,()=>$.enterNest());var rx=new Set,ix=window.top!==window,ax=new Map,ox=!1,sx=[];function cx(e,t){if(t===rx.has(e))return;let n=rx.size>0;if(t?rx.add(e):rx.delete(e),n!==!!rx.size){if(function(e){if(e!==Ta){if(Ta=e,e){Ea=performance.now();for(let e of Ca.values())window.clearTimeout(e.handle)}else{eo+=performance.now()-Ea;for(let[e,t]of Ca)no(e,t)}}}(t),t){_b.suspend(),ax.clear(),nx.unhold(),$.cancelInput(),$.ready&&$.mode!==`title`&&$.mode!==`load`&&$.persist(),sx=document.getAnimations().filter(e=>e.playState===`running`);for(let e of sx)e.pause()}else{ox=!0,$.input.interrupt();for(let e of sx)e.playState===`paused`&&e.play();sx=[]}$.audio.away(t)}}for(let e of[`pointerdown`,`keydown`,`click`])addEventListener(e,e=>{rx.size&&!e.target?.closest?.(`.rot`)&&(e.preventDefault(),e.stopImmediatePropagation())},!0);document.addEventListener(`visibilitychange`,()=>{cx(`hidden`,document.hidden),$.ready&&$.mode===`play`&&!ix&&document.hidden&&$.pause()}),addEventListener(`message`,e=>{e.origin===location.origin&&e.source===parent&&ix&&e.data?.type===`portal-pause`&&typeof e.data.paused==`boolean`&&cx(`portal`,e.data.paused===!0)});var lx=document.createElement(`button`);lx.className=`conflict`,lx.textContent=`進度衝突・重讀`,lx.onclick=()=>{t8&&location.reload()},E8.appendChild(lx);{let e=matchMedia(`(orientation:portrait) and (max-width:700px)`),t=()=>cx(`tall`,e.matches);e.addEventListener(`change`,t),t(),E8.querySelector(`.rot`).addEventListener(`click`,()=>nx.full())}for(let e of[`pointerup`,`keydown`])addEventListener(e,()=>$.audio.sync(),!0);var ux=`button,[data-a],[data-s],[data-do]`,dx=0,fx=null;document.addEventListener(`pointerdown`,e=>{let t=e.pointerType===`touch`&&!e.isPrimary?e.target.closest?.(ux):null;t&&ax.set(e.pointerId,t)},!0),document.addEventListener(`pointerup`,e=>{let t=ax.get(e.pointerId);ax.delete(e.pointerId),t&&document.elementFromPoint(e.clientX,e.clientY)?.closest(ux)===t&&(dx=performance.now(),fx=t,t.click())},!0),document.addEventListener(`pointercancel`,e=>ax.delete(e.pointerId),!0),document.addEventListener(`click`,e=>{e.isTrusted&&fx&&performance.now()-dx<400&&e.target.closest?.(ux)===fx&&(fx=null,e.stopImmediatePropagation(),e.preventDefault())},!0),addEventListener(`resize`,()=>{$.ready&&$.engine.resize()}),addEventListener(`contextmenu`,e=>e.preventDefault());var px=()=>{if(!$.ready)return nx.back()||document.body.classList.contains(`queued`);if($.mode===`load`)return!0;if($.mode===`nest`)nx.back()||$.leaveNest();else if($.mode===`play`)$.pause();else if($.mode===`pause`)$.resume();else return nx.back();return!0};addEventListener(`keydown`,e=>{e.code===`Escape`&&!e.repeat&&$.mode!==`play`&&(e.stopImmediatePropagation(),px())},!0),Sa(async()=>{let{App:e}=await import(`./esm-KFAlHXFR.js`);return{App:e}},__vite__mapDeps([2,3,4]),import.meta.url).then(({App:e})=>(e.addListener(`pause`,()=>cx(`app`,!0)),e.addListener(`resume`,()=>cx(`app`,!1)),e.addListener(`backButton`,()=>{px()||e.exitApp()}))).catch(()=>{}),await new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0))),(async()=>{for(let e of[...ma.map(e=>e.id),`worker`,`soldier`]){let t=new Image;t.src=`pic/${e}.webp`,await t.decode().catch(()=>{})}})(),$.audio.start(!0).catch(()=>{}),$.hud.warm(!0),await $.init((e,t)=>{tx.push([Math.round(performance.now()),t])}).catch(e=>{document.body.classList.remove(`queued`);for(let e of E8.querySelectorAll(`.go`))e.innerHTML=i.again;throw E8.addEventListener(`click`,()=>location.reload(),!0),e});var mx=performance.now(),hx=!1,gx=0,_x=()=>$.lower();{let e=$.engine.r.domElement;e.addEventListener(`webglcontextlost`,()=>{cx(`lost`,!0),$.mode===`play`&&$.pause()}),e.addEventListener(`webglcontextrestored`,()=>void $.engine.revive().finally(()=>cx(`lost`,!1)))}var vx=e=>{if(requestAnimationFrame(vx),hx||rx.size||document.hidden){mx=e;return}if(ox){ox=!1,mx=e;return}if(!_b.due(e))return;let t=_b.smooth(e-mx),n=Math.min(.5,t/1e3),r=performance.now();mx=e,$.frame(Math.min(.05,n),n),ng.tick(),$.mode===`pause`||$.mode===`load`?_b.suspend():_b.note(t,performance.now()-r,_x),ex&&++gx===2&&(ex.classList.add(`off`),ro(()=>ex.remove(),700))};requestAnimationFrame(vx);{let e=0,t=()=>{rx.size?ao().then(t):++e<3?(e===2&&$.hud.warm(!1),requestAnimationFrame(t)):(nx.ready(),T8.__up=1,tx.push([Math.round(performance.now()),`可以玩`]),ng.hurry(!1))};requestAnimationFrame(t)}addEventListener(`pointerdown`,()=>{$.shot>.2&&($.shot=.2)}),Object.assign(window,{__game:{get g(){return l8(),$},marks:tx,stats:()=>({...$.engine.stats(),cap:_b.free?0:_b.cap,pace:[..._b.log],hz:Math.round(1e3/_b.period),later:ng.left,mission:$.save.mission,run:structuredClone($.run),step:$.step,mode:$.mode,food:$.save.food,eggs:$.eggs,workers:$.colony.workers,followers:$.colony.followers,ants:$.colony.ants.reduce((e,t)=>(e[t.st]=(e[t.st]??0)+1,e),{})}),get ui(){return l8(),nx},go:e=>{l8(),nx.hide(),$.mode===`nest`&&(nx.back()||$.leaveNest()),$.startMission(e)},day:(e,t=`worker`)=>(l8(),nx.hide(),$.start({kind:`day`,day:mb(e),team:t})),play:(e,t)=>(l8(),nx.hide(),$.start({kind:`story`,ch:e,i:t})),free:e=>(l8(),nx.hide(),$.start({kind:`free`,map:e})),makeDay:mb,migrate:Cb,tp:(e,t,n=0,r=1)=>{l8(),$.player.spawn(e,t,n,r)},manual:e=>{l8(),hx=e},run:(e,t=1/60)=>{l8();let n=$.engine.render;$.engine.render=()=>{};for(let n=0;n<e/t;n++)$.frame(t,.016);$.engine.render=n,$.frame(t,.016)}}});