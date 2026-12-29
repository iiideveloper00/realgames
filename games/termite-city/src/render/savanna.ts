import * as T from 'three'
import {rng,tau} from '../core/math'
import {beyond,mud,clock} from './mudmat'
import {look} from './look'

const HAZE=0xe9bb83
/** A photographic horizon that stays level with the eye, and grass that bends
 * in the wind. The panorama already holds the distant field and trees. */
export function savanna(scene:T.Scene,high=false) {
  const dawn={value:high?0:-1}
  const owned:T.Texture[]=[]
  let tuftMaterial:T.MeshBasicMaterial|undefined,shaded=1
  let disposed=false
  const random=rng(826)
  scene.background=new T.Color(0xf3cf9c)
  scene.fog=new T.FogExp2(HAZE,look.horizon)
  const sky=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{dawn,photo:{value:new T.Texture()},ready:{value:0},
      storm:{value:new T.Texture()},cloud:{value:0},overcast:{value:0}},
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 ray;
      uniform sampler2D photo;
      uniform float ready,dawn;
      uniform sampler2D storm;
      uniform float cloud,overcast;
      void main(){
        vec3 d=normalize(ray);
        float lift=atan(d.y,length(d.xz));
        // The mirrored strip turns back well outside the title view.
        float turn=fract((atan(d.x,-d.z)+.3)*.294+.25)*2.;
        // The outermost trees are cut in half on the plate, so stop short of them.
        float around=mix(.03,.885,1.-abs(turn-1.));
        float v=.505+lift*1.2;
        vec3 air=mix(vec3(.93,.74,.52),vec3(.62,.66,.68),smoothstep(.2,1.,lift));
        vec3 pano=texture2D(photo,vec2(around,clamp(v,.01,.99))).rgb;
        vec3 y=clamp(mix(air,pano,ready*(1.-smoothstep(.24,.4,lift))),0.,.93);
        vec3 rain=texture2D(storm,vec2(around,clamp(v,.01,.99))).rgb;
        y=mix(y,mix(rain,vec3(.13,.14,.28),smoothstep(.24,.46,lift)),cloud);
        y=mix(y,vec3(.68,.74,.82),overcast*smoothstep(.0,.3,lift));
        if (dawn>=0.) {
          float arc=distance(d,normalize(vec3(-.3,.015+.13*dawn,-1.)));
          y=mix(y,y*vec3(.93,.76,.78)+vec3(.05,.015,.05),.6*(1.-dawn));
          y+=vec3(1.,.67,.25)*(.8*(1.-smoothstep(.034,.046,arc))+.3*exp(-6.*arc));
          y=min(y,vec3(.985));
        }
        // Undo the film curve of the final pass, so the photograph stays itself.
        vec3 b=.59*y-.03,a=2.43*y-2.51;
        gl_FragColor=vec4((-b-sqrt(max(vec3(0.),b*b-.56*a*y)))/(2.*a)/${look.exposure},1.);
      }`
  })
  const loader=new T.TextureLoader()
  function image(name:string,apply:(tex:T.Texture)=>void) {
    const img=loader.load('./tex/'+name+'.webp',t=>{
      if (disposed) return t.dispose()
      t.colorSpace=T.SRGBColorSpace
      apply(t)
    },undefined,()=>{})
    owned.push(img)
  }
  image('pano_gold',t=>{
    t.wrapS=T.MirroredRepeatWrapping
    sky.uniforms.photo.value=t
    sky.uniforms.ready.value=1
  })
  const horizon=new T.Mesh(new T.SphereGeometry(150,40,20),sky)
  horizon.renderOrder=-100
  horizon.frustumCulled=false
  scene.add(horizon)
  const land=new T.Mesh(high?new T.CircleGeometry(420,64):new T.PlaneGeometry(520,62),high?turf(sky.uniforms):mud('floor'))
  land.rotation.x=-Math.PI/2
  land.position.set(0,-.12,high?0:-31.3)
  land.receiveShadow=true
  scene.add(land)
  const near=new T.Mesh(new T.PlaneGeometry(200,22),land.material)
  near.rotation.x=-Math.PI/2
  near.position.set(-159,-.12,10)
  near.receiveShadow=true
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
    new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),high?410:330)
  sway(blades.material as T.Material,.2)
  for (let i=0;i<blades.count;i++) {
    const [x,z]=spot(i%3?38:75)
    dummy.position.set(x,.1,z)
    dummy.rotation.set(0,random()*tau,0)
    const s=(.7+random()*.9)*(high?4:1)
    dummy.scale.set(s,s*(.8+random()*.7),s)
    dummy.updateMatrix()
    blades.setMatrixAt(i,dummy.matrix)
    blades.setColorAt(i,tint.setHSL(.085+random()*.035,.55+random()*.2,.5+random()*.2))
  }
  blades.receiveShadow=true
  scene.add(blades)
  function grass(map:T.Texture) {
    const card=new T.PlaneGeometry(1,1,1,2)
    card.translate(0,.36,0)
    const material=new T.MeshBasicMaterial({map,alphaTest:.42,side:T.DoubleSide,color:new T.Color(1.12,.74,.36)})
    sway(material,.025)
    const tufts=new T.InstancedMesh(card,material,high?1500:460)
    const list=Array.from({length:tufts.count},(_,i)=>spot(i%4?82:36)).sort((a,b)=>b[1]-a[1])
    list.forEach(([x,z],i)=>{
      dummy.position.set(x,0,z)
      dummy.rotation.set(0,high?random()*tau:random()*.8-.4,0)
      const s=(5+random()*4.5)*(high?4.6:1)
      dummy.scale.set((random()<.5?1:-1)*s*(1.1+random()*.7),s*(.75+random()*.4),1)
      dummy.updateMatrix()
      tufts.setMatrixAt(i,dummy.matrix)
      const shade=.62+random()*.42
      tufts.setColorAt(i,tint.setRGB(shade,shade*(.93+random()*.07),shade*.9))
    })
    scene.add(tufts)
    tuftMaterial=material
    material.color.multiplyScalar(shaded)
  }
  if (high) {
    // Keep the map define present from warm-up, even on a slow connection.
    const card=new T.Texture()
    owned.push(card)
    grass(card)
    image('tuft',tex=>{ card.copy(tex); card.needsUpdate=true })
  } else image('tuft',grass)
  let loaded=false,stormGeneration=0
  /** Unlit cut-out grass follows the evening by hand. */
  const shade=(k:number)=>{
    tuftMaterial?.color.multiplyScalar(k/shaded)
    shaded=k
  }
  return {dawn,shade,overcast:sky.uniforms.overcast,storm(strength:number) {
    if (!loaded && strength>0) {
      loaded=true
      const current=++stormGeneration
      image('pano_storm',tex=>{
        if (current!==stormGeneration) { tex.dispose(); return }
        sky.uniforms.storm.value=tex
      })
    }
    sky.uniforms.cloud.value=sky.uniforms.storm.value.image?strength:0
  },releaseStorm() {
    loaded=false
    stormGeneration++
    const old=sky.uniforms.storm.value
    old.dispose()
    const at=owned.indexOf(old)
    if (at>=0) owned.splice(at,1)
    sky.uniforms.storm.value=new T.Texture()
    sky.uniforms.cloud.value=0
  },dispose(){ disposed=true; for (const t of owned) t.dispose() }}
}
/** Wind in the vertex shader, and cut-out fringes repaired in the fragment one. */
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
    if (amount<.1) s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      // Dark fringes left by the cut-out turn into ordinary dry stalks.
      float lum=dot(sampledDiffuseColor.rgb,vec3(.3,.6,.1));
      diffuseColor.rgb=mix(vec3(.5,.31,.12)*diffuse,diffuseColor.rgb,smoothstep(.02,.2,lum));
    `)
  }
  material.customProgramCacheKey=()=>'sway'+amount
}
/** The field seen from far above. It borrows the photograph for its colour and
 * dissolves into it where the view flattens towards the horizon. */
function turf(uniforms:Record<string,T.IUniform>) {
  return new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{photo:uniforms.photo,dawn:uniforms.dawn,wind:clock},
    vertexShader:`
      varying vec3 at;
      void main(){
        at=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
      }`,
    fragmentShader:`
      varying vec3 at;
      uniform sampler2D photo;
      uniform float dawn,wind;
      vec3 field(vec2 p){
        vec2 q=abs(fract(p)*2.-1.);
        return texture2D(photo,vec2(.12+q.x*.3,.03+q.y*.3)).rgb;
      }
      void main(){
        vec2 p=at.xz;
        vec3 c=mix(field(p*.0071+.13),field(p.yx*.0113+.4),.5+.5*sin(p.x*.031)*sin(p.y*.027));
        // Gusts travel over the grass as broad bright bands.
        c*=.82+.2*sin(p.x*.035+p.y*.02-wind*.8+sin(p.y*.05));
        float r=length(p);
        c*=mix(.5,1.,smoothstep(34.,95.,r));
        c*=mix(vec3(.93,.76,.78),vec3(1.),dawn);
        vec3 y=clamp(c,0.,.9),b=.59*y-.03,a=2.43*y-2.51;
        float slope=(cameraPosition.y-at.y)/length(cameraPosition-at);
        gl_FragColor=vec4((-b-sqrt(max(vec3(0.),b*b-.56*a*y)))/(2.*a)/${look.exposure},
          smoothstep(.2,.4,slope)*(1.-smoothstep(300.,410.,r)));
      }`
  })
}
/** Ground, tufts and loose grass for the side the sliced view leaves open. */
export function meadow(group:T.Group) {
  const random=rng(77),dummy=new T.Object3D(),tint=new T.Color()
  const land=new T.Mesh(new T.PlaneGeometry(520,90),mud('floor'))
  land.rotation.x=-Math.PI/2
  land.position.set(0,-.14,44.6)
  land.receiveShadow=true
  group.add(land)
  const blades=new T.InstancedMesh(clump(random),
    new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),260)
  sway(blades.material as T.Material,.2)
  for (let i=0;i<blades.count;i++) {
    let x=0,z=0
    do {
      x=random()*150-75
      z=random()*62-6
    } while (Math.hypot(x,z)<22+random()*8)
    dummy.position.set(x,.1,z)
    dummy.rotation.set(0,random()*tau,0)
    const s=.6+random()*.8
    dummy.scale.set(s,s*(.6+random()*.6),s)
    dummy.updateMatrix()
    blades.setMatrixAt(i,dummy.matrix)
    blades.setColorAt(i,tint.setHSL(.085+random()*.035,.55+random()*.2,.5+random()*.2))
  }
  blades.receiveShadow=true
  group.add(blades)
}
/** Eleven tapered, arching blades. Dark at the root, sunlit at the tip. */
function clump(random:()=>number) {
  const pos:number[]=[],color:number[]=[],uv:number[]=[],index:number[]=[],normal:number[]=[]
  for (let i=0;i<11;i++) {
    const a=random()*tau,h=2.6+random()*3.2,lean=.35+random()*1.7,w=.045+random()*.05
    const x0=(random()-.5)*1.5,z0=(random()-.5)*1.5
    const start=pos.length/3
    for (let j=0;j<=4;j++) {
      const t=j/4,out=lean*t*t,r=w*(1-t*.92)
      const x=x0+Math.cos(a)*out,z=z0+Math.sin(a)*out,y=h*(t-.13*t*t*lean)
      pos.push(x-Math.sin(a)*r,y,z+Math.cos(a)*r,x+Math.sin(a)*r,y,z-Math.cos(a)*r)
      const c=.22+.88*t
      for (let k=0;k<2;k++) {
        color.push(c,c*(.8+.12*t),c*(.5+.12*t))
        uv.push(k,t)
        normal.push(Math.cos(a)*.4,.9,Math.sin(a)*.4+.2)
      }
      if (j) index.push(start+j*2-2,start+j*2-1,start+j*2,start+j*2-1,start+j*2+1,start+j*2)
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
