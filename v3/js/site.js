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
    // 3-1) 색 칩: 누르면 같은 카드 사진이 그 색 사진으로(0.15초 흐려졌다 바뀜, 동작 줄이기면 바로)
    [].slice.call(d.querySelectorAll('[data-chips]')).forEach(function (box) {
      var item = box.closest('.item'), main = item && item.querySelector('.thumb > img'), lab = box.querySelector('.chiplabel');
      [].slice.call(box.querySelectorAll('.chip')).forEach(function (c) {
        c.addEventListener('click', function () {
          if (!main || c.classList.contains('on')) return;
          box.querySelectorAll('.chip').forEach(function (o) { o.classList.toggle('on', o === c); });
          if (lab) lab.textContent = c.getAttribute('aria-label');
          item.classList.toggle('alt-on', !c.previousElementSibling || c !== box.querySelector('.chip') ? true : false);
          if (c === box.querySelector('.chip')) item.classList.remove('alt-on');
          var src = c.getAttribute('data-src');
          if (RM.matches) { main.src = src; return; }
          main.style.transition = 'opacity .15s linear'; main.style.opacity = '0';
          setTimeout(function () { main.src = src; main.onload = function () { main.style.opacity = '1'; }; }, 150);
        });
      });
    });
    // 4) drawer ↔ Lenis
    new MutationObserver(function () {
      var L = window.Motion && Motion.lenis; if (!L) return;
      html.classList.contains('m-menu-open') ? L.stop() : L.start();
    }).observe(html, { attributes: true, attributeFilter: ['class'] });
  });
})();
