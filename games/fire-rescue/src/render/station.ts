// 消防隊門口：救過人之後的首頁。開著的車庫、裝備架、招牌、紅燈；牆上的日曆和任務地圖是真的掛在那裡。
import * as THREE from 'three'
import type { LevelDef } from '../sim/level.ts'
import type { Builder } from './geo.ts'
/** 大門那道牆的位置 */
export const SZ = 17
/** 只有一塊室外地：車庫裡也算室外，才吃得到路燈和車庫燈 */
export const STATION: LevelDef = { id: 'station', w: 16, d: 28, h: 9, rooms: [{ id: 'yard', x: 0.5, z: 8.5, w: 15, d: 18.75, h: 9, floor: 'asphalt', wall: 'concrete', out: true }], doors: [], wins: [], props: [], victims: [], ignite: [], spawn: { x: 4, z: 26, yaw: 0 }, exits: [{ x: 0.5, z: 20, w: 15, d: 7 }], prerun: 0 }
/** 車庫門口、招牌、日曆、地圖：[中心 x, 中心 y, 寬, 高] */
export const SIGN = [3.9, 4.72, 5.4, 0.98] as const, CAL = [-0.35, 2.12, 1.5, 1.42] as const, MAP = [8.55, 2.12, 1.78, 1.36] as const
export function* station(b: Builder): Generator<void> {
  const F = SZ, x0 = -7.2, x1 = 17.4, H = 7.7, A = [1.25, 6.55], B = [9.75, 15.05], dh = 3.75, wall = (a: number, c: number, y: number, h: number) => b.box('whitewood', (a + c) / 2, y, F - 0.14, c - a, h, 0.28, 0.01)
  // 外牆：兩個車庫門，門上一條紅帶
  wall(x0, A[0], 0, dh); wall(A[1], B[0], 0, dh); wall(B[1], x1, 0, dh); wall(x0, x1, dh, H - dh); b.box('red', (x0 + x1) / 2, dh + 0.32, F + 0.03, x1 - x0, 1.32, 0.1, 0.02); for (const [a, c] of [[x0, A[0]], [A[1], B[0]], [B[1], x1]]) b.box('metalD', (a + c) / 2, 0, F + 0.02, c - a, 0.34, 0.05, 0.01); b.box('concrete', (x0 + x1) / 2, H, F - 0.2, x1 - x0 + 0.3, 0.42, 0.8, 0.03)
  for (const x of [-5.6, -3, 0.2, 3.4, 6.6, 9.8, 13, 16]) { if (x > 1 && x < 6.8) continue; b.box('metalD', x, 5.75, F + 0.03, 1.9, 1.36, 0.1, 0.02); b.box(x < 1 || x === 9.8 ? 'lampOff' : 'glassB', x, 5.82, F + 0.06, 1.72, 1.22, 0.06, 0.01); b.box('metalD', x, 5.82, F + 0.1, 0.05, 1.22, 0.05, 0.004) } yield
  for (const D of [A, B]) { for (const x of D) b.box('metalD', x, 0, F + 0.02, 0.2, dh, 0.42, 0.02); b.box('metalD', (D[0] + D[1]) / 2, dh - 0.06, F + 0.02, D[1] - D[0] + 0.2, 0.2, 0.42, 0.02) }
  // 右邊那扇紅鐵捲門關著；左邊的捲到上面，露出一截
  for (let i = 0; i < 17; i++) b.box('red', (B[0] + B[1]) / 2, i * 0.216, F - 0.16, B[1] - B[0], 0.205, 0.08, 0.03); for (let i = 0; i < 2; i++) b.box('red', (A[0] + A[1]) / 2, dh - 0.45 + i * 0.2, F - 0.16, A[1] - A[0], 0.19, 0.08, 0.03)
  // 車庫裡：環氧地坪、側牆、後牆、天花板、燈管
  const X0 = A[0] - 0.5, X1 = A[1] + 0.5, Zb = 9.3; b.quad('terrazzo', [X0, 0.012, F + 0.2], [X1 - X0, 0, 0], [0, 0, Zb - F - 0.2]); for (const x of [A[0] + 0.35, A[1] - 0.35]) b.quad('paintY', [x - 0.06, 0.02, F + 0.2], [0.12, 0, 0], [0, 0, Zb - F - 0.2]); b.box('whitewood', (X0 + X1) / 2, 0, Zb - 0.1, X1 - X0, 4.4, 0.2, 0.01); for (const [x, s] of [[X0, -1], [X1, 1]]) b.box('whitewood', x + s * 0.1, 0, (F + Zb) / 2 - 0.2, 0.2, 4.4, F - Zb - 0.2, 0.01); b.box('ceiling', (X0 + X1) / 2, 4.4, (F + Zb) / 2 - 0.2, X1 - X0, 0.1, F - Zb, 0.01)
  for (const z of [11.4, 14.2]) for (const x of [2.7, 5.1]) { b.box('metalD', x, 4.22, z, 0.22, 0.09, 1.7, 0.01); b.box('lampOn', x, 4.19, z, 0.12, 0.04, 1.6, 0.01) } yield
  // 後牆裝備架：一格一套消防衣、頭盔、靴子
  for (let i = 0; i < 6; i++) { const x = 1.62 + i * 0.91, z = Zb + 0.3; for (const s of [-0.43, 0.43]) b.box('red', x + s, 0, z, 0.04, 2.3, 0.56, 0.008); b.box('red', x, 2.28, z, 0.9, 0.05, 0.56, 0.008); b.box('red', x, 1.86, z, 0.86, 0.035, 0.5, 0.006); b.box('turnout', x, 0.72, z, 0.52, 0.98, 0.2, 0.08); for (const s of [-1, 1]) b.box('turnout', x + s * 0.3, 0.86, z, 0.13, 0.78, 0.15, 0.05); for (const y of [0.86, 1.24]) b.box('reflect', x, y, z + 0.004, 0.535, 0.06, 0.206, 0.02); b.sphere(i % 3 ? 'red' : 'white', x, 1.97, z + 0.02, 0.16, [1, 0.86, 1.15], 14, 10); b.cyl(i % 3 ? 'red' : 'white', x, 1.93, z + 0.02, 0.21, 0.2, 0.02, 18); for (const s of [-1, 1]) { b.box('rubber', x + s * 0.12, 0, z + 0.06, 0.13, 0.3, 0.16, 0.03); b.box('rubber', x + s * 0.12, 0, z + 0.13, 0.13, 0.11, 0.28, 0.03) } } yield
  // 側牆：捲好的水帶、梯子；門邊滅火器
  for (let i = 0; i < 4; i++) for (const y of [0.55, 1.25]) { b.geo(i % 2 ? 'orange' : 'fabricW', new THREE.TorusGeometry(0.21, 0.085, 8, 20), X1 - 0.16, y, 11 + i * 0.75, Math.PI / 2); b.cyl('chrome', X1 - 0.16, y - 0.04, 11 + i * 0.75, 0.05, 0.05, 0.08, 10) } for (const e of [0, 0.42]) b.box('alu', X0 + 0.1, 0.75 + e, 13.2, 0.05, 0.07, 4.6, 0.01); for (let i = 0; i < 12; i++) b.box('alu', X0 + 0.1, 0.78, 11.1 + i * 0.38, 0.035, 0.44, 0.035, 0.006)
  b.lathe('red', [[0, 0], [0.09, 0.01], [0.095, 0.42], [0.05, 0.5], [0.03, 0.56], [0, 0.57]], 7.05, 0, F + 0.22, 14)
  // 門前長椅、盆栽；招牌、公布欄的框與照明；大門上的紅燈
  b.box('veneer', 4.05, 0.34, 23.2, 2.7, 0.06, 0.78, 0.015); for (const x of [2.85, 4.05, 5.25]) b.box('metalD', x, 0, 23.2, 0.07, 0.34, 0.66, 0.008); for (const [M, y] of [[CAL, 0], [MAP, 0]] as const) { b.box('metalD', M[0], M[1] - M[3] / 2 - 0.06 + y, F + 0.03, M[2] + 0.14, M[3] + 0.12, 0.06, 0.01); b.box('metalD', M[0], M[1] + M[3] / 2 + 0.24, F + 0.2, M[2] * 0.7, 0.07, 0.14, 0.02); b.box('sodium', M[0], M[1] + M[3] / 2 + 0.225, F + 0.2, M[2] * 0.62, 0.02, 0.08, 0.005) }
  b.box('metalD', SIGN[0], SIGN[1] - SIGN[3] / 2 - 0.05, F + 0.13, SIGN[2] + 0.12, SIGN[3] + 0.1, 0.1, 0.02); b.cyl('metalD', 7.6, 4.05, F + 0.28, 0.13, 0.13, 0.06, 16); b.sphere('taill', 7.6, 4.2, F + 0.28, 0.13, [1, 1.1, 1], 16, 12); yield }
const FONT = '"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif'
const paper = (w: number, h: number, f: (c: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }
const plate = (B: readonly [number, number, number, number], z: number, k: number, t: THREE.Texture) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(B[2], B[3]), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(k, k * 0.97, k * 0.9) })); /* 離開首頁時連貼圖一起還 */ m.material.userData.own = true; m.position.set(B[0], B[1], SZ + z); return m }
const tick = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => { c.lineWidth = r * 0.42; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - r * 0.55, y); c.lineTo(x - r * 0.12, y + r * 0.45); c.lineTo(x + r * 0.6, y - r * 0.45); c.stroke() }
/** 牆上掛的東西：招牌、日曆（今天、這一週出勤了幾天）、任務地圖（圖釘＝任務，打勾＝完成） */
export function boards(o: { date: string; done: boolean; week: boolean[]; stamps?:number; best: boolean[]; /** 城外開了沒 */ far: boolean; /** 剛開：地圖上那一塊一閃一閃 */ glow: boolean }) {
  const g = new THREE.Group(); g.name = 'boards'; const [, m, d] = o.date.split('-'), rr = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r) }
  g.add(plate(SIGN, 0.2, 1.15, paper(1024, 186, (c) => { c.fillStyle = '#a5120f'; c.fillRect(0, 0, 1024, 186); c.strokeStyle = '#f3e9d6'; c.lineWidth = 7; rr(c, 14, 14, 996, 158, 12); c.stroke(); c.fillStyle = '#fff8ea'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 132px ${FONT}`; c.fillText('消', 292, 98); c.fillText('防', 512, 98); c.fillText('隊', 732, 98); c.font = `900 66px ${FONT}`; c.fillText('119', 910, 98); c.fillText('119', 114, 98) })))
  g.add(plate(CAL, 0.075, 0.8, paper(384, 364, (c) => { c.fillStyle = '#f4efe2'; c.fillRect(0, 0, 384, 364); c.fillStyle = '#b8231c'; c.fillRect(0, 0, 384, 82); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 56px ${FONT}`; c.fillText(`${+m} 月`, 192, 45); c.fillStyle = o.done ? '#1c7a44' : '#b8231c'; c.font = `900 188px ${FONT}`; c.fillText(String(+d), 192, 190); // 月份兩旁的金屬鉚釘對應永久出勤章。
    for(let i=0;i<7;i++){
      c.beginPath();c.arc(i<3?23+i*31:262+(i-3)*31,43,10,0,Math.PI*2)
      c.fillStyle=['#7f1e17','#ffa878','#b9ebff','#ffdc4a'][Math.ceil(Math.max(0,(o.stamps??0)-i)/7)]
      c.fill()
    }
    /* 這一週：出勤過的打勾 */ for (let i = 0; i < 7; i++) { const x = 36 + i * 52, y = 324; c.fillStyle = o.week[i] ? '#1c7a44' : '#d5cdbb'; c.beginPath(); c.arc(x, y, 20, 0, 7); c.fill(); if (o.week[i]) { c.strokeStyle = '#fff'; tick(c, x, y, 13) } else if (i === 6) { c.strokeStyle = '#b8231c'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 20, 0, 7); c.stroke() } } })))
  g.add(plate(MAP, 0.075, 0.8, paper(480, 366, (c) => { c.fillStyle = '#e4dcc6'; c.fillRect(0, 0, 480, 366); c.save(); c.scale(0.66, 1); c.fillStyle = '#c9d6b4'; rr(c, 300, 20, 170, 110, 14); c.fill(); rr(c, 22, 226, 112, 118, 14); c.fill(); c.strokeStyle = '#8fb5c9'; c.lineWidth = 40; c.beginPath(); c.moveTo(-20, 150); c.bezierCurveTo(130, 110, 250, 260, 500, 190); c.stroke(); c.strokeStyle = '#fbf8ef'; c.lineWidth = 20; for (const [a, b2, e, f] of [[0, 76, 480, 52], [96, 0, 128, 366], [256, 0, 232, 366], [388, 0, 410, 366], [0, 292, 480, 306]]) { c.beginPath(); c.moveTo(a, b2); c.lineTo(e, f); c.stroke() } c.restore()
    /* 城外：山、溪、隧道。五關過了才看得清楚，之前罩著一層霧 */ { c.save(); c.beginPath(); c.rect(318, 0, 162, 366); c.clip(); c.fillStyle = '#a9c08a'; c.fillRect(318, 0, 162, 366); for (const [x, y, r, q] of [[360, 90, 62, '#7fa06a'], [450, 70, 84, '#6d9160'], [410, 210, 70, '#8bab72'], [478, 250, 76, '#6d9160'], [350, 330, 60, '#7fa06a']] as const) { c.fillStyle = q; c.beginPath(); c.moveTo(x - r, y + r * 0.7); c.lineTo(x, y - r * 0.8); c.lineTo(x + r, y + r * 0.7); c.fill() } c.strokeStyle = '#8fb5c9'; c.lineWidth = 16; c.beginPath(); c.moveTo(318, 176); c.bezierCurveTo(370, 150, 400, 210, 490, 150); c.stroke(); c.strokeStyle = '#fbf8ef'; c.lineWidth = 13; c.beginPath(); c.moveTo(310, 306); c.bezierCurveTo(390, 320, 330, 190, 400, 150); c.bezierCurveTo(440, 120, 420, 60, 470, 30); c.stroke(); if (!o.far) { c.fillStyle = 'rgba(120,122,120,.78)'; c.fillRect(318, 0, 162, 366) } c.restore() }
    const P = [[62, 96], [160, 122], [262, 98], [106, 272], [226, 276], [362, 296], [386, 178], [440, 92], [296, 196], [65, 196], [165, 212], [294, 335], [348, 85], [445, 280], [43, 332], [222, 176], [155, 337]], nx = o.best.indexOf(false); P.forEach(([x, y], i) => { if (i > 4 && !o.far) return; const y1 = y - 34; c.fillStyle = o.best[i] ? '#1c7a44' : i === nx ? '#d02a1e' : '#8b8578'; c.beginPath(); c.moveTo(x, y + 28); c.quadraticCurveTo(x - 36, y - 8, x - 34, y1); c.arc(x, y1, 34, Math.PI, 0); c.quadraticCurveTo(x + 36, y - 8, x, y + 28); c.fill(); c.strokeStyle = c.fillStyle = '#fff'; if (o.best[i]) tick(c, x, y1, 20); else { c.beginPath(); c.arc(x, y1, 12, 0, 7); c.fill() } }) })))
  if (o.glow) { const m = new THREE.Mesh(new THREE.PlaneGeometry(MAP[2] * 0.36, MAP[3] * 1.02), new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.set(MAP[0] + MAP[2] * 0.33, MAP[1], SZ + 0.09); m.name = 'glow'; g.add(m) }
  return g }
/** 城外帶回來的紀念：絞盤鋼索、手抬泵、隧道的路牌，擺在門口右邊的牆腳 */
export function trophies(b: Builder, best: Record<string, unknown>) {
  // 貓咪氣墊車停在長椅旁。百貨的孩子送了一對星形風車。
  if(best.alley){
    b.push(2.29,0,22.68,.38)
    for(const x of [-.38,.38])for(const z of [-.27,.27])b.cyl('rubber',x,.11,z,.11,.11,.09,10,1.57)
    b.box('metalD',0,.16,0,1,.09,.69)
    b.sphere('canvas',0,.33,0,.47,[1,.42,.82])
    b.geo('red',new THREE.TorusGeometry(.42,.115,8,26),0,.39,0,0,1.57,0,[1,.84,1])
    for(const a of [-1,1])b.push(0,.529,0,a*.785).box('reflect',0,0,0,.5,.018,.055).pop()
    if(best.mall)for(const a of [-1,1]){
      const y=1.28+a*.12
      b.cyl('brass',a*.26,.16,-.32,.015,.015,y-.16,6)
      for(let j=0;j<5;j++)b.push(a*.26,y,-.32,0,0,j*1.257).box('yellow',0,0,0,.098,.21,.05,.024).pop()
      b.sphere('sodium',a*.26,y,-.28,.064)
    }
    b.pop()
  }
  // 兩關各留下一棵幼樹，靠山村那棵掛上雨後的燈串。
  for(const [i,k] of ['cabin','village'].entries())if(best[k]){
    const x=1.45+i*.59,z=SZ+.48
    b.cyl('veneer',x,0,z,.19,.25,.36,12)
    b.cyl('bark',x,.33,z,.044,.025,.84,8)
    for(let j=0;j<3;j++)b.cyl('leaf',x,.54+j*.22,z,.34-j*.055,.025,.52,10)
    if(i)b.sphere('sodium',x,1.52,z,.07)
  }
  const z = SZ + 0.42; if (best.park) { b.cyl('metalD', 6.95, 0.26, z, 0.26, 0.26, 0.05, 22, 1.571); b.cyl('metalD', 6.95, 0.26, z + 0.24, 0.26, 0.26, 0.05, 22, 1.571); b.geo('alu', new THREE.TorusGeometry(0.15, 0.07, 8, 22), 6.95, 0.26, z + 0.12, 0, 0, 0, [1, 1, 1.4]); b.geo('yellow', new THREE.TorusGeometry(0.07, 0.02, 7, 16, 4.5), 7.32, 0.07, z + 0.2, 0, 1.571) }
  if (best.inn) { b.push(8.2, 0, z + 0.1, 0.2); b.box('red', 0, 0.16, 0, 0.62, 0.3, 0.44, 0.05); b.box('metalD', 0, 0.44, 0, 0.5, 0.12, 0.36, 0.04); for (const s of [-1, 1]) b.tube('alu', [[-0.36, 0.04, s * 0.27], [-0.36, 0.56, s * 0.27], [0, 0.62, s * 0.27], [0.36, 0.56, s * 0.27], [0.36, 0.04, s * 0.27]], 0.018, 16, 6); b.cyl('alu', 0.31, 0.3, 0, 0.12, 0.12, 0.13, 16, 0, -1.571); b.pop() }
  if (best.tunnel) { for (const x of [8.95, 9.45]) b.box('metalD', x, 0, z - 0.1, 0.05, 0.95, 0.05, 0.008); b.quad('sign3', [8.62, 0.72, z - 0.06], [1.16, 0, 0], [0, 0.29, 0], 1, [0, 0.25, 1, 0.5]) } }
/** 迎接用的小旗子：竿子和旗面同一個網格，只多一次繪製 */
export function pennant() {
  const P: number[] = [], C: number[] = [], q = (x0: number, y0: number, x1: number, y1: number, c: number[], n = 1) => { for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n, z = (v: number) => (n > 1 ? Math.sin((v - x0) * 26) * 0.022 : 0); for (const [x, y] of [[a, y0], [b, y0], [b, y1], [a, y0], [b, y1], [a, y1]]) { P.push(x, y, z(x)); C.push(...c) } } }
  q(-0.009, 0, 0.009, 0.62, [0.6, 0.58, 0.52]); q(0.009, 0.4, 0.29, 0.6, [0.8, 0.5, 0.03], 8)
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); m.visible = false; return m }
