import{D as e}from"./index-CN-k0SPX.js";var t=`bonesDeclaration`;e.IncludesShadersStoreWGSL[t]||(e.IncludesShadersStoreWGSL[t]=` `);var n={name:t,shader:` `},r=`bakedVertexAnimationDeclaration`;e.IncludesShadersStoreWGSL[r]||(e.IncludesShadersStoreWGSL[r]=` `);var i={name:r,shader:` `},a=`clipPlaneVertexDeclaration`;e.IncludesShadersStoreWGSL[a]||(e.IncludesShadersStoreWGSL[a]=` `);var o={name:a,shader:` `},s=`morphTargetsVertexGlobalDeclaration`;e.IncludesShadersStoreWGSL[s]||(e.IncludesShadersStoreWGSL[s]=` `);var c={name:s,shader:` `},l=`morphTargetsVertexDeclaration`;e.IncludesShadersStoreWGSL[l]||(e.IncludesShadersStoreWGSL[l]=` `);var u={name:l,shader:` `},d=`morphTargetsVertexGlobal`;e.IncludesShadersStoreWGSL[d]||(e.IncludesShadersStoreWGSL[d]=` `);var f={name:d,shader:` `},p=`morphTargetsVertex`;e.IncludesShadersStoreWGSL[p]||(e.IncludesShadersStoreWGSL[p]=` `);var m={name:p,shader:` `},h=`instancesVertex`,g=`#ifdef INSTANCES
var finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);
#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
var finalPreviousWorld=mat4x4<f32>(
vertexInputs.previousWorld0,vertexInputs.previousWorld1,
vertexInputs.previousWorld2,vertexInputs.previousWorld3);
#endif
#ifdef THIN_INSTANCES
#if !defined(WORLD_UBO)
finalWorld=uniforms.world*finalWorld;
#else
finalWorld=mesh.world*finalWorld;
#endif
#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
finalPreviousWorld=uniforms.previousWorld*finalPreviousWorld;
#endif
#endif
#else
#if !defined(WORLD_UBO)
var finalWorld=uniforms.world;
#else
var finalWorld=mesh.world;
#endif
#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
var finalPreviousWorld=uniforms.previousWorld;
#endif
#endif
`;e.IncludesShadersStoreWGSL[h]||(e.IncludesShadersStoreWGSL[h]=g);var _={name:h,shader:g},v=`bonesVertex`;e.IncludesShadersStoreWGSL[v]||(e.IncludesShadersStoreWGSL[v]=` `);var y={name:v,shader:` `},b=`bakedVertexAnimation`;e.IncludesShadersStoreWGSL[b]||(e.IncludesShadersStoreWGSL[b]=` `);var x={name:b,shader:` `},S=`clipPlaneVertex`;e.IncludesShadersStoreWGSL[S]||(e.IncludesShadersStoreWGSL[S]=` `);var C={name:S,shader:` `};export{m as a,c,n as d,_ as i,o as l,x as n,f as o,y as r,u as s,C as t,i as u};