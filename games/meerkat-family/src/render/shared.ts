import * as THREE from 'three'

/** Three updates the Float32 matrix array as usual. Only the compact copy crosses the bus. */
export function halfSkeleton(s:THREE.Skeleton){
  if(!s.boneTexture)s.computeBoneTexture()
  const tex=s.boneTexture!,width=tex.image.width
  // Three indexes each four-texel matrix by texture width. Drop unused bottom rows.
  tex.image.height=Math.ceil(s.bones.length*4/width)
  const data=new Uint16Array(width*tex.image.height*4)
  tex.image.data=data;tex.type=THREE.HalfFloatType
  const update=s.update.bind(s)
  s.update=()=>{
    update()
    const src=s.boneMatrices!
    for(let i=0;i<s.bones.length*16;i++)data[i]=THREE.DataUtils.toHalfFloat(src[i])
  }
}

/** 全場共用的光照／天候參數：所有材質都接同一份 uniform，霧色與天空地平線才會一致。 */
/** 畫面大小（resize 時更新）。每幀去讀 innerWidth 會逼瀏覽器當場重排版面 */
export const VIEW = { w: innerWidth, h: innerHeight }
export const U = {
  uRadiance:{value:null as THREE.Texture|null}, uTime: { value: 0 }, uScent: { value: 0 },
  uSunDir: { value: new THREE.Vector3(0.4, 0.3, -0.6).normalize() }, uSunCol: { value: new THREE.Color(1, 0.8, 0.6) },
  uZen: { value: new THREE.Color(0.1, 0.2, 0.45) }, uHor: { value: new THREE.Color(0.6, 0.65, 0.8) }, uGlow: { value: new THREE.Color(1, 0.5, 0.25) },
  uFog: { value: new THREE.Vector4(0.004, 0.02, 0, 0) },      // x 距離濃度 y 高度衰減 z 暴雪白牆(0–1) w 地霧高度
  uWind: { value: new THREE.Vector3(1, 0, 0.3) },             // xz 風向×風速(m/s)
  uSnowCol: { value: new THREE.Color(0.85, 0.9, 1) },
  uNoise: { value: null as THREE.Texture | null }, /** 雜訊的斜率（RG＝R 的、BA＝G 的）：一次取樣就有起伏，不必上下左右各取一次 */ uND: { value: null as THREE.Texture | null },
  /** 天空照下來的柔光（九個球諧係數，乘好強度）。供漫射使用，鏡面反光另取 uRadiance */ uSH: { value: Array.from({ length: 9 }, () => new THREE.Vector3()) }, uEnvI: { value: 1 },
  uFocus: { value: new THREE.Vector3() }, uFocus2: { value: new THREE.Vector3() },
  /** 有東西從這棵樹旁邊擠過去：xz 位置、z 搖多大（自己會停）、w 影響半徑 */ uShake: { value: new THREE.Vector4(0, 0, 0, 3) }, /** 雪被抖光、露出深綠色的樹（xz、多光） */ uBare: { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 0, 3)) },
  uAurora: { value: 0 }, uStars: { value: 0 }, uCloud: { value: 0.4 }, uMoon: { value: 0 },
  /** 春天：x 雪化了多少、y 河開了多少、z 草和花長了多少（都是 0–1） */ uThaw: { value: new THREE.Vector3() }, /** 老鷹的影子：xz 位置、z 面向、w 多深 */ uHawk: { value: new THREE.Vector4() }, /** 河水：x 流過了多遠（公尺）、y 多急（0–1） */ uFlow: { value: new THREE.Vector2() }, /** 沖下來的浪：x 到了哪個 z、y 多高 */ uWave: { value: new THREE.Vector2() },
}

const REFLECTION = /* glsl */ `
uniform sampler2D uRadiance;
vec3 reflection(vec3 dir,float rough){
  vec2 uv=vec2(.5+atan(dir.x,-dir.z)*.15915494,clamp(dir.y*.5+.5,.008,.992));
  float l=clamp(rough*3.,0.,3.);
  vec3 a=textureLod(uRadiance,vec2(uv.x,(uv.y+floor(l))*.25),0.).rgb;
  vec3 b=textureLod(uRadiance,vec2(uv.x,(uv.y+ceil(l))*.25),0.).rgb;
  vec3 e=mix(a,b,fract(l));return e*e*4.;
}
`
export const GLSL_COMMON = /* glsl */ `
uniform float uTime, uScent; uniform vec3 uSunDir, uSunCol, uZen, uHor, uGlow, uWind, uSnowCol, uFocus, uFocus2; uniform vec4 uFog, uShake, uHawk; uniform vec2 uFlow, uWave; uniform sampler2D uNoise, uND; uniform vec3 uSH[9], uThaw; uniform float uEnvI;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(floor(p), vec2(.06711056, .00583715)))); }   // 規律的抖動，比亂數細緻
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 hazeCol(vec3 rd){
  vec2 s = normalize(uSunDir.xz + 1e-4), r = normalize(rd.xz + 1e-4);
  float a = clamp(.5 + .5 * dot(s, r), 0., 1.); float g = pow(a, 5.) * .75 + pow(a, 1.6) * .25;
  return mix(uHor, uGlow, g * (1. - uFog.z));
}
vec4 fogAt(vec3 wp, vec3 cam){
  vec3 d = wp - cam; float L = length(d); vec3 rd = d / max(L, .001);
  float h = max(0., (wp.y + cam.y) * .5 - uFog.w); float dens = uFog.x * (.55 + .75 * exp(-h * uFog.y));
  float f = 1. - exp(-pow(L * dens, 1.25)); return vec4(hazeCol(rd), clamp(f, 0., 1.));
}
vec3 applyFog(vec3 c, vec3 wp, vec3 cam){ vec4 f = fogAt(wp, cam); return mix(c, f.rgb, f.a); }
vec3 skyAmb(vec3 n){ return max(vec3(0.), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * (n.x * n.y) + uSH[5] * (n.y * n.z) + uSH[6] * (n.z * n.z) + uSH[7] * (n.x * n.z) + uSH[8] * (n.x * n.x - n.y * n.y)); }
vec3 scentGrade(vec3 c){ return c * (1. - uScent * .07); }   // 聞的時候顏色照舊，只壓暗四周（HUD 的 .sniff）
`

/** 太陽影子：四個硬體柔化取樣排成斜方格，邊緣漸漸收掉。一個像素只算一次，大家共用 gSh */
// Reuse Three's matching varyings and light structs without compiling its unused
// point-light and cascade filters. Both game and viewers use directional PCF.
const shadowCode=(coat:boolean)=>`
#include <shadowmap_pars_vertex>
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  uniform highp sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
#endif
float sunSh(){
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    vec3 c=vDirectionalShadowCoord[0].xyz;
    vec2 e=abs(c.xy-.5);
    float m=max(max(e.x,e.y),.46+.04*clamp((vViewPosition.z-52.)/13.,0.,1.));
    if(m>=.5||c.z>1.||!receiveShadow)return 1.;
    c.z+=directionalLightShadows[0].shadowBias;
    ${coat?`vec2 t = .6 / directionalLightShadows[0].shadowMapSize; return mix((texture(directionalShadowMap[0], c + vec3(t, 0.)) + texture(directionalShadowMap[0], c - vec3(t, 0.))) * .5, 1., smoothstep(.46, .5, m));`:`
    vec2 t=1./directionalLightShadows[0].shadowMapSize;
    float s = texture(directionalShadowMap[0], c + vec3(-.35 * t.x, -.95 * t.y, 0.)) + texture(directionalShadowMap[0], c + vec3(.95 * t.x, -.35 * t.y, 0.)) + texture(directionalShadowMap[0], c + vec3(.35 * t.x, .95 * t.y, 0.)) + texture(directionalShadowMap[0], c + vec3(-.95 * t.x, .35 * t.y, 0.));
    return mix(s * .25, 1., smoothstep(.46, .5, m));`}
  #else
    return 1.;
  #endif
}
#define SUN directionalLights[0].color
`
/** 預設打光：太陽（漫射）＋天空柔光。粗糙表面的反光很弱，折算成一點點底色 */
const LIGHT = `vec3 gN = normalize((vec4(normal, 0.) * viewMatrix).xyz); float gSh = sunSh(), gNL = max(dot(gN, uSunDir), 0.); vec3 gDif = diffuseColor.rgb + .018; reflectedLight.directDiffuse = gDif * RECIPROCAL_PI * SUN * (gNL * gSh); reflectedLight.indirectDiffuse = gDif * skyAmb(gN);`

/** 只有影子要用、畫面上不畫的東西都放這裡：畫影子那一刻才打開 */
/** 動態資料只送前 n 個數，不整塊重送 */
export function send(b: THREE.BufferAttribute, n: number) { b.clearUpdateRanges(); b.addUpdateRange(0, n); b.needsUpdate = true }
export function casters(s: THREE.Scene): THREE.Group { return (s.userData.cast ||= (() => { const g = new THREE.Group(); g.visible = false; s.add(g); return g })()) }
export function hookCasters(r: THREE.WebGLRenderer, s: THREE.Scene) { const m = r.shadowMap as unknown as { render: (a: unknown, b: unknown, c: unknown) => void }, f = m.render, g = casters(s); m.render = (a, b, c) => { g.visible = true; f.call(m, a, b, c); g.visible = false } }

type Opt = { key: string; coatShadow?: boolean; vertHead?: string; vert?: Record<string, string>; fragHead?: string; frag?: Record<string, string>; uniforms?: Record<string, { value: any }>; noFog?: boolean }

/** 在 Lambert 材質上換成自己的打光，掛共用霧（每個頂點算一次）、氣味視覺與自訂片段。vert/frag 的鍵是 chunk 名稱；值取代該 chunk（用 #C 代表原本內容）。 */
export function patch<T extends THREE.Material>(mat: T, o: Opt): T {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, o.uniforms || {})
    let v = sh.vertexShader, f = sh.fragmentShader
    v = v.replace('#include <common>', `#include <common>\n${GLSL_COMMON}\nvarying vec3 vWP; varying vec4 vFog;\n${o.vertHead || ''}`)
    f = f.replace('#include <common>', `#include <common>\n${GLSL_COMMON}\nvarying vec3 vWP; varying vec4 vFog;\n${o.fragHead || ''}`)
    const V: Record<string, string> = { ...(o.vert || {}) }, F: Record<string, string> = { lights_lambert_fragment: '', lights_fragment_begin: LIGHT, lights_fragment_maps: '', lights_fragment_end: '', ...(o.frag || {}) }
    const pj = `{ vec4 wp4 = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\n wp4 = instanceMatrix * wp4;\n#endif\n vWP = (modelMatrix * wp4).xyz; ${o.noFog ? 'vFog = vec4(0.);' : 'vFog = fogAt(vWP, cameraPosition);'} }`
    V.project_vertex = (V.project_vertex || '#C') + '\n' + pj
    if (!o.noFog) F.tonemapping_fragment = `gl_FragColor.rgb = mix(gl_FragColor.rgb, vFog.rgb, vFog.a);\n` + (F.tonemapping_fragment || '') + `\n#C\ngl_FragColor.rgb = scentGrade(gl_FragColor.rgb);`
    for (const [k, c] of Object.entries(V)) v = v.replace(`#include <${k}>`, c.replace('#C', `#include <${k}>`))
    for (const [k, c] of Object.entries(F)) f = f.replace(`#include <${k}>`, c.replace('#C', `#include <${k}>`))
    if(f.includes('reflection('))f=REFLECTION+f
    // Custom Lambert lighting uses one sun and uSH, never Three's probe grid.
    if(f.includes('#include <shadowmap_pars_fragment>')){
      f=f.replace('#include <lights_pars_begin>',`
        uniform bool receiveShadow;
        struct DirectionalLight{vec3 direction;vec3 color;};
        uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
      `).replace('#include <lights_lambert_pars_fragment>','varying vec3 vViewPosition;')
      f=f.replace('#include <shadowmap_pars_fragment>',f.includes('sunSh()')?shadowCode(!!o.coatShadow):'#define SUN directionalLights[0].color')
    }
    sh.vertexShader = v; sh.fragmentShader = f
  }
  if(o.uniforms) mat.userData.slots=o.uniforms
  if (mat.transparent) mat.forceSinglePass = true   // 否則 three 每格畫兩次、還重查著色器
  mat.customProgramCacheKey = () => o.key
  return mat
}
