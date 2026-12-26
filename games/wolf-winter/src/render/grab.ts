import * as THREE from 'three'

/** 把剛畫好的那一格縮成小圖，非同步讀回來。
 *  直接對畫布用 createImageBitmap 或 drawImage，瀏覽器會停下來等顯示卡把前面的工作全做完；顯示卡忙的時候，一停就是幾百毫秒。
 *  這裡整段都在顯示卡上縮圖，放進緩衝區，好了才來拿，主執行緒不用等。 */
export class Grab {
  private busy = false
  constructor(private r: THREE.WebGLRenderer) {}
  /** 要在同一格、剛畫完之後呼叫。aspect：裁成多寬；W×H：成品大小 */
  take(W: number, H: number, aspect: number, done: (c: HTMLCanvasElement) => void) {
    if (this.busy) return false; const gl = this.r.getContext() as WebGL2RenderingContext, cw = gl.drawingBufferWidth, ch = gl.drawingBufferHeight; let w = Math.floor(cw / ch > aspect ? ch * aspect : cw), h = Math.floor(w / aspect); if (w < 2 || h < 2) return false
    const T: WebGLTexture[] = [], F: WebGLFramebuffer[] = []; const tex = () => { const t = gl.createTexture()!; T.push(t); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t }, fbo = (t: WebGLTexture) => { const f = gl.createFramebuffer()!; F.push(f); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return f }
    gl.activeTexture(gl.TEXTURE0); gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null); tex(); gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, (cw - w) >> 1, (ch - h) >> 1, w, h, 0); let src = fbo(T[0])
    for (;;) { const last = w <= W * 2, nw = last ? W : w >> 1, nh = last ? H : h >> 1; const t = tex(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, nw, nh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); const f = fbo(t); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, src); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, f); if (last) gl.blitFramebuffer(0, 0, w, h, 0, nh, nw, 0, gl.COLOR_BUFFER_BIT, gl.LINEAR); else gl.blitFramebuffer(0, 0, w, h, 0, 0, nw, nh, gl.COLOR_BUFFER_BIT, gl.LINEAR); src = f; w = nw; h = nh; if (last) break }
    const pb = gl.createBuffer()!; gl.bindFramebuffer(gl.FRAMEBUFFER, src); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pb); gl.bufferData(gl.PIXEL_PACK_BUFFER, W * H * 4, gl.STREAM_READ); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, 0); const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!; gl.flush()
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.bindFramebuffer(gl.FRAMEBUFFER, null); for (const f of F) gl.deleteFramebuffer(f); for (const t of T) gl.deleteTexture(t); this.r.resetState(); this.busy = true
    let n = 0; const end = () => { gl.deleteSync(sync); gl.deleteBuffer(pb); this.busy = false }, poll = () => {
      const s = gl.clientWaitSync(sync, 0, 0); if (s === gl.WAIT_FAILED || gl.isContextLost() || ++n > 400) return end(); if (s === gl.TIMEOUT_EXPIRED) { setTimeout(poll, 24); return }
      const a = new Uint8ClampedArray(W * H * 4); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pb); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, a); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); end()
      const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d', { willReadFrequently: true })!.putImageData(new ImageData(a, W, H), 0, 0); done(c)
    }; setTimeout(poll, 40); return true
  }
}
