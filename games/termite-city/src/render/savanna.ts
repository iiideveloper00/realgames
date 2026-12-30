import * as T from 'three'
import {rng,tau} from '../core/math'
import {beyond,mud,clock} from './mudmat'
import {tile} from '../core/ktx'
import {look} from './look'

const HAZE=0xe9bb83
/** A photographic horizon that stays level with the eye, and grass that bends
 * in the wind. The panorama already holds the distant field and trees. */
export function savanna(scene:T.Scene,high=false) {
  const dawn={value:high?0:-1}
  const random=rng(826)
  scene.background=new T.Color(0xf3cf9c)
  scene.fog=new T.FogExp2(HAZE,look.horizon*2.14)
  const landscape=`
      uniform sampler2D photo;
      uniform float ready,dawn;
      uniform sampler2D storm;
      uniform float cloud,overcast;
      vec3 landscape(vec3 d){
        float lift=atan(d.y,length(d.xz));
        // The mirrored strip turns back well outside the title view.
        float turn=fract((atan(d.x,-d.z)+.3)*.294+.25)*2.;
        // The outermost trees are cut in half on the plate, so stop short of them.
        float around=mix(.03,.885,1.-abs(turn-1.));
        float elevation=lift+${high?'.158':'0.'};
        float v=.505+1.2*elevation/(1.+2.15*max(0.,-elevation));
        vec3 air=mix(vec3(.93,.74,.52),vec3(.62,.66,.68),smoothstep(.2,1.,lift));
        vec2 uv=vec2(around,clamp(v,.01,.99));
        vec3 y=air;
        if(cloud<1.) {
          vec3 pano=texture2D(photo,uv).rgb;
          y=clamp(mix(air,pano,ready*(1.-smoothstep(.24,.4,lift))),0.,.93);
        }
        if(cloud>0.) {
          vec3 rain=texture2D(storm,uv).rgb;
          y=mix(y,mix(rain,vec3(.13,.14,.28),smoothstep(.24,.46,lift)),cloud);
        }
        y=mix(y,vec3(.68,.74,.82),overcast*smoothstep(.0,.3,lift));
        if (dawn>=0.) {
          float arc=distance(d,normalize(vec3(-.3,.015+.13*dawn,-1.)));
          y=mix(y,y*vec3(.93,.76,.78)+vec3(.05,.015,.05),.6*(1.-dawn));
          y+=vec3(1.,.67,.25)*(.8*(1.-smoothstep(.034,.046,arc))+.3*exp(-6.*arc));
          y=min(y,vec3(.985));
        }
        // Preserve the grass in both panoramas below the horizon.
        float mist=(1.-cloud*.72)*(1.-smoothstep(-.34,-.04,elevation))*smoothstep(-.52,-.12,elevation);
        y=mix(y,vec3(.58,.39,.19),mist*.21);
        // Undo the film curve of the final pass, so the photograph stays itself.
        vec3 b=.59*y-.03,a=2.43*y-2.51;
        return (-b-sqrt(max(vec3(0.),b*b-.56*a*y)))/(2.*a)/${look.exposure};
      }`
  const sky=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{dawn,photo:tile('pano_gold'),ready:{value:1},
      storm:tile('pano_storm'),cloud:{value:0},overcast:{value:0}},
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);
        gl_Position.z=gl_Position.w;
      }`,
    fragmentShader:`
      varying vec3 ray;
      ${landscape}
      void main(){ gl_FragColor=vec4(landscape(normalize(ray)),1.); }`
  })
  const horizon=new T.Mesh(new T.SphereGeometry(150,40,20),sky)
  horizon.renderOrder=100
  horizon.frustumCulled=false
  scene.add(horizon)
  const floor=mud('floor')
  // Match the sky's exact ray at the outer edge, including the sunset.
  const compile=floor.onBeforeCompile
  if(high) floor.customProgramCacheKey=()=>'savanna-floor'
  floor.onBeforeCompile=(s,r)=>{
    compile.call(floor,s,r)
    Object.assign(s.uniforms,sky.uniforms)
    // Outside the blend band the panorama completely replaces the lit soil.
    s.fragmentShader=landscape+'\n'+s.fragmentShader.replace('vec3 N=normalize(wn);',`
      float reach=length(wp.xz);
      if(reach>=${high?'365.':'168.'}) {
        gl_FragColor=vec4(landscape(normalize(wp-cameraPosition)),1.);
        return;
      }
      vec3 N=normalize(wn);`).replace('#include <fog_fragment>',`
      #include <fog_fragment>
      ${high?'':'if(reach>48.)'} {
      vec3 hay=landscape(normalize(wp-cameraPosition));
      ${high?`
      gl_FragColor.rgb=mix(gl_FragColor.rgb*vec3(.63,.61,.38),hay,.44+.56*smoothstep(85.,365.,reach));`:`
      gl_FragColor.rgb=mix(gl_FragColor.rgb,hay,smoothstep(48.,168.,reach));`}
      }
    `)
  }
  const land=new T.Mesh(high?new T.CircleGeometry(420,64):new T.PlaneGeometry(520,180),floor)
  land.rotation.x=-Math.PI/2
  land.position.set(0,-.12,high?0:-90.3)
  land.receiveShadow=true
  land.renderOrder=10
  scene.add(land)
  const near=new T.Mesh(new T.PlaneGeometry(200,22),land.material)
  near.rotation.x=-Math.PI/2
  near.position.set(-159,-.12,10)
  near.receiveShadow=true
  near.renderOrder=10
  if (!high) scene.add(near)
  else near.geometry.dispose()

  const dummy=new T.Object3D(),tint=new T.Color()
  /** Grass never stands on the sliced faces or inside the trunk of the tower. */
  const spot=(far:number)=>{
    if (high) {
      const a=tau*random(),r=62+Math.pow(random(),1.25)*(far>60?270:110)
      return [r*Math.cos(a),r*Math.sin(a)]
    }
    for (;;) {
      const x=random()*(far>60?330:200)-(far>60?160:85),z=20-random()*far
      if (z>-1.4 && x>-6) continue
      if (Math.hypot(x,z)<21) continue
      return [x,z]
    }
  }
  const blades=new T.InstancedMesh(clump(random),
    new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,alphaToCoverage:true,roughness:.68}),high?233:272)
  sway(blades.material as T.Material,.2)
  for (let i=0;i<blades.count;i++) {
    const [x,z]=spot(i%3?38:75)
    dummy.position.set(x,-.19,z)
    dummy.rotation.set(0,random()*tau,0)
    const s=(.78+random()*1.22)*(high?5.4:1.17)
    dummy.scale.set(s,s*(.8+random()*.7),s)
    dummy.updateMatrix()
    blades.setMatrixAt(i,dummy.matrix)
    blades.setColorAt(i,tint.setHSL(.085+random()*.094,.46+random()*.24,.39+random()*.22))
  }
  blades.receiveShadow=true
  scene.add(blades)
  // No photograph on the floor, no billboard quads. Loose seed heads
  // thin out toward the horizon, where aerial perspective takes over.
  const middle=new T.InstancedMesh(clump(random,5,2),
    new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86,alphaToCoverage:true}),high?865:550)
  sway(middle.material,.16)
  for(let i=0;i<middle.count;i++){
    const [x,z]=spot(84)
    const s=(.71+random()**2*1.45)*(high?5.4:1.3)
    dummy.position.set(x,-.24,z)
    dummy.rotation.set(0,random()*tau,0)
    dummy.scale.set(s*1.6,s,s*1.6)
    dummy.updateMatrix()
    middle.setMatrixAt(i,dummy.matrix)
    middle.setColorAt(i,tint.setHSL(.085+random()*.09,.39+random()*.33,.36+.24*random()))
  }
  scene.add(middle)
  if(high) {
    // Keep only the distant trees already present in the panorama.
    // Mature stalks beside the mound can reach above the playable rim.
    const thicket=new T.InstancedMesh(clump(random,6,6),
      new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.62,alphaToCoverage:true}),48)
    sway(thicket.material,.12)
    for(let i=0;i<thicket.count;i++){
      const a=i*.54+random()*.5,r=58+random()*27
      dummy.position.set(Math.cos(a)*r,-.4,Math.sin(a)*r)
      dummy.rotation.set(0,a+random(),0)
      dummy.scale.set(8+random()*4,11+random()*13,9)
      dummy.updateMatrix()
      thicket.setMatrixAt(i,dummy.matrix)
      thicket.setColorAt(i,tint.setHSL(.084+.035*random(),.39,.31+.13*random()))
    }
    scene.add(thicket)
  }
  const shade=(k:number)=>{middle.material.color.setScalar(.74+.26*k)}
  return {floor,dawn,shade,overcast:sky.uniforms.overcast,storm(strength:number) {
    sky.uniforms.cloud.value=strength
  },releaseStorm() { sky.uniforms.cloud.value=0 },dispose() { /* shared KTX2 library */ }}
}
/** Wind in the vertex shader, and veins and broken edge highlights in the fragment shader. */
function sway(material:T.Material,amount:number) {
  material.onBeforeCompile=s=>{
    s.uniforms.wind=clock
    s.uniforms.beyond=beyond
    s.vertexShader='uniform float wind;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float gust=sin(wind*1.35+instanceMatrix[3].x*.19+instanceMatrix[3].z*.27)
        +.5*sin(wind*2.9+instanceMatrix[3].x*.6);
      transformed.x+=${amount}*uv.y*uv.y*gust;
    `)
    if (amount>.12) {
      s.vertexShader='varying vec2 bladeUV;\n'+s.vertexShader.replace('float gust=', 'bladeUV=uv; float gust=')
      s.fragmentShader='varying vec2 bladeUV;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
        float rib=sin(bladeUV.x*41.+bladeUV.y*1.7);
        float keel=1.-smoothstep(.026,.105,abs(bladeUV.x-.5));
        float fuzz=smoothstep(.38,.49,abs(bladeUV.x-.5))*pow(.5+.5*sin(395.*bladeUV.y+rib),5.);
        diffuseColor.rgb*=.95+.32*keel+.21*fuzz;
        normal=normalize(normal+vec3(.21*(bladeUV.x-.5),0.,.07*keel));
        roughnessFactor=.59+.17*bladeUV.y+.05*rib;
        normal=normalize(normal+vec3(.057*rib,.02*bladeUV.y,0.));
        diffuseColor.rgb*=.92+.08*rib;
      `)
    }
  }
  material.customProgramCacheKey=()=>'sway'+amount
}
/** Ground, tufts and loose grass for the side the sliced view leaves open. */
export function meadow(group:T.Group,floor:T.MeshStandardMaterial) {
  const random=rng(77),dummy=new T.Object3D(),tint=new T.Color()
  const land=new T.Mesh(new T.PlaneGeometry(520,90),floor)
  land.rotation.x=-Math.PI/2
  land.position.set(0,-.14,44.6)
  land.receiveShadow=true
  land.renderOrder=10
  group.add(land)
  const blades=new T.InstancedMesh(clump(random),
    new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,alphaToCoverage:true,roughness:.68}),260)
  sway(blades.material as T.Material,.2)
  for (let i=0;i<blades.count;i++) {
    let x=0,z=0
    do {
      x=random()*150-75
      z=random()*62-6
    } while (Math.hypot(x,z)<22+random()*8 || (Math.abs(x)<10 && z>34))
    dummy.position.set(x,-.19,z)
    dummy.rotation.set(0,random()*tau,0)
    const s=.6+random()*.8
    dummy.scale.set(s,s*(.6+random()*.6),s)
    dummy.updateMatrix()
    blades.setMatrixAt(i,dummy.matrix)
    blades.setColorAt(i,tint.setHSL(.085+random()*.094,.46+random()*.24,.39+random()*.22))
  }
  blades.receiveShadow=true
  group.add(blades)
}
/** Tapered, arching blades. Dark at the root, sunlit at the tip. */
function clump(random:()=>number,blades=10,steps=5) {
  const pos:number[]=[],color:number[]=[],uv:number[]=[],index:number[]=[],normal:number[]=[]
  for (let i=0;i<blades;i++) {
    const a=random()*tau,h=3.1+random()*4.9,lean=.36+random()*2.66,w=.038+random()**2*.123
    const stalk=steps===6 && i%2===0
    const x0=(random()-.5)*1.5,z0=(random()-.5)*1.5
    const start=pos.length/3
    if(stalk) {
      // One continuous tapered stem. The last two rings support a short ear.
      const c=Math.cos(a),d=Math.sin(a),sides=5
      for(let j=0;j<=steps+2;j++) {
        const t=j<=steps?j/steps:1+.05*(j-steps)
        const axis=.42*t*t,r=j===steps+2?.002:.031-.017*t
        for(let k=0;k<sides;k++) {
          const angle=k*tau/sides,nx=Math.cos(angle),nz=Math.sin(angle)
          pos.push(x0+c*axis+nx*r,h*t,z0+d*axis+nz*r)
          normal.push(nx,-.84*t*(nx*c+nz*d)/h,nz)
          uv.push(.5,Math.min(t,1))
          color.push(.3+.78*t,.22+.72*t,.1+.46*t)
          if(j) {
            const v=start+j*sides+k,w=start+j*sides+(k+1)%sides
            index.push(v-sides,v,w,w,w-sides,v-sides)
          }
        }
      }
      for(let k=0;k<7;k++) {
        const t=1+k*.012,axis=.42*t*t,v=pos.length/3
        const x=x0+c*axis,z=z0+d*axis,y=h*t
        const side=k%2?1:-1
        for(const [u,l] of [[0,0],[.014,.05],[.034,.075],[.021,.012]]) {
          pos.push(x-d*l*side+c*u,y+h*u,z+c*l*side+d*u)
          normal.push(c,.35,d);uv.push(.5,1);color.push(1.22,1.01,.63)
        }
        index.push(v,v+1,v+2,v,v+2,v+3)
      }
      continue
    }
    for (let j=0;j<=steps;j++) {
      const t=j/steps,out=lean*t*t+.12*Math.sin(t*5+i)*t
      const r=w*(1-t**1.7*.993)
      const twist=a+.87*t*Math.sin(i*35)
      const x=x0+Math.cos(a)*out,z=z0+Math.sin(a)*out,y=h*(t-.076*t*t*lean)
      pos.push(x-Math.sin(twist)*r,y,z+Math.cos(twist)*r,x+Math.sin(twist)*r,y,z-Math.cos(twist)*r)
      const c=.22+.88*t
      for (let k=0;k<2;k++) {
        color.push(c,c*(.8+.12*t),c*(.5+.12*t))
        uv.push(k,t)
        normal.push(Math.cos(twist),.24+.39*t,Math.sin(twist))
      }
      if (j) index.push(start+j*2-2,start+j*2-1,start+j*2,start+j*2-1,start+j*2+1,start+j*2)
    }
    if(steps===5 && i%2===0) for(let k=1;k<=4;k++){
      const j=start+2*k,v=pos.length/3
      const x=pos[j*3],y=pos[j*3+1],z=pos[j*3+2]
      pos.push(x,y,z,x,y+.027,z,x-.087*Math.sin(a),y+.16,z+.087*Math.cos(a))
      for(let n=0;n<3;n++){
        normal.push(Math.cos(a),.34,Math.sin(a))
        uv.push(0,k/steps)
        color.push(1.45,1.37,1.2)
      }
      index.push(v,v+1,v+2)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  g.setAttribute('color',new T.Float32BufferAttribute(color,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(index)
  return g
}
