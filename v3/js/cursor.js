/* K261230-707a: 홈 사진 위 마우스 → 로고 글자 하나씩 + 뒤로 빛이 따라옴 (PC 마우스만, 휴대폰·동작 줄이기 켬은 꺼짐) */
(function(){
  var mq = window.matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  var fp = document.querySelector('[data-fp]');
  if (!fp || !mq.matches) return;
  var L = ['l0','l1','l2','l3','l4','l5','l6'], STEP = 95, MAX = 14;
  L.forEach(function(n){ var i = new Image(); i.src = 'img/lt/' + n + '.png'; });  // 미리 받아 첫 글자도 바로 보이게
  var layer = document.createElement('div'); layer.className = 'cl-layer'; layer.setAttribute('aria-hidden', 'true');
  var glow = document.createElement('div'); glow.className = 'cl-glow'; layer.appendChild(glow);
  document.body.appendChild(layer);
  var mx = -999, my = -999, gx = -999, gy = -999, lx = null, ly = null, dist = 0, k = 0, live = false;
  function onPhoto(){ return !document.documentElement.classList.contains('fp-at-foot') && !document.documentElement.classList.contains('m-menu-open'); }
  function spawn(x, y){
    var im = document.createElement('img'); im.className = 'cl-l'; im.alt = '';
    im.src = 'img/lt/' + L[k] + '.png'; k = (k + 1) % L.length;
    im.style.setProperty('--x', x + 'px'); im.style.setProperty('--y', y + 'px');
    im.style.setProperty('--r', (Math.random() * 20 - 10).toFixed(1) + 'deg');
    im.addEventListener('animationend', function(){ im.remove(); });
    layer.appendChild(im);
    var ls = layer.querySelectorAll('.cl-l'); if (ls.length > MAX) ls[0].remove();
  }
  document.addEventListener('pointermove', function(e){
    if (e.pointerType && e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    var ok = onPhoto() && fp.contains(e.target);
    if (!ok){ live = false; layer.classList.remove('on'); lx = null; return; }
    if (!live){ live = true; layer.classList.add('on'); if (gx < -900){ gx = mx; gy = my; } }
    if (lx === null){ lx = mx; ly = my; k = 0; spawn(mx, my); return; }  // 들어오면 'A'부터
    dist += Math.hypot(mx - lx, my - ly); lx = mx; ly = my;
    if (dist >= STEP){ dist = 0; spawn(mx, my); }
  }, {passive: true});
  document.addEventListener('pointerleave', function(){ live = false; layer.classList.remove('on'); lx = null; });
  document.documentElement.addEventListener('mouseleave', function(){ live = false; layer.classList.remove('on'); lx = null; });
  (function loop(){ gx += (mx - gx) * .12; gy += (my - gy) * .12; glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)'; requestAnimationFrame(loop); })();
})();
