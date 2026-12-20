/* 每周一件 · named weekly series (2026-12-18)
   A new issue every Monday. Each issue takes one kind of piece and gathers what Hei Yong has
   said and worn about it in his own videos: the looks (videoEdits) and the Q&A (advice), each
   with its Douyin link. The short intro per theme is editorial, and is labelled as such.
   Issue 01 is the week of Monday 14 December 2026; issue numbers count up from there. */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const START=new Date(2026,11,14) // Monday, issue 01
const THEMES=[
 {key:'blazer',name:'西装外套',shapes:['blazer'],adv:[2,3,4,5,27,40,41],intro:'能进办公室，也能配牛仔裤和球衣。先有一件素色的，再谈花色和面料。'},
 {key:'shirt',name:'衬衫',shapes:['shirt'],adv:[6,7,23,26,29,37],intro:'衬衫多半穿在大衣和西装里面，负责脸旁那一点颜色。'},
 {key:'knit',name:'针织衫',shapes:['knit'],adv:[8,9,10,11,13,22,23],intro:'从细羊毛到丝羊绒，黑勇讲针织，总是先讲面料，再讲搭配。'},
 {key:'coat',name:'大衣',shapes:['coat'],adv:[0,1,12,13,44,45],intro:'大衣定下一身的主色，里面那一层负责提亮。'},
 {key:'pants',name:'长裤',shapes:['pants'],adv:[17,18,31,32,35],intro:'他的视频里，长裤出现得最多。裤子退一步，上衣和外套才站得出来。'},
 {key:'tee',name:'T 恤',shapes:['tee','polo'],adv:[30],intro:'白 T 是叠穿的中间层；球衣和乐队 T 恤，则能当一身的主角。'},
 {key:'skirt',name:'裙装',shapes:['skirt','shortskirt','dress'],adv:[15,16],intro:'长裙配球鞋，短裙配马丁靴。黑勇讲裙子，常常从鞋讲起。'},
 {key:'acc',name:'包和配饰',shapes:['bag','scarf','cap'],adv:[41,43,45],intro:'一只草编包、一条披肩、一顶报童帽，小件决定一身的气氛。'},
 {key:'shoes',name:'鞋',shapes:['flat','sneaker','sandal','boots'],adv:[28,34,38],intro:'同一身衣服，换一双鞋，就换了一个场合。'}
]
const DAY=864e5
const monday=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-(x.getDay()+6)%7);return x}
const nowIndex=()=>Math.max(0,Math.round((monday(new Date())-START)/(7*DAY)))
const issue=k=>{const from=new Date(START.getTime()+k*7*DAY),to=new Date(from.getTime()+6*DAY);return {k,no:String(k+1).padStart(2,'0'),from,to,t:THEMES[k%THEMES.length]}}
const md=d=>(d.getMonth()+1)+'月'+d.getDate()+'日'
const looksFor=t=>videoEdits.map(([url,time,occ,title,pieces,lesson,detail],j)=>({j,url,time,occ,title,pieces,lesson,detail,key:url.split('/').pop()})).filter(l=>l.pieces.some(p=>t.shapes.includes(p[1])))
const heroPiece=t=>{for(const l of looksFor(t)){const p=l.pieces.find(p=>t.shapes.includes(p[1]));if(p)return p}return ['',t.shapes[0],3]}
const saved=()=>{try{return JSON.parse(localStorage.getItem('hy-picks-v1'))||[]}catch{return []}}
function look(l,t){
 const on=saved().includes(l.key)
 return `<article class="pkLook wkLook"><button class="pkArt" style="--pk:#${flatColors[l.pieces[0][2]]}" onclick="beginRemix(${l.j})" aria-label="试换单品：${esc(l.title)}">${l.pieces.map(p=>'<span class="'+(t.shapes.includes(p[1])?'wkStar':'')+'">'+drawPiece(p)+'</span>').join('')}${wearPhoto(l.key)}<em>试换单品 ↻</em></button>
 <div class="pkBody"><small>${l.occ}　·　抖音 ${l.time}</small>${HYTrio.button(l.key)}<h3>${esc(l.title)}</h3>
 <ul>${l.pieces.map(p=>'<li'+(t.shapes.includes(p[1])?' class="wkHit"':'')+'><i style="background:#'+flatColors[p[2]]+'"></i>'+esc(p[0])+'</li>').join('')}</ul>
 <p>${esc(l.detail||l.lesson)}</p>
 <div class="pkActs"><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">看抖音原片 ↗</a><button class="pkSave" aria-pressed="${on}" onclick="heiyongPick('${l.key}',this)">${on?'♥︎ 已收藏':'♡ 收藏这身'}</button></div></div></article>`
}
function answers(t){
 return t.adv.map(i=>advice[i]).filter(Boolean).map(([url,q,,head,summary,,time])=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span><small>问</small><strong>${esc(q)}</strong></span><span><small>黑勇说</small><b>${esc(head)}</b><em>${esc(summary)}</em></span><i>抖音 ${esc(time||'')} ↗</i></a></li>`).join('')
}
window.heiyongWeeklyNow=()=>{const I=issue(nowIndex());return {no:I.no,name:I.t.name}}
window.heiyongWeekly=(k=nowIndex())=>{
 k=Math.max(0,Math.min(+k||0,nowIndex()))
 const cur=nowIndex(),I=issue(k),t=I.t,list=looksFor(t),next=issue(cur+1)
 const total=videoEdits.reduce((n,v)=>n+v[4].filter(p=>t.shapes.includes(p[1])).length,0)
 const past=[...Array(cur+1).keys()].reverse().filter(x=>x!==k)
 show(`<div class="wkPage" id="wkPage" data-k="${k}">
 <div class="wkMast"><div class="eyebrow">THE WEEKLY PIECE　·　NO. ${I.no}</div><div class="wkDates">${md(I.from)} — ${md(I.to)}　·　每周一更新</div></div>
 <section class="wkHero"><div class="wkHeroArt" style="--pk:#${flatColors[heroPiece(t)[2]]}">${drawPiece(heroPiece(t))}${wearPhoto(t.key,false)}</div>
 <div class="wkHeroText"><div class="wkSeries">每周一件</div><button class="hyInline" onclick="HY.open(0)">只改一处 ↗</button><h1>${k===cur?'这周穿':'第 '+I.no+' 期'}：${t.name}</h1>
 <p class="wkIntro">${t.intro}</p>
 <p class="wkStat">在黑勇的 ${videoEdits.length} 段穿搭视频里，${t.name}出现了 <b>${total}</b> 次。</p>
 <div class="wkActs"><button class="wkPrimary" onclick="photoDesk()">拍我的${t.name}，配一身 ↗</button><button onclick="heiyongPicks(1)">看他最常穿的单品 ↗</button></div>
 <small>编辑按语 · 依据黑勇视频整理 · 非官方演示</small></div></section>
 <h2 class="wkH">黑勇讲搭配　<span>${list.length} 身</span></h2>
 <div class="pkGrid">${list.slice(0,6).map(l=>look(l,t)).join('')}</div>
 ${list.length>6?`<button class="wkMore" onclick="heiyongPicks(0,'全部','${t.shapes[0]}')">看全部 ${list.length} 身 ↗</button>`:''}
 ${t.adv.length?`<h2 class="wkH">黑勇答过　<span>${t.adv.length} 问</span></h2><ol class="wkQA">${answers(t)}</ol>`:''}
 <aside class="wkNext"><div><small>下周一 · ${md(next.from)}</small><strong>第 ${next.no} 期：${next.t.name}</strong><span>${next.t.intro}</span></div><span class="wkNextArt">${drawPiece(heroPiece(next.t))}${wearPhoto(next.t.key,false)}</span></aside>
 ${past.length?`<div class="wkPast"><h3>${k===cur?'往期':'其他各期'}</h3>${past.map(x=>{const P=issue(x);return `<button onclick="heiyongWeekly(${x})">No. ${P.no}　${P.t.name}<small>${md(P.from)}</small></button>`}).join('')}</div>`:''}
 <small class="pkFine"><span class="pkPhoneHelp">打不开抖音原片？长按「看抖音原片」复制链接，到抖音 App 里打开。</span>每周一件 · 第 ${I.no} 期 · 内容来自黑勇已发布的视频 · 非官方演示</small></div>`,4)
 main.querySelectorAll('.wkQA .sourceHelp,.wkLook .sourceHelp').forEach(x=>x.remove())
 window.scrollTo(0,0)
}
function ribbon(){
 const I=issue(nowIndex())
 return `<button type="button" class="wkRibbon" onclick="heiyongWeekly()"><b>每周一件 · No. ${I.no}</b><span>这周穿：${I.t.name}</span><em aria-hidden="true">→</em></button>`
}
function entry(){
 const consult=$('#main .personal .consult')
 const pair=consult&&$('.pkPair',consult)
 if(pair&&!$('.wkTile',pair)){const I=issue(nowIndex());pair.insertAdjacentHTML('afterbegin',`<button type="button" class="pkEntry wkTile" onclick="heiyongWeekly()"><span class="wkTileNo" aria-hidden="true">${I.no}</span><span><b>每周一件</b><small>这周：${I.t.name}</small></span><em aria-hidden="true">→</em></button>`)}
 const pk=$('#pkPage .pkHead')
 if(pk&&!$('.wkRibbon',pk))pk.insertAdjacentHTML('beforeend',ribbon())
 const prof=$('#main .profile section')
 if(prof&&!$('.wkProfile',prof)){const I=issue(nowIndex());const b=document.createElement('button');b.className='outline wkProfile';b.textContent='每周一件 · 第 '+I.no+' 期 · '+I.t.name;b.onclick=()=>heiyongWeekly();const at=$('.pkProfile',prof)||$('button.outline',prof);at?at.after(b):prof.append(b)}
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{entry()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
try{entry()}catch(e){console.warn(e)}
})()
