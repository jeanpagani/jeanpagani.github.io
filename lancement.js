/* ════════════════════════════════════════════════════════════════
   RÉGLAGES — « Стихотворение в подарок » (commande.html)
   Les demandes partent vers le relais Cloudflare, qui les envoie
   dans Telegram (voir serveur/commande-worker.js).
   Aucun paiement pour l'instant : les ventes viendront plus tard.
   ════════════════════════════════════════════════════════════════ */
window.LANCEMENT = {
  COMMANDES: {
    adresse:  'https://poemes-demandes.jeanlouispagani-info.workers.dev',
    telegram: 'FrancuzskayaPoeziya'     // compte Telegram de secours (sans @)
  }
};
