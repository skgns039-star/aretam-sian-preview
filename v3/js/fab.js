/* K261230-56d8 플로팅 묶음: ↑ 맨 위로(홈 한 쪽씩 넘김이면 첫 쪽으로), 내려가면 ↑ 등장 */
(function () {
  var d = document;
  d.addEventListener('DOMContentLoaded', function () {
    var fab = d.querySelector('[data-fab]'); if (!fab) return;
    var top = fab.querySelector('.fab-top');
    requestAnimationFrame(function () { fab.classList.add('is-in'); });
    var down = false;
    var set = function (v) { if (v === down) return; down = v; fab.classList.toggle('is-down', v); top.classList.toggle('is-pop', v); };
    var fpDot = function () { return d.querySelector('.fp-dot'); };
    var check = function () { var f = fpDot(); set(f ? !f.classList.contains('on') : (scrollY || d.documentElement.scrollTop) > 300); };
    addEventListener('scroll', check, { passive: true });
    var f = fpDot(); if (f && window.MutationObserver) new MutationObserver(check).observe(f, { attributes: true, attributeFilter: ['class'] });
    check();
    top.addEventListener('click', function (e) {
      e.preventDefault();
      var f = fpDot(); if (f) { f.click(); return; }
      var L = window.Motion && Motion.lenis; if (L && L.scrollTo) { L.scrollTo(0); return; }
      scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
