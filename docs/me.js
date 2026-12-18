/* 我的 · tidy the profile page (2026-12-18)
   Each feature adds its own button to 我的. Left alone they stack into one long column of
   identical buttons. This sorts them into two short groups (your things / his content)
   and moves settings and feedback to a quiet line at the bottom. */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const GROUPS=[
 ['mine','我收藏的和学过的',['.pkProfile','[onclick^="savedOnly"]','.fbProfile','[onclick^="questionBox"]']],
 ['his','黑勇的内容',['.wxProfile','.wkProfile','.srProfile','.bookLink','.abProfile','[onclick^="showChannels"]']],
 ['quiet','',['[onclick^="flipPalette"]','a.feedback']]
]
function tidy(){
 const sec=$('#main .profile section');if(!sec)return
 let g=$('.meGroups',sec)
 if(!g){
  g=document.createElement('div');g.className='meGroups'
  g.innerHTML=GROUPS.map(([k,h])=>(h?`<h3 class="meH">${h}</h3>`:'')+`<div class="${k==='quiet'?'meQuiet':'meGrid'}" data-g="${k}"></div>`).join('')
  const box=$('.box',sec);box?box.after(g):sec.append(g)
 }
 for(const [k,,sels] of GROUPS){const dest=$(`[data-g="${k}"]`,g);for(const s of sels)sec.querySelectorAll(s).forEach(b=>{if(b.parentNode!==dest)dest.append(b)})}
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{tidy()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
try{tidy()}catch(e){console.warn(e)}
})()
