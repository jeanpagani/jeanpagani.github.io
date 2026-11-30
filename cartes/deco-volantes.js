/* Décorations qui virevoltent — usage :
   <script src="deco-volantes.js" data-deco="bougies|mimosa|defenseur|victoire"></script> */
(function () {
  var s = document.currentScript, type = s && s.dataset.deco;
  if (!type || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;

  var STAR = 'M12 1.5l3.1 6.9 7.4.7-5.6 5 1.7 7.4L12 17.6l-6.6 3.9 1.7-7.4-5.6-5 7.4-.7z';
  var SVG = {
    bougie: function () {
      var c = ['#f7e7c6', '#f3c9d4', '#cfe3f5', '#f6e08f'][Math.floor(Math.random() * 4)];
      return '<svg viewBox="0 0 24 48" width="100%" height="100%">' +
        '<ellipse cx="12" cy="10" rx="9" ry="11" fill="rgba(255,190,90,.25)"/>' +
        '<path class="fl" d="M12 2C9 7 9 11 12 13.5 15 11 15 7 12 2z" fill="#ffb547"/>' +
        '<path d="M12 6c-1.4 2.6-1.4 4.6 0 6 1.4-1.4 1.4-3.4 0-6z" fill="#fff4c2"/>' +
        '<line x1="12" y1="13" x2="12" y2="16" stroke="#3a2a1a" stroke-width="1"/>' +
        '<rect x="8" y="16" width="8" height="28" rx="2" fill="' + c + '"/>' +
        '<rect x="8" y="16" width="2.5" height="28" rx="1" fill="rgba(255,255,255,.45)"/>' +
        '<path d="M8 19c2 1.5 6 1.5 8 0" stroke="rgba(255,255,255,.6)" stroke-width="1" fill="none"/></svg>';
    },
    mimosa: function () {
      var b = '', pts = [[12, 6], [7, 9], [17, 9], [10, 13], [15, 13], [5, 14], [19, 14], [12, 17], [8, 18], [16, 18]];
      pts.forEach(function (p) {
        var r = 2.2 + Math.random() * 1;
        b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r + .9) + '" fill="rgba(255,214,0,.35)"/>' +
             '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="#ffd21f"/>' +
             '<circle cx="' + (p[0] - .7) + '" cy="' + (p[1] - .7) + '" r="' + (r * .4) + '" fill="#fff08a"/>';
      });
      return '<svg viewBox="0 0 24 30" width="100%" height="100%">' +
        '<path d="M12 29C12 22 11 15 12 6" stroke="#6b8f3a" stroke-width="1.2" fill="none"/>' +
        '<path d="M12 24l-6 3M12 24l6 3M12 21l-5 2M12 21l5 2" stroke="#7fa64a" stroke-width="1" />' + b + '</svg>';
    },
    etoileRouge: function () {
      return '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="' + STAR + '" fill="#c8102e" stroke="#f0d898" stroke-width="1.2" stroke-linejoin="round"/></svg>';
    },
    etoileOr: function () {
      return '<svg viewBox="0 0 24 24" width="100%" height="100%"><defs><linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4c2"/><stop offset=".5" stop-color="#e2bd6a"/><stop offset="1" stop-color="#9c7a34"/></linearGradient></defs><path d="' + STAR + '" fill="url(#go)"/></svg>';
    },
    laurier: function () {
      var l = '';
      for (var i = 0; i < 5; i++) {
        var y = 24 - i * 4.5;
        l += '<ellipse cx="8" cy="' + y + '" rx="4" ry="1.7" transform="rotate(-35 8 ' + y + ')" fill="#c9a24e"/>' +
             '<ellipse cx="16" cy="' + (y - 2) + '" rx="4" ry="1.7" transform="rotate(35 16 ' + (y - 2) + ')" fill="#e2bd6a"/>';
      }
      return '<svg viewBox="0 0 24 30" width="100%" height="100%"><path d="M12 29C12 20 12 10 12 3" stroke="#9c7a34" stroke-width="1.2"/>' + l + '</svg>';
    },
    oeillet: function () {
      var p = '';
      for (var i = 0; i < 9; i++) {
        var a = i * 40;
        p += '<ellipse cx="12" cy="7" rx="3.6" ry="4.6" transform="rotate(' + a + ' 12 10)" fill="' + (i % 2 ? '#b3001b' : '#d81e2c') + '"/>';
      }
      return '<svg viewBox="0 0 24 40" width="100%" height="100%">' +
        '<path d="M12 39V15" stroke="#3f6b2a" stroke-width="1.4"/><path d="M12 30q-6-3-8-8M12 26q6-2 7-7" stroke="#4f7d34" stroke-width="1.1" fill="none"/>' +
        '<path d="M9 16h6l-1 4h-4z" fill="#4f7d34"/>' + p +
        '<circle cx="12" cy="10" r="3" fill="#8e0014"/></svg>';
    },
    etoileBaton: function () { return '<svg viewBox="0 0 30 60" width="100%" height="100%"><defs><linearGradient id="sgv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#f2c84b"/><stop offset="1" stop-color="#b8862a"/></linearGradient></defs> <rect x="13.6" y="22" width="2.8" height="37" rx="1.4" fill="#8a5a2b"/><rect x="13.6" y="22" width="1.1" height="37" fill="#b27a42"/> <path d="M15 26c-3 4-7 6-9 12M15 26c3 4 7 6 9 12" stroke="#d63a3a" stroke-width="1.6" fill="none" stroke-linecap="round"/> <path d="M15 1l3.2 6.6 7.3-1.9-3.6 6.5 6.6 3.6-7.4 1.4 1.6 7.3L15 19.8l-5.7 4.7 1.6-7.3-7.4-1.4 6.6-3.6-3.6-6.5 7.3 1.9z" fill="url(#sgv)" stroke="#a5761f" stroke-width=".8" stroke-linejoin="round"/> <circle cx="15" cy="13.5" r="3.4" fill="#d63a3a"/><circle cx="14" cy="12.5" r="1" fill="#ff9a8a"/></svg>'; },
    accordeon: function () { return '<svg viewBox="0 0 48 30" width="100%" height="100%"><defs><linearGradient id="ag1v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0473f"/><stop offset="1" stop-color="#8e1c1c"/></linearGradient></defs> <rect x="1" y="4" width="11" height="22" rx="2.5" fill="url(#ag1v)" stroke="#f0c75e" stroke-width="1"/><rect x="36" y="4" width="11" height="22" rx="2.5" fill="url(#ag1v)" stroke="#f0c75e" stroke-width="1"/> <g fill="#f6e7c8" stroke="#3a2a12" stroke-width=".6"><path d="M12 5l3 3v14l-3 3zM15 8l3-3v20l-3-3zM18 5l3 3v14l-3 3zM21 8l3-3v20l-3-3zM24 5l3 3v14l-3 3zM27 8l3-3v20l-3-3zM30 5l3 3v14l-3 3zM33 8l3-3v20l-3-3z"/></g> <g fill="#fff4c2"><circle cx="4.5" cy="9" r="1.1"/><circle cx="8.5" cy="9" r="1.1"/><circle cx="4.5" cy="13" r="1.1"/><circle cx="8.5" cy="13" r="1.1"/><circle cx="4.5" cy="17" r="1.1"/><circle cx="8.5" cy="17" r="1.1"/><circle cx="41.5" cy="11" r="1.4"/><circle cx="41.5" cy="17" r="1.4"/></g> <path d="M6.5 22l1.5 1.5 1.5-1.5M40 22l1.5 1.5 1.5-1.5" stroke="#f0c75e" fill="none" stroke-width=".8"/></svg>'; },
    moufleR: function () { return '<svg viewBox="0 0 28 36" width="100%" height="100%"><defs><linearGradient id="mrv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e04a3f"/><stop offset="1" stop-color="#a8232a"/></linearGradient></defs><path d="M9 25c0-5-1-12-1-15 0-5 3-8 7-8s6 4 6 8v15z" fill="url(#mrv)"/><path d="M8 14c-3-1-6 1-5 5 0 2 2 4 5 5z" fill="url(#mrv)"/><g stroke="#f7efe0" stroke-width="1.1" fill="none" stroke-linecap="round"><path d="M9.5 16l2.2 2 2.2-2 2.2 2 2.2-2 2.2 2"/><path d="M15 8.5v5M12.6 11h4.8M13.3 9.3l3.4 3.4M16.7 9.3l-3.4 3.4"/></g><rect x="7.5" y="24" width="14.5" height="8" rx="3" fill="#f7efe0"/><g stroke="#d9c9a4" stroke-width="1"><path d="M10 25.5v5M12.5 25.5v5M15 25.5v5M17.5 25.5v5M20 25.5v5"/></g></svg>'; },
    moufleB: function () { return '<svg viewBox="0 0 28 36" width="100%" height="100%"><defs><linearGradient id="mbv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6fc6"/><stop offset="1" stop-color="#25488f"/></linearGradient></defs><path d="M9 25c0-5-1-12-1-15 0-5 3-8 7-8s6 4 6 8v15z" fill="url(#mbv)"/><path d="M8 14c-3-1-6 1-5 5 0 2 2 4 5 5z" fill="url(#mbv)"/><g stroke="#f7efe0" stroke-width="1.1" fill="none" stroke-linecap="round"><path d="M9.5 16l2.2 2 2.2-2 2.2 2 2.2-2 2.2 2"/><path d="M15 8.5v5M12.6 11h4.8M13.3 9.3l3.4 3.4M16.7 9.3l-3.4 3.4"/></g><rect x="7.5" y="24" width="14.5" height="8" rx="3" fill="#f7efe0"/><g stroke="#d9c9a4" stroke-width="1"><path d="M10 25.5v5M12.5 25.5v5M15 25.5v5M17.5 25.5v5M20 25.5v5"/></g></svg>'; },
    lanterne: function () { return '<svg viewBox="0 0 44 66" width="100%" height="100%"><defs><radialGradient id="lgv" cx=".5" cy=".6" r=".65"><stop offset="0" stop-color="#fff3b8"/><stop offset=".55" stop-color="#ffc85a"/><stop offset="1" stop-color="#e68a2e"/></radialGradient><radialGradient id="lhv" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(255,205,110,.5)"/><stop offset="1" stop-color="rgba(255,205,110,0)"/></radialGradient></defs> <path d="M2 4c12 0 26 2 38 8" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M2 3.4c12 0 26 2 38 8" stroke="#b27a42" stroke-width="1" stroke-linecap="round" fill="none"/> <circle cx="26" cy="38" r="21" fill="url(#lhv)"/> <path d="M26 8v6" stroke="#2a2420" stroke-width="1"/><circle cx="26" cy="15" r="2" fill="none" stroke="#2a2420" stroke-width="1.2"/> <path d="M17 24l9-7 9 7z" fill="#3b3430" stroke="#2a2420" stroke-width="1"/> <rect x="17" y="24" width="18" height="24" rx="1" fill="url(#lgv)"/> <path d="M26 31.5c-1.6 2.2-1.6 3.8 0 5 1.6-1.2 1.6-2.8 0-5z" fill="#fff9e0"/><rect x="24.6" y="36.5" width="2.8" height="7" rx=".6" fill="#f7efe0"/> <g stroke="#2a2420" stroke-width="1.6" fill="none"><rect x="17" y="24" width="18" height="24" rx="1"/><path d="M26 24v24M17 36h18" stroke-width=".9" opacity=".55"/></g> <path d="M15.5 48h21l-2 3h-17z" fill="#3b3430" stroke="#2a2420" stroke-width=".8"/></svg>'; },
    chapka: function () { return '<svg viewBox="0 0 40 36" width="100%" height="100%"><defs><linearGradient id="hfv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c6a40"/><stop offset="1" stop-color="#5c3a1e"/></linearGradient><linearGradient id="hcv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b07a"/><stop offset="1" stop-color="#a77a48"/></linearGradient></defs> <path d="M6 18c0-9 6-15 14-15s14 6 14 15z" fill="url(#hcv)"/> <path d="M20 3v15M13 5c1 4 1 9 0 13M27 5c-1 4-1 9 0 13" stroke="#8a5f33" stroke-width=".7" fill="none"/> <path d="M4 17c0-2 2-3 4-3h24c2 0 4 1 4 3v4c0 2-2 3-4 3H8c-2 0-4-1-4-3z" fill="url(#hfv)"/> <path d="M5 22c-2 3-2 8 0 11 2 1 4 0 5-2 1-3 0-7-1-9zM35 22c2 3 2 8 0 11-2 1-4 0-5-2-1-3 0-7 1-9z" fill="url(#hfv)"/> <g stroke="#b8865a" stroke-width=".7" stroke-linecap="round"><path d="M7 17l1 2M11 16l1 2M15 16l1 2M19 16l1 2M23 16l1 2M27 16l1 2M31 16l1 2M6 26l1 1M34 26l-1 1"/></g> <circle cx="20" cy="9" r="2.2" fill="#d63a3a" stroke="#f0c75e" stroke-width=".6"/></svg>'; },
    ruban: function () {
      return '<svg viewBox="0 0 12 40" width="100%" height="100%"><path d="M0 0h12v40l-6-5-6 5z" fill="#111"/>' +
        '<path d="M0 6h12v4H0zM0 15h12v4H0zM0 24h12v4H0z" fill="#ff8a00"/></svg>';
    }
  };

  var CONF = {
    bougies:   { items: ['bougie'], n: 12, size: [16, 26], dur: [16, 24], up: true, sway: 26, spin: 12 },
    mimosa:    { items: ['mimosa'], n: 18, size: [26, 42], dur: [10, 16], sway: 60, spin: 540 },
    defenseur: { items: ['etoileRouge', 'etoileOr', 'etoileOr', 'laurier'], n: 14, size: [12, 24], dur: [14, 22], sway: 45, spin: 360 },
    koliadki:  { items: ['etoileBaton', 'lanterne', 'moufleR', 'accordeon', 'chapka', 'moufleB'], n: 8, size: [28, 40], dur: [16, 24], sway: 40, spin: 140 },
    victoire:  { items: ['oeillet', 'oeillet', 'ruban', 'etoileOr'], n: 10, size: [16, 28], dur: [20, 30], sway: 35, spin: 160 }
  }[type];
  if (!CONF) return;

  var st = document.createElement('style');
  st.textContent = '.dv-layer{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}' +
    '.dv-item{position:absolute;will-change:transform;opacity:0}' +
    '.dv-inner{width:100%;height:100%;filter:drop-shadow(0 0 4px rgba(255,220,150,.35))}' +
    '.dv-item .fl{transform-origin:12px 13px;animation:dvFlick .5s ease-in-out infinite alternate}' +
    '@keyframes dvFlick{from{transform:scale(1,1)}to{transform:scale(.85,1.12)}}';
  document.head.appendChild(st);

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function go() {
    var layer = document.createElement('div');
    layer.className = 'dv-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(layer, document.body.firstChild);
    var H = Math.max(innerHeight, 600);
    for (var i = 0; i < CONF.n; i++) {
      var name = CONF.items[i % CONF.items.length];
      var w = rnd(CONF.size[0], CONF.size[1]);
      var h = name === 'etoileBaton' ? w * 2 : name === 'accordeon' ? w * 0.62 : name === 'chapka' ? w * 0.9 : name === 'moufleR' || name === 'moufleB' ? w * 1.3 : name === 'lanterne' ? w * 1.45 : name === 'bougie' ? w * 2 : name === 'oeillet' ? w * 1.65 : name === 'ruban' ? w * 1.5 : name === 'etoileRouge' || name === 'etoileOr' ? w : w * 1.25;
      var el = document.createElement('div');
      el.className = 'dv-item';
      el.style.cssText = 'left:' + rnd(2, 94) + '%;top:' + (CONF.up ? H + 20 : -h - 20) + 'px;width:' + w + 'px;height:' + h + 'px';
      var inner = document.createElement('div');
      inner.className = 'dv-inner';
      inner.innerHTML = SVG[name]();
      el.appendChild(inner);
      layer.appendChild(el);
      var d = rnd(CONF.dur[0], CONF.dur[1]) * 1000, dist = (H + h + 60) * (CONF.up ? -1 : 1);
      el.animate([
        { transform: 'translateY(0)', opacity: 0 },
        { opacity: .9, offset: .12 },
        { opacity: .85, offset: .82 },
        { transform: 'translateY(' + dist + 'px)', opacity: 0 }
      ], { duration: d, delay: -rnd(0, d), iterations: Infinity, easing: 'linear' });
      var sw = CONF.sway * rnd(.6, 1.2), dir = Math.random() < .5 ? -1 : 1, sp = CONF.spin * dir;
      inner.animate([
        { transform: 'translateX(0) rotate(0deg) rotateY(0deg)' },
        { transform: 'translateX(' + sw * dir + 'px) rotate(' + sp / 3 + 'deg) rotateY(' + (CONF.up ? 0 : 180) + 'deg)' },
        { transform: 'translateX(' + -sw * dir * .6 + 'px) rotate(' + sp * 2 / 3 + 'deg) rotateY(' + (CONF.up ? 0 : 300) + 'deg)' },
        { transform: 'translateX(0) rotate(' + sp + 'deg) rotateY(' + (CONF.up ? 0 : 360) + 'deg)' }
      ], { duration: rnd(5, 9) * 1000, iterations: Infinity, easing: 'ease-in-out', direction: CONF.up ? 'alternate' : 'normal' });
    }
  }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
