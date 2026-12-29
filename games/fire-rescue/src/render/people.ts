// 受困者、動物、隊友：浮雕網格＋呼吸／咳嗽／擺動（頂點著色器），熱像儀看得到體溫
import * as THREE from 'three'
import { ENV, patch, tex, W } from './mats.ts'
import { loadMesh } from './meshbin.ts'
export type Who = 'ama' | 'agong' | 'man' | 'worker' | 'clerk' | 'kid' | 'guard' | 'cat' | 'dog' | 'ff' | 'medic' | 'aunt' | 'uncle' | 'teen' | 'boss' | 'hiker' | 'girl' | 'driver' | 'shiba' | 'ffh' | 'ffd'
export const WHO: Who[] = ['ama', 'agong', 'man', 'worker', 'clerk', 'kid', 'guard', 'cat', 'dog', 'ff', 'medic', 'aunt', 'uncle', 'teen', 'boss', 'hiker', 'girl', 'driver', 'shiba', 'ffh', 'ffd']
export const LYING: Who[] = ['man', 'worker', 'clerk']
/** 側身的姿勢：轉回來，臉才會朝著前進的方向 */
const YAW: Partial<Record<Who, number>> = { ffh: -1.05, ffd: 1.2 }
const HEAT: Partial<Record<Who, number>> = { ff: 0.4, medic: 0.55, ffh: 0.4, ffd: 0.4 }
/** 門口揮手的手：手肘的位置、從手肘到手掌的方向（公尺，tools/arm.py 量的）、平常把前臂轉幾度立起來 */
const ARM: Record<string, [number, number, number, number, number]> = { uncle: [-0.122, 1.41, -0.322, 0.228, -0.72], aunt: [0.113, 1.265, 0.35, 0.261, 0.66] }
export class Person {
  g = new THREE.Group(); /** 身體的網格（群組裡可能還有小旗子） */ body: THREE.Mesh | null = null; u = { uBend: { value: 0 }, uTwist: { value: 0 }, uH: { value: 1 }, uArm: { value: new THREE.Vector4(0, 0, 0, 1) }, uWave: { value: 0 } }; who: Who; seed = Math.random() * 9; cough = 0; /** 隊友高興得跳兩下 */ hop = 0; /** 揮手打招呼還剩幾秒 */ hi = 0; ready!: Promise<void>; m: THREE.MeshStandardMaterial; /** 網格抓不到 */ bad = false; /** 要不要投影子 */ shade = true; private file: string
  /** fine＝平安以後的模樣：舉起一隻手揮 */ private lift = 0; arm = false; /** 平安以後就不咳了 */ private well = false
  constructor(who: Who, fine = false, deck = false, hug = false) {
    this.well = fine; const file = fine && ARM[who + '_w'] ? who + '_w' : who, arm = fine ? ARM[file] : undefined; if (arm) { this.arm = true; this.u.uArm.value.set(arm[0], arm[1], arm[2], arm[3]); this.lift = this.u.uWave.value = arm[4] }
    this.who = who; this.file = file
    this.m = new THREE.MeshStandardMaterial({ map: tex(`p_${file}.webp`), roughness: 0.82, side: THREE.DoubleSide })
    patch(this.m, { burnable: 0, heat: HEAT[who] ?? 0.62, key: deck?'deck-suit':hug?'embrace':'pp',
      u:deck?{...this.u,uCenter:{value:who==='uncle'?.18:who==='guard'?.05:-.16}}:this.u,
      headF:deck?'\nvarying vec3 suit;\n':'',
      mapF:deck?`{
        float y=suit.y,x=abs(suit.x);
        float fabric=.58+dot(diffuseColor.rgb,vec3(.28,.52,.2));
        vec3 dye=vec3(.035,.091,.15);
        if(y>.48 && y<.84 && x<.215){
          dye=vec3(1.,.16,.014);
          if(y<.52 || abs(y-.61)<.015 || x<.014)dye=vec3(.024,.027,.036);
          if(abs(y-.71)<.029 || (y>.74 && abs(x-.12)<.028))dye=vec3(.96,.88,.49);
        }
        if(y>.12 && y<.16)dye=vec3(.75,.81,.77);
        if(y<.84 || x>.22)diffuseColor.rgb=dye*fabric;
      }`:'',
      headV: (deck?'\nuniform float uCenter; varying vec3 suit;':'')+'\nuniform float uBend,uTwist,uH,uWave; uniform vec4 uArm;', extraV: (deck?'suit=vec3(position.x-uCenter,position.y/uH,position.z);':'')+'/* 手肘以上繞著手肘左右擺 */ vec2 aq=transformed.xy-uArm.xy; float at=dot(aq,uArm.zw)/dot(uArm.zw,uArm.zw), aw=uWave*smoothstep(-.12,.3,at)*smoothstep(.2,.12,length(aq-uArm.zw*at)), ac=cos(aw), as_=sin(aw); transformed.xy=uArm.xy+vec2(ac*aq.x-as_*aq.y,as_*aq.x+ac*aq.y); float hb=transformed.y/uH; hb*=hb; transformed.z+=uBend*hb*uH; transformed.y-=abs(uBend)*hb*uH*.35; float ca=cos(uTwist*hb),sa=sin(uTwist*hb); transformed.xz=mat2(ca,-sa,sa,ca)*transformed.xz;' +
        (hug?`// 屈肘把原本揮手的前臂向前收，手掌落在對方肩後。
        float curl=smoothstep(0.,.1,uBend)*smoothstep(.04,.35,at)*(1.-smoothstep(.12,.2,length(aq-uArm.zw*at)));
        float reach=transformed.x-uArm.x;
        transformed.x-=reach*.94*curl;
        transformed.z+=abs(reach)*curl;
        `:'') })
    this.load()
  }
  load() {
    const { who } = this, lying = LYING.includes(who); this.bad = false; this.ready = loadMesh(this.file).then((g) => { const o = (this.body = new THREE.Mesh(g, this.m)); o.castShadow = this.shade; o.rotation.y = YAW[who] ?? 0; o.layers.enable(1); o.userData.keep = true; g.computeBoundingBox(); this.u.uH.value = lying ? 1.4 : g.boundingBox!.max.y; o.name = who; this.g.add(o) }); this.ready.catch(() => (this.bad = true))
  }
  update(dt: number) { this.pose(dt); if (this.hi > 0) { this.hi -= dt; const k = Math.min(1, this.hi * 2), a = W.uTime.value * 11; if (this.arm) { this.u.uWave.value = this.lift + Math.sin(a) * 0.36 * k; this.u.uTwist.value *= 1 - k * 0.7; return } this.u.uTwist.value += Math.sin(a) * 0.2 * k; this.u.uBend.value += Math.sin(a * 0.5) * 0.02 * k } }
  private pose(dt: number) { const t = W.uTime.value + this.seed; if (this.hop > 0) { this.hop = Math.max(0, this.hop - dt); const o = this.body; if (o) o.position.y = Math.abs(Math.sin(this.hop * 7.85)) * 0.13 } if (this.who === 'aunt' || this.who === 'uncle' || this.who === 'teen') { this.u.uBend.value = Math.sin(t * 2.1) * 0.012 + Math.max(0, Math.sin(t * 0.8)) * Math.sin(t * 9) * 0.012; this.u.uTwist.value = Math.sin(t * 0.7) * 0.10 + Math.max(0, Math.sin(t * 0.5)) * Math.sin(t * 6) * 0.05; return } if (this.who === 'ff' || this.who === 'medic' || this.who === 'ffh' || this.who === 'ffd') { this.u.uBend.value = Math.sin(t * 1.3) * 0.006; this.u.uTwist.value = Math.sin(t * 0.43) * 0.05; return } if (this.who === 'cat' || this.who === 'dog' || this.who === 'shiba') { this.u.uBend.value = Math.sin(t * 5) * 0.006; this.u.uTwist.value = Math.sin(t * 0.9) * 0.16; return }
    if (LYING.includes(this.who)) { this.g.scale.set(1, 1 + Math.sin(t * 1.5) * 0.012, 1); return }
    this.cough = Math.max(0, this.cough - dt * 1.1); if (Math.random() < dt * 0.16) this.cough = 1; if (this.well) this.cough = 0; const c = this.cough; this.u.uBend.value = Math.sin(t * 1.7) * 0.008 + (c > 0 ? Math.abs(Math.sin(c * 14)) * c * 0.10 : 0); this.u.uTwist.value = Math.sin(t * 0.5) * 0.06 }
  dispose() { this.m.dispose() }
}
/** 沿路圍觀的路人：同一種人只多一次 draw。隔幾公尺站一個，手都指著前面起火的方向 */
export class Crowd {
  g = new THREE.Group(); ready: Promise<unknown>; private M = new THREE.Matrix4(); private m: { p: Person; o: THREE.InstancedMesh | null }[]; private N = 6
  constructor(z: number) { this.z = z; this.m = (['uncle', 'aunt', 'teen'] as const).map((w) => ({ p: new Person(w), o: null })); this.ready = Promise.all(this.m.map(async (q) => { await q.p.ready; const s = q.p.g.children[0] as THREE.Mesh; q.o = new THREE.InstancedMesh(s.geometry, q.p.m, this.N); q.o.frustumCulled = false; q.o.count = 0; this.g.add(q.o) })); /* 路人抓不到就不站 */ this.ready.catch(() => {}) }
  private z: number
  update(x: number, len: number, dt: number) { const n = [0, 0, 0], S = 4.6; /* 愈靠近現場人愈多 */ for (let i = Math.floor((x - 4) / S), e = i + 24; i < e; i++) { const r = ((i * 0.618034) % 1 + 1) % 1, X = i * S + r * 3; if (X < 14 || X > len + 40 || ((i * 0.7548) % 1 + 1) % 1 > 0.45 + 0.45 * Math.min(1, X / len)) continue; const side = i & 1 ? 1 : -1, k = r < 0.22 ? 2 : side > 0 ? 0 : 1, q = this.m[k]; if (!q.o || n[k] >= this.N) continue; const a = (side > 0 ? Math.PI : 0) + (r - 0.4) * 0.5; this.M.makeRotationY(a).setPosition(X, 0.15, side * (this.z + (r > 0.5 ? 0.45 : 0))); q.o.setMatrixAt(n[k]++, this.M) } this.m.forEach((q, k) => { q.p.update(dt); if (q.o) { q.o.count = n[k]; q.o.visible = n[k] > 0; q.o.instanceMatrix.needsUpdate = true } }) }
  dispose() { this.g.removeFromParent(); for (const q of this.m) { q.o?.dispose(); q.p.dispose() } }
}

const AT = new THREE.Vector3(), FW = new THREE.Vector3()
/** 眼前最近的人或動物有多遠（沒有就 9）：頭燈照著調暗，近的人才不會白成一片 */
export function closest(cam: THREE.Camera, list: Iterable<Person>) { let q = 9; cam.getWorldDirection(FW); for (const p of list) { if (!p.g.visible) continue; p.g.getWorldPosition(AT); AT.y += p.u.uH.value * 0.6; AT.sub(cam.position); const d = AT.length(); if (d < q && AT.dot(FW) > d * 0.6) q = d } return q }
