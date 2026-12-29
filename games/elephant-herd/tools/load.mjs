// 不開瀏覽器載入 src 的 TypeScript：const m = await load('/src/ele/elephant.ts')；用完 await done()
import { createServer } from 'vite'
const s = await createServer({ configFile: false, root: new URL('..', import.meta.url).pathname.replace(/^\/(\w:)/, '$1'), server: { middlewareMode: true, hmr: false, watch: null, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } })
export const load = (p) => s.ssrLoadModule(p); export const done = () => s.close()
