import * as THREE from 'three'
import { patch, NDK } from './shared'
import { RIVER_RIPPLE, ROCK_LAYERS, SKY_REFLECTION, SNOW_GRAIN } from './terrain'
import { Logs } from './spring'
import type { Stage } from './stage'
import { rng } from '../game/daily'

export type Gate = { at: number; x: number; kind: 'turn' | 'log' | 'rift' | 'cub' | 'river'; width: number }
export function course(rush: boolean, seed: number): Gate[] {
  const gates: Gate[] = [], random = rng(seed)
  const pattern = rush ? 'tltrlttrctlrttlrtrltlrttlv' : 'tltrtltrltr'
  let at = 0, sign = 1
  for (const ch of pattern) {
    at += at ? (rush ? 103 : 109) + Math.floor(random() * 24) : 46
    const kind = ch === 't' ? 'turn' : ch === 'l' ? 'log' : ch === 'c' ? 'cub' : ch === 'v' ? 'river' : 'rift'
    const x = kind === 'turn' || kind === 'cub' ? sign * (3.6 + random() * 1.1) : 0
    if (x) sign *= -1
    gates.push({ at, kind, x, width: kind === 'river' ? 20 : kind === 'rift' ? 5 : 0 })
  }
  return gates
}
export const bend = (s: number) => 7 * Math.sin(s * .021) + 4 * Math.sin(s * .039)
export const hill = (s: number) => 860 - s * .245 + 1.6 * Math.sin(s * .03)
export const slope = (_x: number, z: number) => hill(-z)

// 雪地和岩層都用原關卡的世界座標取樣，不能拿舊地圖的高度場或河道遮罩套在雪谷上。
export function snowBanks(track?: { uniforms: Record<string, { value: unknown }>; head: string; fragment: string }) {
  return patch(new THREE.MeshLambertMaterial(), {
    key: track ? 'herd-banks' : 'valley-banks', uniforms: track?.uniforms, vertHead: 'attribute float shade; varying float vShade;',
    vert: { begin_vertex: '#C\n vShade = shade;',
      fog_vertex: '#C\n vFog.a = max(vFog.a, smoothstep(85., 290., length(vWP-cameraPosition)));' },
    fragHead: `varying float vShade; ${track?.head || ''}
      vec4 nz(vec2 p,float l){return textureLod(uNoise,p,l);}
      ${ROCK_LAYERS}`,
    frag: {
      map_fragment: `vec2 W = vWP.xz;
        float dist = length(vWP-cameraPosition), le = log2(.1 + dist*.012);
        vec3 wn = normalize(vec3(vec4(vNormal,0.) * viewMatrix));
        vec3 dx = dFdx(vWP), dy = dFdy(vWP);
        vec2 g; ${SNOW_GRAIN};
        vec3 N = normalize(wn - vec3(g.x,0.,g.y) * ${2*NDK}. * 1.31);
        float n = texture2D(uNoise,W*.031).r;
        diffuseColor.rgb = mix(vec3(.86,.885,.925)*(.94+.08*n),${track?'vec3(.63,.675,.735)':'vec3(.52,.62,.76)'},vShade);
        if (wn.y < .95) {
          float lod = log2(max(length(dx),length(dy))*256.*.31+.0001);
          float w = wn.z*wn.z / max(.0001, dot(wn.xz,wn.xz)) + (ign(gl_FragCoord.xy)-.5)*.5;
          vec3 r = rockH(vWP,w,lod);
          float vein = nz(vec2(W.x+W.y*.4,vWP.y*1.7)*.017,lod-4.).r;
          float rock = 1.-smoothstep(.65,.88,wn.y + (vein-.5)*.4 + (r.z-.5)*.20);
          ${track ? `// 陡壁露岩，坡肩和凹處積雪。避免用整層岩石的等高線當雪邊。
          float shelf=nz(vWP.zy*vec2(.063,.095)+vWP.x*.041,lod-2.).g;
          rock=1.-smoothstep(.46,.84,wn.y+(shelf-.5)*.72+(vein-.5)*.34+(r.z-.5)*.21);`
          : 'rock *= 1.-.9*smoothstep(.80,.97,r.y+(r.z-.5)*.5)*smoothstep(.1,.42,wn.y+r.z*.3);'}
          vec3 nr = wn;
          if (rock>.01 && dist<110.) {
            vec3 rx = cross(dy,wn), ry = cross(wn,dx);
            float det = dot(dx,rx);
            nr = normalize(max(abs(det),1.e-9)*wn - sign(det)*${track?'.38':'1.15'}*
              ((rockH(vWP+dx,w,lod).x-r.x)*rx + (rockH(vWP+dy,w,lod).x-r.x)*ry));
          }
          N = normalize(mix(N,nr,rock));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.105,.108,.122),vec3(.30,.285,.27),
            clamp(${track?'r.x*.42+.18+(vein-.5)*.61+(shelf-.5)*.48':'r.x*.85+(vein-.5)*.8'},0.,1.)),rock*.95);
        }
        ${track?.fragment || ''}`,
      normal_fragment_begin: 'vec3 normal = mat3(viewMatrix)*N;',
      lights_fragment_end: `${track ? `
        // 衝刺時在陰影貼圖邊界之前漸退，依雪紋打破規整的投影邊緣。
        if(sprint>0.){
          float fade=smoothstep(11.,20.,length(W-uFocus.xz)+4.*(n-.5))*sprint;
          reflectedLight.directDiffuse+=gDif*RECIPROCAL_PI*SUN*gNL*(1.-gSh)*fade;
        }` : ''}
        reflectedLight.indirectDiffuse *= 1.-vShade*.22;
        reflectedLight.indirectDiffuse += vec3(.015,.026,.05)*max(0.,1.-gNL*3.)*max(0.,wn.y);`
    }
  })
}

// 兩岸各自的垂直投影，水面另用水平投影；斷口頂點與雪道共用同一排座標。
function iceShelf(crash:{value:number}) {
  return patch(new THREE.MeshLambertMaterial(), {
    key: 'valley-ice', uniforms:{uCrash:crash}, vertHead: 'varying vec2 vShelf; uniform float uCrash;', fragHead: `varying vec2 vShelf; uniform float uCrash; ${SKY_REFLECTION}`,
    vert: { begin_vertex: `#C
        vShelf=uv;
        if(uv.x>2.5){
          float t=clamp(uCrash-.22*fract(uv.x),0.,1.);
          transformed+=vec3(sin(uv.x*51.)*t,1.5*t-13.*t*t,-(2.+fract(uv.x)*4.)*t);
        }`,
      fog_vertex: '#C\n vFog.a = max(vFog.a, smoothstep(85., 290., length(vWP-cameraPosition)));' },
    frag: {
      map_fragment: `vec3 wn = normalize(vec3(vec4(vNormal,0.) * viewMatrix));
        vec2 Q = vWP.zx - vec2(0.,uTime*2.6);
        float lw = log2(max(.001,length(fwidth(Q))*256.));
        vec2 uvIce = vec2(vWP.x + vWP.z*.35,vWP.y) * vec2(.16,.095);
        vec3 frost = texture2D(uNoise,uvIce).rgb;
        vec2 grad = texture2D(uND,uvIce).rg-.5;
        float ice = vShelf.x;
        if (ice > .5) {
          float vein = pow(frost.b,18.);
          float cap = smoothstep(.88,1.,vShelf.y + (frost.r-.5)*.18);
          diffuseColor.rgb = mix(vec3(.026,.09,.16),vec3(.28,.61,.72),vShelf.y)
            * (.58+.74*frost.g) + vec3(.26,.34,.37)*vein;
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.83,.87,.94),cap);
          if(ice>1.5){
            float split=abs(fract(vWP.x*.29+.32*frost.r+.14*grad.y)-.5);
            float opened=smoothstep(0.,.26,uCrash);
            float seam=1.-smoothstep(.006,.025+.045*opened,split);
            diffuseColor.rgb*=1.-.79*seam;
            diffuseColor.rgb+=vec3(.47,.73,.82)*(1.-smoothstep(.01,.13,split))*(1.-seam)*(.3+opened);
            diffuseColor.rgb*=.59+.49*vShelf.y;
          }
          wn = normalize(wn-vec3(grad,grad.x*.35)*.56);
        } else {
          vec2 rip; ${RIVER_RIPPLE};
          float foam = smoothstep(.58,.82,textureLod(uNoise,Q*vec2(.23,.052),lw-2.4).r*.62
            + textureLod(uNoise,Q*vec2(.61,.27),lw-.9).g*.42 + vShelf.y*.24);
          wn = normalize(wn-vec3(rip.y,0.,rip.x)*.36);
          vec3 eye = normalize(cameraPosition-vWP);
          float glint = .10+.65*pow(1.-max(.0,dot(eye,wn)),5.);
          diffuseColor.rgb = mix(vec3(.013,.075,.112),vec3(.6,.67,.70),foam*.8);
          totalEmissiveRadiance += skyRefl(reflect(-eye,wn))*glint*(1.-.8*foam);
        }`,
      normal_fragment_begin: 'vec3 normal = mat3(viewMatrix)*wn;'
    }
  })
}

const shoulder = (x: number, s: number) => {
  const d = Math.abs(x), side = Math.sign(x)
  const roll = Math.sin(s*.074+side*2+d*.06) + .52*Math.sin(s*.187+side*d*.21)
  // 雪簷順著風向在岩層頂部堆厚，背風側漸緩。
  const lip = THREE.MathUtils.smoothstep(d,18,21)*(1-THREE.MathUtils.smoothstep(d,21,26))
  return Math.max(0,d-8)*(.24+.08*roll)
    + lip*(2.7+1.4*Math.sin(s*.115+side*1.8))
    + Math.max(0,Math.min(10,d-15))*(1.1+.45*roll)
    + Math.max(0,d-29)*(.46+.18*Math.cos(s*.039+side))
    + Math.max(0,Math.min(5,d-10))*.32*(1+Math.sin(s*.32+d))
}

function channel(gates: Gate[], end: number, bank: typeof shoulder) {
  const cols = [-185,-88,-48,-33,-27,-24,-21,-20,-19,-18,-16,-14,-12,-10,-9,-8,-6,-4,-2,0,2,4,6,8,9,10,12,14,16,18,19,20,21,24,27,33,48,88,185]
  const land: number[] = [], shade: number[] = [], faces: number[] = []
  const ice: number[] = [], uv: number[] = [], shelf: number[] = []
  const rows: number[] = []
  const join = (arr: number[], start: number) => {
    for (let i = start+1; i < start+cols.length; i++) {
      const a = i-cols.length
      arr.push(a-1,a,i, a-1,i,i-1)
    }
  }
  const crash={value:0}
  const tooth=(x:number)=>.54*Math.sin(x*2.2)+.46*Math.cos(x*1.31)
  let prev = false
  const row = (s: number,broken=false) => {
    const start = land.length/3
    const ridge = Math.max(0,-40-s,s-end+88)
    for (const x of cols) {
      const y = bank(x,s) + ridge*(1.04+.23*Math.sin(x*.11+s*.04)+.13*Math.sin(x*.31))
      const t=broken?tooth(x):0
      land.push(bend(s)+x,hill(s)+y+t*.42,-s+t)
      shade.push(Math.min(.76,Math.max(0,Math.abs(x)-8)*.13)*(.72+.26*Math.cos(x+s*.48)))
    }
    if (prev) { join(faces,start); rows.push(s) }
    prev = true
  }
  let cursor = -132
  for (const gate of gates) if (gate.width) {
    const a = gate.at, b = a+gate.width, water = hill(b)-(gate.width>5 ? 7 : 4)
    for (; cursor < a-.5; cursor+=3) row(cursor)
    const broken=gate.kind==='river'
    row(a,broken); prev = false; row(b,broken); cursor = b+3
    // 河床兩端抬升並銜接遠山，側拍時不會看到水面盡頭。
    const bed = (x: number) => water+Math.max(0,Math.abs(x)-48)*.38
    // 兩岸收進冰壁，水面伸到壁底。各自複製交界，避免平滑法線跨過直角。
    const edge = (s: number, k: number, wet: boolean, connect: boolean) => {
      const start = ice.length/3, side = s===a ? -1 : 1
      for (const x of cols) {
        const rim = hill(s)+bank(x,s), rough = .5+.28*Math.sin(x*2.3+s)+.18*Math.cos(x*4.7)
        const inset = k===0 ? 0 : k===1 ? .58 : k<.1 ? .08+rough*.04 : .16 + rough*.77*k
        const t=broken?tooth(x)*(1-k):0
        ice.push(bend(s)+x, rim+(bed(x)-rim)*k+t*.42, -s+side*inset+t)
        uv.push(wet && Math.abs(x)<=48 ? 0 : broken&&!wet?2:1,wet ? 1 : 1-k)
      }
      if (connect) join(shelf,start)
    }
    // 和冰壁共用一批。碎冰初始嵌在上游冰簷，衝擊時先外翻再落向河心。
    if(broken)for(let i=-12;i<=12;i++){
      const x=i*1.14, y=hill(a)+bank(x,a)+tooth(x)*.42, z=-a+tooth(x)
      const start=ice.length/3
      for(const [dx,dy,dz] of [[-.74,-.26,0],[.76,-.17,0],[.17,-2.34,-.63],[0,-.72,-1.15]]){
        ice.push(bend(a)+x+dx,y+dy,z+dz)
        uv.push(3+.44+.41*Math.sin(i*57),1+dy*.2)
      }
      for(const n of [0,1,2,0,3,1,1,3,2,2,3,0])shelf.push(start+n)
    }
    for (const k of [0,.055,.13,.44,.78,1]) edge(a,k,false,k>0)
    edge(a,1,true,false)
    for (const u of [.17,.50,.83]) {
      const start = ice.length/3
      for (const x of cols) {
        ice.push(bend(a)+(bend(b)-bend(a))*u+x,bed(x),-a-(b-a)*u)
        uv.push(Math.abs(x)<=48 ? 0 : 1,0)
      }
      join(shelf,start)
    }
    edge(b,1,true,true)
    for (const k of [1,.78,.44,.13,.055,0]) edge(b,k,false,k<1)
  }
  for (; cursor <= end; cursor+=3) row(cursor)
  const geo = (p: number[], ind: number[], name: string, data: number[], size: number) => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3))
    g.setAttribute(name,new THREE.Float32BufferAttribute(data,size))
    g.setIndex(ind); g.computeVertexNormals()
    return g
  }
  const surface = new THREE.Mesh(geo(land,faces,'shade',shade,1),snowBanks())
  const river = new THREE.Mesh(geo(ice,shelf,'uv',uv,2),iceShelf(crash))
  // 不讓遠端抬升的岸坡把相鄰水平水面的反射法線拉斜。
  const normal = river.geometry.attributes.normal
  for (let i=0;i<normal.count;i++) if (!uv[i*2]) normal.setXYZ(i,0,1,0)
  surface.receiveShadow = river.receiveShadow = true
  return {surface,river,crash,rows,stride: (cols.length-1)*6}
}

// 從上坡往前排，遠霧、翻捲的主流、碎屑和貼地噴粉一次畫完。各片只共用雜訊，不寫深度。
function surge() {
  const pos: number[] = [], uv: number[] = [], cores: number[] = [], indices: number[] = [], rand = rng(1414)
  // 數量、間距、半寬、半高、沿坡位置。碎屑用窄面片，跟霧一起捲動。
  for (const [n,step,w,h,z] of [[9,15,21,23,6],[11,11,15,12,1],[16,4,.32,.28,-1.5],[15,8,10,4,-.65],[11,6,6,1.2,-3.84]]) {
    for (let i=0;i<n;i++) {
      const kind = h>1 ? 0 : i%5 ? 1 : 2
      const x = (i-(n-1)/2)*step, y = h*(.35+rand()*.31)
      const a = kind===2 ? .85 : w*(.87+rand()*.3), b = kind===2 ? .26 : h*(.8+rand()*.4)
      const j = pos.length/3, toe = z < -3
      for (const u of [-1,1]) for (const v of [-1,1]) {
        // 薄薄一層沿坡往前伸，近距離仍低於跟拍鏡頭到狼背的視線。
        pos.push(x+u*a,toe && v<0 ? .1 : y+v*b,toe && v>0 ? -2 : z)
        uv.push(u,v); cores.push(x,y,kind)
      }
      indices.push(j,j+1,j+2,j+2,j+1,j+3)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('core',new THREE.Float32BufferAttribute(cores,3))
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  const power = {value:1}
  const material = patch(new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide}),{
    key:'valley-surge', uniforms:{uPower:power},
    vertHead:'uniform float uPower; attribute vec3 core; varying vec4 roll; varying vec3 edge;',
    vert:{begin_vertex:`#C
      float s=core.x*.73+core.y,t=uTime,k=1.-uPower;
      float a=s+t*(core.z>0.?5.:.48+.23*sin(s));
      mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
      vec2 d=position.xy-core.xy;
      edge.xy=uv;
      roll=vec4(r*uv+s,core.z,1.);
      if(core.z>0.){
        float f=fract(t*.78+s);
        roll.w=4.*f*(1.-f)*uPower;
        transformed.xy=core.xy+r*d+vec2(f*sin(s)*3.,roll.w*(3.+sin(s)));
        transformed.z-=f*6.*smoothstep(7.,19.,modelMatrix[3].z-uFocus.z);
      }else{
        transformed.xy=core.xy+d*(1.+.1*sin(a*2.)+.32*k);
        transformed.x+=sin(a)*1.7+k*core.x*.16;
        transformed.y+=cos(a)*.18*core.y;
        transformed.z+=max(0.,position.z+3.8)*.18*cos(a*2.);
      }
      edge.z=transformed.y;
      transformed.y+=.245*transformed.z;`},
    fragHead:'varying vec4 roll; varying vec3 edge;',
    frag:{map_fragment:`
      vec2 q=roll.xy*.31;
      float n=texture2D(uNoise,q).r,d=dot(edge.xy,edge.xy);
      if(roll.z>0.){
        if(roll.z>1.)d=min(abs(edge.y+.12*edge.x)*3.,abs(edge.y-2.*edge.x)*5.+step(edge.x,0.));
        diffuseColor.rgb=roll.z>1.?vec3(.11,.07,.05):uSnowCol*(.84+.5*edge.y);
        diffuseColor.a*=roll.w*(1.-smoothstep(.5,1.,d+n*.36));
      }else{
        // 用斜率扭動細紋，邊緣擾動在面片外圈歸零，避免露出直邊。
        vec2 g=texture2D(uND,q+.08*n).ba-.5;
        vec2 m=texture2D(uNoise,q*3.4+g*.11-uTime*.09).gb;
        float f=.52*n+.32*m.x+.16*m.y;
        float h=edge.z,b=1.-smoothstep(1.,23.,h);
        float a=1.-smoothstep(.03,1.,d+(.5-f)*.9*(1.-d));
        diffuseColor.a*=a*smoothstep(0.,1.6,h)*(.34+.66*b)*(.36+.64*f);
        diffuseColor.rgb=uSnowCol*(.46+.52*b+.62*f+.16*g.y)+uSunCol*(.06+.13*f);
      }`}
  })
  material.forceSinglePass = true
  const mesh = new THREE.Mesh(geo,material)
  mesh.frustumCulled = false
  return {mesh,power}
}

export class Valley {
  private group = new THREE.Group()
  private hidden: THREE.Object3D[] = []
  private wall?: ReturnType<typeof surge>
  private strip: ReturnType<typeof channel>
  private shared = new Map<THREE.InstancedMesh,number>()
  private lastCell = -Infinity
  private mist = 0
  constructor(private stage: Stage, gates: Gate[], seed: number, rush: boolean) {
    const st = stage, random = rng(seed), end = gates[gates.length - 1].at + 202
    const keep = new Set([st.sky.mesh, st.sky.sun, st.sky.sun.target, st.puffs.mesh, st.snow.mesh])
    for (const o of st.scene.children) if (o.visible && (o as THREE.Mesh).isMesh && !keep.has(o as THREE.Mesh)) {
      this.hidden.push(o); o.visible = false
    }
    st.valley = true
    st.scene.add(this.group)
    // 兩處回望鏡頭前的谷肩展開成雪盆，讓兩翼的浪頭可以掠過林線。
    const rescue = gates.find(q=>q.kind==='cub')?.at ?? -500
    const basin = (s: number) => rush ? THREE.MathUtils.smoothstep(
      Math.min(Math.abs(s-rescue-24),Math.abs(s-end+196)),49,96) : 1
    const bank = (x: number,s: number) => shoulder(x,s) *
      (.045+.955*Math.max(basin(s),THREE.MathUtils.smoothstep(Math.abs(x),56,104)))
    this.strip = channel(gates,end,bank)
    this.group.add(this.strip.surface,this.strip.river)

    const obj = new THREE.Object3D()
    const add = (m: THREE.InstancedMesh, s: number, x: number, y: number, w: number, h: number, d: number, yaw = 0) => {
      obj.position.set(bend(s)+x,hill(s)+y,-s)
      obj.rotation.set(0,yaw,0); obj.scale.set(w,h,d); obj.updateMatrix()
      m.setMatrixAt(m.count++,obj.matrix)
    }
    // 分段使用原森林的幾何與材質，視野外不送整條山谷的樹石。
    for (let start=-96;start<end;start+=96) {
      const trees = st.forest.spruces(32), rock = st.forest.outcrops(64,1+start/96)
      trees.count = rock.count = 0
      for (let s=start;s<start+96;s+=6) {
        if (gates.some(q=>q.width && s>q.at-3 && s<q.at+q.width+3)) continue
        for (const j of [-1,1]) {
          const size = 1.4+random()*3.2, x = j*(12+size+random()*5+14*(1-basin(s)))
          add(rock,s,x,bank(x,s)-size*.28,size,size*(1.45+random()),size*1.2,random()*6.28)
          const toe = j*(9.3+random()*2), r = .22+random()*.9
          add(rock,s,toe,bank(toe,s)-r*.24,r,r*.94,r*1.35,random()*6.28)
          if (random()<.66) {
            const h = 5.8+random()*7.7, tx = j*(10.6+random()*2.5+random()*15*(1-basin(s)))
            add(trees,s,tx,bank(tx,s)-.18,h,h,h,random()*6.28)
          }
        }
      }
      rock.castShadow = true
      for (const m of [trees,rock]) {
        m.receiveShadow = true; m.computeBoundingSphere()
        this.shared.set(m,start+48); this.group.add(m)
      }
    }
    const bark = (st.spring.logs.mesh.material as THREE.MeshLambertMaterial).map!
    const wood = new Logs(this.group,bark,gates.filter(q=>q.kind==='log').length,true).mesh
    wood.visible = true
    const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(.065,.10,2.6,7),
      patch(new THREE.MeshLambertMaterial({map:bark}),{key:'valley-post'}),gates.length*2)
    const flag = new THREE.InstancedMesh(new THREE.ConeGeometry(.35,.85,14),
      patch(new THREE.MeshLambertMaterial({color:0xff952d}),{key:'valley-marker',frag:{
        map_fragment:'diffuseColor.rgb *= .88+.23*texture2D(uNoise,vWP.xy*1.2).r;'
      }}),gates.length*2)
    pole.count = flag.count = 0
    this.group.add(pole,flag)
    for (const q of gates) {
      if (q.kind==='log') add(wood,q.at,0,.37,1,1,1)
      for (const j of [-1,1]) {
        const x = q.x+j*(q.x ? 2.1 : 7)
        add(pole,q.at,x,1.15,1,1,1)
        add(flag,q.at,x,2.15,1,1,1)
      }
    }
    if (rush) {
      this.wall = surge()
      this.group.add(this.wall.mesh)
    }
    this.focus(0)
  }
  focus(s: number) {
    const cell = Math.floor(s/24)*24
    if (cell===this.lastCell) return
    this.lastCell = cell
    for (const [m,mid] of this.shared) m.visible = Math.abs(mid-cell)<(m.castShadow ? 155 : 230)
    const {rows,surface,stride} = this.strip
    const first = rows.findIndex(q=>q>=cell-320), last = rows.findIndex(q=>q>cell+344)
    surface.geometry.setDrawRange(first*stride,((last<0 ? rows.length : last)-first)*stride)
  }
  fracture(t:number){this.strip.crash.value=Math.max(0,t-1.15)}
  avalanche(at: number, time: number, power: number, dt=0, close=0) {
    if (!this.wall) return
    const {mesh,power:weight} = this.wall
    mesh.visible = power>.01
    if (!mesh.visible) return
    weight.value = power
    mesh.material.opacity = power*power
    mesh.position.set(bend(at),hill(at),-at)
    // 霧沿著浪頭翻出，近距離再從鏡頭兩側掃過。沿用原本的粒子池。
    this.mist += dt*32*power
    while (this.mist>=1) {
      this.mist--
      const x = (Math.random()-.5)*64, crest = Math.random()<.25
      this.stage.puffs.emit(mesh.position.x+x,hill(at+4)+(crest ? 7+Math.random()*12 : .35),mesh.position.z-4,
        Math.sin(time+x)*4,crest ? 6 : 1+Math.random()*3,-27,1,crest ? 3 : .6,crest ? 8 : 4.6,(crest ? .36 : .72)*power,6)
      if (close>0 && Math.random()<.42) {
        const p = this.stage.cam.position, e = this.stage.cam.matrixWorld.elements
        const side = Math.random()<.5 ? -1 : 1
        this.stage.puffs.emit(p.x+side*2.8*e[0]-2*e[8],p.y-.65-2*e[9],p.z+side*2.8*e[2]-2*e[10],
          -side*6*e[0]-8*e[8],1.2,-side*6*e[2]-8*e[10],.56,.62,2.8,.45*close)
      }
    }
  }
  dispose() {
    this.stage.valley = false
    for (const o of this.hidden) o.visible = true
    this.group.removeFromParent()
    for (const child of this.group.children) {
      const m = child as THREE.InstancedMesh
      if (m.isInstancedMesh) m.dispose()
      if (this.shared.has(m)) continue
      m.geometry.dispose()
      ;(m.material as THREE.Material).dispose()
    }
  }
}
