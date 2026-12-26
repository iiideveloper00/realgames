// 材質外掛：所有 PBR 材質共用的火星大氣透視、落塵、基地燈光；另有地形與岩石專用的混合。
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase'
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import type { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Scene } from '@babylonjs/core/scene'
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture'
import { Atmosphere, SKY_GLSL } from './atmo'
import { PIT } from './route'

const NL = 8
export interface Lamp { pos: Vector3; color: Color3; power: number; range: number; dir?: Vector3; cone?: number; on: boolean }
export const G = {
  atmo: null as Atmosphere | null, frame: 0, detail: 1, pitY: 0, frost: 0,
  /** 半透明的那一棟：中心 x、z、半徑、多透明；cutD 是鏡頭到人的距離 */
  cut: new Float32Array(4), cutD: 4,
  lamps: [] as Lamp[], lp: new Float32Array(NL * 4), lc: new Float32Array(NL * 4), ld: new Float32Array(NL * 4), ln: 0,
}
/** 每影格挑離焦點最近的燈送進著色器 */
export function updateLamps(focus: Vector3) {
  G.frame++
  const near = G.lamps.filter(l => l.on && l.power > .004).map(l => ({ l, d: (l.pos.x - focus.x) ** 2 + (l.pos.z - focus.z) ** 2 - (l.dir ? 900 : 0) })).filter(o => o.d < 120 * 120).sort((a, b) => a.d - b.d).slice(0, NL)
  G.ln = near.length
  near.forEach(({ l }, i) => {
    G.lp.set([l.pos.x, l.pos.y, l.pos.z, l.range], i * 4); G.lc.set([l.color.r * l.power, l.color.g * l.power, l.color.b * l.power, l.cone ?? -2], i * 4)
    G.ld.set(l.dir ? [l.dir.x, l.dir.y, l.dir.z, 0] : [0, 0, 0, 0], i * 4)
  })
}
const COMMON = `
uniform vec3 mSun;uniform vec4 mSky;uniform vec4 mFog;uniform vec4 mDust;uniform vec4 mLP[${NL}];uniform vec4 mLC[${NL}];uniform vec4 mLD[${NL}];uniform int mLN;uniform float mWear;uniform vec4 mCut;uniform float mCutD;varying vec3 vLoc;
${SKY_GLSL}
float mh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float mn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mh(i),mh(i+vec2(1.,0.)),f.x),mix(mh(i+vec2(0.,1.)),mh(i+vec2(1.,1.)),f.x),f.y);}
vec3 mLit=vec3(0.);float tIce=0.;
`
// 交錯點陣的透明：不用排序也不用另外的材質；離鏡頭近的幾乎全透，跟人一樣遠之後留一半
const CUT = `float mDustA=0.;
#ifdef MCUT
if(mCut.w>.01){float q=length(vPositionW-vEyePosition.xyz),c=mCut.w*mix(.97,.62,smoothstep(mCutD-1.4,mCutD+2.5,q))*(1.-smoothstep(mCut.z,mCut.z+1.6,distance(vPositionW.xz,mCut.xy)));if(fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))<c)discard;}
#endif
`
const LAMPS = `
for(int i=0;i<${NL};i++){if(i>=mLN)break;vec3 L=mLP[i].xyz-vPositionW;float d2=dot(L,L),r=mLP[i].w;if(d2<r*r){float d=sqrt(d2);L/=d;
 float at=pow(clamp(1.-d2*d2/(r*r*r*r),0.,1.),2.)/(1.+d2*.35);float cn=mLC[i].w;if(cn>-1.5)at*=smoothstep(cn,mix(cn,1.,.45),dot(-L,mLD[i].xyz))*4.;at/=1.+dot(mLC[i].rgb,vec3(.3333))*at*.45;
 vec3 H=normalize(L+viewDirectionW);float sp=pow(max(dot(normalW,H),0.),mix(90.,6.,roughness))*(1.-roughness)*.9;
 mLit+=mLC[i].rgb*at*(surfaceAlbedo*max(dot(normalW,L),0.)+sp);}}
`
const FOG = `
{finalColor.rgb+=mLit;vec3 V=vPositionW-vEyePosition.xyz;float dist=length(V);vec3 vd=V/max(dist,.001);
 float hf=mFog.y>0.0001?mFog.y:.0001;float k=clamp(vd.y*dist*hf,-6.,40.);float od=dist*mFog.x*exp(-max(vEyePosition.y,0.)*hf)*(abs(k)>.001?(1.-exp(-k))/k:1.);
 if(mFog.z>.02){float w=mn(vPositionW.xz*.045+vec2(mFog.w*1.1,mFog.w*.35))+.5*mn(vPositionW.xz*.13+vec2(mFog.w*2.6,0.));od*=1.+mFog.z*(w-.75)*.9;}
 float f=1.-exp(-od);vec3 fc=skyCol(normalize(vec3(vd.x,max(vd.y,.012),vd.z)),mSun,mSky,.6);
 for(int i=0;i<${NL};i++){if(i>=mLN)break;if(mFog.z<.05)break;vec3 L=mLP[i].xyz-vEyePosition.xyz;float t=clamp(dot(L,vd),0.,dist);float q=length(L-vd*t);fc+=mLC[i].rgb*mFog.z*.10/(1.+q*q*1.5)*(mLC[i].w>-1.5?.12:1.);}
 finalColor.rgb=mix(finalColor.rgb,fc,f);}
`
// 邊角磨損：用螢幕上法線變化的快慢找出倒角，漆面在那裡磨掉、露出底漆；雜訊用零件自己的座標，車子開動時才不會游動
const WEAR = `
vec4 mRefl=vReflectivityColor;float mWk=mWear;
#if defined(VERTEXCOLOR)
if(mWear>1.5){float m=1.-vColor.a;if(vColor.a>1.5){mLit+=vColor.rgb;surfaceAlbedo=vec3(.05);m=0.;}mRefl.r=m;mRefl.g=m>.65?.36:.48+.2*m;mWk=clamp(1.-m*1.1,0.,1.);}
#endif
#ifdef NORMAL
if(mWk>.001){vec3 N0=normalize(vNormalW),px=dFdx(vPositionW),py=dFdy(vPositionW);float cv=(dot(dFdx(N0),px)+dot(dFdy(N0),py))/max(dot(px,px)+dot(py,py),1e-9);
 float fr=1.-smoothstep(7.,20.,length(vPositionW-vEyePosition.xyz));float n=mn(vLoc.xz*31.+vLoc.y*23.)*.45+mn(vLoc.xy*83.+vLoc.z*57.)*.30+mn(vLoc.yz*9.+vLoc.x*7.)*.45;
 float e=smoothstep(12.,40.,cv)*smoothstep(.60,.80,n)*mWk*fr;surfaceAlbedo=mix(surfaceAlbedo,vec3(.20,.18,.17),e*.86);}
#endif
`
const DUST = `
{float up=smoothstep(.05,.95,normalW.y);float n=mDust.w>.5?mn(vPositionW.xz*2.3)*.6+mn(vPositionW.xz*9.)*.4:.5;
 float d=clamp(mDust.x*up*(.45+1.1*n)+mDust.y*(1.-smoothstep(mDust.z-.1,mDust.z+.55,vPositionW.y))*(.5+n*.8),0.,1.);
 surfaceAlbedo=mix(surfaceAlbedo,vec3(.33,.185,.105),d*.92);mDustA=d;}
`
export class MarsPlugin extends MaterialPluginBase {
  dust = 0; low = 0; lowY = 0; world = 1; wear = 0; cut = true
  constructor(m: PBRMaterial) { super(m, 'Mars', 200, { MCUT: true }, true, false); this.registerForExtraEvents = true; (this as any)._enable(true) }
  override getClassName() { return 'MarsPlugin' }
  override prepareDefines(d: any) { d.MCUT = this.cut }
  override getUniforms() { return { externalUniforms: ['mCut', 'mCutD', 'mSun', 'mSky', 'mFog', 'mDust', 'mLP', 'mLC', 'mLD', 'mLN', 'mWear'] } }
  override hardBindForSubMesh(_u: any, _s: any, _e: any, sub: any) {
    const ef = sub.effect, a = G.atmo; if (!ef || !a) return
    if (ef.__mf !== G.frame) {
      ef.__mf = G.frame; ef.setVector3('mSun', a.sun); ef.setFloat4('mSky', a.kg[0], a.kg[1], a.kg[2], a.kg[3]); ef.setFloat4('mFog', a.fog[0], a.fog[1], a.fog[2], a.fog[3])
      ef.setFloat4('mCut', G.cut[0], G.cut[1], G.cut[2], sub.getMesh?.()?.skeleton ? 0 : G.cut[3]) /* 太空人和建築共用材質，但人不可以跟著透明 */; ef.setFloat('mCutD', G.cutD); ef.setInt('mLN', G.ln); if (G.ln) { ef.setArray4('mLP', G.lp); ef.setArray4('mLC', G.lc); ef.setArray4('mLD', G.ld) }
    }
    ef.setFloat4('mDust', this.dust, this.low, this.lowY, this.world); ef.setFloat('mWear', this.wear)
  }
  override getCustomCode(type: string): any {
    return type === 'vertex' ? { CUSTOM_VERTEX_DEFINITIONS: 'varying vec3 vLoc;', CUSTOM_VERTEX_MAIN_END: 'vLoc=position;' } : type !== 'fragment' ? null : {
      CUSTOM_FRAGMENT_DEFINITIONS: COMMON, CUSTOM_FRAGMENT_MAIN_BEGIN: CUT, CUSTOM_FRAGMENT_BEFORE_LIGHTS: WEAR + DUST,
      '!reflectivityOut=reflectivityBlock\\(\\s*vReflectivityColor': 'reflectivityOut=reflectivityBlock(mRefl',
      '!float microSurface=reflectivityOut\\.microSurface;': 'reflectivityOut.microSurface=mix(mix(reflectivityOut.microSurface,.72,tIce),.04,mDustA);reflectivityOut.roughness=mix(mix(reflectivityOut.roughness,.28,tIce),.96,mDustA);float microSurface=reflectivityOut.microSurface;',
      CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION: LAMPS, CUSTOM_FRAGMENT_BEFORE_FOG: FOG,
    }
  }
}
export type MarsMat = PBRMaterial & { mars: MarsPlugin }
export interface MatOpt { color?: [number, number, number]; tex?: BaseTexture; nrm?: BaseTexture; rough?: number; metal?: number; dust?: number; low?: number; emissive?: [number, number, number]; alpha?: number; env?: number; world?: number; wear?: number; cut?: boolean }
export function mat(scene: Scene, name: string, o: MatOpt = {}): MarsMat {
  const m = new PBRMaterial(name, scene) as MarsMat
  m.albedoColor = o.color ? new Color3(...o.color) : Color3.White(); m.metallic = o.metal ?? 0; m.roughness = o.rough ?? .8
  if (o.tex) m.albedoTexture = o.tex
  if (o.nrm) m.bumpTexture = o.nrm
  if (o.emissive) m.emissiveColor = new Color3(...o.emissive)
  if (o.alpha !== undefined) { m.alpha = o.alpha }
  m.environmentIntensity = o.env ?? 1; m.maxSimultaneousLights = 1
  m.mars = new MarsPlugin(m); m.mars.dust = o.dust ?? .12; m.mars.low = o.low ?? 0; m.mars.world = o.world ?? 1; m.mars.wear = o.wear ?? 0; m.mars.cut = o.cut ?? true
  return m
}
export function tex(scene: Scene, file: string, scale = 1, linear = false) {
  const t = new Texture(`./tex/${file}`, scene, { invertY: false, samplingMode: Texture.TRILINEAR_SAMPLINGMODE }); t.uScale = t.vScale = scale; t.anisotropicFilteringLevel = 4; t.gammaSpace = !linear; return t
}

/** 地形：全域法線與地質分布圖決定哪裡是風化土、泥岩、沙、冰，再用細節貼圖按高度混合 */
export class TerrainPlugin extends MaterialPluginBase {
  private t: Record<string, Texture>
  constructor(m: PBRMaterial, t: Record<string, Texture>) { super(m, 'Terrain', 150, {}, false); this.t = t; this.registerForExtraEvents = true; (this as any)._pluginManager._addPlugin(this); (this as any)._enable(true) }
  override getClassName() { return 'TerrainPlugin' }
  override getSamplers(s: string[]) { s.push(...Object.keys(this.t)) }
  override getUniforms() { return { externalUniforms: ['tDet', 'uPitY', 'uFrost'] } }
  override isReadyForSubMesh() { return Object.values(this.t).every(t => t.isReady()) }
  override hasTexture(x: any) { return Object.values(this.t).includes(x) }
  override getActiveTextures(a: any[]) { a.push(...Object.values(this.t)) }
  override hardBindForSubMesh(_u: any, _s: any, _e: any, sub: any) { const ef = sub.effect; if (!ef) return; for (const k in this.t) ef.setTexture(k, this.t[k]); ef.setFloat('tDet', G.detail); ef.setFloat('uPitY', G.pitY - .3); ef.setFloat('uFrost', G.frost) }
  override getCustomCode(type: string) {
    return type !== 'fragment' ? null : {
      CUSTOM_FRAGMENT_DEFINITIONS: Object.keys(this.t).map(k => `uniform sampler2D ${k};`).join('') + `uniform float tDet;uniform float uPitY;uniform float uFrost;
vec3 tx(sampler2D s,vec2 u){return pow(texture2D(s,u).rgb,vec3(2.2));}`,
      CUSTOM_FRAGMENT_BEFORE_LIGHTS: `{if(length(vPositionW.xz-vec2(${PIT[0]}.,${PIT[1]}.))<10.2&&uPitY>vPositionW.y)discard;
 vec2 p=vPositionW.xz;float dist=length(vPositionW-vEyePosition.xyz);float inn=1.-smoothstep(490.,511.,max(abs(p.x),abs(p.y)));
 vec2 guv=p/1024.+.5;vec3 gn=texture2D(tNrm,guv).xyz;vec2 g2=gn.xy*2.-1.;vec3 gN=normalize(vec3(g2.x,sqrt(max(.04,1.-dot(g2,g2))),g2.y));
 vec3 spl=texture2D(tSpl,guv).rgb;float macro=mn(p/61.)*.6+mn(p/17.)*.4;
 float slope0=1.-normalize(normalW).y;vec3 baseN=normalize(mix(normalW,gN,inn));float slope=1.-baseN.y;
 float bed=mix(smoothstep(.12,.34,slope0+.12*(macro-.5)),spl.r,inn),sand=spl.g*inn;tIce=spl.b*inn;
 float farK=smoothstep(9.,46.,dist);vec2 r1=mat2(.8,.6,-.6,.8)*p+vec2(mn(p/39.),mn(p/33.+9.))*15.;float fz=smoothstep(38.,130.,dist)*.8; // 扭一下座標，遠看才不會一格一格重複
 vec3 reg=mix(tx(tReg,p*.42),tx(tReg,r1*.071),.35+.55*farK);reg=mix(reg,tx(tReg,r1.yx*.0173+.3),fz);vec3 nr=texture2D(tRegN,p*.42).xyz;
 vec3 bd=mix(tx(tBed,p*.21),tx(tBed,r1*.047),.25+.5*farK);vec3 nb=texture2D(tBedN,p*.21).xyz;
 vec3 sd=mix(tx(tSand,p*.36),tx(tSand,r1*.06),.2+.6*farK);vec3 ns=texture2D(tSandN,p*.36).xyz;
 // 陡坡改用側向投影，岩壁不會被拉長
 float st=smoothstep(.16,.42,slope);
 if(st>.01){vec2 a=abs(baseN.xz)+.001;a/=a.x+a.y;vec2 ux=vec2(p.y,vPositionW.y)*.16,uz=vec2(p.x,vPositionW.y)*.16;vec3 w=tx(tRock,ux)*a.x+tx(tRock,uz)*a.y;
  float lay=.82+.3*(1.-.85*smoothstep(260.,700.,dist))*mix(mn(vec2(vPositionW.y*1.9+macro*3.,p.x*.02)),mn(vec2(vPositionW.y*.22+macro*3.,p.x*.004)),smoothstep(70.,240.,dist));w*=lay*vec3(1.55,1.22,1.02);bd=mix(bd,w,st);nb=mix(nb,texture2D(tRockN,ux)
.xyz*a.x+texture2D(tRockN,uz).xyz*a.y,st);}
 float hb=smoothstep(-.16,.16,(bed-.5)*1.5+(nb.z-nr.z)*.55);float hs=smoothstep(-.18,.18,(sand-.5)*1.4+(ns.z-nr.z)*.35)*(1.-hb*.9);
 float fk=smoothstep(140.,620.,dist),g0=.5;hb=mix(hb,.42+.22*st,fk*.82);hs*=1.-fk*.35; // 遠處把地質斑塊融在一起，免得像迷彩
 vec3 col=mix(mix(reg,bd,hb),sd,hs);vec2 dn=mix(mix(nr.xy,nb.xy,hb),ns.xy,hs)*2.-1.;
 col*=.80+.42*macro;col=mix(col,col*vec3(1.16,.98,.86),smoothstep(.45,.75,mn(p/140.+7.)));
 // 遠山：用岩石貼圖放大當沖蝕溝和崩積，沿著坡面走，不再是一格一格的雜訊
 if(fk>.01){vec2 a=abs(baseN.xz)+.001;a*=a;a/=a.x+a.y;vec2 w=vec2(macro*.22,mn(p/210.)*.16);vec2 ux=vec2(p.y*.0072,vPositionW.y*.0046)+w,uz=vec2(p.x*.0072,vPositionW.y*.0046)+w;
  vec3 n1=texture2D(tRockN,ux).xyz*a.x+texture2D(tRockN,uz).xyz*a.y,n2=texture2D(tRockN,ux*.31+.4).xyz*a.x+texture2D(tRockN,uz*.31+.4).xyz*a.y;vec2 e=(n1.xy*2.-1.)*.55+(n2.xy*2.-1.)*.95;
  g0=(texture2D(tRock,ux*.37).g*a.x+texture2D(tRock,uz*.37).g*a.y)*.6+(texture2D(tRock,ux*1.3).g*a.x+texture2D(tRock,uz*1.3).g*a.y)*.4;float s=fk*(.35+.65*st);
  baseN=normalize(baseN+vec3(e.x*a.y,e.y*.5,e.x*a.x)*s*1.15);col*=1.+s*clamp((g0-.352)*6.5,-.40,.45);
  col*=1.+fk*.20*(mn(vec2(vPositionW.y*.034+(g0-.352)*26.+macro*1.4,(p.x-p.y)*.0008))-.5);}
 {float l=dot(col,vec3(.34,.52,.14));col=mix(l*vec3(1.42,1.02,.74),col,.40)*1.12;} // 火星塵土其實是黃褐色，不是正紅
 if(tIce>.02){vec2 a=abs(baseN.xz)+.001;a/=a.x+a.y;vec3 ic=tx(tIceT,vec2(p.y,vPositionW.y)*.12)*a.x+tx(tIceT,vec2(p.x,vPositionW.y)*.12)*a.y;float m=smoothstep(.25,.6,tIce+(mn(vec2(p.x*.6,vPositionW.y*2.2))-.5)*.5);
  col=mix(col,ic*1.25,m);tIce=m;}else tIce=0.;
 // 沙塵暴：貼著地面往下風處竄的流沙，一條一條的
 if(mFog.z>.36){float q=smoothstep(.36,.8,mFog.z)*(1.-smoothstep(45.,95.,dist))*smoothstep(.45,.85,baseN.y);float wv=mn(vec2((p.x-mFog.w*7.)*.11,p.y*.17))*3.4;float a1=mn(vec2((p.x-mFog.w*12.)*.13,p.y*.95+wv)),a2=mn(vec2((p.x-mFog.w*17.)*.42,p.y*2.7+wv*2.));float a=smoothstep(.50,.84,a1*.68+a2*.34)*q*(.55+.45*mn(vec2((p.x-mFog.w*9.)*.03,p.y*.05)));col=mix(col,vec3(.60,.34,.185),a*.86);dn*=1.-a*.8;}
 float dk=(1.-farK*.75)*tDet;baseN=normalize(baseN+vec3(dn.x,0.,dn.y)*(.95+.5*st)*dk);
 normalW=normalize(baseN);surfaceAlbedo=col*mix(1.,.35+.65*gn.z,inn);
 if(uFrost>.01){float fm=mn(p*.11)*.55+mn(p*.9)*.25+mn(p*4.7)*.2;float fr=smoothstep(.62-uFrost*.42,.80-uFrost*.36,fm+.28*(1.-gn.z)+.16*(normalW.y-.8)-.25*max(0.,dot(normalize(normalW),mSun))*smoothstep(.2,.5,mSun.y));fr*=smoothstep(.55,.9,normalW.y)*(1.-.85*fk);surfaceAlbedo=mix(surfaceAlbedo,vec3(.70,.71,.74),fr*.88);}
}`,
    }
  }
}
/** 岩石：三向投影，不需要 UV，縮放再大紋理密度也一致 */
export class RockPlugin extends MaterialPluginBase {
  private t: Record<string, Texture>
  constructor(m: PBRMaterial, t: Record<string, Texture>) { super(m, 'Rock', 150, {}, false); this.t = t; this.registerForExtraEvents = true; (this as any)._pluginManager._addPlugin(this); (this as any)._enable(true) }
  override getClassName() { return 'RockPlugin' }
  override getSamplers(s: string[]) { s.push(...Object.keys(this.t)) }
  override isReadyForSubMesh() { return Object.values(this.t).every(t => t.isReady()) }
  override getActiveTextures(a: any[]) { a.push(...Object.values(this.t)) }
  override hardBindForSubMesh(_u: any, _s: any, _e: any, sub: any) { const ef = sub.effect; if (ef) for (const k in this.t) ef.setTexture(k, this.t[k]) }
  override getCustomCode(type: string) {
    return type !== 'fragment' ? null : {
      CUSTOM_FRAGMENT_DEFINITIONS: Object.keys(this.t).map(k => `uniform sampler2D ${k};`).join(''),
      CUSTOM_FRAGMENT_BEFORE_LIGHTS: `{vec3 a=pow(abs(normalW),vec3(5.));a/=a.x+a.y+a.z;vec3 q=vPositionW*.62;
 vec3 c=texture2D(tRock,q.zy).rgb*a.x+texture2D(tRock,q.xz).rgb*a.y+texture2D(tRock,q.xy).rgb*a.z;
 vec2 nx=texture2D(tRockN,q.zy).xy*2.-1.,ny=texture2D(tRockN,q.xz).xy*2.-1.,nz=texture2D(tRockN,q.xy).xy*2.-1.;
 normalW=normalize(normalW+(vec3(0.,nx.y,nx.x)*a.x+vec3(ny.x,0.,ny.y)*a.y+vec3(nz.x,nz.y,0.)*a.z)*1.1);
 float v=mn(floor(vPositionW.xz*.35)+3.);surfaceAlbedo=pow(c,vec3(2.2))*mix(vec3(.80,.74,.74),vec3(1.42,1.14,.96),v)*albedoOpacityOut.surfaceAlbedo;}`,
    }
  }
}
