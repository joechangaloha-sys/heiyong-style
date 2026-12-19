/* 最新视频 · latest clips row (2026-12-18)
   Newest-first list of the Hei Yong Douyin videos this site already quotes. The publish date
   comes from the Douyin video ID itself (its top 32 bits are the upload time in Unix seconds),
   so nothing is guessed. This is not a live feed: new videos appear when they are added to the
   site's data (videoEdits, advice, the film urls, sourceLinks). */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const SHOW=10
const idOf=u=>(String(u).match(/video\/(\d{15,20})/)||[])[1]
const dateOf=id=>new Date(Number(BigInt(id)>>32n)*1000)
function collect(){
 const by=new Map(),add=(url,c)=>{const id=idOf(url);if(id&&!by.has(id))by.set(id,{id,url:'https://www.douyin.com/video/'+id,date:dateOf(id),...c})}
 try{urls.forEach((u,i)=>add(u,{kind:'film',j:i+1,tag:reels[i+1][0],title:reels[i+1][1],sub:reels[i+1][2],poster:'poster-'+media[i].replace('.mp4','')+'.jpg'}))}catch{}
 try{videoEdits.forEach(([u,time,occ,title,pieces,lesson],j)=>add(u,{kind:'look',j,tag:occ,title,sub:lesson,time,pieces}))}catch{}
 try{advice.forEach(([u,q,,head,,hex,time])=>add(u,{kind:'tip',tag:'问答',title:q,sub:head,time,hex:String(hex||'').split(' ').filter(Boolean)}))}catch{}
 try{Object.entries(sourceLinks).forEach(([i,u])=>Q[i]&&add(u,{kind:'tip',tag:'随堂一题',title:Q[i][1],sub:'',hex:[]}))}catch{}
 return [...by.values()].sort((a,b)=>b.date-a.date)
}
const fmt=d=>{const now=new Date();return (d.getFullYear()===now.getFullYear()?'':d.getFullYear()+'年')+(d.getMonth()+1)+'月'+d.getDate()+'日'}
function art(c){
 if(c.poster)return `<span class="clArt clPoster"><img src="${c.poster}" alt="" loading="lazy"><b>▶︎ 在本站看</b></span>`
 if(c.pieces)return `<span class="clArt" style="--pk:#${flatColors[c.pieces[0][2]]}">${wearPhoto(c.url)}${c.pieces.map(p=>'<span>'+drawPiece(p)+'</span>').join('')}</span>`
 const h=c.hex.length?c.hex:['e5d6bd','c99759','795038']
 return `<span class="clArt clBands">${h.map(x=>'<i style="background:#'+x+'"></i>').join('')}<em>${esc(c.tag)}</em></span>`
}
function card(c,i){
 const open=c.kind==='film'?`onclick="jump(${c.j})"`:''
 const body=`${art(c)}<span class="clBody"><small>${i===0?'<b class="clNew">最新</b>':''}${fmt(c.date)}　·　${esc(c.tag)}</small><strong>${esc(c.title)}</strong>${c.sub?'<span>'+esc(c.sub)+'</span>':''}<em>${c.kind==='film'?'在本站看 ↓':'看抖音原片 ↗'}</em></span>`
 return c.kind==='film'?`<button class="clCard" ${open}>${body}</button>`:`<a class="clCard" href="${c.url}" target="_blank" rel="noopener noreferrer">${body}</a>`
}
function section(list){
 return `<section class="clipsReel" data-no="5" aria-label="黑勇最新视频"><div class="clWrap">
 <div class="clHead"><div><div class="eyebrow">LATEST FROM DOUYIN</div><h2>黑勇最近在讲什么</h2>
 <p>本站收录的 ${list.length} 段黑勇视频，按发布时间排列。最近一段发布于 ${fmt(list[0].date)}。</p></div>
 <div class="clHeadActs"><button onclick="heiyongClips()">看全部 ${list.length} 段 ↗</button><button onclick="showChannels()">去抖音看更新 ↗</button></div></div>
 <div class="clRow" tabindex="0" aria-label="最新视频，可左右滑动">${list.slice(0,SHOW).map(card).join('')}</div>
 <div class="clNav"><button aria-label="向左" onclick="this.closest('.clWrap').querySelector('.clRow').scrollBy({left:-600,behavior:'smooth'})">←</button><button aria-label="向右" onclick="this.closest('.clWrap').querySelector('.clRow').scrollBy({left:600,behavior:'smooth'})">→</button></div>
 <small class="clFine">日期取自抖音视频编号 · 不是实时更新 · 非官方演示</small></div></section>`
}
window.heiyongClips=()=>{
 const list=collect()
 let year=''
 sheet('最新视频',`<section class="clAll"><h2>黑勇的 ${list.length} 段视频</h2><p>按发布时间排列，最新的在最上面。</p><ol>${list.map(c=>{
  const y=c.date.getFullYear(),head=y!==year?(year=y,'<li class="clYear">'+y+'</li>'):''
  return head+`<li><a href="${c.url}" target="_blank" rel="noopener noreferrer"><time>${c.date.getMonth()+1}月${c.date.getDate()}日</time><span><strong>${esc(c.title)}</strong><small>${esc(c.tag)}${c.sub?' · '+esc(c.sub):''}</small></span><b>↗</b></a></li>`}).join('')}</ol></section>`)
 const box=document.querySelector('dialog .clAll')
 box?.querySelectorAll('.sourceHelp').forEach(x=>x.remove())
 box?.querySelector('p')?.insertAdjacentHTML('beforeend','打不开原片？长按链接复制，到抖音 App 里打开。')
}
let seen
function mount(){
 const stream=$('#main .stream.journal')
 if(!stream||$('.clipsReel',stream))return
 const list=collect();if(!list.length)return
 stream.insertAdjacentHTML('beforeend',section(list))
 const last=stream.querySelector('.r4 .filmNav')
 if(last&&!last.querySelector('.clDown'))last.insertAdjacentHTML('beforeend','<button class="clDown" onclick="document.querySelector(\'.clipsReel\').scrollIntoView({behavior:\'smooth\'})">最新视频 ↓</button>')
 seen?.disconnect()
 seen=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)main.querySelectorAll('video').forEach(v=>v.pause())},{root:stream,threshold:.5})
 seen.observe($('.clipsReel',stream))
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{mount()}catch(e){console.warn(e)}}).observe(main,{childList:true})
try{mount()}catch(e){console.warn(e)}
})()
