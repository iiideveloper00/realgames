// CPU only. Exercise the real geometry and skeletons without a WebGL context.
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { load, done } from './load.mjs'
import { assets, Game, saves } from './fixtures.mjs'

try {
  const { Grass } = await load('/src/render/grass.ts')
  const grass = new Grass(), cam = new THREE.PerspectiveCamera(52, 915 / 412)
  let before = 0, after = 0, bytes = 0
  for (let frame = 0; frame < 240; frame++) {
    const x = frame * .095 - 120, z = frame < 120 ? 94 : -170
    const yaw = frame * .032, dx = Math.sin(yaw), dz = Math.cos(yaw)
    cam.position.set(x, 2, z); cam.lookAt(x + dx, 2 + Math.sin(yaw) * .5, z + dz)
    cam.aspect = frame < 180 ? 915 / 412 : 1.55
    cam.updateProjectionMatrix(); cam.updateMatrixWorld()
    const m = cam.matrixWorldInverse.elements
    const versions = grass.candidates.map(c => c.ids.version)
    grass.update(cam, x, z, dx, dz, frame < 120 ? 1 : .5)
    for (const [k, { q, ids, seeds, count }] of grass.candidates.entries()) {
      const geo = grass.meshes[k].geometry, n = geo.instanceCount, R = q.R
      before += count * geo.index.count / 3; after += n * geo.index.count / 3
      if (versions[k] !== ids.version) bytes += 2 * n
      // Apply the original wrap and shader tests to ALL seeds, including the ones culled on CPU.
      const submitted = new Set(ids.array.subarray(0, n))
      assert.equal(submitted.size, n)
      for (let i = 0; i < count; i++) {
        const u = seeds[4*i]*R, v = seeds[4*i+1]*R
        const a = u + Math.floor((x + dx*q.fwd - u)/R + .5)*R - x
        const b = v + Math.floor((z + dz*q.fwd - v)/R + .5)*R - z
        const f = -m[2]*a - m[10]*b, d = Math.hypot(a, b)
        if (submitted.delete(i)) continue
        assert(!(d < q.far && d > q.near*.8 && f > -2.5 &&
          Math.abs(m[0]*a + m[8]*b) < Math.max(0, f)*1.15/cam.projectionMatrix.elements[0] + 2.5), 'missing grass')
      }
      assert.equal(submitted.size, 0)
    }
  }
  assert(after < before)
  console.log('ok grass, 240 views, mean triangles', before/240, '->', Math.round(after/240), 'mean ID bytes', Math.round(bytes/240))

  const { Scatter } = await load('/src/render/scatter.ts')
  const scatter=new Scatter(), game=new Game(assets,saves.fresh())
  game.play(1,false)
  const {x,z}=game.p
  const stamp=(offset,front)=>game.foot(game.me,x+offset,game.p.y,z,1,front)
  stamp(-.15,true);stamp(-.15,false);stamp(-.145,true);stamp(.15,true)
  scatter.update(x,z,0,1,game)
  assert.equal(scatter.prints.instanceCount,2)
  assert.equal(scatter.lots.get('litter').obj.geometry.instanceCount,90)
  assert(!scatter.lots.has('track'))
  assert(Math.abs(scatter.prints.attributes.heading.getX(0)-game.p.yaw)<.12)
  console.log('ok paired forefeet, duplicate suppression, heading and leaf count')

  game.intro=0
  for(const a of game.actors)a.on=a===game.me
  game.camera.update(game,true)
  const {x:cx,z:cz,y:cy}=game.cam,adult=game.actors[1],yaw=game.camera.yaw
  adult.on=true;adult.el.place(cx,cz,game.camera.yaw)
  game.camera.update(game,true)
  assert(Math.abs(game.camera.yaw-yaw)>.1)
  assert(Math.abs(game.cam.y-cy)<.2)
  adult.el.place(x,z,game.camera.yaw)
  game.camera.update(game,true)
  assert.equal(adult.fade,1);assert.equal(game.me.fade,0)
  adult.el.place(x+12,z+12,0);game.camera.update(game)
  assert(adult.fade>0&&adult.fade<1)
  for(let i=0;i<20;i++)game.camera.update(game)
  assert.equal(adult.fade,0)
  console.log('ok low camera, side avoidance and isolated fade')

  const { Herd } = await load('/src/ele/asset.ts')
  const { Elephant } = await load('/src/ele/elephant.ts')
  for (const skel of Object.values(assets)) {
    const herd = new Herd({skel, min:[0,0,0], ranges:[[0,3],[3,3]], at:{}, index:null, map:null, nrm:null}, 2, null)
    const make = () => new Elephant(skel, 1, () => 0), e = make(), other = make()
    const draw = (a, b) => { herd.begin(); herd.elephant(a, 0, 0); herd.elephant(b, 1, 0); herd.end() }
    const pose = e.pose, solve = pose.solve.bind(pose)
    let rootY
    pose.solve = (...args) => { if (args[0] === 0) rootY = args[3]; solve(...args) }
    other.update(1/60)
    for (let i = 0; i < 60; i++) {
      e.trunk.act = i < 30 ? 'reach' : 'up'; e.update(1/60)
      draw(e, other)
      const rev = herd.tex.version
      draw(e, other); assert.equal(herd.tex.version, rev)
      solve(0, skel.n, 0, rootY, 0)
      const full = new Float32Array(herd.stride); e.write(full, 0)
      assert.deepEqual(herd.data.subarray(0, herd.stride), full)
      e.x += .01; draw(e, other); assert.equal(herd.tex.version, rev + 1)
      draw(other, e); e.write(full, 0); assert.deepEqual(herd.data.subarray(herd.stride), full)
      draw(e, other)
    }
  }
  console.log('ok full pose, repeated frame, movement and row swaps for all 3 rigs')

  const skel=assets.adult
  const herd=new Herd({skel,min:[0,0,0],ranges:[[0,3],[3,3],[6,3]],at:{},index:null,map:null,nrm:null},2,new THREE.Texture())
  const drawFade=fade=>{
    herd.begin();herd.elephant(game.actors[1].el,0,0,0,1,fade)
    herd.elephant(game.actors[2].el,0,0,0,2);herd.end()
  }
  drawFade(.75)
  const batch=herd.meshes.at(-1)
  const high=new THREE.Texture()
  herd.setMaps(high,new THREE.Texture())
  assert.equal(batch.material.map,high)
  assert.equal(batch.geometry.attributes.aOpacity.getX(0),.25)
  assert(batch.material.transparent&&!batch.material.depthWrite&&!batch.material.alphaHash)
  assert.equal(herd.meshes[0].geometry.instanceCount,1)
  assert(!herd.mat.transparent)
  drawFade(0)
  assert(!batch.visible);assert.equal(herd.meshes[0].geometry.instanceCount,2)
  console.log('ok per-animal opacity and return to opaque batch')
} finally { await done() }
