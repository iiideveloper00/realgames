import{s}from"./index-r3DjiuNw.js";import{n,t}from"./imageProcessingFunctions-fTcrtOU0.js";import{t as r}from"./helperFunctions-DJPFmPZ6.js";var i=`imageProcessingPixelShader`,a=`varying vec2 vUV;uniform sampler2D textureSampler;
#include<imageProcessingDeclaration>
#include<helperFunctions>
#include<imageProcessingFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void)
{vec4 result=texture2D(textureSampler,vUV);result.rgb=max(result.rgb,vec3(0.));
#ifdef IMAGEPROCESSING
#ifndef FROMLINEARSPACE
result.rgb=toLinearSpace(result.rgb);
#endif
result=applyImageProcessing(result);
#else
#ifdef FROMLINEARSPACE
result=applyImageProcessing(result);
#endif
#endif
gl_FragColor=result;}`;s.ShadersStore[i]||(s.ShadersStore[i]=a);var o=[n,r,t];for(let n of o)s.IncludesShadersStore[n.name]||(s.IncludesShadersStore[n.name]=n.shader);var e={name:i,shader:a};export{e as imageProcessingPixelShader};