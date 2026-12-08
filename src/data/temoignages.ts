/**
 * Témoignages de parents affichés sur l'accueil.
 * À REMPLACER par 3 vrais témoignages, avec l'accord des parents
 * (voir « Contenus à fournir » du cahier des charges).
 */
export type Temoignage = {
  texte: string;
  auteur: string;
  detail: string;
};

export const temoignages: Temoignage[] = [
  {
    texte:
      "Mes deux enfants s'épanouissent aux Pyramides. L'encadrement est sérieux et les enseignants sont vraiment à l'écoute.",
    auteur: "Mme A. (à confirmer)",
    detail: "Parent d'élèves au primaire",
  },
  {
    texte:
      "Une école de confiance. Les résultats aux examens parlent d'eux-mêmes et le suivi est régulier.",
    auteur: "M. K. (à confirmer)",
    detail: "Parent d'un élève au collège",
  },
  {
    texte:
      "Depuis la diaspora, je garde le contact facilement et je sais que ma fille est bien accompagnée jusqu'au BAC.",
    auteur: "Mme S. (à confirmer)",
    detail: "Parent d'une élève au lycée",
  },
];
