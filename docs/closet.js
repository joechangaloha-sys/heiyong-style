/* 黑勇心选 · Hei Yong's picks closet (2026-12-18)
   Built only from what the site can source: the 27 looks Hei Yong wears or describes in his own
   Douyin videos (videoEdits, each with its link and timestamp) and the verified Douyin shop item
   (shopArticle). Nothing here claims a piece is on sale unless it is the shop item. */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const KEY='hy-picks-v1'
const NAMES={coat:'大衣',blazer:'西装外套',jacket:'夹克',shirt:'衬衫',tee:'T 恤',knit:'针织衫',tank:'吊带',polo:'Polo 衫',pants:'长裤',shorts:'短裤',skirt:'半裙',shortskirt:'短裙',dress:'连衣裙',flat:'皮鞋 / 平底鞋',sneaker:'球鞋',sandal:'凉拖',boots:'靴子',scarf:'围巾 / 披肩',cap:'帽子',bag:'包'}
const OCC=['全部','通勤','周末','约会','度假']
let tab=0,occ='全部',shape=''
const looks=()=>videoEdits.map(([url,time,o,title,pieces,lesson],j)=>({j,url,time,occ:o,title,pieces,lesson,key:url.split('/').pop()}))
const saved=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return []}}
const store=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch{}}
const tint=p=>'#'+flatColors[p[0][2]]
function card(l){
 const on=saved().includes(l.key)
 return `<article class="pkLook" data-key="${l.key}">
 <button class="pkArt" style="--pk:${tint(l.pieces)}" onclick="beginRemix(${l.j})" aria-label="试换单品：${esc(l.title)}">${l.pieces.map(p=>'<span>'+drawPiece(p)+'</span>').join('')}${wearPhoto(l.key)}<em>试换单品 ↻</em></button>
 <div class="pkBody"><small>${l.occ}　·　抖音 ${l.time}</small>${HYTrio.button(l.key)}<h3>${esc(l.title)}</h3>
 <ul>${l.pieces.map(p=>'<li><i style="background:#'+flatColors[p[2]]+'"></i>'+esc(p[0])+'</li>').join('')}</ul>
 <p>${esc(l.lesson)}</p>
 <div class="pkActs"><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">看抖音原片 ↗</a><button class="pkSave" aria-pressed="${on}" onclick="heiyongPick('${l.key}',this)">${on?'♥︎ 已收藏':'♡ 收藏这身'}</button></div></div></article>`
}
function wornTab(){
 let list=looks().filter(l=>(occ==='全部'||l.occ===occ)&&(!shape||l.pieces.some(p=>p[1]===shape)))
 return `<div class="pkChips" role="group" aria-label="场合">${OCC.map(o=>`<button aria-pressed="${o===occ}" onclick="heiyongPicks(0,'${o}','${shape}')">${o}</button>`).join('')}${shape?`<button class="pkClear" onclick="heiyongPicks(0,'${occ}','')">${NAMES[shape]} ✕</button>`:''}</div>
 ${occ==="全部"&&!shape?HYTrio.feature():""}<p class="pkCount">${list.length} 身搭配${shape?' · 含'+NAMES[shape]:''}</p><div class="pkGrid">${list.map(card).join('')}</div>`
}
function popularTab(){
 const by={}
 looks().forEach(l=>l.pieces.forEach(p=>{(by[p[1]]=by[p[1]]||{n:0,names:new Map()}).n++;by[p[1]].names.set(p[0],p[2])}))
 const top=Object.entries(by).sort((a,b)=>b[1].n-a[1].n).slice(0,10)
 return `<p class="pkLead">在黑勇的 ${looks().length} 段穿搭视频里，这些单品出现得最多。先把它们配齐，大部分搭配就都能做。</p>
 <ol class="pkRank">${top.map(([k,v],i)=>`<li><button onclick="heiyongPicks(0,'全部','${k}')"><b>${String(i+1).padStart(2,'0')}</b><span class="pkRankArt">${wearPhoto(k,false)}${drawPiece([[...v.names][0][0],k,[...v.names][0][1]])}</span><span><strong>${NAMES[k]}</strong><small>${[...v.names.entries()].slice(0,4).map(([n,c])=>'<i style="background:#'+flatColors[c]+'"></i>'+esc(n)).join('　')}</small></span><em>${v.n} 次 ↗</em></button></li>`).join('')}</ol>`
}
function shopTab(){
 return `<p class="pkLead">黑勇抖音橱窗里已核对的单品。价格、尺码和库存以抖音为准。</p>
 <div class="pkShop codePage">${shopArticle.replace('<button onclick="copyPiece(this)">','<button onclick="liveMatch(\'深蓝大衣\')">这件怎么穿 ↗</button><button onclick="copyPiece(this)">')}</div>
 <div class="pkMore"><button onclick="showChannels(true)">逛更多橱窗单品 ↗</button><button onclick="fromLive()">直播间刚买的，怎么穿 ↗</button></div>`
}
function mineTab(){
 const keys=saved(),list=looks().filter(l=>keys.includes(l.key)),items=user().saved.length
 return (list.length?`<div class="pkGrid">${list.map(card).join('')}</div>`:`<div class="pkEmpty"><p>还没有收藏。在「穿搭精选」里点 ♡，喜欢的整身就会留在这里。</p><button onclick="heiyongPicks(0)">去看穿搭精选</button></div>`)+
 (items?`<button class="pkItems" onclick="savedOnly()">我收藏的单品　${items} 件 ↗</button>`:'')
}
window.heiyongPicks=function(t=0,o='全部',s=''){
 tab=t;occ=o;shape=t===0?s:''
 const n=saved().length
 const tabs=[['穿搭精选',looks().length],['出镜最多',''],['橱窗在售',1],['我的收藏',n||'']]
 show(`<div class="pkPage" id="pkPage"><div class="pkHead"><div class="eyebrow">HEI YONG'S PICKS</div><h1>黑勇心选</h1>
 <p>黑勇穿过或讲过的搭配。每一身都附抖音原片和讲解时间。</p>
 <nav class="pkTabs" role="tablist" aria-label="黑勇心选">${tabs.map(([name,c],i)=>`<button role="tab" aria-selected="${i===tab}" onclick="heiyongPicks(${i})">${name}${c!==''?'<sup>'+c+'</sup>':''}</button>`).join('')}</nav></div>
 <section class="pkPanel" role="tabpanel">${[wornTab,popularTab,shopTab,mineTab][tab]()}</section>
 <small class="pkFine"><span class="pkPhoneHelp">打不开抖音原片？长按「看抖音原片」复制链接，到抖音 App 里打开。</span>单品名称依据黑勇视频整理，示意图非实物 · 仅「橱窗在售」为抖音店铺商品 · 非官方演示</small></div>`,4)
 document.querySelector(".trLinks .sourceHelp")?.remove()
 window.scrollTo(0,0)
}
window.heiyongLook=function(id){
 const l=looks().find(x=>x.key===id)
 if(!l){window.heiyongPicks();return}
 tab=0
 show(`<div class="pkPage"><section class="trSolo"><h1>黑勇心选</h1>${card(l)}<button onclick="heiyongPicks()">看全部搭配 ↗</button></section></div>`,4)
 document.querySelector(".trLinks .sourceHelp")?.remove()
 window.scrollTo(0,0)
}
window.heiyongPick=(key,b)=>{
 const a=saved(),i=a.indexOf(key)
 if(i<0)a.push(key);else a.splice(i,1)
 store(a)
 const on=i<0
 b.setAttribute('aria-pressed',on);b.textContent=on?'♥︎ 已收藏':'♡ 收藏这身'
 const sup=document.querySelectorAll('.pkTabs button')[3]
 if(sup)sup.innerHTML='我的收藏'+(a.length?'<sup>'+a.length+'</sup>':'')
 if(tab===3&&!on)b.closest('.pkLook')?.remove()
}
function entry(){
 const tools=$('header .headTools')
 if(tools&&!$('[data-pk]',tools)){
  const b=document.createElement('button');b.dataset.pk='1';b.className='pkNav';b.textContent='黑勇心选';b.onclick=()=>heiyongPicks()
  tools.prepend(b)
 }
 const nb=$('header [data-pk]');if(nb){if($('#pkPage'))nb.setAttribute('aria-current','page');else nb.removeAttribute('aria-current')}
 const links=$('#main .personal .consult .consultLinks')||$('#main .personal .seasonEntry')
 const consult=$('#main .personal .consult')
 if(consult&&!$('.pkEntry',consult)){
  const b=document.createElement('button');b.type='button';b.className='pkEntry'
  const l=looks().slice(0,3)
  b.innerHTML='<span class="pkEntryArt">'+l.map(x=>'<span>'+drawPiece(x.pieces[0])+'</span>').join('')+'</span><span><b>黑勇心选</b><small>他视频里讲过的 '+looks().length+' 身搭配</small></span><em aria-hidden="true">→</em>'
  b.onclick=()=>heiyongPicks(0,'全部','')
  const season=$('.seasonEntry',consult)
  if(season){const row=document.createElement('div');row.className='pkPair';season.before(row);row.append(season,b)}
  else (links||consult).after?.(b)
 }
 const prof=$('#main .profile section')
 if(prof&&!$('.pkProfile',prof)){
  const b=document.createElement('button');b.className='outline pkProfile';b.textContent='收藏的整身 · 黑勇心选　'+saved().length
  b.onclick=()=>heiyongPicks(3)
  const first=$('button.outline',prof);first?first.before(b):prof.append(b)
 }
 const live=$('dialog .livePage')
 if(live&&!$('.pkLive',live)){
  const b=document.createElement('button');b.className='pkLive';b.textContent='看黑勇怎么穿同类单品 ↗'
  b.onclick=()=>{live.closest('dialog').close();heiyongPicks(1)}
  live.append(b)
 }
}
const main=document.getElementById('main')
const watch=new MutationObserver(()=>{try{entry()}catch(e){console.warn(e)}})
if(main)watch.observe(main,{childList:true,subtree:true})
new MutationObserver(()=>{try{entry()}catch(e){console.warn(e)}}).observe(document.body,{childList:true})
try{entry()}catch(e){console.warn(e)}
})()
