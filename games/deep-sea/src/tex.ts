// 貼圖：KTX2 檔在背景執行緒轉成手機硬體直接能讀的壓縮格式（ASTC／ETC2），顯示記憶體約原本的四分之一。
// 材質先拿到空的貼圖物件，資料到了再填進去，著色器不用重編
import { preview, smallMips } from './mips'
import * as THREE from 'three'
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js'
export type Tex = Record<string, THREE.Texture>
/** 首頁和第一潛就看得到的／其他海域的。排在前面的先載 */
export const EARLY = ['sky', 'sand', 'reef', 'coral', 'fusilier', 'turtleskin', 'shell', 'manta', 'angelfish', 'seafan', 'basalt'], LATE = ['sixgill', 'rust', 'squid', 'chimney', 'spermwhale', 'lanternfish', 'angler', 'whaleshark', 'mola', 'oarfish', 'seal', 'icefish', 'ice', 'wood', 'porcelain', 'glacier', 'dish']
/** 晚載的貼圖哪幾關看得到（99＝每日下潛）；有人按了要等的時候，先載那一關的 */
export const LATE_AT: Record<string, number[]> = { sixgill: [1, 2, 7, 9, 16], rust: [1, 13], squid: [2, 9, 18], chimney: [2, 9], spermwhale: [1, 2, 7, 9, 18], lanternfish: [1, 2, 7, 9], angler: [1, 2, 7, 9], whaleshark: [3, 17, 99], mola: [3, 99], oarfish: [99], seal: [5], icefish: [5], ice: [5], wood: [4, 8], porcelain: [4, 8], glacier: [5], dish: [8] }
/** 讀不到就再試一次，不因為一次斷線整個載入失敗 */
export async function bin(u:string) {
  for(let i=0;;i++){
    const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),12000)
    try {
      const r=await fetch(u,{signal:ctrl.signal})
      if(!r.ok)throw Error(u)
      return await r.arrayBuffer()
    } catch(e){
      if(i>=2)throw e
      await new Promise(r=>setTimeout(r,300*(i+1)))
    } finally {clearTimeout(timer)}
  }
}
export class Bank {
  t: Tex = {}; private jobs: Record<string, Promise<boolean>> = {}; private k2?: KTX2Loader; /** 已經解好、等著上傳的 */ private q: THREE.Texture[] = []
  /** 一直讀不到（多半是斷線）時叫一聲，讓等的人知道還在試 */ onBad: () => void = () => {}
  constructor(private r: THREE.WebGLRenderer, aniso: number) {
    addEventListener('online', () => this.retry())
    for (const k of [...EARLY, ...LATE]) { const t = new THREE.CompressedTexture([], 1, 1); t.colorSpace = k === 'sky' ? THREE.NoColorSpace : THREE.SRGBColorSpace; if (k !== 'seafan') { t.wrapS = THREE.RepeatWrapping; if (k !== 'sky') t.wrapT = THREE.RepeatWrapping } if (k === 'sky') t.minFilter = THREE.LinearFilter; else { t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = aniso } t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; this.t[k] = t
      if (k === 'sixgill') this.placeholder(k)
    }
  }
  private placeholder(k: string) {
    const t = this.t[k] as THREE.CompressedTexture
    ;(t as THREE.Texture).format = THREE.RGBAFormat
    t.mipmaps = [{ width: 1, height: 1, data: new Uint8Array([109, 127, 141, 255]) }]
    t.needsUpdate = true
  }
  private mk() { return new KTX2Loader().setWorkerLimit(2).detectSupport(this.r) }
  /** 焦散圖是循環捲動的小圖，不壓縮 */
  async caus() { const b = await createImageBitmap(new Blob([await bin('tex/caus.webp')],{type:'image/webp'}), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = new THREE.Texture(b); t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t }
  /** 連同回應本文一起限時。斷線、懸置與解碼失敗都只重試有限次。 */
  private async download(k: string, ext='ktx2') {
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 8000)
    try {
      const r = await fetch(`tex/${k}.${ext}`, { signal: ctrl.signal })
      if (!r.ok) throw Object.assign(new Error(`tex/${k} ${r.status}`), { status: r.status })
      return await r.arrayBuffer()
    } finally { clearTimeout(timer) }
  }
  readonly fallback = new Set<string>()
  private missing = new Set<string>()
  private restoring = false
  private closed = false
  onRestore: (k: string) => void = () => {}
  load(k: string) {
    if (this.fallback.has(k)) return Promise.resolve(false)
    return this.jobs[k] ??= this.one(k)
  }
  private async decode(b: ArrayBuffer) {
    const loader = this.k2 ??= this.mk()
    let ready = false, timer = 0, expired = false
    try {
      const timeout = new Promise<never>((_, no) => { timer = window.setTimeout(() => { expired=true; no(new Error('KTX2 timeout')) }, 20000) })
      await Promise.race([loader.init(), timeout])
      ready = true
      return await Promise.race([new Promise<THREE.CompressedTexture>((ok, no) => loader.parse(b, x => ok(x as THREE.CompressedTexture), no)), timeout])
    } catch (e) {
      // 初始化失敗的 Promise 會被 loader 永久保留。共用同一個失敗工作的下載只重設一次。
      if (!ready && this.k2 === loader) { loader.dispose(); this.k2 = undefined }
      if (ready && !expired) throw Object.assign(new Error('KTX2 decode', { cause: e }), { status: 422 })
      throw e
    } finally { clearTimeout(timer) }
  }
  private prefixes=new Map<string,ArrayBuffer>()
  private uploads=Promise.resolve()
  private nextUpload(){
    return this.uploads=this.uploads.then(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve())))
  }
  // Worker 解碼不碰現用材質。下一幀才換資料，沿用 Texture 與 program。
  async detail(){
    for(const k of preview){
      const head=this.prefixes.get(k)
      if(!head)continue
      try{
        const tail=await bin('tex/'+k+'.high')
        const full=new Uint8Array(head.byteLength+tail.byteLength)
        full.set(new Uint8Array(head));full.set(new Uint8Array(tail),head.byteLength)
        const src=await this.decode(full.buffer)
        await this.nextUpload()
        const t=this.t[k] as THREE.CompressedTexture
        t.dispose()
        t.image=src.image;t.mipmaps=src.mipmaps;t.format=src.format;t.type=src.type;t.needsUpdate=true
        this.send(t)
        this.prefixes.delete(k)
      }catch{ /* 保留小圖 */ }
    }
  }
  private async one(k: string) {
    for (let i = 0; ; i++) try {
      const small=import.meta.env?.PROD && preview.includes(k)
      const data=await this.download(k,small?'low':'ktx2')
      if(small)this.prefixes.set(k,data)
      const s = await this.decode(small?smallMips(data):data), t = this.t[k] as THREE.CompressedTexture
      if (k === 'sixgill' || this.fallback.has(k)) {
        // 這些貼圖已經掛在場景上，改 needsUpdate 前就要排隊，否則 render 會搶先上傳。
        await this.nextUpload()
        t.dispose()
      }
      t.image = s.image; t.mipmaps = s.mipmaps; t.format = s.format; t.type = s.type; t.needsUpdate = true
      if (k==='sixgill'||this.fallback.has(k)) this.send(t)
      else if (!this.q.includes(t)) this.q.push(t)
      return true
    } catch (e) {
      const permanent = [404, 410, 422].includes((e as { status?: number })?.status ?? 0)
      if (i >= 3) {
        this.prefixes.delete(k)
        console.error(e); delete this.jobs[k]
        if (!this.fallback.has(k)) {
          this.placeholder(k); this.q.push(this.t[k]); this.fallback.add(k)
          if (!permanent) { this.missing.add(k); setTimeout(() => this.retry(), 5000) }
        }
        return false
      }
      if (i && k !== 'sixgill' && !this.restoring) this.onBad()
      await new Promise(r => setTimeout(r, (permanent ? 300 : 1000) * 2 ** i))
    }
  }
  // 暫時斷線時先用替代色。稍後及恢復連線時逐張補回，壞檔不反覆下載。
  private async retry() {
    if (this.restoring || !this.missing.size) return
    this.restoring = true
    try {
      for (const k of this.missing) {
        if (!await (this.jobs[k] = this.one(k))) continue
        this.put(k); this.fallback.delete(k); this.missing.delete(k); this.onRestore(k)
      }
    } finally { this.restoring = false; if (this.closed) this.close() }
  }
  /** 一次只上傳一張，由主迴圈安排；回傳還有沒有 */
  up() { const t = this.q.shift(); if (!t) return false; this.send(t); return this.q.length > 0 }
  /** 指定上傳這一張 */ put(k: string) { const i = this.q.indexOf(this.t[k]); if (i >= 0) this.send(this.q.splice(i, 1)[0]) }
  private send(t: THREE.Texture) { this.r.initTexture(t); (t as THREE.CompressedTexture).mipmaps = [] /* 上傳後主記憶體那份可以丟掉 */ }
  async need(ks: string[]) { await Promise.all(ks.map((k) => this.load(k))) }
  /** 全部載完後把背景執行緒收掉 */
  close() { this.closed = true; if (!this.restoring) { this.k2?.dispose(); this.k2 = undefined } }
}
