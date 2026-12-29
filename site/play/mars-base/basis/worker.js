// 背景執行緒：把 KTX2 轉成這支手機的顯示晶片讀得懂的壓縮格式。送進來 { id, buf, u, e, a }：u / e / a 是 UASTC、ETC1S 不透明、有透明度時要轉的格式
importScripts('basis_transcoder.js')
const ready = BASIS().then(m => { m.initializeBasis(); return m })   // 下載或啟動失敗會走到下面的 catch，不會一直掛著
ready.catch(() => {})
onmessage = async ({ data: d }) => {
  let k
  try {
    const m = await ready, header = new DataView(d.buf)
    // KTX2 第 0 層結束點就是原長度。小圖只轉檔案裡真的有的層。
    const size = header.getUint32(80,true)+header.getUint32(88,true)
    if(size>32*1024*1024)throw Error('KTX2 長度錯誤')
    const skip = d.buf.byteLength<size ? Math.log2(header.getUint32(20,true)/128) : 0
    if(skip && header.getUint32(80+24*(skip-1),true)!==d.buf.byteLength)throw Error('KTX2 不完整')
    const bytes = skip ? new Uint8Array(size) : new Uint8Array(d.buf)
    if(skip)bytes.set(new Uint8Array(d.buf))
    k = new m.KTX2File(bytes); if (!k.isValid() || !k.startTranscoding()) throw new Error('壞掉的 KTX2')
    const u = k.isUASTC(), al = k.getHasAlpha(), f = u ? (al ? d.u[1] : d.u[0]) : (al ? d.e[1] : d.e[0]), L = []
    for (let i = skip; i < k.getLevels(); i++) { const q = k.getImageLevelInfo(i, 0, 0), o = new Uint8Array(k.getImageTranscodedSizeInBytes(i, 0, 0, f[0])); if (!k.transcodeImage(o, i, 0, 0, f[0], 0, -1, -1)) throw new Error('轉檔失敗'); L.push({ w: q.origWidth, h: q.origHeight, d: o }) }
    postMessage({ id: d.id, L, gl: f[1], size }, L.map(l => l.d.buffer))
  } catch (e) { postMessage({ id: d.id, err: String(e) }) }
  finally { if (k) { try { k.close() } finally { k.delete() } } }
}
