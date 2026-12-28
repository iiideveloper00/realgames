import * as THREE from 'three'
import { clamp, smooth } from './config'

// ───────── 共用海水光學：所有材質共用同一組 uniform ─────────
export const SUN = new THREE.Vector3(-0.42, 0.72, -0.55).normalize()
export const U = {
  uTime: { value: 0 }, uAbove: { value: 0 }, uCamF: { value: new THREE.Vector3(0, 0, -1) }, uWL: { value: 1e4 },   // 鏡頭朝向、鏡頭所在的水面高度
  uAmb: { value: new THREE.Color() },            // 相機深度的向下光（線性）
  uSunAt: { value: new THREE.Color() },          // 直射光（焦散用）
  uAbs: { value: new THREE.Vector3(0.060, 0.027, 0.021) },
  uSunDir: { value: SUN }, uCaus: { value: null as THREE.Texture | null }, uSky: { value: null as THREE.Texture | null },
  uShaft: { value: 1 },
  uSonar: { value: new THREE.Vector4(0, 0, 0, -1) }, uSonarK: { value: 0 },
  uLampP: { value: new THREE.Vector3() }, uLampD: { value: new THREE.Vector3(0, 0, -1) }, uLampK: { value: 0 }, uLampR: { value: 38 },
  uExpo: { value: 1 }, uFlow: { value: new THREE.Vector3() }, uDay: { value: new THREE.Color(1, 1, 1) },
  uSubP: { value: new THREE.Vector3(0, 1e4, 0) },   // 潛艇位置：擋在鏡頭和潛艇之間的珊瑚會讓開
}
export const KD = new THREE.Vector3(0.058, 0.030, 0.0205)
const SCATTER = new THREE.Color(0.030, 0.165, 0.245)

export const WATER_GLSL = /* glsl */`
uniform vec3 uCamF; uniform float uWL;
/* 鏡頭剛好卡在水線上時，同一格畫面上半是空氣、下半是水：逐像素判斷，不看鏡頭中心 */
bool seaUnder(vec3 d){ return cameraPosition.y+d.y*.085/max(dot(d,uCamF),.05)<uWL; }
uniform float uTime,uAbove,uShaft,uSonarK,uLampK,uLampR; uniform vec3 uAmb,uSunAt,uAbs,uSunDir,uLampP,uLampD; uniform vec4 uSonar; uniform sampler2D uCaus;
float seaCaus(vec2 p){ vec2 q=p*.085; float a=texture2D(uCaus,q+vec2(uTime*.017,uTime*.011)).r, b=texture2D(uCaus,q*1.27-vec2(uTime*.013,uTime*.019)+.37).r; return min(a,b); }
float seaShaft(vec3 d,float maxT,int n){ float s=0.,w=0.; for(int i=0;i<6;i++){ if(i>=n)break; float t=(float(i)+.6)*7.; if(t>maxT)break; vec3 p=cameraPosition+d*t; if(p.y>0.)break;
  vec2 q=(p.xz-uSunDir.xz/uSunDir.y*1.6*p.y*.62)*.021; float k=exp(-t*.035); float g=texture2D(uCaus,q*1.35+vec2(uTime*.0035,-uTime*.002)).g; s+=k*g*g*2.1; w+=k; } return w>0.? s/w : .32; }
vec3 seaWater(vec3 d,float maxT,int n){
  float up=d.y*.5+.5; float g=mix(.12,.44,smoothstep(-.95,.25,d.y))+.25*up*up+2.2*pow(up,7.);
  vec3 sd=normalize(vec3(uSunDir.x*.66,1.05,uSunDir.z*.66)); float sg=pow(max(dot(d,sd),0.),6.);
  float sh=1.; if(uShaft>.01){ sh=1.+uShaft*(seaShaft(d,maxT,n)-.32)*(1.4+4.*sg+up); }
  return uAmb*(g+1.6*sg)*max(sh,.25);
}`
const SONAR = /* glsl */`
  if(uSonarK>.001){ float sd=distance(vSeaP,uSonar.xyz), beh=uSonar.w-sd; if(beh>-1.5){
    float ring=exp(-abs(beh)*.55), tr=exp(-max(beh,0.)*.030);
    float ct=abs(fract(vSeaP.y*.42)-.5)/max(fwidth(vSeaP.y*.42),.0001); float line=1.-smoothstep(.0,1.6,.5/max(fwidth(vSeaP.y*.42),.0001)-ct);
    float rim=SONAR_RIM;
    vec3 sc=mix(vec3(.02,.35,.42),vec3(.25,1.,.78),rim);
    gl_FragColor.rgb+=sc*(ring*.9+tr*(rim*.75+line*.16*LINEK))*uSonarK*exp(-sd*.007)*(.25+.75*smoothstep(4.,22.,dist));
  } }`

const MATTE = `#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
 iblIrradiance += getIBLIrradiance( geometryNormal ); radiance += iblIrradiance * RECIPROCAL_PI;
#endif`
export interface SeaOpt { add?: boolean; /** 沙、石、珊瑚這種不反光的：不查環境反射，每個像素省下好幾次取樣 */ matte?: boolean; caustic?: boolean; vert?: string; vertPars?: string; frag?: string; fragPars?: string; uniforms?: Record<string, THREE.IUniform>; mapCode?: string; line?: number; emis?: string; key?: string }
/** 把海水吸收、散射、焦散與聲納輪廓掛進任何內建材質 */
export function sea<T extends THREE.Material>(m: T, o: SeaOpt = {}): T {
  const caustic = o.caustic !== false && !o.add; if (m.transparent && m.side === THREE.DoubleSide) m.forceSinglePass = true /* 半透明雙面只畫一次 */
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, o.uniforms ?? {})
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSeaP; varying vec3 vSeaN; uniform float uTime;\n' + (o.vertPars ?? ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vert ?? ''))
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 sp=vec4(transformed,1.); vec3 sn=objectNormal;
        #ifdef USE_INSTANCING
          sp=instanceMatrix*sp; sn=mat3(instanceMatrix)*sn;
        #endif
        vSeaP=(modelMatrix*sp).xyz; vSeaN=mat3(modelMatrix)*sn; }`)
    if (m.type === 'MeshBasicMaterial') s.vertexShader = s.vertexShader.replace('vec3 sn=objectNormal;', 'vec3 sn=vec3(0.,1.,0.);')
    let f = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSeaP; varying vec3 vSeaN;\n' + WATER_GLSL + (o.fragPars ?? ''))
    if (o.mapCode) f = f.replace('#include <map_fragment>', o.mapCode)
    if (o.emis) f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + o.emis)
    if (caustic && f.includes('#include <lights_fragment_end>')) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { vec3 wn=normalize(vSeaN); float dk=max(-vSeaP.y,0.); if(vSeaP.y<0. && uSunAt.g>.002){ vec2 q=vSeaP.xz-uSunDir.xz/uSunDir.y*.62*vSeaP.y; float c=seaCaus(q);
        reflectedLight.directDiffuse+=diffuseColor.rgb*uSunAt*(c*c*5.2)*max(dot(wn,uSunDir),0.)*exp(-dk*.028); } }`)
    if (o.matte) f = f.replace('#include <lights_fragment_maps>', MATTE)
    f = f.replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${o.frag ?? ''}${o.add ? '' : '\n      { float lit=(1.-smoothstep(14.,58.,-vSeaP.y))*step(vSeaP.y,.3)*step(vSeaP.x,500.)*step(uAbove,.5); gl_FragColor.rgb*=mix(vec3(1.),vec3(1.62,.92,.70),lit); } /* 淺水：近處的東西補回被海水吃掉的紅光，和青色的水分得開 */'}
      { vec3 sv=vSeaP-cameraPosition; float dist=length(sv); vec3 sdv=sv/max(dist,.001);
        if(seaUnder(sdv)){ vec3 T=exp(-uAbs*dist); ${o.add ? 'gl_FragColor.rgb*=T;' : 'gl_FragColor.rgb=gl_FragColor.rgb*T+seaWater(sdv,dist,2)*(1.-T);'} }
        ${o.add ? '' : SONAR.replace('SONAR_RIM', `pow(1.-abs(dot(normalize(vSeaN),sdv)),${(o.line ?? 0) > 0 ? '3.' : '1.4'})`).replace('LINEK', (o.line ?? 0).toFixed(1))}
      }`)
    s.fragmentShader = f
  }
  const id = [m.type, o.add ? 'a' : '', caustic ? 'c' : '', o.matte ? 'm' : '', o.line ?? 0, o.vert, o.vertPars, o.frag, o.fragPars, o.mapCode, o.emis].join('|') /* 內容一樣的材質共用同一支著色器 */
  m.customProgramCacheKey = () => id
  return m
}

// ───────── 程序化貼圖 ─────────
/** r：細焦散網，g：柔和的大塊亮斑（光束用）。可無縫重複 */
export function softSprite(n = 64) {
  const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d')!
  const r = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2)
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = r; g.fillRect(0, 0, n, n); return new THREE.CanvasTexture(c)
}

// ───────── 波浪（CPU 與 GPU 用同一組參數） ─────────
const W = [[0.10, 0.06, 0.34, 0.9], [-0.05, 0.16, 0.2, 1.25], [0.23, -0.11, 0.1, 1.7], [0.31, 0.27, 0.055, 2.3]]
export const waveH = (x: number, z: number, t: number) => .34 * Math.sin(.10 * x + .06 * z + .9 * t) + .2 * Math.sin(-.05 * x + .16 * z + 1.25 * t) + .1 * Math.sin(.23 * x - .11 * z + 1.7 * t) + .055 * Math.sin(.31 * x + .27 * z + 2.3 * t)
export const WAVE_GLSL = `vec3 wave(vec2 p){ vec3 r=vec3(0.); float a; ${W.map((w) => `a=${w[0].toFixed(3)}*p.x+${w[1].toFixed(3)}*p.y+${w[3].toFixed(3)}*uTime; r+=vec3(${w[2].toFixed(3)}*sin(a),${(w[2] * w[0]).toFixed(4)}*cos(a),${(w[2] * w[1]).toFixed(4)}*cos(a));`).join(' ')} return r; }`
const SKY_GLSL = `uniform sampler2D uSky; uniform vec3 uDay; vec3 skyCol(vec3 d){ d.y=max(d.y,.004); vec2 uv=vec2(atan(d.z,d.x)*.15915494+.5, asin(clamp(d.y,-1.,1.))*.31830989+.5);
  vec3 c=texture2D(uSky,uv).rgb; c=c*c*1.15+c*.28; float s=max(dot(d,uSunDir),0.); c+=vec3(1.,.82,.55)*(pow(s,900.)*60.+pow(s,60.)*.55+pow(s,8.)*.16); return c*uDay; }`

/** 光線與水質：day 天光顏色、k 水下亮度、vis 吸收倍率（大＝混濁）、tint 水色、caus 焦散與陽光 */
export interface Env { day: [number, number, number]; k: number; vis: number; tint: [number, number, number]; caus: number }
export const DAYLIGHT: Env = { day: [1, 1, 1], k: 1, vis: 1, tint: [1, 1, 1], caus: 1 }
export class Ocean {
  env: Env = { ...DAYLIGHT }
  group = new THREE.Group(); dome: THREE.Mesh; surf: THREE.Mesh; snow: THREE.Points; envWater!: THREE.Texture; envSky!: THREE.Texture
  sun = new THREE.DirectionalLight(0xffffff, 3)
  constructor(public scene: THREE.Scene, public r: THREE.WebGLRenderer, snowN: number, shaftN: number) {
    this.dome = new THREE.Mesh(new THREE.IcosahedronGeometry(150, 3), new THREE.ShaderMaterial({
      uniforms: U as any, side: THREE.BackSide, depthWrite: false, depthTest: false, defines: { N: shaftN },
      vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }',
      fragmentShader: `varying vec3 vD; ${WATER_GLSL} ${SKY_GLSL}
        void main(){ vec3 d=normalize(vD); gl_FragColor=vec4(seaUnder(d)? seaWater(d,60.,N) : skyCol(d),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }))
    this.dome.frustumCulled = false; this.dome.renderOrder = -10
    const g = new THREE.CircleGeometry(1, 72, 0, Math.PI * 2); g.rotateX(-Math.PI / 2)
    // 徑向加密
    const rings = 40, seg = 72, pos: number[] = [0, 0, 0], idx: number[] = []
    for (let i = 1; i <= rings; i++) { const rr = 260 * Math.pow(i / rings, 2.2); for (let j = 0; j < seg; j++) { const a = j / seg * Math.PI * 2; pos.push(Math.cos(a) * rr, 0, Math.sin(a) * rr) } }
    for (let j = 0; j < seg; j++) idx.push(0, 1 + (j + 1) % seg, 1 + j)
    for (let i = 0; i < rings - 1; i++) for (let j = 0; j < seg; j++) { const a = 1 + i * seg + j, b = 1 + i * seg + (j + 1) % seg; idx.push(a, b, a + seg, b, b + seg, a + seg) }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); sg.setIndex(idx)
    this.surf = new THREE.Mesh(sg, new THREE.ShaderMaterial({
      uniforms: U as any, side: THREE.DoubleSide, defines: { N: shaftN },
      vertexShader: `varying vec3 vP; uniform float uTime; ${WAVE_GLSL} void main(){ vec4 p=modelMatrix*vec4(position,1.); float f=1.-smoothstep(60.,200.,length(position.xz)); p.y+=wave(p.xz).x*f; vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
      fragmentShader: `varying vec3 vP; ${WATER_GLSL} ${SKY_GLSL} ${WAVE_GLSL}
        vec3 nrm(vec2 p,float d){ vec3 w=wave(p); vec2 g=w.yz; float k=1./(1.+d*.02); vec2 e=vec2(.35,0.);
          #define CT(q) (texture2D(uCaus,(q)*.043+uTime*.012).g+.6*texture2D(uCaus,(q).yx*.11-uTime*.02).g)
          float c=CT(p); g+=vec2(CT(p+e.xy)-c,CT(p+e.yx)-c)*.42*k; return normalize(vec3(-g.x,1.,-g.y)); }
        void main(){ vec3 v=vP-cameraPosition; float dist=length(v); vec3 d=v/dist; vec3 n=nrm(vP.xz,dist); vec3 col;
          if(seaUnder(d)){ // 水下往上看：司乃耳窗與全反射
            vec3 nd=-n; vec3 t=refract(d,nd,1.333); float ct=dot(d,n);
            if(dot(t,t)>.01){ float F=.02+.98*pow(1.-clamp(ct,0.,1.),5.); float edge=smoothstep(.66,.80,ct); col=mix(uAmb*1.2,skyCol(normalize(t))*1.5,edge*(1.-F)); }
            else { vec3 rr=reflect(d,nd); col=seaWater(normalize(rr),40.,2)*1.05; }
            vec3 T=exp(-uAbs*dist*.8); T*=1.-smoothstep(70.,130.,dist); col=col*T+seaWater(d,60.,N)*(1.-T);
          } else { float nv=max(dot(-d,n),0.); float F=.02+.98*pow(1.-nv,5.); vec3 rr=reflect(d,n); rr.y=abs(rr.y); vec3 body=mix(vec3(.004,.045,.075),vec3(.01,.12,.14),pow(nv,1.5)+.25*max(vP.y,0.));
            col=mix(body,skyCol(normalize(rr))*.9,F); float hz=smoothstep(110.,250.,dist); col=mix(col,skyCol(vec3(d.x,.01,d.z)),hz); }
          gl_FragColor=vec4(col,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })); this.surf.frustumCulled = false
    // 海洋雪：在相機周圍的方盒內循環，被探照燈照到才亮
    const p = new Float32Array(snowN * 3), sd = new Float32Array(snowN); for (let i = 0; i < snowN; i++) { p[i * 3] = Math.random(); p[i * 3 + 1] = Math.random(); p[i * 3 + 2] = Math.random(); sd[i] = Math.random() }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(p, 3)); pg.setAttribute('sd', new THREE.BufferAttribute(sd, 1))
    this.snow = new THREE.Points(pg, new THREE.ShaderMaterial({
      uniforms: { ...U, uC: { value: new THREE.Vector3() }, uOff: { value: new THREE.Vector3() }, uPx: { value: 1 } } as any, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute float sd; uniform vec3 uOff,uC,uLampP,uLampD,uAmb; uniform float uPx,uTime,uLampK,uLampR; varying vec3 vC; varying float vA;
        void main(){ vec3 B=vec3(34.,24.,34.); vec3 q=position*B+uOff*(.7+.6*sd)+vec3(sin(uTime*.3+sd*40.),0.,cos(uTime*.23+sd*70.))*.5; vec3 w=mod(q-uC+B*.5,B)-B*.5+uC;
        vec3 l=w-uLampP; float ld=length(l); float cone=smoothstep(.74,.93,dot(l/ld,uLampD))*uLampK*exp(-ld*.07)*step(ld,uLampR);
        vec4 mv=viewMatrix*vec4(w,1.); float dz=-mv.z; float nearF=smoothstep(.6,2.2,dz)*(1.-smoothstep(11.,17.,length((w-uC)*vec3(1.,1.35,1.))));
        float deep=smoothstep(150.,260.,-cameraPosition.y); float fl=pow(max(0.,sin(uTime*(.35+.4*sd)+sd*917.)),90.)*deep*step(.55,fract(sd*37.)); vC=uAmb*1.1+vec3(.8,.92,1.)*cone*1.6+mix(vec3(.05,.5,1.),vec3(.1,1.,.7),fract(sd*13.))*fl*2.2; vA=nearF*(.35+.65*sd); if(w.y>-.3) vA=0.;
        gl_Position=projectionMatrix*mv; gl_PointSize=uPx*(.018+.055*sd*sd)*620./max(dz,.5); }`,
      fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.1,d); if(a*vA<.01)discard; gl_FragColor=vec4(vC*a*vA,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })); this.snow.frustumCulled = false; this.snow.renderOrder = 5
    this.sun.position.copy(SUN).multiplyScalar(60)
    this.group.add(this.dome, this.surf, this.snow, this.sun, this.sun.target)
    scene.add(this.group)
  }
  private cd = new THREE.Vector3()
  bakeEnv() {
    const pm = new THREE.PMREMGenerator(this.r), s = new THREE.Scene(), old = this.dome.parent!
    const tm = this.r.toneMapping; this.r.toneMapping = THREE.NoToneMapping
    s.add(this.dome)
    U.uAmb.value.copy(SCATTER).multiplyScalar(1.6); U.uAbove.value = 0; U.uShaft.value = 0
    this.envWater = pm.fromScene(s, 0.04, 0.1, 400).texture
    U.uAbove.value = 1; U.uWL.value = -1e4; this.envSky = pm.fromScene(s, 0, 0.1, 400).texture
    U.uAbove.value = 0; U.uWL.value = 1e4; U.uShaft.value = 1
    old.add(this.dome); pm.dispose(); this.r.toneMapping = tm
  }
  setSun(shadow: number) {
    const s = this.sun; s.castShadow = shadow > 0
    if (shadow) { s.shadow.mapSize.set(shadow, shadow); const c = s.shadow.camera; c.left = c.bottom = -26; c.right = c.top = 26; c.near = 1; c.far = 140; s.shadow.bias = -0.0008; s.shadow.normalBias = 0.05; s.shadow.radius = 3 }
  }
  /** 依相機深度更新光線。回傳環境亮度 0–1 */
  update(dt: number, cam: THREE.Camera, focus: THREE.Vector3, px: number) {
    const cp = cam.position; U.uTime.value += dt
    const wl = waveH(cp.x, cp.z, U.uTime.value), above = cp.y > wl; U.uAbove.value = above ? 1 : 0; U.uWL.value = wl; cam.getWorldDirection(U.uCamF.value)
    const E = this.env, u = Math.max(0, -cp.y), e = [Math.exp(-KD.x * u), Math.exp(-KD.y * u), Math.exp(-KD.z * u)]; U.uDay.value.setRGB(E.day[0], E.day[1], E.day[2]); U.uAbs.value.set(.060, .027, .021).multiplyScalar(E.vis)
    // 暮光帶之後再多壓一層，1000 公尺以下是真的全黑
    const dark = 1 - smooth(150, 330, u) * 0.96
    const da = 3.9 * dark * E.k, ck = E.caus * E.k; U.uAmb.value.setRGB(SCATTER.r * e[0] * da * E.tint[0], SCATTER.g * e[1] * da * E.tint[1], SCATTER.b * e[2] * da * E.tint[2])
    U.uSunAt.value.setRGB(4.6 * e[0] * ck * E.tint[0], 4.3 * e[1] * ck * E.tint[1], 3.7 * e[2] * ck * E.tint[2])
    U.uShaft.value = above ? 0 : 1.25 * (1 - smooth(25, 95, u)) * Math.min(1, E.caus)
    const light = above ? E.day[1] : (e[1] + e[2]) * 0.5 * dark * E.k
    this.sun.color.setRGB(above ? E.day[0] : e[0] * E.tint[0], above ? 0.86 * E.day[1] : e[1] * 0.97 * E.tint[1], above ? 0.66 * E.day[2] : e[2] * 0.95 * E.tint[2]); this.sun.intensity = above ? 3.6 : 4.6 * dark * E.k * Math.min(1, E.caus + .15)
    this.sun.target.position.copy(focus); this.sun.position.copy(focus).addScaledVector(SUN, 60)
    if (light < 0.012) this.sun.intensity = 0 // 不關 visible：燈的數量一變，所有著色器都要重編（實測會停 2 秒）
    this.scene.environment = above ? this.envSky : this.envWater
    this.scene.environmentIntensity = above ? 0.75 * E.day[1] : 2.3 * light + 0.006
    this.surf.position.set(cp.x, 0, cp.z); this.surf.visible = u < 110
    this.dome.position.copy(cp); cam.getWorldDirection(this.cd); (this.snow.material as THREE.ShaderMaterial).uniforms.uC.value.copy(cp).addScaledVector(this.cd, 11)
    const su = (this.snow.material as THREE.ShaderMaterial).uniforms
    su.uOff.value.addScaledVector(U.uFlow.value, dt); su.uOff.value.y -= dt * 0.12; su.uPx.value = px; this.snow.visible = !above
    return light
  }
}
