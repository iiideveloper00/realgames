// 大氣：太陽位置、天空、藍色日落、霧、環境光照。天空公式同時給天空球、霧、反射貼圖與球諧光使用，所以顏色永遠一致。
import { Scene } from '@babylonjs/core/scene'
import { TONE_GLSL, TONE_U, toned } from './tone'
import { Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Effect } from '@babylonjs/core/Materials/effect'
import { CreateSphere } from '@babylonjs/core/Meshes/Builders/sphereBuilder'
import { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { EffectRenderer, EffectWrapper } from '@babylonjs/core/Materials/effectRenderer'
import { SphericalHarmonics, SphericalPolynomial } from '@babylonjs/core/Maths/sphericalPolynomial'
import { Constants } from '@babylonjs/core/Engines/constants'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import type { RenderTargetWrapper } from '@babylonjs/core/Engines/renderTargetWrapper'
import '@babylonjs/core/Materials/Textures/baseTexture.polynomial'
import '@babylonjs/core/Engines/Extensions/engine.renderTarget'
import '@babylonjs/core/Engines/Extensions/engine.renderTargetCube'

export const SOL_HOURS = 24          // 介面用「火星時」：把一個太陽日（24 小時 39 分）分成 24 份
const LAT = 40 * Math.PI / 180, DEC = 8 * Math.PI / 180

/** 天空輻射亮度。uSun = 太陽方向；uSky = (沙塵暴 0..1, 白天量, 黃昏量, 夜光)。b = 模糊量（反射用） */
export const SKY_GLSL = `
vec3 skyCol(vec3 d, vec3 sun, vec4 k, float b){
  float h=max(d.y,0.),hz=pow(1.-h,3.2);
  // 深夜的日光和暮光係數為零，天空和每個 PBR 頂點都可以略過日暈。
  if(k.y==0. && k.z==0.)return mix(vec3(.0075,.0085,.0125)*k.w*(.6+1.04*hz),vec3(.36,.165,.070)*(.75+.45*h)*.006,k.x);
  float mu=clamp(dot(d,sun),-1.,1.), ang=acos(mu*.99999);
  vec3 dayC=mix(vec3(.300,.196,.118),vec3(.640,.452,.300),hz);
  vec3 dusk=mix(vec3(.050,.040,.040),vec3(.255,.165,.110),hz)*(.55+.45*mu);
  vec3 c=mix(dusk*k.z,dayC,k.y);
  float w=1.+b*3.;
  c+=vec3(.62,.56,.48)*k.y*(exp(-ang*7./w)*.75/w+exp(-ang*2.2)*.22);
  c+=k.z*(vec3(.16,.33,.62)*exp(-ang*ang*9./w)*.90/w+vec3(.42,.62,.90)*exp(-ang*11./w)*1.0/w)*smoothstep(-.32,.02,sun.y+.12);
  c+=vec3(.0075,.0085,.0125)*k.w*(.6+1.04*hz);
  vec3 st=vec3(.36,.165,.070)*(.75+.45*h)*(k.y*.62+k.z*.10+.006);
  return mix(c,st,k.x);
}`
function skyJS(d: Vector3, s: Vector3, k: number[], out: Color3) {
  const h = Math.max(d.y, 0), mu = Math.max(-1, Math.min(1, Vector3.Dot(d, s))), ang = Math.acos(mu * .99999), hz = (1 - h) ** 3.2
  const [st, dy, du, ni] = k, sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
  const mix = (a: number, b: number, t: number) => a + (b - a) * t, dk = (.55 + .45 * mu) * du, lo = sm(-.32, .02, s.y + .12)
  const a1 = Math.exp(-ang * 7) * .75 + Math.exp(-ang * 2.2) * .22, g1 = Math.exp(-ang * ang * 9) * .90, g2 = Math.exp(-ang * 11) * 1.0, sv = (.75 + .45 * h) * (dy * .62 + du * .1 + .006), nn = ni * (.6 + 1.04 * hz)
  const f = (z: number, hr: number, dz: number, dh: number, a: number, b1: number, b2: number, n: number, sc: number) =>
    mix(mix(mix(dz, dh, hz) * dk, mix(z, hr, hz), dy) + a * dy * a1 + du * (b1 * g1 + b2 * g2) * lo + n * nn, sc * sv, st)
  out.set(f(.3, .64, .05, .255, .62, .16, .42, .0075, .36), f(.196, .452, .04, .165, .56, .33, .62, .0085, .165), f(.118, .3, .04, .11, .48, .62, .9, .0125, .07))
}

Effect.ShadersStore.marsSkyVertexShader = `precision highp float;attribute vec3 position;uniform mat4 worldViewProjection;varying vec3 vD;
void main(){vD=position;vec4 p=worldViewProjection*vec4(position,1.);gl_Position=p.xyww;}`   // 貼在最遠處、最後才畫：被地面擋住的天空就不必算
Effect.ShadersStore.marsSkyFragmentShader = `precision highp float;varying vec3 vD;uniform vec3 uSun;uniform vec4 uSky;uniform vec4 uMoon;uniform vec4 uEarth;uniform float uT,uTrail;uniform mat4 uStar;uniform vec3 uBand;
${SKY_GLSL}${TONE_GLSL}
float h3(vec3 p){p=fract(p*.3183+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
void main(){vec3 d=normalize(vD);vec3 c=skyCol(d,uSun,uSky,0.);
 float vis=1.-uSky.x;
 if(uTrail>0. && d.y>0.){
   // 谷口尚有一線橙光。兩顆衛星位置固定在天球上，轉頭時不跟鏡頭走。
   c+=vec3(.146,.052,.017)*exp(-d.y*9.)+vec3(.009,.024,.065)*exp(-d.y*3.);
   vec2 sky=d.xy/max(.01,d.z);
   vec2 o=uTrail>1.5?vec2(-.22,.199):vec2(.487,.224);
   for(int j=0;j<2;j++){
     vec2 q=j==0?(sky-o)*vec2(54.,61.):(sky-o-vec2(.078,.055))*107.;
     float r=dot(q,q);
     if(r<12.){
       float phase=max(0.,dot(vec3(q,sqrt(max(0.,1.-r))),vec3(-.75,.42,.48)));
       c+=vec3(.86,.74,.57)*((.07+phase)*(1.-smoothstep(.72,1.18,r))+.046*exp(-r*.52));
     }
   }
 }
 // 火星上看到的太陽只有地球上的三分之二大
 if(uSun.y>-.037 && d.y>-.03 && dot(d,uSun)>.9999){float disc=smoothstep(.0064,.0048,acos(clamp(dot(d,uSun),-1.,1.)));float low=smoothstep(.0,.35,uSun.y);
 c+=disc*mix(vec3(2.2,2.7,3.4),vec3(26.,24.,21.),low)*vis*vis*smoothstep(-.03,-.005,d.y);}
 float night=uSky.w*vis;
 if(night>.02 && d.y>-.02){vec3 e=(uStar*vec4(d,0.)).xyz;vec3 q=e*170.;vec3 id=floor(q);float r=h3(id);vec3 f=fract(q)-.5;float s=0.;
  if(r>(uTrail>0.?.947:.985) && dot(f,f)<.09){float tw=.8+.2*sin(uT*2.+r*400.);
  s=smoothstep(uTrail>0.?.947:.985,1.,r)*(1.-smoothstep(.0,.30,length(f)))*(.35+1.5*pow(fract(r*917.),6.))*tw;}
  float b=dot(e,uBand)*4.2;float band=exp(-b*b);vec3 g=e*9.;float n=.5+.5*sin(g.x*1.7+sin(g.y*2.3+g.z))*sin(g.z*2.1+sin(g.x*1.3));
  c+=night*smoothstep(-.02,.18,d.y)*(vec3(1.,.95,.9)*s*.8+vec3(.020,.018,.022)*band*(.45+.8*n));}
 // 火衛一：又小又不圓，自西向東飛快移動；地球：像一顆藍白色的亮星
 vec3 m=d-uMoon.xyz;float md=length(m*vec3(1.,1.35,1.));if(uTrail==0. && dot(d,uMoon.xyz)>0.)c+=smoothstep(.0034,.0026,md)*vec3(.36,.32,.29)*uMoon.w*vis;
 if(uEarth.w>0. && d.y>0. && dot(d,uEarth.xyz)>.998){float ed=acos(clamp(dot(d,uEarth.xyz),-1.,1.));c+=(smoothstep(.0022,.0004,ed)*2.4+exp(-ed*520.)*.35)*vec3(.72,.86,1.)*uEarth.w*vis*smoothstep(0.,.05,d.y);}
 c=tone(c);if(uTM.x>0.)c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/200.;gl_FragColor=vec4(c,1.);}`   // 直接輸出 8 位元時加一點抖動，天空的漸層才不會一圈一圈

export class Atmosphere {
  sun = new Vector3(0, 1, 0)          // 指向太陽
  k = [0, 1, 0, 0]                    // 給著色器的天空參數
  storm = 0; stormTarget = 0; stormRate = .06
  nightTrail = 0; canyon = false; hour = 9; density = .00042
  light: DirectionalLight; dome: Mesh; mat: ShaderMaterial; env: BaseTexture
  exposure = 1; cave = 0
  /** 飛得多高（0 地面、1 快到太空）：天空變黑、星星露出來，地面照樣亮 */
  alt = 0
  /** 給地面物體用的天空參數：在洞裡沒有天光 */
  get kg() { return this.cave ? DARK : this.k }
  readonly fog = [0, 0, 0, 0]
  /** 給著色器用的天空、霧參數（每影格更新，直接拿去用） */
  readonly v0 = new Vector4(); readonly vk = new Vector4(); readonly vf = new Vector4(); private v1 = new Vector4(); private v2 = new Vector4(); private ve = new Vector3()
  private rt: RenderTargetWrapper; private er: EffectRenderer; private ew: EffectWrapper; private step = 0; private envSun = new Vector3(); private envK = [9, 9, 9, 9]
  private dirs: Vector3[] = []; private t = 0
  static size = 64

  constructor(private scene: Scene) {
    const engine = scene.getEngine()
    this.light = new DirectionalLight('sun', new Vector3(0, -1, 0), scene); this.light.shadowMinZ = 1; this.light.shadowMaxZ = 260
    this.dome = CreateSphere('sky', { diameter: 2, segments: 24, sideOrientation: 1 }, scene)
    this.mat = toned(new ShaderMaterial('sky', scene, 'marsSky', { attributes: ['position'], uniforms: ['worldViewProjection', 'uSun', 'uSky', 'uMoon', 'uEarth', 'uT', 'uTrail', 'uStar', 'uBand', ...TONE_U] }))
    this.mat.backFaceCulling = false; this.mat.disableDepthWrite = true
    this.dome.material = this.mat; this.dome.infiniteDistance = true; this.dome.isPickable = false; this.dome.applyFog = false; this.dome.scaling.setAll(5000); this.dome.alwaysSelectAsActiveMesh = true
    this.dome.renderingGroupId = 0; this.dome.alphaIndex = -1000
    const S = Atmosphere.size
    this.rt = engine.createRenderTargetCubeTexture(S, { generateMipMaps: true, type: Constants.TEXTURETYPE_HALF_FLOAT, format: Constants.TEXTUREFORMAT_RGBA, samplingMode: Constants.TEXTURE_TRILINEAR_SAMPLINGMODE, generateDepthBuffer: false })
    engine.updateTextureSamplingMode(Constants.TEXTURE_TRILINEAR_SAMPLINGMODE, this.rt.texture!, true)
    // 手機的瀏覽器核心：縮小層是自動產生的方塊圖，要一次配好全部的縮小層（texStorage2D）才能往縮小層畫（電腦可以），粗糙面的反光會全錯
    { const E = engine as any; if (E.getCaps().textureHalfFloatRender) { const gl = E._gl as WebGL2RenderingContext, T = gl.TEXTURE_CUBE_MAP, h = (this.rt.texture! as any)._hardwareTexture, old = h.underlyingResource, t = gl.createTexture(); E._bindTextureDirectly(T, null, true); gl.bindTexture(T, t); gl.texStorage2D(T, Math.floor(Math.log2(S)) + 1, gl.RGBA16F, S, S); gl.texParameteri(T, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(T, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(T, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.bindTexture(T, null); h.set(t); gl.deleteTexture(old) } }
    this.env = new BaseTexture(scene, this.rt.texture); this.env.name = 'skyEnv'; (this.env as any).isCube = true; this.env.gammaSpace = false; this.env.coordinatesMode = Texture.CUBIC_MODE
    this.env.lodGenerationScale = .8; (this.env as any)._prefiltered = true; this.env.getReflectionTextureMatrix = () => idm
    this.er = new EffectRenderer(engine)
    this.ew = new EffectWrapper({
      engine, name: 'marsEnv', uniformNames: ['uSun', 'uSky', 'up', 'right', 'front', 'uA'],
      vertexShader: `attribute vec2 position;varying vec3 vD;uniform vec3 up;uniform vec3 right;uniform vec3 front;void main(){vD=mat3(up,right,front)*vec3(position,1.);gl_Position=vec4(position,0.,1.);}`,
      fragmentShader: `precision highp float;varying vec3 vD;uniform vec3 uSun;uniform vec4 uSky;uniform float uA;${SKY_GLSL}
// 反射裡也要有遠山和地面起伏，面罩和金屬才不會只剩天地兩塊色
vec3 envc(vec3 d){vec3 s=skyCol(d,uSun,uSky,uA);float az=atan(d.z,d.x),q=.02+uA*.5,rg=.115+.045*sin(az*3.+1.)+.032*sin(az*7.+2.3)+.020*sin(az*15.+.7)+.012*sin(az*31.);float g=smoothstep(rg+q,rg-q,d.y);if(g<=0.)return s;
 vec3 up=skyCol(vec3(0.,1.,0.),uSun,uSky,1.);vec3 gr=vec3(.36,.19,.105)*(up*1.1+vec3(1.,.86,.7)*uSky.y*(1.-uSky.x)*max(uSun.y,0.)*.85);float hz=smoothstep(-.02,.03,d.y),dn=max(-d.y,0.);vec2 k=d.xz/max(dn,.05);
 gr*=mix(1.+.16*sin(k.x*1.7+sin(k.y*1.1)*1.3)*sin(k.y*2.1+k.x*.6)*smoothstep(.06,.3,dn),.74+.30*max(dot(normalize(vec2(sin(az*9.),cos(az*9.)+.001)),normalize(uSun.xz+.001)),0.),hz)*(1.-.45*smoothstep(.72,.98,dn));
 return mix(s,mix(gr,s,mix(.10*exp(-dn*9.),.42,hz)),g);}
void main(){vec3 n=normalize(vD);vec3 t=normalize(abs(n.y)<.9?cross(n,vec3(0.,1.,0.)):cross(n,vec3(1.,0.,0.)));vec3 b=cross(n,t);vec3 c=envc(n);float w=1.;
 for(int i=0;i<14;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/14.)*uA*1.6;c+=envc(normalize(n+(t*cos(a)+b*sin(a))*r));w+=1.;}
 gl_FragColor=vec4(c/w,1.);}`,
    })
    for (let i = 0; i < 180; i++) { const y = 1 - (i + .5) / 90, r = Math.sqrt(1 - y * y), a = i * 2.39996323; this.dirs.push(new Vector3(Math.cos(a) * r, y, Math.sin(a) * r)) }
    scene.environmentTexture = this.env
  }
  /** 依火星時算太陽方向：東(+x)升、南(-z)中天、西(-x)落 */
  static sunDir(hour: number, out: Vector3) {
    const H = (hour - 12) / SOL_HOURS * Math.PI * 2, sl = Math.sin(LAT), cl = Math.cos(LAT), sd = Math.sin(DEC), cd = Math.cos(DEC)
    const y = sl * sd + cl * cd * Math.cos(H), e = -cd * Math.sin(H), n = cl * sd - sl * cd * Math.cos(H)
    return out.set(e, y, n).normalize()
  }
  /** 光學厚度 → 直射日照比例 */
  get direct() { return Math.max(0, this.sun.y) > 0 ? Math.exp(-(.35 + this.storm * 5.2) / Math.max(.12, this.sun.y)) * 1.45 : 0 }
  /** turn：這一格會重畫陰影，光的方向才可以動（不然陰影會晃） */
  update(dt: number, turn = true) {
    this.t += dt
    this.storm += Math.max(-this.stormRate * dt, Math.min(this.stormRate * dt, this.stormTarget - this.storm))
    Atmosphere.sunDir(this.hour, this.sun)
    const y = this.sun.y, sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
    const day = sm(.02, .42, y), dusk = sm(-.30, .06, y) , st = sm(0, 1, this.storm)
    const K = this.k; K[0] = st * .97; K[1] = day; K[2] = dusk; K[3] = 1 - sm(-.24, .0, y)
    const li = this.light, sh = sm(-.035, .05, y)
    // 太陽落到地平線下時由微弱的星光／火衛一代替，方向保持向下，避免從地底打光
    const L = this.sun, night = y < -.035; if (turn) (night ? li.direction.set(.42, -.80, .43) : li.direction.set(-L.x, -Math.max(L.y, .045), -L.z)).normalize()
    const vis = Math.exp(-st * 4.2)
    li.intensity = (.10 + 3.5 * Math.pow(sm(0, .55, y), .75)) * sh * vis
    li.diffuse.set(1, .88 + .06 * (1 - day), .74 + .24 * (1 - day)); li.specular.copyFrom(li.diffuse)
    // 夜裡：火衛一與星光的微弱冷光，加上放大的環境光，讓人看得見路
    if (night) { li.intensity = (this.canyon ? .34 : .16) * this.k[3] * vis; li.diffuse.set(.62, .76, 1); li.specular.copyFrom(li.diffuse) } this.scene.environmentIntensity = 1 + .9 * (1 - day) + 3.6 * this.k[3] + st * .5
    this.exposure = 1.18 + (1 - day) * .52 + (1 - dusk) * 1.7 + st * .75
    if (this.cave) { li.intensity = 0; this.scene.environmentIntensity = .05; this.exposure = 1.9 }
    const f = this.fog; f[0] = this.density + st * st * .030; f[1] = .012 * (1 - st); f[2] = st; f[3] = this.t; if (this.cave) { f[0] = .006; f[1] = .0001; f[2] = .32 }
    if (this.canyon && night && !this.cave) {
      // 斜射冷光保留近處岩脊，谷底懸塵讓遠方的稜線逐層淡掉。
      f[0] += .0014 * K[3] * vis
      this.scene.environmentIntensity += 1.35 * K[3] * vis
    }
    this.vf.set(f[0], f[1], f[2], f[3]); const q = this.kg; this.vk.set(q[0], q[1], q[2], q[3])
    const m = this.mat
    m.setFloat('uTrail', this.nightTrail)
    if (this.nightTrail) {
      li.intensity += .32*K[3]; li.diffuse.set(.49,.69,1)
      this.scene.environmentIntensity += 1.55*K[3]
    }
    m.setVector3('uSun', this.sun); const a = this.alt; m.setVector4('uSky', this.v0.set(K[0] * (1 - a), K[1] * (1 - a), K[2] * (1 - a), Math.max(K[3], a * .8))); m.setFloat('uT', this.t)
    // 火衛一繞火星只要 7.65 小時，比火星自轉快，所以由西升、向東落
    const pa = this.hour / 24.65 * Math.PI * 2 * (24.65 / 7.65 - 1) * .5 + 2.2; m.setVector4('uMoon', this.v1.set(-Math.cos(pa) * .8, Math.sin(pa) * .75, -.55, Math.sin(pa) > 0 ? .35 + .65 * K[3] : 0))
    const e = Atmosphere.sunDir(this.hour - 1.9, this.ve); e.y += .04; e.normalize(); m.setVector4('uEarth', this.v2.set(e.x, e.y, e.z, Math.max(0, K[3] - .1)))
    this.refreshEnv()
  }
  /** 每影格只重畫反射貼圖的一兩個小面，攤平成本 */
  private refreshEnv(all = false) {
    const d = Math.abs(this.envSun.x - this.sun.x) + Math.abs(this.envSun.y - this.sun.y) + Math.abs(this.envK[0] - this.k[0]) + Math.abs(this.envK[1] - this.k[1]) + Math.abs(this.envK[2] - this.k[2]) + Math.abs(this.envK[3] - this.k[3])
    if (this.step === 0 && d < .02 && !all) return
    if (!this.ew.effect.isReady()) return
    if (this.step === 0) { this.envSun.copyFrom(this.sun); this.envK = [...this.k]; this.sh() }
    const eng = this.scene.getEngine(), S = Atmosphere.size, mips = Math.log2(S) + 1, total = mips * 6
    let n = all ? total : 2
    this.er.saveStates(); this.er.setViewport()
    while (n-- > 0 && this.step < total) {
      const face = this.step % 6, lod = Math.floor(this.step / 6)
      eng.bindFramebuffer(this.rt, face, undefined, undefined, true, lod); this.er.applyEffectWrapper(this.ew)
      const ef = this.ew.effect, F = FACES[face]
      ef.setVector3('up', F[0]); ef.setVector3('right', F[1]); ef.setVector3('front', F[2]); ef.setVector3('uSun', this.envSun); ef.setFloat4('uSky', this.envK[0], this.envK[1], this.envK[2], this.envK[3])
      ef.setFloat('uA', lod === 0 ? 0 : Math.min(1, 2 ** (lod / .8) / S)); this.er.draw(); this.step++
    }
    this.er.restoreStates(); eng.restoreDefaultFramebuffer()
    if (this.step >= total) this.step = 0
  }
  private sh() {
    const h = new SphericalHarmonics(), c = new Color3(), up = new Color3(), w = 4 * Math.PI / this.dirs.length, k = this.k
    skyJS(Vector3.UpReadOnly as Vector3, this.sun, k, up); const s = k[1] * (1 - k[0]) * Math.max(this.sun.y, 0) * .85
    for (const d of this.dirs) {
      if (d.y >= 0) skyJS(d, this.sun, k, c); else c.set(.36 * (up.r * 1.1 + s), .19 * (up.g * 1.1 + s * .86), .105 * (up.b * 1.1 + s * .7))
      h.addLight(d, c, w)
    }
    h.convertIncidentRadianceToIrradiance(); h.convertIrradianceToLambertianRadiance()
    this.env.sphericalPolynomial = SphericalPolynomial.FromHarmonics(h); this.shT++
  }
  /** 環境光換了幾次（材質看這個數字決定要不要重送） */
  shT = 0
  flushEnv() { this.step = 0; this.refreshEnv(true) }
}
import { Matrix } from '@babylonjs/core/Maths/math.vector'
const idm = Matrix.Identity(), DARK = [0, 0, 0, 0]
const V = (x: number, y: number, z: number) => new Vector3(x, y, z)
const FACES = [[V(0, 0, -1), V(0, -1, 0), V(1, 0, 0)], [V(0, 0, 1), V(0, -1, 0), V(-1, 0, 0)], [V(1, 0, 0), V(0, 0, 1), V(0, 1, 0)], [V(1, 0, 0), V(0, 0, -1), V(0, -1, 0)], [V(1, 0, 0), V(0, -1, 0), V(0, 0, 1)], [V(-1, 0, 0), V(0, -1, 0), V(0, 0, -1)]]
