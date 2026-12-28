// 城外篇的三個現場：地下停車場、山區民宿、公路隧道。和 Street 同一種介面：外景、車、水帶起點、隊友站哪裡、燈光。
import * as THREE from 'three'
import { Builder } from './geo.ts'
import { mat, PL, tex, W } from './mats.ts'
import { strobe, Truck, carIn } from './truck.ts'
import { Person, type Who } from './people.ts'
import { nightSky, type Road } from './street.ts'
import { tree } from './tree.ts'
import { waterMat } from './line.ts'
import type { LevelDef } from '../sim/level.ts'
export type PlaceKind = 'park' | 'inn' | 'tunnel'
type L4 = [x: number, y: number, z: number, fall: number, r: number, g: number, b: number]
export class Place {
  g = new THREE.Group(); folk: Person[] = []; truck!: Truck; trucks: Truck[] = []; cars: { o: THREE.Group; x: number; z: number; v: number; dir: number; yield01: number; y: boolean }[] = []; kind: PlaceKind; on = 1; sky!: THREE.Mesh; road: Road = { z: 0, x0: 0, x1: 0, park: 0 }
  /** 水帶從哪裡接出來、隊友站哪裡；plume＝外面看得到的煙從哪裡冒 */ hose: [number, number, number] = [0, 1, 0]; npc: [Who, number, number, number][] = []; plume: [number, number, number, number] | null = null
  protected lamps: L4[] = []; /** 車子的位置與方向 */ protected at: [number, number, number][] = []; protected spin: THREE.Object3D[] = []; /** 風機、閘門轉多快 */ fan = 0
  constructor(kind: PlaceKind) { this.kind = kind }
  *work(_def: LevelDef): Generator<void> {}
  protected *finish(b: Builder): Generator<void> { const exterior=yield* b.parts()
    exterior.traverse(o=>{o.matrixAutoUpdate=false; o.matrixWorldAutoUpdate=false})
    this.g.add(exterior); yield; for (const [i, t] of this.trucks.entries()) { const [x, z, r] = this.at[i]; t.g.position.set(x, 0, z); t.g.rotation.y = r; this.g.add(t.g) } this.truck = this.trucks[0]; this.g.add(this.sky); yield }
  traffic(_n: number) {}
  private low: boolean[] = []
  /** 二十幾公尺外看不出來的小零件（銅接頭、鋁件、篷布）不畫：從隧道深處往洞口看少十幾次繪製 */
  lod(x: number, z: number) { this.trucks.forEach((t, i) => { const p = t.g.position, d = Math.hypot(p.x - x, p.z - z), q = this.low[i] ? d > 21 : d > 24; if (q === !!this.low[i]) return; this.low[i] = q; t.g.traverse((o) => { if ((o as THREE.Mesh).isMesh && FINE.has(o.name)) o.visible = !q }) }) }
  update(t: number, near: number, dt = 0.016) {
    for (const p of this.folk) p.update(dt); const [r, bl] = strobe(t, this.on), S = this.at[0], w = Math.sin(t * 9) * 0.6; for (let i = 0; i < 2; i++) { const q = this.lamps[i]; if (!q) continue; PL.uPL.value[i].set(q[0], q[1], q[2], q[3]); PL.uPC.value[i].setRGB(q[4], q[5], q[6]) }
    PL.uPL.value[2].set(S[0] + w, 3.4, S[1] - 1, 0.035); PL.uPC.value[2].setRGB(0.75 * r, 0.1 * r, 0.05 * r); PL.uPL.value[3].set(S[0] - w, 3.4, S[1] + 1, 0.035); PL.uPC.value[3].setRGB(0.05 * bl, 0.2 * bl, 0.8 * bl); for (const o of this.spin) o.rotation.x += dt * this.fan * 26; waterMat().uniforms.uFi.value += (near - waterMat().uniforms.uFi.value) * Math.min(1, dt) }
  off() { for (const p of this.folk) p.dispose(); for (const c of PL.uPC.value) c.setRGB(0, 0, 0); mat('strobeA').emissiveIntensity = mat('strobeB').emissiveIntensity = 0 }
}
const FINE = new Set(['brass', 'paintY', 'canvas', 'orange', 'alu', 'metal', 'metalD', 'amberl'])
/** 樓房：貼圖立面，朝 face（0 南、1 北、2 東、3 西） */
const tower = (b: Builder, x: number, y: number, z: number, w: number, h: number, face: number, u = 0) => { const U = [[w, 0, 0], [-w, 0, 0], [0, 0, -w], [0, 0, w]][face]; b.quad('facadeW', [x, y, z], U, [0, h, 0], 1, [u, 0, u + w / 12.8, h / 12.8]) }
/** 一整圈的山：三層稜線、薄霧、星星。glow＝哪一側有城市或火的光 */
export function hills(glow: [number, number, number, number] = [0.5, 0.16, 0.12, 0.07]) {
  const sm = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { uN: { value: tex('noise.png', false) }, uG: { value: new THREE.Vector4(...glow) }, uDawn: { value: 0 } }, vertexShader: 'varying vec3 vP; void main(){ vP=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 vP; uniform sampler2D uN; uniform vec4 uG; uniform float uDawn; float rg(float a,float k,float o){ return texture2D(uN,vec2(a*k+o,o*.7+.13)).r*.62+texture2D(uN,vec2(a*k*3.1+o*2.,.41+o)).g*.30+texture2D(uN,vec2(a*k*9.+o,.77)).r*.08; }
    void main(){ vec3 d=normalize(vP); float a=atan(d.z,d.x)/6.2831853+.5, e=d.y; vec3 sky=mix(vec3(.030,.036,.052),vec3(.006,.010,.022),pow(max(e,0.),.5)); sky=mix(sky,mix(vec3(.95,.42,.16),vec3(.16,.20,.34),smoothstep(0.,.42,e)),uDawn); float g=exp(-pow(abs(fract(a-uG.x+.5)-.5)*7.,2.)); sky+=uG.yzw*g*exp(-max(e,0.)*7.);
      vec2 q=d.xz/(max(e,0.)+.25); float cl=texture2D(uN,q*.11).r*.6+texture2D(uN,q*.27+.3).g*.4; vec2 sp=vec2(a*1000.,e*230.); vec2 c=floor(sp); float s=fract(sin(dot(c,vec2(12.9,78.2)))*43758.5); float st=step(.9955,s)*(.25+fract(s*7919.)*.75)*smoothstep(.45,.0,length(fract(sp)-.5))*smoothstep(.12,.3,e)*smoothstep(.62,.42,cl); sky+=vec3(.55,.6,.7)*st*(1.-uDawn); sky+=vec3(.022,.024,.032)*smoothstep(.45,.75,cl)*(1.+uDawn*6.);
      vec3 col=sky; for(int i=0;i<3;i++){ float k=float(i); float h=.27-.085*k+(rg(a,2.+k*1.7,k*.37)-.5)*(.30-.05*k); float m=smoothstep(h+.004,h-.004,e); vec3 hc=mix(vec3(.020,.026,.034),vec3(.007,.010,.009),k*.5)*(1.+uDawn*7.); hc+=mix(vec3(.016,.019,.024),vec3(.25,.15,.10),uDawn)*smoothstep(h-.16,h-.01-.05*k,e)*(.0+.5*(2.-k)*.5); hc+=uG.yzw*g*.25*smoothstep(h-.1,h,e); col=mix(col,hc,m); } gl_FragColor=vec4(col,.03); }` })
  const o = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 14), sm); o.renderOrder = -5; o.frustumCulled = false; return o }
const lampPole = (b: Builder, x: number, z: number, h: number, dz: number) => { b.cyl('metalD', x, 0, z, 0.085, 0.055, h, 10); b.tube('metalD', [[x, h - 0.1, z], [x, h + 0.4, z + dz * 0.3], [x, h + 0.5, z + dz]], 0.04, 8, 6); b.box('metalD', x, h + 0.4, z + dz * 1.15, 0.26, 0.1, 0.7, 0.03); b.box('sodium', x, h + 0.385, z + dz * 1.15, 0.2, 0.03, 0.56, 0.01) }
/** 地下停車場：車道口在下沉式的庭院裡，抬頭看得到上面的樓 */
class Park extends Place {
  constructor() { super('park'); this.road = { z: 11, x0: 0, x1: 16, park: 4.7 }; this.hose = [6.4, 1.15, 12.4]; this.npc = [['medic', 8.7, 15.9, Math.PI], ['ff', 8.3, 8.4, 0.6]]; this.lamps = [[6.5, 6.2, 11, 0.03, 3.0, 3.1, 3.2], [-6, 9, 13, 0.02, 3.2, 1.8, 0.75]] }
  *work(def: LevelDef) {
    const b = new Builder(), o = def.rooms.find((r) => r.out)!, X0 = o.x, X1 = o.x + o.w, Z0 = o.z, Z1 = o.z + o.d, H = 4.2, D = def.doors[0], d0 = D.z - D.w! / 2, d1 = D.z + D.w! / 2
    // 東牆：大開口的兩側與上緣
    b.quad('concrete', [X1, 0, Z0], [0, 0, d0 - Z0], [0, H, 0]); b.quad('concrete', [X1, 0, d1], [0, 0, Z1 - d1], [0, H, 0]); b.quad('concrete', [X1, D.h!, d0], [0, 0, D.w!], [0, H - D.h!, 0]); b.quad('sign3', [X1 - 0.03, 2.98, D.z - 3], [0, 0, 6], [0, 0.95, 0], 1, [0, 0.75, 1, 1]); for (let i = 0; i < 14; i++) b.box(i % 2 ? 'yellow' : 'black', X1 - 0.06, D.h! - 0.12, d0 + 0.25 + i * 0.5, 0.1, 0.22, 0.5, 0.01)
    // 南牆、西邊上去的車道
    b.quad('concrete', [X1, 0, Z1], [X0 - X1, 0, 0], [0, H, 0]); b.quad('concrete', [X0, 0, 8], [0, 0, Z0 - 8], [0, H, 0]); b.quad('concrete', [X0, 0, Z1], [0, 0, 14 - Z1], [0, H, 0]); b.quad('concrete', [-13, H, 14], [13 + X0, -H, 0], [0, 0, -6], 3); b.quad('concrete', [-13, 0, 8], [13 + X0, 0, 0], [0, H + 1, 0]); b.quad('concrete', [X0, 0, 14], [-13 - X0, 0, 0], [0, H + 1, 0]); for (let i = 0; i < 9; i++) b.push(-12 + i * 1.4, H * (1 - (i * 1.4 + 1) / 13.5) + 0.05, 11, 0, 0, -0.302).box('yellow', 0, 0, 0, 0.12, 0.012, 5.4, 0.004).pop()
    yield; for (const [x, z, w, d] of [[(X0 + X1) / 2, Z0 - 0.12, o.w + 0.4, 0.3], [(X0 + X1) / 2, Z1 + 0.12, o.w + 0.4, 0.3], [X1 + 0.12, (Z0 + Z1) / 2, 0.3, o.d]]) { b.box('concrete', x, H - 0.05, z, w, 0.22, d, 0.02); const lx = w > d, n = Math.round(Math.max(w, d) / 1.6); for (let i = 0; i <= n; i++) b.cyl('metalD', lx ? x - w / 2 + (i * w) / n : x, H + 0.15, lx ? z : z - d / 2 + (i * d) / n, 0.022, 0.022, 0.95, 6); for (const y of [0.55, 1.05]) b.box('metalD', x, H + y, z, lx ? w : 0.035, 0.035, lx ? 0.035 : d, 0.008) }
    b.quad('concrete', [X0 - 14, H, Z0 - 0.2], [30, 0, 0], [0, 0, -4]); b.quad('concrete', [X0 - 14, H, Z1 + 4.2], [30, 0, 0], [0, 0, -4]); tower(b, -13, H, Z0 - 3.4, 30, 16, 0, 0.1); tower(b, 17, H, Z1 + 3.4, 30, 13, 1, 0.45); tower(b, 17.2, H, 1, 20, 19, 3, 0.2); tower(b, -24, H, 30, 40, 22, 2, 0.6)
    lampPole(b, -6, 15.4, H + 5.4, -1.6); b.tube('red', [[0.8, 3.4, Z0 + 0.16], [9, 3.4, Z0 + 0.16], [15.9, 3.4, Z0 + 0.16]], 0.05, 8, 8); b.box('metalD', 12.6, 1.1, Z0 + 0.14, 0.62, 0.82, 0.24, 0.02); b.box('white', 12.6, 1.18, Z0 + 0.27, 0.5, 0.64, 0.02, 0.01); for (const x of [10.6, 14.9]) { b.cyl('orange', x, 0.02, 7.6, 0.13, 0.03, 0.62, 16); b.cyl('reflect', x, 0.3, 7.6, 0.088, 0.068, 0.11, 16); b.box('orange', x, 0, 7.6, 0.36, 0.03, 0.36, 0.01) }
    yield* this.inside(b, def); this.trucks = [new Truck('rescue', true, true)]; yield; this.at = [[this.road.park, this.road.z, Math.PI]]; this.sky = nightSky(); yield* this.finish(b) }
  /** 停車格線、管線、消防管、排風管、柱子護角、車擋 */
  private *inside(b: Builder, def: LevelDef) {
    const hs = def.rooms.filter((r) => r.id[0] === 'h'), x0 = hs[0].x, x1 = hs[hs.length - 1].x + hs[hs.length - 1].w, z0 = hs[0].z, z1 = z0 + hs[0].d; for (const [z, s] of [[z0, 1], [z1, -1]]) { for (let x = x0 + 0.6; x < x1; x += 2.62) { b.quad('markW', [x - 0.05, 0.006, s > 0 ? z + 5 : z], [0.1, 0, 0], [0, 0, -5]); b.box('concrete', x + 1.31, 0, z + s * 0.62, 1.7, 0.11, 0.16, 0.03) } b.quad('markW', [x0, 0.006, z + s * 5 + 0.05], [x1 - x0, 0, 0], [0, 0, -0.1]) }
    for (let x = x0 + 4; x < x1 - 2; x += 8) { b.push(x, 0.007, 12.9).quad('markW', [-1.2, 0, 0.07], [1.6, 0, 0], [0, 0, -0.14]).quad('markW', [0.4, 0, 0.3], [0.7, 0, -0.3], [-0.0, 0, -0.3]).pop() } yield
    const H = 2.9, run = (m: string, z: number, y: number, r: number) => b.tube(m, [[x0 + 0.1, y, z], [(x0 + x1) / 2, y, z], [x1 - 0.1, y, z]], r, 6, 8); run('red', 6.6, H - 0.2, 0.055); run('red', 15.4, H - 0.2, 0.055); run('alu', 7.0, H - 0.17, 0.04); run('alu', 14.9, H - 0.18, 0.07); for (let x = x0 + 1.6; x < x1; x += 3.2) for (const z of [6.6, 15.4]) { b.cyl('red', x, H - 0.34, z, 0.012, 0.012, 0.14, 6); b.cyl('brass', x, H - 0.37, z, 0.03, 0.02, 0.035, 8) }
    b.box('metal', (x0 + x1) / 2, H - 0.5, 9.0, x1 - x0 - 1.2, 0.42, 0.62, 0.02); for (let x = x0 + 1; x < x1; x += 1.6) b.box('metalD', x, H - 0.51, 9.0, 0.04, 0.44, 0.66, 0.004); for (const x of [x0 + 8, x0 + 16]) for (const z of [7.5, 14.5]) { for (let i = 0; i < 4; i++) b.box(i % 2 ? 'black' : 'yellow', x, 0.12 + i * 0.24, z, 0.53, 0.24, 0.53, 0.02) } for (const x of [x0 + 7, x1 - 5]) { b.box('metalD', x, H - 0.52, 11, 0.05, 0.3, 0.05, 0.004); b.box('exitg', x, H - 0.62, 11, 0.08, 0.2, 0.62, 0.01) }
    // 停電時仍可看見防火門上的反光護板、門側指示燈與牆面導線。
    for(const d of def.doors)if(d.id==='lift'||d.id==='booth'){
      const x=x1-.04,z=d.z+d.w!*.5+.21
      b.box('metalD',x,d.h??2.1,d.z,.22,.16,1.34,.018)
      b.box('exitg',x-.12,(d.h??2.1)+.038,d.z,.035,.068,.76,.008)
      b.box('alu',x,1.07,z,.09,.41,.19,.012)
      b.box('metalD',x-.052,1.15,z,.025,.21,.13,.003)
      b.box('exitg',x-.07,1.29,z,.016,.024,.052,.002)
      b.cyl('metalD',x,1.48,z,.018,.018,H-1.48,7)
      for(const side of [-1,1]){
        const zz=d.z+side*(d.w!*.5+.06)
        b.box('yellow',x,.14,zz,.075,1.18,.092,.006)
        for(let j=0;j<4;j++)b.box('black',x-.042,.23+j*.28,zz,.012,.12,.094,0)
      }
    }
    /* 充電柱 */ for (const x of [30.4, 33]) { b.box('white', x, 0, z0 + 0.3, 0.34, 1.35, 0.24, 0.05); b.box('exitg', x, 0.98, z0 + 0.43, 0.18, 0.1, 0.012, 0.004); b.quad('sign3', [x - 0.4, 1.6, z0 + 0.02], [0.8, 0, 0], [0, 0.4, 0], 1, [0.5, 0, 1, 0.25]) } yield }
}
/** 山區民宿：木屋、前院、溪 */
class Inn extends Place {
  water: THREE.Mesh | null = null
  constructor() { super('inn'); this.road = { z: 24.2, x0: 0, x1: 26, park: 6.6 }; this.hose = [6.9, 1.18, 22.85]; this.npc = [['medic', 1.8, 19.6, 1.2], ['ff', 11.6, 25.6, 2.6]]; this.plume = [18.5, 5.4, 9, 1.35]; this.lamps = [[12, 3.4, 16.4, 0.09, 1.7, 1.0, 0.42], [25, 6.4, 24.5, 0.035, 2.6, 1.5, 0.62]] }
  *work(def: LevelDef) {
    const b = new Builder(), o = def.rooms.find((r) => r.out)!, X0 = o.x, X1 = o.x + o.w, Z0 = o.z, Z1 = o.z + o.d, H = 2.85, hx0 = 2.9, hx1 = 21.6
    // 屋頂：兩坡瓦面、簷口、木柱走廊、燈籠
    for (const [z, s] of [[Z0 + 1.7, 1], [-0.4, -1]]) { const L = hx1 - hx0 + 1.6; b.push((hx0 + hx1) / 2, H + 0.1, z, 0, s * 0.42); const dp = 9.9; b.box('metalD', 0, 0, (-s * dp) / 2, L, 0.1, dp, 0.02); for (let i = 0; i < 24; i++) b.box('black', -L / 2 + 0.4 + (i * (L - 0.8)) / 23, 0.1, (-s * dp) / 2, 0.07, 0.05, dp - 0.1, 0.02); b.pop() } b.box('metalD', (hx0 + hx1) / 2, H + 4.1, 7.65, hx1 - hx0 + 1.7, 0.2, 0.5, 0.06)
    for (const s of [0, 1]) { const x = s ? hx1 : hx0, u = s ? -1 : 1; b.quad('plank', s ? [x, 0, 14.2] : [x, 0, 1.9], [0, 0, s ? -12.3 : 12.3], [0, H + 0.2, 0]); for (let i = 0; i < 6; i++) b.box('plank', x, H + 0.1 + i * 0.62, 7.9 + 0, 0.12, 0.64, 12.4 - i * 2.1, 0.01); void u } yield
    b.box('veneer', 12.2, 0.0, Z0 + 0.75, 18.4, 0.1, 1.5, 0.02); for (const x of [3.4, 7.6, 10.7, 13.4, 16.4, 21]) { b.box('veneer', x, 0, Z0 + 1.42, 0.16, H, 0.16, 0.02); b.push(x, H - 0.42, Z0 + 1.05, 0, 0.7).box('veneer', 0, 0, 0, 0.1, 0.1, 0.8, 0.01).pop() } b.box('veneer', 12.2, H - 0.14, Z0 + 1.42, 18.6, 0.18, 0.18, 0.02); b.quad('sign3', [10.3, 2.36, Z0 + 1.52], [3.5, 0, 0], [0, 0.42, 0], 1, [0, 0.5, 1, 0.75]); b.box('veneer', 12.05, 2.33, Z0 + 1.48, 3.62, 0.5, 0.05, 0.01); for (const x of [9.8, 14.3]) { b.cyl('metalD', x, 2.3, Z0 + 1.42, 0.008, 0.008, 0.3, 5); b.lathe('paperL', [[0.02, 0], [0.09, 0.02], [0.13, 0.13], [0.09, 0.25], [0.02, 0.27]], x, 2.05, Z0 + 1.42, 14); b.box('black', x, 2.31, Z0 + 1.42, 0.1, 0.03, 0.1, 0.01) }
    // 院子外的地、溪岸、溪
    const Q = (m: string, x: number, z: number, w: number, d: number, y = 0) => b.quad(m, [x, y, z + d], [w, 0, 0], [0, 0, -d]); Q('ground', -34, -6, 34 + X0, 60, -0.012); Q('ground', X0, Z1, X1 - X0, 24, -0.012); Q('ground', X0, -6, X1 - X0, 6 + Z0, -0.012); b.quad('ground', [X1, 0, 54], [2.2, -0.75, 0], [0, 0, -62]); Q('ground', 33.4, -8, 30, 62, 0.35); b.quad('ground', [31.4, -0.7, 54], [2.1, 1.05, 0], [0, 0, -62])
    let k = 91; const r = () => ((k = (k * 16807) % 2147483647) / 2147483647); const rock = new THREE.IcosahedronGeometry(1, 1), P = rock.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = 1 + 0.16 * Math.sin(x * 5.1 + z * 3.3) + 0.12 * Math.sin(y * 7 + x * 2); P.setXYZ(i, x * q, y * q, z * q) } rock.computeVertexNormals(); for (let i = 0; i < 46; i++) { const z = -4 + (i / 46) * 40 + r(), far = i % 3 === 0, x = far ? 31.8 + r() * 1.6 : X1 + 0.9 + r() * 1.5; if (!far && Math.abs(z - 21.4) < 1.5) continue; const s = 0.22 + r() * 0.5; b.geo('rockw', rock, x, far ? 0 : -0.35, z, r() * 6, r(), r(), [s * 1.2, s * 0.7, s]) } for (let i = 0; i < 9; i++) { const s = 0.2 + r() * 0.3; b.geo('rockw', rock, 28.6 + r() * 2.6, -0.72, r() * 34, r() * 6, 0, 0, [s, s * 0.6, s]) } yield
    for (const [x, z, h, q] of [[-3, 13, 4.6, 2.1], [-6, 21, 5.4, 2.4], [1, 31, 5, 2.2], [9, 33, 5.6, 2.4], [18, 32, 4.8, 2.1], [35, 6, 5.6, 2.5], [36, 17, 5, 2.2], [35, 29, 5.8, 2.6], [25.4, 6, 4.4, 1.9], [-2.6, 4, 5.4, 2.3]]) { tree(b, x, z, h, q, 30); yield }
    for (let i = 0; i < 90; i++) { const x = i % 2 ? X1 + r() * 1.4 : -1 - r() * 5 + (i % 4 ? 0 : 27), z = r() * 34; if (x > X0 && x < X1 && z > 1 && z < Z1) continue; const h = 0.3 + r() * 0.4; for (let j = 0; j < 2; j++) { b.push(x, x > X1 ? -(x - X1) * 0.34 : 0, z, r() * 6, 0.12); b.quad('grass', [-0.05, 0, 0], [0.1, 0, 0], [0.04, h, 0.1]); b.pop() } }
    for (let z = 15.2; z < 20; z += 1.3) b.box('veneer', X1 - 0.1, 0, z, 0.1, 0.9, 0.1, 0.01); for (const y of [0.42, 0.78]) b.box('veneer', X1 - 0.1, y, 17.3, 0.05, 0.1, 5, 0.01); lampPole(b, 25.6, 26.4, 5.8, -1.5); for (const [x, z] of [[24.2, 20.4], [24.4, 22.8]]) { b.cyl('orange', x, 0.02, z, 0.13, 0.03, 0.62, 14); b.cyl('reflect', x, 0.3, z, 0.088, 0.068, 0.11, 14) }
    this.trucks = [new Truck('pump', false, true)]; yield; this.at = [[this.road.park, this.road.z, 0]]; this.sky = hills([0.06, 0.05, 0.035, 0.03]); yield* this.finish(b); const w = (this.water = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 62).rotateX(-Math.PI / 2), waterMat())); w.position.set(29.9, -0.62, 23); this.g.add(w); const u = waterMat().uniforms; u.uFl.value.set(0.06, 0.8); u.uLp.value.set(25, 6.4, 24.5, 2.4); u.uLc.value.setRGB(1.6, 0.95, 0.4) }
}
/** 公路隧道：洞口在山腳，裡面排著車 */
class Tunnel extends Place {
  constructor() { super('tunnel'); this.road = { z: 2.5, x0: 0, x1: 20, park: 5.2 }; this.hose = [8.9, 1.15, 3.9]; this.npc = [['medic', 10.8, 1.5, 0.5], ['ff', 1.2, 5.6, 1.7]]; this.plume = [21, 6.2, 5.5, 1.2]; this.lamps = [[9, 6.6, 5.5, 0.024, 3.3, 3.3, 3.2], [19.4, 6.0, 5.5, 0.05, 2.4, 1.3, 0.5]] }
  *work(def: LevelDef) {
    const b = new Builder(), o = def.rooms.find((r) => r.out)!, X1 = o.x + o.w, XE = def.rooms[def.rooms.length - 1].x + def.rooms[def.rooms.length - 1].w, Z0 = o.z, Z1 = o.z + o.d, H = 5.2, ch = 1.7, cz = (Z0 + Z1) / 2
    // 洞口：混凝土牆、拱形開口、招牌、號誌
    b.quad('concrete', [X1, H, Z0 - 6], [0, 0, o.d + 12], [0, 3.6, 0]); b.quad('concrete', [X1, 0, Z0 - 6], [0, 0, 6], [0, H, 0]); b.quad('concrete', [X1, 0, Z1], [0, 0, 6], [0, H, 0]); b.box('concrete', X1 - 0.2, H + 3.5, cz, 0.7, 0.4, o.d + 12.4, 0.05); b.quad('sign3', [X1 - 0.05, H + 1.2, cz - 3.6], [0, 0, 7.2], [0, 1.1, 0], 1, [0, 0.25, 1, 0.5]); for (const z of [cz - 2.5, cz + 2.5]) { b.box('black', X1 - 0.18, H + 0.2, z, 0.2, 0.62, 0.62, 0.04); b.geo('taill', new THREE.TorusGeometry(0.2, 0.03, 6, 18), X1 - 0.3, H + 0.51, z, Math.PI / 2) } for (let i = 0; i < 9; i++) for (const z of [Z0 - 0.02, Z1 + 0.02]) b.box(i % 2 ? 'yellow' : 'black', X1 - 0.05, i * 0.34, z, 0.12, 0.34, 0.24, 0.01)
    /* 外面的地、護欄、山坡 */ const Q = (m: string, x: number, z: number, w: number, d: number, y = 0) => b.quad(m, [x, y, z + d], [w, 0, 0], [0, 0, -d]); Q('asphalt', -60, Z0 - 0.4, 60 + o.x, o.d + 0.8, -0.006); Q('ground', -60, Z0 - 30, 60 + X1, 30, -0.02); Q('ground', -60, Z1, 60 + X1, 30, -0.02); for (const z of [cz]) for (let x = -58; x < X1 + 0.5; x += 6) b.quad('markW', [x, 0.008, z + 0.06], [2.8, 0, 0], [0, 0, -0.12]); for (const z of [Z0 + 0.25, Z1 - 0.13]) b.quad('markW', [-58, 0.008, z], [58 + XE, 0, 0], [0, 0, -0.12]); for (const z of [Z0 - 0.3, Z1 + 0.3]) { for (const y of [0.42, 0.66]) b.box('alu', -20, y, z, 80, 0.16, 0.06, 0.03); for (let x = -56; x < X1; x += 4) b.box('metalD', x, 0, z, 0.1, 0.84, 0.1, 0.01) }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.quad('ground', s < 0 ? [X1 + 0.5, H + 3.7 - i * 0.2, Z0 - 6 + 0] : [X1 + 0.5, H + 3.7, Z1 + 6], s < 0 ? [6, 5, 0] : [6, 5, 0], s < 0 ? [0, -6, -12] : [0, -6, 12]); b.quad('ground', [X1 + 0.4, H + 3.6, Z0 - 6], [0, 0, o.d + 12], [16, 11, 0]); yield; for (const [x, z, h, r] of [[-12, -5, 5, 2.2], [-22, 17, 5.4, 2.4], [4, -4.6, 4.8, 2.1], [12, 16.4, 5.2, 2.3], [-4, 16, 5, 2.2]]) { tree(b, x, z, h, r, 28); yield }
    // 裡面：兩側斜頂（看起來是拱）、支撐環、燈帶、風機、電話、步道
    for (const [a, s] of [[Z0, 1], [Z1, -1]]) { b.quad('concrete', s > 0 ? [X1, H - ch, a + 0.01] : [XE, H - ch, a - 0.01], [s * (XE - X1), 0, 0], [0, ch, s * ch * 1.1]); b.box('concrete', (X1 + XE) / 2, 0, a + s * 0.3, XE - X1, 0.2, 0.6, 0.03); for (let x = X1 + 0.05; x < XE; x += 5.5) { b.push(x, H - ch, a + s * 0.02, 0, s * 0.833).box('concrete', 0, -0.05, 0, 0.42, ch * 1.55, 0.18, 0.02).pop(); b.box('concrete', x, 0, a + s * 0.05, 0.42, H - ch, 0.16, 0.02) } for (let x = X1 + 2.8; x < XE; x += 5.5) { b.push(x, H - 0.72, a + s * 1.22, 0, s * 0.833).box(x < X1 + 14 ? 'sodium' : 'lampOff', 0, 0, 0, 1.3, 0.24, 0.1, 0.02).pop(); b.box('reflect', x, 0.62, a + s * 0.02, 0.14, 0.1, 0.03, 0.01) } b.box('white', (X1 + XE) / 2, 1.05, a + s * 0.015, XE - X1, 0.06, 0.02, 0.004); b.tube('red', [[X1, 2.6, a + s * 0.1], [(X1 + XE) / 2, 2.6, a + s * 0.1], [XE, 2.6, a + s * 0.1]], 0.06, 6, 8); b.box('metalD', (X1 + XE) / 2, 3.1, a + s * 0.16, XE - X1, 0.06, 0.26, 0.01) } yield
    for (let x = X1 + 0.05; x < XE; x += 5.5) b.box('concrete', x, H - 0.16, cz, 0.42, 0.2, o.d - ch * 2, 0.02); for (const x of [25, 36, 47, 58]) { b.box('exitg', x, 2.0, Z0 + 0.06, 0.62, 0.3, 0.05, 0.01); b.box('orange', x + 1.1, 0.95, Z0 + 0.12, 0.42, 0.62, 0.2, 0.03) }
    /* 同一排的風扇同一根軸，合成一件一起轉 */ for (const z of [cz - 1.5, cz + 1.5]) { const f = new Builder(); for (const x of [23.6, 34.6, 45.6]) { b.push(x, H - 0.62, z, 0, 0, Math.PI / 2); b.geo('metal', new THREE.CylinderGeometry(0.4, 0.4, 1.9, 20, 1, true)); b.pop(); for (const e of [-0.6, 0.6]) b.box('metalD', x + e, H - 0.24, z, 0.06, 0.2, 0.5, 0.01); for (let i = 0; i < 6; i++) f.push(x, 0, 0, 0, (i * Math.PI) / 3).box('alu', 0, 0.06, 0, 0.03, 0.3, 0.13, 0.01).pop(); f.sphere('alu', x, 0, 0, 0.09) } const o = f.build(); o.position.set(-0.86, H - 0.62, z); this.spin.push(o); this.g.add(o) } yield
    this.trucks = [new Truck('pump', false, true), new Truck('rescue', true, true)]; yield; this.at = [[this.road.park, this.road.z, 0], [4.9, 8.0, Math.PI]]; this.sky = hills([0.95, 0.20, 0.08, 0.03]); yield* this.finish(b) }
}
export const PLACES: Record<PlaceKind, () => Place> = { park: () => new Park(), inn: () => new Inn(), tunnel: () => new Tunnel() }
void carIn; void W
