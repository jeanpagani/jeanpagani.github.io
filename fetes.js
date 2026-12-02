/* Calendrier des fêtes russes, partagé par l'accueil (badges des tuiles) et les cartes (bouton « Напомнить мне »). */
(function () {
  function nDimanche(an, mois, n) { var d = new Date(an, mois, 1); var dec = (7 - d.getDay()) % 7; return new Date(an, mois, 1 + dec + 7 * (n - 1)); }
  function dernierDimanche(an, mois) { var d = new Date(an, mois + 1, 0); return new Date(an, mois, d.getDate() - d.getDay()); }
  // Pâques orthodoxe (calendrier julien + 13 jours, valable 1900–2099)
  function paques(an) { var a = an % 4, b = an % 7, c = an % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7, m = Math.floor((d + e + 114) / 31), j = ((d + e + 114) % 31) + 1; return new Date(an, m - 1, j + 13); }
  function decale(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function fetes(an) {
    return [
      { d: new Date(an, 0, 1), n: 'Новый год', u: 'cartes/nouvel-an.html', fixe: true },
      { d: new Date(an, 0, 7), n: 'Рождество Христово', u: 'cartes/noel.html', fixe: true },
      { d: new Date(an, 0, 14), n: 'Старый Новый год', u: 'cartes/vieux-nouvel-an.html', fixe: true },
      { d: new Date(an, 0, 25), n: 'Татьянин день', u: 'cartes/tatiana.html', fixe: true },
      { d: decale(paques(an), -55), fin: decale(paques(an), -49), n: 'Масленица', u: 'cartes/maslenitsa.html' },
      { d: paques(an), n: 'Пасха', u: 'cartes/paques.html' },
      { d: new Date(an, 1, 14), n: 'День святого Валентина', u: 'cartes/saint-valentin.html', fixe: true },
      { d: new Date(an, 1, 23), n: 'День защитника Отечества', u: 'cartes/23-fevrier.html', fixe: true },
      { d: new Date(an, 2, 8), n: 'Международный женский день', u: 'cartes/fete-femme.html', fixe: true },
      { d: new Date(an, 4, 9), n: 'День Победы', u: 'cartes/vladimir-pagani-1945.html', fixe: true },
      { d: new Date(an, 6, 8), n: 'День семьи, любви и верности', u: 'cartes/famille.html', fixe: true },
      { d: new Date(an, 9, 5), n: 'День учителя', u: 'cartes/enseignant.html', fixe: true },
      { d: nDimanche(an, 9, 3), n: 'День отца', u: 'cartes/papa.html' },
      { d: dernierDimanche(an, 10), n: 'День матери', u: 'cartes/fete-meres.html' }
    ];
  }
  function aujourdhui() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  // Prochaines occurrences (à partir d'aujourd'hui), triées
  function prochaines() {
    var auj = aujourdhui(), an = auj.getFullYear();
    return fetes(an).concat(fetes(an + 1))
      .filter(function (f) { return (f.fin || f.d) >= auj; })
      .sort(function (a, b) { return a.d - b.d; })
      .map(function (f) { f.jours = Math.round((f.d - auj) / 86400000); return f; });
  }
  function jours(n) { var m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return 'день'; if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'дня'; return 'дней'; }
  window.FP_FETES = { fetes: fetes, prochaines: prochaines, jours: jours };
})();
