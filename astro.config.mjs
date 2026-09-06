import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://nutrinook.netlify.app', // ⬅️ change to your real domain
  output: 'static',    // default, but explicit
  outDir: './dist',    // ensures output goes to /dist
  integrations: [tailwind(), mdx(), sitemap()
  ],
});
