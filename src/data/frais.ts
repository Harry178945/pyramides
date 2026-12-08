/**
 * Grille des frais de scolarité par niveau.
 * ⚠️ MONTANTS À CONFIRMER — valeurs d'exemple en FCFA.
 * Le secrétariat met à jour ce tableau chaque rentrée.
 *
 * Point à valider (section 11) : les frais sont-ils affichés publiquement,
 * ou seulement sur demande ? Si « sur demande », mettre `afficherMontants: false`.
 */

export const afficherMontants = true;

export type LigneFrais = {
  niveau: string;
  inscription: number; // frais d'inscription (une fois)
  scolarite: number; // scolarité annuelle
};

export const frais: LigneFrais[] = [
  { niveau: "Maternelle", inscription: 25000, scolarite: 180000 },
  { niveau: "Primaire", inscription: 25000, scolarite: 210000 },
  { niveau: "Collège", inscription: 30000, scolarite: 280000 },
  { niveau: "Lycée", inscription: 35000, scolarite: 350000 },
];

// Échéancier : la scolarité peut être réglée en plusieurs tranches.
export const echeancier = [
  { tranche: "1re tranche", moment: "À l'inscription", part: "40 %" },
  { tranche: "2e tranche", moment: "Janvier", part: "30 %" },
  { tranche: "3e tranche", moment: "Avril", part: "30 %" },
];

/** Formate un montant en FCFA. */
export function fcfa(montant: number): string {
  return new Intl.NumberFormat("fr-FR").format(montant) + " FCFA";
}
