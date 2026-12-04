(function(){
  /* 웹(카페24) 전용: 토닥토닥 코너(마음 묻기) 숨기기 + 관련 알림 빼기 */
  var BURY=/마음 묻|마음 정원|새싹|토닥토닥 코너|토닥토닥 마음|피코 한마디/;
  var FRIEND='피코는 완두와 콩이의 친구예요. 호기심 많은 꼬마 과학자 피코가 하늘을 날아다니며 남매랑 같이 놀아요.';
  var HOME_TIP='홈 화면에 추가해 두고 아이랑 언제든 놀아요! 아이콘을 누르면 앱처럼 바로 열려요 📲';
  var PLAY_TIP='색칠놀이 해 보아요! 완두와 콩이랑 손가락으로 톡톡 칠해요. NEWS 아래 \'색칠하러 가기\'를 눌러 보세요 🎨';
  function fixTips(d){
    if(!d||!Array.isArray(d.tips))return d;
    d.tips=d.tips.filter(function(t){return !BURY.test(t)&&t!==PLAY_TIP}).map(function(t){return t.replace(/'?4컷 모아보기'?/g,"'지난편 모아보기'")});
    d.tips=d.tips.filter(function(t){return t!==FRIEND});d.tips.unshift(PLAY_TIP);d.tips=d.tips.filter(function(t){return t!==HOME_TIP});d.tips.splice(1,0,FRIEND);d.tips.splice(2,0,HOME_TIP);
    return d;
  }
  try{
    var ck='content:cache',cv=localStorage.getItem(ck);
    if(cv){var co=JSON.parse(cv);var cd=co&&co.tips?co:(co&&co.data);fixTips(cd);if(cd&&cd.weeks)window.__wkContent=cd;localStorage.setItem(ck,JSON.stringify(co));}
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
          fixTips(d);window.__wkContent=d;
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
  css.textContent='#wk-a2hs{margin-top:4px;background:#FFF6D6;border:3px solid #111;border-radius:6px;box-shadow:4px 4px 0 #111;padding:12px 14px;font-family:"Gowun Dodum",system-ui,sans-serif;color:#2B2B2B}#wk-a2hs .a2-row{display:flex;align-items:center;gap:10px}#wk-a2hs .a2-ico{font-size:28px;flex:none}#wk-a2hs .a2-row p{flex:1;margin:0;display:flex;flex-direction:column}#wk-a2hs .a2-row b{font:700 19px Gaegu,cursive}#wk-a2hs .a2-row span{font-size:14px;color:#555}#wk-a2hs .a2-x{flex:none;width:36px;height:36px;border:2px solid #111;border-radius:50%;background:#fff;font-size:20px;line-height:1;cursor:pointer;color:#111}#wk-a2hs .a2-btn{display:block;width:100%;margin-top:10px;background:#F2C230;color:#111;font:700 17px Gaegu,cursive;border:2px solid #111;border-radius:999px;padding:8px;cursor:pointer}#wk-a2hs .a2-how{margin:10px 0 0;font-size:15px;line-height:1.5;background:#fff;border:2px dashed #111;border-radius:10px;padding:10px}#wk-puzzle .wkp-row img{object-fit:cover}#wk-puzzle .wkp-btn{background:#E8B64C;color:#2B2B2B}#wk-friend{text-wrap:balance;word-break:keep-all;margin:8px auto 0;max-width:30em;text-align:center;font-size:15px;line-height:1.6;color:#333;background:#fff;border:2px dashed #111;border-radius:14px;padding:12px 16px}#wk-stamp-note{margin:10px 0 0;text-align:center;font-size:15px;color:#444}#wk-past .wkpast-pages{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-top:14px}#wk-past .wkpast-pages button{min-width:40px;height:40px;font:700 18px Gaegu,cursive;background:#fff;color:#111;border:2px solid #111;border-radius:10px;cursor:pointer}#wk-past .wkpast-pages button.on{background:#F2C230;box-shadow:2px 2px 0 #111}#wk-past .wkpast-pages button:disabled{opacity:.3;cursor:default}#wk-past{margin-top:14px}#wk-past .wkpast-btn{display:flex;margin:0 auto;font:700 18px Gaegu,cursive;background:#fff;color:#111;border:3px solid #111;border-radius:999px;padding:8px 18px;box-shadow:3px 3px 0 #111;cursor:pointer}#wk-past .wkpast-list{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px}#wk-past .wkpast-row{width:100%;display:flex;align-items:center;gap:10px;text-align:left;background:#fff;border:2px solid #111;border-radius:12px;padding:10px;cursor:pointer;color:#111;font-family:inherit}#wk-past .wkpast-tag{flex:none;font:700 15px Gaegu,cursive;background:#C9B6F2;border:2px solid #111;border-radius:999px;padding:2px 10px}#wk-past .wkpast-txt{flex:1;min-width:0;display:flex;flex-direction:column}#wk-past .wkpast-txt b{font:700 19px Gaegu,cursive}#wk-past .wkpast-txt small{font-size:13px;color:#555}#wk-past .wkpast-arr{flex:none;font-size:13px}#wk-past .wkpast-detail{border:2px dashed #111;border-top:0;border-radius:0 0 12px 12px;margin:-6px 4px 0;padding:14px 12px 10px;font-size:15px;line-height:1.55;background:#FBF5E6}#wk-past .wkpast-detail p{margin:0 0 8px}#wk-past .wkpast-detail ol{margin:0 0 8px;padding-left:1.3em}#wk-past .wkpast-detail b{font-weight:700}#wk-past .wkpast-safe{color:#7a2e22}.news-title,.fourcut-title,.card-label,#wk-play .wkp-title,#wk-puzzle .wkp-title{font-size:clamp(19px,6vw,24px)!important;-webkit-text-stroke:.7px currentColor;paint-order:stroke fill}.card-label{white-space:nowrap}#wk-play .wkp-title,#wk-puzzle .wkp-title{white-space:nowrap;font-size:clamp(18px,5.4vw,22px)!important}.week-card .row-between{flex-wrap:wrap;row-gap:2px}.week-card .row-between>.hand{margin-left:auto;white-space:nowrap}.week-card .card-label::before,.book-card .card-label::before{content:"";display:inline-block;width:24px;height:24px;margin-right:6px;vertical-align:-4px;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M12 2.2l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17l-5.9 3.3 1.3-6.6-4.9-4.6 6.7-.8z%22 fill=%22%23F2C230%22 stroke=%22%23111%22 stroke-width=%221.8%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E") center/contain no-repeat}.bury-card,.toy-card,.word-label,.word-strip,.shorts-btn{display:none!important}.fourcut-wrap .archive-btn{display:flex!important;width:fit-content!important;margin:14px auto 0!important}#wk-play,#wk-puzzle{background:#fff;border:3px solid #111;border-radius:6px;box-shadow:4px 4px 0 #111;padding:12px 14px 14px;margin:0;font-family:"Gowun Dodum",system-ui,sans-serif;color:#2B2B2B}'+
  '#wk-play .wkp-head,#wk-puzzle .wkp-head{display:flex;align-items:center;gap:8px;border-bottom:2px solid #111;padding-bottom:8px}'+
  '#wk-play .wkp-faces{display:flex;flex:none}#wk-play .wkp-faces img{width:30px;height:30px;border-radius:50%;border:2px solid #111;object-fit:cover;background:#fff}#wk-play .wkp-faces img+img{margin-left:-8px}'+
  '#wk-play .wkp-title,#wk-puzzle .wkp-title{font-size:18px;flex:1}'+
  '#wk-play .wkp-new,#wk-puzzle .wkp-new{background:#E5483A;color:#fff;font-size:12px;font-weight:700;border:2px solid #111;border-radius:99px;padding:1px 8px}'+
  '#wk-play .wkp-text,#wk-puzzle .wkp-text{margin:10px 0 8px;font-size:15px;line-height:1.5}'+
  '#wk-play .wkp-row,#wk-puzzle .wkp-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}'+
  '#wk-play .wkp-row img,#wk-puzzle .wkp-row img{width:100%;aspect-ratio:1;border:2px solid #111;border-radius:8px;background:#fff}'+
  '#wk-play .wkp-btn,#wk-puzzle .wkp-btn{display:block;margin-top:12px;text-align:center;background:#6FB04A;color:#fff;font-weight:700;font-size:17px;text-decoration:none;border:3px solid #111;border-radius:999px;padding:10px;box-shadow:3px 3px 0 #111}';
  document.head.appendChild(css);

  /* 지난 놀이 모아보기 (이번 주 칸 맨 아래) */
  var pastOpen=false,pastSel=-1,pastPage=0,PER=5;
  function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function todayStr(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
  function pastWeeks(){
    var c=window.__wkContent;if(!c||!Array.isArray(c.weeks))return[];
    var t=todayStr();
    return c.weeks.filter(function(w){return w&&w.play&&w.play.title&&(!w.start||w.start<=t)}).slice().reverse();
  }
  function buildPast(){
    var list=pastWeeks();if(!list.length)return null;
    var box=document.createElement('div');box.id='wk-past';
    var h='<button type="button" class="wkpast-btn" aria-expanded="'+pastOpen+'">📚 지난 놀이 모아보기 ('+list.length+'개) '+(pastOpen?'▲':'▼')+'</button>';
    if(pastOpen){
      var pages=Math.ceil(list.length/PER);if(pastPage>=pages)pastPage=pages-1;if(pastPage<0)pastPage=0;
      var from=pastPage*PER,shown=list.slice(from,from+PER);
      h+='<ul class="wkpast-list">'+shown.map(function(w,j){var i=from+j;
        var p=w.play,open=i===pastSel;
        var r='<li><button type="button" class="wkpast-row" data-i="'+i+'" aria-expanded="'+open+'"><span class="wkpast-tag">'+esc(p.field||'놀이')+'</span><span class="wkpast-txt"><b>'+esc(p.title)+'</b><small>'+esc(w.theme?w.theme+' 주 · ':'')+esc(p.age||'')+(p.time?' · '+esc(p.time):'')+'</small></span><span class="wkpast-arr">'+(open?'▲':'▼')+'</span></button>';
        if(open){
          r+='<div class="wkpast-detail">';
          if(p.materials&&p.materials.length)r+='<p><b>준비물</b> '+p.materials.map(esc).join(' · ')+'</p>';
          if(p.steps&&p.steps.length)r+='<ol>'+p.steps.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol>';
          if(p.learn)r+='<p><b>이 놀이로 배워요</b> '+esc(p.learn)+'</p>';
          if(p.safety)r+='<p class="wkpast-safe"><b>안전 한마디</b> '+esc(p.safety)+'</p>';
          r+='</div>';
        }
        return r+'</li>';
      }).join('')+'</ul>';
      if(pages>1){h+='<nav class="wkpast-pages" aria-label="페이지"><button type="button" data-p="'+(pastPage-1)+'"'+(pastPage===0?' disabled':'')+' aria-label="이전">‹</button>';for(var k=0;k<pages;k++)h+='<button type="button" data-p="'+k+'"'+(k===pastPage?' class="on" aria-current="page"':'')+'>'+(k+1)+'</button>';h+='<button type="button" data-p="'+(pastPage+1)+'"'+(pastPage===pages-1?' disabled':'')+' aria-label="다음">›</button></nav>';}
    }
    box.innerHTML=h;
    box.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      if(b.classList.contains('wkpast-btn')){pastOpen=!pastOpen;pastSel=-1;pastPage=0;}
      else if(b.dataset.i!=null){var i=+b.dataset.i;pastSel=pastSel===i?-1:i;}
      else if(b.dataset.p!=null){pastPage=+b.dataset.p;pastSel=-1;}
      var old=document.getElementById('wk-past');var nb=buildPast();if(old&&nb){old.replaceWith(nb);if(b.dataset.p!=null){var l=nb.querySelector('.wkpast-list');if(l&&l.getBoundingClientRect().top<0)l.scrollIntoView({block:'start'});}}
    });
    return box;
  }
  function placePast(){
    var wc=document.querySelector('.week-card');if(!wc)return;
    if(document.getElementById('wk-past'))return;
    var b=buildPast();if(b)wc.appendChild(b);
  }
  function placeNote(){
    var btn=document.querySelector('.week-card .btn-mustard');if(!btn)return;
    var n=btn.nextElementSibling;if(n&&n.id==='wk-stamp-note')return;
    var old=document.getElementById('wk-stamp-note');if(old)old.remove();
    var p=document.createElement('p');p.id='wk-stamp-note';p.textContent='놀이 한 가지를 하고 도장을 찍어 보아요.';
    btn.insertAdjacentElement('afterend',p);
  }
  function placeFriend(){
    var f=document.querySelector('footer.footer');if(!f)return;
    var p=f.previousElementSibling;if(p&&p.id==='wk-a2hs')p=p.previousElementSibling;if(p&&p.id==='wk-friend')return;
    var old=document.getElementById('wk-friend');if(old)old.remove();
    var d=document.createElement('p');d.id='wk-friend';d.textContent=FRIEND;
    f.insertAdjacentElement('beforebegin',d);
  }
  function buildPuzzle(){
    var s=document.createElement('section');s.id='wk-puzzle';
    var A=['shishkin-forest','monet-poppy','kandinsky-winter','signac-harbour'];
    s.innerHTML='<div class="wkp-head"><b class="wkp-title">명화 퍼즐 놀이</b><span class="wkp-new">NEW</span></div>'+
      '<p class="wkp-text">고흐, 모네 같은 화가의 명화를 손으로 밀어서 맞춰요. 4조각부터 20조각까지 골라요.</p>'+
      '<a class="wkp-row" href="puzzle/" aria-label="명화 퍼즐 열기">'+A.map(function(a){return '<img src="puzzle/art/'+a+'-s.jpg" alt="">'}).join('')+'</a>'+
      '<a class="wkp-btn" href="puzzle/">퍼즐 맞추러 가기 →</a>';
    return s;
  }
  function placePuzzle(){
    var c=document.getElementById('wk-play');if(!c)return;
    var n=c.nextElementSibling;if(n&&n.id==='wk-puzzle')return;
    var old=document.getElementById('wk-puzzle');if(old)old.remove();
    c.insertAdjacentElement('afterend',buildPuzzle());
  }
  /* 홈 화면에 추가 안내 (맨 위) */
  var A2HS_KEY='wk:a2hs-hide',deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;var b=document.querySelector('#wk-a2hs .a2-btn');if(b)b.textContent='홈 화면에 추가';});
  function standalone(){try{return window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}}
  function hidden(){try{return localStorage.getItem(A2HS_KEY)==='1'}catch(e){return false}}
  function howText(){
    var ua=navigator.userAgent||'';
    if(/KAKAOTALK/i.test(ua))return '카카오톡 안에서는 추가가 안 돼요. 오른쪽 위 ⋮ 메뉴 → "다른 브라우저로 열기"를 누른 뒤, 그 브라우저에서 홈 화면에 추가해 주세요.';
    if(/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&'ontouchend' in document))return '사파리 아래쪽 공유 버튼(□↑) → "홈 화면에 추가" → "추가"를 눌러 주세요.';
    if(/SamsungBrowser/i.test(ua))return '아래쪽 ≡ 메뉴 → "현재 페이지 추가" → "홈 화면"을 눌러 주세요.';
    if(/Android/i.test(ua))return '오른쪽 위 ⋮ 메뉴 → "홈 화면에 추가"(또는 "앱 설치")를 눌러 주세요.';
    return '휴대폰이나 태블릿 브라우저 메뉴에서 "홈 화면에 추가"를 눌러 주세요.';
  }
  function placeA2HS(){
    if(standalone()||hidden())return;
    var n=document.getElementById('wk-friend');if(!n)return;
    var p=n.nextElementSibling;if(p&&p.id==='wk-a2hs')return;
    var old=document.getElementById('wk-a2hs');if(old)old.remove();
    var d=document.createElement('section');d.id='wk-a2hs';
    d.innerHTML='<div class="a2-row"><span class="a2-ico" aria-hidden="true">📲</span><p><b>홈 화면에 추가해 두고 놀아요</b><span>아이콘을 누르면 앱처럼 바로 열려요</span></p><button type="button" class="a2-x" aria-label="닫기">×</button></div>'+
      '<button type="button" class="a2-btn">'+(deferred?'홈 화면에 추가':'추가하는 방법 보기')+'</button><p class="a2-how" hidden></p>';
    d.addEventListener('click',function(e){
      var t=e.target;
      if(t.closest('.a2-x')){try{localStorage.setItem(A2HS_KEY,'1')}catch(_){};d.remove();return;}
      if(t.closest('.a2-btn')){
        if(deferred){deferred.prompt();deferred.userChoice.then(function(){deferred=null;});return;}
        var h=d.querySelector('.a2-how');h.textContent=howText();h.hidden=!h.hidden;
      }
    });
    n.insertAdjacentElement('afterend',d);
  }
  function place(){
    var n=document.querySelector('.news-card');
    if(!n)return;
    var me=document.getElementById('wk-play');
    if(me&&me.previousElementSibling===n)return;
    if(me)me.remove();
    n.insertAdjacentElement('afterend',build());
  }
  new MutationObserver(function(){place();placePuzzle();placeNote();placePast();placeFriend();placeA2HS();}).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',function(){place();placePuzzle();placeNote();placePast();placeFriend();placeA2HS();});
})();
