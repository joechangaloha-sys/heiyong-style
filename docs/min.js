/* Minimal layer (2026-12-18)
   One quiet header (wordmark · search · 目录), one full-screen index that lists every feature,
   one-line footer, no phone dock. Every feature stays; only the chrome goes.
   ?classic=1 turns it off on this device, ?classic=0 turns it back on. */
(()=>{
const KEY='hy-classic'
try{const q=new URLSearchParams(location.search).get('classic');if(q==='1')localStorage.setItem(KEY,'1');if(q==='0')localStorage.removeItem(KEY)}catch(e){}
let off=false;try{off=localStorage.getItem(KEY)==='1'}catch(e){}
if(off)return
document.documentElement.classList.add('mn')
const $=(q,r=document)=>r.querySelector(q)
const call=f=>{const fn=window[f[0]];if(typeof fn==='function')fn(...f.slice(1))}
const INDEX=[
 ['造型','STYLE',[
  ['问黑勇','说一个场合，配今天的一身',['home'],'coach-240ec35d.webp'],
  ['今天穿什么','按你所在城市的天气',['heiyongWeather'],'look-0.webp'],
  ['拍我的衣服','拍照搭配，或用示例单品试搭',['photoDesk'],'img-f69e1b3d9f2e.webp'],
  ['四季色彩','一张自拍，找出最衬你的颜色',['seasonTest'],'f5a72ce699daa8bc.jpg'],
  ['每日挑战','黑勇出题，你来接招',['magazine'],'815cad38663dbc99.jpg']]],
 ['阅读','READ',[
  ['黑勇心选','他穿过或讲过的搭配',['heiyongPicks'],'host.jpg'],
  ['每周一件','每周讲透一件单品',['heiyongWeekly'],'2e8607af1bd6be92.jpg'],
  ['面料课','八节课，从羊绒到亚麻',['heiyongFabric'],'fabric-cashmere.webp'],
  ['最新视频','按时间排列的原片',['heiyongClips'],'host-cover.webp'],
  ['搜黑勇讲过的','687 段视频，一搜就到',['heiyongSearch'],'img-af7fb8d5b2d3.webp'],
  ['关于黑勇','他是谁，讲过什么',['heiyongAbout'],'img-6ed566a7b240.jpg']]],
 ['我的','MINE',[
  ['我的穿搭笔记','收藏、积分、我的颜色',['ranks'],'5d4cbb2059b44bb0.jpg'],
  ['关注黑勇','抖音 · 微信视频号 · 小红书',['showChannels'],'e9897c2f4b684fff.jpg']]]
]
const FLAT=INDEX.flatMap(g=>g[2])
const ICON_SEARCH='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="1.4"/></svg>'
function bar(){return `<div class="mnBar"><button class="hyOpen" onclick="HY.open(0)">穿搭手记</button><button class="mnSearch" aria-label="搜黑勇讲过的" onclick="heiyongSearch()">${ICON_SEARCH}</button><button class="mnMenu" aria-label="打开目录" aria-haspopup="dialog" onclick="heiyongIndex()"><span>目录</span><i></i></button></div>`}
const groups={'穿搭课':['每周一件','面料课','每日挑战'],'视频库':['最新视频','搜黑勇讲过的']}
const item=name=>FLAT.find(x=>x[0]===name)
const row=name=>`<button data-go="${name}">${name}<span aria-hidden="true">→</span></button>`
const hero=(name,img,sub)=>`<button data-go="${name}"><img alt="" src="${img}"><span>${name}<small>${sub}</small></span><i aria-hidden="true">→</i></button>`
window.heiyongIndex=()=>{
 if($('#mnIndex'))return
 const d=document.createElement('dialog')
 d.id='mnIndex';d.setAttribute('aria-label','目录')
 d.innerHTML=`<div class="salon">
 <div class="mnTop"><button class="mnWord" data-go="问黑勇">HEI <i>YONG</i></button><button autofocus class="mnClose" aria-label="关闭目录">关闭　×</button></div>
 <form role="search">${ICON_SEARCH}<input type="search" aria-label="搜索功能或视频" enterkeyhint="search" placeholder="搜索功能或视频，试试「羊绒」"></form>
 <div class="mnStart">
 <div class="mnPhotos">${hero('问黑勇','portrait-ai.jpg','告诉我去哪儿，帮你配一身')}${hero('拍我的衣服','look-0.webp','拍一件，看看怎么搭')}</div>
 <nav>${['黑勇心选','穿搭课','视频库','我的穿搭笔记'].map(row).join('')}</nav></div>
 <div class="mnSub" hidden><button class="mnBack">←　返回目录</button><nav></nav><button class="mnVideo" hidden></button></div>
 <div class="mnBase"><button data-go="关于黑勇">关于黑勇</button><button data-go="关注黑勇">关注黑勇</button><a href="mailto:contact@heiyongstyle.com">意见反馈</a></div>
 <div class="mnFine">非官方演示 · 内容整理自黑勇已发布的视频</div></div>`
 const input=$('input',d),start=$('.mnStart',d),sub=$('.mnSub',d),vid=$('.mnVideo',d)
 function close(){d.close();d.remove();document.documentElement.classList.remove('mnOpen')}
 function show(names,q=''){
  start.hidden=!!names;sub.hidden=!names;vid.hidden=!q
  $('nav',sub).innerHTML=(names||[]).map(row).join('')
  vid.textContent=q?'在视频里搜「'+q+'」 →':''
  d.scrollTop=0
 }
 let prev
 function back(){input.value='';show(null);(prev||input).focus();prev=null}
 function open(name){
  if(Object.hasOwn(groups,name)){
   prev=$('.mnStart [data-go="'+name+'"]',d);input.value='';show(groups[name]);$('nav button',sub).focus();return
  }
  const fn=item(name)?.[2]||['heiyongSearch',input.value.trim()]
  close();call(fn)
  if(name==='问黑勇')$('#main .consult input[name=topic]')?.focus()
 }
 d.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.dataset.go)open(b.dataset.go)
  else if(b===vid)open('')
  else if(b.matches('.mnBack'))back()
  else if(b.matches('.mnClose'))close()
 }
 d.oncancel=e=>{e.preventDefault();sub.hidden?close():back()}
 input.oninput=()=>{
  const q=input.value.trim();prev=null
  const matches=FLAT.filter(([n,s])=>(n+s).toLowerCase().includes(q.toLowerCase())).map(x=>x[0])
  show(q?[...Object.keys(groups).filter(k=>k.includes(q)),...matches]:null,q)
 }
 $('form',d).onsubmit=e=>{e.preventDefault();const q=input.value.trim();if(q)open(q)}
 document.body.append(d);document.documentElement.classList.add('mnOpen');d.showModal()
}
function fit(){
 document.querySelectorAll('header, .liveHead').forEach(h=>{if(!$('.mnBar',h))h.insertAdjacentHTML('beforeend',bar())})
 const f=$('footer.siteEnd')
 if(f&&!$('.mnFoot',f))f.insertAdjacentHTML('beforeend','<div class="mnFoot"><span>HEI YONG　·　非官方演示</span><span><button onclick="heiyongAbout()">关于黑勇</button><button onclick="showChannels()">关注黑勇 ↗</button><button onclick="heiyongIndex()">目录</button></span></div>')
 const c=$('#main .consult')
 if(c&&!$('.mnMore',c)){const fine=[...c.children].find(x=>x.tagName==='SMALL')||null;const a=document.createElement('button');a.className='mnMore';a.innerHTML='打开目录 <i>→</i>';a.onclick=()=>heiyongIndex();fine?c.insertBefore(a,fine):c.append(a)}
}
/* add to home screen: a one-time hint from the second visit (not inside WeChat or once installed) */
let deferred=null
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e})
function installHint(){
 try{
  if(sessionStorage.getItem('hy-seen'))return;sessionStorage.setItem('hy-seen','1')
  const v=(+localStorage.getItem('hy-visits')||0)+1;localStorage.setItem('hy-visits',v)
  if(v<2||localStorage.getItem('hy-a2hs'))return
  const ua=navigator.userAgent,standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone
  if(standalone||/MicroMessenger/i.test(ua))return
  const ios=/iPhone|iPad|iPod/.test(ua)&&/Safari/.test(ua)&&!/CriOS|FxiOS/.test(ua),phone=matchMedia('(max-width:760px)').matches
  setTimeout(()=>{
   if(!ios&&!deferred)return
   if(!phone&&ios)return
   const t=document.createElement('div');t.className='mnA2hs';t.setAttribute('role','status')
   t.innerHTML=`<p><b>把黑勇放到主屏幕</b><span>${ios?'点底部的 分享 <i aria-hidden="true">⇪</i>，再选「添加到主屏幕」。':'像 App 一样，一点就开。'}</span></p>${ios?'':'<button class="mnA2hsGo">添加</button>'}<button class="mnA2hsX" aria-label="不用了">✕</button>`
   document.body.append(t);localStorage.setItem('hy-a2hs','1');requestAnimationFrame(()=>t.classList.add('on'))
   const done=()=>{localStorage.setItem('hy-a2hs','1');t.classList.remove('on');setTimeout(()=>t.remove(),400)}
   $('.mnA2hsX',t).onclick=done
   const go=$('.mnA2hsGo',t);if(go)go.onclick=async()=>{try{deferred.prompt();await deferred.userChoice}catch(e){}done()}
   setTimeout(()=>{if(t.isConnected)t.classList.remove('on')},14000)
  },9000)
 }catch(e){}
}
installHint()
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{fit()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
document.addEventListener('DOMContentLoaded',fit);try{fit()}catch(e){console.warn(e)}
})()
