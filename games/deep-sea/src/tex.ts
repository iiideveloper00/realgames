// 貼圖：KTX2 檔在背景執行緒轉成手機硬體直接能讀的壓縮格式（ASTC／ETC2），顯示記憶體約原本的四分之一。
// 材質先拿到空的貼圖物件，資料到了再填進去，著色器不用重編
import * as THREE from 'three'
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js'
export type Tex = Record<string, THREE.Texture>
/** 首頁和第一潛就看得到的／其他海域的。排在前面的先載 */
export const EARLY = ['sky', 'sand', 'reef', 'coral', 'fusilier', 'turtleskin', 'shell', 'manta', 'angelfish', 'seafan', 'basalt'], LATE = ['rust', 'sixgill', 'squid', 'chimney', 'spermwhale', 'lanternfish', 'angler', 'whaleshark', 'mola', 'oarfish', 'seal', 'icefish', 'ice', 'wood', 'porcelain', 'glacier', 'dish']
/** 晚載的貼圖哪幾關看得到（99＝每日下潛）；有人按了要等的時候，先載那一關的 */
export const LATE_AT: Record<string, number[]> = { rust: [1], sixgill: [1, 2, 7, 9], squid: [2, 9], chimney: [2, 9], spermwhale: [1, 2, 7, 9], lanternfish: [1, 2, 7, 9], angler: [1, 2, 7, 9], whaleshark: [3, 99], mola: [3, 99], oarfish: [99], seal: [5], icefish: [5], ice: [5], wood: [4, 8], porcelain: [4, 8], glacier: [5], dish: [8] }
/** 讀不到就再試一次，不因為一次斷線整個載入失敗 */
const get = async (u: string) => { for (let i = 0; ; i++) try { const r = await fetch(u); if (!r.ok) throw new Error(u); return r } catch (e) { if (i) throw e; await new Promise((r) => setTimeout(r, 300)) } }
export const bin = async (u: string) => (await get(u)).arrayBuffer()
export class Bank {
  t: Tex = {}; private jobs: Record<string, Promise<void>> = {}; private k2: KTX2Loader; /** 已經解好、等著上傳的 */ private q: THREE.Texture[] = []
  /** 一直讀不到（多半是斷線）時叫一聲，讓等的人知道還在試 */ onBad: () => void = () => {}
  constructor(private r: THREE.WebGLRenderer, aniso: number) {
    this.k2 = this.mk()
    for (const k of [...EARLY, ...LATE]) { const t = new THREE.CompressedTexture([], 1, 1); t.colorSpace = k === 'sky' ? THREE.NoColorSpace : THREE.SRGBColorSpace; if (k !== 'seafan') { t.wrapS = THREE.RepeatWrapping; if (k !== 'sky') t.wrapT = THREE.RepeatWrapping } if (k === 'sky') t.minFilter = THREE.LinearFilter; else { t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = aniso } t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; this.t[k] = t }
  }
  private mk() { return new KTX2Loader().setWorkerLimit(2).detectSupport(this.r) }
  /** 焦散圖是循環捲動的小圖，不壓縮 */
  async caus() { const b = await createImageBitmap(await (await get('tex/caus.webp')).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = new THREE.Texture(b); t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t }
  /** 永遠會有結果：斷線就一直重試到連上；檔案本身壞掉試四次就放棄，那張圖留黑，不擋住整關 */
  load(k: string) { return (this.jobs[k] ??= this.one(k)) }
  private async one(k: string) {
    for (let i = 0, got = false, bad = 0; ; i++, got = false) try { const r = await fetch(`tex/${k}.ktx2`); if (!r.ok) throw new Error(`tex/${k} ${r.status}`); const b = await r.arrayBuffer(); got = true; const s = await new Promise<THREE.CompressedTexture>((ok, no) => { const w = setTimeout(() => no(new Error('KTX2 timeout')), 20000); this.k2.parse(b, (x) => { clearTimeout(w); ok(x as THREE.CompressedTexture) }, (e) => { clearTimeout(w); no(e) }) }), t = this.t[k] as THREE.CompressedTexture; t.image = s.image; t.mipmaps = s.mipmaps; t.format = s.format; t.type = s.type; t.needsUpdate = true; this.q.push(t); return }
    catch (e) { const net = !got && e instanceof TypeError; /* 檔案拿到了才出錯＝轉檔失敗，不是斷線 */ if (!net) { if (++bad > 3) return console.error(e); this.k2 = this.mk() /* 轉檔器自己沒載到時會一直記得失敗，換一個新的 */ } if (i) this.onBad(); await new Promise((r) => setTimeout(r, Math.min(4000, 300 * 2 ** i))) }
  }
  /** 一次只上傳一張，由主迴圈安排；回傳還有沒有 */
  up() { const t = this.q.shift(); if (!t) return false; this.send(t); return this.q.length > 0 }
  /** 指定上傳這一張 */ put(k: string) { const i = this.q.indexOf(this.t[k]); if (i >= 0) this.send(this.q.splice(i, 1)[0]) }
  private send(t: THREE.Texture) { this.r.initTexture(t); (t as THREE.CompressedTexture).mipmaps = [] /* 上傳後主記憶體那份可以丟掉 */ }
  async need(ks: string[]) { await Promise.all(ks.map((k) => this.load(k))) }
  /** 全部載完後把背景執行緒收掉 */
  close() { this.k2.dispose() }
}
