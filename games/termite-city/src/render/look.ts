/** One tuning panel. Light intensities are linear, distances in millimetres. */
export const look={
  exposure:1.19,       // HDR gain before filmic compression
  contrast:.23,        // S curve after the film curve
  glow:.16,            // neighbouring highlight bleed
  vignette:.18,        // maximum corner falloff
  ambient:1.03,          // cool skylight that leaks down the shafts
  bounce:.42,          // earth-coloured fill, including the ceiling
  sun:6.8,             // direct beam through the gap
  occlusion:.92,       // weight of the four field samples
  transmission:.65,    // orange transmitted light through thin earth
  fog:.0085,           // underground dust density
  horizon:.0022,       // savanna haze
  local:1.5,           // wrapped light at the source
  grain:.85,           // normal detail strength
  shaft:.15,           // optical density at the centreline
  fov:52,              // vertical degrees
  distance:21,         // chase camera radius
  pitch:35             // degrees above the tangent
}
export const daylight={
  2:{fog:0x55505a,density:.009,sky:0xb8d8ed,sun:0xffe4c0,power:2.2,fill:.62},
  3:{fog:0x906556,density:.012,sky:0xa8cee9,sun:0xffdea5,power:6,fill:.72},
  4:{fog:0xe9b98f,density:.0011,sky:0xe4cdb0,sun:0xffc68c,power:4.9,fill:1.75},
  comb:0xbffaff,
  gold:0xffda84, morning:0xffe3b0
}
