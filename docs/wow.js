/* WOW layer for heiyongstyle.com.
   Runs after the main inline script and wraps a few of its global functions
   (shiftStory, resolvePoll, put, setLamp, ranks). Everything here is additive:
   if this file fails to load, the site works exactly as before. */
(()=>{
'use strict'
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches
const html=document.documentElement
if(!RM)html.classList.add('wow')
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)]
const wechat=/MicroMessenger/i.test(navigator.userAgent)
const store={
 get(k,d){try{return JSON.parse(localStorage.getItem('hy-wow-'+k))??d}catch{return d}},
 set(k,v){try{localStorage.setItem('hy-wow-'+k,JSON.stringify(v))}catch{}}
}
const safe=f=>function(){try{return f.apply(this,arguments)}catch(e){console.warn('wow',e)}}

function toast(inner,ms=2800){
 $$('.wowToast').forEach(t=>t.remove())
 const t=document.createElement('div');t.className='wowToast';t.setAttribute('role','status');t.innerHTML=inner
 document.body.append(t);requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add('on')))
 setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),400)},ms)
 return t
}
function confetti(){
 if(RM)return
 const box=document.createElement('div');box.className='wowConfetti';box.setAttribute('aria-hidden','true')
 const tones=['#7a2e22','#c6613f','#b18058','#e9c9a5','#91acc4','#1c1a18']
 for(let i=0;i<46;i++){
  const p=document.createElement('i')
  p.style.left=Math.random()*100+'%';p.style.background=tones[i%tones.length]
  p.style.setProperty('--dx',(Math.random()*160-80)+'px');p.style.setProperty('--r',(Math.random()*720-360)+'deg')
  p.style.animationDelay=Math.random()*.35+'s';p.style.animationDuration=1.5+Math.random()*.9+'s'
  box.append(p)
 }
 document.body.append(box);setTimeout(()=>box.remove(),2900)
}

/* ---------- 1. Hero: cross-fade, Ken Burns, gentle auto-advance ---------- */
const baseShift=window.shiftStory
if(baseShift)window.shiftStory=function(step){
 const box=$('.featureImage'),old=box&&$('.coverShot',box)
 const ghost=!RM&&old?old.cloneNode():null
 const r=baseShift.apply(this,arguments)
 if(ghost){
  ghost.classList.add('wowGhost');ghost.removeAttribute('fetchpriority');ghost.alt=''
  const fresh=$('.coverShot',box);fresh&&fresh.after(ghost)
  requestAnimationFrame(()=>requestAnimationFrame(()=>ghost.classList.add('out')))
  setTimeout(()=>ghost.remove(),950)
 }
 holdAuto(9000)
 return r
}
let autoHold=0
function holdAuto(ms){autoHold=Date.now()+ms}
if(!RM)setInterval(safe(()=>{
 const cover=$('#main .styleCover')
 if(!cover||document.hidden||$('dialog[open]')||Date.now()<autoHold||cover.matches(':hover'))return
 const r=cover.getBoundingClientRect()
 if(r.bottom<80||r.top>innerHeight-80)return
 window.shiftStory(1)
}),7000)
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.styleCover'))holdAuto(15000)},true)

/* ---------- 2. Film headlines reveal on scroll ---------- */
const io='IntersectionObserver' in window&&!RM?new IntersectionObserver(es=>es.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('wowIn');io.unobserve(e.target)}
}),{threshold:.25}):null
function watchFilms(){
 $$('#main .reel:not(.r0) .copyLive:not([data-wow])').forEach(el=>{
  el.dataset.wow=1
  if(io)io.observe(el);else el.classList.add('wowIn')
 })
}

/* ---------- 3. Quiz: show right / wrong before the answer sheet ---------- */
const baseResolve=window.resolvePoll
if(baseResolve)window.resolvePoll=function(b){
 const opts=$$('dialog.sheet .pickLive')
 if(RM||!opts.length)return baseResolve.apply(this,arguments)
 if(opts[0].disabled)return
 let k=-1;try{k=Q[feedQuestion][3]}catch{}
 opts.forEach((o,i)=>{o.disabled=true;if(k>=0&&i===k)o.classList.add('wowRight');if(i===b&&k>=0&&b!==k)o.classList.add('wowWrong');if(k<0&&i===b)o.classList.add('wowRight')})
 const self=this,args=arguments
 setTimeout(()=>baseResolve.apply(self,args),780)
}

/* ---------- 4. Points pop, level-up toast, daily streak ---------- */
function streak(){
 try{
  const days=new Set(user().log.map(r=>r.d))
  let d=days.has(day)?day:day-1,n=0
  while(days.has(d)){n++;d--}
  return n
 }catch{return 0}
}
let last=null
const onScore=safe(()=>{
 const now={u:db.u,p:pts(user()),l:lv(user())}
 if(last&&last.u===now.u&&now.p>last.p){
  const pl=$('#player')
  if(pl&&!RM){
   pl.classList.remove('wowPop');void pl.offsetWidth;pl.classList.add('wowPop')
   const r=pl.getBoundingClientRect(),f=document.createElement('span')
   f.className='wowPlus';f.textContent='+'+(now.p-last.p)+' 分'
   f.style.left=Math.max(8,r.left+r.width/2-24)+'px';f.style.top=(r.bottom+4)+'px'
   document.body.append(f);setTimeout(()=>f.remove(),1300)
  }
  if(now.l>last.l){
   setTimeout(()=>{toast('<b>升级 · LV.0'+(now.l+1)+'</b><span>'+titles[now.l]+'</span>',3400);confetti()},500)
  }
 }
 last=now
 paintStreak()
})
function paintStreak(){
 const tools=$('header .headTools');if(!tools)return
 const n=streak()
 let chip=$('#wowStreak')
 if(n<2){chip&&chip.remove();return}
 if(!chip){chip=document.createElement('span');chip.id='wowStreak';tools.insertBefore(chip,$('#player'))}
 const txt='连续 <b>'+n+'</b> 天'
 if(chip.innerHTML!==txt){chip.innerHTML=txt;chip.title='每天来答一题，保持连胜'}
}
const player=$('#player')
if(player)new MutationObserver(onScore).observe(player,{childList:true,characterData:true,subtree:true})

/* ---------- 5. Share card (canvas poster with QR) ---------- */
let qr=null
try{const m=String(window.share).match(/data:image\/png;base64,[A-Za-z0-9+/=]+|img-[0-9a-f]{12}\.png/);if(m)qr=m[0]}catch{}
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})
function cover(x,img,dx,dy,dw,dh,focusY=.15){
 const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height
 const s=Math.max(dw/iw,dh/ih),sw=dw/s,sh=dh/s
 x.drawImage(img,(iw-sw)/2,Math.max(0,(ih-sh)*focusY),sw,sh,dx,dy,dw,dh)
}
function wrap(x,text,maxW){
 const out=[];let line=''
 for(const ch of text){if(x.measureText(line+ch).width>maxW&&line){out.push(line);line=ch}else line+=ch}
 if(line)out.push(line);return out
}
async function makeCard({source,kicker,title,sub,colors=[],chips=[],focusY}){
 const W=1080,H=1440,c=document.createElement('canvas');c.width=W;c.height=H
 const x=c.getContext('2d'),ink='#2b201b',berry='#7a2e22',qs=200
 const serif='"Songti SC","STSong","Noto Serif SC",serif',sans='"PingFang SC","Helvetica Neue",system-ui,sans-serif'
 x.fillStyle='#f8f2e8';x.fillRect(0,0,W,H)
 x.fillStyle=berry;x.font='bold 58px Georgia,serif';x.textBaseline='alphabetic';x.fillText('HEI',64,108)
 let w=x.measureText('HEI ').width;x.font='italic 58px Georgia,serif';x.fillText('YONG',64+w,108)
 w+=x.measureText('YONG ').width;x.font='italic 26px Georgia,serif';x.fillText('STYLE',64+w,108)
 x.fillStyle=ink;x.font='500 24px '+sans;x.textAlign='right';x.fillText(kicker||'今日造型',W-64,104);x.textAlign='left'
 x.fillStyle=ink;x.fillRect(64,136,W-128,2)
 const iy=170,ih=720
 try{
  const img=source instanceof HTMLCanvasElement?source:await loadImg(source)
  x.save();x.beginPath();x.rect(64,iy,W-128,ih);x.clip()
  x.fillStyle='#ede4d6';x.fillRect(64,iy,W-128,ih)
  if(source instanceof HTMLCanvasElement){
   const s=Math.min((W-128)/img.width,ih/img.height),dw=img.width*s,dh=img.height*s
   x.drawImage(img,64+(W-128-dw)/2,iy+(ih-dh)/2,dw,dh)
  }else cover(x,img,64,iy,W-128,ih,focusY)
  x.restore()
 }catch(e){console.warn('wow card image',e)}
 let y=iy+ih+92
 x.fillStyle=ink;x.font='600 66px '+serif
 for(const l of wrap(x,title,W-128).slice(0,2)){x.fillText(l,64,y);y+=78}
 if(sub){x.font='400 30px '+sans;x.fillStyle='#5b4a40';for(const l of wrap(x,sub,W-128-qs-40).slice(0,2)){x.fillText(l,64,y);y+=44}}
 y+=14
 colors.slice(0,4).forEach((col,i)=>{x.beginPath();x.arc(84+i*56,y,20,0,7);x.fillStyle=col;x.fill();x.strokeStyle='#0002';x.lineWidth=2;x.stroke()})
 if(colors.length)y+=56
 x.font='500 26px '+sans;let cx=64
 for(const t of chips.slice(0,4)){const tw=x.measureText(t).width+36;if(cx+tw>W-64-qs-40)break;x.fillStyle='#efe2d2';x.beginPath();x.roundRect?x.roundRect(cx,y-34,tw,48,24):x.rect(cx,y-34,tw,48);x.fill();x.fillStyle=ink;x.textBaseline='middle';x.fillText(t,cx+18,y-10);x.textBaseline='alphabetic';cx+=tw+12}
  if(qr){try{const q=await loadImg(qr);x.fillStyle='#fff';x.fillRect(W-64-qs-10,H-64-qs-10,qs+20,qs+20);x.drawImage(q,508,56,407,407,W-64-qs,H-64-qs,qs,qs)}catch{}}
 x.fillStyle=berry;x.font='600 28px '+sans;x.fillText(qr?'扫码来挑战黑勇的穿搭题 →':'heiyongstyle.com',64,H-104)
 x.fillStyle='#7d6c61';x.font='400 22px '+sans;x.fillText('heiyongstyle.com · 依据黑勇视频整理 · AI 示意 · 非官方演示',64,H-66)
 return c
}
async function presentCard(opts){
 let c
 try{c=await makeCard(opts)}catch(e){console.warn(e);return toast('造型卡生成失败，请稍后再试')}
 let url
 try{url=c.toDataURL('image/jpeg',.9)}catch(e){console.warn(e);return toast('造型卡生成失败，请稍后再试')}
 sheet('我的造型卡',`<div class="wowCard"><h2>${opts.title}</h2><img src="${url}" alt="我的造型卡：${opts.title}。长按可保存或转发"><p>${wechat?'长按图片，选「发送给朋友」或「保存图片」':'保存图片，发给朋友或发到小红书'}</p><div class="wowRow"><a href="${url}" download="heiyong-look.jpg">保存图片</a>${navigator.canShare?'<button type="button" class="wowShareBtn">分享</button>':''}</div></div>`)
 const btn=$('dialog.sheet .wowShareBtn')
 if(btn)btn.onclick=async()=>{
  try{
   const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9)),file=new File([blob],'heiyong-look.jpg',{type:'image/jpeg'})
   if(navigator.canShare({files:[file]}))await navigator.share({files:[file],title:'我的黑勇造型卡',text:opts.title+' · heiyongstyle.com'})
   else await navigator.share({title:'我的黑勇造型卡',url:'https://heiyongstyle.com/?play=1'})
  }catch(e){if(e.name!=='AbortError')toast('可以长按图片保存后再分享')}
 }
}
window.wowPresentCard=presentCard
window.wowHomeCard=()=>{
 try{
  const [id,where,title,tip,colors]=stories[storyIndex]
  presentCard({source:'look-'+id+'.webp',kicker:where+' · LOOK 0'+(storyIndex+1),title,sub:tip+' · 黑勇今日搭配',colors,chips:[where,'AI 示意'],focusY:.1})
 }catch(e){console.warn(e)}
}
function lookPieces(){try{return kit.filter(Number.isInteger)}catch{return[]}}
window.wowStudioCard=()=>{
 try{
  const b=briefs[bi],p=lookPieces(),canvas=$('#main .roomCanvas')
  presentCard({source:canvas||'look-0.webp',kicker:'试衣间 · '+b[0],title:'我的'+b[0]+'造型',sub:p.map(i=>items[i][0]).join(' · '),colors:p.map(i=>items[i][2]),chips:[b[0],'4 / 4 完成']})
 }catch(e){console.warn(e)}
}

/* ---------- 6. Dressing room: swap sweep, lamp fade, completion ---------- */
function complete(){return lookPieces().length>=4}
const basePut=window.put
if(basePut)window.put=function(p){
 const before=lookPieces().length
 const r=basePut.apply(this,arguments)
 safe(()=>{
  const m=$('#main .mirrorSet');if(m&&!RM){m.classList.remove('wowSwap');void m.offsetWidth;m.classList.add('wowSwap')}
  if(before<4&&complete()){
   const looks=store.get('looks',[]);looks.push({b:bi,k:lookPieces(),d:day});store.set('looks',looks.slice(-30))
   setTimeout(()=>{confetti();const t=toast('<b>整身完成</b><button type="button">生成造型卡</button>',4200);t.querySelector('button').onclick=()=>{t.remove();wowStudioCard()}},350)
  }
 })()
 return r
}
const baseLamp=window.setLamp
if(baseLamp)window.setLamp=function(n){
 const r=baseLamp.apply(this,arguments)
 if(!RM)$$('#main .stageArt').forEach(s=>{s.classList.remove('wowLamp');void s.offsetWidth;s.classList.toggle('day',!n);s.classList.add('wowLamp');setTimeout(()=>s.classList.remove('wowLamp'),950)})
 return r
}

/* ---------- 7. Style profile on 我的 ---------- */
function family(hex){
 const n=parseInt(String(hex).replace('#',''),16);if(isNaN(n))return null
 const r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn
 const s=d?d/(1-Math.abs(2*l-1)):0
 let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}
 if(l>.86)return'米白';if(l<.2)return'黑色';if(s<.14)return'灰调'
 if(h<15||h>=340)return'红调';if(h<48)return'驼棕';if(h<70)return'卡其';if(h<170)return'绿调';if(h<255)return'蓝调';return'紫调'
}
const swatch={'米白':'#f4ecdd','黑色':'#1f1e1c','灰调':'#8d8a85','红调':'#a8352a','驼棕':'#b18058','卡其':'#c2ae7d','绿调':'#6f7d55','蓝调':'#7f9fc0','紫调':'#7d6690'}
const mood=['正式场合','松弛周末','通勤保暖']
function profileHTML(){
 const u=user(),looks=store.get('looks',[]),tally={},moods={}
 const add=(hex,w)=>{const f=family(hex);if(f)tally[f]=(tally[f]||0)+w}
 u.saved.forEach(p=>items[p]&&add(items[p][2],2))
 looks.forEach(l=>{l.k.forEach(p=>items[p]&&add(items[p][2],1));moods[mood[l.b]]=(moods[mood[l.b]]||0)+1})
 const top=Object.entries(tally).sort((a,b)=>b[1]-a[1]).slice(0,3).map(e=>e[0])
 const vibe=Object.entries(moods).sort((a,b)=>b[1]-a[1])[0]?.[0]
 const answers=u.log.length,s=streak()
 if(!top.length)return `<section class="wowProfile"><div class=eyebrow>STYLE PROFILE</div><h2>我的风格档案</h2><p class="wowLead">收藏几件单品，或在试衣间搭完一整身，就能看到你的主色和风格。</p><button class=outline onclick="wardrobe()">去试衣间搭一身</button></section>`
 return `<section class="wowProfile"><div class=eyebrow>STYLE PROFILE</div><h2>我的风格档案</h2><div class="wowSwatches">${top.map(f=>'<i title="'+f+'" style="background:'+swatch[f]+'"></i>').join('')}</div><p class="wowLead">你的主色：${top.slice(0,2).join(' · ')}${vibe?'<br>风格：'+vibe:''}</p><ul><li>心选 ${u.saved.length} 件</li><li>完成造型 ${looks.length} 套</li><li>答题 ${answers} 次</li>${s>1?'<li>连续 '+s+' 天</li>':''}</ul><button class="wowCardBtn" onclick="wowProfileCard()">生成我的风格卡</button><small>根据本机的心选、造型和答题估算 · 仅保存在这台设备</small></section>`
}
window.wowProfileCard=()=>{
 try{
  const sec=$('.wowProfile'),cols=$$('.wowSwatches i',sec).map(i=>i.style.background),lead=$('.wowLead',sec).innerText.replace(/\n/g,'　')
  const looks=store.get('looks',[]),lastLook=looks[looks.length-1]
  presentCard({source:'look-'+(stories[storyIndex]?.[0]??0)+'.webp',kicker:'风格档案',title:esc(user().name)+'的风格档案',sub:lead,colors:cols,chips:[titles[lv(user())],'LV.0'+(lv(user())+1)].concat(lastLook?[briefs[lastLook.b][0]]:[]),focusY:.1})
 }catch(e){console.warn(e)}
}
const baseRanks=window.ranks
if(baseRanks)window.ranks=function(){
 const r=baseRanks.apply(this,arguments)
 safe(()=>{const first=$('#main .profile section');if(first&&!$('#main .wowProfile'))first.insertAdjacentHTML('afterend',profileHTML())})()
 return r
}

/* ---------- Re-decorate whenever the main view re-renders ---------- */
const decorate=safe(()=>{
 watchFilms()
 const sc=$('#main .styleCover')
 if(sc&&!$('.wowCardHome',sc)){
  const b=document.createElement('button');b.type='button';b.className='wowCardHome';b.textContent='生成造型卡 ↗'
  b.setAttribute('aria-label','把这套造型生成分享卡');b.onclick=e=>{e.stopPropagation();wowHomeCard()};sc.append(b)
 }
 const studio=$('#main .studioEdit')
 if(studio){
  const has=$('.wowCardBtn',studio)
  if(complete()&&!has){
   const b=document.createElement('button');b.type='button';b.className='wowCardBtn';b.textContent='生成我的造型卡 ↗';b.onclick=()=>wowStudioCard()
   const strip=$('.selectedStrip',studio);strip?strip.after(b):studio.append(b)
  }else if(!complete()&&has)has.remove()
 }
})
const main=document.getElementById('main')
if(main)new MutationObserver(decorate).observe(main,{childList:true,subtree:true})
decorate();onScore()
})()
