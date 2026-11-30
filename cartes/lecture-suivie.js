/* Lecture suivie : le vers lu s'illumine et une plume dorée glisse dessous.
   Usage : <div class="poem-fr" data-sync="debut-fin;debut-fin;...">  (secondes, un couple par vers)
           <script src="lecture-suivie.js"></script>  (après #poemAudio) */
(function () {
  var box = document.querySelector('.poem-fr[data-sync]');
  var audio = document.getElementById('poemAudio');
  if (!box || !audio) return;
  var times = box.dataset.sync.split(';').map(function (p) { return p.split('-').map(parseFloat); });

  // Découpe le poème en vers (séparés par <br>)
  var parts = box.innerHTML.split(/<br\s*\/?>/i), html = '', n = 0;
  parts.forEach(function (p, i) {
    var txt = p.trim();
    if (txt) { html += '<span class="ls-l" data-i="' + n + '">' + txt + '</span>'; n++; }
    if (i < parts.length - 1) html += '<br>';
  });
  box.innerHTML = html;
  var lines = box.querySelectorAll('.ls-l');

  var st = document.createElement('style');
  st.textContent =
    '.poem-fr{position:relative}' +
    '.ls-l{transition:color .5s,opacity .5s,text-shadow .5s;border-radius:6px}' +
    '.ls-play .ls-l{opacity:.45}' +
    '.ls-play .ls-l.on{opacity:1;color:#fff4c2;text-shadow:0 0 14px rgba(255,214,120,.75)}' +
    '.ls-play .ls-l.done{opacity:.75}' +
    '.ls-ink{position:absolute;height:2px;border-radius:2px;background:linear-gradient(90deg,#c99a45,#fff0b8);box-shadow:0 0 8px rgba(255,200,90,.9);pointer-events:none;width:0;transition:opacity .6s}' +
    '.ls-q{position:absolute;width:38px;height:38px;pointer-events:none;opacity:0;transition:opacity .4s;filter:drop-shadow(0 0 6px rgba(255,210,120,.9));z-index:3}' +
    '.ls-play .ls-q{opacity:1}.ls-q svg{display:block}';
  document.head.appendChild(st);

  var q = document.createElement('div');
  q.className = 'ls-q';
  q.innerHTML = '<svg viewBox="0 0 64 64" width="100%" height="100%"><defs><linearGradient id="lsg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#b8863a"/><stop offset=".45" stop-color="#f6dc95"/><stop offset="1" stop-color="#fff8e0"/></linearGradient></defs><path d="M10 54C18 36 34 14 60 3c-6 13-16 25-27 33 6-1 10-2 14-5-6 9-18 16-30 20z" fill="url(#lsg)" stroke="#8a6424" stroke-width="1"/><path d="M12 52C24 38 40 20 56 7" stroke="#8a6424" stroke-width="1.2" fill="none"/><path d="M10 54L4 61l3-1 1 1 4-6z" fill="#3a2a12"/></svg>';
  box.appendChild(q);
  var inks = [];

  var cur = -1, raf = 0;
  function rectsOf(el) {
    var b = box.getBoundingClientRect();
    var out = [];
    Array.prototype.forEach.call(el.getClientRects(), function (r) {
      if (r.width < 1) return;
      var o = { l: r.left - b.left, r: r.right - b.left, b: r.bottom - b.top };
      var m = out.filter(function (x) { return Math.abs(x.b - o.b) < 4; })[0];
      if (m) { m.l = Math.min(m.l, o.l); m.r = Math.max(m.r, o.r); } else out.push(o);
    });
    return out.sort(function (x, y) { return x.b - y.b; });
  }
  function frame() {
    var t = audio.currentTime, idx = -1;
    for (var i = 0; i < times.length; i++) if (t >= times[i][0] - 0.15 && t <= times[i][1] + 0.35) { idx = i; break; }
    if (idx !== cur) {
      if (cur >= 0 && lines[cur]) lines[cur].classList.replace('on', 'done');
      cur = idx;
      if (idx >= 0 && lines[idx]) {
        lines[idx].classList.add('on');
        var r = lines[idx].getBoundingClientRect();
        if (r.top < innerHeight * 0.3 || r.bottom > innerHeight * 0.75) lines[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    if (idx >= 0 && lines[idx]) {
      var a = times[idx], k = Math.max(0, Math.min(1, (t - a[0]) / (a[1] - a[0])));
      var rs = rectsOf(lines[idx]), tot = rs.reduce(function (s, r) { return s + r.r - r.l; }, 0), d = k * tot;
      for (var j = 0; j < rs.length; j++) {
        var w = rs[j].r - rs[j].l;
        var ink = inks[idx * 4 + j];
        if (!ink) { ink = document.createElement('div'); ink.className = 'ls-ink'; box.appendChild(ink); inks[idx * 4 + j] = ink; }
        ink.style.left = rs[j].l + 'px'; ink.style.top = (rs[j].b - 3) + 'px';
        ink.style.width = Math.max(0, Math.min(w, d)) + 'px';
        if (d >= 0 && d <= w) { q.style.left = (rs[j].l + d - 4) + 'px'; q.style.top = (rs[j].b - 36) + 'px'; d = -1; }
        else if (d > w) d -= w;
      }
    }
    if (!audio.paused) raf = requestAnimationFrame(frame);
  }
  function reset() {
    box.classList.remove('ls-play'); cur = -1;
    lines.forEach(function (l) { l.classList.remove('on', 'done'); });
    inks.forEach(function (i) { if (i) i.remove(); }); inks = [];
  }
  audio.addEventListener('play', function () { box.classList.add('ls-play'); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); });
  audio.addEventListener('pause', function () { if (audio.currentTime === 0) reset(); });
  audio.addEventListener('ended', function () { setTimeout(reset, 2500); });
  audio.addEventListener('seeked', function () { if (audio.currentTime === 0) reset(); });
})();
