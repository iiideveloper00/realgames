/** 下載與轉檔的看門：不管哪個檔案有進展都算活著，整整 20 秒全部沒動靜才算卡住（網路慢的人不會被誤判） */
const LIMIT = 20; let idle = 0, clock = 0; const waits = new Set<() => void>()
export const beat = () => { idle = 0; (globalThis as any).__idle = 0 }
export function watch<T>(p: Promise<T>, kill?: () => void): Promise<T> {
  return new Promise<T>((ok, no) => {
    const off = () => { waits.delete(f); if (!waits.size) { clearInterval(clock); clock = 0 } }, f = () => { off(); kill?.(); no(new Error('載入卡住')) }
    waits.add(f); if (!clock) { idle = 0; clock = setInterval(() => { if (++idle > LIMIT) { idle = 0; for (const w of [...waits]) w() } }, 1000) as unknown as number }
    p.then((v) => { off(); beat(); ok(v) }, (e) => { off(); no(e) })
  })
}
/** 檔案不在了：再試也沒用 */
export class Gone extends Error {}
async function one(url: string, signal: AbortSignal) {
  const r = await fetch(url, { signal }); if (r.status >= 400 && r.status < 500 && r.status !== 408 && r.status !== 429 || (r.headers.get('content-type') ?? '').includes('text/html')) throw new Gone(url); if (!r.ok) throw new Error(`${r.status} ${url}`)
  beat(); const R = r.body?.getReader(); if (!R) return r.arrayBuffer()
  const parts: Uint8Array[] = []; let n = 0; for (;;) { const { done, value } = await R.read(); if (done) break; parts.push(value); n += value.byteLength; beat() }
  if (parts.length === 1 && parts[0].byteLength === parts[0].buffer.byteLength) return parts[0].buffer as ArrayBuffer; const u = new Uint8Array(n); let o = 0; for (const p of parts) { u.set(p, o); o += p.byteLength } return u.buffer
}
/** 抓一個檔案。斷線會再試幾次（約 12 秒內），檔案不存在就馬上放棄 */
export async function grab(url: string, tries = 5): Promise<ArrayBuffer> {
  for (let k = 0; ; k++) try { const c = new AbortController(); const b = await watch(one(url, c.signal), () => c.abort())
    if (url.endsWith('.bin') && b.byteLength >= 2 && new DataView(b).getUint16(0,true) === 0x8b1f) {
      let raw = b
      // A portal may wrap an already compressed build. Raw development meshes also work.
      for (let i=0;i<2 && raw.byteLength>=2 && new DataView(raw).getUint16(0,true)===0x8b1f;i++)
        raw = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
      if (url === 'world/ground.bin') {
        const u = new Uint32Array(raw, 0, 2*321*321)
        for (let i=0,n=321*321;i<n;i++) u[n+i] ^= u[i]
      }
      return raw
    }
    return b } catch (e) { if (e instanceof Gone || k >= tries) throw e; await new Promise((r) => setTimeout(r, 800 * (k + 1))) }
}
