import{c as e,d as t,h,m,o,u,x}from"./rig-Cop_AygY.js";import{At as s,Jt as c,Lr as l,Rr as a,Wt as d,_r as f,bn as p,cn as r,mt as n,rn as g,yr as v}from"./antgeo-OdIwjPBP.js";import{_,u as y}from"./pot-Djr0wQTg.js";var b=!1,i=`
  vec3 R=reflect(V,N); R.y=abs(R.y);
  float F=.03+.97*pow(1.-saturate(-dot(V,N)),5.); vec3 c=skyCol(R);
  float s=pow(saturate(dot(R,uSun)),900.)*30.+pow(saturate(dot(R,uSun)),60.)*.5;`;function S(){if(b)return;b=!0;let t=e=>new r({vertexColors:!0,...e}),s={vPars:`attribute vec3 aO; varying vec3 vO;`,vMain:`vO=aO;`,fPars:`varying vec3 vO;`},l=(e,t,h)=>`{ float n0=${e.replace(/P/g,`vO`)}; vec3 g=vec3(${e.replace(/P/g,`(vO+vec3(${t},0.,0.))`)},${e.replace(/P/g,`(vO+vec3(0.,${t},0.))`)},${e.replace(/P/g,`(vO+vec3(0.,0.,${t}))`)})-n0; vec3 sx=dFdx(vO), sy=dFdy(vO); vec3 vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); float hx=dot(g,sx)/${t}, hy=dot(g,sy)/${t}; vec3 r1=cross(vy,normal), r2=cross(normal,vx); float dt=dot(vx,r1); normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*${h}); }`;o.wood=h(t({roughness:.34}),{...s,fMap:`{ float a=atan(vO.x,vO.z); vec3 p=vec3(vO.x*.22,vO.y*.012,vO.z*.22); float n=vn(p*3.)+.5*vn(vec3(p.x*14.,p.y*6.,p.z*14.)); float g=.5+.5*sin(n*17.+vO.y*.02); float f=vn(vec3(vO.x*4.,vO.y*.13,vO.z*4.)); diffuseColor.rgb=mix(vec3(.23,.105,.045),vec3(.46,.24,.1),g*.65+f*.35)*mix(.75,1.1,f); diffuseColor.rgb*=mix(1.,.6,step(.93,f))*vColor.rgb; }`,fRough:`roughnessFactor=.3+.25*vn(vO*vec3(1.6,.2,1.6));`,fNormal:l(`vn(P*vec3(4.,.13,4.))`,.12,.05)}),o.felt=h(t({roughness:1}),s),o.metal=h(t({roughness:.28,metalness:1}),{...s,fMap:`diffuseColor.rgb*=mix(.72,1.05,vn(vO*.7));`,fRough:`roughnessFactor=.2+.3*vn(vO*vec3(.9,3.,.9))*vn(vO*.4);`}),o.paint=h(t({roughness:.42}),{fMap:`diffuseColor.rgb*=mix(.82,1.08,vn(vW*.05))*mix(.55,1.,smoothstep(0.,26.,vW.y+vn(vW*.3)*12.));`,fRough:`roughnessFactor=.32+.25*vn(vW*.6);`}),o.capk=h(t({roughness:.3,metalness:.55}),{...s,fMap:`{ float d=length(vO.xz); float s=smoothstep(.55,.6,vn(vec3(vO.xz*1.4,3.))*.6+vn(vec3(vO.xz*.35,7.))*.5); vec3 c=mix(vec3(.72,.05,.03),vec3(.95,.9,.8),smoothstep(8.4,8.6,d)*(1.-smoothstep(9.8,10.,d))); float st=step(d,8.4)*step(.5,fract(atan(vO.x,vO.z)*.955+.1)); c=mix(c,vec3(.95,.82,.4),st*step(3.4,d)*.9); diffuseColor.rgb=mix(c,vec3(.62,.6,.56),max(s*.8,smoothstep(1.6,.6,vO.y))); }`,fRough:`roughnessFactor=.22+.3*vn(vO*2.4);`}),o.sugar=h(t({roughness:.55}),{...s,trans:`gTrans=.45; gTransCol=vec3(1.1,1.08,1.);`,fMap:`{ float c=vn(vO*5.2), e=vn(vO*11.); diffuseColor.rgb*=mix(.78,1.08,c)*mix(.9,1.06,e); }`,fRough:`roughnessFactor=mix(.16,.85,vn(vO*8.));`,fNormal:l(`(vn(P*3.6)*.55+vn(P*8.)*.3)`,.07,.34)}),o.food=h(t({roughness:.82}),{...s,trans:`gTrans=.16; gTransCol=vec3(1.5,1.,.5);`,fMap:`diffuseColor.rgb*=mix(.66,1.16,vn(vO*1.7))*mix(.86,1.1,vn(vO*6.));`,fNormal:l(`(vn(P*2.2)*.6+vn(P*6.)*.25)`,.1,.3)}),o.clay=h(t({roughness:.94,side:2}),{fMap:`{ float a=vn(vW*.035), b=vn(vW*vec3(.12,.5,.12)), g=vn(vW*2.2); vec3 c=mix(vec3(.5,.2,.1),vec3(.64,.3,.17),a)*mix(.82,1.1,g); float salt=smoothstep(.5,.85,b*.7+a*.5)*smoothstep(8.,30.,vW.y); c=mix(c,vec3(.74,.63,.54),salt*.55); float damp=smoothstep(26.+a*22.,4.,vW.y); c=mix(c,vec3(.17,.08,.045),damp*.75); c=mix(c,vec3(.1,.17,.045),damp*smoothstep(.45,.75,vn(vW*.11+3.))*.9); diffuseColor.rgb=c; }`,fNormal:`{ float n0=vn(vW*1.1); vec3 g=vec3(vn(vW*1.1+vec3(.2,0.,0.)),vn(vW*1.1+vec3(0.,.2,0.)),vn(vW*1.1+vec3(0.,0.,.2)))-n0; normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*.9); }`});let a=(e=!1)=>h(t({roughness:.62,side:2,transparent:e,forceSinglePass:!0}),{fMap:e?`{ vec3 sr=uPlayer-cameraPosition; float sL=length(sr); vec3 sd=sr/sL, sq=vW-cameraPosition; float st=dot(sq,sd), so=length(sq-sd*st)*sL/max(st,.5); diffuseColor.a*=mix(1.,mix(.12,1.,smoothstep(3.5,11.,so)),step(0.,st)*(1.-smoothstep(sL-2.,sL+1.,st))); }`:void 0,trans:`gTrans=.75; gTransCol=vec3(1.5,.7,.9);`,fRough:`roughnessFactor=.5+.3*vn(vW*1.6);`});o.petal=a(!0),o.petalI=a(),o.aphid=h(t({roughness:.36}),{trans:`gTrans=.8; gTransCol=vec3(1.25,1.5,.35);`,fRough:`roughnessFactor=.3+.3*vn(vW*4.);`}),o.wing=h(new r({color:0xd8c9a6,roughness:.24,transparent:!0,side:2,depthWrite:!1,forceSinglePass:!0}),{vPars:`attribute vec2 aUv; varying vec2 vU;`,vMain:`vU=aUv;`,fPars:`varying vec2 vU;`,fMap:`{ float t=vU.y, v=vU.x; float ve=0.; for(int i=0;i<4;i++){ float f=float(i); ve=max(ve,1.-smoothstep(.0,.028,abs(v-(.04+f*.27*smoothstep(0.,.5,t)+.05*sin(t*5.+f))))); } ve=max(ve,(1.-smoothstep(0.,.02,abs(t-.45-.1*v)))*step(.25,v)*step(v,.75)); ve=max(ve,1.-smoothstep(0.,.05,v)); float cs=1.-saturate(abs(dot(normalize(vViewPosition),normalize(vNormal)))); vec3 ir=.5+.5*cos(6.28*(cs*1.3+t*.4+vec3(0.,.33,.67))); diffuseColor.rgb=mix(mix(diffuseColor.rgb,ir,.35*cs),vec3(.2,.1,.04),ve*.85); diffuseColor.a=mix(.3+.25*cs,.92,ve); }`}),o.dust=new c({vertexColors:!0}),o.water=new f({transparent:!0,depthWrite:!1,uniforms:{...u,tP:m,uSun:{value:e},uRip:C},vertexShader:`attribute float aD; varying float vD; varying vec3 vP; void main(){ vD=aD; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:x+`uniform float uTime,uRiver; uniform vec4 uRip[4]; varying float vD; varying vec3 vP;
      void main(){ vec2 g=vec2(sin(vP.x*.21+uTime*.7)+sin(vP.z*.33-uTime*.9+vP.x*.1),cos(vP.z*.24+uTime*.8)+cos(vP.x*.31+vP.z*.12-uTime*.6))*.006;
        for(int i=0;i<4;i++){ vec4 q=uRip[i]; vec2 d=vP.xz-q.xy; float l=length(d)+.01, w=(l-q.z*34.); g+=d/l*sin(w*.9)*exp(-w*w*.02)*q.w*exp(-q.z*1.6)*.16; }
        // 花盆水道：短波擾動原本的環境反射，波峰處反射方向分散，欄杆倒影隨之斷開。
        float crest=0.;
        if(uRoom>1.5){
          vec2 a=vP.xz;
          vec2 rip=sin(vec2(a.y*2.31+a.x*.37-uTime*3.6,a.x*1.31+a.y*3.83+uTime*4.2)+g.yx*24.);
          crest=smoothstep(.32,1.64,abs(rip.x+rip.y));
          g+=rip*(.004+.013*crest);
        }
        // 每個小水區錯開撞擊時間與落點，兩道同心波向外衰減。
        float ring=0.;
        if(uRiver>1.5){
          vec2 tile=vP.xz/13.;
          vec3 seed=fract(floor(tile).xyx*vec3(.1031,.11369,.13787));
          seed+=dot(seed,seed.yzx+19.19);
          vec3 h=fract((seed.xxy+seed.yzz)*seed.zyx);
          vec2 q=fract(tile)-.5-(h.xy-.5)*.34;
          float l=length(q)+.001,age=fract(uTime*(.62+h.x*.48)+h.z);
          float crestD=l-age*.34;
          ring=(1.-age)*exp(-crestD*crestD*720.)*sin(crestD*135.);
          g+=q/l*ring*.14;
        }
        float e=smoothstep(3.4,0.,vD); vec3 N=normalize(vec3(-g.x,1.,-g.y)); N=normalize(N); vec3 V=normalize(vP-cameraPosition);
        ${i}
        if(uRoom>1.5){
          c=mix(c,uSkyT*vec3(.53,.62,.69),.09+.51*crest);
          float sun=saturate(dot(R,uSun));
          s=(pow(sun,1520.)*1.65+pow(sun,105.)*.16)*(1.-.74*uStorm);
        }
        if(uRiver>0.){
          vec2 mirror=vP.xz+R.xz/max(.13,R.y)*(uRiver<1.?1.6:5.)+g*6.;
          if(uRiver<1.){
            float seat=clamp(floor((mirror.x-107.)/26.),0.,uRiver*4.-1.);
            vec2 q=(mirror-vec2(120.+26.*seat,33.2+.8*seat))/vec2(16.,10.);
            float pink=1.-smoothstep(.73,1.32,dot(q,q));
            c=mix(c,vec3(.86,.24,.39),pink*.84);F+=pink*.22;
          }else{
            float shore=abs(mirror.x-(128.+14.*sin(mirror.y*.011+1.1)+4.*sin(mirror.y*.037)));
            float shade=smoothstep(25.,36.,shore-5.*sin(mirror.y*.019+.4));
            if(uRiver<2.5)shade=max(shade,smoothstep(21.,26.,abs(mirror.x-146.))*(1.-smoothstep(4.,8.,abs(mirror.y-34.))));
            c=mix(c,vec3(.085,.065,.049),shade*.83);
            F+=.08+.16*abs(ring); s+=.28*max(0.,ring);
          }
        }
        float rim=smoothstep(0.,.45,vD)*(1.-smoothstep(.45,1.9,vD)), in1=smoothstep(1.4,3.4,vD); vec3 up=skyCol(vec3(0.,1.,0.)), win=skyCol(normalize(vec3(.3,.5,.8))); vec2 cq=vP.xz*.16+N.xz*9.; float ca=pow(.5+.25*(sin(cq.x+uTime*.5+sin(cq.y*1.3))+sin(cq.y*1.2-uTime*.4+sin(cq.x*.9))),7.);
        vec3 body=(up*vec3(.1,.2,.24)+win*vec3(.02,.05,.07))*in1; gl_FragColor=vec4(c*F*1.15+uGlow*s+(uGlow*.16+win*.1+up*.12)*rim+body+(uGlow*.1+win*.05)*ca*in1, clamp(F+.34*in1+rim*.32+s+.1,0.,1.)*smoothstep(0.,.3,vD)); }`})}var C={value:[0,1,2,3].map(()=>new a(0,0,9,0))},w=0,T=(e,t,h=1)=>{C.value[w=(w+1)%4].set(e,t,0,h)};function E(e){let{beads:h,petals:m}=y(),u=new g,x=new p,c=new s,a=new l,f=new n,r=e.dispose,b=new v(1,13,8),i=_(12,8),S=new d(b,o.dewTint,h.length),w=new d(i,o.petalI,m.length);S.name=`beads`,w.name=`petals`,h.forEach((e,t)=>{S.setMatrixAt(t,u.compose(e.p,x.identity(),a.setScalar(e.r))),S.setColorAt(t,e.k<.6?f.setRGB(1.25,.95,.32):e.k<.85?f.setRGB(.55,.95,.6):f.setRGB(.5,.75,1.15))}),m.forEach((e,t)=>{w.setMatrixAt(t,u.compose(e.p,x.setFromEuler(c.set(e.t,e.a,e.t*.7)),a.setScalar(e.s)))}),w.castShadow=w.receiveShadow=!0,w.customDepthMaterial=t;for(let t of[S,w])t.frustumCulled=!1,e.group.add(t);return e.dispose=()=>{r(),b.dispose(),i.dispose()},e.update=e=>{for(let t of C.value)t.z+=e},e}function D(e,t){if(t){let h=new v(8,40,28),m=new d(h,o.dewTint,1),u=e.dispose;m.setMatrixAt(0,new g().makeTranslation(t.x,7.8,t.z)),m.setColorAt(0,new n(.5,.95,.85)),m.frustumCulled=!1,m.name=`marble`,e.group.add(m),e.dispose=()=>{u(),h.dispose()}}return e.update=e=>{for(let t of C.value)t.z+=e},e}export{i as a,T as i,D as n,S as r,E as t};