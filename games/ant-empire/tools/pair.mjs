// 同一個場景、同一批亂數，兩個版本各拍一張上下拼在一起：node tools/pair.mjs <改前夾> <改後夾> [輸出夾] [--q=auto] [場景…]
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import { lab } from './lab.mjs'
const A = process.argv.slice(2).filter((a) => !a.startsWith('--')), [a, b, out = 'artifacts/tmp/pair'] = A, q = process.argv.find((x) => x.startsWith('--q='))?.slice(4) ?? 'auto', only = A.slice(3); fs.mkdirSync(out, { recursive: true })
const S = { grass: ['play(0,0)', 6, 0, -60], leg: ['play(0,1)', 6, 60, -90], sand: ['play(0,2)', 5, -150, 120], spider: ['play(0,3)', 9], tile: ['play(1,0)', 6], night: ['play(1,1)', 6], beetle: ['play(1,2)', 7], title: [null, 3] }
for (const [d, n] of [[a, 'a'], [b, 'b']]) {
  for (const k of only.length ? only : Object.keys(S)) {
    const L = await lab({ dpr: 2.625, dir: d }), { pg } = L; await pg.evaluateOnNewDocument(() => { let s = 7; Math.random = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646 }); await L.boot(); await new Promise((r) => setTimeout(r, 2500)); const [js, sec, x, z] = S[k]
    await pg.evaluate(async ([js, sec, x, z, q]) => { if (q !== 'auto') g.setQuality(q); if (js) { const p = eval('G.' + js); await p } for (let i = 0; i < 200 && g.mode === 'load'; i++) await new Promise((r) => setTimeout(r, 50)); G.manual(true); if (x !== undefined) G.tp(x, z, 0, 1); G.run(sec); g.engine.r.shadowMap.needsUpdate = true; G.run(0.02) }, [js, sec, x, z, q]); await new Promise((r) => setTimeout(r, 900)); await pg.screenshot({ path: `${out}/${k}_${n}.png` }); const st = await pg.evaluate(() => { const s = G.stats(), c = document.querySelector('canvas'); return [g.engine.q?.name ?? '', c.width + 'x' + c.height, s.calls, s.tris, s.mode, s.programs] }); console.log(n, k, JSON.stringify(st), [...new Set(L.errs)].slice(0, 3).join(' | ').slice(0, 300)); await L.close()
  }
}
execFileSync('python', ['-c', `import sys,glob,os
from PIL import Image
d=sys.argv[1]
for f in glob.glob(d+'/*_a.png'):
    k=os.path.basename(f)[:-6]; g=d+'/'+k+'_b.png'
    if not os.path.exists(g): continue
    A=Image.open(f).convert('RGB'); B=Image.open(g).convert('RGB'); w=Image.new('RGB',(A.width,A.height*2+8),(255,0,80)); w.paste(A,(0,0)); w.paste(B,(0,A.height+8)); w.save(d+'/'+k+'.jpg',quality=88)
    c=(A.width//2-380,A.height//2-220,A.width//2+380,A.height//2+220); z=Image.new('RGB',(1528,440),(255,0,80)); z.paste(A.crop(c),(0,0)); z.paste(B.crop(c),(768,0)); z.save(d+'/'+k+'_z.jpg',quality=92)`, out]); process.exit(0)
