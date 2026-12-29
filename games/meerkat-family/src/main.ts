const q=new URLSearchParams(location.search)
const LAB=import.meta.env.DEV||import.meta.env.MODE==='lab'
if(LAB&&q.has('view')){
  document.getElementById('title')!.hidden=document.getElementById('sky')!.hidden=true
  document.getElementById('c')!.style.opacity='1'
  import('./viewer').then(m=>m.viewer(q))
}else{
  import('./start').then(m=>m.start()).catch(error=>{
    console.error(error)
    const b=document.getElementById('play')!
    b.dataset.retry='1';b.classList.remove('wait');b.textContent='↻';b.setAttribute('aria-label','再試一次')
  })
}
