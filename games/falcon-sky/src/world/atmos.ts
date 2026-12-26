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
uniform vec2 uWind; uniform float uFogK, uFog0, uShaft; uniform vec3 uSeason;
uniform sampler2D tAux, tNoise;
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
vec3 applyAtmos(vec3 col, vec3 ray, vec3 cam){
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
  return mix(col, fc, clamp(f, 0.0, 1.0));
}
// 太陽有沒有被山擋住（離線/載入時烘好）；R=日照 G=環境遮蔽 B=海平面附近高度 A=曲率
vec4 auxAt(vec2 xz){ vec2 u = xz / 8192.0 + .5; u = 1.0 - abs(1.0 - mod(u, 2.0)); return texture2D(tAux, u); }
float cloudShade(vec2 xz){
  float n = texture2D(tNoise, xz * .00016 + uTime * uWind * .00045).r;
  return mix(1.0, .52, smoothstep(.54, .74, n) * (1.0 - uStorm));
}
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
  THREE.Material.prototype.onBeforeCompile = function (shader: any) { inject(shader) }
}
export function inject(shader: any) { for (const k in G) if (!shader.uniforms[k]) shader.uniforms[k] = (G as any)[k] }

export interface Mood {
  sun: [number, number]           // 方位角、仰角（度）；方位 180 = 西方海面
  sunCol: number[]; sunI: number
  zenith: number[]; horizon: number[]; haze: number[]
  ambSky: number[]; ambGround: number[]
  fog: number; storm: number; exposure: number; wind: number; fogK?: number; fog0?: number; shaft?: number; snow?: number; name?: string
}
export const MOODS: Record<string, Mood> = {
  // 午後金光：崖面正對太陽
  day: { sun: [205, 34], sunCol: [1, .9, .74], sunI: 3.5, zenith: [.105, .26, .56], horizon: [.55, .69, .82], haze: [.95, .72, .45], ambSky: [.40, .53, .74], ambGround: [.21, .2, .15], fog: .000088, storm: 0, exposure: 1.10, wind: 5 },
  warm: { sun: [196, 20], sunCol: [1, .78, .5], sunI: 3.5, zenith: [.11, .23, .48], horizon: [.70, .66, .64], haze: [1.15, .68, .32], ambSky: [.40, .47, .62], ambGround: [.23, .19, .14], fog: .0001, storm: 0, exposure: 1.10, wind: 5 },
  storm: { sun: [205, 38], sunCol: [.72, .8, .9], sunI: .55, zenith: [.13, .155, .185], horizon: [.30, .335, .365], haze: [.2, .2, .2], ambSky: [.36, .41, .47], ambGround: [.13, .13, .12], fog: .00034, storm: 1, exposure: 1.12, wind: 6 },
  dusk: { sun: [187, 9], sunCol: [1, .60, .32], sunI: 3.3, zenith: [.10, .16, .34], horizon: [.78, .56, .44], haze: [1.35, .60, .22], ambSky: [.36, .38, .50], ambGround: [.22, .16, .12], fog: .00012, storm: .12, exposure: 1.14, wind: 5.5 },
  // 清晨：太陽從內陸山頭上來，霧只留在遠處、河谷和海面，近處是清楚的，光束斜斜穿過
  mist: { sun: [338, 19], sunCol: [1, .80, .56], sunI: 3.5, zenith: [.14, .30, .58], horizon: [.80, .72, .66], haze: [1.25, .78, .40], ambSky: [.42, .51, .66], ambGround: [.25, .22, .17], fog: .0021, fogK: .019, fog0: 260, shaft: 1.7, storm: 0, exposure: 1.08, wind: 3.4 },
  // 冬天放晴：天空深、空氣透明
  clear: { sun: [212, 26], sunCol: [1, .90, .78], sunI: 3.3, zenith: [.075, .20, .50], horizon: [.56, .70, .86], haze: [.80, .66, .52], ambSky: [.42, .55, .78], ambGround: [.30, .31, .34], fog: .00007, storm: 0, exposure: .98, wind: 6 },
  // 飄雪：低對比、柔光
  snow: { sun: [205, 32], sunCol: [.86, .90, 1], sunI: 1.15, zenith: [.42, .47, .54], horizon: [.63, .67, .72], haze: [.32, .32, .34], ambSky: [.58, .63, .70], ambGround: [.36, .37, .40], fog: .00042, storm: .28, exposure: .98, wind: 4, snow: 1 },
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
  for (const key of ['sunI', 'fog', 'storm', 'exposure', 'wind'] as const) c[key] = L(c[key], m[key]); c.fogK = m.fogK ?? .00115; G.uFog0.value = m.fog0 ?? 0; G.uShaft.value = m.shaft ?? 0; c.snow = m.snow ?? 0
  sunDirOf(c, G.uSunDir.value)
  G.uSunCol.value.fromArray(c.sunCol).multiplyScalar(c.sunI)
  G.uZenith.value.fromArray(c.zenith); G.uHorizon.value.fromArray(c.horizon); G.uHaze.value.fromArray(c.haze)
  G.uAmbSky.value.fromArray(c.ambSky); G.uAmbGround.value.fromArray(c.ambGround)
  G.uFogDen.value = c.fog; G.uFogK.value = c.fogK; G.uStorm.value = c.storm; G.uWet.value = c.snow ? 0 : c.storm
}
