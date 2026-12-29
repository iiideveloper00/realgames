import{$ as c,$n as f,$r as g,$t as _,A as i,Ar as a,At as o,B as s,Bn as e,Br as l,Bt as u,C as d,Cn as t,Cr as p,Ct as m,D as h,Dn as n,Dr as r,Dt as v,E as y,Er as b,Et as x,Fn as S,Fr as C,Ft as w,G as T,Gn as E,Gr as D,Gt as O,H as k,Hn as A,Hr as ee,Ht as j,I as te,Ir as ne,It as re,J as ie,Jn as ae,Jr as oe,Jt as se,K as ce,Kn as le,Kr as ue,Kt as de,L as fe,Ln as pe,Lr as me,Lt as he,M as ge,Mn as _e,Mr as ve,Mt as ye,N as be,Nn as xe,Nr as M,Nt as Se,O as Ce,Or as we,Ot as Te,P as Ee,Pn as et,Pr as tt,Pt as nt,Q as rt,Qn as it,Qr as at,Qt as ot,R as st,Rn as ct,Rr as lt,Rt as ut,S as dt,Sr as ft,T as N,Tr as pt,Tt as mt,U as ht,Ur as P,Ut as F,Vn as gt,Vr as _t,Vt as vt,W as yt,Wn as bt,Wr as xt,Wt as I,X as St,Xn as Ct,Xr as wt,Xt as Tt,Y as Et,Yn as en,Yr as tn,Yt as nn,Z as rn,Zn as an,Zr as on,Zt as sn,_ as cn,_r as ln,_t as un,an as dn,ar as fn,at as pn,b as mn,br as hn,bt as wi,c as _n,cn as vn,cr as yn,ct as bn,d as xn,dn as Sn,dr as Cn,dt as wn,ei as Tn,en as En,er,et as tr,f as nr,fn as rr,fr as ir,ft as ar,g as or,gn,gr,gt as ua,h as ur,hn as dr,hr,ht as pi,i as ti,in as fr,ir as cr,it as _r,jn as sa,jr as ga,jt as br,k as B,kr as pa,l as Sr,ln as Cr,lr,lt as Tr,m as Er,mn as ei,mr,mt as ni,n as ri,nn as ii,nr as ai,nt as oi,o as si,on as ci,or as li,ot as ui,p as di,pn as fi,pr,pt as mi,q,qn as hi,qr as gi,qt as _i,r as vi,rn as yi,rr as bi,rt as xi,s as Si,sn as Ci,sr,st as Ti,t as Ei,tn as ea,tr as ta,tt as na,u as ra,un as ia,ut as aa,v as oa,vr,vt as ca,w as la,wr,wt as da,x as fa,xr,xt as ma,y as ha,yr,yt as _a,z as va,zr as ya,zt as ba}from"./title-DoQxDa6E.js";import{_ as xa,a as Sa,b as Ca,d as wa,f as Ta,g as Ea,h as eo,i as to,l as no,m as ro,n as io,o as ao,p as oo,r as so,t as co,u as lo,w as uo}from"./body-Brbzbpt4.js";import{C as fo,D as po,E as z,I as mo,L,M as V,N as ho,O as H,P as go,T as _o,_ as vo,a as yo,b as bo,c as xo,d as So,f as Co,g as wo,h as To,i as Eo,j as es,k as ts,l as ns,m as rs,n as is,o as as,p as os,r as U,t as ss,u as cs,v as ls,w as us,x as ds,y as fs}from"./snowline-BIV_qn7E.js";function ps(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ms(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var W={alphahash_fragment:`#ifdef USE_ALPHAHASH
if(diffuseColor.a<getAlphaHashThreshold(vPosition))discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
const float ALPHA_HASH_SCALE=0.05;
float hash2D(vec2 value){
return fract(1.0e4*sin(17.0*value.x + 0.1*value.y)*(0.1 + abs(sin(13.0*value.y + value.x))));
}
float hash3D(vec3 value){
return hash2D(vec2(hash2D(value.xy),value.z));
}
float getAlphaHashThreshold(vec3 position){
float maxDeriv=max(
length(dFdx(position.xyz)),
length(dFdy(position.xyz))
);
float pixScale=1.0 /(ALPHA_HASH_SCALE*maxDeriv);
vec2 pixScales=vec2(
exp2(floor(log2(pixScale))),
exp2(ceil(log2(pixScale)))
);
vec2 alpha=vec2(
hash3D(floor(pixScales.x*position.xyz)),
hash3D(floor(pixScales.y*position.xyz))
);
float lerpFactor=fract(log2(pixScale));
float x=(1.0 - lerpFactor)*alpha.x + lerpFactor*alpha.y;
float a=min(lerpFactor,1.0 - lerpFactor);
vec3 cases=vec3(
x*x /(2.0*a*(1.0 - a)),
(x - 0.5*a)/(1.0 - a),
1.0 -((1.0 - x)*(1.0 - x)/(2.0*a*(1.0 - a)))
);
float threshold=(x<(1.0 - a))
?((x<a)?cases.x:cases.y)
:cases.z;
return clamp(threshold,1.0e-6,1.0);
}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
diffuseColor.a*=texture2D(alphaMap,vAlphaMapUv).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
#ifdef ALPHA_TO_COVERAGE
diffuseColor.a=smoothstep(alphaTest,alphaTest + fwidth(diffuseColor.a),diffuseColor.a);
if(diffuseColor.a==0.0)discard;
#else
if(diffuseColor.a<alphaTest)discard;
#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
float ambientOcclusion=(texture2D(aoMap,vAoMapUv).r - 1.0)*aoMapIntensity + 1.0;
#if defined( STANDARD )
reflectedLight.indirectDiffuse*=computeMultiBounceOcclusion(ambientOcclusion,material.diffuseContribution);
#else
reflectedLight.indirectDiffuse*=ambientOcclusion;
#endif
#if defined( USE_CLEARCOAT ) 
clearcoatSpecularIndirect*=computeSpecularOcclusion(saturate(dot(geometryClearcoatNormal,geometryViewDir)),ambientOcclusion,material.clearcoatRoughness);
#endif
#if defined( USE_SHEEN ) 
sheenSpecularIndirect*=ambientOcclusion;
#endif
#if defined( STANDARD )
float dotNV=saturate(dot(geometryNormal,geometryViewDir));
float specularOcclusion=computeSpecularOcclusion(dotNV,ambientOcclusion,material.roughness);
reflectedLight.indirectSpecular*=computeMultiBounceOcclusion(specularOcclusion,material.specularColorBlended);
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
mat4 getBatchingMatrix(const in float i){
int size=textureSize(batchingTexture,0).x;
int j=int(i)*4;
int x=j % size;
int y=j / size;
vec4 v1=texelFetch(batchingTexture,ivec2(x,y),0);
vec4 v2=texelFetch(batchingTexture,ivec2(x + 1,y),0);
vec4 v3=texelFetch(batchingTexture,ivec2(x + 2,y),0);
vec4 v4=texelFetch(batchingTexture,ivec2(x + 3,y),0);
return mat4(v1,v2,v3,v4);
}
float getIndirectIndex(const in int i){
int size=textureSize(batchingIdTexture,0).x;
int x=i % size;
int y=i / size;
return float(texelFetch(batchingIdTexture,ivec2(x,y),0).r);
}
#endif
#ifdef USE_BATCHING_COLOR
uniform sampler2D batchingColorTexture;
vec4 getBatchingColor(const in float i){
int size=textureSize(batchingColorTexture,0).x;
int j=int(i);
int x=j % size;
int y=j / size;
return texelFetch(batchingColorTexture,ivec2(x,y),0);
}
#endif`,batching_vertex:`#ifdef USE_BATCHING
mat4 batchingMatrix=getBatchingMatrix(getIndirectIndex(gl_DrawID));
#endif`,begin_vertex:`vec3 transformed=vec3(position);
#ifdef USE_ALPHAHASH
vPosition=vec3(position);
#endif`,beginnormal_vertex:`vec3 objectNormal=vec3(normal);
#ifdef USE_TANGENT
vec3 objectTangent=vec3(tangent.xyz);
#endif`,bsdfs:`float G_BlinnPhong_Implicit(){
return 0.25;
}
float D_BlinnPhong(const in float shininess,const in float dotNH){
return RECIPROCAL_PI*(shininess*0.5 + 1.0)*pow(dotNH,shininess);
}
vec3 BRDF_BlinnPhong(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in vec3 specularColor,const in float shininess){
vec3 halfDir=normalize(lightDir + viewDir);
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(specularColor,1.0,dotVH);
float G=G_BlinnPhong_Implicit();
float D=D_BlinnPhong(shininess,dotNH);
return F*(G*D);
}// validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
const mat3 XYZ_TO_REC709=mat3(
3.2404542,-0.9692660,0.0556434,
-1.5371385,1.8760108,-0.2040259,
-0.4985314,0.0415560,1.0572252
);
vec3 Fresnel0ToIor(vec3 fresnel0){
vec3 sqrtF0=sqrt(fresnel0);
return(vec3(1.0)+ sqrtF0)/(vec3(1.0)- sqrtF0);
}
vec3 IorToFresnel0(vec3 transmittedIor,float incidentIor){
return pow2((transmittedIor - vec3(incidentIor))/(transmittedIor + vec3(incidentIor)));
}
float IorToFresnel0(float transmittedIor,float incidentIor){
return pow2((transmittedIor - incidentIor)/(transmittedIor + incidentIor));
}
vec3 evalSensitivity(float OPD,vec3 shift){
float phase=2.0*PI*OPD*1.0e-9;
vec3 val=vec3(5.4856e-13,4.4201e-13,5.2481e-13);
vec3 pos=vec3(1.6810e+06,1.7953e+06,2.2084e+06);
vec3 var=vec3(4.3278e+09,9.3046e+09,6.6121e+09);
vec3 xyz=val*sqrt(2.0*PI*var)*cos(pos*phase + shift)*exp(- pow2(phase)*var);
xyz.x +=9.7470e-14*sqrt(2.0*PI*4.5282e+09)*cos(2.2399e+06*phase + shift[0])*exp(- 4.5282e+09*pow2(phase));
xyz /=1.0685e-7;
vec3 rgb=XYZ_TO_REC709*xyz;
return rgb;
}
vec3 evalIridescence(float outsideIOR,float eta2,float cosTheta1,float thinFilmThickness,vec3 baseF0){
vec3 I;
float iridescenceIOR=mix(outsideIOR,eta2,smoothstep(0.0,0.03,thinFilmThickness));
float sinTheta2Sq=pow2(outsideIOR / iridescenceIOR)*(1.0 - pow2(cosTheta1));
float cosTheta2Sq=1.0 - sinTheta2Sq;
if(cosTheta2Sq<0.0){
return vec3(1.0);
}
float cosTheta2=sqrt(cosTheta2Sq);
float R0=IorToFresnel0(iridescenceIOR,outsideIOR);
float R12=F_Schlick(R0,1.0,cosTheta1);
float T121=1.0 - R12;
float phi12=0.0;
if(iridescenceIOR<outsideIOR)phi12=PI;
float phi21=PI - phi12;
vec3 baseIOR=Fresnel0ToIor(clamp(baseF0,0.0,0.9999));		vec3 R1=IorToFresnel0(baseIOR,iridescenceIOR);
vec3 R23=F_Schlick(R1,1.0,cosTheta2);
vec3 phi23=vec3(0.0);
if(baseIOR[0]<iridescenceIOR)phi23[0]=PI;
if(baseIOR[1]<iridescenceIOR)phi23[1]=PI;
if(baseIOR[2]<iridescenceIOR)phi23[2]=PI;
float OPD=2.0*iridescenceIOR*thinFilmThickness*cosTheta2;
vec3 phi=vec3(phi21)+ phi23;
vec3 R123=clamp(R12*R23,1e-5,0.9999);
vec3 r123=sqrt(R123);
vec3 Rs=pow2(T121)*R23 /(vec3(1.0)- R123);
vec3 C0=R12 + Rs;
I=C0;
vec3 Cm=Rs - T121;
for(int m=1;m<=2;++ m){
Cm*=r123;
vec3 Sm=2.0*evalSensitivity(float(m)*OPD,float(m)*phi);
I +=Cm*Sm;
}
return max(I,vec3(0.0));
}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
uniform sampler2D bumpMap;
uniform float bumpScale;
vec2 dHdxy_fwd(){
vec2 dSTdx=dFdx(vBumpMapUv);
vec2 dSTdy=dFdy(vBumpMapUv);
float Hll=bumpScale*texture2D(bumpMap,vBumpMapUv).x;
float dBx=bumpScale*texture2D(bumpMap,vBumpMapUv + dSTdx).x - Hll;
float dBy=bumpScale*texture2D(bumpMap,vBumpMapUv + dSTdy).x - Hll;
return vec2(dBx,dBy);
}
vec3 perturbNormalArb(vec3 surf_pos,vec3 surf_norm,vec2 dHdxy,float faceDirection){
vec3 vSigmaX=normalize(dFdx(surf_pos.xyz));
vec3 vSigmaY=normalize(dFdy(surf_pos.xyz));
vec3 vN=surf_norm;
vec3 R1=cross(vSigmaY,vN);
vec3 R2=cross(vN,vSigmaX);
float fDet=dot(vSigmaX,R1)*faceDirection;
vec3 vGrad=sign(fDet)*(dHdxy.x*R1 + dHdxy.y*R2);
return normalize(abs(fDet)*surf_norm - vGrad);
}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
vec4 plane;
#ifdef ALPHA_TO_COVERAGE
float distanceToPlane,distanceGradient;
float clipOpacity=1.0;
#pragma unroll_loop_start
for(int i=0;i<UNION_CLIPPING_PLANES;i ++){
plane=clippingPlanes[i];
distanceToPlane=- dot(vClipPosition,plane.xyz)+ plane.w;
distanceGradient=fwidth(distanceToPlane)/ 2.0;
clipOpacity*=smoothstep(- distanceGradient,distanceGradient,distanceToPlane);
if(clipOpacity==0.0)discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
float unionClipOpacity=1.0;
#pragma unroll_loop_start
for(int i=UNION_CLIPPING_PLANES;i<NUM_CLIPPING_PLANES;i ++){
plane=clippingPlanes[i];
distanceToPlane=- dot(vClipPosition,plane.xyz)+ plane.w;
distanceGradient=fwidth(distanceToPlane)/ 2.0;
unionClipOpacity*=1.0 - smoothstep(- distanceGradient,distanceGradient,distanceToPlane);
}
#pragma unroll_loop_end
clipOpacity*=1.0 - unionClipOpacity;
#endif
diffuseColor.a*=clipOpacity;
if(diffuseColor.a==0.0)discard;
#else
#pragma unroll_loop_start
for(int i=0;i<UNION_CLIPPING_PLANES;i ++){
plane=clippingPlanes[i];
if(dot(vClipPosition,plane.xyz)>plane.w)discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
bool clipped=true;
#pragma unroll_loop_start
for(int i=UNION_CLIPPING_PLANES;i<NUM_CLIPPING_PLANES;i ++){
plane=clippingPlanes[i];
clipped=(dot(vClipPosition,plane.xyz)>plane.w)&& clipped;
}
#pragma unroll_loop_end
if(clipped)discard;
#endif
#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
uniform vec4 clippingPlanes[NUM_CLIPPING_PLANES];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
vClipPosition=- mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
diffuseColor*=vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
vColor=vec4(1.0);
#endif
#ifdef USE_COLOR_ALPHA
vColor*=color;
#elif defined( USE_COLOR )
vColor.rgb*=color;
#endif
#ifdef USE_INSTANCING_COLOR
vColor.rgb*=instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
vColor*=getBatchingColor(getIndirectIndex(gl_DrawID));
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
float pow2(const in float x){return x*x;}
vec3 pow2(const in vec3 x){return x*x;}
float pow3(const in float x){return x*x*x;}
float pow4(const in float x){float x2=x*x;return x2*x2;}
float max3(const in vec3 v){return max(max(v.x,v.y),v.z);}
float average(const in vec3 v){return dot(v,vec3(0.3333333));}
highp float rand(const in vec2 uv){
const highp float a=12.9898,b=78.233,c=43758.5453;
highp float dt=dot(uv.xy,vec2(a,b)),sn=mod(dt,PI);
return fract(sin(sn)*c);
}
#ifdef HIGH_PRECISION
float precisionSafeLength(vec3 v){return length(v);}
#else
float precisionSafeLength(vec3 v){
float maxComponent=max3(abs(v));
return length(v / maxComponent)*maxComponent;
}
#endif
struct IncidentLight{
vec3 color;
vec3 direction;
bool visible;
};
struct ReflectedLight{
vec3 directDiffuse;
vec3 directSpecular;
vec3 indirectDiffuse;
vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
varying vec3 vPosition;
#endif
vec3 transformDirection(in vec3 dir,in mat4 matrix){
return normalize((matrix*vec4(dir,0.0)).xyz);
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix(in vec3 normal,in mat4 viewMatrix){
return normalize((vec4(normal,0.0)*viewMatrix).xyz);
}
vec3 transformDirectionByInverseViewMatrix(in vec3 dir,in mat4 viewMatrix){
return normalize((vec4(dir,0.0)*viewMatrix).xyz);
}
bool isPerspectiveMatrix(mat4 m){
return m[2][3]==- 1.0;
}
vec2 equirectUv(in vec3 dir){
float u=atan(dir.z,dir.x)*RECIPROCAL_PI2 + 0.5;
float v=asin(clamp(dir.y,- 1.0,1.0))*RECIPROCAL_PI + 0.5;
return vec2(u,v);
}
vec3 BRDF_Lambert(const in vec3 diffuseColor){
return RECIPROCAL_PI*diffuseColor;
}
vec3 F_Schlick(const in vec3 f0,const in float f90,const in float dotVH){
float fresnel=exp2((- 5.55473*dotVH - 6.98316)*dotVH);
return f0*(1.0 - fresnel)+(f90*fresnel);
}
float F_Schlick(const in float f0,const in float f90,const in float dotVH){
float fresnel=exp2((- 5.55473*dotVH - 6.98316)*dotVH);
return f0*(1.0 - fresnel)+(f90*fresnel);
}// validated`,defaultnormal_vertex:`vec3 transformedNormal=objectNormal;
#ifdef USE_TANGENT
vec3 transformedTangent=objectTangent;
#endif
#ifdef USE_BATCHING
mat3 bm=mat3(batchingMatrix);
transformedNormal /=vec3(dot(bm[0],bm[0]),dot(bm[1],bm[1]),dot(bm[2],bm[2]));
transformedNormal=bm*transformedNormal;
#ifdef USE_TANGENT
transformedTangent=bm*transformedTangent;
#endif
#endif
#ifdef USE_INSTANCING
mat3 im=mat3(instanceMatrix);
transformedNormal /=vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2]));
transformedNormal=im*transformedNormal;
#ifdef USE_TANGENT
transformedTangent=im*transformedTangent;
#endif
#endif
transformedNormal=normalMatrix*transformedNormal;
#ifdef FLIP_SIDED
transformedNormal=- transformedNormal;
#endif
#ifdef USE_TANGENT
transformedTangent=(modelViewMatrix*vec4(transformedTangent,0.0)).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
uniform sampler2D displacementMap;
uniform float displacementScale;
uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
transformed +=normalize(objectNormal)*(texture2D(displacementMap,vDisplacementMapUv).x*displacementScale + displacementBias);
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
vec4 emissiveColor=texture2D(emissiveMap,vEmissiveMapUv);
#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
emissiveColor=sRGBTransferEOTF(emissiveColor);
#endif
totalEmissiveRadiance*=emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF(in vec4 value){
return value;
}
vec4 sRGBTransferEOTF(in vec4 value){
return vec4(mix(pow(value.rgb*0.9478672986 + vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);
}
vec4 sRGBTransferOETF(in vec4 value){
return vec4(mix(pow(value.rgb,vec3(0.41666))*1.055 - vec3(0.055),value.rgb*12.92,vec3(lessThanEqual(value.rgb,vec3(0.0031308)))),value.a);
}`,envmap_fragment:`#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vec3 cameraToFrag;
if(isOrthographic){
cameraToFrag=normalize(vec3(- viewMatrix[0][2],- viewMatrix[1][2],- viewMatrix[2][2]));
}else{
cameraToFrag=normalize(vWorldPosition - cameraPosition);
}
vec3 worldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
#ifdef ENVMAP_MODE_REFLECTION
vec3 reflectVec=reflect(cameraToFrag,worldNormal);
#else
vec3 reflectVec=refract(cameraToFrag,worldNormal,refractionRatio);
#endif
#else
vec3 reflectVec=vReflect;
#endif
#ifdef ENVMAP_TYPE_CUBE
vec4 envColor=textureCube(envMap,envMapRotation*reflectVec);
#ifdef ENVMAP_BLENDING_MULTIPLY
outgoingLight=mix(outgoingLight,outgoingLight*envColor.xyz,specularStrength*reflectivity);
#elif defined( ENVMAP_BLENDING_MIX )
outgoingLight=mix(outgoingLight,envColor.xyz,specularStrength*reflectivity);
#elif defined( ENVMAP_BLENDING_ADD )
outgoingLight +=envColor.xyz*specularStrength*reflectivity;
#endif
#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
uniform float envMapIntensity;
uniform mat3 envMapRotation;
uniform samplerCube envMap;
#ifdef ENVMAP_TYPE_PMREM
float roughnessToMip(const in float roughness){
float r=clamp(roughness,0.0,1.0);
return ENVMAP_MAX_LOD*r*(2.0 - r);
}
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
vec3 getAnisotropyBentNormal(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
vec3 bentNormal=cross(bitangent,viewDir);
bentNormal=normalize(cross(bentNormal,bitangent));
return normalize(mix(bentNormal,normal,pow2(pow2(1.0 - anisotropy*(1.0 - roughness)))));
}
#endif
#ifdef USE_ENVMAP
vec3 getIBLIrradiance(const in vec3 normal){
#ifdef ENVMAP_TYPE_PMREM
vec3 worldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
vec4 envMapColor=textureLod(envMap,envMapRotation*worldNormal,ENVMAP_MAX_LOD);
return PI*envMapColor.rgb*envMapIntensity;
#else
return vec3(0.0);
#endif
}
vec3 getIBLRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
#ifdef ENVMAP_TYPE_PMREM
vec3 reflectVec=reflect(- viewDir,normal);
reflectVec=normalize(mix(reflectVec,normal,pow4(roughness)));
reflectVec=transformDirectionByInverseViewMatrix(reflectVec,viewMatrix);
vec4 envMapColor=textureLod(envMap,envMapRotation*reflectVec,roughnessToMip(roughness));
return envMapColor.rgb*envMapIntensity;
#else
return vec3(0.0);
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLRetroRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
#ifdef ENVMAP_TYPE_PMREM
vec3 retroVec=normalize(mix(viewDir,normal,pow4(roughness)));
retroVec=transformDirectionByInverseViewMatrix(retroVec,viewMatrix);
vec4 envMapColor=textureLod(envMap,envMapRotation*retroVec,roughnessToMip(roughness));
return envMapColor.rgb*envMapIntensity;
#else
return vec3(0.0);
#endif
}
#endif
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
#ifdef ENVMAP_TYPE_PMREM
return getIBLRadiance(viewDir,getAnisotropyBentNormal(viewDir,normal,roughness,bitangent,anisotropy),roughness);
#else
return vec3(0.0);
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLAnisotropyRetroRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
#ifdef ENVMAP_TYPE_PMREM
return getIBLRetroRadiance(viewDir,getAnisotropyBentNormal(viewDir,normal,roughness,bitangent,anisotropy),roughness);
#else
return vec3(0.0);
#endif
}
#endif
#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vWorldPosition=worldPosition.xyz;
#else
vec3 cameraToVertex;
if(isOrthographic){
cameraToVertex=normalize(vec3(- viewMatrix[0][2],- viewMatrix[1][2],- viewMatrix[2][2]));
}else{
cameraToVertex=normalize(worldPosition.xyz - cameraPosition);
}
vec3 worldNormal=transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
#ifdef ENVMAP_MODE_REFLECTION
vReflect=reflect(cameraToVertex,worldNormal);
#else
vReflect=refract(cameraToVertex,worldNormal,refractionRatio);
#endif
#endif
#endif`,fog_vertex:`#ifdef USE_FOG
vFogDepth=- mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor=1.0 - exp(- fogDensity*fogDensity*vFogDepth*vFogDepth);
#else
float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);
#endif
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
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
vec3 getGradientIrradiance(vec3 normal,vec3 lightDirection){
float dotNL=dot(normal,lightDirection);
vec2 coord=vec2(dotNL*0.5 + 0.5,0.0);
#ifdef USE_GRADIENTMAP
return vec3(textureLod(gradientMap,coord,0.0).r);
#else
vec2 fw=fwidth(coord)*0.5;
return mix(vec3(0.7),vec3(1.0),smoothstep(0.7 - fw.x,0.7 + fw.x,coord.x));
#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
uniform sampler2D lightMap;
uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial{
vec3 diffuseColor;
float specularStrength;
};
void RE_Direct_Lambert(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in LambertMaterial material,inout ReflectedLight reflectedLight){
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL*directLight.color;
reflectedLight.directDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
void RE_IndirectDiffuse_Lambert(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in LambertMaterial material,inout ReflectedLight reflectedLight){
reflectedLight.indirectDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance(const in vec3 ambientLightColor){
vec3 irradiance=ambientLightColor;
return irradiance;
}
float getDistanceAttenuation(const in float lightDistance,const in float cutoffDistance,const in float decayExponent){
float distanceFalloff=1.0 / max(pow(lightDistance,decayExponent),0.01);
if(cutoffDistance>0.0){
distanceFalloff*=pow2(saturate(1.0 - pow4(lightDistance / cutoffDistance)));
}
return distanceFalloff;
}
float getSpotAttenuation(const in float coneCosine,const in float penumbraCosine,const in float angleCosine){
return smoothstep(coneCosine,penumbraCosine,angleCosine);
}
#if NUM_SUN_LIGHTS > 0
struct SunLight{
vec3 direction;
vec3 color;
};
uniform SunLight sunLights[NUM_SUN_LIGHTS];
void getSunLightInfo(const in SunLight sunLight,out IncidentLight light){
light.color=sunLight.color;
light.direction=sunLight.direction;
light.visible=true;
}
#endif
#if NUM_DIR_LIGHTS > 0
struct DirectionalLight{
vec3 direction;
vec3 color;
};
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
void getDirectionalLightInfo(const in DirectionalLight directionalLight,out IncidentLight light){
light.color=directionalLight.color;
light.direction=directionalLight.direction;
light.visible=true;
}
#endif
#if NUM_POINT_LIGHTS > 0
struct PointLight{
vec3 position;
vec3 color;
float distance;
float decay;
};
uniform PointLight pointLights[NUM_POINT_LIGHTS];
void getPointLightInfo(const in PointLight pointLight,const in vec3 geometryPosition,out IncidentLight light){
vec3 lVector=pointLight.position - geometryPosition;
light.direction=normalize(lVector);
float lightDistance=length(lVector);
light.color=pointLight.color;
light.color*=getDistanceAttenuation(lightDistance,pointLight.distance,pointLight.decay);
light.visible=(light.color !=vec3(0.0));
}
#endif
#if NUM_SPOT_LIGHTS > 0
struct SpotLight{
vec3 position;
vec3 direction;
vec3 color;
float distance;
float decay;
float coneCos;
float penumbraCos;
};
uniform SpotLight spotLights[NUM_SPOT_LIGHTS];
void getSpotLightInfo(const in SpotLight spotLight,const in vec3 geometryPosition,out IncidentLight light){
vec3 lVector=spotLight.position - geometryPosition;
light.direction=normalize(lVector);
float angleCos=dot(light.direction,spotLight.direction);
float spotAttenuation=getSpotAttenuation(spotLight.coneCos,spotLight.penumbraCos,angleCos);
if(spotAttenuation>0.0){
float lightDistance=length(lVector);
light.color=spotLight.color*spotAttenuation;
light.color*=getDistanceAttenuation(lightDistance,spotLight.distance,spotLight.decay);
light.visible=(light.color !=vec3(0.0));
}else{
light.color=vec3(0.0);
light.visible=false;
}
}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
struct RectAreaLight{
vec3 color;
vec3 position;
vec3 halfWidth;
vec3 halfHeight;
};
uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
uniform RectAreaLight rectAreaLights[NUM_RECT_AREA_LIGHTS];
#endif
#if NUM_HEMI_LIGHTS > 0
struct HemisphereLight{
vec3 direction;
vec3 skyColor;
vec3 groundColor;
};
uniform HemisphereLight hemisphereLights[NUM_HEMI_LIGHTS];
vec3 getHemisphereLightIrradiance(const in HemisphereLight hemiLight,const in vec3 normal){
float dotNL=dot(normal,hemiLight.direction);
float hemiDiffuseWeight=0.5*dotNL + 0.5;
vec3 irradiance=mix(hemiLight.groundColor,hemiLight.skyColor,hemiDiffuseWeight);
return irradiance;
}
vec3 getHemisphereLightRadiance(const in HemisphereLight hemiLight,const in vec3 radianceVec,const in float roughness){
float alpha=pow2(roughness);
float t=2.0*alpha /(1.0 + alpha);
float dotRL=dot(radianceVec,hemiLight.direction);
float pixelHalfWidth=0.5*length(vec2(dFdx(dotRL),dFdy(dotRL)));
float lobeWidth2=pow2(t)*(1.0 - pow2(dotRL));
float upper=sqrt(pow2(dotRL + pixelHalfWidth)+ lobeWidth2);
float lower=sqrt(pow2(dotRL - pixelHalfWidth)+ lobeWidth2);
float hemiSpecularWeight=saturate(dotRL / max(upper + lower,2e-4)+ 0.5);
return mix(hemiLight.groundColor,hemiLight.skyColor,hemiSpecularWeight)*RECIPROCAL_PI;
}
#endif
vec3 getIndirectLightRadiance(const in vec3 lookupVec,const in vec3 lookupNormal,const in float roughness){
vec3 radiance=getAmbientLightIrradiance(ambientLightColor)*RECIPROCAL_PI;
#if ( NUM_HEMI_LIGHTS > 0 )
vec3 radianceVec=normalize(mix(lookupVec,lookupNormal,pow4(roughness)));
#pragma unroll_loop_start
for(int i=0;i<NUM_HEMI_LIGHTS;i ++){
radiance +=getHemisphereLightRadiance(hemisphereLights[i],radianceVec,roughness);
}
#pragma unroll_loop_end
#endif
return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial{
vec3 diffuseColor;
};
void RE_Direct_Toon(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in ToonMaterial material,inout ReflectedLight reflectedLight){
vec3 irradiance=getGradientIrradiance(geometryNormal,directLight.direction)*directLight.color;
reflectedLight.directDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
void RE_IndirectDiffuse_Toon(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in ToonMaterial material,inout ReflectedLight reflectedLight){
reflectedLight.indirectDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial{
vec3 diffuseColor;
vec3 specularColor;
float specularShininess;
float specularStrength;
};
void RE_Direct_BlinnPhong(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in BlinnPhongMaterial material,inout ReflectedLight reflectedLight){
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL*directLight.color;
reflectedLight.directDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
reflectedLight.directSpecular +=irradiance*BRDF_BlinnPhong(directLight.direction,geometryViewDir,geometryNormal,material.specularColor,material.specularShininess)*material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in BlinnPhongMaterial material,inout ReflectedLight reflectedLight){
reflectedLight.indirectDiffuse +=irradiance*BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor=diffuseColor.rgb;
material.diffuseContribution=diffuseColor.rgb*(1.0 - metalnessFactor);
material.metalness=metalnessFactor;
vec3 dxy=max(abs(dFdx(nonPerturbedNormal)),abs(dFdy(nonPerturbedNormal)));
float geometryRoughness=max(max(dxy.x,dxy.y),dxy.z);
material.roughness=max(roughnessFactor,0.045);
material.roughness +=geometryRoughness;
material.roughness=min(material.roughness,1.0);
#ifdef USE_DIFFUSE_ROUGHNESS
float diffuseRoughnessFactor=diffuseRoughness;
#ifdef USE_DIFFUSE_ROUGHNESSMAP
diffuseRoughnessFactor*=texture2D(diffuseRoughnessMap,vDiffuseRoughnessMapUv).r;
#endif
material.diffuseRoughness=saturate(diffuseRoughnessFactor);
#endif
#ifdef IOR
material.ior=ior;
#ifdef USE_SPECULAR
float specularIntensityFactor=specularIntensity;
vec3 specularColorFactor=specularColor;
#ifdef USE_SPECULAR_COLORMAP
specularColorFactor*=texture2D(specularColorMap,vSpecularColorMapUv).rgb;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
specularIntensityFactor*=texture2D(specularIntensityMap,vSpecularIntensityMapUv).a;
#endif
material.specularF90=mix(specularIntensityFactor,1.0,metalnessFactor);
#else
float specularIntensityFactor=1.0;
vec3 specularColorFactor=vec3(1.0);
material.specularF90=1.0;
#endif
material.specularColor=min(pow2((material.ior - 1.0)/(material.ior + 1.0))*specularColorFactor,vec3(1.0))*specularIntensityFactor;
material.specularColorBlended=mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
#else
material.specularColor=vec3(0.04);
material.specularColorBlended=mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
material.specularF90=1.0;
#endif
#ifdef USE_CLEARCOAT
material.clearcoat=clearcoat;
material.clearcoatRoughness=clearcoatRoughness;
material.clearcoatF0=vec3(0.04);
material.clearcoatF90=1.0;
#ifdef USE_CLEARCOATMAP
material.clearcoat*=texture2D(clearcoatMap,vClearcoatMapUv).x;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
material.clearcoatRoughness*=texture2D(clearcoatRoughnessMap,vClearcoatRoughnessMapUv).y;
#endif
material.clearcoat=saturate(material.clearcoat);	material.clearcoatRoughness=max(material.clearcoatRoughness,0.045);
material.clearcoatRoughness +=geometryRoughness;
material.clearcoatRoughness=min(material.clearcoatRoughness,1.0);
#endif
#ifdef USE_DISPERSION
material.dispersion=dispersion;
#endif
#ifdef USE_RETROREFLECTION
material.retroreflectivity=retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
material.iridescence=iridescence;
material.iridescenceIOR=iridescenceIOR;
#ifdef USE_IRIDESCENCEMAP
material.iridescence*=texture2D(iridescenceMap,vIridescenceMapUv).r;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
material.iridescenceThickness=(iridescenceThicknessMaximum - iridescenceThicknessMinimum)*texture2D(iridescenceThicknessMap,vIridescenceThicknessMapUv).g + iridescenceThicknessMinimum;
#else
material.iridescenceThickness=iridescenceThicknessMaximum;
#endif
#endif
#ifdef USE_SHEEN
material.sheenColor=sheenColor;
#ifdef USE_SHEEN_COLORMAP
material.sheenColor*=texture2D(sheenColorMap,vSheenColorMapUv).rgb;
#endif
material.sheenRoughness=clamp(sheenRoughness,0.0001,1.0);
#ifdef USE_SHEEN_ROUGHNESSMAP
material.sheenRoughness*=texture2D(sheenRoughnessMap,vSheenRoughnessMapUv).a;
#endif
#endif
#ifdef USE_ANISOTROPY
#ifdef USE_ANISOTROPYMAP
mat2 anisotropyMat=mat2(anisotropyVector.x,anisotropyVector.y,- anisotropyVector.y,anisotropyVector.x);
vec3 anisotropyPolar=texture2D(anisotropyMap,vAnisotropyMapUv).rgb;
vec2 anisotropyV=anisotropyMat*normalize(2.0*anisotropyPolar.rg - vec2(1.0))*anisotropyPolar.b;
#else
vec2 anisotropyV=anisotropyVector;
#endif
material.anisotropy=length(anisotropyV);
if(material.anisotropy==0.0){
anisotropyV=vec2(1.0,0.0);
}else{
anisotropyV /=material.anisotropy;
material.anisotropy=saturate(material.anisotropy);
}
material.alphaT=mix(pow2(material.roughness),1.0,pow2(material.anisotropy));
material.anisotropyT=tbn[0]*anisotropyV.x + tbn[1]*anisotropyV.y;
material.anisotropyB=tbn[1]*anisotropyV.x - tbn[0]*anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial{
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
#ifdef USE_DIFFUSE_ROUGHNESS
float diffuseRoughness;
#endif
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
vec3 clearcoatSpecularDirect=vec3(0.0);
vec3 clearcoatSpecularIndirect=vec3(0.0);
vec3 sheenSpecularDirect=vec3(0.0);
vec3 sheenSpecularIndirect=vec3(0.0);
vec3 Schlick_to_F0(const in vec3 f,const in float f90,const in float dotVH){
float x=clamp(1.0 - dotVH,0.0,1.0);
float x2=x*x;
float x5=clamp(x*x2*x2,0.0,0.9999);
return(f - vec3(f90)*x5)/(1.0 - x5);
}
#ifdef USE_DIFFUSE_ROUGHNESS
const float EON_EPSILON=1e-7;
float FON_DirectionalAlbedo(const in float mu,const in float roughness,const in float A){
float muComp=1.0 - mu;
float gOverPi=muComp*(0.0571085289 + muComp*(0.491881867 + muComp*(- 0.332181442 + muComp*0.0714429953)));
return A*(1.0 + roughness*gOverPi);
}
vec3 BRDF_EON(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in vec3 diffuseColor,const in float roughness){
vec3 rho=saturate(diffuseColor);
if(roughness<=EON_EPSILON)return BRDF_Lambert(rho);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float s=dot(lightDir,viewDir)- dotNL*dotNV;
float sOverT=(s>0.0)?s / max(max(dotNL,dotNV),EON_EPSILON):s;
float A=1.0 /(1.0 +(0.5 - 2.0 /(3.0*PI))*roughness);
vec3 singleScatter=rho*RECIPROCAL_PI*A*(1.0 + roughness*sOverT);
float averageAlbedo=A*(1.0 +(2.0 / 3.0 - 28.0 /(15.0*PI))*roughness);
float albedoV=FON_DirectionalAlbedo(dotNV,roughness,A);
float albedoL=FON_DirectionalAlbedo(dotNL,roughness,A);
vec3 rhoMultiScatter=rho*rho*averageAlbedo / max(vec3(EON_EPSILON),vec3(1.0)- rho*(1.0 - averageAlbedo));
vec3 multiScatter=rhoMultiScatter*RECIPROCAL_PI
*max(EON_EPSILON,1.0 - albedoV)
*max(EON_EPSILON,1.0 - albedoL)
/ max(EON_EPSILON,1.0 - averageAlbedo);
return singleScatter + multiScatter;
}
vec3 EON_DirectionalAlbedo(const in vec3 diffuseColor,const in float roughness,const in float dotNV){
vec3 rho=saturate(diffuseColor);
if(roughness<=EON_EPSILON)return rho;
float A=1.0 /(1.0 +(0.5 - 2.0 /(3.0*PI))*roughness);
float directionalAlbedo=FON_DirectionalAlbedo(dotNV,roughness,A);
float averageAlbedo=A*(1.0 +(2.0 / 3.0 - 28.0 /(15.0*PI))*roughness);
vec3 rhoMultiScatter=rho*rho*averageAlbedo / max(vec3(EON_EPSILON),vec3(1.0)- rho*(1.0 - averageAlbedo));
return rho*directionalAlbedo + rhoMultiScatter*(1.0 - directionalAlbedo);
}
#endif
float V_GGX_SmithCorrelated(const in float alpha,const in float dotNL,const in float dotNV){
float a2=pow2(alpha);
float gv=dotNL*sqrt(a2 +(1.0 - a2)*pow2(dotNV));
float gl=dotNV*sqrt(a2 +(1.0 - a2)*pow2(dotNL));
return 0.5 / max(gv + gl,EPSILON);
}
float D_GGX(const in float alpha,const in float dotNH){
float a2=pow2(alpha);
float denom=pow2(dotNH)*(a2 - 1.0)+ 1.0;
return RECIPROCAL_PI*a2 / pow2(denom);
}
#ifdef USE_ANISOTROPY
float V_GGX_SmithCorrelated_Anisotropic(const in float alphaT,const in float alphaB,const in float dotTV,const in float dotBV,const in float dotTL,const in float dotBL,const in float dotNV,const in float dotNL){
float gv=dotNL*length(vec3(alphaT*dotTV,alphaB*dotBV,dotNV));
float gl=dotNV*length(vec3(alphaT*dotTL,alphaB*dotBL,dotNL));
return 0.5 / max(gv + gl,EPSILON);
}
float D_GGX_Anisotropic(const in float alphaT,const in float alphaB,const in float dotNH,const in float dotTH,const in float dotBH){
float a2=alphaT*alphaB;
highp vec3 v=vec3(alphaB*dotTH,alphaT*dotBH,a2*dotNH);
highp float v2=dot(v,v);
float w2=a2 / v2;
return RECIPROCAL_PI*a2*pow2(w2);
}
#endif
#ifdef USE_CLEARCOAT
vec3 BRDF_GGX_Clearcoat(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in PhysicalMaterial material){
vec3 f0=material.clearcoatF0;
float f90=material.clearcoatF90;
float roughness=max(material.clearcoatRoughness,0.045);
float alpha=pow2(roughness);
vec3 halfDir=normalize(lightDir + viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(f0,f90,dotVH);
float V=V_GGX_SmithCorrelated(alpha,dotNL,dotNV);
float D=D_GGX(alpha,dotNH);
return F*(V*D);
}
#endif
vec3 BRDF_GGX(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in PhysicalMaterial material){
vec3 f0=material.specularColorBlended;
float f90=material.specularF90;
float roughness=max(material.roughness,0.045);
float alpha=pow2(roughness);
vec3 halfDir=normalize(lightDir + viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(f0,f90,dotVH);
#ifdef USE_IRIDESCENCE
F=mix(F,material.iridescenceFresnel,material.iridescence);
#endif
#ifdef USE_ANISOTROPY
float dotTL=dot(material.anisotropyT,lightDir);
float dotTV=dot(material.anisotropyT,viewDir);
float dotTH=dot(material.anisotropyT,halfDir);
float dotBL=dot(material.anisotropyB,lightDir);
float dotBV=dot(material.anisotropyB,viewDir);
float dotBH=dot(material.anisotropyB,halfDir);
float alphaT=max(material.alphaT,alpha);
float V=V_GGX_SmithCorrelated_Anisotropic(alphaT,alpha,dotTV,dotBV,dotTL,dotBL,dotNV,dotNL);
float D=D_GGX_Anisotropic(alphaT,alpha,dotNH,dotTH,dotBH);
#else
float V=V_GGX_SmithCorrelated(alpha,dotNL,dotNV);
float D=D_GGX(alpha,dotNH);
#endif
return F*(V*D);
}
vec2 LTC_Uv(const in vec3 N,const in vec3 V,const in float roughness){
const float LUT_SIZE=64.0;
const float LUT_SCALE=(LUT_SIZE - 1.0)/ LUT_SIZE;
const float LUT_BIAS=0.5 / LUT_SIZE;
float dotNV=saturate(dot(N,V));
vec2 uv=vec2(roughness,sqrt(1.0 - dotNV));
uv=uv*LUT_SCALE + LUT_BIAS;
return uv;
}
float LTC_ClippedSphereFormFactor(const in vec3 f){
float l=length(f);
return max((l*l + f.z)/(l + 1.0),0.0);
}
vec3 LTC_EdgeVectorFormFactor(const in vec3 v1,const in vec3 v2){
float x=dot(v1,v2);
float y=abs(x);
float a=0.8543985 +(0.4965155 + 0.0145206*y)*y;
float b=3.4175940 +(4.1616724 + y)*y;
float v=a / b;
float theta_sintheta=(x>0.0)?v:0.5*inversesqrt(max(1.0 - x*x,1e-7))- v;
return cross(v1,v2)*theta_sintheta;
}
vec3 LTC_Evaluate(const in vec3 N,const in vec3 V,const in vec3 P,const in mat3 mInv,const in vec3 rectCoords[4]){
vec3 v1=rectCoords[1]- rectCoords[0];
vec3 v2=rectCoords[3]- rectCoords[0];
vec3 lightNormal=cross(v1,v2);
if(dot(lightNormal,P - rectCoords[0])<0.0)return vec3(0.0);
vec3 T1,T2;
T1=normalize(V - N*dot(V,N));
T2=- cross(N,T1);
mat3 mat=mInv*transpose(mat3(T1,T2,N));
vec3 coords[4];
coords[0]=mat*(rectCoords[0]- P);
coords[1]=mat*(rectCoords[1]- P);
coords[2]=mat*(rectCoords[2]- P);
coords[3]=mat*(rectCoords[3]- P);
coords[0]=normalize(coords[0]);
coords[1]=normalize(coords[1]);
coords[2]=normalize(coords[2]);
coords[3]=normalize(coords[3]);
vec3 vectorFormFactor=vec3(0.0);
vectorFormFactor +=LTC_EdgeVectorFormFactor(coords[0],coords[1]);
vectorFormFactor +=LTC_EdgeVectorFormFactor(coords[1],coords[2]);
vectorFormFactor +=LTC_EdgeVectorFormFactor(coords[2],coords[3]);
vectorFormFactor +=LTC_EdgeVectorFormFactor(coords[3],coords[0]);
float result=LTC_ClippedSphereFormFactor(vectorFormFactor);
return vec3(result);
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness,float dotNH){
float alpha=pow2(roughness);
float invAlpha=1.0 / alpha;
float cos2h=dotNH*dotNH;
float sin2h=max(1.0 - cos2h,0.0078125);
return(2.0 + invAlpha)*pow(sin2h,invAlpha*0.5)/(2.0*PI);
}
float V_Neubelt(float dotNV,float dotNL){
return saturate(1.0 /(4.0*(dotNL + dotNV - dotNL*dotNV)));
}
vec3 BRDF_Sheen(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,vec3 sheenColor,const in float sheenRoughness){
vec3 halfDir=normalize(lightDir + viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float D=D_Charlie(sheenRoughness,dotNH);
float V=V_Neubelt(dotNV,dotNL);
return sheenColor*(D*V);
}
#endif
float IBLSheenBRDF(const in vec3 normal,const in vec3 viewDir,const in float roughness){
float dotNV=saturate(dot(normal,viewDir));
float r2=roughness*roughness;
float rInv=1.0 /(roughness + 0.1);
float a=-1.9362 + 1.0678*roughness + 0.4573*r2 - 0.8469*rInv;
float b=-0.6014 + 0.5538*roughness - 0.4670*r2 - 0.1255*rInv;
float DG=exp(a*dotNV + b);
return saturate(DG);
}
vec3 EnvironmentBRDF(const in vec3 normal,const in vec3 viewDir,const in vec3 specularColor,const in float specularF90,const in float roughness){
float dotNV=saturate(dot(normal,viewDir));
vec2 fab=textureLod(dfgLUT,vec2(roughness,dotNV),0.0).rg;
return specularColor*fab.x + specularF90*fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence(const in vec2 fab,const in vec3 specularColor,const in float specularF90,const in float iridescence,const in vec3 iridescenceF0,inout vec3 singleScatter,inout vec3 multiScatter){
#else
void computeMultiscattering(const in vec2 fab,const in vec3 specularColor,const in float specularF90,inout vec3 singleScatter,inout vec3 multiScatter){
#endif
#ifdef USE_IRIDESCENCE
vec3 Fr=mix(specularColor,iridescenceF0,iridescence);
#else
vec3 Fr=specularColor;
#endif
vec3 FssEss=Fr*fab.x + specularF90*fab.y;
float Ess=fab.x + fab.y;
float Ems=1.0 - Ess;
vec3 Favg=Fr +(1.0 - Fr)*0.047619;	vec3 Fms=FssEss*Favg /(1.0 - Ems*Favg);
singleScatter +=FssEss;
multiScatter +=Fms*Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
void RE_Direct_RectArea_Physical(const in RectAreaLight rectAreaLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
vec3 normal=geometryNormal;
vec3 viewDir=geometryViewDir;
vec3 position=geometryPosition;
vec3 lightPos=rectAreaLight.position;
vec3 halfWidth=rectAreaLight.halfWidth;
vec3 halfHeight=rectAreaLight.halfHeight;
vec3 lightColor=rectAreaLight.color;
float roughness=material.roughness;
vec3 rectCoords[4];
rectCoords[0]=lightPos + halfWidth - halfHeight;		rectCoords[1]=lightPos - halfWidth - halfHeight;
rectCoords[2]=lightPos - halfWidth + halfHeight;
rectCoords[3]=lightPos + halfWidth + halfHeight;
vec2 uv=LTC_Uv(normal,viewDir,roughness);
vec4 t1=textureLod(ltc_1,uv,0.0);
vec4 t2=textureLod(ltc_2,uv,0.0);
mat3 mInv=mat3(
vec3(t1.x,0,t1.y),
vec3(0,1,0),
vec3(t1.z,0,t1.w)
);
vec3 fresnel=(material.specularColorBlended*t2.x +(material.specularF90 - material.specularColorBlended)*t2.y);
reflectedLight.directSpecular +=lightColor*fresnel*LTC_Evaluate(normal,viewDir,position,mInv,rectCoords);
reflectedLight.directDiffuse +=lightColor*material.diffuseContribution*LTC_Evaluate(normal,viewDir,position,mat3(1.0),rectCoords);
#ifdef USE_CLEARCOAT
vec3 Ncc=geometryClearcoatNormal;
vec2 uvClearcoat=LTC_Uv(Ncc,viewDir,material.clearcoatRoughness);
vec4 t1Clearcoat=textureLod(ltc_1,uvClearcoat,0.0);
vec4 t2Clearcoat=textureLod(ltc_2,uvClearcoat,0.0);
mat3 mInvClearcoat=mat3(
vec3(t1Clearcoat.x,0,t1Clearcoat.y),
vec3(0,1,0),
vec3(t1Clearcoat.z,0,t1Clearcoat.w)
);
vec3 fresnelClearcoat=material.clearcoatF0*t2Clearcoat.x +(material.clearcoatF90 - material.clearcoatF0)*t2Clearcoat.y;
clearcoatSpecularDirect +=lightColor*fresnelClearcoat*LTC_Evaluate(Ncc,viewDir,position,mInvClearcoat,rectCoords);
#endif
}
#endif
void RE_Direct_Physical(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL*directLight.color;
#ifdef USE_CLEARCOAT
float dotNLcc=saturate(dot(geometryClearcoatNormal,directLight.direction));
vec3 ccIrradiance=dotNLcc*directLight.color;
clearcoatSpecularDirect +=ccIrradiance*BRDF_GGX_Clearcoat(directLight.direction,geometryViewDir,geometryClearcoatNormal,material);
#endif
#ifdef USE_SHEEN

sheenSpecularDirect +=irradiance*BRDF_Sheen(directLight.direction,geometryViewDir,geometryNormal,material.sheenColor,material.sheenRoughness);

float sheenAlbedoV=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
float sheenAlbedoL=IBLSheenBRDF(geometryNormal,directLight.direction,material.sheenRoughness);

float sheenEnergyComp=1.0 - max3(material.sheenColor)*max(sheenAlbedoV,sheenAlbedoL);

irradiance*=sheenEnergyComp;

#endif
vec3 specularBRDF=BRDF_GGX(directLight.direction,geometryViewDir,geometryNormal,material);
#ifdef USE_RETROREFLECTION
vec3 retroViewDir=reflect(- geometryViewDir,geometryNormal);
vec3 retroSpecularBRDF=BRDF_GGX(directLight.direction,retroViewDir,geometryNormal,material);
specularBRDF=mix(specularBRDF,retroSpecularBRDF,saturate(material.retroreflectivity));
#endif
reflectedLight.directSpecular +=irradiance*specularBRDF*material.multiScatteringCompensation;
vec3 halfDir=normalize(directLight.direction + geometryViewDir);
float dotVH=saturate(dot(geometryViewDir,halfDir));
vec3 F=F_Schlick(material.specularColor,material.specularF90,dotVH);
#ifdef USE_RETROREFLECTION
vec3 retroHalfDir=normalize(directLight.direction + retroViewDir);
float dotRetroVH=saturate(dot(retroViewDir,retroHalfDir));
vec3 retroF=F_Schlick(material.specularColor,material.specularF90,dotRetroVH);
F=mix(F,retroF,saturate(material.retroreflectivity));
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
vec3 diffuseBRDF=BRDF_EON(directLight.direction,geometryViewDir,geometryNormal,material.diffuseColor,material.diffuseRoughness)*(1.0 - material.metalness);
#else
vec3 diffuseBRDF=BRDF_Lambert(material.diffuseContribution);
#endif
reflectedLight.directDiffuse +=irradiance*diffuseBRDF*(1.0 - F);
}
void RE_IndirectDiffuse_Physical(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
vec3 singleScattering=vec3(0.0);
vec3 multiScattering=vec3(0.0);
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence(material.dfg,material.specularColor,material.specularF90,material.iridescence,material.iridescenceF0Dielectric,singleScattering,multiScattering);
#else
computeMultiscattering(material.dfg,material.specularColor,material.specularF90,singleScattering,multiScattering);
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
float dotNV=saturate(dot(geometryNormal,geometryViewDir));
vec3 diffuseAlbedo=EON_DirectionalAlbedo(material.diffuseColor,material.diffuseRoughness,dotNV)*(1.0 - material.metalness);
vec3 diffuse=irradiance*RECIPROCAL_PI*diffuseAlbedo*(1.0 - singleScattering - multiScattering);
#else
vec3 diffuse=irradiance*BRDF_Lambert(material.diffuseContribution)*(1.0 - singleScattering - multiScattering);
#endif
#ifdef USE_SHEEN
float sheenAlbedo=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
sheenSpecularIndirect +=irradiance*material.sheenColor*sheenAlbedo*RECIPROCAL_PI;
float sheenEnergyComp=1.0 - max3(material.sheenColor)*sheenAlbedo;
diffuse*=sheenEnergyComp;
#endif
reflectedLight.indirectDiffuse +=diffuse;
}
void RE_IndirectSpecular_Physical(const in vec3 radiance,const in vec3 clearcoatRadiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect +=clearcoatRadiance*EnvironmentBRDF(geometryClearcoatNormal,geometryViewDir,material.clearcoatF0,material.clearcoatF90,material.clearcoatRoughness);
#endif
vec3 singleScatteringDielectric=vec3(0.0);
vec3 multiScatteringDielectric=vec3(0.0);
vec3 singleScatteringMetallic=vec3(0.0);
vec3 multiScatteringMetallic=vec3(0.0);
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence(material.dfg,material.specularColor,material.specularF90,material.iridescence,material.iridescenceF0Dielectric,singleScatteringDielectric,multiScatteringDielectric);
computeMultiscatteringIridescence(material.dfg,material.diffuseColor,material.specularF90,material.iridescence,material.iridescenceF0Metallic,singleScatteringMetallic,multiScatteringMetallic);
#else
computeMultiscattering(material.dfg,material.specularColor,material.specularF90,singleScatteringDielectric,multiScatteringDielectric);
computeMultiscattering(material.dfg,material.diffuseColor,material.specularF90,singleScatteringMetallic,multiScatteringMetallic);
#endif
vec3 singleScattering=mix(singleScatteringDielectric,singleScatteringMetallic,material.metalness);
vec3 multiScattering=mix(multiScatteringDielectric,multiScatteringMetallic,material.metalness);
vec3 indirectSpecular=radiance*(singleScattering + multiScattering);
#ifdef USE_SHEEN
float sheenAlbedo=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
float sheenEnergyComp=1.0 - max3(material.sheenColor)*sheenAlbedo;
indirectSpecular*=sheenEnergyComp;
#endif
reflectedLight.indirectSpecular +=indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion(const in float dotNV,const in float ambientOcclusion,const in float roughness){
return saturate(pow(dotNV + ambientOcclusion,exp2(- 16.0*roughness - 1.0))- 1.0 + ambientOcclusion);
}
vec3 computeMultiBounceOcclusion(const in float visibility,const in vec3 albedo){
vec3 a=2.0404*albedo - 0.3324;
vec3 b=- 4.7951*albedo + 0.6417;
vec3 c=2.7552*albedo + 0.6903;
return max(vec3(visibility),((visibility*a + b)*visibility + c)*visibility);
}`,lights_fragment_begin:`
vec3 geometryPosition=- vViewPosition;
vec3 geometryNormal=normal;
vec3 geometryViewDir=(isOrthographic)?vec3(0,0,1):normalize(vViewPosition);
vec3 geometryClearcoatNormal=vec3(0.0);
#ifdef USE_CLEARCOAT
geometryClearcoatNormal=clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
float dotNVi=saturate(dot(normal,geometryViewDir));
if(material.iridescenceThickness==0.0){
material.iridescence=0.0;
}else{
material.iridescence=saturate(material.iridescence);
}
if(material.iridescence>0.0){
vec3 iridescenceFresnelDielectric=evalIridescence(1.0,material.iridescenceIOR,dotNVi,material.iridescenceThickness,material.specularColor);
vec3 iridescenceFresnelMetallic=evalIridescence(1.0,material.iridescenceIOR,dotNVi,material.iridescenceThickness,material.diffuseColor);
material.iridescenceFresnel=mix(iridescenceFresnelDielectric,iridescenceFresnelMetallic,material.metalness);
material.iridescenceF0Dielectric=Schlick_to_F0(iridescenceFresnelDielectric,1.0,dotNVi);
material.iridescenceF0Metallic=Schlick_to_F0(iridescenceFresnelMetallic,1.0,dotNVi);
}
#endif
#ifdef STANDARD
float dotNVms=saturate(dot(geometryNormal,geometryViewDir));
material.dfg=textureLod(dfgLUT,vec2(material.roughness,dotNVms),0.0).rg;
#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
float EssMs=material.dfg.x + material.dfg.y;
material.multiScatteringCompensation=1.0 + material.specularColorBlended*(1.0 / EssMs - 1.0);
#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
PointLight pointLight;
#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
PointLightShadow pointLightShadow;
#endif
#pragma unroll_loop_start
for(int i=0;i<NUM_POINT_LIGHTS;i ++){
pointLight=pointLights[i];
getPointLightInfo(pointLight,geometryPosition,directLight);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
pointLightShadow=pointLightShadows[i];
directLight.color*=(directLight.visible && receiveShadow)?getPointShadow(pointShadowMap[i],pointLightShadow.shadowMapSize,pointLightShadow.shadowIntensity,pointLightShadow.shadowBias,pointLightShadow.shadowRadius,vPointShadowCoord[i],pointLightShadow.shadowCameraNear,pointLightShadow.shadowCameraFar):1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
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
for(int i=0;i<NUM_SPOT_LIGHTS;i ++){
spotLight=spotLights[i];
getSpotLightInfo(spotLight,geometryPosition,directLight);
#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
#else
#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#endif
#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
spotLightCoord=vSpotLightCoord[i].xyz / vSpotLightCoord[i].w;
inSpotLightMap=all(lessThan(abs(spotLightCoord*2. - 1.),vec3(1.0)));
spotColor=texture2D(spotLightMap[SPOT_LIGHT_MAP_INDEX],spotLightCoord.xy);
directLight.color=inSpotLightMap?directLight.color*spotColor.rgb:directLight.color;
#endif
#undef SPOT_LIGHT_MAP_INDEX
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
spotLightShadow=spotLightShadows[i];
directLight.color*=(directLight.visible && receiveShadow)?getShadow(spotShadowMap[i],spotLightShadow.shadowMapSize,spotLightShadow.shadowIntensity,spotLightShadow.shadowBias,spotLightShadow.shadowRadius,vSpotLightCoord[i]):1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
SunLight sunLight;
#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLightShadow;
#endif
#pragma unroll_loop_start
for(int i=0;i<NUM_SUN_LIGHTS;i ++){
sunLight=sunLights[i];
getSunLightInfo(sunLight,directLight);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
sunLightShadow=sunLightShadows[i];
directLight.color*=(directLight.visible && receiveShadow)?getSunShadow(sunShadowMap[i],sunLightShadow,UNROLLED_LOOP_INDEX):1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
DirectionalLight directionalLight;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLightShadow;
#endif
#pragma unroll_loop_start
for(int i=0;i<NUM_DIR_LIGHTS;i ++){
directionalLight=directionalLights[i];
getDirectionalLightInfo(directionalLight,directLight);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
directionalLightShadow=directionalLightShadows[i];
directLight.color*=(directLight.visible && receiveShadow)?getShadow(directionalShadowMap[i],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[i]):1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
RectAreaLight rectAreaLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_RECT_AREA_LIGHTS;i ++){
rectAreaLight=rectAreaLights[i];
RE_Direct_RectArea(rectAreaLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
vec3 irradiance=getAmbientLightIrradiance(ambientLightColor);
#if ( NUM_HEMI_LIGHTS > 0 )
#pragma unroll_loop_start
for(int i=0;i<NUM_HEMI_LIGHTS;i ++){
irradiance +=getHemisphereLightIrradiance(hemisphereLights[i],geometryNormal);
}
#pragma unroll_loop_end
#endif
#if NUM_LIGHT_PROBE_GRIDS > 0
vec3 probeWorldPos=((vec4(geometryPosition,1.0)- viewMatrix[3])*viewMatrix).xyz;
vec3 probeWorldNormal=transformNormalByInverseViewMatrix(geometryNormal,viewMatrix);
int probeGrid=- 1;
#pragma unroll_loop_start
for(int i=0;i<NUM_LIGHT_PROBE_GRIDS;i ++){
if(isInsideLightProbeGrid(probeWorldPos,probeWorldNormal,probesMin[i],probesMax[i],probesResolution[i]))probeGrid=UNROLLED_LOOP_INDEX;
}
#pragma unroll_loop_end
#pragma unroll_loop_start
for(int i=0;i<NUM_LIGHT_PROBE_GRIDS;i ++){
if(probeGrid==UNROLLED_LOOP_INDEX)irradiance +=getLightProbeGridIrradiance(probesSH[i],probesMin[i],probesMax[i],probesResolution[i],probeWorldPos,probeWorldNormal)*probesIntensity[i];
}
#pragma unroll_loop_end
#endif
#endif
#if defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 radianceNormal=getAnisotropyBentNormal(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 radianceNormal=geometryNormal;
#endif
vec3 radiance=getIndirectLightRadiance(reflect(- geometryViewDir,radianceNormal),radianceNormal,material.roughness);
#ifdef USE_RETROREFLECTION
radiance=mix(radiance,getIndirectLightRadiance(geometryViewDir,radianceNormal,material.roughness),saturate(material.retroreflectivity));
#endif
vec3 clearcoatRadiance=vec3(0.0);
#ifdef USE_CLEARCOAT
clearcoatRadiance +=getIndirectLightRadiance(reflect(- geometryViewDir,geometryClearcoatNormal),geometryClearcoatNormal,material.clearcoatRoughness);
#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
#ifdef USE_LIGHTMAP
vec4 lightMapTexel=texture2D(lightMap,vLightMapUv);
vec3 lightMapIrradiance=lightMapTexel.rgb*lightMapIntensity;
irradiance +=lightMapIrradiance;
#endif
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
irradiance +=getIBLIrradiance(geometryNormal);
#endif
#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 iblRadiance=getIBLAnisotropyRadiance(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 iblRadiance=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);
#endif
#ifdef USE_RETROREFLECTION
#ifdef USE_ANISOTROPY
vec3 retroIBLRadiance=getIBLAnisotropyRetroRadiance(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 retroIBLRadiance=getIBLRetroRadiance(geometryViewDir,geometryNormal,material.roughness);
#endif
iblRadiance=mix(iblRadiance,retroIBLRadiance,saturate(material.retroreflectivity));
#endif
radiance +=iblRadiance;
#ifdef USE_CLEARCOAT
clearcoatRadiance +=getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness);
#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
RE_IndirectDiffuse(irradiance,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif
#if defined( RE_IndirectSpecular )
RE_IndirectSpecular(radiance,clearcoatRadiance,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[NUM_LIGHT_PROBE_GRIDS];
uniform vec3 probesMin[NUM_LIGHT_PROBE_GRIDS];
uniform vec3 probesMax[NUM_LIGHT_PROBE_GRIDS];
uniform vec3 probesResolution[NUM_LIGHT_PROBE_GRIDS];
uniform float probesIntensity[NUM_LIGHT_PROBE_GRIDS];
bool isInsideLightProbeGrid(vec3 worldPos,vec3 worldNormal,vec3 probesMin,vec3 probesMax,vec3 probesResolution){
vec3 spacing=(probesMax - probesMin)/ probesResolution;
vec3 samplePos=worldPos + worldNormal*spacing*0.5*step(1.5,probesResolution);
vec3 margin=spacing*0.01;
return all(greaterThanEqual(samplePos,probesMin - margin))&& all(lessThanEqual(samplePos,probesMax + margin));
}
vec3 getLightProbeGridIrradiance(highp sampler3D probesSH,vec3 probesMin,vec3 probesMax,vec3 probesResolution,vec3 worldPos,vec3 worldNormal){
vec3 res=probesResolution;
vec3 gridRange=probesMax - probesMin;
vec3 probeSpacing=gridRange / res;
vec3 samplePos=worldPos + worldNormal*probeSpacing*0.5;
vec3 uvw=clamp((samplePos - probesMin)/ gridRange,0.5 / res,1.0 - 0.5 / res);
float nz=res.z;
float paddedSlices=nz + 2.0;
float atlasDepth=7.0*paddedSlices;
float uvZBase=uvw.z*nz + 1.0;
vec4 s0=textureLod(probesSH,vec3(uvw.xy,(uvZBase)/ atlasDepth),0.0);
vec4 s1=textureLod(probesSH,vec3(uvw.xy,(uvZBase +       paddedSlices)/ atlasDepth),0.0);
vec4 s2=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 2.0*paddedSlices)/ atlasDepth),0.0);
vec4 s3=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 3.0*paddedSlices)/ atlasDepth),0.0);
vec4 s4=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 4.0*paddedSlices)/ atlasDepth),0.0);
vec4 s5=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 5.0*paddedSlices)/ atlasDepth),0.0);
vec4 s6=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 6.0*paddedSlices)/ atlasDepth),0.0);
vec3 c0=s0.xyz;
vec3 c1=vec3(s0.w,s1.xy);
vec3 c2=vec3(s1.zw,s2.x);
vec3 c3=s2.yzw;
vec3 c4=s3.xyz;
vec3 c5=vec3(s3.w,s4.xy);
vec3 c6=vec3(s4.zw,s5.x);
vec3 c7=s5.yzw;
vec3 c8=s6.xyz;
float x=worldNormal.x,y=worldNormal.y,z=worldNormal.z;
vec3 result=c0*0.886227;
result +=c1*2.0*0.511664*y;
result +=c2*2.0*0.511664*z;
result +=c3*2.0*0.511664*x;
result +=c4*2.0*0.429043*x*y;
result +=c5*2.0*0.429043*y*z;
result +=c6*(0.743125*z*z - 0.247708);
result +=c7*2.0*0.429043*x*z;
result +=c8*0.429043*(x*x - y*y);
return max(result,vec3(0.0));
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
gl_FragDepth=vIsPerspective==0.0?gl_FragCoord.z:log2(vFragDepth)*logDepthBufFC*0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
uniform float logDepthBufFC;
varying float vFragDepth;
varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
varying float vFragDepth;
varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
vFragDepth=1.0 + gl_Position.w;
vIsPerspective=float(isPerspectiveMatrix(projectionMatrix));
#endif`,map_fragment:`#ifdef USE_MAP
vec4 sampledDiffuseColor=texture2D(map,vMapUv);
#ifdef DECODE_VIDEO_TEXTURE
sampledDiffuseColor=sRGBTransferEOTF(sampledDiffuseColor);
#endif
diffuseColor*=sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
#if defined( USE_POINTS_UV )
vec2 uv=vUv;
#else
vec2 uv=(uvTransform*vec3(gl_PointCoord.x,1.0 - gl_PointCoord.y,1)).xy;
#endif
#endif
#ifdef USE_MAP
diffuseColor*=texture2D(map,uv);
#endif
#ifdef USE_ALPHAMAP
diffuseColor.a*=texture2D(alphaMap,uv).g;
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
#endif`,metalnessmap_fragment:`float metalnessFactor=metalness;
#ifdef USE_METALNESSMAP
vec4 texelMetalness=texture2D(metalnessMap,vMetalnessMapUv);
metalnessFactor*=texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
float morphTargetInfluences[MORPHTARGETS_COUNT];
float morphTargetBaseInfluence=texelFetch(morphTexture,ivec2(0,gl_InstanceID),0).r;
for(int i=0;i<MORPHTARGETS_COUNT;i ++){
morphTargetInfluences[i]=texelFetch(morphTexture,ivec2(i + 1,gl_InstanceID),0).r;
}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
#if defined( USE_COLOR_ALPHA )
vColor*=morphTargetBaseInfluence;
#elif defined( USE_COLOR )
vColor.rgb*=morphTargetBaseInfluence;
#endif
for(int i=0;i<MORPHTARGETS_COUNT;i ++){
#if defined( USE_COLOR_ALPHA )
if(morphTargetInfluences[i]!=0.0)vColor +=getMorph(gl_VertexID,i,2)*morphTargetInfluences[i];
#elif defined( USE_COLOR )
if(morphTargetInfluences[i]!=0.0)vColor.rgb +=getMorph(gl_VertexID,i,2).rgb*morphTargetInfluences[i];
#endif
}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
objectNormal*=morphTargetBaseInfluence;
for(int i=0;i<MORPHTARGETS_COUNT;i ++){
if(morphTargetInfluences[i]!=0.0)objectNormal +=getMorph(gl_VertexID,i,1).xyz*morphTargetInfluences[i];
}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
#ifndef USE_INSTANCING_MORPH
uniform float morphTargetBaseInfluence;
uniform float morphTargetInfluences[MORPHTARGETS_COUNT];
#endif
uniform sampler2DArray morphTargetsTexture;
uniform ivec2 morphTargetsTextureSize;
vec4 getMorph(const in int vertexIndex,const in int morphTargetIndex,const in int offset){
int texelIndex=vertexIndex*MORPHTARGETS_TEXTURE_STRIDE + offset;
int y=texelIndex / morphTargetsTextureSize.x;
int x=texelIndex - y*morphTargetsTextureSize.x;
ivec3 morphUV=ivec3(x,y,morphTargetIndex);
return texelFetch(morphTargetsTexture,morphUV,0);
}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
transformed*=morphTargetBaseInfluence;
for(int i=0;i<MORPHTARGETS_COUNT;i ++){
if(morphTargetInfluences[i]!=0.0)transformed +=getMorph(gl_VertexID,i,0).xyz*morphTargetInfluences[i];
}
#endif`,normal_fragment_begin:`float faceDirection=gl_FrontFacing?1.0:- 1.0;
#ifdef FLAT_SHADED
vec3 fdx=dFdx(vViewPosition);
vec3 fdy=dFdy(vViewPosition);
vec3 normal=normalize(cross(fdx,fdy));
#else
vec3 normal=normalize(vNormal);
#ifdef DOUBLE_SIDED
normal*=faceDirection;
#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
#ifdef USE_TANGENT
mat3 tbn=mat3(normalize(vTangent),normalize(vBitangent),normal);
#else
mat3 tbn=getTangentFrame(- vViewPosition,normal,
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
tbn[0]*=faceDirection;
tbn[1]*=faceDirection;
#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
#ifdef USE_TANGENT
mat3 tbn2=mat3(normalize(vTangent),normalize(vBitangent),normal);
#else
mat3 tbn2=getTangentFrame(- vViewPosition,normal,vClearcoatNormalMapUv);
#endif
#ifdef DOUBLE_SIDED
tbn2[0]*=faceDirection;
tbn2[1]*=faceDirection;
#endif
#endif
vec3 nonPerturbedNormal=normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
normal=texture2D(normalMap,vNormalMapUv).xyz*2.0 - 1.0;
#ifdef FLIP_SIDED
normal=- normal;
#endif
#ifdef DOUBLE_SIDED
normal=normal*faceDirection;
#endif
normal=normalize(normalMatrix*normal);
#elif defined( USE_NORMALMAP_TANGENTSPACE )
vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.0 - 1.0;
#if defined( USE_PACKED_NORMALMAP )
mapN=vec3(mapN.xy,sqrt(saturate(1.0 - dot(mapN.xy,mapN.xy))));
#endif
mapN.xy*=normalScale;
normal=normalize(tbn*mapN);
#elif defined( USE_BUMPMAP )
normal=perturbNormalArb(- vViewPosition,normal,dHdxy_fwd(),faceDirection);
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
vNormal=normalize(transformedNormal);
#ifdef USE_TANGENT
vTangent=normalize(transformedTangent);
vBitangent=normalize(cross(vNormal,vTangent)*tangent.w);
#ifdef FLIP_SIDED
vBitangent=- vBitangent;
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
mat3 getTangentFrame(vec3 eye_pos,vec3 surf_norm,vec2 uv){
vec3 q0=dFdx(eye_pos.xyz);
vec3 q1=dFdy(eye_pos.xyz);
vec2 st0=dFdx(uv.st);
vec2 st1=dFdy(uv.st);
vec3 N=surf_norm;
vec3 q1perp=cross(q1,N);
vec3 q0perp=cross(N,q0);
vec3 T=q1perp*st0.x + q0perp*st1.x;
vec3 B=q1perp*st0.y + q0perp*st1.y;
float det=max(dot(T,T),dot(B,B));
float scale=(det==0.0)?0.0:inversesqrt(det);
return mat3(T*scale,B*scale,N);
}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
vec3 clearcoatNormal=nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
vec3 clearcoatMapN=texture2D(clearcoatNormalMap,vClearcoatNormalMapUv).xyz*2.0 - 1.0;
clearcoatMapN.xy*=clearcoatNormalScale;
clearcoatNormal=normalize(tbn2*clearcoatMapN);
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
diffuseColor.a=1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a*=material.transmissionAlpha;
#endif
gl_FragColor=vec4(outgoingLight,diffuseColor.a);`,packing:`vec3 packNormalToRGB(const in vec3 normal){
return normalize(normal)*0.5 + 0.5;
}
vec3 unpackRGBToNormal(const in vec3 rgb){
return 2.0*rgb.xyz - 1.0;
}
const float PackUpscale=256. / 255.;const float UnpackDownscale=255. / 256.;const float ShiftRight8=1. / 256.;
const float Inv255=1. / 255.;
const vec4 PackFactors=vec4(1.0,256.0,256.0*256.0,256.0*256.0*256.0);
const vec2 UnpackFactors2=vec2(UnpackDownscale,1.0 / PackFactors.g);
const vec3 UnpackFactors3=vec3(UnpackDownscale / PackFactors.rg,1.0 / PackFactors.b);
const vec4 UnpackFactors4=vec4(UnpackDownscale / PackFactors.rgb,1.0 / PackFactors.a);
vec4 packDepthToRGBA(const in float v){
if(v<=0.0)
return vec4(0.,0.,0.,0.);
if(v>=1.0)
return vec4(1.,1.,1.,1.);
float vuf;
float af=modf(v*PackFactors.a,vuf);
float bf=modf(vuf*ShiftRight8,vuf);
float gf=modf(vuf*ShiftRight8,vuf);
return vec4(vuf*Inv255,gf*PackUpscale,bf*PackUpscale,af);
}
vec3 packDepthToRGB(const in float v){
if(v<=0.0)
return vec3(0.,0.,0.);
if(v>=1.0)
return vec3(1.,1.,1.);
float vuf;
float bf=modf(v*PackFactors.b,vuf);
float gf=modf(vuf*ShiftRight8,vuf);
return vec3(vuf*Inv255,gf*PackUpscale,bf);
}
vec2 packDepthToRG(const in float v){
if(v<=0.0)
return vec2(0.,0.);
if(v>=1.0)
return vec2(1.,1.);
float vuf;
float gf=modf(v*256.,vuf);
return vec2(vuf*Inv255,gf);
}
float unpackRGBAToDepth(const in vec4 v){
return dot(v,UnpackFactors4);
}
float unpackRGBToDepth(const in vec3 v){
return dot(v,UnpackFactors3);
}
float unpackRGToDepth(const in vec2 v){
return v.r*UnpackFactors2.r + v.g*UnpackFactors2.g;
}
vec4 pack2HalfToRGBA(const in vec2 v){
vec4 r=vec4(v.x,fract(v.x*255.0),v.y,fract(v.y*255.0));
return vec4(r.x - r.y / 255.0,r.y,r.z - r.w / 255.0,r.w);
}
vec2 unpackRGBATo2Half(const in vec4 v){
return vec2(v.x +(v.y / 255.0),v.z +(v.w / 255.0));
}
float viewZToOrthographicDepth(const in float viewZ,const in float near,const in float far){
return(viewZ + near)/(near - far);
}
float orthographicDepthToViewZ(const in float depth,const in float near,const in float far){
#ifdef USE_REVERSED_DEPTH_BUFFER

return depth*(far - near)- far;
#else
return depth*(near - far)- near;
#endif
}
float viewZToPerspectiveDepth(const in float viewZ,const in float near,const in float far){
return((near + viewZ)*far)/((far - near)*viewZ);
}
float perspectiveDepthToViewZ(const in float depth,const in float near,const in float far){

#ifdef USE_REVERSED_DEPTH_BUFFER
return(near*far)/((near - far)*depth - near);
#else
return(near*far)/((far - near)*depth - far);
#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
gl_FragColor.rgb*=gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition=vec4(transformed,1.0);
#ifdef USE_BATCHING
mvPosition=batchingMatrix*mvPosition;
#endif
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition=modelViewMatrix*mvPosition;
gl_Position=projectionMatrix*mvPosition;`,dithering_fragment:`#ifdef DITHERING
gl_FragColor.rgb=dithering(gl_FragColor.rgb);
#endif`,dithering_pars_fragment:`#ifdef DITHERING
vec3 dithering(vec3 color){
float grid_position=rand(gl_FragCoord.xy);
vec3 dither_shift_RGB=vec3(0.25 / 255.0,-0.25 / 255.0,0.25 / 255.0);
dither_shift_RGB=mix(2.0*dither_shift_RGB,-2.0*dither_shift_RGB,grid_position);
return color + dither_shift_RGB;
}
#endif`,roughnessmap_fragment:`float roughnessFactor=roughness;
#ifdef USE_ROUGHNESSMAP
vec4 texelRoughness=texture2D(roughnessMap,vRoughnessMapUv);
roughnessFactor*=texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
varying vec4 vSpotLightCoord[NUM_SPOT_LIGHT_COORDS];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
uniform sampler2D spotLightMap[NUM_SPOT_LIGHT_MAPS];
#endif
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
#define SUN_LIGHT_CASCADES 2
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow sunShadowMap[NUM_SUN_LIGHT_SHADOWS];
#else
uniform sampler2D sunShadowMap[NUM_SUN_LIGHT_SHADOWS];
#endif
uniform mat4 sunShadowMatrix[NUM_SUN_LIGHT_SHADOWS*SUN_LIGHT_CASCADES];
uniform vec4 sunShadowCascade[NUM_SUN_LIGHT_SHADOWS*SUN_LIGHT_CASCADES];
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
struct SunLightShadow{
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SunLightShadow sunLightShadows[NUM_SUN_LIGHT_SHADOWS];
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
#else
uniform sampler2D directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
#endif
varying vec4 vDirectionalShadowCoord[NUM_DIR_LIGHT_SHADOWS];
struct DirectionalLightShadow{
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform DirectionalLightShadow directionalLightShadows[NUM_DIR_LIGHT_SHADOWS];
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform sampler2DShadow spotShadowMap[NUM_SPOT_LIGHT_SHADOWS];
#else
uniform sampler2D spotShadowMap[NUM_SPOT_LIGHT_SHADOWS];
#endif
struct SpotLightShadow{
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SpotLightShadow spotLightShadows[NUM_SPOT_LIGHT_SHADOWS];
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
uniform samplerCubeShadow pointShadowMap[NUM_POINT_LIGHT_SHADOWS];
#elif defined( SHADOWMAP_TYPE_BASIC )
uniform samplerCube pointShadowMap[NUM_POINT_LIGHT_SHADOWS];
#endif
varying vec4 vPointShadowCoord[NUM_POINT_LIGHT_SHADOWS];
struct PointLightShadow{
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
float shadowCameraNear;
float shadowCameraFar;
};
uniform PointLightShadow pointLightShadows[NUM_POINT_LIGHT_SHADOWS];
#endif
#if defined( SHADOWMAP_TYPE_PCF )
float interleavedGradientNoise(vec2 position){
return fract(52.9829189*fract(dot(position,vec2(0.06711056,0.00583715))));
}
vec2 vogelDiskSample(int sampleIndex,int samplesCount,float phi){
const float goldenAngle=2.399963229728653;
float r=sqrt((float(sampleIndex)+ 0.5)/ float(samplesCount));
float theta=float(sampleIndex)*goldenAngle + phi;
return vec2(cos(theta),sin(theta))*r;
}
#endif
#if defined( SHADOWMAP_TYPE_PCF )
float getShadow(sampler2DShadow shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
float shadow=1.0;
shadowCoord.xyz /=shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -=shadowBias;
#else
shadowCoord.z +=shadowBias;
#endif
bool inFrustum=shadowCoord.x>=0.0 && shadowCoord.x<=1.0 && shadowCoord.y>=0.0 && shadowCoord.y<=1.0;
bool frustumTest=inFrustum && shadowCoord.z<=1.0;
if(frustumTest){
vec2 texelSize=vec2(1.0)/ shadowMapSize;
vec2 radius=shadowRadius*texelSize;
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
shadow=(
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(0,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(1,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(2,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(3,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(4,5,phi)*radius,shadowCoord.z))
)*0.2;
}
return mix(1.0,shadow,shadowIntensity);
}
#elif defined( SHADOWMAP_TYPE_VSM )
float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
float shadow=1.0;
shadowCoord.xyz /=shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -=shadowBias;
#else
shadowCoord.z +=shadowBias;
#endif
bool inFrustum=shadowCoord.x>=0.0 && shadowCoord.x<=1.0 && shadowCoord.y>=0.0 && shadowCoord.y<=1.0;
bool frustumTest=inFrustum && shadowCoord.z<=1.0;
if(frustumTest){
vec2 distribution=textureLod(shadowMap,shadowCoord.xy,0.0).rg;
float mean=distribution.x;
float variance=distribution.y*distribution.y;
#ifdef USE_REVERSED_DEPTH_BUFFER
float hard_shadow=step(mean,shadowCoord.z);
#else
float hard_shadow=step(shadowCoord.z,mean);
#endif

if(hard_shadow==1.0){
shadow=1.0;
}else{
variance=max(variance,0.0000001);
float d=shadowCoord.z - mean;
float p_max=variance /(variance + d*d);
p_max=clamp((p_max - 0.3)/ 0.65,0.0,1.0);
shadow=max(hard_shadow,p_max);
}
}
return mix(1.0,shadow,shadowIntensity);
}
#else
float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
float shadow=1.0;
shadowCoord.xyz /=shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -=shadowBias;
#else
shadowCoord.z +=shadowBias;
#endif
bool inFrustum=shadowCoord.x>=0.0 && shadowCoord.x<=1.0 && shadowCoord.y>=0.0 && shadowCoord.y<=1.0;
bool frustumTest=inFrustum && shadowCoord.z<=1.0;
if(frustumTest){
float depth=textureLod(shadowMap,shadowCoord.xy,0.0).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadow=step(depth,shadowCoord.z);
#else
shadow=step(shadowCoord.z,depth);
#endif
}
return mix(1.0,shadow,shadowIntensity);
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
){
vec4 shadowWorldPosition=vec4(vSunShadowWorldPosition.xyz + vSunShadowWorldNormal*sunLightShadow.shadowNormalBias,1.0);
float viewDepth=vSunShadowWorldPosition.w;
int cascadeOffset=shadowIndex*SUN_LIGHT_CASCADES;
float shadow=1.0;
for(int i=SUN_LIGHT_CASCADES - 1;i>=0;i --){
vec4 cascade=sunShadowCascade[cascadeOffset + i];
if(viewDepth>=cascade.x && viewDepth<cascade.y){
float cascadeShadow=getShadow(
shadowMap,
sunLightShadow.shadowMapSize,
sunLightShadow.shadowIntensity,
sunLightShadow.shadowBias,
sunLightShadow.shadowRadius,
sunShadowMatrix[cascadeOffset + i]*shadowWorldPosition
);
shadow=mix(cascadeShadow,shadow,smoothstep(cascade.z,cascade.y,viewDepth));
}
}
return shadow;
}
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
float getPointShadow(samplerCubeShadow shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord,float shadowCameraNear,float shadowCameraFar){
float shadow=1.0;
vec3 lightToPosition=shadowCoord.xyz;
vec3 bd3D=normalize(lightToPosition);
vec3 absVec=abs(lightToPosition);
float viewSpaceZ=max(max(absVec.x,absVec.y),absVec.z);
if(viewSpaceZ - shadowCameraFar<=0.0 && viewSpaceZ - shadowCameraNear>=0.0){
float lightDistance=length(lightToPosition);
float depthRange=shadowCameraFar - shadowCameraNear;
#ifdef USE_REVERSED_DEPTH_BUFFER
float depthA=- shadowCameraNear / depthRange - shadowBias;
float depthB=shadowCameraNear*shadowCameraFar /(depthRange*lightDistance);
#else
float depthA=shadowCameraFar / depthRange + shadowBias;
float depthB=- shadowCameraNear*shadowCameraFar /(depthRange*lightDistance);
#endif
float texelSize=shadowRadius / shadowMapSize.x;
vec3 absDir=abs(bd3D);
vec3 tangent=absDir.x>absDir.z?vec3(0.0,1.0,0.0):vec3(1.0,0.0,0.0);
tangent=normalize(cross(bd3D,tangent));
vec3 bitangent=cross(bd3D,tangent);
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
shadow=0.0;
for(int i=0;i<5;i ++){
vec2 offset=vogelDiskSample(i,5,phi);
vec3 direction=bd3D +(tangent*offset.x + bitangent*offset.y)*texelSize;
vec3 absDirection=abs(direction);
float dp=depthA + depthB / max(max(absDirection.x,absDirection.y),absDirection.z);
shadow +=texture(shadowMap,vec4(direction,dp));
}
shadow*=0.2;
}
return mix(1.0,shadow,shadowIntensity);
}
#elif defined( SHADOWMAP_TYPE_BASIC )
float getPointShadow(samplerCube shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord,float shadowCameraNear,float shadowCameraFar){
float shadow=1.0;
vec3 lightToPosition=shadowCoord.xyz;
vec3 absVec=abs(lightToPosition);
float viewSpaceZ=max(max(absVec.x,absVec.y),absVec.z);
if(viewSpaceZ - shadowCameraFar<=0.0 && viewSpaceZ - shadowCameraNear>=0.0){
float dp=(shadowCameraFar*(viewSpaceZ - shadowCameraNear))/(viewSpaceZ*(shadowCameraFar - shadowCameraNear));
dp +=shadowBias;
vec3 bd3D=normalize(lightToPosition);
float depth=textureLod(shadowMap,bd3D,0.0).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
depth=1.0 - depth;
#endif
shadow=step(dp,depth);
}
return mix(1.0,shadow,shadowIntensity);
}
#endif
#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
uniform mat4 spotLightMatrix[NUM_SPOT_LIGHT_COORDS];
varying vec4 vSpotLightCoord[NUM_SPOT_LIGHT_COORDS];
#endif
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
varying vec4 vDirectionalShadowCoord[NUM_DIR_LIGHT_SHADOWS];
struct DirectionalLightShadow{
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform DirectionalLightShadow directionalLightShadows[NUM_DIR_LIGHT_SHADOWS];
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
struct SpotLightShadow{
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform SpotLightShadow spotLightShadows[NUM_SPOT_LIGHT_SHADOWS];
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
uniform mat4 pointShadowMatrix[NUM_POINT_LIGHT_SHADOWS];
varying vec4 vPointShadowCoord[NUM_POINT_LIGHT_SHADOWS];
struct PointLightShadow{
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
float shadowCameraNear;
float shadowCameraFar;
};
uniform PointLightShadow pointLightShadows[NUM_POINT_LIGHT_SHADOWS];
#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
#ifdef HAS_NORMAL
vec3 shadowWorldNormal=transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
#else
vec3 shadowWorldNormal=vec3(0.0);
#endif
vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
#if NUM_SUN_LIGHT_SHADOWS > 0
vSunShadowWorldPosition=vec4(worldPosition.xyz,- mvPosition.z);
vSunShadowWorldNormal=shadowWorldNormal;
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for(int i=0;i<NUM_DIR_LIGHT_SHADOWS;i ++){
shadowWorldPosition=worldPosition + vec4(shadowWorldNormal*directionalLightShadows[i].shadowNormalBias,0);
vDirectionalShadowCoord[i]=directionalShadowMatrix[i]*shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for(int i=0;i<NUM_POINT_LIGHT_SHADOWS;i ++){
shadowWorldPosition=worldPosition + vec4(shadowWorldNormal*pointLightShadows[i].shadowNormalBias,0);
vPointShadowCoord[i]=pointShadowMatrix[i]*shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
#pragma unroll_loop_start
for(int i=0;i<NUM_SPOT_LIGHT_COORDS;i ++){
shadowWorldPosition=worldPosition;
#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
shadowWorldPosition.xyz +=shadowWorldNormal*spotLightShadows[i].shadowNormalBias;
#endif
vSpotLightCoord[i]=spotLightMatrix[i]*shadowWorldPosition;
}
#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask(){
float shadow=1.0;
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_SUN_LIGHT_SHADOWS;i ++){
sunLight=sunLightShadows[i];
shadow*=receiveShadow?getSunShadow(sunShadowMap[i],sunLight,UNROLLED_LOOP_INDEX):1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_DIR_LIGHT_SHADOWS;i ++){
directionalLight=directionalLightShadows[i];
shadow*=receiveShadow?getShadow(directionalShadowMap[i],directionalLight.shadowMapSize,directionalLight.shadowIntensity,directionalLight.shadowBias,directionalLight.shadowRadius,vDirectionalShadowCoord[i]):1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
SpotLightShadow spotLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_SPOT_LIGHT_SHADOWS;i ++){
spotLight=spotLightShadows[i];
shadow*=receiveShadow?getShadow(spotShadowMap[i],spotLight.shadowMapSize,spotLight.shadowIntensity,spotLight.shadowBias,spotLight.shadowRadius,vSpotLightCoord[i]):1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
PointLightShadow pointLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_POINT_LIGHT_SHADOWS;i ++){
pointLight=pointLightShadows[i];
shadow*=receiveShadow?getPointShadow(pointShadowMap[i],pointLight.shadowMapSize,pointLight.shadowIntensity,pointLight.shadowBias,pointLight.shadowRadius,vPointShadowCoord[i],pointLight.shadowCameraNear,pointLight.shadowCameraFar):1.0;
}
#pragma unroll_loop_end
#endif
#endif
return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
mat4 boneMatX=getBoneMatrix(skinIndex.x);
mat4 boneMatY=getBoneMatrix(skinIndex.y);
mat4 boneMatZ=getBoneMatrix(skinIndex.z);
mat4 boneMatW=getBoneMatrix(skinIndex.w);
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
uniform mat4 bindMatrix;
uniform mat4 bindMatrixInverse;
uniform highp sampler2D boneTexture;
mat4 getBoneMatrix(const in float i){
int size=textureSize(boneTexture,0).x;
int j=int(i)*4;
int x=j % size;
int y=j / size;
vec4 v1=texelFetch(boneTexture,ivec2(x,y),0);
vec4 v2=texelFetch(boneTexture,ivec2(x + 1,y),0);
vec4 v3=texelFetch(boneTexture,ivec2(x + 2,y),0);
vec4 v4=texelFetch(boneTexture,ivec2(x + 3,y),0);
return mat4(v1,v2,v3,v4);
}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
vec4 skinVertex=bindMatrix*vec4(transformed,1.0);
vec4 skinned=vec4(0.0);
skinned +=boneMatX*skinVertex*skinWeight.x;
skinned +=boneMatY*skinVertex*skinWeight.y;
skinned +=boneMatZ*skinVertex*skinWeight.z;
skinned +=boneMatW*skinVertex*skinWeight.w;
transformed=(bindMatrixInverse*skinned).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
mat4 skinMatrix=mat4(0.0);
skinMatrix +=skinWeight.x*boneMatX;
skinMatrix +=skinWeight.y*boneMatY;
skinMatrix +=skinWeight.z*boneMatZ;
skinMatrix +=skinWeight.w*boneMatW;
skinMatrix=bindMatrixInverse*skinMatrix*bindMatrix;
objectNormal=vec4(skinMatrix*vec4(objectNormal,0.0)).xyz;
#ifdef USE_TANGENT
objectTangent=vec4(skinMatrix*vec4(objectTangent,0.0)).xyz;
#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
vec4 texelSpecular=texture2D(specularMap,vSpecularMapUv);
specularStrength=texelSpecular.r;
#else
specularStrength=1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
gl_FragColor.rgb=toneMapping(gl_FragColor.rgb);
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping(vec3 color){
return saturate(toneMappingExposure*color);
}
vec3 ReinhardToneMapping(vec3 color){
color*=toneMappingExposure;
return saturate(color /(vec3(1.0)+ color));
}
vec3 CineonToneMapping(vec3 color){
color*=toneMappingExposure;
color=max(vec3(0.0),color - 0.004);
return pow((color*(6.2*color + 0.5))/(color*(6.2*color + 1.7)+ 0.06),vec3(2.2));
}
vec3 RRTAndODTFit(vec3 v){
vec3 a=v*(v + 0.0245786)- 0.000090537;
vec3 b=v*(0.983729*v + 0.4329510)+ 0.238081;
return a / b;
}
vec3 ACESFilmicToneMapping(vec3 color){
const mat3 ACESInputMat=mat3(
vec3(0.59719,0.07600,0.02840),		vec3(0.35458,0.90834,0.13383),
vec3(0.04823,0.01566,0.83777)
);
const mat3 ACESOutputMat=mat3(
vec3(1.60475,-0.10208,-0.00327),		vec3(-0.53108,1.10813,-0.07276),
vec3(-0.07367,-0.00605,1.07602)
);
color*=toneMappingExposure / 0.6;
color=ACESInputMat*color;
color=RRTAndODTFit(color);
color=ACESOutputMat*color;
return saturate(color);
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB=mat3(
vec3(1.6605,- 0.1246,- 0.0182),
vec3(- 0.5876,1.1329,- 0.1006),
vec3(- 0.0728,- 0.0083,1.1187)
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020=mat3(
vec3(0.6274,0.0691,0.0164),
vec3(0.3293,0.9195,0.0880),
vec3(0.0433,0.0113,0.8956)
);
vec3 agxDefaultContrastApprox(vec3 x){
vec3 x2=x*x;
vec3 x4=x2*x2;
return + 15.5*x4*x2
- 40.14*x4*x
+ 31.96*x4
- 6.868*x2*x
+ 0.4298*x2
+ 0.1191*x
- 0.00232;
}
vec3 AgXToneMapping(vec3 color){
const mat3 AgXInsetMatrix=mat3(
vec3(0.856627153315983,0.137318972929847,0.11189821299995),
vec3(0.0951212405381588,0.761241990602591,0.0767994186031903),
vec3(0.0482516061458583,0.101439036467562,0.811302368396859)
);
const mat3 AgXOutsetMatrix=mat3(
vec3(1.1271005818144368,- 0.1413297634984383,- 0.14132976349843826),
vec3(- 0.11060664309660323,1.157823702216272,- 0.11060664309660294),
vec3(- 0.016493938717834573,- 0.016493938717834257,1.2519364065950405)
);
const float AgxMinEv=- 12.47393;	const float AgxMaxEv=4.026069;
color*=toneMappingExposure;
color=LINEAR_SRGB_TO_LINEAR_REC2020*color;
color=AgXInsetMatrix*color;
color=max(color,1e-10);	color=log2(color);
color=(color - AgxMinEv)/(AgxMaxEv - AgxMinEv);
color=clamp(color,0.0,1.0);
color=agxDefaultContrastApprox(color);
color=AgXOutsetMatrix*color;
color=pow(max(vec3(0.0),color),vec3(2.2));
color=LINEAR_REC2020_TO_LINEAR_SRGB*color;
color=clamp(color,0.0,1.0);
return color;
}
vec3 NeutralToneMapping(vec3 color){
const float StartCompression=0.8 - 0.04;
const float Desaturation=0.15;
color*=toneMappingExposure;
float x=min(color.r,min(color.g,color.b));
float offset=x<0.08?x - 6.25*x*x:0.04;
color -=offset;
float peak=max(color.r,max(color.g,color.b));
if(peak<StartCompression)return color;
float d=1. - StartCompression;
float newPeak=1. - d*d /(peak + d - StartCompression);
color*=newPeak / peak;
float g=1. - 1. /(Desaturation*(peak - newPeak)+ 1.);
return mix(color,vec3(newPeak),g);
}
vec3 CustomToneMapping(vec3 color){return color;}`,transmission_fragment:`#ifdef USE_TRANSMISSION
material.transmission=transmission;
material.transmissionAlpha=1.0;
material.thickness=thickness;
material.attenuationDistance=attenuationDistance;
material.attenuationColor=attenuationColor;
#ifdef USE_TRANSMISSIONMAP
material.transmission*=texture2D(transmissionMap,vTransmissionMapUv).r;
#endif
#ifdef USE_THICKNESSMAP
material.thickness*=texture2D(thicknessMap,vThicknessMapUv).g;
#endif
vec3 pos=vWorldPosition;
vec3 v=normalize(cameraPosition - pos);
vec3 n=transformNormalByInverseViewMatrix(normal,viewMatrix);
vec4 transmitted=getIBLVolumeRefraction(
n,v,material.roughness,material.diffuseContribution,material.specularColorBlended,material.specularF90,
pos,modelMatrix,viewMatrix,projectionMatrix,material.dispersion,material.ior,material.thickness,
material.attenuationColor,material.attenuationDistance);
material.transmissionAlpha=mix(material.transmissionAlpha,transmitted.a,material.transmission);
totalDiffuse=mix(totalDiffuse,transmitted.rgb,material.transmission);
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
float w0(float a){
return(1.0 / 6.0)*(a*(a*(- a + 3.0)- 3.0)+ 1.0);
}
float w1(float a){
return(1.0 / 6.0)*(a*a*(3.0*a - 6.0)+ 4.0);
}
float w2(float a){
return(1.0 / 6.0)*(a*(a*(- 3.0*a + 3.0)+ 3.0)+ 1.0);
}
float w3(float a){
return(1.0 / 6.0)*(a*a*a);
}
float g0(float a){
return w0(a)+ w1(a);
}
float g1(float a){
return w2(a)+ w3(a);
}
float h0(float a){
return - 1.0 + w1(a)/(w0(a)+ w1(a));
}
float h1(float a){
return 1.0 + w3(a)/(w2(a)+ w3(a));
}
vec4 bicubic(sampler2D tex,vec2 uv,vec4 texelSize,float lod){
uv=uv*texelSize.zw + 0.5;
vec2 iuv=floor(uv);
vec2 fuv=fract(uv);
float g0x=g0(fuv.x);
float g1x=g1(fuv.x);
float h0x=h0(fuv.x);
float h1x=h1(fuv.x);
float h0y=h0(fuv.y);
float h1y=h1(fuv.y);
vec2 p0=(vec2(iuv.x + h0x,iuv.y + h0y)- 0.5)*texelSize.xy;
vec2 p1=(vec2(iuv.x + h1x,iuv.y + h0y)- 0.5)*texelSize.xy;
vec2 p2=(vec2(iuv.x + h0x,iuv.y + h1y)- 0.5)*texelSize.xy;
vec2 p3=(vec2(iuv.x + h1x,iuv.y + h1y)- 0.5)*texelSize.xy;
return g0(fuv.y)*(g0x*textureLod(tex,p0,lod)+ g1x*textureLod(tex,p1,lod))+
g1(fuv.y)*(g0x*textureLod(tex,p2,lod)+ g1x*textureLod(tex,p3,lod));
}
vec4 textureBicubic(sampler2D sampler,vec2 uv,float lod){
vec2 fLodSize=vec2(textureSize(sampler,int(lod)));
vec2 cLodSize=vec2(textureSize(sampler,int(lod + 1.0)));
vec2 fLodSizeInv=1.0 / fLodSize;
vec2 cLodSizeInv=1.0 / cLodSize;
vec4 fSample=bicubic(sampler,uv,vec4(fLodSizeInv,fLodSize),floor(lod));
vec4 cSample=bicubic(sampler,uv,vec4(cLodSizeInv,cLodSize),ceil(lod));
return mix(fSample,cSample,fract(lod));
}
vec3 getVolumeTransmissionRay(const in vec3 n,const in vec3 v,const in float thickness,const in float ior,const in mat4 modelMatrix){
vec3 refractionVector=refract(- v,normalize(n),1.0 / ior);
vec3 modelScale;
modelScale.x=length(vec3(modelMatrix[0].xyz));
modelScale.y=length(vec3(modelMatrix[1].xyz));
modelScale.z=length(vec3(modelMatrix[2].xyz));
return normalize(refractionVector)*thickness*modelScale;
}
float applyIorToRoughness(const in float roughness,const in float ior){
return roughness*clamp(ior*2.0 - 2.0,0.0,1.0);
}
vec4 getTransmissionSample(const in vec2 fragCoord,const in float roughness,const in float ior){
float lod=log2(transmissionSamplerSize.x)*applyIorToRoughness(roughness,ior);
return textureBicubic(transmissionSamplerMap,fragCoord.xy,lod);
}
vec3 volumeAttenuation(const in float transmissionDistance,const in vec3 attenuationColor,const in float attenuationDistance){
if(isinf(attenuationDistance)){
return vec3(1.0);
}else{
vec3 attenuationCoefficient=-log(attenuationColor)/ attenuationDistance;
vec3 transmittance=exp(- attenuationCoefficient*transmissionDistance);			return transmittance;
}
}
vec4 getIBLVolumeRefraction(const in vec3 n,const in vec3 v,const in float roughness,const in vec3 diffuseColor,
const in vec3 specularColor,const in float specularF90,const in vec3 position,const in mat4 modelMatrix,
const in mat4 viewMatrix,const in mat4 projMatrix,const in float dispersion,const in float ior,const in float thickness,
const in vec3 attenuationColor,const in float attenuationDistance){
vec4 transmittedLight;
vec3 transmittance;
#ifdef USE_DISPERSION
float halfSpread=(ior - 1.0)*0.025*dispersion;
vec3 iors=vec3(ior - halfSpread,ior,ior + halfSpread);
for(int i=0;i<3;i ++){
vec3 transmissionRay=getVolumeTransmissionRay(n,v,thickness,iors[i],modelMatrix);
vec3 refractedRayExit=position + transmissionRay;
vec4 ndcPos=projMatrix*viewMatrix*vec4(refractedRayExit,1.0);
vec2 refractionCoords=ndcPos.xy / ndcPos.w;
refractionCoords +=1.0;
refractionCoords /=2.0;
vec4 transmissionSample=getTransmissionSample(refractionCoords,roughness,iors[i]);
transmittedLight[i]=transmissionSample[i];
transmittedLight.a +=transmissionSample.a;
transmittance[i]=diffuseColor[i]*volumeAttenuation(length(transmissionRay),attenuationColor,attenuationDistance)[i];
}
transmittedLight.a /=3.0;
#else
vec3 transmissionRay=getVolumeTransmissionRay(n,v,thickness,ior,modelMatrix);
vec3 refractedRayExit=position + transmissionRay;
vec4 ndcPos=projMatrix*viewMatrix*vec4(refractedRayExit,1.0);
vec2 refractionCoords=ndcPos.xy / ndcPos.w;
refractionCoords +=1.0;
refractionCoords /=2.0;
transmittedLight=getTransmissionSample(refractionCoords,roughness,ior);
transmittance=diffuseColor*volumeAttenuation(length(transmissionRay),attenuationColor,attenuationDistance);
#endif
vec3 attenuatedColor=transmittance*transmittedLight.rgb;
vec3 F=EnvironmentBRDF(n,v,specularColor,specularF90,roughness);
float transmittanceFactor=(transmittance.r + transmittance.g + transmittance.b)/ 3.0;
return vec4((1.0 - F)*attenuatedColor,1.0 -(1.0 - transmittedLight.a)*transmittanceFactor);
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
uniform mat3 diffuseRoughnessMapTransform;
varying vec2 vDiffuseRoughnessMapUv;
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
vUv=vec3(uv,1).xy;
#endif
#ifdef USE_MAP
vMapUv=(mapTransform*vec3(MAP_UV,1)).xy;
#endif
#ifdef USE_ALPHAMAP
vAlphaMapUv=(alphaMapTransform*vec3(ALPHAMAP_UV,1)).xy;
#endif
#ifdef USE_LIGHTMAP
vLightMapUv=(lightMapTransform*vec3(LIGHTMAP_UV,1)).xy;
#endif
#ifdef USE_AOMAP
vAoMapUv=(aoMapTransform*vec3(AOMAP_UV,1)).xy;
#endif
#ifdef USE_BUMPMAP
vBumpMapUv=(bumpMapTransform*vec3(BUMPMAP_UV,1)).xy;
#endif
#ifdef USE_NORMALMAP
vNormalMapUv=(normalMapTransform*vec3(NORMALMAP_UV,1)).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
vDisplacementMapUv=(displacementMapTransform*vec3(DISPLACEMENTMAP_UV,1)).xy;
#endif
#ifdef USE_EMISSIVEMAP
vEmissiveMapUv=(emissiveMapTransform*vec3(EMISSIVEMAP_UV,1)).xy;
#endif
#ifdef USE_METALNESSMAP
vMetalnessMapUv=(metalnessMapTransform*vec3(METALNESSMAP_UV,1)).xy;
#endif
#ifdef USE_ROUGHNESSMAP
vRoughnessMapUv=(roughnessMapTransform*vec3(ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
vDiffuseRoughnessMapUv=(diffuseRoughnessMapTransform*vec3(DIFFUSE_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_ANISOTROPYMAP
vAnisotropyMapUv=(anisotropyMapTransform*vec3(ANISOTROPYMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOATMAP
vClearcoatMapUv=(clearcoatMapTransform*vec3(CLEARCOATMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
vClearcoatNormalMapUv=(clearcoatNormalMapTransform*vec3(CLEARCOAT_NORMALMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
vClearcoatRoughnessMapUv=(clearcoatRoughnessMapTransform*vec3(CLEARCOAT_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
vIridescenceMapUv=(iridescenceMapTransform*vec3(IRIDESCENCEMAP_UV,1)).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
vIridescenceThicknessMapUv=(iridescenceThicknessMapTransform*vec3(IRIDESCENCE_THICKNESSMAP_UV,1)).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
vSheenColorMapUv=(sheenColorMapTransform*vec3(SHEEN_COLORMAP_UV,1)).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
vSheenRoughnessMapUv=(sheenRoughnessMapTransform*vec3(SHEEN_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULARMAP
vSpecularMapUv=(specularMapTransform*vec3(SPECULARMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
vSpecularColorMapUv=(specularColorMapTransform*vec3(SPECULAR_COLORMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
vSpecularIntensityMapUv=(specularIntensityMapTransform*vec3(SPECULAR_INTENSITYMAP_UV,1)).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
vTransmissionMapUv=(transmissionMapTransform*vec3(TRANSMISSIONMAP_UV,1)).xy;
#endif
#ifdef USE_THICKNESSMAP
vThicknessMapUv=(thicknessMapTransform*vec3(THICKNESSMAP_UV,1)).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition=vec4(transformed,1.0);
#ifdef USE_BATCHING
worldPosition=batchingMatrix*worldPosition;
#endif
#ifdef USE_INSTANCING
worldPosition=instanceMatrix*worldPosition;
#endif
worldPosition=modelMatrix*worldPosition;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`},hs=class extends ne{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
`},r=new st(5,5,5),i=new yn({name:`CubemapFromEquirect`,uniforms:lt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new I(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=w),new c(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gs=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new c(1,10,null),this._boxMesh=new I(new st(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bs(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ys(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bs(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ys(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _s(e,t,n){return new hs(e,{minFilter:re,generateMipmaps:t,type:da,colorSpace:ut,depthBuffer:n})}function vs(e,t,n){return new yn({name:e,uniforms:t,vertexShader:W.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ys(e){return vs(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

varying vec3 vWorldDirection;

uniform sampler2D envMap;

#include <common>

void main() {


vec3 direction = normalize( vWorldDirection );
vec3 dx = dFdx( direction ) * 0.25;
vec3 dy = dFdy( direction ) * 0.25;

vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
gl_FragColor = vec4( color * 0.25, 1.0 );

}
`)}function bs(e){return vs(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

varying vec3 vWorldDirection;

uniform samplerCube envMap;
uniform float flipEnvMap;

void main() {

gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

}
`)}var xs=256,Ss=256,Cs=512,ws=class{constructor(e){this._cubeMapGenerator=new gs(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ee(6/i),16),xs),o=Math.min(2*a,Ss),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_s(a,!1,!1),n.texture.minFilter=w);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vs(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

#include <common>

uniform samplerCube envMap;
uniform float falloff;
uniform float level;
uniform int sourceSize;
uniform int radius;

varying vec3 vWorldDirection;



vec3 sampleSource( vec3 tap ) {

vec3 a = abs( tap );

float m = max( a.x, max( a.y, a.z ) );

return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

}

void main() {

vec3 direction = normalize( vWorldDirection );
float spacing = 2.0 / float( sourceSize );
vec3 color = vec3( 0.0 );
float weightSum = 0.0;

if ( radius > 0 ) {

vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
vec3 tangent = normalize( cross( up, direction ) );
vec3 bitangent = cross( direction, tangent );



int radius2 = radius * radius;

for ( int i = - radius; i <= radius; i ++ ) {

int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
float ox = float( i ) * spacing;
vec3 row = direction + ox * tangent;

for ( int j = 0; j <= jMax; j ++ ) {

float oy = float( j ) * spacing;
float r2 = ox * ox + oy * oy;
float theta = atan( sqrt( r2 ) );
float invR = inversesqrt( 1.0 + r2 );
float weight = exp( falloff * theta * theta ) * invR * invR * invR;
vec3 dy = oy * bitangent;

color += weight * sampleSource( row + dy );
weightSum += weight;


if ( j > 0 ) {

color += weight * sampleSource( row - dy );
weightSum += weight;

}

}

}

} else {


for ( int axis = 0; axis < 3; axis ++ ) {

for ( int y = 0; y < sourceSize; y ++ ) {

for ( int x = 0; x < sourceSize; x ++ ) {

vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
float r2 = dot( d, d );
float solidAngle = inversesqrt( r2 * r2 * r2 );
float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
float weight = exp( falloff * theta * theta ) * solidAngle;

color += weight * textureLod( envMap, d, level ).rgb;
weightSum += weight;

theta = PI - theta;
weight = exp( falloff * theta * theta ) * solidAngle;

color += weight * textureLod( envMap, - d, level ).rgb;
weightSum += weight;

}

}

}

}

gl_FragColor = vec4( color / weightSum, 1.0 );

}
`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ee(n),Ss),Cs);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_s(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new j}},envmap:{envMap:{value:null},envMapRotation:{value:new j},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new j}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new j}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new j},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new j},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new j},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new j}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new j}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new j}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0},uvTransform:{value:new j}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}}},Ts={basic:{uniforms:ue([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:ue([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:ue([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:ue([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:ue([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new q(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:ue([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:ue([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:ue([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:ue([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:ue([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:ue([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new j},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new j}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distance:{uniforms:ue([G.common,G.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distance_vert,fragmentShader:W.distance_frag},shadow:{uniforms:ue([G.lights,G.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};Ts.physical={uniforms:ue([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new j},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new j},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new j},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new j},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new j},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new j},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new j},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new j},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new j},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new j},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new j},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new j},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new j}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var Es={r:0,b:0,g:0},ec=new F,tc=new j;tc.set(-1,0,0,0,1,0,0,0,1);function nc(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ws(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Es,xt(e)),n.buffers.color.setClear(Es.r,Es.g,Es.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new I(new st(1,1,1),new yn({name:`BackgroundCubeMaterial`,uniforms:lt(Ts.backgroundCube.uniforms),vertexShader:Ts.backgroundCube.vertexShader,fragmentShader:Ts.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ec.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tc),l.material.toneMapped=ie.getTransfer(i.colorSpace)!==li,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new I(new dn(2,2),new yn({name:`BackgroundMaterial`,uniforms:lt(Ts.background.uniforms),vertexShader:Ts.background.vertexShader,fragmentShader:Ts.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ie.getTransfer(i.colorSpace)!==li,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function rc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ic(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ac(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(oe(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&oe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&oe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function oc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fr,s=new j,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sc=256,cc=3,lc=20,uc=256,dc=16,fc=3,pc=new M,mc=new q,hc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gs(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pc}=i,s=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=s.autoClear,f=s.autoClearColor,p=s.autoClearDepth,m=s.autoClearStencil,h=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,h===null&&(e.background=s.getClearColor(mc));let g=new c(n,r,u);return g.position.copy(o),g.update(s,e),s.autoClear=d,s.autoClearColor=f,s.autoClearDepth=p,s.autoClearStencil=m,e.background=h,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sc,ee(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_s(e,!1,!1),n=Math.log2(e)-cc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_s(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

#define GGX_SAMPLES ${uc}u

varying vec3 vWorldDirection;

uniform samplerCube envMap;
uniform float roughness;
uniform float lodBias;

#include <common>


float radicalInverse_VdC( uint bits ) {

bits = ( bits << 16u ) | ( bits >> 16u );
bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

}


vec2 hammersley( uint i, uint N ) {

return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

}

void main() {

vec3 N = normalize( vWorldDirection );


if ( roughness < 0.001 ) {

gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
return;

}

float alpha = roughness * roughness;
float alpha2 = alpha * alpha;


vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
vec3 tangent = normalize( cross( up, N ) );
vec3 bitangent = cross( N, tangent );

vec3 prefilteredColor = vec3( 0.0 );
float totalWeight = 0.0;

for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

vec2 Xi = hammersley( i, GGX_SAMPLES );


float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

if ( NdotL > 0.0 ) {

float phi = 2.0 * PI * Xi.y;
float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;



float d = alpha2 * invQ;
float lod = max( log2( d ) + lodBias, 0.0 );


prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
totalWeight += NdotL;

}

}

gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

}
`),this._integrationMaterial=vs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dc}},`

varying vec3 vWorldDirection;

uniform samplerCube envMap;
uniform float roughness;
uniform float sourceLod;
uniform int sourceSize;

void main() {

vec3 N = normalize( vWorldDirection );

float alpha = roughness * roughness;
float alpha2 = alpha * alpha;

float texelSize = 2.0 / float( sourceSize );

vec3 prefilteredColor = vec3( 0.0 );
float totalWeight = 0.0;


for ( int face = 0; face < 3; face ++ ) {

for ( int y = 0; y < sourceSize; y ++ ) {

for ( int x = 0; x < sourceSize; x ++ ) {

vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
float NdotL = dot( N, texelDirection );
texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
NdotL = abs( NdotL ) * invDistance;



float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
totalWeight += weight;

}

}

}

gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

}
`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-fc)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(uc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

#define SAMPLES ${lc}
#define GOLDEN_ANGLE 2.39996322973

varying vec3 vWorldDirection;

uniform samplerCube envMap;
uniform float sigma;

#include <common>

void main() {

vec3 outputDirection = normalize( vWorldDirection );

vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
vec3 tangent = normalize( cross( up, outputDirection ) );
vec3 bitangent = cross( outputDirection, tangent );


float thetaMax = min( 3.0 * sigma, PI );
float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

vec3 accumColor = vec3( 0.0 );
float accumWeight = 0.0;

for ( int i = 0; i < SAMPLES; i ++ ) {


float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
float phi = float( i ) * GOLDEN_ANGLE;

vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;


float weight = sin( theta ) / theta;

accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
accumWeight += weight;

}

gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

}
`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function gc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new hc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new hs(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _c(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ft:xr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function yc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:_t(`WebGLInfo: Unknown draw mode:`,r)}}}}function xc(e,t,n){let r=new WeakMap,i=new tt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pn(h,p,m,u);g.type=ca,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new ve(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Sc(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Cc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wc(e,t,n,r,i,a){let o=new ne(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new s;d.setAttribute(`position`,new un([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new un([0,2,0,0,2,0],2));let f=new ae({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
}`,depthTest:!1,depthWrite:!1}),p=new I(d,f),m=new ea(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&c===null&&(c=new ne(t,n,{type:da,depthBuffer:!1,stencilBuffer:!1}),l=new ne(t,n,{type:da,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new Tr(t,n),a===!0&&(u.format=bn,u.type=b)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},ie.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Cc[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var Tc=new vr,Ec=new Tr(1,1),el=new tr(1),tl=new pn,nl=new _r,rl=new na,il=[],al=[],ol=new Float32Array(16),sl=new Float32Array(9),cl=new Float32Array(4);function ll(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=il[i];if(a===void 0&&(a=new Float32Array(i),il[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ul(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fl(e,t){let n=al[t];n===void 0&&(n=new Int32Array(t),al[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ul(n,t))return;e.uniform2fv(this.addr,t),dl(n,t)}}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ul(n,t))return;e.uniform3fv(this.addr,t),dl(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ul(n,t))return;e.uniform4fv(this.addr,t),dl(n,t)}}function _l(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ul(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dl(n,t)}else{if(ul(n,r))return;cl.set(r),e.uniformMatrix2fv(this.addr,!1,cl),dl(n,r)}}function vl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ul(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dl(n,t)}else{if(ul(n,r))return;sl.set(r),e.uniformMatrix3fv(this.addr,!1,sl),dl(n,r)}}function yl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ul(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dl(n,t)}else{if(ul(n,r))return;ol.set(r),e.uniformMatrix4fv(this.addr,!1,ol),dl(n,r)}}function bl(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ul(n,t))return;e.uniform2iv(this.addr,t),dl(n,t)}}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ul(n,t))return;e.uniform3iv(this.addr,t),dl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ul(n,t))return;e.uniform4iv(this.addr,t),dl(n,t)}}function wl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ul(n,t))return;e.uniform2uiv(this.addr,t),dl(n,t)}}function El(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ul(n,t))return;e.uniform3uiv(this.addr,t),dl(n,t)}}function eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ul(n,t))return;e.uniform4uiv(this.addr,t),dl(n,t)}}function tu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function nu(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?tu(Ec):Tc,n.setTexture2D(t||a,i)}function ru(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||nl,i)}function iu(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?tu(el):rl,n.setTextureCube(t||a,i)}function au(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tl,i)}function ou(e,t){e.uniform1fv(this.addr,t)}function su(e,t){let n=ll(t,this.size,2);e.uniform2fv(this.addr,n)}function cu(e,t){let n=ll(t,this.size,3);e.uniform3fv(this.addr,n)}function lu(e,t){let n=ll(t,this.size,4);e.uniform4fv(this.addr,n)}function uu(e,t){let n=ll(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function du(e,t){let n=ll(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fu(e,t){let n=ll(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pu(e,t){e.uniform1iv(this.addr,t)}function mu(e,t){e.uniform2iv(this.addr,t)}function hu(e,t){e.uniform3iv(this.addr,t)}function gu(e,t){e.uniform4iv(this.addr,t)}function _u(e,t){e.uniform1uiv(this.addr,t)}function vu(e,t){e.uniform2uiv(this.addr,t)}function yu(e,t){e.uniform3uiv(this.addr,t)}function bu(e,t){e.uniform4uiv(this.addr,t)}function xu(e,t,n){let r=this.cache,i=t.length,a=fl(n,i),o;ul(r,a)||(e.uniform1iv(this.addr,a),dl(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?tu(Ec):Tc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Su(e,t,n){let r=this.cache,i=t.length,a=fl(n,i);ul(r,a)||(e.uniform1iv(this.addr,a),dl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||nl,a[e])}function Cu(e,t,n){let r=this.cache,i=t.length,a=fl(n,i),o;ul(r,a)||(e.uniform1iv(this.addr,a),dl(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?tu(el):rl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function wu(e,t,n){let r=this.cache,i=t.length,a=fl(n,i);ul(r,a)||(e.uniform1iv(this.addr,a),dl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tl,a[e])}var Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return pl;case 35664:return ml;case 35665:return hl;case 35666:return gl;case 35674:return _l;case 35675:return vl;case 35676:return yl;case 5124:case 35670:return bl;case 35667:case 35671:return xl;case 35668:case 35672:return Sl;case 35669:case 35673:return Cl;case 5125:return wl;case 36294:return Tl;case 36295:return El;case 36296:return eu;case 35678:case 36198:case 36298:case 36306:case 35682:return nu;case 35679:case 36299:case 36307:return ru;case 35680:case 36300:case 36308:case 36293:return iu;case 36289:case 36303:case 36311:case 36292:return au}}(t.type)}},Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ou;case 35664:return su;case 35665:return cu;case 35666:return lu;case 35674:return uu;case 35675:return du;case 35676:return fu;case 5124:case 35670:return pu;case 35667:case 35671:return mu;case 35668:case 35672:return hu;case 35669:case 35673:return gu;case 5125:return _u;case 36294:return vu;case 36295:return yu;case 36296:return bu;case 35678:case 36198:case 36298:case 36306:case 35682:return xu;case 35679:case 36299:case 36307:return Su;case 35680:case 36300:case 36308:case 36293:return Cu;case 36289:case 36303:case 36311:case 36292:return wu}}(t.type)}},ed=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},td=/(\w+)(\])?(\[|\.)?/g;function nd(e,t){e.seq.push(t),e.map[t.id]=t}function rd(e,t,n){let r=e.name,i=r.length;for(td.lastIndex=0;;){let a=td.exec(r),o=td.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nd(n,l===void 0?new Tu(s,e,t):new Eu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ed(s),nd(n,e)),n=e}}}var id=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rd(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ad(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var od=37297,sd=0,cd=new j;function ld(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ud={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},dd=new M;function fd(e){return e!==``}function pd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hd=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(e){return e.replace(hd,_d)}function _d(e,t){let n=W[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gd(n)}var vd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(e){return e.replace(vd,bd)}function bd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Sd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Cd={302:`ENVMAP_MODE_REFRACTION`},wd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Td(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Sd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Cd[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:wd[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fd).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fd).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fd).join(`
`)).length>0&&(g+=`
`)):(h=[xd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fd).join(`
`),g=[xd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ud[t];return n===void 0?(oe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,function(e,t){let n=function(e){ie._getMatrix(cd,ie.workingColorSpace,e);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(e)){case ba:return[t,`LinearTransferOETF`];case li:return[t,`sRGBTransferOETF`];default:return oe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ie.getLuminanceCoefficients(dd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dd.x.toFixed(4)}, ${dd.y.toFixed(4)}, ${dd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fd).join(`
`)),o=gd(o),o=pd(o,n),o=md(o,n),s=gd(s),s=pd(s,n),s=md(s,n),o=yd(o),s=yd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ad(i,i.VERTEX_SHADER,v),x=ad(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ld(i,b,`vertex`),n=ld(i,x,`fragment`);_t(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):oe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new id(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,od)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sd++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ed=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tf(e),t.set(e,n)),n}},tf=class{constructor(e){this.id=Ed++,this.code=e,this.usedTimes=0}};function nf(e,t,n,r,i,a){let o=new br,s=new ef,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,p,h){var g;let _=u.fog,v=p.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&oe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ts[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=p.isInstancedMesh===!0,ne=p.isBatchedMesh===!0,re=!!i.map,ae=!!i.matcap,se=!!x,ce=se&&x.isPMREMTexture===!0,le=!!i.aoMap,ue=!!i.lightMap,de=!!i.bumpMap&&i.wireframe===!1,fe=!!i.normalMap,pe=!!i.displacementMap,me=!!i.emissiveMap,he=!!i.metalnessMap,ge=!!i.roughnessMap,_e=i.anisotropy>0,ve=i.clearcoat>0,ye=i.diffuseRoughness>0,be=i.dispersion>0,xe=i.retroreflectivity>0,M=i.iridescence>0,Se=i.sheen>0,Ce=i.transmission>0,we=_e&&!!i.anisotropyMap,Te=ve&&!!i.clearcoatMap,Ee=ve&&!!i.clearcoatNormalMap,et=ve&&!!i.clearcoatRoughnessMap,tt=ye&&!!i.diffuseRoughnessMap,nt=M&&!!i.iridescenceMap,rt=M&&!!i.iridescenceThicknessMap,it=Se&&!!i.sheenColorMap,at=Se&&!!i.sheenRoughnessMap,ot=!!i.specularMap,st=!!i.specularColorMap,ct=!!i.specularIntensityMap,lt=Ce&&!!i.transmissionMap,ut=Ce&&!!i.thicknessMap,dt=!!i.gradientMap,ft=!!i.alphaMap,N=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ht=e.toneMapping);let P=ce?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ne,batchingColor:ne&&p._colorsTexture!==null,instancing:te,instancingColor:te&&p.instanceColor!==null,instancingMorph:te&&p.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ae,envMap:se,envMapMode:se&&x.mapping,envMapPMREM:ce,envMapMaxLod:ce?P.length-1:null,envMapSize:ce?P[0].width:null,aoMap:le,lightMap:ue,bumpMap:de,normalMap:fe,displacementMap:pe,emissiveMap:me,normalMapObjectSpace:fe&&i.normalMapType===1,normalMapTangentSpace:fe&&i.normalMapType===0,packedNormalMap:fe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:he,roughnessMap:ge,anisotropy:_e,anisotropyMap:we,clearcoat:ve,clearcoatMap:Te,clearcoatNormalMap:Ee,clearcoatRoughnessMap:et,diffuseRoughness:ye,diffuseRoughnessMap:tt,dispersion:be,retroreflection:xe,iridescence:M,iridescenceMap:nt,iridescenceThicknessMap:rt,sheen:Se,sheenColorMap:it,sheenRoughnessMap:at,specularMap:ot,specularColorMap:st,specularIntensityMap:ct,transmission:Ce,transmissionMap:lt,thicknessMap:ut,gradientMap:dt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ft,alphaTest:N,alphaHash:pt,combine:i.combine,mapUv:re&&m(i.map.channel),aoMapUv:le&&m(i.aoMap.channel),lightMapUv:ue&&m(i.lightMap.channel),bumpMapUv:de&&m(i.bumpMap.channel),normalMapUv:fe&&m(i.normalMap.channel),displacementMapUv:pe&&m(i.displacementMap.channel),emissiveMapUv:me&&m(i.emissiveMap.channel),metalnessMapUv:he&&m(i.metalnessMap.channel),roughnessMapUv:ge&&m(i.roughnessMap.channel),anisotropyMapUv:we&&m(i.anisotropyMap.channel),clearcoatMapUv:Te&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:it&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:at&&m(i.sheenRoughnessMap.channel),specularMapUv:ot&&m(i.specularMap.channel),specularColorMapUv:st&&m(i.specularColorMap.channel),specularIntensityMapUv:ct&&m(i.specularIntensityMap.channel),transmissionMapUv:lt&&m(i.transmissionMap.channel),thicknessMapUv:ut&&m(i.thicknessMap.channel),alphaMapUv:ft&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(fe||_e),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:p.isPoints===!0&&!!v.attributes.uv&&(re||ft),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&fe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:p.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&ie.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:me&&i.emissiveMap.isVideoTexture===!0&&ie.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ts[t];n=p.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Td(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rf(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function af(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function of(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sf(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||af),r.length>1&&r.sort(t||of),i.length>1&&i.sort(t||of)}}}function cf(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sf,e.set(t,[i])):n>=r.length?(i=new sf,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function lf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new M,color:new q};break;case`SpotLight`:n={position:new M,direction:new M,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new M,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new M,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new M,halfWidth:new M,halfHeight:new M}}return e[t.id]=n,n}}}var uf=0;function df(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ff(e){let t=new lf,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new M,a=new F,o=new F;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(df);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=uf++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function pf(e){let t=new ff(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function mf(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pf(e),t.set(n,[a])):r>=i.length?(a=new pf(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gf=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_f=[new M(1,0,0),new M(-1,0,0),new M(0,1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1)],vf=[new M(0,-1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1),new M(0,-1,0),new M(0,-1,0)],yf=new F,bf=new M,xf=new M;function Sf(e,t,n){let r=new wi,i=new ve,a=new ve,o=new tt,c=new de,l=new _i,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:hf,fragmentShader:gf}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new s;h.setAttribute(`position`,new va(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new I(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(oe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){oe(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let m=u.getFrameExtents();i.multiply(m),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/m.x),i.x=a.x*m.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/m.y),i.y=a.y*m.y,u.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=h,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){oe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new ne(i.x,i.y,{format:le,type:da,minFilter:w,magFilter:w,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new Tr(i.x,i.y,ca),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=Ti,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Tt,u.map.depthTexture.magFilter=Tt}else l.isPointLight?(u.map=new hs(i.x),u.map.depthTexture=new tr(i.x,we)):(u.map=new ne(i.x,i.y),u.map.depthTexture=new Tr(i.x,i.y,we)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=Ti,this.type===1?(u.map.depthTexture.compareFunction=h?518:515,u.map.depthTexture.minFilter=w,u.map.depthTexture.magFilter=w):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Tt,u.map.depthTexture.magFilter=Tt);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let g=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,s);let _=u.camera.layers.mask&0xfffffffe?u.camera.layers:s.layers;for(let t=0;t<g;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bf.setFromMatrixPosition(l.matrixWorld),e.position.copy(bf),xf.copy(e.position),xf.add(_f[t]),e.up.copy(vf[t]),e.lookAt(xf),e.updateMatrixWorld(),n.makeTranslation(-bf.x,-bf.y,-bf.z),yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=u.getFrustum(t),x(n,s,i,l,_,this.type)}u.isPointLightShadow!==!0&&this.type===3&&y(u,s),u.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,u)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new ne(i.x,i.y,{format:le,type:da}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cf(e,t){let n=new function(){let t=!1,n=new tt,r=null,i=new tt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=f[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new q(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,j=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ee=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(te)[1]),ee=j>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new tt().fromArray(ie),se=new tt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),me(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(de(e.BLEND),m=!1);else if(m===!1&&(ue(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:_t(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:_t(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:_t(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:_t(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(fe[n],fe[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function he(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function _e(t,n,i){t?(ue(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:me,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),he(o),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:he,setCullFace:ge,setLineWidth:function(t){t!==D&&(ee&&e.lineWidth(t),D=t)},setPolygonOffset:_e,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+A-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,re={},l={},a={},u=new WeakMap,d=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new q(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function wf(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ve,d=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):l(`canvas`)}function y(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=v(n,a));let o=t?v(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),oe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&oe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];oe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||oe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ba:ie.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,oe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),g.register(e,t,t)}function O(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function k(e){ee(e.target)}function A(e){j(e.target)}function ee(e){e.removeEventListener(`dispose`,k),O(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function j(t){t.removeEventListener(`dispose`,A),O(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}let ne=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)oe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)oe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ie.getPrimaries(ie.workingColorSpace),r=o.colorSpace===``?null:ie.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=y(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=C(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,w=u.__version===void 0||c===!0,D=l.dataReady,O=E(o,h),k;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=T(o.format===bn,o.type),w){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){S&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?oe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,S&&w){k.length>0&&O++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}b(o)&&o.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[it]:e.REPEAT,[ce]:e.CLAMP_TO_EDGE,[nn]:e.MIRRORED_REPEAT},ue={[Tt]:e.NEAREST,[ot]:e.NEAREST_MIPMAP_NEAREST,[sn]:e.NEAREST_MIPMAP_LINEAR,[w]:e.LINEAR,[he]:e.LINEAR_MIPMAP_NEAREST,[re]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Tt,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ot:Tt),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),D(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ie.getPrimaries(ie.workingColorSpace),r=o.colorSpace===``?null:ie.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=y(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=C(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,S=d.__version===void 0||l===!0,w=u.dataReady,D=E(o,r);if(o.isDepthTexture)h=T(o.format===bn,o.type),S&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&S&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(S&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),w&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(w){if(o.layerUpdates.size>0){let r=P(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else oe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?w&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&S&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?oe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?w&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),w){if(o.layerUpdates.size>0){let t=P(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(S&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),w&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(S){if(v)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),f.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(S||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&S){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(S){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}w&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);b(o)&&o.mipmapsAutoUpdate===!0&&x(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=C(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let M=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ie.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&oe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):_t(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=ne;return e>=i.maxTextures&&oe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,A),D(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=C(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);b(i)?x(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),b(a)&&x(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)?x(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),x(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(M.length=0,M.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&M.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,M))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):ee(t))}h.clear(),f.clear()}}function Tf(e,t){return{convert:function(n,r=``){let i,a=ie.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Ef=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ep=`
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

}`,tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ni(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:Ef,fragmentShader:ep,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},np=class extends mi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new tp,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new ve,w=null,T=null,E=new yi;E.viewport=new tt;let D=new yi;D.viewport=new tt;let O=[E,D],k=new te,A=null,ee=null;function j(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}A=null,ee=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new me,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new me,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new me,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&oe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&oe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?bn:Ti,a=_.stencil?b:we);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ne(d.textureWidth,d.textureHeight,{format:dr,type:wr,depthTexture:new Tr(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ne(f.framebufferWidth,f.framebufferHeight,{format:dr,type:wr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(A!==k.near||ee!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,ee=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ae(k,i);for(let e=0;e<a.length;e++)ae(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ia*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let se=null,ce=new ps;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new yi,o.layers.enable(n),o.viewport=new tt,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ni,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},rp=new F,ip=new j;ip.set(-1,0,0,0,1,0,0,0,1);function ap(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(rp.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ip),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function op(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?oe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):oe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var sp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cp=null,lp=class{constructor(e={}){let{canvas:t=ya(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=wr}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=o;let h=p,g=new Set([gn,hi,an]),_=new Set([wr,we,ga,b,pa,a]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,T=null,E=[],O=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,ee=!1,j=null,te=null,ae=null,se=null;this._outputColorSpace=fn;let ue=0,de=0,fe=null,pe=-1,me=null,he=new tt,ge=new tt,_e=null,ve=new q(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,Te=null,Ee=new tt(0,0,be,xe),et=new tt(0,0,be,xe),nt=!1,rt=new wi,it=new ma,at=!1,ot=!1,st=new F,ct=new M,lt=new tt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return fe===null?Se:1}let N=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,P,gt,vt,yt,bt,xt,I,St,Ct,wt,Tt,Et,en,tn,nn,rn,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,_n,!1),N===null){let t=`webgl2`;if((N=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),_t(`WebGLRenderer: `+e.message),e}function dn(){mt=new _c(N),mt.init(),cn=new Tf(N,mt),ht=new ac(N,mt,e,cn),P=new Cf(N,mt),ht.reversedDepthBuffer&&f&&P.buffers.depth.setReversed(!0),te=N.createFramebuffer(),ae=N.createFramebuffer(),se=N.createFramebuffer(),gt=new bc(N),vt=new rf,yt=new wf(N,mt,P,vt,ht,cn,gt),bt=new gc(A),xt=new ms(N),ln=new rc(N,xt),I=new vc(N,xt,gt,ln),St=new Sc(N,I,xt,ln,gt),rn=new xc(N,ht,yt),en=new oc(vt),Ct=new nf(A,bt,mt,ht,ln,en),wt=new ap(A,vt),Tt=new cf,Et=new mf(mt),nn=new nc(A,bt,P,St,m,c),tn=new Sf(A,St,ht),un=new op(N,gt,ht,P),on=new ic(N,mt,gt),sn=new yc(N,mt,gt),gt.programs=Ct.programs,A.capabilities=ht,A.extensions=mt,A.properties=vt,A.renderLists=Tt,A.shadowMap=tn,A.state=P,A.info=gt}h!==1009&&(k=new wc(h,t.width,t.height,s,r,i));let pn=new np(A,N);function mn(e){e.preventDefault(),D(`WebGLRenderer: Context Lost.`),ee=!0}function hn(){D(`WebGLRenderer: Context Restored.`),ee=!1;let e=gt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;dn(),gt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function _n(e){_t(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vn(e){let t=e.target;t.removeEventListener(`dispose`,vn),function(e){(function(e){let t=vt.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),vt.remove(e)}(t)}function yn(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),at===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rr(e,t,r),e.side=0,e.needsUpdate=!0,rr(e,t,r),e.side=2):rr(e,t,r)}this.xr=pn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){pn.isPresenting?oe(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)_t(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){oe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(he.copy(Ee).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(ge.copy(et).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){P.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=g.has(t)}if(e){let e=fe.texture.type,t=_.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferuiv(N.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,N.clearBufferiv(N.COLOR,0,y))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),k!==null&&k.dispose(),nn.dispose(),Tt.dispose(),Et.dispose(),yt.dispose(),vt.dispose(),bt.dispose(),St.dispose(),I.dispose(),ln.dispose(),un.dispose(),Ct.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,xn),pn.removeEventListener(`sessionend`,Sn),Cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),yt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=fe===null?A.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ie.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=bt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=vt.get(r),y=T.state.lights;if(at===!0&&(ot===!0||e!==me)){let t=e===me&&r.id===pe;en.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==en.numPlanes||v.numIntersection!==en.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===nr(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?function(e,t,n,r,i){let a=vt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):rr(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,C,v));let E=!1,D=!1,O=!1,k=C.getUniforms(),ee=v.uniforms;if(P.useProgram(C.program)&&(O=D=E=!0),r.id!==pe&&(pe=r.id,D=!0),E||me!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(N,`projectionMatrix`,e.projectionMatrix),k.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(N,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&k.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,O=D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(N,`sunShadowMap`,y.state.sunShadowMap,yt),y.state.directionalShadowMap.length>0&&k.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,yt),y.state.spotShadowMap.length>0&&k.setValue(N,`spotShadowMap`,y.state.spotShadowMap,yt),y.state.pointShadowMap.length>0&&k.setValue(N,`pointShadowMap`,y.state.pointShadowMap,yt)),i.isSkinnedMesh){k.setOptional(N,i,`bindMatrix`),k.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(N,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(k.setOptional(N,i,`batchingTexture`),k.setValue(N,`batchingTexture`,i._matricesTexture,yt),k.setOptional(N,i,`batchingIdTexture`),k.setValue(N,`batchingIdTexture`,i._indirectTexture,yt),k.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(N,`batchingColorTexture`,i._colorsTexture,yt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&rn.update(i,n,C),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=(cp===null&&(cp=new ui(sp,16,16,le,da),cp.name=`DFG_LUT`,cp.minFilter=w,cp.magFilter=w,cp.wrapS=ce,cp.wrapT=ce,cp.generateMipmaps=!1,cp.needsUpdate=!0),cp)),D){if(k.setValue(N,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(ee,O),a&&r.fog===!0&&wt.refreshFogUniforms(ee,a),wt.refreshMaterialUniforms(ee,r,Se,xe,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution,ee.probesIntensity.value=e.intensity}id.upload(N,ir(v),ee,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(id.upload(N,ir(v),ee,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(N,`center`,i.center),k.setValue(N,`modelViewMatrix`,i.modelViewMatrix),k.setValue(N,`normalMatrix`,i.normalMatrix),k.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,C),un.bind(n,C)}}return C}(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=I.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=on;if(c!==null&&(h=xt.get(c),(g=sn).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*ft()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*ft()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xt.get(c).bytesPerElement:1,o=vt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),T=Et.get(n),T.init(t),O.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),j!==null&&j.updateLights(T.state.lightsArray),ot=this.localClippingEnabled,(at=en.init(this.clippingPlanes,ot))===!0&&en.setGlobalState(this.clippingPlanes,t),j!==null&&tn.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yn(o,n,t,e),r.add(o)}else yn(i,n,t,e),r.add(i)}}),T=O.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=vt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bn=null;function xn(){Cn.stop()}function Sn(){Cn.start()}let Cn=new ps;function wn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=St.update(e),a=e.material;a.visible&&S.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,lt.z,s,t)}}else a.visible&&S.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wn(i[e],t,n,r)}function Tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),at===!0&&en.setGlobalState(A.clippingPlanes,n),r&&P.viewport(he.copy(r)),i.length>0&&er(i,t,n),a.length>0&&er(a,t,n),o.length>0&&er(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function En(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new ne(1,1,{generateMipmaps:!0,type:e?da:wr,minFilter:re,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ve),(ye=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),dt&&nn.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),at===!0&&en.setGlobalState(A.clippingPlanes,r),er(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),A.toneMapping=u}function er(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tr(o,t,n,s,l,c)}}function tr(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function nr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rr(e,t,n){t.isScene!==!0&&(t=ut);let r=vt.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=Ct.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,A),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nr(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=id.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=vt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e){let t=vt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}Cn.setAnimationLoop(function(e){bn&&bn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){bn=e,pn.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},pn.addEventListener(`sessionstart`,xn),pn.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){_t(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;j!==null&&j.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=k!==null&&(fe===null||n)&&k.begin(A,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,fe),T=Et.get(e,O.length),T.init(t),T.state.textureUnits=yt.getTextureUnits(),O.push(T),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,C,t.reversedDepth),ot=this.localClippingEnabled,at=en.init(this.clippingPlanes,ot),S=Tt.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&wn(e,t,-1/0,A.sortObjects)}wn(e,t,0,A.sortObjects),S.finish(),j!==null&&j.updateLights(T.state.lightsArray),A.sortObjects===!0&&S.sort(Ce,Te),(dt=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&nn.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&en.beginShadows();let i=T.state.shadowsArray;if(tn.render(i,e,t),at===!0&&en.endShadows(),(r&&k.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)En(n,r,e,i[t]);dt&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tn(S,e,n,n.viewport)}}else r.length>0&&En(n,r,e,t),dt&&nn.render(e),Tn(S,e,t)}fe!==null&&de===0&&(yt.updateMultisampleRenderTarget(fe),yt.updateRenderTargetMipmap(fe)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),ln.resetDefaultState(),pe=-1,me=null,O.pop(),O.length>0?(T=O[O.length-1],yt.setTextureUnits(T.state.textureUnits),at===!0&&en.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,E.pop(),S=E.length>0?E[E.length-1]:null,j!==null&&j.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=vt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),vt.get(e.texture).__webglTexture=t,vt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=vt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=vt.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,P.viewport(he),P.scissor(ge),P.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,vt.get(e.texture).__webglTexture,vt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&vt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=vt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?vt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Ee).multiplyScalar(Se).round(),ge.copy(et).multiplyScalar(Se).round(),_e=nt;if(n!==0&&(r=te),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(he),P.scissor(ge),P.setScissorTest(_e),i){let r=vt.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=vt.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=vt.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gi(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=vt.get(e),r=vt.get(t),h=vt.get(n.__renderTarget),g=vt.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||vt.has(e)){let n=vt.get(e),r=vt.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ae),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){vt.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,P.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return C}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(e),t.unpackColorSpace=ie._getUnpackColorSpace()}},up=class{due=0;hit(e,t){return e<this.due-4?!1:(this.due=e-this.due>t?e+t:this.due+t,!0)}},dp=(e=0,t=0,n=0)=>new M(e,t,n),fp=new F,pp=new vn,mp=new ar,hp=new F,gp=new j,_p=dp(),vp=dp(),yp=class{p=[];n=[];u=[];c=[];i=[];m=[]},K=class{bufs=new Map;stack=[new F];col=[1,1,1];mr=null;bone=-1;bones=new Map;get m(){return this.stack[this.stack.length-1]}at(e,t,n,r,i=0,a=0,o=0,s=1){let c=this.m,l=new F;if(i||a||o||s!==1)l.multiplyMatrices(c,fp.compose(_p.set(e,t,n),pp.setFromEuler(mp.set(a,i,o,`YXZ`)),vp.set(s,s,s)));else{let r=l.copy(c).elements;r[12]+=r[0]*e+r[4]*t+r[8]*n,r[13]+=r[1]*e+r[5]*t+r[9]*n,r[14]+=r[2]*e+r[6]*t+r[10]*n}return this.stack.push(l),r(),this.stack.pop(),this}in(e,t){this.stack.push(new F().multiplyMatrices(this.m,e)),t(),this.stack.pop()}tint(e,t=e,n=e){return this.col=[e,t,n],this}buf(e){let t=this.bufs.get(e);return t||this.bufs.set(e,t=new yp),t}add(e,t,n){let r=this.buf(e),i=r.p.length/3,a=t.attributes.position,o=t.attributes.normal,s=t.attributes.uv,c=a.count,l=this.m.elements,u=gp.getNormalMatrix(this.m).elements,[d,f,p]=this.col,m=this.mr;for(let e=0;e<c;e++){let t=a.getX(e),i=a.getY(e),c=a.getZ(e),h=o.getX(e),g=o.getY(e),_=o.getZ(e);r.p.push(l[0]*t+l[4]*i+l[8]*c+l[12],l[1]*t+l[5]*i+l[9]*c+l[13],l[2]*t+l[6]*i+l[10]*c+l[14]);let v=u[0]*h+u[3]*g+u[6]*_,y=u[1]*h+u[4]*g+u[7]*_,b=u[2]*h+u[5]*g+u[8]*_,x=1/(Math.sqrt(v*v+y*y+b*b)||1);if(r.n.push(v*x,y*x,b*x),n){let e=Math.abs(h),a=Math.abs(g),o=Math.abs(_);e>a&&e>o?r.u.push(c*n,i*n):a>o?r.u.push(t*n,c*n):r.u.push(t*n,i*n)}else s?r.u.push(s.getX(e),s.getY(e)):r.u.push(0,0);r.c.push(d,f,p),m&&r.m.push(m[0],m[1])}this.tail(e,c);let h=t.index;if(h)for(let e=0;e<h.count;e++)r.i.push(i+h.getX(e));else for(let e=0;e<c;e++)r.i.push(i+e);return this}tail(e,t){if(this.bone<0)return;let n=this.bones.get(e);n||this.bones.set(e,n=[]);for(let e=0;e<t;e++)n.push(this.bone)}block(e,t,n,r,i,a){let o=i?tm??=nm(1):em??=nm(0),s=this.buf(e),c=s.p.length/3,l=o.n,u=this.m.elements,d=gp.getNormalMatrix(this.m).elements,[f,p,m]=this.col,h=this.mr,g=t/2,_=n/2,v=r/2,y=o.v;for(let e=0,t=0;e<l;e++,t+=10){let e=y[t]*(g-y[t+3]*i),n=y[t+1]*(_-y[t+4]*i),r=y[t+2]*(v-y[t+5]*i),o=y[t+6],c=y[t+7],l=y[t+8];s.p.push(u[0]*e+u[4]*n+u[8]*r+u[12],u[1]*e+u[5]*n+u[9]*r+u[13],u[2]*e+u[6]*n+u[10]*r+u[14]);let b=d[0]*o+d[3]*c+d[6]*l,x=d[1]*o+d[4]*c+d[7]*l,S=d[2]*o+d[5]*c+d[8]*l,C=1/(Math.sqrt(b*b+x*x+S*S)||1);s.n.push(b*C,x*C,S*C);let w=y[t+9];w===0?s.u.push(r*a,n*a):w===1?s.u.push(e*a,r*a):s.u.push(e*a,n*a),s.c.push(f,p,m),h&&s.m.push(h[0],h[1])}this.tail(e,l);let b=o.i;for(let e=0;e<b.length;e++)s.i.push(c+b[e]);return this}box(e,t,n,r,i,a,o,s=.012,c=1,l){let u=s>0&&Math.min(i,a,o)>s*2.5;return this.at(t,n,r,()=>c?this.block(e,i,a,o,u?s:0,c):this.add(e,u?cm(i,a,o,s):new st(i,a,o),c),l?.[1]??0,l?.[0]??0,l?.[2]??0)}cylZ(e,t,n,r,i,a,o=16,s=i,c=!1){return this.at(t,n,r,()=>this.add(e,am(s,i,a,o,c,2)))}cylX(e,t,n,r,i,a,o=16,s=!1){return this.at(t,n,r,()=>this.add(e,am(i,i,a,o,s,0)))}cylY(e,t,n,r,i,a,o=16,s=i,c=!1){return this.at(t,n,r,()=>this.add(e,am(s,i,a,o,c,1)))}lathe(e,t,n,r,i,a=24,s=`y`){let c=new o(i.map(e=>new ve(Math.max(e[0],1e-4),e[1])),a);return s===`z`&&c.rotateX(Math.PI/2),this.at(t,n,r,()=>this.add(e,c))}pipe(e,t,n=.02,r=6,i=!0,a=0){let o=t.map(e=>dp(e[0],e[1],e[2])),s=i&&o.length>2?new yt(o,!1,`centripetal`):o.length===2?new Se(o[0],o[1]):(()=>{let e=new oi;for(let t=0;t<o.length-1;t++)e.add(new Se(o[t],o[t+1]));return e})();return this.add(e,new hn(s,a||(o.length===2?1:i?o.length*3:o.length*4),n,n<.03?Math.min(r,5):r))}beam(e,t,n,r,i,a=1){let o=n.clone().sub(t),s=o.length();hp.lookAt(dp(),o,Math.abs(o.y/s)>.98?dp(1,0,0):dp(0,1,0));let c=hp.clone();return c.setPosition(t.clone().add(n).multiplyScalar(.5)),this.in(c,()=>a?this.block(e,r,i,s,0,a):this.add(e,new st(r,i,s),a)),this}sphere(e,t,n,r,i,a=10,o=8,s=Math.PI){return this.at(t,n,r,()=>this.add(e,rm(i,a,o,s)))}rivet(e,t,n,r,i,a,o,s=.012){let c=sm;hp.lookAt(dp(),dp(-i,-a,-o),Math.abs(a)>.9?dp(1,0,0):dp(0,1,0));let l=hp.clone().scale(dp(s,s,s));return l.setPosition(t,n,r),this.in(l,()=>this.add(e,c)),this}extrude(e,t,n,r=0,i=1){let a=new lr(t.map(e=>new ve(e[0],e[1]))),o=new pi(a,{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1});return o.translate(0,0,-n/2),this.add(e,o,i)}quad(e,t,n){let r=this.buf(e),i=r.p.length/3,a=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).normalize();return gp.getNormalMatrix(this.m),a.applyMatrix3(gp).normalize(),t.forEach((e,t)=>{_p.copy(e).applyMatrix4(this.m),r.p.push(_p.x,_p.y,_p.z),r.n.push(a.x,a.y,a.z),r.u.push(n[t][0],n[t][1]),r.c.push(...this.col),this.mr&&r.m.push(...this.mr)}),r.i.push(i,i+1,i+2,i,i+2,i+3),this}geo(e){let t=this.bufs.get(e),n=new s;return n.setAttribute(`position`,new un(t.p,3)),n.setAttribute(`normal`,new un(t.n,3)),n.setAttribute(`uv`,new un(t.u,2)),n.setAttribute(`color`,new un(t.c,3)),t.m.length&&t.m.length/2==t.p.length/3&&n.setAttribute(`mr`,new un(t.m,2)),n.setIndex(t.i),n}pack(e,t=[...this.bufs.keys()].filter(t=>e[t])){let n=t.map(e=>this.bufs.get(e)),r=n.reduce((e,t)=>e+t.p.length/3,0),i=n.reduce((e,t)=>e+t.i.length,0),a=new Float32Array(r*3),o=new Float32Array(r*3),c=new Float32Array(r*2),l=new Float32Array(r*3),u=new Uint8Array(r*4),d=new Uint8Array(r*4),f=r>65535?new Uint32Array(i):new Uint16Array(i),p=0,m=0;t.forEach((t,r)=>{let i=n[r],s=i.p.length/3,[h,g,_,v,y,b,x,S,C]=e[t],w=i.m.length===s*2,T=om.set(C??0xffffff),E=t===`ballast`||t===`lamp`;a.set(i.p,p*3),o.set(i.n,p*3),c.set(i.u,p*2);for(let e=0;e<i.i.length;e++)f[m+e]=i.i[e]+p;for(let e=0;e<s;e++){let t=(p+e)*4,n=(p+e)*3,r=e*3,a=w?i.m[e*2+1]:v,o=w?i.m[e*2]:y;l[n]=T.r*(E?1:i.c[r]),l[n+1]=T.g*(E?1:i.c[r+1]),l[n+2]=T.b*(E?1:i.c[r+2]),u[t]=h+1,u[t+1]=g,u[t+2]=Math.min(255,_*127.5),u[t+3]=S*255,d[t]=a*255,d[t+1]=w?o>1.5?100+Math.min(99,(o-1)*10):o*100:o>1.5?o:o*100,d[t+2]=b<0?255:b*250,d[t+3]=x*255}p+=s,m+=i.i.length});let h=new s;return h.setAttribute(`position`,new va(a,3)),h.setAttribute(`normal`,new va(o,3)),h.setAttribute(`uv`,new va(c,2)),h.setAttribute(`color`,new va(l,3)),h.setAttribute(`aA`,new va(u,4,!0)),h.setAttribute(`aB`,new va(d,4,!0)),h.setIndex(new va(f,1)),h}build(e,t=!0){let n=new m,r=e.arch?.userData.lay;if(r&&[...this.bufs.keys()].some(e=>r[e])){let i=new I(this.pack(r),e.arch);i.name=`arch`,i.castShadow=t,i.receiveShadow=!0,n.add(i)}for(let i of this.bufs.keys()){if(r?.[i])continue;let a=e[i];if(!a)throw Error(`mat `+i);let o=new I(this.geo(i),a);o.name=i,o.castShadow=t&&!a.transparent,o.receiveShadow=!0,n.add(o)}return n}};function bp(e,t,n=[]){let r=new Map,i=[],a=[],o=new Set,c=1/t;for(let{g:t,m:n}of e){let e=t.attributes.position,s=new Uint32Array(e.count);for(let t=0;t<e.count;t++){_p.fromBufferAttribute(e,t),n&&_p.applyMatrix4(n);let a=((Math.round(_p.x*c)+512)*1024+Math.round(_p.y*c)+512)*1024+Math.round(_p.z*c)+512,o=r.get(a);o===void 0&&(r.set(a,o=i.length/4),i.push(0,0,0,0));let l=o*4;i[l]+=_p.x,i[l+1]+=_p.y,i[l+2]+=_p.z,i[l+3]++,s[t]=o}let l=t.index,u=l?l.count:e.count;for(let e=0;e<u;e+=3){let t=s[l?l.getX(e):e],n=s[l?l.getX(e+1):e+1],r=s[l?l.getX(e+2):e+2];if(t===n||n===r||t===r)continue;let i=Math.min(t,n,r),c=Math.max(t,n,r),u=(i*16384+(t+n+r-i-c))*16384+c;o.has(u)||(o.add(u),a.push(t,n,r))}}let l=[];for(let e=0;e<i.length;e+=4)l.push(i[e]/i[e+3],i[e+1]/i[e+3],i[e+2]/i[e+3]);for(let e of n){let t=e.attributes.position,n=l.length/3,r=e.index;for(let e=0;e<t.count;e++)l.push(t.getX(e),t.getY(e),t.getZ(e));for(let e=0;e<r.count;e++)a.push(n+r.getX(e))}let u=new s;return u.setAttribute(`position`,new un(l,3)),u.setIndex(a),u}var xp=new O,Sp=new de,Cp=new de;function wp(e){let t=-1,n=[],r=_.prototype.updateMatrixWorld,i=e=>{let t=!1;return e.traverse(e=>{t||=e.matrixAutoUpdate}),t};e.updateMatrixWorld=function(e){if(t>=0&&this.children.length>t&&!e&&!this.matrixWorldNeedsUpdate)for(;t<this.children.length;t++){let e=this.children[t];e.updateMatrixWorld(!0),i(e)&&n.push(e)}if(t===this.children.length&&!e&&!this.matrixWorldNeedsUpdate)for(let e of n)e.updateMatrixWorld(!1);else r.call(this,!0),t=this.children.length,n=this.children.filter(i)}}var Tp=e=>{e.traverse(e=>{e.updateMatrix(),e.matrixAutoUpdate=!1}),wp(e)},Ep=e=>(e.layers.set(1),e.castShadow=!0,e.isSkinnedMesh?e.customDepthMaterial=Sp:e.isInstancedMesh&&(e.customDepthMaterial=Cp),e),em,tm;function nm(e){let t=e?cm(2,2,2,.25):new st(2,2,2),n=t.attributes.position,r=t.attributes.normal,i=n.count,a=new Float64Array(i*10);for(let e=0;e<i;e++){let t=[n.getX(e),n.getY(e),n.getZ(e)],i=[r.getX(e),r.getY(e),r.getZ(e)],[o,s,c]=i.map(Math.abs);for(let n=0;n<3;n++)a[e*10+n]=Math.sign(t[n]),a[e*10+3+n]=+(Math.abs(t[n])<.9),a[e*10+6+n]=i[n];a[e*10+9]=o>s&&o>c?0:s>c?1:2}return{n:i,v:a,i:Array.from(t.index.array)}}function rm(e,t,n,r=Math.PI,i=1){let a=`${e},${t},${n},${r},${i}`,o=im.get(a);return o||(im.size>500&&im.clear(),o=new mr(e,t,n,0,Math.PI*2,0,r),i!==1&&o.scale(1,i,1),im.set(a,o)),o}var im=new Map;function am(e,t,n,r,i,a){let o=`${e},${t},${n},${r},${i},${a}`,s=im.get(o);return s||(im.size>500&&im.clear(),s=new xi(e,t,n,r,1,i),a===2?s.rotateX(Math.PI/2):a||s.rotateZ(Math.PI/2),im.set(o,s)),s}var om=new q,sm=new mr(1,5,1,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2);function cm(e,t,n,r){let i=new s,a=[],o=[],c=[],l=e/2,u=t/2,d=n/2,f=(e,t)=>{let n=a.length/3;{let[n,r,i]=e,a=r.map((e,t)=>e-n[t]),o=i.map((e,t)=>e-n[t]);(a[1]*o[2]-a[2]*o[1])*t[0]+(a[2]*o[0]-a[0]*o[2])*t[1]+(a[0]*o[1]-a[1]*o[0])*t[2]<0&&(e=e.slice().reverse())}for(let n of e)a.push(...n),o.push(...t);c.push(n,n+1,n+2,n,n+2,n+3)};for(let e of[1,-1]){let t=t=>e>0?t:t.reverse();f(t([[l*e,-u+r,d-r],[l*e,-u+r,-d+r],[l*e,u-r,-d+r],[l*e,u-r,d-r]]),[e,0,0]),f(t([[-l+r,u*e,d-r],[l-r,u*e,d-r],[l-r,u*e,-d+r],[-l+r,u*e,-d+r]]),[0,e,0]),f(t([[-l+r,-u+r,d*e],[l-r,-u+r,d*e],[l-r,u-r,d*e],[-l+r,u-r,d*e]]),[0,0,e])}let p=Math.SQRT1_2;for(let e of[1,-1])for(let t of[1,-1]){let n=(e,t)=>t?e.reverse():e;f(n([[e*(l-r),t*u,d-r],[e*l,t*(u-r),d-r],[e*l,t*(u-r),-d+r],[e*(l-r),t*u,-d+r]],e*t<0),[e*p,t*p,0]),f(n([[l-r,t*u,e*(d-r)],[-l+r,t*u,e*(d-r)],[-l+r,t*(u-r),e*d],[l-r,t*(u-r),e*d]],e*t<0),[0,t*p,e*p]),f(n([[e*l,u-r,t*(d-r)],[e*(l-r),u-r,t*d],[e*(l-r),-u+r,t*d],[e*l,-u+r,t*(d-r)]],e*t<0),[e*p,0,t*p])}return i.setAttribute(`position`,new un(a,3)),i.setAttribute(`normal`,new un(o,3)),i.setIndex(c),i}var lm=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener(`message`,this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:t,msg:n,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(n,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let r=this._getIdleWorker();r===-1?this.queue.push({resolve:n,msg:e,transfer:t}):(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=n,this.workers[r].postMessage(e,t))})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},um=0x3b9b9cf1,dm=0x3b9b9cf4,fm=0x3b9b9cf5,pm=0x3b9bcbd4,mm=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var hm=[171,75,84,88,32,50,48,187,13,10,26,10];function gm(e){return new TextDecoder().decode(e)}var _m,vm,ym,bm,xm={env:{emscripten_notify_memory_growth:e=>{ym=new Uint8Array(vm.exports.memory.buffer),bm=new DataView(ym.buffer)}}},Sm=class{init(){return _m||=typeof fetch<`u`?fetch(`data:application/wasm;base64,${Cm}`).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,xm)).then(this._init):WebAssembly.instantiate(Buffer.from(Cm,`base64`),xm).then(this._init)}_init(e){vm=e.instance,xm.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!vm)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=vm.exports.malloc(n);if(ym.set(e,r),t===0&&(t=Number(vm.exports.ZSTD_findDecompressedSize(r,n))),t===-1){vm.exports.free(r);let t=[];for(let n of this.decodeStreaming([e]))t.push(n);if(t.length===1)return t[0];let n=t.reduce((e,t)=>e+t.byteLength,0),i=new Uint8Array(n),a=0;for(let e of t)i.set(e,a),a+=e.byteLength;return i}let i=vm.exports.malloc(t),a=vm.exports.ZSTD_decompress(i,t,r,n),o=ym.slice(i,i+a);return vm.exports.free(r),vm.exports.free(i),o}*decodeStreaming(e){if(!vm)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let t=vm.exports.ZSTD_DStreamInSize(),n=vm.exports.malloc(t),r=vm.exports.ZSTD_DStreamOutSize(),i=vm.exports.malloc(r),a=vm.exports.ZSTD_createDCtx(),o=vm.exports.malloc(12),s=vm.exports.malloc(12),c=0;for(let t of e){let e=vm.exports.malloc(t.byteLength);for(ym.set(t,e),bm.setInt32(o,e,!0),bm.setInt32(o+4,t.byteLength,!0),bm.setInt32(o+4+4,0,!0);bm.getUint32(o+4+4,!0)<bm.getUint32(o+4,!0);){bm.setInt32(s,i,!0),bm.setInt32(s+4,r,!0),bm.setInt32(s+4+4,0,!0),c=vm.exports.ZSTD_decompressStream(a,s,o);let e=bm.getUint32(s+4+4,!0);yield ym.slice(i,i+e)}vm.exports.free(e)}if(vm.exports.ZSTD_freeDCtx(a),vm.exports.free(n),vm.exports.free(i),vm.exports.free(o),vm.exports.free(s),c!==0)throw Error(`Incomplete stream, more data expected.`)}},Cm=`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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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`,wm=`display-p3`,Tm=`display-p3-linear`;({...ie.spaces[fn]});var Em=new URL(new URL(`basis_transcoder-VXdx5NbI.wasm`,import.meta.url).href,``+import.meta.url).toString(),eh=new URL(new URL(`basis_transcoder-o4Hde_L7.js`,import.meta.url).href,``+import.meta.url).toString(),th=new WeakMap,nh=0,rh,ih=class e extends u{constructor(e){super(e),this.isKTX2Loader=!0,this.transcoderPath=``,this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new lm,this.workerSourceURL=``,this.workerConfig=null,typeof MSC_TRANSCODER<`u`&&console.warn(`THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`)}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn(`KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature(`texture-compression-astc`),astcHDRSupported:!1,etc1Supported:e.hasFeature(`texture-compression-etc1`),etc2Supported:e.hasFeature(`texture-compression-etc2`),dxtSupported:e.hasFeature(`texture-compression-s3tc`),bptcSupported:e.hasFeature(`texture-compression-bc`),pvrtcSupported:e.hasFeature(`texture-compression-pvrtc`)}:(this.workerConfig={astcSupported:e.extensions.has(`WEBGL_compressed_texture_astc`),astcHDRSupported:e.extensions.has(`WEBGL_compressed_texture_astc`)&&e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),etc1Supported:e.extensions.has(`WEBGL_compressed_texture_etc1`),etc2Supported:e.extensions.has(`WEBGL_compressed_texture_etc`),dxtSupported:e.extensions.has(`WEBGL_compressed_texture_s3tc`),bptcSupported:e.extensions.has(`EXT_texture_compression_bptc`),pvrtcSupported:e.extensions.has(`WEBGL_compressed_texture_pvrtc`)||e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`)},typeof navigator<`u`&&navigator.platform!==void 0&&navigator.userAgent!==void 0&&navigator.platform.indexOf(`Linux`)>=0&&navigator.userAgent.indexOf(`Android`)<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new ua(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let n=new ua(this.manager),r,i;n.setPriority(this.priority),n.setCache(this.cache),n.setWithCredentials(this.withCredentials),n.setResponseType(`arraybuffer`),this.transcoderPath===``?(r=t.loadAsync(eh),i=n.loadAsync(Em)):(t.setPath(this.transcoderPath),r=t.loadAsync(`basis_transcoder.js`),n.setPath(this.transcoderPath),i=n.loadAsync(`basis_transcoder.wasm`)),this.transcoderPending=Promise.all([r,i]).then(([t,n])=>{let r=e.BasisWorker.toString(),i=[`/* constants */`,`let _EngineFormat = `+JSON.stringify(e.EngineFormat),`let _EngineType = `+JSON.stringify(e.EngineType),`let _TranscoderFormat = `+JSON.stringify(e.TranscoderFormat),`let _BasisFormat = `+JSON.stringify(e.BasisFormat),`/* basis_transcoder.js */`,t,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{let e=new Worker(this.workerSourceURL),t=this.transcoderBinary.slice(0);return e.postMessage({type:`init`,config:this.workerConfig,transcoderBinary:t},[t]),e})}),nh>0&&console.warn(`THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`),nh++}return this.transcoderPending}load(e,t,n,r){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new ua(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setCrossOrigin(this.crossOrigin),i.setWithCredentials(this.withCredentials),i.setRequestHeader(this.requestHeader),i.setResponseType(`arraybuffer`),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(th.has(e))return th.get(e).promise.then(t).catch(n);this._createTexture(e).then(e=>t?t(e):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:r,data:{faces:i,width:a,height:o,format:s,type:c,dfdFlags:l}}=e,u;if(n===`error`)return Promise.reject(r);if(t.faceCount===6)u=new St(i,s,c);else{let e=i[0].mipmaps;u=t.layerCount>1?new Et(e,a,o,t.layerCount,s,c):new rn(e,a,o,s,c)}return u.minFilter=i[0].mipmaps.length===1?w:re,u.magFilter=w,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=uh(t),u.premultiplyAlpha=!!(l&1),u}async _createTexture(e,t={}){let n=function(e){let t=new Uint8Array(e.buffer,e.byteOffset,hm.length);if(t[0]!==hm[0]||t[1]!==hm[1]||t[2]!==hm[2]||t[3]!==hm[3]||t[4]!==hm[4]||t[5]!==hm[5]||t[6]!==hm[6]||t[7]!==hm[7]||t[8]!==hm[8]||t[9]!==hm[9]||t[10]!==hm[10]||t[11]!==hm[11])throw Error(`Missing KTX 2.0 identifier.`);let n={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},r=17*Uint32Array.BYTES_PER_ELEMENT,i=new mm(e,hm.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=3*Math.max(n.levelCount,1)*8,f=new mm(e,hm.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new mm(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&t.channelType?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new mm(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=gm(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=gm(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}b._skip(e%4?4-e%4:0)}if(u<=0)return n;let x=new mm(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,ee=A+T,j=ee+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+ee,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+j,D)},n}(new Uint8Array(e)),r=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return lh(n);let i=t,a=this.init().then(()=>this.workerPool.postMessage({type:`transcode`,buffer:e,taskConfig:i},[e])).then(e=>this._createTextureFrom(e.data,n));return th.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),nh--}};ih.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},ih.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},ih.EngineFormat={RGBAFormat:dr,RGBA_ASTC_4x4_Format:t,RGB_BPTC_UNSIGNED_Format:e,RGBA_BPTC_Format:sa,RGBA_ETC2_EAC_Format:_e,RGBA_PVRTC_4BPPV1_Format:et,RGBA_S3TC_DXT5_Format:pe,RGB_ETC1_Format:gt,RGB_ETC2_Format:A,RGB_PVRTC_4BPPV1_Format:bt,RGBA_S3TC_DXT1_Format:S},ih.EngineType={UnsignedByteType:wr,HalfFloatType:da,FloatType:ca},ih.BasisWorker=function(){let e,t,n,r=_EngineFormat,i=_EngineType,a=_TranscoderFormat,o=_BasisFormat;self.addEventListener(`message`,function(n){let r=n.data;switch(r.type){case`init`:e=r.config,s(r.transcoderBinary);break;case`transcode`:t.then(()=>{try{let{faces:e,buffers:t,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}=c(r.buffer);self.postMessage({type:`transcode`,id:r.id,data:{faces:e,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}},t)}catch(e){console.error(e),self.postMessage({type:`error`,id:r.id,error:e.message})}})}});function s(e){t=new Promise(t=>{n={wasmBinary:e,onRuntimeInitialized:t},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`)})}function c(t){let r=new n.KTX2File(new Uint8Array(t)),a;function s(){r.close(),r.delete()}if(!r.isValid())throw s(),Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`);if(r.isUASTC())a=o.UASTC;else if(r.isETC1S())a=o.ETC1S;else if(r.isHDR())a=o.UASTC_HDR;else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);let c=r.getWidth(),l=r.getHeight(),p=r.getLayers()||1,m=r.getLevels(),h=r.getFaces(),g=r.getHasAlpha(),_=r.getDFDFlags(),{transcoderFormat:v,engineFormat:y,engineType:b}=function(t,n,r,i){let a=u[t];for(let o=0;o<a.length;o++){let s=a[o];if((!s.if||e[s.if])&&s.basisFormat.includes(t)&&!(i&&s.transcoderFormat.length<2)&&(!s.needsPowerOfTwo||d(n)&&d(r)))return{transcoderFormat:s.transcoderFormat[+!!i],engineFormat:s.engineFormat[+!!i],engineType:s.engineType[0]}}throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`)}(a,c,l,g);if(!c||!l||!m)throw s(),Error(`THREE.KTX2Loader:	Invalid texture`);if(!r.startTranscoding())throw s(),Error(`THREE.KTX2Loader: .startTranscoding failed`);let x=[],S=[];for(let e=0;e<h;e++){let t=[];for(let n=0;n<m;n++){let a=[],o,c;for(let t=0;t<p;t++){let l=r.getImageLevelInfo(n,t,e);e===0&&n===0&&t===0&&(l.origWidth%4!=0||l.origHeight%4!=0)&&console.warn(`THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`),m>1?(o=l.origWidth,c=l.origHeight):(o=l.width,c=l.height);let u=new Uint8Array(r.getImageTranscodedSizeInBytes(n,t,0,v)),d=r.transcodeImage(u,n,t,e,v,0,-1,-1);if(b===i.HalfFloatType&&(u=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!d)throw s(),Error(`THREE.KTX2Loader: .transcodeImage failed.`);a.push(u)}let l=f(a);t.push({data:l,width:o,height:c}),S.push(l.buffer)}x.push({mipmaps:t,width:c,height:l,format:y,type:b})}return s(),{faces:x,buffers:S,width:c,height:l,hasAlpha:g,dfdFlags:_,format:y,type:b}}let l=[{if:`astcSupported`,basisFormat:[o.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[r.RGBA_ASTC_4x4_Format,r.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:`bptcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[r.RGBA_BPTC_Format,r.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:`dxtSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[r.RGBA_S3TC_DXT1_Format,r.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:`etc2Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[r.RGB_ETC2_Format,r.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:`etc1Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1],engineFormat:[r.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:`pvrtcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[r.RGB_PVRTC_4BPPV1_Format,r.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:`bptcSupported`,basisFormat:[o.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[r.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[r.RGBAFormat,r.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[r.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:l.filter(e=>e.basisFormat.includes(o.ETC1S)).sort((e,t)=>e.priorityETC1S-t.priorityETC1S),[o.UASTC]:l.filter(e=>e.basisFormat.includes(o.UASTC)).sort((e,t)=>e.priorityUASTC-t.priorityUASTC),[o.UASTC_HDR]:l.filter(e=>e.basisFormat.includes(o.UASTC_HDR)).sort((e,t)=>e.priorityHDR-t.priorityHDR)};function d(e){return e<=2||!(e&e-1)&&e!==0}function f(e){if(e.length===1)return e[0];let t=0;for(let n=0;n<e.length;n++){let r=e[n];t+=r.byteLength}let n=new Uint8Array(t),r=0;for(let t=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.byteLength}return n}};var ah=new Set([dr,ct,le,Ct]),oh=new Set([91]),sh={109:dr,103:le,100:Ct,97:dr,83:le,76:Ct,91:dr,43:dr,37:dr,22:le,16:le,15:Ct,9:Ct,123:ct,122:ct,152:_e,148:A,153:Cr,154:ta,155:fi,156:cr,1000066e3:t,158:t,157:t,[pm]:n,166:n,165:n,134:S,133:S,132:E,131:E,138:pe,137:pe,140:bi,139:rr,142:ai,141:Sn,146:sa,145:sa,[fm]:et,[um]:et,[dm]:xe,1000054e3:xe},ch={109:ca,103:ca,100:ca,97:da,83:da,76:da,91:ga,43:wr,37:wr,22:wr,16:wr,15:wr,9:wr,123:r,122:pt,152:wr,148:wr,153:wr,154:wr,155:wr,156:wr,1000066e3:da,158:wr,157:wr,[pm]:da,166:wr,165:wr,134:wr,133:wr,132:wr,131:wr,138:wr,137:wr,140:wr,139:wr,142:wr,141:wr,146:wr,145:wr,[fm]:wr,[um]:wr,[dm]:wr,1000054e3:wr};async function lh(e){let{vkFormat:t}=e,n;if(sh[t]===void 0)throw Error(`THREE.KTX2Loader: Unsupported vkFormat: `+t);ch[t]===void 0&&console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: `+t),e.supercompressionScheme===2&&(rh||=new Promise((e,t)=>{let n=new Sm;n.init().then(()=>e(n),t)}),n=await rh);let r=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),o=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,c=e.levels[i],l,u;if(e.supercompressionScheme===0)l=c.levelData;else if(e.supercompressionScheme===2)l=n.decode(c.levelData,c.uncompressedByteLength);else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);u=ch[t]===1015?new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):ch[t]===1016||ch[t]===1012?new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):ch[t]===35902||ch[t]===35899?new Uint32Array(l.buffer,l.byteOffset,l.byteLength/Uint32Array.BYTES_PER_ELEMENT):l,r.push({data:u,width:a,height:o,depth:s})}let i=e.levelCount===0||r.length>1,a;if(ah.has(sh[t]))a=e.pixelDepth===0?new ui(r[0].data,e.pixelWidth,e.pixelHeight):new _r(r[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),a.mipmaps=r,a.minFilter=i?ot:Tt,a.magFilter=Tt,a.generateMipmaps=e.levelCount===0,a.normalized=oh.has(t);else{if(e.pixelDepth>0)throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);if(e.faceCount===6){let t=[];for(let n=0;n<6;n++){let i=[];for(let e of r){let t=e.data.length/6;i.push({data:e.data.subarray(n*t,(n+1)*t),width:e.width,height:e.height})}t.push({mipmaps:i,width:e.pixelWidth,height:e.pixelHeight})}a=new St(t)}else a=new rn(r,e.pixelWidth,e.pixelHeight);a.minFilter=i?re:w,a.magFilter=w}return a.type=ch[t],a.format=sh[t],a.colorSpace=uh(e),a.needsUpdate=!0,a}function uh(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?fn:ut:t.colorPrimaries===10?t.transferFunction===2?wm:Tm:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),``)}W.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogMv;
#endif`,W.fog_vertex=`#ifdef USE_FOG
vFogMv = mvPosition.xyz;
#endif`,W.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor; uniform float fogDensity; uniform vec3 uFogSun; uniform vec3 uSunDir; uniform vec4 uFogH; varying vec3 vFogMv;
vec3 applyFog(vec3 c){
  vec3 d = (vec4(vFogMv,0.)*viewMatrix).xyz; float L = length(d); vec3 n = d/max(L,.001);
  float k = clamp(d.y/uFogH.z,-6.,6.); float a = abs(k)<.01 ? 1. : (1.-exp(-k))/k;
  float od = L*(fogDensity*min(exp(-(cameraPosition.y-uFogH.y)/uFogH.z),4.)*a + uFogH.x) + L*L*uFogH.w;
  float s = max(dot(n,uSunDir),0.); vec3 fc = mix(fogColor,uFogSun,clamp(pow(s,5.)*.75,0.,1.));
  return mix(fc,c,exp(-od));
}
#endif`,W.fog_fragment=``,W.tonemapping_fragment=`#ifdef USE_FOG
gl_FragColor.rgb = applyFog(gl_FragColor.rgb);
#endif
`+W.tonemapping_fragment,W.shadowmap_pars_fragment=W.shadowmap_pars_fragment.replaceAll(`float shadow = 1.0;`,`if ( shadowIntensity <= 0. ) return 1.; float shadow = 1.0;`);{let e=[0,1,2,3,4].map(e=>{let t=Math.sqrt((e+.5)/5),n=e*2.399963229728653;return`rot * vec2( ${(Math.cos(n)*t).toFixed(6)}, ${(Math.sin(n)*t).toFixed(6)} )`}),t=W.shadowmap_pars_fragment.replaceAll(/(float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;)/g,`$1 mat2 rot; { float sp = sin( phi ), cp = cos( phi ); rot = mat2( cp, sp, - sp, cp ); }`);e.forEach((e,n)=>{t=t.replaceAll(`vogelDiskSample( ${n}, 5, phi )`,e)}),W.shadowmap_pars_fragment=t}W.lights_fragment_begin=W.lights_fragment_begin.replaceAll(`( directLight.visible && receiveShadow )`,`( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0. )`).replaceAll(`RE_Direct( directLight, geometryPosition,`,`if ( directLight.color.r + directLight.color.g + directLight.color.b > 0. && dot( geometryNormal, directLight.direction ) > 0. ) RE_Direct( directLight, geometryPosition,`);var dh=(()=>{let e=new Uint8Array(65536),t=20261226;for(let n=0;n<65536;n++)t=Math.imul(t^t>>>15,1|t),t=t+Math.imul(t^t>>>7,61|t)^t,e[n]=(t^t>>>14)>>>24,t=t+0x6d2b79f5|0;let n=new ui(e,256,256,Ct,wr);return n.wrapS=n.wrapT=it,n.magFilter=n.minFilter=w,n.needsUpdate=!0,n})(),fh=`uniform sampler2D tVn; float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return textureLod(tVn,(i+f+.5)/256.,0.).r; }`,ph=`#include <lights_physical_pars_fragment>
#undef RE_Direct
#undef RE_IndirectDiffuse
#undef RE_IndirectSpecular
void softDirect(const in IncidentLight l, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 cn, const in PhysicalMaterial m, inout ReflectedLight r){ r.directDiffuse += saturate(dot(n,l.direction))*l.color*(RECIPROCAL_PI*m.diffuseColor+.006); }
void softIndirect(const in vec3 irr, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 cn, const in PhysicalMaterial m, inout ReflectedLight r){ r.indirectDiffuse += irr*RECIPROCAL_PI*(m.diffuseColor*.95+.04); }
#define RE_Direct softDirect
#define RE_IndirectDiffuse softIndirect`,R={tVn:{value:dh},uWindows:{value:new tt(0,0,0,0)},uTime:{value:0},uWet:{value:0},uFogSun:{value:new q(1,.9,.7)},uSunDir:{value:new M(0,1,0)},uFogH:{value:new tt(0,0,60,0)},uWind:{value:1},uFocus:{value:new M},uCam:{value:new M},uSunCol:{value:new q(1,1,1)},uSunMul:{value:1},uLiv:{value:new q(.022,.085,.058)},uGl0:{value:new tt(0,0,0,1)},uGl1:{value:new M},uGlA:{value:0},uSe:{value:new tt(0,0,0,0)},uRim:{value:new q(0,0,0)},uNi:{value:0},tCol:{value:null},tNrm:{value:null}};function mh(e,t=``,n){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,R),n?.(e),(t.startsWith(`terrain`)||t.startsWith(`vegnear`)||t===`arch`)&&(e.fragmentShader=`uniform vec4 uWindows;
`+e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        #ifdef USE_FOG
        if(uWindows.w>0.) {
          vec3 d=uWindows.xyz-cameraPosition-(vec4(vFogMv,0.)*viewMatrix).xyz;
          float d2=dot(d,d);
          if(d2<196.) {
            float f=1.-d2/196.;
            float face=max(0.,dot(normal,mat3(viewMatrix)*d)*inversesqrt(max(.1,d2)));
            reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.54,.21)*(.23+.77*face)*f*f*18./(9.+d2);
          }
        }
        #endif
      `))},e.customProgramCacheKey=()=>`mr`+t,e}var hh=new Set,gh=e=>(hh.add(e),e.then(()=>hh.delete(e),()=>hh.delete(e)),e),_h=async()=>{for(;hh.size;)await Promise.allSettled([...hh])},vh=[],yh=[],bh=new Map,xh=4,Sh=e=>{xh=e};async function Ch(e,t){try{e.image=await createImageBitmap(await(await fetch(t)).blob(),{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})}catch{let n=new Image;n.src=t,await n.decode(),e.flipY=!0,e.image=n}e.needsUpdate=!0,vh.push(e)}function wh(e,t=!e.endsWith(`_n`)){let n=bh.get(e);return n||(n=new vr,n.flipY=!1,gh(Ch(n,`tex/${e}.webp`).catch(t=>console.warn(e,t))),n.wrapS=n.wrapT=it,n.anisotropy=xh,t&&(n.colorSpace=fn),bh.set(e,n),n)}var Th={forest:0,grass:1,alpine:2,rock:3,ballast:4,wood:5,stone:6,roof:7,bark:8},Eh={value:new rn([],4,4)},eg=`precision highp sampler2DArray; uniform sampler2DArray tCol,tNrm; varying vec2 vUv;
mat3 tbnOf(vec3 e,vec3 N,vec2 uv){ vec3 a=dFdx(e),b=dFdy(e); vec2 s=dFdx(uv),t=dFdy(uv); vec3 p=cross(b,N),q=cross(N,a),T=p*s.x+q*t.x,B=p*s.y+q*t.y; float d=max(dot(T,T),dot(B,B)),k=d==0.?0.:inversesqrt(d); return mat3(T*k,B*k,N); }`,tg=e=>{let t=String(e);return t.includes(`.`)?t:t+`.`};function ng(e){let t=!!e.arch,n=new se({color:e.color??0xffffff,roughness:e.rough??.8,metalness:e.metal??0,vertexColors:t||(e.vc??!1),side:e.side??0});e.emissive!==void 0&&(n.emissive.set(e.emissive),n.emissiveIntensity=e.ei??1),e.env!==void 0&&(n.envMapIntensity=e.env);let r=e.ud??{value:e.dirt??0};n.userData.dirt=r,n.userData.lay=e.arch;let i=t||e.dirt!==void 0,a=e.map?Th[e.map]:-1,o=e.map?a:i?9:-1,s=e.n??(e.map?1:.35),c=`uMa.w`,l=e.snow??.94,u={value:new tt(a,o,s,e.wet??1)},d={value:new ve(e.rust??1,l)};return mh(n,t?`arch`+(e.cab?`c`:``):`s${i?`d`:``}${e.cab?`c`:``}${l?``:`w`}${a<0?``:`m`}${o<0?``:`n`}`,n=>{n.uniforms.uMa=u,n.uniforms.uMb=d,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vUv; ${t?`attribute vec4 aA,aB; uniform float uDirt,uNi; flat varying vec4 vA,vB,vE;`:``}${e.cab?`varying vec3 vLoc;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vUv=uv; ${e.cab?`vLoc=position;`:``}${t?`
      { vA=vec4(floor(aA.x*255.+.5)-1.,floor(aA.y*255.+.5),aA.z*2.,aA.w); float m=floor(aB.y*255.+.5), r=aB.w; vB=vec4(aB.x,m<101.?m*.01:0.,aB.z>.998?uDirt:aB.z,r);
        vE=vec4(m<101.?vec3(0.):m<200.?color*(m-100.)*.1:m<201.?vec3(1.,.462,.117)*uNi*2.1:m<202.?vec3(1.,.042,.007)*(.15+uNi*1.7):vec3(1.,.584,.216)*(1.2+uNi*4.),0.); }`:``}`),n.uniforms.uDirt=r,e.cab&&(n.uniforms.uCab=e.cab,n.fragmentShader=n.fragmentShader.replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
{ float k = 1.+uRim.b*1.1; reflectedLight.indirectSpecular *= k; reflectedLight.indirectDiffuse *= k; } /* 夜裡只把火車的反光提亮，地面和草照舊 */`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if (uCab.w > .001) { vec3 q = vLoc; q.z -= uCab.x; if (abs(q.x) < .966 && abs(q.z) < uCab.y && q.y > .83 && q.y < 2.55+.3*(1.-q.x*q.x*1.085)) { q.z -= 2.*clamp(floor(q.z*.5+.5),-1.,1.)*step(1.,uCab.y); q.y -= uCab.z; totalEmissiveRadiance += diffuseColor.rgb*vec3(1.,.68,.38)*uCab.w*(.16+.62/(.3+dot(q,q))); } }`));let s=t?`vB.z`:`uDirt`,f=t?`vB.w`:`uMb.x`,p=t?`vA.x`:`uMa.x`,m=t?`vA.w`:`uMb.y`;n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
${eg}
${t?`flat varying vec4 vA,vB,vE;`:``}${e.cab?`varying vec3 vLoc; uniform vec4 uCab; uniform vec3 uLiv;`:``} uniform vec4 uSe,uMa; uniform vec2 uMb; uniform float uWet,uDirt; uniform vec4 uGl0; uniform vec3 uGl1,uRim; uniform float uGlA;`).replace(`#include <map_fragment>`,t?`diffuseColor.rgb *= mix(vec3(1.),texture(tCol,vec3(vUv,max(vA.x,0.))).rgb,step(-.5,vA.x));`:a>=0?`diffuseColor.rgb *= texture(tCol,vec3(vUv,${p})).rgb;`:``).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = ${t?`vB.x`:`roughness`}, rust = 0.;
      ${e.cab?`if (vA.x > 4.5) { roughnessFactor = .3+uDirt*.6; diffuseColor.rgb *= 1.12-.5*uDirt; }`:``}
      ${t?`if (vA.x > -.5)`:a>=0?``:`if (false)`} roughnessFactor *= clamp(1.25-.5*dot(diffuseColor.rgb,vec3(.6)),.6,1.2);
      ${e.cab?`diffuseColor.rgb = mix(diffuseColor.rgb, uLiv, 1.-smoothstep(.008,.03,distance(vColor.rgb,vec3(.022,.085,.058))));`:``}
      ${i?`${t?`if (vB.z > .003)`:``} { float dd = ${s}; vec3 dm = texture(tNrm,vec3(vUv,${tg(10)})).rgb, dm2 = texture(tNrm,vec3(vUv*.31+.2,${tg(10)})).rgb;
      roughnessFactor = clamp(roughnessFactor + (dm.g-.5)*.22 + (dm2.r-.4)*.35*dd, .06, 1.);
      rust = smoothstep(.78-.34*dd, 1.02-.3*dd, dm.b*.75+dm2.b*.35)*smoothstep(.12,.5,dd)*${f};
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.09,.075,.06),vec3(.2,.15,.1),dm.r), clamp(dd*(dm2.r*1.3-.25),0.,.75));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16,.062,.022)*(.6+dm.r*.8), rust); roughnessFactor = mix(roughnessFactor,.92,rust); }`:``}
      roughnessFactor = mix(roughnessFactor, roughnessFactor*.42, uWet*${c}); diffuseColor.rgb *= 1.-.32*uWet*${c}; float snw = 0.;${!t&&l===0?``:` if (uSe.x > .001) { snw = uSe.x*smoothstep(.45,.8,dot(normalize(vNormal),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)))${e.cab?`*smoothstep(2.5,2.72,vLoc.y)`:``}*${m}; diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.74,.79,.86),snw); roughnessFactor = mix(roughnessFactor,.72,snw); }`}`).replace(`#include <metalnessmap_fragment>`,`${i?`if ((uGlA > .001 || uRim.b > .001)${t?` && vB.z > .003`:``}) { vec3 ml = normalize((viewMatrix*vec4(uSunDir,0.)).xyz); float fr = 1.-abs(dot(normalize(vViewPosition),normalize(vNormal))); float cv = length(fwidth(normalize(vNormal)))/max(length(fwidth(vViewPosition)),1e-4); /* 彎的邊緣才亮；車頂、月台這種平面不亮，免得像積雪 */ totalEmissiveRadiance += uRim*pow(fr,3.)*(.06+.94*smoothstep(.5,1.6,cv))*smoothstep(-.35,.65,dot(normalize(vNormal),ml))*smoothstep(.5,-.6,dot(normalize(vViewPosition),ml)); vec3 gp = cameraPosition + (vec4(vFogMv,0.)*viewMatrix).xyz - uGl0.xyz, ga = uGl1 - uGl0.xyz; totalEmissiveRadiance += vec3(1.,.74,.36)*uGlA*(1.-smoothstep(.7,1.,length(gp-ga*clamp(dot(gp,ga)/max(dot(ga,ga),1e-4),0.,1.))/uGl0.w))*pow(fr,3.4); }`:``} float metalnessFactor = ${t?`vB.y`:`metalness`}*(1.-rust)*(1.-snw);${t?` totalEmissiveRadiance += vE.rgb;`:``}`).replace(`#include <normal_fragment_maps>`,o<0&&!t?``:`{ vec3 mn = texture(tNrm,vec3(vUv,${t?`vA.y`:`uMa.y`})).xyz*2.-1.; mn.xy *= ${t?`vA.z`:`uMa.z`}; normal = normalize(tbnOf(-vViewPosition,normal,vUv)*mn); }`)})}var rg=class{d;u0=ro;v0=Ea;tex;par;constructor(e){this.d=e,this.tex=new ui(this.d,176,200,Ct,wr),this.tex.magFilter=this.tex.minFilter=Tt,this.tex.unpackAlignment=1,this.tex.needsUpdate=!0,this.par=new tt(Ta,oo,this.u0,this.v0)}static GLSL=`uniform float uTime; uniform sampler2D tP; uniform vec4 uPd;
        void paddy(inout vec3 cc,inout float r,inout vec3 N,float n2){ vec2 w=vec2(vW.x*uPd.x+vW.z*uPd.y,-vW.x*uPd.y+vW.z*uPd.x)-uPd.zw; vec2 c=w/vec2(22.,12.), i=floor(c); if(i.x<0.||i.y<0.||i.x>=176.||i.y>=200.) return;
          float t=floor(texture2D(tP,(i+.5)/vec2(176.,200.)).r*255.+.5); if(t<.5) return; vec2 f=(c-i)*vec2(22.,12.); float e=min(min(f.x,22.-f.x),min(f.y,12.-f.y)), h=hsh(i), px=max(fwidth(vW.x),fwidth(vW.z));
          bool valley=uSe.w==3.;
          if(valley && t<1.5 && h<.56)t=3.;
          float k=smoothstep(.45,.45+max(.18,px),e+(n2-.5)*.3); float per=t>3.5?1.2:.42; float row=mix(smoothstep(.2,.42,abs(fract(w.y/per)-.5)),.5,smoothstep(per*.25,per*.7,px)); float gap=.75+.5*vn(w*vec2(1.7,2.3)); vec3 a; float sd=0.;
          if(t<1.5) a=mix(vec3(.045,.062,.02),mix(vec3(.095,.185,.028),vec3(.15,.235,.04),h),(1.-row*.62)*gap); else if(t<2.5) a=mix(vec3(.2,.16,.04),mix(vec3(.47,.36,.065),vec3(.36,.35,.07),h),(1.-row*.5)*gap); else if(t<3.5) { /* 剛放水的田：泥水映著天光，一叢一叢的秧苗。太黑會像破圖 */ sd=smoothstep(.27,.42,abs(fract(w.y/.55)-.5))*smoothstep(.2,.4,abs(fract(w.x/.45)-.5)); sd=mix(sd,.16,smoothstep(.12,.4,px)); a=mix(mix(vec3(.105,.098,.072),vec3(.17,.178,.15),n2),vec3(.11,.2,.03),sd); } else a=mix(vec3(.115,.078,.045),vec3(.06,.13,.028)*(.8+h*.5),(1.-row)*smoothstep(.35,.6,gap));
          vec3 bund=mix(cc,vec3(.16,.15,.075),.45);
          if(valley){
            vec2 df=f-vec2(11.,6.);
            vec2 edge=abs(df.x)-5.>abs(df.y)?vec2(sign(df.x),0.):vec2(0.,sign(df.y));
            float bank=smoothstep(.08,.37,e)*(1.-smoothstep(.4,.78,e));
            N=normalize(N-vec3(edge.x*uPd.x-edge.y*uPd.y,0.,dot(edge,uPd.yx))*.6*bank);
            bund=mix(bund,vec3(.16,.23,.045)*(.48+gap*.51),.8)*(1.-bank*.37);
            if(t==3.)a=mix(a,vec3(.21,.33,.38)*(.89+n2*.3),.74*(1.-sd));
            a*=1.-bank*.38;
          }
          cc=mix(bund,a,k); if(t>2.5&&t<3.5){ r=mix(r,mix(.09,.75,sd),k); float wave=valley?.065:.02; N=normalize(mix(N,vec3((vn(w*1.3+uTime*.4)-.5)*wave,1.,(vn(w*1.3+9.-uTime*.3)-.5)*wave),k)); } else N=normalize(mix(N,vec3(N.x*.5,1.,N.z*.5),k*.6)); }`},ig=[3,6,12,24,48,96],ag=class{hf;mesh;core;group=new m;u;at=[];yard=new tt(0,0,0,0);heightTex;coarseTex;constructor(e,t,n,r){this.hf=e,this.at=r.at;let i=new s,a=new s;i.setAttribute(`position`,new va(r.pos,3)),i.setIndex(new va(r.index,1)),a.setAttribute(`position`,i.attributes.position),a.setIndex(new va(r.core,1));let o=(e,t,n)=>{let r=new ui(e,t,n,Ct,ca);return r.magFilter=r.minFilter=Tt,r.needsUpdate=!0,r};this.heightTex=o(e.f,e.nx,e.nz),this.coarseTex=o(e.c,e.cnx,e.cnz);let c=(e,t,n)=>{let r=new ui(e,t,n,dr);return r.magFilter=w,r.minFilter=w,r.needsUpdate=!0,r},l=Array.from({length:6},()=>new ve);this.u={tH:{value:this.heightTex},tC:{value:this.coarseTex},tA:{value:c(t[0],e.nx,e.nz)},tB:{value:c(t[1],e.cnx,e.cnz)},uYard:{value:this.yard},uF:{value:new tt(e.bx0,e.bz0,e.nx,e.nz)},uK:{value:new tt(e.cx0,e.cz0,e.cnx,e.cnz)},uCen:{value:l},tP:{value:n.tex},uPd:{value:n.par},uP0:{value:new tt(0,-999,0,0)},uP1:{value:new tt(0,-999,0,0)}};let u=e=>mh(new se({roughness:1,metalness:0}),e?`terrainCut`:`terrain`,t=>{Object.assign(t.uniforms,this.u);let n=`uniform vec4 uF; uniform vec4 uK; uniform vec2 uCen[6]; varying vec3 vW;`;t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        uniform highp sampler2D tH; uniform highp sampler2D tC; uniform vec3 uCam; ${n}
        float hc(vec2 w){ vec2 p=clamp((w-uK.xy)/24.,vec2(0.),uK.zw-1.001); ivec2 i=ivec2(p); vec2 f=p-vec2(i); return mix(mix(texelFetch(tC,i,0).r,texelFetch(tC,i+ivec2(1,0),0).r,f.x),mix(texelFetch(tC,i+ivec2(0,1),0).r,texelFetch(tC,i+ivec2(1,1),0).r,f.x),f.y);}
        float hAt(vec2 w,int l){ vec2 p=(w-uF.xy)/3.; float r=0.; if(l<3&&p.x>=0.&&p.y>=0.&&p.x<uF.z-.5&&p.y<uF.w-.5) r=texelFetch(tH,ivec2(p+.5),0).r; else r=hc(w); return r;}`).replace(`#include <begin_vertex>`,`int l=int(position.y+.5); float sp=3.*exp2(position.y); vec2 g=position.xz; vec2 w=uCen[l]+g*sp;
        if(l>0){ vec2 e=w-uCen[l-1], ae=abs(e); float mm=max(ae.x,ae.y), B=24.*sp; if(mm<B-.01){ if(ae.x>mm-.01) e.x=e.x<0.?-B:B; if(ae.y>mm-.01) e.y=e.y<0.?-B:B; w=uCen[l-1]+e; } }
        float md=max(abs(w.x-uCam.x),abs(w.y-uCam.z))/sp; float mo=smoothstep(36.,45.,md); float h=hAt(w,l);
        vec2 od=mod(abs(g),2.);
        if(mo>0.&&od.x+od.y>.5){ float a,b; if(od.x>.5&&od.y>.5){ vec2 q=(g-1.)*.5; bool f=mod(abs(q.x+q.y),2.)>.5; vec2 e=f?vec2(1.,-1.):vec2(1.,1.); a=hAt(w+e*sp,l); b=hAt(w-e*sp,l);} else { a=hAt(w+od*sp,l); b=hAt(w-od*sp,l);} h=mix(h,.5*(a+b),mo); }
        vec3 transformed=vec3(w.x,h,w.y); vW=transformed;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        precision highp sampler2DArray; uniform sampler2D tA; uniform sampler2D tB; uniform sampler2DArray tCol; uniform sampler2DArray tNrm; uniform vec4 uYard; uniform vec4 uP0; uniform vec4 uP1; uniform vec4 uSe; uniform float uWet; uniform float uSunMul; ${n}
        float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} ${fh}
        float pet(vec2 p,float dn,vec2 el,float w){ vec2 c=floor(p), f=fract(p)-.5; float h=hsh(c), a=hsh(c+5.3)*6.283, s=sin(a), k=cos(a); f-=(vec2(hsh(c+17.),hsh(c+31.))-.5)*.56; f=vec2(f.x*k-f.y*s,f.x*s+f.y*k)/(el*(.7+.6*hsh(c+47.))); return mix(step(1.-dn,h)*(1.-smoothstep(.7,1.,dot(f,f))),dn*el.x*el.y*3.1,smoothstep(.3,.75,w)); }
        vec3 txr(vec3 c,float k,vec2 u,float s,vec2 a,vec2 b,float far,float vfar){ if(vfar>.002) c=mix(c,textureGrad(tCol,vec3(u*s*.011+.13,k),a*s*.011,b*s*.011).rgb,vfar); if(far<.998) c=mix(textureGrad(tCol,vec3(u*s,k),a*s,b*s).rgb,c,.35+.65*far); return c; }
        ${e?`void bore(vec4 p){ if(p.y<-900.) return; vec3 d=vW-p.xyz; vec2 f=vec2(sin(p.w),-cos(p.w)); float a=dot(d.xz,f), b=dot(d.xz,vec2(-f.y,f.x)); if(a>-1.5&&a<17.&&abs(b)<2.5&&d.y<4.9) discard; }`:``}
        ${rg.GLSL}
        vec3 gN; float gR; float gAO;`).replace(`#include <map_fragment>`,`
        ${e?`bore(uP0); bore(uP1);`:``}
        vec2 fp=(vW.xz-uF.xy)/3.; vec2 cp=(vW.xz-uK.xy)/24.; vec4 ax=vec4(0.);
        float inf=smoothstep(0.,12.,min(min(fp.x,fp.y),min(uF.z-1.-fp.x,uF.w-1.-fp.y))); if(inf<1.) ax=textureLod(tB,(cp+.5)/uK.zw,0.); if(inf>0.) ax=mix(ax,textureLod(tA,(fp+.5)/uF.zw,0.),inf);
        vec2 nn=ax.xy*2.-1.; vec3 N0=vec3(nn.x,sqrt(max(0.,1.-dot(nn,nn))),nn.y);
        float n1=vn(vW.xz/37.), n2=vn(vW.xz/9.), dcam=distance(vW,cameraPosition); float y=vW.y+(n1-.5)*26.;
        float wF=smoothstep(13.,34.,y)*(1.-smoothstep(196.,226.,y)); float wA=smoothstep(196.,226.,y); wF=mix(wF, smoothstep(.6,.8,n1)*.45, (1.-smoothstep(13.,34.,y)));
        float steep=1.-N0.y; float wR=smoothstep(.2,.34,steep+(n2-.5)*.12); float wB=ax.w*(1.-wR*.6);
        vec3 an=abs(N0); vec2 uv=vW.xz; vec2 ur=an.x>an.z?vW.zy:vW.xy; ur=mix(uv,ur,step(.3,steep));
        float far=smoothstep(28.,110.,dcam), vfar=smoothstep(180.,900.,dcam); float LG=wA>.5?2.:(wF>.5?0.:1.); float bl=wA>.5?wA:(wF>.5?wF:1.-max(wF,wA));
        uv.y=-uv.y; ur.y=-ur.y; /* 壓縮貼圖是上下翻過的 */
        vec2 dx=dFdx(uv), dy=dFdy(uv), rx=dFdx(ur), ry=dFdy(ur);
        vec3 cg=txr(texture(tCol,vec3(uv*.42*.137+.31,LG)).rgb,LG,uv,.42,dx,dy,far,vfar); cg*=LG>.5?1.55:1.25; float lum=dot(cg,vec3(.4)); 
        vec3 cb=wA>.5?vec3(.13,.12,.05):(LG<.5?vec3(.075,.062,.028):vec3(.082,.1,.034)); cg=mix(cb*(.7+lum*2.),cg,clamp(bl*2.-.9,.35,1.));
        vec3 ck=cg; if(wB>.25){ ck=mix(textureGrad(tCol,vec3(uv*1.5,4.),dx*1.5,dy*1.5).rgb,textureGrad(tCol,vec3(uv*.011,4.),dx*.011,dy*.011).rgb,far*.8+.2); ck=mix(vec3(dot(ck,vec3(.36))),ck,.4)*vec3(.95,.84,.68); ck=mix(ck,cg*.8,smoothstep(.3,.62,n2)*.75); }
        cg*=mix(vec3(.68,.84,.72),vec3(1.46,1.23,.87),n1)*(.72+.56*n2);
        // 遠處以樹冠色呈現森林
        float woods=(1.-wA)*smoothstep(12.,26.,y)*smoothstep(170.,420.,dcam); float seX=max(uSe.x,smoothstep(284.,336.,vW.y+n1*26.)), cn=0.; /* 高山上終年有雪 */ if(woods+seX+uSe.y+uSe.z>.001) cn=vn(vW.xz/7.)*.6+vn(vW.xz/16.)*.4; cg=mix(cg,mix(vec3(.018,.034,.014),vec3(.055,.085,.03),cn),woods*.92); wR*=1.-woods*.75; float mt=smoothstep(900.,2200.,dcam); if(mt>0.) wR=mix(wR,wR*smoothstep(.3,.62,vn(vW.xz/140.)+N0.y*.1),mt);
        float outcrop=0.;
        if(uSe.w==1.){
          outcrop=smoothstep(.45,.67,steep*1.5+cn*.48+n2*.29-.19)*(1.-wB);
          wR=max(wR,outcrop);
        }
        vec3 cc=cg; if(wR>.002) cc=mix(cg,txr(textureGrad(tCol,vec3(ur*.21*.137+.31,3.),rx*.21*.137,ry*.21*.137).rgb,3.,ur,.21,rx,ry,far,vfar),wR); cc=mix(cc,ck,smoothstep(.25,.75,wB)); 
        vec3 dn=vec3(0.,0.,1.); if(far<.998){ float ns=wR>.5?.21:wB>.5?1.5:.42; dn=(wR>.5?textureGrad(tNrm,vec3(ur*ns,wB>.5?4.:3.),rx*ns,ry*ns):textureGrad(tNrm,vec3(uv*ns,wB>.5?4.:LG),dx*ns,dy*ns)).xyz*2.-1.; } dn.xy*=(1.-far)*(wR>.5?1.5:wB>.5?.74:1.2);
        vec3 T=normalize(vec3(N0.y,-N0.x,0.)), B2=cross(N0,T); gN=N0+T*dn.x*.9-B2*dn.y*.9; if(woods>.001) gN+=woods*vec3(cn-.5,0.,vn(vW.xz/7.+40.)-.5)*1.1; gN=normalize(gN);
        gAO=ax.z; gR=mix(.96,.45,uWet*(.55+.45*wB)); if(y<60.&&wB<.5) paddy(cc,gR,gN,n2);
        if(dot(uYard.zw,uYard.zw)>.5 && dcam<65.){
          vec2 d=vW.xz-uYard.xy;
          float x=dot(d,uYard.zw), z=dot(d,vec2(uYard.w,-uYard.z));
          float yard=(1.-smoothstep(12.,19.,abs(x)))*(1.-smoothstep(55.,65.,dcam))
            *smoothstep(-42.,-25.,z)*(1.-smoothstep(86.,108.,z))*(1.-wR);
          if(yard>.001){
            float grain=vn(vW.xz*2.8), edge=vn(vW.xz*.55), lane=x-5.9+(n2-.5)*.75;
            float rut=1.-smoothstep(.06,.21,abs(abs(lane)-.78)+.08*(grain-.5));
            float grass=smoothstep(.37,.7,edge*.45+n2*.55+.14*(grain-.5)) * smoothstep(1.,2.5,abs(lane));
            float saw=(1.-smoothstep(1.,5.,abs(x+4.)+edge))*(1.-smoothstep(8.,19.,abs(z+10.)));
            float fleck=saw>0.?pet(vW.xz*8.,saw*.72,vec2(.36,.105),8.*length(abs(dx)+abs(dy))):0.;
            vec3 soil=mix(vec3(.165,.095,.048),vec3(.075,.138,.043),grass)*(.53+grain*.66+edge*.25);
            soil*=1.-rut*(.33+.28*edge);
            soil=mix(soil,vec3(.54,.33,.15),.19*saw+.68*fleck);
            cc=mix(cc,soil*(.63+lum*2.2),yard*(1.-wB)*.82);
            gAO=mix(gAO,.64+.36*gAO,yard*.74);
            gR-=yard*rut*(.09+.12*uWet);
          }
        }
        if(seX+uSe.y+uSe.z>.001){ /* 景色：積雪、落花、紅葉 */ float tr=smoothstep(.42,.6,vn(vW.xz/19.+7.)*.6+cn*.4);
          float sn=seX*mix(smoothstep(.62,.8,N0.y+(n2-.5)*.22),.5+.4*cn,woods)*(1.-.45*wB*(1.-far)); vec3 ice=vec3(.7,.75,.83)*(.86+.2*n2);
          if(uSe.w==1.){
            float lip=vn(vec2(dot(vW.xz,vec2(.07,.03)),dot(vW.xz,vec2(-.24,.58)))+n2);
            float drift=lip*.52+cn*.28+n1*.2;
            ice*=mix(vec3(.49,.62,.83),vec3(1.1,1.06,1.),smoothstep(.18,.76,drift));
            gN=normalize(gN+vec3(-.09,0.,.23)*(lip-.5)*sn);
            sn*=1.-outcrop*.96;
          }
          cc=mix(cc,ice,sn); gR=mix(gR,.8,sn);
          cc=mix(cc,mix(vec3(.42,.2,.26),vec3(.8,.5,.57),cn),uSe.y*woods*tr*.9); cc=mix(cc,mix(vec3(.3,.07,.02),vec3(.62,.27,.05),fract(cn*3.7+n1)),uSe.z*woods*tr*.95);
          if(uSe.y+uSe.z>.001){ float cl=vn(vW.xz/2.3+11.)*.55+vn(vW.xz/.8+3.)*.45, dn=clamp(smoothstep(.34,.72,cl*.7+n2*.45)*1.1,0.,.9)*(1.-.75*wB); vec2 q=mat2(.829,.559,-.559,.829)*vW.xz, el=mix(vec2(.3,.19),vec2(.36,.24),uSe.z); vec2 q2=q.yx*7.1+vW.xz*2.3; float p1=pet(q*11.3,dn,el,11.3*length(fwidth(q))), p2=pet(q2,dn*.8,el,length(fwidth(q2))), pt=max(p1,p2)*(1.-far), v=vn(vW.xz*5.);
            cc=mix(cc,mix(vec3(.5,.24,.29),vec3(.72,.42,.48),cl),uSe.y*dn*.32*(1.-far)); cc=mix(cc,mix(vec3(.82,.44,.5),vec3(.95,.66,.7),v),uSe.y*pt*.85); float litter=max(pt*.84,dn*.23);
            if(uSe.w==2.||uSe.w==4.){
              litter=max(litter,smoothstep(.4,.8,cl*.74+n1*.43)*(.42+.48*v)*(1.-wB));
              gN=normalize(gN+vec3(v-.5,0.,cl-.5)*litter*.42*(1.-far));
            }
            cc=mix(cc,mix(vec3(.32,.09,.02),vec3(.69,.32,.06),v),uSe.z*litter*(1.-far)); } }
        cc*=1.-.35*uWet; diffuseColor.rgb=cc*(.45+.55*gAO);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=gR;`).replace(`#include <normal_fragment_begin>`,`float faceDirection=1.; vec3 normal=normalize((viewMatrix*vec4(gN,0.)).xyz); vec3 nonPerturbedNormal=normal;`).replace(`#include <normal_fragment_maps>`,``).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directDiffuse*=mix(gAO,1.,.35); reflectedLight.indirectDiffuse*=gAO; reflectedLight.indirectSpecular*=gAO*.5;`)}),d=this.plain=u(!1),f=this.cutM=u(!0);this.mesh=new I(i,[d,f]),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.matrixAutoUpdate=!1,this.core=new I(a,d),this.core.frustumCulled=!1,this.core.receiveShadow=!0,this.core.matrixAutoUpdate=!1,this.mesh.renderOrder=this.core.renderOrder=1,this.group.add(this.mesh,this.core)}plain;cutM;both=!0;H=new Uint8Array(48);coreCut=!1;seen=[0,0,0,0,0,0];runs=Array.from({length:48},()=>({start:0,count:0,materialIndex:0}));hole(e){if(e.y<-900)return;let t=this.u.uCen.value,n=Math.sin(e.w),r=-Math.cos(e.w),i=this.H;for(let a=-1.5;a<17.6;a+=2.5)for(let o=-2.5;o<3;o+=5){let s=e.x+n*a-r*o,c=e.z+r*a+n*o;for(let e=0;e<6;e++){let n=(s-t[e].x)/ig[e],r=(c-t[e].y)/ig[e],a=Math.max(Math.abs(n),Math.abs(r));if(!(a>50)){if(e&&a<20||(!e&&a<8&&(this.coreCut=!0),!e&&a<5))break;for(let e=0;e<4;e++)i[Math.floor((Math.atan2(n+(e&1?1.1:-1.1),-(r+(e&2?1.1:-1.1)))/(Math.PI*2)+1)*48)%48]=1}}}}sector=-1;update(e){let t=this.u.uCen.value,n=e.position;for(let e=0;e<6;e++){let r=ig[e]*2;t[e].set(Math.round(n.x/r)*r,Math.round(n.z/r)*r)}{let e=this.u.uP0.value,n=this.u.uP1.value,r=this.seen;(r[0]!==t[0].x||r[1]!==t[0].y||r[2]!==e.x||r[3]!==e.z||r[4]!==n.x||r[5]!==n.z)&&(r[0]=t[0].x,r[1]=t[0].y,r[2]=e.x,r[3]=e.z,r[4]=n.x,r[5]=n.z,this.sector=-1,this.H.fill(0),this.coreCut=!1,this.hole(e),this.hole(n),this.core.material=this.coreCut?this.cutM:this.plain)}sg(e,og);let r=this.mesh.geometry,i=0,a=48;if(og.w<=170){let e=48/360,t=Math.floor((og.a-og.w-4+720)*e),n=Math.floor((og.a+og.w+4+720)*e);a=Math.min(48,n-t+1),i=t%48}let o=(i*49+a)*2+ +this.both;if(o===this.sector)return;this.sector=o;let s=r.groups,c=0;for(let e=0;e<a;e++){let t=this.H[(i+e)%48]||this.both&&!e?1:0;if(e&&s[c-1].materialIndex===t){s[c-1].count=this.at[i+e+1]-s[c-1].start;continue}let n=this.runs[c];n.start=this.at[i+e],n.count=this.at[i+e+1]-n.start,n.materialIndex=t,s[c++]=n}s.length=c}},og={a:0,w:180};function sg(e,t){let n=e.matrixWorld.elements,r=e.projectionMatrix.elements,i=(-1+r[8])/r[0],a=(1+r[8])/r[0],o=(-1+r[9])/r[5],s=(1+r[9])/r[5],c=n[1],l=n[5],u=n[9];for(let e=-1;e<2;e+=2){let n=-u*e;if(n>.001&&c*e/n>i&&c*e/n<a&&l*e/n>o&&l*e/n<s){t.w=180;return}}let d=-n[8],f=-n[10],p=Math.atan2(d,-f),m=0,h=0;for(let e=0;e<4;e++){let t=e&1?a:i,r=e&2?s:o,c=n[0]*t+n[4]*r+d,l=n[2]*t+n[6]*r+f,u=Math.atan2(c,-l)-p;u>Math.PI?u-=Math.PI*2:u<-Math.PI&&(u+=Math.PI*2),u<m&&(m=u),u>h&&(h=u)}t.a=(p+(m+h)/2)*57.29578,t.w=(h-m)/2*57.29578}var cg={morning:{zen:3107256,hor:0xb9d3e4,sun:0xffe1b1,sunI:3.6,el:29,az:235,fog:0x9fbcd4,fogSun:0xffe6bd,fogD:7e-4,fogH:75,haze:5e-8,envI:1.2,clouds:.42,cloudCol:0xffffff,exp:.9,overcast:0},mist:{zen:8361893,hor:0xc3cdd0,sun:0xfff0d6,sunI:2.1,el:40,az:215,fog:0xb6c1c2,fogSun:0xf6ecd2,fogD:.0048,fogH:130,haze:4e-7,envI:.95,clouds:.75,cloudCol:0xe4e8ea,exp:.84,overcast:.55},storm:{zen:3888232,hor:8822950,sun:0xc4d6de,sunI:2.1,el:38,az:60,fog:6586506,fogSun:9676454,fogD:.0026,fogH:160,haze:5e-7,envI:2.3,clouds:1,cloudCol:8623776,exp:1.75,overcast:1},dawn:{zen:4158644,hor:0xffd7a2,sun:0xffd09a,sunI:4.6,el:15,az:78,fog:0xa9aec4,fogSun:0xffcf94,fogD:13e-5,fogH:200,haze:28e-9,envI:.95,clouds:.34,cloudCol:0xffd9b8,exp:1,overcast:0},night:{zen:726832,hor:2372686,sun:0xb4c8ee,sunI:.95,el:36,az:262,fog:1187120,fogSun:2043980,fogD:.001,fogH:90,haze:6e-8,envI:1.9,clouds:.22,cloudCol:3820646,exp:1.55,stars:1.3,overcast:0},dusk:{zen:3428479,hor:0xe8b184,sun:0xffd3a4,sunI:3.6,el:19,az:262,fog:0xc6a894,fogSun:0xffc58c,fogD:9e-4,fogH:120,haze:7e-8,envI:1.3,clouds:.4,cloudCol:0xffd9b4,exp:.85,overcast:0},seadawn:{zen:4158644,hor:0xffd7a2,sun:0xffd09a,sunI:4.2,el:23,az:78,fog:0xa9aec4,fogSun:0xffcf94,fogD:13e-5,fogH:200,haze:28e-9,envI:1.9,clouds:.34,cloudCol:0xffd9b8,exp:1,overcast:0},sakura:{zen:4165600,hor:0xe9e1ea,sun:0xfff0dc,sunI:4.1,el:37,az:246,fog:0xd8cbd9,fogSun:0xffeadf,fogD:42e-5,fogH:60,haze:6e-8,envI:1.05,clouds:.3,cloudCol:0xffffff,exp:.84,overcast:0},maple:{zen:3830452,hor:0xf4d2a0,sun:0xffdda6,sunI:4,el:23,az:228,fog:0xbdb6af,fogSun:0xffd193,fogD:7e-4,fogH:70,haze:6e-8,envI:1.3,clouds:.24,cloudCol:0xfff0dc,exp:.9,overcast:0},snow:{zen:8823741,hor:0xdde6ee,sun:0xfff0dc,sunI:2.3,el:32,az:240,fog:0xc2cdd8,fogSun:0xefeae2,fogD:.0019,fogH:120,haze:1e-7,envI:1.05,clouds:.7,cloudCol:0xeff3f7,exp:.7,overcast:.35},stars:{zen:660788,hor:2837884,sun:0xa9c4f4,sunI:.95,el:40,az:262,fog:1517898,fogSun:2769514,fogD:5e-4,fogH:80,haze:4e-8,envI:1.75,clouds:.02,cloudCol:2767960,exp:1.35,stars:3,overcast:0},snowsun:{zen:3832008,hor:0xf0dcc8,sun:0xffe2b8,sunI:4.3,el:24,az:232,fog:0xc4d2e2,fogSun:0xffe6c4,fogD:7e-4,fogH:130,haze:6e-8,envI:1,clouds:.3,cloudCol:0xfff2e4,exp:.7,overcast:0},alpine:{zen:1791668,hor:0xc3dcf0,sun:0xfff3e0,sunI:4.4,el:38,az:236,fog:0xaecbe4,fogSun:0xf4ecdc,fogD:28e-5,fogH:160,haze:4e-8,envI:.95,clouds:.16,cloudCol:0xffffff,exp:.64,overcast:0},alpenglow:{zen:3955346,hor:0xf3b79a,sun:0xffc48e,sunI:3.7,el:21,az:238,fog:0xc9a9ac,fogSun:0xffc79c,fogD:7e-4,fogH:160,haze:6e-8,envI:1.15,clouds:.36,cloudCol:0xffc9b4,exp:.74,overcast:0},snownight:{zen:1188938,hor:4219022,sun:0xc8d8f8,sunI:1.5,el:40,az:262,fog:3361386,fogSun:4875916,fogD:.0014,fogH:100,haze:6e-8,envI:1.7,clouds:.3,cloudCol:5927576,exp:1.2,stars:1.6,overcast:0},rift:{zen:6260390,hor:0xe8cda0,sun:0xffe2b0,sunI:4.4,el:46,az:70,fog:9675684,fogSun:0xf0cf98,fogD:.0019,fogH:160,haze:2e-7,envI:2.1,clouds:.7,cloudCol:0xd8d2c4,exp:1.3,overcast:.3}},lg=new q,ug=new q,dg=[`zen`,`hor`,`sun`,`fog`,`fogSun`,`cloudCol`],fg=[`sunI`,`el`,`az`,`fogD`,`fogH`,`haze`,`envI`,`clouds`,`exp`,`overcast`,`stars`],pg=()=>({zen:new q,hor:new q,sun:new q,fog:new q,fogSun:new q,cloudCol:new q}),mg=class{scene;gl;sun=new aa(0xffffff,3);sky;sea;rain;fog=new _a(0xffffff,.001);cur={...cg.morning};from=this.cur;rainAmt=0;rainT=0;seaOn=!1;inCloud=0;flash=0;extraFog=0;extraFogT=0;tunnel=0;cy={value:226};fall;fu;fallK=0;bloom=new q(0,0,0);u;pm;rt;envScene=new sr;lastEnv=null;ru;constructor(e,t,n,r,i,a,o){this.scene=e,this.gl=t,e.fog=this.fog,e.add(this.sun,this.sun.target);for(let e of dg)this.C[e].set(this.cur[e]),this.C2[e].set(this.target[e]);if(this.sun.castShadow=o>0,o){this.sun.shadow.mapSize.setScalar(o);let e=this.sun.shadow.camera;e.left=e.bottom=-46,e.right=e.top=46,e.near=1,e.far=260,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,this.sun.shadow.intensity=.96}this.u={uZen:{value:new q},uHor:{value:new q},uSC:{value:new q},uCC:{value:new q},uCl:{value:.4},uOv:{value:0},uSt:{value:0},tNoise:{value:wh(`noise`,!1)},uFC:{value:new q},uFl:{value:0},uEnv:{value:0},...R};let c=new yn({uniforms:this.u,side:1,depthWrite:!1,depthTest:!0,toneMapped:!0,vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 vD; uniform vec3 uZen,uHor,uSC,uCC,uFC,uSunDir; uniform float uCl,uOv,uSt,uTime,uFl,uEnv; uniform sampler2D tNoise;
      float fb(vec2 p){ return texture2D(tNoise,p).r*.62+texture2D(tNoise,p*2.7+.3).g*.3+texture2D(tNoise,p*6.1).g*.08; }
      void main(){ vec3 d=normalize(vD); float y=max(d.y,0.), s=max(dot(d,uSunDir),0.);
        vec3 c=mix(uHor,uZen,1.-exp(-y*3.4)); c+=uSC*(pow(s,6.)*.16*(1.-y)+pow(s,60.)*.35+pow(s,900.)*1.6)*(1.-uOv*.9); 
        c+=uSC*smoothstep(.99985,.99994,s)*24.*(1.-uOv)*(1.-uEnv);
        if(y>.012){ vec2 p=d.xz/(d.y+.11)*.045; vec2 w=vec2(uTime*.00045,uTime*.0002); float a=fb(p+w), b=fb(p+w+uSunDir.xz*.012); float cov=mix(.62,.3,uCl); float m=smoothstep(cov,cov+.34,a); float lit=clamp(.62+(a-b)*5.,.25,1.25);
          vec3 cc=uCC*mix(.55,1.05,lit)+uSC*pow(s,8.)*.35*(1.-m*.6); c=mix(c,cc,m*smoothstep(.012,.16,y)*mix(.86,1.,uOv)); }
        c=mix(uFC,c,smoothstep(-.02,.085+uOv*.1,d.y)); if(d.y<0.) c=mix(c,uFC*.42,smoothstep(0.,-.5,d.y)*uEnv);
        if(uSt>0.){ vec2 q=floor(d.xz/(d.y+.4)*190.); float h=fract(sin(dot(q,vec2(12.98,78.2)))*43758.5); c+=vec3(.8,.9,1.)*step(.9965,h)*uSt*smoothstep(.15,.5,y)*(.4+.6*fract(h*77.));
          if(uSt>1.5){ /* 銀河與流星 */ float b=dot(d,normalize(vec3(.86,.16,.48))), k=(uSt-1.5)*smoothstep(.02,.14,y); float m=exp(-b*b*13.)*(.2+1.5*pow(fb(vec2(atan(d.x,d.z)*.16,d.y*.34)),2.)); c+=mix(vec3(.05,.085,.17),vec3(.2,.15,.17),m)*m*k*1.5; vec2 s2=d.xz/(d.y+.55)*64., r=floor(s2), rf=s2-r-.5; float e=fract(sin(dot(r,vec2(39.35,11.13)))*24634.6); vec2 jt=vec2(fract(e*91.7),fract(e*37.1))*.6-.3; float sz=.03+.09*pow(fract(e*193.),4.); c+=mix(vec3(1.,.86,.7),vec3(.72,.85,1.),fract(e*17.))*step(.62-.4*m,e)*smoothstep(sz,sz*.25,length(rf-jt))*k*(.75+.35*sin(uTime*3.+e*90.)); float t=uTime/7., i=floor(t), f=fract(t)*7.; vec2 a=vec2(fract(sin(i*12.9)*437.5)*1.6-.8,.45+.3*fract(sin(i*7.3)*913.1)), v=normalize(vec2(fract(i*.37)-.5,-.45)); vec2 q2=vec2(d.x/max(.2,abs(d.z)),d.y)-a-v*f*.9; float al=dot(q2,v), ac=length(q2-v*al); c+=vec3(1.,.95,.85)*k*2.*smoothstep(.0035,0.,ac)*smoothstep(-.28,0.,al)*step(al,0.)*step(f,.7); } }
        c+=uFl*vec3(.5,.6,.8)*(.35+y); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),l=new mr(1,40,24);this.sky=new I(l,c),this.sky.frustumCulled=!1,this.sky.renderOrder=2,e.add(this.sky);let u=new I(l,c.clone());u.material.uniforms={...this.u,uEnv:{value:1}},u.frustumCulled=!1,this.envScene.add(u),this.pm=new hc(t);let d=[],f=[];for(let e=0;e<=38;e++)for(let t=0;t<=76;t++){let n=9+6200*(e/38)**2.5,r=t/76*Math.PI*2;d.push(Math.cos(r)*n,0,Math.sin(r)*n)}for(let e=0;e<38;e++)for(let t=0;t<76;t++){let n=e*77+t,r=n+76+1;f.push(n,n+1,r,r,n+1,r+1)}let p=new s;p.setAttribute(`position`,new un(d,3)),p.setIndex(f),this.sea=new I(p,new yn({transparent:!0,depthWrite:!1,side:2,uniforms:{...this.u,tH:{value:n},uF:{value:r},tC:{value:i},uK:{value:a},uFogD:{value:0},uCY:this.cy},vertexShader:`uniform vec3 uCam; uniform float uTime,uCY; uniform vec4 uSe; uniform sampler2D tNoise; varying vec3 vW; varying float vH;
      float cl(vec2 p){ vec2 w=vec2(uTime*.9,uTime*.35); float a=textureLod(tNoise,(p+w)/1900.,0.).r, b=textureLod(tNoise,(p+w*1.5)/520.,0.).g; return (a-.5)*52.+(b-.5)*20.; }
      void main(){ vec3 p=position; p.xz+=uCam.xz; float d=length(position.xz); vH=cl(p.xz);
        if(uSe.w==1.) vH=vH*1.55+8.*smoothstep(45.,210.,d);
        p.y=uCY+vH*(.35+.65*smoothstep(30.,400.,d)); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform vec3 uSC,uZen,uHor,uCC,uFC,uSunDir,uFogSun; uniform vec4 uSe; uniform float uTime; uniform highp sampler2D tH; uniform highp sampler2D tC; uniform vec4 uF,uK; uniform sampler2D tNoise; varying vec3 vW; varying float vH;
      float fb(vec2 p){ vec2 w=vec2(uTime*.9,uTime*.35); return texture2D(tNoise,(p+w)/520.).g*.6+texture2D(tNoise,(p+w*1.6)/130.).g*.28+texture2D(tNoise,(p+w*2.)/37.).b*.12; }
      float bh(sampler2D t,vec2 p){ ivec2 i=ivec2(floor(p)); vec2 f=fract(p); return mix(mix(texelFetch(t,i,0).r,texelFetch(t,i+ivec2(1,0),0).r,f.x),mix(texelFetch(t,i+ivec2(0,1),0).r,texelFetch(t,i+ivec2(1,1),0).r,f.x),f.y); }
      void main(){ vec3 v=vW-cameraPosition; float d=length(v); vec3 n=v/d; vec2 p=vW.xz; float e=7.+d*.012; float a=fb(p), ax=fb(p+vec2(e,0.)), az=fb(p+vec2(0.,e));
        vec3 N=normalize(vec3((a-ax)*19./e*3.,1.,(a-az)*19./e*3.)); float l=clamp(dot(N,uSunDir)*1.5+.28,0.,1.3); float s=max(dot(n,uSunDir),0.);
        vec3 c=mix(uZen*.55+uHor*.28, uSC*1.02+uHor*.12, l); c*=.62+.62*smoothstep(.3,.72,a); /* 雲要偏白：照著夕陽整片染黃會像沙丘 */ c=mix(vec3(dot(c,vec3(.3,.5,.2))),c,.5)*1.12; c+=uSC*pow(s,5.)*.35;
        if(uSe.w==1.){
          float crest=smoothstep(-12.,23.,vH+(a-.5)*24.);
          c*=mix(vec3(.54,.66,.86),vec3(1.16,1.11,1.03),crest);
          c+=uSC*crest*pow(1.-abs(dot(N,n)),2.)*.22;
        }
        vec2 q=(p-uF.xy)/3.; float th; if(q.x>1.&&q.y>1.&&q.x<uF.z-2.&&q.y<uF.w-2.) th=bh(tH,q); else th=bh(tC,clamp((p-uK.xy)/24.,vec2(0.),uK.zw-2.));
        float thick=vW.y+(a-.5)*16.-th; float al=smoothstep(-2.,30.,thick)*.97; al*=smoothstep(4.,70.,d); al*=smoothstep(-4.,14.,cameraPosition.y-vW.y+d*.02);
        float f=1.-exp(-d*.00016); c=mix(c,mix(uFC,uFogSun,pow(s,4.)*.8),f); al*=1.-smoothstep(4600.,6100.,d); gl_FragColor=vec4(c,al);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.sea.frustumCulled=!1,this.sea.renderOrder=5,this.sea.visible=!1,e.add(this.sea);let m=new Float32Array(15600),h=new Float32Array(5200);for(let e=0;e<2600;e++){let t=Math.random(),n=Math.random(),r=Math.random();m.set([t,n,r,t,n,r],e*6),h[e*2+1]=1}let g=new s;g.setAttribute(`position`,new va(m,3)),g.setAttribute(`e`,new va(h,1)),this.ru={...R,uA:{value:0},uV:{value:new M(2,-17,1)},uC:{value:new q}},this.rain=new nt(g,new yn({transparent:!0,depthWrite:!1,uniforms:this.ru,vertexShader:`attribute float e; uniform vec3 uCam,uV; uniform float uTime,uA; varying float vA; void main(){ vec3 B=vec3(26.,18.,26.); vec3 p=position*B+uV*uTime; p=mod(p-uCam+B*.5,B)-B*.5+uCam; p-=uV*e*.032; float d=distance(p,uCam); vA=smoothstep(1.,4.,d)*(1.-smoothstep(8.,13.,d))*(1.-e*.8); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA; uniform vec3 uC; varying float vA; void main(){ gl_FragColor=vec4(uC,vA*uA*.5); }`})),this.rain.frustumCulled=!1,this.rain.renderOrder=20,e.add(this.rain);{let t=new Float32Array(6600),n=new Float32Array(2200);for(let e=0;e<1100;e++){let r=Math.random(),i=Math.random(),a=Math.random();t.set([r,i,a,r,i,a],e*6),n[e*2+1]=1}let r=new s;r.setAttribute(`position`,new va(t,3)),r.setAttribute(`e`,new va(n,1)),this.lr={...R,uA:this.ru.uA,uV:this.ru.uV,uP:{value:new M},uD:{value:new M(0,0,-1)},uI:{value:0}},this.lit=new nt(r,new yn({transparent:!0,depthWrite:!1,blending:2,uniforms:this.lr,vertexShader:`attribute float e; uniform vec3 uP,uD,uV; uniform float uTime; varying float vA; void main(){ vec3 B=vec3(24.,11.,24.),C=uP+uD*12.; vec3 p=position*B+uV*uTime; p=mod(p-C+B*.5,B)-B*.5+C; vec3 w=p-uP; float z=dot(w,uD),r=length(w-uD*z); vA=smoothstep(.4,1.6,z)*(1.-smoothstep(7.,24.,z))*(1.-smoothstep(z*.04,z*.34+.3,r))*(1.-e*.7); p-=uV*e*.05; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA,uI; varying float vA; void main(){ gl_FragColor=vec4(vec3(1.,.9,.68),vA*uA*uI); }`})),this.lit.frustumCulled=!1,this.lit.renderOrder=21,this.lit.visible=!1,e.add(this.lit)}this.flakes()}flakes(){let e=new Float32Array(4500),t=new Float32Array(3e3);for(let n=0;n<1500;n++)e.set([Math.random(),Math.random(),Math.random()],n*3),t.set([Math.random(),Math.random()],n*2);let n=new s;n.setAttribute(`position`,new va(e,3)),n.setAttribute(`e`,new va(t,2)),this.fu={...R,uK:{value:1},uL:{value:1},uH:{value:400},uA:{value:0}},this.fall=new ci(n,new yn({transparent:!0,depthWrite:!1,uniforms:this.fu,vertexShader:`attribute vec2 e; uniform vec3 uCam; uniform float uTime,uK,uH,uA; varying float vA; varying vec2 vE; varying float vT; void main(){ vec3 B=vec3(34.,18.,34.); vec3 v=uK<1.5?vec3(1.1,-1.5,.6):vec3(1.3,-.85,.7); vec3 p=position*B+v*uTime*(.7+.6*e.x); p.x+=sin(uTime*1.3+e.y*40.)*(uK<1.5?.35:.8); p.z+=cos(uTime*1.1+e.x*40.)*(uK<1.5?.3:.7); p=mod(p-uCam+B*.5,B)-B*.5+uCam; vec4 q=viewMatrix*vec4(p,1.); float d=-q.z; vA=smoothstep(.7,2.4,d)*(1.-smoothstep(11.,17.,length(p-uCam)))*step(e.x,uK<1.5?uA:uA*.42); vE=e; vT=uTime; gl_Position=projectionMatrix*q; gl_PointSize=vA<=0.?0.:clamp(uH/max(d,.3)*(uK<1.5?.035+.03*e.y:.085+.03*e.y),1.5,46.); }`,fragmentShader:`uniform float uK,uL; varying float vA; varying vec2 vE; varying float vT; void main(){ vec2 q=gl_PointCoord*2.-1.; vec3 c; float a; if(uK<1.5){ a=smoothstep(1.,.25,length(q)); c=vec3(.93,.96,1.); } else { float r=vT*(1.+2.*vE.x)+vE.y*6.28; q=mat2(cos(r),sin(r),-sin(r),cos(r))*q; q.y/=.35+.55*abs(sin(vT*(1.6+vE.y*2.)+vE.x*9.)); a=smoothstep(1.,.8,length(q)+.25*max(0.,q.x)*step(uK,2.5)); c=uK<2.5?mix(vec3(1.,.7,.78),vec3(1.,.88,.91),vE.x):mix(vec3(.72,.16,.04),vec3(.95,.55,.1),vE.x); c*=.82+.3*q.x*.5; } gl_FragColor=vec4(c*uL,a*vA*.92); if(gl_FragColor.a<.02) discard; }`})),this.fall.frustumCulled=!1,this.fall.renderOrder=19,this.fall.visible=!1,this.scene.add(this.fall)}season(e,t,n){R.uSe.value.set(t[0],t[1],t[2],R.uSe.value.w),this.fallK=e,this.fu.uK.value=Math.max(1,e),this.fu.uL.value=n?.62:1}lit;lr;lampRain(e,t,n){this.lr.uP.value.copy(e),this.lr.uD.value.copy(t),this.lr.uI.value=n*.62,this.lit.visible=n>.2&&this.rainAmt>.05}rate=.35;set(e,t=!1,n=.35){this.blending=!t,this.rate=n,this.target={stars:0,...typeof e==`string`?cg[e]:e};{let e=this.target.az-this.cur.az;this.target.az-=Math.round(e/360)*360}for(let e of dg)this.C2[e].set(this.target[e]);if(t){for(let e of dg)this.C[e].copy(this.C2[e]);this.cur={...this.target},this.rainAmt=this.rainT,this.extraFog=this.extraFogT,this.refreshEnv()}}target=cg.morning;C=pg();C2=pg();*ready(){let e=this.gl,t=e.getRenderTarget(),n=new ne(4,4),r=new yi(90,1,.1,100),i=[],a=a=>{e.setRenderTarget(n);try{i.push(...e.compile(a,r))}finally{e.setRenderTarget(t)}};this.apply(),a(this.envScene),yield i;try{let e=this.pm,t=e._cubeMapGenerator,n=Object.prototype.hasOwnProperty.call(t,`render`),r=t.render;e._setSize(256),e._getSourceTarget(!0),t.render=()=>{};try{let t=e._allocateTarget();e._applyPMREM(t),t.dispose()}finally{n?t.render=r:delete t.render}let o=new st(1,1,1);for(let t of[e._ggxMaterial,e._integrationMaterial])a(new I(o,t)),yield i}catch{}n.dispose()}refreshEnv(){this.apply();let e=this.rt;this.rt=this.pm.fromScene(this.envScene,0,.1,100),this.scene.environment=this.rt.texture,e?.dispose(),this.lastEnv={...this.cur}}lastEl=NaN;lastAz=NaN;apply(){let e=this.cur,t=e.el*Math.PI/180,n=e.az*Math.PI/180;(this.lastEl!==t||this.lastAz!==n)&&(this.lastEl=t,this.lastAz=n,R.uSunDir.value.set(Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)));let r=this.C;this.u.uZen.value.copy(r.zen),this.u.uHor.value.copy(r.hor),this.u.uSC.value.copy(r.sun),this.u.uCC.value.copy(r.cloudCol),this.u.uCl.value=e.clouds,this.u.uOv.value=e.overcast,this.u.uSt.value=e.stars??0,this.u.uFC.value.copy(r.fog),this.fog.color.copy(r.fog),R.uFogSun.value.copy(r.fogSun),R.uSunCol.value.copy(r.sun)}t=0;envT=0;blending=!0;update(e,t,n){this.t+=e,R.uTime.value=this.t,R.uCam.value.copy(t),R.uFocus.value.copy(n);let r=this.cur,i=this.target,a=1-Math.exp(-e*this.rate);if(this.blending){for(let e of dg)this.C[e].lerp(this.C2[e],a);for(let e of fg)r[e]=V(r[e]??0,i[e]??0,a)}this.apply(),this.rainAmt=H(this.rainAmt,this.rainT,.5,e),this.extraFog=H(this.extraFog,this.extraFogT,.5,e),this.flash=Math.max(0,this.flash-e*3);let o=t.y,s=this.cy.value,c=this.seaOn?L(s-46,s-14,o)*(1-L(s-2,s+12,o)):0;if(this.inCloud=c,this.fog.density=r.fogD,R.uFogH.value.set(c*.021+this.extraFog,0,r.fogH,r.haze),this.extraFog>.001||c>.05){let e=z(Math.max(this.extraFog*40,c));this.fog.color.lerp(lg.copy(this.C.hor).lerp(r.overcast>.5?this.C.fog:ug.set(0xaab4b8),.5),e*.6),this.u.uFC.value.copy(this.fog.color),this.u.uOv.value=Math.max(this.u.uOv.value,e),this.u.uHor.value.lerp(this.fog.color,e),this.u.uZen.value.lerp(this.fog.color,e*.85),this.u.uCl.value=V(this.u.uCl.value,0,e)}let l=1-.7*this.tunnel,u=r.sunI*(1-.8*c)*l;this.u.uFl.value=this.flash,this.sun.color.copy(this.C.sun).add(this.bloom),this.sun.intensity=u+this.flash*4,R.uSunMul.value=l,this.scene.environmentIntensity=r.envI*l+this.flash*.6,this.gl.toneMappingExposure=V(this.gl.toneMappingExposure,r.exp*(1+.75*this.tunnel),1-Math.exp(-e*2)),this.tunnel>.01&&(this.fog.color.multiplyScalar(1-.96*this.tunnel),R.uFogSun.value.multiplyScalar(1-.96*this.tunnel));let d=this.sun.shadow,f=92/Math.max(1,d.mapSize.x),p=R.uSunDir.value,m=this.sun.target.position.copy(n);if(m.x=Math.round(m.x/f/8)*f*8,m.y=Math.round(m.y/f/8)*f*8,m.z=Math.round(m.z/f/8)*f*8,this.sun.position.copy(m).addScaledVector(p,120),this.sun.target.updateMatrixWorld(),this.sea.visible=this.seaOn&&o>s-16,this.fu.uA.value=H(this.fu.uA.value,this.fallK&&this.tunnel<.5?1:0,2.5,e),this.fall.visible=this.fu.uA.value>.02,this.fu.uH.value=this.gl.domElement.height,this.rain.visible=this.rainAmt>.02&&this.tunnel<.5,this.ru.uA.value=this.rainAmt,this.ru.uC.value.copy(this.C.hor).lerp(lg.set(0xdfe8ee),.5),R.uWet.value=H(R.uWet.value,z(this.rainAmt*1.3),.3,e),R.uWind.value=1+this.rainAmt*1.6,this.envT+=e,this.envT>1.2&&this.lastEnv){this.envT=0;let e=this.lastEnv;Math.abs(e.sunI-r.sunI)+Math.abs(e.overcast-r.overcast)*3+Math.abs(e.exp-r.exp)*3>.5&&this.refreshEnv()}}},hg=ao.indexOf(`broad`),gg={palm:[0,0,1,2],fern:[1,0,1,2],cedar:[2,0,1,1],cypress:[2,1,1,1],bamboo:[3,0,1,1],broad:[3,1,1,1],under:[0,2,2,1],grass:[0,3,2,1],tea:[2,2,1,1],azalea:[2,3,1,1],banana:[3,2,1,2]},J=(e=0,t=0,n=0)=>new M(e,t,n),_g=!1,vg=class{p=[];n=[];u=[];k=[];i=[];vert(e,t,n,r,i,a,o){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.u.push(n,r),this.k.push(i,a,o),this.p.length/3-1}leaf(e,t,n,r,i,a,o,s,c,l=1,u=0){_g&&(u=0,n=n.clone().normalize(),s>3?s=2:s>1&&(n.y-=o*.4,s=1));let[d,f,p,m]=gg[e],h=.003,g=e=>(d+h+e*(p-2*h))/4,_=e=>1-(f+m-h-e*(m-2*h))/4,v=J().crossVectors(n,r).normalize(),y=t.clone(),b=n.clone().normalize(),x=u?[-1,0,1]:[-1,1],S=this.p.length/3;for(let e=0;e<=s;e++){let t=e/s;for(let e of x){let n=y.clone().addScaledVector(v,e*a/2);e&&u&&(n.y-=u*a/2);let r=n.clone().sub(c).normalize().lerp(J(0,1,0),.35).normalize();this.vert(n,r,g((e+1)/2),_(t),0,l*(.62+.38*t),.3+t)}y.addScaledVector(b,i/s),b.y-=o/s,b.normalize()}let C=x.length;for(let e=0;e<s;e++)for(let t=0;t<C-1;t++){let n=S+e*C+t;this.i.push(n,n+1,n+C,n+1,n+C+1,n+C)}}tube(e,t,n,r,i=.55,a=1,o,s=1){_g&&(n=n>12?8:4);let c=this.p.length/3,l=e.length,u=0;for(let c=0;c<l;c++){let d=e[Math.min(l-1,c+1)].clone().sub(e[Math.max(0,c-1)]).normalize(),f=Math.abs(d.y)>.9?J(1,0,0):J(0,1,0),p=J().crossVectors(d,f).normalize(),m=J().crossVectors(d,p);c&&(u+=e[c].distanceTo(e[c-1])*r);for(let r=0;r<=n;r++){let d=r/n*Math.PI*2,f=p.clone().multiplyScalar(Math.cos(d)).addScaledVector(m,Math.sin(d)),h=t[c]*(o?o(d,c/(l-1)):1);this.vert(e[c].clone().addScaledVector(f,h),f,r/n*a,u,s,V(i,1,z(c/(l-1)*3)),c/(l-1)*.3)}}for(let e=0;e<l-1;e++)for(let t=0;t<n;t++){let r=c+e*(n+1)+t,i=r+n+1;this.i.push(r,i,r+1,r+1,i,i+1)}}build(e=!1){let t=new s;if(t.setAttribute(`position`,new un(this.p,3)),t.setAttribute(`normal`,new un(this.n,3)),t.setAttribute(`uv`,new un(this.u,2)),t.setAttribute(`kind`,new un(this.k,3)),t.setIndex(this.i),e){let e=t.attributes.normal.array.slice();t.computeVertexNormals();let n=t.attributes.normal.array;for(let t=0;t<this.k.length/3;t++)this.k[t*3]<.5&&(n[t*3]=e[t*3],n[t*3+1]=e[t*3+1],n[t*3+2]=e[t*3+2])}return t}},yg=(e,t)=>J(Math.cos(e)*Math.cos(t),Math.sin(t),Math.sin(e)*Math.cos(t)),bg=(e,t,n,r,i,a,o,s,c=1)=>()=>{let l=new vg,u=mo(s);l.tube([J(0,-1,0),J(0,.6,0),J(0,t*.5,0),J(0,t*.97,0)],[n*1.5,n,n*.62,.03],8,.5,.5,2);for(let n=0;n<i;n++){let s=n/(i-1),d=t*V(r,.97,s),f=o*(1-s)**c*.9+o*.16;for(let r=0;r<a;r++){let c=r/a*6.283+n*2.4+u()*.7,p=f*(.75+u()*.5);l.leaf(e,J(0,d+(u()-.5)*t/i,0),yg(c,.22+s*.6-.2*u()),J((u()-.5)*1.5,1,(u()-.5)*1.5),p,p*.82,.95-s*.5,2,J(0,d-o*.7,0),.5+.5*s,.35)}}return l.build()},xg={palm:{h:10,w:5.4,make:()=>{let e=new vg,t=mo(1),n=[];for(let e=0;e<=6;e++)n.push(J(.25*Math.sin(e*.4),e/6*8-(e?0:.5),.1*e/6));e.tube(n,[.17,.12,.1,.1,.095,.09,.1],7,.35,.8,1,void 0,2);let r=n[6];e.tube([r,r.clone().add(J(0,1,0))],[.13,.06],7,.3,1,1,void 0,3);for(let n=0;n<10;n++){let i=n*2.4,a=1.15-n*.115;e.leaf(`palm`,r.clone().add(J(0,.8-n*.03,0)),yg(i,a),J(0,1,0),2.7+t()*.4,1.25,1.5,5,r.clone().add(J(0,-.6,0)),1,.45)}return e.build()}},bamboo:{h:11,w:9,make:()=>{let e=new vg,t=mo(2);for(let n=0;n<13;n++){let n=t()*6.28,r=.3+t()*.8,i=.14+t()*.26,a=8+t()*4,o=[];for(let e=0;e<=5;e++){let t=e/5;o.push(J(Math.cos(n)*(r+i*a*t*t),a*t*(1-.1*t*t)-.2,Math.sin(n)*(r+i*a*t*t)))}e.tube(o,[.06,.055,.05,.04,.025,.01],4,.6,.5,1,void 0,3);for(let r=0;r<6;r++){let i=.42+.56*r/5,s=Math.min(4,i*5|0),c=o[s].clone().lerp(o[s+1],i*5-s);e.leaf(`bamboo`,c,yg(n+(t()-.5)*4.5,.35),J(0,1,0),1.7+t()*.7,1.8,1.2,2,J(0,a*.5,0),.7+.3*i,.25)}}return e.build()}},banana:{h:4.6,w:5,make:()=>{let e=new vg,t=mo(3);e.tube([J(0,-.3,0),J(.05,1.2,0),J(0,2.3,0)],[.17,.14,.09],7,.5,1,1,void 0,3);for(let n=0;n<8;n++)e.leaf(`banana`,J(0,2.2,0),yg(n*2.4,1.25-n*.1),J(0,1,0),2.4+t()*.5,.85,1.7,5,J(0,1,0),1,.3);return e.build()}},broad:{h:10,w:9.5,make:()=>{let e=new vg,t=mo(4);e.tube([J(0,-.6,0),J(.1,1.4,0),J(-.1,3.4,.1),J(.2,6.4,0)],[.5,.3,.25,.1],8,.5,.5,2);for(let n=0;n<5;n++){let r=n*1.257+t();e.tube([J(0,2.8+n*.3,0),J(Math.cos(r)*1.4,4.4+t(),Math.sin(r)*1.4),J(Math.cos(r)*2.9,5.7+t(),Math.sin(r)*2.9)],[.15,.09,.04],5,.5)}let n=[J(0,7.6,0)];for(let e=0;e<5;e++){let t=e*1.257+.5;n.push(J(Math.cos(t)*(2.3+e%2*.7),5.1+e*1.7%1.9,Math.sin(t)*(2.3+e%2*.7)))}return n.forEach((n,r)=>{let i=1.15+.5*t();for(let a=0;a<11;a++){let o=1-2*(a+.3)/11,s=Math.sqrt(1-o*o),c=a*2.4+r,l=n.clone().add(J(Math.cos(c)*s*i,o*i*.72,Math.sin(c)*s*i)),u=yg(t()*6.28,.2+t()*1.1);e.leaf(`broad`,l.clone().addScaledVector(u,-.95),u,yg(t()*6.28,.3),1.9,1.9,.1,1,n.clone().add(J(0,-.9,0)),z(.42+.3*(o+1)*.5+.3*(n.y-4.5)/3))}}),e.build()}},cedar:{h:24,w:8,make:bg(`cedar`,24,.34,.26,21,4,3.2,5)},cypY:{h:20,w:9.5,make:bg(`cypress`,20,.4,.2,16,4,3.9,6,.8)},giant:{h:34,w:19,make:()=>{let e=new vg,t=mo(7),n=[],r=[];for(let e=0;e<=12;e++){let t=e/12;n.push(J(Math.sin(t*2.3)*.9,t*27-1.2,Math.sin(t*3.4)*.6)),r.push(2.05*(1-t)**.62+.28+1.3*Math.exp(-t*15))}e.tube(n,r,18,.34,.42,5,(e,t)=>1+(.16*Math.sin(e*5+t*2.4)+.09*Math.sin(e*9-t*5))*(1-t*.55)+.22*Math.max(0,Math.sin(e*4+1))*Math.exp(-t*11));for(let r=0;r<13;r++){let i=.42+.58*r/12,a=r*2.4,o=Math.min(11,i*12|0),s=n[o].clone().lerp(n[o+1],i*12-o),c=(4.6-2.2*i)*(.8+t()*.5),l=s.clone().add(yg(a,.25+t()*.3).multiplyScalar(c));e.tube([s,s.clone().lerp(l,.5).add(J(0,-.3,0)),l],[.42*(1.3-i),.26*(1.3-i),.08],5,.4,.8);for(let n=0;n<8;n++){let n=s.clone().lerp(l,.45+.62*t()).add(J((t()-.5)*2,t()*1.2-.3,(t()-.5)*2));e.leaf(`cypress`,n,yg(t()*6.28,.15+t()*.4),J(0,1,0),3+t(),3.2,.8,2,s.clone().add(J(0,-2,0)),.55+.45*t(),.3)}}for(let t=0;t<9;t++)e.leaf(`cypress`,J(.6,24+t*.75,0),yg(t*2.4,.4),J(0,1,0),3.2-t*.15,3.2,.7,2,J(0,23,0),1,.3);return e.build(!0)}},tfern:{h:6.5,w:6.8,make:()=>{let e=new vg,t=mo(8);e.tube([J(0,-.4,0),J(.1,2,0),J(0,4.3,.1)],[.17,.11,.1],7,.8,.5);for(let n=0;n<13;n++)e.leaf(`fern`,J(0,4.25,.1),yg(n*2.4,1.1-n*.07),J(0,1,0),2.9+t()*.5,1.35,1.45,5,J(0,3,0),.75+.25*t(),.2);return e.build()}},fir:{h:13,w:7,make:bg(`cedar`,13,.26,.1,13,4,2.8,9,.75)},snag:{h:12,w:5,make:()=>{let e=new vg,t=mo(10);e.tube([J(0,-.5,0),J(.1,4,0),J(-.15,8,.1),J(.1,12,0)],[.36,.24,.15,.03],7,.4,.8,1.5);for(let n=0;n<9;n++){let r=3+n*.95,i=n*2.4,a=(2.4-n*.16)*(.6+t()*.7);e.tube([J(0,r,0),J(Math.cos(i)*a*.6,r+.35,Math.sin(i)*a*.6),J(Math.cos(i)*a,r+.9+t()*.6,Math.sin(i)*a)],[.08,.045,.012],4,.5,1)}return e.build()}}},Sg={ufern:[`under`,2.3,1.15],ugrass:[`grass`,2.6,1.3],utea:[`tea`,1.25,1],uaz:[`azalea`,1.15,.95]},Cg=Object.keys(Sg),wg=[[.95,1.05,.62],[.8,.72,.42],[1,1,1],[1,1,1],[.3,.44,.15]];function Tg(e,t,n=!1){let r=new se({map:e===`near`?Eh.value:t,roughness:.72,metalness:0,side:2,alphaTest:.4}),i={value:new ve(44,56)};return r.userData.lod=i,mh(r,`veg`+e+n,t=>{t.uniforms.uL=i,t.uniforms.uSp={value:ao.map(e=>new ve(xg[e].w,xg[e].h))},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${e===`near`?`attribute vec3 kind;`:`attribute vec4 ia,ib,ic; uniform vec2 uSp[10]; varying vec3 vTint;`} uniform float uTime,uWind; uniform vec3 uCam; uniform vec4 uSe; varying vec4 vK; varying vec3 vWp;`).replace(`#include <begin_vertex>`,e===`near`?`vec3 transformed=position; vec3 io=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vK=vec4(kind.xy,distance(io,uCam),fract(io.x*.37+io.z*.73));
        ${n?`/* 積雪蓋住大半草叢，只露出一些 */ if(uSe.x>.5){ transformed*=step(fract(io.x*3.17+io.z*1.93),uSe.w==1. ? .76 : .4); transformed.y*=uSe.w==1. ? 1.25 : .8; }`:``} float wv=sin(uTime*1.3+io.x*.21+io.z*.17)*.6+sin(uTime*2.7+io.x*.5+position.y)*.3; transformed.xz+=wv*uWind*vec2(.022,.014)*position.y*.16*(.3+kind.z); if(kind.x<.5) transformed+=normal*sin(uTime*5.+position.x*3.+position.z*2.+io.x)*.018*uWind*kind.z;`:`vec3 io=ia.xyz; vec3 tc=uCam-io; vec2 fw=normalize(tc.xz+vec2(1e-4)); vec2 sz=uSp[int(ib.x+.5)]*ia.w; vec3 rt=vec3(fw.y,0.,-fw.x); vTint=ib.z>.5?vec3(ib.z*10.+ic.x*2.5):ic.rgb*2.5;
        if(ib.z>1.5&&(uSe.w==2.||uSe.w==4.)) sz.y*=.68+.64*fract(io.x*.37+io.z*.73);
        vec3 wp=rt*position.x*sz.x*(ib.y*2.-1.)+vec3(0.,position.y*sz.y,0.); vec3 transformed=position; vK=vec4(0.,1.,length(tc),fract(io.x*.37+io.z*.73)); vWp=vec3(position.x*2.,position.y,0.);`),e===`imp`&&(t.vertexShader=t.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
vMapUv=vec2(mod(ib.x+.01,5.)/5.,floor(ib.x/5.+.01)*.5)+vec2(uv.x*(1./5.),uv.y*.5);`).replace(`#include <beginnormal_vertex>`,`vec2 fw2=normalize((uCam-ia.xyz).xz+vec2(1e-4)); vec3 objectNormal=normalize(vec3(fw2.y,0.,-fw2.x)*position.x*1.3+vec3(fw2.x,0.,fw2.y)*.6+vec3(0.,.25+position.y*.5,0.));`).replace(`#include <defaultnormal_vertex>`,`vec3 transformedNormal=(viewMatrix*vec4(objectNormal,0.)).xyz;`).replace(`#include <project_vertex>`,`vec4 mvPosition=viewMatrix*vec4(io+wp,1.); gl_Position=projectionMatrix*mvPosition;`).replace(`#include <worldpos_vertex>`,`vec4 worldPosition=vec4(io+wp,1.);`)),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
${e===`imp`?`varying vec3 vTint;`:`precision highp sampler2DArray; uniform sampler2DArray tCol;`} uniform vec2 uL; uniform vec3 uCam,uFocus; uniform vec4 uSe; uniform float uWet; varying vec4 vK; varying vec3 vWp; float ig(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`).replace(`#include <map_fragment>`,`float dz=ig(gl_FragCoord.xy); float fd=smoothstep(uL.x,uL.y,vK.z+(vK.w-.5)*5.); ${e===`near`?`if(fd>dz) discard;`:`if(1.-fd>dz) discard;`}
        ${e===`near`?`vec3 wq=(vec4(vFogMv,0.)*viewMatrix).xyz; float cd=length(wq); if(cd<3.2&&smoothstep(1.,3.2,cd)<dz) discard; vec3 fv=uFocus-cameraPosition; float ft=clamp(dot(wq,fv)/dot(fv,fv),0.,.86); float fq=distance(wq,fv*ft); if(ft>.02&&ft<.85&&fq<2.6&&smoothstep(1.2,2.6,fq)<dz) discard;`:``}
        vec4 tx=texture2D(map,vMapUv); vec2 dx=dFdx(vMapUv*2048.),dy=dFdy(vMapUv*2048.); float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); tx.a*=1.+lod*.22;
        ${e===`near`?`if(vK.x>.5) tx=vec4(vK.x<1.5?texture(tCol,vec3(vMapUv,8.)).rgb*1.5:(vK.x<2.5?vec3(.27,.27,.2):vec3(.16,.23,.07))*(.72+.4*smoothstep(0.,.12,abs(fract(vMapUv.y*2.)-.5))),1.);`:``} /* 色差大於 5 是暗號：10 開頭開花、20 開頭紅葉 */ if(vColor.r>5.&&vK.x<.5){ float lu=dot(tx.rgb,vec3(.33)), hq=fract(vK.w*7.3); ${e===`imp`?`float brn=smoothstep(.02,.1,tx.g-tx.r*.86);`:`float brn=1.;`} vec3 bl=vColor.r<15.?mix(vec3(.78,.27,.22),mix(vec3(1.,.62,.55),vec3(1.,.8,.7),hq),clamp(lu*5.5,0.,1.)):mix(vec3(.24,.05,.015),mix(vec3(.78,.13,.03),vec3(.95,.46,.05),hq),clamp(lu*5.5,0.,1.)); if(vColor.r>15.&&(uSe.w==2.||uSe.w==4.)){
          bl*=mix(vec3(.76,.28,.3),vec3(1.13,1.45,.72),smoothstep(.08,.94,vK.w));
          bl*=.8+.38*min(tx.a,1.);
        }
        tx.rgb=mix(tx.rgb,bl,brn); } diffuseColor*=tx; diffuseColor.rgb*=mix(.4,1.,vK.y)*(1.-.25*uWet);`).replace(`#include <color_fragment>`,`diffuseColor.rgb*=vColor.r>15.?vec3(vColor.r-20.):vColor.r>5.?vec3(vColor.r-10.):vColor.rgb; float seX=max(uSe.x,smoothstep(284.,336.,vWp.y+vK.w*26.)); if(seX>.001){ float up=dot(normalize(vNormal),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)); float det=clamp(dot(tx.rgb,vec3(.33))*${e===`imp`?`7.`:n?`3.`:`3.4`},0.,1.); /* 雪積在朝上、受光的葉面，葉縫和下面留著深綠 */ float sn=seX*smoothstep(.12,.86,up*.72+det*.42+(vK.w-.5)*.22)*mix(.2,1.,vK.y)*${n?`.6`:`.92`}; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.76,.85)*(.62+.46*det),sn); }`).replace(`#include <normal_fragment_begin>`,`float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 sv=normalize((viewMatrix*vec4(uSunDir,0.)).xyz); if(vK.x<.5) normal=normalize(mix(normal,sv,.28)); vec3 nonPerturbedNormal=normal;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
float bk=pow(max(dot(-normalize(vViewPosition),sv),0.),3.); reflectedLight.directDiffuse*=1.+(1.-step(.5,vK.x))*bk*${n?`.35`:`1.5`}; reflectedLight.indirectDiffuse*=mix(.45,1.,vK.y);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=roughness*(1.-.35*uWet);`).replace(`#include <lights_physical_pars_fragment>`,ph),e===`imp`&&(t.fragmentShader=t.fragmentShader.replaceAll(`vColor`,`vTint`))}),r}var Eg=class{gl;caps;group=new m;near=[];shade=[];imp;under=[];cells=new Map;ucells=new Map;lx=1e9;lz=1e9;range=460;undR=46;density=1;count=0;mats=[];geos=[];constructor(e,t){this.gl=e,this.caps=t;let n=Tg(`near`);this.mats.push(n)}*init(){let e=this.caps,t=this.mats[0];yield;let n=new de({depthPacking:ei,side:2,alphaTest:.4,map:Eh.value});n.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 kind; varying float vKk;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vKk=kind.x;`),e.fragmentShader=`varying float vKk;
`+e.fragmentShader.replace(`#include <map_fragment>`,`if(vKk<.5) diffuseColor.a=texture2D(map,vMapUv).a;`)};for(let r of ao){yield;let i=xg[r].make();this.geos.push(i);let a=new Te(i,t,r===`giant`?40:e.near);a.receiveShadow=!0,a.frustumCulled=!1,a.count=0,a.instanceColor=new x(new Float32Array(a.instanceMatrix.count*3),3),this.near.push(a),this.group.add(a),_g=!0;let o=xg[r].make();_g=!1,o.deleteAttribute(`normal`);let s=Ep(new Te(o,t,r===`giant`?40:160));s.customDepthMaterial=n,s.frustumCulled=!1,s.count=0,this.shade.push(s),this.group.add(s)}let r=Tg(`near`,void 0,!0);r.userData.lod.value.set(this.undR-12,this.undR-2),this.mats.push(r);for(let t of Cg){yield;let[n,i,a]=Sg[t],o=new vg;if(t===`ufern`)for(let e=0;e<6;e++){let t=e*2.4,n=.69+.2*e;o.leaf(`fern`,J(0,-.06,0),J(Math.cos(t),n,Math.sin(t)),J(0,1,0),1.3-e*.072,.61-e*.026,1.35,3,J(0,-.5,0),.87+e*.034)}else for(let e=0;e<3;e++){let t=e*1.047+.2,r=J(Math.cos(t),0,Math.sin(t));o.leaf(n,J(-r.z*.08,-.08,r.x*.08),J(-r.z*.12,1,r.x*.12),r.clone().cross(J(0,1,0)).normalize(),a,i,0,1,J(0,-1.2,0),1)}let s=new Te(o.build(),r,e.under);s.receiveShadow=!0,s.frustumCulled=!1,s.count=0,s.instanceColor=new x(new Float32Array(e.under*3),3),this.under.push(s),this.group.add(s)}}fallen(e){this.fm??=(()=>{let e=Tg(`near`);return e.userData.lod.value.set(900,905),e})();let t=ao.indexOf(`cedar`),n=new Te(this.geos[t],this.fm,1);return n.setMatrixAt(0,new F().makeScale(e,e,e)),n.setColorAt(0,new q(1,.98,.85)),n.castShadow=n.receiveShadow=!0,n.customDepthMaterial=this.shade[t].customDepthMaterial,n.frustumCulled=!1,n}fm;atlas;baker;bake(){let e=!!this.atlas,t=this.atlas??=new ne(960,768,{generateMipmaps:!0,minFilter:re,colorSpace:``});t.texture.anisotropy=2;let n=this.baker??=new yn({side:2,uniforms:{map:{value:Eh.value},tCol:R.tCol},vertexShader:`attribute vec3 kind; varying vec2 u; varying vec3 k; varying vec3 n; void main(){u=uv;k=kind;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp sampler2DArray; uniform sampler2D map; uniform sampler2DArray tCol; varying vec2 u; varying vec3 k; varying vec3 n; void main(){ vec4 c=k.x>.5?vec4(k.x<1.5?texture(tCol,vec3(u,8.)).rgb*1.5:(k.x<2.5?vec3(.27,.27,.2):vec3(.16,.23,.07)),1.):texture2D(map,u); if(c.a<.35) discard; c.rgb*=mix(.35,1.,k.y)*(.72+.28*clamp(n.y*.5+n.z*.6+.4,0.,1.)); gl_FragColor=vec4(pow(c.rgb,vec3(1./2.2)),1.); }`}),r=new sr,i=this.gl.getRenderTarget(),a=new q;this.gl.getClearColor(a);let o=this.gl.getClearAlpha();this.gl.setClearColor(2898460,0),this.gl.setRenderTarget(t),this.gl.clear();let s=this.gl.autoClear;if(this.gl.autoClear=!1,ao.forEach((e,i)=>{let a=xg[e],o=new I(this.geos[i],n);r.add(o);let s=new ea(-a.w/2,a.w/2,+a.h,0,-50,50);s.position.set(0,0,0),t.viewport.set(i%5*192,(i/5|0)*384,192,384),t.scissor.copy(t.viewport),t.scissorTest=!0,this.gl.setRenderTarget(t),this.gl.render(r,s),r.remove(o)}),t.scissorTest=!1,t.viewport.set(0,0,960,768),this.gl.setRenderTarget(i),this.gl.autoClear=s,this.gl.setClearColor(a,o),e)return;let c=Tg(`imp`,t.texture);this.mats.push(c),c.alphaTest=.3;let l=c.onBeforeCompile;c.onBeforeCompile=(e,t)=>{l.call(c,e,t),e.fragmentShader=e.fragmentShader.replace(`vec4 tx=texture2D(map,vMapUv);`,`vec4 tx=texture2D(map,vMapUv); tx.rgb=pow(tx.rgb/max(tx.a,.35),vec3(2.2));`)};let u=new dn(1,1).translate(0,.5,0),d=new v,f=this.caps.imp;d.index=u.index;for(let e of[`position`,`normal`,`uv`])d.setAttribute(e,u.attributes[e]);d.instanceCount=0,d.setAttribute(`ia`,this.ia=new x(new Float32Array(f*4),4)),d.setAttribute(`ib`,this.ib=new x(new Uint8Array(f*4),4)),d.setAttribute(`ic`,this.ic=new x(new Uint8Array(f*4),4,!0)),this.imp=new I(d,c),this.imp.frustumCulled=!1,this.group.add(this.imp);for(let e of[...this.near,...this.under])e.renderOrder=.4;this.imp.renderOrder=.5,this.redo()}ia;ib;ic;fx=1e9;fz=1e9;la=0;lw=0;clearBank(e,t,n=1){let r=e.elements,i=Math.floor(r[12]/64),a=Math.floor(r[14]/64),o=new Map,s=new Map,c=e=>{let n=e.x-r[12],i=e.z-r[14],a=n*r[0]+i*r[2],o=n*r[8]+i*r[10];return t?!t(a,o):a<0||a>17||o<-4||o>45};for(let e=-n;e<=n;e++)for(let r=-n;r<=n;r++){let n=(i+e+500)*2e3+a+r+1e3,l=this.cells.get(n),u=t&&this.ucells.get(n);if(u&&(s.set(n,u),this.ucells.set(n,u.filter(c))),!l)continue;let d=l.filter(c);d.length<l.length&&(o.set(n,l),this.cells.set(n,d))}return this.redo(),()=>{for(let[e,t]of o)this.cells.set(e,t);for(let[e,t]of s)this.ucells.set(e,t);this.redo()}}redo(){this.lx=this.fx=1e9}*fill(e,t,n=!1){for(let[r,i]of[[`t`,this.cells],[`u`,this.ucells]]){let{d:a,key:o,at:s}=e[r];for(let e=0;e<o.length;e++){if(t){let r=(Math.floor(o[e]/2e3)-500)*64+32,i=(o[e]%2e3-1e3)*64+32;if((r-t.x)**2+(i-t.z)**2>600**2!==n)continue}let r=[];for(let t=s[e]*7,n=s[e+1]*7;t<n;t+=7)r.push({x:a[t],y:a[t+1],z:a[t+2],s:a[t+3],r:a[t+4],k:a[t+5],c:a[t+6]});i.set(o[e],r),this.count+=r.length,e&15||(yield)}}this.redo()}setRange(e,t,n){this.range=e,this.undR=t,this.mats[0].userData.lod.value.set(n-4,n),this.mats[2]?.userData.lod.value.set(n-4,n),this.mats[1].userData.lod.value.set(t-7,t-2),this.redo()}se=0;landscape=0;season(e){let t=e[1]?1:e[2]?2:0;(t!==this.se||this.landscape!==R.uSe.value.w)&&(this.landscape=R.uSe.value.w,this.se=t,this.redo())}kind(e){return this.se&&e.k!==9&&e.k!==hg&&ao[e.k]!==`giant`&&e.c*57%1<(this.landscape===4?.13:this.landscape===2?.34:.56)?hg:e.k}tint(e,t){let n=t===9?1.5:1,r=(.78+e*.42)*(t<20?1.18:1);if(i_[0]=r*n*(1+(e*7%1-.5)*.28),i_[1]=r*n,i_[2]=r*n*(1-(e*13%1-.5)*.22),t>=20){let e=wg[t-20];i_[0]*=e[0],i_[1]*=e[1],i_[2]*=e[2]}else if(this.se&&t===hg)return i_[0]=i_[1]=i_[2]=.72+e*.34,this.se;return 0}put(e,t,n,r=n.s,i=r){let a=e.instanceMatrix.array,o=t*16,s=Math.cos(n.r)*r,c=Math.sin(n.r)*r;a[o]=s,a[o+1]=0,a[o+2]=-c,a[o+3]=0,a[o+4]=0,a[o+5]=i,a[o+6]=0,a[o+7]=0,a[o+8]=c,a[o+9]=0,a[o+10]=s,a[o+11]=0,a[o+12]=n.x,a[o+13]=n.y,a[o+14]=n.z,a[o+15]=1}crown(e,t){let n=e.x*.37+e.z*.73;return t===hg&&this.se===2&&(this.landscape===2||this.landscape===4)?e.s*(.68+.64*(n-Math.floor(n))):e.s}color(e,t,n,r){let i=this.tint(n,r),a=e.instanceColor.array,o=t*3;a[o]=i_[0]+i*10,a[o+1]=i_[1]+i*10,a[o+2]=i_[2]+i*10}send(e,t){for(let n=0;n<e.length;n++){let r=e[n],i=t[n];if(r.count=i,r.visible=i>0,!i)continue;r.instanceMatrix.clearUpdateRanges(),r.instanceMatrix.addUpdateRange(0,i*16),r.instanceMatrix.needsUpdate=!0;let a=r.instanceColor;a&&(a.clearUpdateRanges(),a.addUpdateRange(0,i*3),a.needsUpdate=!0)}}update(e,t){if(!this.imp)return;let n=Math.floor(e.x/64),r=Math.floor(e.z/64);es(e.x-this.fx,e.z-this.fz)>11&&this.far(e,n,r);let i=Math.abs(t.a-this.la)%360;if(i>180&&(i=360-i),es(e.x-this.lx,e.z-this.lz)<5&&i+Math.max(0,t.w-this.lw)<11)return;this.lx=e.x,this.lz=e.z,this.la=t.a;let a=0;this.lw=t.w;let o=this.mats[0].userData.lod.value.y+6,s=(t.w+12)/57.29578,c=s>1.5,l=Math.cos(s),u=Math.sin(s),d=Math.sin(t.a/57.29578),f=-Math.cos(t.a/57.29578);a_.fill(0),o_.fill(0),s_.fill(0);let p=(e,t,n)=>{if(c)return!0;let r=n/u,i=e+d*r,a=t+f*r;return i*d+a*f>l*Math.sqrt(i*i+a*a)};for(let t=-1;t<=1;t++)for(let i=-1;i<=1;i++){let s=(n+t+500)*2e3+r+i+1e3,c=this.cells.get(s),l=this.ucells.get(s),u=this.undR;if(c)for(let t of c){let n=t.x-e.x,r=t.z-e.z;if(n*n+r*r>o*o)continue;let i=this.kind(t),s=this.shade[i];if(this.near[i],o_[i]<s.instanceMatrix.count&&this.put(s,o_[i]++,t,t.s,this.crown(t,i)),p(n,r,xg[ao[i]].w*t.s*.55)){let e=e_[a]??={t,k:i,d:0};a++,e.t=t,e.k=i,e.d=n*n+r*r}}if(l)for(let t of l){let n=t.x-e.x,r=t.z-e.z;if(n*n+r*r>u*u||this.density<1&&t.c>this.density||!p(n,r,1.4))continue;let i=this.under[t.k];s_[t.k]>=i.instanceMatrix.count||(this.color(i,s_[t.k],t.c,t.k===1&&t.y<205?24:20+t.k),this.put(i,s_[t.k]++,t))}}for(let e=a;e<e_.length;e++)e_[e].d=1e12;e_.sort(t_);let m=0,h=this.undR*this.undR;for(let e=0;e<a;e++){let t=e_[e],n=this.near[t.k];if(!(a_[t.k]>=n.instanceMatrix.count)&&(a_[t.k]||(n.renderOrder=.4+m++*.005),this.color(n,a_[t.k],t.t.c,t.k),this.put(n,a_[t.k]++,t.t,t.t.s,this.crown(t.t,t.k)),t.d<h&&(this.landscape===3&&t.k<3||this.landscape===1&&t.k===8))){let e=t.k===1||t.k===8?3:0,n=this.under[e],r=t.t;s_[e]<n.instanceMatrix.count&&(this.color(n,s_[e],r.c,20+e),this.put(n,s_[e]++,r,r.s*(e?2.7:1.43),1.14+r.c*.67))}}this.send(this.near,a_),this.send(this.shade,o_),this.send(this.under,s_)}far(e,t,n){this.fx=e.x,this.fz=e.z;let r=this.range,i=Math.max(0,this.mats[0].userData.lod.value.y-18),a=Math.ceil(r/64),o=this.ia.array,s=this.ib.array,c=this.ic.array,l=0;for(let[u,d]of r_(a)){let a=this.cells.get((t+u+500)*2e3+n+d+1e3);if(a)for(let t of a){let n=t.x-e.x,a=t.z-e.z,u=n*n+a*a;if(u>r*r||u<i*i||l>=this.caps.imp||this.density<1&&u>3600&&t.c>this.density)continue;let d=this.kind(t),f=this.tint(t.c,d),p=l*4;l++,o[p]=t.x,o[p+1]=t.y,o[p+2]=t.z,o[p+3]=t.s,s[p]=d,s[p+1]=+(t.c>.5),s[p+2]=f,c[p]=Math.min(255,i_[0]*102),c[p+1]=Math.min(255,i_[1]*102),c[p+2]=Math.min(255,i_[2]*102)}}this.imp.geometry.instanceCount=l;for(let e of[this.ia,this.ib,this.ic])e.clearUpdateRanges(),e.addUpdateRange(0,l*4),e.needsUpdate=!0}},e_=[],t_=(e,t)=>e.d-t.d,n_=new Map,r_=e=>{let t=n_.get(e);if(!t){t=[];for(let n=-e;n<=e;n++)for(let r=-e;r<=e;r++)t.push([n,r]);t.sort((e,t)=>e[0]**2+e[1]**2-t[0]**2-t[1]**2),n_.set(e,t)}return t},i_=new Float32Array(3),a_=new Int32Array(16),o_=new Int32Array(16),s_=new Int32Array(8),Y=(e=0,t=0,n=0)=>new M(e,t,n),c_=[[442,-1],[730,-1],[1480,1]],l_=.762,u_={rock:[3,3,1,.95,0,0,0,.94],ballast:[4,4,1.2,1,0,0,0,.72],rail:[-1,9,.15,.34,.95,.25,1,0,9144194],timber:[5,5,1,.95,0,0,0,.94,8219226],wood:[5,5,1,.85,0,0,0,.94],stone:[6,6,1,.95,0,0,0,.94],roof:[7,7,1,.75,0,0,0,.94],bark:[8,8,1,1,0,0,0,.94],paint:[-1,9,.25,.5,0,.45,1,.94],iron:[-1,9,.35,.55,.75,.6,1,.94,5987422],plaster:[-1,9,.5,.95,0,.6,0,.94],lamp:[-1,9,0,.8,202,0,0,0,3353116],win:[-1,9,0,.15,200,0,0,0,1581343],lampion:[-1,9,0,.7,201,0,0,.3],flag:[-1,9,0,.9,0,0,0,0]};function X(e,t,n=0,r=new F){let i=e.pos(t,{x:0,y:0,z:0}),a=e.at(e.th,t);return r.makeRotationY(-a),r.setPosition(i.x+Math.cos(a)*n,i.y,i.z+Math.sin(a)*n),r}var d_={qz:-4.3,sk:-4.3,ws:-4.3,yd:-4.3},f_=e=>t=>d_[e.id]*e.side*L(e.a-62,e.a-18,t)*(1-L(e.b+14,e.b+58,t)),p_=class{hf;home;group=new m;M=function(){let e=mh(new se({color:1450015,roughness:.08,metalness:0,transparent:!0,opacity:.42,envMapIntensity:1.6}),`glass`);return{arch:ng({arch:u_}),glass:e}}();sl;sc=new Map;lx=1e9;lz=1e9;la=0;chunks=[];signals=[];wires;pole=[];boards=[];lampPos=[];tunnels=[];crossing;range=620;late=[];far(e,t,n){let r=e.pos((t+n)/2,{x:0,y:0,z:0}),i=this.home;return!!i&&Math.hypot(r.x-i.x,r.z-i.z)>800+(n-t)/2}constructor(e,t){this.hf=e,this.home=t}backdrop;undress(){this.backdrop?.removeFromParent(),this.backdrop?.traverse(e=>{e instanceof I&&e.geometry.dispose()}),this.backdrop=void 0}*dress(e,t){let n=this.backdrop=new m,r=this.hf,i=mo(730);this.group.add(n);let a=(e,t,n)=>{let i=X(e,t,n),a=i.elements;return a[13]=r.height(a[12],a[14]),i};if(e===`s1`||e===`s3`||e===`s4`){let t=new mt(1).scale(1.45,.84,1),o=e===`s1`?385:2380,s=e===`s1`?1090:3220;for(let e=o;e<s;e+=280){let o=new K;for(let n=e;n<Math.min(e+280,s);n+=16+i()*19){if(cs.inStruct(n))continue;let e=i()<.5?-1:1,s=e*(9+i()*12);for(let c=0;c<4;c++){let l=a(cs,n+i()*6,s+e*i()*4).elements;if(r.trackDist(l[12],l[14])<8||ss.some(([e,t,n])=>(e-l[12])**2+(t-l[14])**2<(n+2)**2))continue;let u=(.45+i()*1.6)*(1-c*.17);o.tint(.41,.46,.54).at(l[12],l[13]-.16*u,l[14],()=>o.add(`rock`,t,.38),i()*6,.35*i(),i()-.5,u)}}n.add(o.build(this.M)),yield}}else if(t){let e=new K;for(let[t,n]of c_){let r=n<0;for(let i of[-1,1])e.in(a(U,t+i*1.85,n*8),()=>{for(let t of[-1.4,1.4])for(let n of[-.83,.83])e.tint(1.3).box(`timber`,n,1.06,t,.095,2.97,.095,0);for(let t=-3;t<=3;t++)t%2?e.tint(.9,.72,.43):r===(i===1)?e.tint(.64,.076,.025):e.tint(.04,.29,.27),e.box(`flag`,0,2.5,t*.48,2.66,.07,.481,0,1,[0,0,n*.19]),e.box(`flag`,-n*1.27,2.13,t*.48,.06,.28,.48,0);e.tint(1.35).box(`wood`,-n*.65,.36,0,.68,.95,2.9,0);for(let t=-1;t<=1;t++){e.tint(1.7,1.3,.9).box(`wood`,-n*.65,.9,t*.88,.65,.22,.8,0);for(let r=0;r<6;r++)e.tint(...t===0?[.42,.54,.045]:t===i?[.89,.29,.018]:[.65,.042,.018]),e.sphere(`paint`,-n*.65+(r%2-.5)*.24,1.03,t*.88+(r%3-1)*.23,.14,5,3)}});yield}n.add(e.build(this.M))}else if(e===`m1`||e===`r1`)for(let[e,t,r,i]of[[224,-1,31,46],[489,1,27,38],[960,-1,30,43],[1250,1,50,32]]){let o=new K,s;for(let n=-2;n<=2;n++){let r=a(U,e+32*n,t*(24+n*4)),i=Y(0,5.9,0).applyMatrix4(r);if(o.in(r,()=>{o.tint(.96).cylY(`timber`,0,2.82,0,.135,6.7,6,.086),o.box(`timber`,0,5.68,0,1.8,.14,.14,0);for(let e of[-.7,0,.7])o.tint(.5,.61,.57).cylY(`stone`,e,5.88,0,.09,.27,5)}),s){let e=i.clone().lerp(s,.5);e.y-=.82,o.tint(.18).beam(`iron`,s,e,.038,.038),o.beam(`iron`,e,i,.038,.038)}s=i}for(let n of[-1,1])o.in(a(U,e+11*n,t*(n<0?r:i)),()=>{let e=3.4+n*.53;o.tint(.67,.47+n*.13,.29+n*.18).box(`plaster`,0,e/2-.5,0,6,e+1,9,0),o.extrude(`plaster`,[[-3,e],[3,e],[0,e+.98]],9),o.tint(.68).box(`stone`,0,0,0,6.2,1.2,9.2,0);for(let t of[-1,1]){o.tint(1.5,.72,.43).box(`roof`,t*1.8,e+.38,0,4,.2,10.6,0,.5,[0,0,-t*.34]);for(let e of[-2.7,0,2.7])o.tint(.24).box(`wood`,t*3.04,1.54,e,.12,1.47,1.45,0)}});n.add(o.build(this.M)),yield}n.traverse(e=>{e.updateMatrix(),e.matrixAutoUpdate=!1})}*make(){this.M;let e=[{p:U,a:0,b:U.len},{p:Eo,a:118,b:Eo.len},{p:yo,a:118,b:yo.len},{p:cs,a:400,b:cs.len},{p:wo,a:vo,b:wo.len}];for(let t of ls)if(d_[t.id]){let n=So[t.path];e.push({p:n,a:Math.max(1,t.a-62),b:Math.min(n.len,t.b+58),off:f_(t),flat:!0})}this.wires=this.poles(),yield;for(let t of e)yield*this.run(t);let t=new st(1.62,.13,.2);{let e=t.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*.12+.01,e.getY(t)*1.2)}{let e=Array.from(t.index.array);e.splice(18,6),t.setIndex(e)}{let e=new K;e.tint(1.24,1.36,1.5),e.add(`timber`,t),this.sl=new Te(e.pack(u_),ng({arch:u_}),700)}this.sl.frustumCulled=!1,this.sl.receiveShadow=!0,this.group.add(this.sl);for(let e of[U,yo,cs])for(let t of e.structs)if(t.kind!==`tunnel`){let n=()=>t.kind===`trestle`?this.trestle(e,t.a,t.b):e===cs?this.steel(e,t.a,t.b):this.girder(e,t.a,t.b);this.far(e,t.a,t.b)?this.late.push(n):(n(),yield)}else this.tunnel(e,t.a,t.b,t.name),yield;let n=ls.filter(e=>this.far(So[e.path],e.a,e.b));for(let e of ls)n.includes(e)||(yield*this.station(e),yield);for(let e of n)this.late.push(()=>{for(let t of this.station(e));});this.buffer(U,U.len),this.buffer(Eo,Eo.len),this.gate=this.buffer(yo,yo.len),this.buffer(cs,cs.len);for(let e of cs.rack)this.cog(cs,e.a,e.b);this.spurEnd();for(let[e,t,n]of[[U,os+4,-1],[Eo,rs+4,1],[ns,vo-3,-1]])this.switchStand(e,t,n);yield,this.level(),yield,this.scenery(),yield,this.signs(),yield;{let e=v_(this.boards,2048);e.frustumCulled=!1,this.group.add(e)}let r=this.boards.length;n.length&&this.late.push(()=>{let e=v_(this.boards.slice(r),2048);e.frustumCulled=!1,this.group.add(e)}),this.group.traverse(e=>{e.updateMatrix(),e.matrixAutoUpdate=!!e.userData.live})}gate;open(e){for(let t of this.gate.children)t.visible=!e}put(e,t,n,r,i=!0){let a=e.build(this.M,i);return this.group.add(a),this.chunks.push({o:a,x:t,z:n,r,pane:a.children.find(e=>e.name===`glass`)}),a}*run(e){let t=this.M,{p:n}=e,r=e.off??(()=>0);for(let i=e.a;i<e.b-1;i+=160){let a=Math.min(e.b,i+160),o=()=>{let o=Math.ceil((a-i)/2),s=new K,c=s.buf(`ballast`),l=s.buf(`rail`),u=new K,d=u.buf(`ballast`),f=u.buf(`rail`),p=-1,m=0,h=-1,g=-1,_=new F,v=Y(),y=Y(),b=(i+a)/2,x=n.pos(b,{x:0,y:0,z:0}),S=[[-2.15,-.95,.5],[-1.3,-.2,.8],[-.95,-.15,.85],[.95,-.15,.85],[1.3,-.2,.8],[2.15,-.95,.5]],C=[[-.062,-.11,-1,.3],[-.03,-.075,-1,.28],[-.028,-.004,-1,.5],[-.022,0,0,1.25],[.022,0,0,1.25],[.028,-.004,1,.5],[.03,-.075,1,.28],[.062,-.11,1,.3]];for(let t=0;t<=o;t++){let s=Math.min(a,i+t*2),u=r(s);X(n,s,0,_);let b=n.inStruct(s),x=b&&b.kind!==`tunnel`,w=t===o||!(t&1);if(!x&&!(e.off&&Math.abs(u)<1.2)){let e=c.p.length/3;for(let[e,t,n]of S)y.set(e+u,t,0).applyMatrix4(_),c.p.push(y.x,y.y,y.z),v.set(Math.abs(e)>1.2?Math.sign(e)*.6:0,.8,0).transformDirection(_),c.n.push(v.x,v.y,v.z),c.u.push((e+u)*.72,s*.72),c.c.push(n,n,n);if(w){let t=d.p.length/3;for(let t of[0,1,4,5]){let n=(e+t)*3;d.p.push(c.p[n],c.p[n+1],c.p[n+2]),d.n.push(c.n[n],c.n[n+1],c.n[n+2]),d.u.push(c.u[(e+t)*2],c.u[(e+t)*2+1]),d.c.push(1,1,1)}if(h>=0)for(let e=0;e<3;e++)d.i.push(h+e,h+e+1,t+e,h+e+1,t+e+1,t+e);h=t}if(p>=0)for(let t=0;t<5;t++)c.i.push(p+t,p+t+1,e+t,p+t+1,e+t+1,e+t);p=e}else p=h=-1;let T=l.p.length/3;for(let e of[-1,1])for(let[t,n,r,i]of C)y.set(e*.403+t+u,n,0).applyMatrix4(_),l.p.push(y.x,y.y,y.z),v.set(r,r?.15:1,0).transformDirection(_),l.n.push(v.x,v.y,v.z),l.u.push(t*2,s*.5),l.c.push(i,i*(i<1?.82:1),i*(i<1?.7:1));if(t)for(let e of[0,8])for(let t=0;t<7;t++){let n=m+e+t,r=T+e+t;l.i.push(n,n+1,r,n+1,r+1,r)}if(m=T,w){let e=f.p.length/3;for(let e of[0,3,4,7,8,11,12,15]){let t=(T+e)*3;for(let[e,n]of[[f.p,l.p],[f.n,l.n],[f.c,l.c]])e.push(n[t],n[t+1],n[t+2]);f.u.push(l.u[(T+e)*2],l.u[(T+e)*2+1])}if(g>=0)for(let t of[0,4])for(let n=0;n<3;n++)f.i.push(g+t+n,g+t+n+1,e+t+n,g+t+n+1,e+t+n+1,e+t+n);g=e}}if(!e.off){for(let e of this.pole)if(e.p===n&&e.s>=i&&e.s<a)for(let t of[s,u])t.in(e.F,()=>{t.tint(1.5),t.cylY(`timber`,0,0,0,.1,7.4,t===s?7:4,.065,!0),t.box(`timber`,0,3.2,0,1.3,.1,.1,0)})}if(!c.p.length)for(let e of[s,u])e.bufs.delete(`ballast`);let w=this.put(s,x.x,x.z,80,!1),T=u.build(t,!1),E=w.children[0],D=this.chunks[this.chunks.length-1];w.add(T),D.near=E,D.far=T,T.visible=!1};this.far(n,i,a)?this.late.push(o):(o(),yield)}for(let t=e.a+.3;t<e.b;t+=.64){let i=r(t);if(e.off&&Math.abs(i)<1.3)continue;n.inStruct(t)?.kind;let a=n.pos(t,{x:0,y:0,z:0}),o=n.at(n.th,t),s=a.x+Math.cos(o)*i,c=a.z+Math.sin(o)*i,l=(Math.floor(s/48)+500)*2e3+Math.floor(c/48)+1e3,u=this.sc.get(l);u||this.sc.set(l,u=[]),u.push(s,a.y,c,o,t*7.31%1)}}trestle(e,t,n){let r=new K,i=Math.round((n-t)/5.2),a=new F,o=`timber`,s=[null],c=mo(5),l=(t,n,r)=>Y(n,r,0).applyMatrix4(X(e,t,0,a));for(let u=0;u<=i;u++){let d=t+(n-t)*u/i;X(e,d,0,a);let f=e.pos(d,{x:0,y:0,z:0}),p=Math.min(...[-3,0,3].map(e=>{let t=l(d,e,0);return this.hf.height(t.x,t.z)}))-f.y-.4;X(e,d,0,a);let m=Math.min(p,-.8),h=.72+c()*.3;r.tint(h,h,h),r.in(a.clone(),()=>{r.box(o,0,-.62,0,3,.3,.3,0,1);let e=Math.max(1,Math.round((-m-.7)/5.2)),t=(e,t,n)=>e+Math.sign(e)*(-n-.7)*t;for(let[e,n]of[[-.42,.02],[.42,.02],[-1.15,.17],[1.15,.17]])r.beam(o,Y(e,-.75,0),Y(t(e,n,m),m,0),.27,.27);for(let n=0;n<e;n++){let i=V(-.8,m+.3,n/e),a=V(-.8,m+.3,(n+1)/e),s=t(1.15,.17,i)+.25,c=t(1.15,.17,a)+.25;r.box(o,0,a,0,c*2,.22,.16,0,1),r.beam(o,Y(-s,i-.1,.19),Y(c,a,.19),.08,.2),r.beam(o,Y(s,i-.1,-.19),Y(-c,a,-.19),.08,.2)}});let g=[];for(let e=0;e<6;e++){let t=-2.6-e*5;if(t<m+.5)break;let n=1.15+(-t-.7)*.17;g.push([l(d,-n,t),l(d,n,t),l(d,-n,t+2.6-5),l(d,n,t-2.4)])}let _=s[0];if(_)for(let e=0;e<Math.min(g.length,_.length);e++)for(let t of[0,1])r.beam(o,_[e][t],g[e][t],.12,.2),(u+e)%2&&e+1<Math.min(g.length,_.length)&&r.beam(o,_[e][t],g[e+1][t],.1,.18);if(s[0]=g,u<i){let e=t+(n-t)*(u+1)/i;r.tint(.85);for(let t of[-.62,-.38,.38,.62])r.beam(o,l(d,t,-.36),l(e,t,-.36),.2,.3);for(let t of[-.92,.92])r.beam(o,l(d,t,-.04),l(e,t,-.04),.14,.12);r.tint(.95),r.beam(o,l(d,1.35,-.12),l(e,1.35,-.12),.62,.06);for(let t of[.5,.98])r.beam(o,l(d,1.66,t),l(e,1.66,t),.05,.07);r.beam(o,l(d,1.66,-.3),l(d,1.66,1.02),.08,.08);let a=(d+e)/2;r.beam(o,l(a,1.66,-.3),l(a,1.66,1.02),.08,.08),r.beam(o,l(d,1.1,-.5),l(d,1.7,-.2),.1,.1)}}r.tint(1);for(let i of[t-.6,n+.6])r.in(X(e,i),()=>{r.box(`stone`,0,-1.9,0,4.4,3.2,1.4,.05,.33)});let u=e.pos((t+n)/2,{x:0,y:0,z:0});this.put(r,u.x,u.z,70)}stream;girder(e,t,n){let r=new K,i=new F;r.tint(.34,.42,.36);for(let a=0;a<8;a++){let o=t+(n-t)*a/8,s=t+(n-t)*(a+1)/8;for(let t of[-.85,.85]){let n=Y(t,-.75,0).applyMatrix4(X(e,o,0,i)),a=Y(t,-.75,0).applyMatrix4(X(e,s,0,i));r.beam(`paint`,n,a,.035,1.05,.5);for(let e of[.52,-.52])r.beam(`paint`,n.clone().setY(n.y+e),a.clone().setY(a.y+e),.32,.04,.5);r.in(X(e,o,0,i),()=>{r.box(`paint`,t,-.75,0,.26,1,.03,0);for(let e=0;e<6;e++)r.rivet(`paint`,t+Math.sign(t)*.02,-1.15+e*.16,.06,Math.sign(t),0,0,.02)})}r.in(X(e,o,0,i),()=>r.beam(`paint`,Y(-.8,-1.1,0),Y(.8,-1.1,-4),.08,.08))}r.tint(1);for(let i of[t,n,(t+n)/2])r.in(X(e,i),()=>r.box(`stone`,0,-4.3,0,3.4,5.9,1.5,.06,.33));let a=e.pos((t+n)/2,{x:0,y:0,z:0});this.put(r,a.x,a.z,25);let o=new I(new dn(9,130,6,40).rotateX(-Math.PI/2),mh(new se({color:2376764,roughness:.08,metalness:.1,transparent:!0,opacity:.86}),`water`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vUv=uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
precision highp sampler2DArray; uniform sampler2DArray tNrm; varying vec2 vUv; uniform float uTime;`).replace(`#include <normal_fragment_maps>`,`vec2 wq=vUv*vec2(3.,40.); vec3 w1=texture(tNrm,vec3(wq+vec2(0.,uTime*.12),9.)).xyz*2.-1.; vec3 w2=texture(tNrm,vec3(wq*1.7-vec2(.1,uTime*-.2),9.)).xyz*2.-1.; normal=normalize(normal+(viewMatrix*vec4(w1.x+w2.x,0.,w1.y+w2.y,0.)).xyz*.35);`)}));this.stream=o,o.geometry.computeVertexNormals();let s=e.at(e.th,(t+n)/2)+Math.PI/2;o.rotation.y=-s,o.position.set(a.x,this.hf.height(a.x,a.z)+.55,a.z),o.receiveShadow=!0,this.group.add(o),this.chunks.push({o,x:a.x,z:a.z,r:60})}steel(e,t,n){let r=new K,i=Math.round((n-t)/9),a=new F,o=(t,n,r)=>Y(n,r,0).applyMatrix4(X(e,t,0,a)),s=[.62,.1,.05];for(let c=0;c<i;c++){let l=t+(n-t)*c/i,u=t+(n-t)*(c+1)/i;r.tint(...s);for(let e of[-.95,.95]){r.beam(`paint`,o(l,e,-1),o(u,e,-1),.04,1.5,.5);for(let t of[-.28,-1.74])r.beam(`paint`,o(l,e,t),o(u,e,t),.34,.05,.5)}r.beam(`paint`,o(l,-.95,-1.7),o(u,.95,-1.7),.09,.09),r.beam(`paint`,o(l,.95,-1.7),o(l,-.95,-1.7),.09,.09),r.tint(.9);for(let e of[-.72,.72])r.beam(`timber`,o(l,e,-.02),o(u,e,-.02),.16,.12);r.tint(...s);for(let e of[-1.55,1.55]){for(let t of[.45,.95])r.beam(`paint`,o(l,e,t),o(u,e,t),.05,.05);for(let t of[l,(l+u)/2])r.beam(`paint`,o(t,e,-.3),o(t,e,.98),.06,.06),r.beam(`paint`,o(t,e*.6,-.32),o(t,e,-.28),.08,.06)}r.tint(.8);for(let e of[-1.25,1.25])r.beam(`timber`,o(l,e,-.22),o(u,e,-.22),.56,.05);if(c&&!(c%2)){let t=Math.min(...[-2.6,0,2.6].map(e=>{let t=o(l,e,0);return this.hf.height(t.x,t.z)}))-e.at(e.y,l)-.5,n=-1.8,i=n-t;if(i<1)continue;let c=Math.max(1,Math.round(i/4.5)),u=e=>1+(n-e)*.13,d=(t,n,r)=>Y(t,n,r).applyMatrix4(X(e,l,0,a));r.tint(...s);for(let e of[-1.5,1.5])for(let i of[-1,1])r.beam(`paint`,d(i*u(n),n,e),d(i*u(t),t,e),.24,.24);for(let e=0;e<c;e++){let i=V(n,t,e/c),a=V(n,t,(e+1)/c),o=u(i),s=u(a);for(let e of[-1.5,1.5])r.beam(`paint`,d(-o,i,e),d(s,a,e),.08,.12),r.beam(`paint`,d(o,i,e),d(-s,a,e),.08,.12),r.beam(`paint`,d(-s,a,e),d(s,a,e),.12,.14);for(let e of[-1,1])r.beam(`paint`,d(e*o,i,-1.5),d(e*s,a,1.5),.08,.1),r.beam(`paint`,d(e*s,a,-1.5),d(e*s,a,1.5),.1,.12)}r.tint(1);for(let n of[-1.5,1.5])for(let i of[-1,1])r.in(X(e,l,0,a),()=>r.box(`stone`,i*u(t),t-.1,n,1.1,1.5,1.1,.05,.33));r.tint(...s)}}r.tint(1);for(let i of[t-.7,n+.7])r.in(X(e,i),()=>r.box(`stone`,0,-2.4,0,4.4,4.4,1.6,.05,.33));let c=e.pos((t+n)/2,{x:0,y:0,z:0});this.put(r,c.x,c.z,(n-t)/2+6)}cog(e,t,n){let r=new F,i=(t,n,i)=>Y(n,i,0).applyMatrix4(X(e,t,0,r));for(let r=t;r<n;r+=56){let t=Math.min(n,r+56),a=new K;a.tint(1.05);for(let e=r;e<t;e+=4){let n=Math.min(t,e+4);for(let t of[-.085,.085])a.beam(`rail`,i(e,t,.005),i(n,t,.005),.022,.13)}let o=a.buf(`rail`);for(let e=r;e<t;e+=.16){let t=o.p.length/3,n=[i(e,-.075,.05),i(e,.075,.05),i(e+.055,.075,.062),i(e+.055,-.075,.062),i(e+.07,.075,-.03),i(e+.07,-.075,-.03)];for(let e of n)o.p.push(e.x,e.y,e.z),o.n.push(0,1,0),o.u.push(0,0),o.c.push(1.5,1.5,1.45);o.i.push(t,t+1,t+2,t,t+2,t+3,t+3,t+2,t+4,t+3,t+4,t+5)}let s=e.pos((r+t)/2,{x:0,y:0,z:0});this.put(a,s.x,s.z,28,!1),this.chunks[this.chunks.length-1].r=-200}for(let[r,i]of[[t,1],[n,-1]]){let t=new K;t.in(X(e,r,2.15),()=>{t.tint(.86),t.cylY(`paint`,0,.5,0,.045,2.1,8)});let n=e.pos(r,{x:0,y:0,z:0});this.put(t,n.x,n.z,3),this.boards.push({t:`cog`+i,w:.78,h:.78,x:2.15,y:1.7,z:.06,ry:0,m:X(e,r),round:!0,o:{bg:`#1c4f86`,fg:`#fff`,w:160,h:160,font:``},draw:e=>{e.fillStyle=`#1c4f86`,e.fillRect(0,0,160,160),e.translate(80,80),e.fillStyle=`#fff`;for(let t=0;t<10;t++)e.rotate(Math.PI/5),e.fillRect(-9,-62,18,24);e.beginPath(),e.arc(0,0,44,0,7),e.fill(),e.fillStyle=`#1c4f86`,e.beginPath(),e.arc(0,0,20,0,7),e.fill(),i<0&&(e.rotate(-.8),e.fillStyle=`#c23a2a`,e.fillRect(-9,-76,18,152))}})}}tunnel(e,t,n,r){let i=new K,a=new F,o=[[-2.1,-.6,1,0],[-2.1,.9,1,0],[-2.1,2.3,1,0]];for(let e=1;e<8;e++){let t=Math.PI*(1-e/8);o.push([Math.cos(t)*2.1,2.3+Math.sin(t)*2.1,-Math.cos(t),-Math.sin(t)])}o.push([2.1,2.3,-1,0],[2.1,.9,-1,0],[2.1,-.6,-1,0]);let s=i.buf(`stone`),c=Y(),l=Y(),u=Math.ceil((n-t)/3),d=0;for(let r=0;r<=u;r++){let i=t-.4+(n-t+.8)*r/u;X(e,i,0,a);let f=s.p.length/3,p=0;if(o.forEach(([e,t,n,d],f)=>{f&&(p+=Math.hypot(e-o[f-1][0],t-o[f-1][1])),c.set(e,t,0).applyMatrix4(a),l.set(n,d,0).transformDirection(a),s.p.push(c.x,c.y,c.z),s.n.push(l.x,l.y,l.z),s.u.push(i*.33,p*.33);let m=Math.min(r,u-r),h=V(1,.5,z(m/4));s.c.push(h*.8,h*.78,h*.74)}),r)for(let e=0;e<o.length-1;e++)s.i.push(d+e,f+e,d+e+1,d+e+1,f+e,f+e+1);d=f}for(let[r,a]of[[t,1],[n,-1]])i.in(X(e,r),()=>i.at(0,0,0,()=>{let e=new lr([new ve(-6.4,-1.4),new ve(6.4,-1.4),new ve(6.4,4.4),new ve(4.6,6.2),new ve(-4.6,6.2),new ve(-6.4,4.4)]),t=new ii;t.moveTo(-2.1,-1.3),t.lineTo(-2.1,2.3),t.absarc(0,2.3,2.1,Math.PI,0,!0),t.lineTo(2.1,-1.3),t.closePath(),e.holes.push(t);let n=new pi(e,{depth:1,bevelEnabled:!1});i.tint(1),i.add(`stone`,n,.33),i.box(`stone`,0,6.35,.5,10,.4,1.3,.05,.33);for(let e of[-3.4,3.4])i.box(`stone`,e,2.2,1.15,.9,7.4,.5,.05,.33);for(let e=0;e<=12;e++){let t=Math.PI*e/12;i.tint(.82+e%2*.16),i.at(Math.cos(t)*2.3200000000000003,2.3+Math.sin(t)*2.3200000000000003,1.08,()=>i.box(`stone`,0,0,0,e===6?.8:.58,.54,.3,.03,.5),0,0,t)}i.tint(1);for(let e of[-1,1])i.box(`stone`,e*7.9,.9,-1.6,.7,4.6,5,.05,.33,[0,e*-.35,0])},a>0?0:Math.PI));i.tint(1);for(let r=t+14;r<n-8;r+=24)i.in(X(e,r),()=>{i.box(`iron`,-1.95,2.5,0,.16,.1,.12,0),i.sphere(`lamp`,-1.86,2.42,0,.07)});let f=e.pos((t+n)/2,{x:0,y:0,z:0});this.put(i,f.x,f.z,(n-t)/2+15);for(let[i,a]of[[t,1],[n,-1]])this.boards.push({t:r,w:2.6,h:.62,x:0,y:5.45,z:a>0?1.02:-1.02,ry:a>0?0:Math.PI,m:X(e,i),o:{bg:`#d8d2c2`,fg:`#1b1a17`,w:512,h:122,font:`700 84px "Noto Serif TC","PMingLiU",serif`}});let p=e.pos(t,{x:0,y:0,z:0}),m=e.pos(n,{x:0,y:0,z:0});this.tunnels.push({a:new tt(p.x,p.y,p.z,e.at(e.th,t)),b:new tt(m.x,m.y,m.z,e.at(e.th,n)+Math.PI),c:Y(f.x,f.y,f.z)})}*station(e){let t=So[e.path],n=(e.a+e.b)/2,r=e.b-e.a,i=new K,a=e.side,o=e.kind===`main`;i.in(X(t,n),()=>i.at(0,0,0,()=>{let t=e=>e*a;if(i.tint(.95),i.box(`stone`,t(2.9),-.22,0,3.1,1.25,r,.03,.4),i.tint(.42,.405,.37),i.box(`plaster`,t(2.9),.42,0,3.24,.07,r+.1,.02,.5),i.tint(.95,.78,.25),i.box(`paint`,t(1.62),.461,0,.12,.012,r,0),o){i.tint(.62,.6,.56),i.box(`stone`,t(7),.05,0,6.6,.7,10.4,.03,.4),i.tint(.78,.6,.44);for(let[e,n,r,a]of[[4.3,0,.12,9],[8.899999999999999,0,.12,9],[6.6,-4.5,4.6,.12],[6.6,4.5,4.6,.12]])i.box(`wood`,t(e),1.85,n,r,2.9,a,0,.85);for(let e of[-4.5,4.5])i.at(t(6.6),3.3,e,()=>i.extrude(`wood`,[[-2.3,0],[2.3,0],[0,1.55]],.1,0,.85));i.tint(.42,.3,.22);for(let e of[-4.5,-1.5,1.5,4.5])i.box(`wood`,t(4.25),1.85,e,.16,2.9,.16,.01),i.box(`wood`,t(4.3-2.1),.35+1.35,e,.16,2.7,.16,.01),i.beam(`wood`,Y(t(4.3-2.1),2.4,e),Y(t(3),3.05,e),.08,.1);i.box(`wood`,t(4.3-2.1),3.08,0,.16,.18,9.6,.01);for(let e of[-3,3]){i.tint(.3,.22,.16),i.box(`wood`,t(4.3-.07),1.95,e,.1,1.5,2.1,.01),i.box(`glass`,t(4.175),1.95,e,.02,1.34,1.94,0),i.tint(.86,.82,.74);for(let n of[-.5,0,.5])i.box(`paint`,t(4.16),1.95,e+n,.03,1.36,.05,0);i.box(`paint`,t(4.16),1.95,e,.03,.05,1.96,0)}i.tint(.36,.25,.17),i.box(`wood`,t(4.3-.07),1.5,0,.1,2.2,1.5,.01),i.tint(1),i.box(`lamp`,t(3.8),2.65,0,.16,.2,.16,0);let e=(e,n,r,o,s)=>{let c=[Y(t(e),n,s),Y(t(e),n,-s),Y(t(r),o,-s),Y(t(r),o,s)],l=Math.hypot(r-e,o-n),u=[[0,0],[s,0],[s,l*.5],[0,l*.5]],d=a>0;i.quad(`roof`,d?c:[c[1],c[0],c[3],c[2]],d?u:[u[1],u[0],u[3],u[2]]),i.tint(.3,.24,.2),i.beam(`wood`,Y(t(e),n-.09,s),Y(t(e),n-.09,-s),.1,.16);for(let a of[s,-s])i.beam(`wood`,Y(t(e),n-.08,a),Y(t(r),o-.08,a),.08,.18);i.tint(1)};i.tint(1),e(3.55,3,6.6,5.05,5.2),e(9.649999999999999,3,6.6,5.05,-5.2),e(4.3-2.7,2.95,4,3.55,5),i.tint(.55),i.cylZ(`roof`,t(6.6),5.08,0,.14,10.5,8),i.tint(.5,.4,.3),i.box(`wood`,t(2.6999999999999997),2.9,0,2.3,.04,9.8,0);let n=r/2-9;i.tint(.7);for(let[e,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.beam(`timber`,Y(t(6.2+e*1.25),-.3,n+r*1.25),Y(t(6.2+e),3.8,n+r),.22,.22);for(let e of[1.6,3.7])for(let r of[-1,1])i.box(`timber`,t(6.2),e,n+r*1.1,2.5,.18,.16,0),i.box(`timber`,t(6.2+r*1.1),e,n,.16,.18,2.5,0);i.tint(.82,.66,.5),i.cylY(`wood`,t(6.2),5.1,n,1.5,2.4,20,1.42),i.tint(.4);for(let e of[4.2,5,5.9])i.cylY(`iron`,t(6.2),e,n,1.52,.07,20);i.tint(.8),i.lathe(`roof`,t(6.2),6.28,n,[[1.75,0],[.02,.75]],16),i.tint(.35),i.pipe(`iron`,[[t(4.8),4.2,n],[t(3.6),4.1,n],[t(2.6),3.9,n],[t(2.3),3.2,n]],.09,8)}else{i.tint(.7,.55,.42);for(let e of[-2,2])for(let n of[2.7,4.2])i.box(`wood`,t(n),1.6,e,.13,2.3,.13,.01);i.box(`wood`,t(4.25),1.3,0,.06,1.6,4,0,.85),i.box(`wood`,t(3.95),.85,0,.42,.06,3.4,.01),i.tint(.9),i.box(`roof`,t(3.4),2.9,0,2.5,.08,5,0,.5,[0,0,a*.16])}i.tint(.2,.27,.24);for(let e of[-r/2+4,-r/6,r/6+6,r/2-4])i.cylY(`iron`,t(4.15),1.95,e,.045,3.1,8),i.pipe(`iron`,[[t(4.15),3.45,e],[t(3.9),3.7,e],[t(3.6),3.55,e]],.025,6),i.lathe(`iron`,t(3.6),3.36,e,[[.2,0],[.06,.16],[.02,.2]],12),i.sphere(`lamp`,t(3.6),3.36,e,.075);for(let e of o?[-9,9,14]:[]){i.tint(.6,.44,.3),i.box(`wood`,t(3.95),.88,e,.44,.05,1.7,.01),i.box(`wood`,t(4.16),1.22,e,.05,.34,1.7,.01),i.tint(.25);for(let n of[-.7,.7])i.box(`iron`,t(3.95),.66,e+n,.4,.4,.05,0)}i.tint(.92,.9,.84);for(let e=-r/2;e<=r/2;e+=2)(!o||Math.abs(e)>6)&&i.box(`paint`,t(4.42),.85,e,.09,.9,.09,.01);if(o)for(let e of[-1,1])for(let n of[.75,1.1])i.box(`paint`,t(4.42),n,e*(r/4+3),.04,.09,r/2-6,0);else for(let e of[.75,1.1])i.box(`paint`,t(4.42),e,0,.04,.09,r,0);i.tint(.3,.24,.2);for(let e of[-.95,.95])i.box(`wood`,t(3.7),1.15,r/4+e,.1,1.5,.1,.01);i.box(`wood`,t(3.7),1.78,r/4,.1,.95,2.15,.01),i.tint(.95,.9,.82);let s=-(e.stop-n);{let r=-(e.a+10-n);i.box(`paint`,t(1.75),.95,r,.06,1.1,.06,0),i.tint(.8,.1,.06),i.box(`paint`,t(1.75),1.55,r,.05,.34,.34,.01),i.tint(.95,.9,.82)}i.box(`paint`,t(1.75),.95,s,.06,1.1,.06,0),i.tint(.8,.1,.06),i.box(`paint`,t(1.75),1.55,s,.05,.34,.34,.01)})),yield;let s=t.pos(n,{x:0,y:0,z:0});this.put(i,s.x,s.z,60),yield;let c=ls.indexOf(e),l=ls[c+1]?.name??``,u=ls[c-1]?.name??``,d=X(t,n);this.boards.push({t:e.name,w:2.05,h:.85,x:3.63*a,y:1.78,z:r/4,ry:-a*Math.PI/2,m:d,o:{bg:`#efeadd`,fg:`#1d1c1a`,w:512,h:212,font:``},draw:b_(e.name,u,l,bo(t.y[e.stop]))}),o&&this.boards.push({t:e.name+`驛`,w:1.9,h:.5,x:(4.3-2.24)*a,y:3,z:0,ry:-a*Math.PI/2,m:d,o:{bg:`#3a271b`,fg:`#e9dcc0`,w:384,h:100,font:`700 72px "Noto Serif TC","DFKai-SB",serif`}});for(let e of[-r/2+4,-r/6,r/6+6,r/2-4])this.lampPos.push(Y(3.6*a,3.3,e).applyMatrix4(d));e.id!==`yt`&&this.signals.push(new m_(this,t,e.b+26,e.side)),e.a>60&&this.signals.push(new m_(this,t,e.a-105,e.side))}addSignal(e,t,n){let r=new m_(this,e,t,n);return this.signals.push(r),r}buffer(e,t){let n=new K;n.in(X(e,t-1),()=>{n.tint(.9);for(let e of[-.45,.45])n.beam(`timber`,Y(e,-.3,0),Y(e,1.05,0),.24,.24),n.beam(`timber`,Y(e,-.25,-1.8),Y(e,.85,-.1),.2,.2);n.tint(.75,.12,.08),n.box(`paint`,0,.85,.2,1.9,.34,.18,.02),n.tint(.95);for(let e of[-.6,0,.6])n.box(`paint`,e,.85,.296,.22,.34,.01,0)});let r=e.pos(t,{x:0,y:0,z:0});return this.put(n,r.x,r.z,4)}spurEnd(){let e=new K,t=wo;for(let n=To;n<wo.len-6;n+=3)e.in(X(t,n),()=>{e.tint(1.35,1.2,.95),e.box(`ballast`,0,-.02+go(n,1)*.02,0,.5,.1,3.05,0,.7);for(let t of[-.75,.75])e.box(`ballast`,t,-.05,0,.55,.14,3.05,0,.7)});e.in(X(t,wo.len-4),()=>{e.tint(1.3,1.15,.9),e.at(0,-.7,-3,()=>e.add(`ballast`,new mr(3.4,16,8,0,Math.PI*2,0,Math.PI/2).scale(1,.62,1.2),.7))});let n=t.pos(t.len-120,{x:0,y:0,z:0});this.put(e,n.x,n.z,150),this.buffer(t,t.len-3)}switchStand(e,t,n){let r=new K;r.in(X(e,t),()=>r.at(n*1.75,-.2,0,()=>{r.tint(.25),r.box(`iron`,0,.1,0,.5,.16,.34,.02),r.cylY(`iron`,0,.6,0,.035,1,8),r.beam(`iron`,Y(0,.15,0),Y(n*.55,.7,.1),.04,.05),r.tint(.85,.12,.08),r.cylY(`paint`,0,1.18,0,.2,.02,16),r.box(`paint`,0,1.3,0,.34,.2,.02,0),r.tint(.95),r.sphere(`paint`,n*.57,.73,.1,.075),r.tint(.3),r.box(`iron`,n*-.7,.02,0,1.3,.035,.06,0)}));let i=e.pos(t,{x:0,y:0,z:0});this.put(r,i.x,i.z,4)}level(){let e=new K,t=X(U,396),n=this.hf,r=Y(),i=[],a=[],o=e.buf(`plaster`),s=-1;for(let e=-95;e<=95;e+=3){let i=o.p.length/3;for(let i of[-2.2,0,2.2]){r.set(e,0,i).applyMatrix4(t);let a=1-L(2.2,9,Math.abs(e));r.y=V(n.height(r.x,r.z)+.09,t.elements[13]-.012,a),o.p.push(r.x,r.y,r.z),o.n.push(0,1,0),o.u.push(e*.3,i*.3);let s=.2+(i?.02:0);o.c.push(s,s,s*1.02)}if(s>=0)for(let e of[0,1])o.i.push(s+e,s+e+1,i+e,s+e+1,i+e+1,i+e);s=i}e.in(t,()=>{for(let t of[-1,1])e.at(t*3.3,0,t*2.8,()=>{e.tint(.9),e.cylY(`paint`,0,1.4,0,.06,3.2,8),e.tint(.95,.8,.2);for(let t of[-.78,.78])e.box(`paint`,0,2.75,0,1.25,.16,.03,0,1,[0,0,t]);e.tint(.08),e.box(`paint`,0,2.05,0,.8,.26,.08,.01),e.tint(.4),e.box(`iron`,-t*.1,.75,0,.3,.8,.3,.01)})}),this.truck(e,t,13,-1.1,Math.PI/2,[.1,.28,.55]),this.truck(e,t,-14.5,1.1,-Math.PI/2,[.86,.84,.78]);let c=U.pos(396,{x:0,y:0,z:0});this.put(e,c.x,c.z,95);for(let e of[-1,1]){let n=new K;for(let t=0;t<9;t++)n.tint(...t%2?[.9,.75,.1]:[.08,.08,.08]),n.box(`paint`,-e*(.3+t*.52),0,0,.52,.1,.05,0);let r=n.build(this.M),o=new m;o.add(r),r.position.set(0,0,0),o.applyMatrix4(new F().makeTranslation(e*3.2,1.1,e*2.8)),o.updateMatrix();let s=new m;s.applyMatrix4(t),s.add(o),o.rotation.z=-e*1.4,o.userData.e=e,o.userData.live=!0,this.group.add(s),i.push(o),this.chunks.push({o:s,x:c.x,z:c.z,r:20});for(let n of[-.26,.26]){let r=mh(new se({color:3147013,emissive:0xff1a08,emissiveIntensity:0}),`lamp`),i=new I(new mr(.1,10,8),r);i.position.set(e*3.3+n,2.05,e*2.8+e*.06),i.applyMatrix4(t),this.group.add(i),a.push(r),this.chunks.push({o:i,x:c.x,z:c.z,r:5,lit:r})}}this.crossing={arms:i,lights:a,s:396}}truck(e,t,n,r,i,a){let o=Y(n,0,r).applyMatrix4(t),s=this.hf.height(o.x,o.z)+.1-t.elements[13];e.in(t,()=>e.at(n,s,r,()=>{e.tint(...a),e.box(`paint`,0,.95,-1.35,1.5,1,1.25,.1),e.at(0,1.45,-1.3,()=>e.extrude(`paint`,[[-.72,0],[.72,0],[.62,.52],[-.62,.52]],.95,.03)),e.tint(1),e.box(`glass`,0,1.68,-1.84,1.2,.42,.04,0,1,[-.16,0,0]);for(let t of[-1,1])e.box(`glass`,t*.7,1.68,-1.3,.03,.36,.66,0);e.tint(...a),e.box(`paint`,0,.78,.55,1.5,.1,2.5,.01);for(let t of[-1,1])e.box(`paint`,t*.73,.98,.55,.05,.34,2.5,.01);e.box(`paint`,0,.98,1.78,1.5,.34,.05,.01),e.tint(.12);for(let t of[-1.25,1.1])for(let n of[-1,1])e.cylX(`paint`,n*.64,.32,t,.31,.2,16);e.tint(.6);for(let t of[-1.25,1.1])for(let n of[-1,1])e.cylX(`iron`,n*.75,.32,t,.16,.02,12);e.tint(.9);for(let t of[-1,1])e.box(`paint`,t*.52,.85,-2,.24,.16,.04,.01);e.tint(.5,.4,.25),e.box(`wood`,.1,1,.4,1,.35,1.4,.02),e.tint(.32,.5,.16),e.box(`paint`,-.1,1.24,.6,.8,.16,.9,.06)},i))}scenery(){let e=mo(77),t=this.hf,n=(e,n,r,i,a)=>{let o=new K,s=X(U,e,n),c=s.elements[12],l=s.elements[14];s.elements[13]=Math.min(t.height(c-3,l),t.height(c+3,l),t.height(c,l+4),t.height(c,l-4));let u=(e,t,n)=>{o.tint(...a?[.86,.83,.76]:[.62,.3,.22]),o.box(`plaster`,0,n/2-.2,0,e,n+.4,t,.02),o.tint(.5),o.box(`stone`,0,.1,0,e+.1,.7,t+.1,0,.4);for(let r of[-1,1])o.at(r*e/2,n,0,()=>{o.tint(...a?[.8,.78,.72]:[.58,.28,.2]),o.extrude(`plaster`,[[-t/2,0],[t/2,0],[0,t*.34]],.12)},Math.PI/2);let r=t*.34;o.tint(...a?[.9,.9,.92]:[1.5,.72,.5]);for(let i of[-1,1])o.quad(`roof`,i>0?[Y(-e/2-.45,n-.16,t/2+.45),Y(e/2+.45,n-.16,t/2+.45),Y(e/2+.45,n+r+.04,0),Y(-e/2-.45,n+r+.04,0)]:[Y(e/2+.45,n-.16,-t/2-.45),Y(-e/2-.45,n-.16,-t/2-.45),Y(-e/2-.45,n+r+.04,0),Y(e/2+.45,n+r+.04,0)],[[0,0],[e*.5,0],[e*.5,t*.3],[0,t*.3]]);o.cylX(`roof`,0,n+r+.05,0,.12,e+.9,8),o.tint(.26,.2,.15),o.box(`wood`,0,1,t/2+.03,1.1,2,.08,.01);for(let n of[-1,1])o.box(`wood`,n*e*.3,1.45,t/2+.03,1.1,1,.07,.01),o.box(`glass`,n*e*.3,1.45,t/2+.075,.95,.85,.01,0)};o.in(s,()=>o.at(0,0,0,()=>{if(u(i,4.6,2.9),i>9)for(let e of[-1,1])o.at(e*(i/2-1.6),0,6,()=>u(7,3.6,2.5),e*-Math.PI/2)},r)),this.put(o,c,l,12)};n(250,30,-1.2,12,0),n(330,-34,1.4,7,1),n(520,28,-1.7,8,0),n(900,-30,1.6,12,0),n(940,34,-1.5,7,1),n(1130,36,-1.3,7,0),n(1420,-38,1.8,11,0),n(60,-30,1.5,8,1);{let e=new K,n=X(U,1290,9.5);n.elements[13]=t.height(n.elements[12],n.elements[14]),e.in(n,()=>e.at(0,0,0,()=>{e.tint(.8),e.box(`stone`,0,.1,.4,3.2,.5,3.4,.03,.4),e.tint(.72,.3,.2),e.box(`plaster`,0,1.15,0,2,1.7,1.7,.02),e.tint(.1,.07,.05),e.box(`paint`,0,1.1,.86,1,1.3,.02,0),e.tint(.8,.16,.08);for(let t of[-.85,.85])e.cylY(`paint`,t,1.15,1.2,.09,1.7,10);e.tint(1.9,.75,.3);for(let t of[1,-1])e.quad(`roof`,t>0?[Y(-1.6,1.95,1.7),Y(1.6,1.95,1.7),Y(1.5,2.75,0),Y(-1.5,2.75,0)]:[Y(1.6,1.95,-1.2),Y(-1.6,1.95,-1.2),Y(-1.5,2.75,0),Y(1.5,2.75,0)],[[0,0],[1.6,0],[1.6,.6],[0,.6]]);e.tint(.75,.3,.12),e.pipe(`paint`,[[-1.9,3.15,0],[-1.2,2.8,0],[0,2.76,0],[1.2,2.8,0],[1.9,3.15,0]],.08,8),e.tint(.55,.42,.2),e.lathe(`iron`,0,.35,1.75,[[.05,0],[.22,.05],[.26,.3],[.3,.34]],14),e.tint(1),e.sphere(`lamp`,0,1.3,.9,.05),e.tint(.85,.12,.06);for(let t of[-.55,.55])e.sphere(`paint`,t,1.75,1.2,.16)},-Math.PI/2)),this.put(e,n.elements[12],n.elements[14],4)}for(let[n,r,i]of[[U,3480,9],[U,3700,-8],[yo,1210,9],[yo,760,8.5]]){let a=new K,o=X(n,r,i),s=o.elements[12],c=o.elements[14];o.elements[13]=t.height(s,c),a.in(o,()=>{for(let t=0;t<3;t++)for(let n=0;n<4-t;n++){let r=.3+e()*.08;a.tint(.75+e()*.3),a.cylZ(`bark`,(n-(3-t)/2)*.7,.28+t*.58,(e()-.5)*.5,r,5+e(),12)}}),this.put(a,s,c,5)}}signs(){for(let[e,t,n]of[[U,200,U.len-130],[yo,260,yo.len-200],[cs,430,cs.len-200]]){let r=-999;for(let i=t;i<n;i+=5){let t=Math.round(ds(e.k[i])*3.6/5)*5;if(t<=45&&i-r>150&&Math.abs(e.k[i])>.85*Math.abs(e.k[Math.min(e.n-1,i+25)])){r=i;let n=i-45;if(e.inStruct(n))continue;let a=new K;a.in(X(e,n,1.9),()=>{a.tint(.88),a.cylY(`paint`,0,.6,0,.04,1.9,8)});let o=e.pos(n,{x:0,y:0,z:0});this.put(a,o.x,o.z,3),this.boards.push({t:String(t),w:.66,h:.66,x:1.9,y:1.62,z:.06,ry:0,m:X(e,n),round:!0,o:{bg:`#f3d34a`,fg:`#161412`,w:128,h:128,font:`800 74px Arial,sans-serif`}})}}}}poles(){let e=new K,t=[];for(let[n,r,i,a]of[[U,40,os,4.9],[yo,260,yo.len-40,-4.9],[cs,430,cs.len-40,4.9]]){let o=null;for(let s=r;s<i;s+=38){let r=n.inStruct(s),i=ls.some(e=>So[e.path]===n&&s>e.a-34&&s<e.b+34);if(r||i){o=null;continue}let c=X(n,s,a+go(s,3)*.4),l=this.hf.height(c.elements[12],c.elements[14]);c.elements[13]=l+3.4,this.pole.push({p:n,s,F:c}),e.in(c,()=>e.cylY(`x`,0,0,0,.1,7.4,3,.08,!0));let u=[-.55,.55].map(e=>Y(e,3.35,0).applyMatrix4(c));if(o)for(let e of[0,1])for(let n=0;n<8;n++)for(let r of[n/8,(n+1)/8]){let n=o[e].clone().lerp(u[e],r);n.y-=Math.sin(Math.PI*r)*.7,t.push(n.x,n.y,n.z)}o=u}}{let t=new s,n=e.bufs.get(`x`);t.setAttribute(`position`,new un(n.p,3)),t.setIndex(n.i);let r=Ep(new I(t,xp));r.frustumCulled=!1,this.group.add(r)}let n=new s;n.setAttribute(`position`,new un(t,3));let r=new nt(n,mh(new ye({color:1382170,transparent:!0,opacity:.55}),`line`));return r.frustumCulled=!1,this.group.add(r),r}broken=null;resetSleepers(){this.lx=1e9}flashers=[];lastCheck=new M(1/0,0,0);checked=-1;checkedRange=0;update(e,t){if(this.checked!==this.chunks.length||this.checkedRange!==this.range||this.lastCheck.distanceToSquared(e)>=4){this.checked!==this.chunks.length&&(this.flashers=this.chunks.filter(e=>e.lit)),this.checked=this.chunks.length,this.checkedRange=this.range,this.lastCheck.copy(e);for(let t of this.chunks){if(t.lit)continue;let n=t.x-e.x,r=t.z-e.z,i=n*n+r*r,a=this.range+2+t.r-(t.r<12?330:0);if(t.o.visible=a>0&&i<a*a,t.pane&&(t.pane.visible=i<(t.r+110+2)**2),t.near){let e=i<(t.r+64)**2;t.near.visible=e,t.far.visible=!e}}for(let t of this.signals)t.g.visible=t.g.position.distanceToSquared(e)<178084}for(let t of this.flashers){let n=(t.x-e.x)**2+(t.z-e.z)**2;t.o.visible=n<(this.range+t.r-330)**2&&(n<3600||t.lit.emissiveIntensity>0)}let n=Math.abs(t.a-this.la)%360;if(n>180&&(n=360-n),es(e.x-this.lx,e.z-this.lz)<8&&n<12)return;this.lx=e.x,this.lz=e.z,this.la=t.a;let r=t.w>110?-2:Math.cos((t.w+16)/57.29578),i=Math.sin(t.a/57.29578),a=-Math.cos(t.a/57.29578),o=Math.floor(e.x/48),s=Math.floor(e.z/48),c=this.sl.instanceMatrix.array,l=0;for(let t=-3;t<=3;t++)for(let n=-3;n<=3;n++){let u=this.sc.get((o+t+500)*2e3+s+n+1e3);if(u)for(let t=0;t<u.length&&l<700;t+=5){if(this.broken&&(u[t]-this.broken.x)**2+(u[t+2]-this.broken.z)**2<196)continue;let n=u[t]-e.x,o=u[t+2]-e.z,s=Math.sqrt(n*n+o*o);if(s>125||s>22&&n*i+o*a<r*s)continue;let d=l*16,f=-u[t+3]+(u[t+4]-.5)*.05,p=Math.cos(f),m=Math.sin(f);c[d]=p,c[d+2]=-m,c[d+5]=1,c[d+8]=m,c[d+10]=p,c[d+12]=u[t],c[d+13]=u[t+1]-.175+(u[t+4]-.5)*.012,c[d+14]=u[t+2],c[d+15]=1,l++}}this.sl.count=l,this.sl.instanceMatrix.clearUpdateRanges(),this.sl.instanceMatrix.addUpdateRange(0,l*16),this.sl.instanceMatrix.needsUpdate=!0}},m_=class{path;s;side;g=new m;lens;lm;state=`green`;glow;constructor(e,t,n,r){this.path=t,this.s=n,this.side=r;let i=new K,a=-r;i.tint(.55),i.cylY(`iron`,0,1.7,0,.06,4.2,10),i.box(`plaster`,0,-.1,0,.5,.5,.5,.02),i.tint(.04),i.box(`paint`,0,3.55,0,.5,1.05,.1,.04);for(let e of[3.8,3.3])i.at(0,e,.1,()=>i.add(`paint`,new xi(.15,.15,.22,14,1,!0,Math.PI*.5,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2)));i.tint(.5);for(let e=0;e<9;e++)i.box(`iron`,0,.5+e*.3,-.1,.3,.02,.02,0);for(let[e,t,n]of[[3.8,.07,.008],[3.3,.008,.05]])i.at(0,e,.069,()=>{i.tint(t,n,n*.6),i.add(`paint`,new T(.115,14))});this.g.add(i.build(e.M)),this.lm=mh(new se({color:0,emissive:0xff2010,emissiveIntensity:7,roughness:.2}),`lamp`),this.lens=new I(new T(.115,14),this.lm),this.g.add(this.lens),this.glow=new gr(new ln({map:g_(),blending:2,depthWrite:!1,transparent:!0,opacity:.7})),this.glow.scale.setScalar(1.3),this.g.add(this.glow),this.g.applyMatrix4(X(t,n,a*2.35)),e.group.add(this.g),this.set(`green`)}set(e){this.state=e,this.lens.visible=e!==`dark`,this.lens.position.set(0,e===`red`?3.8:3.3,.074),this.lm.emissive.set(e===`red`?0xff2010:2162592),this.lm.emissiveIntensity=e===`red`?7:5,this.glow.visible=e!==`dark`,this.glow.position.set(0,e===`red`?3.8:3.3,.2),this.glow.material.color.set(e===`red`?0xff3018:3211184)}},h_;function g_(){if(h_)return h_;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.12,`rgba(255,255,255,.55)`),n.addColorStop(.4,`rgba(255,255,255,.12)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),h_=new k(e)}function __(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new k(r);return i.colorSpace=fn,i.anisotropy=4,i}function v_(e,t=1024){let n=new Map,r=e=>e.t+JSON.stringify(e.o),i=0,a=0,o=0;for(let s of[...e].sort((e,t)=>t.o.h-e.o.h)){let e=r(s);if(n.has(e))continue;let c=s.o.w+4,l=s.o.h+4;i+c>t&&(i=0,a+=o,o=0),n.set(e,[i,a]),i+=c,o=Math.max(o,l)}a+=o;let c=32;for(;c<a;)c*=2;n.size===1&&(t=e[0].o.w+4);let l=new Set,u=__(t,c,t=>{for(let i of e){let e=r(i);if(l.has(e))continue;l.add(e);let[a,o]=n.get(e),s=i.o;t.fillStyle=s.bg,t.fillRect(a,o,s.w+4,s.h+4),t.save(),t.translate(a+2,o+2),i.draw?i.draw(t):(t.fillStyle=s.fg,t.font=s.font,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(i.t,s.w/2,s.h/2+4)),t.restore()}}),d=[],f=[],p=[],m=[],h=new F,g=new M;for(let i of e){let e=i.round?new T(i.w/2,20):new dn(i.w,i.h),[a,o]=n.get(r(i)),s=d.length/3;h.makeRotationY(i.ry).setPosition(i.x,i.y,i.z),i.m&&h.premultiply(i.m);for(let n=0;n<e.attributes.position.count;n++)g.fromBufferAttribute(e.attributes.position,n).applyMatrix4(h),d.push(g.x,g.y,g.z),g.fromBufferAttribute(e.attributes.normal,n).transformDirection(h),f.push(g.x,g.y,g.z),p.push((a+2+e.attributes.uv.getX(n)*i.o.w)/t,1-(o+2+(1-e.attributes.uv.getY(n))*i.o.h)/c);for(let t of e.index.array)m.push(s+t)}let _=new s;return _.setAttribute(`position`,new un(d,3)),_.setAttribute(`normal`,new un(f,3)),_.setAttribute(`uv`,new un(p,2)),_.setIndex(m),new I(_,mh(new se({map:u,roughness:.5}),`text`))}var y_=new Map,b_=(e,t,n,r)=>i=>{i.scale(2/3,2/3),i.fillStyle=`#efeadd`,i.fillRect(0,0,768,318),i.fillStyle=`#24483a`,i.fillRect(0,218,768,100),i.fillStyle=`#1d1c1a`,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`700 128px "Noto Serif TC","PMingLiU",serif`,i.fillText(e.split(``).join(`　`),384,96),i.font=`600 34px "Noto Sans TC","Microsoft JhengHei",sans-serif`,i.fillText(`海拔 ${r} 公尺`,384,188),i.fillStyle=`#efeadd`,i.font=`600 46px "Noto Sans TC","Microsoft JhengHei",sans-serif`,i.textAlign=`left`,i.fillText(t?`← `+t:``,36,270),i.textAlign=`right`,i.fillText(n?n+` →`:``,732,270),i.strokeStyle=`#b9b2a0`,i.lineWidth=8,i.strokeRect(4,4,760,310)},x_=[-1,1],S_=(e,t,n,r,i,a,o=1,s=`flag`)=>{e.tint(...a);let c=i<.13?6:i<.24?9:14;e.at(t,n,r,()=>e.add(s,rm(i,c,Math.ceil(c*.7),Math.PI,o)))},C_=(e,t,n,r,i,a,o,s=10,c=`flag`)=>{e.tint(...o),e.at(t,n+a/2,r,()=>e.add(c,new rt(i,a,s)))},w_=(e,t,n,r,i=0,a=Math.random)=>{e.tint(.45,.27,.14),e.cylY(`wood`,t,.2,n,.22,.4,10,.27),S_(e,t,.5,n,.27,[.12,.3,.08],.7);for(let o=0;o<9;o++){let s=o*2.4,c=.08+.16*(o*.37%1),l=.62+i*(.6+.4*a())+.08*Math.sin(o*3);i&&(e.tint(.16,.34,.08),e.cylY(`paint`,t+Math.cos(s)*c,(l+.5)/2,n+Math.sin(s)*c,.014,l-.5,5)),S_(e,t+Math.cos(s)*c*1.2,l,n+Math.sin(s)*c*1.2,i?.1:.075,r[o%r.length],i?.5:.8)}},T_=(e,t,n,r,i,a=[1.25,.14,.07])=>{S_(e,t,n,r,i,a,.84,`lampion`),e.tint(.75,.5,.15);for(let a of x_)e.cylY(`paint`,t,n+a*i*.84,r,i*.42,i*.16,10);e.cylY(`paint`,t,n-i*1.35,r,i*.06,i*.8,6)},E_=(e,t,n,r)=>{e.tint(.38,.22,.12),e.cylY(`wood`,t,r/2,n,.05,r,8)},e1=(e,t,n)=>{e.tint(...n);let r=t.map(e=>new M(...e));r.length===3&&r.push(r[2].clone()),e.quad(`flag`,r,[[0,0],[1,0],[1,1],[0,1]]),e.quad(`flag`,[r[1],r[0],r[3],r[2]],[[0,0],[1,0],[1,1],[0,1]])},t1=(e=0,t=0,n=0)=>new M(e,t,n),n1=class{M;sites;group=new m;g=[];lv=[];month=0;lamps=[];c;constructor(e,t){this.M=e,this.sites=t,this.c=ls.map(e=>{let t=So[e.path].pos((e.a+e.b)/2,{x:0,y:0,z:0});return t1(t.x,t.y,t.z)})}set(e,t=new Date().getMonth()+1){let n=!1,r=t!==this.month;return this.month=t,ls.forEach((t,i)=>{(this.lv[i]!==e[i]||r||this.late.has(i)&&!this.home)&&(n=!0,this.lv[i]=e[i],this.home&&this.c[i].distanceTo(this.home)>900?(this.late.add(i),this.lamps[i]=[],this.g[i]=null):this.one(i))}),n}one(e){this.late.delete(e);let t=this.g[e];t&&(this.group.remove(t),t.traverse(e=>e.geometry?.dispose())),this.g[e]=this.build(e,this.lv[e]),this.g[e]&&this.group.add(this.g[e])}home=null;late=new Set;update(e,t){this.g.forEach((n,r)=>{if(!n)return;let i=this.c[r].distanceTo(e);n.visible=i<t;for(let e of n.children)e.name===`glass`&&(e.visible=i<170)})}build(e,t){this.lamps[e]=[];let n=new K,r=this.sites.filter(t=>t.st===e).slice(0,t*2),i=ls[e],a=So[i.path],o=mo(900+e*7);if(r.forEach((t,r)=>n.at(t.x,t.y,t.z,()=>{(function(e,t,n,r,i){let a=5.6+r()*2.4,o=4.4+r()*.6,s=t===2?2.6:2.85,c=o*(t===2?.42:.34),l=t===2?`wood`:`plaster`,u=[[.62,.3,.22],[.86,.83,.76],[.62,.46,.33]][t],d=.92+r()*.16,f=()=>e.tint(u[0]*d,u[1]*d,u[2]*d);e.tint(.55),e.box(`stone`,0,-n/2-.02,0,a+.3,n+.5,o+.3,.02,.4),f(),e.box(l,0,s/2+.1,0,a,s,o,.02,t===2?.9:1);for(let n of[-1,1])e.at(n*(a/2-.06),s+.1,0,()=>{f(),e.extrude(l,[[-o/2,0],[o/2,0],[0,c]],.12,0,t===2?.9:1)},Math.PI/2);e.tint(...[[1.5,.72,.5],[.75,.77,.8],[.95,.92,.88]][t]);let p=s-.06;for(let t of[-1,1])e.quad(`roof`,t>0?[t1(-a/2-.5,p,o/2+.5),t1(a/2+.5,p,o/2+.5),t1(a/2+.5,s+c+.14,0),t1(-a/2-.5,s+c+.14,0)]:[t1(a/2+.5,p,-o/2-.5),t1(-a/2-.5,p,-o/2-.5),t1(-a/2-.5,s+c+.14,0),t1(a/2+.5,s+c+.14,0)],[[0,0],[a*.5,0],[a*.5,o*.3],[0,o*.3]]);e.cylX(`roof`,0,s+c+.15,0,.11,a+1,8),e.tint(.3,.22,.16);for(let t of[-1,1])e.box(`wood`,0,s-.02,t*(o/2+.25),a+1,.05,.6,0);let m=o/2;e.tint(.28,.2,.15),e.box(`wood`,0,1.12,m+.03,1.05,2.05,.08,.01);for(let t of[-1,1]){let n=t*a*.31;e.tint(.32,.24,.18),e.box(`wood`,n,1.55,m+.03,1.25,1.12,.07,.01),e.tint(1),e.box(`win`,n,1.55,m+.072,1.08,.95,.012,0),e.tint(.32,.24,.18),e.box(`wood`,n,1.55,m+.085,.05,.95,.02,0),e.box(`wood`,n,1.55,m+.085,1.08,.05,.02,0)}for(let t of[-1,1])e.tint(.32,.24,.18),e.box(`wood`,t*(a/2+.02),1.55,-.3,.07,1,1.1,.01),e.tint(1),e.box(`win`,t*(a/2+.062),1.55,-.3,.012,.84,.94,0);if(e.tint(.16,.15,.14),e.box(`iron`,0,2.42,m+.2,.06,.06,.4,0),e.tint(1),e.sphere(`lamp`,0,2.32,m+.4,.07,8,6),i){let t=[[.62,.13,.1],[.1,.3,.34],[.72,.5,.14]][r()*3|0];for(let n=0;n<8;n++){let r=n%2?t:[.85,.8,.7];e.tint(r[0],r[1],r[2]);let i=-a*.42+n*a*.105,o=i+a*.105;r1(e,[t1(i,2.02,m+1.35),t1(o,2.02,m+1.35),t1(o,2.46,m+.06),t1(i,2.46,m+.06)])}e.tint(.4,.28,.18);for(let t of[-1,1])e.box(`wood`,t*a*.41,1,m+1.3,.07,2.1,.07,0);e.box(`wood`,a*.2,.5,m+.85,1.9,.08,.7,.01);for(let t=0;t<5;t++){let n=[[.8,.35,.06],[.35,.5,.12],[.7,.12,.08]][t%3];e.tint(n[0],n[1],n[2]),e.sphere(`paint`,a*.2-.7+t*.34,.64,m+.85,.13,8,6)}}if(t===2)e.tint(.42,.4,.38),e.box(`stone`,a*.3,s+c*.75,-o*.2,.55,1.5,.55,.02,.5);else if(r()<.7){e.tint(.85),e.cylY(`iron`,-a*.28,s+c+.55,-o*.22,.42,1,14),e.tint(.45);for(let[t,n]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])e.cylY(`iron`,-a*.28+t,s+c*.7,-o*.22+n,.03,1,5)}for(let t=0;t<3;t++){let n=-a*.45+t*.42;e.tint(.45,.2,.12),e.cylY(`plaster`,n,.22,m+.35,.11,.22,8,.14),e.tint(.16,.3+r()*.1,.1),e.sphere(`paint`,n,.44,m+.35,.18,7,5)}})(n,e<2?+(r%3==1):e===2?r%3==2?0:1:2,t.y-t.lo,o,r%3==0),this.lamps[e].push(t1(0,2.35,2.75).applyAxisAngle(t1(0,1,0),t.ry).add(t1(t.x,t.y,t.z)))},t.ry)),t>=3){let e=(i.a+i.b)/2,r=i.b-i.a-6;n.in(X(a,e),()=>{let e=4.15*i.side;n.tint(.12),n.pipe(`iron`,[[e,3.42,-r/2],[e,3.3,0],[e,3.42,r/2]],.012,4);for(let t=-r/2+2;t<r/2;t+=3.2){n.tint(1.25,.16,.08),n.at(e,3.08,t,()=>n.add(`lampion`,new mr(.17,10,8).scale(1,.82,1))),n.tint(.75,.5,.15);for(let r of[-.15,.15])n.cylY(`paint`,e,3.08+r,t,.07,.04,8)}if(t>=5)for(let t=-r/2+1;t<r/2;t+=1.6){let r=[[.75,.12,.08],[.9,.68,.12],[.1,.36,.28],[.85,.82,.74]][Math.round(t/1.6+100)%4];n.tint(r[0],r[1],r[2]);{let r=[t1(e+.02,3.42,t),t1(e+.02,3.42,t+.7),t1(e+.02,2.98,t+.35),t1(e+.02,2.98,t+.35)];r1(n,r)}}})}n.in(X(a,(i.a+i.b)/2),()=>n.at(0,.455,0,()=>function(e,t,n,r,i){let a=Math.sign(n),o=(e,t)=>-r/2+3+(r-6)*t/(e-1),s=(e,t)=>{let n=Math.round(r/e);for(let e=0;e<n;e++)t(o(n,e),e)},c=[-r/2+6,-r/2+17,r/2-16];if(t===1||t===6||t===7||t===12){let i=t===6?2.62:t===7?2.95:2.55;e.tint(.2),e.pipe(`iron`,[[n-(t===7?a*.2:0),i,-r/2+2],[n-(t===7?a*.2:0),i,r/2-2]],.009,4),s(14,t=>E_(e,n,t,i+.05))}if(t===1){for(let t of c){S_(e,n,.42,t,.44,[.9,.93,1]),S_(e,n,1.02,t,.3,[.9,.93,1]),C_(e,n-a*.34,.98,t,.05,.001,[.95,.4,.05]),e.tint(.95,.4,.05),e.at(n-a*.38,1.03,t,()=>e.add(`paint`,new rt(.045,.26,8)),0,0,a*Math.PI/2);for(let r of x_)S_(e,n-a*.26,1.12,t+r*.1,.03,[.02,.02,.02]);e.tint(.75,.08,.06),e.at(n,.8,t,()=>e.add(`paint`,new yr(.25,.06,7,16).rotateX(Math.PI/2))),S_(e,n,1.24,t,.24,[.1,.25,.6],.7)}s(3.4,(t,r)=>e1(e,[[n,2.5,t],[n,2.5,t+.7],[n,2,t+.35]],r%2?[.12,.35,.8]:[.95,.95,1]))}else if(t===2)s(7,(t,r)=>{E_(e,n,t,2.7),T_(e,n-a*.34,2.2,t,.3),e.tint(.38,.22,.12),e.box(`wood`,n-a*.18,2.62,t,.5,.05,.05,0),e1(e,[[n-a*.06,2,t-.16],[n-a*.06,2,t+.16],[n-a*.06,.8,t+.16],[n-a*.06,.8,t-.16]],[.85,.06,.03]);for(let i=0;i<4;i++)e.tint(1,.72,.12),e.box(`paint`,n-a*.075,1.8-i*.26,t,.008,.13,.13-.03*((r+i)%2),0)});else if(t===3)s(5,(t,r)=>w_(e,n,t,r%2?[[1,.45,.62],[1,.75,.85]]:[[1,.82,.2],[1,.55,.7]],0,i));else if(t===4)s(9,(t,r)=>{let i=[[.9,.12,.08],[.98,.7,.08],[.1,.45,.85],[.2,.65,.25],[.8,.2,.6],[.95,.4,.05]],o=3.3+.7*Math.sin(r*2.1);E_(e,n,t,1.1),e.tint(.9,.9,.85),e.pipe(`paint`,[[n,1.1,t],[n+a*.3,2.2,t+.1],[n+a*.9,o,t+.3]],.008,4),e1(e,[[n+a*.9,o+.62,t+.3],[n+a*.9,o,t+.78],[n+a*.9,o-.72,t+.3],[n+a*.9,o,t-.18]],i[r%6]);for(let s=0;s<4;s++)e1(e,[[n+a*.9,o-.8-s*.24,t+.22],[n+a*.9,o-.8-s*.24,t+.38],[n+a*.9,o-.98-s*.24,t+.3+.08*Math.sin(s)]],i[(r+s+1)%6])});else if(t===5)s(5,(t,r)=>w_(e,n,t,r%2?[[.92,.1,.16],[1,.5,.6]]:[[1,1,.95],[1,.7,.78]],0,i));else if(t===6){for(let[t,r]of[[c[0]+1.5,[.05,.42,.2]],[c[1]-1.5,[.75,.08,.05]]]){e.tint(...r),e.at(n-a*.1,.62,t,()=>e.add(`paint`,new mr(1,16,9,0,6.3,1.57,1.57).scale(.32,.34,1.9))),e.tint(1,.72,.12),e.box(`paint`,n-a*.1,.64,t,.6,.05,3.5,.02);for(let r of x_)e.tint(.38,.22,.12),e.box(`wood`,n-a*.1,.18,t+r*.9,.6,.36,.1,.01);e.tint(...r),e.pipe(`paint`,[[n-a*.1,.66,t-1.6],[n-a*.1,.95,t-2],[n-a*.1,1.35,t-2]],.1,8),S_(e,n-a*.1,1.42,t-2.12,.17,[1,.72,.12],.9);for(let r of x_)S_(e,n-a*.1+r*.09,1.53,t-2.2,.045,[1,1,1]),C_(e,n-a*.1+r*.07,1.55,t-2.02,.03,.22,[.95,.9,.8],6)}s(3.4,(t,r)=>e1(e,[[n,2.6,t],[n,2.6,t+.55],[n,2,t+.28]],[[.85,.08,.05],[.98,.75,.1],[.1,.35,.8],[.95,.95,.95],[.05,.4,.15]][r%5]))}else if(t===7){for(let t of c){e.tint(.5,.32,.17),e.box(`wood`,n-a*.1,.2,t,.7,.4,1.3,.015);for(let r=0;r<6;r++){let i=[n-a*.1+(r%2*2-1)*.16,.56+(r>3?.24:0),t-.4+(r/2|0)*.4];S_(e,i[0],i[1],i[2],.19,[.06,.3,.07]),e.tint(.35,.62,.2);for(let t=0;t<4;t++)e.at(i[0],i[1],i[2],()=>e.add(`paint`,new yr(.19,.012,4,16)),t*.785)}}s(4,(t,r)=>{e.tint(.8,.8,.8),e.cylY(`paint`,n-a*.2,2.72,t,.004,.5,4),S_(e,n-a*.2,2.42,t,.1,[[.5,.8,1],[1,.6,.7],[.7,1,.75]][r%3]),e1(e,[[n-a*.2,2.3,t-.05],[n-a*.2,2.3,t+.05],[n-a*.2,1.98,t+.05],[n-a*.2,1.98,t-.05]],[1,.95,.8])})}else if(t===8)s(4.5,t=>w_(e,n,t,[[1,.68,.04],[1,.76,.1]],.75,i));else if(t===9){for(let t of c){E_(e,n,t,1.6),S_(e,n,2.3,t,.72,[1.35,1.05,.55],1,`lampion`),S_(e,n-a*.62,.3,t+1.1,.26,[.96,.95,.92],.9),S_(e,n-a*.62,.66,t+1,.17,[.96,.95,.92]);for(let r of x_)e.at(n-a*.62,.94,t+1.02+r*.07,()=>{e.tint(.97,.9,.9),e.add(`paint`,new mr(.05,8,6).scale(1,3.2,1))},0,r*.2)}s(9,t=>{for(let r=0;r<3;r++)S_(e,n-a*.2,.17,t+(r-1)*.3,.16,[.62,.72,.16],1.1);S_(e,n-a*.2,.42,t,.15,[.7,.76,.2],1.1)})}else if(t===10)s(5,(t,r)=>{let i=.26+.12*(r*.618%1);for(let r=0;r<6;r++){let o=r*1.047;S_(e,n-a*.15+Math.cos(o)*i*.45,i*.82,t+Math.sin(o)*i*.45,i*.68,[.95,.36,.03],1.15)}if(e.tint(.2,.32,.08),e.cylY(`paint`,n-a*.15,i*1.75,t,.035,.16,6),r%3==0){e.tint(1.4,.8,.12);for(let r of x_)e.box(`lampion`,n-a*(.15+i*1.08),i,t+r*i*.4,.02,.1,.1,0);e.box(`lampion`,n-a*(.15+i*1.06),i*.55,t,.02,.06,i*.9,0)}});else if(t===11){for(let t of[c[0],c[2]]){e.tint(.8,.56,.2);for(let[r,i]of[[.27,-.34],[.27,.34],[.8,0]])e.at(n-a*.1,r,t+i,()=>e.add(`flag`,new xi(.27,.27,.62,14).rotateZ(Math.PI/2)))}{let t=c[1];E_(e,n,t,1.9),e.tint(.38,.22,.12),e.box(`wood`,n,1.35,t,.06,.06,1.5,0),e.tint(.65,.12,.08),e.box(`paint`,n,1.16,t,.3,.62,.5,.05),S_(e,n,1.72,t,.2,[.9,.7,.38]),C_(e,n,1.8,t,.38,.3,[.72,.5,.2],14);for(let r of x_)S_(e,n,1.35,t+r*.76,.09,[.85,.62,.28])}s(8,(t,r)=>w_(e,n-a*.15,t+1.1,r%2?[[.85,.2,.04],[.95,.5,.06]]:[[.95,.7,.1],[.75,.1,.04]],0,i))}else if(t===12){for(let t of c){e.tint(.3,.18,.1),e.cylY(`wood`,n-a*.2,.22,t,.09,.44,8);for(let r=0;r<4;r++)C_(e,n-a*.2,.38+r*.5,t,.82-r*.17,.82,[.04,.22+r*.02,.08],12);for(let r=0;r<22;r++){let i=r/22,o=r*2.4,s=.76*(1-i)+.06;S_(e,n-a*.2+Math.cos(o)*s,.55+i*1.9,t+Math.sin(o)*s,.055,[[1.4,.15,.08],[1.4,.9,.2],[.2,.55,1.4],[.25,1.2,.35]][r%4],1,`lampion`)}e.tint(1.5,1,.25),e.at(n-a*.2,2.78,t,()=>{e.add(`lampion`,new En(.17))});for(let r=0;r<3;r++){let i=[[.8,.08,.06],[.1,.35,.75],[.95,.7,.1]][r],o=.3+.07*r;e.tint(...i),e.box(`paint`,n-a*(.75+.1*r),o/2,t-.5+r*.52,o,o,o,.015),e.tint(1,.95,.85),e.box(`paint`,n-a*(.75+.1*r),o/2,t-.5+r*.52,o+.01,o+.01,.06,0),S_(e,n-a*(.75+.1*r),o+.03,t-.5+r*.52,.06,[1,.95,.85],.7)}}s(1.7,(t,r)=>S_(e,n,2.5-r%2*.12,t,.07,[[1.4,.15,.08],[1.4,.9,.2],[.2,.55,1.4],[.25,1.2,.35]][r%4],1,`lampion`))}}(n,this.month,3.9*i.side,i.b-i.a,o)));let s=n.build(this.M);return s.traverse(e=>{e.matrixAutoUpdate=!1}),s}},r1=(e,t,n=[[0,0],[1,0],[1,1],[0,1]])=>{e.quad(`flag`,t,n),e.quad(`flag`,[t[1],t[0],t[3],t[2]],n)},i1=(e=0,t=0,n=0)=>new M(e,t,n),Z=`uber`,a1={black:[.022,.024,.027,.15,.36],smoke:[.03,.03,.032,.1,.7],green:[.022,.085,.058,0,.32],red:[.44,.035,.022,0,.38],cream:[.72,.64,.46,0,.45],iron:[.085,.085,.09,.7,.52],frame:[.035,.035,.037,.3,.62],steel:[.4,.4,.41,1,.36],brass:[.83,.56,.2,1,.2],copper:[.76,.38,.22,1,.28],coal:[.012,.012,.014,.1,.42],leather:[.13,.05,.028,0,.5],lamp:[1,.82,.5,5,.3],lampR:[1,.06,.02,3,.3],white:[.82,.81,.77,0,.5],orange:[.72,.17,.015,0,.34],yellow:[.86,.5,.03,0,.4],hinoki:[.42,.13,.045,0,.34],blue:[.05,.2,.27,0,.3],roof:[.2,.21,.21,.1,.75],dark:[.01,.01,.011,0,.9],fire:[1,.32,.05,6,.5],skin:[.6,.36,.24,0,.6]},Q=(e,t,n=1)=>{let r=a1[t];return e.tint(r[0]*n,r[1]*n,r[2]*n),e.mr=[r[3],r[4]],e},o1={uber:[-1,9,.16,.5,0,-1,1,.94],wood:[5,5,.7,.55,0,0,0,.94],coal:[-1,9,.6,.38,.15,.1,0,.94]};function s1(e=.5,t){let n=mh(new se({color:725523,roughness:.05,metalness:.2,transparent:!0,opacity:.38,side:2}),`glass`);return n.forceSinglePass=!0,{arch:ng({arch:o1,dirt:e,cab:t}),glass:n}}var c1=class{name;len;mass;g=new m;wheels=[];bf=2;bb=2;mats;roll=0;m=new F;cab={value:new tt(0,0,2.5,0)};constructor(e,t,n,r=.5){this.name=e,this.len=t,this.mass=n,this.mats=s1(r,this.cab),this.g.matrixAutoUpdate=!1}set dirt(e){this.mats.arch.userData.dirt.value=e}body(e){let t=e.build(this.mats,!1);return this.g.add(t),t}plate(e,t=this.g){t.add(v_(e))}shade(){let e=[],t=[];this.g.updateMatrixWorld(!0);let n=this.g.matrixWorld.clone().invert();this.g.traverse(t=>{t.isMesh&&(t.castShadow=t.isInstancedMesh,t.name===`arch`&&!t.isSkinnedMesh&&e.push({g:t.geometry,m:n.clone().multiply(t.matrixWorld)}))});for(let e of[...this.wheels,...this.drivers()])for(let n of[-.4,.4])t.push(new xi(e.r,e.r,.1,10).rotateZ(Math.PI/2).translate(n,e.r,e.z));this.g.add(Ep(new I(bp(e,.11,t),xp)))}drivers(){return[]}add;key=``;fit(e){let t=e.join();if(t===this.key)return;this.key=t,this.add&&=(this.g.remove(this.add),this.add.traverse(e=>{e.isMesh&&e.geometry.dispose()}),void 0);let n=new K;this.trim(n,e),n.bufs.size&&this.g.add(this.add=n.build(this.mats,!1))}trim(e,t){}};function l1(e,t,n,r,i,a,o,s,c=10){let l=(n*n+i*i)/(2*i),u=Math.asin(n/l),d=[],f=[];for(let e=0;e<=c;e++){let t=u-2*u*e/c;d.push([Math.sin(t)*l,r+i-l+Math.cos(t)*l]),f.unshift([Math.sin(t)*(l-a),r+i-l+Math.cos(t)*(l-a)])}e.at(0,0,(o+s)/2,()=>e.extrude(t,[...d,...f],s-o,0,1))}function u1(e,t,n,r,i){for(let e of[-1,1])i.push({z:t+e*n/2,r});Q(e,`frame`);for(let i of[-.6,.6]){e.box(Z,i,r+.04,t,.07,.16,n+.5,.015);for(let a of[-1,1])e.box(Z,i,r,t+a*n/2,.12,.22,.2,.02),Q(e,`iron`),e.cylX(Z,i+Math.sign(i)*.07,r,t+a*n/2,.065,.05,10),Q(e,`frame`);e.box(Z,i,r-.02,t,.12,.3,.26,.02),Q(e,`iron`);for(let n of[-.07,.07])for(let a=0;a<4;a++)e.cylY(Z,i+Math.sign(i)*.03,r-.08+a*.055,t+n,.045,.03,8);Q(e,`frame`)}e.box(Z,0,r+.1,t,1.2,.1,.3,.02)}function d1(e,t,n){Q(e,`iron`),e.cylZ(Z,0,.62,t+n*.1,.05,.24,10),e.cylZ(Z,0,.62,t+n*.23,.13,.04,18),e.at(0,.52,t+n*.2,()=>e.pipe(Z,[[0,0,0],[0,-.04,n*.08],[0,.03,n*.13],[0,.07,n*.08]],.02,6)),Q(e,`black`);for(let r of[-1,1])e.pipe(Z,[[r*.33,.62,t],[r*.33,.6,t+n*.1],[r*.3,.38,t+n*.17],[r*.26,.42,t+n*.24]],.024,7)}var f1=class{big;small;mat;bs=.42;constructor(){this.mat=ng({arch:o1,dirt:.4});let e=(e,t,n,r)=>{let i=new K;for(let n of[-1,1])i.at(n*.4,0,0,()=>{Q(i,`steel`,.8),i.at(0,0,0,()=>i.lathe(Z,0,0,0,[[e-.07,-.05],[e,-.05],[e,.035],[e+.025,.06],[e-.07,.06],[e-.07,-.05]].map(e=>[e[0],e[1]*-n]),r),0,0,Math.PI/2),Q(i,`red`,.9);for(let n=0;n<t;n++){let r=n/t*Math.PI*2;i.at(0,0,0,()=>i.box(Z,0,(e-.07)/2+.02,0,.035,e-.06,.05,0),0,r)}i.cylX(Z,0,0,0,e*.24,.11,12)});Q(i,`steel`,.75);for(let t of[-1,1])for(let[n,a,o]of[[t*.455,e-.075,e],[t*.345,e-.075,e+.025]]){let e=new er(a,o,r);e.rotateY(n>t*.4==t>0?Math.PI/2:-Math.PI/2),t<0&&e.rotateY(Math.PI),i.at(n,0,0,()=>i.add(Z,e))}if(Q(i,`iron`),i.cylX(Z,0,0,0,.055,1,8),n)for(let t of[-1,1]){let n=t>0?0:Math.PI/2;i.at(t*.46,0,0,()=>{Q(i,`red`,.8),i.at(0,0,0,()=>i.extrude(Z,(()=>{let t=[];for(let n=0;n<=8;n++){let r=-.75+1.5*n/8;t.push([Math.sin(r)*(e-.07),-Math.cos(r)*(e-.07)])}return t.push([.16,-.14],[-.16,-.14]),t})(),.05,.008),Math.PI/2,0,0),i.at(0,p1/2,0,()=>i.box(Z,0,0,0,.06,p1+.16,.15,.02)),Q(i,`steel`),i.cylX(Z,t*.12,p1,0,.045,.24,12)},0,n)}return i},t=e(.42,12,!0,32),n=e(.3,8,!1,22),r=(e,t)=>{let n=e.pack(o1),r=new Te(n,this.mat,t);return r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,r};this.big=r(t,3),this.small=r(n,40)}},p1=.2,m1=[-1.35,-.25,.85],h1=-2.55,g1=1.52,_1=class extends c1{lens;rods;bones=[];needles=[];reg;brk;door=[];water;fireMat;stack=i1(0,3.08,-2.62);whistleAt=i1(.12,2.62,.98);lampAt=i1(0,2.42,-3.3);cutoff=1;cabin=new m;lampMat;constructor(e=.55,t=!0){super(`老樟號`,7.2,15.5,e),t&&ts(this.make())}trim(e,[t,n,r,i]){let a=[-1,1];if(t>0){Q(e,`brass`);for(let t of[-2.1,.9])e.cylZ(Z,0,1.6,t,.548,.09,40);e.at(0,1.6,-3.135,()=>e.add(Z,new yr(.46,.032,10,44))),e.at(0,2.4,-3.2,()=>e.add(Z,new yr(.2,.03,10,30))),e.cylZ(Z,0,1.6,-3.29,.075,.06,18)}if(t>1&&(Q(e,`copper`),e.lathe(Z,0,2.08,-2.62,[[.325,-.01],[.25,.06],[.206,.14],[.192,.3],[.192,.52],[.245,.62],[.335,.76],[.365,.79],[.36,.84],[.27,.95],[.2,.965],[.165,.95]],34),Q(e,`brass`),e.lathe(Z,0,2.08,-2.62,[[.2,.24],[.215,.26],[.215,.32],[.2,.34]],30)),t>2){for(let t of a){Q(e,`red`,1.3),e.box(Z,t*1.036,1.09,-.85,.012,.13,4.86,.003),Q(e,`brass`);for(let n of[1.03,1.15])e.box(Z,t*1.044,n,-.85,.012,.022,4.86,0);for(let n of[-3.2,1.5])e.sphere(Z,t*1.03,1.2,n,.05,12,8)}Q(e,`red`,1.4),e.cylZ(Z,0,1.6,-3.2,.3,.03,36),Q(e,`brass`),e.at(0,1.6,-3.225,()=>{let t=[];for(let e=0;e<10;e++){let n=e/10*Math.PI*2,r=e%2?.1:.25;t.push([Math.sin(n)*r,Math.cos(n)*r])}e.extrude(Z,t,.03,.004)})}if(n>0){Q(e,`copper`,.74);let t=n>1?.86:-.5;e.cylZ(Z,0,1.6,(-2.05+t)/2,.537,t- -2.05,44),Q(e,`brass`);for(let n=-1.65;n<t-.1;n+=.46)e.cylZ(Z,0,1.6,n,.545,.03,44);for(let n of a)for(let r=-1.88;r<t;r+=.23)for(let t of[-.12,.12])e.rivet(Z,n*Math.sqrt(.537*.537-t*t),1.6+t,r,n,t*2,0,.012)}if(r>0)for(let t of a){Q(e,`red`,1.7);for(let n of m1)e.box(Z,t*.5,.5,n-.5,.13,.34,.1,.02),e.beam(Z,i1(t*.5,.66,n-.5),i1(t*.5,.95,n-.42),.05,.05);Q(e,`cream`),e.pipe(Z,[[t*.57,.3,-1.9],[t*.57,.3,.6]],.026,8,!1)}if(r>1)for(let t of a){Q(e,`red`,1.3),e.cylZ(Z,t*.86,.9,.1,.155,1.7,26),Q(e,`brass`);for(let n of[-.72,-.3,.5,.92])e.cylZ(Z,t*.86,.9,n,.164,.05,26);e.pipe(Z,[[t*.86,.9,.95],[t*.86,.86,1.2],[t*.7,.5,1.35]],.022,8)}if(i>0&&(Q(e,`brass`),e.lathe(Z,0,2.04,-1.62,[[.355,0],[.285,.07],[.253,.13],[.248,.34],[.203,.455],[.09,.512],[0,.518]],34)),i>1){Q(e,`red`,1.5),e.lathe(Z,0,2.04,-1.62,[[.262,.16],[.272,.18],[.272,.26],[.262,.28]],34),Q(e,`brass`),e.lathe(Z,0,2.54,-1.62,[[.1,0],[.12,.03],[.07,.09],[.045,.16],[0,.18]],20);for(let t of a)e.pipe(Z,[[t*.22,2.24,-1.62],[t*.52,1.92,-1.6],[t*.61,1.5,-1.66],[t*.64,1.05,-1.8],[t*.5,.3,-1.88]],.036,10)}}*make(){this.bf=2.3,this.bb=1.5;let e=new K,t=[-1,1];this.wheels=[{z:-2.98,r:.27},{z:2,r:.27}],Q(e,`frame`);for(let n of t)e.box(Z,n*.27,.62,-.5,.05,.34,6.2,.01),e.box(Z,n*.27,.42,-2.98,.05,.3,.5,.01);e.box(Z,0,.7,-.8,.5,.05,5,0);for(let t of[-1.9,-.8,.3,1.4])e.box(Z,0,.5,t,.54,.2,.06,.01);for(let n of t)for(let t of m1){Q(e,`iron`);for(let r=0;r<5;r++)e.box(Z,n*.33,.88+r*.022,t,.06,.018,.62-r*.1,0)}Q(e,`smoke`),e.cylZ(Z,0,1.6,-2.62,.55,.96,40),Q(e,`black`),e.cylZ(Z,0,1.6,-.62,.52,3.05,40),e.cylZ(Z,0,1.6,1.24,.57,.72,40),Q(e,`brass`);for(let t of[-2.1,-1.25,-.45,.35,.9])e.cylZ(Z,0,1.6,t,.532,.035,40);Q(e,`smoke`);for(let t of[-3.09,-2.16])e.cylZ(Z,0,1.6,t,.565,.05,40);for(let t=0;t<26;t++){let n=t/26*6.283;e.rivet(Z,Math.cos(n)*.555,1.6+Math.sin(n)*.555,-2.2,Math.cos(n),Math.sin(n),0,.013),e.rivet(Z,Math.cos(n)*.52,1.6+Math.sin(n)*.52,-3.12,0,0,-1,.014),(n<3.3||n>6)&&e.rivet(Z,Math.cos(n)*.575,1.6+Math.sin(n)*.575,1.55,Math.cos(n),Math.sin(n),0,.012)}e.lathe(Z,0,1.6,-3.115,[[0,-.115],[.2,-.1],[.36,-.06],[.43,-.02],[.44,0]],36,`z`),Q(e,`iron`);for(let t of[-.16,.16])e.box(Z,.06,1.6+t,-3.2,.74,.06,.03,.008),e.cylY(Z,.44,1.6+t,-3.17,.035,.1,8);e.cylZ(Z,0,1.6,-3.26,.035,.12,10),Q(e,`steel`);for(let t of[.6,2.7])e.at(0,1.6,-3.3,()=>e.beam(Z,i1(0,0,0),i1(Math.cos(t)*.2,Math.sin(t)*.2,0),.025,.025));yield,Q(e,`smoke`),e.lathe(Z,0,2.08,-2.62,[[.31,0],[.235,.05],[.19,.13],[.175,.3],[.175,.52],[.23,.62],[.315,.76]],32),Q(e,`copper`,.8),e.lathe(Z,0,2.08,-2.62,[[.315,.76],[.34,.79],[.335,.83],[.25,.93],[.2,.945],[.165,.94]],32),Q(e,`dark`),e.lathe(Z,0,2.08,-2.62,[[.165,.94],[.16,.5],[0,.5]],20),Q(e,`black`),e.lathe(Z,0,2.04,-1.62,[[.34,0],[.27,.07],[.24,.13],[.235,.34],[.19,.45],[.08,.5],[0,.505]],30),Q(e,`iron`),e.cylY(Z,0,2.55,-1.62,.06,.05,12),Q(e,`black`),e.lathe(Z,0,2.04,-.05,[[.38,0],[.3,.07],[.275,.14],[.27,.38]],32),Q(e,`brass`),e.lathe(Z,0,2.04,-.05,[[.27,.38],[.268,.44],[.23,.54],[.13,.61],[0,.63]],32),e.lathe(Z,0,2.04,-.05,[[.385,-.01],[.385,.02],[.36,.035]],32),Q(e,`iron`);for(let n of t)e.beam(Z,i1(n*.17,2.08,-.86),i1(n*.15,2.42,-.86),.03,.05);e.cylX(Z,0,2.42,-.86,.015,.36,8),Q(e,`brass`),e.lathe(Z,0,2.16,-.86,[[.135,0],[.125,.03],[.095,.1],[.075,.19],[.04,.235],[0,.24]],22),e.lathe(Z,0,2.17,-.86,[[.133,0],[.12,.01],[.06,.17],[0,.2]],14);for(let t of[-.08,.08])Q(e,`brass`),e.cylY(Z,t,2.2,.72,.045,.22,14),e.lathe(Z,t,2.31,.72,[[.06,0],[.06,.03],[.03,.06],[.012,.1]],12);e.box(Z,0,2.12,.72,.3,.06,.16,.01),e.pipe(Z,[[.12,2.1,1],[.12,2.32,.98]],.022,8),e.cylY(Z,.12,2.44,.98,.045,.2,14),e.lathe(Z,.12,2.56,.98,[[.045,0],[.045,.02],[.02,.06],[.01,.1]],12),yield,Q(e,`black`),e.box(Z,0,2.18,-3,.26,.06,.3,.01),e.cylZ(Z,0,2.4,-3.03,.19,.3,26),Q(e,`brass`),e.lathe(Z,0,2.4,-3.19,[[.17,-.03],[.205,-.025],[.205,.02]],26,`z`),Q(e,`iron`),e.cylY(Z,0,2.62,-3.02,.05,.08,12),Q(e,`dark`),e.lathe(Z,0,2.4,-3.19,[[0,.02],[.17,0]],20,`z`),yield;for(let n of t){Q(e,`black`),e.box(Z,n*.79,1.13,-.85,.46,.035,4.85,.008),Q(e,`red`),e.box(Z,n*1.022,1.095,-.85,.02,.1,4.85,.004),Q(e,`iron`);for(let t of[-2.9,-1.7,-.4,.9])e.beam(Z,i1(n*.5,1.3,t),i1(n*.98,1.1,t),.03,.05);Q(e,`brass`),e.pipe(Z,[[n*.6,1.93,-2.95],[n*.6,1.93,1.5]],.016,8);for(let t of[-2.8,-1.9,-.9,.1,1.1])e.pipe(Z,[[n*.47,1.86,t],[n*.6,1.93,t]],.014,6);Q(e,`copper`),e.pipe(Z,[[n*.34,2.02,1.5],[n*.58,1.75,1.2],[n*.6,1.72,0],[n*.56,1.68,-.95],[n*.5,1.6,-1]],.021,8),Q(e,`iron`),e.pipe(Z,[[n*.2,2.25,-1.62],[n*.5,1.9,-1.55],[n*.57,1.5,-1.62],[n*.6,1.05,-1.75],[n*.42,.25,-1.78]],.018,6),e.pipe(Z,[[n*.2,2.25,-1.62],[n*.52,1.88,-1.45],[n*.58,1.4,-1],[n*.5,.9,-.86],[n*.42,.25,-.72]],.018,6),e.beam(Z,i1(n*.92,1.1,-3.15),i1(n*.92,.55,-3.2),.03,.03),Q(e,`black`);for(let t of[.35,.72])e.box(Z,n*.9,t,2.9,.24,.03,.34,.006);e.box(Z,+n,.72,3.08,.03,.85,.03,0),e.box(Z,+n,.72,2.72,.03,.85,.03,0),yield,Q(e,`black`),e.cylZ(Z,n*.78,.46,h1,.245,.66,28),Q(e,`green`),e.cylZ(Z,n*.78,.46,h1,.255,.46,28),Q(e,`iron`);for(let r of t){e.cylZ(Z,n*.78,.46,h1+r*.345,.265,.04,28);for(let t=0;t<10;t++){let i=t/10*6.283;e.rivet(Z,n*.78+Math.cos(i)*.225,.46+Math.sin(i)*.225,h1+r*.365,0,0,r,.016)}}Q(e,`brass`),e.lathe(Z,n*.78,.46,-2.915,[[0,-.05],[.1,-.045],[.16,0]],20,`z`),Q(e,`black`),e.cylZ(Z,n*.74,.87,h1,.15,.72,24),Q(e,`iron`);for(let r of t)e.cylZ(Z,n*.74,.87,h1+r*.37,.16,.03,24);Q(e,`black`),e.box(Z,n*.72,.7,h1,.34,.22,.5,.02),e.pipe(Z,[[n*.44,1.62,-2.57],[n*.68,1.4,-2.57],[n*.74,1,-2.57]],.075,10),Q(e,`steel`,.8),e.box(Z,n*.74,.555,-1.82,.075,.035,.74,.006),e.box(Z,n*.74,.365,-1.82,.075,.035,.74,.006),Q(e,`frame`),e.box(Z,n*.66,.72,-1.44,.34,.78,.05,.01),e.box(Z,n*.74,.95,-1.15,.06,.3,.1,.01),e.box(Z,n*.64,1.06,-1.15,.26,.07,.1,.01),Q(e,`iron`);for(let t of m1)e.box(Z,n*.4,.42,t+.47,.1,.24,.05,.01),e.beam(Z,i1(n*.46,.82,t+.47),i1(n*.46,.3,t+.47),.025,.05)}Q(e,`black`),e.box(Z,0,1.02,-2.6,.86,.36,.84,.03),Q(e,`black`),e.cylY(Z,-.72,1.5,-1,.12,.3,18),e.cylY(Z,-.72,1.86,-1,.1,.26,18),Q(e,`brass`);for(let t of[1.36,1.66,1.72,2])e.cylY(Z,-.72,t,-1,.13,.03,18);Q(e,`copper`),e.pipe(Z,[[-.72,2.02,-1],[-.6,2.12,-.9],[-.42,2.02,-.5],[-.3,2.1,-.1]],.02,7),Q(e,`frame`),e.cylZ(Z,-.76,1,.35,.13,1.1,18),Q(e,`brass`),e.cylZ(Z,.74,1.24,1.1,.05,.3,12),Q(e,`copper`),e.pipe(Z,[[.74,1.24,.95],[.7,1.45,.5],[.56,1.7,.1],[.5,1.72,-.2]],.024,8),yield,Q(e,`black`),e.box(Z,0,.95,-3.3,1.7,.03,.7,.006),Q(e,`red`),e.box(Z,0,.8,-3.62,1.96,.3,.09,.015),Q(e,`cream`),e.box(Z,0,.8,-3.668,1.9,.018,.005,0),Q(e,`iron`);for(let t=-4;t<=4;t++)for(let n of[.71,.89])e.rivet(Z,t*.21,n,-3.666,0,0,-1,.014);Q(e,`frame`);for(let t=-5;t<=5;t++)e.beam(Z,i1(t*.165,.64,-3.62),i1(t*.15,.12,-3.98+Math.abs(t)*.055),.035,.05);e.pipe(Z,[[-.78,.12,-3.7],[-.4,.12,-3.86],[0,.12,-3.99],[.4,.12,-3.86],[.78,.12,-3.7]],.03,6),d1(e,-3.66,-1),Q(e,`smoke`),e.box(Z,0,1.08,1.2,1.02,.75,.85,.04),Q(e,`frame`),e.box(Z,0,.6,1.2,.5,.3,.8,.02),e.box(Z,0,.82,2,1.5,.1,1.7,.01),yield,Q(e,`green`);for(let n of t){e.box(Z,n*.99,1.52,2.32,.035,.96,1.5,.008),e.box(Z,n*.99,2.86,2.32,.035,.26,1.5,.008);for(let[t,r]of[[1.63,.12],[2.98,.18]])e.box(Z,n*.99,2.36,t,.035,.78,r,.008);e.box(Z,n*.77,1.52,1.585,.42,.96,.035,.008),e.box(Z,n*.955,2.36,1.585,.07,.76,.035,.008),e.box(Z,n*.4,2.4,1.585,.08,.7,.035,.008)}e.box(Z,0,2.86,1.585,1.98,.26,.035,.008),e.box(Z,0,2.4,1.585,.76,.66,.03,.006),e.box(Z,0,1.06,2.32,1.98,.06,1.56,.008),Q(e,`cream`);for(let n of t)for(let[t,r,i,a]of[[1.98,.012,2.32,1.42],[1.1,.012,2.32,1.42],[1.54,.88,1.615,.012],[1.54,.88,3.025,.012]])e.box(Z,n*1.0095,t,i,.004,r,a,0);Q(e,`brass`);for(let n of t)e.pipe(Z,[[n*1.05,1.2,3.1],[n*1.05,2.4,3.1]],.016,8),e.box(Z,+n,2,2.27,.06,.035,1.25,.008);e.tint(.5,.32,.2),e.mr=null;for(let n of t){e.box(`wood`,n*.985,2.02,2.3,.09,.04,1.24,.008);for(let[t,r]of[[2.02,.03],[2.7,.03]])e.box(`wood`,n*.68,t+.02,1.6,.5,r,.06,0)}Q(e,`black`),l1(e,Z,1.14,2.96,.26,.035,1.28,3.42,14),e.box(Z,0,3.24,2.35,.62,.06,.6,.015),e.tint(.34,.22,.13),e.mr=null,l1(e,`wood`,1,2.9,.24,.015,1.6,3.2,10),e.box(`glass`,.68,2.37,1.585,.5,.66,.01,0),e.box(`glass`,-.68,2.37,1.585,.5,.66,.01,0),this.body(e),yield,this.lampMat=mh(new se({color:6709068,emissive:0xffe2a8,emissiveIntensity:.6,roughness:.15}),`lamp`);let n=new I(new mr(.3,20,8,0,6.283,0,.6).rotateX(-Math.PI/2),this.lampMat);n.position.set(0,2.4,-2.95),n.name=`lens`,this.lens=n,this.g.add(n),yield;let r=[],i=(e,t,n,i,a,o,s,c={bg:`#7a1610`,fg:`#e8c98a`,w:256,h:128,font:`800 84px Georgia,"Noto Serif TC",serif`})=>{r.push({t:e,w:t,h:n,x:i,y:a,z:o,ry:s,o:c})};i(`17`,.34,.17,0,1.96,-3.19,Math.PI);for(let e of t)i(`老樟`,.52,.24,e*1.0135,1.74,2.32,e*Math.PI/2),i(`17`,.3,.15,e*1.0135,1.36,2.32,e*Math.PI/2);i(`17`,.3,.2,.62,.8,-3.672,Math.PI,{bg:`#7a1610`,fg:`#f2e6c8`,w:192,h:128,font:`800 96px Georgia,serif`}),this.plate(r),yield,this.interior(),yield,this.fireMat=this.fm,this.gear()}fm=mh(new se({color:2099200,emissive:0xff6a18,emissiveIntensity:3,map:wh(`noise`),emissiveMap:wh(`noise`)}),`lamp`);drivers(){return m1.map(e=>({z:e,r:.42}))}interior(){let e=new K;Q(e,`smoke`,1.3),e.lathe(Z,0,1.6,1.63,[[0,.06],[.53,.05],[.565,.03],[.565,-.05]].map(e=>e),36,`z`),e.cylZ(Z,0,1.6,1.65,.56,.1,36),this.body(e),e=new K,Q(e,`smoke`,1.3);for(let t=0;t<22;t++){let n=t/22*6.283;e.rivet(Z,Math.cos(n)*.5,1.6+Math.sin(n)*.5,1.7,0,0,1,.015)}Q(e,`iron`),e.box(Z,0,1.36,1.72,.5,.36,.05,.02),e.box(Z,0,1.56,1.75,.7,.03,.03,.005),e.box(Z,0,1.16,1.75,.7,.03,.03,.005),e.box(Z,0,1.13,1.8299999999999998,.5,.02,.22,.005),Q(e,`copper`),e.pipe(Z,[[-.42,1.2,1.73],[-.46,1.7,1.75],[-.3,2.05,1.73],[-.14,2.22,1.73]],.018,8),e.pipe(Z,[[.42,1.2,1.73],[.45,1.75,1.7599999999999998],[.36,2.1,1.73],[.14,2.24,1.73]],.018,8),e.pipe(Z,[[-.6,1.12,1.73],[-.62,1.8,1.73],[-.5,2.3,1.71],[-.18,2.4,1.71]],.015,8),e.pipe(Z,[[.1,2.18,1.71],[.34,2.12,1.73],[.6,1.98,1.73],[.7,1.8,1.75]],.015,8),e.pipe(Z,[[-.25,1.75,1.72],[-.33,1.6,1.75],[-.36,1.3,1.73]],.012,7),Q(e,`brass`);for(let[t,n]of[[-.42,1.72],[.44,1.7],[-.6,1.6],[.24,2.14]])e.cylZ(Z,t,n,1.7899999999999998,.012,.12,8),e.at(t,n,1.8499999999999999,()=>{e.add(Z,new yr(.045,.01,6,16)),e.box(Z,0,0,0,.09,.012,.01,0),e.box(Z,0,0,0,.012,.09,.01,0)});for(let[t,n]of[[0,.115],[-.29,.09]])Q(e,`iron`),e.cylZ(Z,t,2.26,1.7299999999999998,n+.015,.06,28),Q(e,`brass`),e.at(t,2.26,1.7649999999999997,()=>e.add(Z,new yr(n+.006,.013,8,32)));Q(e,`iron`),e.box(Z,-.13,2.13,1.6999999999999997,.6,.05,.03,.008),Q(e,`brass`);for(let t of[1.66,2])e.cylZ(Z,.29,t,1.73,.02,.1,10),e.box(Z,.29,t,1.7799999999999998,.05,.05,.05,.01);e.mr=null,e.tint(1),e.cylY(`glass`,.29,1.83,1.7799999999999998,.018,.3,10),Q(e,`brass`),e.cylY(Z,.74,1.78,1.7899999999999998,.055,.12,16),Q(e,`iron`),e.cylY(Z,.74,1.45,1.7899999999999998,.025,.6,10),e.box(Z,.8,1.35,2.05,.06,.5,.1,.01),Q(e,`brass`),e.at(.76,1.62,2.05,()=>{e.add(Z,new yr(.13,.012,8,28).rotateY(Math.PI/2));for(let t=0;t<4;t++)e.at(0,0,0,()=>e.box(Z,0,.065,0,.012,.13,.012,0),0,t*Math.PI/2)}),Q(e,`leather`);for(let t of[-.74,.74])e.box(Z,t,1.56,2.82,.42,.08,.36,.03),Q(e,`iron`),e.box(Z,t,1.3,2.82,.06,.46,.06,0),Q(e,`leather`);Q(e,`iron`),e.pipe(Z,[[-.1,2.86,1.7],[.5,2.8,2.2],[.72,2.78,2.7]],.008,5);let t=e.build(this.mats,!1);this.cabin.add(t),this.g.add(this.cabin);let n=document.createElement(`canvas`);n.width=512,n.height=256;let r=n.getContext(`2d`),i=e=>{r.resetTransform(),r.translate(e*256,0),r.fillStyle=`#efe7d2`,r.beginPath(),r.arc(128,128,128,0,7),r.fill(),r.translate(128,128);let t=-2.35;if(!e)for(let[e,n,i]of[[.5,.83,`#3f8f4a`],[.88,1,`#c03020`]])r.strokeStyle=i,r.lineWidth=14,r.beginPath(),r.arc(0,0,92,t+4.7*e-Math.PI/2,t+4.7*n-Math.PI/2),r.stroke();r.fillStyle=r.strokeStyle=`#1b1712`;for(let e=0;e<=12;e++)r.save(),r.rotate(t+4.7*e/12),r.fillRect(-2,-112,4,e%2?14:24),e%2||(r.translate(0,-70),r.rotate(-(t+4.7*e/12)),r.font=`700 24px Georgia`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(String(e),0,0)),r.restore();r.font=`600 20px "Microsoft JhengHei"`,r.textAlign=`center`,r.fillText(e?`煞車`:`汽壓`,0,58)},a=[],o=[],c=[];for(let[e,t,n]of[[0,0,.115],[1,-.29,.09]]){i(e);let r=a.length/3,s=new T(n,32),l=s.attributes.position,u=s.attributes.uv;for(let n=0;n<l.count;n++)a.push(l.getX(n)+t,l.getY(n)+2.26,1.7639999999999998),o.push((u.getX(n)+e)/2,u.getY(n));for(let e=0;e<s.index.count;e++)c.push(r+s.index.getX(e));let d=new I(new st(.007,n*.85,.003).translate(0,n*.32,0),new O({color:1445900}));d.position.set(t,2.26,1.7719999999999998),this.cabin.add(d),this.needles.push(d)}{let e=new s,t=new k(n);e.setAttribute(`position`,new un(a,3)),e.setAttribute(`normal`,new un(a.map((e,t)=>+(t%3==2)),3)),e.setAttribute(`uv`,new un(o,2)),e.setIndex(c),t.colorSpace=fn,t.anisotropy=4;let r=new I(e,mh(new se({map:t,roughness:.35}),`text`));r.name=`dial`,this.cabin.add(r)}this.water=new I(new xi(.012,.012,.3,8).translate(0,.15,0),new O({color:5935002})),this.water.position.set(.29,1.68,1.7799999999999998),this.cabin.add(this.water);let l=e=>{let t=new K;e(t);let n=t.build(this.mats,!1);return this.cabin.add(n),n};this.reg=l(e=>{Q(e,`red`),e.cylZ(Z,0,0,0,.05,.05,14),Q(e,`steel`),e.box(Z,.22,0,.02,.46,.035,.02,.006),Q(e,`red`),e.cylX(Z,.48,0,.02,.024,.12,10)}),this.reg.position.set(0,2,1.77),this.brk=l(e=>{Q(e,`brass`),e.cylY(Z,0,0,0,.04,.04,12),e.box(Z,0,.01,.13,.025,.02,.26,.005),Q(e,`leather`),e.sphere(Z,0,.01,.28,.032)}),this.brk.position.set(.74,1.86,1.7899999999999998);for(let e of[-1,1]){let t=l(t=>{Q(t,`smoke`,1.6),t.box(Z,e*.085,0,0,.168,.3,.025,.008),Q(t,`steel`),t.box(Z,e*.035,0,.03,.015,.12,.03,.004)});t.position.set(0,1.36,1.765),t.userData.e=e,this.door.push(t)}let u=new I(new dn(.34,.28),this.fm);u.position.set(0,1.36,1.7479999999999998),this.g.add(u)}gear(){let e=new K,t=(t,n=.062)=>{e.cylX(Z,0,0,t,n,.05,12)},n=(n,r,i=.035)=>{e.box(Z,0,0,n/2,i,r,n-.06,.008),t(0),t(n)};Q(e,`steel`);for(let r of[0,1]){let i=r*7;e.bone=i,e.box(Z,0,0,0,.035,.075,2.2,.01);for(let n of[-1.1,0,1.1])t(n,.075),Q(e,`brass`),e.cylX(Z,0,0,n,.035,.06,12),Q(e,`steel`);e.bone=i+1,e.box(Z,0,0,g1/2,.034,.085,1.42,.012),t(0,.07),t(g1,.09),Q(e,`red`);for(let t of[-1,1])e.box(Z,t*.0175,0,g1/2,.003,.034,1.12,0);Q(e,`steel`),e.bone=i+2,e.box(Z,0,0,0,.1,.15,.2,.015),e.cylZ(Z,0,0,-.3,.028,.6,12),e.box(Z,0,-.13,0,.03,.16,.06,.005),e.bone=i+3,n(1,.045,.025),e.bone=i+4,e.box(Z,0,.02,0,.03,.42,.07,.015),e.box(Z,0,-.24,.02,.025,.2,.04,.006),t(0,.045),e.bone=i+5,n(1.02,.04,.022),e.bone=i+6,e.box(Z,0,-.33,0,.022,.66,.045,.006),t(0,.035),e.at(0,-.66,0,()=>e.cylX(Z,0,0,0,.035,.05,12)),e.cylZ(Z,0,0,-.2,.016,.42,8)}let r=e.pack(o1),i=e.bones.get(Z),a=i.length,o=new Uint16Array(a*4),s=new Float32Array(a*4);for(let e=0;e<a;e++)o[e*4]=i[e],s[e*4]=1;r.setAttribute(`skinIndex`,new va(o,4)),r.setAttribute(`skinWeight`,new va(s,4));for(let e=0;e<14;e++){let e=new fe;e.matrixAutoUpdate=!1,this.bones.push(e)}let c=new fe;this.bones.forEach(e=>c.add(e)),c.visible=!1,this.rods=new ir(r,ng({arch:o1,cab:this.cab,dirt:1,ud:this.mats.arch.userData.dirt})),this.rods.add(c),this.rods.bind(new Cn(this.bones,this.bones.map(()=>new F)),new F),this.rods.receiveShadow=!0,this.rods.frustumCulled=!1,this.g.add(this.rods),this.pose(0)}rodMatrix=new F;pose(e){let t=this.rodMatrix,n=(e,n,r,i,a,o)=>{let s=es(a-r,o-i),c=(o-i)/s,l=(a-r)/s;t.set(1,0,0,n,0,c,l,r,0,-l,c,i,0,0,0,1),this.bones[e].matrix.copy(t)};for(let r of[0,1]){let i=r?1:-1,a=-e+(r?0:Math.PI/2),o=.42+Math.cos(a)*p1,s=Math.sin(a)*p1,c=r*7;n(c,i*.6,o,m1[1]+s,o,m1[1]+s+1);let l=m1[1]+s-Math.sqrt(g1*g1-(o-.46)**2);n(c+1,i*.7,.46,l,o,m1[1]+s),n(c+2,i*.74,.46,l,.46,l+1);let u=a+1.75,d=.42+Math.cos(u)*.1,f=m1[1]+Math.sin(u)*.1,p=-1.15,m=(f-m1[1])*1.9,h=.93-.33*Math.cos(m),g=p+.33*Math.sin(m)+.02;{let e=es(d-h,f-g),n=(f-g)/e,r=(d-h)/e;t.set(1,0,0,i*.79,0,n,r*e,h,0,-r,n*e,g,0,0,0,1),this.bones[c+3].matrix.copy(t)}n(c+4,i*.79,.93,p,.93-Math.sin(m),p+Math.cos(m));let _=-2.05+m*.16*this.cutoff+(l+1.77)*.12;n(c+5,i*.76,.9,_,.93+.1*this.cutoff,p);{let e=l-_,t=Math.asin(vt.clamp(e/.66,-.9,.9));n(c+6,i*.8,.9,_,.9-Math.sin(-t),_+Math.cos(t))}}}},v1=class extends c1{coal;constructor(e=.5){super(`煤水車`,4.5,8,e),this.bf=this.bb=1.15;let t=new K,n=[-1,1];u1(t,-1.15,.95,.3,this.wheels),u1(t,1.15,.95,.3,this.wheels),Q(t,`frame`),t.box(Z,0,.74,0,1.5,.14,4.1,.02);for(let e of n)t.box(Z,e*.72,.7,0,.06,.22,4.1,.01);Q(t,`red`),t.box(Z,0,.76,2.08,1.9,.26,.07,.012),d1(t,2.1,1),Q(t,`green`),t.box(Z,0,1.33,.12,1.86,1.04,3.8,.035);for(let e of n)t.at(e*.955,1.94,.12,()=>t.box(Z,0,0,0,.03,.3,3.8,.006),0,0,-e*.28);t.box(Z,0,1.94,2,1.95,.28,.03,.006),Q(t,`cream`);for(let e of n)for(let[n,r,i,a]of[[1.72,.012,.12,3.5],[.94,.012,.12,3.5],[1.33,.79,-1.63,.012],[1.33,.79,1.87,.012]])t.box(Z,e*.9315,n,i,.004,r,a,0);Q(t,`green`);for(let e of n){for(let n=0;n<24;n++)for(let r of[.86,1.8])t.rivet(Z,e*.93,r,-1.72+n*.16,e,0,0,.012);for(let n=0;n<6;n++)for(let r of[-1.72,1.96])t.rivet(Z,e*.93,.98+n*.14,r,e,0,0,.012)}for(let e=0;e<12;e++)for(let n of[.86,1.8])t.rivet(Z,-.85+e*.155,n,2.02,0,0,1,.012);Q(t,`iron`);for(let e of[1.05,1.35,1.65,1.95])t.box(Z,.62,e,2.07,.32,.025,.03,0);for(let e of[.47,.77])t.beam(Z,i1(e,.85,2.07),i1(e,2.12,2.05),.025,.025);Q(t,`black`),t.box(Z,0,1.89,1.35,.7,.1,.6,.02),t.cylY(Z,0,1.97,1.35,.22,.06,20),t.box(Z,-.6,2.2,2,.16,.22,.14,.015),Q(t,`lampR`),t.cylZ(Z,-.6,2.2,2.08,.055,.02,14),t.mr=null,t.tint(.4,.28,.2),t.box(`wood`,0,1.6,-1.8,1.4,1.1,.05,.008),this.body(t);let r=new dn(1.75,2.75,16,24).rotateX(-Math.PI/2),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getZ(e),r=Math.max(0,1-(Math.abs(t)/.9)**3)*Math.max(0,1-(Math.abs(n)/1.42)**4);i.setY(e,r*.34+Math.abs(go(t*7,n*7))*.1+go(t*17,n*17)*.05),i.setX(e,t+go(t*11,n*11+5)*.035)}let a=r.toNonIndexed();a.computeVertexNormals();{let e=new K;e.tint(.0075,.008,.0103),e.add(`coal`,a),this.coal=new I(e.pack(o1),this.mats.arch)}this.coal.position.set(0,1.78,-.42),this.coal.receiveShadow=!0,this.g.add(this.coal),this.plate(n.map(e=>({t:`雲頂林鐵`,w:1.9,h:.36,x:e*.936,y:1.36,z:.12,ry:e*Math.PI/2,o:{bg:`#1a4635`,fg:`#e6d6a6`,w:512,h:97,font:`700 70px "Noto Serif TC","PMingLiU",serif`}})))}setCoal(e){this.coal.position.y=1.3+.48*e}},y1=[[.32,.05,.05],[.08,.14,.3],[.5,.45,.36],[.12,.22,.16],[.45,.28,.1],[.18,.16,.2],[.55,.5,.5]];function b1(e,t,n,r,i,a=0){e.at(t,n,r,()=>{let t=.92+i()*.14,n=y1[i()*y1.length|0];e.mr=[0,.85],e.tint(n[0],n[1],n[2]),e.at(0,.26*t,0,()=>e.add(Z,new ht(.14,.28,2,8).scale(1.18,1,.8)));for(let t of[-1,1])e.at(t*.18,.28,-.08,()=>e.add(Z,new ht(.045,.3,1,5)),0,.6,t*.12);e.tint(.05,.05,.07);for(let t of[-1,1])e.at(t*.08,.02,-.2,()=>e.add(Z,new ht(.065,.3,1,5).rotateX(Math.PI/2)));if(Q(e,`skin`,.8+i()*.4),e.sphere(Z,0,.66*t,-.01,.095,10,7),e.cylY(Z,0,.54*t,0,.045,.12,5),e.tint(.02,.015,.012),e.mr=[0,.5],e.at(0,.685*t,.012,()=>e.add(Z,new mr(.105,10,5,0,6.283,0,1.7).rotateX(.35))),i()<.3){let n=y1[i()*7|0];e.tint(n[0],n[1],n[2]),e.cylY(Z,0,.73*t,0,.16,.015,12),e.cylY(Z,0,.77*t,0,.095,.09,10,.085)}},a)}var x1=class extends c1{trim(e,[t]){for(let n of[-1,1]){if(t>0){Q(e,`cream`,1.05),e.box(Z,n*1.011,1.45,0,.012,.2,6.9,0),Q(e,`red`,1.2);for(let t of[1.34,1.56])e.box(Z,n*1.014,t,0,.012,.025,6.9,0)}if(t>1){Q(e,`brass`);for(let t of[1.6,2.345])e.box(Z,n*1.016,t,0,.022,.03,6.9,0);for(let t=0;t<=7;t++)e.box(Z,n*1.014,1.97,-3.45+t*.9857,.018,.74,.03,0)}if(t>2){Q(e,`red`,1.1),e.box(Z,n*1.01,1.09,0,.012,.42,6.9,0),Q(e,`brass`);for(let t of[.89,1.29])e.box(Z,n*1.016,t,0,.012,.022,6.9,0);Q(e,`lamp`);for(let t=0;t<12;t++)e.sphere(Z,n*1.09,2.52,-3.9+t*.709,.038,8,6)}}}constructor(e,t,n=!1,r=.7){super(e,8.7,7.5,r),this.bf=this.bb=2.75;let i=new K,a=[-1,1],o=mo(t);u1(i,-2.75,1.05,.3,this.wheels),u1(i,2.75,1.05,.3,this.wheels),Q(i,`frame`),i.box(Z,0,.72,0,1.7,.16,8.2,.02);for(let e of a)i.box(Z,e*.84,.7,0,.07,.2,8.2,.01),i.pipe(Z,[[e*.7,.6599999999999999,-2.1],[e*.7,.39999999999999997,-.9],[e*.7,.39999999999999997,.9],[e*.7,.6599999999999999,2.1]],.018,6,!1);i.box(Z,.45,.45999999999999996,.2,.55,.34,1,.02),Q(i,`iron`),i.cylZ(Z,-.4,.45999999999999996,-.4,.14,.7,16),d1(i,-4.12,-1),d1(i,4.12,1);let s=n?1.35:1.62,c=n?.98:.7,l=2.56,u=n?5:7,d=6.9/u,f=d-(n?.16:.3);for(let e of a){n?(Q(i,`blue`),i.box(Z,e*.98,(.82+s)/2,0,.05,s-.82,6.9,.01),Q(i,`cream`),i.box(Z,e*1.006,s-.06,0,.01,.05,6.9,0),i.box(Z,e*.98,(s+c+l)/2,0,.05,l-s-c,6.9,.01)):(i.mr=null,i.tint(.62,.27,.14),i.at(e*.98,(.82+s)/2,0,()=>i.box(`wood`,0,0,0,.05,s-.82,6.9,.01,1.6)),i.box(`wood`,e*.98,(s+c+l)/2,0,.05,l-s-c,6.9,.01,.6),i.tint(.36,.15,.08),i.box(`wood`,e*1.005,s-.03,0,.035,.05,6.9,.005),i.box(`wood`,e*1.005,s+c+.02,0,.03,.04,6.9,.005),i.box(`wood`,+e,.87,0,.03,.08,6.9,.005),Q(i,`cream`),i.box(Z,e*1.007,s-.12,0,.004,.014,6.7,0));for(let t=0;t<=u;t++){let r=-3.45+t*d,a=t===0||t===u?.16:d-f;n?(Q(i,`cream`),i.box(Z,e*.98,s+c/2,r,.05,c,a,.008)):(i.mr=null,i.tint(.5,.21,.11),i.box(`wood`,e*.98,s+c/2,r,.05,c,a,.008))}for(let t=0;t<u;t++){let r=-3.45+(t+.5)*d;if(!n){i.mr=null,i.tint(.72,.56,.36);let t=o()<.35?.3:0;i.box(`wood`,e*.968,s+c/2+t*.5,r,.025,.035,f,0);for(let t of a)i.box(`wood`,e*.968,s+c/2,r+t*(f/2-.015),.025,c,.03,0)}}if(i.mr=null,i.tint(1),i.box(`glass`,e*.96,s+c/2,0,.006,c,6.9-.1,0),n){Q(i,`cream`);for(let t of a)i.box(Z,e*.98,1.69,t*3.43,.052,1.7400000000000002,.05,.006)}}for(let e of a){let t=e*3.45;n?Q(i,`blue`):(i.mr=null,i.tint(.58,.25,.13));let r=n?Z:`wood`;for(let e of a)i.box(r,e*.66,1.69,t,.64,1.7400000000000002,.05,.01,1.6);i.box(r,0,2.48,t,.7,.2,.05,.01),n||i.tint(.4,.17,.09),i.box(r,0,1.24,t-e*.02,.64,.8,.04,.008),i.mr=null,i.tint(1),i.box(`glass`,0,2,t-e*.02,.56,.7,.01,0),Q(i,`frame`),i.box(Z,0,.82,e*3.8,1.75,.05,.7,.01),Q(i,`iron`);for(let t of[-.84,-.5,.5,.84])i.cylY(Z,t,1.2999999999999998,e*4.1,.018,.92,8);for(let t of[1.3199999999999998,1.75])for(let n of a)i.box(Z,n*.67,t,e*4.1,.36,.025,.03,0);for(let t of a)i.box(Z,t*.86,.56,e*3.8,.26,.03,.5,.006),i.box(Z,t*.9,.34,e*3.8,.22,.03,.5,.006),Q(i,`brass`),i.pipe(Z,[[t*.92,.9199999999999999,e*3.52],[t*.95,1.92,e*3.52]],.013,6),Q(i,`iron`),i.cylY(Z,t*.84,1.85,e*4.12,.02,1.95,8)}n?Q(i,`white`,.7):Q(i,`roof`),l1(i,Z,1.08,2.56,.34,.04,-4.28,4.28,14),i.mr=null,i.tint(.62,.5,.36),l1(i,`wood`,.96,2.52,.3,.015,-3.45,3.45,8),Q(i,`iron`);for(let e of[-2.4,0,2.4])i.cylY(Z,.3,2.93,e,.07,.1,12),i.lathe(Z,.3,2.98,e,[[.12,0],[.1,.03],[0,.05]],12);i.mr=null,i.tint(.42,.3,.2),i.box(`wood`,0,.84,0,1.9,.04,6.9,0);for(let e=0;e<(n?5:6);e++){let t=-2.75+e*1.12;for(let e of a)n?(Q(i,`red`,.5),i.box(Z,e*.55,1.24,t,.7,.1,.42,.03),i.box(Z,e*.55,1.5699999999999998,t+.22,.7,.62,.08,.03)):(i.mr=null,i.tint(.55,.36,.22),i.box(`wood`,e*.55,1.24,t,.72,.05,.42,.01),i.box(`wood`,e*.55,1.54,t+.22,.72,.55,.04,.01)),o()<.72&&b1(i,e*(.42+o()*.3),1.2999999999999998,t-.02,o)}Q(i,`lamp`);for(let e of[-2,0,2])i.sphere(Z,0,2.55,e,.065,10,8);Q(i,`brass`);for(let e of[-2,0,2])i.cylY(Z,0,2.66,e,.03,.14,8);this.body(i),this.plate(a.map(t=>({t:e,w:1.5,h:.15,x:t*1.011,y:2.46-(n?0:.02),z:0,ry:t*Math.PI/2,o:n?{bg:`#d8ccaa`,fg:`#1c3c46`,w:512,h:52,font:`700 40px "Noto Serif TC",serif`}:{bg:`#4a1f10`,fg:`#e8cf96`,w:512,h:52,font:`700 40px "Noto Serif TC","PMingLiU",serif`}})))}},S1=class extends c1{constructor(e,t=.7,n=[.4,.17,.1],r=`貨車`){super(r,6.7,8.5,t),this.bf=this.bb=1.95;let i=new K,a=[-1,1];u1(i,-1.95,1,.3,this.wheels),u1(i,1.95,1,.3,this.wheels),Q(i,`frame`),i.box(Z,0,.72,0,1.7,.16,6.2,.02),d1(i,-3.12,-1),d1(i,3.12,1),i.mr=null,i.tint(...n);for(let e of a)i.box(`wood`,e*.97,1.65,0,.05,1.66,6.1,.01,1.4),i.tint(n[0]*.8,n[1]*.8,n[2]*.8),i.box(`wood`,e*1.01,1.6,.15,.05,1.5,1.7,.012,1.4),i.tint(...n);for(let e of a)i.box(`wood`,0,1.65,e*3.05,1.94,1.66,.05,.01,1.4);Q(i,`iron`);for(let e of a){for(let t of[-3,-2,-1,1.35,2.2,3])i.box(Z,+e,1.65,t,.03,1.66,.06,.004);i.beam(Z,i1(+e,.9,-2.95),i1(+e,2.4,-1.05),.02,.05),i.beam(Z,i1(+e,.9,2.95),i1(+e,2.4,1.4),.02,.05),i.box(Z,e*1.05,2.42,.15,.03,.05,3.2,.004),i.box(Z,e*1.05,.84,.15,.03,.04,3.2,.004),i.box(Z,e*1.045,1.6,.75,.03,.3,.05,.006);for(let t of[1,2.2])i.box(Z,e*1.04,t,.15,.012,.06,1.7,0)}for(let e of a)for(let t of[1.1,1.4,1.7,2,2.3])i.box(Z,.7,t,e*3.1,.3,.025,.03,0);Q(i,`roof`),l1(i,Z,1.06,2.46,.26,.035,-3.15,3.15,12),this.body(i),this.plate(a.map(t=>({t:e,w:.95,h:.34,x:t*1.038,y:1.75,z:.15,ry:t*Math.PI/2,o:{bg:`#e6dcc2`,fg:`#8c1f14`,w:384,h:138,font:`800 92px "Noto Sans TC","Microsoft JhengHei",sans-serif`}})))}},C1=class extends c1{stack=i1(0,2.62,-1.6);lampAt=i1(0,1.95,-3.75);lampMat;cabin=new m;eye=i1(.45,2.12,1.15);constructor(e=.12,t){if(super(t?.[0]??`山嵐號`,t?.[1]??7.4,t?.[2]??21,e),t)return;this.bf=this.bb=2;let n=new K,r=[-1,1];u1(n,-2,1.25,.3,this.wheels),u1(n,2,1.25,.3,this.wheels),Q(n,`frame`),n.box(Z,0,.74,0,1.9,.2,7.1,.02),n.box(Z,0,.5,0,1.3,.36,1.4,.04),Q(n,`red`);for(let e of r)n.box(Z,0,.74,e*3.56,2,.34,.06,.012);d1(n,-3.6,-1),d1(n,3.6,1),Q(n,`cream`);for(let e of r)for(let t=-3;t<=3;t++)n.at(t*.28,.74,e*3.594,()=>n.box(Z,0,0,0,.07,.3,.004,0),0,0,.5);Q(n,`blue`),n.box(Z,0,1.38,-1.95,1.36,1.1,3,.07),n.box(Z,0,1.38,2.35,1.36,1.1,2.1,.07),Q(n,`cream`);for(let e of r)for(let[t,r]of[[-1.95,2.9],[2.35,2]])n.box(Z,e*.684,1.1,t,.006,.12,r,0);Q(n,`frame`);for(let e of r)for(let t of[-3,-2.2,-1.4,1.9,2.7]){n.box(Z,e*.682,1.56,t,.012,.5,.62,0),Q(n,`blue`,.7);for(let r=0;r<8;r++)n.at(e*.69,1.36+r*.058,t,()=>n.box(Z,0,0,0,.03,.008,.58,0),0,0,e*-.6);Q(n,`frame`)}n.box(Z,0,1.45,-3.46,.9,.6,.02,.005),Q(n,`iron`);for(let e=0;e<9;e++)n.box(Z,0,1.2+e*.065,-3.475,.86,.016,.02,0);n.cylY(Z,0,2.15,-1.6,.09,.5,16),Q(n,`dark`),n.cylY(Z,0,2.401,-1.6,.075,.004,14),Q(n,`cream`);for(let e of r){n.pipe(Z,[[e*.92,1.75,-3.45],[e*.92,1.75,-.5]],.016,6),n.pipe(Z,[[e*.92,1.75,1.35],[e*.92,1.75,3.45]],.016,6);for(let t of[-3.45,-2.5,-1.5,-.55,1.4,2.4,3.45])n.cylY(Z,e*.92,1.3,t,.015,.92,6)}Q(n,`blue`);for(let e of r){n.box(Z,e*.97,1.35,.4,.05,1.06,1.75,.01),n.box(Z,e*.97,2.68,.4,.05,.2,1.75,.01);for(let t of[-.43,.4,1.23])n.box(Z,e*.97,2.23,t,.05,.72,.1,.01)}for(let e of[-.45,1.25]){n.box(Z,0,1.35,e,1.9,1.06,.05,.01),n.box(Z,0,2.68,e,1.9,.2,.05,.01);for(let t of[-.93,0,.93])n.box(Z,t,2.23,e,.1,.72,.05,.01)}n.box(Z,0,.87,.4,1.9,.05,1.7,0),Q(n,`cream`);for(let e of r)n.box(Z,e*.997,1.1,.4,.006,.12,1.7,0);Q(n,`cream`),l1(n,Z,1.06,2.78,.2,.04,-.65,1.45,12),n.mr=null,n.tint(1);for(let e of r)n.box(`glass`,e*.97,2.23,.4,.01,.7,1.6,0);for(let e of[-.45,1.25])n.box(`glass`,0,2.23,e,1.8,.7,.01,0);Q(n,`black`);for(let e of r)n.box(Z,0,2,e<0?-3.4:3.34,.5,.2,.16,.03);Q(n,`lampR`);for(let e of[-.7,.7])n.cylZ(Z,e,1,3.6,.05,.03,14);this.body(n),this.lampMat=mh(new se({color:6709068,emissive:0xfff0cc,emissiveIntensity:1,roughness:.15}),`lamp`);for(let e of[-.12,.12]){let t=new I(new xi(.075,.075,.03,18).rotateX(Math.PI/2),this.lampMat);t.position.set(e,2,-3.49),this.g.add(t)}let i=new K;Q(i,`frame`,1.5),i.box(Z,.42,1.72,-.2,.95,.5,.35,.03),Q(i,`iron`);for(let e of[.15,.4,.65])i.at(e,1.99,-.12,()=>{i.cylY(Z,0,0,0,.085,.03,20)},0,.4);Q(i,`cream`);for(let e of[.15,.4,.65])i.at(e,2.002,-.114,()=>{i.cylY(Z,0,.012,0,.072,.01,20)},0,.4);Q(i,`red`),i.sphere(Z,.72,2.1,.05,.035),Q(i,`steel`),i.cylY(Z,.72,2.02,.05,.01,.15,6),Q(i,`leather`),i.box(Z,.5,1.45,.8,.5,.09,.45,.03),i.box(Z,.5,1.75,1.02,.5,.55,.08,.03),this.cabin.add(i.build(this.mats,!1)),this.g.add(this.cabin),this.plate(r.map(e=>({t:`山嵐`,w:.95,h:.3,x:+e,y:1.5,z:.4,ry:e*Math.PI/2,o:{bg:`#d9cfae`,fg:`#17404c`,w:384,h:121,font:`700 86px "Noto Serif TC","PMingLiU",serif`}})))}},w1=class extends C1{rotor=new m;spout=new m;tip=i1(0,1.16,-.92);spin=0;constructor(){super(.16,[`雪犁號`,9.4,25]),this.bf=2,this.bb=2.4,this.stack.set(.36,2.75,1.7),this.lampAt.set(0,3,-3.3),this.eye.set(.98,3.98,-.9);let e=new K,t=[-1,1];u1(e,-2,1.25,.3,this.wheels),u1(e,2.4,1.25,.3,this.wheels),Q(e,`frame`),e.box(Z,0,.74,.5,1.96,.2,7.9,.02),e.box(Z,0,.5,.2,1.3,.36,1.5,.04),Q(e,`red`),e.box(Z,0,.74,4.46,2,.34,.06,.012),d1(e,4.5,1),Q(e,`orange`),e.box(Z,0,1.5,1.72,1.5,1.34,5.2,.07),Q(e,`cream`);for(let n of t)e.box(Z,n*.754,1.12,1.72,.006,.13,5.05,0);Q(e,`frame`);for(let n of t)for(let t of[0,.95,1.9,2.85,3.7]){e.box(Z,n*.752,1.66,t,.012,.62,.72,0),Q(e,`orange`,.7);for(let r=0;r<8;r++)e.at(n*.76,1.4+r*.074,t,()=>e.box(Z,0,0,0,.03,.008,.68,0),0,0,n*-.6);Q(e,`frame`)}e.box(Z,0,1.55,4.33,1,.8,.02,.005),Q(e,`iron`);for(let t of[1.2,3])e.cylY(Z,0,2.2,t,.42,.08,20);Q(e,`black`),e.cylY(Z,.36,2.42,1.7,.1,.62,14),Q(e,`dark`),e.cylY(Z,.36,2.732,1.7,.08,.004,14),Q(e,`yellow`);for(let n of t){e.pipe(Z,[[n*.94,1.75,-.85],[n*.94,1.75,4.35]],.018,6);for(let t of[-.8,.5,1.8,3.1,4.35])e.cylY(Z,n*.94,1.3,t,.016,.92,6)}Q(e,`orange`);for(let n of t){e.box(Z,n*.97,1.4,-2.1,.05,1.16,2.1,.01),e.box(Z,n*.97,2.86,-2.1,.05,.16,2.1,.01);for(let t of[-3.1,-2.1,-1.1])e.box(Z,n*.97,2.38,t,.05,.82,.1,.01)}for(let t of[-3.12,-1.08]){e.box(Z,0,1.4,t,1.9,1.16,.05,.01),e.box(Z,0,2.86,t,1.9,.16,.05,.01);for(let n of[-.93,.93])e.box(Z,n,2.38,t,.1,.82,.05,.01)}e.box(Z,0,.87,-2.1,1.9,.05,2,0),Q(e,`cream`);for(let n of t)e.box(Z,n*.997,1.12,-2.1,.006,.13,2.05,0);l1(e,Z,1.08,2.95,.18,.05,-3.35,-.95,12),e.mr=null,e.tint(1);for(let n of t)e.box(`glass`,n*.97,2.38,-2.1,.01,.8,1.9,0);for(let t of[-3.12,-1.08])e.box(`glass`,0,2.38,t,1.8,.8,.01,0);Q(e,`fire`),e.cylY(Z,-.6,3.2,-2.2,.09,.16,12),Q(e,`black`);for(let n of t)e.box(Z,n*.42,3.02,-3.34,.26,.22,.16,.03);Q(e,`lampR`);for(let t of[-.7,.7])e.cylZ(Z,t,1,4.5,.05,.03,14);Q(e,`orange`);for(let n of t){e.box(Z,n*1.44,1.24,-3.95,.05,2.2,1,.01),e.at(n*1.55,1.24,-4.62,()=>e.box(Z,0,0,0,.045,2.2,.62,.01),n*-.36);for(let t=0;t<9;t++)Q(e,t%2?`black`:`yellow`),e.at(n*1.66,.26+t*.245,-4.9,()=>e.box(Z,0,0,0,.075,.245,.07,0),n*-.36);Q(e,`orange`)}e.box(Z,0,2.33,-4.05,2.92,.05,1.2,.01),e.at(0,2.46,-4.72,()=>e.box(Z,0,0,0,3.1,.045,.5,.01),0,.5);for(let t=0;t<13;t++)Q(e,t%2?`black`:`yellow`),e.box(Z,-1.5+t*.25,2.6,-4.93,.25,.1,.06,0);Q(e,`orange`,.5),e.box(Z,0,1.24,-3.42,2.9,2.2,.06,.01),Q(e,`dark`),e.cylZ(Z,0,1.24,-3.47,1.12,.04,28),Q(e,`steel`),e.box(Z,0,.13,-4.55,3,.06,.7,.01),Q(e,`iron`);for(let n of t)e.beam(Z,i1(n*.7,.8,-3.4),i1(n*.7,.62,-2.7),.16,.2),e.beam(Z,i1(n*1.38,2.3,-3.6),i1(n*.95,2.75,-3.1),.07,.07);this.body(e);{let e=new K;Q(e,`red`),e.lathe(Z,0,0,0,[[.02,-.42],[.16,-.3],[.24,-.06],[.24,.3]],16,`z`),Q(e,`steel`),e.at(0,0,.02,()=>e.add(Z,new yr(1.04,.035,6,34)));for(let t=0;t<10;t++)e.at(0,0,0,()=>{Q(e,`orange`,.9),e.at(0,.62,-.02,()=>e.box(Z,0,0,0,.3,.84,.035,.008),.62),Q(e,`yellow`),e.at(0,.96,-.1,()=>e.box(Z,0,0,0,.32,.15,.05,.006),.62)},0,0,t*Math.PI/5);this.rotor.add(e.build(this.mats,!1)),this.rotor.position.set(0,1.24,-3.98),this.g.add(this.rotor)}{let e=new K;Q(e,`iron`),e.cylY(Z,0,.06,0,.38,.14,20),Q(e,`orange`),e.cylY(Z,0,.36,0,.27,.56,18),e.pipe(Z,[[0,.55,.02],[0,.86,-.03],[0,1.08,-.28],[0,1.16,-.62],[0,1.16,-.86]],.25,14),Q(e,`yellow`),e.at(0,1.16,-.86,()=>e.add(Z,new yr(.26,.035,6,20))),Q(e,`dark`),e.cylZ(Z,0,1.16,-.872,.235,.01,18),this.spout.add(e.build(this.mats,!1)),this.spout.position.set(0,2.36,-4),this.g.add(this.spout)}this.lampMat=mh(new se({color:6709068,emissive:0xfff0cc,emissiveIntensity:1,roughness:.15}),`lamp`);for(let e of t){let t=new I(new xi(.09,.09,.03,18).rotateX(Math.PI/2),this.lampMat);t.position.set(e*.42,3.02,-3.43),this.g.add(t)}let n=new K;Q(n,`frame`,1.5),n.box(Z,.3,1.9,-2.85,1.4,.34,.3,.03),Q(n,`cream`);for(let e of[.15,.4,.65])n.at(e,2.09,-2.82,()=>{n.cylY(Z,0,0,0,.075,.02,18)},0,.4);Q(n,`red`),n.sphere(Z,.9,2.16,-2.7,.035),Q(n,`steel`),n.cylY(Z,.9,2.06,-2.7,.01,.18,6),this.cabin.add(n.build(this.mats,!1)),this.g.add(this.cabin),this.plate(t.map(e=>({t:`雪犁`,w:.95,h:.3,x:+e,y:1.6,z:-2.1,ry:e*Math.PI/2,o:{bg:`#f1ead6`,fg:`#7a2408`,w:384,h:121,font:`700 86px "Noto Serif TC","PMingLiU",serif`}})))}trim(e,[t]){if(t){for(let t of[-1,1])Q(e,`yellow`),e.box(Z,t*1.47,1.24,-3.95,.02,.16,.98,0),Q(e,`orange`),e.at(t*1.8,1,-4.98,()=>e.box(Z,0,0,0,.04,1.7,.5,.01),t*-.75);if(t>1){Q(e,`orange`),e.at(0,2.86,-4.98,()=>e.box(Z,0,0,0,3.2,.42,.04,.01),0,.22),Q(e,`brass`),e.box(Z,0,3.08,-5.03,3.24,.05,.06,0);for(let t of[-1,1])e.cylY(Z,t*1.5,2.9,-4.4,.05,1,10)}}}},T1=[`veg`,`bento`,`tea`,`wheel`,`peach`],E1=e=>`<svg viewBox="0 0 48 48" fill="none" stroke="#33200f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,e0={veg:E1(`<path d="M24 8c9 0 17 7 17 16 0 10-8 17-17 17S7 34 7 24C7 15 15 8 24 8z" fill="#7cc242"/><path d="M24 40V17M24 30l-9-8M24 26l9-8M24 21l-6-6M24 36l-11-5M24 34l12-6" stroke="#eef7cf" stroke-width="2.200"/><path d="M8 20c-3-7 4-13 10-11M40 20c3-7-4-13-10-11" fill="#a9d96b"/>`),bento:E1(`<rect x="6" y="13" width="36" height="25" rx="3.500" fill="#c0392b"/><rect x="9.500" y="16.500" width="29" height="18" rx="1.500" fill="#fffaf0"/><path d="M24 16.500v18" stroke-width="1.800"/><circle cx="16.500" cy="25.500" r="3" fill="#d6283a" stroke="none"/><path d="M28 21h7.500M28 25.500h7.500M28 30h7.500" stroke="#e08a1e" stroke-width="3.200"/>`),tea:E1(`<path d="M9 21h25v9c0 6-5 10-12.500 10S9 36 9 30z" fill="#f2b33d"/><path d="M34 24h3.500a4.500 4.500 0 0 1 0 9H34" /><path d="M15 15c-3-3 3-5 0-9M22 15c-3-3 3-5 0-9M29 15c-3-3 3-5 0-9" stroke="#7a6a58" stroke-width="2.600"/>`),wheel:E1(`<path d="M24 23v21" stroke="#8a5a2c" stroke-width="3.400"/><path d="M24 22C17 22 11 17 12 7c7 0 12 6 12 15z" fill="#e8443a"/><path d="M24 22c0-7 5-13 15-12 0 7-6 12-15 12z" fill="#ffd23f"/><path d="M24 22c7 0 13 5 12 15-7 0-12-6-12-15z" fill="#3f9be0"/><path d="M24 22c0 7-5 13-15 12 0-7 6-12 15-12z" fill="#5cc26a"/><circle cx="24" cy="22" r="2.600" fill="#fff"/>`),peach:E1(`<path d="M24 14c4-6 18-4 18 9 0 10-10 18-18 18S6 33 6 23c0-13 14-15 18-9z" fill="#ff9f7a"/><path d="M24 14c-2.500 8-2.500 17 0 27" stroke="#d9573a"/><path d="M24 13c0-5 4-8 11-8-1 6-5 9-11 8z" fill="#74b84a"/>`)};function t0(e,t,n){if(t===`veg`){e.tint(.32,.62,.14),e.sphere(n,0,.1,0,.105,10,8),e.tint(.5,.78,.3);for(let t=0;t<5;t++)e.at(0,.09,0,()=>e.add(n,new mr(.1,8,6,0,1.5,.5,1.3).scale(1.18,1.02,1.18)),t*1.26)}else t===`bento`?(e.tint(.62,.1,.06),e.box(n,0,.05,0,.24,.09,.17,.012),e.tint(.95,.93,.86),e.box(n,0,.1,0,.21,.02,.14,.004),e.tint(.75,.12,.06),e.sphere(n,-.05,.11,0,.022,8,6),e.tint(.85,.46,.1),e.box(n,.055,.112,0,.07,.02,.1,.004)):t===`tea`?(e.tint(.86,.55,.14),e.cylY(n,0,.08,0,.06,.16,14,.075),e.tint(.35,.16,.05),e.cylY(n,0,.157,0,.064,.008,14),e.tint(.86,.55,.14),e.at(.085,.08,0,()=>e.add(n,new yr(.036,.012,6,12)))):t===`wheel`?(e.tint(.5,.3,.14),e.cylY(n,0,.16,0,.009,.32,6),[[.85,.12,.07],[.95,.7,.08],[.1,.4,.8],[.15,.62,.22]].forEach((t,r)=>{e.tint(...t),e.at(0,.32,.012,()=>e.box(n,.05,.035,0,.1,.065,.012,0),0,0,r*Math.PI/2)})):(e.tint(1,.42,.24),e.at(0,.085,0,()=>e.add(n,new mr(.088,12,9).scale(1,.95,1))),e.tint(.25,.5,.12),e.at(.03,.175,0,()=>e.box(n,0,0,0,.07,.008,.035,0),.5,0,.5))}var n0=class{root;h;kinds;total;rnd;help;g=[];came=0;ok=0;gone=0;t=0;run=0;el;gap=.2;done=!1;idle=0;lone=0;bag=[];constructor(e,t,n,r,i,a){this.root=e,this.h=t,this.kinds=n,this.total=r,this.rnd=i,this.help=a,this.el=document.createElement(`div`),this.el.id=`stall`,e.appendChild(this.el)}next(){let e=this.g.filter(e=>e.st<2).map(e=>e.want);if(!this.bag.length){this.bag=[...this.kinds,...this.kinds];for(let e=this.bag.length-1;e>0;e--){let t=Math.floor(this.rnd()*(e+1));[this.bag[e],this.bag[t]]=[this.bag[t],this.bag[e]]}}let t=this.bag.length-1;for(;t>=0&&e.includes(this.bag[t]);)t--;return this.bag.splice(t<0?this.bag.length-1:t,1)[0]}give(e,t=this.el,n=!1){if(this.done)return;let r=this.g.filter(t=>t.st===1&&t.want===e).sort((e,t)=>t.t/t.max-e.t/e.max)[0];if(!r){this.run=0,t.classList.remove(`no`),t.offsetWidth,t.classList.add(`no`),this.h.miss(),this.idle=Math.max(this.idle,4.1);return}this.idle=0;let i=t.getBoundingClientRect(),a=this.h.head(r.p,[0,0])??[us/2,fo*.3],o=document.createElement(`div`);o.className=`fly`,o.innerHTML=e0[e];let s=i.left+i.width/2,c=i.top+i.height/2,l=e=>{let t=1-(e/.26)**2;o.style.transform=`translate(${s+(a[0]-s)*t}px,${c+(a[1]+40-c)*t}px) scale(${1-.45*t})`};l(.26),this.root.appendChild(o),t.classList.remove(`hop`),t.offsetWidth,t.classList.add(`hop`),r.st=2,r.el.classList.add(`ok`),this.run++,this.ok++,this.h.hit(n);let u=Math.round((4+6*z(1-r.t/r.max))*(1+Math.min(4,this.run-1)*.15));this.fly.push({t:.26,el:o,move:l,f:()=>{o.remove(),r.el.remove(),this.h.leave(r.p,e),this.h.sold(u,a[0],a[1])}}),r.slot=-1-r.slot}fly=[];update(e,t,n=!0){let r=0;for(let t of this.fly)(t.t-=e)>0?(t.move(t.t),this.fly[r++]=t):t.f();if(this.fly.length=r,this.done)return;let i=this.help&&!this.ok&&!t;i||(this.t+=e),this.gap-=e,this.idle+=e;let a=0,o;for(let e of this.g)e.st<2&&(a|=1<<e.slot);if(this.came<this.total&&this.gap<=0&&!(i&&this.came)){let e=a&2?a&1?a&4?void 0:2:0:1;if(e!==void 0){let t=this.h.guest(e,this.came),n=document.createElement(`div`);n.className=`bub`;let r=this.next();n.innerHTML=`<div>${e0[r]}<i></i></div>`,this.el.appendChild(n),this.g.push({p:t,want:r,slot:e,st:0,t:0,max:this.help?14:12,el:n}),this.came++,this.gap=this.came<3?.5:.25}}for(let n of this.g)if(n.st===0&&!n.p.path.length&&(n.st=1,n.el.classList.add(`on`)),n.st===1&&(i||(n.t+=e),t&&n.t>.9?this.give(n.want,void 0,!0):n.t>n.max&&(n.st=2,n.slot=-1,this.gone++,this.run=0,n.el.remove(),this.h.leave(n.p,null))),n.st<2||n.el.isConnected){let e=this.h.head(n.p,this.xy),t=Math.round(z(1-n.t/n.max)*1e3);if(e){let t=Math.round(e[0]*10),r=Math.round(Math.max(e[1],fo*.24)*10);(t!==n.x||r!==n.y)&&(n.x=t,n.y=r,n.el.style.transform=`translate(${t/10}px,${r/10}px)`)}n.bar!==t&&(n.bar=t,n.el.firstElementChild.lastElementChild.style.transform=`scaleX(${t/1e3})`)}for(let e of this.g)e.st===1&&(!o||e.t>o.t)&&(o=e);if(i&&o){let t=this.lone;this.lone+=e,t<3&&this.lone>=3&&(this.h.miss(),this.idle=0),n&&this.lone>=10&&(this.lone=0,this.give(o.want,void 0,!0),o=void 0)}if(this.came>=this.total&&this.g.every(e=>e.st===2&&!e.el.isConnected)||this.t>60){for(let e of this.fly.splice(0))e.f();this.done=!0,this.el.remove()}}xy=[0,0];off(){for(let e of this.fly.splice(0))e.el.remove();this.done=!0,this.el.remove()}},r0=(e=0,t=0,n=0)=>new M(e,t,n),i0=`uber`,a0=[-1,1],o0,s0;function c0(e,t,n,r,i,a){let o=mo(a);e.at(t,n,r,()=>{e.tint(.96,.65,.34).add(`wood`,new T(i,18)),e.at((o()-.5)*i*.22,(o()-.5)*i*.2,.001,()=>{for(let t of[.13,.32,.54,.68,.84]){let n=i*(t+o()*.039);e.tint(.38,.18,.075).add(`wood`,new er(n-i*.045,n,18).scale(1,.92,.98))}}),e.tint(.19,.082,.04).at(0,0,.002,()=>e.box(`bark`,i*.71,0,0,i*.54,i*.048,.002,0),0,0,o()*6)})}function l0(e,t,n=1,r=!1){s0??=ng({arch:{bark:[8,8,1.3,1,0,0,0,.94,0xe6c8b0],wood:[5,5,1,.9,0,0,0,.94,0xe2b27c]}});let i=new xi(e*.96,e*1.04,t,r?22:12,r?7:4),a=i.attributes.position,o=i.attributes.uv;for(let r=0;r<a.count;r++){let s=a.getX(r),c=a.getZ(r),l=a.getY(r),u=1+.07*go(s*3/e*.3+n,l*.6+c*2)+.05*go(Math.atan2(s,c)*2+n*3,l*.9);a.setX(r,s*u),a.setZ(r,c*u),Math.abs(i.attributes.normal.getY(r))<.5?o.setXY(r,o.getX(r)*2,o.getY(r)*t*.45):o.setXY(r,s*.8,c*.8)}i.rotateX(Math.PI/2),i.computeVertexNormals();let s=new K,c=Array.from(i.index.array),l=i.groups[0].count,u=i.clone();if(i.setIndex(c.slice(0,l)),u.setIndex(c.slice(l)),s.add(`bark`,i),s.add(`wood`,u),r){let r=s.buf(`bark`);for(let e=0;e<184;e++){let t=e%23,i=.77+.31*Math.sin(t*2.57+n)+.17*go(t,e*.012);r.c.fill(i,e*3,e*3+3)}c0(s,0,0,t*.5+.003,e*.84,n),s.at(0,0,-t*.5-.003,()=>c0(s,0,0,0,e*.9,n+1),Math.PI)}let d=new I(s.pack(s0.userData.lay),s0);return d.castShadow=d.receiveShadow=!0,d}var u0=class extends c1{logs;lean=0;left=5;constructor(e){super(`運木車`,7.4,13.5,.6),this.bf=this.bb=2.35;let t=new K,n=mo(e);u1(t,-2.35,1,.3,this.wheels),u1(t,2.35,1,.3,this.wheels),Q(t,`frame`);for(let e of a0)t.box(i0,e*.52,.7200000000000001,0,.16,.24,6.9,.02);for(let e of[-3.3,-1.2,1.2,3.3])t.box(i0,0,.7200000000000001,e,1.5,.2,.22,.02);d1(t,-3.47,-1),d1(t,3.47,1),t.mr=null,t.tint(.5,.36,.24);for(let e of[-2.35,2.35])t.box(`wood`,0,.9600000000000001,e,2,.24,.34,.02);Q(t,`iron`);for(let e of[-2.35,2.35])for(let n of a0)t.box(i0,+n,1.52,e,.07,1.2,.1,.008),t.beam(i0,r0(n*.98,.9,e),r0(n*.72,.68,e),.05,.05);Q(t,`steel`,.6);for(let e of[-1.5,1.5])t.pipe(i0,[[-1,1,e],[-.98,1.6,e],[-.5,2.08,e],[.5,2.08,e],[.98,1.6,e],[1,1,e]],.016,5);this.body(t),o0??=l0(.3,6.4,3),this.logs=new Te(o0.geometry,o0.material,5);let r=new _;for(let e=0;e<5;e++){let t=.96+n()*.13;r.position.set(e<3?(e-1)*.63:(e-3.5)*.64,1.08+(e<3?.31:.85),(n()-.5)*.5),r.rotation.set(0,e%2?Math.PI:0,n()*6),r.scale.set(t,t,.95+n()*.1),r.updateMatrix(),this.logs.setMatrixAt(e,r.matrix),this.logs.setColorAt(e,new q().setScalar(.82+n()*.3))}this.logs.castShadow=this.logs.receiveShadow=!0,this.logs.customDepthMaterial=Cp,this.logs.frustumCulled=!1,this.g.add(this.logs)}set(e){this.left=e,this.logs.count=e}top(){let e=new I(o0.geometry,o0.material),t=new F;return e.castShadow=!0,this.logs.updateWorldMatrix(!0,!1),this.logs.getMatrixAt(this.left-1,t),t.premultiply(this.logs.matrixWorld).decompose(e.position,e.quaternion,e.scale),e}},d0=class extends S1{arm=new m;bag;out=0;constructor(){super(`郵便`,.35,[.07,.17,.1],`郵便車`);let e=new K;Q(e,`red`,.8),e.beam(i0,r0(0,0,0),r0(-.98,0,0),.05,.05),e.beam(i0,r0(0,-.42,0),r0(-.7,0,0),.035,.035),Q(e,`brass`),e.pipe(i0,[[-.98,0,0],[-1.1,.02,-.06],[-1.12,.1,-.16],[-1.02,.12,-.22]],.022,6),this.arm.add(e.build(this.mats,!1)),this.arm.position.set(-1.06,1.95,-1.5),this.arm.rotation.y=Math.PI/2*.96,this.g.add(this.arm),this.bag=p0(),this.bag.position.set(-1,-.05,0),this.bag.visible=!1,this.arm.add(this.bag)}},f0;function p0(){let e=new mr(.2,14,12),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e)/.2,r=Math.max(0,(1-n)/2),i=.32+.95*r**.55*(1-.25*Math.max(0,r-.75)*4),a=1+.08*Math.sin(Math.atan2(t.getZ(e),t.getX(e))*7+n*3);t.setXYZ(e,t.getX(e)*i*a*1.05,n*.34-.34,t.getZ(e)*i*a*.8)}e.computeVertexNormals();let n=new I(e,f0??=ng({color:0xb79a68,rough:.95,dirt:.25,rust:0,n:.8}));return n.castShadow=!0,n}var m0=class extends c1{constructor(){super(`除障車`,6.9,9,.55),this.bf=this.bb=2;let e=new K;u1(e,-2,1,.3,this.wheels),u1(e,2,1,.3,this.wheels),Q(e,`frame`),e.box(i0,0,.72,0,1.7,.16,6.4,.02),d1(e,-3.22,-1),d1(e,3.22,1),e.mr=null,e.tint(.55,.42,.3),e.box(`wood`,0,.84,0,1.96,.07,6.4,.01,1.2),Q(e,`lamp`,.6),e.mr=[0,.45],e.tint(.72,.42,.04),e.cylY(i0,0,1.1,-.9,.42,.42,20),e.box(i0,0,1.64,-.55,.8,.66,1,.04);for(let t of a0)e.beam(i0,r0(t*.26,1.52,-1),r0(t*.07,3.17,-3.1),.09,.12);for(let t=1;t<5;t++){let n=t/5;e.box(i0,0,1.52+1.65*n,-1-2.1*n,.5*(1-n)+.16,.05,.05,0)}Q(e,`frame`),e.cylX(i0,0,3.1799999999999997,-3.12,.13,.1,16),Q(e,`steel`,.5),e.pipe(i0,[[0,1.92,-.5],[0,3.32,-3.05]],.014,5,!1),e.pipe(i0,[[0,3.1799999999999997,-3.25],[0,2.17,-3.22]],.014,5,!1),e.pipe(i0,[[0,2.17,-3.22],[0,2.02,-3.12],[0,1.92,-3.22],[0,2.02,-3.32]],.03,6);for(let t of a0)e.lathe(i0,t*.47,1.77,-.4,[[.02,0],[.2,.02],[.2,.05],[.02,.06]],18,`y`);Q(e,`red`,.7),e.box(i0,-.55,1.1199999999999999,1.3,.7,.5,1.3,.03),Q(e,`iron`),e.box(i0,-.55,1.39,1.3,.74,.05,1.34,.01),e.mr=null,e.tint(.3,.24,.19);for(let t=0;t<4;t++)e.box(`wood`,.48+t%2*.26-.13,.98+(t>>1)*.17,1.7,.22,.15,2.1,.015);Q(e,`steel`);for(let t=0;t<3;t++)e.beam(i0,r0(.2+t*.12,1.3199999999999998,.7),r0(.24+t*.12,1.3199999999999998,2.5),.025,.025);Q(e,`cream`);for(let t of a0)for(let n of[-3.1,0,3.1])e.cylY(i0,t*.94,1.22,n,.018,.75,6);for(let t of a0)e.pipe(i0,[[t*.94,1.58,-3.1],[t*.94,1.58,3.1]],.014,5,!1);Q(e,`lampR`);for(let t of a0)e.cylZ(i0,t*.7,.9199999999999999,3.22,.06,.03,12);this.body(e)}},h0=class extends c1{constructor(){super(`市集車`,7.6,8,.16),this.bf=this.bb=2.35;let e=new K;u1(e,-2.35,1,.3,this.wheels),u1(e,2.35,1,.3,this.wheels),Q(e,`frame`),e.box(i0,0,.72,0,1.7,.16,7.1,.02),d1(e,-3.57,-1),d1(e,3.57,1),e.mr=null,e.tint(.46,.3,.18),e.box(`wood`,0,.83,0,1.94,.05,7,0);for(let t of a0){e.mr=null,e.tint(.13,.3,.2),e.box(`wood`,t*.97,1.17,0,.05,.7000000000000001,6.9,.01,1.5),Q(e,`cream`);for(let n of[.9199999999999999,1.42])e.box(i0,+t,n,0,.012,.03,6.8,0);e.mr=null,e.tint(.72,.48,.27),e.box(`wood`,t*1.02,1.54,0,.42,.045,6.9,.012,1.2),e.tint(.42,.22,.12);for(let n=0;n<5;n++)e.box(`wood`,t*.95,2.01,-3.4+n*1.7,.08,.98,.08,.008);for(let n=0;n<14;n++){Q(e,n%2?`cream`:`red`,n%2?1.15:1.25);let r=-3.42+(n+.5)*6.84/14;e.at(t*1.33,2.4,r,()=>e.box(i0,0,0,0,.8,.02,.487,0),0,0,t*-.36),e.box(i0,t*1.71,2.17,r,.014,.15,.487,0)}Q(e,`iron`);for(let n of[-3.4,0,3.4])e.beam(i0,r0(t*.98,1.95,n),r0(t*1.66,2.26,n),.022,.022);T1.forEach((n,r)=>{let i=-2.72+r*1.36;e.mr=null,e.tint(.62,.42,.22);for(let n of a0)e.box(`wood`,t*(1.03+n*.17),1.61,i,.018,.09,.96,0),e.box(`wood`,t*1.03,1.61,i+n*.48,.34,.09,.018,0);e.mr=[0,.55];for(let r=0;r<4;r++)for(let a=0;a<2;a++)e.at(t*(.95+a*.16),1.57,i-.34+r*.225,()=>t0(e,n,i0),r*1.3,0,0,.86)});for(let n=0;n<6;n++){let r=-3+n*1.2;e.mr=[5,.5],e.tint(...n%2?[1,.5,.1]:[1,.13,.05]),e.at(t*1.74,1.94,r,()=>e.add(i0,new mr(.1,10,7).scale(1,.86,1))),Q(e,`brass`),e.cylY(i0,t*1.74,2.04,r,.035,.03,8)}}for(let t of a0)e.mr=null,e.tint(.13,.3,.2),e.box(`wood`,0,1.66,t*3.46,1.94,1.6800000000000002,.05,.01,1.5);Q(e,`roof`),l1(e,i0,1.06,2.5,.28,.035,-3.6,3.6,12),this.body(e),this.plate(a0.map(e=>({t:`山上市集`,w:2.3,h:.34,x:e*1.03,y:2.67,z:0,ry:e*Math.PI/2,o:{bg:`#7c1c12`,fg:`#ffe2a0`,w:768,h:114,font:`800 88px "Noto Serif TC","PMingLiU",serif`}})))}},g0={x:0,y:0,z:0},_0=new M,v0=new M,y0=new M,b0=new M,x0=new M,S0=new M(0,1,0),C0=new F,w0=new F,T0=[-1.35,-.25,.85],E0=new F,ev=new F,tv=new Map;function nv(e){let t=tv.get(e);return t||((t=e===`steam`?new _1:e===`tender`?new v1:e===`coach`?new x1(`檜木客車`,11):e===`coach2`?new x1(`檜木客車 二號`,29):e===`view`?new x1(`雲海觀景車`,41,!0,.1):e===`med`?new S1(`急件 醫藥`,.3):e===`wood`?new S1(`林務 貨運`,.75,[.26,.24,.2]):e===`mail`?new d0:e===`work`?new m0:e===`plow`?new w1:e===`market`?new h0:e.startsWith(`log`)?new u0(e[3]*13):new C1).shade(),tv.set(e,t)),t}function*rv(e){if(tv.has(e))return;let t=new _1(.55,!1);yield*t.make(),yield,t.shade(),yield,tv.has(e)||tv.set(e,t)}var iv=class{g=new m;cars=[];off=[];wh=new f1;dist=0;drv=0;constructor(){this.g.add(this.wh.big,this.wh.small)}setup(e){this.restPath=null;for(let e of this.cars)this.g.remove(e.g);this.cars=e.map(nv),this.off=[];let t=0;this.cars.forEach((e,n)=>{n&&(t+=(this.cars[n-1].len+e.len)/2+.1),this.off.push(t),this.g.add(e.g)})}get steam(){return this.cars[0]instanceof _1?this.cars[0]:null}get loco(){return this.cars[0]}restPath=null;restS=[];restRoll=[];restFacing=0;restDist=0;restDrv=0;place(e,t,n,r,i=0,a=0,o){if(!i&&!o){let i=this.restPath===e&&n===this.restFacing&&this.dist===this.restDist&&this.drv===this.restDrv;for(let e=0;e<this.cars.length;e++)(t[e]!==this.restS[e]||r[e]!==this.restRoll[e])&&(i=!1),this.restS[e]=t[e],this.restRoll[e]=r[e];if(i)return;this.restPath=e,this.restFacing=n,this.restDist=this.dist,this.restDrv=this.drv}else this.restPath=null;let s=0,c=0,l=-1;for(let u=0;u<this.cars.length;u++){let d=this.cars[u],f=t[u]+n*d.bf,p=t[u]-n*d.bb;if(e.pos(f,g0),_0.set(g0.x,g0.y,g0.z),e.pos(p,g0),v0.set(g0.x,g0.y,g0.z),o){let t=e.at(e.th,f),n=e.at(e.th,p),r=o(f),i=o(p);_0.x+=Math.cos(t)*r,_0.z+=Math.sin(t)*r,v0.x+=Math.cos(n)*i,v0.z+=Math.sin(n)*i}x0.copy(v0).sub(_0).normalize(),y0.crossVectors(S0,x0).normalize(),b0.crossVectors(x0,y0),_0.lerp(v0,d.bf/(d.bf+d.bb)),C0.makeBasis(y0,b0,x0),C0.setPosition(_0);let m=r[u]??0,h=i*(Math.sin(a*9+u*2.1)*.5+Math.sin(a*5.3+u)*.5);if(Math.abs(m)>.02){let e=Math.sign(m)*-.4;C0.multiply(w0.makeTranslation(e,0,0)).multiply(w0.makeRotationZ(m)).multiply(w0.makeTranslation(-e,0,0))}else C0.multiply(w0.makeRotationZ(m));d.m.copy(C0),d.g.matrix.copy(C0),h&&d.g.matrix.multiply(w0.makeRotationZ(h*.006)).multiply(w0.makeTranslation(0,h*.006,0)),d.g.matrixWorldNeedsUpdate=!0;for(let e of d.wheels)l!==e.r&&(l=e.r,E0.makeRotationX(-this.dist/l).scale(y0.setScalar(l/.3).setX(1))),w0.copy(E0).setPosition(0,l,e.z),this.wh.small.setMatrixAt(c++,w0.premultiply(C0));if(d instanceof _1){ev.makeRotationX(-this.drv);for(let e of T0)w0.copy(ev).setPosition(0,.42,e),this.wh.big.setMatrixAt(s++,w0.premultiply(C0));d.pose(this.drv)}}this.upload(this.wh.big,s),this.upload(this.wh.small,c)}upload(e,t){if(e.count=t,e.visible=!!t,!t)return;let n=e.instanceMatrix;n.clearUpdateRanges(),n.addUpdateRange(0,t*16),n.needsUpdate=!0}},av={x:0,z:0,fx:0,fz:-1,k:1},ov=class{hi;lo;size;mesh;b={};rest={};shade;near=!0;slow=!1;moved=!0;constructor(e,t,n,r,i){this.hi=e,this.lo=t,this.size=i;let a=r.map(e=>{let t=new fe;return t.name=e.n,t});r.forEach((e,t)=>{let n=e.p>=0?r[e.p].at:[0,0,0];a[t].position.set(e.at[0]-n[0],e.at[1]-n[1],e.at[2]-n[2]),e.p>=0&&a[e.p].add(a[t]),this.b[e.n]=a[t],this.rest[e.n]=new M(...e.at)}),this.mesh=new ir(e,n),this.mesh.add(a[0]);let o=new Cn(a);this.mesh.bind(o),this.mesh.receiveShadow=!0,this.mesh.boundingSphere=new pr(new M(0,1,0),3*i);let s=o.update,c=a[0],l=c.updateMatrixWorld;o.update=()=>{(!this.slow||this.moved)&&(this.moved=!1,s.call(o))},c.updateMatrixWorld=e=>{this.mesh.visible&&(!this.slow||this.moved)&&l.call(c,e)},this.b.chest||(c.visible=!1),this.shade=Ep(new ir(t,xp)),this.mesh.add(this.shade),this.shade.bind(o,this.mesh.bindMatrix),this.shade.frustumCulled=!1}lod(e){this.moved=!0;let t=e.matrixWorld.elements,n=t[12]-av.x,r=t[14]-av.z,i=es(n,r);if(!t[12]&&!t[14])return!0;let a=i<7||n*av.fx+r*av.fz>i*.45-3;this.shade.visible=i<34;let o=i<(this.near?15:12)*this.size*av.k;return o!==this.near&&(this.near=o,this.mesh.geometry=o?this.hi:this.lo),this.mesh.visible=i<34||a&&i<130*this.size*e.scale.x*av.k}};function sv(e,t,n,r,i,a,o,s,c,l){let u=Math.min(es(i,a),n+r-.001),d=Math.atan2(a,-i)+o*Math.acos(z((n*n+u*u-r*r)/(2*n*u),-1,1)),f=-Math.cos(d)*n,p=Math.sin(d)*n,m=Math.atan2(a-p,-(i-f));e.rotation.x=-(d-c)-s,t.rotation.x=-(m-l)+(d-c)}var cv=new Map,lv,uv;function dv(e,t){if(cv.has(e))return;let n=new s,r=(e,t,r)=>n.setAttribute(e,new va(t,r));r(`position`,t.p,3),r(`normal`,t.n,3),r(`uv`,t.u,2),r(`color`,t.c,3),r(`skinIndex`,t.si,4),r(`skinWeight`,t.sw,4),n.setIndex(new va(t.i,1));let i=new s;for(let e in n.attributes)i.setAttribute(e,n.attributes[e]);i.setIndex(new va(t.lo,1)),cv.set(e,{g:n,lo:i,d:t.d,m:e[0]===`h`?lv??=ng({rough:.85,vc:!0,dirt:.02,rust:0,n:.35,env:.7}):uv??=ng({rough:.82,vc:!0,dirt:.02,rust:0,n:.5,env:.7})})}var fv=e=>cv.has(e),pv=e=>{let t=mv(e),n=new ov(t.lo,t.lo,t.m,t.d,1);return n.slow=!0,n.mesh.children[1].removeFromParent(),n.mesh},mv=e=>(cv.has(e)||dv(e,Sa(e)),cv.get(e)),hv={fL:0,fR:0,hL:.5,hR:0},gv=[[`f`,`f1L`,`f2L`,`fL`],[`h`,`h1L`,`h2L`,`hL`],[`f`,`f1R`,`f2R`,`fR`],[`h`,`h1R`,`h2R`,`hR`]],_v=[[`L`,0,`l1L`,`l2L`,`a1L`,`a2L`,1],[`R`,.5,`l1R`,`l2R`,`a1R`,`a2R`,-1]],vv=class{kind;height;rig;g=new m;s;state=`graze`;t=Math.random()*9;ph=Math.random();v=0;dir=0;wantDir=0;delay=0;x=0;z=0;hd=1;seed=Math.random()*9;pace=0;groundX=NaN;groundZ=NaN;heading=NaN;groundY=0;aheadY=0;constructor(e,t){this.kind=e,this.height=t,this.s=e===`deer`?io:e===`buffalo`?co:so;let n=mv(e);this.rig=new ov(n.g,n.lo,n.m,n.d,e===`buffalo`?1.5:1.1),this.g.add(this.rig.mesh),this.g.scale.setScalar(.9+Math.random()*.2)}scare(e,t){this.state===`graze`&&(this.state=`alert`,this.delay=t,this.wantDir=e)}update(e){let{s:t,rig:n}=this,r=n.b,i=t.H;this.t+=e,this.state===`alert`&&(this.delay-=e,this.delay<0&&(this.state=`run`));let a=this.state===`run`,o=a?this.pace||(this.kind===`deer`?7.5:5.5):0;if(this.v=H(this.v,o,2.6,e),a){let t=this.wantDir-this.dir;t=Math.atan2(Math.sin(t),Math.cos(t)),this.dir+=z(t,-3.2*e,3.2*e)}this.x+=Math.sin(this.dir)*this.v*e,this.z-=Math.cos(this.dir)*this.v*e,(this.x!==this.groundX||this.z!==this.groundZ||this.dir!==this.heading)&&(this.groundX=this.x,this.groundZ=this.z,this.heading=this.dir,this.groundY=this.height(this.x,this.z),this.aheadY=this.height(this.x+Math.sin(this.dir)*.5,this.z-Math.cos(this.dir)*.5));let s=this.g.scale.x,c=this.groundY,l=this.aheadY,u=L(2.5,5.5,this.v),d=V(.72,.44,L(1,7,this.v)),f=V(.62,.36,u);this.ph=(this.ph+e/d)%1;let p=this.v*d*f/s,m=L(.05,.6,this.v),h=u*(.09*i*(1-Math.cos((this.ph+.1)*6.283))-.02),g=u*.1*Math.sin(this.ph*6.283)-Math.atan2(l-c,.5)*.8;if(this.g.position.set(this.x,c,this.z),this.g.rotation.y=-this.dir,!n.lod(this.g))return;let _=i*.86+h+Math.sin(this.t*1.7)*.004;r.root.position.y=_,r.root.rotation.x=g,this.hd=H(this.hd,+(this.state===`graze`),this.state===`graze`?1.2:7,e);let v=this.state===`graze`?0:Math.sin(this.t*.9)*.25*(1-m),y=this.hd*(.88+.12*Math.sin(this.t*.7+this.seed));r.neck.rotation.set(-(this.kind===`buffalo`?.85:1.75)*y+.1*m*Math.sin(this.ph*6.283),v,0,`YXZ`),r.head.rotation.set(.55*y+Math.sin(this.t*5.1)*.04*y-.1*m,v*.6,0,`YXZ`),r.tail.rotation.z=Math.sin(this.t*3+this.seed)*.25,r.tail.rotation.x=m*1.2;let b=hv;b.fR=V(.5,.12,u),b.hR=V(0,.6,u);for(let e of gv){let[a,o,s,c]=e,l=n.rest[o],d=n.rest[s],h=a===`f`?-t.L/2+.03:t.L/2+.06,v=(this.ph+b[c])%1,y=0,x=0;if(v<f)y=V(-p/2,p/2,v/f);else{let e=(v-f)/(1-f);y=V(p/2,-p/2,e*e*(3-2*e)),x=Math.sin(e*Math.PI)*(.07+.16*u)*i*m}let S=Math.cos(g),C=Math.sin(g),w=_+(l.y-i*.86)*S-l.z*C,T=l.z*S+(l.y-i*.86)*C,E=es(d.y-l.y,d.z-l.z),D=es(.025-d.y,h-d.z);sv(r[o],r[s],E,D,.025+x-w,h+y*m-T,a===`f`?-1:1,g,Math.atan2(d.z-l.z,-(d.y-l.y)),Math.atan2(h-d.z,-(.025-d.y)))}}},yv=class{rig;g=new m;t=Math.random()*9;ph=0;v=0;dir=0;wave=0;wantWave=0;path=[];done=!1;pace=1;flag;mode=`stand`;carry=null;work=null;ride=null;constructor(e){let t=mv(`h`+e%to.length);this.rig=new ov(t.g,t.lo,t.m,t.d,1),this.g.add(this.rig.mesh),this.g.scale.setScalar(.92+e*37%10*.012)}go(e){this.path=e,this.mode=`walk`,this.done=!1}hold(e){this.carry&&this.rig.b.chest.remove(this.carry),this.carry=e,e&&(e.position.set(0,-.06,-.36),this.rig.b.chest.add(e))}update(e){this.t+=e;let t=this.rig.b,n=this.g.position,r=this.dir;if(this.path.length){let t=this.path[0],i=t.x-n.x,a=t.z-n.z;es(i,a)<.12?(this.path.shift(),this.path.length||(this.done=!0,this.mode=`stand`)):(r=Math.atan2(i,-a),n.y=H(n.y,t.y,5,e))}let i=r-this.dir;if(i=Math.atan2(Math.sin(i),Math.cos(i)),this.dir+=z(i,-5*this.pace*e,5*this.pace*e),this.v=H(this.v,this.path.length?1.25*this.pace*(Math.abs(i)<1?1:.2):0,6,e),this.path.length&&(n.x+=Math.sin(this.dir)*this.v*e,n.z-=Math.cos(this.dir)*this.v*e),this.g.rotation.y=-this.dir,!this.rig.lod(this.g))return;let a=L(.05,.5,this.v),o=this.v*1.02*.6;this.ph=(this.ph+e/1.02)%1;let s=Math.sin(this.t*1.5)*.006,c=Math.sin(this.t*.55)*.02*(1-a),l=.92-.018*a+.014*a*Math.cos(this.ph*12.566);t.hips.position.set(c*.6,l,0),t.chest.rotation.set(-.04*a+s,Math.sin(this.ph*6.283)*.12*a,-c*.5),t.head.rotation.set(0,Math.sin(this.t*.37+this.ph)*.3*(1-a),0),this.wave=H(this.wave,this.wantWave,5,e);for(let e of _v){let n=e[1],r=t[e[2]],i=t[e[3]],s=t[e[4]],c=t[e[5]],u=(this.ph+n)%1,d=0,f=0;if(u<.6)d=V(-o/2,o/2,u/.6);else{let e=(u-.6)/.4;d=V(o/2,-o/2,e*e*(3-2*e)),f=Math.sin(e*Math.PI)*.09}sv(r,i,.4,.4,.075+f*a-(l-.04),.01+d*a,-1,0,0,0);let p=Math.sin((this.ph+n)*6.283)*.45*a;s.rotation.set(-p,0,-.06*e[6]),c.rotation.set(.12+.25*a,0,0)}if(this.carry)for(let e of _v)t[e[4]].rotation.set(.62,0,.1*e[6]),t[e[5]].rotation.set(.75,0,.25*e[6]);if(this.work!==null){let e=this.work;t.chest.rotation.x=-.34-.1*e;for(let n of _v)t[n[4]].rotation.set(1.05+.32*e,0,.16*n[6]),t[n[5]].rotation.set(.55-.38*e,0,.2*n[6])}if(this.ride!==null){t.hips.position.set(0,1,.16),t.chest.rotation.set(-.42,0,Math.sin(this.ride)*.03),t.head.rotation.x=.3;for(let e of _v){let n=e[1]*Math.PI*2;sv(t[e[2]],t[e[3]],.4,.4,.34+Math.sin(this.ride+n)*.15-.96,-.16+Math.cos(this.ride+n)*.15,-1,0,0,0),t[e[4]].rotation.set(1.28,0,.03*e[6]),t[e[5]].rotation.set(.24,0,0)}}if(this.wave>.01){let e=this.wave;t.a1R.rotation.z=V(t.a1R.rotation.z,2.55+Math.sin(this.t*7)*.12,e),t.a1R.rotation.x*=1-e,t.a2R.rotation.set(V(t.a2R.rotation.x,0,e),0,(.3+Math.sin(this.t*7)*.4)*e)}}},bv=[1,1,1],xv=class{max;mesh;list=[];pool=[];wind=new M(1.1,0,.5);A;B;C;S;ceil=-1;u;constructor(e){this.max=e;let t=new v,n=new dn(1,1);t.index=n.index,t.setAttribute(`position`,n.attributes.position),t.setAttribute(`uv`,n.attributes.uv);let r=()=>{let t=new x(new Float32Array(e*4),4);return t.setUsage(wn),t};t.setAttribute(`ia`,this.A=r()),t.setAttribute(`ib`,this.B=r()),t.setAttribute(`ic`,this.C=r()),this.u={...p.clone(G.fog),...R,map:{value:wh(`smoke`,!1)},uAmb:{value:new q(.5,.55,.6)},uSI:{value:1}};let i=new yn({transparent:!0,depthWrite:!1,fog:!0,blending:5,blendSrc:201,blendDst:205,uniforms:this.u,vertexShader:`attribute vec4 ia,ib,ic; varying vec2 vU; varying vec4 vC; varying vec3 vR; varying vec3 vFogMv; varying float vA;
      void main(){ vec4 mvPosition=viewMatrix*vec4(ia.xyz,1.); float c=cos(ib.x),s=sin(ib.x); vec2 q=mat2(c,s,-s,c)*position.xy*ia.w; mvPosition.xy+=q; vFogMv=mvPosition.xyz; gl_Position=projectionMatrix*mvPosition; float f=ib.y; vU=(uv+vec2(mod(f,2.),floor(f*.5)))*.5; vC=ic; vR=vec3(c,s,ib.w); vA=ib.z*smoothstep(.6,3.2,-mvPosition.z); }`,fragmentShader:`uniform sampler2D map; uniform vec3 uAmb,uSunCol; uniform float uSI,uSunMul; varying vec2 vU; varying vec4 vC; varying vec3 vR; varying float vA;
      #include <fog_pars_fragment>
      void main(){ vec4 t=texture2D(map,vU); float a=t.a*vA; if(vR.z>.5){ vec2 e=fract(vU*2.)-.5; a=vA*exp(-dot(e,e)*24.); } /* 火星：圓亮點，不用煙的形狀 */ if(a<.004) discard; vec3 L=(viewMatrix*vec4(uSunDir,0.)).xyz; vec2 l=vec2(L.x*vR.x+L.y*vR.y, -L.x*vR.y+L.y*vR.x);
        float li=t.r*max(l.x,0.)+t.g*max(-l.x,0.)+t.b*max(l.y,0.)+(1.-t.b)*max(-l.y,0.)*.6+.5*max(L.z,0.)*(t.r+t.g)+max(-L.z,0.)*(.35+.65*(1.-t.a)); vec3 c=vC.rgb*(uSunCol*li*uSI*uSunMul*.55+uAmb*(.6+.4*t.b)); c=mix(c,vC.rgb*2.,vR.z); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-vR.z*.2)); }`});this.S=[this.A,this.B,this.C],this.mesh=new Te(t,i,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,this.mesh.count=0}add(e,t,n,r,i,a,o={}){if(this.list.length>=this.max){let e=0,t=0;for(let n=0;n<12;n++){let n=Math.random()*this.list.length|0,r=this.list[n];r.t/r.life>t&&(t=r.t/r.life,e=n)}this.pool.push(this.list[e]),this.list[e]=this.list[this.list.length-1],this.list.length--}let s=o.col??bv,c=this.pool.pop()??{};c.x=e,c.y=t,c.z=n,c.vx=r,c.vy=i,c.vz=a,c.t=0,c.life=o.life??2.5,c.s0=o.s0??.3,c.s1=o.s1??2,c.r=Math.random()*6.28,c.vr=(Math.random()-.5)*(o.spin??.8),c.a=o.a??.5,c.c0=s[0],c.c1=s[1],c.c2=s[2],c.f=Math.random()*4|0,c.add=o.add??0,c.drag=o.drag??1.4,c.buoy=o.buoy??.9,c.d=-1e9,this.list.push(c)}update(e,t,n,r){if(!this.list.length){this.mesh.count=0,this.mesh.visible=!1;return}this.u.uAmb.value.copy(n),this.u.uSI.value=r;let i=this.list,a=t.matrixWorldInverse.elements,o=this.wind,s=Math.exp(-1.4*e),c=0;for(let t=0;t<i.length;t++){let n=i[t];if(n.t+=e,n.t>n.life){this.pool.push(n);continue}i[c++]=n;let r=n.drag===1.4?s:Math.exp(-n.drag*e),l=n.add?0:o.x,u=n.add?0:o.z;n.vx=l+(n.vx-l)*r,n.vz=u+(n.vz-u)*r,n.vy=n.vy*r+n.buoy*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,this.ceil>0&&n.y>this.ceil&&(n.y=this.ceil,n.vy=0),n.r+=n.vr*e,n.d=a[2]*n.x+a[6]*n.y+a[10]*n.z+a[14]}i.length=c;for(let e=1;e<c;e++){let t=i[e],n=t.d,r=e-1;for(;r>=0&&i[r].d>n;)i[r+1]=i[r],r--;i[r+1]=t}let l=this.A.array,u=this.B.array,d=this.C.array,f=0;for(let e=0;e<c;e++){let t=i[e];if(t.d>=-.6)continue;let n=t.t/t.life,r=f++*4;l[r]=t.x,l[r+1]=t.y,l[r+2]=t.z,l[r+3]=V(t.s0,t.s1,1-(1-n)*(1-n)),u[r]=t.r,u[r+1]=t.f,u[r+2]=t.a*Math.min(1,n*14)*(1-n)*(1-n*.4),u[r+3]=t.add,d[r]=t.c0,d[r+1]=t.c1,d[r+2]=t.c2}for(let e of this.S){let t=e.updateRanges[0];t||e.updateRanges.push(t={start:0,count:0}),t.count=f*4,e.needsUpdate=f>0}this.mesh.count=f,this.mesh.visible=f>0}},Sv=(e=0,t=0,n=0)=>new M(e,t,n),Cv=Array.from({length:128},()=>new M),wv=(e=0,t=0,n=0)=>Cv[ry=ry+1&127].set(e,t,n),Tv={x:0,y:0,z:0},Ev=[[2,1],[2,.8],[1,.9],[1,.72],[0,.8],[0,.62]],ey=1<<30,ty=1<<29,ny=class{gl;sc=new sr;cam=new yi(56,2,.12,9e3);hf;ter;env;veg;tr;town;train;opp;puffs;spot=new hr(0xffdca4,0,130,.36,.7,1.1);lamps;beam;cone=function(){let e=new xi(7.4,.22,24,20,1,!0).rotateX(-Math.PI/2).translate(0,-.75,-12),t=new I(e,new yn({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uA:{value:0}},vertexShader:`varying float vZ; varying vec3 vN,vV; void main(){ vZ=-position.z/24.; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform float uA; varying float vZ; varying vec3 vN,vV; void main(){ float f=abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(vec3(1.,.86,.6),uA*pow(f,1.6)*pow(1.-vZ,2.4)*smoothstep(0.,.03,vZ)); }`}));return t.frustumCulled=!1,t.renderOrder=19,t.visible=!1,t}();step=0;auto=!0;mode=2;look=Sv();shake=0;oy=0;op=0;idle=9;side=1;lat=3;latT=-4;dwT=0;snap=!0;pos=Sv();tgt=Sv();inTunnel=0;ptc=1;fr={t:0,n:0,c:0,warm:0,bad:0,ok:0,hold:9,up:!1,age:0};onStep=()=>{};fov=56;camS=0;camP=yo;override=null;fly=0;zoom=1;poi={p:Sv(),n:0,side:1};poiW=0;shL=.64;shoot={p:Sv(),n:0,side:1,hold:!1};shW=0;shP=Sv();shS=0;stats={calls:0,tris:0,ms:0};constructor(e,t,n=null){this.gl=new lp({canvas:e,...n?{context:n}:{},antialias:t<4,powerPreference:`high-performance`,stencil:!1});let r=this.gl;r.shadowMap.type=1,r.toneMapping=4,r.info.autoReset=!1,this.step=this.floor=t,r.shadowMap.enabled=!0,Sh(Ev[t][0]>1?8:4),this.upgrade=function(e){let t=new ih().setTranscoderPath(`basis/`).setWorkerLimit(2).detectSupport(e);t.workerConfig.etc2Supported&&(t.workerConfig.astcSupported=!1);let n=t.init().catch(()=>(t.transcoderPending=null,t.init())),r=async e=>{let[r]=await Promise.all([e,n]);return new Promise((e,n)=>{let i=setTimeout(n,3e4,Error(`解碼太久`));t.parse(r,t=>{clearTimeout(i),e(t)},e=>{clearTimeout(i),n(e)})})},i=(e,t)=>{e.wrapS=e.wrapT=it,e.magFilter=w,e.minFilter=re,e.generateMipmaps=!1,e.anisotropy=xh,e.colorSpace=t?fn:``},a=(e,t,n,a=!1)=>{let o=null,s=e.length,c=[];return Promise.all(e.map(async(e,t)=>{try{let a=await r(e),l=a.mipmaps;o||(o=new Et(l.map(e=>({data:new Uint8Array(e.data.length*s),width:e.width,height:e.height})),l[0].width,l[0].height,s,a.format,a.type),i(o,n)),o.mipmaps.forEach((e,n)=>e.data.set(l[n].data,t*l[n].data.length)),c.push(t)}catch(e){console.warn(`貼圖沒載到`,t,e)}})).then(()=>{if(!o||a&&c.length<s)return;let e=o;for(let t=0;t<s;t++)if(!c.includes(t)){let n=c.reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e);for(let r of e.mipmaps){let e=r.data.length/s;r.data.copyWithin(t*e,n*e,(n+1)*e)}}if(a)return e;e.format!==1023&&(e.addLayerUpdate(0),yh.push(e)),e.needsUpdate=!0,t.value=e,vh.push(e)})};function o(e){let t=Eh.value;t.mipmaps=e.mipmaps,t.image=e.image,t.format=e.format,t.type=e.type,i(t,!0),t.needsUpdate=!0}return gh(a(g.col,R.tCol,!0)),gh(a(g.nrm,R.tNrm,!1)),gh(r(g.leaves).then(e=>{o(e),vh.push(Eh.value)},()=>{let e=Eh.value;e.mipmaps=[{data:new Uint8Array([90,124,52,255]),width:1,height:1}],e.format=dr,e.minFilter=w,e.needsUpdate=!0})),async n=>{let i=()=>new Promise(e=>requestAnimationFrame(e));try{if([R.tCol,R.tNrm].some(e=>Number(e.value?.format)===1023))return;let t=wt();if(!t)return;for(let[n,r,o]of[[t.col,R.tCol,!0],[t.nrm,R.tNrm,!1]]){let t=await a(n,r,o,!0);if(!t)continue;let s=Number(t.format)!==dr;for(let r=0;r<=(s?n.length:0);r++)await i(),s&&t.addLayerUpdate(r%n.length),t.needsUpdate=!0,e.initTexture(t);let c=r.value;r.value=t,c?.dispose()}let s=await r(t.leaves);await i(),Eh.value.dispose(),o(s),e.initTexture(Eh.value),await i(),n()}finally{t.dispose()}}}(r);let i=r.shadowMap,a=i.render;i.render=(e,t,n)=>{let r=n.layers.mask;r===1?n.layers.mask=3:r===ey&&(n.layers.mask|=ty);try{a.call(i,e,t,n)}finally{n.layers.mask=r}}}upgrade;details;sharpen(){this.details??=this.upgrade(()=>this.veg.bake()).catch(e=>console.warn(`保留小圖`,e))}gorge=0;open(e,t){let n=[];for(let e of this.sc.children)e!==this.ter.group&&e.traverseVisible(e=>{e.isMesh&&!e.isInstancedMesh&&!e.isSkinnedMesh&&e.layers.isEnabled(0)&&e.geometry.attributes.position?.count>40&&!e.material.transparent&&n.push(e)});let r=t.clone().sub(e),i=r.length();r.divideScalar(i);let a=new en(e,r,.1,i);return!a.intersectObjects(n,!1).length&&(a.set(t,r.negate()),!a.intersectObjects(n,!1).length)}get tier(){return Ev[this.step][0]}lateP;full=!1;groves;*rest(){for(;this.groves;)this.groves.next().done?this.groves=void 0:yield;let e=this.tr,t=this.town;for(let t=e.late.shift();t;t=e.late.shift()){let n=e.group.children.length;t();for(let t of e.group.children.slice(n))t.traverse(e=>{e.updateMatrix(),e.matrixAutoUpdate=!!e.userData.live});yield}t.home=null;for(let e of[...t.late])t.one(e),yield;this.relight(),this.full=!0}later(e){return this.lateP??=(async()=>{let t=this.rest();for(;!this.full;)await e(),this.full||t.next()})()}now(){if(!this.full)for(let e of this.rest());}sky;async build(e,t,n=[`steam`,`tender`,`coach`,`coach2`]){let r=_o;e(.06),await r(),n.includes(`steam`)&&await po(rv(`steam`),8);for(let e of n)e!==`steam`&&(nv(e),await r());e(.18);let i=await on.land,a=this.hf=uo(i.d),o=new rg(i.grid);e(.42),await r(),this.ter=new ag(a,i.aux,o,await on.mesh),this.sc.add(this.ter.group),await r(),this.env=new mg(this.sc,this.gl,this.ter.heightTex,this.ter.u.uF.value,this.ter.coarseTex,this.ter.u.uK.value,2048),this.sky=this.light(_o,!1),this.sky.catch(()=>0),await r(),this.veg=new Eg(this.gl,{near:420,imp:9e3,under:2600}),await po(this.veg.init(),8),this.sc.add(this.veg.group),e(.62),await r(),this.tr=new p_(a,t),await po(this.tr.make(),8),this.town=new n1(this.tr.M,i.sites),t&&(this.town.home=new M(t.x,t.y,t.z)),this.sc.add(this.tr.group,this.town.group),e(.8),await r(),this.train=new iv,this.opp=new iv,this.opp.g.visible=!1,this.sc.add(this.train.g,this.opp.g),this.puffs=new xv(360),this.sc.add(this.puffs.mesh,this.spot,this.spot.target,this.cone),e(.86),await r(),this.lamps=new ci(new s,mh(new Ci({map:g_(),color:0xffb765,size:2.6,transparent:!0,depthWrite:!1,blending:2,opacity:0}),`pts`)),this.lamps.frustumCulled=!1,this.relight(),this.sc.add(this.lamps),this.beam=new gr(new ln({map:g_(),color:0xffdf9c,blending:2,depthWrite:!1,transparent:!0,opacity:0})),this.beam.scale.setScalar(2.2),this.sc.add(this.beam),e(.88);let c=await on.plant;if(await po(this.veg.fill(c,t),8),t&&(this.groves=this.veg.fill(c,t,!0)),e(.93),await _h(),!R.tCol.value||!R.tNrm.value)throw Error(`地形貼圖都沒載到`);await this.upload(),this.veg.bake(),Tp(this.veg.group),Tp(this.ter.group),wp(this.tr.group),function(e){e.matrixAutoUpdate=!1,e.updateMatrixWorld=function(){for(let e of this.children)e.visible&&e.updateMatrixWorld(!1)}}(this.sc),await r(),e(1),this.apply(this.step),await r()}fen=null;async pace(e=300){let t=performance.now();if(document.hidden)return await _o(),0;let n=this.gl.getContext(),r=this.fen;if(this.fen=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush(),await _o(),!r)return 0;for(let i=0;n.clientWaitSync(r,0,0)===n.TIMEOUT_EXPIRED&&performance.now()-t<e;i++)await(i<4?_o():new Promise(e=>setTimeout(e,3)));return n.deleteSync(r),performance.now()-t}async upload(){for(let e=vh.shift();e;e=vh.shift())this.gl.initTexture(e),await this.pace();for(let e=yh.shift();e;e=yh.shift())for(let t=1;t<=e.image.depth;t++)e.addLayerUpdate(t%e.image.depth),e.needsUpdate=!0,this.gl.initTexture(e),await this.pace()}async light(e=_o,t=!0){let n=new Set;for(let t of this.env.ready()){for(let e of t)n.add(e);await e()}await this.linked(n,e),t&&this.env.refreshEnv(),await e()}async compile(e=[],t=_o){let n=this.gl,r=new Set,i=new Set,a=[];this.sc.environment||await this.light(t),this.env.update(.01,this.cam.position,this.look);for(let t of e.length?e:[this.sc])t.traverse(e=>{if(!e.isMesh&&!e.isPoints&&!e.isLine&&!e.isSprite)return;let t=[e.material].flat().map(e=>e.id).join()+(e.castShadow?`d`:``)+(e.customDepthMaterial?.id??``)+(e.isInstancedMesh?`i`:``)+(e.isSkinnedMesh?`s`:``)+(e.instanceColor?`c`:``)+(e.receiveShadow?`r`:``);i.has(t)||(i.add(t),a.push(e))});let o=performance.now();for(let e of a){if(e.layers.mask!==2)for(let t of n.compile(e,this.cam,this.sc))r.add(t);performance.now()-o>7&&(await t(),o=performance.now())}this.depths(a,r),await this.linked(r,t)}dm=new Map;rt1=new ne(1,1);depths(e,t){let n=this.gl,r=[],i={0:1,1:0,2:2};for(let n of e){let e=n;if(e.isMesh&&e.castShadow)for(let a of[e.material].flat()){let o=[e.customDepthMaterial?.id??``,!!a.map,a.alphaTest>0,!!a.alphaMap,a.side,a.shadowSide,!!e.isSkinnedMesh,!!e.isInstancedMesh,!!e.instanceColor].join();if(this.dm.has(o))continue;let s=e.customDepthMaterial??new de;s.side=a.shadowSide??i[a.side],s.alphaTest=a.alphaTest,s.map=a.map,s.alphaMap=a.alphaMap,this.dm.set(o,s),t.add(s);let c=e.geometry,l;e.isInstancedMesh?(l=new Te(c,s,1),e.instanceColor&&(l.instanceColor=e.instanceColor)):e.isSkinnedMesh?(l=new ir(c,s),l.skeleton=n.skeleton):l=new I(c,s),r.push(l)}}if(!r.length)return;let a=n.getRenderTarget(),o=this.sc.fog,s=new m;s.add(...r),this.sc.fog=null,n.setRenderTarget(this.rt1),n.compile(s,this.cam,this.sc),n.setRenderTarget(a),this.sc.fog=o}async linked(e,t){let n=this.gl.properties,r=performance.now();for(;e.size&&performance.now()-r<9e3;){for(let t of e){let r=n.get(t).currentProgram;(!r||r.isReady())&&e.delete(t)}e.size&&await new Promise(e=>setTimeout(e,12))}await t()}drawn=new WeakSet;scrap(){return this.rt32??=(()=>{let e=new ne(32,32,{samples:this.gl.getContext().getContextAttributes()?.antialias?4:0,internalFormat:`RGBA8`,colorSpace:this.gl.outputColorSpace,generateMipmaps:!1});return e.isXRRenderTarget=!0,e})()}rt32;cold(){let e=this.gl.properties,t=[];return this.sc.traverse(n=>{let r=n.material;r&&n.layers.mask!==2&&(Array.isArray(r)?r.some(t=>!e.get(t).currentProgram):!e.get(r).currentProgram)&&t.push(n)}),t}veil(){let e=this.cold().filter(e=>e.layers.mask===1);for(let t of e)t.layers.mask=0;return e}async unveil(e){try{e.length&&await this.compile(e)}finally{for(let t of e)t.layers.mask=1}}hotK=new Set;kinds(e){let t=this.gl.properties,n=new Map,r=e=>e.geometry?.attributes.position?.count??0;for(let i of e){let e=[i.material].flat().map(e=>(t.get(e).currentProgram?.id??`m`+e.id)+(e.alphaTest>0?`a`:``)).join()+(i.isInstancedMesh?`i`:``)+(i.isSkinnedMesh?`s`:``)+(i.instanceColor?`c`:``)+(i.receiveShadow?`r`:``)+(i.castShadow?`d`:``)+(i.customDepthMaterial?.id??``),a=n.get(e);!this.hotK.has(e)&&(!a||r(i)<r(a))&&n.set(e,i)}for(let e of n.keys())this.hotK.add(e);return n.values()}async warm(e,t=()=>{},n,r=!1,i=!1,a){let o=new m,s=this.gl,c=[],l=()=>{for(let t of e)t.parent||o.add(t);this.sc.add(o)},u=()=>{this.sc.remove(o),o.clear()},d=new wi().setFromProjectionMatrix(new F().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse)),f=e=>{for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!e.frustumCulled||!e.isMesh||d.intersectsObject(e)};l();let p=[];this.sc.traverse(e=>{e.isLight&&e.layers.test(this.cam.layers)&&p.push(e),e.material&&(this.drawn.has(e)||r&&!f(e)||(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&c.push(e))}),u();let h=new Set;for(let t of e)t.traverse(e=>{h.add(e)});if(i){let e=c.filter(e=>h.has(e)),t=this.kinds(c.filter(e=>!h.has(e)));c.length=0,c.push(...e,...t)}performance.mark(`warm`+c.length);for(let e=0,r=3,i=!1;e<c.length;){if(!i&&a?.()){i=!0;let t=this.kinds(c.slice(e));if(c.length=e,c.push(...t),e>=c.length)break}h.has(c[e])&&(r=Math.min(r,5));for(let t=0,n=0;t<r&&e+t<c.length;t++)if((n+=c[e+t].geometry?.attributes.position?.count??0)>9e3&&t){r=t;break}let o=performance.now(),d=c.slice(e,e+r),f=[],m=[],g=d.concat(p),_=g.map(e=>e.layers.mask),v=this.cam.layers.mask,y=s.getRenderTarget();l();try{this.cam.layers.mask=ey,g.forEach((e,t)=>{e.layers.mask=_[t]&1?ey:_[t]&2?ty:0}),d.forEach(e=>{e.frustumCulled&&(e.frustumCulled=!1,m.push(e));for(let t=e;t;t=t.parent)t.visible||(t.visible=!0,f.push(t))}),this.dirty=!0,s.shadowMap.needsUpdate=this.tier>0,s.setRenderTarget(this.scrap()),s.render(this.sc,this.cam)}finally{this.cam.layers.mask=v,g.forEach((e,t)=>{e.layers.mask=_[t]});for(let e of f)e.visible=!1;for(let e of m)e.frustumCulled=!0;u(),s.setRenderTarget(y),s.shadowMap.needsUpdate=this.tier>0}e+=r;let b=performance.now()-o,x=await this.pace();r=z(Math.round(r*(b>7||x>30?.5:b<6&&x<12?1.6:1)),1,60);for(let e of d)this.drawn.add(e);t(Math.min(1,e/c.length)),await n?.()}}async settle(e=1800){let t=this.gl.getContext(),n=()=>new Promise(e=>requestAnimationFrame(e)),r=performance.now(),i=await n(),a=0,o=99;for(;a<3&&performance.now()-r<e;){let s=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();do{let e=await n();o=Math.min(o,e-i),a=e-i<Math.max(40,o*1.6)?a+1:0,i=e}while(s&&t.clientWaitSync(s,0,0)===t.TIMEOUT_EXPIRED&&performance.now()-r<e);t.deleteSync(s)}}relight(){let e=[...this.tr.lampPos,...this.town.lamps.flat()],t=new Float32Array(e.length*3);e.forEach((e,n)=>e.toArray(t,n*3)),this.lamps.geometry.dispose(),this.lamps.geometry=new s,this.lamps.geometry.setAttribute(`position`,new va(t,3))}apply(e){var t,n;this.dirty=!0,this.step=z(e,0,Ev.length-1);let r=this.tier,i=this.gl;i.setPixelRatio(this.scale()),this.resize();let a=r===2?2048:1024,o=this.env.sun;r&&(o.shadow.mapSize.x!==a||!o.shadow.map)&&(o.shadow.mapSize.setScalar(a),o.shadow.map?.depthTexture?.dispose(),o.shadow.map?.dispose(),o.shadow.map=(t=new ne(a,a,{format:Ct,type:wr,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),n=t.depthTexture=new Tr(a,a,ga),n.format=Ti,n.compareFunction=515,n.minFilter=n.magFilter=w,t)),o.shadow.intensity=r?.96:0,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=r>0,this.veg.density=r===2?1:r===1?.8:.6,this.veg.setRange(r===2?460:r===1?380:300,r===2?40:r===1?32:20,r===2?34:r===1?31:25),this.tr.range=r===2?620:r===1?520:420,this.ptc=r===2?1:r===1?.7:.45,this.fr.warm=0,this.onStep(this.step)}dirty=!1;fires;lit(){return this.fires??=(()=>{let e=new m;for(let t=0;t<7;t++)e.add(new gr(new ln({map:g_(),color:t%3?0xff8a2e:0xffa54a,blending:2,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1})));return e.visible=!1,this.sc.add(e),e})()}far(e,t){if(!e){this.fires&&(this.fires.visible=!1);return}let n=this.lit();n.visible=t>.01;let r=e.distanceTo(this.cam.position),i=wv().subVectors(e,this.cam.position).cross(wv(0,1,0)).normalize(),a=performance.now()/1e3;n.children.forEach((n,o)=>{let s=o?(o-3.5)*r*.011:0;n.position.copy(e).addScaledVector(i,s),n.position.y+=8+o%2*r*.004+r*.004,n.scale.setScalar(r*(o?.024:.1)),n.material.opacity=z(t*1.6-o*.1)*(o?1:.55)*(.85+.15*Math.sin(a*(2+o*.7)+o))})}resize(){this.dirty=!0;let e=us,t=fo;this.gl.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}res=1;half=!1;eco=!1;floor=0;get beat(){return this.half||this.eco?1e3/30:1e3/60}scale(){let e=this.tier;return Math.min(devicePixelRatio||1,e===2?1.75:e===1?1.5:1.25)*Ev[this.step][1]*(this.eco?.74:this.res)}setRes(e){(e=z(Math.round(e*50)/50,.6,1))!==this.res&&(this.res=e,this.gl.setPixelRatio(this.scale()),this.dirty=!0)}setEco(e){this.eco=e,this.res=1,this.half=!1,this.apply(e?Math.max(this.step,3):this.floor)}perf(e,t){let n=this.fr;if(e>.25){n.t=n.n=n.c=0;return}if(n.warm+=e,n.warm<1.1||(n.t+=e,n.n++,n.c+=t,n.t<.75))return;let r=n.t/n.n*1e3,i=n.c/n.n,a=this.beat,o=r/a;if(this.stats.ms=r,n.t=n.n=n.c=0,n.age+=.75,this.auto&&!this.eco){if(o>1.09){if(n.ok=0,++n.bad<2&&o<1.6)return;n.bad=0,n.up&&n.age<5&&(n.hold=Math.min(300,n.hold*2)),n.up=!1,this.worse(o,i>a*.8)}else n.bad=0,n.ok+=.75,n.ok<n.hold||i>a*.62||(n.ok=0,this.better(i)&&(n.up=!0,n.age=0))}}worse(e,t){if(!t&&this.res>.74)this.setRes(Math.max(.72,this.res*z(1/e,.8,.93)));else{if(this.step<Ev.length-1)this.res=.92,this.apply(this.step+(e>2?2:1));else if(!this.half)this.half=!0,this.res=.9,this.apply(Math.max(this.floor,3));else{this.setRes(this.res-.1);return}this.fr.warm=0,this.onAuto(this.step)}}better(e){return this.res<1?(this.setRes(this.res+.06),!0):this.half?e>8?!1:(this.half=!1,this.res=.84,this.apply(Math.max(this.step,4)),!0):this.step>this.floor&&(this.res=.84,this.apply(this.step-1),this.onAuto(this.step),!0)}onAuto=()=>{};cut(e){this.snap=!0,e&&(this.fov=e)}drag(e,t){let n=3.4/us;this.oy=z(this.oy-e*n*1.2,-2.6,2.6),this.op=z(this.op+t*n,-.35,.95),this.idle=0}timberBack=0;view(e,t,n,r,i,a,o,s=0){let c=this.train.loco.m,l=this.cam,u=iy(t,n,34),d=wv(),f=wv();this.idle+=e,!o&&this.idle>2.6&&(this.oy=H(this.oy,0,1.6,e),this.op=H(this.op,0,1.6,e));let p=56+z(a/16)*7,m=30,h=n,g=r*i;if(this.override)d.copy(this.override.p),f.copy(this.override.t),p=this.override.fov??44,m=2.2;else if(this.mode===0){let e=this.train.loco;(e instanceof C1?d.copy(e.eye):d.set(.5,2.32,2.72)).applyMatrix4(c);let t=this.oy+(g<0?Math.PI:0);f.set(d.x,d.y,d.z).add(wv(Math.sin(-t)*10,-this.op*9-(e instanceof w1?1.7:.8),-Math.cos(t)*10).transformDirection(c).multiplyScalar(10)),p=62,m=60}else if(this.mode===1){let i=ay(t,n,75,75),o=i?-i.side*r:1;this.side=this.snap&&!a?o:H(this.side,o,1.6,e);let s=this.side,l=(1-s*s)*4;d.set(s*(u?1.72:3.1),(u?1.7:1.45)+l+this.op*3,u?3.4:1.9+Math.abs(this.oy)*1.5).applyMatrix4(c),f.set(s*.35,1.15+l*.3,g>0?-5.2:9).applyMatrix4(c),this.oy&&f.sub(d).applyAxisAngle(wv(0,1,0),-this.oy).add(d),p=58,m=40}else{let r=ay(t,n,60,75),o=+(g>0),l=u?Math.min(L(u.a-34,u.a-4,n),1-L(u.b+16,u.b+34,n)):0,p=l*(1-o),_=V(V(9.5+this.timberBack+z(a/16)*3.5,10.5,p),3.5,s),v=t.at(t.th,n-i*_),y=r?.kind===`main`?L(1.5,6,a)*(1-L(16,46,Math.abs(n-i*_-(r.a+r.b)/2))):0;{let e=0;for(let r=-10;r<=60;r+=10)e+=t.at(t.k,z(n+i*r,0,t.len))/8;r?this.latT=-r.side*(2.4+2*y):Math.abs(e)>.007?this.latT=Math.sign(e)*4:Math.abs(this.latT)<4&&(this.latT=Math.sign(this.latT)*4)}this.lat=this.snap&&!a?this.latT:H(this.lat,this.latT,1.1,e);let b=this.gorge,x=V(this.lat,-2.6,s)*(1-p)*(1-.8*b),S=(1-L(1.3,2.6,Math.abs(x)))*(1-p);t.pos(n-i*_,Tv),d.set(Tv.x+Math.cos(v)*x,Tv.y+V(5+this.timberBack*.36,3.6,p)+S*1.9+y*2.7+b*2.2,Tv.z+Math.sin(v)*x),p<.5&&(d.y=Math.max(d.y,this.hf.height(d.x,d.z)+1.3)),t.pos(z(n+i*(V(7-this.timberBack*.68,14,p)+y*6),0,t.len),Tv),f.set(Tv.x,Tv.y+V(1,2.2,p)+y*1.6,Tv.z),h=n-i*_;let C=L(.02,.3,Math.abs(this.oy)+Math.abs(this.op));if(C>0&&p<.5){let e=wv().setFromMatrixPosition(c).add(wv(0,1.5,0)),t=wv().copy(d).sub(f),n=Math.atan2(t.x,t.z)+this.oy,r=.3+this.op,i=wv(Math.sin(n)*Math.cos(r)*15,Math.sin(r)*15,Math.cos(n)*Math.cos(r)*15).add(e);i.y=Math.max(i.y,this.hf.height(i.x,i.z)+1.4),d.lerp(i,C),f.lerp(e,C)}m=V(7,40,l),o&&l>0&&(d.lerp(wv(.9,3.5,1.4).applyMatrix4(c),l),t.pos(z(n+i*24,0,t.len),Tv),f.lerp(wv(Tv.x,Tv.y+1.2,Tv.z),l),h=n-i*_*(1-l))}{let t=this.poi;if(this.poiW=H(this.poiW,t.n,2.2,e),t.n=0,this.poiW>.01&&!this.override&&this.mode===2){let e=this.poiW,n=wv(t.side*2.5,3.5,3.4).applyMatrix4(c);d.lerp(n,e),f.lerp(t.p,e),p=V(p,z(2*Math.atan(10/Math.max(8,t.p.distanceTo(d)))*57.3,20,46),e)}}{let t=this.shoot;if(t.n){if(this.shW<.02)this.shP.copy(t.p),this.shS=t.side;else{let n=1-Math.exp(-2.6*e);this.shP.lerp(t.p,n),this.shS=H(this.shS,t.side,2,e)}}if(this.shW=H(this.shW,t.n,1.9,e),t.n=0,this.shW>.01&&!this.override&&this.mode===2){let n=this.shW;d.lerp(wv(-this.shS*(2.5-1.7*this.gorge),5+2.6*this.gorge,6.4+3*this.gorge).applyMatrix4(c),n);let r=wv(0,1.6,-7).applyMatrix4(c),i=wv().copy(r).lerp(this.shP,.62),a=Math.atan2(r.x-d.x,r.z-d.z),o=Math.atan2(i.x-d.x,i.z-d.z)-a;o-=Math.round(o/6.2832)*6.2832,this.shL=H(this.shL,t.hold?1.15:.64,2.5,e);let s=z(o,-this.shL,this.shL);o!==s&&i.sub(d).applyAxisAngle(wv(0,1,0),s-o).add(d),f.lerp(i,n),p=V(p,54,n)}}if(this.fly>0&&!this.override){this.fly-=e;let t=1-Math.max(0,this.fly)/2;m=V(1.3,Math.min(m,9),t*t)}let _=this.mode<2&&!this.override&&this.fly<=0;this.snap&&!a&&!this.override&&(this.fov=p);{let e=this.train.loco.mats.glass,t=this.mode===0&&!this.override?.1:.38;e.opacity!==t&&(e.opacity=t)}if(this.camS=h,this.camP=t,this.snap)this.pos.copy(d),this.tgt.copy(f),this.snap=!1;else{let t=1-Math.exp(-m*e);this.pos.lerp(d,t),this.tgt.lerp(f,t)}_&&(this.pos.copy(d),this.tgt.copy(f)),l.position.copy(this.pos),this.look.copy(this.tgt);let v=this.shake+(this.mode===0?.1:.03)*z(a/14);if(v>.002){let e=performance.now()/1e3;l.position.y+=(Math.sin(e*31)+Math.sin(e*47.3))*.012*v,l.position.x+=Math.sin(e*37.7)*.012*v,this.look.y+=Math.sin(e*23.1)*.05*v}this.shake=Math.max(0,this.shake-e*.9),l.lookAt(this.look),this.mode===0&&!this.override&&l.rotateZ(-(this.train.loco.roll??0)*.6),this.fov=H(this.fov,p,3,e),Math.abs(l.fov-this.fov)>.05&&(l.fov=this.fov,l.updateProjectionMatrix());{let e=this.train.loco,t=sy.set(0,1.8,2.2).applyMatrix4(c).distanceToSquared(l.position);if(e.cabin.visible=t<210,e instanceof _1&&e.lens){let t=e.m.elements;e.lens.visible=(l.position.x-t[12])*t[8]+(l.position.y-t[13])*t[9]+(l.position.z-t[14])*t[10]<0}{let n=e.cabin,r=e instanceof _1?e.door:[],i=t<45;n.userData.on!==i&&(n.userData.on=i,n.children.forEach((e,t)=>{if(t)e.name!==`dial`&&!r.includes(e)&&(e.visible=i);else for(let t of e.children)t.name===`glass`&&(t.visible=i)}))}}if(this.zoom>1){if(this.override||(this.zoom=1+(this.zoom-1)*Math.exp(-e*2.4)),this.zoom<1.004)this.zoom=1,l.clearViewOffset();else{let e=us,t=fo,n=1-1/this.zoom;l.setViewOffset(e,t,e*.46*n,t*.6*n,e/this.zoom,t/this.zoom)}}}heavy=0;night=0;ck=0;acc=0;wt=0;onChuff=()=>{};steam(e,t,n){let r=this.train,i=r.loco,a=i.m,o=wv(),s=Math.random,c=Math.abs(t.v),l=this.puffs,u=(e,t,n)=>o.set(e,t,n).applyMatrix4(a),d=wv(),f=(e,t,n)=>d.set(e,t,n).transformDirection(a),p=this.ptc,m=wv(0,0,-1).transformDirection(a).multiplyScalar(t.v),h=this.inTunnel>.5;if(l.ceil=h?i.m.elements[13]+4.1:-1,this.acc+=e*p,i instanceof _1){let a=Math.floor(t.drv/(Math.PI/2));if(a!==this.ck){this.ck=a;let e=t.reg*z(t.P/9.5);if(this.onChuff(e,a),e>.03)for(let n=0;n<(c<6&&p>.6?2:1)+ +(this.heavy>0);n++){u(0,3.12,-2.62);let r=V(.86,.2,z(t.fresh*.85+(t.bed>.95?.25:0)))*(.85+s()*.15);l.add(o.x+m.x*n*.03,o.y+n*.3,o.z+m.z*n*.03,m.x*.55,4+e*7,m.z*.55,{life:V(2.2,4.4,e)*(h?.5:1),s0:.32,s1:V(1.6,4.4,e)*(h?.5:1)*(this.heavy>0?1.4:1),a:V(.25,.62,e)*(h?.5:1),col:[r,r,r*1.02],drag:1.1,buoy:1})}}for(;this.acc>.1;){if(this.acc-=.1,t.reg<.1||c<.4){u(0,3.12,-2.62);let e=V(.7,.25,t.fresh);l.add(o.x,o.y,o.z,0,1.2,0,{life:2.4,s0:.22,s1:1.4,a:.16,col:[e,e,e]})}if(t.reg>.05&&c<(this.heavy>0?4:2.6)&&s()<.8)for(let e of this.heavy>0?[-1,1]:[s()<.5?-1:1])u(e*.9,.42,-3),f(e,.06,-.3),l.add(o.x,o.y,o.z,d.x*4.5,.3,d.z*4.5,{life:1.5,s0:.14,s1:1.9,a:Math.max(0,.5*(1-c/2.8))+.1,drag:2.6});else s()<.1&&(u((s()<.5?-1:1)*.8,.5,-2.9),l.add(o.x,o.y,o.z,0,.5,0,{life:1,s0:.1,s1:.7,a:.22}));if(this.night>.5&&this.inTunnel<.5)for(let e=s()<.3?3:1;e--;)s()<.5+t.reg*.5&&(u((s()-.5)*.2,3.15,-2.62),l.add(o.x,o.y,o.z,m.x*.6+(s()-.5)*2.4,1.6+s()*2.2+t.reg*4,m.z*.6+(s()-.5)*2.4,{life:1+s()*1.2,s0:.16,s1:.07,a:1.9,col:[1,.24+s()*.2,.03],add:1,buoy:-.5,drag:.8}));t.popping&&(u(0,2.75,.35),l.add(o.x,o.y,o.z,m.x*.7,9,m.z*.7,{life:1.7,s0:.14,s1:2.2,a:.62})),n>.1&&(u(.12,2.66,.98),l.add(o.x,o.y,o.z,m.x*.7,6*n,m.z*.7,{life:.9,s0:.1,s1:1.1,a:.6}))}i.needles[0].rotation.z=2.27-4.54*z(t.P/12),i.needles[1].rotation.z=2.27-4.54*z(1-t.bc[0]),i.reg.rotation.z=V(-.5,.75,t.reg),i.brk.rotation.y=V(-1.1,.7,t.brake),i.water.scale.y=Math.max(.05,t.W),i.fireMat.emissiveIntensity=(1.2+t.bed*4+t.blast*3)*(.85+.15*Math.sin(performance.now()/60)),this.wt=H(this.wt,+(t.fresh>.32),9,e);for(let e of i.door)e.position.x=e.userData.e*this.wt*.17;let g=r.cars[1];g instanceof v1&&g.setCoal(1-z(t.dist/9e3))}else if(i instanceof C1){for(;this.acc>.1;)if(this.acc-=.1,s()<.35+t.reg*.6){o.copy(i.stack).applyMatrix4(a);let e=.3-t.reg*.12;l.add(o.x,o.y,o.z,m.x*.5,2.4+t.reg*4,m.z*.5,{life:1.6,s0:.16,s1:1.7,a:.1+t.reg*.28,col:[e,e,e]})}}else this.acc=0;if(c>.6&&(t.hand>.3||t.slip>.4&&t.reg>.1))for(let e=0;e<2;e++)s()<p&&(u((s()<.5?-1:1)*.44,.05,t.hand>.3?s()<.5?.85:4.4:-1.35+s()*2.2),l.add(o.x,o.y,o.z,m.x*.4+(s()-.5)*2,s()*2.4,m.z*.4+(s()-.5)*2,{life:.35+s()*.3,s0:.06,s1:.02,a:1,col:[1,.5+s()*.3,.16],add:1,buoy:-9,drag:.4}));t.sand&&t.sandLeft>0&&s()<p&&(u((s()<.5?-1:1)*.44,.16,-1.9),l.add(o.x,o.y,o.z,m.x*.6,-.4,m.z*.6,{life:.7,s0:.1,s1:.7,a:.35,col:[.74,.62,.42],buoy:-.6}))}glow(e){for(let t=0;t<(this.opp.g.visible?2:1);t++)for(let n of(t?this.opp:this.train).cars){let t=n.mats.glass,r=n.cab.value,i=n instanceof x1;i?r.set(0,3.42,2.45,e*(this.aim>-20?2.1:1.5)):n instanceof _1?r.set(2.35,.74,1.45,e*.32):n instanceof C1&&r.set(.4,.82,2.5,e*.4),t.emissive.set(0xff9a3c),t.emissiveIntensity=i?e*(this.aim>-20?.34:.22):0}let t=e*(1-this.inTunnel)*1.15;R.uRim.value.setRGB(.62*t,.78*t,t)}aim=-27;lampK=1;dayTrain;dayOpp;lights(e,t){let n=e===0&&this.inTunnel<1e-4,r=this.opp.g.visible?this.opp.cars:void 0;if(n&&this.dayTrain===this.train.cars&&this.dayOpp===r)return;this.dayTrain=n?this.train.cars:void 0,this.dayOpp=r,this.beam.visible=!n,this.night=e,this.glow(e);let i=this.train.loco,a=Math.max(e,this.inTunnel),o=t?.p??wv().copy(i.lampAt).applyMatrix4(i.m),s=t?.t??wv(0,.1,this.aim).applyMatrix4(i.m),c=this.env.rainAmt;this.spot.position.copy(o),this.spot.target.position.copy(s),this.spot.target.updateMatrixWorld(),this.spot.angle=t?.47:this.aim>-20?.86:.36,this.spot.penumbra=this.aim>-20?1:.7,this.spot.intensity=a>.04?((t&&R.uSe.value.w===5?980:260)+1500*c)*a*this.lampK+420*this.inTunnel:0;let l=wv(0,0,-1).transformDirection(i.m);this.env.lampRain(o,l,a*(1-this.inTunnel)),this.cone.visible=a>.3;{let e=this.cone.material;e.uniforms.uA.value=(t&&R.uSe.value.w===5?4.8:1)*(a-.3)*(.05+.2*c+.06*z(this.env.cur.fogD/.005))*(1-.6*this.inTunnel),this.cone.position.copy(o),t?this.cone.quaternion.setFromUnitVectors(wv(0,0,-1),wv().subVectors(s,o).normalize()):this.cone.quaternion.setFromRotationMatrix(i.m)}i.lampMat.emissiveIntensity=.4+a*9;let u=wv().copy(this.cam.position).sub(o).normalize(),d=z(l.dot(u));this.beam.position.copy(o).addScaledVector(l,.25),this.beam.material.opacity=a*(.15+.85*d),this.beam.scale.setScalar(1.2+2.6*d),this.lamps.material.opacity=e*.85,this.lamps.visible=e>.02,R.uNi.value=e}amb=new q;sS=0;sN=0;async first(e){await this.upload(),this.render(0),await _o(),e(1)}render(e,t=!0){if(t){let e=vh.shift();e&&this.gl.initTexture(e)}let n=this.cam,r=this.env,i=iy(this.camP,this.camS,14);this.inTunnel=H(this.inTunnel,i&&this.camS>i.a-1&&this.camS<i.b+1?1:0,4,e),r.tunnel=this.inTunnel,n.updateMatrixWorld(),r.update(e,n.position,wv().setFromMatrixPosition(this.train.loco.m));{let e=n.matrixWorld.elements,t=es(e[8],e[10])||1;av.x=n.position.x,av.z=n.position.z,av.fx=-e[8]/t,av.fz=-e[10]/t,av.k=this.zoom*z(56/n.fov,1,2.4)}let a=!!i&&this.camS>i.a+26&&this.camS<i.b-26;this.veg.group.visible=!a,this.ter.group.visible=!a,a?sg(n,og):(this.ter.update(n),this.veg.update(n.position,og)),this.tr.update(n.position,og),this.town.update(n.position,this.tr.range*.75);let o=null,s=176400;for(let e of this.tr.tunnels){let t=e.c.distanceToSquared(n.position);t<s&&(s=t,o=e)}o?(this.ter.u.uP0.value=o.a,this.ter.u.uP1.value=o.b):(this.ter.u.uP0.value=oy,this.ter.u.uP1.value=oy),this.amb.copy(r.C.hor).multiplyScalar(.62*r.cur.envI*(1-.8*this.inTunnel)).lerp(r.C.zen,.25),this.puffs.wind.set(1.1+r.rainAmt*2.4,0,.5+r.rainAmt),this.puffs.update(e,n,this.amb,r.cur.sunI*(1-.9*this.inTunnel)),t&&(this.dirty=!1,this.tier&&(this.sN+=e,!e||this.sN>=1/30-1e-4||Math.abs(this.camS-this.sS)>.5||this.gl.shadowMap.needsUpdate)&&(this.sS=this.camS,this.sN=0,this.gl.shadowMap.needsUpdate=!0),this.gl.info.reset(),this.gl.render(this.sc,n),this.stats.calls=this.gl.info.render.calls,this.stats.tris=this.gl.info.render.triangles)}ground(e,t){let n=e.pos(t,{x:0,y:0,z:0}),r=e.at(e.th,t),i=this.hf;return(a,o)=>{let s=(a-n.x)*Math.sin(r)-(o-n.z)*Math.cos(r),c=i.trackDist(a,o);return V(e.at(e.y,t+s)-.17,i.height(a,o),L(1.1,3,c))}}beside(e,t,n,r){e.pos(t,r);let i=e.at(e.th,t);return r.x+=Math.cos(i)*n,r.z+=Math.sin(i)*n,r}at(e,t,n,r=0,i=0){return Sv(0,r,i).applyMatrix4(X(e,t,n))}},ry=0,iy=(e,t,n)=>{for(let r of e.structs)if(r.kind===`tunnel`&&t>r.a-n&&t<r.b+n)return r},ay=(e,t,n,r)=>{for(let i of fs)if(So[i.path]===e&&t>i.a-n&&t<i.b+r)return i},oy=new tt(0,-999,0,0);new q;var sy=new M,cy=[[3,-26,17,1,1],[3.42,-33,22,33,2],[3.71,-30,20,-32,3],[4.45,-39,25,6,4],[5.1,-26,17,-30,0],[5.45,-29,18,33,1],[5.92,-33,22,-5,2],[6.63,-25,16,17,3],[7.18,-38,23,-28,4],[7.84,-30,18,36,2],[8.25,-32,20,-3,1],[8.91,-29,19,-36,3],[9.32,-36,24,12,0],[9.83,-26,17,-17,4],[10.21,-29,18,37,0],[10.96,-34,26,-42,1],[11.34,-26,21,36,2],[11.58,-39,24,0,0]],ly=[[1,.32,.008],[1,.005,.056],[.01,.36,1],[.008,1,.31],[.56,.018,1]],uy=2816,dy=class{root=new m;time={value:0};clock={value:0};flash={value:0};lake=function(e,t){let n=new dn(194,158,48,40).rotateX(-Math.PI/2),r=new yn({uniforms:{time:e,flash:t,tNrm:R.tNrm},vertexShader:`
      uniform float time;
      varying vec3 q,vWorld;
      varying vec2 axis;
      void main(){
        q=position;
        q.y=.037*sin(q.x*1.76+time*1.43)+.022*sin(q.z*2.13-q.x*1.32+time);
        vWorld=(modelMatrix*vec4(q,1.)).xyz;
        axis=modelMatrix[0].xz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }`,fragmentShader:`
      precision highp sampler2DArray;
      uniform sampler2DArray tNrm;
      uniform float time,flash;
      varying vec3 q,vWorld;
      varying vec2 axis;
      void main(){
        vec2 uv=q.xz*vec2(.31,.12);
        vec2 a=texture(tNrm,vec3(uv+vec2(time*.09,time*.025),9.)).xy;
        vec2 b=texture(tNrm,vec3(uv.yx*1.71-vec2(time*.055,time*.14),9.)).xy;
        vec3 n=normalize(vec3((a.x+b.y-1.)*.56,1.,(a.y+b.x-1.)*.32));
        vec3 d=vWorld-cameraPosition;
        vec3 ray=vec3(dot(d.xz,axis),d.y,d.z*axis.x-d.x*axis.y);
        vec3 r=reflect(normalize(ray),n);
        float f=pow(1.-clamp(r.y,0.,1.),3.);
        float moon=pow(max(dot(r,normalize(vec3(-1.,.39,-.57))),0.),92.);
        vec3 lake=mix(vec3(.006,.024,.054),vec3(.072,.13,.25),f);
        lake+=moon*vec3(.53,.67,1.)+flash*vec3(.16,.056,.04)*(.34+f);
        // 橋下暗帶，三節車窗的暖光在近岸被波峰打碎。
        lake*=.43+.57*smoothstep(.5,4.,abs(q.x));
        vec2 train=q.xz+ray.xz*(5.8/max(.1,-ray.y));
        float wave=sin(q.x*7.2+time*2.4+n.z*11.)*.5+.5;
        float panes=cos((train.y+n.z*4.)*3.19)*.36+.64;
        float stripe=abs(train.x-1.+n.x*22.);
        float coaches=smoothstep(-1.,3.,train.y)*(1.-smoothstep(23.,27.,train.y));
        lake+=vec3(1.,.39,.08)*exp(-stripe*.18)*panes*coaches*(.12+.92*wave);
        gl_FragColor=vec4(lake,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return new I(n,r)}(this.time,this.flash);sky=function(e,t){let n=cy.length*uy,r=mo(3112),i=new Float32Array(n*3),a=new Float32Array(n*4),o=new Float32Array(n*4),c=0,l=0,u=new Float32Array(n);for(let[e,t,n,s,d]of cy)for(let f=0;f<176;f++){let p=f*2.399963,m=1-2*(f+.5)/176,h=Math.sqrt(1-m*m),g=f%7<4?0:f%7-3,_=[21,10,17,12][g]*(.89+r()*.26),v=ly[g===1?(d+2)%5:g===3?0:d],y=Math.cos(p)*h*_,b=(g>=2?Math.abs(m)*.76:m)*_,x=Math.sin(p)*h*_;for(let r=0;r<8;r++)for(let d=0;d<2;d++)u[l/4]=g,i[c++]=y,i[c++]=b,i[c++]=x,a[l]=t,a[l+1]=n,a[l+2]=s,a[l+3]=e+r*(g>=2?.071:.032),o[l]=v[0],o[l+1]=v[1],o[l+2]=v[2],o[l+3]=(d?-1:1)*(1-r*.122),l+=4}let d=new s;d.setAttribute(`position`,new va(i,3)),d.setAttribute(`seed`,new va(a,4)),d.setAttribute(`glow`,new va(o,4)),d.setAttribute(`layer`,new va(u,1));let f=new yn({uniforms:{clock:e,time:t},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec4 seed,glow;
      attribute float layer;
      uniform float clock,time;
      varying vec4 ink;
      void main(){
        float t=clock-seed.w;
        if(t<-.78 || t>3.15 || (t<0. && position.y<17.)){
          gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
        }
        float u=max(t,0.),k=abs(glow.w);
        float willow=step(1.5,layer);
        vec3 p=seed.xyz+position*(1.-exp(-1.65*u))*.88;
        p.y-=(2.2+willow*1.65)*u*u;
        p.z+=u*u*.54;
        if(t<0.)p.y*=1.-pow(-t/.78,1.52);
        float light=(1.-smoothstep(.88+willow*.8,2.1+willow,u))*smoothstep(0.,1.4,p.y);
        float twinkle=.5+.5*sin(23.*t+position.z*9.);
        light*=mix(1.,.18+.82*twinkle,smoothstep(.52,1.6,u));
        float size=3.+k*(5.2+twinkle*2.);
        vec3 rgb=mix(glow.rgb,vec3(1.,.38,.012),willow*smoothstep(.6,1.96,u));
        if(t<0.) rgb=vec3(1.,.62,.19);
        if(glow.w<0.){
          vec3 eye=transpose(mat3(modelMatrix))*(cameraPosition-modelMatrix[3].xyz);
          p.y=-max(.5,p.y);
          p=mix(eye,p,eye.y/max(.5,eye.y-p.y));
          float q=p.x*21.+time*3.7;
          p.x+=2.4*sin(q)+1.25*sin(q*2.14+p.z);
          p.z+=.38*cos(q*3.6);
          p.y=.085;
          light*=.19+.16*sin(q*3.4);
          size*=1.36;
        }
        ink=vec4(rgb,light*k*.77);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=size;
      }`,fragmentShader:`
      varying vec4 ink;
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        float r=dot(d,d);
        float halo=exp(-4.4*r)+.66*exp(-22.*r);
        gl_FragColor=vec4(ink.rgb,ink.a*halo);
        #include <colorspace_fragment>
      }`}),p=new ci(d,f);return p.frustumCulled=!1,p.renderOrder=6,p}(this.clock,this.time);restore;env;constructor(e){this.env=e.env;let t=X(as,as.len-666),n=t.elements;n[13]-=4.1,this.root.applyMatrix4(t),this.root.add(this.lake,this.sky),e.sc.add(this.root);let r=e.tr.stream?.material;r&&(r.visible=!1);let i=(e,t)=>Math.hypot(e/86,t/(16+52*L(2,19,Math.abs(e))))+.056*go(e*.1,t*.09),a=e.veg.clearBank(t,(e,t)=>i(e,t)<1.14,2),o=e.hf,s=[],c=Math.round((n[12]-o.bx0)/3),l=Math.round((n[14]-o.bz0)/3);if(e.ter){for(let e=l-34;e<=l+34;e++)for(let t=c-34;t<=c+34;t++){let r=o.bx0+t*3-n[12],a=o.bz0+e*3-n[14],c=i(r*n[0]+a*n[2],r*n[8]+a*n[10]);if(c>=1.1)continue;let l=e*o.nx+t;s.push(l,o.f[l]),o.f[l]=Math.min(o.f[l],n[13]-3+6.5*L(.82,1.1,c))}e.ter.heightTex.needsUpdate=!0}this.restore=()=>{r&&(r.visible=!0),this.env.bloom?.setRGB(0,0,0),a();for(let e=0;e<s.length;e+=2)o.f[s[e]]=s[e+1];e.ter&&(e.ter.heightTex.needsUpdate=!0)}}burst(e,t){return cy.some(([n])=>e<n&&t>=n)}ripple(e){if(this.time.value+=e,this.flash.value>0){let t=Math.exp(-e*3.4);this.env.bloom?.multiplyScalar(t),this.flash.value*=t}}update(e,t){if(this.ripple(t),!e&&!this.clock.value&&!this.sky.geometry.drawRange.count)return;this.clock.value=e;let n=0,r=0;for(;n<cy.length&&cy[n][0]<e-3.7;)n++;for(;r<cy.length&&cy[r][0]<=e+.78;)r++;if(this.sky.visible=r>n||!e,this.sky.geometry.setDrawRange(n*uy,(r-n)*uy),e>0){let t=r-1;for(;t>=0&&cy[t][0]>e;)t--;if(t>=0){let[n,r,i]=ly[cy[t][4]],a=Math.exp((cy[t][0]-e)*3.4);this.flash.value=a,this.env.bloom?.setRGB(n*a*2.6,r*a*2.6,i*a*2.6)}}}dispose(){this.restore(),this.root.removeFromParent();for(let e of[this.sky,this.lake])e.geometry.dispose(),e.material.dispose()}},fy=()=>new M,py=e=>3.85*L(0,30,e)*(1-L(79,109,e));function my(e){let t=new Co(e.n);for(let n of[`x`,`y`,`z`,`th`,`g`,`k`])t[n].set(e[n]);return t.structs=e.structs,t}var hy=class{main;path;side;forks=[];done=0;thrown=!1;aided=!1;wait=0;wrong=0;scene=0;family=[];lake;finish;midnight;root=new m;yards=[];arm=[];blades=[];lamps=[];restore=[];pose={p:fy(),t:fy(),fov:55};points=[];rolls=[0,0,0];reach=[];w;motion=1;constructor(e,t,n,r){this.w=e,this.lake=t,this.finish=n;let i=this.main=t?as:U;this.path=my(i),this.side=my(i);let a=e.opp;a.setup(t?[`diesel`,`wood`]:[`coach`,`coach2`,`view`]),a.g.visible=!1;let o=t?[1772,1420,1235,1068,931]:[212,483,862],s=e.train.loco.len/2;for(let[e,n]of o.entries()){let r=t?i.len-n:n,o=t?e!==1&&e!==3:e!==1;this.reach.push(s);let c=t?r+(e===2?58:74):r+49-s;this.forks.push({at:r,branch:o,left:o!==t,far:this.side,main:i,end:c,meet:t&&e<2}),t||(s+=a.cars[e].len+.1);for(let e=r;e<=r+109;e++){let n=(t?1:-1)*py(e-r);this.side.x[e]+=Math.cos(i.th[e])*n,this.side.z[e]+=Math.sin(i.th[e])*n}for(let e=r;e<=r+109;e++){let t=Math.atan2(this.side.x[e+1]-this.side.x[e-1],this.side.z[e-1]-this.side.z[e+1]);this.side.th[e]=t+Math.round((i.th[e]-t)/(2*Math.PI))*2*Math.PI}}this.reach.push(s),this.done=r?.done??0,this.aided=r?.aided??!1,this.thrown=!!this.fork&&!!r?.thrown;for(let e=0;e<this.done+Number(this.thrown);e++)this.connect(this.forks[e])}get fork(){return this.forks[this.done]}get phase(){return this.lake?this.done<2?0:this.done===2?1:2:Math.min(2,this.done)}get front(){return this.reach[this.done]}get aboard(){return this.done>2&&!this.scene}get limit(){return this.lake?5.65:6.1}get duration(){return this.lake?12.8:4.2}save(){return{done:this.done,thrown:this.thrown,aided:this.aided}}connect(e){if(e.branch)for(let t of[`x`,`z`,`th`])this.path[t].set(this.side[t].subarray(e.at,e.at+110),e.at)}throwLever(e){this.fork&&!this.thrown&&(this.connect(this.fork),e||(this.aided=!0),this.thrown=!0,this.motion=this.wait=0)}*build(){let e=this.w,t=this.lake?1:-1;e.sc.add(this.root);for(let[n,r]of this.forks.entries()){let i=new K,a=r.far,o=new m;this.yards.push(o),this.root.add(o);for(let t=0;t<109;t++){let n=r.at+t;if(t%2==0){let o=Math.min(n+2,r.at+109);for(let t of[-.403,.403])i.tint(1.2).beam(`rail`,e.at(a,n,t,-.052),e.at(a,o,t,-.052),.071,.105);if(py(t)>1){i.tint(.77).beam(`ballast`,e.at(a,n,0,-.54),e.at(a,o,0,-.54),2.22,.73,.86);for(let t of[-1,1])i.tint(.58).beam(`ballast`,e.at(a,n,t*1.12,-.67),e.at(a,o,t*1.12,-.67),.62,.73,.86)}}py(t)>.95&&i.in(X(a,n),()=>i.tint(.86+.16*Math.sin(n)).box(`timber`,0,-.145,0,1.77,.12,.21,0))}yield;let s=X(r.main,r.at,t*1.59);i.in(s,()=>{i.tint(.46).cylY(`iron`,0,.22,0,.21,1.1,10,.12),i.tint(.98,.61,.13).cylZ(`paint`,0,.81,0,.28,.22,14),i.tint(.5).box(`iron`,-t*.73,.04,0,1.42,.062,.09,0)});let c=new K;for(let e of[-.33,.33])c.tint(1.45).box(`rail`,e,0,-2.7,.045,.055,5.4,0);let l=c.build(e.tr.M,!1);l.position.copy(e.at(r.main,r.at,0,-.014)),this.blades.push(l),o.add(l);let u=new K;u.tint(.42).cylY(`iron`,0,.56,0,.056,1.2,7),u.tint(1.8,.29,.07).cylZ(`lampion`,0,1.22,0,.23,.18,12);let d=u.build(e.tr.M,!1);d.position.set(0,.81,0).applyMatrix4(s),d.rotation.y=-this.main.th[r.at],this.arm.push(d),o.add(d);for(let n of[!1,!0]){let s=n?a:this.main,c=new K;for(let e of[18,34,54,72]){let a=(n?t:-t)*1.38;i.in(X(s,r.at+e,a),()=>{i.tint(.75).cylY(`iron`,0,.12,0,.067,1.02,6),i.tint(.34).cylZ(`iron`,0,.68,0,.185,.26,10)}),c.in(X(s,r.at+e,a),()=>c.tint(2.8).cylZ(`lamp`,0,.68,.14,.146,.04,10))}let l=c.build(e.tr.M,!1);this.lamps.push(l),o.add(l)}if(this.lake&&n===2)for(let e=31;e<=54;e++)i.in(X(a,r.at+e,2.63),()=>{i.tint(.84+.09*Math.cos(e)).box(`wood`,0,.44,0,2.7,.22,1.02,0),e%4==0&&(i.tint(.63).box(`stone`,0,-.32,0,2.4,1.35,.34,0),i.tint(.96).cylY(`timber`,1.18,1.83,0,.088,3.4,7),i.tint(2,.4,.15).sphere(`lampion`,1.18,3.17,0,.26,9,6))});if(!this.lake)for(let e of[35,61])i.in(X(a,r.at+e,-3.6),()=>{for(let t=0;t<4;t++)for(let n=0;n<7-t;n++)i.tint(.58+.12*Math.cos(t+n+e)).box(`timber`,0,t*.15-.41,n*.24-.76,1.86,.148,.232,0,1,[0,.08*Math.sin(t+n),0]);i.tint(.51).cylY(`iron`,-1.31,1.96,0,.087,5.1,9,.064),i.tint(.7).box(`iron`,-.54,4.46,0,1.67,.082,.07,0),i.tint(.72).cylY(`iron`,.22,4.31,0,.39,.24,12,.08),i.tint(2.2).sphere(`lamp`,.22,4.18,0,.165,8,5)});o.add(i.build(e.tr.M,!1)),this.restore.push(e.veg.clearBank(X(this.main,r.at+54),(e,n)=>Math.abs(n)<58&&e*t>0&&e*t<9)),yield}if(this.lake){this.midnight=new dy(e),yield;for(let[t,n,r]of[[666,-1,13],[862,1,4],[981,-1,5],[1130,1,3],[1295,-1,5],[1470,1,4],[1655,-1,6],[1785,1,4]]){let i=new K;for(let a=0;a<r;a++){let o=(a-(r-1)*.5)*8.4,s=t===666,c=n*(s?89-o*o*.009:17+(a*23+t)%47),l=X(as,as.len-t-o,c),u=l.elements;u[13]=e.hf.height(u[12],u[14]),e.ter&&(e.hf.trackDist(u[12],u[14])<10||s&&u[13]<as.y[as.len-t]-3.9)||i.in(l,()=>{let e=3.2+a%3*.8;i.tint(.68,.52,.4).box(`timber`,0,e/2-.6,0,5,e+1.2,6,0);for(let t of[-1,1])i.tint(.38).box(`paint`,t*1.38,e+.34,0,3.1,.22,7,0,1,[0,0,-t*.32]);for(let t of[-1.7,0,1.7])i.tint(1.6,.95,.43).box(`lamp`,-n*2.51,e-1.33,t,.08,.92,.87,0),i.box(`lamp`,t,e-1.33,3.01,.8,.92,.08,0)})}this.root.add(i.build(e.tr.M,!1)),yield}}}target(e){let t=this.fork;if(t&&this.thrown)return this.lake&&this.done===2?t.end:t.end+this.front;let n=t?.at??this.finish;return n-Math.max(0,Math.floor((n-e-this.front-28)/54))*54}step(e,t,n,r){let i=this.fork;if(this.scene>0)return this.scene=Math.max(0,this.scene-t),this.scene?``:`depart`;let a=!this.lake||this.done===2,o=i?this.thrown?a?i.end:this.finish:i.at-this.front-6:this.finish,s=Math.max(0,o-e.s),c=e.v,l=Math.min(this.limit,Math.sqrt(s*1.65)),u=n>0?1.04+.45*n:0,d=z(c+(u-.19-2.2*r)*t,0,l),f=Math.min(s,(d+c)*t*.5),p=s-f<.002;e.acc=t?(d-c)/t:0,e.reg=d>=l?0:n,e.brake=p?1:Math.max(r,z(-e.acc*.42)),e.bc.fill(e.brake),e.u.fill(p?0:d);for(let t=0;t<e.n;t++)e.q[t]+=f,e.roll[t]=e.path.at(e.path.k,e.q[t])*d*d*.085;if(e.dist+=f,e.drv+=f/.42,!i)return p?`finish`:``;if(!this.thrown||e.s<i.end-.003)return``;if(this.done++,this.thrown=!1,this.motion=1,!a)return`pass`;if(this.scene=this.lake?4.7:2.15,this.lake)for(let[e,t]of this.family.entries()){t.wantWave=0,t.pace=1.8;let n=i.end-this.w.train.off[2+e]+3.6;t.go([this.w.at(this.path,n,2,.55),this.w.at(this.path,n,.79,.82)])}return this.lake?`board`:`couple`}update(e,t,n){let r=this.w,i=r.opp,a=this.fork;this.motion=Math.min(1,this.motion+t*3.6);for(let t=0;t<this.forks.length;t++){let n=this.forks[t],r=t<this.done||t===this.done&&this.thrown;this.yards[t].visible=n.at-e.s<191&&n.at-e.s>-162;let i=r?t===this.done?L(0,1,this.motion):1:0;this.arm[t].rotation.z=(n.branch?1:-1)*(this.lake?-1:1)*(i-.5)*1.45,this.blades[t].rotation.y=-n.main.th[n.at]-(this.lake?1:-1)*.065*(n.branch?i:1-i),this.lamps[2*t].visible=r!==n.branch,this.lamps[2*t+1].visible=r===n.branch}if(this.lake){if(i.g.visible=!!a?.meet&&a.at-e.s<125,a?.meet&&i.g.visible){let t=a.at+z(94-(e.s-a.at+46)*.86,-14,94);this.points[0]=t,this.points[1]=t+i.off[1],i.dist=a.at-t,i.place(a.branch?this.main:this.side,this.points,-1,this.rolls)}for(let t of this.family)t.g.visible=!this.aboard&&!t.done&&this.forks[2].at-e.s<120;this.midnight?.update(n,t)}else{i.g.visible=!0;for(let[t,n]of this.forks.entries()){let r=n.end+this.reach[t]+i.cars[t].len/2+.1;this.points[t]=t<this.done?r+e.s-n.end:r,i.cars[t].g.visible=this.points[t]-e.s<155}if(i.dist=this.done?e.s-this.forks[0].end:0,i.place(this.path,this.points,1,this.rolls,0,0,e=>{for(let t=this.done;t<this.forks.length;t++){let n=this.forks[t];if(n.branch&&!(t===this.done&&this.thrown)&&e>n.at&&e<n.at+109)return-py(e-n.at)}return 0}),i.wh){let e=0;for(let t of i.cars)t.g.visible&&(e+=t.wheels.length);i.wh.small.count=e}}let o=this.pose,s=this.lake?0:this.done,c=this.scene>0||n>0;if(n&&this.lake){let t=L(.65,5.8,n),i=V(4.9,36,t)+L(5,12,n)*4;r.beside(this.main,e.s-14+5*t,i,o.p),r.beside(this.main,e.s-14-2*t,-3*t,o.t),o.p.y+=V(2.08,6.4,t),o.t.y+=V(1.88,7.3,t),o.fov=V(39,57,t)}else if(c){let t=this.lake?e.s-13:e.s+this.front-(n?14:9),i=n?L(0,3.6,n):0;r.beside(this.path,t-4,(this.lake?1:-1)*(this.lake?12:8+i*19),o.p),r.beside(this.path,t,0,o.t),o.p.y+=this.lake?3.8:2.2+i*6,o.t.y+=1.55,o.fov=48}else r.beside(this.path,e.s-12-s*1.4,(this.lake?1:-1)*(4.7+s*1.8),o.p),r.beside(this.path,e.s+8+s*2.7,0,o.t),o.p.y+=8+s*2.2,o.t.y+=1.9,o.fov=56;r.override=o,r.cut(o.fov)}dispose(){for(let e of this.w.opp.cars)e.g.visible=!0;for(let e of this.restore.reverse())e();this.midnight?.dispose(),this.root.removeFromParent(),this.root.traverse(e=>{e instanceof I&&e.geometry.dispose()})}},gy=[2090,2290],_y=[2016,2090,2154,2225,2290,2475,2544,2615,2680,2747,2810,2884,2960,3036],vy=2410,yy=class{clearClimb;signal=0;pushed=!1;aided=!1;touching=!1;compression=0;wrong=0;wait=0;root=new m;restore;shoe=new m;red=[];green=[];positions=[0,0];rolls=[0,0];pose={p:new M,t:new M,fov:52};beam={p:new M,t:new M};w;crest;constructor(e,t,n,r=!1){this.clearClimb=r,this.w=e,this.crest=t,n&&(this.signal=n.signal,this.pushed=n.pushed,this.aided=n.aided);let i=new K;for(let n of[..._y,t]){let t=gy.indexOf(n);if(i.in(X(yo,n),()=>{for(let e of[-2.15,2.15]){let t=.87+.12*Math.sin(n*e);i.tint(.78*t,.69*t,.58*t),i.box(`timber`,e,1.9,0,.18,5.45,.22,0),i.tint(.44),i.cylY(`iron`,e,.31,0,.17,.85,8),i.beam(`timber`,new M(e,3.34,0),new M(e*.54,4.46,0),.13,.16)}i.tint(.91,.78,.64),i.box(`timber`,0,4.56,0,4.85,.21,.24,0),i.tint(.4),i.cylZ(`iron`,0,4.4,.19,.43,.37,14),t<0&&(i.tint(1.65),i.cylZ(`lamp`,0,4.4,.39,.31,.04,12))}),!(t<0))for(let t of[!1,!0]){let r=new K;t?r.tint(1.8):r.tint(2,.13,.04),r.cylZ(t?`lamp`:`lampion`,0,4.4,.39,.32,.06,16);let i=r.build(e.tr.M,!1);i.applyMatrix4(X(yo,n)),this.root.add(i),t?this.green.push(i):this.red.push(i)}}this.root.add(i.build(e.tr.M));let a=new K;for(let e of[-.69,.69])a.tint(.42),a.cylZ(`iron`,e,.76,-.12,.14,.54,12),a.tint(1.25,.66,.1),a.cylZ(`paint`,e,.76,.13,.23,.11,14),a.tint(.38),a.cylZ(`iron`,e,.76,.2,.18,.06,14),a.tint(2,.17,.03),a.sphere(`lampion`,e,1.2,-.22,.105);this.shoe.add(a.build(e.tr.M)),this.root.add(this.shoe),this.restore=e.veg.clearBank(X(yo,t-10).multiply(new F().makeRotationY(Math.PI))),e.sc.add(this.root),e.env.cy.value=242,e.env.extraFog=e.env.extraFogT=.022}save(){return{signal:this.signal,pushed:this.pushed,aided:this.aided}}get gate(){return gy[this.signal]}get phase(){return this.pushed?2:this.signal<2?0:1}get seating(){return this.compression>0}get lamp(){return this.pushed?this.beam:void 0}target(e){if(this.phase===1)return vy;for(let t of _y)if(t>e+3&&(this.pushed||t<=this.gate))return t;return this.pushed?this.crest:this.gate}notch(e){return this.phase===1&&2410-e<52||this.pushed&&(e>2610&&e<2720||e>2850&&e<2950)?1/3:1}act(e){e?(this.pushed=!0,this.touching=!1,this.compression=1):this.signal++,this.wait=0}step(e,t,n,r){let i=e.s+e.cars[0].len/2,a=this.pushed?this.crest-e.s:this.phase===0?this.gate-10-i:vy-i,o=n<=.67,s=this.pushed?o?4.65:5.45:7.1,c=this.phase===1?o?.42:.94:0,l=Math.min(s,Math.sqrt(Math.max(0,a)*1.25+c*c)),u=yo.at(yo.g,e.s),d=(n>0?(this.pushed?.88:1.45)*(.72+.28*n):0)-.1-5*u-1.8*r,f=z(e.v+t*d,0,this.pushed&&a>40?Math.max(l,e.v-.6*t):l),p=this.compression-Math.max(0,this.compression-t*1.3),m=Math.min(Math.max(0,a),(e.v+f)*t*.5+p*.21),h=m>=a-1e-6||a<.003;e.acc=t?(f-e.v)/t:0,e.reg=f>=l&&l<s?0:n,e.brake=h?1:Math.max(r,z(-e.acc*.45)),e.bc.fill(e.brake);for(let t=0;t<e.n;t++)e.q[t]+=m,e.u[t]=h?0:f,e.roll[t]=yo.at(yo.k,e.q[t])*f*f*.1;return e.dist+=m,e.drv+=m/.42,h&&this.phase===1&&!this.touching?(this.touching=!0,f>.7?`bump`:`soft`):h&&this.pushed?`summit`:``}burst(){for(let e of[-1,1]){let t=this.w.at(yo,vy,e,.72);for(let n=0;n<9;n++)this.w.puffs.add(t.x,t.y,t.z,e*(1+Math.random()*2),Math.random()*1.6,Math.random()-.5,{life:.55+Math.random()*.65,s0:.1,s1:.8+Math.random(),a:.45,drag:1.6,buoy:.45})}}update(e,t,n){let r=this.w,i=r.opp,a=e.s+e.cars[0].len/2;this.compression=Math.max(0,this.compression-t*1.3);let o=this.pushed?.21*(1-this.compression):0,s=this.pushed?a+.32-o:2410.32;for(let e=0;e<2;e++)this.red[e].visible=e>=this.signal,this.green[e].visible=!this.red[e].visible;if(i.g.visible=s-a<140,i.g.visible){let e=this.positions[1]=s+i.cars[1].len/2;this.positions[0]=e+(i.cars[0].len+i.cars[1].len)/2+.1,i.dist=s-vy-.32,i.place(yo,this.positions,1,this.rolls),this.shoe.matrixAutoUpdate=!1,X(yo,s,0,this.shoe.matrix),this.shoe.matrixWorldNeedsUpdate=!0,this.shoe.scale.z=1-o+.1*Math.sin(this.compression*10)*this.compression,this.shoe.matrix.scale(this.shoe.scale),r.beside(yo,this.positions[0]+3.6,0,this.beam.p).y+=2.2,r.beside(yo,this.positions[0]+29,0,this.beam.t).y+=.4}this.shoe.visible=i.g.visible;let c=1-L(3,36,Math.abs(a-vy)),l=L(1.5,7.2,n),u=this.pushed&&this.clearClimb?L(vy,2460,e.s)*(1-L(3e3,this.crest,e.s)):0;r.env.cy.value=242-u*32,r.env.extraFogT=(.021+.003*Math.sin(e.s*.044)-c*.012-u*.012)*(1-L(3030,this.crest,e.s)*.58)*(1-L(0,2.4,n));let d=this.pose,f=this.pushed?9:6,p=n?e.s+8+l*12:e.s-V(this.pushed?14-4*u:11,1,c),m=n?-V(7,25,l):-V(this.pushed?6+u*1.9:3.6,7,c);r.beside(yo,p,m,d.p),d.p.y=Math.max(r.hf.height(d.p.x,d.p.z)+1.4,d.p.y+(n?V(2.45,12,l):V(this.pushed?7-1.6*u:5.6,3,c))),r.beside(yo,e.s+(n?8-4*l:V(f,4,c)),0,d.t),d.t.y+=n?1.7+l*2:V(1.75,1.45,c),d.fov=n?V(44,48,l):V(54-u*5,48,c),r.override=d,n||r.cut()}dispose(){this.restore(),this.root.removeFromParent(),this.root.traverse(e=>{e instanceof I&&e.geometry.dispose()}),this.w.env.extraFog=this.w.env.extraFogT=0}},by=class{rear;speed;linked=!1;touching=!1;impact=0;hold=0;horn=!1;hornTime=0;waited=0;penalty=0;aided=!1;still=0;cross;night;edge;length;constructor(e,t,n,r,i){this.night=e,this.edge=t,this.length=r,this.rear=n+(e?104:64),this.speed=e?4.8:3.2,this.cross=t-575,i&&(this.rear=i.rear,this.speed=i.speed,this.linked=i.linked,this.horn=i.horn,this.impact=i.impact,this.penalty=i.penalty,this.aided=i.aided)}save({reg:e,brake:t}){let{rear:n,speed:r,linked:i,impact:a,horn:o,penalty:s,aided:c}=this;return{rear:n,speed:r,linked:i,impact:a,horn:o,penalty:s,aided:c,reg:e,brake:t}}get left(){return this.edge-this.rear-this.length}get limit(){return this.night?.95:1.15}get curve(){return this.night&&this.rear>this.cross+48&&this.rear<this.cross+245}get crossing(){return this.night&&!this.horn&&this.cross-this.rear<76}get waiting(){return this.touching||this.crossing&&this.rear>=this.cross-24}get score(){return Math.max(0,100-Math.max(0,this.impact-.36)*65-this.penalty)}get precision(){return Math.max(0,100-Math.abs(this.left-5)*10)}hint(e,t,n){if(this.touching)return`couple`;if(this.crossing)return`cord`;let r=this.rear-e,i=t-this.speed;if(this.linked){if(!t&&this.left<=10)return n.brake>.1?`keepB`:`brkUp`;if(n.brake>=.55&&this.left<9+t*t/(2*(n.brake*(this.night?1.25:1.54)+.2)))return`keepB`;let e=t*t/2.1;return this.left<9&&t<.6||this.left<=5+e+t*.35?n.reg>.05?`regDown`:n.brake<.66?`brkUp`:`keepB`:n.brake>.04?`brkDown`:this.left<8+e+t*1.5&&t>1?n.reg>.05?`regDown`:`keep`:n.reg<.4?`regUp`:`keep`}return this.curve&&r>22?n.brake>.04?`brkDown`:t>6.1&&n.reg>.04?`regDown`:t<5.55&&n.reg<.4?`regUp`:`keep`:i>.75&&i*i>.4*r+.42&&n.reg>.04?`regDown`:i>.8&&i*i>.44*r+.62?n.brake<.24?`brkUp`:`keepB`:n.brake>.04?`brkDown`:n.reg>.04&&i>.57&&i*i+.25*i>.4*r+.32?`regDown`:n.reg<.4&&i<Math.min(1.2,.24+r*.1)?`regUp`:`keep`}v=0;ds=0;step(e,t,n,r,i,a,o,s=!0){if(this.v=n,this.ds=0,!e)return``;if(this.crossing&&(this.hornTime=i?this.hornTime+e:0,this.hornTime>=.45))return this.horn=!0,this.waited=0,`crossed`;if(this.waiting)return this.waited+=e,this.touching&&(this.hold=a?this.hold+e:0,this.hold>=.9)?(this.touching=!1,this.linked=!0,this.waited=0,`coupled`):s&&this.waited>=10?(this.waited=0,this.aided=!0,this.penalty+=55,this.touching?(this.touching=!1,this.linked=!0):this.horn=!0,`help`):``;let c=this.rear-t,l=e*(this.linked?this.left<42?.55:1:c<8?.38:c<26?.65:1),u=this.linked?this.night?.65:.8:1,d=.2+(this.linked?o*5:0),f=(r.brake>.04?-1.92*r.brake:1.55*r.reg)*u-d;if(this.v=z(n+l*f,0,this.night?6.75:6),this.ds=(n+this.v)*.5*l,this.linked){if(this.speed=this.v,this.rear=t+this.ds,this.left<=0)return`edge`;if(this.still=this.left<=10&&this.v===0&&r.brake>.1?this.still+e:0,this.still>=.55)return`safe`}else{if(this.speed=z(this.speed-o*2.5*l,3.2,this.night?5.05:3.5),this.rear+=this.speed*l,this.left<18||this.rear-t>(this.night?195:145))return`escaped`;if(this.curve&&this.v>6.35&&(this.penalty+=e*1.2),t+this.ds>=this.rear)return this.impact=Math.max(0,this.v-this.speed),this.impact>this.limit?`hit`:(this.ds=this.rear-t,this.v=this.speed,this.touching=!0,`contact`)}return``}},xy=(e=0,t=0,n=0)=>new M(e,t,n),Sy=[-.34,.34,0],Cy=[1.385,1.385,1.91],wy=class{long;offsets=[];assists=0;misses=0;damage=0;lean=0;speed=0;risk=0;grip=0;sandTime=0;limit=0;warning=!1;constructor(e,t){this.long=e,t&&(this.offsets=[...t.offsets],this.assists=t.assists,this.misses=t.misses,this.damage=t.damage,this.lean=t.lean??0,this.speed=t.speed??0,this.grip=t.grip??0)}get loaded(){return this.offsets.length===3}get balance(){let e=this.offsets;return((e[0]??0)+(e[1]??0)+(e[2]??0)*1.3)/3.3}get precision(){return Math.round(z(100-this.misses*6-this.assists*28-this.offsets.reduce((e,t)=>e+Math.abs(t)*12,0)-Math.abs(this.balance)*20,0,100))}save(e){return{offsets:[...this.offsets],misses:this.misses,assists:this.assists,damage:this.damage,lean:this.lean,speed:this.speed,grip:this.grip,sand:e.sandLeft,heat:e.brakeHeat}}update(e,t){let n=Math.abs(e.v),r=(e.q[1]+e.q[e.n-1])*.5*e.facing,i=e.path,a=i.at(i.k,r)*e.facing,o=e.sand&&e.sandLeft>0;this.grip=z(this.grip+t*(o?1.6:-.36));let s=(this.long?1.21:1)*(1+.22*e.wet)*(1-.29*this.grip),c=a*n*n*s/1.75,l=this.balance*.34,u=c-l+Math.sign(c)*Math.min(.16,e.impact*.14);this.speed+=((u-this.lean)*17-this.speed*(4.3+2*this.grip))*t,this.lean+=this.speed*t,this.risk=Math.abs(this.lean)+Math.abs(this.speed)*.09,this.damage=Math.min(100,this.damage+Math.max(0,this.risk-1)*t*17),this.sandTime=o&&Math.abs(c)>.27&&this.risk<1?this.sandTime+t:0;let d=Math.abs(a);for(let t=0;t<=24+n*n*.9;t+=8)d=Math.max(d,Math.abs(i.at(i.k,e.s+t)));this.limit=Math.min(this.long?12.5:13,Math.sqrt((1.52-Math.abs(l))/Math.max(.001,d*s))),this.warning=n>this.limit+.2}},Ty=class{w;u;au;active;placed;load;rig=new m;rack=new m;boom=new m;mill=new m;bundle=new m;logs=[];ropes=[];restore;restoreMill;pose={p:xy(),t:xy(),fov:42};projected=xy();pin=xy();forward=xy();up=xy(0,1,0);hook=document.createElement(`button`);target=document.createElement(`div`);meter=document.createElement(`div`);needle=document.createElement(`i`);finger=-1;x=0;y=0;settle=0;alarm=0;gust=0;lastW=0;lastH=0;lastN=-1;end;half;cars;danger=!1;grip=!1;excursion=!1;arrived=!1;get loading(){return!this.load.loaded||this.settle>0}constructor(e,t,n,r,i,a,o,s,c=!1){this.w=e,this.u=t,this.au=n,this.active=o,this.placed=s,this.load=new wy(r,a),this.end=i,this.half=r?6.66:3.13,this.cars=e.train.cars.filter(e=>e instanceof u0);for(let e of this.cars)e.set(0);this.rig.add(this.bundle),e.sc.add(this.rig);for(let e=0;e<3;e++){let t=l0(.305,this.half*2-.09*e,9+e*7,c);t.rotation.z=e*2.17,this.bundle.add(t),this.logs.push(t)}this.align(),this.load.loaded||this.yard(c),this.destination(),this.controls(),this.paint(),this.load.loaded&&this.depart()}align(){let e=this.w.train.cars[1],t=this.w.train.cars.at(-1),n=this.rig.position.setFromMatrixPosition(e.m);if(this.rig.quaternion.setFromRotationMatrix(e.m),e!==t){let e=this.forward.setFromMatrixPosition(t.m);n.distanceToSquared(e)>1&&(this.rig.quaternion.setFromRotationMatrix(this.rig.matrix.lookAt(e,n,this.up)),n.lerp(e,.5))}this.rig.updateMatrix()}yard(e){let t=this.w,n=new K,r=new K,i=new K;this.rack.applyMatrix4(this.rig.matrix);let a=this.rig.matrix.clone().multiply(new F().makeTranslation(-7,0,-4));this.restore=t.veg.clearBank(a);for(let e of[-1,1].map(e=>e*this.half*.58)){n.tint(.53,.38,.24);for(let t of[-4.9,-4.1]){n.box(`timber`,t,1.1,e,.34,8.1,.4,.025),n.tint(.24);for(let r of[.1,1,3.9,4.75])n.box(`iron`,t,r,e,.39,.13,.45,.01);n.tint(.62,.47,.3)}n.beam(`timber`,xy(-4.45,2.6,e),xy(-2.74,4.77,e),.27,.22);for(let t of[4.8,5.36])n.box(`iron`,-1.76,t,e,6.9,.15,.22,.02);for(let t=0;t<10;t++)n.tint(.88,.46,.11),n.beam(`paint`,xy(-5.1+t*.66,4.8+t%2*.56,e),xy(-4.44+t*.66,5.36-t%2*.56,e),.11,.12);n.tint(.22),n.cylZ(`iron`,-4.47,1.6,e,.4,.65,16);for(let t=-3;t<=3;t++)n.cylZ(`iron`,-4.47,1.6,e+t*.075,.43,.032,14)}n.tint(.56,.39,.25);for(let e=0;e<6;e++)n.box(`wood`,-3.1+e*.29,.22,0,.28,.15,this.half*2+.5,.008);for(let e of[-1,1])n.box(`timber`,-2.42,-.27,e*this.half*.68,2.36,.92,.4,.02);for(let t=0;t<4;t++)n.tint(.64+t*.06,.45,.31),n.cylZ(`bark`,-3.18+t*.52,.56,t*.12,.258,this.half*2-.25*t,14,.24),e?c0(n,-3.18+t*.52,.56,this.half-.005*t+.004,.219,t+37):n.cylZ(`wood`,-3.18+t*.52,.56,this.half-.005*t,.233,.025,15);let o=mo(91);for(let t=0;e&&t<74;t++){let e=-3.22+o()*1.68,t=this.half+.04+o()*.18;n.tint(1.1+o(),.77+o()*.54,.35),n.box(`wood`,e,.303+o()*.018,t,.028+o()*.06,.015,.034+o()*.13,0,1,[o()*.4,o()*6,0])}this.rack.add(n.build(t.tr.M)),t.sc.add(this.rack),r.tint(.9,.48,.08),r.box(`paint`,0,0,0,.44,.36,.4,.04),r.tint(.28);for(let e of[-.22,.22])r.cylZ(`iron`,0,0,e,.17,.06,14);i.tint(.32);for(let e of[-.1,.1])i.cylY(`iron`,e,-.5,0,.024,1,6);let s=new K;s.tint(.58,.32,.12),s.pipe(`timber`,[[-.1,.64,0],[-.33,.1,0],[-.28,-.21,0],[0,-.34,0],[.28,-.21,0],[.33,.1,0],[.1,.64,0]],.038,7),s.tint(.98,.58,.12),s.cylZ(`paint`,0,.62,0,.115,.15,12);for(let e of[-1,1]){let n=e*this.half*.58,a=r.build(t.tr.M),o=i.build(t.tr.M);a.position.set(0,4.73,n),o.position.set(0,4.73,n),this.ropes.push(o),this.boom.add(a,o);let c=s.build(t.tr.M);c.position.z=n,this.boom.add(c)}this.rig.add(this.boom),this.pose.p.set(-1.18,5.48,this.half+7.4).applyMatrix4(this.rig.matrix),this.pose.t.set(-1.18,1.95,this.half-2.1).applyMatrix4(this.rig.matrix),t.override=this.pose,t.fov=this.pose.fov,t.cut()}destination(){let e=this.w,t=new K,n=X(as,this.end-9,this.load.long?-5.6:8.8);this.mill.applyMatrix4(n),this.restoreMill=e.veg.clearBank(n.multiply(new F().makeTranslation(-3.6,0,-4)));for(let e of[-6,0,6]){t.tint(.67,.49,.32);for(let n of[-1,1])t.box(`timber`,2.45*n,2.16,e,.26,4.34,.26,.016),t.beam(`wood`,xy(n*2.46,2.68,e),xy(n*1.32,4.15,e),.2,.16),t.beam(`timber`,xy(n*3.2,4.08,e),xy(0,5.42,e),.23,.2);t.box(`timber`,0,4.21,e,5.55,.22,.22,.012)}t.tint(.45,.42,.4);for(let e of[-1,1])t.at(e*1.6,4.84,0,()=>t.box(`roof`,0,0,0,3.52,.16,13.5,.018),0,0,-e*.394);t.tint(.45),t.box(`stone`,0,-1.35,0,5.2,3.04,13,.02);for(let e=0;e<14;e++)t.cylX(`iron`,-1.15,.95,-4.55+e*.67,.14,1.9,9);for(let e=0;e<10;e++){let n=e<4?0:e<7?1:e<9?2:3,r=.28+(e-[0,4,7,9][n]+.5*n)*.55;t.tint(.56+e*.026,.43,.26),t.cylZ(`bark`,r,.45+n*.47,0,.27,9+e*.16,12),t.tint(.9,.7,.45),t.cylZ(`wood`,r,.45+n*.47,4.51+e*.08,.25,.03,12)}this.mill.add(t.build(e.tr.M)),e.sc.add(this.mill)}controls(){let{u:e,hook:t,target:n,meter:r}=this;t.id=`hoist`,t.className=`hit`,t.setAttribute(`aria-label`,`拖吊原木`),n.id=`cradle`,r.id=`balance`,r.innerHTML=B.log,r.appendChild(this.needle);for(let i of[n,t,r])e.el.hud.appendChild(i);e.el.hoist=t,e.root.classList.add(`freight`),this.loading&&e.root.classList.add(`loading-log`),e.cancelHoist=()=>this.cancel(),t.addEventListener(`pointerdown`,n=>{if(this.active()&&this.finger===-1&&!this.settle&&this.loading){n.preventDefault(),this.finger=n.pointerId,this.x=n.clientX,this.y=n.clientY;try{t.setPointerCapture?.(n.pointerId)}catch{}e.onAny(),this.au.ratchet(),e.buzz(12)}}),t.addEventListener(`pointermove`,e=>{this.finger===e.pointerId&&this.active()&&(this.x=e.clientX,this.y=e.clientY,this.move())}),t.addEventListener(`pointerup`,t=>{if(this.finger!==t.pointerId||!this.active())return;this.finger=-1;let n=t.clientX-e.hoist.tx,r=t.clientY-e.hoist.ty;n*n+r*r<=(this.radius+20)**2?this.drop(Math.abs(n)<this.radius*.28?0:n/this.radius,!0):(this.load.misses++,this.au.clank(.24),e.buzz([18,45,18]),this.cancel(),this.placed(!1))});for(let e of[`pointercancel`,`lostpointercapture`])t.addEventListener(e,e=>{this.finger===e.pointerId&&this.cancel()})}cancel(){this.finger=-1,this.loading&&this.paint()}get radius(){return this.load.long?28:34}get trim(){let e=this.load.offsets;return e.length===2?z(-(e[0]+e[1])/1.3,-.7,.7):0}move(){let e=this.u.hoist,t=this.load.offsets.length,n=z((this.x-e.x)/(e.tx-e.x),0,1.16),r=z((this.y-e.y)/(e.ty-e.y)),i=z(this.trim+(this.x-e.tx)/this.radius,-1,1),a=i*(t===2?.12:.045);this.lift(t,V(-2.82,Sy[t]+a,n),V(3.1,Cy[t],Math.min(r,L(.74,1,n))));let o=this.load.balance+(t===0?-.42:0)+i*(t===2?1.3:1)/3.3;this.needle.style.transform=`translateX(`+Math.round(o*48)+`px)`,this.target.classList.toggle(`ok`,(this.x-e.tx)**2+(this.y-e.ty)**2<=this.radius**2),this.hook.style.transform=`translate(`+this.x+`px,`+this.y+`px)`}lift(e,t,n){this.logs[e].position.set(t,n,0),this.boom.position.x=t;for(let e of this.ropes)e.scale.y=4.73-n-.62;for(let e=2;e<this.boom.children.length;e+=3)this.boom.children[e].position.y=n}paint(){let{load:e}=this,t=e.offsets.length;this.boom.visible=t<3;for(let n=0;n<3;n++){let r=this.logs[n];r.visible=n<=t,n<t&&r.position.set(Sy[n]+e.offsets[n]*(n===2?.12:.045),Cy[n],0)}t<3&&this.lift(t,-2.82,3.1),this.target.classList.remove(`ok`),this.lastN=-1,this.hook.hidden=this.target.hidden=!!this.settle||t===3,this.needle.style.transform=`translateX(`+Math.round((t===1?e.balance-.42:e.balance)*48)+`px)`}get ready(){return!this.settle&&!this.load.loaded&&this.finger===-1}placeLog(e){this.ready&&this.active()&&this.drop(0,e)}drop(e,t){let n=this.load.offsets.length;n>=3||(this.load.offsets.push(z(this.trim+e,-1,1)),t||this.load.assists++,this.settle=.55,this.au.clank(.63),this.au.burst(.02,.2,.16,0),this.w.shake=.85,this.u.buzz(32),this.paint(),this.dust(this.logs[n].position,.65),Math.abs(e)<.28&&t&&(this.au.bell(1040+n*130,.1),this.u.pop(B.star)),this.placed(t))}dust(e,t){let n=this.pin.copy(e).applyMatrix4(this.rig.matrix);for(let e=0;e<12;e++){let e=Math.random;this.w.puffs.add(n.x,n.y,n.z,(e()-.5)*3,e()*1.6,(e()-.5)*3,{life:.42+e()*.5,s0:.05,s1:t*(.5+e()),a:.38,buoy:-1.8,col:[.72,.52,.31]})}}locate(){if(this.lastN===this.load.offsets.length&&this.lastW===us&&this.lastH===fo)return;let e=this.lastN=this.load.offsets.length,t=this.u.hoist,n=this.w.cam;this.lastW=us,this.lastH=fo,n.updateMatrixWorld();let r=this.projected.set(-2.82,3.1,this.half).applyMatrix4(this.rig.matrix).project(n);t.x=Math.round(us*(1+r.x)*.5),t.y=Math.round(fo*(1-r.y)*.5),r.set(Sy[e],Cy[e],this.half).applyMatrix4(this.rig.matrix).project(n),t.tx=Math.round(us*(1+r.x)*.5+this.trim*this.radius),t.ty=Math.round(fo*(1-r.y)*.5),this.hook.style.transform=`translate(`+t.x+`px,`+t.y+`px)`,this.target.style.transform=`translate(`+t.tx+`px,`+t.ty+`px)`,this.target.style.width=this.target.style.height=this.radius*2+`px`}loadingTick(e,t){if(this.settle>0){this.settle=Math.max(0,this.settle-e);let t=this.load.offsets.length-1;this.logs[t].position.y=Cy[t]+Math.abs(Math.sin(this.settle*16))*.14*this.settle,this.settle||(this.load.loaded?this.depart():(this.paint(),this.locate()))}else this.locate(),t&&(this.finger=-1,this.drop(0,!1))}depart(){this.u.root.classList.remove(`loading-log`),this.w.override=null,this.w.timberBack=this.load.long?13:6,this.w.cut(),this.u.sync(),this.gust=999,this.boom.visible=!1}jump(){this.load.offsets=[0,0,0],this.settle=0,this.paint(),this.depart()}drive(e,t){this.align();let n=this.load,r=this.w,i=this.u;n.update(e,t),this.rack.visible&&this.rack.position.distanceToSquared(this.rig.position)>1e4&&(this.rack.visible=!1);let a=z(n.lean,-1.5,1.5);this.bundle.rotation.z=.106*a,this.bundle.position.x=.076*a,this.alarm=Math.max(0,this.alarm-t),n.risk>.85&&!this.alarm&&(this.alarm=1.8,this.au.ratchet(),i.buzz(n.risk>1?50:16)),n.risk>1&&(r.shake=Math.max(r.shake,n.risk-.65));let o=Math.round(z(-a*42,-54,54));if(o!==this.gust&&(this.needle.style.transform=`translateX(`+o+`px)`,this.gust=o),this.danger!==n.risk>.86&&this.meter.classList.toggle(`danger`,this.danger=!this.danger),this.grip!==n.grip>.5&&this.meter.classList.toggle(`grip`,this.grip=!this.grip),e.path===as&&n.long){let n=e.s;if(n>1140&&!this.excursion&&(this.excursion=!0,r.env.flash=.95,this.au.thunder(.8)),n>1140&&n<1630&&r.mode===2&&Math.abs(r.oy)+Math.abs(r.op)<.08){let e=L(1140,1210,n)*(1-L(1540,1630,n)),i=this.pose.p,a=L(1210,1290,n);if(r.beside(as,n-23+e*(5-2*a),-4+e*(-10+18.5*a),i),i.y=Math.max(i.y+9+e*(5-3*a),r.hf.height(i.x,i.z)+2),r.beside(as,n-4+5*a,0,this.pose.t),this.pose.t.y+=1.25,this.pose.fov=56-e*9,r.override=this.pose,Math.random()<t*14&&n<1290){let e=r.beside(as,n-8,Math.random()<.5?-1.8:1.8,this.pin);r.puffs.add(e.x,e.y-.45,e.z,2,1,.5,{life:1.6,s0:.4,s1:4.2,a:.33,col:[.76,.86,.93]})}}else r.override===this.pose&&(r.override=null)}this.mill.visible=e.path===as&&e.s>this.end-360}deliver(e,t){let n=this.w,r=this.load.long?-1:1,i=L(0,3,t);n.beside(as,e.s-(this.load.long?25:20)+i*3,r*1.6,this.pose.p),this.pose.p.y+=8+i,n.beside(as,e.s-7,r*2.4,this.pose.t),this.pose.t.y+=1,this.pose.fov=54-i*6,n.override=this.pose,this.arrived||=(this.dust(this.logs[2].position,.9),!0)}dispose(){let{u:e,w:t}=this;for(let e of[this.mill,this.rig,this.rack])e.removeFromParent(),e.traverse(e=>e.geometry?.dispose());for(let e of this.cars)e.set(5);for(let e of[this.hook,this.target,this.meter])e.remove();e.root.classList.remove(`freight`,`loading-log`),delete e.el.hoist,e.cancelHoist=void 0,t.timberBack=0,t.ter?.yard.set(0,0,0,0),this.restoreMill?.(),this.restore?.()}},Ey=class{w;c;root=new m;tail=new m;arms=[];pose=[0];roll=[0];camera={p:new M,t:new M,fov:48};restore=[];time=0;waterY=0;head=new m;sway=new F;wheel=new M;beam={p:new M,t:new M};lamp;oldRear;constructor(e,t){this.w=e,this.c=t,this.oldRear=t.rear;let n=new K;for(let e of[-1,1])n.tint(.14),n.cylZ(`iron`,e*.78,1.23,.07,.16,.16,12),n.tint(2,.09,.03),n.sphere(`lampion`,e*.78,1.23,.18,.135),n.tint(.98,.74,.13),n.box(`paint`,e*.62,.91,.12,.45,.13,.06,.02);this.tail.add(n.build(e.tr.M)),this.root.add(this.tail);let r=new K;for(let n of[-1,1]){if(r.in(X(as,t.edge,n*1.65),()=>{r.tint(.3),r.cylY(`iron`,0,1.25,0,.07,3,10),r.tint(.98,.18,.06),r.cylZ(`paint`,0,2.4,0,.49,.13,16),r.tint(1.6),r.box(`lamp`,0,2.4,.08,.76,.13,.04,0)}),!t.night)continue;r.in(X(as,t.cross,n*3),()=>{r.tint(.35),r.cylY(`iron`,0,1.6,0,.09,3.5);for(let e of[-1,1])r.tint(1.3,.8,.1),r.at(0,3,0,()=>r.box(`paint`,0,0,0,1.5,.17,.09,.02),0,0,.58*e),r.tint(2,.15,.04),r.sphere(`lampion`,e*.26,2.15,.1,.19)});let i=new K;for(let e=0;e<10;e++)e%2?i.tint(.06):i.tint(1.4,.84,.09),i.box(`paint`,0,0,-n*(e+.5)*.5,.11,.14,.5,.015);let a=i.build(e.tr.M),o=new m;o.applyMatrix4(X(as,t.cross,n*3)),a.position.set(0,1.1,n*2.5),o.add(a),this.arms.push(a),this.root.add(o)}if(t.night){r.in(X(as,t.cross),()=>{r.tint(.6),r.box(`stone`,0,-.19,0,22,.28,4.5,.03);for(let e of[-6,6])r.tint(1.4),r.box(`paint`,e,-.042,0,.3,.02,4.1,0)});let n=new K;n.tint(.7),n.cylZ(`iron`,0,0,.12,.21,.32,12),n.cylY(`iron`,0,-.53,.19,.05,1.1,8),n.tint(1),n.cylZ(`lamp`,0,0,-.05,.155,.03,12),this.head.add(n.build(e.tr.M)),this.root.add(this.head),e.lampK=1.42,this.breakSpan()}this.root.add(r.build(e.tr.M)),e.sc.add(this.root)}breakSpan(){let{tr:e,hf:t}=this.w,n=X(as,this.c.edge+16),r=n.elements;e.broken={x:r[12],z:r[14]},e.resetSleepers(),this.restore.push(this.w.veg.clearBank(n));for(let t of e.chunks)if(!(Math.hypot(t.x-r[12],t.z-r[14])>t.r+20)){if(t.o===e.stream){let t=e.stream,n=t.material,r=n.color.clone(),{opacity:i,roughness:a}=n;n.color.set(596007),n.opacity=.98,n.roughness=.26,this.waterY=t.position.y;let o=t.geometry,s=o.attributes.position,c=s.array.slice();for(let e=0;e<s.count;e++)(Math.abs(s.getX(e))>4||Math.abs(s.getZ(e))>64)&&s.setY(e,-2.5);o.computeVertexNormals(),s.needsUpdate=!0,this.restore.push(()=>{n.color.copy(r),n.opacity=i,n.roughness=a,s.array.set(c),o.computeVertexNormals(),s.needsUpdate=!0})}else(t.r===25||t.near)&&t.o.traverse(e=>{let n=e.geometry,i=n?.index;if(!i)return;let a=n.attributes.position,o=i.array.slice(),s=n.drawRange.count,c=e=>(a.getX(e)-r[12])*r[8]+(a.getZ(e)-r[14])*r[10],l=0;for(let e=0;e<o.length;e+=3){let n=o[e];Math.abs(c(n)+c(o[e+1])+c(o[e+2]))<(t.near?42:36)&&Math.abs((a.getX(n)-r[12])*r[0]+(a.getZ(n)-r[14])*r[2])<2.3||(i.array[l++]=n,i.array[l++]=o[e+1],i.array[l++]=o[e+2])}l!==o.length&&(n.setDrawRange(0,l),i.needsUpdate=!0,this.restore.push(()=>{i.array.set(o),n.setDrawRange(0,s),i.needsUpdate=!0}))})}let i=new K,a=(e,t,n)=>new M(e,t,n),o=mo(666);for(let e of[-1,1]){for(let t of[-1,1]){let n=e*t>0?5.2:6.7,r=(r,i)=>{let o=(12-r)/(12-n);return a(t*.85+e*.63*o*o,i-(1.4+.38*t*e)*o*o,e*r)};i.tint(.52,.39,.26);for(let[e,t]of[[12,9],[9,n]]){i.beam(`paint`,r(e,-.75),r(t,-.75),.09,1.05,.5);for(let n of[-1.27,-.23])i.beam(`paint`,r(e,n),r(t,n),.34,.07,.5);i.beam(`iron`,r(t,-1.28),r(t,-.21),.28,.07,.5)}let o=t*(l_/2+.022),s=t===e,c=[a(o,0,14),a(o,0,11),a(o+.14*e,-.13,9),a(o+.48*e,s?.27:-.84,7),a(o+t*1.3,s?1.18:-2.1,s?5.4:3.8),a(o+t*1.68,s?1.32:-2.68,s?4.25:3.1)];i.tint(1.55);for(let t=1;t<c.length;t++){let n=c[t-1].clone(),r=c[t].clone();n.z*=e,r.z*=e,i.beam(`rail`,n,r,.094,.055,.5),n.y-=.075,r.y-=.075,i.beam(`iron`,n,r,.06,.11,.5)}}for(let t=0;t<12;t++){if(t===9||e<0&&t===10)continue;let n=Math.max(0,(t-4)/7);i.tint(.95+o()*.4),i.box(`timber`,e*n*.54,-.175-n*n*1.37,e*(13.7-.64*t),1.85,.15,.21,0,1,[-e*n*.48,(o()-.5)*n*.95,-e*n*.32])}}let s=new mt(1,1).scale(1,.68,.81),c=new mt(1,0).scale(.92,.54,.77),l=new rt(.065,.92,3,1,!0).translate(0,.39,0);for(let e=0;e<32;e++){let r=(o()-.5)*32,u=(e%2?1:-1)*(3.3+o()*.75),d=a(r,0,u).applyMatrix4(n),f=e%7==0,p=(f?.68:.34)+o()*.35,m=t.height(d.x,d.z)-d.y;i.tint(.68+o()*.6),i.at(r,m-.06,u,()=>i.add(`rock`,f?s:c,.21*p),o()*6,.21,.13,p);for(let e=0;e<5;e++)i.tint(.13+o()*.14,.28+o()*.18,.065),i.at(r+o()-.5,m,u,()=>i.add(`paint`,l),o()*6,o()*.9,0,.44+o()*.67)}s.dispose(),c.dispose(),l.dispose(),i.tint(.74),i.box(`stone`,-.85,-3.34,-.8,3.45,2,1.54,.07,.33,[.31,-.43,-.32]),i.tint(.55,.31,.18),i.beam(`iron`,a(-2,-2.65,-1.8),a(1.8,-2.22,2.6),.28,.42,.5);let u=i.build(e.M);u.applyMatrix4(n),this.root.add(u)}update(e,t,n=0,r=0){let{w:i,c:a}=this,o=i.opp,s=!a.linked&&!a.waiting&&!n,c=this.time;a.waiting||(this.time+=e),a.night&&a.linked&&a.left<46&&e&&(a.left<25&&a.edge-this.oldRear-a.length>=25?(i.shake=1.35,this.splash()):Math.floor(c*5)!==Math.floor(this.time*5)&&this.splash(3)),o.dist+=a.rear-this.oldRear,this.oldRear=a.rear,this.pose[0]=a.rear+a.length/2+n*5,this.roll[0]=n*1.25+(a.curve?.035:0),o.place(as,this.pose,1,this.roll,a.waiting?0:a.speed/16,this.time);let l=o.loco.g;if(s){let e=Math.sin(this.time*6.8)*.044+Math.sin(this.time*11.2)*.019;if(l.matrix.multiply(this.sway.makeRotationZ(e)),l.matrixWorldNeedsUpdate=!0,a.rear-t<65&&Math.floor(c*11)!==Math.floor(this.time*11)){let e=Math.sin(this.time*9)>0?1:-1,t=this.wheel.set(e*.43,.07,(a.night?2.75:1.95)+.5).applyMatrix4(o.loco.m),n=o.loco.m.elements;for(let r=0;r<3;r++){let r=e*(1+Math.random()*2.8),a=1+Math.random()*3;i.puffs.add(t.x,t.y,t.z,n[0]*r+n[8]*a,1+Math.random()*2.6,n[2]*r+n[10]*a,{life:.34,s0:.19,s1:.035,add:1,col:[2,.65,.08],a:1,buoy:-10})}}}n&&(l.matrix.elements[13]+=Math.max(0,n*(7-6*n)),l.matrixWorldNeedsUpdate=!0),this.tail.visible=!a.linked&&!n,this.tail.position.set(0,0,a.length/2).applyMatrix4(l.matrix),this.tail.quaternion.setFromRotationMatrix(l.matrix),this.arms.forEach((e,t)=>{e.rotation.x=(t?1:-1)*1.38*z((a.cross-a.rear-26)/46)});let u=a.rear+a.length;if(a.night&&(R.uWindows.value.set(0,2,0,1).applyMatrix4(l.matrix),this.head.visible=a.linked,a.linked)){let e=this.lamp=this.beam;e.p.set(0,1.91,-a.length/2).applyMatrix4(l.matrix),this.head.position.copy(e.p),this.head.quaternion.setFromRotationMatrix(l.matrix);let t=1-L(10,30,a.left);i.beside(as,u+23+(a.left-7)*t,0,e.t),e.t.y+=(this.waterY-e.t.y)*t}let d=a.rear-t<14&&!a.linked,f=a.linked&&a.left<60;if(f||d||r){let{p:e,t:n}=this.camera;if(f&&a.night){let t=z(a.left,0,60),o=L(0,.82,r);i.beside(as,u-5+t*.03+7.3*o,13.4+t*.1,e),e.y+=9+t*.105,i.beside(as,u+5.3+t*.22+2*o,0,n),n.y-=.6+.9*o,this.camera.fov=48}else i.beside(as,t-(f?2:4),f?13+r*5:6.5,e),e.y+=f?8+r*3:3.6,i.beside(as,f?t+a.length+3+r*5:(t+a.rear)/2,0,n),n.y+=+!f,this.camera.fov=48;e.y=Math.max(e.y,i.hf.height(e.x,e.z)+1.5),i.override=this.camera}else i.override=null}splash(e=26){let t=e===3,n=this.w.beside(as,this.c.edge+16,1.8,this.wheel);for(let r=0;r<e;r++){let e=Math.random()-.5,i=Math.random()-.5;this.w.puffs.add(n.x+e*2,this.waterY,n.z+i*2,e*7,2+Math.random()*(t?2:5),i*5,{life:t?.56:.65+Math.random()*.55,s0:.15,s1:r%4?.26:t?.75:1.6,a:.8,col:[1.25,1.95,2.4],buoy:-9,drag:.45})}}burst(e,t){let n=this.w.at(as,e,0,t?.9:-.4);for(let e=0;e<36;e++){let e=Math.random()-.5,r=Math.random()-.5;this.w.puffs.add(n.x+e,n.y,n.z+r,e*9,Math.random()*6,r*9,{life:t?.75:2.5,s0:.12,s1:t?.025:3.6,add:+t,col:t?[1,.52,.09]:[.85,.86,.9],buoy:t?-8:1})}}dispose(){this.root.removeFromParent(),this.root.traverse(e=>e.geometry?.dispose());for(let e of this.restore)e();this.c.night&&(R.uWindows.value.w=0,this.w.lampK=1,this.w.tr.broken=null,this.w.tr.resetSleepers()),this.w.opp.setup([])}},e2=(e=0,t=0,n=0)=>new M(e,t,n),t2=[.93,.96,1.02],n2=new F,r2=new vn,i2=e2(),$=e2(),a2=e2(),o2=e2(),s2=e2(),c2=e2(),l2={x:0,y:0,z:0},u2=new F().makeScale(0,0,0),d2=1.55,f2=(e,t)=>t<=e.a||t>=e.b?0:e.d*L(e.a,e.a+(e.plug?3:16),t)*(1-L(e.b-(e.plug?3:16),e.b,t))*(e.plug?1:.74+.36*go(t/19,e.a)),p2=()=>{let e={uCut:{value:0}};return{m:mh(new se({color:0xffffff,roughness:.82,metalness:0}),`snow`,t=>{t.uniforms.uCut=e.uCut,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aX; uniform float uCut; varying vec3 vW; varying float vCut,vWn;`).replace(`#include <begin_vertex>`,`vec3 transformed=position; float cu=1.-smoothstep(uCut-.5,uCut+1.5,aX.x); transformed.y=mix(position.y,min(position.y,aX.y),cu); vW=transformed; vCut=cu*aX.z; vWn=aX.z;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform float uTime; uniform vec4 uSe; varying vec3 vW; varying float vCut,vWn;
      float h2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } ${fh}`).replace(`#include <map_fragment>`,`float n1=vn(vW.xz*1.7), n2=vn(vW.xz*7.3), up=vNormal.y; vec3 wn=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz); float st=1.-smoothstep(.25,.75,abs(wn.y));
        float ly=vW.y*5.+n1*.8, band=.5+.5*sin(ly*2.1+sin(ly*.7)*2.); vec3 sc=vec3(.74,.79,.87)*(.88+.14*n1+.07*n2); sc=mix(sc,vec3(.5,.63,.82)*(.82+.26*band+.16*vn(vec2(vW.x+vW.z,vW.y*9.)*1.3)),st*.72);
        if(uSe.w==1.){
          float drift=vn(vec2(dot(vW.xz,vec2(.21,.09)),dot(vW.xz,vec2(-1.7,4.1)))+n1*.35);
          sc*=mix(vec3(.71,.8,.93),vec3(1.08,1.05,1.),smoothstep(.18,.81,drift*.64+n1*.36));
        }
        diffuseColor.rgb=sc;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=roughness; `).replace(`#include <normal_fragment_maps>`,`{ float e=.09; vec2 p=vW.xz*2.3; float a=vn(p),b=vn(p+vec2(e,0.)),c=vn(p+vec2(0.,e)); normal=normalize(normal+(viewMatrix*vec4((a-b)*1.6,0.,(a-c)*1.6,0.)).xyz*(1.-st)); }`).replace(`#include <emissivemap_fragment>`,`{ float d=length(vViewPosition); vec2 g=floor(vW.xz*26.); float r=h2(g+floor(vW.y*26.)); totalEmissiveRadiance+=vec3(1.,.97,.9)*step(.9965,r)*smoothstep(26.,4.,d)*(.35+.65*sin(uTime*3.+r*900.))*1.4*(1.-st); }`)}),u:e}},m2=(e,t,n,r)=>{t.pos(n,l2);let i=t.at(t.th,n),a=l2.x+Math.cos(i)*r,o=l2.z+Math.sin(i)*r;return s2.set(a,0,o),s2.y=V(l2.y-.17,e.hf.height(a,o),L(1.1,3,Math.abs(r)))};function*h2(e,t,n){let{p:r,a:i,b:a}=t,o=Math.ceil((a-i)/(t.plug?.8:1.3)),c=t.wall??0,l=t.plug?[2.04,1.9,d2]:c?[10,6.4,4.2,3.1,2.35,2.05,d2]:[9,6.6,4.7,3.2,2.2,d2],u=l.length,d=[...l.map(e=>-e),-1.55,-1.55,-1.55,-.5,.5,d2,d2,d2,...[...l].reverse()],f=d.length,p=d.map((e,t)=>t>=u&&t<u+8?t===u||t===u+7?1:2:0),m=new Float32Array((o+1)*f*3),h=new Float32Array(m.length),g=new Float32Array(m.length),_=[];e2();let v=(n,o)=>{let s=m2(e,r,n,o),l=Math.abs(o),u=s2.x,d=s2.z,f=r.at(r.y,n),p=f2(t,n);if(t.plug)return f+p*(1+.1*go(n*.6,o));let m=go(u/3.1,d/3.1),h=R.uSe.value.w===1?L(2.1,3.2,l)*(1-L(5,8.6,l))*(.55*go(n*.12,o*.34)+.22*go(n*.39,o*.51)):0;if(c){let e=L(i,i+24,n)*(1-L(a-24,a,n)),t=l<2.1?p:V(p,c*(1+.07*m+h*.45),e)*(l<3.6?1:V(1,-.08,L(3.6,10,l)));return Math.max(s,l<3.6?f-.1:s)+t}return s+p*(1+h-.12*m*(l>1?1:.4))*(l<2.3?1:V(1,.06,L(2.3,8.6,l)))-(l>8.6?.35:0)+(p>0?0:-.2)};for(let e=0;e<=o;e++){let t=V(i,a,e/o),n=r.at(r.y,t)-.05;for(let r=0;r<f;r++){let i=(e*f+r)*3,a=v(t,d[r]);m[i]=s2.x,m[i+1]=a,m[i+2]=s2.z,g[i]=t,g[i+1]=p[r]===2?Math.min(a,n):a,g[i+2]=+!!p[r]}e%40==0&&(yield)}let y=(e,t,n,r)=>{let i=(e*f+n)*3,a=(e*f+r)*3,s=(Math.max(0,e-1)*f+t)*3,c=(Math.min(o,e+1)*f+t)*3;return $.set(m[a]-m[i],m[a+1]-m[i+1],m[a+2]-m[i+2]),a2.set(m[c]-m[s],m[c+1]-m[s+1],m[c+2]-m[s+2]),o2.crossVectors($,a2).normalize()},b=u+2,x=u+5,S=u+6;for(let e=0;e<=o;e++)for(let t=0;t<f;t++){let n=(e*f+t)*3;if(t===u||t===u+1||t===S||t===S+1){let s=r.at(r.th,V(i,a,e/o)),c=t<b?1:-1;h[n]=Math.cos(s)*c,h[n+1]=.12,h[n+2]=Math.sin(s)*c}else{let r=t<u?0:t<=x?b:S+2,i=t<u?u-1:t<=x?x:f-1,a=y(e,t,Math.max(r,t-1),Math.min(i,t+1));h[n]=a.x,h[n+1]=a.y,h[n+2]=a.z}}for(let e=0;e<o;e++)for(let t=0;t<f-1;t++){if(t===u-1||t===u+1||t===x||t===S+1)continue;let n=e*f+t;_.push(n,n+1,n+f,n+1,n+f+1,n+f)}let C=new s;C.setAttribute(`position`,new va(m,3)),C.setAttribute(`normal`,new va(h,3)),C.setAttribute(`aX`,new va(g,3)),C.setIndex(_);let w=new I(C,n);return w.receiveShadow=!0,w.matrixAutoUpdate=!1,w}var g2=`flag`,_2=class{N=26;mesh;on=0;P;pos;T=1;v0=e2();a=e2();u;constructor(e){let t=this.N,n=new s,r=new Float32Array(t*4),i=[];this.P=new Float32Array(t*6);for(let e=0;e<t;e++)r[e*4]=r[e*4+2]=e/(t-1),r[e*4+3]=1,e<t-1&&i.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);n.setAttribute(`position`,this.pos=new va(this.P,3).setUsage(wn)),n.setAttribute(`uv`,new va(r,2)),n.setIndex(i),this.u={...p.clone(G.fog),...R,uAmb:e.u.uAmb,uSI:e.u.uSI,uA:{value:0},uL:{value:20}},this.mesh=new I(n,new yn({transparent:!0,depthWrite:!1,fog:!0,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:this.u,vertexShader:`varying vec2 vU; varying vec3 vFogMv; void main(){ vU=uv; vec4 mvPosition=viewMatrix*vec4(position,1.); vFogMv=mvPosition.xyz; gl_Position=projectionMatrix*mvPosition; }`,fragmentShader:`uniform vec3 uAmb,uSunCol; uniform float uSI,uSunMul,uA,uL,uTime; varying vec2 vU;
      #include <fog_pars_fragment>
      ${fh}
      void main(){ float x=vU.x*uL, t=uTime*20., e=1.-abs(vU.y*2.-1.), n=vn(vec2(x*.55-t*.55,vU.y*3.))*.6+vn(vec2(x*1.7-t*1.7,vU.y*8.))*.4; float a=uA*smoothstep(0.,.5+.4*vU.x,e*(.55+n*.9))*mix(1.,.5+.5*n,vU.x)*smoothstep(0.,.02,vU.x)*(1.-smoothstep(.9,1.,vU.x)*.7); if(a<.01) discard;
        vec3 c=vec3(.93,.96,1.)*(uSunCol*uSI*uSunMul*(.2+.22*n)+uAmb*(.75+.35*n)); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*a,a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=13,this.mesh.visible=!1}aim(e,t){let n=es(t.x-e.x,t.z-e.z),r=this.T=.5+n*.034;this.a.copy(e),this.v0.copy(t).sub(e).divideScalar(r),this.v0.y+=4.9*r,this.u.uL.value=n}at(e,t){let n=e*this.T;return t.copy(this.a).addScaledVector(this.v0,n).setY(this.a.y+this.v0.y*n-4.9*n*n)}vel(e,t){return t.copy(this.v0).setY(this.v0.y-9.8*e*this.T)}draw(e){let t=this.mesh;if(t.visible=this.on>.03,!t.visible)return;this.u.uA.value=this.on;let n=this.N,r=this.P;for(let t=0;t<n;t++){let i=t/(n-1);this.at(i,$),this.vel(i,a2),o2.copy(e).sub($).cross(a2).normalize().multiplyScalar(V(.2,.55+this.u.uL.value*.035,i**.75));let a=t*6;r[a]=$.x-o2.x,r[a+1]=$.y-o2.y,r[a+2]=$.z-o2.z,r[a+3]=$.x+o2.x,r[a+4]=$.y+o2.y,r[a+5]=$.z+o2.z}this.pos.needsUpdate=!0}},v2=class{w;h;g=new m;mat=p2();zones=[];jet;figs=[];ledges=[];rimes=[];ice;icv=[];balls=[];chunks;cloud;on=!1;flow=0;strain=0;choke=0;depth=0;spinV=0;ava=-1;avaP=xo;avaV=0;gap=99;ballT=3;power=0;boomT=0;fest=0;finger=null;want=e2();land=e2();touched=0;help=!1;free=9;lock=null;T=0;made=0;total=0;spoutA=0;hits=0;near=0;constructor(e,t){this.w=e,this.h=t,this.jet=new _2(e.puffs),this.g.add(this.jet.mesh),e.sc.add(this.g)}sample(){let e=new s;e.setAttribute(`position`,new un([0,0,0,1,0,0,0,0,1],3)),e.setAttribute(`normal`,new un([0,1,0,0,1,0,0,1,0],3)),e.setAttribute(`aX`,new un(new Float32Array(9),3));let t=new I(e,this.mat.m);if(t.receiveShadow=!0,!this.ice){let e=new K;e.add(`ice`,new rt(.5,1,6,1,!0).rotateX(Math.PI).translate(0,-.5,0));let t=ng({arch:{ice:[-1,9,.2,.09,0,0,0,0,0xcfeeff]},env:2.2});this.ice=new Te(e.pack(t.userData.lay),t,90),this.ice.frustumCulled=!1,this.ice.count=0,this.ice.visible=!1,this.g.add(this.ice);let n=new mt(1,2),r=n.attributes.position;for(let e=0;e<r.count;e++){$.fromBufferAttribute(r,e);let t=1+.22*go($.x*1.6+3,$.y*1.6+$.z*2.1);r.setXYZ(e,$.x*t,$.y*t,$.z*t)}n.computeVertexNormals(),n.setAttribute(`uv`,new un(new Float32Array(r.count*2),2));let i=new K;i.tint(.8,.85,.93),i.add(`snow`,n);let a=ng({arch:{snow:[-1,9,.5,.9,0,0,0,0]}});this.chunks=new Te(i.pack(a.userData.lay),a,48),this.chunks.frustumCulled=!1,this.chunks.count=0,this.chunks.visible=!1,this.chunks.receiveShadow=!0,this.g.add(this.chunks),this.cloud=new xv(110),this.cloud.mesh.visible=!1,this.g.add(this.cloud.mesh)}return[t,this.ice,this.chunks,this.cloud.mesh,this.jet.mesh]}clear(){this.crew=0,this.crewTarget=null,this.w.gorge=0;for(let e of this.zones)this.g.remove(e.m),e.m.geometry.dispose();for(let e of this.figs)this.g.remove(e.g),e.g.traverse(e=>e.geometry?.dispose());for(let e of this.ledges)this.g.remove(e.m,e.pile),e.m.geometry.dispose(),e.pile.geometry.dispose();this.zones=[],this.figs=[],this.ledges=[],this.rimes=[],this.balls=[],this.on=!1,this.flow=this.strain=this.choke=this.depth=this.jet.on=this.fest=this.near=0,this.ava=-1,this.gap=99,this.finger=null,this.touched=0,this.free=9,this.help=!1,this.lock=null,this.jet.mesh.visible=!1,this.ice&&(this.ice.visible=this.chunks.visible=this.cloud.mesh.visible=!1,this.cloud.list.length=0),this.made=this.total=this.hits=0,this.did=[]}did=[];own=!1;known=!1;crew=0;crewRule=``;crewTarget=null;manualJet=!1;*lay(e,t,n,r,i=[]){if(this.power=r,t!==cs&&t!==xo)return;this.sample(),this.mat.u.uCut.value=n+5;for(let t of e)if(t.k===`snow`){let e=yield*h2(this.w,t,this.mat.m);this.g.add(e),this.zones.push({z:t,m:e,c:e2().copy(this.w.at(t.p,(t.a+t.b)/2,0))}),this.on=!0,yield}else t.k===`cornice`?(t.s>n&&this.ledges.push(this.ledge(t.s,t.sd,t.p)),this.on=!0,yield):t.k===`ice`&&t.s>n&&(this.rime(t.s,t.p),yield);let a=new Map(e.flatMap(e=>e.k===`fig`?[[e.id,e.as]]:[]));for(let e of is){let r=this.h.kept(e.id),o=a.has(e.id),s=o&&i.includes(e.id);if(!o&&!r)continue;let c=a.get(e.id),l=this.fig(c?{...e,k:c,r:c===`train`?2.2:void 0}:e,!o||s);this.figs.push(l),o&&(this.total++,s?(this.made++,this.did.push(e.id)):this.S(t,e.s)<n-4&&(l.done=!0,l.g.visible=!1)),yield}}S(e,t){return e===xo?cs.len-t:t}fig(e,t){let n=this.w,r=new m,i=n.at(cs,e.s,e.x),a=cs.at(cs.th,e.s),o=new K;i.y=n.hf.height(i.x,i.z)-.05;let s=function(e,t){let n=(t=1)=>e.tint(t2[0]*t,t2[1]*t,t2[2]*t),r=(t,n,r,i,a=1,o=1,s=1,c=14,l=10)=>e.at(t,n,r,()=>e.add(g2,new mr(i,c,l).scale(a,o,s))),i=(t,n,r,i=.07)=>{e.tint(.02),e.sphere(`paint`,t,n,r,i,8,6)},a=(t,n,r,i=0)=>{e.tint(...r),e.at(0,t,i,()=>e.add(g2,new yr(n,.12,7,20).rotateX(Math.PI/2))),e.at(.24,t-.34,n*.95+i,()=>e.box(g2,0,0,0,.24,.66,.07,.01),.1,-.12,.1)};if(t===`man`){n(),r(0,.82,0,1.02,1,.86),r(0,2.12,0,.74),r(0,3.14,0,.56);for(let e of[-.2,.2])i(e,3.26,.5);for(let e=0;e<5;e++)i(-.2+e*.1,2.98-.05*Math.sin(e/4*3.14),.54,.035);for(let e of[1.85,2.12,2.4])i(0,e,.72-Math.abs(e-2.12)*.2,.06);e.tint(.95,.32,.03),e.at(0,3.12,.74,()=>e.add(`paint`,new rt(.085,.56,9).rotateX(Math.PI/2))),e.tint(.34,.2,.1);for(let t of[-1,1]){e.beam(`wood`,e2(t*.6,2.25,.1),e2(t*1.5,2.85,.3),.07,.07);for(let n of[-.2,.2])e.beam(`wood`,e2(t*1.4,2.79,.28),e2(t*(1.62-Math.abs(n)*.2),3.02+n*.6,.3+n),.045,.045)}return a(2.66,.5,[.74,.07,.05]),3.62}if(t===`hare`){n(),r(0,.95,-.1,1.02,.96,.92,1.1),r(0,2.2,.25,.7);for(let t of[-1,1])n(),e.at(t*.32,3.3,.1,()=>e.add(g2,new mr(.2,10,10).scale(1,3.6,.62)),0,0,t*-.16),e.tint(.95,.55,.58),e.at(t*.32,3.3,.2,()=>e.add(g2,new mr(.11,8,8).scale(1,4.4,.5)),0,0,t*-.16),n(),r(t*.5,.34,.8,.32,.8,.7,1.4,10,8),r(t*.34,1.35,.82,.24,.8,1.2,1,10,8),i(t*.3,2.38,.86,.08),n(.96),r(t*.16,2.06,.92,.16,1,.8,.8,8,6);return e.tint(.9,.3,.32),r(0,2.18,1.02,.08,1.2,.8,1,8,6),n(),r(0,.75,-1.2,.34,1,1,1,10,8),a(1.72,.56,[.1,.3,.62],.12),2.92}if(t===`bear`){n(),r(0,1.05,-.05,1.2,1,.95,.95),r(0,2.62,.1,.82,1.08,.95,.95);for(let t of[-1,1])n(),r(t*.62,3.28,0,.3,1,1,.6,10,8),e.tint(.6,.66,.76),r(t*.62,3.28,.14,.17,1,1,.5,8,6),n(),r(+t,1.55,.5,.36,.8,1.25,1,10,8),r(t*.62,.32,.82,.4,.95,.8,1.2,10,8),i(t*.3,2.78,.84,.085);return n(.97),r(0,2.42,.8,.34,1.15,.8,.9,12,8),i(0,2.56,1.08,.12),a(1.98,.66,[.86,.5,.05],.05),3.36}if(t===`dino`){n(),r(0,1.35,-.2,1.15,.86,.84,1.35);for(let t of[-1,1])for(let r of[-1.05,.65])n(),e.cylY(g2,t*.62,.5,r,.34,1,10,.3);for(let e=0;e<7;e++){let t=e/6;n(),r(0,1.8+t*2.3,1+Math.sin(t*1.7)*.75,V(.62,.34,t),1,1,1,12,8)}n(),r(0,4.32,2.05,.44,.86,.8,1.35,12,8);for(let e of[-1,1])i(e*.3,4.46,2.2,.075);for(let e=0;e<6;e++){let t=e/5;n(),r(0,1.25-t*.55,-1.4-t*1.75,V(.62,.12,t),1,1,1.2,10,8)}e.tint(.12,.5,.36);for(let t=0;t<8;t++){let n=t/7,r=V(1.1,-2.6,n),i=n<.75?V(2.5,2.05,n)-(n>.55?(n-.55)*2.4:0):V(1.75,1.1,(n-.75)*4);e.at(0,i,r,()=>e.add(`paint`,new rt(.2,.46,4)))}return e.tint(.74,.07,.05),e.at(0,3,1.52,()=>e.add(g2,new yr(.5,.11,7,18).rotateX(Math.PI/2-.3))),4.62}n(),e.cylZ(g2,0,1.75,.55,.8,3,18),r(0,1.75,2.05,.8,1,1,.3),e.box(g2,0,1.95,-1.55,1.9,2.5,1.5,.08),e.box(g2,0,3.32,-1.55,2.3,.22,1.9,.06),e.box(g2,0,.85,.1,1.7,.5,4.6,.06),e.cylY(g2,0,2.95,1.45,.26,.95,14,.36),r(0,2.6,.35,.34,1,.9,1,12,8),e.tint(.05);for(let t of[-1,1]){for(let r of[-1.5,-.1,1.3])e.cylX(`paint`,t*.92,.62,r,.56,.16,18),n(.95),e.cylX(g2,+t,.62,r,.34,.1,14),e.tint(.05);e.box(`paint`,t*.955,2.45,-1.55,.03,.75,.85,0)}return e.box(`paint`,0,2.45,-.785,1.3,.6,.03,0),e.tint(.85,.56,.14),e.cylZ(`paint`,0,1.75,2.26,.3,.16,16),e.tint(1),e.sphere(`lamp`,0,1.75,2.35,.2),e.tint(.74,.07,.05),e.box(`paint`,0,.72,2.38,2,.3,.12,.02),3.5}(o,e.k),c=o.build(n.tr.M),l=e.r??1.85,u=new K;u.tint(.62,.4,.24),u.cylY(`wood`,0,s/2,0,.06,s,8),u.tint(.85,.1,.06);for(let e=0;e<4;e++)u.cylY(`paint`,0,.5+e*(s-.8)/3.4,0,.068,.22,8);let d=u.build(n.tr.M),f=new K;f.tint(.8,.08,.05),f.at(0,.16,0,()=>f.add(g2,new mr(.44,14,8,0,6.3,0,1.6).scale(1,1.05,1))),f.tint(.95,.95,.98),f.at(0,.16,0,()=>f.add(g2,new yr(.42,.1,7,18).rotateX(Math.PI/2))),f.sphere(g2,0,.68,0,.15,10,8);let p=f.build(n.tr.M);return p.position.y=s-(e.k===`train`?.05:.22),e.k===`dino`&&(p.position.z=2),e.k===`hare`&&(p.position.z=.2),r.add(c,d,p),r.position.copy(i),r.scale.setScalar(l),r.rotation.y=-a+(e.x>0?-Math.PI/2:Math.PI/2)+(e.x>0?.5:-.5),c.visible=t,d.visible=!t,this.g.add(r),{f:e,g:r,body:c,post:d,hat:p,top:s*l,fill:+!!t,by:0,done:t,t:9,pos:i.clone(),s:e.s,hot:0,side:Math.sign(e.x)}}ledge(e,t,n){let r=this.w,i=(e,t,n,r,i)=>{let a=new mt(e,3),o=a.attributes.position,s=new Float32Array(o.count*3);for(let e=0;e<o.count;e++){$.fromBufferAttribute(o,e);let a=1+.24*go($.x*1.3+i,$.y*1.3+$.z)+.08*go($.x*4,$.z*4+i);o.setXYZ(e,$.x*a*t,$.y*a*n,$.z*a*r),s[e*3]=1e9}a.setAttribute(`aX`,new va(s,3)),a.computeVertexNormals();let c=new I(a,this.mat.m);return c.castShadow=c.receiveShadow=!0,c},a=i(1,2.3,1.25,4.6,e),o=i(1,1.75,1.5,3.4,e+5),s=r.at(n,e,t*3.7,4.6),c=n.at(n.th,e);return a.position.copy(s),a.rotation.y=o.rotation.y=-c,o.position.copy(r.at(n,e,0,-.2)),o.visible=!1,this.g.add(a,o),{s:e,sd:t,m:a,pile:o,st:0,hp:1,y:s.y,v:0,pos:s.clone(),hot:0}}rime(e,t){let n=mo(e|0),r=this.icv.length>80||!this.rimes.length?this.icv.length=0:this.icv.length;for(let r=0;r<28;r++){let i=(r/27*2-1)*1.75+(n()-.5)*.1,a=2.3+Math.sqrt(Math.max(0,4.2-i*i)),o=this.w.at(t,e+(n()-.5)*1.4,i,a-.05);this.icv.push({x:o.x,y:o.y,z:o.z,v:0,h:.7+n()*1.5,r:.16+n()*.16,k:n()*6})}this.rimes.push({s:e,i0:r,n:28,st:0,t:0}),this.ice.count=this.icv.length,this.ice.visible=!0,this.freeze()}freeze(){for(let e=0;e<this.icv.length;e++){let t=this.icv[e];t.h<=0?this.ice.setMatrixAt(e,u2):(n2.compose($.set(t.x,t.y,t.z),r2.setFromAxisAngle(a2.set(Math.cos(t.k),0,Math.sin(t.k)),t.v?Math.min(1.2,-t.v*.12):0),i2.set(t.r,t.h,t.r)),this.ice.setMatrixAt(e,n2))}this.ice.instanceMatrix.needsUpdate=!0}pace(e,t){let n=99;for(let{z:r}of this.zones)if(r.p===e){let e=f2(r,t);e>.2&&(n=Math.min(n,(8.2+this.power*2.4)*.92/e))}return n}next(){let e=null,t=42;for(let n of this.figs)if(!n.done&&n.g.visible){let r=es(n.pos.x-this.tipW.x,n.pos.z-this.tipW.z);r<t&&(t=r,e=n)}return e}drift(){for(let e of this.ledges)if(e.st===0&&es(e.pos.x-this.tipW.x,e.pos.z-this.tipW.z)<46)return{pos:e.pos,side:e.sd};return null}reach(e){return!!e&&es(e.x-this.tipW.x,e.z-this.tipW.z)<48}railAt(e){return this.figs.find(t=>t.pos===e)?.f.s??this.ledges.find(t=>t.pos===e)?.s??this.balls.find(t=>t.on&&`pos`in t&&t.pos===e)?.s}ball(){for(let e of this.balls)if(e.on)return e.pos;return null}idle(e,t){let n=this.w.train.loco;this.T+=e,n instanceof w1&&(n.rotor.rotation.z+=e*1.6,n.spout.rotation.y=H(n.spout.rotation.y,Math.sin(this.T*.3)*.8,1.5,e));for(let{z:e,m:n,c:r}of this.zones)n.visible=e.p===t&&r.distanceTo(this.w.cam.position)<420+(e.b-e.a)/2}get aims(){return this.on&&(this.near>0||this.ava>=0)}aim(e,t,n){n?(this.crew=0,this.crewTarget=null,this.help=!1,this.finger??=[e,t],this.finger[0]=e,this.finger[1]=t,this.touched=this.free=0):this.finger=null}px(e,t){t.copy(e).project(this.w.cam);let n=t.z;return t.set((t.x*.5+.5)*us,(.5-t.y*.5)*fo,n),t}pick(e,t){let n=null,r=Math.min(us,900)*.15;this.w.cam.position;let i=(i,a,o)=>{if(es(i.x-this.tipW.x,i.z-this.tipW.z)>52||(this.px(a2.copy(i).setY(i.y+a),o2),o2.z>1))return;let s=es(o2.x-e,o2.y-t);s<r&&(r=s,n=o)};for(let e of this.figs)e.done||i(e.pos,e.top*.5,e);for(let e of this.ledges)e.st===0&&i(e.pos,0,e);for(let e of this.balls)e.on&&i(e.pos,0,e);return n}tipW=e2();ray(e,t,n){let r=this.w.cam;$.set(e/us*2-1,1-t/fo*2,.5).unproject(r).sub(r.position).normalize();let i=4;for(;i<80;i+=1.4)if(n.copy(r.position).addScaledVector($,i),n.y<this.w.hf.height(n.x,n.z))return n;return n.copy(r.position).addScaledVector($,44),n.y=Math.min(n.y,this.tipW.y+9),n}update(e,t,n,r,i,a,o,s,c=s){if(!this.w.train||t!==cs&&t!==xo)return 0;let l=this.w,u=l.train.loco,d=u instanceof w1?u:null,f=this.mat.u.uCut,p=l.puffs,m=Math.random,h=l.ptc;this.T+=e,this.free+=e;let g=t.at(t.th,n),_=0,v=0;for(let{z:e,m:r,c:i}of this.zones)e.p===t&&(_=Math.max(_,f2(e,n-.6)),n>e.a-60&&n<e.b-4&&(v=1),r.visible=i.distanceTo(l.cam.position)<380+(e.b-e.a)/2);{let r=0;for(let{z:e}of this.zones)e.wall&&e.p===t&&(r=Math.max(r,L(e.a-16,e.a+4,n)*(1-L(e.b+4,e.b+24,n))));l.gorge=H(l.gorge,r,2.2,e)}for(let e of this.ledges)e.st>=2&&Math.abs(n-e.s)<3.4&&(_=Math.max(_,1.5));this.depth=_,n>f.value&&(f.value=n),this.near=v;let y=_*i/(8.2+this.power*2.4);if(this.strain=H(this.strain,this.ava>=0?.55:y,3.2,e),this.choke>0)this.choke-=e;else if(this.strain>1.28){this.choke=1.5,this.strain=.9,l.shake=Math.max(l.shake,1.2),this.h.au.rock(.7),this.h.buzz([60,40,90]);for(let e=0;e<10;e++)$.set((m()-.5)*2.4,1+m()*1.6,-4.6).applyMatrix4(u.m),p.add($.x,$.y,$.z,(m()-.5)*5,2+m()*3,(m()-.5)*5,{life:1.2,s0:.5,s1:2.6,a:.7,col:t2})}let b=this.choke>0?0:this.ava>=0&&l.inTunnel<.4?1:z(_*Math.abs(i)*.9);this.flow=H(this.flow,b,b>this.flow?5:3,e);let x=this.flow;d?(this.spinV=H(this.spinV,v||x>.05||this.ava>=0?this.choke>0?3:15-this.strain*4:1.2,2.5,e),d.rotor.rotation.z+=this.spinV*e,this.tipW.copy(d.tip).applyEuler(d.spout.rotation).add(d.spout.position).applyMatrix4(u.m)):this.tipW.set(0,3.4,-4.4).applyMatrix4(u.m);let S=this.crewTarget,C=this.crew>0&&S&&this.reach(S)?this.crewRule===`ledge`?this.ledges.find(e=>!e.st&&e.pos===S):this.crewRule===`ava`?this.balls.find(e=>e.on&&e.pos===S):this.figs.find(e=>!e.done&&e.g.visible&&e.pos===S):null;if(C||(this.manualJet=!1,this.crew=0,this.crewTarget=null),this.lock=null,this.finger){let e=this.pick(this.finger[0],this.finger[1]);e?(this.lock=e,this.want.copy(e.pos),`f`in e&&(this.want.y+=e.top*z(.15+e.fill*.6))):this.ray(this.finger[0],this.finger[1],this.want)}else if(C&&S)this.crew=Math.max(0,this.crew-e),this.help=!this.manualJet,this.lock=C,this.want.copy(S),`f`in C&&(this.want.y+=C.top*.4);else if(this.touched+=this.next()?e:e*.2,this.help=!o&&s&&this.touched>7,o||this.help){let e=null,r=34;for(let t of this.figs)if(!t.done&&t.g.visible){let n=es(t.pos.x-this.tipW.x,t.pos.z-this.tipW.z);n<r&&(r=n,e=t)}if(o||c){for(let t of this.ledges)if(t.st===0){let n=es(t.pos.x-this.tipW.x,t.pos.z-this.tipW.z);n<r&&(r=n,e=t)}}let i=this.balls.find(e=>e.on);i?(this.lock=i,this.want.copy(i.pos)):e?(this.lock=e,this.want.copy(e.pos),`f`in e&&(this.want.y+=e.top*.4)):this.rest(t,n,g)}else this.free>1.1&&this.rest(t,n,g);{let e=this.want.x-this.tipW.x,t=this.want.z-this.tipW.z,n=es(e,t)||1,r=z(n,7,50);r!==n&&(this.want.x=this.tipW.x+e/n*r,this.want.z=this.tipW.z+t/n*r)}let w=1-Math.exp(-(this.lock?11:9)*e);if(this.land.lerp(this.want,w),this.land.distanceToSquared(this.tipW)>4500&&this.land.copy(this.want),d){$.copy(this.land).sub(this.tipW);let t=Math.atan2(-$.x,-$.z)+g-this.spoutA;t-=Math.round(t/6.2832)*6.2832,this.spoutA+=t*Math.min(1,e*10),d.spout.rotation.y=this.spoutA}let T=this.jet;if(T.on=l.inTunnel>.6?0:x>.04?Math.min(1,x*1.2):0,T.on){T.aim(this.tipW,this.land);for(let e=0;e<2;e++)if(m()<h*x){let e=.2+m()*.8;T.at(e,$),T.vel(e,a2),p.add($.x,$.y,$.z,a2.x*.5+(m()-.5)*2,a2.y*.35+m(),a2.z*.5+(m()-.5)*2,{life:1+m()*.7,s0:.4+e*.7,s1:1.7+e*2.4,a:.26*x,col:t2,buoy:-1.4,drag:1.6})}m()<h*x*.8&&p.add(this.land.x,this.land.y+.3,this.land.z,(m()-.5)*5,1.5+m()*2.5,(m()-.5)*5,{life:1.1,s0:.5,s1:3,a:.4*x,col:t2,buoy:-2,drag:1.8})}if(T.draw(l.cam.position),_>.1&&i>.4)for(let e of[-1,1])m()<h*.8&&($.set(e*(1.2+m()*.5),.4+m()*Math.min(2,_),-4.7).applyMatrix4(u.m),a2.set(e,0,-.4).transformDirection(u.m),p.add($.x,$.y,$.z,a2.x*(1.5+i*.3),.8+m()*1.6,a2.z*(1.5+i*.3),{life:.9,s0:.3,s1:1.7,a:.42,col:t2,buoy:-2.5}));return this.people(e,x,t,n),this.fallers(e,x,t,n,i),this.chimes(e,t,n,a,i),this.ava>=0?this.rush(e,x,t,n,r,i):this.cloud?.list.length&&this.cloud.update(e,l.cam,l.puffs.u.uAmb.value,l.puffs.u.uSI.value),this.fest>0&&this.bang(e),.1*_+Math.max(0,y-1)*.9+(this.choke>0?1.1:0)}rest(e,t,n){e.pos(z(t+5,0,e.len),l2);let r=this.w.hf.height(l2.x-Math.cos(n)*12,l2.z-Math.sin(n)*12),i=this.w.hf.height(l2.x+Math.cos(n)*12,l2.z+Math.sin(n)*12),a=23*(r<i?-1:1);this.want.set(l2.x+Math.cos(n)*a,Math.min(r,i),l2.z+Math.sin(n)*a)}people(e,t,n,r){let i=this.w;for(let n of this.figs){let r=n.pos.distanceTo(i.cam.position);if(n.g.visible=r<210&&!(n.done&&!n.body.visible),n.g.visible){if(!n.done){let r=t>.25&&es(this.land.x-n.pos.x,this.land.z-n.pos.z)<4.2;if(n.hot=H(n.hot,+!!r,6,e),r){let r=e*t*(.74+this.power*.12)*(this.help?.5:1);(this.finger||this.manualJet)&&this.lock===n&&(n.by+=Math.min(r,1-n.fill)),n.fill=Math.min(1,n.fill+r),Math.random()<.5&&i.puffs.add(n.pos.x+(Math.random()-.5)*2,n.pos.y+n.fill*n.top,n.pos.z+(Math.random()-.5)*2,(Math.random()-.5)*3,1.6,(Math.random()-.5)*3,{life:.9,s0:.6,s1:2.2,a:.5,col:t2,buoy:-1.5})}else n.fill>.7&&this.known&&(n.fill=Math.min(1,n.fill+e*.4));let a=n.fill;n.body.visible=a>.02,n.post.visible=a<.95;let o=n.hot*.03*Math.sin(this.T*34);if(n.body.scale.set(.35+.65*Math.sqrt(a)+o,.1+.9*a-o,.35+.65*Math.sqrt(a)+o),a>=1){n.done=!0,n.t=0,this.own=n.by>=.999&&(!!this.finger||this.manualJet)&&!this.help,n.body.scale.setScalar(1),n.post.visible=!1,this.made++,this.did.push(n.f.id),this.h.made(n.f.id),this.h.bonus(25,5),this.h.au.bell(1318,.12),this.h.au.bell(1568,.1,.12),this.h.buzz([20,30,60]);for(let e=0;e<16;e++){let t=e/16*6.28;i.puffs.add(n.pos.x+Math.cos(t)*1.4,n.pos.y+.5+Math.random()*n.top,n.pos.z+Math.sin(t)*1.4,Math.cos(t)*4,2+Math.random()*2,Math.sin(t)*4,{life:1.2,s0:.5,s1:2.4,a:.5,col:t2,buoy:-2})}}}else if(n.t<6){n.t+=e;let t=n.t,r=t<1.5?Math.abs(Math.sin(t*4.19))*.8*(1-t/1.8):0,i=t<1.5?1+.1*Math.sin(t*8.4):1;n.body.position.y=r,n.hat.position.y+=(n.top/n.g.scale.x-(n.f.k===`train`?.05:.22)+r*1.15-n.hat.position.y)*Math.min(1,e*14),n.body.scale.set(1/Math.sqrt(i),i,1/Math.sqrt(i)),n.body.rotation.z=Math.sin(t*5)*.07*(1-t/6)}}}}fallers(e,t,n,r,i){let a=this.w;for(let o of this.ledges){let s=o.s-r;if(o.m.visible=o.st<2&&Math.abs(s)<260,o.st===0)t>.25&&this.lock===o&&(!this.finger&&!this.manualJet&&e>0&&(o.assisted=!0),o.hp-=e*1.5*t,o.m.position.x=o.pos.x+Math.sin(this.T*50)*.06),(o.hp<=0||s<7+i*.55)&&(o.st=1,this.h.au.thunder(.25),o.hp<=0&&(o.hot=1,this.h.bonus(20,3),this.hits++));else if(o.st===1){o.v+=9.8*e,o.y-=o.v*e;let t=n.at(n.y,o.s)+.4,r=z((o.pos.y-o.y)/4);if(this.w.at(n,o.s,0),o.m.position.lerpVectors(o.pos,$.copy(a.at(n,o.s,0,0)),r),o.m.position.y=o.y,o.y<t){o.st=2,o.m.visible=!1,o.pile.visible=!0,a.shake=Math.max(a.shake,z(1.6-Math.abs(s)/40)),this.h.au.rock(.9),Math.abs(s)<5&&(this.h.hurt(4,10),this.h.buzz([80,40,120]));for(let e=0;e<26;e++){let e=Math.random()*6.28,n=2+Math.random()*6;a.puffs.add(o.pos.x+(Math.random()-.5)*3,t,o.pos.z+(Math.random()-.5)*3,Math.cos(e)*n,1+Math.random()*3,Math.sin(e)*n,{life:1.8,s0:.8,s1:4,a:.6,col:t2,buoy:-.8})}}}else if(o.pile.visible){let e=z((o.s+2.6-r)/5.4);o.pile.scale.setScalar(Math.max(.01,e)),e<=.02&&(o.pile.visible=!1)}}}chimes(e,t,n,r,i){let a=!1;for(let i of this.rimes){let o=i.s-n;if(i.st===0&&(r>.3&&o<75&&o>0||o<.3)){i.st=1,o>.3?(this.h.bonus(20),this.hits++):o<.3&&(this.h.hurt(3,9),this.w.shake=Math.max(this.w.shake,1.3),this.h.au.rock(.6),this.h.buzz([70,40,70]));for(let e=0;e<14;e++)this.h.au.tone(1700+Math.random()*2900,.3+Math.random()*.4,.05,`sine`,0,.8,.05+Math.random()*.7);this.h.au.burst(5200,1.5,.5,.2,`bandpass`,.002,.6)}if(i.st===1){a=!0,i.t+=e;let n=t.at(t.y,i.s);for(let t=i.i0;t<i.i0+i.n;t++){let r=this.icv[t];if(!(r.h<=0||i.t<(t-i.i0)%7*.06)&&(r.v-=9.8*e,r.y+=r.v*e,r.y-r.h<n&&(r.h=0,Math.random()<.8)))for(let e=0;e<2;e++)this.w.puffs.add(r.x,n+.2,r.z,(Math.random()-.5)*4,1+Math.random()*2,(Math.random()-.5)*4,{life:.7,s0:.12,s1:.9,a:.5,col:[.8,.95,1.1],buoy:-5})}i.t>2.2&&(i.st=2)}}a&&this.freeze()}tumbleAxes;start(e,t){this.sample(),this.tumbleAxes??=Array.from({length:40},(e,t)=>e2(Math.cos(t),.3,Math.sin(t)).normalize()),this.ava=Math.max(2,t-64),this.avaP=e,this.avaV=7,this.ballT=3.2,this.balls=Array.from({length:3},()=>({on:!1,s:0,x:0,r:1,hp:1,y:0,v:0,spin:0,hot:0,pos:e2()})),this.chunks.visible=this.cloud.mesh.visible=!0,this.on=!0,this.touched=0,this.free=9}stop(){this.ava=-1;for(let e of this.balls)e.on=!1;this.chunks&&(this.chunks.visible=!1),this.gap=99}rush(e,t,n,r,i,a){let o=this.w,s=Math.random;if(this.avaP!==n)return;this.gap=i-this.ava;let c=z(a+(this.gap-25)*.3,8.6,24);this.avaV=H(this.avaV,c,1.4,e),this.ava+=this.avaV*e,o.shake=Math.max(o.shake,z(1-this.gap/80)*.9);let l=this.cloud;for(let e=0;e<40;e++){let t=e*.618%1,r=e*.387%1,i=(t*2-1)*12,a=(this.T*(.55+r*.8)+e*.37)%1,s=this.ava-9+a*12-Math.abs(i)*(.3+r*.5),c=o.beside(n,z(s,0,n.len),i,c2),l=o.hf.height(c.x,c.z),u=(.28+r*r*1.7)*(1-a*.35);c.y=Math.max(l,c.y-.3)+u*.35+Math.sin(a*3.14)*(.6+e*.7548%1*4.4),n2.compose(c,r2.setFromAxisAngle(this.tumbleAxes[e],this.T*5+e),i2.set(u*(.8+t*.5),u*(.65+r*.5),u)),this.chunks.setMatrixAt(e,n2)}if(l.list.length<l.max*o.ptc)for(let e=0;e<2;e++){let e=s()<.45,t=(s()-.5)*(e?20:26),r=o.beside(n,z(this.ava+(e?2.5:-5)-Math.abs(t)*.5,0,n.len),t,c2),i=a2.set(Math.sin(n.at(n.th,this.ava)),0,-Math.cos(n.at(n.th,this.ava)));r.y=Math.max(r.y,o.hf.height(r.x,r.z))+(e?.4:1+s()*3),l.add(r.x,r.y,r.z,i.x*this.avaV*1.15,e?1+s()*2:2+s()*6,i.z*this.avaV*1.15,{life:e?.9+s()*.5:1.7+s()*1.2,s0:e?2:4,s1:e?5.5:12+s()*7,a:e?.8:.7,col:t2,drag:.35,buoy:.6})}if(l.update(e,o.cam,o.puffs.u.uAmb.value,o.puffs.u.uSI.value),(this.ballT-=e)<0){this.ballT=2.6+s()*1.6;let e=this.balls.find(e=>!e.on);e&&(e.on=!0,e.assisted=!1,e.s=this.ava+1,e.x=(s()<.5?-1:1)*(1.6+s()*1.8),e.r=.8,e.hp=1,e.v=a+4.6,e.spin=0)}this.balls.forEach((r,c)=>{if(!r.on){this.chunks.setMatrixAt(40+c,u2);return}r.v=H(r.v,a+5.2,2,e),r.s+=r.v*e,r.r=Math.min(1.7,r.r+e*.3),r.spin+=r.v/r.r*e;let l=o.beside(n,z(r.s,0,n.len),r.x,c2);l.y=Math.max(l.y-.1,o.hf.height(l.x,l.z))+r.r*.8+Math.abs(Math.sin(r.s*.28))*.8,r.pos.copy(l);let u=t>.25&&this.lock===r;if(u&&(!this.finger&&!this.manualJet&&e>0&&(r.assisted=!0),r.hp-=e*2.1,l.x+=Math.sin(this.T*60)*.08),n2.compose(l,r2.setFromAxisAngle(a2.set(Math.cos(n.at(n.th,r.s)),0,Math.sin(n.at(n.th,r.s))),-r.spin),i2.setScalar(r.r*(u?1+.08*Math.sin(this.T*50):1))),this.chunks.setMatrixAt(40+c,n2),r.hp<=0||r.s>i+5){r.on=!1;let e=r.hp<=0;for(let e=0;e<14;e++)o.puffs.add(l.x,l.y,l.z,(s()-.5)*9,s()*6,(s()-.5)*9,{life:1.2,s0:.7,s1:3.2,a:.6,col:t2,buoy:-1.6});this.h.au.rock(e?.5:.9),e?(this.hits++,this.h.bonus(20,Math.min(8,this.hits)),this.h.buzz(30)):(o.shake=Math.max(o.shake,1.7),this.h.hurt(3,7),this.h.buzz([80,40,80]))}}),this.chunks.count=40+this.balls.length,this.chunks.instanceMatrix.needsUpdate=!0}slam(e,t){for(let n=0;n<40;n++)this.cloud.add(e.x+(Math.random()-.5)*5,e.y+Math.random()*4,e.z+(Math.random()-.5)*5,t.x*(6+Math.random()*12),Math.random()*2,t.z*(6+Math.random()*12),{life:2.4,s0:1.4,s1:4.6,a:.7,col:t2,drag:.9,buoy:-.1});this.cloud.mesh.visible=!0}boom=[];bang(e){if(this.fest-=e,(this.boomT-=e)>0||!this.boom.length)return;this.boomT=.2+Math.random()*.34;let t=this.boom[Math.random()*this.boom.length|0],n=t.x+(Math.random()-.5)*40,r=t.y+24+Math.random()*15,i=t.z+(Math.random()-.5)*40,a=[[.9,.05,.02],[.95,.34,.02],[.04,.62,.1],[.07,.18,.95],[.85,.06,.36]][Math.random()*5|0],o=this.w.ptc>.6?66:38,s=30+Math.random()*16,c=a[2]>.5?[.95,.5,.1]:[.9,.8,.5];this.w.puffs.add(n,r,i,0,0,0,{life:.4,s0:34,s1:56,a:.55,col:a,add:1,buoy:0});for(let e=0;e<o;e++){let t=e*2.39996,l=1-2*(e+.5)/o,u=Math.sqrt(1-l*l),d=e%4==0,f=d?s*.55:s;this.w.puffs.add(n,r,i,Math.cos(t)*u*f,l*f,Math.sin(t)*u*f,{life:1.7+Math.random()*.6,s0:8,s1:3,a:1,col:d?c:a,add:1,buoy:-4.5,drag:1.6})}this.h.au.burst(130,.6,1.1,.5,`lowpass`,.004,.8,45,.12),this.h.au.burst(2600,.7,.5,.1,`highpass`,.02,.5,0,.2)}},y2=9.81,b2=4.9,x2=new Float64Array(24),S2=new Float64Array(24),C2=class{path;facing=1;q=[];u=[];n=0;cars=[];cf=[];bc=[];roll=[];rv=[];reg=0;brake=0;sand=!1;whistle=0;hand=0;rev=1;injector=!1;P=8;bed=.62;W=.72;fresh=0;sandLeft=1;slip=0;drv=0;drvU=0;handHeat=0;brakeHeat=0;airFail=!1;popping=!1;blast=0;wet=0;drag=0;acc=0;jerk=0;impact=0;over=0;tune={boiler:0,brake:0,sand:0,diesel:!1};derail=!1;lowWater=!1;te=0;dist=0;burn=1;mercy=0;kick=0;bend=null;cog=0;snow=0;lim(e,t,n=!1){let r=ds(e.at(e.k,t)),i=this.bend;if(!n){for(let n of e.rack)if(t>n.a-2&&t<n.b)return Math.min(r,b2)}return i&&i.p===e&&t>i.a&&t<i.b?Math.min(r,i.v):r}onClank=null;pa=0;slackSign=[];setup(e,t,n,r=1){this.cars=e,this.n=e.length,this.path=t,this.facing=r,this.q=[];let i=0;e.forEach((t,a)=>{a&&(i+=(e[a-1].len+t.len)/2+.1),this.q.push(r*n-i)});let a=()=>e.map(()=>0);this.u=a(),this.cf=a(),this.bc=a(),this.roll=a(),this.rv=a(),this.slackSign=a(),this.reg=this.brake=this.hand=this.whistle=0,this.sand=this.injector=!1,this.slip=this.drvU=this.handHeat=this.brakeHeat=0,this.airFail=this.derail=this.lowWater=!1,this.acc=this.jerk=this.over=this.drag=this.snow=this.cog=this.pa=0,this.rev=1,this.brake=1,this.bc.fill(1),this.P=8.4,this.bed=.66,this.W=.74,this.fresh=0,this.sandLeft=1}get s(){return this.facing*this.q[0]}get v(){return this.u[0]}S(e=[]){e.length=this.q.length;for(let t=0;t<e.length;t++)e[t]=this.q[t]*this.facing;return e}get tail(){return this.facing*(this.q[this.n-1]-this.cars[this.n-1].len/2)}flipPath(e){let t=this.path.len,n=this.facing;this.q=this.q.map(e=>-n*(t-e*n)),this.facing=-n,this.path=e}swapPath(e){this.path=e}mu(){return .345-.108*this.wet+(this.sand&&this.sandLeft>0?.14:0)}coal(e=.2){this.bed=Math.min(1.12,this.bed+e),this.fresh=Math.min(1,this.fresh+.5)}airForce=new Float64Array(24);step(e){let t=Math.max(1,Math.ceil(e*240)),n=e/t,r=1-.3*this.wet+(this.sand&&this.sandLeft>0?.22:0),i=this.hand*(1.3+.16*this.mercy)*(1-this.handHeat*.82)*r;for(let e=0;e<this.n;e++)this.airForce[e]=this.airFail?0:this.bc[e]*1.12*(1+this.tune.brake*.16)*(1-this.brakeHeat*.45)*r;for(let e=0;e<t;e++)this.sub(n,i);this.slow(e)}sub(e,t){let{u:n,q:r,n:i,cars:a,path:o,facing:s}=this,c=this.tune.diesel,l=x2,u=S2,d=c?1:z(this.P/9.5,0,1.06),f=Math.abs(this.drvU),p=1+this.kick*z(1-f/11)*z(1-this.bc[0]*2),m=this.cog?1.75:1,h=(c?56e3:43e3)*p*m,g=(c?7.6:7.4+this.tune.boiler*.8)/m,_=this.reg*d*h*Math.min(1,g/Math.max(f,.1))*(c?1:z(1.08-f*.018,.3,1)),v=a[0].mass*1e3*y2*(c?1:.88),y=this.mu()*v*p*(this.cog?5:1),b=_;if(this.slip>.02||_>y){let t=this.sand&&this.sandLeft>0&&_<y*1.04;b=Math.min(_,y*(t?.85:.7)),this.slip=Math.max(0,this.slip+(_-y*.62-(t?y*.62:_<y*.76?y*.4:0))/5200*e),this.slip>9&&(this.slip=9),this.slip<=0&&(this.slip=0)}this.te=b;for(let e=0;e<i;e++){let i=z(s*r[e],0,o.n-1.001),c=i|0,d=i-c,f=V(o.g[c],o.g[c+1],d)*s,p=Math.abs(V(o.k[c],o.k[c+1],d)),m=a[e].mass*1e3,h=Math.sign(n[e])||0,g=-m*y2*f;e===0&&(g+=b*this.rev);let _=e<2?t:0,v=m*(y2*(.0042+.26*p)+.0011*n[e]*n[e]+this.airForce[e]+_+(e<3?this.drag:this.drag*.6)+this.snow+(this.cog&&Math.abs(n[e])>5.050000000000001?2.6*(Math.abs(n[e])-b2):0));Math.abs(n[e])>=.04&&(g-=h*v),l[e]=g,u[e]=v}for(let e=0;e<i-1;e++){let t=(a[e].len+a[e+1].len)/2+.1,i=r[e]-r[e+1]-t,o=.045,s=0,c=n[e]-n[e+1];i>o?s=Math.max(0,(i-o)*24e5+c*52e3):i<-.045&&(s=Math.min(0,(i+o)*24e5+c*52e3));let u=i>o?1:i<-.045?-1:0;u&&u!==this.slackSign[e]&&(Math.abs(c)>.05&&(this.impact=Math.max(this.impact,Math.abs(c)),this.onClank?.(Math.abs(c),e)),this.slackSign[e]=u),this.cf[e]=s,l[e]-=s,l[e+1]+=s}for(let e=0;e<i;e++)if(Math.abs(n[e])<.04){let t=u[e];Math.abs(l[e])<=t?(l[e]=0,n[e]*=.9):l[e]-=Math.sign(l[e])*t}for(let t=0;t<i;t++){let i=n[t];n[t]+=l[t]/(a[t].mass*1e3)*e,i*n[t]<0&&Math.abs(l[t])<a[t].mass*400&&(n[t]=0),r[t]+=n[t]*e}this.cog&&n[0]*s<0&&this.rev===s&&n.fill(0);let x=this.rev*this.slip+n[0];this.drvU=x,this.drv+=x/.42*e,this.dist+=n[0]*e}slow(e){let{u:t}=this,n=Math.abs(t[0]);{let e=this.s+this.facing*this.cars[0].len*.3;this.cog=0;for(let t of this.path.rack)if(e>t.a&&e<t.b){this.cog=1;break}}for(let t=0;t<this.n;t++)this.bc[t]=H(this.bc[t],this.brake,(this.brake>this.bc[t]?2.2:1.7)/(1+t*.16),e);let r=Math.abs(this.drvU);this.blast=this.reg*z(r/6+.12);let i=Math.min(1,this.bed)*(.32+.75*this.blast)*(1-.45*this.fresh)*(1+this.tune.boiler*.16)*(this.bed>1.02?.72:1);if(!this.tune.diesel){this.bed=Math.max(.04,this.bed-e*this.burn*(.0034+.0088*this.blast)*(1-this.tune.boiler*.1)),this.fresh=Math.max(0,this.fresh-e*.3);let t=this.reg*(r*.031+.02)*(.45+.55*this.P/10);this.P+=e*(i*.42*z((13-this.P)/4)-t-this.whistle*.05-(this.injector?.11:0)-.012),this.popping=this.popping?this.P>10.6:this.P>11.2,this.popping&&(this.P-=e*.5),this.P=z(this.P,0,12),this.W=z(this.W-e*(t*.016+3e-4)+(this.injector?e*.055:0),0,1),this.lowWater=this.W<.1,this.lowWater&&(this.P-=e*.35)}this.sandLeft=this.sand?Math.max(0,this.sandLeft-e*.0165/(1+this.tune.sand*.8)):Math.min(1,this.sandLeft+e*.003),this.handHeat=z(this.handHeat+e*(this.hand*z(n/14)*.27-(1-this.hand)*.24-.03)),this.brakeHeat=z(this.brakeHeat+e*((this.airFail?0:this.brake*n/14*.035)-.02));let a=(t[0]-this.pa)/Math.max(e,.001);this.pa=t[0];let o=this.acc;this.acc=H(this.acc,a,6,e),this.jerk=Math.abs(this.acc-o)/Math.max(e,.001),this.impact=Math.max(0,this.impact-e*2),this.over=0;for(let n=0;n<this.n;n++){let r=this.facing*this.q[n],i=this.path.at(this.path.k,r)*this.facing,a=ds(i),o=this.bend,s=o&&o.p===this.path&&r>o.a&&r<o.b?Math.min(a,o.v):a,c=s<a-.01,l=c?Math.sign(i)*(t[n]/s)**2:i*t[n]*t[n]/1.75,u=Math.abs(l);this.over=Math.max(this.over,Math.abs(t[n])/s);let d=Math.sign(l)*(.022*Math.min(u,1)+(u>1.12?Math.min(c?.2:9,(u-1.12)*.34):0));this.rv[n]+=((d-this.roll[n])*14-this.rv[n]*4.2)*e,this.roll[n]+=this.rv[n]*e,Math.abs(this.roll[n])>.36&&(this.derail=!0)}}},w2=(e,t)=>e===ns||e===wo&&t<vo?[yo,yo.len-t]:e===So[5]?[U,U.len-t]:e===So[6]?[Eo,Eo.len-t]:e===xo?w2(cs,cs.len-t):e===cs&&t<400?[yo,yo.len-400+t]:[e,t],T2=[{name:`湖畔高架橋`,p:as,s:as.len-655,alt:0},{name:`調車場`,p:U,s:952,alt:0},{name:`鋸木場`,p:as,s:as.len-1500,alt:0},{name:`迴環場`,p:as,s:1720,alt:0},{name:`調度二`,p:cs,s:630,alt:0},{name:`調度三`,p:cs,s:910,alt:0},{name:`斷橋`,p:as,s:as.len-682,alt:0},{name:`救援線`,p:as,s:as.len-880,alt:0},...ls.map(e=>({name:e.name,p:So[e.path],s:(e.a+e.b)/2,alt:bo(So[e.path].at(So[e.path].y,e.stop))})),{name:`避難側線`,p:wo,s:vo+70,alt:0}],E2=[[U,2010,2800,`螺旋線`,1],[U,3352,3444,`霧杉隧道`,-1],[Eo,0,477,`之字形折返`,1],[yo,1435,1655,`巨檜隧道`,1],[yo,1735,1895,`雲門棧橋`,-1],[cs,642,716,`白嶺橋`,1],[cs,1238,1572,`齒軌`,1],[cs,1800,2372,`穿雲隧道`,-1]];function e4(e,t){if(e===wo&&t>vo)return`避難側線`;let[n,r]=w2(e,t),i=ls.find(e=>So[e.path]===n&&r>e.a-25&&r<e.b+25);if(i)return i.name+`站`;if(n===U&&r>os-20||n===Eo||n===yo&&r<130)return`之字形折返`;let a=E2.find(e=>e[0]===n&&r>e[1]&&r<e[2]);if(a)return a[3];let o=ls.find(e=>So[e.path]===n&&e.a>r||n===U&&So[e.path]===yo||n===yo&&So[e.path]===cs),s=[...ls].reverse().find(e=>So[e.path]===n&&e.b<r||n===yo&&So[e.path]===U||n===cs&&So[e.path]===yo);return o&&s?`${s.name}—${o.name}`:(o??s).name}var t4=class{hf;img=null;pre=new Map;constructor(e){this.hf=e}uv(e,t){let n=e.pos(z(t,0,e.len),{x:0,y:0,z:0});return[-n.z-lo,n.x-wa]}relief(){return this.img??this.set(ts(Ca(this.hf())))}set(e){let t=document.createElement(`canvas`);return t.width=no,t.height=600,t.getContext(`2d`).putImageData(new ImageData(e,no,600),0,0),this.img=t}cached(e,t,n,r=6,i=this.pre){let a=So.indexOf(e)+`_`+t+`_`+n+`_`+r,o=i.get(a);if(!o){o=new Path2D;for(let i=t;;i=Math.min(n,i+r)){let t=this.uv(e,i);if(o.lineTo(t[0],t[1]),i>=n)break}i.set(a,o)}return o}tracks=[];prepareRails(){if(!this.tracks.length)for(let[e,t]of[[U,0],[Eo,0],[yo,0],[cs,400],[wo,vo]])this.tracks.push(this.cached(e,t,e.len,5)),this.cached(e,t,e.len)}rails(e,t,n,r,i,a){e.lineJoin=e.lineCap=`round`,e.save(),e.setTransform(t,0,0,t,n,r);for(let[n,r,o]of[[`#2b2118`,i,[]],[`#efe3c4`,i*.5,[5*a/t,5*a/t]]]){e.strokeStyle=n,e.lineWidth=r/t,e.setLineDash(o),e.lineCap=o.length?`butt`:`round`;for(let t of this.tracks)e.stroke(t)}e.restore()}tripPaths=new Map;tripAt=NaN;trip(e,t,n,r,i,a){t.s!==this.tripAt&&(this.tripAt=t.s,this.tripPaths.clear()),e.save(),e.setTransform(n,0,0,n,r,i);let o=(t,r,i)=>{e.strokeStyle=r,e.lineWidth=a*1.55/n,e.stroke(t),e.strokeStyle=i,e.lineWidth=a/n,e.stroke(t)};t.legs.forEach((e,n)=>{let r=n<t.leg?e.b:n>t.leg?e.a:z(t.p===e.p?t.s:e.a,e.a,e.b);r<e.b&&o(this.cached(e.p,r,e.b,5,this.tripPaths),`#5a3208`,`#ffd467`),r>e.a&&o(this.cached(e.p,e.a,r,5,this.tripPaths),`#4c1206`,`#ee6327`)}),e.restore()}train(e,t,n,r,i){e.save(),e.translate(t,n),e.fillStyle=`rgba(200,40,20,.24)`,e.beginPath(),e.arc(0,0,i*1.9,0,7),e.fill(),e.rotate(r),e.lineWidth=i*.24,e.strokeStyle=`#fff6df`,e.lineJoin=`round`,e.fillStyle=`#c62f1c`,e.beginPath(),e.moveTo(i*1.35,0),e.lineTo(i*.7,i*.62),e.lineTo(-i*1.15,i*.62),e.lineTo(-i*1.15,-i*.62),e.lineTo(i*.7,-i*.62),e.closePath(),e.stroke(),e.fill(),e.fillStyle=`#1c1a18`,e.beginPath(),e.arc(i*.48,0,i*.27,0,7),e.fill(),e.fillStyle=`#ffd98a`,e.fillRect(-i*.92,-i*.4,i*.55,i*.8),e.restore()}head(e){let t=this.uv(e.p,e.s-6),n=this.uv(e.p,e.s+6);return Math.atan2(n[1]-t[1],n[0]-t[0])}tag(e,t,n,r,i,a={}){e.font=`${a.b??700} ${i}px "Noto Serif TC","PMingLiU",serif`;let o=e.measureText(t).width;a.bg?(e.fillStyle=a.bg,e.beginPath(),e.roundRect(n-o/2-i*.4,r-i*.72,o+i*.8,i*1.44,i*.3),e.fill()):(e.lineWidth=i*.26,e.strokeStyle=`rgba(247,240,218,.86)`,e.lineJoin=`round`,e.textAlign=`center`,e.textBaseline=`middle`,e.strokeText(t,n,r)),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=a.fg??`#2b2118`,e.fillText(t,n,r+i*.04)}bk=``;k=0;base(e,t,n){let r=n+t.next+t.leg;for(let e of t.legs)r+=`|`+e.a+e.b;for(let e of t.haz)r+=`,`+e.s;if(r===this.bk)return;this.bk=r;let i=this.k=n/720,a=i*1.4,o=Math.round(eo*a),s=Math.round(xa*a);(e.width!==o||e.height!==s)&&(e.width=o,e.height=s,e.style.width=eo*i+`px`,e.style.height=xa*i+`px`);let c=e.getContext(`2d`);c.setTransform(1,0,0,1,0,0),c.drawImage(this.relief(),0,0,o,s),c.lineJoin=c.lineCap=`round`,c.setTransform(a,0,0,a,0,0);let l=(e,t,n)=>{c.strokeStyle=t,c.lineWidth=n*1.4/a,c.stroke(e)};for(let[e,t]of[[U,0],[Eo,0],[yo,0],[cs,400],[wo,vo]]){let n=this.cached(e,t,e.len);l(n,`#2b2118`,4),l(n,`#e6d8b4`,1.7)}t.legs.forEach((e,n)=>{let r=this.cached(e.p,e.a,e.b);l(r,n<t.leg?`#4c1206`:`#5a3208`,5.4),l(r,n<t.leg?`#ee6327`:`#ffd467`,3.4)}),c.setTransform(1,0,0,1,0,0);for(let e of t.haz){let t=this.uv(e.p,e.s),n=t[0]*a,r=t[1]*a;c.fillStyle=`#f7cf3c`,c.strokeStyle=`#2b2118`,c.lineWidth=1.68,c.beginPath(),c.moveTo(n,r-7),c.lineTo(n+7,r+5.25),c.lineTo(n-7,r+5.25),c.closePath(),c.fill(),c.stroke()}for(let e of T2){if(!e.alt&&e.name!==t.next)continue;let n=this.uv(e.p,e.s),r=n[0]*a,i=n[1]*a,o=e.name===t.next;c.fillStyle=o?`#c62f1c`:`#fff6df`,c.strokeStyle=`#2b2118`,c.lineWidth=1.6*1.4,c.beginPath(),c.arc(r,i,6.16,0,7),c.fill(),c.stroke();let s=e.name===`溪橋`&&(t.next===`斷橋`||t.next===`救援線`)||e.name===`石坎`&&t.next===`鋸木場`;this.tag(c,e.name,r,i+(s?16:o&&!e.alt?-16:-11)*1.4,11.5*1.4)}}mp={x:0,y:0,a:0,on:!1,ax:0,ay:0,aa:0,at:``,tx:0,ty:0};pose(e,t,n){let r=this.mp,i=this.k,a=this.uv(e.p,e.s),o=n*.42;r.x=z(t/2-a[0]*i,t-eo*i,0),r.y=z(o-a[1]*i,n-xa*i,0),r.tx=a[0]*i+r.x-t/2,r.ty=a[1]*i+r.y-o,r.a=this.head(e),r.at=e4(e.p,e.s),r.on=!1;let s=T2.find(t=>t.name===e.next);if(!s)return r;let c=this.uv(s.p,s.s),l=c[0]*i+r.x,u=c[1]*i+r.y;if(l>8&&u>8&&l<t-8&&u<n*.82)return r;let d=Math.atan2(c[1]-a[1],c[0]-a[0]),f=Math.min((t/2-9)/Math.max(.01,Math.abs(Math.cos(d))),(o-9)/Math.max(.01,Math.abs(Math.sin(d))));return r.on=!0,r.ax=t/2+Math.cos(d)*f,r.ay=o+Math.sin(d)*f,r.aa=d,r}ring=null;big(e,t,n,r,i=[]){this.ring=null;let a=e.getContext(`2d`),o=e.width,s=e.height,c=Math.min(2,devicePixelRatio||1),l=Math.max(o/eo,s/xa),u=this.uv(t.p,t.s),d=V(l,o/1500,n),f=[eo/2,1200],p=z(V(f[0],u[0],n)-r[0],o/2/d,eo-o/2/d),m=z(V(f[1],u[1],n)-r[1],s/2/d,xa-s/2/d),h=o/2-p*d,g=s/2-m*d;a.setTransform(1,0,0,1,0,0),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality=`high`,a.drawImage(this.relief(),h,g,eo*d,xa*d);let _=V(5,8,n)*c;this.rails(a,d,h,g,_,c),this.trip(a,t,d,h,g,_*.8);let v=V(12.5,15,n)*c,y=i.map(e=>e.map(e=>e*c)),b=(e,t,n,r)=>!y.some(i=>Math.abs(i[0]-e)<(i[2]+n)/2&&Math.abs(i[1]-t)<(i[3]+r)/2),x=(e,t,n,r,i,l)=>{a.font=`700 ${r}px "Noto Serif TC",serif`;let u=a.measureText(e).width+r*.9,d=r*1.5;for(let[f,p]of[[0,l],[0,-l],[u/2+r,0],[-u/2-r,0],[u/2,l],[-u/2,l],[u/2,-l],[-u/2,-l],[0,l*1.9],[0,-l*1.9]]){let m=t+f,h=n+p;if(!(m-u/2<4*c||m+u/2>o-4*c||h<d||h>s-d*.6||!b(m,h,u,d))){y.push([m,h,u,d]),Math.hypot(f,p)>l*1.2&&(a.strokeStyle=`rgba(43,33,24,.7)`,a.lineWidth=1.2*c,a.beginPath(),a.moveTo(t,n),a.lineTo(m,h),a.stroke()),this.tag(a,e,m,h,r,i);return}}},S=[u[0]*d+h,u[1]*d+g];y.push([S[0],S[1],34*c,30*c]);let C=T2.filter(e=>e.alt||e.name===t.next).map(e=>{let t=this.uv(e.p,e.s);return{s:e,u:t[0]*d+h,v:t[1]*d+g}});for(let e of C)y.push([e.u,e.v,16*c,16*c]);for(let e of t.haz){let t=this.uv(e.p,e.s),n=t[0]*d+h,r=t[1]*d+g,i=7*c;a.fillStyle=`#f7cf3c`,a.strokeStyle=`#2b2118`,a.lineWidth=1.5*c,a.beginPath(),a.moveTo(n,r-i),a.lineTo(n+i,r+i*.75),a.lineTo(n-i,r+i*.75),a.closePath(),a.fill(),a.stroke()}x(`你在這裡`,S[0],S[1],v*1.12,{bg:`#c62f1c`,fg:`#fff6df`},-27*c);for(let e of C){let n=e.s.name===t.next;n&&(this.ring=[e.u,e.v]),a.fillStyle=n?`#c62f1c`:`#fff6df`,a.strokeStyle=`#2b2118`,a.lineWidth=2.2*c,a.beginPath(),a.arc(e.u,e.v,6.5*c,0,7),a.fill(),a.stroke(),e.u>0&&e.u<o&&e.v>0&&e.v<s&&x(`${e.s.name}`,e.u,e.v,v,n?{bg:`#fff1cf`,fg:`#a3210f`}:{bg:`rgba(255,248,228,.9)`},20*c)}if(n>.5)for(let[e,t,n,r,i]of E2){let a=this.uv(e,(t+n)/2),l=a[0]*d+h,u=a[1]*d+g;l>0&&l<o&&u>0&&u<s&&x(r,l,u,v*.92,{fg:`#4a3a22`},17*c*i)}this.train(a,S[0],S[1],this.head(t),V(10,13,n)*c);let w=o-34*c,T=96*c;return a.save(),a.translate(w,T),a.fillStyle=`#2b2118`,a.beginPath(),a.moveTo(17*c,0),a.lineTo(-9*c,9*c),a.lineTo(-3*c,0),a.lineTo(-9*c,-9*c),a.closePath(),a.fill(),a.restore(),this.tag(a,`北`,w-20*c,T,14*c),1/d}},n4=[[212,-4.8,3],[330,4.8,2],[585,-4.7,3],[930,4.8,3],[1330,-4.8,2]],r4=[[262,-13,2],[486,14,3],[1010,-14,3],[1240,13,2]],i4=[646,688],a4=7.2,o4=class{w;spots=[];on=!1;bike=null;way;n=0;constructor(e){this.w=e;let t=(t,n)=>{let r=e.at(U,t,n);return r.y=e.hf.height(r.x,r.z),r},n=(e,n,r)=>this.spots.push({c:t(e,n),g:[],kids:[],cows:[],on:!1,joy:0,done:!1,make:r});n4.forEach(([e,r,i],a)=>n(e,r,n=>{let o=mo(e);for(let s=0;s<i;s++){let i=new yv((a+s)%3),c=t(e+s*1.15+o()*.5,r+(o()-.5)*1.1),l=.6+o()*.16;i.g.scale.setScalar(l),i.rig.b.head.scale.setScalar(1.32),i.g.position.copy(c),i.rig.slow=!0,n.kids.push({p:i,y:c.y,ph:o()*6}),n.g.push(i.g)}})),r4.forEach(([r,i,a])=>n(r,i,n=>{let o=mo(r),s=(t,n)=>e.hf.height(t,n);for(let e=0;e<a;e++){let c=new vv(`buffalo`,s),l=t(r+e*4.2+o()*2,i+Math.sign(i)*o()*5);if(c.rig.slow=!0,c.x=l.x,c.z=l.z,c.dir=o()*6.28,c.t=o()*9,e===a-1&&c.g.scale.setScalar(.62),n.cows.push(c),n.g.push(c.g),e===0){let e=pv(`egret`);e.position.set(0,1.42,.12),e.rotation.y=.6,c.g.add(e)}}}))}path(){if(this.way)return;let e=new K,t=this.w,n=e.buf(`plaster`),r=new M,i=-1;for(let e=520;e<=742;e+=2){let a=n.p.length/3;for(let i of[-.75,.75])r.copy(t.at(U,e,a4+i)),r.y=this.y(e)+.05,n.p.push(r.x,r.y,r.z),n.n.push(0,1,0),n.u.push(i,e*.3),n.c.push(.3,.24,.17);i>=0&&!(e>i4[0]+2&&e<=i4[1])&&n.i.push(i,i+1,a,i+1,a+1,a),i=a}for(let n=i4[0];n<i4[1];n+=1){let r=t.at(U,n,a4),i=this.y(n);e.at(r.x,i,r.z,()=>{let a=.8+n*37%10*.03;e.tint(.62*a,.46*a,.32*a);for(let t of[0,.5])e.box(`wood`,0,0,t,1.9,.07,.44,0);e.tint(.42,.3,.21);for(let t of[-.92,.92])e.box(`wood`,t,.95,.25,.07,.07,1.04,0),e.box(`wood`,t,.55,.25,.05,.06,1.04,0),(n-i4[0])%2==0&&e.box(`wood`,t,.45,0,.08,1.02,.08,0),e.box(`timber`,t*.8,-.16,.25,.16,.24,1.04,0);if((n-i4[0])%7==3){let n=i-t.hf.height(r.x,r.z)+.6;for(let t of[-.75,.75])e.box(`timber`,t,-n/2-.2,0,.2,n,.2,0)}},-U.at(U.th,n))}this.way=e.build(t.tr.M),this.way.visible=!1,t.sc.add(this.way)}y(e){let t=e=>{let t=this.w.at(U,e,a4);return this.w.hf.height(t.x,t.z)};return e<i4[0]||e>i4[1]?t(e):V(t(i4[0]),t(i4[1]),(e-i4[0])/(i4[1]-i4[0]))+Math.sin((e-i4[0])/(i4[1]-i4[0])*Math.PI)*.5}rider(){if(this.bike)return;let e=new K,t=(e,t)=>new yr(e,t,6,26).rotateY(Math.PI/2),n=this.w.tr.M,r=new K;r.tint(.05),r.add(`iron`,t(.335,.02)),r.tint(.6),r.add(`iron`,t(.315,.008)),r.cylX(`iron`,0,0,0,.03,.1,8);for(let e=0;e<8;e++){let t=e/8*Math.PI*2;r.beam(`iron`,new M(0,0,0),new M(0,Math.sin(t)*.31,Math.cos(t)*.31),.005,.005)}e.tint(.1,.24,.16);for(let t of[[[0,.34,-.02],[0,.82,.12]],[[0,.78,.1],[0,.86,-.42]],[[0,.34,-.02],[0,.78,-.42]],[[0,.34,-.02],[0,.335,.5]],[[0,.76,.1],[0,.335,.5]],[[0,.98,-.4],[0,.335,-.58]]])e.pipe(`paint`,t,.018,6,!1);e.tint(.06),e.box(`paint`,0,.92,.15,.15,.06,.26,.02),e.cylY(`iron`,0,.86,.13,.013,.12,6),e.tint(.5),e.pipe(`iron`,[[-.27,1.03,-.3],[-.1,1.05,-.4],[.1,1.05,-.4],[.27,1.03,-.3]],.012,6),e.tint(.55,.4,.24),e.box(`wood`,0,.74,.52,.32,.2,.36,.02),e.tint(.3),e.box(`iron`,0,.63,.5,.14,.015,.42,0);let i=new m,a=e.build(n),o=r.build(n),s=o.clone();o.position.set(0,.335,-.58),s.position.set(0,.335,.5);let c=new yv(3);c.g.scale.setScalar(1),c.ride=0,i.add(a,o,s,c.g),i.visible=!1,this.w.sc.add(i),this.bike={g:i,w:[o,s],p:c,s:0,v:0,on:!1}}set(e){this.clear(),this.on=e;for(let e of this.spots)e.done=!1,e.joy=0;e&&(this.path(),this.rider()),this.way&&(this.way.visible=!0),this.bike&&(this.bike.on=!1,this.bike.g.visible=!1,this.bike.s=0)}clear(){for(let e of this.spots)this.drop(e);this.on=!1,this.bike&&(this.bike.g.visible=!1)}drop(e){if(e.on){e.on=!1;for(let t of e.g)this.w.sc.remove(t),t.traverse(e=>{e.isSkinnedMesh&&e.skeleton.dispose()});e.g=[],e.kids=[],e.cows=[]}}prepareStart(){let e=this.w.at(U,128,0),t=[];for(let n of this.spots)if(es(n.c.x-e.x,n.c.z-e.z)<155){n.g.length||n.make(n);for(let e of n.cows)e.update(0);t.push(...n.g)}return t}sample(){return[new vv(`buffalo`,()=>0).g,pv(`egret`)]}update(e,t,n,r,i){if(!this.on)return;let a=this.w.train.loco.m.elements,o=a[12],s=a[14],c=!0;this.n++;for(let n of this.spots){let r=es(n.c.x-o,n.c.z-s);if(!n.on){if(r<135&&c&&fv(`buffalo`)){c=!1,n.on=!0,n.g.length||n.make(n);for(let e of n.g)this.w.sc.add(e)}continue}if(r>170){this.drop(n);continue}t>.3&&r<110&&!n.done&&n.kids.length&&(n.done=!0,n.joy=5,i()),n.joy=Math.max(0,n.joy-e);let a=r>75?4:r>36?2:1;if((this.n+this.spots.indexOf(n))%a)continue;let l=e*a;for(let e of n.kids){let t=e.p.g,i=Math.atan2(o-t.position.x,-(s-t.position.z))-e.p.dir;e.p.dir+=z(Math.atan2(Math.sin(i),Math.cos(i)),-3*l,3*l),e.p.wantWave=+(r<95);let a=n.joy>0?1:r<45?.45:0;e.ph+=l*7.5,t.position.y=H(t.position.y,e.y+Math.max(0,Math.sin(e.ph))*.2*a,18,l),e.p.update(l)}for(let e of n.cows)e.update(l)}let l=this.bike;if(!l||(r&&!l.on&&l.s===0&&n>500&&n<590&&(l.on=!0,l.s=n+98,l.v=4),!l.on))return;if(l.v=H(l.v,l.s>728?0:4.3,1.2,e),l.s+=l.v*e,Math.abs(l.s-n)>260){l.on=!1,l.g.visible=!1;return}l.g.visible=!0;let u=this.w.at(U,l.s,a4);l.g.position.set(u.x,this.y(l.s)+.06,u.z);let d=this.y(l.s+.5),f=this.y(l.s-.5);l.g.rotation.set(Math.atan2(d-f,1),-U.at(U.th,l.s),0,`YXZ`);for(let t of l.w)t.rotation.x-=l.v/.335*e;l.p.ride=(l.p.ride??0)-l.v/.335*.42*e,l.p.wantWave=+(Math.abs(l.s-n)<16),l.p.update(e)}},s4={},c4={cedar:[.3,.079,.026],amber:[.72,.235,.021],green:[.022,.085,.058],navy:[.018,.045,.15],red:[.27,.022,.016],plum:[.1,.022,.062],cream:[.62,.5,.3],night:[.016,.017,.021]},l4={three:[392,493.9,587.3,784],low:[261.6,329.6,392,523.3],twin:[523.3,659.3,784,1046.5],old:[349.2,415.3,523.3,698.5]},u4=e=>Object.values(e.days).reduce((e,t)=>e+t.filter(e=>e>0).length,0),d4=e=>Object.values(e.town).reduce((e,t)=>e+y(t),0),f4=e=>t=>t.got.includes(e),p4=e=>t=>u4(t)>=e,m4=e=>t=>d4(t)>=e,h4=[{id:`green`,kind:`paint`,name:`林務綠`,ok:()=>!0},{id:`navy`,kind:`paint`,name:`海軍藍`,ok:p4(3),need:[`stamp`,3]},{id:`red`,kind:`paint`,name:`朱砂紅`,ok:p4(9),need:[`stamp`,9]},{id:`cream`,kind:`paint`,name:`米麩黃`,ok:m4(8),need:[`town`,8]},{id:`plum`,kind:`paint`,name:`梅子紫`,ok:p4(21),need:[`stamp`,21]},{id:`amber`,kind:`paint`,name:`救援橙`,ok:e=>!!e.stars.r2,need:[`map`]},{id:`cedar`,kind:`paint`,name:`紅檜棕`,ok:e=>!!e.stars.t2,need:[`map`]},{id:`night`,kind:`paint`,name:`夜行黑`,ok:p4(45),need:[`stamp`,45]},{id:`three`,kind:`horn`,name:`三音汽笛`,ok:()=>!0},{id:`low`,kind:`horn`,name:`低音汽笛`,ok:p4(6),need:[`stamp`,6]},{id:`old`,kind:`horn`,name:`老調汽笛`,ok:m4(5),need:[`town`,5]},{id:`twin`,kind:`horn`,name:`高音汽笛`,ok:m4(14),need:[`town`,14]},{id:`coach`,kind:`car`,name:`檜木客車`,ok:()=>!0,show:`coach`},{id:`med`,kind:`car`,name:`醫藥急件車`,ok:e=>!!e.stars.m3,show:`med`,need:[`map`]},{id:`mail`,kind:`car`,name:`郵便車`,ok:f4(`mail`),show:`mail`,need:[`day`]},{id:`log`,kind:`car`,name:`運木車`,ok:f4(`log`),show:`log1`,need:[`day`]},{id:`clear`,kind:`car`,name:`除障車`,ok:f4(`clear`),show:`work`,need:[`day`]},{id:`view`,kind:`car`,name:`雲海觀景車`,ok:e=>e.up.view>0,show:`view`,need:[`tools`]},{id:`market`,kind:`car`,name:`市集車`,ok:f4(`market`),show:`market`,need:[`day`]},{id:`plow`,kind:`car`,name:`雪犁號`,ok:f4(`plow`),show:`plow`,need:[`flake`]},{id:`diesel`,kind:`car`,name:`山嵐號`,ok:e=>e.up.diesel>0,show:`diesel`,need:[`tools`]}],g4=e=>h4.filter(t=>t.ok(e)).map(e=>e.id),_4=[[1,0],[2,0,1],[0,2,1,2]],v4=Object.create(null),y4=(e=0,t=0,n=0)=>new M(e,t,n),b4=3.6,x4={shifted:[`貨索鬆脫`,[`brake`,`sand`]],hit:[`撞飛了`,[`brake`]],escaped:[`車廂溜走了`,[`fast`]],edge:[`越過停車線`,[`brake`]],derail:[`出軌了`,[`brake`]],rock:[`撞上落石`,[`brake`]],signal:[`闖了紅燈`,[`brake`,`horn`]],back:[`一路倒滑`,[`brake`,`fast`]],buffer:[`撞上擋車器`,[`brake`]],runaway:[`衝過側線`,[`horn`]],missed:[`過站不停`,[`brake`]],tree:[`撞上倒木`,[`brake`]],cargo:[`木頭滾光了`,[`brake`]],snow:[`被雪追上了`,[`flake`]]},S4={loco:[180,320,520],coach:[150,260,420],boiler:[240,420],brake:[220,380],sand:[160,280],view:[600],diesel:[900],rotor:[280,520]},C4={boiler:[-.45,1.75,-1.1,4.6],brake:[-.75,.55,-.3,4.4],sand:[0,2.36,-1.62,4.2],rotor:[0,1.6,-4.3,5.6]},w4={boiler:[`steam`,.16],brake:[`brake`,.16],sand:[`sand`,.8],view:[`coin`,.15],rotor:[`fan`,.24]},T4=[.72,.5,.26,.05],E4={loco:[0,1.7,-2.4,0,1.7,1,2.6],coach:[0,1.7,-2.6,0,1.7,2.6,2.7],view:[0,1.7,-2.6,0,1.7,2.6,2.7],diesel:[0,1.7,-2.4,0,1.7,2.4,2.6],boiler:[0,1.75,-2.8,0,1.75,.8,.95],brake:[0,.42,-2.2,0,.42,1.8,1],sand:[0,2.3,-1.62,0,2.5,-1.62,.55],rotor:[-.5,1.3,-4.4,.5,1.3,-4.4,1.9]},e3=[[`loco`,`老樟號`],[`coach`,`客車`],[`boiler`,`鍋爐`],[`brake`,`煞車`],[`sand`,`砂箱`],[`view`,`觀景車`],[`diesel`,`山嵐號`],[`rotor`,`雪犁號`]],t3=new WeakSet,n3=class{w;ui;au;st=`title`;sim=new C2;save=fa();m=cn[0];i=0;clk=0;sc=[100,100,0,0,0,0];earn=0;ev=[];dwell=0;dw=null;sw=0;walkers=[];folk=[];windows=[];spawned=new Set;T=0;legs=[];leg=0;prof;base=[];get auto(){return t3.has(this)}set auto(e){e?(d(),t3.add(this)):t3.delete(this)}fast=!1;talkQ=[];talkT=0;said=new Map;failT=0;failWhy=``;still=0;joint=0;hudN=0;redo=!1;falls2=0;crawl=0;bolt=6;night=0;nightT=0;birds=1;bugs=0;bolts=0;wetT=0;sel=`loco`;flash=0;oppS=0;oppV=0;oppOn=!1;slick=!1;pushing=!1;coalT=0;backS=0;rows=[];resultT=-1;starN=0;titleT=0;log=[];onExit=()=>{};saw=null;armT=0;bags=[0,0];clr=[];falls=[];pickCar=0;mail=[];snow;snowRun=null;snowM=null;at0={p:U,s:128};cruise=0;numb=0;snowDrag=0;cogN=0;side;sig;rockM;crates=[];flag;eve;fog;timber;rumbleDelay=0;constructor(e,t,n){this.w=e,this.ui=t,this.au=n,this.snow=new v2(e,{bonus:(e,t)=>this.bonus(e,t),buzz:e=>this.ui.buzz(e),au:this.au,hurt:(e,t)=>{this.sc[0]-=e,this.sc[1]-=t,this.cruise&&(this.numb=1.7)},made:e=>{this.save.figs.includes(e)||(this.save.figs.push(e),N(this.save))},kept:e=>this.save.figs.includes(e)}),this.side=new o4(e),this.sig=e.tr.addSignal(U,3010,-1);{let t=new mt(1,3),n=t.attributes.position,r=t.attributes.uv,i=y4();for(let e=0;e<n.count;e++){i.fromBufferAttribute(n,e);let t=1+.3*go(i.x*1.3+5,i.y*1.3+i.z*1.7)+.1*go(i.x*3.7,i.z*3.7+i.y*3);n.setXYZ(e,i.x*t*1.12,i.y*t*.84,i.z*t),r.setXY(e,i.x*.5+i.y*.3,i.z*.5-i.y*.3)}t.computeVertexNormals(),this.rockM=new Te(t,ng({map:`rock`,rough:1,n:1.4,color:0xb0a698}),10),this.rockM.castShadow=this.rockM.receiveShadow=!0,this.rockM.customDepthMaterial=Cp,this.rockM.frustumCulled=!1,this.rockM.visible=!1,e.sc.add(this.rockM)}let r=[ng({map:`wood`,rough:.8,color:0xc9a878}),function(e,t){return mh(new se({map:__(t.w,t.h,n=>{n.fillStyle=t.bg,n.fillRect(0,0,t.w,t.h),n.fillStyle=t.fg,n.font=t.font,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,t.w/2,t.h/2+4)}),roughness:.55}),`text`)}(`急件`,{bg:`#e9dfc6`,fg:`#a01d10`,w:256,h:192,font:`800 96px "Noto Sans TC","Microsoft JhengHei",sans-serif`})];for(let e=0;e<4;e++){let e=new I(new st(.44,.32,.32),[r[0],r[0],r[0],r[0],r[1],r[1]]);e.castShadow=!0,this.crates.push(e)}this.flag=new I(new dn(.55,.4,6,3).translate(.3,.1,0),mh(new se({color:952901,side:2,roughness:.9}),`flag`));let i=this.ui;i.onAny=()=>{this.skip(),(this.au.ctx?.state!==`running`||this.au.deaf)&&this.au.start()},this.bindActions(),i.onPause=()=>this.pause(),i.stopped=()=>Math.abs(this.sim.v)<.3,i.onNotch=()=>this.au.ratchet(),i.onDrag=(e,t)=>{this.saw?.on?this.sawMove(e):(this.st===`title`||this.st===`shop`||this.st===`garage`)&&(this.orbit-=e/us*3)},this.sim.onClank=(e,t)=>{this.st===`drive`&&(this.au.clank(e*(t?.6:1)),e>.3&&(this.w.shake=Math.max(this.w.shake,e*1.4),this.sc[0]-=(this.launch>0||this.roll<15?.2:1)*Math.min(3,Math.max(0,e-.45)*5),this.m.job===`log`&&this.spill(Math.max(0,e-.5)*7)))},e.onChuff=(t,n)=>{t>.02&&this.au.chuff(t,n,Math.abs(this.sim.v),e.inTunnel),this.w.mode<2&&t>.3&&(this.w.shake=Math.max(this.w.shake,t*.25)),this.launch>0&&t>.02&&(this.w.shake=Math.max(this.w.shake,.34),this.ui.buzz(14),this.fast||this.au.chuff(Math.max(.55,t),n+1,0,e.inTunnel))};let a=this.save.set;this.au.vol={music:a.music,sfx:a.sfx,voice:a.voice},e.mode=2,e.onAuto=t=>{a.qa={s:t,k:xn(),h:+!!e.half},N(this.save)},this.style(),this.town(),this.stage()}bindActions(){Ce.on=()=>this.ui.warnSave(),Ce.clear=()=>this.ui.saved();let e=this.ui;e.free=()=>this.st===`drive`&&!this.guide.intro&&!e.frozen&&!this.failWhy&&!this.lockedLever(),e.onLever=(e,t)=>this.lever(e,t),e.onSignal=e=>this.signalTap(e),e.onAct=()=>{this.auto?this.armT=1.15:this.guide.action&&this.operate(!0)},e.onHelp=()=>this.assistStep(),e.onTarget=()=>this.operate(!0)}orbit=0;style(){let e=c4[this.save.paint]??c4.green;R.uLiv.value.setRGB(e[0],e[1],e[2]),this.au.horn(l4[this.save.horn]??l4.three)}hot=!1;busy=!1;quick=!1;rush=!1;onBroken=()=>{};first(e){return e.id===`m1`&&this.at0.p===U&&!this.half(e)}async prepareScene(){for(;this.snowRun;)this.snowRun.next().done?this.snowRun=null:await _o()}road;ready(e){return this.first(e)?Promise.resolve():this.prepareRoad()}prepareRoad(){return this.road??=this.extend()}async extend(){let e=()=>this.rush?_o():new Promise(e=>requestAnimationFrame(e)),t=Promise.allSettled([on.farm.then(([e,t])=>{dv(`buffalo`,e),dv(`egret`,t)}),...[`goat`,`deer`].map(e=>at(1,`body`,e).then(t=>dv(e,t)))]).then(Tn);await Promise.all([t,this.w.later(e)]),this.hot=!0}month=0;town(){this.w.town.set(ls.map(e=>y(this.save.town[e.id]??0)),this.month||void 0)&&this.w.relight()}today(){let e=xn(),t=this.save;return t.today.k!==e&&(t.today={k:e,lv:di(t.stars)},N(t)),{k:e,T:Er(t,e),got:t.days[e]??[]}}opening(){return this.half()??this.next()}half(e){let t=this.save.ck,n=t&&this.find(t.m,t.tp);return n&&(!e||n.id===e.id&&n.intro===e.intro)?n:null}open(e){this.half(e)?this.start(e,this.save.ck.i,!0):this.start(e)}find(e,t){return cn.find(t=>t.id===e)??ra(e,t)}get step(){return this.m.steps[Math.min(this.i,this.m.steps.length-1)]}get front(){let e=this.sim;return e.facing>0?e.s+e.cars[0].len/2:e.tail}get rear(){let e=this.sim;return e.facing>0?e.tail:e.s-e.cars[0].len/2}get kmh(){return Math.abs(this.sim.v)*b4}others(e){let t=this.w.train.cars,n=new Set(t),r=[];for(let t of e){let e=[t,`wood`,`coach`,`med`,`coach2`,`view`].find(e=>!n.has(nv(e)));e&&(n.add(nv(e)),r.push(e))}return r}kinds(e){if(e[0]===`diesel`)return e;let t=[...e];if(t[0]===`plow`)return this.save.up.view&&(t=t.map(e=>e===`coach2`?`view`:e)),t;let n=this.save;if(n.up.view&&t.length>2){let e=t.lastIndexOf(`coach2`);e>=0?t[e]=`view`:t.includes(`coach`)&&!t.includes(`med`)&&t.push(`view`)}return n.up.diesel&&n.useDiesel&&(t=[`diesel`,...t.filter(e=>e!==`steam`&&e!==`tender`)]),t}yard(e,t=!1){let n=this.at0;this.rig(e,n.p,n.s,1,t)}rig(e,t,n,r,i=!1){let a=this.w;this.shopRig=``,a.tr.open(t===cs||t===xo),a.train.setup(i?e:this.kinds(e));for(let e of a.train.cars)e instanceof u0&&e.set(5),e instanceof d0&&(e.arm.rotation.y=1.5,e.out=0,e.bag.visible=!1);let o=a.train.cars.map(e=>({len:e.len,mass:e.mass,name:e.name}));this.sim.setup(o,t,n,r),this.sim.rev=r,this.sim.tune={boiler:this.save.up.boiler,brake:this.save.up.brake,sand:this.save.up.sand,diesel:a.train.loco.name.includes(`山嵐`)||!a.train.steam},this.paint(),this.place(0)}home(){return this.save.stars.m1?[`steam`,`tender`,`coach`,`coach2`]:cn[0].kinds}season(e,t=!!e&&or[e].dark){let n=e?or[e]:null;this.w.env.season(n?.fall??0,n?.se??[0,0,0],t),this.w.veg.season(n?.se??[0,0,0]),this.look1=e}look1;view=void 0;homeLk(){return this.view===void 0?si(this.save)?ri(this.save,this.hour??void 0)===`night`?`snownight`:`snow`:Ei(this.save):this.view??void 0}lookOf(e){return e.look??(e.id===`m1`?si(this.save)&&this.view===void 0?Ei(this.save):this.homeLk():void 0)}paint(){let e=T4,t=this.look2();for(let n of this.w.train.cars)n.dirt=n instanceof h0?.05:n instanceof w1?[.24,.14,.05][t.rotor]:n===this.w.train.loco||n.name.includes(`煤`)?e[t.loco]:e[t.coach];this.trim(t)}trim(e=this.save.up){for(let t of this.w.train.cars)t.fit(t instanceof x1?[e.coach]:t instanceof _1?[e.loco,e.boiler,e.brake,e.sand]:t instanceof w1?[e.rotor]:[])}look2(){let e={...this.save.up};return this.st===`shop`&&S4[this.sel].length>1&&(e[this.sel]=Math.min(S4[this.sel].length,e[this.sel]+1)),e}carS=[];otherS=[];flatRoll=[];siding=f_(ls[0]);cheer=()=>{this.bonus(5),this.ui.buzz(15)};opposed(e){let t=this.w.opp.off,n=this.otherS;n.length=t.length;for(let r=0;r<t.length;r++)n[r]=e+t[r];return n}place(e){let t=this.sim,n=this.w.train;n.drv=t.drv,n.dist=+t.dist,n.place(t.path,t.S(this.carS),t.facing,t.roll,z(Math.abs(t.v)/12),this.T)}talk(e,t=25,n=!1){let r=this.said.get(e)??-1e9;if(this.T-r<t)return;if(this.said.set(e,this.T),n&&(this.talkQ=[]),this.talkT>0&&!n){this.talkQ.length<2&&this.talkQ.push(e);return}this.log.push(e);let i=s4[e];i&&(this.talkT=1.4+i*.17,this.au.say(e))}paid=0;pending;gain(e,t){this.earn+=e;let n=this.layN,r=this.earn,i=0,a=()=>{let e=N(this.save,e=>{if(this.ui.frozen||this.st===`pause`||this.st===`result`&&this.resultT>=0)return!1;let t=this.checkpoint&&h(this.checkpoint);if(this.layN!==n||t&&mn(e,t))return!1;let a=Math.max(this.paid,t?e.advances?.[t]??0:0);return i=Math.max(0,r-a),e.cash+=i,t&&((e.advances??={})[t]=Math.max(a,r),e.ck&&h(e.ck)===t&&(e.ck.paid=Math.max(e.ck.paid??0,r))),!0},()=>{this.paid=Math.max(this.paid,r),i>0&&t?.(i)}),o=e=>(!e&&(this.ui.frozen||this.st===`pause`)&&this.layN===n&&(this.pending??=[]).push(a),e);return typeof e==`boolean`?o(e):e.then(o)};return a()}bonus(e,t=2){return this.gain(e,e=>{this.ui.pop(`${B.coin}+${e}`),this.au.coin(t)})}camera(e){let t=this.w;t.mode=e??(t.mode+1)%3,t.oy=t.op=0,t.cut(),this.save.set.cam=t.mode,N(this.save),this.au.click()}coal(){this.st!==`drive`||this.sim.tune.diesel||this.coalT>0||(this.coalT=.55,this.sim.coal(),this.au.shovel(),this.ui.buzz(20))}reverser(){let e=this.sim;if(Math.abs(e.v)>.5){this.ui.buzz([20,40,20]);return}this.au.ratchet(),this.au.clank(.3),this.ui.buzz(30);let t=this.step;t.k===`switch`&&this.sw===1?(e.flipPath(t.to),this.w.cut(),e.rev=e.facing,this.sw=0,this.advance()):e.rev=-e.rev}settling=!1;back(){this.settling||this.leave||this.ui.frozen||(this.dismiss?this.dismiss():document.getElementById(`set`)?this.shut():this.st===`drive`?this.pause():this.st===`pause`?this.resume():this.st===`title`?this.onExit():this.title())}title(){this.st===`pause`&&this.au.resume(),(this.going||this.leave)&&(this.trip++,this.waitN++,this.mid=this.going=this.rush=!1,this.leave=null,this.ui.fade(!1)),this.stage(),this.menu()}stage(){this.clear(),this.st=`title`;let e=this.w,t=this.ui;e.env.rainT=0,e.env.extraFogT=0,e.env.seaOn=!1;let n=ri(this.save,this.hour??void 0);this.nightT=this.night=n===`night`?1:n===`dusk`?.35:0,this.birds=+(n===`morning`),this.bugs=n===`morning`?.3:1;let r=this.homeLk();this.season(r,n===`night`);let i=si(this.save);(r===`snow`||i)&&(this.birds=this.bugs=0),e.heavy=0,this.at0=i?{p:i.p,s:i.s}:{p:U,s:128},this.rig(i?i.kinds:this.home(),this.at0.p,this.at0.s,1),i&&(this.snowRun=this.snow.lay(i.ev,i.p,i.s,this.save.up.rotor),this.snowM=i),this.riders();{let t=y4(.745,0,.667).transformDirection(e.train.loco.m);n===`night`&&(e.aim=-8,e.lampK=.4),e.env.set(n===`night`?{...cg.night,zen:1321554,az:Math.atan2(t.x,-t.z)*180/Math.PI+13,el:15,sunI:1.5,envI:2.6,hor:5534876,fog:2768994,fogSun:6258606,clouds:.5,cloudCol:7309484,exp:1.75,...r===`snow`?{hor:6258860,fog:3953784,envI:1.7,exp:1.4}:{}}:i?`snowsun`:r?or[r].mood:n,!0)}e.cut(),this.orbit=0,this.titleT=0,this.debut=!!i&&!this.save.seen.includes(`snow`),this.debut&&(this.save.seen.push(`snow`),N(this.save),t.big(`雪山線`),this.toot=1.6),t.show(!1),t.hush(),this.crowd(fs.find(e=>So[e.path]===this.at0.p&&Math.abs(e.stop-this.at0.s)<9)??ls[0],`idle`),this.au.play(`home`)}menu(e=``){this.save.stars.m1&&!e&&this.today();let t={portal:ti,go:()=>this.open(this.opening()),map:()=>this.map(),day:()=>this.day(),shop:()=>this.shop(),set:()=>this.settings(()=>this.title())};if(t[e]){this.pressed=this.ui.el.scr.querySelector(`[data-a=${e}]`),t[e]();return}let n=Si(this.save);this.ui.page===n&&this.ui.el.scr.querySelector(`#title`)||this.bind(this.ui.screen(n,`title`),t)}next(){return cn.find(e=>!this.save.stars[e.id])??cn[cn.length-1]}bind(e,t){for(let n of e.querySelectorAll(`[data-a]`))be(n,()=>{if(this.ui.frozen||!n.isConnected)return;this.pressed=n,this.st!==`pause`&&this.au.start(),this.au.click();let e=n.dataset.a,r=()=>t[e]?.(n);(e===`home`||e===`re`)&&(this.st===`pause`||this.st===`map`||this.st===`day`)?this.confirm(r):r()})}pressed=null;again(e,t,n,r=``){return this.half(e)?`<div class="mw ${r}">${n}<i class="on">${B.play}</i><button class="ib hd" data-a="re" data-i="${t}" aria-label="從頭來">${B.retry}</button></div>`:n}map(){let e=this.opening(),t=cn.includes(e)?e:this.next();this.st=`map`;let n=this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${B.back}</button><button class="ib" data-a="set" aria-label="設定">${B.gear}</button><button class="ib" data-a="shop" aria-label="修車廠">${B.tools}</button>${this.save.stars.m1?`<button class="ib" data-a="day" aria-label="今日班次">${B.day}</button>`:``}</div><div class="cards">${cn.map((e,n)=>{let r=this.save.stars[e.id]??0,a=n>0&&!this.save.stars[cn[n-1].id];return this.again(e,n,`<button class="mc ${a?`lock`:``}" data-a="${a?`no`:`m`}" data-i="${n}"><i class="ph" style="background-image:url(cards/${e.eve?`l-`+e.look:e.fog?`l-sea`:e.timber?e.timber===`storm`?`m3`:`m2`:e.chase?e.chase===`night`?`l-stars`:`m1`:e.id===`s5`?`l-snownight`:e.id===`s6`?`s1`:e.id}.webp)"></i>${!r&&!a?i(.8):``}${e===t?`<span class="here">目前位置</span>`:``}<b>${e.name}</b><div class="sr">${a?B.lock:[1,2,3].map(e=>r>=e?B.star:B.star0).join(``)}</div></button>`)}).join(``)}</div>`,`map`);this.bind(n,{set:()=>this.settings(()=>this.map()),day:()=>this.day(),shop:()=>this.shop(),back:()=>this.title(),m:e=>this.open(cn[+e.dataset.i]),re:e=>this.start(cn[+e.dataset.i]),no:()=>this.ui.buzz(30)});let r=n.querySelector(`.cards`),a=cn.indexOf(t),o=r?.children[a];r&&o&&(r.scrollLeft=o.offsetLeft+o.offsetWidth/2-r.clientWidth/2)}locked(e=this.sel){return(e===`diesel`||e===`rotor`)&&!this.save.stars.m4}gift(e=this.sel){return!this.locked(e)&&!Object.values(this.save.up).some(e=>e)&&S4[e].length>1}trips(e){return Math.max(1,Math.ceil((e-this.save.cash)/Math.max(120,this.save.pay||220)))}shop(){if(this.st=`shop`,this.night>.9&&this.w.env.cur.el<20){let e=y4(-.98,0,-.2).transformDirection(this.w.train.loco.m);this.w.env.set({...cg.night,az:Math.atan2(e.x,-e.z)*180/Math.PI,el:42,sunI:4.6,envI:3,hor:3361130},!0)}{let e=this.sel,t=e===`view`?`steam,tender,view`:e===`diesel`?`diesel,coach`:e===`rotor`?`plow,coach`:`steam,tender,coach,coach2`;t===this.shopRig?this.paint():(this.yard(t.split(`,`),!0),this.shopRig=t)}let e=this.save.up,t=t=>S4[t][e[t]],n=e=>this.locked(e),r=this.sel,i=e[r],a=this.gift(r)?0:t(r),o=this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${B.back}</button><button class="ib " data-a="gar" aria-label="車庫">${B.car}</button></div><div id="cash">${B.coin}${this.save.cash}</div><div id="mark"></div>${this.shopBtn()}<div class="list">${e3.map(([r,i])=>{let a=t(r),o=a===void 0;return`<button class="it ${r===this.sel?`sel`:``} ${o?`own`:this.gift(r)?`free`:a>this.save.cash?`no`:`can`}" data-a="sel" data-k="${r}"><i class="ph" style="background-image:url(cards/${r}.webp)"></i><b>${i}</b><p class="pip">${S4[r].map((t,n)=>`<s class="${e[r]>n?`on`:``}"></s>`).join(``)}</p><span>${n(r)?B.lock:o?B.ok:B.coin+(this.gift(r)?0:a)}</span>${o||n(r)||this.gift(r)||a<=this.save.cash?``:`<em><u style="width:${Math.max(4,100*this.save.cash/a)}%"></u></em>`}</button>`}).join(``)}</div>`,`shop`);this.mark=o.querySelector(`#mark`),o.querySelector(`.sel`)?.scrollIntoView({inline:`center`,block:`nearest`}),this.bind(o,{back:()=>this.title(),gar:()=>{this.look(),this.garage()},sel:t=>{this.sel=t.dataset.k,this.glowT=0,S4[this.sel][e[this.sel]]!==void 0&&(this.au.clank(.35),this.pump2=.4,this.ui.buzz(15)),this.shop()},earn:()=>{let e=this.half();if(e){this.open(e);return}let t=cn.find(e=>!this.save.stars[e.id]),{T:n,got:r}=this.today(),i=n.find((e,t)=>!r[t]);t??i?this.start(t??i):(this.title(),this.day())},use:()=>{this.save.useDiesel=!this.save.useDiesel,N(this.save),this.shop()},buy:o=>dt(this.save,s=>this.st!==`shop`||this.sel!==r||!o.isConnected||this.ui.frozen?!1:e[r]!==i||a===void 0||a!==(this.gift(r)?0:t(r))||a>this.save.cash||n(r)?(this.ui.buzz(40),this.shop(),!1):(s.cash-=a,s.up[r]++,r===`diesel`&&(s.useDiesel=!0),!0),()=>{this.au.clank(.4),this.au.coin(4),this.flash=1,this.shop()})})}day(){this.st=`day`;let{k:e,T:t,got:n}=this.today(),r=this.save,[,a,o]=e.split(`-`).map(Number),s=t.every((e,t)=>n[t]),c=e=>`<i class="ph" style="background-image:url(cards/${e.timber===`storm`?`m3`:`l-`+(e.chase?`maple`:e.steps.some(e=>e.k===`stop`&&e.load===`stall`)?e.p===cs?`fair`:`market`:e.kinds[0]===`plow`?`plow`:e.look)}.webp)">${e.timber?B.log:``}</i>`,l=ur(Sr(e,1),di(r.stars)),u=(e,r)=>this.again(e,r,`<button class="tr ${n[r]?`ok`:``}" data-a="run" data-i="${r}">${r===t.findIndex((e,t)=>!n[t])?i(1.5):``}<time>${e.time}</time><b>${e.name}</b>${c(e)}<span class="sr">${n[r]?[1,2,3].map(e=>n[r]>=e?B.star:B.star0).join(``):``}</span></button>`,`r`),d=Array.from({length:14},(t,n)=>{let i=Sr(e,n-13),a=(r.days[i]??[]).filter(e=>e>0).length;return`<u class="${a?`n`+a:``} ${i===e?`now`:``}">${+i.slice(8)}</u>`}).join(``),f=new Set(t.map(e=>e.to)),p=ls.filter(e=>f.has(e.id)).map(e=>{let t=r.town[e.id]??0,n=y(t);return`<div><b>${e.name}</b><span>${[1,2,3,4,5].map(e=>`<s class="${n>=e?`on`:``}"></s>`).join(``)}</span></div>`}).join(``),m=this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${B.back}</button><button class="ib " data-a="gar" aria-label="車庫">${B.car}</button></div><div class="board"><h2>${a} 月 ${o} 日</h2><div class="trs">${t.map(u).join(``)}</div>${s?`<p class="nx">明天${c(l[1])}${l[1].name}</p>`:``}</div><div class="side"><div class="cal"><div>${d}</div></div><div class="tw">${p}</div></div>`,`day`);this.bind(m,{back:()=>this.title(),gar:()=>{this.look(),this.garage()},run:e=>this.open(t[+e.dataset.i]),re:e=>this.start(t[+e.dataset.i])})}look(){this.st=`garage`;let e=this.save,t=h4[this.pickCar],n=t.ok(e),r=c4[n&&t.kind===`paint`?t.id:e.paint]??c4.green;R.uLiv.value.setRGB(r[0],r[1],r[2]),this.yard(t.show&&n?t.show===`diesel`?[`diesel`,`coach`]:t.show===`plow`?[`plow`,`coach`]:[`steam`,`tender`,t.show]:[`steam`,`tender`,`coach`,`coach2`])}garage(){this.st=`garage`;let e=this.save,t=h4[this.pickCar],n=t.ok(e),r=t.kind===`paint`?e.paint===t.id:t.kind===`horn`&&e.horn===t.id,i=this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${B.back}</button><button class="ib " data-a="shop" aria-label="修車廠">${B.tools}</button></div><div id="cash">${B.car}${g4(e).length}/${h4.length}</div>${n&&t.kind!==`car`&&!r?`<div class="buy"><button class="pl" data-a="use">換上</button></div>`:``}<div class="list">${h4.map((t,n)=>{let r=t.ok(e),i=t.kind===`paint`?e.paint===t.id:e.horn===t.id;return`<button class="it g ${n===this.pickCar?`sel`:``} ${r?``:`no`}" data-a="sel" data-i="${n}">${t.kind===`paint`?`<i class="sw" style="background:rgb(${c4[t.id].map(e=>Math.round(255*e**(1/2.2))).join()})"></i>`:`<i class="sw ic">${t.kind===`horn`?B.horn:B.car}</i>`}<b>${t.name}</b><span>${i&&t.kind!==`car`?B.ok:r?``:B[t.need[0]]+(t.need[1]?`${Math.min(t.need[1],t.need[0]===`stamp`?u4(e):d4(e))}/${t.need[1]}`:``)}</span></button>`}).join(``)}</div>`,`shop`);i.querySelector(`.sel`)?.scrollIntoView({inline:`center`,block:`nearest`}),this.bind(i,{back:()=>{this.style(),this.title()},shop:()=>{this.style(),this.yard([`steam`,`tender`,`coach`,`coach2`]),this.shop()},sel:t=>{this.pickCar=+t.dataset.i,this.look();let n=h4[this.pickCar];n.kind===`horn`&&n.ok(e)&&(this.au.horn(l4[n.id]),this.toot=.9),this.garage()},use:()=>{t.kind===`paint`?e.paint=t.id:e.horn=t.id,N(e),this.style(),this.au.stamp(),this.flash=1,this.garage()}})}toot=0;glowT=0;pump2=0;shopRig=``;mark=null;cmp(){let e=this.sel,t=this.save.up[e],n=S4[e].length,r=w4[e],i=t>=n;if(e===`diesel`)return`<div class="cmp">${B.coal.replace(`<svg`,`<svg class="x"`)}${B.water.replace(`<svg`,`<svg class="x"`)}</div>`;if(!r)return`<div class="cmp"><i class="sw r${t}"></i>${i?``:`<em>▸</em><i class="sw r${t+1}"></i>`}</div>`;let a=e=>34+66*e/n;return`<div class="cmp">${B[r[0]]}<div class="bars"><s style="width:${a(t)}%"></s>${i?``:`<s class="up" style="width:${a(t+1)}%"></s>`}</div><b>+${Math.round(r[1]*(i?t:t+1)*100)}%</b></div>`}shopBtn(){let e=S4[this.sel][this.save.up[this.sel]];if(e===void 0)return this.sel===`diesel`?`<div class="buy">${this.cmp()}<button class="pl g s" data-a="use">換車頭</button></div>`:`<div class="buy">${this.cmp()}</div>`;let t=this.locked(),n=this.gift();return!(n||e<=this.save.cash)||t?`<div class="buy">${this.cmp()}<button class="pl g earn" data-a="earn" aria-label="再跑幾趟就買得起">${B.play}${t?B.lock:`${B.car}<b>×${this.trips(e)}</b>`}</button></div>`:`<div class="buy">${this.cmp()}<button class="pl ${n?`gift`:``}" data-a="buy">${n?`免費`:``}整修${n?i(1):``}</button></div>`}shut=()=>{};settings(e){let t=this.save.set,n=t.q,r=this.ui.screen(`<div class="card">${[[`music`,`配樂`],[`sfx`,`音效`],[`voice`,`語音`]].map(([e,n])=>`<label class="sl" aria-label="${n}"><span>${B[e]}</span><input type="range" min="0" max="100" value="${t[e]*100}" data-v="${e}"></label>`).join(``)}<div class="sl"><span>${B.pic}</span><div class="seg">${[[-1,`自動`],[0,`高`],[2,`中`],[4,`低`]].map(([e,t])=>`<button data-a="q" data-q="${e}" class="${n===e?`on`:``}">${t}</button>`).join(``)}</div></div><div class="btns" style="margin-top:2.4vh"><button class="ib eco${t.eco?` on`:``}" data-a="eco" aria-label="省電">${B.eco}</button><button class="ib" data-a="ok" aria-label="完成">${B.ok}</button></div></div>`,`set`);r.querySelectorAll(`input`).forEach(e=>e.addEventListener(`input`,()=>{let n=e.dataset.v;t[n]=e.value/100,this.au.setVol(n,t[n])})),this.bind(r,{q:e=>{t.q=+e.dataset.q,this.w.auto=t.q<0,t.q>=0&&(this.w.half=!1,this.w.res=1,this.w.apply(t.q)),r.querySelectorAll(`.seg button`).forEach(t=>t.classList.toggle(`on`,t===e))},eco:e=>{t.eco=!t.eco,this.w.setEco(t.eco),e.classList.toggle(`on`,t.eco)},ok:()=>a()});for(let e of r.querySelectorAll(`input`))e.addEventListener(`change`,()=>N(this.save));let i=!0,a=this.shut=()=>{i&&(i=!1,N(this.save),e())};ge(r.firstElementChild,()=>{this.au.click(),a()})}pause(){this.st===`drive`&&(this.eve||this.fog||this.timber||this.chase||this.m.id===`s6`||this.dw||this.failWhy||this.cruise||this.sim.airFail||this.point(!1,this.sim.s),(this.eve||this.fog)&&!this.finale&&this.point(!1,this.sim.s),this.chase&&this.chasePoint(),this.timber&&this.timberPoint(),this.m.id===`s6`&&!this.dw&&!this.failWhy&&this.point(!1,this.sim.s),this.ui.letGo(),this.ui.holdLevers(!0),this.st=`pause`,this.ui.hush(),this.au.suspend(),this.pauseMenu())}pauseMenu(){let e=this.save.set,t=(e,t,n,r=!1)=>`<button class="ib ${r?`selected`:``}" data-a="${e}" aria-label="${t}">${B[n]}</button>`,n=this.ui.screen(`<div class="card">
      ${t(`re`,`重來`,`retry`)}${t(`home`,`回車站`,`stn`)}${t(`map`,`地圖`,`map`)}${t(`set`,`設定`,`gear`)}
      ${t(`hands`,`左右互換`,`rev`,e.leftHand)}${t(`assist`,`幫忙`,`crew`,!e.precise)}${t(`cam`,`車側視角`,`cam`,this.w.mode===1)}${t(`how`,`怎麼開`,`q`)}${vi()}
      </div><button class="ib hot" data-a="go" aria-label="繼續開">${B.play}${i(3)}</button>`,`pz`);this.bind(n,{go:()=>this.resume(),portal:ti,map:()=>this.route(),set:()=>this.settings(()=>this.pauseMenu()),re:()=>this.start(this.m,0,!1),home:()=>this.title(),hands:()=>{e.leftHand=!e.leftHand,this.ui.fit(e.leftHand),N(this.save),this.pauseMenu()},assist:()=>{e.precise=!e.precise,this.guide.go=!1,this.guide.helped=0,N(this.save),this.pauseMenu()},cam:()=>{this.camera(this.w.mode===1?2:1),this.pauseMenu()},how:()=>{this.guide.replay=3,this.resume()}})}dismiss;confirm(e){let t=document.createElement(`div`);t.id=`confirm`,t.className=`scr`,t.innerHTML=`<div class="card"><button class="ib hot" data-a="no" aria-label="否">✕</button><button class="ib" data-a="yes" aria-label="是">${B.ok}</button></div>`,this.ui.el.scr.appendChild(t);let n=this.dismiss=()=>{t.remove(),this.dismiss=void 0};this.bind(t,{no:n,yes:()=>{n(),e()}})}resume(){this.ui.cancelMap=void 0,this.st===`pause`&&(this.st=`drive`,this.ui.holdLevers(!1),this.ui.screen(``),this.au.resume())}rm=new t4(()=>this.w.hf);mapHere={p:U,s:0,legs:[],leg:0,next:``,haz:[]};here(){let e=this.mapHere;e.p=this.eve?.main??this.sim.path,e.s=this.sim.s,e.legs=this.legs,e.leg=this.leg,e.next=this.step.k===`spur`?`避難側線`:``;for(let t=this.i;t<this.m.steps.length;t++){let n=this.m.steps[t];if(n.k===`stop`){e.next=n.st.name;break}}this.m.id===`s6`&&this.step.k===`pass`&&(e.next=this.i?`調度三`:`調度二`);let t=0;for(let n of this.ev)n.haz&&!n.done&&(e.haz[t++]=n);return e.haz.length=t,e}left(){if(this.m.id===`s6`&&this.step.k===`pass`)return Math.max(0,this.step.s-this.sim.s);if(this.chase)return Math.max(0,this.chase.left);let e=this.m.steps.slice(this.i).find(e=>e.k===`stop`);if(!e)return Math.max(0,vo-this.sim.s);let t=0;for(let n=this.leg;n<this.legs.length;n++){let r=this.legs[n],i=n===this.leg?this.sim.s:r.a;if(r.p===e.p&&e.s<=r.b+1&&e.s>=r.a)return Math.max(0,t+e.s-i);t+=r.b-i}return t}route(){if(this.st!==`drive`&&this.st!==`pause`)return;this.ui.letGo(),this.ui.holdLevers(!0),this.st=`pause`,this.ui.hush(),this.au.suspend();let e=this.here(),t=this.left(),n=e.p,r=0,a=0,o=1,s=[0,0],c=this.ui.screen(`<canvas></canvas><div class="ping"><i></i></div><div class="now">${e4(n,this.sim.s)}${e.next?`<small>${e.next}　${t>1e3?(t/1e3).toFixed(1)+` km`:Math.round(t)+` m`}</small>`:``}</div><div class="bt"><button class="ib " data-a="zoom" aria-label="放大">${B.zin}</button><button class="ib hot" data-a="go" aria-label="繼續開">${B.play}${i(this.save.stars[this.m.id]?5:1.5)}</button></div>`,`route`),l=c.querySelector(`canvas`);this.bind(c,{go:()=>this.resume(),zoom:()=>x(1-a)});let u=Math.min(2,devicePixelRatio||1),d=-1,f=0,p=0,m=0,h=0,g=0,_=!1,v=new Map;this.ui.cancelMap=()=>{v.clear(),d=-1};let y=0,b=()=>{let[e,t]=[...v.values()];return es(e[0]-t[0],e[1]-t[1])},x=e=>{a=e,s[0]=s[1]=0,T(),c.querySelector(`[data-a=zoom]`).innerHTML=a?B.zout:B.zin};l.addEventListener(`pointerdown`,e=>{if(v.set(e.pointerId,[e.clientX,e.clientY,performance.now(),0]),v.size>1)d=-1,v.size===2&&(y=b());else{d=e.pointerId,f=e.clientX,p=e.clientY,m=0,h=performance.now();try{l.setPointerCapture(d)}catch{}}}),l.addEventListener(`pointermove`,e=>{let t=v.get(e.pointerId);if(t&&(t[3]+=Math.abs(e.clientX-t[0])+Math.abs(e.clientY-t[1]),t[0]=e.clientX,t[1]=e.clientY),v.size===2){let e=b();if(Math.abs(e-y)>fo*.12){let t=+(e>y);y=e,t!==a&&x(t)}}else e.pointerId===d&&(s[0]=z(s[0]+(e.clientX-f)*u*o,-4200,4200),s[1]=z(s[1]+(e.clientY-p)*u*o,-2e3,2e3),m+=Math.abs(e.clientX-f)+Math.abs(e.clientY-p),f=e.clientX,p=e.clientY,T())});let S=e=>{v.delete(e.pointerId),d=-1};l.addEventListener(`pointerup`,e=>{let t=performance.now(),n=v.get(e.pointerId),r=e.pointerId===d?m<12&&t-h<500:v.size===2&&!!n&&n[3]<12&&t-n[2]<400&&[...v.values()].some(e=>e!==n&&n[2]-e[2]>600);S(e),r&&(this.au.click(),this.resume())}),l.addEventListener(`pointercancel`,S);let C=[`.now`,`.bt`].map(e=>{let t=c.querySelector(e).getBoundingClientRect();return[t.left+t.width/2,t.top+t.height/2,t.width+6,t.height+6]}),w=c.querySelector(`.ping`),T=()=>{_||(_=!0,requestAnimationFrame(E))},E=()=>{if(_=!1,!l.isConnected)return;if(this.ui.frozen){T();return}let t=performance.now();if(t<g){T();return}g=Math.max(g+16.6,t+4);let n=Math.round(l.clientWidth*u),i=Math.round(l.clientHeight*u);(l.width!==n||l.height!==i)&&(l.width=n,l.height=i),r+=(a-r)*.2,Math.abs(a-r)<.004&&(r=a),o=this.rm.big(l,e,r,s,C);let c=this.rm.ring;w.style.display=c?``:`none`,c&&(w.style.transform=`translate(${c[0]/u}px,${c[1]/u}px)`),r!==a&&T()};T(),document.fonts?.status===`loading`&&document.fonts.ready.then(T);let D=new ResizeObserver(()=>{l.isConnected?(l.width!==Math.round(l.clientWidth*u)||l.height!==Math.round(l.clientHeight*u))&&T():D.disconnect()});D.observe(l)}clear(){this.w.tr?.undress?.(),R.uSe.value.w=0,this.dismiss=void 0,this.rumbleDelay=0,this.ui.letGo(),this.ui.el.hud.classList.remove(`staging`),this.finale=0,this.eve&&(this.eve.dispose(),this.eve=void 0,this.ui.root.classList.remove(`eve`,`fogRun`),this.ui.el.midnight.textContent=``,this.ui.el.midnight.classList.remove(`count`),this.ui.el.hud.classList.remove(`cinema`)),this.fog&&(this.fog.dispose(),this.fog=void 0,this.ui.root.classList.remove(`fogRun`)),this.timber&&=(this.timber.dispose(),void 0),this.rescueScene&&(this.rescueScene.dispose(),this.rescueScene=void 0,this.chase=void 0,this.ui.root.classList.remove(`rescue`,`bridge`)),this.settling=this.routing=!1,this.ui.root.classList.remove(`routing`),this.ui.holdLevers(!1),this.layN++,this.mid=!1,this.side.clear(),this.vista&&(this.vista=null,this.w.far(null,0)),this.snow.clear(),this.snowRun=null,this.snowM=null,this.cruise=this.numb=this.snowDrag=0,this.ui.root.classList.remove(`chase`,`vend`,`sawing`),this.stall?.off(),this.stall=null,this.guests=[0,0],this.vends=0,this.leavers=[],this.show&&(this.show=null,this.town());for(let e of this.ev)e.off?.();this.ev=[];for(let e of this.folk)this.w.sc.remove(e.p.g),e.p.hold(null),e.p.rig.mesh.skeleton.dispose();this.folk=[];for(let e of this.windows)e.g.removeFromParent(),e.p.rig.mesh.skeleton.dispose();this.windows=[],this.walkers=[],this.saw=null,this.leave=null,this.come=-1,this.sim.bend=null,this.w.fly=0,this.w.aim=-27,this.w.lampK=1,this.armT=0,this.bags=[0,0],this.clr=[];for(let e of this.falls)this.w.sc.remove(e.m);this.falls=[],this.spawned.clear(),this.w.puffs.list.length=0,this.w.opp.g.visible=this.oppOn=!1,this.rockM.visible=!1,this.dw=null,this.talkQ=[],this.talkT=0,this.said.clear(),this.w.override=null,this.ui.vig(0),this.sw=0,this.pushing=this.slick=!1,this.failT=0,this.resultT=-1,this.w.train.g.visible=!0,this.sig.set(`green`),this.sim.drag=0,this.still=this.crawl=0}profile(e){let t=oa(e),n=0,r=[];for(let e of t)r.push(n),n+=e.b-e.a;let i=new Float32Array(161);for(let e=0;e<=160;e++){let a=e/160*n,o=t.length-1;for(;o>0&&r[o]>a;)o--;i[e]=t[o].p.at(t[o].p.y,t[o].a+a-r[o])}return{L:t,base:r,len:n,y:i}}start(e,t=0,n=!1){if(this.st===`pause`&&!this.ui.frozen&&this.au.resume(),!this.fast&&/title|map|day|shop|garage/.test(this.st))this.leave||this.guard(()=>this.depart(e,t,n));else if(!this.fast&&!this.hot&&!this.first(e)){let r=this.ui.el.scr.firstElementChild;this.ui.until(.8),this.ui.busy(this.pressed);let i=++this.waitN;this.rush=!0,this.ready(e).then(()=>{this.rush=!1,i===this.waitN&&r===this.ui.el.scr.firstElementChild&&this.start(e,t,n)},()=>{this.rush=!1,this.onBroken()})}else this.curtain(e,t,n)}layStep(e,t){let n=performance.now(),r=!!e.next().done;return performance.now()-n>8&&performance.measure(`rail-lay-`+t,{start:n}),r}leave=null;async depart(e,t,n){if(this.leave)return;performance.mark(`rail-depart`);let r=this.w,i=this.sim,a=++this.waitN,o=this.leave={t:0};this.ui.root.classList.add(`departing`);let s=()=>new Promise(e=>requestAnimationFrame(e));await s();do await s();while(this.ui.frozen&&this.leave===o);if(this.ui.root.classList.remove(`departing`),this.leave!==o||a!==this.waitN)return;(this.st===`shop`||this.st===`garage`)&&(this.style(),this.trim()),this.ui.screen(``),this.ui.root.classList.remove(`off`),this.ui.busy(null),this.st=`title`,this.titleT=Math.max(this.titleT,4),this.toot=1.2,i.bc.fill(.1),i.kick=3.4,this.au.clank(.4),this.ui.buzz([30,40,60]),this.save.d0?!this.save.pax.length&&e.id===`m1`&&(this.save.pax=[0,3,2],N(this.save)):(this.save.d0=nr(xn()),!this.save.pax.length&&e.id===`m1`&&(this.save.pax=[0,3,2]),N(this.save));for(let e of this.folk)e.p.wantWave=1;let c=t===0&&!n&&e.p===this.at0.p&&e.s===this.at0.s&&!this.shopRig&&this.kinds(e.kinds).every((e,t,n)=>nv(e)===r.train.cars[t]&&n.length===r.train.cars.length)&&this.look1===this.lookOf(e),l=this.quick;this.quick=!1,this.rush=!0;try{await this.ready(e)}catch{this.rush=!1,this.leave===o&&(this.leave=null,this.onBroken());return}for(this.rush=!1;this.leave===o&&a===this.waitN&&(this.ui.frozen||o.t<(l?.15:.35));)await s();if(this.leave!==o||a!==this.waitN)return;if(!c){this.curtain(e,t,n);return}this.going=!0;let u=this.lay(e,0,!1,!1,!0),d=-1,f=0;for(let e=!1;!e;){let t=performance.now();do e=this.layStep(u,f++),d<0&&(d=this.layN);while(!e&&d===this.layN&&performance.now()-t<2);do await s();while(this.ui.frozen&&d===this.layN);if(d!==this.layN)return}if(await r.upload(),await s(),d!==this.layN)return;let p=r.veil();if(await r.unveil(p),d===this.layN){for(await s(),this.first(e)||(await r.warm([],void 0,void 0,!0,!0),await r.pace());this.ui.frozen&&d===this.layN;)await s();d===this.layN&&(performance.mark(`rail-drive`),this.leave=null,this.going=!1,this.st=`drive`,r.override=null,r.fly=1.2,this.ui.el.hud.classList.remove(`staging`),this.ui.show(!0),this.beginCode())}}curtain(e,t,n){this.going=!0;let r=this.ui.fade(!0,this.night>.5),i=this.fast,a=this.lay(e,t,n,i),o=async(t=()=>!0)=>{let n=()=>{this.going=!1,this.ui.fade(!1,this.night>.5),this.m!==e||this.st!==`load`&&!i||(performance.mark(`rail-drive`),this.st=`drive`,this.beginCode())};if(i){for(this.w.now();!a.next().done;);n();return}let r=performance.now(),o=async()=>{performance.now()-r>=4&&(await new Promise(e=>requestAnimationFrame(e)),r=performance.now())},s=async()=>{await this.w.pace(200),await o()};for(let n of e.fog||e.eve?e.kinds:this.kinds(e.kinds)){for(nv(n),await s();t()&&this.ui.frozen;)await ho(100);if(!t())return}let c=0;this.layStep(a,c++);let l=this.layN;this.mid=!0;try{for(let e=!1;!e;){for(await s();t()&&this.ui.frozen;)await ho(100);if(!t()||l!==this.layN){t()&&this.st!==`load`&&(this.going=!1,this.ui.fade(!1));return}e=this.layStep(a,c++)}{await this.w.upload();let e=this.w.cold();e.length&&await this.w.compile(e,o),l===this.layN&&await this.w.warm(this.plow?[this.snow.g]:[],void 0,o)}}catch(e){throw l===this.layN&&(this.mid=!1),e}if(t()&&l===this.layN){for(this.mid=!1,await this.w.settle();t()&&this.ui.frozen;)await ho(100);t()&&l===this.layN&&n()}};i?o():this.guard(async e=>{for(await ho(430),await r;e()&&this.ui.frozen;)await ho(100);e()&&await o(e)})}trip=0;guard(e){let t=++this.trip,n=()=>t===this.trip,r=0,i=()=>n()&&(this.going||!!this.leave),a=e=>{clearInterval(o),i()&&(console.warn(`換場失敗`,e),this.trip++,this.layN++,this.waitN++,this.mid=this.going=this.rush=!1,this.leave=null,this.ui.fade(!1),this.st=`load`,this.onBroken())},o=setInterval(()=>{i()?!document.hidden&&!this.ui.frozen&&++r>45&&a(`等太久`):clearInterval(o)},1e3);e(n).then(()=>clearInterval(o),a)}mid=!1;layN=0;checkpoint=null;*lay(e,t,n,r,i=!1){let a=this.checkpoint,o=n;n&&(!this.save.ck||this.save.ck.m!==e.id||this.save.ck.i!==t||this.save.ck.tp&&e.intro!==`d_`+this.save.ck.tp||mn(this.save,h(this.save.ck))||a&&(this.st===`pause`||this.st===`fail`)&&h(a)!==h(this.save.ck))&&(n=!1,t=0),i?this.layN++:(this.clear(),this.st=r?`drive`:`load`,this.T=0),this.m=e,this.i=t,this.backS=0,this.failWhy=``;let s=this.ui,c=this.w,l=this.save.ck,u=0,d=[],f;this.checkpoint=null,n&&l&&l.m===e.id&&l.i===t&&(!l.tp||e.intro===`d_`+l.tp)?(this.checkpoint=l,this.sc=[...l.sc],this.earn=l.cash,this.paid=l.paid??0,this.clk=l.t,this.guests=[...l.guests??[0,0]],this.vends=l.vends??0,f=l.pos,u=l.at??(t===0&&e.job===`clear`&&!l.clr?e.ev.find(e=>e.k===`tree`)?.s??0:0),d=[...l.clr??[]]):(this.sc=[100,100,0,0,0,0],this.earn=this.paid=0,this.clk=0,o||t!==0||l?.m!==e.id||l.tp&&e.intro!==`d_`+l.tp||(e.id===`s6`&&this.save.advances?.[h(l)]===0&&delete this.save.advances[h(l)],this.save.ck=null));let p=e.steps[t],g=e.id===`s6`&&this.checkpoint;if(g&&p?.k===`stop`&&f!==void 0&&f>p.s+170){let n=e.steps[t-1];n?.k===`pass`&&(f=g.pos=n.s,g.vel=0,g.brake=1,g.rev=1)}g&&f!==void 0&&(g.rev!==-1&&(g.vel??0)<-.25||g.rev===-1&&p?.k===`stop`&&f<p.s-12)&&(g.vel=0,g.brake=1,g.rev=1),this.code=this.checkpoint?.code??0,this.aided=!!this.checkpoint?.aided,this.mail=(this.checkpoint?.mail??[]).filter((t,n,r)=>r.indexOf(t)===n&&e.ev.some(e=>e.k===`bag`&&e.s===t)),this.bags=[this.mail.length,0];let _=e.p,v=e.s,y=1,b=0;for(let n=0;n<t;n++){let t=e.steps[n];b=0,t.k===`switch`?(_=t.to,v=t.p.len-t.park,y=-y):(_=t.p,v=t.s,t.k===`pass`&&(b=t.v))}u&&(v=Math.max(v,u+6),b=0),f!==void 0&&(v=f,b=l?.vel??0),this.cleared=u,this.clr=d,i||this.rig(e.kinds,_,v,y,!!(e.fog||e.eve)),b&&(this.sim.u.fill(b*y),this.sim.brake=0,this.sim.bc.fill(0)),g&&f!==void 0&&(this.sim.rev=g.rev??1,!g.rev&&p?.k===`stop`&&f>=p.s&&(b=0,this.sim.u.fill(0)),this.sim.brake=g.brake??+!b,this.sim.bc.fill(this.sim.brake)),yield;let x=this.profile(e);this.legs=x.L,this.base=x.base,this.prof={len:x.len},this.leg=this.legs.findIndex(e=>e.p===_&&v>=e.a-60&&v<e.b-1),this.leg<0&&(this.leg=0),e.timber&&(this.leg=this.legIx(_));let S=e.id===`s1`||e.id===`s3`||e.id===`s4`,C=e.intro===`d_market`,w=e.id===`m1`||e.id===`r1`;R.uSe.value.w=S?1:C?2:w?3:e.id===`t1`?4:e.id===`f1`?5:0,yield;let T=this.lookOf(e),E=T?or[T]:null,D=!e.eve&&e.id.startsWith(`d-`)&&e.job!==`plow`||e.id===`m1`,O=e.fog?e.mood:e.timber===`mill`?`seadawn`:E&&D?E.mood:e.mood,k=E&&D?e.wet*.4:e.wet;this.season(e.id===`t1`?`maple`:T),c.env.rainT=E&&D?0:e.rain,c.env.extraFogT=0,c.env.seaOn=!!e.sea||D&&T===`sea`,c.env.cy.value=e.sea?226:_n[e.intro.slice(2)]??226,yield,i?c.env.set(O,!1,1.5):c.env.set(O,!0),yield,this.wetT=k,this.sim.wet=k,this.sim.burn=e.id===`m1`?.75:.85,this.roll=i?2:0,this.sim.kick=e.job===`log`?1.8:3.4,this.launch=c.heavy=i?4:0,this.sim.mercy=this.falls2,this.nightT=E&&D?+E.dark:O===`night`||O===`snownight`?1:O===`storm`?.35:O===`dusk`?.4:O===`mist`?.12:O===`alpenglow`?.15:0,i||(this.night=this.nightT);let A=!!E?.se[0];if(this.birds=A||this.nightT>.9?0:E&&D?.8:O===`morning`?1:O===`mist`?.5:O===`dusk`?.3:0,this.bugs=A?0:O===`dusk`||this.nightT>.9?1:O===`morning`||O===`sakura`?.35:0,this.bolts=+(O===`storm`),this.bolt=5,this.sim.bend=null,yield,t===0&&_===U&&v===128){this.come=158;let e=this.others(this.sim.tune.diesel?[`steam`,`tender`]:[`diesel`,`wood`]);for(let t of e)nv(t),yield;c.opp.setup(e);for(let e of c.opp.cars)e.dirt=.3;c.opp.g.visible=!0,this.greet(0)}else this.come=-1;if(c.tr.dress&&(S||C||w)&&(yield*c.tr.dress(e.id,C),C))for(let[e,t]of c_){for(let n of[-1,1]){let r=e+n*1.85,i=t*(n<0?8.25:6.36),a=c.at(U,r,i),o=this.person(n<0?3:1,U,r,i,0,U.at(U.th,r)+n*t*1.57);o.g.position.y=c.hf.height(a.x,a.z),o.rig.slow=!0}yield}this.side.set(!e.eve&&!e.fog&&!e.chase&&!c.env.rainT&&this.nightT<.7),yield;for(let t of e.ev){let e=this.event(t);e&&!(e.p===_&&e.s<v-(t.k===`bag`?30:5))&&!(this.legIx(e.p)<this.leg)?this.ev.push(e):e?.off?.(),yield}i&&this.snowM===e?(this.snowRun&&(yield*this.snowRun),this.snowRun=null):e.kinds[0]===`plow`&&(i&&(this.snow.clear(),this.snowRun=null),yield*this.snow.lay(e.ev,e.p,v,this.save.up.rotor,this.checkpoint?.figs)),yield,s.inp.reg=g||!this.did(`regUp`)?0:b?.5:i?.3:0,s.inp.brake=g?this.sim.brake:b||i?0:1,s.inp.hand=s.inp.sand=s.inp.inj=!1,s.inp.whistle=0,s.sync(),s.screen(``),i&&s.el.hud.classList.add(`staging`),s.navigation(!1),s.show(!0),yield,this.guide=new Ee;let ee=this.checkpoint?.armed;if(ee!==void 0&&this.ev.some(e=>e.e.k===`bag`&&e.s===ee&&!this.mail.includes(e.s))){this.guide.mail=ee,this.armT=1/0;for(let e of c.train.cars)e instanceof d0&&(e.out=1)}e.id===`m1`&&v>e.s+20&&(this.guide.previewed=!0),this.guide.steps=e.eve?e.eve===`lake`?[`meet`,`guests`,`bloom`]:[`car`,`couple`,`wheel`]:e.fog?[`lamp`,`push`,`sun`]:e.timber?[`log`,e.timber===`storm`?`sw`:`car`,`stn`]:e.chase?[`car`,`couple`,`halt`]:e.id===`m1`?[`cow`,`horn`,`stn`]:[`wheel`,e.id===`s6`?`lamp`:e.id===`m4`?`horn`:e.job===`mail`?`bag`:this.plow?`flake`:e.ev.some(e=>e.k===`cow`)?`horn`:e.steps.some(e=>e.k===`switch`)?`sw`:`car`,e.job===`market`?`bag`:e.id===`m4`?`halt`:`stn`],s.fit(!!this.save.set.leftHand),!b&&!g&&(s.inp.reg=s.inp.brake=0,s.sync()),this.slowK=1,this.herd=-1,c.mode=this.save.set.cam===1?1:2,c.oy=c.op=0,i||c.cut(),this.au.play(this.past(e,_,v)),yield;for(let e=0;e<2;e++)this.side.update(0,0,v,_===U,()=>{}),yield;let j=fs.find(e=>So[e.path]===_&&Math.abs(e.stop-v)<6);for(let t of this.ev)e.id!==`m1`&&t.p===_&&(t.e.k===`cow`||t.e.k===`animal`)&&t.s-this.front>122&&t.s-this.front<340&&(t.upd(0),yield);if(j&&(i||this.crowd(j,`start`),this.spawned.add(j.id)),t===0&&f===void 0&&e.begin===`med`&&this.loadMed(j),yield,e.timber){let n=this.checkpoint?.timber,r=e.p.at(e.p.th,e.s);c.ter?.yard.set(e.p.x[e.s],e.p.z[e.s],Math.cos(r),Math.sin(r)),this.timber=new Ty(c,s,this.au,e.timber===`storm`,e.steps.at(-1).s,n,()=>this.st===`drive`&&!s.frozen&&!this.mid,e=>{e?(this.guide.awaitInput=!1,this.got(`hoist`),this.joy()):this.timber?.load.misses&&++this.guide.wrong===2&&(this.guide.slow=1.6),this.point(!1,this.sim.s)},e.id===`t1`||e.id===`t2`),t&&!n&&this.timber.jump(),this.sim.cars.slice(1).forEach(t=>t.mass=e.timber===`storm`?19:15),s.inp.reg=0,s.inp.brake=this.sim.brake=n&&b?this.checkpoint?.brake??0:0,this.sim.sandLeft=n?.sand??1,this.sim.brakeHeat=n?.heat??0,this.sim.bc.fill(s.inp.brake),s.sync(),this.checkpoint||this.point(!1,this.sim.s),yield}if(e.eve){c.zoom>1&&(c.zoom=1,c.cam.clearViewOffset());let t=e.eve===`lake`;for(let e of t?[`diesel`,`wood`]:[`coach`,`coach2`,`view`])nv(e),yield;let n=this.eve=new hy(c,t,e.steps[0].s,this.checkpoint?.eve);if(this.sim.path=n.path,this.guide.eve=!0,s.root.classList.add(`eve`,`fogRun`),yield*n.build(),t){this.night=this.nightT=1,c.env.set({...cg.stars,sunI:1.05,envI:1.76,hor:3491705,fogD:.0036,fogH:34,fog:2438753},!0);for(let e=0;e<9;e++){let t=new yv(e===3?1:e%6),n=new m;t.dir=Math.PI/2,t.t=e*1.37,n.position.set(.49,.63,[-1.97,0,1.97][e%3]),n.rotation.z=-.46,n.add(t.g),c.train.cars[2+Math.floor(e/3)].g.add(n),this.windows.push({g:n,p:t}),yield}let e=n.forks[2].at;for(let t=0;t<2;t++){let r=this.person(t,n.side,e+50-9*t,3.3,.55,n.side.th[e+51]-Math.PI/2);r.wantWave=1,n.family.push(r)}}s.inp.reg=+!!b,s.inp.brake=0,s.sync(),this.place(0),n.update(this.sim,0,0),this.checkpoint||this.point(!1,v),yield}if(e.fog){c.zoom>1&&(c.zoom=1,c.cam.clearViewOffset()),c.opp.setup([`diesel`,`coach`]),this.night=this.nightT=.52;let t=this.fog=new yy(c,e.steps[0].s,this.checkpoint?.fog,e.id===`f1`);s.root.classList.add(`fogRun`),yield;for(let[e,t]of[[1,-2.955],[3,-.985],[0,0],[2,1.97],[5,2.955]]){let n=new yv(e),r=new m;n.dir=-Math.PI/2,n.t=e*1.7,n.wantWave=+(e===3),r.position.set(-.48,.61,t),r.rotation.z=.46,r.add(n.g),c.opp.cars[1].g.add(r),this.windows.push({g:r,p:n}),yield}s.inp.reg=b?t.notch(this.front):0,s.inp.brake=0,s.sync(),t.touching=t.phase===1&&this.front>=2409.997,t.update(this.sim,0,0),c.cut(),this.checkpoint||this.point(!1,this.sim.s),yield}if(e.chase){let t=e.chase===`night`,n=this.checkpoint?.chase;c.opp.setup([t?`coach`:`wood`]),c.opp.g.visible=!0,c.opp.dist=0;let r=this.chase=new by(t,e.steps[0].s,this.front,c.opp.loco.len+.1,n);if(this.rescueScene=new Ey(c,r),this.latch=!1,this.finale=0,this.bridgeAlarm=!1,t){c.env.set({...cg.night,sunI:1.32,envI:2.25,hor:3162977},!0);for(let[e,t]of[[1,-1.97],[3,1.97],[2,0]]){let n=new yv(e),r=new m;n.dir=Math.PI/2,n.wantWave=n.wave=1,n.t=e,r.position.set(.48,.6,t),r.rotation.z=-.46,r.add(n.g),c.opp.loco.g.add(r),this.windows.push({g:r,p:n})}}s.inp.brake=this.sim.brake=n?.brake??0,s.inp.reg=this.sim.reg=n?.reg??0,this.sim.bc.fill(s.inp.brake),s.sync(),s.root.classList.add(`rescue`),this.rescueScene.update(0,this.front),this.checkpoint||this.point(!1,this.sim.s),yield}this.plan(0),yield}past(e,t,n){let r=this.w,i=r=>e.ev.some(e=>e.k===r&&e.p===t&&(e.e??e.s)<n-5);return i(`glow`)?(this.clouds(),r.env.season(0,[1,0,0],!1),r.env.rainT=0,r.env.set(`alpine`,!0),`dawn`):i(`ava`)?(this.nightT=this.night=.6,`mist`):(e.id===`m3`&&i(`rock`)&&(r.env.set(`rift`,!0),r.env.rainT=.32,this.nightT=this.night=.25,this.wetT=this.sim.wet=.55,this.bolts=0),e.music)}roll=0;waitN=0;going=!1;legIx(e){return this.legs.findIndex(t=>t.p===e)}cleared=0;code=0;aided=!1;routing=!1;beginCode(){if(this.m.id!==`s6`||!_4[this.i]||this.code>=_4[this.i].length)return;this.routing=!0,this.guide.key=``,this.ui.root.classList.add(`routing`);let e=this.ui;e.letGo(!0),e.hush(),this.plan(0),this.point(!1,this.sim.s)}signalTap(e,t=!1){if(!this.routing||this.st!==`drive`||this.ui.frozen)return;let n=_4[this.i];e===n[this.code]?(this.aided||=t,this.code++,this.au.bell(660+e*165,.12),this.routing=this.code<n.length,this.ui.root.classList.toggle(`routing`,this.routing),!this.routing&&!this.aided&&this.got(`dispatch`),this.point(!1,this.sim.s)):(this.ui.buzz(40),this.au.clank(.35),++this.guide.wrong===2&&(this.guide.slow=1.6))}point(e=!1,t){let n=this.m.id===`s6`,r=this.checkpoint;if(n&&t!==void 0){let e=this.step;if(this.sim.rev===this.sim.facing&&this.sim.v*this.sim.facing<-.25||e.k===`stop`&&this.sim.rev===-1&&t<e.s-12||this.failWhy||this.sim.derail||e.k===`stop`&&t>=e.s-95&&(t>e.s+170||this.sim.rev!==-1||this.sim.v>0))return}e&&(this.clk=0),this.checkpoint={...this.m.job===`mail`?{mail:[...this.mail],armed:this.armT===1/0?this.guide.mail:void 0}:{},...this.eve?{eve:this.eve.save()}:{},...this.fog?{fog:this.fog.save()}:{},...this.timber?{timber:this.timber.load.save(this.sim),brake:this.ui.inp.brake}:{},...this.chase?{chase:this.chase.save(this.ui.inp)}:{},...n?{code:this.code,aided:this.aided,rev:this.sim.rev,brake:this.ui.inp.brake}:{},tripId:this.checkpoint?h(this.checkpoint):Math.max(Date.now(),(this.save.expired??0)+1).toString(36)+`-`+Math.random().toString(36).slice(2),m:this.m.id,i:this.i,t:this.clk,cash:this.earn,sc:[...this.sc],paid:this.paid,tp:this.m.id.startsWith(`d-`)?this.m.intro.slice(2):void 0,figs:[...this.snow.did],at:this.cleared||void 0,clr:this.clr.length?[...this.clr]:void 0,pos:t,vel:t===void 0?void 0:n?this.sim.v:Math.abs(this.sim.v),guests:this.guests[1]?[...this.guests]:void 0,vends:this.vends||void 0};let i=this.save.ck;if(mn(this.save,h(this.checkpoint))||i&&i!==r&&(ha(this.checkpoint,i)||i.m===this.m.id&&i.tp===this.checkpoint.tp&&h(i)!==h(this.checkpoint)))return;let a=this.save.advances??={};a[h(this.checkpoint)]??=this.paid,this.save.ck=this.checkpoint,N(this.save)}advance(){if(this.joy(),this.i++,this.cleared=0,this.i>=this.m.steps.length)this.finish();else{if(this.legIx(this.sim.path)>=0){for(let e=this.legs.length-1;e>=0;e--)if(this.legs[e].p===this.sim.path&&this.sim.s>=this.legs[e].a-30){this.leg=e;break}}this.still=0,this.m.id===`s6`?(this.code=0,this.aided=!1,this.beginCode()):this.point(!1,this.timber?this.sim.s:void 0)}}person(e,t,n,r,i,a){let o=new yv(e),s=this.w.at(t,n,r,i);return o.g.position.copy(s),o.dir=a,o.g.rotation.y=-a,o.update(0),this.w.sc.add(o.g),this.folk.push({p:o,path:t,s:n,n:e}),o}waving(e){for(let t of this.windows)t.p.update(e),t.p.rig.b.head.rotation.x=.42}riders(){let e=this.w.train.cars.filter(e=>e instanceof x1),t=this.w.train.loco;this.save.pax.slice(0,4).forEach((n,r)=>{let i=!r&&t instanceof _1,a=i?t:e[+(r>2)]??e[0];if(!a)return;let o=new yv(n),s=new m;o.dir=-Math.PI/2,o.g.rotation.y=Math.PI/2,o.wantWave=o.wave=1,o.t=r*1.7,i?(s.position.set(-.5,1.09,2.45),s.rotation.z=.36):(s.position.set(-.5,.66,[-2.95,-2.95,.985,-.985][r]),s.rotation.z=.5),s.add(o.g),a.g.add(s),this.windows.push({g:s,p:o})})}crowd(e,t){this.m.job&&this.m.job!==`pax`&&t===`wait`&&(t=`off`);let n=So[e.path],r=e.side,i=e=>n.at(n.th,e)-r*Math.PI/2,a=(this.w.tier===2?3:2)+ +(y(this.save.town[e.id]??0)>=3),o=this.person(4,n,e.stop-5,r*3.1,.455,i(e.stop));if(t===`start`&&(o.wantWave=1,this.walkers.push({p:o,t:9,go:()=>{o.wantWave=0},on:!1})),t===`wait`||t===`idle`){let t=this.w.train.cars.findIndex(e=>e.name.includes(`檜木`)||e.name.includes(`觀景`)),o=this.w.train.off[Math.max(t,0)]??12;for(let t=0;t<a;t++)this.person([0,3,2,1][t],n,e.stop-o+3.8-t*1.15,r*(2.7+t%2*.5),.455,i(e.stop))}if(t===`off`&&(this.person(1,n,e.stop-20,r*3.3,.455,i(e.stop)).wantWave=1),e.id===`yd`)for(let[t,a]of[[0,-9],[3,-10.2]])this.person(t,n,e.stop+a,r*3.2,.455,i(e.stop)).wantWave=1}door(e,t,n,r,i){return y4(n*i.side*this.sim.facing,r,t).applyMatrix4(this.w.train.cars[e].m)}coachAt(){return this.w.train.cars.findIndex(e=>e.name.includes(`檜木`)||e.name.includes(`觀景`))}board(e,t){let n=this.coachAt(),r=So[e.path];if(n<0)return;let i=this.folk.filter(t=>t.path===r&&Math.abs(t.s-e.stop)<40&&t.p!==this.folk.find(t=>t.s===e.stop-5)?.p).slice(0,4);if(!t&&i.length&&(this.save.pax=i.map(e=>e.n),N(this.save)),!t)i.forEach((t,r)=>this.walkers.push({p:t.p,t:.5+r*1.25,on:!1,go:()=>{t.p.wantWave=0,t.p.go([this.door(n,-3.8,1.5,.455,e),this.door(n,-3.8,.55,.85,e)])},end:()=>{t.p.g.visible=!1}}));else for(let t=0;t<(this.w.tier===2?3:2);t++){let i=this.person([2,0,5][t],r,e.stop,0,.85,0);i.g.position.copy(this.door(n,-3.8,.5,.85,e)),i.g.visible=!1;let a=this.w.at(r,e.stop-this.w.train.off[n]+6+t*1.3,e.side*(3.2-t*.3),.455);this.walkers.push({p:i,t:.8+t*1.4,on:!1,go:()=>{i.g.visible=!0,i.go([this.door(n,-3.8,1.5,.5,e),a])},end:()=>{i.wantWave=1}})}}loadMed(e){let t=this.w.train.cars.findIndex(e=>e.name===`貨車`),n=So[e.path];if(t<0)return;this.sim.brake=1;let r=0;for(let i=0;i<3;i++){let a=this.person([0,5,2][i],n,e.stop-this.w.train.off[t]+2+i*1.3,e.side*3.4,.455,0);a.hold(this.crates[i]),this.walkers.push({p:a,t:.3+i*1.5,on:!1,go:()=>a.go([this.door(t,.15,1.75,.455,e),this.door(t,.15,1.38,.455,e)]),end:()=>{a.hold(null),this.au.shovel(),r++,a.go([this.w.at(n,e.stop-this.w.train.off[t]-3-i,e.side*3.3,.455)])}})}{let r=this.w.train.off[t],i=this.sim.s-r;this.w.override={p:this.w.at(n,i+7.5,e.side*3.9,2),t:this.w.at(n,i+.4,e.side*1.8,1.25),fov:48},this.w.cut()}this.hold(()=>r>=3,()=>{this.talk(`go`),this.talk(`storm`)})}unloadMed(e){let t=this.w.train.cars.findIndex(e=>e.name===`貨車`),n=So[e.path];if(!(t<0))for(let r=0;r<2;r++){let i=this.person([5,2][r],n,e.stop,0,.455,0);i.g.position.copy(this.door(t,.15,1.4,.455,e)),i.g.visible=!1,i.hold(this.crates[r]),this.walkers.push({p:i,t:1.6+r*1.8,on:!1,go:()=>{i.g.visible=!0,i.go([this.door(t,.15,2,.455,e),this.w.at(n,e.stop-14+r*2,e.side*3.6,.455)])}})}}platform(e,t){let n=So[e.path],r=Math.max(this.coachAt(),1),i=this.sim.s,a=e.side,o=this.w.train.off[r];this.w.override=t?{p:this.w.at(n,i+10,a*.9,3.1),t:this.w.at(n,i-8,-a*2.4,1.3),fov:52}:{p:this.w.at(n,i-o+12,a*3.9,2.15),t:this.w.at(n,i-o+1.5,a*1.7,1.35),fov:50}}stall=null;guests=[0,0];wares={};leavers=[];vends=0;ware(e){let t=this.wares[e];if(!t){let n=new K;t0(n,e,`paint`),t=this.wares[e]=n.build(this.w.tr.M,!1)}let n=t.clone();return n.scale.setScalar(1.25),n}vend(e){let t=this.w,n=this.ui,r=t.train.cars.findIndex(e=>e instanceof h0),i=e.side*this.sim.facing,a=(e,n,a=.455)=>y4(n*i,a,e).applyMatrix4(t.train.cars[r].m),o=y4(),s=[-2.07,-.88,.1],c=this.vends++,l=!this.save.got.includes(`market`)&&c===0||!this.did(`sell`),u=mo(977+c*31+this.save.runs%997);n.root.classList.add(`chase`,`vend`),t.override={p:a(-.62,-.42,2),t:a(-.88,2.2,1.6),fov:57},t.cut();let d=T1.slice(0,l?3:c===0?4:5),f=l?6:8;this.guests[1]+=f,this.leavers=[];for(let t of this.folk)t.path===So[e.path]&&Math.abs(t.s-e.stop)<30&&(t.p.g.visible=!1);this.stall=new n0(n.root,{guest:(t,n)=>{let r=this.person([0,3,2,1,5,4][n%6],So[e.path],e.stop,0,.455,0),i=n%2?1:-1;return r.g.position.copy(a(s[t]-2.6+i*.8,4.1)),r.dir=-Math.atan2(0,1),r.pace=2.3,r.go([a(s[t]-.5,2.6),a(s[t],1.86)]),r},leave:(e,t)=>{t&&e.hold(this.ware(t)),e.pace=1.7;let n=e.g.position.distanceTo(a(4,1.86))<4?1:-1;e.go([a(-.85+n*2.2,3.1),a(-.85+n*9,3.7)]),this.leavers.push(e)},head:(e,n)=>(o.copy(e.g.position),o.y+=1.98,o.project(t.cam),o.z>1?null:(n[0]=(o.x*.5+.5)*us,n[1]=(.5-o.y*.5)*fo,n)),sold:(e,t,r)=>{this.gain(e,e=>{this.au.coin(Math.min(5,1+(this.stall?.run??1))),n.plus(e,t,r)}),n.buzz(14)},miss:()=>{n.buzz([20,40,20]),this.au.clank(.25)},hit:e=>{this.guests[0]++,e||this.got(`sell`)}},d,f,u,l)}hold(e,t,n=!1){this.dw={t:0,end:e,fin:t,quiet:n},this.guide.go=!1,this.guide.own=0;let r=this.ui;r.inp.reg=0,r.inp.brake=1,r.sync()}arrive(e,t){let n=this.sim,r=this.clk-e.par,i=Math.abs(t),a=z(100-Math.max(0,i-.6)*11,0,100),o=z(100-Math.max(0,r)*1.4,0,100);this.sc[2]+=a,this.sc[3]++,this.sc[4]+=o,this.sc[5]++,this.gain(Math.round(a*.3),()=>{i<2.5&&this.au.coin(i<.8?5:2)}),this.redo=!1,this.falls2=0,this.ui.pop([.8,2.5,6].map(e=>i<e?B.star:B.star0).join(``)),this.au.bell(880,.12),n.u.fill(0),n.rev=n.facing,this.joy();let s=this.i===this.m.steps.length-1;e.st.kind;let c=()=>this.walkers.every(e=>!e.on&&e.t>900);if(this.timber)this.au.ratchet(),this.ui.buzz([25,45,25]),c=()=>this.dw.t>3;else if(e.load===`off`)this.board(e.st,!0),this.m.begin===`med`&&(this.unloadMed(e.st),this.talk(`med_ok`));else if(e.load===`cargo`)this.board(e.st,!0),this.talk(this.m.job===`mail`?`mail_ok`:this.m.job===`log`?`log_ok`:`clear_ok`);else if(e.load===`stall`)this.vend(e.st),c=()=>!this.stall||this.stall.done;else if(e.load!==`meet`)this.board(e.st,!1);else{this.board(e.st,!0),this.clk>e.par?this.talk(`meet_late`):this.talk(`meet_ok`);let t=c;c=()=>t()&&(!this.oppOn||this.oppS<e.s-50)}!this.timber&&e.load!==`stall`&&this.platform(e.st,e.load===`meet`),this.hold(()=>c(),()=>{if(this.stall&&(this.stall=null,this.ui.root.classList.remove(`chase`,`vend`)),s){this.i++,this.finish();return}this.advance(),this.clk=0,this.point(!0);let t=this.folk.find(t=>t.s===e.s-5);t&&(t.p.wantWave=1,this.walkers.push({p:t.p,t:8,go:()=>{t.p.wantWave=0},on:!1})),this.ui.inp.brake=0,this.ui.sync()},e.load===`stall`)}signalStopped(e){return e<70&&Math.abs(this.sim.v)<.12}hornCleared(e,t){if(this.auto)return this.sim.whistle>.3;if(e!==`cow`&&e!==`cross`&&e!==`spur`&&(e!==`animal`||this.m.id!==`m1`))return!0;let n=this.guide;return n.honked!==t||this.sim.whistle<.3?!1:(n.manual&&(this.got(`cord`),this.got(e),this.joy()),!0)}event(e){let t=this.w,n=this,r=this.ui,i={e,haz:!0,done:!1};if(e.k===`cross`){let r=t.tr.crossing,a=e.p??U,o={...r,s:a===U?r.s:U.len-r.s},s=0,c=0,l=0,u=0,d={...i,s:o.s,p:a,haz:!1,upd:e=>{let t=o.s-n.front,r=t<210&&o.s>n.rear-10;if(r||l||!c){l=H(l,+!!r,1.6,e),!r&&l<1e-4&&(l=0);for(let e of o.arms)e.rotation.z=-e.userData.e*1.4*(1-l);for(let e=0;e<o.lights.length;e++)o.lights[e].emissiveIntensity=r&&(Math.floor(n.T*2.4)+e)%2?9:0;r||(c=-1)}r&&(c-=e)<0&&(c=.42,t>-30&&n.au.bell(1040,.1*z(1.2-Math.abs(t)/220)));let i=n.T<n.herd;t<180&&t>20&&u===0&&!i&&n.talk(`cross`),!u&&t<180&&t>0&&!i&&n.hornCleared(`cross`,o.s)&&(s+=n.auto?e:.46),s>.45&&!u&&(u=1,d.cleared=!0,n.bonus(20),n.talk(`cross_ok`)),t<0&&!u&&(u=2,n.sc[1]-=8,n.talk(`cross_no`)),!r&&t<0&&(d.done=!0)},off:()=>{for(let e of o.arms)e.rotation.z=-e.userData.e*1.4;o.lights.forEach(e=>{e.emissiveIntensity=0})}};return d}if(e.k===`animal`){let r=[],a=0,o=0,s=0,c=t.ground(e.p,e.s),l={...i,s:e.s,p:e.p,upd:i=>{let u=e.s-n.front;if(!r.length&&u<340){let n=mo(e.s);for(let i=0;i<e.n;i++){let a=new vv(e.kind,c),o=t.at(e.p,e.s+3+i*2.6,(n()-.5)*1.5);a.x=o.x,a.z=o.z,a.dir=n()*6.28,a.t=n()*9,t.sc.add(a.g),r.push(a)}}for(let e of r)e.update(i);u<185&&a===0&&(a=1,n.talk(e.kind===`deer`?`deer`:`goat`,25,!0)),a<2&&u<190&&n.hornCleared(`animal`,e.s)&&(o+=!n.auto&&n.m.id===`m1`?.46:i);let d=u<14+Math.abs(n.sim.v)*1.5;if(a<2&&r.length&&(o>.3||d)){let i=o>.3;a=2;let s=e.p.at(e.p.th,e.s),c=t.at(e.p,e.s,-7),u=t.at(e.p,e.s,7),d=e.p.at(e.p.y,e.s),f=Math.abs(t.hf.height(c.x,c.z)-d)<Math.abs(t.hf.height(u.x,u.z)-d)?-1:1;r.forEach((e,t)=>e.scare(s+f*(1.15+t*.14),(i?.15:.02)+t*(i?.28:.1))),e.kind===`deer`?n.au.bark():n.au.bleat(),i?(n.bonus(30),n.talk(`anim_ok`)):(n.sc[1]-=10,n.sc[0]-=6,n.talk(`anim_near`,5,!0)),l.haz=!1}a===2&&(s+=i)>11&&(l.done=!0,l.off())},off:()=>{for(let e of r)t.sc.remove(e.g),e.rig.mesh.skeleton.dispose();r=[]}};return l}if(e.k===`fog`){let r={...i,haz:!1,s:e.a,p:e.p,upd:()=>{let i=n.front,a=i>e.a&&i<e.b;t.env.extraFogT=a?.02:0,a&&n.talk(`fog`,999),i>e.b+10&&(r.done=!0)},off:()=>{t.env.extraFogT=0}};return r}if(e.k===`slick`){let t={...i,haz:!1,s:e.a,p:e.p,upd:()=>{let r=n.front;n.slick=r>e.a&&r<e.b,r>e.a-70&&n.talk(`leaf`,999),r>e.b&&(t.done=!0,n.slick=!1)},off:()=>{n.slick=!1}};return t}if(e.k===`signal`){let r=0,a=null,o=0,s=0,c=this.sig;c.set(`dark`);let l=t.at(e.p,e.s+5,-2.5);l.y=Math.max(t.hf.height(l.x,l.z),l.y-.5);let u={...i,s:e.s,p:e.p,upd:i=>{let d=e.s-n.front;if(!a&&d<330&&(a=n.person(4,e.p,e.s+6,-6.2,0,0),a.g.position.y=t.hf.height(a.g.position.x,a.g.position.z)),d<270&&n.talk(`sig`,999),r<2&&((r=+!!n.signalStopped(d))==1&&n.hornCleared(`signal`,e.s)?s+=i:s=0,s>.35&&(r=2,u.waitingFlag=!0,o=0,a?.go([l]))),r===2&&(o+=i,a?.done&&o>1.2)){r=3,o=0;let t=n.flag;a.rig.b.a2R.add(t),t.position.set(0,-.3,-.05),t.rotation.set(0,0,-1.6),a.wantWave=1,a.dir=e.p.at(e.p.th,e.s)+Math.PI,n.talk(`sig_ok`,5,!0),n.bonus(40),u.haz=!1}r===3&&(o+=i,a&&(a.dir=H(a.dir,e.p.at(e.p.th,e.s)+Math.PI,3,i)),d<-40&&(u.done=!0,c.set(`green`))),r<3&&d<-4&&n.fail(`signal`)},off:()=>{c.set(`green`)}};return u}if(e.k===`rock`){let r=[],a=0,o=0,s=new F,c=new vn,l=y4(1,.2,0).normalize(),u=this.rockM,d={...i,haz:!1,s:e.s,p:e.p,upd:i=>{let f=e.s-n.front;if(a===0&&f<165){a=1,d.haz=!0;let i=t.at(e.p,e.s,-10),o=t.at(e.p,e.s,10),s=t.hf.height(i.x,i.z)>t.hf.height(o.x,o.z)?-1:1,c=mo(31);for(let n=0;n<9;n++){let i=.22+c()*.3+(n<2?.16:0),a=e.s+c()*7,o=n<5?(c()-.5)*1.7:s*(1.6+c()*1.6),l=t.at(e.p,a+c()*4-2,s*(10+c()*5));l.y=t.hf.height(l.x,l.z)+1;let u=t.at(e.p,a,o);u.y=Math.abs(o)<1.3?u.y-.16+i*.7:t.hf.height(u.x,u.z)+i*.4,r.push({s:a,x:o,r:i,t:-n*.13,d:1.35+c()*.5,a:l,b:u,rot:c()*6,out:0,y:u.y})}u.visible=!0,u.count=r.length,n.talk(`rock`,999,!0),n.w.shake=1.6,n.au.thunder(.6)}if(a){let p=0,m=!1,h=n.front,g=Math.abs(n.sim.v);r.forEach((r,a)=>{if(r.t<r.d){let e=r.t;r.t+=i;let o=z(r.t/r.d),u=r.a.clone().lerp(r.b,o*(.55+.45*o));if(u.y=V(r.a.y,r.b.y,o*o)+Math.abs(Math.sin(o*8))*(1-o)*1.1,r.rot+=i*9*(1-o*.6),s.compose(u,c.setFromAxisAngle(l,r.rot+a),y4(r.r,r.r,r.r)),e<r.d&&r.t>=r.d){n.au.rock(.35+r.r),n.w.shake=Math.max(n.w.shake,r.r*1.6);for(let e=0;e<3;e++)t.puffs.add(u.x,u.y,u.z,(Math.random()-.5)*2,.8,(Math.random()-.5)*2,{life:1.4,s0:.3,s1:1.7,a:.4,col:[.5,.45,.38]})}}else{if(Math.abs(r.x)<1.15){if(p++,h>r.s-r.r){if(g>4.4&&n.st===`drive`){n.fail(`rock`);return}m=!0,o<=0&&(o=.25,n.au.rock(.25+g*.1),n.w.shake=Math.max(n.w.shake,.5)),r.s=h+r.r,r.x+=(Math.sign(r.x)||1)*g*i*(.16+r.r*.2),r.rot+=g*i/r.r}}else r.out<1&&Math.abs(r.x)<1.4&&(r.out=Math.min(1,r.out+i*1.4));let u=t.at(e.p,r.s,r.x+Math.sign(r.x)*r.out*1.5);u.y=Math.abs(r.x)<1.15?u.y-.16+r.r*.7:r.out>0&&r.out<=1&&Math.abs(r.x)<1.4?V(u.y-.16+r.r*.7,t.hf.height(u.x,u.z)+r.r*.4,r.out):r.y,s.compose(u,c.setFromAxisAngle(l,r.rot+a+r.out*3),y4(r.r,r.r,r.r))}u.setMatrixAt(a,s)}),u.instanceMatrix.needsUpdate=!0,o-=i,n.pushing=m,a===1&&g<2.7&&f<60&&(a=2,n.talk(`rock_push`,999,!0)),a<3&&p===0&&r.every(e=>e.t>=e.d)&&(a=3,n.pushing=!1,d.haz=!1,n.bonus(60),n.talk(`rock_ok`),n.m.id===`m3`&&(t.env.set(`rift`,!1,.3),t.env.rainT=.32,n.nightT=.25,n.wetT=.55,n.bolts=0)),f<-120&&(d.done=!0,d.off())}},off:()=>{u.visible=!1,n.pushing=!1}};return d}if(e.k===`cow`)return this.cows(e,i);if(e.k===`bend`)return this.curve(e,i);if(e.k===`tree`)return this.tree(e,i);if(e.k===`bag`)return this.post(e,i);if(e.k===`cornice`||e.k===`ice`||e.k===`glow`||e.k===`ava`||e.k===`fest`)return this.winter(e,i);if(e.k===`clear`){let a={...i,haz:!1,s:e.s,p:e.p,upd:()=>{let i=n.front;i>e.s&&i<4e3&&(t.env.seaOn||(t.env.seaOn=!0,t.env.rainT=.3,n.bolts=0),i>e.s+130&&t.env.rainT&&(t.env.set(`dawn`),t.env.rainT=0,n.wetT=.1,n.nightT=0,n.birds=.7,n.au.play(`dawn`,4)),i>2620&&(a.done=!0,n.talk(`sun`,999,!0),n.fast||r.big(`雲海日出`)))}};return a}if(e.k===`runaway`){let a=0,o=0,s=0;return{...i,haz:!1,s:e.s,p:e.p,upd:i=>{let c=n.front,l=n.sim,u=n.tv.set(1,.5,4.6).applyMatrix4(t.train.cars[0].m);if(a===0&&c>e.s&&(a=1,l.airFail=!0,l.brake=0,r.inp.brake=0,r.inp.reg=0,r.sync(),n.au.burst(1800,.3,2.6,.8,`highpass`,.003,.4),n.au.rock(.7),t.shake=1.5,n.talk(`burst`,999,!0),n.au.play(`runaway`,.5),r.big(`煞車失靈`),r.buzz([80,50,120]),n.point()),a&&(s+=i),a>=1&&s<3.5)for(let e=0;e<2;e++)t.puffs.add(u.x,u.y,u.z,(Math.random()-.5)*3,1,(Math.random()-.5)*3,{life:.9,s0:.15,s1:1.4,a:.5});if(a>=1&&l.reg>.02&&(l.reg=0),l.handHeat>.72&&n.talk(`heat`,14),a===1&&c>2060&&(a=2,n.talk(`spur`,999,!0)),a===2&&(n.hornCleared(`spur`,vo)&&(o+=n.auto?i:.55),o>.5&&(a=3,n.talk(`spur_ok`,999,!0),n.au.ratchet(),n.au.clank(.6),n.bonus(80))),(a===2||a===3)&&l.s>vo-6&&l.path===ns&&(a===3?(l.swapPath(wo),a=4):l.s>vo+30&&n.fail(`runaway`)),a===4){let e=0;for(let t of l.q)t*l.facing>To&&e++;if(l.drag=e?1.7*Math.min(1,e/2):0,e&&Math.abs(l.v)>.5){if(t.shake=Math.max(t.shake,z(Math.abs(l.v)/7)*1.4),Math.random()<.8)for(let e of[-1,1]){let n=y4(e*.6,.1,-2.6).applyMatrix4(t.train.cars[0].m);t.puffs.add(n.x,n.y,n.z,(Math.random()-.5)*2+e,1.6,(Math.random()-.5)*2,{life:1.5,s0:.3,s1:2.6,a:.5,col:[.7,.58,.4]})}Math.random()<.3&&n.au.burst(500,.5,.4,.3,`lowpass`)}}}}}return null}cows(e,t){let n=this.w,r=this,i=n.ground(e.p,e.s),a=e.p.at(e.p.th,e.s),o=[],s=0,c=0,l=0,u=n.at(e.p,e.s,0),d=n.at(e.p,e.s+1,0),f=e.p.at(e.p.y,e.s),p=t=>{let r=n.at(e.p,e.s,t);return Math.abs(n.hf.height(r.x,r.z)-f)},m=e.sd??(p(-7)<p(7)?-1:1),h=0,g={...t,s:e.s,p:e.p,upd:t=>{let f=e.s-r.front;if(Math.abs(r.sim.v),o.length<e.n&&f<340&&(r.m.id!==`m1`||f<150&&(fv(`buffalo`)||f<140))){let t=mo(e.s);for(let e=0;e<o.length;e++)t(),t();let r=f<140?e.n:o.length+1;for(let s=o.length;s<r;s++){let r=new vv(`buffalo`,i),c=n.at(e.p,e.s+1.2+s*1.5,(s-(e.n-1)/2)*1.5-m*.3);r.x=c.x,r.z=c.z,r.dir=a+m*(1.35+t()*.5)+(s===1?Math.PI:0),r.t=t()*9,r.pace=2.5,s===e.n-1&&e.n>2&&r.g.scale.setScalar(.64),r.rig.slow=!0,n.sc.add(r.g),o.push(r)}}if(h+=t,!t||s>=2||f<40||h>=(f>80?1/15:1/30)-1e-4){for(let e of o)e.update(h);h=0}if(f<-4&&s<3&&(s=3,g.haz=!1,l=0),s===0&&f<122){s=1,r.au.moo(.5),r.talk(`cow`,25,!0);for(let e of o)e.state=`alert`,e.delay=1e9}if(s>0&&s<3&&f<112&&f>3){let e=n.poi;e.n=1,e.side=-m,e.p.copy(d),e.p.y+=.9}s===1&&(r.herd=r.T+1,r.hornCleared(`cow`,e.s)&&(c+=.46),c>.3&&(s=2,o.forEach((e,t)=>{e.state=`alert`,e.delay=.1+t*.35,e.wantDir=a+m*(1.5+(t-1)*.16)}),r.au.moo(),r.guide.manual&&r.bonus(30),r.talk(`anim_ok`))),s===2&&(r.herd=r.T+1,l+=t,o.every(e=>Math.abs((e.x-u.x)*Math.cos(a)+(e.z-u.z)*Math.sin(a))>3.1)&&(s=3,g.haz=!1)),s===3&&((l+=t)>16||f<-90)&&(g.done=!0,g.off())},off:()=>{for(let e of o)n.sc.remove(e.g),e.rig.mesh.skeleton.dispose();o=[]}};return this.ui,g}firstSign;signFor(e){let t=Math.min(e.a+90,(e.a+e.b)/2);return function(e,t,n){let r=new K,i=new m;r.tint(.86),r.cylY(`paint`,0,1.05,0,.045,3.1,10),r.tint(.05),r.at(0,2.5,-.03,()=>r.box(`paint`,0,0,0,.98,.98,.025,.01),0,0,Math.PI/4),r.box(`paint`,0,1.52,-.03,.86,.52,.025,.01),i.add(r.build(n));let a=(e,t,n,r)=>{let i=y_.get(e);return i||y_.set(e,i=mh(new se({map:__(t,n,r),roughness:.55}),`text`)),i},o=`#f2c21c`,s=`#17130f`,c=new I(new dn(.92,.92),a(`a`+t,256,256,e=>{e.fillStyle=s,e.fillRect(0,0,256,256),e.fillStyle=o,e.fillRect(10,10,236,236),e.translate(128,128),e.rotate(-Math.PI/4),t||e.scale(-1,1),e.strokeStyle=s,e.lineWidth=26,e.lineCap=`butt`,e.beginPath(),e.moveTo(-34,78),e.lineTo(-34,20),e.quadraticCurveTo(-34,-28,14,-28),e.lineTo(26,-28),e.stroke(),e.fillStyle=s,e.beginPath(),e.moveTo(22,-66),e.lineTo(78,-28),e.lineTo(22,10),e.fill()}));c.position.set(0,2.5,-.012),c.rotation.z=Math.PI/4,i.add(c);let l=new I(new dn(.8,.46),a(`v`+e,256,148,t=>{t.fillStyle=o,t.fillRect(0,0,256,148),t.fillStyle=s,t.font=`800 128px Arial,sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(String(e),128,82)}));return l.position.set(0,1.52,-.012),i.add(l),i}(Math.round(e.v*b4/5)*5,e.p.at(e.p.k,t)>0,this.w.tr.M)}curve(e,t){let n=this.w,r=this,i=Math.min(e.a+90,(e.a+e.b)/2),a=e.p.at(e.p.k,i)>0,o=e.a-74,s=cn[0].ev.includes(e)?this.firstSign??=this.signFor(e):this.signFor(e);s.rotation.y=-e.p.at(e.p.th,o);{let t=a?-2.7:2.7;s.position.copy(n.at(e.p,o,t)),s.position.y=Math.max(n.hf.height(s.position.x,s.position.z),s.position.y-.5)}n.sc.add(s);let c=0,l=0,u=0,d=0;this.sim.bend={p:e.p,a:e.a,b:e.b,v:e.v};let f={...t,haz:!1,s:e.a,p:e.p,upd:t=>{let i=r.front,o=e.a-i,p=r.sim;if(Math.abs(p.v),s.visible=o<330&&o>-160,o<0&&i<e.b&&(d=1,c=Math.max(c,p.over),(l-=t)<0&&p.over>1.1&&(l=2.1,u++,r.au.scream(),r.ui.buzz([40,30,60])),p.over>1.12&&Math.random()<.7)){let e=n.train.cars[1+Math.floor(Math.random()*(n.train.cars.length-1))],t=y4(a?-.45:.45,.06,(Math.random()-.5)*5).applyMatrix4(e.m);n.puffs.add(t.x,t.y,t.z,(Math.random()-.5)*2,1.4+Math.random()*1.6,(Math.random()-.5)*2,{life:.5,s0:.07,s1:.02,a:1,col:[1,.5+Math.random()*.3,.16],add:1,buoy:-9,drag:.4})}d===1&&r.rear>e.b&&(d=2,u||r.bonus(20)),o<-400&&(f.done=!0,f.off())},off:()=>{n.sc.remove(s),s!==r.firstSign&&s.traverse(e=>{e.isMesh&&e.geometry.dispose()}),r.sim.bend?.a===e.a&&(r.sim.bend=null)}};return f}clouds(){this.m.id===`s3`&&(this.w.env.cy.value=cs.y[2372]-25,this.w.env.seaOn=!0)}winter(e,t){let n=this.w,r=this,i=this.ui,a=0,o=0,s=null,c=!1,l=(t,r,i)=>n.at(e.p,z(t,0,e.p.len),r,i).clone();if(e.k===`cornice`||e.k===`ice`){let n={...t,s:e.s,p:e.p,upd:()=>{let t=e.s-r.front;t<5?(n.done=!0,n.haz=!1):e.k===`ice`&&t<75&&!a&&r.hornCleared(`ice`,e.s)&&(a=1,n.haz=!1)}};return n}if(e.k===`glow`){let a={...t,haz:!1,s:e.s,p:e.p,upd:()=>{r.front<e.s||(a.done=!0,r.clouds(),n.env.season(0,[1,0,0],!1),n.env.rainT=0,n.env.set(`alpine`,!0),n.env.flash=1.1,r.au.play(`dawn`,2),r.au.bell(1175,.1),r.au.bell(1568,.08,.15),r.fast||i.big(`雲上`))}};return a}if(e.k===`fest`)return{...t,haz:!1,s:e.s,p:e.p,upd:t=>{let u=r.front;if(!a&&u>e.s-40&&n.env.cur.stars<.5){n.env.season(1,[1,0,0],!0),n.env.set(`snownight`,!0),r.nightT=r.night=1,n.aim=-8,n.lampK=.5;let e=r3(`cy`,xo);s=function(e,t,n,r){let i=new K,a=Math.round((r-n)/11),o=(n,r,i)=>e.at(t,n,r,i).clone();for(let e=0;e<=a;e++){let t=V(n,r,e/a),s=o(t,-5.2,5.4),c=o(t,5.2,5.4);i.tint(.2);for(let e of[s,c])i.cylY(`iron`,e.x,e.y-2.7,e.z,.05,5.6,6);let l=Array.from({length:9},(e,t)=>{let n=t/8;return s.clone().lerp(c,n).setY(V(s.y,c.y,n)-Math.sin(n*Math.PI)*.7)});i.tint(.1),i.pipe(`iron`,l.map(e=>[e.x,e.y,e.z]),.012,4);for(let e=1;e<8;e++){let t=l[e];e%2?i.tint(1.25,.16,.08):i.tint(1.2,.62,.1),i.at(t.x,t.y-.34,t.z,()=>i.add(`lampion`,new mr(.27,10,8).scale(1,.85,1)))}}return i.build(e.tr.M,!1)}(n,xo,e.stop-62,e.stop+30),n.sc.add(s);for(let t=0;t<7;t++)r.person([0,3,2,1,5,0,3][t],xo,e.stop-2-t*4.2,e.side*(3.3+t%2*.6),.455,xo.at(xo.th,e.stop)-e.side*Math.PI/2).wantWave=1}if(a&&r.dw){let e=r3(`cy`,xo),t=z(r.dw.t/9);n.override={p:l(e.stop+14+t*3,e.side*3.4,2.5+t*.8),t:l(e.stop-24,e.side*.4,8.5+t*3.5),fov:64},c||(c=!0,n.cut(),i.root.classList.add(`chase`),r.snow.boom=[l(e.stop-78,-30,0),l(e.stop-96,0,0),l(e.stop-82,32,0)])}if(!a&&u>1682){a=1,n.aim=-27,n.lampK=1,r.snow.fest=60;let e=r3(`cy`,xo);r.snow.boom=[l(e.stop+40,34,0),l(e.stop+60,-30,0),l(e.stop+95,10,0)];let t=l(1684,0,1.4);for(let e=0;e<46;e++)n.puffs.add(t.x+(Math.random()-.5)*3,t.y+Math.random()*2,t.z+(Math.random()-.5)*3,(Math.random()-.5)*12,Math.random()*6,(Math.random()-.5)*12,{life:1.6,s0:.7,s1:3.8,a:.7,col:[.93,.96,1.02],buoy:-1.4});n.shake=1.8,r.au.rock(1),i.buzz([60,30,120]),r.au.play(`home`,1),r.bonus(100)}if(a&&(o+=t)>1.4&&a<2){a=2;for(let[e,t]of[[523,0],[659,.16],[784,.32],[1046,.5]])r.au.bell(e,.16,t)}},off:()=>{s&&=(n.sc.remove(s),s.traverse(e=>e.geometry?.dispose()),null)}};let u=y4(),d=y4(),f={...t,haz:!1,s:e.s,p:e.p,upd:t=>{let s=r.front,c=r.snow;if(r.sim,a&&(o+=t),a===0&&s>e.s){a=1;let t=l(r.rear-60,-60,0),o=l(r.rear-60,60,0);d=n.hf.height(t.x,t.z)>n.hf.height(o.x,o.z)?t:o,d.y=n.hf.height(d.x,d.z),r.cruise=9,r.au.thunder(.1),r.au.rock(1),i.buzz([80,60,80,60,160]),n.shake=2,r.au.play(`runaway`,.6),c.start(e.p,r.rear),c.ava=Math.max(2,r.rear-78),r.point(!1,r.sim.s-(s-e.s)-3),n.cut(),i.root.classList.add(`chase`)}if(a===1){let e=L(0,1.8,o);n.override={p:l(s+13+e*3,3.4,3.2+e*1.4),t:u.copy(l(r.rear-14,0,4)),fov:50},o>1.8&&(a=2,r.cruise=11.2,r.fast||i.big(`快逃`))}if(a===2){let t=e.e-s;if(n.override={p:l(Math.min(s+14,e.e+12),t<22?3.6*z(t/22):3.6,t<22?2.6+z(t/22)*1.8:4.4),t:l(r.rear-5,-1.2,2.4),fov:54},!r.auto&&c.gap<6&&(c.ava=r.rear-6),r.auto&&c.gap<2.5){r.fail(`snow`);return}s>e.e+6&&(a=3,o=0,r.unaim(),n.override=null,n.cut())}if(a===3){if(n.override={p:l(s-6,1.2,3.1),t:l(e.e-4,0,2),fov:58},r.cruise=8,r.rear>e.e+8&&o>.4&&o<50){o=50;let t=l(e.e+1,0,1),a=l(e.e+30,0,1).sub(t).normalize();c.slam(t,a),c.stop(),n.shake=2.6,r.au.rock(1),r.au.thunder(.05),i.buzz([160,60,60]),r.sc[4]+=0}o>51.9&&(a=4,f.done=!0,r.cruise=0,n.override=null,n.cut(),r.bonus(80),r.nightT=.6,r.au.play(`mist`,2),i.root.classList.remove(`chase`),i.inp.reg=.5,i.inp.brake=0,i.sync(),r.point(!1,r.sim.s))}}};return f}unaim(){this.snow.aim(0,0,!1)}get plow(){return this.m.kinds[0]===`plow`}plough(e,t){let n=this.snow,r=this.sim,i=this.w;this.numb=Math.max(0,this.numb-e);let a=n.made;r.snow=this.snowDrag=n.update(e,r.path,this.front,this.rear,t*Math.sign(r.v*r.facing||1),r.whistle,this.auto,!1,!1);let o=n.lock;if(n.manualJet&&!this.auto&&(n.made>a&&n.own||o&&!o.assisted&&(o.hp??1)<=0)&&(this.got(n.crewRule),this.joy(),n.manualJet=!1),r.cog){let e=Math.floor(r.s/.42);if(e!==this.cogN&&(this.cogN=e,this.au.cog(t),t>5.5)){i.shake=Math.max(i.shake,.7);for(let e=0;e<4;e++){let e=this.tv.set((Math.random()-.5)*.3,.12,-1.5).applyMatrix4(i.train.loco.m);i.puffs.add(e.x,e.y,e.z,(Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3,{life:.4,s0:.07,s1:.02,a:1.4,col:[1,.6,.2],add:1,buoy:-9})}}}}tv=y4();tree(e,t){let n=this.w,r=this,i=new m,a=e.p,o=n.at(a,e.s,-6.5),s=n.at(a,e.s,6.5),c=n.hf.height(o.x,o.z)>n.hf.height(s.x,s.z)?-1:1,l=new vn,u=(t,r,i=0)=>n.at(a,e.s,t,r,i),d=(e,t,n)=>{e.position.copy(t).add(n).multiplyScalar(.5),e.quaternion.copy(l.setFromUnitVectors(y4(0,0,1),n.clone().sub(t).normalize()))},f=l0(.31,3,3),p=u(-1.5,.24);d(f,p,u(1.5,.24)),i.add(f);let h=u(c*5.6,0);h.y=Math.max(n.hf.height(h.x,h.z)+.4,p.y-.2);let g=u(c*1.5,.24),_=l0(.3472,g.distanceTo(h),5);d(_,g,h),i.add(_);let v=u(-c*1.5,.24),y=u(-c*11,0);y.y=Math.max(n.hf.height(y.x,y.z)+.7,v.y-3);let b=n.veg.fallen(.74);b.position.copy(v),b.quaternion.setFromUnitVectors(y4(0,1,0),y.clone().sub(v).normalize()),i.add(b),n.sc.add(i);let x=new m;{let e=new K;e.tint(.62,.64,.66),e.box(`iron`,0,0,0,.012,.15,1.7,0);for(let t=0;t<22;t++)e.box(`iron`,0,-.085,-.82+t*.078,.01,.04,.034,0);e.tint(.62,.42,.24);for(let t of[-.9,.9])e.cylY(`wood`,0,.1,t,.022,.36,8);x.add(e.build(n.tr.M))}x.visible=!1,i.add(x);let S=0,C=[],w=0,T=0,E=a.at(a.th,e.s),D=e=>(e?-c:c)*1.5*.97,O=t=>{let r=D(t);C.forEach((t,i)=>{let o=u(r,0,i?1.18:-1.18);o.y=n.ground(a,e.s)(o.x,o.z),t.g.position.copy(o),t.dir=E+(i?0:Math.PI),t.work=0}),x.position.copy(u(r,.63)),x.rotation.set(0,-E,0);let i=r>0?1:-1;n.override={p:u(r+i*2.7,1.75,2.75),t:u(r-i*.15,.5,.1),fov:46}},k={...t,s:e.s,p:a,upd:t=>{let i=e.s-r.front,o=Math.abs(r.sim.v);if(i<230&&r.talk(`tree`,999,!0),S===0){if(i<.5){if(o>2.6){r.fail(`tree`);return}r.sim.u.fill(0),r.au.clank(.4)}if(i<60&&i>26&&r.still>1&&r.talk(`tree_near`,12),i<26&&r.still>.35){S=1,T=r.T,r.talk(`saw`,999,!0);let t=r.saw={x:0,p:0,d:0,n:0,on:!0,t:0,stroke:e=>{r.au.burst(1500+e*500,1.4,.16,.1+e*.12,`bandpass`,.02,.15,900);let i=u(D(t.n),.2);for(let e=0;e<2;e++)n.puffs.add(i.x,i.y,i.z,(Math.random()-.5)*1.2,.5,(Math.random()-.5)*1.2,{life:.7,s0:.05,s1:.3,a:.5,col:[.86,.66,.42],buoy:-3})}};x.visible=!0,C=[0,1].map(t=>r.person(t?2:0,a,e.s,0,0,0)),O(0),r.fast||r.ui.root.classList.add(`sawing`),n.cut(),r.hold(()=>S===3,()=>{r.fast||(r.ui.root.classList.remove(`sawing`),r.ui.show(!0));for(let t of C)t.work=null,t.go([n.at(a,e.s-4,-c*3.4,n.hf.height(u(-c*3.4,0,4).x,u(-c*3.4,0,4).z)-a.at(a.y,e.s))]),t.wantWave=1;r.saw=null,k.haz=!1;let t=r.T-T;r.clr.push(z(118-t*1.5,40,100)),r.cleared=e.s,r.bonus(60),r.talk(`tree_ok`,5,!0),r.point()},!0)}}if(S===1&&r.saw){let e=r.saw;if(r.guide.sawing){e.crew=!r.guide.manual,e.x=Math.sin(r.T*6),e.p+=t*.86;let n=Math.sign(Math.cos(r.T*6));n!==e.d&&(e.d=n,e.stroke(.5))}let i=u(D(e.n),.63-e.p*.31*2,e.x*.34);x.position.copy(i),C.forEach((t,n)=>{t.work=(n?-1:1)*e.x}),e.p>=1&&(e.p=0,e.n++,r.guide.sawing=!1,e.crew||r.got(`saw`),e.crew=!1,r.au.rock(.5),r.au.burst(700,.8,.3,.4,`bandpass`,.002,.3,200),n.shake=.8,r.ui.buzz([30,30,60]),e.n>=2?(S=2,e.on=!1,x.visible=!1,T+=0):O(1))}if(S===2){w+=t;let e=z(w/1.5),i=u(-c*3.6*e*e,.24,0),a=n.hf.height(i.x,i.z)+.248;i.y=V(i.y,Math.min(i.y,a),L(.35,.9,e)),f.position.copy(i),f.rotateZ(0),l.setFromAxisAngle(y4(Math.sin(E),0,-Math.cos(E)),0),f.quaternion.setFromUnitVectors(y4(0,0,1),y4(Math.sin(E+e*1.5+Math.PI/2*(1-e)),-.12*e,-Math.cos(E+e*1.5+Math.PI/2*(1-e))).normalize()),w-t<.9&&w>=.9&&r.au.rock(.8),w>1.9&&(S=3)}i<-150&&(k.done=!0,k.off())},off:()=>{n.sc.remove(i),i.traverse(e=>e.geometry&&!e.isInstancedMesh&&e.geometry.dispose()),r.saw=null}};return k}sawMove(e){let t=this.saw;if(!t?.on)return;let n=z(t.x+z(e/us*5.2,-.5,.5),-1,1),r=n-t.x;r&&(t.x=n,t.p+=Math.abs(r)*.062,Math.sign(r)!==t.d&&Math.abs(r)>.01&&(t.d=Math.sign(r),t.stroke(z(Math.abs(r)*6)),this.ui.buzz(6)))}post(e,t){let n=this.w,r=this,i=new m,a=new K,o=e.p;a.tint(.9),a.cylY(`paint`,0,1.1,0,.055,3.4,10),a.tint(.72,.1,.06);for(let e of[.5,1.5,2.45])a.cylY(`paint`,0,e,0,.06,.32,10);a.tint(.2),a.beam(`iron`,y4(0,2.55,0),y4(.62,2.55,0),.05,.05),a.beam(`iron`,y4(0,2.15,0),y4(.4,2.55,0),.03,.03),i.add(a.build(n.tr.M));let s=p0();s.position.set(.6,2.5,0),i.add(s),i.applyMatrix4(new F().makeRotationY(-o.at(o.th,e.s))),i.position.copy(n.at(o,e.s,-2.55)),n.sc.add(i),this.bags[1]++;let c=n.train.cars.findIndex(e=>e instanceof d0),l=this.mail.includes(e.s),u=c<0?0:e.s-(this.sim.q[c]*this.sim.facing+1.5),d=0,f=null,p=()=>{f&&(f.bag.visible=!1),f=null};s.visible=!l&&u>0;let h={...t,haz:!1,s:e.s,p:o,upd:t=>{if(f&&(d-=t)<=0&&p(),c<0)return;let a=c,o=n.train.cars[a],m=e.s-(r.sim.q[a]*r.sim.facing+1.5),g=r.sim.u[a]*r.sim.facing;h.bagDistance=l?-1:m,i.visible=m<260&&m>-120,m<-110?(h.done=!0,h.off()):l||(s.rotation.z=Math.sin(r.T*1.7+e.s)*.06,m<200&&r.talk(`bag`,999,!0),u>0&&m<=0&&(o.out>.55?(r.guide.manual&&r.guide.mail===e.s&&!r.auto&&(r.got(`bag`),r.joy()),r.armT=0,l=!0,s.visible=!1,o.bag.visible=!0,r.mail.push(e.s),r.bags[0]++,r.au.clank(.5),r.bonus(16+Math.round(g*3),r.bags[0]),r.ui.buzz([20,20,40]),d=1.5,f=o,r.point(!1,r.sim.s)):(r.ui.pop(`<span class="miss">${B.bag}</span>`),r.talk(`bag_no`,20),r.armT=0)),u=m)},off:()=>{p(),n.sc.remove(i),i.traverse(e=>{e.geometry?.dispose()})}};return h}spill(e){if(e<=0||this.dw)return;let t=this.sc[1];this.sc[1]=Math.max(0,t-e);for(let e=80;e>=20;e-=20)if(t>=e&&this.sc[1]<e){let e=[...this.w.train.cars].reverse().find(e=>e instanceof u0&&e.left>2);if(!e)continue;let t=e.top();this.w.sc.add(t);let n=y4(Math.sign(this.sim.path.at(this.sim.path.k,this.sim.s))*-1||1,0,0).transformDirection(e.m);this.falls.push({m:t,v:n.multiplyScalar(2.6).add(y4(0,1,0)),w:5,t:0}),e.set(e.left-1),this.au.rock(.9),this.w.shake=1.4,this.talk(`log_no`,8,!0),this.ui.buzz([60,40,90])}this.sc[1]<=0&&this.fail(`cargo`)}tumble(e){for(let t of this.falls){if(t.t>6)continue;t.t+=e,t.v.y-=9.8*e,t.m.position.addScaledVector(t.v,e);let n=this.w.hf.height(t.m.position.x,t.m.position.z)+.3;t.m.position.y<n&&(t.v.y<-2&&this.au.rock(.6),t.m.position.y=n,t.v.y=Math.abs(t.v.y)*.22,t.v.x*=1-1.6*e,t.v.z*=1-1.6*e,t.w*=1-1.2*e),t.m.rotateZ(t.w*e)}}guide=new Ee;get seen(){return this.save.seen}get rookie(){return this.m.id===`m1`&&!this.save.stars.m1}launch=0;slowK=1;lim=12;herd=-1;joy(){let e=this.guide;this.auto||e.freeze>0||(e.freeze=.09,e.glance=1,e.wrong=0,this.ui.navigation(!1),this.ui.pop(B.star+B.ok+B.star),this.au.bell(1046,.14),this.ui.buzz(18))}lever(e,t=!0){let n=this.guide;!n||this.st!==`drive`||this.ui.frozen||this.auto||(n.awaitInput=!1,n.go&&(n.idle=n.away=0),n.go=!1,n.helped=0,Math.sign(e)===Math.sign(n.notch)?(n.wrong=0,n.own=e,n.slow=0,e>0&&(n.idle=n.away=0),!e&&Math.abs(this.sim.v)>.5&&!this.did(`coast`)&&(this.got(`coast`),this.joy())):(t&&++n.wrong===2&&(n.slow=1.6),n.own=0))}operate(e){if(this.st!==`drive`||this.ui.frozen||this.failWhy||this.auto)return;let t=this.guide,n=t.action,r=this.timber,i=this.chase;if(e&&(t.awaitInput=!1),t.intro>0)t.intro=0,this.w.cut();else if(!n)e&&this.ui.free()&&(t.go=!0,t.helped=0,t.own=0,this.ui.inp.reg=1,this.ui.inp.brake=0,this.ui.sync(),this.au.ratchet());else{if(t.action=``,t.hand=``,t.manual=e,t.wait=0,t.slow=0,this.ui.consumeAction(),e||(t.helped=2),this.au.ratchet(),n===`back`)t.backing=!0,t.go=!1,t.own=0,this.ui.inp.reg=0,this.ui.inp.brake=1,this.ui.sync();else if(n===`turn`&&this.eve?.fork&&!this.eve.thrown){let n=this.eve;n.fork.at-this.sim.s-n.front<15&&(this.sc[0]=Math.max(0,this.sc[0]-18)),n.throwLever(e);let r=this.w.at(n.main,n.fork.at,n.lake?1.59:-1.59,.25);for(let e=0;e<9;e++)this.w.puffs.add(r.x,r.y,r.z,Math.cos(e)*2,1+e*.29,Math.sin(e)*2,{life:.24+e*.035,s0:.105,s1:.015,a:1,buoy:-6,col:[2.6,1.25,.24]});t.fork=void 0,this.au.clank(.78),this.au.bell(830,.14),this.ui.buzz([18,30,42]),this.w.shake=.43,e&&this.got(`turn`),this.point(!1,this.sim.s)}else if(this.fog&&(n===`push`||n===`horn`)){let r=this.fog,i=n===`push`;r.act(i),e||(r.aided=!0),i?(this.ui.navigation(!1),r.burst(),this.w.shake=1.3,this.au.clank(.9),this.ui.buzz([32,40,75]),this.au.bell(880,.18)):(t.whistle=1,this.ui.inp.whistle=1,this.au.bell(660,.15)),e&&(this.got(i?`push`:`cord`),this.joy()),this.point(!1,this.sim.s)}else if(n===`log`)r?.placeLog(e);else if(n===`lamp`)this.signalTap(_4[this.i][this.code],!e);else if(n===`play`&&this.dw)this.dw.t=99;else if(n===`couple`&&i?.touching)this.latch=!0,e||(i.aided=!0);else if(n===`horn`)t.whistle=1,t.greenDelay=1,this.ui.inp.whistle=1,i?e||(i.aided=!0):t.honked=t.target;else if(n===`bag`)this.armT=1/0,t.mail=t.target;else if(n===`sell`&&this.stall){let t=this.stall.g.find(e=>e.st===1);t&&this.stall.give(t.want,this.ui.el.context,!e)}else if(n===`saw`)t.sawing=!0;else if(t.point&&this.plow){let r=this.snow;t.snow=r.crewTarget=t.point,r.crewRule=n,r.crew=4,r.manualJet=e}e&&n===`play`&&this.got(`play`),e&&[`lamp`,`play`,`sell`].includes(n)&&this.joy()}}plan(e){let t=this.guide,n=this.sim,r=n.path,i=Math.abs(n.v),a=this.ui.inp;if(this.eve){this.planEve(e,this.eve);return}let o=this.step,s=this.chase,c=this.timber,l=this.front,u=o.k===`switch`?o.park:o.k===`spur`&&r===wo?To+8:o.s,d=o.k===`switch`?`sw`:o.k===`spur`?`halt`:o.k===`pass`?this.m.id===`s6`?`lamp`:`wheel`:`stn`,f=``,p=null,m,h=o.k===`stop`||o.k===`switch`?u-n.s:1/0,g=this.m.job===`log`?7.5:c?Math.min(11.5,c.load.limit||10):13;if(t.track!==r||Math.abs(n.s-t.scanned)>=1.5){t.track=r,t.scanned=n.s,t.trackLimit=1/0;for(let e=Math.min(0,this.rear-n.s);e<150;e+=6){let i=z(n.s+e,0,r.len),a=n.lim(r,i)*.92;t.trackLimit=Math.min(t.trackLimit,Math.sqrt(a*a+Math.max(0,e-8)*.94))}}if(g=Math.min(g,t.trackLimit),t.avalanche=!!this.cruise,this.plow)for(let e=0;e<75;e+=10)g=Math.min(g,Math.sqrt(this.snow.pace(r,l+e)**2+e*.7));for(let e of this.ev){if(e.p!==r||e.done)continue;let n=e.e.k,i=e.s-l;n===`rock`&&e.haz&&(g=Math.min(g,Math.sqrt(6+Math.max(0,i-14)*.8))),(n===`signal`||n===`tree`)&&e.haz&&(h=Math.min(h,i-9)),n===`cow`&&e.haz&&(h=Math.min(h,i-7)),e.s>u||(e.bagDistance??i)<-1||(n===`cow`&&e.haz||n===`cross`&&!e.cleared?(u=e.s,d=n===`cow`?`cow`:`horn`,i<(n===`cow`?120:165)&&i>0&&t.honked!==e.s&&(n===`cow`||this.T>this.herd)&&(f=`horn`),n===`cross`&&t.honked!==e.s&&(h=Math.min(h,i-8))):this.m.id===`m1`&&n===`animal`&&e.haz&&i<180&&t.honked!==e.s?(u=e.s,d=f=`horn`,h=Math.min(h,i-28)):n===`bag`&&(e.bagDistance??i)>0?(u=e.s,d=`bag`,m=e.bagDistance??i,f=t.mail!==e.s&&m<42?`bag`:``):(n===`tree`||n===`rock`||n===`signal`)&&e.haz&&(u=e.s,d=n===`signal`?`lamp`:n===`tree`?`log`:`warn`,f=``))}o.k===`spur`&&r===ns&&l>2060&&t.honked!==vo&&(u=vo,d=f=`horn`,h=vo-l-22);let _=this.fog;if(_)u=_.target(l),t.beacon=_.phase!==1,d=t.steps[_.phase],m=Math.max(0,u-(u===_.crest?n.s:l)),f=_.touching?`push`:_.phase===0&&_.gate-l<=42?`horn`:``;else if(c?.loading)u=n.s,d=`log`,f=c.ready?`log`:``;else if(this.routing)u=n.s,d=[`sun`,`man`,`star`][_4[this.i][this.code]],f=`lamp`;else if(this.dw){if(u=n.s,d=`stn`,f=``,this.saw?.on)d=`tools`,t.sawing||(f=`saw`);else if(this.stall){let e=this.stall.g.find(e=>e.st===1);e&&(p=e.p.g.position,f=`sell`,d=`bag`)}else!this.dw.quiet&&this.dw.t>1&&(f=d=`play`)}else if(s)u=s.crossing?s.cross:s.linked?s.edge:s.rear,d=s.crossing?`horn`:s.linked?`halt`:`couple`,f=s.crossing&&!t.whistle?`horn`:s.touching&&!this.latch?`couple`:``,h=s.linked?s.left-5:1/0;else if(this.plow){let e=this.snow,n=e.ball(),i=e.drift(),a=e.next();e.crewTarget&&e.manualJet&&t.snow===e.crewTarget?p=t.snow:this.cruise&&e.reach(n)?p=n:!this.cruise&&e.flow>.1&&(p=i?.pos??a?.pos??null),p&&(d=p===a?.pos?`man`:`flake`,f=e.crew>0?``:this.cruise?`ava`:i?.pos===p?`ledge`:`aim`,m=Math.hypot(p.x-e.tipW.x,p.z-e.tipW.z),u=z(e.railAt(p)??l+m,0,r.len))}o.k===`stop`&&!this.dw&&!s&&!_&&o.p===r&&h<=-12&&(u=o.s,p=null,m=-h,d=`rev`,f=t.backing?``:`back`);let v=m??(s?s.linked?s.left:u-l:u-n.s),y=this.i+`:`+d+`:`+f+`:`+(this.routing?this.code:c?.loading?c.load.offsets.length:this.stall?.ok??``);(y!==t.key||p!==t.point)&&(t.delay=t.wait=t.away=t.idle=0,t.wrong=0,t.last=v,t.key=y,t.slow=0),t.idle=v<t.last-.08?0:t.idle+e,t.away=v>t.last+.001||a.brake>.2&&i<.2&&h>10?t.away+e:0,Math.abs(t.last-v)>.08&&(t.last=v),t.wait=f?t.wait+e:0,t.action=f,t.icon=d,t.target=z(u,0,r.len),t.point=p,t.distance=Math.max(0,v),t.stop=h,t.speed=g;let b=_?_.pushed?_.crest:n.s+(_.phase===0?_.gate-10:vy)-l:r===wo?To+8:n.s+h;_&&(t.speed=_.pushed?a.reg<=.67?4.65:5.45:7.1),n.airFail&&(t.speed=Math.min(t.speed,9));let x=Math.max(11,i*i*.82+8);(!Number.isFinite(b)||Math.abs(b-t.haltAt)>.1||b-n.s>x||!Number.isFinite(t.brakeAt))&&(t.brakeAt=b-x),t.haltAt=b,t.notch=h<Math.max(11,i*i*.82+8)?-2/3:g<12&&i>g-.12?-1/3:i>g-.7&&g<12?0:1,t.notch<0&&i<.25&&h>6&&(t.notch=1),t.progress=z((this.base[this.leg]+n.s-this.legs[this.leg].a)/this.prof.len);let S=this.i===this.m.steps.length-1&&(this.stall||o.k===`stop`&&o.s-n.s<100||r===wo);t.phase=this.finale?3:_?_.phase:s?s.linked?2:+!!s.touching:c?c.loading?0:S?2:1:this.m.id===`m1`?this.i?2:d===`cow`?0:d===`horn`?1:2:this.m.id===`s6`?this.i===2&&!this.routing?2:+!!this.i:this.m.id===`m4`?r===wo?2:+!!this.i:S?2:this.i||n.s>this.m.s+1?1:0,t.distance<55&&t.distance>1&&!this.dw&&i>.5&&(t.pulse-=e)<=0&&(t.pulse=.45+t.distance*.025,this.au.bell(740,.035)),_&&(t.notch=_.notch(l));let C=this.lockedLever();t.cue=f?`tap`:C?``:t.notch>0?`up`:t.notch<0?`down`:`coast`;let w=f||!C&&(Math.sign(t.notch)!==Math.sign(a.reg-a.brake)||t.idle>=3),T=o.k===`spur`?`spur`:this.m.id===`m1`&&this.i>0?`animal`:`cord`,E=f===`horn`?T:f===`log`?`hoist`:f===`lamp`?`dispatch`:f||(t.notch>0?`regUp`:t.notch<0?`brkUp`:`coast`);E!==t.lesson&&(t.lesson=E,t.delay=0);let D=this.did(E);if(!_&&this.ui.touching&&(t.awaitInput=!1),!w||this.ui.touching||t.awaitInput?t.delay=0:t.delay+=e,t.hand=t.intro>0||!f&&t.greenDelay>0?``:t.replay>0||w&&(t.wait>=3||t.idle>=3||t.delay>=3||t.wrong>=2||!D)?t.cue:``,_){if(this.finale||_.seating){t.hand=t.action=``;return}if(!f&&!C&&(!a.reg||(t.notch<1?a.reg>.67:a.reg<.67))&&(t.hand=`up`),_.wrong=!f&&a.brake>.1?_.wrong+e:0,_.wait=f||!a.reg&&i<.2?_.wait+e:0,t.awaitInput||this.auto||t.intro){_.wait=_.wrong=0;return}Math.max(_.wrong,_.wait)>=6-1e-6&&(t.helped||(t.glance=1),t.helped=2,D&&!this.ui.touching&&_.wait>=20&&this.assistStep())}else f===`back`||this.auto||t.intro||t.awaitInput||(Math.max(t.wait,t.idle,t.away)>=6||t.wrong>=2)&&(f||!C&&w&&(t.idle>=6||t.away>=6))&&(t.helped||(t.glance=1),t.helped=2,D&&!this.save.set.precise&&t.delay>=20-1e-6&&this.assistStep())}assistStep(){let e=this.guide,t=this.ui.inp,n=this.fog;if(!(this.st!==`drive`||this.ui.frozen||this.auto||this.failWhy||e.intro||!e.helped||e.awaitInput||e.action===`back`)){if(e.own=0,e.action)this.operate(!1);else if(!this.lockedLever())e.go=!n&&!this.eve&&e.notch>0,t.reg=e.go?1:Math.max(0,e.notch),t.brake=Math.max(0,-e.notch),this.ui.sync();else return;this.eve&&(this.eve.aided=!0,this.eve.wait=this.eve.wrong=0,this.point(!1,this.sim.s)),n&&(n.aided=!0,n.wait=n.wrong=0),e.awaitInput=!0,e.delay=e.idle=e.away=e.wait=0}}lockedLever(){return!!(this.eve?.scene||this.guide?.backing||this.guide?.action===`back`||this.timber?.loading||this.routing||this.dw||this.cruise||this.chase?.waiting||this.fog?.touching||this.fog?.seating||this.finale)}drive(e){let t=this.guide,n=this.ui,r=this.sim,i=this.w;if(!t||this.failWhy){this.move(e,e);return}if(this.auto&&(t.intro=0),t.greenDelay=Math.max(0,t.greenDelay-e),t.freeze>0){t.freeze-=e;return}t.freeze=0,t.helped=Math.max(0,t.helped-e),t.slow=Math.max(0,t.slow-e),t.replay=Math.max(0,t.replay-e),t.whistle=Math.max(0,t.whistle-e),this.auto||(n.inp.whistle=+!!t.whistle),t.key||this.plan(0),!this.auto&&!t.previewed&&this.m.id===`m1`&&t.icon===`cow`&&r.s>=this.m.s+20&&!n.touching&&(t.previewed=!0,t.intro=1.8);let a=t.intro>0&&this.st===`drive`;if(a){t.intro=Math.max(0,t.intro-e);let n=L(.2,1.2,t.intro),a=V(r.s,t.target,n);n===1&&this.ev.find(e=>e.e.k===`cow`&&e.s===t.target)?.upd(0),i.override={p:i.at(r.path,a+5-7.6*n,-7+5.6*n,4.3-2.3*n),t:i.at(r.path,a+1.6+n,0,1.25-.42*n),fov:56-15*n},i.gl&&(i.gl.toneMappingExposure=i.env.cur.exp*(1+.55*n)),i.cut(n===1?41:void 0),i.view(e,r.path,r.s,r.facing,1,0,!1),i.override=null,t.intro||i.cut()}else{let a=/^(aim|ledge|ava|bag)$/.test(t.action);if(this.slowK=this.auto?1:t.slow>0?.35:a?t.action===`bag`&&this.did(`bag`)?.45:.18:1,!n.touching&&(t.glance>0||t.away>3)&&(t.glance=Math.max(0,t.glance-e),i.oy=i.op=0,i.shoot&&!this.lockedLever()&&Math.abs(r.v)>.01)){let e=i.shoot;t.point?e.p.copy(t.point):(r.path.pos(z(t.target,r.s,r.s+32),e.p),e.p.y+=1.7),e.side=1,e.n=1,e.hold=!1}if(this.move(e*this.slowK,e),this.st!==`drive`||this.failWhy)return;this.plan(e)}if(!this.fast||!this.auto){let e=!a&&this.st===`drive`&&!this.going&&t.freeze<=0&&!this.finale&&!this.eve?.scene&&!this.fog?.seating&&(!this.dw||t.action===`sell`||t.action===`saw`)&&!(this.timber?.loading&&n.el.hoist.hidden);n.navigation(e),e?t.project(r.path,r.s,i.cam,this.T,this.timber?.loading?n.hoist:void 0):t.path=``;let o=this.stall?.g.find(e=>e.st===1);n.guide(t,this.lockedLever(),o?e0[o.want]:``)}}regulate(){let e=this.sim,t=this.guide,n=this.ui.inp,r=e.v*e.facing;e.rev=e.facing,e.injector=!e.tune.diesel&&e.W<.48,!e.tune.diesel&&e.bed<.58&&this.coal(),e.sand=this.slick||e.slip>.02||!!this.timber&&(this.timber.load.risk>.28||t.stop<100),e.hand=e.airFail&&r>8?.7:0,e.airFail&&(t.speed=Math.min(t.speed,9));let i=!this.save.set.precise,a=Math.sqrt(Math.max(0,t.stop-1)*1.15),o=Math.min(t.speed,i?a:1/0);return t.go&&(e.reg=Math.max(.5,n.reg),e.brake=0),i&&t.stop<5&&(e.brake=1,e.reg=0),r>=o-.1&&(e.reg=0,e.brake=Math.max(e.brake,z((r-o)*.65+.15))),e.airFail&&e.path===wo&&e.s>To&&(e.reg=0,e.hand=1),this.ev.some(t=>t.e.k===`ice`&&!t.done&&t.p===e.path&&t.s-this.front<68)&&(e.whistle=1),t.own>0&&r>.18&&!this.did(`regUp`)&&(this.got(`regUp`),t.own=0,this.joy()),t.own<0&&n.brake>.12&&r>.12&&e.acc*e.facing<-.1&&!this.did(`brkUp`)&&(this.got(`brkUp`),t.own=0,this.joy()),o}guardSpeed(e,t){let n=this.sim,r=this.guide,i=n.v*n.facing,a=n.reg>.15&&!this.save.set.precise&&r.stop>5?Math.min(n.reg*5,Math.max(0,r.lastSpeed)+t*.75):0,o=z(i,a>e?e:a,e);if(o!==i)for(let e=0;e<n.n;e++)n.u[e]+=(o-i)*n.facing;(e<.1||r.stop<4&&!this.save.set.precise)&&n.u.fill(0),r.lastSpeed=n.v*n.facing,n.derail=!1}fail(e){this.st!==`drive`||this.failWhy||([`missed`,`back`,`buffer`,`signal`].includes(e)&&(this.redo=!0),this.chase||(this.falls2=Math.min(3,this.falls2+1)),this.ui.navigation(!1),this.failWhy=e,this.failT=0,this.log.push(`FAIL `+e+` @`+this.sim.s.toFixed(0)),this.au.crash(),this.w.shake=2.4,this.ui.buzz([120,60,200]),this.ui.hush(),this.au.play(``,.6))}failCard(){let[e,t]=x4[this.failWhy],n=this.failWhy===`back`&&!this.sim.tune.diesel&&this.sim.P<5?[`brake`,`coal`]:t;this.st=`fail`,this.ui.show(!1);let r=this.ui.screen(`<div class="card"><h2>${e}<em>${n.map(e=>B[e]).join(``)}</em></h2><div class="btns"><button class="ib hot big" data-a="re" aria-label="再試一次">${B.retry}${i(3)}</button><button class="ib " data-a="home" aria-label="回車站">${B.home}</button></div></div>`,`fl`);this.bind(r,{re:()=>this.start(this.m,this.i,!0),home:()=>this.title()})}grow(e,t,n){let r=e.to??`sk`,i=n.town[r]??0;return n.town[r]=i+t,()=>{y(i+t)>y(i)&&!this.fast&&!e.eve&&!e.fog?this.show={t:0,st:ls.findIndex(e=>e.id===r),lv:y(i+t)}:this.town()}}hour=null;show=null;reveal(e){let t=this.show,n=this.w,r=n.town.sites.filter(e=>e.st===t.st).slice(t.lv*2-2,t.lv*2),i=r[0];if(!i||t.t>4.2){this.show=null,i&&(n.override=null,n.cut()),(!i||t.t>8)&&this.town(),this.vista||this.ui.el.scr.firstElementChild?.classList.remove(`hide`);return}let a=y4(0,0,1).applyAxisAngle(y4(0,1,0),i.ry),o=y4(a.z,0,-a.x),s=y4(i.x,i.y,i.z),c=t.t*.5,l=([e,t,r],c)=>{let l=s.clone().addScaledVector(a,t-c).addScaledVector(o,e*(1-c*.28));return l.y=Math.max(n.hf.height(l.x,l.z)+2.2,i.y+r),l};t.eye||=[[7,14,3.4],[-7,14,3.4],[11,9,4.5],[-11,9,4.5],[5,18,9],[-5,18,9],[0,10,14]].find(e=>n.open(l(e,0),y4(s.x,s.y+2.6,s.z).addScaledVector(a,4.5)))??[0,8,16],n.override={p:l(t.eye,c),t:s.add(y4(0,1.4,0)),fov:50},t.t||n.cut();let u=t.t;if(t.t+=e,u<1.1&&t.t>=1.1){this.town(),this.au.stamp(),this.au.rock(.5),this.ui.pop(`${ls[t.st].name}　${B.town.repeat(t.lv)}`),this.ui.buzz([30,40,60]),n.shake=.5;for(let e of r)for(let t=0;t<22;t++){let r=t/22*6.28;n.puffs.add(e.x+Math.cos(r)*4,e.lo+.4,e.z+Math.sin(r)*3.4,Math.cos(r)*1.6,.7,Math.sin(r)*1.6,{life:1.6,s0:.7,s1:3,a:.5,col:[.62,.52,.4],buoy:.2})}}}vista=null;far(e){let t=this.vista,n=this.w,r=t.t;t.t+=e;let i=L(0,3.4,t.t),a=y4(-t.D.z,0,t.D.x),o=t.L.clone().addScaledVector(t.D,-13-20*i-t.t*.25).addScaledVector(a,5+5*i);o.y=Math.max(V(t.L.y+4.5,t.H,i),n.hf.height(o.x,o.z)+3);let s=(t.N.y+14-o.y)/es(t.N.x-o.x,t.N.z-o.z)-.05,c=t.L.clone().addScaledVector(t.D,40).setY(t.L.y+3),l=o.clone().addScaledVector(t.D,200);l.y=o.y+200*s,l.lerp(c,1-i),n.override={p:o,t:l,fov:46},r||n.cut(),n.far(t.N,L(1.4,3,t.t)),r<3.6&&t.t>=3.6&&this.ui.el.scr.firstElementChild?.classList.remove(`hide`)}skip(){this.st===`drive`&&this.guide.intro&&(this.guide.intro=0,this.w.cut()),this.st===`result`&&(this.show?this.show.t=9:this.vista&&this.vista.t<3.5&&(this.vista.t=3.5))}finish(){if(this.st===`result`)return;this.st=`result`,this.ui.navigation(!1);let e=this.checkpoint&&h(this.checkpoint);this.resultT=-1;let t=this.layN,n=()=>this.st===`result`&&this.layN===t&&this.resultT<0,r=()=>{if(!n()||this.settling)return;this.settling=!0;let t,i=N(this.save,r=>{if(!n()||this.ui.frozen)return!1;let i=!!e&&mn(r,e),a=Math.max(this.paid,e?r.advances?.[e]??0:0);return e&&!i&&(r.settled??=[]).push(e),t=this.score(i,r,a),!0},()=>{this.settling=!1,t?.()}),a=e=>{if(e||!n())return;if(this.ui.frozen){(this.pending??=[]).push(()=>{n()&&(this.settling=!1,r())});return}this.settling=!1,this.ui.show(!1);let t=this.ui.screen(`<div class="card"><h2>進度未存</h2><div class="btns"><button class="ib" data-a="session" aria-label="僅本次遊玩">僅本次<br>不存檔</button><button class="ib hot big" data-a="re" aria-label="重試">${B.retry}</button><button class="ib" data-a="home" aria-label="車站">${B.home}</button></div></div>`,`fl`),i=()=>{if(n()&&!this.settling)return this.ui.screen(``),r()};this.bind(t,{re:i,session:()=>{if(n()&&!this.settling)return la(),i()},home:()=>this.title()})};if(typeof i==`boolean`)a(i);else return i.then(a)};return r()}score(e,t,n){let r=this.sc,i=this.m,a=r[3],o=[[`平穩`,z(r[0],0,100)],[`舒適`,z(r[1],0,100)]];this.eve&&(o[0]=[B.branch,r[0]],o[1]=[B.clock,z(100-Math.max(0,this.clk-(this.eve.lake?240:170))*4,0,100)]),this.fog&&(o[0][0]=`輕靠`,o[1][0]=`推行`),this.timber&&(o[0]=[`配重`,this.timber.load.precision],o[1]=[`穩貨`,100-this.timber.load.damage]),this.chase&&(o[0]=[`接掛`,this.chase.score],o[1]=[`煞停`,this.chase.precision]),i.job===`mail`&&(o[1]=[`郵袋 ${this.bags.join(`/`)}`,this.bags[1]?100*z(this.bags[0]/this.bags[1]):100]),i.job===`log`&&(o[1]=[`木頭`,z(r[1],0,100)]),i.job===`clear`&&this.clr.length&&(o[1]=[`除障`,this.clr.reduce((e,t)=>e+t,0)/this.clr.length]),i.job===`plow`&&this.snow.total&&(o[1]=[`雪人`,100*this.snow.made/this.snow.total]),i.job===`market`&&this.guests[1]&&(o[1]=[`客人`,100*this.guests[0]/this.guests[1]],this.snow.total&&o.push([`雪人`,100*this.snow.made/this.snow.total])),a&&o.push([`準點`,r[4]/r[5]],[`停站`,r[2]/a]);let s=o.reduce((e,t)=>e+t[1],0)/o.length,c=this.eve?.aided?1:this.eve&&(o[1][1]<100||o[0][1]<100)?s>=64?2:1:this.fog?.aided||this.timber?.load.assists?1:s>=85?3:s>=64?2:1,l=e?0:Math.round((i.pay*(.55+s/100*.6)+this.earn)*(this.save.up.view?1.15:1)),u=t.stars[i.id]??0,d=/^d-(\S+)-(\d)-\d+$/.exec(i.id),f=[],p;if(!e){let e=g4(t);if(t.cash+=Math.max(0,l-n),t.pay=Math.round(t.pay?(t.pay+l)/2:l),t.stars[i.id]=Math.max(u,c),t.best[i.id]=Math.max(t.best[i.id]??0,Math.round(s)),t.ck&&this.checkpoint&&h(t.ck)===h(this.checkpoint)&&(t.ck=null),t.tut=!0,t.runs++,t.km+=this.prof.len/1e3,d){delete t.stars[i.id],delete t.best[i.id];let e=t.best[i.intro]??0,n=Math.round(s);n>e&&(t.best[i.intro]=n);let r=t.today.k===d[1]&&Er(t,d[1])[+d[2]]?.intro!==i.intro?[0,0,0]:t.days[d[1]]??=[0,0,0],a=!r[+d[2]];r[+d[2]]=Math.max(r[+d[2]],c),a&&(p=this.grow(i,1+c,t));let o=Object.keys(t.days).sort();for(;o.length>500;)delete t.days[o.shift()]}else p=this.grow(i,c,t);i.timber&&!t.got.includes(`log`)&&t.got.push(`log`),i.job&&i.job!==`pax`&&!t.got.includes(i.job)&&t.got.push(i.job);let r=g4(t).filter(t=>!e.includes(t));{let e=r.find(e=>c4[e]);e&&(t.paint=e)}f=r.map(e=>h4.find(t=>t.id===e).name)}return()=>{this.paid=Math.max(this.paid,this.earn),this.rows=o,this.starN=c,p?.(),f.length&&this.style(),this.resultT=0,this.ui.show(!1),this.au.play(`home`),this.log.push(`DONE `+i.id+` `+s.toFixed(0)+` pay `+l);let e=cn.indexOf(i),t=e<0?void 0:cn[e+1],n=[1,2,3].map(e=>this.starN>=e?B.star:B.star0).join(``),r=d?`day`:t?`nx`:`map`,a=this.ui.screen(`<div class="tk" data-summit><div class="st"><div>${n}</div></div><div class="btns">
      <button class="ib" data-a="home" aria-label="主頁">${B.home}</button>
      <button class="ib" data-a="re" aria-label="重玩">${B.retry}</button>
      <button class="ib hot big" data-a="${r}" aria-label="${d?`今日班次`:t?`下一關`:`選關`}">${d?B.day:t?B.play:B.map}</button>
    </div></div>`,`res`);Object.assign(a,{pay:l});let m=t&&!u&&[...t.steps].reverse().find(e=>e.k===`stop`);if(m&&m.k===`stop`&&!i.eve&&!i.fog&&!t.eve&&!t.fog&&!t.chase&&!t.timber&&!this.fast){let e=y4(),t=y4().setFromMatrixPosition(this.w.train.loco.m);m.p.pos(m.s,e);let n=e.clone().sub(t).setY(0).normalize(),r=t.y+22;for(let e=0;e<300;e+=12)r=Math.max(r,this.w.hf.height(t.x+n.x*e,t.z+n.z*e)+20-e*.02);this.vista={t:0,H:r,L:t,D:n,N:e},this.w.env.rainT=this.w.env.extraFogT=0,this.w.env.set({...cg.dusk,zen:2373471,hor:0xd9926c,fog:9273232,fogSun:0xe9a274,fogD:.0011,fogH:150,sunI:1.5,envI:.85,el:7,exp:.92,stars:.6},!1,1.5),this.nightT=.8}(this.show||this.vista)&&a.firstElementChild?.classList.add(`hide`),this.bind(a,{nx:()=>t&&this.start(t),day:()=>{this.title(),this.day()},map:()=>{this.title(),this.map()},re:()=>this.start(i),home:()=>this.title()})}}tick(e){if(this.mid||this.ui.frozen||this.st===`pause`)return;if(this.pending?.length)for(let e of this.pending.splice(0))e();this.st===`load`&&(e=0),this.T+=e;let t=this.w,n=this.sim;if(this.ui,R.uGlA.value=0,(this.talkT-=e)<=0&&this.talkQ.length){let e=this.talkQ.shift();this.said.delete(e),this.talk(e)}for(let t of this.walkers)t.t>900||(t.on?(t.p.done||!t.p.path.length)&&(t.on=!1,t.t=999,t.end?.()):(t.t-=e)<=0&&(t.on=!0,t.go()));for(let t of this.folk)if(t.p.g.visible){let n=t.p;if(!n.path.length&&!n.rig.mesh.visible&&e){if(n.t+=e,!n.rig.lod(n.g))continue;n.t-=e}n.update(e)}if(this.st===`title`||this.st===`shop`||this.st===`map`||this.st===`day`||this.st===`garage`){this.toot-=e,n.whistle=this.toot>0?.9:0,this.titleT+=e;let r=this.leave;r?(r.t+=e,this.did(`regUp`)?(n.brake=0,n.reg=n.v<(n.s>178?1:2.5)?.6:.1):(n.brake=1,n.reg=0),t.heavy=3,t.shake=Math.max(t.shake,.3),this.greet(e)):(n.reg=0,n.brake=1),n.P=8.6,n.bed=.6,n.W=.7,n.step(e),this.place(e),this.waving(e),this.showroom(e),t.steam(e,n,n.whistle),this.snowRun&&!this.going&&this.snowRun.next().done&&(this.snowRun=null),this.st===`title`&&this.at0.p!==U&&this.snow.idle(e,this.at0.p)}else this.st===`drive`||this.st===`load`?this.drive(e):this.st===`result`&&this.eve?(this.eve.midnight?.ripple(e),this.resultT>=0&&this.tally(e)):(n.reg=0,n.brake=1,n.step(e),this.place(e),t.steam(e,n,0),t.view(e,n.path,n.s,n.facing,1,n.v,!1),this.st===`result`&&this.show?this.reveal(e):this.st===`result`&&this.vista&&this.vista.t<3.6?this.far(e):this.st===`result`&&this.resultT>=0&&this.tally(e));this.bolts&&(this.bolt-=e)<0&&(this.bolt=7+Math.random()*9,t.env.flash=.7+Math.random()*.6,this.au.burst(.01,1,.01,0),this.rumbleDelay=.5+Math.random()*1.3),this.rumbleDelay>0&&(this.rumbleDelay-=e)<=0&&this.au.thunder(.5+Math.random()*.6),this.night=H(this.night,this.nightT,.4,e),t.lights(this.night,this.fog?.lamp??this.rescueScene?.lamp),n.wet=H(n.wet,this.slick?.95:this.wetT,1.5,e),this.flash>0&&(this.flash-=e);let r=n.tune.diesel,i=t.mode===0?1:t.mode===1?.85:.55,a=n.path,o=this.soundState??={};o.v=this.routing?0:this.st===`drive`?n.v*this.slowK:n.v,o.reg=n.reg,o.P=n.P,o.brake=n.airFail?0:n.bc[0],o.whistle=!this.routing&&n.P>1?n.whistle:0,o.popping=n.popping&&!r,o.inj=n.injector,o.bed=n.bed,o.slip=n.slip,o.over=n.over,o.rain=t.env.rainAmt,o.wind=t.env.rainAmt*.7+L(120,240,t.cam.position.y)*.35,o.bugs=this.bugs*(1-t.env.rainAmt),o.river=a===U?z(1-Math.abs(n.s-666)/70):0,o.near=i,o.tunnel=t.inTunnel,o.hand=n.hand*(1-n.handHeat*.5),o.diesel=r,o.birds=this.birds*(1-t.inTunnel),o.train=1,o.rotor=this.snow.near||this.snow.ava>=0?z(this.snow.spinV/15):0,o.jet=this.snow.flow,o.ava=this.snow.ava>=0?z(1.25-this.snow.gap/60):0,this.au.update(e,o)}debut=!1;showroom(e){let t=this.w,n=this.st===`garage`?h4[this.pickCar]:null,r=this.st===`shop`?this.sel:`loco`,i=t.train,a=n?n.show&&!/diesel|plow/.test(n.show)&&n.ok(this.save)?i.cars.length-1:0:r===`coach`||r===`view`?Math.max(this.coachAt(),1):0,o=.84+Math.sin(this.titleT*.11)*.26+this.orbit,s=this.st===`shop`||!!n,c=s?7.4:8.6,l=i.cars[a],u=s?1.9:1.35,d=l instanceof w1&&!s,f=(1-(1-(1-Math.min(1,this.titleT/(this.debut?6:3.5)))**3))*(this.debut?4:1),p=d&&(this.at0.p===xo||ls.find(e=>So[e.path]===this.at0.p&&Math.abs(e.stop-this.at0.s)<60&&e.side<0))?-1:1,m=y4(Math.sin(d?o-.3:o)*(c+(d?4:0)+f*5)*-p,u+f*2+.35*Math.sin(this.titleT*.17),-Math.cos(d?o-.3:o)*(c+(d?4.4:0)+f*4)-.4).applyMatrix4(l.m),h=y4(s?0:d&&p>0?1.4:.6,s?1:d?2:1.75,s?0:d?p>0?-5.6:.6:1.2).applyMatrix4(l.m);if(m.y=Math.max(m.y,t.hf.height(m.x,m.z)+.5),this.leave){let e=this.leave;e.P??=m.clone(),m.lerpVectors(e.P,m,L(2.4,5.5,e.t))}t.override={p:m,t:h,fov:s?46:44};let g=this.st===`shop`?C4[this.sel]:void 0,_=this.st===`shop`?this.mark:null;if(g&&(m.set(-Math.sin(o)*g[3],g[1]*.55+.7,g[2]-Math.cos(o)*g[3]).applyMatrix4(l.m),h.set(g[0]*.4,g[1]-.62,g[2]).applyMatrix4(l.m)),this.pump2>0&&(this.pump2-=e,m.lerp(h,Math.sin(Math.max(0,this.pump2)/.4*Math.PI)*.12)),t.view(e,this.sim.path,this.sim.s,1,1,0,!1),this.st===`shop`){let n=E4[this.sel],r=this.glowT+=e;R.uGl0.value.set(n[0],n[1],n[2],1).applyMatrix4(l.m).setW(n[6]),R.uGl1.value.set(n[3],n[4],n[5]).applyMatrix4(l.m),R.uGlA.value=r<2.1?(.5-.5*Math.cos(r*6))*(1.5-r*.5)/t.env.cur.exp:0}if(_&&(_.classList.toggle(`on`,!!g),g)){let e=y4(g[0],g[1],g[2]).applyMatrix4(l.m).project(t.cam);_.style.transform=`translate(${(e.x*.5+.5)*us}px,${(.5-e.y*.5)*fo}px)`}}tally(e){this.vista&&this.far(e);let t=this.resultT;this.resultT+=e,t<.45&&this.resultT>=.45&&(this.ui.el.scr.querySelector(`.st`)?.classList.add(`go`),this.au.stamp(),this.au.coin(5))}soundState;chase;rescueScene;latch=!1;bridgeAlarm=!1;finale=0;chasePoint(){let e=this.chase;if(!(!e||this.failWhy||this.finale||e.touching)){if(e.linked){if(e.left<52)return}else{let t=e.rear-this.front,n=e.night?6.75:6,r=(e.left-48)*(n/(e.night?5.05:3.5)-1);if(t<23||t>130||e.left<115||t+10+(n-this.sim.v)**2/1.2>r)return}this.point(!1,this.sim.s)}}rescueAt(e){d();let t=this.chase;if(!t)return;let n=this.sim,r=this.ui.inp;t.horn=!0,t.linked=e===`bridge`,t.touching=!1,t.rear=t.edge-t.length-(t.linked?58:163),t.speed=t.linked?6.4:t.night?5:3.4,n.q[0]=t.rear-(t.linked?0:4)-n.cars[0].len/2,n.u[0]=t.speed+(t.linked?0:.68),r.reg=t.linked?.7:.13,r.brake=0,this.ui.sync(),this.place(0),this.rescueScene.update(0,this.front),this.w.cut()}planEve(e,t){let n=this.guide,r=this.sim,i=this.ui.inp,a=t.fork,o=a?a.at-r.s-t.front:1/0,s=!!a&&!t.thrown&&o<=47,c=!!(this.finale||t.scene);n.phase=this.finale?3:t.phase,n.icon=n.steps[t.phase],n.target=t.target(r.s),n.distance=Math.max(0,n.target-r.s-(a&&!(t.lake&&t.done===2&&t.thrown)?t.front:0)),n.progress=z((r.s-this.m.s)/this.prof.len),n.fork=s?a:void 0,n.action=s&&!c?`turn`:``,n.notch=1,n.speed=t.limit;let l=t.done+`:`+n.action+`:`+n.target;l!==n.key&&(n.key=l,n.wrong=n.idle=n.wait=t.wait=t.wrong=0),n.cue=s?`tap`:`up`,n.hand=c?``:s||!i.reg||n.replay?n.cue:``,c||this.auto?n.helped=0:(t.wrong=i.brake>0?t.wrong+e:0,t.wrong>=6&&(i.brake=0,this.ui.sync(),t.wrong=0,n.glance=1),n.awaitInput?t.wait=0:(t.wait=s||!i.reg?t.wait+e:0,n.wait=s?t.wait:0,n.idle=s?0:t.wait,(t.wait>=5||n.wrong>=2)&&(n.hand=n.cue),t.wait>=6&&(n.helped=1,t.wait>=10&&this.did(s?`turn`:`regUp`)&&this.assistStep())))}driveEve(e,t){let n=this.sim,r=this.w,i=this.ui,a=i.inp,o=this.guide;if(this.auto&&(d(),o.action===`turn`&&t.throwLever(!1),a.reg=1,a.brake=0),this.finale){let a=this.finale;if(this.finale+=e,n.whistle=+(this.finale<.8),t.lake&&(a<3&&Math.floor(a)!==Math.floor(this.finale)&&this.au.bell(660+110*Math.floor(this.finale),.24),t.midnight?.burst(a,this.finale)&&(r.env.flash=.24,this.au.burst(105,.82,.56,.45,`lowpass`,.008,.75,52),this.au.burst(2900,.54,.13,.3,`bandpass`,.018,.46,740),i.buzz(32))),this.finale>=t.duration){this.finish();return}}else{let s=t.step(n,e,a.reg,a.brake);if(this.clk+=e,o.own>0&&n.v>.2&&(this.got(`regUp`),o.own=0),s===`finish`)this.finale=.001,i.navigation(!1),a.reg=a.brake=0,i.sync(),this.point(!1,n.s),this.au.bell(1046,.24);else if(s===`board`||s===`couple`){i.navigation(!1),o.own=0,a.reg=a.brake=0,i.sync(),this.au.clank(.92),this.au.bell(740,.17),i.buzz([30,42,80]),r.shake=.78;let e=r.at(n.path,n.s+(t.lake?-10:t.front-9),+!!t.lake,.65);for(let t=0;t<14;t++)r.puffs.add(e.x,e.y,e.z,Math.sin(t)*2,Math.random(),Math.cos(t),{life:.6+Math.random()*.7,s0:.06,s1:.78,a:.46,drag:1.2,buoy:.55})}else s===`depart`||s===`pass`?(this.au.bell(988,.16),this.point(!1,n.s)):!t.scene&&n.s-(this.checkpoint?.pos??0)>95&&this.point(!1,n.s);let c=Math.floor(n.s/9.6);c!==this.joint&&(this.joint=c,this.au.clack(n.v,.68))}if(t.lake){let n=i.el.midnight,r=Math.max(0,Math.ceil(240-this.clk)),a=this.finale?this.finale<3?String(Math.ceil(3-this.finale)):``:String(Math.floor(r/60))+`:`+String(r%60).padStart(2,`0`);n.textContent!==a&&(n.textContent=a,n.classList.toggle(`count`,!!this.finale));for(let n=0;n<this.windows.length;n++){let r=this.windows[n];r.g.visible=(n!==0&&n!==3||t.aboard)&&(!!this.finale||!!t.scene||n<6),r.p.wantWave=+(this.finale>.1*n||t.scene>0),r.g.visible&&r.p.update(e)}}this.place(e),t.update(n,e,this.finale),this.fast||r.steam(e,n,n.whistle),r.view(e,n.path,n.s,1,1,n.v,!1)}eveAt(e){d();let t=this.eve;if(!t||e===`start`)return;let n=this.sim,r=this.ui.inp,i=e===`finish`||e===`fireworks`?t.forks.length:e===`family`||e===`board`?2:+(e===`second`);for(let e=0;e<i;e++)t.throwLever(!1),t.thrown=!1,t.done++;let a=t.fork;(e===`couple`||e===`board`)&&t.throwLever(!1);let o=a?t.thrown?a.end-1.1:a.at-t.front-22:t.finish;for(let e=n.n-1;e>=0;e--)n.q[e]+=o-n.s;r.reg=+!!a,r.brake=0,n.u.fill(a?t.thrown?1:4:0),this.ui.sync(),e===`fireworks`&&(this.finale=5.3),this.plan(0),this.driveEve(0,t)}fogAt(e){d();let t=this.fog;if(!t||e===`start`)return;let n=this.sim,r=this.ui.inp;t.signal=e===`signal`?0:2,t.pushed=e===`climb`||e===`summit`;let i=(e===`signal`?t.gate-26:e===`approach`?vy-31:e===`climb`?2670:e===`summit`?t.crest:vy-n.cars[0].len/2)-n.s;for(let e=0;e<n.n;e++)n.q[e]+=i;t.touching=e===`contact`,r.reg=e===`climb`?1:e===`approach`?1/3:0,n.u.fill(r.reg?4:0),r.brake=0,this.ui.sync(),this.place(0),t.update(n,0,0),this.w.cut(),this.plan(0)}driveFog(e,t){let n=this.sim,r=this.ui,i=r.inp,a=this.w,o=this.guide;if(this.auto&&(d(),o.action&&(t.act(o.action===`push`),t.aided=!0),i.reg=t.notch(this.front),i.brake=0),this.finale){if(this.finale+=e,n.whistle=+(this.finale<1.25),this.finale>8.4){this.finish();return}}else{let s=t.touching,c=t.step(n,e,i.reg,i.brake);n.whistle=i.whistle,this.clk+=e,c===`summit`?(this.finale=.001,o.action=o.hand=``,r.navigation(!1),i.reg=i.brake=0,r.sync(),this.point(!1,n.s),a.env.set(`seadawn`,!1,1.15),this.nightT=0,this.au.bell(1046,.24),this.au.play(`dawn`),r.buzz([35,55,120]),a.cut()):c?(c===`bump`&&(this.sc[0]=56),o.own=0,i.reg=i.brake=0,r.sync(),this.au.clank(c===`bump`?.7:.35),a.shake=c===`bump`?1:.32,r.buzz(c===`bump`?60:18),this.point(!1,n.s)):(t.pushed&&i.reg>.67&&t.notch(this.front)<1&&(this.sc[1]=Math.max(35,this.sc[1]-e*1.1)),o.own>0&&n.v>.2&&this.got(`regUp`),o.own<0&&n.acc<-.1&&n.v>.2&&this.got(`brkUp`),!s&&n.s-(this.checkpoint?.pos??0)>90&&this.point(!1,n.s));let l=Math.floor(n.s/9.6);l!==this.joint&&(this.joint=l,this.au.clack(n.v,.8))}if(this.place(e),t.update(n,e,this.finale),a.opp.g.visible){for(let e=0;e<this.windows.length;e++)this.windows[e].p.wantWave=+(this.finale>.12*e||t.compression>0||!t.pushed&&e===1);this.waving(e)}this.fast||a.steam(e,n,n.whistle),a.view(e,n.path,n.s,1,1,n.v,!1)}driveChase(e,t){let n=this.sim,r=this.ui,i=r.inp,a=this.w,o=this.rescueScene;if(this.finale){this.finale+=e,o.update(this.fast?0:e,this.front,0,z(this.finale/2.5)),a.view(e,n.path,n.s,1,1,0,!1),this.finale>2.8&&this.finish();return}if(this.auto){d();let e=t.hint(this.front,n.v,i);e===`regUp`&&(i.reg=.62),e===`regDown`&&(i.reg=0),e===`brkUp`&&(i.brake=t.linked?.72:.36),e===`brkDown`&&(i.brake=0)}let s=this.guide,c=i;if(!this.auto&&!this.save.set.precise){let r=t.rear-this.front,a=t.linked?Math.min(6.4,Math.sqrt(Math.max(0,t.left-5)*1.5)):t.speed+Math.min(2.5,.55+r*.075),o=(a-n.v)*1.9+.18;(t.linked&&t.left<45||!t.linked&&(r<30||n.v>a||s.go))&&(c={...i,reg:z(o),brake:t.linked&&t.left<6?1:z(-o)}),!t.linked&&!t.waiting&&!i.reg&&!s.go&&!s.whistle&&(n.v<.1||r>(t.night?110:74))&&(e=0),!t.linked&&r<6&&(n.u[0]=Math.min(n.v,t.speed+.7))}let l=!this.auto&&!t.linked&&!t.waiting&&!i.reg&&!n.v&&n.s===this.m.s;l&&(e=0);let u=t.step(e,this.front,n.v,c,this.auto||s.whistle>0,this.auto||this.latch,n.path.at(n.path.g,t.rear),!1);if(n.reg=c.reg,n.brake=n.bc[0]=c.brake,n.whistle=i.whistle,n.acc=e?(t.v-n.v)/e:0,n.q[0]+=t.ds,n.u[0]=t.v,n.dist+=t.ds,n.drv+=t.ds/.42,n.roll[0]=n.path.at(n.path.k,n.s)*n.v*n.v*.11,this.clk+=e,this.place(e),this.waving(e),o.update(this.fast?0:e,this.front),u===`hit`||u===`escaped`||u===`edge`){u!==`escaped`&&o.burst(t.rear,!0),this.fail(u);return}if(u===`contact`||u===`coupled`||u===`crossed`||u===`help`){let e=t.linked;this.au.ratchet(),this.au.clank(e?.9:.42),a.shake=e?1.8:.8,r.buzz(e?[30,40,70]:25),u===`coupled`&&s.manual&&(this.got(`couple`),this.joy()),u===`crossed`&&s.manual&&(this.got(`cord`),this.joy()),e&&(o.burst(t.rear,!0),this.au.bell(880,.18),this.latch=!1),u!==`contact`&&this.chasePoint()}else n.s-(this.checkpoint?.pos??this.m.s)>60&&this.chasePoint();if(t.night&&t.left<76&&!this.bridgeAlarm&&(this.bridgeAlarm=!0,r.root.classList.add(`bridge`),this.au.rock(.65),a.shake=2,o.burst(t.edge+11,!1),a.env.flash=.46),u===`safe`){this.finale=.001,n.u.fill(0),t.speed=0,this.point(!1,n.s),r.sync(),this.joy(),this.au.bell(1046,.24),this.au.coin(3),r.buzz([35,55,120]),o.burst(this.front,!1),t.night&&o.splash(),r.big(t.night?`全員平安`:`接回來了`);return}let f=Math.floor(n.s/9.6);f!==this.joint&&(this.joint=f,this.au.clack(n.v,.8)),(t.waiting||l)&&a.cut(),a.steam(e,n,n.whistle),a.view(e,n.path,n.s,1,1,n.v,!1,t.night?0:1-L(6,22,n.s-this.m.s)),s.own>0&&n.v>.2&&this.got(`regUp`),s.own<0&&n.acc<-.1&&this.got(`brkUp`)}timberPoint(){let e=this.sim,t=this.step,n=this.timber.load;this.failWhy||this.dw||e.derail||e.rev!==e.facing||e.v*e.facing<-.05||n.risk>.82||n.damage>70||t.s-e.s<Math.max(85,e.v*e.v*1.55)||this.point(!1,e.s)}timberAt(e){if(!this.timber)return;d();let t=this.sim,n=e===`run`?1730:e===`bridge`?1158:1298;this.w.mode=2,this.timber.jump();let r=n-t.s;for(let e=0;e<t.n;e++)t.q[e]+=r*t.facing;t.u.fill(e===`run`?8.5:8.1),t.bc.fill(0),this.ui.inp.reg=this.ui.inp.brake=t.brake=0,this.ui.sync(),this.place(0),this.timber.drive(t,0),this.w.cut()}freight(e){let t=this.timber,n=t.load,r=this.sim;Math.abs(r.v),this.ui.inp,t.drive(r,e),this.dw?t.deliver(r,this.dw.t):this.auto&&n.damage>=100?this.fail(`shifted`):r.s-(this.checkpoint?.pos??0)>=80&&this.timberPoint()}move(e,t=e){let n=this.w,r=this.sim,i=this.ui,a=i.inp,o=this.step;if(this.failWhy){this.failT+=e,this.failWhy===`hit`&&this.rescueScene?.update(e,this.front,this.failT),r.u=r.u.map(t=>t*Math.exp(-e*2.4)),this.failWhy===`derail`&&(r.roll=r.roll.map((t,n)=>H(t,(Math.sign(t)||1)*(.1+.24*z(Math.abs(t)*8)+n*.02),3,e))),r.reg=0;for(let t=0;t<r.n;t++)r.q[t]+=r.u[t]*e;this.place(e),n.view(e,r.path,r.s,r.facing,1,r.v,!1),this.failT>1.5&&this.failCard();return}if(!this.auto&&!this.dw&&o.k===`stop`&&o.p===r.path&&(r.s>=o.s+12||this.guide.backing)&&!this.fog&&!this.chase){if(r.u.fill(0),r.reg=0,r.brake=1,!this.guide.backing&&this.guide.action===`back`)return;if(this.guide.backing){let t=Math.min(r.s-o.s,e*5);for(let e=0;e<r.n;e++)r.q[e]-=t*r.facing;r.dist-=t,r.drv-=t/.42,r.s<=o.s+.01&&(this.guide.backing=!1,this.still=0)}this.place(e),n.cut(),n.view(t,r.path,r.s,r.facing,1,0,!1);return}if(this.timber?.loading){this.auto&&d(),n.view(t,r.path,r.s,r.facing,1,0,!1),this.timber.loadingTick(t,this.auto);return}if(this.eve){this.driveEve(e,this.eve);return}if(this.fog){this.driveFog(e,this.fog);return}if(this.chase){this.driveChase(e,this.chase);return}if(this.routing){n.cut(),n.view(t,r.path,r.s,r.facing,1,0,!1),this.auto&&this.signalTap(_4[this.i][this.code],!0);return}if(this.auto&&(d(),this.pilot(e)),this.waving(e),this.stall){this.stall.update(e,this.auto,!1);for(let e of this.leavers)e.path.length||(e.g.visible=!1)}if(this.coalT-=e,this.clk+=this.dw?0:e,this.cruise&&!this.dw){let e=r.path.at(r.path.g,r.s)*r.facing,t=Math.min(this.cruise,this.lim*.92)*(this.numb>0?.52:1)-Math.abs(r.v);r.reg=z(t*.6+Math.max(0,e)*8),r.brake=z(-t*.45+Math.max(0,-e)*8.6-(t>0?t:0)),r.whistle=a.whistle,r.sand=r.injector=!1,a.reg=r.reg,a.brake=r.brake,i.sync()}else if(this.dw){if(r.reg=0,r.brake=1,r.sand=!1,r.whistle=r.P>1?a.whistle:0,r.injector=!1,r.u.fill(0),this.rear>0&&(r.bed=H(r.bed,.8,.5,e),r.W=H(r.W,.82,.6,e),r.sandLeft=H(r.sandLeft,1,.8,e),r.P=H(r.P,Math.max(r.P,9),.4,e)),this.dw.t+=e,this.dw.t>2.2&&this.dw.end()||this.dw.t>10&&!this.dw.quiet){let e=this.dw.fin;this.dw=null,n.override=null,n.cut();for(let e of this.walkers)e.t<=900&&!(e.t>5&&!e.on)&&(e.t=999,e.p.path.length&&(e.p.path=[]),e.end?.());if(e(),this.st!==`drive`)return}}else r.reg=a.reg,r.brake=a.brake,r.sand=a.sand,r.whistle=a.whistle,r.hand=+!!a.hand,r.injector=a.inj;let s=!this.auto&&!this.dw&&!this.cruise,c=s?this.regulate():1/0,l=r.drag;this.pushing&&(r.drag=Math.max(l,.28)),r.step(e),s&&this.guardSpeed(c,e),this.pushing&&(r.drag=l),this.place(e);for(let t of this.ev)(t.done||t.p!==r.path)&&t.e.k!==`runaway`||t.done||t.upd(e);if(this.failWhy||this.timber&&(this.freight(e),this.failWhy)||this.plow&&(this.plough(e,Math.abs(r.v)),this.failWhy))return;{let t=this.m.job;if(this.armT>0&&(this.armT-=e),t===`mail`||t===`log`){for(let t of n.train.cars)if(t instanceof d0&&(t.out=H(t.out,+(this.armT>0),this.armT>0?16:5,e),t.arm.rotation.y=1.5*(1-t.out)),t instanceof u0){let i=n.train.cars.indexOf(t);t.lean=H(t.lean,z((r.roll[i]??0)*2.2,-.2,.2),4,e),t.logs.rotation.z=t.lean*.5,t.logs.position.x=-t.lean*.35}}t===`log`&&(this.tumble(e),r.over>.93&&!this.dw&&this.spill((r.over-.9)*46*e))}{let t=this.rookie?1.3:.4;this.roll=Math.abs(r.v)<.3?0:this.roll+e,r.kick=V(this.m.job===`log`?1.8:3.4,t,L(9,15,this.roll))}this.greet(e),this.side.update(e,r.whistle,r.s,r.path===U,this.cheer),!this.timber&&o.k===`stop`&&!this.spawned.has(o.st.id)&&o.p===r.path&&o.s-r.s<280&&(this.spawned.add(o.st.id),this.crowd(o.st,o.load===`on`?`wait`:`off`));for(let e=this.folk.length-1;e>=0;e--){let t=this.folk[e];t.path===r.path&&r.s-t.s>190&&(n.sc.remove(t.p.g),t.p.rig.mesh.skeleton.dispose(),this.folk.splice(e,1))}o.k===`stop`&&o.load===`meet`&&this.meet(e,o);let u=Math.abs(r.v),f=r.v*r.facing;if(this.still=u<.06?this.still+e:0,!this.dw){if(o.k===`stop`&&o.p===r.path){let e=o.s-r.s;if(this.still>.35&&(Math.abs(e)<12||!this.auto&&!this.save.set.precise&&e<0&&e>-40)){if(!this.auto&&!this.save.set.precise){for(let t=0;t<r.n;t++)r.q[t]+=e*r.facing;this.place(0)}this.arrive(o,e)}else if(e<-170){this.fail(`missed`);return}}else o.k===`switch`&&o.p===r.path?this.rear>o.p.len-120+3&&this.still>.3&&(this.sw=1,this.auto||(this.reverser(),a.reg=.67,a.brake=0,i.sync())):o.k===`pass`&&r.path===o.p&&r.s>o.s?this.advance():o.k===`spur`&&r.path===wo&&r.s>To&&this.still>.7&&(this.i++,r.drag=0,this.hold(()=>this.dw.t>4.5,()=>this.finish()))}if(r.derail){this.fail(`derail`);return}let p=r.path.len-1.4;if(this.front>p&&r.path!==wo){if(u>2.4){this.fail(`buffer`);return}f>0&&(r.u.fill(0),r.q=r.q.map(e=>e-(this.front-p)*r.facing))}else o.k===`switch`&&this.front>p-26&&u>1.5&&this.talk(`buffer`,6);if(f<-.25&&r.rev===r.facing?(this.backS+=u*e,this.backS>1.5&&this.talk(`back`,9),this.backS>70&&this.fail(`back`)):f>=0&&(this.backS=0),r.rev!==r.facing&&u>.3&&this.sw!==1&&(o.s-r.s>190||r.facing>0&&r.tail<4)){this.fail(`back`);return}if(r.slip>.35&&this.talk(`slip`,14),r.over>1.02&&this.talk(`fast`,9),this.failWhy)return;this.m.id===`s6`&&!this.dw&&r.s-(this.checkpoint?.pos??this.m.s)>=75&&this.point(!1,r.s),u>.3&&(Math.abs(r.acc)>1.3&&!((this.launch>0||this.roll<15&&r.acc*r.rev>0)&&r.brake<.1)&&(this.sc[0]-=8*e),r.slip>.3&&(this.sc[0]-=3*e),r.over>.97&&this.m.job!==`log`&&(this.sc[1]-=(r.over-.9)*(r.bend&&r.s>r.bend.a-20&&r.s<r.bend.b+40?4:38)*e)),this.save.km;let m=Math.floor((r.s+2)/9.6);m!==this.joint&&(this.joint=m,this.au.clack(u,n.mode===2?.5:1),n.mode===0&&(n.shake=Math.max(n.shake,z(u/14)*.5))),r.over>1&&(n.shake=Math.max(n.shake,(r.over-.95)*2)),!r.v&&r.path===wo&&n.cut(),n.steam(e,r,r.whistle),n.view(t,r.path,r.s,r.facing,1,r.v,!1),this.launch=Math.max(0,this.launch-e)}come=-1;greet(e){if(this.come<0)return;let t=this.w;ls[0];let n=t.opp;if(this.oppOn||this.sim.path!==U||this.sim.s>400){this.come=-1,this.oppOn||(n.g.visible=!1);return}if(this.come<=32&&e)return;let r=Math.min(9,Math.sqrt(Math.max(0,this.come-32)*2*.55));if(this.come-=r*e,n.dist+=r*e,n.drv=n.dist/.42,n.place(U,this.opposed(this.come),-1,this.flatRoll,z(r/12),this.T,this.siding),r>.5&&Math.random()<.1&&this.au.clack(r,.5),this.T>.9&&!this.said.has(`horn`)){this.said.set(`horn`,this.T);for(let[e,t]of[[311,0],[370,0],[311,.55],[370,.55]])this.au.tone(e,.42,.07,`sawtooth`,0,.5,t,.03)}}meet(e,t){let n=this.w,r=f_(t.st),i=this.clk>t.par;if(!this.oppOn){if(t.s-this.sim.s>260&&!this.dw)return;this.oppOn=!0,n.opp.setup(this.others(this.sim.tune.diesel?[`steam`,`tender`,`wood`]:[`diesel`,`wood`,`view`]));for(let e of n.opp.cars)e.dirt=.3;n.opp.g.visible=!0,this.oppS=i?t.s+6:t.s+12,this.oppV=0}let a=!!this.dw&&this.dw.t>(i?1.5:.2),o=a?this.oppS<t.s-60?9:7.2:0;if(this.oppV=H(this.oppV,o,a?.7:2,e),this.oppS-=this.oppV*e,n.opp.dist-=this.oppV*e*-1,n.opp.drv=n.opp.dist/.42,n.opp.place(U,this.opposed(this.oppS),-1,this.flatRoll,z(this.oppV/12),this.T,r),a&&this.oppV>1&&Math.random()<.3){let e=n.opp.cars[0],t=y4(0,2.6,-1.6).applyMatrix4(e.m);n.puffs.add(t.x,t.y,t.z,0,3,0,{life:1.4,s0:.2,s1:1.5,a:.22,col:[.2,.2,.2]})}if(a&&this.dw.t>1.2&&!this.said.has(`horn`)){this.said.set(`horn`,this.T);for(let[e,t]of[[311,0],[370,0],[311,.55],[370,.55]])this.au.tone(e,.42,.09,`sawtooth`,0,.5,t,.03)}this.oppV>.5&&Math.random()<.12&&this.au.clack(this.oppV,z(1-Math.abs(this.oppS-this.sim.s)/60)*.8)}did(e){return this.seen.includes(v4[e]??=`x:`+e)}got(e){this.auto||this.did(e)||(this.seen.push(`x:`+e),N(this.save),this.joy(),this.guide.freeze=.18)}dials(){this.ui.fit(!!this.save.set.leftHand)}bad=``;pilot(e){let t=this.sim,n=this.w.train.cars,r=this.ui.inp,i=this.step,a=Math.abs(t.v);if(r.whistle=0,r.hand=!1,r.sand=!1,this.saw?.on){this.sawMove(Math.sin(this.T*7)>0?us*.03:-us*.03);return}if(this.dw)return;if(i.k===`switch`&&this.sw===1){r.reg=0,r.brake=1,a<.05&&this.reverser(),this.ui.sync();return}let o=this.m.steps.slice(this.i).find(e=>e.k!==`pass`),s=o.k===`spur`?1e4:o.p===t.path?o.s-t.s:1e4,c=14;if(this.timber){let e=this.timber.load,n=(Math.min(e.long?11.8:9.6,(e.limit||10)*.95,Math.sqrt((e.long?.49:.75)*Math.max(0,s-1)))-a)*.72+t.path.at(t.path.g,t.s)*9.81+.055+a*a*.0011;r.reg=s<2?0:z(n,0,.85),r.brake=s<2?1:z(-n*1.16),r.sand=e.risk>.4||s<95,this.ui.sync();return}for(let e of this.ev){if(e.done||e.p!==t.path||this.bad===`blind`&&e.e.k!==`cross`)continue;let i=e.s-this.front;if(e.e.k===`cross`&&i<150&&i>60&&(r.whistle=1),(e.e.k===`animal`||e.e.k===`cow`)&&e.haz&&i<170&&i>0&&(r.whistle=1),e.e.k===`signal`&&e.haz&&(i<45&&a<.1&&(r.whistle=1),c=Math.min(c,Math.sqrt(.7*Math.max(0,i-14)))),e.e.k===`tree`&&e.haz&&(c=Math.min(c,Math.sqrt(.7*Math.max(0,i-9)))),e.e.k===`bag`&&this.bad!==`whistle`){let r=n.findIndex(e=>e instanceof d0),i=e.s-(t.q[r]*t.facing+1.5);i>0&&i<a*.5&&this.armT<=0&&this.ui.onAct()}e.e.k===`rock`&&i<170&&i>-30&&e.haz&&(c=Math.min(c,i>25&&this.still<.1&&!this.said.has(`rock_push`)?Math.sqrt(.7*Math.max(0,i-22)):2.4))}if(this.bad===`whistle`&&(r.whistle=0),this.bad===`fast`)c=20;else for(let e=0;e<120;e+=6){let n=t.s+e;n<t.path.len&&(c=Math.min(c,Math.sqrt((t.lim(t.path,n)*.93)**2+.6*e)))}if(t.airFail){r.reg=0,this.bad!==`none`&&(this.pump=t.handHeat>.5?!1:t.handHeat<.15||this.pump,r.hand=this.pump&&a>9.3,r.sand=r.hand&&a>11.5),t.s>2080&&t.s<2200&&this.bad!==`whistle`&&(r.whistle=1),this.ui.sync();return}if(this.plow){for(let e=0;e<60;e+=5){let n=this.snow.pace(t.path,this.front+e);n<90&&(c=Math.min(c,Math.sqrt(n*n+.5*e)))}for(let e of this.ev)e.e.k===`ice`&&e.haz&&!e.done&&e.s-this.front<60&&e.s>this.front&&(r.whistle=.8)}c=Math.min(c,Math.sqrt(.8*Math.max(s-.5,0))),this.m.id===`m4`&&(c=Math.min(c,9)),this.m.job===`log`&&this.bad!==`fast`&&(c=Math.min(c,8.5)*.9);let l=+t.path.at(t.path.g,t.s),u=c-a;r.reg=u>0?Math.min(.95,.25+u*.35+Math.max(0,l)*8):0,r.brake=u<-.25?Math.min(1,-u*.45+Math.max(0,-l)*5):0,s<6&&a<.4&&s>.4&&(r.reg=.35+l*8,r.brake=0),(s<.4||c<.06)&&(r.reg=0,r.brake=1),(t.slip>.1||this.slick)&&(r.sand=!0),r.reg>0&&(r.reg=Math.min(r.reg,.93*t.mu()*134e3/(43e3*Math.min(1,7.4/Math.max(.1,a))*Math.min(1.06,t.P/9.5)))),t.bed<.6&&this.bad!==`nofire`&&this.coal(),r.inj=t.W<.35||r.inj&&t.W<.6,this.ui.sync()}pump=!0;info(){let e=this.sim;return{st:this.st,m:this.m.id,i:this.i,s:+e.s.toFixed(1),v:+(e.v*b4).toFixed(1),P:+e.P.toFixed(1),W:+e.W.toFixed(2),bed:+e.bed.toFixed(2),clk:+this.clk.toFixed(0),dw:!!this.dw,sc:this.sc.map(e=>+e.toFixed(0)),earn:this.earn,cash:this.save.cash,over:+e.over.toFixed(2),...this.timber?{logs:this.timber.load.offsets.length,lean:this.timber.load.lean,damage:this.timber.load.damage}:{},...this.eve?{turns:this.eve.done,thrown:this.eve.thrown,scene:this.eve.scene,finale:this.finale}:{},...this.w.stats,tier:this.w.step}}},r3=(e,t)=>fs.find(n=>n.id===e&&So[n.path]===t);function i3(e){return a3(e).g}function a3(e){let t=new WeakMap,n=new WeakMap,r=i=>{if(!i||typeof i!=`object`||typeof Node<`u`&&i instanceof Node)return i;let a=t.get(i);if(a)return a;let o=new Proxy(i,{get(t,i){let a=Reflect.get(t,i);return typeof a==`function`?Array.isArray(t)&&Reflect.get(Array.prototype,i)===a?a:t===e&&i===`info`?()=>e.info():(...o)=>{let s=t===e&&[`did`,`knows`,`next`,`opening`].includes(String(i))||t===e.ui&&(i===`free`||i===`stopped`||i===`aims`)||t===e.w?.gl&&i===`getPixelRatio`||t===e.sim?.path&&i===`at`||t===e.sim&&(i===`S`&&!o.length||i===`lim`)||t===e.snow&&(i===`next`||i===`ball`||i===`drift`);s||d();let c=a.apply(t,o.map(e=>n.get(e)??e));return s?r(c):c}:r(a)},getOwnPropertyDescriptor(e,t){let n=Reflect.getOwnPropertyDescriptor(e,t);return n?.configurable&&`value`in n&&(n.value=Reflect.get(o,t)),n},setPrototypeOf(e,t){return d(),Reflect.setPrototypeOf(e,t)},set(e,t,r){return d(),Reflect.set(e,t,n.get(r)??r)},deleteProperty(e,t){return d(),Reflect.deleteProperty(e,t)},defineProperty(e,t,n){return d(),Reflect.defineProperty(e,t,n)}});return t.set(i,o),n.set(o,i),o},{w:i,ui:a,au:o}=e,s=performance.now();return{g:r(e),w:r(i),ui:r(a),au:r(o),MISSIONS:r(cn),STEPS:r(Ev),loadMs:s,hotMs:s,ready:!0,info:()=>e.info(),eve:(t,n=`start`)=>{d(),e.fast=!0;try{e.start(cn.find(e=>e.eve===t)),e.eveAt(n)}finally{e.fast=!1}return e.info()},fog:(t=`start`)=>{d(),e.fast=!0;try{e.start(cn.find(e=>e.fog)),e.fogAt(t)}finally{e.fast=!1}return e.info()},timber:t=>{d(),e.fast=!0;try{e.start(cn.find(e=>e.id===(t===`mill`||t===`run`?`t1`:`t2`)),t===`bridge`||t===`bend`?2:0),t!==`mill`&&t!==`storm`&&e.timberAt(t)}finally{e.fast=!1}return e.info()},chase:t=>{d(),e.fast=!0;try{e.start(cn.find(e=>e.id===(t===`freight`||t===`match`?`r1`:`r2`))),(t===`match`||t===`bridge`)&&e.rescueAt(t)}finally{e.fast=!1}return e.info()},go:(t,n=0)=>{d(),e.fast=!0,e.start(cn[t],n),e.fast=!1},job:(t,n=``,r=0,i=``)=>{d();let a=`2026-01-01`;for(let o=0;o<400;o++,a=Sr(a,1)){let o=ur(a,t===`lake`?10:/^(plow|supply|fair)$/.test(t)?5:3).find(e=>e.intro===`d_`+t&&(!n||e.mood===n));if(o)return i&&(o.look=i),e.fast=!0,e.start(o,r),e.fast=!1,o.name+` `+o.mood}return`沒有`},run:(t,n)=>{d(),e.fast=o.skip=!0;let r=0,a=n?Function(`g`,`return `+n):null;for(;r<t&&(e.tick(1/60),r+=1/60,!a?.(e)););e.fast=o.skip=!1,i.cut();for(let e=0;e<60;e++)i.env.update(Math.min(.25,r/60),i.cam.position,i.look);return r}}}async function o3(e,t,n,r,i,a,o,s){let c=new URLSearchParams(location.search),l=c.get(`uncap`)===`1`,u=new ny(document.getElementById(`c`),r,i);u.auto=n.set.q<0&&!c.has(`q`)&&!l,u.eco=!!n.set.eco&&!l,u.half=!!n.set.qa?.h&&u.auto,u.eco&&(u.step=Math.max(u.step,3));let d=si(n),f=d?{p:d.p,s:d.s,k:d.kinds}:{p:cn[0].p,s:128,k:n.stars.m1?void 0:cn[0].kinds};await u.build(t=>e.prog(.08+t*.62),f.p.pos(f.s,{x:0,y:0,z:0}),f.k),(await on.folk).forEach((e,t)=>dv(`h`+t,e)),await u.sky;let p=new n3(u,e,t),m=performance.now(),h=!1,g=!1;await p.prepareScene(),performance.mark(`rail-scene`),e.prog(.74),await u.compile(),e.prog(.9),p.tick(0),await a,await u.first(t=>e.prog(.9+t*.1)),u.ter.both=!1,e.prog(1),performance.mark(`rail-ready`),m=performance.now(),on.map.then(e=>{p.rm.set(e),p.rm.prepareRails()}).catch(()=>{});{let n=window.Capacitor?.Plugins?.App;n?.addListener(`backButton`,()=>p.back()),n?.addListener(`pause`,()=>{e.letGo(),e.frozen||p.pause(),t.suspend()}),n?.addListener(`resume`,()=>{m=performance.now(),p.st!==`pause`&&!e.frozen&&t.resume()}),p.onExit=()=>n?.exitApp()}addEventListener(`resize`,()=>{u.resize(),h&&(p.dials(),u.render(0))}),document.addEventListener(`visibilitychange`,()=>{document.hidden||(m=performance.now(),p.st!==`pause`&&!e.frozen&&t.resume())}),e.thaw=()=>{m=performance.now()},addEventListener(`keydown`,n=>{if([`Space`,`ArrowUp`,`ArrowDown`].includes(n.code)&&n.preventDefault(),!n.repeat&&!(e.frozen||p.st===`pause`&&![`Escape`,`KeyP`,`KeyM`,`Enter`].includes(n.code)))switch(p.st!==`pause`&&t.start(),n.code){case`KeyW`:case`ArrowUp`:e.setLever(1);break;case`KeyS`:case`ArrowDown`:e.setLever(-1);break;case`KeyX`:e.setLever(0);break;case`Space`:e.onTarget();break;case`ArrowLeft`:case`KeyA`:for(let e=0;e<4;e++)p.sawMove(-us);break;case`ArrowRight`:case`KeyD`:for(let e=0;e<4;e++)p.sawMove(us);break;case`KeyM`:document.getElementById(`route`)?p.resume():p.route();break;case`Escape`:case`KeyP`:p.back();break;case`Enter`:{let e=document.querySelector(`#confirm [data-a=no]`)??document.querySelector(`#scr .hot, #scr .pl`);p.st===`drive`?p.ui.onAct():e?.click()}}});let _=!1;u.gl.domElement.addEventListener(`webglcontextlost`,()=>{_=!0,p.pause(),t.suspend()}),u.gl.domElement.addEventListener(`webglcontextrestored`,()=>location.reload());let v=matchMedia(`(orientation:portrait) and (max-width:700px)`),y=window.top!==window,b=new up;u.gl.setAnimationLoop(n=>{if(_||document.hidden)return;if(e.frozen){h=!0,u.dirty&&u.render(0);return}if(n=Math.max(n,performance.now()-20),!l&&!b.hit(n,u.beat))return;let r=(n-m)/1e3;if(m=n,p.fast||r<=0)return;let i=performance.now(),a=Math.min(.05,r);!y&&v.matches&&p.st===`drive`&&p.pause(),(h=p.st===`pause`)?u.dirty&&u.render(0):p.mid||(e.advance(a),p.tick(a),u.render(a),!g&&p.st===`drive`&&Math.abs(p.sim.v)>.05&&(g=!0,performance.mark(`rail-roll`),u.sharpen(),t.enableMusic(),p.prepareRoad().catch(s)),!document.hidden&&!p.busy&&u.perf(r,performance.now()-i))}),Object.assign(window,{__game:a3(p)});{let e=o(u);p.onBroken=s,p.quick=e===`go`,p.menu(e)}return p}export{o3 as boot,i3 as measuredGame,a3 as measurementAPI};