// 全部材質共用的光、影、霧、色調。只有一套公式，雪、冰、企鵝、海才會像在同一個世界。
import * as THREE from 'three'
const C = (r: number, g: number, b: number) => ({ value: new THREE.Color(r, g, b) })
export const U = {
  uTime: { value: 0 }, uEye: { value: new THREE.Vector3() }, uFocus: { value: new THREE.Vector3() },
  uSun: { value: new THREE.Vector3(0.6, 0.25, 0.7).normalize() }, uSunC: C(3, 2, 1.2),
  /** 上方、下方、地平線的環境光 */ uSky: C(0.3, 0.45, 0.8), uGnd: C(0.3, 0.35, 0.5), uHor: C(0.8, 0.6, 0.5), uZen: C(0.1, 0.2, 0.5), uGlow: C(1, 0.5, 0.2),
  /** x 濃度 y 高度衰減 z 白牆 w 起點 */ uFog: { value: new THREE.Vector4(0.006, 0.05, 0, 4) }, uFogC: C(0.7, 0.7, 0.8),
  uWind: { value: new THREE.Vector4(1, 0, 0.2, 0) },
  uExpo: { value: 1 }, uAurora: { value: 0 }, uStars: { value: 0 }, uCloud: { value: 0.4 },
  /** 水下 0–1 */ uUnder: { value: 0 }, uWaterC: C(0.02, 0.16, 0.25),
  uSnowT: { value: null as THREE.Texture | null }, uNoiseT: { value: null as THREE.Texture | null }, uFeatherT: { value: null as THREE.Texture | null }, uIceT: { value: null as THREE.Texture | null },
  /** 影子：近的（主角四周，每兩格更新）、遠的（整片地形，換地方時畫一次） */
  uShN: { value: null as THREE.Texture | null }, uShF: { value: null as THREE.Texture | null }, uMN: { value: new THREE.Matrix4() }, uMF: { value: new THREE.Matrix4() },
  /** 靠緊的波浪：xz 中心、z 半徑、w 強度 */ uRip: { value: new THREE.Vector4(0, 0, -1, 0) },
  /** 擠團的暖：xyz＋強度 */ uWarmth: { value: new THREE.Vector4(0, 0, 0, 0) },
}
const decl = /* glsl */`
precision highp float; precision highp sampler2DShadow;
uniform float uTime,uExpo,uAurora,uStars,uCloud,uUnder; uniform vec3 uEye,uFocus,uSun,uSunC,uSky,uGnd,uHor,uZen,uGlow,uFogC,uWaterC; uniform vec4 uFog,uWind,uRip,uWarmth;
uniform sampler2D uSnowT,uNoiseT,uFeatherT,uIceT; uniform sampler2DShadow uShN,uShF; uniform mat4 uMN,uMF;`
export const FRAG = decl + /* glsl */`
out vec4 oC;
#define sat(x) clamp(x,0.,1.)
float tap(sampler2DShadow s, vec3 p){ return texture(s,p); }
/** 太陽照不照得到：近的四次取樣，遠的一次 */
float sunlit(vec3 w, vec3 n, float bias){
  vec3 q=w+n*bias; vec4 a=uMN*vec4(q,1.); vec3 p=a.xyz*.5+.5; vec4 b=uMF*vec4(w+n*(bias+.25),1.); vec3 f=b.xyz*.5+.5; float far=1.;
  if(f.x>0.&&f.x<1.&&f.y>0.&&f.y<1.&&f.z<1.){ const float e=1./1024.; far=(tap(uShF,f+vec3(e,0,0))+tap(uShF,f+vec3(-e,0,0))+tap(uShF,f+vec3(0,e,0))+tap(uShF,f+vec3(0,-e,0)))*.25; }
  vec2 m=abs(a.xy); float k=smoothstep(1.,.86,max(m.x,m.y)); if(k<=0.||p.z>1.) return far; const float e=.8/1024.;
  float s=(tap(uShN,p+vec3(e,e,0))+tap(uShN,p+vec3(-e,e,0))+tap(uShN,p+vec3(e,-e,0))+tap(uShN,p+vec3(-e,-e,0)))*.25; return min(far,mix(1.,s,k)); }
/** 環境光：上藍下反光，朝地平線亮的那側偏暖 */
vec3 ambient(vec3 n){ vec3 c=mix(uGnd,uSky,n.y*.5+.5); vec2 s=normalize(uSun.xz+1e-4); return c+uHor*.22*(1.-abs(n.y))*(.65+.35*dot(n.xz,s)); }
vec3 skyAt(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHor,uZen,1.-exp(-h*4.2)); float g=max(dot(d,uSun),0.); return c+uGlow*(pow(g,6.)*.35+pow(g,40.)*.6)*smoothstep(-.06,.05,d.y); }
vec3 fogged(vec3 c, vec3 w){
  vec3 v=w-uEye; float d=length(v); vec3 r=v/max(d,1e-3);
  if(uUnder>.5){ float k=1.-exp(-max(d-3.,0.)*.024); vec3 deep=uWaterC*(.55+.75*smoothstep(-.8,.9,r.y))+uSunC*.03*pow(max(dot(r,uSun),0.),5.); return mix(c*exp(-d*vec3(.040,.012,.006)),deep,k); }
  float y=max(min(uEye.y,w.y),0.), a=1.-exp(-max(d-uFog.w,0.)*uFog.x*exp(-y*uFog.y)); vec3 f=mix(uFogC,skyAt(vec3(r.x,max(r.y,.02),r.z)),.55*(1.-uFog.z)); return mix(c,f,sat(a)); }
vec3 tone(vec3 c){ c*=uExpo; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=sat(c); c=pow(c,vec3(1./2.2)); return c; }
void put(vec3 c, float a){ float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5; oC=vec4(tone(c)+g/255.,a); }
`
export const VERT = decl + /* glsl */`
in vec3 position; in vec3 normal; uniform mat4 viewMatrix, projectionMatrix, modelMatrix;
#define sat(x) clamp(x,0.,1.)
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }
`
/** 只寫深度的影子 */
export const DEPTH_F = 'precision highp float; out vec4 o; void main(){ o=vec4(1.); }'
export function mat(vs: string, fs: string, opt: Partial<THREE.ShaderMaterialParameters> & { u?: Record<string, { value: unknown }> } = {}) {
  const { u, ...o } = opt
  return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u } as never, ...o })
}
