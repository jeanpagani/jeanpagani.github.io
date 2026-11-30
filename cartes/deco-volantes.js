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
    renne: function () { return '<svg viewBox="0 0 60 52" width="100%" height="100%"><defs><linearGradient id="rbv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07848"/><stop offset="1" stop-color="#7a4d2a"/></linearGradient></defs> <g stroke="#6b4423" stroke-width="2" stroke-linecap="round" fill="none"><path d="M40 12c-1-5 1-9 4-11M42 6l4-2M41 9l-4-3"/><path d="M46 13c2-4 6-6 9-6M50 9l1-4M52 8l4 1"/></g> <path d="M14 30c0-6 6-9 14-9h8c3 0 5 2 5 5v6c0 5-4 8-9 8H20c-4 0-6-4-6-10z" fill="url(#rbv)"/> <path d="M36 26l4-10c1-3 6-4 8-1 2 2 3 5 2 8l-6 6z" fill="url(#rbv)"/> <ellipse cx="48" cy="21" rx="7" ry="5.5" fill="url(#rbv)"/><circle cx="54.5" cy="22" r="2.6" fill="#e0302a"/><circle cx="54" cy="21.3" r=".8" fill="#ff9a8a"/> <circle cx="47" cy="18.8" r="1.1" fill="#2a1a0e"/><path d="M41 16c-2-1-4 0-4 2 2 0 3 0 4-1z" fill="#8a5a33"/> <g stroke="#6b4423" stroke-width="3" stroke-linecap="round"><path d="M19 38l-2 10M24 39l1 10M33 39l-1 10M37 37l3 10"/></g> <g stroke="#2a1a0e" stroke-width="3" stroke-linecap="round"><path d="M17 48.5l0 .5M25 49.5v.5M32 49.5v.5M40 47.5v.5"/></g> <path d="M14 27c-3-1-5 0-6 2 2 1 4 1 6 0z" fill="#f3e6d0"/><path d="M36 28c2 1 4 0 5-1" stroke="#e0302a" stroke-width="2.4" stroke-linecap="round"/><circle cx="38.5" cy="30.5" r="1.6" fill="#f0c75e"/></svg>'; },
    traineau: function () { return '<svg viewBox="0 0 64 40" width="100%" height="100%"><defs><linearGradient id="trv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0473f"/><stop offset="1" stop-color="#9e1d22"/></linearGradient></defs> <path d="M4 36c10 2 40 2 54 0 3-1 4-4 2-6" stroke="#e8c25a" stroke-width="2.4" fill="none" stroke-linecap="round"/> <path d="M14 33v-5M42 33v-5" stroke="#e8c25a" stroke-width="2"/> <path d="M8 28c-2-8 0-16 6-18 3-1 5 2 4 5-1 2-1 5 2 6h26c3 0 6-3 7-6 1-2 4-2 5 0 1 6-2 13-8 13z" fill="url(#trv)" stroke="#f0c75e" stroke-width="1"/> <path d="M22 24h22" stroke="#f0c75e" stroke-width="1" stroke-dasharray="2 2"/> <rect x="24" y="10" width="10" height="9" rx="1" fill="#3f8f5a"/><path d="M29 10v9M24 14.5h10" stroke="#f0c75e" stroke-width="1.4"/> <rect x="34" y="6" width="9" height="13" rx="1" fill="#3f6fc6"/><path d="M38.5 6v13M34 12h9" stroke="#fff4c2" stroke-width="1.4"/> <path d="M29 10c-2-3-4-2-3 0zM29 10c2-3 4-2 3 0z" fill="#f0c75e"/></svg>'; },
    kdo1: function () { return '<svg viewBox="0 0 30 32" width="100%" height="100%"><defs><linearGradient id="k1v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0473f"/><stop offset="1" stop-color="#9e1d22"/></linearGradient></defs> <rect x="3" y="12" width="24" height="18" rx="2" fill="url(#k1v)"/><rect x="1.5" y="8" width="27" height="6" rx="1.5" fill="url(#k1v)"/><rect x="1.5" y="8" width="27" height="6" rx="1.5" fill="rgba(255,255,255,.15)"/> <path d="M15 8v22" stroke="#f0c75e" stroke-width="3.4"/><path d="M15 8c-3-6-10-6-8-1 1 2 5 1 8 1zM15 8c3-6 10-6 8-1-1 2-5 1-8 1z" fill="#f0c75e"/><circle cx="15" cy="8" r="1.8" fill="#f0c75e"/></svg>'; },
    kdo2: function () { return '<svg viewBox="0 0 30 32" width="100%" height="100%"><defs><linearGradient id="k2v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8f5a"/><stop offset="1" stop-color="#24603a"/></linearGradient></defs> <rect x="3" y="12" width="24" height="18" rx="2" fill="url(#k2v)"/><rect x="1.5" y="8" width="27" height="6" rx="1.5" fill="url(#k2v)"/><rect x="1.5" y="8" width="27" height="6" rx="1.5" fill="rgba(255,255,255,.15)"/> <path d="M15 8v22" stroke="#f6e7c8" stroke-width="3.4"/><path d="M15 8c-3-6-10-6-8-1 1 2 5 1 8 1zM15 8c3-6 10-6 8-1-1 2-5 1-8 1z" fill="#f6e7c8"/><circle cx="15" cy="8" r="1.8" fill="#f6e7c8"/></svg>'; },
    kdo3: function () { return '<svg viewBox="0 0 30 32" width="100%" height="100%"><defs><linearGradient id="k3v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6fc6"/><stop offset="1" stop-color="#25488f"/></linearGradient></defs> <rect x="3" y="12" width="24" height="18" rx="2" fill="url(#k3v)"/><rect x="1.5" y="8" width="27" height="6" rx="1.5" fill="url(#k3v)"/><rect x="1.5" y="8" width="27" height="6" rx="1.5" fill="rgba(255,255,255,.15)"/> <path d="M15 8v22" stroke="#f0c75e" stroke-width="3.4"/><path d="M15 8c-3-6-10-6-8-1 1 2 5 1 8 1zM15 8c3-6 10-6 8-1-1 2-5 1-8 1z" fill="#f0c75e"/><circle cx="15" cy="8" r="1.8" fill="#f0c75e"/></svg>'; },
    tulipe1: function () { return '<svg viewBox="0 0 24 52" width="100%" height="100%"><defs><linearGradient id="t1v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a6a"/><stop offset="1" stop-color="#c21d3a"/></linearGradient></defs> <path d="M12 22c0 10 0 20-1 29" stroke="#4f8a3a" stroke-width="2" fill="none" stroke-linecap="round"/> <path d="M11.5 44c-6-2-9-9-8-17 4 4 7 9 8 17z" fill="#5e9e44"/><path d="M12 38c5-3 8-9 8-15-4 3-7 8-8 15z" fill="#6fb252"/> <path d="M4 8c0 8 3 14 8 14s8-6 8-14l-3 3-2-7-3 5-3-5-2 7z" fill="url(#t1v)"/> <path d="M12 22c-2-4-3-9-2-15M12 22c2-4 3-9 2-15" stroke="rgba(255,255,255,.25)" stroke-width=".8" fill="none"/></svg>'; },
    tulipe2: function () { return '<svg viewBox="0 0 24 52" width="100%" height="100%"><defs><linearGradient id="t2v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9ac6"/><stop offset="1" stop-color="#e0559a"/></linearGradient></defs> <path d="M12 22c0 10 0 20-1 29" stroke="#4f8a3a" stroke-width="2" fill="none" stroke-linecap="round"/> <path d="M11.5 44c-6-2-9-9-8-17 4 4 7 9 8 17z" fill="#5e9e44"/><path d="M12 38c5-3 8-9 8-15-4 3-7 8-8 15z" fill="#6fb252"/> <path d="M4 8c0 8 3 14 8 14s8-6 8-14l-3 3-2-7-3 5-3-5-2 7z" fill="url(#t2v)"/> <path d="M12 22c-2-4-3-9-2-15M12 22c2-4 3-9 2-15" stroke="rgba(255,255,255,.25)" stroke-width=".8" fill="none"/></svg>'; },
    tulipe3: function () { return '<svg viewBox="0 0 24 52" width="100%" height="100%"><defs><linearGradient id="t3v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe36a"/><stop offset="1" stop-color="#f0a51c"/></linearGradient></defs> <path d="M12 22c0 10 0 20-1 29" stroke="#4f8a3a" stroke-width="2" fill="none" stroke-linecap="round"/> <path d="M11.5 44c-6-2-9-9-8-17 4 4 7 9 8 17z" fill="#5e9e44"/><path d="M12 38c5-3 8-9 8-15-4 3-7 8-8 15z" fill="#6fb252"/> <path d="M4 8c0 8 3 14 8 14s8-6 8-14l-3 3-2-7-3 5-3-5-2 7z" fill="url(#t3v)"/> <path d="M12 22c-2-4-3-9-2-15M12 22c2-4 3-9 2-15" stroke="rgba(255,255,255,.25)" stroke-width=".8" fill="none"/></svg>'; },
    huit: function () { return '<svg viewBox="0 0 40 52" width="100%" height="100%"><defs><linearGradient id="h8v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4c2"/><stop offset=".5" stop-color="#f2c84b"/><stop offset="1" stop-color="#b8862a"/></linearGradient></defs> <path d="M20 4c-7 0-11 4-11 9 0 4 3 7 6 9-5 2-9 6-9 12 0 7 6 12 14 12s14-5 14-12c0-6-4-10-9-12 3-2 6-5 6-9 0-5-4-9-11-9zm0 6c3 0 5 2 5 4s-2 4-5 5c-3-1-5-3-5-5s2-4 5-4zm0 15c4 1 7 4 7 8s-3 6-7 6-7-2-7-6 3-7 7-8z" fill="url(#h8v)" stroke="#a5761f" stroke-width=".8"/> <g><circle cx="9" cy="35" r="3.4" fill="#ff5a6a"/><circle cx="9" cy="35" r="1.3" fill="#ffd34d"/><path d="M5 38c-3 1-4 4-3 5 2 0 4-2 3-5z" fill="#5e9e44"/> <circle cx="31" cy="12" r="3" fill="#ffd21f"/><circle cx="34" cy="15" r="2.2" fill="#ffd21f"/><circle cx="29" cy="15.5" r="2" fill="#ffd21f"/><path d="M33 18c2 2 5 2 6 1" stroke="#6b8f3a" stroke-width="1" fill="none"/></g> <path d="M14 23c4 2 8 2 12 0" stroke="#e0302a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'; },
    perceneige: function () { return '<svg viewBox="0 0 26 46" width="100%" height="100%"><path d="M13 45C13 33 12 22 15 12c1-3 4-5 6-5" stroke="#4f8a3a" stroke-width="1.6" fill="none" stroke-linecap="round"/> <path d="M12 45c-5-6-6-15-4-22 3 6 4 14 4 22z" fill="#6fb252"/><path d="M14 44c3-7 4-14 2-21-2 6-3 14-2 21z" fill="#5e9e44"/> <path d="M21 8c0 2 1 3 2 3" stroke="#4f8a3a" stroke-width="1.4" fill="none"/> <path d="M22 10c-4 1-6 6-5 12 3-2 5-6 5-12z" fill="#ffffff"/><path d="M22 10c4 1 5 6 3 12-2-2-4-6-3-12z" fill="#f2f6ff"/><path d="M22 10c0 4 0 8 1 13 1-5 1-9-1-13z" fill="#e6eefb"/> <path d="M21 20c1 1 2 1 3 0" stroke="#6fb252" stroke-width=".9" fill="none"/></svg>'; },
    champagne: function () { return '<svg viewBox="0 0 20 56" width="100%" height="100%"><defs><linearGradient id="cbv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f3a26"/><stop offset=".35" stop-color="#2f7a52"/><stop offset=".55" stop-color="#1c5a3a"/><stop offset="1" stop-color="#0b2a1c"/></linearGradient><linearGradient id="cfv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2c0"/><stop offset=".5" stop-color="#e8bd5a"/><stop offset="1" stop-color="#a5761f"/></linearGradient></defs> <path d="M8 2h4v14c0 3 6 6 6 12v24c0 2-1 3-3 3H5c-2 0-3-1-3-3V28c0-6 6-9 6-12z" fill="url(#cbv)"/> <path d="M7.6 1h4.8v13c0 2 2 3.5 3.5 5H4.1c1.5-1.5 3.5-3 3.5-5z" fill="url(#cfv)"/> <path d="M8 3.5h4M7.8 7h4.4M7.8 10.5h4.4" stroke="#a5761f" stroke-width=".5"/> <rect x="3" y="31" width="14" height="13" rx="1.5" fill="#f6e7c8"/><rect x="3" y="31" width="14" height="2.2" fill="url(#cfv)"/><rect x="3" y="41.8" width="14" height="2.2" fill="url(#cfv)"/> <path d="M10 35.4c-.9-1.2-2.8-.5-2 1 .5.9 2 1.9 2 1.9s1.5-1 2-1.9c.8-1.5-1.1-2.2-2-1z" fill="#e0304a"/> <path d="M5 24c0-3 2-5 3-6" stroke="rgba(255,255,255,.35)" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M4.5 46v5" stroke="rgba(255,255,255,.2)" stroke-width="1" stroke-linecap="round"/></svg>'; },
    eiffel: function () { return '<svg viewBox="0 0 30 60" width="100%" height="100%"><defs><linearGradient id="efv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2c0"/><stop offset=".5" stop-color="#e8bd5a"/><stop offset="1" stop-color="#a5761f"/></linearGradient></defs> <path d="M15 1v5" stroke="#e8bd5a" stroke-width="1.2"/><circle cx="15" cy="1.5" r="1" fill="#fff2c0"/> <path d="M13.6 6h2.8l1.2 10h-5.2z" fill="url(#efv)"/><rect x="11.6" y="15.5" width="6.8" height="1.8" rx=".5" fill="url(#efv)"/> <path d="M12.6 17.3h4.8l3 14h-10.8z" fill="url(#efv)"/><rect x="8.6" y="31" width="12.8" height="2.2" rx=".6" fill="url(#efv)"/> <path d="M9.4 33.2h11.2l6.4 25H22c-1.5-6-4-9.5-7-9.5S9.5 52.2 8 58.2H3z" fill="url(#efv)"/> <g stroke="#8a5f18" stroke-width=".55" fill="none" opacity=".75"><path d="M13.4 9l3.2 4M16.6 9l-3.2 4M12.4 20l5.2 8M17.6 20l-5.2 8M10.8 36l8.4 10M19.2 36l-8.4 10M7 48l3 6M23 48l-3 6"/></g> <path d="M15 36.5c-1.2-1.6-3.6-.6-2.6 1.4.6 1.1 2.6 2.4 2.6 2.4s2-1.3 2.6-2.4c1-2-1.4-3-2.6-1.4z" fill="#e0304a"/></svg>'; },
    coeur: function () { return '<svg viewBox="0 0 24 22" width="100%" height="100%"><path d="M12 21S1 14 1 7a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 7-11 14-11 14z" fill="#e0304a"/><path d="M6 5c-2 0-3 2-3 3" stroke="#ff9aa8" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>'; },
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
    noel:      { items: ['renne', 'kdo1', 'traineau', 'kdo2', 'renne', 'kdo3'], n: 8, size: [30, 46], dur: [15, 22], sway: 45, spin: 50 },
    femme:     { items: ['mimosa', 'tulipe1', 'huit', 'tulipe2', 'perceneige', 'tulipe3', 'mimosa'], n: 9, size: [22, 36], dur: [12, 19], sway: 50, spin: 220 },
    valentin:  { items: ['eiffel', 'coeur', 'champagne', 'coeur', 'eiffel', 'champagne'], n: 8, size: [18, 30], dur: [14, 21], sway: 40, spin: 90 },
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
      var h = name === 'champagne' ? w * 2.8 : name === 'eiffel' ? w * 2 : name === 'coeur' ? w * 0.92 : /^tulipe/.test(name) ? w * 2.15 : name === 'huit' ? w * 1.3 : name === 'perceneige' ? w * 1.77 : name === 'renne' ? w * 0.87 : name === 'traineau' ? w * 0.62 : /^kdo/.test(name) ? w * 1.07 : name === 'etoileBaton' ? w * 2 : name === 'accordeon' ? w * 0.62 : name === 'chapka' ? w * 0.9 : name === 'moufleR' || name === 'moufleB' ? w * 1.3 : name === 'lanterne' ? w * 1.45 : name === 'bougie' ? w * 2 : name === 'oeillet' ? w * 1.65 : name === 'ruban' ? w * 1.5 : name === 'etoileRouge' || name === 'etoileOr' ? w : w * 1.25;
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
