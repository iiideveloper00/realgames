import * as THREE from 'three'
import { patch, U } from './shared'
import { HTEX, STEX, N, CELL, HALF, fbm } from './field'
import type { Trail } from './trail'

/** 雪地：一次 draw call 的巢狀網格（近處 15 cm 一格，往外每圈加倍），高度與雪痕都在 GPU 取樣。 */
const G = 64, BASE = .15
const HB = /* glsl */ `
        vec3 hB(vec2 p){ vec2 u = clamp((p + ${HALF}.) / ${CELL}. - .5, 1., ${N}. - 2.01); vec2 i = floor(u + .5), a = u - i; vec3 wx = vec3(.5*(.5-a.x)*(.5-a.x), .75-a.x*a.x, .5*(.5+a.x)*(.5+a.x)), wz = vec3(.5*(.5-a.y)*(.5-a.y), .75-a.y*a.y, .5*(.5+a.y)*(.5+a.y));
          vec3 dx = vec3(a.x-.5, -2.*a.x, a.x+.5), dz = vec3(a.y-.5, -2.*a.y, a.y+.5); ivec2 c = ivec2(i); vec3 r = vec3(0.);
          for (int q = 0; q < 3; q++) { vec3 h = vec3(texelFetch(uH, c + ivec2(-1, q-1), 0).r, texelFetch(uH, c + ivec2(0, q-1), 0).r, texelFetch(uH, c + ivec2(1, q-1), 0).r); r += vec3(dot(h, wx) * wz[q], dot(h, dx) * wz[q] / ${CELL}., dot(h, wx) * dz[q] / ${CELL}.); } return r; }`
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
    const mat = new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0 })
    patch(mat, {
      key: 'snow', uniforms: { ...trail.uni, ...this.uIce, uH: { value: HTEX }, uSplat: { value: STEX } },
      vertHead: `uniform sampler2D uH, uTrail, uSplat; uniform vec4 uTrailC; varying float vLvl; ${HB}`,
      vert: {
        beginnormal_vertex: `float cell = ${BASE} * exp2(position.y); vec2 org = floor(uFocus.xz / (cell * 2.) + .5) * cell * 2.; vec2 gp = position.xz;
          { // 靠外緣漸變到下一圈的格點，接縫不裂
            vec2 e = abs(gp) / ${G / 2}.; float m = clamp((max(e.x, e.y) - .80) / .17, 0., 1.); vec2 odd = fract(gp * .5) * 2.; gp -= odd * m * sign(gp + .001) * 1.; }
          vec2 wxz = org + gp * cell; vec3 hh = hB(wxz); vec3 objectNormal = normalize(vec3(-hh.y, 1., -hh.z)); vLvl = position.y;`,
        begin_vertex: `vec3 transformed = vec3(wxz.x, hh.x, wxz.y);
          { vec2 tuv = (wxz - uTrailC.xy) * uTrailC.z + .5; vec2 b = abs(tuv - .5); if (position.y < 4. && max(b.x, b.y) < .49) { vec4 t = textureLod(uTrail, tuv, max(0., log2(cell * uTrailC.z / uTrailC.w) + .6)); transformed.y += -t.r * .5 + t.g * .05 * (1. - smoothstep(.05, .35, t.r)); } 
            float wd = texture2D(uNoise, wxz * .021).r - .5, w2 = texture2D(uNoise, wxz * vec2(.11, .05)).g - .5; float rv = texture2D(uSplat, wxz / ${HALF * 2}. + .5).a; transformed.y += (wd * .10 + w2 * .035) * smoothstep(.50, .62, rv); }`,
      },
      fragHead: `uniform sampler2D uTrail, uSplat, uH; uniform vec4 uTrailC, uCrack; uniform vec4 uHoles[6]; varying float vLvl; float gIce, gSpark, gWater, gRock; vec3 gRN; ${HB}
        // 岩壁：水平岩層的窄台＋裂縫，兩個方向投影混合，不會拉絲
        vec3 rockH(vec3 p, float w, float lod){ vec2 a = vec2(p.x + p.z * .35, p.y), b = vec2(p.z - p.x * .35, p.y); vec4 n1 = mix(textureLod(uNoise, b * .047, lod - 2.2), textureLod(uNoise, a * .047, lod - 2.2), w), n2 = mix(textureLod(uNoise, b * vec2(.19, .31), lod), textureLod(uNoise, a * vec2(.19, .31), lod), w); float s = p.y * .30 + n1.r * 2.3 + n2.g * .28, f = fract(s), id = hash12(vec2(floor(s), 3.)); float lg = smoothstep(0., .16, f) * (1. - smoothstep(.62 + id * .3, 1., f)); vec4 n3 = mix(textureLod(uNoise, b * vec2(.8, 1.25), lod + 2.), textureLod(uNoise, a * vec2(.8, 1.25), lod + 2.), w); return vec3(lg * .52 + n2.r * .42 - pow(n1.b, 9.) * .9 + n1.g * .5 + n3.r * .13, f, n2.g); }
        float hN(vec2 p){ return texture2D(uNoise, p * vec2(.105, .047)).g * .055 + texture2D(uNoise, p * vec2(.37, .22) + .3).r * .020 + texture2D(uNoise, p * 1.7).g * .0035; }`,
      frag: {
        map_fragment: `
          vec2 W = vWP.xz; vec4 sp = texture2D(uSplat, W / ${HALF * 2}. + .5); float dist = length(vWP - cameraPosition); float nf = 1. / (1. + dist * .035);
          float n0 = texture2D(uNoise, W * .031).r, n1 = texture2D(uNoise, W * .21).g; 
          float edge = (sp.a - .5) * 24. + (n1 - .5) * 1.6 + (n0 - .5) * 1.2; gIce = 1. - smoothstep(-.6, .5, edge);
          // 冰面：被風吹開的黑冰與雪斑
          float thin = sp.b; float blown = smoothstep(.44, .60, texture2D(uNoise, W * vec2(.052, .030)).r * .72 + texture2D(uNoise, W * vec2(.31, .19)).g * .28 + smoothstep(-5., -.5, edge) * .35 - thin * .75);
          vec2 cw = W * .16 + (texture2D(uNoise, W * .07).rg - .5) * .7; float cr = pow(texture2D(uNoise, cw).b, 24.) + pow(texture2D(uNoise, cw * 2.7 + .4).b, 30.) * .5; 
          float bub = smoothstep(.70, .82, texture2D(uNoise, W * .9).r) * .10;
          vec3 ice = mix(vec3(.050, .105, .135), vec3(.012, .030, .045), smoothstep(.1, .8, thin)); ice = mix(ice, vec3(.42, .55, .62), clamp(cr * 1.5 + bub, 0., .75) * (1. - thin * .55)); ice += vec3(.03, .06, .07) * n0;
          gWater = 0.; 
          { float d = length(W - uCrack.xy); float a = atan(W.y - uCrack.y, W.x - uCrack.x); float rr = uCrack.z * 2.6; float sp1 = abs(fract(a * 1.432 + texture2D(uNoise, W * .5).r * .5) - .5); float ln = smoothstep(.055 / max(d, .25), .0, abs(sp1 - .25)) + smoothstep(.05, .0, abs(fract(d * 1.1 + n1 * .8) - .5)) * step(.3, texture2D(uNoise, W * .3).r); ice = mix(ice, vec3(.85, .93, .97), clamp(ln, 0., 1.) * smoothstep(rr, rr * .4, d) * step(.01, uCrack.z)); }
          for (int i = 0; i < 6; i++) { vec4 h = uHoles[i]; if (h.z <= 0.) continue; float d = length(W - h.xy) + (texture2D(uNoise, W * .35 + h.xy).r - .5) * 1.1; float k = smoothstep(h.z + .06, h.z - .06, d); gWater = max(gWater, k); blown = max(blown, smoothstep(h.z + .5, h.z + .1, d) * .9 * (1. - k)); }
          ice = mix(ice, vec3(.004, .012, .018), gWater);
          float snowy = max(1. - gIce, blown * gIce * (1. - gWater));
          vec3 snow = vec3(.86, .885, .925) * (.94 + .08 * n0); snow = mix(snow, vec3(.70, .755, .84), sp.r * .55);     // 樹下較暗、帶藍
          vec4 tr = vec4(0.); vec2 tuv = (W - uTrailC.xy) * uTrailC.z + .5; vec2 tb = abs(tuv - .5); float ti = 1. - smoothstep(.44, .49, max(tb.x, tb.y)); vec2 tg = vec2(0.);
          if (ti > 0.) { tr = texture2D(uTrail, tuv) * ti; float e = uTrailC.w; tg = vec2(texture2D(uTrail, tuv + vec2(e, 0.)).r - texture2D(uTrail, tuv - vec2(e, 0.)).r - (texture2D(uTrail, tuv + vec2(e, 0.)).g - texture2D(uTrail, tuv - vec2(e, 0.)).g) * .35, texture2D(uTrail, tuv + vec2(0., e)).r - texture2D(uTrail, tuv - vec2(0., e)).r - (texture2D(uTrail, tuv + vec2(0., e)).g - texture2D(uTrail, tuv - vec2(0., e)).g) * .35) * ti; }
          tg *= 1. - .62 * smoothstep(.25, .85, tr.r); snow = mix(snow, vec3(.52, .62, .78), clamp(tr.r * 1.05, 0., .55)); 
          gRock = 0.; { // 陡坡露岩：山腰以上、或谷壁
            float rk = 0.; vec3 wn1 = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); vec3 dpx = dFdx(vWP), dpy = dFdy(vWP);
            if (wn1.y < .95) { vec3 hh = hB(W); wn1 = normalize(vec3(-hh.y, 1., -hh.z)); float w = wn1.z * wn1.z / max(1e-4, wn1.x * wn1.x + wn1.z * wn1.z), lod = log2(max(length(dpx), length(dpy)) * 256. * .31 + 1e-4); vec3 r0 = rockH(vWP, w, lod); 
              float st1 = textureLod(uNoise, vec2(W.x + W.y * .4, vWP.y * 1.7) * .017, max(0., lod - 4.)).r; rk = smoothstep(.86, .66, wn1.y + (st1 - .5) * .40 + (r0.z - .5) * .20) * max(smoothstep(16., 34., vWP.y), smoothstep(.72, .56, wn1.y)); 
              float ledge = smoothstep(.80, .97, r0.y + (r0.z - .5) * .5) * smoothstep(.36, .60, textureLod(uNoise, (W + vWP.y * .7) * .043, max(0., lod - 2.)).g) * smoothstep(.10, .42, wn1.y + r0.z * .3); rk *= 1. - ledge * .92; gRock = rk;
              if (rk > .01) { float amp = 1.15; float hx = rockH(vWP + dpx, w, lod).x - r0.x, hy = rockH(vWP + dpy, w, lod).x - r0.x; vec3 R1 = cross(dpy, wn1), R2 = cross(wn1, dpx); float det = dot(dpx, R1); gRN = normalize(abs(det) * wn1 - sign(det) * amp * (hx * R1 + hy * R2)); 
                vec3 rc = mix(vec3(.105, .108, .122), vec3(.30, .285, .27), clamp(r0.x * .85 + (st1 - .5) * .8, 0., 1.)); rc = mix(rc, vec3(.23, .185, .15), smoothstep(.52, .70, st1) * .5); snow = mix(snow, rc, rk * .95); } } }
          diffuseColor.rgb = mix(ice, snow, snowy); gSpark = snowy * (1. - gRock);`,
        roughnessmap_fragment: `float roughnessFactor = mix(mix(.16, .34, n1), .82, snowy); roughnessFactor = mix(roughnessFactor, .04, gWater);`,
        normal_fragment_maps: `
          { float e = .05 + dist * .006; vec2 g = vec2(hN(W + vec2(e, 0.)) - hN(W - vec2(e, 0.)), hN(W + vec2(0., e)) - hN(W - vec2(0., e))) / (2. * e); g *= snowy * 1.25 + .06; 
            g -= tg * (.5 / (2. * uTrailC.w / uTrailC.z)) * snowy * 1.1;
            vec3 wn = normalize((vec4(normal, 0.) * viewMatrix).xyz); wn = normalize(wn + vec3(-g.x, 0., -g.y)); 
            if (gWater > .1) { vec2 r = texture2D(uNoise, W * .6 + uTime * .03).rg - .5; wn = normalize(vec3(r.x * .15, 1., r.y * .15)); }
            if (gRock > .01) wn = normalize(mix(wn, gRN, gRock));
            normal = normalize((viewMatrix * vec4(wn, 0.)).xyz); }`,
        lights_fragment_end: `#C
          { // 雪的次表面散射：逆光面不死黑，帶冷藍；細碎冰晶閃點
            vec3 Vd = normalize(vViewPosition), Ld = normalize((viewMatrix * vec4(uSunDir, 0.)).xyz); float nl = dot(normal, Ld);
            float wrap = max(0., (nl + .45) / 1.45) - max(0., nl); float sh = 1.;
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              DirectionalLightShadow ds = directionalLightShadows[0]; sh = getShadow(directionalShadowMap[0], ds.shadowMapSize, ds.shadowIntensity, ds.shadowBias, ds.shadowRadius, vDirectionalShadowCoord[0]);
            #endif
            reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * vec3(.22, .34, .55) * wrap * gSpark * .55 * (.35 + .65 * sh);
            if (dist < 26.) { vec2 sc = W * 58.; vec2 id = floor(sc); float r = hash12(id); vec3 fn = normalize(vec3(hash12(id + 7.1) - .5, 1.05, hash12(id + 3.7) - .5)); vec3 H = normalize((vec4(normalize(Ld + Vd), 0.) * viewMatrix).xyz); float gl = pow(max(dot(fn, H), 0.), 900.) * step(.88, r) * smoothstep(.5, .1, length(fract(sc) - .5));
              reflectedLight.directSpecular += directionalLights[0].color * gl * 9. * gSpark * sh * smoothstep(26., 8., dist); }
            reflectedLight.indirectDiffuse *= 1. - clamp(tr.r * .42 + sp.r * .22, 0., .7);
          }`,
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
    const m = patch(new THREE.MeshStandardMaterial({ roughness: .95 }), { key: 'mount', noFog: true, frag: {
      map_fragment: `float mt = texture2D(uNoise, vWP.xz * .0021 + vWP.y * .0013).r, m2 = texture2D(uNoise, vec2(vWP.x + vWP.z, vWP.y * 2.2) * .0065).g; vec3 fnv = normalize(cross(dFdx(vWP), dFdy(vWP))); float slope = abs(fnv.y); float rock = smoothstep(.86, .60, slope + (m2 - .5) * .55 + (mt - .5) * .25); float forest = smoothstep(150., 60., vWP.y + mt * 80.) * smoothstep(.35, .6, m2 + .15);
        diffuseColor.rgb = mix(vec3(.80, .85, .93), vec3(.17, .18, .22), rock * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.06, .09, .10), forest * .8);`,
      tonemapping_fragment: `{ vec3 rd = normalize(vWP - cameraPosition); float L = length(vWP - cameraPosition); float f = 1. - exp(-L * .00042 * (1. + uFog.x * 120.)); f = max(f, exp(-max(vWP.y, 0.) * .012) * .75); f = mix(f, 1., uFog.z); gl_FragColor.rgb = mix(gl_FragColor.rgb, hazeCol(rd), f); }\n#C\n gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);`,
    } }); m.side = THREE.DoubleSide
    const M = new THREE.Mesh(g, m); M.frustumCulled = false; return M
  }
}
