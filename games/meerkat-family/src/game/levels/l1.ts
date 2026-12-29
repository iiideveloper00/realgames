import {holes,meals,point} from '../world.ts'
import type {Level} from '../game.ts'
const home=holes[5],start=point(0,1.5),empty=point(-7,25),bush=point(12,32)
export const dawn:Level={
  sky:'dawn',steps:[
    {kind:'dig',from:start,to:meals[0]},
    {kind:'eat',from:meals[0],duration:6},
    {kind:'trail',from:meals[0],to:point(-4,18),arrive:true},
    {kind:'sniff',from:point(-4,18),duration:4.5},
    {kind:'dig',from:point(-4,18),to:empty},
    {kind:'empty',from:empty,duration:6},
    {kind:'stand',from:empty,to:empty,instant:true},
    {kind:'flock',from:empty,duration:6},
    {kind:'trail',from:empty,to:point(5,30),arrive:true},
    {kind:'dig',from:point(5,30),to:meals[1]},
    {kind:'unearth',from:meals[1],duration:2.4},
    {kind:'pounce',from:meals[1],to:bush},
    {kind:'bite',from:point(15,32),duration:3.6},
    {kind:'trail',from:point(15,32),to:point(6,42),arrive:true},
    {kind:'sniff',from:point(6,42),duration:4},
    {kind:'dig',from:point(6,42),to:meals[2]},
    {kind:'share',from:meals[2],duration:7},
    {kind:'hole',from:meals[2],to:home},
    {kind:'dive',from:home,to:home,duration:1},
    {kind:'den',from:point()}
  ]
}
