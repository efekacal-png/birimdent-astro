import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://birimdent.com',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
