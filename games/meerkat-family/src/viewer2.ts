// 蛇與蠍子的模型檢視：?crit=cobra|scorpion&views=名稱:方位:距離:高:前後:仰;…&rear=1&hood=1&strike=0&v=速度&flip=1
import * as THREE from 'three'
import { Sky } from './render/sky'
import { U, patch, hookCasters } from './render/shared'
import { Cobra } from './critter/cobra'
import { Scorpion } from './critter/scorpion'
import { Eagle } from './critter/eagle'
import { bugs } from './critter/bugs'
import { put } from './render/land'
export async function viewer2(q: URLSearchParams) {
  const n = (k: string, d = 0) => +(q.get(k) ?? d), r = new THREE.WebGLRenderer({ canvas: document.getElementById('c') as HTMLCanvasElement, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene(); hookCasters(r, scene); const cam = new THREE.PerspectiveCamera(n('fov', 26), 1, .02, 2000), sky = new Sky(r, scene); sky.setShadow(2048, n('sr', 5)); sky.set(q.get('tod') || 'dawn')
  const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), patch(new THREE.MeshLambertMaterial({ color: 0xa8683f }), { key: 'flat' })); g.receiveShadow = true; scene.add(g)
  const cob = q.get('crit') === 'cobra' ? new Cobra(scene, await Cobra.load()) : null, sc = cob ? null : new Scorpion(scene), f = new THREE.Vector3(), v = n('v')
  if (cob) { cob.place(0, 0, 0); cob.want.rear = n('rear'); cob.want.hood = n('hood'); cob.want.strike = n('strike'); cob.speed = v } else { sc!.speed = v; sc!.want.flip = n('flip'); sc!.want.raise = n('raise', 1); sc!.sting = !q.get('cut') }
  if (q.get('crit') === 'bugs') { sc!.root.visible = false; (['grub', 'beetle'] as const).forEach((k, i) => { const m = bugs(scene, k, 2); put(m, i * 1.3 - .65, 0, 0, 1, 1, 1, .5) }) }
  if (q.get('crit') === 'eagle') { sc!.root.visible = false; const e = new Eagle(scene, await new THREE.TextureLoader().loadAsync('tex/eagle.webp').then((t) => { t.colorSpace = THREE.SRGBColorSpace; return t })); e.mesh.scale.setScalar(6); e.mesh.position.y = 3; Object.assign(e.pose, { spread: .7, dihedral: n('beat', .12), fold: n('fold'), legs: n('legs'), bend: .5 }); e.apply(1); (window as any).__tri = e.mesh.geometry.index!.count / 3 }
  const views = (q.get('views') || '側:90:9:.8').split(';').map((s) => s.split(':')), cols = n('cols', 2), w = innerWidth / cols, h = innerHeight / Math.ceil(views.length / cols), o = document.createElement('canvas'); o.width = innerWidth; o.height = innerHeight; o.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; const c = o.getContext('2d')!; r.setSize(w * 2, h * 2, false); cam.aspect = w / h; cam.updateProjectionMatrix(); c.imageSmoothingQuality = 'high'
  for (let i = 0; i < 150; i++) { U.uTime.value += 1 / 60; cob?.update(1 / 60, () => 0); if (sc) { sc.root.position.z += v / 60; sc.update(1 / 60) } } if (sc && q.get('hit')) { sc.strike(); for (let i = 0; i < 9; i++) sc.update(1 / 60) }
  views.forEach((s, i) => { f.copy(cob ? cob.pos : sc!.root.position); const A = +s[1] * Math.PI / 180, D = +s[2], ty = +s[3], tz = +(s[4] || 0), el = +(s[5] || .12); cam.position.set(f.x + Math.sin(A) * D, ty + D * el, f.z + tz + Math.cos(A) * D); cam.lookAt(f.x, ty, f.z + tz); sky.update(1 / 60, f); r.render(scene, cam); c.drawImage(r.domElement, i % cols * w, Math.floor(i / cols) * h, w, h); c.fillStyle = '#fff'; c.font = '13px sans-serif'; c.fillText(s[0], i % cols * w + 6, Math.floor(i / cols) * h + 16) })
  document.body.append(o); (window as any).__v = { slide: 0, info: r.info.render }
}
