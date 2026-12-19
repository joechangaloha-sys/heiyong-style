/* 今天穿什么 · what to wear today, by the weather (2026-12-18)
   The visitor picks a city (or shares their location once). Today's forecast comes from
   Open-Meteo (free, no key). The temperature picks one of six bands; each band is a set of
   points Hei Yong makes in his own Douyin videos, linked to the video and time. Rain, a big
   day–night swing and strong wind add his advice for those.
   If the weather service can't be reached (it can be slow or blocked in mainland China),
   the page asks for a rough temperature instead, so it always works.
   Location: rounded to 0.1° (about 10 km), sent only to the weather service, kept only in
   this browser's localStorage. */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const V=id=>'https://www.douyin.com/video/'+id
const KEY='hy-weather-v1',TTL=2*3600e3,TIMEOUT=6000
const VIDS={'7442194439004523816':['冬天选羊绒还是羊毛','01:29'],'7428992265898462464':['毛衣怎么穿','01:10'],'7566662471450184997':['冬天的五件外套','01:02'],'7678684002354846888':['意外之喜','00:43'],'7593674956132300514':['大衣怎么选','01:01'],'7444587432089013523':['豺狼短大衣','00:57'],'7607249702061167522':['过年大衣穿搭','00:28'],'7428623684358720825':['秋天的叠穿','01:38'],'7421508796251458868':['羊毛还是羊绒','01:34'],'7478731304536657167':['换季怎么穿','00:47'],'7482552798123478307':['风衣怎么穿','00:46'],'7515275490987379968':['叠穿','00:42'],'7633593573493313763':['春天的毛衣','01:02'],'7503576539503070498':['夏天的西装','01:01'],'7551604582243405108':['强捻羊毛','00:21'],'7672179259683942114':['温度与时尚','02:02'],'7367776482002849061':['法国亚麻','00:51'],'7513245726110158095':['夏天的穿搭','01:39'],'7555164308763200803':['去欧洲穿什么','00:46'],'7632096779139678656':['风衣','01:12']}
const CITIES=[['北京',39.9,116.4],['上海',31.23,121.47],['广州',23.13,113.26],['深圳',22.54,114.06],['杭州',30.27,120.15],['成都',30.57,104.07],['重庆',29.56,106.55],['南京',32.06,118.8],['武汉',30.59,114.3],['西安',34.34,108.94],['天津',39.13,117.2],['苏州',31.3,120.62],['长沙',28.23,112.94],['郑州',34.75,113.63],['青岛',36.07,120.38],['厦门',24.48,118.09],['沈阳',41.8,123.43],['哈尔滨',45.8,126.53],['昆明',25.04,102.71],['三亚',18.25,109.51],['香港',22.32,114.17],['台北',25.03,121.56]]
// [top of band °C, label, range text, headline, points [videoId, time, text], look-piece regex, colours]
const BANDS=[
 [0,'严寒','0° 以下','贴身羊绒，外面长大衣或羽绒服',[
  ['7442194439004523816','00:13','持续寒冷、出汗少的时候，他偏向纯羊绒。'],
  ['7428992265898462464','00:29','他自己习惯贴身穿羊绒；羊毛如果扎，里面先穿 T 恤或衬衫。'],
  ['7566662471450184997','00:48','长羊毛大衣百搭；真冷了，保暖的时髦羽绒服也是正解。'],
  ['7678684002354846888','00:18','羽绒服也可以叠在西装外面。']],/羽绒|大衣|羊绒/,['#2f3b4a','#9fb3c8']],
 [9,'冷','1–9°','一件大衣，里面羊绒或羊毛针织，再加一条围巾',[
  ['7593674956132300514','00:24','长款大衣保暖、优雅，短款利落；颜色选燕麦、米灰、藏青不会错。'],
  ['7444587432089013523','00:22','海军短大衣的领子扣起来能挡风，里面配一件渔夫毛衣。'],
  ['7607249702061167522','00:13','把毛衣披在外套上，当围巾用。'],
  ['7428623684358720825','01:03','驼色或焦糖色大衣里面，穿白色打底或蓝色牛仔衬衫，脸色更亮。']],/大衣|羊绒|围巾|毛衣/,['#4a3a2e','#c9a27e']],
 [16,'凉','10–16°','风衣或西装，里面一件羊毛针织',[
  ['7421508796251458868','00:00','换季选羊毛：白天干爽，晚上也暖。'],
  ['7442194439004523816','00:34','江浙沪、广东这种有温差的换季天，他偏向羊毛或混纺，而不是纯羊绒。'],
  ['7478731304536657167','00:19','西装再搭一件羊绒衫。'],
  ['7482552798123478307','00:21','卡其风衣里面，配浅蓝或牛仔衬衫。']],/风衣|西装|针织|羊毛/,['#5a4a33','#d8c3a0']],
 [23,'舒服','17–23°','衬衫或 Polo，包里备一件开衫',[
  ['7515275490987379968','00:15','天暖选棉和丝，早晚凉了换羊毛。'],
  ['7515275490987379968','00:23','进空调房，加一件针织开衫。'],
  ['7633593573493313763','00:22','开衫可以单穿、打底，也能罩在裙子外面。'],
  ['7482552798123478307','00:28','没风的时候，风衣敞开穿。']],/衬衫|开衫|Polo|针织/,['#3e5a4c','#b9d0bf']],
 [28,'暖','24–28°','亚麻或夏季羊毛，外套要轻',[
  ['7515275490987379968','00:30','外套用亚麻或夏季羊毛。'],
  ['7503576539503070498','00:17','强捻羊毛毛羽少、间隙大，做成夏天的西装更凉快。'],
  ['7551604582243405108','00:11','强捻羊毛手感干爽、透风。'],
  ['7503576539503070498','00:56','热天选无里衬、无结构的亚麻西装。']],/亚麻|T 恤|T恤|短袖|衬衫/,['#7a5a2a','#ecd59a']],
 [99,'热','29° 以上','亚麻、桑蚕丝、钩针，越透风越好',[
  ['7672179259683942114','00:53','高温天可以穿亚麻、钩针和桑蚕丝。'],
  ['7672179259683942114','01:29','真丝衬衫配牛仔裤；或者宽亚麻衬衫里面穿真丝吊带。'],
  ['7367776482002849061','00:32','亚麻夏天凉快，天然的褶皱就是松弛感。'],
  ['7513245726110158095','01:26','桑蚕丝长裤，配背心或衬衫。']],/亚麻|丝|短裤|T 恤|T恤/,['#8a3a22','#f2b98a']]
]
const EXTRA={
 rain:['今天有雨',[['7555164308763200803','00:12','下雨天，选带帽的防雨外套，配防水鞋或切尔西靴。'],['7632096779139678656','00:13','经典风衣本来就是为挡雨设计的。']]],
 snow:['今天有雪',[['7555164308763200803','00:17','防水鞋或切尔西靴，比皮鞋稳妥。'],['7566662471450184997','00:48','保暖的羽绒服，也可以穿得时髦。']]],
 swing:['早晚温差大',[['7428623684358720825','00:00','昼夜、室内外温差大，就靠叠穿。'],['7515275490987379968','00:05','一层一层穿：热了脱一层，冷了加一层。']]],
 wind:['风大',[['7632096779139678656','00:49','风大时，扣上风衣的防风扣、竖起领子。']]]
}
const SKY=c=>c===0?'晴':c<=2?'晴间多云':c===3?'阴':c<=48?'有雾':c<=57?'毛毛雨':c<=67?'有雨':c<=77?'有雪':c<=82?'阵雨':c<=86?'阵雪':'雷雨'
const ICON=c=>c<=1?'☀︎':c<=3?'☁︎':c<=48?'≋':c<=67||(c>=80&&c<=82)?'☂︎':c<=77||c<=86?'❄︎':'☈'
const bandOf=t=>BANDS.findIndex(b=>t<=b[0])
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}}
const save=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch{}}
const near=(la,lo)=>{let best=null,d=1e9;for(const c of CITIES){const x=(c[1]-la)**2+((c[2]-lo)*Math.cos(la*Math.PI/180))**2;if(x<d){d=x;best=c}}return Math.sqrt(d)*111<60?best[0]:null}

async function forecast(la,lo){
 const u=`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code,wind_speed_10m_max&timezone=auto&forecast_days=1`
 const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),TIMEOUT)
 try{const r=await Promise.race([fetch(u,{signal:ctl.signal}),new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),TIMEOUT+200))]);if(!r.ok)throw new Error(r.status);const j=await r.json();const d=j.daily
  return {now:Math.round(j.current.temperature_2m),code:j.current.weather_code,hi:Math.round(d.temperature_2m_max[0]),lo:Math.round(d.temperature_2m_min[0]),rain:d.precipitation_probability_max[0]??0,dcode:d.weather_code[0],wind:Math.round(d.wind_speed_10m_max[0]),at:Date.now()}}
 finally{clearTimeout(t)}
}
const pt=([id,t,txt])=>`<li><a href="${V(id)}" target="_blank" rel="noopener noreferrer"><time>${t}</time><span>${esc(txt)}</span><em>《${esc(VIDS[id][0])}》 ↗</em></a></li>`
function looksFor(re){return (typeof videoEdits!=='undefined'?videoEdits:[]).map((v,j)=>({v,j})).filter(({v})=>v[4].some(p=>re.test(p[0]))).slice(0,3)}
function lookCard({v,j},re){
 const [url,time,occ,title,pieces]=v
 return `<article class="fbLook"><button class="fbLookArt" onclick="beginRemix(${j})" aria-label="试换单品：${esc(title)}">${wearPhoto(videoEdits[j][0])}${pieces.map(p=>'<span>'+drawPiece(p)+'</span>').join('')}</button><div><small>${occ}　·　抖音 ${time}</small><strong>${esc(title)}</strong><ul>${pieces.map(p=>'<li'+(re.test(p[0])?' class="fbHit"':'')+'>'+esc(p[0])+'</li>').join('')}</ul><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">看抖音原片 ↗</a></div></article>`
}
const cityRow=cur=>`<div class="wxCities" role="list">${`<button class="wxLoc" onclick="heiyongWeatherLocate()">◎ 用我的位置</button>`}${CITIES.map(c=>`<button role="listitem" ${c[0]===cur?'aria-current="true"':''} onclick="heiyongWeatherCity('${c[0]}')">${c[0]}</button>`).join('')}</div>`
const bandRow=cur=>`<div class="wxBands">${BANDS.map((b,i)=>`<button ${i===cur?'aria-current="true"':''} onclick="heiyongWeatherBand(${i})">${b[2]}</button>`).join('')}</div>`

function page(body){
 show(`<div class="wxPage" id="wxPage">${body}<small class="pkFine"><span class="pkPhoneHelp">打不开抖音原片？长按链接复制，到抖音 App 里打开。</span>建议整理自黑勇已发布的视频，按气温挑选，不是他本人为今天写的 · 天气数据：Open-Meteo · 位置只用来查天气，约 10 公里精度，只存在你的手机里 · 非官方演示</small></div>`,4)
 main.querySelectorAll('#wxPage .sourceHelp').forEach(x=>x.remove())
}
function render(st){
 const w=st.w,i=w?bandOf(Math.round((w.hi*2+w.lo)/3)):st.band,B=BANDS[i]
 const ex=[]
 if(w){const c=w.dcode;if((c>=71&&c<=77)||c===85||c===86)ex.push('snow');else if(w.rain>=50||(c>=51&&c<=67)||(c>=80&&c<=82)||c>=95)ex.push('rain');if(w.hi-w.lo>=8)ex.push('swing');if(w.wind>=30)ex.push('wind')}
 const looks=looksFor(B[5])
 const sky=w?`<div class="wxSky"><span class="wxIcon" aria-hidden="true">${ICON(w.dcode)}</span><b>${w.now}°</b><div><strong>${esc(st.name)} · 今天${SKY(w.dcode)}</strong><span class="wxRange">${w.lo}° – ${w.hi}°${w.rain?` · 降水概率 ${w.rain}%`:''}${w.wind>=20?` · 风 ${w.wind} km/h`:''}</span></div></div>`
  :`<div class="wxSky"><span class="wxIcon" aria-hidden="true">≈</span><b>${B[2]}</b><div><strong>${st.name?esc(st.name)+' · ':''}按你选的气温</strong><span class="wxRange">${st.failed?'天气服务这次没连上，先按你选的来':'想看实时天气，选一个城市'}</span></div></div>`
 page(`<section class="wxHero" style="--a:${B[6][0]};--b:${B[6][1]}">
  <div class="eyebrow">TODAY　·　今天穿什么</div>
  ${sky}
  <h1><span class="wxTag">${B[1]}</span>${B[3]}</h1>
 </section>
 <h2 class="fbH">黑勇这样讲　<span>点一条，看他在视频里怎么说</span></h2>
 <ol class="fbPts wxPts">${B[4].map(pt).join('')}</ol>
 ${ex.map(k=>`<h2 class="fbH wxExtra">${EXTRA[k][0]}</h2><ol class="fbPts wxPts">${EXTRA[k][1].map(pt).join('')}</ol>`).join('')}
 ${looks.length?`<h2 class="fbH">今天用得上的搭配　<span>来自黑勇的穿搭视频</span></h2><div class="fbLooks">${looks.map(x=>lookCard(x,B[5])).join('')}</div>`:''}
 <h2 class="fbH">换个城市</h2>${cityRow(st.name)}
 <h2 class="fbH">不准？自己选今天的气温</h2>${bandRow(i)}`)
 window.scrollTo(0,0)
}
function ask(msg){
 page(`<section class="wxHero wxAsk" style="--a:#4a3a2e;--b:#c9a27e"><div class="eyebrow">TODAY　·　今天穿什么</div><h1>今天穿什么？<span class="wxSub">选你在的城市，按今天的天气，看黑勇在视频里怎么讲。</span></h1></section>
 ${msg?`<p class="wxMsg">${msg}</p>`:''}
 <h2 class="fbH">你在哪个城市</h2>${cityRow('')}
 <h2 class="fbH">或者直接选今天大概多少度</h2>${bandRow(-1)}`)
 window.scrollTo(0,0)
}
function loading(name){page(`<section class="wxHero wxAsk" style="--a:#4a3a2e;--b:#c9a27e"><div class="eyebrow">TODAY　·　今天穿什么</div><h1>正在查${esc(name)}今天的天气…</h1></section>`)}
async function go(name,la,lo){
 const s=read()
 if(s.w&&s.name===name&&Date.now()-s.w.at<TTL){render(s);return}
 loading(name)
 try{const w=await forecast(la,lo);const st={name,la,lo,w};save(st);if($('#wxPage'))render(st);entry()}
 catch(e){save({name,la,lo});if($('#wxPage'))ask(`没能连上天气服务（在中国大陆有时会这样）。直接选一下今天大概多少度，一样能看黑勇的建议。`)}
}
window.heiyongWeather=()=>{const s=read();if(s.name&&s.la!=null)go(s.name,s.la,s.lo);else ask('')}
window.heiyongWeatherCity=n=>{const c=CITIES.find(x=>x[0]===n);if(c)go(c[0],c[1],c[2])}
window.heiyongWeatherBand=i=>{const s=read();render({name:s.name||'',band:i,failed:s.name&&!s.w})}
window.heiyongWeatherLocate=()=>{
 if(!navigator.geolocation){ask('这个浏览器拿不到位置，选一个城市吧。');return}
 loading('你所在地')
 navigator.geolocation.getCurrentPosition(p=>{const la=Math.round(p.coords.latitude*10)/10,lo=Math.round(p.coords.longitude*10)/10;go(near(la,lo)||'你所在地',la,lo)},
  ()=>ask('没拿到位置（可能没有授权）。选一个城市也一样。'),{timeout:8000,maximumAge:36e5})
}
window.heiyongWeatherBrief=()=>{const s=read();if(!(s.w&&Date.now()-s.w.at<TTL))return s.name?{city:s.name}:null;const w=s.w,B=BANDS[bandOf(Math.round((w.hi*2+w.lo)/3))];return {city:s.name,now:w.now,lo:w.lo,hi:w.hi,sky:SKY(w.dcode),tip:B[3]}}
function line(){const s=read();if(s.w&&Date.now()-s.w.at<TTL){const w=s.w;return `<span aria-hidden="true">${ICON(w.dcode)}</span> ${esc(s.name)} ${w.now}°，${SKY(w.dcode)} · <u>看黑勇今天怎么穿 →</u>`}return `<span aria-hidden="true">☀︎</span> 按今天的天气 · <u>看黑勇怎么穿 →</u>`}
function entry(){
 const h1=$('#main .personal .consult h1')
 if(h1){let p=$('#main .personal .consult .wxLine');if(!p){p=document.createElement('button');p.type='button';p.className='wxLine';p.onclick=()=>heiyongWeather();h1.after(p)}
  const t=line();if(p.innerHTML!==t)p.innerHTML=t}
 const prof=$('#main .profile section')
 if(prof&&!$('.wxProfile',prof)){const b=document.createElement('button');b.className='outline wxProfile';b.textContent='今天穿什么 · 按天气';b.onclick=()=>heiyongWeather();const at=$('.srProfile',prof)||$('button.outline',prof);at?at.before(b):prof.append(b)}
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{entry()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
try{entry()}catch(e){console.warn(e)}
})()
