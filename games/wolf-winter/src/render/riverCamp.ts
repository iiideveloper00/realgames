import * as THREE from 'three'
import type { Stage } from './stage'
import { GLSL_COMMON, U } from './shared'
import { height } from './field'
import { Logs } from './spring'

type Point={x:number;z:number}
export const spring={x:90,z:226}

// 兩圈碎岩讓近岸水線與山腰穴口連在同一片地形上。岩石沿用森林的法線與積雪。
export class RiverCamp {
  private rocks:THREE.InstancedMesh[]
  private trunk:THREE.InstancedMesh
  private pool:THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>
  private pose=new THREE.Object3D()
  constructor(stage:Stage,private tree:Point,home:Point,night:boolean){
    const scene=stage.scene
    const bark=(stage.spring.logs.mesh.material as THREE.MeshLambertMaterial).map!
    this.trunk=new Logs(scene,bark,1,true).mesh
    this.trunk.visible=true;this.trunk.count=1
    this.rocks=[0,1,2].map(k=>{
      const m=stage.forest.outcrops(19,k,k===2)
      m.count=0;m.receiveShadow=m.castShadow=true;scene.add(m);return m
    })
    const rock=(v:number,x:number,y:number,z:number,w:number,h:number,d:number,a:number)=>{
      const p=this.pose,m=this.rocks[v]
      p.position.set(x,y,z);p.rotation.set(.06*Math.sin(x),a,.11*Math.cos(z))
      p.scale.set(w,h,d);p.updateMatrix();m.setMatrixAt(m.count++,p.matrix)
    }
    for(let i=0;i<6;i++){
      const x=tree.x+18.2+2.42*i,z=tree.z+.29*Math.cos(i*2.4)
      rock(i%2,x,-.11,z,1.68+.22*Math.sin(i*7),.99,1.25+.23*Math.cos(i),i*1.81)
    }
    for(const [x,z,s,side] of [[home.x+2.4,home.z,1,1],[38.5,185.5,.84,-1]]){
      const y=height(x,z)
      rock(1,x+side*1.4,y+.52,z,1.6*s,2.44*s,2.9*s,.08)
      rock(0,x,y+1.94*s,z,1.63*s,1.12*s,3.14*s,.17)
      for(let i=0;i<10;i++){
        const t=i%2?1:-1,u=i/10,r=s*(1.46-u*.95)
        const X=x-side*(.28+u*2.6),Z=z+t*s*(2.6+u*1.45+.24*Math.sin(i*5))
        rock(i%3,X,height(X,Z)+r*.18,Z,r,r*(1.43+.35*Math.sin(i)),r*.94,i*2.44)
      }
    }
    if(night)for(let i=0;i<13;i++){
      const a=i*2.4,r=.51+.35*Math.cos(i*1.7)
      const x=spring.x+5.4*Math.sin(a),z=spring.z+3.86*Math.cos(a)
      rock(2,x,height(x,z),z,r*1.33,r,r*.9,a)
    }
    // 沿岸的回水和山泉共用一個材質。把地表高度放進頂點，岸邊自然露出。
    const geo=new THREE.PlaneGeometry(2,2,24,18)
    const p=geo.getAttribute('position'),x0=night?spring.x:47,z0=night?spring.z:186
    for(let i=0;i<p.count;i++){
      const x=x0+p.getX(i)*(night?7:10),z=z0-p.getY(i)*(night?5.4:7.3)
      p.setXYZ(i,x,height(x,z),z)
    }
    const mat=new THREE.ShaderMaterial({
      uniforms:{...U,tide:{value:0},hot:{value:+night}},transparent:true,depthWrite:false,
      vertexShader:`uniform float tide,hot,uTime; varying vec3 wp;varying vec2 bank;varying float depth;
        void main(){
          bank=uv*2.-1.;wp=position;
          float level=mix(tide,min(tide,.54),smoothstep(.01,.34,bank.x));
          wp.y=mix(level,position.y+.086,hot)+.023*sin(wp.x*2.3+uTime*2.+wp.z);
          depth=wp.y-position.y;
          gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
        }`,
      fragmentShader:`${GLSL_COMMON}
        #include <common>
        uniform float hot;varying vec3 wp;varying vec2 bank;varying float depth;
        void main(){
          vec2 q=wp.xz*.19;
          vec2 n=texture2D(uND,q+vec2(.02,.07)*uTime).rg+texture2D(uND,q.yx*1.9-uTime*.04).gr-1.;
          float r=length(bank)+.27*(texture2D(uNoise,q*.64).g-.5)+.06*n.x;
          float a=(1.-smoothstep(.69,.95,r))*smoothstep(0.,.12,depth+.045);
          vec3 N=normalize(vec3(n.x,.94,n.y)),V=normalize(cameraPosition-wp),R=reflect(-V,N);
          float F=pow(1.-max(0.,dot(V,N)),4.);
          vec3 c=mix(vec3(.026,.116,.131),vec3(.021,.21,.183),hot)*(.86+.32*n.x);
          c+=mix(hazeCol(R),uZen,smoothstep(.0,.7,R.y))*(.27+.79*F);
          c+=uSunCol*pow(max(0.,dot(R,uSunDir)),92.);
          c+=vec3(.4,.54,.56)*smoothstep(.59,.82,r+n.y*.27)*.49;
          gl_FragColor=vec4(applyFog(c,wp,cameraPosition),a*.89);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    })
    this.pool=new THREE.Mesh(geo,mat)
    scene.add(this.pool)
  }
  rise(k:number){this.pool.material.uniforms.tide.value=.39+1.01*k}
  fall(k:number){
    const p=this.pose,a=1.23*(1-k)-.009
    p.position.set(this.tree.x+9*Math.cos(a),.15+9*Math.sin(a),this.tree.z)
    p.rotation.set(0,0,a);p.scale.set(1,1,1.25);p.updateMatrix()
    this.trunk.setMatrixAt(0,p.matrix);this.trunk.instanceMatrix.needsUpdate=true
  }
  dispose(){
    for(const m of this.rocks){m.removeFromParent();m.dispose()}
    this.trunk.dispose()
    for(const m of [this.trunk,this.pool]){
      m.removeFromParent();m.geometry.dispose()
      if(!Array.isArray(m.material))m.material.dispose()
    }
  }
}
