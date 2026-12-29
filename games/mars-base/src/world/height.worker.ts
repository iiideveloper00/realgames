// 基地先解一公尺網格、外圍先解八公尺網格，再補齊外圍差分。
const n=1025, a=new Uint16Array(n*n)
const unpack=async (b:ArrayBuffer)=>new Uint8Array(await new Response(
  new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
const center=(x:number,z:number)=>x>=384&&x<=640&&z>=384&&z<=640
async function prepare({base,lo,hi,indices,slots}:{
  base:ArrayBuffer;lo:number;hi:number;indices:Uint16Array;slots:number
}){
  const bytes=unpack(base)
  const big=new Uint32Array(indices.length*slots)
  for(let s=0,o=0;s<slots;s++) for(const i of indices)big[o++]=i+s*33*37
  const c=await bytes
  let p=0
  for(let z=0;z<n;z++)for(let x=0;x<n;x++){
    const i=z*n+x
    if(center(x,z)){
      a[i]=c[p]+256*c[p+c.length/2]+(x>384?a[i-1]:0)+(z>384?a[i-n]:0)-(x>384&&z>384?a[i-n-1]:0)
    }else if(!(x%8||z%8)){
      a[i]=c[p]+256*c[p+c.length/2]+(x?a[i-8]:0)
    }else continue
    p++
  }
  if(p*2!==c.length)throw Error('基地高度不完整')
  return {lo,k:(hi-lo)/65535,big}
}
let first:ReturnType<typeof prepare>
self.onmessage=async ({data})=>{
  try {
    if(data.base){
      first=prepare(data)
      await first
      return
    }
    const [{lo,k,big},f]=await Promise.all([first,unpack(data.detail)])
    const h=new Float32Array(a.length)
    let q=0
    for(let z=0;z<n;z++)for(let x=0;x<n;x++){
      const i=z*n+x
      if(!center(x,z)&&(x%8||z%8)){
        const u=f[q]+256*f[q+f.length/2]
        a[i]=((u>>>1)^-(u&1))+(x?a[i-1]:0)+(z?a[i-n]:0)-(x&&z?a[i-n-1]:0)
        q++
      }
      h[i]=lo+a[i]*k
    }
    if(q*2!==f.length)throw Error('外圍高度不完整')
    self.postMessage({h,big},{transfer:[h.buffer,big.buffer]})
  } catch(e){self.postMessage({error:String(e)})}
}
