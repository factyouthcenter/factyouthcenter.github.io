// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  devToolbar: { enabled: false },
  // Replace with the real domain once it is decided (docs/open-questions.md, #2).
  site: 'https://fact.example',
  output: 'static',
  integrations: [
    react(),
    sitemap({ i18n: { defaultLocale: 'el', locales: { el: 'el', en: 'en' } } }),
  ],
  i18n: {
    locales: ['el', 'en'],
    defaultLocale: 'el',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
