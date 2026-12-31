// 全部材質共用的光、影、霧、色調。只有一套公式，雪、冰、企鵝、海才會像在同一個世界。
import * as THREE from 'three'
const C = (r: number, g: number, b: number) => ({ value: new THREE.Color(r, g, b) })
export const U = {
  uPolar:{value:null as THREE.DataArrayTexture|null}, uSeason:{value:new THREE.Vector3()},
  uTime: { value: 0 }, uEye: { value: new THREE.Vector3() }, uFocus: { value: new THREE.Vector3() },
  uSun: { value: new THREE.Vector3(0.6, 0.25, 0.7).normalize() }, uSunC: C(3, 2, 1.2),
  /** 上方、下方、地平線的環境光 */ uSky: C(0.3, 0.45, 0.8), uGnd: C(0.3, 0.35, 0.5), uHor: C(0.8, 0.6, 0.5), uZen: C(0.1, 0.2, 0.5), uGlow: C(1, 0.5, 0.2),
  /** x 濃度 y 高度衰減 z 白牆 w 起點 */ uFog: { value: new THREE.Vector4(0.006, 0.05, 0, 4) }, uFogC: C(0.7, 0.7, 0.8),
  uWind: { value: new THREE.Vector4(1, 0, 0.2, 0) },
  uExpo: { value: 1 }, uAurora: { value: 0 }, uStars: { value: 0 }, uCloud: { value: 0.4 },
  /** 水下 0–1 */ uUnder: { value: 0 }, uWaterC: C(0.02, 0.16, 0.25),
  uDepth: { value: null as THREE.Texture | null }, uCanvas:{value:new THREE.Vector2()}, uClip:{value:new THREE.Vector2(.06,900)}, uSurface:{value:null as THREE.Texture|null}, uNoiseT: { value: null as THREE.Texture | null },  uIceT: { value: null as THREE.Texture | null },
  /** 影子：近的（主角四周，每兩格更新）、遠的（整片地形，換地方時畫一次） */
  uShN: { value: null as THREE.Texture | null }, uShF: { value: null as THREE.Texture | null }, uMN: { value: new THREE.Matrix4() }, uMF: { value: new THREE.Matrix4() },
  /** 靠緊的波浪：xz 中心、z 半徑、w 強度 */ uRip: { value: new THREE.Vector4(0, 0, -1, 0) },
  /** 擠團的暖：xyz＋強度 */ uWarmth: { value: new THREE.Vector4(0, 0, 0, 0) },
}
const decl = /* glsl */`
precision highp float; precision highp sampler2DShadow;
uniform float uTime,uExpo,uAurora,uStars,uCloud,uUnder; uniform vec3 uEye,uFocus,uSun,uSunC,uSky,uGnd,uHor,uZen,uGlow,uFogC,uWaterC; uniform vec4 uFog,uWind,uRip,uWarmth;
uniform sampler2D uNoiseT,uIceT,uDepth; uniform vec2 uCanvas,uClip;
uniform highp sampler2DArray uSurface,uPolar;
uniform vec3 uSeason;
vec4 surface(float id,vec2 uv){return texture(uSurface,vec3(uv,id));}
 uniform sampler2DShadow uShN,uShF; uniform mat4 uMN,uMF;`
const skyLight = /* glsl */`
vec3 skyAt(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHor,uZen,1.-exp(-h*4.2)); float g=max(dot(d,uSun),0.); return c+uGlow*(pow(g,6.)*.35+pow(g,40.)*.6)*smoothstep(-.06,.05,d.y); }
`
export const FRAG = decl + skyLight + /* glsl */`
out vec4 oC;
#define sat(x) clamp(x,0.,1.)
float tap(sampler2DShadow s, vec3 p){ return texture(s,p); }
/** 太陽照不照得到：近的四次取樣，遠的一次 */
float shadowAt(vec3 a, vec3 b){
  vec3 p=a*.5+.5, f=b*.5+.5; float far=1.;
  if(f.x>0.&&f.x<1.&&f.y>0.&&f.y<1.&&f.z<1.){ far=tap(uShF,f); }
  if(far<=0.)return 0.;
  vec2 m=abs(a.xy); float k=1.-smoothstep(.86,1.,max(m.x,m.y)); if(k<=0.||p.z>1.) return far; const float e=.8/1024.;
  float s=(tap(uShN,p+vec3(e,e,0))+tap(uShN,p+vec3(-e,e,0))+tap(uShN,p+vec3(e,-e,0))+tap(uShN,p+vec3(-e,-e,0)))*.25; return min(far,mix(1.,s,k)); }
float sunlit(vec3 w, vec3 n, float bias){
  return shadowAt((uMN*vec4(w+n*bias,1.)).xyz,(uMF*vec4(w+n*(bias+.25),1.)).xyz);
}
/** 環境光：上藍下反光，朝地平線亮的那側偏暖 */
vec3 ambient(vec3 n){ vec3 c=mix(uGnd,uSky,n.y*.5+.5); vec2 s=normalize(uSun.xz+1e-4); return c+uHor*.22*(1.-abs(n.y))*(.65+.35*dot(n.xz,s)); }
vec3 polar(vec3 d,float rough){
  if(uSeason.x<0.)return skyAt(d);
  vec2 uv=vec2(atan(d.x,d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;
  float level=floor(clamp(rough,0.,1.)*2.+.5);
  // Roughness selects an array slice. There are no mip levels, and the
  // snow reflectance test may diverge across neighbouring fragments.
  vec3 a=textureLod(uPolar,vec3(uv,uSeason.x+level),0.).rgb;
  if(uSeason.z>0.)a=mix(a,textureLod(uPolar,vec3(uv,uSeason.y+level),0.).rgb,uSeason.z);
  return a*a*9.;
}
// Beyond 7.6 optical depths the storm transmits less than 0.05% of the surface.
bool hiddenByStorm(vec3 w,float d){
  if(uFog.z<.05||d<18.||uUnder>.5)return false;
  return (d-uFog.w)*uFog.x*exp(-max(min(uEye.y,w.y),0.)*uFog.y)>7.6;
}
vec3 fogged(vec3 c, vec3 w){
  vec3 v=w-uEye; float d=length(v); vec3 r=v/max(d,1e-3);
  if(uUnder>.5){ float k=1.-exp(-max(d-3.,0.)*.024); vec3 deep=uWaterC*(.55+.75*smoothstep(-.8,.9,r.y))+uSunC*.03*pow(max(dot(r,uSun),0.),5.); return mix(c*exp(-d*vec3(.040,.012,.006)),deep,k); }
  if(d<=uFog.w)return c;
  float y=max(min(uEye.y,w.y),0.), a=1.-exp(-max(d-uFog.w,0.)*(1.-uFog.z*.55*(1.-smoothstep(6.,18.,d)))*uFog.x*exp(-y*uFog.y)); vec3 f=mix(uFogC,skyAt(vec3(r.x,max(r.y,.02),r.z)),.55*(1.-uFog.z)); return mix(c,f,sat(a)); }
vec3 tone(vec3 c){return max(c*uExpo,vec3(0.));}
// Only for overlays drawn after the scene depth has been resolved.
float sceneDepth(){
  float z=texture(uDepth,gl_FragCoord.xy/uCanvas).r;
  return uClip.x*uClip.y/(uClip.y-z*(uClip.y-uClip.x));
}
vec3 displayColor(vec3 c){
  c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);
  return pow(c,vec3(1./2.2));
}
void put(vec3 c,float a){oC=vec4(tone(c),a);}
`
export const VERT = decl + /* glsl */`
in vec3 position; in vec3 normal; uniform mat4 viewMatrix, projectionMatrix, modelMatrix;
#define sat(x) clamp(x,0.,1.)
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }
`
// Orthographic shadow coordinates are affine, including the normal bias.
// Interpolate premultiplied aerial haze so clear vertices never tint a face.
export const LIT_VERT = VERT + skyLight + /* glsl */`
out vec3 vShadowN,vShadowF;
out vec4 vHaze;
void lightingAt(vec3 w,vec3 n,float bias){
  vShadowN=(uMN*vec4(w+n*bias,1.)).xyz;
  vShadowF=(uMF*vec4(w+n*(bias+.25),1.)).xyz;
  vec3 delta=w-uEye;
  float d=length(delta);
  vHaze=vec4(0.);
  if(d>uFog.w&&uUnder<.5){
    vec3 r=delta/d;
    float density=uFog.x*exp(-max(min(uEye.y,w.y),0.)*uFog.y);
    float a=1.-exp(-(d-uFog.w)*(1.-uFog.z*.55*(1.-smoothstep(6.,18.,d)))*density);
    vec3 f=mix(uFogC,skyAt(vec3(r.x,max(r.y,.02),r.z)),.55*(1.-uFog.z));
    vHaze=vec4(f*a,a);
  }
}
`
export const LIT_FRAG = FRAG + /* glsl */`
in vec3 vShadowN,vShadowF;
in vec4 vHaze;
vec3 hazed(vec3 c){return c*(1.-vHaze.a)+vHaze.rgb;}
`
/** 只寫深度的影子 */
export const DEPTH_F = 'precision highp float; out vec4 o; void main(){ o=vec4(1.); }'
export function mat(vs: string, fs: string, opt: Partial<THREE.ShaderMaterialParameters> & { u?: Record<string, { value: unknown }> } = {}) {
  const { u, ...o } = opt
  return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: fs, uniforms: { ...U, ...u } as never, ...o })
}
