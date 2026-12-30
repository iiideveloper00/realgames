import * as THREE from 'three'
import type { PlaceId } from '../contract'
import { ground, hash, trailX, crackZ, edgeZ } from '../field'
import { FRAG, VERT, mat } from './glsl'
import { scanModel } from './surfaces'

const vertex=VERT+`
in vec4 anchor; in vec3 shape;
out vec3 w,n; out float seed;
void main(){
  float d=distance(anchor.xz,uEye.xz);
  float size=anchor.w*(1.-smoothstep(9.,14.,d));
  vec3 scale=vec3(1.,shape.x,shape.y);
  vec3 p=position*scale*size;
  n=normal/scale;
  mat2 m=rot(shape.z);
  p.xz=m*p.xz;n.xz=m*n.xz;
  seed=fract(shape.z*13.);
  w=p+anchor.xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`
const fragment=FRAG+`
in vec3 w,n; in float seed;
uniform vec3 tint;uniform float layer;
void main(){
  vec2 uv=w.xz+w.y*vec2(.51,.82);
  vec4 map=surface(layer,uv*3.+seed);
  vec3 N=normalize(normalize(n)+vec3(map.x-.5,0.,map.y-.5)*.6);
  vec3 V=normalize(uEye-w);
  float light=sunlit(w,N,.035);
  vec3 albedo=tint*(.47+map.b*.65+seed*.23);
  vec3 c=albedo*(ambient(N)*(.7+.28*N.y)+uSunC*light*.32*sat(dot(N,uSun)+.08));
  c+=light*uSunC*.25*pow(sat(dot(N,normalize(V+uSun))),mix(110.,14.,map.a))*(1.-map.a);
  put(fogged(c,w),1.);
}`
const shadow=VERT+`
in vec4 anchor;in vec3 shape;out vec2 corner;
void main(){
  corner=position.xz;
  vec3 p=position*anchor.w*1.58*(1.-smoothstep(9.,14.,distance(anchor.xz,uEye.xz)));
  p.z*=shape.y;p.xz=rot(shape.z)*p.xz;
  p+=anchor.xyz;p.y+=.009;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`
const slots=['chip','stone','crust','shard']
const colors=[0x99d6ed,0x534d4b,0xf2f5ff,0x68adcc]
const ids=[3,12,1,5]

// Bake the clusters in strips. No camera-relative random regeneration or per-frame uploads.
export function scatter(place:PlaceId,group:THREE.Group,geos:THREE.BufferGeometry[],mats:THREE.Material[]){
  const bases=slots.map((key,i)=>{
    const g=scanModel(key)
    if(g)return g
    const geo=i===2?new THREE.OctahedronGeometry():new THREE.IcosahedronGeometry()
    const p=geo.attributes.position
    for(let j=0;j<p.count;j++){
      const x=p.getX(j),z=p.getZ(j),y=p.getY(j)
      p.setXYZ(j,x*(.8+.44*hash(i+x,z))+.22*y,Math.min(.72,y)*(.87+.4*hash(z,x)),z*(.82+.35*hash(z,i+y)))
    }
    geo.computeVertexNormals()
    return geo
  })
  const materials=ids.map((layer,i)=>mat(vertex,fragment,{u:{layer:{value:layer},tint:{value:new THREE.Color(colors[i])}}}))
  const ao=mat(shadow,FRAG+`in vec2 corner;
    void main(){float k=1.-smoothstep(9.,14.,distance(uEye.xz,uFocus.xz));
    oC=vec4(.018,.052,.105,k*.39*(1.-smoothstep(.02,.89,dot(corner,corner)+.14*corner.x*corner.y)));}`,
    {transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
  const plane=new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2)
  mats.push(...materials,ao)
  const strips:THREE.Group[]=[]
  for(let start=place==='colony'?-32:-8;start<(place==='march'?320:place==='edge'?112:144);start+=16){
    const strip=new THREE.Group()
    strip.userData.z=start+8
    strips.push(strip);group.add(strip)
    const entries=slots.map(()=>({pos:[] as number[],shape:[] as number[]}))
    for(let j=0;j<108;j++){
      const z=start+hash(start+67,j)*16
      const x=(place==='march'?trailX(z):0)+(hash(j,start+113)-.5)*(place==='march'?23:40)
      if(place==='march'&&Math.abs(z-crackZ(x))<1.8)continue
      if(place==='edge'&&z<edgeZ(x)+.4)continue
      const seed=j+start*341
      for(let k=0;k<2+hash(seed,31)*3;k++){
        const X=x+.88*(hash(seed,k+7)-.5),Z=z+.56*(hash(k,seed)-.5),Y=ground(place,X,Z)
        if(place==='edge'&&Y<.8)continue
        const r=hash(seed+4,k),i=r<.33?0:r<.44?1:r<.85?2:3
        const size=.017+.094*hash(seed,k+17)**3
        entries[i].pos.push(X,Y+.008,Z,size)
        entries[i].shape.push((i===3?1.2:i===2?.32:.65)*(.6+r),.45+.53*hash(k+12,seed),hash(seed+4,k+13)*6.283)
      }
    }
    for(const [i,{pos,shape}] of entries.entries()){
      const a=new THREE.InstancedBufferAttribute(new Float32Array(pos),4)
      const b=new THREE.InstancedBufferAttribute(new Float32Array(shape),3)
      for(const base of [bases[i],plane]){
        const g=new THREE.InstancedBufferGeometry()
        g.index=base.index
        for(const attr in base.attributes)g.setAttribute(attr,base.attributes[attr])
        g.setAttribute('anchor',a);g.setAttribute('shape',b)
        g.instanceCount=pos.length/4
        const mesh=new THREE.Mesh(g,base===plane?ao:materials[i])
        mesh.frustumCulled=false
        strip.add(mesh);geos.push(g)
      }
    }
  }
  return (z:number,under:boolean)=>{
    for(const s of strips)s.visible=!under&&Math.abs(z-s.userData.z)<22
  }
}
