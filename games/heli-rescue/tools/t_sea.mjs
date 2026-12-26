export default async ({ snap, ev, wait, p }) => { await wait(800)
 await ev(() => { document.querySelectorAll('.menu,.hud').forEach((e) => (e.style.visibility = 'hidden')); __game.engine.stopRenderLoop(); window.R = (f) => { f?.(__game.env.sea, __game); __game.scene.render() }; __game.spotOn(false); for (let i = 0; i < 30; i++) __game.sim(0.033) })
 const o = await ev(() => __game.env.sea.asArray())
 await ev(() => R()); await snap('s0');
 await ev(() => __game.toTitle()) }
