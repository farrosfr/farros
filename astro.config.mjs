import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://farrosfr.com',
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/cv-print'),
      xslURL: '/sitemap.xsl',
      namespaces: {
        news: false,
        video: false,
      },
      serialize(item) {
        item.lastmod = new Date().toISOString();
        if (item.url === 'https://farrosfr.com/') {
          item.priority = 1.0;
          item.changefreq = ChangeFreqEnum.WEEKLY;
        } else if (
          item.url.includes('/services/') ||
          item.url.includes('/web-porto') ||
          item.url.includes('/writing')
        ) {
          item.priority = 0.8;
          item.changefreq = ChangeFreqEnum.WEEKLY;
        } else if (item.url.includes('/cv') || item.url.includes('/contact')) {
          item.priority = 0.7;
          item.changefreq = ChangeFreqEnum.MONTHLY;
        } else {
          item.priority = 0.6;
          item.changefreq = ChangeFreqEnum.MONTHLY;
        }
        return item;
      },
    }),
  ],
});
