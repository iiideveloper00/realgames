// KTX2 → 這支手機的顯示晶片直接吃的格式。平常在背景執行緒跑；不能開執行緒時主頁面也可以直接載入這支
(function (g) {
  let P = null; const get = () => P || (P = new Promise((r, no) => { const m = { onRuntimeInitialized: () => { m.initializeBasis(); r(m); }, onAbort: e => no(new Error('解碼器 ' + e)), locateFile: f => (g.__basisDir || '') + f }; const q = g.BASIS(m); if (q && q.catch) q.catch(no); }).catch(e => { P = null; throw e; }));
  g.__ktx = async (buf, fmt, skip) => { const m = await get(), f = new m.KTX2File(new Uint8Array(buf)); try { if (!f.isValid() || !f.startTranscoding()) throw new Error('KTX2 壞檔'); const n = f.getLevels(), out = []; for (let l = Math.min(skip, n - 1); l < n; l++) { const i = f.getImageLevelInfo(l, 0, 0), d = new Uint8Array(f.getImageTranscodedSizeInBytes(l, 0, 0, fmt)); if (!f.transcodeImage(d, l, 0, 0, fmt, 0, -1, -1)) throw new Error('轉檔失敗'); out.push({ w: i.origWidth, h: i.origHeight, d }); } return out; } finally { f.close(); f.delete(); } };
  // 快取已下載的前段。開發模式及其他天氣仍然是完整檔。
  const heads = new Map();
  g.__readKtx = async (u, fmt, skip, read) => {
    const a = heads.get(u) || await read(u);
    const header = new DataView(a);
    const total = header.getUint32(80, true) + header.getUint32(88, true);
    if (a.byteLength === total) return g.__ktx(a, fmt, skip);
    const cut = /(sky_clear|facade)\.ktx2$/.test(u) ? 3 : 2;
    if (total > 32 * 1024 * 1024 || a.byteLength !== header.getUint32(80 + 24 * (cut - 1), true))
      throw new Error('KTX2 長度錯誤');
    heads.set(u, a);
    const whole = new Uint8Array(total);
    whole.set(new Uint8Array(a));
    if (skip < cut) {
      const tail = await read(u + '.hi');
      if (tail.byteLength + a.byteLength !== total) throw new Error('mip 長度錯誤');
      whole.set(new Uint8Array(tail), a.byteLength);
    }
    return g.__ktx(whole.buffer, fmt, skip);
  };
  if (typeof importScripts === 'function') { importScripts('basis_transcoder.js'); g.onmessage = async e => { const { id, u, fmt, skip } = e.data; try { const out = await g.__readKtx(u, fmt, skip, async url => { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); }); g.postMessage({ id, out }, out.map(o => o.d.buffer)); } catch (x) { g.postMessage({ id, err: String(x) }); } }; }
})(self);
