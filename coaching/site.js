/* Fonctions communes : textes tirés de config.js et préparation des messages. */
(function(){
  var C=window.COACHING, V=C.VENDEUR;
  document.querySelectorAll('[data-prix]').forEach(function(e){ e.textContent=C.OFFRES[e.dataset.prix].prix; });
  document.querySelectorAll('[data-nom]').forEach(function(e){ e.textContent=C.OFFRES[e.dataset.nom].nom; });
  document.querySelectorAll('[data-vendeur]').forEach(function(e){
    var v=V[e.dataset.vendeur]; e.textContent=v||'communiqué avant l’ouverture des ventes'; });
  document.querySelectorAll('[data-tel]').forEach(function(e){ e.href='https://t.me/'+C.TELEGRAM; e.textContent='@'+C.TELEGRAM; });
  document.querySelectorAll('[data-dates]').forEach(function(e){ if(C.PROCHAIN_GROUPE) e.textContent=C.PROCHAIN_GROUPE; });
  document.querySelectorAll('[data-ferme]').forEach(function(e){ e.hidden=C.VENTES_OUVERTES; });
  document.querySelectorAll('[data-ouvert]').forEach(function(e){ e.hidden=!C.VENTES_OUVERTES; });

  // Prépare le message sur l'appareil du visiteur : rien n'est envoyé par le site.
  window.preparer=function(texte){
    var $=function(i){return document.getElementById(i);}, fin=$('fin');
    $('texte').value=texte; $('tg').href='https://t.me/'+C.TELEGRAM+'?text='+encodeURIComponent(texte);
    $('copier').onclick=function(){
      navigator.clipboard.writeText(texte).then(function(){ $('copie').textContent='Message copié.'; },
        function(){ $('texte').select(); $('copie').textContent='Sélectionnez le texte et copiez-le.'; }); };
    $('f').hidden=true; fin.hidden=false; fin.focus(); window.scrollTo({top:0,behavior:'instant'});
  };
})();
