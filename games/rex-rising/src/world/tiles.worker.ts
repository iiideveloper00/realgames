import { buildTiles, type TileInput } from './tiles'
self.onmessage = ({data}:MessageEvent<TileInput>)=>{
  const tiles=buildTiles(data)
  const transfer=tiles.flatMap(t=>t.g.flatMap(l=>Object.values(l).map(a=>a.buffer)))
  self.postMessage(tiles,{transfer})
}
