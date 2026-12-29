/* K261230-56d8 플로팅 묶음 등장 · K261230-6ad3 ↑ 맨 위로 뺌(대표님 12/30 08:32) */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var fab = document.querySelector('[data-fab]'); if (!fab) return;
    requestAnimationFrame(function () { fab.classList.add('is-in'); });
  });
})();
