/**
 * Navigation principale du site.
 * Chaque page est accessible en 2 clics maximum depuis l'accueil
 * (exigence du cahier des charges, section 3).
 */

export type NavItem = {
  label: string;
  href: string;
  // Sous-menu optionnel (ex. les 4 cycles)
  enfants?: { label: string; href: string }[];
};

export const navigation: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "L'école", href: "/ecole" },
  {
    label: "Nos cycles",
    href: "/cycles",
    enfants: [
      { label: "Maternelle", href: "/cycles/maternelle" },
      { label: "Primaire", href: "/cycles/primaire" },
      { label: "Collège", href: "/cycles/college" },
      { label: "Lycée", href: "/cycles/lycee" },
    ],
  },
  { label: "Inscriptions", href: "/inscriptions" },
  { label: "Frais", href: "/frais" },
  { label: "Vie scolaire", href: "/vie-scolaire" },
  { label: "Actualités", href: "/actualites" },
  { label: "Galerie", href: "/galerie" },
  { label: "Recrutement", href: "/recrutement" },
  { label: "Contact", href: "/contact" },
];
