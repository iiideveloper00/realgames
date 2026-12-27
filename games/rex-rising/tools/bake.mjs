// 把每次開頁都一樣的東西先算好：地形高度、地面權重、裂縫圖、五萬多株植物的位置 → public/world/*.bin（build 會先跑這支）
import { createServer } from 'vite'; import fs from 'fs'
const s = await createServer({ server: { middlewareMode: true, watch: null, hmr: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } }), t = performance.now()
try {
  const T = await s.ssrLoadModule('/src/world/terrain.ts'), { Plants } = await s.ssrLoadModule('/src/world/plants.ts'), THREE = await s.ssrLoadModule('three'), tx = () => new THREE.Texture()
  fs.mkdirSync('public/world', { recursive: true }); const out = (n, b) => { fs.writeFileSync(`public/world/${n}.bin`, Buffer.from(b.buffer, b.byteOffset, b.byteLength)); console.log(n, (b.byteLength / 1024).toFixed(0) + ' KB') }
  out('ground', T.bakeGround()); for (const [n, d] of [['plants1', 1], ['plants0', 0.65]]) { const p = new Plants(tx(), tx(), tx(), null); await p.build(d); out(n, p.pack()); console.log(Object.values(p.kinds).map((k) => `${k.name} ${k.n}`).join('、'), '蕨叢', p.hides.length) }
} finally { await s.close() }
console.log(`算好 ${((performance.now() - t) / 1000).toFixed(1)} 秒`)
