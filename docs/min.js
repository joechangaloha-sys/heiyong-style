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
  ['问黑勇','说一个场合，配今天的一身',['home']],
  ['今天穿什么','按你所在城市的天气',['heiyongWeather']],
  ['试衣间','用本站的单品搭一身',['wardrobe']],
  ['拍我的衣服','用你自己的衣服搭',['photoDesk']],
  ['四季色彩','一张自拍，找出最衬你的颜色',['seasonTest']],
  ['每日挑战','黑勇出题，你来接招',['magazine']]]],
 ['阅读','READ',[
  ['黑勇心选','他真穿过、真讲过的搭配',['heiyongPicks']],
  ['每周一件','每周讲透一件单品',['heiyongWeekly']],
  ['面料课','八节课，从羊绒到亚麻',['heiyongFabric']],
  ['最新视频','按时间排列的原片',['heiyongClips']],
  ['搜黑勇讲过的','687 段视频，一搜就到',['heiyongSearch']],
  ['关于黑勇','他是谁，讲过什么',['heiyongAbout']]]],
 ['我的','MINE',[
  ['我的穿搭笔记','收藏、积分、我的颜色',['ranks']],
  ['关注黑勇','抖音 · 微信视频号 · 小红书',['showChannels']]]]
]
const FLAT=INDEX.flatMap(g=>g[2])
const ICON_SEARCH='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="1.4"/></svg>'
function bar(){return `<div class="mnBar"><button class="mnSearch" aria-label="搜黑勇讲过的" onclick="heiyongSearch()">${ICON_SEARCH}</button><button class="mnMenu" aria-label="打开目录" aria-haspopup="dialog" onclick="heiyongIndex()"><span>目录</span><i></i></button></div>`}
let n=0
window.heiyongIndex=()=>{
 if($('#mnIndex'))return
 n=0
 const d=document.createElement('div');d.id='mnIndex';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','目录')
 d.innerHTML=`<div class="mnTop"><button class="mnWord" data-i="0">HEI <i>YONG</i></button><button class="mnClose" aria-label="关闭目录">关闭</button></div>
 <div class="mnCols">${INDEX.map(([zh,en,list])=>`<section><h3>${en}<span>${zh}</span></h3><ol>${list.map(([t,s])=>{const i=FLAT.findIndex(x=>x[0]===t);return `<li><button data-i="${i}"><em>${String(i+1).padStart(2,'0')}</em><b>${t}</b><small>${s}</small></button></li>`}).join('')}</ol></section>`).join('')}</div>
 <div class="mnFine">黑勇 · 私人造型师　/　内容整理自黑勇已发布的视频　/　非官方演示　/　<a href="mailto:contact@heiyongstyle.com">意见反馈</a></div>`
 document.body.append(d);document.documentElement.classList.add('mnOpen')
 const close=()=>{d.classList.add('mnBye');document.documentElement.classList.remove('mnOpen');setTimeout(()=>d.remove(),260)}
 d.onclick=e=>{const b=e.target.closest('[data-i]');if(b){close();setTimeout(()=>call(FLAT[+b.dataset.i][2]),40);return}if(e.target.closest('.mnClose'))close()}
 d.onkeydown=e=>{if(e.key==='Escape')close()}
 requestAnimationFrame(()=>{d.classList.add('mnIn');$('.mnClose',d).focus()})
}
function fit(){
 document.querySelectorAll('header, .liveHead').forEach(h=>{if(!$('.mnBar',h))h.insertAdjacentHTML('beforeend',bar())})
 const f=$('footer.siteEnd')
 if(f&&!$('.mnFoot',f))f.insertAdjacentHTML('beforeend','<div class="mnFoot"><span>HEI YONG　·　非官方演示</span><span><button onclick="heiyongAbout()">关于</button><button onclick="showChannels()">关注 ↗</button><button onclick="heiyongIndex()">目录</button></span></div>')
 const c=$('#main .consult')
 if(c&&!$('.mnMore',c)){const fine=[...c.children].find(x=>x.tagName==='SMALL')||null;const a=document.createElement('button');a.className='mnMore';a.innerHTML='全部 14 项 · 打开目录 <i>→</i>';a.onclick=()=>heiyongIndex();fine?c.insertBefore(a,fine):c.append(a)}
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{fit()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
document.addEventListener('DOMContentLoaded',fit);try{fit()}catch(e){console.warn(e)}
})()
