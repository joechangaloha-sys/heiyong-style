/* 关于黑勇 · about page (2026-12-18)
   A press-kit style page that says only what Hei Yong says about himself in his own Douyin
   videos, each line linked to the video it comes from. Figures come from the site's review of
   his 687 Douyin works (May 2022 – Dec 2026). Career, brand and media details beyond that are
   left for Hei Yong to confirm: add them to FACTS below and they appear on the page. */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const V=id=>'https://www.douyin.com/video/'+id
// Things he tells about himself on camera (summarised from the reviewed videos).
const STORY=[
 ['7361844566653259018','2024年4月','航天员训练','讲自己的梦想，回忆 2016 年参加训练：从西装换上训练服，坐进模拟器，再飞特技，最后拿出纪念章。'],
 ['7479846801806265640','2025年3月','为影帝做衬衫','讲《粗野派》男主为什么要定制衬衫：颈细臂长，成衣难买。最后回忆自己曾为王志文做衬衫。'],
 ['7469810433801637120','2025年2月','北京衬衫厂','从工程师和制造经验，讲到纺织和制衣，回忆北京衬衫厂，再谈针织与西装。'],
 ['7474290928740470050','2025年2月','米兰眼镜展选货','回顾在米兰眼镜展选货：不会只因为好卖，就推荐自己戴着难看的眼镜。'],
 ['7491702907499269428','2025年4月','从双排扣到牛仔裤','说自己从前常穿双排扣套装配皮鞋，近年改穿牛仔裤配西装；正式场合仍然打领带。'],
 ['7428623684358720825','2024年10月','一副绿色眼镜','讲秋天叠穿时，举自己用一副绿色眼镜配一身灰的例子：亮色只放一点。'],
 ['7361475784147619113','2024年4月','对谈徐冰','在「黑勇访谈录」里与艺术家徐冰聊《给年轻艺术家的信》，谈创作与生活。']
]
const SHOWS=[
 ['黑勇脱口秀','一分钟左右讲一个时尚话题：品牌、设计师、面料和穿法。','217 期带话题标签','7307254377641757991'],
 ['黑勇访谈录','与艺术家、设计界人士的长谈。','如：徐冰','7361475784147619113'],
 ['直播间','在抖音直播讲搭配、答问题，橱窗里有他选的单品。','抖音 · 视频号',null]
]
const TOPICS=[['Loro Piana',72],['羊绒',66],['西装',58],['Miu Miu',44],['衬衫',33],['Prada',31],['亚麻',31],['牛仔裤',27],['Chanel',26],['Loewe',24],['爱马仕',23],['The Row',20],['Dior',20],['杰尼亚 Zegna',19]]
// Confirmed by Hei Yong: fill these in to show a 履历 / 合作 / 媒体 section.
const FACTS={career:[],partners:[],press:[]}
const facts=()=>{
 const blocks=[['履历',FACTS.career],['合作品牌',FACTS.partners],['媒体与报道',FACTS.press]].filter(b=>b[1].length)
 return blocks.length?`<section class="abFacts">${blocks.map(([h,l])=>`<div><h3>${h}</h3><ul>${l.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></div>`).join('')}</section>`:''
}
window.heiyongAbout=()=>{
 const max=TOPICS[0][1]
 show(`<div class="abPage" id="abPage">
 <section class="abHero"><figure><img src="host.jpg?v=2" alt="黑勇" width="828" height="1240"></figure>
 <div class="abIntro"><div class="eyebrow">ABOUT　·　关于黑勇</div><h1>黑勇<span>Hei Yong</span></h1>
 <p class="abRole">私人造型师 · 「黑勇脱口秀」主讲</p>
 <p class="abLead">他在抖音讲西装、面料和配色，也讲设计师和品牌背后的故事。讲法很直接：先看场合，再看面料，最后留一点给自己的喜好。</p>
 <dl class="abStats"><div><dt>687</dt><dd>段抖音作品</dd></div><div><dt>217</dt><dd>期黑勇脱口秀</dd></div><div><dt>约 12</dt><dd>小时讲解</dd></div><div><dt>2022</dt><dd>年开始更新</dd></div></dl>
 <div class="abActs"><button class="abPrimary" onclick="showChannels()">关注黑勇 ↗</button><button onclick="heiyongClips()">看他最近的视频 ↗</button></div></div></section>
 <h2 class="abH">他在视频里讲过的自己</h2>
 <ol class="abStory">${STORY.map(([id,when,title,text])=>`<li><a href="${V(id)}" target="_blank" rel="noopener noreferrer"><time>${when}</time><strong>${title}</strong><p>${text}</p><em>看抖音原片 ↗</em></a></li>`).join('')}</ol>
 ${facts()}
 <h2 class="abH">节目</h2>
 <div class="abShows">${SHOWS.map(([n,t,c,id])=>`<${id?'a href="'+V(id)+'" target="_blank" rel="noopener noreferrer"':'button onclick="showChannels()"'} class="abShow"><strong>${n}</strong><p>${t}</p><small>${c}　${id?'看一期 ↗':'找到他 ↗'}</small></${id?'a':'button'}>`).join('')}</div>
 <h2 class="abH">他最常讲的</h2>
 <p class="abNote">按 687 段作品的话题标签统计，每段视频只算一次。</p>
 <ul class="abTopics">${TOPICS.map(([t,n])=>`<li style="--w:${Math.round(n/max*100)}%"><span>${t}</span><b>${n}</b></li>`).join('')}</ul>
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
