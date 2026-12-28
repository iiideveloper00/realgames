import * as T from 'three'
import { cliffPoint, dropSites, type AirCatch } from '../game/airCatch'
import { rng } from '../core/math'
import { G, ATMOS_PARS } from './atmos'
import { rockMaterial } from './nest'
import type { Particles } from './fx'

// 海蝕崖的層理沿世界高度延續。裂隙跟著節理，岩棚積草，白色鳥糞沿崖面下淌。
const strata = /* glsl */ `
vec2 bed = vec2(vW.z + .74*vW.x, vW.y);
vec3 grain = texture2D(tNoise, bed*vec2(.006,.009)).rgb;
float level = bed.y + .047*bed.x + (grain.r-.5)*1.3 + .17*D.b;
float layer = abs(fract(level*.24 + grain.b*.26)-.5);
float joint = abs(fract(bed.x*.183 + .025*bed.y + .25*grain.g + .04*D.b)-.5);
float seam = (1.-smoothstep(.006,.047,joint))*smoothstep(.28,.63,grain.b);
float ledge = 1.-smoothstep(.01,.074,layer);
c *= (.83+.28*grain.r-.23*ledge-.46*seam)*mix(vec3(.87,.91,.94),vec3(1.09,1.01,.93),grain.g);
float high = smoothstep(5.,22.,vW.y);
c = mix(c,vec3(.115,.14,.046)*(.6+D.b), high*smoothstep(.36,.74,gN.y+.19*grain.r)*.68);
float streak = texture2D(tNoise, bed*vec2(.055,.004)).g;
c = mix(c,vec3(.69,.68,.61),high*smoothstep(.68,.86,streak)*smoothstep(.47,.78,grain.r)*.58);
c *= .69+.31*smoothstep(.2,4.,vW.y);
`
// 弧形水簾從岩棚溢出，越接近海面越散。浪沫、背光水絲及飛散的水霧分開流動。
const water = () => new T.ShaderMaterial({
  uniforms: { ...G }, transparent: true, side: T.DoubleSide, forceSinglePass: true, depthWrite: false,
  vertexShader: `
  ${ATMOS_PARS}
  varying vec3 ray;
  varying vec2 st;
  void main(){
    st=uv;
    vec3 p=position;
    float t=1.-uv.y;
    p.x += t*(1.7*sin(uv.x*8.+uTime*.84)+3.5*t);
    p.z += t*(sin(uv.x*24.+uTime*.8)+.34*sin(uv.x*51.-uTime*1.4));
    vec3 w=(modelMatrix*vec4(p,1.)).xyz;
    ray=w-cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
  }`,
  fragmentShader: `
  ${ATMOS_PARS}
  varying vec3 ray;
  varying vec2 st;
  void main(){
    float t=1.-st.y, d=length(ray);
    vec2 uv=vec2(st.x,sqrt(.03+t));
    float billow=texture2D(tNoise,st*vec2(.48,1.4)+uTime*vec2(-.04,.27)).r;
    uv.x+=.07*t*(billow-.5);
    float streak=texture2D(tNoise,uv*vec2(1.6,.56)-vec2(.0,uTime*.18)).g;
    vec2 detail=texture2D(tNoise,uv*vec2(4.8,1.6)-vec2(.0,uTime*.54)).rb;
    float foam=smoothstep(.19,.76,.48*streak+.29*detail.x+.23*billow+.11*t);
    float air=smoothstep(.64,1.,t)*(.5+.5*detail.y);
    float edge=1.-smoothstep(.33,.50,abs(uv.x-.5)+.13*(billow-.5));
    vec3 n=normalize(cross(dFdx(ray),dFdy(ray))+vec3(.08*(detail-.5),0.));
    vec3 c=mix(vec3(.14,.32,.36),vec3(.81,.89,.92),min(1.,.2+.74*foam+air));
    c*=uAmbSky+uSunCol*(.09+.12*abs(dot(n,uSunDir))+.09*billow);
    float back=smoothstep(.32,.94,dot(normalize(ray),uSunDir));
    c+=uSunCol*back*(.07+.44*(1.-edge)+.19*air)*(.5+detail.y);
    float a=edge*(.59+.32*foam)*smoothstep(.6,3.6,d)*(1.-smoothstep(130.,230.,d));
    gl_FragColor=vec4(applyAtmos(c,ray,cameraPosition),a);
  }`
})

export class Falls {
  readonly group = new T.Group()
  private rock: T.MeshLambertMaterial
  private stone = new T.CylinderGeometry(.84, 1, 2, 8, 5)
  private walls: T.InstancedMesh[] = []
  private spray = new T.Mesh(new T.PlaneGeometry(29, 60, 28, 28), water())
  private origin = new T.Vector3()
  private pos = new T.Vector3()
  private vel = new T.Vector3()
  private timer = 0
  private gust = 0
  constructor(ground: { tAlb: T.IUniform<T.Texture>, tDet: T.IUniform<T.Texture> }, count: number, private reef = new T.Vector3()) {
    this.rock = rockMaterial(ground.tAlb.value, ground.tDet.value, strata)
    const rand = rng(667), obj = new T.Object3D(), sites = dropSites(count), last = sites[count-1]
    const v = this.stone.attributes.position
    // 平頂岩棚、後退的上層與受海浪侵蝕的底部。保留柱頂與側面的硬邊。
    const layers = [1, .86, .19, .13, -.66, -1], widths = [.73, .94, .96, 1.08, 1.02, .94]
    for (let i = 0; i < v.count; i++) {
      const x = v.getX(i), y = v.getY(i), z = v.getZ(i), j = Math.round((1-y)*2.5)
      const r = widths[j] * (1 + .065*Math.sin(7*x+4*z) + .035*Math.cos(5*z+y))
      v.setXYZ(i, x*r, layers[j] + .045*x + .024*Math.sin(4*z + 2*x), z*r)
    }
    this.stone.computeVertexNormals()
    cliffPoint(last, last, this.origin)
    for (let i = 0; i < count; i++) {
      const wall = new T.InstancedMesh(this.stone, this.rock, 128)
      wall.count = 0; this.group.add(wall); this.walls.push(wall)
      const add = (x:number,y:number,z:number,w:number,h:number,l:number,lean:number) => {
        obj.position.set(x,y,z); obj.scale.set(w,h,l)
        obj.rotation.set(.055*(rand()-.5),1.35*(rand()-.5),lean*.55); obj.updateMatrix()
        wall.setMatrixAt(wall.count++, obj.matrix)
      }
      for (let d = (sites[i-1] ?? -48); d < sites[i]; d += 16 + rand()*5) {
        const p = cliffPoint(d,last,this.pos)
        for (const sign of [-1,1]) {
          const shelf = 24 + 12 * Math.sin(d/65 + sign) + rand()*17, depth = 14 + rand()*6
          const width = 11 + rand()*7, offset = sign*(width+16+rand()*7)
          add(p.x+offset, shelf*.41, p.z, width, shelf*.63, depth, sign*.09)
          add(p.x+offset*.81, shelf*.19, p.z+4, width*.54, shelf*.41, 13, sign*.14)
          add(p.x+offset*.57, 0, p.z+3, 3+rand()*5, 2+rand()*9, 6+rand()*5, sign*.22)
          add(p.x+offset*1.68, shelf*.48, p.z-8, 22, shelf*.72, depth*1.5, -sign*.04)
        }
      }
      if (i === count-1) {
        // 將水源兩端嵌入兩側山脊。中央保留水霧通道，朝鏡頭的一側向外拋。
        const {x,z} = this.origin
        for (const side of [-1,1]) add(x+side*29,27,z-5,17,43,19,side*.08)
        add(x-4,57,z-7,30,10,11,-.08)
        add(x-10,54,z-3,18,7,9,.09)
        for (const dx of [-11,-5,3]) add(x+dx,0,z+10,3.2,2.7+rand()*2,3.7,.18)
      }
      if (wall.count > 128) throw Error('崖面超出批次')
    }
    const p = this.spray.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      const t = .5-p.getY(i)/60, x = p.getX(i)
      p.setXYZ(i, x*(.76+t*.48),p.getY(i), 3 + 7*Math.sqrt(t) - .009*x*x + .78*Math.sin(x*.57))
    }
    this.spray.position.copy(this.origin); this.spray.position.x -= 5; this.spray.position.y = 29
    this.spray.renderOrder = 6; this.group.add(this.spray)
  }
  frame(a: AirCatch, dt: number, fx: Particles) {
    const left = a.last - a.distance
    this.reef.set(660 + a.last, this.origin.x - 4, -1)
    // 落爪前先有幾縷絨羽順風掠過，表示獵物將往哪側偏。
    if (a.eta < 2.3 && a.eta > .4 && (this.gust -= dt) <= 0) {
      this.gust = .19
      this.pos.copy(a.food.p); this.pos.x -= 1.4 * a.drift; this.pos.y -= .5
      fx.emit(0, this.pos, this.vel.set(8 * a.drift, -.7, -12), 2, 1.6, .055, .64)
    }
    this.spray.visible = left < 245 && left > -5
    for (let i = 0; i < this.walls.length; i++) this.walls[i].visible = a.drops[i] > a.distance - 65 && (a.drops[i-1] ?? 0) < a.distance + 420
    if (left > 120 || left < -12 || (this.timer -= dt) > 0) return
    this.timer = .055
    const o = this.origin, p = this.pos
    p.set(o.x - 11 + Math.random()*15, 3.2, o.z+11)
    fx.emit(1,p,this.vel.set(2,7,3),4,6,3.2,1.55)
    fx.emit(1,p,this.vel.set(1,9,4),5,7,.42,.76)
    p.set(o.x-10+Math.random()*14,o.y+Math.random()*10-6,o.z+8+Math.random()*5)
    fx.emit(1,p,this.vel.set(5,-3,2),3,5,1.85,.98)
    if (left < 29) fx.emit(1,p,this.vel.set(5,-6,1),3,8,.13,.75)
  }
  clearSurf() { this.reef.set(0, 0, 0) }
  dispose() {
    this.clearSurf()
    this.group.removeFromParent()
    for (const w of this.walls) w.dispose()
    this.stone.dispose(); this.rock.dispose(); this.spray.geometry.dispose(); this.spray.material.dispose()
  }
}
