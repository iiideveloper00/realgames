export const LV=6, N=96, SEC=48, NEAR=7
/** 隨鏡頭移動的共用地形網格。只搬頂點和索引，主執行緒負責綁定材質。 */
export function mesh() {
  const pos: number[] = [], core: number[] = [], sec: number[][] = Array.from({ length: SEC }, () => [])
  for (let l = 0; l < LV; l++) {
    const base = pos.length / 3, h = N / 2
    for (let j = -h; j <= h; j++) for (let i = -h; i <= h; i++) pos.push(i, l, j)
    const q = h / 2 - 1
    for (let j = -h; j < h; j++) for (let i = -h; i < h; i++) {
      if (l && i >= -q && i < q && j >= -q && j < q) continue
      const a = base + (j + h) * (N + 1) + i + h, b = a + 1, c = a + N + 1, d = c + 1
      const idx = !l && i >= -NEAR && i < NEAR && j >= -NEAR && j < NEAR ? core : sec[Math.floor((Math.atan2(i + .5, -(j + .5)) / (Math.PI * 2) + 1) * SEC) % SEC]
        ; ((i + j) & 1) ? idx.push(a, c, b, b, c, d) : idx.push(a, c, d, a, d, b)
    }
  }
  // 同一圈排兩遍，跨過正北方時也是連續的一段。
  const at:number[]=[], index:number[]=[]
  for(let r=0;r<2;r++)for(const q of sec){at.push(index.length);for(const x of q)index.push(x)}
  at.push(index.length)
  return {pos:new Float32Array(pos),index:new Uint16Array(index),core:new Uint16Array(core),at}
}
