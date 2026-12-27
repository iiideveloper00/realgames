// 開發用：看單一模型。?m=rex_adult&view=side|front|34|head|top&mode=stand|walk|run|roar|bite&t=秒&S=1
import * as THREE from 'three'
import { loadDino, DinoMesh } from './dino/model'
import { Rig, BIPED, QUAD } from './dino/rig'
import { Swim } from './dino/swim'
import { G } from './core/g'
import { ktxInit } from './core/ktx'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
const q = new URLSearchParams(location.search), r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); ktxInit(r); document.body.append(r.domElement)
r.setSize(innerWidth, innerHeight); r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.toneMappingExposure = 1.0
const sc = new THREE.Scene(); sc.background = new THREE.Color(0x8f9aa0); sc.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.55
G.uFogP.value.x = 0
const sun = new THREE.DirectionalLight(0xffe6c0, 3.2); sun.position.set(6, 12, 7); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, far: 40 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -5e-4; sun.shadow.normalBias = 0.03; sc.add(sun)
const fl = new THREE.Mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x6b6154, roughness: 1 })); fl.receiveShadow = true; sc.add(fl)
const grid = new THREE.GridHelper(200, 200, 0x444444, 0x5a5248); grid.position.y = 0.004; sc.add(grid)
const name = q.get('m') ?? 'rex_adult', a = await loadDino(name), d = new DinoMesh(a); sc.add(d)
const S = +(q.get('S') ?? 1), sea = name === 'mosa' || name === 'croc', swim = sea ? new Swim(d, S) : null; if (swim) { swim.y = 2.6; fl.visible = false }
const quad = !!a.bones.find((b) => b.n === 'wrist.L'), rig = sea ? null as unknown as Rig : new Rig(d, quad ? QUAD : BIPED, S, () => 0)
if (q.get('lod')) d.setLod(+q.get('lod')!)
const mode = q.get('mode') ?? 'stand', T = +(q.get('t') ?? 0), hip = sea ? 3 : a.meta.hip * S, spd = mode === 'walk' ? Math.sqrt(9.81 * hip) * 0.45 : mode === 'run' ? Math.sqrt(9.81 * hip) * 1.25 : 0
let slip = 0; const step = (dt: number) => { if (swim) { swim.speed = mode === 'run' ? 9 : 3; swim.jaw = mode === 'bite' ? 1.6 : mode === 'open' ? 1 : 0; if (mode === 'turn') swim.yaw += dt * 0.6; swim.update(dt); return } rig.z += spd * dt; const p = rig.pose
  if (mode === 'roar') { p.roar = 1; p.jaw = 1.5; p.tailLift = 1; p.shake = 0.3 } if (mode === 'bite') { p.strike = 1; p.jaw = 1.3 } if (mode === 'crouch') p.crouch = 1; if (mode === 'eat') p.eat = 1; if (mode === 'fall') p.fall = 1; if (mode === 'charge') p.lower = 1; if (mode === 'turn') rig.yaw += dt * 0.8; if (mode === 'open') p.jaw = 1
  const b = rig.legs.map((l) => [l.down, l.cur.x, l.cur.z] as const); rig.update(dt); rig.legs.forEach((l, i) => { if (l.down && b[i][0]) slip = Math.max(slip, Math.hypot(l.cur.x - b[i][1], l.cur.z - b[i][2])) }) }
for (let i = 0; i < Math.max(60, T * 60); i++) { step(1 / 60); if (i < 30) slip = 0 }
const cam = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.01, 300), L = a.meta.len * S, h = hip
const view = q.get('view') ?? 'side', c = sea ? new THREE.Vector3(0, 2.6, 0) : new THREE.Vector3(rig.x, h * 0.85, rig.z - L * 0.07), dist = L * 1.35
d.updateMatrixWorld(true); const hd = (swim ?? rig).mouth(new THREE.Vector3())
const V: Record<string, () => void> = {
  side: () => { cam.position.set(c.x + dist, h * 1.0, c.z); cam.lookAt(c) }, front: () => { cam.position.set(c.x, h * 1.1, c.z + dist * 1.1); cam.lookAt(c) }, back: () => { cam.position.set(c.x + dist * 0.5, h * 1.5, c.z - dist * 0.95); cam.lookAt(c) },
  q: () => { cam.position.set(c.x + dist * 0.62, h * 1.25, c.z + dist * 0.85); cam.lookAt(c.x, h * 0.85, c.z + L * 0.08) }, top: () => { cam.position.set(c.x + 0.01, L * 1.8, c.z); cam.lookAt(c) },
  head: () => { cam.position.set(hd.x + L * 0.19, hd.y + L * 0.035, hd.z + L * 0.10); cam.lookAt(hd.x, hd.y + L * 0.012, hd.z - L * 0.06) }, face: () => { cam.position.set(hd.x + L * 0.07, hd.y + L * 0.02, hd.z + L * 0.22); cam.lookAt(hd.x, hd.y, hd.z - L * 0.05) },
}
V[view](); r.render(sc, cam)
;(window as any).__done = { slip, tris: a.tris, calls: r.info.render.calls }
if (q.get('live')) { let l = performance.now(); r.setAnimationLoop((t) => { const dt = Math.min(0.05, (t - l) / 1000); l = t; step(dt); c.set(rig.x, h * 0.85, rig.z - L * 0.07); V[view](); r.render(sc, cam) }) }
