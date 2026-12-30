import {readdirSync,statSync} from 'node:fs'
const files=['index.html','tex/coat.ktx2','tex/noise.ktx2','tex/slope.ktx2','tex/strand.ktx2',...['env','assets','models','tex/preview','audio'].flatMap(dir=>readdirSync('dist/'+dir).filter(n=>dir!=='audio'||!['home.mp3','watch.mp3','cobra.mp3'].includes(n)).map(n=>dir+'/'+n))]
let bytes=0
for(const f of files){const n=statSync('dist/'+f).size;bytes+=n;console.log(n,f)}
console.log('開始前上限（含全部音效，不含開玩後的配樂）',bytes,'bytes',(bytes/1e6).toFixed(3),'MB')
if(bytes>4000000)process.exitCode=1
