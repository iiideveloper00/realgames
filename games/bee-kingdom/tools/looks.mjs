// 檢視頁一次拍很多張並拼成一張：node tools/looks.mjs bee hero,walk,hive [--gpu=auto|intel] [--wait=2500]  → .phone/look_<頁>.jpg 與單張 png
import { createServer } from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { resolve, extname } from 'node:path'; import { execFileSync } from 'node:child_process'; import puppeteer from 'puppeteer-core'
const [page, list] = process.argv.slice(2), arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d, wait = +arg('wait', 2500), dir = arg('dir', 'dist-look'), T = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.wasm': 'application/wasm', '.ktx2': 'image/ktx2' }
await mkdir('.phone/look', { recursive: true })
const srv = createServer(async (q, r) => { try { const p = new URL(q.url, 'http://x').pathname, b = await readFile(resolve(dir, '.' + p)); r.writeHead(200, { 'Content-Type': T[extname(p)] ?? 'application/octet-stream' }).end(b) } catch { r.writeHead(404).end() } }); await new Promise((o) => srv.listen(0, '127.0.0.1', o))
const br = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio'], defaultViewport: { width: 915, height: 412, deviceScaleFactor: 2, isMobile: true, hasTouch: true } })
const names = list.split(','), files = []; const kill = setTimeout(() => { console.log('逾時'); br.process()?.kill(); process.exit(1) }, 100000)
const one = async (v) => { const p = await br.newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 300))); p.on('console', (m) => ['error', 'warn'].includes(m.type()) && !/X4122|X3557|404/.test(m.text()) && errs.push(m.text().slice(0, 400))); await p.goto(`http://127.0.0.1:${srv.address().port}/${page}.html?v=${v}`); await p.waitForSelector('canvas', { timeout: 20000 }).catch(() => errs.push('沒有畫布')); await new Promise((o) => setTimeout(o, wait)); const f = `.phone/look/${page}_${v}.png`; await p.bringToFront(); await p.screenshot({ path: f }); files.push([v, f]); console.log(v, [...new Set(errs)].slice(0, 3).join(' | ')); await p.close() }
for (const v of names) await one(v)
await br.close(); srv.close(); clearTimeout(kill)
execFileSync('python', ['-c', `import sys;from PIL import Image,ImageDraw
L=sys.argv[2:];n=len(L);c=min(3,n) if n>2 else n;w=900 if c<=2 else 660;h=int(w*412/915)+16;W=Image.new('RGB',(c*w,(n+c-1)//c*h));D=ImageDraw.Draw(W)
for i,f in enumerate(L): im=Image.open(f).convert('RGB').resize((w-4,h-18));x,y=i%c*w,i//c*h;W.paste(im,(x,y+15));D.text((x+3,y+2),f.split('/')[-1],fill='white')
W.save(sys.argv[1],quality=88)`, arg('out', `.phone/look_${page}.jpg`), ...files.map((f) => f[1])])
