import * as THREE from 'three'
import { patch, U } from '../render/shared'
import { breathe } from '../render/field'

/** 毛束貼圖：R 毛尖高度（每束一個錐形）、G 束的明暗、B 成簇起伏 */
function strand() {
  const N = 256, C = 52, H = new Float32Array(N * N), T = new Float32Array(N * N); let s = 11; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
  const cells = Array.from({ length: C * C }, () => ({ x: rnd(), y: rnd(), h: .35 + .65 * Math.pow(rnd(), .7), t: rnd() }))
  const row = (y: number) => { for (let x = 0; x < N; x++) {
    const u = x / N * C, v = y / N * C, i = Math.floor(u), j = Math.floor(v); let best = 0, tone = .5
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const c = cells[((j + b + C) % C) * C + (i + a + C) % C]; const d = Math.hypot(u - i - a - c.x, v - j - b - c.y); const h = c.h * Math.max(0, 1 - Math.pow(d / .98, 1.6)); if (h > best) { best = h; tone = c.t }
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
export type Coat = { base: string; dark: string; light: string; tan: string; under: string; eye: string; darkAmt?: number; lightAmt?: number; furScale?: number; strand?: number }
export const COATS: Record<string, Coat> = {
  // 頭狼：灰棕、深色背鞍、淡色眉與吻
  alpha: { base: '#8d8172', dark: '#2b2724', light: '#cbbfa8', tan: '#9a7450', under: '#a99c87', eye: '#d79a2b' },
  white: { base: '#d6d0c2', dark: '#a39a8a', light: '#efeae0', tan: '#cdb893', under: '#d9d2c4', eye: '#c9a13b', darkAmt: .55 },
  black: { base: '#2f2c2b', dark: '#121113', light: '#6d655d', tan: '#40362f', under: '#46403b', eye: '#d8b53f', lightAmt: .55 },
  iron: { base: '#777673', dark: '#33343a', light: '#c9c8c4', tan: '#837565', under: '#92908c', eye: '#c98a35' },
  rust: { base: '#9b7a58', dark: '#3d2c22', light: '#dfcdb0', tan: '#ab7040', under: '#b2967a', eye: '#dcaa3a' },
  rival: { base: '#5c544c', dark: '#1d1a19', light: '#a59a8a', tan: '#6e5239', under: '#6f665b', eye: '#cfa32e' },
  pup: { base: '#7d6c5a', dark: '#3a3029', light: '#b9a78d', tan: '#8b6a48', under: '#8f7d68', eye: '#8fa3a8' },
  deer: { base: '#9a7c5b', dark: '#3e2d22', light: '#dcc7a0', tan: '#6e5540', under: '#8c755b', eye: '#1c120c', furScale: 1, strand: .8 },
  bear: { base: '#5d4029', dark: '#24170f', light: '#b08c5e', tan: '#7a5534', under: '#3b281b', eye: '#4a2a14', strand: .62 },
  hare: { base: '#dcdad4', dark: '#141112', light: '#f1efea', tan: '#b9a688', under: '#cfcac0', eye: '#2a1a0e', strand: 2.2 },
  musk: { base: '#3d2c21', dark: '#17100c', light: '#b39a76', tan: '#5f4530', under: '#2b1e17', eye: '#24150c', strand: .55 },
  // 後來加入的家人
  ash: { base: '#6a6157', dark: '#2a2624', light: '#b8ad9b', tan: '#8a6a4a', under: '#857b6c', eye: '#d6a63a' }, sand: { base: '#a8926f', dark: '#4a3a2b', light: '#e0d2b4', tan: '#b58a58', under: '#bba888', eye: '#d9a43a', darkAmt: .8 },
  mist: { base: '#8b8d92', dark: '#3c3e46', light: '#d3d4d6', tan: '#8d8378', under: '#a3a4a6', eye: '#b8b05a' }, night: { base: '#3b3a40', dark: '#17171c', light: '#7f7c7a', tan: '#4b4440', under: '#56545a', eye: '#e0bd4a', lightAmt: .7 },
}

const mats = new Map<string, THREE.MeshStandardMaterial>()
export type FurMat = { mat: THREE.MeshStandardMaterial; /** 變淡時用：先只寫深度、再上色，看不到體內和另一側的腿 */ soft: () => THREE.Material[]; dispose: () => void; u: Record<string, { value: any }> }
/** 每隻動物自己的 uniform（毛色、雪、濕），共用同一個編譯好的程式 */
export function furMaterial(c: Coat, a2c: boolean, furMax: number): FurMat {
  STR ||= strandTex(); const col = (s: string) => new THREE.Color(s)
  const u = {
    uStr: { value: STR }, uBase: { value: col(c.base) }, uDark: { value: col(c.dark) }, uLight: { value: col(c.light) }, uTan: { value: col(c.tan) }, uUnder: { value: col(c.under) }, uEye: { value: col(c.eye) },
    uAmt: { value: new THREE.Vector4(c.darkAmt ?? 1, c.lightAmt ?? 1, c.strand ?? 1, 0) }, uFurLen: { value: furMax * (c.furScale ?? 1) }, uSnow: { value: 0 }, uMark: { value: 0 }, uFoe: { value: 0 }, uNear: { value: 1 },
  }
  const make = (a2c: boolean) => {
  const mat = new THREE.MeshStandardMaterial({ roughness: .78, metalness: 0, side: THREE.FrontSide })
  mat.alphaToCoverage = a2c
  mat.blending = THREE.NoBlending; mat.blendSrc = THREE.SrcAlphaFactor; mat.blendDst = THREE.OneMinusSrcAlphaFactor; mat.blendSrcAlpha = THREE.OneFactor; mat.blendDstAlpha = THREE.OneMinusSrcAlphaFactor
  patch(mat, {
    key: 'fur' + (a2c ? 1 : 0), uniforms: u,
    vertHead: `attribute float shell; attribute vec4 aPat, aFlow; uniform float uFurLen; varying vec3 vRP, vRN, vFl; varying vec4 vPat; varying float vSh, vG;`,
    vert: {
      begin_vertex: `vec3 transformed = position; { float eye = step(.93, aFlow.w); float L = aPat.w * uFurLen * (1. - eye); float h = shell;
        vec3 fl = aFlow.xyz; float comb = h * h * .85 + h * .30;
        float gust = sin(uTime * 5.3 + position.z * 7. + position.y * 5.) * .5 + sin(uTime * 8.7 + position.z * 13.) * .3;
        transformed += (normal * h * .62 + fl * comb * (1. + gust * .10 * min(1., length(uWind.xz) * .12))) * L;
        vRP = position; vRN = normal; vFl = fl; vPat = aPat; vSh = h; vG = aFlow.w; }`,
    },
    fragHead: `uniform sampler2D uStr; uniform vec3 uBase, uDark, uLight, uTan, uUnder, uEye; uniform vec4 uAmt; uniform float uSnow, uMark, uFoe, uNear, uFurLen; varying vec3 vRP, vRN, vFl; varying vec4 vPat; varying float vSh, vG; float gGloss, gEye, gFur, gSoft;`,
    frag: {
      map_fragment: `
        float cdn = length(vWP - cameraPosition); gSoft = uNear * (uFurLen > .02 ? smoothstep(.55, 1.4, cdn) : 1.); if (gSoft < .02) discard;
        gEye = step(.93, vG); gGloss = gEye > .5 ? 1. : vG; gFur = vPat.w;
        if (vSh > .001 && (gFur < .015 || gEye > .5)) discard;
        // 取主軸平面投影；毛束本身是亂數，接縫看不出來
        vec3 an = abs(vRN); vec3 q = vRP * 5.2 * uAmt.z; vec2 uv = an.x > an.y && an.x > an.z ? q.zy : (an.y > an.z ? q.zx : q.xy);
        vec3 dx = dFdx(q), dy = dFdy(q); vec2 gx = an.x > an.y && an.x > an.z ? dx.zy : (an.y > an.z ? dx.zx : dx.xy), gy = an.x > an.y && an.x > an.z ? dy.zy : (an.y > an.z ? dy.zx : dy.xy);
        vec2 str = an.x > an.y && an.x > an.z ? vec2(abs(vFl.z) > .62 ? .42 : 1., abs(vFl.z) > .62 ? 1. : .42) : (an.y > an.z ? vec2(.42, 1.) : vec2(1., .42));   // 沿毛流拉長，分層之間才連成一根根毛
        uv *= str; gx *= str; gy *= str;
        vec4 st = textureGrad(uStr, uv, gx * .7, gy * .7);
        float lodk = clamp(log2(max(length(gx), length(gy)) * 256.) * .36, 0., 1.);    // 遠處毛束糊成平均值，改用較鈍的門檻避免變禿
        st.g = mix(st.g, .5, lodk);
        float tip = mix(st.r, st.r * .55 + .55, lodk);
        float al = vSh < .001 ? 1. : smoothstep(vSh - .02, vSh + .10, tip * (.80 + .35 * texture2D(uNoise, uv * .23).r));
        #ifdef ALPHA_TO_COVERAGE
          if (al < .06) discard; diffuseColor.a = al;
        #else
          if (al < .45) discard; diffuseColor.a = 1.;
        #endif
        float n1 = texture2D(uNoise, uv * .11).r - .5, n2 = texture2D(uNoise, uv * .47).g - .5;
        float dk = clamp(vPat.x * uAmt.x + n1 * .35 * step(.02, vPat.x) + (st.g - .5) * .35 * vPat.x, 0., 1.), lt = clamp(vPat.y * uAmt.y + n1 * .25 * vPat.y, 0., 1.);
        vec3 c = mix(uBase, uTan, clamp(vPat.z * .8 + n2 * .25, 0., 1.)); c = mix(c, uLight, lt);
        // 底絨淺、針毛尖深：狼毛的層次
        float band = smoothstep(.15, .75, vSh + (st.g - .5) * .35);
        vec3 grizz = mix(c, uUnder, .45 * (1. - band)); c = mix(grizz, uDark, dk * mix(.42, 1., band));
        c = mix(c, uDark * .8, .22 * step(.72, st.g) * band * (1. - lt)); c *= .82 + .36 * st.g;
        float bare = 1. - smoothstep(.0, .05, gFur);
        if (gEye > .5) {
          vec3 e = normalize(vFl); float r = length(e.xy); 
          c = mix(uEye * (.55 + .9 * smoothstep(.10, .42, r)) * (.8 + .4 * texture2D(uNoise, vec2(atan(e.y, e.x) * .8, r * .3)).r), vec3(.012), smoothstep(.245, .205, r)); c = mix(c, vec3(.02, .014, .010), smoothstep(.50, .62, r)); if (e.z < 0.) c = vec3(.02);
        } else c = mix(c, vPat.z > .9 ? vec3(.19, .055, .05) : (vPat.y > .9 ? vec3(.80, .74, .60) : (vPat.x > .5 ? vec3(.022, .020, .021) : uDark * 1.6)), bare * step(.02, vG + bare * .02) * (gFur < .02 ? 1. : bare));
        float ao = mix(mix(.34, 1.12, pow(vSh, .75)), .92, bare); ao = mix(ao, mix(.62, 1.05, vSh), lodk * .7);
        // 落雪：朝上的毛尖積白
        float sn = uSnow * smoothstep(.30, .85, vRN.y + n2 * .9 + n1 * .5) * smoothstep(.35, .8, vSh + .15) * (1. - bare);
        c = mix(c, vec3(.86, .90, .96), clamp(sn, 0., 1.)); 
        diffuseColor.rgb = c * ao;`,
      roughnessmap_fragment: `float roughnessFactor = mix(.80, .52, gGloss); if (gEye > .5) roughnessFactor = .07; else if (gGloss > .45) roughnessFactor = .30;`,
      lights_fragment_end: `#C
        { // 毛髮高光與逆光透光（毛皮邊緣會被夕陽照亮）
          vec3 Vd = normalize(vViewPosition); vec3 Ld = normalize((viewMatrix * vec4(uSunDir, 0.)).xyz); float shade = 1.;
          #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
            DirectionalLightShadow ds = directionalLightShadows[0]; shade = receiveShadow ? getShadow(directionalShadowMap[0], ds.shadowMapSize, ds.shadowIntensity, ds.shadowBias, ds.shadowRadius, vDirectionalShadowCoord[0]) : 1.;
          #endif
          float rim = pow(1. - max(dot(normal, Vd), 0.), 2.6); float back = pow(max(dot(-Vd, Ld), 0.), 2.) * .9 + .16;
          float fk = (1. - gEye) * smoothstep(.02, .12, gFur);
          reflectedLight.directDiffuse += directionalLights[0].color * (diffuseColor.rgb * .55 + .06) * rim * back * fk * smoothstep(.2, .9, vSh + .1) * mix(.25, 1., shade);
          // 主角補光：從鏡頭這邊來的柔光把臉和暗毛的細節撐出來，再用天光描一圈邊
          float amb = dot(uHor, vec3(.33)) + dot(uSunCol, vec3(.33)) * .10; float fc = max(dot(normal, Vd), 0.); vec3 warm = mix(uHor, vec3(1., .93, .84) * dot(uHor, vec3(.33)), .55);
          reflectedLight.indirectDiffuse += (diffuseColor.rgb * mix(1.1, .26, smoothstep(.10, .45, amb)) + .008) * (warm + mix(.20, .05, smoothstep(.08, .40, amb))) * (.35 + .65 * fc) * uAmt.w * (1. - gEye) * (1. - uFog.z * .75);
          reflectedLight.directDiffuse += mix(uHor, uSunCol, .45) * amb * pow(1. - fc, 3.2) * (.30 + .70 * clamp(vRN.y * .6 + .5, 0., 1.)) * fk * uAmt.w * smoothstep(.25, .95, vSh + .1) * .62 * (1. - uFog.z * .7);
          reflectedLight.indirectDiffuse *= 1. - uFog.z * uAmt.w * .42; reflectedLight.directDiffuse *= 1. - uFog.z * uAmt.w * .3;   // 暴風雪裡反過來：背景亮、狼深，剪影才清楚
          vec3 T = normalize((viewMatrix * vec4(vFl, 0.)).xyz); vec3 Hh = normalize(Ld + Vd); float th = dot(T, Hh);
          reflectedLight.directSpecular += directionalLights[0].color * pow(sqrt(max(0., 1. - th * th)), 42.) * .035 * max(dot(normal, Ld) + .3, 0.) * fk * vSh * shade;
        }`,
      opaque_fragment: `#C\n if (uMark > .001) gl_FragColor.rgb += vec3(1., .62, .25) * pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 2.) * uMark * .55;`,
      // 對手：在霧之後再壓深身體、描一圈暖邊，風雪裡也看得到輪廓
      tonemapping_fragment: `if (uFoe > .001) { float rf = pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 1.7); gl_FragColor.rgb = mix(gl_FragColor.rgb, diffuseColor.rgb * .55, uFoe * .55) + vec3(1., .46, .16) * rf * uFoe * .62 * smoothstep(.1, .8, vSh + .15); }`,
      dithering_fragment: `#C
 #ifndef ALPHA_TO_COVERAGE
 gl_FragColor.a = gSoft;
 #endif`,
    },
  }); return mat }
  let two: THREE.Material[] | null = null; const soft = () => { if (!two) { const d = make(false), q = make(false); d.colorWrite = false; q.blending = THREE.CustomBlending; two = [d, q] } return two }
  const mat = make(a2c); return { mat, u, soft, dispose: () => { mat.dispose(); two?.forEach((m) => m.dispose()) } }
}
