// 模型檢視：?view=wolf&v=1.2&cam=side&coat=alpha&pose=howl
import * as THREE from 'three'
import { loadSpecies } from './animal/species'
import { Animal, balanceFur } from './animal/animal'
import { Sky } from './render/sky'
import { U, patch, hookCasters } from './render/shared'
import { hyp } from './core/num'
export async function viewer(q: URLSearchParams) {
  const canvas = document.getElementById('c') as HTMLCanvasElement; const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: !!q.get('strip') }); r.setPixelRatio(1); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene(); hookCasters(r, scene); const cam = new THREE.PerspectiveCamera(30, 1, .05, 2000); const sky = new Sky(r, scene); sky.setShadow(2048, 6); sky.set(q.get('tod') || 'morning')
  const g = new THREE.Mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), patch(new THREE.MeshLambertMaterial({ color: 0xdfe6f0 }), { key: 'flat' })); g.receiveShadow = true; scene.add(g)
  const names = (q.get('view') || 'wolf').split(','); await Promise.all(names.map(loadSpecies))
  const coat = (q.get('coat') || '').split(','); const list = names.map((n, i) => new Animal(scene, n, coat[i] || (n === 'wolf' ? 'alpha' : n === 'stag' ? 'deer' : n), +(q.get('s')?.split(',')[i] || 1)))
  const v = +(q.get('v') || 0), pose = q.get('pose'); const ground = () => 0
  list.forEach((a, i) => { a.rig.place((i - (list.length - 1) / 2) * 2.2, 0, 0, ground); a.rig.speed = v; const ps = q.get('poses')?.split(',')[i] || pose; if (ps && ps !== 'none') { (a.rig.want as any)[ps] = 1; if (ps === 'air') a.rig.airY = .5 }; if (q.get('jaw')) a.rig.jaw = +q.get('jaw')!; a.rig.tailUp = +(q.get('tail') || 0); if (q.get('air')) a.rig.airY = .5 })
  const resize = () => { r.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix() }; resize(); addEventListener('resize', resize)
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(); let t = 0
  const step = (dt: number) => {
    t += dt; U.uTime.value = t; for (const a of list) { a.rig.pos.z += a.rig.speed * dt; a.rig.pos.x = a.rig.pos.x }
    const f = list[list.length >> 1].rig.pos, h = list[0].sp.height, D = +(q.get('d') || 3.6) * h / .8, az = +(q.get('az') || 90) * Math.PI / 180, ty = +(q.get('ty') || .55) * h / .8, tz = +(q.get('tz') || 0) * h / .8
    cam.position.set(Math.sin(az) * D, ty + D * +(q.get('el') || .12), f.z + tz + Math.cos(az) * D); cam.lookAt(0, ty, f.z + tz); cam.updateMatrixWorld(); fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse))
    for (const a of list) a.update(dt, ground, cam, fr); balanceFur(); sky.update(dt, f); r.render(scene, cam)
  }
  ;(window as any).__v = { step, list, r, cam, info: r.info }
  if (q.get('strip')) { // 步態連續圖：一個步幅切 n 張，貼成一張表
    const n = +q.get('strip')!, cols = Math.min(4, n), rows = Math.ceil(n / cols), o = document.createElement('canvas'); o.width = innerWidth; o.height = innerHeight; o.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; document.body.append(o)
    const w = Math.floor(innerWidth / cols), h = Math.floor(innerHeight / rows); r.setSize(w * 2, h * 2, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const c = o.getContext('2d')!
    for (let i = 0; i < 240; i++) step(1 / 60)
    const f = list[0].rig.strideFreq(Math.max(v, .3)), T = +(q.get('T') || 0) || 1 / f, sub = 6; let slide = 0; const L = list[0].rig.legs, pv = L.map((l) => l.world.clone())
    for (let i = 0; i < n; i++) { c.drawImage(r.domElement, (i % cols) * w, Math.floor(i / cols) * h, w, h); c.fillStyle = '#000'; c.font = '13px sans-serif'; c.fillText(`${i}/${n} ${list[0].rig.gait}`, (i % cols) * w + 6, Math.floor(i / cols) * h + 16)
      for (let k = 0; k < sub; k++) { const pl = L.map((l) => l.planted); L.forEach((l, j) => pv[j].copy(l.world)); step(T / n / sub); L.forEach((l, j) => { if (pl[j] && l.planted) slide = Math.max(slide, hyp(l.world.x - pv[j].x, l.world.z - pv[j].z)) }) } }
    ;(window as any).__slide = slide
  } else { for (let i = 0; i < 90; i++) step(1 / 30); r.setAnimationLoop(() => step(1 / 60)) }
}
