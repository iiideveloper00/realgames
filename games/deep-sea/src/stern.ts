// 福順號斷掉的後艙：斜躺在沙上，裡面還堆著要送出去的瓷器。撿回六片，拼回一個盤子
import * as THREE from 'three'
import { STERN, clamp, damp, lerp, smooth } from './config'
import { height, rockGeo } from './world'
import { sea } from './ocean'
import { Ctx, Target } from './creatures'
import { Ch2, Lv } from './ch2'
import { CAP } from './lines'
import { DISHES, N, cut, shardGeo } from './shards'
import { T3, V, merge, mulberry, noise2, paint, tube, xf } from './util'

type V3 = THREE.Vector3
const TH = -.357, C = Math.cos(TH), S = Math.sin(TH), TZ = -.10 /* 整座船尾往右傾 */, a1 = V(), a2 = V(), UP = V(0, 1, 0), q1 = new THREE.Quaternion()
/** 船尾自己的座標（+z 是斷口，朝著玩家來的方向） */
const W = (x: number, y: number, z: number, o = V()) => o.set(STERN.x + x * C + z * S, y, STERN.z - x * S + z * C), gy = (x: number, z: number) => height(STERN.x + x * C + z * S, STERN.z - x * S + z * C)
const DK = .75, HW = (y: number) => 3.75 + .17 * y, Z0 = -5.2
interface Sh { m: THREE.Mesh; p: V3; got: boolean; out: boolean }
export class Stern extends Lv {
  sh: Sh[] = []; private geo: THREE.BufferGeometry[][] = []; private mat: THREE.Material; private spots: V3[] = []; private y0 = 0; private fly: { s: Sh; t: number; f: V3 }[] = []; private glint: THREE.Points; private dish = 0
  private oc!: THREE.Mesh; private ou = { uA: { value: 0 }, uW: { value: 0 }, uH: { value: 1 }, uC: { value: 0 } }; private op = V(); private ot: Target; /** 小章魚：0 抱著、1 逃跑、2 送你、3 沒事了 */ os = 0; private hide = 0; private trust = 0; private scare = 0; gift = false; private carry = -1; private yaw = 0; private boom = false
  constructor(c: Ch2) {
    super(c); const t = c.t, r = mulberry(417), y0 = (this.y0 = gy(0, 0) - .35), g = new THREE.Group(); g.position.set(STERN.x, y0, STERN.z); g.rotation.set(0, TH, 0); this.group.add(g); const inn = new THREE.Group(); inn.rotation.z = TZ; g.add(inn)
    const gs: THREE.BufferGeometry[] = [], tex = (q: THREE.BufferGeometry, k = .24) => { const p = q.attributes.position, n = q.attributes.normal, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)); u[i * 2] = (nx > .6 || ny > .6 ? Z : X) * k; u[i * 2 + 1] = (ny > .6 ? X : Y) * k } q.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return q }, B = (q: THREE.BufferGeometry, col: number) => { gs.push(paint(tex(q), col)) }, bx = (x: number, y: number, z: number, w: number, h: number, d: number, rot: [number, number, number] = [0, 0, 0], col = 0xb2a797) => B(xf(new THREE.BoxGeometry(w, h, d), [x, y, z], rot), col)
    // 兩側船板：一排一排往外張，斷口參差不齊；中段有破洞
    for (const s of [-1, 1]) for (let j = 0; j < 13; j++) { const y = -.2 + j * .52, x = s * HW(y), end = 4.6 - r() * 2.6 - (j > 9 ? r() * 2.2 : 0), cutz = r() < .30 && j > 3 ? lerp(-2.5, 1.5, r()) : 99; const seg = (a: number, b: number) => { if (b - a > .3) bx(x, y, (a + b) / 2, .13, .47, b - a, [(r() - .5) * .02, (r() - .5) * .015, s * -.17], j % 3 ? 0xb2a797 : 0xa3988a) }; if (cutz < end) { seg(Z0, cutz - .35); seg(cutz + .45 + r() * .5, end) } else seg(Z0, end) }
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = Z0 + .4 + i * 1.75, top = i < 4 ? 6.7 : 3.2 + r() * 2.4, P = [0, .33, .66, 1].map((k) => V(s * (HW(top * k) - .17), top * k, z)); B(tube(P, .15, .12, 6, 6), 0x958a7d) }
    for (let i = 0; i < 16; i++) { const x = -3.7 + i * .49, l = 9.4 - r() * 2.6 - (Math.abs(x) < 1.3 ? r() * 2 : 0); bx(x, DK - .1, Z0 + l / 2, .45, .11, l, [(r() - .5) * .012, 0, (r() - .5) * .03], i % 2 ? 0xa89d8e : 0x9b9082) } /* 艙底地板 */
    for (let i = 0; i < 7; i++) if (i !== 3) bx(0, 6.05 + noise2(i, 3) * .1, Z0 + .7 + i * .98, 9.4, .20, .20, [0, (r() - .5) * .08, (r() - .5) * .05], 0x8f8476); for (let i = 0; i < 17; i++) { if (r() < .42) continue; const x = -4.4 + i * .55; bx(x, 6.22, Z0 + 1.7 + r() * 1.3, .50, .10, 3.4 + r() * 2, [(r() - .5) * .03, 0, (r() - .5) * .06], 0xa89d8e) } /* 上層甲板：破了好幾塊，光從洞裡落進來 */
    // 尾板：三扇雕花窗、船名板；再往上一段矮欄
    const zt = Z0 - .05; for (let j = 0; j < 14; j++) { const y = -.1 + j * .5, w = HW(y) * 2; if (j > 4 && j < 10) { for (const x of [-3.72, -1.28, 1.28, 3.72]) bx(x * (HW(y) / 4.2), y, zt, .86, .46, .14) } else bx(0, y, zt, w, .46, .14, [0, 0, (r() - .5) * .01], j % 3 ? 0xb2a797 : 0xa3988a) } for (const x of [-2.5, 0, 2.5]) { for (let i = 0; i < 5; i++) { bx(x - .72 + i * .36, 3.65, zt, .055, 2.5, .06, [0, 0, .5]); bx(x - .72 + i * .36, 3.65, zt + .02, .055, 2.5, .06, [0, 0, -.5]) } bx(x, 2.45, zt, 1.8, .12, .2); bx(x, 4.85, zt, 1.8, .12, .2) }
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) bx(s * 4.95, 7.0, Z0 + .4 + i * .9, .10, 1.0, .10); for (const s of [-1, 1]) bx(s * 4.98, 7.5, Z0 + 2.5, .14, .14, 5, [0, 0, 0], 0x8f8476); bx(0, 7.2, zt, 9.9, .16, .18, [0, 0, .02], 0x8f8476)
    // 船舵：中國帆船特有的菱形開孔舵，倒在一旁；龍骨與散落的木板
    { const s = new THREE.Shape(); s.moveTo(-1.5, -2.6); s.lineTo(1.5, -2.9); s.lineTo(1.3, 2.4); s.lineTo(-1.2, 2.6); s.closePath(); for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) { const h = new THREE.Path(), x = -.85 + i * .82 + (j % 2) * .2, y = -2.1 + j * .78; h.moveTo(x, y - .24); h.lineTo(x + .20, y); h.lineTo(x, y + .24); h.lineTo(x - .20, y); h.closePath(); s.holes.push(h) } const e = new THREE.ExtrudeGeometry(s, { depth: .20, bevelEnabled: false }); B(xf(e, [6.9, 1.55 + gy(6.9, -4.6) - y0, -4.6], [-.95, .5, .2], 1.15), 0xa99e90); B(xf(new THREE.CylinderGeometry(.17, .2, 7.6, 10), [6.7, 1.9 + gy(6.9, -4.6) - y0, -5.0], [-.95, .5, .2]), 0x8f8476) }
    // 木板在傾斜船架之外，直接對齊海床，避免被船身的傾角抬起。
    const debris:THREE.BufferGeometry[]=[], gravel:THREE.BufferGeometry[]=[], rand=mulberry(832)
    for (let i=0;i<30;i++){
      const a=r()*6.28,d=5.5+r()*7,x=Math.cos(a)*d,z=Math.sin(a)*d+1
      if(Math.abs(x)<5 && z<4.8 && z>-6)continue
      const board=xf(new THREE.BoxGeometry(.24+r()*.2,.10,1.2+r()*2.8,1,1,5),[x,0,z],[(r()-.5)*.016,r()*6,(r()-.5)*.016])
      const p=board.attributes.position
      for(let j=0;j<p.count;j++)p.setY(j,p.getY(j)+gy(p.getX(j),p.getZ(j))-y0+.02)
      board.computeVertexNormals();debris.push(paint(tex(board),0x95755b))
    }
    for(let i=0;i<56;i++){
      const x=(i%2?1:-1)*(6+rand()*12),z=rand()*22-10,k=.32+rand()**3*2.4
      gravel.push(xf(rockGeo(i,1),[x,gy(x,z)-y0-.14*k,z],[.12,rand()*6,.2],[k,k*.7,k*1.2]))
    }
    g.add(new THREE.Mesh(merge(gravel),c.rock))
    // 架子、木箱
    for (const s of [-1, 1]) for (let j = 0; j < 2; j++) bx(s * 3.35, 2.0 + j * 1.35, -2.9, 1.0, .09, 3.8, [0, 0, s * .02], 0x9b9082); for (const [x, z, w] of [[-.9, -4.1, 1.3], [.7, -4.25, 1.15], [-.2, -4.2, 1.0], [2.4, -4.2, 1.1]] as number[][]) { const y = x === -.2 ? DK + 1.45 : DK + .45; bx(x, y, z, w, .85, .9, [0, (r() - .5) * .3, 0], 0x9f927f); for (const e of [-.3, .3]) bx(x, y + e, z + .46, w * 1.02, .10, .05, [0, 0, 0], 0x857a6c) }
    /* 泡了兩百年的木頭：紋路壓淡、朝上的面長一層綠 */ const wood = sea(new THREE.MeshStandardMaterial({ map: t.wood, bumpMap:t.wood,bumpScale:.12, roughness: .9, vertexColors: true, side: THREE.DoubleSide }), { key: 'stwood', matte: true, line: .5, mapCode: '#include <map_fragment>\n diffuseColor.rgb=(.07+pow(diffuseColor.rgb*2.,vec3(.6))*.62)*vec3(1.,.90,.74);' }) as THREE.MeshStandardMaterial, hull = new THREE.Mesh(merge(gs), wood); hull.castShadow = hull.receiveShadow = true; inn.add(hull);g.add(new THREE.Mesh(merge(debris),wood))
    // 船名：畫在尾板外側和艙內的匾上
    { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const x = cv.getContext('2d')!; x.fillStyle = '#241309'; x.fillRect(0, 0, 512, 128); x.strokeStyle = '#a8792c'; x.lineWidth = 7; x.strokeRect(9, 9, 494, 110); x.fillStyle = '#d9a441'; x.font = '900 88px "Noto Serif TC","Noto Serif CJK TC","Songti TC","PMingLiU",serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('福　順　號', 256, 69); x.globalCompositeOperation = 'destination-out'; const q = mulberry(8); for (let i = 0; i < 90; i++) { x.globalAlpha = q() * .5; x.beginPath(); x.arc(q() * 512, q() * 128, 1 + q() * 7, 0, 7); x.fill() } const T = new THREE.CanvasTexture(cv); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 4; const m = sea(new THREE.MeshStandardMaterial({ map: T, transparent: true, roughness: .6, side: THREE.FrontSide }), { key: 'plaq' }), a = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.05), m), b = new THREE.Mesh(a.geometry, m); a.position.set(0, 5.55, zt + .10); b.position.set(0, 1.45, zt - .10); b.rotation.y = Math.PI; inn.add(a, b) }
    // 架上與地上的瓷器
    const jars: THREE.BufferGeometry[] = [], La = (p: number[][], n = 14) => new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(q[0], q[1])), n), jg = La([[0, 0], [.16, 0], [.24, .12], [.30, .34], [.27, .52], [.15, .62], [.17, .68], [.13, .67]]), bg = La([[0, .01], [.09, 0], [.10, .03], [.20, .12], [.22, .16], [.20, .15], [.08, .06], [0, .05]]), vg = La([[0, 0], [.10, 0], [.11, .05], [.18, .22], [.19, .32], [.13, .42], [.06, .48], [.09, .58], [.07, .58]]), P1 = [0xc9d6de, 0x8fb0cf, 0xdfe6e6, 0x6f97c0]
    const pot = (q: THREE.BufferGeometry, x: number, y: number, z: number, k: number, col: number, tl = 0) => { const e = q.clone(); jars.push(paint(xf(e, [x, y, z], [tl * (r() - .5) * 2, r() * 6, tl * (r() - .5) * 2], k), col)) }
    for (const s of [-1, 1]) for (let j = 0; j < 2; j++) for (let i = 0; i < 9; i++) { if (r() < .22) continue; const x = s * (3.35 + (r() - .5) * .35), z = -4.5 + i * .40, y = 2.05 + j * 1.35; if (i % 3 === 1) pot(vg, x, y, z, .95 + r() * .4, P1[Math.floor(r() * 4)]); else for (let k = 0; k < 1 + Math.floor(r() * 4); k++) pot(bg, x, y + k * .055, z, 1, P1[i % 4]) }
    for (let i = 0; i < 26; i++) { const x = (r() - .5) * 6.4, z = -4.4 + r() * 7.5; if (Math.hypot(x, z + .8) < 1.1) continue; pot(i % 3 ? bg : jg, x, DK, z, .8 + r() * .5, i % 3 ? P1[i % 4] : 0x6b4326, .9) }
    const jm = new THREE.Mesh(merge(jars), sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .24, side: THREE.DoubleSide }), { key: 'jars' })); jm.castShadow = true; inn.add(jm)
    // 從破洞落下來的光
    { const G: THREE.BufferGeometry[] = []; for (const [x, z, w] of [[-1.8, -2.2, .9], [1.1, -.6, 1.2], [2.6, -3.1, .7], [-1.6, .9, .8]]) for (const a of [0, 1.571]) { const p = new THREE.PlaneGeometry(w, 6.2); p.translate(0, -3.1, 0); G.push(xf(p, [x, 6.6, z], [.10, a, .12])) } const m = new THREE.Mesh(merge(G), sea(new THREE.MeshBasicMaterial({ color: new THREE.Color(.10, .36, .46), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), { key: 'shaft', add: true, mapCode: 'diffuseColor.rgb*=pow(max(0.,1.-abs(vShU.x*2.-1.)),1.5)*smoothstep(0.,.35,vShU.y)*(.65+.35*sin(uTime*.7+vShU.y*3.+vSeaP.x));', fragPars: 'varying vec2 vShU;', vertPars: 'varying vec2 vShU;', vert: 'vShU=uv;' })); m.renderOrder = 4; inn.add(m) }
    // 瓷片
    this.mat = sea(new THREE.MeshStandardMaterial({ map: (t as any).dish, vertexColors: true, roughness: .10, envMapIntensity: 1.5, side: THREE.DoubleSide }), { key: 'shard', emis: 'totalEmissiveRadiance+=diffuseColor.rgb*(.05+.10*pow(max(0.,sin(uTime*1.7+vSeaP.x*2.)),12.));' }); for (let k = 0; k < 3; k++) this.geo.push(cut(k + 3).map((p) => shardGeo(p, k, .95)))
    const L = (x: number, y: number, z: number) => { a1.set(x, y, z).applyAxisAngle(V(0, 0, 1), TZ); return W(a1.x, a1.y + y0, a1.z) }, O = (x: number, z: number) => W(x, gy(x, z) + .24, z); this.spots = [O(-6.6, 4.4), O(6.4, 5.6), O(1.4, 9.2), L(-3.3, 2.32, -1.6), L(.4, DK + 1.15, -3.6), L(2.3, DK + .45, -1.6), O(-7.4, -2.6), O(8.6, 1.0)]
    for (let i = 0; i < N; i++) { const m = new THREE.Mesh(this.geo[0][i], this.mat); m.castShadow = true; m.visible = false; this.group.add(m); this.sh.push({ m, p: V(), got: true, out: false }) }
    { const p = new THREE.BufferGeometry(); p.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3)); this.glint = new THREE.Points(p, new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 }, uPx: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'uniform float uTime,uPx; varying float vK; void main(){ vec4 m=viewMatrix*vec4(position,1.); float d=-m.z; vK=pow(max(0.,sin(uTime*1.9+position.x*2.7+position.z)),6.)*smoothstep(46.,14.,d)*step(-200.,position.y); gl_Position=projectionMatrix*m; gl_PointSize=clamp(uPx*900./max(d,1.),6.,150.)*vK; }', fragmentShader: 'varying float vK; void main(){ vec2 q=abs(gl_PointCoord*2.-1.); float s=max(0.,1.-q.x*9.-q.y*.9)+max(0.,1.-q.y*9.-q.x*.9)+.8*exp(-dot(q,q)*22.); gl_FragColor=vec4(vec3(.75,.95,1.)*s*vK*.5,1.); }' })); this.glint.frustumCulled = false; this.glint.renderOrder = 9; this.group.add(this.glint) }
    this.octo(r); this.ot = { id: 'octopus', pos: this.op, r: .95, on: false }; this.targets = [this.ot]; this.solids = [this.solid]; this.group.visible = false
  }
  /** 條紋蛸：一顆外套膜、兩隻大眼、八隻手；手的捲曲在著色器裡算 */
  private octo(r: () => number) {
    const D = new THREE.Color(.66, .13, .045), Lc = new THREE.Color(1.25, .52, .24), gs: THREE.BufferGeometry[] = [], ad = (g: THREE.BufferGeometry, i: number) => { const n = g.attributes.position.count, a = new Float32Array(n * 2); for (let k = 0; k < n; k++) { a[k * 2] = i; a[k * 2 + 1] = i < 0 ? 0 : g.attributes.uv.getX(k) } g.deleteAttribute('uv'); g.setAttribute('aux', new THREE.BufferAttribute(a, 2)); gs.push(g) }
    const man = new THREE.SphereGeometry(.30, 30, 22); { const p = man.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i), n = noise2(p.getX(i) * 14, y * 14 + z * 9) * .012; p.setXYZ(i, p.getX(i) * (.94 + n), y * 1.18 + .62 + n, z * 1.06 - (y > 0 ? y * .55 : 0)) } man.computeVertexNormals() } ad(paint(man, (p) => D.clone().lerp(Lc, clamp(.25 + noise2(p.x * 11, p.y * 9 + p.z * 11) * .9))), -1)
    const hd = new THREE.SphereGeometry(.20, 22, 16); hd.scale(1.05, .9, 1).translate(0, .36, .10); ad(paint(hd, D), -1); for (const s of [-1, 1]) { const e = new THREE.SphereGeometry(.085, 12, 9); e.translate(s * .155, .50, .17); ad(paint(e, new THREE.Color(1.1, .6, .2)), -2); const q = new THREE.SphereGeometry(.052, 10, 8); q.scale(1, .55, 1).translate(s * .195, .505, .215); ad(paint(q, new THREE.Color(.01, .01, .012)), -2); const w = new THREE.SphereGeometry(.012, 6, 5); w.translate(s * .215, .525, .258); ad(paint(w, new THREE.Color(2.5, 2.5, 2.5)), -2) }
    for (let i = 0; i < 8; i++) { const nu = 26, nv = 7, pos: number[] = [], uv: number[] = [], col: number[] = [], id: number[] = []; for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) { const u = a / nu, v = b / nv * 6.283, R = lerp(.085, .010, Math.pow(u, .75)); pos.push(Math.cos(v) * R, Math.sin(v) * R, 0); uv.push(u, b / nv); const under = Math.sin(v) < -.45, c = under ? new THREE.Color(1.25, .85, .62).multiplyScalar(.75 + .35 * Math.abs(Math.sin(u * 60))) : D.clone().lerp(Lc, .15 + .5 * clamp(Math.sin(u * 40 + i) * Math.sin(v * 2))); col.push(c.r, c.g, c.b) } for (let a = 0; a < nu; a++) for (let b = 0; b < nv; b++) { const k = a * (nv + 1) + b; id.push(k, k + 1, k + nv + 1, k + 1, k + nv + 2, k + nv + 1) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((q, k) => (k % 3 === 2 ? 0 : q)), 3)); g.setIndex(id); ad(g, i) }
    const m = sea(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .50, side: THREE.DoubleSide }), { key: 'octo', fragPars: 'varying vec3 vO; varying vec2 vA;', mapCode: '#include <map_fragment>\n { /* 皮膚：網狀的深色紋與細小的突起 */ vec2 q=vA.x<-.5?vec2(atan(vO.x,vO.z+.15)*.42,vO.y*1.15):vec2(vA.y*1.9+vA.x*.37,vO.y*1.4+.5); float n=texture2D(uCaus,q).g, f=texture2D(uCaus,q*4.3+.31).g; float sk=vA.x<-1.5?0.:1.; diffuseColor.rgb*=mix(1.,mix(.36,1.35,smoothstep(.10,.46,n))*(.66+.75*f),sk); }', emis: 'totalEmissiveRadiance+=diffuseColor.rgb*.10;', uniforms: this.ou, vertPars: `attribute vec2 aux; varying vec3 vO; varying vec2 vA; uniform float uA,uW,uH,uC;
      vec3 armP(float i,float u){ float a=(i+.5)*.7854, front=smoothstep(.2,.9,sin(a)); float L=mix(1.15,1.0,uW); float cu=sin(uA*1.7+i*1.9)*.5; float r=.10+u*L*.62, w=a+(sin(u*3.4+uA*1.2+i*2.1)*.34+cu*.25*u)*(1.-uW*.4)*u; vec3 p=vec3(cos(w)*r,.26*(1.-u)*(1.-u)+.045+.05*max(0.,sin(u*5.-uA*2.+i*1.3))*(1.-uH),sin(w)*r);
        /* 抱著瓷片：前面四隻手往前圈 */ vec3 h=vec3(cos(a)*.26*(1.-u*.55),.30+.18*sin(u*3.)-.10*u,.20+.40*sin(u*2.2)); p=mix(p,h,front*uH); vec3 g=vec3(cos(a)*.20*(1.-u),.34+.10*sin(u*3.),.15+u*.95); p=mix(p,g,step(1.5,i)*step(i,2.5)*uC);
        /* 逃跑：手全部併到後面 */ vec3 b=vec3(cos(a)*.12*(1.-u*.6),.30+sin(a)*.10*(1.-u*.6)+sin(u*6.-uA*9.+i)*.05*u,-.10-u*1.05); return mix(p,b,uW*(1.-front*uH)); }`, vert: 'vO=position; vA=aux; if(aux.x>-.5){ vec3 c=armP(aux.x,aux.y), d=normalize(armP(aux.x,min(1.,aux.y+.04))-armP(aux.x,max(0.,aux.y-.04))), s=normalize(cross(d,vec3(0.,1.,.01))), b=cross(s,d); transformed=c+s*position.x+b*position.y; objectNormal=normalize(s*normal.x+b*normal.y); } else { transformed.y+=sin(uA*2.1)*.012*smoothstep(.4,.9,position.y); transformed.xz*=1.+.03*sin(uA*2.1)*smoothstep(.45,.8,position.y); }' })
    this.oc = new THREE.Mesh(merge(gs), m); this.oc.castShadow = true; this.oc.scale.setScalar(1.25); this.oc.frustumCulled = false; this.group.add(this.oc); void r
  }
  // 甲板下只有斷口能通船，先繞到開口正前方再下潛。
  passage(p: V3, target: V3, path: V3[]) {
    const local = (v: V3) => {
      const dx=v.x-STERN.x, dz=v.z-STERN.z
      return {x:Math.abs(dx*C-dz*S), y:v.y-this.y0, z:dx*S+dz*C}
    }
    const a=local(p), b=local(target), inside=(u:typeof a)=>u.x<4.4 && u.y<5.8 && u.z>-5 && u.z<3.8
    const door=W(0,this.y0+3.6,6.4)
    if(inside(b)){
      if(!inside(a) && (a.z<4 || a.x>2.6 || a.y>5.1)){
        if(a.z<4 && a.y>6)path.unshift(W(0,this.y0+10,6.5),door)
        else path.unshift(door)
      }
      if(a.z>1 || !inside(a))path.splice(path.length-1,0,W(0,this.y0+3.6,0))
    }else if(inside(a))path.unshift(door)
  }
  private solid = (p: V3) => {
    const X = p.x - STERN.x, Z = p.z - STERN.z; if (Math.abs(X) > 16 || Math.abs(Z) > 16 || p.y > STERN.floor + 14) return 12; const x0 = X * C - Z * S, z = X * S + Z * C, y0 = p.y - this.y0, c = Math.cos(-TZ), s = Math.sin(-TZ), x = x0 * c - y0 * s, y = x0 * s + y0 * c
    const b = (dx: number, dy: number, dz: number) => { const a = Math.max(dx, 0), e = Math.max(dy, 0), f = Math.max(dz, 0); return Math.hypot(a, e, f) + Math.min(0, Math.max(dx, dy, dz)) }, hw = HW(y); let m = 12
    m = Math.min(m, b(Math.abs(Math.abs(x) - hw) - .16, Math.abs(y - 3) - 3.6, Math.abs(z + .9) - 4.4), b(Math.abs(x) - hw, Math.abs(y - 3.2) - 3.8, Math.abs(z - Z0) - .2), b(Math.abs(x) - hw, Math.abs(y - DK) - .14, Math.abs(z + .9) - 4.4), b(Math.abs(x) - 4.6, Math.abs(y - 6.2) - .2, Math.abs(z + 3.0) - 2.3), b(Math.abs(x) - 2.9, Math.abs(y - 1.3) - .8, Math.abs(z + 4.3) - .5)); return m
  }
  idle() { this.ot.on = false; this.oc.visible = false; for (const q of this.sh) { q.got = true; q.m.visible = false } }
  private place(n: number, k: number, r: () => number, from = 0) { this.dish = k; this.d.shards = 0; this.fly.length = 0; this.sh.forEach((q, i) => { q.m.geometry = this.geo[k][i]; q.got = i < from || i >= from + n; q.m.visible = !q.got; q.out = i < 3; const p = this.spots[i]; q.p.copy(p); q.m.position.copy(p); q.m.rotation.set(-1.15 + (r() - .5) * .5, r() * 6.28, (r() - .5) * .5, 'YXZ') }); this.carry = -1; this.os = 3; this.trust = this.scare = 0; this.gift = false; this.boom = false; this.ot.on = true; this.op.copy(this.spots[5]); this.op.y -= .28; this.hide = 0 }
  collected(){return [+this.gift,this.hide,...this.sh.map(q=>+q.got)]}
  restoreCollected([gift,hide,...taken]:number[]){
    this.gift=!!gift;this.hide=hide
    this.sh.forEach((q,i)=>{if(taken[i]){q.got=true;q.m.visible=false;this.d.shards++}})
    if(this.sh[5].got||this.gift){this.carry=-1;this.os=3;this.ou.uH.value=0}
    if(this.d.shards)this.g.step=this.d.shards===N?2:1
  }
  start() { this.d.prep(0); this.place(N, 0, mulberry(5)); this.carry = 5; this.os = 0; this.ou.uH.value = 1; this.ou.uC.value = 0; this.ou.uW.value = 0 }
  /** 每日下潛：三片，輪到還沒拼好的那一個盤子 */
  day(r: () => number) { const g = this.g, k = Math.max(1, DISHES.findIndex((d) => !g.s.dish.includes(d))), have = (g.s.bits ?? 0) % N; this.d.prep(Math.min(2, k)); this.place(3, Math.min(2, k), r, have ? 3 : 0); const s = [...this.spots].sort(() => r() - .5); let j = 0; for (const q of this.sh) if (!q.got) { q.p.copy(s[j++]); q.m.position.copy(q.p) } }
  see(cam: V3) { this.group.visible = Math.hypot(cam.x - STERN.x, cam.z - STERN.z) < 92 && cam.y > -140 }
  /** 機械臂一伸就收進籃子 */
  collect(id: string) { const q = this.sh[+id.slice(3)]; if (q.got) return; q.got = true; this.fly.push({ s: q, t: 0, f: q.m.position.clone() }); const g = this.g; g.sub.grab = 1; g.snd.play('servo', .8, 1.4); g.bank(20); this.d.shards++; if(g.mission===8)g.save(); g.snd.play('scanok', .8, .85 + this.d.shards * .08) }
  tick(dt: number, x: Ctx) {
    const g = this.g, s = g.sub, u = (this.glint.material as THREE.ShaderMaterial).uniforms, A = this.glint.geometry.attributes.position as THREE.BufferAttribute; u.uTime.value = x.t; u.uPx.value = g.pxK; let changed = false
    for (let i = 0; i < this.sh.length; i++) {
      const q = this.sh[i], p = q.m.position, y = q.got ? -900 : p.y + .2
      if (A.getX(i) === Math.fround(p.x) && A.getY(i) === Math.fround(y) && A.getZ(i) === Math.fround(p.z)) continue
      A.setXYZ(i, p.x, y, p.z); changed = true
    }
    if (changed) A.needsUpdate = true
    for (let i = this.fly.length - 1; i >= 0; i--) { const f = this.fly[i]; f.t += dt / .55; const e = smooth(0, 1, f.t), to = s.hull.localToWorld(T3(.05, -1.05, -1.7)); f.s.m.position.lerpVectors(f.f, to, e); f.s.m.position.y += Math.sin(e * Math.PI) * .5; f.s.m.rotation.y += dt * 5; if (f.t >= 1) { f.s.m.visible = false; this.fly.splice(i, 1); g.sub.grab = 0; g.fx.bubbles(to, 8, .3) } }
    // 小章魚
    const O = this.oc, d = this.op.distanceTo(s.pos), sp = s.vel.length(), U = this.ou, C1 = this.carry >= 0 ? this.sh[this.carry] : null; U.uA.value += dt * (this.os === 1 ? 2.4 : 1); a1.subVectors(s.pos, this.op); let face = Math.atan2(a1.x, a1.z), fl = 0
    if (this.os === 0) { if (d < 12 && sp > 3.4 && d < 5 + sp) this.scare += dt * 1.6; else this.scare = Math.max(0, this.scare - dt * .5); if (C1 && d < 6.4 && sp < 1.9 && (!!g.helm || !g.inp.lt) && Math.abs(g.inp.lever) < .16) { this.trust += dt; if (this.trust > .5 && Math.random() < dt * 2) g.snd.play('tick', .3, 1.8) } else this.trust = 0; if (this.scare > .55) { this.scare = 0; this.trust = 0; this.os = 1; this.hide++; g.fx.ink(this.op, 7); g.snd.play('blow', .5, 1.8); this.d.say('m8b') } else if (this.trust > 2.6) { this.os = 2; if(!g.helm)g.learn('still'); this.gift = this.hide === 0; g.snd.play('scanok', .8, 1.5) } }
    if (this.os === 0 && C1 && d < 14 && g.stuck('still', dt, 60)) this.os = 2 /* 一直停不好：牠自己讓出來，不算學會 */; else if (this.os === 1) { const to = this.spots[5 + Math.min(2, this.hide)]; a2.subVectors(to, this.op); a2.y -= .28; const l = a2.length(); face = Math.atan2(-a2.x, -a2.z); fl = 1; this.op.addScaledVector(a2, Math.min(1, dt * 6.5 / Math.max(l, .1))); const h = height(this.op.x, this.op.z) + .02; if (this.op.y < h) this.op.y = h; if (l < .3) { this.os = this.hide >= 2 && (g.s.lab.still || this.hide > 4) ? 2 : 0 /* 學會停下來等之後，才會自己讓步；嚇跑五次就算了，不擋路 */; this.scare = 0 } }
    else if (this.os === 2 && C1) { U.uC.value = damp(U.uC.value, 1, 3, dt); if (U.uC.value > .93) { this.carry = -1; C1.p.copy(C1.m.position); this.os = 3; if (this.gift) g.fx.sparks(C1.p, 20, .6) } }
    else U.uC.value = damp(U.uC.value, 0, 2, dt)
    { const w = g.mission === 8 && g.step === 1 && this.carry >= 0 && this.os === 0; this.settle = w && d < 6.4 ? clamp(this.trust / 2.6) : -1; this.slow = w && d >= 6.4 && d < 14 && sp > 2.6; this.at.copy(this.op) }
    U.uW.value = damp(U.uW.value, fl, 7, dt); U.uH.value = damp(U.uH.value, this.carry >= 0 && this.os !== 2 ? 1 : 0, 4, dt); this.yaw += Math.atan2(Math.sin(face - this.yaw), Math.cos(face - this.yaw)) * Math.min(1, dt * (fl ? 9 : 2.2)); O.position.copy(this.op); O.rotation.y = this.yaw; O.visible = this.op.distanceTo(x.cam) < 60; if (C1) { a2.set(0, .46, lerp(.46, 1.12, U.uC.value)).multiplyScalar(1.25).applyAxisAngle(UP, this.yaw).add(this.op); C1.m.position.copy(a2); C1.p.copy(a2); C1.m.quaternion.setFromAxisAngle(UP, this.yaw).multiply(q1.setFromAxisAngle(a1.set(1, 0, 0), -.25)) }
    // 撿到最裡面那片時，頭上的橫樑吱嘎作響、灑下一陣泥沙
    if (!this.boom && this.sh[4].got && g.mission === 8 && s.pos.distanceTo(this.spots[4]) < 9 && this.fly.length === 0) { this.boom = true; g.snd.play('creak2', 1, .8); g.snd.play('hit', .5, .6); g.shake = .55; for (let i = 0; i < 26; i++) g.fx.silt(W((Math.random() - .5) * 7, this.y0 + 6, -4 + Math.random() * 6, a2), 1, .6, .9) }
  }
  private aim = V(); private pk = { id: '', p: V(), zh: '瓷片' }
  /** 撿瓷片（故事和每日共用）；回傳還剩幾片 */
  seek(ob: { p: V3; txt: string; k: string }[]) { const g = this.g, s = g.sub; let left = 0, b: Sh | null = null, oc: Sh | null = null, bd = 1e9; for (let i = 0; i < N; i++) { const q = this.sh[i]; if (q.got) continue; left++; if (i === this.carry) { if (q.p.distanceTo(s.pos) < 16) { ob.push({ p: q.p, txt: '', k: 'o' }); if (g.mission === 8) this.d.say('m8b') } else oc = q; continue } const d = q.p.distanceTo(s.pos); if (d < bd) { bd = d; b = q } } if (b) { ob.push({ p: b.p, txt: '瓷片', k: 'o' }); if (bd < 5.4 && !this.fly.length) { const k = this.pk, i = this.sh.indexOf(b); k.id = 'c2s' + i; k.p.copy(b.p); g.pick = k } } else if (oc) ob.push({ p: (oc as Sh).p, txt: '', k: 'o' }) /* 只剩章魚抱著的那片 */; return left }
  goals() {
    const g = this.g, s = g.sub, H = g.hud, ob = g.objs as { p: V3; txt: string; k: string }[], q = g.ship.position
    if (g.step === 0) { H.objective('找到後艙'); ob.push({ p: this.aim.set(STERN.x, STERN.floor + 3.5, STERN.z), txt: '後艙', k: 'o' }); if (s.pos.distanceTo(this.aim) < 27) { g.step = 1; this.d.say('m8a') } }
    if (g.step === 1) { const n = this.d.shards; H.objective('撿瓷片', '', [n, N]); if (!this.seek(ob)) { g.step = 2; g.pick = null } }
    if (g.step === 2) { H.objective('回船上', '', [N, N]); ob.push({ p: this.aim.set(q.x + 7, -1.5, q.z - 4), txt: '磐石號', k: 's' }); if (Math.hypot(s.pos.x - q.x, s.pos.z - q.z) < 20 && s.pos.y > -5 && !this.c.cine) this.d.mend(0, () => this.d.done(), CAP.m8c) }
  }
  stars(): [boolean, boolean] { return [this.gift, this.d.time <= 300] }
}
