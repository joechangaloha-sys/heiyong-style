/* Page links, back button, titles, transitions (2026-12-19)
   Every page gets its own address (?p=…), so the browser's back button steps through
   the pages a visitor actually saw, a page can be bookmarked, and WeChat's own share
   menu sends the page you are on. Addresses match the poster QR links. */
(()=>{
const ROUTES=[
 // route, function, title, url parameter for the first argument
 ['home','home',''],
 ['challenge','magazine','每日挑战'],
 ['fitting','wardrobe','试衣间'],
 ['myclothes','photoDesk','拍我的衣服'],
 ['me','ranks','我的穿搭笔记'],
 ['picks','heiyongPicks','黑勇心选'],
 ['fabric','heiyongFabric','面料课','n'],
 ['weekly','heiyongWeekly','每周一件','k'],
 ['about','heiyongAbout','关于黑勇'],
 ['topic','heiyongSearch','搜黑勇讲过的','q'],
 ['weather','heiyongWeatherCity','今天穿什么','c'],
 ['weather','heiyongWeather','今天穿什么']
]
const SITE='HEI YONG STYLE · 黑勇私人造型师'
const BASE=document.title||SITE
const KEEP=['p','k','n','q','c']
let depth=0,restoring=false
const orig={}
function href(route,arg,val){
 const u=new URL(location.href);KEEP.concat('play').forEach(x=>u.searchParams.delete(x))
 if(route!=='home'){u.searchParams.set('p',route);if(arg&&val!==undefined&&val!==null&&val!=='')u.searchParams.set(arg,String(val).slice(0,24))}
 return u.pathname+u.search+u.hash
}
function title(t){document.title=t?t+' · HEI YONG STYLE':BASE}
function quiet(f){ // stop index.html's own tab history while we record ours
 const had=typeof returning!=='undefined';let prev
 if(had){prev=returning;returning=true}
 try{return f()}finally{if(had)returning=prev}
}
function wrap([route,fn,t,arg]){
 const o=window[fn];if(typeof o!=='function'||o.__hy)return
 orig[fn]=o
 const w=function(...a){
  depth++
  try{return quiet(()=>o.apply(this,a))}
  finally{
   depth--
   if(depth===0&&!restoring){
    try{
     const to=href(route,arg,a[0]),now=location.pathname+location.search+location.hash
     const st={hyP:route,fn,a:a.slice(0,2).map(x=>typeof x==='object'?null:x)}
     const same=to===now||(route==='topic'&&history.state&&history.state.hyP==='topic')
     history[same?'replaceState':'pushState'](st,'',to)
    }catch(e){}
    title(t)
   }
  }
 }
 w.__hy=true;window[fn]=w
}
function wrapAll(){ROUTES.forEach(wrap)}
wrapAll()
// late-loading layers: wrap again shortly after load
window.addEventListener('load',()=>setTimeout(wrapAll,50))
window.addEventListener('popstate',e=>{
 const s=e.state;if(!s||!s.hyP)return
 const f=orig[s.fn]||window[s.fn];if(typeof f!=='function')return
 restoring=true
 try{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.getElementById('mnIndex')?.remove();document.documentElement.classList.remove('mnOpen');quiet(()=>f(...(s.a||[])));const r=ROUTES.find(x=>x[1]===s.fn);title(r&&r[2])}
 catch(err){console.warn(err)}finally{restoring=false}
})
// pages poster.js does not open from a link
try{
 const u=new URLSearchParams(location.search),p=u.get('p')
 const more={challenge:'magazine',fitting:'wardrobe',myclothes:'photoDesk',me:'ranks'}[p]
 if(more)setTimeout(()=>window[more]?.(),80)
}catch(e){}
// a soft entrance whenever the page changes
const main=document.getElementById('main')
if(main&&!matchMedia('(prefers-reduced-motion: reduce)').matches)new MutationObserver(()=>{main.classList.remove('hyIn');void main.offsetWidth;main.classList.add('hyIn')}).observe(main,{childList:true})
// "/" opens search on a keyboard
document.addEventListener('keydown',e=>{
 if(e.key!=='/'||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.target.closest('input,textarea,[contenteditable]')||document.querySelector('dialog[open]'))return
 e.preventDefault();document.getElementById('mnIndex')?.remove();document.documentElement.classList.remove('mnOpen');window.heiyongSearch?.()
})
})()
