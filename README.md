# NutriNook — Cooking, Fitness, Tech & Lifestyle Blog (Astro + Tailwind)

A fast, static, SEO-first blog covering four content pillars: healthy cooking & meal prep,
fitness & wellness, tech & programming, and everyday lifestyle/productivity.

## Tech
- Astro (content collections) — static output, zero client-side framework overhead
- Tailwind CSS, with a dark-mode toggle (persisted in `localStorage`)
- Markdown/MDX posts with typed front-matter (`src/content/config.ts`)
- Client-side search backed by a prerendered JSON index (`/api/search.json`)
- `@astrojs/sitemap` for an auto-generated sitemap

## Quick Start
1. Install Node.js 18+
2. `npm install`
3. `npm run dev` → http://localhost:4321
4. `npm run build` → static files in `./dist`
5. `npm run preview` to sanity-check the production build locally
6. Deploy `./dist` (or connect the repo directly) to Netlify/Vercel

## Configure before going live
- **Site URL**: set `site:` in `astro.config.mjs` to your real production domain —
  this drives the sitemap and every canonical/OG URL.
- **Contact form**: `src/pages/contact.astro` posts to Formspree. Create a free form at
  [formspree.io](https://formspree.io) and replace `FORMSPREE_ID` with your real form ID —
  until then the page shows a clear "not connected yet" notice instead of silently failing.
- **Analytics / AdSense / Search Console**: the `gtag` ID, AdSense client ID, and
  `google-site-verification` tag are already wired in `src/layouts/BaseLayout.astro` — swap
  them for your own if you fork this.
- **Images**: replace anything under `/public/images/placeholder*` with real assets.

## Content
- Posts live in `src/content/posts/*.md`, one file per post.
- Front-matter fields: `title`, `description`, `date`, `author`, `category`, `categorySlug`,
  `tags`, `hero` (local path or `images.unsplash.com` URL), `alt`, `readingTime`.
- `categorySlug` must match one of the four slugs used on the homepage/category pages:
  `cooking`, `fitness`, `tech`, `lifestyle`.
- Duplicate an existing post and edit the front-matter + body to add a new one — it's picked
  up automatically by the homepage, `/blog`, its category page, and the search index.
- `content_calendar_12weeks.csv` is a planning worksheet for upcoming post topics, not
  published content.

## SEO
- Per-page canonical, Open Graph (including `article:published_time` on posts), and Twitter
  Card tags via `BaseLayout.astro`.
- JSON-LD: `WebSite` sitewide, `Article` on every post, `ItemList` on the homepage.
- Auto-generated sitemap at `/sitemap-index.xml`; `robots.txt` in `/public`.
- Every post gets a real, unique title/description from its front-matter — avoid leaving
  any two posts with the same description.

## License
MIT — use and modify freely.
