import{D as e}from"./index-B7A1BjUr.js";var t=`bonesDeclaration`;e.IncludesShadersStore[t]||(e.IncludesShadersStore[t]=` `);var n={name:t,shader:` `},r=`bakedVertexAnimationDeclaration`;e.IncludesShadersStore[r]||(e.IncludesShadersStore[r]=` `);var i={name:r,shader:` `},a=`clipPlaneVertexDeclaration`;e.IncludesShadersStore[a]||(e.IncludesShadersStore[a]=` `);var o={name:a,shader:` `},s=`morphTargetsVertexGlobalDeclaration`;e.IncludesShadersStore[s]||(e.IncludesShadersStore[s]=` `);var c={name:s,shader:` `},l=`morphTargetsVertexDeclaration`;e.IncludesShadersStore[l]||(e.IncludesShadersStore[l]=` `);var u={name:l,shader:` `},d=`morphTargetsVertexGlobal`;e.IncludesShadersStore[d]||(e.IncludesShadersStore[d]=` `);var f={name:d,shader:` `},p=`morphTargetsVertex`;e.IncludesShadersStore[p]||(e.IncludesShadersStore[p]=` `);var m={name:p,shader:` `},h=`instancesVertex`,g=`#ifdef INSTANCES
mat4 finalWorld=mat4(world0,world1,world2,world3);
#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
mat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,
previousWorld2,previousWorld3);
#endif
#ifdef THIN_INSTANCES
finalWorld=world*finalWorld;
#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
finalPreviousWorld=previousWorld*finalPreviousWorld;
#endif
#endif
#else
mat4 finalWorld=world;
#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
mat4 finalPreviousWorld=previousWorld;
#endif
#endif
`;e.IncludesShadersStore[h]||(e.IncludesShadersStore[h]=g);var _={name:h,shader:g},v=`bonesVertex`;e.IncludesShadersStore[v]||(e.IncludesShadersStore[v]=` `);var y={name:v,shader:` `},b=`bakedVertexAnimation`;e.IncludesShadersStore[b]||(e.IncludesShadersStore[b]=` `);var x={name:b,shader:` `},S=`clipPlaneVertex`;e.IncludesShadersStore[S]||(e.IncludesShadersStore[S]=` `);var C={name:S,shader:` `};export{m as a,c,n as d,_ as i,o as l,x as n,f as o,y as r,u as s,C as t,i as u};