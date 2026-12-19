/* Style School (2026-12-18) · minimal layer only
   Three quiet screens on the home reel, after the hero:
   1 黑勇穿衣法 (his method, summarised)  2 风格学院 (six courses → existing features)  3 今日一课 (a daily note)
   Notes are summaries of his videos, labelled as such, not his verbatim words. */
(()=>{
if(!document.documentElement.classList.contains('mn'))return
const $=(q,r=document)=>r.querySelector(q)
const COURSES=[
 ['场合','OCCASION','去哪里，就穿成那里的样子。','今天穿什么 · 试衣间','heiyongWeather','school-occasion.webp'],
 ['面料','FABRIC','先摸，再看，再买。','面料课 · 8 节','heiyongFabric','school-fabric.webp'],
 ['颜色','COLOUR','找到最衬你的那几种颜色。','四季色彩 · 自拍测一测','seasonTest','school-colour.webp'],
 ['单品','THE PIECE','一周，讲透一件。','每周一件','heiyongWeekly','school-piece.webp'],
 ['搭配','THE LOOK','看他真穿过、真讲过的一身。','黑勇心选','heiyongPicks','school-look.webp'],
 ['练习','PRACTICE','每天六题，练出眼力。','每日挑战','magazine','school-practice.webp']
]
const NOTES=[
 ['法国亚麻','00:42','人驾驭衣服，亚麻天然的褶皱，就是松弛感。'],
 ['大衣里布怎么选','00:36','大衣里布首选铜氨纤维：滑爽、好穿脱、减少摩擦。'],
 ['Elevated basics','00:38','驼色配牛仔，藏青搭米灰；再加一点皮革和羊毛的材质对比。'],
 ['胶囊衣橱','00:31','直筒牛仔裤、乐福鞋、素 T、白衬衫，再用珠宝改变风格。'],
 ['亚麻','00:28','亚麻可以和夏季羊毛、桑蚕丝搭在一起穿。'],
 ['牛仔裤穿搭','00:25','微喇裤配紧身上衣和球鞋：小上衣，大裤子。'],
 ['松弛感','00:32','中性色、全白或全米色，配一件背心，适当露一点肤。'],
 ['安静的自信','00:54','黑色的优雅，超越季节。'],
 ['报童帽','00:51','报童帽容易搭出复古感，经典单品不会被埋没。'],
 ['去巴黎穿什么','00:38','夜里出门，黑短裙配宽西装；逛街就穿宽松针织和乐福鞋。'],
 ['Franco Mazzetti','00:46','风格与内涵在，普通的衣服也能穿得优雅。'],
 ['男士着装','00:33','蓝西装配素蓝领带；想要一点反差，就换成棕色。']
]
const SUMMER=['法国亚麻','亚麻','松弛感'],mon=new Date().getMonth()+1
const POOL=()=>NOTES.filter(n=>mon>=5&&mon<=9||!SUMMER.includes(n[0]))
const dn=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5)
const go=(f,...a)=>{const fn=window[f];if(typeof fn==='function')fn(...a)}
window.heiyongSchoolGo=i=>go(COURSES[i][4])
window.heiyongNoteGo=()=>go('heiyongSearch',POOL()[dn%POOL().length][0])
window.heiyongToSchool=()=>{const s=$('#main .mnSchool');if(s)s.scrollIntoView({behavior:'smooth'})}
function todayRows(){
 const W=window.heiyongWeatherBrief?.()
 const wx=W&&W.now!==undefined?`<b>${esc(W.city)} ${W.now}°，${W.sky}</b><span>${W.tip}</span>`:`<b>今天穿什么</b><span>${W&&W.city?esc(W.city)+' · 看今天的天气和黑勇的建议':'选你的城市，按天气看黑勇怎么穿'}</span>`
 let n=null;try{n=today.filter(i=>user().log.some(r=>r.i===i&&r.d===day)).length}catch(e){}
 const ch=`<b>今日六题${n===null?'':' · 已答 '+n+' / 6'}</b><span>${n===6?'今天答完了，明天再来':'从面料到配色，练一练眼力'}</span>`
 const wk=window.heiyongWeeklyNow?.()
 const wkr=wk?`<b>每周一件 · 第 ${wk.no} 期</b><span>这周讲：${wk.name}</span>`:''
 return [['天气',wx,'heiyongWeather'],['挑战',ch,'magazine'],wk?['本周',wkr,'heiyongWeekly']:null].filter(Boolean).map(([k,h,f])=>`<li><button onclick="${f}()"><em>${k}</em><div>${h}</div><i>→</i></button></li>`).join('')
}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const SEASON={spring:'暖春型',summer:'冷夏型',autumn:'暖秋型',winter:'冷冬型'}
function welcome(){
 const bits=[]
 try{const v=JSON.parse(localStorage.getItem('hy-wow-season'));if(v&&SEASON[v.s])bits.push(['你的颜色：'+SEASON[v.s],'seasonTest'])}catch(e){}
 const F=window.heiyongFabricNext?.();if(F&&F.done)bits.push([F.next===null?'面料课已学完':'面料课 · 下一课：'+F.name,'heiyongFabric'])
 try{const p=JSON.parse(localStorage.getItem('hy-picks-v1'))||[];if(p.length)bits.push(['收藏了 '+p.length+' 身','heiyongPicks'])}catch(e){}
 let pts=0;try{pts=user().log.length}catch(e){}
 const back=bits.length||pts>0||(window.heiyongWeatherBrief?.()||{}).city
 if(!back)return ''
 const wk=window.heiyongWeeklyNow?.();if(wk)bits.push(['本周新一件：'+wk.name,'heiyongWeekly'])
 return `<div class="mnBack"><span>欢迎回来</span>${bits.slice(0,3).map(([t,f])=>`<button onclick="${f}()">${esc(t)}</button>`).join('')}</div>`
}
function screens(){
 const N=POOL()[dn%POOL().length],d=new Date()
 return `<div class="mnScreen mnMethod"><div class="mnIn">
  <div class="mnEye mnRv">HEI YONG STYLE<span>黑勇的穿衣思路</span></div>
  <ol class="mnRules">${['先看场合。','再看面料。','最后，留一点自己的喜好。'].map((t,i)=>`<li class="mnRv" style="--d:${.12+i*.16}s"><em>${['i','ii','iii'][i]}</em>${t}</li>`).join('')}</ol>
  <p class="mnSmall mnRv" style="--d:.6s">整理自黑勇已发布的 687 段视频里反复讲的思路</p>
  <dl class="mnStats mnRv" style="--d:.7s"><div><dt>687</dt><dd>段视频</dd></div><div><dt>约 12</dt><dd>小时讲解</dd></div><div><dt>23</dt><dd>个主题</dd></div><div><dt>2022</dt><dd>年开始更新</dd></div></dl>
 </div></div>
 <div class="mnScreen mnSchool"><div class="mnIn">
  <div class="mnEye mnRv">SIX COURSES<span>六门课</span></div>
  <h2 class="mnRv" style="--d:.1s">六门课，学会穿出风格。</h2>
  <div class="mnCourses"><ol>${COURSES.map(([zh,en,line,goes,f,img],i)=>`<li class="mnRv" style="--d:${.15+i*.07}s"><button onclick="heiyongSchoolGo(${i})" data-img="${img}"><em>0${i+1}</em><b>${zh}<i>${en}</i></b><span>${line}</span><small>${goes} →</small><img data-src="${img}" alt=""></button></li>`).join('')}</ol>
  <figure class="mnPeek" aria-hidden="true">${COURSES.map(([, , , , ,img],i)=>`<img data-src="${img}" alt="" class="${i?'':'on'}">`).join('')}<figcaption>示意图</figcaption></figure></div>
 </div></div>
 <div class="mnScreen mnNote"><div class="mnIn">
  <div class="mnEye mnRv">TODAY<span>今天 · ${d.getMonth()+1} 月 ${d.getDate()} 日</span></div>
  <div class="mnToday"><div>
   <div class="mnLabel mnRv" style="--d:.1s">今日一课　<button class="hyInline" onclick="HY.open(1)">节气衣橱 ↗</button></div>
   <blockquote class="mnRv" style="--d:.15s">${N[2]}</blockquote>
   <p class="mnSmall mnRv" style="--d:.35s">《${N[0]}》${N[1]}　·　笔记整理自黑勇的视频，不是原话</p>
   <div class="mnActs mnRv" style="--d:.45s"><button onclick="heiyongNoteGo()">看这一段 →</button><button onclick="heiyongSearch()">搜他讲过的全部 687 段 →</button></div>
  </div>
  <ul class="mnDay mnRv" style="--d:.5s">${todayRows()}</ul></div>
  <button class="mnDown mnRv" style="--d:.6s" onclick="jump(1)">往下，看黑勇的视频 ↓</button>
 </div></div>`
}
let io
function lazy(root){
 const sc=$('.mnSchool',root);if(!sc)return
 const load=()=>sc.querySelectorAll('img[data-src]').forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')})
 const o=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){load();o.disconnect()}},{root,rootMargin:'0px 0px 100% 0px'});o.observe(sc)
}
function reveal(root){
 io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.2})
 root.querySelectorAll('.mnRv:not(.on)').forEach(x=>io.observe(x))
}
function peek(root){
 const fig=$('.mnPeek',root);if(!fig)return
 root.querySelectorAll('.mnCourses li button').forEach((b,i)=>b.addEventListener('mouseenter',()=>{fig.querySelectorAll('img').forEach((im,j)=>im.classList.toggle('on',i===j))}))
}
function fit(){
 const st=$('#main .stream')
 if(st&&!$('.mnMethod',st)&&st.firstElementChild){
  st.firstElementChild.insertAdjacentHTML('afterend',screens());reveal(st);peek(st);lazy(st)
 }
 const c=$('#main .consult')
 if(c&&!$('.mnKick',c)){const h=$('h1',c);if(h)h.insertAdjacentHTML('beforebegin','<div class="mnKick">HEI YONG STYLE<span>学穿衣，学风格</span></div>')}
 const more=$('#main .consult .mnMore')
 if(more&&!$('.mnBack',c)){const w=welcome();if(w)more.insertAdjacentHTML('beforebegin',w)}
 if(more&&!more.dataset.s){more.dataset.s=1;more.innerHTML='Hei Yong Style <i>↓</i>';more.onclick=()=>{const s=$('#main .mnMethod');if(s)s.scrollIntoView({behavior:'smooth'})}}
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{fit()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
try{fit()}catch(e){console.warn(e)}
})()
