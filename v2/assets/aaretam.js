(function(){
var b=document.body, over=b.dataset.header==='over';
var hd='<header class="hd '+(over?'over':'solid')+'"><button class="mbtn" aria-label="메뉴 열기">MENU</button><a class="logo" href="home.html" aria-label="Aaretam 홈"><img class="n" src="img/logo_wordmark_navy.png" alt="Aaretam"><img class="w" src="img/logo_wordmark_white.png" alt=""></a><a class="r" href="#cart">CART<span class="cnt">0</span></a></header>';
var mn='<div class="mn-dim"></div><nav class="mn" aria-label="전체 메뉴"><div class="top"><img src="img/logo_wordmark_navy.png" alt="Aaretam"><button class="mclose" style="min-height:44px">CLOSE</button></div>'+
'<div class="grp open"><button class="row" data-t>SHOP<span class="pm" aria-hidden="true"></span></button><div class="sub"><a href="shop.html">ALL</a><a href="shop.html">TOP</a><a href="shop.html">BOTTOM</a><a href="shop.html">DRESS</a><a href="shop.html">SET UP</a><a href="shop.html">ACCESSORIES</a></div></div>'+
'<a class="row" href="#lookbook">LOOKBOOK</a><a class="row" href="#about">ABOUT</a>'+
'<div class="grp"><button class="row" data-t>COMMUNITY<span class="pm" aria-hidden="true"></span></button><div class="sub"><a href="#notice">NOTICE</a><a href="#qna">Q&amp;A</a><a href="#review">REVIEW</a></div></div>'+
'<div class="grp"><button class="row" data-t>LOGIN / MY<span class="pm" aria-hidden="true"></span></button><div class="sub"><a href="#login">LOGIN</a><a href="#join">JOIN</a><a href="#order">ORDER</a></div></div>'+
'<a class="row" href="#cart">CART<span class="c0">0</span></a><a class="row" href="#search">SEARCH</a>'+
'<div class="foot">Instagram @aaretam.kr<br>Mon–Fri 10:00–16:00</div></nav>';
var ft='<footer class="ft"><div class="cols"><div><img src="img/logo_wordmark_navy.png" alt="Aaretam"></div><div><span>RECOMMEND</span><a href="detail.html">Pirouette Balloon Dress</a><a href="https://www.instagram.com/aaretam.kr" target="_blank" rel="noopener">INSTAGRAM @aaretam.kr</a></div><div><a href="#notice">NOTICE</a><a href="#qna">Q&amp;A</a><a href="#agreement">TERMS</a><a href="#privacy">PRIVACY POLICY</a></div></div>'+
'<div class="biz"><span><u>COMPANY</u>Aaretam</span><span><u>CEO</u>Ham Nari</span><span><u>BUSINESS LICENSE</u>181-02-03969</span><span><u>MAIL-ORDER LICENSE</u>2026-Uijeongbusongsan-0595</span><span><u>ADDRESS</u>206, 1701 Dongil-ro, Nowon-gu, Seoul</span><span><u>CALL</u>010-2977-0626</span><span><u>CONTACT</u>Q&amp;A board</span><span><u>HOURS</u>Mon–Fri 10:00–16:00</span></div>'+
'<div class="cp">© Aaretam. All rights reserved.</div></footer>';
b.insertAdjacentHTML('afterbegin',hd+mn); var m=document.querySelector('main'); if(m) m.insertAdjacentHTML('afterend',ft);
var h=document.querySelector('.hd');
function sc(){ if(!over) return; var top=window.scrollY<(window.innerWidth<768?window.innerWidth*1.25:window.innerHeight)-60; h.classList.toggle('over',top); h.classList.toggle('solid',!top); }
window.addEventListener('scroll',sc,{passive:true}); sc();
function op(o){ b.classList.toggle('mopen',o); }
document.querySelector('.mbtn').onclick=function(){op(true)};
document.querySelector('.mclose').onclick=function(){op(false)};
document.querySelector('.mn-dim').onclick=function(){op(false)};
document.querySelectorAll('.mn [data-t]').forEach(function(t){ t.onclick=function(){ t.parentNode.classList.toggle('open'); }; });
if(/[?&]menu=1/.test(location.search)) op(true);
/* 시안용 사진 자리: assets_gen 파일이 없으면 그 칸을 숨긴다(빈 칸 0) */
function gone(im){ var s=im.closest('[data-slot]'); if(s) s.hidden=true; else im.remove(); var w=im.closest('.swap'); if(w&&!w.querySelector('.h2')) w.classList.remove('swap'); recount(); mkdots(); }
function recount(){ var c=document.querySelector('[data-count]'); if(c) c.textContent=document.querySelectorAll('.grid .card:not([hidden]):not(.soon):not(.tile)').length; }
var gal=document.querySelector('.pd .gal'), dotbox=document.querySelector('.pd .dots');
function mkdots(){ if(!gal||!dotbox) return; var n=gal.querySelectorAll('.ph:not([hidden])').length; dotbox.innerHTML=new Array(n+1).join('<i></i>'); var f=dotbox.querySelector('i'); if(f) f.className='on'; }
var GEN=window.AARETAM_GEN||[], GP='../assets_gen/out/';
document.querySelectorAll('source[data-gen]').forEach(function(s){ var f=s.dataset.src; if(GEN.indexOf(f)<0) s.remove(); else s.srcset=GP+f; });
document.querySelectorAll('img[data-gen]').forEach(function(im){ var f=im.dataset.src; if(GEN.indexOf(f)<0){ gone(im); return; } im.addEventListener('error',function(){gone(im)}); im.src=GP+f; });
/* 컬러칩: 그 색 사진이 있을 때만 칩을 보이고, 누르면 사진이 바뀐다(가짜 색 없음) */
document.querySelectorAll('[data-chips]').forEach(function(g){
 var box=g.closest('.card,.feat,.pd'), ph=box&&box.querySelector('.im img,.ph img'), org=ph&&ph.getAttribute('src'), lab=g.querySelector('.chiplabel')||(box&&box.querySelector('.chiplabel'));
 g.querySelectorAll('.chip').forEach(function(c){
  if(c.dataset.need){ var nf=c.dataset.need.split('/').pop(); if(GEN.indexOf(nf)<0){ c.remove(); return; } }
  c.addEventListener('click',function(e){ e.preventDefault(); g.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('on',x===c)}); if(lab) lab.textContent=c.dataset.name; if(ph) ph.setAttribute('src',c.dataset.need||org); });
 });
});
document.querySelectorAll('.itabs button').forEach(function(t){ t.onclick=function(){ document.querySelectorAll('.itabs button').forEach(function(x){x.classList.toggle('on',x===t)}); document.querySelectorAll('.tabs-blk .pane').forEach(function(p){p.classList.toggle('on',p.id===t.dataset.p)}); }; });
mkdots(); recount();
document.querySelectorAll('.acc .ah').forEach(function(h){ h.onclick=function(){ var o=h.parentNode.classList.toggle('open'); h.setAttribute('aria-expanded',o); }; });
/* 휴대폰 하단 구매 띠: 본문 구매 버튼이 화면 밖으로 나가면 나타남 */
var ib=document.querySelector('.pd .info .btns'), mb=document.querySelector('.mbar');
if(ib&&mb&&'IntersectionObserver' in window) new IntersectionObserver(function(e){ mb.classList.toggle('show',!e[0].isIntersecting&&e[0].boundingClientRect.top<0); }).observe(ib);
if(gal) gal.addEventListener('scroll',function(){ var i=Math.round(gal.scrollLeft/gal.clientWidth); dotbox.querySelectorAll('i').forEach(function(d,k){d.classList.toggle('on',k===i)}); },{passive:true});
})();