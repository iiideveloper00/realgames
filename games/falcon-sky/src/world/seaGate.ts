import * as T from 'three'
import { ATMOS_PARS, G, MOODS, current, turnMood } from './atmos'
import { rng, smooth } from '../core/math'
import { LAYERS } from './terrain'
import type { SeaRun } from '../game/sea'
import type { Falcon } from '../game/flight'
import type { Particles } from './fx'

// 每段一批。貼圖座標留在落石起點，法線取變形後的實際面向。
const vertexShader = `
${ATMOS_PARS}
attribute vec3 geology;
uniform float course, spread;
varying vec3 localRock;
varying vec3 airFog;
varying float light, lip;
void main() {
  float seed = geology.y;
  float side = sign(geology.x), kind = abs(geology.x), gap = min(23.,abs(geology.z-course));
  vec3 q = position;
  // 每塊石頭的層理錯位不同。側礁上窄下寬，拱頂兩端收尖，朝縫的柱面留給下方的淨空計算。
  float fault=sin(6.*q.y + 4.*q.z + 29.*seed);
  float split=cos(8.*q.x - 5.*q.z + 17.*seed);
  if(kind!=3.){
    float rim=smoothstep(.42,1.,abs(q.y));
    q.xz *= 1.-rim*(.18+.12*q.y)+.095*fault+.06*split;
    q.y += .105*split+.06*fault;
  } else {
    q.y += .10*split*smoothstep(.25,.95,q.y);
    q.z *= .94+.12*fault;
  }
  vec3 w=(instanceMatrix*vec4(q,1.)).xyz;
  lip = kind == 3. ? -side * position.x : 0.;
  if (kind == 3.) {
    // 風化只往外削，前後兩道稜錯開。穿越時收回原本的淨空。
    float cut = .34 + .22*fault + .11*split;
    w.x -= position.x * ((.22 + .51 * seed) * smoothstep(11.,14.,w.y) + cut * smoothstep(0.,4.,gap));
  }
  localRock = w - cameraPosition;
  // 遠看時展開門肩，貼圖仍固定在石頭上。通過時回到判定用的半寬。
  if (kind >= 2.) w.x += side * spread * gap;
  if (geology.x == 1.) {
    float fall = clamp((course - geology.z + seed * 8. - 3.) / 28., 0., 1.);
    w.y -= 24. * fall * fall;
    w.x += (seed - .5) * 6. * fall;
  }
  light = (.82 + .3 * seed) * cloudShade(w.xz);
  airFog = skyBase(normalize(w-cameraPosition));
  gl_Position = projectionMatrix * viewMatrix * vec4(w,1.);
}`
const fragmentShader = `
${ATMOS_PARS}
${LAYERS}
varying vec3 localRock;
varying vec3 airFog;
varying float light, lip;
void main() {
  vec3 vW = localRock + cameraPosition;
  gx = dFdx(localRock); gy = dFdy(localRock);
  // 遠礁先融入同方向的天色，霧盡處交給真正的雲層與海面。
  float dist = length(localRock);
  if (dist > 68.) discard;
  vec3 n = normalize(cross(gx,gy));
  vec3 b = pow(abs(n),vec3(6.));
  b /= dot(b,vec3(1.));
  b = max(b - .06,0.);
  b /= dot(b,vec3(1.));
  vec3 col = vec3(0.), slope = col;
  float h = 0., closeUp = 1. - smoothstep(3.,15.,dist);
  // 與原崖岩相同的三向投影；法線 RG 分別沿該投影的正 U、V，藍色是高度。
  #define ROCK(S,W) if(W > 0.){ vec3 a = ALB(S,.085,0.), d = DET(S,.085,0.); vec3 e = DET(S,.32,5.); if(closeUp > 0.){ a *= mix(vec3(1.),ALB(S,1.4,0.) * 1.8,closeUp * .55); e = mix(e,DET(S,1.4,0.),closeUp * .65); } col += sq(a) * (.32 + ALB(S,.32,5.) * 1.35) * W; slope.S += (d.rg + e.rg - 1.) * W; h += d.b * W; }
  ROCK(zy,b.x)
  ROCK(xz,b.y)
  ROCK(xy,b.z)
  float tide = vW.y + (h - .5) * 2.4;
  float surge = .5+.5*sin(vW.x*.74 + vW.z*.58 - uTime*2.35);
  tide -= surge*surge*.84;
  float grass = smoothstep(.51,.86,n.y + (h - .5) * .6) * smoothstep(2.,6.,tide);
  float wet = 1. - smoothstep(.9,4.3,tide);
  if (grass + wet > .0) {
    vec3 a = ALB(xz,.115,1.), d = DET(xz,.115,1.);
    slope = mix(slope,vec3(d.r - .5,0.,d.g - .5) * 2.,grass);
    col = mix(col,sq(a) * vec3(.66,.78,.51),grass);
    col *= mix(vec3(1.),mix(vec3(.5),vec3(.18,.35,.15),smoothstep(.35,.64,d.b + h - .5)),wet);
  }
  vec3 N = normalize(n + (slope - n * dot(slope,n)) * 1.55);
  col *= (.63 + .65*h) * (1. - .25 * uWet);
  col *= skyLit(N) + mix(uAmbGround,uAmbSky,N.y*.5+.5) + uSunCol * max(dot(N,uSunDir),0.) * light * .3183 + vec3(.25*uFlash);
  // 天光隨石紋、凸起和受光面漸亮，保留裂隙與潮線的底色。
  col *= vec3(.30,.36,.43) + smoothstep(.49,1.,lip + .32*(h-.5)) * (.34+.6*h+.3*N.y);
  if(wet>0.){
    // 直落的海藻絲沿潮線分布，白沫隨浪爬上凹槽，濕面接住天光。
    vec2 uv=vec2((vW.x+vW.z)*.28,vW.y*.046);
    vec3 algae=textureLod(tNoise,uv+vec2(h*.03,0.),0.).rgb;
    float weed=wet*smoothstep(.39,.65,algae.b+.27*(h-.5));
    col=mix(col,vec3(.019,.056,.022)*(.5+algae.g),weed*.84);
    vec3 R=reflect(localRock/dist,N);
    col+=skyBase(R)*wet*(.042+.14*pow(1.-clamp(dot(N,-localRock/dist),0.,1.),3.));
    float froth=textureLod(tNoise,uv*1.6+vec2(0.,uTime*.14),0.).g;
    float splash=1.-smoothstep(.08,.8,abs(tide-.37-.65*surge+(froth-.5)*1.2));
    col=mix(col,uAmbSky*.83+vec3(.19,.22,.21),splash*smoothstep(.22,.69,froth)*(.38+.58*surge));
  }
  gl_FragColor = vec4(mix(col,airFog,smoothstep(14.,66.,dist)),1.);
}`

export class SeaGate {
  group = new T.Group()
  private mat: T.ShaderMaterial
  private splash = 0
  private chunks: T.InstancedMesh[] = []
  private p = new T.Vector3()
  private eye = new T.Vector3()
  private sun = { ...MOODS.dusk, sun: [269, 7] as [number, number] }
  private spray = 0
  private light = -1

  constructor(r: SeaRun, ground: { tAlb: T.IUniform<T.Texture>, tDet: T.IUniform<T.Texture> }, private reef: T.Vector3) {
    const { tAlb, tDet } = ground
    this.mat = new T.ShaderMaterial({ uniforms: { ...G, tAlb, tDet, course: { value: 0 }, spread: { value: 0 } }, vertexShader, fragmentShader })
    const rand = rng(486), obj = new T.Object3D(), p = this.p
    const shape = new T.CylinderGeometry(1, 1, 2, 10, 4)
    shape.deleteAttribute('normal'); shape.deleteAttribute('uv')
    // 石柱朝縫的一面平行，內緣與遊戲判定共用 0.38 m 半寬。
    for (let i = 0; i < r.gates.length; i++) {
      const d = r.gates[i], prev = r.gates[i - 1] ?? -32
      const geo = shape.clone(), pos = geo.attributes.position
      // 同一圈的接縫與蓋面共用位移。留住兩側最窄的面，其他稜線逐層剝蝕。
      for (let k = 0; k < pos.count; k++) {
        const x = pos.getX(k), y = pos.getY(k), z = pos.getZ(k)
        const a = Math.sin(5*x + 7*z + i), b = Math.cos(7*y + 3*x - 5*z + i)
        const scale = .91 + .12*b - .08*y
        pos.setXYZ(k, Math.abs(x) > .94 ? x : x*scale, y + .1*a + .07*b, z*scale)
      }
      const attr = new T.InstancedBufferAttribute(new Float32Array(128 * 3), 3)
      geo.setAttribute('geology', attr)
      const mesh = new T.InstancedMesh(geo, this.mat, 128)
      mesh.count = 0; mesh.frustumCulled = false; this.group.add(mesh); this.chunks.push(mesh)
      let incline = 0
      const stone = (x: number, y: number, z: number, w: number, h: number, depth: number, kind = 0, angle = 0) => {
        obj.position.set(x, y, z); obj.scale.set(w, h, depth)
        obj.rotation.set(0, Math.abs(kind) === 3 ? 0 : rand() * .55, angle); obj.updateMatrix()
        if (Math.abs(kind) === 3) obj.matrix.elements[8] = incline * depth
        attr.setXYZ(mesh.count, kind, rand(), d)
        mesh.setMatrixAt(mesh.count++, obj.matrix)
      }
      for (let j = prev + 6; j < d - 5; j += 13) {
        r.point(j, p)
        for (const side of [-1, 1]) {
          const far = !r.cave && side < 0, h = far ? 2 + rand() * 6 : 16 + rand() * 19
          stone(p.x + side * (far ? 37 : 24), h * .44, p.z, 12, h * .69, 15, 0, side * rand() * .16)
          stone(p.x + side * 14, -.65, p.z, 4, 3.5 + rand() * 5, 6)
          stone(p.x + side * (10 + rand() * 2), -.9, p.z + rand() * 5, 1.3 + rand(), 1.5 + rand() * 2, 3)
        }
        if (r.cave && j < d - 15) stone(p.x, 24 + rand() * 3, p.z, 22, 9, 16)
      }
      if (r.cave && i && d - prev > 130) {
        r.point((prev + d) / 2, p)
        stone(p.x, 7, p.z, 2.2, 11, 3.5)
      }
      incline = r.point(d - .5, p).x - r.point(d + .5, p).x
      r.point(d, p)
      const wave = i % 4 === 2, arch = r.cave || i % 3 === 0
      for (const side of [-1, 1]) {
        const h = wave ? p.y + 1.8 : arch ? 14 : 10 + rand() * 10
        // 十邊柱的 x 極值是 cos(π/10)，下方打進海床。
        stone(p.x + side * 3.38, h * .5 - 2.5, p.z, 3 / Math.cos(Math.PI / 10), h * .5 + 2.5, .92, 3 * side)
        stone(p.x + side * 9, 4, p.z, 5.7, Math.max(8.5, h * .73), 4.5, 2 * side)
        // 崖肩和浸在潮線裡的崩石，同批繪製。
        stone(p.x + side * 4.5, h * .28, p.z + 1, 2.5, h * (.38 + rand() * .23), 2.1, 2 * side)
        for (let k = 0; k < 4; k++)
          stone(p.x + side * (3 + rand() * 6), -1.2, p.z + rand() * 4, 1 + rand(), 1.6 + rand() * 2, 1.6, 2 * side)
      }
      if (arch) for (let k = -4; k <= 4; k++) {
        stone(p.x + k * 2.55, 14.4 - k * k * .29, p.z, 2.3, 2.6 + rand(), 3.2, r.cave ? 1 : 0, -k * .14)
      }
      if (mesh.count > 128) throw Error('海蝕門岩柱超量')
    }
    shape.dispose()
  }
  camera(r: SeaRun, f: Falcon, cam: T.PerspectiveCamera) {
    const wide = smooth(.3, 2.9, r.exitTime), roll = Math.abs(r.roll)
    this.mat.uniforms.spread.value = .064 * cam.aspect
    r.point(r.distance - 1.98 - wide * .79 + roll * .08, cam.position, true)
    cam.position.y += .77 + wide * .86
    cam.near = .25
    // 長洞兩段直道和最後的出口回望，讓玩家看見剛剛通過的拱頂落入海中。
    const since = (r.distance - r.gates[r.index - 1]) / r.speed
    if (r.cave && (r.index === 2 || r.index === 10 || r.out) && since > .28 && since < 1.85) {
      r.point(r.distance + 2.1, cam.position, true)
      cam.position.x += .76; cam.position.y += .74
      cam.lookAt(this.eye.copy(f.pos).setY(f.pos.y + .30))
      cam.fov = 56; cam.updateProjectionMatrix()
      return
    }
    const look = this.eye.copy(f.pos)
    // 出洞後保持俯視背羽，讓海鷗和獵隼分居中線兩側，留出上方的日盤。
    look.x += wide * (r.cave ? .32 : .68)
    cam.position.x += wide * .63
    look.y += .32 + wide * .35
    cam.lookAt(look); cam.rotateZ(-r.roll * .105)
    cam.fov = 53 - roll * 3; cam.updateProjectionMatrix()
  }
  frame(r: SeaRun, dt: number, fx: Particles) {
    this.mat.uniforms.course.value = r.distance
    for (let i = 0; i < this.chunks.length; i++)
      this.chunks[i].visible = r.gates[i] > r.distance - 48 && (r.gates[i - 1] ?? 0) < r.distance + 100
    const since = r.distance - (r.gates[r.index - 1] ?? -Infinity)
    const foot = since < 32 ? r.point(r.gates[r.index - 1], this.p) : this.p.copy(r.target)
    this.reef.set(foot.x, foot.z, 1 - smooth(18, 31, since < 32 ? since : r.eta * r.speed))
    if (r.cave && since > 5 && since < 31 && this.splash !== r.index) {
      const hit = since > 17
      if (hit || this.splash !== -r.index) {
        this.splash = hit ? r.index : -r.index
        foot.y = hit ? .4 : 11
        fx.emit(hit ? 1 : 2, foot, this.eye.set(0, hit ? 8 : -3, 0), hit ? 42 : 24, 6, hit ? 1.45 : 1, 1.3)
      }
    }
    if ((this.spray -= dt) <= 0 && r.eta < 2.5) {
      this.spray = .088
      for (const side of [-1, 1]) {
        const p = this.p.copy(r.target); p.x += side * (1.8 + this.mat.uniforms.spread.value * Math.min(23, r.eta*r.speed))
        const wave = r.index % 4 === 2
        const surge = .5 + .5*Math.sin(p.x*.74+p.z*.58-G.uTime.value*2.35)
        p.y = .38 + surge*.6; p.z += 1.2
        fx.emit(1, p, this.eye.set(-side*1.6, (wave ? 6 : 3)+3*surge, 1), surge>.7 ? 7 : 3, 2.8, .42+.28*surge, .92)
      }
    }
    if (!r.cave || !r.out) return false
    const k = Math.min(1, r.exitTime / 2.6)
    if (this.light === k) return false
    // 和燈海破曉相同，天空保持連續轉色，昂貴的環境光取樣只更新四十段。
    const relight = Math.floor(k * 40) !== Math.floor(this.light * 40)
    this.light = k
    turnMood(MOODS.storm, this.sun, k)
    G.uNight.value = 0
    G.uWet.value = G.uStorm.value = current.storm = 1 - k
    return relight
  }
  dispose() {
    this.reef.z = 0
    this.group.removeFromParent()
    for (const m of this.chunks) { m.geometry.dispose(); m.dispose() }
    this.mat.dispose()
  }
}
