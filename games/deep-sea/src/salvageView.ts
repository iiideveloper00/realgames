import * as THREE from 'three'
import type { Game } from './game'
import { damp, MISSIONS, smooth } from './config'
import { HAND, IC } from './hud'
import { Hoist } from './salvage'
import { V, merge, paint, tube, xf, mulberry, noise2 } from './util'
import { bumped } from './world'
import { salvageReef } from './salvageReef'
import { breachWater } from './salvageWater'

const amber = 0xffad32, brass = 0xf7bf66, steel = 0x365362, teal = 0x54ded2
const ring = (r: number, w: number) => new THREE.TorusGeometry(r,w,7,28)
const hoop = (r: number, w: number, y: number) => ring(r,w).rotateX(Math.PI/2).translate(0,y,0)
const cable = (a: THREE.Vector3,b: THREE.Vector3,w = .046) => tube([a,b],w,w,3,5)

// 小張可平鋪的局部材質。銅綠聚在凹處，磨痕成對露出暗溝和亮邊。
function surface(cloth: boolean) {
  const w = cloth ? 64 : 256, h = cloth ? 64 : 128, rnd = mulberry(74)
  const data = new Uint8ClampedArray(w*h*4)
  for (let y=0;y<h;y++) for (let x=0;x<w;x++) {
    const i = (y*w+x)*4
    if (cloth) {
      const thread = ((x>>1 ^ y>>1)&1) ? x : y
      data[i] = data[i+1] = data[i+2] = 194+46*(thread&1)+rnd()*15
    } else {
      const u = x/12, v = y/13
      const pit = noise2(u,v)+.53*noise2(u*3,v*3)+.42*noise2(u*.5,v*.32)
      const green = smooth(.08,.58,pit+.3*rnd()), grit = 34*noise2(u*6,v*6)+rnd()*35
      data[i] = 171-125*green+grit; data[i+1] = 94+43*green+grit; data[i+2] = 43+77*green+grit
    }
    data[i+3] = 255
  }
  // 合攏貼圖邊緣後才刻痕，讓跨過 UV 接縫的長刮痕保持銳利。
  if (!cloth) for (const [length,count,step,line] of [[w,h,4,w*4],[h,w,w*4,4]]) {
    for (let j=0;j<count;j++) for (let i=0;i<8;i++) for (let c=0;c<3;c++) {
      const a=j*line+i*step+c, b=j*line+(length-1-i)*step+c
      const blend=(data[b]-data[a])*.5*(1-smooth(0,8,i))
      data[a]+=blend; data[b]-=blend
    }
  }
  if (!cloth) for (let n=0;n<96;n++) {
    const x = rnd()*w, y = rnd()*h, slope = rnd()*1.3-.65, len = 3+rnd()**2*24
    for (let j=0;j<len;j++) {
      const i = (Math.floor(y+j*slope+h)%h*w+Math.floor(x+j)%w)*4
      data.set([88,62,42],i); data.set([236,184,103],(i+w*4)%data.length)
    }
  }
  const map = new THREE.DataTexture(new Uint8Array(data.buffer),w,h)
  map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.magFilter = THREE.LinearFilter; map.minFilter = THREE.LinearMipmapLinearFilter
  map.generateMipmaps = true; map.needsUpdate = true
  return map
}

function cargo(section: boolean) {
  const parts: THREE.BufferGeometry[] = []
  if (!section) {
    const shape = [[0,1.03],[.46,1],[.73,.82],[.85,.58],[.96,-.2],[1.13,-.64],[1.44,-.91],[1.44,-1.04],[1.26,-1.04],[.87,-.46],[.68,.65],[0,.79]]
    // Lathe 外壁須由下往上繞。縱向依弧長貼圖，避免在鐘唇拉長刮痕。
    const profile = shape.reverse().map(([x,y]) => new THREE.Vector2(x,y))
    const bell = new THREE.LatheGeometry(profile,48), uv = bell.attributes.uv
    const arc = [0]
    for (let i=1;i<profile.length;i++) arc.push(arc[i-1]+profile[i].distanceTo(profile[i-1]))
    for (let i=0;i<uv.count;i++) uv.setY(i,arc[i%profile.length]*.32)
    parts.push(paint(bell,0xffffff),
      paint(hoop(1.4,.062,-.96),brass),paint(hoop(1.1,.05,-.58),brass),paint(hoop(.84,.044,.59),brass),
      paint(ring(.31,.095).translate(0,1.21,0),brass),paint(cable(V(0,.8),V(0,-1.2),.075),steel),
      paint(new THREE.SphereGeometry(.22,12,8).translate(0,-1.24,0),brass))
    for (let i=0;i<16;i++) parts.push(paint(ring(.115,.026).translate(0,0,.98).rotateY(i*Math.PI/8),brass))
  } else {
    // 兩端露出不同長度的管線、耐壓艙的環肋和斷裂外殼。
    const shell = new THREE.CylinderGeometry(1.32,1.32,9,36,24,true).rotateZ(Math.PI/2)
    const p = shell.attributes.position
    const rnd=mulberry(620), seams:number[]=[],ix=shell.index!
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
      const dent=noise2(x*1.3,y+z)*.16
      const tear=smooth(3.55,4.5,Math.abs(x))
      p.setXYZ(i,x+tear*(.43*Math.sin(y*13+z*9)+.24*Math.cos(y*31)),y*(1+dent*.45),z*(1+dent+tear*dent*2))
    }
    // 移除前側兩段鋼板，露出暗色內膽與纜線。
    for(let i=0;i<ix.count;i+=3){
      const k=ix.getX(i),x=p.getX(k),y=p.getY(k)
      if(p.getZ(k)>.6 && (Math.hypot(x-1.69,(y+.64)*1.5)<.65+rnd()*.38 ||
          Math.hypot(x+3.77,(y-.72)*1.7)<.48+rnd()*.22))continue
      seams.push(k,ix.getX(i+1),ix.getX(i+2))
    }
    shell.setIndex(seams);shell.computeVertexNormals()
    for (let i=0;i<p.count;i++) shell.attributes.uv.setY(i,p.getX(i)*.12)
    parts.push(paint(shell,v=>new THREE.Color(0x698082).lerp(new THREE.Color(0xb14c20),
      smooth(-.18,.27,noise2(v.x*1.53,v.y*.96)+.23*Math.abs(v.x/4.5))).multiplyScalar(.84+.24*v.y)),paint(new THREE.CylinderGeometry(1.12,1.12,8.8,32).rotateZ(Math.PI/2),0x151c20))
    for (const x of [-4.25,-3.8,-2,0,2,3.8,4.25]) parts.push(paint(ring(1.33,.087).rotateY(Math.PI/2).translate(x,0,0),Math.abs(x)>4 ? 0x814225 : 0x463c32))
    for (const x of [-3,-1,1,3]) {
      parts.push(paint(ring(.34,.072).translate(x,.12,1.3),x===1?0x9a613b:0x796247),
        paint(xf(new THREE.SphereGeometry(.31,14,8),[x,.12,1.29],[0,0,0],[1,1,.44]),0x103342),
        paint(cable(V(x-.15,.26,1.42),V(x+.07,.32,1.42),.032),teal))
    }
    for (const s of [-1,1]) for (let i=0;i<6;i++) {
      const y = Math.cos(i)*.75,z = Math.sin(i)*.75
      parts.push(paint(tube([V(s*4,y,z),V(s*4.55,y,z),V(s*(4.88+.31*Math.sin(i*3.6)),y-.23,z+.22)],.085,.065,6,6),i%2 ? 0xaa6534 : steel))
    }
    for(const s of [-1,1]){
      parts.push(paint(tube([V(4*s,.6,1.08),V(4.9*s,-.45,1.22),V(4.1*s,-1.85,1.05),V(1.86*s,-.6,1.42)],.081,.05,22,5),0x2a201b))
      parts.push(paint(tube([V(1.5*s,-.57,1.3),V(.94*s,-1.35,1.44),V(.31*s,-1.6,1.1)],.045,.028,10,5),0xaf5126))
    }
    const crust=new THREE.CylinderGeometry(.5,1,1,6,1,true).rotateX(Math.PI/2)
    for(let i=0;i<86;i++){
      const x=[-3.1,-2,1.05,3.85][i%4]+rnd()*.74-.37,y=(i%3?-.5:.62)+rnd()*.48-.24
      const r=.052+.098*rnd()**2
      parts.push(paint(xf(crust.clone(),[x,y,Math.sqrt(1.32**2-y*y)],[0,0,i],[r,r,1.8*r]),i%3?0xd2b893:0x918563))
    }
  }
  const span = section ? 3 : .88
  for (const x of section ? [-span,0,span] : [-span,span]) {
    parts.push(paint(ring(.2,.065).translate(x,1.47,0),amber))
    for (const s of [-1,1]) parts.push(paint(cable(V(x,1.4,0),V(x,section ? .4 : -.56,s*(section ? 1.28 : .75)),.064),steel))
  }
  return merge(parts)
}

function balloon() {
  const path = [[0,0],[.24,.08],[.5,.32],[.71,.63],[.77,.84],[.83,1.13],[.8,1.45],[.76,1.55],[.68,1.86],[.46,2.06],[0,2.15]]
  const skin = new THREE.LatheGeometry(path.map(([x,y])=>new THREE.Vector2(x,y)),40)
  paint(skin,p=>new THREE.Color(Math.cos(Math.atan2(p.z,p.x)*8)>.92 ? 0xad531d : 0xffa52b))
  const straps = [paint(hoop(.76,.052,1.55),0xfff3c0),paint(hoop(.77,.055,.84),steel),paint(hoop(.24,.064,.09),steel)]
  for (let i=0;i<4;i++) straps.push(paint(tube([V(0,0),V(.52,.32),V(.8,.9),V(.79,1.54),V(.55,2),V(0,2.16)],.034,.024,12,4).rotateY(i*Math.PI/2),steel))
  // 空袋扁折、滿袋張緊。束帶和布面一起變形，兩組法線也一起插值。
  const mesh = merge([skin,...straps]), p = mesh.attributes.position
  for (let i=0;i<p.count;i++) {
    const uv = mesh.attributes.uv
    uv.setXY(i,uv.getX(i)*5,uv.getY(i)*2)
  }
  function folded(amount: number) {
    const g = mesh.clone(), q = g.attributes.position
    for (let i=0;i<p.count;i++) {
      const x=p.getX(i), y=p.getY(i), z=p.getZ(i), a=Math.atan2(z,x)
      const pleat = .12*Math.cos(a*8)+.08*Math.sin(a*5+y*9)+.06*Math.sin(a*3-y*14)
      const r = 1-amount*(.21+pleat)
      q.setXYZ(i,x*r,y,z*r*(1-.52*amount))
    }
    g.computeVertexNormals()
    // 經線接縫共用法線，兩極不讓退化三角形產生黑點。
    const n = g.attributes.normal, v = V()
    for (let j=0;j<path.length;j++) {
      const k = 40*path.length+j
      v.fromBufferAttribute(n,j).add(V().fromBufferAttribute(n,k)).normalize()
      n.setXYZ(j,v.x,v.y,v.z); n.setXYZ(k,v.x,v.y,v.z)
    }
    for (let i=0;i<skin.attributes.position.count;i+=path.length) {
      n.setXYZ(i,0,-1,0); n.setXYZ(i+path.length-1,0,1,0)
    }
    return g
  }
  const empty = folded(1), full = folded(.14)
  empty.morphAttributes.position = [full.attributes.position]
  empty.morphAttributes.normal = [full.attributes.normal]
  return empty
}

export class SalvageView {
  readonly h: Hoist
  readonly root = new THREE.Group()
  private load = new THREE.Group()
  private bags: THREE.Mesh[] = []
  private reef: ReturnType<typeof salvageReef>
  private stones: THREE.Mesh
  private spray: ReturnType<typeof breachWater>
  private maps: THREE.Texture[] = []
  private sediment = 0
  lightRange = 1
  get wake() {
    const t = Math.max(0,this.h.finale-1.22)
    return Math.sin(t*4.6)*Math.exp(-t*1.36)*(this.h.section ? .077 : .032)
  }
  private spot = V()
  private pins: number[]
  private ui = document.createElement('div')
  private valves: HTMLButtonElement[] = []
  private owners = [-1,-1,-1]
  private arm = document.createElement('button')
  private help = document.createElement('button')
  private note = document.createElement('b')
  private arrow = document.createElement('div')
  private readout = document.createElement('div')
  private last = ['', '', '']
  private saveIn = 5
  private fxIn = 0
  private refresh = 0
  private lastNote = ''
  private lastArrow = ''
  private lastTrim = ''
  private show = 0
  private touched = -5
  private flipping = false
  private bubble = V()
  private mark = {p:V(), k:'o' as const, txt:''}
  constructor(private g: Game, ck: string) {
    const h = this.h = new Hoist(g.mission===13,ck.replace(/:rock$/,''))
    if (g.trial && ck.endsWith(':rock')) h.warning = 4.6
    const [x,z] = MISSIONS[g.mission].at
    this.root.position.set(x,0,z); this.root.rotation.y = Math.PI
    this.root.add(this.load)
    const t = g.texs.t, fabric = surface(true), metal = h.section ? t.rust : surface(false)
    this.maps.push(fabric)
    if (!h.section) this.maps.push(metal)
    const worn = bumped(new THREE.MeshStandardMaterial({map:metal, vertexColors:true, roughness:h.section ? .64:.48,
      metalness:h.section ? .24:.44, side:THREE.DoubleSide}), 'salvageMetal', h.section ? .82:.23,
      {x:{emis:(h.section ? `float rust=smoothstep(.03,.28,texture2D(map,vMapUv*2.7+vec2(.13,.42)).r);
          diffuseColor.rgb=mix(vColor.rgb*(.4+1.4*diffuseColor.g),vec3(.45,.119,.034)*(.3+diffuseColor.r),rust*.74);` : '')+
        'totalEmissiveRadiance+=diffuseColor.rgb*mix(.27,.12,uAbove);'}})
    this.load.add(new THREE.Mesh(cargo(h.section),worn))
    this.pins = h.section ? [-3,0,3] : [-.88,.88]
    const bag = balloon(), cloth = bumped(new THREE.MeshStandardMaterial({map:fabric,vertexColors:true,roughness:.86}),
      'salvageFabric',.045,{x:{emis:'totalEmissiveRadiance+=diffuseColor.rgb*.23*(1.-uAbove);'}})
    const hud = g.hud
    hud.hint(''); hud.reticle(0,0,0,'',0,false); hud.markers([],0); hud.danger(0)
    hud.hud.classList.add('salvaging')
    this.ui.className = 'salvage'
    this.arrow.className = 'hoistMark'
    this.readout.className = 'trim'
    this.arm.innerHTML = IC.arm + HAND; this.arm.className = 'clasp'
    this.arm.setAttribute('aria-label','扣浮袋')
    this.arm.onpointerdown = e => {
      e.preventDefault()
      if (!this.active || h.locks || !h.rigging) return
      h.hook(); g.snd.play('servo')
    }
    this.help.className = 'rescue'; this.help.textContent = '協助'
    this.help.onclick = () => { if (this.active && h.help) { h.assist(); this.cancel(); g.save() } }
    if(!g.helm)this.ui.append(this.arm,this.arrow,this.help,this.note,this.readout)
    this.pins.forEach((x,i) => {
      const m = new THREE.Mesh(bag,cloth)
      m.position.set(x,1.64,0); this.bags.push(m); this.load.add(m)
      if(g.helm)return
      const b = document.createElement('button')
      b.className = 'valve'; b.setAttribute('aria-label', (i===0?'左':i===h.n-1?'右':'中') + '袋充氣')
      b.innerHTML = '<i></i>' + IC.vent + HAND
      b.onpointerdown = e => {
        e.preventDefault()
        if (!this.active || this.owners[i] >= 0) return
        h.press(i)
        this.touched = h.time
        if (!h.held[i]) { this.replay(); return }
        b.setPointerCapture(e.pointerId); this.owners[i] = e.pointerId
        g.snd.play('blow',.44,1+i*.16)
      }
      b.onpointerup = e => {
        if (this.owners[i] !== e.pointerId) return
        this.owners[i] = -1
        if (!this.active) return this.cancel()
        this.touched = h.time
        if (h.up(i)) {
          g.snd.play('scanok',.7,1+i*.14)
          if (h.running) g.s.lab.inflate = 1
          g.save()
        } else if (!h.running) this.replay()
      }
      b.onlostpointercapture = b.onpointercancel = e => {
        if (this.owners[i] === e.pointerId) { this.owners[i] = -1; h.held[i] = false }
      }
      this.ui.append(b); this.valves.push(b)
    })
    const reef = this.reef = salvageReef(t,this.root.position,h.depth,h.section)
    this.stones = reef.stones
    this.spray = breachWater(this.load,h.section)
    this.root.add(reef.wall,reef.foot,...reef.bands,this.stones,this.spray)
    g.scene.add(this.root); hud.hud.append(this.ui)
    g.objs.push(this.mark)
    g.sub.lamp = true; g.sub.yaw = g.sub.ty = Math.PI
    this.pose(0); this.display()
  }
  private get active() { return this.g.mode === 'dive' && !this.g.paused && !this.g.held && !this.h.finale }
  cancel() { this.h.cancel(); this.owners.fill(-1) }
  replay() { this.show = this.h.time + 8; this.refresh = 0 }
  dispose() {
    this.cancel(); this.ui.remove(); this.g.hud.hud.classList.remove('salvaging')
    this.root.removeFromParent()
    const geometries = new Set<THREE.BufferGeometry>()
    const materials = new Set<THREE.Material>()
    this.root.traverse(o => { if (o instanceof THREE.Mesh) { geometries.add(o.geometry); materials.add(o.material) } })
    geometries.forEach(o => o.dispose()); materials.forEach(o => o.dispose())
    this.maps.forEach(o=>o.dispose())
  }
  autoHook=false
  private manualFill=false
  fill(manual:boolean){
    this.manualFill=manual
    this.h.press(this.h.cue)
  }
  tick(dt: number) {
    const {g,h} = this, a = h.attached, f = h.flips, hits = h.hits, t = h.finale
    if(g.helm && h.running && !h.finale && !h.assisted){
      if(h.brake)h.cancel()
      if(h.brake)h.speed=Math.min(1,h.speed)
      if(g.helm.canHelp && !h.brake && !h.held.includes(true) && h.gas[h.cue]<.43)this.fill(false)
    }
    h.advance(dt)
    if(g.helm && h.release>=0){
      if(h.up(h.release)){
        if(this.manualFill)g.s.lab.inflate=1
        g.snd.play('scanok');g.save()
      }
    }
    if (a !== h.attached) {
      g.snd.play('grab'); g.shake = .16
      g.fx.bubbles(this.mark.p,22,.38)
      if (!h.assisted && !this.autoHook) g.s.lab.clasp = 1
      this.autoHook=false
      g.save()
    }
    if (f !== h.flips || hits !== h.hits) {
      this.flipping = f !== h.flips
      this.cancel(); this.replay(); g.shake = .86; g.snd.play('hit')
      g.fx.silt(this.spot,18,2,1.2); g.fx.bubbles(this.spot,45,2)
    }
    this.pose(dt)
    if (!h.finale && h.y < -23 && (this.sediment-=dt)<=0) {
      this.sediment = h.warning ? .18 : .67
      const side = Math.sin(h.time*4)>0 ? 1 : -1
      this.bubble.copy(this.root.position)
      this.bubble.x += side*((h.section ? 5 : 1.45)+h.wall-.45)
      this.bubble.y = h.y+3.8; this.bubble.z += .7
      g.fx.silt(this.bubble,h.warning ? 4 : 2,.95,.56,true)
    }
    if (h.finale<.9 && (this.fxIn -= dt) <= 0) {
      this.fxIn = .12
      for (let i=0;i<h.n;i++) if (h.held[i] || h.gas[i] > .22) {
        this.bubble.copy(this.spot); this.bubble.x -= this.pins[i]; this.bubble.y += 1.9
        g.fx.bubbles(this.bubble,h.held[i]?5:1,.38,.048)
      }
      if (h.finale) g.fx.bubbles(this.spot,18,h.section?4:2,.11)
    }
    if (t < 1 && h.finale >= 1) {
      g.shake = h.section ? .9 : .5
      g.snd.play('splash'); if (!h.section) g.snd.bell()
    }
    if (h.finale > 4.2) { g.dv.done(); return }
    if ((this.refresh -= dt) <= 0) { this.refresh = .05; this.display() }
    if (h.running && !h.finale && (this.saveIn -= dt) <= 0) { this.saveIn = 5; g.save() }
  }
  private pose(dt: number) {
    const {h,g} = this, s = g.sub, p = this.root.position
    this.load.position.set(h.x,h.y,0)
    this.load.rotation.z = h.tilt + (this.flipping && h.tumble ? Math.PI*2*smooth(1.6,0,h.tumble) : 0) - this.wake*2
    this.load.rotation.x = this.wake*3.4
    this.spray.visible = h.finale>.82 && h.finale<3.35
    this.spray.material.uniforms.age.value = h.finale
    this.spot.set(p.x-h.x,h.y,p.z)
    for (let i=0;i<h.n;i++) {
      const b = this.bags[i]
      b.visible = i<h.attached
      if (!b.visible) continue
      const size = .47+.72*Math.sqrt(h.gas[i])
      b.morphTargetInfluences![0] = smooth(0,.78,h.gas[i])
      b.scale.setScalar(size); b.rotation.z = -.56*h.tilt-.1*h.current+.06*Math.sin(h.time*2+i)
    }
    this.reef.crop(h.y)
    for (let i=0;i<this.reef.bands.length;i++) {
      const m = this.reef.bands[i], offset = i*36
      const level = Math.round((h.y-offset)/72)*72+offset
      m.visible = level <= -36
      m.position.y = level
      m.scale.x = Math.abs(level/36)%2===1?-1:1
    }
    this.stones.visible = !!h.warning
    if (h.warning) { this.stones.position.set(0,h.y+1.8+h.warning*2,0); this.stones.rotation.z = .09*Math.sin(h.time*3) }
    const release = h.release, held = h.held.indexOf(true)
    const focus = release >= 0 ? release : held >= 0 ? held : h.cue
    const slot = this.pins[focus]
    const dock = h.rigging
    const x = dock ? slot-.3 : (h.section ? -6 : -4), z = dock ? 2.46 : 2.8
    const k = dt ? 1-Math.exp(-dt*4) : 1
    s.pos.x += (p.x-x-s.pos.x)*k; s.pos.z += (p.z-z-s.pos.z)*k; s.pos.y = Math.min(-.65,h.y+(dock ? 2.2 : .2))
    s.yaw = s.ty = damp(s.yaw,dock ? Math.PI : 1.45,4,dt)
    s.grab = h.locks ? smooth(.78,.25,h.locks) : 0
    if (dock && h.locks) s.armGoal.set(.3,-.72,-2.46)
    s.vel.set(0,h.speed,0); s.sync(dt)
    const dx = Math.max(0,Math.abs(s.pos.x-this.spot.x)-(h.section ? 4.5 : 0))
    const clearance = Math.hypot(dx,s.pos.z-p.z,s.pos.y-h.y)-2.35
    this.lightRange = dock ? 3.4 : Math.max(1.35,Math.min(clearance+.65,h.wall+1-Math.abs(h.x)))
    const height = dock ? 1.47 : 1.72 + 2.15*this.bags[focus].scale.y
    this.mark.p.set(slot,height,0).applyQuaternion(this.load.quaternion)
    this.mark.p.set(this.spot.x-this.mark.p.x,h.y+this.mark.p.y,p.z)
    this.mark.txt = h.section ? '斷艙' : '銅鐘'
    g.step = h.attached+h.tested
  }
  camera(p: THREE.Vector3, look: THREE.Vector3) {
    const h = this.h, f = smooth(0,1.55,h.finale), a = h.rigging ? .46 : .06 + .04*Math.sin(h.time*.32)+f*.44
    const impact = smooth(.2,1.1,h.finale)*(1-smooth(1.1,2.45,h.finale))
    const r = (h.section ? 12.1 : 8.6) + f*.9 - impact*(h.section ? 3.7 : 1.45)
    look.copy(this.spot); look.y += .45
    const rise = h.y+2.5+f*1.85-h.finale*.08
    p.set(look.x-Math.sin(a)*r, h.finale ? Math.min(rise,4.8)-impact*.85 : Math.min(-.8,h.y+(h.rigging ? 5.4 : 2.5)),look.z-Math.cos(a)*r)
    return 53+f*6
  }
  private display() {
    if(this.g.helm)return
    const {h} = this
    if (this.ui.hidden !== !!h.finale) this.ui.hidden = !!h.finale
    if (h.finale) return
    if (this.arm.hidden !== (!h.rigging || h.assisted)) this.arm.hidden = !h.rigging || h.assisted
    if (this.arm.disabled !== !!h.locks) this.arm.disabled = !!h.locks
    if (this.help.hidden !== !h.help) this.help.hidden = !h.help
    const release = h.release, held = h.held.indexOf(true)
    const cue = release >= 0 ? release : held >= 0 ? held : h.cue
    const teach = !h.running || h.time < this.show || h.time - this.touched >= 5
    const note = h.assisted ? '協助中' : h.rigging ? '扣浮袋' : h.tumble ? (this.flipping ? '翻轉！' : '撞擊！') :
      h.brake ? '落石・放手' : release>=0 ? '放手' : h.running ? (Math.abs(h.current)>.48 ? (h.current>0?'海流 →':'← 海流') : '↑') : '按住'
    if (note !== this.lastNote) { this.note.textContent = this.lastNote = note; this.note.className = h.brake || h.tumble ? 'warn' : '' }
    for (let i=0;i<h.n;i++) {
      const b = this.valves[i]
      if (b.hidden !== h.rigging) b.hidden = h.rigging
      if (h.rigging) continue
      const refill = !h.running || h.gas[i] < .54 || h.held[i]
      const gas = Math.round(100*h.gas[i]), selected = !h.assisted && refill && i===cue && (!h.brake || h.held[i])
      const cls = 'valve' + (selected ? ' lit' : '') + (selected && (teach || release>=0) ? ' teach' : '') +
        (release===i ? ' vent' : '') + (h.held[i]?' down':'') + (gas>82?' red':'') + (!h.running && i!==h.tested?' shut':'')
      if (b.className !== cls) b.className = cls
      if (this.last[i] !== String(gas)) { b.style.setProperty('--gas',gas+'%'); this.last[i] = String(gas) }
    }
    if (this.readout.hidden !== !h.running) this.readout.hidden = !h.running
    const trim = (-h.tilt).toFixed(2)
    if (h.running && this.lastTrim !== trim) {
      this.lastTrim = trim
      this.readout.style.transform = 'rotate('+trim+'rad)'
    }
  }
  marker(x: number,y: number) {
    // 給頂部的平衡尺和手勢提示留空間。
    const pos = 'translate('+Math.round(x)+'px,'+Math.round(Math.max(80,y))+'px)'
    if (pos !== this.lastArrow) this.arrow.style.transform = this.lastArrow = pos
  }
}
