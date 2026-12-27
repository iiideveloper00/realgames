// 開發用：看鳥的模型與姿勢。 viewer.html?k=falcon
import * as THREE from 'three'
import { G, MOODS, applyMood, installAtmos, skyLight } from '../world/atmos'
import { makeNoiseTex, makeSky } from '../world/skysea'
import { spec } from '../birds/species'
import { Bird } from '../birds/bird'
import { Chick, chickKit, eggs } from '../world/chick'
import { run } from '../core/slice'
import { down, egg } from './bake'
installAtmos(); applyMood(MOODS.day)
const W = innerWidth, H = innerHeight, r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H); document.body.append(r.domElement)
r.toneMapping = THREE.AgXToneMapping; r.toneMappingExposure = 1.25; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap
G.tNoise.value = makeNoiseTex(); const one = new THREE.DataTexture(new Uint8Array([255, 255, 255, 128]), 1, 1); one.needsUpdate = true; G.tAux.value = one
const s = new THREE.Scene(); s.fog = new THREE.Fog(0) as any; const sky = makeSky(); s.add(sky)
skyLight()
const sun = new THREE.DirectionalLight(0xffffff, 1); sun.color.copy(G.uSunCol.value); sun.position.copy(G.uSunDir.value).multiplyScalar(3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = c.bottom = -1.2; c.right = c.top = 1.2; c.near = .1; c.far = 8; sun.shadow.bias = -.0006; sun.shadow.normalBias = .004; s.add(sun)
const cam = new THREE.PerspectiveCamera(32, W / H, .02, 50)
const q = new URLSearchParams(location.search), b = new Bird(spec((q.get('k') === 'chick' ? 'falcon' : q.get('k') ?? 'falcon') as any)); if (q.get('k') !== 'chick') s.add(b.mesh); b.mesh.receiveShadow = true
;(window as any).__v = {
  b, cam, tris: b.tris,
  shot(p: any, az = 35, el = 25, d = 1.6, tx = 0, ty = 0, tz = 0) {
    Object.assign(b.pose, p); b.apply(0); const k = b.sp.scale, a = az * Math.PI / 180, e = el * Math.PI / 180
    cam.position.set(tx + Math.sin(a) * Math.cos(e) * d * k, ty + Math.sin(e) * d * k, tz + Math.cos(a) * Math.cos(e) * d * k); cam.lookAt(tx, ty, tz); r.render(s, cam)
  },
}
;(window as any).__v.shot({}, 35, 25, 1.7)
if (q.get('k') === 'chick') {
  const px = (v: any) => { const t = new THREE.DataTexture(new Uint8Array(v.data), v.width, v.height); t.flipY = true; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t }, kit = run(chickKit(px(down()))), C = [0, 1, 2].map(i => { const c = new Chick(kit); c.g.position.set((i - 1) * .16, 0, 0); s.add(c.g); return c }), e = run(eggs(px(egg()))); e.position.set(0, 0, .16); s.add(e); const v = (window as any).__v; v.c = C; v.tris = (kit.body.index!.count + kit.head.index!.count + kit.jaw.index!.count) / 3
  const f = new THREE.Mesh(new THREE.CircleGeometry(.6, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x6b5b43, roughness: 1 })); f.receiveShadow = true; s.add(f)
  C[0].pose(.3, .1, 0, 0, .2, 0); C[1].pose(0, 0, .1, 1, 1, 0); C[2].pose(-.5, -.15, -.1, 0, 0, 0)
  v.look = (az: number, el: number, d: number, tx = 0, ty = .09, tz = 0) => { const a = az * Math.PI / 180, k = el * Math.PI / 180; cam.position.set(tx + Math.sin(a) * Math.cos(k) * d, ty + Math.sin(k) * d, tz + Math.cos(a) * Math.cos(k) * d); cam.lookAt(tx, ty, tz); r.render(s, cam) }
}
