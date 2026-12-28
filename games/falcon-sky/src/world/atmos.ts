import * as THREE from 'three'

/** 全世界共用的 uniform：大氣、太陽、風、地形輔助貼圖。所有材質都吃同一份，天氣一改全部一起變。 */
export const G = {
  uTime: { value: 0 },
  uSunDir: { value: new THREE.Vector3(-0.72, 0.42, -0.35).normalize() },
  uSunCol: { value: new THREE.Color(1, 0.86, 0.66) },
  uZenith: { value: new THREE.Color(0.16, 0.34, 0.66) },
  uHorizon: { value: new THREE.Color(0.62, 0.73, 0.84) },
  uHaze: { value: new THREE.Color(1.0, 0.72, 0.42) },
  uAmbSky: { value: new THREE.Color(0.42, 0.52, 0.68) },
  uAmbGround: { value: new THREE.Color(0.2, 0.19, 0.15) },
  uFogDen: { value: 0.000105 },
  uStorm: { value: 0 },
  uWet: { value: 0 },
  uFlash: { value: 0 },
  uWind: { value: new THREE.Vector2(1, 0) },
  uFogK: { value: .00115 }, /** 多近以內幾乎沒有霧（公尺） */ uFog0: { value: 0 }, /** 晨霧裡斜斜透下來的光束 */ uShaft: { value: 0 },
  /** 四面八方天光的平均與方向（天空公式積分來的） */ uSh: { value: [0, 1, 2, 3].map(() => new THREE.Vector3()) },
  /** 城市的夜：星星和月亮 */ uNight: { value: 0 }, /** 城市的範圍 x0 z0 x1 z1（在北方是 0），地形在這裡讓開；也用來判斷在不在南方 */ uTown: { value: new THREE.Vector4() },
  uSeason: { value: new THREE.Vector3(0, 0, 0) },   // 積雪、秋色、冬枯
  tAux: { value: null as THREE.Texture | null },
  tNoise: { value: null as THREE.Texture | null },
  tWaterN: { value: null as THREE.Texture | null },
}

export const ATMOS_PARS = /* glsl */ `
#ifndef ATMOS_PARS
#define ATMOS_PARS
uniform vec3 uSunDir, uSunCol, uZenith, uHorizon, uHaze, uAmbSky, uAmbGround;
uniform float uFogDen, uStorm, uTime, uFlash, uWet;
uniform vec2 uWind; uniform float uFogK, uFog0, uShaft, uNight; uniform vec4 uTown; uniform vec3 uSeason;
uniform sampler2D tAux, tNoise; uniform vec3 uSh[4];
/** 這個朝向收到的天光 */ vec3 skyLit(vec3 n){ return max(uSh[0] + uSh[1] * n.x + uSh[2] * n.y + uSh[3] * n.z, vec3(0.0)); }
// 天空（不含雲與日盤），霧色也用它的地平線色，遠景才會融進天空
vec3 skyBase(vec3 d){
  float y = max(d.y, 0.0);
  float s = max(dot(d, uSunDir), 0.0);
  float t = exp(-y * 3.4);
  vec3 c = mix(uZenith, uHorizon, t);
  c = mix(c, uHorizon * 1.08, exp(-y * 16.0) * .55);
  float halo = (pow(s, 5.0) * .32 + pow(s, 40.0) * .55) * (1.0 - .92 * uStorm);
  c += uHaze * halo * mix(.35, 1.0, t);
  return c + vec3(.55, .6, .75) * uFlash;
}
vec3 fogColor3(vec3 d){
  vec3 dd = normalize(vec3(d.x, max(d.y, 0.0) * .35 + .012, d.z));
  return skyBase(dd) * mix(vec3(.93), vec3(1.0), uStorm);
}
/** 這個方向、這個距離的空氣：rgb＝霧色、a＝濃度。大面積的東西（地形、海）在頂點上算，內插到像素 */
vec4 atmosOf(vec3 ray, vec3 cam){
  float dist = length(ray); vec3 d = ray / max(dist, 1e-3);
  float k = uFogK; float ky = clamp(k * d.y * dist, -30.0, 30.0);
  float a = uFogDen * exp(-k * max(cam.y, 0.0)) * dist * (abs(ky) > 1e-3 ? (1.0 - exp(-ky)) / ky : 1.0);
  a *= dist * dist / (dist * dist + uFog0 * uFog0 + 1e-4);
  float f = 1.0 - exp(-pow(a, 1.12) * 1.5); vec3 fc = fogColor3(d);
  if (uShaft > 0.0) {   // 光束：沿著太陽方向不變的明暗，取近、中、遠三層
    vec2 k = uSunDir.xz / uSunDir.y; float S = 0.0, s = max(dot(d, uSunDir), 0.0); vec2 w = vec2(uTime * .0007, 0.0);
    for (int i = 0; i < 3; i++) { vec3 p = cam + d * min(dist, i == 0 ? 90.0 : i == 1 ? 210.0 : 430.0); S += smoothstep(.45, .70, textureLod(tNoise, (p.xz - k * p.y) * .0034 + w, 0.0).r) * (i == 2 ? .26 : .37); }
    fc = mix(fc * vec3(.66, .90, 1.20), fc, smoothstep(-.2, .75, dot(d, uSunDir))) * (1.0 + uShaft * (S * 1.7 - .5) * (.30 + .9 * s * s));
    f += uShaft * S * .13 * smoothstep(40.0, 260.0, dist) * (.4 + s) * (1.0 - f);
  }
  return vec4(fc, clamp(f, 0.0, 1.0));
}
vec3 applyAtmos(vec3 col, vec3 ray, vec3 cam){ vec4 a = atmosOf(ray, cam); return mix(col, a.rgb, a.a); }
// 太陽有沒有被山擋住（載入時烘好）；R=日照 G=環境遮蔽與凹凸 B=海平面附近高度 A=森林密度
vec4 auxAt(vec2 xz){ vec2 u = xz / 8192.0 + .5; u = 1.0 - abs(1.0 - mod(u, 2.0)); return texture2D(tAux, u); }
/** 濕地的範圍；那裡的蘆葦有多密（岸邊、淺灘，還有水中間一叢一叢的） */
float marshAt(vec2 p){ return step(1.0, uTown.z) * smoothstep(-640.0, -470.0, p.y) * smoothstep(1180.0, 1000.0, p.y) * smoothstep(-1300.0, -1180.0, p.x) * smoothstep(760.0, 620.0, p.x); }
float reedAt(vec2 p, float h){ float a = textureLod(tNoise, p * .0036 + .13, 0.0).r, b = textureLod(tNoise, p * .021, 0.0).g; return marshAt(p) * smoothstep(.34, .52, b) * max(smoothstep(-.7, .1, h) * smoothstep(2.6, 1.5, h) * smoothstep(.36, .46, a + .1), smoothstep(-2.3, -1.9, h) * smoothstep(.565, .63, a)); }
float cloudOf(float n){ return mix(1.0, .52, smoothstep(.54, .74, n) * (1.0 - uStorm)); }
float cloudShade(vec2 xz){ return cloudOf(textureLod(tNoise, xz * .00016 + uTime * uWind * .00045, 0.0).r); }
#endif
`

/** 讓 three 內建材質（標準、Lambert…）的霧全部改用上面的大氣模型 */
export function installAtmos() {
  const C = THREE.ShaderChunk as any
  C.fog_pars_vertex = `#ifdef USE_FOG
varying vec3 vFogRay;
#endif`
  C.fog_vertex = `#ifdef USE_FOG
vFogRay = mvPosition.xyz * mat3(viewMatrix);
#endif`
  C.fog_pars_fragment = `#ifdef USE_FOG
varying vec3 vFogRay;
${ATMOS_PARS}
#endif`
  C.fog_fragment = `#ifdef USE_FOG
gl_FragColor.rgb = applyAtmos(gl_FragColor.rgb, vFogRay, cameraPosition);
#endif`
  // 標準材質的環境光：直接用天空公式，省掉三支濾鏡著色器和每次換天氣重拍一張天空
  C.lights_fragment_begin += `
#if (defined(STANDARD) || defined(LAMBERT)) && defined(USE_FOG)
{ vec3 nW = inverseTransformDirection(geometryNormal, viewMatrix); iblIrradiance += PI * (skyLit(nW) + uNight * vec3(.050, .036, .026) * (1.0 - .5 * nW.y)); }
#endif
#if defined(STANDARD) && defined(USE_FOG)
{ vec3 rW = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix);
  vec3 rough = max(uSh[0] + (uSh[1] * rW.x + uSh[2] * rW.y + uSh[3] * rW.z) * 1.15, vec3(0.0));
  radiance += mix(rW.y < 0.0 ? fogColor3(rW) : skyBase(rW), rough, smoothstep(.12, .62, material.roughness)); }
#endif`
  THREE.Material.prototype.onBeforeCompile = function (shader: any) { inject(shader) }
}
/** 把天空公式往四面八方取樣，存成平均值＋三個方向 */
export function skyLight() {
  const S = G.uSh.value, D = G.uSunDir.value, Z = G.uZenith.value, H = G.uHorizon.value, A = G.uHaze.value, st = G.uStorm.value, n = 160; for (const v of S) v.set(0, 0, 0)
  const z = [Z.r, Z.g, Z.b], h = [H.r, H.g, H.b], a = [A.r, A.g, A.b], sc = [.30, .33, .36], c = [0, 0, 0]
  for (let i = 0; i < n; i++) {
    const y0 = 1 - (i + .5) / n * 2, r = Math.sqrt(1 - y0 * y0), p = i * 2.39996, x = Math.cos(p) * r, q = Math.sin(p) * r, low = y0 < 0
    let dx = x, dy = Math.max(y0, 0), dz = q; if (low) { dy = .012; const l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l }
    const s = Math.max(dx * D.x + dy * D.y + dz * D.z, 0), t = Math.exp(-dy * 3.4), e = Math.exp(-dy * 16) * .55, k = (s ** 5 * .32 + s ** 40 * .55) * (1 - .92 * st) * (.35 + .65 * t), sk = low ? 0 : st * Math.min(1, dy / .2) ** 2 * (3 - 2 * Math.min(1, dy / .2))
    for (let j = 0; j < 3; j++) { let v = z[j] + (h[j] - z[j]) * t; v += (h[j] * 1.08 - v) * e; v += a[j] * k; if (low) v *= .93 + .07 * st; c[j] = v + (sc[j] - v) * sk }
    S[0].x += c[0]; S[0].y += c[1]; S[0].z += c[2]
    for (let j = 0; j < 3; j++) {
      const w = j === 0 ? x : j === 1 ? y0 : q, o = S[j + 1]
      o.x += c[0] * w; o.y += c[1] * w; o.z += c[2] * w
    }
  }
  S[0].multiplyScalar(1 / n); for (let j = 1; j < 4; j++) S[j].multiplyScalar(2 / n)
}
export function inject(shader: any) { for (const k in G) if (!shader.uniforms[k]) shader.uniforms[k] = (G as any)[k] }

export interface Mood {
  sun: [number, number]           // 方位角、仰角（度）；方位 180 = 西方海面
  sunCol: number[]; sunI: number
  zenith: number[]; horizon: number[]; haze: number[]
  ambSky: number[]; ambGround: number[]
  fog: number; storm: number; exposure: number; wind: number; fogK?: number; fog0?: number; shaft?: number; snow?: number; /** 城市點了多少燈、光柱多亮 */ lit?: number; beam?: number; name?: string
}
export const MOODS: Record<string, Mood> = {
  // 午後金光：崖面正對太陽
  day: { sun: [205, 34], sunCol: [1, .9, .74], sunI: 3.5, zenith: [.105, .26, .56], horizon: [.55, .69, .82], haze: [.95, .72, .45], ambSky: [.40, .53, .74], ambGround: [.21, .2, .15], fog: .000088, storm: 0, exposure: 1.10, wind: 5 },
  warm: { sun: [196, 20], sunCol: [1, .78, .5], sunI: 3.5, zenith: [.11, .23, .48], horizon: [.70, .66, .64], haze: [1.15, .68, .32], ambSky: [.40, .47, .62], ambGround: [.23, .19, .14], fog: .0001, storm: 0, exposure: 1.10, wind: 5 },
  storm: { sun: [205, 38], sunCol: [.72, .8, .9], sunI: .55, zenith: [.13, .155, .185], horizon: [.30, .335, .365], haze: [.2, .2, .2], ambSky: [.36, .41, .47], ambGround: [.13, .13, .12], fog: .00034, storm: 1, exposure: 1.12, wind: 6 },
  dusk: { sun: [187, 9], sunCol: [1, .60, .32], sunI: 3.3, zenith: [.10, .16, .34], horizon: [.78, .56, .44], haze: [1.35, .60, .22], ambSky: [.36, .38, .50], ambGround: [.22, .16, .12], fog: .00012, storm: .12, exposure: 1.14, wind: 5.5 },
  // 清晨：太陽從內陸山頭上來，霧只留在遠處、河谷和海面，近處是清楚的，光束斜斜穿過
  mist: { sun: [338, 19], sunCol: [1, .80, .56], sunI: 3.5, zenith: [.14, .30, .58], horizon: [.80, .72, .66], haze: [1.25, .78, .40], ambSky: [.42, .51, .66], ambGround: [.25, .22, .17], fog: .0021, fogK: .019, fog0: 260, shaft: 1.7, storm: 0, exposure: 1.08, wind: 3.4 },
  // 渡海的下午：側光，海面一路閃到前方
  sail: { sun: [168, 24], sunCol: [1, .84, .60], sunI: 3.6, zenith: [.135, .29, .59], horizon: [.60, .67, .74], haze: [1.1, .72, .38], ambSky: [.40, .51, .70], ambGround: [.23, .20, .15], fog: .000085, storm: 0, exposure: 1.26, wind: 5 },
  // 濕地的日出：太陽在前方偏左，水面、蘆葦和鳥群都逆著光
  glow: { sun: [66, 19], sunCol: [1, .77, .47], sunI: 4.1, zenith: [.13, .36, .82], horizon: [.96, .84, .74], haze: [1.5, .95, .55], ambSky: [.46, .60, .86], ambGround: [.28, .23, .15], fog: .00045, fogK: .010, fog0: 420, shaft: .9, storm: 0, exposure: 1.15, wind: 3 },
  // 市區的黃昏：西邊來的暖光貼著玻璃，天空還是藍的
  gold: { sun: [198, 17], sunCol: [1, .69, .38], sunI: 4.3, zenith: [.11, .25, .56], horizon: [.96, .72, .52], haze: [1.35, .70, .30], ambSky: [.38, .46, .64], ambGround: [.25, .19, .14], fog: .000085, storm: 0, exposure: 1.15, wind: 5.5, lit: .42 },
  // 冬天放晴：天空深、空氣透明
  clear: { sun: [212, 26], sunCol: [1, .90, .78], sunI: 3.3, zenith: [.075, .20, .50], horizon: [.56, .70, .86], haze: [.80, .66, .52], ambSky: [.42, .55, .78], ambGround: [.30, .31, .34], fog: .00007, storm: 0, exposure: .98, wind: 6 },
  // 飄雪：低對比、柔光
  snow: { sun: [205, 32], sunCol: [.86, .90, 1], sunI: 1.15, zenith: [.42, .47, .54], horizon: [.63, .67, .72], haze: [.32, .32, .34], ambSky: [.58, .63, .70], ambGround: [.36, .37, .40], fog: .00042, storm: .28, exposure: .98, wind: 4, snow: 1 },
  // 城市的夜：月光很淡，地平線上是燈火映出來的暖色
  night: { sun: [228, 41], sunCol: [.62, .76, 1], sunI: .20, zenith: [.0055, .0105, .030], horizon: [.046, .040, .054], haze: [.03, .045, .08], ambSky: [.018, .026, .054], ambGround: [.034, .024, .016], fog: .00014, storm: 0, exposure: 1.5, wind: 4, lit: 1, beam: 1, name: 'night' },
  // 雲上的破曉：太陽剛從內陸的山後面出來
  dawn: { sun: [354, 10], sunCol: [1, .70, .42], sunI: 3.7, zenith: [.15, .28, .56], horizon: [1.0, .74, .55], haze: [1.35, .74, .40], ambSky: [.44, .48, .64], ambGround: [.28, .21, .16], fog: .00010, fogK: .0022, storm: 0, exposure: 1.16, wind: 4, lit: .3, beam: 0 },
}
MOODS.falls = { ...MOODS.gold, sun: [257, 14], wind: 8, fog: .00024 }
/** 從一種天色慢慢換到另一種（k 0..1）：先讓原本的光暗下去，太陽換到新的方位，再亮起來 */
export function turnMood(a: Mood, b: Mood, k: number) {
  const L = (x: number, y: number) => x + (y - x) * k, c = current as any, s = k * k * (3 - 2 * k); for (const key of ['sunCol', 'zenith', 'horizon', 'haze', 'ambSky', 'ambGround'] as const) { const o = c[key] as number[], A = a[key] as number[], B = b[key] as number[]; for (let i = 0; i < 3; i++) o[i] = A[i] + (B[i] - A[i]) * s }
  const lo = k < .28, m = lo ? a : b; c.sun[0] = m.sun[0]; c.sun[1] = lo ? m.sun[1] : m.sun[1] - 6 * (1 - k); c.sunI = lo ? a.sunI * (1 - k / .28) : b.sunI * ((k - .28) / .72) ** 1.6; c.fog = L(a.fog, b.fog); c.fogK = L(a.fogK ?? .00115, b.fogK ?? .00115); c.exposure = L(a.exposure, b.exposure); c.wind = L(a.wind, b.wind); G.uNight.value = Math.max(0, 1 - k * 1.6)
  sunDirOf(c, G.uSunDir.value); G.uSunCol.value.fromArray(c.sunCol).multiplyScalar(c.sunI); G.uZenith.value.fromArray(c.zenith); G.uHorizon.value.fromArray(c.horizon); G.uHaze.value.fromArray(c.haze); G.uAmbSky.value.fromArray(c.ambSky); G.uAmbGround.value.fromArray(c.ambGround); G.uFogDen.value = c.fog; G.uFogK.value = c.fogK
}
export type SeasonK = 'spring' | 'summer' | 'autumn' | 'winter'
const SV: Record<SeasonK, number[]> = { spring: [0, 0, .12], summer: [0, 0, 0], autumn: [0, 1, .3], winter: [1, 0, 1] }
export let season: SeasonK = 'summer'
export function setSeason(k: SeasonK) { season = k; G.uSeason.value.fromArray(SV[k]) }
export const current = { ...MOODS.day, fogK: .00115, snow: 0, k: 'day' }

const tmp = new THREE.Vector3()
export function sunDirOf(m: Mood, out = tmp) {
  const a = m.sun[0] * Math.PI / 180, e = m.sun[1] * Math.PI / 180
  return out.set(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e))
}
export function applyMood(m: Mood, k = 1) {
  const L = (a: number, b: number) => a + (b - a) * k
  const c = current as any
  for (const key of ['sunCol', 'zenith', 'horizon', 'haze', 'ambSky', 'ambGround', 'sun'] as const) c[key] = (c[key] as number[]).map((v, i) => L(v, (m[key] as number[])[i]))
  for (const key of ['sunI', 'fog', 'storm', 'exposure', 'wind'] as const) c[key] = L(c[key], m[key]); c.fogK = m.fogK ?? .00115; G.uFog0.value = m.fog0 ?? 0; G.uShaft.value = m.shaft ?? 0; G.uNight.value = m.name === 'night' ? 1 : 0; c.snow = m.snow ?? 0
  sunDirOf(c, G.uSunDir.value)
  G.uSunCol.value.fromArray(c.sunCol).multiplyScalar(c.sunI)
  G.uZenith.value.fromArray(c.zenith); G.uHorizon.value.fromArray(c.horizon); G.uHaze.value.fromArray(c.haze)
  G.uAmbSky.value.fromArray(c.ambSky); G.uAmbGround.value.fromArray(c.ambGround)
  G.uFogDen.value = c.fog; G.uFogK.value = c.fogK; G.uStorm.value = c.storm; G.uWet.value = c.snow ? 0 : c.storm
}
