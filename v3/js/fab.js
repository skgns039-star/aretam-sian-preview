/* K261230-56d8 플로팅 묶음 등장 · K261230-6ad3 ↑ 맨 위로 뺌(대표님 12/30 08:32)
   K261230-5039(대표님 12/30 08:50 오른쪽으로): 스크롤하다 플로팅이 구매·CTA 버튼·선택 칸 위에 오면 그동안만 0.2초 흐려져 비켜 줌(누르는 버튼과 겹침 0) */
(function () {
  var AVOID = '.pd-btns .btn, .hs-cap .btn, .pd-opt .sel, .pd-opt .chip, .tb-h button, .cats .ct, .sort, .item .name, .item .chip, [data-m-totop] a';
  document.addEventListener('DOMContentLoaded', function () {
    var fab = document.querySelector('[data-fab]'); if (!fab) return;
    requestAnimationFrame(function () { fab.classList.add('is-in'); });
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
