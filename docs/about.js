/* 关于黑勇 · about page (2026-12-18)
   A press-kit style page that says only what Hei Yong says about himself in his own Douyin
   videos, each line linked to the video it comes from. Figures come from the site's review of
   his 687 Douyin works (May 2022 – Dec 2026). Career, brand and media details beyond that are
   left for Hei Yong to confirm: add them to FACTS below and they appear on the page. */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const V=id=>'https://www.douyin.com/video/'+id
// Things he tells about himself on camera (summarised from the reviewed videos).
// Things he tells about himself on camera (summarised from the reviewed videos), in time order.
// [videoId, posted, length, kind, title, text, recalls]
const STORY=[
 ['7361844566653259018','2024年4月','00:57','人生','航天员训练','讲自己的梦想，回忆参加训练：从西装换上训练服，坐进模拟器，再飞特技，最后拿出纪念章。','回忆 2016 年'],
 ['7361475784147619113','2024年4月','01:31','艺术','对谈徐冰','在「黑勇访谈录」里与艺术家徐冰聊《给年轻艺术家的信》：创作的动力，来自自己生活里具体的处境。',''],
 ['7428623684358720825','2024年10月','01:38','穿衣','一副绿色眼镜','讲秋天叠穿，举自己的例子：一身灰，配一副绿色眼镜。亮色只放一点。',''],
 ['7469810433801637120','2025年2月','01:41','手艺','北京衬衫厂','从工程师和制造经验，讲到纺织和制衣，回忆北京衬衫厂，再谈针织与西装。',''],
 ['7474290928740470050','2025年2月','00:59','选货','米兰眼镜展选货','回顾在米兰眼镜展选货：不会只因为好卖，就推荐自己戴着难看的眼镜。',''],
 ['7479846801806265640','2025年3月','00:55','手艺','为影帝做衬衫','讲《粗野派》男主为什么要定制衬衫：颈细臂长，成衣难买。最后回忆自己曾为王志文做衬衫。',''],
 ['7491702907499269428','2025年4月','00:54','穿衣','从双排扣到牛仔裤','说自己从前常穿双排扣套装配皮鞋，近年改穿牛仔裤配西装；正式场合仍然打领带。','']
]
const SHOWS=[
 ['黑勇脱口秀','一分钟左右讲一个时尚话题：品牌、设计师、面料和穿法。','217 期带话题标签','7307254377641757991'],
 ['黑勇访谈录','与艺术家、设计界人士的长谈。','如：徐冰','7361475784147619113'],
 ['直播间','在抖音直播讲搭配、答问题，橱窗里有他选的单品。','抖音 · 视频号',null]
]
// Hashtag counts per video, from outputs/黑勇-逐片复核进度.csv (each video counted once per topic).
// [name, group, search query, [2023, 2024, 2025, 2026]] · 2022 had only 4 videos.
const YEARS=[2023,2024,2025,2026],PER_YEAR={2023:157,2024:191,2025:238,2026:97}
const TOPICS=[
 ['Loro Piana','brand','Loro Piana',[10,21,33,8]],['Miu Miu','brand','Miu Miu',[4,17,21,2]],['Prada','brand','Prada',[1,11,15,4]],['Chanel','brand','Chanel',[3,11,10,2]],['Loewe','brand','Loewe',[1,7,16,0]],['爱马仕','brand','爱马仕',[2,8,12,1]],['The Row','brand','The Row',[3,7,7,3]],['Dior','brand','Dior',[4,4,10,2]],['杰尼亚 Zegna','brand','杰尼亚',[3,3,12,1]],
 ['羊绒','fabric','羊绒',[1,23,28,14],'cashmere'],['亚麻','fabric','亚麻',[0,7,15,9],'linen'],['羊毛','fabric','羊毛',[1,5,14,8],'wool'],['真丝','fabric','真丝',[1,2,3,2],'silk'],['麂皮','fabric','麂皮',[0,2,1,1],'suede'],
 ['西装','style','西装',[19,9,22,8]],['牛仔','style','牛仔',[10,6,17,4]],['衬衫','style','衬衫',[11,3,15,4]],['老钱风','style','老钱风',[6,4,17,6]],['设计师','style','设计师',[5,5,11,1]],['静奢','style','静奢',[4,11,4,1]],['针织','style','针织',[4,2,8,2]],['鞋','style','鞋',[4,2,6,2]],['风衣','style','风衣',[0,2,5,2]]
]
const GROUP={brand:'品牌',fabric:'面料',style:'单品和风格'}
const total=t=>t[3].reduce((a,b)=>a+b,0)
function topicMap(y){
 const yi=YEARS.indexOf(y),val=t=>yi<0?total(t):t[3][yi]
 const list=[...TOPICS].sort((a,b)=>val(b)-val(a)),max=val(list[0])||1
 const rank=new Map(list.map((t,i)=>[t[0],i]))
 const top=list[0],n=yi<0?687:PER_YEAR[y]
 let insight
 if(yi<0)insight=`${n} 段视频里，<b>${top[0]}</b> 出现了 ${val(top)} 次，差不多每 ${Math.round(n/val(top))} 段就有 1 段。`
 else{
  insight=`${y} 年他发了 ${n} 段视频${y===2026?'（截至 12 月 14 日）':''}，讲得最多的是 <b>${top[0]}</b>（${val(top)} 段）。`
  if(yi>0){const r=[...TOPICS].sort((a,b)=>(b[3][yi]-b[3][yi-1])-(a[3][yi]-a[3][yi-1]))[0];if(r[3][yi]-r[3][yi-1]>2)insight+=` 比上一年涨得最多的是 <b>${r[0]}</b>：${r[3][yi-1]} → ${r[3][yi]}。`}
 }
 const tile=t=>{const v=val(t),i=rank.get(t[0]),sz=v===0?'s':i<2?'l':i<9?'m':'s',spark=t[3].map((c,j)=>`<i style="--h:${Math.max(6,Math.round(c/Math.max(...t[3],1)*100))}%" class="${j===yi?'on':''}"></i>`).join('')
  return `<button class="abTile ab-${t[1]} ab-${sz}${v?'':' ab-zero'}" style="order:${i}${t[4]?`;--img:url(fabric-${t[4]}.webp?v=1)`:''}" onclick="heiyongSearch('${t[2]}')" aria-label="${t[0]}：${v} 段，看这些视频"><small>${GROUP[t[1]]}</small><strong>${t[0]}</strong><span class="abNum"><b>${v}</b> 段</span><span class="abSpark" aria-hidden="true">${spark}</span><em>看这些视频 →</em></button>`}
 return `<div class="abYears" role="tablist">${[['全部',0],...YEARS.map(x=>[x+'',x])].map(([l,x])=>`<button role="tab" aria-selected="${x===y}" onclick="heiyongTopicYear(${x})">${l}</button>`).join('')}</div>
 <p class="abInsight">${insight}</p>
 <div class="abMosaic">${TOPICS.map(tile).join('')}</div>
 <p class="abNote">按话题标签统计，每段视频每个话题只算一次 · 小柱是 2023–2026 每年的数量 · 点任何一格，看他讲这个的视频 · 面料照片为示意图（Unsplash）</p>`
}
window.heiyongTopicYear=y=>{const box=document.getElementById('abMap');if(box)box.innerHTML=topicMap(y)}
function timeline(){
 let lastY=''
 return `<ol class="abLine">${STORY.map(([id,when,len,kind,title,text,recall],i)=>{const y=when.slice(0,4);const mark=y!==lastY?`<li class="abYear" aria-hidden="true"><span>${y}</span></li>`:'';lastY=y
  return mark+`<li class="abEvent ${i%2?'abRight':'abLeft'}"><a href="${V(id)}" target="_blank" rel="noopener noreferrer"><div class="abMeta"><span class="abKind">${kind}</span><time>${when}</time>${recall?`<span class="abRecall">${recall}</span>`:''}</div><strong>${title}</strong><p>${text}</p><em><span class="abPlay">▶</span> 看他亲口讲 · ${len}</em></a></li>`}).join('')}</ol>`
}
// Confirmed by Hei Yong: fill these in to show a 履历 / 合作 / 媒体 section.
const FACTS={career:[],partners:[],press:[]}
const facts=()=>{
 const blocks=[['履历',FACTS.career],['合作品牌',FACTS.partners],['媒体与报道',FACTS.press]].filter(b=>b[1].length)
 return blocks.length?`<section class="abFacts">${blocks.map(([h,l])=>`<div><h3>${h}</h3><ul>${l.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></div>`).join('')}</section>`:''
}
window.heiyongAbout=()=>{
 show(`<div class="abPage" id="abPage">
 <section class="abHero"><figure><img src="host.jpg?v=2" alt="黑勇" width="828" height="1240"></figure>
 <div class="abIntro"><div class="eyebrow">ABOUT　·　关于黑勇</div><h1>黑勇<span>Hei Yong</span></h1>
 <p class="abRole">私人造型师 · 「黑勇脱口秀」主讲</p>
 <p class="abLead">他在抖音讲西装、面料和配色，也讲设计师和品牌背后的故事。讲法很直接：先看场合，再看面料，最后留一点给自己的喜好。</p>
 <dl class="abStats"><div><dt>687</dt><dd>段抖音作品</dd></div><div><dt>217</dt><dd>期黑勇脱口秀</dd></div><div><dt>约 12</dt><dd>小时讲解</dd></div><div><dt>2022</dt><dd>年开始更新</dd></div></dl>
 <div class="abActs"><button class="abPrimary" onclick="showChannels()">关注黑勇 ↗</button><button onclick="heiyongClips()">看他最近的视频 ↗</button></div></div></section>
 <h2 class="abH">他在视频里讲过的自己<span>　按时间 · 每一段都能看原片</span></h2>
 ${timeline()}
 ${facts()}
 <h2 class="abH">节目</h2>
 <div class="abShows">${SHOWS.map(([n,t,c,id])=>`<${id?'a href="'+V(id)+'" target="_blank" rel="noopener noreferrer"':'button onclick="showChannels()"'} class="abShow"><strong>${n}</strong><p>${t}</p><small>${c}　${id?'看一期 ↗':'找到他 ↗'}</small></${id?'a':'button'}>`).join('')}</div>
 <h2 class="abH">他最常讲的<span>　点一格，看他怎么讲</span></h2>
 <div id="abMap">${topicMap(0)}</div>
 <section class="abSite"><h3>关于这个网站</h3><p>heiyongstyle.com 是一个非官方的概念演示，内容依据黑勇已发布的视频整理，AI 只用于辅助搭配。合作与反馈：<a href="mailto:contact@heiyongstyle.com">contact@heiyongstyle.com</a></p></section>
 <small class="pkFine"><span class="pkPhoneHelp">打不开抖音原片？长按链接复制，到抖音 App 里打开。</span>以上内容整理自黑勇本人的视频，点开每一条都能看到原片 · 非官方演示</small></div>`,4)
 main.querySelectorAll('#abPage .sourceHelp').forEach(x=>x.remove())
 window.scrollTo(0,0)
}
function entry(){
 main.querySelectorAll('.folio .face:not([data-ab])').forEach(b=>{b.dataset.ab='1';b.onclick=e=>{e.preventDefault();heiyongAbout()};b.removeAttribute('onclick')})
 const foot=$('footer.siteEnd')
 if(foot&&!$('.abFoot',foot)){const bar=$('.channelBar',foot),row=document.createElement('div');row.className='ftLinks';const b=document.createElement('button');b.type='button';b.className='abFoot';b.textContent='关于黑勇';b.onclick=()=>heiyongAbout();if(bar){bar.before(row);row.append(b,bar)}else foot.prepend(b)}
 const prof=$('#main .profile section')
 if(prof&&!$('.abProfile',prof)){const b=document.createElement('button');b.className='outline abProfile';b.textContent='关于黑勇';b.onclick=()=>heiyongAbout();const at=$('.wkProfile',prof)||$('.pkProfile',prof)||$('button.outline',prof);at?at.after(b):prof.append(b)}
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{entry()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
try{entry()}catch(e){console.warn(e)}
})()
