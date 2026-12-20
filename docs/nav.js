/* Page links, back button, titles, transitions (2026-12-19)
   Every page gets its own address (?p=…), so the browser's back button steps through
   the pages a visitor actually saw, a page can be bookmarked, and WeChat's own share
   menu sends the page you are on. Addresses match the poster QR links. */
(()=>{
const ROUTES=[
 // route, function, title, url parameter for the first argument
 ['home','home',''],
 ['challenge','magazine','每日挑战'],
 ['fitting','wardrobe','示例试搭'],
 ['myclothes','photoDesk','拍我的衣服'],
 ['me','ranks','我的穿搭笔记'],
 ['look','heiyongLook','黑勇心选','id'],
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
const KEEP=['p','k','n','q','c','id']
let depth=0,restoring=false
const orig={}
function href(route,arg,val){
 const u=new URL(location.href);KEEP.concat('play').forEach(x=>u.searchParams.delete(x))
 if(route!=='home'){u.searchParams.set('p',route);if(arg&&val!==undefined&&val!==null&&val!=='')u.searchParams.set(arg,String(val).slice(0,24))}
 return u.pathname+u.search+u.hash
}
/* per-page search and share metadata */
const ORIGIN='https://heiyongstyle.com/'
const TAIL='依据黑勇已发布的视频整理 · 非官方演示'
const DESC={
 challenge:'黑勇出题，你来接招：每天六道穿搭题，从面料到配色，练出眼力。',
 fitting:'示例试搭：用本站的单品按场合搭一身，看黑勇式的搭配点评。',
 myclothes:'拍我的衣服：拍一件自己的衣服，按场合看它怎么搭。',
 me:'我的穿搭笔记：收藏的整身和单品、面料课进度、我的四季色彩。',
 picks:'黑勇心选：黑勇穿过或讲过的搭配，每一身都附抖音原片和讲解时间。',
 about:'关于黑勇：私人造型师，「黑勇脱口秀」主讲。他讲过的主题地图和故事时间线。',
 topic:'搜黑勇讲过的：在 687 段视频里搜单品、面料、品牌和场合，每一条都带时间点。',
 weather:'今天穿什么：按你所在城市的天气，看黑勇的穿衣建议。',
 fabric:'黑勇面料课：八节课，从羊绒、羊毛到亚麻和桑蚕丝，每一句都附原片和时间点。',
 weekly:'每周一件：每周讲透一件单品，附黑勇的原片、搭配和面料。'
}
const HOME={title:BASE,desc:(document.querySelector('meta[name="description"]')||{}).content||''}
function tag(sel,make){let el=document.head.querySelector(sel);if(!el){el=make();document.head.append(el)}return el}
function setMeta(attr,key,val){tag(`meta[${attr}="${key}"]`,()=>{const m=document.createElement('meta');m.setAttribute(attr,key);return m}).setAttribute('content',val)}
function canonicalFor(route,a){
 const m=document.getElementById('main'),q=new URLSearchParams()
 if(route==='home')return ORIGIN
 q.set('p',route)
 if(route==='look'&&a)q.set('id',a)
 if(route==='fabric'){const k=m&&m.querySelector('#fbPage')?.dataset.k,keys=window.heiyongFabricKeys?.()||[];const n=keys.indexOf(k);q.set('n',n<0?(+a||0):n)}
 else if(route==='weekly'){const k=m&&m.querySelector('#wkPage')?.dataset.k;q.set('k',k??(+a||0))}
 else if(route==='weather'&&a&&typeof a==='string')q.set('c',a)
 else if(route==='topic'&&a)q.set('q',String(a).slice(0,24))
 return ORIGIN+'?'+q.toString()
}
function meta(route,t,a){
 let title,desc
 const h1=((document.querySelector('#main h1')||{}).textContent||'').replace(/\s+/g,' ').trim()
 const lead=((document.querySelector('#fbPage .fbHead p, #wkPage .wkIntro')||{}).textContent||'').replace(/\s+/g,' ').trim()
 if(!route||route==='home'){title=HOME.title;desc=HOME.desc}
 else{
  title=(route==='fabric'||route==='weekly')&&h1?`${h1} · ${t}`:(route==='topic'&&a?`「${String(a).slice(0,16)}」· ${t}`:t)
  if(route==='look')title=(document.querySelector('.trSolo h3')?.textContent||'穿搭精选')+' · 黑勇心选'
  title+=' · HEI YONG STYLE'
  desc=((route==='fabric'||route==='weekly')&&lead?lead+' ':'')+(route==='look'?document.querySelector('.trSolo .pkBody p')?.textContent:DESC[route]||'')+' '+TAIL
 }
 desc=desc.slice(0,160)
 const url=canonicalFor(route||'home',a)
 document.title=title
 setMeta('name','description',desc)
 setMeta('property','og:title',title);setMeta('property','og:description',desc);setMeta('property','og:url',url)
 setMeta('name','twitter:title',title);setMeta('name','twitter:description',desc)
 tag('link[rel="canonical"]',()=>{const l=document.createElement('link');l.rel='canonical';return l}).href=url
}
function title(t,route,a){meta(route,t,a)}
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
     const st={hyP:route,fn,a:a.slice(0,3).map(x=>typeof x==='object'?null:x)}
     const same=to===now||(route==='topic'&&history.state&&history.state.hyP==='topic')
     history[same?'replaceState':'pushState'](st,'',to)
    }catch(e){}
    title(t,route,a[0])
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
 try{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.getElementById('mnIndex')?.remove();document.documentElement.classList.remove('mnOpen');quiet(()=>f(...(s.a||[])));const r=ROUTES.find(x=>x[1]===s.fn);title(r&&r[2],r&&r[0],(s.a||[])[0])}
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
