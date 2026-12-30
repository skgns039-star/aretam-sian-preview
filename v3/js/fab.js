/* K261230-56d8 플로팅 묶음 등장 · K261230-6ad3 ↑ 맨 위로 뺌(대표님 12/30 08:32)
   K261230-5039(대표님 12/30 08:50 오른쪽으로): 스크롤하다 플로팅이 구매·CTA 버튼·선택 칸 위에 오면 그동안만 0.2초 흐려져 비켜 줌(누르는 버튼과 겹침 0) */
(function () {
  var AVOID = '.pd-btns .btn, .hs-cap .btn, .pd-opt .sel, .pd-opt .chip, .tb-h button, .cats .ct, .sort, .item .name, .item .chip, [data-m-totop] a';
  document.addEventListener('DOMContentLoaded', function () {
    var fab = document.querySelector('[data-fab]'); if (!fab) return;
    requestAnimationFrame(function () { fab.classList.add('is-in'); });
    // K261230-cf55(대표님 12/30 12:53): 로고를 누르면 홈 이동 대신 이 쪽 맨 위로 부드럽게
    var logo = fab.querySelector('.fab-logo');
    if (logo) logo.addEventListener('click', function (e) {
      e.preventDefault();
      var dot0 = document.querySelector('.fp-dot'); if (document.documentElement.classList.contains('is-fp-on') && dot0) { dot0.click(); return; } // 홈: 한 쪽씩 넘김 → 첫 쪽으로
      var L = window.Motion && Motion.lenis, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (L && L.scrollTo) L.scrollTo(0, { immediate: still }); else scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    });
    var items = [].slice.call(fab.querySelectorAll('.fab-i')), raf = 0;
    var hit = function (a, b) { return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; };
    var check = function () {
      raf = 0;
      var fr = items.map(function (e) { var r = e.getBoundingClientRect(); return { left: r.left - 6, right: r.right + 6, top: r.top - 6, bottom: r.bottom + 6 }; });
      var on = [].some.call(document.querySelectorAll(AVOID), function (e) {
        var r = e.getBoundingClientRect(); if (!r.width || !r.height) return false;
        return fr.some(function (f) { return hit(f, r); });
      });
      fab.classList.toggle('is-away', on);
    };
    var q = function () { if (!raf) raf = requestAnimationFrame(check); };
    addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); document.addEventListener('click', function () { setTimeout(q, 250); });
    setTimeout(check, 900);
  });
})();
