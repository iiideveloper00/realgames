// 離線縮圖。原圖更新後才需要重做，不是建置依賴。
import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
const names='paint paint_n fabric fabric_n veneer veneer_n turnout turnout_n facade asphalt asphalt_n terrazzo terrazzo_n plaster plaster_n floor_tile floor_tile_n wood_floor wood_floor_n walltile walltile_n facade_tile facade_tile_n concrete concrete_n decor decor_n books books_n photos quilt quilt_n cardboard cardboard_n facade_e signs p_aunt p_uncle p_teen flame puff p_ama p_cat p_medic p_ff char'.split(' ')
const parts=[]
for(const name of names){
  const size=name==='flame'?512:name==='puff'||name==='cardboard'||name==='facade_tile'||name==='signs'?256:128
  const data=execFileSync('ffmpeg',['-loglevel','error','-i','art/tex/'+name+'.webp','-vf','scale='+size+':-1:flags=lanczos','-c:v','libwebp','-quality','76','-f','webp','pipe:1'])
  parts.push(Buffer.from(name+' '+data.length+'\n'),data)
}
const buf=Buffer.concat(parts)
writeFileSync('public/alley.bin',buf)
console.log(names.length,buf.length)
