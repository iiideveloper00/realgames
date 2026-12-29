import {build} from 'esbuild'
/** Bundle real simulation code in memory, without a DOM or temporary files. */
const result=await build({
  stdin:{contents:['sim/level','sim/pause','sim/save','sim/guide','sim/rooms','sim/field',
    'sim/walker','gen/nets','core/math','core/pace'].map(p=>'export * from "./src/'+p+'"').join('\n'),
    resolveDir:process.cwd()},
  bundle:true,platform:'node',format:'esm',write:false
})
export const sim=await import('data:text/javascript;base64,'+
  Buffer.from(result.outputFiles[0].contents).toString('base64'))
