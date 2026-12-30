import * as T from 'three'

export const tau=Math.PI*2
export const up=new T.Vector3(0,1,0)
export const v=new T.Vector3()
export const mat=new T.Matrix4()
export const rot=new T.Quaternion()
export const scale=new T.Vector3()

/** 每片曲面獨立取樣，共用索引。材質編號跟著頂點走，很多小部件仍只畫一次。 */
export class Surface {
  private xyz:number[]=[]
  private uv:number[]=[]
  private part:number[]=[]
  private index:number[]=[]
  grid(w:number,h:number,part:number,point:(u:number,t:number,p:T.Vector3,uv:T.Vector2)=>void) {
    const p=new T.Vector3(), uv=new T.Vector2()
    for(let j=0;j<=h;j++) for(let i=0;i<=w;i++) {
      const u=i/w,t=j/h
      uv.set(u,t)
      point(u,t,p,uv)
      const k=this.part.length
      this.xyz.push(p.x,p.y,p.z)
      this.uv.push(uv.x,uv.y)
      this.part.push(part)
      if(i && j) this.index.push(k-w-2,k-w-1,k,k-w-2,k,k-1)
    }
  }
  tube(a:T.Vector3,b:T.Vector3,r:number,end:number,part:number,sides=7,rows=1,bend=0) {
    const axis=b.clone().sub(a).normalize()
    const right=new T.Vector3().crossVectors(axis,Math.abs(axis.y)>.96?new T.Vector3(1,0,0):up).normalize()
    const back=axis.clone().cross(right)
    this.grid(sides,rows,part,(u,t,p)=>{
      const d=r+(end-r)*t
      p.lerpVectors(a,b,t).addScaledVector(right,d*Math.cos(tau*u)+bend*Math.sin(t*Math.PI)).addScaledVector(back,d*Math.sin(tau*u))
    })
  }
  get indexCount(){return this.index.length}
  geometry() {
    const g=new T.BufferGeometry().setIndex(this.index)
    g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    g.setAttribute('part',new T.Float32BufferAttribute(this.part,1))
    g.computeVertexNormals()
    g.computeBoundingSphere()
    return g
  }
}

// 相同花序常連續出現在好幾幀。矩陣和花蜜亮度各自記錄變動區間。
const changed=new WeakMap<T.BufferAttribute,{first:number,last:number}>()
function dirty(attr:T.BufferAttribute,i:number){
  const span=changed.get(attr)!
  span.first=Math.min(span.first,i)
  span.last=i
}
export function batch(g:T.BufferGeometry,m:T.Material,n:number,scene:T.Object3D,shadow=false) {
  const mesh=new T.InstancedMesh(g,m,n)
  mesh.count=0
  mesh.castShadow=shadow
  mesh.receiveShadow=shadow
  mesh.frustumCulled=false
  mesh.setColorAt(0,new T.Color(1,1,1))
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.instanceColor!.setUsage(T.DynamicDrawUsage)
  for(const attr of [mesh.instanceMatrix,mesh.instanceColor!])changed.set(attr,{first:n,last:-1})
  scene.add(mesh)
  return mesh
}
export function put(o:T.InstancedMesh,m:T.Matrix4,x:number,y:number,z:number){
  const i=o.count++
  const matrix=o.instanceMatrix,color=o.instanceColor!
  for(let k=0;k<16;k++)if(matrix.array[16*i+k]!==Math.fround(m.elements[k])){
    o.setMatrixAt(i,m)
    dirty(matrix,i)
    break
  }
  if(color.getX(i)!==Math.fround(x)||color.getY(i)!==Math.fround(y)||color.getZ(i)!==Math.fround(z)){
    color.setXYZ(i,x,y,z)
    dirty(color,i)
  }
}
export function flush(o:T.InstancedMesh) {
  o.visible=o.count>0
  if(!o.visible)return
  for(const attr of [o.instanceMatrix,o.instanceColor!]){
    const span=changed.get(attr)!
    const end=Math.min(o.count,span.last+1)
    if(end>span.first)upload(attr,end-span.first,span.first)
    span.first=attr.count;span.last=-1
  }
}
export function upload(attr:T.BufferAttribute,count:number,first=0) {
  if(!count)return
  attr.clearUpdateRanges()
  attr.addUpdateRange(first*attr.itemSize,count*attr.itemSize)
  attr.needsUpdate=true
}
