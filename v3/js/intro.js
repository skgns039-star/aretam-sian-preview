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
      k.classList.remove('gone', 'play', 'css'); k.style.removeProperty('--r'); var cc = k.parentNode; if (cc) cc.classList.remove('skf-go');
      var v = k.querySelector('video'); if (v) { v.onplaying = v.ontimeupdate = v.onended = null; v.pause(); try { v.currentTime = 0; } catch (e) {} }
    };
    // ---------- K261230-ae26: 스케치·영상 자리를 원본 사진과 똑같이 맞춤(창 비율이 달라도 위가 넘쳐 잘리지 않게) ----------
    // 스케치는 원본 사진을 가운데 기준 9:16(휴대폰)·16:9(PC)로 잘라 만든 것 → 화면에 원본이 놓인 자리를 계산해 같은 자리에 둔다.
    // 스케치가 화면을 다 못 덮는 띠는 원본 사진을 흑백으로 보여 주고, 영상이 끝나면 함께 색이 돌아온다.
    var FE = 28; // 띠 쪽 가장자리 부드럽게(px)
    var place = function (el, x, y, w, h, msk) {
      var st = el.style; st.left = x + 'px'; st.top = y + 'px'; st.width = w + 'px'; st.height = h + 'px'; st.right = st.bottom = 'auto'; st.maxWidth = st.maxHeight = 'none';
      st.webkitMaskImage = st.maskImage = msk || ''; st.webkitMaskComposite = msk ? 'source-in' : ''; st.maskComposite = msk ? 'intersect' : '';
    };
    var featherOf = function (x, y, w, h, W, H) {
      var L = x > 1 ? FE : 0, T = y > 1 ? FE : 0, R = x + w < W - 1 ? FE : 0, B = y + h < H - 1 ? FE : 0;
      if (!(L || T || R || B)) return '';
      return 'linear-gradient(to right,transparent 0,#000 ' + L + 'px,#000 calc(100% - ' + R + 'px),transparent 100%),linear-gradient(to bottom,transparent 0,#000 ' + T + 'px,#000 calc(100% - ' + B + 'px),transparent 100%)';
    };
    var fit = function (s) {
      var c = s.querySelector('.fp-card'), k = c && c.querySelector('.sk'); if (!k) return;
      var W = c.offsetWidth, H = c.offsetHeight, mob = MOB(); if (!W || !H) return;
      var pair = mob ? null : c.querySelector('.pair');
      var ph = c.querySelector('.pair img') || c.querySelector('picture img') || c.querySelector(':scope > img');
      if (!ph) return;
      if (!ph.naturalWidth) { if (!ph._fitw) { ph._fitw = 1; ph.loading = 'eager'; ph.addEventListener('load', function () { fit(s); }, { once: true }); } return; }
      var ow = ph.naturalWidth, oh = ph.naturalHeight;
      var still = k.querySelector(mob ? 'img.m' : 'img.pc'), v = k.querySelector('video'), cover = true;
      k.classList.remove('split'); if (k._halves) k._halves.forEach(function (h) { h.style.display = 'none'; });
      if (!pair) {
        var a = mob ? 9 / 16 : 16 / 9, cw, ch, cx, cy;
        if (ow / oh > a) { ch = oh; cw = oh * a; cx = (ow - cw) / 2; cy = 0; } else { cw = ow; ch = ow / a; cx = 0; cy = (oh - ch) / 2; }
        var sc = Math.max(W / ow, H / oh), x = (W - ow * sc) / 2 + cx * sc, y = (H - oh * sc) / 2 + cy * sc, w = cw * sc, h = ch * sc;
        var m = featherOf(x, y, w, h, W, H); cover = !m;
        [still, v].forEach(function (el) { if (el) place(el, x, y, w, h, m); });
      } else {
        // PC 두 장(블록 팬츠): 스케치 = 두 사진을 각각 8:9로 자른 것을 나란히 붙인 그림
        var cwid = W / 2, s2 = Math.max(cwid / ow, H / oh), hh = ow * 9 / 8, top = (H - oh * s2) / 2 + (oh - hh) / 2 * s2;
        if (cwid / H >= ow / oh - 0.002) { // 두 사진이 가로로 다 보임 → 한 장으로 맞춤
          var m2 = featherOf(0, top, W, hh * s2, W, H); cover = !m2;
          [still, v].forEach(function (el) { if (el) place(el, 0, top, W, hh * s2, m2); });
        } else { // 칸이 좁아 두 사진 양옆이 잘림 → 스케치를 반쪽씩 두 칸에 맞추고, 영상 대신 부드러운 전환
          k.classList.add('split');
          if (!k._halves) k._halves = [0, 1].map(function () { var d0 = d.createElement('div'); d0.className = 'skh'; var im = d.createElement('img'); im.alt = ''; d0.appendChild(im); k.insertBefore(d0, k.firstChild); return d0; });
          var ox = (cwid - ow * s2) / 2, m3 = featherOf(0, top, cwid, hh * s2, cwid, H); cover = !m3;
          k._halves.forEach(function (d0, i) {
            d0.style.cssText = 'position:absolute;top:0;height:100%;overflow:hidden;left:' + (i * cwid) + 'px;width:' + cwid + 'px';
            var im = d0.firstChild; if (im.getAttribute('src') !== still.getAttribute('src')) im.src = still.getAttribute('src');
            place(im, i ? ox - ow * s2 : ox, top, ow * s2 * 2, hh * s2, '');
            d0.style.webkitMaskImage = d0.style.maskImage = m3;
            if (m3) { d0.style.webkitMaskComposite = 'source-in'; d0.style.maskComposite = 'intersect'; }
          });
        }
      }
      c.classList.toggle('skf', !cover); // 띠가 있으면 원본을 흑백으로
    };
    var fitAll = function () { secs.forEach(fit); };
    var finish = function (k, tok) { if (k._tok === tok) { k.dataset.st = 'gone'; k.classList.add('gone'); } };
    var cssReveal = function (k, tok) { if (k._tok !== tok) return; k.classList.add('css'); k.parentNode.classList.add('skf-go', 'skf-fast'); var t0 = performance.now(), D = 800; (function f(t) { if (k._tok !== tok) return; var p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3); k.style.setProperty('--r', (e * 110) + '%'); if (p < 1) requestAnimationFrame(f); else finish(k, tok); })(t0); };
    var reveal = function (s) {
      var k = s && s.querySelector('.sk'); if (!k || (k.dataset.st && k.dataset.st !== 'idle')) return;
      k.dataset.st = 'play'; var tok = k._tok = (k._tok || 0) + 1;
      var v = k.querySelector('video'), u = v && srcOf(v);
      if (!v || !u || k.classList.contains('split')) { cssReveal(k, tok); return; }
      if (v.getAttribute('src') !== u) { v.src = u; v.preload = 'auto'; v.load(); }
      var started = false; k._fall = setTimeout(function () { if (!started) cssReveal(k, tok); }, 2500);
      v.onplaying = function () { if (k._tok !== tok) return; started = true; clearTimeout(k._fall); k.classList.add('play'); k.parentNode.classList.remove('skf-fast'); k.parentNode.classList.add('skf-go'); };
      v.ontimeupdate = function () { if (v.duration && v.currentTime > v.duration - 0.12) { v.ontimeupdate = null; finish(k, tok); } };
      v.onended = function () { finish(k, tok); };
      try { v.currentTime = 0; } catch (e) {}
      v.defaultPlaybackRate = v.playbackRate = 2; // K261230-72d5: 전환 4초 → 2초
      var p = v.play(); if (p && p.catch) p.catch(function () { if (k._tok !== tok) return; clearTimeout(k._fall); cssReveal(k, tok); });
    };
    var warm = function () { var i = secs.indexOf(cur()); [i, i + 1, i - 1].forEach(function (n) { var v = secs[n] && secs[n].querySelector('.sk video'); if (v && !v.getAttribute('src')) { v.src = srcOf(v); v.preload = 'auto'; } }); };
    var wasOn = secs.map(function (s) { return s.classList.contains('on'); });
    var onEnter = function (s) { reset(s); fit(s); warm(); if (!html.classList.contains('ld-done')) return; if (!HOVER) setTimeout(function () { if (s.classList.contains('on')) reveal(s); }, 150); };
    var onLeave = function (s) { setTimeout(function () { if (!s.classList.contains('on')) reset(s); }, 650); };
    if (RM) { secs.forEach(function (s) { var k = s.querySelector('.sk'); if (k) k.classList.add('gone'); }); }
    else {
      new MutationObserver(function () { secs.forEach(function (s, n) { var on = s.classList.contains('on'); if (on !== wasOn[n]) { wasOn[n] = on; if (on) onEnter(s); else onLeave(s); } }); })
        .observe(fp, { subtree: true, attributes: true, attributeFilter: ['class'] });
      if (HOVER) addEventListener('mousemove', function () { if (html.classList.contains('ld-done')) reveal(cur()); }, { passive: true });
      else addEventListener('touchstart', function () { if (html.classList.contains('ld-done')) reveal(cur()); }, { passive: true });
      setTimeout(warm, 50);
    }
    fitAll(); addEventListener('resize', function () { clearTimeout(fitAll._t); fitAll._t = setTimeout(fitAll, 120); }, { passive: true }); addEventListener('load', fitAll, { once: true });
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
