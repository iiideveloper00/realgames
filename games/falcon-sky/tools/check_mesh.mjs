import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

function read(path) {
  const b = readFileSync(path), n = b.readUInt32LE(), body = 4 + ((n + 3) & ~3)
  const head = JSON.parse(b.toString('utf8', 4, n + 4))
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
  assert.deepEqual(read('dist/data/' + f), original)
  console.log(f, original.arrays, 'arrays identical')
}
