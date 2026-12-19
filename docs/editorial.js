if(new URLSearchParams(location.search).get('original')!=='1'){
 document.documentElement.classList.add('editorial')
 const decorate=()=>{
  const v=document.querySelector('#main .welcomeFilm')
  if(!v||v.dataset.editorial)return
  v.dataset.editorial='1'
  v.addEventListener('ended',()=>v.classList.add('finished'))
  v.addEventListener('playing',()=>v.classList.remove('finished'))
  const c=document.querySelector('#main .consult')
  if(c){
   const p=c.querySelector(':scope > p')
   if(p)p.textContent='说说你要去哪儿，或想穿哪一件。'
   const note=c.querySelector(':scope > small')
   if(note)note.append(' · AI 生成肖像')
  }
 }
 new MutationObserver(decorate).observe(document.body,{subtree:true,childList:true})
 decorate()
}
