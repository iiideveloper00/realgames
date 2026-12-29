const art:Record<string,string>={
  walk:'M8 29q-3-10 3-13t10 9l-1 9q-7 8-12-5ZM27 16q-1-8 5-8t7 10l-3 8q-8 4-9-10ZM11 40l6 1M29 32l5 1',
  dig:'M8 11l5 13q2 6 9 5l12-4q4-3 0-6l-9 1 3-11M17 23l3 5m4-6 2 5m-20 10 8-3 7 5 11-4 10 2M36 10l3-3m0 8 4-1',
  stand:'M10 40q8-2 8-12l2-12q-7-9 2-10 7-4 11 3l5 3-6 4-4 1 2 10-1 10 5 3H20M20 20l9 4 5-1M11 22V7m-5 6 5-6 5 6',
  hill:'M4 38l12-17 9-2 7 5 12 14M23 16V6m-5 5 5-5 5 5M7 27l5-7',
  sky:'M4 11q11-3 20 6 8-10 20-6l-10 5-6 7-4-3-4 3-6-7ZM20 28q4-4 8 0M14 33q10-9 20 0M8 39q16-14 32 0',
  snake:'M5 34q4-8 12-3t13-1q5-5 2-11t5-7l5 4-5 3M9 39h31M9 20q4-4 8 0M5 15q8-8 16 0M3 9q10-9 20 0',
  hole:'M4 36q1-15 12-18m15 0q12 4 13 18H4M15 35q3-13 10-13t9 13M24 4v13m-7-7 7 7 7-7',
  pounce:'M4 28Q14 0 35 14l6 6m-1-10 1 10-10 1M31 29a7 6 0 1 0 1 0M25 32l-5-2m6 7-5 3m16-8 5-2m-5 7 5 3M7 38l8-6',
  call:'M5 22l11-7 7 4 5 7-9 4-7-3-5 5M31 16q9 7 0 15M37 10q15 13 0 27',
  look:'M3 24Q24 2 45 24Q24 46 3 24ZM17 24a7 7 0 1 0 14 0a7 7 0 1 0-14 0',
  give:'M6 26l8 4h12q7-4 11-2l6 2-17 10-17-3M22 21Q4 9 16 6l6 4 6-4Q41 9 22 21Z',
  pin:'M8 21q-10-9 0-14t9 5l-6 3M8 21q0 13 17 11l6-5 6 4 4-7M20 31l-5 9m10-8 5 8M30 4v16m-6-6 6 6 6-6',
  brace:'M6 29q15-4 22 4t12-9l-5-6M13 5v16m-6-6 6 6 6-6M24 24l6-9 6-2',
  block:'M10 6h28v14q-1 16-14 22Q10 36 10 20ZM4 22h18m-6-6 6 6-6 6',
  dodge:'M5 24h38M14 14 5 24l9 10m20-20 9 10-9 10',
  carry:'M5 16l7-6 10 3 7 7 10 2-4 6H18L9 24M24 28q-6 12 4 11t6-11',
  hop:'M8 36q0-16 16-16t16 16M24 14V4m-6 6 6-6 6 6M4 41h40',
  hand:'M16 24V8a4 4 0 0 1 8 0v12q4-5 7 0 5-3 7 2 7-1 6 7l-5 13H19L6 28q-2-8 5-6l5 5Z',
  head:'M10 16Q1 5 14 7l4 4q6-3 12 0l5-4q12-1 4 10l-2 14-13 10-13-10ZM15 21l4 2m14-2-4 2m-7 8h4',
  pause:'M17 11v26m14-26v26',play:'M15 8l25 16-25 16Z',home:'M5 22 24 6l19 16m-33-3v21h10V28h8v12h10V19',
  next:'M9 9l19 15L9 39Zm28 0v30',help:'M12 16C12 1 37 2 35 16c-1 8-11 7-11 15m0 7v1',
  assist:'M5 24 15 34 41 9M7 38h32',swap:'M6 15h35l-8-8m8 26H6l8 8',
  sound:'M5 18h9L25 8v32L14 30H5ZM32 16q8 8 0 16m6-22q12 14 0 28',
  eco:'M9 35Q2 10 40 7q1 32-27 30M7 42l22-24',
  star:'M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2Z',
  check:'M8 24l11 11L40 12',arrow:'M8 24h31L27 12m12 12L27 36'
}
export const labels:Record<string,string>={look:'轉頭看',call:'叫',give:'給',pin:'撲',brace:'壓尾巴',block:'擋住',dodge:'往後跳',walk:'走向目標',dig:'挖',stand:'站直',hill:'上土堆',sky:'空中警報',snake:'地面警報',hole:'鑽洞',pounce:'撲',carry:'叼',hop:'蹦',pause:'暫停',play:'繼續',home:'回主頁',next:'下一關',help:'重看示範',assist:'幫忙',swap:'左右手互換',sound:'聲音',eco:'省電',head:'家人',star:'星星'}
export const icons:Record<string,string>={}
for(const key in art)icons[key]='<svg aria-hidden="true" viewBox="0 0 48 48" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="'+(key==='hand'?'#fff4cc':key==='star'||key==='play'||key==='next'?'currentColor':'none')+'"><path d="'+art[key]+'"/></svg>'
