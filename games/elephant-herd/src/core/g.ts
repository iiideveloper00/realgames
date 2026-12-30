import * as THREE from 'three'
/** 全域共用 uniform：所有材質共用同一份參考，改一次全部生效 */
export const G = {
  uTime: { value: 0 },
  tHorizon:{value:null as THREE.Texture|null},uEnv:{value:0},
  uSunDir: { value: new THREE.Vector3(0.5, 0.5, 0.5).normalize() },
  uSunC: { value: new THREE.Vector3(4, 3, 2) },
  /** 六個方向的環境光（+x -x +y -y +z -z） */ uAmb: { value: Array.from({ length: 6 }, () => new THREE.Vector3(0.4, 0.42, 0.45)) },
  uFogCol: { value: new THREE.Color(0.7, 0.66, 0.58) },
  uFogSun: { value: new THREE.Color(1, 0.78, 0.5) },
  /** 密度、高度衰減、基準高度、上限 */ uFogP: { value: new THREE.Vector4(0.0035, 0.03, 0, 0.95) },
  /** 風：方向 xz、強度 */ uWind: { value: new THREE.Vector3(0.8, 0.6, 0.35) },
  /** 雨天的濕潤度 0..1 */ uWet: { value: 0 },
  /** 季節：0 乾季金黃、1 雨季全綠 */ uGreen: { value: 0 },
  /** 綠色從哪裡長出去：中心 xz、半徑、邊緣寬（半徑 <0 不用） */ uBloom: { value: new THREE.Vector4(0, 0, -1, 12) },
  /** 把草推開的身體：xyz＋半徑 */ uPush: { value: Array.from({ length: 17 }, () => new THREE.Vector4(0, -999, 0, 0.001)) },
}
// One directional light. Keep the renderer's uniform layout and four filtered PCF taps.
const sunShadow = /* glsl */`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  #include <shadowmap_pars_vertex>
  uniform sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
  float getShadow(sampler2DShadow sm,vec2 size,float strength,float bias,float radius,vec4 coord){
    vec3 p=coord.xyz/coord.w;
    p.z+=bias;
    if(any(lessThan(p.xy,vec2(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
    vec4 o=vec4(.38,.92,-.92,.38)*(radius/size.x);
    float v=texture(sm,vec3(p.xy+o.xy,p.z))+texture(sm,vec3(p.xy+o.zw,p.z))
           +texture(sm,vec3(p.xy-o.xy,p.z))+texture(sm,vec3(p.xy-o.zw,p.z));
    return mix(1.,.25*v,strength);
  }
#endif`
export const AMB6 = /* glsl */`uniform vec3 uAmb[6]; vec3 amb6( vec3 n ) { vec3 q = n * n; return q.x * uAmb[ n.x > 0.0 ? 0 : 1 ] + q.y * uAmb[ n.y > 0.0 ? 2 : 3 ] + q.z * uAmb[ n.z > 0.0 ? 4 : 5 ]; }`
const ENV = `uniform sampler2D tHorizon; uniform float uEnv;
vec3 habitat(vec3 R,float rough){
  if(uEnv==0.)return amb6(R);
  vec2 uv=vec2(atan(R.x,abs(R.z)<1e-7?1e-7:R.z)*.15915494+.5,asin(clamp(R.y,-1.,1.))*.31830989+.5);
  vec3 c=textureLod(tHorizon,uv,rough*4.4).rgb;
  return uEnv==1.?4.*c*c:mix(amb6(R),4.*c*c,uEnv);
}`
const IBL = /* glsl */`
#if defined( RE_IndirectDiffuse )
{ vec3 wN_ = inverseTransformDirection( geometryNormal, viewMatrix );
  #if defined( RE_IndirectSpecular )
    iblIrradiance += PI * amb6( wN_ ); radiance += habitat(inverseTransformDirection(reflect(-geometryViewDir, geometryNormal),viewMatrix),material.roughness);
  #else
    irradiance += PI * amb6( wN_ );
  #endif
}
#endif`
export const FOG_PARS = /* glsl */`uniform vec3 uSunDir, uFogSun, uFogCol; uniform vec4 uFogP;
vec3 fogged( vec3 col, vec3 wp ) { vec3 fv = wp - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-4);
  float b = uFogP.y, h0 = max(cameraPosition.y - uFogP.z, -20.0), dy = fv.y, k = abs(dy * b) < 1e-3 ? 1.0 : (1.0 - exp(-dy * b)) / (dy * b);
  float amt = uFogP.w * (1.0 - exp(-uFogP.x * fd * exp(-h0 * b) * k)); float sg = max(dot(fdir, uSunDir), 0.0); sg *= sg; sg *= sg * sg;
  return mix(col, mix(uFogCol, uFogSun, sg * 0.85), clamp(amt, 0.0, 1.0)); }`
// Specialize Three's standard lighting for one sun and a non-metallic surface.
// F0 is achromatic, so the DFG and GGX terms only need scalar arithmetic.
const dielectric = /* glsl */`
  vec3 V=normalize(vViewPosition), L=mat3(viewMatrix)*uSunDir;
  float nv=saturate(dot(normal,V)), sunK=saturate(dot(normal,L));
  vec3 gradient=max(abs(dFdx(nonPerturbedNormal)),abs(dFdy(nonPerturbedNormal)));
  float r=min(1.,max(roughnessFactor,.0525)+max(max(gradient.x,gradient.y),gradient.z));
  vec2 fab=texture2D(dfgLUT,vec2(r,nv)).rg;
  float energy=fab.x+fab.y, single=.04*fab.x+fab.y;
  float loss=(1.-energy)*(.04+.96*.047619);
  float multi=single*loss/(1.-loss);
  vec3 N=inverseTransformDirection(normal,viewMatrix);
  vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
  vec3 outgoingLight=amb6(N)*(diffuseColor.rgb*(1.-single-multi)+multi)
                    +habitat(R,r)*single+totalEmissiveRadiance;
  float nl=sunK;`
const direct = /* glsl */`
  if(sunK>0.){
    vec3 H=normalize(L+V);
    float F=F_Schlick(.04,1.,saturate(dot(V,H)));
    float a2=pow2(pow2(r)), denom=pow2(saturate(dot(normal,H)))*(a2-1.)+1.;
    float gv=nl*sqrt(a2+(1.-a2)*nv*nv), gl=nv*sqrt(a2+(1.-a2)*nl*nl);
    float spec=F*(.5/max(gv+gl,EPSILON))*(a2/pow2(denom))*(.96+.04/energy);
    outgoingLight+=uSunC*(sunK*RECIPROCAL_PI)*(diffuseColor.rgb*(1.-F)+spec);
  }`
type Field='grass'|'flora'|'ground'|'dielectric'
function fieldShader(kind:Field,shadow:boolean){
  const mapped=kind==='dielectric'
  return /* glsl */`
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphatest_pars_fragment>
uniform vec3 uSunC;
${mapped?`uniform float roughness;
uniform sampler2D dfgLUT;
varying vec3 vViewPosition;
#include <normal_pars_fragment>
#include <normalmap_pars_fragment>`:'varying vec3 vNormal;'}
${shadow?'uniform bool receiveShadow;\n'+sunShadow:''}
void main(){
  vec4 diffuseColor=vec4(1.);
  vec3 totalEmissiveRadiance=vec3(0.);
  #include <map_fragment>
  ${mapped?`#include <alphatest_fragment>
  #include <roughnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>`:''}
  #include <emissivemap_fragment>
  ${mapped?dielectric:kind==='grass'?'vec3 ambient=vLight.rgb;float sunK=vLight.a;':`
    vec3 wn=${kind==='ground'?'gN':'inverseTransformDirection(normal,viewMatrix)'};
    vec3 ambient=amb6(wn);
    float sunK=saturate(dot(wn,uSunDir));`}
  ${shadow?`
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    if(receiveShadow && sunK>0.){
      DirectionalLightShadow sh=directionalLightShadows[0];
      sunK*=getShadow(directionalShadowMap[0],sh.shadowMapSize,sh.shadowIntensity,sh.shadowBias,sh.shadowRadius,vDirectionalShadowCoord[0]);
    }
  #endif`:''}
  ${mapped?direct:'vec3 outgoingLight=diffuseColor.rgb*(ambient+uSunC*(sunK*RECIPROCAL_PI))+totalEmissiveRadiance;'}
  #include <opaque_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
}
export type Hook = { field?:Field; noShadow?:boolean; vertPars?: string; /** 在 begin_vertex 之後改 transformed；法線在 beginnormal_vertex 之後改 objectNormal */ vert?: string; vertNormal?: string; fragPars?: string; frag?: [string, string][]; uniforms?: Record<string, { value: unknown }>; key?: string }
/** 幫材質掛上高度霧、六向環境光與自訂片段 */
export function fx<T extends THREE.Material>(m: T, h: Hook = {}): T {
  const lit = !!(m as unknown as THREE.MeshStandardMaterial).isMeshStandardMaterial || !!(m as unknown as THREE.MeshLambertMaterial).isMeshLambertMaterial
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, G, h.uniforms)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vFogW; uniform float uTime; uniform vec3 uWind;\n${h.vertPars ?? ''}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${h.vertNormal ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${h.vert ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n{ vec4 w_ = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n w_ = instanceMatrix * w_;\n#endif\n vFogW = (modelMatrix * w_).xyz; }`)
    if(h.field)s.fragmentShader=fieldShader(h.field,!h.noShadow)
    if(h.noShadow)s.vertexShader=s.vertexShader.replace('#include <shadowmap_vertex>','').replace('#include <shadowmap_pars_vertex>','')
    let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vFogW; uniform float uTime, uWet;\n${FOG_PARS}\n${lit ? AMB6+(h.field&&h.field!=='dielectric'?'':ENV) : ''}\n${h.fragPars ?? ''}`)
    // The herd and scanned props are dielectrics. A constant zero also lets
    // the compiler remove the metallic multiscattering calculation.
    if(!h.field && m instanceof THREE.MeshStandardMaterial && !m.metalness && !m.metalnessMap){
      f=f.replace('#include <metalnessmap_fragment>','const float metalnessFactor=0.;')
        .replace('#include <transmission_pars_fragment>','')
        .replace('#include <transmission_fragment>','')
    }
    if (lit&&!h.field) f = f.replace('#include <lights_fragment_maps>', IBL)
      .replace('#include <lights_pars_begin>',THREE.ShaderChunk.lights_pars_begin.replace('#include <lightprobes_pars_fragment>',''))
      .replace('#include <shadowmap_pars_fragment>',sunShadow)
      .replace('#include <lights_fragment_begin>',THREE.ShaderChunk.lights_fragment_begin.replace(
        'directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap',
        'directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow( directionalShadowMap'))
    f = f.replace('#include <tonemapping_fragment>', 'gl_FragColor.rgb = fogged(gl_FragColor.rgb, vFogW);\n#include <tonemapping_fragment>')
    for (const [a, b] of h.frag ?? []) { if (!f.includes(a)) console.warn('shader anchor missing', a); f = f.replace(a, b) }
    s.fragmentShader = f
  }
  const key = (h.key ?? '') + '|fx'; m.customProgramCacheKey = () => key
  return m
}
export const clamp = (x: number, a = 0, b = 1) => x < a ? a : x > b ? b : x
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt))
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
export const wrap = (a: number) => { a = (a + Math.PI) % (Math.PI * 2); return (a < 0 ? a + Math.PI * 2 : a) - Math.PI }
export const TAU = Math.PI * 2
/** 可重現亂數 */
export function rng(seed: number) { return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
