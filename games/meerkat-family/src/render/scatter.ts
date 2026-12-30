import * as T from 'three'
import {ground,rng,openings} from '../game/world'
import {patch} from './shared'
import type {Maps} from './ktx'

// Stable cell identities: walking across a cell replaces one strip at the distant edge.
// Each piece and its contact patch share one 8-byte attribute, including the update range.
function strip(g:T.BufferGeometry,a:T.InstancedBufferAttribute){
  const out=new T.InstancedBufferGeometry()
  out.setIndex(g.index)
  for(const [key,attr] of Object.entries(g.attributes))out.setAttribute(key,attr)
  out.setAttribute('site',a);out.instanceCount=a.count
  return out
}
function leaf(){
  const p=[],uv=[],ix=[]
  for(let i=0;i<4;i++){
    const t=i/3
    for(let k=-1;k<=1;k++){
      p.push(k*(.012+.14*Math.sin(t*Math.PI)),.045*k*k+.11*t*t+.05*Math.sin(t*4+k),t-.5)
      uv.push((k+1)*.5,t)
      const j=i*3+k+1
      if(i&&k>-1)ix.push(j-4,j-1,j,j-4,j,j-3)
    }
  }
  const g=new T.BufferGeometry().setIndex(ix)
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
  return g
}
function stalk(root:boolean){
  const g=new T.CylinderGeometry(.011,root?.068:.039,1,4,3,true).rotateX(Math.PI/2)
  const p=g.attributes.position
  for(let j=0;j<p.count;j++){
    const z=p.getZ(j)
    p.setXY(j,p.getX(j)+Math.sin(8*z)*(root?.119:.046),p.getY(j)+.042+.04*Math.cos(7*z))
  }
  g.computeVertexNormals()
  return g
}
const head='attribute vec4 site; varying vec2 markUV;'
const start=`
  float a=mod(site.w,16.)*.39269908;
  mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
  float size=floor(site.w/16.)*.001;
  markUV=uv-.5;
`
const place=`
  transformed.x*=.72+.62*fract(site.x*.431);
  transformed.z*=.69+.62*fract(site.z*.317);
  transformed.xz=rot*transformed.xz;
  transformed=site.xyz/vec3(192.,512.,192.)+transformed*size;
`
export class Scatter {
  private chunks:{mesh:T.Mesh;attr:T.InstancedBufferAttribute;side:number;cell:number;size:number;id:number;cx:number;cz:number}[]=[]
  constructor(root:T.Group,m:Maps){
    const shape=(name:string,g:T.BufferGeometry,map:T.Texture,tint:number,size:number,side:number,cell:number,width:number)=>{
      const attr=new T.InstancedBufferAttribute(new Int16Array(side*side*4),4).setUsage(T.DynamicDrawUsage)

      const mat=patch(new T.MeshLambertMaterial({map,color:tint,side:T.DoubleSide}),{
        key:'debris',vertHead:head,vert:{
          beginnormal_vertex:start+'vec3 objectNormal=normal;objectNormal.xz=rot*objectNormal.xz;',
          begin_vertex:'#C\n'+place
        },frag:{normal_fragment_maps:`vec3 fine=texture2D(uND,vMapUv*1.73).rgb;
          normal=normalize(normal+vec3(fine.rg-.5,0.)*.48);
          diffuseColor.rgb*=.76+.39*texture2D(uNoise,vWP.xz*1.4).r;`,
          lights_fragment_end:'reflectedLight.directDiffuse+=SUN*gSh*.025*(1.-fine.b)*pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+directionalLights[0].direction))),18.);'}
      })
      const mesh=new T.Mesh(strip(g,attr),mat)
      this.chunks.push({mesh,attr,side,cell,size,id:this.chunks.length+1,cx:999,cz:999})
      mesh.userData.scan=name;mesh.frustumCulled=false;mesh.receiveShadow=true
      const shade=patch(new T.MeshBasicMaterial({color:0x411d13,transparent:true,opacity:.59,depthWrite:false}),{
        key:'scatter-ao',vertHead:head,vert:{begin_vertex:'#C\n'+start+place},
        fragHead:'varying vec2 markUV;',frag:{map_fragment:'diffuseColor.a*=1.-smoothstep(.01,.46,length(markUV*vec2(.97,1.16))+.09*(texture2D(uNoise,vWP.xz*2.).g-.5));'}
      })
      const ao=new T.Mesh(strip(new T.PlaneGeometry(width,1.46).rotateX(-Math.PI/2).translate(0,.025,0),attr),shade)
      ao.userData.scan=name;ao.frustumCulled=false;root.add(mesh,ao)
    }
    const stone=new T.IcosahedronGeometry(.5,0).scale(1,.67,.86).translate(0,.086,0)
    shape('pebble',stone,m.clay,0xb8a394,.21,15,.98,1.53)
    shape('clod',new T.DodecahedronGeometry(.47,0).scale(.82,.58,1),m.soil,0xf9c29c,.24,5,1.66,1.34)
    shape('twig',stalk(false),m.bark,0xffebd9,.71,7,2.28,.29)
    shape('dryLeaf',leaf(),m.bark,0xe2cd83,.32,7,1.82,.59)
    shape('root',stalk(true),m.bark,0xc9996c,.53,6,2.4,.52)
    shape('anthill',new T.LatheGeometry([new T.Vector2(.49,-.06),new T.Vector2(.23,.12),new T.Vector2(.11,.16),new T.Vector2(.06,.04)],10),m.soil,0xffc28f,1.04,3,6.4,1.38)
  }
  // Reuse the rolling cell positions, including their contact shadows. The
  // scanned boulder stays in memory and is normalized only for loose stones.
  stones(source:T.BufferGeometry,map:T.Texture){
    const {mesh,attr}=this.chunks.find(c=>c.mesh.userData.scan==='clod')!
    const g=source.clone()
    g.computeBoundingBox()
    const b=g.boundingBox!,c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3())
    g.translate(-c.x,-b.min.y-.22*s.y,-c.z).scale(1/s.x,.69/s.y,.92/s.z)
    mesh.geometry.dispose();mesh.geometry=strip(g,attr)
    const mat=mesh.material as T.MeshLambertMaterial
    mat.map=map;mat.color.setRGB(1.06,1.01,.91)
  }
  update(px:number,pz:number){
    for(const c of this.chunks){
      if(!c.mesh.visible)continue
      const {attr,cell,side,size,id}=c,cx=Math.floor(px/cell),cz=Math.floor(pz/cell)
      if(cx===c.cx&&cz===c.cz)continue
      const half=side>>1
      for(let i=0;i<side;i++)for(let j=0;j<side;j++){
        const x=cx+i-half,z=cz+j-half
        if(x>=c.cx-half&&x<c.cx-half+side&&z>=c.cz-half&&z<c.cz-half+side)continue
        const k=((x%side+side)%side)*side+(z%side+side)%side
        const R=rng(Math.imul(x,73856093)^Math.imul(z,19349663)^Math.imul(id,83492791))
        const u=(x+R())*cell,v=(z+R())*cell
        const clear=openings.some(o=>(u-o.x)**2+(v-o.z)**2<.35)
        const mm=clear?0:Math.round(size*(320+R()**2*940))
        attr.setXYZW(k,Math.round(u*192),Math.round((ground(u,v)+.008)*512),Math.round(v*192),mm*16+Math.floor(R()*16))
        attr.addUpdateRange(k*4,4)
      }
      attr.needsUpdate=true;c.cx=cx;c.cz=cz
    }
  }
}
