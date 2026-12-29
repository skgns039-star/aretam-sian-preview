/* Aaretam 시안 3차 — 쪽 전용 움직임(공통 움직임은 motion/motion.js 위젯 담당 data-m-*).
   1) --vh  2) 첫 화면 사진 바꾸기(5초, 동작 줄이기면 0.2초 디졸브·자동 넘김 멈춤)  3) 목록 카테고리 거르기·정렬·주소 #카테고리
   4) 서랍 열리면 Lenis 멈춤 */
(function () {
  var d = document, html = d.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)'), vw0 = 0;
  function setVh() { if (innerWidth !== vw0) { vw0 = innerWidth; html.style.setProperty('--vh', innerHeight / 100 + 'px'); } }
  setVh(); addEventListener('resize', setVh);
  d.addEventListener('DOMContentLoaded', function () {
    // 2) hero
    var hs = d.querySelector('.hs');
    if (hs) {
      var sl = [].slice.call(hs.querySelectorAll('.hs-slide')), dt = [].slice.call(hs.querySelectorAll('.hs-dot')), i = 0, t;
      var go = function (n) { sl[i].classList.remove('on'); dt[i].classList.remove('on'); i = (n + sl.length) % sl.length; sl[i].classList.add('on'); dt[i].classList.add('on'); };
      var auto = function () { clearInterval(t); if (!RM.matches) t = setInterval(function () { go(i + 1); }, 5000); };
      dt.forEach(function (b, n) { b.addEventListener('click', function () { go(n); auto(); }); });
      var x0 = null;
      hs.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      hs.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); auto(); } x0 = null; });
      auto();
    }
    // 3) list filter / sort
    var grid = d.querySelector('[data-grid]');
    if (grid) {
      var items = [].slice.call(grid.children), order = items.slice(), tabs = [].slice.call(d.querySelectorAll('.ct')), tot = d.querySelector('[data-total]'), sort = d.querySelector('.sort');
      var setCat = function (c) {
        c = (c || 'ALL').toUpperCase(); if (!tabs.some(function (b) { return b.getAttribute('data-cat') === c; })) c = 'ALL';
        tabs.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-cat') === c); });
        var n = 0; items.forEach(function (it) { var ok = c === 'ALL' || it.getAttribute('data-cat') === c; it.classList.toggle('hide', !ok); if (ok) n++; });
        if (tot) tot.textContent = n;
      };
      tabs.forEach(function (b) { b.addEventListener('click', function () { var c = b.getAttribute('data-cat'); history.replaceState(null, '', c === 'ALL' ? location.pathname : '#' + c); setCat(c); }); });
      addEventListener('hashchange', function () { setCat(location.hash.slice(1)); });
      setCat(location.hash.slice(1));
      if (sort) sort.addEventListener('change', function () {
        var v = sort.value, a = order.slice();
        var pr = function (el) { return +el.getAttribute('data-price'); };
        if (v === 'low') a.sort(function (x, y) { return pr(x) - pr(y); });
        else if (v === 'high') a.sort(function (x, y) { return (pr(y) % 999999) - (pr(x) % 999999); });
        else if (v === 'name') a.sort(function (x, y) { return x.getAttribute('data-name').localeCompare(y.getAttribute('data-name'), 'ko'); });
        else if (v === 'pop') a = [0, 1, 5, 7, 2, 6, 3, 8, 4, 9].map(function (k) { return order[k]; }).filter(Boolean);
        a.forEach(function (el) { grid.appendChild(el); });
      });
    }
    // 3-1) 색 칩(고객 12/30): PC(마우스 있음)는 칩에 올리면 사진이 그 색으로 바뀌고 떼면 고른 색으로 돌아감, 누르면 그 색으로 고정 · 휴대폰은 눌러서 바뀜.
    //      사진이 바뀔 때만 0.15초 흐려졌다 바뀜(동작 줄이기면 바로). 카드(.item) 또는 data-target(상세)의 사진을 바꾼다
    var HOVER = matchMedia('(hover: hover) and (pointer: fine)');
    [].slice.call(d.querySelectorAll('[data-chips]')).forEach(function (box) {
      var item = box.closest('.item'), gal = box.getAttribute('data-gal') && d.querySelector(box.getAttribute('data-gal'));
      var main = gal || (item && item.querySelector('.thumb > img')), lab = box.querySelector('.chiplabel');
      if (!main) return;
      var chips = [].slice.call(box.querySelectorAll('.chip')), sel = box.querySelector('.chip.on') || chips[0];
      var show = gal ? function (c) {  // 상세: 고른 색 사진을 갤러리 맨 위로(0.15초 흐려졌다 나타남)
        var k = c.getAttribute('data-color'), sl = [].slice.call(gal.children), first = sl.filter(function (e) { return e.getAttribute('data-color') === k; });
        if (lab) lab.textContent = c.getAttribute('aria-label');
        if (sl[0] === first[0]) return;
        var put = function () { first.slice().reverse().forEach(function (e) { gal.insertBefore(e, gal.firstChild); }); gal.style.opacity = '1'; };
        if (RM.matches) { put(); return; }
        gal.style.transition = 'opacity .15s linear'; gal.style.opacity = '0'; setTimeout(put, 150);
      } : function (c) {
        var src = c.getAttribute('data-src'), name = c.getAttribute('aria-label');
        if (main.getAttribute('src') === src) { if (lab) lab.textContent = name; return; }
        var els = [main].concat(lab ? [lab] : []), t = RM.matches ? 100 : 150;
        els.forEach(function (e) { e.style.transition = 'opacity ' + t / 1000 + 's linear'; e.style.opacity = '0'; });
        setTimeout(function () {
          if (lab) lab.textContent = name; if (item) item.classList.toggle('alt-on', c !== chips[0]);
          var on = function () { els.forEach(function (e) { e.style.opacity = '1'; }); };
          main.onload = on; main.src = src; if (main.complete) on();
        }, t);
      };
      chips.forEach(function (c) {
        c.addEventListener('click', function () { sel = c; chips.forEach(function (o) { o.classList.toggle('on', o === c); }); show(c); });
        c.addEventListener('mouseenter', function () { if (HOVER.matches) show(c); });
      });
      box.addEventListener('mouseleave', function () { if (HOVER.matches) show(sel); });
    });
    // 3-2) 상세 안내 탭(고객 12/30 2번 ③ 소재·사이즈·배송): 누르면 바로 바뀜(움직임 없음)
    [].slice.call(d.querySelectorAll('[data-tabs]')).forEach(function (t) {
      var hs = [].slice.call(t.querySelectorAll('.tb-h button')), ps = [].slice.call(t.querySelectorAll('.tb-p'));
      hs.forEach(function (h, n) { h.addEventListener('click', function () { hs.forEach(function (o, k) { o.classList.toggle('on', k === n); o.setAttribute('aria-selected', k === n); ps[k].classList.toggle('on', k === n); }); }); });
    });
    // 3-3) 맨 위로: 부드럽게 굴러가지 않고 바로(고객 12/30 5번 — 사진 전환 말고는 움직임 끔). motion.js 의 smooth 처리보다 먼저 잡음
    d.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-m-totop] a'); if (!a) return; e.preventDefault(); e.stopPropagation(); scrollTo(0, 0); }, true);
    // 4) drawer ↔ Lenis
    new MutationObserver(function () {
      var L = window.Motion && Motion.lenis; if (!L) return;
      html.classList.contains('m-menu-open') ? L.stop() : L.start();
    }).observe(html, { attributes: true, attributeFilter: ['class'] });
  });
})();
