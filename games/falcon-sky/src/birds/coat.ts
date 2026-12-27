import * as THREE from 'three'
import type { BirdSpec } from './bird'
import type { BirdKind } from './species'
import { loadPack, setup } from '../core/ktx'

/** 九種鳥的羽毛圖集：離線畫好壓縮（tools/make_ktx2.mjs），不在手機上現場畫 */
const ORDER: BirdKind[] = ['falcon', 'gull', 'pigeon', 'duck', 'snipe', 'starling', 'juvenile', 'eagle', 'crow'], tex = new Map<BirdKind, THREE.Texture>()
let more: Promise<void> | null = null
export function wearCoats(K: BirdKind[], L: THREE.Texture[]) { K.forEach((k, i) => { const t = setup(L[i], 4); t.colorSpace = THREE.SRGBColorSpace; tex.set(k, t) }) }
/** 等某一種鳥的羽毛備好；首頁和第一章用不到的六種，第一次有人要的時候才載 */
export async function painted(k: BirdKind) { if (!tex.has(k)) await (more ??= loadPack('./tex/more.bin').then(L => { wearCoats(ORDER.slice(3), L); nestTex.push(...L.slice(6).map(t => { const q = setup(t, 4, true); q.colorSpace = THREE.SRGBColorSpace; return q })) }).catch(e => { more = null; throw e })) }
/** 絨羽、蛋殼（和不常用的羽毛同一包） */ export const nestTex: THREE.Texture[] = []
export const coat = (sp: BirdSpec) => tex.get(sp.kind!)!
/** 收藏頁和巢邊的羽毛圖：每種鳥六根，一排排好 */
let atlas: ImageBitmap | null = null, ready: Promise<void> | null = null
export function feathersReady() { return ready ??= fetch('./tex/feathers.webp').then(r => r.blob()).then(b => createImageBitmap(b)).then(b => { atlas = b }).catch(() => { ready = null }) }   // 在背景先解壓好並留著；用 <img> 的話，第一次畫的那一格要停下來解壓一百毫秒
export function featherImage(kind: BirdKind, cell: number): HTMLCanvasElement {
  const c = document.createElement('canvas'), x = (ORDER.indexOf(kind) * 6 + cell) * 64; c.width = 64; c.height = 512
  const go = () => c.getContext('2d')!.drawImage(atlas!, x, 0, 64, 512, 0, 0, 64, 512); if (atlas) go(); else void feathersReady().then(() => { if (atlas) go() }); return c
}
