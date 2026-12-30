import * as THREE from 'three'
import { ktx,ktxInit } from './core/ktx'
import { maps } from './render/scan'
import { G } from './core/g'
import { loadBeast, Herd } from './ele/asset'
import { Elephant } from './ele/elephant'
import { Quad } from './ele/quad'
/** 單獨看一頭象：?m=adult&view=side&act=idle&v=0（速度）&t=3（模擬幾秒後定格）&look=x,y,z&at=x,y,z */
const Q = new URLSearchParams(location.search), q = (k: string, d: string) => Q.get(k) ?? d, V3 = (s: string) => new THREE.Vector3(...s.split(',').map(Number) as [number, number, number])
const c = document.getElementById('c') as HTMLCanvasElement, r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(innerWidth, innerHeight, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.95; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap
const s = new THREE.Scene(); s.background = new THREE.Color(0.62, 0.60, 0.55); const cam = new THREE.PerspectiveCamera(+q('fov', '32'), innerWidth / innerHeight, 0.02, 400)
const S = +q('s', '1'), sun = new THREE.DirectionalLight(0xffe2ba, 4.2); G.uSunDir.value.copy(V3(q('sun', '0.6,0.62,0.5'))).normalize(); sun.position.copy(G.uSunDir.value).multiplyScalar(12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 30 }); sun.shadow.radius = 1.5; sun.shadow.normalBias = 0.02; s.add(sun, sun.target)
G.uFogP.value.set(0.0005, 0.03, 0, 0.9); G.uAmb.value.forEach((v, i) => v.set(...([[.42, .44, .48], [.42, .44, .48], [.55, .62, .75], [.30, .235, .165], [.42, .44, .48], [.42, .44, .48]] as [number, number, number][])[i]))
const g = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x9a7b55, roughness: 1 })); g.receiveShadow = true; s.add(g)
ktxInit(r)
const a = await loadBeast(q('m', 'adult'), 2048, q('webp', '1') === '1'), det = await ktx('tex/hide.ktx2',false).catch(() => null); if (det) { maps.tDet.value=det; det.wrapS = det.wrapT = THREE.RepeatWrapping; det.anisotropy = 4 }
const n = +q('n', '1'), H = new Herd(a, 16, det), E: Elephant[] = []; s.add(H.group)
for (let i = 0; i < n; i++) { const m = q('m', 'adult'), e = ['lion', 'zebra', 'impala'].includes(m) ? Object.assign(new Quad(a.skel, () => 0, m === 'lion'), { trunk: {} }) as unknown as Elephant : new Elephant(a.skel, S, () => 0, +q('skill', '1')); e.place(i * 3, 0, 0); E.push(e) }
const v = +q('v', '0') * S, turn = +q('turn', '0'), T = +q('t', '1.5'), act = q('act', 'idle'), hz = 60
const step = (dt: number) => { for (const e of E) { e.yaw += turn * dt; e.x += Math.sin(e.yaw) * v * dt; e.z += Math.cos(e.yaw) * v * dt; e.alert = +q('alert', '0'); e.lie = +q('lie', '0'); e.rock = +q('rock', '0'); e.shut = +q('shut', '0'); e.lookPitch = +q('hp', '0'); e.trunk.act = act as never; if (Q.has('qa')) (e as unknown as Quad).act = q('qa', '') as never; if (act === 'reach') { const p = V3(q('to', '0,0.1,3')); e.trunk.target = [p.x, p.y, p.z] } e.jaw = +q('jaw', '0'); e.update(dt) } }
const draw = () => { H.begin(); for(const e of E){
  const lod=+q('lod','0')
  if(e instanceof Elephant)H.elephant(e,lod,0)
  else{
    const animal=e as Quad,off=H.add(lod)
    animal.write(H.data,off);H.pack(off/H.stride,animal.p.g,animal.x,animal.y,animal.z,animal.yaw,animal.S)
  }
} H.end(); const e = E[0], o = V3(q('at', '0,1.4,0.3')).multiplyScalar(S), f = V3(q('look', '6.5,1.6,1.2')).multiplyScalar(S), yw = q('follow', '1') === '1' ? e.yaw : 0; o.applyAxisAngle(new THREE.Vector3(0, 1, 0), yw); f.applyAxisAngle(new THREE.Vector3(0, 1, 0), yw); const b = new THREE.Vector3(e.x, 0, e.z); cam.position.copy(b).add(f); cam.lookAt(o.add(b)); sun.position.copy(G.uSunDir.value).multiplyScalar(12).add(b); sun.target.position.copy(b); r.render(s, cam) }
for (let i = 0; i < T * hz; i++) step(1 / hz)
if (Q.has('strip')) { /* 連續 8 格步態 */ const N = 8, w = innerWidth / 4, h = innerHeight / 2; r.setScissorTest(true); r.autoClear = false; r.clear(); const v0 = +q('v', '1') * S; void v0; for (let k = 0; k < N; k++) { cam.aspect = w / h; cam.updateProjectionMatrix(); r.setViewport((k % 4) * w, (1 - (k >> 2)) * h, w, h); r.setScissor((k % 4) * w, (1 - (k >> 2)) * h, w, h); draw(); for (let i = 0; i < +q('gap', '9'); i++) step(1 / hz) } } else
draw(); Object.assign(window, { V: { E, step, draw, H, r, ready: true } }); document.title = 'ready'
