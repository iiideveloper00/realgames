import fs from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {openingModels,openingSounds,heightCount,unpackGround,smallLevels,splitTexture} from '../src/core/opening.ts'

// 只處理暫存成品。壓縮地圖與恐龍網格，不動開發版和單元測試的原檔。
export function pack(root){
  // 解析 HTML 就能取得地形、轉檔器與模型，不必等地形模組的頂層 await。
  const preload=['world/ground.bin','basis/basis_transcoder.js','basis/basis_transcoder.wasm',...openingModels.map(n=>'dino/'+n+'.bin')]
  const html=root+'/index.html'
  fs.writeFileSync(html,fs.readFileSync(html,'utf8').replace('</head>',preload.map(f=>'<link rel="preload" as="fetch" crossorigin href="./'+f+'">').join('')+'</head>'))
  for(const dir of ['world','dino','tex'])for(const f of fs.readdirSync(root+'/'+dir)){
    const url=dir+'/'+f, file=root+'/'+url
    if(f.endsWith('.bin')){
      let bytes=fs.readFileSync(file)
      if(f==='ground.bin'){
        const n=heightCount*4
        for(let i=0;i<n;i++)bytes[n+i]^=bytes[i]
        const planes=Buffer.allocUnsafe(n)
        for(let j=0;j<4;j++)for(let i=0;i<heightCount;i++)planes[j*heightCount+i]=bytes[4*i+j]
        // 分開裂縫距離與岩板顏色，大片相同色才能一起壓縮。長度不同讓舊版安全退回現算。
        const pixels=256*256, start=bytes.length-pixels*2
        const cracks=Buffer.allocUnsafe(pixels*2+4)
        cracks.writeUInt32LE(pixels)
        for(let i=0;i<pixels;i++){
          cracks[4+i]=bytes[start+2*i]
          cracks[4+pixels+i]=bytes[start+2*i+1]
        }
        bytes=Buffer.concat([Buffer.from('HGT2'),planes,bytes.subarray(n,start),cracks])
      }
      fs.writeFileSync(file,gzipSync(bytes,{level:9}))
    }else if(f.endsWith('.ktx2')&&splitTexture(url)){
      const b=fs.readFileSync(file)
      const end=smallLevels(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),url)
      fs.writeFileSync(file+'.base',b.subarray(0,end))
      fs.writeFileSync(file+'.more',b.subarray(end))
      fs.unlinkSync(file)
    }
  }
}

export async function audit(){
  const read=f=>fs.readFileSync('dist/'+f)
  const files=['index.html','favicon.webp',...fs.readdirSync('dist/assets').map(f=>'assets/'+f),
    'world/ground.bin','world/plants1.bin','basis/basis_transcoder.js','basis/basis_transcoder.wasm',
    'tex/print.webp','tex/puff.webp',...openingModels.map(n=>'dino/'+n+'.bin'),...openingSounds.map(n=>'audio/'+n+'.m4a')]
  const factory=Function('module','exports','process',read('basis/basis_transcoder.js')+'\nreturn BASIS')({}, {}, undefined)
  const basis=await factory({wasmBinary:read('basis/basis_transcoder.wasm')})
  basis.initializeBasis()
  for(const dir of ['tex','dino'])for(const f of fs.readdirSync('dist/'+dir)){
    if(!f.endsWith('.base'))continue
    const url=dir+'/'+f.slice(0,-5), b=read(url+'.base')
    files.push(url+'.base')
    assert.deepEqual(Buffer.concat([b,read(url+'.more')]),fs.readFileSync('public/'+url))
    const u=Uint8Array.from(b)
    smallLevels(u.buffer,url,true)
    const k=new basis.KTX2File(u)
    assert.ok(k.isValid()&&k.startTranscoding(),url)
    for(let i=0;i<k.getLevels();i++){
      const dst=new Uint8Array(k.getImageTranscodedSizeInBytes(i,0,0,1))
      assert.ok(k.transcodeImage(dst,i,0,0,1,0,-1,-1),url)
    }
    k.close();k.delete()
  }
  for(const f of files.filter(f=>f.endsWith('.bin'))){
    let bytes=gunzipSync(read(f))
    if(f==='world/ground.bin'){
      const original=fs.readFileSync('public/'+f)
      const legacy=Buffer.from(original)
      for(let i=0,n=heightCount*4;i<n;i++)legacy[n+i]^=legacy[i]
      assert.deepEqual(Buffer.from(unpackGround(Uint8Array.from(legacy).buffer)),original)
      const hgt1=Buffer.concat([Buffer.from('HGT1'),bytes.subarray(4,4+heightCount*4),legacy.subarray(heightCount*4)])
      assert.deepEqual(Buffer.from(unpackGround(Uint8Array.from(hgt1).buffer)),original)
      bytes=Buffer.from(unpackGround(Uint8Array.from(bytes).buffer))
    }
    assert.deepEqual(bytes,fs.readFileSync('public/'+f))
  }
  let total=0
  for(const f of files){const size=read(f).length;total+=size;console.log(f,size)}
  console.log('opening',files.length,'files',total,'bytes')
  assert.ok(total<=3_954_007,'opening download exceeds round 28')
}
if(process.argv[1]?.replaceAll('\\','/').endsWith('/opening.mjs'))await audit()
