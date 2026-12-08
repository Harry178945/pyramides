/**
 * ─────────────────────────────────────────────────────────────────────────
 *  DONNÉES DU SITE — Complexe Scolaire Les Pyramides
 * ─────────────────────────────────────────────────────────────────────────
 *  Ce fichier rassemble TOUTES les informations de l'école au même endroit.
 *  Pour mettre à jour un numéro, une adresse, un montant de frais, etc.,
 *  il suffit de modifier la valeur ici : elle se répercute sur tout le site.
 *
 *  ⚠️  Les champs marqués « À CONFIRMER » reprennent des hypothèses ou des
 *      valeurs du cahier des charges et doivent être validés par la direction
 *      (voir section 11 du cahier des charges).
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  // Nom officiel (établissement de la maternelle à la Terminale)
  nom: "Complexe Scolaire Les Pyramides",
  // Nom court pour les menus et le logo
  nomCourt: "Les Pyramides",
  // Nom actuellement affiché sur la fiche Google (à harmoniser — section 7)
  nomGoogle: "Collège Les Pyramides",
  statut: "Établissement d'enseignement privé",
  slogan: "Une école qui élève vos enfants vers le sommet",
  // Phrase de confiance affichée sous le slogan
  accroche:
    "De la maternelle à la Terminale, nous accompagnons chaque élève avec exigence et bienveillance, au cœur de Cotonou.",

  fondation: {
    // À CONFIRMER — année de création de l'école
    annee: 2008,
    // Nombre d'années d'existence calculé automatiquement
    get anciennete() {
      return new Date().getFullYear() - this.annee;
    },
  },

  contact: {
    // À CONFIRMER — adresse exacte et quartier
    adresse: "Quartier [À CONFIRMER], Cotonou",
    ville: "Cotonou",
    pays: "Bénin",
    // À CONFIRMER — numéros réels
    telephones: ["+229 01 00 00 00 00"],
    // Numéro WhatsApp au format international SANS espaces ni « + » (pour les liens wa.me)
    whatsapp: "22901000000000", // À CONFIRMER
    emailSecretariat: "secretariat@lespyramides.bj", // À CONFIRMER (domaine)
    emailDirection: "direction@lespyramides.bj", // À CONFIRMER (domaine)
    // Horaires du secrétariat
    horaires: "Lundi – Vendredi : 7h30 – 17h30 · Samedi : 8h – 12h",
    // À CONFIRMER — lien Google Maps / coordonnées pour la carte et l'itinéraire
    mapsEmbed: "", // URL d'intégration iframe Google Maps
    mapsLien: "https://maps.google.com/?q=Complexe+Scolaire+Les+Pyramides+Cotonou",
    mapsItineraire:
      "https://www.google.com/maps/dir/?api=1&destination=Complexe+Scolaire+Les+Pyramides+Cotonou",
  },

  // Réputation en ligne (fiche Google — atout n°1 du référencement local)
  google: {
    note: 4.6,
    nombreAvis: 37,
    lienAvis: "https://g.page/r/REPLACE/review", // À CONFIRMER — lien « laisser un avis »
  },

  reseaux: {
    facebook: "", // À CONFIRMER
    instagram: "", // À CONFIRMER
    tiktok: "", // À CONFIRMER
  },

  // Chiffres clés affichés sur l'accueil — À CONFIRMER avec la direction
  chiffres: {
    eleves: 850,
    reussiteCEP: 98, // % de réussite au CEP (dernière année)
    reussiteBEPC: 94, // % de réussite au BEPC
    reussiteBAC: 92, // % de réussite au BAC
  },

  // Moyens de paiement acceptés (frais de scolarité)
  paiements: ["Espèces", "MTN MoMo", "Moov Money", "Virement bancaire"],

  // Lien vers l'espace parents (logiciel EcoleFacile) — masqué tant qu'il n'est pas prêt.
  espaceParents: {
    actif: false, // passer à true quand EcoleFacile est en ligne
    url: "https://parents.lespyramides.bj",
  },
} as const;

/** Construit un lien WhatsApp avec message pré-rempli. */
export function lienWhatsApp(message: string): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Construit un lien d'appel téléphonique. */
export function lienTelephone(): string {
  return `tel:${site.contact.telephones[0].replace(/\s/g, "")}`;
}
