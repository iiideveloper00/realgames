import * as THREE from 'three'
import { grab } from '../core/net'
import { ktx } from '../core/ktx'
import { fx, rng } from '../core/g'
import { maps } from '../render/scan'
import type { Elephant } from './elephant'
/** tools/elephant.py（或 beasts.py）→ pack.mjs 產生的動物：量化頂點、三層細節共用頂點與貼圖。骨架靜止姿勢只有平移 */
export type Bone = { n: string; p: string | null; t: [number, number, number] }
export type Meta = { hip: number; shoulder: number; lidAxis: number[]; eye: number[]; eyeR: number; trunkLen: number; tip: number[]; mouth: number[]; [k: string]: unknown }
export type Skel = { names: string[]; idx: Record<string, number>; parent: Int16Array; rest: Float32Array; n: number; meta: Meta }
export type BeastAsset = { name: string; skel: Skel; at: Record<string, THREE.BufferAttribute>; index: THREE.BufferAttribute; ranges: [number, number][]; tris: number[]; map: THREE.Texture; nrm: THREE.Texture; min: number[]; scale: number; webp: boolean }
export function skelOf(h: { bones: Bone[]; meta: Meta }): Skel {
  const names = h.bones.map((b) => b.n), idx: Record<string, number> = {}; names.forEach((n, i) => { idx[n] = i })
  const parent = new Int16Array(names.length), rest = new Float32Array(names.length * 3); h.bones.forEach((b, i) => { parent[i] = b.p ? idx[b.p] : -1; rest.set(b.t, i * 3) })
  return { names, idx, parent, rest, n: names.length, meta: h.meta }
}
export async function loadBeast(name: string, maxTex = 2048, webp = false, dir = 'ele/'): Promise<BeastAsset> {
  const T = async (u: string, srgb: boolean) => { const b = await createImageBitmap(await (await fetch(u)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), t = new THREE.Texture(b as unknown as HTMLImageElement); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t }
  const [buf, map, nrm] = await Promise.all([grab(`ele/${name}.bin`), webp ? T(`/art/tex_src/ele/${name}_c.webp`, true) : ktx(`${dir}${name}_c.ktx2`, true, maxTex), webp ? T(`/art/tex_src/ele/${name}_n.webp`, false) : ktx(`${dir}${name}_n.ktx2`, false, maxTex)])
  return decodeBeast(name,buf,map,nrm,webp)
}
export function decodeBeast(name:string,buf:ArrayBuffer,map:THREE.Texture,nrm:THREE.Texture,webp=false):BeastAsset {
  const hl = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), v = h.verts as number
  let o = 4 + hl
  const P = new Uint16Array(buf, o, v * 4); o += v * 8; const N = new Int8Array(buf, o, v * 4); o += v * 4; const U = new Uint16Array(buf, o, v * 2); o += v * 4; const I = new Uint8Array(buf, o, v * 4); o += v * 4; const W = new Uint8Array(buf, o, v * 4); o += v * 4
  const at = { position: new THREE.BufferAttribute(P, 4, true), normal: new THREE.BufferAttribute(N, 4, true), uv: new THREE.BufferAttribute(U, 2, true), aBi: new THREE.BufferAttribute(I, 4), aBw: new THREE.BufferAttribute(W, 4, true) }
  /* 三層細節接成一條索引，用 drawRange 選：影子可以直接改用較粗的那一層 */
  const L = h.idx as number[], all = new Uint16Array(L.reduce((a, b) => a + b, 0)), ranges: [number, number][] = []; let q = 0; for (const n of L) { all.set(new Uint16Array(buf, o, n), q); ranges.push([q, n]); q += n; o += (n + (n % 2)) * 2 }
  let index=all
  // Calves and juveniles already have hair in their mesh. Root adult bristles on the
  // actual forehead, sharing the head transform and only extending the close LOD.
  if(name==='adult'){
    const rand=rng(703),roots:number[]=[],unit=h.scale/65535
    for(let i=0;i<v;i++){
      const j=i*4
      if(I[j]===5&&W[j]>245&&N[j+1]>54&&Math.abs(P[j]*unit+h.min[0])<.29&&
          P[j+1]*unit+h.min[1]>h.meta.eye[1]+.16&&P[j+2]*unit+h.min[2]>h.meta.eye[2]-.42)roots.push(i)
    }
    const count=Math.min(65,roots.length),extra=count*3
    for(const key of Object.keys(at) as (keyof typeof at)[]){
      const a=at[key],data=new (a.array.constructor as {new(length:number):THREE.TypedArray})((v+extra)*a.itemSize)
      data.set(a.array)
      at[key]=new THREE.BufferAttribute(data,a.itemSize,a.normalized)
    }
    index=new Uint16Array(all.length+extra);index.set(all,extra)
    for(let i=0;i<count;i++){
      const pick=Math.floor(rand()*roots.length),k=roots[pick]
      roots[pick]=roots[roots.length-1];roots.pop()
      const j=k*4,angle=rand()*6.28,len=(.022+.04*rand())/unit
      for(let f=0;f<3;f++){
        const t=v+i*3+f,wide=(f-1)*.0028/unit,l=f===1?len:-.002/unit
        at.position.setXYZW(t,(P[j]+Math.cos(angle)*wide+l*N[j]/127)/65535,
          (P[j+1]+l*N[j+1]/127)/65535,(P[j+2]+Math.sin(angle)*wide+l*(N[j+2]/127-.33))/65535,1)
        at.normal.setXYZW(t,N[j]/127,N[j+1]/127,N[j+2]/127,0)
        at.uv.setXY(t,(U[k*2]+f)/65535,(U[k*2+1]+(f===1?2:0))/65535)
        // The fourth influence has zero weight. Its reserved index labels hair.
        at.aBi.setXYZW(t,5,0,0,255);at.aBw.setXYZW(t,1,0,0,0)
        index[i*3+f]=t
      }
    }
    L[0]+=extra;ranges[0][1]+=extra
    for(let i=1;i<ranges.length;i++)ranges[i][0]+=extra
  }
  // Project ear vertices into the plane of the two ear bones. Their actual outline
  // supplies a thin rim, including the lower lobe, independent of the texture atlas.
  if(h.meta.earOut){
    const count=at.position.count,region=new Float32Array(count*4),edge=new Float32Array(64)
    const [ox,oy,oz]=h.bones[35].t,angle=h.meta.earOut*Math.PI/180
    const scale=(h.bones[36].t[0]-ox)/Math.sin(angle)/.42
    const sector=(u:number,v:number)=>Math.floor((Math.atan2(v+.12,u-.47)+Math.PI)*32/Math.PI)&63
    for(let i=0;i<count;i++){
      const x=Math.abs(at.position.getX(i)*h.scale+h.min[0]),y=at.position.getY(i)*h.scale+h.min[1]
      const z=at.position.getZ(i)*h.scale+h.min[2],k=4*i
      if(at.aBi.getX(i)===5&&at.aBw.getX(i)>.999&&z>h.meta.eye[2]+.11&&y<h.meta.eye[1]-.24)
        region[k+3]=Math.max(.01,Math.min(1,(z-h.meta.eye[2]-.14)/(name==='adult'?.78:.30)))
      const u=region[k]=((x-ox)*Math.sin(angle)-(z-oz)*Math.cos(angle))/scale
      const w=region[k+1]=(y-oy)/scale
      const bone=at.aBi.getX(i)
      if(bone>=35&&bone<=38){
        const j=sector(u,w)
        edge[j]=Math.max(edge[j],Math.hypot(u-.47,w+.12))
      }
    }
    for(let k=0;k<region.length;k+=4){
      const u=region[k],w=region[k+1],j=sector(u,w)
      region[k+2]=Math.hypot(u-.47,w+.12)/Math.max(.35,edge[j],edge[(j+1)&63],edge[(j+63)&63])
    }
    Object.assign(at,{aAnatomy:new THREE.BufferAttribute(region,4)})
  }else Object.assign(at,{aAnatomy:new THREE.BufferAttribute(new Uint8Array(v*4),4)})
  return { name, skel: skelOf(h), at, index: new THREE.BufferAttribute(index, 1), ranges, tris: L.map((n) => n / 3), map, nrm, min: h.min, scale: h.scale, webp }
}
const SKIN = /* glsl */`
attribute vec4 aBi,aBw,aRow; uniform highp isampler2D tBone;
uniform vec4 uDq; uniform vec2 uSoles; varying vec3 vBd; varying float vKind;
varying vec4 vRegion;
attribute vec4 aAnatomy;varying vec4 vPart;
vec3 individual(vec3 p,float ear,float id){
  if(ear==0. && aAnatomy.w==0.)return p;
  float side=sign(p.x),seed=fract(id*.618+.31*side+.47);
  float notch=1.-smoothstep(.005,.087,abs(aAnatomy.y+.48-seed*.84));
  float cut=notch*smoothstep(.81,.99,aAnatomy.z)*smoothstep(.64,.84,aAnatomy.x)*ear;
  p.x-=side*cut*(.034+.066*seed);
  p.z+=cut*.035;
  p.z+=aAnatomy.w*(seed-.5)*.34;
  p.x+=side*aAnatomy.w*(seed-.56)*.066;
  return p;
}
mat4 bm_(float i){
  int r=int(aRow.x+.5), c=int(i+.5)*2+2;
  vec4 q=vec4(texelFetch(tBone,ivec2(c,r),0))/32767.;
  vec4 t=vec4(texelFetch(tBone,ivec2(c+1,r),0))/4096.;
  vec3 d=2.*q.xyz;
  return mat4(vec4(t.w*vec3(1.-d.y*q.y-d.z*q.z,d.x*q.y+d.z*q.w,d.x*q.z-d.y*q.w),0.),
    vec4(t.w*vec3(d.x*q.y-d.z*q.w,1.-d.x*q.x-d.z*q.z,d.y*q.z+d.x*q.w),0.),
    vec4(t.w*vec3(d.x*q.z+d.y*q.w,d.y*q.z-d.x*q.w,1.-d.x*q.x-d.y*q.y),0.),vec4(t.xyz,1.));
}
mat4 sk_(out float id) {
  mat4 skin = bm_(aBi.x) * aBw.x;
  if (aBw.y > 0.0) skin += bm_(aBi.y) * aBw.y;
  if (aBw.z > 0.0) skin += bm_(aBi.z) * aBw.z;
  if (aBw.w > 0.0) skin += bm_(aBi.w) * aBw.w;
  int r=int(aRow.x+.5);
  vec4 origin=vec4(texelFetch(tBone,ivec2(0,r),0));id=origin.w;
  skin[3].xyz+=origin.xyz+vec3(texelFetch(tBone,ivec2(1,r),0).xyz)/16384.;
  return skin;
}`
const NRM = (webp: boolean) => webp ? 'vec4 gN0 = texture2D(normalMap, vNormalMapUv); vec3 gNt = vec3(gN0.rg, gN0.b);' : 'vec4 gN0 = texture2D(normalMap, vNormalMapUv); vec3 gNt = vec3(gN0.r, gN0.a, clamp(0.698 + gN0.b - gN0.r, 0.05, 1.0));'
/** 群體批次：同一種動物不論幾隻，每層細節一次繪製。骨架矩陣（世界座標）每隻一列放在貼圖裡。
 *  用法：begin() → 每隻 add(row 資料, 細節層) → end()。data 直接寫 3×4 列主矩陣。 */
export class Herd {
  private opacity?: THREE.InstancedBufferAttribute
  private fading?: THREE.MeshStandardMaterial
  group = new THREE.Group(); tex: THREE.DataTexture; data: Float32Array; stride: number; private rows: THREE.InstancedBufferAttribute[] = []; private geos: THREE.InstancedBufferGeometry[] = []; meshes: THREE.Mesh[] = []; count = 0
  mat: THREE.MeshStandardMaterial; /** 近看才加的皺褶與顆粒 */ uDet = { value: 1 };
  constructor(public a: BeastAsset, public cap: number, detail: THREE.Texture | null, shadowLod = 1) {
    const B = a.skel.n; this.stride = B * 12; this.data = new Float32Array(B * 3 * cap * 4); this.tex = new THREE.DataTexture(new Int16Array((B+1)*8*cap), (B+1)*2, cap, THREE.RGBAIntegerFormat, THREE.ShortType); this.tex.needsUpdate = true
    const rest=a.skel.rest,idx=a.skel.idx,foot=(id:string)=>rest[3*idx[id]+2]
    const u = { uYouth:{value:a.name==='calf'?1:a.name==='juv'?.46:0},uSoles:{value:new THREE.Vector2(foot('fc.L')||.73,foot('hc.L')||-.95)}, tBone: { value: this.tex }, uDq: { value: new THREE.Vector4(a.min[0], a.min[1], a.min[2], a.scale) }, uDet: this.uDet, tDet: maps.tDet, uEye:{value:new THREE.Vector3().fromArray(a.skel.meta.eye??[0,0,0])} }
    const m = this.mat = new THREE.MeshStandardMaterial({ map: a.map, normalMap: a.nrm, roughness: 1, metalness: 0, side: THREE.DoubleSide }); m.normalScale.setScalar(detail ? .63 : 1.1)
    fx(m, {
      key: 'beast' + (a.webp ? 'w' : '') + (detail ? 'd' : ''), field:detail?'dielectric':undefined, uniforms: u, vertPars: SKIN+`
        #ifdef FADING
          attribute float aOpacity; varying float vOpacity;
        #endif
      `,
      vertNormal: 'float animalId;mat4 S_ = sk_(animalId); objectNormal = mat3(S_) * normal.xyz;',
      vert: `vBd=position.xyz*uDq.w+uDq.xyz;vKind=aRow.y;
        #ifdef FADING
          vOpacity=aOpacity;
        #endif
        vec4 ear=step(vec4(34.5),aBi)*(1.-step(vec4(38.5),aBi));
        vec4 trunk=step(vec4(22.5),aBi)*(1.-step(vec4(34.5),aBi));
        vec4 eyes=step(vec4(38.5),aBi)*(1.-step(vec4(40.5),aBi));
        vRegion=vec4(dot(ear,aBw),dot(trunk,aBw),dot(eyes,aBw),aBi.w>254.?-2.:aRow.z);
        vPart=aAnatomy;
        vec3 pos=individual(vBd,vRegion.x,animalId);
        if(aRow.w>0. && pos.y<.28 && abs(pos.z)<1.55){
          int id=(pos.z>0.?2:0)+(pos.x<0.?1:0);
          float pressure=float((int(aRow.w)>>(id*4))&15)/15.;
          vec2 center=vec2(sign(pos.x)*.35,pos.z>0.?uSoles.x:uSoles.y);
          pos.xz+=(pos.xz-center)*pressure*.087*(1.-smoothstep(.06,.28,pos.y));
        }
        transformed=(S_*vec4(pos,1.)).xyz;`,
      fragPars: `varying vec4 vPart;varying vec3 vBd; varying float vKind; uniform float uDet,uYouth; uniform sampler2D tDet; varying vec4 vRegion;uniform vec3 uEye;
        #ifdef FADING
          varying float vOpacity;
        #endif
      `,
      frag: [
        ['#include <map_fragment>', `#include <map_fragment>
          #ifdef FADING
            diffuseColor.a=vOpacity;
          #endif
          float wet_ = max(uWet, clamp(vKind,0.,1.)); diffuseColor.rgb *= 1.32 * mix(vec3(1.0), vec3(0.64, 0.62, 0.61), wet_);`],
        ['#include <roughnessmap_fragment>', NRM(a.webp) + ` float roughnessFactor = roughness * gNt.b * (1.0 - 0.34 * wet_);`],
        ['#include <normal_fragment_maps>', `{ vec2 nxy = (gNt.rg * 2.0 - 1.0) * normalScale;
          ${detail ? `float dk=uDet*(1.-smoothstep(4.,12.,length(vViewPosition)));
          float eye=vRegion.z,ear=vRegion.x,trunk=vRegion.y;
          float ivory=step(.005,vPart.w);
          // Suppress the baked crack network in both albedo and normals. Keep
          // eyes, tusks and ear outlines sharp, including on the low tier.
          float body=(1.-eye)*(1.-ivory)*(1.-ear);
          vec3 broad=texture2D(map,vMapUv,2.35).rgb*1.32*mix(vec3(1.),vec3(.64,.62,.61),wet_);
          diffuseColor.rgb=mix(diffuseColor.rgb,broad,body*(.67+.19*uYouth));
          nxy*=mix(.26-.14*uYouth,.12,ear);
          if(ear>.01){
            vec2 p=vPart.xy;
            float channel=p.y+.13*p.x+.043*sin(7.*p.x)+.009*sin(24.*p.x);
            float upper=channel-.58*max(0.,p.x-.23)+.032*sin(p.x*12.);
            float lower=channel+.91*max(0.,p.x-.38)+.019*sin(16.*p.x);
            float fork=upper-.87*max(0.,p.x-.59)+.012*sin(p.x*20.);
            float twig=lower+.58*max(0.,p.x-.56)-.01*sin(p.x*26.);
            float vein=max(1.-smoothstep(.001,.011,abs(channel)),.65*(1.-smoothstep(.001,.008,min(abs(upper),abs(lower)))));
            vein=max(vein,.44*(1.-smoothstep(.001,.006,min(abs(fork),abs(twig))))*smoothstep(.54,.61,p.x));
            float l=dot(diffuseColor.rgb,vec3(.24,.65,.11));
            vec3 hide=vec3(1.08,.98,.88)*clamp(.065+.54*l,.072,.205);
            diffuseColor.rgb=mix(diffuseColor.rgb,hide*(1.-.16*vein),ear);
            nxy.y+=ear*.048*vein;
          }
          if(ivory>.5){
            float seam=abs(sin(vBd.x*143.+vBd.y*17.+.3*sin(vBd.z*63.)));
            float crack=(1.-smoothstep(.01,.095,seam))*smoothstep(.52,.97,sin(vBd.z*24.+vBd.y*5.));
            diffuseColor.rgb*=vec3(.97,.92,.82)*(1.-.29*crack);
            roughnessFactor=mix(.52,.24,vPart.w);nxy.x+=crack*.075;
          }
          float skin=dk*(1.-eye)*(1.-ivory);
          if(vRegion.w< -1.){diffuseColor.rgb=vec3(.034,.022,.013);skin=0.;}
          else diffuseColor.rgb*=vec3(1.+vRegion.w,1.+vRegion.w*.74,1.+vRegion.w*.54);
          vec2 duv=vNormalMapUv*17.,dx_=dFdx(duv),dy_=dFdy(duv);
          if(skin>.01){
            vec4 dd=textureGrad(tDet,duv,dx_,dy_);
            float y=vBd.y,side=abs(vBd.x);
            float leg=(1.-smoothstep(1.14,1.66,y))*step(.13,side);
            // Evaluate both patterns only in the original blend bands.
            float longFold=0.,wrinkle=0.;
            if(leg<1.){
              float path=vBd.z+.14*sin(2.3*y+vBd.x)+.014*dd.a;
              longFold=sin(path*21.+y*4.)*.58+sin(path*43.+y*9.+sin(y*5.))*.24;
            }
            if(leg>0.){
              float knee=1.-smoothstep(.08,.25,abs(y-(vBd.z>0.?1.17:1.05)-.32*(uEye.y-2.24)));
              float ankle=1.-smoothstep(.06,.21,abs(y-.34));
              float fold=max(knee,ankle)*(1.-trunk)*(1.-smoothstep(1.17,1.39,abs(vBd.z)));
              float phase=y*74.+side*6.+dd.a*1.4;
              wrinkle=sin(phase)*(.29+.71*fold)+sin(phase*1.71+dd.a)*.19;
            }
            wrinkle=mix(longFold,wrinkle,leg);
            if(trunk>0.)wrinkle=mix(wrinkle,sin((y-vBd.z*.28)*119.+dd.a*1.7),trunk);
            wrinkle*=1.-ear;
            float depth=skin*(1.-.66*uYouth);
            nxy+=(dd.rg-.5)*skin*.092;
            nxy.x+=longFold*depth*.13*(1.-leg)*(1.-ear);
            nxy.y+=depth*wrinkle*.19;
            vec2 mudUV=vBd.zy*.31+vec2(side*.24,vRegion.w);
            float silt=0.;
            if(y<2.3)silt=smoothstep(.53,.67,textureLod(tDet,mudUV,2.).a+.11*dd.a+.13*(1.-y));
            silt*=1.-smoothstep(.4,2.3,y);
            float tear=(1.-smoothstep(.008,.042,abs(vBd.z-uEye.z+.018+.04*(uEye.y-y)+.016*dd.a)))
              *smoothstep(.025,.09,uEye.y-y)*(1.-smoothstep(.21,.38,uEye.y-y))*smoothstep(.18,.27,side);
            float run=0.;
            if(wet_>0.)run=wet_*smoothstep(.84,.99,sin((vBd.z+.67*vBd.x)*102.+dd.a*1.9))
              *smoothstep(.2,.95,sin(8.*y+uTime*4.+vBd.z*17.));
            diffuseColor.rgb*=1.+skin*((dd.b-.58)*.065-.069*(1.-.61*uYouth)*max(0.,wrinkle)-tear*.55-run*.24);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.21,.124,.062)*(.65+.5*dd.b),skin*silt*.65*(1.-.74*wet_));
            roughnessFactor=clamp(roughnessFactor+skin*(.12*silt-.28*tear-.31*run),.12,1.);
          }
          roughnessFactor=mix(roughnessFactor,.085,eye);
          nxy*=1.-eye*.94;` : ''}
          vec3 mapN = vec3(nxy, sqrt(max(0.02, 1.0 - dot(nxy, nxy)))); normal = normalize(tbn * mapN); }`],
        /* 耳朵薄，背光會透出暖色；邊緣有一圈塵土的柔光 */
        ['#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec3 V_ = normalize(vViewPosition); float e_ = pow(1.0 - saturate(dot(V_, normal)), 3.0); vec3 L_ = (viewMatrix * vec4(uSunDir, 0.0)).xyz;
            ${detail ? `float back=smoothstep(.28,.91,dot(-V_,L_))*saturate(dot(-normal,L_));
            float rim=smoothstep(.86,.995,vPart.z);
            // Warm, broken grazing sheen around the calf's existing fine hair.
            float fuzz=uYouth*e_*(1.-vRegion.z)*(1.-step(.005,vPart.w));
            totalEmissiveRadiance+=vec3(.102,.079,.051)*fuzz*(.4+back);
            totalEmissiveRadiance+=vRegion.x*vec3(.135,.036,.014)*back*rim;
            totalEmissiveRadiance+=uFogSun*e_*smoothstep(.58,.94,dot(-V_,L_))*.17;
            totalEmissiveRadiance+=vRegion.z*vec3(1.6,1.8,2.)*pow(saturate(dot(normal,normalize(V_+L_))),220.);` : ''}
            totalEmissiveRadiance += diffuseColor.rgb * uFogSun * e_ * (0.25 + 0.75 * saturate(dot(L_, normal) + 0.35)) * 0.55; }`],
      ],
    })
    const dm = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); dm.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + SKIN).replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 ears=step(vec4(34.5),aBi)*(1.-step(vec4(38.5),aBi)); float animalId;mat4 skin=sk_(animalId);transformed=(skin*vec4(individual(position.xyz*uDq.w+uDq.xyz,dot(ears,aBw),animalId),1.)).xyz;') }; dm.customProgramCacheKey = () => 'beastDepth'
    // One extra batch only during a fade. Share bones and geometry attributes,
    // keeping all unobstructed animals on the normal opaque depth path.
    const ranges=detail?[...a.ranges,a.ranges[Math.min(1,a.ranges.length-1)]]:a.ranges
    ranges.forEach(([s0, n], i) => {
      const q = new THREE.InstancedBufferGeometry(); for (const k in a.at) q.setAttribute(k, a.at[k]); q.setIndex(a.index); q.setDrawRange(s0, n); q.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); const r = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); q.setAttribute('aRow', r); q.instanceCount = 0
      const M = new THREE.Mesh(q, m); M.frustumCulled = false; M.matrixAutoUpdate = false; M.receiveShadow = M.castShadow = true; M.customDepthMaterial = dm; M.visible = false; M.renderOrder = -6 + i; const [s1, n1] = a.ranges[Math.min(a.ranges.length - 1, Math.max(i, i + (i < 2 ? shadowLod : 0)))]
      if(i===a.ranges.length){
        const f=this.fading=m.clone()
        f.onBeforeCompile=m.onBeforeCompile;f.customProgramCacheKey=m.customProgramCacheKey
        f.defines={...f.defines,FADING:1};f.transparent=true;f.depthWrite=false;f.side=THREE.FrontSide
        M.material=f;M.renderOrder=8
        this.opacity=new THREE.InstancedBufferAttribute(new Float32Array(cap),1)
        q.setAttribute('aOpacity',this.opacity)
      }
      M.onBeforeShadow = () => q.setDrawRange(s1, n1); M.onAfterShadow = () => q.setDrawRange(s0, n); this.rows.push(r); this.geos.push(q); this.meshes.push(M); this.group.add(M)
    })
  }
  setMaps(map:THREE.Texture,normalMap:THREE.Texture){
    this.mat.map?.dispose();this.mat.normalMap?.dispose()
    this.mat.map=map;this.mat.normalMap=normalMap
    if(this.fading){this.fading.map=map;this.fading.normalMap=normalMap}
  }
  private nl = [0, 0, 0, 0]
  private rowDirty = [false, false, false, false]
  private bonesDirty = false
  private cache: { el: Elephant; revision: number; x: number; y: number; z: number; yaw: number; S: number }[] = []
  begin() { this.count = 0; this.nl.fill(0); this.rowDirty.fill(false); this.bonesDirty = false }
  private row(lod: number, wet: number,tint=0,feet=0) {
    const r = this.count++, i = Math.min(lod, this.geos.length - 1), a = this.rows[i].array, k = this.nl[i]++ * 4
    wet = Math.fround(wet)
    tint=Math.fround(tint)
    if (a[k] !== r || a[k + 1] !== wet || a[k+2]!==tint || a[k+3]!==feet) { a[k+2]=tint;a[k+3]=feet; a[k] = r; a[k + 1] = wet; this.rowDirty[i] = true }
    return r
  }
  /** 拿下一列來寫骨架矩陣；回傳起點。wet：這一隻身上多濕（泡過水） */
  add(lod: number, wet = 0) {
    this.bonesDirty = true
    const r = this.row(lod, wet)
    if (this.cache[r]) this.cache[r].revision = -1
    return r * this.stride
  }
  // 不限格時一次模擬可能畫好幾次。換象、更新姿勢或只改世界座標都必須重寫該列。
  elephant(e: Elephant, lod: number, wet: number,tint=0,id=0,fade=0) {
    if(fade>0&&this.opacity){
      lod=this.a.ranges.length
      this.opacity.setX(this.nl[lod],1-fade)
      this.opacity.needsUpdate=true
    }
    let feet=0
    for(let i=0;i<4;i++)feet|=Math.round(e.pressure[i]*15)<<(4*i)
    const r = this.row(lod, wet,tint,feet)
    const c = this.cache[r] ??= { el: e, revision: -1, x: 0, y: 0, z: 0, yaw: 0, S: 0 }
    if (c.el === e && c.revision === e.revision && c.x === e.x && c.y === e.y && c.z === e.z && c.yaw === e.yaw && c.S === e.S) return
    c.el = e; c.revision = e.revision; c.x = e.x; c.y = e.y; c.z = e.z; c.yaw = e.yaw; c.S = e.S
    e.write(this.data, r * this.stride)
    this.pack(r,e.pose.g,e.x,e.y,e.z,e.yaw,e.S)
    ;(this.tex.image.data as unknown as Int16Array)[r*(this.a.skel.n+1)*8+3]=id
    this.bonesDirty = true
  }
  // Two signed RGBA16 texels per bone. Keep world origin separate for sub-mm precision.
  pack(r:number,g:Float32Array,x:number,y:number,z:number,yaw:number,S:number){
    const d=this.tex.image.data as unknown as Int16Array,n=this.a.skel.n
    const start=r*(n+1)*8
    const s=Math.sin(yaw*.5),c=Math.cos(yaw*.5)
    d[start]=Math.trunc(x);d[start+1]=Math.trunc(y);d[start+2]=Math.trunc(z)
    d[start+4]=(x-d[start])*16384;d[start+5]=(y-d[start+1])*16384;d[start+6]=(z-d[start+2])*16384
    for(let j=0,k=start+8,o=r*this.stride;j<n;j++,k+=8,o+=12){
      const i=j*4,X=g[i],Y=g[i+1],Z=g[i+2],W=g[i+3]
      d[k]=(c*X+s*Z)*32767;d[k+1]=(c*Y+s*W)*32767
      d[k+2]=(c*Z-s*X)*32767;d[k+3]=(c*W-s*Y)*32767
      d[k+4]=(this.data[o+3]-x)*4096;d[k+5]=(this.data[o+7]-y)*4096
      d[k+6]=(this.data[o+11]-z)*4096;d[k+7]=S*4096
    }
    this.tex.addUpdateRange(start,(n+1)*8)
  }
  end() {
    for (let i = 0; i < this.geos.length; i++) {
      this.geos[i].instanceCount = this.nl[i]; this.meshes[i].visible = this.nl[i] > 0
      if (this.rowDirty[i]) {
        this.rows[i].clearUpdateRanges(); this.rows[i].addUpdateRange(0, this.nl[i] * 4); this.rows[i].needsUpdate = true
      }
    }
    if (this.bonesDirty) this.tex.needsUpdate = true
  }
}
