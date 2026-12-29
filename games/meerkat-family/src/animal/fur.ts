import * as THREE from 'three'
import { patch, U } from '../render/shared'
import { breathe } from '../render/breathe'
import { hyp } from '../core/num'

/** 毛束貼圖：R 毛尖高度（每束一個錐形）、G 束的明暗、B 成簇起伏 */
function strand() {
  const N = 256, C = 52, H = new Float32Array(N * N), T = new Float32Array(N * N); let s = 11; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
  const cells = Array.from({ length: C * C }, () => ({ x: rnd(), y: rnd(), h: .35 + .65 * Math.pow(rnd(), .7), t: rnd() }))
  const row = (y: number) => { for (let x = 0; x < N; x++) {
    const u = x / N * C, v = y / N * C, i = Math.floor(u), j = Math.floor(v); let best = 0, tone = .5
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const c = cells[((j + b + C) % C) * C + (i + a + C) % C]; const d = hyp(u - i - a - c.x, v - j - b - c.y); const h = c.h * Math.max(0, 1 - Math.pow(d / .98, 1.6)); if (h > best) { best = h; tone = c.t }
    }
    H[y * N + x] = best; T[y * N + x] = tone
  } }
  const done = () => { const d = new Uint8Array(N * N * 4); for (let i = 0; i < N * N; i++) { d[i * 4] = Math.min(255, H[i] * 285); d[i * 4 + 1] = T[i] * 255; d[i * 4 + 3] = 255 }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t }
  return { N, row, done }
}
let STR: THREE.DataTexture
const strandTex = () => { const s = strand(); for (let y = 0; y < s.N; y++) s.row(y); return s.done() }
/** 載入時先分段做好毛束貼圖；一口氣做完在慢手機上要 75 毫秒 */
export async function prepFur() { if (STR) return; const s = strand(); for (let y = 0; y < s.N; y++) { s.row(y); await breathe(12) } STR ||= s.done() }

/** 個體特徵：tint 整身色調、tail 尾巴多黑（0–1）、notch 耳朵缺角（-1 右 1 左 0 沒有）、mask 眼圈多大（0–1.5）、pale 臉多白、scar 鼻上舊疤 */
export type Look = { tint?: [number, number, number]; tail?: number; notch?: number; mask?: number; pale?: number; scar?: number }
/** 骨架與外觀都從貼圖讀：iA＝(第幾列, 殼高, 淡出, 毛蓬 1–2)。成體與小狐獴各一份材質（頭形不同），程式共用。 */
const SKIN = `attribute vec4 iA, aJ, aW; uniform highp sampler2D uBones;
  vec4 B0, B1, B2; void skin(){ int r = int(iA.x); B0 = B1 = B2 = vec4(0.); for (int i = 0; i < 4; i++) { float w = aW[i]; if (w < .002) continue; int j = int(aJ[i] + .5) * 3; B0 += w * texelFetch(uBones, ivec2(j, r), 0); B1 += w * texelFetch(uBones, ivec2(j + 1, r), 0); B2 += w * texelFetch(uBones, ivec2(j + 2, r), 0); } }
  // 站立修形：立起來時把胸骨與肩頭收平，胸口才是一條順的斜線（iA.x 的小數＝站立程度 ×.4）
  vec3 sp(vec3 p){ float st = max(fract(iA.x) - .02, 0.) * 2.5, g = smoothstep(.16, .40, p.z) * smoothstep(.55, .46, p.z - max(p.y - .62, 0.)) * smoothstep(.27, .39, p.y); p.x *= 1. - st * .20 * smoothstep(.24, .42, p.z) * smoothstep(.72, .60, p.y) * smoothstep(.36, .46, p.y); p.z -= st * g * smoothstep(.82, .62, p.y) * -.02; p.y += st * smoothstep(0., .3, p.z) * smoothstep(.55, .46, p.z - max(p.y - .62, 0.)) * smoothstep(.27, .39, p.y) * smoothstep(.68, .46, p.y) * .08; return vec3(dot(B0.xyz, p) + B0.w, dot(B1.xyz, p) + B1.w, dot(B2.xyz, p) + B2.w); } vec3 sn(vec3 n){ return normalize(vec3(dot(B0.xyz, n), dot(B1.xyz, n), dot(B2.xyz, n))); }`
export function depthMaterial(bones: THREE.Texture) {
  const m = new THREE.MeshDepthMaterial(); m.onBeforeCompile = (s) => { s.uniforms.uBones = { value: bones }; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${SKIN}`).replace('#include <begin_vertex>', `skin(); vec3 transformed = sp(position);`) }; m.customProgramCacheKey = () => 'mk-depth'; return m
}
export function furMaterial(o: { bones: THREE.Texture; look: THREE.Texture; coat: THREE.Texture; furMax: number; h0: number[]; hs: number[]; a2c: boolean }) {
  STR ||= strandTex()
  const u = { uStr: { value: STR }, uBones: { value: o.bones }, uLook: { value: o.look }, uCoat: { value: o.coat }, uFurLen: { value: o.furMax }, uH0: { value: new THREE.Vector3(...(o.h0 as [number, number, number])) }, uHS: { value: new THREE.Vector3(...(o.hs as [number, number, number])) } }
  const mat = new THREE.MeshLambertMaterial({ side: THREE.FrontSide }); mat.alphaToCoverage = o.a2c; mat.blending = THREE.NoBlending
  patch(mat, {
    key: 'mk-fur' + (o.a2c ? 1 : 0), uniforms: u,
    vertHead: `${SKIN} attribute vec4 aPat, aFlow; uniform float uFurLen; uniform sampler2D uLook; varying vec3 vRP, vRN, vFl; varying vec4 vPat; varying float vSh, vG, vSolid; flat varying vec4 vTint, vLook, vMark;`,
    vert: {
      beginnormal_vertex: `skin(); vec3 objectNormal = sn(normal);`,
      begin_vertex: `vec3 transformed; { float eye = step(.93, aFlow.w), sh = iA.y, L = aPat.w * uFurLen * (1. - eye), h = abs(sh), pf = iA.w; vSolid = sh < .001 ? 1. : 0.;
        int r = int(iA.x); vTint = texelFetch(uLook, ivec2(0, r), 0); vLook = texelFetch(uLook, ivec2(1, r), 0); vMark = texelFetch(uLook, ivec2(2, r), 0); vMark.w = iA.z;
        vec3 fl = aFlow.xyz; float comb = (h * h * .85 + h * .30) * (1.7 - pf * .7);
        float gust = sin(uTime * 6.3 + position.z * 9. + position.y * 7. + iA.x) * .5 + sin(uTime * 10.7 + position.z * 17.) * .3;
        vec3 p = position + (normal * h * mix(.62, 1.25, pf - 1.) + fl * comb * (1. + gust * .12 * min(1., length(uWind.xz) * .12))) * L * (1. + (pf - 1.) * step(position.z, .62) * 1.1);
        transformed = sp(p); vRP = position; vRN = normal; vFl = fl; vPat = aPat; vSh = h; vG = aFlow.w; }`,
    },
    fragHead: `uniform sampler2D uStr, uCoat; uniform vec3 uH0, uHS; varying vec3 vRP, vRN, vFl; varying vec4 vPat; varying float vSh, vG, vSolid; flat varying vec4 vTint, vLook, vMark; float gGloss, gEye, gFur;
      // 照片毛色：身體用側面投影，頭換成高解析的側臉與正臉
      vec3 coat(vec3 P, vec3 N, float px){
        float hd = P.y > .60 ? smoothstep(.485, .545, P.z) : 0.; vec3 c = vec3(0.);
        if (hd < .99) c = textureLod(uCoat, vec2(clamp((P.z * 800. + 990.) / 1774., .002, .998), clamp((815. - P.y * 800.) / 1774., .004, .497)), log2(px * 462. + 1e-6) - .4).rgb;
        if (hd > .01) { vec2 q = clamp(vec2(.95 - P.y, 0.) / .26, 0., 1.); float fv = .5 + clamp((.95 - P.y) / .26, .006, .994) * .5, ff = smoothstep(.30, .72, N.z / (abs(N.x) + abs(N.z) + .001) + (abs(N.y) - .5) * .25) * smoothstep(.60, .68, P.z), l = log2(px * 1450. + 1e-6) - .4; vec3 h = vec3(0.);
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
        float tip = mix(st.r, st.r * .55 + .55, lodk), al = vSolid > .5 ? 1. : smoothstep(vSh - .02, vSh + .10, tip * (.80 + .35 * nz.r)); al *= vMark.w;
        #ifdef ALPHA_TO_COVERAGE
          if (al < .06) discard; diffuseColor.a = al;
        #else
          if (al < .45) discard; diffuseColor.a = 1.;
        #endif
        float n1 = nz.g - .5, n2 = nz.b - .5, bare = 1. - smoothstep(.0, .05, gFur); vec3 c;
        if (gEye > .5) { // 眼：深褐虹膜、橫橢圓瞳孔
          vec3 e = normalize(vFl); float r = length(e.xy); c = mix(vec3(.040, .018, .009) * (.5 + 1.2 * smoothstep(.10, .5, r)), vec3(.006), smoothstep(.36, .28, length(e.xy * vec2(.78, 1.12)))); c = mix(c, vec3(.012, .009, .007), smoothstep(.56, .70, r)); if (e.z < 0.) c = vec3(.012);
        } else {
          c = coat(RP + vec3(0., 0., 0.), vRN, px); float l = dot(c, vec3(.3, .55, .15));
          bool face = RP.z > .50 && RP.y > .62; float ed = length(vec2(abs(RP.x), RP.y) - vec2(.066, .832)) + (1. - step(.64, RP.z)) * 9.;
          c = mix(c, c * vTint.rgb, face ? .55 : 1.); if (face) { c = mix(c, mix(c, vec3(.74, .69, .62), .5), clamp(vLook.y, 0., 1.) * smoothstep(.05, .2, l)); c *= 1. - .85 * smoothstep(.034 + .020 * vLook.x, .020 + .016 * vLook.x, ed) * step(.01, vLook.x); if (vMark.y > .01) { float sc = smoothstep(.0055, .002, abs(RP.x - .016 - (RP.y - .84) * .45)) * smoothstep(.80, .82, RP.y) * smoothstep(.885, .865, RP.y) * step(.72, RP.z); c = mix(c, vec3(.50, .30, .26), sc * vMark.y); } }
          vec3 bel = vec3(.50, .415, .31) * vTint.rgb * (.86 + .3 * nz.r) * mix(.62, 1., smoothstep(.0, .045, abs(RP.x) + n1 * .02)); c = mix(c, bel, clamp(vPat.y, 0., 1.) * .88);   // 腹部：灰白稀毛、中線透出深色皮膚
          c = mix(c, vec3(.011, .009, .008), clamp(vPat.x, 0., 1.) * (1. - bare)); if (RP.y < .60 && RP.z < -.55 && vTint.w > .01) c = mix(c, vec3(.045, .030, .022), vTint.w * smoothstep(-.52, -.80, RP.z));
          if (RP.z > .47 && RP.y > .62) c = mix(c, vec3(.52, .44, .34) * (.85 + .3 * nz.r), smoothstep(.735, .700, RP.y) * smoothstep(-.05, -.5, vRN.y));
          if (RP.y < .24 && RP.z > -.55) c *= mix(vec3(1.), vec3(.80, .71, .58), smoothstep(.24, .12, RP.y) * smoothstep(.12, .32, l));   // 腳掌：沙色，不要白襪子
          c *= .84 + .32 * st.g; if (vSolid > .5) c *= mix(1., mix(.56 + .74 * st.r, .93 + .14 * nz.g, lodk), 1. - bare);   // 毛殼少的時候底層自己也要看得出一束一束的毛
          c = mix(c, vPat.z > .9 ? vec3(.24, .07, .06) : (vPat.y > .9 ? vec3(.80, .74, .60) : (RP.y < .06 && vG > .3 ? vec3(.055, .045, .040) : RP.z > .83 ? c * .42 + .006 : vec3(.026, .021, .019))), bare * step(.02, vG + bare * .02) * (gFur < .02 ? 1. : bare));
        }
        float ao = mix(mix(.46, 1.10, pow(vSh, .75)), .95, bare); ao = mix(ao, mix(.70, 1.04, vSh), max(lodk * .7, vSh * vSolid)); if (gEye > .5) ao = 1.;
        diffuseColor.rgb = c * ao;`,
      lights_fragment_begin: `
        { // 太陽與天光，加上毛髮高光與逆光透光（毛皮邊緣會被夕陽照亮）
          vec3 Vd = normalize(vViewPosition), Ld = directionalLights[0].direction, sun = SUN, dif = diffuseColor.rgb * 1., base = dif + .020, wn = (vec4(normal, 0.) * viewMatrix).xyz; float shade = sunSh1(), nl = dot(normal, Ld), fc = max(dot(normal, Vd), 0.), fk = (1. - gEye) * smoothstep(.02, .12, gFur); vec3 Hh = normalize(Ld + Vd), lit = sun * base * (RECIPROCAL_PI * max(nl, 0.) * shade), amb = base * skyAmb(wn);
          float rim = pow(1. - fc, 2.6), bk = max(dot(-Vd, Ld), 0.), back = bk * bk * .9 + .16;
          lit += sun * (dif * .55 + .06) * (rim * back * fk * smoothstep(.2, .9, vSh + .1) * mix(.25, 1., shade));
          float hm = dot(uHor, vec3(.33)), sky = hm + dot(uSunCol, vec3(.33)) * .10;
          if (vLook.w > .01) { // 主角補光：從鏡頭這邊來的柔光把臉和暗毛的細節撐出來，再用天光描一圈邊
            amb += (dif * mix(1.1, .26, smoothstep(.10, .45, sky)) + .008) * (mix(uHor, vec3(1., .93, .84) * hm, .55) + mix(.20, .05, smoothstep(.08, .40, sky))) * ((.35 + .65 * fc) * vLook.w * (1. - gEye) * (1. - 0. * .75));
            float ri = 1. - fc; lit += mix(uHor, uSunCol, .45) * (sky * ri * ri * ri * (.30 + .70 * clamp(vRN.y * .6 + .5, 0., 1.)) * fk * vLook.w * smoothstep(.25, .95, vSh + .1) * .62 * (1. - 0. * .7));
            amb *= 1. - 0. * vLook.w * .42; lit *= 1. - 0. * vLook.w * .3; }   // 暴風雪裡反過來：背景亮、狼深，剪影才清楚
          if (fk > .01) { vec3 T = normalize((viewMatrix * vec4(vFl, 0.)).xyz); float th = dot(T, Hh); lit += sun * (pow(max(0., 1. - th * th), 21.) * .035 * max(nl + .3, 0.) * fk * vSh * shade); }
          if (gGloss > .4) { // 眼睛、鼻頭、蹄：濕亮的反光
            float e = gEye > .5 ? 900. : 60., f = .04 + .5 * pow(1. - fc, 5.); vec3 r = reflect(-Vd, normal), rw = (vec4(r, 0.) * viewMatrix).xyz; lit += sun * (pow(max(dot(normal, Hh), 0.), e) * (gEye > .5 ? 6. : .35) * shade * step(0., nl)); amb += mix(hazeCol(rw), uZen, clamp(rw.y * 1.6, 0., 1.)) * (f * uEnvI * smoothstep(-.3, .2, rw.y)); }
          reflectedLight.directDiffuse = lit; reflectedLight.indirectDiffuse = amb;
        }`,
    },
  }); return mat
}
