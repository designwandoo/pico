(function(){
  /* 웹(카페24) 전용: 토닥토닥 코너(마음 묻기) 숨기기 + 관련 알림 빼기 */
  var BURY=/마음 묻|마음 정원|새싹|토닥토닥 코너|토닥토닥 마음|피코 한마디/;
  var PLAY_TIP='색칠놀이 해 보아요! 완두와 콩이랑 손가락으로 톡톡 칠해요. NEWS 아래 \'색칠하러 가기\'를 눌러 보세요 🎨';
  function fixTips(d){
    if(!d||!Array.isArray(d.tips))return d;
    d.tips=d.tips.filter(function(t){return !BURY.test(t)&&t!==PLAY_TIP}).map(function(t){return t.replace(/'?4컷 모아보기'?/g,"'지난편 모아보기'")});
    d.tips.unshift(PLAY_TIP);
    return d;
  }
  try{
    var ck='content:cache',cv=localStorage.getItem(ck);
    if(cv){var co=JSON.parse(cv);fixTips(co&&co.tips?co:(co&&co.data));localStorage.setItem(ck,JSON.stringify(co));}
  }catch(e){}
  try{
    var of=window.fetch;
    window.fetch=function(u,o){
      var url=typeof u==='string'?u:(u&&u.url)||'';
      var p=of.apply(this,arguments);
      if(url.indexOf('content.json')<0)return p;
      return p.then(function(r){
        if(!r.ok)return r;
        return r.clone().json().then(function(d){
          fixTips(d);
          return new Response(JSON.stringify(d),{status:200,headers:{'Content-Type':'application/json'}});
        }).catch(function(){return r});
      });
    };
  }catch(e){}
  var THUMBS=['mitten','snowman','rabbit','train'];
  function build(){
    var s=document.createElement('section');s.id='wk-play';
    var tf='';try{tf=getComputedStyle(document.querySelector('.news-title')).fontFamily}catch(e){}
    s.innerHTML='<div class="wkp-head"><span class="wkp-faces"><img src="play/wandu.jpg" alt=""><img src="play/kongi.jpg" alt=""></span><b class="wkp-title"'+(tf?' style="font-family:'+tf.replace(/"/g,"'")+'"':'')+'>완두와 콩이 색칠 놀이터</b><span class="wkp-new">NEW</span></div>'+
      '<p class="wkp-text">아이랑 같이 손가락으로 톡! 칠해 보세요. 도안이 계속 올라와요.</p>'+
      '<a class="wkp-row" href="play/" aria-label="색칠 놀이터 열기">'+THUMBS.map(function(t){return '<img src="play/svg/'+t+'.svg" alt="">'}).join('')+'</a>'+
      '<a class="wkp-btn" href="play/">색칠하러 가기 →</a>';
    return s;
  }
  var css=document.createElement('style');
  css.textContent='.news-title,.fourcut-title,.card-label,#wk-play .wkp-title{font-size:clamp(19px,6vw,24px)!important;-webkit-text-stroke:.7px currentColor;paint-order:stroke fill}.card-label{white-space:nowrap}#wk-play .wkp-title{white-space:nowrap;font-size:clamp(18px,5.4vw,22px)!important}.week-card .row-between{flex-wrap:wrap;row-gap:2px}.week-card .row-between>.hand{margin-left:auto;white-space:nowrap}.week-card .card-label::before,.book-card .card-label::before{content:"";display:inline-block;width:24px;height:24px;margin-right:6px;vertical-align:-4px;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M12 2.2l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17l-5.9 3.3 1.3-6.6-4.9-4.6 6.7-.8z%22 fill=%22%23F2C230%22 stroke=%22%23111%22 stroke-width=%221.8%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E") center/contain no-repeat}.bury-card,.toy-card,.word-label,.word-strip,.shorts-btn{display:none!important}.fourcut-wrap .archive-btn{display:flex!important;width:fit-content!important;margin:14px auto 0!important}#wk-play{background:#fff;border:3px solid #111;border-radius:6px;box-shadow:4px 4px 0 #111;padding:12px 14px 14px;margin:0;font-family:"Gowun Dodum",system-ui,sans-serif;color:#2B2B2B}'+
  '#wk-play .wkp-head{display:flex;align-items:center;gap:8px;border-bottom:2px solid #111;padding-bottom:8px}'+
  '#wk-play .wkp-faces{display:flex;flex:none}#wk-play .wkp-faces img{width:30px;height:30px;border-radius:50%;border:2px solid #111;object-fit:cover;background:#fff}#wk-play .wkp-faces img+img{margin-left:-8px}'+
  '#wk-play .wkp-title{font-size:18px;flex:1}'+
  '#wk-play .wkp-new{background:#E5483A;color:#fff;font-size:12px;font-weight:700;border:2px solid #111;border-radius:99px;padding:1px 8px}'+
  '#wk-play .wkp-text{margin:10px 0 8px;font-size:15px;line-height:1.5}'+
  '#wk-play .wkp-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}'+
  '#wk-play .wkp-row img{width:100%;aspect-ratio:1;border:2px solid #111;border-radius:8px;background:#fff}'+
  '#wk-play .wkp-btn{display:block;margin-top:12px;text-align:center;background:#6FB04A;color:#fff;font-weight:700;font-size:17px;text-decoration:none;border:3px solid #111;border-radius:999px;padding:10px;box-shadow:3px 3px 0 #111}';
  document.head.appendChild(css);
  function place(){
    var n=document.querySelector('.news-card');
    if(!n)return;
    var me=document.getElementById('wk-play');
    if(me&&me.previousElementSibling===n)return;
    if(me)me.remove();
    n.insertAdjacentElement('afterend',build());
  }
  new MutationObserver(place).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',place);
})();
