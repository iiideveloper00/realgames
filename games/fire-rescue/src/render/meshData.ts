// Worker 和不支援 Worker 的環境共用相同的量化解碼。
export function unpackIndices(bytes:Uint8Array,count:number){
  const indices=new Uint16Array(count)
  let offset=0,prev=0
  for(let j=0;j<count;j++){
    let shift=0,n=0
    for(;;){
      if(offset>=bytes.length || shift>14)throw Error('網格索引損壞')
      const b=bytes[offset++]
      n|=(b&127)<<shift
      if(b<128)break
      shift+=7
    }
    prev+=(n>>>1)^-(n&1)
    if(prev<0||prev>65535)throw Error('網格索引越界')
    indices[j]=prev
  }
  return indices
}
export async function decode(rawBytes:ArrayBuffer) {
  const b=new Uint8Array(rawBytes)[0]===31 && new Uint8Array(rawBytes)[1]===139
    ? await new Response(new Blob([rawBytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    : rawBytes
  const raw = new DataView(b).getUint32(0, true), hl=raw&0x3fffffff, h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))) as { n: number; i: number; s: number; c: number[]; uv: boolean; delta?:number }; let o = 4 + hl; const n = h.n
  // 舊檔和開發素材每組四個分量，正式建置只保留三個。
  const stride=raw&0x40000000?3:4, count=n*stride
  const P = new Int16Array(b, o, count); o += count*2
  const N = new Int8Array(b, o, count); o += count
  const K = new Uint8Array(b, o, count); o += count
  let U: Uint16Array | null = null; if (h.uv) { U = new Uint16Array(b, o, n * 2); o += n * 4 } const I = raw===hl ? new Uint16Array(b,o,h.i) : unpackIndices(new Uint8Array(b,o),h.i)
  if(h.delta===1){
    // TypedArray 的溢位正好還原打包時跨過正負邊界的 16 位元值。
    for(let i=3;i<P.length;i++)P[i]+=P[i-3]
    if(U)for(let i=2;i<U.length;i++)U[i]+=U[i-2]
  }
  const p = new Float32Array(n * 3), q = new Float32Array(n * 3), c = new Float32Array(n * 3), u = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { p[i * 3 + k] = P[i * stride + k] * h.s + h.c[k]; q[i * 3 + k] = N[i * stride + k] / 127; c[i * 3 + k] = (K[i * stride + k] / 255) ** 2 }
    if (U) { u[i * 2] = U[i * 2] / 65535; u[i * 2 + 1] = U[i * 2 + 1] / 65535 } else { const ax = Math.abs(q[i * 3]), ay = Math.abs(q[i * 3 + 1]), az = Math.abs(q[i * 3 + 2]), X = p[i * 3], Y = p[i * 3 + 1], Z = p[i * 3 + 2]; u[i * 2] = (ax > ay && ax > az ? Z : X) / 0.09; u[i * 2 + 1] = (ay > ax && ay > az ? Z : Y) / 0.09 } }
  // 減面後有些接縫頂點的法線變成零，算光會全黑：改用所在三角面的方向
  for (let t = 0; t < I.length; t += 3) for (let k = 0; k < 3; k++) { const v = I[t + k] * 3; if (Math.hypot(q[v], q[v + 1], q[v + 2]) > 0.5) continue; const [A, B, D] = [I[t] * 3, I[t + 1] * 3, I[t + 2] * 3], e = [0, 1, 2].map((j) => p[B + j] - p[A + j]), f = [0, 1, 2].map((j) => p[D + j] - p[A + j]), m = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...m) || 1; if (l === 1 && !m[0] && !m[1]) m[1] = 1; for (let j = 0; j < 3; j++) q[v + j] = m[j] / l }
  return {p,q,c,u,I}
}
