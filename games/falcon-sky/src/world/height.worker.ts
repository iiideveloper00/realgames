import { survey } from './trees'
onmessage = async (e: MessageEvent<Parameters<typeof survey>>) => { const v = await survey(...e.data); postMessage(v, { transfer: Object.values(v).map(a => a.buffer) }) }
