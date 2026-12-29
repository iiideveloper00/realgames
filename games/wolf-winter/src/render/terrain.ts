import * as THREE from 'three'
import { patch, NDK } from './shared'
import { HTEX, NTEX, STEX, N, CELL, HALF, fbm } from './field'
import type { Trail } from './trail'

/** 雪地：一次 draw call 的巢狀網格（近處 15 cm 一格，往外每圈加倍），高度與雪痕都在 GPU 取樣。 */
const G = 64, BASE = .15
export const HB = /* glsl */ `
        vec3 hB(vec2 p){ vec2 u = clamp((p + ${HALF}.) / ${CELL}. - .5, 1., ${N}. - 2.01); vec2 i = floor(u + .5), a = u - i; vec3 wx = vec3(.5*(.5-a.x)*(.5-a.x), .75-a.x*a.x, .5*(.5+a.x)*(.5+a.x)), wz = vec3(.5*(.5-a.y)*(.5-a.y), .75-a.y*a.y, .5*(.5+a.y)*(.5+a.y));
          vec3 dx = vec3(a.x-.5, -2.*a.x, a.x+.5), dz = vec3(a.y-.5, -2.*a.y, a.y+.5); ivec2 c = ivec2(i); vec3 r = vec3(0.);
          for (int q = 0; q < 3; q++) { vec3 h = vec3(texelFetch(uH, c + ivec2(-1, q-1), 0).r, texelFetch(uH, c + ivec2(0, q-1), 0).r, texelFetch(uH, c + ivec2(1, q-1), 0).r); r += vec3(dot(h, wx) * wz[q], dot(h, dx) * wz[q] / ${CELL}., dot(h, wx) * dz[q] / ${CELL}.); } return r; }`
export const ROCK_LAYERS = /* glsl */ `vec3 rockH(vec3 p, float w, float lod){ vec2 a = w > .5 ? vec2(p.x + p.z * .35, p.y) : vec2(p.z - p.x * .35, p.y); vec4 n1 = nz(a * .047, lod - 2.2), n2 = nz(a * vec2(.19, .31), lod); float s = p.y * .30 + n1.r * 2.3 + n2.g * .28, f = fract(s), id = hash12(vec2(floor(s), 3.)); float lg = smoothstep(0., .16, f) * (1. - smoothstep(.62 + id * .3, 1., f)); vec4 n3 = nz(a * vec2(.8, 1.25), lod + 2.); return vec3(lg * .52 + n2.r * .42 - pow(n1.b, 9.) * .9 + n1.g * .5 + n3.r * .13, f, n2.g); }`
export const SKY_REFLECTION = /* glsl */ `vec3 skyRefl(vec3 r){ float up = max(r.y, 0.); vec3 c = mix(hazeCol(r), uZen, 1. - exp(-up * 4.2)); return c * uEnvI; }`
export const RIVER_RIPPLE = /* glsl */ `rip = (textureLod(uND, vec2(Q.x * .17, Q.y * .083), max(0., lw - 2.6)).rg - .5) * 1.1 + (textureLod(uND, Q * .47 + .3, max(0., lw - 1.1)).ba - .5) * .6`
export const SNOW_GRAIN = /* glsl */ `g = textureLod(uND, W * vec2(.105, .047), le + 4.3).ba * vec2(.055 * .105, .055 * .047) + textureLod(uND, W * vec2(.37, .22) + .3, le + 6.2).rg * vec2(.020 * .37, .020 * .22) + textureLod(uND, W * 1.7, le + 8.8).ba * (.0035 * 1.7) - vec2(.5) * vec2(.055 * .105 + .020 * .37 + .0035 * 1.7, .055 * .047 + .020 * .22 + .0035 * 1.7)`
export class Terrain {
  mesh: THREE.Mesh; mountains: THREE.Mesh; uIce = { uCrack: { value: new THREE.Vector4(0, 0, 0, 0) }, uHoles: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 0, 0)) } }
  constructor(scene: THREE.Scene, trail: Trail, levels = 8) {
    const P: number[] = [], I: number[] = []
    for (let l = 0; l < levels; l++) {
      const o = P.length / 3; for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) P.push(i - G / 2, l, j - G / 2)
      for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
        if (l > 0 && i >= G / 4 + 1 && i < G * 3 / 4 - 1 && j >= G / 4 + 1 && j < G * 3 / 4 - 1) continue      // 內圈挖空（留一格重疊）
        const a = o + j * (G + 1) + i, b = a + 1, c = a + G + 1, d = c + 1; if ((i + j) & 1) I.push(a, c, b, b, c, d); else I.push(a, c, d, a, d, b)
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6)
    const mat = new THREE.MeshLambertMaterial()
    patch(mat, {
      key: 'snow', uniforms: { ...trail.uni, ...this.uIce, uH: { value: HTEX }, uHN: { value: NTEX }, uSplat: { value: STEX } },
      vertHead: `uniform sampler2D uH, uTrail, uSplat; uniform vec4 uTrailC; varying vec3 vN; ${HB}`,
      vert: {
        beginnormal_vertex: `float cell = ${BASE} * exp2(position.y); vec2 org = floor(uFocus.xz / (cell * 2.) + .5) * cell * 2.; vec2 gp = position.xz;
          { // 靠外緣漸變到下一圈的格點，接縫不裂
            vec2 e = abs(gp) / ${G / 2}.; float m = clamp((max(e.x, e.y) - .80) / .17, 0., 1.); vec2 odd = fract(gp * .5) * 2.; gp -= odd * m * sign(gp + .001) * 1.; }
          vec2 wxz = org + gp * cell; vec3 hh = hB(wxz); vec3 objectNormal = normalize(vec3(-hh.y, 1., -hh.z)); vN = objectNormal;`,
        begin_vertex: `vec3 transformed = vec3(wxz.x, hh.x, wxz.y);
          { vec2 tuv = (wxz - uTrailC.xy) * uTrailC.z + .5; vec2 b = abs(tuv - .5); if (position.y < 4. && max(b.x, b.y) < .49) { vec4 t = textureLod(uTrail, tuv, max(0., log2(cell * uTrailC.z / uTrailC.w) + .6)); transformed.y += -t.r * (uSite.x == 2. ? .11 : .5) + t.g * .05 * (1. - smoothstep(.05, .35, t.r)); }
            if(uSite.x==3.){
              vec2 wind=wxz*vec2(.017,.079)+wxz.yx*vec2(.004,-.021);
              float bank=textureLod(uNoise,wind,0.).r;
              transformed.y+=.22*smoothstep(.39,.84,bank)*smoothstep(1.5,6.,length(wxz-uFocus.xz));
            }
            float rv = textureLod(uSplat, wxz / ${HALF * 2}. + .5, 0.).a; if (rv > .50) { float wd = textureLod(uNoise, wxz * .021, 0.).r - .5, w2 = textureLod(uNoise, wxz * vec2(.11, .05), 0.).g - .5; transformed.y += (wd * .10 + w2 * .035) * smoothstep(.50, .62, rv); } else { transformed.y -= uThaw.y * .30 * smoothstep(.50, .44, rv); if (uWave.y > 0.) { float q = wxz.y - uWave.x + sin(wxz.x * .7) * .8; transformed.y += uWave.y * smoothstep(.50, .44, rv) * (exp(-q * q * .10) + .45 * smoothstep(0., 2., q) * exp(-max(q, 0.) * .06) * (.6 + .4 * sin(q * 1.7 + wxz.x))); } } }`,
      },
      // 只在用得到的地方才算：冰面、露岩、雪痕、閃點各自用 if 包起來，貼圖層級自己給（條件裡面自動算的層級會讓整段都得執行）
      fragHead: `uniform sampler2D uTrail, uSplat, uHN; uniform vec4 uTrailC, uCrack; uniform vec4 uHoles[6]; varying vec3 vN; float gIce, gWater, gRock, gBare, gRough, gDip, gMelt, gFoam; vec2 gRip; vec3 gWN;
        vec4 nz(vec2 p, float l){ return textureLod(uNoise, p, l); }
        // 岩壁：水平岩層的窄台＋裂縫；兩個方向的投影用細抖動接起來，不會拉絲
        ${ROCK_LAYERS}
        // 冰上倒映的天空：和畫出來的天空同一套顏色，不必取樣環境貼圖
        ${SKY_REFLECTION}`,
      frag: {
        map_fragment: `
          vec2 W = vWP.xz; vec3 toC = vWP - cameraPosition; float dist = length(toC); vec3 dpx = dFdx(vWP), dpy = dFdy(vWP); float lw = .25 * log2((dot(dpx.xz, dpx.xz) + 1e-9) * (dot(dpy.xz, dpy.xz) + 1e-9)) + 8.;   // 一個像素蓋住幾公尺（log2），再乘上雜訊貼圖的 256 格
          vec4 sp = texture2D(uSplat, W / ${HALF * 2}. + .5); float n0 = texture2D(uNoise, W * .031).r, n1 = texture2D(uNoise, W * .21).g; gWN = normalize(vN);
          float edge = (sp.a - .5) * 24. + (n1 - .5) * 1.6 + (n0 - .5) * 1.2; gIce = 1. - smoothstep(-.6, .5, edge); gWater = 0.; gRough = .82; gBare = 0.; gFoam = 0.; gRip = vec2(0.); float blown = 0.; vec3 ice = vec3(0.);
          if (gIce > .003) { // 冰面：被風吹開的黑冰與雪斑
            float thin = sp.b; blown = smoothstep(.44, .60, nz(W * vec2(.052, .030), lw - 4.7).r * .72 + nz(W * vec2(.31, .19), lw - 2.1).g * .28 + smoothstep(-5., -.5, edge) * .35 - thin * .75);
            vec2 cw = W * .16 + (nz(W * .07, lw - 3.8).rg - .5) * .7; float cr = pow(nz(cw, lw - 2.6).b, 24.) + pow(nz(cw * 2.7 + .4, lw - 1.2).b, 30.) * .5, bub = smoothstep(.70, .82, nz(W * .9, lw - .2).r) * .10;
            ice = mix(vec3(.050, .105, .135), vec3(.012, .030, .045), smoothstep(.1, .8, thin)); ice = mix(ice, vec3(.42, .55, .62), clamp(cr * 1.5 + bub, 0., .75) * (1. - thin * .55)); ice += vec3(.03, .06, .07) * n0;
            if (uCrack.z > .01) { float d = length(W - uCrack.xy), a = atan(W.y - uCrack.y, W.x - uCrack.x), rr = uCrack.z * 2.6, sp1 = abs(fract(a * 1.432 + nz(W * .5, 0.).r * .5) - .5), ln = smoothstep(.055 / max(d, .25), .0, abs(sp1 - .25)) + smoothstep(.05, .0, abs(fract(d * 1.1 + n1 * .8) - .5)) * step(.3, nz(W * .3, 0.).r); ice = mix(ice, vec3(.85, .93, .97), clamp(ln, 0., 1.) * smoothstep(rr, rr * .4, d)); }
            for (int i = 0; i < 6; i++) { vec4 h = uHoles[i]; if (h.z <= 0.) continue; float d = length(W - h.xy) + (nz(W * .35 + h.xy, 0.).r - .5) * 1.1; float k = smoothstep(h.z + .06, h.z - .06, d); gWater = max(gWater, k); blown = max(blown, smoothstep(h.z + .5, h.z + .1, d) * .9 * (1. - k)); }
            float foam = 0.; vec2 rip = vec2(0.); if (uThaw.y > .001) { // 河開了：從河心往兩岸化開，水往下游（-z）流，急的地方起白沫
              float op = smoothstep(-.03, .05, uThaw.y * 1.12 - .06 - nz(W * .12, lw - 3.).r * .42 - smoothstep(-3.4, -.3, edge) * .45 * (1. - uThaw.y)); vec2 Q = vec2(W.x - (62. * sin(W.y / 168.) + 27. * sin(W.y / 73. + 1.)), W.y + uFlow.x);
              float sh0 = smoothstep(-2.6, -.2, edge); foam = smoothstep(.60 - uFlow.y * .16, .80, nz(vec2(Q.x * .23, Q.y * .052), lw - 2.4).r * .62 + nz(vec2(Q.x * .61, Q.y * .27), lw - .9).g * .42 + sh0 * .10) * (.35 + .65 * uFlow.y); if (uWave.y > 0.) { float q = W.y - uWave.x + sin(W.x * .7) * .8; foam = max(foam, uWave.y * (smoothstep(-3., 0., q) * exp(-max(q, 0.) * .22)) * smoothstep(.25, .6, n1 + .2)); } ${RIVER_RIPPLE};
              gWater = max(gWater, op); blown *= 1. - op; foam *= op; }
            ice = mix(ice, mix(vec3(.004, .012, .018), vec3(.016, .040, .040) + n0 * vec3(.010, .016, .012), min(1., uThaw.y * 3.)), gWater); ice = mix(ice, vec3(.60, .67, .70), foam * .85); gRip = rip; gFoam = foam; gRough = mix(mix(.16, .34, n1), .04, gWater); gBare = gIce * (1. - blown * (1. - gWater)); }
          float snowy = max(1. - gIce, blown * gIce * (1. - gWater));
          vec3 snow = vec3(.86, .885, .925) * (.94 + .08 * n0); snow = mix(snow, vec3(.70, .755, .84), sp.r * .55);     // 樹下較暗、帶藍
          float tr = 0.; vec2 tg = vec2(0.); { vec2 tuv = (W - uTrailC.xy) * uTrailC.z + .5, tb = abs(tuv - .5); float ti = 1. - smoothstep(.44, .49, max(tb.x, tb.y));
            if (ti > 0.) { float e = uTrailC.w * .75, l = max(0., lw - 8. + log2(uTrailC.z / uTrailC.w)); vec2 a = textureLod(uTrail, tuv + vec2(0., -e), l).rg, b = textureLod(uTrail, tuv + vec2(.866 * e, .5 * e), l).rg, c = textureLod(uTrail, tuv + vec2(-.866 * e, .5 * e), l).rg;   // 三個點就能定出這裡往哪邊斜
              vec3 h = vec3(a.x - a.y * .35, b.x - b.y * .35, c.x - c.y * .35); tr = (a.x + b.x + c.x) * .3333 * ti; tg = vec2((h.y - h.z) * 1.54, (h.y + h.z - 2. * h.x) * .889) * ti; } }
          gDip = tr; tg *= 1. - .62 * smoothstep(.25, .85, tr); snow = mix(snow, vec3(.52, .62, .78), clamp(tr * 1.05, 0., .55)); gMelt = 0.; vec2 gb = vec2(0.);
          if (uThaw.x > .001) { float left = snowLeft(W, sp.r, lw); if(uSite.x==2.){
                float thaw=smoothstep(.83,1.,uThaw.x);
                left=max(left,(1.-thaw)*smoothstep(.57,.69,n0*.62+n1*.29+sp.r*.26));
              }
              gMelt = 1. - left; if (left < .995) { // 雪化開的地面：乾草、新草、濕泥、樹下的苔
              vec2 Wr=mat2(.82,.57,-.57,.82)*W, F=W*.93+vec2(n0,n1)*.42;
              float m=nz(W*.047,lw-4.4).g, j=nz(Wr*.163,lw-2.6).r;
              float blade=.58*nz(F,lw-.1).r+.42*nz(Wr*vec2(2.9,1.15)+m,lw+1.5).g;
              float wet=(1.-smoothstep(.5,4.5,edge))*.7+left*.5;
              vec3 gr=mix(vec3(.24,.158,.071),vec3(.101,.176,.043),
                smoothstep(.15,.85,uThaw.z*.78+m*.66+j*.24-.4));
              gr=mix(gr,vec3(.058,.046,.027),smoothstep(.52,.84,j*.52+m*.22+wet*.39));
              gr=mix(gr,vec3(.064,.089,.039),sp.r*.73)*(.55+.91*blade)* (1.-wet*.28-tr*.32);
              if(uSite.x==2.){
                gr=mix(gr*vec3(1.38,1.19,1.09),vec3(.48,.286,.105),smoothstep(.53,.82,m*.62+j*.5)*blade);
                gr=mix(gr,vec3(.043,.026,.017),smoothstep(.03,.27,tr)*.91);
              }
              snow=mix(gr,snow,left);
              gb=(textureLod(uND,F,lw-.1).rg-.5)*.64+(textureLod(uND,Wr*.163,lw-2.6).rg-.5)*.66;
            } }
          
          if(uSite.x==3.){
            vec2 wind=W*vec2(.017,.079)+W.yx*vec2(.004,-.021);
            float bank=nz(wind,lw-3.7).r;
            vec2 dn=textureLod(uND,wind,lw-3.7).rg-.5;
            gWN=normalize(gWN-vec3(.16*dn.x-.19*dn.y,0.,dn.y*.72));
            snow*=.83+.26*bank+.06*n1;
          }
          if(uSite.x==1.){
            vec2 D=W-vec2(168.,318.);
            float b=-dot(D,uSite.yz),x=dot(D,vec2(uSite.z,-uSite.y))+.36;
            float nest=length(vec2(x*.6,(b-.42)*.87))+.26*(n1-.5);
            snow=mix(snow,vec3(.24,.132,.046)*(.49+n1),1.-smoothstep(.7,1.11,nest));
            snow*=1.-.93*smoothstep(2.5,5.35,b)*(1.-smoothstep(3.,5.,abs(x)));
          }
          gRock = 0.; vec3 rN = gWN;
          if (gWN.y < .95) { // 陡坡露岩：山腰以上、或谷壁
            vec2 q = textureLod(uHN, W / ${HALF * 2}. + .5, 0.).rg * 2. - 1.; vec3 wn1 = max(abs(W.x), abs(W.y)) < ${HALF - 2}. ? vec3(q.x, sqrt(max(.01, 1. - dot(q, q))), q.y) : gWN; float w = wn1.z * wn1.z / max(1e-4, wn1.x * wn1.x + wn1.z * wn1.z) + (ign(gl_FragCoord.xy) - .5) * .5, lod = log2(max(length(dpx), length(dpy)) * 256. * .31 + 1e-4); vec3 r0 = rockH(vWP, w, lod); 
              float st1 = nz(vec2(W.x + W.y * .4, vWP.y * 1.7) * .017, max(0., lod - 4.)).r, rk = smoothstep(.86, .66, wn1.y + (st1 - .5) * .40 + (r0.z - .5) * .20) * max(smoothstep(16., 34., vWP.y), smoothstep(.72, .56, wn1.y)); 
              float ledge = smoothstep(.80, .97, r0.y + (r0.z - .5) * .5) * smoothstep(.36, .60, nz((W + vWP.y * .7) * .043, max(0., lod - 2.)).g) * smoothstep(.10, .42, wn1.y + r0.z * .3); rk *= 1. - ledge * .92; gRock = rk;
              if (rk > .01) { rN = wn1; if (dist < 150.) { float hx = rockH(vWP + dpx, w, lod).x - r0.x, hy = rockH(vWP + dpy, w, lod).x - r0.x; vec3 R1 = cross(dpy, wn1), R2 = cross(wn1, dpx); float det = dot(dpx, R1); rN = normalize(abs(det) * wn1 - sign(det) * 1.15 * (hx * R1 + hy * R2)); }
                vec3 rc = mix(vec3(.105, .108, .122), vec3(.30, .285, .27), clamp(r0.x * .85 + (st1 - .5) * .8, 0., 1.)); rc = mix(rc, vec3(.23, .185, .15), smoothstep(.52, .70, st1) * .5); snow = mix(snow, rc, rk * .95); } }
          diffuseColor.rgb = mix(ice, snow, snowy); 
          { // 風吹出來的雪紋：直接拿斜率貼圖，越遠用越模糊的那一層
            float le = log2(.1 + dist * .012); vec2 g = vec2(0.); if (gMelt < .97) ${SNOW_GRAIN};
            g *= ${2 * NDK}. * (snowy * (1. - gMelt * .8) * 1.25 + .06); g -= tg * (.5 / (2. * uTrailC.w / uTrailC.z)) * snowy * 1.1; g += gb * gMelt * snowy; gWN = normalize(gWN + vec3(-g.x, 0., -g.y));
            if (gWater > .1) { vec2 r = uThaw.y > .001 ? gRip * (1.4 + uFlow.y) : nz(W * .6 + uTime * .03, 0.).rg - .5; gWN = normalize(vec3(r.x * .15, 1., r.y * .15)); } if (gRock > .01) gWN = normalize(mix(gWN, rN, gRock)); }`,
        normal_fragment_begin: '', normal_fragment_maps: '',
        lights_fragment_begin: `
          { vec3 V = -toC / dist, L = uSunDir, sun = SUN, dif = diffuseColor.rgb; float sh = sunSh(), nl = dot(gWN, L), spark = snowy * (1. - gRock) * (1. - gMelt); if (uHawk.w > .01) { vec2 q = W - uHawk.xy; float cs = cos(uHawk.z), sn = sin(uHawk.z); q = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs); float wing = smoothstep(.22, -.05, abs(q.y + abs(q.x) * .22) - .30 * (1. - abs(q.x) * .55)) * smoothstep(1.75, 1.45, abs(q.x)), body = smoothstep(.25, -.05, length(q * vec2(4.2, 1.15) - vec2(0., .1)) - .95); sh *= 1. - max(wing, body) * uHawk.w * .85; } vec3 H = normalize(L + V); float nh = max(dot(gWN, H), 0.), nv = max(dot(gWN, V), .02);
            // 雪的次表面散射：逆光面不死黑，帶冷藍
            float wrap = max(0., (nl + .45) / 1.45) - max(0., nl); vec3 lit = sun * dif * (RECIPROCAL_PI * max(nl, 0.) * sh + vec3(.22, .34, .55) * (wrap * spark * .55 * (.35 + .65 * sh)));
            // 粗糙的雪面逆著光也有一層薄薄的亮
            float vh = 1. - max(dot(V, H), 0.), v2 = vh * vh, fr = .04 + .96 * v2 * v2 * vh; { float a = .67, q = nh * nh * (a * a - 1.) + 1.; lit += sun * (a * a * RECIPROCAL_PI / (q * q) * .25 / max(mix(nv * max(nl, 0.), 1., .28), .1) * fr * max(nl, 0.) * sh * spark); }
            vec3 amb = skyAmb(gWN) * (dif + .02) * (1. - clamp(gDip * .42 + sp.r * .22, 0., .7));
            if (gBare > .003) { // 裸冰與水：倒映天空，太陽拉出一道亮
              float a = max(gRough * gRough, .004), q = nh * nh * (a * a - 1.) + 1., F = .04 + .96 * pow(1. - nv, 5.) * (1. - gRough * .7); F *= 1. - gFoam * .9; amb += skyRefl(reflect(-V, gWN)) * F * gBare; lit += sun * min(a * a * RECIPROCAL_PI / (q * q) * .25 / max(nv * max(nl, .05), .05), 60.) * fr * max(nl, 0.) * sh * gBare; }
            if (dist < 26. && spark > .1) { vec2 sc = W * 58., id = floor(sc); float r = hash12(id); if (r > .88) { // 細碎冰晶閃點
              vec3 fn = normalize(vec3(hash12(id + 7.1) - .5, 1.05, hash12(id + 3.7) - .5)); lit += sun * (pow(max(dot(fn, H), 0.), 900.) * smoothstep(.5, .1, length(fract(sc) - .5)) * 9. * spark * sh * smoothstep(26., 8., dist)); } }
            reflectedLight.directDiffuse = lit; reflectedLight.indirectDiffuse = amb; }`,
      },
    })
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; scene.add(this.mesh)
    this.mountains = this.makeMountains(); scene.add(this.mountains)
  }
  /** 遠山：環狀稜線網格，雪線依坡度露岩 */
  private makeMountains() {
    const A = 220, R = 13, P: number[] = [], C: number[] = [], I: number[] = []
    for (let r = 0; r < R; r++) for (let a = 0; a < A; a++) {
      const t = r / (R - 1), rad = 560 + t * 2100, th = a / A * Math.PI * 2, x = Math.cos(th) * rad, z = Math.sin(th) * rad
      const rg = (f: number, o: number) => { let s = 0, w = .5, q = f; for (let k = 0; k < 5; k++) { s += (1 - Math.abs(2 * fbm(x * q + o, z * q - o, 1) - 1)) * w; w *= .5; q *= 2.1 } return s }
      const env = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.08 + .04)), .9); const y = -30 + env * (120 + 640 * Math.pow(rg(1 / 900, 40), 2.1)) * (.62 + .5 * fbm(Math.cos(th) * 2 + 5, Math.sin(th) * 2 + 5, 2)); P.push(x, y, z); C.push(1, 1, 1)
    }
    for (let r = 0; r < R - 1; r++) for (let a = 0; a < A; a++) { const p = r * A + a, q = r * A + (a + 1) % A; I.push(p, q, p + A, q, q + A, p + A) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals()
    const m = patch(new THREE.MeshLambertMaterial(), { key: 'mount', noFog: true, frag: {
      map_fragment: `float mt = texture2D(uNoise, vWP.xz * .0021 + vWP.y * .0013).r, m2 = texture2D(uNoise, vec2(vWP.x + vWP.z, vWP.y * 2.2) * .0065).g; vec3 fnv = normalize(cross(dFdx(vWP), dFdy(vWP))); float slope = abs(fnv.y); float rock = smoothstep(.86, .60, slope + (m2 - .5) * .55 + (mt - .5) * .25); float forest = smoothstep(150., 60., vWP.y + mt * 80.) * smoothstep(.35, .6, m2 + .15);
        diffuseColor.rgb = mix(vec3(.80, .85, .93), vec3(.17, .18, .22), rock * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.06, .09, .10), forest * .8); { float lo = smoothstep(230., 90., vWP.y + mt * 90. + m2 * 40.) * uThaw.x; diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.10, .125, .055), vec3(.055, .085, .045), forest), lo * (1. - rock * .7)); }`,
      tonemapping_fragment: `{ vec3 rd = normalize(vWP - cameraPosition); float L = length(vWP - cameraPosition); float f = 1. - exp(-L * .00042 * (1. + uFog.x * 120.)); f = max(f, exp(-max(vWP.y, 0.) * .012) * .75); f = mix(f, 1., uFog.z); gl_FragColor.rgb = mix(gl_FragColor.rgb, hazeCol(rd), f); }\n#C\n gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);`,
    } }); m.side = THREE.DoubleSide
    const M = new THREE.Mesh(g, m); M.frustumCulled = false; return M
  }
}
