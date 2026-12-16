const lib=require('../../data')
const lessons=['你比黑勇懂穿吗？','定制西装，先看什么？','羊毛 T 恤值得买吗？','巴黎秀场，谁是主色？','The Row 的松弛感']
const pieces=['红方巾','炭灰西装','羊毛 T 恤','墨黑阔腿裤','黑色上衣']
Page({
 data:{lessons,pieces,media:lib.media,idx:0,open:'',saved:[],memo:'',score:0,learned:[],mute:true,err:false},
 onLoad(){this.setData(wx.getStorageSync('style01')||{})},
 store(){let {saved,memo,score,learned}=this.data;wx.setStorageSync('style01',{saved,memo,score,learned})},
 swipe(e){this.setData({idx:e.detail.current,err:false,mute:true})},
 fail(){this.setData({err:true})},
 toggle(){this.setData({mute:!this.data.mute})},
 star(){let p=pieces[this.data.idx],a=this.data.saved,has=a.includes(p);this.setData({saved:has?a.filter(v=>v!==p):a.concat(p)});this.store();wx.showToast({title:has?'已取消收藏':'已加入心选',icon:'none'})},
 notes(){this.setData({open:'notes'})},write(e){this.setData({memo:e.detail.value});this.store()},
 copy(){if(this.data.memo)wx.setClipboardData({data:this.data.memo})},
 close(){this.setData({open:''})},
 today(){this.ask([Math.floor(Date.now()/86400000)%30,0,1,2,18][this.data.idx])},
 ask(id){this.setData({id,q:lib.questions[id],open:'quiz',answer:''})},
 next(){this.ask((this.data.id+1)%30)},
 choose(e){if(this.data.answer)return
 let {q,id,learned,score}=this.data,b=Number(e.currentTarget.dataset.b),k=q[3],right=b===k
 let answer=k<0?['这件可能不适合你，建议看洗标允许机洗的棉 T 恤。','建议手洗，避免热水，先核对实物洗标。','请先跟洗衣店核对洗标。'][b]:(right?'答对了！':'答案是'+q[2][k]+'。')+q[4]
 if(!learned.includes(id)){score+=right?10:2;learned=learned.concat(id)}
 this.setData({score,answer,learned});this.store()},
 gift(){if(this.data.learned.length<3)return wx.showToast({title:'完成三道不同题即可领取',icon:'none'})
 this.setData({open:'gift'})},
 onShareAppMessage(){return {title:'你比黑勇懂穿吗？',path:'/pages/home/index'}}
})
