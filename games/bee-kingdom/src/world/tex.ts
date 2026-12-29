import * as T from 'three'

const earth = ['soil','moss','leaf','bark','soil_n','moss_n','leaf_n','bark_n']
const flora = ['daisy','poppy','sunflower','foxglove','disc','daisy_n','poppy_n','sunflower_n','foxglove_n','disc_n']

function setup(t:T.Texture) {
  t.colorSpace=T.NoColorSpace
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.minFilter=T.LinearMipmapLinearFilter
  t.magFilter=T.LinearFilter
  t.anisotropy=2
  t.needsUpdate=true
  return t
}
// WebP 原圖已是 512²，直接填入完整陣列，不再另載同解析度的壓縮副本。
function preview(names:string[], width:number) {
  const data = new Uint8Array(width*width*4*names.length)
  const texture = new T.DataArrayTexture(data,width,width,names.length)
  texture.generateMipmaps=true
  const slot = {value:setup(texture)}
  async function load() {
    if(typeof document==='undefined') return
    const c=document.createElement('canvas')
    c.width=c.height=width
    const ctx=c.getContext('2d',{willReadFrequently:true})!
    ctx.setTransform(1,0,0,-1,0,width)
    await Promise.all(names.map(async (name,i)=>{
      const image=new Image()
      image.src='./tex/'+name+'.webp'
      try { await image.decode(); ctx.drawImage(image,0,0,width,width) }
      catch { ctx.fillStyle=name.endsWith('_n')?'#8080ff':'#bfad83';ctx.fillRect(0,0,width,width) }
      data.set(ctx.getImageData(0,0,width,width).data,i*width*width*4)
    }))
    texture.needsUpdate=true
  }
  return { slot, ready:load() }
}
export function textures() {
  const terrain=preview(earth,512), petals=preview(flora,512)
  const day={value:new T.Texture()}, dusk={value:new T.Texture()}
  let disposed=false
  const sky=async (name:string,slot:typeof day)=>{
    if(typeof document==='undefined') return
    const t=await new T.TextureLoader().loadAsync('./tex/'+name+'.webp').catch(()=>null)
    if(!t) return
    if(disposed){t.dispose();return}
    t.wrapS=T.MirroredRepeatWrapping
    slot.value.dispose()
    slot.value=t
  }
  return {
    uniforms:{terrainMap:terrain.slot, petalMap:petals.slot, dayMap:day, duskMap:dusk},
    ready:Promise.all([terrain.ready,petals.ready,sky('back_day',day),sky('back_dusk',dusk)]).then(()=>{}),
    dispose(){disposed=true;terrain.slot.value.dispose();petals.slot.value.dispose();day.value.dispose();dusk.value.dispose()}
  }
}
export type Maps=ReturnType<typeof textures>['uniforms']
