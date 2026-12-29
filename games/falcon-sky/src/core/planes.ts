// 同一批頂點的高位元組常常相同。每 16 KiB 分四列再 gzip，解碼時只用一塊暫存。
export function planes(bytes: Uint8Array, encode: boolean) {
  const tmp = new Uint8Array(16384)
  for (let i = 0; i < bytes.length; i += tmp.length) {
    const part = bytes.subarray(i, i + tmp.length), n = part.length / 4
    if (!Number.isInteger(n)) throw Error('mesh alignment')
    tmp.set(part)
    for (let j = 0; j < n; j++) for (let k = 0; k < 4; k++) {
      if (encode) part[k*n+j] = tmp[4*j+k]
      else part[4*j+k] = tmp[k*n+j]
    }
  }
}
