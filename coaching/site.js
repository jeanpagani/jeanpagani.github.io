/* Fonctions communes : textes tirés de config.js et envoi des demandes. */
(function(){
  var C=window.COACHING, V=C.VENDEUR;
  document.querySelectorAll('[data-prix]').forEach(function(e){ e.textContent=C.OFFRES[e.dataset.prix].prix; });
  document.querySelectorAll('[data-nom]').forEach(function(e){ e.textContent=C.OFFRES[e.dataset.nom].nom; });
  document.querySelectorAll('[data-vendeur]').forEach(function(e){
    var v=V[e.dataset.vendeur]; e.textContent=v||'à compléter'; e.classList.toggle('manque',!v); });
  document.querySelectorAll('[data-dates]').forEach(function(e){ if(C.PROCHAIN_GROUPE) e.textContent=C.PROCHAIN_GROUPE; });
  document.querySelectorAll('[data-ferme]').forEach(function(e){ e.hidden=C.VENTES_OUVERTES; });
  document.querySelectorAll('[data-ouvert]').forEach(function(e){ e.hidden=!C.VENTES_OUVERTES; });

  function numero(){ var d=new Date(),A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint32Array(4));
    return 'FP-'+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+Array.from(r,function(n){return A[n%A.length];}).join(''); }

  // Le relais attend ce format (voir serveur/commande-worker.js).
  window.envoyer=function(o){
    var id=numero(), arret=new AbortController(), t=setTimeout(function(){arret.abort();},9000);
    var texte=o.sujet+' '+id+'\nNom : '+o.nom+'\nContact : '+o.contact+'\n'+o.message;
    return fetch(C.RELAIS,{method:'POST',signal:arret.signal,headers:{'Content-Type':'text/plain'},body:JSON.stringify({
      id:id, occasion:o.sujet, destinataire:o.nom, histoire:o.message, contact:o.contact, tarif:o.tarif||'-', carte:'coaching'})})
      .then(function(r){ return r.ok; },function(){ return false; })
      .then(function(ok){ clearTimeout(t); return {ok:ok,id:id,texte:texte}; });
  };
  window.contactValide=function(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||/^@[A-Za-z0-9_]{4,}$/.test(v)||/^\+?[\d\s().-]{8,}$/.test(v); };
  // Affiche le résultat ; en cas d'échec, propose l'envoi manuel sans perdre le texte.
  window.afficherFin=function(boite,r,succes){
    boite.hidden=false; boite.querySelector('[data-num]').textContent=r.id;
    boite.querySelector('[data-ok]').hidden=!r.ok; boite.querySelector('[data-ko]').hidden=r.ok;
    if(r.ok){ if(succes) succes(); }
    else { boite.querySelector('textarea').value=r.texte; boite.querySelector('[data-tg]').href='https://t.me/'+C.TELEGRAM; }
    boite.focus(); boite.scrollIntoView({block:'start'});
  };
})();
