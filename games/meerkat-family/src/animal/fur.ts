import * as THREE from 'three'
import { patch, U } from '../render/shared'
import {ktx} from '../render/ktx'
let STR:THREE.Texture
export async function prepFur(r:THREE.WebGLRenderer){
  STR=await ktx(r,'strand');r.initTexture(STR)
}

/** 個體特徵：tint 整身色調、tail 尾巴多黑（0–1）、notch 耳朵缺角（-1 右 1 左 0 沒有）、mask 眼圈多大（0–1.5）、pale 臉多白、scar 鼻上舊疤 */
export type Look = { tint?: [number, number, number]; tail?: number; notch?: number; mask?: number; pale?: number; scar?: number }
/** 骨架從貼圖讀，外觀由實例屬性傳入：iA＝(第幾列, 殼高, 淡出, 毛蓬 1–2)。成體與小狐獴各一份材質（頭形不同），程式共用。 */
const SKIN = `attribute vec4 iA, aJ, aW; uniform highp sampler2D uBones;
  vec4 B0,B1,B2;
  void skin(){
    int r=int(iA.x);
    vec3 org=texelFetch(uBones,ivec2(62,r),0).xyz;
    B0=B1=B2=vec4(0.);
    for(int i=0;i<4;i++){
      float w=aW[i]; if(w<.002)break; // Packed influences have trailing zero weights.
      int j=int(aJ[i]+.5)*2;
      vec4 q=normalize(texelFetch(uBones,ivec2(j,r),0));
      vec4 t=texelFetch(uBones,ivec2(j+1,r),0);
      vec3 a=q.xyz*2.,d=q.xyz*a,b=q.www*a,c=q.xyz*a.yzx;
      B0+=w*vec4(t.w*vec3(1.-d.y-d.z,c.x-b.z,c.z+b.y),t.x);
      B1+=w*vec4(t.w*vec3(c.x+b.z,1.-d.x-d.z,c.y-b.x),t.y);
      B2+=w*vec4(t.w*vec3(c.z-b.y,c.y+b.x,1.-d.x-d.y),t.z);
    }
    B0.w+=org.x;B1.w+=org.y;B2.w+=org.z;
  }
  // Rest-space silhouette shared by the coat and the shadow pass.
  vec3 sp(vec3 p){
    float st=max(fract(iA.x)-.02,0.)*2.5;
    float torso=st*smoothstep(.25,.43,p.y);
    if(torso>0.){
      float shoulder=1.-smoothstep(.05,.21,abs(p.z-.235));
      float waist=1.-smoothstep(.025,.20,abs(p.z+.055));
      float hip=1.-smoothstep(.055,.19,abs(p.z+.325));
      p.x*=1.+torso*(.14*shoulder-.15*waist+.13*hip);
      p.y+=torso*smoothstep(0.,.3,p.z)*(1.-smoothstep(.46,.55,p.z))*(1.-smoothstep(.46,.68,p.y))*.08;
    }
    return vec3(dot(B0.xyz,p)+B0.w,dot(B1.xyz,p)+B1.w,dot(B2.xyz,p)+B2.w);
  }
  vec3 sn(vec3 n){ return normalize(vec3(dot(B0.xyz, n), dot(B1.xyz, n), dot(B2.xyz, n))); }`
export function depthMaterial(bones: THREE.Texture) {
  const m = new THREE.MeshDepthMaterial(); m.onBeforeCompile = (s) => { s.uniforms.uBones = { value: bones }; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${SKIN}`).replace('#include <begin_vertex>', `skin(); vec3 transformed = sp(position);`) }; m.customProgramCacheKey = () => 'mk-depth'; return m
}
export function furMaterial(o: { bones: THREE.Texture; coat: THREE.Texture; furMax: number; h0: number[]; hs: number[]; a2c: boolean }) {
  const u = { uStr: { value: STR }, uBones: { value: o.bones }, uCoat: { value: o.coat }, uFurLen: { value: o.furMax }, uH0: { value: new THREE.Vector3(...(o.h0 as [number, number, number])) }, uHS: { value: new THREE.Vector3(...(o.hs as [number, number, number])) } }
  const mat = new THREE.MeshLambertMaterial({ side: THREE.FrontSide }); mat.alphaToCoverage = o.a2c; mat.blending = THREE.NoBlending
  patch(mat, {
    coatShadow: true, key: 'mk-fur' + (o.a2c ? 1 : 0), uniforms: u,
    vertHead: `${SKIN} attribute vec4 aPat, aFlow; uniform float uFurLen; attribute vec4 iTint,iLook,iMark; varying vec3 vRP, vRN, vFl; varying vec4 vPat; varying float vSh, vG, vSolid; flat varying vec4 vTint, vLook, vMark;`,
    vert: {
      beginnormal_vertex: `skin(); vec3 objectNormal = sn(normal);`,
      begin_vertex: `vec3 transformed; { float eye = step(.93, aFlow.w), sh = iA.y, L = aPat.w * uFurLen * (1. - eye), h = abs(sh), pf = iA.w; vSolid = sh < .001 ? 1. : 0.;
        int r = int(iA.x); vTint = (iTint-100.)*.01; vLook = (iLook-100.)*.01; vMark = (iMark-100.)*.01; vMark.w = iA.z;
        float cycle=mod(uTime+float(r)*1.783,3.15+.21*mod(float(r),6.));
        vMark.z=1.-smoothstep(.012,.104,abs(cycle-.14));
        vec3 fl = aFlow.xyz; float comb = (h * h * .85 + h * .30) * (1.7 - pf * .7);
        float gust = sin(uTime * 6.3 + position.z * 9. + position.y * 7. + iA.x) * .5 + sin(uTime * 10.7 + position.z * 17.) * .3;
        float standing=clamp((fract(iA.x)-.02)*2.5,0.,1.);
        vLook.z=standing;
        L*=1.-.68*standing*aPat.y;
        vec3 p = position + (normal * h * mix(.99, 1.37, pf - 1.) + fl * comb * (1. + gust * .12 * min(1., length(uWind.xz) * .12))) * L * (1. + (pf - 1.) * step(position.z, .62) * 1.1);
        if(eye>.5)p.y-=aFlow.y*.016*vMark.z; transformed = sp(p); vRP = position; vRN = normal; vFl = fl; vPat = aPat; vSh = h; vG = aFlow.w; }`,
    },
    fragHead: `uniform sampler2D uStr, uCoat; uniform vec3 uH0, uHS; varying vec3 vRP, vRN, vFl; varying vec4 vPat; varying float vSh, vG, vSolid; flat varying vec4 vTint, vLook, vMark; float gGloss, gEye, gFur;
      // 照片毛色：身體用側面投影，頭換成高解析的側臉與正臉
      vec3 coat(vec3 P, vec3 N, float px){
        float hd = P.y > .60 ? smoothstep(.485, .545, P.z) : 0.; vec3 c = vec3(0.);
        if (hd < .99) c = textureLod(uCoat, vec2(clamp((P.z * 800. + 990.) / 1774., .002, .998), clamp((815. - P.y * 800.) / 1774., .004, .497)), log2(px * 462. + 1e-6) - .4).rgb;
        if (hd > .01) { float fv = .5 + clamp((.95 - P.y) / .26, .006, .994) * .5, ff = smoothstep(.30, .72, N.z / (abs(N.x) + abs(N.z) + .001) + (abs(N.y) - .5) * .25) * smoothstep(.60, .68, P.z), l = log2(px * 1450. + 1e-6) - .4; vec3 h = vec3(0.);
          if (ff > .01) h += ff * textureLod(uCoat, vec2(clamp(.25 + P.x * 1.25, .003, .497), fv), l).rgb; if (ff < .99) h += (1. - ff) * textureLod(uCoat, vec2(clamp(.5 + (P.z - .46) / .88, .503, .997), fv), l).rgb;
          c = mix(c, h, hd); }
        return c; }`,
    frag: {
      map_fragment: `
        gEye = step(.93, vG); gGloss = gEye > .5 ? 1. : vG; gFur = vPat.w;
        if (vSolid < .5 && (gFur < .015 || gEye > .5)) discard;
        vec3 RP = vRP; if (RP.z > .47 && RP.y > .62) RP = uH0 + (RP - uH0) / uHS;
        if (vMark.x != 0. && RP.x * vMark.x > .116 && length(RP.yz - vec2(.846, .556)) < .021) discard;   // 耳朵上的缺角
        vec3 an = abs(vRN), q = vRP * 5.0, dx = dFdx(vRP), dy = dFdy(vRP), qx = dx * 5.0, qy = dy * 5.0; float px = sqrt(max(dot(dx, dx), dot(dy, dy)));
        bool mx = an.x > an.y && an.x > an.z, my = an.y > an.z; float lz = abs(vFl.z) > .62 ? 1. : 0.;
        vec2 str = mx ? mix(vec2(1., .36), vec2(.36, 1.), lz) : my ? vec2(.36, 1.) : vec2(1., .36), uv = (mx ? q.zy : my ? q.zx : q.xy) * str, gx = (mx ? qx.zy : my ? qx.zx : qx.xy) * str, gy = (mx ? qy.zy : my ? qy.zx : qy.xy) * str;
        float l1 = dot(gx, gx), l2 = dot(gy, gy), lod = .25 * log2((l1 + 1e-9) * (l2 + 1e-9)) + 7.5, lodk = clamp((.5 * log2(max(l1, l2) + 1e-9) + 8.3) * .46, 0., 1.);
        vec2 st = textureLod(uStr, uv, lod).rg; st.g = mix(st.g, .5, lodk); vec4 nz = textureLod(uNoise, uv * .23, lod - 1.6);
        float tip = mix(st.r, st.r * .55 + .55, lodk), al = vSolid > .5 ? 1. : smoothstep(vSh - .02, vSh + .10, tip * (.78 + .42 * nz.r) * (1.-.42*vLook.z*vPat.y)); al *= vMark.w;
        #ifdef ALPHA_TO_COVERAGE
          if (al < .06) discard; diffuseColor.a = al;
        #else
          if (al < .45) discard; diffuseColor.a = 1.;
        #endif
        float n1 = nz.g - .5, n2 = nz.b - .5, bare = 1. - smoothstep(.0, .05, gFur); vec3 c;
        if (gEye > .5) { // 眼：深褐虹膜、橫橢圓瞳孔
          vec3 e = normalize(vFl);
          if(abs(e.y) > 1.01-vMark.z)discard;
          float r = length(e.xy); c = mix(vec3(.040, .018, .009) * (.5 + 1.2 * smoothstep(.10, .5, r)), vec3(.006), smoothstep(.36, .28, length(e.xy * vec2(.78, 1.12)))); c = mix(c, vec3(.012, .009, .007), smoothstep(.56, .70, r)); if (e.z < 0.) c = vec3(.012);
        } else {
          float mantle=smoothstep(.45,.69,RP.y)*(1.-smoothstep(.32,.50,RP.z));
          c = coat(RP + vec3(0., 0., mantle*(.018*n1+.014*n2-.18*abs(RP.x))), vRN, px); float l = dot(c, vec3(.3, .55, .15));
          bool face = RP.z > .50 && RP.y > .62; float ed = length(vec2(abs(RP.x), RP.y) - vec2(.066, .832)) + (1. - step(.64, RP.z)) * 9.;
          c = mix(c, c * vTint.rgb, face ? .55 : 1.); if (face) { c = mix(c, mix(c, vec3(.74, .69, .62), .5), clamp(vLook.y, 0., 1.) * smoothstep(.05, .2, l)); c *= 1. - .85 * smoothstep(.034 + .020 * vLook.x, .020 + .016 * vLook.x, ed) * step(.01, vLook.x); if (vMark.y > .01) { float sc = smoothstep(.0055, .002, abs(RP.x - .016 - (RP.y - .84) * .45)) * smoothstep(.80, .82, RP.y) * smoothstep(.885, .865, RP.y) * step(.72, RP.z); c = mix(c, vec3(.50, .30, .26), sc * vMark.y); } }
          // Uneven transverse bands follow the spine and fall away along the flanks.
          float back=smoothstep(.46,.66,RP.y)*smoothstep(-.61,-.36,RP.z)*(1.-smoothstep(.28,.51,RP.z));
          if(back>0.){
            float fleck=textureLod(uNoise,RP.xz*vec2(1.54,.72),max(0.,lod)).r-.5;
            float phase=39.*RP.z-9.*abs(RP.x)+1.3*sin(RP.z*9.+RP.x*3.)+n1*2.4+n2+fleck*2.6+vTint.r*3.;
            float band=.5+.5*cos(phase);
            vec3 guard=mix(vec3(.22,.119,.062),vec3(.49,.326,.185),clamp(.48+.63*fleck+.53*n1+.42*(st.g-.5),0.,1.));
            c=mix(c,guard*vTint.rgb,back*.65);
            c*=1.-back*(.18+.15*st.r)*band*(1.-smoothstep(.005,.017,px));
          }
          if(vPat.y>0.){
            vec3 bel = vec3(.61, .525, .403) * vTint.rgb * (.86 + .3 * nz.r) * mix(.62, 1., smoothstep(.0, .045, abs(RP.x) + n1 * .02)); bel=mix(bel,vec3(.45,.254,.17)*(.92+.16*st.g),vLook.z*(1.-smoothstep(.035,.155,abs(RP.x)+n1*.026))*(1.-.45*st.r));
            c = mix(c, bel, clamp(vPat.y, 0., 1.) * .88); }   // 腹部：灰白稀毛、中線透出深色皮膚
          c = mix(c, vec3(.011, .009, .008), clamp(vPat.x, 0., 1.) * (1. - bare)); if (RP.y < .60 && RP.z < -.55) c = mix(c, vec3(.010,.008,.006), (.93+.07*vTint.w)*(1.-smoothstep(-1.21,-.89+vTint.w*.23,RP.z)));
          if(face){
            float ear=length((RP.yz-vec2(.837,.553))*vec2(.88,1.));
            c=mix(c,vec3(.070,.033,.021),smoothstep(.095,.139,abs(RP.x))*(1.-smoothstep(.035,.068,ear))*.78);
            c=mix(c,vec3(.016,.011,.008),.88*(1.-smoothstep(.019,.055,ed+.006*n1)));
            gGloss=max(gGloss,smoothstep(.826,.856,RP.z)*(1.-smoothstep(.016,.045,abs(RP.x)))*.86);
          }
          if (RP.z > .47 && RP.y > .62) c = mix(c, vec3(.52, .44, .34) * (.85 + .3 * nz.r), smoothstep(.735, .700, RP.y) * smoothstep(-.05, -.5, vRN.y));
          if (RP.y < .24 && RP.z > -.55) c *= mix(vec3(1.), vec3(.80, .71, .58), smoothstep(.24, .12, RP.y) * smoothstep(.12, .32, l));   // 腳掌：沙色，不要白襪子
          c *= .84 + .32 * st.g; if (vSolid > .5) c *= mix(1., mix(.56 + .74 * st.r, .93 + .14 * nz.g, lodk), 1. - bare);   // 毛殼少的時候底層自己也要看得出一束一束的毛
          c = mix(c, vPat.z > .9 ? vec3(.24, .07, .06) : (vPat.y > .9 ? vec3(.80, .74, .60) : (RP.y < .06 && vG > .3 ? vec3(.055, .045, .040) : RP.z > .83 ? c * .42 + .006 : vec3(.026, .021, .019))), bare * step(.02, vG + bare * .02) * (gFur < .02 ? 1. : bare));
        }
        if(RP.y<.062&&vG>.3&&bare>.5){c=vec3(.055,.033,.019);gGloss=.63;}
        float ao = mix(mix(.46, 1.10, pow(vSh, .75)), .95, bare); ao = mix(ao, mix(.70, 1.04, vSh), max(lodk * .7, vSh * vSolid)); if (gEye > .5) ao = 1.;
        diffuseColor.rgb = c * ao;`,
      lights_fragment_begin: `
        { // 太陽與天光，加上毛髮高光與逆光透光（毛皮邊緣會被夕陽照亮）
          normal=normalize(normal+vec3(st.g-.5,n1,0.)*.18*(1.-bare));
          vec3 Vd = normalize(vViewPosition), Ld = directionalLights[0].direction, sun = SUN, dif = diffuseColor.rgb * 1., base = dif + .020, wn = (vec4(normal, 0.) * viewMatrix).xyz; float nl = dot(normal, Ld), fc = max(dot(normal, Vd), 0.), fk = (1. - gEye) * smoothstep(.02, .12, gFur); float shade = nl<=0.&&fk==0.?1.:sunSh(); vec3 Hh = normalize(Ld + Vd), lit = sun * base * (RECIPROCAL_PI * max(nl, 0.) * shade), amb = base * skyAmb(wn);
          float rim = pow(1. - fc, 2.6), bk = max(dot(-Vd, Ld), 0.), back = bk * bk * (1.92-.65*uSunDir.y) + .13;
          lit += sun * (dif * .55 + .06) * (rim * back * fk * smoothstep(.2, .9, vSh + .1) * mix(.25, 1., shade));
          float hm = dot(uHor, vec3(.33)), sky = hm + dot(uSunCol, vec3(.33)) * .10;
          if (vLook.w > .01 && gEye<.5) { // 主角補光：從鏡頭這邊來的柔光把臉和暗毛的細節撐出來，再用天光描一圈邊
            amb += (dif * mix(1.1, .26, smoothstep(.10, .45, sky)) + .008) * (mix(uHor, vec3(1., .93, .84) * hm, .55) + mix(.20, .05, smoothstep(.08, .40, sky))) * ((.35 + .65 * fc) * vLook.w);
            float ri = 1. - fc; lit += mix(uHor, uSunCol, .45) * (sky * ri * ri * ri * (.30 + .70 * clamp(vRN.y * .6 + .5, 0., 1.)) * fk * vLook.w * smoothstep(.25, .95, vSh + .1) * .62);
          }
          if (fk > .01 && vSh>0. && nl>-.3) { vec3 T = normalize((viewMatrix * vec4(vFl, 0.)).xyz); float th = dot(T, Hh); lit += sun * (pow(max(0., 1. - th * th), 21.) * .035 * max(nl + .3, 0.) * fk * vSh * shade); }
          if (gGloss > .4) { // 眼睛、鼻頭、蹄：濕亮的反光
            float e = gEye > .5 ? 420. : 96., f = .04 + .5 * pow(1. - fc, 5.); vec3 r = reflect(-Vd, normal), rw = (vec4(r, 0.) * viewMatrix).xyz; lit += sun * (pow(max(dot(normal, Hh), 0.), e) * (gEye > .5 ? 4. : .62) * shade * step(0., nl)); amb += reflection(rw,gEye>.5?.045:.17)*(f*uEnvI);
            if(gEye>.5)lit+=vec3(2.1,1.95,1.72)*(1.-vMark.z)*(1.-smoothstep(.065,.192,length(normalize(vFl).xy-vec2(-.21,.28))));
          }else if(fk>0.)amb+=reflection((vec4(reflect(-Vd,normal),0.)*viewMatrix).xyz,.82)*(.016+.052*rim)*fk;
          reflectedLight.directDiffuse = lit; reflectedLight.indirectDiffuse = amb;
        }`,
    },
  }); return mat
}
