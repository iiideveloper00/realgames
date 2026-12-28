import * as THREE from 'three'
import { Kit } from './kit.ts'
import { DA } from './route.ts'
import { G } from './mats.ts'
import { frame, GAUGE } from './track.ts'
import { clamp, rng, ss } from './util.ts'
import type { World } from './world.ts'
import type { Chase } from './chase.ts'

/** 本趟才有的車尾警示燈、平交道、倒塌的溪橋。車輛沿用對向列車的輪組。 */
export class RescueScene {
  private root = new THREE.Group()
  private tail = new THREE.Group()
  private arms: THREE.Group[] = []
  private pose = [0]
  private roll = [0]
  private camera = { p: new THREE.Vector3(), t: new THREE.Vector3(), fov: 48 }
  private restore: (() => void)[] = []
  private time = 0
  private waterY = 0
  private head = new THREE.Group()
  private sway = new THREE.Matrix4()
  private wheel = new THREE.Vector3()
  private beam = { p: new THREE.Vector3(), t: new THREE.Vector3() }
  lamp?: typeof this.beam
  private oldRear: number
  constructor(private w: World, private c: Chase) {
    this.oldRear = c.rear
    const k = new Kit()
    for (const side of [-1, 1]) {
      k.tint(.14); k.cylZ('iron', side * .78, 1.23, .07, .16, .16, 12)
      k.tint(2, .09, .03); k.sphere('lampion', side * .78, 1.23, .18, .135)
      k.tint(.98, .74, .13); k.box('paint', side * .62, .91, .12, .45, .13, .06, .02)
    }
    this.tail.add(k.build(w.tr.M))
    this.root.add(this.tail)
    const signs = new Kit()
    for (const side of [-1, 1]) {
      signs.in(frame(DA, c.edge, side * 1.65), () => {
        signs.tint(.3); signs.cylY('iron', 0, 1.25, 0, .07, 3, 10)
        signs.tint(.98, .18, .06); signs.cylZ('paint', 0, 2.4, 0, .49, .13, 16)
        signs.tint(1.6); signs.box('lamp', 0, 2.4, .08, .76, .13, .04, 0)
      })
      if (!c.night) continue
      signs.in(frame(DA, c.cross, side * 3), () => {
        signs.tint(.35); signs.cylY('iron', 0, 1.6, 0, .09, 3.5)
        for (const d of [-1, 1]) {
          signs.tint(1.3, .8, .1)
          signs.at(0, 3, 0, () => signs.box('paint', 0, 0, 0, 1.5, .17, .09, .02), 0, 0, .58 * d)
          signs.tint(2, .15, .04); signs.sphere('lampion', d * .26, 2.15, .1, .19)
        }
      })
      const arm = new Kit()
      for (let i = 0; i < 10; i++) {
        if (i % 2) arm.tint(.06); else arm.tint(1.4, .84, .09)
        arm.box('paint', 0, 0, -side * (i + .5) * .5, .11, .14, .5, .015)
      }
      const gate = arm.build(w.tr.M), base = new THREE.Group()
      base.applyMatrix4(frame(DA, c.cross, side * 3))
      gate.position.set(0, 1.1, side * 2.5); base.add(gate); this.arms.push(gate); this.root.add(base)
    }
    if (c.night) {
      signs.in(frame(DA, c.cross), () => {
        signs.tint(.6); signs.box('stone', 0, -.19, 0, 22, .28, 4.5, .03)
        for (const x of [-6, 6]) { signs.tint(1.4); signs.box('paint', x, -.042, 0, .3, .02, 4.1, 0) }
      })
      const housing = new Kit()
      housing.tint(.7); housing.cylZ('iron',0,0,.12,.21,.32,12)
      housing.cylY('iron',0,-.53,.19,.05,1.1,8)
      housing.tint(1); housing.cylZ('lamp',0,0,-.05,.155,.03,12)
      this.head.add(housing.build(w.tr.M)); this.root.add(this.head)
      w.lampK = 1.42
      this.breakSpan()
    }
    this.root.add(signs.build(w.tr.M)); w.sc.add(this.root)
  }
  private breakSpan() {
    const { tr, hf } = this.w, mid = frame(DA, this.c.edge + 16), e = mid.elements
    tr.broken = { x: e[12], z: e[14] }
    tr.resetSleepers()
    this.restore.push(this.w.veg.clearBank(mid))
    // 近、遠軌網都在距橋心 14 m 有共同接縫。只剔除跨內三角形，保留兩岸的原始法線。
    for (const q of tr.chunks) {
      if (Math.hypot(q.x - e[12], q.z - e[14]) > q.r + 20) continue
      if (q.o === tr.stream) {
        const water = tr.stream, mat = water.material
        // 不自發光。壓暗河床透色，保留原有的動態波紋、月光和車燈高光。
        const col = mat.color.clone(), { opacity, roughness } = mat
        mat.color.set(0x091827); mat.opacity = .98; mat.roughness = .26
        this.waterY = water.position.y
        // 原水面在兩岸低處露出直邊。讓外圈沉進河床，內圈保持原水波 UV 密度。
        const g = water.geometry, a = g.attributes.position, old = a.array.slice()
        for (let i = 0; i < a.count; i++) if (Math.abs(a.getX(i)) > 4 || Math.abs(a.getZ(i)) > 64) a.setY(i,-2.5)
        g.computeVertexNormals(); a.needsUpdate = true
        this.restore.push(() => { mat.color.copy(col); mat.opacity = opacity; mat.roughness = roughness; a.array.set(old); g.computeVertexNormals(); a.needsUpdate = true })
        continue
      }
      if (q.r !== 25 && !q.near) continue
      q.o.traverse(o => {
        const g = (o as THREE.Mesh).geometry, ix = g?.index
        if (!ix) return
        const a = g.attributes.position, old = ix.array.slice(), range = g.drawRange.count
        const d = (i: number) => (a.getX(i) - e[12]) * e[8] + (a.getZ(i) - e[14]) * e[10]
        let n = 0
        for (let i = 0; i < old.length; i += 3) {
          const j = old[i]
          if (Math.abs(d(j) + d(old[i+1]) + d(old[i+2])) < (q.near ? 42 : 36) &&
              Math.abs((a.getX(j) - e[12]) * e[0] + (a.getZ(j) - e[14]) * e[2]) < 2.3) continue
          ix.array[n++] = j; ix.array[n++] = old[i+1]; ix.array[n++] = old[i+2]
        }
        if (n === old.length) return
        g.setDrawRange(0, n); ix.needsUpdate = true
        this.restore.push(() => { ix.array.set(old); g.setDrawRange(0,range); ix.needsUpdate = true })
      })
    }

    // 兩截歪斜的工字梁、掀起的軌頭和掛在梁上的枕木，座標沿橋心 +Z 指回來車。
    const k = new Kit(), v = (x: number,y: number,z: number) => new THREE.Vector3(x,y,z), rand = rng(666)
    for (const bank of [-1,1]) {
      for (const side of [-1,1]) {
        const edge = bank * side > 0 ? 5.2 : 6.7
        const beam = (z: number, y: number) => {
          const f = (12-z)/(12-edge)
          return v(side*.85 + bank*.63*f*f, y - (1.4 + .38*side*bank)*f*f, bank*z)
        }
        k.tint(.52,.39,.26)
        for (const [a,b] of [[12,9],[9,edge]]) {
          k.beam('paint',beam(a,-.75),beam(b,-.75),.09,1.05,.5)
          for (const y of [-1.27,-.23]) k.beam('paint',beam(a,y),beam(b,y),.34,.07,.5)
          k.beam('iron',beam(b,-1.28),beam(b,-.21),.28,.07,.5)
        }
        // 一軌上翹、一軌往下折。不同的彎折點讓剪影從側面仍能分辨。
        const x = side*(GAUGE/2+.022), up = side === bank
        const rail = [v(x,0,14),v(x,0,11),v(x+.14*bank,-.13,9),v(x+.48*bank,up ? .27 : -.84,7),
          v(x+side*1.3,up?1.18:-2.1,up?5.4:3.8),v(x+side*1.68,up?1.32:-2.68,up?4.25:3.1)]
        k.tint(1.55)
        for (let i=1; i<rail.length; i++) {
          const a = rail[i-1].clone(), b = rail[i].clone()
          a.z *= bank; b.z *= bank
          k.beam('rail',a,b,.094,.055,.5)
          a.y -= .075; b.y -= .075
          k.beam('iron',a,b,.06,.11,.5)
        }
      }
      for (let i=0; i<12; i++) {
        if (i===9 || (bank<0 && i===10)) continue
        const f = Math.max(0,(i-4)/7)
        k.tint(.95+rand()*.4)
        k.box('timber',bank*f*.54,-.175-f*f*1.37,bank*(13.7-.64*i),1.85,.15,.21,0,1,
          [-bank*f*.48,(rand()-.5)*f*.95,-bank*f*.32])
      }
    }
    // 河岸碎石埋入原本的坡面，水中留一截沖倒的橋墩。
    const stone = new THREE.IcosahedronGeometry(1,1).scale(1,.68,.81)
    const chip = new THREE.IcosahedronGeometry(1,0).scale(.92,.54,.77)
    // 草葉和卵石併入斷梁的同一個網格。河床兩側高差大，沿水線排石，草長在石後。
    const blade = new THREE.ConeGeometry(.065,.92,3,1,true).translate(0,.39,0)
    for (let i=0;i<32;i++) {
      const x = (rand()-.5)*32, z = (i%2?1:-1)*(3.3+rand()*.75)
      const p = v(x,0,z).applyMatrix4(mid), big = i%7 === 0, size = (big ? .68 : .34) + rand()*.35
      const y = hf.height(p.x,p.z)-p.y
      k.tint(.68+rand()*.6)
      k.at(x,y-.06,z,()=>k.add('rock',big ? stone : chip,.21*size),rand()*6,.21,.13,size)
      for (let j=0;j<5;j++) {
        k.tint(.13+rand()*.14,.28+rand()*.18,.065)
        k.at(x+rand()-.5,y,z,()=>k.add('paint',blade),rand()*6,rand()*.9,0,.44+rand()*.67)
      }
    }
    stone.dispose(); chip.dispose(); blade.dispose()
    k.tint(.74); k.box('stone',-.85,-3.34,-.8,3.45,2,1.54,.07,.33,[.31,-.43,-.32])
    k.tint(.55,.31,.18); k.beam('iron',v(-2,-2.65,-1.8),v(1.8,-2.22,2.6),.28,.42,.5)
    const debris = k.build(tr.M); debris.applyMatrix4(mid); this.root.add(debris)
  }
  update(dt: number, front: number, crash = 0, finish = 0) {
    const { w, c } = this, train = w.opp
    const loose = !c.linked && !c.waiting && !crash
    const t0 = this.time
    if (!c.waiting) this.time += dt
    if (c.night && c.linked && c.left < 46 && dt) {
      if (c.left < 25 && c.edge - this.oldRear - c.length >= 25) {
        w.shake = 1.35; this.splash()
      } else if (Math.floor(t0*5) !== Math.floor(this.time*5)) this.splash(3)
    }
    train.dist += c.rear - this.oldRear
    this.oldRear = c.rear
    this.pose[0] = c.rear + c.length / 2 + crash * 5
    this.roll[0] = crash * 1.25 + (c.curve ? .035 : 0)
    train.place(DA, this.pose, 1, this.roll, c.waiting ? 0 : c.speed / 16, this.time)
    const m = train.loco.g
    // 只晃車殼，輪軸繼續貼軌。火花從後輪接地點沿行車反方向濺出。
    if (loose) {
      const s = Math.sin(this.time*6.8)*.044 + Math.sin(this.time*11.2)*.019
      m.matrix.multiply(this.sway.makeRotationZ(s))
      m.matrixWorldNeedsUpdate = true
      if (c.rear-front < 65 && Math.floor(t0*11) !== Math.floor(this.time*11)) {
        const side = Math.sin(this.time*9)>0 ? 1 : -1
        const p = this.wheel.set(side*.43,.07,(c.night ? 2.75 : 1.95)+.5).applyMatrix4(train.loco.m)
        const e = train.loco.m.elements
        for (let i=0; i<3; i++) {
          const a = side*(1+Math.random()*2.8), b = 1+Math.random()*3
          w.puffs.add(p.x,p.y,p.z,e[0]*a+e[8]*b,1+Math.random()*2.6,e[2]*a+e[10]*b,
            {life:.34,s0:.19,s1:.035,add:1,col:[2,.65,.08],a:1,buoy:-10})
        }
      }
    }
    if (crash) { m.matrix.elements[13] += Math.max(0, crash * (7 - 6 * crash)); m.matrixWorldNeedsUpdate = true }
    this.tail.visible = !c.linked && !crash
    this.tail.position.set(0, 0, c.length / 2).applyMatrix4(m.matrix)
    this.tail.quaternion.setFromRotationMatrix(m.matrix)
    this.arms.forEach((q, i) => { q.rotation.x = (i ? 1 : -1) * 1.38 * clamp((c.cross - c.rear - 26) / 46) })
    const nose = c.rear+c.length
    if (c.night) {
      G.uWindows.value.set(0,2,0,1).applyMatrix4(m.matrix)
      this.head.visible = c.linked
      if (c.linked) {
        const aim = this.lamp = this.beam
        aim.p.set(0,1.91,-c.length/2).applyMatrix4(m.matrix)
        this.head.position.copy(aim.p); this.head.quaternion.setFromRotationMatrix(m.matrix)
        const light = 1-ss(10,30,c.left)
        w.beside(DA,nose+23+(c.left-7)*light,0,aim.t)
        aim.t.y += (this.waterY-aim.t.y)*light
      }
    }
    const near = c.rear - front < 14 && !c.linked, end = c.linked && c.left < 60
    if (end || near || finish) {
      const { p, t } = this.camera
      if (end && c.night) {
        // 先沿客車側面看向斷口。停穩後移到停車線旁，俯看兩截鋼軌間的溪水。
        const d = clamp(c.left,0,60), push = ss(0,.82,finish)
        w.beside(DA,nose-5+d*.03+7.3*push,13.4+d*.1,p)
        p.y += 9+d*.105
        w.beside(DA,nose+5.3+d*.22+2*push,0,t)
        t.y -= .6+.9*push
        this.camera.fov = 48
      } else {
        w.beside(DA, front - (end ? 2 : 4), end ? 13 + finish * 5 : 6.5, p)
        p.y += end ? 8 + finish * 3 : 3.6
        w.beside(DA, end ? front + c.length + 3 + finish * 5 : (front + c.rear) / 2, 0, t)
        t.y += end ? 0 : 1
        this.camera.fov = 48
      }
      p.y = Math.max(p.y, w.hf.height(p.x, p.z) + 1.5)
      w.override = this.camera
    } else w.override = null
  }
  splash(count = 26) {
    const spray = count === 3, p = this.w.beside(DA,this.c.edge+16,1.8,this.wheel)
    for (let i=0;i<count;i++) {
      const x = Math.random()-.5, z = Math.random()-.5
      this.w.puffs.add(p.x+x*2,this.waterY,p.z+z*2,x*7,2+Math.random()*(spray ? 2 : 5),z*5,
        { life:spray ? .56 : .65+Math.random()*.55,s0:.15,s1:i%4 ? .26 : spray ? .75 : 1.6, a:.8,col:[1.25,1.95,2.4],buoy:-9,drag:.45 })
    }
  }
  burst(at: number, sparks: boolean) {
    const q = this.w.at(DA, at, 0, sparks ? .9 : -.4)
    for (let i = 0; i < 36; i++) {
      const x = Math.random() - .5, z = Math.random() - .5
      this.w.puffs.add(q.x + x, q.y, q.z + z, x * 9, Math.random() * 6, z * 9,
        { life: sparks ? .75 : 2.5, s0: .12, s1: sparks ? .025 : 3.6, add: +sparks,
          col: sparks ? [1, .52, .09] : [.85, .86, .9], buoy: sparks ? -8 : 1 })
    }
  }
  dispose() {
    this.root.removeFromParent()
    this.root.traverse(o => (o as THREE.Mesh).geometry?.dispose())
    for (const undo of this.restore) undo()
    if (this.c.night) { G.uWindows.value.w = 0; this.w.lampK = 1; this.w.tr.broken = null; this.w.tr.resetSleepers() }
    this.w.opp.setup([])
  }
}
