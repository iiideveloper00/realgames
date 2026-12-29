// 模型檢視（只在開發與 lab 建置）：?view=meerkat,kit&pose=stand&v=1&az=90&d=3&ty=.5&strip=8
import * as THREE from 'three'
import { Herd, FUR_Q, type Kind } from './animal/herd'
import { Sky } from './render/sky'
import { U, patch, hookCasters } from './render/shared'
import { hyp } from './core/num'
import type { Look } from './animal/fur'
const LOOKS: Look[] = [{ notch: -1 }, { tail: .8, scar: 1, tint: [.92, .86, .82] }, { pale: 1, tint: [1.08, 1.04, .98] }, { mask: 1.4, tint: [.9, .92, .98] }]
export async function viewer(q: URLSearchParams) {
  if (q.get('crit')) return (await import('./viewer2')).viewer2(q)
  const canvas = document.getElementById('c') as HTMLCanvasElement, r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene(); hookCasters(r, scene); const cam = new THREE.PerspectiveCamera(+(q.get('fov') || 26), 1, .03, 2000), sky = new Sky(r, scene); sky.setShadow(2048, 5); sky.set(q.get('tod') || 'dawn')
  const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), patch(new THREE.MeshLambertMaterial({ color: 0xa8683f }), { key: 'flat' })); g.receiveShadow = true; scene.add(g)
  if (q.has('tri')) Object.defineProperty(FUR_Q, 'tri', { get: () => +q.get('tri')!, set() {} })   // 模擬遊戲裡大家分預算、毛殼變少
  const herd = new Herd(r, scene, await Herd.load(r)), kinds = (q.get('view') || 'meerkat').split(',') as Kind[], poses = (q.get('pose') || '').split(','), v = +(q.get('v') || 0), n = kinds.length, gap = +(q.get('gap') || 1.3), ground = () => 0; FUR_Q.shells = [18, 9, 4]; FUR_Q.tri = 4e5; FUR_Q.cover = 6
  const list = kinds.map((k, i) => { const m = herd.add(k, LOOKS[+(q.get('look')?.split(',')[i] ?? i) % 4], k === 'kit' ? .5 : 1); m.rig.place((i - (n - 1) / 2) * gap, 0, +(q.get('yaw') || 0) * Math.PI / 180, ground); m.rig.speed = v; m.hero = !i; for (const p of (poses[i] ?? poses[0] ?? '').split('+')) if (p && p !== 'none') (m.rig.want as any)[p] = 1; m.rig.tailUp = +(q.get('tail') || 0); m.rig.jaw = +(q.get('jaw') || 0); if (q.get('still')) { m.rig.lookW = 1; m.rig.look.set(m.rig.pos.x, 1, 50) } herd.relook(m); return m })
  const cv = r.domElement, size = (w: number, h: number) => { r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); FUR_Q.tanH = Math.tan(cam.fov * Math.PI / 360); FUR_Q.asp = cam.aspect; FUR_Q.pxm = h / (2 * FUR_Q.tanH) }; size(innerWidth, innerHeight)
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), f = new THREE.Vector3(); let t = 0, D = +(q.get('d') || 5), az = +(q.get('az') || 90), ty = +(q.get('ty') || .45), tz = +(q.get('tz') || 0), el = +(q.get('el') || .12)
  const step = (dt: number) => { t += dt; U.uTime.value = t; for (const a of list) a.rig.pos.z += a.rig.speed * dt; f.copy(list[n >> 1].rig.pos); if (n > 1) f.x = 0; const A = az * Math.PI / 180; cam.position.set(f.x + Math.sin(A) * D, ty + D * el, f.z + tz + Math.cos(A) * D); cam.lookAt(f.x, ty, f.z + tz); cam.updateMatrixWorld(); fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); herd.update(dt, ground, cam, fr); sky.update(dt, f); r.render(scene, cam) }
  for (let i = 0; i < 90; i++) step(1 / 30)
  // 一張總表：views=名稱:方位:距離:高:前後:仰;… 一次拍完很多角度；strip=n 把一個步幅切成 n 張
  const views = q.get('views')?.split(';').map((s) => s.split(':')), strip = +(q.get('strip') || 0), N = views?.length || strip; let slide = 0
  if (N) {
    const cols = +(q.get('cols') || Math.min(4, N)), rows = Math.ceil(N / cols), o = document.createElement('canvas'); o.width = innerWidth; o.height = innerHeight; o.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; const w = Math.floor(innerWidth / cols), h = Math.floor(innerHeight / rows), c = o.getContext('2d')!; size(w * 2, h * 2); c.imageSmoothingQuality = 'high'; const L = list[0].rig.legs, pv = L.map((l) => l.world.clone())
    if (strip) for (let i = 0; i < 150; i++) step(1 / 60); const T = +(q.get('T') || 0) || 1 / list[0].rig.strideFreq(Math.max(v, .3))
    for (let i = 0; i < N; i++) { if (views) { const s = views[i]; az = +s[1]; D = +s[2]; ty = +s[3]; tz = +(s[4] || 0); el = +(s[5] || .08); step(1 / 60) } else step(0); c.drawImage(cv, (i % cols) * w, Math.floor(i / cols) * h, w, h); c.fillStyle = '#fff'; c.font = '13px sans-serif'; c.fillText(views ? views[i][0] : `${i} ${list[0].rig.gait}`, (i % cols) * w + 6, Math.floor(i / cols) * h + 16)
      if (strip) for (let k = 0; k < 6; k++) { const pl = L.map((l) => l.planted); L.forEach((l, j) => pv[j].copy(l.world)); step(T / N / 6); L.forEach((l, j) => { if (pl[j] && l.planted) slide = Math.max(slide, hyp(l.world.x - pv[j].x, l.world.z - pv[j].z)) }) } }
    document.body.append(o)
  } else if (!q.get('hold')) r.setAnimationLoop(() => step(1 / 60))
  ;(window as any).__v = { slide, stats: herd.stats(), info: r.info.render }
}
