// 逾時涵蓋整段下載，失敗重試一次。
export async function asset(url: string, packed = false) {
  for (let attempt = 0; ; attempt++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 30000)
    try {
      const r = await fetch(url, { signal: controller.signal })
      if (!r.ok) throw Error(url + ' ' + r.status)
      const b = await r.arrayBuffer()
      if (!b.byteLength) throw Error(url)
      if (packed && new Uint8Array(b)[0] === 31)
        return await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
      return b
    } catch (e) {
      if (attempt) throw e
      await new Promise(resolve => setTimeout(resolve, 300))
    } finally { clearTimeout(timer) }
  }
}
