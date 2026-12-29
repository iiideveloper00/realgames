import {afterEach,expect,it,vi} from 'vitest'
import {ahead,bin} from '../../src/pre'
import {streamMaps,useKtx} from '../../src/world/ktx'

const loader=vi.hoisted(()=>({make:null as any}))
vi.mock('@babylonjs/core/Materials/Textures/Loaders/textureLoaderManager',()=>({
  registerTextureLoader:(_:string,make:Function)=>{loader.make=make}
}))
afterEach(()=>{vi.useRealTimers();vi.unstubAllGlobals()})

it('預抓資料斷線或尺寸錯誤都重試，成功時沿用預抓回應',async()=>{
  vi.useFakeTimers()
  const get=vi.fn().mockRejectedValueOnce(Error('斷線'))
    .mockResolvedValueOnce(new Response(new Uint8Array(2)))
    .mockResolvedValueOnce(new Response(new Uint8Array(3)))
  vi.stubGlobal('fetch',get)
  ahead('terrain')
  const bytes=bin('terrain',3)
  await vi.advanceTimersByTimeAsync(2000)
  expect((await bytes).byteLength).toBe(3)
  expect(get).toHaveBeenCalledTimes(3)
  get.mockResolvedValueOnce(new Response(new Uint8Array(4)))
  ahead('rocks')
  expect((await bin('rocks',4)).byteLength).toBe(4)
  expect(get).toHaveBeenCalledTimes(4)
})

it('進場後才抓大圖，每格上限 256 KiB，最後一格才換掉小圖',async()=>{
  vi.useFakeTimers()
  const fetch=vi.fn(async()=>new Response(new Uint8Array(2)))
  vi.stubGlobal('window',globalThis)
  vi.stubGlobal('fetch',fetch)
  vi.stubGlobal('Worker',class{
    onmessage!:Function
    postMessage({id,buf}:any){
      const w=buf.byteLength===2?128:1024
      this.onmessage({data:{id,size:4,gl:37496,L:[{w,h:w,d:new Uint8Array(w*w)}]}})
    }
    terminate(){}
  })
  const set=vi.fn(),old={},large={},remove=vi.fn(),chunks:number[]=[]
  const engine:any={getCaps:()=>({etc2:true}),_uploadCompressedDataToTextureDirectly:vi.fn(),
    _bindTextureDirectly:vi.fn(),resetTextureCache:vi.fn(),_gl:{
      createTexture:()=>large,deleteTexture:remove,bindTexture:vi.fn(),texStorage2D:vi.fn(),texParameteri:vi.fn(),
      compressedTexSubImage2D:(...args:any[])=>chunks.push(args.at(-1).byteLength)
    }}
  const t={url:'./tex/regolith_n.ktx2?r=1',_hardwareTexture:{underlyingResource:old,set}}
  useKtx(engine)
  await new Promise<void>(resolve=>loader.make().loadData(new ArrayBuffer(2),t,
    (w:number,_h:number,_m:boolean,_c:boolean,upload:Function)=>{expect(w).toBe(128);upload();resolve()}))
  expect(fetch).not.toHaveBeenCalled()
  streamMaps(engine)
  await vi.advanceTimersByTimeAsync(1)
  expect(fetch.mock.calls[0][0]).toBe('./tex/regolith_n.ktx2.part')
  for(let i=0;i<4;i++){
    expect(set).not.toHaveBeenCalled()
    expect(remove).not.toHaveBeenCalled()
    streamMaps(engine)
    expect(chunks.length).toBe(i+1)
  }
  expect(chunks).toEqual([262144,262144,262144,262144])
  expect(set).toHaveBeenCalledWith(large)
  expect(remove).toHaveBeenCalledWith(old)
})
