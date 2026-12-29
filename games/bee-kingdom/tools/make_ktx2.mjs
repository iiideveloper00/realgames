import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { encodeToKTX2 } from '../node_modules/ktx2-encoder/dist/node/index.js'
const NAMES = ['soil','moss','leaf','bark','soil_n','moss_n','leaf_n','bark_n'], src = 'public/tex'
for (const n of process.argv.slice(2).length ? process.argv.slice(2) : NAMES) {
  const t = Date.now(), raw = execFileSync('python', ['-c', `import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGBA').transpose(Image.FLIP_TOP_BOTTOM);sys.stdout.buffer.write(i.width.to_bytes(4,'little')+i.height.to_bytes(4,'little')+i.tobytes())`, `${src}/${n}.webp`], { maxBuffer: 1 << 28 })
  const width = raw.readUInt32LE(0), height = raw.readUInt32LE(4), nm = n.endsWith('_n')
  const out = await encodeToKTX2(new Uint8Array(raw.subarray(8)), { isUASTC: true, generateMipmap: true, needSupercompression: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: nm ? 0.5 : 1, isKTX2File: true, isNormalMap: nm, isSetKTX2SRGBTransferFunc: !nm, isPerceptual: !nm, imageDecoder: async (b) => ({ width, height, data: b }) })
  fs.writeFileSync(`public/tex/${n}.ktx2`, out); console.log(n, `${width}x${height}`, (out.length / 1024).toFixed(0) + ' KB', Date.now() - t + ' ms')
}

