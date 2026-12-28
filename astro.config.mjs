import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Preserve the original .html URLs so existing navigation and links continue to work.
  build: {
    format: 'file',
  },
});
