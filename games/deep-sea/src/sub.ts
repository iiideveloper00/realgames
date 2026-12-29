import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { sea, U, waveH } from './ocean'
import { clamp, damp, lerp, smooth, toMeters } from './config'
import { Box, height, normalAt } from './world'
import { V, T3, merge, mulberry, outward, paint, tube, xf } from './util'

type V3 = THREE.Vector3
const UP = V(0, 1, 0)
const WHITE = 0xe9e6dc, ORANGE = 0xe2560f, DARK = 0x15191c, STEEL = 0x8d979d

function crackTexture(n = 512) {
  const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d')!, r = mulberry(31); g.fillStyle = '#000'; g.fillRect(0, 0, n, n)
  // R 通道＝裂縫，G 通道＝出現的先後（越亮越早）
  const crack = (x: number, y: number, a: number, l: number, w: number, k: number, ord: number) => { let px = x, py = y; const st = 7 + Math.floor(r() * 5); for (let i = 0; i < st; i++) { a += (r() - .5) * .55; const nx = px + Math.cos(a) * l / st, ny = py + Math.sin(a) * l / st; g.strokeStyle = `rgba(255,${Math.floor(ord * 255)},0,1)`; g.lineWidth = w * (1 - i / st * .7); g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke(); px = nx; py = ny; if (k > 0 && r() < .42) crack(px, py, a + (r() < .5 ? 1 : -1) * (.5 + r() * .7), l * .5, w * .6, k - 1, ord * .85) } }
  for (const [x, y, o, m] of [[.24, .68, 1, 11], [.80, .36, .62, 9], [.58, .9, .4, 9]]) { for (let i = 0; i < m; i++) crack(x * n, y * n, i / m * 6.28 + r() * .4, n * (.14 + r() * .22), 2.3, 2, o); g.fillStyle = `rgba(255,${o * 255},0,.55)`; g.beginPath(); g.arc(x * n, y * n, 5, 0, 7); g.fill() }
  const t = new THREE.CanvasTexture(c); t.generateMipmaps = true; return t
}
function decal(txt: string, sub: string) { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d')!; g.fillStyle = '#1c2a33'; g.font = '700 74px "Noto Sans TC","Microsoft JhengHei",sans-serif'; g.textBaseline = 'middle'; g.fillText(txt, 10, 50); g.font = '600 26px "Segoe UI",sans-serif'; g.fillText(sub, 14, 106); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }

/** 機械臂漆面：橘漆、警示斜條、刮痕與油垢 */
function armTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d')!, r = mulberry(5); g.fillStyle = '#e2560f'; g.fillRect(0, 0, 512, 128)
  g.fillStyle = '#e9b21a'; g.fillRect(392, 0, 70, 128); g.fillStyle = '#16191b'; for (let i = -3; i < 8; i++) { g.beginPath(); g.moveTo(392, i * 34); g.lineTo(462, i * 34 + 46); g.lineTo(462, i * 34 + 63); g.lineTo(392, i * 34 + 17); g.fill() } g.fillRect(386, 0, 6, 128); g.fillRect(462, 0, 6, 128)
  g.fillStyle = '#f3efe4'; g.font = '700 54px "Segoe UI",sans-serif'; g.textBaseline = 'middle'; g.fillText('07', 60, 66); g.fillRect(150, 30, 4, 72); g.font = '600 20px "Segoe UI",sans-serif'; g.fillText('MANIPULATOR', 166, 54); g.fillText('45 kg', 166, 80)
  for (let i = 0; i < 150; i++) { const x = r() * 512, y = r() * 128, l = 4 + r() * 46; g.strokeStyle = r() < .55 ? `rgba(196,190,178,${.12 + r() * .45})` : `rgba(40,14,4,${.12 + r() * .35})`; g.lineWidth = .5 + r() * 1.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (r() - .5) * 9); g.stroke() }
  for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() < .5 ? r() * 14 : 128 - r() * 14, d = 4 + r() * 16, q = g.createRadialGradient(x, y, 0, x, y, d); q.addColorStop(0, 'rgba(24,14,8,.55)'); q.addColorStop(1, 'rgba(24,14,8,0)'); g.fillStyle = q; g.fillRect(x - d, y - d, d * 2, d * 2) }
  for (const y of [6, 122]) for (let x = 14; x < 512; x += 42) { g.fillStyle = '#8b8f8c'; g.beginPath(); g.arc(x, y, 3.4, 0, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 1; g.stroke() }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t
}

/** 手臂收起來的位置 */ export const STOW = new THREE.Vector3(.35, -.95, -1.62)
export interface Ctl { surge: number; sway: number; dyaw: number; dpitch: number; heave: number }
export class Sub {
  o = new THREE.Group(); hull = new THREE.Group(); pos = this.o.position; vel = V(); yaw = 0; pitch = 0; roll = 0; ty = 0; tp = 0; yv = 0; pv = 0
  bal = 0; lamp = true; lampK = 0; props: THREE.Object3D[] = []; dome!: THREE.Mesh; inside = new THREE.Group(); pilot = new THREE.Group(); spot: THREE.SpotLight; beams: THREE.Mesh[] = []; crack = { value: 0 }; ledM!: THREE.MeshStandardMaterial; thrust = 0; screens!: THREE.CanvasTexture; private sg!: CanvasRenderingContext2D; beacon!: THREE.Mesh
  // 機械臂
  armBase = V(.62, -.78, -1.28); up!: THREE.Group; fore!: THREE.Group; wrist!: THREE.Group; fingers: THREE.Object3D[] = []; armT = STOW.clone(); armGoal = STOW.clone(); /** 收好的手臂：八個零件併成兩個，要用時才換回會動的 */ private rest: THREE.Mesh[] = []; grab = 0; tip = V(); basket = V(-.25, -1.12, -1.5)
  // 船身是剛體。先排除遠處包圍球，再轉到局部座標。
  outside(b: Box, p: V3, gap: number) {
    const e = b.m.elements, r = b.radius + gap
    return (p.x-e[12]) ** 2 + (p.y-e[13]) ** 2 + (p.z-e[14]) ** 2 > r*r
  }
  fwd = V(0, 0, -1); boxes: Box[] = []; posts: { p: V3; h: number; r: number }[] = []; balls: { p: V3; r: V3 }[] = []; /** 岩石表面的距離函式（海拱、冰山） */ solids: ((p: V3) => number)[] = []; /** 冰層底面高度；null 表示頭上是海面 */ roof: ((x: number, z: number) => number) | null = null; near = 99; /** 攝影時相機曝光收一格 */ expo = 1; track: V3 | null = null; emerg = false; private nk = 1; private td = V(0, -.6, -14); held = 0; motorK = 1; powerK = 1; lampRange = 38; bobbing = true
  constructor(tier: number) {
    const paintM = this.paintMat(.36, 0, 'subp'), metal = this.paintMat(.34, .85, 'subm'); const P: THREE.BufferGeometry[] = [], M: THREE.BufferGeometry[] = []
    const p = (g: THREE.BufferGeometry, c: number) => { P.push(paint(g, c)) }, m = (g: THREE.BufferGeometry, c: number) => { M.push(paint(g, c)) }
    const cap = (r: number, l: number, pos: [number, number, number]) => xf(new THREE.CapsuleGeometry(r, l, 10, 28), pos, [Math.PI / 2, 0, 0])
    const lathe = (pts: number[][], seg = 40) => new THREE.LatheGeometry(pts.map((q) => new THREE.Vector2(q[0], q[1])), seg).rotateX(Math.PI / 2)
    // 後段耐壓殼與整流罩
    p(lathe([[.93, -.33], [.96, -.25], [.96, .10], [.94, .3], [.90, .75], [.80, 1.25], [.62, 1.7], [.40, 2.0], [.18, 2.12], [0.001, 2.14]]).translate(0, .12, 0), WHITE); p(lathe([[.968, .02], [.972, .05], [.972, .2], [.966, .23]]).translate(0, .12, 0), ORANGE)
    m(lathe([[.90, -.46], [1.0, -.46], [1.02, -.42], [1.02, -.32], [.99, -.27], [.9, -.27]], 56).translate(0, .12, 0), STEEL); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283; m(xf(new THREE.CylinderGeometry(.021, .021, .04, 6), [Math.cos(a) * .965, .12 + Math.sin(a) * .965, -.475], [Math.PI / 2, 0, 0]), 0x5c666b) }
    // 艇尾：機艙格柵、橘色環、尾燈與維修蓋
    p(lathe([[.655, 1.655], [.63, 1.70], [.535, 1.835], [.51, 1.87]].map((q) => [q[0] + .012, q[1]])).translate(0, .12, 0), DARK); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; m(tube([V(Math.cos(a) * .672, .12 + Math.sin(a) * .672, 1.66), V(Math.cos(a) * .53, .12 + Math.sin(a) * .53, 1.865)], .010, .010, 2, 5), STEEL) }
    p(lathe([[.812, 1.21], [.822, 1.23], [.765, 1.36], [.752, 1.37]]).translate(0, .12, 0), ORANGE); m(xf(new THREE.TorusGeometry(.385, .02, 8, 36), [0, .12, 2.02]), STEEL); m(xf(new THREE.CylinderGeometry(.10, .13, .10, 20), [0, .12, 2.15], [Math.PI / 2, 0, 0]), DARK)
    for (const [w, a0] of [[.30, .9], [.30, 2.24]]) for (const z of [.55, 1.02]) m(xf(new THREE.BoxGeometry(w, .012, .012), [Math.cos(a0) * .925, .12 + Math.sin(a0) * .925, z], [0, 0, a0 - Math.PI / 2]), 0x9aa39f)
    // 艙口
    p(xf(new THREE.CylinderGeometry(.40, .46, .34, 32), [0, 1.10, .42]), WHITE); m(xf(new THREE.TorusGeometry(.40, .035, 10, 36), [0, 1.27, .42], [Math.PI / 2, 0, 0]), STEEL); p(xf(new THREE.SphereGeometry(.39, 28, 8, 0, 6.29, 0, 1.2), [0, 1.13, .42], [0, 0, 0], [1, .55, 1]), ORANGE); m(tube([V(-.16, 1.33, .42), V(0, 1.42, .42), V(.16, 1.33, .42)], .02, .02, 8, 6), DARK)
    // 兩側壓載艙
    for (const s of [-1, 1]) {
      p(cap(.34, 2.35, [s * 1.10, -.66, .42]), WHITE); p(xf(new THREE.CylinderGeometry(.347, .347, .30, 28), [s * 1.10, -.66, -.55], [Math.PI / 2, 0, 0]), ORANGE); p(xf(new THREE.CylinderGeometry(.347, .347, .10, 28), [s * 1.10, -.66, 1.35], [Math.PI / 2, 0, 0]), ORANGE)
      for (const z of [-.15, .95]) { m(xf(new THREE.TorusGeometry(.352, .022, 8, 28), [s * 1.10, -.66, z]), STEEL); m(tube([V(s * .62, -.42, z), V(s * .86, -.52, z)], .055, .055, 3, 8), STEEL) }
      // 滑橇
      m(tube([V(s * .74, -1.18, -1.35), V(s * .80, -1.34, -1.05), V(s * .80, -1.36, 0), V(s * .80, -1.36, 1.4), V(s * .78, -1.24, 1.75)], .05, .05, 22, 8), DARK); for (const z of [-.8, .2, 1.2]) m(tube([V(s * .80, -1.34, z), V(s * .98, -.96, z)], .035, .035, 3, 7), DARK)
      // 氧氣瓶與管線
      p(cap(.105, .85, [s * .86, .66, .72]), 0x2f7d55); m(xf(new THREE.CylinderGeometry(.045, .045, .12, 10), [s * .86, .66, .12], [Math.PI / 2, 0, 0]), STEEL); m(tube([V(s * .86, .66, .08), V(s * .78, .84, -.02), V(s * .5, 1.0, .1)], .018, .018, 10, 6), DARK); for (const z of [.45, 1.0]) m(xf(new THREE.TorusGeometry(.112, .014, 6, 18), [s * .86, .66, z]), STEEL)
      m(tube([V(s * .95, -.36, .2), V(s * 1.02, -.12, .5), V(s * .86, .02, .95), V(s * .7, -.05, 1.35)], .024, .024, 14, 6), DARK)
      // 主推進器
      const duct = lathe([[.30, -.17], [.345, -.17], [.37, -.10], [.36, .08], [.33, .17], [.30, .17], [.285, .0], [.30, -.17]], 32); p(duct.clone().translate(s * .92, .10, 1.72), DARK); m(tube([V(s * .55, .1, 1.5), V(s * .92, .1, 1.72)], .05, .04, 3, 8), STEEL); m(xf(new THREE.CapsuleGeometry(.075, .26, 6, 14), [s * .92, .10, 1.66], [Math.PI / 2, 0, 0]), DARK); for (let i = 0; i < 3; i++) { const a = i * 2.094; m(tube([V(s * .92, .1, 1.86), V(s * .92 + Math.cos(a) * .33, .1 + Math.sin(a) * .33, 1.86)], .012, .012, 2, 5), STEEL) }
      this.prop([s * .92, .10, 1.72], .28, 0, metal)
      // 垂直推進器
      p(xf(lathe([[.20, -.1], [.235, -.1], [.25, 0], [.235, .1], [.20, .1], [.19, 0], [.20, -.1]], 26), [s * 1.12, .14, .42], [Math.PI / 2, 0, 0]), DARK); m(tube([V(s * .85, .12, .42), V(s * .9, .12, .42)], .06, .06, 2, 8), STEEL); this.prop([s * 1.12, .14, .42], .185, 1, metal)
      // 尾翼
      p(xf(new THREE.BoxGeometry(.62, .035, .42), [s * .52, .12, 2.02], [0, s * .25, s * .06]), ORANGE)
    }
    p(xf(new THREE.BoxGeometry(.045, .72, .55), [0, .62, 1.72], [-.35, 0, 0]), ORANGE)
    // 頂部燈桿、聲納、天線
    m(tube([V(-.86, .92, -.55), V(-.55, 1.19, -.70), V(0, 1.28, -.74), V(.55, 1.19, -.70), V(.86, .92, -.55)], .034, .034, 26, 8), DARK); m(tube([V(-.4, 1.22, -.72), V(-.34, .98, -.36)], .025, .025, 3, 6), DARK); m(tube([V(.4, 1.22, -.72), V(.34, .98, -.36)], .025, .025, 3, 6), DARK)
    const led: THREE.BufferGeometry[] = []; const lampAt = (x: number, y: number, z: number, ry: number, rx: number, k = 1) => { const T: [number, number, number] = [x, y, z], R: [number, number, number] = [rx, ry, 0]; m(xf(lathe([[.001, .16], [.055, .15], [.09, .06], [.105, -.05], [.115, -.09], [.098, -.09], [.09, -.06]], 22), T, R, k), DARK); led.push(xf(new THREE.CircleGeometry(.09, 20).rotateY(Math.PI).translate(0, 0, -.072), T, R, k)); for (let i = -1; i <= 1; i++) m(xf(new THREE.BoxGeometry(.012, .13, .1).translate(i * .035, 0, .1), T, R, k), 0x3b4448) }
    for (const x of [-.66, -.26, .26, .66]) lampAt(x, 1.30 - Math.abs(x) * .22, -.86, -x * .22, .06); for (const s of [-1, 1]) lampAt(s * .78, -.86, -1.18, -s * .12, .1, .9)
    p(xf(new THREE.SphereGeometry(.17, 24, 14, 0, 6.29, 0, 1.75), [0, 1.36, -.40]), DARK); m(xf(new THREE.CylinderGeometry(.15, .18, .14, 24), [0, 1.22, -.40]), STEEL); m(tube([V(.24, 1.2, .72), V(.24, 1.95, .80)], .012, .006, 4, 5), DARK); m(tube([V(-.22, 1.15, .75), V(-.22, 1.62, .78)], .022, .022, 3, 7), STEEL)
    // 採樣籃
    for (const [a, b] of [[V(-.62, -1.2, -1.95), V(.28, -1.2, -1.95)], [V(-.62, -1.2, -1.95), V(-.62, -1.2, -1.2)], [V(.28, -1.2, -1.95), V(.28, -1.2, -1.2)], [V(-.62, -.98, -1.95), V(.28, -.98, -1.95)], [V(-.62, -.98, -1.95), V(-.62, -.98, -1.2)], [V(.28, -.98, -1.95), V(.28, -.98, -1.2)], [V(-.62, -1.2, -1.2), V(.28, -1.2, -1.2)]] as [V3, V3][]) m(tube([a, b], .018, .018, 2, 6), STEEL); for (let i = 0; i <= 6; i++) { m(tube([V(-.62 + i * .15, -1.2, -1.95), V(-.62 + i * .15, -1.2, -1.2)], .007, .007, 2, 4), STEEL); m(tube([V(-.62 + i * .15, -1.2, -1.95), V(-.62 + i * .15, -.98, -1.95)], .007, .007, 2, 4), STEEL) } for (const x of [-.6, .26]) m(tube([V(x, -1.2, -1.2), V(x * 1.2, -1.3, -.95)], .025, .025, 2, 6), DARK)
    const mp = new THREE.Mesh(merge(P), paintM), mm = new THREE.Mesh(merge(M), metal); mp.castShadow = mm.castShadow = true; mp.receiveShadow = mm.receiveShadow = true; this.hull.add(mp, mm)
    this.ledM = sea(new THREE.MeshStandardMaterial({ color: 0x20262a, emissive: 0xdff2ff, emissiveIntensity: 0, roughness: .2 }), { key: 'org' }); this.hull.add(new THREE.Mesh(merge(led), this.ledM))
    const dm = sea(new THREE.MeshStandardMaterial({ map: decal('深藍 07', 'DEEP RESEARCH · 1 PERSON'), transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }), { key: 'dec', mapCode: '#include <map_fragment>\n' })
    for (const s of [-1, 1]) { const g = new THREE.CylinderGeometry(.349, .349, 1.0, 10, 1, true, -.42, .84); const d = new THREE.Mesh(g, dm); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) { const u = uv.getX(i), v = uv.getY(i); uv.setXY(i, s > 0 ? 1 - v : v, s > 0 ? u : 1 - u) } d.rotation.set(Math.PI / 2, 0, 0); d.rotation.order = 'YXZ'; const h = new THREE.Group(); h.add(d); d.rotation.y = s * Math.PI / 2 * 0; h.position.set(s * 1.10, -.66, .38); h.rotation.z = 0; d.rotation.set(Math.PI / 2, s * Math.PI / 2 * -1 * -1, 0, 'XYZ'); this.hull.add(h) }
    { const num = document.createElement('canvas'); num.width = 256; num.height = 128; const g = num.getContext('2d')!; g.fillStyle = '#17232b'; g.font = '800 118px "Segoe UI","Arial",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('07', 128, 70); const nt = new THREE.CanvasTexture(num); nt.colorSpace = THREE.SRGBColorSpace; nt.anisotropy = 4
      const nm = sea(new THREE.MeshStandardMaterial({ map: nt, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }), { key: 'dec', mapCode: '#include <map_fragment>\n' }); for (const s of [-1, 1]) { const pg = new THREE.PlaneGeometry(.62, .36, 14, 8), q = pg.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.PI / 2 - s * .66 - q.getX(i) / .88, z = .98 - q.getY(i) * .95, r = lerp(.905, .80, clamp((z - .75) / .5)) + .012; q.setXYZ(i, Math.cos(a) * r, .12 + Math.sin(a) * r, z) } pg.computeVertexNormals(); this.hull.add(new THREE.Mesh(pg, nm)) } }
    { const tl = sea(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, .09, .04) }), { key: 'glow', add: true }); const tg = merge([-1, 1].map((s) => xf(new THREE.SphereGeometry(.035, 10, 8), [s * .60, .62, 1.52]))); this.hull.add(new THREE.Mesh(tg, tl)) }
    this.beacon = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 10), new THREE.MeshBasicMaterial({ color: 0xff2a10 })); this.beacon.position.set(-.22, 1.66, .78); this.hull.add(this.beacon)
    this.buildCockpit(paintM); this.buildArm(paintM, metal)
    // 透明壓克力球艙
    const ct = crackTexture(); const dmMat = sea(new THREE.MeshStandardMaterial({ color: 0xbfe6f2, transparent: true, opacity: .06, roughness: .03, metalness: 0, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.4 }), { key: 'dome', caustic: false, uniforms: { uCrack: this.crack, tCrack: { value: ct } }, vertPars: 'varying vec3 vO;', vert: 'vO=position;', fragPars: 'varying vec3 vO; uniform float uCrack; uniform sampler2D tCrack;', mapCode: 'float cks=0.;', frag: `{ vec3 vd=normalize(cameraPosition-vSeaP); float fr=pow(1.-abs(dot(normalize(vSeaN),vd)),3.); gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(.02)+uAmb*1.4+uAbove*4.); gl_FragColor.a=clamp(gl_FragColor.a+fr*.55+dot(gl_FragColor.rgb,vec3(.3))*.10,0.,.8); vec4 c=texture2D(tCrack,vO.xy*.46+.5); float k=c.r*smoothstep(1.02-uCrack,1.12-uCrack,c.g)*step(vO.z,.2)*step(.01,uCrack); float lit=.35+dot(uAmb,vec3(1.))*2.+uLampK*.35; gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.80,.93,.98)*lit,k); gl_FragColor.a=max(gl_FragColor.a,k*.9); }` })
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1.03, 48, 32), dmMat); this.dome.position.set(0, .12, -.86); this.dome.renderOrder = 4; this.hull.add(this.dome)
    // 探照燈
    this.spot = new THREE.SpotLight(0xe8f4ff, 0, 95, .50, 1, 1.5); this.spot.position.set(0, 1.15, -1.0); this.spot.target.position.set(0, -.6, -14); this.hull.add(this.spot, this.spot.target)
    if (tier === 2) { this.spot.castShadow = true; this.spot.shadow.mapSize.set(1024, 1024); this.spot.shadow.camera.near = 1.4; this.spot.shadow.camera.far = 60; this.spot.shadow.bias = -.002; this.spot.shadow.normalBias = .04 }
    // 光束：一個圓錐，從外側入射點往內積分，所以從艇尾看出去也有一整片被照亮的水
    const LEN = 34, HA = .36, bg = new THREE.CylinderGeometry(.35, .35 + LEN * Math.tan(HA), LEN, 40, 1, true).translate(0, -LEN / 2, 0).rotateX(Math.PI / 2)
    const bm = new THREE.Mesh(bg, new THREE.ShaderMaterial({ uniforms: { ...U, uK: { value: 0 }, uInv: { value: new THREE.Matrix4() } } as any, defines: { STEPS: [6, 9, 14][tier] }, transparent: true, depthWrite: false, side: THREE.FrontSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec3 vP,vC; uniform mat4 uInv; void main(){ vP=position; vC=(uInv*vec4(cameraPosition,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 vP,vC; uniform float uK,uTime; uniform vec3 uAbs; uniform sampler2D uCaus;
      float hh(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec3 d=normalize(vP-vC); float t0=length(vP-vC), st=${(LEN * .75).toFixed(1)}/float(STEPS), j=hh(gl_FragCoord.xy+fract(uTime)*7.); vec3 a=vec3(0.);
        for(int i=0;i<STEPS;i++){ float s=(float(i)+j)*st; s*=s/${(LEN * .75).toFixed(1)}; vec3 p=vP+d*s; float l=-p.z; if(l<.05||l>${LEN}.) continue; float r=length(p.xy)/(.35+l*${Math.tan(HA).toFixed(3)}); if(r>1.){ if(a.x>0.) break; continue; } /* 剛進光錐的第一點可能在面外一點點：略過，別整條放棄（會變成一排黑點） */
          float w=2.*(float(i)+j)*st/${(LEN * .75).toFixed(1)}*st; float n=.72+.75*texture2D(uCaus,p.xy*.04+vec2(p.z*.05,uTime*.008)).g; a+=n*pow(1.-r,1.05)/(1.1+l*l*.055)*exp(-l*.055)*smoothstep(0.,5.,l)*exp(-uAbs*(l+t0+s)*.8)*w; }
        gl_FragColor=vec4(vec3(.62,.86,1.)*a*uK,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); bm.position.set(0, 1.12, -1.0); bm.frustumCulled = false; bm.renderOrder = 6; this.beams.push(bm); this.hull.add(bm)
    this.o.add(this.hull)
  }
  private paintMat(rough: number, metal: number, key: string) {
    return sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal }), { key, vertPars: 'varying vec3 vO,vON;', vert: 'vO=position; vON=objectNormal;', emis: '{ vec3 L=vec3(vO.x*.45,2.3,.4)-vO; float q=dot(L,L); float k=max(dot(normalize(vON),L/sqrt(q))*.75+.25,0.)/(.8+q)+.035; totalEmissiveRadiance+=diffuseColor.rgb*vec3(.82,.93,1.)*k*uLampK*.26; }', fragPars: 'varying vec3 vO,vON; float gW;', mapCode: `{ vec3 w=abs(normalize(vSeaN)); vec2 q=w.y>.6? vO.xz : (abs(vO.x)>.6? vO.zy : vO.xy); float a=texture2D(uCaus,q*vec2(.9,.22)+.13).g, b=texture2D(uCaus,q*1.7+.4).g, c=texture2D(uCaus,q*vec2(4.1,1.1)).r; gW=smoothstep(.42,.75,a*.6+b*.4); diffuseColor.rgb*=1.-.30*gW*step(.25,diffuseColor.r); diffuseColor.rgb*=mix(1.,.5,(1.-smoothstep(18.,60.,-vSeaP.y))*step(uAbove,.5)); /* 白色船身在淺水不發光 */ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.17,.10),smoothstep(.5,.95,c)*.22*smoothstep(-.2,-1.2,vO.y)); }`, frag: '' })
  }
  private prop(pos: [number, number, number], r: number, axis: number, mat: THREE.Material) {
    const gs: THREE.BufferGeometry[] = [paint(new THREE.CylinderGeometry(r * .2, r * .24, r * .5, 12).rotateX(Math.PI / 2), 0x30383c)]
    for (let i = 0; i < 5; i++) { const g = new THREE.PlaneGeometry(r * .42, r * .82, 3, 5), q = g.attributes.position; for (let k = 0; k < q.count; k++) { const y = q.getY(k) / (r * .82) + .5, x = q.getX(k); const a = lerp(1.0, .42, y), w = .7 + .6 * Math.sin(y * 2.6); q.setXYZ(k, x * w * Math.cos(a), r * .15 + y * r * .82, x * w * Math.sin(a)) } g.computeVertexNormals(); gs.push(paint(g.rotateZ(i * 1.2566), 0xb38a4a)) }
    const m2 = (mat as THREE.MeshStandardMaterial); m2.side = THREE.DoubleSide; const h = new THREE.Group(), o = new THREE.Mesh(merge(gs), m2); h.position.set(...pos); if (axis) h.rotation.x = Math.PI / 2; h.add(o); this.hull.add(h); this.props.push(o)
  }
  private buildCockpit(pm: THREE.Material) {
    const G: THREE.BufferGeometry[] = [], b = (w: number, h: number, d: number, p: [number, number, number], c: number, r: [number, number, number] = [0, 0, 0]) => G.push(paint(xf(new THREE.BoxGeometry(w, h, d, 1, 1, 1), p, r), c))
    // 座椅與控制台
    b(.52, .74, .12, [0, .08, -.36], 0x23292d, [-.12, 0, 0]); b(.50, .12, .5, [0, -.36, -.62], 0x23292d, [.05, 0, 0]); b(.30, .20, .11, [0, .56, -.32], 0x2a3136, [-.1, 0, 0]); b(1.10, .08, .9, [0, -.60, -.75], 0x1b2023)
    const con = new THREE.CylinderGeometry(.80, .84, .26, 30, 1, true, Math.PI - .82, 1.64); con.translate(0, -.24, -.70); G.push(paint(con, 0x1d2428)); b(1.12, .03, .20, [0, -.10, -1.36], 0x262d31, [.35, 0, 0])
    for (const s of [-1, 1]) { b(.16, .10, .46, [s * .52, -.24, -.66], 0x252c30); G.push(paint(tube([V(s * .52, -.18, -.80), V(s * .52, -.04, -.83)], .018, .014, 3, 8), 0x0c0f11), paint(xf(new THREE.SphereGeometry(.035, 12, 9), [s * .52, -.02, -.835], [0, 0, 0], [1, 1.3, 1]), 0x8c1d10)) }
    G.push(paint(xf(new THREE.TorusGeometry(.90, .020, 8, 64), [0, .06, -1.35]), 0x2b3338), paint(xf(new THREE.TorusGeometry(.885, .010, 6, 64), [0, .06, -1.31]), 0x59646a)); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; G.push(paint(xf(new THREE.CylinderGeometry(.011, .011, .03, 6), [Math.cos(a) * .895, .06 + Math.sin(a) * .895, -1.335], [Math.PI / 2, 0, 0]), 0x7c878d)) }
    const im = sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .7 }), { key: 'intr', caustic: false }); this.inside.add(new THREE.Mesh(merge(G), im))
    // 儀表：一張畫布、三個螢幕
    const c = document.createElement('canvas'); c.width = 768; c.height = 192; this.sg = c.getContext('2d')!; this.sg.scale(.75, .75) /* 座標照 1024 × 256 寫 */; this.screens = new THREE.CanvasTexture(c); this.screens.colorSpace = THREE.SRGBColorSpace; this.screens.generateMipmaps = false; this.screens.minFilter = THREE.LinearFilter
    const sg: THREE.BufferGeometry[] = [], fr: THREE.BufferGeometry[] = []; for (let i = 0; i < 3; i++) { const w = i === 1 ? .34 : .36, g = new THREE.PlaneGeometry(w, .22), uv = g.attributes.uv, x0 = [0, 384, 640][i] / 1024, x1 = [384, 640, 1024][i] / 1024; for (let k = 0; k < uv.count; k++) uv.setX(k, lerp(x0, x1, uv.getX(k))); const R: [number, number, number] = [-.50, [.42, 0, -.42][i], 0], T: [number, number, number] = [[-.375, 0, .375][i], -.045, [-1.36, -1.43, -1.36][i]]; sg.push(xf(g, T, R)); fr.push(paint(xf(new THREE.BoxGeometry(w + .035, .255, .03).translate(0, 0, -.018), T, R), 0x0e1113)) }
    const e = new THREE.Mesh(merge(sg), new THREE.MeshBasicMaterial({ map: this.screens, toneMapped: true, color: 0xd8d8d8 })); { /* 聲納的掃描線由顯示晶片畫：數字沒變時整張儀表就不用重傳 */ const m = e.material as THREE.MeshBasicMaterial, w = this.sweep; m.customProgramCacheKey = () => 'gauge'; m.onBeforeCompile = (s) => { s.uniforms.uSw = w; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 uSw;').replace('#include <map_fragment>', '#include <map_fragment>\n{ vec2 q=(vMapUv-.5)*vec2(1024.,256.)/106.; float r=length(q); if(r<1.){ float d=mod(atan(-q.y,q.x)-uSw.x,6.28318); float t=6.28318-d; diffuseColor.rgb+=vec3(.04,.58,.46)*uSw.y*(smoothstep(.035/max(r,.05),0.,min(d,t))+.30*exp(-t*2.6))*smoothstep(1.,.97,r); } }') } } this.inside.add(e, new THREE.Mesh(merge(fr), im)); this.inside.position.set(0, .06, 0); this.hull.add(this.inside)
    // 駕駛：頭盔耳機、深色抗浸衣
    const S: THREE.BufferGeometry[] = []; const suit = 0x1f3b4a, sk = 0xc49174, q = (g: THREE.BufferGeometry, k: number) => S.push(paint(g, k))
    q(xf(new THREE.CapsuleGeometry(.17, .30, 8, 18), [0, .02, -.52], [.05, 0, 0], [1.18, 1, .82]), suit); q(xf(new THREE.SphereGeometry(.105, 22, 18), [0, .455, -.56], [0, 0, 0], [.92, 1.16, 1.02]), sk); q(xf(new THREE.CylinderGeometry(.052, .062, .1, 12), [0, .325, -.54]), sk); q(xf(new THREE.SphereGeometry(.113, 22, 12, 0, 6.29, 0, 1.45), [0, .475, -.545], [-.18, 0, 0], [.95, 1.12, 1.06]), 0x16110e); q(xf(new THREE.TorusGeometry(.118, .013, 8, 24, Math.PI), [0, .47, -.55]), 0x111416); q(xf(new THREE.ConeGeometry(.016, .04, 8), [0, .445, -.672], [-1.2, 0, 0]), sk)
    for (const s of [-1, 1]) { q(xf(new THREE.CylinderGeometry(.045, .045, .04, 16), [s * .112, .455, -.55], [0, 0, 1.57]), 0x15191c); q(tube([V(s * .20, .17, -.52), V(s * .33, -.02, -.58), V(s * .47, -.10, -.76), V(s * .515, -.05, -.83)], .062, .040, 12, 9), suit); q(xf(new THREE.SphereGeometry(.043, 12, 10), [s * .517, -.03, -.84]), sk); q(tube([V(s * .11, -.24, -.56), V(s * .15, -.27, -.88), V(s * .15, -.50, -1.02)], .09, .065, 12, 9), suit); q(xf(new THREE.SphereGeometry(.011, 8, 6), [s * .038, .468, -.660]), 0x0a0a0a) } q(tube([V(.112, .44, -.58), V(.08, .39, -.68), V(.03, .39, -.69)], .006, .006, 8, 5), 0x111416); q(xf(new THREE.BoxGeometry(.26, .05, .02), [0, .13, -.675], [.1, 0, 0]), 0xd8591a)
    this.pilot.add(new THREE.Mesh(merge(S), im)); this.pilot.position.y = .02; this.hull.add(this.pilot); void pm
    // 艙內微光
    const l = new THREE.PointLight(0x9fdcff, .5, 2.2, 2); l.position.set(0, .18, -1.12); this.hull.add(l); this.cabin = l
  }
  cabin!: THREE.PointLight
  private buildArm(pm: THREE.Material, mm: THREE.Material) {
    // 方管臂：倒角、往前收細，漆面有刮痕與警示條；關節有螺栓，油壓缸和軟管走外側
    const am = sea(new THREE.MeshStandardMaterial({ map: armTexture(), vertexColors: true, roughness: .46, metalness: .15 }), { key: 'arm' })
    const seg = (l: number, r: number) => {
      const g = new THREE.Group(), bm = new RoundedBoxGeometry(r * 1.7, r * 2.1, l - r * 1.4, 3, r * .34), p = bm.attributes.position, n = bm.attributes.normal, uv = bm.attributes.uv
      for (let i = 0; i < p.count; i++) { const t = clamp(p.getZ(i) / (l - r * 1.4) + .5), k = .74 + t * .26, side = Math.abs(n.getX(i)) > .5, fv = (side ? -n.getX(i) : n.getY(i)) > 0, w = side ? clamp(p.getY(i) / (r * 2.1) + .5) : clamp(p.getX(i) / (r * 1.7) + .5); uv.setXY(i, 1 - t, fv ? 1 - w : w);   /* 左側與上面翻正，字才不會鏡像 */ p.setXY(i, p.getX(i) * k, p.getY(i) * k) } bm.translate(0, 0, -l / 2)
      const M: THREE.BufferGeometry[] = [], q = (x: THREE.BufferGeometry, c: number) => M.push(paint(x, c)), X = Math.PI / 2
      q(xf(new THREE.CylinderGeometry(r * 1.42, r * 1.42, r * 2.1, 24), [0, 0, 0], [0, 0, X]), 0x23292d); for (const s of [-1, 1]) { q(xf(new THREE.CylinderGeometry(r * 1.12, r * 1.24, r * .3, 24), [s * r * 1.16, 0, 0], [0, 0, X]), STEEL); q(xf(new THREE.CylinderGeometry(r * .42, r * .42, r * .5, 6), [s * r * 1.24, 0, 0], [0, 0, X]), 0x3c4449); for (let i = 0; i < 6; i++) { const a = i * 1.047; q(xf(new THREE.CylinderGeometry(r * .13, r * .13, r * .36, 6), [s * r * 1.22, Math.sin(a) * r * .84, Math.cos(a) * r * .84], [0, 0, X]), 0xc6cdd0) } }
      q(xf(new THREE.CylinderGeometry(r * .46, r * .46, l * .46, 14), [0, r * 1.62, -l * .40], [X, 0, 0]), 0x59636a); for (const z of [.18, .62]) q(xf(new THREE.CylinderGeometry(r * .56, r * .56, r * .5, 14), [0, r * 1.62, -l * z], [X, 0, 0]), 0x23292d); q(xf(new THREE.CylinderGeometry(r * .2, r * .2, l * .3, 10), [0, r * 1.62, -l * .76], [X, 0, 0]), 0xe6ecee); q(xf(new THREE.BoxGeometry(r * .5, r * 1.1, r * .7), [0, r * 1.2, -l * .90]), 0x59636a)
      for (const s of [-1, 1]) q(tube([V(s * r * .5, r * 1.5, -l * .16), V(s * r * 1.35, r * 1.0, -l * .34), V(s * r * 1.25, r * .5, -l * .62), V(s * r * .9, r * .7, -l * .95)], r * .13, r * .13, 14, 6), 0x14181a)
      g.add(new THREE.Mesh(paint(bm, 0xffffff), am), new THREE.Mesh(merge(M), mm)); return g }
    this.up = seg(.78, .065); this.fore = seg(.78, .052); this.wrist = new THREE.Group(); this.wrist.add(new THREE.Mesh(merge([paint(xf(new THREE.CylinderGeometry(.055, .045, .16, 16), [0, 0, -.08], [Math.PI / 2, 0, 0]), DARK), paint(xf(new THREE.CylinderGeometry(.075, .075, .05, 18), [0, 0, -.17], [Math.PI / 2, 0, 0]), STEEL)]), mm))
    for (let i = 0; i < 3; i++) { const h = new THREE.Group(); h.rotation.z = i * 2.094; const f = new THREE.Mesh(merge([paint(tube([V(0, .05, 0), V(0, .10, -.08), V(0, .085, -.17), V(0, .03, -.23)], .020, .010, 10, 6), STEEL)]), mm); f.position.set(0, 0, -.18); h.add(f); this.wrist.add(h); this.fingers.push(f) }
    this.hull.add(this.up, this.fore, this.wrist)
    const H = new THREE.Group(), by = new Map<THREE.Material, THREE.BufferGeometry[]>(); this.ik(); H.add(this.up, this.fore, this.wrist); H.updateMatrixWorld(true); H.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const k = m.material as THREE.Material; if (!by.has(k)) by.set(k, []); by.get(k)!.push(m.geometry.clone().applyMatrix4(m.matrixWorld)) })
    for (const [k, g] of by) { const m = new THREE.Mesh(merge(g), k); m.matrixAutoUpdate = false; this.rest.push(m); this.hull.add(m) } this.hull.add(this.up, this.fore, this.wrist)
  }
  /** 兩節手臂的解析反向運動學（座標在船身座標系） */
  private ik() {
    const B = this.armBase, L1 = .78, L2 = .78, t = T3().copy(this.armT), d = T3().subVectors(t, B); let D = d.length(); const mx = L1 + L2 + .18; if (D > mx) { d.multiplyScalar(mx / D); D = mx; t.copy(B).add(d) } const dir = d.normalize(), w = t.addScaledVector(dir, -.24), e = T3().subVectors(w, B), l = clamp(e.length(), .25, L1 + L2 - .005); e.normalize(); const a = Math.acos(clamp((L1 * L1 + l * l - L2 * L2) / (2 * L1 * l), -1, 1)), ax = T3().crossVectors(e, UP).normalize(); if (ax.lengthSq() < .1) ax.set(1, 0, 0); const u = T3().copy(e).applyAxisAngle(ax, a), el = T3().copy(B).addScaledVector(u, L1), wr = T3().copy(B).addScaledVector(e, l)
    const look = (o: THREE.Object3D, p: V3, to: V3) => { o.position.copy(p); m4.lookAt(p, to, UP); o.quaternion.setFromRotationMatrix(m4) }; look(this.up, B, el); look(this.fore, el, wr); look(this.wrist, wr, w.copy(wr).add(dir)); this.fingers.forEach((f) => (f.rotation.x = lerp(.55, -.12, this.grab))); this.tip.copy(wr).addScaledVector(dir, .34)
  }
  tipWorld(o = V()) { return this.hull.localToWorld(o.copy(this.tip)) }
  reset(x: number, y: number, z: number, yaw = 0) { this.pos.set(x, y, z); this.vel.set(0, 0, 0); this.yaw = this.ty = yaw; this.pitch = this.tp = this.roll = 0; this.yv = this.pv = this.bal = 0; this.sync(0) }
  sync(t: number) { this.o.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ'); this.fwd.set(0, 0, -1).applyQuaternion(this.o.quaternion); void t }
  gap = 99
  drive: V3 | null = null
  step(dt: number, c: Ctl, flow: V3, k: { thrust: number; free: boolean; ballast: number; hold: V3 | null; /** 滑翔翼張開多少 */ wing: number; /** 搭著的洋流方向與強度 */ tan: V3 | null; tk: number }, hit: (v: number, p: V3) => void) {
    const t = U.uTime.value, W = k.wing; if (k.tan && k.tk > .05) { /* 順著流：船頭自己慢慢轉向流的方向 */ const a = Math.atan2(-k.tan.x, -k.tan.z) - this.ty, e = dt * k.tk * (Math.abs(c.dyaw) > .002 ? .25 : 1.25); this.ty += Math.atan2(Math.sin(a), Math.cos(a)) * e; this.tp += (Math.asin(clamp(k.tan.y, -1, 1)) - this.tp) * e }
    // 轉向：目標角度被拖著走，艇身用彈簧慢慢追上
    this.ty += c.dyaw; this.tp = clamp(this.tp + c.dpitch, -1.15, 1.15); this.ty = this.yaw + clamp(this.ty - this.yaw, -.9, .9)
    const agile = k.free ? 1 : .25; this.yv += ((this.ty - this.yaw) * 3.4 * agile - this.yv * 2.3) * dt; this.pv += ((this.tp - this.pitch) * 3.2 * agile - this.pv * 2.4) * dt; this.yaw += this.yv * dt; this.pitch += this.pv * dt; this.roll = damp(this.roll, clamp(this.yv * (.42 + W * .5) - c.sway * .12, -.4 - W * .3, .4 + W * .3), 1.8, dt)
    this.sync(t); const f = this.fwd, r = t1.set(1, 0, 0).applyQuaternion(this.o.quaternion), u = t2.set(0, 1, 0).applyQuaternion(this.o.quaternion)
    this.thrust = damp(this.thrust, k.free ? c.surge : 0, 2.2, dt); const a = t3.set(0, 0, 0).addScaledVector(f, this.thrust * (c.surge < 0 ? 2.1 : 3.5) * k.thrust * (1 - .62 * W)).addScaledVector(r, k.free ? c.sway * 2.1 * k.thrust : 0)
    this.bal = damp(this.bal, c.heave, 1.1, dt); a.y += this.bal * 3.3 * k.ballast; if (k.hold) { a.addScaledVector(t4.subVectors(k.hold, this.pos), 2.4); a.addScaledVector(this.vel, -1.4) } if (W > 0) a.y += W * clamp(this.pitch * 2.2, -1, 1) * 3.5 * k.thrust /* 滑翔：鼻子朝下就變重、朝上就變輕，翼把上下的力氣變成往前 */
    const rel = t4.subVectors(this.vel, flow), sp = rel.length(), vf = rel.dot(f), vr = rel.dot(r), vu = rel.dot(u); const F = lerp(lerp(.26, .10, W), .85, k.tk), F2 = lerp(.040, .018, W); a.addScaledVector(f, -vf * (F + F2 * Math.abs(vf))).addScaledVector(r, -vr * (.5 + W * .8 + .12 * Math.abs(vr))).addScaledVector(u, -vu * (.28 + W * 1.7 + .022 * Math.abs(vu)))
    // 海面：浮力與波浪
    const wh = waveH(this.pos.x, this.pos.z, t), dep = wh - this.pos.y; if (dep < 1.2) { const sub = clamp((dep + 1.1) / 2.2); a.y += -9 * (1 - sub) * (1 - sub); if (this.bal > -.05 && dep > -.2) { a.y += (dep - .15) * -0 + (wh - .25 - this.pos.y) * 3.2; a.y -= this.vel.y * 1.6 } }
    this.vel.addScaledVector(a, dt)
    // 貼近海床自動緩降：下墜速度隨離底高度收小，拉到底也只是輕輕坐下去
    this.gap = this.pos.y - height(this.pos.x, this.pos.z) - 1.55; if (!k.hold && this.gap < 9) { const lim = -(.45 + Math.max(0, this.gap) * .5); if (this.vel.y < lim) this.vel.y += (lim - this.vel.y) * (1 - Math.exp(-dt * 7)) }
    // 螢幕導航只指定速度，海床、冰頂和艙壁仍走同一套碰撞解算。
    if (this.drive) {
      this.vel.copy(this.drive)
      // 只在巡航時加速，靠近目標、穿越肋骨或回中時保留原本的低速操控。
      const speed=this.vel.length()
      if(speed>12){
        const along=k.tan ? clamp(flow.dot(this.vel)/(speed*speed),0,.35)*k.tk : 0
        this.vel.multiplyScalar(1+(Math.max(0,k.thrust-1)+along)*(1-12/speed))
      }
    }
    this.pos.addScaledVector(this.vel, dt); void sp
    // 碰撞
    const n = t5.set(0, 0, 0), R = 1.55; for (let it = 0; it < 2; it++) { const h = height(this.pos.x, this.pos.z); normalAt(this.pos.x, this.pos.z, n); const pd = (this.pos.y - h) * n.y; if (pd >= R) break; this.pos.addScaledVector(n, R - pd); this.bounce(n, hit) }
    for (const b of this.boxes) { if (this.outside(b, this.pos, R)) continue; const p = t1.copy(this.pos).applyMatrix4(b.inv), q = t2.set(clamp(p.x, -b.h.x, b.h.x), clamp(p.y, -b.h.y, b.h.y), clamp(p.z, -b.h.z, b.h.z)), d = p.distanceTo(q); if (d < R) { if (d < 1e-4) { q.set(p.x, b.h.y, p.z); n.set(0, 1, 0) } else n.subVectors(p, q).normalize(); p.copy(q).addScaledVector(n, R); this.pos.copy(p.applyMatrix4(b.m)); n.transformDirection(b.m); this.bounce(n, hit) } }
    for (const q of this.posts) { const y = this.pos.y - q.p.y; if (y < q.h + R && y > -2) { const f2 = clamp(y / q.h), rr = q.r * lerp(1.35, .45, f2) + R, dx = this.pos.x - q.p.x, dz = this.pos.z - q.p.z, d = Math.hypot(dx, dz); if (d < rr && y < q.h + .8) { n.set(dx / (d || 1), 0, dz / (d || 1)); this.pos.addScaledVector(n, rr - d); this.bounce(n, hit) } } }
    for (const b of this.balls) { n.set((this.pos.x - b.p.x) / (b.r.x + R), (this.pos.y - b.p.y) / (b.r.y + R), (this.pos.z - b.p.z) / (b.r.z + R)); const d = n.length(); if (d < 1 && d > .01) { this.pos.set(b.p.x + n.x / d * (b.r.x + R), b.p.y + n.y / d * (b.r.y + R), b.p.z + n.z / d * (b.r.z + R)); n.set(n.x / (b.r.x + R), n.y / (b.r.y + R), n.z / (b.r.z + R)).normalize(); this.bounce(n, hit) } }
    for (const f of this.solids) { const d = f(this.pos); if (d < R) { outward(f, this.pos, d, n); this.pos.addScaledVector(n, R - d); this.bounce(n, hit) } }
    if (this.roof) { const y = this.roof(this.pos.x, this.pos.z) - R; if (this.pos.y > y) { const e = 1.2; n.set(this.roof(this.pos.x + e, this.pos.z) - y - R, -e, this.roof(this.pos.x, this.pos.z + e) - y - R); n.x = clamp(n.x, -3, 3); n.z = clamp(n.z, -3, 3); n.normalize(); this.pos.y = y; this.bounce(n, hit) } }
    if (this.pos.x > 500) { this.pos.x = clamp(this.pos.x, 812, 988); this.pos.z = clamp(this.pos.z, -206, 50) } else { this.pos.x = clamp(this.pos.x, -165, 165); this.pos.z = clamp(this.pos.z, -650, 60) }
    this.anim(dt)
  }
  private bounce(n: V3, hit: (v: number, p: V3) => void) { const v = this.vel.dot(n); if (v < 0) { this.vel.addScaledVector(n, -v * 1.25); if (v < -2.2) hit(-v, V().copy(this.pos).addScaledVector(n, -1.4)) } }
  anim(dt: number, closeRange?: number) {
    const t = U.uTime.value; for (let i = 0; i < this.props.length; i++) this.props[i].rotation.z += dt * (i % 2 ? (this.bal * 10 + 1.5) * this.powerK : (this.thrust * 34 + 2.5) * this.motorK)
    this.armT.lerp(this.armGoal, 1 - Math.exp(-dt * 5)); const st = this.grab < .02 && this.armGoal.distanceToSquared(STOW) < 1e-6 && this.armT.distanceToSquared(STOW) < 1e-5; if (st && !this.stowed) this.armT.copy(STOW); if (!st || !this.stowed) this.ik(); if (st !== this.stowed) { this.stowed = st; this.up.visible = this.fore.visible = this.wrist.visible = !st; for (const m of this.rest) m.visible = st }
    const flick = this.powerK < .2 && this.lamp ? (Math.sin(t * 31) * Math.sin(t * 13.7) > -.1 ? 1 : .1) : 1; this.lampK = damp(this.lampK, this.lamp && this.powerK > 0 ? 1 : 0, 9, dt) * 1; const flash = this.emerg && this.powerK <= 0 ? Math.exp(-(t % 1.25) * 3.2) : 0, L = Math.max(this.lampK * flick, flash * 1.7); this.now = L
    // 離目標太近時燈會自動調暗，避免整片過曝；高潮時燈會追著目標轉
    this.nk = damp(this.nk, clamp(Math.pow(this.near / 13, 1.8), flash > 0 ? .22 : .014, 1) * this.expo, 5, dt || .016); const g = t1.set(0, -.6, -14); if (this.track) { this.hull.worldToLocal(g.copy(this.track)); g.z = Math.min(g.z, -3); g.setLength(14) } this.td.lerp(g, 1 - Math.exp(-dt * 3)); this.spot.target.position.copy(this.td); const ld = t2.copy(this.td).sub(this.spot.position).normalize(); this.beams[0]?.quaternion.setFromUnitVectors(ZN, ld)
    // 打撈物比海床近得多。依燈口到近物的距離補償 1.5 次方衰減，切鏡當格就限光。
    const close = closeRange !== undefined, power = close ? smooth(1, 22, -this.pos.y) : 1
    if (close) this.now *= power * .52
    const limit = close ? 1.25 * Math.pow(closeRange, 1.5) : Infinity
    this.spot.intensity = L * power * Math.min(limit, 760 * this.nk * (this.lampRange / 38)); U.uLampK.value = L * power * (close ? .55 : 1) * lerp(.3, 1, smooth(14, 52, toMeters(-this.pos.y))); U.uLampR.value = this.lampRange; this.spot.getWorldPosition(U.uLampP.value); U.uLampD.value.copy(ld).transformDirection(this.hull.matrixWorld); this.ledM.emissiveIntensity = L * power * (close ? .68 : 9); (this.beacon.material as THREE.MeshBasicMaterial).color.setRGB(Math.sin(t * 3.2) > .82 && this.powerK > 0 ? 2.6 : .12, .02, .01); this.cabin.intensity = (.35 + .1 * Math.sin(t * 2)) * (this.powerK > 0 ? 1 : .15)
  }
  now = 0; private stowed: boolean | null = null
  setView(cockpit: boolean, dark: number, arm = false) { this.sweep.value.set((U.uTime.value * 1.6) % 6.28318, this.powerK > 0 ? 1 : 0); this.pilot.visible = !cockpit; this.inside.visible = this.dome.visible = !arm; for (const b of this.beams) { b.visible = !cockpit && this.now > .02; const u = (b.material as THREE.ShaderMaterial).uniforms; u.uK.value = this.now * lerp(.02, .09, dark); b.updateWorldMatrix(true, false); u.uInv.value.copy(b.matrixWorld).invert() } }
  private sweep = { value: new THREE.Vector2(0, 0) }; private gk = ''
  /** 儀表：掃描線每格轉，數字和光點有變才重畫 */
  draw(s: { o2: number; pw: number; hull: number; rating: number; blips: { x: number; y: number; k: number }[]; warn: string; head: number }) {
    const g = this.sg, W = 1024, m = toMeters(Math.max(0, -this.pos.y)), t = U.uTime.value, on = this.powerK > 0, wn = s.warn && Math.sin(t * 8) > -.3 ? s.warn : '', key = on ? [Math.round(m), (this.vel.y * -1).toFixed(1), s.rating, Math.round(s.o2 * 100), Math.round(s.pw * 100), Math.round(s.hull * 100), s.warn ? wn + '!' : Math.round(s.head), ...s.blips.map((b) => Math.round(b.x * 40) + ',' + Math.round(b.y * 40))].join() : '-'; if (key === this.gk) return; this.gk = key; g.fillStyle = '#020a0c'; g.fillRect(0, 0, W, 256); if (!on) { this.screens.needsUpdate = true; return }
    const T = (x: number, y: number, txt: string, sz: number, col = '#9fe8dc', al: CanvasTextAlign = 'left', w = 600) => { g.font = `${w} ${sz}px "Segoe UI","Microsoft JhengHei",sans-serif`; g.fillStyle = col; g.textAlign = al; g.fillText(txt, x, y) }
    T(28, 48, '深度', 24, '#4fa79e'); T(268, 130, Math.round(m).toString(), 92, '#e8fffa', 'right', 500); T(280, 130, 'm', 34, '#7fc9bf'); const f = clamp(m / s.rating); g.fillStyle = '#0d2b2d'; g.fillRect(28, 164, 320, 12); g.fillStyle = f > .92 ? '#ff5b3a' : f > .75 ? '#ffb64a' : '#45d6c0'; g.fillRect(28, 164, 320 * f, 12); T(28, 214, `耐壓 ${s.rating} m`, 24, '#6fb8b0'); T(348, 214, `${(this.vel.y * -1).toFixed(1)} m/s`, 24, '#6fb8b0', 'right')
    // 聲納圓盤
    const cx = 512, cy = 128, R = 106; g.strokeStyle = '#17504f'; g.lineWidth = 2; for (const k of [1, .66, .33]) { g.beginPath(); g.arc(cx, cy, R * k, 0, 7); g.stroke() } for (const b of s.blips) { g.fillStyle = `rgba(150,255,225,${b.k})`; g.beginPath(); g.arc(cx + b.x * R, cy + b.y * R, 5.5, 0, 7); g.fill() } g.fillStyle = '#e8fffa'; g.beginPath(); g.moveTo(cx, cy - 9); g.lineTo(cx + 6, cy + 7); g.lineTo(cx - 6, cy + 7); g.fill()
    const bar = (y: number, n: string, v: number, c: string) => { T(676, y + 8, n, 24, '#6fb8b0'); g.fillStyle = '#0d2b2d'; g.fillRect(760, y - 12, 170, 20); g.fillStyle = v < .25 ? '#ff5b3a' : c; g.fillRect(760, y - 12, 170 * clamp(v), 20); T(996, y + 8, Math.round(v * 100) + '', 26, '#e8fffa', 'right') }; bar(56, '氧氣', s.o2, '#62c7ff'); bar(104, '電力', s.pw, '#ffd05a'); bar(152, '船殼', s.hull, '#7de08c'); if (wn) T(676, 220, wn, 28, '#ff7a55'); else if (!s.warn) T(676, 220, `航向 ${String(Math.round(s.head)).padStart(3, '0')}°`, 24, '#4fa79e')
    this.screens.needsUpdate = true
  }
}
const m4 = new THREE.Matrix4(), t1 = V(), t2 = V(), t3 = V(), t4 = V(), t5 = V(), ZN = V(0, 0, -1)
export { smooth }
