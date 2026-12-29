import * as T from 'three'
import { V, merge, mulberry, noise2, paint, tube, xf } from './util'
import { bumped, rockGeo } from './world'
import { U, sea } from './ocean'
import { Passage, TAU } from './floe'
import { smooth, lerp } from './config'
import { breachWater } from './salvageWater'

export const radius=4.9
// 以四條共用邊圍出不規則的環狀網格。洞沿有實際厚度，冰芯和洞口用同一條裂縫。
function shelf(cx:number,cz:number,north:number,south:number,plug:boolean,edge=false,half=0) {
  const pos:number[]=[], uv:number[]=[], idx:number[]=[], colors:number[]=[]
  const N=96, rings=plug?7:19
  const corners=[[826,north],[974,north],[974,south],[826,south],[826,north]]
  // 最後一孔北邊保留兩片能獨立漂走的浮冰。共用邊的座標一樣，合攏時不透光。
  const start=!edge?0:half<0?1:half>0?12:23, count=!edge?N:half?12:75
  for(let j=0;j<=rings*2+1;j++) for(let col=0;col<count;col++){
    const i=(start+col)%N
    const side=Math.floor(i/24), f=i/24-side, a=(i/N-.375)*TAU
    const r=radius+.11*Math.sin(a*9+cx)+.06*Math.sin(a*21)
    const bx=edge&&i>0&&i<24?cx+(i-12)*.94:lerp(corners[side][0],corners[side+1][0],f)
    const bz=lerp(corners[side][1],corners[side+1][1],f)
    const top=j>rings, u=Math.abs((top?j-rings-1:rings-j)/rings)
    const k=plug?u:u**1.6
    const x=lerp(cx+Math.cos(a)*r,plug?cx:bx,k), z=lerp(cz+Math.sin(a)*r,plug?cz:bz,k)
    const n=noise2(x*.22,z*.22)+.3*noise2(x*.74,z*.74)
    const thick=smooth(4.8,14,Math.hypot(x-cx,z-cz))
    const wind=noise2(.08*x+.025*z+.34*n,.37*z-.16*x+.62*n)
    const y=top?.51+n*.26+wind*.13 : -1.55+n*.38-thick*(1.35+1.26*n)
    pos.push(x,y,z); uv.push(.08*x+.043*z+.055*n,.08*z-.043*x+y*.13+.062*wind)
    const c=top?.98+.16*wind:.73+n*.19-thick*.31
    colors.push(c*(top?.94:.47),c*.94,c*1.05)
    if(j && (!edge || col<count-1)) {
      const b=j*count+col, d=j*count+(col+1)%count
      idx.push(b-count,d-count,b,d-count,d,b)
    }
  }
  // 海冰在最後一孔北方斷開，封住上下表面之間的冰壁。
  if(edge){
    const end=count*(rings*2+1)
    for(let i=0;i<count-1;i++)if((start+i)%N<24)idx.push(i,i+1,end+i,i+1,end+i+1,end+i)
    for(const i of [0,count-1])for(let j=0;j<rings;j++){
      const a=j*count+i,b=end-j*count+i
      idx.push(a,b,a+count,b,b-count,a+count)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(idx); g.computeVertexNormals()
  return g
}

// 白鯨無背鰭。身體沿脊椎收窄，額隆、短喙、胸鰭和左右尾葉分開造形。
function beluga(){
  const body=new T.LatheGeometry([[0,-2.85],[.10,-2.65],[.14,-2.3],[.22,-1.85],[.39,-1.2],[.55,-.62],
    [.65,.1],[.68,.62],[.63,.95],[.59,1.14],[.545,1.25],[.537,1.31],[.46,1.52],[.35,1.87],[.16,2.04],[0,2.06]].map(([x,y])=>new T.Vector2(x,y)),26)
  body.rotateX(Math.PI/2)
  const p=body.attributes.position
  for(let i=0;i<p.count;i++){
    const z=p.getZ(i)
    p.setY(i,p.getY(i)*(1.1-.46*smooth(1.4,2,z))+.09*Math.sin(z*2))
  }
  body.computeVertexNormals()
  const parts=[paint(body,v=>new T.Color().setRGB(.67,.76,.83).multiplyScalar(.81+.22*v.y))]
  function oval(x:number,y:number,z:number,w:number,h:number,d:number,tilt:number,turn:number,color:number){
    parts.push(paint(xf(new T.SphereGeometry(1,16,10),[x,y,z],[0,turn,tilt],[w,h,d]),color))
  }
  oval(0,.23,1.55,.453,.46,.55,0,0,0xf9f9f5)
  oval(0,-.154,1.95,.32,.158,.386,0,0,0xd3e3e4)
  oval(0,-.04,1.95,.327,.16,.4,0,0,0xf7f5f0)
  oval(0,.69,1.45,.065,.019,.091,0,0,0x415965)
  const lip=Array.from({length:15},(_,i)=>{
    const a=(i-7)*.24
    return V(.316*Math.sin(a),-.104+.027*Math.sin(a)**2,1.95+.375*Math.cos(a))
  })
  parts.push(paint(tube(lip,.018,.018,24,5),0x354857))
  for(const s of [-1,1]){
    oval(s*.448,-.031,1.502,.049,.054,.074,0,0,0x425765)
    oval(s*.475,-.032,1.52,.036,.041,.05,0,0,0x081523)
    oval(s*.502,-.015,1.536,.009,.009,.012,0,0,0xbad4de)
    oval(s*.798,-.44,.49,.295,.094,.67,-s*.53,-s*.76,0xc8dadd)
    oval(s*.441,0,-2.64,.638,.085,.275,s*.12,s*.38,0xbdd1d8)
  }
  return merge(parts)
}

// 透過浮冰的裂隙看見的光幕，波峰向兩側折返。沿觀察方向取樣，不跟鏡頭平移。
function curtain(){
  const m=new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.BackSide,
    uniforms:{uTime:U.uTime,cloud:U.uCaus},
    vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(ray,1.);}`,
    fragmentShader:`varying vec3 ray; uniform float uTime;uniform sampler2D cloud;
    void main(){
      vec3 d=normalize(ray);float x=d.x*.69+d.z*.23,t=uTime*.13;
      float edge=.24+.09*sin(x*6.+t)+.042*sin(x*19.-t)+.023*sin(x*31.+t);
      float h=d.y-edge;
      float w=sin(15.*x+1.5*t)+.5*sin(31.*x-t);
      float strand=.78+.13*sin(270.*x+w*5.+h+t)+.09*sin(573.*x-t+h*2.);
      float curtain=smoothstep(-.043,.018,h)*exp(-max(0.,h)*(7.+w*2.))*strand;
      float veil=texture2D(cloud,vec2(x*.6+t*.08,d.y*.22)).r;
      vec3 aur=mix(vec3(.04,1.6,.83),vec3(.48,.15,1.),smoothstep(.02,.24,h));
      gl_FragColor=vec4(aur*(curtain+.16*exp(-abs(h+.064)*40.))*(.54+veil*1.6),smoothstep(.01,.1,d.y));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})
  const o=new T.Mesh(new T.IcosahedronGeometry(132,2),m)
  o.frustumCulled=false
  return o
}
function sunbeams(){
  const mat=new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
    uniforms:{uTime:U.uTime,mask:U.uCaus,amount:{value:0}},
    vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform float uTime,amount; uniform sampler2D mask;
    void main(){
      float n=texture2D(mask,v*vec2(.8,.064)+vec2(uTime*.018,uTime*.025)).r;
      float f=smoothstep(0.,.33,v.x)*(1.-smoothstep(.65,1.,v.x))*pow(v.y,1.65);
      gl_FragColor=vec4(.25,.88,1.,amount*f*(.09+n*.83));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})
  mat.forceSinglePass=true
  const sheets=[]
  for(let i=0;i<7;i++){
    const g=new T.PlaneGeometry(6+i%3,20,2,1).translate(0,-10,0)
    g.rotateZ(.15+Math.sin(i*6.9)*.21).rotateY(i*2.39).translate(Math.cos(i*2.39)*2,-.4,Math.sin(i*2.39)*2)
    sheets.push(g)
  }
  return new T.Mesh(merge(sheets),mat)
}

export class FloeScene {
  root=new T.Group()
  private plugs:T.Group[]=[]
  private whales:T.Mesh[]=[]
  private pack:T.Mesh[]=[]
  private light={value:new T.Vector4()}
  private heat={value:V()}
  private trail={value:V()}
  private beams=sunbeams()
  private sky=curtain()
  private foam=breachWater(new T.Group(),true)
  private splinters:T.InstancedMesh
  private chip=new T.Object3D()
  private scales:number[]=[]
  private plumes:T.Points
  constructor(private h:Passage,t:Record<string,T.Texture>){
    const rnd=mulberry(219+h.day)
    const ice=bumped(new T.MeshStandardMaterial({map:t.ice,roughness:.59,vertexColors:true,side:T.DoubleSide}), 'frostIce',.65,
      {fragPars:'varying vec3 localIce; uniform vec3 seam; uniform vec4 slot; uniform vec3 heat; uniform sampler2D drift;',
       x:{uniforms:{seam:this.trail,slot:this.light,heat:this.heat,drift:{value:t.glacier}},
        caustic:false,vertPars:'varying vec3 localIce;',vert:'localIce=vec3(uv.x,position.y,uv.y);',
        frag:'if(localIce.y<.1)gl_FragColor.rgb/=1.+gl_FragColor.rgb*.82; if(uAbove>.5 && localIce.y<.1){ float faceGlow=.5+.5*normalize(vSeaN).y; gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.13,.51,.93),.48)+vec3(.24,.43,.54)*faceGlow; }',
        emis:`vec2 iceUV=localIce.xz*10.99;
          vec3 grain=texture2D(drift,iceUV*.023).rgb;
          float radial=length(vSeaP.xz-slot.xy);
          float e=abs(radial-4.9);
          if(localIce.y<.1){
            // Thin, milky ice transmits skylight. Dense blue keels absorb it.
            float thin=smoothstep(-3.2,-1.12,localIce.y+.75*(grain.g-.5));
            vec2 cell=iceUV+grain.rg*1.34;
            vec2 planes=mat2(.18,-.09,.12,.27)*cell;
            vec2 fault=abs(fract(planes+.11*abs(fract(planes.yx*.72)-.5))-.5);
            float fissure=1.-smoothstep(.001,.009,min(fault.x,fault.y+max(0.,.48-grain.r)));
            vec2 uvB=iceUV*3.7;
            vec3 hash=fract(floor(uvB).xyx*vec3(.1031,.1030,.0973));
            hash+=dot(hash,hash.yzx+33.33);
            vec2 seed=fract((hash.xx+hash.yz)*hash.zy);
            float b=length(fract(uvB)-.21-.58*seed);
            float air=(1.-smoothstep(.012,.045,abs(b-.032-.07*seed.x)))*step(.68,seed.y);
            diffuseColor.rgb*=vec3(.42,.58,.76)*(.54+.46*thin);
            totalEmissiveRadiance+=mix(vec3(.003,.022,.062),vec3(.07,.27,.33),thin)*(.45+.8*grain.g)
              +vec3(.22,.44,.48)*(air*.55+fissure*(.34+.55*grain.r));
          }else{
            vec2 wind=mat2(.053,-.12,.049,.21)*iceUV+grain.gb*.81;
            float snow=texture2D(drift,wind+grain.rg*.25).g;
            float driftLine=smoothstep(.18,.84,snow+.24*(grain.r-.5));
            // 風積雪覆在藍冰上。薄雪露出折線狀裂隙，沿洞口顯出較深的冰層。
            vec2 plate=mat2(.14,-.08,.065,.21)*(iceUV+2.7*grain.rg+vec2(snow,driftLine)*.58);
            vec2 split=abs(fract(plate+.23*abs(fract(plate.yx*1.4)-.5))-.5);
            float crack=min(split.x+.04*smoothstep(.41,.71,grain.g),split.y+.04*smoothstep(.31,.53,snow));
            float frost=smoothstep(.004,.024,crack)*smoothstep(.05,.62,driftLine)*smoothstep(.05,.65,e);
            vec3 blue=mix(vec3(.025,.18,.34),vec3(.24,.65,.86),smoothstep(.002,.012,crack));
            vec3 powder=mix(vec3(.65,.82,.98),vec3(.98,1.,1.),driftLine);
            diffuseColor.rgb=mix(blue,powder,frost);
            totalEmissiveRadiance+=mix(blue*.68,powder*(.74+.48*driftLine),frost);
          }
          diffuseColor.rgb*=.54+.46*smoothstep(.025,.23,e);
          vec2 delta=vSeaP.xz-slot.xy;
          float swept=mod((atan(delta.x,delta.y)-seam.x)*seam.y,6.283185);
          float ember=(1.-smoothstep(seam.z,seam.z+.016,swept))*exp(-12.*e)*heat.z;
          float lamp=exp(-length(vSeaP.xz-heat.xy)*3.4)*heat.z;
          totalEmissiveRadiance+=vec3(1.6,.48,.06)*ember
            +vec3(.025,.13,.17)*exp(-e*3.)*slot.z+vec3(2.6,.8,.09)*lamp;`}})
    const pieces:T.BufferGeometry[]=[]
    const centers=h.pod?h.points:[h.points[h.points.length-1]]
    centers.forEach(([x,z],i)=>{
      const north=i===centers.length-1?z-13:(z+centers[i+1][1])/2
      const south=i===0?56:(z+centers[i-1][1])/2
      pieces.push(shelf(x,z,north,south,false,i===centers.length-1))
      if(i===centers.length-1)for(const side of [-1,1]){
        const o=new T.Mesh(shelf(x,z,north,south,false,true,side).translate(-x,0,-z),ice)
        this.pack.push(o);this.root.add(o)
      }
      const pivot=new T.Group()
      pivot.position.set(x+radius,0,z)
      pivot.add(new T.Mesh(shelf(x,z,north,south,true).translate(-x-radius,0,-z),ice))
      this.plugs.push(pivot);this.root.add(pivot)
    })
    this.root.add(new T.Mesh(merge(pieces),ice))
    const glacier=bumped(new T.MeshStandardMaterial({map:t.glacier,vertexColors:true,roughness:.39}), 'iceRidge',.62,
      {x:{emis:'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.67,.98),.38);totalEmissiveRadiance+=diffuseColor.rgb*vec3(.19,.4,.52);'}})
    const ridges=[], forms=Array.from({length:11},(_,i)=>rockGeo(i,1))
    for(let i=0;i<152;i++){
      const z=41-rnd()*271, s=i%2?1:-1, far=z<centers[centers.length-1][1]-15
      const x=900+s*(far?22+rnd()*65:36+rnd()*22), size=1.6+10*rnd()**2
      const g=xf(forms[i%forms.length].clone(),[x,far?-size*.57:-2,z],[rnd()*.45,rnd()*6,rnd()*.52],[size*.67,size*(far?1.12:1.75),size])
      const p=g.attributes.position, uv=[]
      for(let j=0;j<p.count;j++)uv.push((p.getX(j)+p.getZ(j)*.52)*.075,(p.getY(j)+p.getZ(j)*.42)*.093)
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      ridges.push(paint(g,new T.Color().setRGB(.53+rnd()*.25,.78+rnd()*.19,1)))
    }
    // 航道兩側壓碎的冰脊，貼著冰蓋垂下。中央留出整條通航空間。
    for(let i=0;i<85;i++){
      const z=24-rnd()*(24-centers[centers.length-1][1]), r=.6+2.9*rnd()
      const x=900+(i%2?1:-1)*(27+rnd()*6)
      const g=xf(forms[i%11].clone(),[x,-2,z],[rnd()*.4,rnd()*6,rnd()*.55],[r*.7,r*2.3,r*1.5])
      const p=g.attributes.position, uv=[]
      for(let j=0;j<p.count;j++)uv.push((p.getX(j)+p.getZ(j)*.44)*.12,p.getY(j)*.14)
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      ridges.push(paint(g,0x8fd5eb))
    }
    // 洞口殘留的薄碎片和側邊受擠壓的冰脊合併進同一批幾何。
    const [cx,cz]=centers[centers.length-1]
    for(let i=0;i<104;i++){
      const rim=i<56,a=rnd()*TAU,r=5.16+rnd()*.67
      const z=cz+(rim?r*Math.sin(a):rnd()*16-9)
      const x=cx+(rim?r*Math.cos(a):(i%2?1:-1)*(7.8+.23*(z-cz)+rnd()*1.8))
      const span=rim?.09+rnd()*.28:.36+rnd()*.8
      const g=xf(new T.IcosahedronGeometry(1),[x,.51+.23*noise2(x*.22,z*.22),z],
        [rnd()*.52,a,rnd()*.64],[span,span*(rim?.41:.69),span*.66])
      ridges.push(paint(g,i%3?0xc2deeb:0x88bbd1))
    }
    this.root.add(new T.Mesh(merge(ridges),glacier),this.beams,this.sky,this.foam)
    const shards=paint(new T.IcosahedronGeometry(1,0),0xbbf8ff)
    this.splinters=new T.InstancedMesh(shards,glacier,19)
    this.splinters.frustumCulled=false
    this.root.add(this.splinters)
    for(let i=0;i<19;i++)this.scales.push(.12+rnd()*.38)
    if(h.pod){
      const geo=beluga()
      for(let i=0;i<5;i++){
        const skin=sea(new T.MeshStandardMaterial({vertexColors:true,roughness:.62,bumpMap:t.seal,bumpScale:.018}),
          {key:'whiteWhale',caustic:false,uniforms:{beat:{value:i*1.6}},
           vertPars:'uniform float beat; varying vec3 hideP;',fragPars:'varying vec3 hideP;',
           vert:`hideP=position;
             float tail=1.-smoothstep(-2.84,-.16,position.z);
             float beatPhase=uTime*3.45+beat+position.z*.96;
             transformed.y+=tail*(.52*sin(beatPhase)-.32*(position.z+2.64)*cos(beatPhase));
             transformed.x+=tail*.095*sin(uTime*2.+beat);`,
           emis:`float fold=hideP.z+.23*hideP.y+.065*sin(6.*hideP.y);
             float wrinkle=exp(-48.*abs(fold-1.16))+.64*exp(-60.*abs(fold-1.04))+.4*exp(-66.*abs(fold-.94));
             float sky=.5+.5*normalize(vSeaN).y;
             diffuseColor.rgb*=mix(vec3(.27,.46,.64),vec3(.88,.93,.98),sky)*(1.-.36*wrinkle);
             totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(.14,.19,.24),vec3(.56,.61,.69),uAbove);`,
           frag:'gl_FragColor.rgb/=1.+gl_FragColor.rgb*.78;'})
        const w=new T.Mesh(geo,skin)
        w.scale.setScalar([1.09,.97,.73,.91,.82][i]);this.whales.push(w);this.root.add(w)
      }
    }
    const mist=new T.BufferGeometry(), seed=[]
    for(let i=0;i<400;i++)seed.push(rnd(),rnd(),rnd())
    mist.setAttribute('position',new T.Float32BufferAttribute(seed,3))
    const plume=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{age:{value:0},mask:U.uCaus},
      vertexShader:`uniform float age; varying float a;
        void main(){
          float id=mod(float(gl_VertexID),5.),t=clamp(age-.45*id-position.z*.6,0.,1.);
          float r=(.07+t*.83)*sqrt(position.x),ang=position.y*6.283;
          vec3 p=vec3((id-2.)*1.65+r*cos(ang)+t*t*1.4,.56+t*(3.8-1.6*t)+position.y*t,.8*sin(id*3.)+r*sin(ang));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          gl_PointSize=(12.+t*32.)*12./max(6.,gl_Position.w);
          a=.21*smoothstep(0.,.12,t)*(1.-smoothstep(.36,1.,t));
        }`,
      fragmentShader:`varying float a;uniform sampler2D mask;
        void main(){vec2 q=gl_PointCoord-.5;float f=texture2D(mask,q*.41).g;
          gl_FragColor=vec4(.8,1.1,1.3,a*(.55+f)*(1.-smoothstep(.0,.23,dot(q,q))));}`})
    this.plumes=new T.Points(mist,plume);this.plumes.frustumCulled=false;this.root.add(this.plumes)
  }
  update(lamp:T.Vector3){
    const h=this.h, [x,z]=h.target, t=h.opening, end=h.final && t>0, n=h.pod?h.index:0
    this.plugs.forEach((o,i)=>{
      const k=i<n?1:i===n?smooth(0,1.98,t):0
      o.rotation.z=-k*(1.63+1.44*smooth(1.65,3.75,i<n?4:t))
      const slide=smooth(1.9,4.1,i<n?5:t)
      o.position.x=(h.pod?h.points[i]:h.points[h.points.length-1])[0]+radius+slide*3.7
      o.position.y=k*(.32+.19*Math.sin(h.time+i))-slide*1.16
    })
    const pole=h.points[h.points.length-1]
    this.pack.forEach((o,i)=>{
      const k=end?smooth(2.3+i*.32,8.7,t):0,side=i?1:-1
      o.position.set(pole[0]+side*k*11,k*(.14*Math.sin(t*2+i)-.28),pole[1]-k*16)
      o.rotation.set(k*.08,side*k*.23,side*k*.04*Math.sin(t))
    })
    this.light.value.set(x,z,h.hole?1:0,smooth(0,1.1,t))
    this.trail.value.set(h.start,h.arc<0?-1:1,Math.abs(h.arc))
    this.heat.value.set(lamp.x,lamp.z,h.cutting&&!t?1:0)
    this.beams.position.set(x,0,z);this.beams.visible=t>0||!h.cutting
    this.beams.material.uniforms.amount.value=h.cutting?smooth(.16,1.5,t):.23+.06*Math.sin(h.time*1.6)
    this.sky.visible=end
    this.foam.visible=end&&t>4.1&&t<6.85;this.foam.position.set(x,0,z)
    this.foam.material.uniforms.age.value=t-3.35
    this.plumes.visible=end&&h.pod&&t>=4.8&&t<8.24;this.plumes.position.set(x,0,z)
    ;(this.plumes.material as T.ShaderMaterial).uniforms.age.value=t-4.8
    this.splinters.visible=t>0
    if(t)for(let i=0;i<this.scales.length;i++){
      const o=this.chip, size=this.scales[i]
      o.scale.set(size,.32*size,size*.73)
      const a=i*2.4, v=Math.min(2.2,t), k=4+v*(.27+.29*Math.sin(i))
      o.position.set(x+Math.cos(a)*k,-1.6+smooth(0,1.2,v)*1.67+Math.sin(a+3*t)*.18+Math.sin(v*Math.PI/2.2)*1.5,z+Math.sin(a)*k)
      o.rotation.set(i+v*3,a+t*.18,v+i*.8)
      o.updateMatrix();this.splinters.setMatrixAt(i,o.matrix)
    }
    if(t)this.splinters.instanceMatrix.needsUpdate=true
    this.whales.forEach((w,i)=>{
      const b=h.time*1.34+i*3.7, rise=end?smooth(1.2,4.8,t-i*.45):smooth(.4,2.3,t)*smooth(4.6,3.3,t)
      const lane=(i-2)*1.65
      // 切冰時白鯨在船的另一側排成兩列，保持光圈淨空。換氣後再游回航道。
      const wait=h.cutting?(end?1:smooth(4.6,3.3,t)):0
      const wx=lerp(h.x+lane*2.55+Math.sin(b*.4),x+5.65+2.52*(i%2)+Math.cos(b)*.26,wait)
      const wz=lerp(h.z-4.8+Math.cos(i*2.6)*3,z+lane*1.55+Math.sin(b)*.26,wait)
      const turn=end?smooth(6.68,8.18,t-i*.12):0, run=end?smooth(7.35,10.6,t-i*.07):0
      w.position.set(lerp(wx,x+lane*(1-.33*run),rise),
        lerp(-6.4-.83*(i%3)+Math.sin(b)*.46,end?.32+.39*Math.sin(t*2.8-i*1.26)-run*.49:-.97,rise),
        lerp(wz,z-1.24+.8*Math.sin(i*3)-run*(9+i*.67),rise))
      w.rotation.set(-rise*(end?.39:.44)+.09*Math.sin(b),Math.PI+Math.cos(.63*b)*.32-rise*2.96,.31*Math.sin(b*.6)+wait*(i%2?.42:-.42),'YXZ')
      w.rotation.y+=turn*2.96;w.rotation.x+=turn*.32
    })
  }
  dispose(){
    this.root.removeFromParent();this.splinters.dispose()
    const geo=new Set<T.BufferGeometry>(), mats=new Set<T.Material>()
    this.root.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.Points){geo.add(o.geometry); mats.add(o.material)}})
    geo.forEach(g=>g.dispose()); mats.forEach(m=>m.dispose())
  }
}
