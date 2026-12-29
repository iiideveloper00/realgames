import * as THREE from 'three'
import { smooth } from './config'
import { V, paint, merge, mulberry, noise3, xf } from './util'
import { bumped, height, patchBump, rockGeo, rockMaterial, staghorn, tubeSponge, type Tex } from './world'

// 兩道岩脊沿整條起吊路線固定在世界座標，避免升降時岩紋滑動或換段露縫。
export function salvageReef(t: Tex, origin: THREE.Vector3, depth: number, section: boolean) {
  const rock = rockMaterial(t, false)
  patchBump(rock,.42)
  rock.color.setScalar(1.35)
  rock.vertexColors=true
  // 岩層色與凹處遮光烘進頂點，保留原有三向投影與近景法線。
  const tint=new THREE.Color(), cold=new THREE.Color(0x65969f), warm=new THREE.Color(0xe2b087)
  const strata=(g:THREE.BufferGeometry)=>paint(g,(p,n)=>{
    const a=noise3(p.x*.12,p.y*.064,p.z*.13),b=noise3(p.x*.27,p.y*.47+a,p.z*.3)
    return tint.copy(cold).lerp(warm,smooth(-.35,.42,a+b*.55))
      .multiplyScalar((.83+.58*smooth(-.38,.38,b))*(1.1+.46*n.y))
  })
  const coral = bumped(new THREE.MeshStandardMaterial({ map:t.coral, vertexColors:true, roughness:.8 }), 'salvageCoral', 1)
  const rnd = mulberry(section ? 341 : 618), span = section ? 8 : 3.95
  const sides = 24, bottom = -depth-52, rows = Math.ceil((-13-bottom)/1.25)
  const pos: number[] = [], index: number[] = []
  const rubble: THREE.BufferGeometry[] = [], ledges: THREE.BufferGeometry[] = [], growth: THREE.BufferGeometry[] = []
  const boulders = [rockGeo(1,2),rockGeo(8,2),rockGeo(14,1)]
  const twig = staghorn(3,true), sponge = tubeSponge(5)
  const ray = new THREE.Ray(), a0=V(), a1=V(), a2=V(), hit=V()
  // 從礁盤內側找實際表面，讓每束海綿的根部和小石頭都嵌入岩面。
  function anchor(g: THREE.BufferGeometry, dx: number, dy: number, dz: number, sink: number): [number,number,number] {
    const p=g.attributes.position, ix=g.index!
    ray.direction.set(dx,dy,dz).normalize()
    for (let i=0;i<ix.count;i+=3) {
      a0.fromBufferAttribute(p,ix.getX(i)); a1.fromBufferAttribute(p,ix.getX(i+1)); a2.fromBufferAttribute(p,ix.getX(i+2))
      if (ray.intersectTriangle(a0,a1,a2,false,hit)) return hit.addScaledVector(ray.direction,-sink).toArray()
    }
    return ray.origin.toArray()
  }
  for (let j=0;j<=rows;j++) {
    const y = bottom+j*1.25
    const cap = .12+.88*smooth(0,5,Math.min(j,rows-j))
    for (const side of [-1,1]) {
      const start = pos.length/3
      for (let i=0;i<sides;i++) {
        const a = i*Math.PI*2/sides, u = Math.cos(a), v = Math.sin(a)
        const bed = noise3(u*2+side*7,y*.22,v*2), split = noise3(u*6,y*.85,v*5)
        const r = cap*(1+.18*bed+.095*split+.072*Math.sin(y*.21+side*4+bed*2))
        const flare = Math.max(0,side*u)**2*(2.5+2*bed)
        pos.push(side*(span+5.6+.55*Math.sin(y*.16))+(5.6+flare)*u*r, y, -3.65+4.15*v*r+.65*Math.sin(y*.11+side))
        const k = start+i, n = start+(i+1)%sides
        if (j<rows) index.push(k,k+2*sides,n,n,k+2*sides,n+2*sides)
      }
    }
  }
  // 上下封口各用一個中心點，避免不規則輪廓的扇形三角面反折。
  for (const row of [0,rows]) for (let side=0;side<2;side++) {
    const start=(row*2+side)*sides, center=pos.length/3, y=bottom+row*1.25
    pos.push((side*2-1)*(span+5.6+.55*Math.sin(y*.16)),y+(row ? .48 : -.48),-3.65)
    for (let i=0;i<sides;i++) {
      const k=start+i, n=start+(i+1)%sides
      if (row) index.push(center,n,k)
      else index.push(center,k,n)
    }
  }
  const shell = new THREE.BufferGeometry()
  shell.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
  shell.setIndex(index); shell.computeVertexNormals()
  for (const side of [-1,1]) {
    // 腳下的碎石埋進原本海床，依實際坡度取樣。
    for (let i=0;i<38;i++) {
      const x = side*(span-2+rnd()*5), z = rnd()*6-3
      const y = height(origin.x-x,origin.z-z), r = .1+rnd()**3*.85
      rubble.push(xf(boulders[2].clone(),[x,y-r*.16,z],[0,rnd()*6,.15],[r*1.3,r,r]))
    }
    // 礁盤沿內壁伸入岩體，枝珊瑚與管海綿長在盤緣。
    for (let j=0;j<10;j++) {
      const y = j*3.6-16.2+rnd()*1.4, x = side*(span+1.7+rnd()*.82)
      const z = -3.42+rnd()*.75, r = .85+rnd()*.74
      const ledge=boulders[j%3].clone(), p=ledge.attributes.position
      // 保留礁盤頂面，把下半部拉成斜岩根，深入起伏的壁面。
      for (let i=0;i<p.count;i++) {
        const d = -p.getY(i)
        if (d>0) p.setXYZ(i,p.getX(i)+side*d*2.35,-d*4.2,p.getZ(i)-d)
      }
      ledge.computeVertexNormals()
      xf(ledge,[x,y,z],[0,0,side*.14],[2.7,r,1.94])
      ledges.push(ledge)
      ray.origin.set(x,y,z)
      for (let k=0;k<3;k++) ledges.push(xf(boulders[2].clone(),
        anchor(ledge,-side*(.6+rnd()),.45,rnd()*1.5,.19),[.3,rnd()*6,0],.23+rnd()*.42))
      const plant = (j%2 ? twig : sponge).clone(), tint = new THREE.Color([0xe2a06e,0xcf7976,0x9f85ac,0xddba75][j%4])
      const c = plant.attributes.color
      for (let i=0;i<c.count;i++) c.setXYZ(i,c.getX(i)*tint.r,c.getY(i)*tint.g,c.getZ(i)*tint.b)
      growth.push(xf(plant,anchor(ledge,-side*1.25,.64,.38,.17),[.28,rnd()*6,side*.58],.86+rnd()*.58))
    }
  }
  const total = index.length
  const wall = new THREE.Mesh(strata(shell),rock), foot = new THREE.Mesh(strata(merge(rubble)),rock)
  // 同一條索引只送出鏡頭附近的橫截面。扣袋俯視時多留海床下方的餘量。
  function crop(y: number) {
    const stride = sides*12
    const start = Math.max(0,Math.floor((y-bottom-56)/1.25))*stride
    const end = Math.ceil((y-bottom+32)/1.25)*stride
    shell.setDrawRange(start,(end>=rows*stride ? total : end)-start)
    foot.visible = y < -depth+40
    wall.visible = y < -1
  }
  const shelf = new THREE.Mesh(strata(merge(ledges)),rock), garden = new THREE.Mesh(merge(growth),coral)
  const bands = []
  for (let i=0;i<2;i++) {
    const band = new THREE.Group()
    band.add(shelf.clone(),garden.clone()); bands.push(band)
  }
  const stones = new THREE.Mesh(strata(merge(Array.from({length:21},(_,i)=>xf(boulders[2].clone(),
    [(rnd()-.5)*9,rnd()*3,1.5*rnd()],[rnd(),rnd(),rnd()],.15+rnd()*.42)))),rock)
  return { wall, foot, bands, stones, crop }
}
