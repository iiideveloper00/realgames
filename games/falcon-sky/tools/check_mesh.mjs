import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { planes } from '../src/core/planes.ts'
import assert from 'node:assert/strict'

function read(path) {
  const raw = readFileSync(path), b = raw[0] === 31 ? gunzipSync(raw) : raw
  const n = b.readUInt32LE(), body = 4 + ((n + 3) & ~3)
  const json = JSON.parse(b.toString('utf8', 4, n + 4)), head = json.head ?? json
  if (json.planar) planes(b.subarray(body), false)
  const seen = new Set()
  if (json.delta) for (const h of Object.values(head)) for (const g of Object.values(h.g)) {
    const r = g.index
    if (!r || r[0] !== 3 || seen.has(r[3])) continue
    seen.add(r[3])
    const a = new Uint16Array(b.buffer,b.byteOffset + body + r[3],r[4])
    for (let j=1;j<a.length;j++) a[j]+=a[j-1]
  }
  let arrays = 0
  for (const h of Object.values(head)) for (const group of [...Object.values(h.g), h.a]) {
    for (const r of Object.values(group)) {
      const bytes = [1, 1, 2, 2, 4, 4, 2][r[0]] * r[4], offset = body + r[3]
      assert.ok(offset % 4 === 0 && offset + bytes <= b.length)
      r[3] = b.subarray(offset, offset + bytes)
      arrays++
    }
  }
  return { head, arrays }
}
for (const f of ['mesh0.bin', 'mesh1.bin']) {
  const original = read('public/data/' + f)
  const dist = read('dist/data/' + f)
  {
    const nest = read(f==='mesh1.bin' ? 'dist/data/nest.bin' : 'dist/data/cliff.bin')
    Object.assign(dist.head,nest.head)
    dist.arrays += nest.arrays
  }
  assert.deepEqual(dist, original)
  console.log(f, original.arrays, 'arrays identical')
}
