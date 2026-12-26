import { SKY, TEX } from './glsl'
const VS = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`
const cv = document.createElement('canvas')
const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false })!
function prog(fs: string) {
  const p = gl.createProgram()!
  for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]] as const) {
    const h = gl.createShader(t)!; gl.shaderSource(h, s); gl.compileShader(h)
    if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h) + '')
    gl.attachShader(p, h)
  }
  gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); return p
}
const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf)
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
const wait = (ms = 0) => new Promise((r) => setTimeout(r, ms))
type U = Record<string, number | number[]>
async function render(p: WebGLProgram, w: number, h: number, u: U, ints: U = {}, tile = 256) {
  const out = document.createElement('canvas'); out.width = w; out.height = h
  const c = out.getContext('2d')!
  cv.width = tile; cv.height = tile; gl.viewport(0, 0, tile, tile); gl.useProgram(p)
  const L = (n: string) => gl.getUniformLocation(p, n)
  gl.uniform2f(L('uRes'), w, h)
  for (const k in u) { const v = u[k]; Array.isArray(v) ? gl.uniform3f(L(k), v[0], v[1], v[2]) : gl.uniform1f(L(k), v) }
  for (const k in ints) gl.uniform1i(L(k), ints[k] as number)
  for (let y = 0; y < h; y += tile) for (let x = 0; x < w; x += tile) {   // 分塊畫，單次工作短，不會卡住顯卡
    gl.uniform2f(L('uOff'), x, y); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish()
    c.drawImage(cv, x, h - y - tile); await wait()
  }
  return out
}
const enc = async (c: HTMLCanvasElement, q: number) => {
  const b = await new Promise<Blob>((r) => c.toBlob((x) => r(x!), 'image/webp', q))
  const a = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode(...a.subarray(i, i + 8192)); return btoa(s)
}
const n3 = (az: number, el: number) => { const a = az * Math.PI / 180, e = el * Math.PI / 180; return [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)] }
export const SKIES: Record<string, { u: U; i: U }> = {
  clear: { u: { uSun: n3(140, 34), uSunCol: [5.6, 5.15, 4.5], uCov: 0.30, uBase: 850, uTop: 2700, uDens: 1, uSeed: 4.3, uGain: 1.7 }, i: { uMode: 0 } },
  dusk: { u: { uSun: n3(140, 16), uSunCol: [1.5, 1.45, 1.35], uCov: 0.50, uBase: 420, uTop: 2300, uDens: 0.55, uSeed: 11.7, uGain: 0.9 }, i: { uMode: 1 } },
  night: { u: { uSun: n3(140, 38), uSunCol: [0.34, 0.41, 0.52], uCov: 0.50, uBase: 500, uTop: 2600, uDens: 0.5, uSeed: 23.1, uGain: 0.22 }, i: { uMode: 2 } },
  gold: { u: { uSun: n3(140, 7), uSunCol: [6.2, 3.3, 1.35], uCov: 0.34, uBase: 900, uTop: 2900, uDens: 0.9, uSeed: 31.4, uGain: 1.7 }, i: { uMode: 3 } },
  moon: { u: { uSun: n3(140, 33), uSunCol: [0.30, 0.36, 0.46], uCov: 0.27, uBase: 900, uTop: 2500, uDens: 0.8, uSeed: 52.9, uGain: 0.42 }, i: { uMode: 4 } },
}
const TEXES: [string, number, number, number][] = [['foam', 0, 1024, 0], ['hull', 1, 1024, 5], ['deck', 2, 512, 2.2], ['rock', 3, 1024, 14], ['grass', 4, 512, 5], ['conc', 5, 512, 2.5], ['cont', 6, 512, 5], ['cloth', 7, 256, 3], ['puff', 8, 256, 0]]
;(window as any).bake = {
  names: { sky: Object.keys(SKIES), tex: TEXES.map((t) => t[0]) },
  async sky(n: string, w = 4096, h = 1024) { const s = SKIES[n]; return { [`sky_${n}`]: await enc(await render(prog(SKY), w, h, s.u, s.i), 0.86) } },
  async tex(n: string) {
    const [name, id, size, bump] = TEXES.find((t) => t[0] === n)!; const p = prog(TEX); const r: Record<string, string> = {}
    if (id === 0 || id === 8) { r[name] = await enc(await render(p, size, size, { uBump: 1 }, { uTex: id, uOut: 0 }), 0.8); return r }
    for (const [o, suf] of [[0, 'c'], [1, 'n'], [2, 'r']] as const) r[`${name}_${suf}`] = await enc(await render(p, size, size, { uBump: bump * size / 512 }, { uTex: id, uOut: o }), o === 1 ? 0.88 : 0.8)
    return r
  },
  async heli() { const m = await import('./heliAtlas'); const r: Record<string, string> = {}; for (const [k, c] of Object.entries(m.bakeHeli())) r[k] = await enc(c as HTMLCanvasElement, 0.88); return r },
}
