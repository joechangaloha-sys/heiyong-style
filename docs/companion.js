(()=>{
const tabs={swap:'只换一件',buy:'这件值得买吗？',qa:'黑勇答衣间',memory:'风格记忆',week:'一周穿搭',trip:'帮我收行李'}
const d=document.createElement('dialog')
d.id='hySuite';d.setAttribute('aria-label','私人造型师')
const $=q=>d.querySelector(q),btn=(a,t,c='')=>`<button class="${c}" data-do="${a}">${t}</button>`
const sel=(a,list,v,label)=>`<select aria-label="${label}" data-key="${a}">${list.map((t,i)=>`<option value="${i}" ${i===v?'selected':''}>${esc(t)}</option>`).join('')}</select>`
const scenes=['通勤','周末','约会','度假','会议','晚宴'],cat=p=>kindCode(p[1]),key=p=>p[1]+':'+p[2]
const piece=(s,c,img)=>[hues[c]+garmentTypes[s],silhouettes[s],c,null,img]
let page,profile,mode,scene=0,parts=[piece(11,4),piece(3,0),piece(6,2)],item=[piece(12,6)],own=[],pic={},result='',rate=[],mem,week=[],trip=[],packed=new Set(),faq=[],epoch=0,offset=0
const v={city:'',destination:'',days:5,meet:3,dinner:2,light:0,price:'',uses:10,fit:0,quality:0,budget:'',temp:18}
const input=(k,t,min,max)=>`<label>${t}<input data-key="${k}" value="${esc(String(v[k])).replaceAll('"','&quot;')}" ${min==null?'maxlength="45"':'type="number" min="'+min+'" max="'+max+'"'}></label>`
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function save(k,val){try{if(val)localStorage.setItem(k,JSON.stringify(val));else localStorage.removeItem(k);return true}catch{message('本机无法保存，请检查存储权限。');return false}}
function wardrobe(){
 return unique([...closetPhotos,...vault().photos].filter(x=>!x.demo&&x.kind&&x.image?.startsWith('data:image/jpeg;base64,')).map(x=>piece(x.sub||[0,1,6,10,12,14,18][x.kind],x.color,x.image)))
}
function unique(a,id=key){return [...new Map(a.map(p=>[id(p),p])).values()]}
const match=(p,a)=>a.find(t=>key(t)===key(p))
const strip=a=>a.map(p=>p.slice(0,4))
const art=a=>`<div class="rack">${a.map(p=>`<figure>${p[4]?`<img alt="" src="${p[4]}">`:drawPiece(p)}<figcaption>${esc(p[0])}${p[4]&&match(p,own)?' · 已有':''}</figcaption></figure>`).join('')}</div>`
const source=r=>r?`<details><summary>搭配灵感 · ${esc(r.title)}</summary><p>${esc(r.lesson)}</p>${videoEvidence(r)}</details>`:''
const rows=()=>bookRows.slice(0,videoEdits.length).filter(r=>mode!==1||r.pieces.every(p=>!['dress','skirt','shortskirt','tank'].includes(p[1])))
const mood=(r,i)=>r.occasion===['通勤','周末','约会','度假','通勤','约会'][i]?6:0
function preference(a,m=mem){
 return (m||[]).reduce((n,x)=>n+(x.i===2?a.some(p=>p[2]===x.c)?-12:0:x.a.filter(p=>match(p,a)).length*[3,-3,0,-1,4][x.i]),0)
}
function editor(){
 const buy=page==='buy',a=buy?item:parts
 return `<p>${buy?'拍下试穿的单品，看看衣橱里能搭出几套。':'拍一张全身照，或选出今天穿的几件。保留喜欢的，只改一处。'}</p>
 <div class="split"><section class="preview">${pic[page]?`<img class="portrait" src="${pic[page]}" alt="本次照片">`:art(a)}
 <div class="tools"><label class="file">拍照或选照片<input type="file" accept="image/*" aria-label="拍照或选照片"></label>${pic[page]?btn('remove','移除照片'):''}</div>
 ${pic[page]?`<small>请核对款式和颜色。仅点下方按钮才会发送整张照片至 DeepSeek，请先遮挡面部。</small>${btn('identify','同意发送并识别')}`:'<small>示例可编辑 · 也可手动选择款式和颜色</small>'}</section>
 <section><div class="tools">${sel('mode',cuts,mode,'版型')}${sel('scene',scenes,scene,'场合')}</div>
 ${a.map((p,i)=>`<div class="tools">${sel('shape:'+i,garmentTypes.slice(1),silhouettes.indexOf(p[1])-1,'款式')}${sel('color:'+i,hues,p[2],'颜色')}${!buy&&a.length>1?btn('del:'+i,'移除'):''}</div>`).join('')}
 ${!buy&&a.length<6?btn('add','＋ 再加一件'):''}
 ${own.length&&!buy?`<details><summary>从衣橱添加</summary>${own.map((p,i)=>btn('own:'+i,p[0])).join('')}</details>`:''}
 ${buy?`<div class="tools">${input('price','价格 ¥',0,999999)}${input('budget','预算 ¥',0,999999)}${input('uses','预计穿几次',1,999)}</div>
 <div class="tools">${sel('fit',['还没试穿','活动舒适','不合身'],v.fit,'试穿')}${sel('quality',['未核对面料','做工面料满意','做工有疑虑'],v.quality,'品质')}</div>`:''}
 ${btn('go',buy?'看看值不值得买':'看这一处怎么换','primary')}</section></div>${result}`
}
function swap(){
 const options=[]
 for(const r of rows())for(const t of r.pieces){
 const i=parts.findIndex(p=>cat(p)===cat(t))
 if(i<0||match(t,parts))continue
 const rest=parts.filter((_,j)=>i!==j),hits=rest.filter(p=>match(p,r.pieces)).length
 if(rest.length&&!hits)continue
 const a=parts.slice();a[i]=match(t,own)||t
 options.push({r,a,i,score:hits*8+mood(r,scene)+preference(a)+(match(t,own)?5:0)+(r.pieces.length===hits+1?4:0)})
 }
 const ranked=options.sort((x,y)=>y.score-x.score).filter((x,j,l)=>l.findIndex(z=>key(z.a[z.i])===key(x.a[x.i]))===j)
 const same=rows().find(r=>parts.length>=2&&parts.every(p=>match(p,r.pieces))&&mood(r,scene))
 if((same&&!offset)||!ranked.length)return `<section id="decision"><h3>${same?'今天不用换':'暂时保留原搭配'}</h3>${same?source(same):'没有找到足够相近的示例，请核对款式或颜色。'}${ranked.length?btn('next','也看看其他搭法'):''}</section>`
 const {a,i,r}=ranked[(offset-(same?1:0))%ranked.length];rate=a
 return `<section id="decision"><h3>${parts[i][0]} → ${esc(a[i][0])}</h3><p>其余照旧。${a[i][4]?'这一件衣橱里有。':'替换件为参考款。'}</p><div class="pair"><div>原搭配${art(parts)}</div><div>换后示意${art(a)}</div></div>${source(r)}${ranked.length>1?btn('next','换个建议'):''}${btn('feedback','记录感受')}</section>`
}
function buy(){
 const t=item[0],duplicate=match(t,own)
 const options=plans(scene,19,t).slice(0,3)
 const count=options.filter(x=>x.a.every(p=>p===t||match(p,own))).length
 const why=!options.length?'缺少可比搭配，请核对版型':v.fit===2?'试穿不合身':v.quality===2?'做工有疑虑':v.price&&v.budget&&+v.price>+v.budget?'超过预算':duplicate?'已有同款式、同色的衣服':!count?'现有衣橱还凑不出完整搭配':!v.fit||!v.quality?'先试穿并核对洗标、接缝和起球情况':''
 return `<section id="decision"><h3>${why?'先等等':'可以考虑入手'}</h3><p>${why} · 用已有单品能搭 ${count} 套${v.price&&v.uses?' · 每次约 ¥'+(+v.price/+v.uses).toFixed(1):''}</p><small>按已标注款式与颜色估算。未标「已有」的配搭为示例。试穿时坐下、抬手，确认松量。</small>${duplicate?art([duplicate]):''}<div class="cards">${options.map(x=>`<section>${art(x.a)}${source(x.r)}</section>`).join('')}</div></section>`
}
const feedback=['穿着舒服','太正式','不喜欢这个颜色','穿过了','愿意再穿']
function memory(){
 const a=rate.length?rate:parts
 return `<p>仅在此浏览器记住最近 30 次反馈。用于换搭、选购与行程推荐，只保存款式、颜色与感受，不保存照片。</p>
 ${!mem?btn('enable','开启本机记忆','primary'):`<h3>这套穿起来怎么样？</h3>${art(a)}<div class="tools">${feedback.map((t,i)=>i===2?'':btn('rate:'+i,t)).join('')}</div><div>少推荐这个颜色　${[...new Set(a.map(p=>p[2]))].map(c=>btn('avoid:'+c,hues[c])).join('')}</div>
 <h3>我的反馈 · ${mem.length}</h3>${mem.map((x,i)=>`<div>${feedback[x.i]} · ${x.i===2?hues[x.c]:esc(x.a.map(p=>p[0]).join('、'))}${btn('undo:'+i,'删除')}</div>`).join('')}${btn('clear','清空并关闭记忆')}`}`
}
function plans(s,temp,t,previous=[],reuse=0){
 const used=previous.flatMap(x=>x.a)
 const result=[]
 for(const r of rows()){
 let a=r.pieces.slice(),score=mood(r,s)
 if(t){
 const i=a.findIndex(p=>cat(p)===cat(t))
 if(i<0)continue
 score+=(a[i][1]===t[1]?4:0)+(a[i][2]===t[2]?4:0);a[i]=t
 }
 function fill(n,p){if(!a.some(x=>cat(x)===n))a.push(p)}
 if(!a.some(p=>cat(p)===3)){
 fill(1,piece(temp<14?3:1,1));fill(2,piece(6,2))
 }
 if(!t){
 if(s===4&&a.some(p=>['shorts','tank','sandal','shortskirt','cap'].includes(p[1])))continue
 if(temp<12)fill(4,piece(11,4))
 if(temp>26&&a.some(p=>[4].includes(cat(p))||['knit','boots'].includes(p[1])))continue
 if(temp<14&&a.some(p=>['shorts','tank','sandal','shortskirt'].includes(p[1])))continue
 if(temp>=16&&a.some(p=>p[1]==='coat'))score-=10
 }
 fill(5,piece(s===1||s===3?16:14,s===1?1:0))
 a=a.map(p=>p===t?p:match(p,own)||p)
 const id=a.map(key).sort().join()
 score+=preference(a)+a.filter(p=>p!==t&&match(p,own)).length*7-a.filter(p=>!match(p,used)).length*reuse
 score-=previous.filter(x=>x.id===id).length*14
 result.push({a,r,score,id})
 }
 return unique(result,x=>x.id).sort((a,b)=>b.score-a.score)
}
function day(s,temp,prev,other,night=false){
 const opts=plans(s,temp,null,prev,page==='trip'?(v.light?1:5):0)
 const pick=opts.find(x=>x.id!==other)||opts[0]
 return {...pick,s,temp,night}
}
function generate(temps){
 if(page==='week'){
 week=[]
 for(let i=0;i<7;i++)week.push(day([0,6].includes((new Date().getDay()+i)%7)?1:0,temps?.[i]??v.temp,week))
 }else{
 trip=[];packed.clear()
 for(let i=0;i<v.days;i++){
 trip.push({...day(i<v.meet?4:3,v.temp,trip),i})
 if(i<v.dinner)trip.push({...day(5,v.temp,trip,null,true),i})
 }
 }
}
function planner(){
 const travel=page==='trip',list=travel?trip:week
 return `<div class="tools">${sel('mode',cuts,mode,'版型')}${travel?input('destination','目的地')+input('days','天数',1,14)+input('meet','会议天数',0,14)+input('dinner','晚宴天数',0,14)+sel('light',['随身行李 · 多复穿','常规行李'],v.light,'行李'):input('city','城市（选填）')}${input('temp','白天 °C',-40,50)}</div>
 ${btn('generate',travel?'整理行李':'按设定温度安排','primary')}${travel?'':btn('weather','按城市获取七天预报 ↗') }
 <small>${travel?'会议和晚宴从首日排起，可逐日调整。':'获取预报会将城市发送至 Open-Meteo，采用每日最高气温。'}按衣橱款式与颜色匹配，其余为示意。请按风雨及体感调整。</small>
 <h3>${esc(travel?v.destination:v.forecast||'从今天开始')}</h3>
 <div class="cards">${list.map((x,i)=>{const dt=new Date();dt.setDate(dt.getDate()+i)
 return `<section><b>${travel?'第 '+(x.i+1)+' 天'+(x.night?' · 晚':' · 日'):(dt.getMonth()+1)+'/'+dt.getDate()+' 周'+'日一二三四五六'[dt.getDay()]}</b><div class="tools">${sel('plan:'+i,scenes,x.s,'场合')}<label>°C<input data-key="degree:${i}" type="number" min="-40" max="50" value="${x.temp}"></label></div>${art(x.a)}${source(x.r)}${btn('roll:'+i,'换一套')+btn('record:'+i,'记感受')}</section>`}).join('')}</div>
 ${travel&&list.length?`<h3>装箱清单 · 按款色合并</h3><small>同款只列一次，请按洗衣条件备足换洗件和贴身衣物。</small><div class="cards">${unique(list.flatMap(x=>x.a)).map(p=>`<label class="check"><input type="checkbox" value="${key(p)}" ${packed.has(key(p))?'checked':''}>${art([p])} × ${list.filter(x=>match(p,x.a)).length} 次穿搭</label>`).join('')}</div>`:''}`
}
const api='https://ai.heiyongstyle.com'
async function refresh(id){
 const res=await fetch(api+(id==null?'/answers':'/vote'),{signal:AbortSignal.timeout(9000),...(id==null?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id})})})
 if(!res.ok)throw Error()
 faq=await res.json()
 HYPlus.answers=faq.filter(x=>x.answer)
 if(id!=null)save('hy-voted-'+id,true)
}
function questions(){
 return `<p>选择你也想问的问题。只有经黑勇确认的回复才会标为「黑勇亲答」。</p>${btn('refresh','刷新答复')}${faq.map(x=>`<section class="answer"><h3>${esc(x.question)}</h3>${x.answer?'<small>黑勇亲答 · '+esc(x.date.slice(0,10))+'</small><p>'+esc(x.answer)+'</p>':(read('hy-voted-'+x.id)?'已投票':btn('vote:'+x.id,'我也想问'))+' · '+x.votes+' 人想问'}</section>`).join('')}`
}
function message(t){$('#notice').textContent=t}
function render(reset=false){
 epoch++
 const top=d.scrollTop
 d.innerHTML=`<header><strong>HEI <i>YONG</i></strong>${btn('close','关闭　×')}</header><nav>${Object.keys(tabs).map(k=>btn(k,tabs[k],page===k?'active':'')).join('')}</nav>
 <article><h2>${tabs[page]}</h2><div id="notice" role="status"></div>${page==='qa'?questions():page==='memory'?memory():['trip','week'].includes(page)?planner():editor()}</article>`
 d.scrollTop=reset?0:top
}
function open(k){
 if(!d.open){
 mode=stylePref
 if(profile!==vaultKey()){parts=[piece(11,4),piece(3,0),piece(6,2)];item=[piece(12,6)];rate=[];week=[];trip=[];packed.clear();profile=vaultKey();mode=stylePref;pic={}}
 own=wardrobe();mem=read(profile+'-taste')
 if(k==='feedback'&&currentFit)rate=currentFit.parts.filter(p=>cutLines[p.shape]).map(p=>[p.name,p.shape,p.color])
 }
 if(!d.isConnected)document.body.append(d)
 page=k==='feedback'?'memory':k;result=''
 if(page==='week'&&!week.length)generate()
 render(true)
 if(!d.open)d.showModal()
 if(page==='qa')handle('refresh')
}
window.HYPlus={open,answers:[],score:a=>Math.max(-8,Math.min(8,preference(a,read(vaultKey()+'-taste'))))}
d.addEventListener('close',()=>{if(d.open)return;epoch++;pic={};result='';d.innerHTML='';d.remove();item=strip(item);parts=strip(parts);rate=strip(rate);own=[];week=[];trip=[];packed.clear()})
async function handle(action){
 const [k,id]=action.split(':'),i=Number(id),rev=epoch
 if(k==='close')return d.close()
 if(Object.hasOwn(tabs,k)||k==='feedback')return open(k)
 const a=page==='buy'?item:parts,list=page==='trip'?trip:week
 try{
 if(k==='add'||k==='own'){if(parts.length>=6)return message('最多六件。');parts.push(k==='own'?own[i]:piece(1,1))}
 if(k==='del')parts.splice(i,1)
 if(k==='remove'){delete pic[page];if(page==='buy')item=strip(item)}
 if(k==='identify'){
 message('正在识别，请稍候…')
 const im=new Image();im.src=pic[page];await im.decode()
 if(epoch!==rev)return
 const c=document.createElement('canvas'),ratio=Math.min(1,440/Math.max(im.width,im.height));c.width=im.width*ratio;c.height=im.height*ratio;c.getContext('2d').drawImage(im,0,0,c.width,c.height)
 const data=await wardrobeApi('identify',{photos:[c.toDataURL('image/jpeg',.76)],outfit:page==='swap'})
 if(epoch!==rev)return
 const found=data.items.filter(x=>x[2]).map(x=>piece(x[2],x[1]))
 if(!found.length)throw Error();pic[page+'ok']=true
 if(page==='buy'){item=[found[0]];item[0][4]=pic.buy}else parts=found
 }
 result=''
 if(k==='go'||k==='next'){
 if(pic[page]&&!pic[page+'ok']){pic[page+'ok']=true;return message('请先核对下方款式和颜色，确认后再点一次。')}
 if(k==='go')offset=0;else offset++
 result=page==='swap'?swap():buy()
 }
 if(k==='enable'||k==='clear'||k==='rate'||k==='avoid'||k==='undo'){
 let m=(mem||[]).slice()
 if(k==='clear'){if(!confirm('删除全部穿搭反馈并关闭记忆？'))return;m=null}
 if(k==='undo')m.splice(i,1)
 if(k==='rate'||k==='avoid')m.unshift({i:k==='avoid'?2:i,c:i,a:strip(rate.length?rate:parts)})
 if(!save(profile+'-taste',m?.slice(0,30)))return
 mem=read(profile+'-taste')
 }
 if(k==='roll'){const x=list[i];list[i]={...x,...day(x.s,x.temp,list.filter(y=>y!==x),x.id,x.night)}}
 if(k==='record'){rate=list[i].a;return open('memory')}
 if(k==='generate'){
 if(page==='trip'&&Math.max(v.meet,v.dinner)>v.days)return message('会议或晚宴天数不能超过行程天数。')
 if(page==='week')v.forecast=''
 generate()
 }
 if(k==='weather'){
 if(!v.city.trim())return message('先填写城市。')
 message('正在查天气…')
 const get=async url=>(await fetch(url,{signal:AbortSignal.timeout(7500)})).json()
 const loc=(await get('https://geocoding-api.open-meteo.com/v1/search?language=zh&count=1&name='+encodeURIComponent(v.city))).results[0]
 const temps=(await get('https://api.open-meteo.com/v1/forecast?timezone=auto&daily=temperature_2m_max&latitude='+loc.latitude+'&longitude='+loc.longitude)).daily.temperature_2m_max
 if(rev!==epoch)return
 if(temps.length!==7||!temps.every(Number.isFinite))throw Error()
 v.forecast=loc.name+' · Open-Meteo';generate(temps.map(Math.round))
 }
 if(k==='vote'||k==='refresh'){message('正在连接…');await refresh(k==='vote'?i:null);if(epoch!==rev)return}
 render()
 if(result)$('#decision').scrollIntoView?.({block:'nearest'})
 if(k==='identify')message('识别完成，请核对后再试搭。')
 }catch(e){if(epoch===rev)message(k==='identify'?'识别未成功，请手动选择款式和颜色。':k==='weather'?'未取得预报，请手动设置气温。':'暂时无法连接，请稍后重试。')}
}
d.onclick=async e=>{const b=e.target.closest('[data-do]');if(b){b.disabled=true;try{await handle(b.dataset.do)}finally{b.disabled=false}}}
d.oninput=e=>{
 const el=e.target,k=el.dataset.key
 if(el.tagName==='INPUT'&&Object.hasOwn(v,k)){
 v[k]=el.type==='number'?(el.value===''&&['price','budget'].includes(k)?'':Math.round(Math.min(+el.max,Math.max(+el.min,+el.value)))):el.value
 if($('#decision'))$('#decision').remove()
 }
}
d.onchange=async e=>{
 const el=e.target,rev=epoch
 if(el.type==='file'){
 if(!el.files.length)return
 try{const p=await readPiece(el.files[0]);if(epoch!==rev)return;pic[page]=p.image;pic[page+'ok']=false
 if(page==='buy')item=[piece(12,p.color,p.image)]
 result='';render();message('请手动标注或选择识别，示例不会自动匹配照片。')
 }catch{message('请使用 24 MB 以内的照片。')}return
 }
 if(el.type==='checkbox'){if(el.checked)packed.add(el.value);else packed.delete(el.value);return}
 const [k,id]=el.dataset.key.split(':'),i=+id,n=+el.value
 if(el.tagName==='INPUT'&&Object.hasOwn(v,k)){el.value=v[k];if(page==='trip'){$('.cards')?.replaceChildren();d.querySelectorAll('.check,h3').forEach(x=>x.remove());trip=[]}return}
 result=''
 if(k==='shape'||k==='color')pic[page+'ok']=true
 if(k==='mode'){mode=n;trip=[];week=week.map(x=>day(x.s,x.temp,[]))}
 else if(k==='scene')scene=n
 else if(k==='shape'||k==='color'){
 const a=page==='buy'?item:parts,p=a[i]
 a[i]=piece(k==='shape'?n+1:silhouettes.indexOf(p[1]),k==='color'?n:p[2],page==='buy'?pic.buy:null)
 }else if(k==='plan'||k==='degree'){
 const list=page==='trip'?trip:week,x=list[i]
 list[i]={...x,...day(k==='plan'?n:x.s,k==='degree'?Math.min(50,Math.max(-40,n)):x.temp,list.filter(y=>y!==x),null,x.night)}
 }else {v[k]=n;if(k==='light')trip=[]}
 render()
}
function attach(){
 const sec=document.querySelector('#main .profile section')
 if(sec&&!sec.querySelector('.salonTools')){
 const l=document.createElement('div');l.className='salonTools'
 for(const k of ['memory','week','trip']){const b=document.createElement('button');b.textContent=tabs[k];b.onclick=()=>open(k);l.append(b)}sec.prepend(l)
 }
}
attach();new MutationObserver(attach).observe(document.querySelector('#main')||document.body,{childList:true,subtree:true})
refresh().catch(()=>{})
const start=new URLSearchParams(location.search).get('stylist')
if(Object.hasOwn(tabs,start))open(start)
})()
