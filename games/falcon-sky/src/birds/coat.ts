import * as THREE from 'three'
import type { BirdSpec } from './bird'
import Painter from './paint.worker?worker&inline'
import { paint } from './plumage'
import { spec, type BirdKind } from './species'

const done = new Map<BirdKind, Uint8Array<ArrayBuffer>>(), tex = new Map<BirdKind, THREE.DataTexture>()
const wait = new Map<BirdKind, Promise<void>>()
/** 開場一開始就把九種鳥的羽毛丟給兩條背景執行緒畫，跟下載地形和貼圖同時進行；背景跑不起來就在需要時才畫 */
export function prepaint() {
  for (const L of ['falcon gull duck snipe starling pigeon', 'juvenile eagle crow'].map(s => s.split(' ')) as BirdKind[][]) {
    const go = new Map<BirdKind, () => void>(); for (const k of L) wait.set(k, new Promise(ok => go.set(k, ok)))
    let w: Worker | null = null; const end = () => { w?.terminate(); clearTimeout(t); for (const f of go.values()) f() }, t = setTimeout(end, 12000)
    try { w = new Painter(); w.onerror = end; w.onmessage = e => { done.set(e.data[0], e.data[1]); go.get(e.data[0])!(); if (L.every(k => done.has(k))) end() }; w.postMessage(L) } catch { end() }
  }
}
/** 等某一種鳥的羽毛畫好 */
export const painted = (k: BirdKind) => wait.get(k) ?? Promise.resolve()
const pixels = (sp: BirdSpec) => { let a = done.get(sp.kind!); if (!a) done.set(sp.kind!, a = paint(sp.plume)); return a }
export function coat(sp: BirdSpec) {
  let t = tex.get(sp.kind!); if (t) return t
  t = new THREE.DataTexture(pixels(sp), sp.plume.size, sp.plume.size); t.flipY = false
  t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8; t.needsUpdate = true
  tex.set(sp.kind!, t); return t
}
/** 把某種鳥的一根羽毛從貼圖取出來，畫成圖片（收藏頁用） */
export function featherImage(kind: BirdKind, cell: number): HTMLCanvasElement {
  const sp = spec(kind), S = sp.plume.size, d = pixels(sp), w = S / 8, c = document.createElement('canvas'); c.width = w; c.height = S; const x = c.getContext('2d')!, im = x.createImageData(w, S)
  for (let j = 0; j < S; j++) for (let i = 0; i < w; i++) { const a = ((S - 1 - j) * S + cell * w + i) * 4, b = (j * w + i) * 4; for (let k = 0; k < 4; k++) im.data[b + k] = d[a + k] }
  x.putImageData(im, 0, 0); return c
}
