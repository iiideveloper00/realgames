// 關卡 → 牆、地、天花板、門窗、燈具、家具
import * as THREE from 'three'
import { C, PROP_FOOT, type Level, type Door, type Win } from '../sim/level.ts'
import { Builder } from './geo.ts'
import { PROPS, reseed } from './props.ts'
import { mat, patch, tex } from './mats.ts'
const FLOOR: Record<string, string> = { tile: 'floor_tile', wood: 'wood_floor', concrete: 'concrete', terrazzo: 'terrazzo', asphalt: 'asphalt', soil: 'ground' }
const WALL: Record<string, string> = { plaster: 'plaster', tile: 'walltile', concrete: 'concrete', steel: 'steel', facade: 'facade_tile', plank: 'plank' }
export class DoorView { seam?:THREE.Group; g = new THREE.Group(); leaf: THREE.Object3D; d: Door; handle = new THREE.Vector3(); fallen = 0
  constructor(d: Door, leaf: THREE.Object3D) { this.d = d; this.leaf = leaf } }
export class LevelView {
  root = new THREE.Group(); doors: DoorView[] = []; panes: THREE.Mesh[] = []; L: Level; roll: THREE.Object3D | null = null
  private road?:THREE.Material
  dispose(){this.road?.dispose()}
  constructor(L: Level, lazy = false) { this.L = L; if (!lazy) for (const _ of this.work()); }
  /** 分批建好整棟：載入時每做一段就停一下 */
  *work(): Generator<void> {
    const { L } = this, b = new Builder(); reseed(L.def.id.length + 3); this.shell(b); yield; this.wins(b); yield; let n = 0
    const park=L.def.id==='park',tunnel=L.def.id==='tunnel'
    // 沿車道成對布燈。燈罩、反光帶和原本的金屬件一起畫。
    if(park||tunnel)for(let x=park?19:22;x<(park?41:62);x+=5.5){
      for(const side of [-1,1]){
        const z=(park?11:5.5)+side*(park?2.92:4.74),y=park?2.14:1.43
        b.box('metalD',x,y,z,1.24,.17,.17)
        b.box(side<0?'lampOn':'amberl',x,y+.026,z,1.13,.112,.19)
        if(park)b.box('metalD',x,y+.17,z,.048,.59,.048)
      }
    }
    for (const p of L.def.props) { if (++n % 3 === 0) yield; const f = PROP_FOOT[p.t]; b.push(p.x, 0, p.z, ((p.r ?? 0) * Math.PI) / 180);
      if(park && p.t==='pillar'){
        b.box('concrete',0,0,0,.36,2.9,.36,.023)
        for(let j=0;j<4;j++)b.box(j%2?'black':'yellow',0,.07+j*.155,0,.392,.152,.392)
        b.box('reflect',0,1.29,0,.372,.047,.372)
      }else PROPS[p.t](b,p.v??0,p.w??f[0],p.d??f[1],p.h??f[2])
      b.pop() }
    for (const w of L.def.weak ?? []) { b.box('pit', w.x + w.w / 2, -2.6, w.z + w.d / 2, w.w + 1.6, 0.1, w.d + 1.6); for (let i = 0; i < 6; i++) b.push(w.x + Math.random() * w.w, -2.5, w.z + Math.random() * w.d, i, 0.3).box('char' in b ? 'pit' : 'pit', 0, 0, 0, 1.2, 0.1, 0.16).pop(); const x0 = w.x - 0.5, z0 = w.z - 0.5, W = w.w + 1, D = w.d + 1; b.quad('pit', [x0, -2.6, z0], [W, 0, 0], [0, 2.55, 0]); b.quad('pit', [x0 + W, -2.6, z0 + D], [-W, 0, 0], [0, 2.55, 0]); b.quad('pit', [x0, -2.6, z0 + D], [0, 0, -D], [0, 2.55, 0]); b.quad('pit', [x0 + W, -2.6, z0], [0, 0, D], [0, 2.55, 0]) }
    const shell=yield* b.parts({ shadow: true })
    if(park||tunnel){
      const key=park?'concrete':'asphalt',road=shell.getObjectByName(key) as THREE.Mesh
      // 依視線與燈帶高度求鏡像交點。只在積水裡看得到破碎的倒影。
      if(road)road.material=this.road=patch(mat(key).clone(),{key:'emergency',u:{
        lamps:{value:new THREE.Vector4(park?19:22,park?11:5.5,park?2.92:4.74,park?2.2:1.5)}
      },headF:'\nuniform vec4 lamps;',mapF:`{
        vec2 p=vW.xz-lamps.xy;
        vec2 d=vec2(mod(p.x+2.75,5.5)-2.75,abs(p.y)-lamps.z);
        vec3 tint=p.y<0.?vec3(.46,.78,1.):vec3(1.,.49,.13);
        gLight+=(.17+tint*1.65/(1.+dot(d,d)*.68))*gAO;
        if(vW.y<.04 && vWN.y>.8){
          vec2 n=texture2D(uNoise,vW.xz*vec2(.17,.48)).rg;
          float wet=smoothstep(.49,.59,n.r*.64+n.g*.36);
          vec2 hit=p+(vW.xz-cameraPosition.xz)*lamps.w/max(.3,cameraPosition.y);
          vec2 delta=vec2(mod(hit.x+2.75,5.5)-2.75,abs(hit.y)-lamps.z)+(n-.5)*.81;
          gWet=max(gWet,wet*.9);
          gSpec+=tint*wet*(.16+1.42/(1.+dot(delta*delta,vec2(2.1,19.))));
        }
      }`})
    }
    shell.traverse(o=>{o.matrixAutoUpdate=false; o.matrixWorldAutoUpdate=false})
    this.root.add(shell); for (const d of L.doors) { this.door(d); yield }
  }
  private shell(b: Builder) {
    const { L } = this, { nx, nz, room, solid, door } = L
    L.rooms.forEach((r) => {
      const H = r.h ?? L.def.h; b.quad(FLOOR[r.floor], [r.x, 0, r.z + r.d], [r.w, 0, 0], [0, 0, -r.d])
      if (r.out) return
      const cm = r.wall === 'steel' ? 'steel' : 'ceiling'; b.quad(cm, [r.x, H, r.z], [r.w, 0, 0], [0, 0, r.d])
      const cx = r.x + r.w / 2, cz = r.z + r.d / 2, on = L.def.power ? 'lampOn' : 'lampOff'
      if (r.lamp === 'round') { b.lathe('metal', [[0.24, 0], [0.25, 0.05], [0, 0.05]], cx, H - 0.05, cz, 26); b.lathe(on, [[0, -0.07], [0.12, -0.055], [0.21, -0.02], [0.235, 0.02]], cx, H - 0.05, cz, 26) }
      if (r.lamp === 'tube') { const lx = r.w > r.d; for (let i = 0, n = Math.max(1, Math.round(Math.max(r.w, r.d) / 3.5)); i < n; i++) { const t = (i + 0.5) / n - 0.5; b.push(lx ? cx + t * r.w : cx, H, lx ? cz : cz + t * r.d, lx ? 0 : 1.571); b.box('white', 0, -0.06, 0, 1.24, 0.06, 0.13, 0.01); b.cyl(on, -0.58, -0.085, 0, 0.016, 0.016, 1.16, 10, 0, -1.571); b.pop() } }
      if (r.lamp === 'high') for (const [a, c] of [[0.27, 0.27], [0.73, 0.73]]) { const x = r.x + r.w * a, z = r.z + r.d * c; b.cyl('metalD', x, H - 1, z, 0.012, 0.012, 1, 6); b.lathe('metal', [[0.26, 0], [0.24, 0.05], [0.1, 0.24], [0.05, 0.34], [0, 0.34]], x, H - 1.34, z, 24); b.sphere(on, x, H - 1.27, z, 0.07) }
      if (r.wall === 'plaster' && !r.h) { for (let i = 0; i < 1; i++) b.box('ceiling', r.x + r.w / 2, H - 0.18, r.z + 0.11, r.w, 0.18, 0.2, 0.01) }
    })
    // 牆面：沿格線合併
    const face = (i: number, j: number, di: number, dj: number): string => { // 室內格 (i,j) 朝 (di,dj) 的牆
      if (i < 0 || j < 0 || i >= nx || j >= nz) return ''
      const k = j * nx + i, r = room[k]; if (r < 0) return ''; const I = i + di, J = j + dj, k2 = J * nx + I; if (I < 0 || J < 0 || I >= nx || J >= nz) return r + '|0|' + L.hOf(r)
      if (solid[k2]) { const w = this.winAt(k2); if (w) return `${r}|w${w.idx}`; return `${r}|0|${L.hOf(r)}` }
      if (door[k2] >= 0) { const d = L.doors[door[k2]]; if (d.h < L.hOf(r) - 0.01) return `${r}|${d.h}|${L.hOf(r)}` }
      return '' }
    const emit = (key: string, i0: number, i1: number, line: number, ax: 'x' | 'z', s: number) => {
      const [rs, a, c] = key.split('|'), R = L.rooms[+rs], m = WALL[R.wall], segs: [number, number][] = []; if (R.out && (ax === 'z' || s > 0)) return // 室外只留正面那道牆
      if (a[0] === 'w') { const w = L.wins[+a.slice(1)]; segs.push([0, w.sill], [w.top, L.hOf(+rs)]) } else segs.push([+a, +c])
      let p0 = i0 * C, p1 = i1 * C; const l = line * C; if (R.skin) { p0 = Math.max(p0, R.skin[0]); p1 = Math.min(p1, R.skin[1]); for (const q of segs) q[1] = Math.min(q[1], R.skin[2]); if (p1 - p0 < 0.01) return }
      for (const [y0, y1] of segs) { if (y1 - y0 < 0.01) continue
        const mm = R.out && y0 === 0 && R.wall === 'steel' ? 'steel' : m
        if (ax === 'x') s < 0 ? b.quad(mm, [p0, y0, l], [p1 - p0, 0, 0], [0, y1 - y0, 0]) : b.quad(mm, [p1, y0, l], [p0 - p1, 0, 0], [0, y1 - y0, 0])
        else s < 0 ? b.quad(mm, [l, y0, p1], [0, 0, p0 - p1], [0, y1 - y0, 0]) : b.quad(mm, [l, y0, p0], [0, 0, p1 - p0], [0, y1 - y0, 0])
        if (y0 === 0 && !R.out && R.wall !== 'steel') { const n = -s * 0.007, bm = R.wall === 'plaster' ? 'veneer' : R.wall === 'tile' ? 'floor_tile' : 'metalD'; ax === 'x' ? b.box(bm, (p0 + p1) / 2, 0, l + n, p1 - p0, 0.09, 0.014, 0.004) : b.box(bm, l + n, 0, (p0 + p1) / 2, 0.014, 0.09, p1 - p0, 0.004) }
        if (R.wall === 'steel' && !R.out && y0 === 0) for (let y = 1.5; y < y1; y += 1.5) ax === 'x' ? b.box('metalD', (p0 + p1) / 2, y, l - s * 0.05, p1 - p0, 0.12, 0.08, 0.005) : b.box('metalD', l - s * 0.05, y, (p0 + p1) / 2, 0.08, 0.12, p1 - p0, 0.005) } }
    for (const s of [-1, 1]) {
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx;) { const k = face(i, j, 0, s); if (!k) { i++; continue } let e = i + 1; while (e < nx && face(e, j, 0, s) === k) e++; emit(k, i, e, s < 0 ? j : j + 1, 'x', s); i = e }
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz;) { const k = face(i, j, s, 0); if (!k) { j++; continue } let e = j + 1; while (e < nz && face(i, e, s, 0) === k) e++; emit(k, j, e, s < 0 ? i : i + 1, 'z', s); j = e } }
    // 門框與門檻
    for (const d of L.doors) { const X = d.ax === 'x', w = d.w, m = d.kind === 'gap' ? 'ceiling' : d.kind === 'steel' || d.kind === 'roller' ? 'metalD' : 'veneer', t = C + 0.05; b.push(d.x, 0, d.z, X ? 0 : 1.5708)
      for (const s of [-1, 1]) b.box(m, s * (w / 2 - 0.025), 0, 0, 0.055, d.h, t, 0.008); b.box(m, 0, d.h - 0.05, 0, w, 0.055, t, 0.008)
      b.quad(d.kind === 'steel' || d.kind === 'roller' ? 'concrete' : 'terrazzo', [-w / 2, 0.004, C / 2], [w, 0, 0], [0, 0, -C])
      if (d.kind === 'roller') { b.cyl('metal', -w / 2 - 0.1, d.h + 0.25, -0.35, 0.24, 0.24, w + 0.2, 20, 0, -1.571); for (const s of [-1, 1]) b.box('metalD', s * (w / 2), 0, -0.2, 0.08, d.h + 0.3, 0.1, 0.01) } b.pop() }
  }
  private winAt(k: number): Win | null { const { L } = this, x = ((k % L.nx) + 0.5) * C, z = (((k / L.nx) | 0) + 0.5) * C; for (const w of L.wins) { const dx = Math.abs(x - w.x), dz = Math.abs(z - w.z); if (w.ax === 'x' ? dx < w.w / 2 && dz < 0.2 : dz < w.w / 2 && dx < 0.2) return w } return null }
  private wins(b: Builder) {
    for (const w of this.L.wins) { const n0 = Math.round((w.ax === 'x' ? w.x : w.z) / C - w.w / 2 / C), W = Math.round(w.w / C) * C, c = n0 * C + W / 2, x = w.ax === 'x' ? c : w.x, z = w.ax === 'x' ? w.z : c, h = w.top - w.sill
      b.push(x, w.sill, z, w.ax === 'x' ? 0 : 1.5708); b.quad('ceiling', [-W / 2, 0, C / 2], [W, 0, 0], [0, 0, -C]); b.quad('ceiling', [-W / 2, h, -C / 2], [W, 0, 0], [0, 0, C]); b.quad('ceiling', [-W / 2, 0, C / 2], [0, 0, -C], [0, h, 0]); b.quad('ceiling', [W / 2, 0, -C / 2], [0, 0, C], [0, h, 0])
      for (const [px, py, pw, ph] of [[0, 0, W, 0.05], [0, h - 0.05, W, 0.05], [-W / 2 + 0.025, 0, 0.05, h], [W / 2 - 0.025, 0, 0.05, h], [0, 0, 0.05, h]]) b.box('metal', px, py, 0, pw, ph, 0.07, 0.006); b.pop()
      // 外面的夜色與鐵窗：掛在窗外的一片貼圖，不必真的建街景
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.06, h - 0.06), glassMat()); pane.position.set(x, w.sill + h / 2, z); pane.rotation.y = Math.atan2(w.nx, w.nz); pane.renderOrder = 5; pane.name = 'pane'; this.root.add(pane); this.panes.push(pane)
      const sky = new THREE.Mesh(new THREE.PlaneGeometry(W * 5, h * 5), skyMat()); sky.position.set(x - w.nx * 2.2, w.sill + h / 2, z - w.nz * 2.2); sky.rotation.y = pane.rotation.y; if (!this.outside(sky.position.x, sky.position.z)) this.root.add(sky) } }
  private outside(x: number, z: number) { const r = this.L.roomAt(x, z); return r >= 0 && this.L.rooms[r].out }
  breakWin(i: number) { this.panes[i].visible = false }
  private door(d: Door) {
    if (d.kind === 'gap') { this.doors.push(new DoorView(d, new THREE.Group())); return }
    const b = new Builder(), w = d.w - 0.1, h = d.h - 0.06, leaf = new THREE.Group(), v = new DoorView(d, leaf)
    if (d.kind === 'roller') { for (let y = 0; y < h; y += 0.12) b.box('metal', 0, y, 0, w, 0.112, 0.035, 0.014); leaf.add(b.build({ shadow: true })); v.g.add(leaf) }
    else {
      if (d.kind === 'wood') { b.box('veneerL', w / 2, 0.01, 0, w, h - 0.01, 0.04, 0.005); for (const s of [-1, 1]) for (const [y, H] of [[0.18, 0.72], [1.05, 0.82]]) { b.box('veneerL', w / 2, y, s * 0.021, w - 0.26, H, 0.012, 0.006); b.box('veneer', w / 2, y + 0.05, s * 0.024, w - 0.36, H - 0.1, 0.014, 0.007) } }
      else { b.box('doorp', w / 2, 0.01, 0, w, h - 0.01, 0.05, 0.006); for (const s of [-1, 1]) { b.box('doorp', w / 2, 0.16, s * 0.027, w - 0.16, 0.7, 0.008, 0.004); b.box('doorp', w / 2, 1.12, s * 0.027, w - 0.16, 0.74, 0.008, 0.004) } }
      if(this.L.def.id==='park' && d.kind==='steel')for(const side of [-1,1]){
        b.box('metal',w/2,.04,side*.039,w-.065,.22,.014,.004)
        b.box('metalD',w/2,1.44,side*.043,.37,.21,.025,.009)
        for(let j=0;j<4;j++)b.box('metal',w/2,1.47+j*.042,side*.062,.33,.018,.021,.004)
        for(const y of [.28,1.72])b.cyl('metal',.018,y,side*.04,.019,.019,.18,8)
      }
      if(this.L.def.id==='inn' && d.kind==='wood'){
        for(const side of [-1,1]){
          b.box('metalD',w-.109,.86,side*.035,.103,.293,.024)
          b.box('brass',w-.109,.87,side*.049,.087,.27,.015)
          b.cyl('brass',w-.109,1.055,side*.051,.037,.029,side*.093,10,Math.PI/2)
          b.box('brass',w-.194,1.032,side*.134,.23,.044,.049,.016)
          b.cyl('black',w-.109,.935,side*.058,.014,.014,side*.009,8,Math.PI/2)
        }
        if(d.out){
          const light=new Builder()
          light.box('taill',0,.02,.05,w,.018,.015)
          for(const s of [-1,1])light.box('taill',s*(w/2-.008),.038,.05,.012,h-.05,.014)
          v.seam=light.build();v.g.add(v.seam)
        }
      }else for (const s of [-1, 1]) { b.box('metal', w - 0.08, 0.92, s * 0.03, 0.045, 0.19, 0.012, 0.004); b.cyl('metal', w - 0.08, 1.02, s * 0.03, 0.011, 0.011, s * 0.05, 10, 1.571); b.box('metal', w - 0.13, 1.01, s * 0.08, 0.13, 0.02, 0.018, 0.007) }
      leaf.add(b.build({ shadow: true })); leaf.position.x = -w / 2; v.g.add(leaf) }
    v.g.position.set(d.x, 0, d.z); v.g.rotation.y = d.ax === 'x' ? 0 : -Math.PI / 2; this.root.add(v.g); this.doors.push(v)
  }
  update(dt: number) {
    for (const v of this.doors) { const d = v.d; if (d.kind === 'gap') continue; if (d.kind === 'roller') { v.leaf.position.y = d.open01 * (d.h - 0.25); continue }
      if(v.seam)v.seam.visible=d.open01<.035 && d.state!=='broken'
      if (d.state !== 'broken' && v.fallen) { v.fallen = 0; v.leaf.rotation.set(0, 0, 0); v.leaf.position.y = 0 }
      if (d.state === 'broken') { v.fallen = Math.min(1, v.fallen + dt * 2.2); const e = v.fallen * v.fallen; v.leaf.rotation.set(-1.5 * e * (d.swing ?? 1), 0.25 * e, 0); v.leaf.position.y = 0.05 * e; continue }
      const angle=-(d.swing ?? 1)*d.open01*1.65
      if (v.leaf.rotation.y!==angle) v.leaf.rotation.y=angle } }
}
let gm: THREE.MeshStandardMaterial | null = null, sm: THREE.MeshBasicMaterial | null = null
export const glassMat = () => (gm ??= patch(new THREE.MeshStandardMaterial({ color: 0x223038, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.28, depthWrite: false }), { burnable: 0, key: 'glass' }))
export const skyMat = () => (sm ??= (() => { const m = new THREE.MeshBasicMaterial({ map: tex('facade.webp'), color: 0x20242e }); m.onBeforeCompile = (s) => { s.uniforms.uE = { value: tex('facade_e.webp') }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uE;').replace('#include <opaque_fragment>', 'outgoingLight+=texture2D(uE,vMapUv).rgb*.8;\n#include <opaque_fragment>\ngl_FragColor.a=.05;') }; return m })())
export { mat }
