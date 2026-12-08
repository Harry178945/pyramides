/**
 * Les 4 cycles de l'établissement.
 * Chaque cycle a sa propre sous-page : /cycles/<slug>
 * Les détails (effectifs, matières, examens…) sont À CONFIRMER par la direction.
 */

export type Cycle = {
  slug: string;
  nom: string;
  titre: string;
  ages: string;
  classes: string;
  resume: string;
  icone: string; // emoji simple, remplaçable par une vraie icône
  examens?: string;
  // Détails affichés sur la sous-page (À CONFIRMER)
  points: string[];
};

export const cycles: Cycle[] = [
  {
    slug: "maternelle",
    nom: "Maternelle",
    titre: "École maternelle",
    ages: "3 à 5 ans",
    classes: "Petite, Moyenne et Grande section",
    resume:
      "Un premier pas vers l'école dans un cadre sécurisé et chaleureux, qui éveille la curiosité et prépare à la lecture.",
    icone: "🧸",
    points: [
      "Encadrement par des éducatrices qualifiées",
      "Éveil, motricité, langage et premiers apprentissages",
      "Cantine et sieste surveillée",
      "Effectifs réduits par classe",
    ],
  },
  {
    slug: "primaire",
    nom: "Primaire",
    titre: "École primaire",
    ages: "6 à 11 ans",
    classes: "CI, CP, CE1, CE2, CM1, CM2",
    resume:
      "Les fondamentaux solides : lecture, écriture, calcul et méthode de travail, jusqu'au CEP.",
    icone: "✏️",
    examens: "Préparation au CEP",
    points: [
      "Programme officiel du Bénin",
      "Suivi individualisé de chaque élève",
      "Préparation rigoureuse au Certificat d'Études Primaires (CEP)",
      "Activités d'éveil, informatique et sport",
    ],
  },
  {
    slug: "college",
    nom: "Collège",
    titre: "Collège",
    ages: "11 à 15 ans",
    classes: "6e, 5e, 4e, 3e",
    resume:
      "L'approfondissement des connaissances et l'autonomie, jusqu'au BEPC.",
    icone: "📚",
    examens: "Préparation au BEPC",
    points: [
      "Enseignants spécialisés par matière",
      "Laboratoire et salle informatique",
      "Préparation au Brevet d'Études du Premier Cycle (BEPC)",
      "Orientation vers le lycée",
    ],
  },
  {
    slug: "lycee",
    nom: "Lycée",
    titre: "Lycée",
    ages: "15 à 18 ans",
    classes: "Seconde, Première, Terminale",
    resume:
      "La préparation au Baccalauréat et à l'enseignement supérieur, avec des séries adaptées à chaque projet.",
    icone: "🎓",
    examens: "Préparation au BAC",
    points: [
      // À CONFIRMER — séries réellement proposées
      "Séries proposées : à confirmer (ex. A, C, D)",
      "Préparation intensive au Baccalauréat",
      "Accompagnement à l'orientation post-bac",
      "Culture générale et méthodologie",
    ],
  },
];

export function getCycle(slug: string): Cycle | undefined {
  return cycles.find((c) => c.slug === slug);
}
