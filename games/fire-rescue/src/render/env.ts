// 小型環境反射：夜晚室內外的灰暗環境＋冷色天光＋橘色火光面。只給金屬、烤漆、玻璃與第一人稱裝備。
import * as THREE from 'three'
import { ENV } from './mats.ts'
let target:THREE.WebGLRenderTarget|undefined
export function makeEnv(r: THREE.WebGLRenderer) {
  target?.dispose();target=undefined
  if(!r.extensions.has('EXT_color_buffer_float')&&!r.extensions.has('EXT_color_buffer_half_float'))return ENV.tex=null
  const s = new THREE.Scene(), B = (c: number, k: number, x: number, y: number, z: number, w: number, h: number, d: number) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); s.add(m) }
  B(0x1a1e26, 1, 0, 0, 0, 20, 12, 20); B(0x9fb4d8, 2.2, 0, 5.6, 0, 9, 0.1, 3); B(0xff7a22, 7, 7, 0.5, -7, 3, 4, 0.2); B(0xffa050, 3, -8, 1.5, 4, 0.2, 2, 4); B(0xdfe8ff, 3, -4, 3, -9, 1, 3, 0.1); B(0x0c0c0e, 1, 0, -5.8, 0, 20, 0.1, 20)
  const g = new THREE.PMREMGenerator(r)
  try {
    target=g.fromScene(s,.03)
    return ENV.tex=target.texture
  } finally {
    g.dispose()
    for(const o of s.children as THREE.Mesh<THREE.BoxGeometry,THREE.MeshBasicMaterial>[]){
      o.geometry.dispose();o.material.dispose()
    }
  }
}
