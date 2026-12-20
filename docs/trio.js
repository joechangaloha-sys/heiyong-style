(()=>{
const choices=[
 ['7410445657506450728','日常通勤','浅蓝衬衫接住西装的深蓝。解开第一颗扣子，领口就有了留白。'],
 ['7424813724126498100','正式会面','换上白衬衫，领口更分明。深棕皮鞋给这一身冷色添一点暖意。'],
 ['7287245134402555197','晚餐约会','把衬衫换成蓝色羊绒衫，暗红碎花口袋巾只露一角。']
]
const notes=[
 ['衬衫领',58,73,'浅蓝衬衫在脸和深色西装之间留出一层过渡。敞开领口时，让两边领尖自然收在翻领内。'],
 ['西装翻领',33,75,'从肩线往下看，翻领的斜线把视线带回领口。内外两层蓝色有深浅，轮廓就很清楚。']
]
let active=0,folded=false
try{folded=sessionStorage.getItem('hy-trio-folded')==='1'}catch{}
const get=id=>videoEdits.findIndex(row=>row[0].split('/').pop()===id)
const button=id=>`<button class="lookSend" aria-label="分享这一身" title="分享这一身" onclick="HYTrio.share('${id}')"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 15V3m-5 5 5-5 5 5M5 11v9h14v-9"/></svg></button>`
function panel(i){
 const [id,,tip]=choices[i],j=get(id),[url,time,,name,pieces]=videoEdits[j]
 return `<p>${tip}</p><div class="trItems">${pieces.map(([n,,c])=>`<span><i style="background:#${flatColors[c]}"></i>${esc(n)}</span>`).join('')}</div><div class="trLinks"><button onclick="beginRemix(${j})" aria-label="试搭${esc(name)}">试搭这一身 ↗</button><a href="${url}" target="_blank" rel="noopener noreferrer">抖音原片 ${time} ↗</a>${button(id)}</div>`
}
function feature(){
 if(choices.some(([id])=>get(id)<0))return ''
 return `<details class="trio" ${folded?'':'open'} ontoggle="HYTrio.fold(this.open)"><summary>一衣三穿　<span>藏青西装</span></summary>
 <div class="trSplit"><figure><div class="trImage"><img src="host.jpg" alt="黑勇穿藏青西装和蓝衬衫">${notes.map(([name,x,y],i)=>`<button aria-label="放大看${name}" style="left:${x}%;top:${y}%" onclick="HYTrio.zoom(${i})">+</button>`).join('')}</div><figcaption>黑勇实穿 · 另片参考　点 ＋ 看细节</figcaption></figure>
 <div class="trText"><h2>一件藏青西装，今天怎么穿？</h2><div class="trChoice" role="group" aria-label="选择场合">${choices.map(([,t],i)=>`<button aria-pressed="${i===active}" onclick="HYTrio.choose(${i})">${t}</button>`).join('')}</div><div class="trPanel" aria-live="polite">${panel(active)}</div></div></div></details>`
}
function choose(i){
 active=i
 document.querySelectorAll('.trChoice button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 document.querySelector('.trPanel').innerHTML=panel(i)
}
function zoom(i){
 const [name,x,y,tip]=notes[i]
 sheet('黑勇的细节',`<div class="trZoom"><div role="img" aria-label="${name}局部" style="background-position:${(x-25)*2}% ${(y-12.5)/.75}%"></div><h2>${name}</h2><p>${tip}</p><small>照片为另片实穿参考 · 编辑整理</small></div>`)
}
function share(id){
 const j=get(id)
 if(j<0)return
 const [,time,occ,title,pieces,lesson]=videoEdits[j]
 const url=new URL(location.href)
 url.search='';url.hash='';url.searchParams.set('p','look');url.searchParams.set('id',id)
 const local=!['heiyongstyle.com','www.heiyongstyle.com'].includes(url.hostname)
 sheet('分享这一身',`<section class="trShare"><h2>${esc(title)}</h2><p>${pieces.map(p=>esc(p[0])).join(' · ')}</p><input aria-label="搭配链接" readonly value="${esc(url.href)}"><div><button class="trCopy">复制链接</button><button class="trPoster">生成海报</button>${navigator.share&&!local?'<button class="trNative">分享</button>':''}</div><small role="status">${local?'本机预览 · 链接和海报二维码仅供本机测试':''}</small></section>`)
 const box=document.querySelector('.trShare'),field=box.querySelector('input'),status=box.querySelector('small')
 field.onclick=()=>field.select()
 box.querySelector('.trCopy').onclick=async()=>{try{await navigator.clipboard.writeText(url.href);status.textContent='已复制搭配链接'}catch{field.focus();field.select();status.textContent='已选中链接，请手动复制'}}
 box.querySelector('.trPoster').onclick=()=>heiyongPoster({title,sub:pieces.map(p=>p[0]).join('　'),colors:pieces.map(p=>'#'+flatColors[p[2]]),label:'黑勇心选　/　'+occ,kicker:'黑勇心选',points:[['搭配笔记',lesson],['讲解时间',time]],accent:['#27364a','#151d29'],link:url.href,cta:local?'本机测试':'扫码，试搭这一身 →',file:'look-'+id})
 const native=box.querySelector('.trNative')
 if(native)native.onclick=async()=>{try{await navigator.share({title,url:url.href})}catch(e){if(e.name!=='AbortError')status.textContent='请复制链接分享'}}
}
window.HYTrio={button,feature,choose,zoom,share,fold(open){folded=!open;try{sessionStorage.setItem('hy-trio-folded',folded?'1':'0')}catch{}}}
})()
