// 碎屑、揚沙、雨滴與水花、遠方巨人的腳步
import * as THREE from 'three'
import { V, rng, lerp, clamp, noise2, hyp } from '../core/math'
import { onPad } from '../world/pot'
import { wet, groundH, obst, terrainRevision } from '../world/sdf'
import { sphere } from '../gen/geo'
import { M, patch, SKY_GLSL, instDepthC } from '../world/materials'
import { mask, MAP, PITS } from '../world/layout'
import { loft } from '../ants/parts'
import { send } from '../render/batch'
import { later } from '../core/later'
import type { Game } from './game'

interface P { sinY?: number; cosY?: number; p: THREE.Vector3; v: THREE.Vector3; r: number; t: number; g: number; c: THREE.Color }
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = V(), _e = new THREE.Euler(), WATER = new THREE.Color(0.8, 0.9, 1)
/** 不規則小碎粒（共用球體沒有法線，要自己補，否則會是黑的） */
const grit = () => { const g = sphere(1).clone(), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.72 + 0.4 * Math.abs(Math.sin(i * 12.9898)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.8, p.getZ(i) * k) } g.computeVertexNormals(); return g }
const WAY = 42
export class FX {
  private im: THREE.InstancedMesh; private ps: P[] = []; private drops: { p: THREE.Vector3; v: number; r: number; ground:number; revision:number }[] = []; private rain: THREE.InstancedMesh; private water: THREE.InstancedMesh; private wp: P[] = []; raining = 0; giant: Giant; /** 往這裡飄的氣味；null 就慢慢散掉 */ scent: THREE.Vector3 | null = null; private way: THREE.Points; private wayK = 0; private wayT = 0; private wayTo = V(); private fly: THREE.Points; private fb = Array.from({ length: 26 }, () => ({ x: 0, y: 0, z: 0, a: Math.random() * 6.28, s: Math.random() * 6.28, on: false }))
  constructor(private g: Game) {
    const s = g.engine.scene; this.im = new THREE.InstancedMesh(grit(), M.grain, 260); this.im.setColorAt(0, WATER); this.rain = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), M.dew, 46); this.water = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), M.dew, 160); for (const m of [this.im, this.rain, this.water]) { m.frustumCulled = false; m.count = 0; s.add(m) } this.im.castShadow = true; this.im.customDepthMaterial = instDepthC; this.giant = new Giant(g); void SKY_GLSL
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(WAY * 3), 3)); wg.setAttribute('aB', new THREE.BufferAttribute(new Float32Array(WAY), 1)); this.way = new THREE.Points(wg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: {}, vertexShader: 'attribute float aB; varying float vB; void main(){ vB=aB; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(2100./-m.z,5.,64.)*(.5+.5*aB); }', fragmentShader: 'varying float vB; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=pow(max(0.,1.-d),2.2)+.9*smoothstep(.34,.1,d); gl_FragColor=vec4(vec3(1.,.74,.3)*a*vB*.8,1.); }' })); this.way.frustumCulled = false; (this.way.material as THREE.Material).depthTest=false; this.way.visible = false; s.add(this.way)
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(78), 3)); fg.setAttribute('aB', new THREE.BufferAttribute(new Float32Array(26), 1)); this.fly = new THREE.Points(fg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: {}, vertexShader: 'attribute float aB; varying float vB; void main(){ vB=aB; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(5200./-m.z,3.,90.)*(.6+.4*aB); }', fragmentShader: 'varying float vB; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; float c=exp(-d*d*22.), h=pow(1.-d,3.)*.3; gl_FragColor=vec4((vec3(1.5,2.2,.55)*c*3.+vec3(.55,.95,.16)*h)*vB,1.); }' })); this.fly.frustumCulled = false; this.fly.visible = false; this.fly.renderOrder = 15; this.fly.name = 'fireflies'; s.add(this.fly)
  }
  /** 從主角腳邊沿著地面往目標流動的光點；會繞開流沙坑 */
  hideWay(){this.way.visible=false;this.wayK=0}
  private drift(dt: number) {
    if(this.g.hideGuide){this.hideWay();return}
    const m = this.way, o = this.g.player.b.c; if (this.scent) this.wayTo.copy(this.scent); this.wayK = this.scent ? 1 : this.wayK*Math.exp(-dt*3); m.visible = this.wayK > 0.02; if (!m.visible) return; this.wayT += dt
    const P=m.geometry.attributes.position as THREE.BufferAttribute,B=m.geometry.attributes.aB as THREE.BufferAttribute
    const coach=this.g.coach, path=coach.path, p=this.wayTo, air=!!this.g.garden||this.g.pot.flight.busy
    const glow=coach.replayed?1+.35*Math.sin(this.wayT*7):this.g.shot>2?1.28:.88
    const n=Math.min(WAY-12,Math.max(4,Math.ceil(path.length/7)))
    for(let i=0;i<n;i++){
      const u=(i+(this.wayT*3)%1)/n
      path.sample(o,u,p)
      // 敵人、負重隊伍與木牌可跨過不可步行的點；路上的光點只畫在可行走處。
      if(!air&&this.g.mission?.id!=='b6'&&(wet(p.x,p.z)<0||PITS.some(h=>hyp(h.x-p.x,h.z-p.z)<h.r)||
          !(MAP.id==='pot'&&onPad(p.x,p.z,10))&&obst(p.x,groundH(p.x,p.z)+2,p.z)<=0)){
        B.setX(i,0);continue
      }
      const y=air?p.y:this.g.mission?.id==='b6'?p.y+Math.sin(u*Math.PI)*6:Math.max(groundH(p.x,p.z)+1.4,p.y)
      P.setXYZ(i,p.x,y+.4*Math.sin(i+this.wayT*2),p.z)
      B.setX(i,this.wayK*glow*(.5+.5*Math.sin(u*Math.PI)))
    }
    let used=n
    if(this.g.run.kind!=='story'&&!coach.tracing){
      for(const f of this.g.food.items){
        if(used>=WAY-12)break
        if(f.c===this.scent||f.done||f.dry||f.holder||f.locked||f.eat>0)continue
        P.setXYZ(used,f.c.x,f.c.y+f.def.h+2,f.c.z)
        B.setX(used++,.28*this.wayK)
      }
    }
    for(let i=used;i<WAY-12;i++)B.setX(i,0)
    const a=this.scent??o,r=Math.max(coach.item?.def.r??0,coach.ready?6:4)+.45*Math.sin(this.wayT*5)
    for(let i=WAY-12;i<WAY;i++){
      const u=i*Math.PI/6+this.wayT
      P.setXYZ(i,a.x+r*Math.cos(u),a.y+.7,a.z+r*Math.sin(u))
      B.setX(i,this.wayK*glow*(coach.ready?1.35:.85))
    }
    P.needsUpdate = B.needsUpdate = true
  }
  private add(p: THREE.Vector3, v: THREE.Vector3, r: number, c: THREE.Color, g = 150, t = 1.1) { if (this.ps.length < 260) this.ps.push({ p: p.clone(), v, r, t, g, c }) }
  crumbs(p: THREE.Vector3, n: number) { for (let i = 0; i < n; i++) this.add(p, V((Math.random() - 0.5) * 34, 14 + Math.random() * 30, (Math.random() - 0.5) * 34), 0.12 + Math.random() * 0.34, new THREE.Color(0.7, 0.46, 0.22)) }
  /** 慶祝：金黃的花粉和花瓣從四周揚起來，慢慢飄下 */
  joy(p: THREE.Vector3, n: number) { const C = [[1.6, 1.05, 0.25], [1.5, 0.55, 0.5], [1.5, 1.4, 1.1], [0.9, 1.3, 0.35]]; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, d = 3 + Math.random() * 13, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d; this.add(V(x, groundH(x, z) + 0.5, z), V((Math.random() - 0.5) * 9, 15 + Math.random() * 15, (Math.random() - 0.5) * 9), 0.1 + Math.random() * 0.2, new THREE.Color(...(C[i % 4] as [number, number, number])), 15, 1.9 + Math.random() * 1.4) } }
  /** 往四面噴：wet＝水珠，不然是小碎屑；k 是多大力 */
  burst(p: THREE.Vector3, n: number, k: number, wet = false) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (14 + Math.random() * 26) * k, up = (24 + Math.random() * 34) * k; if (wet) { if (this.wp.length < 160) this.wp.push({ p: p.clone(), v: V(Math.cos(a) * v, up, Math.sin(a) * v), r: (0.2 + Math.random() * 0.5) * Math.min(1.3, 0.5 + k * 0.5), t: 0.95, g: 170, c: WATER }) } else this.add(p, V(Math.cos(a) * v, up, Math.sin(a) * v), 0.12 + Math.random() * 0.3, new THREE.Color(0.7, 0.46, 0.22)) } }
  /** 半空中的金粉 */
  spark(p: THREE.Vector3, n: number) { for (let i = 0; i < n; i++) this.add(p, V((Math.random() - 0.5) * 40, (Math.random() - 0.3) * 34, (Math.random() - 0.5) * 40), 0.16 + Math.random() * 0.3, new THREE.Color(1.8, 1.25, 0.35), 22, 0.8 + Math.random() * 0.7) }
  dust(p: THREE.Vector3, n: number) { for (let i = 0; i < n; i++) this.add(V(p.x, groundH(p.x, p.z) + 0.4, p.z), V((Math.random() - 0.5) * 60, 8 + Math.random() * 26, (Math.random() - 0.5) * 60), 0.08 + Math.random() * 0.24, mask.sand(p.x, p.z) > 0.4 ? new THREE.Color(0.8, 0.7, 0.52) : new THREE.Color(0.42, 0.29, 0.18)) }
  sand(p: THREE.Vector3, x: number, z: number) { this.add(V(p.x + (Math.random() - 0.5) * 7, groundH(p.x, p.z) + 0.6, p.z + (Math.random() - 0.5) * 7), V(x * 22 + (Math.random() - 0.5) * 9, 3, z * 22 + (Math.random() - 0.5) * 9), 0.1 + Math.random() ** 2 * 0.3, new THREE.Color(0.75, 0.64, 0.46), 60, 0.8) }
  sandThrow(o: THREE.Vector3, d: THREE.Vector3, dist: number) { for (let i = 0; i < 26; i++) { const T = 0.45 + Math.random() * 0.15; this.add(o, V((d.x * dist) / T + (Math.random() - 0.5) * 20, 75 * T + 16 + Math.random() * 16, (d.z * dist) / T + (Math.random() - 0.5) * 20), 0.12 + Math.random() ** 2 * 0.42, new THREE.Color(0.78, 0.67, 0.48)) } }
  /** 一批小顆粒往前走一步；落定的原地補位，不重建陣列，也只上傳有用到的那幾筆 */
  private step(L: P[], im: THREE.InstancedMesh, col: boolean, dt: number) {
    let n = 0; for (let i = 0; i < L.length; i++) { const p = L[i]; p.t -= dt; p.v.y -= p.g * dt; p.p.addScaledVector(p.v, dt); const y = groundH(p.p.x, p.p.z) + p.r * 0.5; if (p.p.y < y) { p.p.y = y; p.v.multiplyScalar(0.2); p.v.y = Math.abs(p.v.y) * 0.3; if (!col) p.t = Math.min(p.t, 0.08) } if (p.t <= 0) continue; const s = Math.max(p.r * clamp(p.t * 5, 0, 1), .001)
      if (col) {
        _m.compose(p.p, _q.setFromEuler(_e.set(p.t * 9, p.r * 60, 0)), _s.setScalar(s))
        im.setMatrixAt(n, _m); im.setColorAt(n, p.c)
      } else {
        // 水花只繞 X、Y 軸轉。直接寫入原來的 XYZ 旋轉乘等比縮放，Y 角終生不變。
        const a = Math.cos(p.t * 9), b = Math.sin(p.t * 9)
        const c = (p.cosY ??= Math.cos(p.r * 60)) * s, d = (p.sinY ??= Math.sin(p.r * 60)) * s
        const m = im.instanceMatrix.array, j = n * 16
        m[j] = c; m[j+1] = b*d; m[j+2] = -a*d
        m[j+4] = 0; m[j+5] = a*s; m[j+6] = b*s
        m[j+8] = d; m[j+9] = -b*c; m[j+10] = a*c
        m[j+12] = p.p.x; m[j+13] = p.p.y; m[j+14] = p.p.z
      }
      L[n++] = p
    }
    L.length = n; im.count = n; im.visible = n > 0; send(im.instanceMatrix, n); if (col && im.instanceColor) send(im.instanceColor, n)
  }
  update(dt: number) {
    this.drift(dt)
    if (this.ps.length || this.im.visible) this.step(this.ps, this.im, true, dt); if (this.wp.length || this.water.visible) this.step(this.wp, this.water, false, dt)
    // 螢火蟲：繞著主角附近慢慢飛，一明一滅
    this.fly.visible = !!this.g.engine.mood.fly; if (this.fly.visible) { const o = this.g.player.b.c, P = this.fly.geometry.attributes.position as THREE.BufferAttribute, B = this.fly.geometry.attributes.aB as THREE.BufferAttribute; for (let i = 0; i < 26; i++) { const f = this.fb[i]; if (!f.on || hyp(f.x - o.x, f.z - o.z) > 190) { const a = Math.random() * 6.28, d = f.on ? 175 : 30 + Math.random() * 140; f.x = o.x + Math.cos(a) * d; f.z = o.z + Math.sin(a) * d; f.y = 14 + Math.random() * 50; f.on = true } f.a += (Math.random() - 0.5) * dt * 5; f.x += Math.cos(f.a) * 13 * dt; f.z += Math.sin(f.a) * 13 * dt; f.y += Math.sin(f.s + f.a * 2) * 5 * dt; f.y = clamp(f.y, 8, 74); f.s += dt * 1.15; P.setXYZ(i, f.x, groundH(f.x, f.z) + f.y, f.z); B.setX(i, Math.pow(Math.max(0, Math.sin(f.s)), 2.4)) } P.needsUpdate = B.needsUpdate = true }
    // 巨大的雨滴
    const c = this.g.player.b.c; if (this.raining > 0 && this.drops.length < 40 && Math.random() < this.raining * dt * 34) { const a = Math.random() * 6.28, d = 12 + Math.sqrt(Math.random()) * 150; const x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d; const ground=groundH(x,z); this.drops.push({ ground, revision:terrainRevision, p: V(x, ground + 210, z), v: 420, r: 1.3 + Math.random() * 1.5 }) }
    if (!this.drops.length && !this.rain.visible) { this.giant.update(dt); return }
    let n = 0; for (const d of this.drops) { d.p.y -= d.v * dt; if(d.revision!==terrainRevision){ d.revision=terrainRevision; d.ground=groundH(d.p.x,d.p.z) } const y = d.ground, hit = d.p.y < y + 0.5 || (d.p.y < y + 40 && obst(d.p.x, d.p.y, d.p.z) < 0); if (hit) { const k = 1 - clamp(d.p.distanceTo(c) / 130, 0, 1); if (k > 0) this.g.audio.play('drop', 0.15 + k * 0.7); for (let i = 0; i < 11; i++) if (this.wp.length < 160) { const a = Math.random() * 6.28, v = 20 + Math.random() * 38; this.wp.push({ p: V(d.p.x, Math.max(d.p.y, y + 0.5), d.p.z), v: V(Math.cos(a) * v, 32 + Math.random() * 42, Math.sin(a) * v), r: 0.25 + Math.random() * 0.6, t: 0.9, g: 170, c: WATER }) } if (d.p.distanceTo(c) < 6 && !this.g.player.b.fly) this.g.player.push.add(c.clone().sub(d.p).setY(0).normalize().multiplyScalar(40)); d.v = -1; continue } _m.makeScale(d.r * 0.86, d.r * 1.35, d.r * 0.86).setPosition(d.p); this.rain.setMatrixAt(n++, _m) }
    this.rain.count = n; this.rain.visible = n > 0; send(this.rain.instanceMatrix, n); { const D = this.drops; let k = 0; for (let i = 0; i < D.length; i++) if (D[i].v > 0) D[k++] = D[i]; D.length = k } this.giant.update(dt)
  }
}
/** 偶爾走過遠處的人：一隻鞋就有好幾十隻螞蟻長 */
class Giant {
  group = new THREE.Group(); t = 26; step = -1; private st = 0; private from = V(); private to = V(); private dir = V(1, 0, 0); private hit = false
  private made = false
  constructor(private g: Game) { this.group.visible = false; g.engine.scene.add(this.group) }
  /** 開場十幾秒後才會走過：載入草地時先備好 */
  async make() {
    if (this.made) return; this.made = true; await later.slot()
    const mat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, fog: false }), { fMap: 'diffuseColor.rgb*=mix(.75,1.15,vn(vW*.6))*mix(.9,1.06,vn(vW*3.));' }), leather = (x: number, y: number) => { const s = y < 13 ? [0.82, 0.78, 0.7] : y < 17 ? [0.2, 0.17, 0.15] : [0.27 + 0.03 * noise2(x * 0.1, y * 0.1), 0.33, 0.42]; return s.map((v, i) => v * 0.8 + [0.05, 0.055, 0.035][i]) as [number, number, number] }
    const shoe = loft([[150, 22, 4, 16], [140, 24, 30, 24], [110, 29, 46, 29], [60, 38, 50, 38], [10, 50, 42, 50], [-40, 58, 38, 58], [-90, 60, 41, 60], [-125, 48, 36, 46], [-138, 34, 6, 20]], 32, 6, leather, 0.8), leg = loft([[-30, 0, 47, 52], [60, 4, 52, 56], [260, 10, 64, 66], [620, 20, 84, 84]], 26, 5, () => [0.13, 0.17, 0.26], 0.9, (t, a) => 1 + 0.06 * Math.sin(a * 3 + t * 14)); leg.rotateX(-Math.PI / 2).translate(0, 105, -70)
    const p = shoe.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, Math.max(0, p.getY(i))); shoe.computeVertexNormals(); const a = new THREE.Mesh(shoe, mat), b = new THREE.Mesh(leg, mat); this.group.add(a, b); await this.g.engine.adopt(this.group, true)
  }
  walk() { this.t = 0 }
  /** 換關：上一關走到一半的腳步不跟過來 */
  rest() { this.step = -1; this.t = 16 + Math.random() * 14; this.group.visible = false }
  update(dt: number) {
    if (!this.group.children.length) return; if (this.g.engine.mood.fly === undefined && this.step < 0 && this.g.engine.moodId[0] !== undefined && 'kb'.includes(this.g.engine.moodId[0]) && MAP.id !== 'yard') { this.group.visible = false; return } if (this.step < 0) { this.t -= dt; if (this.t <= 0) { const a = Math.random() * 6.28, c = this.g.player.b.c, w = this.g.engine.cam.getWorldDirection(V()).setY(0).normalize(); const o = V(c.x, 0, c.z).addScaledVector(w, 330); if (hyp(o.x, o.z) < 500) o.setLength(Math.max(520, o.length())); void a; this.dir.set(-o.z, 0, o.x).normalize(); this.to.copy(o).addScaledVector(this.dir, -380); this.step = 0; this.st = 0; this.place() } return }
    this.st += dt; const G = this.group, y = this.to.y; G.rotation.y = Math.atan2(this.dir.x, this.dir.z)
    if (this.st < 0.75) { const k = this.st / 0.75, e = k * k; G.position.lerpVectors(this.from, this.to, 1 - (1 - k) * (1 - k)); G.position.y = lerp(330, y, e); G.rotation.x = 0; this.hit = false } else if (this.st < 1.55) { G.position.copy(this.to); if (!this.hit) { this.hit = true; const d = this.to.distanceTo(this.g.player.b.c), k = clamp(1.25 - d / 700, 0.15, 1); this.g.shake(1.7 * k); this.g.audio.play('giant', k); this.g.onGiant() } } else if (this.st < 2.1) { const k = (this.st - 1.55) / 0.55; G.position.y = y + k * k * 330; G.position.x = this.to.x + this.dir.x * k * 130; G.position.z = this.to.z + this.dir.z * k * 130 } else { this.step++; this.st = 0; this.to.addScaledVector(this.dir, 300); if (this.step > 3) { this.step = -1; this.t = 70 + Math.random() * 50; G.visible = false } else this.place() }
  }
  private place() { this.to.y = groundH(this.to.x, this.to.z) * 0.6 - 3; this.from.copy(this.to).addScaledVector(this.dir, -280); this.group.visible = true; this.hit = false }
}
export { rng }
