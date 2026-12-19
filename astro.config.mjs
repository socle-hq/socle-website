import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://socle.heyramzy.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
