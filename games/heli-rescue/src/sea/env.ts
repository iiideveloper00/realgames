import '@babylonjs/core/Engines/Extensions/engine.renderTargetCube'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { CreateSphere } from '@babylonjs/core/Meshes/Builders/sphereBuilder'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { ReflectionProbe } from '@babylonjs/core/Probes/reflectionProbe'
import { HDRFiltering } from '@babylonjs/core/Materials/Textures/Filtering/hdrFiltering'
import { SphericalHarmonics, SphericalPolynomial } from '@babylonjs/core/Maths/sphericalPolynomial'
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight'
import { ImageProcessingConfiguration } from '@babylonjs/core/Materials/imageProcessingConfiguration'
import { ColorCurves } from '@babylonjs/core/Materials/colorCurves'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Scene } from '@babylonjs/core/scene'
import { Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture'
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture'
import { RawCubeTexture } from '@babylonjs/core/Materials/Textures/rawCubeTexture'
import { bitmap, clamp, DEG, smooth } from '../core/math'
import { loadFull } from '../core/mats'
import { TONE } from './glsl'
import type { Waves } from './waves'

/** 手機的瀏覽器核心：縮小層是「自動產生」的方塊圖，要一次配好全部的縮小層（texStorage2D）才能往縮小層畫（電腦可以），粗糙面的反光會全錯 */
export function mobileFilter(f: HDRFiltering, engine: unknown) {
  const F = f as any, E = engine as any, make = F._createRenderTarget.bind(f)
  F._createRenderTarget = (size: number) => { const w = make(size); if (E.getCaps().textureHalfFloatRender) { const gl = E._gl as WebGL2RenderingContext, T = gl.TEXTURE_CUBE_MAP, h = (w.texture as any)._hardwareTexture, old = h.underlyingResource, t = gl.createTexture(); E._bindTextureDirectly(T, null, true); gl.bindTexture(T, t); gl.texStorage2D(T, Math.floor(Math.log2(size)) + 1, gl.RGBA16F, size, size); gl.texParameteri(T, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(T, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(T, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.bindTexture(T, null); h.set(t); gl.deleteTexture(old) }; return w }
  return f
}
export interface Weather {
  sky: 'clear' | 'dusk' | 'night' | 'gold' | 'moon'; gain: number; boost: number; sunAz: number; sunEl: number; sun: [number, number, number]; sunI: number
  fog: number; scatter: [number, number, number]; exposure: number; contrast: number; hs: number; lp: number; wind: number; windDir: number; gust: number
  detail: number; foam: number; streak: number; rain: number; lightning: number; skyRot: number
}
/** 每日條件：在原本天候上加料 */
export interface WeatherMod { moonlight?: boolean; fog?: number; gust?: number; wind?: number; hs?: number }
/** 山谷的光影是照這個方位烘的 */ const ROT = 140 * DEG + 0.6
export const WEATHER: Record<string, Weather> = {
  gold: { sky: 'gold', gain: 1.7, boost: 1.0, sunAz: 140, sunEl: 7, sun: [1, 0.60, 0.32], sunI: 3.4, fog: 0.00030, scatter: [0.010, 0.034, 0.044], exposure: 1.05, contrast: 1.2, hs: 1.9, lp: 58, wind: 11, windDir: 0.5, gust: 3.6, detail: 0.9, foam: 0.40, streak: 0.1, rain: 0, lightning: 0, skyRot: 0 },
  moon: { sky: 'moon', gain: 0.58, boost: 1.15, sunAz: 140, sunEl: 33, sun: [0.62, 0.76, 1], sunI: 0.62, fog: 0.00028, scatter: [0.014, 0.048, 0.072], exposure: 1.7, contrast: 1.18, hs: 1.2, lp: 44, wind: 7, windDir: 0.7, gust: 1.8, detail: 0.7, foam: 0.34, streak: 0, rain: 0, lightning: 0, skyRot: 0 },
  grey: { sky: 'dusk', gain: 0.9, boost: 1.8, sunAz: 140, sunEl: 34, sun: [1, 0.98, 0.95], sunI: 1.25, fog: 0.00048, scatter: [0.016, 0.050, 0.056], exposure: 1.2, contrast: 1.2, hs: 2.1, lp: 62, wind: 10, windDir: 0.8, gust: 2.6, detail: 0.95, foam: 0.44, streak: 0.12, rain: 0, lightning: 0, skyRot: 1.7 },
  mist: { sky: 'dusk', gain: 0.9, boost: 2.1, sunAz: 140, sunEl: 38, sun: [1, 0.99, 0.97], sunI: 1.25, fog: 0.0042, scatter: [0.022, 0.050, 0.054], exposure: 1.15, contrast: 1.1, hs: 0.9, lp: 46, wind: 4, windDir: 0.4, gust: 0.9, detail: 0.6, foam: 0.24, streak: 0, rain: 0, lightning: 0, skyRot: 3.0 },
  clear: { sky: 'clear', gain: 1.7, boost: 1.1, sunAz: 140, sunEl: 34, sun: [1, 0.93, 0.82], sunI: 4.4, fog: 0.00021, scatter: [0.006, 0.040, 0.058], exposure: 0.95, contrast: 1.18, hs: 1.1, lp: 38, wind: 6, windDir: 0.5, gust: 1.2, detail: 0.62, foam: 0.30, streak: 0, rain: 0, lightning: 0, skyRot: 0 },
  dusk: { sky: 'dusk', gain: 0.9, boost: 1.3, sunAz: 140, sunEl: 24, sun: [0.92, 0.96, 1], sunI: 1.0, fog: 0.0011, scatter: [0.020, 0.050, 0.052], exposure: 1.3, contrast: 1.2, hs: 3.0, lp: 78, wind: 13, windDir: 0.9, gust: 3.6, detail: 1, foam: 0.52, streak: 0.28, rain: 0.45, lightning: 0, skyRot: 0.6 },
  night: { sky: 'night', gain: 0.56, boost: 1.2, sunAz: 140, sunEl: 40, sun: [0.62, 0.75, 1], sunI: 0.42, fog: 0.00125, scatter: [0.020, 0.062, 0.076], exposure: 2.0, contrast: 1.15, hs: 4.2, lp: 98, wind: 16, windDir: 0.7, gust: 5, detail: 1.1, foam: 0.54, streak: 0.36, rain: 1, lightning: 0.17, skyRot: 0.2 },
  flood: { sky: 'dusk', gain: 0.95, boost: 1.55, sunAz: 140, sunEl: 34, sun: [0.94, 0.97, 1], sunI: 1.15, fog: 0.00105, scatter: [0.150, 0.100, 0.050], exposure: 1.25, contrast: 1.18, hs: 0.55, lp: 15, wind: 6, windDir: 0, gust: 2.2, detail: 1.15, foam: 0.70, streak: 0.12, rain: 0.55, lightning: 0, skyRot: ROT },
  ridge: { sky: 'clear', gain: 1.55, boost: 1.1, sunAz: 140, sunEl: 34, sun: [1, 0.93, 0.82], sunI: 4.0, fog: 0.00034, scatter: [0.085, 0.082, 0.050], exposure: 0.95, contrast: 1.18, hs: 0.42, lp: 14, wind: 5, windDir: 0, gust: 2.2, detail: 0.9, foam: 0.5, streak: 0, rain: 0, lightning: 0, skyRot: ROT },
  vnight: { sky: 'night', gain: 0.62, boost: 1.4, sunAz: 140, sunEl: 34, sun: [0.62, 0.75, 1], sunI: 0.45, fog: 0.00085, scatter: [0.070, 0.062, 0.046], exposure: 2.1, contrast: 1.15, hs: 0.55, lp: 15, wind: 8, windDir: 0, gust: 3.2, detail: 1.1, foam: 0.6, streak: 0.1, rain: 0.5, lightning: 0.05, skyRot: ROT },
  typhoon: { sky: 'night', gain: 0.60, boost: 1.5, sunAz: 140, sunEl: 40, sun: [0.62, 0.75, 1], sunI: 0.5, fog: 0.00115, scatter: [0.021, 0.066, 0.078], exposure: 2.1, contrast: 1.15, hs: 5.4, lp: 116, wind: 20, windDir: 0.7, gust: 7, detail: 1.15, foam: 0.60, streak: 0.45, rain: 1, lightning: 0.16, skyRot: 2.4 },
}
ShaderStore.ShadersStore['skydomeVertexShader'] = `precision highp float;attribute vec3 position;uniform mat4 world,viewProjection;varying vec3 vD;void main(){vD=position;gl_Position=viewProjection*world*vec4(position,1.);}`
// uP.w < .5 時接海平線霧、閃電照亮雲層。
ShaderStore.ShadersStore['skydomeFragmentShader'] = `precision highp float;varying vec3 vD;uniform sampler2D uSky;uniform samplerCube uEnv;uniform vec4 uP;uniform vec4 uFlash;uniform vec3 uSunDir,uSunCol;uniform float uT,uStorm;
${TONE}
void main(){vec3 d=normalize(vD);float el=asin(clamp(d.y,0.,1.));float az=atan(d.x,d.z)+uP.x+uT*.0011;vec2 uv=vec2(fract(az*.15915494),clamp(sqrt(el*.63661977),.004,.998));
 vec3 c=textureLod(uSky,uv,0.).rgb;c=pow(c,vec3(2.2))*uP.y*uP.z;float l=dot(c,vec3(.3,.6,.1));
 vec3 fl=vec3(.72,.82,1.)*uFlash.w;
 if(uP.w<.5){
  float g=max(dot(d,normalize(uFlash.xyz)),0.);float tex=clamp(l/(uP.y*.30)+.25,.2,1.8);c+=fl*tex*(.10+.9*pow(g,4.)+2.2*pow(g,40.));
  vec3 fc=textureLod(uEnv,normalize(vec3(d.x,.035,d.z)),2.5).rgb+fl*.20;c=mix(fc,c,smoothstep(-.002,.055,d.y));
  c=mix(c,vec3(.048,.064,.085)*(.8+.36*l)+fl*(.24+.8*g),uStorm);
  float s=max(dot(d,uSunDir),0.);c+=uSunCol*(smoothstep(.99985,.99995,s)*30.+pow(s,900.)*.8)*clamp(1.6-l*1.1,0.,1.)*step(2.,uSunCol.x);
 } else if(d.y<0.)c=pow(textureLod(uSky,vec2(uv.x,.05),0.).rgb,vec3(2.2))*uP.y*uP.z*mix(1.,.16,smoothstep(-.04,-.35,d.y));
 if(uTone.w>.5)c=vec3(mix(.026,.010,clamp(d.y*3.,0.,1.)));
 gl_FragColor=outC(c,1.);gl_FragColor.rgb+=(dith(gl_FragCoord.xy)-.5)/255.;}`
export class Env {
  sunDir = new Vector3(0, 1, 0); sunCol = new Vector3(1, 1, 1); amb = new Vector3(0.2, 0.2, 0.2); scatter = new Vector3(); sea = new Vector4()
  flash = new Vector4(0, 0.3, 1, 0); tone = new Vector4(1, 1.1, 0, 0); fog = 0.0003; cube: BaseTexture | null = null
  w: Weather = WEATHER.clear; ir = false
  dome: Mesh; mat: ShaderMaterial; light: DirectionalLight; fill: DirectionalLight
  wind = new Vector3(); gust = new Vector3(); gustLevel = 0; time = 0
  /** 打雷的方位：對著玩家要去的方向，閃一下就看到前面的海 */ face: number | null = null
  onLightning: (dist: number, dir: Vector3) => void = () => {}
  private curves = new ColorCurves(); private horizon: Color3[] = []; private p = new Vector4(); private flashT = 9; private flashA = 0; private nextL = 8; private probe: ReflectionProbe | null = null; /** 還沒拍好環境前的替身，避免取樣器型別衝突與回授迴圈 */ blank: RawCubeTexture; private cache = new Map<string, Texture>(); private envI = 1; private sh!: SphericalHarmonics; private gT = 0; private gA = 0; private gDir = 0
  constructor(private scene: Scene, public waves: Waves) {
    this.dome = CreateSphere('sky', { diameter: 2, segments: 24 }, scene); this.dome.scaling.setAll(6500); this.dome.infiniteDistance = true; this.dome.isPickable = false; this.dome.alwaysSelectAsActiveMesh = true
    this.mat = new ShaderMaterial('skydome', scene, 'skydome', { attributes: ['position'], uniforms: ['world', 'viewProjection', 'uP', 'uFlash', 'uSunDir', 'uSunCol', 'uTone', 'uT', 'uStorm'], samplers: ['uSky', 'uEnv'] })
    this.mat.setVector4('uP', this.p).setVector4('uFlash', this.flash).setVector3('uSunDir', this.sunDir).setVector3('uSunCol', this.sunCol).setVector4('uTone', this.tone)
    this.mat.backFaceCulling = false; this.mat.disableDepthWrite = true; this.dome.material = this.mat; this.dome.renderingGroupId = 0; this.dome.alphaIndex = -1
    this.light = new DirectionalLight('sun', new Vector3(0, -1, 0), scene); this.fill = new DirectionalLight('flash', new Vector3(0, -1, 0), scene); this.fill.intensity = 0; this.fill.diffuse = new Color3(0.72, 0.82, 1)
    this.blank = new RawCubeTexture(scene, Array.from({ length: 6 }, () => new Uint8Array([90, 100, 110, 255])), 1); this.mat.setTexture('uEnv', this.blank)
    const ip = scene.imageProcessingConfiguration; ip.toneMappingEnabled = true; ip.toneMappingType = ImageProcessingConfiguration.TONEMAPPING_ACES; ip.colorCurvesEnabled = true; ip.colorCurves = this.curves; /* 熱像時把飽和度歸零，不必用整個畫面的網頁濾鏡；一開始就打開，切換時才不會重編著色器 */ scene.fogMode = Scene.FOGMODE_EXP2
  }
  /** 目前是哪個天候（含條件），相同就不必重拍環境 */ private key = ''; /** 飛行中改過風浪：下次要重讀 */ dirty = false
  async refine() {
    const small = this.cache.get('clear')
    if (!small) return
    const sky = await loadFull(this.scene, 'tex/sky_clear.ktx2', true)
    if (!sky) return
    if (this.cache.get('clear') !== small) { sky.dispose(); return }
    sky.wrapU = Texture.WRAP_ADDRESSMODE; sky.wrapV = Texture.CLAMP_ADDRESSMODE
    this.cache.set('clear', sky)
    this.mat.setTexture('uSky', sky)
    small.dispose()
    // 反射探針的預濾波只在換景時重做，不在飛行中重設光照或編譯著色器。
    this.dirty = true
  }
  private moonlight=false
  async load(name: string, mod: WeatherMod = {}, quick = false) {
    const key = name + JSON.stringify(mod); if (key === this.key && !this.dirty) { this.time = 0; this.flashT = 9; this.nextL = 5; return } this.key = ''; this.dirty = false
    const b = WEATHER[name], w = (this.w = { ...b, fog: b.fog * (mod.fog ?? 1), gust: b.gust * (mod.gust ?? 1), wind: b.wind * (mod.wind ?? 1), hs: b.hs * (mod.hs ?? 1) }), s = this.scene; this.time = 0; this.flashT = 9; this.nextL = 5
    this.moonlight=!!mod.moonlight
    if(this.moonlight){w.gain=.75; w.boost=1.41; w.sunI=.49; w.sunEl=27}
    let t = this.cache.get(w.sky); if (!t) { const get = () => new Promise<Texture>((ok, no) => { const x = new Texture(quick ? new URL('../../assets_src/tex/sky_clear_h.webp', import.meta.url).href : `tex/sky_${w.sky}.ktx2`, s, true, true, Texture.BILINEAR_SAMPLINGMODE, () => ok(x), (m) => { x.dispose(); no(new Error(m)) }) }); t = await get().catch(get).catch(() => this.plainSky(w.sky)); t.wrapU = Texture.WRAP_ADDRESSMODE; t.wrapV = Texture.CLAMP_ADDRESSMODE; for (const [k, v] of this.cache) if (k !== w.sky) { v.dispose(); this.cache.delete(k) } this.cache.set(w.sky, t) }
    const az = w.sunAz * DEG - w.skyRot, el = w.sunEl * DEG
    this.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); this.light.direction = this.sunDir.negate(); this.light.intensity = w.sunI; this.light.diffuse = new Color3(...w.sun); this.light.specular = this.light.diffuse
    this.sunCol.set(w.sun[0], w.sun[1], w.sun[2]).scaleInPlace(w.sunI); this.scatter.set(...w.scatter); this.sea.set(w.detail, w.foam, w.streak, w.rain); this.fog = w.fog; s.fogDensity = w.fog; this.tone.x = w.exposure; this.tone.y = w.contrast
    s.imageProcessingConfiguration.exposure = w.exposure; s.imageProcessingConfiguration.contrast = w.contrast
    // 風眼沿用晴天的天光，浪長和細浪另依暴風海況設定，浮力也使用同一組波。
    if(w.hs>=4){w.lp=Math.max(106,w.lp); this.sea.x=Math.min(.66,w.detail);this.sea.z=0}
    this.waves.set(w.hs, w.lp, w.windDir); this.wind.set(Math.sin(w.windDir) * w.wind, 0, Math.cos(w.windDir) * w.wind)
    this.p.set(w.skyRot, w.gain, w.boost, 1); this.mat.setTexture('uSky', t); this.push()
    await this.analyse(`tex/s_${w.sky}.webp`, w)
    // 把天空拍成環境貼圖並預濾波，海面反射與機身反光都用同一個天空。每次換天候都用新的 probe：預濾波會把內部貼圖換掉，舊的畫布不能再用。
    const old = this.probe, oldCube = this.cube, probe = new ReflectionProbe('env', 128, s, true, true, true), rt = probe.cubeTexture; probe.renderList!.push(this.dome); probe.position.setAll(0)
    this.dome.infiniteDistance = false; this.dome.position.setAll(0); this.dome.computeWorldMatrix(true); this.mat.setTexture('uEnv', this.blank)
    const saved = this.tone.clone(); this.tone.z = 1; this.tone.w = 0; this.push()
    try {
      await this.mat.forceCompilationAsync(this.dome); rt.render()
      await mobileFilter(new HDRFiltering(s.getEngine()), s.getEngine()).prefilter(rt)
    } catch (err) {
      probe.dispose()
      this.mat.setTexture('uEnv',oldCube ?? this.blank)
      throw err
    } finally {
      this.tone.copyFrom(saved); this.p.w = 0; this.dome.infiniteDistance = true
    }
    // 用一般貼圖包起來，場景就不會每次把 probe 當成要重畫的畫布
    const c = new BaseTexture(s, rt.getInternalTexture()); c.coordinatesMode = Texture.CUBIC_MODE; c.gammaSpace = false; c.sphericalPolynomial = SphericalPolynomial.FromHarmonics(this.sh); c.name = 'envCube'
    s.environmentTexture = c; this.cube = c; this.probe = probe; this.mat.setTexture('uEnv', c); this.push(); s.customRenderTargets = s.customRenderTargets.filter((x) => x !== rt)
    if (old) { const k = s.textures.indexOf(oldCube!); if (k >= 0) s.textures.splice(k, 1); old.dispose() }
    this.key = key
  }
  /** CPU 端讀天空：算環境光球諧係數與各方位海平線顏色 */
  /** 天空圖讀不到（網路斷、解碼器起不來）：退回小張的預覽圖，再不行用單色；一定飛得了，不會停在黑幕 */
  private async plainSky(sky: string) { const s = this.scene, one = () => RawTexture.CreateRGBATexture(new Uint8Array([120, 130, 140, 255]), 1, 1, s, false, false); return new Promise<Texture>((ok) => { const x = new Texture(`tex/s_${sky}.webp`, s, true, true, Texture.BILINEAR_SAMPLINGMODE, () => ok(x), () => { x.dispose(); ok(one()) }) }) }
  private async analyse(url: string, w: Weather) {
    const im = await bitmap(url).catch(() => null), W = 128, H = 32, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true })!; if (im) { x.drawImage(im, 0, 0, W, H); im.close() } else { x.fillStyle = '#788289'; x.fillRect(0, 0, W, H) } const d = x.getImageData(0, 0, W, H).data
    const sh = new SphericalHarmonics(), lin = (v: number) => Math.pow(v / 255, 2.2) * w.gain * w.boost, col = new Color3(), dir = new Vector3(); this.horizon = []; const am = new Vector3()
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const v = 1 - (j + 0.5) / H, el = v * v * Math.PI / 2, de = 2 * v / H * Math.PI / 2, az = (i + 0.5) / W * 2 * Math.PI - w.skyRot, o = (j * W + i) * 4; dir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); col.set(lin(d[o]), lin(d[o + 1]), lin(d[o + 2]))
      const da = de * Math.cos(el) * 2 * Math.PI / W; sh.addLight(dir, col, da); am.x += col.r * da * dir.y; am.y += col.g * da * dir.y; am.z += col.b * da * dir.y
      dir.y = -dir.y; const g = new Color3(w.scatter[0] * 3 + col.r * 0.12, w.scatter[1] * 3 + col.g * 0.12, w.scatter[2] * 3 + col.b * 0.12); sh.addLight(dir, g, da)
    }
    sh.convertIncidentRadianceToIrradiance(); sh.convertIrradianceToLambertianRadiance(); this.sh = sh; this.amb.copyFrom(am).scaleInPlace(1 / Math.PI)
    for (let i = 0; i < 32; i++) { let r = 0, g = 0, b = 0; for (let k = 0; k < 8; k++) for (let j = H - 9; j < H - 4; j++) { const o = (j * W + ((i * 4 + k) % W)) * 4; r += lin(d[o]); g += lin(d[o + 1]); b += lin(d[o + 2]) } this.horizon.push(new Color3(r / 40, g / 40, b / 40)) }
  }
  /** 熱像：畫面轉灰、對比加強 */
  setIR(on: boolean) { this.ir = on; this.curves.globalSaturation = on ? -100 : 0; const k = this.w.contrast + (on ? 0.42 : 0); this.tone.y = k; this.scene.imageProcessingConfiguration.contrast = k; this.envI = on ? 0.35 : 1; this.syncLight() }
  private push() { this.mat.setFloat('uT', this.time); this.mat.setFloat('uStorm',this.w.sky==='clear' ? this.w.rain : 0) }
  /** 爆炸的閃光 */
  bang() { this.flashT = 0; this.flashA = 1.6 }
  strike(dist = 900 + Math.random() * 2600, az = this.face === null ? Math.random() * 6.283 : this.face + (Math.random() - 0.5) * 1.5) { this.flashT = 0; this.flashA = clamp(1.7 - dist / 3000, 0.45, 1.5); this.flash.x = Math.sin(az); this.flash.y = 0.22; this.flash.z = Math.cos(az); this.onLightning(dist, new Vector3(Math.sin(az), 0, Math.cos(az))) }
  triggerGust(a: number, dir = this.w.windDir + (Math.random() - 0.5) * 1.4) { this.gA = a; this.gT = 0; this.gDir = dir }
  update(dt: number, viewDir: Vector3) {
    const w = this.w; this.time += dt; const t = this.time
    if (w.lightning > 0) { this.nextL -= dt; if (this.nextL < 0) { this.strike(); this.nextL = -Math.log(Math.random() + 0.02) / w.lightning * 0.8 + 2.5 } }
    this.flashT += dt; const f = this.flashT; let a = 0; if (f < 2) { a = Math.exp(-f * (this.moonlight?1.38:2.3)) * 0.62 * smooth(2, 1.5, f) + (f < 0.07 ? 0.9 : 0) + (f > 0.2 && f < 0.27 ? 0.6 : 0) } /* 閃兩下再慢慢暗：看得清海面，也不會連閃傷眼 */ this.flash.w = a * this.flashA * 0.55
    if (this.flash.w || this.fill.intensity) { this.fill.direction.set(-this.flash.x, -0.55, -this.flash.z); this.fill.intensity = this.flash.w * 5 }
    // 陣風：連續亂流＋偶發強陣風
    const n = (s: number, k: number) => Math.sin(t * s + k) * 0.5 + Math.sin(t * s * 2.17 + k * 1.7) * 0.3 + Math.sin(t * s * 4.31 + k * 2.9) * 0.2
    this.gT += dt; const ev = this.gA * Math.max(0, Math.sin(clamp(this.gT / 3.6) * Math.PI)); const g = w.gust; this.gustLevel = ev / Math.max(1, g)
    this.gust.set(n(0.61, 1.3) * g + Math.sin(this.gDir) * ev, n(0.83, 4.1) * g * 0.28, n(0.53, 2.2) * g + Math.cos(this.gDir) * ev); if (Math.random() < dt / 9 && this.gT > 5) this.triggerGust(g * (0.8 + Math.random() * 0.7))
    this.viewAz = Math.atan2(viewDir.x, viewDir.z)
    this.syncLight()
  }
  private viewAz = 0
  private syncLight() {
    const w = this.w, az = ((this.viewAz + w.skyRot) / (2 * Math.PI) % 1 + 1) % 1 * 32 - 1, i = Math.floor(az), k = az - i, H = this.horizon; if (H.length) { const p = H[(i + 32) % 32], q = H[(i + 33) % 32], fl = this.flash.w * 0.2; const L = (x: number, y: number, m: number) => Math.pow(x + (y - x) * k + fl * m, 1 / 2.2); if (this.ir) this.scene.fogColor.set(0.33, 0.33, 0.33); else this.scene.fogColor.set(L(p.r, q.r, 0.72), L(p.g, q.g, 0.82), L(p.b, q.b, 1)) }
    this.scene.environmentIntensity = this.envI * (1 + this.flash.w * 2.2); this.light.intensity = this.ir ? 0 : w.sunI; this.tone.w = this.ir ? 1 : 0
    this.push()
  }
}
