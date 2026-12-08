import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Collection « actualités ».
 * Chaque article est un fichier Markdown dans src/content/actualites/.
 * Le secrétariat pourra les créer/modifier via un CMS (Decap) branché plus tard,
 * sans toucher au code.
 */
const actualites = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/actualites" }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      date: z.coerce.date(),
      categorie: z.enum(["Examens", "Événements", "Communiqués"]),
      resume: z.string(),
      // Image optionnelle (optimisée automatiquement si fournie)
      image: image().optional(),
      imageAlt: z.string().optional(),
      brouillon: z.boolean().default(false),
    }),
});

export const collections = { actualites };
