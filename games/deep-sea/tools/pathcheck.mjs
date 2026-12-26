// 檢查一條航線離海床多高：node tools/pathcheck.mjs <paths.json>，格式 {"名稱":{"p":[[x,y,z],…],"R":半徑}}
import { createServer } from 'vite'; import fs from 'fs'
const v = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true }, logLevel: 'error' })
const H = await v.ssrLoadModule('/src/height.ts'), T = await v.ssrLoadModule('three'); const b = fs.readFileSync('public/bake/h.bin'); H.loadGrid(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength))
const src = process.argv[2]; const paths = JSON.parse(fs.readFileSync(src))
for (const [k, { p, R }] of Object.entries(paths)) { const c = new T.CatmullRomCurve3(p.map((q) => new T.Vector3(...q)), false, 'centripetal'), L = c.getLength(); console.log(k, 'L', L.toFixed(0)); let o = ''; for (let s = 0; s <= L; s += 6) { const q = c.getPointAt(Math.min(1, s / L)); let m = 99; for (let a = 0; a < 6.28; a += .5) for (const r of [0, R * .6, R]) { const x = q.x + Math.cos(a) * r, z = q.z + Math.sin(a) * r; m = Math.min(m, q.y - H.height(x, z)) } o += `${s}:(${q.x.toFixed(0)},${q.y.toFixed(0)},${q.z.toFixed(0)}) ${(q.y - H.height(q.x, q.z)).toFixed(1)}/${m.toFixed(1)}  ` } console.log(o) }
await v.close(); process.exit(0)
