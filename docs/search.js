/* 搜黑勇讲过的 · search everything he has said (2026-12-18)
   talks.json holds one row per Douyin video: [id, title, topic, length, tags, [[time, text]…]].
   The text is this site's summary of each video (from outputs/黑勇-逐片复核进度.csv, built by
   the scratch build.py; reviewer remarks removed). Videos not yet reviewed have no text and match
   on title and hashtags only. Loaded the first time someone searches. */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const V=id=>'https://www.douyin.com/video/'+id
let DB=null,loading=null
const load=()=>DB?Promise.resolve(DB):(loading||=fetch('talks.json?v=1').then(r=>r.json()).then(d=>{DB=d.map(([id,title,topic,len,tags,segs])=>{const n=s=>(s||'').toLowerCase().replace(/\s+/g,'');return {id,title:title||topic||'抖音视频',topic,len,tags,segs,nt:n(title),np:n(topic),ng:n(tags),ns:segs.map(([,x])=>n(x)),date:dateOf(id)}});augment();return DB}))
// Fold in the site's own write-ups: Q&A (advice) and outfit notes (videoEdits), by video id.
function augment(){
 const by=new Map(DB.map(d=>[d.id,d])),n=x=>(x||'').toLowerCase().replace(/\s+/g,'')
 const add=(url,t,txt,title)=>{const id=(url.match(/video\/(\d+)/)||[])[1];if(!id)return;let d=by.get(id);if(!d){d={id,title:title||'抖音视频',topic:'',len:'',tags:'',segs:[],nt:n(title),np:'',ng:'',ns:[],date:dateOf(id)};DB.push(d);by.set(id,d)}d.segs.unshift([t||'',txt]);d.ns.unshift(n(txt));if(!d.np){d.topic=title;d.np=n(title)}}
 try{advice.forEach(([url,q,keys,h,body,,time])=>add(url,time,q+' '+h+'。'+body,q))}catch{}
 try{videoEdits.forEach(([url,time,occ,title,pieces,lesson,detail])=>add(url,time,occ+'：'+title+'。'+pieces.map(p=>p[0]).join('、')+'。'+(detail||lesson||''),title))}catch{}
}
const dateOf=id=>{try{return new Date(Number(BigInt(id)>>32n)*1000)}catch{return null}}
const ym=d=>d?d.getFullYear()+'年'+(d.getMonth()+1)+'月':''
const SYN={lp:'loropiana','loro piana':'loropiana','诺悠翩雅':'loropiana','罗意威':'loewe','普拉达':'prada','香奈儿':'chanel','迪奥':'dior','爱马仕':'爱马仕',hermes:'爱马仕','杰尼亚':'杰尼亚',zegna:'杰尼亚',cashmere:'羊绒',linen:'亚麻',silk:'丝',wool:'羊毛',suede:'麂皮',denim:'牛仔',suit:'西装',coat:'大衣',shirt:'衬衫','the row':'therow','miu miu':'miumiu','老钱':'老钱风','静奢':'静奢','安静的奢华':'静奢',blazer:'西装'}
const STOP=/穿什么|穿啥|怎么穿|怎么搭|搭什么|配什么|怎么配|怎么样|怎么|什么|如何|怎样|能不能|可不可以|要不要|有没有|为什么|哪些|哪个|一下|黑勇|老师|讲过|说过|请问|我想|应该|适合|可以|的|了|吗|呢|啊|吧|呀|[？?！!，,。.、]/g
function terms(q){
 let raw=q.toLowerCase().trim()
 Object.entries(SYN).forEach(([k,v])=>{if(raw.includes(k))raw=raw.split(k).join(' '+v+' ')})
 const words=raw.replace(STOP,' ').split(/\s+/).flatMap(w=>w.length>=4?w.split(/配|和|与|还是|跟|或者/):[w]).filter(w=>w.length>0)
 const out=new Set()
 words.forEach(w=>{out.add(w);if(/[\u4e00-\u9fff]/.test(w)&&w.length>2)for(let i=0;i<w.length-1;i++)out.add(w.slice(i,i+2))})
 return {words,all:[...out]}
}
function score(doc,t){
 let s=0,best=-1,bestS=0,hit=new Set()
 const field=(txt,w)=>{let v=0;t.all.forEach(x=>{if(x.length&&txt.includes(x)){v+=w*(t.words.includes(x)?x.length*2:1);hit.add(x)}});return v}
 s+=field(doc.nt,6)+field(doc.np,5)+field(doc.ng,4)
 doc.ns.forEach((x,i)=>{const v=field(x,2);s+=v*.6;if(v>bestS){bestS=v;best=i}})
 // every typed word should appear somewhere for a strong match
 const all=doc.nt+doc.np+doc.ng+doc.ns.join('')
 const present=w=>{if(all.includes(w))return true;if(w.length<3||!/[\u4e00-\u9fff]/.test(w))return false;let n=0;for(let i=0;i<w.length-1;i++)if(all.includes(w.slice(i,i+2)))n++;return n>=Math.ceil((w.length-1)/2)}
 const missing=t.words.filter(w=>!present(w)).length
 if(missing)s*=t.words.length>1?.35:(t.all.length>1?.5:0)
 return {s,best,hit}
}
function mark(txt,hit){
 let h=esc(txt);[...hit].sort((a,b)=>b.length-a.length).forEach(x=>{if(x.length<1)return;const re=new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');h=h.replace(re,m=>'\u0001'+m+'\u0002')});return h.replace(/\u0001+/g,'<mark>').replace(/\u0002+/g,'</mark>').replace(/<mark><\/mark>/g,'')
}
function search(q){
 const t=terms(q);if(!t.all.length)return []
 return DB.map(d=>({d,...score(d,t)})).filter(r=>r.s>0).sort((a,b)=>b.s-a.s||b.d.date-a.d.date)
}
const SUGG=['羊绒起球','婚礼穿什么','Loro Piana','亚麻会皱','西装配牛仔裤','风衣','老钱风','The Row','大衣怎么选','配色','乐福鞋','出差'];
function result(r,i){
 const d=r.d,segs=d.segs
 const pick=r.best>=0?[r.best,...segs.map((_,j)=>j).filter(j=>j!==r.best&&[...r.hit].some(x=>d.ns[j].includes(x)))].slice(0,2):segs.length?[0]:[]
 return `<li class="srItem"><a href="${V(d.id)}" target="_blank" rel="noopener noreferrer">
 <div class="srTop"><strong>${mark(d.title,r.hit)}</strong><small>${ym(d.date)}${d.len?'　·　'+esc(d.len):''}</small></div>
 ${d.topic&&d.topic!==d.title?`<div class="srTopic">${mark(d.topic,r.hit)}</div>`:''}
 ${pick.length?`<ul class="srSegs">${pick.sort((a,b)=>a-b).map(j=>`<li>${segs[j][0]?`<time>${segs[j][0]}</time>`:''}<span>${mark(segs[j][1],r.hit)}</span></li>`).join('')}</ul>`:`<p class="srBare">这段还没有整理文字，按标题和话题找到。</p>`}
 <em>看抖音原片${pick.length&&segs[pick[0]][0]?' · 从 '+segs[pick[0]][0]+' 起':''} ↗</em></a>
 ${d.tags?`<div class="srTags">${d.tags.split(' ').slice(0,4).map(g=>`<button onclick="heiyongSearch('${esc(g).replace(/'/g,'')}')">#${esc(g)}</button>`).join('')}</div>`:''}</li>`
}
let last=[],shown=0,sortNew=false
function render(q){
 const box=$('#srResults');if(!box)return
 if(!q.trim()){box.innerHTML='';return}
 last=search(q);if(sortNew)last=[...last].sort((a,b)=>b.d.date-a.d.date);shown=Math.min(20,last.length)
 box.innerHTML=last.length?`<div class="srBar"><span>在 ${DB.length} 段视频里找到 <b>${last.length}</b> 段</span><span class="srSort"><button aria-pressed="${!sortNew}" onclick="heiyongSearchSort(false)">最相关</button><button aria-pressed="${sortNew}" onclick="heiyongSearchSort(true)">最新</button></span></div><ol class="srList">${last.slice(0,shown).map(result).join('')}</ol>${last.length>shown?'<button class="srMore" onclick="heiyongSearchMore()">再看 '+Math.min(20,last.length-shown)+' 段</button>':''}`
 :`<div class="srEmpty"><strong>没找到「${esc(q)}」</strong><p>换个说法试试，比如单品、面料、品牌或场合。也可以把问题留给直播间。</p><div class="srSugg">${SUGG.slice(0,6).map(s=>`<button onclick="heiyongSearch('${s}')">${s}</button>`).join('')}</div><button class="outline" onclick="questionBox()">写一条直播提问 ↗</button></div>`
 main.querySelectorAll('#srPage .sourceHelp').forEach(x=>x.remove())
}
window.heiyongSearchSort=v=>{sortNew=v;render($('#srInput')?.value||'')}
window.heiyongSearchMore=()=>{const ol=$('#srResults .srList');const add=last.slice(shown,shown+20);shown+=add.length;ol.insertAdjacentHTML('beforeend',add.map(result).join(''));const m=$('#srResults .srMore');if(shown>=last.length)m.remove();else m.textContent='再看 '+Math.min(20,last.length-shown)+' 段';main.querySelectorAll('#srPage .sourceHelp').forEach(x=>x.remove())}
window.heiyongSearch=(q='')=>{
 if(!$('#srPage')){show(`<div class="srPage" id="srPage">
 <div class="eyebrow">SEARCH　·　搜黑勇讲过的</div>
 <h1>他讲过的，都能搜到</h1>
 <p class="srLead">在黑勇的 687 段抖音视频里找：单品、面料、品牌、场合。每一条都带时间点和原片。</p>
 <form class="srForm" role="search" onsubmit="event.preventDefault();heiyongSearch(this.elements.q.value)"><input id="srInput" name="q" type="search" maxlength="40" autocomplete="off" enterkeyhint="search" placeholder="比如：羊绒起球、婚礼穿什么、Loro Piana" aria-label="搜黑勇讲过的"><button>搜索</button></form>
 <div class="srSugg" aria-label="大家常搜">${SUGG.map(s=>`<button onclick="heiyongSearch('${s}')">${s}</button>`).join('')}</div>
 <div id="srResults" aria-live="polite"></div>
 <small class="pkFine"><span class="pkPhoneHelp">打不开抖音原片？长按链接复制，到抖音 App 里打开。</span>文字是本站依据视频整理的摘要，不是黑勇原话 · 时间点供参考 · 还有 ${'178'} 段视频只按标题搜索 · 非官方演示</small></div>`,4);window.scrollTo(0,0)}
 const inp=$('#srInput');inp.value=q;sortNew=false
 const box=$('#srResults')
 if(!q.trim()){setTimeout(()=>inp.focus({preventScroll:true}),50);box.innerHTML='';return}
 box.innerHTML='<p class="srWait">正在翻他的视频…</p>'
 load().then(()=>render(q)).catch(()=>{box.innerHTML='<p class="srWait">没能载入视频索引，请稍后再试。</p>'})
 inp.blur()
}
// Inline: under an answer or a "no answer" sheet, show what he has said about it.
function inline(dialog){
 const echo=$('.echo',dialog);const q=(echo?.textContent||'').trim()
 if(!q||dialog.dataset.sr===q)return;dialog.dataset.sr=q
 load().then(()=>{
  const res=search(q).slice(0,3);$('.srInline',dialog)?.remove();if(!res.length)return
  const at=$('.styleNote',dialog)||echo
  at.insertAdjacentHTML('afterend',`<section class="srInline"><h3>黑勇在视频里还讲过</h3><ol class="srList">${res.map(result).join('')}</ol><button class="outline" onclick="heiyongSearch(${JSON.stringify(q).replace(/"/g,'&quot;')})">在 687 段视频里搜「${esc(q)}」 ↗</button></section>`)
  dialog.querySelectorAll('.srInline .sourceHelp').forEach(x=>x.remove())
 }).catch(()=>{})
}
const ICON='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>'
function entry(){
 document.querySelectorAll('.headTools').forEach(t=>{if(!$('.srNav',t)){const b=document.createElement('button');b.className='srNav';b.setAttribute('aria-label','搜黑勇讲过的');b.innerHTML=ICON+'<span>搜索</span>';b.onclick=()=>heiyongSearch();t.prepend(b)}})
 const sn=$('header .headTools .srNav');if(sn){if($('#srPage'))sn.setAttribute('aria-current','page');else sn.removeAttribute('aria-current')}
 const st=$('#main .personal .consult .starter')
 if(false&&st&&!$('.srStart',st)){const b=document.createElement('button');b.className='srStart';b.innerHTML='⌕ 搜他讲过的';b.onclick=()=>heiyongSearch();const last=st.lastElementChild;last?st.insertBefore(b,last):st.append(b)}
 const prof=$('#main .profile section')
 if(prof&&!$('.srProfile',prof)){const b=document.createElement('button');b.className='outline srProfile';b.textContent='搜黑勇讲过的 · 687 段视频';b.onclick=()=>heiyongSearch();prof.querySelector('button.outline')?.before(b)}
 const clips=$('#main .clipsReel .clNav')
 if(clips&&!$('.srClips',clips)){const b=document.createElement('button');b.className='srClips';b.textContent='搜一搜 ⌕';b.onclick=()=>heiyongSearch();clips.prepend(b)}
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{entry()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
new MutationObserver(()=>{try{entry();document.querySelectorAll('dialog.sheet[open]').forEach(d=>{if($('.echo',d))inline(d)})}catch(e){console.warn(e)}}).observe(document.body,{childList:true,subtree:true,characterData:true})
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea/i.test(document.activeElement?.tagName||'')&&!document.querySelector('dialog[open]')){e.preventDefault();heiyongSearch()}})
try{entry()}catch(e){console.warn(e)}
})()
