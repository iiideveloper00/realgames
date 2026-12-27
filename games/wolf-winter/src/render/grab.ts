import * as THREE from 'three'

/** 把剛畫好的那一格縮成小圖，非同步讀回來。
 *  直接對畫布用 createImageBitmap 或 drawImage，瀏覽器會停下來等顯示卡把前面的工作全做完；顯示卡忙的時候，一停就是幾百毫秒。
 *  這裡整段都在顯示卡上縮圖，放進緩衝區，好了才來拿，主執行緒不用等。縮圖用的貼圖載入時就開好、一直重複用，遊玩中不再生新的。 */
type Pad = { t: WebGLTexture; f: WebGLFramebuffer; w: number; h: number }
export class Grab {
  private busy = false; private pads: Pad[] = []; private out: Pad | null = null; private pb: WebGLBuffer | null = null
  private pixels = new Uint8ClampedArray(336 * 192 * 4)
  constructor(private r: THREE.WebGLRenderer) {}
  private pad(gl: WebGL2RenderingContext, w: number, h: number, fmt: number): Pad { const t = gl.createTexture()!, f = gl.createFramebuffer()!; gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, fmt, w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h } }
  /** 照現在的畫布開好一組（解析度之後只會變小，都放得下；轉向或換畫質變大了才重開） */
  private ready(gl: WebGL2RenderingContext, w: number, h: number) {
    const p = this.pads[0]; if (p && p.w >= w && p.h >= h) return; for (const q of [...this.pads, ...(this.out ? [this.out] : [])]) { gl.deleteFramebuffer(q.f); gl.deleteTexture(q.t) }
    this.pads = [this.pad(gl, w, h, gl.RGB8)]; for (let a = w >> 1, b = h >> 1; a > 40; a >>= 1, b >>= 1) this.pads.push(this.pad(gl, a, b, gl.RGBA8)); this.out = this.pad(gl, 336, 192, gl.RGBA8); 
  }
  /** 要在同一格、剛畫完之後呼叫。aspect：裁成多寬；W×H：成品大小（最大 336×192） */
  take(W: number, H: number, aspect: number, done: (c: HTMLCanvasElement) => void) {
    if (this.busy) return false; const gl = this.r.getContext() as WebGL2RenderingContext, cw = gl.drawingBufferWidth, ch = gl.drawingBufferHeight; let w = Math.floor(cw / ch > aspect ? ch * aspect : cw), h = Math.floor(w / aspect); if (w < 2 || h < 2) return false; H = Math.floor(H)
    gl.activeTexture(gl.TEXTURE0); gl.disable(gl.SCISSOR_TEST); this.ready(gl, w, h); const P = this.pads, O = this.out!; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, P[0].t); gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, (cw - w) >> 1, (ch - h) >> 1, w, h); let src = P[0].f
    for (let i = 1; ; i++) { const last = w <= W * 2 || !P[i], nw = last ? W : w >> 1, nh = last ? H : h >> 1, f = last ? O.f : P[i].f; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, src); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, f); if (last) gl.blitFramebuffer(0, 0, w, h, 0, nh, nw, 0, gl.COLOR_BUFFER_BIT, gl.LINEAR); else gl.blitFramebuffer(0, 0, w, h, 0, 0, nw, nh, gl.COLOR_BUFFER_BIT, gl.LINEAR); src = f; w = nw; h = nh; if (last) break }
    gl.bindFramebuffer(gl.FRAMEBUFFER, src)
    // 同時只有一張在讀。預熱時一次配足最大縮圖，首張照片不必重新配置。
    const init = !this.pb
    this.pb ??= gl.createBuffer()
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, this.pb)
    if (init) gl.bufferData(gl.PIXEL_PACK_BUFFER, this.pixels.byteLength, gl.STREAM_READ)
    gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, 0); const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!; gl.flush()
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.bindFramebuffer(gl.FRAMEBUFFER, null); this.r.resetState(); this.busy = true
    let n = 0; const end = () => { gl.deleteSync(sync); this.busy = false }, poll = () => {
      const s = gl.clientWaitSync(sync, 0, 0); if (s === gl.WAIT_FAILED || gl.isContextLost() || ++n > 400) return end(); if (s === gl.TIMEOUT_EXPIRED) { setTimeout(poll, 24); return }
      const a = this.pixels.subarray(0, W * H * 4); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, this.pb); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, a); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); end()
      const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d', { willReadFrequently: true })!.putImageData(new ImageData(a, W, H), 0, 0); done(c)
    }; setTimeout(poll, 40); return true
  }
}
