/* 四季色彩 · seasonal colour test for heiyongstyle.com.
   Optional selfie: the visitor taps cheek and hair, colours are measured
   on-device in a canvas. The photo is never uploaded or stored; only the
   resulting season is saved in localStorage. Four short questions carry
   more weight than the photo, because indoor light skews colour. */
(()=>{
'use strict'
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)]
const KEY='hy-wow-season'
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}}
const keep=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}}

const SEASONS={
 spring:{name:'春',full:'暖春型',en:'SPRING',mood:'暖调 · 明亮 · 轻盈',
  intro:'你的肤色带暖黄底调，整体明亮清透。干净、有温度的颜色会让脸色更有光泽。',
  best:[['珊瑚','#F88379'],['杏色','#FBCEB1'],['暖黄','#F6C445'],['苹果绿','#8DB600'],['浅驼','#C19A6B'],['象牙白','#FFFDF0'],['绿松石','#40C4B4'],['暖粉','#F4A6A0']],
  avoid:[['纯黑','#111111'],['冷灰','#8C929B'],['酒红','#6B1F2E']],
  metal:'金色、玫瑰金',tip:'深色外套里配一件杏色或象牙白内搭，让暖色靠近脸。纯黑换成深驼或海军蓝会更柔和。'},
 summer:{name:'夏',full:'冷夏型',en:'SUMMER',mood:'冷调 · 柔和 · 雾感',
  intro:'你的肤色带粉调或冷调，对比柔和。带一点灰度的冷色最衬你，看起来温柔又高级。',
  best:[['雾蓝','#8FA9C8'],['薰衣草','#B7A6D6'],['玫瑰粉','#D8A1B5'],['灰蓝','#6E7F99'],['薄荷','#A8D5C2'],['浅灰','#C9CBCF'],['莓红','#A8456B'],['柔白','#F4F4F0']],
  avoid:[['亮橙','#F28C28'],['芥末黄','#D4A017'],['焦糖','#A0703A']],
  metal:'银色、白金',tip:'选灰蓝、雾粉这类“加了灰”的颜色。同色系深浅叠穿，比强烈撞色更适合你。'},
 autumn:{name:'秋',full:'暖秋型',en:'AUTUMN',mood:'暖调 · 浓郁 · 沉稳',
  intro:'你的肤色偏暖，气质沉稳。大地色和有质感的浓郁暖色，会让你显得高级又有气场。',
  best:[['驼色','#B18058'],['焦糖','#A0522D'],['橄榄绿','#6B7B3A'],['芥末黄','#C9A227'],['砖红','#A9482E'],['墨绿','#2F4F3A'],['奶油白','#F3E5C8'],['巧克力','#5B3A29']],
  avoid:[['冰蓝','#BFE6FF'],['荧光粉','#FF69B4'],['纯白','#FFFFFF']],
  metal:'金色、古铜',tip:'驼色大衣是你的主场。内搭用奶油白代替纯白，配饰选焦糖或砖红，整体更和谐。'},
 winter:{name:'冬',full:'冷冬型',en:'WINTER',mood:'冷调 · 高对比 · 鲜明',
  intro:'你的五官与肤色对比鲜明，底调偏冷。黑白、正红、宝蓝这类干脆的颜色最能撑起你的气场。',
  best:[['纯黑','#111111'],['纯白','#FFFFFF'],['宝蓝','#1F4FA8'],['正红','#C8102E'],['祖母绿','#00875A'],['紫红','#9B1B5A'],['冰灰','#D9DEE4'],['藏青','#1C2541']],
  avoid:[['浅驼','#C19A6B'],['亮橙','#F28C28'],['杏色','#FBCEB1']],
  metal:'银色、铂金',tip:'黑白配就很好看。一身深色时，加一抹正红或宝蓝在领口，比米色更提气色。'}
}
const ORDER=['spring','summer','autumn','winter']

const QUESTIONS=[
 ['看看手腕内侧的血管，更接近哪种颜色？',[['偏绿色',{w:2}],['偏蓝紫色',{w:-2}],['分不清',{}]]],
 ['戴金饰和银饰，哪个更衬你的脸色？',[['金色',{w:2}],['银色',{w:-2}],['都还好',{}]]],
 ['晒太阳之后，你通常会？',[['容易晒黑，很少晒红',{w:1,d:1}],['容易晒红，不太晒黑',{w:-1,d:-1}],['都会一点',{}]]],
 ['你的头发、眉毛和肤色，对比感觉是？',[['很鲜明',{c:1}],['比较柔和',{c:-1}],['说不清',{}]]]
]

/* ---- colour maths ---- */
function lab(r,g,b){
 const f=v=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92}
 const R=f(r),G=f(g),B=f(b)
 let X=(R*.4124+G*.3576+B*.1805)/.95047,Y=R*.2126+G*.7152+B*.0722,Z=(R*.0193+G*.1192+B*.9505)/1.08883
 const h=t=>t>.008856?Math.cbrt(t):7.787*t+16/116
 X=h(X);Y=h(Y);Z=h(Z)
 return[116*Y-16,500*(X-Y),200*(Y-Z)]
}
const hex2rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
function sample(ctx,x,y,rad){
 const w=ctx.canvas.width,h=ctx.canvas.height,x0=Math.max(0,Math.round(x-rad)),y0=Math.max(0,Math.round(y-rad))
 const d=ctx.getImageData(x0,y0,Math.min(w-x0,rad*2)|0||1,Math.min(h-y0,rad*2)|0||1).data,L=[],A=[],B=[]
 for(let i=0;i<d.length;i+=4){const v=lab(d[i],d[i+1],d[i+2]);L.push(v[0]);A.push(v[1]);B.push(v[2])}
 const med=a=>a.sort((p,q)=>p-q)[a.length>>1]
 return[med(L),med(A),med(B)]
}

/* ---- state for one run ---- */
let run=null
function fresh(){run={photo:null,taps:[],skin:null,hair:null,answers:[],q:0}}

function shell(inner){sheet('四季色彩',`<div class="season">${inner}</div>`)}
const dots=()=>'<div class="seasonDots">'+ORDER.map(k=>'<span><i style="background:'+SEASONS[k].best[0][1]+'"></i><i style="background:'+SEASONS[k].best[4][1]+'"></i>'+SEASONS[k].name+'</span>').join('')+'</div>'
const fine='<small class="seasonFine">依据四季色彩理论估算 · 光线会影响结果，仅供参考 · 非黑勇本人诊断</small>'

window.seasonTest=function(){
 fresh()
 const prev=load()
 shell(`<div class="eyebrow">COLOUR SEASON</div><h2>你是哪一季？</h2>
 <p>拍一张自然光下的素颜自拍，再答 4 道小题，找出最衬你的颜色。</p>${dots()}
 <div class="seasonActions">
  <label class="primary seasonPick">拍自拍<input type="file" accept="image/*" capture="user" hidden></label>
  <label class="outline seasonPick">从相册选<input type="file" accept="image/*" hidden></label>
  <button class="seasonSkip" type="button">不拍照，直接答题</button>
 </div>
 <p class="seasonPrivacy">照片只在你的手机里分析，不会上传，也不会保存。</p>
 ${prev?'<button class="seasonPrev" type="button">查看上次结果：'+SEASONS[prev.s].full+'</button>':''}${fine}`)
 const d=$('dialog.sheet')
 $$('.seasonPick input',d).forEach(inp=>inp.onchange=()=>inp.files[0]&&openPhoto(inp.files[0]))
 $('.seasonSkip',d).onclick=()=>ask()
 const p=$('.seasonPrev',d);if(p)p.onclick=()=>result(prev.s,prev.note||'',true)
}

async function openPhoto(file){
 const url=URL.createObjectURL(file)
 try{
  const img=new Image();img.src=url;await img.decode()
  const s=Math.min(1,900/Math.max(img.naturalWidth,img.naturalHeight))
  const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*s);c.height=Math.round(img.naturalHeight*s)
  c.getContext('2d',{willReadFrequently:true}).drawImage(img,0,0,c.width,c.height)
  run.photo=c
 }catch(e){console.warn(e);return toastish('这张照片打不开，换一张试试')}
 finally{URL.revokeObjectURL(url)}
 tapStep()
}
function toastish(t){const d=$('dialog.sheet .season');if(d){let m=$('.seasonMsg',d);if(!m){m=document.createElement('p');m.className='seasonMsg';m.setAttribute('role','status');d.append(m)}m.textContent=t}}

function tapStep(){
 const step=run.taps.length
 shell(`<div class="eyebrow">STEP ${step+1} / 2</div><h2>${step?'再点一下你的头发':'点一下你的脸颊'}</h2>
 <p>${step?'选头发自然光泽、颜色均匀的地方。':'选没有阴影、没有化妆的地方，比如颧骨下方。'}</p>
 <div class="seasonStage"></div>
 <div class="seasonActions"><button class="outline seasonRedo" type="button">换一张照片</button>${step?'<button class="seasonBack" type="button">重点脸颊</button>':''}</div>${fine}`)
 const d=$('dialog.sheet'),stage=$('.seasonStage',d),c=document.createElement('canvas')
 c.width=run.photo.width;c.height=run.photo.height;c.setAttribute('role','img');c.setAttribute('aria-label','你的照片，点击选择取色位置')
 const ctx=c.getContext('2d');ctx.drawImage(run.photo,0,0)
 run.taps.forEach(([x,y],i)=>mark(ctx,x,y,i))
 stage.append(c)
 c.onclick=e=>{
  if(c.dataset.done)return
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height
  const pc=run.photo.getContext('2d',{willReadFrequently:true}),rad=Math.max(4,Math.round(Math.min(c.width,c.height)*.025))
  const v=sample(pc,x,y,rad)
  if(!step&&v[0]<18)return toastish('这里太暗了，点脸上亮一点的地方')
  c.dataset.done=1
  run.taps.push([x,y]);if(step)run.hair=v;else run.skin=v
  mark(ctx,x,y,step)
  setTimeout(()=>step?ask():tapStep(),280)
 }
 $('.seasonRedo',d).onclick=()=>{run.photo=null;run.taps=[];window.seasonTest()}
 const back=$('.seasonBack',d);if(back)back.onclick=()=>{run.taps=[];run.skin=null;tapStep()}
}
function mark(ctx,x,y,i){
 const r=Math.max(10,ctx.canvas.width*.03)
 ctx.lineWidth=Math.max(3,r/4);ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke()
 ctx.lineWidth=Math.max(1.5,r/8);ctx.strokeStyle=i?'#1c1a18':'#c6613f';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke()
}

function ask(){
 const i=run.answers.length
 if(i>=QUESTIONS.length)return finish()
 const [q,opts]=QUESTIONS[i]
 shell(`<div class="eyebrow">QUESTION ${i+1} / ${QUESTIONS.length}</div><div class="seasonMeter">${QUESTIONS.map((_,j)=>'<b class="'+(j<i?'done':j===i?'now':'')+'"></b>').join('')}</div>
 <h2>${q}</h2>${opts.map((o,j)=>'<button type="button" class="pickLive seasonOpt" data-j="'+j+'"><i>'+'ABC'[j]+'</i>'+o[0]+'</button>').join('')}${fine}`)
 $$('dialog.sheet .seasonOpt').forEach(b=>b.onclick=()=>{run.answers.push(opts[+b.dataset.j][1]);ask()})
}

function finish(){
 let w=0,d=0,c=0
 run.answers.forEach(a=>{w+=a.w||0;d+=a.d||0;c+=a.c||0})
 let note=''
 if(run.skin){
  const [L,A,B]=run.skin,hue=Math.atan2(B,A)*180/Math.PI
  w+=hue>64?2:hue>58?1:hue<46?-2:hue<52?-1:0
  d+=L<60?1:L>72?-1:0
  if(run.hair){const gap=L-run.hair[0];c+=gap>48?1:gap<32?-1:0}
 }
 let s
 if(w>=0)s=d+c>0?'autumn':'spring'
 else s=c>0||d>0?'winter':'summer'
 if(Math.abs(w)<=1){
  const twin={spring:'summer',summer:'spring',autumn:'winter',winter:'autumn'}[s]
  note='你的冷暖不太明显，也可以参考'+SEASONS[twin].full+'的颜色。'
 }
 if(run.photo){run.photo.width=run.photo.height=0;run.photo=null}
 keep({s,note,d:Date.now()})
 result(s,note)
}

function nearItems(season){
 try{
  const toLab=list=>list.map(x=>lab(...hex2rgb(x[1])))
  const pal=toLab(SEASONS[season].best),bad=toLab(SEASONS[season].avoid)
  const near=(set,v)=>Math.min(...set.map(q=>Math.hypot(q[0]-v[0],q[1]-v[1],q[2]-v[2])))
  return items.map((it,p)=>{
   const v=lab(...hex2rgb(it[2]))
   return[p,near(pal,v),near(bad,v)]
  }).filter(x=>x[1]<26&&x[2]>22&&x[2]>x[1]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0])
 }catch{return[]}
}

function result(s,note,old){
 const S=SEASONS[s],near=nearItems(s)
 shell(`<div class="seasonHero" style="--s1:${S.best[0][1]};--s2:${S.best[2][1]};--s3:${S.best[4][1]}"><div class="eyebrow">${S.en}</div><div class="seasonBig">${S.name}</div><h2>你是${S.full}</h2><p class="seasonMood">${S.mood}</p></div>
 <p>${S.intro}</p>${note?'<p class="seasonNote">'+note+'</p>':''}
 <h3>最衬你的颜色</h3><div class="seasonGrid">${S.best.map(([n,h])=>'<span><i style="background:'+h+'"></i>'+n+'</span>').join('')}</div>
 <h3>可以少穿</h3><div class="seasonGrid avoid">${S.avoid.map(([n,h])=>'<span><i style="background:'+h+'"></i>'+n+'</span>').join('')}</div>
 <p class="seasonMetal">配饰金属 · ${S.metal}</p>
 <div class="styleNote seasonTip"><b>穿搭提示</b>${S.tip}</div>
 ${near.length?'<h3>试衣间里适合你的单品</h3><div class="seasonItems">'+near.map(p=>'<button type="button" onclick="piece('+p+')">'+goods(p)+'<span>'+items[p][0]+'</span></button>').join('')+'</div>':''}
 <button class="wowCardBtn seasonCard" type="button">生成海报 ↗</button>
 <div class="seasonActions"><button class="outline" type="button" onclick="this.closest('dialog').close();wardrobe()">去试衣间试试</button><button class="seasonAgain" type="button">重新测试</button></div>${fine}`)
 const d=$('dialog.sheet')
 $('.seasonAgain',d).onclick=()=>window.seasonTest()
 $('.seasonCard',d).onclick=()=>seasonCard(s)
 if(!old&&document.documentElement.classList.contains('wow'))d.querySelector('.seasonHero').classList.add('reveal')
}

function paletteCanvas(S){
 const c=document.createElement('canvas');c.width=952;c.height=720
 const x=c.getContext('2d')
 x.fillStyle='#f3ebdf';x.fillRect(0,0,952,720)
 const g=x.createLinearGradient(0,0,952,0);g.addColorStop(0,S.best[0][1]);g.addColorStop(.5,S.best[2][1]);g.addColorStop(1,S.best[4][1])
 x.fillStyle=g;x.fillRect(0,0,952,260)
 x.font='600 190px "Songti SC","STSong",serif';x.textAlign='center';x.save();x.shadowColor='#0007';x.shadowBlur=26;x.fillStyle='#fffdf7';x.fillText(S.name,476,210);x.restore();x.lineWidth=2;x.strokeStyle='#0003';x.strokeText(S.name,476,210)
 x.textAlign='left'
 S.best.forEach(([n,h],i)=>{
  const col=i%4,row=i/4|0,cx=60+col*218,cy=320+row*200
  x.fillStyle=h;x.beginPath();x.arc(cx+64,cy+64,64,0,7);x.fill();x.strokeStyle='#0002';x.lineWidth=2;x.stroke()
  x.fillStyle='#2b201b';x.font='500 30px "PingFang SC",system-ui,sans-serif';x.textAlign='center';x.fillText(n,cx+64,cy+168);x.textAlign='left'
 })
 return c
}
function seasonCard(s){
 const S=SEASONS[s]
 if(window.heiyongPoster)return window.heiyongPoster({kicker:'四季色彩 · '+S.en,label:S.en+' · 我的四季色彩',title:'我是'+S.full,sub:S.mood+' · 配饰选'+S.metal,colors:S.best.map(x=>x[1]),accent:[S.best[1][1],S.best[0][1]],points:[['最衬我的颜色',S.best.slice(0,4).map(x=>x[0]).join('、')],['穿搭提示',S.tip]],link:'https://heiyongstyle.com/?p=season',cta:'扫码，测测你是哪一季 →',file:'season',foot:'四季色彩为本站小测试，仅供参考'})
 if(!window.wowPresentCard)return
 window.wowPresentCard({source:paletteCanvas(S),kicker:'四季色彩 · '+S.en,title:'我是'+S.full,sub:S.mood+' · 配饰选'+S.metal,colors:S.best.slice(0,4).map(x=>x[1]),chips:['四季色彩','测测你是哪一季']})
}

/* ---- entry points: home, 我的 ---- */
function entry(){
 const consult=$('#main .personal .consult')
 if(consult&&!$('.seasonEntry',consult)){
  const b=document.createElement('button');b.type='button';b.className='seasonEntry'
  b.innerHTML='<span class="seasonEntryDots">'+ORDER.map(k=>'<i style="background:'+SEASONS[k].best[0][1]+'"></i>').join('')+'</span><span><b>测测你的四季色彩</b><small>自拍 + 4 道小题，找到最衬你的颜色</small></span><em aria-hidden="true">→</em>'
  b.onclick=()=>window.seasonTest()
  const at=$('.starter',consult);at?at.after(b):consult.append(b)
 }
 const prof=$('#main .profile')
 if(prof&&!$('.seasonProfile',prof)){
  const r=load(),S=r&&SEASONS[r.s]
  const html=S?`<section class="seasonProfile"><div class=eyebrow>COLOUR SEASON</div><h2>我的四季色彩</h2><p class="wowLead">${S.full} · ${S.mood}</p><div class="wowSwatches">${S.best.slice(0,5).map(x=>'<i style="background:'+x[1]+'"></i>').join('')}</div><button class=outline onclick="seasonResult()">查看我的颜色</button></section>`
   :`<section class="seasonProfile"><div class=eyebrow>COLOUR SEASON</div><h2>我的四季色彩</h2><p class="wowLead">还没测过。自拍加 4 道小题，找出最衬你的颜色。</p><button class=outline onclick="seasonTest()">测一测</button></section>`
  const after=$('.wowProfile',prof)||$('section',prof)
  if(after)after.insertAdjacentHTML('afterend',html)
 }
}
window.seasonResult=()=>{const r=load();if(r)result(r.s,r.note||'',true);else window.seasonTest()}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{entry()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
try{entry()}catch(e){console.warn(e)}
})()
