import {holes,post,point} from '../world.ts'
import type {Level} from '../game.ts'
export const morning:Level={
  sky:'morning',steps:[
    {kind:'stand',from:point(0,1.5),to:post},
    {kind:'birds',from:post,duration:10},
    {kind:'horizon',from:post,duration:7,az:-.64},
    {kind:'sky',from:post,duration:18,az:-1.06},
    {kind:'flight',from:post,duration:6},
    {kind:'brother',from:post,duration:9},
    {kind:'survey',from:post,duration:10,az:1.54},
    {kind:'snake',from:post,duration:15,az:2.36},
    {kind:'flight',from:post,duration:6},
    {kind:'gust',from:post,duration:10,az:-1.52},
    {kind:'dust',from:post,duration:7,az:2.4},
    {kind:'gift',from:post,duration:10},
    {kind:'sky',from:post,duration:10,az:1.082},
    {kind:'hole',from:post,to:holes[0]},
    {kind:'dive',from:holes[0],to:holes[0],duration:1},
    {kind:'kits',from:point(0,-2.1),duration:7},
    {kind:'den',from:point()}
  ]
}
