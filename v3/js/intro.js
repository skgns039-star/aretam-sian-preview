/* K261230-457e·86b2·72d5 홈 인트로 — 로딩(uramabuta 실측 타이밍) + 쪽마다 스케치→원본 영상 + mimom식 카드 */
(function () {
  var d = document, html = d.documentElement;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MOB = function () { return matchMedia('(max-width:767px)').matches; };
  d.addEventListener('DOMContentLoaded', function () {
    var fp = d.querySelector('[data-fp]'); if (!fp) return;
    var secs = [].slice.call(fp.querySelectorAll('[data-fp-sec]'));
    // ---------- 스케치 층 (K261230-86b2: 마우스를 움직이면 바로 원본으로 · 위로 돌아와도 똑같이) ----------
    var HOVER = matchMedia('(hover:hover) and (pointer:fine)').matches;
    var cur = function () { return secs.filter(function (s) { return s.classList.contains('on'); })[0]; };
    var srcOf = function (v) { return MOB() ? v.getAttribute('data-m') : v.getAttribute('data-pc'); };
    var reset = function (s) {
      var k = s.querySelector('.sk'); if (!k) return;
      k._tok = (k._tok || 0) + 1; clearTimeout(k._fall); k.dataset.st = 'idle';
      k.classList.remove('gone', 'play', 'css'); k.style.removeProperty('--r');
      var v = k.querySelector('video'); if (v) { v.onplaying = v.ontimeupdate = v.onended = null; v.pause(); try { v.currentTime = 0; } catch (e) {} }
    };
    var finish = function (k, tok) { if (k._tok === tok) { k.dataset.st = 'gone'; k.classList.add('gone'); } };
    var cssReveal = function (k, tok) { if (k._tok !== tok) return; k.classList.add('css'); var t0 = performance.now(), D = 800; (function f(t) { if (k._tok !== tok) return; var p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3); k.style.setProperty('--r', (e * 110) + '%'); if (p < 1) requestAnimationFrame(f); else finish(k, tok); })(t0); };
    var reveal = function (s) {
      var k = s && s.querySelector('.sk'); if (!k || (k.dataset.st && k.dataset.st !== 'idle')) return;
      k.dataset.st = 'play'; var tok = k._tok = (k._tok || 0) + 1;
      var v = k.querySelector('video'), u = v && srcOf(v);
      if (!v || !u) { cssReveal(k, tok); return; }
      if (v.getAttribute('src') !== u) { v.src = u; v.preload = 'auto'; v.load(); }
      var started = false; k._fall = setTimeout(function () { if (!started) cssReveal(k, tok); }, 2500);
      v.onplaying = function () { if (k._tok !== tok) return; started = true; clearTimeout(k._fall); k.classList.add('play'); };
      v.ontimeupdate = function () { if (v.duration && v.currentTime > v.duration - 0.12) { v.ontimeupdate = null; finish(k, tok); } };
      v.onended = function () { finish(k, tok); };
      try { v.currentTime = 0; } catch (e) {}
      v.defaultPlaybackRate = v.playbackRate = 2; // K261230-72d5: 전환 4초 → 2초
      var p = v.play(); if (p && p.catch) p.catch(function () { if (k._tok !== tok) return; clearTimeout(k._fall); cssReveal(k, tok); });
    };
    var warm = function () { var i = secs.indexOf(cur()); [i, i + 1, i - 1].forEach(function (n) { var v = secs[n] && secs[n].querySelector('.sk video'); if (v && !v.getAttribute('src')) { v.src = srcOf(v); v.preload = 'auto'; } }); };
    var wasOn = secs.map(function (s) { return s.classList.contains('on'); });
    var onEnter = function (s) { reset(s); warm(); if (!html.classList.contains('ld-done')) return; if (!HOVER) setTimeout(function () { if (s.classList.contains('on')) reveal(s); }, 150); };
    var onLeave = function (s) { setTimeout(function () { if (!s.classList.contains('on')) reset(s); }, 650); };
    if (RM) { secs.forEach(function (s) { var k = s.querySelector('.sk'); if (k) k.classList.add('gone'); }); }
    else {
      new MutationObserver(function () { secs.forEach(function (s, n) { var on = s.classList.contains('on'); if (on !== wasOn[n]) { wasOn[n] = on; if (on) onEnter(s); else onLeave(s); } }); })
        .observe(fp, { subtree: true, attributes: true, attributeFilter: ['class'] });
      if (HOVER) addEventListener('mousemove', function () { if (html.classList.contains('ld-done')) reveal(cur()); }, { passive: true });
      else addEventListener('touchstart', function () { if (html.classList.contains('ld-done')) reveal(cur()); }, { passive: true });
      setTimeout(warm, 50);
    }
    // ---------- 마우스 따라 카드 살짝 기울기(mimom) ----------
    if (!RM && matchMedia('(hover:hover) and (pointer:fine)').matches) {
      var raf = 0; addEventListener('mousemove', function (e) { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; var s = fp.querySelector('.fp-sec.on .fp-card'); if (!s || !html.classList.contains('sk-ready')) return; var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; s.style.transform = 'perspective(1400px) rotateY(' + (x * 2.4) + 'deg) rotateX(' + (-y * 1.6) + 'deg) scale(1.015)'; }); });
      fp.addEventListener('transitionstart', function () { secs.forEach(function (s) { var c = s.querySelector('.fp-card'); if (c) c.style.transform = ''; }); });
    }
    // ---------- 로딩 ----------
    var ld = d.querySelector('[data-ld]');
    var start = function () { html.classList.add('ld-done', 'sk-ready'); if (!HOVER && !RM) reveal(cur()); };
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
