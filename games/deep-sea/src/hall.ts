// 展廳：基地旁邊的一條玻璃長廊。撈上來拼好的瓷盤、文物、拍過的照片、抹香鯨模型，正中間掛那張巨眼的照片
import * as THREE from 'three'
import { SPECIES, SpeciesId, lerp } from './config'
import { sea } from './ocean'
import { Tex } from './world'
import { flat, glow, relicMesh } from './zones'
import { DISHES, plateGeo } from './shards'
import { V, merge, paint, xf } from './util'

type V3 = THREE.Vector3
const WHT = 0xaab6b5, YEL = 0xe9a21c, DK = 0x1b262b, OAK = 0x6b4a30, R = 2.7, F = .95, Z0 = -5, Z1 = 5, NP = 10
const SPOTS = [-3.0, -1.2, .6, 2.4]
export class Hall {
  group = new THREE.Group(); /** 蓋到第幾級 */ lv = 0; private key = ''; private stuff = new THREE.Group(); private shell: THREE.Object3D[] = []; private cv: HTMLCanvasElement | null = null; private tx: THREE.CanvasTexture | null = null; private pm: THREE.MeshStandardMaterial; private dm: THREE.Material; private fm = flat({ roughness: .5, metalness: .08, emissive: 0x3a2a1c, emissiveIntensity: .5 }, 'base'); private lm = glow(0xffd09a, 1.15); private gm = sea(new THREE.MeshStandardMaterial({ color: 0x9fd8e0, roughness: .03, metalness: .1, transparent: true, opacity: .13, side: THREE.DoubleSide, depthWrite: false }), { key: 'glass' }); private wm: THREE.Material; private drawn = ''
  constructor(private t: Tex, private whale: () => THREE.BufferGeometry) {
    this.group.position.set(-7.6, 0, 10.2); this.group.add(this.stuff); this.pm = sea(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .35 }), { key: 'photo', emis: 'totalEmissiveRadiance+=diffuseColor.rgb*.34;' }); this.dm = sea(new THREE.MeshStandardMaterial({ map: (t as any).dish, color: 0x6f6c68, vertexColors: true, roughness: .34, envMapIntensity: .5, side: THREE.DoubleSide }), { key: 'hdish', emis: 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(.30,.22,.16);' }); this.wm = sea(new THREE.MeshStandardMaterial({ map: t.spermwhale, roughness: .5 }), { key: 'hwhale', emis: 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(.34,.26,.18);' }); this.group.visible = false
  }
  set(lv: number, dish: string[], relics: string[], seen: Partial<Record<SpeciesId, number>>, eye: boolean) {
    const ph = (Object.keys(SPECIES) as SpeciesId[]).filter((k) => seen[k]).sort((a, b) => SPECIES[b].pts - SPECIES[a].pts).slice(0, NP), k = JSON.stringify([lv, dish, relics, ph, eye]); if (k === this.key) return; this.key = k; const grew = lv !== this.lv || !this.shell.length; this.lv = lv; this.group.visible = lv > 0; if (!lv) return
    if (grew) this.build(lv)
    for (const o of this.stuff.children.slice()) { this.stuff.remove(o); const q=o as THREE.Mesh<THREE.BufferGeometry,THREE.Material>;q.geometry.dispose();if(q.material!==this.dm && q.material!==this.wm && q.material!==this.pm)q.material.dispose() } const add = (g: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number], r: [number, number, number] = [0, 0, 0]) => { const o = new THREE.Mesh(g, m); o.position.set(...p); o.rotation.set(...r); this.stuff.add(o); return o }
    // 左邊三個瓷盤（修好的才在），右邊文物
    DISHES.forEach((n, i) => { if (dish.includes(n)) add(plateGeo(i, .50), this.dm, [1.52, F + 1.52, SPOTS[i] + .1], [-.10, -Math.PI / 2 - .62, 0]) }); relics.slice(-4).forEach((id, i) => { const o = relicMesh(id, this.t); o.position.set(-1.55, F + 1.06, SPOTS[i]); o.rotation.y = 1.2; o.scale.setScalar(1.7); o.castShadow = false; this.stuff.add(o) })
    if (lv > 2) { const o = add(this.whale().clone(), this.wm, [0, F + 2.72, .4], [.06, Math.PI + .25, 0]); o.scale.setScalar(.15) }
    this.photos(lv > 1 ? ph : [], eye); this.group.updateMatrixWorld(true)
  }
  private build(lv: number) {
    for (const o of this.shell) { this.group.remove(o); (o as THREE.Mesh).geometry.dispose() } this.shell = []; const gs: THREE.BufferGeometry[] = [], ls: THREE.BufferGeometry[] = [], P = (g: THREE.BufferGeometry, c: number, p: [number, number, number], r: [number, number, number] = [0, 0, 0]) => gs.push(paint(xf(g, p, r), c)), L = Z1 - Z0
    P(new THREE.BoxGeometry(R * 2 + .3, .16, L + .4), DK, [0, F - .1, 0]); P(new THREE.BoxGeometry(1.7, .03, L - .2), OAK, [0, F, 0]); for (const x of [-1, 1]) { P(new THREE.BoxGeometry(.16, .3, L + .3), YEL, [x * R, F + .05, 0]); for (const z of [-4.2, 0, 4.2]) { P(new THREE.CylinderGeometry(.09, .09, F, 8), DK, [x * 1.9, F / 2, z]); P(new THREE.CylinderGeometry(.34, .4, .12, 14), YEL, [x * 1.9, .06, z]) } ls.push(xf(new THREE.BoxGeometry(.05, .04, L - .3), [x * .92, F + .03, 0])) }
    for (let i = 0; i <= 5; i++) { const z = Z0 + i * L / 5; P(new THREE.TorusGeometry(R, i % 5 ? .06 : .13, 8, 26, Math.PI), i % 5 ? WHT : YEL, [0, F, z]) } P(new THREE.BoxGeometry(.09, .09, L), WHT, [0, F + R, 0]); for (const a of [.62, 1.0]) for (const s of [-1, 1]) P(new THREE.BoxGeometry(.05, .05, L), WHT, [Math.cos(a) * R * s, F + Math.sin(a) * R, 0])
    // 展示台與小燈
    for (const x of [-1, 1]) for (let i = 0; i < (x > 0 ? 3 : 4); i++) { const z = SPOTS[i]; P(new THREE.CylinderGeometry(.30, .38, 1.04, 16), DK, [x * 1.55, F + .52, z]); P(new THREE.CylinderGeometry(.33, .33, .04, 16), OAK, [x * 1.55, F + 1.05, z]); if (x > 0) { P(new THREE.BoxGeometry(.05, .30, .06), YEL, [x * 1.60, F + 1.20, z - .12]); P(new THREE.BoxGeometry(.05, .30, .06), YEL, [x * 1.60, F + 1.20, z + .28]) } ls.push(xf(new THREE.SphereGeometry(.055, 8, 6), [x * 1.62, F + 2.12, z]), xf(new THREE.CylinderGeometry(.34, .34, .012, 16, 1, true), [x * 1.55, F + 1.045, z])) }
    // 盡頭的牆：正中間留給那張照片
    { const s = new THREE.Shape(); s.absarc(0, 0, R, 0, Math.PI); P(new THREE.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false, curveSegments: 24 }), 0x24343a, [0, F, Z1 - .1]); P(new THREE.BoxGeometry(2.74, 1.62, .10), YEL, [0, F + 1.28, Z1 - .16]); P(new THREE.BoxGeometry(2.58, 1.46, .11), 0x0a1216, [0, F + 1.28, Z1 - .165]); ls.push(xf(new THREE.BoxGeometry(1.5, .05, .06), [0, F + 2.24, Z1 - .34])); P(new THREE.BoxGeometry(1.6, .06, .10), DK, [0, F + 2.28, Z1 - .32]) }
    if (lv > 1) for (let i = 0; i < NP; i++) { const [p, q] = this.slot(i); P(new THREE.BoxGeometry(1.12, .74, .05), i % 2 ? OAK : 0x3b2a1e, [p.x, p.y, p.z], q) }
    const b = new THREE.Mesh(merge(gs), this.fm), l = new THREE.Mesh(merge(ls), this.lm), g = new THREE.Mesh(new THREE.CylinderGeometry(R, R, L, 30, 1, true, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2).translate(0, F, 0), this.gm); g.renderOrder = 6; this.shell = [b, l, g]; this.group.add(b, l, g)
  }
  /** 第 i 張照片掛在哪：兩側玻璃上，微微往裡傾 */
  private slot(i: number): [V3, [number, number, number]] { const s = i % 2 ? -1 : 1, a = .60, k = Math.floor(i / 2), r = R - .16; return [V(Math.cos(a) * r * s, F + Math.sin(a) * r + .18, Z0 + 1.0 + k * 2), [0, -s * Math.PI / 2, 0]] }
  private photos(ph: SpeciesId[], eye: boolean) {
    const g: THREE.BufferGeometry[] = [], cell = (o: THREE.BufferGeometry, x: number, y: number, w: number, h: number) => { const u = o.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (x + u.getX(i) * w) / 1024, 1 - (y + (1 - u.getY(i)) * h) / 1024); return o }, want = ph.join() + eye
    ph.forEach((_, i) => { const [p, q] = this.slot(i), n = i % 2 ? 1 : -1; g.push(xf(cell(new THREE.PlaneGeometry(1.02, .64), (i % 4) * 256, Math.floor(i / 4) * 160, 256, 160), [p.x + n * .035, p.y, p.z], q)) }); if (eye) g.push(xf(cell(new THREE.PlaneGeometry(2.5, 1.38), 0, 480, 1024, 544), [0, F + 1.28, Z1 - .235], [0, Math.PI, 0])); if (!g.length) return
    if (!this.cv) { this.cv = document.createElement('canvas'); this.cv.width = this.cv.height = 1024; this.tx = new THREE.CanvasTexture(this.cv); this.tx.colorSpace = THREE.SRGBColorSpace; this.tx.anisotropy = 4; this.pm.map = this.tx } const m = new THREE.Mesh(merge(g), this.pm); this.stuff.add(m); if (this.drawn === want) return; this.drawn = want
    const c = this.cv.getContext('2d')!; let left = 0; const put = (src: string, x: number, y: number, w: number, h: number) => { left++; const im = new Image(), ok = () => { if (--left === 0) this.tx!.needsUpdate = true }; im.onload = () => { const k = Math.max(w / im.width, h / im.height); c.drawImage(im, (im.width - w / k) / 2, (im.height - h / k) / 2, w / k, h / k, x, y, w, h); ok() }; im.onerror = ok; im.src = src }
    c.fillStyle = '#0c181d'; c.fillRect(0, 0, 1024, 1024); ph.forEach((id, i) => put(`img/${id}.webp`, (i % 4) * 256, Math.floor(i / 4) * 160, 256, 160)); if (eye) put('img/eye.webp', 0, 480, 1024, 544)
  }
  /** 走進展廳：慢慢往盡頭那張照片走 */
  cam(t: number, base: V3, p: V3, look: V3) { const k = .5 - .5 * Math.cos(Math.min(1, t / 14) * Math.PI), o = this.group.position; p.set(base.x + o.x - .15, base.y + F + 1.62, base.z + o.z + lerp(Z0 + .5, Z0 + 3.2, k)); look.set(base.x + o.x - lerp(3.9, 3.0, k), base.y + F + lerp(1.42, 1.3, k), base.z + o.z + Z1); return 56 }
}
