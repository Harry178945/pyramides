/**
 * Bandeau d'annonce en haut du site (message urgent : fermeture, réunion…).
 * Pour afficher le bandeau, mettre `active: true` et écrire le message.
 * Pour le masquer, remettre `active: false`.
 */
export const annonce = {
  active: true,
  // Exemple — à adapter par le secrétariat
  message: "📢 Les préinscriptions pour la rentrée sont ouvertes !",
  lienTexte: "Préinscrire mon enfant",
  lienHref: "/inscriptions",
} as const;
