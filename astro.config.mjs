// Astro settings. You normally never need to change this file.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rentventure.com', // used for canonical URLs, sitemap and Open Graph
  trailingSlash: 'ignore',
  build: { format: 'directory' }, // /pricing/ -> /pricing/index.html
  compressHTML: true,
});
