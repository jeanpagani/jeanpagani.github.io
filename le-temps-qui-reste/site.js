/* Fonctions communes : textes tirés de config.js et préparation des messages. */
(function(){
  var C=window.COACHING, V=C.VENDEUR;
  document.querySelectorAll('[data-prix]').forEach(function(e){ e.textContent=C.OFFRES[e.dataset.prix].prix; });
  document.querySelectorAll('[data-nom]').forEach(function(e){ e.textContent=C.OFFRES[e.dataset.nom].nom; });
  document.querySelectorAll('[data-vendeur]').forEach(function(e){
    var v=V[e.dataset.vendeur]; e.textContent=v||'communiqué avant l’ouverture des ventes'; });
  document.querySelectorAll('[data-email]').forEach(function(e){ e.textContent=C.EMAIL||'(adresse à venir)'; });
  document.querySelectorAll('[data-ferme]').forEach(function(e){ e.hidden=C.VENTES_OUVERTES; });
  document.querySelectorAll('[data-ouvert]').forEach(function(e){ e.hidden=!C.VENTES_OUVERTES; });

  // Prépare le message sur l'appareil du visiteur : rien n'est envoyé par le site.
  window.preparer=function(texte){
    var $=function(i){return document.getElementById(i);}, fin=$('fin');
    $('texte').value=texte; 
    if(C.EMAIL) $('mail').href='mailto:'+C.EMAIL+'?subject='+encodeURIComponent('Le temps qui reste')+'&body='+encodeURIComponent(texte); else $('mail').hidden=true;
    $('copier').onclick=function(){
      navigator.clipboard.writeText(texte).then(function(){ $('copie').textContent='Message copié.'; },
        function(){ $('texte').select(); $('copie').textContent='Sélectionnez le texte et copiez-le.'; }); };
    $('f').hidden=true; fin.hidden=false; fin.focus(); window.scrollTo({top:0,behavior:'instant'});
  };
})();
