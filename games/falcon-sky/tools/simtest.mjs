import { build } from 'vite'
import { readFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
const tag = (process.argv[2] ?? 'all') + '_' + process.pid   // 各自一份，才能同時跑很多支
const root = new URL('..', import.meta.url).pathname.slice(1)
await build({ root, configFile: false, logLevel: 'error', build: { ssr: 'src/dev/simtest.ts', outDir: 'art/simtest' + tag, emptyOutDir: true, copyPublicDir: false, minify: false }, ssr: { noExternal: true } })
globalThis.fetch = async u => { const b = readFileSync(root + 'public/' + String(u).replace('./', '')); return { ok: true, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), json: async () => JSON.parse(b) } }
const m = await import(pathToFileURL(root + 'art/simtest' + tag + '/simtest.js').href)
await m.run(+(process.argv[2] ?? -1), +(process.argv[3] ?? 1), process.argv[4] === 'q')

rmSync(root + 'art/simtest' + tag, { recursive: true, force: true })
