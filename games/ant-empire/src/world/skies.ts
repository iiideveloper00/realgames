// 天候與光線：每種天氣一組參數，切換時重烤一次環境光
import * as THREE from 'three'
type C = [number, number, number]
export interface Sky { name: string; dir: C; sun: C; si: number; ei: number; fog: C; fd: number; tint: C; glow: C; storm?: number; rain?: number; wind?: number; lamp?: C; fly?: boolean; /** 主角腳邊的地面多亮 */ hero?: number }
export const SKIES = {
  clear: { name: '晴朗', dir: [-0.52, 0.5, -0.69], sun: [1, 0.86, 0.66], si: 4.8, ei: 0.7, fog: [0.5, 0.52, 0.3], fd: 0.00235, tint: [1, 1, 1], glow: [1, 0.8, 0.5] },
  dusk: { name: '夕陽', dir: [-0.72, 0.24, -0.62], sun: [1, 0.55, 0.26], si: 5.2, ei: 0.55, fog: [0.6, 0.34, 0.17], fd: 0.0029, tint: [1.12, 0.7, 0.46], glow: [1.5, 0.62, 0.2] },
  mist: { name: '晨霧', dir: [0.42, 0.46, -0.78], sun: [1, 0.94, 0.82], si: 2.2, ei: 1.05, fog: [0.6, 0.65, 0.58], fd: 0.0078, tint: [0.92, 1, 0.97], glow: [0.7, 0.68, 0.58] },
  cloudy: { name: '陰天', dir: [-0.3, 0.8, -0.5], sun: [0.92, 0.96, 1], si: 1.7, ei: 1.2, fog: [0.4, 0.45, 0.4], fd: 0.003, tint: [0.82, 0.88, 0.95], glow: [0.2, 0.2, 0.2], storm: 0.3 },
  rain: { name: '細雨', dir: [-0.4, 0.7, -0.6], sun: [0.8, 0.9, 1], si: 1.5, ei: 1.15, fog: [0.28, 0.33, 0.33], fd: 0.0034, tint: [0.85, 0.92, 1], glow: [0.15, 0.17, 0.2], storm: 0.6, rain: 0.55, wind: 1.6 },
  windy: { name: '強風', dir: [0.55, 0.52, -0.65], sun: [1, 0.92, 0.76], si: 4.4, ei: 0.8, fog: [0.46, 0.54, 0.4], fd: 0.0022, tint: [0.96, 1.02, 1.08], glow: [0.9, 0.8, 0.6], wind: 3.4 },
  moon: { name: '月夜', dir: [0.4, 0.66, -0.64], sun: [0.62, 0.78, 1], si: 6.4, ei: 1.75, fog: [0.085, 0.13, 0.18], fd: 0.0028, tint: [0.36, 0.5, 0.74], glow: [0.75, 0.95, 1.3], fly: true },
  kmorning: { name: '清晨', dir: [0.14, 0.42, 0.9], sun: [1, 0.8, 0.54], si: 6, ei: 0.62, fog: [0.42, 0.36, 0.29], fd: 0.0007, tint: [1, 0.96, 0.88], glow: [1, 0.86, 0.62] },
  knight: { name: '深夜', dir: [0.12, 0.52, 0.85], sun: [0.62, 0.78, 1], si: 7.4, ei: 1.35, fog: [0.05, 0.078, 0.13], fd: 0.0009, tint: [0.18, 0.29, 0.52], glow: [0.55, 0.8, 1.3], lamp: [1.5, 0.75, 0.28] },
  kevening: { name: '開燈的晚上', dir: [0.18, 0.95, 0.24], sun: [1, 0.86, 0.66], si: 3.6, ei: 0.72, fog: [0.36, 0.3, 0.23], fd: 0.0008, tint: [0.8, 0.72, 0.6], glow: [0.1, 0.12, 0.2], lamp: [0.7, 0.5, 0.3] },
  bmorning: { name: '陽台的早晨', dir: [-0.44, 0.5, -0.72], sun: [1, 0.88, 0.7], si: 4.9, ei: 0.8, fog: [0.56, 0.57, 0.5], fd: 0.0011, tint: [1, 1, 1], glow: [1, 0.82, 0.55] },
  brain: { name: '陽台的雨', dir: [-0.35, 0.72, -0.6], sun: [0.8, 0.9, 1], si: 1.7, ei: 1.15, fog: [0.31, 0.36, 0.39], fd: 0.0021, tint: [0.62, 0.7, 0.8], glow: [0.14, 0.16, 0.2], storm: 0.5, rain: 0.5, wind: 1.5 },
  bnoon: { name: '陽台的午後', dir: [0.3, 0.78, -0.54], sun: [1, 0.94, 0.82], si: 5, ei: 0.85, fog: [0.6, 0.64, 0.6], fd: 0.0009, tint: [1.04, 1.06, 1.08], glow: [0.8, 0.75, 0.6], wind: 1.3 },
  bsunset: { name: '陽台的黃昏', dir: [-0.5, 0.27, -0.82], sun: [1, 0.58, 0.3], si: 5.4, ei: 0.66, fog: [0.62, 0.38, 0.27], fd: 0.0013, tint: [1.12, 0.72, 0.55], glow: [1.6, 0.68, 0.26], lamp: [0.9, 0.5, 0.2] },
} satisfies Record<string, Sky>
export type SkyId = keyof typeof SKIES
export const col = (c: C) => new THREE.Color(c[0], c[1], c[2])

/** 天空、草原全景與房間；露珠、水面、環境光都用同一個函式 */
export const SKY_GLSL = /* glsl */`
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
    vec3 q=mix(vec3(.62,.6,.58),vec3(.5,.56,.62),hs(id+9.+f*7.))*(f<.5?.62:.5)*uSkyT; float win=smoothstep(.3,.45,abs(fract(u*5.)-.5))*smoothstep(.3,.45,abs(fract(el*46.)-.5)); q=mix(q*1.06,q*.72,win); q+=uLamp*win*smoothstep(.48,.94,hs(id*17.+floor(u*5.)+floor(el*46.)*13.))*1.8; c=mix(c,mix(q,hor*uSkyT*.8,f<.5?.34:.16),b); }
  c=mix(c,vec3(.2,.25,.14)*uSkyT*1.1,smoothstep(.02,-.05,el+.025*sin(az*17.)+.02*sin(az*41.))); return c;
}
vec3 balCol(vec3 d){
  d+=vec3(1e-4); vec3 o=vec3(0.,14.,0.), lo=vec3(-1500.,-300.,-640.), hi=vec3(1700.,2300.,1050.), t=max((lo-o)/d,(hi-o)/d); float k=min(t.x,min(t.y,t.z)); vec3 p=o+d*k, c; vec3 wall=vec3(.72,.69,.63)*uSkyT*.62;
  if(k==t.y){ if(d.y<0.){
    vec2 uv=p.xz/260., tile=floor(uv), g=abs(fract(uv)-.5);
    float shade=hs(dot(tile,vec2(11.,73.))), seam=max(g.x,g.y);
    float grain=sin(p.x*.053+sin(.076*p.z)*2.1)+sin(.093*p.z+p.x*.031);
    c=mix(vec3(.34,.31,.29),vec3(.54,.45,.36),shade)*uSkyT*(.49+.019*grain);
    c*=1.-.51*smoothstep(.48,.5,seam)+.14*smoothstep(.45,.48,seam);
    float span=p.z+640., edge=abs(fract((p.x-span*uSun.x/min(-.01,uSun.z))/122.)-.5);
    float slats=smoothstep(.035,.16,edge), sunlit=smoothstep(230.,950.,span)*smoothstep(-1470.,-510.,p.x);
    c+=uGlow*(1.-uStorm)*sunlit*(.051+.23*slats)*(.68+.32*shade);
    c*=.65+.35*smoothstep(0.,190.,min(min(1700.-p.x,p.x+1500.),min(span,1050.-p.z)));
   } else { c=wall*.8+vec3(.2,.2,.19)*uSkyT*smoothstep(300.,-640.,p.z); c+=(vec3(3.,2.3,1.5)*uLamp*1.4)*bx(p.xz,vec2(300.,420.),vec2(150.,150.),50.); } }
  else if(k==t.z&&d.z>0.){ c=wall; float dr=bx(p.xy,vec2(-150.,900.),vec2(700.,1130.),16.), fr=1.-smoothstep(10.,24.,abs(abs(p.x+150.)-350.)); vec3 gl=mix(vec3(.26,.32,.36)*uSkyT,openCol(reflect(d,vec3(0.,0.,1.)))*.5,.6)+uLamp*.85*smoothstep(1700.,300.,p.y); c=mix(c,mix(gl,vec3(.5,.5,.5)*uSkyT,fr*.8),dr); }
  else { vec2 q=k==t.z?p.xy:p.zy; c=openCol(d); float bar=smoothstep(13.,5.,abs(fract(q.x/122.)-.5)*122.)*smoothstep(760.,740.,q.y), rail=bx(q,vec2(0.,775.),vec2(4000.,26.),7.)+bx(q,vec2(0.,-170.),vec2(4000.,130.),10.); vec3 m=vec3(.13,.14,.15)*uSkyT*(.55+.67*smoothstep(-260.,540.,q.y))+uGlow*(.033+.15*bar*smoothstep(.49,.56,fract(q.x/122.))+.11*smoothstep(-68.,-39.,q.y)*(1.-smoothstep(-39.,-25.,q.y))); if(k==t.x&&d.x>0.){ c=mix(wall*.9,c,step(p.z,-60.)); bar*=step(p.z,-60.); rail*=step(p.z,-60.); } c=mix(c,m,saturate(bar+rail)); }
  vec3 g=vec3(dot(c,vec3(.3,.5,.2))); return mix(c,g*vec3(.62,.72,.82),uStorm*.5);
}
vec3 skyCol(vec3 d){ vec3 c=vec3(0.); if(uRoom>1.5) c=balCol(d); else if(uRoom>.5) c=roomCol(d); else c=yardCol(d); return c; }`
