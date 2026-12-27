// 離線烘羽毛圖集用（tools/make_ktx2.mjs 呼叫）：遊戲裡不再現場畫
import { paint } from '../birds/plumage'
import { spec, type BirdKind } from '../birds/species'
export const KINDS: BirdKind[] = ['falcon', 'gull', 'pigeon', 'duck', 'snipe', 'starling', 'juvenile', 'eagle', 'crow']
export const coat = (k: BirdKind) => { const p = spec(k).plume; return { size: p.size, data: paint(p) } }
