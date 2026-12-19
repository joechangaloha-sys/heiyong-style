// Only approved, first-person references. Keys are stable Douyin IDs or garment categories.
// An outfit reference illustrates only the specified portion, independently of the cited lesson.
(()=>{
 const shirt=['host.jpg',69,'黑勇实穿 · 蓝衬衫与西装']
 const refs=new Map([
  ['7410445657506450728',shirt],['7255297302519090443',shirt],
  ['7491702907499269428',['fc1f8ce77a5d0bdb.jpg',50,'黑勇实穿 · 仅看灰色单西']],
  ['shirt',shirt],['blazer',['e9897c2f4b684fff.jpg',78,'黑勇实穿 · 灰色西装']],
  ['tee',['poster-8478e97d2902a7f1.jpg',74,'黑勇实穿 · 圆领 T 恤']]
 ])
 window.wearPhoto=(key,caption=true)=>{
  const ref=refs.get(String(key).split('/').pop())
  if(!ref)return ''
  const [file,y,label]=ref
  return '<img class="wearCrop" src="'+file+'" alt="'+label+'" style="object-position:50% '+y+'%" decoding="async">'+(caption?'<small class="wearLabel">'+label+' · 另片</small>':'')
 }
 document.addEventListener('load',e=>{
  if(e.target.matches?.('img.wearCrop'))e.target.parentElement?.classList.add('wearReady')
 },true)
})()
