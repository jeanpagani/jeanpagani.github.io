/* ════════════════════════════════════════════════════════════════
   RÉGLAGES DU SITE DE COACHING : le seul fichier à modifier.

   Pour ouvrir les ventes :
     1. remplir VENDEUR (obligatoire avant toute vente)
     2. coller les liens de paiement dans OFFRES
     3. passer VENTES_OUVERTES à true
   Tant que c'est false, le site prend des préinscriptions sans paiement.
   ════════════════════════════════════════════════════════════════ */
window.COACHING = {
  VENTES_OUVERTES: false,

  OFFRES: {
    essai:     { nom: 'Premier échange, 20 minutes',        prix: 'Gratuit', paiement: '' },
    programme: { nom: 'Programme, 4 séances d’une heure',   prix: '290 €', paiement: '' },
    suivi:     { nom: 'Suivi, 1 séance d’une heure par mois', prix: '70 €',  paiement: '' }
  },

  // Adresse réservée au coaching. Les visiteurs vous écrivent eux-mêmes, le site ne collecte aucune donnée.
  EMAIL: '',

  // Affiché dans les mentions légales, les CGV et la page de confidentialité.
  VENDEUR: {
    nom: 'Louis', hebergeur: '', statut: '', numero: '', adresse: '', telephone: '', tva: '',
    mediateur: ''                        // nom, adresse et site du médiateur de la consommation
  }
};
