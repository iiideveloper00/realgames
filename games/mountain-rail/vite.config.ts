import { defineConfig } from 'vite'
/** 解碼器用 public/basis 那一份；three 自己帶進來的重複檔不要打包（省 571 KB） */
const once = { name: 'one-basis', generateBundle(_: unknown, b: Record<string, unknown>) { for (const k in b) if (/basis_transcoder/.test(k)) delete b[k] } }
/** JS 壓縮器會保留字串內的註解。只清掉 Three 標記為 GLSL 的整行註解和縮排，保留換行。 */
const trimGLSL = {
  name: 'trim-glsl', apply: 'build' as const,
  transform(code: string, id: string) {
    if (id.endsWith('/three/build/three.module.js'))
      return code.replace(/\/\* glsl \*\/`[^`]*`/g, s => s.replace(/^[ \t]*(?:\/\/[^\r\n]*)?/gm, ''))
  }
}
export default defineConfig({ base: './', plugins: [once, trimGLSL], server: { host: true, strictPort: true, watch: { ignored: ['**/android/**', '**/shots/**', '**/release/**'] } }, build: { target: 'es2022', chunkSizeWarningLimit: 2000 } })
