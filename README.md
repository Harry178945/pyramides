# Site web — Complexe Scolaire Les Pyramides

Site vitrine de l'école (Cotonou, Bénin), construit avec **[Astro](https://astro.build)**.
Objectif : transformer un parent qui cherche une école en demande de préinscription.

Le code et les accès appartiennent à l'école.

---

## 🚀 Démarrer en local

Prérequis : [Node.js](https://nodejs.org) version 20 ou plus.

```bash
npm install      # installe les dépendances (une seule fois)
npm run dev      # lance le site sur http://localhost:4321
npm run build    # génère le site final dans le dossier dist/
npm run preview  # prévisualise le site généré
```

---

## ✏️ Modifier le contenu (sans être développeur)

Presque tout le contenu modifiable est regroupé dans le dossier **`src/data/`** :

| Fichier | Ce qu'il contient |
|---|---|
| `src/data/site.ts` | Nom, adresse, téléphones, **WhatsApp**, e-mails, horaires, chiffres clés, réseaux sociaux |
| `src/data/frais.ts` | Grille des **frais de scolarité** et échéancier |
| `src/data/cycles.ts` | Les 4 cycles (maternelle, primaire, collège, lycée) |
| `src/data/temoignages.ts` | Les témoignages de parents |
| `src/data/annonce.ts` | Le **bandeau d'annonce** en haut du site (activer / désactiver) |
| `src/data/navigation.ts` | Le menu du site |

> ⚠️ Les valeurs marquées **« À CONFIRMER »** dans ces fichiers sont des exemples
> à remplacer par les vraies informations de l'école.

### Publier une actualité

Ajouter un fichier `.md` dans `src/content/actualites/`. Exemple :

```markdown
---
titre: "Titre de l'actualité"
date: 2026-12-08
categorie: "Événements"   # Examens | Événements | Communiqués
resume: "Résumé court affiché dans la liste."
---

Le texte de l'article, en Markdown.
```

> 💡 **Objectif** : brancher plus tard un petit outil d'administration (**Decap CMS**)
> pour que le secrétariat publie les actualités depuis un téléphone, sans toucher au code.

---

## 📨 Les formulaires (préinscription, contact, candidature)

Les formulaires sont prêts et protégés contre les robots (champ piège invisible).

Avec un hébergement **Netlify**, les demandes sont captées automatiquement :
- Tableau de bord Netlify → **Forms** pour voir les demandes et les exporter.
- **Forms → Notifications** pour recevoir chaque demande par e-mail au secrétariat.

Sur un autre hébergeur, remplacer l'attribut `data-netlify` des formulaires par un
service d'envoi d'e-mail, ou brancher le logiciel **EcoleFacile** (les champs de la
préinscription reprennent déjà ceux de la fiche élève).

---

## 🖼️ Ajouter les vraies photos

Les emplacements « Photo à venir » montrent où les photos iront après la séance photo.
1. Placer les images dans `src/assets/` ou `public/images/`.
2. Remplacer le composant `<PhotoPlaceholder />` par le composant `<Image />` d'Astro
   (optimisation **WebP** automatique, important pour la vitesse sur mobile).

Les PDF à télécharger (règlement, fournitures, calendrier) vont dans `public/documents/`.

---

## 🌍 Mise en ligne

1. Réserver le nom de domaine (`lespyramides.bj` ou `complexelespyramides.com`).
2. Déployer sur un hébergeur statique (Netlify, Cloudflare Pages, Vercel…).
3. Mettre à jour `SITE_URL` dans `astro.config.mjs` avec le vrai domaine.
4. Envoyer le `sitemap-index.xml` à **Google Search Console**.
5. Relier la fiche **Google Business Profile** et harmoniser le nom partout.

---

## 📁 Structure du projet

```
src/
├── components/   # Blocs réutilisables (en-tête, pied, boutons, cartes…)
├── content/      # Articles d'actualités (Markdown)
├── data/         # Contenu modifiable (infos école, frais, cycles…)
├── layouts/      # Gabarit de page (SEO, en-tête, pied)
├── pages/        # Les pages du site (une page = un fichier)
└── styles/       # Système de design (couleurs, typographie)
public/           # Fichiers servis tels quels (favicon, robots.txt, PDF, images)
```

---

## ✅ Reste à faire (voir le cahier des charges)

- Remplacer toutes les valeurs « À CONFIRMER » par les vraies données.
- Ajouter les photos (séance photo) et les PDF à télécharger.
- Intégrer la carte Google Maps réelle (champ `mapsEmbed` dans `site.ts`).
- Choisir l'hébergement et configurer les notifications des formulaires.
- Brancher l'outil d'administration des actualités (Decap CMS).
- Trancher les points de la section 11 du cahier des charges (nom à afficher,
  frais publics ou sur demande, résultats publiés, etc.).
```
