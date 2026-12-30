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
    groupe:     { nom: 'Programme en groupe, 6 semaines', prix: '290 €', paiement: '' },
    individuel: { nom: 'Séance individuelle, 1 heure',    prix: '70 €',  paiement: '' },
    appel:      { nom: 'Premier échange, 20 minutes',     prix: 'Gratuit', paiement: '' }
  },

  // Exemple : 'Lundi 1er mars 2027, 19 h (heure de Paris)'. Vide = dates envoyées aux inscrits.
  PROCHAIN_GROUPE: '',

  // Relais Cloudflare déjà en service : les demandes arrivent dans votre Telegram.
  RELAIS:   'https://poemes-demandes.jeanlouispagani-info.workers.dev',
  TELEGRAM: 'FrancuzskayaPoeziya',      // secours si le relais ne répond pas (sans @)

  // Affiché dans les mentions légales, les CGV et la page de confidentialité.
  VENDEUR: {
    nom: '', statut: '', numero: '', adresse: '', email: '', telephone: '', tva: '',
    mediateur: ''                        // nom, adresse et site du médiateur de la consommation
  }
};
