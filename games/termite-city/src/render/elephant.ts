import * as T from 'three'
import {clamp,mix,tau} from '../core/math'
import {tile} from '../core/ktx'
import {beyond} from './mudmat'

const rings=14,sides=12
/** Skin four continuous, wrinkled limbs. A foot's world X is constant
 * throughout stance. Opposite limbs on a girdle are half a stride apart. */
export class Elephant {
  group=new T.Group()
  private legs=new T.BufferGeometry()
  private hide=new T.MeshStandardMaterial({color:0x74685f,roughness:.97})
  private belly=new T.Mesh(new T.SphereGeometry(1,32,18),this.hide)
  private feet=new T.InstancedMesh(new T.PlaneGeometry(44,37),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st; void main(){gl_FragColor=vec4(.13,.046,.012,.65*(1.-smoothstep(.17,.5,length(st-.5))));}`
  }),4)
  private stamp=new T.Object3D()
  private bristles=new T.BufferGeometry()
  constructor() {
    const skin=tile('hide'),grain=tile('hide_n')
    this.hide.onBeforeCompile=s=>{
      Object.assign(s.uniforms,{beyond,skin,grain})
      s.vertexShader='varying vec2 hideUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhideUV=uv;')
      s.fragmentShader='varying vec2 hideUV; uniform sampler2D skin,grain;\n'+s.fragmentShader
        .replace('#include <map_fragment>','diffuseColor.rgb*=(.3+1.5*texture2D(skin,hideUV).rgb)*(1.-.15*smoothstep(.35,.7,texture2D(grain,hideUV*vec2(.31,.23)).x)*pow(.5+.5*sin(61.*hideUV.y+5.*sin(7.*hideUV.x)+9.*texture2D(grain,hideUV*.17).y),6.));')
        // Light bounced off a sunlit plain fills the side turned from the sun.
        .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*vec3(.24,.27,.3)*(.35+.65*smoothstep(.0,2.6,hideUV.y));')
        .replace('#include <normal_fragment_maps>','normal=normalize(normal+.46*(texture2D(grain,hideUV).xyz-.5));')
    }
    const uv:number[]=[],idx:number[]=[]
    for(let leg=0;leg<4;leg++) for(let i=0;i<=rings;i++) for(let j=0;j<=sides;j++) {
      const k=uv.length/2
      uv.push(j/sides*2,i/rings*3)
      if (i<rings && j<sides) idx.push(k,k+sides+1,k+1,k+1,k+sides+1,k+sides+2)
    }
    this.legs.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(uv.length*1.5),3))
    this.legs.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    this.legs.setIndex(idx)
    const mesh=new T.Mesh(this.legs,this.hide)
    mesh.frustumCulled=this.feet.frustumCulled=false
    this.belly.scale.set(82,51,39)
    this.bristles.setAttribute('position',new T.BufferAttribute(new Float32Array(4*72*9),3))
    const hair=new T.Mesh(this.bristles,new T.MeshStandardMaterial({color:0x392829,side:T.DoubleSide}))
    hair.frustumCulled=false
    hair.receiveShadow=mesh.receiveShadow=this.belly.receiveShadow=true
    this.group.add(mesh,this.belly,this.feet,hair)
    this.stamp.rotation.x=-Math.PI/2
  }
  walk(t:number) {
    const phase=t/2.35,pace=43,body=phase*pace
    this.belly.position.set(body,164+1.8*Math.sin(phase*tau*2),2*Math.sin(phase*tau))
    const pos=this.legs.getAttribute('position')
    let index=0
    for (let leg=0;leg<4;leg++) {
      const fore=leg%2,side=leg<2?-1:1
      const cycle=phase+8-[0,.24,.5,.74][leg],u=cycle-Math.floor(cycle)
      const swing=clamp((u-.65)/.35),lift=Math.sin(Math.PI*swing)
      const hip=body+(fore?48:-46),z=side*(fore?20:18)
      const foot=hip+pace*(.325-u+swing*swing*(3-2*swing))
      this.stamp.position.set(foot,.24,z)
      this.stamp.scale.setScalar(1+lift*.4)
      this.stamp.updateMatrix()
      this.feet.setMatrixAt(leg,this.stamp.matrix)
      for (let i=0;i<=rings;i++) {
        const k=i/rings
        const flex=Math.sin(k*Math.PI)*(fore?-1:1)*(3.5+11*lift)
        const ankle=Math.sin(Math.min(1,k*4)*Math.PI)*lift*5
        const x=mix(foot,hip,k)+flex-ankle
        const y=mix(9*lift,142,k)
        const r=10+8*k*k+3.4*Math.exp(-i*i*.98)+1.3*Math.cos(k*14)+.4*Math.sin(i*6)
        for(let j=0;j<=sides;j++) {
          const a=tau*j/sides
          const muscle=1+.047*Math.cos(a*3+4*k)+.021*Math.sin(5*a-3*k)
          pos.setXYZ(index++,x+r*muscle*Math.cos(a),y+.28*Math.sin(3*a+i),z+r*muscle*.86*Math.sin(a))
        }
      }
    }
    const fur=this.bristles.attributes.position
    for (let i=0;i<288;i++) {
      const j=Math.floor(i/72)*(rings+1)*(sides+1)+(i*13%9)*(sides+1)+i*7%sides
      const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j),a=i*7%sides*tau/sides
      fur.setXYZ(i*3,x,y,z)
      fur.setXYZ(i*3+1,x+.08,y+.12,z+.07)
      fur.setXYZ(i*3+2,x+1.2*Math.cos(a),y-1.6-.6*Math.sin(i),z+1.2*Math.sin(a))
    }
    fur.needsUpdate=true
    this.bristles.computeVertexNormals()
    pos.needsUpdate=this.feet.instanceMatrix.needsUpdate=true
    this.legs.computeVertexNormals()
  }
}
