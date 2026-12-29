import * as THREE from 'three'
import { rng } from '../game/daily'
import type { Creature } from '../game/creature'
import type { Stage } from './stage'
import { snowBanks } from './valley'
import { U } from './shared'

// 雪盆中央的高度也供四足 IK 使用。坡肩在兩側交錯收窄，最後打開成山口。
export function basin(end: number, storm: boolean) {
  return (x: number, z: number) => {
    const s = -z, side = Math.sign(x), w = Math.abs(x)
    const pinch = storm ? THREE.MathUtils.smoothstep(end-s, 6, 35) : .2
    const d = Math.max(0,w-18-4*Math.sin(s*.042+side)-12*(1-pinch))
    const rock = 1+.28*Math.sin(s*.087+side*2)+.19*Math.cos(s*.23+x*.51)
    const roll = .36*Math.sin(s*.08)+.18*Math.sin(x*.23+s*.10)+.10*Math.cos(x*.36-s*.16)
    const ridge = Math.max(0,-s-45,s-end-140)
    return 18 + roll + d*rock*(.14+1.08*THREE.MathUtils.smoothstep(d,1,13))
      + ridge*(.78+.25*Math.sin(x*.053+s*.016)+.09*Math.cos(x*.23))
  }
}

export class Pass {
  private root = new THREE.Group()
  private hidden: THREE.Object3D[] = []
  private bank: THREE.Mesh<THREE.BufferGeometry,THREE.MeshLambertMaterial>
  private shade: THREE.InstancedMesh<THREE.PlaneGeometry,THREE.ShaderMaterial>
  private obj = new THREE.Object3D()
  private batches: { mesh: THREE.InstancedMesh; s: number }[] = []
  private sprint={value:0}
  private rowSize = 0
  constructor(private st: Stage, private end: number, private storm: boolean, seed: number, ground: (x:number,z:number)=>number) {
    const r = rng(seed), keep = [st.sky.mesh, st.snow.mesh, st.puffs.mesh] as THREE.Object3D[]
    for (const m of [...st.scene.children, ...(st.scene.userData.cast?.children || [])]) {
      if (m.visible && m.isMesh && !m.isSkinnedMesh && !keep.includes(m)) { m.visible=false; this.hidden.push(m) }
    }
    st.valley = st.valleyTracks = true; st.scene.add(this.root)
    const mat = snowBanks({
      uniforms: { ...st.trail.uni, sprint:this.sprint, lakeSide:{value:storm ? 0 : seed%2 ? 1 : -1} },
      head: 'uniform sampler2D uTrail; uniform vec4 uTrailC; uniform float lakeSide,sprint;',
      fragment: `vec2 uvTrack=(W-uTrailC.xy)*uTrailC.z;
        float bankDist=max(abs(uvTrack.x),abs(uvTrack.y));
        if(bankDist<.49) {
          vec2 printDepth=texture2D(uTrail,uvTrack+.5).rg;
          float cut=printDepth.r*(1.-smoothstep(.40,.49,bankDist));
          diffuseColor.rgb *= 1.-vec3(.54,.45,.29)*min(1.,cut*3.5);
          N=normalize(N+vec3(dFdx(cut),0.,dFdy(cut))*1.4);
        }
        // 地吹雪沿山隘的側風移動，岩壁、足印和遠景仍保留原來的明暗。
        if (lakeSide==0. && wn.y>.92 && dist<42. && uFog.z>.01) {
          vec2 windUV=vec2(W.x,W.y-W.x*.184);
          float gust=texture2D(uNoise,windUV*vec2(.035,.17)-vec2(uTime*.13,0.)).g;
          float streak=texture2D(uNoise,windUV*vec2(.09,.84)-vec2(uTime*.43,n*.32)).r;
          float drift=smoothstep(.53,.76,streak*.56+gust*.44)*uFog.z*(1.-smoothstep(19.,42.,dist));
          diffuseColor.rgb=mix(diffuseColor.rgb*.96,vec3(1.06,1.085,1.11),drift*.72);
        }
        if (lakeSide!=0. && W.y > -76. && wn.y>.95) {
          vec3 frost=texture2D(uNoise,W*.052).rgb;
          float edge=W.x*lakeSide+2.6*sin(W.y*.17)+6.*n+frost.g*1.8-.75+min(0.,W.y+50.)*.86;
          float ice=smoothstep(-.75,1.6,edge);
          vec2 sheet=W+vec2(frost.r,n)*1.3;
          float fissure=abs(sin(dot(sheet,vec2(.41,.66))+.48*sin(sheet.y*1.4)));
          float vein=(1.-smoothstep(.009,.035+fwidth(fissure),fissure))*smoothstep(.22,.58,frost.g);
          vec3 blue=mix(vec3(.026,.14,.23),vec3(.24,.50,.58),frost.r)+.20*pow(frost.b,7.)+.43*vein;
          float rim=pow(1.-clamp(dot(N,normalize(cameraPosition-vWP)),0.,1.),3.);
          diffuseColor.rgb=mix(diffuseColor.rgb,blue+rim*vec3(.48,.62,.82),ice);
          N=normalize(mix(N,wn,ice*.61));
        }`
    })
    const cols = [-190,-112,-74,-53,-43,-36,-32,-29,-26,-23,-21,-19,-17,-15,-13,-11,-9,-7,-5,-3,-1,1,3,5,7,9,11,13,15,17,19,21,23,26,29,32,36,43,53,74,112,190]
    const v:number[]=[], shade:number[]=[], ix:number[]=[]
    for(let s=-138;s<=end+260;s+=2) for(const x of cols){
      const i=v.length/3, a=i-cols.length
      const y=ground(x,-s)
      v.push(x,y,-s)
      shade.push(Math.min(.68,Math.max(0,Math.abs(x)-10)*.031)*(.8+r()*.2))
      if(a>=0 && x!==cols[0]) ix.push(a-1,a,i,a-1,i,i-1)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3))
    geo.setAttribute('shade',new THREE.Float32BufferAttribute(shade,1))
    geo.setIndex(ix);geo.computeVertexNormals()
    this.rowSize=(cols.length-1)*6
    this.bank=new THREE.Mesh(geo,mat);this.bank.receiveShadow=true;this.root.add(this.bank)
    const o=this.obj
    for(let s=-48;s<end+145;s+=48){
      const trees=st.forest.spruces(28), rock=st.forest.outcrops(32,1+s/48,storm)
      trees.count=rock.count=0
      for(let i=0;i<28;i++){
        const side=i%2?1:-1, z=-s-r()*48, open=-z>end-8
        const x=side*((open?27:17)+r()*13), k=.68+r()**2*4.7
        o.position.set(x,ground(x,z)-k*.26,z);o.rotation.set(.09*r(),r()*6,.18*r())
        o.scale.set(k*.86,k*(.68+r()*1.9),k*1.15);o.updateMatrix()
        rock.setMatrixAt(rock.count++,o.matrix)
        if(r()>.53)continue
        const h=4+r()*10, tx=x+side*r()*6
        o.position.set(tx,ground(tx,z)-.58,z);o.scale.setScalar(h)
        o.rotation.set(0,r()*6.28,.06*(r()-.5));o.updateMatrix()
        trees.setMatrixAt(trees.count++,o.matrix)
      }
      rock.castShadow=true
      for(const mesh of [rock,trees]){
        mesh.receiveShadow=true;mesh.computeBoundingSphere()
        this.batches.push({mesh,s:s+24});this.root.add(mesh)
      }
    }
    // 腹部與腳下的漫射遮蔽。沿身體方向收尖並用雪紋打散邊緣。
    this.shade = new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),
      new THREE.ShaderMaterial({
        transparent:true,depthWrite:false,uniforms:{uNoise:U.uNoise},
        vertexShader:`varying vec2 p; varying vec2 w;
          void main(){p=uv*2.-1.;vec4 v=instanceMatrix*vec4(position,1.);w=v.xz;
            gl_Position=projectionMatrix*viewMatrix*v;}`,
        fragmentShader:`uniform sampler2D uNoise; varying vec2 p; varying vec2 w;
          void main(){float edge=dot(p,p)+.14*(texture2D(uNoise,w*.48).g-.5);
            gl_FragColor=vec4(.035,.063,.105,.36*pow(max(0.,1.-edge),2.));}`
      }),20)
    this.shade.frustumCulled=false; this.root.add(this.shade)
  }
  draw(list:Creature[], at:number, ground:(x:number,z:number)=>number){
    const o=this.obj
    this.sprint.value=this.storm?THREE.MathUtils.smoothstep(at,this.end,this.end+8):0
    // 風雪下只送身後 64 m 到前方 184 m 的雪坡。轉晴的結尾恢復遠景。
    if(this.storm && U.uFog.value.z>.8)
      this.bank.geometry.setDrawRange(Math.floor((at+138-64)/2)*this.rowSize,124*this.rowSize)
    else this.bank.geometry.setDrawRange(0,Infinity)
    for(const b of this.batches)b.mesh.visible=Math.abs(at-b.s)<(b.mesh.castShadow?96:142)
    for(let i=0;i<list.length;i++){
      const c=list[i], {x,y,z}=c.pos, size=(c.kind==='musk'?1.72:1)*c.rig.scale
      o.position.set(x,y+.045,z)
      o.rotation.set(ground(x,z-.5)-ground(x,z+.5),0,ground(x+.5,z)-ground(x-.5,z))
      o.rotateY(c.yaw);o.scale.set(size,1,size*1.94);o.updateMatrix()
      this.shade.setMatrixAt(i,o.matrix)
    }
    this.shade.count=list.length;this.shade.instanceMatrix.needsUpdate=true
  }
  dispose(){
    this.root.removeFromParent();this.st.valley=this.st.valleyTracks=false
    for(const m of this.hidden)m.visible=true
    for(const b of this.batches)b.mesh.dispose()
    this.shade.dispose()
    for(const m of [this.bank,this.shade]){m.geometry.dispose();m.material.dispose()}
  }
}
