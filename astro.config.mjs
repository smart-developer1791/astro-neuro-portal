// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

const site = process.env.SITE_URL ?? process.env.URL ?? 'https://neuro-portal-demo.netlify.app';

export default defineConfig({
  site,
  integrations: [sitemap(), react()],
  vite: {
    plugins: [tailwindcss()]
  }
});
