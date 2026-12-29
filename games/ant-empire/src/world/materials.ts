import { download } from '../core/download'
// 材質：都以 MeshStandardMaterial 為底，加上微距世界需要的東西（平面投影混合、葉片透光、鏡頭前淡出、風）
import * as THREE from 'three'
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js'
import { PART_V } from '../render/batch'
import { SKY_GLSL } from './skies'

export const U = {
  uRiver: { value: 0 }, uTime: { value: 0 }, uWind: { value: 1 }, uPlayer: { value: new THREE.Vector3() }, uWet: { value: 0 }, uStorm: { value: 0 },
  /** 主角腳邊的地面亮多少 */ uHero: { value: 0 }, /** 牧場葉：圓心 xz、半徑、枯了幾成 */ uPad: { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 1, 0)) }, /** 被搖的葉子：圓心 xz、幅度、相位 */ uJolt: { value: new THREE.Vector4(0, 0, 0, 0) }, uRoom: { value: 0 }, uSkyT: { value: new THREE.Color(1, 1, 1) }, uGlow: { value: new THREE.Color(1, 0.8, 0.5) }, uLamp: { value: new THREE.Color(0, 0, 0) },
}
export const SUN_DIR = new THREE.Vector3(-0.52, 0.5, -0.69).normalize()
/** 貼圖分兩段：先用 256 的縮圖開場（全部加起來一百多 KB），開始玩之後才在背景換成 1024 的 KTX2。
 *  材質從頭到尾拿著同一個插座，換圖不必重編著色器 */
export const TEX: Record<string, THREE.Texture> = {}
const hold: Record<string, { value: THREE.Texture }> = {}, uses: { m: THREE.Material; p: string; k: string }[] = []
export const slot = (k: string) => { TEX[k] ??= new THREE.Texture(); return (hold[k] ??= { value: TEX[k] }) }
/** 材質自帶的貼圖欄位（map、normalMap）也跟著換 */
const plug = <T extends THREE.Material>(m: T, f: Record<string, string>) => { for (const [p, k] of Object.entries(f)) { slot(k); (m as unknown as Record<string, unknown>)[p] = TEX[k]; uses.push({ m, p, k }) } return m }
const put = (k: string, t: THREE.Texture) => { const o = TEX[k]; TEX[k] = t; hold[k].value = t; for (const u of uses) if (u.k === k) (u.m as unknown as Record<string, unknown>)[u.p] = t; o?.dispose() }
/** 只有漸層的兩張小圖不需要 KTX2 */
const PLAIN = ['blade', 'pano'], LINEAR = (k: string) => k.endsWith('_n')
export const NEED: Record<string, string[]> = { yard: ['soil', 'moss', 'sand', 'rock', 'bark', 'blade', 'leaf', 'cookie', 'soil_n', 'moss_n', 'sand_n', 'rock_n', 'bark_n', 'pano'], kitchen: ['tile', 'sand', 'cookie', 'sand_n', 'cookie_n', 'pano'], nest: ['soil', 'rock', 'soil_n'], pot: ['soil', 'moss', 'sand', 'rock', 'blade', 'soil_n', 'moss_n', 'sand_n', 'rock_n', 'pano'] }
let aniso = 8; const asked = new Map<string, Promise<void>>(), sharp = new Map<string, Promise<void>>()
const setup = (t: THREE.Texture, k: string) => { t.wrapS = t.wrapT = k === 'pano' ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping; if (k === 'pano') t.wrapT = THREE.ClampToEdgeWrapping; t.colorSpace = LINEAR(k) ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = aniso; return t }
/** 在別的執行緒解碼好才交回來；圖檔本身已經上下翻過 */
const bitmap = async (url: string) => createImageBitmap(await download(url), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
/** 檔案讀不到時頂著用的素色：遊戲照樣能玩，下次載入再試一次 */
const blank = (k: string) => { const t = setup(new THREE.DataTexture(new Uint8Array(LINEAR(k) ? [128, 128, 255, 255] : [120, 104, 84, 255]), 1, 1), k); t.needsUpdate = true; return t }
const quick = (k: string) => { let p = asked.get(k); if (!p) { slot(k); asked.set(k, (p = bitmap(`./tex/s/${k}.webp`).then((b) => { const t = setup(new THREE.Texture(b), k); t.flipY = false; t.needsUpdate = true; if (!sharp.has(k) || PLAIN.includes(k)) put(k, t) }).catch(() => { asked.delete(k); if (!TEX[k].image) put(k, blank(k)) }))) } return p }
/** 這張地圖要用的貼圖先有縮圖 */
export const previews = (list: string[], a = aniso) => { aniso = a; return Promise.all(list.map(quick)).then(() => {}) }
let k2: KTX2Loader | null = null, busy = 0
/** 背景換成清楚的：一張換好、隔一格再換下一張，玩的時候不會頓 */
export async function sharpen(r: THREE.WebGLRenderer, list: string[], frame: () => Promise<void>) {
  busy++; try { for (const k of list) { if (PLAIN.includes(k)) continue; let p = sharp.get(k); if (!p) sharp.set(k, (p = (async () => { await quick(k); k2 ??= new KTX2Loader().setTranscoderPath('./basis/').setWorkerLimit(1).detectSupport(r); const url = `./tex/${k}.ktx2`; const t = setup(await k2.loadAsync(url).catch(()=>k2!.loadAsync(url)), k); await frame(); r.initTexture(t); await frame(); put(k, t) })().catch(() => { sharp.delete(k) /* 清楚的那張讀不到：先用縮圖，換地圖時再試 */ }))); await p } } finally { if (!--busy) { k2?.dispose(); k2 = null } }
}

const COMMON_V = /* glsl */`
uniform float uTime, uWind; varying vec3 vW;
float swayX(vec3 p){ float h=clamp(p.y/100.,0.,2.); return uWind*2.6*h*h*(sin(uTime*1.3+p.x*.011+p.z*.017)+.35*sin(uTime*3.1+p.x*.05)); }
`
const COMMON_F = /* glsl */`
uniform float uTime, uWet, uStorm, uHero; uniform vec3 uPlayer; varying vec3 vW;
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
// 擋在鏡頭與主角之間的落葉：像被蟲咬出一個洞，邊緣乾淨，不用網點
void nearFade(){ vec3 r=uPlayer-cameraPosition; float L=length(r); vec3 d=r/L, q=vW-cameraPosition; float t=dot(q,d), o=length(q-d*t), n=(vn(vW*.8)-.5)*2.4+(vn(vW*2.6)-.5);
 if(length(q)<4.+n || (t<L-2. && t>0. && o<5.2+n)) discard; }
`
/** 草葉、細枝、嫩莖靠近鏡頭或擋住主角時，整片往自己的中線收細到不見。aA、aB＝中線兩端（長莖是每一圈自己的圓心），aB.w＝半徑 */
const THIN_V = /* glsl */`
uniform vec3 uPlayer; attribute vec3 aA; attribute vec4 aB;
float thinK(vec3 A, vec3 B, float rad){
  vec3 P=uPlayer, C=cameraPosition, d=P-C; float L=length(d); d/=L; float T=max(L-3.,.1); vec3 u=B-A, r=A-C; float a=max(dot(u,u),1e-4), f=dot(d,r), c=dot(u,r), b=dot(u,d), den=a-b*b;
  float s=den>1e-3*a?clamp((b*f-c)/den,0.,1.):0., t=clamp(b*s+f,0.,T); s=clamp((b*t-c)/a,0.,1.); float o=length(A+u*s-C-d*t)-rad, hi=mix(9.,6.,t/T);
  float on=length(A+u*clamp(dot(P-A,u)/a,0.,1.)-P)-rad; return max(smoothstep(hi*.35,hi,o),1.-smoothstep(1.8,4.2,on)); }
`
interface Opt { vPars?: string; vMain?: string; fPars?: string; fMap?: string; fRough?: string; fNormal?: string; fMetal?: string; fEmis?: string; trans?: string; sway?: boolean; fade?: boolean; thin?: boolean; part?: boolean; uniforms?: Record<string, { value: unknown }> }
export function patch<T extends THREE.Material>(m: T, o: Opt): T {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, o.uniforms ?? {})
    if (o.part) s.vertexShader = s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\nvColor.rgb*=partTint();').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nmat4 PM=partM(); { mat3 bm=mat3(PM); objectNormal/=vec3(dot(bm[0],bm[0]),dot(bm[1],bm[1]),dot(bm[2],bm[2])); objectNormal=bm*objectNormal; }')
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + COMMON_V + (o.thin ? THIN_V : '') + (o.part ? PART_V : '') + (o.vPars ?? ''))
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.part ? 'transformed=(PM*vec4(transformed,1.)).xyz;' : ''}${o.vMain ?? ''}
      ${o.thin ? `{ mat4 TM=modelMatrix;
      #ifdef USE_INSTANCING
      TM=modelMatrix*instanceMatrix;
      #endif
      float tk=thinK((TM*vec4(aA,1.)).xyz,(TM*vec4(aB.xyz,1.)).xyz,aB.w); if(tk<.999){ vec3 tu=aB.xyz-aA; transformed=mix(aA+tu*clamp(dot(transformed-aA,tu)/max(dot(tu,tu),1e-4),0.,1.),transformed,tk); } }` : ''}
      vec4 wP=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wP=instanceMatrix*wP;
      #endif
      wP=modelMatrix*wP; ${o.sway ? '{ float sw=swayX(wP.xyz); transformed.x+=sw; wP.x+=sw; }' : ''} vW=wP.xyz;`)
    let f = s.fragmentShader.replace('#include <common>', '#include <common>\n' + COMMON_F + (o.fPars ?? ''))
    if (o.fade) f = f.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nnearFade();')
    if (o.fMap || !o.part) f = f.replace('#include <color_fragment>', '#include <color_fragment>\n' + (o.fMap ?? '') + (o.part ? '' : '\n{ vec3 hp=vW-uPlayer; diffuseColor.rgb*=1.+uHero*exp(-dot(hp,hp)*.011); }'))
    if (o.fRough) f = f.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + o.fRough)
    if (o.fMetal) f = f.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + o.fMetal)
    if (o.fNormal) f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + o.fNormal)
    if (o.fEmis) f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + o.fEmis)
    if (o.trans) f = f.replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
      float gTrans=0.; vec3 gTransCol=vec3(1.);
      void RE_DirectT(const in IncidentLight directLight,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 gc,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
        RE_Direct_Physical(directLight,gp,gn,gv,gc,material,reflectedLight);
        float back=saturate(dot(-gn,directLight.direction)*.8+.2); float halo=pow(saturate(dot(-gv,directLight.direction)),5.);
        reflectedLight.directDiffuse+=directLight.color*RECIPROCAL_PI*material.diffuseColor*gTransCol*gTrans*(back+halo*1.3);
      }
      #undef RE_Direct
      #define RE_Direct RE_DirectT`).replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n' + o.trans)
    s.fragmentShader = f
  }
  const key = JSON.stringify([o.vPars, o.vMain, o.fPars, o.fMap, o.fRough, o.fMetal, o.fNormal, o.fEmis, o.trans, o.sway, o.fade, o.thin, o.part]); m.customProgramCacheKey = () => key
  return m
}
/** 世界空間的平面投影法線（xz 平面） */
const WN = 'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);'

export const pano = slot('pano')
export const M: Record<string, THREE.Material> = {}
export function makeMaterials() {
  const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p)
  const t = slot
  M.ground = patch(std({ vertexColors: false, roughness: 0.95 }), {
    vPars: 'attribute vec3 aMask; varying vec3 vMask; varying vec3 vNW;', vMain: 'vMask=aMask; vNW=normal;',
    uniforms: { tSoil: t('soil'), tSoilN: t('soil_n'), tSand: t('sand'), tSandN: t('sand_n'), tMoss: t('moss'), tMossN: t('moss_n') },
    fPars: 'varying vec3 vMask, vNW; uniform float uRiver; uniform sampler2D tSoil,tSoilN,tSand,tSandN,tMoss,tMossN; vec3 gN; float gR;',
    fMap: /* glsl */`{
      vec2 p=vW.xz; vec2 dx=dFdx(p), dy=dFdy(p); mat2 R=mat2(.8,-.6,.6,.8);
      float n1=vn(vec3(p*.045,1.)), n2=vn(vec3(p*.011,4.));
      vec2 u=p/52.; vec3 a=textureGrad(tSoil,u,dx/52.,dy/52.).rgb, b=textureGrad(tSoil,R*p/19.,R*dx/19.,R*dy/19.).rgb;
      vec3 c=mix(a,b,.35+.3*n1); c*=mix(.72,1.35,n2); c=mix(c,c*vec3(1.16,1.02,.84),n1);
      vec3 nm=textureGrad(tSoilN,u,dx/52.,dy/52.).rgb*2.-1., nd=textureGrad(tSoilN,R*p/19.,R*dx/19.,R*dy/19.).rgb*2.-1.; vec2 nn=nm.xy*1.0+nd.xy*.7; gR=.96;
      float s=vMask.x; if(s>.01){ vec2 v=p/30.; vec3 sc=textureGrad(tSand,v,dx/30.,dy/30.).rgb*mix(.86,1.1,n1); vec2 sn=(textureGrad(tSandN,v,dx/30.,dy/30.).rgb*2.-1.).xy*.9; float k=smoothstep(.25,.75,s+(dot(sc,vec3(.33))-.5)*.5); c=mix(c,sc,k); nn=mix(nn,sn,k); gR=mix(gR,.82,k); }
      float m=vMask.y; if(m>.01){ vec2 v=p/44.; vec3 mc=textureGrad(tMoss,v,dx/44.,dy/44.).rgb; float h=dot(mc,vec3(.4)); float k=smoothstep(.3,.62,m+(h-.35)*.5); c=mix(c,mc*mix(.75,1.15,n1),k); nn=mix(nn,(textureGrad(tMossN,v,dx/44.,dy/44.).rgb*2.-1.).xy*1.2,k); gR=mix(gR,.9,k); }
      float wet=max(uWet,smoothstep(.62,.8,n2)*.45*(1.-s)); c*=mix(1.,.55,wet); gR=mix(gR,.42,wet);
      if(uRiver>1.5){
        float edge=1.-smoothstep(.3,3.6,vW.y+n1*1.9);
        gR=mix(gR,.19+.12*n1,edge);
        c*=mix(vec3(1.),vec3(.49,.44,.41),edge);
      }
      c*=mix(.34,1.,vMask.z);
      diffuseColor.rgb=c; vec3 N=normalize(vNW); gN=normalize(N+vec3(nn.x,0.,-nn.y)*1.0);
    }`,
    fRough: 'roughnessFactor=gR;', fNormal: WN,
  })
  M.tile = patch(std({ vertexColors: false, roughness: 0.2 }), {
    vPars: 'attribute vec3 aMask; varying vec3 vMask; varying vec3 vNW;', vMain: 'vMask=aMask; vNW=normal;',
    uniforms: { tTile: t('tile'), tSand: t('sand'), tSandN: t('sand_n') }, fPars: 'varying vec3 vMask, vNW; uniform sampler2D tTile,tSand,tSandN; vec3 gN; float gR;',
    fMap: /* glsl */`{
      vec2 p=vW.xz, dx=dFdx(p), dy=dFdy(p), id=floor(p/118.), f=(fract(p/118.)-.5)*118.; float e=59.-max(abs(f.x),abs(f.y));
      float h=fract(sin(dot(id,vec2(41.3,289.1)))*4375.5); vec2 q=(h<.5?p:p.yx)+floor(h*7.)*37.; vec2 u=q/92.; vec3 c=textureGrad(tTile,u,(h<.5?dx:dx.yx)/92.,(h<.5?dy:dy.yx)/92.).rgb*mix(.9,1.06,h);
      float n1=vn(vec3(p*.06,2.)), n2=vn(vec3(p*.016,5.)), n3=vn(vec3(p*1.7,1.)); float fp=length(dx)+length(dy);
      // 踩久的霧面、刮痕與油漬
      float sc=smoothstep(.985,1.,sin(p.x*.9+p.y*2.3+n1*9.))*.5+smoothstep(.985,1.,sin(p.x*2.1-p.y*.7+n2*14.))*.5; float dirt=smoothstep(.48,.86,n1*.6+n2*.6)*.8+smoothstep(9.,0.,e)*.55;
      gR=mix(.13,.36,n1)+sc*.16*(1.-smoothstep(.05,.5,fp))+dirt*.22; c*=mix(1.,.62,dirt*.7); c*=1.+(n3-.5)*.08;
      float g=1.-smoothstep(1.1,2.1,e+(n3-.5)*.8); vec3 gc=vec3(.15,.13,.11)*mix(.7,1.4,n3); c=mix(c,gc,g); gR=mix(gR,.94,g); vec2 nn=vec2(0.);
      float s=vMask.x; if(s>.02){ vec2 v=p/30.; vec3 sd=textureGrad(tSand,v,dx/30.,dy/30.).rgb*vec3(.62,.52,.42); float k=smoothstep(.3,.7,s+(dot(sd,vec3(.33))-.4)*.9); c=mix(c,sd,k); nn=(textureGrad(tSandN,v,dx/30.,dy/30.).rgb*2.-1.).xy*k; gR=mix(gR,.92,k); }
      c*=mix(.3,1.,vMask.z); diffuseColor.rgb=c; vec3 N=normalize(vNW); gN=normalize(N+vec3(nn.x,0.,-nn.y)+vec3(vn(vec3(p*.5,8.))-.5,0.,vn(vec3(p*.5,11.))-.5)*.012); }`,
    fRough: 'roughnessFactor=gR;', fNormal: WN,
  })
  const tri = /* glsl */`
      vec3 N=normalize(vNW), w=pow(abs(N),vec3(4.)); w/=w.x+w.y+w.z; float S=SCALE;
      vec3 c=vec3(0.), nn=vec3(0.); vec2 q;
      #define TAP(W,UVV,EXP) if(W>.04){ q=UVV; c+=W*texture2D(tA,q).rgb; vec3 t=texture2D(tN,q).rgb*2.-1.; nn+=W*EXP; }
      TAP(w.x,vW.zy/S,vec3(0.,t.y,t.x)) TAP(w.y,vW.xz/S,vec3(t.x,0.,-t.y)) TAP(w.z,vW.xy/S,vec3(t.x,t.y,0.))
      c/=max(.01,dot(step(.04,w),w));`
  M.rock = patch(std({ vertexColors: true, roughness: 0.8 }), {
    vPars: 'attribute float aMoss; varying float vMoss; varying vec3 vNW;', vMain: 'vMoss=aMoss; vNW=normal;',
    uniforms: { tA: t('rock'), tN: t('rock_n'), tMoss: t('moss') }, fPars: 'varying float vMoss; varying vec3 vNW; uniform sampler2D tA,tN,tMoss; vec3 gN; float gR;',
    fMap: '{' + tri.replace('SCALE', '34.') + /* glsl */`
      c*=diffuse*vColor.rgb*1.12; float n=vn(vW*.09); c*=mix(.75,1.12,n); gR=.74;
      float m=vMoss*smoothstep(.25,.85,N.y+(vn(vW*.35)-.5)*.9); if(m>.02){ c=mix(c,texture2D(tMoss,vW.xz/30.).rgb*.95,smoothstep(.25,.6,m)); gR=mix(gR,.95,m); }
      c*=mix(1.,.62,uWet); gR=mix(gR,.3,uWet*.8); diffuseColor.rgb=c; gN=normalize(N+nn*.85); }`,
    fRough: 'roughnessFactor=gR;', fNormal: WN,
  })
  M.bark = patch(plug(std({ roughness: 0.92 }), { map: 'bark', normalMap: 'bark_n' }), { fMap: 'diffuseColor.rgb*=mix(.7,1.15,vn(vW*.12))*mix(1.,.6,uWet);' })
  M.barkThin = patch(plug(std({ roughness: 0.92, color: 0xd8c3a0 }), { map: 'bark', normalMap: 'bark_n' }), { sway: true, thin: true })
  M.stem = patch(std({ color: 0xffffff, vertexColors: true, roughness: 0.52 }), { sway: true, thin: true, trans: 'gTrans=.25; gTransCol=vec3(1.1,1.3,.5);', fMap: 'diffuseColor.rgb*=.82+.3*vn(vec3(vW.xz*3.,vW.y*.35));' })
  const blade = () => patch(plug(std({ vertexColors: true, roughness: 0.46, side: THREE.DoubleSide }), { map: 'blade' }), {
    sway: true, thin: true, trans: 'gTrans=.62; gTransCol=vec3(1.25,1.4,.45);',
    fMap: 'diffuseColor.rgb*=mix(.8,1.15,vn(vW*.16));', fRough: 'roughnessFactor=mix(.42,.7,vn(vW*1.3));',
  }); M.blade = blade(); M.farBlade = blade() // 重複擺放的要另一份：同一份材質在兩種畫法之間換來換去，每格都要重新比對著色器
  M.leafDry = patch(plug(std({ roughness: 0.7, side: THREE.DoubleSide, alphaTest: 0.5, vertexColors: true }), { map: 'leaf' }), {
    fade: true, trans: 'gTrans=.4; gTransCol=vec3(1.5,.95,.45);', fRough: 'roughnessFactor=.55+.35*vn(vW*.8);',
    fNormal: '{ float h=dot(diffuseColor.rgb,vec3(.6)); vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2); normal=normalize(abs(dt)*normal-g*.9); }',
  })
  M.leafGreen = patch(std({ vertexColors: true, roughness: 0.42, side: THREE.DoubleSide }), {
    sway: true, vPars: 'attribute vec2 aUv; varying vec2 vU; varying float vWilt,vPad; uniform vec4 uPad[3]; uniform vec4 uJolt;',
    // 蚜蟲吸久了會變黃、垂下來；被踩著拍子搖的時候整片葉子會彈
    vMain: 'vU=aUv; vWilt=0.; vPad=0.; if(position.y<30.){ for(int i=0;i<3;i++){ float onLeaf=step(distance(position.xz,uPad[i].xy),uPad[i].z); vPad=max(vPad,onLeaf); vWilt=max(vWilt,uPad[i].w*onLeaf); } float jd=distance(position.xz,uJolt.xy); transformed.y+=max(-.52,uJolt.z*(1.-smoothstep(0.,60.,jd))*sin(uJolt.w-jd*.05)-vWilt*abs(aUv.x)*2.6); }',
    trans: 'gTrans=.7; gTransCol=mix(vec3(1.2,1.4,.4),vec3(1.5,1.1,.25),vWilt)*gV;', fPars: 'varying vec2 vU; varying float vWilt,vPad; float gV;',
    // 牧場葉本身就是地板，不能套用遮住鏡頭時的挖洞；葉脈高度也參與法線。
    fNormal: '{ vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),a=cross(dy,normal),b=cross(normal,dx); float det=dot(dx,a); normal=normalize(max(abs(det),1e-8)*normal+sign(det)*(.44*dFdx(gV)*a+.44*dFdy(gV)*b)); }',
    fMap: 'if(vPad<.5) nearFade(); float u=abs(vU.x); float mid=smoothstep(.0,.05,u); float sv=abs(fract(vU.y*8.-u*(2.15+.6*u)+.12*sin(vU.y*17.))-.5)*2.; float v=min(mid,smoothstep(.0,.16,sv+u*.1)); float cell=vn(vec3(vU*vec2(26.,60.),2.)); gV=mix(.62,1.,v)*mix(.86,1.08,cell); diffuseColor.rgb*=mix(1.3,1.,v)*mix(.76,1.15,cell); if(vWilt>.01){ float wn=vn(vec3(vU*vec2(5.,9.),7.)); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.5,.36,.045),vec3(.2,.09,.025),smoothstep(.55,.85,wn+u*.25))*mix(1.2,.9,v),smoothstep(0.,.55,vWilt*1.3-wn*.3+u*.1)); }',
  })
  M.cap = patch(std({ vertexColors: true, roughness: 0.5 }), {
    vPars: 'attribute vec2 aUv; varying vec2 vU;', vMain: 'vU=aUv;', fPars: 'varying vec2 vU;', trans: 'gTrans=.18; gTransCol=vec3(1.4,.8,.4);',
    fMap: 'if(vU.y<0.){ float g=abs(fract(vU.x*46.)-.5)*2.; diffuseColor.rgb=mix(vec3(.24,.14,.08),vec3(.72,.55,.4),g); } else { float n=vn(vec3(vU.x*90.,vU.y*5.,1.)); diffuseColor.rgb*=mix(.72,1.18,n)*mix(1.25,.72,smoothstep(.2,1.,vU.y))*mix(.85,1.1,vn(vW*.4)); }',
  })
  M.grain = patch(std({ vertexColors: false, roughness: 0.42 }), { fMap: 'diffuseColor.rgb*=mix(.62,1.25,vn(vW*2.6))*mix(.85,1.12,vn(vW*9.));', fNormal: 'vec3 gq=vW*3.4; float g0=vn(gq); vec3 gg=vec3(vn(gq+vec3(.3,0.,0.)),vn(gq+vec3(0.,.3,0.)),vn(gq+vec3(0.,0.,.3)))-g0; normal=normalize(normal-(viewMatrix*vec4(gg,0.)).xyz*1.5);', trans: 'gTrans=.3;' })
  M.shoot = patch(std({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }), { trans: 'gTrans=.6; gTransCol=vec3(1.2,1.4,.4);' })
  // 開場碎屑先用中性法線，第一格可操作後才載入餅乾細紋。
  if(!slot('cookie_n').value.image)put('cookie_n',blank('cookie_n'))
  const cookie = () => patch(plug(std({ roughness: 0.88, vertexColors: true }), { map: 'cookie', normalMap: 'cookie_n' }), { trans: 'gTrans=.12; gTransCol=vec3(1.5,1.,.5);' }); M.cookie = cookie(); M.cookieI = cookie() /* 碎屑是重複擺放的：和大餅乾共用一份，three.js 會每格來回重算設定 */
  // 露珠：天空的倒像＋亮邊＋太陽高光
  const dew = () => new THREE.ShaderMaterial({
    uniforms: { ...U, tP: pano, uSun: { value: SUN_DIR }, uTint: { value: new THREE.Color(1, 1, 1) } },
    vertexShader: COMMON_V + 'varying vec3 vN; varying vec3 vT; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.x+=swayX(w.xyz); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); vT=vec3(1.);\n#ifdef USE_INSTANCING_COLOR\nvT=instanceColor;\n#endif\n gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: SKY_GLSL + 'uniform vec3 uTint; varying vec3 vN,vW,vT; void main(){ vec3 V=normalize(vW-cameraPosition), N=normalize(vN); float ndv=saturate(-dot(V,N)); vec3 r=refract(V,N,.75); r=normalize(refract(r,-reflect(-N,r),1.33)+r*.4); vec3 c=skyCol(r)*vT*mix(.35,1.05,ndv); float F=.02+.98*pow(1.-ndv,5.); vec3 R=reflect(V,N); c=mix(c,skyCol(R),F); c+=(uGlow*.55+vec3(.45,.45,.42)*uSkyT)*(pow(saturate(dot(R,uSun)),420.)*22.+pow(saturate(dot(-N,uSun)),7.)*.9*ndv*vT)*(1.-uStorm*.85); gl_FragColor=vec4(c,1.); }',
  }); M.dew = dew(); M.dewTint = dew() // 染色的（蜜露、彈珠）另一份
  M.depth = new THREE.MeshDepthMaterial(); M.depthSway = depthMat(true); M.depthLeaf = depthMat(false, 'leaf')
}
export { SKY_GLSL }
/** 重複擺放的小東西專用的影子材質：和單件的共用一份，three 每格都會重新比對一次著色器設定 */
export const instDepth = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }), /** 各自染色的那一批用這份，不要混用 */ instDepthC = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide })
export function skyMesh() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { ...U, tP: pano, uSun: { value: SUN_DIR } },
    vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: SKY_GLSL + 'varying vec3 vD; void main(){ gl_FragColor=vec4(skyCol(normalize(vD)),1.); }' })
  const s = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 32), m); s.frustumCulled = false; s.renderOrder = 10; return s
}
function depthMat(sway: boolean, map?: string) {
  const m = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); if (map) { plug(m, { map }); m.alphaTest = 0.5 }
  if (sway) { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + COMMON_V).replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=transformed; transformed.x+=swayX(transformed);') }; m.customProgramCacheKey = () => 'sway' + !!map }
  return m
}
