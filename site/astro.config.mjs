// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_ENV=dev builds for dev.bruno-rg.dev (robots.txt disallows everything there).
// Anything else builds for production.
const env = process.env.SITE_ENV === 'dev' ? 'dev' : 'prod';

export default defineConfig({
  site: env === 'dev' ? 'https://dev.bruno-rg.dev' : 'https://bruno-rg.dev',
  trailingSlash: 'ignore',
  // Keep whitespace between inline elements (Astro 7 defaults to 'jsx', which drops it).
  compressHTML: true,
  integrations: [sitemap()],
});
