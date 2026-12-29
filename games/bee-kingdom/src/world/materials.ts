import * as T from 'three'
import type { Maps } from './tex'

export const lighting=(maps:Maps)=>({
  ...maps, sunDir:{value:new T.Vector3()}, clock:{value:0}, storm:{value:0},
  dusk:{value:0}, wind:{value:0}, rain:{value:0}, player:{value:new T.Vector3()},
  haze:{value:new T.Color()}
})
export type Light=ReturnType<typeof lighting>
const common=`
  uniform float clock,storm,wind,rain,dusk;
  uniform vec3 sunDir,player;
  varying vec3 worldP,detail,meta;
`
const skin=`
  uniform highp sampler2DArray terrainMap,petalMap;
  vec3 earth(vec2 uv,float layer){ vec3 c=texture(terrainMap,vec3(uv,layer)).rgb; return c*c; }
  vec3 relief(vec2 uv,float layer){return texture(terrainMap,vec3(uv,layer+4.)).xyz*2.-1.;}
  vec3 flowers(vec2 uv,float layer){ vec3 c=texture(petalMap,vec3(uv,layer)).rgb;return c*c; }
  float shadowWave(vec2 p){
    p=p*.005+vec2(clock*.17,-clock*.066);
    return smoothstep(-.8,.68,sin(p.x+sin(p.y*.8))+sin(p.y+sin(p.x*1.83)));
  }
`
const bloom=`
  float species=meta.x, honey=meta.y, age=meta.z;
  vec2 flowerUv=clamp(st,.002,.998);
  if(code<.5){
    base=flowers(flowerUv,species);
    bump=texture(petalMap,vec3(flowerUv,species+5.)).xyz*2.-1.;
    float ridge=sin(85.*st.x+3.*sin(4.*st.y+age*4.));
    base*=mix(vec3(1.),vec3(1.02,.83,.55),age*age*smoothstep(.6,1.,st.y)*.54);
    base*=.97+.03*ridge;
    float x=st.x-.5;
    float lines=exp(-150.*x*x)+.44*exp(-950.*pow(abs(abs(x)-.15-.035*sin(st.y*4.)),2.));
    float inward=.58+.42*cos(st.y*14.+clock*2.9+age);
    float tip=1.-smoothstep(.47,1.,st.y);
    emission=honey*tip*(.14+.68*lines*inward)*vec3(1.,.57,.13);
    base*=.61+.39*smoothstep(.0,.42,st.y);
    trans=.74;
    if(species>2.5){
      // 鐘內的白喉只留在下唇；斑點和透光都沿用原圖色素，避免加白洗掉深斑。
      float throat=1.-smoothstep(.09,.24,abs(x));
      base*=mix(vec3(.78,.075,.84),vec3(.94,.44,.68),throat);
      base.b=max(base.b,base.r*.34);
      base=mix(vec3(dot(base,vec3(.36,.5,.14))),base,.74)*(.62+.3*st.y);
      emission=base*(vec3(.14,.04,.21)+honey*tip*lines*inward*vec3(.47,.21,.34));
      trans=.62;
    }
  }else if(code<1.5){
    base=flowers(flowerUv,4.);
    bump=texture(petalMap,vec3(flowerUv,9.)).xyz*2.-1.;
    if(species<.5) base=base*vec3(1.6,1.65,.5)+vec3(.36,.14,.004);
    emission=honey*vec3(.47,.205,.012)*(1.-smoothstep(.18,.53,length(st-.5)));
  }else if(code<2.5){
    base=mix(vec3(.095,.033,.009),vec3(1.,.46,.02),st.y)*(.66+.34*meta.z);
    emission=honey*vec3(.22,.105,.007);
  }else if(code<3.5) base=vec3(.027,.007,.023)*(.45+.55*st.y);
  else if(code<4.5) base=vec3(.21,.29,.053)*(.7+.3*cos(75.4*st.x));
  else if(code<5.5){base=vec3(.93,.75,.72);trans=.72;}
  else {base=vec3(.084,.19,.014);trans=.32;}
`
const greenery=`
  if(code<.5){
    vec2 uv=worldP.xz*.029;
    float m=smoothstep(-.5,.48,sin(uv.x*.51+sin(uv.y))+cos(uv.y*.78+uv.x*.3)+.55*sin(uv.x*2.2-uv.y));
    float fleck=earth(uv*.34+uv.yx*.16,1.).g;
    float mottling=.5+.25*sin(worldP.x*.017+sin(worldP.z*.009))+.25*cos(worldP.z*.027+worldP.x*.011);
    vec3 turf=mix(vec3(.049,.115,.022),vec3(.168,.266,.037),mottling)*(.68+fleck*1.38);
    base=mix(earth(uv,0.)*vec3(.62,.79,.43),turf,.74+.26*m);
    base*=mix(vec3(1.),vec3(1.54,.91,.52),dusk);
    bump=mix(relief(uv,0.),relief(uv*.8,1.),m);
    base*=.47+.53*smoothstep(30.,120.,length(worldP.xz));
    // 低角度日照時地表也反射草梢的散射光，銜接稀疏草卡與遠處坡面。
    emission=base*(.29+.72*dusk+.18*storm)*(.76+.24*m);
  }else if(code<1.5){
    float rib=exp(-abs(st.x-.5)*62.);
    // 共用素材是褐色的落葉，保留明暗與脈紋，將 UV 限在葉緣內。
    vec2 leafUV=vec2(.5+(st.x-.5)*(.28+.58*sin(3.14159*st.y)),.17+.66*st.y);
    float veins=earth(leafUV,2.).r;
    base=vec3(.21,.5,.044)*veins+vec3(.044,.079,.008)*rib;
    bump=relief(leafUV,2.);
    trans=.47;
  }else if(code<2.5){
    base=mix(vec3(.045,.114,.008),vec3(.24,.35,.052),.5+.4*sin(st.x*42.));
    emission+=vec3(.26,.22,.073)*pow(1.-abs(dot(N,V)),4.)*(.45+.55*sin(190.*st.y));
    trans=.31;
  }else if(code<3.5){
    float rib=exp(-abs(st.x-.5)*29.);
    base=mix(vec3(.024,.062,.006),vec3(.215,.39,.036),st.y)*(.68+.51*meta.y);
    base+=vec3(.09,.125,.016)*rib;
    base*=mix(vec3(1.),vec3(1.42,.91,.54),meta.z);
    trans=.64;
  }else if(code<4.5){
    vec2 uv=st;
    float growth=.5+.28*sin(9.*uv.x+uv.y)+.22*sin(5.3*uv.y-uv.x);
    float m=(1.-smoothstep(14.,89.+71.*growth,worldP.y))*smoothstep(.08,.4,earth(uv*.62,1.).g)*growth;
    base=mix(earth(uv,3.),earth(uv*.62,1.),m);
    bump=mix(relief(uv,3.),relief(uv*.62,1.),m)*1.6;
    vec3 delta=worldP-(worldP.z< -1350.?vec3(120.,150.,-2702.):vec3(0.,120.,-38.));
    float depth=delta.z*(worldP.z< -1350.?-1.:1.);
    if(length(vViewPosition)<58.){
      float nearBark=1.-smoothstep(22.,58.,length(vViewPosition));
      vec2 grain=uv*5.7;
      base*=mix(1.,.78+earth(grain,3.).r*1.53,nearBark);
      bump+=relief(grain,3.)*(.86*nearBark);
    }
    float lip=length(delta.xy*vec2(1.,.54));
    float wall=(1.-smoothstep(6.,9.,lip))*smoothstep(0.,6.,depth);
    base*=1.-wall*.96;
    emission+=vec3(.32,.075,.006)*wall*smoothstep(5.,19.,depth)*(.45+.55*base.r);
    // 著陸處以木台表面座標取紋理，避免原本垂直樹皮拉成長條。
    if(delta.y< -4. && delta.y> -13. && depth<0. && lip<10.){
      float worn=(1.-smoothstep(2.4,5.9,abs(delta.x)))*smoothstep(1.,4.,-depth)*smoothstep(.12,.71,N.y*viewMatrix[1].y+N.x*viewMatrix[1].x+N.z*viewMatrix[1].z);
      vec2 wood=vec2(delta.x*.112,depth*.054);
      float rings=.5+.5*sin(19.*wood.x+sin(wood.y*17.)+.4*sin(delta.x*12.));
      base=mix(base,mix(vec3(.17,.122,.082),vec3(.33,.215,.12),earth(wood*2.3,3.).g)*(.5+.22*rings+1.25*earth(wood*3.1,3.).r),worn);
      bump=mix(bump,1.5*relief(wood*3.1,3.),worn);
      emission+=vec3(.12,.042,.006)*worn*smoothstep(-8.,0.,depth);
    }
  }else if(code<5.5){
    vec2 uv=vec2(st.x*2.6,1.35*st.y+.05*sin(st.x*29.));
    float streak=earth(uv,3.).r;
    bump=relief(uv,3.)*.93;
    base=mix(vec3(.05,.021,.009),vec3(.26,.108,.034),smoothstep(.06,.6,streak));
    emission=vec3(.22,.066,.006)*streak*pow(max(0.,1.-st.y),1.5);
  }else if(code<6.5){
    base=vec3(.009,.003,.001);
    emission=vec3(.95,.3,.04)*pow(max(0.,1.-st.y),2.)*(.35+1.5*earth(vec2(st.x*2.1,st.y*1.7),3.).r);
  }else if(code<7.5){
    base=earth(st,0.)*1.48; bump=relief(st,0.);
  }else if(code<8.5){
    vec2 fallen=st*vec2(.58,.47)+vec2(.21,.24);
    base=earth(fallen,2.)*vec3(1.08,.93,.69); bump=relief(fallen,2.);
  }else{
    base=vec3(.61,.57,.24);
    emission=vec3(.46,.38,.15)*st.y;
    trans=.64;
  }
`

/** 維持 three 的陰影、霧與粗糙度計算，僅把薄片的透光與花蜜加回去。 */
export function surfaceMaterial(u:Light, flower=false) {
  const m=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.81})
  m.customProgramCacheKey=()=>flower?'ray':'oak'
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u)
    s.vertexShader=common+'attribute float part;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      detail=vec3(uv,part);
      meta=vec3(0.);
      #ifdef USE_INSTANCING
        meta=instanceColor;
        worldP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        ${flower?'':`
          if(part==3.){
            vec2 root=instanceMatrix[3].xz;
            float dist=length(cameraPosition.xz-root);
            float fade=meta.x<.5?1.-smoothstep(51.,71.,dist):1.-smoothstep(114.,148.,dist);
            fade*=smoothstep(3.,12.,dist);
            fade*=1.-smoothstep(49.,81.,cameraPosition.y-instanceMatrix[3].y);
            transformed.y=(transformed.y+1.5)*fade*(1.-storm*.37)-1.5;
            transformed.xz*=fade;
            float wave=sin(dot(root,vec2(.039,.019))-clock*2.8+sin(root.y*.024-clock));
            transformed.x+=((.9+wind*1.8)*wave+storm*7.)*uv.y*uv.y*fade;
            transformed.z+=sin(clock*1.66+root.x*.13)*uv.y*.55*fade;
          }`}
        // 近到會切穿的葉片與花瓣向各自的根或花心收攏，避免透明網點。
        ${flower?`
          if(part==0.){
            float gap=length(worldP-cameraPosition);
            transformed*=.24+.76*smoothstep(.58,2.35,gap);
          }`:`
          if(part==1. || part==3.){
            float gap=length(worldP-cameraPosition);
            transformed*=smoothstep(.65,3.6,gap);
          }`}
        worldP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      #else
        worldP=(modelMatrix*vec4(position,1.)).xyz;
      #endif
    `)
    s.fragmentShader=common+skin+s.fragmentShader.replace('#include <color_fragment>','')
      .replace('#include <normal_fragment_maps>',`
        vec3 N=normalize(normal),V=normalize(vViewPosition),L=mat3(viewMatrix)*sunDir;
        vec3 base=vec3(1.),emission=vec3(0.),bump=vec3(0.);
        float trans=0.,code=detail.z;
        vec2 st=detail.xy;
        ${flower?bloom:greenery}
        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
        vec2 tx=dFdx(st),ty=dFdy(st);
        vec3 B=cross(dy,N),A=cross(N,dx);
        vec3 U=B*tx.x+A*ty.x,W=B*tx.y+A*ty.y;
        normal=normalize(N+.69*(U*bump.x+W*bump.y)*inversesqrt(max(1.e-12,max(dot(U,U),dot(W,W)))));
        float sunlit=max(0.,-dot(N,L))+.42*pow(max(0.,dot(-V,L)),4.);
        float shade=1.-storm*.28*shadowWave(worldP.xz);
        vec3 contact=(worldP-player)*vec3(1.8,2.4,1.8);
        shade*=1.-.41*exp(-dot(contact,contact));
        float under=1.-smoothstep(56.,290.,min(length(worldP.xz),length(worldP.xz-vec2(120.,-2750.))));
        vec2 leafShadow=worldP.xz*.086+worldP.y*.051+sin(clock*.71)*.23;
        shade*=1.-.32*under*smoothstep(-.7,.84,sin(leafShadow.x+cos(leafShadow.y))+cos(1.6*leafShadow.y));
        float rim=pow(clamp(1.-abs(dot(N,V)),0.,1.),2.);
        float through=pow(max(0.,dot(L,-V)),3.);
        float edge=${flower?'(code<.5?smoothstep(.64,1.,max(st.y,2.*abs(st.x-.5))):0.)':'(code==3.?st.y*st.y:0.)'};
        vec3 fringe=${flower?'(meta.x>2.5?base*vec3(1.,.61,1.16):vec3(1.,.7,.26))':'vec3(1.,.7,.26)'};
        emission+=fringe*edge*(.08+.62*through+.24*rim+.14*storm)*(.72+dusk);
        diffuseColor.rgb=base*shade*mix(vec3(.68,.93,.89),vec3(1.),smoothstep(-.38,.38,dot(N,L)));
        vec3 transmission=${flower?'(meta.x>2.5?vec3(1.,.68,.98):vec3(1.,.89,.63))':'vec3(1.,.89,.63)'};
        totalEmissiveRadiance+=emission+base*trans*(.23+sunlit*1.4)*shade*transmission;
        roughnessFactor=${flower?'.74':'(code>4.5 && code<5.5?.31+.37*abs(bump.x):.87)'}-rain*.22;
      `)
    if(!flower)s.vertexShader=s.vertexShader.replace('#include <fog_vertex>',`
      #include <fog_vertex>
      #ifdef USE_FOG
        if(part==4.)vFogDepth*=.65;
      #endif
    `)
  }
  return m
}
