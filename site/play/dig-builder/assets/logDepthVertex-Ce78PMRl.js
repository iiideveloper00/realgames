import{D}from"./index-CN-k0SPX.js";var t=`decalVertexDeclaration`;D.IncludesShadersStore[t]||(D.IncludesShadersStore[t]=` `);var n={name:t,shader:` `},r=`uvAttributeDeclaration`,i=`#ifdef UV{X}
attribute vec2 uv{X};
#endif
`;D.IncludesShadersStore[r]||(D.IncludesShadersStore[r]=i);var a={name:r,shader:i},o=`instancesDeclaration`,s=`#ifdef INSTANCES
attribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;
#ifdef INSTANCESCOLOR
attribute vec4 instanceColor;
#endif
#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)
uniform mat4 world;
#endif
#if defined(VELOCITY) || defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
attribute vec4 previousWorld0;attribute vec4 previousWorld1;attribute vec4 previousWorld2;attribute vec4 previousWorld3;
#ifdef THIN_INSTANCES
uniform mat4 previousWorld;
#endif
#endif
#else
#if !defined(WORLD_UBO)
uniform mat4 world;
#endif
#if defined(VELOCITY) || defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
uniform mat4 previousWorld;
#endif
#endif
`;D.IncludesShadersStore[o]||(D.IncludesShadersStore[o]=s);var c={name:o,shader:s},l=`prePassVertexDeclaration`;D.IncludesShadersStore[l]||(D.IncludesShadersStore[l]=` `);var u={name:l,shader:` `},d=`samplerVertexDeclaration`,f=`#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0
varying vec2 v_VARYINGNAME_UV;
#endif
`;D.IncludesShadersStore[d]||(D.IncludesShadersStore[d]=f);var p={name:d,shader:f},m=`bumpVertexDeclaration`,h=`#if defined(BUMP) || defined(BENTNORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)
#if defined(TANGENT) && defined(NORMAL)
varying mat3 vTBN;
#endif
#endif
`;D.IncludesShadersStore[m]||(D.IncludesShadersStore[m]=h);var g={name:m,shader:h},_=`fogVertexDeclaration`,v=`#ifdef FOG
varying vec3 vFogDistance;
#endif
`;D.IncludesShadersStore[_]||(D.IncludesShadersStore[_]=v);var y={name:_,shader:v},b=`lightVxFragmentDeclaration`,x=`#ifdef LIGHT{X}
uniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};
#ifdef SPECULARTERM
uniform vec4 vLightSpecular{X};
#else
vec4 vLightSpecular{X}=vec4(0.);
#endif
#ifdef SHADOW{X}
varying vec4 vPositionFromLight{X};varying float vDepthMetric{X};uniform mat4 lightMatrix{X};
uniform vec4 shadowsInfo{X};uniform vec2 depthValues{X};
#endif
#endif
`;D.IncludesShadersStore[b]||(D.IncludesShadersStore[b]=x);var S={name:b,shader:x},C=`lightVxUboDeclaration`,w=`#ifdef LIGHT{X}
uniform Light{X}
{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;
vec4 shadowsInfo;vec2 depthValues;} light{X};
#ifdef SHADOW{X}
varying vec4 vPositionFromLight{X};varying float vDepthMetric{X};uniform mat4 lightMatrix{X};
#endif
#endif
`;D.IncludesShadersStore[C]||(D.IncludesShadersStore[C]=w);var T={name:C,shader:w},E=`prePassVertex`;D.IncludesShadersStore[E]||(D.IncludesShadersStore[E]=` `);var e={name:E,shader:` `},O=`uvVariableDeclaration`,k=`#if !defined(UV{X}) && defined(MAINUV{X})
vec2 uv{X}=vec2(0.,0.);
#endif
#ifdef MAINUV{X}
vMainUV{X}=uv{X};
#endif
`;D.IncludesShadersStore[O]||(D.IncludesShadersStore[O]=k);var A={name:O,shader:k},j=`samplerVertexImplementation`,M=`#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0
if (v_INFONAME_==0.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uvUpdated,1.0,0.0));}
#ifdef UV2
else if (v_INFONAME_==1.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv2Updated,1.0,0.0));}
#endif
#ifdef UV3
else if (v_INFONAME_==2.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv3,1.0,0.0));}
#endif
#ifdef UV4
else if (v_INFONAME_==3.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv4,1.0,0.0));}
#endif
#ifdef UV5
else if (v_INFONAME_==4.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv5,1.0,0.0));}
#endif
#ifdef UV6
else if (v_INFONAME_==5.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv6,1.0,0.0));}
#endif
#endif
`;D.IncludesShadersStore[j]||(D.IncludesShadersStore[j]=M);var N={name:j,shader:M},P=`bumpVertex`,F=`#if defined(BUMP) || defined(BENTNORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)
#if defined(TANGENT) && defined(NORMAL)
vec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tangentUpdated.w;vTBN=mat3(finalWorld)*mat3(tbnTangent,tbnBitangent,tbnNormal);
#endif
#endif
`;D.IncludesShadersStore[P]||(D.IncludesShadersStore[P]=F);var I={name:P,shader:F},L=`fogVertex`,R=`#ifdef FOG
vFogDistance=(view*worldPos).xyz;
#endif
`;D.IncludesShadersStore[L]||(D.IncludesShadersStore[L]=R);var z={name:L,shader:R},B=`shadowsVertex`,V=`#ifdef SHADOWS
#if defined(SHADOW{X}) && !defined(SHADOWCUBE{X})
vPositionFromLight{X}=lightMatrix{X}*worldPos;
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetric{X}=(-vPositionFromLight{X}.z+light{X}.depthValues.x)/light{X}.depthValues.y;
#else
vDepthMetric{X}=(vPositionFromLight{X}.z+light{X}.depthValues.x)/light{X}.depthValues.y;
#endif
#endif
#endif
`;D.IncludesShadersStore[B]||(D.IncludesShadersStore[B]=V);var H={name:B,shader:V},U=`vertexColorMixing`,W=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
vColor=vec4(1.0);
#ifdef VERTEXCOLOR
#ifdef VERTEXALPHA
vColor*=colorUpdated;
#else
vColor.rgb*=colorUpdated.rgb;
#endif
#endif
#ifdef INSTANCESCOLOR
vColor*=instanceColor;
#endif
#endif
`;D.IncludesShadersStore[U]||(D.IncludesShadersStore[U]=W);var G={name:U,shader:W},K=`logDepthVertex`;D.IncludesShadersStore[K]||(D.IncludesShadersStore[K]=` `);var q={name:K,shader:` `};export{n as _,I as a,e as c,y as d,g as f,a as g,c as h,z as i,T as l,u as m,G as n,N as o,p,H as r,A as s,q as t,S as u};