/* Aaretam 시안 공용 스크립트 — 헤더·서랍·푸터는 여기 한 곳에서만 그린다 */
(function(){
  var q = new URLSearchParams(location.search);
  document.documentElement.setAttribute('data-theme', q.get('theme') === 'b' ? 'b' : 'a');
  var kp = []; if (q.get('theme') === 'b') kp.push('theme=b'); if (q.get('logo') === 'sym') kp.push('logo=sym');
  var keep = kp.length ? '?' + kp.join('&') : '';
  var sym = q.get('logo') === 'sym';
  var page = document.body.getAttribute('data-page');
  var L = function(p){ var s = p.split('#'); return s[0] + keep + (s[1] ? '#' + s[1] : ''); };
  var nav = [['HOME','home.html'],['SHOP','shop.html'],['LOOKBOOK','lookbook.html'],['ABOUT','about.html'],['COMMUNITY','community.html']];
  var hd = '<div class="notice-bar">10만 원 이상 구매 시 무료배송<span class="nb2"> · 27 SUMMER FIRST COLLECTION</span></div>'+
   '<header class="hd" id="hd"><div class="wrap"><div class="hd-row">'+
   '<button class="hd-menu" id="openMenu" aria-label="메뉴 열기"><i></i><span>MENU</span></button>'+
   '<a class="hd-logo" href="'+L('home.html')+'" aria-label="Aaretam 홈">'+(sym?'<img class="mark" src="img/logo_mark_navy.png" alt="">':'')+'<img class="word" src="img/logo_wordmark_navy.png" alt="Aaretam"></a>'+
   '<a class="hd-cart" href="#" aria-label="장바구니"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span>CART</span><b>0</b></a></div></div>'+
   '<nav class="hd-nav">'+nav.map(function(n){return '<a href="'+L(n[1])+'"'+(n[1].indexOf(page)===0?' class="on"':'')+'>'+n[0]+'</a>';}).join('')+'</nav></header>'+
   '<div class="drawer" id="drawer" aria-hidden="true"><div class="drawer-dim" data-close></div><div class="drawer-pan">'+
   '<button class="drawer-close" data-close>CLOSE ✕</button><ul class="drawer-list">'+
   '<li><a href="'+L('home.html')+'">HOME</a></li>'+
   '<li><a href="'+L('shop.html')+'">SHOP</a><div class="drawer-sub"><a href="'+L('shop.html')+'">ALL</a><a href="'+L('shop.html#top')+'">상의</a><a href="'+L('shop.html#bottom')+'">하의</a><a href="'+L('shop.html#dress')+'">드레스</a><a href="'+L('shop.html#setup')+'">셋업</a><a href="'+L('shop.html#acc')+'">액세서리</a></div></li>'+
   '<li><a href="'+L('lookbook.html')+'">LOOKBOOK</a></li><li><a href="'+L('about.html')+'">ABOUT</a></li>'+
   '<li><a href="'+L('community.html')+'">COMMUNITY</a><div class="drawer-sub"><a href="#">공지</a><a href="#">Q&amp;A</a><a href="#">후기</a></div></li></ul>'+
   '<div class="drawer-foot"><a href="#">LOGIN</a><a href="#">JOIN</a><a href="#">MY PAGE</a><a href="https://www.instagram.com/aaretam.kr" target="_blank" rel="noopener">INSTAGRAM</a></div></div></div>';
  var ft = '<footer class="ft"><div class="wrap"><div class="ft-top">'+
   '<div><img src="img/logo_wordmark_navy.png" alt="Aaretam"><p class="ft-slogan">WEAR YOUR RARE TIME.</p></div>'+
   '<div><h4>SHOP</h4><ul><li><a href="'+L('shop.html')+'">ALL</a></li><li><a href="'+L('shop.html#dress')+'">DRESS</a></li><li><a href="'+L('shop.html#setup')+'">SET UP</a></li><li><a href="'+L('lookbook.html')+'">LOOKBOOK</a></li></ul></div>'+
   '<div><h4>RECOMMEND</h4><ul><li><a href="'+L('shop.html')+'">피루엣 벌룬 원피스</a></li><li><a href="'+L('shop.html')+'">피그먼트 셋업</a></li><li><a href="'+L('shop.html')+'">블록 시그니처 팬츠</a></li></ul></div>'+
   '<div><h4>COMMUNITY</h4><ul><li><a href="'+L('community.html')+'">NOTICE</a></li><li><a href="'+L('community.html')+'">Q&amp;A</a></li><li><a href="'+L('community.html')+'">REVIEW</a></li><li><a href="https://www.instagram.com/aaretam.kr" target="_blank" rel="noopener">INSTAGRAM @aaretam.kr</a></li></ul></div></div>'+
   '<div class="ft-biz"><span>COMPANY : Aaretam(아레땀)</span><span>CEO : OOO</span><span>BUSINESS LICENSE : OOO-OO-OOOOO</span><span>MAIL-ORDER LICENSE : OOOO-OOOO-OOOO</span><span>ADDRESS : OOO</span><span>TEL : OOO</span><span>EMAIL : OOO</span><span>HOSTING : imweb</span><br><span>CS CENTER : MON–FRI 10:00–16:00 (Q&amp;A BOARD)</span><span>© 2027 Aaretam. All rights reserved.</span></div>'+
   '<div class="ft-legal"><a href="#">AGREEMENT</a><a href="#">PRIVACY POLICY</a><a href="#">GUIDE</a></div></div></footer>';
  document.getElementById('site-head').innerHTML = hd;
  document.getElementById('site-foot').innerHTML = ft;
  var dr = document.getElementById('drawer');
  document.getElementById('openMenu').onclick = function(){ dr.classList.add('open'); dr.setAttribute('aria-hidden','false'); };
  dr.querySelectorAll('[data-close]').forEach(function(b){ b.onclick = function(){ dr.classList.remove('open'); dr.setAttribute('aria-hidden','true'); }; });
  var hdEl = document.getElementById('hd');
  addEventListener('scroll', function(){ hdEl.classList.toggle('scrolled', scrollY > 10); }, {passive:true});
  // 등장 모션
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); }, {rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('[data-reveal]').forEach(function(el){ io.observe(el); });
  // 포커스 프레임: 로고의 카메라 초점틀이 사진 위로 좁혀 들어옴
  setTimeout(function(){ document.querySelectorAll('.focus').forEach(function(f){ f.classList.add('in'); }); }, 250);
  // 컬러칩: 누르면 그 색 사진(없으면 그 색 면)으로 바뀜
  document.querySelectorAll('[data-chips]').forEach(function(box){
    var root = box.closest('.card, .hero');
    box.querySelectorAll('.chip').forEach(function(c){
      c.addEventListener('click', function(ev){
        ev.preventDefault();
        box.querySelectorAll('.chip').forEach(function(x){ x.classList.remove('on'); x.setAttribute('aria-pressed','false'); });
        c.classList.add('on'); c.setAttribute('aria-pressed','true');
        var img = root.querySelector('img.main'), tone = root.querySelector('.tone'), lab = root.querySelector('.chip-lab');
        if (lab) lab.textContent = c.getAttribute('aria-label');
        if (c.dataset.img){ img.src = c.dataset.img; img.style.opacity = 1; if (tone) tone.classList.remove('show'); }
        else if (tone){ tone.style.background = c.style.background; tone.classList.add('show'); }
      });
    });
  });
  // 휴대폰: 첫 화면 구매 버튼이 화면 밖이면 하단 구매 띠를 보여 줌
  var mb = document.querySelector('.mbuy'), hb = document.querySelector('.hero-btns');
  if (mb && hb){ new IntersectionObserver(function(es){ mb.classList.toggle('show', !es[0].isIntersecting && scrollY < document.body.scrollHeight - innerHeight*1.6); }).observe(hb);
    addEventListener('scroll', function(){ var r = hb.getBoundingClientRect(); mb.classList.toggle('show', (r.bottom < 0 || r.top > innerHeight) && scrollY < document.body.scrollHeight - innerHeight*1.6); }, {passive:true}); }
  // SHOP 카테고리 탭 거르기
  var tabs = document.querySelectorAll('.tabs a');
  function applyCat(cat){
    var n = 0;
    tabs.forEach(function(t){ t.classList.toggle('on', t.dataset.cat === cat); });
    document.querySelectorAll('.grid .card').forEach(function(c){ var show = cat === 'all' || c.dataset.cat === cat; c.style.display = show ? '' : 'none'; if(show) n++; });
    var cnt = document.getElementById('cnt'); if (cnt) cnt.textContent = n;
  }
  if (tabs.length){
    var gridEl = document.querySelector('.grid');
    tabs.forEach(function(t){ t.addEventListener('click', function(ev){ ev.preventDefault(); gridEl.classList.add('swap'); setTimeout(function(){ applyCat(t.dataset.cat); gridEl.classList.remove('swap'); }, 200); history.replaceState(null,'','#'+t.dataset.cat); }); });
    applyCat((location.hash || '#all').slice(1) || 'all');
  }
})();