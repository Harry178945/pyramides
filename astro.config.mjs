// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Domaine final à confirmer avec la direction (section 11 du cahier des charges).
// Exemples proposés : https://lespyramides.bj ou https://complexelespyramides.com
const SITE_URL = "https://lespyramides.bj";

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // Le site est 100 % statique : le plus rapide et le moins cher à héberger,
  // conforme à l'exigence « < 1,5 Mo / page, PageSpeed 80+ ».
  output: "static",
  integrations: [
    sitemap({
      // sitemap.xml envoyé à Google Search Console (exigence SEO du cahier des charges).
      i18n: undefined,
    }),
  ],
  image: {
    // Images optimisées (WebP) automatiquement pour les connexions 3G/4G.
    responsiveStyles: true,
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },
});
