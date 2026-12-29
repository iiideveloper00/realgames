import {readdirSync,statSync,existsSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
/** Count raw bytes (no assumed HTTP compression), including optional scenery. */
const files=['index.html',...readdirSync('dist/assets').map(name=>'assets/'+name),
  ...['mud','wall','ground','comb','hide'].flatMap(name=>['','_n'].map(s=>'tex/s/'+name+s+'.webp')),
  ...['baobab','pano_gold','tuft','wing'].map(name=>'tex/'+name+'.webp'),
  ...['ui','amb_nest','amb_savanna','heat'].map(name=>'audio/'+name+'.mp3')]
let bytes=0
for (const file of files) {
  const path='dist/'+file
  const size=existsSync(path)?statSync(path).size:0
  console.log(file,size)
  bytes+=size
}
const script=files.filter(f=>f.endsWith('.js')).map(f=>readFileSync('dist/'+f,'utf8')).join('')
for(const key of ['__game','portal-home','portal-pause','uncap','termite-city-save','chimney','elephant','sunrise',
  'tongue','plug','flight','eye','daily','level','stats','home','auto','state']) {
  assert.ok(script.includes(key),key)
}
console.log('Before control:',bytes,'bytes')
assert.ok(bytes<=4000000)
