// 模型檢視（開發用）：?view=ama,agong 或 truck / hands / street
import * as THREE from 'three'
import { makeEnv } from './render/env.ts'
import { mat, PL, W } from './render/mats.ts'
import { Person, type Who } from './render/people.ts'
import { Truck, car } from './render/truck.ts'
import { ViewModel, type Pose } from './render/viewmodel.ts'
export async function viewer(q: URLSearchParams) {
  const r = new THREE.WebGLRenderer({ canvas: document.querySelector('#gl') as HTMLCanvasElement, antialias: true }); r.setPixelRatio(1.5); r.setSize(innerWidth, innerHeight); r.toneMapping = THREE.ACESFilmicToneMapping; makeEnv(r)
  W.uIn.value = 0; W.uAmbO.value.set(0.5, 0.52, 0.56); PL.uPL.value[0].set(4, 6, 6, 0.02); PL.uPC.value[0].setRGB(2, 1.9, 1.8)
  const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.05, 200), v = q.get('view')!; s.background = new THREE.Color(0x3a3f46); const sun = new THREE.DirectionalLight(0xfff4e4, 2.2); sun.position.set(3, 5, 4); s.add(sun)
  const names = v.split(','), yaw = +(q.get('yaw') ?? 0)
  if (v === 'truck' || v === 'ladder' || v === 'rescue') { const t = new Truck(v === 'truck' ? 'pump' : v, q.has('up')); s.add(t.g); const c = car('paintS'), d = car('paintB', 1); c.position.set(-1, 0, 5); d.position.set(5, 0, 5.6); s.add(c, d); const a = yaw || 0.7; cam.position.set(Math.sin(a) * +(q.get('d') ?? 15), +(q.get('y') ?? 4), Math.cos(a) * +(q.get('d') ?? 15)); cam.lookAt(0, q.has('up') ? 4 : 1.6, 0) }
  else if (v === 'hands') { const vm = new ViewModel(); await vm.ready; const pose = (q.get('pose') ?? 'hose') as Pose; vm.swing = +(q.get('sw') ?? 0); for (let i = 0; i < 60; i++) { vm.swing = +(q.get('sw') ?? 0); vm.update(0.05, { pose, flow: 0, fog: false, vx: 0, bob: 0, look: [0, 0], size: +(q.get('size') ?? 1), breath: 0, low: 0 }) } cam.fov = 66; cam.updateProjectionMatrix(); cam.add(vm.root); s.add(cam); const l = new THREE.SpotLight(0xfff0dc, 8, 9, 0.9, 0.9, 1.4); l.position.set(0.1, 0.18, 0.1); l.target.position.set(0, -0.1, -5); cam.add(l, l.target); if (yaw) { cam.remove(vm.root); s.add(vm.root); cam.position.set(Math.sin(yaw) * 1.4, 0.1, -0.5 + Math.cos(yaw) * 1.4); cam.lookAt(0, -0.2, -0.5) } }
  else { const w = 1.35; await Promise.all(names.map(async (n, i) => { const p = new Person(n as Who); await p.ready; p.g.position.x = (i - (names.length - 1) / 2) * w; p.g.rotation.y = yaw; s.add(p.g) })); cam.position.set(0, 0.95, 2.4 + names.length * 0.95); cam.lookAt(0, 0.6, 0) }
  void mat; const loop = (t: number) => { W.uTime.value = t / 1000; r.render(s, cam); requestAnimationFrame(loop) }; loop(0)
}
