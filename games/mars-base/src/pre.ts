// 連同回應本文一起重試。連線成功但中途斷線也算失敗。
const got = new Map<string, Promise<ArrayBuffer>>()
async function download(url:string, size?:number) {
  for (let i=0;;i++) {
    const c=new AbortController(), timeout=setTimeout(()=>c.abort(),30000)
    try {
      const r=await fetch(url,{signal:c.signal,cache:i?'reload':'default'})
      if(!r.ok || r.headers.get('content-type')?.includes('html'))throw Error(url+' '+r.status)
      let b=await r.arrayBuffer()
      if (url === './data/rocks.bin' && new DataView(b).getUint16(0) === 0x1f8b) {
        const stream=new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))
        const src=new Uint8Array(await new Response(stream).arrayBuffer()), raw=new Uint8Array(src.length)
        for(let i=0;i<src.length;i++)raw[i]=src[i%24*(src.length/24)+Math.floor(i/24)]
        b=raw.buffer
      }
      if(!b.byteLength || size && b.byteLength!==size)throw Error(url+' 不完整')
      return b
    } catch(e) {
      if(i>=2)throw e
      await new Promise(resolve=>setTimeout(resolve,350*(i+1)))
    } finally {clearTimeout(timeout)}
  }
}
export const ahead = (...urls:string[]) => {
  for(const url of urls) {
    const p=download(url)
    p.catch(()=>{})
    got.set(url,p)
  }
}
export async function bin(url:string,size?:number){
  const p=got.get(url)
  got.delete(url)
  if(p){
    const b=await p
    if(!size||b.byteLength===size)return b
  }
  return download(url,size)
}
export const get=async (url:string)=>new Response(await bin(url))
export const breathe = () => new Promise<void>(r => setTimeout(r))
