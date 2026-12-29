/** Independent latches. Neither a visibility event nor the parent can undo
 * a local pause. No timeout or wall-clock event advances a frozen level. */
export class Pause {
  manual=false
  portal=false
  hidden=false
  get stopped() { return this.manual || this.portal || this.hidden }
  step(run:()=>void) {
    if (!this.stopped) run()
  }
}