import { defineConfig } from 'vite'
/** 解碼器用 public/basis 那一份；three 自己帶進來的重複檔不要打包（省 571 KB） */
const once = { name: 'one-basis', generateBundle(_: unknown, b: Record<string, unknown>) { for (const k in b) if (/basis_transcoder/.test(k)) delete b[k] } }
export default defineConfig({ base: './', plugins: [once], server: { host: true, strictPort: true, watch: { ignored: ['**/android/**', '**/shots/**', '**/release/**'] } }, build: { target: 'es2022', chunkSizeWarningLimit: 2000 } })
