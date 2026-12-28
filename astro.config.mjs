import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PENDIENTE: confirmar dominio final (también en src/data/site.ts -> url).
export default defineConfig({
  site: 'https://puntonorteparana.com.ar',
  base: '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
