/* Interligne : chaque vers français est suivi de sa traduction russe (comme sur les cartes lues par Louis Yvon).
   Pour les cartes qui n'ont pas encore de voix. Dès qu'une voix est enregistrée, la carte passe à lecture-suivie.js. */
(function () {
  var box = document.querySelector('.poem-fr'), ruBox = document.querySelector('.poem-ru');
  if (!box || !ruBox || box.hasAttribute('data-sync') || box.querySelector('.ls-l')) return;
  function vers(el) { return el.innerHTML.split(/<br\s*\/?>/i).map(function (p) { return p.trim(); }); }
  var fr = vers(box), ru = vers(ruBox).filter(function (p) { return p.replace(/<[^>]+>/g, '').trim(); });
  var nFr = fr.filter(function (p) { return p.replace(/<[^>]+>/g, '').trim(); }).length;
  if (!nFr || !ru.length) return;
  var html = '', n = 0;
  fr.forEach(function (p, i) {
    if (p.replace(/<[^>]+>/g, '').trim()) {
      var ri = ru.length === nFr ? n : Math.min(ru.length - 1, Math.round(n * ru.length / nFr));
      html += '<span class="ls-l">' + p + '</span><br><span class="ls-t">' + ru[ri] + '</span>';
      n++;
    }
    if (i < fr.length - 1) html += '<br>';
  });
  box.innerHTML = html;
  var st = document.createElement('style');
  st.textContent = '.poem-fr{font-size:clamp(19px,5.3vw,24px)!important}' +
    '.poem-fr .ls-l{display:inline-block;line-height:1.4;margin-top:.2em}' +
    '.poem-fr .ls-t{display:inline-block;font-size:.97em;line-height:1.35;margin:0 0 .6em;color:#e2e9f1;opacity:.95;font-style:italic}';
  document.head.appendChild(st);
  ruBox.style.display = 'none';
  var prev = ruBox.previousElementSibling, next = ruBox.nextElementSibling;
  if (next && /divider/.test(next.className) && prev && /divider/.test(prev.className)) next.style.display = 'none';
})();
