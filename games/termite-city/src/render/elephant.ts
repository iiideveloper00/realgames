import * as T from 'three'
import {clamp,tau} from '../core/math'
import {tile} from '../core/ktx'
import {beyond} from './mudmat'
import {moteVertex,moteFragment} from './fx'

// A warm veil with bounded optical depth, also on the distant walk-by.
function warmAir(s:{fragmentShader:string}) {
  s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`
    float haze=.055+.18*smoothstep(60.,270.,length(vViewPosition));
    gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.53,.31,.15),haze);
  `)
}
const rings=38,sides=26
/** Skin four continuous, wrinkled limbs. A foot's world X is constant
 * throughout stance. Opposite limbs on a girdle are half a stride apart. */
export class Elephant {
  group=new T.Group()
  private gait={value:0}
  private legs=new T.BufferGeometry()
  private hide=new T.MeshStandardMaterial({color:0x635b56,roughness:.97})
  private belly=new T.Mesh(new T.SphereGeometry(1,32,18),this.hide)
  private feet=new T.InstancedMesh(new T.PlaneGeometry(95,53),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st; void main(){vec2 p=st*2.-1.;p.y+=.055*sin(9.*p.x); float d=length(p);gl_FragColor=vec4(.038,.017,.009,.77*(1.-smoothstep(.12,.98,d)));}`
  }),4)
  private nails=new T.InstancedMesh(new T.SphereGeometry(1,10,6),
    new T.MeshStandardMaterial({color:0xb6a083,roughness:.69}),16)
  private dust=new T.Points(new T.BufferGeometry(),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`${moteVertex} varying float alpha;void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      spinMote(position.y/(10.+color.g*7.));
      alpha=color.r;
      gl_Position=projectionMatrix*p;
      gl_PointSize=min(98.,(4200.+3100.*color.g)/max(1.,-p.z));
    }`,vertexColors:true,
    fragmentShader:`${moteFragment} varying float alpha;void main(){
      float w=fluff();
      gl_FragColor=vec4(.69,.39,.16,alpha*w*w);
    }`
  }))
  private stamp=new T.Object3D()
  private bristles=new T.BufferGeometry()
  constructor() {
    this.dust.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(144*3),3))
    this.dust.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(144*3),3))
    this.dust.frustumCulled=this.nails.frustumCulled=false
    this.nails.material.onBeforeCompile=s=>{s.uniforms.beyond=beyond; warmAir(s)}
    this.group.add(this.nails,this.dust)
    const grain=tile('hide_n')
    this.hide.onBeforeCompile=s=>{
      Object.assign(s.uniforms,{beyond,grain})
      warmAir(s)
      s.vertexShader='varying vec2 hideUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhideUV=uv*vec2(3.1,1.95);')
      s.fragmentShader='varying vec2 hideUV; uniform sampler2D grain;\n'+s.fragmentShader
        .replace('#include <map_fragment>',`
          vec2 uvHide=hideUV+texture2D(grain,hideUV*.43).xy*.032;
          float grainMask=texture2D(grain,uvHide*1.64).y;
          float furrow=pow(.5+.5*sin(77.*uvHide.y+3.4*sin(11.*uvHide.x)+grainMask*5.),6.);
          diffuseColor.rgb*=(.84+.38*grainMask)*(1.-furrow*.26);
        `)
        // Light bounced off a sunlit plain fills the side turned from the sun.
        .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*vec3(.24,.27,.3)*(.35+.65*smoothstep(.0,2.6,hideUV.y));')
        .replace('#include <normal_fragment_maps>','vec3 nr=texture2D(grain,hideUV).rgb; roughnessFactor=.51+.45*nr.b; normal=normalize(normal+.46*vec3(nr.xy-.5,0.));')
    }
    const uv:number[]=[],idx:number[]=[],joint:number[]=[],tufts:number[]=[]
    for(let leg=0;leg<4;leg++) for(let i=0;i<=rings;i++) for(let j=0;j<=sides;j++) {
      const k=uv.length/2
      uv.push(j/sides*2,i/rings*3)
      joint.push(leg,i/rings,j*tau/sides,0)
      if (i<rings && j<sides) idx.push(k,k+sides+1,k+1,k+1,k+sides+1,k+sides+2)
    }
    this.legs.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(uv.length*1.5),3))
    this.legs.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    this.legs.setIndex(idx)
    this.legs.setAttribute('limb',new T.Float32BufferAttribute(joint,4))
    const legs=this.hide.clone()
    const deform=(m:T.MeshStandardMaterial|T.MeshDepthMaterial,fur:boolean,depth=false)=>{
      m.customProgramCacheKey=()=>depth?'elephant-depth':fur?'elephant-hair':'elephant-legs'
      m.onBeforeCompile=(s,r)=>{
        if (!fur && !depth) {
          this.hide.onBeforeCompile(s,r)
          s.vertexShader=s.vertexShader.replace('hideUV=uv*vec2(3.1,1.95);','hideUV=uv;')
          s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
            #include <color_fragment>
            float angle=hideUV.x*3.141593;
            float grit=texture2D(grain,hideUV*vec2(2.1,3.2)).g;
            float mudLine=.37+.084*sin(5.*angle)+.14*grit;
            float cake=1.-smoothstep(.04,mudLine,hideUV.y);
            float folds=hideUV.y*82.+2.6*sin(3.*angle+hideUV.y*7.)+1.9*grit;
            float weight=.31+.69*exp(-9.*pow(abs(hideUV.y-1.37),2.));
            diffuseColor.rgb*=1.-weight*.68*pow(.5+.5*cos(folds),6.);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.079,.033)*(.42+grit),.85*cake);
          `).replace('normal+.46*vec3','normal+vec3(0.,.28*weight*sin(folds),0.)+.64*vec3')
        }
        Object.assign(s.uniforms,{gait:this.gait,beyond})
        const gaitCode=`
            float leg=limb.x,k=limb.y,a=limb.z;
            float fore=mod(leg,2.),side=leg<2.?-1.:1.;
            float u=fract(gait-fore*.24-step(2.,leg)*.5);
            float sw=clamp((u-.65)/.35,0.,1.),lift=sin(3.141593*sw);
            float hip=gait*43.+mix(-46.,48.,fore);
            float foot=hip+43.*(.325-u+sw*sw*(3.-2.*sw));
            float flex=sin(k*3.141593)*(1.-2.*fore)*(3.5+11.*lift);
            float x=mix(foot,hip,k)+flex-sin(min(1.,k*4.)*3.141593)*lift*5.;
            float y=mix(9.*lift,142.,k);
            float i=k*14.;
            float radius=(10.+8.*k*k+3.4*exp(-i*i*.98)+1.3*cos(k*14.)+.4*sin(i*6.))*
              (1.+.047*cos(a*3.+4.*k)+.021*sin(5.*a-3.*k));
            float knee=exp(-138.*(k-.46)*(k-.46));
            float ankle=exp(-385.*(k-.157)*(k-.157));
            float crease=k*146.+2.1*sin(3.*a+k*17.);
            radius+=knee*(1.96+.98*cos(a))+1.28*ankle+.34*sin(crease)*(.42+knee+ankle);
            x+=knee*(1.-2.*fore)*2.35;
            float tilt=(hip-foot+3.14*cos(3.14159*k)*(1.-2.*fore)*(3.5+11.*lift))/142.;
            vec3 objectNormal=normalize(vec3(cos(a),.16*sin(k*14.)-.11*k+.46*exp(-i)
              -tilt*cos(a)-.19*cos(crease)*(.42+knee+ankle),sin(a)/.86));
            vec3 skinPos=vec3(x+radius*cos(a),y+.28*sin(3.*a+i),side*mix(18.,20.,fore)+radius*.86*sin(a));
            if(limb.w==1.) skinPos+=vec3(.09,.11,.08);
            if(limb.w==2.) skinPos+=vec3(1.2*cos(a),-1.6-.6*sin(a*11.),1.2*sin(a));
          `
        s.vertexShader='attribute vec4 limb; uniform float gait;\n'+s.vertexShader
          .replace('#include <beginnormal_vertex>',depth?'':gaitCode)
          .replace('#include <begin_vertex>',(depth?gaitCode:'')+'vec3 transformed=skinPos;')
      }
    }
    deform(legs,false)
    const mesh=new T.Mesh(this.legs,legs)
    mesh.frustumCulled=this.feet.frustumCulled=false
    this.belly.scale.set(82,51,39)
    this.bristles.setAttribute('position',new T.BufferAttribute(new Float32Array(4*72*9),3))
    const hair=new T.Mesh(this.bristles,new T.MeshStandardMaterial({color:0x392829,side:T.DoubleSide}))
    for(let i=0;i<288;i++) for(let j=0;j<3;j++)
      tufts.push(Math.floor(i/72),(i*13%9)/rings,(i*7%sides)*tau/sides,j)
    this.bristles.setAttribute('limb',new T.Float32BufferAttribute(tufts,4))
    deform(hair.material,true)
    hair.frustumCulled=false
    hair.receiveShadow=mesh.receiveShadow=this.belly.receiveShadow=true
    this.group.add(mesh,this.belly,this.feet,hair)
    // Cast the animated limbs into the same map as the mound, with their
    // actual gait instead of the undeformed zero-filled position attribute.
    const shadow=new T.MeshDepthMaterial()
    deform(shadow,false,true)
    mesh.customDepthMaterial=shadow
    mesh.castShadow=this.belly.castShadow=true
    this.legs.addEventListener('dispose',()=>shadow.dispose())
    this.stamp.rotation.x=-Math.PI/2
  }
  walk(t:number) {
    const phase=t/2.35,pace=43,body=phase*pace
    this.belly.position.set(body,164+1.8*Math.sin(phase*tau*2),2*Math.sin(phase*tau))
    this.gait.value=phase
    for (let leg=0;leg<4;leg++) {
      const fore=leg%2,side=leg<2?-1:1
      const cycle=phase+8-[0,.24,.5,.74][leg],u=cycle-Math.floor(cycle)
      const swing=clamp((u-.65)/.35),lift=Math.sin(Math.PI*swing)
      const hip=body+(fore?48:-46),z=side*(fore?20:18)
      const foot=hip+pace*(.325-u+swing*swing*(3-2*swing))
      for(let j=0;j<4;j++) {
        const a=(j-1.5)*.56+.24*side
        this.stamp.position.set(foot+14.18*Math.cos(a),9*lift+2.06,z+12.33*Math.sin(a))
        this.stamp.rotation.set(0,-a,-.19)
        this.stamp.scale.set(1.81,2.16+.44*Math.cos(j*2),2.58)
        this.stamp.updateMatrix()
        this.nails.setMatrixAt(leg*4+j,this.stamp.matrix)
      }
      const dust=this.dust.geometry.attributes
      for(let j=0;j<36;j++){
        const i=36*leg+j,a=i*2.4,age=clamp((u-.003*(j%9))*3.1)
        const radius=9+Math.sqrt(age)*(13+j%7)
        dust.position.setXYZ(i,foot+radius*Math.cos(a)-age*5,1+age*(3+j%8),z+radius*Math.sin(a))
        dust.color.setXYZ(i,.37*Math.sin(Math.PI*age)*(1-age),age,0)
      }
      this.stamp.rotation.set(-Math.PI/2,0,0)
      this.stamp.rotateZ(-.52)
      this.stamp.position.set(foot-10,.24,z-5.6)
      this.stamp.scale.set(1-.12*lift,1-.16*lift,1)
      this.stamp.updateMatrix()
      this.feet.setMatrixAt(leg,this.stamp.matrix)
    }
    this.dust.geometry.attributes.position.needsUpdate=true
    this.dust.geometry.attributes.color.needsUpdate=true
    this.nails.instanceMatrix.needsUpdate=true
    this.feet.instanceMatrix.needsUpdate=true
  }
}
