// 天空：漸層、太陽、雲、遠方冰棚與山、星星、極光。畫在最遠處的一個大三角形。
import * as THREE from 'three'
import { FRAG, VERT, mat } from './glsl'
const FS = FRAG + /* glsl */`in vec3 vRay; uniform float uLand;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
/** 一道簾子：沿著彎曲的線垂下來的光，底緣最亮，往上漸淡變紫 */
vec3 aurora(vec3 d){ if(d.y<.015) return vec3(0); vec3 s=vec3(0); float j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*.8; const int K=14; for(int i=0;i<K;i++){ float k=(float(i)+j)/float(K), H=1.+k*.85; vec2 p=d.xz/(d.y+.16)*H; float w=textureLod(uNoiseT,p*.036+vec2(uTime*.0016,uTime*.0007),1.).r, w2=textureLod(uNoiseT,p*.10+vec2(-uTime*.004,.4),1.).r; float line=p.x*.62+p.y*.38+w*3.4+w2*.55; float a=abs(fract(line*.30)-.5)*2.; if(a>=.6)continue; float cur=smoothstep(.20,.0,a)+.22*smoothstep(.6,.0,a); float ray=.35+1.1*smoothstep(.35,.75,textureLod(uNoiseT,vec2(p.y*.21-p.x*.13+w*.4+uTime*.003,.31),0.).b); float v=exp(-k*3.)*smoothstep(0.,.05,k+.015); vec3 col=mix(vec3(.10,1.,.45),vec3(.42,.20,.95),smoothstep(.12,.75,k)); s+=col*cur*ray*v*(.35+w); } return s*.263*smoothstep(.015,.14,d.y); }
void main(){ vec3 d=normalize(vRay);
  if(uUnder>.5){ put(fogged(vec3(0),uEye+d*400.),1.); return; }
  vec3 c=skyAt(d); float a=0.; if(uStars>0.||d.y<.098)a=atan(d.x,d.z);
  if(uStars>0.&&d.y>0.){ vec2 g=vec2(a*70.,d.y*95.); vec2 i=floor(g), f=fract(g)-.5; float r=h1(i); if(r>.90){ vec2 o=vec2(h1(i+3.),h1(i+7.))-.5; float st=smoothstep(.09,.0,length(f-o*.7))*(r-.90)*10.*(.7+.3*sin(uTime*2.+r*90.)); c+=vec3(.85,.92,1.)*st*uStars*smoothstep(.0,.2,d.y)*.9; }}
  if(uAurora>.001) c+=aurora(d)*uAurora;
  vec2 cp=d.xz/(abs(d.y)+.12); float cl=texture(uNoiseT,cp*.045+uTime*.0006).r*.62+texture(uNoiseT,cp*vec2(.13,.10)+.2).r*.38; float cv=smoothstep(.62-uCloud*.42,.95-uCloud*.30,cl)*smoothstep(.0,.16,d.y); float g=max(dot(d,uSun),0.); vec3 cc=mix(uHor*.85+uSky*.2,uSunC*.20+uHor*.7,pow(g,3.)); c=mix(c,cc,cv*.72);
  c+=uSunC*(smoothstep(.99978,.99992,g)*7.+pow(g,900.)*.7)*(1.-uFog.z);
  // 遠方：冰棚的平直斷崖，後面一層雪山
  if(uLand>.0&&d.y<.190&&uFog.z<1.){
    // The high, distant ridge has less contrast than the shelf and nearby peaks.
    vec2 az=d.xz*vec2(.49,.41);
    vec3 rock=texture(uNoiseT,az+vec2(.32,.1)).rgb;
    float peak=1.-abs(rock.r*2.-1.);
    float ridge=.027+.115*peak*peak+.046*rock.b-.039*abs(rock.g-.5);
    float side=smoothstep(.28,.78,rock.r+.21*dot(d.xz,uSun.xz));
    vec3 ridgeC=mix(uSky*.63+uHor*.24,uHor*.6+uSunC*.11,side);
    c=mix(c,mix(ridgeC,uFogC,.55),(1.-smoothstep(ridge-.003,ridge+.002,d.y))*(1.-uFog.z));
    if(d.y<.098&&d.y>=-.02){
    float m=.016+.055*max(0.,texture(uNoiseT,vec2(a*.30+.1,.7)).r-.38)*2.+.010*texture(uNoiseT,vec2(a*1.9,.2)).r; float sm_=smoothstep(m+.0016,m-.0016,d.y); float sl=texture(uNoiseT,vec2(a*2.6,d.y*7.)).r; vec3 mc=mix(uSky*.55+uHor*.12,uSunC*.17+uHor*.5,smoothstep(.42,.62,sl+dot(d.xz,uSun.xz)*-.22)); c=mix(c,mix(mc,uFogC,.45),sm_*step(-.02,d.y)*(1.-uFog.z)); }
    if(d.y<.0164){float s=.0085+.004*texture(uNoiseT,vec2(a*.9,.45)).r+.003*step(.5,texture(uNoiseT,vec2(a*.6,.9)).r); float sf=smoothstep(s+.0008,s-.0008,d.y); vec3 wc=mix(vec3(.5,.68,.8)*(uSky+uSunC*.14),uFogC,.35); c=mix(c,wc,sf*(1.-uFog.z)*uLand); }}
  c=mix(c,uFogC,uFog.z*.96*smoothstep(.9,-.05,d.y)); c=mix(c,uFogC,smoothstep(.02,-.015,d.y)*.85); put(c,1.); }`
export function skyMesh() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 1, 3, -1, 1, -1, 3, 1]), 3)); const m = mat('in vec3 position; out vec3 vRay; uniform mat4 uInv; uniform vec3 uEye; void main(){ vec4 p=vec4(position.xy,1.,1.); gl_Position=p; vec4 q=uInv*p; vRay=q.xyz-uEye*q.w; }', FS, { depthWrite: false, depthFunc: THREE.LessEqualDepth, u: { uInv: { value: new THREE.Matrix4() }, uLand: { value: 1 } } }), o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 100; return o }
void VERT
