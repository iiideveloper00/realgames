// 烘老鷹的羽毛圖集：node tools/make_eagle.mjs → public/tex/eagle.webp（透明處保留顏色，縮小時才沒有黑邊）
import {registerHooks} from 'node:module'
import {execFileSync} from 'node:child_process'
import {writeFileSync,mkdirSync} from 'node:fs'
globalThis.document??={}
registerHooks({resolve(s,c,n){return s.startsWith('.')&&!/\.\w+$/.test(s)?n(s+'.ts',c):n(s,c)}})
const {paint}=await import('../src/critter/plume.ts'),{PLUME}=await import('../src/critter/eagle_plume.ts')
mkdirSync('.tmp',{recursive:true});writeFileSync('.tmp/eagle.raw',paint(PLUME))
execFileSync('python',['-c',`from PIL import Image
S=${PLUME.size};im=Image.frombytes('RGBA',(S,S),open('.tmp/eagle.raw','rb').read()).transpose(Image.FLIP_TOP_BOTTOM)
im.resize((512,512),Image.LANCZOS).save('public/tex/eagle.webp',quality=84,exact=True,method=6)`],{stdio:'inherit'})
