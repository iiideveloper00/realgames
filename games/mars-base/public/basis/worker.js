// 背景執行緒：把 KTX2 轉成這支手機的顯示晶片讀得懂的壓縮格式。送進來 { id, buf, u, e, a }：u / e / a 是 UASTC、ETC1S 不透明、有透明度時要轉的格式
importScripts('basis_transcoder.js')
const ready = BASIS().then(m => { m.initializeBasis(); return m })   // 下載或啟動失敗會走到下面的 catch，不會一直掛著
ready.catch(() => {})
onmessage = async ({ data: d }) => {
  try {
    const m = await ready, k = new m.KTX2File(new Uint8Array(d.buf)); if (!k.isValid() || !k.startTranscoding()) throw new Error('壞掉的 KTX2')
    const u = k.isUASTC(), al = k.getHasAlpha(), f = u ? (al ? d.u[1] : d.u[0]) : (al ? d.e[1] : d.e[0]), L = []
    for (let i = 0; i < k.getLevels(); i++) { const q = k.getImageLevelInfo(i, 0, 0), o = new Uint8Array(k.getImageTranscodedSizeInBytes(i, 0, 0, f[0])); if (!k.transcodeImage(o, i, 0, 0, f[0], 0, -1, -1)) throw new Error('轉檔失敗'); L.push({ w: q.origWidth, h: q.origHeight, d: o }) }
    k.close(); k.delete(); postMessage({ id: d.id, L, gl: f[1] }, L.map(l => l.d.buffer))
  } catch (e) { postMessage({ id: d.id, err: String(e) }) }
}
