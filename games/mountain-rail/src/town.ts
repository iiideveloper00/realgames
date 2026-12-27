/** 沿線小鎮：依等級長出房屋、路燈、燈籠。房址先算好，植物會避開。 */
import * as THREE from 'three'
import { Kit } from './kit.ts'
import { frame, PANE, type Mats } from './track.ts'
import { STATIONS, PATHS } from './route.ts'
import { rng } from './util.ts'
import type { Site } from './land.ts'
import { monthly } from './month.ts'
export { townSites } from './land.ts'
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
export class Town {
  group = new THREE.Group(); private g: (THREE.Group | null)[] = []; private lv: number[] = []; private month = 0; lamps: THREE.Vector3[][] = []; private c: THREE.Vector3[]
  constructor(private M: Mats, public sites: Site[]) { this.c = STATIONS.map(s => { const q = PATHS[s.path].pos((s.a + s.b) / 2, { x: 0, y: 0, z: 0 }); return v(q.x, q.y, q.z) }) }
  /** 等級有變才重建那一站；回傳是否有變 */
  set(lv: number[], month = new Date().getMonth() + 1) { let ch = false; const nm = month !== this.month; this.month = month; STATIONS.forEach((_, i) => { if (this.lv[i] === lv[i] && !nm && !(this.late.has(i) && !this.home)) return; ch = true; this.lv[i] = lv[i]; if (this.home && this.c[i].distanceTo(this.home) > 900) { this.late.add(i); this.lamps[i] = []; this.g[i] = null; return } this.one(i) }); return ch }
  one(i: number) { this.late.delete(i); const old = this.g[i]; if (old) { this.group.remove(old); old.traverse(o => (o as THREE.Mesh).geometry?.dispose()) } this.g[i] = this.build(i, this.lv[i]); if (this.g[i]) this.group.add(this.g[i]!) }
  /** 首頁看不到的鎮先不蓋；首頁出來以後一座一座補 */ home: THREE.Vector3 | null = null; late = new Set<number>()
  update(cam: THREE.Vector3, range: number) { this.g.forEach((g, i) => { if (!g) return; const d = this.c[i].distanceTo(cam); g.visible = d < range; for (const o of g.children) if (o.name === 'glass') o.visible = d < 60 + PANE }) }
  private build(i: number, lv: number) {
    this.lamps[i] = []; const k = new Kit(), S = this.sites.filter(q => q.st === i).slice(0, lv * 2), st = STATIONS[i], p = PATHS[st.path], q = rng(900 + i * 7)
    S.forEach((h, n) => k.at(h.x, h.y, h.z, () => { house(k, i < 2 ? (n % 3 === 1 ? 1 : 0) : i === 2 ? (n % 3 === 2 ? 0 : 1) : 2, h.y - h.lo, q, n % 3 === 0); this.lamps[i].push(v(0, 2.35, 2.75).applyAxisAngle(v(0, 1, 0), h.ry).add(v(h.x, h.y, h.z))) }, h.ry))
    // 三級起月台掛燈籠，五級加彩旗
    if (lv >= 3) { const mid = (st.a + st.b) / 2, L = st.b - st.a - 6; k.in(frame(p, mid), () => { const X = 4.15 * st.side; k.tint(.12); k.pipe('iron', [[X, 3.42, -L / 2], [X, 3.3, 0], [X, 3.42, L / 2]], .012, 4); for (let z = -L / 2 + 2; z < L / 2; z += 3.2) { k.tint(1.25, .16, .08); k.at(X, 3.08, z, () => k.add('lampion', new THREE.SphereGeometry(.17, 10, 8).scale(1, .82, 1))); k.tint(.75, .5, .15); for (const e of [-.15, .15]) k.cylY('paint', X, 3.08 + e, z, .07, .04, 8) } if (lv >= 5) for (let z = -L / 2 + 1; z < L / 2; z += 1.6) { const c = [[.75, .12, .08], [.9, .68, .12], [.1, .36, .28], [.85, .82, .74]][Math.round(z / 1.6 + 100) % 4]; k.tint(c[0], c[1], c[2]); { const P = [v(X + .02, 3.42, z), v(X + .02, 3.42, z + .7), v(X + .02, 2.98, z + .35), v(X + .02, 2.98, z + .35)]; cloth(k, P) } } }) }
    /* 這個月的擺設 */ k.in(frame(p, (st.a + st.b) / 2), () => k.at(0, .455, 0, () => monthly(k, this.month, 3.9 * st.side, st.b - st.a, q)))
    const g = k.build(this.M); g.traverse(o => { o.matrixAutoUpdate = false }); return g
  }
}
/** 布：兩面都看得到 */
const cloth = (k: Kit, p: THREE.Vector3[], uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { k.quad('flag', p, uv); k.quad('flag', [p[1], p[0], p[3], p[2]], uv) }
/** kind 0 紅磚、1 白灰牆黑瓦、2 山間木屋；門朝 +z */
function house(k: Kit, kind: number, deep: number, q: () => number, shop: boolean) {
  const w = 5.6 + q() * 2.4, d = 4.4 + q() * .6, h = kind === 2 ? 2.6 : 2.85, r = d * (kind === 2 ? .42 : .34), R = .5, wall = kind === 2 ? 'wood' : 'plaster', C = [[.62, .3, .22], [.86, .83, .76], [.62, .46, .33]][kind], t = .92 + q() * .16, T = () => k.tint(C[0] * t, C[1] * t, C[2] * t)
  k.tint(.55); k.box('stone', 0, -deep / 2 - .02, 0, w + .3, deep + .5, d + .3, .02, .4); T(); k.box(wall, 0, h / 2 + .1, 0, w, h, d, .02, kind === 2 ? .9 : 1); for (const e of [-1, 1]) k.at(e * (w / 2 - .06), h + .1, 0, () => { T(); k.extrude(wall, [[-d / 2, 0], [d / 2, 0], [0, r]], .12, 0, kind === 2 ? .9 : 1) }, Math.PI / 2)
  k.tint(...([[1.5, .72, .5], [.75, .77, .8], [.95, .92, .88]][kind] as [number, number, number])); const y = h - .06; for (const e of [-1, 1]) k.quad('roof', e > 0 ? [v(-w / 2 - R, y, d / 2 + R), v(w / 2 + R, y, d / 2 + R), v(w / 2 + R, h + r + .14, 0), v(-w / 2 - R, h + r + .14, 0)] : [v(w / 2 + R, y, -d / 2 - R), v(-w / 2 - R, y, -d / 2 - R), v(-w / 2 - R, h + r + .14, 0), v(w / 2 + R, h + r + .14, 0)], [[0, 0], [w * .5, 0], [w * .5, d * .3], [0, d * .3]]); k.cylX('roof', 0, h + r + .15, 0, .11, w + R * 2, 8)
  // 簷下封板，從低處看不會穿
  k.tint(.3, .22, .16); for (const e of [-1, 1]) k.box('wood', 0, h - .02, e * (d / 2 + R * .5), w + R * 2, .05, R + .1, 0)
  const zf = d / 2; k.tint(.28, .2, .15); k.box('wood', 0, 1.12, zf + .03, 1.05, 2.05, .08, .01); for (const e of [-1, 1]) { const x = e * w * .31; k.tint(.32, .24, .18); k.box('wood', x, 1.55, zf + .03, 1.25, 1.12, .07, .01); k.tint(1); k.box('win', x, 1.55, zf + .072, 1.08, .95, .012, 0); k.tint(.32, .24, .18); k.box('wood', x, 1.55, zf + .085, .05, .95, .02, 0); k.box('wood', x, 1.55, zf + .085, 1.08, .05, .02, 0) } for (const e of [-1, 1]) { k.tint(.32, .24, .18); k.box('wood', e * (w / 2 + .02), 1.55, -.3, .07, 1.0, 1.1, .01); k.tint(1); k.box('win', e * (w / 2 + .062), 1.55, -.3, .012, .84, .94, 0) }
  k.tint(.16, .15, .14); k.box('iron', 0, 2.42, zf + .2, .06, .06, .4, 0); k.tint(1); k.sphere('lamp', 0, 2.32, zf + .4, .07, 8, 6)
  if (shop) { const c = [[.62, .13, .1], [.1, .3, .34], [.72, .5, .14]][(q() * 3) | 0]; for (let i = 0; i < 8; i++) { const a = i % 2 ? c : [.85, .8, .7]; k.tint(a[0], a[1], a[2]); const x0 = -w * .42 + i * w * .105, x1 = x0 + w * .105; cloth(k, [v(x0, 2.02, zf + 1.35), v(x1, 2.02, zf + 1.35), v(x1, 2.46, zf + .06), v(x0, 2.46, zf + .06)]) } k.tint(.4, .28, .18); for (const e of [-1, 1]) k.box('wood', e * w * .41, 1.0, zf + 1.3, .07, 2.1, .07, 0); k.box('wood', w * .2, .5, zf + .85, 1.9, .08, .7, .01); for (let i = 0; i < 5; i++) { const a = [[.8, .35, .06], [.35, .5, .12], [.7, .12, .08]][i % 3]; k.tint(a[0], a[1], a[2]); k.sphere('paint', w * .2 - .7 + i * .34, .64, zf + .85, .13, 8, 6) } }
  if (kind === 2) { k.tint(.42, .4, .38); k.box('stone', w * .3, h + r * .75, -d * .2, .55, 1.5, .55, .02, .5) } else if (q() < .7) { k.tint(.85); k.cylY('iron', -w * .28, h + r + .55, -d * .22, .42, 1.0, 14); k.tint(.45); for (const [a, b] of [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]]) k.cylY('iron', -w * .28 + a, h + r * .7, -d * .22 + b, .03, 1.0, 5) }
  for (let i = 0; i < 3; i++) { const x = -w * .45 + i * .42; k.tint(.45, .2, .12); k.cylY('plaster', x, .22, zf + .35, .11, .22, 8, .14); k.tint(.16, .3 + q() * .1, .1); k.sphere('paint', x, .44, zf + .35, .18, 7, 5) }
}
