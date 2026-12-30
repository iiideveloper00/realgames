import * as T from 'three'
import { membrane } from './wings'
import { Form, V, tau,output } from './mesh'

// 最遠仍保留頭胸收腰、琥珀腹帶與分離的雙翅；端點用三角扇，不送退化三角形。
export function worker(level:0|1|2|3|'swarm',contact=false){
  const g=new Form(),r=g.rand
  if(level==='swarm'){
    // 共用平滑法線，兩端用單一極點封口，保留胸毛與腹節輪廓。
    const sides=8
    g.loft([[-.525,.214,.204,.07],[-.35,.148,.147,.11],[-.14,.267,.254,.52],
      [.113,.137,.131,.18],[.365,.249,.225,.06],[.625,.188,.17,.055]],sides)
    for(const end of [0,1]){
      const tip=g.vertex(V(0,0,end?.79:-.69),V(0,0,end?1:-1),.035)
      const start=end*5*sides
      for(let j=0;j<sides;j++){
        const a=start+j,b=start+(j+1)%sides
        g.ix.push(tip,end?a:b,end?b:a)
      }
    }
    for(let i=0;i<6;i++){
      const a=i*2.39996,n=V(Math.cos(a),Math.sin(a),0)
      g.strand(V(.254*n.x,.244*n.y,-.14),n,.048+.034*r(),.013,.48,.63,true)
    }
  }else if(level<=1){
    const n=level?4:3
    const rows=level?
      [[-.69,.02,.08],[-.54,.205,.1],[-.369,.156,.18],[-.16,.278,.52],[.107,.15,.3],
        [.22,.226,1],[.35,.24,.082],[.47,.225,.93],[.62,.16,.1],[.8,0,.2]]:
      [[-.695,0,.035],[-.363,.29,.14],[.004,.302,.87],[.42,.31,.32],[.786,0,.13]]
    let prev=0
    for(let i=0;i<rows.length;i++){
      const [z,w,k]=rows[i],start=g.p.length/3
      const end=i===rows.length-1
      for(let j=0;j<(end||!i?1:n);j++){
        const a=tau*j/n,c=Math.cos(a),s=Math.sin(a)
        g.vertex(V(w*c,w*s,z),end||!i?V(0,0,end?1:-1):V(c,s,(z+.03)*.45).normalize(),k)
      }
      if(i===1||end)for(let j=0;j<n;j++)g.ix.push(end?start:prev,(end?prev:start)+j,(end?prev:start)+(j+1)%n)
      else if(i)g.ring(prev,start,n)
      prev=start
    }
  }else{
    const near=level===3
    // 中、近景保留圓截面與分節甲殼，毛用單三角形，在同一批繪製。
    const sides=near?10:7
    g.loft([[-.672,.026,.03,.05],[-.618,.161,.161,.065],[-.48,.215,.209,.08],
      [-.345,.163,.16,.065],[-.299,.21,.202,.31],[-.143,.266,.257,.54],
      [.013,.24,.235,.46],[.115,.138,.138,.2],[.164,.171,.167,.06],
      [.29,.232,.215,.08],[.427,.245,.221,.055],[.573,.217,.196,.05],
      [.714,.139,.124,.06],[.798,.003,.003,.034]],sides)
    if(near&&!contact){
      const tip=g.vertex(V(0,0,.799),V(0,0,1),.034)
      for(let j=0;j<sides;j++)g.ix.push(tip,13*sides+j,13*sides+(j+1)%sides)
    }
    for(const s of [-1,1]){
      g.oval(.163*s,.016,-.537,.075,.139,.109,.012,near?6:4,near?4:3,2)
      if(near)g.loft([[-.925,.006,.006,.12,.103,s*.235],[-.773,.014,.014,.13,.158,s*.132],
        [-.633,.018,.018,.15,.038,s*.068]],4)
    }
    // 順著實際截面植毛片，胸毛向後倒，額毛向前。避開兩側的複眼。
    for(let i=0;i<(near?512:54);i++){
      const head=i%4===0,a=i*2.39996+r()*.37,z=r()*2-1,l=Math.sqrt(1-z*z)
      const n=V(Math.cos(a)*l,Math.sin(a)*l,z)
      if(head&&Math.abs(n.x)>.51&&z<.38)continue
      const root=head?V(n.x*.207,n.y*.202,-.487+.163*z):V(n.x*.251,n.y*.244,-.116+.239*z)
      g.strand(root,n,(head?.033:.078)*(.51+.67*r()),near?.005:.009,
        (head?.47:.68)*(.48+.66*r()),head?-.29:.65,true)
    }
    if(near)for(let i=0;i<104;i++){
      const a=i*2.39996,j=i%4,z=.285+j*.128+.012*r(),rad=[.233,.245,.219,.174][j]
      const n=V(Math.cos(a),Math.sin(a),.15*j).normalize()
      g.strand(V(rad*Math.cos(a),rad*.91*Math.sin(a),z),n,.018+r()*.019,.004,.68,1.6,true)
    }
    if(near)for(let i=0;i<6;i++){
      g.part=2+i
      const s=i<3?-1:1,k=i%3,z=(k-1)*.14-.09
      // 截面垂直於骨段，否則正對巢脾時中足會縮成一條線。
      const path=[V(.118*s,-.118,z),V(.331*s,-.072,z+.1*(k-1)),
        V(.398*s,-.28,z+.233*(k-1)),V(.474*s,-.318,z+.313*(k-1))]
      const sides=4
      for(let j=0;j<4;j++){
        const tangent=path[Math.min(3,j+1)].clone().sub(path[Math.max(0,j-1)]).normalize()
        const x=V(0,0,1).cross(tangent).normalize(),y=tangent.cross(x)
        const start=g.p.length/3
        for(let l=0;l<sides;l++){
          const a=l*tau/sides,n=x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y,Math.sin(a))
          g.vertex(path[j].clone().addScaledVector(n,[.034,.031,.022,.008][j]),n,.13)
        }
        if(j)g.ring(start-sides,start,sides)
      }
    }
  }
  if(level===1||level===2)for(const side of [-1,1]){
    for(let k=0;k<4;k++){
      const feeler=k===3,dx=feeler?.07:.165,z=feeler?-.61:(k-1)*.14-.09
      g.part=feeler?8:2+k+(side>0?3:0)
      const j=g.vertex(V(side*dx,0,z),V(0,1,0),.14)
      g.vertex(V(side*(feeler?.14:.33),feeler?.126:-.08,z+(feeler?-.12:.09*(k-1))),V(0,1,0),.13)
      g.vertex(V(side*(feeler?.137:.339),feeler?.114:-.105,z+(feeler?-.113:.09*(k-1))+.027),V(0,1,0),.19)
      g.vertex(V(side*(feeler?.232:.47),feeler?.063:-.32,z+(feeler?-.31:.32*(k-1))),V(0,1,0),.14)
      g.ix.push(j,j+1,j+2,j+1,j+2,j+3)
    }
  }
  const bodyIndices=g.ix.length
  // 守衛腳下的陰影也放入翅膜這一批，其他狀態縮成零面積。
  if(contact){
    g.part=9
    const j=g.p.length/3
    for(const x of [-1,1])for(const z of [-1,1])g.vertex(V(x*.54,.042,z*.91),V(0,1,0),x,z)
    g.ix.push(j,j+1,j+2,j+1,j+2,j+3)
  }
  g.part=1
  for(const s of [-1,1]){
    const n=level===0?1:level===1||level==='swarm'?2:level===2?5:9
    for(let i=0;i<=n;i++){
      const u=i/n,w=n===1?.11:.02+.12*Math.sqrt(Math.max(0,Math.sin(3.14*u)))
      const a=g.vertex(V(s*(.137+.895*u),.143,-.185+.12*u-w),V(0,1,0),u,0)
      g.vertex(V(s*(.137+.895*u),.148,-.185+.12*u+w),V(0,1,0),u,1)
      if(i)g.ix.push(a-2,a-1,a,a-1,a,a+1)
    }
    if(level===0||level==='swarm')continue
    // 掃掠弧在翅根合成一點，每側一面。靜止時兩個翼尖重合。
    const j=g.vertex(V(s*.137,.14,-.185),V(0,1,0),0,2.5)
    for(const v of [2,3])g.vertex(V(s*1.097,.14,-.065),V(0,1,0),1,v)
    g.ix.push(j,j+1,j+2)
  }
  const geo=g.geometry(true) as T.InstancedBufferGeometry
  geo.userData.bodyIndices=bodyIndices
  return geo
}

export const beeLight={value:V(-.4,.8,.5).normalize()}
export const pose=`
attribute vec3 info;
varying vec3 pigment;
varying vec4 detail;
varying vec3 lighting;
varying vec4 nap;
uniform float clock; uniform vec3 keyDir;
vec3 spin(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
vec3 moveBee(vec3 p,float seed,float flight,float stride,float waggle){
  float beat=clock*(41.+4.*sin(seed*7.3))+seed;
  if(info.x==1.){
    float s=sign(p.x),u=abs(p.x)-.137,a=1.36-1.12*flight+.096*sin(seed*17.),z=p.z+.185;
    p.x=s*(.137+u*cos(a)-z*sin(a));
    p.z=-.185+u*sin(a)+z*cos(a);
    p.y+=u*(.133+(info.z>1.5?(info.z-2.5)*1.02:.38*sin(beat))*flight);
  }else if(info.x>7.5){
    p.x+=sin(clock*6.+seed)*.047*smoothstep(.64,.91,-p.z);
  }else if(info.x>1.5){
    float stepPhase=(stride+.5*info.x)*6.28318;
    float leg=smoothstep(.105,.315,-p.y);
    p.z+=leg*mix(.13*cos(stepPhase),.36,flight);
    p.y+=leg*(.077*max(0.,sin(stepPhase))+.054*flight);
  }
  float shake=sin(81.68*clock+seed)*waggle;
  float rise=waggle*(.43+.09*cos(63.*clock+seed));
  if(info.x<1.5||info.x>7.5){
    p.y+=(p.z+.34)*rise+.025*shake;
    p.x+=(p.z+.19)*shake*.24;
  }
  return p;
}
void shadeBee(vec3 n,vec3 view,float seed,float heat,float dust,float wag){
  float k=info.y;
  float facing=abs(dot(view,n));
  float rim=max(0.,1.-facing);rim*=rim;
  float wear=.5+.5*sin(seed*2.33);
  float flash=(1.-smoothstep(.01,.12,heat))*smoothstep(.45,.94,wag);
  detail=vec4(position.z,info.x,info.yz);
  if(info.x==1. || info.x==9.){
    // 翅膜與接觸陰影不使用甲殼的逐頂點光澤、毛色與熱球發光。
    nap=vec4(rim,0.,wear,flash);
    lighting=vec3(0.,heat,1.);
    pigment=vec3(0.);
    return;
  }
  vec3 sun=normalize(keyDir);
  float nl=max(0.,dot(n,sun));
  float light=.27+.18*facing+.85*nl+.055*sin(seed);
  vec3 ink=vec3(.018,.009,.005)+vec3(.73,.445,.173)*k;
  ink*=mix(vec3(.82,.71,.65),vec3(1.07,1.13,1.19),wear);
  float gloss=pow(max(0.,dot(n,normalize(view+sun))),26.);
  if(info.z==2.)ink=vec3(.018,.011,.008);
  float coat=info.x==0.&&info.z<1.5&&position.z<.125?1.:0.;
  pigment=ink*light+vec3(.32,.268,.21)*gloss*(1.-.92*coat);
  pigment+=vec3(1.,.62,.21)*(rim*(.14+flash*.98)+dust*k*.51);
  // 熱只從縫隙和掠射角透出。中央仍能辨認體節、複眼和毛色。
  vec3 fire=mix(vec3(.68,.109,.012),vec3(1.58,.79,.21),heat*heat);
  pigment+=fire*heat*(.02+.27*rim*rim);
  nap=vec4(position.xy,wear,coat);
  lighting=vec3(light,heat,1.);
}
`
export const workerFragment=`
varying vec3 pigment,lighting;
varying vec4 nap;
varying vec4 detail;
#ifndef OPAQUE
uniform sampler2D vein;
${membrane}
#endif
void main(){
  #ifndef OPAQUE
  if(detail.y>8.5){
    float a=max(0.,1.-dot(detail.zw,detail.zw));
    gl_FragColor=vec4(.008,.003,.001,.77*a*a);
  }else{
    if(detail.w>1.5){
      float v=abs(detail.w-2.5)*2.;
      gl_FragColor=vec4(1.18,.94,.62,(.076+.11*v*v)*smoothstep(.08,.38,detail.z)*(1.-smoothstep(.73,1.,detail.z)));
    }else{
      vec4 film=filmAt(vein,detail.zw,sin(detail.z*15.+detail.w*2.),.22);
      film.rgb*=vec3(.91,.86,.79)+lighting.y*vec3(.28,.11,.035);
      float rim=smoothstep(.34,.5,abs(detail.w-.5))*(.21+.79*nap.x);
      film+=vec4(.58,.53,.41,.23)*rim*(1.-nap.z*.48)+vec4(1.7,1.22,.47,.39)*max(0.,nap.w);
      gl_FragColor=vec4(film.rgb*lighting.z,film.a);
    }
    if(nap.w<0.){
      float edge=1.-smoothstep(.19,.5,abs(fract(detail.w)-.5));
      gl_FragColor.a*=mix(.23,.48,edge)*(1.-smoothstep(.74,1.,detail.z));
    }
  }
  #else
    vec3 c=pigment;
    // 在甲殼座標中拉長雜訊，順體軸形成細絨；不到一像素時漸退。
    float fibre=0.;
    float u=(nap.x+.71*nap.y)*37.+detail.x*4.;
    float width=fwidth(u);
    if(detail.y<.5 && width<2.8 && (nap.w>0. || detail.x>.137)){
      float coarse=fract(52.982*fract(floor(u)*.06711+floor(detail.x*13.)*.00584+nap.z));
      float fine=fract(52.982*fract(floor(u*3.7)*.06711+floor(detail.x*29.)*.00584+nap.z));
      fibre=(mix(fine,coarse,smoothstep(.21,.64,width))-.5)*(1.-smoothstep(.96,2.8,width));
      c*=1.+nap.w*fibre*(1.32-.61*nap.z);
    }
    if(detail.y<.5&&detail.x>.137){
      float d=abs(fract((detail.x-.16)*7.83+.5+.092*fibre)-.5);
      float aa=min(.22,fwidth(detail.x)*4.);
      float stripe=(1.-smoothstep(.046,.116+aa,d))*(1.-.86*smoothstep(.66,.8,detail.x));
      c=mix(c,vec3(.029,.015,.007)*lighting.x+c*.24,.52);
      #ifdef SWARM_BANDS
        c+=vec3(.79,.715,.59)*stripe*lighting.x*(.94+.55*fibre-.18*nap.z);
      #else
        c+=vec3(.72,.536,.295)*stripe*(lighting.x+.31*lighting.y)*(1.1+.86*fibre-.28*nap.z);
      #endif
    }
    gl_FragColor=vec4(c,1.);
  #endif
${output}`

// 共用頂點及實例資料，翅膜等所有實體寫完深度才混色。
export function splitWings(g:T.InstancedBufferGeometry){
  const wings=new T.InstancedBufferGeometry(),i=g.userData.bodyIndices,indices=g.index!
  for(const key in g.attributes)wings.setAttribute(key,g.attributes[key])
  wings.setIndex(new T.BufferAttribute(indices.array.slice(i),1))
  g.setIndex(new T.BufferAttribute(indices.array.slice(0,i),1))
  return wings
}
