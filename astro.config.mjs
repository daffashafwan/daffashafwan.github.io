import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { showWriting, writingPathPattern } from './src/features.ts';

export default defineConfig({
  site: 'https://daffashafwan.github.io',
  integrations: [
    sitemap({
      filter: (page) => showWriting || !writingPathPattern.test(new URL(page).pathname),
    }),
  ],
  redirects: {
    // URL lama dari versi Hugo
    '/posts/about-me': '/about/',
    '/archives': '/posts/',
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
