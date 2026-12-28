import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dos destinos:
// - GitHub Pages (vista pública mientras no haya dominio): el workflow define SITE y BASE.
// - Hostinger con dominio propio: sin variables, usa el dominio de abajo.
// PENDIENTE: confirmar dominio final (también en src/data/site.ts -> url).
export default defineConfig({
  site: process.env.SITE || 'https://puntonorteparana.com.ar',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
