window.HY=(()=>{
function draw(c,i){return `<svg viewBox="0 0 200 148" aria-hidden="true"><defs><linearGradient id="w${i}" x2="1" y2=".4"><stop stop-color="#aa7952"/><stop offset=".43" stop-color="#d0a178"/><stop offset=".57" stop-color="#94613d"/><stop offset="1" stop-color="#c5956b"/></linearGradient><pattern id="t${i}" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3L3 0" stroke="#fff" opacity=".18" stroke-width=".7"/></pattern></defs>
<path fill="url(#w${i})" d="M0 0H200V148H0Z"/><path d="M45 0L85 148H117L155 0" fill="${c}"/>
<path fill="#301c0c" opacity=".24" d="M67 0L100 77L133 0"/><path fill="#faf5eb" d="M73 0L100 57L127 0"/>
<path fill="none" stroke="#473321" opacity=".23" d="M94 49V148M106 49V148M65 0L82 31L63 66L47 6M135 0L118 31L137 66L153 6"/>
<g fill="#f6f0e7" stroke="#8f806f" stroke-width=".6"><circle cx="100" cy="84" r="3.7"/><circle cx="100" cy="127" r="3.7"/></g>
<path fill="#58371c" opacity=".35" d="M48 0H55L91 148H78L15 60L35 46L16 42ZM152 0H145L109 148H122L185 60L165 46L184 42Z"/>
<path fill="#c89970" stroke="#80542f" stroke-width=".65" d="M36 0H51L86 148H78L12 58L35 44L10 38ZM164 0H149L114 148H122L188 58L165 44L190 38Z"/>
<path d="M43 47L16 38L39 2M20 60L77 138M157 47L184 38L161 2M180 60L123 138" fill="none" stroke="#eed4b5" stroke-width=".8" stroke-dasharray="2 1"/><path fill="url(#t${i})" d="M0 0H200V148H0Z"/></svg>`}
const $=s=>document.querySelector(s), tabs=['只改一处','节气衣橱','三件一样，一件是你']
let dialog,previous,selected,active=0,choice=1
function prompt(i){
 const input=$('.consult input[name=topic]'),lead=i?'我要去':'我有一件'
 if(!input)return
 const rest=input.value.replace(/^(我有一件|我要去)/,'')
 input.value=(lead+rest).slice(0,input.maxLength)
 input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();input.setSelectionRange(lead.length,input.value.length)
}
function close(){dialog?.close()}
function open(n){
 if(!dialog?.open){
  previous=document.activeElement
  dialog=document.createElement('dialog');dialog.className='hyIssue';dialog.setAttribute('aria-label','穿搭手记')
  document.body.append(dialog)
  const own=dialog
  dialog.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();own.close()}}
  own.onclose=()=>{own.remove();if(own===dialog){previous?.focus?.({preventScroll:true});selected=null}}
  own.onclick=e=>{if(e.target===own)own.close()}
  document.querySelectorAll('#main video').forEach(v=>v.pause())
  dialog.showModal()
 }
 dialog.innerHTML='<article><div class="hyTop"><b>HEI <i>YONG</i>　/　穿搭手记</b><button aria-label="关闭手记" onclick="HY.close()">×</button></div><div class="hyTabs">'+tabs.map((t,i)=>'<button aria-pressed="'+(i===n)+'" onclick="HY.open('+i+')">'+t+'</button>').join('')+'</div><div id="hyBody"></div></article>'
 if(n===0)lesson(active,read('lesson'+active)??choice)
 if(n===1)season()
 if(n===2)personal()
 dialog.scrollTop=0
 dialog.querySelector('.hyTabs [aria-pressed=true]').focus({preventScroll:true})
}
const lessons=[
 ['驼色大衣，领口留什么颜色？','7456469682795646260','驼色系搭配','look-0.webp',[
 ['暖白','00:00','暖白接住大衣的驼色。喜欢柔和的层次，可以先从这一组试起。','#f5ead6'],
 ['浅蓝','00:16','如果暖驼贴脸显黄，露出一点浅蓝衬衫领，把清凉的颜色放在脸旁。','#9ab4c9'],
 ['冷灰','00:31','一暖一冷，两种中性色也能分出层次。试着把大衣敞开一点，露出更多灰色。','#949ba2']]],
 ['坐下时，西装扣要解开吗？','7503577259660496163','西装怎么扣','school-occasion.webp',[
 ['站着','00:14','单排两粒扣，站立时只扣上面一粒。看看腰间有没有明显的横向拉纹。'],
 ['坐下','00:21','坐下时解开单排扣，让两片前襟自然分开，起身再扣好。'],
 ['双排扣','00:33','双排扣的做法不同。片中建议保留内扣和外侧上扣，让两处一起承重。']]],
 ['一身黑，层次从哪里来？','7307254377641757991','The Row','fabric-wool.webp',[
 ['长短','00:00','试着让内搭的下摆比短外套多露出一截。两道边线，能把相近的黑色分开。'],
 ['轮廓','00:22','外套宽一点，裤线收直一点。看肩线和裤脚，宽松也能有清晰的形状。'],
 ['配饰','00:22','把包带缩短一些，看看视线落在哪里。用一件小配饰改变上下身的比例。']]]
]
function study(n,i){
 if(n===0)return draw(lessons[0][4][i][3],i)
 if(n===1)return '<svg viewBox="0 0 200 148" aria-hidden="true"><rect width="200" height="148" fill="#eae4d9"/><path fill="#faf9f5" d="M58 0H142V148H58Z"/><path fill="#353638" d="M0 0H68L100 75L132 0H200V148H'+(i===1?'128L104 82L96 82L72':'0')+'V148H0Z"/><path d="M50 0L37 27L56 31L40 41L100 84L160 41L144 31L163 27L150 0M100 84L'+(i===1?'73':'100')+' 148" fill="none" stroke="#a7a39a"/>'+ (i===2?'<path fill="#333436" stroke="#87837a" d="M147 0L63 81V148H148Z"/>':'')+[0,1].map(k=>'<circle cx="'+(i===1?87-14*k:i===2?76:100)+'" cy="'+(88+k*37)+'" r="7" fill="#191919" stroke="#b8b7ac"/>'+(i===2?'<circle cx="125" cy="'+(88+k*37)+'" r="7" fill="#191919" stroke="#b8b7ac"/>':'')).join('')+'</svg>'
 return '<svg viewBox="0 0 200 148" aria-hidden="true"><rect width="200" height="148" fill="#e9e4da"/><path d="M76 60L124 60L132 142H105L100 89L95 142H68Z" fill="#353433"/><path fill="#52504d" d="M80 14H120L125 83H75Z"/><path fill="#191918" d="M81 10L100 37L119 10L'+(i===1?'158 22L172 85L143 89L135 44L140 106H60L65 44L57 89L28 85L42 22':'141 22L156 83L139 86L126 44L129 68H71L74 44L61 86L44 83L59 22')+'Z"/><path d="M100 37V68" stroke="#686663"/>'+(i===2?'<path d="M79 14L132 67" stroke="#966b50" stroke-width="4"/><rect x="112" y="59" width="38" height="25" fill="#654034" rx="3"/>':'')+'</svg>'
}
function lesson(n,i=read('lesson'+n)??0){
 active=n;choice=i
 const [q,id,name,img,opts]=lessons[n],v=opts[i]
 $('#hyBody').innerHTML='<div class="hyNav">'+['领口配色','西装扣法','一身黑'].map((t,j)=>'<button aria-pressed="'+(j===n)+'" onclick="HY.lesson('+j+')">0'+(j+1)+'　'+t+(read('lesson'+j)!=null?' ♡':'')+'</button>').join('')+'</div><div class="hySplit"><div class="hyImage"><img alt="穿搭示意" src="'+img+'"><small>资料配图 · 非原片</small></div><div><h2>'+q+'</h2><p>选一处细节，看看有什么不同。</p><div class="hyChoices">'+opts.map(([t],j)=>'<button aria-pressed="'+(j===i)+'" onclick="HY.lesson('+n+','+j+')">'+study(n,j)+t+'</button>').join('')+'</div><p aria-live="polite">'+v[2]+'</p><a href="https://www.douyin.com/video/'+id+'" target="_blank" rel="noopener noreferrer">《'+name+'》　'+v[1]+' ↗</a><small>编辑练习，非黑勇原话。请手动跳至原片所示时间。</small><div class="hyNav"><button onclick="HY.go('+n+')">试搭相关单品 ↗</button><button onclick="HY.save(this)">收藏这一课</button></div></div></div>'
 const btn=$('#hyBody .hyNav:last-child button:last-child')
 if(read('lesson'+n)===i)btn.textContent='已收藏 ✓'
}
function go(n){close();if(n===0)beginRemix(0);else if(n===1)beginRemix(4);else beginRemix(19)}
const key=k=>'hy-notes-'+db.u+'-'+k
function read(k){try{return JSON.parse(localStorage.getItem(key(k)))}catch{return null}}
function write(k,v){try{if(v===null)localStorage.removeItem(key(k));else localStorage.setItem(key(k),JSON.stringify(v));return true}catch{return false}}
function save(b){
 let del=read('lesson'+active)===choice
 if(!write('lesson'+active,del?null:choice)){b.textContent='本机存储不可用';return}
 lesson(active,choice)
}
const terms='小寒 大寒 立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至'.split(' ')
// China civil dates, computed at build time with lunar-javascript.
const dates={"2024":"062004190520041905200521062207220722082307220621","2025":"052003180520042005210521072207230723082307220721","2026":"052004180520052005210521072307230723082307220722","2027":"052004190621052006210621072308230823082307220722","2028":"062004190520041905200521062207220722082307220621","2029":"052003180520042005210521072207230723082307220721","2030":"052004180520052005210521072307230723082307220722","2031":"052004190621052006210621072308230823082307220722","2032":"062004190520041905200521062207220722082307220621","2033":"052003180520042005210521072207230723082307220721","2034":"052004180520052005210521072307230723082307220722","2035":"052004190621052005210621072307230823082307220722","2036":"062004190520041905200521062207220722082307220621","2037":"052003180520042005210521072207230723082307220721","2038":"052004180520052005210521072307230723082307220722","2039":"052004190621052005210621072307230823082307220722","2040":"062004190520041905200521062207220722082307220621","2041":"052003180520042005200521072207230722082307220721","2042":"052004180520042005210521072307230723082307220722","2043":"052004190621052005210621072307230823082307220722","2044":"062004190520041905200521062207220722072307220621","2045":"052003180520041905200521072207230722082307220721","2046":"052004180520042005210521072207230723082307220722","2047":"052004190621052005210621072307230823082307220722","2048":"062004190520041905200520062207220722072307210621","2049":"051903180520041905200521062207220722082307220721","2050":"052003180520042005210521072207230723082307220722"}
const lines=['风从袖口来，试一双皮手套。','高领针织露出一点，围巾松半圈。','从一件浅色内搭开始换季。','把裤脚收短一点，给雨天留余地。','衬衫外搭薄夹克，早晚都好穿。','让深色和浅色各占一半。','踏青穿双轻便鞋，裤脚刚好落在鞋面。','选一件能卷起袖口的衬衫。','让亚麻自然地皱一点。','用一条细腰带收住宽衬衫。','给浅色长裤配一双轻巧的鞋。','白衬衫的袖口，挽到小臂。','棉麻之间，留一点风。','以一身浅色出门，包里备一件薄衫。','在夏装里加一点棕。','傍晚把薄针织搭在肩上。','早晚渐凉，试一件能敞开穿的衬衫。','上浅下深，让轮廓清楚一点。','把衬衫领从针织衫里翻出来。','用麂皮或细羊毛，添一点纹理。','从一件有分量的外套开始。','用米白围巾提亮深色大衣。','在厚大衣里，留一线浅蓝。','一年里，夜最长的一天。穿得暖一点，也轻一点。']
function term(date=new Date()){
 const d=new Date(+date+28800000),y=d.getUTCFullYear(),m=d.getUTCMonth(),day=d.getUTCDate(),s=dates[y]
 if(!s)return -1
 const a=m*2
 return (a+(day>=Number(s.slice(a*2+2,a*2+4))?1:day>=Number(s.slice(a*2,a*2+2))?0:-1)+24)%24
}
const layers=['羊绒打底，外加保暖中层和防风厚外套。','毛衣外面加一件羊毛大衣。','衬衫外搭薄针织或轻夹克。','棉衬衫或短袖，空调房备一件薄外搭。','试宽松短袖和透气长裤。']
const ranges=['低于 5°','5–12°','13–19°','20–26°','27° 以上']
function season(idx=term(),manual=null){
 const wx=window.heiyongWeatherBrief?.(),live=Number.isFinite(wx?.now),use=manual??(live?[5,13,20,27].filter(t=>wx.now>=t).length:null)
 const k=idx===-1?0:idx,cloth=['cashmere','silk','linen','suede','wool'][k<2?0:k<8?1:k<14?2:k<20?3:4]
 $('#hyBody').innerHTML='<div class="hySplit"><div class="hyImage"><img src="fabric-'+cloth+'.webp" alt="面料纹理"><small>节气衣橱　/　'+(idx===-1?'四季':terms[k])+'</small></div><div><div class="hyNav"><button onclick="HY.season('+(k+23)%24+')">← '+terms[(k+23)%24]+'</button><button onclick="HY.season()">回到今天</button><button onclick="HY.season('+(k+1)%24+')">'+terms[(k+1)%24]+' →</button></div><h2>'+(idx===-1?'四季':terms[k])+'</h2><p>'+(idx===-1?'按气温选一层。':lines[k])+'</p><small>'+(k===term()?'今日节气 · 北京时间':'节气预览')+'</small><hr><b>'+(manual!==null?'手选气温':live?esc(wx.city)+'　'+wx.now+'°C · 最近一次天气':'今天有多暖？')+'</b><p>'+(use===null?'选一个温度，看看今天怎么穿。':layers[use])+'</p><div class="hyBands">'+ranges.map((r,i)=>'<button aria-pressed="'+(use===i)+'" onclick="HY.season('+idx+','+i+')">'+r+'</button>').join('')+'</div><button class="hyAction" onclick="HY.weather()">选择城市，查看天气 ↗</button></div></div>'
}
function weather(){close();window.heiyongWeather()}
const staples=[['白衬衫','shirt',1],['直筒牛仔裤','pants',7,'58718c'],['乐福鞋','flat',5]]
const extras=[['驼色大衣','coat',4],['酒红围巾','scarf',10,'782f38'],['黑色皮包','bag',0]]
const tips=['把衬衫领露出来，长外套敞开穿，裤脚留出鞋面。','围巾松松绕一圈。把唯一的亮色放在脸旁。','缩短包带，包底停在腰侧，衬衫前摆收进裤腰。']
const picture=x=>typeof x==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x)
const photos=()=>[...new Set([...closetPhotos,...vault().photos].map(p=>p.image).filter(picture))]
const item=x=>typeof x==='number'&&extras[x]?drawPiece(extras[x]):picture(x)?'<img alt="我的单品" src="'+x+'">':'＋'
function personal(){
 const saved=read('challenge'),gallery=photos()
 if(selected==null&&saved!=null&&(picture(saved)||extras[saved]&&Number.isInteger(saved)))selected=saved
 const ready=selected!=null
 $('#hyBody').innerHTML='<div class="hySplit"><div class="hyBoard">'+staples.map(p=>'<div>'+drawPiece(p)+'<small>'+p[0]+'</small></div>').join('')+'<div class="hyExtra">'+item(selected)+'<small>'+(ready?(extras[selected]?.[0]||'我的单品'):'第四件')+'</small></div></div><div><h2>第四件，你来选。</h2><p>白衬衫、牛仔裤、乐福鞋。再添一件你的衣服或配饰，穿出自己的样子。</p>'+
 (gallery.length?'<small>从我的衣橱选</small><div class="hyGallery">'+gallery.map((s,i)=>'<button aria-label="选衣橱第'+(i+1)+'件" onclick="HY.pick('+i+',true)">'+item(s)+'</button>').join('')+'</div>':'')+
 '<button class="hyAction" onclick="this.nextElementSibling.click()">从相册选一件 ＋</button><input hidden type="file" accept="image/jpeg,image/png,image/webp" onchange="HY.photo(this)"><small>照片仅在本机处理。保存只会更新本机的这一张练习卡。</small><p id="hyMsg" role="status"></p>'+
 (ready?'<div class="hyNav"><button onclick="HY.store(this)">'+(saved===selected?'已保存 ✓':saved!=null?'更新练习卡':'保存练习卡')+'</button>'+(saved!=null?'<button onclick="HY.forget()">删除已存卡</button>':'')+'</div><b>同样三件，还有三种穿法</b>':'<b>也可以先挑一件示例</b>')+
 '<div class="hyChoices">'+extras.map((p,i)=>'<button aria-pressed="'+(i===selected)+'" onclick="HY.pick('+i+')">'+drawPiece(p)+p[0]+'</button>').join('')+'</div>'+
 (ready?'<p>'+(Number.isInteger(selected)?tips[selected]:'先看看第四件把目光引向哪里。点上方三件示例，比较领口、腰线和整体长度。')+'</p>':'')+'<a href="https://www.douyin.com/video/7542691206393990435" target="_blank" rel="noopener noreferrer">灵感来自《胶囊衣橱》 00:31 ↗</a></div></div>'
}
function pick(i,own=false){selected=own?photos()[i]:i;personal()}
async function photo(el){
 if(!el.files?.length)return
 $('#hyMsg').textContent='正在读取照片…'
 try{const x=await readPiece(el.files[0]);if(el.isConnected&&dialog.open){selected=x.image;personal()}}
 catch{if(el.isConnected)$('#hyMsg').textContent='请换一张 24 MB 以内的 JPG 或 PNG 照片。'}
}
function store(){if(write('challenge',selected))personal();else $('#hyMsg').textContent='本机空间不足或无法保存。'}
function forget(){if(confirm('只删除这张练习卡？原来的衣橱会保留。')&&write('challenge',null)){selected=null;personal()}}
const entry=new URLSearchParams(location.search).get('edit')
if(['detail','season','personal'].includes(entry))setTimeout(()=>open(['detail','season','personal'].indexOf(entry)),0)
return {open,prompt,close,lesson,go,save,season,weather,pick,photo,store,forget,term}
})()
