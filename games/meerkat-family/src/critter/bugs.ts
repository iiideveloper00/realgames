import * as T from 'three'
import {patch} from '../render/shared'

/** 幼蟲與擬步行蟲（托托甲蟲）。長 1、頭朝 +z、肚子貼 y=0；成批畫，用 put(m,x,y,z,s,s,s,yaw) 擺。
 *  大小參考：幼蟲 .26–.34、甲蟲 .30–.38（狐獴身長約 1.3）。扭動與爬行的腳在著色器裡，不用每格算。 */
type G={p:number[],c:number[],w:number[],i:number[]}
function tube(g:G,line:T.Vector3[],radius:(u:number)=>[number,number],color:(u:number,a:number)=>[number,number,number],wiggle:(u:number)=>number,seg=10){
  const base=g.p.length/3,n=line.length-1,t=new T.Vector3(),x=new T.Vector3(),y=new T.Vector3(),up=new T.Vector3(0,1,0)
  for(let k=0;k<=n;k++){
    const u=k/n,q=line[k],[a,b]=radius(u);t.subVectors(line[Math.min(n,k+1)],line[Math.max(0,k-1)]).normalize();x.crossVectors(Math.abs(t.y)>.95?new T.Vector3(1,0,0):up,t).normalize();y.crossVectors(t,x)
    for(let j=0;j<=seg;j++){const r=j/seg*6.2832,c=Math.cos(r)*a,s=Math.sin(r)*b;g.p.push(q.x+x.x*c+y.x*s,q.y+x.y*c+y.y*s,q.z+x.z*c+y.z*s);g.c.push(...color(u,r));g.w.push(wiggle(u));if(k&&j<seg){const e=base+k*(seg+1)+j,f=e-seg-1;g.i.push(f,f+1,e,e,f+1,e+1)}}
  }
  // 兩端封口：略微鼓出去的一個點
  for(const k of [0,n]){
    const q=line[k],o=line[k?n-1:1],r=radius(k/n)[0],c=g.p.length/3,b=base+k*(seg+1);t.subVectors(q,o).normalize()
    g.p.push(q.x+t.x*r*.45,q.y+t.y*r*.45,q.z+t.z*r*.45);g.c.push(...color(k/n,0));g.w.push(wiggle(k/n))
    for(let j=0;j<seg;j++)if(k)g.i.push(b+j,b+j+1,c);else g.i.push(b+j+1,b+j,c)
  }
}
const curve=(n:number,f:(u:number)=>[number,number,number])=>Array.from({length:n+1},(_,i)=>new T.Vector3(...f(i/n)))
const done=(g:G)=>{const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(g.p,3));o.setAttribute('color',new T.Float32BufferAttribute(g.c,3));o.setAttribute('aW',new T.Float32BufferAttribute(g.w,1));o.setIndex(g.i);o.computeVertexNormals();return o}
const cap=(u:number,e=.12)=>Math.sqrt(Math.max(0,1-Math.max(0,(u-(1-e))/e)**2))*Math.sqrt(Math.max(0,1-Math.max(0,(e-u)/e)**2))
export function grub(){
  const g:G={p:[],c:[],w:[],i:[]}
  // 肥胖的蠐螬：彎成 C 形、一節一節、半透明的乳白，尾端透出深色的內臟
  const at=(u:number):[number,number,number]=>{const a=(u-.5)*2.7;return [.30*Math.cos(a)-.22,.145,.42*Math.sin(a)]}
  tube(g,curve(44,at),u=>{const r=(.095+.06*Math.sin(Math.PI*Math.min(1,u*.9+.12)))*cap(u,.10)*(1-.11*Math.abs(Math.cos(u*Math.PI*10))**3);return [r,r*.94]},(u,r)=>{const f=1-.24*Math.abs(Math.cos(u*Math.PI*10))**6,b=T.MathUtils.smoothstep(.30-u,0,.25)*.55,s=.9+.1*Math.sin(r);return [.86*f*s*(1-b*.55),.70*f*s*(1-b*.65),.44*f*s*(1-b*.60)]},u=>u,14)
  const h=at(.985),d=at(.93),dir=new T.Vector3(h[0]-d[0],0,h[2]-d[2]).normalize()
  tube(g,curve(8,u=>[h[0]+dir.x*(u*.13-.035),.142,h[2]+dir.z*(u*.13-.035)]),u=>{const r=.082*Math.sin(Math.PI*(.10+.86*u))**.6;return [r,r]},u=>u>.8?[.05,.022,.01]:[.40,.16,.045],()=>1,12)
  for(let k=0;k<3;k++)for(const s of [-1,1]){const u=.82+k*.055,q=at(u);tube(g,curve(3,t=>[q[0]+(s*.05+.06*t*s),.10-.085*t,q[2]+.03*t]),t=>[.012*(1-t*.6),.012*(1-t*.6)],()=>[.52,.27,.09],()=>u,5)}
  return done(g)
}
export function beetle(){
  const g:G={p:[],c:[],w:[],i:[]},ink=(k:number):[number,number,number]=>[.052*k,.036*k,.027*k]
  // 鞘翅有縱溝、中縫；前胸背板、頭、觸角、六隻分節的長腿
  tube(g,curve(18,u=>[0,.175-.02*u,-.47+u*.62]),u=>{const r=Math.sin(Math.PI*(.04+.90*u))**.55;return [.205*r,.150*r]},(u,r)=>{const f=.75+.75*Math.abs(Math.sin(r*9))*(Math.sin(r)>0?1:.2),m=Math.abs(r-1.5708)<.12?.35:1;return ink(f*m)},()=>0,22)
  tube(g,curve(8,u=>[0,.155,.13+u*.20]),u=>{const r=Math.sin(Math.PI*(.13+.76*u))**.5;return [.158*r,.112*r]},()=>ink(1.15),()=>0,16)
  tube(g,curve(7,u=>[0,.140,.30+u*.16]),u=>{const r=Math.sin(Math.PI*(.12+.82*u))**.6;return [.085*r,.070*r]},()=>ink(1.4),()=>0,12)
  for(const s of [-1,1]){
    tube(g,curve(6,t=>[s*(.05+.15*t),.15+.07*Math.sin(t*2.4),.43+.16*t]),t=>[.0085+.003*(t>.7?1:0),.0085],()=>[.09,.05,.03],()=>0,5)
    for(let k=0;k<3;k++){const z=.20-k*.20,o=[.16,-.03,-.24][k],w=(k%2?1:-1)*s
      const J:[number,number,number][]=[[s*.10,.115,z],[s*.27,.235,z+o*.5],[s*.40,.045,z+o*1.15],[s*.46,.004,z+o*1.5]]
      for(let q=0;q<3;q++)tube(g,[new T.Vector3(...J[q]),new T.Vector3(...J[q+1])],t=>{const r=[.021,.014,.008][q]*(1-t*.3);return [r,r]},()=>ink(1.5),t=>w*(q+t)/3,6)}
  }
  return done(g)
}
/** 一批蟲。kind 決定形狀；材質帶濕潤的亮光 */
export function bugs(parent:T.Object3D,kind:'grub'|'beetle',n:number){
  const soft=kind==='grub',m=patch(new T.MeshLambertMaterial({vertexColors:true}),{key:'bug-'+kind,vertHead:'attribute float aW;varying vec3 vBN;',
    vert:{beginnormal_vertex:'#C\n vBN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);',begin_vertex:soft?'#C\n transformed.x+=.035*sin(uTime*7.+aW*7.+instanceMatrix[3].x*9.);transformed.y+=.012*max(0.,sin(uTime*9.+aW*12.));':'#C\n float st=sin(uTime*24.+instanceMatrix[3].x*3.);transformed.z+=aW*.085*st;transformed.y+=abs(aW)*.045*max(0.,cos(uTime*24.+instanceMatrix[3].x*3.)*sign(aW));'},
    fragHead:'varying vec3 vBN;',frag:{lights_fragment_end:`{vec3 V=normalize(cameraPosition-vWP),H=normalize(V+uSunDir);float s=pow(max(0.,dot(normalize(vBN),H)),${soft?'26.':'48.'}),f=pow(1.-max(0.,dot(normalize(vBN),V)),3.);reflectedLight.indirectDiffuse+=uSunCol*s*${soft?'.10':'.22'}+uHor*f*${soft?'.10':'.16'}${soft?'+diffuseColor.rgb*uSunCol*.10':''};}`}})
  const o=new T.InstancedMesh(soft?grub():beetle(),m,n);o.count=0;o.frustumCulled=false;o.castShadow=o.receiveShadow=true;parent.add(o);return o
}
