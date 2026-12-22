import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sonuojha.com',
  integrations: [sitemap()],
  output: 'static',
});
