// 正式版冷啟動。連可能由 Babylon 動態引入的分塊也一併計入。
import { readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const files = ['index.html', 'icon.png', 'img/cover.webp',
  ...['assets', 'basis', 'tex'].flatMap(dir => readdirSync('dist/' + dir)
    .filter(n => !/^(sky_gold|sky_storm)|\.hi$/.test(n)).map(n => dir + '/' + n))];
let total = 0, raw = 0;
for (const name of files) {
  const data = readFileSync('dist/' + name);
  const size = /\.(js|css|html|wasm)$/.test(name) ? gzipSync(data).length : data.length;
  console.log(name, size);
  total += size;
  raw += data.length;
}
console.log(files.length, 'files, gzip transfer', total, 'bytes, raw', raw);
assert.ok(total <= 4_000_000, '開工前超過 4 MB');

// 用出貨的解碼器做 CPU 測試。先只允許讀檔頭，再補大圖，核對所有共用 mip。
const {createRequire} = await import('node:module');
const basis = new Function('require','__dirname',readFileSync('dist/basis/basis_transcoder.js','utf8')+';return BASIS;')(createRequire(import.meta.url),process.cwd());
const scope = { BASIS(options) {
  options.wasmBinary = readFileSync('dist/basis/basis_transcoder.wasm');
  return basis(options);
}};
new Function('self',readFileSync('dist/basis/w.js','utf8'))(scope);
let count = 0;
for (const path of files.filter(n=>n.endsWith('.ktx2'))) {
  const reads = [];
  const read = async name => {
    reads.push(name);
    return Uint8Array.from(readFileSync('dist/'+name)).buffer;
  };
  const skip = path.endsWith('sky_clear.ktx2') || path.endsWith('facade.ktx2') ? 3 : 2;
  const small = await scope.__readKtx(path,1,skip,read);
  assert.deepEqual(reads,[path]);
  const full = await scope.__readKtx(path,1,0,read);
  assert.deepEqual(reads,[path,path+'.hi']);
  assert.deepEqual(small,full.slice(skip),path);
  assert.ok(Buffer.concat(reads.map(n=>readFileSync('dist/'+n))).equals(readFileSync('public/'+path)),path);
  count++;
}
assert.equal(count,13);
console.log(count,'KTX2 files decoded and reassembled');

// 在沒有 window/document 的環境執行建置後的地形 Worker，連移交 buffer 一併檢查。
const worker = files.find(n=>n.includes('ground.worker-'));
assert.ok(worker);
const {runInNewContext} = await import('node:vm');
const data = await new Promise((resolve,reject)=>{
  const self = {postMessage: (value,options)=>resolve(structuredClone(value,options))};
  runInNewContext(readFileSync('dist/'+worker,'utf8'),{self,addEventListener(){},performance},{timeout:5000});
});
assert.equal(data.m,1);
assert.equal(data.a.h.length,257*257);
assert.ok(data.a.h.every(Number.isFinite));
assert.equal(data.st.length,256*256);
assert.equal(data.outer.n*28,data.outer.B.byteLength);
assert.ok(data.plants.tu.length>1000 && data.plants.far.length>400 && data.plants.reed.length>100);
console.log('ground worker',data.outer.n,'vertices,',data.st.length,'surface cells,',data.plants.tu.length,'tufts');
const js = readFileSync('dist/'+files.find(n=>/^assets\/index-.*\.js$/.test(n) && readFileSync('dist/'+n,'utf8').includes('__game')),'utf8');
for(const hook of ['__game','goto','uncap','ships','bridges','park','parkDaily']) assert.ok(js.includes(hook),hook);
const parkChunk=files.find(n=>/^assets\/park-.*\.js$/.test(n));
assert.ok(parkChunk && js.includes(parkChunk.split('/')[1]),'正式版缺少遊樂園分塊');
assert.ok(!js.includes('parkSteel'),'樂園場景應延遲載入');
assert.ok(total<=2_744_635,'快速開始比第 29 輪大');
console.log('production hooks OK');
