import { readFileSync, readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

const SITE_URL = 'https://nutri-nook.vercel.app'; // ⬅️ update if you attach a custom domain in Vercel

// Build a { slug: date } map from post front-matter so the sitemap can carry
// a real <lastmod> per post instead of no date at all — this is one of the
// few signals that actually affects how often/urgently Google re-crawls a
// page, and previously every URL in the sitemap had none.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const postsDir = path.join(__dirname, 'src/content/posts');
const postDates = {};
for (const file of readdirSync(postsDir)) {
  if (!file.endsWith('.md') && !file.endsWith('.mdx')) continue;
  const raw = readFileSync(path.join(postsDir, file), 'utf-8');
  const dateMatch = raw.match(/^date:\s*"?([\d-]+)"?/m);
  if (dateMatch) {
    const slug = file.replace(/\.mdx?$/, '');
    postDates[slug] = dateMatch[1];
  }
}
const latestPostDate = Object.values(postDates).sort().at(-1);

export default defineConfig({
  site: SITE_URL,
  output: 'static',    // default, but explicit
  outDir: './dist',    // ensures output goes to /dist
  integrations: [
    tailwind(),
    mdx(),
    sitemap({
      // Keep noindex pages (search) out of the sitemap entirely — listing a
      // page there while also telling Google not to index it is a
      // contradictory signal that just clutters Search Console.
      filter: (page) => !page.includes('/search'),
      serialize(item) {
        const slug = item.url.replace(SITE_URL, '').replace(/\/$/, '').split('/').pop();
        if (postDates[slug]) {
          item.lastmod = postDates[slug];
        } else if (item.url === `${SITE_URL}/` || item.url.endsWith('/blog/') || item.url.includes('/blog/category/')) {
          // These pages' content changes whenever any post does — use the
          // most recent post date as a reasonable freshness signal.
          item.lastmod = latestPostDate;
        }
        return item;
      },
    }),
  ],
});
