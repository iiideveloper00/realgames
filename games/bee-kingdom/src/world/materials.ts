import { reflection,reflectionGLSL } from '../render/reflection'
import { terrainGLSL } from './litter'
import * as T from 'three'
import type { Maps } from './tex'

export const lighting=(maps:Maps)=>({
  ...maps,...reflection,scanFade:{value:0},floorColor:{value:null as T.Texture|null},
  floorRelief:{value:null as T.Texture|null},barkColor:{value:null as T.Texture|null},barkRelief:{value:null as T.Texture|null},coverDensity:{value:1}, sunDir:{value:new T.Vector3()}, clock:{value:0}, storm:{value:0},
  dusk:{value:0}, wind:{value:0}, rain:{value:0}, player:{value:new T.Vector3()},
  haze:{value:new T.Color()}
})
export type Light=ReturnType<typeof lighting>
const common=`
  uniform float scanFade;
  uniform float clock,storm,wind,rain,dusk,coverDensity;
  uniform vec3 sunDir,player;
  varying vec3 worldP,detail,meta;
`
export const terrainColor=`
  uniform highp sampler2DArray terrainMap;
  vec3 earth(vec2 uv,float layer){ vec3 c=texture(terrainMap,vec3(uv,layer)).rgb; return c*c; }
`
const terrainSkin=terrainColor+`
  vec3 relief(vec2 uv,float layer){return texture(terrainMap,vec3(uv,layer+8.)).xyz*2.-1.;}
`
// 洞唇、備援樹幹和掃描樹幹共用色階。用同一筆青苔的明暗做斑塊雜訊。
export const oakSkin=`
  vec3 timber(vec3 wood){
    return vec3(.034,.027,.019)+vec3(1.12,.96,.76)*dot(wood,vec3(.38,.53,.09));
  }
  vec3 mossyBark(vec3 wood,vec3 p,float up){
    vec3 moss=earth(p.xy*.026+vec2(p.z*.017,0.),1.);
    float growth=smoothstep(.19,.37,moss.g+.16*up+.055*(1.-smoothstep(15.,115.,p.y)));
    return mix(timber(wood),moss*vec3(1.05,.8,1.)+vec3(.023,.023,.012),growth*.78);
  }
`
// 同一片葉的雙面共用受光上限，根部遮蔽也不能把葉片壓成黑線。
export const bladeLight=`
  vec3 grassLight(vec3 pigment,float sun,float back,float shade){
    vec3 peak=max(pigment,vec3(.052,.092,.012))*mix(vec3(1.66,1.52,1.14),vec3(1.8,1.04,.55),dusk)*(1.-.4*storm);
    float through=.52*max(0.,-sun)+.48*back;
    vec3 light=vec3(.23+.77*max(0.,sun))+vec3(1.,.82,.36)*through;
    return peak*clamp(light*shade,.30,1.);
  }
`
const groundSkin=`
  uniform sampler2D floorColor,floorRelief,barkColor,barkRelief;
  vec3 earthGrad(vec2 uv,float layer,vec2 dx,vec2 dy){
    vec3 c=textureGrad(terrainMap,vec3(uv,layer),dx,dy).rgb;return c*c;
  }
  vec3 reliefGrad(vec2 uv,float layer,vec2 dx,vec2 dy){
    return textureGrad(terrainMap,vec3(uv,layer+8.),dx,dy).xyz*2.-1.;
  }
  void barkScan(vec2 uv,inout vec3 wood,inout vec3 bump,bool lip){
    vec3 oak=texture2D(barkColor,uv).rgb;
    wood=mix(wood,lip?clamp(oak,.018,.41):oak,scanFade*(lip?.66:.72));
    bump.xy=mix(bump.xy,texture2D(barkRelief,uv).xy*2.-1.,scanFade*(lip?.78:.75));
  }
`
const flowerSkin=`
  uniform highp sampler2DArray petalMap;
  vec3 flowers(vec2 uv,float layer){ vec3 c=texture(petalMap,vec3(uv,layer)).rgb;return c*c; }
`
const cloud=`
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
    float fibre=sin(187.*st.x+3.5*sin(st.y*5.+age)+.8*ridge);
    float vein=pow(max(0.,.5+.5*ridge),7.);
    bump.x+=.14*ridge+.052*fibre;
    base*=(.94+.043*ridge+.035*fibre+.11*vein)*(.95+.09*age);
    float x=st.x-.5;
    float lines=exp(-150.*x*x)+.44*exp(-950.*pow(abs(abs(x)-.15-.035*sin(st.y*4.)),2.));
    float inward=.58+.42*cos(st.y*14.+clock*2.9+age);
    float tip=1.-smoothstep(.47,1.,st.y);
    emission=honey*tip*(.14+.68*lines*inward)*vec3(1.,.57,.13);
    base*=.61+.39*smoothstep(.0,.42,st.y);
    trans=.74;
    if(species>1.5 && species<2.5){
      float rib=x*(.78+.22*st.y)+.013*sin(st.y*5.+age*4.);
      float veins=abs(fract(8.*rib+sign(rib)*.32*st.y)-.5);
      float channel=1.-smoothstep(.008,.066,veins);
      float midrib=exp(-abs(rib)*54.);
      base*=1.05-.22*channel-.17*midrib;
      bump.x+=.24*channel*sign(rib)+.19*sin(53.*rib);
      trans=.82+.21*st.y-.35*channel;
      emission+=base*vec3(.29,.19,.026)*(.28+st.y)*(1.-midrib);
    }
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
    bump=vec3(.19*sin(38.*st.x),.08*cos(19.*st.y),.55);
    base=mix(vec3(.095,.033,.009),vec3(1.,.46,.02),st.y)*(.66+.34*meta.z);
    if(age<0.)base=mix(vec3(.18,.199,.012),vec3(.84,.475,.027),st.y);
    emission=honey*vec3(.22,.105,.007)*max(age,0.);
  }else if(code<3.5) base=vec3(.027,.007,.023)*(.45+.55*st.y);
  else if(code<4.5) base=vec3(.21,.29,.053)*(.7+.3*cos(75.4*st.x));
  else if(code<5.5){base=vec3(.93,.75,.72);trans=.72;}
  else if(code<6.5){base=vec3(.084,.19,.014);trans=.32;}
  else if(code<7.5){
    float fres=pow(1.-abs(dot(N,V)),3.);
    base=flowers(vec2(.5,.68),species)*(.54+.26*fres);
    emission=vec3(.29,.44,.52)*fres+vec3(3.8,3.2,2.6)*pow(max(0.,dot(reflect(-V,N),L)),64.);
    trans=.4;
  }else{
    base=vec3(.98,.59,.024)*(.88+.12*sin(41.*st.x+17.*st.y));
    emission=base*.46;
  }
`
const soil=`
  if(code<.5){
    vec2 uv=worldP.xz*.029;
    uv+=.16*sin(uv.yx*.84+sin(uv*.7));
    float m=smoothstep(-.5,.48,sin(uv.x*.51+sin(uv.y))+cos(uv.y*.78+uv.x*.3)+.55*sin(uv.x*2.2-uv.y));
    float fleck=earth(uv*.34+uv.yx*.16,1.).g;
    float mottling=.5+.25*sin(worldP.x*.017+sin(worldP.z*.009))+.25*cos(worldP.z*.027+worldP.x*.011);
    vec3 turf=mix(vec3(.049,.115,.022),vec3(.168,.266,.037),mottling)*(.68+fleck*1.38);
    vec2 loamUV=mat2(.8,-.6,.6,.8)*uv*2.73;
    vec3 grit=earth(loamUV,0.);
    m=smoothstep(.12,.66,m+.51*(fleck-.19)+.26*grit.g);
    vec2 dxUV=dFdx(uv),dyUV=dFdy(uv),dxLoam=dFdx(loamUV),dyLoam=dFdy(loamUV);
    float weight=0.;
    vec4 moss=vec4(0.),grain=vec4(0.);
    if(scanFade>0.){
      vec2 q=worldP.xz/110.;
      moss=texture2D(floorColor,q);
      grain=texture2D(floorRelief,q);
      weight=scanFade*smoothstep(-.61,.38,moss.a+.52*m-.46);
    }
    // 掃描層全覆蓋時，舊地表僅需保留決定混色與散射的兩筆訊號。
    if(weight<1.){
      base=mix(mix(earthGrad(uv,0.,dxUV,dyUV),grit,.34)*vec3(.93,.87,.78),turf,.08+.9*m);
      base*=mix(vec3(1.),vec3(1.54,.91,.52),dusk);
      if(m<1.)bump=reliefGrad(uv,0.,dxUV,dyUV);
      if(m>0.)bump=mix(bump,reliefGrad(uv*.8,1.,dxUV*.8,dyUV*.8),m);
      bump.xy+=.41*reliefGrad(loamUV,0.,dxLoam,dyLoam).xy;
    }
    if(weight>0.){
      base=mix(base,moss.rgb*(.54+.69*grain.a),weight);
      bump=mix(bump,vec3(grain.xy*2.-1.,grain.z),weight);
    }
    base*=.47+.53*smoothstep(30.,120.,length(worldP.xz));
    // 低角度日照時地表也反射草梢的散射光，銜接稀疏草卡與遠處坡面。
    emission=base*(.29+.72*dusk+.18*storm)*(.76+.24*m);
  }else
`
const stems=`
  if(code<1.5){
    float rib=exp(-abs(st.x-.5)*62.);
    // 共用素材是褐色的落葉，保留明暗與脈紋，將 UV 限在葉緣內。
    vec2 leafUV=vec2(.5+(st.x-.5)*(.28+.58*sin(3.14159*st.y)),.17+.66*st.y);
    float veins=earth(leafUV,2.).r;
    base=vec3(.21,.5,.044)*veins+vec3(.044,.079,.008)*rib;
    bump=relief(leafUV,2.);
    float vein=abs(fract(10.*st.y-3.8*abs(st.x-.5)+.18*sin(st.y*19.))-.5);
    float branch=(1.-smoothstep(.012,.063,vein))*sin(st.y*3.14159);
    bump.x+=.21*branch*sign(st.x-.5);
    base+=vec3(.056,.082,.011)*branch;
    float fringe=smoothstep(.42,.5,abs(st.x-.5))*(.5+.5*sin(st.y*503.));
    emission+=vec3(.46,.53,.22)*fringe*(.23+pow(max(0.,dot(-V,L)),3.));
    trans=.64;
    if(length(vViewPosition)<65.){
      // A refractive highlight and a displaced dark caustic, fixed in leaf coordinates.
      vec2 tile=st*vec2(6.,11.),id=floor(tile)+meta.y;
      float seed=fract(sin(dot(id,vec2(73.72,19.18)))*1327.91);
      vec2 q=(fract(tile)-.5+.23*sin(id.yx*9.3))/mix(.064,.185,seed);
      q.y*=.87+.36*seed;
      float d=dot(q,q),bead=(1.-smoothstep(.64,1.,d))*smoothstep(.69,.85,seed);
      vec2 spark=q-vec2(-.31,.35);
      base*=1.-.34*bead;
      bump.xy+=bead*q*2.4;
      emission+=vec3(.83,1.,.96)*bead*(.077+.52*max(0.,-q.y)+2.8*exp(-dot(spark,spark)*14.));
    }
  }else if(code<2.5){
    base=mix(vec3(.045,.114,.008),vec3(.24,.35,.052),.5+.4*sin(st.x*42.));
    emission+=vec3(.26,.22,.073)*pow(1.-abs(dot(N,V)),4.)*(.45+.55*sin(190.*st.y));
    bump=relief(st*vec2(1.,3.),7.);
    trans=.31;
  }
`
const blades=`
  else if(code<3.5){
    float rib=exp(-abs(st.x-.5)*29.);
    base=mix(vec3(.024,.062,.006),vec3(.215,.39,.036),st.y)*(.68+.51*meta.y);
    base+=vec3(.09,.125,.016)*rib;
    base*=mix(vec3(1.),vec3(1.42,.91,.54),meta.z);
    bump=relief(st,7.);
    base*=.63+earth(st,7.).g;
  }
`
const bark=`
  else if(code<4.5){
    vec3 delta=worldP-(worldP.z< -1350.?vec3(120.,150.,-2702.):vec3(0.,120.,-38.));
    float depth=delta.z*(worldP.z< -1350.?-1.:1.);
    float lip=length(delta.xy*vec2(1.,.54));
    float inner=(1.-smoothstep(5.,8.,lip))*smoothstep(-.65,.9,depth);
    // Run the fibres around the opening, then along the tunnel, never across a UV tile seam.
    vec2 uv=st;
    float nearBark=1.-smoothstep(17.,60.,length(vViewPosition));
    vec2 grain=uv*vec2(7.4,6.2);
    float sill=(1.-smoothstep(2.7,6.1,abs(delta.x)))*smoothstep(.35,3.,-depth)
      *(1.-smoothstep(7.6,11.,-delta.y))*smoothstep(3.,5.,-delta.y);
    grain=mix(grain,vec2(delta.x*.36,depth*.166),sill);
    grain.x+=.039*sin(grain.y*5.+.63*sin(grain.x*14.))+.013*sin(grain.y*17.+grain.x*4.);
    vec3 wood=earth(grain,3.);
    // 把原本的法線取樣留給青苔。備援靠下方的細紋，掃描載入後再混入凹凸。
    vec3 reliefWood=vec3(0.);
    if(scanFade>0.)barkScan(grain,wood,reliefWood,true);
    float phase=grain.x*152.+wood.g*7.+.64*sin(45.*grain.y+grain.x*13.);
    float fibre=sin(phase)*(1.-smoothstep(.8,3.2,fwidth(phase)));
    float split=abs(fract(grain.x*6.3+.06*sin(11.*grain.y)+wood.g*.29)-.5);
    float crack=(1.-smoothstep(.005,.038,split))*smoothstep(-.15,.7,sin(grain.y*12.+2.*grain.x));
    base=mossyBark(wood,worldP,(N*mat3(viewMatrix)).y+.35*reliefWood.y);
    base=mix(base,vec3(.21,.145,.083)*(.54+wood.r*2.6),sill*.68);
    base*=1.+nearBark*(.098*fibre-.37*crack);
    bump=vec3(reliefWood.xy*.94+vec2(.12*fibre-.26*crack,0.)*nearBark,.79);
    base*=1.-inner*.74;
    emission+=vec3(.095,.032,.006)*inner*smoothstep(1.,17.,depth)*(.35+2.7*wood.r);
    emission+=base*(.26+.43*sill)*(1.-smoothstep(0.,7.,depth))*nearBark;
  }else if(code<5.5){
    vec2 uv=st*vec2(8.,6.2);
    uv.x+=.038*sin(uv.y*8.+.63*sin(uv.x*12.57));
    vec3 wood=earth(uv,3.);
    bump=relief(uv,3.);
    if(scanFade>0.)barkScan(uv,wood,bump,false);
    base=timber(wood)*vec3(1.14,.95,.78);
    emission=base*.35+vec3(.023,.008,.001);
  }else if(code<6.5){
    base=vec3(.009,.003,.001);
    emission=vec3(.95,.3,.04)*pow(max(0.,1.-st.y),2.)*(.35+1.5*earth(vec2(st.x*2.1,st.y*1.7),3.).r);
  }
`
const debris=`
  else if(code<7.5){
    base=earth(st,4.)*(.56+.71*meta.y); bump=relief(st,4.);
  }else if(code<8.5){
    vec2 fallen=st*vec2(.58,.47)+vec2(.21,.24);
    base=earth(fallen,2.)*vec3(1.08,.93,.69); bump=relief(fallen,2.);
  }else if(code>9.5){
    float layer=code<10.5?0.:code<11.5?3.:code<12.5?7.:6.;
    base=earth(st,layer)*(.75+.42*meta.y);
    bump=relief(st,layer);
    if(code>11.5 && code<12.5){
      base+=vec3(.087,.106,.035)*(1.-smoothstep(.022,.092,abs(st.y-.51-.21*abs(st.x-.5))));
      trans=.47;
    }
  }else{
    base=vec3(.61,.57,.24);
    emission=vec3(.46,.38,.15)*st.y;
    trans=.64;
  }
`

// 場景固定一盞方向光與一盞半球光。沿用 Three 的頂點、燈光、DFG 和霧參數，
// 只算非金屬的純量 GGX。保留四個硬體線性 PCF 取樣和原本的逐像素旋轉。
const meadowLight=`
  #include <common>
  #include <fog_pars_fragment>
  varying vec3 vNormal,vViewPosition;
  uniform sampler2D dfgLUT;
  uniform bool receiveShadow;
  struct DirectionalLight {vec3 direction;vec3 color;};
  struct HemisphereLight {vec3 direction;vec3 skyColor;vec3 groundColor;};
  uniform DirectionalLight directionalLights[1];
  uniform HemisphereLight hemisphereLights[1];
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    struct DirectionalLightShadow {
      float shadowIntensity,shadowBias,shadowNormalBias,shadowRadius;
      vec2 shadowMapSize;
    };
    uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
    uniform highp sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
    varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
    float meadowPCF(){
      vec3 delta=worldP-player;
      if(dot(delta,delta)>117.*117.)return 1.;
      DirectionalLightShadow sun=directionalLightShadows[0];
      vec4 coord=vDirectionalShadowCoord[0];
      vec3 p=coord.xyz/coord.w;
      p.z+=sun.shadowBias;
      if(any(lessThan(p.xy,vec2(0.))) || any(greaterThan(p,vec3(1.))))return 1.;
      float phi=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*PI2;
      vec2 a=vec2(cos(phi),sin(phi))*sun.shadowRadius/sun.shadowMapSize.x;
      mat2 spin=mat2(a,vec2(-a.y,a.x));
      const vec2 taps[4]=vec2[4](vec2(.353553,0.),vec2(-.451544,.413652),
        vec2(.069116,-.787542),vec2(.569142,.742346));
      float light=0.;
      for(int i=0;i<4;i++)light+=texture(directionalShadowMap[0],p+vec3(spin*taps[i],0.));
      return mix(1.,light*.25,sun.shadowIntensity);
    }
  #endif
  vec3 litSurface(vec3 diffuse,vec3 n,vec3 V,float rough){
    HemisphereLight hemi=hemisphereLights[0];
    vec3 ambient=mix(hemi.groundColor,hemi.skyColor,.5+.5*dot(n,hemi.direction));
    float nv=saturate(dot(n,V));
    vec2 dfg=texture2D(dfgLUT,vec2(rough,nv)).rg;
    float energy=dfg.x+dfg.y;
    float scatter=(.04*dfg.x+dfg.y)/(1.-(1.-energy)*(.04+.96*.047619));
    vec3 color=ambient*diffuse*(1.-scatter);
    vec3 L=directionalLights[0].direction;
    float nl=saturate(dot(n,L));
    if(nl>0.){
      float shadow=1.;
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        if(receiveShadow)shadow=meadowPCF();
      #endif
      vec3 H=normalize(L+V);
      float F=F_Schlick(.04,1.,saturate(dot(V,H)));
      float a2=pow4(rough);
      float gv=nl*sqrt(a2+(1.-a2)*nv*nv),gl=nv*sqrt(a2+(1.-a2)*nl*nl);
      float denom=pow2(saturate(dot(n,H)))*(a2-1.)+1.;
      float spec=F*.5*a2/(max(gv+gl,EPSILON)*denom*denom);
      spec*=1.+.04*(1./energy-1.);
      color+=directionalLights[0].color*(nl*shadow)*(diffuse*(1.-F)+spec);
    }
    return color*RECIPROCAL_PI;
  }
`

/** 維持 three 的霧與粗糙度計算，僅把薄片的透光與花蜜加回去。 */
export function surfaceMaterial(u:Light, flower=false, tiled=false) {
  const m=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.81})
  m.customProgramCacheKey=()=>flower?'ray':tiled?'cover':'oak'
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u)
    s.vertexShader=common+terrainGLSL+'attribute float part;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      detail=vec3(uv,part);
      meta=vec3(0.);
      #ifdef USE_INSTANCING
        meta=instanceColor;
        ${tiled?`
          mat4 shifted=instanceMatrix;
          shifted[3].xyz=tileRoot(shifted[3].xz,meta.x);
          #define instanceMatrix shifted
          float range=length(shifted[3].xz-cameraPosition.xz);
          if(range>=meta.x*.5 || meta.y>coverDensity){gl_Position=vec4(2.,2.,2.,1.);return;}
          if(part!=3.)transformed*=1.-smoothstep(.36,.49,range/meta.x);`:''}
        worldP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        ${flower?'':`
          if(part==3.){
            vec2 root=instanceMatrix[3].xz;
            float dist=length(cameraPosition.xz-root);
            float fade=meta.x<200.?1.-smoothstep(51.,71.,dist):smoothstep(35.,68.,dist)*(1.-smoothstep(114.,148.,dist));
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
          if(meta.z<0. && meta.x<.5){
            // Closed florets keep the same roots, pinching the rim into a green dome.
            if(part==8. || position.y>1.105)transformed=vec3(0.,.84,0.);
            else {transformed.xz*=1.-.79*smoothstep(.59,1.,position.y);transformed.y*=.76;}
          }
          if(part==0. || part==7.){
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
        if(part==0.){transformed.y=soilHeight(worldP.xz)-.11;worldP.y=transformed.y;}
      #endif
    `)
    // 依現有 instancing 快取鍵排除用不到的地面、樹皮或地被，不增加程式組合。
    const ground=!flower && !s.instancing && !tiled
    const surface=flower?bloom:ground?soil+stems+bark:tiled?stems+blades+debris:stems+debris
    const skin=flower?flowerSkin:ground?terrainSkin+groundSkin+oakSkin:tiled?terrainSkin+bladeLight:terrainSkin
    s.fragmentShader=common+reflectionGLSL+skin+cloud+meadowLight+`
      void main(){
        vec3 N=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
        vec3 dxy=max(abs(dFdx(N)),abs(dFdy(N)));
        vec3 V=normalize(vViewPosition),L=mat3(viewMatrix)*sunDir;
        vec3 base=vec3(1.),emission=vec3(0.),bump=vec3(0.);
        float trans=0.,code=detail.z;
        vec2 st=detail.xy;
        ${!ground && !tiled?'':`
          if(${tiled?'true':'code>13.5'} && scanFade>0. &&
            fract(dot(floor(gl_FragCoord.xy),vec2(.7548777,.5698403)))<scanFade)discard;
          if(code>13.5)code=4.;`}
        ${surface}
        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
        ${ground?'if(code<.5)N=normalize(cross(dx,dy));':''}
        vec2 tx=dFdx(st),ty=dFdy(st);
        vec3 B=cross(dy,N),A=cross(N,dx);
        vec3 U=B*tx.x+A*ty.x,W=B*tx.y+A*ty.y;
        vec3 normal=normalize(N+.69*(U*bump.x+W*bump.y)*inversesqrt(max(1.e-12,max(dot(U,U),dot(W,W)))));
        float sunlit=max(0.,-dot(N,L))+.42*pow(max(0.,dot(-V,L)),4.);
        float shade=1.;
        if(storm>0.)shade-=storm*.28*shadowWave(worldP.xz);
        vec3 contact=(worldP-player)*vec3(1.8,2.4,1.8);
        shade*=1.-.41*exp(-dot(contact,contact));
        float under=1.-smoothstep(56.,290.,min(length(worldP.xz),length(worldP.xz-vec2(120.,-2750.))));
        if(under>0.){
          vec2 leafShadow=worldP.xz*.086+worldP.y*.051+sin(clock*.71)*.23;
          shade*=1.-.32*under*smoothstep(-.7,.84,sin(leafShadow.x+cos(leafShadow.y))+cos(1.6*leafShadow.y));
        }
        float rim=pow(clamp(1.-abs(dot(N,V)),0.,1.),2.);
        float through=pow(max(0.,dot(L,-V)),3.);
        float edge=${flower?'(code<.5?smoothstep(.64,1.,max(st.y,2.*abs(st.x-.5))):0.)':'0.'};
        vec3 fringe=${flower?'(meta.x>2.5?base*vec3(1.,.61,1.16):vec3(1.,.7,.26))':'vec3(1.,.7,.26)'};
        emission+=fringe*edge*(.08+.62*through+.24*rim+.14*storm)*(.72+dusk);
        vec3 diffuse=base*shade*mix(vec3(.68,.93,.89),vec3(1.),smoothstep(-.38,.38,dot(N,L)));
        vec3 transmission=${flower?'(meta.x>2.5?vec3(1.,.68,.98):vec3(1.,.89,.63))':'vec3(1.,.89,.63)'};
        emission+=base*trans*(.23+sunlit*1.4)*shade*transmission;
        float rough=clamp(.5+.5*bump.z,.32,.94);
        float roughnessFactor=clamp(${flower?'(code>6.5 && code<7.5?.085:rough)':'(code>4.5 && code<5.5?.86:rough)'}-rain*.19,.065,.98);
        if(roughnessFactor<.48 || rain>.05){
          vec3 r=reflect(-V,normal)*mat3(viewMatrix);
          emission+=reflectedSky(r,roughnessFactor)*(.06+.36*rim+.11*rain)*(1.-roughnessFactor);
        }
        rough=min(1.,roughnessFactor+max(dxy.x,max(dxy.y,dxy.z)));
        vec3 lit=${tiled?'code>2.5 && code<3.5?grassLight(base,dot(normal,L),through,shade):':''}litSurface(diffuse,normal,V,rough);
        gl_FragColor=vec4(lit+emission,1.);
        #include <fog_fragment>
      }
    `
    if(!flower)s.vertexShader=s.vertexShader.replace('#include <fog_vertex>',`
      #include <fog_vertex>
      #ifdef USE_FOG
        if(part==4.)vFogDepth*=.65;
      #endif
    `)
  }
  return m
}
