// 只計算頂點和索引。Worker 與無 Worker 的備援走同一套，三種 LOD 共用包圍球。
export type TileInput = { H:Float32Array; spl:Uint8Array; snd:Uint8Array; ah:Uint8Array; N:number; CELL:number; HALF:number }
export function buildTiles({H,spl,snd,ah,N,CELL,HALF}:TileInput) {
    const K = 8, n = (N - 1) / K, nor = new Float32Array(N*N*3)
    const tiles = []
    for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) { const nx = (H[i ? k - 1 : k] - H[i < N - 1 ? k + 1 : k]) / (2 * CELL), nz = (H[j ? k - N : k] - H[j < N - 1 ? k + N : k]) / (2 * CELL), q = 1 / Math.sqrt(nx * nx + 1 + nz * nz); nor[k * 3] = nx * q; nor[k * 3 + 1] = q; nor[k * 3 + 2] = nz * q }
    for (let cj = 0; cj < K; cj++) for (let ci = 0; ci < K; ci++) {
      let lo = 1e9, hi = -1e9; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const h = H[(cj * n + j) * N + ci * n + i]; if (h < lo) lo = h; if (h > hi) hi = h }
      /* 三種細度共用一個外框球，往下多留裙邊 */ const w = n * CELL / 2, mid = (lo + hi - 6) / 2, center = [ci * n * CELL - HALF + w, mid, cj * n * CELL - HALF + w], radius = Math.hypot(w,w,hi-mid)
      const g = [1, 2, 5].map((st) => { const m = n / st + 1, nv = m * m + m * 4, P_ = new Float32Array(nv * 3), Q = new Float32Array(nv * 3), W = new Uint8Array(nv * 4), Sd = new Uint8Array(nv * 2), I = new Uint16Array((m - 1) * (m - 1) * 6 + (m - 1) * 4 * 12); let v = 0, e = 0
        const add = (i: number, j: number, dy: number) => { const a = ci * n + i, b = cj * n + j, k = b * N + a, t = v * 3; P_[t] = a * CELL - HALF; P_[t + 1] = H[k] - dy; P_[t + 2] = b * CELL - HALF; Q[t] = nor[k * 3]; Q[t + 1] = nor[k * 3 + 1]; Q[t + 2] = nor[k * 3 + 2]; for (let c = 0; c < 4; c++) W[v * 4 + c] = spl[k * 4 + c]; Sd[v * 2] = snd[k]; Sd[v * 2 + 1] = ah[k]; return v++ }
        const tri = (a: number, b: number, c: number) => { I[e++] = a; I[e++] = b; I[e++] = c }
        for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) add(i * st, j * st, 0)
        for (let j = 0; j < m - 1; j++) for (let i = 0; i < m - 1; i++) { const a = j * m + i; tri(a, a + m, a + m + 1); tri(a, a + m + 1, a + 1) }
        /* 裙邊：四邊往下垂一圈，不同細度相接時才看不到縫 */ for (let sd = 0; sd < 4; sd++) { let pv = -1, pt = -1; for (let q = 0; q < m; q++) { const i = sd < 2 ? q : sd === 2 ? 0 : m - 1, j = sd > 1 ? q : sd ? m - 1 : 0, t = j * m + i, u = add(i * st, j * st, 1.5 + st * 0.8); if (pv >= 0) { tri(pt, t, pv); tri(t, u, pv); tri(pt, pv, t); tri(t, pv, u) } pv = u; pt = t } }
        return {P_,Q,W,Sd,I}
      })
      tiles.push({center,radius,g})
    }
    return tiles
}
