/** Rounded pictograms on a shared 48-unit grid. */
const paths:Record<string,string>={
  bang:'M4 12Q17 9 19 20l3 6m7-8a7 7 0 1 1-10 10 7 7 0 0 1 10-10ZM6 34q17 9 35 0M11 41q12 5 25 0M36 10l-4 5m10 5-5 2M24 5v6',
  guard:'M5 38V24Q5 6 24 6t19 18v14ZM13 29v-4a4 4 0 1 1 8 0v4m6 0v-4a4 4 0 1 1 8 0v4',
  fly:'M24 41V18m-4-8 4 8 5-8M23 27C-3 26 3 2 12 9q7 4 11 18ZM25 27Q31 5 39 9C47 17 37 27 25 27ZM21 29Q4 27 9 38Q15 41 21 29ZM27 29Q43 27 39 38Q32 41 27 29Z',
  floors:'M4 41h40L34 26l-4-15-6-5-6 5-4 15ZM16 21h16M10 32h28',
  heat:'M20 28V9a5 5 0 0 1 10 0v19a9 9 0 1 1-10 0ZM25 17v18M35 10h5m-5 7h3m-3 7h5',
  dig:'M6 7q1 23 15 23l-7-10 6-3ZM42 7q-1 23-15 23l7-10-6-3ZM4 40l9-6 6 6 8-5 7 5 9-6M24 7v6',
  star:'M24 3l6 13 15 2-11 10 3 16-13-8-13 8 3-16L3 18l15-2Z',
  move:'M24 42V7m-13 13L24 7l13 13M12 31l-5 5m29-5 5 5',
  scoop:'M7 35q2-10 9-11 7-6 13 0 8 1 12 11Q25 41 7 35ZM24 6v12m-6-6 6 6 6-6M16 31h1m12-2h1',
  stick:'M6 33h36M10 41h28M17 26a8 7 0 1 0 14 0 8 7 0 1 0-14 0ZM24 3v12m-6-6 6 6 6-6M5 15l5 6m33-6-5 6',
  pause:'M16 12v24M32 12v24',
  yes:'M9 25l10 10L40 12',no:'M12 12l24 24m0-24L12 36',
  back:'M5 24 24 7l19 17M11 20v20h9V28h8v12h9V20',
  portal:'M19 7H7v34h12M41 24H15m10-10L15 24l10 10',
  restart:'M10 19a15 15 0 1 1 1 14M9 7v13h13',
  swap:'M6 16h35l-8-8m9 24H7l8 8',
  assist:'M8 26 18 36 40 12M6 10v10M1 15h10',
  volume:'M7 19h8l10-9v28l-10-9H7Zm25-2q7 7 0 14m5-20q13 13 0 26',
  mute:'M7 19h8l10-9v28l-10-9H7Zm25 0 10 10m0-10L32 29',
  help:'M14 16a10 9 0 1 1 16 7q-6 4-6 8m0 8v1',
  arrow:'M6 31 24 12l18 19-18-6Z',
  hand:'M17 25V7a4 4 0 0 1 8 0v14-4a3.5 3.5 0 0 1 7 0v5-2a3.5 3.5 0 0 1 7 0v4q6-1 5 6l-2 8-4 6H19L6 28q-2-5 3-5l8 6Z'
}
export function icon(name:string) {
  const fill=name==='hand'||name==='arrow'?'currentColor':'none'
  return '<svg viewBox="0 0 48 48" aria-hidden="true" fill="'+fill+
    '" stroke="'+(name==='hand'?'#62391e':'currentColor')+
    '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+
    paths[name]+'"/></svg>'
}
