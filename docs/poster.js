/* 生成海报 · share posters for WeChat (2026-12-18)
   People in China share by saving an image to Moments or a group chat. Each poster carries
   Hei Yong's colour portrait, the page's key line, a few of his points and a QR code that
   opens that same page (links like ?p=weekly&k=0, handled by the router below).
   Posters: 四季色彩 result, 每周一件, 今天穿什么, and any search / topic tile.
   The QR encoder is written here (byte mode, error correction M, versions 1–10), so the site
   needs no outside library. */
(()=>{
const $=(q,r=document)=>r.querySelector(q)
const SITE='https://heiyongstyle.com/'
const isWx=/MicroMessenger/i.test(navigator.userAgent)

/* ---------------- QR code (byte mode, ECC M, v1–10) ---------------- */
// [total codewords, ec codewords per block, [[blocks, data codewords per block], ...]]
const QV=[null,[26,10,[[1,16]]],[44,16,[[1,28]]],[70,26,[[1,44]]],[100,18,[[2,32]]],[134,24,[[2,43]]],[172,16,[[4,27]]],[196,18,[[4,31]]],[242,22,[[2,38],[2,39]]],[292,22,[[3,36],[2,37]]],[346,26,[[4,43],[1,44]]]]
const ALIGN=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]]
const gmul=(a,b)=>{let r=0;for(let i=7;i>=0;i--){r=(r<<1)^((r>>>7)*0x11D);r^=((b>>>i)&1)*a}return r&255}
function rsDiv(n){const r=new Array(n).fill(0);r[n-1]=1;let root=1;for(let i=0;i<n;i++){for(let j=0;j<n;j++){r[j]=gmul(r[j],root);if(j+1<n)r[j]^=r[j+1]}root=gmul(root,2)}return r}
function rsRem(data,div){const r=new Array(div.length).fill(0);for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=gmul(c,f))}return r}
function qr(text){
 const bytes=[...new TextEncoder().encode(text)]
 let ver=1
 for(;ver<=10;ver++){const cap=QV[ver][2].reduce((n,[c,d])=>n+c*d,0);if(4+(ver<10?8:16)+bytes.length*8<=cap*8)break}
 if(ver>10)throw new Error('QR text too long')
 const [,ecLen,groups]=QV[ver],cap=groups.reduce((n,[c,d])=>n+c*d,0)
 const bits=[];const put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push((v>>>i)&1)}
 put(4,4);put(bytes.length,ver<10?8:16);bytes.forEach(b=>put(b,8))
 put(0,Math.min(4,cap*8-bits.length));while(bits.length%8)bits.push(0)
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2))
 for(let p=0;data.length<cap;p++)data.push(p%2?0x11:0xEC)
 const blocks=[];let o=0;for(const [c,d] of groups)for(let i=0;i<c;i++){blocks.push(data.slice(o,o+d));o+=d}
 const div=rsDiv(ecLen),ecs=blocks.map(b=>rsRem(b,div)),code=[]
 for(let i=0;i<Math.max(...blocks.map(b=>b.length));i++)blocks.forEach(b=>{if(i<b.length)code.push(b[i])})
 for(let i=0;i<ecLen;i++)ecs.forEach(e=>code.push(e[i]))
 const N=ver*4+17,M=[...Array(N)].map(()=>new Array(N).fill(false)),F=[...Array(N)].map(()=>new Array(N).fill(false))
 const set=(x,y,v)=>{M[y][x]=v;F[y][x]=true}
 for(let i=0;i<N;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(const [cx,cy] of [[3,3],[N-4,3],[3,N-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=cx+dx,y=cy+dy;if(x>=0&&x<N&&y>=0&&y<N){const d=Math.max(Math.abs(dx),Math.abs(dy));set(x,y,d!==2&&d!==4)}}
 const al=ALIGN[ver],L=al.length
 for(let i=0;i<L;i++)for(let j=0;j<L;j++){if((i===0&&j===0)||(i===0&&j===L-1)||(i===L-1&&j===0))continue;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(al[i]+dx,al[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
 const format=mask=>{const d=(0<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412,g=i=>((b>>>i)&1)===1
  for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i))
  for(let i=0;i<8;i++)set(N-1-i,8,g(i));for(let i=8;i<15;i++)set(8,N-15+i,g(i));set(8,N-8,true)}
 format(0)
 if(ver>=7){let r=ver;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(ver<<12)|r;for(let i=0;i<18;i++){const v=((b>>>i)&1)===1,a=N-11+i%3,c=Math.floor(i/3);set(a,c,v);set(c,a,v)}}
 let k=0;for(let right=N-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<N;v++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?N-1-v:v;if(!F[y][x]&&k<code.length*8){M[y][x]=((code[k>>>3]>>>(7-(k&7)))&1)===1;k++}}}
 const MASK=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0]
 const apply=m=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!F[y][x]&&MASK[m](x,y))M[y][x]=!M[y][x]}
 const score=()=>{let s=0,dark=0;const lines=[]
  for(let y=0;y<N;y++){lines.push(M[y].map(v=>v?1:0).join(''));lines.push(M.map(r=>r[y]?1:0).join(''))}
  for(const l of lines){for(const run of l.match(/0{5,}|1{5,}/g)||[])s+=run.length-2;s+=40*((l.match(/(?=1011101(0000))|(?=(0000)1011101)/g)||[]).length)}
  for(let y=0;y<N-1;y++)for(let x=0;x<N-1;x++){const c=M[y][x];if(c===M[y][x+1]&&c===M[y+1][x]&&c===M[y+1][x+1])s+=3}
  M.forEach(r=>r.forEach(v=>dark+=v));return s+10*Math.floor(Math.abs(dark*100/(N*N)-50)/5)}
 let best=0,low=Infinity
 for(let m=0;m<8;m++){apply(m);format(m);const p=score();if(p<low){low=p;best=m}apply(m)}
 apply(best);format(best)
 return M
}
window.heiyongQR=qr

/* ---------------- poster ---------------- */
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})
const NOSTART=/[，。、；：？！）」》,.;:?!)%]/
function wrap(x,text,maxW){const out=[];let line='';for(const ch of text){if(x.measureText(line+ch).width>maxW&&line&&!NOSTART.test(ch)){out.push(line);line=ch}else line+=ch}if(line)out.push(line)
 if(out.length>1&&[...out.at(-1)].length<=2){const prev=[...out.at(-2)],take=prev.splice(-2).join('');out[out.length-2]=prev.join('');out[out.length-1]=take+out.at(-1)}
 return out}
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)}
async function draw(o){
 const W=1080,H=1440,c=document.createElement('canvas');c.width=W;c.height=H
 const x=c.getContext('2d'),ink='#2b201b',berry='#7a2e22',P=64
 const serif='"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",serif',sans='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",system-ui,sans-serif'
 x.fillStyle='#f8f2e8';x.fillRect(0,0,W,H)
 // masthead
 x.fillStyle=berry;x.font='bold 54px Georgia,serif';x.fillText('HEI',P,100);let w=x.measureText('HEI ').width
 x.font='italic 54px Georgia,serif';x.fillText('YONG',P+w,100);w+=x.measureText('YONG ').width;x.font='italic 24px Georgia,serif';x.fillText('STYLE',P+w,100)
 x.fillStyle=ink;x.font='500 24px '+sans;x.textAlign='right';x.fillText(o.kicker||'',W-P,96);x.textAlign='left'
 // key panel
 const py=140,[a1,a2]=o.accent||['#7a2e22','#3a2a22'],big=o.big||([...o.title].length>14?72:84)
 x.font='600 '+big+'px '+serif;const tl=wrap(x,o.title,W-2*P-104).slice(0,3)
 x.font='400 32px '+sans;const sl=o.sub?wrap(x,o.sub,W-2*P-104).slice(0,3):[]
 x.font='500 32px '+serif;const pts=(o.points||[]).slice(0,3).map(([lab,t])=>[lab,wrap(x,t,W-2*P).slice(0,2)])
 const ptsH=pts.reduce((h,[,ls])=>h+44+ls.length*44+26,0)
 const need=110+tl.length*big*1.22+(sl.length?24+sl.length*48:0)+(o.colors?.length?160:40)
 const ph=Math.max(need,Math.min(720,1062-py-80-ptsH))
 const g=x.createLinearGradient(0,py,W,py+ph);g.addColorStop(0,a1);g.addColorStop(1,a2)
 rr(x,P,py,W-2*P,ph,28);x.fillStyle=g;x.fill()
 x.save();rr(x,P,py,W-2*P,ph,28);x.clip();x.globalAlpha=.12;x.fillStyle='#fff';x.beginPath();x.arc(W-P-60,py+40,260,0,7);x.fill();x.restore()
 x.fillStyle='#ffffffd0';x.font='600 26px '+sans;x.fillText(o.label||'',P+52,py+78)
 let y=py+110+big;x.fillStyle='#fff';x.font='600 '+big+'px '+serif
 for(const l of tl){x.fillText(l,P+52,y);y+=big*1.22}
 if(sl.length){y+=16;x.font='400 32px '+sans;x.fillStyle='#ffffffe0';for(const l of sl){x.fillText(l,P+52,y);y+=48}}
 if(o.colors?.length){const cy=py+ph-70;o.colors.slice(0,8).forEach((col,i)=>{x.beginPath();x.arc(P+82+i*74,cy,28,0,7);x.fillStyle=col;x.fill();x.strokeStyle='#ffffffaa';x.lineWidth=3;x.stroke()})}
 // his points
 y=py+ph+80
 for(const [lab,ls] of pts){
  x.fillStyle=berry;x.font='600 22px '+sans;x.fillText(lab,P,y);y+=44
  x.fillStyle=ink;x.font='500 32px '+serif;ls.forEach(l=>{x.fillText(l,P,y);y+=44});y+=26
 }
 // footer: portrait, name, QR
 const fy=1170,qs=210
 x.fillStyle=ink;x.fillRect(P,fy-28,W-2*P,2)
 try{const img=await loadImg('host.jpg?v=2'),s=170,cx=P,cy=fy;x.save();x.beginPath();x.arc(cx+s/2,cy+s/2,s/2,0,7);x.clip();const iw=img.naturalWidth,ih=img.naturalHeight,sw=iw*.66;x.drawImage(img,iw*.555-sw/2,ih*.515-sw/2,sw,sw,cx,cy,s,s);x.restore()}catch(e){console.warn('poster portrait',e)}
 x.fillStyle=ink;x.font='600 46px '+serif;x.fillText('黑勇',P+200,fy+62)
 x.font='400 24px '+sans;x.fillStyle='#5b4a40';x.fillText('私人造型师 · 抖音「黑勇脱口秀」',P+200,fy+102)
 x.fillStyle=berry;x.font='600 28px '+sans;x.fillText(o.cta||'扫码，看黑勇怎么讲 →',P+200,fy+150)
 let m;try{m=qr(o.link)}catch{m=qr(SITE)};const n=m.length,q=qs/(n+8),qx=W-P-qs,qy=fy-14
 x.fillStyle='#fff';x.fillRect(qx,qy,qs,qs);x.fillStyle='#1d1512'
 for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(m[r][k])x.fillRect(Math.floor(qx+(k+4)*q),Math.floor(qy+(r+4)*q),Math.ceil(q),Math.ceil(q))
 x.fillStyle='#8a7a70';x.font='400 20px '+sans;x.textAlign='center'
 x.fillText('heiyongstyle.com · '+(o.foot||'内容整理自黑勇已发布的视频')+' · 非官方演示',W/2,H-36);x.textAlign='left'
 return c
}
window.heiyongPoster=async o=>{
 let c,url
 try{c=await draw(o);url=c.toDataURL('image/jpeg',.9)}catch(e){console.warn(e);return (window.toast||alert)('海报生成失败，请稍后再试')}
 sheet('生成海报',`<div class="wowCard pfCard"><h2>${esc(o.title)}</h2><img src="${url}" alt="海报：${esc(o.title)}。长按可保存或转发"><p>${isWx?'长按图片，选「保存图片」发朋友圈，或「发送给朋友」':'保存图片，发到朋友圈或群里。朋友扫码就能打开这一页。'}</p><div class="wowRow"><a href="${url}" download="heiyong-${o.file||'poster'}.jpg">保存图片</a>${navigator.canShare?'<button type="button" class="pfShare">分享</button>':''}</div></div>`)
 const b=$('dialog.sheet .pfShare')
 if(b)b.onclick=async()=>{try{const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9)),f=new File([blob],'heiyong-poster.jpg',{type:'image/jpeg'});if(navigator.canShare({files:[f]}))await navigator.share({files:[f],title:o.title});else await navigator.share({title:o.title,url:o.link})}catch(e){if(e.name!=='AbortError')(window.toast||alert)('可以长按图片保存后再分享')}}
}
const link=params=>SITE+'?'+new URLSearchParams(params).toString()

/* ---------------- what each page's poster says ---------------- */
const txt=(q,r)=>($(q,r)?.textContent||'').trim()
window.heiyongPosterWeekly=()=>{
 const p=$('#wkPage');if(!p)return
 const k=+p.dataset.k||0,no=txt('.wkMast .eyebrow',p).replace(/.*NO\.\s*/,'')
 const pts=[...p.querySelectorAll('.wkQA li')].slice(0,3).map(li=>['问：'+txt('strong',li),'黑勇说：'+txt('b',li)])
 heiyongPoster({kicker:'每周一件 · No. '+no,label:'THE WEEKLY PIECE · 每周一件',title:txt('.wkHeroText h1',p),sub:txt('.wkIntro',p),points:pts,accent:['#7a2e22','#3a2a22'],link:link({p:'weekly',k}),cta:'扫码，看这周怎么穿 →',file:'weekly'})
}
window.heiyongPosterWeather=()=>{
 const p=$('#wxPage');if(!p)return
 let s={};try{s=JSON.parse(localStorage.getItem('hy-weather-v1'))||{}}catch{}
 const city=s.w?s.name:'',temp=s.w?`${s.w.now}°`:'',h1=$('.wxHero h1',p)?.cloneNode(true);h1?.querySelector('.wxTag')?.remove()
 const hero=getComputedStyle($('.wxHero',p)),a=hero.getPropertyValue('--a').trim()||'#4a3a2e',b=hero.getPropertyValue('--b').trim()||'#c9a27e'
 const pts=[...p.querySelectorAll('.wxPts li')].slice(0,3).map(li=>['《'+txt('em',li).replace(/[《》↗\s]/g,'')+'》'+txt('time',li),txt('span',li)])
 heiyongPoster({kicker:'今天穿什么',label:(city?city+' · ':'')+(temp?temp+' · ':'')+txt('.wxSky strong',p).replace(/.*· /,''),title:(h1?.textContent||'').trim(),sub:'',points:pts,accent:[b,a],link:link(city?{p:'weather',c:city}:{p:'weather'}),cta:'扫码，看你那里今天怎么穿 →',file:'today'})
}
window.heiyongPosterSearch=()=>{
 const q=($('#srInput')?.value||'').trim(),n=txt('#srResults .srBar b');if(!q||!n)return
 const pts=[...document.querySelectorAll('#srResults .srList > li')].slice(0,3).map(li=>[txt('.srTop small',li)||'抖音',txt('.srTop strong',li)])
 heiyongPoster({kicker:'搜黑勇讲过的',label:'在他的 687 段视频里',title:`「${q}」他讲过 ${n} 段`,sub:'每一段都有原片和时间点，扫码看全部。',points:pts,accent:['#3a2a22','#7a2e22'],link:link({p:'topic',q:[...q].slice(0,15).join('')}),cta:'扫码，看他怎么讲'+(q.length<8?q:'')+' →',file:'topic'})
}

/* ---------------- links that open a page (from a poster QR) ---------------- */
function route(){
 const u=new URLSearchParams(location.search),p=u.get('p');if(!p)return
 const go={season:()=>window.seasonTest?.(),weekly:()=>window.heiyongWeekly?.(+u.get('k')||0),weather:()=>{const c=u.get('c');c?window.heiyongWeatherCity?.(c):window.heiyongWeather?.()},topic:()=>window.heiyongSearch?.(u.get('q')||''),fabric:()=>window.heiyongFabric?.(+u.get('n')||0),about:()=>window.heiyongAbout?.(),look:()=>window.heiyongLook?.(u.get('id')),picks:()=>window.heiyongPicks?.()}[p]
 if(go)setTimeout(()=>{try{go()}catch(e){console.warn(e)}},60)
}

/* ---------------- buttons ---------------- */
const BTN='<span aria-hidden="true">⇪</span> 生成海报'
function entry(){
 const wk=$('#wkPage .wkActs');if(wk&&!$('.pfBtn',wk)){const b=document.createElement('button');b.className='pfBtn';b.innerHTML=BTN;b.onclick=()=>heiyongPosterWeekly();wk.append(b)}
 const wx=$('#wxPage .wxHero');if(wx&&!wx.classList.contains('wxAsk')&&!$('.pfBtn',wx)){const b=document.createElement('button');b.className='pfBtn pfOnDark';b.innerHTML=BTN;b.onclick=()=>heiyongPosterWeather();wx.append(b)}
 const bar=$('#srResults .srBar');if(bar&&!$('.pfBtn',bar)){const b=document.createElement('button');b.className='pfBtn pfSmall';b.innerHTML=BTN;b.onclick=()=>heiyongPosterSearch();bar.firstElementChild?.after(b)}
}
const main=document.getElementById('main')
if(main)new MutationObserver(()=>{try{entry()}catch(e){console.warn(e)}}).observe(main,{childList:true,subtree:true})
try{entry()}catch(e){console.warn(e)}
if(document.readyState==='complete')route();else addEventListener('load',route,{once:true})
})()
