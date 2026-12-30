/* K261230-457e 홈 인트로 — 로딩(uramabuta 실측 타이밍) + 쪽마다 스케치→원본 영상 + mimom식 카드 */
(function () {
  var d = document, html = d.documentElement;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MOB = function () { return matchMedia('(max-width:767px)').matches; };
  d.addEventListener('DOMContentLoaded', function () {
    var fp = d.querySelector('[data-fp]'); if (!fp) return;
    var secs = [].slice.call(fp.querySelectorAll('[data-fp-sec]'));
    // ---------- 스케치 층 ----------
    var reset = function (s) { var k = s.querySelector('.sk'); if (!k) return; k.classList.remove('gone', 'play', 'css'); k.style.removeProperty('--r'); var v = k.querySelector('video'); if (v) { v.pause(); try { v.currentTime = 0; } catch (e) {} } };
    var finish = function (k) { k.classList.add('gone'); };
    var cssReveal = function (k) { k.classList.add('css'); var t0 = performance.now(), D = 1500; (function f(t) { var p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3); k.style.setProperty('--r', (e * 110) + '%'); if (p < 1) requestAnimationFrame(f); else finish(k); })(t0); };
    var reveal = function (s) {
      var k = s.querySelector('.sk'); if (!k || k.classList.contains('gone') || k.dataset.busy) return;
      k.dataset.busy = '1'; setTimeout(function () { delete k.dataset.busy; }, 400);
      var v = k.querySelector('video'), src = v && (MOB() ? v.getAttribute('data-m') : v.getAttribute('data-pc'));
      if (!v || !src) { setTimeout(function () { cssReveal(k); }, 350); return; }
      if (v.getAttribute('src') !== src) { v.src = src; v.load(); }
      var started = false, fall = setTimeout(function () { if (!started) cssReveal(k); }, 2500);
      v.onplaying = function () { started = true; clearTimeout(fall); k.classList.add('play'); };
      v.ontimeupdate = function () { if (v.duration && v.currentTime > v.duration - 0.12) { v.ontimeupdate = null; finish(k); } };
      v.onended = function () { finish(k); };
      setTimeout(function () { try { v.currentTime = 0; } catch (e) {} var p = v.play(); if (p && p.catch) p.catch(function () { clearTimeout(fall); cssReveal(k); }); }, 350);
    };
    if (RM) { secs.forEach(function (s) { var k = s.querySelector('.sk'); if (k) k.classList.add('gone'); }); }
    else {
      new MutationObserver(function () { secs.forEach(function (s) { if (s.classList.contains('on')) { if (html.classList.contains('ld-done')) reveal(s); } else if (!s.classList.contains('on')) { var k = s.querySelector('.sk'); if (k && k.classList.contains('gone')) setTimeout(function () { if (!s.classList.contains('on')) reset(s); }, 700); } }); })
        .observe(fp, { subtree: true, attributes: true, attributeFilter: ['class'] });
      // 다음 쪽 영상 미리 받기(지금 쪽 + 다음 쪽만)
      var warm = function () { var i = secs.findIndex(function (s) { return s.classList.contains('on'); }); [i, i + 1].forEach(function (n) { var v = secs[n] && secs[n].querySelector('.sk video'); if (v && !v.getAttribute('src')) { v.src = MOB() ? v.getAttribute('data-m') : v.getAttribute('data-pc'); v.preload = 'auto'; } }); };
      setTimeout(warm, 50); fp.addEventListener('transitionend', warm);
    }
    // ---------- 마우스 따라 카드 살짝 기울기(mimom) ----------
    if (!RM && matchMedia('(hover:hover) and (pointer:fine)').matches) {
      var raf = 0; addEventListener('mousemove', function (e) { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; var s = fp.querySelector('.fp-sec.on .fp-card'); if (!s || !html.classList.contains('sk-ready')) return; var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; s.style.transform = 'perspective(1400px) rotateY(' + (x * 2.4) + 'deg) rotateX(' + (-y * 1.6) + 'deg) scale(1.015)'; }); });
      fp.addEventListener('transitionstart', function () { secs.forEach(function (s) { var c = s.querySelector('.fp-card'); if (c) c.style.transform = ''; }); });
    }
    // ---------- 로딩 ----------
    var ld = d.querySelector('[data-ld]');
    var start = function () { html.classList.add('ld-done', 'sk-ready'); var s = fp.querySelector('.fp-sec.on'); if (s) reveal(s); };
    if (!ld || RM) { if (ld) ld.classList.add('done'); start(); return; }
    html.classList.add('ld-on');
    var pct = ld.querySelector('[data-ld-pct]'), shown = 0, target = 0, t0 = performance.now();
    var first = secs[0], need = [].slice.call(first.querySelectorAll('img')).filter(function (im) { return im.offsetParent !== null || true; });
    var done = 0, total = need.length + 1;
    var bump = function () { done++; target = Math.round(done / total * 100); };
    need.forEach(function (im) { if (im.complete) bump(); else { im.addEventListener('load', bump, { once: true }); im.addEventListener('error', bump, { once: true }); } });
    if (d.readyState === 'complete') bump(); else addEventListener('load', bump, { once: true });
    setTimeout(function () { target = 100; }, 6000); // 느린 망: 6초 뒤에는 그냥 연다
    (function tick() {
      var minT = Math.min(1, (performance.now() - t0) / 1600); var cap = Math.round(minT * 100);
      shown = Math.min(target, cap, shown + 3); if (shown < Math.min(target, cap)) shown++;
      pct.textContent = 'Loading ' + shown + '%';
      if (shown < 100) return requestAnimationFrame(tick);
      setTimeout(function () {
        ld.classList.add('go');                          // 글자 숨김 + 스마일 550ms
        setTimeout(function () { ld.classList.add('open'); html.classList.add('ld-open'); html.classList.remove('ld-on'); }, 690); // 구멍 줌 1000ms
        setTimeout(function () { ld.classList.add('fade'); start(); }, 1000);  // 덮개 사라짐 800ms
        setTimeout(function () { ld.classList.add('done'); html.classList.remove('ld-open'); }, 1850);
      }, 250);
    })();
  });
})();
