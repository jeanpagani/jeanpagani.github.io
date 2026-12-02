/* Bouton « 🔔 Напомнить мне » : ajoute la fête de la carte au calendrier du téléphone, avec un rappel 3 jours avant.
   À inclure après ../fetes.js */
(function () {
  if (!window.FP_FETES) return;
  var page = 'cartes/' + (location.pathname.split('/').pop() || '');
  var f = FP_FETES.prochaines().filter(function (x) { return x.u === page; })[0];
  if (!f) return;
  var url = 'https://jeanpagani.github.io/' + f.u;
  function ymd(d) { return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
  var debut = ymd(f.d), lendemain = ymd(new Date(f.d.getFullYear(), f.d.getMonth(), f.d.getDate() + 1));
  var titre = f.n + ' — подарите стих на французском';
  var texte = 'Через 3 дня — ' + f.n + '! Подарите близким стих на французском с переводом и голосом поэта Louis Yvon: ' + url;

  var st = document.createElement('style');
  st.textContent =
    '.fp-rappel{display:flex;flex-direction:column;align-items:center;gap:8px;margin:14px auto 4px;position:relative;z-index:5}' +
    '.fp-rappel>button{border:1px solid rgba(216,184,112,.6);background:rgba(216,184,112,.1);color:#f0d898;border-radius:30px;padding:10px 20px;font:600 14px/1 system-ui,-apple-system,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.fp-rappel .fp-opts{display:none;flex-direction:column;gap:8px;align-items:stretch;width:min(280px,86vw)}' +
    '.fp-rappel.open .fp-opts{display:flex}' +
    '.fp-rappel .fp-opts a{display:block;text-align:center;text-decoration:none;border-radius:14px;padding:11px 14px;font:600 14px/1.2 system-ui,-apple-system,sans-serif;color:#141626;background:linear-gradient(135deg,#f3dc9c,#d8b870)}' +
    '.fp-rappel .fp-note{font:400 12px/1.4 system-ui,-apple-system,sans-serif;color:rgba(255,244,225,.6);text-align:center;max-width:280px}';
  document.head.appendChild(st);

  var box = document.createElement('div');
  box.className = 'fp-rappel';
  box.innerHTML = '<button type="button">🔔 Напомнить мне</button>' +
    '<div class="fp-opts"><a class="fp-ics" href="#">📅 Календарь телефона</a><a class="fp-g" target="_blank" rel="noopener">Google Календарь</a>' +
    '<div class="fp-note">Напоминание придёт за 3 дня до праздника · ' + f.d.getDate() + '.' + ('0' + (f.d.getMonth() + 1)).slice(-2) + '.' + f.d.getFullYear() + '</div></div>';

  box.querySelector('button').addEventListener('click', function () { box.classList.toggle('open'); });

  var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Frantsuzskaya Poeziya//RU', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    'UID:' + debut + '-' + f.u.replace(/\W/g, '') + '@jeanpagani.github.io',
    'DTSTAMP:' + ymd(new Date()) + 'T000000Z',
    'DTSTART;VALUE=DATE:' + debut, 'DTEND;VALUE=DATE:' + lendemain,
    f.fixe ? 'RRULE:FREQ=YEARLY' : null,
    'SUMMARY:' + titre, 'DESCRIPTION:' + texte, 'URL:' + url,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + titre, 'TRIGGER:-P2DT14H', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
  box.querySelector('.fp-ics').addEventListener('click', function (e) {
    e.preventDefault();
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'napominanie-' + f.u.split('/').pop().replace('.html', '') + '.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  });
  box.querySelector('.fp-g').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=' + encodeURIComponent(titre) + '&dates=' + debut + '/' + lendemain +
    '&details=' + encodeURIComponent(texte) + (f.fixe ? '&recur=' + encodeURIComponent('RRULE:FREQ=YEARLY') : '');

  var place = document.querySelector('.audio-btn');
  if (place && place.parentNode) place.parentNode.insertBefore(box, place.nextSibling);
  else document.body.appendChild(box);
})();
