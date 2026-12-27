// Only UI and scene transitions use wall-clock timers. Simulation time stays in Game.frame.
type Job = { run: () => void; due: number; handle?: number }
const jobs = new Map<number, Job>()
let serial = 0, frozen = false, stopped = 0, elapsed = 0
export const now = () => (frozen ? stopped : performance.now()) - elapsed
function arm(id: number, job: Job) {
  job.handle = window.setTimeout(() => {
    if (!frozen && jobs.delete(id)) job.run()
  }, Math.max(0, job.due - now()))
}
export function delay(run: () => void, ms = 0) {
  const id = ++serial, job = { run, due: now() + ms }
  jobs.set(id, job)
  if (!frozen) arm(id, job)
  return id
}
export function cancel(id: number) {
  const job = jobs.get(id)
  if (job) { window.clearTimeout(job.handle); jobs.delete(id) }
}
export function freeze(on: boolean) {
  if (on === frozen) return
  frozen = on
  if (on) {
    stopped = performance.now()
    for (const job of jobs.values()) window.clearTimeout(job.handle)
  } else {
    elapsed += performance.now() - stopped
    for (const [id, job] of jobs) arm(id, job)
  }
}
export const active = () => frozen ? new Promise<void>((resolve) => delay(resolve)) : Promise.resolve()
