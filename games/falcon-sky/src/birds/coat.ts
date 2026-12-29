import { asset } from '../core/asset'
import * as THREE from 'three'
import type { BirdSpec } from './bird'
import type { BirdKind } from './species'
import { loadPack, setup } from '../core/ktx'

/** 九種鳥的羽毛圖集：離線畫好壓縮（tools/make_ktx2.mjs），不在手機上現場畫 */
const ORDER: BirdKind[] = ['falcon', 'gull', 'pigeon', 'duck', 'snipe', 'starling', 'juvenile', 'eagle', 'crow'], tex = new Map<BirdKind, THREE.Texture>()
let more: Promise<void> | null = null
export function wearCoats(K: BirdKind[], L: THREE.Texture[], uploaded = false) {
  K.forEach((k, i) => {
    const t = L[i]
    if (!uploaded) { setup(t, 4); t.colorSpace = THREE.SRGBColorSpace }
    tex.set(k, t)
  })
}
/** 等某一種鳥的羽毛備好；首頁和第一章用不到的六種，第一次有人要的時候才載 */
let nest: Promise<void> | null = null
export async function painted(k: BirdKind) {
  if (tex.has(k)) return
  if (import.meta.env.PROD && k === 'juvenile') {
    await (nest ??= loadPack('./tex/nest.bin').then(([bird,...down]) => {
      wearCoats(['juvenile'], [bird])
      nestTex.push(...down.map(t => { setup(t,4,true); t.colorSpace = THREE.SRGBColorSpace; return t }))
    }).catch(() => {
      // 羽色缺檔仍有可辨識的鳥、絨羽和蛋，不擋下一關。
      tex.set('juvenile',tex.get('falcon')!.clone())
      for (const n of [225,245]) {
        const t = setup(new THREE.DataTexture(new Uint8Array([n,n,n,255]),1,1), 1,true)
        t.colorSpace = THREE.SRGBColorSpace
        nestTex.push(t)
      }
    }))
  } else await (more ??= loadPack('./tex/more.bin').then(L => {
    if (import.meta.env.PROD) wearCoats(['duck','snipe','starling','eagle','crow'],L)
    else {
      wearCoats(ORDER.slice(3),L)
      nestTex.push(...L.slice(6).map(t => { setup(t,4,true); t.colorSpace = THREE.SRGBColorSpace; return t }))
    }
  }).catch(e => {
    if (!import.meta.env.PROD) { more = null; throw e }
    for (const id of ORDER.slice(3)) if (id !== 'juvenile') tex.set(id,tex.get(id === 'eagle' ? 'falcon' : 'pigeon')!.clone())
  }))
}
/** 絨羽、蛋殼（和不常用的羽毛同一包） */ export const nestTex: THREE.Texture[] = []
export const coat = (sp: BirdSpec) => tex.get(sp.kind!)!
/** 收藏頁和巢邊的羽毛圖：每種鳥六根，一排排好 */
let atlas: ImageBitmap | null = null, ready: Promise<boolean> | null = null
export function feathersReady() { return ready ??= asset('./tex/feathers.webp').then(b => createImageBitmap(new Blob([b]))).then(b => { atlas = b; return true }).catch(() => { ready = null; return false }) }   // 在背景先解壓好並留著；用 <img> 的話，第一次畫的那一格要停下來解壓一百毫秒
export function featherImage(kind: BirdKind, cell: number): HTMLCanvasElement {
  const c = document.createElement('canvas'), x = (ORDER.indexOf(kind) * 6 + cell) * 64; c.width = 64; c.height = 512
  const go = () => c.getContext('2d')!.drawImage(atlas!, x, 0, 64, 512, 0, 0, 64, 512); if (atlas) go(); else void feathersReady().then(() => { if (atlas) go() }); return c
}
