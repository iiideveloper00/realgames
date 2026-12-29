import * as T from 'three'
import { rng } from '../game/field'

export const V = (x=0,y=0,z=0) => new T.Vector3(x,y,z)
export const tau = 2*Math.PI
// 只有建模時會走這裡。把甲殼、毛與各關節合併，避免每條腿多出好幾次繪製。
export class Form {
  p:number[]=[]; n:number[]=[]; info:number[]=[]; ix:number[]=[]
  rand=rng(94851)
  part=0
  vertex(p:T.Vector3,n:T.Vector3,ink:number,type=0) {
    this.p.push(p.x,p.y,p.z)
    this.n.push(n.x,n.y,n.z)
    this.info.push(this.part,ink,type)
    return this.p.length/3-1
  }
  ring(a:number,b:number,sides:number) {
    for(let i=0;i<sides;i++) {
      const j=(i+1)%sides
      this.ix.push(a+i,a+j,b+i,b+i,a+j,b+j)
    }
  }
  // 以前後截面的斜率算光滑法線，腹甲交界仍然保留各自的硬邊。
  loft(rows:number[][],sides:number,type=0) {
    let prev=-1
    for(let i=0;i<rows.length;i++){
      const [z,rx,ry,ink,y=0,x=0]=rows[i], a=rows[Math.max(0,i-1)], b=rows[Math.min(i+1,rows.length-1)]
      const start=this.p.length/3
      for(let j=0;j<sides;j++){
        const c=Math.cos(tau*j/sides),s=Math.sin(tau*j/sides)
        const n=V(c/Math.max(rx,.0001),s/Math.max(ry,.0001),0)
        n.z=-(n.x*(b[1]-a[1])*c+n.y*(b[2]-a[2])*s)/Math.max(.0001,b[0]-a[0])
        this.vertex(V(x+rx*c,y+ry*s,z),n.normalize(),ink,type)
      }
      if(prev>=0)this.ring(prev,start,sides)
      prev=start
    }
  }
  oval(x:number,y:number,z:number,w:number,h:number,d:number,ink:number,u:number,v:number,type=0,tilt=0){
    let prev=-1
    for(let i=0;i<=v;i++){
      const f=Math.PI*(i/v-.5),start=this.p.length/3
      for(let j=0;j<u;j++){
        const a=tau*j/u,X=Math.cos(a)*Math.cos(f),Y=Math.sin(a)*Math.cos(f),Z=Math.sin(f)
        const px=w*X,py=h*Y,c=Math.cos(tilt),s=Math.sin(tilt)
        this.vertex(V(x+c*px-s*py,y+s*px+c*py,z+d*Z),
          V(c*X/w-s*Y/h,s*X/w+c*Y/h,Z/d).normalize(),ink,type)
      }
      if(prev>=0)this.ring(prev,start,u)
      prev=start
    }
  }
  // 毛根貼著表面，毛梢逐漸倒向尾部；寬度方向也要打散，不能從側面看就禿掉。
  strand(root:T.Vector3,n:T.Vector3,len:number,width:number,ink:number,lean:number,short=false){
    const r=this.rand, w=V(r()-.5,r()-.5,r()-.5).cross(n).normalize().multiplyScalar(width)
    const dir=V(r()-.5,r()-.5,r()-.5).multiplyScalar(.46).add(n)
    dir.z+=lean
    const tip=root.clone().addScaledVector(dir.normalize(),len)
    const k=this.vertex(root.clone().sub(w),n,ink*.2,1)
    this.vertex(root.clone().add(w),n,ink*.24,1)
    if(short) this.ix.push(k,k+1,k+2)
    else {
      const mid=root.clone().lerp(tip,.49).addScaledVector(n,len*.16)
      this.vertex(mid.clone().addScaledVector(w,-.56),n,ink*.77,1)
      this.vertex(mid.addScaledVector(w,.56),n,ink*.8,1)
      this.ix.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4)
    }
    this.vertex(tip,n,ink*1.55,1)
    return tip
  }
  geometry(instanced=false){
    const g=instanced?new T.InstancedBufferGeometry():new T.BufferGeometry()
    g.setIndex(this.ix)
    for(const [key,a] of [['position',this.p],['normal',this.n],['info',this.info]] as const)
      g.setAttribute(key,new T.Float32BufferAttribute(a,3))
    return g
  }
}

export const output=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

// 熱更新或素材尚未輸出時仍使用同一個取樣器，避免素材載完又編一次程式。
export function detailMap(name:'wing'|'wax'|'wax_n'|'bark'|'bark_n'|'cells'){
  const size=128, d=new Uint8Array(size*size*4),rand=rng(121)
  for(let i=0;i<size*size;i++){
    const x=i%size/size,y=Math.floor(i/size)/size
    const grain=rand()*36+104+17*Math.sin(tau*(6*y+Math.sin(tau*x*3)))+11*Math.cos(tau*(11*x+4*y))
    if(name.endsWith('_n'))d.set([128,128,255,255],4*i)
    else {d.fill(name==='wing'?220:grain,4*i,4*i+3);d[4*i+3]=name==='wing'?76:255}
  }
  const tex=new T.DataTexture(d,size,size)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true
  const map:{value:T.Texture}={value:tex}
  let disposed=false
  tex.addEventListener('dispose',()=>{disposed=true;if(map.value!==tex)map.value.dispose()})
  if(typeof document!=='undefined'){
    const img=new Image()
    img.onload=()=>{
      if(disposed)return
      const t=new T.Texture(img)
      t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true
      map.value=t
    }
    img.onerror=()=>{ /* 無素材時保留程序紋理。 */ }
    img.src='./tex/'+name+'.webp'
  }
  return {map,tex}
}

export function mesh<G extends T.BufferGeometry>(g:G,m:T.ShaderMaterial){
  const obj=new T.Mesh(g,m)
  obj.frustumCulled=false
  m.forceSinglePass=true
  return obj
}

export function stream(size:number,cap:number){
  const attr=new T.InstancedBufferAttribute(new Float32Array(size*cap),size).setUsage(T.DynamicDrawUsage)
  const range={start:0,count:0}
  return {attr,send(n:number,first=0){
    if(n<=0)return
    if(first<0||first+n>cap)throw new RangeError('instance upload exceeds capacity')
    range.start=first*size;range.count=n*size
    attr.clearUpdateRanges();attr.updateRanges.push(range);attr.needsUpdate=true
  }}
}
