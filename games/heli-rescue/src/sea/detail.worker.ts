import { bakeDetail } from './detail'
import { coast } from './isleHeight'
onmessage = ({ data }: MessageEvent<number>) => {
  const job = data ? bakeDetail(data) : coast()
  let r = job.next()
  while (!r.done) r = job.next()
  postMessage(r.value, { transfer: [r.value.buffer] })
}
