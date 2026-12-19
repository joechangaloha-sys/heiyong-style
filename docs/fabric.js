/* 面料课 · fabric school (2026-12-18)
   Eight lessons built from what Hei Yong says about fabric in his own Douyin videos. Every
   point carries the video and the moment he says it (from outputs/黑勇-逐片复核进度.csv).
   Figures are given as he states them on camera and are labelled 片中说法. */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const V=id=>'https://www.douyin.com/video/'+id
const KEY='hy-fabric-v1'
// [videoId, title, length]
const VIDS={
 '7687029322490254242':['羊绒的细度与长度','02:38'],'7454587557465083171':['怎么判断好商品','01:09'],'7466266035033787688':['丝羊绒','00:18'],'7428992265898462464':['毛衣怎么穿','01:09'],
 '7422684613841046810':['骆马和羊驼','01:16'],'7488366027613490472':['羊驼、骆马和驼绒','01:10'],'7570758362682592591':['Loro Piana 最贵的纤维','01:43'],'7715871380457215714':['冬天的纤维','02:48'],
 '7683193928938987892':['Merino 美丽诺','02:58'],'7629503851984671202':['运动能不能穿羊毛','02:19'],'7593674956132300514':['大衣怎么选','01:01'],
 '7655476864215132340':['三种麻是亲戚吗','00:58'],'7665875495020415055':['麻知识大全','04:01'],'7519344842435398964':['麻结','00:32'],'7619859600465443939':['麻纤维有哪些','02:39'],
 '7599683998612282787':['支数越大越细','00:59'],'7626158339622537844':['天然纤维：棉','01:20'],'7485770198180433204':['最常用的 7 种纤维','01:50'],
 '7621806814770914740':['如何判断桑蚕丝好坏','01:25'],'7481099871840161024':['什么是真丝双绉','00:22'],'7596729268009861288':['大衣里布怎么选','01:34'],
 '7427511502413892899':['麂皮的流行','01:00'],'7398512654563773730':['Overshirt 衬衫式外套','01:02'],'7689510481464294370':['皮衣','02:38'],'7683542893009937145':['麂皮','01:19'],
 '7568145330672438580':['如何保养衣服','01:26']
}
const LESSONS=[
 {k:'cashmere',name:'羊绒',title:'羊绒：先看细，再看长',lead:'柔软不等于精细。黑勇讲羊绒，总是把「细度」和「长度」分开讲。',tex:'knit',c:'#c9a27e',
  pts:[['7687029322490254242','00:39','先分清两件事：纤维有多细，纤维有多长。'],['7687029322490254242','01:04','Baby Cashmere 细，但短。细而短，和细而长，不是一回事。'],['7687029322490254242','01:30','摸着软，不代表纤维精细，要把「柔软」和「精细」分开。'],['7454587557465083171','00:26','片中说法：羊绒约 14–16 微米，骆马约 12 微米，产量也差得很远。'],['7466266035033787688','00:03','他身上那件是七成羊绒、三成桑蚕丝：长丝压住表面绒毛，所以摸起来更滑。'],['7428992265898462464','00:00','羊绒适合严寒；秋天昼夜温差大，羊毛更合适。他习惯贴身穿羊绒。']],
  q:['同样摸着软的两件毛衣，黑勇说先要分清什么？',['颜色深浅','纤维的细度和长度','品牌大小'],1,'他把细度和长度分开讲：Baby Cashmere 细，但短。'],
  look:/羊绒|针织|毛衣/,adv:/羊绒|毛衣|针织/},
 {k:'rare',name:'骆马和稀有纤维',title:'骆马、羊驼和驼绒：稀少在哪里',lead:'最贵的纤维，贵在又细又少。他也提醒：看成分要看英文，别只看中文名字。',tex:'fluff',c:'#b48a5c',
  pts:[['7422684613841046810','00:00','片中说法：野生骆马（Vicuña）约 12 微米，一年只产七吨左右。'],['7422684613841046810','00:18','看成分标签上的英文，Vicuña 和 Alpaca 不是一种东西。'],['7422684613841046810','00:40','骆马是集中剪毛，再放归野外。'],['7422684613841046810','00:55','Alpaca 可以饲养；Baby Alpaca 更细，两者价格差很多。'],['7488366027613490472','00:43','还有阿拉善的驼绒、青藏的牦牛绒；安哥拉山羊的马海毛有光泽。'],['7570758362682592591','01:00','Baby Cashmere 取自幼羊，一生只能采一次。']],
  q:['想知道一件衣服是不是骆马绒，黑勇建议看哪里？',['吊牌价格','成分标签上的英文','衣服的颜色'],1,'他提醒看英文成分：Vicuña 和 Alpaca 是两种纤维。'],
  look:/驼绒|骆马|羊驼|马海毛/,adv:/Loro Piana|骆马|羊驼/},
 {k:'wool',name:'羊毛',title:'羊毛：不只是冬天的毛衣',lead:'美丽诺羊毛能做 T 恤，也能去徒步。大衣好不好，先看羊毛挺不挺。',tex:'twill',c:'#6f7480',
  pts:[['7683193928938987892','00:00','扎不扎，主要看纤维的细度。'],['7683193928938987892','00:40','换季和徒步，他会穿羊毛 T 恤。'],['7683193928938987892','01:21','羊毛遇热水和搓揉会毡化：凉水手洗，平铺晾干。'],['7683193928938987892','02:00','羊毛不容易有异味，多通风，不必常洗。'],['7629503851984671202','01:51','他的观点：羊毛吸湿会发热，湿了也保暖，适合户外活动。'],['7593674956132300514','00:03','选大衣先看羊毛够不够挺阔；羊绒大衣也要有「骨感」。']],
  q:['羊毛衫洗坏了、缩成一块，黑勇说该怎么洗？',['热水机洗','凉水手洗，平铺晾干','挂起来暴晒'],1,'他解释了毡化：凉水手洗，平铺晾干。洗前也看洗标。'],
  look:/羊毛|呢|西装|大衣/,adv:/西装面料|大衣|英式西装/},
 {k:'linen',name:'麻',title:'亚麻、汉麻、苎麻：同名不同家',lead:'三种麻其实亲缘很远，都叫麻，是因为都取植物的韧皮纤维，穿着感受相近。',tex:'slub',c:'#d8c9a8',
  pts:[['7655476864215132340','00:00','亚麻、汉麻、苎麻，亲缘关系很远。'],['7655476864215132340','00:40','都取自植物的韧皮纤维，所以都叫「麻」。'],['7665875495020415055','00:42','植物纤维容易起皱，这是麻的性格。'],['7665875495020415055','02:29','织得细密，不一定更透气。'],['7519344842435398964','00:05','麻料上的麻结：成束纺纱，长短错落，接头粗细不均。'],['7619859600465443939','02:04','麻袜子偏硬，会磨脚。']],
  q:['亚麻、汉麻、苎麻为什么都叫「麻」？',['它们是同一种植物','都取植物的韧皮纤维','都产自同一个国家'],1,'他说三者亲缘很远，共同点是都取韧皮纤维、穿着感受相近。'],
  look:/亚麻|麻/,adv:/亚麻/},
 {k:'cotton',name:'棉和支数',title:'棉和支数：数字越大，纱越细',lead:'衬衫说「一百支」，羊绒衫也说「一百支」，但单位不一样。',tex:'oxford',c:'#a9c0d8',
  pts:[['7599683998612282787','00:03','公支：每克纱有多少米。'],['7599683998612282787','00:22','衬衫的「百支」和羊绒衫的「百支」，单位不同，不能直接比。'],['7599683998612282787','00:39','英支：每磅纱有多少个 840 码。'],['7599683998612282787','00:47','片中说法：100 公支约合 58.3 英支。同一种单位，数字越大纱越细。'],['7626158339622537844','00:18','棉吸汗，但出汗多了干得慢。'],['7626158339622537844','00:25','陆地棉和海岛棉不同，埃及长绒棉、Pima 棉都属于长绒。']],
  q:['同一种单位下，支数越大说明什么？',['纱越粗','纱越细','颜色越深'],1,'他说：同单位，数字越大纱越细。但衬衫和羊绒衫的单位不同。'],
  look:/衬衫|棉|T 恤|T恤|Polo/,adv:/衬衫|支数|青年布/},
 {k:'silk',name:'桑蚕丝',title:'桑蚕丝：看均匀，看姆米',lead:'丝光滑、凉快，也难打理。他把丝放在空调房，放在夏天，也放在大衣里面。',tex:'sheen',c:'#e2c6c0',
  pts:[['7621806814770914740','00:08','先看长丝是否均匀，这决定等级。'],['7621806814770914740','00:31','姆米数说的是单位面积的重量。'],['7621806814770914740','00:50','衬衫、吊带、裙装、外套，适合的厚薄不一样。'],['7481099871840161024','00:03','双绉两面哑光；素绉缎一面哑光、一面光亮。'],['7596729268009861288','00:36','大衣里布他首选铜氨纤维：滑，好穿脱。'],['7596729268009861288','01:17','桑蚕丝做里布，出汗后容易贴背。']],
  q:['素绉缎和双绉的区别，黑勇怎么讲？',['素绉缎一面哑光一面亮','双绉更亮','两个是同一种'],0,'双绉两面哑光；素绉缎一面哑光、一面光亮。'],
  look:/丝|缎/,adv:/丝/},
 {k:'suede',name:'麂皮和皮革',title:'麂皮和皮衣：名字不代表动物',lead:'Suede 说的是处理方式，不是哪种动物。羊皮轻，牛皮耐穿。',tex:'suede',c:'#a86f45',
  pts:[['7427511502413892899','00:00','Suede 指皮面的磨砂处理，羊皮、小牛皮、鹿皮都可以，不能只凭名字判断动物来源。'],['7398512654563773730','00:19','绒面别拿湿布擦，脏了送洗。'],['7689510481464294370','00:00','羊皮轻，牛皮耐穿。'],['7689510481464294370','02:02','皮衣要轮换穿，通风晾挂，必要时送专业机构。'],['7683542893009937145','00:11','麂皮常见烟草色、焦糖色、巧克力棕。'],['7683542893009937145','00:34','麂皮夹克配牛仔裤加白背心；通勤就配棉衬衫和灰裤。']],
  q:['Suede（麂皮）这个词说的是什么？',['一定是鹿皮','皮面的磨砂处理方式','一种人造面料'],1,'他说 Suede 是处理方式：羊皮、小牛皮、鹿皮都可以。'],
  look:/麂皮|皮夹克|皮衣|皮/,adv:/Suede|麂皮|衬衫式外套/},
 {k:'care',name:'怎么选，怎么养',title:'怎么选，怎么养',lead:'没有最好的纤维，只有合适的场景。买回来之后，衣服也要「休息」。',tex:'mix',c:'#8a9a7b',
  pts:[['7485770198180433204','00:09','棉吸汗但慢干；羊毛保暖，粗的会扎。'],['7485770198180433204','00:45','桑蚕丝光滑难打理；亚麻散热易皱；羊绒轻暖易起球。'],['7485770198180433204','01:20','涤纶适合运动；锦纶相对亲肤。按场景选。'],['7568145330672438580','00:07','针织衫叠放，不要挂，防止变形。'],['7568145330672438580','00:38','换季洗净后，用透气的棉布收纳。'],['7568145330672438580','01:05','毛衣轮换着穿，让它休整；大衣用宽肩衣架或平铺。']],
  q:['针织衫怎么收纳，黑勇的建议是？',['挂起来','叠放','塞进真空袋'],1,'他建议针织叠放防变形，换季洗净后用透气棉布收纳。'],
  look:null,adv:/洗|保养/}
]
// Illustrative fabric photos, Unsplash License (unsplash.com/license); credited on the page.
const PHOTO={"cashmere": ["engin akyurt", "YouWp12gBCQ"], "rare": ["Tijana Drndarski", "Ds4TsdS095U"], "wool": ["Victor Volkov", "kwpJY3RbObo"], "linen": ["Kateryna Hliznitsova", "2NDtPNiLcD0"], "cotton": ["Heather Green", "VYeNQq9SnnE"], "silk": ["Susan Wilkinson", "R_bv0S9MC8c"], "suede": ["Noah Kroes", "9Iju1D_znUw"], "care": ["Shiori Miyashita", "VdP7rIGWTLs"]}
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return []}}
const mark=k=>{const r=read();if(!r.includes(k)){r.push(k);try{localStorage.setItem(KEY,JSON.stringify(r))}catch{}}}
const toSec=t=>{const [m,s]=t.split(':').map(Number);return m*60+s}
function looksFor(L){
 if(!L.look)return []
 return videoEdits.map((v,j)=>({v,j})).filter(({v})=>v[4].some(p=>L.look.test(p[0]))).slice(0,3)
}
function advFor(L){return advice.map((a,i)=>({a,i})).filter(({a})=>L.adv.test(a[1]+a[3])).slice(0,4)}
function lookCard({v,j},L){
 const [url,time,occ,title,pieces]=v
 return `<article class="fbLook"><button class="fbLookArt" onclick="beginRemix(${j})" aria-label="试换单品：${esc(title)}">${wearPhoto(videoEdits[j][0])}${pieces.map(p=>'<span>'+drawPiece(p)+'</span>').join('')}</button><div><small>${occ}　·　抖音 ${time}</small><strong>${esc(title)}</strong><ul>${pieces.map(p=>'<li'+(L.look.test(p[0])?' class="fbHit"':'')+'>'+esc(p[0])+'</li>').join('')}</ul><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">看抖音原片 ↗</a></div></article>`
}
window.heiyongFabricKeys=()=>LESSONS.map(L=>L.k)
window.heiyongFabricNext=()=>{const d=read(),i=LESSONS.findIndex(L=>!d.includes(L.k));return {done:d.length,total:LESSONS.length,next:i<0?null:i,name:i<0?null:LESSONS[i].name}}
window.heiyongFabric=(n=null)=>{
 const done=read()
 if(n===null){const i=LESSONS.findIndex(L=>!done.includes(L.k));n=i<0?0:i}
 n=Math.max(0,Math.min(LESSONS.length-1,+n||0))
 const L=LESSONS[n];mark(L.k)
 const now=read(),vids=[...new Set(L.pts.map(p=>p[0]))],looks=looksFor(L),adv=advFor(L)
 show(`<div class="fbPage" id="fbPage" data-k="${L.k}">
 <div class="fbMast"><div><div class="eyebrow">FABRIC SCHOOL　·　黑勇面料课</div><p>黑勇讲面料的视频，整理成 ${LESSONS.length} 节课。每一句都附原片和时间点。</p></div>
 <div class="fbProg" aria-label="已学 ${now.length} / ${LESSONS.length} 课"><b>${now.length}</b> / ${LESSONS.length} 课<i style="--p:${now.length/LESSONS.length*100}%"></i></div></div>
 <nav class="fbSyl" aria-label="课程目录">${LESSONS.map((x,i)=>`<button ${i===n?'aria-current="page"':''} class="${now.includes(x.k)?'fbDone':''}" onclick="heiyongFabric(${i})"><small>第 ${i+1} 课</small>${x.name}</button>`).join('')}</nav>
 <section class="fbLesson">
  <figure class="fbPhoto">${PHOTO[L.k]?`<div class="fbSwatch fbImg" style="--c:${L.c};background-image:url(fabric-${L.k}.webp?v=1)" role="img" aria-label="${L.name}面料示意图"><span>${String(n+1).padStart(2,'0')}</span></div><figcaption>示意图 · 摄影：<a href="https://unsplash.com/photos/${PHOTO[L.k][1]}" target="_blank" rel="noopener noreferrer">${PHOTO[L.k][0]}</a> / Unsplash · 不是黑勇本人的衣服</figcaption>`:`<div class="fbSwatch fbTex-${L.tex}" style="--c:${L.c}" aria-hidden="true"><span>${String(n+1).padStart(2,'0')}</span></div>`}</figure>
  <div class="fbHead"><small>第 ${n+1} 课 · ${L.name}</small><h1>${L.title}</h1><p>${L.lead}</p></div>
 </section>
 <h2 class="fbH">黑勇这样讲</h2>
 <ol class="fbPts">${L.pts.map(([id,t,txt])=>`<li><a href="${V(id)}" target="_blank" rel="noopener noreferrer" title="${esc(VIDS[id]?.[0]||'')} · ${t}"><time>${t}</time><span>${esc(txt)}</span><em>${esc(VIDS[id]?.[0]||'原片')} ↗</em></a></li>`).join('')}</ol>
 <div class="fbQuiz" id="fbQuiz"><small>考考你</small><strong>${esc(L.q[0])}</strong><div>${L.q[1].map((o,i)=>`<button onclick="heiyongFabricAnswer(${n},${i},this)">${esc(o)}</button>`).join('')}</div><p hidden></p></div>
 ${looks.length?`<h2 class="fbH">这一课用得上的搭配　<span>来自黑勇的穿搭视频</span></h2><div class="fbLooks">${looks.map(x=>lookCard(x,L)).join('')}</div>`:''}
 ${adv.length?`<h2 class="fbH">相关问答</h2><ul class="fbAdv">${adv.map(({a})=>`<li><a href="${esc(a[0])}" target="_blank" rel="noopener noreferrer"><strong>${esc(a[1])}</strong><span>${esc(a[3])}</span><em>抖音 ${esc(a[6]||'')} ↗</em></a></li>`).join('')}</ul>`:''}
 <h2 class="fbH">本课原片　<span>${vids.length} 段</span></h2>
 <ul class="fbVids">${vids.map(id=>`<li><a href="${V(id)}" target="_blank" rel="noopener noreferrer"><strong>${esc(VIDS[id]?.[0]||'抖音原片')}</strong><span>${VIDS[id]?.[1]||''}</span><em>↗</em></a></li>`).join('')}</ul>
 <div class="fbPager">${n>0?`<button onclick="heiyongFabric(${n-1})">← 第 ${n} 课 · ${LESSONS[n-1].name}</button>`:'<span></span>'}${n<LESSONS.length-1?`<button class="fbNext" onclick="heiyongFabric(${n+1})">第 ${n+2} 课 · ${LESSONS[n+1].name} →</button>`:`<button class="fbNext" onclick="photoDesk()">拍一件我的衣服，看看是什么面料 →</button>`}</div>
 <small class="pkFine"><span class="pkPhoneHelp">打不开抖音原片？长按链接复制，到抖音 App 里打开。</span>内容整理自黑勇已发布的视频 · 数字为片中说法 · 护理以衣服洗标为准 · 非官方演示</small></div>`,4)
 main.querySelectorAll('#fbPage .sourceHelp').forEach(x=>x.remove())
 const syl=$('#fbPage .fbSyl'),cur=syl&&$('[aria-current]',syl);if(cur)syl.scrollLeft=cur.offsetLeft-syl.offsetLeft-(syl.clientWidth-cur.offsetWidth)/2
 window.scrollTo(0,0)
}
window.heiyongFabricAnswer=(n,i,b)=>{
 const L=LESSONS[n],box=b.closest('.fbQuiz'),p=$('p',box)
 box.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;x.className=j===L.q[2]?'fbRight':(j===i?'fbWrong':'')})
 p.hidden=false;p.textContent=(i===L.q[2]?'答对了。':'不对哦。')+L.q[3]
}
// Weekly-piece themes → the lesson that fits
const WEEK={'西装外套':2,'衬衫':4,'针织衫':0,'大衣':2,'长裤':3,'T 恤':4,'裙装':5,'包和配饰':6,'鞋':6}
function entry(){
 const tools=$('header .headTools')
 if(tools&&!$('[data-fb]',tools)){const b=document.createElement('button');b.dataset.fb='1';b.className='pkNav';b.textContent='面料课';b.onclick=()=>heiyongFabric();const pk=$('[data-pk]',tools);pk?pk.after(b):tools.prepend(b)}
 const fbNav=$('header .headTools [data-fb]');if(fbNav){if($('#fbPage'))fbNav.setAttribute('aria-current','page');else fbNav.removeAttribute('aria-current')}
 const pair=$('#main .personal .consult .pkPair')
 if(pair&&!$('.fbEntry',pair)){pair.insertAdjacentHTML('beforeend',`<button type="button" class="pkEntry fbEntry" onclick="heiyongFabric()"><span class="fbEntryArt" aria-hidden="true"><i class="fbTex-knit" style="--c:#c9a27e"></i><i class="fbTex-slub" style="--c:#d8c9a8"></i><i class="fbTex-sheen" style="--c:#e2c6c0"></i></span><span><b>黑勇面料课</b><small>羊绒、亚麻、桑蚕丝… ${LESSONS.length} 节课</small></span><em aria-hidden="true">→</em></button>`);pair.classList.add('fbTri')}
 const prof=$('#main .profile section')
 if(prof&&!$('.fbProfile',prof)){const b=document.createElement('button');b.className='outline fbProfile';b.textContent='黑勇面料课 · 已学 '+read().length+' / '+LESSONS.length;b.onclick=()=>heiyongFabric();const at=$('.wkProfile',prof)||$('.pkProfile',prof);at?at.after(b):prof.append(b)}
 const wk=$('#wkPage .wkActs')
 if(wk&&!$('.fbWk',wk)){const h=$('#wkPage .wkHeroText h1')?.textContent||'';const name=Object.keys(WEEK).find(k=>h.includes(k));if(name!==undefined){const i=WEEK[name];const b=document.createElement('button');b.className='fbWk';b.textContent='面料课：'+LESSONS[i].name+' ↗';b.onclick=()=>heiyongFabric(i);wk.append(b)}}
 const ab=$('#abPage .abShows')
 if(ab&&!$('.fbAb',ab)){ab.insertAdjacentHTML('beforeend',`<button class="abShow fbAb" onclick="heiyongFabric(0)"><strong>面料课</strong><p>本站把他讲面料的视频整理成 ${LESSONS.length} 节课，每句都附原片。</p><small>从第 1 课开始 ↗</small></button>`)}
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{entry()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
try{entry()}catch(e){console.warn(e)}
})()
