import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gusthanks.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
