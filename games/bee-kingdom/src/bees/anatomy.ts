import * as T from 'three'
import { Form,V,tau,mesh,output } from './mesh'

export type Species='worker'|'queen'|'hornet'
export function anatomy(species:Species){
  const g=new Form(),r=g.rand,wasp=species==='hornet',queen=species==='queen',worker=!wasp&&!queen
  const grains:number[]=[]
  function coat(n:number,x:number,y:number,z:number,w:number,h:number,d:number,len:number,shade:number){
    for(let i=0;i<n;i++){
      const a=r()*tau,Z=2*r()-1,q=Math.sqrt(1-Z*Z),X=Math.cos(a)*q,Y=Math.sin(a)*q
      if(g.part===1 && Math.abs(X)>.48 && Z<.56)continue
      const p=V(x+X*w,y+Y*h,z+Z*d),normal=V(X/w,Y/h,Z/d).normalize()
      const ink=shade*(.52+.7*r())*(Y<-.25?.5:1)
      const down=r()<.58
      const end=g.strand(p,normal,len*((down?.32:.76)+r()*.52),worker?.0027:.003,ink,g.part===1?-.32:.7,down)
      if(worker&&r()<(g.part===1?.44:.185))grains.push(end.x,end.y,end.z,g.part,r()*.97,.0032+r()**2*.008)
    }
  }
  const chest=wasp?.295:.239
  g.oval(0,0,-.104,chest,chest*.99,.294,wasp?.045:.25,24,14)
  coat(wasp?1140:queen?700:4020,0,0,-.104,chest,chest*.99,.294,wasp?.037:.083,wasp?.38:.68)
  g.part=1
  const W=wasp?.318:.214,H=wasp?.248:.205
  g.oval(0,0,-.15,W,H,.185,wasp?1.22:.055,24,14)
  coat(wasp?185:queen?220:1360,0,0,-.15,W,H,.185,.033,wasp?.29:.64)
  for(const s of [-1,1]){
    g.oval(s*W*.8,.017,-.202,W*.334,H*.713,.107,-1,18,12,2,-s*.22)
    g.oval(s*.052,.187,-.149,.024,.021,.024,-1,8,5,2)
    if(wasp)for(let j=0;j<3;j++){
      const z=-.477+.036*j,x=.052+.024*j
      g.loft([[z-.017,.005,.006,.08,-.172,s*(x-.05)],
        [z,.022,.023,.2,-.156,s*x],[z+.022,.024,.027,.45,-.148,s*(x+.023)]],5)
    }
    // 大顎向內鉤，末端在口器兩旁相合。
    g.loft(wasp?[[-.509,.005,.006,.09,-.121,-s*.012],[-.478,.025,.04,.13,-.162,s*.056],
      [-.41,.077,.079,.065,-.133,s*.115],[-.336,.089,.092,.52,-.106,s*.127],
      [-.258,.042,.043,.39,-.071,s*.115]]:[[-.397,.004,.004,.09,-.17,s*.014],[-.368,.035,.041,.27,-.14,s*.052],
      [-.312,.052,.057,wasp?.83:.14,-.107,s*.082],[-.27,.018,.019,.07,-.08,s*.088]],9)
  }
  g.oval(0,.182,-.209,.023,.023,.023,-1,8,5,2)
  g.part=3
  g.loft([[0,.025,.024,.08],[.42,.02,.022,.19],[.6,.011,.01,.31],[.95,.008,.008,.47],[1,.012,.009,.71]],7)
  for(let j=0;j<2;j++){
    g.part=4+2*j
    g.loft([[0,.024,.024,.16],[.14,.015,.015,.1],[.88,.012,.012,.08],[1,.017,.017,.24]],7)
    g.part++
    const rows:number[][]=[]
    for(let i=0;i<10;i++){
      const k=i/10,f=.011+k*.003
      rows.push([k,f*.68,f*.68,.28],[k+.034,f,f,.11],[k+.091,f*.9,f*.9,.063])
    }
    rows.push([1,.004,.004,.22])
    g.loft(rows,6)
  }
  g.part=2
  // 甲片末端壓住下一節；呼吸時從深色節縫露出透光的琥珀色。
  const radius=wasp?[.068,.214,.274,.278,.242,.175,.004]:[.09,.201,.24,.241,.212,.144,.006]
  for(let i=0;i<6;i++){
    const z=i*.116,a=radius[i],b=radius[i+1],m=(a+b)*.525
    const gold=wasp?1.14:queen?.8:[.62,.62,.62,.62,.46,.035][i],dark=queen?.29:.035
    g.loft([[z-.009,a*.93,a*.84,dark],[z+.006,a,a*.91,gold],
      [z+(wasp?.054:.017),m,m*.92,gold],[z+(wasp?.062:.024),m,m*.92,dark],
      [z+.112,b*1.02,b*.94,dark],[z+.119,b*.96,b*.86,.024]],22,3)
    for(let j=0;j<(worker?208:wasp?72:46);j++){
      const u=r()*tau,c=Math.cos(u),s=Math.sin(u),band=worker&&j<148
      const f=r(),rad=band?a+(m-a)*f:m+(1.02*b-m)*f
      g.strand(V(c*rad,.92*s*rad,z+(band?.006+f*.011:.025+f*.087)),
        V(c,s,(a-b)*6).normalize(),.009+.014*r(),.0019,band?i>4||s<-.35?.07+r()*.06:.63+r()*.32:.21,1.8,true)
    }
  }
  for(let i=0;i<6;i++){
    const hind=i%3===2
    g.part=8+4*i
    g.loft([[0,.04,.039,.09],[.62,.037,.032,.14],[1,.022,.023,.07]],7)
    g.part++
    g.loft([[0,.023,.023,.08],[.12,.037,.035,.17],[.53,.033,.032,.084],[.94,.02,.019,.11],[1,.023,.024,.21]],8)
    g.part++
    const w=hind&&!wasp?.062:.025
    g.loft([[0,.017,.018,.12],[.19,.022,.023,.16],[.74,w,.024,.23],[.92,w*.89,.019,.1],[1,.02,.018,.18]],9)
    for(let k=0;k<36;k++){
      const s=k%2?1:-1,z=.2+r()*.72
      g.strand(V(s*(.02+(w-.02)*z),0,z),V(s,r()-.5,0),.021+r()*.029,.0025,.52,1.2,true)
    }
    g.part++
    const rows:number[][]=[]
    for(let k=0;k<5;k++){
      const f=k*.2,a=(hind?.024:.018)-k*.002
      rows.push([f,a*.73,a*.73,.1],[f+.12,a,a,.24])
    }
    rows.push([1,.003,.004,.08])
    g.loft(rows,6)
    if(hind&&worker){
      g.part=32+(i<3?0:1)
      // 壓實的扁芯外覆粗細不一的花粉粒。共用後脛節骨架與主體批次。
      g.oval(0,0,0,.078,.084,.133,1,9,6,4)
      for(let j=0;j<68;j++){
        const z=(j+.5)/34-1,a=j*2.39996+r()*.42,d=Math.sqrt(1-z*z)*(.86+.24*r())
        const x=.077*d*Math.cos(a)+.012*z,y=.083*d*Math.sin(a),size=.014+.016*r()
        const center=V(x,y,.128*z),ink=.67+.42*r(),start=g.p.length/3
        for(const n of [V(0,0,-1),V(0,0,1),V(1),V(0,1),V(-1),V(0,-1)])
          g.vertex(center.clone().addScaledVector(n,size),n,ink,4)
        for(let k=0;k<4;k++){
          const a=start+2+k,b=start+2+(k+1)%4
          g.ix.push(start,b,a,start+1,a,b)
        }
      }
    }
  }
  return {solid:g.geometry(),grains}
}

export const palette=`
vec3 amber(float k){
  return mix(vec3(.014,.008,.005),vec3(.73,.465,.182),vec3(k,k,k*.92));
}
`
export function shell(bones:T.Matrix4[],sun:T.Vector3,species:Species){
  const uniforms={species:{value:species==='hornet'?2:species==='queen'?1:0},bones:{value:bones},sun:{value:sun},honey:{value:0},load:{value:0},fever:{value:0},basketColor:{value:V(.88,.55,.09)}}
  const mat=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
    vertexShader:`
    attribute vec3 info;
    uniform mat4 bones[34];
    varying vec3 vN,vP,vLocal,vInk;
    void main(){
      mat4 joint=bones[int(info.x+.5)];
      vec4 p=modelMatrix*joint*vec4(position,1.);
      vN=mat3(modelMatrix)*mat3(joint)*normal;
      vP=p.xyz;vLocal=position;vInk=info;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
    fragmentShader:`
    varying vec3 vN,vP,vLocal,vInk;
    uniform vec3 sun,basketColor;
    uniform float honey,fever,species;
    ${palette}
    void main(){
      vec3 n=normalize(vN),eye=normalize(cameraPosition-vP),h=normalize(sun+eye);
      float facing=clamp(dot(n,eye),0.,1.),fres=pow(1.-facing,3.),nl=max(dot(n,sun),0.);
      float back=max(0.,-dot(eye,sun)),shine=max(0.,dot(n,h));
      float k=vInk.y;
      float part=floor(vInk.x+.5),surface=floor(vInk.z+.5);
      vec3 base=amber(max(0.,k));
      if(species>1.5)base=mix(vec3(.024,.012,.006),vec3(.96,.37,.025),smoothstep(.2,1.18,k));
      else if(part>=3.&&surface!=4.)base*=vec3(.33,.25,.22);
      else if(surface==1.&&part==1.)base=vec3(.56,.48,.38)*k;
      else if(part==2.&&species<.5)base=mix(vec3(.021,.011,.007),vec3(.86,.69,.43),k);
      else if(part==1.)base=vec3(.028,.015,.009);
      vec3 c=base*(.29+.27*facing+.14*n.y+nl*1.16);
      float grain=fract(sin(dot(floor(vLocal*390.),vec3(13.5,75.1,22.5)))*512.35);
      c*=.92+.14*grain;

      if(surface==2.){
        vec2 uv=vec2(vLocal.y,vLocal.z+.4*abs(vLocal.x))*108.;
        vec2 cell=vec2(1.,1.73205),a=mod(uv,cell)-.5*cell,b=mod(uv+.5*cell,cell)-.5*cell;
        vec2 d=dot(a,a)<dot(b,b)?a:b;
        float facet=1.-smoothstep(.34,.48,length(d));
        if(species>1.5)shine=max(0.,dot(normalize(n+.085*vec3(d.x,d.y,0.)),h));
        vec3 refl=reflect(-eye,n);
        c=vec3(.017,.009,.006)+vec3(.11,.125,.128)*smoothstep(.22,.9,refl.y)*(.38+.62*facet)
          +vec3(1.35)*pow(shine,102.)*(.58+.42*facet)+vec3(.38,.43,.47)*pow(max(0.,dot(n,normalize(eye+vec3(-.45,.63,.18)))),85.);
        if(species>1.5)c+=vec3(.055,.016,.008)*facet*(.45+fres);
      }else if(surface==1.){
        c+=vec3(1.,.65,.21)*k*(.09*nl+fres*(.32+1.53*back));
      }else{
        c+=vec3(.47,.39,.3)*pow(shine,48.);
        if(surface==3.)c+=vec3(1.,.43,.043)*honey*(.012+k*.24+back*fres*.4);
        if(surface==3.&&species>1.5)c+=vec3(.51,.32,.16)*(.68+.32*k)*pow(shine,17.);
        if(surface==4.)c=basketColor*k*(.44+.61*nl+.32*facing)*(.68+.56*grain);
      }
      if(surface!=4.)c+=vec3(1.,.58,.16)*fres*(.044+back*.32+fever*.85+(species==1.?.39:0.));
      gl_FragColor=vec4(c,1.);
    ${output}`})
  return {mat,uniforms}
}

export function pollen(data:number[],uniforms:ReturnType<typeof shell>['uniforms']){
  const g=new T.InstancedBufferGeometry(),base=new T.OctahedronGeometry(1)
  g.setAttribute('position',base.attributes.position);g.setAttribute('normal',base.attributes.normal)
  const buf=new T.InstancedInterleavedBuffer(new Float32Array(data),6)
  g.setAttribute('root',new T.InterleavedBufferAttribute(buf,3,0))
  g.setAttribute('seed',new T.InterleavedBufferAttribute(buf,3,3))
  g.instanceCount=data.length/6
  return mesh(g,new T.ShaderMaterial({uniforms,
    vertexShader:`
    attribute vec3 root,seed; uniform float load; uniform mat4 bones[34]; varying float light;
    void main(){
      float k=smoothstep(seed.y,seed.y+.03,load);
      light=.87+.28*normal.y+.32*seed.y;
      gl_Position=projectionMatrix*modelViewMatrix*bones[int(seed.x)]*vec4(root+position*seed.z*k,1.);
    }`,
    fragmentShader:`varying float light;void main(){gl_FragColor=vec4(vec3(1.48,.87,.032)*light,1.);
    ${output}`}))
}
