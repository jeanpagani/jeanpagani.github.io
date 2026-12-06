/* Lecture suivie :
   - le vers français lu s'illumine (doré) et une plume dorée glisse dessous ;
   - le vers russe correspondant s'illumine aussi (argenté) ;
   - un bandeau en bas de l'écran montre les deux vers ensemble ;
   - toucher un vers (français ou russe) le fait réécouter.
   Usage : <div class="poem-fr" data-sync="debut-fin;debut-fin;...">  (secondes, un couple par vers)
           <script src="lecture-suivie.js"></script>  (après #poemAudio) */
(function () {
  var box = document.querySelector('.poem-fr[data-sync]');
  var ruBox = document.querySelector('.poem-ru');
  var audio = document.getElementById('poemAudio');
  if (!box || !audio) return;
  var times = box.dataset.sync.split(';').map(function (p) { return p.split('-').map(parseFloat); });

  function split(el, cls) {
    var parts = el.innerHTML.split(/<br\s*\/?>/i), html = '', n = 0;
    parts.forEach(function (p, i) {
      var txt = p.trim();
      if (txt) { html += '<span class="' + cls + '" data-i="' + n + '">' + txt + '</span>'; n++; }
      if (i < parts.length - 1) html += '<br>';
    });
    el.innerHTML = html;
    return el.querySelectorAll('.' + cls);
  }
  var ruLines = ruBox ? split(ruBox, 'ls-r') : [];
  // Poème français en interligne : chaque vers français suivi de sa traduction russe
  (function () {
    var parts = box.innerHTML.split(/<br\s*\/?>/i), html = '', n = 0, nFr = parts.filter(function (p) { return p.trim(); }).length;
    parts.forEach(function (p, i) {
      var txt = p.trim();
      if (txt) {
        var ri = ruLines.length === nFr ? n : Math.min(ruLines.length - 1, Math.round(n * ruLines.length / nFr));
        var ru = ruLines[ri] ? ruLines[ri].textContent.replace(/\s+/g, ' ').trim() : '';
        html += '<span class="ls-l" data-i="' + n + '">' + txt + '</span>' + (ru ? '<br><span class="ls-t" data-i="' + n + '">' + ru.split(' ').map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ') + '</span>' : '');
        n++;
      }
      if (i < parts.length - 1) html += '<br>';
    });
    box.innerHTML = html;
  })();
  var lines = box.querySelectorAll('.ls-l');
  var tLines = box.querySelectorAll('.ls-t');
  function ruOf(i) {
    if (!ruLines.length) return null;
    if (ruLines.length === lines.length) return ruLines[i];
    return ruLines[Math.min(ruLines.length - 1, Math.round(i * ruLines.length / lines.length))];
  }

  var st = document.createElement('style');
  st.textContent =
    '.poem-fr{position:relative}' +
    '.ls-t{display:inline-block;font-size:1.12em;line-height:1.4;margin:0 0 .6em;color:#e2e9f1;opacity:.95;font-style:italic;transition:opacity .5s,color .5s,text-shadow .5s;cursor:pointer}' +
    '.ls-play .ls-t{opacity:.5}.ls-play .ls-t.done,.ls-play .ls-t.on{opacity:1}' +
    '.ls-t .w{transition:color .35s,text-shadow .35s,opacity .35s}.ls-play .ls-t.on .w{opacity:.45}' +
    '.ls-play .ls-t.on .w.lit,.ls-play .ls-t.done .w{opacity:1;color:#fff;text-shadow:0 0 12px rgba(210,230,255,.9),0 0 3px rgba(255,255,255,.6)}' +
    '.ls-l,.ls-r{transition:color .5s,opacity .5s,text-shadow .5s;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.ls-play .ls-l,.ls-play-ru .ls-r{opacity:.45}' +
    '.ls-play .ls-l.on{opacity:1;color:#fff4c2;text-shadow:0 0 14px rgba(255,214,120,.75)}' +
    '.ls-play .ls-l.done,.ls-play-ru .ls-r.done{opacity:.75}' +
    '.ls-play-ru .ls-r.on{opacity:1;color:#fff;text-shadow:0 0 12px rgba(200,225,255,.7)}' +
    '.ls-ink{position:absolute;height:2px;border-radius:2px;background:linear-gradient(90deg,#c99a45,#fff0b8);box-shadow:0 0 8px rgba(255,200,90,.9);pointer-events:none;width:0}' +
    '.ls-q{position:absolute;width:46px;height:20px;pointer-events:none;opacity:0;transition:opacity .4s;filter:drop-shadow(0 0 5px rgba(255,210,120,.8));z-index:3}' +
    '.ls-play .ls-q{opacity:1}.ls-star{transform-origin:9px 8.5px;animation:lsTw 1.4s ease-in-out infinite}@keyframes lsTw{50%{transform:scale(1.25) rotate(18deg)}}.ls-q svg,.ls-bq svg{display:block}' +
    '.ls-ctl{position:fixed;right:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:70;display:flex;gap:8px;padding:5px;border-radius:30px;background:rgba(8,12,24,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:1px solid rgba(216,184,112,.3);opacity:.85;transform:translateY(160%);visibility:hidden;transition:transform .45s cubic-bezier(.3,.9,.3,1),visibility 0s .45s,opacity .3s}' +
    '.ls-ctl.show{transform:none;visibility:visible;transition:transform .45s cubic-bezier(.3,.9,.3,1),visibility 0s,opacity .3s}.ls-ctl:active{opacity:1}' +
    '.ls-ctl button{width:42px;height:42px;border:0;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;background:rgba(216,184,112,.14);cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.ls-ctl button svg{width:22px;height:22px;display:block}' +
    '.ls-fold{overflow:hidden;transition:max-height .7s ease;-webkit-mask-image:linear-gradient(#000 45%,transparent);mask-image:linear-gradient(#000 45%,transparent)}' +
    '.ls-fold.open{-webkit-mask-image:none;mask-image:none}' +
    '.ls-more{display:block;margin:6px auto 4px;border:1px solid rgba(216,184,112,.6);background:rgba(216,184,112,.12);color:#f0d898;border-radius:30px;padding:10px 20px;font:600 14px/1 system-ui,-apple-system,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.ls-hint{text-align:center;font:500 13px/1.4 system-ui,-apple-system,sans-serif;color:rgba(240,216,152,.8);margin:4px 0 10px;letter-spacing:.3px}' +
    '.ls-band{position:fixed;left:0;right:0;bottom:0;z-index:60;padding:12px 18px calc(14px + env(safe-area-inset-bottom,0px));background:rgba(8,12,24,.92);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-top:1px solid rgba(216,184,112,.55);box-shadow:0 -10px 30px rgba(0,0,0,.45);text-align:center;transform:translateY(110%);transition:transform .5s cubic-bezier(.3,.9,.3,1);pointer-events:none}' +
    '.ls-band.show{transform:none}' +
    '.ls-bfr{display:flex;align-items:flex-end;justify-content:center;gap:6px;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:21px;line-height:1.25;color:#fff0b8;text-shadow:0 0 10px rgba(255,210,120,.45);transition:opacity .3s}' +
    '.ls-bq{width:26px;height:26px;flex:none;margin-bottom:2px}' +
    '.ls-bru{margin-top:5px;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:17px;line-height:1.3;color:#e6edf5;opacity:.92;transition:opacity .3s}' +
    '.ls-bar{height:2px;margin:9px auto 0;max-width:260px;background:rgba(255,255,255,.12);border-radius:2px;overflow:hidden}' +
    '.ls-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#c99a45,#fff0b8)}';
  document.head.appendChild(st);

  var QUILL = '<svg viewBox="0 0 64 64" width="100%" height="100%"><defs><linearGradient id="lsg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#b8863a"/><stop offset=".45" stop-color="#f6dc95"/><stop offset="1" stop-color="#fff8e0"/></linearGradient></defs><path d="M10 54C18 36 34 14 60 3c-6 13-16 25-27 33 6-1 10-2 14-5-6 9-18 16-30 20z" fill="url(#lsg)" stroke="#8a6424" stroke-width="1"/><path d="M12 52C24 38 40 20 56 7" stroke="#8a6424" stroke-width="1.2" fill="none"/><path d="M10 54L4 61l3-1 1 1 4-6z" fill="#3a2a12"/></svg>';
  var QH = '<svg viewBox="0 0 46 20" width="100%" height="100%"><defs><linearGradient id="lsw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8d8"/><stop offset=".5" stop-color="#f5cf5e"/><stop offset="1" stop-color="#c08a28"/></linearGradient></defs><path d="M14 11.5L44 17" stroke="#7a4f22" stroke-width="2.6" stroke-linecap="round"/><path d="M14 10.8L44 16.3" stroke="#c99760" stroke-width="1" stroke-linecap="round"/><circle cx="43.2" cy="16.8" r="1.6" fill="#f0c75e"/><g class="ls-star"><path d="M9 1.5l2.1 4.6 5 .5-3.8 3.4 1.1 4.9L9 12.4l-4.4 2.5 1.1-4.9L1.9 6.6l5-.5z" fill="url(#lsw)" stroke="#a5761f" stroke-width=".6" stroke-linejoin="round"/></g></svg>';
  var PT = window.LS_POINTER || null; // pointeur personnalisé : {svg, w, h, dx, dy}
  var q = document.createElement('div'); q.className = 'ls-q'; q.innerHTML = PT ? PT.svg : QH; if (PT) { q.style.width = PT.w + 'px'; q.style.height = PT.h + 'px'; } box.appendChild(q); // petite baguette étoilée qui trace le trait doré

  // Petite aide au-dessus du poème français
  var hint = document.createElement('div');
  hint.className = 'ls-hint';
  hint.textContent = '👆 Нажмите на строку — и послушайте её';
  // (aide retirée : le bouton « Слушать стихотворение » suffit)

  // Bandeau de sous-titres
  var band = document.createElement('div');
  band.className = 'ls-band';
  band.innerHTML = '<div class="ls-bfr"><span class="ls-bq">' + QUILL + '</span><span class="ls-bt"></span></div><div class="ls-bru"></div><div class="ls-bar"><i></i></div>';
  band.style.display = 'none'; // bandeau remplacé par l'interligne russe
  var bt = band.querySelector('.ls-bt'), bru = band.querySelector('.ls-bru'), bar = band.querySelector('.ls-bar i');
  function clean(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }

  var inks = [], cur = -1, raf = 0;
  function rectsOf(el) {
    var b = box.getBoundingClientRect(), out = [];
    Array.prototype.forEach.call(el.getClientRects(), function (r) {
      if (r.width < 1) return;
      var o = { l: r.left - b.left, r: r.right - b.left, b: r.bottom - b.top };
      var m = out.filter(function (x) { return Math.abs(x.b - o.b) < 4; })[0];
      if (m) { m.l = Math.min(m.l, o.l); m.r = Math.max(m.r, o.r); } else out.push(o);
    });
    return out.sort(function (x, y) { return x.b - y.b; });
  }
  function clearInk(from) { for (var k = from * 4; k < inks.length; k++) if (inks[k]) { inks[k].remove(); inks[k] = null; } }
  function setStates(idx) {
    // tout ce qui a déjà été lu reste allumé, même pendant les pauses entre les vers
    var upto = idx >= 0 ? idx : (typeof lastLine === 'number' ? lastLine + 1 : 0);
    lines.forEach(function (l, i) {
      l.classList.toggle('on', i === idx); l.classList.toggle('done', i < upto);
      var tt = tLines[i]; if (tt) { tt.classList.toggle('on', i === idx); tt.classList.toggle('done', i < upto); }
      var r = ruOf(i);
      if (r) { r.classList.toggle('on', i === idx); r.classList.toggle('done', i < upto); }
    });
  }
  function show(idx) {
    if (idx < 0) return;
    bt.parentNode.style.opacity = 0; bru.style.opacity = 0;
    setTimeout(function () { bt.textContent = clean(lines[idx]); bru.textContent = clean(ruOf(idx)); bt.parentNode.style.opacity = 1; bru.style.opacity = .92; }, 150);
    var r = lines[idx].getBoundingClientRect(), bandH = 0;
    if (r.top < innerHeight * 0.2 || r.bottom > innerHeight - bandH - 40) {
      scrollTo({ top: scrollY + r.top - (innerHeight - bandH) / 2 + r.height / 2, behavior: 'smooth' });
    }
  }
  function frame() {
    var t = audio.currentTime, idx = -1;
    for (var i = 0; i < times.length; i++) if (t >= times[i][0] - 0.15 && t <= times[i][1] + 0.35) { idx = i; break; }
    if (idx !== cur) { cur = idx; if (idx >= 0) lastLine = idx; setStates(idx); show(idx); }
    if (idx >= 0) {
      var a = times[idx], k = Math.max(0, Math.min(1, (t - a[0]) / (a[1] - a[0])));
      bar.style.width = (k * 100) + '%';
      var tl = tLines[idx];
      if (tl) {
        var ws = tl.querySelectorAll('.w'), tot2 = 0, acc = 0;
        ws.forEach(function (w) { tot2 += w.textContent.length + 1; });
        ws.forEach(function (w) { acc += w.textContent.length + 1; w.classList.toggle('lit', acc - (w.textContent.length + 1) * 0.5 <= k * tot2 + 0.5); });
      }
      var rs = rectsOf(lines[idx]), tot = rs.reduce(function (s, r) { return s + r.r - r.l; }, 0), d = k * tot;
      for (var j = 0; j < rs.length; j++) {
        var w = rs[j].r - rs[j].l, ink = inks[idx * 4 + j];
        if (!ink) { ink = document.createElement('div'); ink.className = 'ls-ink'; box.appendChild(ink); inks[idx * 4 + j] = ink; }
        ink.style.left = rs[j].l + 'px'; ink.style.top = (rs[j].b - 3) + 'px';
        ink.style.width = Math.max(0, Math.min(w, d)) + 'px';
        if (d >= 0 && d <= w) { q.style.left = (rs[j].l + d - (PT ? PT.dx : 9)) + 'px'; q.style.top = (rs[j].b - (PT ? PT.dy : 11)) + 'px'; d = -1; }
        else if (d > w) d -= w;
      }
    }
    if (!audio.paused) raf = requestAnimationFrame(frame);
  }
  var ctl = document.createElement('div');
  ctl.className = 'ls-ctl';
  var IC_P = '<svg viewBox="0 0 24 24" fill="#f0d898"><rect x="6.5" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2"/></svg>', IC_PL = '<svg viewBox="0 0 24 24" fill="#f0d898"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  ctl.innerHTML = '<button type="button" data-a="back" aria-label="Назад 5 секунд"><svg viewBox="0 0 24 24" fill="none" stroke="#f0d898" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/><text x="12.2" y="15.6" font-size="8.5" font-family="system-ui,sans-serif" font-weight="700" fill="#f0d898" stroke="none" text-anchor="middle">5</text></svg></button><button type="button" data-a="pause" aria-label="Пауза">' + IC_P + '</button>';
  document.body.appendChild(ctl);
  var pBtn = ctl.querySelector('[data-a=pause]');
  function bgm() { return document.getElementById('bgMusic'); }
  ctl.addEventListener('click', function (e) {
    var a = e.target.closest('button'); if (!a) return; a = a.dataset.a;
    if (a === 'pause') {
      if (audio.paused) { audio.play().catch(function () {}); if (bgm()) bgm().play().catch(function () {}); }
      else { audio.pause(); if (bgm()) bgm().pause(); }
    } else if (a === 'back') {
      var nt = Math.max(0.01, audio.currentTime - 5); clearInk(0); cur = -1; lastLine = lineAt(nt) - 1; redrawBefore(lineAt(nt)); audio.currentTime = nt;
      if (audio.paused) { audio.play().catch(function () {}); if (bgm()) bgm().play().catch(function () {}); }
    } else if (a === 'start') {
      playFrom(0);
    } else if (a === 'line') {
      var i = cur >= 0 ? cur : lastLine; if (i < 0) i = 0; playFrom(i);
    }
  });
  function lineAt(tm) { var k = 0; for (var i = 0; i < times.length; i++) if (tm >= times[i][0] - 0.15) k = i; return k; }
  var lastLine = -1;
  audio.addEventListener('play', function () { pBtn.innerHTML = IC_P; pBtn.setAttribute('aria-label', 'Пауза'); });
  audio.addEventListener('pause', function () { if (audio.currentTime > 0) { pBtn.innerHTML = IC_PL; pBtn.setAttribute('aria-label', 'Дальше'); } });
  function start() {
    box.classList.add('ls-play'); if (ruBox) ruBox.classList.add('ls-play-ru'); ctl.classList.add('show');
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  function reset() {
    box.classList.remove('ls-play'); if (ruBox) ruBox.classList.remove('ls-play-ru'); band.classList.remove('show'); ctl.classList.remove('show'); lastLine = -1;
    cur = -1; setStates(-1); clearInk(0); inks = [];
  }
  audio.addEventListener('play', start);
  audio.addEventListener('pause', function () { if (audio.currentTime === 0) reset(); });
  audio.addEventListener('ended', function () { setTimeout(function () { if (audio.paused) reset(); }, 2500); });
  audio.addEventListener('seeked', function () { if (audio.currentTime === 0 && audio.paused) reset(); });

  // Le poème russe complet est masqué : la traduction est déjà en interligne sous chaque vers
  if (ruBox && tLines.length) {
    ruBox.style.display = 'none';
    var prev = ruBox.previousElementSibling, next = ruBox.nextElementSibling;
    if (next && /divider/.test(next.className) && prev && /divider/.test(prev.className)) next.style.display = 'none';
  }

  // Toucher un vers : réécouter depuis ce vers
  function playFrom(i) {
    if (!times[i]) return;
    try { clearTimeout(voiceTimer); clearTimeout(endTimer); clearInterval(fadeIv); } catch (e) {}
    var bg = document.getElementById('bgMusic');
    if (bg) { bg.volume = 0.04; if (bg.paused) bg.play().catch(function () {}); }
    try { isPlaying = true; } catch (e) {}
    var pi = document.getElementById('playIcon'); if (pi) pi.textContent = '⏸';
    clearInk(i); cur = -1; lastLine = i - 1;
    redrawBefore(i);
    audio.currentTime = Math.max(0, times[i][0] - 0.1);
    audio.play().catch(function () {});
    start();
  }
  function redrawBefore(i) {
    for (var k = 0; k < i; k++) {           // les vers d'avant restent soulignés
      var rs = rectsOf(lines[k]);
      rs.forEach(function (r, j) {
        var ink = inks[k * 4 + j];
        if (!ink) { ink = document.createElement('div'); ink.className = 'ls-ink'; box.appendChild(ink); inks[k * 4 + j] = ink; }
        ink.style.left = r.l + 'px'; ink.style.top = (r.b - 3) + 'px'; ink.style.width = (r.r - r.l) + 'px';
      });
    }
  }
  lines.forEach(function (l, i) { l.addEventListener('click', function () { playFrom(i); }); });
  tLines.forEach(function (l) { l.addEventListener('click', function () { playFrom(+l.dataset.i); }); });
  ruLines.forEach(function (r, ri) {
    r.addEventListener('click', function () {
      var i = ruLines.length === lines.length ? ri : Math.round(ri * lines.length / ruLines.length);
      playFrom(Math.min(i, lines.length - 1));
    });
  });
})();
