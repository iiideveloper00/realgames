import * as THREE from 'three'
import { G, clamp, damp, rng } from '../core/g'
import { ground, lightning } from './terrain'
import { audio } from '../core/audio'
import type { Sky } from './sky'
import type { Fx } from '../game/fx'
/** 天候：雨絲（一次繪製）、濺起的水花、濕地面、閃電與雷聲。k 是目標雨勢，會慢慢變大變小 */
const N = 900
export class Weather {
  k = 0; rain = 0; thunder = false; private im: THREE.Mesh; private u; private next = 6; private bolt: THREE.Mesh; private bt = 0; private amb = ''
  constructor(private sky: Sky, private fx: Fx, scene: THREE.Scene) {
    const r = rng(77), P = new Float32Array(N * 4 * 3), C = new Float32Array(N * 4 * 2), I: number[] = []
    for (let i = 0; i < N; i++) { const a = r(), b = r(), c = r(); for (let j = 0; j < 4; j++) { P.set([a, b, c], (i * 4 + j) * 3); C.set([j & 1 ? 1 : -1, j >> 1], (i * 4 + j) * 2) } I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('c', new THREE.BufferAttribute(C, 2)); g.setIndex(I); this.u = { uTime: G.uTime, uCam: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector4(20, 14, 0, 0.01) }, uFogCol: G.uFogCol, uWind: G.uWind }
    this.im = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u,
      vertexShader: `attribute vec2 c; uniform float uTime; uniform vec3 uCam, uWind; uniform vec4 uB; varying float vA; varying vec2 vC; void main(){ float L = uB.x, H = uB.y; vec3 v = vec3(uWind.x * uWind.z * 3.6, -15.0 - position.x * 4.0, uWind.y * uWind.z * 3.6) * (L / 20.0) * 0.9; vec3 p = position * vec3(L, H, L) + v * uTime; vec3 o = vec3(L, H, L) * 0.5; p = mod(p - uCam + o, vec3(L, H, L)) - o + uCam;
        vec3 d = normalize(v), e = normalize(p - cameraPosition), s = normalize(cross(d, e)); float D = distance(p, cameraPosition), w = uB.w * (0.7 + D * 0.10 * 20.0 / L); p += s * c.x * w - d * c.y * (0.32 + position.z * 0.51) * L / 20.0; vA = step(position.y * 0.999 + fract(position.x * 71.0) * 0.001, uB.z) * smoothstep(0.03 * L, 0.10 * L, D) * smoothstep(L * 0.55, L * 0.3, D); vC = c; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); if (vA <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
      fragmentShader: `uniform vec3 uFogCol; varying float vA; varying vec2 vC; void main(){ float a = (1.0 - smoothstep(0.0, 1.0, abs(vC.x))) * smoothstep(0.0, 0.3, vC.y) * smoothstep(1.0, 0.6, vC.y); gl_FragColor = vec4(uFogCol * 1.7 + 0.10, a * vA * 0.32);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); this.im.frustumCulled = false; this.im.renderOrder = 7; this.im.visible = false; scene.add(this.im)
    this.bolt = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 4.4, 6), vertexColors: true, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); this.bolt.frustumCulled = false; this.bolt.renderOrder = 2; this.bolt.visible = false; scene.add(this.bolt)
  }
  /** kind：clear | rain | storm；now＝直接到位 */
  set(kind: string, now = false) { this.k = kind === 'storm' ? 1 : kind === 'rain' ? 0.62 : 0; this.thunder = kind === 'storm'; this.next = 4 + Math.random() * 4; if (now) { this.rain = this.k; G.uWet.value = this.k > 0 ? 1 : 0; G.uRain.value = this.k } }
  /** 閃電劈在某個方向，隔一下才聽到雷聲 */
  strike(cam: THREE.Vector3, az = Math.random() * 6.28, D = 260) {
    // 從落點向上生長，低空也有分叉。亮芯與透明光暈合併成同一條帶。
    const P:number[]=[], C:number[]=[], index:number[]=[], unit=D/80
    const branch=(x:number,y:number,drift:number,n:number,width:number)=>{
      let prev=0
      for(let i=0;i<=n;i++){
        const j=P.length/3, w=unit*.17*width*(1-.7*i/n)
        for(const k of [-9,-2,-1,1,2,9]){
          P.push(x+w*k,y,0)
          C.push(1,1,1,width*(Math.abs(k)===1?1:Math.abs(k)===2 ? .15 : 0))
        }
        if(i) for(let k=0;k<5;k++) index.push(prev+k,prev+k+1,j+k,prev+k+1,j+k+1,j+k)
        prev=j
        if(width===1 && (i===6 || i===11 || i===17 || i===26))
          branch(x,y,(i%2?1:-1)*(1+Math.random()),i<10?5:9,.46)
        x+=unit*(drift+(Math.random()-.5)*2.7)
        y+=unit*(drift?-1:1)*(.8+Math.random()*1.4)
      }
    }
    branch(0,0,0,48,1)
    const b=this.bolt
    b.geometry.dispose()
    b.geometry=new THREE.BufferGeometry()
    b.geometry.setAttribute('position',new THREE.Float32BufferAttribute(P,3))
    b.geometry.setAttribute('color',new THREE.Float32BufferAttribute(C,4))
    b.geometry.setIndex(index)
    b.position.set(cam.x+Math.sin(az)*D,0,cam.z+Math.cos(az)*D)
    lightning.value.set(b.position.x,b.position.z,1)
    b.rotation.y=az;b.visible=true;this.bt=.32;this.sky.bolt=D < 80 ? .34 : 1
    audio.play('thunder',{vol:.9,rate:.85+Math.random()*.3,delay:.35+Math.random()*1.1})
  }
  warm(on: boolean) { this.im.visible = on; this.u.uB.value.z = on ? 1 : 0; this.bolt.visible = on; if (on && !this.bolt.geometry.attributes.position) { this.bolt.geometry.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(12),4)); this.bolt.geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0.01, 0, 0.01, 0, 0], 3)) } }
  update(dt: number, cam: THREE.Vector3, D: number) {
    this.rain = damp(this.rain, this.k, 0.7, dt); if (this.rain < 0.01 && this.k === 0) this.rain = 0; G.uRain.value = this.rain; G.uWet.value = damp(G.uWet.value, this.k > 0 ? 1 : 0, this.k > 0 ? 0.25 : 0.05, dt); if (G.uWet.value < 0.005) G.uWet.value = 0
    const on = this.rain > 0.02; this.im.visible = on; if (on) { const L = clamp(D * 2.3, 6, 34); this.u.uCam.value.copy(cam); this.u.uB.value.set(L, L * 0.7, this.rain, 0.0034 * L * 0.42); for (let i = 0; i < 3; i++) if (Math.random() < this.rain * dt * 60) { const q = Math.random() * 6.28, r = D * (0.5 + Math.random() * 1.6), x = cam.x + Math.sin(q) * r, z = cam.z + Math.cos(q) * r, y = Math.max(0, ground(x, z)), s = D * 0.012; this.fx.p(x, y + s, z, { s, gs: s * 9, life: 0.22, a: 0.45, vy: s * 6, c: [0.62, 0.68, 0.70], g: 9 }) } }
    if (this.bt > 0) { this.bt -= dt; lightning.value.z = (this.bolt.material as THREE.MeshBasicMaterial).opacity = clamp(this.bt * 6) * (Math.sin(this.bt * 90) > -0.3 ? 1 : 0.25); if (this.bt <= 0) this.bolt.visible = false }
    if (this.thunder && (this.next -= dt) <= 0) { this.next = 7 + Math.random() * 9; this.strike(cam) }
    const w = this.rain > 0.12 ? 'amb_rain' : ''; if (w !== this.amb) { this.amb = w; audio.loop('rain', w || null, 0.75, 3) }
  }
}
