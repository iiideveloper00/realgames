/** One tuning panel. Light intensities are linear, distances in millimetres. */
export const look={
  exposure:1.34,       // HDR gain before filmic compression
  contrast:.42,        // S curve after the film curve
  glow:.16,            // neighbouring highlight bleed
  vignette:.34,        // maximum corner falloff
  ambient:.8,          // cool skylight that leaks down the shafts
  bounce:.42,          // earth-coloured fill, including the ceiling
  sun:9.5,             // direct beam through the gap
  occlusion:.92,       // weight of the four field samples
  transmission:1.1,    // orange transmitted light through thin earth
  fog:.0085,           // underground dust density
  horizon:.0022,       // savanna haze
  local:1.5,           // wrapped light at the source
  grain:.62,           // normal detail strength
  shaft:.15,           // optical density at the centreline
  fov:52,              // vertical degrees
  distance:21,         // chase camera radius
  pitch:35             // degrees above the tangent
}
export const daylight={
  2:{fog:0x5a4036,density:.009,sky:0xb4bcc8,sun:0xffca88,power:2.2,fill:.62},
  3:{fog:0xc4682e,density:.014,sky:0xffac67,sun:0xffc37a,power:6,fill:.72},
  4:{fog:0xe9b98f,density:.0011,sky:0xe4cdb0,sun:0xffc68c,power:4.9,fill:1.75},
  comb:0xbffaff,
  gold:0xffda84, morning:0xffe3b0
}
