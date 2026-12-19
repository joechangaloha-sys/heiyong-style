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
  ['试衣间','用本站的单品搭一身',['wardrobe'],'studio-0fe09e9e.webp'],
  ['拍我的衣服','用你自己的衣服搭',['photoDesk'],'img-f69e1b3d9f2e.webp'],
  ['四季色彩','一张自拍，找出最衬你的颜色',['seasonTest'],'f5a72ce699daa8bc.jpg'],
  ['每日挑战','黑勇出题，你来接招',['magazine'],'815cad38663dbc99.jpg']]],
 ['阅读','READ',[
  ['黑勇心选','他真穿过、真讲过的搭配',['heiyongPicks'],'look-3.webp'],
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
let n=0
window.heiyongIndex=()=>{
 if($('#mnIndex'))return
 n=0
 const d=document.createElement('div');d.id='mnIndex';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','目录')
 d.innerHTML=`<div class="mnTop"><button class="mnWord" data-i="0">HEI <i>YONG</i></button><button class="mnClose" aria-label="关闭目录">关闭</button></div>
 <form class="mnFind" role="search"><input type="search" enterkeyhint="search" aria-label="找功能，或搜黑勇讲过的" placeholder="找功能，或搜黑勇讲过的：羊绒、婚礼、The Row…"><button type="button" class="mnVideo" hidden></button></form>
 <div class="mnCols">${INDEX.map(([zh,en,list])=>`<section><h3>${en}<span>${zh}</span></h3><ol>${list.map(([t,s])=>{const i=FLAT.findIndex(x=>x[0]===t);return `<li><button data-i="${i}" data-img="${FLAT[i][3]||''}"><em>${String(i+1).padStart(2,'0')}</em><b>${t}</b><small>${s}</small></button></li>`}).join('')}</ol></section>`).join('')}</div>
 <img class="mnCursor" alt="" aria-hidden="true"><div class="mnFine">黑勇 · 私人造型师　/　内容整理自黑勇已发布的视频　/　非官方演示　/　<a href="mailto:contact@heiyongstyle.com">意见反馈</a></div>`
 document.body.append(d);document.documentElement.classList.add('mnOpen')
 const close=()=>{d.classList.add('mnBye');document.documentElement.classList.remove('mnOpen');setTimeout(()=>d.remove(),260)}
 d.onclick=e=>{const b=e.target.closest('[data-i]');if(b){close();setTimeout(()=>call(FLAT[+b.dataset.i][2]),40);return}if(e.target.closest('.mnClose'))close()}
 d.onkeydown=e=>{if(e.key==='Escape')close()}
 const cur=$('.mnCursor',d)
 if(matchMedia('(hover:hover) and (min-width:900px)').matches){
  d.addEventListener('pointermove',e=>{const b=e.target.closest('li [data-img]');if(!b||!b.dataset.img){cur.classList.remove('on');return}
   if(cur.dataset.src!==b.dataset.img){cur.dataset.src=b.dataset.img;cur.src=b.dataset.img}
   cur.classList.add('on');cur.style.transform=`translate(${e.clientX+28}px,${e.clientY-120}px)`})
  d.addEventListener('pointerleave',()=>cur.classList.remove('on'))
 }
 const inp=$('.mnFind input',d),vid=$('.mnVideo',d)
 const filter=()=>{const q=inp.value.trim().toLowerCase()
  d.querySelectorAll('.mnCols li').forEach(li=>{li.hidden=!!q&&!li.textContent.toLowerCase().includes(q)})
  d.querySelectorAll('.mnCols section').forEach(sec=>{sec.hidden=!!q&&!sec.querySelector('li:not([hidden])')})
  vid.hidden=!q;if(q)vid.innerHTML=`在 687 段视频里搜「${q.replace(/[<>&"]/g,'')}」<i>→</i>`}
 inp.addEventListener('input',filter)
 const searchVideos=()=>{const q=inp.value.trim();close();setTimeout(()=>window.heiyongSearch?.(q),40)}
 vid.onclick=searchVideos
 $('.mnFind',d).onsubmit=e=>{e.preventDefault();const q=inp.value.trim();if(!q)return
  const hit=FLAT.findIndex(x=>x[0]===q);if(hit>=0){close();setTimeout(()=>call(FLAT[hit][2]),40)}else searchVideos()}
 requestAnimationFrame(()=>{d.classList.add('mnIn');if(matchMedia('(hover:hover) and (min-width:900px)').matches)inp.focus();else $('.mnClose',d).focus()})
}
function fit(){
 document.querySelectorAll('header, .liveHead').forEach(h=>{if(!$('.mnBar',h))h.insertAdjacentHTML('beforeend',bar())})
 const f=$('footer.siteEnd')
 if(f&&!$('.mnFoot',f))f.insertAdjacentHTML('beforeend','<div class="mnFoot"><span>HEI YONG　·　非官方演示</span><span><button onclick="heiyongAbout()">关于</button><button onclick="showChannels()">关注 ↗</button><button onclick="heiyongIndex()">目录</button></span></div>')
 const c=$('#main .consult')
 if(c&&!$('.mnMore',c)){const fine=[...c.children].find(x=>x.tagName==='SMALL')||null;const a=document.createElement('button');a.className='mnMore';a.innerHTML='全部 14 项 · 打开目录 <i>→</i>';a.onclick=()=>heiyongIndex();fine?c.insertBefore(a,fine):c.append(a)}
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
